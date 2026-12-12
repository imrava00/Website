import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface CalorimetryViewer3DProps {
  currentTempC: number;
  deltaTC: number;
  solutionVolumeMl: number;
  reactionType: 'exothermic' | 'endothermic';
  hasBubbles: boolean;
  isMixing: boolean;
  triggerCount: number;
  experimentLabel: string;
}

type CameraPresetId = 'bench' | 'cutaway' | 'thermometer';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  bench: {
    id: 'bench',
    label: 'Lab Bench',
    position: new THREE.Vector3(2.85, 2.65, 4.35),
    target: new THREE.Vector3(0.25, 1.05, 0),
  },
  cutaway: {
    id: 'cutaway',
    label: 'Vessel Cutaway',
    position: new THREE.Vector3(0.2, 1.95, 2.85),
    target: new THREE.Vector3(-0.35, 1.0, 0),
  },
  thermometer: {
    id: 'thermometer',
    label: 'Thermometer LCD',
    position: new THREE.Vector3(0.85, 1.45, 2.25),
    target: new THREE.Vector3(1.28, 0.48, 0.32),
  },
};


function createThermometerScreen(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (tempC: number, deltaT: number, experimentLabel: string) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;

  const update = (tempC: number, deltaT: number, experimentLabel: string) => {
    if (!ctx) return;
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = '#1e3a52';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#0f273c';
    ctx.fillRect(12, 12, 488, 44);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('CALORIMETER THERMISTOR', 24, 34);

    // Main Temperature readout
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('SOLUTION TEMP', 26, 86);

    const isHot = deltaT > 0.15;
    const isCold = deltaT < -0.15;
    ctx.fillStyle = isHot ? '#fb923c' : isCold ? '#38bdf8' : '#e2e8f0';
    ctx.font = 'bold 74px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${tempC.toFixed(2)} °C`, 26, 152);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 212);
    ctx.lineTo(490, 212);
    ctx.stroke();

    const sign = deltaT >= 0 ? '+' : '';
    ctx.fillStyle = isHot ? '#fdba74' : isCold ? '#7dd3fc' : '#94a3b8';
    ctx.font = 'bold 26px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`ΔT = ${sign}${deltaT.toFixed(2)} °C`, 26, 250);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(experimentLabel.slice(0, 34), 26, 286);

    texture.needsUpdate = true;
  };

  return { texture, update };
}

interface BubbleParticle {
  mesh: THREE.Mesh;
  speed: number;
  radius: number;
  angle: number;
}

export function CalorimetryViewer3D({
  currentTempC,
  deltaTC,
  solutionVolumeMl,
  reactionType,
  hasBubbles,
  isMixing,
  triggerCount,
  experimentLabel,
}: CalorimetryViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    currentTempC,
    deltaTC,
    solutionVolumeMl,
    reactionType,
    hasBubbles,
    isMixing,
    experimentLabel,
    autoRotate,
  });
  propsRef.current = {
    currentTempC,
    deltaTC,
    solutionVolumeMl,
    reactionType,
    hasBubbles,
    isMixing,
    experimentLabel,
    autoRotate,
  };

  const apiRef = useRef<{
    syncState: () => void;
    triggerReactionDrop: () => void;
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
      minDistance: 1.6,
      maxDistance: 11.0,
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
    camera.position.copy(CAMERA_PRESETS.bench.position);
    controls.target.copy(CAMERA_PRESETS.bench.target);

    // Lighting
    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 7.2, 4.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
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
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 3.6),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.2, 0.004, 0.05);
    scene.add(shadowPlane);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.9,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.45,
      metalness: 0.65,
    });
    const foamMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.52,
      metalness: 0.02,
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.06,
      metalness: 0.02,
      transmission: 0.86,
      transparent: true,
      opacity: 0.36,
      ior: 1.47,
    });

    // --- Calorimeter Vessel Assembly at (-0.35, 0, 0) ---
    const vesselGroup = new THREE.Group();
    vesselGroup.position.set(-0.35, 0, 0);
    scene.add(vesselGroup);

    // Outer insulated base + cutaway jacket
    const outerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.98, 0.14, 36), darkMetalMat);
    outerBase.position.set(0, 0.07, 0);
    outerBase.castShadow = true;
    outerBase.receiveShadow = true;
    vesselGroup.add(outerBase);

    const outerJacket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.9, 0.92, 1.56, 36, 1, true),
      foamMat
    );
    outerJacket.position.set(0, 0.92, 0);
    vesselGroup.add(outerJacket);

    // Top insulated lid rim + acrylic cover
    const lidRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.9, 0.065, 16, 42),
      darkMetalMat
    );
    lidRim.rotation.x = Math.PI / 2;
    lidRim.position.set(0, 1.71, 0);
    vesselGroup.add(lidRim);

    const lidDisk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.88, 0.07, 36),
      new THREE.MeshPhysicalMaterial({
        color: 0xcbd5e1,
        roughness: 0.25,
        transparent: true,
        opacity: 0.58,
      })
    );
    lidDisk.position.set(0, 1.71, 0);
    vesselGroup.add(lidDisk);

    // Inner glass reaction cup
    const innerCup = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.65, 1.38, 32, 1, true),
      glassMat
    );
    innerCup.position.set(0, 0.88, 0);
    vesselGroup.add(innerCup);

    const innerBottom = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.04, 32),
      glassMat
    );
    innerBottom.position.set(0, 0.2, 0);
    vesselGroup.add(innerBottom);

    // Solution liquid column inside inner cup
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.06,
      roughness: 0.12,
      transmission: 0.56,
      transparent: true,
      opacity: 0.72,
      ior: 1.333,
    });
    const liquidMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.63, 0.61, 1.0, 32), liquidMat);
    liquidMesh.position.set(0, 0.22, 0);
    vesselGroup.add(liquidMesh);

    const thermalGlow = new THREE.PointLight(0x38bdf8, 0.35, 2.5);
    thermalGlow.position.set(0, 0.8, 0);
    vesselGroup.add(thermalGlow);

    // Motorized overhead stirrer shaft & symmetric 4-blade axial impeller
    const stirrerMotor = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.26, 20), darkMetalMat);
    stirrerMotor.position.set(0, 2.1, 0);
    stirrerMotor.castShadow = true;
    vesselGroup.add(stirrerMotor);

    // Lid bearing collar for stirrer shaft
    const shaftBushing = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.1, 16), darkMetalMat);
    shaftBushing.position.set(0, 1.71, 0);
    vesselGroup.add(shaftBushing);

    const stirrerShaftGroup = new THREE.Group();
    stirrerShaftGroup.position.set(0, 0, 0);
    vesselGroup.add(stirrerShaftGroup);

    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1.62, 14), steelMat);
    shaft.position.set(0, 1.21, 0);
    stirrerShaftGroup.add(shaft);

    const impellerHub = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.11, 18), steelMat);
    impellerHub.position.set(0, 0.42, 0);
    stirrerShaftGroup.add(impellerHub);

    const impellerCap = new THREE.Mesh(new THREE.SphereGeometry(0.036, 12, 10), steelMat);
    impellerCap.position.set(0, 0.365, 0);
    stirrerShaftGroup.add(impellerCap);

    // 4 identical radial blades pitched symmetrically around their own span axes
    const bladeGeo = new THREE.BoxGeometry(0.18, 0.072, 0.014);
    for (let i = 0; i < 4; i += 1) {
      const bladeHolder = new THREE.Group();
      bladeHolder.position.set(0, 0.42, 0);
      bladeHolder.rotation.y = (i * Math.PI) / 2;

      const blade = new THREE.Mesh(bladeGeo, steelMat);
      blade.position.set(0.13, 0, 0);
      blade.rotation.x = 0.46;
      bladeHolder.add(blade);

      stirrerShaftGroup.add(bladeHolder);
    }

    // Support stand rod behind vessel
    const standRod = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.5, 16), steelMat);
    standRod.position.set(-0.95, 1.25, -0.78);
    standRod.castShadow = true;
    vesselGroup.add(standRod);

    const standArm = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.07, 0.09), darkMetalMat);
    standArm.position.set(-0.46, 2.1, -0.39);
    standArm.rotation.y = -0.68;
    vesselGroup.add(standArm);

    // Digital thermistor probe dipping cleanly through lid grommet into solution
    const probeGrommet = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.048, 0.095, 16), darkMetalMat);
    probeGrommet.position.set(0.36, 1.71, 0.18);
    vesselGroup.add(probeGrommet);

    const probeRod = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.48, 12), steelMat);
    probeRod.position.set(0.36, 1.16, 0.18);
    vesselGroup.add(probeRod);

    const probeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.16, 16), darkMetalMat);
    probeCap.position.set(0.36, 1.88, 0.18);
    vesselGroup.add(probeCap);

    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.65 });
    const probeBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.036, 0.09, 14), rubberMat);
    probeBoot.position.set(0.36, 2.005, 0.18);
    vesselGroup.add(probeBoot);

    const probeCableAnchor = new THREE.Object3D();
    probeCableAnchor.position.set(0.36, 2.045, 0.18);
    vesselGroup.add(probeCableAnchor);

    // Reagent addition funnel / drop capsule on left side of lid
    const funnelTube = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.055, 0.42, 18), glassMat);
    funnelTube.position.set(-0.34, 1.88, 0.18);
    vesselGroup.add(funnelTube);

    // Falling reagent / pellet droplet animation object
    const dropPellet = new THREE.Mesh(
      new THREE.SphereGeometry(0.065, 14, 12),
      new THREE.MeshStandardMaterial({
        color: 0xf8fafc,
        roughness: 0.3,
        metalness: 0.25,
      })
    );
    dropPellet.visible = false;
    vesselGroup.add(dropPellet);

    // Gas bubbles pool for Mg + HCl
    const bubbles: BubbleParticle[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.024, 8, 8);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.08,
      transmission: 0.85,
      transparent: true,
      opacity: 0.72,
    });
    for (let i = 0; i < 24; i += 1) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      m.visible = false;
      vesselGroup.add(m);
      bubbles.push({
        mesh: m,
        speed: 0.35 + ((i * 19) % 10) * 0.05,
        radius: 0.08 + ((i * 13) % 10) * 0.045,
        angle: (i / 24) * Math.PI * 2,
      });
    }

    // --- Digital Thermometer Console at (1.28, 0, 0.32) ---
    const consoleGroup = new THREE.Group();
    consoleGroup.position.set(1.28, 0, 0.32);
    consoleGroup.rotation.y = -0.32;
    scene.add(consoleGroup);

    // Profile in XY: tall back deck at x = -0.48, sloped front face from (-0.04, 0.78) to (+0.48, 0.16)
    const consoleShape = new THREE.Shape();
    consoleShape.moveTo(-0.48, 0);
    consoleShape.lineTo(0.48, 0);
    consoleShape.lineTo(0.48, 0.16);
    consoleShape.lineTo(-0.04, 0.78);
    consoleShape.lineTo(-0.48, 0.78);
    consoleShape.closePath();

    const consoleGeo = new THREE.ExtrudeGeometry(consoleShape, {
      depth: 1.12,
      bevelEnabled: false,
    });
    consoleGeo.translate(0, 0, -0.56);
    consoleGeo.rotateY(-Math.PI / 2);

    const consoleMesh = new THREE.Mesh(consoleGeo, darkMetalMat);
    consoleMesh.castShadow = true;
    consoleMesh.receiveShadow = true;
    consoleGroup.add(consoleMesh);

    const screenApi = createThermometerScreen(maxAniso);
    // Exact slope angle & outward normal for flush screen placement (no clipping)
    const slopeDz = 0.48 - (-0.04); // 0.52
    const slopeDy = 0.78 - 0.16; // 0.62
    const slopeLen = Math.hypot(slopeDz, slopeDy);
    const slopeAngleX = -Math.atan2(slopeDz, slopeDy);
    const nY = slopeDz / slopeLen;
    const nZ = slopeDy / slopeLen;
    const midY = (0.78 + 0.16) * 0.5; // 0.47
    const midZ = (-0.04 + 0.48) * 0.5; // 0.22

    const screenBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.64, 0.014),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 })
    );
    screenBezel.position.set(0, midY + nY * 0.008, midZ + nZ * 0.008);
    screenBezel.rotation.x = slopeAngleX;
    consoleGroup.add(screenBezel);

    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.58),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(0, midY + nY * 0.017, midZ + nZ * 0.017);
    screenPlane.rotation.x = slopeAngleX;
    consoleGroup.add(screenPlane);

    // Top-deck BNC/DIN jack + rubber plug boot for thermistor cable
    const jackPlug = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.042, 0.08, 16),
      steelMat
    );
    jackPlug.position.set(-0.22, 0.81, -0.26);
    consoleGroup.add(jackPlug);

    const jackBoot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.032, 0.08, 14),
      rubberMat
    );
    jackBoot.position.set(-0.22, 0.88, -0.26);
    consoleGroup.add(jackBoot);

    const jackCableAnchor = new THREE.Object3D();
    jackCableAnchor.position.set(-0.22, 0.915, -0.26);
    consoleGroup.add(jackCableAnchor);

    scene.updateMatrixWorld(true);
    const probeTipWorld = new THREE.Vector3();
    probeCableAnchor.getWorldPosition(probeTipWorld);
    const jackTipWorld = new THREE.Vector3();
    jackCableAnchor.getWorldPosition(jackTipWorld);

    // Probe cable routed UP over the calorimeter lid rim (clear of r=0.97) and smoothly down into the jack boot
    const cableCurve = new THREE.CatmullRomCurve3([
      probeTipWorld.clone(),
      new THREE.Vector3(probeTipWorld.x + 0.08, 2.24, probeTipWorld.z),
      new THREE.Vector3(0.68, 2.05, 0.14),
      new THREE.Vector3(0.84, 1.24, 0.08),
      new THREE.Vector3(1.04, 1.06, 0.03),
      jackTipWorld.clone().add(new THREE.Vector3(-0.02, 0.06, 0.01)),
      jackTipWorld.clone(),
    ]);
    const cableMesh = new THREE.Mesh(
      new THREE.TubeGeometry(cableCurve, 44, 0.017, 10, false),
      rubberMat
    );
    scene.add(cableMesh);

    let dropTimer = -1;
    const triggerReactionDrop = () => {
      dropTimer = 0;
      dropPellet.visible = true;
    };

    const syncState = () => {
      const p = propsRef.current;
      // Scale liquid height cleanly with volume [50..250 mL]
      const volNorm = Math.max(0.25, Math.min(1.0, p.solutionVolumeMl / 220));
      const h = 0.4 + volNorm * 0.68;
      liquidMesh.scale.set(1, h, 1);
      liquidMesh.position.y = 0.22 + h * 0.5;

      // Thermal color cue
      const heatNorm = Math.min(1, Math.abs(p.deltaTC) / 14);
      if (p.deltaTC > 0.2) {
        const c = new THREE.Color(0xbae6fd).lerp(new THREE.Color(0xfb923c), heatNorm * 0.68);
        liquidMat.color.copy(c);
        liquidMat.emissive.setHex(0xea580c);
        liquidMat.emissiveIntensity = 0.08 + heatNorm * 0.28;
        thermalGlow.color.setHex(0xf97316);
        thermalGlow.intensity = 0.35 + heatNorm * 0.9;
      } else if (p.deltaTC < -0.2) {
        const c = new THREE.Color(0xbae6fd).lerp(new THREE.Color(0x38bdf8), heatNorm * 0.7);
        liquidMat.color.copy(c);
        liquidMat.emissive.setHex(0x0284c7);
        liquidMat.emissiveIntensity = 0.08 + heatNorm * 0.3;
        thermalGlow.color.setHex(0x38bdf8);
        thermalGlow.intensity = 0.35 + heatNorm * 0.8;
      } else {
        liquidMat.color.setHex(0xbae6fd);
        liquidMat.emissive.setHex(0x0ea5e9);
        liquidMat.emissiveIntensity = 0.06;
        thermalGlow.color.setHex(0x38bdf8);
        thermalGlow.intensity = 0.3;
      }

      screenApi.update(p.currentTempC, p.deltaTC, p.experimentLabel);
    };

    syncState();

    let camTargetPos = CAMERA_PRESETS.bench.position.clone();
    let camTargetLook = CAMERA_PRESETS.bench.target.clone();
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

        // Spin propeller continuously
        stirrerShaftGroup.rotation.y += dt * (p.isMixing ? 11.5 : 4.2);

        // Animate falling pellet/reagent drop
        if (dropTimer >= 0) {
          dropTimer += dt;
          const progress = Math.min(1, dropTimer / 0.55);
          dropPellet.position.set(-0.34 * (1 - progress * 0.4), 1.86 - progress * 1.32, 0.18);
          if (progress >= 1) {
            dropTimer = -1;
            dropPellet.visible = false;
          }
        }

        // Animate H2 bubbles during Mg + HCl reaction
        const showBubbles = p.hasBubbles && Math.abs(p.deltaTC) > 0.25;
        const liquidTopY = liquidMesh.position.y + liquidMesh.scale.y * 0.48;
        for (let i = 0; i < bubbles.length; i += 1) {
          const b = bubbles[i];
          b.mesh.visible = showBubbles;
          if (showBubbles) {
            const cycle = (elapsed * b.speed + i * 0.13) % 1;
            const y = 0.28 + cycle * Math.max(0.25, liquidTopY - 0.3);
            const swirl = b.angle + elapsed * 1.4;
            b.mesh.position.set(
              Math.cos(swirl) * b.radius,
              y,
              Math.sin(swirl) * b.radius
            );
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
      syncState,
      triggerReactionDrop,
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
      syncState();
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
    apiRef.current?.syncState();
  }, [currentTempC, deltaTC, solutionVolumeMl, reactionType, hasBubbles, isMixing, experimentLabel]);

  const prevTriggerRef = useRef(triggerCount);
  useEffect(() => {
    if (prevTriggerRef.current !== triggerCount) {
      prevTriggerRef.current = triggerCount;
      apiRef.current?.triggerReactionDrop();
    }
  }, [triggerCount]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    apiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-800">
      <div
        ref={mountRef}
        className="relative h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[400px]"
        aria-label="Interactive 3D constant-pressure calorimeter with propeller stirrer, thermistor probe, and digital thermometer"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              T = {currentTempC.toFixed(2)} °C · ΔT = {deltaTC.toFixed(2)} °C
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="calorimetry-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="calorimetry-cam-preset"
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
