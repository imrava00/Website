import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface DistillationViewer3DProps {
  mixtureLabel: string;
  potTempC: number;
  headTempC: number;
  pressureMmHg: number;
  theoreticalPlates: number;
  fractionCollected: number;
  distillatePurity: number;
  potComposition: number;
  liquidHex: string;
  distillateHex: string;
  isBoiling: boolean;
}

type CameraPresetId = 'train' | 'column' | 'receiver' | 'console';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  train: {
    id: 'train',
    label: 'Full Train',
    position: new THREE.Vector3(0.15, 2.55, 6.05),
    target: new THREE.Vector3(0.05, 1.32, 0),
  },
  column: {
    id: 'column',
    label: 'Boiler & Column',
    position: new THREE.Vector3(-1.15, 1.92, 3.15),
    target: new THREE.Vector3(-1.2, 1.48, 0),
  },
  receiver: {
    id: 'receiver',
    label: 'Condenser & Receiver',
    position: new THREE.Vector3(0.25, 1.65, 3.2),
    target: new THREE.Vector3(0.15, 1.25, 0),
  },
  console: {
    id: 'console',
    label: 'Controller LCD',
    position: new THREE.Vector3(1.52, 1.42, 2.38),
    target: new THREE.Vector3(1.68, 0.56, 0.12),
  },
};


function createControllerScreen(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (
    headTempC: number,
    potTempC: number,
    pressureMmHg: number,
    distillatePurity: number,
    plates: number,
    mixtureLabel: string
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
    headTempC: number,
    potTempC: number,
    pressureMmHg: number,
    distillatePurity: number,
    plates: number,
    mixtureLabel: string
  ) => {
    if (!ctx) return;
    ctx.fillStyle = '#07131e';
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = '#1e3a52';
    ctx.lineWidth = 4;
    ctx.strokeRect(8, 8, 496, 304);

    ctx.fillStyle = '#0f273c';
    ctx.fillRect(12, 12, 488, 44);
    ctx.fillStyle = '#93c5fd';
    ctx.font = 'bold 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('STILL HEAD & VACUUM MONITOR', 24, 34);

    ctx.fillStyle = pressureMmHg < 740 ? '#38bdf8' : '#34d399';
    ctx.font = 'bold 14px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(pressureMmHg < 740 ? 'VACUUM' : '1 ATM', 486, 34);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 16px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('HEAD TEMP (T_head)', 24, 84);
    ctx.fillText('PRESSURE (P)', 290, 84);

    ctx.fillStyle = '#fb923c';
    ctx.font = 'bold 54px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${headTempC.toFixed(1)} °C`, 22, 140);

    ctx.fillStyle = '#38bdf8';
    ctx.fillText(`${pressureMmHg}`, 290, 140);
    ctx.font = 'bold 22px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('mmHg', 415, 148);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 196);
    ctx.lineTo(490, 196);
    ctx.stroke();

    ctx.fillStyle = '#e2e8f0';
    ctx.font = 'bold 22px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`T_pot: ${potTempC.toFixed(1)} °C`, 24, 232);
    ctx.fillStyle = '#34d399';
    ctx.fillText(`y_A: ${(distillatePurity * 100).toFixed(1)}%`, 290, 232);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '500 17px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${mixtureLabel.slice(0, 26)} · N = ${plates} plates`, 24, 280);

    texture.needsUpdate = true;
  };

  return { texture, update };
}

export function DistillationViewer3D(props: DistillationViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('train');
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
      fogNear: 14,
      fogFar: 30,
      fov: 35,
      minDistance: 1.6,
      maxDistance: 12.5,
      maxPolarAngle: Math.PI * 0.54,
      minPolarAngle: 0.12,
      autoRotateSpeed: 0.78,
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
    camera.position.copy(CAMERA_PRESETS.train.position);
    controls.target.copy(CAMERA_PRESETS.train.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.8));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 7.8, 5.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 22;
      keyLight.shadow.camera.left = -5;
      keyLight.shadow.camera.right = 5;
      keyLight.shadow.camera.top = 5;
      keyLight.shadow.camera.bottom = -5;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.85);
    rimLight.position.set(-4.5, 4.0, -3.5);
    scene.add(rimLight);

    // Benchtop
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(14, 0.4, 8),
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
      new THREE.PlaneGeometry(7.2, 3.8),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.82,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.1, 0.004, 0.05);
    scene.add(shadowPlane);

    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.48,
      metalness: 0.58,
    });
    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.9,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.05,
      metalness: 0.02,
      transmission: isSoftwareGl ? 0 : 0.85,
      transparent: true,
      opacity: isSoftwareGl ? 0.34 : 0.36,
      ior: 1.47,
      depthWrite: false,
    });

    // --- Support Retort Stands ---
    const potX = -1.25;
    const standLeft = new THREE.Group();
    const baseLeft = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.08, 0.85), darkMetalMat);
    baseLeft.position.set(potX, 0.04, -0.35);
    baseLeft.receiveShadow = true;
    standLeft.add(baseLeft);

    const rodLeft = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.95, 16), steelMat);
    rodLeft.position.set(potX, 1.52, -0.58);
    rodLeft.castShadow = true;
    standLeft.add(rodLeft);

    // Column bosshead clamp with rubber-lined ring collar
    const clampLeftArm = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.44), darkMetalMat);
    clampLeftArm.position.set(potX, 1.95, -0.36);
    standLeft.add(clampLeftArm);
    const clampLeftRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.15, 0.022, 10, 24),
      darkMetalMat
    );
    clampLeftRing.rotation.x = Math.PI / 2;
    clampLeftRing.position.set(potX, 1.95, 0);
    standLeft.add(clampLeftRing);
    scene.add(standLeft);

    // Condenser support stand (gripping condenser jacket cleanly around midpoint)
    const standMid = new THREE.Group();
    const baseMid = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.07, 0.72), darkMetalMat);
    baseMid.position.set(-0.22, 0.035, -0.35);
    baseMid.receiveShadow = true;
    standMid.add(baseMid);

    const rodMid = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 2.35, 16), steelMat);
    rodMid.position.set(-0.22, 1.2, -0.55);
    rodMid.castShadow = true;
    standMid.add(rodMid);

    const clampMidArm = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.06, 0.44), darkMetalMat);
    clampMidArm.position.set(-0.22, 2.0, -0.33);
    standMid.add(clampMidArm);
    scene.add(standMid);

    // --- Heating Mantle & Round-Bottom Boiling Flask (potX = -1.25) ---
    const mantleGroup = new THREE.Group();
    mantleGroup.position.set(potX, 0.08, 0);
    scene.add(mantleGroup);

    const mantleBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.56, 0.62, 0.54, 32),
      darkMetalMat
    );
    mantleBody.position.y = 0.27;
    mantleBody.castShadow = true;
    mantleGroup.add(mantleBody);

    const heaterGlowMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      emissive: 0xf97316,
      emissiveIntensity: 0.6,
      roughness: 0.4,
    });
    const heaterCoil = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.045, 12, 32), heaterGlowMat);
    heaterCoil.rotation.x = Math.PI / 2;
    heaterCoil.position.y = 0.54;
    mantleGroup.add(heaterCoil);

    const mantleLight = new THREE.PointLight(0xf97316, 0.9, 3.0);
    mantleLight.position.set(potX, 0.65, 0.15);
    scene.add(mantleLight);

    // Round-bottom boiling flask centered at (potX, 0.95, 0)
    const potCenterY = 0.95;
    const potRadius = 0.48;
    const potGlass = new THREE.Mesh(new THREE.SphereGeometry(potRadius, 32, 24), glassMat);
    potGlass.position.set(potX, potCenterY, 0);
    scene.add(potGlass);

    // Pot liquid hemisphere/sphere scaled with remaining pot volume
    const potLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      roughness: 0.12,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
    });
    const potLiquid = new THREE.Mesh(
      new THREE.SphereGeometry(potRadius - 0.03, 28, 20, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.58),
      potLiquidMat
    );
    potLiquid.position.set(potX, potCenterY, 0);
    scene.add(potLiquid);

    // Boiling bubbles inside pot
    const boilBubbleGeo = new THREE.SphereGeometry(0.02, 10, 10);
    const boilBubbleMat = new THREE.MeshBasicMaterial({
      color: 0xf8fafc,
      transparent: true,
      opacity: 0.82,
    });
    const boilBubbles: Array<{ mesh: THREE.Mesh; speed: number; r: number; ang: number; phase: number }> = [];
    for (let i = 0; i < 18; i += 1) {
      const bm = new THREE.Mesh(boilBubbleGeo, boilBubbleMat);
      scene.add(bm);
      boilBubbles.push({
        mesh: bm,
        speed: 0.75 + (i % 5) * 0.18,
        r: 0.06 + (i % 6) * 0.045,
        ang: i * 1.1,
        phase: (i * 0.19) % 1,
      });
    }

    // --- Vigreux Fractionating Column (potX, y = 1.42 .. 2.48) ---
    const colBottomY = 1.42;
    const colH = 1.06;
    const frostedJointMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.7,
      metalness: 0.05,
      transparent: true,
      opacity: 0.68,
    });

    // Ground-glass neck collar sealing boiling flask to column bottom
    const potNeckJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.155, 0.175, 0.14, 24),
      frostedJointMat
    );
    potNeckJoint.position.set(potX, colBottomY, 0);
    scene.add(potNeckJoint);

    const colGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.135, 0.135, colH, 24, 1, true),
      glassMat
    );
    colGlass.position.set(potX, colBottomY + colH / 2, 0);
    scene.add(colGlass);

    // Internal Vigreux packing rings (show up to 8 theoretical plate tiers)
    const vigreuxRings: THREE.Mesh[] = [];
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.25,
      metalness: 0.2,
      transparent: true,
      opacity: 0.7,
    });
    for (let i = 0; i < 8; i += 1) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.014, 10, 20), ringMat);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(potX, colBottomY + 0.1 + i * 0.12, 0);
      scene.add(ring);
      vigreuxRings.push(ring);
    }

    // Rising vapor particles ascending upward through the Vigreux column into the still head
    const vaporGeo = new THREE.SphereGeometry(0.026, 10, 10);
    const vaporMat = new THREE.MeshBasicMaterial({
      color: 0xf1f5f9,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
    });
    const columnVapors: Array<{ mesh: THREE.Mesh; phase: number; speed: number; r: number; ang: number }> = [];
    for (let i = 0; i < 14; i += 1) {
      const vm = new THREE.Mesh(vaporGeo, vaporMat);
      scene.add(vm);
      columnVapors.push({
        mesh: vm,
        phase: i / 14,
        speed: 0.55 + (i % 4) * 0.12,
        r: 0.02 + (i % 4) * 0.018,
        ang: i * 1.4,
      });
    }

    // Ground-glass collar between column and distillation still head
    const headJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.1, 24),
      frostedJointMat
    );
    headJoint.position.set(potX, 2.48, 0);
    scene.add(headJoint);

    // Still Head & Thermometer Probe at top of column (potX, y = 2.54)
    const headGlass = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.135, 0.28, 20, 1, true),
      glassMat
    );
    headGlass.position.set(potX, 2.62, 0);
    scene.add(headGlass);

    const headCap = new THREE.Mesh(
      new THREE.CylinderGeometry(0.11, 0.11, 0.06, 20),
      darkMetalMat
    );
    headCap.position.set(potX, 2.77, 0);
    scene.add(headCap);

    const thermoProbe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 0.56, 12),
      steelMat
    );
    thermoProbe.position.set(potX, 2.8, 0);
    scene.add(thermoProbe);

    // Seamless bent glass take-off neck connecting still-head core directly into condenser tube
    const startPt = new THREE.Vector3(potX + 0.22, 2.49, 0);
    const endPt = new THREE.Vector3(0.46, 1.56, 0);
    const condVec = new THREE.Vector3().subVectors(endPt, startPt);
    const condLen = condVec.length();
    const condDir = condVec.clone().normalize();
    const condMid = new THREE.Vector3().addVectors(startPt, endPt).multiplyScalar(0.5);
    const condQuat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), condDir);

    const headSideArmCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(potX, 2.58, 0),
      new THREE.Vector3(potX + 0.11, 2.56, 0),
      startPt.clone().addScaledVector(condDir, 0.02),
    ]);
    const headSideArm = new THREE.Mesh(
      new THREE.TubeGeometry(headSideArmCurve, 16, 0.044, 14, false),
      glassMat
    );
    scene.add(headSideArm);

    const stillToCondJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 0.09, 18),
      frostedJointMat
    );
    stillToCondJoint.position.copy(startPt);
    stillToCondJoint.quaternion.copy(condQuat);
    scene.add(stillToCondJoint);

    // --- Sloped Water-Jacketed Liebig Condenser ---
    const condenserGroup = new THREE.Group();
    condenserGroup.position.copy(condMid);
    condenserGroup.quaternion.copy(condQuat);
    scene.add(condenserGroup);

    // Inner vapor/condensate tube
    const innerTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.042, 0.042, condLen, 16, 1, true),
      glassMat
    );
    condenserGroup.add(innerTube);

    // Outer water cooling jacket with sealed glass end caps
    const jacketLen = condLen * 0.72;
    const outerJacket = new THREE.Mesh(
      new THREE.CylinderGeometry(0.115, 0.115, jacketLen, 22, 1, true),
      glassMat
    );
    condenserGroup.add(outerJacket);

    for (const endSign of [-1, 1]) {
      const jacketSeal = new THREE.Mesh(
        new THREE.TorusGeometry(0.078, 0.036, 10, 24),
        glassMat
      );
      jacketSeal.rotation.x = Math.PI / 2;
      jacketSeal.position.y = endSign * (jacketLen * 0.5);
      condenserGroup.add(jacketSeal);
    }

    // Clamp ring gripping the Liebig condenser jacket from standMid
    const condClampRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.124, 0.02, 10, 24),
      darkMetalMat
    );
    condClampRing.rotation.x = Math.PI / 2;
    condenserGroup.add(condClampRing);

    // Coolant water fill inside jacket
    const coolantMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.102, 0.102, jacketLen - 0.04, 20),
      new THREE.MeshPhysicalMaterial({
        color: 0x06b6d4,
        roughness: 0.15,
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );
    condenserGroup.add(coolantMesh);

    // Coolant water inlet (lower end +Y) & outlet (upper end -Y) nozzles + silicone hoses
    const coolantMat = new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.45 });
    const nozzleIn = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 10), glassMat);
    nozzleIn.rotation.x = Math.PI / 2;
    nozzleIn.position.set(0, jacketLen * 0.38, -0.16);
    condenserGroup.add(nozzleIn);

    const nozzleOut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.14, 10), glassMat);
    nozzleOut.rotation.x = Math.PI / 2;
    nozzleOut.position.set(0, -jacketLen * 0.38, -0.16);
    condenserGroup.add(nozzleOut);

    condenserGroup.updateMatrixWorld(true);
    const inPortWorld = new THREE.Vector3(0, jacketLen * 0.38, -0.22).applyMatrix4(condenserGroup.matrixWorld);
    const outPortWorld = new THREE.Vector3(0, -jacketLen * 0.38, -0.22).applyMatrix4(condenserGroup.matrixWorld);

    const coolantInHose = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          inPortWorld,
          new THREE.Vector3(inPortWorld.x + 0.05, inPortWorld.y - 0.55, -0.58),
          new THREE.Vector3(inPortWorld.x + 0.15, 0.06, -0.95),
        ]),
        20,
        0.016,
        8,
        false
      ),
      coolantMat
    );
    scene.add(coolantInHose);

    const coolantOutHose = new THREE.Mesh(
      new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          outPortWorld,
          new THREE.Vector3(outPortWorld.x - 0.04, outPortWorld.y - 0.72, -0.62),
          new THREE.Vector3(outPortWorld.x - 0.1, 0.06, -0.98),
        ]),
        20,
        0.016,
        8,
        false
      ),
      coolantMat
    );
    scene.add(coolantOutHose);

    // Animated condensate droplets & upper-end vapor wisps flowing FROM still head (-Y) DOWN TO receiver (+Y)
    const dropGeo = new THREE.SphereGeometry(0.022, 10, 10);
    const dropMat = new THREE.MeshBasicMaterial({ color: 0xe0f2fe });
    const condenserDrops: Array<{ mesh: THREE.Mesh; phase: number }> = [];
    for (let i = 0; i < 6; i += 1) {
      const dm = new THREE.Mesh(dropGeo, dropMat);
      condenserGroup.add(dm);
      condenserDrops.push({ mesh: dm, phase: i / 6 });
    }

    const condVapors: Array<{ mesh: THREE.Mesh; phase: number }> = [];
    for (let i = 0; i < 5; i += 1) {
      const vm = new THREE.Mesh(vaporGeo, vaporMat);
      condenserGroup.add(vm);
      condVapors.push({ mesh: vm, phase: i / 5 });
    }

    // --- Continuous Vacuum Take-off Adapter & Graduated Receiving Flask (x = 0.62) ---
    const recX = 0.62;
    const condToAdapterJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.056, 0.056, 0.09, 18),
      frostedJointMat
    );
    condToAdapterJoint.position.copy(endPt);
    condToAdapterJoint.quaternion.copy(condQuat);
    scene.add(condToAdapterJoint);

    // Curved glass bend connecting condenser exit directly down into receiving flask neck (y = 1.04)
    const adapterBendCurve = new THREE.CatmullRomCurve3([
      endPt.clone().addScaledVector(condDir, -0.02),
      new THREE.Vector3(recX - 0.04, 1.44, 0),
      new THREE.Vector3(recX, 1.24, 0),
      new THREE.Vector3(recX, 0.96, 0),
    ]);
    const adapterElbow = new THREE.Mesh(
      new THREE.TubeGeometry(adapterBendCurve, 22, 0.042, 14, false),
      glassMat
    );
    scene.add(adapterElbow);

    // Ground-glass joint sealing adapter into receiving flask neck
    const recNeckJoint = new THREE.Mesh(
      new THREE.CylinderGeometry(0.095, 0.088, 0.13, 20),
      frostedJointMat
    );
    recNeckJoint.position.set(recX, 1.04, 0);
    scene.add(recNeckJoint);

    // Angled glass vacuum take-off side arm on adapter
    const vacBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.18, 12), glassMat);
    vacBarb.rotation.z = -1.08;
    vacBarb.position.set(recX + 0.09, 1.28, -0.02);
    scene.add(vacBarb);

    // Drip falling from adapter drip-tip inside receiving flask
    const dripDrop = new THREE.Mesh(new THREE.SphereGeometry(0.022, 10, 10), dropMat);
    scene.add(dripDrop);

    // Lab support jack block under receiving flask
    const jackBlock = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.12, 0.72), darkMetalMat);
    jackBlock.position.set(recX, 0.06, 0);
    jackBlock.receiveShadow = true;
    scene.add(jackBlock);

    // Receiving Erlenmeyer-style flask (LatheGeometry)
    const flaskProfile = [
      new THREE.Vector2(0.01, 0),
      new THREE.Vector2(0.32, 0),
      new THREE.Vector2(0.34, 0.08),
      new THREE.Vector2(0.11, 0.68),
      new THREE.Vector2(0.11, 0.96),
    ];
    const recGlass = new THREE.Mesh(new THREE.LatheGeometry(flaskProfile, 28), glassMat);
    recGlass.position.set(recX, 0.12, 0);
    scene.add(recGlass);

    // Distillate liquid pool inside receiving flask
    const recLiquidMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.12,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    });
    const recLiquid = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.3, 0.48, 24),
      recLiquidMat
    );
    recLiquid.position.set(recX, 0.36, 0);
    recLiquid.visible = false;
    scene.add(recLiquid);

    // --- Digital Temperature & Vacuum Controller Console at (1.68, 0, 0.12) ---
    const consoleGroup = new THREE.Group();
    consoleGroup.position.set(1.68, 0, 0.12);
    scene.add(consoleGroup);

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
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.48 })
    );
    chassisMesh.castShadow = true;
    chassisMesh.receiveShadow = true;
    consoleGroup.add(chassisMesh);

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
    consoleGroup.add(bezelMesh);

    const screenApi = createControllerScreen(maxAniso);
    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.98, 0.6),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(0, midY + nY * 0.026, midZ + nZ * 0.026);
    screenPlane.rotation.x = slopeAngleX;
    consoleGroup.add(screenPlane);

    // Thermocouple & vacuum ports on console rear/side
    const thermoJack = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.07, 14), steelMat);
    thermoJack.position.set(-0.32, 0.9, -0.3);
    consoleGroup.add(thermoJack);

    const vacPort = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.034, 0.09, 14), steelMat);
    vacPort.rotation.z = Math.PI / 2;
    vacPort.position.set(-0.64, 0.38, -0.18);
    consoleGroup.add(vacPort);

    consoleGroup.updateMatrixWorld(true);
    const thermoJackWorld = new THREE.Vector3(-0.32, 0.935, -0.3).applyMatrix4(consoleGroup.matrixWorld);
    const vacPortWorld = new THREE.Vector3(-0.68, 0.38, -0.18).applyMatrix4(consoleGroup.matrixWorld);

    // Thermocouple sensor wire from still head top -> console top jack
    const sensorWireCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(potX, 3.08, 0),
      new THREE.Vector3(-0.62, 3.1, -0.38),
      new THREE.Vector3(0.65, 2.0, -0.45),
      new THREE.Vector3(thermoJackWorld.x, 1.15, thermoJackWorld.z - 0.08),
      thermoJackWorld,
    ]);
    const sensorWire = new THREE.Mesh(
      new THREE.TubeGeometry(sensorWireCurve, 38, 0.014, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.6 })
    );
    scene.add(sensorWire);

    // Vacuum line hose from adapter glass barb -> console side vacuum port
    const vacHoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(recX + 0.16, 1.32, -0.02),
      new THREE.Vector3(0.92, 1.12, -0.1),
      new THREE.Vector3(0.98, 0.56, -0.08),
      vacPortWorld,
    ]);
    const vacHose = new THREE.Mesh(
      new THREE.TubeGeometry(vacHoseCurve, 26, 0.022, 10, false),
      new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.65 })
    );
    scene.add(vacHose);

    const syncState = () => {
      const p = propsRef.current;

      potLiquidMat.color.set(p.liquidHex);
      recLiquidMat.color.set(p.distillateHex);

      // Show Vigreux rings matching theoretical plates [1..8]
      for (let i = 0; i < vigreuxRings.length; i += 1) {
        vigreuxRings[i].visible = i < p.theoreticalPlates;
      }

      // Scale pot volume subtly down as fractionCollected rises [0..0.7]
      const potScale = Math.max(0.45, 1.0 - p.fractionCollected * 0.55);
      potLiquid.scale.set(1, potScale, 1);

      // Scale receiving flask distillate level smoothly
      if (p.fractionCollected > 0.01) {
        recLiquid.visible = true;
        const recScale = Math.min(1.05, Math.max(0.08, p.fractionCollected / 0.7));
        recLiquid.scale.set(1 - recScale * 0.18, recScale, 1 - recScale * 0.18);
        recLiquid.position.y = 0.14 + recScale * 0.22;
      } else {
        recLiquid.visible = false;
      }

      // Mantle heater glow
      heaterGlowMat.emissiveIntensity = p.isBoiling ? 1.15 : 0.35;
      mantleLight.intensity = p.isBoiling ? 1.25 : 0.35;

      screenApi.update(
        p.headTempC,
        p.potTempC,
        p.pressureMmHg,
        p.distillatePurity,
        p.theoreticalPlates,
        p.mixtureLabel
      );
    };

    syncState();

    let camTargetPos = CAMERA_PRESETS.train.position.clone();
    let camTargetLook = CAMERA_PRESETS.train.target.clone();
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

        // Pot boiling bubbles
        for (let i = 0; i < boilBubbles.length; i += 1) {
          const b = boilBubbles[i];
          b.mesh.visible = p.isBoiling;
          if (p.isBoiling) {
            const cycle = (elapsed * b.speed + b.phase) % 1;
            const y = 0.56 + cycle * 0.42;
            const ang = b.ang + elapsed * 1.1;
            b.mesh.position.set(potX + Math.cos(ang) * b.r, y, Math.sin(ang) * b.r);
          }
        }

        // Vapor rising upward through Vigreux column into still head
        for (let i = 0; i < columnVapors.length; i += 1) {
          const v = columnVapors[i];
          v.mesh.visible = p.isBoiling;
          if (p.isBoiling) {
            const cycle = (elapsed * v.speed + v.phase) % 1;
            const y = 1.4 + cycle * 1.16;
            const ang = v.ang + elapsed * 1.8;
            v.mesh.position.set(potX + Math.cos(ang) * v.r, y, Math.sin(ang) * v.r);
            const s = 0.75 + Math.sin(cycle * Math.PI) * 0.45;
            v.mesh.scale.setScalar(s);
          }
        }

        // Condenser vapor wisps & condensate droplets flowing from still head (-Y) DOWN TO receiver (+Y)
        for (let i = 0; i < condVapors.length; i += 1) {
          const v = condVapors[i];
          v.mesh.visible = p.isBoiling;
          if (p.isBoiling) {
            const cycle = (elapsed * 0.65 + v.phase) % 1;
            const yLocal = -condLen * 0.46 + cycle * (condLen * 0.5);
            v.mesh.position.set(0, yLocal, 0);
            v.mesh.scale.setScalar(1.0 - cycle * 0.55);
          }
        }

        for (let i = 0; i < condenserDrops.length; i += 1) {
          const d = condenserDrops[i];
          d.mesh.visible = p.isBoiling;
          if (p.isBoiling) {
            const cycle = (elapsed * 0.44 + d.phase) % 1;
            const yLocal = -condLen * 0.36 + cycle * (condLen * 0.82);
            d.mesh.position.set(0, yLocal, 0);
          }
        }

        // Drip falling from adapter drip-tip inside receiving flask neck down into liquid pool
        dripDrop.visible = p.isBoiling;
        if (p.isBoiling) {
          const dripCycle = (elapsed * 1.15) % 1;
          dripDrop.position.set(recX, 0.94 - dripCycle * 0.54, 0);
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
      screenApi.texture.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncState();
  }, [
    props.mixtureLabel,
    props.potTempC,
    props.headTempC,
    props.pressureMmHg,
    props.theoreticalPlates,
    props.fractionCollected,
    props.distillatePurity,
    props.potComposition,
    props.liquidHex,
    props.distillateHex,
    props.isBoiling,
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
        aria-label="Interactive 3D fractional and vacuum distillation apparatus with heating mantle, Vigreux column, Liebig condenser, and receiving flask"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              T_head = {props.headTempC.toFixed(1)} °C · P = {props.pressureMmHg} mmHg
            </p>
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="distill-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="distill-cam-preset"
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
            onClick={() => handlePresetClick('train')}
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
