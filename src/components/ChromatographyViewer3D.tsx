import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface BandState3D {
  id: string;
  name: string;
  colorHex: string;
  /** Progress down the silica column: 0 (top of bed) -> 1 (eluted out bottom), >1 already collected */
  columnProgress: number;
  /** Band width factor (broadening via plate number N) */
  bandwidth: number;
  /** Theoretical TLC Rf in [0.05, 0.95] */
  rf: number;
}

export interface FractionTubeState {
  index: number; // 0..7
  fillFraction: number; // 0..1
  colorHex: string;
  tintOpacity: number;
}

export interface ChromatographyViewer3DProps {
  bands: BandState3D[];
  tubes: FractionTubeState[];
  activeTubeIndex: number;
  elutedVolumeMl: number;
  isRunning: boolean;
  solventPolarityPct: number;
}

type CameraPresetId = 'bench' | 'column' | 'tlc' | 'fractions';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  bench: {
    id: 'bench',
    label: 'Full Separation Bench',
    position: new THREE.Vector3(2.4, 2.7, 5.1),
    target: new THREE.Vector3(0.15, 1.35, 0),
  },
  column: {
    id: 'column',
    label: 'Silica Column',
    position: new THREE.Vector3(1.15, 2.25, 2.75),
    target: new THREE.Vector3(-0.75, 1.85, 0),
  },
  tlc: {
    id: 'tlc',
    label: 'TLC Plate',
    position: new THREE.Vector3(1.85, 1.35, 2.35),
    target: new THREE.Vector3(1.55, 0.92, 0.12),
  },
  fractions: {
    id: 'fractions',
    label: 'Fraction Rack',
    position: new THREE.Vector3(0.45, 1.25, 2.35),
    target: new THREE.Vector3(-0.15, 0.55, 0.15),
  },
};

export function ChromatographyViewer3D({
  bands,
  tubes,
  activeTubeIndex,
  elutedVolumeMl,
  isRunning,
  solventPolarityPct,
}: ChromatographyViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    bands,
    tubes,
    activeTubeIndex,
    elutedVolumeMl,
    isRunning,
    solventPolarityPct,
    autoRotate,
  });
  propsRef.current = {
    bands,
    tubes,
    activeTubeIndex,
    elutedVolumeMl,
    isRunning,
    solventPolarityPct,
    autoRotate,
  };

  const apiRef = useRef<{
    syncApparatus: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1220,
      fogNear: 12,
      fogFar: 26,
      minDistance: 1.8,
      maxDistance: 11.5,
      maxPolarAngle: Math.PI * 0.52,
      minPolarAngle: 0.1,
    });
    if (!ctx3d) {
      setWebglUnavailable(true);
      return;
    }

    const {
      renderer,
      scene,
      camera,
      controls,
      isSoftwareGl,
      prefersReduced,
      maxAniso,
      dispose: disposeSceneContext,
    } = ctx3d;

    camera.position.copy(CAMERA_PRESETS.bench.position);
    controls.target.copy(CAMERA_PRESETS.bench.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.85));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 7.5, 4.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.85);
    rimLight.position.set(-4.2, 3.8, -3.5);
    scene.add(rimLight);

    // Bench & Contact Shadows
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.4, 8),
      new THREE.MeshStandardMaterial({ map: benchTex, roughness: 0.82, metalness: 0.08 })
    );
    bench.position.set(0, -0.2, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 3.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.15, 0.004, 0.05);
    scene.add(shadowPlane);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.88,
      roughness: 0.22,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.55,
      roughness: 0.45,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    });

    // --- 1. Retort Stand & Glass Silica Column at x = -0.75 ---
    const colGroup = new THREE.Group();
    colGroup.position.set(-0.75, 0, 0);
    scene.add(colGroup);

    // Stand base sits cleanly behind the sliding rack corridor (z = -0.26..-0.96)
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.08, 0.68), darkMetalMat);
    standBase.position.set(-0.28, 0.04, -0.62);
    standBase.receiveShadow = true;
    colGroup.add(standBase);

    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 3.35, 16), steelMat);
    standRod.position.set(-0.52, 1.7, -0.44);
    standRod.castShadow = true;
    colGroup.add(standRod);

    for (const clampY of [1.35, 2.65]) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 12), steelMat);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = -0.7;
      arm.position.set(-0.26, clampY, -0.22);
      colGroup.add(arm);
      const collar = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.025, 10, 24),
        darkMetalMat
      );
      collar.rotation.x = Math.PI / 2;
      collar.position.set(0, clampY, 0);
      colGroup.add(collar);
    }

    // Outer glass column barrel (y = 1.05 -> 2.85)
    const columnBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.22, 1.85, 32, 1, true),
      glassMat
    );
    columnBarrel.position.set(0, 1.98, 0);
    columnBarrel.renderOrder = 3;
    colGroup.add(columnBarrel);

    // Tapered bottom tip & PTFE stopcock + glass delivery capillary
    const columnCone = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.045, 0.22, 28, 1, true),
      glassMat
    );
    columnCone.position.set(0, 0.94, 0);
    columnCone.renderOrder = 3;
    colGroup.add(columnCone);

    const stopcock = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 0.18, 16),
      new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.35 })
    );
    stopcock.rotation.z = Math.PI / 2;
    stopcock.position.set(0, 0.84, 0);
    colGroup.add(stopcock);

    const deliveryTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.018, 0.14, 16, 1, true),
      glassMat
    );
    deliveryTip.position.set(0, 0.74, 0);
    deliveryTip.renderOrder = 3;
    colGroup.add(deliveryTip);

    // Packed white silica gel stationary phase bed (y = 1.12 -> 2.42, height = 1.30)
    const SILICA_BOTTOM = 1.12;
    const SILICA_HEIGHT = 1.3;
    const silicaMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      roughness: 0.85,
      transparent: true,
      opacity: 0.86,
    });
    const silicaBed = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.195, SILICA_HEIGHT, 28),
      silicaMat
    );
    silicaBed.position.set(0, SILICA_BOTTOM + SILICA_HEIGHT / 2, 0);
    silicaBed.renderOrder = 1;
    colGroup.add(silicaBed);

    // Eluent solvent headspace above silica bed (non-transmissive so it renders cleanly inside glass)
    const solventHeadMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.14,
      roughness: 0.12,
      transparent: true,
      opacity: 0.62,
    });
    const solventHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.195, 0.42, 24),
      solventHeadMat
    );
    solventHead.position.set(0, 2.63, 0);
    solventHead.renderOrder = 1;
    colGroup.add(solventHead);

    // Colored analyte bands inside silica bed (max 3 bands)
    const bandMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i += 1) {
      const m = new THREE.Mesh(
        new THREE.CylinderGeometry(0.201, 0.201, 0.1, 28),
        new THREE.MeshStandardMaterial({
          color: 0xf59e0b,
          emissive: 0xf59e0b,
          emissiveIntensity: 0.18,
          roughness: 0.45,
          transparent: true,
          opacity: 0.92,
        })
      );
      m.visible = false;
      colGroup.add(m);
      bandMeshes.push(m);
    }

    // Falling eluent drop from column tip
    const dropMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      roughness: 0.08,
      transparent: true,
      opacity: 0.9,
    });
    const dropMesh = new THREE.Mesh(new THREE.SphereGeometry(0.032, 12, 12), dropMat);
    dropMesh.visible = false;
    colGroup.add(dropMesh);

    // --- 2. Linear Collector Track & Non-Clipping Sliding 8-Tube Fraction Rack ---
    const TUBE_SPACING = 0.2;
    const rackSpan = 7 * TUBE_SPACING + 0.36;
    const rackCenterX = (7 * TUBE_SPACING) * 0.5;

    // Stationary linear guide track mounted on bench under the sliding rack (x from -2.4 to +1.0)
    const slideTrack = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 0.028, 0.24),
      new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.65, roughness: 0.35 })
    );
    slideTrack.position.set(-0.7, 0.014, 0);
    slideTrack.receiveShadow = true;
    scene.add(slideTrack);

    const rackGroup = new THREE.Group();
    rackGroup.position.set(-0.75, 0, 0);
    scene.add(rackGroup);

    // Base tray sits cleanly on top of linear guide rail (y = 0.028 .. 0.062)
    const rackBaseTray = new THREE.Mesh(
      new THREE.BoxGeometry(rackSpan, 0.034, 0.32),
      darkMetalMat
    );
    rackBaseTray.position.set(rackCenterX, 0.045, 0);
    rackBaseTray.castShadow = true;
    rackGroup.add(rackBaseTray);

    // End posts & outer side handles well outside tubes 0 and 7
    for (const endSide of [-1, 1]) {
      const postX = rackCenterX + endSide * (rackSpan * 0.47);
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 12), steelMat);
      post.position.set(postX, 0.24, 0);
      rackGroup.add(post);

      const handleGrip = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.18, 10), steelMat);
      handleGrip.rotation.x = Math.PI / 2;
      handleGrip.position.set(rackCenterX + endSide * (rackSpan * 0.5 + 0.03), 0.38, 0);
      rackGroup.add(handleGrip);
    }

    // Upper support rails spaced outside glass tube radius (|z| = 0.108, inner face 0.098 > tube r 0.068)
    for (const railZ of [-0.108, 0.108]) {
      const topRail = new THREE.Mesh(new THREE.BoxGeometry(rackSpan, 0.024, 0.02), darkMetalMat);
      topRail.position.set(rackCenterX, 0.4, railZ);
      rackGroup.add(topRail);
    }

    const tubeLiquidMeshes: THREE.Mesh[] = [];
    const tubeMeniscusMeshes: THREE.Mesh[] = [];
    const meniscusGeo = new THREE.CircleGeometry(0.056, 20);
    const tubeBottomCapGeo = new THREE.CircleGeometry(0.068, 18);
    const tubeHolderRingGeo = new THREE.TorusGeometry(0.078, 0.01, 10, 24);
    const tubeCupGeo = new THREE.CylinderGeometry(0.078, 0.082, 0.024, 20, 1, true);

    for (let i = 0; i < 8; i += 1) {
      const tx = i * TUBE_SPACING;

      // Recessed seating socket cup on base tray & upper collar ring bridging the outer rails
      const seatCup = new THREE.Mesh(tubeCupGeo, steelMat);
      seatCup.position.set(tx, 0.072, 0);
      rackGroup.add(seatCup);

      const holderRing = new THREE.Mesh(tubeHolderRingGeo, darkMetalMat);
      holderRing.rotation.x = Math.PI / 2;
      holderRing.position.set(tx, 0.4, 0);
      rackGroup.add(holderRing);

      // Tubes sit cleanly inside sockets (bottom y = 0.07, top rim y = 0.61)
      const glassTube = new THREE.Mesh(
        new THREE.CylinderGeometry(0.068, 0.068, 0.54, 20, 1, true),
        glassMat
      );
      glassTube.position.set(tx, 0.34, 0);
      glassTube.renderOrder = 3;
      rackGroup.add(glassTube);

      const glassCap = new THREE.Mesh(tubeBottomCapGeo, glassMat);
      glassCap.rotation.x = Math.PI / 2;
      glassCap.position.set(tx, 0.071, 0);
      glassCap.renderOrder = 3;
      rackGroup.add(glassCap);

      const liqMat = new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        emissive: 0x0284c7,
        emissiveIntensity: 0.1,
        roughness: 0.14,
        transparent: true,
        opacity: 0.72,
      });
      const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.056, 0.48, 18), liqMat);
      liq.position.set(tx, 0.075, 0);
      liq.renderOrder = 1;
      liq.visible = false;
      rackGroup.add(liq);
      tubeLiquidMeshes.push(liq);

      const menMat = new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.88,
        side: THREE.DoubleSide,
      });
      const meniscus = new THREE.Mesh(meniscusGeo, menMat);
      meniscus.rotation.x = -Math.PI / 2;
      meniscus.position.set(tx, 0.075, 0);
      meniscus.renderOrder = 2;
      meniscus.visible = false;
      rackGroup.add(meniscus);
      tubeMeniscusMeshes.push(meniscus);
    }

    // --- 3. Developing TLC Chamber & Silica Plate on Right (x = 1.55) ---
    const tlcGroup = new THREE.Group();
    tlcGroup.position.set(1.55, 0, 0.12);
    scene.add(tlcGroup);

    const jarBase = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.06, 0.62), darkMetalMat);
    jarBase.position.set(0, 0.03, 0);
    tlcGroup.add(jarBase);

    const jarWalls = new THREE.Mesh(new THREE.BoxGeometry(0.84, 1.62, 0.52), glassMat);
    jarWalls.position.set(0, 0.87, 0);
    jarWalls.renderOrder = 3;
    tlcGroup.add(jarWalls);

    const jarLid = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.06, 0.56), darkMetalMat);
    jarLid.position.set(0, 1.71, 0);
    tlcGroup.add(jarLid);

    // Solvent pool at bottom of TLC chamber
    const tlcPool = new THREE.Mesh(
      new THREE.BoxGeometry(0.78, 0.12, 0.46),
      new THREE.MeshPhysicalMaterial({
        color: 0xbae6fd,
        emissive: 0x0284c7,
        emissiveIntensity: 0.1,
        roughness: 0.12,
        transparent: true,
        opacity: 0.58,
      })
    );
    tlcPool.position.set(0, 0.12, 0);
    tlcPool.renderOrder = 1;
    tlcGroup.add(tlcPool);

    // Tilted silica-backed TLC plate (lines and spots parented to plate so they tilt together)
    const tlcPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.56, 1.32, 0.026),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.88 })
    );
    tlcPlate.position.set(0, 0.78, 0);
    tlcPlate.rotation.x = -0.06;
    tlcGroup.add(tlcPlate);

    const baseline = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.01, 0.008),
      new THREE.MeshBasicMaterial({ color: 0x64748b })
    );
    baseline.position.set(0, -0.5, 0.015);
    tlcPlate.add(baseline);

    const solventFront = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.012, 0.008),
      new THREE.MeshBasicMaterial({ color: 0x0284c7 })
    );
    solventFront.position.set(0, 0.5, 0.015);
    tlcPlate.add(solventFront);

    const tlcSpotMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i += 1) {
      const spot = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0xf59e0b, roughness: 0.4 })
      );
      spot.scale.set(1.1, 1.1, 0.35);
      spot.position.set((i - 1) * 0.15, -0.5, 0.018);
      tlcPlate.add(spot);
      tlcSpotMeshes.push(spot);
    }

    let targetRackX = -0.75;
    let currentRackX = -0.75;

    const syncApparatus = () => {
      const p = propsRef.current;

      // Update column bands
      for (let i = 0; i < 3; i += 1) {
        const mesh = bandMeshes[i];
        const b = p.bands[i];
        if (!b || b.columnProgress >= 1.04) {
          mesh.visible = false;
        } else {
          mesh.visible = true;
          const clampedProg = Math.max(0, Math.min(1, b.columnProgress));
          const yPos = SILICA_BOTTOM + SILICA_HEIGHT * (1 - clampedProg);
          mesh.position.set(0, yPos, 0);
          mesh.scale.set(1, Math.max(0.55, Math.min(2.4, b.bandwidth)), 1);
          (mesh.material as THREE.MeshStandardMaterial).color.set(b.colorHex);
          (mesh.material as THREE.MeshStandardMaterial).emissive.set(b.colorHex);
        }

        // Update TLC spot height in tlcPlate local coordinates (-0.50 -> +0.50)
        const spot = tlcSpotMeshes[i];
        if (b) {
          spot.visible = true;
          const tlcBase = -0.5;
          const tlcTop = 0.5;
          spot.position.y = tlcBase + b.rf * (tlcTop - tlcBase);
          (spot.material as THREE.MeshStandardMaterial).color.set(b.colorHex);
        } else {
          spot.visible = false;
        }
      }

      // Update fraction collector tubes (bottom seated at y = 0.075)
      for (let i = 0; i < 8; i += 1) {
        const liq = tubeLiquidMeshes[i];
        const men = tubeMeniscusMeshes[i];
        const tState = p.tubes[i];
        if (!tState || tState.fillFraction <= 0.01) {
          liq.visible = false;
          men.visible = false;
        } else {
          const hScale = Math.max(0.05, Math.min(1, tState.fillFraction));
          const liqH = 0.48 * hScale;
          liq.visible = true;
          liq.scale.set(1, hScale, 1);
          liq.position.y = 0.075 + liqH * 0.5;
          const mat = liq.material as THREE.MeshPhysicalMaterial;
          mat.color.set(tState.colorHex);
          mat.emissive.set(tState.colorHex);
          mat.emissiveIntensity = tState.tintOpacity > 0.08 ? 0.24 : 0.08;
          mat.opacity = 0.64 + tState.tintOpacity * 0.3;

          men.visible = true;
          men.position.y = 0.075 + liqH;
          const menMat = men.material as THREE.MeshBasicMaterial;
          menMat.color.set(tState.colorHex).lerp(new THREE.Color(0xffffff), 0.35);
        }
      }

      // Align active tube directly beneath column tip (x = -0.75)
      targetRackX = -0.75 - p.activeTubeIndex * TUBE_SPACING;

      // Tint drop with currently eluting band if near column exit
      const elutingBand = p.bands.find(
        (b) => b.columnProgress >= 0.88 && b.columnProgress <= 1.06
      );
      if (elutingBand) {
        dropMat.color.set(elutingBand.colorHex);
        dropMat.emissive.set(elutingBand.colorHex);
        dropMat.opacity = 0.94;
      } else {
        dropMat.color.setHex(0xbae6fd);
        dropMat.emissive.setHex(0x0284c7);
        dropMat.opacity = 0.85;
      }
    };

    syncApparatus();

    let camTargetPos = CAMERA_PRESETS.bench.position.clone();
    let camTargetLook = CAMERA_PRESETS.bench.target.clone();
    let transitionActive = false;

    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();
    const gl = renderer.getContext();
    const gl2 =
      typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext
        ? gl
        : null;

    const afterDraw = (fn: () => void) => {
      if (isSoftwareGl && gl2) {
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        if (sync) {
          gl2.flush();
          const poll = () => {
            if (disposed) {
              gl2.deleteSync(sync);
              return;
            }
            const status = gl2.clientWaitSync(sync, 0, 0);
            if (status === gl2.ALREADY_SIGNALED || status === gl2.CONDITION_SATISFIED) {
              gl2.deleteSync(sync);
              window.setTimeout(fn, 65);
            } else {
              window.setTimeout(poll, 16);
            }
          };
          window.setTimeout(poll, 16);
          return;
        }
      }
      requestAnimationFrame(fn);
    };

    function animate() {
      if (disposed) return;
      const dt = Math.min(0.05, clock.getDelta());
      const t = clock.elapsedTime;
      const p = propsRef.current;

      currentRackX = THREE.MathUtils.damp(currentRackX, targetRackX, 7, dt);
      rackGroup.position.x = currentRackX;

      if (p.isRunning && !prefersReduced) {
        dropMesh.visible = true;
        const dropCycle = (t * 1.8) % 1;
        dropMesh.position.set(0, 0.68 - dropCycle * 0.32, 0);
      } else {
        dropMesh.visible = false;
      }

      if (transitionActive) {
        camera.position.lerp(camTargetPos, 0.12);
        controls.target.lerp(camTargetLook, 0.12);
        if (
          camera.position.distanceTo(camTargetPos) < 0.02 &&
          controls.target.distanceTo(camTargetLook) < 0.02
        ) {
          transitionActive = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(() => {
          if (!disposed) animate();
        });
      } else {
        frameId = requestAnimationFrame(animate);
      }
    }

    apiRef.current = {
      syncApparatus,
      goToPreset: (presetId: CameraPresetId) => {
        const cp = CAMERA_PRESETS[presetId];
        camTargetPos = cp.position.clone();
        camTargetLook = cp.target.clone();
        transitionActive = true;
      },
      setAutoRotate: (enabled: boolean) => {
        controls.autoRotate = enabled && !isSoftwareGl && !prefersReduced;
      },
    };

    const handleControlStart = () => {
      transitionActive = false;
    };
    controls.addEventListener('start', handleControlStart);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
    };
    const handleContextRestored = () => {
      syncApparatus();
      animate();
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w <= 0 || h <= 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      benchTex.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncApparatus();
  }, [bands, tubes, activeTubeIndex, elutedVolumeMl, isRunning, solventPolarityPct]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    apiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div
        ref={mountRef}
        className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[400px]"
        aria-label="Interactive 3D packed silica column chromatography apparatus, fraction collector rack, and TLC plate"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Eluted Volume = {elutedVolumeMl.toFixed(1)} mL · Polarity = {solventPolarityPct}%
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="chrom-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="chrom-cam-preset"
            value={activePreset}
            onChange={(e) => handlePresetClick(e.target.value as CameraPresetId)}
            className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
          >
            {(Object.values(CAMERA_PRESETS) as CameraPreset[]).map((cp) => (
              <option key={cp.id} value={cp.id}>
                {cp.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-[11px] text-slate-400 sm:inline">
            Drag to orbit · Scroll to zoom
          </span>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoRotate
                ? 'border-emerald-400 bg-emerald-950 text-emerald-200'
                : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Orbit
          </button>
          <button
            type="button"
            onClick={() => handlePresetClick('bench')}
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset View
          </button>
        </div>
      </div>
    </div>
  );
}
