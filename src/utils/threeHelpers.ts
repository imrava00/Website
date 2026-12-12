import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

let cachedSoftwareGl: boolean | null = null;

function detectSoftwareWebGL(): boolean {
  if (cachedSoftwareGl !== null) return cachedSoftwareGl;
  try {
    const probe = document.createElement('canvas').getContext('webgl2');
    if (!probe) {
      cachedSoftwareGl = true;
      return true;
    }
    const ext = probe.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
    const gpu = String(probe.getParameter(param));
    probe.getExtension('WEBGL_lose_context')?.loseContext();
    cachedSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    cachedSoftwareGl = true;
  }
  return cachedSoftwareGl;
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function createBenchTexture(maxAniso: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#191613';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 140; i += 1) {
      const y = (i / 140) * 512;
      const alpha = 0.04 + ((i * 29) % 9) * 0.008;
      ctx.fillStyle = i % 2 === 0 ? `rgba(62, 50, 40, ${alpha})` : `rgba(8, 8, 10, ${alpha})`;
      ctx.fillRect(0, y, 512, 2 + (i % 3));
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    for (let y = 0; y <= 512; y += 64) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.anisotropy = maxAniso;
  return tex;
}

export interface ContactShadowOptions {
  rgb?: string;
  innerRadius?: number;
  outerRadius?: number;
  innerAlpha?: number;
  midStop?: number;
  midAlpha?: number;
}

export function createContactShadowTexture(
  options: ContactShadowOptions = {}
): THREE.CanvasTexture {
  const {
    rgb = '0, 0, 0',
    innerRadius = 22,
    outerRadius = 126,
    innerAlpha = 0.56,
    midStop = 0.55,
    midAlpha = 0.24,
  } = options;
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const grad = ctx.createRadialGradient(128, 128, innerRadius, 128, 128, outerRadius);
    grad.addColorStop(0, `rgba(${rgb}, ${innerAlpha})`);
    grad.addColorStop(midStop, `rgba(${rgb}, ${midAlpha})`);
    grad.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function disposeObjectTree(root: THREE.Object3D): void {
  root.traverse((obj) => {
    if (
      obj instanceof THREE.Mesh ||
      obj instanceof THREE.Points ||
      obj instanceof THREE.Line ||
      obj instanceof THREE.LineSegments
    ) {
      obj.geometry?.dispose();
      const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
      for (const m of mats) {
        m?.dispose();
      }
    } else if (obj instanceof THREE.Sprite) {
      obj.material.map?.dispose();
      obj.material.dispose();
    }
  });
}

export interface ThreeSceneSetupOptions {
  background: number;
  fogNear: number;
  fogFar: number;
  toneMappingExposure?: number;
  fov?: number;
  near?: number;
  far?: number;
  minWidth?: number;
  minHeight?: number;
  dampingFactor?: number;
  minDistance?: number;
  maxDistance?: number;
  maxPolarAngle?: number;
  minPolarAngle?: number;
  enablePan?: boolean;
  autoRotateSpeed?: number;
}

export interface ThreeSceneContext {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  controls: OrbitControls;
  isSoftwareGl: boolean;
  prefersReduced: boolean;
  maxAniso: number;
  dispose: () => void;
}

export function createThreeSceneContext(
  container: HTMLElement,
  options: ThreeSceneSetupOptions
): ThreeSceneContext | null {
  const isSoftwareGl = detectSoftwareWebGL();
  const prefersReduced = prefersReducedMotion();

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
  } catch {
    return null;
  }

  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = options.toneMappingExposure ?? 1.12;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const initW = Math.max(options.minWidth ?? 320, container.clientWidth);
  const initH = Math.max(options.minHeight ?? 360, container.clientHeight);
  renderer.setSize(initW, initH);
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  container.appendChild(renderer.domElement);

  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

  const isAdaptiveCanvas = options.background === 0xf8fafc;
  const resolveSceneColor = () => {
    if (
      isAdaptiveCanvas &&
      typeof document !== 'undefined' &&
      document.documentElement.classList.contains('dark')
    ) {
      return 0x0b1220;
    }
    return options.background;
  };

  const scene = new THREE.Scene();
  const initialColor = resolveSceneColor();
  scene.background = new THREE.Color(initialColor);
  scene.fog = new THREE.Fog(initialColor, options.fogNear, options.fogFar);

  let themeObserver: MutationObserver | null = null;
  if (isAdaptiveCanvas && typeof MutationObserver !== 'undefined' && typeof document !== 'undefined') {
    themeObserver = new MutationObserver(() => {
      const nextColor = resolveSceneColor();
      scene.background = new THREE.Color(nextColor);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(nextColor);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    });
  }

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
  roomEnv.dispose();
  scene.environment = envTarget.texture;
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(
    options.fov ?? 36,
    initW / initH,
    options.near ?? 0.1,
    options.far ?? 60
  );

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !isSoftwareGl && !prefersReduced;
  controls.dampingFactor = options.dampingFactor ?? 0.075;
  if (options.minDistance !== undefined) controls.minDistance = options.minDistance;
  if (options.maxDistance !== undefined) controls.maxDistance = options.maxDistance;
  if (options.maxPolarAngle !== undefined) controls.maxPolarAngle = options.maxPolarAngle;
  if (options.minPolarAngle !== undefined) controls.minPolarAngle = options.minPolarAngle;
  if (options.enablePan !== undefined) controls.enablePan = options.enablePan;
  controls.autoRotate = false;
  controls.autoRotateSpeed = options.autoRotateSpeed ?? 0.85;

  const dispose = () => {
    themeObserver?.disconnect();
    controls.dispose();
    disposeObjectTree(scene);
    envTarget.dispose();
    renderer.dispose();
    if (renderer.domElement.parentNode === container) {
      container.removeChild(renderer.domElement);
    }
  };

  return {
    renderer,
    scene,
    camera,
    controls,
    isSoftwareGl,
    prefersReduced,
    maxAniso,
    dispose,
  };
}

export function createOrbitalWireframeMaterial(
  sign: 1 | -1,
  opacity = 0.85
): THREE.LineBasicMaterial {
  return new THREE.LineBasicMaterial({
    color: sign === 1 ? 0x1d4ed8 : 0xe11d48,
    transparent: true,
    opacity,
  });
}

const SN_CUBE_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 1], [1, 2], [2, 3], [3, 0],
  [4, 5], [5, 6], [6, 7], [7, 4],
  [0, 4], [1, 5], [2, 6], [3, 7],
];

const SN_CUBE_CORNERS: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 0],
  [1, 0, 0],
  [1, 1, 0],
  [0, 1, 0],
  [0, 0, 1],
  [1, 0, 1],
  [1, 1, 1],
  [0, 1, 1],
];

export interface SurfaceNetsOptions {
  field: Float32Array;
  nx: number;
  ny: number;
  nz: number;
  xMin: number;
  dx: number;
  yMin: number;
  dy: number;
  zMin: number;
  dz: number;
  iso: number;
  sign: 1 | -1;
  opacity?: number;
  toWorld?: (cx: number, cy: number, cz: number) => [number, number, number];
}

export function buildSurfaceNetsWireframeMesh({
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
  sign,
  opacity = 0.85,
  toWorld,
}: SurfaceNetsOptions): THREE.LineSegments | null {
  const fIdx = (ix: number, iy: number, iz: number) =>
    (ix * (ny + 1) + iy) * (nz + 1) + iz;
  const cIdx = (cx: number, cy: number, cz: number) => (cx * ny + cy) * nz + cz;

  const cubeToVert = new Map<number, number>();
  const vertCoords: number[] = [];

  for (let cx = 0; cx < nx; cx += 1) {
    for (let cy = 0; cy < ny; cy += 1) {
      for (let cz = 0; cz < nz; cz += 1) {
        const vals = new Float32Array(8);
        let mask = 0;
        for (let k = 0; k < 8; k += 1) {
          const [ox, oy, oz] = SN_CUBE_CORNERS[k];
          const v = field[fIdx(cx + ox, cy + oy, cz + oz)] * sign;
          vals[k] = v;
          if (v > iso) mask |= 1 << k;
        }
        if (mask === 0 || mask === 255) continue;

        let sx = 0;
        let sy = 0;
        let sz = 0;
        let count = 0;
        for (const [a, b] of SN_CUBE_EDGES) {
          const va = vals[a];
          const vb = vals[b];
          if ((va > iso) !== (vb > iso)) {
            const denom = vb - va;
            const t = Math.abs(denom) < 1e-8 ? 0.5 : (iso - va) / denom;
            const [ax, ay, az] = SN_CUBE_CORNERS[a];
            const [bx, by, bz] = SN_CUBE_CORNERS[b];
            sx += xMin + (cx + ax + t * (bx - ax)) * dx;
            sy += yMin + (cy + ay + t * (by - ay)) * dy;
            sz += zMin + (cz + az + t * (bz - az)) * dz;
            count += 1;
          }
        }
        if (count > 0) {
          const mx = sx / count;
          const my = sy / count;
          const mz = sz / count;
          const [wx, wy, wz] = toWorld ? toWorld(mx, my, mz) : [mx, my, mz];
          cubeToVert.set(cIdx(cx, cy, cz), vertCoords.length / 3);
          vertCoords.push(wx, wy, wz);
        }
      }
    }
  }

  const vCount = vertCoords.length / 3;
  if (vCount === 0) return null;

  const neighbors: Set<number>[] = Array.from({ length: vCount }, () => new Set<number>());
  const quadEdges: Array<[number, number]> = [];
  const seenEdges = new Set<number>();

  const registerEdge = (ia: number, ib: number) => {
    const lo = ia < ib ? ia : ib;
    const hi = ia < ib ? ib : ia;
    const key = lo * vCount + hi;
    if (!seenEdges.has(key)) {
      seenEdges.add(key);
      quadEdges.push([lo, hi]);
    }
    neighbors[ia].add(ib);
    neighbors[ib].add(ia);
  };

  const addQuad = (c0: number, c1: number, c2: number, c3: number) => {
    const i0 = cubeToVert.get(c0);
    const i1 = cubeToVert.get(c1);
    const i2 = cubeToVert.get(c2);
    const i3 = cubeToVert.get(c3);
    if (i0 === undefined || i1 === undefined || i2 === undefined || i3 === undefined) return;
    registerEdge(i0, i1);
    registerEdge(i1, i2);
    registerEdge(i2, i3);
    registerEdge(i3, i0);
  };

  // X-directed crossing edges
  for (let ix = 0; ix < nx; ix += 1) {
    for (let iy = 1; iy < ny; iy += 1) {
      for (let iz = 1; iz < nz; iz += 1) {
        const vA = field[fIdx(ix, iy, iz)] * sign > iso;
        const vB = field[fIdx(ix + 1, iy, iz)] * sign > iso;
        if (vA !== vB) {
          addQuad(
            cIdx(ix, iy - 1, iz - 1),
            cIdx(ix, iy, iz - 1),
            cIdx(ix, iy, iz),
            cIdx(ix, iy - 1, iz)
          );
        }
      }
    }
  }

  // Y-directed crossing edges
  for (let ix = 1; ix < nx; ix += 1) {
    for (let iy = 0; iy < ny; iy += 1) {
      for (let iz = 1; iz < nz; iz += 1) {
        const vA = field[fIdx(ix, iy, iz)] * sign > iso;
        const vB = field[fIdx(ix, iy + 1, iz)] * sign > iso;
        if (vA !== vB) {
          addQuad(
            cIdx(ix - 1, iy, iz - 1),
            cIdx(ix - 1, iy, iz),
            cIdx(ix, iy, iz),
            cIdx(ix, iy, iz - 1)
          );
        }
      }
    }
  }

  // Z-directed crossing edges
  for (let ix = 1; ix < nx; ix += 1) {
    for (let iy = 1; iy < ny; iy += 1) {
      for (let iz = 0; iz < nz; iz += 1) {
        const vA = field[fIdx(ix, iy, iz)] * sign > iso;
        const vB = field[fIdx(ix, iy, iz + 1)] * sign > iso;
        if (vA !== vB) {
          addQuad(
            cIdx(ix - 1, iy - 1, iz),
            cIdx(ix, iy - 1, iz),
            cIdx(ix, iy, iz),
            cIdx(ix - 1, iy, iz)
          );
        }
      }
    }
  }

  if (quadEdges.length === 0) return null;

  // Volume-preserving Taubin smoothing so wireframe contours flow cleanly
  let pos = new Float32Array(vertCoords);
  let nextPos = new Float32Array(vertCoords.length);
  const taubinFactors = [0.45, -0.47, 0.45, -0.47];
  for (const factor of taubinFactors) {
    for (let i = 0; i < vCount; i += 1) {
      const nbrs = neighbors[i];
      if (nbrs.size < 2) {
        nextPos[i * 3] = pos[i * 3];
        nextPos[i * 3 + 1] = pos[i * 3 + 1];
        nextPos[i * 3 + 2] = pos[i * 3 + 2];
        continue;
      }
      let ax = 0;
      let ay = 0;
      let az = 0;
      for (const n of nbrs) {
        ax += pos[n * 3];
        ay += pos[n * 3 + 1];
        az += pos[n * 3 + 2];
      }
      const inv = 1 / nbrs.size;
      const px = pos[i * 3];
      const py = pos[i * 3 + 1];
      const pz = pos[i * 3 + 2];
      nextPos[i * 3] = px + factor * (ax * inv - px);
      nextPos[i * 3 + 1] = py + factor * (ay * inv - py);
      nextPos[i * 3 + 2] = pz + factor * (az * inv - pz);
    }
    const tmp = pos;
    pos = nextPos;
    nextPos = tmp;
  }

  const linePositions = new Float32Array(quadEdges.length * 6);
  for (let i = 0; i < quadEdges.length; i += 1) {
    const [ia, ib] = quadEdges[i];
    const base = i * 6;
    linePositions[base] = pos[ia * 3];
    linePositions[base + 1] = pos[ia * 3 + 1];
    linePositions[base + 2] = pos[ia * 3 + 2];
    linePositions[base + 3] = pos[ib * 3];
    linePositions[base + 4] = pos[ib * 3 + 1];
    linePositions[base + 5] = pos[ib * 3 + 2];
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

  return new THREE.LineSegments(geo, createOrbitalWireframeMaterial(sign, opacity));
}
