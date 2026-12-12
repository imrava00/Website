import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import { KatexInline } from './KatexInline';
import {
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface SlaterShell3D {
  nStar: number;
  count: number;
  weight: number;
  radiusWorld: number;
  isTarget: boolean;
}

export interface SlaterShieldingViewer3DProps {
  atomicNumber: number;
  charge: number;
  symbol: string;
  targetLabel: string;
  zEff: number;
  sigma: number;
  targetRadiusPm: number;
  shells: SlaterShell3D[];
}

type CameraPresetId = 'cutaway' | 'profile' | 'top' | 'potential';
type LayerModeId = 'both' | 'density' | 'potential';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  cutaway: {
    id: 'cutaway',
    label: '3/4 Cutaway',
    position: new THREE.Vector3(3.65, 2.35, 4.35),
    target: new THREE.Vector3(0.15, -0.05, 0.1),
  },
  profile: {
    id: 'profile',
    label: 'Cross-Section',
    position: new THREE.Vector3(0.42, 0.85, 5.45),
    target: new THREE.Vector3(0.55, -0.05, 0),
  },
  top: {
    id: 'top',
    label: 'Top Radial Map',
    position: new THREE.Vector3(0.05, 5.75, 0.72),
    target: new THREE.Vector3(0, 0, 0),
  },
  potential: {
    id: 'potential',
    label: 'Potential Relief',
    position: new THREE.Vector3(3.15, -0.55, 4.45),
    target: new THREE.Vector3(0.1, -0.55, 0.05),
  },
};

// Revolved cutaway angular span: leaves front-right wedge (0 .. 110 deg) open toward viewer
const CUT_PHI_START = (108 * Math.PI) / 180;
const CUT_PHI_END = (358 * Math.PI) / 180;

function createAxisBadgeSprite(
  title: string,
  subtitle: string,
  accentHex: string,
  maxAniso: number
): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 320;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 320, 96);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.94)';
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(6, 6, 308, 84, 12);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 25px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(title, 160, 41);

    ctx.fillStyle = accentHex;
    ctx.font = '600 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(subtitle, 160, 72);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  const mat = new THREE.SpriteMaterial({
    map: tex,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.06, 0.32, 1);
  sprite.renderOrder = 30;
  return sprite;
}

function createBenchPolarTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const cx = 512;
    const cy = 512;
    ctx.clearRect(0, 0, 1024, 1024);

    // Subtle radial coordinate rings on light bench
    const grad = ctx.createRadialGradient(cx, cy, 30, cx, cy, 480);
    grad.addColorStop(0, 'rgba(37, 99, 235, 0.08)');
    grad.addColorStop(0.6, 'rgba(148, 163, 184, 0.06)');
    grad.addColorStop(1, 'rgba(248, 250, 252, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(cx, cy, 480, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.22)';
    ctx.lineWidth = 2;
    for (let i = 1; i <= 5; i += 1) {
      ctx.beginPath();
      ctx.arc(cx, cy, i * 86, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(100, 116, 139, 0.16)';
    ctx.lineWidth = 1.5;
    for (let deg = 0; deg < 360; deg += 30) {
      const a = (deg * Math.PI) / 180;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(a) * 440, cy + Math.sin(a) * 440);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

/**
 * Builds a smooth 250-degree revolved cutaway solid with closed planar cross-section caps
 * from a radial height profile y(r).
 */
function buildCutawayRevolvedSolid(
  rSamples: number[],
  yTopSamples: number[],
  yBase: number,
  phiStart: number,
  phiEnd: number,
  colorTopHex: number,
  colorSideHex: number,
  opacity: number,
  wireframeOnly = false
): THREE.Group {
  const grp = new THREE.Group();
  const nR = rSamples.length;
  const nPhi = 54;

  // 1. Top curved surface of revolution
  const topPositions: number[] = [];
  const topColors: number[] = [];
  const topIndices: number[] = [];

  const cBase = new THREE.Color(colorSideHex);
  const cPeak = new THREE.Color(colorTopHex);
  const tmpC = new THREE.Color();

  let maxH = 1e-4;
  for (let i = 0; i < nR; i += 1) {
    maxH = Math.max(maxH, Math.abs(yTopSamples[i] - yBase));
  }

  for (let ir = 0; ir < nR; ir += 1) {
    const r = rSamples[ir];
    const y = yTopSamples[ir];
    const frac = Math.min(1, Math.abs(y - yBase) / maxH);
    tmpC.copy(cBase).lerp(cPeak, frac);

    for (let ip = 0; ip <= nPhi; ip += 1) {
      const phi = phiStart + (ip / nPhi) * (phiEnd - phiStart);
      topPositions.push(Math.cos(phi) * r, y, Math.sin(phi) * r);
      topColors.push(tmpC.r, tmpC.g, tmpC.b);
    }
  }

  const stride = nPhi + 1;
  for (let ir = 0; ir < nR - 1; ir += 1) {
    for (let ip = 0; ip < nPhi; ip += 1) {
      const a = ir * stride + ip;
      const b = (ir + 1) * stride + ip;
      const c = (ir + 1) * stride + (ip + 1);
      const d = ir * stride + (ip + 1);
      topIndices.push(a, d, b);
      topIndices.push(b, d, c);
    }
  }

  const topGeo = new THREE.BufferGeometry();
  topGeo.setAttribute('position', new THREE.Float32BufferAttribute(topPositions, 3));
  topGeo.setAttribute('color', new THREE.Float32BufferAttribute(topColors, 3));
  topGeo.setIndex(topIndices);
  topGeo.computeVertexNormals();

  if (wireframeOnly) {
    const wire = new THREE.Mesh(
      topGeo,
      new THREE.MeshBasicMaterial({
        color: colorTopHex,
        wireframe: true,
        transparent: true,
        opacity,
      })
    );
    grp.add(wire);
    return grp;
  }

  const surfMat = new THREE.MeshPhysicalMaterial({
    vertexColors: true,
    transparent: opacity < 0.99,
    opacity,
    side: THREE.DoubleSide,
    roughness: 0.28,
    metalness: 0.06,
    clearcoat: 0.25,
    depthWrite: opacity >= 0.95,
  });
  const topMesh = new THREE.Mesh(topGeo, surfMat);
  topMesh.renderOrder = opacity < 0.95 ? 8 : 4;
  grp.add(topMesh);

  // 2. Closed planar cross-section faces at phiStart & phiEnd + bold profile outline
  const buildCutWall = (phi: number) => {
    const cosP = Math.cos(phi);
    const sinP = Math.sin(phi);
    const wallPos: number[] = [];
    const wallIdx: number[] = [];
    const outlinePts: THREE.Vector3[] = [];

    for (let ir = 0; ir < nR; ir += 1) {
      const r = rSamples[ir];
      const x = cosP * r;
      const z = sinP * r;
      wallPos.push(x, yBase, z);
      wallPos.push(x, yTopSamples[ir], z);
      outlinePts.push(new THREE.Vector3(x, yTopSamples[ir], z));
    }
    for (let ir = 0; ir < nR - 1; ir += 1) {
      const b0 = ir * 2;
      const t0 = ir * 2 + 1;
      const b1 = (ir + 1) * 2;
      const t1 = (ir + 1) * 2 + 1;
      wallIdx.push(b0, t0, b1);
      wallIdx.push(t0, t1, b1);
    }

    const wallGeo = new THREE.BufferGeometry();
    wallGeo.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
    wallGeo.setIndex(wallIdx);
    wallGeo.computeVertexNormals();

    const wallMat = new THREE.MeshStandardMaterial({
      color: colorTopHex,
      transparent: opacity < 0.99,
      opacity: Math.min(0.92, opacity + 0.14),
      side: THREE.DoubleSide,
      roughness: 0.35,
      depthWrite: opacity >= 0.95,
    });
    const wallMesh = new THREE.Mesh(wallGeo, wallMat);
    wallMesh.renderOrder = opacity < 0.95 ? 9 : 5;
    grp.add(wallMesh);

    const outline = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(outlinePts),
      new THREE.LineBasicMaterial({ color: colorTopHex, transparent: true, opacity: 0.95 })
    );
    outline.renderOrder = 14;
    grp.add(outline);
  };

  buildCutWall(phiStart);
  buildCutWall(phiEnd);

  return grp;
}

function evalStoDensity(r: number, rPeak: number, nStar: number): number {
  if (r <= 1e-4 || rPeak <= 1e-4) return 0;
  const u = r / rPeak;
  const logP = 2 * nStar * (Math.log(u) + 1 - u);
  return Math.exp(Math.max(-35, Math.min(0, logP)));
}

export function SlaterShieldingViewer3D({
  atomicNumber,
  charge,
  symbol,
  targetLabel,
  zEff,
  sigma,
  targetRadiusPm,
  shells,
}: SlaterShieldingViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('cutaway');
  const [layerMode, setLayerMode] = useState<LayerModeId>('both');
  const [showBareRef, setShowBareRef] = useState(true);
  const [showLabels, setShowLabels] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    atomicNumber,
    charge,
    symbol,
    targetLabel,
    zEff,
    sigma,
    targetRadiusPm,
    shells,
    layerMode,
    showBareRef,
    showLabels,
    autoRotate,
  });
  propsRef.current = {
    atomicNumber,
    charge,
    symbol,
    targetLabel,
    zEff,
    sigma,
    targetRadiusPm,
    shells,
    layerMode,
    showBareRef,
    showLabels,
    autoRotate,
  };

  const apiRef = useRef<{
    rebuildScene: () => void;
    goToPreset: (id: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0xf8fafc,
      fogNear: 14,
      fogFar: 32,
      toneMappingExposure: 1.05,
      fov: 37,
      minDistance: 2.4,
      maxDistance: 12,
      maxPolarAngle: Math.PI * 0.78,
      minPolarAngle: 0.08,
      autoRotateSpeed: 0.45,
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

    camera.position.copy(CAMERA_PRESETS.cutaway.position);
    controls.target.copy(CAMERA_PRESETS.cutaway.target);
    controls.autoRotate = false;

    scene.add(new THREE.HemisphereLight(0xffffff, 0xcbd5e1, 1.05));
    const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.65);
    keyLight.position.set(5.2, 7.5, 4.8);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.75);
    fillLight.position.set(-4.5, 2.8, -3.5);
    scene.add(fillLight);

    // Calibrated polar coordinate disc at y = -0.01
    const benchTex = createBenchPolarTexture(maxAniso);
    const benchDisc = new THREE.Mesh(
      new THREE.CircleGeometry(3.2, 64),
      new THREE.MeshBasicMaterial({
        map: benchTex,
        transparent: true,
        depthWrite: false,
      })
    );
    benchDisc.rotation.x = -Math.PI / 2;
    benchDisc.position.y = -0.008;
    scene.add(benchDisc);

    const shadowTex = createContactShadowTexture({
      rgb: '15, 23, 42',
      innerAlpha: 0.16,
      midAlpha: 0.06,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.2, 6.2),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.65,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.48;
    scene.add(shadowPlane);

    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const rebuildScene = () => {
      const p = propsRef.current;

      while (stageGroup.children.length > 0) {
        const ch = stageGroup.children[0];
        stageGroup.remove(ch);
        disposeObjectTree(ch);
      }

      const showDensity = p.layerMode !== 'potential';
      const showPotential = p.layerMode !== 'density';

      const targetShell = p.shells.find((s) => s.isTarget) ?? p.shells[p.shells.length - 1];
      const rScreened = targetShell?.radiusWorld ?? 1.25;
      const bareRatio = Math.max(0.18, p.zEff / Math.max(1, p.atomicNumber));
      const rBare = Math.max(0.24, rScreened * bareRatio);
      const rMaxWorld = Math.max(2.35, (p.shells[p.shells.length - 1]?.radiusWorld ?? 1.8) + 0.65);

      const radialSamples = 96;
      const rGrid: number[] = [];
      for (let i = 0; i <= radialSamples; i += 1) {
        rGrid.push(0.08 + (i / radialSamples) * (rMaxWorld - 0.08));
      }

      // 1. Central Nuclear Potential Spine (+Z axis column at r = 0, no Rutherford balls)
      const spineHeight = 0.85 + Math.min(0.85, p.atomicNumber * 0.018);
      const spineMat = new THREE.MeshStandardMaterial({
        color: 0x1e293b,
        metalness: 0.65,
        roughness: 0.25,
      });
      const spineShaft = new THREE.Mesh(
        new THREE.CylinderGeometry(0.026, 0.036, spineHeight + 0.65, 20),
        spineMat
      );
      spineShaft.position.y = (spineHeight - 0.65) * 0.5;
      stageGroup.add(spineShaft);

      const spineTip = new THREE.Mesh(
        new THREE.ConeGeometry(0.068, 0.16, 20),
        new THREE.MeshStandardMaterial({
          color: 0x2563eb,
          metalness: 0.3,
          roughness: 0.25,
        })
      );
      spineTip.position.y = spineHeight + 0.08;
      stageGroup.add(spineTip);

      // 2. Upper Positive Relief (y >= 0): Revolved 250-deg Cutaway Radial Probability Ridges
      if (showDensity) {
        // Core & inner screening shells (amber/terracotta wave ridges)
        const screeningShells = p.shells.filter((sh) => !sh.isTarget && sh.weight > 0);
        for (let sIdx = 0; sIdx < screeningShells.length; sIdx += 1) {
          const sh = screeningShells[sIdx];
          const amp = (0.36 + (sh.count * sh.weight) * 0.065);
          const yVals = rGrid.map((r) => amp * evalStoDensity(r, sh.radiusWorld, sh.nStar));
          const isFullCore = sh.weight >= 0.99;
          const solid = buildCutawayRevolvedSolid(
            rGrid,
            yVals,
            0,
            CUT_PHI_START,
            CUT_PHI_END,
            isFullCore ? 0xd97706 : 0xf59e0b,
            isFullCore ? 0xfef3c7 : 0xfffbeb,
            isFullCore ? 0.62 : 0.48,
            false
          );
          stageGroup.add(solid);
        }

        // Probed Slater Orbital Wavefunction Ridge (cobalt-blue cutaway solid)
        const targetAmp = 1.15;
        const yTarget = rGrid.map(
          (r) => targetAmp * evalStoDensity(r, rScreened, targetShell?.nStar ?? 2)
        );
        const targetRidge = buildCutawayRevolvedSolid(
          rGrid,
          yTarget,
          0,
          CUT_PHI_START,
          CUT_PHI_END,
          0x1d4ed8,
          0x93c5fd,
          0.74,
          false
        );
        stageGroup.add(targetRidge);

        // Unscreened Bare-Nucleus Reference Ridge (amber wireframe ghost shifted inward to r_bare)
        if (p.showBareRef && p.sigma > 0.1) {
          const yBare = rGrid.map(
            (r) => targetAmp * 0.96 * evalStoDensity(r, rBare, targetShell?.nStar ?? 2)
          );
          const bareGhost = buildCutawayRevolvedSolid(
            rGrid,
            yBare,
            0,
            CUT_PHI_START,
            CUT_PHI_END,
            0xd97706,
            0xfbbf24,
            0.35,
            true
          );
          stageGroup.add(bareGhost);

          // Highlighted bare radial curve along front cut plane (phiEnd)
          const bareCutPts = rGrid.map(
            (r, idx) =>
              new THREE.Vector3(Math.cos(CUT_PHI_END) * r, yBare[idx], Math.sin(CUT_PHI_END) * r)
          );
          stageGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(bareCutPts),
              new THREE.LineBasicMaterial({ color: 0xd97706 })
            )
          );
        }
      }

      // 3. Lower Negative Relief (y <= 0): 3D Screened V_eff(r) vs Bare V_bare(r) Potential Well
      const evalPotentialY = (r: number, zVal: number) => {
        const scale = Math.max(0.2, zVal) / Math.max(1, p.atomicNumber);
        const drop = scale * (1 / (r + 0.34) - 1 / (rMaxWorld + 0.34)) * 0.92;
        return -Math.min(1.42, Math.max(0, drop));
      };

      if (showPotential) {
        const yScreenedWell = rGrid.map((r) => evalPotentialY(r, p.zEff));
        const screenedWell = buildCutawayRevolvedSolid(
          rGrid,
          yScreenedWell,
          -0.015,
          CUT_PHI_START,
          CUT_PHI_END,
          0x059669,
          0x99f6e4,
          0.78,
          false
        );
        stageGroup.add(screenedWell);

        if (p.showBareRef && p.sigma > 0.1) {
          const yBareWell = rGrid.map((r) => evalPotentialY(r, p.atomicNumber));
          const bareWellWire = buildCutawayRevolvedSolid(
            rGrid,
            yBareWell,
            -0.015,
            CUT_PHI_START,
            CUT_PHI_END,
            0xd97706,
            0xfbbf24,
            0.34,
            true
          );
          stageGroup.add(bareWellWire);

          const bareWellEdge = rGrid.map(
            (r, idx) =>
              new THREE.Vector3(
                Math.cos(CUT_PHI_END) * r,
                yBareWell[idx],
                Math.sin(CUT_PHI_END) * r
              )
          );
          stageGroup.add(
            new THREE.Line(
              new THREE.BufferGeometry().setFromPoints(bareWellEdge),
              new THREE.LineBasicMaterial({ color: 0xd97706 })
            )
          );
        }
      }

      // 4. Cutaway Cross-Section Alignment Guides (linking r_bare -> r_max and P(r) -> V_eff(r))
      const cutCos = Math.cos(CUT_PHI_END);
      const cutSin = Math.sin(CUT_PHI_END);

      // Screened peak marker pin
      const topPeakY = showDensity ? 1.15 : 0.04;
      const botWellY = showPotential ? evalPotentialY(rScreened, p.zEff) : -0.02;
      const peakPinGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(cutCos * rScreened, topPeakY, cutSin * rScreened),
        new THREE.Vector3(cutCos * rScreened, botWellY, cutSin * rScreened),
      ]);
      stageGroup.add(
        new THREE.Line(
          peakPinGeo,
          new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.85 })
        )
      );

      const peakNode = new THREE.Mesh(
        new THREE.SphereGeometry(0.048, 16, 16),
        new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.2 })
      );
      peakNode.position.set(cutCos * rScreened, showDensity ? 1.15 : 0, cutSin * rScreened);
      stageGroup.add(peakNode);

      if (showPotential) {
        const wellNode = new THREE.Mesh(
          new THREE.SphereGeometry(0.044, 16, 16),
          new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.2 })
        );
        wellNode.position.set(cutCos * rScreened, botWellY, cutSin * rScreened);
        stageGroup.add(wellNode);
      }

      // Bare reference pin + outward shift indicator on the equatorial plane
      if (p.showBareRef && p.sigma > 0.1 && rScreened - rBare > 0.12) {
        const bareTopY = showDensity ? 1.1 : 0.04;
        const bareBotY = showPotential ? evalPotentialY(rBare, p.atomicNumber) : -0.02;
        const barePinGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(cutCos * rBare, bareTopY, cutSin * rBare),
          new THREE.Vector3(cutCos * rBare, bareBotY, cutSin * rBare),
        ]);
        stageGroup.add(
          new THREE.Line(
            barePinGeo,
            new THREE.LineBasicMaterial({ color: 0xd97706, transparent: true, opacity: 0.72 })
          )
        );

        // Equatorial arc connecting bare peak to screened peak in the cutaway wedge
        const arcPts: THREE.Vector3[] = [];
        for (let i = 0; i <= 24; i += 1) {
          const a = CUT_PHI_END + (i / 24) * (Math.PI * 0.24);
          arcPts.push(new THREE.Vector3(Math.cos(a) * rScreened, 0.006, Math.sin(a) * rScreened));
        }
        stageGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints(arcPts),
            new THREE.LineBasicMaterial({ color: 0x1d4ed8, transparent: true, opacity: 0.7 })
          )
        );
      }

      // 5. Crisp Light-Theme Sprite Callouts
      if (p.showLabels) {
        const ionTxt =
          p.charge === 0
            ? p.symbol
            : `${p.symbol}${Math.abs(p.charge) === 1 ? '' : Math.abs(p.charge)}${
                p.charge > 0 ? '+' : '-'
              }`;
        const nucBadge = createAxisBadgeSprite(
          `+Z = ${p.atomicNumber}`,
          `Core (${ionTxt})`,
          '#334155',
          maxAniso
        );
        nucBadge.position.set(0, spineHeight + 0.36, 0);
        stageGroup.add(nucBadge);

        const probedBadge = createAxisBadgeSprite(
          `Z_eff = ${p.zEff.toFixed(2)}`,
          `(${p.targetLabel}) r_max = ${p.targetRadiusPm.toFixed(0)} pm`,
          '#1d4ed8',
          maxAniso
        );
        probedBadge.position.set(
          cutCos * rScreened + 0.25,
          showDensity ? 1.44 : 0.36,
          cutSin * rScreened + 0.15
        );
        stageGroup.add(probedBadge);

        if (showPotential && p.sigma > 0.08) {
          const wellBadge = createAxisBadgeSprite(
            `σ = ${p.sigma.toFixed(2)}`,
            `Shallow V_eff(r)`,
            '#059669',
            maxAniso
          );
          wellBadge.position.set(cutCos * rScreened + 0.32, botWellY - 0.24, cutSin * rScreened + 0.1);
          stageGroup.add(wellBadge);
        }
      }
    };

    rebuildScene();

    let camTargetPos = CAMERA_PRESETS.cutaway.position.clone();
    let camTargetLook = CAMERA_PRESETS.cutaway.target.clone();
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
      rebuildScene,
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
      rebuildScene();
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
      shadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.rebuildScene();
  }, [
    atomicNumber,
    charge,
    symbol,
    targetLabel,
    zEff,
    sigma,
    targetRadiusPm,
    shells,
    layerMode,
    showBareRef,
    showLabels,
  ]);

  useEffect(() => {
    apiRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  const handlePresetClick = (presetId: CameraPresetId) => {
    setActivePreset(presetId);
    apiRef.current?.goToPreset(presetId);
  };

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      <div
        ref={mountRef}
        className="relative h-[400px] w-full cursor-grab active:cursor-grabbing sm:h-[450px]"
        aria-label="Interactive 3D Slater radial density and Coulomb potential topography cutaway"
      >
        {/* Minimal Top-Left Key */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200/90 bg-white/92 px-3 py-1.5 text-[11px] text-slate-700 shadow-xs dark:border-slate-700/90 dark:bg-slate-900/92 dark:text-slate-200">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-xs bg-blue-700 dark:bg-blue-500" />
            Probed <KatexInline tex={`(${targetLabel})`} />
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-xs bg-amber-600 dark:bg-amber-500" />
            Core <KatexInline tex="\sigma" /> &amp; Bare <KatexInline tex="Z" />
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium">
            <span className="h-2.5 w-2.5 rounded-xs bg-emerald-600 dark:bg-emerald-500" />
            Potential <KatexInline tex="V_{\mathrm{eff}}" />
          </span>
        </div>

        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-700 dark:text-slate-300">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-500 dark:text-slate-400">
              <KatexInline
                tex={`\\mathrm{${symbol}} \\cdot Z_{\\mathrm{eff}} = ${zEff.toFixed(
                  2
                )}\\;(\\sigma = ${sigma.toFixed(2)})`}
              />
            </p>
          </div>
        )}
      </div>

      {/* Unified Bottom Viewport Dock */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200 bg-white px-3.5 py-2.5 dark:border-slate-800 dark:bg-slate-950">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <label htmlFor="sl-cam-preset" className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              View
            </label>
            <select
              id="sl-cam-preset"
              value={activePreset}
              onChange={(e) => handlePresetClick(e.target.value as CameraPresetId)}
              className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {(Object.values(CAMERA_PRESETS) as CameraPreset[]).map((cp) => (
                <option key={cp.id} value={cp.id}>
                  {cp.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            <label htmlFor="sl-vis-mode" className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Layer
            </label>
            <select
              id="sl-vis-mode"
              value={layerMode}
              onChange={(e) => setLayerMode(e.target.value as LayerModeId)}
              className="rounded-md border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              <option value="both">Density &amp; Potential</option>
              <option value="density">Radial Density Only</option>
              <option value="potential">Potential Well Only</option>
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowBareRef((v) => !v)}
            aria-pressed={showBareRef}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showBareRef
                ? 'border-amber-600 bg-amber-50 text-amber-900 dark:border-amber-600 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Bare <KatexInline tex="Z" />
          </button>
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            aria-pressed={showLabels}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              showLabels
                ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Labels
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            className={`rounded-md border px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              autoRotate
                ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200'
                : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            Rotate
          </button>
          <button
            type="button"
            onClick={() => {
              setLayerMode('both');
              setShowBareRef(true);
              handlePresetClick('cutaway');
            }}
            className="inline-flex items-center gap-1 rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            Reset View
          </button>
        </div>
      </div>
    </div>
  );
}
