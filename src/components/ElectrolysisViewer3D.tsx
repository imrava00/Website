import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface ElectrolysisViewer3DProps {
  electrolyteId: 'cuso4' | 'h2so4' | 'agno3' | 'nacl';
  electrolyteLabel: string;
  anodeType: 'active' | 'inert';
  currentA: number;
  voltageV: number;
  elapsedTimeS: number;
  chargeC: number;
  cathodeMassG: number;
  cathodeGasMl: number;
  anodeGasMl: number;
  anodeGasType: 'none' | 'o2' | 'cl2';
  cathodeGasType: 'none' | 'h2';
  platedMetal: 'none' | 'cu' | 'ag';
  solutionHex: string;
  isRunning: boolean;
}

type CameraPresetId = 'bench' | 'electrodes' | 'tubes' | 'psu';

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
    position: new THREE.Vector3(0.45, 2.55, 5.25),
    target: new THREE.Vector3(0.25, 1.12, 0),
  },
  electrodes: {
    id: 'electrodes',
    label: 'Electrodes',
    position: new THREE.Vector3(-0.58, 1.25, 2.75),
    target: new THREE.Vector3(-0.58, 0.85, 0),
  },
  tubes: {
    id: 'tubes',
    label: 'Gas Tubes',
    position: new THREE.Vector3(-0.58, 2.35, 3.05),
    target: new THREE.Vector3(-0.58, 1.85, 0),
  },
  psu: {
    id: 'psu',
    label: 'Power Supply',
    position: new THREE.Vector3(1.18, 1.48, 2.42),
    target: new THREE.Vector3(1.38, 0.56, 0.14),
  },
};


function createGraduationTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 512);
    ctx.strokeStyle = 'rgba(226, 232, 240, 0.85)';
    ctx.fillStyle = 'rgba(226, 232, 240, 0.9)';
    ctx.font = 'bold 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    for (let i = 0; i <= 20; i += 1) {
      const y = 36 + (i / 20) * 440;
      const isMajor = i % 5 === 0;
      ctx.lineWidth = isMajor ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(96, y);
      ctx.lineTo(isMajor ? 148 : 126, y);
      ctx.stroke();
      if (isMajor) {
        ctx.fillText(`${i * 5}`, 154, y);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createPowerSupplyScreen(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (
    currentA: number,
    voltageV: number,
    chargeC: number,
    elapsedTimeS: number,
    electrolyteLabel: string,
    isRunning: boolean
  ) => void;
} {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAniso;

  const update = (
    currentA: number,
    voltageV: number,
    chargeC: number,
    elapsedTimeS: number,
    electrolyteLabel: string,
    isRunning: boolean
  ) => {
    if (!ctx) return;
    ctx.fillStyle = '#06121b';
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = '#1e3a52';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#0f273c';
    ctx.fillRect(12, 12, 488, 44);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 19px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('DC CONSTANT-CURRENT SUPPLY', 24, 34);

    ctx.fillStyle = isRunning ? '#34d399' : '#94a3b8';
    ctx.font = 'bold 15px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(isRunning ? 'OUTPUT ON' : 'STANDBY', 486, 34);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 17px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('CURRENT (I)', 26, 86);
    ctx.fillText('TERMINAL (V)', 282, 86);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 62px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${currentA.toFixed(2)} A`, 24, 146);

    ctx.fillStyle = '#fbbf24';
    ctx.fillText(`${voltageV.toFixed(2)} V`, 280, 146);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 202);
    ctx.lineTo(490, 202);
    ctx.stroke();

    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 23px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`Q = ${chargeC.toFixed(0)} C`, 26, 238);
    ctx.fillText(`t = ${elapsedTimeS.toFixed(0)} s`, 282, 238);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(electrolyteLabel.slice(0, 38), 26, 282);

    texture.needsUpdate = true;
  };

  return { texture, update };
}

interface BubbleUnit {
  mesh: THREE.Mesh;
  speed: number;
  offsetX: number;
  offsetZ: number;
  phase: number;
}

export function ElectrolysisViewer3D(props: ElectrolysisViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef(props);
  propsRef.current = props;

  const apiRef = useRef<{
    syncState: () => void;
    goToPreset: (presetId: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1220,
      fogNear: 13,
      fogFar: 28,
      minDistance: 1.6,
      maxDistance: 11.5,
      maxPolarAngle: Math.PI * 0.54,
      minPolarAngle: 0.12,
      autoRotateSpeed: 0.8,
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

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.78));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    keyLight.position.set(4.5, 7.5, 5.0);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
    rimLight.position.set(-4.2, 3.8, -3.5);
    scene.add(rimLight);

    // Benchtop
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(13, 0.4, 8),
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
      new THREE.PlaneGeometry(6.2, 3.8),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.25, 0.004, 0.05);
    scene.add(shadowPlane);

    const darkChassisMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.48,
      metalness: 0.55,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.9,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.28,
      metalness: 0.88,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.06,
      metalness: 0.02,
      transmission: isSoftwareGl ? 0 : 0.84,
      transparent: true,
      opacity: isSoftwareGl ? 0.32 : 0.34,
      ior: 1.47,
      depthWrite: false,
    });

    // --- Electrolytic Cell Assembly at x = -0.58 ---
    const cellGroup = new THREE.Group();
    cellGroup.position.set(-0.58, 0, 0);
    scene.add(cellGroup);

    // Pedestal base
    const cellBase = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.14, 1.32), darkChassisMat);
    cellBase.position.set(0, 0.07, 0);
    cellBase.castShadow = true;
    cellBase.receiveShadow = true;
    cellGroup.add(cellBase);

    // Outer glass tank (rectangular aquarium-style electrolysis bath)
    const tankW = 1.76;
    const tankH = 1.36;
    const tankD = 1.06;
    const tankMesh = new THREE.Mesh(new THREE.BoxGeometry(tankW, tankH, tankD), glassMat);
    tankMesh.position.set(0, 0.14 + tankH / 2, 0);
    cellGroup.add(tankMesh);

    // Electrolyte solution volume inside tank
    const liqH = 1.06;
    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      roughness: 0.14,
      metalness: 0.0,
      transparent: true,
      opacity: 0.52,
      depthWrite: false,
    });
    const liquidMesh = new THREE.Mesh(
      new THREE.BoxGeometry(tankW - 0.06, liqH, tankD - 0.06),
      liquidMat
    );
    liquidMesh.position.set(0, 0.16 + liqH / 2, 0);
    cellGroup.add(liquidMesh);

    // Top mounting bridge & clamp rails
    const bridgeBar = new THREE.Mesh(new THREE.BoxGeometry(1.94, 0.08, 0.34), darkChassisMat);
    bridgeBar.position.set(0, 1.54, 0);
    bridgeBar.castShadow = true;
    cellGroup.add(bridgeBar);

    // Support stand rod for inverted gas collection burettes
    const standPole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.75, 16), steelMat);
    standPole.position.set(0, 1.51, -0.42);
    standPole.castShadow = true;
    cellGroup.add(standPole);

    const clampArm = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.05, 0.06), darkChassisMat);
    clampArm.position.set(0, 2.52, -0.2);
    cellGroup.add(clampArm);

    // Electrode positions
    const catX = -0.44;
    const anoX = 0.44;

    // Cathode core (platinum/graphite substrate) + dynamic plating sleeve
    const cathodeCoreMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.35,
      metalness: 0.85,
    });
    const cathodeCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 1.24, 20),
      cathodeCoreMat
    );
    cathodeCore.position.set(catX, 0.94, 0);
    cathodeCore.castShadow = true;
    cellGroup.add(cathodeCore);

    const platingMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.28,
      metalness: 0.88,
    });
    const platingSleeve = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062, 0.062, 0.92, 24),
      platingMat
    );
    platingSleeve.position.set(catX, 0.72, 0);
    platingSleeve.visible = false;
    cellGroup.add(platingSleeve);

    // Anode bar (changes material & radius based on active metal vs inert Pt)
    const anodeMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.25,
      metalness: 0.9,
    });
    const anodeMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.065, 1.24, 20),
      anodeMat
    );
    anodeMesh.position.set(anoX, 0.94, 0);
    anodeMesh.castShadow = true;
    cellGroup.add(anodeMesh);

    // Outer terminal binding posts on bridge (- black cathode, + red anode) clear of Hofmann tubes
    const catPostX = -0.78;
    const anoPostX = 0.78;

    const catPost = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.12, 16), brassMat);
    catPost.position.set(catPostX, 1.63, 0);
    cellGroup.add(catPost);

    const catCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
    );
    catCap.position.set(catPostX, 1.71, 0);
    cellGroup.add(catCap);

    const catBusStrap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.052), brassMat);
    catBusStrap.position.set(-0.61, 1.588, 0);
    cellGroup.add(catBusStrap);

    const catPlugAnchor = new THREE.Object3D();
    catPlugAnchor.position.set(catPostX, 1.74, 0);
    cellGroup.add(catPlugAnchor);

    const anoPost = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.055, 0.12, 16), brassMat);
    anoPost.position.set(anoPostX, 1.63, 0);
    cellGroup.add(anoPost);

    const anoCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.04, 0.06, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
    );
    anoCap.position.set(anoPostX, 1.71, 0);
    cellGroup.add(anoCap);

    const anoBusStrap = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.018, 0.052), brassMat);
    anoBusStrap.position.set(0.61, 1.588, 0);
    cellGroup.add(anoBusStrap);

    const anoPlugAnchor = new THREE.Object3D();
    anoPlugAnchor.position.set(anoPostX, 1.74, 0);
    cellGroup.add(anoPlugAnchor);

    // Twin Inverted Graduated Hofmann Gas-Collection Tubes (positioned cleanly above electrodes)
    const gradTex = createGraduationTexture(maxAniso);
    const tubeH = 1.62;
    const tubeR = 0.145;
    const tubeCenterY = 1.98; // bottom sits at y = 1.17 (submerged just above electrode top/tip)

    // Rubber grommet collars where Hofmann tubes pass through the top mounting bridge
    const catGrommet = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR + 0.026, tubeR + 0.026, 0.1, 24),
      darkChassisMat
    );
    catGrommet.position.set(catX, 1.54, 0);
    cellGroup.add(catGrommet);

    const anoGrommet = new THREE.Mesh(
      new THREE.CylinderGeometry(tubeR + 0.026, tubeR + 0.026, 0.1, 24),
      darkChassisMat
    );
    anoGrommet.position.set(anoX, 1.54, 0);
    cellGroup.add(anoGrommet);

    const buildGasTube = (xPos: number, gasColor: number) => {
      const tubeGroup = new THREE.Group();
      tubeGroup.position.set(xPos, tubeCenterY, 0);

      const glassCylinder = new THREE.Mesh(
        new THREE.CylinderGeometry(tubeR, tubeR, tubeH, 24, 1, true),
        glassMat
      );
      tubeGroup.add(glassCylinder);

      const gradOverlay = new THREE.Mesh(
        new THREE.CylinderGeometry(tubeR + 0.002, tubeR + 0.002, tubeH * 0.88, 24, 1, true),
        new THREE.MeshBasicMaterial({
          map: gradTex,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      tubeGroup.add(gradOverlay);

      // Top stopcock cap
      const topCap = new THREE.Mesh(
        new THREE.CylinderGeometry(tubeR + 0.014, tubeR + 0.014, 0.08, 24),
        darkChassisMat
      );
      topCap.position.y = tubeH / 2 + 0.03;
      tubeGroup.add(topCap);

      // Internal liquid column (fills tube when 0 gas, shrinks downward from top as gas accumulates)
      const colMat = new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.15,
        transparent: true,
        opacity: 0.48,
        depthWrite: false,
      });
      const colMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(tubeR - 0.016, tubeR - 0.016, tubeH - 0.06, 20),
        colMat
      );
      tubeGroup.add(colMesh);

      // Gas pocket tint at top of tube
      const gasMat = new THREE.MeshBasicMaterial({
        color: gasColor,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const gasMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(tubeR - 0.018, tubeR - 0.018, 1.0, 20),
        gasMat
      );
      gasMesh.visible = false;
      tubeGroup.add(gasMesh);

      cellGroup.add(tubeGroup);
      return { tubeGroup, colMesh, colMat, gasMesh, gasMat };
    };

    const catTube = buildGasTube(catX, 0xf8fafc);
    const anoTube = buildGasTube(anoX, 0xd9f99d);

    // Rising micro-bubbles inside cathode & anode columns
    const bubbleGeo = new THREE.SphereGeometry(0.018, 10, 10);
    const catBubbleMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.82,
    });
    const anoBubbleMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.82,
    });

    const catBubbles: BubbleUnit[] = [];
    const anoBubbles: BubbleUnit[] = [];
    for (let i = 0; i < 24; i += 1) {
      const m1 = new THREE.Mesh(bubbleGeo, catBubbleMat);
      m1.visible = false;
      cellGroup.add(m1);
      catBubbles.push({
        mesh: m1,
        speed: 0.52 + (i % 6) * 0.11,
        offsetX: ((i * 37) % 10 - 5) * 0.015,
        offsetZ: ((i * 53) % 10 - 5) * 0.015,
        phase: (i * 0.137) % 1,
      });

      const m2 = new THREE.Mesh(bubbleGeo, anoBubbleMat);
      m2.visible = false;
      cellGroup.add(m2);
      anoBubbles.push({
        mesh: m2,
        speed: 0.48 + (i % 5) * 0.12,
        offsetX: ((i * 41) % 10 - 5) * 0.015,
        offsetZ: ((i * 61) % 10 - 5) * 0.015,
        phase: (i * 0.173) % 1,
      });
    }

    // --- DC Benchtop Power Supply Console at (1.38, 0, 0.12) ---
    const psuGroup = new THREE.Group();
    psuGroup.position.set(1.38, 0, 0.12);
    scene.add(psuGroup);

    const chassisW = 1.24;
    const chassisD = 0.96;
    const backH = 0.88;
    const frontH = 0.34;
    const chassisShape = new THREE.Shape();
    chassisShape.moveTo(-chassisD / 2, 0);
    chassisShape.lineTo(chassisD / 2, 0);
    chassisShape.lineTo(chassisD / 2, frontH);
    chassisShape.lineTo(-chassisD / 2, backH);
    chassisShape.closePath();

    const chassisGeo = new THREE.ExtrudeGeometry(chassisShape, {
      depth: chassisW,
      bevelEnabled: false,
    });
    chassisGeo.translate(0, 0, -chassisW / 2);
    chassisGeo.rotateY(-Math.PI / 2);

    const chassisMesh = new THREE.Mesh(
      chassisGeo,
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.46, metalness: 0.48 })
    );
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    psuGroup.add(chassisMesh);

    const slopeDy = backH - frontH;
    const slopeDz = chassisD;
    const slopeLen = Math.hypot(slopeDy, slopeDz);
    const nY = slopeDz / slopeLen;
    const nZ = slopeDy / slopeLen;
    const slopeAngleX = -Math.atan2(slopeDz, slopeDy);
    const midY = (backH + frontH) / 2;
    const midZ = 0;

    const bezelMesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 0.68, 0.024),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 })
    );
    bezelMesh.position.set(0, midY + nY * 0.012, midZ + nZ * 0.012);
    bezelMesh.rotation.x = slopeAngleX;
    psuGroup.add(bezelMesh);

    const screenApi = createPowerSupplyScreen(maxAniso);
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.6),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(0, midY + nY * 0.026, midZ + nZ * 0.026);
    screenPlane.rotation.x = slopeAngleX;
    psuGroup.add(screenPlane);

    // Current dial knob on front lower apron
    const dialKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 0.08, 24), steelMat);
    dialKnob.rotation.x = Math.PI / 2;
    dialKnob.position.set(0.36, 0.17, chassisD / 2 + 0.03);
    psuGroup.add(dialKnob);

    const dialMarker = new THREE.Mesh(
      new THREE.BoxGeometry(0.016, 0.055, 0.02),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
    );
    dialMarker.position.set(0, 0.035, 0.042);
    dialKnob.add(dialMarker);

    // Banana jacks (- black, + red) & inserted plug boots on front left apron of PSU
    const blackLeadMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 });
    const redLeadMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.55 });

    const blackJack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.07, 16),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.5 })
    );
    blackJack.rotation.x = Math.PI / 2;
    blackJack.position.set(-0.36, 0.17, chassisD / 2 + 0.03);
    psuGroup.add(blackJack);

    const blackPlugBoot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.028, 0.09, 14),
      blackLeadMat
    );
    blackPlugBoot.rotation.x = Math.PI / 2;
    blackPlugBoot.position.set(-0.36, 0.17, chassisD / 2 + 0.085);
    psuGroup.add(blackPlugBoot);

    const blackJackAnchor = new THREE.Object3D();
    blackJackAnchor.position.set(-0.36, 0.17, chassisD / 2 + 0.125);
    psuGroup.add(blackJackAnchor);

    const redJack = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.07, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.45 })
    );
    redJack.rotation.x = Math.PI / 2;
    redJack.position.set(-0.14, 0.17, chassisD / 2 + 0.03);
    psuGroup.add(redJack);

    const redPlugBoot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.022, 0.028, 0.09, 14),
      redLeadMat
    );
    redPlugBoot.rotation.x = Math.PI / 2;
    redPlugBoot.position.set(-0.14, 0.17, chassisD / 2 + 0.085);
    psuGroup.add(redPlugBoot);

    const redJackAnchor = new THREE.Object3D();
    redJackAnchor.position.set(-0.14, 0.17, chassisD / 2 + 0.125);
    psuGroup.add(redJackAnchor);

    scene.updateMatrixWorld(true);
    const blackTipWorld = new THREE.Vector3();
    blackJackAnchor.getWorldPosition(blackTipWorld);
    const redTipWorld = new THREE.Vector3();
    redJackAnchor.getWorldPosition(redTipWorld);
    const catTipWorld = new THREE.Vector3();
    catPlugAnchor.getWorldPosition(catTipWorld);
    const anoTipWorld = new THREE.Vector3();
    anoPlugAnchor.getWorldPosition(anoTipWorld);

    // Insulated Banana Leads routed completely outside the glass tank & cell base
    const catWireCurve = new THREE.CatmullRomCurve3([
      blackTipWorld.clone(),
      new THREE.Vector3(0.86, 0.08, 0.92),
      new THREE.Vector3(0.05, 0.024, 0.92),
      new THREE.Vector3(-1.05, 0.024, 0.88),
      new THREE.Vector3(-1.72, 0.08, 0.62),
      new THREE.Vector3(-1.74, 0.96, 0.22),
      new THREE.Vector3(-1.64, 1.82, 0.08),
      catTipWorld.clone().add(new THREE.Vector3(-0.06, 0.14, 0.02)),
      catTipWorld.clone(),
    ]);
    const catWire = new THREE.Mesh(
      new THREE.TubeGeometry(catWireCurve, 64, 0.017, 10, false),
      blackLeadMat
    );
    scene.add(catWire);

    const anoWireCurve = new THREE.CatmullRomCurve3([
      redTipWorld.clone(),
      new THREE.Vector3(1.12, 0.08, 0.84),
      new THREE.Vector3(0.62, 0.024, 0.72),
      new THREE.Vector3(0.58, 0.78, 0.24),
      new THREE.Vector3(0.46, 1.8, 0.1),
      anoTipWorld.clone().add(new THREE.Vector3(0.06, 0.14, 0.02)),
      anoTipWorld.clone(),
    ]);
    const anoWire = new THREE.Mesh(
      new THREE.TubeGeometry(anoWireCurve, 56, 0.017, 10, false),
      redLeadMat
    );
    scene.add(anoWire);

    const syncState = () => {
      const p = propsRef.current;

      // Solution color
      liquidMat.color.set(p.solutionHex);
      catTube.colMat.color.set(p.solutionHex);
      anoTube.colMat.color.set(p.solutionHex);

      // Cathode plating thickness scales smoothly with mass plated (up to ~3.5 g visual max)
      if (p.platedMetal !== 'none' && p.cathodeMassG > 0.002) {
        platingSleeve.visible = true;
        const massNorm = Math.min(1, p.cathodeMassG / 4.0);
        const radialScale = 1.0 + massNorm * 1.45;
        platingSleeve.scale.set(radialScale, 1, radialScale);
        if (p.platedMetal === 'cu') {
          platingMat.color.setHex(0xd97706);
          platingMat.emissive.setHex(0x7c2d12);
          platingMat.emissiveIntensity = 0.08;
        } else {
          platingMat.color.setHex(0xe2e8f0);
          platingMat.emissive.setHex(0x475569);
          platingMat.emissiveIntensity = 0.06;
        }
      } else {
        platingSleeve.visible = false;
      }

      // Anode color and dissolution thinning
      if (p.anodeType === 'active' && p.electrolyteId === 'cuso4') {
        anodeMat.color.setHex(0xd97706);
        const dissolve = Math.max(0.55, 1 - Math.min(0.42, p.cathodeMassG / 9.5));
        anodeMesh.scale.set(dissolve, 1, dissolve);
      } else if (p.anodeType === 'active' && p.electrolyteId === 'agno3') {
        anodeMat.color.setHex(0xe2e8f0);
        const dissolve = Math.max(0.55, 1 - Math.min(0.42, p.cathodeMassG / 16.0));
        anodeMesh.scale.set(dissolve, 1, dissolve);
      } else {
        anodeMat.color.setHex(0xcbd5e1);
        anodeMesh.scale.set(1, 1, 1);
      }

      // Gas collection pockets inside Hofmann tubes (max scale ~ 1100 mL full column)
      const maxTubeGasMl = 1100;
      const updateTubeGas = (
        tube: ReturnType<typeof buildGasTube>,
        gasMl: number,
        tintHex: number
      ) => {
        const usableH = tubeH - 0.08;
        const gasFrac = Math.min(0.88, Math.max(0, gasMl / maxTubeGasMl));
        const gasH = usableH * gasFrac;
        const liqColH = Math.max(0.08, usableH - gasH);

        tube.colMesh.scale.set(1, liqColH / usableH, 1);
        tube.colMesh.position.y = -usableH / 2 + liqColH / 2;

        if (gasH > 0.01) {
          tube.gasMesh.visible = true;
          tube.gasMesh.scale.set(1, gasH, 1);
          tube.gasMesh.position.y = usableH / 2 - gasH / 2;
          tube.gasMat.color.setHex(tintHex);
        } else {
          tube.gasMesh.visible = false;
        }
      };

      updateTubeGas(catTube, p.cathodeGasMl, 0xf8fafc);
      updateTubeGas(
        anoTube,
        p.anodeGasMl,
        p.anodeGasType === 'cl2' ? 0xd9f99d : 0xbae6fd
      );

      anoBubbleMat.color.setHex(p.anodeGasType === 'cl2' ? 0xd9f99d : 0xe0f2fe);

      // Rotate dial knob proportionally to current [0.2 .. 5.0 A]
      const currentNorm = Math.max(0, Math.min(1, (p.currentA - 0.2) / 4.8));
      dialKnob.rotation.z = (0.75 - currentNorm * 1.5) * Math.PI;

      screenApi.update(
        p.currentA,
        p.voltageV,
        p.chargeC,
        p.elapsedTimeS,
        p.electrolyteLabel,
        p.isRunning
      );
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
        clock.getDelta();
        const elapsed = clock.elapsedTime;
        const p = propsRef.current;

        const speedFactor = 0.55 + (p.currentA / 5.0) * 1.45;
        const showCatBubbles = p.isRunning && p.cathodeGasType !== 'none' && p.currentA > 0.05;
        const showAnoBubbles = p.isRunning && p.anodeGasType !== 'none' && p.currentA > 0.05;

        for (let i = 0; i < catBubbles.length; i += 1) {
          const b = catBubbles[i];
          b.mesh.visible = showCatBubbles;
          if (showCatBubbles) {
            const cycle = (elapsed * b.speed * speedFactor + b.phase) % 1;
            b.mesh.position.set(catX + b.offsetX, 0.35 + cycle * 1.85, b.offsetZ);
          }
        }

        for (let i = 0; i < anoBubbles.length; i += 1) {
          const b = anoBubbles[i];
          b.mesh.visible = showAnoBubbles;
          if (showAnoBubbles) {
            const cycle = (elapsed * b.speed * speedFactor + b.phase) % 1;
            b.mesh.position.set(anoX + b.offsetX, 0.35 + cycle * 1.85, b.offsetZ);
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
      gradTex.dispose();
      screenApi.texture.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncState();
  }, [
    props.electrolyteId,
    props.electrolyteLabel,
    props.anodeType,
    props.currentA,
    props.voltageV,
    props.elapsedTimeS,
    props.chargeC,
    props.cathodeMassG,
    props.cathodeGasMl,
    props.anodeGasMl,
    props.anodeGasType,
    props.cathodeGasType,
    props.platedMetal,
    props.solutionHex,
    props.isRunning,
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
        aria-label="Interactive 3D electrolysis apparatus with Hofmann gas tubes, electroplating cathode, and DC power supply"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              I = {props.currentA.toFixed(2)} A · Q = {props.chargeC.toFixed(0)} C
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="electrolysis-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="electrolysis-cam-preset"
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
