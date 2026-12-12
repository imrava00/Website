import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCcw } from 'lucide-react';
import {
  createBenchTexture,
  createContactShadowTexture,
  createThreeSceneContext,
} from '../utils/threeHelpers';

export interface FlameTestViewer3DProps {
  ionSymbol: string;
  flameHex: string;
  airCollarOpen: boolean;
  loopInFlame: boolean;
  cobaltFilterOn: boolean;
  dominantNm: number;
}

type CameraPresetId = 'bench' | 'flame' | 'filter';

interface CameraPreset {
  id: CameraPresetId;
  label: string;
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPresetId, CameraPreset> = {
  bench: {
    id: 'bench',
    label: 'Burner Bench',
    position: new THREE.Vector3(2.55, 2.35, 4.35),
    target: new THREE.Vector3(0.05, 1.38, 0),
  },
  flame: {
    id: 'flame',
    label: 'Flame Cone',
    position: new THREE.Vector3(1.15, 2.05, 2.25),
    target: new THREE.Vector3(0, 1.85, 0),
  },
  filter: {
    id: 'filter',
    label: 'Cobalt Glass',
    position: new THREE.Vector3(0.15, 1.95, 2.65),
    target: new THREE.Vector3(0, 1.8, 0.25),
  },
};


function createSoftGlowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
    grad.addColorStop(0, 'rgba(255, 255, 255, 1.0)');
    grad.addColorStop(0.32, 'rgba(255, 255, 255, 0.65)');
    grad.addColorStop(0.7, 'rgba(255, 255, 255, 0.14)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 64, 64);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildFlameLatheGeometry(
  baseRadius: number,
  height: number,
  variant: 'inner' | 'outer' | 'aura'
): THREE.LatheGeometry {
  const steps = variant === 'inner' ? 28 : 44;
  const pts: THREE.Vector2[] = [];
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    const y = t * height;
    let r = 0;
    if (i < steps) {
      if (variant === 'inner') {
        // Bullet/paraboloid Bunsen inner reduction cone with smooth rounded apex
        const swell = 1 + 0.08 * Math.sin(t * Math.PI * 0.9);
        r = baseRadius * swell * Math.pow(Math.max(0, 1 - t), 0.56);
      } else if (variant === 'outer') {
        // Teardrop Bunsen outer mantle: slight expansion above barrel rim, then tapered plume
        const swell = 1 + 0.44 * Math.sin(Math.pow(t, 0.55) * Math.PI * 0.88);
        const taper = Math.pow(Math.max(0, 1 - t), 0.74);
        r = baseRadius * swell * taper;
      } else {
        // Broader atmospheric ion-vapor envelope
        const swell = 1 + 0.56 * Math.sin(Math.pow(t, 0.52) * Math.PI * 0.9);
        const taper = Math.pow(Math.max(0, 1 - t), 0.68);
        r = baseRadius * swell * taper;
      }
    }
    pts.push(new THREE.Vector2(Math.max(0, r), y));
  }
  const geo = new THREE.LatheGeometry(pts, 40);
  geo.computeVertexNormals();
  return geo;
}

const FLAME_VERTEX_SHADER = `
  uniform float uTime;
  uniform float uFlameHeight;
  uniform float uSwayAmp;
  uniform float uSpeed;
  uniform float uBreathAmp;

  varying float vHeight;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  void main() {
    float h = clamp(position.y / max(uFlameHeight, 0.001), 0.0, 1.0);
    vHeight = h;
    float angle = atan(position.z, position.x + 1e-6);
    vAngle = angle;

    vec3 pos = position;

    // Radial thermal breathing & upward traveling pinch waves
    float pinch = 1.0 + uBreathAmp * sin(h * 11.0 - uTime * uSpeed * 1.15 + sin(angle * 2.0 + uTime * 2.4) * 0.6) * sin(h * 3.14159);
    pos.xz *= pinch;

    // Anchor firmly at burner rim (h = 0), bend & dance organically upward
    float swayMask = pow(h, 1.35);
    float swayX = (sin(h * 4.6 - uTime * uSpeed + 0.4) * 0.65 + sin(h * 9.2 - uTime * (uSpeed * 1.55)) * 0.35) * uSwayAmp * swayMask;
    float swayZ = (cos(h * 4.1 - uTime * (uSpeed * 0.92) + 1.1) * 0.65 + cos(h * 8.4 - uTime * (uSpeed * 1.42)) * 0.35) * uSwayAmp * swayMask;
    pos.x += swayX;
    pos.z += swayZ;

    vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
    vNormalView = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPos.xyz);

    gl_Position = projectionMatrix * mvPos;
  }
`;

const FLAME_FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uNoiseSpeed;
  uniform float uEdgePower;
  uniform float uOpacity;
  uniform float uLoopProgress;
  uniform float uIonStartHeight;
  uniform float uIsInner;
  uniform float uAirOpen;
  uniform vec3 uBaseColor;
  uniform vec3 uMidColor;
  uniform vec3 uIonColor;
  uniform vec3 uCoreColor;

  varying float vHeight;
  varying float vAngle;
  varying vec3 vNormalView;
  varying vec3 vViewDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    for (int i = 0; i < 3; i++) {
      v += a * noise2(p);
      p = p * 2.05 + vec2(17.1, 31.7);
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec3 nView = normalize(vNormalView);
    vec3 vDir = normalize(vViewDir);
    float ndotv = abs(dot(nView, vDir));

    // Seamless periodic horizontal noise coordinate around circumference
    vec2 flowCoord = vec2(cos(vAngle) * 1.4 + sin(vAngle) * 0.9, vHeight * 4.4 - uTime * uNoiseSpeed);
    float n = fbm(flowCoord + vec2(sin(vAngle + uTime * 0.9) * 0.45, 0.0));

    // Soft volumetric Fresnel falloff eliminates hard cone silhouettes
    float edgeSoft = pow(clamp(ndotv, 0.0, 1.0), uEdgePower);

    // Smooth entry right above the brass burner rim
    float baseFade = smoothstep(0.0, 0.065, vHeight);

    // Wispy turbulent flame licks toward the upper tip
    float tipNoise = (n - 0.48) * mix(0.28, 0.14, uIsInner);
    float tipFade = 1.0 - smoothstep(mix(0.46, 0.62, uIsInner), 0.99, vHeight + tipNoise);

    // Inner Bunsen cone: bright luminous flame-front shell, slightly hollow unburned gas core near base
    float innerCoreMod = mix(1.0, 0.42 + 0.58 * smoothstep(0.04, 0.68, vHeight) + 0.35 * (1.0 - ndotv), uIsInner);

    // Natural burner gradient from rim to mid-plume
    vec3 burnerCol = mix(uBaseColor, uMidColor, smoothstep(0.05, 0.55, vHeight));

    // Ion emission rises from and above the platinum wire loop zone
    float ionMask = smoothstep(uIonStartHeight - 0.10, uIonStartHeight + 0.14, vHeight) * uLoopProgress;
    // Also tint slightly below loop due to radiative scatter when roaring
    float lowerScatter = smoothstep(0.08, uIonStartHeight, vHeight) * uLoopProgress * 0.18;
    float totalIon = clamp(ionMask + lowerScatter, 0.0, 1.0);

    vec3 col = mix(burnerCol, uIonColor, totalIon);

    // Hot incandescent core glow near center & upper tip of inner cone
    float hotCore = pow(ndotv, 2.6) * smoothstep(0.14, 0.58, vHeight) * (1.0 - smoothstep(0.65, 1.0, vHeight));
    float airBoost = mix(0.22, 0.42, uAirOpen);
    col = mix(col, uCoreColor, clamp(hotCore * airBoost + uIsInner * 0.28 * smoothstep(0.35, 0.9, vHeight), 0.0, 0.85));

    // Subtle upward filament streaks
    float streaks = 0.78 + 0.44 * n;
    float alpha = edgeSoft * baseFade * tipFade * innerCoreMod * streaks * uOpacity;

    if (alpha < 0.004) discard;
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 1.0));
  }
`;

export function FlameTestViewer3D({
  ionSymbol,
  flameHex,
  airCollarOpen,
  loopInFlame,
  cobaltFilterOn,
  dominantNm,
}: FlameTestViewer3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activePreset, setActivePreset] = useState<CameraPresetId>('bench');
  const [autoRotate, setAutoRotate] = useState(false);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const propsRef = useRef({
    ionSymbol,
    flameHex,
    airCollarOpen,
    loopInFlame,
    cobaltFilterOn,
    dominantNm,
    autoRotate,
  });
  propsRef.current = {
    ionSymbol,
    flameHex,
    airCollarOpen,
    loopInFlame,
    cobaltFilterOn,
    dominantNm,
    autoRotate,
  };

  const apiRef = useRef<{
    syncBurner: () => void;
    goToPreset: (presetId: CameraPresetId) => void;
    setAutoRotate: (enabled: boolean) => void;
  } | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const ctx3d = createThreeSceneContext(container, {
      background: 0x070b14,
      fogNear: 10,
      fogFar: 24,
      toneMappingExposure: 1.15,
      minDistance: 1.4,
      maxDistance: 10.5,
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
    camera.position.copy(CAMERA_PRESETS.bench.position);
    controls.target.copy(CAMERA_PRESETS.bench.target);

    // Dimmed spectroscopy lab lighting so flame emission stands out
    scene.add(new THREE.HemisphereLight(0xcbd5e1, 0x0f172a, 0.45));
    const keyLight = new THREE.DirectionalLight(0xe2e8f0, 1.35);
    keyLight.position.set(4.0, 6.8, 4.2);
    if (!isSoftwareGl) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 18;
      keyLight.shadow.camera.left = -4;
      keyLight.shadow.camera.right = 4;
      keyLight.shadow.camera.top = 4;
      keyLight.shadow.camera.bottom = -4;
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    // Benchtop
    const benchTex = createBenchTexture(maxAniso);
    const bench = new THREE.Mesh(
      new THREE.BoxGeometry(12, 0.4, 8),
      new THREE.MeshStandardMaterial({
        map: benchTex,
        roughness: 0.8,
        metalness: 0.08,
      })
    );
    bench.position.set(0, -0.2, 0);
    bench.receiveShadow = true;
    scene.add(bench);

    const contactShadowTex = createContactShadowTexture();
    const shadowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 3.4),
      new THREE.MeshBasicMaterial({
        map: contactShadowTex,
        transparent: true,
        depthWrite: false,
        opacity: 0.8,
      })
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.set(0, 0.004, 0);
    scene.add(shadowPlane);

    const castIronMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      roughness: 0.55,
      metalness: 0.72,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      roughness: 0.28,
      metalness: 0.88,
    });
    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xdbeafe,
      roughness: 0.16,
      metalness: 0.94,
    });

    // --- Bunsen Burner Assembly at (0, 0, 0) ---
    const burnerGroup = new THREE.Group();
    scene.add(burnerGroup);

    const baseDisk = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.54, 0.12, 32), castIronMat);
    baseDisk.position.set(0, 0.06, 0);
    baseDisk.castShadow = true;
    baseDisk.receiveShadow = true;
    burnerGroup.add(baseDisk);

    const nozzleBase = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 0.22, 24), brassMat);
    nozzleBase.position.set(0, 0.22, 0);
    burnerGroup.add(nozzleBase);

    // Rotating air collar with vents
    const airCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.22, 20), brassMat);
    airCollar.position.set(0, 0.42, 0);
    burnerGroup.add(airCollar);

    const airSlot = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.12, 0.3),
      new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.9 })
    );
    airSlot.position.set(0, 0.42, 0);
    burnerGroup.add(airSlot);

    // Barrel tube
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.105, 0.115, 0.92, 28), chromeMat);
    barrel.position.set(0, 0.98, 0);
    barrel.castShadow = true;
    burnerGroup.add(barrel);

    const barrelRim = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 10, 28), brassMat);
    barrelRim.rotation.x = Math.PI / 2;
    barrelRim.position.set(0, 1.44, 0);
    burnerGroup.add(barrelRim);

    // Gas hose inlet barb + rubber tubing
    const gasBarb = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.24, 14), brassMat);
    gasBarb.rotation.z = Math.PI / 2;
    gasBarb.position.set(-0.28, 0.2, 0);
    burnerGroup.add(gasBarb);

    const hoseCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.38, 0.2, 0),
      new THREE.Vector3(-0.85, 0.14, 0.15),
      new THREE.Vector3(-1.45, 0.05, 0.35),
      new THREE.Vector3(-2.15, 0.04, 0.45),
    ]);
    scene.add(
      new THREE.Mesh(
        new THREE.TubeGeometry(hoseCurve, 28, 0.038, 10, false),
        new THREE.MeshStandardMaterial({ color: 0x991b1b, roughness: 0.65 })
      )
    );

    // --- Volumetric Curved Bunsen Burner Flame Layers (seated inside barrel rim at y = 1.435) ---
    const innerConeGeo = buildFlameLatheGeometry(0.086, 0.50, 'inner');
    const innerConeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFlameHeight: { value: 0.50 },
        uSwayAmp: { value: 0.016 },
        uSpeed: { value: 8.5 },
        uBreathAmp: { value: 0.045 },
        uNoiseSpeed: { value: 4.2 },
        uEdgePower: { value: 1.05 },
        uOpacity: { value: 0.92 },
        uLoopProgress: { value: 0 },
        uIonStartHeight: { value: 0.72 },
        uIsInner: { value: 1.0 },
        uAirOpen: { value: 1.0 },
        uBaseColor: { value: new THREE.Color(0x0284c7) },
        uMidColor: { value: new THREE.Color(0x38bdf8) },
        uIonColor: { value: new THREE.Color(0x38bdf8) },
        uCoreColor: { value: new THREE.Color(0xe0f2fe) },
      },
      vertexShader: FLAME_VERTEX_SHADER,
      fragmentShader: FLAME_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const innerCone = new THREE.Mesh(innerConeGeo, innerConeMat);
    innerCone.position.set(0, 1.435, 0);
    innerCone.renderOrder = 2;
    burnerGroup.add(innerCone);

    const outerPlumeGeo = buildFlameLatheGeometry(0.098, 1.18, 'outer');
    const outerPlumeMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFlameHeight: { value: 1.18 },
        uSwayAmp: { value: 0.052 },
        uSpeed: { value: 5.4 },
        uBreathAmp: { value: 0.07 },
        uNoiseSpeed: { value: 3.1 },
        uEdgePower: { value: 1.55 },
        uOpacity: { value: 0.74 },
        uLoopProgress: { value: 0 },
        uIonStartHeight: { value: 0.36 },
        uIsInner: { value: 0.0 },
        uAirOpen: { value: 1.0 },
        uBaseColor: { value: new THREE.Color(0x1d4ed8) },
        uMidColor: { value: new THREE.Color(0x60a5fa) },
        uIonColor: { value: new THREE.Color(0xdc2626) },
        uCoreColor: { value: new THREE.Color(0xfff7ed) },
      },
      vertexShader: FLAME_VERTEX_SHADER,
      fragmentShader: FLAME_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const outerPlume = new THREE.Mesh(outerPlumeGeo, outerPlumeMat);
    outerPlume.position.set(0, 1.435, 0);
    outerPlume.renderOrder = 3;
    burnerGroup.add(outerPlume);

    const emissionHaloGeo = buildFlameLatheGeometry(0.106, 1.34, 'aura');
    const emissionHaloMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uFlameHeight: { value: 1.34 },
        uSwayAmp: { value: 0.072 },
        uSpeed: { value: 4.8 },
        uBreathAmp: { value: 0.09 },
        uNoiseSpeed: { value: 2.8 },
        uEdgePower: { value: 2.15 },
        uOpacity: { value: 0.0 },
        uLoopProgress: { value: 0 },
        uIonStartHeight: { value: 0.30 },
        uIsInner: { value: 0.0 },
        uAirOpen: { value: 1.0 },
        uBaseColor: { value: new THREE.Color(0x2563eb) },
        uMidColor: { value: new THREE.Color(0xdc2626) },
        uIonColor: { value: new THREE.Color(0xdc2626) },
        uCoreColor: { value: new THREE.Color(0xffffff) },
      },
      vertexShader: FLAME_VERTEX_SHADER,
      fragmentShader: FLAME_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
    });
    const emissionHalo = new THREE.Mesh(emissionHaloGeo, emissionHaloMat);
    emissionHalo.position.set(0, 1.435, 0);
    emissionHalo.renderOrder = 4;
    burnerGroup.add(emissionHalo);

    // Rising incandescent ion-vapor & micro-ember particles
    const sparkTex = createSoftGlowTexture();
    const SPARK_COUNT = 36;
    const sparkPositions = new Float32Array(SPARK_COUNT * 3);
    const sparkMeta = Array.from({ length: SPARK_COUNT }, (_, i) => ({
      phase: (i / SPARK_COUNT) + ((i * 17) % 7) * 0.031,
      speed: 0.52 + ((i * 13) % 9) * 0.055,
      radius: 0.015 + ((i * 19) % 11) * 0.006,
      angle: i * 2.39996,
    }));
    const sparkGeo = new THREE.BufferGeometry();
    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPositions, 3));
    const sparkMat = new THREE.PointsMaterial({
      size: 0.052,
      map: sparkTex,
      color: 0x60a5fa,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });
    const sparkPoints = new THREE.Points(sparkGeo, sparkMat);
    sparkPoints.frustumCulled = false;
    sparkPoints.renderOrder = 5;
    burnerGroup.add(sparkPoints);

    const flameLight = new THREE.PointLight(0x38bdf8, 1.8, 6.5);
    flameLight.position.set(0, 1.98, 0);
    scene.add(flameLight);

    // --- Platinum Wire Inoculating Loop & Glass Handle ---
    const loopArmGroup = new THREE.Group();
    scene.add(loopArmGroup);

    const glassHandle = new THREE.Mesh(
      new THREE.CylinderGeometry(0.032, 0.032, 1.25, 16),
      new THREE.MeshPhysicalMaterial({
        color: 0xe0f2fe,
        roughness: 0.1,
        transmission: 0.8,
        transparent: true,
        opacity: 0.65,
      })
    );
    glassHandle.rotation.z = Math.PI / 2;
    glassHandle.position.set(0.92, 0, 0);
    loopArmGroup.add(glassHandle);

    const ptWireMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      emissive: 0xf97316,
      emissiveIntensity: 0.0,
      roughness: 0.2,
      metalness: 0.95,
    });
    const ptStem = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.011, 0.36, 12), ptWireMat);
    ptStem.rotation.z = Math.PI / 2;
    ptStem.position.set(0.14, 0, 0);
    loopArmGroup.add(ptStem);

    const ptLoop = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.009, 10, 24), ptWireMat);
    ptLoop.rotation.x = Math.PI / 2;
    ptLoop.position.set(-0.05, 0, 0);
    loopArmGroup.add(ptLoop);

    // Position loop tip right in the outer flame cone at (0, 1.88, 0) when inserted
    loopArmGroup.position.set(0.05, 1.88, 0);

    // --- Cobalt Blue Glass Filter Stand (slides in front of flame when enabled) ---
    const filterGroup = new THREE.Group();
    scene.add(filterGroup);

    const filterFrame = new THREE.Mesh(
      new THREE.BoxGeometry(0.95, 0.95, 0.04),
      castIronMat
    );
    filterFrame.visible = false; // frame edges below
    filterGroup.add(filterFrame);

    const cobaltPane = new THREE.Mesh(
      new THREE.BoxGeometry(0.84, 0.88, 0.025),
      new THREE.MeshPhysicalMaterial({
        color: 0x1d4ed8,
        roughness: 0.08,
        metalness: 0.02,
        transmission: 0.65,
        transparent: true,
        opacity: 0.72,
        ior: 1.52,
      })
    );
    cobaltPane.position.set(0, 1.88, 0);
    filterGroup.add(cobaltPane);

    const frameSideL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.05), castIronMat);
    frameSideL.position.set(-0.44, 1.88, 0);
    const frameSideR = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.92, 0.05), castIronMat);
    frameSideR.position.set(0.44, 1.88, 0);
    const framePost = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1.44, 14), chromeMat);
    framePost.position.set(0.44, 0.72, 0);
    const frameBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.24, 0.07, 20), castIronMat);
    frameBase.position.set(0.44, 0.035, 0);
    filterGroup.add(frameSideL, frameSideR, framePost, frameBase);

    filterGroup.position.set(0, 0, propsRef.current.cobaltFilterOn ? 0.56 : 2.35);

    // --- Sample Vial Rack on Right Bench ---
    const rackBase = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.14, 0.42), castIronMat);
    rackBase.position.set(1.45, 0.07, -0.68);
    rackBase.castShadow = true;
    scene.add(rackBase);

    const vialColors = [0xdc2626, 0xf59e0b, 0xa855f7, 0xea580c, 0x10b981, 0x06b6d4];
    const vialGlassMat = new THREE.MeshPhysicalMaterial({
      color: 0xf8fafc,
      roughness: 0.08,
      transmission: 0.85,
      transparent: true,
      opacity: 0.4,
    });
    for (let i = 0; i < vialColors.length; i += 1) {
      const vx = 0.92 + i * 0.21;
      const vial = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.34, 16), vialGlassMat);
      vial.position.set(vx, 0.28, -0.68);
      scene.add(vial);

      const liq = new THREE.Mesh(
        new THREE.CylinderGeometry(0.054, 0.054, 0.18, 14),
        new THREE.MeshBasicMaterial({ color: vialColors[i], transparent: true, opacity: 0.72 })
      );
      liq.position.set(vx, 0.21, -0.68);
      scene.add(liq);
    }

    let loopProgress = propsRef.current.loopInFlame ? 1 : 0;
    let filterZ = propsRef.current.cobaltFilterOn ? 0.56 : 2.35;

    const syncBurner = () => {
      const p = propsRef.current;
      airSlot.visible = p.airCollarOpen;
      airCollar.rotation.y = p.airCollarOpen ? 0 : 0.85;
    };

    syncBurner();

    let camTargetPos = CAMERA_PRESETS.bench.position.clone();
    let camTargetLook = CAMERA_PRESETS.bench.target.clone();
    let transitionActive = false;

    let frameId = 0;
    let renderBusy = false;
    const clock = new THREE.Clock();

    const afterDraw = (fn: () => void) => {
      requestAnimationFrame(() => requestAnimationFrame(fn));
    };

    const tmpIonColor = new THREE.Color();
    const tmpCoreColor = new THREE.Color(0xfff7ed);
    const blueInnerBase = new THREE.Color(0x0284c7);
    const blueInnerMid = new THREE.Color(0x38bdf8);
    const yellowInnerBase = new THREE.Color(0xb45309);
    const yellowInnerMid = new THREE.Color(0xfbbf24);
    const blueOuterBase = new THREE.Color(0x1d4ed8);
    const blueOuterMid = new THREE.Color(0x60a5fa);
    const yellowOuterBase = new THREE.Color(0xea580c);
    const yellowOuterMid = new THREE.Color(0xfde047);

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

        // Smoothly move loop in/out of flame
        const targetLoop = p.loopInFlame ? 1 : 0;
        loopProgress += (targetLoop - loopProgress) * Math.min(1, dt * 8);
        loopArmGroup.position.set(0.05 + (1 - loopProgress) * 1.15, 1.88 + (1 - loopProgress) * 0.28, 0);
        ptWireMat.emissiveIntensity = loopProgress * (p.airCollarOpen ? 1.45 : 0.7);

        // Smoothly slide cobalt glass filter in/out
        const targetFilterZ = p.cobaltFilterOn ? 0.56 : 2.25;
        filterZ += (targetFilterZ - filterZ) * Math.min(1, dt * 7);
        filterGroup.position.z = filterZ;
        filterGroup.visible = filterZ < 2.18;

        // Organic volumetric Bunsen flame dynamics
        const airOpen = p.airCollarOpen ? 1.0 : 0.0;
        const flicker = 1 + Math.sin(t * 17) * 0.025 + Math.cos(t * 29) * 0.018;
        tmpIonColor.set(p.flameHex);

        // Inner primary combustion cone (crisp blue bullet cone when collar open; shorter orange-yellow root when closed)
        innerConeMat.uniforms.uTime.value = t;
        innerConeMat.uniforms.uAirOpen.value = airOpen;
        innerConeMat.uniforms.uSwayAmp.value = p.airCollarOpen ? 0.016 : 0.036;
        innerConeMat.uniforms.uSpeed.value = p.airCollarOpen ? 8.5 : 4.8;
        innerConeMat.uniforms.uOpacity.value = p.airCollarOpen ? 0.94 : 0.42;
        innerConeMat.uniforms.uBaseColor.value.copy(p.airCollarOpen ? blueInnerBase : yellowInnerBase);
        innerConeMat.uniforms.uMidColor.value.copy(p.airCollarOpen ? blueInnerMid : yellowInnerMid);
        innerCone.scale.set(
          p.airCollarOpen ? 1.0 : 1.12,
          (p.airCollarOpen ? 1.0 : 0.62) * flicker,
          p.airCollarOpen ? 1.0 : 1.12
        );

        // Outer secondary oxidizing mantle + ion convection plume
        const mixAmt = loopProgress * 0.94;
        outerPlumeMat.uniforms.uTime.value = t;
        outerPlumeMat.uniforms.uAirOpen.value = airOpen;
        outerPlumeMat.uniforms.uLoopProgress.value = mixAmt;
        outerPlumeMat.uniforms.uSwayAmp.value = p.airCollarOpen ? 0.048 : 0.095;
        outerPlumeMat.uniforms.uSpeed.value = p.airCollarOpen ? 5.8 : 3.6;
        outerPlumeMat.uniforms.uNoiseSpeed.value = p.airCollarOpen ? 3.2 : 2.1;
        outerPlumeMat.uniforms.uOpacity.value = p.airCollarOpen ? 0.72 + loopProgress * 0.16 : 0.88;
        outerPlumeMat.uniforms.uBaseColor.value.copy(p.airCollarOpen ? blueOuterBase : yellowOuterBase);
        outerPlumeMat.uniforms.uMidColor.value.copy(p.airCollarOpen ? blueOuterMid : yellowOuterMid);
        outerPlumeMat.uniforms.uIonColor.value.copy(tmpIonColor);
        outerPlumeMat.uniforms.uCoreColor.value.copy(tmpCoreColor).lerp(tmpIonColor, mixAmt * 0.45);
        outerPlume.scale.set(
          (p.airCollarOpen ? 1.0 : 1.18) + mixAmt * 0.08,
          (p.airCollarOpen ? 1.0 : 1.1) * flicker * (1 + mixAmt * 0.12),
          (p.airCollarOpen ? 1.0 : 1.18) + mixAmt * 0.08
        );

        // Soft outer ion emission aura
        emissionHaloMat.uniforms.uTime.value = t;
        emissionHaloMat.uniforms.uAirOpen.value = airOpen;
        emissionHaloMat.uniforms.uLoopProgress.value = loopProgress;
        emissionHaloMat.uniforms.uSwayAmp.value = p.airCollarOpen ? 0.068 : 0.11;
        emissionHaloMat.uniforms.uOpacity.value = loopProgress * (p.airCollarOpen ? 0.56 : 0.36);
        emissionHaloMat.uniforms.uBaseColor.value.copy(p.airCollarOpen ? blueOuterBase : yellowOuterBase);
        emissionHaloMat.uniforms.uMidColor.value.copy(tmpIonColor);
        emissionHaloMat.uniforms.uIonColor.value.copy(tmpIonColor);
        emissionHaloMat.uniforms.uCoreColor.value.copy(tmpIonColor).lerp(tmpCoreColor, 0.35);
        emissionHalo.scale.set(1.0 + loopProgress * 0.1, flicker * (1.02 + loopProgress * 0.14), 1.0 + loopProgress * 0.1);

        // Update rising ion-vapor & micro-ember particles
        const posAttr = sparkGeo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < SPARK_COUNT; i += 1) {
          const meta = sparkMeta[i];
          const life = (meta.phase + t * meta.speed) % 1;
          const startY = loopProgress > 0.2 ? 1.84 : 1.56;
          const y = startY + life * 1.15;
          const spread = meta.radius * (0.4 + life * 1.6);
          const sway = Math.sin(life * 4.5 - t * 4.5 + i) * 0.045 * life;
          posAttr.setXYZ(
            i,
            Math.cos(meta.angle + t * 1.4) * spread + sway,
            y,
            Math.sin(meta.angle + t * 1.4) * spread + sway * 0.7
          );
        }
        posAttr.needsUpdate = true;
        sparkMat.color.copy(p.airCollarOpen ? blueOuterMid : yellowOuterMid).lerp(tmpIonColor, mixAmt);
        sparkMat.opacity = (0.16 + loopProgress * 0.62) * (p.airCollarOpen ? 1.0 : 0.75);

        flameLight.color.copy(p.airCollarOpen ? blueOuterMid : yellowOuterMid).lerp(tmpIonColor, mixAmt);
        flameLight.intensity = (1.65 + mixAmt * 1.15) * (0.94 + Math.sin(t * 18) * 0.06);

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
      syncBurner,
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
      syncBurner();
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
      contactShadowTex.dispose();
      sparkTex.dispose();
      disposeSceneContext();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    apiRef.current?.syncBurner();
  }, [ionSymbol, flameHex, airCollarOpen, loopInFlame, cobaltFilterOn, dominantNm]);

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
        aria-label="Interactive 3D Bunsen burner flame test apparatus with platinum wire loop and cobalt blue glass filter"
      >
        {webglUnavailable && (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-slate-300">
            <p className="text-sm font-semibold text-white">3D WebGL Viewer Unavailable</p>
            <p className="mt-1 max-w-sm text-xs text-slate-400">
              {ionSymbol} · Dominant line: {dominantNm.toFixed(1)} nm
            </p>
          </div>
        )}
      </div>

      {/* Bottom Viewport Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-slate-900 px-3 py-2">
        <div className="flex items-center gap-2">
          <label htmlFor="flametest-cam-preset" className="text-[11px] font-medium text-slate-400">
            View
          </label>
          <select
            id="flametest-cam-preset"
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
            onClick={() => handlePresetClick('bench')}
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
