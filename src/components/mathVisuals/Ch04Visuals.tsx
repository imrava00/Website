import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';

type CalcDiffPresetId = 'cubic' | 'gaussian' | 'lj';

interface CalcDiffPreset {
  id: CalcDiffPresetId;
  labelTex: string;
  formulaTex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  defaultX0: number;
  xLabel: string;
  f: (x: number) => number;
  df: (x: number) => number;
  d2f: (x: number) => number;
}

const CALC_DIFF_PRESETS: Record<CalcDiffPresetId, CalcDiffPreset> = {
  cubic: {
    id: 'cubic',
    labelTex: String.raw`x^3 - 3x`,
    formulaTex: String.raw`f(x) = x^3 - 3x, \qquad f'(x) = 3x^2 - 3`,
    xMin: -2.2,
    xMax: 2.2,
    yMin: -3.2,
    yMax: 3.2,
    defaultX0: 0.6,
    xLabel: 'x_0',
    f: (x) => x * x * x - 3 * x,
    df: (x) => 3 * x * x - 3,
    d2f: (x) => 6 * x,
  },
  gaussian: {
    id: 'gaussian',
    labelTex: String.raw`e^{-x^2}`,
    formulaTex: String.raw`f(x) = e^{-x^2}, \qquad f'(x) = -2x\,e^{-x^2}`,
    xMin: -2.2,
    xMax: 2.2,
    yMin: -1.1,
    yMax: 1.35,
    defaultX0: 0.7,
    xLabel: 'x_0',
    f: (x) => Math.exp(-x * x),
    df: (x) => -2 * x * Math.exp(-x * x),
    d2f: (x) => (4 * x * x - 2) * Math.exp(-x * x),
  },
  lj: {
    id: 'lj',
    labelTex: String.raw`V_{\mathrm{LJ}}(r)`,
    formulaTex: String.raw`V(r) = 4(r^{-12} - r^{-6}), \qquad r_{\min} = 2^{1/6} \approx 1.122`,
    xMin: 0.96,
    xMax: 2.4,
    yMin: -1.3,
    yMax: 2.2,
    defaultX0: 1.12,
    xLabel: 'r_0',
    f: (r) => 4 * (Math.pow(r, -12) - Math.pow(r, -6)),
    df: (r) => 4 * (-12 * Math.pow(r, -13) + 6 * Math.pow(r, -7)),
    d2f: (r) => 4 * (156 * Math.pow(r, -14) - 42 * Math.pow(r, -8)),
  },
};

function CalculusTangentVisual() {
  const [presetId, setPresetId] = useState<CalcDiffPresetId>('cubic');
  const [x0, setX0] = useState(0.6);
  const [deltaX, setDeltaX] = useState(0.55);
  const [showDeriv, setShowDeriv] = useState(true);

  const cfg = CALC_DIFF_PRESETS[presetId];
  const clampedX0 = Math.max(cfg.xMin + 0.08, Math.min(cfg.xMax - 0.15, x0));
  const x1 = Math.min(cfg.xMax - 0.04, clampedX0 + deltaX);
  const hActual = Math.max(0.02, x1 - clampedX0);

  const y0 = cfg.f(clampedX0);
  const y1 = cfg.f(x1);
  const tangentSlope = cfg.df(clampedX0);
  const secantSlope = (y1 - y0) / hActual;
  const secondDeriv = cfg.d2f(clampedX0);

  const regimeLabel =
    Math.abs(tangentSlope) < 0.08
      ? secondDeriv > 0.05
        ? 'Local Minimum'
        : secondDeriv < -0.05
        ? 'Local Maximum'
        : 'Stationary Point'
      : secondDeriv > 0.05
      ? 'Concave Up'
      : secondDeriv < -0.05
      ? 'Concave Down'
      : 'Inflection Point';

  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 28, left: 50 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const scaleX = (x: number) => pad.left + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
  const scaleY = (y: number) =>
    pad.top + (1 - (y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * plotH;

  const { fnPath, dfPath } = useMemo(() => {
    const steps = 140;
    const fPts: string[] = [];
    const dPts: string[] = [];
    let fDrawing = false;
    let dDrawing = false;
    for (let i = 0; i <= steps; i += 1) {
      const x = cfg.xMin + ((cfg.xMax - cfg.xMin) * i) / steps;
      const y = cfg.f(x);
      if (Number.isFinite(y) && y >= cfg.yMin - 0.3 && y <= cfg.yMax + 0.3) {
        const cy = Math.max(cfg.yMin, Math.min(cfg.yMax, y));
        fPts.push(`${fDrawing ? 'L' : 'M'} ${scaleX(x).toFixed(1)} ${scaleY(cy).toFixed(1)}`);
        fDrawing = true;
      } else {
        fDrawing = false;
      }

      const dy = cfg.df(x);
      if (Number.isFinite(dy) && dy >= cfg.yMin - 0.3 && dy <= cfg.yMax + 0.3) {
        const cdy = Math.max(cfg.yMin, Math.min(cfg.yMax, dy));
        dPts.push(`${dDrawing ? 'L' : 'M'} ${scaleX(x).toFixed(1)} ${scaleY(cdy).toFixed(1)}`);
        dDrawing = true;
      } else {
        dDrawing = false;
      }
    }
    return { fnPath: fPts.join(' '), dfPath: dPts.join(' ') };
  }, [cfg]);

  const spanHalf = (cfg.xMax - cfg.xMin) * 0.28;
  const tanX1 = Math.max(cfg.xMin, clampedX0 - spanHalf);
  const tanX2 = Math.min(cfg.xMax, clampedX0 + spanHalf);
  const tanY1 = y0 + tangentSlope * (tanX1 - clampedX0);
  const tanY2 = y0 + tangentSlope * (tanX2 - clampedX0);

  const secX1 = Math.max(cfg.xMin, clampedX0 - spanHalf * 0.65);
  const secX2 = Math.min(cfg.xMax, x1 + spanHalf * 0.65);
  const secY1 = y0 + secantSlope * (secX1 - clampedX0);
  const secY2 = y0 + secantSlope * (secX2 - clampedX0);

  const clampPlotY = (v: number) => Math.max(cfg.yMin, Math.min(cfg.yMax, v));

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Secant-to-Tangent Limit &amp; Curvature
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
            {regimeLabel}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={cfg.formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Curve with secant line, tangent line, and optional derivative graph"
              className="h-auto w-full select-none"
            >
              {cfg.yMin <= 0 && cfg.yMax >= 0 && (
                <line
                  x1={pad.left}
                  y1={scaleY(0)}
                  x2={width - pad.right}
                  y2={scaleY(0)}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                />
              )}
              {cfg.xMin <= 0 && cfg.xMax >= 0 && (
                <line
                  x1={scaleX(0)}
                  y1={pad.top}
                  x2={scaleX(0)}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                />
              )}

              {showDeriv && dfPath && (
                <path
                  d={dfPath}
                  fill="none"
                  stroke="var(--diagram-violet)"
                  strokeWidth={1.6}
                  strokeDasharray="4 4"
                />
              )}

              <path d={fnPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              {/* Secant line */}
              <line
                x1={scaleX(secX1)}
                y1={scaleY(clampPlotY(secY1))}
                x2={scaleX(secX2)}
                y2={scaleY(clampPlotY(secY2))}
                stroke="var(--diagram-amber)"
                strokeWidth={1.8}
                strokeDasharray="5 4"
              />

              {/* Tangent line */}
              <line
                x1={scaleX(tanX1)}
                y1={scaleY(clampPlotY(tanY1))}
                x2={scaleX(tanX2)}
                y2={scaleY(clampPlotY(tanY2))}
                stroke="var(--diagram-emerald)"
                strokeWidth={2.2}
              />

              {/* Probe & step points */}
              <circle
                cx={scaleX(clampedX0)}
                cy={scaleY(clampPlotY(y0))}
                r={5.5}
                fill="var(--diagram-emerald)"
                stroke="var(--diagram-surface)"
                strokeWidth={1.8}
              />
              <circle
                cx={scaleX(x1)}
                cy={scaleY(clampPlotY(y1))}
                r={4.5}
                fill="var(--diagram-amber)"
                stroke="var(--diagram-surface)"
                strokeWidth={1.5}
              />

              <text
                x={width - pad.right}
                y={height - 8}
                textAnchor="end"
                fill="var(--diagram-muted)"
                fontSize={11}
              >
                {presetId === 'lj' ? 'r / σ' : 'x'}
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Function <KatexInline tex="f(x)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Tangent <KatexInline tex="f'(x_0)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                Secant <KatexInline tex="\Delta y / \Delta x" />
              </span>
              {showDeriv && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-violet-700 dark:border-violet-400" />
                  Derivative <KatexInline tex="f'(x)" />
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Curve Preset
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {(Object.keys(CALC_DIFF_PRESETS) as CalcDiffPresetId[]).map((key) => {
                const p = CALC_DIFF_PRESETS[key];
                const active = presetId === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setPresetId(key);
                      setX0(p.defaultX0);
                    }}
                    className={`rounded-lg border px-2 py-2 text-center text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <KatexInline tex={p.labelTex} />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="calc-x0" className="font-medium text-slate-700 dark:text-slate-200">
                Probe Point <KatexInline tex={cfg.xLabel} />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {clampedX0.toFixed(2)}
              </span>
            </div>
            <input
              id="calc-x0"
              type="range"
              min={cfg.xMin + 0.1}
              max={cfg.xMax - 0.2}
              step={0.02}
              value={clampedX0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="calc-dx" className="font-medium text-slate-700 dark:text-slate-200">
                Secant Step <KatexInline tex="\Delta x" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {deltaX.toFixed(2)}
              </span>
            </div>
            <input
              id="calc-dx"
              type="range"
              min={0.04}
              max={0.9}
              step={0.02}
              value={deltaX}
              onChange={(e) => setDeltaX(parseFloat(e.target.value))}
              className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <label className="flex items-center gap-2 text-[13px] font-medium text-slate-700 cursor-pointer dark:text-slate-200">
            <input
              type="checkbox"
              checked={showDeriv}
              onChange={(e) => setShowDeriv(e.target.checked)}
              className="h-4 w-4 rounded accent-blue-700 dark:accent-blue-400"
            />
            Overlay derivative curve <KatexInline tex="f'(x)" />
          </label>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Secant slope</span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                {secantSlope.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Tangent <KatexInline tex="f'(x_0)" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {tangentSlope.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Curvature <KatexInline tex="f''(x_0)" /></span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {secondDeriv.toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type RiemannPresetId = 'parabola' | 'sine' | 'reciprocal';
type QuadRule = 'left' | 'midpoint' | 'trapezoid' | 'right';

interface RiemannPreset {
  id: RiemannPresetId;
  labelTex: string;
  formulaTex: string;
  a: number;
  maxB: number;
  yMax: number;
  f: (x: number) => number;
  exactAntideriv: (x: number) => number;
}

const RIEMANN_PRESETS: Record<RiemannPresetId, RiemannPreset> = {
  parabola: {
    id: 'parabola',
    labelTex: String.raw`4 - x^2`,
    formulaTex: String.raw`F(b) = \int_{0}^{b} (4 - t^2)\,dt = 4b - \dfrac{b^3}{3}`,
    a: 0,
    maxB: 2.0,
    yMax: 4.4,
    f: (x) => 4 - x * x,
    exactAntideriv: (x) => 4 * x - (x * x * x) / 3,
  },
  sine: {
    id: 'sine',
    labelTex: String.raw`\sin x + 1.1`,
    formulaTex: String.raw`F(b) = \int_{0}^{b} (\sin t + 1.1)\,dt = (1 - \cos b) + 1.1\,b`,
    a: 0,
    maxB: 3.14,
    yMax: 2.4,
    f: (x) => Math.sin(x) + 1.1,
    exactAntideriv: (x) => 1 - Math.cos(x) + 1.1 * x,
  },
  reciprocal: {
    id: 'reciprocal',
    labelTex: String.raw`1/x`,
    formulaTex: String.raw`F(b) = \int_{1}^{b} \dfrac{dt}{t} = \ln b`,
    a: 1,
    maxB: 4.0,
    yMax: 1.25,
    f: (x) => 1 / x,
    exactAntideriv: (x) => Math.log(x),
  },
};

function CalculusRiemannFtcVisual() {
  const [presetId, setPresetId] = useState<RiemannPresetId>('parabola');
  const [rule, setRule] = useState<QuadRule>('midpoint');
  const [numSub, setNumSub] = useState(8);
  const [upperB, setUpperB] = useState(1.8);

  const cfg = RIEMANN_PRESETS[presetId];
  const clampedB = Math.max(cfg.a + 0.3, Math.min(cfg.maxB, upperB));
  const dx = (clampedB - cfg.a) / numSub;

  const { panels, approxSum, exactIntegral } = useMemo(() => {
    const rects: Array<{ x0: number; x1: number; y0: number; y1: number }> = [];
    let total = 0;
    for (let i = 0; i < numSub; i += 1) {
      const lx = cfg.a + i * dx;
      const rx = lx + dx;
      if (rule === 'trapezoid') {
        const ly = cfg.f(lx);
        const ry = cfg.f(rx);
        total += 0.5 * (ly + ry) * dx;
        rects.push({ x0: lx, x1: rx, y0: ly, y1: ry });
      } else {
        const sampleX = rule === 'left' ? lx : rule === 'right' ? rx : 0.5 * (lx + rx);
        const h = cfg.f(sampleX);
        total += h * dx;
        rects.push({ x0: lx, x1: rx, y0: h, y1: h });
      }
    }
    const exact = cfg.exactAntideriv(clampedB) - cfg.exactAntideriv(cfg.a);
    return { panels: rects, approxSum: total, exactIntegral: exact };
  }, [cfg, clampedB, dx, numSub, rule]);

  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const scaleX = (x: number) => pad.left + ((x - cfg.a) / (cfg.maxB - cfg.a)) * plotW;
  const scaleY = (y: number) => pad.top + (1 - y / cfg.yMax) * plotH;

  const curvePath = useMemo(() => {
    const steps = 100;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const x = cfg.a + ((cfg.maxB - cfg.a) * i) / steps;
      const y = cfg.f(x);
      return `${i === 0 ? 'M' : 'L'} ${scaleX(x).toFixed(1)} ${scaleY(y).toFixed(1)}`;
    }).join(' ');
  }, [cfg]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Riemann Quadrature &amp; Area Accumulation
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Error <KatexInline tex="|S_N - F(b)|" /> = {Math.abs(approxSum - exactIntegral).toFixed(4)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={cfg.formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Riemann sum panels approximating area under curve"
              className="h-auto w-full select-none"
            >
              {/* Baseline & vertical bound */}
              <line
                x1={pad.left}
                y1={scaleY(0)}
                x2={width - pad.right}
                y2={scaleY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth={1.1}
              />
              <line
                x1={pad.left}
                y1={pad.top}
                x2={pad.left}
                y2={scaleY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth={1.1}
              />

              {/* Quadrature panels */}
              {panels.map((p, idx) => {
                const xL = scaleX(p.x0);
                const xR = scaleX(p.x1);
                const yBase = scaleY(0);
                const yL = scaleY(p.y0);
                const yR = scaleY(p.y1);
                const points = `${xL.toFixed(1)},${yBase.toFixed(1)} ${xL.toFixed(1)},${yL.toFixed(1)} ${xR.toFixed(1)},${yR.toFixed(1)} ${xR.toFixed(1)},${yBase.toFixed(1)}`;
                return (
                  <polygon
                    key={idx}
                    points={points}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.18}
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.1}
                  />
                );
              })}

              {/* Function curve */}
              <path d={curvePath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.4} />

              {/* Upper limit marker */}
              <line
                x1={scaleX(clampedB)}
                y1={pad.top}
                x2={scaleX(clampedB)}
                y2={scaleY(0)}
                stroke="var(--diagram-emerald)"
                strokeWidth={1.8}
                strokeDasharray="4 4"
              />
              <text
                x={scaleX(clampedB)}
                y={height - 8}
                textAnchor="middle"
                fill="var(--diagram-emerald)"
                fontSize={11}
                fontWeight={600}
              >
                b = {clampedB.toFixed(2)}
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                Integrand <KatexInline tex="f(t)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-3.5 border border-blue-700/60 bg-blue-600/20 dark:border-blue-400/60 dark:bg-blue-400/20" />
                Riemann Sum <KatexInline tex="S_N" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Upper Bound <KatexInline tex="b" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Integrand
            </p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {(Object.keys(RIEMANN_PRESETS) as RiemannPresetId[]).map((key) => {
                const p = RIEMANN_PRESETS[key];
                const active = presetId === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setPresetId(key);
                      setUpperB(key === 'reciprocal' ? 3.2 : key === 'sine' ? 2.6 : 1.8);
                    }}
                    className={`rounded-lg border px-2 py-2 text-center text-[13px] font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <KatexInline tex={p.labelTex} />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Quadrature Rule
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              {(['left', 'midpoint', 'trapezoid', 'right'] as QuadRule[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setRule(r)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[12.5px] font-semibold capitalize transition-colors cursor-pointer ${
                    rule === r
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="riemann-n" className="font-medium text-slate-700 dark:text-slate-200">
                Subintervals <KatexInline tex="N" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex="N" /> = {numSub}
              </span>
            </div>
            <input
              id="riemann-n"
              type="range"
              min={2}
              max={32}
              step={1}
              value={numSub}
              onChange={(e) => setNumSub(parseInt(e.target.value, 10))}
              className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="riemann-b" className="font-medium text-slate-700 dark:text-slate-200">
                Upper Limit <KatexInline tex="b" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex="b" /> = {clampedB.toFixed(2)}
              </span>
            </div>
            <input
              id="riemann-b"
              type="range"
              min={cfg.a + 0.35}
              max={cfg.maxB}
              step={0.05}
              value={clampedB}
              onChange={(e) => setUpperB(parseFloat(e.target.value))}
              className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Riemann sum <KatexInline tex={`S_{${numSub}}`} /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {approxSum.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Exact <KatexInline tex="F(b)" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {exactIntegral.toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function simpsonGaussianHalf(alpha: number, boundB: number): number {
  const n = 160;
  const h = boundB / n;
  let sum = 1 + Math.exp(-alpha * boundB * boundB);
  for (let i = 1; i < n; i += 1) {
    const x = i * h;
    sum += (i % 2 === 0 ? 2 : 4) * Math.exp(-alpha * x * x);
  }
  return (h / 3) * sum;
}

function CalculusImproperGaussianVisual() {
  const [mode, setMode] = useState<'gaussian' | 'p-integral'>('gaussian');
  const [alpha, setAlpha] = useState(1.0);
  const [boundB, setBoundB] = useState(1.8);
  const [pExp, setPExp] = useState(1.4);
  const [pBound, setPBound] = useState(10);

  const gaussFinite = useMemo(() => 2 * simpsonGaussianHalf(alpha, boundB), [alpha, boundB]);
  const gaussExact = Math.sqrt(Math.PI / alpha);
  const gaussCapturedPct = Math.min(100, (gaussFinite / gaussExact) * 100);

  const pFinite = useMemo(() => {
    if (Math.abs(pExp - 1) < 0.005) return Math.log(pBound);
    return (Math.pow(pBound, 1 - pExp) - 1) / (1 - pExp);
  }, [pExp, pBound]);
  const pConvergent = Number(pExp.toFixed(2)) > 1;
  const pExact = pConvergent ? 1 / (pExp - 1) : null;

  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 32, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xMin = mode === 'gaussian' ? -3.6 : 1.0;
  const xMax = mode === 'gaussian' ? 3.6 : 30.0;
  const yMax = 1.15;

  const scaleX = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const scaleY = (y: number) => pad.top + (1 - y / yMax) * plotH;

  const { curvePath, fillPath, tailFillPath, refHarmonicPath } = useMemo(() => {
    const steps = 160;
    const pts: string[] = [];
    const fillPts: string[] = [];
    const tailPts: string[] = [];
    const refPts: string[] = [];
    const fn =
      mode === 'gaussian'
        ? (x: number) => Math.exp(-alpha * x * x)
        : (x: number) => Math.pow(x, -pExp);

    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = fn(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x).toFixed(1)} ${scaleY(y).toFixed(1)}`);
      if (mode === 'p-integral') {
        refPts.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x).toFixed(1)} ${scaleY(1 / x).toFixed(1)}`);
      }
    }

    const lo = mode === 'gaussian' ? -boundB : 1.0;
    const hi = mode === 'gaussian' ? boundB : Math.min(xMax, pBound);
    const fSteps = 90;
    fillPts.push(`M ${scaleX(lo).toFixed(1)} ${scaleY(0).toFixed(1)}`);
    for (let i = 0; i <= fSteps; i += 1) {
      const x = lo + ((hi - lo) * i) / fSteps;
      fillPts.push(`L ${scaleX(x).toFixed(1)} ${scaleY(fn(x)).toFixed(1)}`);
    }
    fillPts.push(`L ${scaleX(hi).toFixed(1)} ${scaleY(0).toFixed(1)} Z`);

    if (mode === 'p-integral' && hi < xMax) {
      tailPts.push(`M ${scaleX(hi).toFixed(1)} ${scaleY(0).toFixed(1)}`);
      const tSteps = 50;
      for (let i = 0; i <= tSteps; i += 1) {
        const x = hi + ((xMax - hi) * i) / tSteps;
        tailPts.push(`L ${scaleX(x).toFixed(1)} ${scaleY(fn(x)).toFixed(1)}`);
      }
      tailPts.push(`L ${scaleX(xMax).toFixed(1)} ${scaleY(0).toFixed(1)} Z`);
    }

    return {
      curvePath: pts.join(' '),
      fillPath: fillPts.join(' '),
      tailFillPath: tailPts.join(' '),
      refHarmonicPath: refPts.join(' '),
    };
  }, [mode, alpha, boundB, pExp, pBound, xMin, xMax]);

  const xTicks = mode === 'gaussian' ? [-3, -2, -1, 0, 1, 2, 3] : [1, 5, 10, 15, 20, 25, 30];
  const yTicks = [0, 0.5, 1.0];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Improper Integrals &amp; Gaussian Tails
          </p>
          <span
            className={`inline-flex items-center gap-1.5 text-[13px] font-semibold ${
              mode === 'gaussian' || pConvergent
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {mode === 'gaussian' || pConvergent ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Convergent Integral
              </>
            ) : (
              <>
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                Divergent Tail
              </>
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          {mode === 'gaussian' ? (
            <KatexInline
              tex={String.raw`\int_{-B}^{B} e^{-\alpha x^2}\,dx \xrightarrow{B\to\infty} \sqrt{\dfrac{\pi}{\alpha}}`}
              className="katex-wrap"
            />
          ) : (
            <KatexInline
              tex={String.raw`\int_{1}^{B} x^{-p}\,dx \quad \text{converges iff } p > 1`}
              className="katex-wrap"
            />
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Improper integral truncated area and asymptotic tail"
              className="h-auto w-full select-none"
            >
              {/* Grid lines & Y-axis ticks */}
              {yTicks.map((yt) => (
                <g key={yt}>
                  {yt > 0 && (
                    <line
                      x1={pad.left}
                      y1={scaleY(yt)}
                      x2={width - pad.right}
                      y2={scaleY(yt)}
                      stroke="var(--diagram-grid)"
                      strokeWidth={1}
                    />
                  )}
                  <text
                    x={pad.left - 8}
                    y={scaleY(yt) + 3.5}
                    textAnchor="end"
                    fill="var(--diagram-muted)"
                    fontSize={10.5}
                  >
                    {yt.toFixed(1)}
                  </text>
                </g>
              ))}

              {/* X-axis and Y-axis */}
              <line
                x1={pad.left}
                y1={scaleY(0)}
                x2={width - pad.right}
                y2={scaleY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth={1.1}
              />
              <line
                x1={mode === 'gaussian' ? scaleX(0) : pad.left}
                y1={pad.top}
                x2={mode === 'gaussian' ? scaleX(0) : pad.left}
                y2={scaleY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth={1.1}
              />

              {/* X-axis ticks */}
              {xTicks.map((xt) => (
                <g key={xt}>
                  <line
                    x1={scaleX(xt)}
                    y1={scaleY(0)}
                    x2={scaleX(xt)}
                    y2={scaleY(0) + 4}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1}
                  />
                  <text
                    x={scaleX(xt)}
                    y={scaleY(0) + 15}
                    textAnchor="middle"
                    fill="var(--diagram-muted)"
                    fontSize={10.5}
                  >
                    {xt}
                  </text>
                </g>
              ))}

              {/* Uncaptured tail highlight (p-integral) */}
              {tailFillPath && (
                <path d={tailFillPath} fill="var(--diagram-amber)" fillOpacity={0.12} />
              )}

              {/* Captured finite-cutoff area */}
              <path d={fillPath} fill="var(--diagram-blue)" fillOpacity={0.22} />

              {/* Critical p=1 reference curve */}
              {mode === 'p-integral' && refHarmonicPath && (
                <path
                  d={refHarmonicPath}
                  fill="none"
                  stroke="var(--diagram-rose)"
                  strokeWidth={1.5}
                  strokeDasharray="5 4"
                  strokeOpacity={0.7}
                />
              )}

              {/* Main integrand curve */}
              <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              {/* Cutoff markers */}
              {mode === 'gaussian' ? (
                <>
                  {[-boundB, boundB].map((bx, idx) => (
                    <g key={idx}>
                      <line
                        x1={scaleX(bx)}
                        y1={pad.top + 6}
                        x2={scaleX(bx)}
                        y2={scaleY(0)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={1.8}
                        strokeDasharray="4 4"
                      />
                      <circle
                        cx={scaleX(bx)}
                        cy={scaleY(Math.exp(-alpha * bx * bx))}
                        r={3.5}
                        fill="var(--diagram-emerald)"
                      />
                      <text
                        x={scaleX(bx)}
                        y={pad.top + 2}
                        textAnchor="middle"
                        fill="var(--diagram-emerald)"
                        fontSize={10.5}
                        fontWeight={600}
                      >
                        {bx < 0 ? `-B` : `B`}
                      </text>
                    </g>
                  ))}
                </>
              ) : (
                <g>
                  <line
                    x1={scaleX(pBound)}
                    y1={pad.top + 6}
                    x2={scaleX(pBound)}
                    y2={scaleY(0)}
                    stroke="var(--diagram-emerald)"
                    strokeWidth={1.8}
                    strokeDasharray="4 4"
                  />
                  <circle
                    cx={scaleX(pBound)}
                    cy={scaleY(Math.pow(pBound, -pExp))}
                    r={3.5}
                    fill="var(--diagram-emerald)"
                  />
                  <text
                    x={Math.min(width - pad.right - 14, scaleX(pBound))}
                    y={pad.top + 2}
                    textAnchor="middle"
                    fill="var(--diagram-emerald)"
                    fontSize={10.5}
                    fontWeight={600}
                  >
                    B = {pBound}
                  </text>
                </g>
              )}
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Integrand <KatexInline tex={mode === 'gaussian' ? String.raw`e^{-\alpha x^2}` : String.raw`x^{-p}`} />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-3.5 border border-blue-700/60 bg-blue-600/20 dark:border-blue-400/60 dark:bg-blue-400/20" />
                Captured Area
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Cutoff <KatexInline tex={mode === 'gaussian' ? String.raw`\pm B` : String.raw`B`} />
              </span>
              {mode === 'p-integral' && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-700 dark:border-rose-400" />
                  Critical threshold <KatexInline tex="x^{-1}" />
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('gaussian')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'gaussian'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Gaussian Tail
            </button>
            <button
              type="button"
              onClick={() => setMode('p-integral')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'p-integral'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <KatexInline tex="p" />-Integral
            </button>
          </div>

          {mode === 'gaussian' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="imp-alpha" className="font-medium text-slate-700 dark:text-slate-200">
                    Width Parameter <KatexInline tex="\alpha" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {alpha.toFixed(2)}
                  </span>
                </div>
                <input
                  id="imp-alpha"
                  type="range"
                  min={0.35}
                  max={2.4}
                  step={0.05}
                  value={alpha}
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="imp-b" className="font-medium text-slate-700 dark:text-slate-200">
                    Cutoff <KatexInline tex="B" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {boundB.toFixed(2)}
                  </span>
                </div>
                <input
                  id="imp-b"
                  type="range"
                  min={0.4}
                  max={3.5}
                  step={0.05}
                  value={boundB}
                  onChange={(e) => setBoundB(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Captured area</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {gaussFinite.toFixed(4)} ({gaussCapturedPct.toFixed(1)}%)
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Exact <KatexInline tex="\sqrt{\pi/\alpha}" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {gaussExact.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="imp-p" className="font-medium text-slate-700 dark:text-slate-200">
                    Exponent <KatexInline tex="p" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="p" /> = {pExp.toFixed(2)}
                  </span>
                </div>
                <input
                  id="imp-p"
                  type="range"
                  min={0.5}
                  max={2.4}
                  step={0.05}
                  value={pExp}
                  onChange={(e) => setPExp(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="imp-pb" className="font-medium text-slate-700 dark:text-slate-200">
                    Upper Cutoff <KatexInline tex="B" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="B" /> = {pBound}
                  </span>
                </div>
                <input
                  id="imp-pb"
                  type="range"
                  min={2}
                  max={30}
                  step={1}
                  value={pBound}
                  onChange={(e) => setPBound(parseInt(e.target.value, 10))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Partial integral</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {pFinite.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Asymptotic limit</span>
                  <span
                    className={`font-semibold ${
                      pExact !== null
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {pExact !== null ? pExact.toFixed(4) : (
                      <>
                        Diverges (<KatexInline tex="+\infty" />)
                      </>
                    )}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type PolarPresetId = 'cardioid' | 'rose' | 'circle' | 'spiral';
type CylPresetId = 'cone' | 'paraboloid' | 'cylinder';

interface PolarPreset {
  id: PolarPresetId;
  labelTex: string;
  formulaTex: string;
  maxTheta: number;
  rScale: number;
  r: (theta: number) => number;
  exactArea: (thetaMax: number) => number;
}

const POLAR_PRESETS: Record<PolarPresetId, PolarPreset> = {
  cardioid: {
    id: 'cardioid',
    labelTex: String.raw`1+\cos\theta`,
    formulaTex: String.raw`r(\theta) = 1 + \cos\theta, \qquad A = \dfrac{1}{2}\int_{0}^{\theta_{\max}} (1 + \cos\theta)^2\,d\theta`,
    maxTheta: 2 * Math.PI,
    rScale: 2.15,
    r: (th) => 1 + Math.cos(th),
    exactArea: (th) => 0.5 * (1.5 * th + 2 * Math.sin(th) + 0.25 * Math.sin(2 * th)),
  },
  rose: {
    id: 'rose',
    labelTex: String.raw`1.6\cos 2\theta`,
    formulaTex: String.raw`r(\theta) = 1.6\cos(2\theta), \qquad A = \dfrac{1}{2}\int_{0}^{\theta_{\max}} r(\theta)^2\,d\theta`,
    maxTheta: 2 * Math.PI,
    rScale: 1.85,
    r: (th) => 1.6 * Math.cos(2 * th),
    exactArea: (th) => 0.64 * (th + 0.25 * Math.sin(4 * th)),
  },
  circle: {
    id: 'circle',
    labelTex: String.raw`2\sin\theta`,
    formulaTex: String.raw`r(\theta) = 2\sin\theta, \qquad A = \dfrac{1}{2}\int_{0}^{\theta_{\max}} 4\sin^2\theta\,d\theta`,
    maxTheta: Math.PI,
    rScale: 2.15,
    r: (th) => 2 * Math.sin(th),
    exactArea: (th) => th - 0.5 * Math.sin(2 * th),
  },
  spiral: {
    id: 'spiral',
    labelTex: String.raw`0.3\,\theta`,
    formulaTex: String.raw`r(\theta) = 0.3\,\theta, \qquad A = \dfrac{1}{2}\int_{0}^{\theta_{\max}} (0.3\,\theta)^2\,d\theta`,
    maxTheta: 2 * Math.PI,
    rScale: 2.1,
    r: (th) => 0.3 * th,
    exactArea: (th) => 0.015 * th * th * th,
  },
};

interface CylPreset {
  id: CylPresetId;
  labelTex: string;
  formulaTex: string;
  h: (r: number, R: number, H: number) => number;
  exactVolume: (R: number, H: number) => number;
  exactIzOverRho: (R: number, H: number) => number;
}

const CYL_PRESETS: Record<CylPresetId, CylPreset> = {
  cone: {
    id: 'cone',
    labelTex: String.raw`H(1 - r/R)`,
    formulaTex: String.raw`V = \int_{0}^{2\pi}\int_{0}^{R}\int_{0}^{H(1-r/R)} r\,dz\,dr\,d\theta = \dfrac{1}{3}\pi R^2 H`,
    h: (r, R, H) => Math.max(0, H * (1 - r / R)),
    exactVolume: (R, H) => (Math.PI * R * R * H) / 3,
    exactIzOverRho: (R, H) => (Math.PI * Math.pow(R, 4) * H) / 10,
  },
  paraboloid: {
    id: 'paraboloid',
    labelTex: String.raw`H(1 - r^2/R^2)`,
    formulaTex: String.raw`V = 2\pi\int_{0}^{R} r H\!\left(1 - \dfrac{r^2}{R^2}\right)dr = \dfrac{1}{2}\pi R^2 H`,
    h: (r, R, H) => Math.max(0, H * (1 - (r * r) / (R * R))),
    exactVolume: (R, H) => (Math.PI * R * R * H) / 2,
    exactIzOverRho: (R, H) => (Math.PI * Math.pow(R, 4) * H) / 6,
  },
  cylinder: {
    id: 'cylinder',
    labelTex: String.raw`H`,
    formulaTex: String.raw`V = \int_{0}^{2\pi}\int_{0}^{R}\int_{0}^{H} r\,dz\,dr\,d\theta = \pi R^2 H, \qquad I_z = \dfrac{1}{2}M R^2`,
    h: (_r, _R, H) => H,
    exactVolume: (R, H) => Math.PI * R * R * H,
    exactIzOverRho: (R, H) => 0.5 * Math.PI * Math.pow(R, 4) * H,
  },
};

function CalculusPolarCylindricalVisual() {
  const [mode, setMode] = useState<'polar' | 'cylindrical'>('polar');
  const [polarPreset, setPolarPreset] = useState<PolarPresetId>('cardioid');
  const [thetaMaxFrac, setThetaMaxFrac] = useState(0.75); // fraction of maxTheta
  const [sectorCount, setSectorCount] = useState(14);

  const [cylPreset, setCylPreset] = useState<CylPresetId>('cone');
  const [radiusR, setRadiusR] = useState(1.6);
  const [shellFrac, setShellFrac] = useState(0.45);
  const [shellThickness, setShellThickness] = useState(0.18);

  const pCfg = POLAR_PRESETS[polarPreset];
  const thetaEnd = thetaMaxFrac * pCfg.maxTheta;
  const dTheta = thetaEnd / sectorCount;

  const { fullPolarPath, sectorPolygons, approxPolarArea, exactPolarArea } = useMemo(() => {
    const cx = 310;
    const cy = 148;
    const radPx = 116;
    const toSvg = (rVal: number, th: number) => ({
      x: cx + (rVal / pCfg.rScale) * radPx * Math.cos(th),
      y: cy - (rVal / pCfg.rScale) * radPx * Math.sin(th),
    });

    const curveSteps = 220;
    const curvePts: string[] = [];
    for (let i = 0; i <= curveSteps; i += 1) {
      const th = (pCfg.maxTheta * i) / curveSteps;
      const pt = toSvg(pCfg.r(th), th);
      curvePts.push(`${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`);
    }

    const polys: string[] = [];
    let areaSum = 0;
    for (let k = 0; k < sectorCount; k += 1) {
      const t0 = k * dTheta;
      const t1 = t0 + dTheta;
      const tMid = 0.5 * (t0 + t1);
      const rMid = pCfg.r(tMid);
      areaSum += 0.5 * rMid * rMid * dTheta;
      const pA = toSvg(rMid, t0);
      const pB = toSvg(rMid, t1);
      polys.push(`${cx.toFixed(1)},${cy.toFixed(1)} ${pA.x.toFixed(1)},${pA.y.toFixed(1)} ${pB.x.toFixed(1)},${pB.y.toFixed(1)}`);
    }

    return {
      fullPolarPath: curvePts.join(' '),
      sectorPolygons: polys,
      approxPolarArea: areaSum,
      exactPolarArea: pCfg.exactArea(thetaEnd),
    };
  }, [pCfg, thetaEnd, dTheta, sectorCount]);

  const cCfg = CYL_PRESETS[cylPreset];
  const heightH = 2.0;
  const r0 = Math.max(0.12, Math.min(radiusR - shellThickness * 0.5, shellFrac * radiusR));
  const hAtR0 = cCfg.h(r0, radiusR, heightH);
  const shellVolApprox = 2 * Math.PI * r0 * hAtR0 * shellThickness;
  const totalVol = cCfg.exactVolume(radiusR, heightH);
  const izOverRho = cCfg.exactIzOverRho(radiusR, heightH);

  // Cylindrical SVG geometry: left panel = radial (r, z) cross-section, right panel = isometric shell
  const crossProfilePath = useMemo(() => {
    const ox = 158;
    const base = 248;
    const rxScale = 120 / 2.0;
    const zScale = 180 / heightH;
    const pts: string[] = [`M ${(ox - radiusR * rxScale).toFixed(1)} ${base}`];
    const steps = 60;
    for (let i = 0; i <= steps; i += 1) {
      const rVal = -radiusR + (2 * radiusR * i) / steps;
      const zVal = cCfg.h(Math.abs(rVal), radiusR, heightH);
      pts.push(`L ${(ox + rVal * rxScale).toFixed(1)} ${(base - zVal * zScale).toFixed(1)}`);
    }
    pts.push(`L ${(ox + radiusR * rxScale).toFixed(1)} ${base} Z`);
    return pts.join(' ');
  }, [cCfg, radiusR]);

  const isoCx = 468;
  const isoBaseY = 236;
  const isoRx = (r0 / 2.0) * 110;
  const isoRy = isoRx * 0.34;
  const isoOuterRx = ((r0 + shellThickness * 0.5) / 2.0) * 110;
  const isoOuterRy = isoOuterRx * 0.34;
  const isoTopY = isoBaseY - (hAtR0 / heightH) * 165;
  const maxIsoRx = (radiusR / 2.0) * 110;
  const maxIsoRy = maxIsoRx * 0.34;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Polar Area &amp; Cylindrical Shell Integration
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'polar' ? (
              <>
                <KatexInline tex="dA = \dfrac{1}{2}r^2 d\theta" />
              </>
            ) : (
              <>
                <KatexInline tex="dV = 2\pi r\,h(r)\,dr = r\,dr\,d\theta\,dz" />
              </>
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={mode === 'polar' ? pCfg.formulaTex : cCfg.formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'polar' ? (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Polar curve with swept radial wedge sectors"
                className="h-auto w-full select-none"
              >
                {[0.5, 1.0, 1.5, 2.0].map((ring) => {
                  const rPx = (ring / pCfg.rScale) * 116;
                  if (rPx > 134) return null;
                  return (
                    <circle
                      key={ring}
                      cx={310}
                      cy={148}
                      r={rPx}
                      fill="none"
                      stroke="var(--diagram-faint)"
                      strokeWidth={0.9}
                      strokeDasharray="3 3"
                    />
                  );
                })}
                <line x1={170} y1={148} x2={450} y2={148} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={310} y1={14} x2={310} y2={282} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {sectorPolygons.map((pts, idx) => (
                  <polygon
                    key={idx}
                    points={pts}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.2}
                    stroke="var(--diagram-blue)"
                    strokeWidth={0.95}
                  />
                ))}

                <path d={fullPolarPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.4} />

                <line
                  x1={310}
                  y1={148}
                  x2={310 + 126 * Math.cos(thetaEnd)}
                  y2={148 - 126 * Math.sin(thetaEnd)}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.8}
                  strokeDasharray="4 4"
                />
              </svg>
            ) : (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Cylindrical shell cross-section and 3D cylindrical shell volume element"
                className="h-auto w-full select-none"
              >
                {/* Left: Radial (r, z) Cross-section */}
                <line x1={26} y1={248} x2={290} y2={248} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={158} y1={34} x2={158} y2={260} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                <path
                  d={crossProfilePath}
                  fill="var(--diagram-blue)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-blue)"
                  strokeWidth={2}
                />

                {/* Highlighted symmetric shell cross-section bars at ±r0 */}
                {(() => {
                  const ox = 158;
                  const base = 248;
                  const rxScale = 120 / 2.0;
                  const zScale = 180 / heightH;
                  const wPx = Math.max(3, shellThickness * rxScale);
                  const hPx = hAtR0 * zScale;
                  const xRight = ox + r0 * rxScale - wPx * 0.5;
                  const xLeft = ox - r0 * rxScale - wPx * 0.5;
                  return (
                    <>
                      <rect
                        x={xRight}
                        y={base - hPx}
                        width={wPx}
                        height={hPx}
                        fill="var(--diagram-emerald)"
                        fillOpacity={0.35}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={1.5}
                      />
                      <rect
                        x={xLeft}
                        y={base - hPx}
                        width={wPx}
                        height={hPx}
                        fill="var(--diagram-emerald)"
                        fillOpacity={0.2}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={1.2}
                        strokeDasharray="3 3"
                      />
                    </>
                  );
                })()}

                <text x={158} y={24} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Profile h(r) &amp; Shell Slab
                </text>
                <text x={286} y={266} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
                  r
                </text>

                {/* Divider */}
                <line x1={314} y1={24} x2={314} y2={270} stroke="var(--diagram-faint)" strokeDasharray="4 4" />

                {/* Right: 3D Isometric Cylindrical Shell */}
                <ellipse
                  cx={isoCx}
                  cy={isoBaseY}
                  rx={maxIsoRx}
                  ry={maxIsoRy}
                  fill="none"
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.2}
                  strokeDasharray="3 3"
                />
                <line x1={isoCx} y1={38} x2={isoCx} y2={248} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {/* Shell outer & inner walls */}
                <path
                  d={`M ${(isoCx - isoOuterRx).toFixed(1)} ${isoTopY.toFixed(1)} L ${(isoCx - isoOuterRx).toFixed(1)} ${isoBaseY} A ${isoOuterRx.toFixed(1)} ${isoOuterRy.toFixed(1)} 0 0 0 ${(isoCx + isoOuterRx).toFixed(1)} ${isoBaseY} L ${(isoCx + isoOuterRx).toFixed(1)} ${isoTopY.toFixed(1)} Z`}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.22}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.7}
                />
                <ellipse
                  cx={isoCx}
                  cy={isoTopY}
                  rx={isoOuterRx}
                  ry={isoOuterRy}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.18}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.7}
                />
                <ellipse
                  cx={isoCx}
                  cy={isoTopY}
                  rx={Math.max(4, isoRx * 0.85)}
                  ry={Math.max(2, isoRy * 0.85)}
                  fill="var(--diagram-surface)"
                  fillOpacity={0.75}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.1}
                />

                <text x={isoCx} y={24} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Cylindrical Shell 2πr h(r) Δr
                </text>
              </svg>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {mode === 'polar' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                    Polar curve <KatexInline tex="r(\theta)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-3.5 border border-blue-700/60 bg-blue-600/20 dark:border-blue-400/60 dark:bg-blue-400/20" />
                    Wedges <KatexInline tex="\dfrac{1}{2}r^2\Delta\theta" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                    Ray <KatexInline tex="\theta_{\max}" />
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-3.5 border border-blue-700/60 bg-blue-600/20 dark:border-blue-400/60 dark:bg-blue-400/20" />
                    Solid profile <KatexInline tex="z = h(r)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-3.5 border border-emerald-700/60 bg-emerald-600/25 dark:border-emerald-400/60 dark:bg-emerald-400/25" />
                    Cylindrical shell <KatexInline tex="2\pi r_0 h(r_0)\,\Delta r" />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('polar')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'polar'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Polar Area
            </button>
            <button
              type="button"
              onClick={() => setMode('cylindrical')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'cylindrical'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Cylindrical Shell
            </button>
          </div>

          {mode === 'polar' ? (
            <>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  Polar Curve <KatexInline tex="r(\theta)" />
                </p>
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  {(Object.keys(POLAR_PRESETS) as PolarPresetId[]).map((key) => {
                    const p = POLAR_PRESETS[key];
                    const active = polarPreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setPolarPreset(key)}
                        className={`rounded-lg border px-2 py-1.5 text-center text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <KatexInline tex={p.labelTex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="polar-tmax" className="font-medium text-slate-700 dark:text-slate-200">
                    Upper Angle <KatexInline tex="\theta_{\max}" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {(thetaEnd / Math.PI).toFixed(2)}<KatexInline tex="\pi" />
                  </span>
                </div>
                <input
                  id="polar-tmax"
                  type="range"
                  min={0.12}
                  max={1.0}
                  step={0.02}
                  value={thetaMaxFrac}
                  onChange={(e) => setThetaMaxFrac(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="polar-n" className="font-medium text-slate-700 dark:text-slate-200">
                    Polar Sectors <KatexInline tex="N" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="N" /> = {sectorCount}
                  </span>
                </div>
                <input
                  id="polar-n"
                  type="range"
                  min={4}
                  max={48}
                  step={1}
                  value={sectorCount}
                  onChange={(e) => setSectorCount(parseInt(e.target.value, 10))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Sector sum <KatexInline tex="A_N" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {approxPolarArea.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Exact area <KatexInline tex="A" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {exactPolarArea.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  Height Profile <KatexInline tex="h(r)" />
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(Object.keys(CYL_PRESETS) as CylPresetId[]).map((key) => {
                    const p = CYL_PRESETS[key];
                    const active = cylPreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setCylPreset(key)}
                        className={`rounded-lg border px-1.5 py-1.5 text-center text-[11.5px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <KatexInline tex={p.labelTex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="cyl-r0" className="font-medium text-slate-700 dark:text-slate-200">
                    Shell Radius <KatexInline tex="r_0" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="r_0" /> = {r0.toFixed(2)}
                  </span>
                </div>
                <input
                  id="cyl-r0"
                  type="range"
                  min={0.12}
                  max={0.92}
                  step={0.02}
                  value={shellFrac}
                  onChange={(e) => setShellFrac(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="cyl-R" className="font-medium text-slate-700 dark:text-slate-200">
                    Outer Radius <KatexInline tex="R" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="R" /> = {radiusR.toFixed(2)}
                  </span>
                </div>
                <input
                  id="cyl-R"
                  type="range"
                  min={0.8}
                  max={2.0}
                  step={0.05}
                  value={radiusR}
                  onChange={(e) => setRadiusR(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="cyl-dr" className="font-medium text-slate-700 dark:text-slate-200">
                    Shell Thickness <KatexInline tex="\Delta r" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex="\Delta r" /> = {shellThickness.toFixed(2)}
                  </span>
                </div>
                <input
                  id="cyl-dr"
                  type="range"
                  min={0.06}
                  max={0.35}
                  step={0.02}
                  value={shellThickness}
                  onChange={(e) => setShellThickness(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Shell <KatexInline tex="\Delta V" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {shellVolApprox.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Exact volume <KatexInline tex="V" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {totalVol.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Inertia <KatexInline tex="I_z / \rho" /></span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {izOverRho.toFixed(3)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


type MvtPresetId = 'cubic' | 'exp' | 'gibbs';

interface MvtPreset {
  id: MvtPresetId;
  labelTex: string;
  formulaTex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  isConvexOnDomain: boolean;
  f: (x: number) => number;
  df: (x: number) => number;
  findMvtC: (a: number, b: number, secant: number) => number;
}

const MVT_PRESETS: Record<MvtPresetId, MvtPreset> = {
  cubic: {
    id: 'cubic',
    labelTex: String.raw`x^3 - 2x`,
    formulaTex: String.raw`f(x) = x^3 - 2x, \qquad f'(c) = 3c^2 - 2 = \dfrac{f(b) - f(a)}{b - a}`,
    xMin: -1.6,
    xMax: 2.0,
    yMin: -2.2,
    yMax: 4.2,
    isConvexOnDomain: false,
    f: (x) => x * x * x - 2 * x,
    df: (x) => 3 * x * x - 2,
    findMvtC: (a, b, secant) => {
      const targetC2 = (secant + 2) / 3;
      if (targetC2 < 0) return 0.5 * (a + b);
      const root = Math.sqrt(targetC2);
      if (root > a && root < b) return root;
      if (-root > a && -root < b) return -root;
      return 0.5 * (a + b);
    },
  },
  exp: {
    id: 'exp',
    labelTex: String.raw`e^{0.8x}`,
    formulaTex: String.raw`f(x) = e^{0.8x}, \qquad f''(x) = 0.64 e^{0.8x} > 0 \;\text{(strictly convex)}`,
    xMin: -0.6,
    xMax: 2.2,
    yMin: 0.4,
    yMax: 6.0,
    isConvexOnDomain: true,
    f: (x) => Math.exp(0.8 * x),
    df: (x) => 0.8 * Math.exp(0.8 * x),
    findMvtC: (_a, _b, secant) => Math.log(Math.max(1e-6, secant / 0.8)) / 0.8,
  },
  gibbs: {
    id: 'gibbs',
    labelTex: String.raw`x\ln x`,
    formulaTex: String.raw`\Delta_{\mathrm{mix}}\tilde{G}(x) = x\ln x + (1-x)\ln(1-x) \quad \text{or} \quad f(x) = x\ln x`,
    xMin: 0.08,
    xMax: 2.2,
    yMin: -0.55,
    yMax: 1.9,
    isConvexOnDomain: true,
    f: (x) => x * Math.log(x),
    df: (x) => Math.log(x) + 1,
    findMvtC: (_a, _b, secant) => Math.exp(secant - 1),
  },
};

type NewtonPresetId = 'cubic-root' | 'cos-fixed' | 'vdw';

interface NewtonPreset {
  id: NewtonPresetId;
  labelTex: string;
  formulaTex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  defaultX0: number;
  exactRoot: number;
  f: (x: number) => number;
  df: (x: number) => number;
}

const NEWTON_PRESETS: Record<NewtonPresetId, NewtonPreset> = {
  'cubic-root': {
    id: 'cubic-root',
    labelTex: String.raw`x^3 - x - 1 = 0`,
    formulaTex: String.raw`f(x) = x^3 - x - 1, \qquad x_{n+1} = x_n - \dfrac{x_n^3 - x_n - 1}{3x_n^2 - 1}`,
    xMin: 0.5,
    xMax: 2.1,
    yMin: -1.6,
    yMax: 4.5,
    defaultX0: 1.85,
    exactRoot: 1.3247179572,
    f: (x) => x * x * x - x - 1,
    df: (x) => 3 * x * x - 1,
  },
  'cos-fixed': {
    id: 'cos-fixed',
    labelTex: String.raw`\cos x - x = 0`,
    formulaTex: String.raw`f(x) = \cos x - x, \qquad x_{n+1} = x_n - \dfrac{\cos x_n - x_n}{-\sin x_n - 1}`,
    xMin: -0.2,
    xMax: 1.7,
    yMin: -1.6,
    yMax: 1.3,
    defaultX0: 1.45,
    exactRoot: 0.7390851332,
    f: (x) => Math.cos(x) - x,
    df: (x) => -Math.sin(x) - 1,
  },
  vdw: {
    id: 'vdw',
    labelTex: String.raw`e^{-x} - 0.35x = 0`,
    formulaTex: String.raw`f(x) = e^{-x} - 0.35x, \qquad x_{n+1} = x_n - \dfrac{e^{-x_n} - 0.35x_n}{-e^{-x_n} - 0.35}`,
    xMin: 0.0,
    xMax: 2.2,
    yMin: -0.75,
    yMax: 1.15,
    defaultX0: 0.25,
    exactRoot: 1.073658195,
    f: (x) => Math.exp(-x) - 0.35 * x,
    df: (x) => -Math.exp(-x) - 0.35,
  },
};

function CalculusMvtConvexityVisual() {
  const [mode, setMode] = useState<'mvt' | 'newton'>('mvt');
  const [mvtPreset, setMvtPreset] = useState<MvtPresetId>('exp');
  const [leftFrac, setLeftFrac] = useState(0.18);
  const [rightFrac, setRightFrac] = useState(0.84);
  const [lambda, setLambda] = useState(0.5);

  const [newtonPreset, setNewtonPreset] = useState<NewtonPresetId>('cubic-root');
  const [x0, setX0] = useState(1.85);
  const [iterCount, setIterCount] = useState(3);

  const mCfg = MVT_PRESETS[mvtPreset];
  const a = mCfg.xMin + Math.min(leftFrac, rightFrac - 0.16) * (mCfg.xMax - mCfg.xMin);
  const b = mCfg.xMin + Math.max(rightFrac, leftFrac + 0.16) * (mCfg.xMax - mCfg.xMin);
  const fa = mCfg.f(a);
  const fb = mCfg.f(b);
  const secant = (fb - fa) / (b - a);
  const cMvt = Math.max(a + 1e-4, Math.min(b - 1e-4, mCfg.findMvtC(a, b, secant)));
  const fc = mCfg.f(cMvt);
  const xLam = (1 - lambda) * a + lambda * b;
  const fLam = mCfg.f(xLam);
  const chordLam = (1 - lambda) * fa + lambda * fb;

  const nCfg = NEWTON_PRESETS[newtonPreset];
  const clampedX0 = Math.max(nCfg.xMin + 0.05, Math.min(nCfg.xMax - 0.05, x0));
  const newtonSteps = useMemo(() => {
    const seq: Array<{ x: number; fx: number; nextX: number }> = [];
    let curr = clampedX0;
    for (let k = 0; k < iterCount; k += 1) {
      const fx = nCfg.f(curr);
      const dfx = nCfg.df(curr);
      const safeDfx = Math.abs(dfx) < 1e-4 ? (dfx >= 0 ? 1e-4 : -1e-4) : dfx;
      const nextX = curr - fx / safeDfx;
      seq.push({ x: curr, fx, nextX });
      curr = nextX;
    }
    return seq;
  }, [nCfg, clampedX0, iterCount]);

  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const cfgXMin = mode === 'mvt' ? mCfg.xMin : nCfg.xMin;
  const cfgXMax = mode === 'mvt' ? mCfg.xMax : nCfg.xMax;
  const cfgYMin = mode === 'mvt' ? mCfg.yMin : nCfg.yMin;
  const cfgYMax = mode === 'mvt' ? mCfg.yMax : nCfg.yMax;

  const scaleX = (x: number) => pad.left + ((x - cfgXMin) / (cfgXMax - cfgXMin)) * plotW;
  const scaleY = (y: number) => pad.top + (1 - (y - cfgYMin) / (cfgYMax - cfgYMin)) * plotH;
  const clampY = (y: number) => Math.max(cfgYMin, Math.min(cfgYMax, y));

  const curvePath = useMemo(() => {
    const fn = mode === 'mvt' ? mCfg.f : nCfg.f;
    const steps = 120;
    const pts: string[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const x = cfgXMin + ((cfgXMax - cfgXMin) * i) / steps;
      const y = clampY(fn(x));
      pts.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x).toFixed(1)} ${scaleY(y).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [mode, mCfg, nCfg, cfgXMin, cfgXMax, cfgYMin, cfgYMax]);

  const finalNewtonX =
    newtonSteps.length > 0 ? newtonSteps[newtonSteps.length - 1].nextX : clampedX0;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Mean Value Theorem, Convexity &amp; Newton Iteration
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'mvt' ? (
              <>
                <KatexInline tex={`c = ${cMvt.toFixed(3)}`} />
              </>
            ) : (
              <>
                Error <KatexInline tex="|x_n - r|" /> ={' '}
                {Math.abs(finalNewtonX - nCfg.exactRoot).toExponential(2)}
              </>
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={mode === 'mvt' ? mCfg.formulaTex : nCfg.formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Mean Value Theorem secant and tangent geometry or Newton-Raphson root-finding tangents"
              className="h-auto w-full select-none"
            >
              {cfgYMin <= 0 && cfgYMax >= 0 && (
                <line
                  x1={pad.left}
                  y1={scaleY(0)}
                  x2={width - pad.right}
                  y2={scaleY(0)}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                />
              )}
              {cfgXMin <= 0 && cfgXMax >= 0 && (
                <line
                  x1={scaleX(0)}
                  y1={pad.top}
                  x2={scaleX(0)}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                />
              )}

              <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              {mode === 'mvt' ? (
                <>
                  {/* Secant chord between a and b */}
                  <line
                    x1={scaleX(a)}
                    y1={scaleY(clampY(fa))}
                    x2={scaleX(b)}
                    y2={scaleY(clampY(fb))}
                    stroke="var(--diagram-amber)"
                    strokeWidth={2}
                    strokeDasharray="5 4"
                  />

                  {/* MVT parallel tangent at c */}
                  {(() => {
                    const halfSpan = (cfgXMax - cfgXMin) * 0.25;
                    const tx1 = Math.max(cfgXMin, cMvt - halfSpan);
                    const tx2 = Math.min(cfgXMax, cMvt + halfSpan);
                    const ty1 = clampY(fc + secant * (tx1 - cMvt));
                    const ty2 = clampY(fc + secant * (tx2 - cMvt));
                    return (
                      <line
                        x1={scaleX(tx1)}
                        y1={scaleY(ty1)}
                        x2={scaleX(tx2)}
                        y2={scaleY(ty2)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={2.2}
                      />
                    );
                  })()}

                  {/* Jensen vertical gap at x_lambda */}
                  <line
                    x1={scaleX(xLam)}
                    y1={scaleY(clampY(fLam))}
                    x2={scaleX(xLam)}
                    y2={scaleY(clampY(chordLam))}
                    stroke="var(--diagram-violet)"
                    strokeWidth={1.6}
                    strokeDasharray="3 3"
                  />

                  <circle cx={scaleX(a)} cy={scaleY(clampY(fa))} r={4.5} fill="var(--diagram-amber)" />
                  <circle cx={scaleX(b)} cy={scaleY(clampY(fb))} r={4.5} fill="var(--diagram-amber)" />
                  <circle
                    cx={scaleX(cMvt)}
                    cy={scaleY(clampY(fc))}
                    r={5.5}
                    fill="var(--diagram-emerald)"
                    stroke="var(--diagram-surface)"
                    strokeWidth={1.8}
                  />
                  <circle cx={scaleX(xLam)} cy={scaleY(clampY(fLam))} r={4} fill="var(--diagram-violet)" />
                  <circle cx={scaleX(xLam)} cy={scaleY(clampY(chordLam))} r={4} fill="var(--diagram-violet)" />
                </>
              ) : (
                <>
                  {/* Exact root marker */}
                  <circle
                    cx={scaleX(nCfg.exactRoot)}
                    cy={scaleY(0)}
                    r={4.5}
                    fill="var(--diagram-rose)"
                    stroke="var(--diagram-surface)"
                    strokeWidth={1.5}
                  />

                  {/* Newton tangent iterations */}
                  {newtonSteps.map((st, idx) => {
                    const xClamped = Math.max(cfgXMin, Math.min(cfgXMax, st.x));
                    const nextClamped = Math.max(cfgXMin, Math.min(cfgXMax, st.nextX));
                    const yClamped = clampY(st.fx);
                    return (
                      <g key={idx}>
                        <line
                          x1={scaleX(xClamped)}
                          y1={scaleY(0)}
                          x2={scaleX(xClamped)}
                          y2={scaleY(yClamped)}
                          stroke="var(--diagram-faint)"
                          strokeWidth={1.1}
                          strokeDasharray="3 3"
                        />
                        <line
                          x1={scaleX(xClamped)}
                          y1={scaleY(yClamped)}
                          x2={scaleX(nextClamped)}
                          y2={scaleY(0)}
                          stroke={idx === 0 ? 'var(--diagram-amber)' : 'var(--diagram-emerald)'}
                          strokeWidth={idx === 0 ? 1.9 : 1.7}
                        />
                        <circle
                          cx={scaleX(xClamped)}
                          cy={scaleY(yClamped)}
                          r={4}
                          fill={idx === 0 ? 'var(--diagram-amber)' : 'var(--diagram-emerald)'}
                        />
                        <circle
                          cx={scaleX(nextClamped)}
                          cy={scaleY(0)}
                          r={3.5}
                          fill="var(--diagram-emerald)"
                        />
                      </g>
                    );
                  })}
                </>
              )}
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {mode === 'mvt' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                    Chord <KatexInline tex="(a, f(a)) \to (b, f(b))" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                    Parallel MVT tangent at <KatexInline tex="c" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-violet-700 dark:border-violet-400" />
                    Jensen gap at <KatexInline tex="x_\lambda" />
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-amber-700 dark:bg-amber-400" />
                    Step 1 tangent
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                    Subsequent tangents
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-700 dark:bg-rose-400" />
                    Exact root <KatexInline tex="r" />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMode('mvt')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'mvt'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              MVT &amp; Convexity
            </button>
            <button
              type="button"
              onClick={() => setMode('newton')}
              className={`rounded-lg border px-2.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                mode === 'newton'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              Newton–Raphson
            </button>
          </div>

          {mode === 'mvt' ? (
            <>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  Function Preset
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(Object.keys(MVT_PRESETS) as MvtPresetId[]).map((key) => {
                    const p = MVT_PRESETS[key];
                    const active = mvtPreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setMvtPreset(key)}
                        className={`rounded-lg border px-2 py-1.5 text-center text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <KatexInline tex={p.labelTex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="mvt-a" className="font-medium text-slate-700 dark:text-slate-200">
                    Left Bound <KatexInline tex="a" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {a.toFixed(2)}
                  </span>
                </div>
                <input
                  id="mvt-a"
                  type="range"
                  min={0.05}
                  max={0.75}
                  step={0.02}
                  value={leftFrac}
                  onChange={(e) => setLeftFrac(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="mvt-b" className="font-medium text-slate-700 dark:text-slate-200">
                    Right Bound <KatexInline tex="b" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {b.toFixed(2)}
                  </span>
                </div>
                <input
                  id="mvt-b"
                  type="range"
                  min={0.25}
                  max={0.95}
                  step={0.02}
                  value={rightFrac}
                  onChange={(e) => setRightFrac(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="mvt-lam" className="font-medium text-slate-700 dark:text-slate-200">
                    Convex Weight <KatexInline tex="\lambda" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {lambda.toFixed(2)}
                  </span>
                </div>
                <input
                  id="mvt-lam"
                  type="range"
                  min={0.1}
                  max={0.9}
                  step={0.02}
                  value={lambda}
                  onChange={(e) => setLambda(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Secant = <KatexInline tex="f'(c)" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {secant.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="f(x_\lambda)" /> vs. Chord</span>
                  <span className="font-semibold text-violet-700 dark:text-violet-400">
                    {fLam.toFixed(3)} {fLam <= chordLam ? '≤' : '>'} {chordLam.toFixed(3)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  Equation Preset
                </p>
                <div className="mt-2 grid grid-cols-1 gap-1.5">
                  {(Object.keys(NEWTON_PRESETS) as NewtonPresetId[]).map((key) => {
                    const p = NEWTON_PRESETS[key];
                    const active = newtonPreset === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setNewtonPreset(key);
                          setX0(p.defaultX0);
                        }}
                        className={`rounded-lg border px-2.5 py-1.5 text-left text-[12.5px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <KatexInline tex={p.labelTex} />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="newton-x0" className="font-medium text-slate-700 dark:text-slate-200">
                    Initial Guess <KatexInline tex="x_0" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {clampedX0.toFixed(2)}
                  </span>
                </div>
                <input
                  id="newton-x0"
                  type="range"
                  min={nCfg.xMin + 0.08}
                  max={nCfg.xMax - 0.08}
                  step={0.02}
                  value={clampedX0}
                  onChange={(e) => setX0(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="newton-k" className="font-medium text-slate-700 dark:text-slate-200">
                    Iterations
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {iterCount}
                  </span>
                </div>
                <input
                  id="newton-k"
                  type="range"
                  min={1}
                  max={4}
                  step={1}
                  value={iterCount}
                  onChange={(e) => setIterCount(parseInt(e.target.value, 10))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Final <KatexInline tex={`x_${iterCount}`} /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {finalNewtonX.toFixed(6)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Exact root <KatexInline tex="r" /></span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">
                    {nCfg.exactRoot.toFixed(6)}
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


export default function Ch04Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'calculus-tangent-extrema':
      return <CalculusTangentVisual />;
    case 'calculus-riemann-ftc':
      return <CalculusRiemannFtcVisual />;
    case 'calculus-improper-gaussian':
      return <CalculusImproperGaussianVisual />;
    case 'calculus-polar-cylindrical':
      return <CalculusPolarCylindricalVisual />;
    case 'calculus-mvt-convexity':
      return <CalculusMvtConvexityVisual />;
    default:
      return null;
  }
}
