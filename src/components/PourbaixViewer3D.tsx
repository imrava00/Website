import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';
import {
  evaluatePourbaixPoint,
  type PourbaixMetalPreset,
  type PourbaixPointEval,
  waterLineH2,
  waterLineO2,
} from '../utils/pourbaixEngine';

export interface PourbaixViewer3DProps {
  preset: PourbaixMetalPreset;
  ph: number;
  eSheV: number;
  log10Activity: number;
  tempK: number;
  pointEval: PourbaixPointEval;
}

type CameraPresetId = 'overview' | 'hull' | 'topdown' | 'specimen';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  overview: {
    id: 'overview',
    label: 'Stage Overview',
    position: new THREE.Vector3(2.95, 3.65, 5.15),
    target: new THREE.Vector3(0.42, 0.88, 0.05),
  },
  hull: {
    id: 'hull',
    label: '3D Energy Hull',
    position: new THREE.Vector3(-0.35, 3.1, 4.1),
    target: new THREE.Vector3(-0.55, 0.82, 0.0),
  },
  topdown: {
    id: 'topdown',
    label: 'Top-Down Diagram',
    position: new THREE.Vector3(-0.55, 5.2, 0.42),
    target: new THREE.Vector3(-0.55, 0.4, 0.0),
  },
  specimen: {
    id: 'specimen',
    label: 'Specimen Cell',
    position: new THREE.Vector3(3.85, 1.95, 2.35),
    target: new THREE.Vector3(2.48, 0.95, 0.05),
  },
};

const MAP_WIDTH = 3.5; // X span for pH 0..14
const MAP_DEPTH = 3.0; // Z span for E -2.0..+2.0 V
const MAP_CENTER_X = -0.55;
const MAP_CENTER_Z = 0.0;
const BASE_Y = 0.14;
const HULL_OFFSET_Y = 0.34;
const HULL_MAX_HEIGHT = 1.52;
const GRID_NX = 64;
const GRID_NZ = 64;

const E_MIN = -2.0;
const E_MAX = 2.0;
const PH_MIN = 0.0;
const PH_MAX = 14.0;

// Module-scope reusable scratch objects (zero per-frame GC)
const tmpColor = new THREE.Color();
const tmpScaleVec = new THREE.Vector3();

function phToX(ph: number): number {
  return MAP_CENTER_X - MAP_WIDTH / 2 + ((ph - PH_MIN) / (PH_MAX - PH_MIN)) * MAP_WIDTH;
}

function eToZ(eV: number): number {
  // E = +2.0 V at back (-Z), E = -2.0 V at front (+Z)
  return MAP_CENTER_Z + MAP_DEPTH / 2 - ((eV - E_MIN) / (E_MAX - E_MIN)) * MAP_DEPTH;
}

function createTextLabelSprite(
  text: string,
  color: string,
  maxAniso: number,
  fontSize = 36
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 256, 96);
    ctx.font = `600 ${fontSize}px "CMU Serif", "KaTeX_Main", Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    ctx.fillText(text, 128, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.72, 0.27, 1);
  return sprite;
}

interface IonParticle {
  mesh: THREE.Mesh;
  angle: number;
  speed: number;
  radialPhase: number;
  yOffset: number;
}

export function PourbaixViewer3D({
  preset,
  ph,
  eSheV,
  log10Activity,
  tempK,
  pointEval,
}: PourbaixViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('overview');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    preset,
    ph,
    eSheV,
    log10Activity,
    tempK,
    pointEval,
    autoRotate,
  });
  propsRef.current = {
    preset,
    ph,
    eSheV,
    log10Activity,
    tempK,
    pointEval,
    autoRotate,
  };

  const apiRef = useRef<{
    rebuildDiagram: () => void;
    updateCursorAndSpecimen: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1220,
      fogNear: 12,
      fogFar: 28,
      minDistance: 2.2,
      maxDistance: 12.5,
      maxPolarAngle: Math.PI * 0.49,
      minPolarAngle: 0.08,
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

    camera.position.copy(CAMERA_PRESETS.overview.position);
    controls.target.copy(CAMERA_PRESETS.overview.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.85));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.15);
    keyLight.position.set(4.5, 7.6, 4.8);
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

    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.9);
    rimLight.position.set(-4.5, 3.6, -4.0);
    scene.add(rimLight);

    // Benchtop & Contact Shadows
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12.5, 0.4, 8.5),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.8,
        metalness: 0.08,
      })
    );
    bench.position.set(0.3, -0.2, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    const mapShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 3.8),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    mapShadow.rotation.x = -Math.PI / 2;
    mapShadow.position.set(MAP_CENTER_X, 0.004, MAP_CENTER_Z);
    scene.add(mapShadow);

    const cellShadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.9, 1.9),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.78,
      })
    );
    cellShadow.rotation.x = -Math.PI / 2;
    cellShadow.position.set(2.48, 0.004, 0.05);
    scene.add(cellShadow);

    // Pedestal Frame for Pourbaix Landscape
    const plinth = new THREE.Mesh(
      new THREE.BoxGeometry(MAP_WIDTH + 0.24, BASE_Y, MAP_DEPTH + 0.24),
      new THREE.MeshStandardMaterial({
        color: 0x162032,
        roughness: 0.55,
        metalness: 0.35,
      })
    );
    plinth.position.set(MAP_CENTER_X, BASE_Y / 2, MAP_CENTER_Z);
    plinth.receiveShadow = true;
    scene.add(plinth);

    // Grid lines on base floor
    const gridHelper = new THREE.Group();
    const gridLineMat = new THREE.LineBasicMaterial({
      color: 0x475569,
      transparent: true,
      opacity: 0.45,
    });
    for (let phTick = 0; phTick <= 14; phTick += 2) {
      const x = phToX(phTick);
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(x, BASE_Y + 0.004, eToZ(E_MIN)),
        new THREE.Vector3(x, BASE_Y + 0.004, eToZ(E_MAX)),
      ]);
      gridHelper.add(new THREE.Line(g, gridLineMat));
      const lbl = createTextLabelSprite(
        phTick === 0 ? 'pH 0' : phTick === 14 ? '14' : `${phTick}`,
        '#94a3b8',
        maxAniso,
        32
      );
      lbl.position.set(x, BASE_Y + 0.05, eToZ(E_MIN) + 0.24);
      gridHelper.add(lbl);
    }
    for (let eTick = -2; eTick <= 2; eTick += 1) {
      const z = eToZ(eTick);
      const g = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(phToX(PH_MIN), BASE_Y + 0.004, z),
        new THREE.Vector3(phToX(PH_MAX), BASE_Y + 0.004, z),
      ]);
      gridHelper.add(new THREE.Line(g, gridLineMat));
      const lbl = createTextLabelSprite(
        `${eTick > 0 ? `+${eTick}` : eTick} V`,
        '#94a3b8',
        maxAniso,
        30
      );
      lbl.position.set(phToX(PH_MIN) - 0.35, BASE_Y + 0.05, z);
      gridHelper.add(lbl);
    }
    const zAxisTitle = createTextLabelSprite('E (V vs SHE)', '#cbd5e1', maxAniso, 28);
    zAxisTitle.position.set(phToX(PH_MIN) - 0.56, BASE_Y + 0.28, MAP_CENTER_Z);
    gridHelper.add(zAxisTitle);
    const xAxisTitle = createTextLabelSprite('pH (0 - 14)', '#cbd5e1', maxAniso, 28);
    xAxisTitle.position.set(MAP_CENTER_X, BASE_Y + 0.05, eToZ(E_MIN) + 0.45);
    gridHelper.add(xAxisTitle);
    scene.add(gridHelper);

    // Vertical energy axis post at back-left corner
    const postMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.4,
      metalness: 0.6,
    });
    const energyPost = new THREE.Mesh(
      new THREE.CylinderGeometry(0.018, 0.018, HULL_MAX_HEIGHT + 0.35, 12),
      postMat
    );
    energyPost.position.set(phToX(0), BASE_Y + (HULL_MAX_HEIGHT + 0.35) / 2, eToZ(2.0));
    scene.add(energyPost);
    const energyTitle = createTextLabelSprite('-Phi (kJ/mol)', '#93c5fd', maxAniso, 26);
    energyTitle.position.set(phToX(0) - 0.1, BASE_Y + HULL_MAX_HEIGHT + 0.46, eToZ(2.0));
    scene.add(energyTitle);

    // Pre-allocated BufferGeometries for Base Floor Map & 3D Stability Hull
    const vertCount = (GRID_NX + 1) * (GRID_NZ + 1);
    const basePositions = new Float32Array(vertCount * 3);
    const baseColors = new Float32Array(vertCount * 3);
    const hullPositions = new Float32Array(vertCount * 3);
    const hullColors = new Float32Array(vertCount * 3);
    const indices: number[] = [];

    for (let ix = 0; ix <= GRID_NX; ix += 1) {
      const phVal = PH_MIN + (ix / GRID_NX) * (PH_MAX - PH_MIN);
      const x = phToX(phVal);
      for (let iz = 0; iz <= GRID_NZ; iz += 1) {
        const eVal = E_MIN + (iz / GRID_NZ) * (E_MAX - E_MIN);
        const z = eToZ(eVal);
        const vIdx = ix * (GRID_NZ + 1) + iz;
        basePositions[vIdx * 3] = x;
        basePositions[vIdx * 3 + 1] = BASE_Y + 0.012;
        basePositions[vIdx * 3 + 2] = z;

        hullPositions[vIdx * 3] = x;
        hullPositions[vIdx * 3 + 1] = HULL_OFFSET_Y;
        hullPositions[vIdx * 3 + 2] = z;
      }
    }

    for (let ix = 0; ix < GRID_NX; ix += 1) {
      for (let iz = 0; iz < GRID_NZ; iz += 1) {
        const a = ix * (GRID_NZ + 1) + iz;
        const b = (ix + 1) * (GRID_NZ + 1) + iz;
        const c = (ix + 1) * (GRID_NZ + 1) + (iz + 1);
        const d = ix * (GRID_NZ + 1) + (iz + 1);
        indices.push(a, d, b);
        indices.push(b, d, c);
      }
    }

    const baseGeo = new THREE.BufferGeometry();
    baseGeo.setAttribute('position', new THREE.BufferAttribute(basePositions, 3));
    baseGeo.setAttribute('color', new THREE.BufferAttribute(baseColors, 3));
    baseGeo.setIndex(indices);
    baseGeo.computeVertexNormals();

    const baseMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.72,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    scene.add(baseMesh);

    const hullGeo = new THREE.BufferGeometry();
    hullGeo.setAttribute('position', new THREE.BufferAttribute(hullPositions, 3));
    hullGeo.setAttribute('color', new THREE.BufferAttribute(hullColors, 3));
    hullGeo.setIndex(indices);

    const hullMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.32,
      metalness: 0.18,
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      flatShading: false,
    });
    const hullMesh = new THREE.Mesh(hullGeo, hullMat);
    hullMesh.castShadow = true;
    scene.add(hullMesh);

    // Phase boundary wireframe lines on the 3D hull
    const boundaryLineMat = new THREE.LineBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.78,
    });
    const boundaryLineGeo = new THREE.BufferGeometry();
    const boundaryLines = new THREE.LineSegments(boundaryLineGeo, boundaryLineMat);
    scene.add(boundaryLines);

    // Water stability window lines (H2 line + O2 line) on base & hull
    const h2LineGeo = new THREE.BufferGeometry();
    const o2LineGeo = new THREE.BufferGeometry();
    const h2BaseGeo = new THREE.BufferGeometry();
    const o2BaseGeo = new THREE.BufferGeometry();
    const h2Mat = new THREE.LineBasicMaterial({ color: 0x38bdf8 });
    const o2Mat = new THREE.LineBasicMaterial({ color: 0xfbbf24 });
    scene.add(new THREE.Line(h2LineGeo, h2Mat));
    scene.add(new THREE.Line(o2LineGeo, o2Mat));
    scene.add(new THREE.Line(h2BaseGeo, h2Mat));
    scene.add(new THREE.Line(o2BaseGeo, o2Mat));

    // Active (pH, E) Cursor Probe Pin & Ring
    const probeGroup = new THREE.Group();
    scene.add(probeGroup);

    const probePinMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      emissive: 0x38bdf8,
      emissiveIntensity: 0.65,
      roughness: 0.25,
    });
    const probeStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.014, 0.014, 1.0, 12),
      probePinMat
    );
    probeGroup.add(probeStem);

    const probeSphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 20, 20),
      new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 0.8,
        roughness: 0.2,
      })
    );
    probeGroup.add(probeSphere);

    const probeRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.11, 0.015, 10, 28),
      new THREE.MeshBasicMaterial({ color: 0xf8fafc })
    );
    probeRing.rotation.x = Math.PI / 2;
    probeGroup.add(probeRing);

    // --- Right-Side 3D Electrochemical Specimen Immersion Cell at (2.48, 0, 0.05) ---
    const cellGroup = new THREE.Group();
    cellGroup.position.set(2.48, 0, 0.05);
    scene.add(cellGroup);

    const cellPedestal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.8, 0.14, 36),
      new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.45 })
    );
    cellPedestal.position.set(0, 0.07, 0);
    cellPedestal.receiveShadow = true;
    cellGroup.add(cellPedestal);

    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.06,
      metalness: 0.02,
      transmission: 0.86,
      transparent: true,
      opacity: 0.34,
      ior: 1.47,
    });

    const beakerWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.64, 0.64, 1.52, 36, 1, true),
      glassMat
    );
    beakerWall.position.set(0, 0.91, 0);
    cellGroup.add(beakerWall);

    const beakerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.64, 0.64, 0.04, 36), glassMat);
    beakerBase.position.set(0, 0.16, 0);
    cellGroup.add(beakerBase);

    const beakerRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.64, 0.022, 12, 36),
      glassMat
    );
    beakerRim.rotation.x = Math.PI / 2;
    beakerRim.position.set(0, 1.67, 0);
    cellGroup.add(beakerRim);

    const electrolyteMat = new THREE.MeshPhysicalMaterial({
      color: 0xbae6fd,
      roughness: 0.14,
      transmission: 0.58,
      transparent: true,
      opacity: 0.42,
      ior: 1.333,
    });
    const electrolyteMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.6, 0.6, 1.12, 32),
      electrolyteMat
    );
    electrolyteMesh.position.set(0, 0.74, 0);
    cellGroup.add(electrolyteMesh);

    // Top Electrode Holder Bar + Pt Counter Rod + Reference Electrode
    const bridgeBar = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.07, 0.14),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.5 })
    );
    bridgeBar.position.set(0, 1.76, 0);
    cellGroup.add(bridgeBar);

    const ptWire = new THREE.Mesh(
      new THREE.CylinderGeometry(0.016, 0.016, 1.15, 12),
      new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.92, roughness: 0.18 })
    );
    ptWire.position.set(-0.36, 1.18, 0);
    cellGroup.add(ptWire);

    const refTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.022, 1.12, 16),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.35 })
    );
    refTube.position.set(0.36, 1.2, 0);
    cellGroup.add(refTube);

    // Working Metal Specimen Coupon in Center of Cell
    const couponGroup = new THREE.Group();
    couponGroup.position.set(0, 0.82, 0);
    cellGroup.add(couponGroup);

    const suspensionStem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.02, 0.02, 0.74, 12),
      new THREE.MeshStandardMaterial({ color: 0xcbd5e1, metalness: 0.85, roughness: 0.25 })
    );
    suspensionStem.position.set(0, 0.57, 0);
    couponGroup.add(suspensionStem);

    const couponMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const couponCore = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.54, 0.075), couponMat);
    couponCore.castShadow = true;
    couponGroup.add(couponCore);

    const patinaMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.55,
      metalness: 0.18,
      transparent: true,
      opacity: 0.86,
    });
    const patinaShell = new THREE.Mesh(new THREE.BoxGeometry(0.368, 0.568, 0.1), patinaMat);
    patinaShell.visible = false;
    couponGroup.add(patinaShell);

    // Animated Dissolved Ion Spheres (Corrosion) & Gas Bubbles (H2 / O2)
    const ionParticles: IonParticle[] = [];
    const ionGeo = new THREE.SphereGeometry(0.028, 10, 10);
    const ionMat = new THREE.MeshStandardMaterial({
      color: 0xf43f5e,
      emissive: 0xe11d48,
      emissiveIntensity: 0.45,
      roughness: 0.25,
    });
    for (let i = 0; i < 18; i += 1) {
      const m = new THREE.Mesh(ionGeo, ionMat);
      m.visible = false;
      cellGroup.add(m);
      ionParticles.push({
        mesh: m,
        angle: (i / 18) * Math.PI * 2,
        speed: 0.34 + ((i * 11) % 7) * 0.04,
        radialPhase: (i * 0.29) % 1,
        yOffset: 0.48 + ((i * 13) % 10) * 0.06,
      });
    }

    const gasBubbles: IonParticle[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.02, 8, 8);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.1,
      transmission: 0.82,
      transparent: true,
      opacity: 0.78,
    });
    for (let i = 0; i < 18; i += 1) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      m.visible = false;
      cellGroup.add(m);
      gasBubbles.push({
        mesh: m,
        angle: (i / 18) * Math.PI * 2,
        speed: 0.52 + ((i * 17) % 9) * 0.04,
        radialPhase: 0.12 + ((i * 7) % 6) * 0.05,
        yOffset: 0.45,
      });
    }

    // Track normalization scale of current surface so probe Y stays aligned
    let maxReliefScale = 240;
    const gridDomIds = new Array<string>(vertCount);

    const reliefToWorldY = (reliefKj: number) =>
      HULL_OFFSET_Y + Math.min(1.0, reliefKj / Math.max(80, maxReliefScale)) * HULL_MAX_HEIGHT;

    const rebuildDiagram = () => {
      const p = propsRef.current;
      const evalGrid = new Array<PourbaixPointEval>(vertCount);
      let maxRel = 80;

      for (let ix = 0; ix <= GRID_NX; ix += 1) {
        const phVal = PH_MIN + (ix / GRID_NX) * (PH_MAX - PH_MIN);
        for (let iz = 0; iz <= GRID_NZ; iz += 1) {
          const eVal = E_MIN + (iz / GRID_NZ) * (E_MAX - E_MIN);
          const vIdx = ix * (GRID_NZ + 1) + iz;
          const res = evaluatePourbaixPoint(p.preset, phVal, eVal, p.log10Activity, p.tempK);
          evalGrid[vIdx] = res;
          gridDomIds[vIdx] = res.dominant.id;
          if (res.stabilityReliefKj > maxRel) maxRel = res.stabilityReliefKj;
        }
      }
      maxReliefScale = maxRel;

      const hullPosAttr = hullGeo.getAttribute('position') as THREE.BufferAttribute;
      const hullColAttr = hullGeo.getAttribute('color') as THREE.BufferAttribute;
      const baseColAttr = baseGeo.getAttribute('color') as THREE.BufferAttribute;

      for (let vIdx = 0; vIdx < vertCount; vIdx += 1) {
        const res = evalGrid[vIdx];
        const yHull = reliefToWorldY(res.stabilityReliefKj);
        hullPosAttr.setY(vIdx, yHull);

        tmpColor.set(res.dominant.colorHex);
        hullColAttr.setXYZ(vIdx, tmpColor.r, tmpColor.g, tmpColor.b);

        // Desaturated/darker base map color for contrast
        baseColAttr.setXYZ(vIdx, tmpColor.r * 0.72, tmpColor.g * 0.72, tmpColor.b * 0.72);
      }

      hullPosAttr.needsUpdate = true;
      hullColAttr.needsUpdate = true;
      baseColAttr.needsUpdate = true;
      hullGeo.computeVertexNormals();

      // Build crisp boundary ridge lines where dominant phase changes
      const ridgePoints: number[] = [];
      for (let ix = 0; ix < GRID_NX; ix += 1) {
        for (let iz = 0; iz < GRID_NZ; iz += 1) {
          const a = ix * (GRID_NZ + 1) + iz;
          const b = (ix + 1) * (GRID_NZ + 1) + iz;
          const d = ix * (GRID_NZ + 1) + (iz + 1);
          if (gridDomIds[a] !== gridDomIds[b]) {
            const mx = (hullPosAttr.getX(a) + hullPosAttr.getX(b)) * 0.5;
            const my = (hullPosAttr.getY(a) + hullPosAttr.getY(b)) * 0.5 + 0.012;
            const mz = (hullPosAttr.getZ(a) + hullPosAttr.getZ(b)) * 0.5;
            ridgePoints.push(mx, my, mz - (MAP_DEPTH / GRID_NZ) * 0.5);
            ridgePoints.push(mx, my, mz + (MAP_DEPTH / GRID_NZ) * 0.5);
          }
          if (gridDomIds[a] !== gridDomIds[d]) {
            const mx = (hullPosAttr.getX(a) + hullPosAttr.getX(d)) * 0.5;
            const my = (hullPosAttr.getY(a) + hullPosAttr.getY(d)) * 0.5 + 0.012;
            const mz = (hullPosAttr.getZ(a) + hullPosAttr.getZ(d)) * 0.5;
            ridgePoints.push(mx - (MAP_WIDTH / GRID_NX) * 0.5, my, mz);
            ridgePoints.push(mx + (MAP_WIDTH / GRID_NX) * 0.5, my, mz);
          }
        }
      }
      boundaryLineGeo.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(ridgePoints, 3)
      );

      // Update Water Window Curves on Hull & Base
      const h2HullPts: THREE.Vector3[] = [];
      const o2HullPts: THREE.Vector3[] = [];
      const h2BasePts: THREE.Vector3[] = [];
      const o2BasePts: THREE.Vector3[] = [];
      for (let i = 0; i <= 56; i += 1) {
        const phVal = PH_MIN + (i / 56) * (PH_MAX - PH_MIN);
        const eH2 = Math.max(E_MIN, Math.min(E_MAX, waterLineH2(phVal, p.tempK)));
        const eO2 = Math.max(E_MIN, Math.min(E_MAX, waterLineO2(phVal, p.tempK)));
        const resH2 = evaluatePourbaixPoint(p.preset, phVal, eH2, p.log10Activity, p.tempK);
        const resO2 = evaluatePourbaixPoint(p.preset, phVal, eO2, p.log10Activity, p.tempK);
        const x = phToX(phVal);
        h2HullPts.push(new THREE.Vector3(x, reliefToWorldY(resH2.stabilityReliefKj) + 0.018, eToZ(eH2)));
        o2HullPts.push(new THREE.Vector3(x, reliefToWorldY(resO2.stabilityReliefKj) + 0.018, eToZ(eO2)));
        h2BasePts.push(new THREE.Vector3(x, BASE_Y + 0.02, eToZ(eH2)));
        o2BasePts.push(new THREE.Vector3(x, BASE_Y + 0.02, eToZ(eO2)));
      }
      h2LineGeo.setFromPoints(h2HullPts);
      o2LineGeo.setFromPoints(o2HullPts);
      h2BaseGeo.setFromPoints(h2BasePts);
      o2BaseGeo.setFromPoints(o2BasePts);
    };

    const updateCursorAndSpecimen = () => {
      const p = propsRef.current;
      const x = phToX(p.ph);
      const z = eToZ(p.eSheV);
      const yHull = reliefToWorldY(p.pointEval.stabilityReliefKj);

      probeGroup.position.set(x, 0, z);
      const stemBottom = BASE_Y + 0.012;
      const stemTop = yHull + 0.24;
      const stemLen = Math.max(0.1, stemTop - stemBottom);
      probeStem.scale.set(1, stemLen, 1);
      probeStem.position.set(0, stemBottom + stemLen / 2, 0);
      probeSphere.position.set(0, yHull + 0.26, 0);
      probeRing.position.set(0, yHull + 0.018, 0);
      (probeRing.material as THREE.MeshBasicMaterial).color.set(p.pointEval.dominant.colorHex);

      // Update Working Specimen Appearance based on Regime
      const regime = p.pointEval.dominant.regime;
      couponMat.color.set(p.preset.metalHex);
      if (regime === 'immunity') {
        couponMat.metalness = 0.92;
        couponMat.roughness = 0.16;
        couponCore.scale.set(1, 1, 1);
        patinaShell.visible = false;
        electrolyteMat.color.setHex(0xbae6fd);
        electrolyteMat.opacity = 0.36;
      } else if (regime === 'passivation') {
        couponMat.metalness = 0.78;
        couponMat.roughness = 0.32;
        couponCore.scale.set(1, 1, 1);
        patinaShell.visible = true;
        patinaMat.color.set(p.pointEval.dominant.colorHex);
        electrolyteMat.color.setHex(0xd1fae5);
        electrolyteMat.opacity = 0.38;
      } else {
        // Corrosion: etched narrower metal + tinted ion solution
        couponMat.metalness = 0.45;
        couponMat.roughness = 0.68;
        couponCore.scale.set(0.84, 0.94, 0.78);
        patinaShell.visible = false;
        ionMat.color.set(p.pointEval.dominant.colorHex);
        ionMat.emissive.set(p.pointEval.dominant.colorHex);
        electrolyteMat.color.set(p.pointEval.dominant.fillHex);
        electrolyteMat.opacity = 0.5;
      }
    };

    rebuildDiagram();
    updateCursorAndSpecimen();

    let camTargetPos = CAMERA_PRESETS.overview.position.clone();
    let camTargetLook = CAMERA_PRESETS.overview.target.clone();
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

      // Subtle beacon pulse on active probe
      const pulse = 1 + Math.sin(t * 3.0) * 0.08;
      tmpScaleVec.set(pulse, 1, pulse);
      probeRing.scale.copy(tmpScaleVec);

      // Animate dissolved ions during Corrosion
      const isCorroding = p.pointEval.dominant.regime === 'corrosion';
      for (let i = 0; i < ionParticles.length; i += 1) {
        const pt = ionParticles[i];
        pt.mesh.visible = isCorroding;
        if (isCorroding && !prefersReduced) {
          const cycle = (t * pt.speed + pt.radialPhase) % 1;
          const rad = 0.14 + cycle * 0.36;
          const ang = pt.angle + t * 0.45;
          pt.mesh.position.set(
            Math.cos(ang) * rad,
            pt.yOffset + cycle * 0.25,
            Math.sin(ang) * rad
          );
          const s = 1 - cycle * 0.45;
          pt.mesh.scale.set(s, s, s);
        }
      }

      // Animate H2 / O2 micro-bubbles outside water stability window
      const showGas = p.pointEval.waterRegion !== 'water-stable';
      if (showGas) {
        bubbleMat.color.setHex(p.pointEval.waterRegion === 'h2-evolution' ? 0x7dd3fc : 0xfde68a);
      }
      for (let i = 0; i < gasBubbles.length; i += 1) {
        const b = gasBubbles[i];
        b.mesh.visible = showGas;
        if (showGas && !prefersReduced) {
          const cycle = (t * b.speed + i * 0.19) % 1;
          const y = 0.46 + cycle * 0.78;
          const ang = b.angle + t * 0.8;
          const r = 0.12 + (i % 4) * 0.04;
          b.mesh.position.set(Math.cos(ang) * r, y, Math.sin(ang) * r);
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
      rebuildDiagram,
      updateCursorAndSpecimen,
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
      rebuildDiagram();
      updateCursorAndSpecimen();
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
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.rebuildDiagram();
    apiRef.current?.updateCursorAndSpecimen();
  }, [preset, log10Activity, tempK]);

  useEffect(() => {
    apiRef.current?.updateCursorAndSpecimen();
  }, [ph, eSheV, pointEval]);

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
        className="relative h-[370px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
        aria-label="Interactive 3D Pourbaix grand-potential energy landscape and aqueous metal specimen cell"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {preset.name} · pH {ph.toFixed(2)} · E = {eSheV.toFixed(2)} V ·{' '}
              {pointEval.dominant.label}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="pourbaix-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="pourbaix-cam-preset"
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
            onClick={() => handlePresetClick('overview')}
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
