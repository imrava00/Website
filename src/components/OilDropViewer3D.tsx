import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface OilDropViewer3DProps {
  dropletId: number;
  radiusUm: number;
  quantumN: number;
  plateVoltage: number;
  fieldEnabled: boolean;
  dropYMm: number;
  weightN: number;
  electricForceN: number;
  isBalanced: boolean;
}

type CameraPresetId = 'apparatus' | 'reticle' | 'plates';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  apparatus: {
    id: 'apparatus',
    label: 'Apparatus',
    position: new THREE.Vector3(2.85, 2.55, 4.45),
    target: new THREE.Vector3(0, 1.4, 0),
  },
  reticle: {
    id: 'reticle',
    label: 'Reticle View',
    position: new THREE.Vector3(0, 1.38, 2.85),
    target: new THREE.Vector3(0, 1.38, 0),
  },
  plates: {
    id: 'plates',
    label: 'Plate Gap',
    position: new THREE.Vector3(2.35, 1.42, 2.25),
    target: new THREE.Vector3(0, 1.38, 0),
  },
};

const BOTTOM_PLATE_Y = 0.62;
const TOP_PLATE_Y = 2.14; // 1.52 units gap representing 16.0 mm (1.60 cm)
const CHAMBER_CENTER_Y = (BOTTOM_PLATE_Y + TOP_PLATE_Y) * 0.5;

const UP_VEC = new THREE.Vector3(0, 1, 0);
const _scratchQuat = new THREE.Quaternion();

function mapMmToWorldY(mm: number): number {
  const clamped = Math.max(0, Math.min(16, mm));
  return TOP_PLATE_Y - (clamped / 16) * (TOP_PLATE_Y - BOTTOM_PLATE_Y);
}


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
    ctx.fillText('ROBERT A. MILLIKAN (1909)', 384, 78);
    ctx.font = '600 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('OIL DROP CONDENSER · d = 1.60 cm · STOKES LAW', 384, 122);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function createReticleTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 512, 512);

    // Subtle circular optical vignette
    const grad = ctx.createRadialGradient(256, 256, 80, 256, 256, 248);
    grad.addColorStop(0, 'rgba(15, 23, 42, 0.14)');
    grad.addColorStop(0.85, 'rgba(15, 23, 42, 0.28)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(256, 256, 248, 0, Math.PI * 2);
    ctx.fill();

    // Outer optical reticle ring
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(256, 256, 236, 0, Math.PI * 2);
    ctx.stroke();

    // Center vertical line & horizontal reference ticks (representing 2 mm steps)
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.48)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(256, 36);
    ctx.lineTo(256, 476);
    ctx.stroke();

    ctx.font = 'bold 16px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
    ctx.textBaseline = 'middle';

    for (let i = -3; i <= 3; i += 1) {
      const y = 256 + i * 56;
      const halfW = i === 0 ? 150 : 48;
      ctx.strokeStyle = i === 0 ? 'rgba(226, 232, 240, 0.55)' : 'rgba(148, 163, 184, 0.42)';
      ctx.beginPath();
      ctx.moveTo(256 - halfW, y);
      ctx.lineTo(256 + halfW, y);
      ctx.stroke();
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
    grad.addColorStop(0.42, outerRgba);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildForceArrow(dir: THREE.Vector3, colorHex: number): THREE.Group {
  const g = new THREE.Group();
  _scratchQuat.setFromUnitVectors(UP_VEC, dir.clone().normalize());
  g.quaternion.copy(_scratchQuat);

  const mat = new THREE.MeshStandardMaterial({
    color: colorHex,
    emissive: colorHex,
    emissiveIntensity: 0.4,
    roughness: 0.28,
    metalness: 0.12,
  });

  // Normalized 1.0 unit total arrow along local +Y so scale.y maps directly to length
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.78, 12), mat);
  shaft.position.y = 0.39;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.22, 14), mat);
  cone.position.y = 0.89;
  g.add(shaft, cone);
  return g;
}

export function OilDropViewer3D({
  dropletId,
  radiusUm,
  quantumN,
  plateVoltage,
  fieldEnabled,
  dropYMm,
  weightN,
  electricForceN,
  isBalanced,
}: OilDropViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('apparatus');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    dropletId,
    radiusUm,
    quantumN,
    plateVoltage,
    fieldEnabled,
    dropYMm,
    weightN,
    electricForceN,
    isBalanced,
    autoRotate,
  });
  propsRef.current = {
    dropletId,
    radiusUm,
    quantumN,
    plateVoltage,
    fieldEnabled,
    dropYMm,
    weightN,
    electricForceN,
    isBalanced,
    autoRotate,
  };

  const sceneApiRef = useRef<{
    syncState: () => void;
    triggerIonizeFlash: () => void;
    triggerSprayMist: () => void;
    goToPreset: (presetId: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1220,
      fogNear: 11,
      fogFar: 24,
      far: 50,
      minWidth: 300,
      minHeight: 320,
      minDistance: 1.9,
      maxDistance: 9.5,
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
    camera.position.copy(CAMERA_PRESETS.apparatus.position);
    controls.target.copy(CAMERA_PRESETS.apparatus.target);

    // Studio Lighting
    const hemi = new THREE.HemisphereLight(0xcbd5e1, 0x1e293b, 0.78);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff1e0, 2.05);
    keyLight.position.set(4.2, 6.8, 4.8);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 18;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0004;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.95);
    rimLight.position.set(-4.5, 3.8, -4.0);
    scene.add(rimLight);

    // Warm arc-lamp light illuminating the oil droplet inside the condenser gap
    const arcSpotLight = new THREE.PointLight(0xfbbf24, 1.35, 3.2, 2);
    arcSpotLight.position.set(-1.35, CHAMBER_CENTER_Y, 0.25);
    scene.add(arcSpotLight);

    // Textures
    const benchTex = createBenchTexture(maxAniso);
    const plaqueTex = createBrassPlaqueTexture(maxAniso);
    const reticleTex = createReticleTexture(maxAniso);
    const goldGlowTex = createGlowSpriteTexture('rgba(254, 249, 195, 1)', 'rgba(251, 191, 36, 0.55)');
    const contactShadowTex = createContactShadowTexture();

    // Shared Materials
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
    const ceramicMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.05,
      roughness: 0.42,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.04,
      roughness: 0.85,
    });

    const apparatusGroup = new THREE.Group();
    scene.add(apparatusGroup);

    // 1. Optical Benchtop & Contact Shadow
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(9.5, 0.26, 6.4),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    benchTop.position.set(0, -0.13, 0);
    benchTop.receiveShadow = true;
    apparatusGroup.add(benchTop);

    const shadowDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 5.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.84,
      })
    );
    shadowDecal.rotation.x = -Math.PI / 2;
    shadowDecal.position.set(0, 0.004, 0);
    apparatusGroup.add(shadowDecal);

    // Brass Nameplate
    const plaque = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 0.38, 0.03),
      new THREE.MeshStandardMaterial({
        map: plaqueTex,
        metalness: 0.65,
        roughness: 0.35,
      })
    );
    plaque.position.set(0, 0.19, 2.02);
    plaque.rotation.x = -0.36;
    plaque.castShadow = true;
    apparatusGroup.add(plaque);

    // 2. Condenser Chamber Base Pedestal & Leveling Feet
    const baseDisc = new THREE.Mesh(
      new THREE.CylinderGeometry(1.62, 1.72, 0.18, 56),
      darkAnodizedMat
    );
    baseDisc.position.set(0, 0.14, 0);
    baseDisc.castShadow = true;
    baseDisc.receiveShadow = true;
    apparatusGroup.add(baseDisc);

    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI * 2) / 3 + Math.PI / 6;
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.08, 16), brassMat);
      foot.position.set(Math.cos(a) * 1.48, 0.04, Math.sin(a) * 1.48);
      foot.castShadow = true;
      apparatusGroup.add(foot);
    }

    // 3. Parallel Capacitor Plates (Lower Ground 0V Plate & Upper +V Plate)
    const lowerPlateMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      metalness: 0.84,
      roughness: 0.28,
    });
    const lowerPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.18, 0.1, 56),
      lowerPlateMat
    );
    lowerPlate.position.set(0, BOTTOM_PLATE_Y - 0.05, 0);
    lowerPlate.castShadow = true;
    lowerPlate.receiveShadow = true;
    apparatusGroup.add(lowerPlate);

    // Central brass support stem under lower plate
    const lowerStem = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.36, 24), brassMat);
    lowerStem.position.set(0, 0.4, 0);
    apparatusGroup.add(lowerStem);

    const upperPlateMat = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      metalness: 0.76,
      roughness: 0.26,
      emissive: 0x7f1d1d,
      emissiveIntensity: 0,
    });
    const upperPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(1.18, 1.18, 0.1, 56),
      upperPlateMat
    );
    upperPlate.position.set(0, TOP_PLATE_Y + 0.05, 0);
    upperPlate.castShadow = true;
    apparatusGroup.add(upperPlate);

    // Tiny central pinhole rim in top plate where droplets drift in
    const pinholeRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.055, 0.015, 10, 24),
      brassMat
    );
    pinholeRing.rotation.x = Math.PI / 2;
    pinholeRing.position.set(0, TOP_PLATE_Y, 0);
    apparatusGroup.add(pinholeRing);

    // Three White Ceramic Insulator Pillars separating the two plates (120 deg apart)
    const gapHeight = TOP_PLATE_Y - BOTTOM_PLATE_Y;
    for (let i = 0; i < 3; i += 1) {
      const a = (i * Math.PI * 2) / 3 + Math.PI / 2;
      const pillar = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, gapHeight, 16),
        ceramicMat
      );
      pillar.position.set(Math.cos(a) * 1.02, CHAMBER_CENTER_Y, Math.sin(a) * 1.02);
      pillar.castShadow = true;
      apparatusGroup.add(pillar);
    }

    // 4. HV Binding Posts & Insulated Feed Leads
    const redCapMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.38 });
    const blackCapMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45 });

    const buildPost = (x: number, z: number, capMat: THREE.Material) => {
      const post = new THREE.Group();
      post.position.set(x, 0.02, z);
      const col = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.1, 16), ceramicMat);
      col.position.y = 0.05;
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.1, 16), capMat);
      cap.position.y = 0.14;
      post.add(col, cap);
      return post;
    };
    apparatusGroup.add(buildPost(1.55, 1.05, redCapMat));
    apparatusGroup.add(buildPost(1.78, 0.72, blackCapMat));

    const hvLead = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(1.55, 0.16, 1.05),
          new THREE.Vector3(1.62, 1.35, 1.15),
          new THREE.Vector3(1.16, TOP_PLATE_Y + 0.06, 0.24),
        ]),
        24,
        0.015,
        8,
        false
      ),
      redCapMat
    );
    apparatusGroup.add(hvLead);

    // 5. Optical Peripherals: Arc Lamp (-X), X-Ray Ionizer (-Z/-X), Microscope (+Z/+X), Top Atomizer
    // Left Arc Lamp Condenser Barrel
    const lampBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.17, 0.85, 24),
      darkAnodizedMat
    );
    lampBarrel.rotation.z = Math.PI / 2;
    lampBarrel.position.set(-1.72, CHAMBER_CENTER_Y, 0);
    lampBarrel.castShadow = true;
    apparatusGroup.add(lampBarrel);

    const lampStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.08, CHAMBER_CENTER_Y - 0.12, 16),
      brassMat
    );
    lampStand.position.set(-1.95, CHAMBER_CENTER_Y * 0.5, 0);
    lampStand.castShadow = true;
    apparatusGroup.add(lampStand);

    const lampLens = new THREE.Mesh(
      new THREE.SphereGeometry(0.11, 20, 16),
      new THREE.MeshBasicMaterial({ color: 0xfde047 })
    );
    lampLens.scale.set(0.35, 1, 1);
    lampLens.position.set(-1.3, CHAMBER_CENTER_Y, 0);
    apparatusGroup.add(lampLens);

    // Subtle golden illumination light-cone crossing center droplet
    const lightCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.38, 1.7, 24, 1, true),
      new THREE.MeshBasicMaterial({
        color: 0xfde047,
        transparent: true,
        opacity: 0.07,
        side: THREE.DoubleSide,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      })
    );
    lightCone.rotation.z = Math.PI / 2;
    lightCone.position.set(-0.45, CHAMBER_CENTER_Y, 0);
    apparatusGroup.add(lightCone);

    // Rear-Right X-Ray Ionizer Tube + Transient Ionization Pulse Beam
    const xrayBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.13, 0.85, 20),
      brassMat
    );
    xrayBarrel.rotation.z = Math.PI / 2;
    xrayBarrel.rotation.y = -Math.PI / 4;
    xrayBarrel.position.set(1.25, CHAMBER_CENTER_Y, -1.25);
    xrayBarrel.castShadow = true;
    apparatusGroup.add(xrayBarrel);

    const xrayStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.075, CHAMBER_CENTER_Y - 0.12, 16),
      darkAnodizedMat
    );
    xrayStand.position.set(1.42, CHAMBER_CENTER_Y * 0.5, -1.42);
    apparatusGroup.add(xrayStand);

    const xrayBeamMat = new THREE.MeshBasicMaterial({
      color: 0xa78bfa,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const xrayBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.12, 1.75, 16),
      xrayBeamMat
    );
    xrayBeam.rotation.z = Math.PI / 2;
    xrayBeam.rotation.y = -Math.PI / 4;
    xrayBeam.position.set(0.6, CHAMBER_CENTER_Y, -0.6);
    apparatusGroup.add(xrayBeam);

    // Front Viewing Microscope Barrel (angled gently toward +Z so reticle view looks straight through)
    const scopeGroup = new THREE.Group();
    scopeGroup.position.set(0, CHAMBER_CENTER_Y, 1.62);
    apparatusGroup.add(scopeGroup);

    const scopeBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.13, 0.11, 0.65, 24),
      darkAnodizedMat
    );
    scopeBarrel.rotation.x = Math.PI / 2;
    scopeBarrel.castShadow = true;
    scopeGroup.add(scopeBarrel);

    const scopeBrassRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.08, 24),
      brassMat
    );
    scopeBrassRing.rotation.x = Math.PI / 2;
    scopeBrassRing.position.z = 0.22;
    scopeGroup.add(scopeBrassRing);

    const scopeStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.07, CHAMBER_CENTER_Y - 0.12, 16),
      brassMat
    );
    scopeStand.position.set(0, -CHAMBER_CENTER_Y * 0.5, 0.1);
    scopeGroup.add(scopeStand);

    // Top Atomizer Spray Chamber + Brass Nozzle + Rubber Squeeze Bulb
    const sprayChamber = new THREE.Mesh(
      new THREE.CylinderGeometry(0.88, 0.92, 0.55, 48, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: 0xdbeafe,
        roughness: 0.06,
        transparent: true,
        opacity: 0.2,
        depthWrite: false,
        side: THREE.FrontSide,
      })
    );
    sprayChamber.position.set(0, TOP_PLATE_Y + 0.37, 0);
    sprayChamber.renderOrder = 10;
    apparatusGroup.add(sprayChamber);

    const sprayCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.92, 0.92, 0.08, 48),
      brassMat
    );
    sprayCap.position.set(0, TOP_PLATE_Y + 0.66, 0);
    sprayCap.castShadow = true;
    apparatusGroup.add(sprayCap);

    const atomizerNozzle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.04, 0.07, 0.52, 16),
      brassMat
    );
    atomizerNozzle.rotation.z = Math.PI / 2;
    atomizerNozzle.position.set(-0.92, TOP_PLATE_Y + 0.42, 0);
    apparatusGroup.add(atomizerNozzle);

    const atomizerBulb = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 20), rubberMat);
    atomizerBulb.scale.set(1.35, 0.92, 0.92);
    atomizerBulb.position.set(-1.38, TOP_PLATE_Y + 0.42, 0);
    atomizerBulb.castShadow = true;
    apparatusGroup.add(atomizerBulb);

    // Brief atomizer spray mist particles inside top chamber
    const MIST_COUNT = 22;
    const mistInstanced = new THREE.InstancedMesh(
      new THREE.SphereGeometry(0.018, 8, 8),
      new THREE.MeshBasicMaterial({
        color: 0xfde68a,
        transparent: true,
        opacity: 0.75,
        depthWrite: false,
      }),
      MIST_COUNT
    );
    mistInstanced.visible = false;
    apparatusGroup.add(mistInstanced);

    // 6. Outer Glass Draft Shield Cylinder around Capacitor Gap
    const outerGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      roughness: 0.05,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.48,
      reflectivity: 0.95,
      envMapIntensity: 1.8,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const outerGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(1.28, 1.28, gapHeight + 0.14, 56, 1, true),
      outerGlassMat
    );
    outerGlass.position.set(0, CHAMBER_CENTER_Y, 0);
    outerGlass.renderOrder = 10;
    apparatusGroup.add(outerGlass);

    // 7. Optical Micrometer Reticle Disc inside Chamber Plane (Z = -0.05)
    const reticlePlane = new THREE.Mesh(
      new THREE.CircleGeometry(0.86, 48),
      new THREE.MeshBasicMaterial({
        map: reticleTex,
        transparent: true,
        opacity: 0.88,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    reticlePlane.position.set(0, CHAMBER_CENTER_Y, -0.06);
    reticlePlane.renderOrder = 4;
    apparatusGroup.add(reticlePlane);

    // 8. Illuminated Charged Oil Droplet & Live 3D Force Vectors (mg downward, qE upward)
    const dropletGroup = new THREE.Group();
    dropletGroup.position.set(0, mapMmToWorldY(dropYMm), 0);
    apparatusGroup.add(dropletGroup);

    const dropletMat = new THREE.MeshPhysicalMaterial({
      color: 0xfde047,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.75,
      roughness: 0.12,
      metalness: 0.08,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const dropletSphere = new THREE.Mesh(new THREE.SphereGeometry(0.058, 24, 24), dropletMat);
    dropletGroup.add(dropletSphere);

    const dropletHalo = new THREE.Mesh(
      new THREE.PlaneGeometry(0.32, 0.32),
      new THREE.MeshBasicMaterial({
        map: goldGlowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    dropletHalo.renderOrder = 6;
    dropletGroup.add(dropletHalo);

    const balanceRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.008, 10, 32),
      new THREE.MeshBasicMaterial({
        color: 0x34d399,
        transparent: true,
        opacity: 0.9,
      })
    );
    balanceRing.visible = false;
    dropletGroup.add(balanceRing);

    const mgArrow = buildForceArrow(new THREE.Vector3(0, -1, 0), 0xf87171);
    mgArrow.scale.set(1, 0.34, 1);
    dropletGroup.add(mgArrow);

    const qeArrow = buildForceArrow(new THREE.Vector3(0, 1, 0), 0x38bdf8);
    qeArrow.scale.set(1, 0.34, 1);
    dropletGroup.add(qeArrow);

    const syncState = () => {
      const {
        radiusUm: rUm,
        plateVoltage: vp,
        fieldEnabled: fOn,
        weightN: wN,
        electricForceN: eN,
        isBalanced: bal,
      } = propsRef.current;

      // Plate highlight
      if (fOn && vp > 0) {
        upperPlateMat.color.setHex(0xdc2626);
        upperPlateMat.emissiveIntensity = 0.15 + Math.min(0.4, vp / 2500);
      } else {
        upperPlateMat.color.setHex(0x64748b);
        upperPlateMat.emissiveIntensity = 0;
      }

      // Droplet radius scale (0.78..1.32 um -> 0.82..1.32x)
      const rScale = 0.8 + ((rUm - 0.75) / 0.6) * 0.5;
      dropletSphere.scale.setScalar(rScale);
      balanceRing.visible = bal;

      // Force vector lengths
      if (fOn && vp > 0) {
        qeArrow.visible = true;
        const ratio = Math.min(2.1, Math.max(0.08, eN / Math.max(1e-20, wN)));
        qeArrow.scale.set(1, 0.34 * ratio, 1);
      } else {
        qeArrow.visible = false;
      }
    };

    syncState();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let transitionActive = false;
    let camTargetPos = CAMERA_PRESETS.apparatus.position.clone();
    let camTargetLook = CAMERA_PRESETS.apparatus.target.clone();
    let lastTime = performance.now();
    let ionizeTimer = 0;
    let sprayTimer = 0;
    let smoothDropY = mapMmToWorldY(dropYMm);

    const mistOffsets = Array.from({ length: MIST_COUNT }, (_, i) => ({
      vx: 0.4 + ((i * 19) % 10) * 0.09,
      vy: (((i * 23) % 10) - 5) * 0.04,
      vz: (((i * 31) % 10) - 5) * 0.05,
    }));
    const _mistMat = new THREE.Matrix4();
    const _mistPos = new THREE.Vector3();
    const _mistScale = new THREE.Vector3();
    const _mistQuat = new THREE.Quaternion();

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

        // Smoothly track target droplet position (handle wrap-around jumps instantaneously)
        const targetY = mapMmToWorldY(propsRef.current.dropYMm);
        if (Math.abs(targetY - smoothDropY) > 0.6) {
          smoothDropY = targetY;
        } else {
          smoothDropY = THREE.MathUtils.damp(smoothDropY, targetY, 18, delta);
        }
        dropletGroup.position.y = smoothDropY;
        dropletHalo.lookAt(camera.position);

        // X-Ray ionization flash decay
        if (ionizeTimer > 0) {
          ionizeTimer = Math.max(0, ionizeTimer - delta);
          xrayBeamMat.opacity = (ionizeTimer / 0.45) * 0.55;
        } else {
          xrayBeamMat.opacity = 0;
        }

        // Atomizer squeeze bulb + mist pulse decay
        if (sprayTimer > 0) {
          sprayTimer = Math.max(0, sprayTimer - delta);
          const p = 1 - sprayTimer / 0.65;
          atomizerBulb.scale.set(1.35, 0.92 - Math.sin(p * Math.PI) * 0.25, 0.92);
          mistInstanced.visible = true;
          for (let i = 0; i < MIST_COUNT; i += 1) {
            const off = mistOffsets[i];
            _mistPos.set(
              -0.65 + p * off.vx * 1.1,
              TOP_PLATE_Y + 0.42 + p * off.vy - p * p * 0.22,
              p * off.vz
            );
            const s = (1 - p) * 1.1;
            _mistScale.set(s, s, s);
            _mistQuat.identity();
            _mistMat.compose(_mistPos, _mistQuat, _mistScale);
            mistInstanced.setMatrixAt(i, _mistMat);
          }
          mistInstanced.instanceMatrix.needsUpdate = true;
        } else {
          atomizerBulb.scale.set(1.35, 0.92, 0.92);
          mistInstanced.visible = false;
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

    sceneApiRef.current = {
      syncState,
      triggerIonizeFlash: () => {
        ionizeTimer = 0.45;
      },
      triggerSprayMist: () => {
        sprayTimer = 0.65;
      },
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
      plaqueTex.dispose();
      reticleTex.dispose();
      goldGlowTex.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      sceneApiRef.current = null;
    };
  }, []);

  const prevQuantumRef = useRef(quantumN);
  const prevDropletRef = useRef(dropletId);

  useEffect(() => {
    sceneApiRef.current?.syncState();
  }, [radiusUm, plateVoltage, fieldEnabled, weightN, electricForceN, isBalanced]);

  useEffect(() => {
    if (prevQuantumRef.current !== quantumN) {
      prevQuantumRef.current = quantumN;
      sceneApiRef.current?.triggerIonizeFlash();
    }
  }, [quantumN]);

  useEffect(() => {
    if (prevDropletRef.current !== dropletId) {
      prevDropletRef.current = dropletId;
      sceneApiRef.current?.triggerSprayMist();
    }
  }, [dropletId]);

  useEffect(() => {
    sceneApiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    sceneApiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-950 md:col-span-7">
      <div
        ref={mountRef}
        className="relative h-[340px] w-full cursor-grab active:cursor-grabbing sm:h-[380px]"
        aria-label="Interactive 3D Millikan oil drop condenser apparatus"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Droplet #{dropletId} ({radiusUm.toFixed(2)} µm) · {fieldEnabled ? `${plateVoltage} V` : '0 V'}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-slate-800 bg-slate-900 px-2.5 py-2">
        <div className="flex items-center gap-1.5">
          <label htmlFor="oildrop-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="oildrop-cam-preset"
            value={activePreset}
            onChange={(e) => handlePresetClick(e.target.value as CameraPresetId)}
            className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 focus:border-cyan-400 focus:outline-none cursor-pointer"
          >
            {(Object.values(CAMERA_PRESETS) as CameraPreset[]).map((preset) => (
              <option key={preset.id} value={preset.id}>
                {preset.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            className={`rounded-md border px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoRotate
                ? 'border-emerald-400 bg-emerald-950 text-emerald-200'
                : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Orbit
          </button>
          <button
            type="button"
            onClick={() => handlePresetClick('apparatus')}
            className="inline-flex items-center gap-1 rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] font-medium text-slate-200 hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}
