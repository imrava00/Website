import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface GalvanicCellViewer3DProps {
  leftSymbol: string;
  leftMetalHex: string;
  leftSolutionHex: string;
  leftConcM: number;
  rightSymbol: string;
  rightMetalHex: string;
  rightSolutionHex: string;
  rightConcM: number;
  cellPotentialV: number; // E_right - E_left (with sign)
  saltBridgeConnected: boolean;
}

type CameraPresetId = 'cell' | 'salt-bridge' | 'voltmeter';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  cell: {
    id: 'cell',
    label: 'Galvanic Cell',
    position: new THREE.Vector3(0.25, 2.55, 5.15),
    target: new THREE.Vector3(0, 1.05, 0),
  },
  'salt-bridge': {
    id: 'salt-bridge',
    label: 'Salt Bridge',
    position: new THREE.Vector3(0, 2.15, 3.05),
    target: new THREE.Vector3(0, 1.35, 0.15),
  },
  voltmeter: {
    id: 'voltmeter',
    label: 'Voltmeter LCD',
    position: new THREE.Vector3(0, 2.45, 2.15),
    target: new THREE.Vector3(0, 1.98, -0.75),
  },
};


function createVoltmeterScreen(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (
    voltage: number,
    leftSymbol: string,
    rightSymbol: string,
    saltConnected: boolean
  ) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;

  const update = (
    voltage: number,
    leftSymbol: string,
    rightSymbol: string,
    saltConnected: boolean
  ) => {
    if (!ctx) return;
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#1e3a52';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);

    ctx.fillStyle = '#0f273c';
    ctx.fillRect(12, 12, 488, 42);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 19px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('POTENTIOMETER (E_right - E_left)', 22, 33);

    if (!saltConnected) {
      ctx.fillStyle = '#fbbf24';
      ctx.font = 'bold 46px "CMU Serif", "KaTeX_Main", Georgia, serif';
      ctx.fillText('OPEN CIRCUIT', 26, 128);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '600 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
      ctx.fillText('Insert KNO3 salt bridge to close circuit', 26, 206);
    } else {
      const sign = voltage >= 0 ? '+' : '';
      ctx.fillStyle = Math.abs(voltage) < 0.005 ? '#94a3b8' : voltage >= 0 ? '#34d399' : '#fb7185';
      ctx.font = 'bold 70px "CMU Serif", "KaTeX_Main", Georgia, serif';
      ctx.fillText(`${sign}${voltage.toFixed(3)} V`, 26, 126);

      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(22, 182);
      ctx.lineTo(490, 182);
      ctx.stroke();

      const anodeLabel = voltage >= 0 ? `${leftSymbol} (Anode)` : `${rightSymbol} (Anode)`;
      const cathodeLabel = voltage >= 0 ? `${rightSymbol} (Cathode)` : `${leftSymbol} (Cathode)`;
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '600 19px "CMU Serif", "KaTeX_Main", Georgia, serif';
      ctx.fillText(
        Math.abs(voltage) < 0.005
          ? 'At Equilibrium (ΔG = 0)'
          : `e⁻ flow: ${anodeLabel} -> ${cathodeLabel}`,
        24,
        214
      );
    }

    texture.needsUpdate = true;
  };

  return { texture, update };
}

export function GalvanicCellViewer3D({
  leftSymbol,
  leftMetalHex,
  leftSolutionHex,
  leftConcM,
  rightSymbol,
  rightMetalHex,
  rightSolutionHex,
  rightConcM,
  cellPotentialV,
  saltBridgeConnected,
}: GalvanicCellViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('cell');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    leftSymbol,
    leftMetalHex,
    leftSolutionHex,
    leftConcM,
    rightSymbol,
    rightMetalHex,
    rightSolutionHex,
    rightConcM,
    cellPotentialV,
    saltBridgeConnected,
    autoRotate,
  });
  propsRef.current = {
    leftSymbol,
    leftMetalHex,
    leftSolutionHex,
    leftConcM,
    rightSymbol,
    rightMetalHex,
    rightSolutionHex,
    rightConcM,
    cellPotentialV,
    saltBridgeConnected,
    autoRotate,
  };

  const apiRef = useRef<{
    syncCell: () => void;
    goToPreset: (presetId: CameraPresetId) => void;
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
      maxPolarAngle: Math.PI * 0.54,
      minPolarAngle: 0.12,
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
      prefersReduced: prefersReducedMotion,
      maxAniso,
      dispose: disposeSceneContext,
    } = ctx3d;
    camera.position.copy(CAMERA_PRESETS.cell.position);
    controls.target.copy(CAMERA_PRESETS.cell.target);

    // Lighting
    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 7.2, 4.8);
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

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-4.0, 3.8, -3.5);
    scene.add(rimLight);

    // Benchtop
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.4, 8),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.78,
        metalness: 0.08,
      })
    );
    bench.position.set(0, -0.2, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    for (const sx of [-1.22, 1.22]) {
      const sh = new THREE.Mesh(
        new THREE.PlaneGeometry(2.2, 2.2),
        new THREE.MeshBasicMaterial({
          map: contactShadowTex,
          transparent: true,
          depthWrite: false,
          opacity: 0.75,
        })
      );
      sh.rotation.x = -Math.PI / 2;
      sh.position.set(sx, 0.004, 0.12);
      scene.add(sh);
    }

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.05,
      metalness: 0.02,
      transmission: 0.88,
      transparent: true,
      opacity: 0.36,
      ior: 1.47,
    });
    const darkPlasticMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.48,
      metalness: 0.35,
    });

    const buildBeaker = (xPos: number) => {
      const group = new THREE.Group();
      group.position.set(xPos, 0, 0.15);
      scene.add(group);

      const wall = new THREE.Mesh(
        new THREE.CylinderGeometry(0.68, 0.66, 1.48, 36, 1, true),
        glassMat
      );
      wall.position.set(0, 0.76, 0);
      wall.castShadow = true;
      group.add(wall);

      const base = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.66, 0.05, 36), glassMat);
      base.position.set(0, 0.025, 0);
      group.add(base);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.68, 0.024, 12, 36), glassMat);
      rim.rotation.x = Math.PI / 2;
      rim.position.set(0, 1.5, 0);
      group.add(rim);

      const solMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.1,
        transmission: 0.64,
        transparent: true,
        opacity: 0.56,
        ior: 1.333,
      });
      const solution = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.62, 0.98, 32), solMat);
      solution.position.set(0, 0.54, 0);
      group.add(solution);

      const metalMat = new THREE.MeshStandardMaterial({
        color: 0x94a3b8,
        roughness: 0.28,
        metalness: 0.86,
      });
      const electrode = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.42, 0.065), metalMat);
      electrode.position.set(xPos < 0 ? -0.26 : 0.26, 0.94, 0);
      electrode.castShadow = true;
      group.add(electrode);

      return { group, solMat, metalMat, electrode };
    };

    const leftBeaker = buildBeaker(-1.22);
    const rightBeaker = buildBeaker(1.22);

    // --- U-Tube Salt Bridge ---
    const bridgeGroup = new THREE.Group();
    scene.add(bridgeGroup);

    const bridgeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.92, 0.68, 0.15),
      new THREE.Vector3(-0.92, 1.48, 0.15),
      new THREE.Vector3(-0.62, 1.78, 0.15),
      new THREE.Vector3(0, 1.84, 0.15),
      new THREE.Vector3(0.62, 1.78, 0.15),
      new THREE.Vector3(0.92, 1.48, 0.15),
      new THREE.Vector3(0.92, 0.68, 0.15),
    ]);
    const bridgeGlass = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 48, 0.11, 18, false),
      glassMat
    );
    bridgeGroup.add(bridgeGlass);

    const bridgeGel = new THREE.Mesh(
      new THREE.TubeGeometry(bridgeCurve, 48, 0.082, 14, false),
      new THREE.MeshPhysicalMaterial({
        color: 0xe2e8f0,
        roughness: 0.25,
        transmission: 0.45,
        transparent: true,
        opacity: 0.55,
      })
    );
    bridgeGroup.add(bridgeGel);

    // Cotton porous plugs at both tips
    const plugGeo = new THREE.CylinderGeometry(0.085, 0.085, 0.11, 14);
    const plugMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 });
    const plugL = new THREE.Mesh(plugGeo, plugMat);
    plugL.position.set(-0.92, 0.72, 0.15);
    const plugR = new THREE.Mesh(plugGeo, plugMat);
    plugR.position.set(0.92, 0.72, 0.15);
    bridgeGroup.add(plugL, plugR);

    // Ion beads inside salt bridge (K+ gold/amber & NO3- cyan)
    const cationBeads: Array<{ mesh: THREE.Mesh; offset: number }> = [];
    const anionBeads: Array<{ mesh: THREE.Mesh; offset: number }> = [];
    const ionGeo = new THREE.SphereGeometry(0.036, 10, 10);
    const cationMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    const anionMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });

    for (let i = 0; i < 6; i += 1) {
      const cm = new THREE.Mesh(ionGeo, cationMat);
      bridgeGroup.add(cm);
      cationBeads.push({ mesh: cm, offset: i / 6 });

      const am = new THREE.Mesh(ionGeo, anionMat);
      bridgeGroup.add(am);
      anionBeads.push({ mesh: am, offset: i / 6 });
    }

    // --- Digital Voltmeter Stand & Console at (0, 0, -0.78) ---
    const meterGroup = new THREE.Group();
    meterGroup.position.set(0, 0, -0.78);
    scene.add(meterGroup);

    const meterPedestal = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.22, 0.9), darkPlasticMat);
    meterPedestal.position.set(0, 0.11, 0);
    meterPedestal.castShadow = true;
    meterGroup.add(meterPedestal);

    const meterPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.32, 20), darkPlasticMat);
    meterPost.position.set(0, 0.86, -0.05);
    meterGroup.add(meterPost);

    const meterHousing = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.94, 0.36), darkPlasticMat);
    meterHousing.position.set(0, 1.92, 0);
    meterHousing.rotation.x = -0.22;
    meterHousing.castShadow = true;
    meterGroup.add(meterHousing);

    const screenApi = createVoltmeterScreen(maxAniso);
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.58, 0.78),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(0, 1.92 + Math.sin(0.22) * 0.185, Math.cos(0.22) * 0.185);
    screenPlane.rotation.x = -0.22;
    meterGroup.add(screenPlane);

    // Banana jack terminals on meter housing (left = black COM, right = red V+)
    const jackL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.09, 14),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.3 })
    );
    jackL.rotation.x = Math.PI / 2;
    jackL.position.set(-0.62, 1.56, 0.2);
    const jackR = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.09, 14),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.3 })
    );
    jackR.rotation.x = Math.PI / 2;
    jackR.position.set(0.62, 1.56, 0.2);
    meterGroup.add(jackL, jackR);

    // Insulated leads connecting electrodes -> voltmeter terminals
    const leftWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.48, 1.65, 0.15),
      new THREE.Vector3(-1.55, 2.22, -0.05),
      new THREE.Vector3(-1.08, 2.15, -0.45),
      new THREE.Vector3(-0.62, 1.56, -0.58),
    ]);
    const rightWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.48, 1.65, 0.15),
      new THREE.Vector3(1.55, 2.22, -0.05),
      new THREE.Vector3(1.08, 2.15, -0.45),
      new THREE.Vector3(0.62, 1.56, -0.58),
    ]);
    const fullElectronCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.48, 1.65, 0.15),
      new THREE.Vector3(-1.55, 2.22, -0.05),
      new THREE.Vector3(-1.08, 2.15, -0.45),
      new THREE.Vector3(-0.62, 1.56, -0.58),
      new THREE.Vector3(0.62, 1.56, -0.58),
      new THREE.Vector3(1.08, 2.15, -0.45),
      new THREE.Vector3(1.55, 2.22, -0.05),
      new THREE.Vector3(1.48, 1.65, 0.15),
    ]);

    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(leftWireCurve, 32, 0.022, 8, false),
        new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.55 })
      )
    );
    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(rightWireCurve, 32, 0.022, 8, false),
        new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.5 })
      )
    );

    // Electron beads along wire path
    const electronBeads: Array<{ mesh: THREE.Mesh; offset: number }> = [];
    const eGeo = new THREE.SphereGeometry(0.044, 12, 12);
    const eMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 1.4,
      roughness: 0.15,
    });
    for (let i = 0; i < 10; i += 1) {
      const m = new THREE.Mesh(eGeo, eMat);
      scene.add(m);
      electronBeads.push({ mesh: m, offset: i / 10 });
    }

    let currentBridgeLift = propsRef.current.saltBridgeConnected ? 0 : 0.78;

    const syncCell = () => {
      const p = propsRef.current;

      leftBeaker.metalMat.color.set(p.leftMetalHex);
      rightBeaker.metalMat.color.set(p.rightMetalHex);

      leftBeaker.solMat.color.set(p.leftSolutionHex);
      const lConcNorm = Math.min(1, Math.max(0.08, p.leftConcM / 1.5));
      leftBeaker.solMat.opacity =
        p.leftSolutionHex.toLowerCase() === '#e0f2fe'
          ? 0.34 + lConcNorm * 0.16
          : 0.42 + lConcNorm * 0.42;

      rightBeaker.solMat.color.set(p.rightSolutionHex);
      const rConcNorm = Math.min(1, Math.max(0.08, p.rightConcM / 1.5));
      rightBeaker.solMat.opacity =
        p.rightSolutionHex.toLowerCase() === '#e0f2fe'
          ? 0.34 + rConcNorm * 0.16
          : 0.42 + rConcNorm * 0.42;

      screenApi.update(
        p.cellPotentialV,
        p.leftSymbol,
        p.rightSymbol,
        p.saltBridgeConnected
      );
    };

    syncCell();

    let camTargetPos = CAMERA_PRESETS.cell.position.clone();
    let camTargetLook = CAMERA_PRESETS.cell.target.clone();
    let transitionActive = false;

    let frameId = 0;
    let renderBusy = false;
    const clock = new THREE.Clock();

    const afterDraw = (fn: () => void) => {
      requestAnimationFrame(() => requestAnimationFrame(fn));
    };

    function tick() {
      if (renderBusy) return;
      renderBusy = true;

      const delay = isSoftwareGl ? 60 : 0;
      const schedule = isSoftwareGl
        ? (cb: () => void) => window.setTimeout(cb, delay)
        : requestAnimationFrame;

      frameId = schedule(() => {
        const dt = Math.min(0.05, clock.getDelta());
        const elapsed = clock.elapsedTime;
        const p = propsRef.current;

        // Smooth salt bridge lift when disconnected
        const targetLift = p.saltBridgeConnected ? 0 : 0.78;
        currentBridgeLift += (targetLift - currentBridgeLift) * Math.min(1, dt * 8);
        bridgeGroup.position.y = currentBridgeLift;

        const hasCurrent = p.saltBridgeConnected && Math.abs(p.cellPotentialV) >= 0.005;
        const dir = p.cellPotentialV >= 0 ? 1 : -1; // +1 = Left->Right, -1 = Right->Left
        const speed = 0.12 + Math.min(0.45, Math.abs(p.cellPotentialV) * 0.16);

        for (const e of electronBeads) {
          e.mesh.visible = hasCurrent;
          if (hasCurrent) {
            const u = (((e.offset + dir * elapsed * speed) % 1) + 1) % 1;
            fullElectronCurve.getPointAt(u, e.mesh.position);
          }
        }

        // Cations (K+) move toward Cathode; Anions (NO3-) move toward Anode
        const ionSpeed = 0.08 + Math.min(0.22, Math.abs(p.cellPotentialV) * 0.08);
        for (const c of cationBeads) {
          c.mesh.visible = hasCurrent;
          if (hasCurrent) {
            const u = (((c.offset + dir * elapsed * ionSpeed) % 1) + 1) % 1;
            bridgeCurve.getPointAt(u, c.mesh.position);
          }
        }
        for (const a of anionBeads) {
          a.mesh.visible = hasCurrent;
          if (hasCurrent) {
            const u = (((a.offset - dir * elapsed * ionSpeed) % 1) + 1) % 1;
            bridgeCurve.getPointAt(u, a.mesh.position);
          }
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

        const done = () => {
          renderBusy = false;
          tick();
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    apiRef.current = {
      syncCell,
      goToPreset: (presetId: CameraPresetId) => {
        const preset = CAMERA_PRESETS[presetId];
        camTargetPos = preset.position.clone();
        camTargetLook = preset.target.clone();
        transitionActive = true;
      },
      setAutoRotate: (enabled: boolean) => {
        controls.autoRotate = enabled && !isSoftwareGl && !prefersReducedMotion;
      },
    };

    const handleControlStart = () => {
      transitionActive = false;
    };
    controls.addEventListener('start', handleControlStart);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      syncCell();
      tick();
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

    tick();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      benchTex.dispose();
      screenApi.texture.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncCell();
  }, [
    leftSymbol,
    leftMetalHex,
    leftSolutionHex,
    leftConcM,
    rightSymbol,
    rightMetalHex,
    rightSolutionHex,
    rightConcM,
    cellPotentialV,
    saltBridgeConnected,
  ]);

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
        aria-label="Interactive 3D galvanic cell with two half-cells, U-tube salt bridge, electron flow, and digital potentiometer"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {leftSymbol} | {rightSymbol} · E_cell = {cellPotentialV.toFixed(3)} V
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="galvanic-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="galvanic-cam-preset"
            value={activePreset}
            onChange={(e) => handlePresetClick(e.target.value as CameraPresetId)}
            className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
          >
            {(Object.values(CAMERA_PRESETS) as CameraPreset[]).map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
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
            onClick={() => handlePresetClick('cell')}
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
