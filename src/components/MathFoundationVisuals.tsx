import { useMemo, useState } from 'react';
import type { BoasVisualKind } from '../data/boasCurriculum';
import { KatexInline } from './KatexInline';

interface MathFoundationVisualsProps {
  kind: BoasVisualKind;
}

function clamp(v: number, lo: number, hi: number): number {
  return Math.max(lo, Math.min(hi, v));
}

function buildSvgPath(points: Array<[number, number]>): string {
  if (points.length === 0) return '';
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`)
    .join(' ');
}

function factorial(n: number): number {
  let res = 1;
  for (let i = 2; i <= n; i += 1) res *= i;
  return res;
}

function gammaLanczos(z: number): number {
  const g = 7;
  const p = [
    0.9999999999998099, 676.5203681218851, -1259.1392167224028,
    771.3234287776531, -176.6150291621406, 12.507343278686905,
    -0.13857109526572012, 9.984369578019572e-6, 1.5056327351493116e-7,
  ];
  if (z < 0.5) {
    return Math.PI / (Math.sin(Math.PI * z) * gammaLanczos(1 - z));
  }
  const zm1 = z - 1;
  let x = p[0];
  for (let i = 1; i < g + 2; i += 1) {
    x += p[i] / (zm1 + i);
  }
  const t = zm1 + g + 0.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, zm1 + 0.5) * Math.exp(-t) * x;
}

function legendreP(l: number, x: number): number {
  if (l === 0) return 1;
  if (l === 1) return x;
  let p0 = 1;
  let p1 = x;
  for (let k = 2; k <= l; k += 1) {
    const pk = ((2 * k - 1) * x * p1 - (k - 1) * p0) / k;
    p0 = p1;
    p1 = pk;
  }
  return p1;
}

function hermitePsi(n: number, x: number): number {
  let h0 = 1;
  let h1 = 2 * x;
  let hn = n === 0 ? h0 : h1;
  for (let k = 2; k <= n; k += 1) {
    hn = 2 * x * h1 - 2 * (k - 1) * h0;
    h0 = h1;
    h1 = hn;
  }
  const norm = 1 / Math.sqrt(Math.pow(2, n) * factorial(n) * Math.sqrt(Math.PI));
  return norm * hn * Math.exp(-0.5 * x * x);
}

function besselJ(n: number, x: number): number {
  if (x === 0) return n === 0 ? 1 : 0;
  let sum = 0;
  const halfX = 0.5 * x;
  const maxK = 22;
  for (let k = 0; k <= maxK; k += 1) {
    const sign = k % 2 === 0 ? 1 : -1;
    const term = sign * Math.pow(halfX, 2 * k + n) / (factorial(k) * factorial(k + n));
    sum += term;
    if (Math.abs(term) < 1e-12) break;
  }
  return sum;
}

// ---------------------------------------------------------------------------
// 1. Ch. 1: Taylor & Maclaurin Series Explorer
// ---------------------------------------------------------------------------
function SeriesVisualizer() {
  const [fnId, setFnId] = useState<'sin' | 'exp' | 'ln1p' | 'geom'>('sin');
  const [order, setOrder] = useState(5);
  const [probeX, setProbeX] = useState(1.4);

  const W = 640;
  const H = 290;
  const pad = { l: 48, r: 20, t: 18, b: 34 };
  const xMin = fnId === 'ln1p' || fnId === 'geom' ? -0.9 : -3.2;
  const xMax = fnId === 'ln1p' || fnId === 'geom' ? 1.35 : 3.2;
  const yMin = fnId === 'exp' ? -0.5 : -2.2;
  const yMax = fnId === 'exp' ? 7.0 : 2.6;

  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);

  const evalExact = (x: number): number => {
    if (fnId === 'sin') return Math.sin(x);
    if (fnId === 'exp') return Math.exp(x);
    if (fnId === 'ln1p') return Math.log(1 + x);
    return 1 / (1 - x);
  };

  const evalSeries = (x: number, nMax: number): number => {
    let s = 0;
    if (fnId === 'sin') {
      for (let k = 0; 2 * k + 1 <= nMax; k += 1) {
        const p = 2 * k + 1;
        s += ((k % 2 === 0 ? 1 : -1) * Math.pow(x, p)) / factorial(p);
      }
    } else if (fnId === 'exp') {
      for (let k = 0; k <= nMax; k += 1) {
        s += Math.pow(x, k) / factorial(k);
      }
    } else if (fnId === 'ln1p') {
      for (let k = 1; k <= Math.max(1, nMax); k += 1) {
        s += ((k % 2 === 1 ? 1 : -1) * Math.pow(x, k)) / k;
      }
    } else {
      for (let k = 0; k <= nMax; k += 1) {
        s += Math.pow(x, k);
      }
    }
    return s;
  };

  const clampedProbe = clamp(probeX, xMin + 0.05, xMax - 0.05);
  const exactVal = evalExact(clampedProbe);
  const approxVal = evalSeries(clampedProbe, order);
  const absErr = Math.abs(exactVal - approxVal);

  const { exactPath, approxPath } = useMemo(() => {
    const exPts: Array<[number, number]> = [];
    const apPts: Array<[number, number]> = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + (i / steps) * (xMax - xMin);
      if ((fnId === 'geom' && x >= 0.96) || (fnId === 'ln1p' && x <= -0.96)) continue;
      const exY = evalExact(x);
      const apY = evalSeries(x, order);
      if (Number.isFinite(exY)) exPts.push([toX(x), toY(clamp(exY, yMin - 1, yMax + 1))]);
      if (Number.isFinite(apY)) apPts.push([toX(x), toY(clamp(apY, yMin - 1, yMax + 1))]);
    }
    return { exactPath: buildSvgPath(exPts), approxPath: buildSvgPath(apPts) };
  }, [fnId, order]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-series-fn" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Target Function
          </label>
          <select
            id="boas-series-fn"
            value={fnId}
            onChange={(e) => setFnId(e.target.value as 'sin' | 'exp' | 'ln1p' | 'geom')}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
          >
            <option value="sin">sin(x) (R = ∞)</option>
            <option value="exp">exp(x) (R = ∞)</option>
            <option value="ln1p">ln(1 + x) (|x| &lt; 1)</option>
            <option value="geom">1 / (1 − x) (|x| &lt; 1)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-series-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Max Degree N</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{order}</span>
          </label>
          <input
            id="boas-series-n"
            type="range"
            min={1}
            max={11}
            step={1}
            value={order}
            onChange={(e) => setOrder(Number(e.target.value))}
            className="accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-series-x" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Evaluation Point x₀</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">{clampedProbe.toFixed(2)}</span>
          </label>
          <input
            id="boas-series-x"
            type="range"
            min={xMin + 0.08}
            max={xMax - 0.08}
            step={0.05}
            value={clampedProbe}
            onChange={(e) => setProbeX(Number(e.target.value))}
            className="accent-emerald-600 cursor-pointer"
          />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <defs>
          <clipPath id="series-clip">
            <rect x={pad.l} y={pad.t} width={W - pad.l - pad.r} height={H - pad.t - pad.b} />
          </clipPath>
        </defs>
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={toX(0)} y1={pad.t} x2={toX(0)} y2={H - pad.b} stroke="var(--diagram-border)" strokeWidth={1} />
        {(fnId === 'ln1p' || fnId === 'geom') && (
          <line x1={toX(1)} y1={pad.t} x2={toX(1)} y2={H - pad.b} stroke="var(--diagram-amber)" strokeDasharray="4 4" strokeWidth={1.2} />
        )}
        <g clipPath="url(#series-clip)">
          <path d={exactPath} fill="none" stroke="var(--diagram-ink)" strokeWidth={2.2} strokeDasharray="5 4" />
          <path d={approxPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
        </g>
        <circle cx={toX(clampedProbe)} cy={toY(clamp(exactVal, yMin, yMax))} r={4.5} fill="var(--diagram-ink)" />
        <circle cx={toX(clampedProbe)} cy={toY(clamp(approxVal, yMin, yMax))} r={4.5} fill="var(--diagram-blue)" />
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          Dashed: exact f(x) · Solid blue: partial sum S_N(x)
        </text>
        <text x={W - pad.r - 4} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          x₀ = {clampedProbe.toFixed(2)} | f = {exactVal.toFixed(4)} | S_N = {approxVal.toFixed(4)} | |R_N| = {absErr.toExponential(2)}
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Ch. 2: Complex Plane & n-th Roots of Unity
// ---------------------------------------------------------------------------
function ComplexVisualizer() {
  const [nRoots, setNRoots] = useState(6);
  const [radius, setRadius] = useState(1.0);
  const [thetaDeg, setThetaDeg] = useState(0);

  const W = 640;
  const H = 290;
  const cx = W * 0.44;
  const cy = H * 0.5;
  const scale = 88;

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const rootR = Math.pow(radius, 1 / nRoots);

  const roots = useMemo(() => {
    return Array.from({ length: nRoots }, (_, k) => {
      const ang = (thetaRad + 2 * Math.PI * k) / nRoots;
      return {
        k,
        ang,
        re: rootR * Math.cos(ang),
        im: rootR * Math.sin(ang),
      };
    });
  }, [nRoots, rootR, thetaRad]);

  const polyPoints = roots.map((rt) => `${(cx + rt.re * scale).toFixed(1)},${(cy - rt.im * scale).toFixed(1)}`).join(' ');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-roots-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Root Index n</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{nRoots}</span>
          </label>
          <input
            id="boas-roots-n"
            type="range"
            min={2}
            max={8}
            step={1}
            value={nRoots}
            onChange={(e) => setNRoots(Number(e.target.value))}
            className="accent-blue-600 cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-roots-r" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Modulus |z|</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">{radius.toFixed(2)}</span>
          </label>
          <input
            id="boas-roots-r"
            type="range"
            min={0.3}
            max={1.6}
            step={0.05}
            value={radius}
            onChange={(e) => setRadius(Number(e.target.value))}
            className="accent-emerald-600 cursor-pointer"
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-roots-theta" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Phase arg(z)</span>
            <span className="tabular-nums text-amber-700 dark:text-amber-400">{thetaDeg}°</span>
          </label>
          <input
            id="boas-roots-theta"
            type="range"
            min={0}
            max={355}
            step={5}
            value={thetaDeg}
            onChange={(e) => setThetaDeg(Number(e.target.value))}
            className="accent-amber-600 cursor-pointer"
          />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={40} y1={cy} x2={W - 40} y2={cy} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={cx} y1={18} x2={cx} y2={H - 18} stroke="var(--diagram-border)" strokeWidth={1} />
        <circle cx={cx} cy={cy} r={scale} fill="none" stroke="var(--diagram-grid)" strokeDasharray="4 4" strokeWidth={1.2} />
        <circle cx={cx} cy={cy} r={rootR * scale} fill="none" stroke="var(--diagram-blue)" strokeOpacity={0.35} strokeWidth={1.4} />
        <polygon points={polyPoints} fill="var(--diagram-blue)" fillOpacity={0.08} stroke="var(--diagram-blue)" strokeWidth={1.8} />
        {roots.map((rt) => {
          const px = cx + rt.re * scale;
          const py = cy - rt.im * scale;
          return (
            <g key={rt.k}>
              <line x1={cx} y1={cy} x2={px} y2={py} stroke="var(--diagram-blue)" strokeOpacity={0.4} strokeWidth={1.2} />
              <circle cx={px} cy={py} r={4.5} fill={rt.k === 0 ? 'var(--diagram-rose)' : 'var(--diagram-blue)'} />
            </g>
          );
        })}
        <text x={W - 36} y={cy - 8} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>Re(z)</text>
        <text x={cx + 8} y={28} fill="var(--diagram-muted)" fontSize={11}>Im(z)</text>
        <text x={18} y={28} fill="var(--diagram-ink-soft)" fontSize={11}>
          Principal root z₀ = {roots[0].re.toFixed(3)} {roots[0].im >= 0 ? '+' : '−'} {Math.abs(roots[0].im).toFixed(3)}i
        </text>
        <text x={18} y={H - 14} fill="var(--diagram-muted)" fontSize={11}>
          |z_k| = r^(1/{nRoots}) = {rootR.toFixed(3)} · Symmetry angle Δθ = {(360 / nRoots).toFixed(1)}°
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. Ch. 3: Symmetric 2x2 Matrix & Eigen-Decomposition
// ---------------------------------------------------------------------------
function MatrixVisualizer() {
  const [a, setA] = useState(1.2);
  const [b, setB] = useState(0.75);
  const [d, setD] = useState(0.8);

  const trace = a + d;
  const det = a * d - b * b;
  const disc = Math.sqrt((a - d) * (a - d) + 4 * b * b);
  const lam1 = 0.5 * (trace + disc);
  const lam2 = 0.5 * (trace - disc);

  const angle = Math.abs(b) < 1e-6 && a >= d ? 0 : Math.abs(b) < 1e-6 ? Math.PI / 2 : Math.atan2(lam1 - a, b);
  const v1 = [Math.cos(angle), Math.sin(angle)];
  const v2 = [-Math.sin(angle), Math.cos(angle)];

  const W = 640;
  const H = 290;
  const cx = W * 0.5;
  const cy = H * 0.52;
  const scale = 68;

  const ellipsePath = useMemo(() => {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 90; i += 1) {
      const t = (i / 90) * Math.PI * 2;
      const ux = Math.cos(t);
      const uy = Math.sin(t);
      const tx = a * ux + b * uy;
      const ty = b * ux + d * uy;
      pts.push([cx + clamp(tx, -3.5, 3.5) * scale, cy - clamp(ty, -2.0, 2.0) * scale]);
    }
    return buildSvgPath(pts);
  }, [a, b, d]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-mat-a" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Diagonal A₁₁</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{a.toFixed(2)}</span>
          </label>
          <input id="boas-mat-a" type="range" min={-1.5} max={2.0} step={0.05} value={a} onChange={(e) => setA(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-mat-b" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Coupling A₁₂ = A₂₁</span>
            <span className="tabular-nums text-rose-700 dark:text-rose-400">{b.toFixed(2)}</span>
          </label>
          <input id="boas-mat-b" type="range" min={-1.4} max={1.4} step={0.05} value={b} onChange={(e) => setB(Number(e.target.value))} className="accent-rose-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-mat-d" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Diagonal A₂₂</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">{d.toFixed(2)}</span>
          </label>
          <input id="boas-mat-d" type="range" min={-1.5} max={2.0} step={0.05} value={d} onChange={(e) => setD(Number(e.target.value))} className="accent-emerald-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={40} y1={cy} x2={W - 40} y2={cy} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={cx} y1={16} x2={cx} y2={H - 16} stroke="var(--diagram-border)" strokeWidth={1} />
        <circle cx={cx} cy={cy} r={scale} fill="none" stroke="var(--diagram-grid)" strokeDasharray="4 4" strokeWidth={1.3} />
        <path d={ellipsePath} fill="var(--diagram-blue)" fillOpacity={0.08} stroke="var(--diagram-blue)" strokeWidth={2} />
        <line x1={cx} y1={cy} x2={cx + v1[0] * scale * lam1} y2={cy - v1[1] * scale * lam1} stroke="var(--diagram-rose)" strokeWidth={2.5} />
        <circle cx={cx + v1[0] * scale * lam1} cy={cy - v1[1] * scale * lam1} r={4} fill="var(--diagram-rose)" />
        <line x1={cx} y1={cy} x2={cx + v2[0] * scale * lam2} y2={cy - v2[1] * scale * lam2} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
        <circle cx={cx + v2[0] * scale * lam2} cy={cy - v2[1] * scale * lam2} r={4} fill="var(--diagram-emerald)" />
        <text x={18} y={26} fill="var(--diagram-ink-soft)" fontSize={11}>
          Dashed: unit circle | Blue: image A(S¹) | Principal eigenvalues: λ₁ = {lam1.toFixed(3)}, λ₂ = {lam2.toFixed(3)}
        </text>
        <text x={18} y={H - 12} fill="var(--diagram-muted)" fontSize={11}>
          Tr(A) = {trace.toFixed(2)} = λ₁ + λ₂ | det(A) = {det.toFixed(3)} = λ₁λ₂ | v₁·v₂ = 0
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Ch. 7: Fourier Series Partial Sum & Gibbs Phenomenon
// ---------------------------------------------------------------------------
function FourierVisualizer() {
  const [wave, setWave] = useState<'square' | 'sawtooth' | 'triangle'>('square');
  const [harmonics, setHarmonics] = useState(7);

  const W = 640;
  const H = 290;
  const pad = { l: 44, r: 20, t: 20, b: 34 };
  const xMin = -Math.PI;
  const xMax = Math.PI;
  const yMin = -1.45;
  const yMax = 1.45;

  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);

  const evalExact = (x: number): number => {
    if (wave === 'square') return x >= 0 ? 1 : -1;
    if (wave === 'sawtooth') return x / Math.PI;
    return 1 - (2 * Math.abs(x)) / Math.PI;
  };

  const evalFourier = (x: number, N: number): number => {
    let s = 0;
    if (wave === 'square') {
      for (let k = 0; k < N; k += 1) {
        const m = 2 * k + 1;
        s += (4 / (Math.PI * m)) * Math.sin(m * x);
      }
    } else if (wave === 'sawtooth') {
      for (let n = 1; n <= N; n += 1) {
        s += ((n % 2 === 1 ? 1 : -1) * (2 / (Math.PI * n))) * Math.sin(n * x);
      }
    } else {
      for (let k = 0; k < N; k += 1) {
        const m = 2 * k + 1;
        s += (8 / (Math.PI * Math.PI * m * m)) * Math.cos(m * x);
      }
    }
    return s;
  };

  const { exactPath, fourierPath, maxOvershoot } = useMemo(() => {
    const ex: Array<[number, number]> = [];
    const fo: Array<[number, number]> = [];
    let peak = 0;
    const steps = 220;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const fy = evalFourier(x, harmonics);
      peak = Math.max(peak, Math.abs(fy));
      ex.push([toX(x), toY(evalExact(x))]);
      fo.push([toX(x), toY(clamp(fy, yMin, yMax))]);
    }
    return { exactPath: buildSvgPath(ex), fourierPath: buildSvgPath(fo), maxOvershoot: peak };
  }, [wave, harmonics]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-fourier-wave" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Periodic Waveform on (−π, π)
          </label>
          <select
            id="boas-fourier-wave"
            value={wave}
            onChange={(e) => setWave(e.target.value as 'square' | 'sawtooth' | 'triangle')}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
          >
            <option value="square">Square Wave (Odd, Jump Discontinuity)</option>
            <option value="sawtooth">Sawtooth Wave f(x) = x / π</option>
            <option value="triangle">Triangle Wave (Even, Continuous)</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-fourier-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Harmonic Terms N</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{harmonics}</span>
          </label>
          <input
            id="boas-fourier-n"
            type="range"
            min={1}
            max={25}
            step={1}
            value={harmonics}
            onChange={(e) => setHarmonics(Number(e.target.value))}
            className="accent-blue-600 cursor-pointer"
          />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={toX(0)} y1={pad.t} x2={toX(0)} y2={H - pad.b} stroke="var(--diagram-border)" strokeWidth={1} />
        <path d={exactPath} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.6} strokeDasharray="4 4" />
        <path d={fourierPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.2} />
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          Dashed: target f(x) · Blue: N = {harmonics} partial sum
        </text>
        <text x={W - pad.r} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          Peak |S_N| = {maxOvershoot.toFixed(3)} {wave === 'square' ? '(Gibbs limit ≈ 1.179)' : ''}
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. Ch. 8: 2nd-Order Linear ODE Damped Oscillator
// ---------------------------------------------------------------------------
function OdeVisualizer() {
  const [gamma, setGamma] = useState(0.45);
  const [omega0, setOmega0] = useState(2.4);

  const regime =
    Math.abs(gamma - omega0) < 0.06
      ? 'Critically Damped'
      : gamma < omega0
      ? 'Underdamped (Oscillatory)'
      : 'Overdamped (Exponential)';

  const W = 640;
  const H = 290;
  const pad = { l: 46, r: 20, t: 22, b: 34 };
  const tMax = 6.0;
  const toX = (t: number) => pad.l + (t / tMax) * (W - pad.l - pad.r);
  const toY = (x: number) => H - pad.b - ((x + 1.15) / 2.3) * (H - pad.t - pad.b);

  const { curvePath, envUpperPath } = useMemo(() => {
    const pts: Array<[number, number]> = [];
    const env: Array<[number, number]> = [];
    const steps = 180;
    for (let i = 0; i <= steps; i += 1) {
      const t = (i / steps) * tMax;
      let val = 0;
      if (Math.abs(gamma - omega0) < 1e-3) {
        val = (1 + gamma * t) * Math.exp(-gamma * t);
      } else if (gamma < omega0) {
        const wd = Math.sqrt(omega0 * omega0 - gamma * gamma);
        val = Math.exp(-gamma * t) * (Math.cos(wd * t) + (gamma / wd) * Math.sin(wd * t));
      } else {
        const s = Math.sqrt(gamma * gamma - omega0 * omega0);
        const r1 = -gamma + s;
        const r2 = -gamma - s;
        val = (r1 * Math.exp(r2 * t) - r2 * Math.exp(r1 * t)) / (r1 - r2);
      }
      pts.push([toX(t), toY(clamp(val, -1.1, 1.1))]);
      env.push([toX(t), toY(clamp(Math.exp(-gamma * t), -1.1, 1.1))]);
    }
    return { curvePath: buildSvgPath(pts), envUpperPath: buildSvgPath(env) };
  }, [gamma, omega0]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-ode-gamma" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Damping γ</span>
            <span className="tabular-nums text-rose-700 dark:text-rose-400">{gamma.toFixed(2)} s⁻¹</span>
          </label>
          <input id="boas-ode-gamma" type="range" min={0} max={3.5} step={0.05} value={gamma} onChange={(e) => setGamma(Number(e.target.value))} className="accent-rose-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-ode-w0" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Natural Frequency ω₀</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{omega0.toFixed(2)} rad/s</span>
          </label>
          <input id="boas-ode-w0" type="range" min={0.6} max={4.0} step={0.05} value={omega0} onChange={(e) => setOmega0(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={pad.l} y1={pad.t} x2={pad.l} y2={H - pad.b} stroke="var(--diagram-border)" strokeWidth={1} />
        {gamma < omega0 && (
          <path d={envUpperPath} fill="none" stroke="var(--diagram-amber)" strokeDasharray="4 4" strokeWidth={1.4} />
        )}
        <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          x(0) = 1, x'(0) = 0 · Regime: {regime}
        </text>
        <text x={W - pad.r} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          t ∈ [0, 6 s] · Envelope e^(−γt)
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 6. Ch. 12: Legendre, Hermite & Bessel Orthogonal Functions
// ---------------------------------------------------------------------------
function SpecialFnVisualizer() {
  const [family, setFamily] = useState<'legendre' | 'hermite' | 'bessel'>('legendre');
  const [order, setOrder] = useState(3);

  const W = 640;
  const H = 290;
  const pad = { l: 46, r: 20, t: 20, b: 34 };
  const xMin = family === 'bessel' ? 0 : family === 'legendre' ? -1 : -3.4;
  const xMax = family === 'bessel' ? 14 : family === 'legendre' ? 1 : 3.4;
  const yMin = -1.15;
  const yMax = 1.15;

  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - ((y - yMin) / (yMax - yMin)) * (H - pad.t - pad.b);

  const path = useMemo(() => {
    const pts: Array<[number, number]> = [];
    const steps = 180;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + (i / steps) * (xMax - xMin);
      const y =
        family === 'legendre'
          ? legendreP(order, x)
          : family === 'hermite'
          ? hermitePsi(order, x)
          : besselJ(order, x);
      pts.push([toX(x), toY(clamp(y, yMin, yMax))]);
    }
    return buildSvgPath(pts);
  }, [family, order]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-sf-fam" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            Special Function Family
          </label>
          <select
            id="boas-sf-fam"
            value={family}
            onChange={(e) => setFamily(e.target.value as 'legendre' | 'hermite' | 'bessel')}
            className="h-9 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
          >
            <option value="legendre">Legendre Polynomial P_ℓ(x) on [−1, 1]</option>
            <option value="hermite">Hermite Oscillator ψ_n(x) on ℝ</option>
            <option value="bessel">Bessel Function J_p(x) on [0, 14]</option>
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="boas-sf-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Order / Quantum Index</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{order}</span>
          </label>
          <input id="boas-sf-n" type="range" min={0} max={5} step={1} value={order} onChange={(e) => setOrder(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={toX(0)} y1={pad.t} x2={toX(0)} y2={H - pad.b} stroke="var(--diagram-border)" strokeWidth={1} />
        <path d={path} fill="none" stroke="var(--diagram-violet)" strokeWidth={2.5} />
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          {family === 'legendre'
            ? `P_${order}(x) · ${order} zeros in (-1, 1)`
            : family === 'hermite'
            ? `ψ_${order}(x) = N_${order} H_${order}(x) e^(−x²/2) · ${order} nodes`
            : `J_${order}(x) · Cylindrical radial eigenmode`}
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 7. Ch. 15: Binomial, Poisson & Normal Distribution Comparator
// ---------------------------------------------------------------------------
function ProbabilityVisualizer() {
  const [nTrials, setNTrials] = useState(24);
  const [pSuccess, setPSuccess] = useState(0.25);

  const lambda = nTrials * pSuccess;
  const sigma = Math.sqrt(Math.max(1e-6, nTrials * pSuccess * (1 - pSuccess)));

  const W = 640;
  const H = 290;
  const pad = { l: 46, r: 20, t: 22, b: 34 };
  const kMax = Math.max(12, Math.min(nTrials, Math.ceil(lambda + 4 * sigma)));

  const binomBars = useMemo(() => {
    const bars: Array<{ k: number; pBin: number; pPois: number }> = [];
    for (let k = 0; k <= kMax; k += 1) {
      let comb = 1;
      for (let j = 1; j <= k; j += 1) {
        comb = (comb * (nTrials - j + 1)) / j;
      }
      const pBin = comb * Math.pow(pSuccess, k) * Math.pow(1 - pSuccess, nTrials - k);
      const pPois = (Math.pow(lambda, k) * Math.exp(-lambda)) / factorial(k);
      bars.push({ k, pBin, pPois });
    }
    return bars;
  }, [nTrials, pSuccess, kMax, lambda]);

  const maxP = Math.max(0.18, ...binomBars.map((b) => Math.max(b.pBin, b.pPois))) * 1.15;
  const toX = (k: number) => pad.l + (k / Math.max(1, kMax)) * (W - pad.l - pad.r);
  const toY = (p: number) => H - pad.b - (p / maxP) * (H - pad.t - pad.b);

  const normalPath = useMemo(() => {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 140; i += 1) {
      const x = (i / 140) * kMax;
      const g = (1 / (sigma * Math.sqrt(2 * Math.PI))) * Math.exp(-0.5 * Math.pow((x - lambda) / sigma, 2));
      pts.push([toX(x), toY(g)]);
    }
    return buildSvgPath(pts);
  }, [kMax, lambda, sigma, maxP]);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-prob-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Trials n</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{nTrials}</span>
          </label>
          <input id="boas-prob-n" type="range" min={8} max={45} step={1} value={nTrials} onChange={(e) => setNTrials(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-prob-p" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Event Probability p</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">{pSuccess.toFixed(2)}</span>
          </label>
          <input id="boas-prob-p" type="range" min={0.05} max={0.6} step={0.02} value={pSuccess} onChange={(e) => setPSuccess(Number(e.target.value))} className="accent-emerald-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        {binomBars.map((b) => {
          const bw = Math.max(4, ((W - pad.l - pad.r) / (kMax + 1)) * 0.6);
          const x = toX(b.k) - bw / 2;
          const y = toY(b.pBin);
          return (
            <g key={b.k}>
              <rect x={x} y={y} width={bw} height={Math.max(0, toY(0) - y)} fill="var(--diagram-blue)" fillOpacity={0.35} stroke="var(--diagram-blue)" strokeWidth={1} />
              <circle cx={toX(b.k)} cy={toY(b.pPois)} r={3} fill="var(--diagram-amber)" />
            </g>
          );
        })}
        <path d={normalPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2} />
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          Bars: Binomial B(n, p) · Dots: Poisson(λ={lambda.toFixed(1)}) · Red curve: Gaussian N(μ, σ²)
        </text>
        <text x={W - pad.r} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          μ = {lambda.toFixed(2)} · σ = {sigma.toFixed(2)}
        </text>
      </svg>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 8. Additional Dedicated Interactive Explorers for Chapters 4, 5, 6, 9, 10, 11, 13, 14
// ---------------------------------------------------------------------------
function PdeMembraneVisualizer() {
  const [nx, setNx] = useState(2);
  const [ny, setNy] = useState(3);
  const cols = 32;
  const rows = 20;
  const W = 640;
  const H = 290;
  const pad = 28;
  const cw = (W - pad * 2) / cols;
  const ch = (H - pad * 2 - 20) / rows;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-pde-nx" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Mode Number n_x</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{nx}</span>
          </label>
          <input id="boas-pde-nx" type="range" min={1} max={5} step={1} value={nx} onChange={(e) => setNx(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-pde-ny" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Mode Number n_y</span>
            <span className="tabular-nums text-rose-700 dark:text-rose-400">{ny}</span>
          </label>
          <input id="boas-pde-ny" type="range" min={1} max={5} step={1} value={ny} onChange={(e) => setNy(Number(e.target.value))} className="accent-rose-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        {Array.from({ length: rows }, (_, r) =>
          Array.from({ length: cols }, (_, c) => {
            const x = (c + 0.5) / cols;
            const y = (r + 0.5) / rows;
            const val = Math.sin(nx * Math.PI * x) * Math.sin(ny * Math.PI * y);
            const alpha = Math.abs(val) * 0.85;
            const fill = val >= 0 ? `rgba(37, 99, 235, ${alpha.toFixed(2)})` : `rgba(225, 29, 72, ${alpha.toFixed(2)})`;
            return <rect key={`${r}-${c}`} x={pad + c * cw} y={pad + r * ch} width={cw + 0.4} height={ch + 0.4} fill={fill} />;
          })
        )}
        <rect x={pad} y={pad} width={W - pad * 2} height={H - pad * 2 - 20} fill="none" stroke="var(--diagram-ink-soft)" strokeWidth={1.5} />
        <text x={pad} y={H - 12} fill="var(--diagram-muted)" fontSize={11}>
          Eigenmode ψ({nx},{ny}) ∝ sin({nx}πx/L) sin({ny}πy/L) · Blue (+), Rose (−) · k² = (π/L)²({nx * nx + ny * ny})
        </text>
      </svg>
    </div>
  );
}

function GammaStirlingVisualizer() {
  const [nVal, setNVal] = useState(8);
  const W = 640;
  const H = 290;
  const pad = { l: 48, r: 20, t: 22, b: 34 };
  const xMin = 0.4;
  const xMax = 5.2;
  const yMax = 26;
  const toX = (x: number) => pad.l + ((x - xMin) / (xMax - xMin)) * (W - pad.l - pad.r);
  const toY = (y: number) => H - pad.b - (y / yMax) * (H - pad.t - pad.b);

  const gammaPath = useMemo(() => {
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 140; i += 1) {
      const x = xMin + (i / 140) * (xMax - xMin);
      pts.push([toX(x), toY(clamp(gammaLanczos(x), 0, yMax))]);
    }
    return buildSvgPath(pts);
  }, []);

  let exactLn = 0;
  for (let i = 2; i <= nVal; i += 1) exactLn += Math.log(i);
  const stirlingFull = nVal * Math.log(nVal) - nVal + 0.5 * Math.log(2 * Math.PI * nVal);
  const stirlingSimple = nVal * Math.log(nVal) - nVal;
  const relErr = ((stirlingFull - exactLn) / Math.max(1e-9, exactLn)) * 100;

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="boas-gamma-n" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
          <span>Stirling Comparison Index N</span>
          <span className="tabular-nums text-blue-700 dark:text-blue-400">N = {nVal}</span>
        </label>
        <input id="boas-gamma-n" type="range" min={2} max={30} step={1} value={nVal} onChange={(e) => setNVal(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={pad.l} y1={toY(0)} x2={W - pad.r} y2={toY(0)} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={toX(1)} y1={pad.t} x2={toX(1)} y2={H - pad.b} stroke="var(--diagram-grid)" strokeDasharray="3 3" />
        <path d={gammaPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
        {[1, 2, 3, 4, 5].map((k) => {
          const val = factorial(k - 1);
          return <circle key={k} cx={toX(k)} cy={toY(val)} r={4.5} fill="var(--diagram-rose)" />;
        })}
        <text x={pad.l + 8} y={pad.t + 14} fill="var(--diagram-ink-soft)" fontSize={11}>
          Blue curve: Γ(x) · Dots: integer factorials Γ(n) = (n−1)!
        </text>
        <text x={W - pad.r} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          ln({nVal}!) = {exactLn.toFixed(4)} | Stirling = {stirlingFull.toFixed(4)} (err {relErr.toFixed(3)}%) | N ln N − N = {stirlingSimple.toFixed(2)}
        </text>
      </svg>
    </div>
  );
}

function ResidueContourVisualizer() {
  const [aPole, setAPole] = useState(1.2);
  const [radiusR, setRadiusR] = useState(2.6);

  const W = 640;
  const H = 290;
  const cx = W * 0.5;
  const cy = H * 0.72;
  const scale = 58;
  const integralVal = Math.PI / aPole;
  const enclosed = radiusR > aPole;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-res-a" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Pole Parameter a (poles at ±ia)</span>
            <span className="tabular-nums text-rose-700 dark:text-rose-400">a = {aPole.toFixed(2)}</span>
          </label>
          <input id="boas-res-a" type="range" min={0.4} max={2.4} step={0.05} value={aPole} onChange={(e) => setAPole(Number(e.target.value))} className="accent-rose-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-res-r" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Semicircle Radius R</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">R = {radiusR.toFixed(2)}</span>
          </label>
          <input id="boas-res-r" type="range" min={0.8} max={3.0} step={0.05} value={radiusR} onChange={(e) => setRadiusR(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={40} y1={cy} x2={W - 40} y2={cy} stroke="var(--diagram-border)" strokeWidth={1} />
        <line x1={cx} y1={18} x2={cx} y2={H - 12} stroke="var(--diagram-border)" strokeWidth={1} />
        <path
          d={`M ${cx - radiusR * scale} ${cy} A ${radiusR * scale} ${radiusR * scale} 0 0 1 ${cx + radiusR * scale} ${cy} Z`}
          fill="var(--diagram-blue)"
          fillOpacity={0.08}
          stroke="var(--diagram-blue)"
          strokeWidth={2.2}
        />
        <text x={cx + 8} y={cy - aPole * scale + 4} fill="var(--diagram-rose)" fontSize={11}>
          +ia {enclosed ? '(enclosed)' : '(outside)'}
        </text>
        <circle cx={cx} cy={cy - aPole * scale} r={5} fill="var(--diagram-rose)" />
        <text x={18} y={26} fill="var(--diagram-ink-soft)" fontSize={11}>
          Upper-half contour for 1/(z² + a²) · Res(+ia) = 1/(2ia) = {(1 / (2 * aPole)).toFixed(3)} / i
        </text>
        <text x={W - 18} y={H - 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
          ∮ f(z)dz = {enclosed ? `π/a = ${integralVal.toFixed(4)}` : '0 (pole outside C_R)'}
        </text>
      </svg>
    </div>
  );
}

function GeneralMathExplorer({ kind }: { kind: BoasVisualKind }) {
  const [paramA, setParamA] = useState(1.0);
  const [paramB, setParamB] = useState(1.2);

  const W = 640;
  const H = 260;

  if (kind === 'thermo-diff') {
    const tKel = Math.round(250 + paramA * 120);
    const vLit = 0.8 + paramB * 1.4;
    const pressure = (8.314 * tKel) / (vLit * 1000);
    const dPdT = 8.314 / (vLit * 1000);
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1">
            <label htmlFor="boas-th-t" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Temperature T</span>
              <span className="tabular-nums text-rose-700 dark:text-rose-400">{tKel} K</span>
            </label>
            <input id="boas-th-t" type="range" min={0} max={2} step={0.05} value={paramA} onChange={(e) => setParamA(Number(e.target.value))} className="accent-rose-600 cursor-pointer" />
          </div>
          <div className="flex flex-col gap-1">
            <label htmlFor="boas-th-v" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
              <span>Molar Volume V_m</span>
              <span className="tabular-nums text-blue-700 dark:text-blue-400">{vLit.toFixed(2)} L/mol</span>
            </label>
            <input id="boas-th-v" type="range" min={0.2} max={2.5} step={0.05} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-950 sm:grid-cols-3">
          <div>
            <p className="text-slate-500 dark:text-slate-400">Pressure (1 mol ideal gas)</p>
            <p className="mt-1 text-base font-semibold tabular-nums text-slate-900 dark:text-slate-100">{(pressure * 101.325).toFixed(1)} kPa</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">
              Maxwell Identity <KatexInline tex="(\partial S/\partial V)_T = (\partial P/\partial T)_V" />
            </p>
            <p className="mt-1 text-base font-semibold tabular-nums text-blue-700 dark:text-blue-400">{(dPdT * 1e6).toFixed(2)} Pa·K⁻¹</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400">Cyclic Triple Product</p>
            <p className="mt-1 text-base font-semibold tabular-nums text-emerald-700 dark:text-emerald-400">−1.000 (Exact)</p>
          </div>
        </div>
      </div>
    );
  }

  if (kind === 'variational') {
    const alpha = clamp(paramA, 0.25, 2.5);
    const trialE = 0.5 * alpha + 1 / (8 * alpha);
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= 100; i += 1) {
      const a = 0.2 + (i / 100) * 2.3;
      const e = 0.5 * a + 1 / (8 * a);
      const px = 48 + ((a - 0.2) / 2.3) * (W - 72);
      const py = H - 34 - ((clamp(e, 0.4, 1.45) - 0.4) / 1.05) * (H - 58);
      pts.push([px, py]);
    }
    const curX = 48 + ((alpha - 0.2) / 2.3) * (W - 72);
    const curY = H - 34 - ((clamp(trialE, 0.4, 1.45) - 0.4) / 1.05) * (H - 58);
    return (
      <div className="space-y-4">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-var-alpha" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Variational Trial Exponent α (ψ_α = e^(−αx²))</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">α = {alpha.toFixed(2)} (Optimal = 0.50)</span>
          </label>
          <input id="boas-var-alpha" type="range" min={0.25} max={2.5} step={0.05} value={alpha} onChange={(e) => setParamA(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
          <line x1={48} y1={H - 34 - ((0.5 - 0.4) / 1.05) * (H - 58)} x2={W - 24} y2={H - 34 - ((0.5 - 0.4) / 1.05) * (H - 58)} stroke="var(--diagram-emerald)" strokeDasharray="4 4" strokeWidth={1.5} />
          <path d={buildSvgPath(pts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
          <circle cx={curX} cy={curY} r={5} fill="var(--diagram-rose)" />
          <text x={54} y={24} fill="var(--diagram-ink-soft)" fontSize={11}>
            Variational bound E(α) = α/2 + 1/(8α) ≥ E₀ = 0.500 ħω · Current E(α) = {trialE.toFixed(4)} ħω
          </text>
        </svg>
      </div>
    );
  }

  // Interactive visual summary for multiple-int, vector, tensor
  const rVal = clamp(paramA, 0.35, 1.8);
  const thetaVal = clamp(paramB * 1.4, 0.2, 2.8);
  const wedgeArea = rVal * 0.25 * 0.35;
  const fluxCircle = Math.PI * rVal * rVal * 2;
  const angleDeg = Math.round((paramB * 90) % 180);
  const iPrime12 = -0.8 * Math.sin(2 * (angleDeg * Math.PI) / 180);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-gen-a" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{kind === 'tensor' ? 'Mass Scale m' : 'Radial Coordinate r'}</span>
            <span className="tabular-nums text-blue-700 dark:text-blue-400">{rVal.toFixed(2)}</span>
          </label>
          <input id="boas-gen-a" type="range" min={0.35} max={1.8} step={0.05} value={rVal} onChange={(e) => setParamA(Number(e.target.value))} className="accent-blue-600 cursor-pointer" />
        </div>
        <div className="flex flex-col gap-1">
          <label htmlFor="boas-gen-b" className="flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>{kind === 'tensor' ? 'Frame Angle θ' : 'Polar / Loop Parameter'}</span>
            <span className="tabular-nums text-emerald-700 dark:text-emerald-400">
              {kind === 'tensor' ? `${angleDeg}°` : `${thetaVal.toFixed(2)} rad`}
            </span>
          </label>
          <input id="boas-gen-b" type="range" min={0.15} max={2.0} step={0.05} value={paramB} onChange={(e) => setParamB(Number(e.target.value))} className="accent-emerald-600 cursor-pointer" />
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
        <line x1={60} y1={H * 0.55} x2={W - 60} y2={H * 0.55} stroke="var(--diagram-border)" />
        <line x1={W * 0.5} y1={20} x2={W * 0.5} y2={H - 20} stroke="var(--diagram-border)" />
        <circle cx={W * 0.5} cy={H * 0.55} r={rVal * 48} fill="var(--diagram-blue)" fillOpacity={0.08} stroke="var(--diagram-blue)" strokeWidth={1.8} />
        <line
          x1={W * 0.5}
          y1={H * 0.55}
          x2={W * 0.5 + rVal * 48 * Math.cos(thetaVal)}
          y2={H * 0.55 - rVal * 48 * Math.sin(thetaVal)}
          stroke="var(--diagram-rose)"
          strokeWidth={2.4}
        />
        <text x={20} y={26} fill="var(--diagram-ink-soft)" fontSize={11}>
          {kind === 'multiple-int'
            ? `Polar Jacobian J = r = ${rVal.toFixed(2)} · Differential patch dA = r dr dθ ≈ ${wedgeArea.toFixed(3)}`
            : kind === 'vector'
            ? `2D Radial Divergence (∇·F = 2): Outward flux ∮ F·n ds = 2πr² = ${fluxCircle.toFixed(3)}`
            : `Rotated Inertia Off-Diagonal I'₁₂(θ) = ${iPrime12.toFixed(3)} (vanishes at principal axes θ = 0°, 90°)`}
        </text>
      </svg>
    </div>
  );
}

export function MathFoundationVisuals({ kind }: MathFoundationVisualsProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-900/70 sm:p-5">
      {kind === 'series' ? (
        <SeriesVisualizer />
      ) : kind === 'complex' ? (
        <ComplexVisualizer />
      ) : kind === 'matrix' ? (
        <MatrixVisualizer />
      ) : kind === 'fourier' ? (
        <FourierVisualizer />
      ) : kind === 'ode' ? (
        <OdeVisualizer />
      ) : kind === 'special-fn' ? (
        <SpecialFnVisualizer />
      ) : kind === 'pde' ? (
        <PdeMembraneVisualizer />
      ) : kind === 'gamma' ? (
        <GammaStirlingVisualizer />
      ) : kind === 'residue' ? (
        <ResidueContourVisualizer />
      ) : kind === 'probability' ? (
        <ProbabilityVisualizer />
      ) : (
        <GeneralMathExplorer kind={kind} />
      )}
    </div>
  );
}
