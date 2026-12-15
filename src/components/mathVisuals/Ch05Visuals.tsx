import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { buildContourPathForLevel } from './helpers';

type PartialPresetId = 'ideal-gas' | 'saddle' | 'gaussian';

interface PartialPresetConfig {
  id: PartialPresetId;
  labelTex: string;
  formulaTex: string;
  xLabel: string;
  yLabel: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  defaultX0: number;
  defaultY0: number;
  levels: number[];
  f: (x: number, y: number) => number;
  fx: (x: number, y: number) => number;
  fy: (x: number, y: number) => number;
}

const PARTIAL_PRESETS: Record<PartialPresetId, PartialPresetConfig> = {
  'ideal-gas': {
    id: 'ideal-gas',
    labelTex: String.raw`P(V, T)`,
    formulaTex: String.raw`P(V, T) = \dfrac{T}{V}, \qquad dP = \dfrac{1}{V}\,dT - \dfrac{T}{V^2}\,dV`,
    xLabel: 'V',
    yLabel: 'T',
    xMin: 0.6,
    xMax: 3.0,
    yMin: 0.6,
    yMax: 3.0,
    defaultX0: 1.5,
    defaultY0: 1.8,
    levels: [0.4, 0.7, 1.0, 1.4, 1.8, 2.3, 3.0],
    f: (v, t) => t / v,
    fx: (v, t) => -t / (v * v),
    fy: (v) => 1 / v,
  },
  saddle: {
    id: 'saddle',
    labelTex: String.raw`x^2 - y^2`,
    formulaTex: String.raw`f(x, y) = x^2 - y^2, \qquad df = 2x\,dx - 2y\,dy`,
    xLabel: 'x',
    yLabel: 'y',
    xMin: -2.0,
    xMax: 2.0,
    yMin: -2.0,
    yMax: 2.0,
    defaultX0: 0.9,
    defaultY0: -0.6,
    levels: [-2.4, -1.5, -0.8, -0.3, 0.3, 0.8, 1.5, 2.4],
    f: (x, y) => x * x - y * y,
    fx: (x) => 2 * x,
    fy: (_x, y) => -2 * y,
  },
  gaussian: {
    id: 'gaussian',
    labelTex: String.raw`e^{-(x^2+y^2)/2}`,
    formulaTex: String.raw`f(x, y) = e^{-(x^2+y^2)/2}, \qquad \nabla f = -f(x,y)\,(x, y)`,
    xLabel: 'x',
    yLabel: 'y',
    xMin: -2.0,
    xMax: 2.0,
    yMin: -2.0,
    yMax: 2.0,
    defaultX0: 0.7,
    defaultY0: 0.6,
    levels: [0.15, 0.3, 0.45, 0.6, 0.75, 0.9],
    f: (x, y) => Math.exp(-0.5 * (x * x + y * y)),
    fx: (x, y) => -x * Math.exp(-0.5 * (x * x + y * y)),
    fy: (x, y) => -y * Math.exp(-0.5 * (x * x + y * y)),
  },
};

function PartialTotalExactnessVisual() {
  const [mode, setMode] = useState<'differential' | 'exactness'>('differential');
  const [presetId, setPresetId] = useState<PartialPresetId>('ideal-gas');
  const [x0, setX0] = useState(1.5);
  const [y0, setY0] = useState(1.8);
  const [dxStep, setDxStep] = useState(0.35);
  const [dyStep, setDyStep] = useState(0.3);

  // Exactness path parameters (1 mol ideal gas, units of R=1)
  const [v2, setV2] = useState(2.6);
  const [t2, setT2] = useState(2.2);

  const cfg = PARTIAL_PRESETS[presetId];
  const clampedX = Math.max(cfg.xMin + 0.15, Math.min(cfg.xMax - 0.15, x0));
  const clampedY = Math.max(cfg.yMin + 0.15, Math.min(cfg.yMax - 0.15, y0));
  const xTarget = Math.max(cfg.xMin + 0.05, Math.min(cfg.xMax - 0.05, clampedX + dxStep));
  const yTarget = Math.max(cfg.yMin + 0.05, Math.min(cfg.yMax - 0.05, clampedY + dyStep));

  const f0 = cfg.f(clampedX, clampedY);
  const f1 = cfg.f(xTarget, yTarget);
  const fx0 = cfg.fx(clampedX, clampedY);
  const fy0 = cfg.fy(clampedX, clampedY);
  const actualDx = xTarget - clampedX;
  const actualDy = yTarget - clampedY;
  const exactDelta = f1 - f0;
  const linearDf = fx0 * actualDx + fy0 * actualDy;
  const approxError = Math.abs(exactDelta - linearDf);

  const width = 620;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 32, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const toSvgX = (x: number) => pad.left + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
  const toSvgY = (y: number) =>
    pad.top + (1 - (y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * plotH;

  const contourPaths = useMemo(
    () =>
      cfg.levels.map((lv) => ({
        lv,
        d: buildContourPathForLevel(
          cfg.f,
          lv,
          cfg.xMin,
          cfg.xMax,
          cfg.yMin,
          cfg.yMax,
          toSvgX,
          toSvgY
        ),
      })),
    [cfg]
  );

  // Gradient arrow scaled into SVG view
  const gradMag = Math.hypot(fx0, fy0);
  const gradScale = gradMag > 1e-6 ? Math.min(0.65, Math.max(0.25, gradMag * 0.35)) / gradMag : 0;
  const gradEndX = clampedX + fx0 * gradScale;
  const gradEndY = clampedY + fy0 * gradScale;

  // Mode 2 calculations: Ideal monatomic gas (Cv = 1.5, nR = 1) from (V1=1.0, T1=1.0) to (v2, t2)
  const v1 = 1.0;
  const t1 = 1.0;
  const cv = 1.5;
  const deltaU = cv * (t2 - t1);
  const deltaS = cv * Math.log(t2 / t1) + Math.log(v2 / v1);
  // Path A: Isothermal (V1,T1)->(V2,T1), then Isochoric (V2,T1)->(V2,T2)
  const wA = -t1 * Math.log(v2 / v1);
  const qA = -wA + deltaU;
  // Path B: Isochoric (V1,T1)->(V1,T2), then Isothermal (V1,T2)->(V2,T2)
  const wB = -t2 * Math.log(v2 / v1);
  const qB = deltaU - wB;
  const loopWork = wA - wB; // enclosed cycle work A - B = (T2 - T1)*ln(V2/V1)

  const eToX = (v: number) => 60 + ((v - 0.6) / (3.4 - 0.6)) * 500;
  const eToY = (t: number) => 260 - ((t - 0.6) / (2.8 - 0.6)) * 224;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Total Differential &amp; Exactness Explorer
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'differential' ? (
              <KatexInline tex="\Delta f \approx df = f_x\,\Delta x + f_y\,\Delta y" />
            ) : (
              <KatexInline tex="\partial_V(C_V) = 0 \neq \partial_T(P) \implies \oint \delta w \neq 0" />
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'differential'
                ? cfg.formulaTex
                : String.raw`dU = C_V\,dT \text{ (exact)}, \qquad \delta w = -\dfrac{RT}{V}\,dV \text{ (inexact)}, \qquad dS = \dfrac{\delta q_{\mathrm{rev}}}{T} \text{ (exact)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'differential' ? (
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Contour map with gradient vector and total differential displacement"
                className="h-auto w-full select-none"
              >
                <defs>
                  <marker id="ch5-arrow-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-blue)" />
                  </marker>
                  <marker id="ch5-arrow-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-emerald)" />
                  </marker>
                </defs>

                <rect x={pad.left} y={pad.top} width={plotW} height={plotH} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1} />

                {contourPaths.map((c) => (
                  <path
                    key={c.lv}
                    d={c.d}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.15}
                    strokeOpacity={0.75}
                  />
                ))}

                {/* Step decomposition legs (dx then dy) */}
                <line
                  x1={toSvgX(clampedX)}
                  y1={toSvgY(clampedY)}
                  x2={toSvgX(xTarget)}
                  y2={toSvgY(clampedY)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />
                <line
                  x1={toSvgX(xTarget)}
                  y1={toSvgY(clampedY)}
                  x2={toSvgX(xTarget)}
                  y2={toSvgY(yTarget)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />

                {/* Total step vector */}
                <line
                  x1={toSvgX(clampedX)}
                  y1={toSvgY(clampedY)}
                  x2={toSvgX(xTarget)}
                  y2={toSvgY(yTarget)}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={2.2}
                  markerEnd="url(#ch5-arrow-emerald)"
                />

                {/* Gradient vector ∇f */}
                {gradMag > 1e-6 && (
                  <line
                    x1={toSvgX(clampedX)}
                    y1={toSvgY(clampedY)}
                    x2={toSvgX(gradEndX)}
                    y2={toSvgY(gradEndY)}
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.4}
                    markerEnd="url(#ch5-arrow-blue)"
                  />
                )}

                <circle cx={toSvgX(clampedX)} cy={toSvgY(clampedY)} r={4.5} fill="var(--diagram-blue)" />
                <circle cx={toSvgX(xTarget)} cy={toSvgY(yTarget)} r={4} fill="var(--diagram-emerald)" />

                <text x={pad.left + plotW - 14} y={height - 8} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  {cfg.xLabel}
                </text>
                <text x={16} y={pad.top + 14} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  {cfg.yLabel}
                </text>
                <text x={toSvgX(gradEndX) + 6} y={toSvgY(gradEndY) - 4} fontSize={11.5} fill="var(--diagram-blue)" fontWeight={600}>
                  ∇f
                </text>
                <text x={toSvgX(xTarget) + 6} y={toSvgY(yTarget) + 12} fontSize={11.5} fill="var(--diagram-emerald)" fontWeight={600}>
                  (Δ{cfg.xLabel}, Δ{cfg.yLabel})
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Thermodynamic V-T state plane comparing path-dependent work along two routes"
                className="h-auto w-full select-none"
              >
                <defs>
                  <marker id="ch5-path-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-blue)" />
                  </marker>
                  <marker id="ch5-path-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-rose)" />
                  </marker>
                </defs>

                <rect x={60} y={36} width={500} height={224} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1} />

                {/* Enclosed cycle loop fill */}
                <rect
                  x={eToX(Math.min(v1, v2))}
                  y={eToY(Math.max(t1, t2))}
                  width={Math.abs(eToX(v2) - eToX(v1))}
                  height={Math.abs(eToY(t1) - eToY(t2))}
                  fill="var(--diagram-amber)"
                  fillOpacity={0.14}
                />

                {/* Path A: Isothermal then Isochoric */}
                <line x1={eToX(v1)} y1={eToY(t1)} x2={eToX(v2)} y2={eToY(t1)} stroke="var(--diagram-blue)" strokeWidth={2.5} markerEnd="url(#ch5-path-blue)" />
                <line x1={eToX(v2)} y1={eToY(t1)} x2={eToX(v2)} y2={eToY(t2)} stroke="var(--diagram-blue)" strokeWidth={2.5} markerEnd="url(#ch5-path-blue)" />

                {/* Path B: Isochoric then Isothermal */}
                <line x1={eToX(v1)} y1={eToY(t1)} x2={eToX(v1)} y2={eToY(t2)} stroke="var(--diagram-rose)" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#ch5-path-rose)" />
                <line x1={eToX(v1)} y1={eToY(t2)} x2={eToX(v2)} y2={eToY(t2)} stroke="var(--diagram-rose)" strokeWidth={2.5} strokeDasharray="6 3" markerEnd="url(#ch5-path-rose)" />

                <circle cx={eToX(v1)} cy={eToY(t1)} r={5} fill="var(--diagram-ink)" />
                <circle cx={eToX(v2)} cy={eToY(t2)} r={5} fill="var(--diagram-emerald)" />

                <text x={eToX(v1) + 8} y={eToY(t1) + 15} fontSize={11.5} fill="var(--diagram-ink)" fontWeight={600}>
                  State 1 ({v1.toFixed(1)}, {t1.toFixed(1)})
                </text>
                <text x={Math.min(460, eToX(v2) - 45)} y={eToY(t2) - 10} fontSize={11.5} fill="var(--diagram-emerald)" fontWeight={600}>
                  State 2 ({v2.toFixed(1)}, {t2.toFixed(1)})
                </text>
                <text x={545} y={280} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  V / V₁
                </text>
                <text x={18} y={50} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  T / T₁
                </text>
              </svg>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('differential')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'differential'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Total Differential
            </button>
            <button
              type="button"
              onClick={() => setMode('exactness')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'exactness'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Exact vs. Inexact
            </button>
          </div>

          {mode === 'differential' ? (
            <>
              <div>
                <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                  Surface Function
                </p>
                <div className="mt-2 grid grid-cols-3 gap-1.5">
                  {(Object.keys(PARTIAL_PRESETS) as PartialPresetId[]).map((key) => {
                    const p = PARTIAL_PRESETS[key];
                    const active = presetId === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setPresetId(key);
                          setX0(p.defaultX0);
                          setY0(p.defaultY0);
                        }}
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
                  <label htmlFor="p-x0" className="font-medium text-slate-700 dark:text-slate-200">
                    Base <KatexInline tex={cfg.xLabel} />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {clampedX.toFixed(2)}
                  </span>
                </div>
                <input
                  id="p-x0"
                  type="range"
                  min={cfg.xMin + 0.2}
                  max={cfg.xMax - 0.2}
                  step={0.05}
                  value={clampedX}
                  onChange={(e) => setX0(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="p-y0" className="font-medium text-slate-700 dark:text-slate-200">
                    Base <KatexInline tex={cfg.yLabel} />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {clampedY.toFixed(2)}
                  </span>
                </div>
                <input
                  id="p-y0"
                  type="range"
                  min={cfg.yMin + 0.2}
                  max={cfg.yMax - 0.2}
                  step={0.05}
                  value={clampedY}
                  onChange={(e) => setY0(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label htmlFor="p-dx" className="font-medium text-slate-700 dark:text-slate-200">
                      <KatexInline tex={`\\Delta ${cfg.xLabel}`} />
                    </label>
                    <span className="font-semibold tabular-nums">{actualDx.toFixed(2)}</span>
                  </div>
                  <input
                    id="p-dx"
                    type="range"
                    min={-0.6}
                    max={0.6}
                    step={0.05}
                    value={dxStep}
                    onChange={(e) => setDxStep(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label htmlFor="p-dy" className="font-medium text-slate-700 dark:text-slate-200">
                      <KatexInline tex={`\\Delta ${cfg.yLabel}`} />
                    </label>
                    <span className="font-semibold tabular-nums">{actualDy.toFixed(2)}</span>
                  </div>
                  <input
                    id="p-dy"
                    type="range"
                    min={-0.6}
                    max={0.6}
                    step={0.05}
                    value={dyStep}
                    onChange={(e) => setDyStep(parseFloat(e.target.value))}
                    className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[13px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Linear <KatexInline tex="df" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {linearDf >= 0 ? `+${linearDf.toFixed(4)}` : linearDf.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Exact <KatexInline tex="\Delta f" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {exactDelta >= 0 ? `+${exactDelta.toFixed(4)}` : exactDelta.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Error <KatexInline tex="|\Delta f - df|" /></span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {approxError.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ex-v2" className="font-medium text-slate-700 dark:text-slate-200">
                    Final Volume <KatexInline tex="V_2 / V_1" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {v2.toFixed(2)}
                  </span>
                </div>
                <input
                  id="ex-v2"
                  type="range"
                  min={1.2}
                  max={3.2}
                  step={0.05}
                  value={v2}
                  onChange={(e) => setV2(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ex-t2" className="font-medium text-slate-700 dark:text-slate-200">
                    Final Temp <KatexInline tex="T_2 / T_1" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {t2.toFixed(2)}
                  </span>
                </div>
                <input
                  id="ex-t2"
                  type="range"
                  min={1.1}
                  max={2.6}
                  step={0.05}
                  value={t2}
                  onChange={(e) => setT2(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>State <KatexInline tex="\Delta U / (RT_1)" /> (both)</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {deltaU.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>State <KatexInline tex="\Delta S / R" /> (both)</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {deltaS.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Path A <KatexInline tex="w_A,\; q_A" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {wA.toFixed(2)}, {qA.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Path B <KatexInline tex="w_B,\; q_B" /></span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">
                    {wB.toFixed(2)}, {qB.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-1.5 text-slate-700 dark:border-slate-700 dark:text-slate-200">
                  <span>Cycle <KatexInline tex="\oint \delta w" /></span>
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    <KatexInline tex={`${loopWork.toFixed(3)} \\neq 0`} />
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

function ChainRuleCyclicImplicitVisual() {
  const [mode, setMode] = useState<'cyclic' | 'polar-chain'>('cyclic');
  const [gasModel, setGasModel] = useState<'ideal' | 'vdw'>('vdw');
  const [vol, setVol] = useState(1.6);
  const [temp, setTemp] = useState(1.2);

  // Polar chain rule trajectory parameter t
  const [tParam, setTParam] = useState(1.1);

  // Dimensionless vdW constants a = 1.2, b = 0.35 (Tc = 8a/(27b) ≈ 1.016, Vc = 3b = 1.05)
  const aVdw = gasModel === 'vdw' ? 1.2 : 0;
  const bVdw = gasModel === 'vdw' ? 0.35 : 0;
  const pressureAt = (v: number, t: number) => t / (v - bVdw) - aVdw / (v * v);

  const pCurr = pressureAt(vol, temp);
  const dPdT_V = 1 / (vol - bVdw);
  const dPdV_T = -temp / Math.pow(vol - bVdw, 2) + (2 * aVdw) / Math.pow(vol, 3);
  const dVdP_T = Math.abs(dPdV_T) > 1e-6 ? 1 / dPdV_T : -9999;
  const dTdV_P = -dPdV_T / dPdT_V;
  const cyclicProd = dPdT_V * dTdV_P * dVdP_T;

  const pPlotW = 520;
  const pPlotH = 224;
  const vMin = 0.7;
  const vMax = 3.2;
  const pMin = 0.0;
  const pMax = 2.6;
  const pvX = (v: number) => 64 + ((v - vMin) / (vMax - vMin)) * pPlotW;
  const pvY = (p: number) => 256 - ((Math.max(pMin, Math.min(pMax, p)) - pMin) / (pMax - pMin)) * pPlotH;

  const isothermPaths = useMemo(() => {
    const temps = [Math.max(0.55, temp - 0.35), temp, temp + 0.35];
    return temps.map((tIso, idx) => {
      const pts: string[] = [];
      let drawing = false;
      for (let i = 0; i <= 90; i += 1) {
        const v = vMin + ((vMax - vMin) * i) / 90;
        if (v <= bVdw + 0.08) continue;
        const p = pressureAt(v, tIso);
        if (p >= pMin && p <= pMax) {
          pts.push(`${drawing ? 'L' : 'M'} ${pvX(v).toFixed(1)} ${pvY(p).toFixed(1)}`);
          drawing = true;
        } else {
          drawing = false;
        }
      }
      return { tIso, isCurrent: idx === 1, d: pts.join(' ') };
    });
  }, [temp, aVdw, bVdw]);

  // Mode 2: Polar Chain Rule along r(t) = 0.6 + 0.35t, theta(t) = 1.4t on f(x, y) = x^2 + 2y^2
  const rT = 0.6 + 0.35 * tParam;
  const thT = 1.4 * tParam;
  const drdt = 0.35;
  const dthdt = 1.4;
  const xT = rT * Math.cos(thT);
  const yT = rT * Math.sin(thT);
  const fVal = xT * xT + 2 * yT * yT;
  const fr = 2 * rT * (1 + Math.sin(thT) * Math.sin(thT));
  const fth = 2 * rT * rT * Math.sin(thT) * Math.cos(thT);
  const dfdt = fr * drdt + fth * dthdt;

  const cScale = 64;
  const cCx = 310;
  const cCy = 148;
  const spiralPath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const tt = (2.8 * i) / 80;
      const rr = 0.6 + 0.35 * tt;
      const th = 1.4 * tt;
      const xx = cCx + rr * Math.cos(th) * cScale;
      const yy = cCy - rr * Math.sin(th) * cScale;
      pts.push(`${i === 0 ? 'M' : 'L'} ${xx.toFixed(1)} ${yy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, []);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Implicit Cyclic Rule &amp; Polar Chain Rule
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'cyclic' ? (
              <KatexInline tex="\left(\dfrac{\partial P}{\partial T}\right)_V \left(\dfrac{\partial T}{\partial V}\right)_P \left(\dfrac{\partial V}{\partial P}\right)_T = -1" />
            ) : (
              <KatexInline tex="\dfrac{df}{dt} = f_r r'(t) + f_\theta \theta'(t)" />
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'cyclic'
                ? gasModel === 'vdw'
                  ? String.raw`\left(P + \dfrac{a}{V^2}\right)(V - b) = RT \qquad (a = 1.2,\; b = 0.35,\; T_c \approx 1.02)`
                  : String.raw`P V = R T \qquad (\text{Ideal Gas}, \; R = 1)`
                : String.raw`f(x, y) = x^2 + 2y^2 = r^2(1 + \sin^2\theta), \qquad r(t) = 0.6 + 0.35t,\; \theta(t) = 1.4t`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'cyclic' ? (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Pressure-volume isotherms with tangent slope at selected state point"
                className="h-auto w-full select-none"
              >
                <rect x={64} y={32} width={pPlotW} height={pPlotH} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1} />

                {/* Constant-V and Constant-P guide lines */}
                <line x1={pvX(vol)} y1={32} x2={pvX(vol)} y2={256} stroke="var(--diagram-amber)" strokeWidth={1.3} strokeDasharray="4 4" />
                {pCurr >= pMin && pCurr <= pMax && (
                  <line x1={64} y1={pvY(pCurr)} x2={584} y2={pvY(pCurr)} stroke="var(--diagram-emerald)" strokeWidth={1.3} strokeDasharray="4 4" />
                )}

                {isothermPaths.map((iso) => (
                  <path
                    key={iso.tIso}
                    d={iso.d}
                    fill="none"
                    stroke={iso.isCurrent ? 'var(--diagram-blue)' : 'var(--diagram-faint)'}
                    strokeWidth={iso.isCurrent ? 2.6 : 1.3}
                    strokeDasharray={iso.isCurrent ? undefined : '5 4'}
                  />
                ))}

                {/* Isotherm tangent line at (V, P) */}
                {pCurr >= pMin && pCurr <= pMax && (
                  <line
                    x1={pvX(Math.max(vMin, vol - 0.45))}
                    y1={pvY(pCurr + dPdV_T * (Math.max(vMin, vol - 0.45) - vol))}
                    x2={pvX(Math.min(vMax, vol + 0.45))}
                    y2={pvY(pCurr + dPdV_T * (Math.min(vMax, vol + 0.45) - vol))}
                    stroke="var(--diagram-rose)"
                    strokeWidth={2}
                  />
                )}

                {pCurr >= pMin && pCurr <= pMax && (
                  <circle cx={pvX(vol)} cy={pvY(pCurr)} r={5} fill="var(--diagram-blue)" />
                )}

                <text x={560} y={278} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  V
                </text>
                <text x={32} y={44} fontSize={12} fill="var(--diagram-muted)" fontWeight={600}>
                  P
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Elliptic contours of f(x,y) crossed by outward polar spiral trajectory"
                className="h-auto w-full select-none"
              >
                <line x1={60} y1={cCy} x2={560} y2={cCy} stroke="var(--diagram-faint)" strokeWidth={1} />
                <line x1={cCx} y1={20} x2={cCx} y2={276} stroke="var(--diagram-faint)" strokeWidth={1} />

                {[0.8, 1.8, 3.2, 5.0].map((lv) => (
                  <ellipse
                    key={lv}
                    cx={cCx}
                    cy={cCy}
                    rx={Math.sqrt(lv) * cScale}
                    ry={Math.sqrt(lv / 2) * cScale}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.15}
                  />
                ))}

                <path d={spiralPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
                <line
                  x1={cCx}
                  y1={cCy}
                  x2={cCx + xT * cScale}
                  y2={cCy - yT * cScale}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.7}
                  strokeDasharray="4 3"
                />
                <circle cx={cCx + xT * cScale} cy={cCy - yT * cScale} r={5} fill="var(--diagram-rose)" />
              </svg>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('cyclic')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'cyclic'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Cyclic Identity
            </button>
            <button
              type="button"
              onClick={() => setMode('polar-chain')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'polar-chain'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Polar Chain Rule
            </button>
          </div>

          {mode === 'cyclic' ? (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(['ideal', 'vdw'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setGasModel(m)}
                    className={`rounded-lg border px-2 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                      gasModel === m
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {m === 'ideal' ? 'Ideal Gas' : 'van der Waals'}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="cyc-v" className="font-medium text-slate-700 dark:text-slate-200">
                    Volume <KatexInline tex="V" />
                  </label>
                  <span className="font-semibold tabular-nums">{vol.toFixed(2)}</span>
                </div>
                <input
                  id="cyc-v"
                  type="range"
                  min={0.8}
                  max={3.0}
                  step={0.05}
                  value={vol}
                  onChange={(e) => setVol(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="cyc-t" className="font-medium text-slate-700 dark:text-slate-200">
                    Temperature <KatexInline tex="T" />
                  </label>
                  <span className="font-semibold tabular-nums">{temp.toFixed(2)}</span>
                </div>
                <input
                  id="cyc-t"
                  type="range"
                  min={0.75}
                  max={2.2}
                  step={0.05}
                  value={temp}
                  onChange={(e) => setTemp(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="(\partial P/\partial T)_V" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {dPdT_V.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="(\partial T/\partial V)_P" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {dTdV_P.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="(\partial V/\partial P)_T" /></span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">
                    {dVdP_T.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-1.5 text-slate-800 dark:border-slate-700 dark:text-slate-100">
                  <span>Cyclic Product</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {cyclicProd.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="pol-t" className="font-medium text-slate-700 dark:text-slate-200">
                    Parameter <KatexInline tex="t" />
                  </label>
                  <span className="font-semibold tabular-nums">{tParam.toFixed(2)}</span>
                </div>
                <input
                  id="pol-t"
                  type="range"
                  min={0}
                  max={2.6}
                  step={0.05}
                  value={tParam}
                  onChange={(e) => setTParam(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="r(t),\; \theta(t)" /></span>
                  <span className="font-semibold">{rT.toFixed(2)}, {thT.toFixed(2)} rad</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="f(x(t), y(t))" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{fVal.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Radial term <KatexInline tex="f_r r'" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{(fr * drdt).toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Angular term <KatexInline tex="f_\theta \theta'" /></span>
                  <span className="font-semibold text-amber-700 dark:text-amber-400">{(fth * dthdt).toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between border-t border-slate-200/70 pt-1.5 text-slate-800 dark:border-slate-700 dark:text-slate-100">
                  <span>Total <KatexInline tex="df/dt" /></span>
                  <span className="font-bold">{dfdt.toFixed(3)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type JacobianMapId = 'polar' | 'parabolic' | 'shear';

interface JacobianMapConfig {
  id: JacobianMapId;
  labelTex: string;
  formulaTex: string;
  uLabel: string;
  vLabel: string;
  uMin: number;
  uMax: number;
  vMin: number;
  vMax: number;
  defaultU: number;
  defaultV: number;
  map: (u: number, v: number) => { x: number; y: number };
  detJ: (u: number, v: number) => number;
  duVec: (u: number, v: number) => { x: number; y: number };
  dvVec: (u: number, v: number) => { x: number; y: number };
}

const JACOBIAN_MAPS: Record<JacobianMapId, JacobianMapConfig> = {
  polar: {
    id: 'polar',
    labelTex: String.raw`\text{Polar}`,
    formulaTex: String.raw`x = r\cos\theta,\quad y = r\sin\theta \implies \dfrac{\partial(x,y)}{\partial(r,\theta)} = r`,
    uLabel: 'r',
    vLabel: String.raw`\theta`,
    uMin: 0.4,
    uMax: 1.9,
    vMin: 0.2,
    vMax: 2.6,
    defaultU: 1.2,
    defaultV: 0.85,
    map: (r, th) => ({ x: r * Math.cos(th), y: r * Math.sin(th) }),
    detJ: (r) => r,
    duVec: (_r, th) => ({ x: Math.cos(th), y: Math.sin(th) }),
    dvVec: (r, th) => ({ x: -r * Math.sin(th), y: r * Math.cos(th) }),
  },
  parabolic: {
    id: 'parabolic',
    labelTex: String.raw`\text{Parabolic}`,
    formulaTex: String.raw`x = \dfrac{1}{2}(u^2 - v^2),\quad y = uv \implies \dfrac{\partial(x,y)}{\partial(u,v)} = u^2 + v^2`,
    uLabel: 'u',
    vLabel: 'v',
    uMin: 0.4,
    uMax: 1.7,
    vMin: 0.3,
    vMax: 1.6,
    defaultU: 1.05,
    defaultV: 0.8,
    map: (u, v) => ({ x: 0.5 * (u * u - v * v), y: u * v }),
    detJ: (u, v) => u * u + v * v,
    duVec: (u, v) => ({ x: u, y: v }),
    dvVec: (u, v) => ({ x: -v, y: u }),
  },
  shear: {
    id: 'shear',
    labelTex: String.raw`\text{Linear}`,
    formulaTex: String.raw`x = u + 0.6v,\quad y = 0.2u + 1.1v \implies \dfrac{\partial(x,y)}{\partial(u,v)} = 0.98`,
    uLabel: 'u',
    vLabel: 'v',
    uMin: -0.8,
    uMax: 1.2,
    vMin: -0.8,
    vMax: 1.2,
    defaultU: 0.3,
    defaultV: 0.4,
    map: (u, v) => ({ x: u + 0.6 * v, y: 0.2 * u + 1.1 * v }),
    detJ: () => 1.1 - 0.12,
    duVec: () => ({ x: 1, y: 0.2 }),
    dvVec: () => ({ x: 0.6, y: 1.1 }),
  },
};

function JacobianAreaThermoVisual() {
  const [mode, setMode] = useState<'geometry' | 'thermo'>('geometry');
  const [mapId, setMapId] = useState<JacobianMapId>('polar');
  const [u0, setU0] = useState(1.2);
  const [v0, setV0] = useState(0.85);
  const [cellStep, setCellStep] = useState(0.32);

  // Thermodynamic Jacobian mode state (vdW with a=1.2, b=0.35, Cv=1.5R)
  const [thermoTemp, setThermoTemp] = useState(1.4);
  const [thermoVol, setThermoVol] = useState(1.8);

  const cfg = JACOBIAN_MAPS[mapId];
  const uVal = Math.max(cfg.uMin, Math.min(cfg.uMax, u0));
  const vVal = Math.max(cfg.vMin, Math.min(cfg.vMax, v0));
  const detJ = cfg.detJ(uVal, vVal);
  const paramArea = cellStep * cellStep;
  const approxMappedArea = Math.abs(detJ) * paramArea;

  const p00 = cfg.map(uVal, vVal);
  const eU = cfg.duVec(uVal, vVal);
  const eV = cfg.dvVec(uVal, vVal);

  const scale = 68;
  const cx = 315;
  const cy = 190;
  const toX = (x: number) => cx + x * scale;
  const toY = (y: number) => cy - y * scale;

  const { gridPaths, cellPolygonPath } = useMemo(() => {
    const lines: string[] = [];
    const uLines = 5;
    const vLines = 5;
    for (let i = 0; i <= uLines; i += 1) {
      const uu = cfg.uMin + ((cfg.uMax - cfg.uMin) * i) / uLines;
      const pts: string[] = [];
      for (let j = 0; j <= 36; j += 1) {
        const vv = cfg.vMin + ((cfg.vMax - cfg.vMin) * j) / 36;
        const p = cfg.map(uu, vv);
        pts.push(`${j === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
      }
      lines.push(pts.join(' '));
    }
    for (let j = 0; j <= vLines; j += 1) {
      const vv = cfg.vMin + ((cfg.vMax - cfg.vMin) * j) / vLines;
      const pts: string[] = [];
      for (let i = 0; i <= 36; i += 1) {
        const uu = cfg.uMin + ((cfg.uMax - cfg.uMin) * i) / 36;
        const p = cfg.map(uu, vv);
        pts.push(`${i === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
      }
      lines.push(pts.join(' '));
    }

    const cellPts: string[] = [];
    const seg = 12;
    for (let i = 0; i <= seg; i += 1) {
      const p = cfg.map(uVal + (cellStep * i) / seg, vVal);
      cellPts.push(`${i === 0 ? 'M' : 'L'} ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
    }
    for (let j = 1; j <= seg; j += 1) {
      const p = cfg.map(uVal + cellStep, vVal + (cellStep * j) / seg);
      cellPts.push(`L ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
    }
    for (let i = seg - 1; i >= 0; i -= 1) {
      const p = cfg.map(uVal + (cellStep * i) / seg, vVal + cellStep);
      cellPts.push(`L ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
    }
    for (let j = seg - 1; j >= 0; j -= 1) {
      const p = cfg.map(uVal, vVal + (cellStep * j) / seg);
      cellPts.push(`L ${toX(p.x).toFixed(1)} ${toY(p.y).toFixed(1)}`);
    }
    cellPts.push('Z');
    return { gridPaths: lines, cellPolygonPath: cellPts.join(' ') };
  }, [cfg, uVal, vVal, cellStep]);

  // Mode 2: van der Waals Cp - Cv (a = 1.2, b = 0.35, R = 1, Cv = 1.5)
  const aVdw = 1.2;
  const bVdw = 0.35;
  const dPdT = 1 / (thermoVol - bVdw);
  const dPdV = -thermoTemp / Math.pow(thermoVol - bVdw, 2) + (2 * aVdw) / Math.pow(thermoVol, 3);
  const stable = dPdV < -1e-4;
  const dVdT = stable ? -dPdT / dPdV : Infinity;
  const cpMinusCv = stable ? -thermoTemp * dVdT * dVdT * dPdV : Infinity;
  const cv = 1.5;
  const cp = stable ? cv + cpMinusCv : Infinity;
  const gammaRatio = stable ? cp / cv : Infinity;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Jacobian Area Distortion &amp; Heat Capacity Difference
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'geometry' ? (
              <KatexInline tex={`dA = |J|\\,d${cfg.uLabel}\\,d${cfg.vLabel}`} />
            ) : (
              <KatexInline tex="C_P - C_V = -T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T}" />
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'geometry'
                ? cfg.formulaTex
                : String.raw`C_P - C_V = \dfrac{T V \alpha^2}{\kappa_T}, \qquad \dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} \qquad (\text{vdW: } a=1.2,\; b=0.35,\; C_V=\dfrac{3}{2}R)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'geometry' ? (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Curvilinear coordinate grid showing Jacobian-scaled area cell and tangent basis vectors"
                className="h-auto w-full select-none"
              >
                <defs>
                  <marker id="ch5-jac-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-blue)" />
                  </marker>
                  <marker id="ch5-jac-rose" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-rose)" />
                  </marker>
                </defs>

                <line x1={30} y1={cy} x2={590} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1} />
                <line x1={cx} y1={16} x2={cx} y2={280} stroke="var(--diagram-faint)" strokeWidth={1} />

                {gridPaths.map((d, idx) => (
                  <path key={idx} d={d} fill="none" stroke="var(--diagram-faint)" strokeWidth={1} strokeOpacity={0.65} />
                ))}

                <path
                  d={cellPolygonPath}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.28}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={2}
                />

                <line
                  x1={toX(p00.x)}
                  y1={toY(p00.y)}
                  x2={toX(p00.x + eU.x * cellStep)}
                  y2={toY(p00.y + eU.y * cellStep)}
                  stroke="var(--diagram-blue)"
                  strokeWidth={2.4}
                  markerEnd="url(#ch5-jac-blue)"
                />
                <line
                  x1={toX(p00.x)}
                  y1={toY(p00.y)}
                  x2={toX(p00.x + eV.x * cellStep)}
                  y2={toY(p00.y + eV.y * cellStep)}
                  stroke="var(--diagram-rose)"
                  strokeWidth={2.4}
                  markerEnd="url(#ch5-jac-rose)"
                />
                <circle cx={toX(p00.x)} cy={toY(p00.y)} r={4.5} fill="var(--diagram-ink)" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Comparison bar chart of Cv, Cp - Cv, and Cp versus ideal gas baseline"
                className="h-auto w-full select-none"
              >
                <rect x={54} y={32} width={520} height={220} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1} />
                {(() => {
                  const maxBar = Math.max(4.0, stable ? cp + 0.5 : 4.0);
                  const barY = (val: number) => 252 - (Math.min(val, maxBar) / maxBar) * 196;
                  const bars = [
                    { label: 'C_V / R', val: cv, color: 'var(--diagram-blue)', x: 115 },
                    { label: '(C_P − C_V) / R', val: stable ? cpMinusCv : maxBar, color: 'var(--diagram-emerald)', x: 255 },
                    { label: 'C_P / R', val: stable ? cp : maxBar, color: 'var(--diagram-amber)', x: 395 },
                  ];
                  const idealCpY = barY(2.5);
                  return (
                    <>
                      <line x1={54} y1={idealCpY} x2={574} y2={idealCpY} stroke="var(--diagram-faint)" strokeWidth={1.3} strokeDasharray="5 4" />
                      <text x={445} y={idealCpY - 6} fontSize={11} fill="var(--diagram-muted)" fontWeight={600}>
                        Ideal C_P/R = 2.50
                      </text>
                      {bars.map((b) => {
                        const topY = barY(b.val);
                        const h = 252 - topY;
                        return (
                          <g key={b.label}>
                            <rect x={b.x} y={topY} width={74} height={h} fill={b.color} fillOpacity={0.28} stroke={b.color} strokeWidth={2} />
                            <text x={b.x + 37} y={topY - 8} textAnchor="middle" fontSize={12} fill="var(--diagram-ink)" fontWeight={700}>
                              {stable ? b.val.toFixed(3) : '∞'}
                            </text>
                            <text x={b.x + 37} y={272} textAnchor="middle" fontSize={11.5} fill="var(--diagram-muted)" fontWeight={600}>
                              {b.label}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}
              </svg>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('geometry')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'geometry'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Grid Distortion
            </button>
            <button
              type="button"
              onClick={() => setMode('thermo')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'thermo'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Heat Capacities
            </button>
          </div>

          {mode === 'geometry' ? (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(JACOBIAN_MAPS) as JacobianMapId[]).map((key) => {
                  const p = JACOBIAN_MAPS[key];
                  const active = mapId === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setMapId(key);
                        setU0(p.defaultU);
                        setV0(p.defaultV);
                      }}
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

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="jac-u" className="font-medium text-slate-700 dark:text-slate-200">
                    Coordinate <KatexInline tex={cfg.uLabel} />
                  </label>
                  <span className="font-semibold tabular-nums">{uVal.toFixed(2)}</span>
                </div>
                <input
                  id="jac-u"
                  type="range"
                  min={cfg.uMin}
                  max={cfg.uMax}
                  step={0.05}
                  value={uVal}
                  onChange={(e) => setU0(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="jac-v" className="font-medium text-slate-700 dark:text-slate-200">
                    Coordinate <KatexInline tex={cfg.vLabel} />
                  </label>
                  <span className="font-semibold tabular-nums">{vVal.toFixed(2)}</span>
                </div>
                <input
                  id="jac-v"
                  type="range"
                  min={cfg.vMin}
                  max={cfg.vMax}
                  step={0.05}
                  value={vVal}
                  onChange={(e) => setV0(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="jac-step" className="font-medium text-slate-700 dark:text-slate-200">
                    Cell Side <KatexInline tex={`\\Delta ${cfg.uLabel} = \\Delta ${cfg.vLabel}`} />
                  </label>
                  <span className="font-semibold tabular-nums">{cellStep.toFixed(2)}</span>
                </div>
                <input
                  id="jac-step"
                  type="range"
                  min={0.14}
                  max={0.45}
                  step={0.02}
                  value={cellStep}
                  onChange={(e) => setCellStep(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Jacobian <KatexInline tex="|\det J|" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {Math.abs(detJ).toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Parameter area</span>
                  <span className="font-semibold">{paramArea.toFixed(4)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Scaled <KatexInline tex="|\det J|\Delta A" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {approxMappedArea.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="th-t" className="font-medium text-slate-700 dark:text-slate-200">
                    Temperature <KatexInline tex="T" />
                  </label>
                  <span className="font-semibold tabular-nums">{thermoTemp.toFixed(2)}</span>
                </div>
                <input
                  id="th-t"
                  type="range"
                  min={0.9}
                  max={2.4}
                  step={0.05}
                  value={thermoTemp}
                  onChange={(e) => setThermoTemp(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="th-v" className="font-medium text-slate-700 dark:text-slate-200">
                    Molar Volume <KatexInline tex="V_m" />
                  </label>
                  <span className="font-semibold tabular-nums">{thermoVol.toFixed(2)}</span>
                </div>
                <input
                  id="th-v"
                  type="range"
                  min={0.95}
                  max={3.0}
                  step={0.05}
                  value={thermoVol}
                  onChange={(e) => setThermoVol(parseFloat(e.target.value))}
                  className="mt-2 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="(C_P - C_V)/R" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {stable ? cpMinusCv.toFixed(4) : 'Unstable'}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="\gamma = \kappa_T / \kappa_S" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {stable ? gammaRatio.toFixed(4) : '-'}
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

type PesPresetId = 'double-well' | 'cubic' | 'saddle';

interface PesPresetConfig {
  id: PesPresetId;
  labelTex: string;
  formulaTex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  levels: number[];
  f: (x: number, y: number) => number;
  fx: (x: number, y: number) => number;
  fy: (x: number, y: number) => number;
  fxx: (x: number, y: number) => number;
  fxy: (x: number, y: number) => number;
  fyy: (x: number, y: number) => number;
  markers: Array<{ x: number; y: number; kind: 'min' | 'saddle'; label: string }>;
}

const PES_PRESETS: Record<PesPresetId, PesPresetConfig> = {
  'double-well': {
    id: 'double-well',
    labelTex: String.raw`\text{Double Well}`,
    formulaTex: String.raw`V(x,y) = x^4 - 2x^2 + 2y^2 - 2xy`,
    xMin: -1.8,
    xMax: 1.8,
    yMin: -1.4,
    yMax: 1.4,
    levels: [-1.4, -1.0, -0.5, 0.0, 0.6, 1.5, 2.8],
    f: (x, y) => Math.pow(x, 4) - 2 * x * x + 2 * y * y - 2 * x * y,
    fx: (x, y) => 4 * x * x * x - 4 * x - 2 * y,
    fy: (x, y) => 4 * y - 2 * x,
    fxx: (x) => 12 * x * x - 4,
    fxy: () => -2,
    fyy: () => 4,
    markers: [
      { x: 0, y: 0, kind: 'saddle', label: 'TS (0,0)' },
      { x: Math.sqrt(5) / 2, y: Math.sqrt(5) / 4, kind: 'min', label: 'Well +' },
      { x: -Math.sqrt(5) / 2, y: -Math.sqrt(5) / 4, kind: 'min', label: 'Well −' },
    ],
  },
  cubic: {
    id: 'cubic',
    labelTex: String.raw`\text{Cubic}`,
    formulaTex: String.raw`f(x,y) = x^3 + y^3 - 3xy`,
    xMin: -1.2,
    xMax: 1.9,
    yMin: -1.2,
    yMax: 1.9,
    levels: [-0.95, -0.7, -0.35, 0.0, 0.5, 1.4, 2.6],
    f: (x, y) => x * x * x + y * y * y - 3 * x * y,
    fx: (x, y) => 3 * x * x - 3 * y,
    fy: (x, y) => 3 * y * y - 3 * x,
    fxx: (x) => 6 * x,
    fxy: () => -3,
    fyy: (_x, y) => 6 * y,
    markers: [
      { x: 0, y: 0, kind: 'saddle', label: 'Saddle (0,0)' },
      { x: 1, y: 1, kind: 'min', label: 'Min (1,1)' },
    ],
  },
  saddle: {
    id: 'saddle',
    labelTex: String.raw`x^2 - y^2`,
    formulaTex: String.raw`f(x,y) = x^2 - y^2`,
    xMin: -1.6,
    xMax: 1.6,
    yMin: -1.6,
    yMax: 1.6,
    levels: [-1.6, -0.9, -0.35, 0.0, 0.35, 0.9, 1.6],
    f: (x, y) => x * x - y * y,
    fx: (x) => 2 * x,
    fy: (_x, y) => -2 * y,
    fxx: () => 2,
    fxy: () => 0,
    fyy: () => -2,
    markers: [{ x: 0, y: 0, kind: 'saddle', label: 'Saddle (0,0)' }],
  },
};

function HessianLagrangeVisual() {
  const [mode, setMode] = useState<'lagrange' | 'hessian'>('lagrange');
  const [lagPreset, setLagPreset] = useState<'product' | 'linear'>('product');
  const [angleDeg, setAngleDeg] = useState(30);
  const [radiusR, setRadiusR] = useState(1.2);

  const [pesId, setPesId] = useState<PesPresetId>('double-well');
  const [probeX, setProbeX] = useState(0.0);
  const [probeY, setProbeY] = useState(0.0);

  // Mode 1: Lagrange multiplier along x^2 + y^2 = R^2
  const theta = (angleDeg * Math.PI) / 180;
  const px = radiusR * Math.cos(theta);
  const py = radiusR * Math.sin(theta);
  const fObj = lagPreset === 'product' ? px * py : 2 * px + py;
  const gradFx = lagPreset === 'product' ? py : 2;
  const gradFy = lagPreset === 'product' ? px : 1;
  const gradGx = 2 * px;
  const gradGy = 2 * py;
  const normF = Math.hypot(gradFx, gradFy);
  const normG = Math.hypot(gradGx, gradGy);
  const cosAlign = normF > 1e-8 && normG > 1e-8 ? (gradFx * gradGx + gradFy * gradGy) / (normF * normG) : 0;
  const lambdaEst = normG > 1e-8 ? (gradFx * gradGx + gradFy * gradGy) / (gradGx * gradGx + gradGy * gradGy) : 0;
  const isTangent = Math.abs(Math.abs(cosAlign) - 1) < 0.015;

  const lCx = 310;
  const lCy = 148;
  const lScale = 64;
  const toLx = (x: number) => lCx + x * lScale;
  const toLy = (y: number) => lCy - y * lScale;

  // Mode 2: Hessian PES
  const pes = PES_PRESETS[pesId];
  const vx = Math.max(pes.xMin + 0.05, Math.min(pes.xMax - 0.05, probeX));
  const vy = Math.max(pes.yMin + 0.05, Math.min(pes.yMax - 0.05, probeY));
  const h11 = pes.fxx(vx, vy);
  const h12 = pes.fxy(vx, vy);
  const h22 = pes.fyy(vx, vy);
  const detH = h11 * h22 - h12 * h12;
  const trH = h11 + h22;
  const disc = Math.sqrt(Math.max(0, trH * trH - 4 * detH));
  const lam1 = 0.5 * (trH + disc);
  const lam2 = 0.5 * (trH - disc);
  const gradNorm = Math.hypot(pes.fx(vx, vy), pes.fy(vx, vy));
  const hessLabel =
    detH < -1e-4
      ? 'Saddle Point (Transition State)'
      : detH > 1e-4 && h11 > 0
      ? 'Concave Up (Well / Minimum)'
      : 'Concave Down (Peak)';

  const hPad = { top: 20, right: 24, bottom: 28, left: 44 };
  const hPlotW = 620 - hPad.left - hPad.right;
  const hPlotH = 296 - hPad.top - hPad.bottom;
  const toHx = (x: number) => hPad.left + ((x - pes.xMin) / (pes.xMax - pes.xMin)) * hPlotW;
  const toHy = (y: number) => hPad.top + (1 - (y - pes.yMin) / (pes.yMax - pes.yMin)) * hPlotH;

  const pesContours = useMemo(
    () =>
      pes.levels.map((lv) => ({
        lv,
        d: buildContourPathForLevel(
          pes.f,
          lv,
          pes.xMin,
          pes.xMax,
          pes.yMin,
          pes.yMax,
          toHx,
          toHy
        ),
      })),
    [pes]
  );

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Lagrange Multipliers &amp; Hessian Potential Energy Surfaces
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'lagrange' ? (
              <KatexInline tex="\nabla f = \lambda \nabla g" />
            ) : (
              <KatexInline tex="D = f_{xx}f_{yy} - f_{xy}^2 = \lambda_1\lambda_2" />
            )}
          </span>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'lagrange'
                ? lagPreset === 'product'
                  ? String.raw`\text{Extremize } f(x, y) = xy \quad \text{subject to } g(x, y) = x^2 + y^2 = R^2`
                  : String.raw`\text{Extremize } f(x, y) = 2x + y \quad \text{subject to } g(x, y) = x^2 + y^2 = R^2`
                : pes.formulaTex
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'lagrange' ? (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="Lagrange multiplier tangency between objective level curve and constraint circle"
                className="h-auto w-full select-none"
              >
                <defs>
                  <marker id="ch5-lag-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-blue)" />
                  </marker>
                  <marker id="ch5-lag-emerald" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                    <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--diagram-emerald)" />
                  </marker>
                </defs>

                <line x1={80} y1={lCy} x2={540} y2={lCy} stroke="var(--diagram-faint)" strokeWidth={1} />
                <line x1={lCx} y1={18} x2={lCx} y2={278} stroke="var(--diagram-faint)" strokeWidth={1} />

                {/* Objective contour through current point (px, py) */}
                {lagPreset === 'product' ? (
                  [-1.2, -0.5, 0.5, 1.2].map((c) => {
                    const ptsPos: string[] = [];
                    const ptsNeg: string[] = [];
                    for (let i = 0; i <= 40; i += 1) {
                      const xx = 0.22 + (1.8 * i) / 40;
                      const yy = c / xx;
                      if (Math.abs(yy) <= 2.1) {
                        ptsPos.push(`${ptsPos.length === 0 ? 'M' : 'L'} ${toLx(xx).toFixed(1)} ${toLy(yy).toFixed(1)}`);
                        ptsNeg.push(`${ptsNeg.length === 0 ? 'M' : 'L'} ${toLx(-xx).toFixed(1)} ${toLy(-yy).toFixed(1)}`);
                      }
                    }
                    return (
                      <g key={c}>
                        <path d={ptsPos.join(' ')} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.1} />
                        <path d={ptsNeg.join(' ')} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.1} />
                      </g>
                    );
                  })
                ) : (
                  [-2.5, -1.2, 0, 1.2, 2.5].map((c) => (
                    <line
                      key={c}
                      x1={toLx(-2)}
                      y1={toLy(c + 4)}
                      x2={toLx(2)}
                      y2={toLy(c - 4)}
                      stroke="var(--diagram-faint)"
                      strokeWidth={1.1}
                    />
                  ))
                )}

                {/* Constraint circle x^2 + y^2 = R^2 */}
                <circle
                  cx={lCx}
                  cy={lCy}
                  r={radiusR * lScale}
                  fill="none"
                  stroke="var(--diagram-emerald)"
                  strokeWidth={2.4}
                />

                {/* Gradient arrows */}
                {(() => {
                  const sF = normF > 1e-6 ? 0.55 / normF : 0;
                  const sG = normG > 1e-6 ? 0.55 / normG : 0;
                  return (
                    <>
                      <line
                        x1={toLx(px)}
                        y1={toLy(py)}
                        x2={toLx(px + gradFx * sF)}
                        y2={toLy(py + gradFy * sF)}
                        stroke="var(--diagram-blue)"
                        strokeWidth={2.5}
                        markerEnd="url(#ch5-lag-blue)"
                      />
                      <line
                        x1={toLx(px)}
                        y1={toLy(py)}
                        x2={toLx(px + gradGx * sG)}
                        y2={toLy(py + gradGy * sG)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth={2.2}
                        markerEnd="url(#ch5-lag-emerald)"
                      />
                    </>
                  );
                })()}

                <circle cx={toLx(px)} cy={toLy(py)} r={5} fill={isTangent ? 'var(--diagram-rose)' : 'var(--diagram-ink)'} />

                <text x={toLx(px) + 8} y={toLy(py) - 8} fontSize={11.5} fill="var(--diagram-ink)" fontWeight={600}>
                  ({px.toFixed(2)}, {py.toFixed(2)})
                </text>
              </svg>
            ) : (
              <svg
                viewBox="0 0 620 296"
                role="img"
                aria-label="2D potential energy surface contour map showing minima and transition-state saddle"
                className="h-auto w-full select-none"
              >
                <rect x={hPad.left} y={hPad.top} width={hPlotW} height={hPlotH} fill="var(--diagram-surface)" stroke="var(--diagram-border)" strokeWidth={1} />

                {pesContours.map((c) => (
                  <path
                    key={c.lv}
                    d={c.d}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                    strokeOpacity={0.8}
                  />
                ))}

                {pes.markers.map((m) => (
                  <g key={m.label}>
                    <circle
                      cx={toHx(m.x)}
                      cy={toHy(m.y)}
                      r={5}
                      fill={m.kind === 'min' ? 'var(--diagram-emerald)' : 'var(--diagram-rose)'}
                    />
                    <text
                      x={toHx(m.x) + 7}
                      y={toHy(m.y) - 6}
                      fontSize={11}
                      fill={m.kind === 'min' ? 'var(--diagram-emerald)' : 'var(--diagram-rose)'}
                      fontWeight={700}
                    >
                      {m.label}
                    </text>
                  </g>
                ))}

                <circle
                  cx={toHx(vx)}
                  cy={toHy(vy)}
                  r={6.5}
                  fill="none"
                  stroke="var(--diagram-blue)"
                  strokeWidth={2.2}
                />
              </svg>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('lagrange')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'lagrange'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Lagrange Tangency
            </button>
            <button
              type="button"
              onClick={() => setMode('hessian')}
              className={`rounded-md px-2.5 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
                mode === 'hessian'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Hessian PES
            </button>
          </div>

          {mode === 'lagrange' ? (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(['product', 'linear'] as const).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setLagPreset(k)}
                    className={`rounded-lg border px-2 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                      lagPreset === k
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <KatexInline tex={k === 'product' ? 'f = xy' : 'f = 2x + y'} />
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="lag-ang" className="font-medium text-slate-700 dark:text-slate-200">
                    Angle <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold tabular-nums">{angleDeg}°</span>
                </div>
                <input
                  id="lag-ang"
                  type="range"
                  min={0}
                  max={360}
                  step={1}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="lag-rad" className="font-medium text-slate-700 dark:text-slate-200">
                    Radius <KatexInline tex="R" />
                  </label>
                  <span className="font-semibold tabular-nums">{radiusR.toFixed(2)}</span>
                </div>
                <input
                  id="lag-rad"
                  type="range"
                  min={0.7}
                  max={1.7}
                  step={0.05}
                  value={radiusR}
                  onChange={(e) => setRadiusR(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Objective <KatexInline tex="f(x,y)" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{fObj.toFixed(4)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="\cos\angle(\nabla f, \nabla g)" /></span>
                  <span className={`font-semibold ${isTangent ? 'text-rose-700 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100'}`}>
                    {cosAlign.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Multiplier <KatexInline tex="\lambda" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {lambdaEst.toFixed(3)}
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5">
                {(Object.keys(PES_PRESETS) as PesPresetId[]).map((key) => {
                  const p = PES_PRESETS[key];
                  const active = pesId === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setPesId(key);
                        setProbeX(0);
                        setProbeY(0);
                      }}
                      className={`rounded-lg border px-1.5 py-1.5 text-center text-[11px] font-semibold transition-colors cursor-pointer ${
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

              <div className="flex flex-wrap gap-1.5">
                {pes.markers.map((m) => (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() => {
                      setProbeX(m.x);
                      setProbeY(m.y);
                    }}
                    className="rounded-md border border-slate-200 bg-white px-2 py-1 text-[11.5px] font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Snap {m.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label htmlFor="pes-x" className="font-medium text-slate-700 dark:text-slate-200">
                      <KatexInline tex="x" />
                    </label>
                    <span className="font-semibold tabular-nums">{vx.toFixed(2)}</span>
                  </div>
                  <input
                    id="pes-x"
                    type="range"
                    min={pes.xMin + 0.1}
                    max={pes.xMax - 0.1}
                    step={0.04}
                    value={vx}
                    onChange={(e) => setProbeX(parseFloat(e.target.value))}
                    className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                  />
                </div>
                <div>
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label htmlFor="pes-y" className="font-medium text-slate-700 dark:text-slate-200">
                      <KatexInline tex="y" />
                    </label>
                    <span className="font-semibold tabular-nums">{vy.toFixed(2)}</span>
                  </div>
                  <input
                    id="pes-y"
                    type="range"
                    min={pes.yMin + 0.1}
                    max={pes.yMax - 0.1}
                    step={0.04}
                    value={vy}
                    onChange={(e) => setProbeY(parseFloat(e.target.value))}
                    className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                  />
                </div>
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="\|\nabla V\|" /></span>
                  <span className="font-semibold">{gradNorm.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="D = \det H" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{detH.toFixed(2)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span><KatexInline tex="\lambda_1, \lambda_2" /></span>
                  <span className="font-semibold">{lam1.toFixed(2)}, {lam2.toFixed(2)}</span>
                </div>
                <div className="pt-1 font-semibold text-slate-800 dark:text-slate-100">
                  {hessLabel}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}


export default function Ch05Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'partial-total-exactness':
      return <PartialTotalExactnessVisual />;
    case 'chain-rule-cyclic-implicit':
      return <ChainRuleCyclicImplicitVisual />;
    case 'jacobian-area-thermo':
      return <JacobianAreaThermoVisual />;
    case 'hessian-lagrange-optimization':
      return <HessianLagrangeVisual />;
    default:
      return null;
  }
}
