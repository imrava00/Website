import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface CathodeRayPhysics {
  vx: number;
  eField: number;
  bField: number;
  yExitMm: number;
  yScreenMm: number;
  clampedScreenMm: number;
  clipped: boolean;
  balanceBMt: number;
  isBalanced: boolean;
  hitPlate: boolean;
}

interface CathodeRayViewer3DProps {
  acceleratingVoltage: number;
  plateVoltage: number;
  magneticFieldMt: number;
  cathodeMaterial: string;
  showFieldVectors: boolean;
  physics: CathodeRayPhysics;
}

type CameraPresetId = 'bench' | 'side' | 'screen';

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
    position: new THREE.Vector3(-1.35, 3.05, 5.55),
    target: new THREE.Vector3(0.15, 1.55, 0),
  },
  side: {
    id: 'side',
    label: 'Side Profile',
    position: new THREE.Vector3(0.15, 1.72, 6.4),
    target: new THREE.Vector3(0.15, 1.65, 0),
  },
  screen: {
    id: 'screen',
    label: 'Phosphor Screen',
    position: new THREE.Vector3(5.35, 2.15, 2.35),
    target: new THREE.Vector3(2.55, 1.65, 0),
  },
};

// World-space apparatus coordinates (1 unit ~ 4.5 cm, CRT axis along +X at Y = 1.68)
const AXIS_Y = 1.68;
const CATHODE_X = -2.85;
const ANODE_1_X = -2.22;
const ANODE_2_X = -1.78;
const PLATE_START_X = -1.12;
const PLATE_END_X = 0.42;
const SCREEN_BASE_X = 3.04;
const PLATE_HALF_GAP_Y = 0.43; // Matches +/- 23.4 mm interception threshold
const MM_TO_WORLD_Y = PLATE_HALF_GAP_Y / 23.4; // ~0.01838 units/mm -> 46 mm = 0.845 units

const UP_VEC = new THREE.Vector3(0, 1, 0);
const _scratchMat = new THREE.Matrix4();
const _scratchPos = new THREE.Vector3();
const _scratchQuat = new THREE.Quaternion();
const _scratchScale = new THREE.Vector3(1, 1, 1);

function getCathodeMetalColor(materialId: string): number {
  if (materialId === 'platinum') return 0xd8dce3;
  if (materialId === 'aluminum') return 0xbec9d6;
  return 0xd67c49; // copper
}

function createBenchWoodTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#1d1916';
    ctx.fillRect(0, 0, 512, 512);

    // Subtle dark laboratory phenolic/walnut benchtop grain
    for (let i = 0; i < 160; i += 1) {
      const y = (i / 160) * 512;
      const alpha = 0.04 + ((i * 37) % 10) * 0.008;
      ctx.fillStyle = i % 2 === 0 ? `rgba(68, 52, 40, ${alpha})` : `rgba(12, 10, 9, ${alpha})`;
      ctx.fillRect(0, y, 512, 2 + (i % 4));
    }

    // Fine metric optical grid lines etched softly into bench surface
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.06)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = maxAniso;
  return tex;
}

function createBrassPlaqueTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 192;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 768, 192);
    grad.addColorStop(0, '#a17c38');
    grad.addColorStop(0.5, '#caa354');
    grad.addColorStop(1, '#8a6629');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 768, 192);

    ctx.strokeStyle = '#3c2a10';
    ctx.lineWidth = 6;
    ctx.strokeRect(12, 12, 744, 168);

    // Corner rivet marks
    for (const [rx, ry] of [
      [30, 30],
      [738, 30],
      [30, 162],
      [738, 162],
    ]) {
      ctx.beginPath();
      ctx.arc(rx, ry, 7, 0, Math.PI * 2);
      ctx.fillStyle = '#4a3516';
      ctx.fill();
    }

    ctx.fillStyle = '#241808';
    ctx.textAlign = 'center';
    ctx.font = 'bold 30px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('J.J. THOMSON  ·  e/m CATHODE RAY TUBE', 384, 84);
    ctx.font = '600 21px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('L = 8.0 cm   d = 2.0 cm   D = 14.0 cm   ZnS SCREEN', 384, 130);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createPhosphorReticleTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Subtle translucent zinc sulfide coating
    const bg = ctx.createRadialGradient(256, 256, 20, 256, 256, 250);
    bg.addColorStop(0, 'rgba(16, 185, 129, 0.24)');
    bg.addColorStop(0.75, 'rgba(6, 95, 70, 0.20)');
    bg.addColorStop(1, 'rgba(4, 47, 46, 0.08)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 512, 512);

    const cx = 256;
    const cy = 256;
    const mmScale = 4.35; // 46 mm -> ~200 px radius

    // Concentric alignment ring
    ctx.strokeStyle = 'rgba(110, 231, 183, 0.42)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy, 46 * mmScale, 0, Math.PI * 2);
    ctx.stroke();

    // Vertical & Horizontal axes
    ctx.strokeStyle = 'rgba(167, 243, 208, 0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy - 48 * mmScale);
    ctx.lineTo(cx, cy + 48 * mmScale);
    ctx.moveTo(cx - 48 * mmScale, cy);
    ctx.lineTo(cx + 48 * mmScale, cy);
    ctx.stroke();

    // Millimeter tick graduations along Y axis
    ctx.font = 'bold 17px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillStyle = 'rgba(209, 250, 229, 0.85)';
    ctx.textBaseline = 'middle';

    for (let mm = -40; mm <= 40; mm += 10) {
      const y = cy - mm * mmScale;
      const major = mm % 20 === 0;
      const tickHalf = major ? 18 : 9;
      ctx.strokeStyle = major ? 'rgba(167, 243, 208, 0.85)' : 'rgba(110, 231, 183, 0.5)';
      ctx.lineWidth = major ? 2.5 : 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - tickHalf, y);
      ctx.lineTo(cx + tickHalf, y);
      ctx.stroke();

      if (major && mm !== 0) {
        ctx.textAlign = 'left';
        ctx.fillText(`${mm > 0 ? `+${mm}` : mm}`, cx + 26, y);
      }
    }
    ctx.textAlign = 'left';
    ctx.fillText('0 mm', cx + 26, cy - 12);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createSpotGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, 4, 128, 128, 124);
    grad.addColorStop(0, 'rgba(236, 253, 245, 1)');
    grad.addColorStop(0.18, 'rgba(52, 211, 153, 0.95)');
    grad.addColorStop(0.45, 'rgba(6, 182, 212, 0.45)');
    grad.addColorStop(1, 'rgba(6, 182, 212, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}


function buildSlottedDiscGeometry(outerR: number, holeR: number, thickness: number): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 0, holeR, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: true,
    bevelThickness: 0.008,
    bevelSize: 0.008,
    bevelSegments: 2,
    curveSegments: 36,
  });
  geo.center();
  return geo;
}

function buildGlassEnvelopeGeometry(): THREE.LatheGeometry {
  // Profile points (radius, axialPosition) revolved around Y, then rotated so +Y maps to +X
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, -3.38),
    new THREE.Vector2(0.24, -3.37),
    new THREE.Vector2(0.42, -3.28),
    new THREE.Vector2(0.47, -3.14),
    new THREE.Vector2(0.47, -1.55),
    new THREE.Vector2(0.50, -1.36),
    new THREE.Vector2(0.68, -0.55),
    new THREE.Vector2(0.92, 0.35),
    new THREE.Vector2(1.06, 1.15),
    new THREE.Vector2(1.09, 2.25),
    new THREE.Vector2(1.08, 2.86),
    new THREE.Vector2(1.03, 3.00),
    new THREE.Vector2(0.90, 3.12),
    new THREE.Vector2(0.68, 3.21),
    new THREE.Vector2(0.38, 3.27),
    new THREE.Vector2(0.0, 3.29),
  ];
  const geo = new THREE.LatheGeometry(pts, 64);
  geo.rotateZ(-Math.PI / 2);
  return geo;
}

function buildArrowMesh(
  origin: THREE.Vector3,
  dir: THREE.Vector3,
  length: number,
  colorHex: number,
  shaftRad = 0.014,
  headRad = 0.036
): THREE.Group {
  const g = new THREE.Group();
  g.position.copy(origin);
  _scratchQuat.setFromUnitVectors(UP_VEC, dir.clone().normalize());
  g.quaternion.copy(_scratchQuat);

  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.35,
    roughness: 0.3,
    metalness: 0.1,
  });

  const headLen = Math.min(0.11, length * 0.32);
  const shaftLen = Math.max(0.05, length - headLen);

  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(shaftRad, shaftRad, shaftLen, 12),
    mat
  );
  shaft.position.y = shaftLen * 0.5;
  g.add(shaft);

  const head = new THREE.Mesh(
    new THREE.ConeGeometry(headRad, headLen, 14),
    mat
  );
  head.position.y = shaftLen + headLen * 0.5;
  g.add(head);

  return g;
}


export function CathodeRayViewer3D({
  acceleratingVoltage,
  plateVoltage,
  magneticFieldMt,
  cathodeMaterial,
  showFieldVectors,
  physics,
}: CathodeRayViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    acceleratingVoltage,
    plateVoltage,
    magneticFieldMt,
    cathodeMaterial,
    showFieldVectors,
    physics,
    autoRotate,
  });
  propsRef.current = {
    acceleratingVoltage,
    plateVoltage,
    magneticFieldMt,
    cathodeMaterial,
    showFieldVectors,
    physics,
    autoRotate,
  };

  const sceneApiRef = useRef<{
    syncSimulation: () => void;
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
      minPolarAngle: 0.25,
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

    // Studio Physics-Lab Lighting
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e293b, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.05);
    keyLight.position.set(4.5, 6.8, 5.2);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 1.05);
    rimLight.position.set(-5.2, 4.0, -4.5);
    scene.add(rimLight);

    // Local warm light from heated cathode filament & cool emerald bounce from ZnS impact
    const filamentLight = new THREE.PointLight(0xff8a2b, 1.4, 2.4, 2);
    filamentLight.position.set(CATHODE_X - 0.12, AXIS_Y, 0);
    scene.add(filamentLight);

    const impactLight = new THREE.PointLight(0x34d399, 1.8, 2.6, 2);
    impactLight.position.set(SCREEN_BASE_X, AXIS_Y, 0);
    scene.add(impactLight);

    // Procedural Textures
    const benchWoodTex = createBenchWoodTexture(maxAniso);
    const brassPlaqueTex = createBrassPlaqueTexture(maxAniso);
    const reticleTex = createPhosphorReticleTexture(maxAniso);
    const spotGlowTex = createSpotGlowTexture();
    const contactShadowTex = createContactShadowTexture();

    // Shared PBR Materials
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b45,
      metalness: 0.88,
      roughness: 0.25,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.28,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.38,
    });
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.04,
      roughness: 0.42,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.05,
      roughness: 0.82,
    });

    const apparatusGroup = new THREE.Group();
    scene.add(apparatusGroup);

    // 1. Optical Laboratory Benchtop & Machined Optical Rail
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(11.5, 0.26, 6.2),
      new THREE.MeshStandardMaterial({
        map: benchWoodTex,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    benchTop.position.set(0.15, -0.13, 0);
    benchTop.receiveShadow = true;
    apparatusGroup.add(benchTop);

    // Soft contact shadow decal under the optical rail
    const shadowDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(8.2, 2.7),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.85,
      })
    );
    shadowDecal.rotation.x = -Math.PI / 2;
    shadowDecal.position.set(0.1, 0.004, 0);
    apparatusGroup.add(shadowDecal);

    // Anodized Aluminum Optical Rail Base
    const railBase = new THREE.Mesh(new THREE.BoxGeometry(6.95, 0.14, 1.38), darkAnodizedMat);
    railBase.position.set(0.05, 0.07, 0);
    railBase.castShadow = true;
    railBase.receiveShadow = true;
    apparatusGroup.add(railBase);

    // Machined top rail guide bars
    for (const zOff of [-0.34, 0.34]) {
      const guideRod = new THREE.Mesh(
        new THREE.CylinderGeometry(0.032, 0.032, 6.75, 16),
        steelMat
      );
      guideRod.rotation.z = Math.PI / 2;
      guideRod.position.set(0.05, 0.16, zOff);
      guideRod.castShadow = true;
      apparatusGroup.add(guideRod);
    }

    // Engraved Brass Specification Plaque on Front Face of Optical Rail
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(2.1, 0.42, 0.03),
      new THREE.MeshStandardMaterial({
        map: brassPlaqueTex,
        metalness: 0.65,
        roughness: 0.35,
      })
    );
    plaque.position.set(0.15, 0.22, 0.71);
    plaque.rotation.x = -0.32;
    plaque.castShadow = true;
    apparatusGroup.add(plaque);

    // 2. Three Support Pedestals & Tube Cradles
    const buildCradle = (xPos: number, tubeRadius: number, openTop: boolean) => {
      const cradle = new THREE.Group();
      cradle.position.set(xPos, 0.14, 0);

      // Base saddle block
      const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.14, 0.94), darkAnodizedMat);
      saddle.position.y = 0.07;
      saddle.castShadow = true;
      saddle.receiveShadow = true;
      cradle.add(saddle);

      // Vertical brass column
      const colHeight = AXIS_Y - 0.14 - tubeRadius * 0.85;
      const column = new THREE.Mesh(
        new THREE.CylinderGeometry(0.065, 0.08, Math.max(0.3, colHeight), 20),
        brassMat
      );
      column.position.y = 0.14 + colHeight * 0.5;
      column.castShadow = true;
      cradle.add(column);

      // Ring / U-cradle clamp with inner rubber cushion
      const arc = openTop ? Math.PI * 1.15 : Math.PI * 2;
      const startAngle = openTop ? Math.PI * 0.92 : 0;
      const clampGeo = new THREE.TorusGeometry(tubeRadius + 0.04, 0.032, 14, 42, arc);
      const clamp = new THREE.Mesh(clampGeo, darkAnodizedMat);
      clamp.position.y = AXIS_Y - 0.14;
      clamp.rotation.y = Math.PI / 2;
      if (openTop) {
        clamp.rotation.z = startAngle;
      }
      clamp.castShadow = true;
      cradle.add(clamp);

      const linerGeo = new THREE.TorusGeometry(tubeRadius + 0.012, 0.018, 10, 36, arc);
      const liner = new THREE.Mesh(linerGeo, rubberMat);
      liner.position.y = AXIS_Y - 0.14;
      liner.rotation.y = Math.PI / 2;
      if (openTop) {
        liner.rotation.z = startAngle;
      }
      cradle.add(liner);

      // Knurled thumbscrew on side
      const screw = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.16, 12), brassMat);
      screw.rotation.x = Math.PI / 2;
      screw.position.set(0, 0.09, 0.49);
      cradle.add(screw);

      return cradle;
    };

    apparatusGroup.add(buildCradle(-2.72, 0.47, false));
    apparatusGroup.add(buildCradle(-1.55, 0.47, false));
    apparatusGroup.add(buildCradle(2.28, 1.09, true));

    // 3. Internal Electron Gun Assembly (Cathode, Heater Filament, Wehnelt, Dual Anodes)
    const gunGroup = new THREE.Group();
    gunGroup.position.set(0, AXIS_Y, 0);
    apparatusGroup.add(gunGroup);

    // Rear glass stem pinch & external brass contact pins
    const stemTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.12, 0.16, 0.55, 20),
      ceramicMat
    );
    stemTube.rotation.z = Math.PI / 2;
    stemTube.position.set(-3.12, 0, 0);
    gunGroup.add(stemTube);

    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.2, 10), brassMat);
      pin.rotation.z = Math.PI / 2;
      pin.position.set(-3.45, Math.sin(a) * 0.13, Math.cos(a) * 0.13);
      gunGroup.add(pin);
    }

    // Helical incandescent heater coil behind cathode
    const helixPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 48; i += 1) {
      const t = i / 48;
      const angle = t * Math.PI * 8;
      helixPts.push(new THREE.Vector3(-3.04 + t * 0.16, Math.sin(angle) * 0.065, Math.cos(angle) * 0.065));
    }
    const filamentMat = new THREE.MeshStandardMaterial({
      color: 0xfdba74,
      emissive: 0xff6a00,
      emissiveIntensity: 2.2,
      roughness: 0.25,
      metalness: 0.4,
    });
    const filamentMesh = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helixPts), 64, 0.012, 8, false),
      filamentMat
    );
    gunGroup.add(filamentMesh);

    // Selectable Cathode Metal Cap + Wehnelt Shield
    const cathodeCapMat = new THREE.MeshStandardMaterial({
      color: getCathodeMetalColor(cathodeMaterial),
      metalness: 0.92,
      roughness: 0.22,
      emissive: 0x9a3412,
      emissiveIntensity: 0.35,
    });
    const cathodeCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.08, 28),
      cathodeCapMat
    );
    cathodeCap.rotation.z = Math.PI / 2;
    cathodeCap.position.set(CATHODE_X, 0, 0);
    gunGroup.add(cathodeCap);

    // Wehnelt focusing cup
    const wehnelt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.19, 0.22, 28, 1, true),
      darkAnodizedMat
    );
    wehnelt.rotation.z = Math.PI / 2;
    wehnelt.position.set(CATHODE_X + 0.06, 0, 0);
    gunGroup.add(wehnelt);

    // Dual Collimating Anode Discs with Center Apertures + Ceramic Support Rods
    const anodeGeo1 = buildSlottedDiscGeometry(0.36, 0.042, 0.045);
    anodeGeo1.rotateY(Math.PI / 2);
    const anode1 = new THREE.Mesh(anodeGeo1, steelMat);
    anode1.position.set(ANODE_1_X, 0, 0);
    gunGroup.add(anode1);

    const anodeGeo2 = buildSlottedDiscGeometry(0.36, 0.032, 0.045);
    anodeGeo2.rotateY(Math.PI / 2);
    const anode2 = new THREE.Mesh(anodeGeo2, steelMat);
    anode2.position.set(ANODE_2_X, 0, 0);
    gunGroup.add(anode2);

    // Four ceramic alignment spacer rods tying gun elements together
    for (let i = 0; i < 4; i += 1) {
      const a = (i * Math.PI) / 2 + Math.PI / 4;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 1.32, 10), ceramicMat);
      rod.rotation.z = Math.PI / 2;
      rod.position.set(-2.36, Math.sin(a) * 0.28, Math.cos(a) * 0.28);
      gunGroup.add(rod);
    }

    // 4. Parallel Electrostatic Deflection Plates + Ceramic Standoffs + External Terminals
    const platesGroup = new THREE.Group();
    platesGroup.position.set(0, AXIS_Y, 0);
    apparatusGroup.add(platesGroup);

    const plateLength = PLATE_END_X - PLATE_START_X; // 1.54 units
    const plateCenterX = (PLATE_START_X + PLATE_END_X) * 0.5;
    const plateThickness = 0.048;

    const topPlateMat = new THREE.MeshStandardMaterial({
      color: 0xc2410c,
      metalness: 0.78,
      roughness: 0.26,
      emissive: 0x000000,
    });
    const bottomPlateMat = new THREE.MeshStandardMaterial({
      color: 0x1d4ed8,
      metalness: 0.78,
      roughness: 0.26,
      emissive: 0x000000,
    });

    const topPlate = new THREE.Mesh(
      new THREE.BoxGeometry(plateLength, plateThickness, 0.58),
      topPlateMat
    );
    topPlate.position.set(plateCenterX, PLATE_HALF_GAP_Y + plateThickness * 0.5, 0);
    topPlate.castShadow = true;
    platesGroup.add(topPlate);

    const bottomPlate = new THREE.Mesh(
      new THREE.BoxGeometry(plateLength, plateThickness, 0.58),
      bottomPlateMat
    );
    bottomPlate.position.set(plateCenterX, -(PLATE_HALF_GAP_Y + plateThickness * 0.5), 0);
    bottomPlate.castShadow = true;
    platesGroup.add(bottomPlate);

    // Ceramic insulator feed-through standoffs from top/bottom plates to glass wall
    for (const sx of [plateCenterX - 0.45, plateCenterX + 0.45]) {
      const topPost = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.26, 12), ceramicMat);
      topPost.position.set(sx, PLATE_HALF_GAP_Y + 0.16, 0);
      platesGroup.add(topPost);

      const botPost = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.26, 12), ceramicMat);
      botPost.position.set(sx, -(PLATE_HALF_GAP_Y + 0.16), 0);
      platesGroup.add(botPost);
    }

    // External color-coded binding posts on the front of the bench rail for Plate Voltage
    const buildBindingPost = (xPos: number, zPos: number, capMat: THREE.Material) => {
      const post = new THREE.Group();
      post.position.set(xPos, 0.14, zPos);
      const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.08, 16), ceramicMat);
      collar.position.y = 0.04;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.1, 16), capMat);
      cap.position.y = 0.12;
      post.add(collar, cap);
      return post;
    };

    const redCapMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38, metalness: 0.15 });
    const blueCapMat = new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.38, metalness: 0.15 });
    const amberCapMat = new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.38, metalness: 0.2 });

    apparatusGroup.add(buildBindingPost(-1.05, 0.52, redCapMat));
    apparatusGroup.add(buildBindingPost(-0.78, 0.52, blueCapMat));
    apparatusGroup.add(buildBindingPost(0.32, 0.52, amberCapMat));
    apparatusGroup.add(buildBindingPost(0.58, 0.52, amberCapMat));

    // Curved insulated leads from plate binding posts to the deflection neck
    const leadRed = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-1.05, 0.28, 0.52),
          new THREE.Vector3(-1.08, 0.95, 0.65),
          new THREE.Vector3(-0.82, AXIS_Y + PLATE_HALF_GAP_Y + 0.26, 0.05),
        ]),
        24,
        0.015,
        8,
        false
      ),
      redCapMat
    );
    const leadBlue = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.78, 0.28, 0.52),
          new THREE.Vector3(-0.78, 0.68, 0.44),
          new THREE.Vector3(-0.72, AXIS_Y - PLATE_HALF_GAP_Y - 0.22, 0.04),
        ]),
        24,
        0.015,
        8,
        false
      ),
      blueCapMat
    );
    apparatusGroup.add(leadRed, leadBlue);

    // 5. Twin Helmholtz Magnetic Coils Flanking the Deflection Zone
    const helmholtzGroup = new THREE.Group();
    helmholtzGroup.position.set(plateCenterX, AXIS_Y, 0);
    apparatusGroup.add(helmholtzGroup);

    const coilRingMat = new THREE.MeshStandardMaterial({
      color: 0xb86234,
      metalness: 0.9,
      roughness: 0.22,
      emissive: 0x000000,
      emissiveIntensity: 0,
    });

    const coilRadius = 0.86;
    const coilOffsetZ = 0.88;

    for (const zSign of [-1, 1]) {
      const coilAssembly = new THREE.Group();
      coilAssembly.position.set(0, 0, zSign * coilOffsetZ);

      // Outer & inner brass bobbin flanges
      for (const dz of [-0.085, 0.085]) {
        const flange = new THREE.Mesh(
          new THREE.TorusGeometry(coilRadius, 0.028, 14, 48),
          brassMat
        );
        flange.position.z = dz;
        flange.castShadow = true;
        coilAssembly.add(flange);
      }

      // Layered enameled copper windings (3 concentric toroidal wraps for tactile wire depth)
      for (const dz of [-0.045, 0, 0.045]) {
        const wrap = new THREE.Mesh(
          new THREE.TorusGeometry(coilRadius - 0.01, 0.038, 16, 48),
          coilRingMat
        );
        wrap.position.z = dz;
        wrap.castShadow = true;
        coilAssembly.add(wrap);
      }

      // Vertical brass support stem connecting coil down to the transverse yoke
      const stem = new THREE.Mesh(
        new THREE.CylinderGeometry(0.045, 0.055, AXIS_Y - coilRadius - 0.14, 14),
        brassMat
      );
      stem.position.set(0, -(coilRadius + (AXIS_Y - coilRadius - 0.14) * 0.5), 0);
      stem.castShadow = true;
      coilAssembly.add(stem);

      helmholtzGroup.add(coilAssembly);
    }

    // Transverse base yoke bridging the two Helmholtz coils onto the optical rail
    const yoke = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 2.02), darkAnodizedMat);
    yoke.position.set(0, -(AXIS_Y - 0.21), 0);
    yoke.castShadow = true;
    yoke.receiveShadow = true;
    helmholtzGroup.add(yoke);

    // 6. Fluorescent ZnS Screen Dome & Millimeter Reticle inside Front Bell
    const screenDisc = new THREE.Mesh(
      new THREE.CircleGeometry(1.02, 56),
      new THREE.MeshBasicMaterial({
        map: reticleTex,
        transparent: true,
        opacity: 0.94,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    screenDisc.position.set(SCREEN_BASE_X, AXIS_Y, 0);
    screenDisc.rotation.y = -Math.PI / 2;
    screenDisc.renderOrder = 4;
    apparatusGroup.add(screenDisc);

    // Phosphor Impact Spot (Bright core + soft radial glow halo)
    const impactSpotGroup = new THREE.Group();
    impactSpotGroup.position.set(SCREEN_BASE_X - 0.015, AXIS_Y, 0);
    impactSpotGroup.rotation.y = -Math.PI / 2;
    impactSpotGroup.renderOrder = 6;
    apparatusGroup.add(impactSpotGroup);

    const impactHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.42, 0.42),
      new THREE.MeshBasicMaterial({
        map: spotGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    const impactCore = new THREE.Mesh(
      new THREE.CircleGeometry(0.036, 20),
      new THREE.MeshBasicMaterial({
        color: 0xecfdf5,
        side: THREE.DoubleSide,
        depthWrite: false,
      })
    );
    impactCore.position.z = 0.002;
    impactSpotGroup.add(impactHalo, impactCore);

    // 7. Cathode Ray Beam (Core + Outer Plasma Halo) & Flowing Electron Pulses
    const beamGroup = new THREE.Group();
    apparatusGroup.add(beamGroup);

    const beamCoreMat = new THREE.MeshBasicMaterial({
      color: 0xa7f3d0,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
    });
    const beamHaloMat = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    let beamCoreMesh: THREE.Mesh | null = null;
    let beamHaloMesh: THREE.Mesh | null = null;
    let currentCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(CATHODE_X + 0.06, AXIS_Y, 0),
      new THREE.Vector3(SCREEN_BASE_X, AXIS_Y, 0),
    ]);

    const PULSE_COUNT = 26;
    const pulseGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const pulseMat = new THREE.MeshBasicMaterial({
      color: 0xecfdf5,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const pulseInstanced = new THREE.InstancedMesh(pulseGeo, pulseMat, PULSE_COUNT);
    pulseInstanced.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    pulseInstanced.renderOrder = 6;
    apparatusGroup.add(pulseInstanced);

    // 8. Toggleable 3D E & B Field Vector Overlays
    const fieldGroup = new THREE.Group();
    fieldGroup.position.set(0, AXIS_Y, 0);
    apparatusGroup.add(fieldGroup);

    // 9. Evacuated Glass Cathode Ray Tube Envelope (Rendered last for clean internal transparency)
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      roughness: 0.05,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.48,
      reflectivity: 0.95,
      envMapIntensity: 1.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.2 : 0.22,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const glassEnvelope = new THREE.Mesh(buildGlassEnvelopeGeometry(), glassMat);
    glassEnvelope.position.set(0, AXIS_Y, 0);
    glassEnvelope.renderOrder = 10;
    apparatusGroup.add(glassEnvelope);

    // Subtle specular glass rim ring around the phosphor face bezel
    const bellRim = new THREE.Mesh(
      new THREE.TorusGeometry(1.06, 0.018, 12, 64),
      new THREE.MeshStandardMaterial({
        color: 0x93c5fd,
        transparent: true,
        opacity: 0.32,
        roughness: 0.1,
        metalness: 0.2,
        depthWrite: false,
      })
    );
    bellRim.rotation.y = Math.PI / 2;
    bellRim.position.set(2.96, AXIS_Y, 0);
    bellRim.renderOrder = 11;
    apparatusGroup.add(bellRim);

    const syncSimulation = () => {
      const {
        acceleratingVoltage: vacc,
        plateVoltage: vp,
        magneticFieldMt: bMt,
        cathodeMaterial: cMat,
        showFieldVectors: showVec,
        physics: phys,
      } = propsRef.current;

      // Update cathode cap metal & filament glow intensity
      cathodeCapMat.color.setHex(getCathodeMetalColor(cMat));
      const vaccNorm = THREE.MathUtils.clamp((vacc - 500) / 2500, 0, 1);
      filamentMat.emissiveIntensity = 1.4 + vaccNorm * 2.1;
      filamentLight.intensity = 0.8 + vaccNorm * 1.4;

      // Update plate colors & subtle glow based on polarity
      if (vp > 0) {
        topPlateMat.color.setHex(0xdc2626);
        topPlateMat.emissive.setHex(0x7f1d1d);
        topPlateMat.emissiveIntensity = 0.18 + Math.min(0.35, Math.abs(vp) / 350);
        bottomPlateMat.color.setHex(0x2563eb);
        bottomPlateMat.emissive.setHex(0x1e3a8a);
        bottomPlateMat.emissiveIntensity = 0.18 + Math.min(0.35, Math.abs(vp) / 350);
      } else if (vp < 0) {
        topPlateMat.color.setHex(0x2563eb);
        topPlateMat.emissive.setHex(0x1e3a8a);
        topPlateMat.emissiveIntensity = 0.18 + Math.min(0.35, Math.abs(vp) / 350);
        bottomPlateMat.color.setHex(0xdc2626);
        bottomPlateMat.emissive.setHex(0x7f1d1d);
        bottomPlateMat.emissiveIntensity = 0.18 + Math.min(0.35, Math.abs(vp) / 350);
      } else {
        topPlateMat.color.setHex(0x64748b);
        topPlateMat.emissiveIntensity = 0;
        bottomPlateMat.color.setHex(0x64748b);
        bottomPlateMat.emissiveIntensity = 0;
      }

      // Subtle energized sheen on Helmholtz coils when B is nonzero
      const bNorm = Math.min(1, Math.abs(bMt) / 2.5);
      coilRingMat.emissive.setHex(bMt >= 0 ? 0x1d4ed8 : 0x0284c7);
      coilRingMat.emissiveIntensity = bNorm * 0.16;

      // Build exact 3D trajectory points
      const trajPts: THREE.Vector3[] = [
        new THREE.Vector3(CATHODE_X + 0.06, AXIS_Y, 0),
        new THREE.Vector3(ANODE_1_X, AXIS_Y, 0),
        new THREE.Vector3(ANODE_2_X, AXIS_Y, 0),
        new THREE.Vector3(PLATE_START_X, AXIS_Y, 0),
      ];

      let interceptedOnPlate = false;
      let hitX = SCREEN_BASE_X;
      let hitY = AXIS_Y + phys.yScreenMm * MM_TO_WORLD_Y;

      const steps = 16;
      for (let i = 1; i <= steps; i += 1) {
        const frac = i / steps;
        const x = PLATE_START_X + frac * (PLATE_END_X - PLATE_START_X);
        const yMm = phys.yExitMm * frac * frac;
        const yWorld = AXIS_Y + yMm * MM_TO_WORLD_Y;

        if (Math.abs(yMm) >= 23.4) {
          const clampedY = AXIS_Y + Math.sign(yMm) * PLATE_HALF_GAP_Y;
          trajPts.push(new THREE.Vector3(x, clampedY, 0));
          interceptedOnPlate = true;
          hitX = x;
          hitY = clampedY;
          break;
        }
        trajPts.push(new THREE.Vector3(x, yWorld, 0));
      }

      if (!interceptedOnPlate) {
        const lastPt = trajPts[trajPts.length - 1];
        const maxScreenWorldY = 46 * MM_TO_WORLD_Y;
        const rawDeltaY = phys.yScreenMm * MM_TO_WORLD_Y;
        if (Math.abs(rawDeltaY) > maxScreenWorldY) {
          const clampedDelta = Math.sign(rawDeltaY) * maxScreenWorldY;
          const tHit = (AXIS_Y + clampedDelta - lastPt.y) / (AXIS_Y + rawDeltaY - lastPt.y);
          hitX = lastPt.x + tHit * (SCREEN_BASE_X - lastPt.x);
          hitY = AXIS_Y + clampedDelta;
        } else {
          hitX = SCREEN_BASE_X;
          hitY = AXIS_Y + rawDeltaY;
        }
        trajPts.push(new THREE.Vector3(hitX, hitY, 0));
      }

      currentCurve = new THREE.CatmullRomCurve3(trajPts);

      if (beamCoreMesh) {
        beamGroup.remove(beamCoreMesh);
        beamCoreMesh.geometry.dispose();
      }
      if (beamHaloMesh) {
        beamGroup.remove(beamHaloMesh);
        beamHaloMesh.geometry.dispose();
      }

      const coreGeo = new THREE.TubeGeometry(currentCurve, 64, 0.017, 10, false);
      const haloGeo = new THREE.TubeGeometry(currentCurve, 64, 0.052, 12, false);
      beamCoreMesh = new THREE.Mesh(coreGeo, beamCoreMat);
      beamHaloMesh = new THREE.Mesh(haloGeo, beamHaloMat);
      beamCoreMesh.renderOrder = 6;
      beamHaloMesh.renderOrder = 5;
      beamGroup.add(beamCoreMesh, beamHaloMesh);

      // Update phosphor impact spot & green bounce light
      impactSpotGroup.position.set(hitX - 0.015, hitY, 0);
      impactLight.position.set(hitX - 0.12, hitY, 0);
      if (interceptedOnPlate) {
        impactSpotGroup.rotation.y = 0;
        impactSpotGroup.rotation.x = phys.yExitMm > 0 ? Math.PI / 2 : -Math.PI / 2;
        impactHalo.scale.setScalar(0.55);
        impactLight.intensity = 0.55;
      } else {
        impactSpotGroup.rotation.set(0, -Math.PI / 2, 0);
        impactHalo.scale.setScalar(1.0 + vaccNorm * 0.25);
        impactLight.intensity = 1.45 + vaccNorm * 0.7;
      }

      // Rebuild 3D E and B field vector arrows cleanly
      while (fieldGroup.children.length > 0) {
        const child = fieldGroup.children[0];
        fieldGroup.remove(child);
        disposeObjectTree(child);
      }

      if (showVec) {
        if (Math.abs(vp) > 0) {
          const eDir = new THREE.Vector3(0, vp > 0 ? -1 : 1, 0);
          const arrowLen = 0.42 + Math.min(0.28, (Math.abs(vp) / 140) * 0.28);
          for (const fx of [plateCenterX - 0.48, plateCenterX, plateCenterX + 0.48]) {
            for (const fz of [-0.18, 0.18]) {
              const origin = new THREE.Vector3(fx, -eDir.y * (arrowLen * 0.5), fz);
              fieldGroup.add(buildArrowMesh(origin, eDir, arrowLen, 0xf87171, 0.011, 0.03));
            }
          }
        }

        if (Math.abs(bMt) > 0.02) {
          const bDir = new THREE.Vector3(0, 0, bMt > 0 ? 1 : -1);
          const arrowLen = 0.65 + Math.min(0.55, (Math.abs(bMt) / 2.5) * 0.55);
          for (const fx of [plateCenterX - 0.36, plateCenterX + 0.36]) {
            for (const fy of [-0.16, 0.16]) {
              const origin = new THREE.Vector3(fx, fy, -bDir.z * (arrowLen * 0.5));
              fieldGroup.add(buildArrowMesh(origin, bDir, arrowLen, 0x60a5fa, 0.012, 0.032));
            }
          }
        }
      }
    };

    syncSimulation();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let transitionActive = false;
    let camTargetPos = CAMERA_PRESETS.bench.position.clone();
    let camTargetLook = CAMERA_PRESETS.bench.target.clone();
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

        // Smooth camera preset transition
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

        // Advance flowing electron wave-packets along exact trajectory
        if (!prefersReducedMotion) {
          const speedScale = 0.55 + (propsRef.current.acceleratingVoltage / 3000) * 0.85;
          streamPhase = (streamPhase + delta * speedScale) % 1;
        }
        for (let i = 0; i < PULSE_COUNT; i += 1) {
          const u = (streamPhase + i / PULSE_COUNT) % 1;
          currentCurve.getPoint(u, _scratchPos);
          const s = 0.75 + Math.sin(u * Math.PI) * 0.35;
          _scratchScale.set(s, s, s);
          _scratchQuat.identity();
          _scratchMat.compose(_scratchPos, _scratchQuat, _scratchScale);
          pulseInstanced.setMatrixAt(i, _scratchMat);
        }
        pulseInstanced.instanceMatrix.needsUpdate = true;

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

    sceneApiRef.current = {
      syncSimulation,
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
      syncSimulation();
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
      benchWoodTex.dispose();
      brassPlaqueTex.dispose();
      reticleTex.dispose();
      spotGlowTex.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      sceneApiRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneApiRef.current?.syncSimulation();
  }, [acceleratingVoltage, plateVoltage, magneticFieldMt, cathodeMaterial, showFieldVectors, physics]);

  useEffect(() => {
    sceneApiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    sceneApiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="mt-4 overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950">
      <div
        ref={mountRef}
        className="relative h-[370px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
        aria-label="Interactive 3D cathode ray tube bench apparatus"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Screen deflection: {physics.hitPlate ? 'Plate Hit' : `${physics.yScreenMm.toFixed(2)} mm`}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar (Opaque Slate Bar, No Overlays/Blur Over Canvas) */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="cathode-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="cathode-cam-preset"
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
