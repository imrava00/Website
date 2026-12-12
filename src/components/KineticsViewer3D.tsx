import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface KineticsViewer3DProps {
  elapsedSec: number;
  temperatureK: number;
  solutionHex: string;
  solutionOpacity: number;
  gasFraction: number; // 0 to 1 for syringe plunger displacement (H2O2 decomposition)
  hasGasSyringe: boolean;
  isRunning: boolean;
  reactionTitle: string;
  rateConstantLabel: string;
}

type CameraPresetId = 'reactor' | 'syringe' | 'timer';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  reactor: {
    id: 'reactor',
    label: 'Reactor Bench',
    position: new THREE.Vector3(2.9, 2.75, 4.45),
    target: new THREE.Vector3(0.2, 1.15, 0),
  },
  syringe: {
    id: 'syringe',
    label: 'Gas Syringe',
    position: new THREE.Vector3(-0.3, 2.85, 3.25),
    target: new THREE.Vector3(-0.95, 2.15, 0),
  },
  timer: {
    id: 'timer',
    label: 'Chronometer LCD',
    position: new THREE.Vector3(0.95, 1.45, 2.25),
    target: new THREE.Vector3(1.38, 0.48, 0.28),
  },
};


function createChronometerScreen(maxAniso: number): {
  texture: THREE.CanvasTexture;
  update: (
    elapsedSec: number,
    temperatureK: number,
    reactionTitle: string,
    rateConstantLabel: string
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
    elapsedSec: number,
    temperatureK: number,
    reactionTitle: string,
    rateConstantLabel: string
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
    ctx.font = 'bold 20px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('KINETIC CHRONOMETER', 24, 34);

    ctx.fillStyle = '#fbbf24';
    ctx.font = 'bold 19px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.textAlign = 'right';
    ctx.fillText(`${temperatureK.toFixed(1)} K`, 486, 34);

    ctx.textAlign = 'left';
    ctx.fillStyle = '#94a3b8';
    ctx.font = '600 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText('ELAPSED TIME', 26, 86);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 76px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(`${elapsedSec.toFixed(2)} s`, 26, 152);

    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(22, 212);
    ctx.lineTo(490, 212);
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = 'bold 24px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(rateConstantLabel, 26, 250);

    ctx.fillStyle = '#cbd5e1';
    ctx.font = '500 18px "CMU Serif", "KaTeX_Main", Georgia, serif';
    ctx.fillText(reactionTitle.slice(0, 34), 26, 286);

    texture.needsUpdate = true;
  };

  return { texture, update };
}

interface BubbleDot {
  mesh: THREE.Mesh;
  speed: number;
  radius: number;
  angle: number;
}

export function KineticsViewer3D({
  elapsedSec,
  temperatureK,
  solutionHex,
  solutionOpacity,
  gasFraction,
  hasGasSyringe,
  isRunning,
  reactionTitle,
  rateConstantLabel,
}: KineticsViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('reactor');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    elapsedSec,
    temperatureK,
    solutionHex,
    solutionOpacity,
    gasFraction,
    hasGasSyringe,
    isRunning,
    reactionTitle,
    rateConstantLabel,
    autoRotate,
  });
  propsRef.current = {
    elapsedSec,
    temperatureK,
    solutionHex,
    solutionOpacity,
    gasFraction,
    hasGasSyringe,
    isRunning,
    reactionTitle,
    rateConstantLabel,
    autoRotate,
  };

  const apiRef = useRef<{
    syncReactor: () => void;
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
      maxDistance: 11.5,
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
    camera.position.copy(CAMERA_PRESETS.reactor.position);
    controls.target.copy(CAMERA_PRESETS.reactor.target);

    scene.add(new THREE.HemisphereLight(0xe2e8f0, 0x1e293b, 0.72));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 7.2, 4.8);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 20;
      keyLight.shadow.camera.left = -4.5;
      keyLight.shadow.camera.right = 4.5;
      keyLight.shadow.camera.top = 4.5;
      keyLight.shadow.camera.bottom = -4.5;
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
      new THREE.PlaneGeometry(5.6, 3.6),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.8,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0.25, 0.004, 0.05);
    scene.add(shadowPlane);

    const steelMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.22,
      metalness: 0.9,
    });
    const darkMetalMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.45,
      metalness: 0.55,
    });
    const ptfeMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.35,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.05,
      metalness: 0.02,
      transmission: 0.88,
      transparent: true,
      opacity: 0.36,
      ior: 1.47,
    });

    // --- Thermostatted Magnetic Stirrer Plate & Jacketed Flask at (-0.32, 0, 0) ---
    const reactorGroup = new THREE.Group();
    reactorGroup.position.set(-0.32, 0, 0);
    scene.add(reactorGroup);

    const stirrerBody = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.26, 1.55), darkMetalMat);
    stirrerBody.position.set(0, 0.13, 0);
    stirrerBody.castShadow = true;
    stirrerBody.receiveShadow = true;
    reactorGroup.add(stirrerBody);

    const heaterRingMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.3,
      roughness: 0.35,
    });
    const topPlaten = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.64, 0.06, 32), heaterRingMat);
    topPlaten.position.set(0, 0.29, 0);
    reactorGroup.add(topPlaten);

    // Reactor Flask (flat-bottom round cylinder + neck)
    const flaskWall = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 1.25, 36, 1, true),
      glassMat
    );
    flaskWall.position.set(0, 0.96, 0);
    reactorGroup.add(flaskWall);

    const flaskBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.04, 36), glassMat);
    flaskBase.position.set(0, 0.34, 0);
    reactorGroup.add(flaskBase);

    const flaskNeck = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 0.42, 24, 1, true),
      glassMat
    );
    flaskNeck.position.set(0, 1.78, 0);
    reactorGroup.add(flaskNeck);

    // Rubber stopper + gas outlet tube
    const stopper = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.15, 0.16, 20),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.75 })
    );
    stopper.position.set(0, 1.98, 0);
    reactorGroup.add(stopper);

    // Spinning magnetic stir bar at bottom of flask
    const stirBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.036, 0.26, 8, 16), ptfeMat);
    stirBar.rotation.z = Math.PI / 2;
    stirBar.position.set(0, 0.41, 0);
    reactorGroup.add(stirBar);

    // Dynamic Solution Column inside Flask
    const solutionMat = new THREE.MeshPhysicalMaterial({
      color: 0xe0f2fe,
      roughness: 0.12,
      transmission: 0.52,
      transparent: true,
      opacity: 0.5,
      ior: 1.333,
    });
    const solutionMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.85, 32), solutionMat);
    solutionMesh.position.set(0, 0.8, 0);
    reactorGroup.add(solutionMesh);

    // O2 bubbles for H2O2 catalytic decomposition
    const bubbles: BubbleDot[] = [];
    const bubbleGeo = new THREE.SphereGeometry(0.024, 8, 8);
    const bubbleMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.1,
      transmission: 0.85,
      transparent: true,
      opacity: 0.75,
    });
    for (let i = 0; i < 22; i += 1) {
      const m = new THREE.Mesh(bubbleGeo, bubbleMat);
      m.visible = false;
      reactorGroup.add(m);
      bubbles.push({
        mesh: m,
        speed: 0.4 + ((i * 17) % 9) * 0.05,
        radius: 0.08 + ((i * 13) % 8) * 0.05,
        angle: (i / 22) * Math.PI * 2,
      });
    }

    // --- Graduated Horizontal Gas Syringe on Left Stand ---
    const syringeGroup = new THREE.Group();
    scene.add(syringeGroup);

    const retortRod = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 2.55, 16), steelMat);
    retortRod.position.set(-1.35, 1.28, -0.55);
    retortRod.castShadow = true;
    syringeGroup.add(retortRod);

    const retortBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.1, 0.58), darkMetalMat);
    retortBase.position.set(-1.35, 0.05, -0.55);
    syringeGroup.add(retortBase);

    const clampArm = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.08, 0.58), darkMetalMat);
    clampArm.position.set(-1.35, 2.15, -0.26);
    syringeGroup.add(clampArm);

    const syringeBarrel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.16, 1.35, 28, 1, true),
      glassMat
    );
    syringeBarrel.rotation.z = Math.PI / 2;
    syringeBarrel.position.set(-0.95, 2.15, 0);
    syringeGroup.add(syringeBarrel);

    const plungerGroup = new THREE.Group();
    plungerGroup.position.set(-0.45, 2.15, 0);
    syringeGroup.add(plungerGroup);

    const plungerSeal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.145, 0.145, 0.14, 24),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.7 })
    );
    plungerSeal.rotation.z = Math.PI / 2;
    plungerGroup.add(plungerSeal);

    const plungerStem = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 1.15, 14), steelMat);
    plungerStem.rotation.z = Math.PI / 2;
    plungerStem.position.set(-0.62, 0, 0);
    plungerGroup.add(plungerStem);

    const plungerCap = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.05, 20), ptfeMat);
    plungerCap.rotation.z = Math.PI / 2;
    plungerCap.position.set(-1.2, 0, 0);
    plungerGroup.add(plungerCap);

    // Delivery tubing connecting flask stopper -> syringe nozzle
    const deliveryCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.32, 2.04, 0),
      new THREE.Vector3(-0.22, 2.42, 0),
      new THREE.Vector3(-0.08, 2.35, 0),
      new THREE.Vector3(-0.26, 2.15, 0),
    ]);
    syringeGroup.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(deliveryCurve, 24, 0.022, 10, false),
        new THREE.MeshPhysicalMaterial({
          color: 0xe2e8f0,
          transparent: true,
          opacity: 0.65,
          roughness: 0.25,
        })
      )
    );

    // --- Sloped Digital Chronometer Console at (1.38, 0, 0.28) (flush screen geometry) ---
    const consoleGroup = new THREE.Group();
    consoleGroup.position.set(1.38, 0, 0.28);
    consoleGroup.rotation.y = -0.32;
    scene.add(consoleGroup);

    const consoleShape = new THREE.Shape();
    consoleShape.moveTo(-0.48, 0);
    consoleShape.lineTo(0.48, 0);
    consoleShape.lineTo(0.48, 0.16);
    consoleShape.lineTo(-0.04, 0.78);
    consoleShape.lineTo(-0.48, 0.78);
    consoleShape.closePath();

    const consoleGeo = new THREE.ExtrudeGeometry(consoleShape, {
      depth: 1.12,
      bevelEnabled: false,
    });
    consoleGeo.translate(0, 0, -0.56);
    consoleGeo.rotateY(-Math.PI / 2);

    const consoleMesh = new THREE.Mesh(consoleGeo, darkMetalMat);
    consoleMesh.castShadow = true;
    consoleMesh.receiveShadow = true;
    consoleGroup.add(consoleMesh);

    const screenApi = createChronometerScreen(maxAniso);
    const slopeDz = 0.52;
    const slopeDy = 0.62;
    const slopeLen = Math.hypot(slopeDz, slopeDy);
    const slopeAngleX = -Math.atan2(slopeDz, slopeDy);
    const nY = slopeDz / slopeLen;
    const nZ = slopeDy / slopeLen;
    const midY = 0.47;
    const midZ = 0.22;

    const screenBezel = new THREE.Mesh(
      new THREE.BoxGeometry(0.98, 0.64, 0.014),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.45 })
    );
    screenBezel.position.set(0, midY + nY * 0.008, midZ + nZ * 0.008);
    screenBezel.rotation.x = slopeAngleX;
    consoleGroup.add(screenBezel);

    const screenPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(0.92, 0.58),
      new THREE.MeshBasicMaterial({ map: screenApi.texture })
    );
    screenPlane.position.set(0, midY + nY * 0.017, midZ + nZ * 0.017);
    screenPlane.rotation.x = slopeAngleX;
    consoleGroup.add(screenPlane);

    let currentPlungerX = -0.35;

    const syncReactor = () => {
      const p = propsRef.current;
      solutionMat.color.set(p.solutionHex);
      solutionMat.opacity = p.solutionOpacity;
      solutionMat.transmission = Math.max(0.08, 0.85 - p.solutionOpacity);

      syringeGroup.visible = p.hasGasSyringe;

      const tNorm = (p.temperatureK - 298.15) / 50;
      if (tNorm >= 0) {
        heaterRingMat.color.setHex(0xf97316);
        heaterRingMat.emissive.setHex(0xea580c);
        heaterRingMat.emissiveIntensity = 0.2 + Math.min(0.7, tNorm * 0.75);
      } else {
        heaterRingMat.color.setHex(0x38bdf8);
        heaterRingMat.emissive.setHex(0x0284c7);
        heaterRingMat.emissiveIntensity = 0.2 + Math.min(0.7, -tNorm * 0.75);
      }

      screenApi.update(
        p.elapsedSec,
        p.temperatureK,
        p.reactionTitle,
        p.rateConstantLabel
      );
    };

    syncReactor();

    let camTargetPos = CAMERA_PRESETS.reactor.position.clone();
    let camTargetLook = CAMERA_PRESETS.reactor.target.clone();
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
        const t = clock.elapsedTime;
        const p = propsRef.current;

        stirBar.rotation.y += dt * (p.isRunning ? 14 : 6);

        // Gas syringe plunger moves left (-0.35 -> -1.45) as O2 gas evolves
        const targetPlungerX = -0.35 - p.gasFraction * 1.1;
        currentPlungerX += (targetPlungerX - currentPlungerX) * Math.min(1, dt * 8);
        plungerGroup.position.x = currentPlungerX;

        // O2 bubbles during H2O2 decomposition
        const showBubbles = p.hasGasSyringe && p.gasFraction > 0.01 && p.gasFraction < 0.985;
        for (let i = 0; i < bubbles.length; i += 1) {
          const b = bubbles[i];
          b.mesh.visible = showBubbles;
          if (showBubbles) {
            const cycle = (t * b.speed + i * 0.17) % 1;
            const y = 0.42 + cycle * 0.78;
            const swirl = b.angle + t * 1.6;
            b.mesh.position.set(Math.cos(swirl) * b.radius, y, Math.sin(swirl) * b.radius);
          }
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
      syncReactor,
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
      syncReactor();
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
    apiRef.current?.syncReactor();
  }, [
    elapsedSec,
    temperatureK,
    solutionHex,
    solutionOpacity,
    gasFraction,
    hasGasSyringe,
    isRunning,
    reactionTitle,
    rateConstantLabel,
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
        aria-label="Interactive 3D thermostatted chemical kinetics reactor with magnetic stirrer, gas syringe, and chronometer LCD"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              t = {elapsedSec.toFixed(2)} s · {rateConstantLabel}
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="kinetics-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="kinetics-cam-preset"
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
            onClick={() => handlePresetClick('reactor')}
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
