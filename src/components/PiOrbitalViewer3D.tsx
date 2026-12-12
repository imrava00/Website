import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import {
  buildSurfaceNetsWireframeMesh,
  createContactShadowTexture,
  createOrbitalWireframeMaterial,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

export interface PiAtom3D {
  id: number;
  label: string;
  x: number;
  z: number;
  coeff: number;
  isHeteroN?: boolean;
}

export interface PiBond3D {
  a: number;
  b: number;
  isDouble?: boolean;
}

export interface PiOrbitalViewer3DProps {
  moleculeName: string;
  formulaTex: string;
  levelLabelTex: string;
  energyTex: string;
  badgeText?: string;
  nodalCount: number;
  atoms: PiAtom3D[];
  bonds: PiBond3D[];
}

const UP_VEC = new THREE.Vector3(0, 1, 0);
const _dirVec = new THREE.Vector3();
const _quat = new THREE.Quaternion();

function createTeardropLobeWireGeometry(): THREE.BufferGeometry {
  const nLat = 14;
  const nLon = 18;
  const positions: number[] = [];

  const pt = (i: number, j: number): [number, number, number] => {
    const t = i / nLat;
    const r = Math.pow(Math.sin(Math.PI * t), 0.78) * (0.28 + 0.72 * Math.sqrt(t)) * 0.56;
    const y = t * 1.32;
    const phi = (j / nLon) * Math.PI * 2;
    return [r * Math.cos(phi), y, r * Math.sin(phi)];
  };

  for (let i = 0; i < nLat; i += 1) {
    for (let j = 0; j < nLon; j += 1) {
      const p00 = pt(i, j);
      const p10 = pt(i + 1, j);
      positions.push(...p00, ...p10);
      if (i > 0) {
        const p01 = pt(i, (j + 1) % nLon);
        positions.push(...p00, ...p01);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return geo;
}

function computeHydrogenPositions(
  atoms: PiAtom3D[],
  bonds: PiBond3D[]
): Array<{ parentIdx: number; hx: number; hz: number }> {
  const neighbors: number[][] = atoms.map(() => []);
  for (const b of bonds) {
    if (b.a >= 0 && b.a < atoms.length && b.b >= 0 && b.b < atoms.length) {
      neighbors[b.a].push(b.b);
      neighbors[b.b].push(b.a);
    }
  }

  const chLen = 0.88;
  const hydrogens: Array<{ parentIdx: number; hx: number; hz: number }> = [];

  atoms.forEach((atom, idx) => {
    if (atom.isHeteroN) return;
    const nbrs = neighbors[idx];
    if (nbrs.length === 1) {
      const nb = atoms[nbrs[0]];
      const bx = atom.x - nb.x;
      const bz = atom.z - nb.z;
      const baseAngle = Math.atan2(bz, bx);
      const a1 = baseAngle + Math.PI / 3;
      const a2 = baseAngle - Math.PI / 3;
      hydrogens.push(
        { parentIdx: idx, hx: atom.x + chLen * Math.cos(a1), hz: atom.z + chLen * Math.sin(a1) },
        { parentIdx: idx, hx: atom.x + chLen * Math.cos(a2), hz: atom.z + chLen * Math.sin(a2) }
      );
    } else if (nbrs.length === 2) {
      const n1 = atoms[nbrs[0]];
      const n2 = atoms[nbrs[1]];
      let vx1 = n1.x - atom.x;
      let vz1 = n1.z - atom.z;
      let vx2 = n2.x - atom.x;
      let vz2 = n2.z - atom.z;
      const l1 = Math.hypot(vx1, vz1) || 1;
      const l2 = Math.hypot(vx2, vz2) || 1;
      vx1 /= l1;
      vz1 /= l1;
      vx2 /= l2;
      vz2 /= l2;
      let ox = -(vx1 + vx2);
      let oz = -(vz1 + vz2);
      const oLen = Math.hypot(ox, oz);
      if (oLen < 1e-4) {
        ox = -vz1;
        oz = vx1;
      } else {
        ox /= oLen;
        oz /= oLen;
      }
      hydrogens.push({ parentIdx: idx, hx: atom.x + chLen * ox, hz: atom.z + chLen * oz });
    }
  });

  return hydrogens;
}

function buildCylinderBetween(
  p1: THREE.Vector3,
  p2: THREE.Vector3,
  radius: number,
  mat: THREE.Material
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(p2, p1);
  const len = Math.max(0.05, dir.length());
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, len, 14), mat);
  mesh.position.copy(p1).addScaledVector(dir, 0.5);
  _dirVec.copy(dir).normalize();
  _quat.setFromUnitVectors(UP_VEC, _dirVec);
  mesh.quaternion.copy(_quat);
  mesh.castShadow = true;
  return mesh;
}

function buildDelocalizedPiWireMeshes(
  atoms: PiAtom3D[]
): [THREE.LineSegments | null, THREE.LineSegments | null] {
  if (atoms.length === 0) return [null, null];
  let maxAbs = 0;
  let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const a of atoms) {
    if (Math.abs(a.coeff) > maxAbs) maxAbs = Math.abs(a.coeff);
    if (a.x < minX) minX = a.x;
    if (a.x > maxX) maxX = a.x;
    if (a.z < minZ) minZ = a.z;
    if (a.z > maxZ) maxZ = a.z;
  }
  if (maxAbs < 1e-6) return [null, null];

  const padXZ = 1.65;
  const xMin = minX - padXZ;
  const xMax = maxX + padXZ;
  const zMin = minZ - padXZ;
  const zMax = maxZ + padXZ;
  const yMin = -1.85;
  const yMax = 1.85;

  const spanX = xMax - xMin;
  const spanZ = zMax - zMin;
  const nx = Math.min(48, Math.max(26, Math.round(spanX * 3.8)));
  const ny = 22;
  const nz = Math.min(34, Math.max(20, Math.round(spanZ * 3.8)));

  const dx = spanX / nx;
  const dy = (yMax - yMin) / ny;
  const dz = spanZ / nz;

  const normAtoms = atoms.map((a) => ({
    x: a.x,
    z: a.z,
    c: a.coeff / maxAbs,
  }));

  const field = new Float32Array((nx + 1) * (ny + 1) * (nz + 1));
  const fIdx = (ix: number, iy: number, iz: number) =>
    (ix * (ny + 1) + iy) * (nz + 1) + iz;

  const zeta = 1.45;
  for (let ix = 0; ix <= nx; ix += 1) {
    const wx = xMin + ix * dx;
    for (let iz = 0; iz <= nz; iz += 1) {
      const wz = zMin + iz * dz;
      for (let iy = 0; iy <= ny; iy += 1) {
        const wy = yMin + iy * dy;
        let psi = 0;
        for (let k = 0; k < normAtoms.length; k += 1) {
          const at = normAtoms[k];
          const ddx = wx - at.x;
          const ddz = wz - at.z;
          const dist2 = ddx * ddx + wy * wy + ddz * ddz;
          if (dist2 > 11.5) continue;
          const r = Math.sqrt(dist2);
          psi += at.c * wy * Math.exp(-zeta * r);
        }
        field[fIdx(ix, iy, iz)] = psi;
      }
    }
  }

  const iso = 0.085;
  const posMesh = buildSurfaceNetsWireframeMesh({
    field,
    nx,
    ny,
    nz,
    xMin,
    dx,
    yMin,
    dy,
    zMin,
    dz,
    iso,
    sign: 1,
    opacity: 0.86,
  });
  const negMesh = buildSurfaceNetsWireframeMesh({
    field,
    nx,
    ny,
    nz,
    xMin,
    dx,
    yMin,
    dy,
    zMin,
    dz,
    iso,
    sign: -1,
    opacity: 0.86,
  });

  return [posMesh, negMesh];
}

function buildNodalPlaneAt(
  cx: number,
  cz: number,
  normalX: number,
  normalZ: number
): THREE.Group {
  const group = new THREE.Group();
  const planeGeo = new THREE.PlaneGeometry(1.5, 2.5);
  const planeMat = new THREE.MeshBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(planeGeo, planeMat);
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(planeGeo),
    new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.45 })
  );
  group.add(mesh, edges);

  const normal = new THREE.Vector3(normalX, 0, normalZ).normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), normal);
  group.position.set(cx, 0, cz);
  return group;
}

export function PiOrbitalViewer3D({
  moleculeName,
  formulaTex,
  levelLabelTex,
  energyTex,
  badgeText,
  nodalCount,
  atoms,
  bonds,
}: PiOrbitalViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [surfaceMode, setSurfaceMode] = useState<'lcao' | 'delocalized'>('lcao');
  const [showNodes, setShowNodes] = useState(true);
  const [showHydrogens, setShowHydrogens] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const topologyKey = useMemo(
    () =>
      `${atoms.length}:${bonds.length}:${atoms
        .map((a) => `${a.x.toFixed(2)},${a.z.toFixed(2)},${a.isHeteroN ? 'N' : 'C'}`)
        .join(';')}`,
    [atoms, bonds]
  );

  const boundRadius = useMemo(() => {
    let maxR = 1.6;
    for (const a of atoms) {
      const r = Math.hypot(a.x, a.z);
      if (r > maxR) maxR = r;
    }
    return maxR + 0.9;
  }, [atoms]);

  const propsRef = useRef({
    atoms,
    bonds,
    surfaceMode,
    showNodes,
    showHydrogens,
    autoRotate,
    boundRadius,
    topologyKey,
  });
  propsRef.current = {
    atoms,
    bonds,
    surfaceMode,
    showNodes,
    showHydrogens,
    autoRotate,
    boundRadius,
    topologyKey,
  };

  const sceneControlRef = useRef<{
    rebuildScene: (reframeCamera: boolean) => void;
    resetCamera: () => void;
    setAutoRotate: (v: boolean) => void;
  } | null>(null);

  const prevTopologyRef = useRef<string>(topologyKey);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeSceneContext(container, {
      background: 0xf8fafc,
      fogNear: 20,
      fogFar: 55,
      toneMappingExposure: 1.06,
      fov: 36,
      far: 120,
      minWidth: 300,
      minHeight: 320,
      dampingFactor: 0.075,
      minDistance: 2.8,
      maxDistance: 28,
      enablePan: false,
      autoRotateSpeed: 1.15,
    });
    if (!ctx) {
      setWebglUnavailable(true);
      return;
    }

    const { renderer, scene, camera, controls, isSoftwareGl, prefersReduced } = ctx;

    const getFramedPos = (r: number) =>
      new THREE.Vector3(r * 0.36, Math.max(2.7, r * 0.82), Math.max(4.5, r * 1.48));

    let defaultCamPos = getFramedPos(propsRef.current.boundRadius);
    camera.position.copy(defaultCamPos);
    controls.target.set(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x94a3b8, 0.92);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.8);
    keyLight.position.set(6, 9, 5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 28;
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -10;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.9);
    rimLight.position.set(-6, 4, -6);
    scene.add(rimLight);

    const shadowTex = createContactShadowTexture({
      rgb: '15, 23, 42',
      innerRadius: 12,
      outerRadius: 124,
      innerAlpha: 0.16,
      midAlpha: 0.05,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.75;
    scene.add(shadowPlane);

    const moleculeGroup = new THREE.Group();
    scene.add(moleculeGroup);

    const rebuildScene = (reframeCamera: boolean) => {
      while (moleculeGroup.children.length > 0) {
        const child = moleculeGroup.children[0];
        moleculeGroup.remove(child);
        disposeObjectTree(child);
      }

      const {
        atoms: curAtoms,
        bonds: curBonds,
        surfaceMode: sMode,
        showNodes: nodesOn,
        showHydrogens: hOn,
        boundRadius: rBound,
      } = propsRef.current;

      const shadowSpan = Math.max(5.5, rBound * 2.5);
      shadowPlane.scale.set(shadowSpan, shadowSpan * 0.75, 1);

      if (reframeCamera) {
        defaultCamPos = getFramedPos(rBound);
        controls.target.set(0, 0, 0);
      }

      // 1. Carbon / Nitrogen Atoms
      const cGeo = new THREE.SphereGeometry(0.24, 24, 24);
      const cMat = new THREE.MeshPhysicalMaterial({
        color: 0x1e293b,
        roughness: 0.3,
        metalness: 0.12,
        clearcoat: 0.35,
      });
      const nMat = new THREE.MeshPhysicalMaterial({
        color: 0x0f766e,
        roughness: 0.28,
        metalness: 0.1,
        clearcoat: 0.4,
      });

      for (const a of curAtoms) {
        const mesh = new THREE.Mesh(cGeo, a.isHeteroN ? nMat : cMat);
        mesh.position.set(a.x, 0, a.z);
        mesh.castShadow = true;
        moleculeGroup.add(mesh);
      }

      // 2. Sigma/Pi Framework Bonds
      const bondMat = new THREE.MeshStandardMaterial({
        color: 0x64748b,
        metalness: 0.35,
        roughness: 0.36,
      });

      for (const b of curBonds) {
        const a1 = curAtoms[b.a];
        const a2 = curAtoms[b.b];
        if (!a1 || !a2) continue;
        const p1 = new THREE.Vector3(a1.x, 0, a1.z);
        const p2 = new THREE.Vector3(a2.x, 0, a2.z);

        if (b.isDouble) {
          const dx = a2.x - a1.x;
          const dz = a2.z - a1.z;
          const len = Math.hypot(dx, dz) || 1;
          const offset = new THREE.Vector3(-dz / len, 0, dx / len).multiplyScalar(0.068);
          moleculeGroup.add(
            buildCylinderBetween(p1.clone().add(offset), p2.clone().add(offset), 0.044, bondMat),
            buildCylinderBetween(p1.clone().sub(offset), p2.clone().sub(offset), 0.044, bondMat)
          );
        } else {
          moleculeGroup.add(buildCylinderBetween(p1, p2, 0.062, bondMat));
        }
      }

      // 3. Hydrogens
      if (hOn) {
        const hydrogens = computeHydrogenPositions(curAtoms, curBonds);
        const hGeo = new THREE.SphereGeometry(0.155, 18, 18);
        const hMat = new THREE.MeshPhysicalMaterial({
          color: 0xe2e8f0,
          roughness: 0.28,
          metalness: 0.05,
          clearcoat: 0.3,
        });
        const chBondMat = new THREE.MeshStandardMaterial({
          color: 0x94a3b8,
          metalness: 0.25,
          roughness: 0.4,
        });

        for (const h of hydrogens) {
          const parent = curAtoms[h.parentIdx];
          if (!parent) continue;
          const p1 = new THREE.Vector3(parent.x, 0, parent.z);
          const p2 = new THREE.Vector3(h.hx, 0, h.hz);
          moleculeGroup.add(buildCylinderBetween(p1, p2, 0.042, chBondMat));
          const hSphere = new THREE.Mesh(hGeo, hMat);
          hSphere.position.copy(p2);
          hSphere.castShadow = true;
          moleculeGroup.add(hSphere);
        }
      }

      // 4. 3D Pi-Orbital Wavefunction
      let maxAbs = 0;
      for (const a of curAtoms) {
        if (Math.abs(a.coeff) > maxAbs) maxAbs = Math.abs(a.coeff);
      }
      maxAbs = Math.max(maxAbs, 1e-6);

      if (sMode === 'delocalized') {
        const [posWire, negWire] = buildDelocalizedPiWireMeshes(curAtoms);
        if (posWire) moleculeGroup.add(posWire);
        if (negWire) moleculeGroup.add(negWire);
      } else {
        const lobeWireGeo = createTeardropLobeWireGeometry();
        const posMat = createOrbitalWireframeMaterial(1, 0.84);
        const negMat = createOrbitalWireframeMaterial(-1, 0.84);
        const nodeRingGeo = new THREE.RingGeometry(0.28, 0.34, 24);
        const nodeRingMat = new THREE.MeshBasicMaterial({
          color: 0x64748b,
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.65,
        });

        for (const a of curAtoms) {
          const rel = Math.abs(a.coeff) / maxAbs;
          if (rel < 0.03) {
            const ring = new THREE.Mesh(nodeRingGeo, nodeRingMat);
            ring.rotation.x = -Math.PI / 2;
            ring.position.set(a.x, 0.01, a.z);
            moleculeGroup.add(ring);
            continue;
          }

          const lobeScale = 0.42 + 0.74 * Math.sqrt(rel);
          const upperMat = a.coeff >= 0 ? posMat : negMat;
          const lowerMat = a.coeff >= 0 ? negMat : posMat;

          const topLobe = new THREE.LineSegments(lobeWireGeo, upperMat);
          topLobe.position.set(a.x, 0.06, a.z);
          topLobe.scale.set(lobeScale * 0.9, lobeScale, lobeScale * 0.9);
          moleculeGroup.add(topLobe);

          const botLobe = new THREE.LineSegments(lobeWireGeo, lowerMat);
          botLobe.position.set(a.x, -0.06, a.z);
          botLobe.rotation.x = Math.PI;
          botLobe.scale.set(lobeScale * 0.9, lobeScale, lobeScale * 0.9);
          moleculeGroup.add(botLobe);
        }
      }

      // 5. Nodal Planes (sign flips along bonds + zero-node atoms between opposite neighbors)
      if (nodesOn) {
        const bondNeighbors: number[][] = curAtoms.map(() => []);
        for (const b of curBonds) {
          const a1 = curAtoms[b.a];
          const a2 = curAtoms[b.b];
          if (!a1 || !a2) continue;
          bondNeighbors[b.a].push(b.b);
          bondNeighbors[b.b].push(b.a);

          if (a1.coeff * a2.coeff < -1e-4) {
            const mx = (a1.x + a2.x) * 0.5;
            const mz = (a1.z + a2.z) * 0.5;
            moleculeGroup.add(buildNodalPlaneAt(mx, mz, a2.x - a1.x, a2.z - a1.z));
          }
        }

        curAtoms.forEach((a, idx) => {
          if (Math.abs(a.coeff) / maxAbs >= 0.03) return;
          const nbrs = bondNeighbors[idx];
          if (nbrs.length === 2) {
            const n1 = curAtoms[nbrs[0]];
            const n2 = curAtoms[nbrs[1]];
            if (n1.coeff * n2.coeff < -1e-4) {
              moleculeGroup.add(buildNodalPlaneAt(a.x, a.z, n2.x - n1.x, n2.z - n1.z));
            }
          }
        });
      }
    };

    rebuildScene(true);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let transitionActive = false;
    let camTargetPos = defaultCamPos.clone();
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      try {
        const gl = renderer.getContext() as WebGL2RenderingContext;
        const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
        gl.flush();
        if (!sync) {
          frameId = window.setTimeout(cb, 80);
          return;
        }
        const poll = () => {
          const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } catch {
        frameId = window.setTimeout(cb, 80);
      }
    }

    function requestRender() {
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        renderDirty = false;
        const now = performance.now();
        const delta = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (transitionActive) {
          camera.position.x = THREE.MathUtils.damp(camera.position.x, camTargetPos.x, 7, delta);
          camera.position.y = THREE.MathUtils.damp(camera.position.y, camTargetPos.y, 7, delta);
          camera.position.z = THREE.MathUtils.damp(camera.position.z, camTargetPos.z, 7, delta);
          if (camera.position.distanceTo(camTargetPos) < 0.03) {
            camera.position.copy(camTargetPos);
            transitionActive = false;
          }
        }

        const needsAnotherFrame =
          controls.update() ||
          transitionActive ||
          (propsRef.current.autoRotate && !isSoftwareGl && !prefersReduced);

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || needsAnotherFrame) {
            requestRender();
          }
        };

        if (isSoftwareGl) {
          afterDraw(done);
        } else {
          done();
        }
      });
    }

    sceneControlRef.current = {
      rebuildScene: (reframeCamera: boolean) => {
        rebuildScene(reframeCamera);
        if (reframeCamera) {
          camTargetPos = defaultCamPos.clone();
          transitionActive = true;
        }
        requestRender();
      },
      resetCamera: () => {
        camTargetPos = defaultCamPos.clone();
        transitionActive = true;
        controls.target.set(0, 0, 0);
        requestRender();
      },
      setAutoRotate: (v: boolean) => {
        controls.autoRotate = v && !isSoftwareGl && !prefersReduced;
        if (controls.autoRotate) requestRender();
      },
    };

    const handleControlStart = () => {
      transitionActive = false;
    };
    const handleControlChange = () => {
      requestRender();
    };
    controls.addEventListener('start', handleControlStart);
    controls.addEventListener('change', handleControlChange);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
    };
    const handleContextRestored = () => {
      rebuildScene(false);
      requestRender();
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
      requestRender();
    });
    resizeObserver.observe(container);

    requestRender();

    return () => {
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', handleControlStart);
      controls.removeEventListener('change', handleControlChange);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);
      shadowTex.dispose();
      ctx.dispose();
      sceneControlRef.current = null;
    };
  }, []);

  useEffect(() => {
    const topologyChanged = prevTopologyRef.current !== topologyKey;
    prevTopologyRef.current = topologyKey;
    sceneControlRef.current?.rebuildScene(topologyChanged);
  }, [atoms, bonds, surfaceMode, showNodes, showHydrogens, topologyKey]);

  useEffect(() => {
    sceneControlRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900">
      {/* Top-Left Minimal Spec Header */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-sm rounded-lg border border-slate-200 bg-white/95 px-3.5 py-2.5 shadow-xs dark:border-slate-700 dark:bg-slate-900/95">
        <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          <span className="font-semibold text-slate-800 dark:text-slate-100">{moleculeName}</span>
          <span aria-hidden="true">·</span>
          <KatexInline tex={formulaTex} className="font-semibold text-slate-700 dark:text-slate-200" />
          {badgeText && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{badgeText}</span>
            </>
          )}
        </div>
        <h3 className="mt-0.5 text-base font-semibold text-slate-900 dark:text-slate-100">
          <KatexInline tex={levelLabelTex} />{' '}
          <span className="ml-1.5 text-xs font-mono font-medium text-slate-600 dark:text-slate-400">
            (<KatexInline tex={energyTex} />)
          </span>
        </h3>
        <div className="mt-1 flex items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-500" aria-hidden="true" />
            <KatexInline tex="\psi > 0" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-rose-600 dark:bg-rose-500" aria-hidden="true" />
            <KatexInline tex="\psi < 0" />
          </span>
          <span className="text-slate-500 font-mono dark:text-slate-400">
            {nodalCount} {nodalCount === 1 ? 'node' : 'nodes'}
          </span>
        </div>
      </div>

      {/* Isolated 3D WebGL Viewport */}
      <div
        ref={mountRef}
        className="relative h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
        aria-label={`Interactive 3D pi molecular orbital viewer for ${moleculeName}`}
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">
              {moleculeName} (<KatexInline tex={formulaTex} />) · <KatexInline tex={levelLabelTex} />.
            </p>
          </div>
        )}
      </div>

      {/* Collapsible Bottom Control Dock */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex w-[95%] max-w-2xl -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white/95 px-2.5 py-1 text-[11px] font-medium text-slate-700 shadow-xs hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-900/95 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {dockCollapsed ? (
            <>
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
              Show Controls
            </>
          ) : (
            <>
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
              Hide Controls
            </>
          )}
        </button>

        {!dockCollapsed && (
          <div className="pointer-events-auto flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-sm dark:border-slate-700 dark:bg-slate-900/95">
            <div className="flex flex-wrap items-center gap-1.5">
              <LatexSelect
                id="pi-surface-mode"
                ariaLabel="Pi orbital representation"
                compact
                menuPosition="top"
                value={surfaceMode}
                onChange={(val) => setSurfaceMode(val as 'lcao' | 'delocalized')}
                className="min-w-[148px]"
                options={[
                  {
                    value: 'lcao',
                    label: (
                      <span>
                        <KatexInline tex="2p_z" /> Lobes (LCAO)
                      </span>
                    ),
                  },
                  {
                    value: 'delocalized',
                    label: (
                      <span>
                        Delocalized <KatexInline tex="\psi" />
                      </span>
                    ),
                  },
                ]}
              />
              <button
                type="button"
                onClick={() => setShowNodes((v) => !v)}
                aria-pressed={showNodes}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showNodes
                    ? 'border-blue-700 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Nodal Planes ({nodalCount})
              </button>
              <button
                type="button"
                onClick={() => setShowHydrogens((v) => !v)}
                aria-pressed={showHydrogens}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showHydrogens
                    ? 'border-slate-900 bg-slate-100 text-slate-900 dark:border-slate-500 dark:bg-slate-800 dark:text-slate-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Hydrogens
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                aria-pressed={autoRotate}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  autoRotate
                    ? 'border-slate-900 bg-slate-900 text-white dark:border-blue-500 dark:bg-blue-600'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Orbit
              </button>
              <button
                type="button"
                onClick={() => sceneControlRef.current?.resetCamera()}
                aria-label="Reset camera view"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 cursor-pointer whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
