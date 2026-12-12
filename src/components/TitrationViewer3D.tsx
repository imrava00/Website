import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface TitrationViewer3DProps {
  addedVolumeMl: number; // 0 to 50 mL dispensed from burette
  analyteVolumeMl: number; // initial analyte volume (e.g. 25 mL)
  currentPh: number;
  indicatorHex: string;
  indicatorOpacity: number; // 0.14 (nearly colorless) to 0.72 (saturated)
  isDripping: boolean;
  dropTriggerCount: number;
}

type CameraPresetId = 'stand' | 'flask' | 'meniscus';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  stand: {
    id: 'stand',
    label: 'Lab Stand',
    position: new THREE.Vector3(2.9, 3.05, 5.15),
    target: new THREE.Vector3(0.15, 1.85, 0),
  },
  flask: {
    id: 'flask',
    label: 'Flask & Endpoint',
    position: new THREE.Vector3(1.55, 1.55, 2.55),
    target: new THREE.Vector3(0, 0.92, 0),
  },
  meniscus: {
    id: 'meniscus',
    label: 'Burette Meniscus',
    position: new THREE.Vector3(0.85, 3.15, 2.05),
    target: new THREE.Vector3(0, 3.0, 0),
  },
};

const BURETTE_TOP_Y = 4.28; // 0.00 mL mark
const BURETTE_BOT_Y = 2.48; // 50.00 mL mark
const BURETTE_TIP_Y = 2.02;
const FLASK_BASE_Y = 0.34; // sits on top of magnetic stirrer plate


function createBuretteScaleTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 1024);

    // Volumetric 0 to 50 mL graduation marks printed on front of glass cylinder
    ctx.strokeStyle = 'rgba(241, 245, 249, 0.9)';
    ctx.fillStyle = 'rgba(248, 250, 252, 0.95)';
    ctx.font = 'bold 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';

    const topPad = 48;
    const span = 1024 - topPad * 2;
    for (let ml = 0; ml <= 50; ml += 1) {
      const y = topPad + (ml / 50) * span;
      const major = ml % 10 === 0;
      const med = ml % 5 === 0;
      const tickW = major ? 58 : med ? 38 : 22;
      ctx.lineWidth = major ? 3 : 1.5;
      ctx.beginPath();
      ctx.moveTo(96, y);
      ctx.lineTo(96 + tickW, y);
      ctx.stroke();

      if (major) {
        ctx.fillText(`${ml}`, 162, y);
      }
    }
    ctx.font = 'bold 16px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('mL', 162, 22);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

function drawPhMeterScreen(canvas: HTMLCanvasElement, ph: number, volMl: number) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  ctx.fillStyle = '#062c2b';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = '#14b8a6';
  ctx.lineWidth = 4;
  ctx.strokeRect(8, 8, canvas.width - 16, canvas.height - 16);

  ctx.fillStyle = '#5eead4';
  ctx.font = 'bold 22px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('DIGITAL pH METER', 22, 38);

  ctx.fillStyle = '#ccfbf1';
  ctx.font = 'bold 64px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(ph.toFixed(2), canvas.width - 26, 108);

  ctx.fillStyle = '#99f6e4';
  ctx.font = '600 22px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('pH', 24, 104);

  ctx.fillStyle = '#5eead4';
  ctx.font = '500 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
  ctx.fillText(`25.0 °C · V = ${volMl.toFixed(2)} mL`, 24, 150);
}

function buildErlenmeyerGlassGeometry(): THREE.LatheGeometry {
  // 250 mL Erlenmeyer flask profile around Y (0 at base)
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.46, 0.0),
    new THREE.Vector2(0.56, 0.04),
    new THREE.Vector2(0.58, 0.14),
    new THREE.Vector2(0.22, 0.96),
    new THREE.Vector2(0.18, 1.08),
    new THREE.Vector2(0.18, 1.38),
    new THREE.Vector2(0.22, 1.44),
  ];
  return new THREE.LatheGeometry(pts, 48);
}

function buildLiquidFlaskGeometry(fillFrac: number): THREE.LatheGeometry {
  // fillFrac in [0.18..0.78], computes smooth truncated cone matching inner flask walls
  const maxH = THREE.MathUtils.clamp(fillFrac, 0.16, 0.78);
  const topR = THREE.MathUtils.lerp(0.54, 0.24, (maxH - 0.1) / 0.85);
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.0, 0.025),
    new THREE.Vector2(0.44, 0.025),
    new THREE.Vector2(0.54, 0.06),
    new THREE.Vector2(0.555, 0.14),
    new THREE.Vector2(topR, maxH),
    new THREE.Vector2(0.0, maxH),
  ];
  return new THREE.LatheGeometry(pts, 40);
}

export function TitrationViewer3D({
  addedVolumeMl,
  analyteVolumeMl,
  currentPh,
  indicatorHex,
  indicatorOpacity,
  isDripping,
  dropTriggerCount,
}: TitrationViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('stand');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    addedVolumeMl,
    analyteVolumeMl,
    currentPh,
    indicatorHex,
    indicatorOpacity,
    isDripping,
    autoRotate,
  });
  propsRef.current = {
    addedVolumeMl,
    analyteVolumeMl,
    currentPh,
    indicatorHex,
    indicatorOpacity,
    isDripping,
    autoRotate,
  };

  const apiRef = useRef<{
    syncTitration: () => void;
    spawnDrop: () => void;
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
    camera.position.copy(CAMERA_PRESETS.stand.position);
    controls.target.copy(CAMERA_PRESETS.stand.target);

    // Studio Lab Lighting
    const hemi = new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.86);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5e8, 2.05);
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
    rimLight.position.set(-4.8, 4.0, -4.5);
    scene.add(rimLight);

    // Textures
    const benchTex = createBenchTexture(maxAniso);
    const scaleTex = createBuretteScaleTexture(maxAniso);
    const contactShadowTex = createContactShadowTexture();

    const meterCanvas = document.createElement('canvas');
    meterCanvas.width = 384;
    meterCanvas.height = 176;
    drawPhMeterScreen(meterCanvas, currentPh, addedVolumeMl);
    const meterScreenTex = new THREE.CanvasTexture(meterCanvas);
    meterScreenTex.colorSpace = THREE.SRGBColorSpace;
    meterScreenTex.anisotropy = maxAniso;

    // Shared PBR Materials
    const porcelainMat = new THREE.MeshPhysicalMaterial({
      color: 0xf1f5f9,
      roughness: 0.22,
      metalness: 0.02,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.9,
      roughness: 0.2,
    });
    const darkAnodizedMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.36,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xc59b45,
      metalness: 0.88,
      roughness: 0.24,
    });
    const ptfeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.35,
      metalness: 0.02,
    });
    const rubberMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      roughness: 0.85,
      metalness: 0.04,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.04,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      ior: 1.48,
      reflectivity: 0.95,
      envMapIntensity: 1.85,
      transparent: true,
      opacity: 0.21,
      depthWrite: false,
      side: THREE.FrontSide,
    });

    const apparatusGroup = new THREE.Group();
    scene.add(apparatusGroup);

    // 1. Benchtop & Contact Shadow
    const benchTop = new THREE.Mesh(
      new THREE.BoxGeometry(10.5, 0.26, 6.4),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.72,
        metalness: 0.08,
      })
    );
    benchTop.position.set(0.3, -0.13, 0);
    benchTop.receiveShadow = true;
    apparatusGroup.add(benchTop);

    const shadowDecal = new THREE.Mesh(
      new THREE.PlaneGeometry(6.8, 4.4),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    shadowDecal.rotation.x = -Math.PI / 2;
    shadowDecal.position.set(0.25, 0.004, 0);
    apparatusGroup.add(shadowDecal);

    // 2. White Porcelain Titration Stand Base & Stainless Steel Retort Rod
    const standBase = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.14, 1.85), porcelainMat);
    standBase.position.set(-0.22, 0.07, -0.05);
    standBase.castShadow = true;
    standBase.receiveShadow = true;
    apparatusGroup.add(standBase);

    const retortRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.055, 0.055, 4.55, 20),
      steelMat
    );
    retortRod.position.set(-1.12, 2.38, -0.36);
    retortRod.castShadow = true;
    apparatusGroup.add(retortRod);

    // Double Burette Clamp Arm holding the 50 mL burette at (0, y, 0)
    const clampBoss = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.24, 0.2), darkAnodizedMat);
    clampBoss.position.set(-1.12, 3.32, -0.36);
    apparatusGroup.add(clampBoss);

    const clampArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 1.18, 12),
      steelMat
    );
    clampArm.rotation.z = Math.PI / 2;
    clampArm.rotation.y = -0.31;
    clampArm.position.set(-0.58, 3.32, -0.18);
    clampArm.castShadow = true;
    apparatusGroup.add(clampArm);

    const clampRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.115, 0.022, 10, 28, Math.PI * 1.5),
      rubberMat
    );
    clampRing.rotation.x = Math.PI / 2;
    clampRing.rotation.z = Math.PI * 0.25;
    clampRing.position.set(0, 3.32, 0);
    apparatusGroup.add(clampRing);

    // 3. Magnetic Stirrer Plate (Centered at x = 0, z = 0 on Porcelain Stand)
    const stirrerBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.38, 0.2, 1.48),
      darkAnodizedMat
    );
    stirrerBody.position.set(0, 0.24, 0.06);
    stirrerBody.castShadow = true;
    stirrerBody.receiveShadow = true;
    apparatusGroup.add(stirrerBody);

    const stirrerTopPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.62, 0.03, 40),
      porcelainMat
    );
    stirrerTopPlate.position.set(0, FLASK_BASE_Y - 0.01, 0);
    stirrerTopPlate.receiveShadow = true;
    apparatusGroup.add(stirrerTopPlate);

    // Front Stirrer Knob + Green Power LED
    const stirKnob = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.06, 20), steelMat);
    stirKnob.rotation.x = Math.PI / 2;
    stirKnob.position.set(0.38, 0.23, 0.81);
    apparatusGroup.add(stirKnob);

    const stirLed = new THREE.Mesh(
      new THREE.SphereGeometry(0.022, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0x34d399 })
    );
    stirLed.position.set(-0.42, 0.23, 0.805);
    apparatusGroup.add(stirLed);

    // 4. 250 mL Erlenmeyer Flask, Spinning PTFE Stir Bar, & Dynamic Indicator Liquid
    const flaskGlass = new THREE.Mesh(buildErlenmeyerGlassGeometry(), glassMat);
    flaskGlass.position.set(0, FLASK_BASE_Y, 0);
    flaskGlass.renderOrder = 10;
    apparatusGroup.add(flaskGlass);

    const flaskLip = new THREE.Mesh(
      new THREE.TorusGeometry(0.21, 0.015, 10, 32),
      glassMat
    );
    flaskLip.rotation.x = Math.PI / 2;
    flaskLip.position.set(0, FLASK_BASE_Y + 1.44, 0);
    flaskLip.renderOrder = 10;
    apparatusGroup.add(flaskLip);

    const stirBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.032, 0.19, 8, 16), ptfeMat);
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0, FLASK_BASE_Y + 0.06, 0);
    apparatusGroup.add(stirBar);

    const liquidMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color(indicatorHex),
      roughness: 0.14,
      metalness: 0.02,
      clearcoat: 0.7,
      transparent: true,
      opacity: indicatorOpacity,
      depthWrite: false,
    });
    const liquidGroup = new THREE.Group();
    liquidGroup.position.set(0, FLASK_BASE_Y, 0);
    apparatusGroup.add(liquidGroup);

    let liquidMesh: THREE.Mesh | null = null;
    let lastFillKey = '';

    // 5. Graduated 50 mL Glass Burette, Liquid Column, & Rotating PTFE Stopcock
    const buretteBodyHeight = BURETTE_TOP_Y - BURETTE_BOT_Y + 0.28;
    const buretteGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.095, buretteBodyHeight, 32, 1, true),
      glassMat
    );
    buretteGlass.position.set(0, (BURETTE_TOP_Y + BURETTE_BOT_Y) * 0.5, 0);
    buretteGlass.renderOrder = 10;
    apparatusGroup.add(buretteGlass);

    // Tapered Capillary Tip below stopcock
    const buretteTip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.022, 0.36, 20, 1, true),
      glassMat
    );
    buretteTip.position.set(0, BURETTE_TIP_Y + 0.16, 0);
    buretteTip.renderOrder = 10;
    apparatusGroup.add(buretteTip);

    // Graduation markings cylinder overlay
    const buretteScale = new THREE.Mesh(
      new THREE.CylinderGeometry(0.097, 0.097, BURETTE_TOP_Y - BURETTE_BOT_Y + 0.16, 32, 1, true),
      new THREE.MeshBasicMaterial({
        map: scaleTex,
        transparent: true,
        depthWrite: false,
        side: THREE.DoubleSide,
      })
    );
    buretteScale.rotation.y = -Math.PI * 0.5;
    buretteScale.position.set(0, (BURETTE_TOP_Y + BURETTE_BOT_Y) * 0.5, 0);
    buretteScale.renderOrder = 11;
    apparatusGroup.add(buretteScale);

    // Burette Titrant Liquid Column
    const titrantLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.1,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const titrantColumn = new THREE.Mesh(
      new THREE.CylinderGeometry(0.082, 0.082, 1, 24),
      titrantLiquidMat
    );
    titrantColumn.renderOrder = 6;
    apparatusGroup.add(titrantColumn);

    const meniscusRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.076, 0.01, 10, 24),
      new THREE.MeshBasicMaterial({
        color: 0xbae6fd,
        transparent: true,
        opacity: 0.85,
      })
    );
    meniscusRing.rotation.x = Math.PI / 2;
    meniscusRing.renderOrder = 7;
    apparatusGroup.add(meniscusRing);

    // PTFE Stopcock Plug & Handle
    const stopcockHousing = new THREE.Mesh(
      new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16),
      ptfeMat
    );
    stopcockHousing.rotation.z = Math.PI / 2;
    stopcockHousing.position.set(0, BURETTE_BOT_Y - 0.12, 0);
    apparatusGroup.add(stopcockHousing);

    const stopcockHandle = new THREE.Group();
    stopcockHandle.position.set(0.13, BURETTE_BOT_Y - 0.12, 0);
    const handleBar = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.055, 0.24), darkAnodizedMat);
    const handleCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.05, 12), brassMat);
    handleCollar.rotation.z = Math.PI / 2;
    stopcockHandle.add(handleBar, handleCollar);
    apparatusGroup.add(stopcockHandle);

    // 6. Benchtop Digital pH Meter (Two-Tone Laboratory Console) & Stand-Mounted Glass Electrode
    const meterGroup = new THREE.Group();
    meterGroup.position.set(1.78, 0, -0.02);
    meterGroup.rotation.y = -0.22;
    apparatusGroup.add(meterGroup);

    const meterShellMat = new THREE.MeshPhysicalMaterial({
      color: 0xe2e8f0,
      roughness: 0.28,
      metalness: 0.06,
      clearcoat: 0.35,
      clearcoatRoughness: 0.22,
    });

    // Four rubber instrument feet raising chassis slightly off benchtop
    for (const [fx, fz] of [
      [-0.46, -0.34],
      [0.46, -0.34],
      [-0.46, 0.34],
      [0.46, 0.34],
    ]) {
      const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.055, 0.03, 14), rubberMat);
      foot.position.set(fx, 0.015, fz);
      meterGroup.add(foot);
    }

    const meterProfile = new THREE.Shape();
    meterProfile.moveTo(-0.42, 0.03);
    meterProfile.lineTo(0.42, 0.03);
    meterProfile.lineTo(0.42, 0.15);
    meterProfile.lineTo(0.02, 0.52);
    meterProfile.lineTo(-0.42, 0.52);
    meterProfile.closePath();

    const meterGeo = new THREE.ExtrudeGeometry(meterProfile, {
      depth: 1.08,
      bevelEnabled: true,
      bevelSize: 0.018,
      bevelThickness: 0.018,
      bevelSegments: 3,
    });
    meterGeo.translate(0, 0, -0.54);
    meterGeo.rotateY(-Math.PI / 2);

    const meterBody = new THREE.Mesh(meterGeo, meterShellMat);
    meterBody.castShadow = true;
    meterBody.receiveShadow = true;
    meterGroup.add(meterBody);

    // Dark side/base trim apron
    const meterApron = new THREE.Mesh(
      new THREE.BoxGeometry(1.13, 0.055, 0.89),
      darkAnodizedMat
    );
    meterApron.position.set(0, 0.055, 0);
    meterGroup.add(meterApron);

    // Exact slope angle & outward normal for flush screen placement on beveled face
    const slopeDy = 0.52 - 0.15; // 0.37
    const slopeDz = 0.42 - 0.02; // 0.40
    const slopeLen = Math.hypot(slopeDy, slopeDz);
    const slopeAngleX = -Math.atan2(slopeDz, slopeDy);
    const nY = slopeDz / slopeLen;
    const nZ = slopeDy / slopeLen;
    const midY = (0.52 + 0.15) * 0.5; // 0.335
    const midZ = (0.02 + 0.42) * 0.5; // 0.22
    const faceOffset = 0.018; // accounts for extrude bevel thickness

    const meterBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.94, 0.44, 0.016),
      darkAnodizedMat
    );
    meterBezel.position.set(0, midY + nY * (faceOffset + 0.008), midZ + nZ * (faceOffset + 0.008));
    meterBezel.rotation.x = slopeAngleX;
    meterGroup.add(meterBezel);

    const meterFace = new THREE.Mesh(
      new THREE.PlaneGeometry(0.86, 0.38),
      new THREE.MeshBasicMaterial({ map: meterScreenTex })
    );
    meterFace.position.set(0, midY + nY * (faceOffset + 0.018), midZ + nZ * (faceOffset + 0.018));
    meterFace.rotation.x = slopeAngleX;
    meterGroup.add(meterFace);

    // Tactile membrane buttons along lower front lip of pH meter
    const btnColors = [0x0ea5e9, 0x334155, 0x334155, 0x10b981];
    for (let i = 0; i < 4; i += 1) {
      const btn = new THREE.Mesh(
        new THREE.BoxGeometry(0.14, 0.045, 0.02),
        new THREE.MeshStandardMaterial({ color: btnColors[i], roughness: 0.45 })
      );
      btn.position.set(-0.27 + i * 0.18, 0.12, 0.442);
      meterGroup.add(btn);
    }

    // Top-deck BNC connector & strain-relief boot where probe cable terminates
    const bncMount = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.03, 18), darkAnodizedMat);
    bncMount.position.set(-0.22, 0.545, -0.22);
    meterGroup.add(bncMount);

    const bncJack = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.038, 0.075, 16), steelMat);
    bncJack.position.set(-0.22, 0.59, -0.22);
    meterGroup.add(bncJack);

    const bncBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.07, 14), rubberMat);
    bncBoot.position.set(-0.22, 0.655, -0.22);
    meterGroup.add(bncBoot);

    const bncTipAnchor = new THREE.Object3D();
    bncTipAnchor.position.set(-0.22, 0.688, -0.22);
    meterGroup.add(bncTipAnchor);

    // Right-side pH meter electrode stand & articulated holder arm (below burette tip, clear of flask lip)
    const elecStandBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.125, 0.055, 20),
      darkAnodizedMat
    );
    elecStandBase.position.set(1.16, 0.0275, -0.18);
    elecStandBase.castShadow = true;
    elecStandBase.receiveShadow = true;
    apparatusGroup.add(elecStandBase);

    const elecStandRod = new THREE.Mesh(
      new THREE.CylinderGeometry(0.026, 0.026, 1.94, 16),
      steelMat
    );
    elecStandRod.position.set(1.16, 0.99, -0.18);
    elecStandRod.castShadow = true;
    apparatusGroup.add(elecStandRod);

    const elecBoss = new THREE.Mesh(
      new THREE.CylinderGeometry(0.048, 0.048, 0.12, 16),
      darkAnodizedMat
    );
    elecBoss.position.set(1.16, 1.88, -0.18);
    apparatusGroup.add(elecBoss);

    const armStart = new THREE.Vector3(1.16, 1.88, -0.18);
    const armEnd = new THREE.Vector3(0.165, 1.88, -0.04);
    const armLen = armStart.distanceTo(armEnd);
    const elecArmPivot = new THREE.Group();
    elecArmPivot.position.copy(armStart).lerp(armEnd, 0.5);
    elecArmPivot.lookAt(armEnd);
    const elecArm = new THREE.Mesh(
      new THREE.CylinderGeometry(0.019, 0.019, armLen, 14),
      steelMat
    );
    elecArm.rotation.x = Math.PI / 2;
    elecArm.castShadow = true;
    elecArmPivot.add(elecArm);
    apparatusGroup.add(elecArmPivot);

    const elecHolderGrip = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.036, 0.075, 16),
      darkAnodizedMat
    );
    elecHolderGrip.position.set(0.161, 1.88, -0.04);
    elecHolderGrip.rotation.z = -0.085;
    apparatusGroup.add(elecHolderGrip);

    // Coaxial Combination Glass pH Electrode (tilted outward so top clears burette tip completely)
    const electrodeGroup = new THREE.Group();
    electrodeGroup.position.set(0.11, 1.28, -0.04);
    electrodeGroup.rotation.z = -0.085;
    apparatusGroup.add(electrodeGroup);

    const probeBody = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 1.28, 16), steelMat);
    electrodeGroup.add(probeBody);

    const probeCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.06, 16), ptfeMat);
    probeCollar.position.y = -0.58;
    electrodeGroup.add(probeCollar);

    const probeBulb = new THREE.Mesh(
      new THREE.SphereGeometry(0.03, 16, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0x38bdf8,
        roughness: 0.08,
        transparent: true,
        opacity: 0.78,
        clearcoat: 1.0,
      })
    );
    probeBulb.position.y = -0.665;
    electrodeGroup.add(probeBulb);

    const probeCap = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.03, 0.1, 16), darkAnodizedMat);
    probeCap.position.y = 0.69;
    electrodeGroup.add(probeCap);

    const probeStrainBoot = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.026, 0.07, 14), rubberMat);
    probeStrainBoot.position.y = 0.77;
    electrodeGroup.add(probeStrainBoot);

    const probeCableAnchor = new THREE.Object3D();
    probeCableAnchor.position.set(0, 0.8, 0);
    electrodeGroup.add(probeCableAnchor);

    // Compute exact world anchors for smooth bench-routed coaxial cable
    apparatusGroup.updateMatrixWorld(true);
    const cableStartWorld = new THREE.Vector3();
    const cableEndWorld = new THREE.Vector3();
    probeCableAnchor.getWorldPosition(cableStartWorld);
    bncTipAnchor.getWorldPosition(cableEndWorld);

    const probeCable = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          cableStartWorld,
          new THREE.Vector3(cableStartWorld.x + 0.08, cableStartWorld.y + 0.12, cableStartWorld.z - 0.05),
          new THREE.Vector3(0.68, 1.72, -0.22),
          new THREE.Vector3(1.06, 0.82, -0.34),
          new THREE.Vector3(1.36, 0.84, -0.3),
          new THREE.Vector3(cableEndWorld.x, cableEndWorld.y + 0.08, cableEndWorld.z - 0.03),
          cableEndWorld,
        ]),
        48,
        0.015,
        10,
        false
      ),
      rubberMat
    );
    probeCable.castShadow = true;
    apparatusGroup.add(probeCable);

    // 7. Falling Droplet Pool + Splash Ripple Ring
    const DROP_POOL = 6;
    const drops: Array<{ mesh: THREE.Mesh; active: boolean; y: number; vy: number }> = [];
    const dropGeo = new THREE.SphereGeometry(0.028, 12, 12);
    const dropMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.05,
      clearcoat: 1.0,
      transparent: true,
      opacity: 0.85,
    });
    for (let i = 0; i < DROP_POOL; i += 1) {
      const m = new THREE.Mesh(dropGeo, dropMat);
      m.visible = false;
      apparatusGroup.add(m);
      drops.push({ mesh: m, active: false, y: BURETTE_TIP_Y, vy: 0 });
    }

    const rippleMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const rippleRing = new THREE.Mesh(new THREE.RingGeometry(0.04, 0.075, 28), rippleMat);
    rippleRing.rotation.x = -Math.PI / 2;
    rippleRing.position.set(0, FLASK_BASE_Y + 0.35, 0);
    apparatusGroup.add(rippleRing);

    let liquidSurfaceY = FLASK_BASE_Y + 0.34;
    let ripplePhase = 0;

    const spawnDrop = () => {
      const slot = drops.find((d) => !d.active);
      if (!slot) return;
      slot.active = true;
      slot.y = BURETTE_TIP_Y - 0.03;
      slot.vy = -0.35;
      slot.mesh.position.set(0, slot.y, 0);
      slot.mesh.visible = true;
    };

    const syncTitration = () => {
      const {
        addedVolumeMl: vAdd,
        analyteVolumeMl: vAna,
        currentPh: phVal,
        indicatorHex: hex,
        indicatorOpacity: op,
      } = propsRef.current;

      // Update Burette Column Height (0 mL -> full to BURETTE_TOP_Y, 50 mL -> down to BURETTE_BOT_Y)
      const remainingFrac = THREE.MathUtils.clamp((50 - vAdd) / 50, 0.02, 1);
      const topY = BURETTE_BOT_Y + remainingFrac * (BURETTE_TOP_Y - BURETTE_BOT_Y);
      const colBottom = BURETTE_BOT_Y - 0.1;
      const colH = Math.max(0.08, topY - colBottom);
      titrantColumn.scale.set(1, colH, 1);
      titrantColumn.position.set(0, colBottom + colH * 0.5, 0);
      meniscusRing.position.set(0, topY, 0);

      // Update Flask Liquid Volume & Indicator Color
      const totalMl = vAna + vAdd;
      const fillFrac = 0.22 + ((totalMl - 20) / 65) * 0.44;
      const fillKey = fillFrac.toFixed(2);
      liquidSurfaceY = FLASK_BASE_Y + THREE.MathUtils.clamp(fillFrac, 0.16, 0.78);
      if (fillKey !== lastFillKey) {
        lastFillKey = fillKey;
        if (liquidMesh) {
          liquidGroup.remove(liquidMesh);
          liquidMesh.geometry.dispose();
        }
        liquidMesh = new THREE.Mesh(buildLiquidFlaskGeometry(fillFrac), liquidMat);
        liquidMesh.renderOrder = 5;
        liquidGroup.add(liquidMesh);
      }
      liquidMat.color.set(hex);
      liquidMat.opacity = op;

      // Update 3D Digital pH Meter LCD CanvasTexture
      drawPhMeterScreen(meterCanvas, phVal, vAdd);
      meterScreenTex.needsUpdate = true;
    };

    syncTitration();
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let transitionActive = false;
    let camTargetPos = CAMERA_PRESETS.stand.position.clone();
    let camTargetLook = CAMERA_PRESETS.stand.target.clone();
    let lastTime = performance.now();
    let dripAccum = 0;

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

        // Spin PTFE magnetic stir bar
        if (!prefersReducedMotion) {
          stirBar.rotation.y += delta * 9.5;
        }

        // Stopcock valve orientation & continuous drip stream when auto-titrating
        const dripping = propsRef.current.isDripping;
        const targetStopcockRot = dripping ? Math.PI * 0.5 : 0;
        stopcockHandle.rotation.x = THREE.MathUtils.damp(
          stopcockHandle.rotation.x,
          targetStopcockRot,
          14,
          delta
        );

        if (dripping && !prefersReducedMotion) {
          dripAccum += delta;
          if (dripAccum >= 0.16) {
            dripAccum = 0;
            spawnDrop();
          }
        }

        // Update falling droplets & surface splash ripple
        for (const d of drops) {
          if (!d.active) continue;
          d.vy -= 7.8 * delta;
          d.y += d.vy * delta;
          d.mesh.position.y = d.y;
          if (d.y <= liquidSurfaceY) {
            d.active = false;
            d.mesh.visible = false;
            ripplePhase = 1.0;
          }
        }

        if (ripplePhase > 0) {
          ripplePhase = Math.max(0, ripplePhase - delta * 2.6);
          const s = 1.0 + (1.0 - ripplePhase) * 3.2;
          rippleRing.position.y = liquidSurfaceY + 0.008;
          rippleRing.scale.set(s, s, 1);
          rippleMat.opacity = ripplePhase * 0.55;
        } else {
          rippleMat.opacity = 0;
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
      syncTitration,
      spawnDrop,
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
      syncTitration();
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
      scaleTex.dispose();
      meterScreenTex.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncTitration();
  }, [addedVolumeMl, analyteVolumeMl, currentPh, indicatorHex, indicatorOpacity]);

  const prevDropCountRef = useRef(dropTriggerCount);
  useEffect(() => {
    if (prevDropCountRef.current !== dropTriggerCount) {
      prevDropCountRef.current = dropTriggerCount;
      apiRef.current?.spawnDrop();
    }
  }, [dropTriggerCount]);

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
        aria-label="Interactive 3D burette, magnetic stirrer, Erlenmeyer flask, and digital pH meter"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              Added: {addedVolumeMl.toFixed(2)} mL · pH {currentPh.toFixed(2)}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="titration-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="titration-cam-preset"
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
            onClick={() => handlePresetClick('stand')}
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
