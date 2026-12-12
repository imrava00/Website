import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { KatexInline } from './KatexInline';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface CvLcdTracePoint {
  eV: number;
  iUa: number;
}

export interface CyclicVoltammetryViewer3DProps {
  bulkColorHex: string;
  oxidizedColorHex: string;
  reducedColorHex: string;
  surfaceOxFrac: number;
  normalizedCurrent: number;
  diffusionLayerUm: number;
  degassing: boolean;
  potentialV: number;
  effectivePotentialV: number;
  currentUa: number;
  scanRateMvs: number;
  analyteLabel: string;
  e0PrimeV: number;
  epaV: number;
  ipaUa: number;
  epcV: number;
  ipcUa: number;
  cvTrace: CvLcdTracePoint[];
  cursorIndex: number;
  eMinV: number;
  eMaxV: number;
  peakAbsUa: number;
}

type CameraPresetId = 'full' | 'cell' | 'working' | 'potentiostat';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  full: {
    id: 'full',
    label: 'Full Benchtop Apparatus',
    position: new THREE.Vector3(0.42, 2.38, 4.55),
    target: new THREE.Vector3(0.28, 0.94, 0),
  },
  cell: {
    id: 'cell',
    label: '3-Electrode Cell',
    position: new THREE.Vector3(-0.32, 1.55, 2.38),
    target: new THREE.Vector3(-0.82, 0.95, 0),
  },
  working: {
    id: 'working',
    label: 'Working Electrode Diffusion',
    position: new THREE.Vector3(-0.68, 0.92, 1.45),
    target: new THREE.Vector3(-0.82, 0.68, 0),
  },
  potentiostat: {
    id: 'potentiostat',
    label: 'Potentiostat OLED & Leads',
    position: new THREE.Vector3(1.42, 1.18, 2.22),
    target: new THREE.Vector3(1.32, 0.62, 0.2),
  },
};

function drawPotentiostatLcd(
  ctx: CanvasRenderingContext2D,
  props: {
    potentialV: number;
    effectivePotentialV: number;
    currentUa: number;
    scanRateMvs: number;
    analyteLabel: string;
    degassing: boolean;
    e0PrimeV: number;
    epaV: number;
    ipaUa: number;
    epcV: number;
    ipcUa: number;
    cvTrace: CvLcdTracePoint[];
    cursorIndex: number;
    eMinV: number;
    eMaxV: number;
    peakAbsUa: number;
  }
) {
  const w = 1024;
  const h = 512;

  ctx.fillStyle = '#050e1d';
  ctx.fillRect(0, 0, w, h);

  // Outer instrument frame
  ctx.strokeStyle = '#1e3a5f';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, w - 16, h - 16);

  // Top telemetry bar
  ctx.fillStyle = '#0a1930';
  ctx.fillRect(14, 14, w - 28, 86);

  const signE = props.potentialV >= 0 ? '+' : '';
  const signEff = props.effectivePotentialV >= 0 ? '+' : '';
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 34px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(`E_appl ${signE}${props.potentialV.toFixed(3)} V`, 32, 52);

  ctx.fillStyle = '#94a3b8';
  ctx.font = '22px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.fillText(`E_eff  ${signEff}${props.effectivePotentialV.toFixed(3)} V`, 32, 84);

  const isOx = props.currentUa >= 0;
  ctx.fillStyle = isOx ? '#34d399' : '#fb7185';
  ctx.font = 'bold 36px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'right';
  const signI = isOx ? '+' : '';
  ctx.fillText(`I ${signI}${props.currentUa.toFixed(1)} uA`, w - 32, 52);

  ctx.font = '600 21px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.fillText(
    Math.abs(props.currentUa) < 0.8
      ? 'OPEN / CAPACITIVE'
      : isOx
      ? 'ANODIC OXIDATION (+I)'
      : 'CATHODIC REDUCTION (-I)',
    w - 32,
    84
  );

  // Plot frame
  const pL = 56;
  const pR = w - 42;
  const pT = 122;
  const pB = h - 72;
  const pW = pR - pL;
  const pH = pB - pT;

  const maxY = Math.max(15, props.peakAbsUa * 1.25);
  const eSpan = Math.max(0.05, props.eMaxV - props.eMinV);
  const mapX = (eV: number) => pL + ((eV - props.eMinV) / eSpan) * pW;
  const mapY = (iUa: number) => pT + ((maxY - iUa) / (2 * maxY)) * pH;

  // Grid & zero current axis
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.14)';
  ctx.lineWidth = 2;
  for (let gx = 0; gx <= 4; gx += 1) {
    const x = pL + (gx / 4) * pW;
    ctx.beginPath();
    ctx.moveTo(x, pT);
    ctx.lineTo(x, pB);
    ctx.stroke();
  }
  for (let gy = 0; gy <= 4; gy += 1) {
    const y = pT + (gy / 4) * pH;
    ctx.beginPath();
    ctx.moveTo(pL, y);
    ctx.lineTo(pR, y);
    ctx.stroke();
  }

  // Zero-current horizontal dashed line
  ctx.save();
  ctx.setLineDash([8, 6]);
  ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(pL, mapY(0));
  ctx.lineTo(pR, mapY(0));
  ctx.stroke();

  // E0' formal potential vertical marker
  const xE0 = mapX(props.e0PrimeV);
  ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
  ctx.beginPath();
  ctx.moveTo(xE0, pT);
  ctx.lineTo(xE0, pB);
  ctx.stroke();
  ctx.restore();

  if (props.cvTrace.length > 1) {
    // Full reference cycle
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.32)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    props.cvTrace.forEach((pt, idx) => {
      const x = mapX(pt.eV);
      const y = mapY(pt.iUa);
      if (idx === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Active traced sweep
    const endIdx = Math.min(props.cvTrace.length - 1, Math.max(0, props.cursorIndex));
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= endIdx; i += 1) {
      const x = mapX(props.cvTrace[i].eV);
      const y = mapY(props.cvTrace[i].iUa);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Anodic / cathodic peak markers
    ctx.fillStyle = '#34d399';
    ctx.beginPath();
    ctx.arc(mapX(props.epaV), mapY(props.ipaUa), 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fb7185';
    ctx.beginPath();
    ctx.arc(mapX(props.epcV), mapY(props.ipcUa), 7, 0, Math.PI * 2);
    ctx.fill();

    // Live cursor
    const cur = props.cvTrace[endIdx];
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(mapX(cur.eV), mapY(cur.iUa), 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 3.5;
    ctx.stroke();
  }

  // Footer strip
  ctx.fillStyle = '#0a1930';
  ctx.fillRect(14, h - 58, w - 28, 44);
  ctx.fillStyle = '#cbd5e1';
  ctx.font = '600 22px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(
    `${props.analyteLabel} · v = ${props.scanRateMvs.toFixed(0)} mV/s`,
    32,
    h - 28
  );
  ctx.textAlign = 'right';
  ctx.fillStyle = props.degassing ? '#38bdf8' : '#fbbf24';
  ctx.fillText(
    props.degassing ? 'N2 PURGED · vs. Ag/AgCl' : 'AIR SAT. (O2) · vs. Ag/AgCl',
    w - 32,
    h - 28
  );
}

function createFrontPanelTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 360;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#182234';
    ctx.fillRect(0, 0, 512, 360);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 4;
    ctx.strokeRect(10, 10, 492, 340);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 15px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText('POTENTIOSTAT / GALVANOSTAT', 28, 36);

    ctx.font = 'bold 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4ade80';
    ctx.fillText('WE', 102, 330);
    ctx.fillStyle = '#f87171';
    ctx.fillText('CE', 238, 330);
    ctx.fillStyle = '#f8fafc';
    ctx.fillText('RE', 374, 330);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

export function CyclicVoltammetryViewer3D({
  bulkColorHex,
  oxidizedColorHex,
  reducedColorHex,
  surfaceOxFrac,
  normalizedCurrent,
  diffusionLayerUm,
  degassing,
  potentialV,
  effectivePotentialV,
  currentUa,
  scanRateMvs,
  analyteLabel,
  e0PrimeV,
  epaV,
  ipaUa,
  epcV,
  ipcUa,
  cvTrace,
  cursorIndex,
  eMinV,
  eMaxV,
  peakAbsUa,
}: CyclicVoltammetryViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('full');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    bulkColorHex,
    oxidizedColorHex,
    reducedColorHex,
    surfaceOxFrac,
    normalizedCurrent,
    diffusionLayerUm,
    degassing,
    potentialV,
    effectivePotentialV,
    currentUa,
    scanRateMvs,
    analyteLabel,
    e0PrimeV,
    epaV,
    ipaUa,
    epcV,
    ipcUa,
    cvTrace,
    cursorIndex,
    eMinV,
    eMaxV,
    peakAbsUa,
    autoRotate,
  });
  propsRef.current = {
    bulkColorHex,
    oxidizedColorHex,
    reducedColorHex,
    surfaceOxFrac,
    normalizedCurrent,
    diffusionLayerUm,
    degassing,
    potentialV,
    effectivePotentialV,
    currentUa,
    scanRateMvs,
    analyteLabel,
    e0PrimeV,
    epaV,
    ipaUa,
    epcV,
    ipcUa,
    cvTrace,
    cursorIndex,
    eMinV,
    eMaxV,
    peakAbsUa,
    autoRotate,
  };

  const apiRef = useRef<{
    syncCell: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1120,
      fogNear: 12,
      fogFar: 26,
      minDistance: 1.4,
      maxDistance: 10.5,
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

    camera.position.copy(CAMERA_PRESETS.full.position);
    controls.target.copy(CAMERA_PRESETS.full.target);

    scene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 0.8));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(3.8, 6.4, 4.4);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.78);
    rimLight.position.set(-4.2, 3.0, -3.5);
    scene.add(rimLight);

    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(11, 0.4, 7.5),
      new THREE.MeshStandardMaterial({ map: benchTex, roughness: 0.85, metalness: 0.08 })
    );
    bench.position.set(0, -0.2, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.9, 3.4),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.24, 0.004, 0);
    scene.add(shadowPlane);

    const brushedAluMat = new THREE.MeshStandardMaterial({
      color: 0xdbe3ee,
      roughness: 0.28,
      metalness: 0.68,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x161f30,
      roughness: 0.42,
      metalness: 0.55,
    });
    const ptMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.94,
      roughness: 0.16,
    });
    const ptfeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.45,
      metalness: 0.02,
    });
    const vitonMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.72,
      metalness: 0.05,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.06,
      metalness: 0.04,
      transparent: true,
      opacity: 0.23,
      depthWrite: false,
      clearcoat: 1.0,
      side: THREE.DoubleSide,
    });

    // =========================================================================
    // 1. MAGNETIC STIRRER BASE & 5-NECK BOROSILICATE CELL AT x = -0.82
    // =========================================================================
    const cellGroup = new THREE.Group();
    cellGroup.position.set(-0.82, 0, 0);
    scene.add(cellGroup);

    // Magnetic stirrer housing
    const stirrerBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.84, 0.9, 0.18, 40),
      darkAnodizedMat
    );
    stirrerBody.position.set(0, 0.09, 0);
    stirrerBody.castShadow = true;
    stirrerBody.receiveShadow = true;
    cellGroup.add(stirrerBody);

    const stirrerPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.68, 0.03, 36),
      brushedAluMat
    );
    stirrerPlate.position.set(0, 0.19, 0);
    cellGroup.add(stirrerPlate);

    // PTFE Stir bar inside bottom of glass cell (resting during quiescent CV)
    const stirBar = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.032, 0.18, 8, 12),
      ptfeMat
    );
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0, 0.25, 0);
    cellGroup.add(stirBar);

    const solutionMat = new THREE.MeshStandardMaterial({
      color: 0xfde047,
      transparent: true,
      opacity: 0.36,
      depthWrite: false,
      roughness: 0.16,
    });
    const solutionMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.57, 0.57, 0.92, 36),
      solutionMat
    );
    solutionMesh.position.set(0, 0.68, 0);
    solutionMesh.renderOrder = 1;
    cellGroup.add(solutionMesh);

    const meniscusRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.565, 0.012, 10, 40),
      new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.28,
      })
    );
    meniscusRing.rotation.x = Math.PI / 2;
    meniscusRing.position.set(0, 1.14, 0);
    cellGroup.add(meniscusRing);

    const vialGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 1.4, 36, 1, true),
      glassMat
    );
    vialGlass.position.set(0, 0.91, 0);
    vialGlass.renderOrder = 4;
    cellGroup.add(vialGlass);

    const vialRim = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.025, 12, 36), glassMat);
    vialRim.rotation.x = Math.PI / 2;
    vialRim.position.set(0, 1.61, 0);
    vialRim.renderOrder = 4;
    cellGroup.add(vialRim);

    const ptfeCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.6, 0.13, 36),
      ptfeMat
    );
    ptfeCap.position.set(0, 1.65, 0);
    ptfeCap.castShadow = true;
    cellGroup.add(ptfeCap);

    // Viton sealing ring under cap
    const capSeal = new THREE.Mesh(new THREE.TorusGeometry(0.58, 0.018, 10, 36), vitonMat);
    capSeal.rotation.x = Math.PI / 2;
    capSeal.position.set(0, 1.59, 0);
    cellGroup.add(capSeal);

    // WORKING ELECTRODE (WE): Glassy Carbon Disk + 3-Layer Nernst Diffusion Plume
    const wePort = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.08, 18), vitonMat);
    wePort.position.set(0, 1.72, 0);
    cellGroup.add(wePort);

    const weSheath = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 1.24, 20),
      darkAnodizedMat
    );
    weSheath.position.set(0, 1.28, 0);
    cellGroup.add(weSheath);

    const weCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.14, 18),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.32 })
    );
    weCap.position.set(0, 1.94, 0);
    cellGroup.add(weCap);

    const weCarbonTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.044, 0.044, 0.045, 20),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, metalness: 0.74, roughness: 0.12 })
    );
    weCarbonTip.position.set(0, 0.65, 0);
    cellGroup.add(weCarbonTip);

    // 3 nested concentric downward hemispherical diffusion shells representing C(x,t) gradient
    const diffusionLayers: Array<{ mesh: THREE.Mesh; mat: THREE.MeshStandardMaterial; baseScale: number }> = [];
    for (let i = 0; i < 3; i += 1) {
      const mat = new THREE.MeshStandardMaterial({
        color: 0xfde047,
        emissive: 0xfde047,
        emissiveIntensity: 0.55 - i * 0.14,
        transparent: true,
        opacity: 0.44 - i * 0.12,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      const hemi = new THREE.Mesh(
        new THREE.SphereGeometry(0.08 + i * 0.055, 24, 16, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
        mat
      );
      hemi.position.set(0, 0.64, 0);
      hemi.renderOrder = 2 + i * 0.1;
      cellGroup.add(hemi);
      diffusionLayers.push({ mesh: hemi, mat, baseScale: 1 + i * 0.12 });
    }

    // COUNTER ELECTRODE (CE): Pt Helical Wire
    const ceRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.9, 14), ptfeMat);
    ceRod.position.set(-0.32, 1.44, 0);
    cellGroup.add(ceRod);

    const ceCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.13, 16),
      new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.35 })
    );
    ceCap.position.set(-0.32, 1.92, 0);
    cellGroup.add(ceCap);

    const helixPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 76; i += 1) {
      const frac = i / 76;
      const theta = frac * Math.PI * 10;
      helixPoints.push(
        new THREE.Vector3(
          -0.32 + Math.cos(theta) * 0.07,
          0.98 - frac * 0.48,
          Math.sin(theta) * 0.07
        )
      );
    }
    const ceCoil = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPoints), 76, 0.011, 8, false),
      ptMat
    );
    cellGroup.add(ceCoil);

    // REFERENCE ELECTRODE (RE): Double-junction Ag/AgCl
    const reBody = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.15, 18), glassMat);
    reBody.position.set(0.28, 1.3, 0.08);
    reBody.renderOrder = 4;
    cellGroup.add(reBody);

    const reSilverWire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.009, 0.009, 0.92, 10),
      ptMat
    );
    reSilverWire.position.set(0.28, 1.32, 0.08);
    cellGroup.add(reSilverWire);

    const reFrit = new THREE.Mesh(
      new THREE.CylinderGeometry(0.038, 0.036, 0.08, 16),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.85 })
    );
    reFrit.position.set(0.28, 0.7, 0.08);
    cellGroup.add(reFrit);

    const reCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.058, 0.058, 0.13, 16),
      new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
    );
    reCap.position.set(0.28, 1.91, 0.08);
    cellGroup.add(reCap);

    // N2 SPARGING CAPILLARY & BUBBLE STREAM
    const purgeTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 1.32, 10),
      ptfeMat
    );
    purgeTube.position.set(0.08, 1.24, -0.26);
    cellGroup.add(purgeTube);

    const bubbleMeshes: THREE.Mesh[] = [];
    const bubbleMat = new THREE.MeshBasicMaterial({
      color: 0xe0f2fe,
      transparent: true,
      opacity: 0.72,
    });
    for (let i = 0; i < 14; i += 1) {
      const b = new THREE.Mesh(new THREE.SphereGeometry(0.017, 10, 10), bubbleMat);
      b.position.set(
        0.08 + Math.sin(i * 1.7) * 0.04,
        0.4 + (i / 14) * 0.7,
        -0.26 + Math.cos(i * 2.1) * 0.04
      );
      b.renderOrder = 3;
      cellGroup.add(b);
      bubbleMeshes.push(b);
    }

    // =========================================================================
    // 2. RESEARCH-GRADE DIGITAL POTENTIOSTAT AT x = +1.36
    // =========================================================================
    const potGroup = new THREE.Group();
    potGroup.position.set(1.36, 0, 0);
    scene.add(potGroup);

    // Rubber feet
    for (const fx of [-0.58, 0.58]) {
      for (const fz of [-0.36, 0.36]) {
        const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.04, 14), vitonMat);
        foot.position.set(fx, 0.02, fz);
        potGroup.add(foot);
      }
    }

    // Main chassis + brushed aluminum side cheeks
    const potChassis = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.98, 0.92), darkAnodizedMat);
    potChassis.position.set(0, 0.53, 0);
    potChassis.castShadow = true;
    potChassis.receiveShadow = true;
    potGroup.add(potChassis);

    for (const sideX of [-0.72, 0.72]) {
      const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.04, 1.0, 0.95), brushedAluMat);
      cheek.position.set(sideX, 0.53, 0);
      cheek.castShadow = true;
      potGroup.add(cheek);
    }

    const panelTex = createFrontPanelTexture(maxAniso);
    const potFace = new THREE.Mesh(
      new THREE.PlaneGeometry(1.32, 0.88),
      new THREE.MeshStandardMaterial({ map: panelTex, roughness: 0.45, metalness: 0.2 })
    );
    potFace.position.set(0, 0.53, 0.462);
    potGroup.add(potFace);

    // High-DPI 1024x512 Live OLED CanvasTexture
    const lcdCanvas = document.createElement('canvas');
    lcdCanvas.width = 1024;
    lcdCanvas.height = 512;
    const lcdCtx = lcdCanvas.getContext('2d');
    const lcdTex = new THREE.CanvasTexture(lcdCanvas);
    lcdTex.colorSpace = THREE.SRGBColorSpace;
    lcdTex.anisotropy = maxAniso;

    const potScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.5),
      new THREE.MeshBasicMaterial({ map: lcdTex })
    );
    potScreen.position.set(-0.08, 0.62, 0.472);
    potGroup.add(potScreen);

    const lcdBezel = new THREE.Mesh(new THREE.BoxGeometry(1.03, 0.55, 0.015), vitonMat);
    lcdBezel.position.set(-0.08, 0.62, 0.463);
    potGroup.add(lcdBezel);

    // Right-side precision rotary potentiostat dials
    for (const knobY of [0.74, 0.51]) {
      const knob = new THREE.Mesh(
        new THREE.CylinderGeometry(0.056, 0.062, 0.045, 20),
        brushedAluMat
      );
      knob.rotation.x = Math.PI / 2;
      knob.position.set(0.52, knobY, 0.48);
      potGroup.add(knob);
    }

    // Banana jacks + flexible silicone leads + animated electron-flow pulses on WE/CE
    const leadSpecs: Array<{
      id: 'WE' | 'CE' | 'RE';
      jackX: number;
      color: number;
      targetWorld: THREE.Vector3;
      arcLift: number;
    }> = [
      {
        id: 'WE',
        jackX: -0.4,
        color: 0x16a34a,
        targetWorld: new THREE.Vector3(-0.82, 2.0, 0),
        arcLift: 0.52,
      },
      {
        id: 'CE',
        jackX: -0.04,
        color: 0xdc2626,
        targetWorld: new THREE.Vector3(-0.82 - 0.32, 1.98, 0),
        arcLift: 0.68,
      },
      {
        id: 'RE',
        jackX: 0.32,
        color: 0xf8fafc,
        targetWorld: new THREE.Vector3(-0.82 + 0.28, 1.97, 0.08),
        arcLift: 0.4,
      },
    ];

    const cableCurves: Array<{ id: 'WE' | 'CE' | 'RE'; curve: THREE.CatmullRomCurve3 }> = [];
    for (const lead of leadSpecs) {
      const jack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.036, 0.036, 0.06, 16),
        new THREE.MeshStandardMaterial({ color: lead.color, roughness: 0.35 })
      );
      jack.rotation.x = Math.PI / 2;
      jack.position.set(lead.jackX, 0.24, 0.48);
      potGroup.add(jack);

      const startWorld = new THREE.Vector3(1.36 + lead.jackX, 0.24, 0.51);
      const midWorld = startWorld
        .clone()
        .lerp(lead.targetWorld, 0.48)
        .add(new THREE.Vector3(0, lead.arcLift, 0.28));
      const curve = new THREE.CatmullRomCurve3([startWorld, midWorld, lead.targetWorld]);
      cableCurves.push({ id: lead.id, curve });

      const cable = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 32, 0.016, 8, false),
        new THREE.MeshStandardMaterial({ color: lead.color, roughness: 0.52 })
      );
      scene.add(cable);
    }

    // Electron pulse carriers moving along WE & CE cables
    const electronPulses: Array<{ mesh: THREE.Mesh; curveIdx: number; phase: number }> = [];
    const pulseMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    for (let cIdx = 0; cIdx < 2; cIdx += 1) {
      for (let pIdx = 0; pIdx < 4; pIdx += 1) {
        const bead = new THREE.Mesh(new THREE.SphereGeometry(0.024, 10, 10), pulseMat);
        scene.add(bead);
        electronPulses.push({ mesh: bead, curveIdx: cIdx, phase: pIdx / 4 });
      }
    }

    const _oxColor = new THREE.Color();
    const _redColor = new THREE.Color();
    const _mixColor = new THREE.Color();
    const _tmpVec = new THREE.Vector3();

    const syncCell = () => {
      const p = propsRef.current;
      solutionMat.color.set(p.bulkColorHex);

      _redColor.set(p.reducedColorHex);
      _oxColor.set(p.oxidizedColorHex);
      _mixColor.copy(_redColor).lerp(_oxColor, THREE.MathUtils.clamp(p.surfaceOxFrac, 0, 1));

      const absCur = Math.min(1, Math.abs(p.normalizedCurrent));
      const layerScale = 0.8 + Math.min(0.65, p.diffusionLayerUm / 95) + absCur * 0.35;

      for (let i = 0; i < diffusionLayers.length; i += 1) {
        const layer = diffusionLayers[i];
        layer.mat.color.copy(_mixColor);
        layer.mat.emissive.copy(_mixColor);
        layer.mat.opacity = (0.44 - i * 0.12) * (0.45 + absCur * 0.65);
        layer.mat.emissiveIntensity = (0.55 - i * 0.14) * (0.4 + absCur * 0.8);
        const s = layerScale * layer.baseScale;
        layer.mesh.scale.set(s, s * 0.85, s);
      }

      if (lcdCtx) {
        drawPotentiostatLcd(lcdCtx, {
          potentialV: p.potentialV,
          effectivePotentialV: p.effectivePotentialV,
          currentUa: p.currentUa,
          scanRateMvs: p.scanRateMvs,
          analyteLabel: p.analyteLabel,
          degassing: p.degassing,
          e0PrimeV: p.e0PrimeV,
          epaV: p.epaV,
          ipaUa: p.ipaUa,
          epcV: p.epcV,
          ipcUa: p.ipcUa,
          cvTrace: p.cvTrace,
          cursorIndex: p.cursorIndex,
          eMinV: p.eMinV,
          eMaxV: p.eMaxV,
          peakAbsUa: p.peakAbsUa,
        });
        lcdTex.needsUpdate = true;
      }
    };

    syncCell();

    let camTargetPos = CAMERA_PRESETS.full.position.clone();
    let camTargetLook = CAMERA_PRESETS.full.target.clone();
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

      for (let i = 0; i < bubbleMeshes.length; i += 1) {
        const b = bubbleMeshes[i];
        b.visible = p.degassing;
        if (p.degassing && !prefersReduced) {
          b.position.y += dt * (0.36 + (i % 3) * 0.08);
          if (b.position.y > 1.1) b.position.y = 0.4;
          b.position.x = 0.08 + Math.sin(t * 3 + i * 1.4) * 0.03;
        }
      }

      // Electron flow pulses along WE (curve 0) & CE (curve 1)
      const normI = THREE.MathUtils.clamp(p.normalizedCurrent, -1, 1);
      const flowSpeed = Math.abs(normI) * 0.75;
      for (const pulse of electronPulses) {
        if (flowSpeed < 0.05 || prefersReduced) {
          pulse.mesh.visible = false;
        } else {
          pulse.mesh.visible = true;
          // Anodic (+I): electrons travel from WE -> Potentiostat (1 -> 0) and Potentiostat -> CE (0 -> 1)
          const dir =
            (pulse.curveIdx === 0 ? -1 : 1) * (normI >= 0 ? 1 : -1);
          pulse.phase = ((pulse.phase + dt * flowSpeed * dir) % 1 + 1) % 1;
          cableCurves[pulse.curveIdx].curve.getPointAt(pulse.phase, _tmpVec);
          pulse.mesh.position.copy(_tmpVec);
        }
      }

      if (transitionActive) {
        const dampAlpha = 1 - Math.exp(-6.5 * dt);
        camera.position.lerp(camTargetPos, dampAlpha);
        controls.target.lerp(camTargetLook, dampAlpha);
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
      syncCell,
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
      syncCell();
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
      panelTex.dispose();
      lcdTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncCell();
  }, [
    bulkColorHex,
    oxidizedColorHex,
    reducedColorHex,
    surfaceOxFrac,
    normalizedCurrent,
    diffusionLayerUm,
    degassing,
    potentialV,
    effectivePotentialV,
    currentUa,
    scanRateMvs,
    analyteLabel,
    e0PrimeV,
    epaV,
    ipaUa,
    epcV,
    ipcUa,
    cvTrace,
    cursorIndex,
    eMinV,
    eMaxV,
    peakAbsUa,
  ]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    apiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div
        ref={mountRef}
        className="relative h-[400px] w-full cursor-grab active:cursor-grabbing sm:h-[450px]"
        aria-label="Interactive 3D three-electrode electrochemical cell, diffusion plume, and benchtop potentiostat"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              <KatexInline
                tex={`E_{\\mathrm{appl}} = ${potentialV >= 0 ? '+' : ''}${potentialV.toFixed(
                  3
                )}\\;\\mathrm{V\\;vs.\\;Ag/AgCl}`}
              />
            </p>
          </div>
        )}
      </div>

      {/* Unified Bottom Viewport Dock */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3.5 py-2.5">
        <div className="flex items-center gap-2">
          <label htmlFor="cv-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="cv-cam-preset"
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
            onClick={() => handlePresetClick('full')}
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
