import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface SpectralRay3D {
  nm: number;
  hex: string;
  intensity: number;
  deviationDeg: number; // prism deviation angle in ~36..80 deg
  refractiveIndex: number;
}

export interface RydbergPrismViewer3DProps {
  lampColorHex: string;
  lampOn: boolean;
  prismGlassHex: string;
  rays: SpectralRay3D[];
  telescopeAngleDeg: number;
  slitWidthMm: number;
  detectedColorHex: string | null;
}

type CameraPresetId = 'full' | 'prism' | 'lamp' | 'detector';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  full: {
    id: 'full',
    label: 'Full Goniometer',
    position: new THREE.Vector3(0.55, 2.95, 4.85),
    target: new THREE.Vector3(-0.05, 0.78, 0.42),
  },
  prism: {
    id: 'prism',
    label: 'Dispersive Prism',
    position: new THREE.Vector3(0.18, 1.95, 2.05),
    target: new THREE.Vector3(-0.15, 0.96, 0.08),
  },
  lamp: {
    id: 'lamp',
    label: 'Discharge Tube & Slit',
    position: new THREE.Vector3(-1.55, 1.52, 2.35),
    target: new THREE.Vector3(-1.85, 0.96, 0),
  },
  detector: {
    id: 'detector',
    label: 'Detector Arc & Telescope',
    position: new THREE.Vector3(2.15, 2.05, 2.85),
    target: new THREE.Vector3(0.65, 0.96, 0.95),
  },
};

const _dir = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);

function orientBeamMesh(mesh: THREE.Mesh, pA: THREE.Vector3, pB: THREE.Vector3, thickness = 1) {
  _dir.subVectors(pB, pA);
  const len = _dir.length();
  mesh.position.copy(pA).addScaledVector(_dir, 0.5);
  mesh.scale.set(thickness, Math.max(0.001, len), thickness);
  if (len > 1e-5) {
    _dir.normalize();
    mesh.quaternion.setFromUnitVectors(_yAxis, _dir);
  }
}

function createDegreeRingTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = '#fef3c7';
    ctx.fillStyle = '#fef3c7';
    ctx.lineWidth = 2;
    const cx = 256;
    const cy = 256;
    for (let deg = 0; deg < 360; deg += 5) {
      const rad = (deg * Math.PI) / 180;
      const rOuter = 248;
      const rInner = deg % 30 === 0 ? 208 : deg % 15 === 0 ? 222 : 234;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(rad) * rInner, cy + Math.sin(rad) * rInner);
      ctx.lineTo(cx + Math.cos(rad) * rOuter, cy + Math.sin(rad) * rOuter);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createScreenScaleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, 1024, 256);
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 2;
    ctx.strokeRect(4, 4, 1016, 248);

    // Angle scale strip along top edge (32 deg to 84 deg)
    ctx.fillStyle = '#94a3b8';
    ctx.font = 'bold 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'center';
    for (let deg = 35; deg <= 80; deg += 5) {
      const x = ((deg - 32) / (84 - 32)) * 1024;
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
      ctx.beginPath();
      ctx.moveTo(x, 6);
      ctx.lineTo(x, deg % 10 === 0 ? 34 : 22);
      ctx.stroke();
      if (deg % 10 === 0) {
        ctx.fillText(`${deg}°`, x, 54);
      }
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function RydbergPrismViewer3D({
  lampColorHex,
  lampOn,
  prismGlassHex,
  rays,
  telescopeAngleDeg,
  slitWidthMm,
  detectedColorHex,
}: RydbergPrismViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('full');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    lampColorHex,
    lampOn,
    prismGlassHex,
    rays,
    telescopeAngleDeg,
    slitWidthMm,
    detectedColorHex,
    autoRotate,
  });
  propsRef.current = {
    lampColorHex,
    lampOn,
    prismGlassHex,
    rays,
    telescopeAngleDeg,
    slitWidthMm,
    detectedColorHex,
    autoRotate,
  };

  const apiRef = useRef<{
    syncOptics: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x090d16,
      fogNear: 13,
      fogFar: 28,
      minDistance: 1.6,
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

    camera.position.copy(CAMERA_PRESETS.full.position);
    controls.target.copy(CAMERA_PRESETS.full.target);

    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.78));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.9);
    keyLight.position.set(4.2, 6.8, 4.4);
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

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.72);
    rimLight.position.set(-4.0, 3.2, -3.6);
    scene.add(rimLight);

    // Lab Bench & Contact Shadow
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.4, 8.5),
      new THREE.MeshStandardMaterial({ map: benchTex, roughness: 0.84, metalness: 0.08 })
    );
    bench.position.set(0, -0.2, 0.35);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(7.2, 4.4),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(-0.2, 0.004, 0.45);
    scene.add(shadowPlane);

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.84,
      roughness: 0.24,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.55,
      roughness: 0.44,
    });
    const lensMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.05,
      metalness: 0.04,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1.0,
    });
    const glassEnvelopeMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const BEAM_Y = 0.96;

    // =========================================================================
    // 1. HIGH-VOLTAGE GEISSLER GAS DISCHARGE LAMP AT x = -2.35
    // =========================================================================
    const lampGroup = new THREE.Group();
    lampGroup.position.set(-2.35, 0, 0);
    scene.add(lampGroup);

    const lampStand = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.12, 0.56), darkMetalMat);
    lampStand.position.set(0, 0.06, 0);
    lampStand.castShadow = true;
    lampGroup.add(lampStand);

    // Compact 5 kV Power Supply box behind lamp stand
    const hvBox = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.36, 0.42), darkMetalMat);
    hvBox.position.set(-0.28, 0.18, -0.56);
    hvBox.castShadow = true;
    lampGroup.add(hvBox);

    const hvIndicatorMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 1.5,
    });
    const hvLed = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), hvIndicatorMat);
    hvLed.position.set(-0.14, 0.28, -0.34);
    lampGroup.add(hvLed);

    for (const pillarY of [0.5, 1.42]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 18), brassMat);
      cap.position.set(0, pillarY, 0);
      lampGroup.add(cap);
    }

    const lampSupport = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 1.38, 14),
      darkMetalMat
    );
    lampSupport.position.set(-0.24, 0.75, 0);
    lampGroup.add(lampSupport);

    for (const armY of [0.5, 1.42]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.04, 0.05), darkMetalMat);
      arm.position.set(-0.12, armY, 0);
      lampGroup.add(arm);
    }

    const tubeGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.082, 0.86, 22, 1, true),
      glassEnvelopeMat
    );
    tubeGlass.position.set(0, BEAM_Y, 0);
    tubeGlass.renderOrder = 3;
    lampGroup.add(tubeGlass);

    const plasmaMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xf43f5e,
      emissiveIntensity: 2.2,
      roughness: 0.2,
    });
    const plasmaCore = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.8, 16),
      plasmaMat
    );
    plasmaCore.position.set(0, BEAM_Y, 0);
    lampGroup.add(plasmaCore);

    const lampGlow = new THREE.PointLight(0xf43f5e, 1.7, 3.6);
    lampGlow.position.set(-2.15, BEAM_Y, 0);
    scene.add(lampGlow);

    // =========================================================================
    // 2. COLLIMATOR SLIT JAWS, BARREL & ACHROMATIC LENS (x = -1.72 -> -0.82)
    // =========================================================================
    const collStand = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.048, 0.88, 16),
      darkMetalMat
    );
    collStand.position.set(-1.26, 0.44, 0);
    scene.add(collStand);

    const collBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.072, 0.072, 0.86, 22),
      darkMetalMat
    );
    collBarrel.rotation.z = Math.PI / 2;
    collBarrel.position.set(-1.26, BEAM_Y, 0);
    scene.add(collBarrel);

    const collCollar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.094, 0.094, 0.08, 22),
      brassMat
    );
    collCollar.rotation.z = Math.PI / 2;
    collCollar.position.set(-1.68, BEAM_Y, 0);
    scene.add(collCollar);

    // Adjustable slit jaws at x = -1.73
    const slitJawLeft = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.06), darkMetalMat);
    slitJawLeft.position.set(-1.73, BEAM_Y, 0.04);
    scene.add(slitJawLeft);

    const slitJawRight = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.06), darkMetalMat);
    slitJawRight.position.set(-1.73, BEAM_Y, -0.04);
    scene.add(slitJawRight);

    // Collimating lens at x = -0.82
    const collLensRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.086, 0.086, 0.05, 20),
      brassMat
    );
    collLensRing.rotation.z = Math.PI / 2;
    collLensRing.position.set(-0.82, BEAM_Y, 0);
    scene.add(collLensRing);

    const collLens = new THREE.Mesh(new THREE.SphereGeometry(0.07, 18, 14), lensMat);
    collLens.scale.set(0.32, 1, 1);
    collLens.position.set(-0.81, BEAM_Y, 0);
    collLens.renderOrder = 3;
    scene.add(collLens);

    // =========================================================================
    // 3. SPECTROMETER TURNTABLE & 60-DEGREE EQUILATERAL PRISM AT (-0.15, BEAM_Y, 0)
    // =========================================================================
    const PRISM_CENTER = new THREE.Vector3(-0.15, BEAM_Y, 0);
    const PRISM_RADIUS = 0.36;
    // Rotate prism so left entry face inward normal is (+cos 56°, +sin 56°) and right face outward normal is at -4°
    // In CylinderGeometry(..., 3), vertex 0 is at (0, R) -> outward face normals are at 60°, 180°, 300°.
    // Applying rotation.y = -56° rotates outward normal 180° -> 180° + 56° = 236° (so inward = 56°!)
    // Wait: Three.js rotation.y by theta maps (x, z) -> (x cos th + z sin th, -x sin th + z cos th).
    // In XZ angle phi = atan2(z, x), positive rotation.y SUBTRACTS theta from phi!
    // So to rotate outward normal from 180° to 236° (+56°), we set rotation.y = -(56 * Math.PI) / 180!
    // Let's double check: at rotY = -56°, outward normals become 60+56=116°, 180+56=236°, 300+56=356° (-4°)!
    const PRISM_ROT_Y = (-56 * Math.PI) / 180;

    const goniometerBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.68, 0.74, 0.14, 40),
      darkMetalMat
    );
    goniometerBase.position.set(PRISM_CENTER.x, 0.07, 0);
    goniometerBase.receiveShadow = true;
    scene.add(goniometerBase);

    const degreeRingTex = createDegreeRingTexture();
    const degreeRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.66, 0.66, 0.02, 40),
      new THREE.MeshStandardMaterial({ map: degreeRingTex, metalness: 0.65, roughness: 0.3 })
    );
    degreeRing.position.set(PRISM_CENTER.x, 0.145, 0);
    scene.add(degreeRing);

    const centralPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.14, 0.62, 24),
      brassMat
    );
    centralPillar.position.set(PRISM_CENTER.x, 0.45, 0);
    scene.add(centralPillar);

    const prismTable = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.46, 0.045, 32),
      darkMetalMat
    );
    prismTable.position.set(PRISM_CENTER.x, BEAM_Y - 0.19, 0);
    scene.add(prismTable);

    const prismGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.04,
      metalness: 0.04,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      side: THREE.DoubleSide,
    });
    const prismMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(PRISM_RADIUS, PRISM_RADIUS, 0.34, 3),
      prismGlassMat
    );
    prismMesh.position.copy(PRISM_CENTER);
    prismMesh.rotation.y = PRISM_ROT_Y;
    prismMesh.renderOrder = 3;
    scene.add(prismMesh);

    const prismEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.CylinderGeometry(PRISM_RADIUS, PRISM_RADIUS, 0.34, 3)),
      new THREE.LineBasicMaterial({ color: 0xbae6fd, transparent: true, opacity: 0.72 })
    );
    prismEdges.position.copy(prismMesh.position);
    prismEdges.rotation.copy(prismMesh.rotation);
    scene.add(prismEdges);

    // Exact prism face geometry for ray-triangle intersection in XZ
    // Left face inward normal = (cos 56°, sin 56°), apothem = PRISM_RADIUS * 0.5 = 0.18 from PRISM_CENTER
    const INWARD_N1 = new THREE.Vector2(
      Math.cos((56 * Math.PI) / 180),
      Math.sin((56 * Math.PI) / 180)
    );
    // Outward normal of left face is -INWARD_N1; entry plane satisfies (P - C) · (-INWARD_N1) = 0.18
    // Along Z = 0, (x_entry - Cx) * (-INWARD_N1.x) = 0.18 => x_entry = Cx - 0.18 / INWARD_N1.x
    const apothem = PRISM_RADIUS * 0.5;
    const entryX = PRISM_CENTER.x - apothem / INWARD_N1.x;
    const pPrismEntry = new THREE.Vector3(entryX, BEAM_Y, 0);

    // Right face outward normal is at -4° -> (+cos(-4°), +sin(-4°))
    const OUTWARD_N2 = new THREE.Vector2(
      Math.cos((-4 * Math.PI) / 180),
      Math.sin((-4 * Math.PI) / 180)
    );

    // =========================================================================
    // 4. +Z CURVED DETECTOR SCREEN ARC & SWIVELING TELESCOPE GONIOMETER ARM
    // =========================================================================
    const ARC_RADIUS = 2.25;
    const MIN_ARC_DEG = 32;
    const MAX_ARC_DEG = 84;
    const minArcRad = (MIN_ARC_DEG * Math.PI) / 180;
    const maxArcRad = (MAX_ARC_DEG * Math.PI) / 180;

    // CylinderGeometry uses x = r*sin(theta), z = r*cos(theta).
    // Setting theta = pi/2 - phi maps exactly to (r*cos(phi), r*sin(phi)) on the +Z side!
    const screenScaleTex = createScreenScaleTexture();
    const screenArcGeo = new THREE.CylinderGeometry(
      ARC_RADIUS,
      ARC_RADIUS,
      0.48,
      44,
      1,
      true,
      Math.PI / 2 - maxArcRad,
      maxArcRad - minArcRad
    );
    const screenArc = new THREE.Mesh(
      screenArcGeo,
      new THREE.MeshStandardMaterial({
        map: screenScaleTex,
        roughness: 0.78,
        side: THREE.DoubleSide,
      })
    );
    screenArc.position.set(PRISM_CENTER.x, BEAM_Y, 0);
    scene.add(screenArc);

    // Detector screen support pillars at both ends of the arc
    for (const arcDeg of [MIN_ARC_DEG + 4, MAX_ARC_DEG - 4]) {
      const aRad = (arcDeg * Math.PI) / 180;
      const sx = PRISM_CENTER.x + Math.cos(aRad) * (ARC_RADIUS + 0.04);
      const sz = Math.sin(aRad) * (ARC_RADIUS + 0.04);
      const leg = new THREE.Mesh(
        new THREE.CylinderGeometry(0.028, 0.036, BEAM_Y - 0.18, 12),
        darkMetalMat
      );
      leg.position.set(sx, (BEAM_Y - 0.18) * 0.5, sz);
      scene.add(leg);

      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.05, 16), darkMetalMat);
      foot.position.set(sx, 0.025, sz);
      scene.add(foot);
    }

    // Swiveling Telescope Goniometer Arm pivoting around PRISM_CENTER
    const telescopePivot = new THREE.Group();
    telescopePivot.position.set(PRISM_CENTER.x, 0, 0);
    scene.add(telescopePivot);

    const armBeam = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.04, 0.085), brassMat);
    armBeam.position.set(0.95, 0.19, 0);
    telescopePivot.add(armBeam);

    const telPillar = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.04, 0.74, 14),
      darkMetalMat
    );
    telPillar.position.set(1.52, 0.56, 0);
    telescopePivot.add(telPillar);

    const telBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.066, 0.052, 0.68, 20),
      darkMetalMat
    );
    telBarrel.rotation.z = Math.PI / 2;
    telBarrel.position.set(1.52, BEAM_Y, 0);
    telescopePivot.add(telBarrel);

    const telEyepiece = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, 0.14, 16),
      brassMat
    );
    telEyepiece.rotation.z = Math.PI / 2;
    telEyepiece.position.set(1.9, BEAM_Y, 0);
    telescopePivot.add(telEyepiece);

    const telObjectiveRing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.074, 0.074, 0.06, 20),
      brassMat
    );
    telObjectiveRing.rotation.z = Math.PI / 2;
    telObjectiveRing.position.set(1.18, BEAM_Y, 0);
    telescopePivot.add(telObjectiveRing);

    const telIndicatorMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      emissive: 0x000000,
      emissiveIntensity: 0,
      roughness: 0.2,
    });
    const telObjectiveGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.062, 0.062, 0.02, 18),
      telIndicatorMat
    );
    telObjectiveGlass.rotation.z = Math.PI / 2;
    telObjectiveGlass.position.set(1.15, BEAM_Y, 0);
    telescopePivot.add(telObjectiveGlass);

    // Incident collimated beam (lamp -> slit -> collimator -> prism left face)
    const incidentBeamMat = new THREE.MeshBasicMaterial({
      color: 0xf43f5e,
      transparent: true,
      opacity: 0.76,
    });
    const incidentBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, 1, 10),
      incidentBeamMat
    );
    const pStart = new THREE.Vector3(-2.3, BEAM_Y, 0);
    orientBeamMesh(incidentBeam, pStart, pPrismEntry);
    scene.add(incidentBeam);

    // Dispersed rays group (internal glass rays + exit refracted rays + screen lines)
    const raysGroup = new THREE.Group();
    scene.add(raysGroup);

    const _rayEnd = new THREE.Vector3();
    let targetTelRad = -((62 * Math.PI) / 180);
    let currentTelRad = targetTelRad;

    const syncOptics = () => {
      const p = propsRef.current;

      // Update slit jaw separation visually
      const jawOffset = 0.022 + p.slitWidthMm * 0.036;
      slitJawLeft.position.z = jawOffset;
      slitJawRight.position.z = -jawOffset;

      if (p.lampOn) {
        plasmaMat.color.set(p.lampColorHex);
        plasmaMat.emissive.set(p.lampColorHex);
        plasmaMat.emissiveIntensity = 2.2;
        hvIndicatorMat.color.set(p.lampColorHex);
        hvIndicatorMat.emissive.set(p.lampColorHex);
        hvIndicatorMat.emissiveIntensity = 1.6;
        lampGlow.color.set(p.lampColorHex);
        lampGlow.intensity = 1.75;
        incidentBeam.visible = true;
        incidentBeamMat.color.set(p.lampColorHex);
        const thick = 0.65 + p.slitWidthMm * 0.45;
        orientBeamMesh(incidentBeam, pStart, pPrismEntry, thick);
      } else {
        plasmaMat.color.setHex(0x334155);
        plasmaMat.emissive.setHex(0x000000);
        plasmaMat.emissiveIntensity = 0;
        hvIndicatorMat.emissiveIntensity = 0;
        lampGlow.intensity = 0;
        incidentBeam.visible = false;
      }

      prismGlassMat.color.set(p.prismGlassHex);

      if (p.lampOn && p.detectedColorHex) {
        telIndicatorMat.color.set(p.detectedColorHex);
        telIndicatorMat.emissive.set(p.detectedColorHex);
        telIndicatorMat.emissiveIntensity = 1.35;
      } else {
        telIndicatorMat.color.setHex(0x1e293b);
        telIndicatorMat.emissive.setHex(0x000000);
        telIndicatorMat.emissiveIntensity = 0;
      }

      while (raysGroup.children.length > 0) {
        const ch = raysGroup.children[0];
        raysGroup.remove(ch);
        disposeObjectTree(ch);
      }

      if (p.lampOn) {
        const beamScale = 0.6 + p.slitWidthMm * 0.42;

        for (const ray of p.rays) {
          // Exact internal refracted angle inside prism: theta1' = asin(sin(56°) / n)
          const th1p = Math.asin(Math.min(0.999, Math.sin((56 * Math.PI) / 180) / ray.refractiveIndex));
          const internalAngle = (56 * Math.PI) / 180 - th1p;
          const dInternal = new THREE.Vector2(Math.cos(internalAngle), Math.sin(internalAngle));

          // Intersect internal ray P(t) = pPrismEntry + t * dInternal with right face:
          // (P - C) · OUTWARD_N2 = apothem
          const relX = pPrismEntry.x - PRISM_CENTER.x;
          const relZ = pPrismEntry.z - PRISM_CENTER.z;
          const denom = dInternal.x * OUTWARD_N2.x + dInternal.y * OUTWARD_N2.y;
          const tExit =
            Math.abs(denom) > 1e-4
              ? (apothem - (relX * OUTWARD_N2.x + relZ * OUTWARD_N2.y)) / denom
              : 0.34;
          const pExit = new THREE.Vector3(
            pPrismEntry.x + dInternal.x * tExit,
            BEAM_Y,
            pPrismEntry.z + dInternal.y * tExit
          );

          // Internal prism ray
          const innerMat = new THREE.MeshBasicMaterial({
            color: ray.hex,
            transparent: true,
            opacity: 0.32 + ray.intensity * 0.36,
          });
          const innerMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.008, 0.009, 1, 8),
            innerMat
          );
          orientBeamMesh(innerMesh, pPrismEntry, pExit, beamScale * 0.85);
          raysGroup.add(innerMesh);

          // External dispersed ray landing directly on +Z detector screen arc
          const devRad = (ray.deviationDeg * Math.PI) / 180;
          _rayEnd.set(
            PRISM_CENTER.x + Math.cos(devRad) * (ARC_RADIUS - 0.02),
            BEAM_Y,
            Math.sin(devRad) * (ARC_RADIUS - 0.02)
          );

          const rayMat = new THREE.MeshBasicMaterial({
            color: ray.hex,
            transparent: true,
            opacity: 0.42 + ray.intensity * 0.56,
          });
          const rayMesh = new THREE.Mesh(
            new THREE.CylinderGeometry(0.01, 0.013, 1, 8),
            rayMat
          );
          orientBeamMesh(rayMesh, pExit, _rayEnd, beamScale);
          raysGroup.add(rayMesh);

          // Crisp spectral emission bar projected onto the inner surface of the +Z screen arc
          const stripe = new THREE.Mesh(
            new THREE.BoxGeometry(0.018 * beamScale, 0.32, 0.014),
            new THREE.MeshBasicMaterial({
              color: ray.hex,
              transparent: true,
              opacity: 0.55 + ray.intensity * 0.45,
            })
          );
          stripe.position.set(
            PRISM_CENTER.x + Math.cos(devRad) * (ARC_RADIUS - 0.018),
            BEAM_Y - 0.03,
            Math.sin(devRad) * (ARC_RADIUS - 0.018)
          );
          // Tangent along arc is (-sin(devRad), 0, cos(devRad)); face normal points inward
          stripe.rotation.y = -devRad + Math.PI / 2;
          raysGroup.add(stripe);
        }
      }

      targetTelRad = -((p.telescopeAngleDeg * Math.PI) / 180);
    };

    syncOptics();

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

      currentTelRad = THREE.MathUtils.damp(currentTelRad, targetTelRad, 9, dt);
      telescopePivot.rotation.y = currentTelRad;

      if (p.lampOn && !prefersReduced) {
        plasmaMat.emissiveIntensity = 2.1 + Math.sin(t * 9.0) * 0.14;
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
      syncOptics,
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
      syncOptics();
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
      degreeRingTex.dispose();
      screenScaleTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncOptics();
  }, [lampColorHex, lampOn, prismGlassHex, rays, telescopeAngleDeg, slitWidthMm, detectedColorHex]);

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
        aria-label="Interactive 3D Geissler gas discharge tube and flint-glass prism goniometer spectroscope"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Goniometer Angle = {telescopeAngleDeg.toFixed(2)}°
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="ryd-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="ryd-cam-preset"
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
