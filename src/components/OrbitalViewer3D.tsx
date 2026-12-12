import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  evalPsiCartesian,
  type AtomicOrbitalSpec,
} from '../data/orbitals';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import {
  buildSurfaceNetsWireframeMesh,
  createContactShadowTexture,
  createOrbitalWireframeMaterial,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

interface OrbitalViewer3DProps {
  orbital: AtomicOrbitalSpec;
}

// Map chemistry coordinates (x, y, z) -> Three.js right-handed world (y, z, x)
// so chemistry +z points straight up (+Y), +x points front-left (+Z), +y points front-right (+X)
function chemToWorld(cx: number, cy: number, cz: number): [number, number, number] {
  return [cy, cz, cx];
}

function createAxisLabelSprite(text: string): THREE.Sprite {
  const isDark =
    typeof document !== 'undefined' && document.documentElement.classList.contains('dark');
  const canvas = document.createElement('canvas');
  canvas.width = 96;
  canvas.height = 96;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.clearRect(0, 0, 96, 96);
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';
    ctx.font = 'italic 600 54px "CMU Serif", "KaTeX_Math", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 48, 48);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(0.45, 0.45, 1);
  return sprite;
}

function buildSphericalHarmonicWireMesh(
  orbital: AtomicOrbitalSpec,
  sign: 1 | -1
): THREE.LineSegments | null {
  const nTheta = 32;
  const nPhi = 54;

  let maxAbs = 0;
  const gridVals = new Float32Array((nTheta + 1) * nPhi);
  for (let i = 0; i <= nTheta; i += 1) {
    const theta = (i / nTheta) * Math.PI;
    for (let j = 0; j < nPhi; j += 1) {
      const phi = (j / nPhi) * Math.PI * 2;
      const val = orbital.angularValue(theta, phi);
      gridVals[i * nPhi + j] = val;
      if (Math.abs(val) > maxAbs) maxAbs = Math.abs(val);
    }
  }

  if (maxAbs < 1e-6) return null;
  const targetRadius = 1.95;
  const scale = targetRadius / maxAbs;

  const radii = new Float32Array((nTheta + 1) * nPhi);
  const pts = new Float32Array((nTheta + 1) * nPhi * 3);

  for (let i = 0; i <= nTheta; i += 1) {
    const theta = (i / nTheta) * Math.PI;
    const sinT = Math.sin(theta);
    const cosT = Math.cos(theta);
    for (let j = 0; j < nPhi; j += 1) {
      const idx = i * nPhi + j;
      const raw = gridVals[idx] * sign;
      const r = raw > 0 ? raw * scale : 0;
      radii[idx] = r;
      const phi = (j / nPhi) * Math.PI * 2;
      const cx = r * sinT * Math.cos(phi);
      const cy = r * sinT * Math.sin(phi);
      const cz = r * cosT;
      const [wx, wy, wz] = chemToWorld(cx, cy, cz);
      pts[idx * 3] = wx;
      pts[idx * 3 + 1] = wy;
      pts[idx * 3 + 2] = wz;
    }
  }

  const positions: number[] = [];
  const eps = 1e-4;
  for (let i = 0; i < nTheta; i += 1) {
    for (let j = 0; j < nPhi; j += 1) {
      const jNext = (j + 1) % nPhi;
      const i00 = i * nPhi + j;
      const i10 = (i + 1) * nPhi + j;
      const i01 = i * nPhi + jNext;

      if (radii[i00] > eps || radii[i10] > eps) {
        positions.push(
          pts[i00 * 3], pts[i00 * 3 + 1], pts[i00 * 3 + 2],
          pts[i10 * 3], pts[i10 * 3 + 1], pts[i10 * 3 + 2]
        );
      }
      if (i > 0 && (radii[i00] > eps || radii[i01] > eps)) {
        positions.push(
          pts[i00 * 3], pts[i00 * 3 + 1], pts[i00 * 3 + 2],
          pts[i01 * 3], pts[i01 * 3 + 1], pts[i01 * 3 + 2]
        );
      }
    }
  }

  if (positions.length === 0) return null;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  return new THREE.LineSegments(geo, createOrbitalWireframeMaterial(sign, 0.85));
}

function computePsiGrid(orbital: AtomicOrbitalSpec) {
  const n = 34;
  const boxA0 = orbital.n === 2 ? 8.5 : orbital.n === 3 ? 16.5 : 25;
  const worldHalf = 2.15;
  const stepA0 = (2 * boxA0) / n;
  const toWorldScale = worldHalf / boxA0;

  const field = new Float32Array((n + 1) * (n + 1) * (n + 1));
  const fIdx = (ix: number, iy: number, iz: number) =>
    (ix * (n + 1) + iy) * (n + 1) + iz;

  let maxAbs = 0;
  for (let ix = 0; ix <= n; ix += 1) {
    const x = -boxA0 + ix * stepA0;
    for (let iy = 0; iy <= n; iy += 1) {
      const y = -boxA0 + iy * stepA0;
      for (let iz = 0; iz <= n; iz += 1) {
        const z = -boxA0 + iz * stepA0;
        const val = evalPsiCartesian(orbital, x, y, z);
        field[fIdx(ix, iy, iz)] = val;
        const a = Math.abs(val);
        if (a > maxAbs) maxAbs = a;
      }
    }
  }

  return { n, boxA0, stepA0, toWorldScale, field, maxAbs };
}

function buildFullPsiWireMesh(
  orbital: AtomicOrbitalSpec,
  gridData: ReturnType<typeof computePsiGrid>,
  sign: 1 | -1
): THREE.LineSegments | null {
  const { n, boxA0, stepA0, toWorldScale, field, maxAbs } = gridData;
  if (maxAbs < 1e-8) return null;

  const isoRatio = orbital.radialNodes > 0 ? 0.18 : 0.24;
  const minScaled = -boxA0 * toWorldScale;
  const stepScaled = stepA0 * toWorldScale;

  return buildSurfaceNetsWireframeMesh({
    field,
    nx: n,
    ny: n,
    nz: n,
    xMin: minScaled,
    dx: stepScaled,
    yMin: minScaled,
    dy: stepScaled,
    zMin: minScaled,
    dz: stepScaled,
    iso: maxAbs * isoRatio,
    sign,
    opacity: orbital.radialNodes > 0 ? 0.8 : 0.86,
    toWorld: chemToWorld,
  });
}

function buildSphereWireMesh(
  radius: number,
  sign: 1 | -1,
  opacity: number
): THREE.LineSegments {
  const nLat = 16;
  const nLon = 28;
  const positions: number[] = [];

  const pt = (i: number, j: number): [number, number, number] => {
    const theta = (i / nLat) * Math.PI;
    const phi = (j / nLon) * Math.PI * 2;
    return [
      radius * Math.sin(theta) * Math.cos(phi),
      radius * Math.cos(theta),
      radius * Math.sin(theta) * Math.sin(phi),
    ];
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
  return new THREE.LineSegments(geo, createOrbitalWireframeMaterial(sign, opacity));
}

function buildNodalPlane(normalChem: [number, number, number]): THREE.Group {
  const group = new THREE.Group();
  const planeGeo = new THREE.PlaneGeometry(3.8, 3.8);
  const planeMat = new THREE.MeshBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const planeMesh = new THREE.Mesh(planeGeo, planeMat);

  const edgeGeo = new THREE.EdgesGeometry(planeGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0x475569,
    transparent: true,
    opacity: 0.42,
  });
  const edges = new THREE.LineSegments(edgeGeo, edgeMat);

  group.add(planeMesh, edges);

  const worldNormal = new THREE.Vector3(...chemToWorld(...normalChem)).normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), worldNormal);
  group.quaternion.copy(q);

  return group;
}

function buildNodalConePair(halfAngleRad: number): THREE.Group {
  const group = new THREE.Group();
  const height = 1.95;
  const radius = height * Math.tan(halfAngleRad);
  const coneMat = new THREE.MeshBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.15,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  const rimGeo = new THREE.EdgesGeometry(new THREE.RingGeometry(radius - 0.004, radius, 48));
  const rimMat = new THREE.LineBasicMaterial({
    color: 0x475569,
    transparent: true,
    opacity: 0.4,
  });

  const topCone = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 48, 1, true), coneMat);
  topCone.rotation.x = Math.PI;
  topCone.position.y = height * 0.5;
  const topRim = new THREE.LineSegments(rimGeo, rimMat);
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = height;

  const botCone = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 48, 1, true), coneMat);
  botCone.position.y = -height * 0.5;
  const botRim = new THREE.LineSegments(rimGeo.clone(), rimMat);
  botRim.rotation.x = Math.PI / 2;
  botRim.position.y = -height;

  group.add(topCone, topRim, botCone, botRim);
  return group;
}

function buildNodalSurfaces(orbital: AtomicOrbitalSpec): THREE.Group {
  const group = new THREE.Group();
  const id = orbital.id;

  // Radial spherical nodes (for 2s, 3s, 3p) as subtle solid translucent shells
  const radialNodeMat = new THREE.MeshBasicMaterial({
    color: 0x64748b,
    transparent: true,
    opacity: 0.14,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  if (id === '2s') {
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.12, 40, 28), radialNodeMat));
  } else if (id === '3s') {
    for (const r of [0.68, 1.38]) {
      group.add(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), radialNodeMat));
    }
  } else if (id === '3pz' || id === '3px' || id === '3py') {
    group.add(new THREE.Mesh(new THREE.SphereGeometry(1.05, 40, 28), radialNodeMat));
  }

  // Angular nodal planes / cones
  if (id === '2pz' || id === '3pz') {
    group.add(buildNodalPlane([0, 0, 1]));
  } else if (id === '2px' || id === '3px') {
    group.add(buildNodalPlane([1, 0, 0]));
  } else if (id === '2py' || id === '3py') {
    group.add(buildNodalPlane([0, 1, 0]));
  } else if (id === '3dz2') {
    group.add(buildNodalConePair(Math.acos(1 / Math.sqrt(3))));
  } else if (id === '3dxz') {
    group.add(buildNodalPlane([1, 0, 0]), buildNodalPlane([0, 0, 1]));
  } else if (id === '3dyz') {
    group.add(buildNodalPlane([0, 1, 0]), buildNodalPlane([0, 0, 1]));
  } else if (id === '3dx2y2') {
    group.add(buildNodalPlane([1, 1, 0]), buildNodalPlane([1, -1, 0]));
  } else if (id === '3dxy') {
    group.add(buildNodalPlane([1, 0, 0]), buildNodalPlane([0, 1, 0]));
  } else if (id === '4fz3') {
    group.add(buildNodalPlane([0, 0, 1]), buildNodalConePair(Math.acos(Math.sqrt(3 / 5))));
  } else if (id === '4fxz2') {
    group.add(buildNodalPlane([1, 0, 0]), buildNodalConePair(Math.acos(Math.sqrt(1 / 5))));
  } else if (id === '4fyz2') {
    group.add(buildNodalPlane([0, 1, 0]), buildNodalConePair(Math.acos(Math.sqrt(1 / 5))));
  } else if (id === '4fxyz') {
    group.add(
      buildNodalPlane([1, 0, 0]),
      buildNodalPlane([0, 1, 0]),
      buildNodalPlane([0, 0, 1])
    );
  } else if (id === '4fz_x2y2') {
    group.add(
      buildNodalPlane([0, 0, 1]),
      buildNodalPlane([1, 1, 0]),
      buildNodalPlane([1, -1, 0])
    );
  } else if (id === '4fx_x23y2') {
    for (const deg of [30, 90, 150]) {
      const a = (deg * Math.PI) / 180;
      group.add(buildNodalPlane([Math.cos(a), Math.sin(a), 0]));
    }
  } else if (id === '4fy_3x2y2') {
    for (const deg of [0, 60, 120]) {
      const a = (deg * Math.PI) / 180;
      group.add(buildNodalPlane([Math.cos(a), Math.sin(a), 0]));
    }
  }

  return group;
}

function buildAxesGroup(): THREE.Group {
  const group = new THREE.Group();
  const len = 2.45;
  const mat = new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.7 });

  const makeLine = (a: [number, number, number], b: [number, number, number]) => {
    const geo = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...chemToWorld(...a)),
      new THREE.Vector3(...chemToWorld(...b)),
    ]);
    return new THREE.Line(geo, mat);
  };

  group.add(
    makeLine([-len, 0, 0], [len, 0, 0]),
    makeLine([0, -len, 0], [0, len, 0]),
    makeLine([0, 0, -len], [0, 0, len])
  );

  const sx = createAxisLabelSprite('x');
  sx.position.set(...chemToWorld(len + 0.25, 0, 0));
  const sy = createAxisLabelSprite('y');
  sy.position.set(...chemToWorld(0, len + 0.25, 0));
  const sz = createAxisLabelSprite('z');
  sz.position.set(...chemToWorld(0, 0, len + 0.25));

  group.add(sx, sy, sz);
  return group;
}

export function OrbitalViewer3D({ orbital }: OrbitalViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [showAxes, setShowAxes] = useState(true);
  const [showNodes, setShowNodes] = useState(true);
  const [surfaceMode, setSurfaceMode] = useState<'angular' | 'full'>('angular');
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneControlRef = useRef<{
    rebuildOrbital: () => void;
    resetCamera: () => void;
    setAutoRotate: (v: boolean) => void;
  } | null>(null);

  const propsRef = useRef({ orbital, showAxes, showNodes, surfaceMode, autoRotate });
  propsRef.current = { orbital, showAxes, showNodes, surfaceMode, autoRotate };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx = createThreeSceneContext(container, {
      background: 0xf8fafc,
      fogNear: 13,
      fogFar: 28,
      toneMappingExposure: 1.06,
      fov: 38,
      far: 100,
      minWidth: 300,
      minHeight: 320,
      dampingFactor: 0.07,
      minDistance: 3.2,
      maxDistance: 12,
      enablePan: false,
      autoRotateSpeed: 1.3,
    });
    if (!ctx) {
      setWebglUnavailable(true);
      return;
    }

    const { renderer, scene, camera, controls, isSoftwareGl, prefersReduced } = ctx;
    const prefersReducedMotion = prefersReduced;

    const defaultCamPos = new THREE.Vector3(4.2, 2.5, 4.2);
    camera.position.copy(defaultCamPos);
    controls.target.set(0, 0, 0);

    const hemi = new THREE.HemisphereLight(0xf1f5f9, 0x94a3b8, 0.9);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(5, 7, 4);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 20;
    keyLight.shadow.camera.left = -4;
    keyLight.shadow.camera.right = 4;
    keyLight.shadow.camera.top = 4;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xdbeafe, 0.9);
    rimLight.position.set(-5, 3, -5);
    scene.add(rimLight);

    const shadowTex = createContactShadowTexture({
      rgb: '15, 23, 42',
      innerRadius: 12,
      outerRadius: 124,
      innerAlpha: 0.18,
      midAlpha: 0.06,
    });
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(6.4, 6.4),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.45;
    scene.add(shadowPlane);

    const orbitalGroup = new THREE.Group();
    scene.add(orbitalGroup);

    const rebuildOrbital = () => {
      while (orbitalGroup.children.length > 0) {
        const child = orbitalGroup.children[0];
        orbitalGroup.remove(child);
        disposeObjectTree(child);
      }

      const { orbital: orb, showAxes: axesOn, showNodes: nodesOn, surfaceMode: sMode } =
        propsRef.current;

      if (orb.l === 0) {
        if (orb.n === 1) {
          orbitalGroup.add(buildSphereWireMesh(1.48, 1, 0.85));
        } else if (orb.n === 2) {
          orbitalGroup.add(
            buildSphereWireMesh(0.72, 1, 0.85),
            buildSphereWireMesh(1.68, -1, 0.55)
          );
        } else {
          orbitalGroup.add(
            buildSphereWireMesh(0.45, 1, 0.9),
            buildSphereWireMesh(1.06, -1, 0.65),
            buildSphereWireMesh(1.82, 1, 0.45)
          );
        }
      } else if (sMode === 'full') {
        const gridData = computePsiGrid(orb);
        const posLobe = buildFullPsiWireMesh(orb, gridData, 1);
        const negLobe = buildFullPsiWireMesh(orb, gridData, -1);
        if (posLobe) orbitalGroup.add(posLobe);
        if (negLobe) orbitalGroup.add(negLobe);
      } else {
        const posLobe = buildSphericalHarmonicWireMesh(orb, 1);
        const negLobe = buildSphericalHarmonicWireMesh(orb, -1);
        if (posLobe) orbitalGroup.add(posLobe);
        if (negLobe) orbitalGroup.add(negLobe);
      }

      if (nodesOn) {
        orbitalGroup.add(buildNodalSurfaces(orb));
      }

      if (axesOn) {
        orbitalGroup.add(buildAxesGroup());
      }
    };

    rebuildOrbital();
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
          (propsRef.current.autoRotate && !isSoftwareGl && !prefersReducedMotion);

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
      rebuildOrbital: () => {
        rebuildOrbital();
        requestRender();
      },
      resetCamera: () => {
        camTargetPos = defaultCamPos.clone();
        transitionActive = true;
        controls.target.set(0, 0, 0);
        requestRender();
      },
      setAutoRotate: (v: boolean) => {
        controls.autoRotate = v && !isSoftwareGl && !prefersReducedMotion;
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
      rebuildOrbital();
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

    const themeObserver = new MutationObserver(() => {
      rebuildOrbital();
      requestRender();
    });
    if (typeof document !== 'undefined') {
      themeObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['class'],
      });
    }

    requestRender();

    return () => {
      themeObserver.disconnect();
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
    sceneControlRef.current?.rebuildOrbital();
  }, [orbital, showAxes, showNodes, surfaceMode]);

  useEffect(() => {
    sceneControlRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
      {/* Top-Left Minimal Wavefunction Overlay */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3.5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <KatexInline tex={`n=${orbital.n},\\; l=${orbital.l}`} />
          <span aria-hidden="true">·</span>
          <KatexInline tex={orbital.mlTex} />
        </div>
        <h3 className="mt-0.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
          <KatexInline tex={`\\psi_{${orbital.labelTex}}`} />
        </h3>
        <div className="mt-1 flex items-center gap-3 text-[11px] font-medium text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-blue-600 dark:bg-blue-400" aria-hidden="true" />
            <KatexInline tex="\psi > 0" />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-xs bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
            <KatexInline tex="\psi < 0" />
          </span>
        </div>
      </div>

      {/* Isolated 3D WebGL Viewport */}
      <div
        ref={mountRef}
        className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[490px]"
        aria-label={`Interactive 3D atomic orbital viewer for ${orbital.label}`}
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">
              Atomic orbital <KatexInline tex={orbital.labelTex} /> (<KatexInline tex={`n=${orbital.n}, l=${orbital.l}`} />).
            </p>
          </div>
        )}
      </div>

      {/* Collapsible Bottom Control Dock (Zero backdrop-filter over WebGL) */}
      <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 flex w-[94%] max-w-xl -translate-x-1/2 flex-col items-center">
        <button
          type="button"
          onClick={() => setDockCollapsed((v) => !v)}
          className="pointer-events-auto mb-1.5 inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:text-slate-200 shadow-xs hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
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
          <div className="pointer-events-auto flex w-full flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 p-2 shadow-sm">
            <div className="flex flex-wrap items-center gap-1.5">
              {orbital.l > 0 && (
                <LatexSelect
                  id="orbital-surface-mode"
                  ariaLabel="Orbital surface mode"
                  compact
                  menuPosition="top"
                  value={surfaceMode}
                  onChange={(val) => setSurfaceMode(val as 'angular' | 'full')}
                  className="min-w-[130px]"
                  options={[
                    { value: 'angular', label: <KatexInline tex="\text{Angular }|Y|" /> },
                    { value: 'full', label: <KatexInline tex="\text{Full }\psi" /> },
                  ]}
                />
              )}
              <button
                type="button"
                onClick={() => setShowNodes((v) => !v)}
                aria-pressed={showNodes}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showNodes
                    ? 'border-blue-700 dark:border-blue-500 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-300'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Nodes ({orbital.totalNodes})
              </button>
              <button
                type="button"
                onClick={() => setShowAxes((v) => !v)}
                aria-pressed={showAxes}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  showAxes
                    ? 'border-slate-900 dark:border-slate-500 bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-slate-100'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Axes
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoRotate((v) => !v)}
                aria-pressed={autoRotate}
                className={`rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  autoRotate
                    ? 'border-slate-900 dark:border-blue-600 bg-slate-900 dark:bg-blue-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                Orbit
              </button>
              <button
                type="button"
                onClick={() => sceneControlRef.current?.resetCamera()}
                aria-label="Reset camera view"
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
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
