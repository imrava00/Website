import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import {
  evalMoPsiValue,
  type DiatomicSpec,
  type MoLevelSpec,
} from '../data/molecularOrbitals';
import { KatexInline } from './KatexInline';
import {
  buildSurfaceNetsWireframeMesh,
  createContactShadowTexture,
  createThreeSceneContext,
  disposeObjectTree,
} from '../utils/threeHelpers';

interface MoViewer3DProps {
  diatomic: DiatomicSpec;
  moLevel: MoLevelSpec;
  halfBond?: number;
}

// Diatomic lies along chemistry z-axis (Atom A at -d, Atom B at +d)
// Mapped into Three.js right-handed world: chem (x, y, z) -> Three.js (z, x, y)
// Check right-handedness: e_Y x e_Z = +e_X. Exact!
function chemToWorld(cx: number, cy: number, cz: number): [number, number, number] {
  return [cz, cx, cy];
}

function computeMoPsiField(
  diatomic: DiatomicSpec,
  moLevel: MoLevelSpec,
  halfBond: number,
  nx: number,
  ny: number,
  nz: number,
  xMin: number,
  dx: number,
  yMin: number,
  dy: number,
  zMin: number,
  dz: number
): Float32Array {
  const field = new Float32Array((nx + 1) * (ny + 1) * (nz + 1));
  const fIdx = (ix: number, iy: number, iz: number) =>
    (ix * (ny + 1) + iy) * (nz + 1) + iz;

  for (let ix = 0; ix <= nx; ix++) {
    const cx = xMin + ix * dx;
    for (let iy = 0; iy <= ny; iy++) {
      const cy = yMin + iy * dy;
      for (let iz = 0; iz <= nz; iz++) {
        const cz = zMin + iz * dz;
        field[fIdx(ix, iy, iz)] = evalMoPsiValue(diatomic, moLevel, cx, cy, cz, halfBond);
      }
    }
  }
  return field;
}

function buildNodalPlane(normalChem: [number, number, number], centerZ = 0): THREE.Group {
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
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(planeGeo),
    new THREE.LineBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.4 })
  );
  group.add(planeMesh, edges);

  const worldNormal = new THREE.Vector3(...chemToWorld(...normalChem)).normalize();
  group.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), worldNormal);
  group.position.set(...chemToWorld(0, 0, centerZ));
  return group;
}

function buildMoNodalPlanes(moLevel: MoLevelSpec, halfBond: number): THREE.Group {
  const group = new THREE.Group();
  if (moLevel.id === 'sigma2s_star' || moLevel.id === 'sigma2pz_star') {
    group.add(buildNodalPlane([0, 0, 1], 0));
  }
  if (moLevel.id === 'sigma2pz' || moLevel.id === 'sigma2pz_star') {
    group.add(buildNodalPlane([0, 0, 1], -halfBond), buildNodalPlane([0, 0, 1], halfBond));
  }
  if (moLevel.id === 'pi2px' || moLevel.id === 'pi2px_star') {
    group.add(buildNodalPlane([1, 0, 0], 0));
  }
  if (moLevel.id === 'pi2py' || moLevel.id === 'pi2py_star') {
    group.add(buildNodalPlane([0, 1, 0], 0));
  }
  if (moLevel.id === 'pi2px_star' || moLevel.id === 'pi2py_star') {
    group.add(buildNodalPlane([0, 0, 1], 0));
  }
  return group;
}

export function MoViewer3D({ diatomic, moLevel, halfBond = 1.1 }: MoViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [showNodes, setShowNodes] = useState(true);
  const [autoRotate, setAutoRotate] = useState(false);
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const sceneControlRef = useRef<{
    rebuildMo: () => void;
    resetCamera: () => void;
    setAutoRotate: (v: boolean) => void;
  } | null>(null);

  const propsRef = useRef({ diatomic, moLevel, showNodes, autoRotate, halfBond });
  propsRef.current = { diatomic, moLevel, showNodes, autoRotate, halfBond };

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

    const defaultCamPos = new THREE.Vector3(2.4, 2.2, 5.4);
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
      new THREE.PlaneGeometry(7.0, 6.0),
      new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.72,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -2.35;
    scene.add(shadowPlane);

    const moGroup = new THREE.Group();
    scene.add(moGroup);

    const rebuildMo = () => {
      while (moGroup.children.length > 0) {
        const child = moGroup.children[0];
        moGroup.remove(child);
        disposeObjectTree(child);
      }

      const { diatomic: dia, moLevel: lvl, showNodes: nodesOn, halfBond: hb } = propsRef.current;

      // Nuclei spheres & bond cylinder along bond axis (z = -hb and +hb)
      const nucGeo = new THREE.SphereGeometry(0.22, 24, 24);
      const nucA = new THREE.Mesh(
        nucGeo,
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(dia.atomAColor),
          roughness: 0.28,
          metalness: 0.1,
          clearcoat: 0.35,
        })
      );
      nucA.position.set(...chemToWorld(0, 0, -hb));

      const nucB = new THREE.Mesh(
        nucGeo.clone(),
        new THREE.MeshPhysicalMaterial({
          color: new THREE.Color(dia.atomBColor),
          roughness: 0.28,
          metalness: 0.1,
          clearcoat: 0.35,
        })
      );
      nucB.position.set(...chemToWorld(0, 0, hb));

      const bondStick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.055, 0.055, Math.max(0.2, hb * 2), 16),
        new THREE.MeshStandardMaterial({
          color: 0x64748b,
          metalness: 0.35,
          roughness: 0.36,
        })
      );
      bondStick.rotation.z = Math.PI / 2;

      // Subtle internuclear axis extension
      const axisGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(...chemToWorld(0, 0, -3.1)),
        new THREE.Vector3(...chemToWorld(0, 0, 3.1)),
      ]);
      const axisLine = new THREE.Line(
        axisGeo,
        new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.45 })
      );

      moGroup.add(nucA, nucB, bondStick, axisLine);

      const nx = 34;
      const ny = 28;
      const nz = 32;
      const xMin = -2.4;
      const xMax = 2.4;
      const yMin = -2.4;
      const yMax = 2.4;
      const zMin = -3.4;
      const zMax = 3.4;
      const dx = (xMax - xMin) / nx;
      const dy = (yMax - yMin) / ny;
      const dz = (zMax - zMin) / nz;
      const iso = lvl.orbitalType === '2s' ? 0.14 : 0.12;

      const field = computeMoPsiField(
        dia,
        lvl,
        hb,
        nx,
        ny,
        nz,
        xMin,
        dx,
        yMin,
        dy,
        zMin,
        dz
      );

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
        toWorld: chemToWorld,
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
        toWorld: chemToWorld,
      });
      if (posMesh) moGroup.add(posMesh);
      if (negMesh) moGroup.add(negMesh);

      if (nodesOn) {
        moGroup.add(buildMoNodalPlanes(lvl, hb));
      }
    };

    rebuildMo();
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
      rebuildMo: () => {
        rebuildMo();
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
      rebuildMo();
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
    sceneControlRef.current?.rebuildMo();
  }, [diatomic, moLevel, showNodes, halfBond]);

  useEffect(() => {
    sceneControlRef.current?.setAutoRotate(autoRotate);
  }, [autoRotate]);

  return (
    <div className="relative flex flex-col overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
      {/* Top-Left Minimal Spec Header */}
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white/95 dark:bg-slate-900/95 px-3.5 py-2.5 shadow-xs">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
          <KatexInline tex={diatomic.formulaTex} className="font-semibold text-slate-800 dark:text-slate-200" />
          <span aria-hidden="true">·</span>
          <span>{moLevel.kind === 'bonding' ? 'Bonding MO' : 'Antibonding MO'}</span>
        </div>
        <h3 className="mt-0.5 text-lg font-semibold text-slate-900 dark:text-slate-100">
          <KatexInline tex={`\\psi(${moLevel.labelTex})`} />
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
          <span className="text-slate-400 dark:text-slate-500">
            ({diatomic.atomASymbol}–{diatomic.atomBSymbol})
          </span>
        </div>
      </div>

      {/* Isolated 3D WebGL Viewport */}
      <div
        ref={mountRef}
        className="relative h-[430px] w-full cursor-grab active:cursor-grabbing sm:h-[490px]"
        aria-label={`Interactive 3D molecular orbital viewer for ${diatomic.name}`}
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-600 dark:text-slate-400">
              <KatexInline tex={`\\psi(${moLevel.labelTex})`} /> for <KatexInline tex={diatomic.formulaTex} />.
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
              Nodal Planes ({moLevel.nodalCount})
            </button>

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
