import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface AlphaTrack3D {
  id: number;
  angleDeg: number;
  sign: 1 | -1;
}

interface GoldFoilViewer3DProps {
  model: 'nuclear' | 'plum-pudding';
  foilId: 'au' | 'ag' | 'al';
  foilSymbol: string;
  foilColor: string;
  foilZ: number;
  energyMeV: number;
  detectorAngle: number;
  isRunning: boolean;
  recentTracks: AlphaTrack3D[];
}

type ViewMode = 'chamber' | 'atomic';
type CameraPresetId = 'bench' | 'overhead' | 'detector';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CHAMBER_PRESETS: Record<CameraPresetId, CameraPreset> = {
  bench: {
    id: 'bench',
    label: 'Chamber Bench',
    position: new THREE.Vector3(-2.1, 3.65, 5.15),
    target: new THREE.Vector3(0.05, 1.15, 0),
  },
  overhead: {
    id: 'overhead',
    label: 'Overhead Ring',
    position: new THREE.Vector3(0.05, 6.2, 0.95),
    target: new THREE.Vector3(0.05, 1.15, 0),
  },
  detector: {
    id: 'detector',
    label: 'Microscope Arm',
    position: new THREE.Vector3(3.9, 2.35, 3.65),
    target: new THREE.Vector3(0.1, 1.25, 0),
  },
};

const ATOMIC_CAM_POS = new THREE.Vector3(0.15, 2.35, 5.45);
const ATOMIC_CAM_TARGET = new THREE.Vector3(0, 1.45, 0);

const CHAMBER_AXIS_Y = 1.25;
const SCREEN_RADIUS = 2.02;
const SOURCE_NOZZLE_X = -1.78;
const ATOMIC_CENTER_Y = 1.45;

const _scratchMat = new THREE.Matrix4();
const _scratchPos = new THREE.Vector3();
const _scratchQuat = new THREE.Quaternion();
const _scratchScale = new THREE.Vector3(1, 1, 1);


function createBrassPlaqueTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 176;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 768, 176);
    grad.addColorStop(0, '#9c7834');
    grad.addColorStop(0.5, '#caa354');
    grad.addColorStop(1, '#876326');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 176);

    ctx.strokeStyle = '#3b2910';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 744, 152);

    ctx.fillStyle = '#241808';
    ctx.textAlign = 'center';
    ctx.font = 'bold 28px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('GEIGER, MARSDEN & RUTHERFORD (1909)', 384, 78);
    ctx.font = '600 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('EVACUATED ALPHA SCATTERING CHAMBER · ZnS MICROSCOPE', 384, 122);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createVernierDialTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 512;
    const cy = 512;

    // Brushed brass turntable ring
    const grad = ctx.createRadialGradient(cx, cy, 240, cx, cy, 505);
    grad.addColorStop(0, '#1e293b');
    grad.addColorStop(0.72, '#334155');
    grad.addColorStop(0.74, '#b0893d');
    grad.addColorStop(0.95, '#d4af5f');
    grad.addColorStop(1, '#856224');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1024, 1024);

    // Degree tick marks around perimeter (0 deg along +X right)
    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const major = deg % 30 === 0;
      const med = deg % 15 === 0;
      const rOuter = 492;
      const rInner = major ? 445 : med ? 462 : 474;

      ctx.strokeStyle = major ? '#1c1205' : 'rgba(28, 18, 5, 0.7)';
      ctx.lineWidth = major ? 4 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + rInner * Math.cos(rad), cy - rInner * Math.sin(rad));
      ctx.lineTo(cx + rOuter * Math.cos(rad), cy - rOuter * Math.sin(rad));
      ctx.stroke();

      if (major && deg <= 180) {
        ctx.save();
        const rText = 415;
        const tx = cx + rText * Math.cos(rad);
        const ty = cy - rText * Math.sin(rad);
        ctx.translate(tx, ty);
        ctx.rotate(-rad + Math.PI / 2);
        ctx.fillStyle = '#1c1205';
        ctx.font = 'bold 24px "CMU Serif", "KaTeX_Main", Georgia, serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${deg}°`, 0, 0);
        ctx.restore();
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createGlowSpriteTexture(innerRgba: string, outerRgba: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 128;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
    grad.addColorStop(0, innerRgba);
    grad.addColorStop(0.45, outerRgba);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Compute exact 3D Rutherford hyperbolic-like Coulomb flyby curve in XZ/XY plane
function buildCoulombCurve(
  bNorm: number, // signed impact parameter in world units
  zTarget: number,
  energyMeV: number,
  model: 'nuclear' | 'plum-pudding'
): { curve: THREE.CatmullRomCurve3; category: 'forward' | 'deflected' | 'back' } {
  const startX = -2.45;
  const endX = 2.45;

  if (model === 'plum-pudding') {
    const tinyDeflect = bNorm === 0 ? 0 : Math.sign(bNorm) * 0.025;
    const pts = [
      new THREE.Vector3(startX, ATOMIC_CENTER_Y + bNorm, 0),
      new THREE.Vector3(0, ATOMIC_CENTER_Y + bNorm, 0),
      new THREE.Vector3(endX, ATOMIC_CENTER_Y + bNorm + tinyDeflect, 0),
    ];
    return { curve: new THREE.CatmullRomCurve3(pts), category: 'forward' };
  }

  // Closest approach scale factor tuned so small |bNorm| rebounds >90 deg & outer passes near-straight
  const kScale = ((zTarget / 79) * (5.5 / energyMeV)) * 0.34;
  const absB = Math.max(0.06, Math.abs(bNorm));
  const thetaRad = 2 * Math.atan(kScale / absB);
  const thetaDeg = (thetaRad * 180) / Math.PI;
  const sign = bNorm >= 0 ? 1 : -1;

  const category: 'forward' | 'deflected' | 'back' =
    thetaDeg > 90 ? 'back' : thetaDeg >= 12 ? 'deflected' : 'forward';

  if (thetaDeg > 130) {
    // Near head-on rebound trajectory looping tightly back toward the source side
    const turnX = -Math.max(0.24, kScale * 0.85);
    const outAngle = Math.PI - thetaRad; // small forward/back angle offset
    const backLen = 2.25;
    const pts = [
      new THREE.Vector3(startX, ATOMIC_CENTER_Y + bNorm, 0),
      new THREE.Vector3(-0.9, ATOMIC_CENTER_Y + bNorm * 0.96, 0),
      new THREE.Vector3(turnX, ATOMIC_CENTER_Y + bNorm * 0.45, 0),
      new THREE.Vector3(turnX + 0.06, ATOMIC_CENTER_Y + sign * 0.14, 0),
      new THREE.Vector3(
        turnX - Math.cos(outAngle) * 1.1,
        ATOMIC_CENTER_Y + sign * (0.28 + Math.sin(outAngle) * 0.85),
        0
      ),
      new THREE.Vector3(
        turnX - Math.cos(outAngle) * backLen,
        ATOMIC_CENTER_Y + sign * (0.35 + Math.sin(outAngle) * backLen),
        0
      ),
    ];
    return { curve: new THREE.CatmullRomCurve3(pts), category };
  }

  // Smooth hyperbolic flyby around origin (0, ATOMIC_CENTER_Y, 0)
  const pts: THREE.Vector3[] = [];
  const apexDist = Math.max(0.26, absB + kScale * 0.45);
  const outDirX = Math.cos(thetaRad);
  const outDirY = sign * Math.sin(thetaRad);

  pts.push(new THREE.Vector3(startX, ATOMIC_CENTER_Y + bNorm, 0));
  pts.push(new THREE.Vector3(-1.1, ATOMIC_CENTER_Y + bNorm * 1.02, 0));
  pts.push(new THREE.Vector3(-0.15, ATOMIC_CENTER_Y + sign * apexDist, 0));
  pts.push(new THREE.Vector3(0.45 + outDirX * 0.85, ATOMIC_CENTER_Y + sign * apexDist + outDirY * 0.85, 0));
  pts.push(new THREE.Vector3(0.45 + outDirX * 2.1, ATOMIC_CENTER_Y + sign * apexDist + outDirY * 2.1, 0));

  return { curve: new THREE.CatmullRomCurve3(pts), category };
}

export function GoldFoilViewer3D({
  model,
  foilId,
  foilSymbol,
  foilColor,
  foilZ,
  energyMeV,
  detectorAngle,
  isRunning,
  recentTracks,
}: GoldFoilViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('chamber');
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    model,
    foilId,
    foilSymbol,
    foilColor,
    foilZ,
    energyMeV,
    detectorAngle,
    isRunning,
    recentTracks,
    viewMode,
    autoRotate,
  });
  propsRef.current = {
    model,
    foilId,
    foilSymbol,
    foilColor,
    foilZ,
    energyMeV,
    detectorAngle,
    isRunning,
    recentTracks,
    viewMode,
    autoRotate,
  };

  const apiRef = useRef<{
    syncApparatus: () => void;
    syncTracks: () => void;
    setMode: (mode: ViewMode) => void;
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
      minDistance: 2.6,
      maxDistance: 11.5,
      maxPolarAngle: Math.PI * 0.54,
      minPolarAngle: 0.15,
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
    camera.position.copy(CHAMBER_PRESETS.bench.position);
    controls.target.copy(CHAMBER_PRESETS.bench.target);

    // Studio Physics Lighting
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e293b, 0.78);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.05);
    keyLight.position.set(4.5, 7.2, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 5;
    keyLight.shadow.camera.bottom = -5;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.0);
    rimLight.position.set(-5.0, 4.2, -4.5);
    scene.add(rimLight);

    const foilCenterLight = new THREE.PointLight(0x38bdf8, 0.9, 3.8, 2);
    foilCenterLight.position.set(0, CHAMBER_AXIS_Y + 0.3, 0);
    scene.add(foilCenterLight);

    // Procedural Textures
    const benchTex = createBenchTexture(maxAniso);
    const plaqueTex = createBrassPlaqueTexture(maxAniso);
    const dialTex = createVernierDialTexture(maxAniso);
    const contactShadowTex = createContactShadowTexture();
    const emeraldGlowTex = createGlowSpriteTexture('rgba(236, 253, 245, 1)', 'rgba(52, 211, 153, 0.5)');
    const amberGlowTex = createGlowSpriteTexture('rgba(255, 251, 235, 1)', 'rgba(251, 191, 36, 0.55)');
    const roseGlowTex = createGlowSpriteTexture('rgba(255, 241, 242, 1)', 'rgba(251, 113, 133, 0.65)');

    // Shared PBR Materials
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b45,
      metalness: 0.88,
      roughness: 0.24,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.68,
      roughness: 0.36,
    });
    const leadMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      metalness: 0.72,
      roughness: 0.55,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      metalness: 0.05,
      roughness: 0.82,
    });

    // Shared Benchtop
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.26, 7.2),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    benchTop.position.set(0, -0.13, 0);
    benchTop.receiveShadow = true;
    scene.add(benchTop);

    const shadowDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 6.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    shadowDecal.rotation.x = -Math.PI / 2;
    shadowDecal.position.set(0, 0.004, 0);
    scene.add(shadowDecal);

    // =========================================================================
    // GROUP A: MACRO GEIGER-MARSDEN VACUUM SCATTERING CHAMBER
    // =========================================================================
    const chamberGroup = new THREE.Group();
    scene.add(chamberGroup);

    // Engraved Brass Turntable Degree Plate
    const turntable = new THREE.Mesh(
      new THREE.CylinderGeometry(2.58, 2.66, 0.14, 64),
      [
        brassMat,
        new THREE.MeshStandardMaterial({
          map: dialTex,
          metalness: 0.55,
          roughness: 0.38,
        }),
        darkAnodizedMat,
      ]
    );
    turntable.position.set(0, 0.07, 0);
    turntable.castShadow = true;
    turntable.receiveShadow = true;
    chamberGroup.add(turntable);

    // Engraved Brass Plaque on Front Edge
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 0.4, 0.03),
      new THREE.MeshStandardMaterial({
        map: plaqueTex,
        metalness: 0.65,
        roughness: 0.35,
      })
    );
    plaque.position.set(0, 0.2, 2.86);
    plaque.rotation.x = -0.4;
    plaque.castShadow = true;
    chamberGroup.add(plaque);

    // Central Chamber Floor Pedestal
    const chamberFloor = new THREE.Mesh(
      new THREE.CylinderGeometry(2.08, 2.16, 0.18, 56),
      darkAnodizedMat
    );
    chamberFloor.position.set(0, 0.23, 0);
    chamberFloor.receiveShadow = true;
    chamberFloor.castShadow = true;
    chamberGroup.add(chamberFloor);

    // Thin Target Foil Frame + Dynamic Metallic Leaf at Center (0, CHAMBER_AXIS_Y, 0)
    const foilStem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.07, 0.72, 16), brassMat);
    foilStem.position.set(0, 0.58, 0);
    foilStem.castShadow = true;
    chamberGroup.add(foilStem);

    const foilFrameGroup = new THREE.Group();
    foilFrameGroup.position.set(0, CHAMBER_AXIS_Y, 0);
    chamberGroup.add(foilFrameGroup);

    // U-shaped delicate brass foil holder
    const barLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.78, 12), brassMat);
    barLeft.position.set(0, 0, -0.38);
    const barRight = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.78, 12), brassMat);
    barRight.position.set(0, 0, 0.38);
    const barBot = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.78, 12), brassMat);
    barBot.rotation.x = Math.PI / 2;
    barBot.position.set(0, -0.38, 0);
    const barTop = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.78, 12), brassMat);
    barTop.rotation.x = Math.PI / 2;
    barTop.position.set(0, 0.38, 0);
    foilFrameGroup.add(barLeft, barRight, barBot, barTop);

    const foilLeafMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color(foilColor),
      metalness: 0.92,
      roughness: 0.18,
      side: THREE.DoubleSide,
    });
    const foilLeaf = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.72, 0.72), foilLeafMat);
    foilLeaf.castShadow = true;
    foilFrameGroup.add(foilLeaf);

    // Lead Shielded Alpha Source Box & Brass Collimator Barrel at -X
    const sourceStand = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.56, 0.78), darkAnodizedMat);
    sourceStand.position.set(-2.5, 0.42, 0);
    sourceStand.castShadow = true;
    sourceStand.receiveShadow = true;
    chamberGroup.add(sourceStand);

    const leadBlock = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.72, 0.72), leadMat);
    leadBlock.position.set(-2.5, CHAMBER_AXIS_Y - 0.12, 0);
    leadBlock.castShadow = true;
    chamberGroup.add(leadBlock);

    // Brass source aperture bezel & collimator tube piercing the chamber edge
    const collimatorTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 0.76, 24),
      brassMat
    );
    collimatorTube.rotation.z = Math.PI / 2;
    collimatorTube.position.set(-1.92, CHAMBER_AXIS_Y, 0);
    collimatorTube.castShadow = true;
    chamberGroup.add(collimatorTube);

    const sourceCoreGlowMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const sourceNozzleTip = new THREE.Mesh(
      new THREE.CircleGeometry(0.055, 20),
      sourceCoreGlowMat
    );
    sourceNozzleTip.rotation.y = Math.PI / 2;
    sourceNozzleTip.position.set(-1.535, CHAMBER_AXIS_Y, 0);
    chamberGroup.add(sourceNozzleTip);

    // Circular ZnS Fluorescent Scintillation Screen (arc wrapping ~306 deg, open around -X collimator)
    const screenHeight = 0.84;
    const znsArc = new THREE.Mesh(
      new THREE.CylinderGeometry(
        SCREEN_RADIUS,
        SCREEN_RADIUS,
        screenHeight,
        72,
        1,
        true,
        -Math.PI * 0.35, // start past -X entrance
        Math.PI * 1.72
      ),
      new THREE.MeshStandardMaterial({
        color: 0x10b981,
        emissive: 0x064e3b,
        emissiveIntensity: 0.45,
        roughness: 0.48,
        metalness: 0.1,
        transparent: true,
        opacity: 0.42,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    znsArc.position.set(0, CHAMBER_AXIS_Y, 0);
    znsArc.renderOrder = 3;
    chamberGroup.add(znsArc);

    // Top & Bottom Brass Retaining Rings for the ZnS Screen
    for (const dy of [-screenHeight * 0.5, screenHeight * 0.5]) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(SCREEN_RADIUS + 0.02, 0.025, 12, 64),
        brassMat
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0, CHAMBER_AXIS_Y + dy, 0);
      chamberGroup.add(ring);
    }

    // Rotary Brass Microscope Detector Arm (pivots around Y to match detectorAngle)
    const detectorPivot = new THREE.Group();
    chamberGroup.add(detectorPivot);

    const pivotArm = new THREE.Mesh(
      new THREE.BoxGeometry(SCREEN_RADIUS + 0.78, 0.08, 0.22),
      brassMat
    );
    pivotArm.position.set((SCREEN_RADIUS + 0.78) * 0.5, 0.19, 0);
    pivotArm.castShadow = true;
    detectorPivot.add(pivotArm);

    const detectorCol = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.075, CHAMBER_AXIS_Y - 0.18, 16),
      brassMat
    );
    detectorCol.position.set(SCREEN_RADIUS + 0.42, (CHAMBER_AXIS_Y + 0.18) * 0.5, 0);
    detectorCol.castShadow = true;
    detectorPivot.add(detectorCol);

    // Optical Microscope Barrel + Objective + Eyepiece
    const scopeBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.095, 0.72, 24),
      darkAnodizedMat
    );
    scopeBarrel.rotation.z = Math.PI / 2;
    scopeBarrel.position.set(SCREEN_RADIUS + 0.46, CHAMBER_AXIS_Y, 0);
    scopeBarrel.castShadow = true;
    detectorPivot.add(scopeBarrel);

    const scopeObjective = new THREE.Mesh(
      new THREE.CylinderGeometry(0.065, 0.085, 0.18, 20),
      brassMat
    );
    scopeObjective.rotation.z = Math.PI / 2;
    scopeObjective.position.set(SCREEN_RADIUS + 0.06, CHAMBER_AXIS_Y, 0);
    detectorPivot.add(scopeObjective);

    const scopeEyepiece = new THREE.Mesh(
      new THREE.CylinderGeometry(0.08, 0.06, 0.2, 20),
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        metalness: 0.75,
        roughness: 0.25,
      })
    );
    scopeEyepiece.rotation.z = Math.PI / 2;
    scopeEyepiece.position.set(SCREEN_RADIUS + 0.88, CHAMBER_AXIS_Y, 0);
    detectorPivot.add(scopeEyepiece);

    // Subtle glowing blue detector alignment sight-cone pointing from objective onto ZnS screen
    const sightCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.12, 0.24, 18, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0x60a5fa,
        transparent: true,
        opacity: 0.25,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    sightCone.rotation.z = -Math.PI / 2;
    sightCone.position.set(SCREEN_RADIUS - 0.04, CHAMBER_AXIS_Y, 0);
    detectorPivot.add(sightCone);

    // Vacuum Glass Bell Cylinder + Top Seal Flange + Brass Stopcock
    const glassBellMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      roughness: 0.05,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
      ior: 1.48,
      reflectivity: 0.95,
      envMapIntensity: 1.8,
      transparent: true,
      opacity: 0.17,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const glassBell = new THREE.Mesh(
      new THREE.CylinderGeometry(SCREEN_RADIUS + 0.1, SCREEN_RADIUS + 0.1, 1.55, 64, 1, true),
      glassBellMat
    );
    glassBell.position.set(0, 1.1, 0);
    glassBell.renderOrder = 10;
    chamberGroup.add(glassBell);

    const glassLid = new THREE.Mesh(
      new THREE.CircleGeometry(SCREEN_RADIUS + 0.1, 64),
      glassBellMat
    );
    glassLid.rotation.x = -Math.PI / 2;
    glassLid.position.set(0, 1.875, 0);
    glassLid.renderOrder = 10;
    chamberGroup.add(glassLid);

    const sealGasket = new THREE.Mesh(
      new THREE.TorusGeometry(SCREEN_RADIUS + 0.1, 0.028, 12, 64),
      rubberMat
    );
    sealGasket.rotation.x = Math.PI / 2;
    sealGasket.position.set(0, 0.33, 0);
    chamberGroup.add(sealGasket);

    const lidRim = new THREE.Mesh(
      new THREE.TorusGeometry(SCREEN_RADIUS + 0.1, 0.032, 12, 64),
      brassMat
    );
    lidRim.rotation.x = Math.PI / 2;
    lidRim.position.set(0, 1.875, 0);
    chamberGroup.add(lidRim);

    // Top Vacuum Valve Handle
    const valveStem = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.24, 16), brassMat);
    valveStem.position.set(0, 1.99, 0);
    const valveCross = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.28, 12), brassMat);
    valveCross.rotation.z = Math.PI / 2;
    valveCross.position.set(0, 2.1, 0);
    chamberGroup.add(valveStem, valveCross);

    // Live Collimated Alpha Beam Particles (Collimator -> Foil)
    const INCOMING_COUNT = 16;
    const incomingParticles = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.03, 10, 10),
      new THREE.MeshBasicMaterial({
        color: 0x38bdf8,
        transparent: true,
        opacity: 0.92,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      INCOMING_COUNT
    );
    incomingParticles.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    incomingParticles.renderOrder = 6;
    chamberGroup.add(incomingParticles);

    // Live Scattered Ray Tracks & ZnS Scintillation Flashes
    const tracksGroup = new THREE.Group();
    chamberGroup.add(tracksGroup);

    // =========================================================================
    // GROUP B: 3D ATOMIC CROSS-SECTION (NUCLEAR vs PLUM-PUDDING ZOOM)
    // =========================================================================
    const atomicGroup = new THREE.Group();
    atomicGroup.visible = false;
    scene.add(atomicGroup);

    const atomicContentGroup = new THREE.Group();
    atomicGroup.add(atomicContentGroup);

    const ATOM_ALPHA_COUNT = 28;
    const atomAlphaMesh = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.048, 12, 12),
      new THREE.MeshBasicMaterial({
        color: 0xe0f2fe,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
      ATOM_ALPHA_COUNT
    );
    atomAlphaMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    atomAlphaMesh.renderOrder = 6;
    atomicGroup.add(atomAlphaMesh);

    let atomicCurves: THREE.CatmullRomCurve3[] = [];

    const rebuildAtomicScene = () => {
      while (atomicContentGroup.children.length > 0) {
        const child = atomicContentGroup.children[0];
        atomicContentGroup.remove(child);
        disposeObjectTree(child);
      }

      const { model: curModel, foilZ: zVal, energyMeV: eMeV, foilColor: fCol } = propsRef.current;

      if (curModel === 'plum-pudding') {
        // Thomson Diffuse Positive Sphere + Embedded Electrons
        const pudding = new THREE.Mesh(
          new THREE.SphereGeometry(1.55, 40, 40),
          new THREE.MeshPhysicalMaterial({
            color: 0xf59e0b,
            roughness: 0.3,
            metalness: 0.05,
            transparent: true,
            opacity: 0.2,
            depthWrite: false,
          })
        );
        pudding.position.set(0, ATOMIC_CENTER_Y, 0);
        pudding.renderOrder = 8;
        atomicContentGroup.add(pudding);

        const puddingWire = new THREE.Mesh(
          new THREE.SphereGeometry(1.56, 20, 14),
          new THREE.MeshBasicMaterial({
            color: 0xfbbf24,
            wireframe: true,
            transparent: true,
            opacity: 0.12,
          })
        );
        puddingWire.position.set(0, ATOMIC_CENTER_Y, 0);
        atomicContentGroup.add(puddingWire);

        // Embedded negative electrons inside positive sphere
        const elecMat = new THREE.MeshStandardMaterial({
          color: 0x38bdf8,
          emissive: 0x0284c7,
          emissiveIntensity: 0.65,
          roughness: 0.2,
        });
        const elecPositions: Array<[number, number, number]> = [
          [0, 0, 0],
          [-0.78, 0.55, 0.35],
          [0.72, 0.62, -0.32],
          [-0.65, -0.68, -0.25],
          [0.82, -0.52, 0.35],
          [0.12, 0.95, 0.42],
          [-0.18, -0.92, 0.45],
          [0.45, 0.12, -0.88],
          [-0.52, -0.15, 0.85],
        ];
        for (const [ex, ey, ez] of elecPositions) {
          const eMesh = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), elecMat);
          eMesh.position.set(ex, ATOMIC_CENTER_Y + ey, ez);
          atomicContentGroup.add(eMesh);
        }
      } else {
        // Dense Rutherford Nuclear Cluster (protons + neutrons) & subtle electron cloud rings
        const nucleusGroup = new THREE.Group();
        nucleusGroup.position.set(0, ATOMIC_CENTER_Y, 0);
        atomicContentGroup.add(nucleusGroup);

        const protonMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color(fCol),
          emissive: 0xd97706,
          emissiveIntensity: 0.45,
          metalness: 0.45,
          roughness: 0.25,
        });
        const neutronMat = new THREE.MeshStandardMaterial({
          color: 0xfb7185,
          emissive: 0x9f1239,
          emissiveIntensity: 0.25,
          metalness: 0.35,
          roughness: 0.32,
        });

        const nucleonOffsets: Array<[number, number, number, boolean]> = [
          [0, 0, 0, true],
          [0.085, 0.055, 0.04, false],
          [-0.085, -0.045, 0.05, true],
          [0.045, -0.085, -0.055, false],
          [-0.05, 0.085, -0.05, true],
          [0.0, 0.03, 0.095, false],
          [0.0, -0.04, -0.095, true],
          [-0.09, 0.03, -0.02, false],
          [0.09, -0.03, -0.03, true],
        ];
        for (const [nx, ny, nz, isProton] of nucleonOffsets) {
          const nSphere = new THREE.Mesh(
            new THREE.SphereGeometry(0.068, 16, 16),
            isProton ? protonMat : neutronMat
          );
          nSphere.position.set(nx, ny, nz);
          nucleusGroup.add(nSphere);
        }

        const nucGlow = new THREE.Mesh(
          new THREE.PlaneGeometry(0.68, 0.68),
          new THREE.MeshBasicMaterial({
            map: amberGlowTex,
            transparent: true,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        );
        nucleusGroup.add(nucGlow);

        // Outer atomic shell reference rings
        const ringMat = new THREE.MeshBasicMaterial({
          color: 0x475569,
          transparent: true,
          opacity: 0.42,
        });
        for (const [rx, ry] of [
          [0.32, 0.15],
          [-0.5, 0.9],
          [0.95, -0.45],
        ]) {
          const shellRing = new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.008, 8, 72), ringMat);
          shellRing.rotation.set(rx, ry, 0);
          nucleusGroup.add(shellRing);
        }
      }

      // Build Representative Hyperbolic / Linear Alpha Trajectories
      const bValues = [-1.18, -0.78, -0.42, -0.15, 0.11, 0.36, 0.72, 1.15];
      atomicCurves = [];
      for (const bVal of bValues) {
        const { curve, category } = buildCoulombCurve(bVal, zVal, eMeV, curModel);
        atomicCurves.push(curve);

        const col =
          category === 'back' ? 0xfb7185 : category === 'deflected' ? 0xfbbf24 : 0x34d399;
        const tube = new THREE.Mesh(
          new THREE.TubeGeometry(curve, 56, category === 'back' ? 0.022 : 0.015, 8, false),
          new THREE.MeshBasicMaterial({
            color: col,
            transparent: true,
            opacity: category === 'back' ? 0.92 : category === 'deflected' ? 0.78 : 0.58,
            depthWrite: false,
          })
        );
        atomicContentGroup.add(tube);
      }
    };

    const syncTracks = () => {
      while (tracksGroup.children.length > 0) {
        const child = tracksGroup.children[0];
        tracksGroup.remove(child);
        disposeObjectTree(child);
      }

      const { recentTracks: tracks } = propsRef.current;
      tracks.forEach((t, idx) => {
        const rad = (t.angleDeg * t.sign * Math.PI) / 180;
        const hitX = (SCREEN_RADIUS - 0.03) * Math.cos(rad);
        const hitZ = -(SCREEN_RADIUS - 0.03) * Math.sin(rad);
        // Slight vertical scatter within collimated cone (+/- 0.16)
        const hitY = CHAMBER_AXIS_Y + (((t.id * 37) % 100) / 100 - 0.5) * 0.24;

        const isBack = t.angleDeg > 90;
        const isMid = t.angleDeg >= 5 && t.angleDeg <= 90;
        const ageRatio = (idx + 1) / Math.max(1, tracks.length);

        const colorHex = isBack ? 0xfb7185 : isMid ? 0xfbbf24 : 0x34d399;
        const rayPositions = new Float32Array([0, CHAMBER_AXIS_Y, 0, hitX, hitY, hitZ]);
        const lineGeo = new THREE.BufferGeometry();
        lineGeo.setAttribute('position', new THREE.BufferAttribute(rayPositions, 3));
        const lineMat = new THREE.LineBasicMaterial({
          color: colorHex,
          transparent: true,
          opacity: (isBack ? 0.95 : isMid ? 0.72 : 0.34) * (0.35 + 0.65 * ageRatio),
        });
        tracksGroup.add(new THREE.Line(lineGeo, lineMat));

        // Scintillation flash disc oriented tangent to the inner ZnS cylinder
        const flashTex = isBack ? roseGlowTex : isMid ? amberGlowTex : emeraldGlowTex;
        const flashSize = isBack ? 0.26 : isMid ? 0.18 : 0.13;
        const flash = new THREE.Mesh(
          new THREE.PlaneGeometry(flashSize, flashSize),
          new THREE.MeshBasicMaterial({
            map: flashTex,
            transparent: true,
            opacity: 0.35 + 0.65 * ageRatio,
            blending: THREE.AdditiveBlending,
            depthWrite: false,
            side: THREE.DoubleSide,
          })
        );
        flash.position.set(hitX, hitY, hitZ);
        flash.lookAt(0, hitY, 0);
        flash.renderOrder = 6;
        tracksGroup.add(flash);
      });
    };

    const syncApparatus = () => {
      const { foilColor: fCol, detectorAngle: detDeg, viewMode: vMode, isRunning: running } =
        propsRef.current;

      foilLeafMat.color.set(fCol);
      detectorPivot.rotation.y = (detDeg * Math.PI) / 180;
      sourceNozzleTip.visible = running;

      const isAtomic = vMode === 'atomic';
      chamberGroup.visible = !isAtomic;
      atomicGroup.visible = isAtomic;

      rebuildAtomicScene();
      syncTracks();
    };

    syncApparatus();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let transitionActive = false;
    let camTargetPos = CHAMBER_PRESETS.bench.position.clone();
    let camTargetLook = CHAMBER_PRESETS.bench.target.clone();
    let lastTime = performance.now();
    let streamPhase = 0;

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
        gl.flush();
        if (!sync) {
          frameId = window.setTimeout(cb, 70);
          return;
        }
        const poll = () => {
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 70);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 70);
      }
    }

    function tick() {
      if (renderBusy) return;
      renderBusy = true;

      frameId = requestAnimationFrame(() => {
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetPos.x, 6.5, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetPos.y, 6.5, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetPos.z, 6.5, delta);
          controls.target.x = THREE.MathUtils.damp(controls.target.x, camTargetLook.x, 6.5, delta);
          controls.target.y = THREE.MathUtils.damp(controls.target.y, camTargetLook.y, 6.5, delta);
          controls.target.z = THREE.MathUtils.damp(controls.target.z, camTargetLook.z, 6.5, delta);
          if (
            camera.position.distanceTo(camTargetPos) < 0.025 &&
            controls.target.distanceTo(camTargetLook) < 0.025
          ) {
            camera.position.copy(camTargetPos);
            controls.target.copy(camTargetLook);
            transitionActive = false;
          }
        }

        const { isRunning: running, energyMeV: eMeV, viewMode: vMode } = propsRef.current;

        if (running && !prefersReducedMotion) {
          const speed = 0.5 + (eMeV / 8.0) * 0.85;
          streamPhase = (streamPhase + delta * speed) % 1;
        }

        if (vMode === 'chamber') {
          for (let i = 0; i < INCOMING_COUNT; i += 1) {
            const u = (streamPhase + i / INCOMING_COUNT) % 1;
            const px = SOURCE_NOZZLE_X + u * (0 - SOURCE_NOZZLE_X);
            const s = running ? 0.85 + Math.sin(u * Math.PI) * 0.25 : 0;
            _scratchPos.set(px, CHAMBER_AXIS_Y, 0);
            _scratchScale.set(s, s, s);
            _scratchQuat.identity();
            _scratchMat.compose(_scratchPos, _scratchQuat, _scratchScale);
            incomingParticles.setMatrixAt(i, _scratchMat);
          }
          incomingParticles.instanceMatrix.needsUpdate = true;
        } else if (atomicCurves.length > 0) {
          for (let i = 0; i < ATOM_ALPHA_COUNT; i += 1) {
            const curve = atomicCurves[i % atomicCurves.length];
            const u = (streamPhase + (i / ATOM_ALPHA_COUNT) * 1.35) % 1;
            curve.getPoint(u, _scratchPos);
            const s = running ? 0.8 + Math.sin(u * Math.PI) * 0.35 : 0;
            _scratchScale.set(s, s, s);
            _scratchQuat.identity();
            _scratchMat.compose(_scratchPos, _scratchQuat, _scratchScale);
            atomAlphaMesh.setMatrixAt(i, _scratchMat);
          }
          atomAlphaMesh.instanceMatrix.needsUpdate = true;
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
      syncApparatus,
      syncTracks,
      setMode: (mode: ViewMode) => {
        if (mode === 'atomic') {
          camTargetPos = ATOMIC_CAM_POS.clone();
          camTargetLook = ATOMIC_CAM_TARGET.clone();
        } else {
          camTargetPos = CHAMBER_PRESETS.bench.position.clone();
          camTargetLook = CHAMBER_PRESETS.bench.target.clone();
        }
        transitionActive = true;
        syncApparatus();
      },
      goToPreset: (presetId: CameraPresetId) => {
        const preset = CHAMBER_PRESETS[presetId];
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
      syncApparatus();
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
      plaqueTex.dispose();
      dialTex.dispose();
      contactShadowTex.dispose();
      emeraldGlowTex.dispose();
      amberGlowTex.dispose();
      roseGlowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncApparatus();
  }, [model, foilId, foilColor, foilZ, energyMeV, detectorAngle, isRunning, viewMode]);

  useEffect(() => {
    apiRef.current?.syncTracks();
  }, [recentTracks]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handleModeChange = (mode: ViewMode) => {
    setViewMode(mode);
    if (mode === 'chamber') setActivePreset('bench');
    apiRef.current?.setMode(mode);
  };

  const handlePresetClick = (presetId: CameraPresetId) => {
    if (viewMode !== 'chamber') {
      setViewMode('chamber');
      apiRef.current?.setMode('chamber');
    }
    setActivePreset(presetId);
    apiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div
        ref={mountRef}
        className="relative h-[370px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
        aria-label={`Interactive 3D Rutherford ${foilSymbol} foil scattering chamber and atomic view`}
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {foilSymbol} Foil (Z={foilZ}) · {model === 'nuclear' ? 'Nuclear Model' : 'Plum Pudding'}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar (Opaque Slate Bar, No Overlays/Blur Over Canvas) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5">
            <label htmlFor="goldfoil-view-mode" className="text-[11px] font-medium text-slate-400">
              Mode
            </label>
            <select
              id="goldfoil-view-mode"
              value={viewMode}
              onChange={(e) => handleModeChange(e.target.value as ViewMode)}
              className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
            >
              <option value="chamber">Scattering Chamber</option>
              <option value="atomic">Atomic Zoom</option>
            </select>
          </div>

          {viewMode === 'chamber' && (
            <div className="flex items-center gap-1.5">
              <label htmlFor="goldfoil-cam-preset" className="text-[11px] font-medium text-slate-400">
                View
              </label>
              <select
                id="goldfoil-cam-preset"
                value={activePreset}
                onChange={(e) => handlePresetClick(e.target.value as CameraPresetId)}
                className="rounded-md border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs font-medium text-slate-200 focus:border-emerald-400 focus:outline-none cursor-pointer"
              >
                {(Object.values(CHAMBER_PRESETS) as CameraPreset[]).map((preset) => (
                  <option key={preset.id} value={preset.id}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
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
            onClick={() =>
              viewMode === 'atomic'
                ? apiRef.current?.setMode('atomic')
                : handlePresetClick('bench')
            }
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
