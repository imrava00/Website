import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface GasLawsViewer3DProps {
  volumeL: number; // 0.5 to 5.0 L
  temperatureK: number; // 150 to 650 K
  moles: number; // 0.2 to 2.0 mol
  pressureAtm: number;
  gasHex: string;
  molarMassG: number;
}

type CameraPresetId = 'apparatus' | 'gauge' | 'particles';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  apparatus: {
    id: 'apparatus',
    label: 'Piston Rig',
    position: new THREE.Vector3(2.9, 2.55, 4.45),
    target: new THREE.Vector3(0.15, 1.35, 0),
  },
  gauge: {
    id: 'gauge',
    label: 'Pressure Gauge',
    position: new THREE.Vector3(1.15, 1.65, 2.25),
    target: new THREE.Vector3(1.15, 1.15, 0.05),
  },
  particles: {
    id: 'particles',
    label: 'Kinetic Chamber',
    position: new THREE.Vector3(0.45, 1.35, 2.55),
    target: new THREE.Vector3(-0.2, 1.05, 0),
  },
};


function createGaugeDialTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(256, 256, 248, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(256, 256, 242, 0, Math.PI * 2);
    ctx.stroke();

    // Ticks from -135 deg to +135 deg (0 to 50 atm)
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let atm = 0; atm <= 50; atm += 2) {
      const frac = atm / 50;
      const angle = (Math.PI * 0.75) + frac * (Math.PI * 1.5);
      const isMajor = atm % 10 === 0;
      const rOuter = 216;
      const rInner = isMajor ? 182 : 198;
      ctx.strokeStyle = atm >= 40 ? '#dc2626' : '#0f172a';
      ctx.lineWidth = isMajor ? 6 : 2.5;
      ctx.beginPath();
      ctx.moveTo(256 + Math.cos(angle) * rInner, 256 + Math.sin(angle) * rInner);
      ctx.lineTo(256 + Math.cos(angle) * rOuter, 256 + Math.sin(angle) * rOuter);
      ctx.stroke();

      if (isMajor) {
        ctx.fillStyle = atm >= 40 ? '#b91c1c' : '#0f172a';
        ctx.font = 'bold 30px "CMU Serif", "KaTeX_Main", Georgia, serif';
        ctx.fillText(String(atm), 256 + Math.cos(angle) * 145, 256 + Math.sin(angle) * 145);
      }
    }

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 32px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('ATM', 256, 352);
    ctx.fillStyle = '#64748b';
    ctx.font = '600 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('BOURDON GAUGE', 256, 392);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAniso;
  return tex;
}

interface GasParticle {
  mesh: THREE.Mesh;
  pos: THREE.Vector3;
  vel: THREE.Vector3;
}

export function GasLawsViewer3D({
  volumeL,
  temperatureK,
  moles,
  pressureAtm,
  gasHex,
  molarMassG,
}: GasLawsViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('apparatus');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    volumeL,
    temperatureK,
    moles,
    pressureAtm,
    gasHex,
    molarMassG,
    autoRotate,
  });
  propsRef.current = {
    volumeL,
    temperatureK,
    moles,
    pressureAtm,
    gasHex,
    molarMassG,
    autoRotate,
  };

  const apiRef = useRef<{
    syncGas: () => void;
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
    camera.position.copy(CAMERA_PRESETS.apparatus.position);
    controls.target.copy(CAMERA_PRESETS.apparatus.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.72));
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
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.4, 8),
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
      new THREE.PlaneGeometry(5.2, 3.4),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.8,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.25, 0.004, 0);
    scene.add(shadowPlane);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.9,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.28,
      metalness: 0.88,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.48,
      metalness: 0.55,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.05,
      metalness: 0.02,
      transmission: 0.88,
      transparent: true,
      opacity: 0.34,
      ior: 1.47,
    });

    // --- Thermal Peltier Stage & Cylinder at (-0.25, 0, 0) ---
    const rigGroup = new THREE.Group();
    rigGroup.position.set(-0.25, 0, 0);
    scene.add(rigGroup);

    const stageBase = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.02, 0.28, 36), darkMetalMat);
    stageBase.position.set(0, 0.14, 0);
    stageBase.castShadow = true;
    stageBase.receiveShadow = true;
    rigGroup.add(stageBase);

    const thermalPlateMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      roughness: 0.35,
      metalness: 0.4,
    });
    const thermalPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.76, 0.76, 0.06, 36),
      thermalPlateMat
    );
    thermalPlate.position.set(0, 0.31, 0);
    rigGroup.add(thermalPlate);

    const CHAMBER_BASE_Y = 0.34;
    const CHAMBER_HEIGHT = 2.05;
    const CHAMBER_RADIUS = 0.68;

    // Thick-walled borosilicate glass cylinder
    const cylinderWall = new THREE.Mesh(
      new THREE.CylinderGeometry(CHAMBER_RADIUS, CHAMBER_RADIUS, CHAMBER_HEIGHT, 40, 1, true),
      glassMat
    );
    cylinderWall.position.set(0, CHAMBER_BASE_Y + CHAMBER_HEIGHT * 0.5, 0);
    rigGroup.add(cylinderWall);

    // Top flange & guide yoke
    const topFlange = new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.045, 14, 40), steelMat);
    topFlange.rotation.x = Math.PI / 2;
    topFlange.position.set(0, CHAMBER_BASE_Y + CHAMBER_HEIGHT, 0);
    rigGroup.add(topFlange);

    // Two tie-rods supporting top crosshead
    for (const side of [-0.84, 0.84]) {
      const tieRod = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 2.55, 12), steelMat);
      tieRod.position.set(side, 1.48, 0);
      tieRod.castShadow = true;
      rigGroup.add(tieRod);
    }
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.12, 0.24), darkMetalMat);
    topBar.position.set(0, 2.74, 0);
    topBar.castShadow = true;
    rigGroup.add(topBar);

    // Movable Brass/Steel Piston Head + Rod
    const pistonGroup = new THREE.Group();
    rigGroup.add(pistonGroup);

    const pistonHead = new THREE.Mesh(
      new THREE.CylinderGeometry(0.65, 0.65, 0.14, 36),
      brassMat
    );
    pistonHead.castShadow = true;
    pistonGroup.add(pistonHead);

    const oRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.655, 0.02, 10, 36),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
    );
    oRing.rotation.x = Math.PI / 2;
    pistonGroup.add(oRing);

    const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1.85, 18), steelMat);
    pistonRod.position.set(0, 0.96, 0);
    pistonGroup.add(pistonRod);

    // --- Gas Molecule Particle Pool ---
    const MAX_PARTICLES = 64;
    const particles: GasParticle[] = [];
    const particleGeo = new THREE.SphereGeometry(0.036, 12, 10);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.2,
    });
    for (let i = 0; i < MAX_PARTICLES; i += 1) {
      const mesh = new THREE.Mesh(particleGeo, particleMat);
      rigGroup.add(mesh);
      const ang = (i * 2.39996) % (Math.PI * 2);
      const rad = 0.12 + ((i * 17) % 10) * 0.042;
      const pos = new THREE.Vector3(
        Math.cos(ang) * rad,
        CHAMBER_BASE_Y + 0.12 + ((i * 29) % 10) * 0.08,
        Math.sin(ang) * rad
      );
      const dir = new THREE.Vector3(
        Math.cos(ang * 1.7),
        ((i % 5) - 2) * 0.45 + 0.35,
        Math.sin(ang * 1.3)
      ).normalize();
      mesh.position.copy(pos);
      particles.push({ mesh, pos, vel: dir });
    }

    // --- Analog Bourdon Pressure Gauge at (1.15, 1.15, 0) ---
    const gaugeGroup = new THREE.Group();
    gaugeGroup.position.set(1.15, 1.15, 0);
    scene.add(gaugeGroup);

    // Copper manifold pipe connecting cylinder base -> gauge
    const pipeCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.45, 0.2, 0),
      new THREE.Vector3(0.95, 0.2, 0),
      new THREE.Vector3(1.15, 0.42, 0),
      new THREE.Vector3(1.15, 0.88, 0),
    ]);
    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(pipeCurve, 24, 0.045, 12, false),
        brassMat
      )
    );

    const gaugeCase = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.16, 36), brassMat);
    gaugeCase.rotation.x = Math.PI / 2;
    gaugeCase.castShadow = true;
    gaugeGroup.add(gaugeCase);

    const gaugeDialTex = createGaugeDialTexture(maxAniso);
    const dialFace = new THREE.Mesh(
      new THREE.CircleGeometry(0.38, 36),
      new THREE.MeshBasicMaterial({ map: gaugeDialTex })
    );
    dialFace.position.set(0, 0, 0.083);
    gaugeGroup.add(dialFace);

    // Rotating gauge needle pivot
    const needlePivot = new THREE.Group();
    needlePivot.position.set(0, 0, 0.092);
    gaugeGroup.add(needlePivot);

    const needleMesh = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.022, 0.01),
      new THREE.MeshBasicMaterial({ color: 0xdc2626 })
    );
    needleMesh.position.set(0.11, 0, 0);
    needlePivot.add(needleMesh);

    const needleHub = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 0.02, 16), darkMetalMat);
    needleHub.rotation.x = Math.PI / 2;
    needlePivot.add(needleHub);

    let currentPistonY = CHAMBER_BASE_Y + 1.0;
    let currentNeedleAngle = Math.PI * 0.75;

    const getTargetPistonY = (volL: number) => {
      const frac = Math.max(0.1, Math.min(1, volL / 5.0));
      return CHAMBER_BASE_Y + 0.24 + frac * (CHAMBER_HEIGHT - 0.36);
    };

    const syncGas = () => {
      const p = propsRef.current;
      particleMat.color.set(p.gasHex);
      particleMat.emissive.set(p.gasHex);

      // Thermal glow on Peltier plate: cool blue < 298 K, warm orange > 298 K
      const tNorm = (p.temperatureK - 298.15) / 300;
      if (tNorm >= 0) {
        thermalPlateMat.color.setHex(0xf97316);
        thermalPlateMat.emissive.setHex(0xea580c);
        thermalPlateMat.emissiveIntensity = 0.2 + Math.min(0.8, tNorm * 0.9);
      } else {
        thermalPlateMat.color.setHex(0x38bdf8);
        thermalPlateMat.emissive.setHex(0x0284c7);
        thermalPlateMat.emissiveIntensity = 0.2 + Math.min(0.8, -tNorm * 0.9);
      }

      const activeCount = Math.max(8, Math.min(MAX_PARTICLES, Math.round((p.moles / 2.0) * MAX_PARTICLES)));
      for (let i = 0; i < MAX_PARTICLES; i += 1) {
        particles[i].mesh.visible = i < activeCount;
      }
    };

    syncGas();

    let camTargetPos = CAMERA_PRESETS.apparatus.position.clone();
    let camTargetLook = CAMERA_PRESETS.apparatus.target.clone();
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
        const p = propsRef.current;

        // Smooth piston height
        const targetY = getTargetPistonY(p.volumeL);
        currentPistonY += (targetY - currentPistonY) * Math.min(1, dt * 8);
        pistonGroup.position.y = currentPistonY;

        // Smooth analog pressure gauge needle (canvas angle -> Three.js Z rotation)
        // Dial scale 0..50 atm spans 270 deg clockwise starting from bottom-left (225 deg in canvas = -135 deg in 3D)
        const pFrac = Math.max(0, Math.min(1.04, p.pressureAtm / 50));
        const targetNeedle = -(Math.PI * 0.75 + pFrac * Math.PI * 1.5);
        currentNeedleAngle += (targetNeedle - currentNeedleAngle) * Math.min(1, dt * 8);
        needlePivot.rotation.z = currentNeedleAngle;

        // Kinetic molecular motion scaled by sqrt(T / M)
        const speedScale = 0.85 * Math.sqrt((p.temperatureK / 300) * (28 / Math.max(4, p.molarMassG)));
        const maxY = Math.max(CHAMBER_BASE_Y + 0.14, currentPistonY - 0.11);
        const minY = CHAMBER_BASE_Y + 0.05;
        const maxR = CHAMBER_RADIUS - 0.08;

        for (let i = 0; i < MAX_PARTICLES; i += 1) {
          const pt = particles[i];
          if (!pt.mesh.visible) continue;
          pt.pos.addScaledVector(pt.vel, dt * speedScale);

          if (pt.pos.y < minY) {
            pt.pos.y = minY;
            pt.vel.y = Math.abs(pt.vel.y);
          } else if (pt.pos.y > maxY) {
            pt.pos.y = maxY;
            pt.vel.y = -Math.abs(pt.vel.y);
          }

          const r2 = pt.pos.x * pt.pos.x + pt.pos.z * pt.pos.z;
          if (r2 > maxR * maxR) {
            const r = Math.sqrt(r2);
            const nx = pt.pos.x / r;
            const nz = pt.pos.z / r;
            pt.pos.x = nx * maxR;
            pt.pos.z = nz * maxR;
            const dot = pt.vel.x * nx + pt.vel.z * nz;
            if (dot > 0) {
              pt.vel.x -= 2 * dot * nx;
              pt.vel.z -= 2 * dot * nz;
            }
          }

          pt.mesh.position.copy(pt.pos);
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
      syncGas,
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
      syncGas();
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
      gaugeDialTex.dispose();
      contactShadowTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncGas();
  }, [volumeL, temperatureK, moles, pressureAtm, gasHex, molarMassG]);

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
        aria-label="Interactive 3D gas cylinder piston apparatus with kinetic gas molecules and analog Bourdon pressure gauge"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              V = {volumeL.toFixed(2)} L · T = {temperatureK.toFixed(0)} K · P ={' '}
              {pressureAtm.toFixed(2)} atm
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="gaslaws-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="gaslaws-cam-preset"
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
            onClick={() => handlePresetClick('apparatus')}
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
