import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface SpectrophotometerViewer3DProps {
  wavelengthNm: number;
  beamHex: string;
  solutionHex: string;
  absorbance: number;
  transmittancePct: number;
  concentrationLabel: string;
  sampleFormula: string;
  pathLengthCm: number;
  lidOpen: boolean;
}

type CameraPresetId = 'bench' | 'optics' | 'cuvette';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  bench: {
    id: 'bench',
    label: 'Bench Overview',
    position: new THREE.Vector3(3.15, 2.75, 4.45),
    target: new THREE.Vector3(0.1, 0.78, 0.1),
  },
  optics: {
    id: 'optics',
    label: 'Optical Cavity',
    position: new THREE.Vector3(0.15, 3.25, 2.15),
    target: new THREE.Vector3(0, 0.88, -0.05),
  },
  cuvette: {
    id: 'cuvette',
    label: 'Quartz Cuvette',
    position: new THREE.Vector3(1.15, 1.55, 1.85),
    target: new THREE.Vector3(0.45, 0.9, 0.05),
  },
};


function createScreenTexture(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (
    wavelengthNm: number,
    absorbance: number,
    transmittancePct: number,
    sampleFormula: string,
    concentrationLabel: string,
    beamHex: string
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
    wavelengthNm: number,
    absorbance: number,
    transmittancePct: number,
    sampleFormula: string,
    concentrationLabel: string,
    beamHex: string
  ) => {
    if (!ctx) return;
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 256);

    ctx.strokeStyle = '#1e3a52';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 240);

    // Header strip
    ctx.fillStyle = '#0f273c';
    ctx.fillRect(12, 12, 488, 42);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 19px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('UV-VIS SPECTROPHOTOMETER', 24, 33);

    ctx.fillStyle = beamHex;
    ctx.fillRect(410, 20, 76, 26);
    ctx.fillStyle = '#020617';
    ctx.font = 'bold 16px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(wavelengthNm)} nm`, 448, 33);

    // Main readouts
    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('ABSORBANCE (A)', 26, 86);
    ctx.fillText('TRANSMITTANCE', 274, 86);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 54px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(absorbance.toFixed(3), 26, 140);

    ctx.fillStyle = '#34d399';
    ctx.fillText(`${transmittancePct.toFixed(1)}%`, 274, 140);

    // Sample footer
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 186);
    ctx.lineTo(490, 186);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = '600 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${sampleFormula}  |  ${concentrationLabel}`, 26, 218);

    texture.needsUpdate = true;
  };

  return { texture, update };
}

export function SpectrophotometerViewer3D({
  wavelengthNm,
  beamHex,
  solutionHex,
  absorbance,
  transmittancePct,
  concentrationLabel,
  sampleFormula,
  pathLengthCm,
  lidOpen,
}: SpectrophotometerViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    wavelengthNm,
    beamHex,
    solutionHex,
    absorbance,
    transmittancePct,
    concentrationLabel,
    sampleFormula,
    pathLengthCm,
    lidOpen,
    autoRotate,
  });
  propsRef.current = {
    wavelengthNm,
    beamHex,
    solutionHex,
    absorbance,
    transmittancePct,
    concentrationLabel,
    sampleFormula,
    pathLengthCm,
    lidOpen,
    autoRotate,
  };

  const apiRef = useRef<{
    syncOptics: () => void;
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
    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.72);
    scene.add(hemi);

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
    const benchGeo = new THREE.BoxGeometry(12, 0.4, 8);
    const benchMat = new THREE.MeshStandardMaterial({
      map: benchTex,
      roughness: 0.78,
      metalness: 0.08,
    });
    const bench = new THREE.Mesh(benchGeo, benchMat);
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
        opacity: 0.85,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.004, 0.05);
    scene.add(shadowPlane);

    // Instrument chassis materials
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.36,
      metalness: 0.18,
    });
    const darkCavityMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.75,
      metalness: 0.25,
    });
    const anodizedMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.42,
      metalness: 0.65,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.16,
      metalness: 0.92,
    });

    const instrumentGroup = new THREE.Group();
    scene.add(instrumentGroup);

    // Base plinth + rubber feet
    const footGeo = new THREE.CylinderGeometry(0.11, 0.12, 0.07, 18);
    for (const [fx, fz] of [
      [-1.75, -0.95],
      [1.75, -0.95],
      [-1.75, 1.05],
      [1.75, 1.05],
    ]) {
      const foot = new THREE.Mesh(footGeo, darkCavityMat);
      foot.position.set(fx, 0.035, fz);
      instrumentGroup.add(foot);
    }

    const basePlate = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.16, 2.3), anodizedMat);
    basePlate.position.set(0, 0.15, 0.05);
    basePlate.castShadow = true;
    basePlate.receiveShadow = true;
    instrumentGroup.add(basePlate);

    // Main outer shell walls around optical cavity (open on top, covered by lid)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.92, 0.22), bodyMat);
    backWall.position.set(0, 0.69, -0.98);
    backWall.castShadow = true;
    instrumentGroup.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, 2.04), bodyMat);
    leftWall.position.set(-1.82, 0.69, 0.05);
    leftWall.castShadow = true;
    instrumentGroup.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.92, 2.04), bodyMat);
    rightWall.position.set(1.82, 0.69, 0.05);
    rightWall.castShadow = true;
    instrumentGroup.add(rightWall);

    // Front angled console housing + LCD screen
    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(3.86, 0.64, 0.42), bodyMat);
    frontWall.position.set(0, 0.55, 0.96);
    frontWall.castShadow = true;
    instrumentGroup.add(frontWall);

    const consoleBezel = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.72, 0.54), anodizedMat);
    consoleBezel.position.set(-0.62, 0.72, 1.04);
    consoleBezel.rotation.x = -0.52;
    consoleBezel.castShadow = true;
    instrumentGroup.add(consoleBezel);

    const screenApi = createScreenTexture(maxAniso);
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1.86, 0.62),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(-0.62, 0.72 + Math.sin(0.52) * 0.275, 1.04 + Math.cos(0.52) * 0.275);
    screenPlane.rotation.x = -0.52;
    instrumentGroup.add(screenPlane);

    // Keypad buttons on right front panel
    const keyBtnGeo = new THREE.BoxGeometry(0.18, 0.06, 0.14);
    const accentBtnMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      roughness: 0.35,
      metalness: 0.2,
    });
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 3; c += 1) {
        const btn = new THREE.Mesh(
          keyBtnGeo,
          r === 0 && c === 2 ? accentBtnMat : anodizedMat
        );
        btn.position.set(0.86 + c * 0.24, 0.89, 0.88 + r * 0.19);
        instrumentGroup.add(btn);
      }
    }

    // Optical bench interior floor (matte black anti-reflective baffle)
    const cavityFloor = new THREE.Mesh(new THREE.BoxGeometry(3.42, 0.08, 1.62), darkCavityMat);
    cavityFloor.position.set(0, 0.27, -0.05);
    cavityFloor.receiveShadow = true;
    instrumentGroup.add(cavityFloor);

    // Hinged sample/optical compartment lid
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, 1.15, -0.88);
    instrumentGroup.add(lidPivot);

    const lidPanel = new THREE.Mesh(new THREE.BoxGeometry(3.84, 0.1, 1.88), bodyMat);
    lidPanel.position.set(0, 0.04, 0.92);
    lidPanel.castShadow = true;
    lidPivot.add(lidPanel);

    const lidWindow = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.115, 0.92),
      new THREE.MeshPhysicalMaterial({
        color: 0x94a3b8,
        roughness: 0.08,
        metalness: 0.05,
        transmission: 0.72,
        transparent: true,
        opacity: 0.45,
        ior: 1.5,
      })
    );
    lidWindow.position.set(0.55, 0.04, 0.92);
    lidPivot.add(lidWindow);

    const lidHandle = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 0.08), anodizedMat);
    lidHandle.position.set(0.55, 0.11, 1.72);
    lidPivot.add(lidHandle);

    // --- Optical Train Components (inside cavity, y_beam = 0.68) ---
    const BEAM_Y = 0.68;

    // 1. Tungsten-Deuterium Lamp Source at (-1.35, BEAM_Y, -0.35)
    const lampHousing = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.34, 24), anodizedMat);
    lampHousing.rotation.z = Math.PI / 2;
    lampHousing.position.set(-1.38, BEAM_Y, -0.35);
    instrumentGroup.add(lampHousing);

    const lampBulbMat = new THREE.MeshStandardMaterial({
      color: 0xfef3c7,
      emissive: 0xfde68a,
      emissiveIntensity: 2.2,
      roughness: 0.15,
    });
    const lampBulb = new THREE.Mesh(new THREE.SphereGeometry(0.095, 20, 16), lampBulbMat);
    lampBulb.position.set(-1.18, BEAM_Y, -0.35);
    instrumentGroup.add(lampBulb);

    // Entrance Slit Plate
    const slitLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.14), anodizedMat);
    slitLeft.position.set(-0.92, BEAM_Y, -0.45);
    const slitRight = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.14), anodizedMat);
    slitRight.position.set(-0.92, BEAM_Y, -0.25);
    instrumentGroup.add(slitLeft, slitRight);

    // 2. Rotating Diffraction Grating Monochromator at (-0.42, BEAM_Y, -0.35)
    const gratingMount = new THREE.Group();
    gratingMount.position.set(-0.42, BEAM_Y, -0.35);
    instrumentGroup.add(gratingMount);

    const gratingPedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.17, 0.38, 24), anodizedMat);
    gratingPedestal.position.set(0, -0.22, 0);
    gratingMount.add(gratingPedestal);

    const gratingPlate = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 0.32, 0.28),
      new THREE.MeshStandardMaterial({
        color: 0xa5b4fc,
        roughness: 0.14,
        metalness: 0.95,
      })
    );
    gratingPlate.rotation.y = 0.48;
    gratingMount.add(gratingPlate);

    // Collimating Mirror turning beam toward cuvette (0.45, BEAM_Y, 0.08)
    const mirrorPost = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.38, 18), anodizedMat);
    mirrorPost.position.set(-0.42, BEAM_Y - 0.22, 0.14);
    instrumentGroup.add(mirrorPost);

    const mirrorDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.04, 24), chromeMat);
    mirrorDisk.position.set(-0.42, BEAM_Y, 0.14);
    mirrorDisk.rotation.z = Math.PI / 2;
    mirrorDisk.rotation.y = -Math.PI / 4;
    instrumentGroup.add(mirrorDisk);

    // Exit slit before cuvette
    const exitBaffle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.44, 0.42), anodizedMat);
    exitBaffle.position.set(-0.08, BEAM_Y - 0.08, 0.14);
    instrumentGroup.add(exitBaffle);

    // 3. Quartz Cuvette Holder + Removable Quartz Cuvette at (0.45, BEAM_Y, 0.14)
    const cuvetteHolder = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.26, 0.44), anodizedMat);
    cuvetteHolder.position.set(0.45, 0.43, 0.14);
    instrumentGroup.add(cuvetteHolder);

    const cuvetteGroup = new THREE.Group();
    cuvetteGroup.position.set(0.45, 0.72, 0.14);
    instrumentGroup.add(cuvetteGroup);

    const quartzMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.05,
      metalness: 0.02,
      transmission: 0.9,
      transparent: true,
      opacity: 0.48,
      ior: 1.46,
      thickness: 0.08,
    });
    const cuvetteWallMesh = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.62, 0.32), quartzMat);
    cuvetteGroup.add(cuvetteWallMesh);

    const solutionMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.12,
      metalness: 0.0,
      transmission: 0.52,
      transparent: true,
      opacity: 0.72,
      ior: 1.333,
    });
    const solutionMesh = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.46, 0.28), solutionMat);
    solutionMesh.position.set(0, -0.06, 0);
    cuvetteGroup.add(solutionMesh);

    // PTFE cuvette cap
    const cuvetteCap = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.06, 0.34),
      new THREE.MeshStandardMaterial({ color: 0xf1f5f9, roughness: 0.45 })
    );
    cuvetteCap.position.set(0, 0.33, 0);
    cuvetteGroup.add(cuvetteCap);

    // 4. Photodiode Detector at (1.32, BEAM_Y, 0.14)
    const detectorBody = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.36, 0.34), anodizedMat);
    detectorBody.position.set(1.32, BEAM_Y - 0.04, 0.14);
    instrumentGroup.add(detectorBody);

    const detectorSensorMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a8a,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      roughness: 0.2,
      metalness: 0.6,
    });
    const detectorWindow = new THREE.Mesh(
      new THREE.CylinderGeometry(0.085, 0.085, 0.04, 24),
      detectorSensorMat
    );
    detectorWindow.rotation.z = Math.PI / 2;
    detectorWindow.position.set(1.19, BEAM_Y, 0.14);
    instrumentGroup.add(detectorWindow);

    // --- Light Beam Segments ---
    // White beam: lamp (-1.18, BEAM_Y, -0.35) -> grating (-0.42, BEAM_Y, -0.35)
    const whiteBeamMat = new THREE.MeshBasicMaterial({
      color: 0xfef9c3,
      transparent: true,
      opacity: 0.85,
    });
    const whiteBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.028, 0.028, 0.76, 12),
      whiteBeamMat
    );
    whiteBeam.rotation.z = Math.PI / 2;
    whiteBeam.position.set(-0.8, BEAM_Y, -0.35);
    instrumentGroup.add(whiteBeam);

    // Dispersed beam: grating (-0.42, BEAM_Y, -0.35) -> mirror (-0.42, BEAM_Y, 0.14)
    const monoBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
    });
    const gratingToMirrorBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.49, 12),
      monoBeamMat
    );
    gratingToMirrorBeam.rotation.x = Math.PI / 2;
    gratingToMirrorBeam.position.set(-0.42, BEAM_Y, -0.105);
    instrumentGroup.add(gratingToMirrorBeam);

    // Incident beam I0: mirror (-0.42, BEAM_Y, 0.14) -> cuvette entry (0.29, BEAM_Y, 0.14)
    const incidentBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.71, 12),
      monoBeamMat
    );
    incidentBeam.rotation.z = Math.PI / 2;
    incidentBeam.position.set(-0.065, BEAM_Y, 0.14);
    instrumentGroup.add(incidentBeam);

    // Transmitted beam I: cuvette exit -> detector (1.19, BEAM_Y, 0.14)
    const transmittedBeamMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.85,
    });
    const transmittedBeam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.025, 0.58, 12),
      transmittedBeamMat
    );
    transmittedBeam.rotation.z = Math.PI / 2;
    transmittedBeam.position.set(0.9, BEAM_Y, 0.14);
    instrumentGroup.add(transmittedBeam);

    // Point light inside cuvette glowing softly in beam color
    const beamGlow = new THREE.PointLight(0x38bdf8, 0.65, 2.2);
    beamGlow.position.set(0.45, BEAM_Y + 0.1, 0.14);
    instrumentGroup.add(beamGlow);

    let currentLidAngle = propsRef.current.lidOpen ? 1.24 : 0;
    const syncOptics = () => {
      const p = propsRef.current;
      const beamColor = new THREE.Color(p.beamHex);
      const solColor = new THREE.Color(p.solutionHex);

      monoBeamMat.color.copy(beamColor);
      transmittedBeamMat.color.copy(beamColor);
      beamGlow.color.copy(beamColor);
      detectorSensorMat.emissive.copy(beamColor);

      const tNorm = Math.max(0.02, Math.min(1, p.transmittancePct / 100));
      transmittedBeamMat.opacity = 0.08 + tNorm * 0.86;
      const beamScale = 0.42 + tNorm * 0.65;
      transmittedBeam.scale.set(beamScale, 1, beamScale);
      detectorSensorMat.emissiveIntensity = 0.15 + tNorm * 1.1;
      beamGlow.intensity = 0.25 + tNorm * 0.7;

      solutionMat.color.copy(solColor);
      const absorbClamped = Math.min(2.4, Math.max(0.05, p.absorbance));
      solutionMat.opacity = 0.34 + (absorbClamped / 2.4) * 0.58;
      solutionMat.transmission = 0.72 - (absorbClamped / 2.4) * 0.52;

      // Path length scaling along X axis (0.5 -> 0.65x, 1.0 -> 1.0x, 2.0 -> 1.5x)
      const pathScaleX = p.pathLengthCm === 0.5 ? 0.65 : p.pathLengthCm === 2 ? 1.48 : 1.0;
      cuvetteGroup.scale.set(pathScaleX, 1, 1);

      // Rotate diffraction grating smoothly across [380, 750] nm
      const lambdaNorm = (p.wavelengthNm - 380) / (750 - 380);
      gratingMount.rotation.y = (lambdaNorm - 0.5) * 0.55;

      screenApi.update(
        p.wavelengthNm,
        p.absorbance,
        p.transmittancePct,
        p.sampleFormula,
        p.concentrationLabel,
        p.beamHex
      );
    };

    syncOptics();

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
        const targetLidAngle = propsRef.current.lidOpen ? 1.24 : 0;
        currentLidAngle += (targetLidAngle - currentLidAngle) * Math.min(1, dt * 8);
        lidPivot.rotation.x = -currentLidAngle;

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
      syncOptics,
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
      syncOptics();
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
    apiRef.current?.syncOptics();
  }, [
    wavelengthNm,
    beamHex,
    solutionHex,
    absorbance,
    transmittancePct,
    concentrationLabel,
    sampleFormula,
    pathLengthCm,
    lidOpen,
  ]);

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
        aria-label="Interactive 3D UV-Vis spectrophotometer with monochromator grating, quartz cuvette, and detector"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {wavelengthNm} nm · A = {absorbance.toFixed(3)} · %T = {transmittancePct.toFixed(1)}%
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="spectro-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="spectro-cam-preset"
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
