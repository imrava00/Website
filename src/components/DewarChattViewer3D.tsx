import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  buildSurfaceNetsWireframeMesh,
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export type DcdOrbitalView = 'both' | 'sigma' | 'pi-back' | 'geometry';
export type DcdComplexPresetId =
  | 'zeise'
  | 'pt-tcne'
  | 'vaska-c2f4'
  | 'ni-ethylene'
  | 'cu-ethylene';
export type DcdSubstituentId = 'h' | 'me' | 'f' | 'cn';

export interface DewarChattViewer3DProps {
  presetId: DcdComplexPresetId;
  metalColorHex: string;
  substituentId: DcdSubstituentId;
  substituentColorHex: string;
  ccLengthAng: number; // ~1.337 to 1.535 A
  bendBackDeg: number; // ~2.5 to 39 deg
  sigmaWeight: number; // 0 to 1
  backbondWeight: number; // 0 to 1
  orbitalView: DcdOrbitalView;
  showFlowArrows: boolean;
}

type CameraPresetId = 'perspective' | 'orbitalPlane' | 'top';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  perspective: {
    id: 'perspective',
    label: '3D Complex View',
    position: new THREE.Vector3(1.55, 1.85, 5.25),
    target: new THREE.Vector3(-0.08, 0.0, 0),
  },
  orbitalPlane: {
    id: 'orbitalPlane',
    label: 'Orbital Overlap Plane',
    position: new THREE.Vector3(0.0, 0.05, 5.35),
    target: new THREE.Vector3(-0.05, 0.0, 0),
  },
  top: {
    id: 'top',
    label: 'Pyramidalization Side/Top',
    position: new THREE.Vector3(0.45, 5.05, 0.75),
    target: new THREE.Vector3(0.12, 0.0, 0),
  },
};

// Module-scope scratch math objects to prevent GC churn
const _dir = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, 1, 0);
const _subTarget = new THREE.Vector3();
const _subTip = new THREE.Vector3();

function orientBondCylinder(
  mesh: THREE.Mesh,
  pA: THREE.Vector3,
  pB: THREE.Vector3,
  radiusScale = 1
) {
  _dir.subVectors(pB, pA);
  const len = _dir.length();
  mesh.position.copy(pA).addScaledVector(_dir, 0.5);
  mesh.scale.set(radiusScale, Math.max(0.001, len), radiusScale);
  if (len > 1e-5) {
    _dir.normalize();
    mesh.quaternion.setFromUnitVectors(_yAxis, _dir);
  }
}

function createCompactLobeGeometry(radius = 0.28, length = 0.92): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [];
  const segs = 24;
  for (let i = 0; i <= segs; i += 1) {
    const t = i / segs;
    const y = t * length;
    const r = Math.max(0.0001, radius * Math.sin(Math.PI * t) * (0.52 + 0.68 * t));
    pts.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(pts, 24);
  geo.computeVertexNormals();
  return geo;
}

// Grid parameters for real MO wavefunction SurfaceNets extraction
const NX = 42;
const NY = 32;
const NZ = 22;
const X_MIN = -2.35;
const X_MAX = 2.15;
const Y_MIN = -1.7;
const Y_MAX = 1.7;
const Z_MIN = -1.25;
const Z_MAX = 1.25;
const DX = (X_MAX - X_MIN) / NX;
const DY = (Y_MAX - Y_MIN) / NY;
const DZ = (Z_MAX - Z_MIN) / NZ;

function computeDcdOrbitalFields(
  metalX: number,
  alkX: number,
  ccHalf: number,
  bendBackDeg: number,
  sigmaWeight: number,
  backbondWeight: number,
  sigmaField: Float32Array,
  backField: Float32Array
) {
  const tilt = (bendBackDeg * Math.PI) / 180 * 0.58;
  const u1x = -Math.cos(tilt);
  const u1y = -Math.sin(tilt);
  const u2x = -Math.cos(tilt);
  const u2y = Math.sin(tilt);

  const wSigD = 0.45 + sigmaWeight * 0.65;
  const wSigPi = 0.95;
  const wBackD = 0.92;
  const wBackPi = 0.38 + backbondWeight * 0.85;

  const alphaD = 1.45;
  const alphaC = 2.05;

  let idx = 0;
  for (let ix = 0; ix <= NX; ix += 1) {
    const x = X_MIN + ix * DX;
    const xm = x - metalX;
    const xc = x - alkX;
    const xm2 = xm * xm;
    const xc2 = xc * xc;

    for (let iy = 0; iy <= NY; iy += 1) {
      const y = Y_MIN + iy * DY;
      const y2 = y * y;
      const yc1 = y - ccHalf;
      const yc2 = y + ccHalf;
      const yc1_2 = yc1 * yc1;
      const yc2_2 = yc2 * yc2;

      for (let iz = 0; iz <= NZ; iz += 1) {
        const z = Z_MIN + iz * DZ;
        const z2 = z * z;

        const rM2 = xm2 + y2 + z2;
        const envM = Math.exp(-alphaD * rM2);

        const r1_2 = xc2 + yc1_2 + z2;
        const r2_2 = xc2 + yc2_2 + z2;
        const env1 = Math.exp(-alphaC * r1_2);
        const env2 = Math.exp(-alphaC * r2_2);

        // Channel 1: sigma donation (alkene pi -> metal d_sigma along x-axis)
        const dSigma = (1.35 * xm2 - 0.52 * (y2 + z2)) * envM;
        const alkPi = -xc * (env1 + env2);
        sigmaField[idx] = wSigPi * alkPi + wSigD * dSigma;

        // Channel 2: pi backbonding (metal d_xy -> alkene pi* with pyramidalization tilt)
        const dXy = 2.55 * xm * y * envM;
        const pC1 = (xc * u1x + yc1 * u1y) * env1;
        const pC2 = -(xc * u2x + yc2 * u2y) * env2;
        backField[idx] = wBackD * dXy + wBackPi * (pC1 + pC2);

        idx += 1;
      }
    }
  }
}

function buildPhosphineGroup(
  metalPos: THREE.Vector3,
  ligandPos: THREE.Vector3,
  pMat: THREE.Material,
  arylMat: THREE.Material,
  bondMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const pSphere = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), pMat);
  pSphere.position.copy(ligandPos);
  pSphere.castShadow = true;
  g.add(pSphere);

  const mpBond = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 1, 12), bondMat);
  orientBondCylinder(mpBond, metalPos, ligandPos);
  g.add(mpBond);

  // Outward vector away from metal for 3 phenyl/alkyl caps
  const out = new THREE.Vector3().subVectors(ligandPos, metalPos).normalize();
  const ref = Math.abs(out.y) < 0.85 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(0, 0, 1);
  const perp1 = new THREE.Vector3().crossVectors(out, ref).normalize();
  const perp2 = new THREE.Vector3().crossVectors(out, perp1).normalize();

  for (let k = 0; k < 3; k += 1) {
    const a = (k * 2 * Math.PI) / 3;
    const capPos = ligandPos
      .clone()
      .addScaledVector(out, 0.34)
      .addScaledVector(perp1, Math.cos(a) * 0.28)
      .addScaledVector(perp2, Math.sin(a) * 0.28);

    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.115, 14, 14), arylMat);
    cap.position.copy(capPos);
    g.add(cap);

    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 1, 10), bondMat);
    orientBondCylinder(stem, ligandPos, capPos);
    g.add(stem);
  }
  return g;
}

function buildCarbonylGroup(
  metalPos: THREE.Vector3,
  cPos: THREE.Vector3,
  cMat: THREE.Material,
  oMat: THREE.Material,
  bondMat: THREE.Material
): THREE.Group {
  const g = new THREE.Group();
  const out = new THREE.Vector3().subVectors(cPos, metalPos).normalize();
  const oPos = cPos.clone().addScaledVector(out, 0.56);

  const cSph = new THREE.Mesh(new THREE.SphereGeometry(0.15, 18, 18), cMat);
  cSph.position.copy(cPos);
  const oSph = new THREE.Mesh(new THREE.SphereGeometry(0.17, 18, 18), oMat);
  oSph.position.copy(oPos);

  const mcBond = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 1, 12), bondMat);
  orientBondCylinder(mcBond, metalPos, cPos);
  const coBond = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 1, 12), bondMat);
  orientBondCylinder(coBond, cPos, oPos);

  g.add(cSph, oSph, mcBond, coBond);
  return g;
}

export function DewarChattViewer3D({
  presetId,
  metalColorHex,
  substituentId,
  substituentColorHex,
  ccLengthAng,
  bendBackDeg,
  sigmaWeight,
  backbondWeight,
  orbitalView,
  showFlowArrows,
}: DewarChattViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('perspective');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    presetId,
    metalColorHex,
    substituentId,
    substituentColorHex,
    ccLengthAng,
    bendBackDeg,
    sigmaWeight,
    backbondWeight,
    orbitalView,
    showFlowArrows,
    autoRotate,
  });
  propsRef.current = {
    presetId,
    metalColorHex,
    substituentId,
    substituentColorHex,
    ccLengthAng,
    bendBackDeg,
    sigmaWeight,
    backbondWeight,
    orbitalView,
    showFlowArrows,
    autoRotate,
  };

  const apiRef = useRef<{
    syncComplex: () => void;
    syncAncillary: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x0b1220,
      fogNear: 12,
      fogFar: 26,
      toneMappingExposure: 1.12,
      fov: 37,
      minDistance: 2.5,
      maxDistance: 11.5,
      maxPolarAngle: Math.PI * 0.88,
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
      dispose: disposeSceneContext,
    } = ctx3d;

    camera.position.copy(CAMERA_PRESETS.perspective.position);
    controls.target.copy(CAMERA_PRESETS.perspective.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.92));
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 2.2);
    keyLight.position.set(4.8, 7.2, 4.4);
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

    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.95);
    rimLight.position.set(-4.5, 3.0, -3.8);
    scene.add(rimLight);

    // Subtle dark studio floor grid & contact shadow
    const gridHelper = new THREE.GridHelper(6.6, 12, 0x1e293b, 0x172033);
    gridHelper.position.set(-0.15, -1.68, 0);
    scene.add(gridHelper);

    const contactShadowTex = createContactShadowTexture({
      rgb: '0, 0, 0',
      innerAlpha: 0.45,
      midAlpha: 0.16,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(5.6, 4.2),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(-0.1, -1.67, 0);
    scene.add(shadowPlane);

    // Subtle Metal-Alkene XY orbital mirror plane guide
    const planeRing = new THREE.Mesh(
      new THREE.RingGeometry(1.88, 1.9, 64),
      new THREE.MeshBasicMaterial({
        color: 0x334155,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.35,
      })
    );
    planeRing.position.set(-0.15, 0, 0);
    scene.add(planeRing);

    const complexGroup = new THREE.Group();
    scene.add(complexGroup);

    const metalPos = new THREE.Vector3(-1.02, 0, 0);
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      metalness: 0.85,
      roughness: 0.2,
    });
    const metalSphere = new THREE.Mesh(new THREE.SphereGeometry(0.36, 28, 28), metalMat);
    metalSphere.position.copy(metalPos);
    metalSphere.castShadow = true;
    complexGroup.add(metalSphere);

    // Shared CPK materials
    const bondGreyMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.36,
      metalness: 0.35,
    });
    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.3,
      metalness: 0.18,
    });
    const clMat = new THREE.MeshStandardMaterial({
      color: 0x22c55e,
      roughness: 0.32,
      metalness: 0.12,
    });
    const pMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.3,
      metalness: 0.16,
    });
    const arylMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.42,
      metalness: 0.14,
    });
    const nitrogenMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.32,
      metalness: 0.12,
    });
    const oxygenMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      roughness: 0.32,
      metalness: 0.12,
    });

    // Dynamic Ancillary Ligand Scaffold Group
    const ancillaryGroup = new THREE.Group();
    complexGroup.add(ancillaryGroup);

    const syncAncillary = () => {
      while (ancillaryGroup.children.length > 0) {
        const ch = ancillaryGroup.children[0];
        ancillaryGroup.remove(ch);
        disposeObjectTree(ch);
      }

      const id = propsRef.current.presetId;
      if (id === 'zeise') {
        // Square-planar PtCl3^- in XZ plane (perpendicular to upright C=C along Y)
        const cls = [
          new THREE.Vector3(-2.42, 0, 0),
          new THREE.Vector3(-1.02, 0, 1.38),
          new THREE.Vector3(-1.02, 0, -1.38),
        ];
        for (const lp of cls) {
          const sph = new THREE.Mesh(new THREE.SphereGeometry(0.24, 20, 20), clMat.clone());
          sph.position.copy(lp);
          sph.castShadow = true;
          const stick = new THREE.Mesh(
            new THREE.CylinderGeometry(0.052, 0.052, 1, 14),
            bondGreyMat.clone()
          );
          orientBondCylinder(stick, metalPos, lp);
          ancillaryGroup.add(sph, stick);
        }
      } else if (id === 'pt-tcne' || id === 'ni-ethylene') {
        // Trigonal-planar d10 ML2(alkene): two PR3 ligands coplanar in XY plane
        const pPositions = [
          new THREE.Vector3(-1.95, 1.12, 0),
          new THREE.Vector3(-1.95, -1.12, 0),
        ];
        for (const lp of pPositions) {
          ancillaryGroup.add(
            buildPhosphineGroup(
              metalPos,
              lp,
              pMat.clone(),
              arylMat.clone(),
              bondGreyMat.clone()
            )
          );
        }
      } else if (id === 'vaska-c2f4') {
        // 5-coordinate IrCl(CO)(PPh3)2(C2F4): axial PPh3 along +/-Z, equatorial Cl & CO in XY
        for (const zSign of [1, -1]) {
          ancillaryGroup.add(
            buildPhosphineGroup(
              metalPos,
              new THREE.Vector3(-1.02, 0, zSign * 1.46),
              pMat.clone(),
              arylMat.clone(),
              bondGreyMat.clone()
            )
          );
        }
        const clPos = new THREE.Vector3(-2.22, -0.82, 0);
        const clSph = new THREE.Mesh(new THREE.SphereGeometry(0.22, 18, 18), clMat.clone());
        clSph.position.copy(clPos);
        const clStick = new THREE.Mesh(
          new THREE.CylinderGeometry(0.048, 0.048, 1, 12),
          bondGreyMat.clone()
        );
        orientBondCylinder(clStick, metalPos, clPos);
        ancillaryGroup.add(clSph, clStick);

        ancillaryGroup.add(
          buildCarbonylGroup(
            metalPos,
            new THREE.Vector3(-1.98, 0.72, 0),
            carbonMat.clone(),
            oxygenMat.clone(),
            bondGreyMat.clone()
          )
        );
      } else {
        // [Cu(bpy)(C2H4)]+: bidentate chelating bipyridine in XZ plane
        const n1 = new THREE.Vector3(-2.08, 0, 0.78);
        const n2 = new THREE.Vector3(-2.08, 0, -0.78);
        const cBridge1 = new THREE.Vector3(-2.72, 0, 0.42);
        const cBridge2 = new THREE.Vector3(-2.72, 0, -0.42);

        for (const np of [n1, n2]) {
          const ns = new THREE.Mesh(new THREE.SphereGeometry(0.18, 18, 18), nitrogenMat.clone());
          ns.position.copy(np);
          const mnb = new THREE.Mesh(
            new THREE.CylinderGeometry(0.046, 0.046, 1, 12),
            bondGreyMat.clone()
          );
          orientBondCylinder(mnb, metalPos, np);
          ancillaryGroup.add(ns, mnb);
        }
        for (const [a, b] of [
          [n1, cBridge1],
          [cBridge1, cBridge2],
          [cBridge2, n2],
        ]) {
          const ringStick = new THREE.Mesh(
            new THREE.CylinderGeometry(0.04, 0.04, 1, 10),
            arylMat.clone()
          );
          orientBondCylinder(ringStick, a, b);
          ancillaryGroup.add(ringStick);
        }
        for (const bp of [cBridge1, cBridge2]) {
          const bs = new THREE.Mesh(new THREE.SphereGeometry(0.12, 14, 14), carbonMat.clone());
          bs.position.copy(bp);
          ancillaryGroup.add(bs);
        }
      }
    };

    // Alkene Carbons C1 (top) & C2 (bottom)
    const c1Sphere = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 24), carbonMat);
    const c2Sphere = new THREE.Mesh(new THREE.SphereGeometry(0.21, 24, 24), carbonMat);
    c1Sphere.castShadow = true;
    c2Sphere.castShadow = true;
    complexGroup.add(c1Sphere, c2Sphere);

    // Double-bond C=C cylinders
    const ccBondA = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1, 14), bondGreyMat);
    const ccBondBMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.35,
      transparent: true,
      opacity: 0.85,
    });
    const ccBondB = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1, 14), ccBondBMat);
    complexGroup.add(ccBondA, ccBondB);

    // Metallocyclopropane M-C1 and M-C2 backbond links
    const mcBondMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.25,
      roughness: 0.3,
      transparent: true,
      opacity: 0.6,
    });
    const mcBond1 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 14), mcBondMat);
    const mcBond2 = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 1, 14), mcBondMat);
    complexGroup.add(mcBond1, mcBond2);

    // 4 Alkene Substituents X (with optional extension tips for -CN / -CH3)
    const subMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      roughness: 0.32,
      metalness: 0.1,
    });
    const cnTipMat = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      roughness: 0.32,
      metalness: 0.12,
    });
    const subMeshes: THREE.Mesh[] = [];
    const subBonds: THREE.Mesh[] = [];
    const subTipMeshes: THREE.Mesh[] = [];
    const subTipBonds: THREE.Mesh[] = [];
    for (let i = 0; i < 4; i += 1) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), subMat);
      m.castShadow = true;
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.034, 1, 12), bondGreyMat);
      const tm = new THREE.Mesh(new THREE.SphereGeometry(0.125, 16, 16), cnTipMat);
      const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 10), bondGreyMat);
      complexGroup.add(m, b, tm, tb);
      subMeshes.push(m);
      subBonds.push(b);
      subTipMeshes.push(tm);
      subTipBonds.push(tb);
    }

    // =========================================================================
    // ORBITAL ISOSURFACES (Dual-Channel Translucent Lobes + SurfaceNets)
    // =========================================================================
    const orbitalSurfaceGroup = new THREE.Group();
    complexGroup.add(orbitalSurfaceGroup);

    const lobeGeo = createCompactLobeGeometry(0.26, 0.92);
    const sigmaCorePosMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const sigmaCoreNegMat = new THREE.MeshPhysicalMaterial({
      color: 0xf43f5e,
      emissive: 0xbe123c,
      emissiveIntensity: 0.22,
      roughness: 0.22,
      transparent: true,
      opacity: 0.24,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    const piBackPosMat = new THREE.MeshPhysicalMaterial({
      color: 0x2dd4bf,
      emissive: 0x0d9488,
      emissiveIntensity: 0.28,
      roughness: 0.22,
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
      side: THREE.DoubleSide,
    });
    const piBackNegMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 0.24,
      roughness: 0.22,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      side: THREE.DoubleSide,
    });

    // Channel 1: Metal d_sigma (with yz-torus belt) + Alkene pi bonding cloud
    const sigmaCoreGroup = new THREE.Group();
    complexGroup.add(sigmaCoreGroup);

    const dSigIn = new THREE.Mesh(lobeGeo, sigmaCorePosMat);
    dSigIn.position.copy(metalPos);
    dSigIn.rotation.z = -Math.PI / 2;

    const dSigBack = new THREE.Mesh(lobeGeo, sigmaCorePosMat);
    dSigBack.position.copy(metalPos);
    dSigBack.rotation.z = Math.PI / 2;

    // Characteristic negative yz-plane toroidal collar of d_sigma (d_x2-y2 / d_z2 symmetry)
    const dSigTorus = new THREE.Mesh(
      new THREE.TorusGeometry(0.42, 0.115, 16, 36),
      sigmaCoreNegMat
    );
    dSigTorus.position.copy(metalPos);
    dSigTorus.rotation.y = Math.PI / 2;

    const alkPiCoreIn = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.21, 0.78, 12, 20),
      sigmaCorePosMat
    );
    const alkPiCoreOut = new THREE.Mesh(
      new THREE.CapsuleGeometry(0.17, 0.7, 12, 20),
      sigmaCoreNegMat
    );
    sigmaCoreGroup.add(dSigIn, dSigBack, dSigTorus, alkPiCoreIn, alkPiCoreOut);

    // Channel 2: Metal d_pi (d_xy cloverleaf) + Tilted Alkene pi* lobes
    const piBackCoreGroup = new THREE.Group();
    complexGroup.add(piBackCoreGroup);

    // 4 cloverleaf lobes on metal (+TR, -BR, -TL, +BL)
    const dXyTR = new THREE.Mesh(lobeGeo, piBackPosMat);
    dXyTR.position.copy(metalPos);
    dXyTR.rotation.z = -Math.PI / 4;

    const dXyBL = new THREE.Mesh(lobeGeo, piBackPosMat);
    dXyBL.position.copy(metalPos);
    dXyBL.rotation.z = (3 * Math.PI) / 4;

    const dXyBR = new THREE.Mesh(lobeGeo, piBackNegMat);
    dXyBR.position.copy(metalPos);
    dXyBR.rotation.z = (-3 * Math.PI) / 4;

    const dXyTL = new THREE.Mesh(lobeGeo, piBackNegMat);
    dXyTL.position.copy(metalPos);
    dXyTL.rotation.z = Math.PI / 4;

    // C1 & C2 pyramidalized p_x lobes forming alkene pi*
    const c1PiStarIn = new THREE.Mesh(lobeGeo, piBackPosMat);
    const c1PiStarOut = new THREE.Mesh(lobeGeo, piBackNegMat);
    const c2PiStarIn = new THREE.Mesh(lobeGeo, piBackNegMat);
    const c2PiStarOut = new THREE.Mesh(lobeGeo, piBackPosMat);

    piBackCoreGroup.add(
      dXyTR,
      dXyBL,
      dXyBR,
      dXyTL,
      c1PiStarIn,
      c1PiStarOut,
      c2PiStarIn,
      c2PiStarOut
    );

    // Preallocated scalar grids for SurfaceNets
    const gridLen = (NX + 1) * (NY + 1) * (NZ + 1);
    const sigmaField = new Float32Array(gridLen);
    const backField = new Float32Array(gridLen);

    // =========================================================================
    // REWORKED SYNERGISTIC ELECTRON-DENSITY PULSES & CURVED FLUX STREAMS
    // =========================================================================
    const fluxGroup = new THREE.Group();
    complexGroup.add(fluxGroup);

    const pulseHeadGeo = new THREE.ConeGeometry(0.056, 0.16, 14);
    const pulseTailGeo = new THREE.SphereGeometry(0.036, 12, 12);

    const sigHeadMat = new THREE.MeshBasicMaterial({ color: 0x7dd3fc });
    const sigTailMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.72,
    });
    const backHeadMat = new THREE.MeshBasicMaterial({ color: 0x5eead4 });
    const backTailMat = new THREE.MeshBasicMaterial({
      color: 0x2dd4bf,
      transparent: true,
      opacity: 0.75,
    });

    interface FluxStream {
      curve: THREE.CatmullRomCurve3;
      guideLine: THREE.Line;
      pulses: Array<{
        head: THREE.Mesh;
        tail1: THREE.Mesh;
        tail2: THREE.Mesh;
      }>;
    }

    const createCurveGuide = (colorHex: number, opacity: number) => {
      const geo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(),
        new THREE.Vector3(1, 0, 0),
      ]);
      const mat = new THREE.LineBasicMaterial({
        color: colorHex,
        transparent: true,
        opacity,
      });
      return new THREE.Line(geo, mat);
    };

    const createFluxStream = (
      headMat: THREE.Material,
      tailMat: THREE.Material,
      guideColor: number,
      pulseCount: number
    ): FluxStream => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.5, 0.2, 0),
        new THREE.Vector3(1, 0, 0),
      ]);
      const guideLine = createCurveGuide(guideColor, 0.42);
      fluxGroup.add(guideLine);

      const pulses: FluxStream['pulses'] = [];
      for (let i = 0; i < pulseCount; i += 1) {
        const head = new THREE.Mesh(pulseHeadGeo, headMat);
        const tail1 = new THREE.Mesh(pulseTailGeo, tailMat);
        const tail2 = new THREE.Mesh(pulseTailGeo, tailMat);
        tail2.scale.setScalar(0.68);
        fluxGroup.add(head, tail1, tail2);
        pulses.push({ head, tail1, tail2 });
      }
      return { curve, guideLine, pulses };
    };

    // 2 inward sigma-donation arcs (upper & lower pi cloud -> metal d_sigma)
    const sigmaStreams: FluxStream[] = [
      createFluxStream(sigHeadMat, sigTailMat, 0x38bdf8, 2),
      createFluxStream(sigHeadMat, sigTailMat, 0x38bdf8, 2),
    ];

    // 2 outward pi-backbonding arcs (metal d_xy -> upper & lower alkene pi*)
    const backStreams: FluxStream[] = [
      createFluxStream(backHeadMat, backTailMat, 0x2dd4bf, 3),
      createFluxStream(backHeadMat, backTailMat, 0x2dd4bf, 3),
    ];

    const _pulsePos = new THREE.Vector3();
    const _pulseTan = new THREE.Vector3();

    const c1Pos = new THREE.Vector3();
    const c2Pos = new THREE.Vector3();
    const ccA1 = new THREE.Vector3();
    const ccA2 = new THREE.Vector3();
    const ccB1 = new THREE.Vector3();
    const ccB2 = new THREE.Vector3();

    const refreshStreamGeometry = (stream: FluxStream, pts: THREE.Vector3[]) => {
      stream.curve.points = pts;
      const sampled = stream.curve.getPoints(28);
      stream.guideLine.geometry.dispose();
      stream.guideLine.geometry = new THREE.BufferGeometry().setFromPoints(sampled);
    };

    const syncComplex = () => {
      const p = propsRef.current;
      metalMat.color.set(p.metalColorHex);

      // Map C=C length (1.337 - 1.535 A) cleanly into scene units (halfSpan 0.56 -> 0.74)
      const ccHalf = 0.56 + ((p.ccLengthAng - 1.337) / 0.198) * 0.18;
      const alkX = 0.86 - p.backbondWeight * 0.11;
      c1Pos.set(alkX, ccHalf, 0);
      c2Pos.set(alkX, -ccHalf, 0);
      c1Sphere.position.copy(c1Pos);
      c2Sphere.position.copy(c2Pos);

      // C=C double bond rods
      ccA1.set(alkX - 0.048, ccHalf, 0);
      ccA2.set(alkX - 0.048, -ccHalf, 0);
      ccB1.set(alkX + 0.056, ccHalf, 0);
      ccB2.set(alkX + 0.056, -ccHalf, 0);
      orientBondCylinder(ccBondA, ccA1, ccA2);
      orientBondCylinder(
        ccBondB,
        ccB1,
        ccB2,
        Math.max(0.18, 1 - p.backbondWeight * 0.82)
      );
      ccBondBMat.opacity = Math.max(0.1, 0.9 - p.backbondWeight * 0.78);

      // M-C metallocyclopropane bonds grow thicker as backbonding increases
      const mcScale = 0.35 + p.backbondWeight * 0.95;
      orientBondCylinder(mcBond1, metalPos, c1Pos, mcScale);
      orientBondCylinder(mcBond2, metalPos, c2Pos, mcScale);
      mcBondMat.opacity = 0.22 + p.backbondWeight * 0.68;

      // Substituent colors & geometry
      const isCn = p.substituentId === 'cn';
      const isMe = p.substituentId === 'me';
      subMat.color.set(isCn || isMe ? '#334155' : p.substituentColorHex);

      const alphaRad = (p.bendBackDeg * Math.PI) / 180;
      const subLen = isCn ? 0.56 : 0.66;
      const yComp = Math.sin(0.56) * Math.cos(alphaRad);
      const xComp = Math.sin(alphaRad) * 0.94;
      const zComp = Math.cos(0.56);

      const signs: Array<[number, number]> = [
        [1, 1],
        [1, -1],
        [-1, 1],
        [-1, -1],
      ];
      for (let i = 0; i < 4; i += 1) {
        const [sy, sz] = signs[i];
        const parentC = sy > 0 ? c1Pos : c2Pos;
        _subTarget.set(
          alkX + xComp * subLen,
          sy * (ccHalf + yComp * subLen),
          sz * zComp * subLen
        );
        subMeshes[i].position.copy(_subTarget);
        orientBondCylinder(subBonds[i], parentC, _subTarget);

        if (isCn) {
          subTipMeshes[i].visible = true;
          subTipBonds[i].visible = true;
          _dir.subVectors(_subTarget, parentC).normalize();
          _subTip.copy(_subTarget).addScaledVector(_dir, 0.48);
          subTipMeshes[i].position.copy(_subTip);
          orientBondCylinder(subTipBonds[i], _subTarget, _subTip);
        } else {
          subTipMeshes[i].visible = false;
          subTipBonds[i].visible = false;
        }
      }

      // 1. Update sigma-donation orbital lobes (d_sigma + alkene pi cloud)
      const sigScale = 0.72 + p.sigmaWeight * 0.52;
      dSigIn.scale.set(0.78 * sigScale, 1.06 * sigScale, 0.78 * sigScale);
      dSigBack.scale.set(0.62 * sigScale, 0.84 * sigScale, 0.62 * sigScale);
      dSigTorus.scale.setScalar(0.85 + p.sigmaWeight * 0.25);

      alkPiCoreIn.position.set(alkX - 0.19, 0, 0);
      alkPiCoreIn.scale.set(0.88 + p.sigmaWeight * 0.35, 0.95 + (ccHalf - 0.56) * 0.8, 0.88 + p.sigmaWeight * 0.3);
      alkPiCoreOut.position.set(alkX + 0.21, 0, 0);
      alkPiCoreOut.scale.set(0.82, 0.9 + (ccHalf - 0.56) * 0.7, 0.82);

      sigmaCorePosMat.opacity = p.orbitalView === 'both' ? 0.16 + p.sigmaWeight * 0.18 : 0.24 + p.sigmaWeight * 0.24;
      sigmaCoreNegMat.opacity = p.orbitalView === 'both' ? 0.1 + p.sigmaWeight * 0.12 : 0.16 + p.sigmaWeight * 0.18;
      sigmaCoreGroup.visible = p.orbitalView === 'both' || p.orbitalView === 'sigma';

      // 2. Update pi-backbonding orbital lobes (metal d_xy + pyramidalized C1/C2 pi* orbitals)
      const backScale = 0.7 + p.backbondWeight * 0.56;
      const tilt = alphaRad * 0.58;
      dXyTR.scale.set(0.76 * backScale, 1.02 * backScale, 0.76 * backScale);
      dXyBL.scale.set(0.76 * backScale, 1.02 * backScale, 0.76 * backScale);
      dXyBR.scale.set(0.76 * backScale, 1.02 * backScale, 0.76 * backScale);
      dXyTL.scale.set(0.76 * backScale, 1.02 * backScale, 0.76 * backScale);

      const piStarScale = 0.64 + p.backbondWeight * 0.54;
      c1PiStarIn.position.copy(c1Pos);
      c1PiStarIn.rotation.z = Math.PI / 2 - tilt;
      c1PiStarIn.scale.set(0.72 * piStarScale, 0.94 * piStarScale, 0.72 * piStarScale);

      c1PiStarOut.position.copy(c1Pos);
      c1PiStarOut.rotation.z = -Math.PI / 2 - tilt;
      c1PiStarOut.scale.set(0.66 * piStarScale, 0.86 * piStarScale, 0.66 * piStarScale);

      c2PiStarIn.position.copy(c2Pos);
      c2PiStarIn.rotation.z = Math.PI / 2 + tilt;
      c2PiStarIn.scale.set(0.72 * piStarScale, 0.94 * piStarScale, 0.72 * piStarScale);

      c2PiStarOut.position.copy(c2Pos);
      c2PiStarOut.rotation.z = -Math.PI / 2 + tilt;
      c2PiStarOut.scale.set(0.66 * piStarScale, 0.86 * piStarScale, 0.66 * piStarScale);

      piBackPosMat.opacity = p.orbitalView === 'both' ? 0.18 + p.backbondWeight * 0.24 : 0.24 + p.backbondWeight * 0.28;
      piBackNegMat.opacity = p.orbitalView === 'both' ? 0.16 + p.backbondWeight * 0.2 : 0.22 + p.backbondWeight * 0.24;
      piBackCoreGroup.visible = p.orbitalView === 'both' || p.orbitalView === 'pi-back';

      // 3. Refresh curved synergistic flux stream paths
      const midX = (metalPos.x + alkX) * 0.5;
      refreshStreamGeometry(sigmaStreams[0], [
        new THREE.Vector3(alkX - 0.14, 0.36, 0.12),
        new THREE.Vector3(midX + 0.06, 0.18, 0.14),
        new THREE.Vector3(metalPos.x + 0.32, 0.02, 0.04),
      ]);
      refreshStreamGeometry(sigmaStreams[1], [
        new THREE.Vector3(alkX - 0.14, -0.36, -0.12),
        new THREE.Vector3(midX + 0.06, -0.18, -0.14),
        new THREE.Vector3(metalPos.x + 0.32, -0.02, -0.04),
      ]);

      refreshStreamGeometry(backStreams[0], [
        new THREE.Vector3(metalPos.x + 0.18, 0.36, 0),
        new THREE.Vector3(midX - 0.04, ccHalf + 0.36, 0.08),
        new THREE.Vector3(alkX - 0.04, ccHalf + 0.16, 0.04),
      ]);
      refreshStreamGeometry(backStreams[1], [
        new THREE.Vector3(metalPos.x + 0.18, -0.36, 0),
        new THREE.Vector3(midX - 0.04, -(ccHalf + 0.36), -0.08),
        new THREE.Vector3(alkX - 0.04, -(ccHalf + 0.16), -0.04),
      ]);

      // 4. Rebuild smooth quantum SurfaceNets wireframe orbital contours
      while (orbitalSurfaceGroup.children.length > 0) {
        const ch = orbitalSurfaceGroup.children[0];
        orbitalSurfaceGroup.remove(ch);
        disposeObjectTree(ch);
      }

      if (p.orbitalView !== 'geometry') {
        computeDcdOrbitalFields(
          metalPos.x,
          alkX,
          ccHalf,
          p.bendBackDeg,
          p.sigmaWeight,
          p.backbondWeight,
          sigmaField,
          backField
        );

        if (p.orbitalView === 'sigma' || p.orbitalView === 'both') {
          const sigIso = p.orbitalView === 'both' ? 0.21 : 0.16;
          const sigOp = p.orbitalView === 'both' ? 0.56 : 0.88;
          const sigPos = buildSurfaceNetsWireframeMesh({
            field: sigmaField,
            nx: NX,
            ny: NY,
            nz: NZ,
            xMin: X_MIN,
            dx: DX,
            yMin: Y_MIN,
            dy: DY,
            zMin: Z_MIN,
            dz: DZ,
            iso: sigIso,
            sign: 1,
            opacity: sigOp,
          });
          const sigNeg = buildSurfaceNetsWireframeMesh({
            field: sigmaField,
            nx: NX,
            ny: NY,
            nz: NZ,
            xMin: X_MIN,
            dx: DX,
            yMin: Y_MIN,
            dy: DY,
            zMin: Z_MIN,
            dz: DZ,
            iso: sigIso,
            sign: -1,
            opacity: p.orbitalView === 'both' ? 0.42 : 0.74,
          });
          if (sigPos) {
            (sigPos.material as THREE.LineBasicMaterial).color.setHex(0x38bdf8);
            orbitalSurfaceGroup.add(sigPos);
          }
          if (sigNeg) {
            (sigNeg.material as THREE.LineBasicMaterial).color.setHex(0xf43f5e);
            orbitalSurfaceGroup.add(sigNeg);
          }
        }

        if (p.orbitalView === 'both' || p.orbitalView === 'pi-back') {
          const backIso = p.orbitalView === 'both' ? 0.18 : 0.145;
          const backOp = p.orbitalView === 'both' ? 0.78 : 0.9;
          const backPos = buildSurfaceNetsWireframeMesh({
            field: backField,
            nx: NX,
            ny: NY,
            nz: NZ,
            xMin: X_MIN,
            dx: DX,
            yMin: Y_MIN,
            dy: DY,
            zMin: Z_MIN,
            dz: DZ,
            iso: backIso,
            sign: 1,
            opacity: backOp,
          });
          const backNeg = buildSurfaceNetsWireframeMesh({
            field: backField,
            nx: NX,
            ny: NY,
            nz: NZ,
            xMin: X_MIN,
            dx: DX,
            yMin: Y_MIN,
            dy: DY,
            zMin: Z_MIN,
            dz: DZ,
            iso: backIso,
            sign: -1,
            opacity: backOp,
          });
          if (backPos) {
            (backPos.material as THREE.LineBasicMaterial).color.setHex(0x2dd4bf);
            orbitalSurfaceGroup.add(backPos);
          }
          if (backNeg) {
            (backNeg.material as THREE.LineBasicMaterial).color.setHex(0xfbbf24);
            orbitalSurfaceGroup.add(backNeg);
          }
        }
      }
    };

    syncAncillary();
    syncComplex();

    let camTargetPos = CAMERA_PRESETS.perspective.position.clone();
    let camTargetLook = CAMERA_PRESETS.perspective.target.clone();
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
      const t = clock.getElapsedTime();
      const p = propsRef.current;
      const showSigFlow =
        p.showFlowArrows && (p.orbitalView === 'both' || p.orbitalView === 'sigma');
      const showBackFlow =
        p.showFlowArrows && (p.orbitalView === 'both' || p.orbitalView === 'pi-back');

      // Update inward sigma donation pulse streams
      const sigSpeed = 0.42 + p.sigmaWeight * 0.48;
      const sigPulseScale = 0.72 + p.sigmaWeight * 0.48;
      (sigTailMat as THREE.MeshBasicMaterial).opacity = 0.45 + p.sigmaWeight * 0.45;
      for (const stream of sigmaStreams) {
        stream.guideLine.visible = showSigFlow;
        stream.pulses.forEach((pulse, idx) => {
          const active = showSigFlow && !prefersReduced;
          pulse.head.visible = active;
          pulse.tail1.visible = active;
          pulse.tail2.visible = active;
          if (!active) return;

          const u = (t * sigSpeed + idx / stream.pulses.length) % 1;
          stream.curve.getPointAt(u, _pulsePos);
          stream.curve.getTangentAt(u, _pulseTan);
          pulse.head.position.copy(_pulsePos);
          pulse.head.quaternion.setFromUnitVectors(_yAxis, _pulseTan);
          pulse.head.scale.setScalar(sigPulseScale);

          const u1 = Math.max(0, u - 0.075);
          stream.curve.getPointAt(u1, _pulsePos);
          pulse.tail1.position.copy(_pulsePos);
          pulse.tail1.scale.setScalar(sigPulseScale * (u > 0.08 ? 0.9 : 0.4));

          const u2 = Math.max(0, u - 0.145);
          stream.curve.getPointAt(u2, _pulsePos);
          pulse.tail2.position.copy(_pulsePos);
          pulse.tail2.scale.setScalar(sigPulseScale * (u > 0.15 ? 0.65 : 0.25));
        });
      }

      // Update outward pi-backbonding pulse streams
      const backSpeed = 0.34 + p.backbondWeight * 0.62;
      const backPulseScale = 0.7 + p.backbondWeight * 0.55;
      (backTailMat as THREE.MeshBasicMaterial).opacity = 0.42 + p.backbondWeight * 0.5;
      for (const stream of backStreams) {
        stream.guideLine.visible = showBackFlow;
        stream.pulses.forEach((pulse, idx) => {
          const active = showBackFlow && !prefersReduced;
          pulse.head.visible = active;
          pulse.tail1.visible = active;
          pulse.tail2.visible = active;
          if (!active) return;

          const u = (t * backSpeed + idx / stream.pulses.length) % 1;
          stream.curve.getPointAt(u, _pulsePos);
          stream.curve.getTangentAt(u, _pulseTan);
          pulse.head.position.copy(_pulsePos);
          pulse.head.quaternion.setFromUnitVectors(_yAxis, _pulseTan);
          pulse.head.scale.setScalar(backPulseScale);

          const u1 = Math.max(0, u - 0.075);
          stream.curve.getPointAt(u1, _pulsePos);
          pulse.tail1.position.copy(_pulsePos);
          pulse.tail1.scale.setScalar(backPulseScale * (u > 0.08 ? 0.9 : 0.4));

          const u2 = Math.max(0, u - 0.145);
          stream.curve.getPointAt(u2, _pulsePos);
          pulse.tail2.position.copy(_pulsePos);
          pulse.tail2.scale.setScalar(backPulseScale * (u > 0.15 ? 0.65 : 0.25));
        });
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
      syncComplex,
      syncAncillary,
      goToPreset: (presetKey: CameraPresetId) => {
        const cp = CAMERA_PRESETS[presetKey];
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
      syncAncillary();
      syncComplex();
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
      lobeGeo.dispose();
      pulseHeadGeo.dispose();
      pulseTailGeo.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncAncillary();
  }, [presetId]);

  useEffect(() => {
    apiRef.current?.syncComplex();
  }, [
    presetId,
    metalColorHex,
    substituentId,
    substituentColorHex,
    ccLengthAng,
    bendBackDeg,
    sigmaWeight,
    backbondWeight,
    orbitalView,
    showFlowArrows,
  ]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetKey: CameraPresetId) => {
    setActivePreset(presetKey);
    apiRef.current?.goToPreset(presetKey);
  };

  return (
    <div className="overflow-hidden rounded-lg border border-slate-200 bg-slate-950 dark:border-slate-800">
      <div
        ref={mountRef}
        className="relative h-[390px] w-full cursor-grab active:cursor-grabbing sm:h-[430px]"
        aria-label="Interactive 3D Dewar-Chatt-Duncanson metal-alkene orbital overlap model"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              C=C = {ccLengthAng.toFixed(2)} A · Bend-back = {bendBackDeg.toFixed(1)} deg
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="dcd-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="dcd-cam-preset"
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
                ? 'border-cyan-400 bg-cyan-950 text-cyan-200'
                : 'border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            Orbit
          </button>
          <button
            type="button"
            onClick={() => handlePresetClick('perspective')}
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
