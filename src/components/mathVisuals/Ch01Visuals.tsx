import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';

type GeoPresetId = 'geometric' | 'alternating-geo';
type CompPresetId = 'p-series' | 'harmonic';
type AltPresetId = 'alt-harmonic' | 'alt-p-series';
type TaylorPresetId = 'exp' | 'sin' | 'ln' | 'geom';

interface TaylorVisualConfig {
  id: TaylorPresetId;
  labelTex: string;
  formulaTex: string;
  radius: number | null; // null => Infinity
  radiusTex: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  evalExact: (x: number) => number | null;
  evalTaylor: (x: number, n: number) => number;
  isConvergentAt: (x: number) => boolean;
}

const TAYLOR_CONFIGS: Record<TaylorPresetId, TaylorVisualConfig> = {
  exp: {
    id: 'exp',
    labelTex: String.raw`e^x`,
    formulaTex: String.raw`f(x) = e^x, \qquad T_N(x) = \sum_{n=0}^{N} \dfrac{x^n}{n!}`,
    radius: null,
    radiusTex: String.raw`R = \infty`,
    xMin: -2.4,
    xMax: 2.4,
    yMin: -0.6,
    yMax: 8.4,
    evalExact: (x) => Math.exp(x),
    evalTaylor: (x, n) => {
      let sum = 1;
      let term = 1;
      for (let k = 1; k <= n; k += 1) {
        term *= x / k;
        sum += term;
      }
      return sum;
    },
    isConvergentAt: () => true,
  },
  sin: {
    id: 'sin',
    labelTex: String.raw`\sin x`,
    formulaTex: String.raw`f(x) = \sin x, \qquad T_N(x) = \sum_{n=0}^{N} \dfrac{f^{(n)}(0)}{n!}\,x^n`,
    radius: null,
    radiusTex: String.raw`R = \infty`,
    xMin: -3.6,
    xMax: 3.6,
    yMin: -2.0,
    yMax: 2.0,
    evalExact: (x) => Math.sin(x),
    evalTaylor: (x, n) => {
      let sum = 0;
      let term = x;
      for (let k = 0; 2 * k + 1 <= n; k += 1) {
        if (k > 0) {
          term *= (-x * x) / ((2 * k) * (2 * k + 1));
        }
        sum += term;
      }
      return sum;
    },
    isConvergentAt: () => true,
  },
  ln: {
    id: 'ln',
    labelTex: String.raw`\ln(1+x)`,
    formulaTex: String.raw`f(x) = \ln(1+x), \qquad T_N(x) = \sum_{n=1}^{N} \dfrac{(-1)^{n-1} x^n}{n}`,
    radius: 1,
    radiusTex: String.raw`R = 1`,
    xMin: -1.6,
    xMax: 2.0,
    yMin: -2.4,
    yMax: 1.8,
    evalExact: (x) => (x > -1 ? Math.log(1 + x) : null),
    evalTaylor: (x, n) => {
      let sum = 0;
      let pow = x;
      for (let k = 1; k <= n; k += 1) {
        sum += ((k % 2 === 1 ? 1 : -1) * pow) / k;
        pow *= x;
      }
      return sum;
    },
    isConvergentAt: (x) => x > -1 + 1e-6 && x <= 1 + 1e-6,
  },
  geom: {
    id: 'geom',
    labelTex: String.raw`\dfrac{1}{1-x}`,
    formulaTex: String.raw`f(x) = \dfrac{1}{1-x}, \qquad T_N(x) = \sum_{n=0}^{N} x^n`,
    radius: 1,
    radiusTex: String.raw`R = 1`,
    xMin: -1.6,
    xMax: 1.6,
    yMin: -1.6,
    yMax: 5.0,
    evalExact: (x) => (Math.abs(1 - x) > 0.04 ? 1 / (1 - x) : null),
    evalTaylor: (x, n) => {
      let sum = 0;
      let pow = 1;
      for (let k = 0; k <= n; k += 1) {
        sum += pow;
        pow *= x;
      }
      return sum;
    },
    isConvergentAt: (x) => Math.abs(x) < 1 - 1e-6,
  },
};

function TaylorApproximationVisual() {
  const [preset, setPreset] = useState<TaylorPresetId>('exp');
  const [degree, setDegree] = useState(4);
  const [xProbe, setXProbe] = useState(0.75);

  const cfg = TAYLOR_CONFIGS[preset];

  const handlePresetChange = (next: TaylorPresetId) => {
    setPreset(next);
    const nextCfg = TAYLOR_CONFIGS[next];
    if (xProbe < nextCfg.xMin + 0.1 || xProbe > nextCfg.xMax - 0.1) {
      setXProbe(0.75);
    }
  };

  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 28, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const scaleX = (x: number) =>
    pad.left + ((x - cfg.xMin) / (cfg.xMax - cfg.xMin)) * plotW;
  const scaleY = (y: number) =>
    pad.top + (1 - (y - cfg.yMin) / (cfg.yMax - cfg.yMin)) * plotH;

  const zeroY = scaleY(0);
  const zeroX = scaleX(0);

  const { exactPaths, taylorPaths, yTicks, xTicks } = useMemo(() => {
    const samples = 180;
    const exactSegs: string[] = [];
    const taylorSegs: string[] = [];
    let curExact = '';
    let curTaylor = '';
    const yMargin = (cfg.yMax - cfg.yMin) * 0.4;

    for (let i = 0; i <= samples; i += 1) {
      const x = cfg.xMin + (i / samples) * (cfg.xMax - cfg.xMin);
      const px = scaleX(x);

      const ex = cfg.evalExact(x);
      if (ex !== null && Number.isFinite(ex) && ex >= cfg.yMin - yMargin && ex <= cfg.yMax + yMargin) {
        const py = scaleY(ex);
        curExact += `${curExact ? 'L' : 'M'} ${px.toFixed(1)} ${py.toFixed(1)} `;
      } else if (curExact) {
        exactSegs.push(curExact.trim());
        curExact = '';
      }

      const ty = cfg.evalTaylor(x, degree);
      if (Number.isFinite(ty) && ty >= cfg.yMin - yMargin && ty <= cfg.yMax + yMargin) {
        const py = scaleY(ty);
        curTaylor += `${curTaylor ? 'L' : 'M'} ${px.toFixed(1)} ${py.toFixed(1)} `;
      } else if (curTaylor) {
        taylorSegs.push(curTaylor.trim());
        curTaylor = '';
      }
    }
    if (curExact) exactSegs.push(curExact.trim());
    if (curTaylor) taylorSegs.push(curTaylor.trim());

    const yt: number[] = [];
    for (let i = 0; i <= 4; i += 1) {
      yt.push(cfg.yMin + ((cfg.yMax - cfg.yMin) * i) / 4);
    }

    const xt: number[] = [];
    const step = cfg.xMax - cfg.xMin > 5 ? 1 : 0.5;
    for (let v = Math.ceil(cfg.xMin / step) * step; v <= cfg.xMax + 1e-6; v += step) {
      if (Math.abs(v) < 1e-6) xt.push(0);
      else xt.push(Number(v.toFixed(2)));
    }

    return { exactPaths: exactSegs, taylorPaths: taylorSegs, yTicks: yt, xTicks: xt };
  }, [cfg, degree]);

  const exactAtProbe = cfg.evalExact(xProbe);
  const taylorAtProbe = cfg.evalTaylor(xProbe, degree);
  const absError =
    exactAtProbe !== null && Number.isFinite(exactAtProbe)
      ? Math.abs(exactAtProbe - taylorAtProbe)
      : null;
  const isConv = cfg.isConvergentAt(xProbe);
  const statusLabel = isConv ? 'Convergent' : 'Divergent';

  const probePx = scaleX(xProbe);
  const exactPy =
    exactAtProbe !== null && exactAtProbe >= cfg.yMin && exactAtProbe <= cfg.yMax
      ? scaleY(exactAtProbe)
      : null;
  const taylorPy =
    taylorAtProbe >= cfg.yMin && taylorAtProbe <= cfg.yMax
      ? scaleY(taylorAtProbe)
      : null;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Taylor Approximation
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isConv
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {isConv ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{statusLabel}</span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={cfg.formulaTex} className="katex-wrap" />
        </div>
      </div>

      {/* Two-zone Interactive Layout: Graph (Left) + Controls (Right) */}
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Coordinate plot comparing exact function and Taylor polynomial approximation"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="taylor-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {/* Horizontal Grid Lines & Y Numeric Ticks */}
              {yTicks.map((val, idx) => {
                const py = scaleY(val);
                return (
                  <g key={idx}>
                    <line
                      x1={pad.left}
                      y1={py}
                      x2={width - pad.right}
                      y2={py}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={pad.left - 8}
                      y={py + 3.5}
                      textAnchor="end"
                      fontSize="10.5"
                      fill="var(--diagram-muted)"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Shaded Convergence Window when R = 1 */}
              {cfg.radius !== null && (
                <g clipPath="url(#taylor-plot-clip)">
                  <rect
                    x={scaleX(-cfg.radius)}
                    y={pad.top}
                    width={scaleX(cfg.radius) - scaleX(-cfg.radius)}
                    height={plotH}
                    fill="var(--diagram-emerald)"
                    opacity="0.06"
                  />
                  <line
                    x1={scaleX(-cfg.radius)}
                    y1={pad.top}
                    x2={scaleX(-cfg.radius)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                  <line
                    x1={scaleX(cfg.radius)}
                    y1={pad.top}
                    x2={scaleX(cfg.radius)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                </g>
              )}

              {/* Axes Zero Crosshairs */}
              {zeroY >= pad.top && zeroY <= height - pad.bottom && (
                <line
                  x1={pad.left}
                  y1={zeroY}
                  x2={width - pad.right}
                  y2={zeroY}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.2"
                />
              )}
              {zeroX >= pad.left && zeroX <= width - pad.right && (
                <line
                  x1={zeroX}
                  y1={pad.top}
                  x2={zeroX}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.2"
                />
              )}

              {/* Clipped Exact & Taylor Curves */}
              <g clipPath="url(#taylor-plot-clip)">
                {exactPaths.map((d, idx) => (
                  <path
                    key={`exact-${idx}`}
                    d={d}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.2"
                    strokeDasharray="6 4"
                  />
                ))}
                {taylorPaths.map((d, idx) => (
                  <path
                    key={`taylor-${idx}`}
                    d={d}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.3"
                  />
                ))}

                {/* Probe Line & Discrepancy Segment */}
                <line
                  x1={probePx}
                  y1={pad.top}
                  x2={probePx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-faint)"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
                {exactPy !== null && taylorPy !== null && (
                  <line
                    x1={probePx}
                    y1={exactPy}
                    x2={probePx}
                    y2={taylorPy}
                    stroke="var(--diagram-rose)"
                    strokeWidth="2"
                  />
                )}
                {exactPy !== null && (
                  <circle cx={probePx} cy={exactPy} r="4" fill="var(--diagram-emerald)" />
                )}
                {taylorPy !== null && (
                  <circle
                    cx={probePx}
                    cy={taylorPy}
                    r="4"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.2"
                  />
                )}
              </g>

              {/* Axes Frame */}
              <line
                x1={pad.left}
                y1={pad.top}
                x2={pad.left}
                y2={height - pad.bottom}
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />
              <line
                x1={pad.left}
                y1={height - pad.bottom}
                x2={width - pad.right}
                y2={height - pad.bottom}
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {/* X Numeric Ticks */}
              {xTicks
                .filter((_, idx) => xTicks.length <= 9 || idx % 2 === 0)
                .map((xv) => (
                  <text
                    key={`xt-${xv}`}
                    x={scaleX(xv)}
                    y={height - pad.bottom + 15}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--diagram-muted)"
                  >
                    {xv % 1 === 0 ? xv.toFixed(0) : xv.toFixed(1)}
                  </text>
                ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Horizontal axis: evaluation coordinate <KatexInline tex="x" />
            </p>

            {/* KaTeX Legend */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Exact <KatexInline tex="f(x)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Taylor Polynomial <KatexInline tex={`T_{${degree}}(x)`} />
              </span>
              {cfg.radius !== null && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                  Radius <KatexInline tex={`x = \\pm ${cfg.radius}`} />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Target Function
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {(['exp', 'sin', 'ln', 'geom'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => handlePresetChange(id)}
                  className={`rounded-lg border px-3 py-2 text-center text-[13px] transition-colors cursor-pointer ${
                    preset === id
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <KatexInline tex={TAYLOR_CONFIGS[id].labelTex} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-taylor-degree"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Polynomial Degree <KatexInline tex="N" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`N = ${degree}`} />
              </span>
            </div>
            <input
              id="slider-taylor-degree"
              type="range"
              min="1"
              max="11"
              step="1"
              value={degree}
              onChange={(e) => setDegree(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-taylor-x"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Probe Point <KatexInline tex="x" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`x = ${xProbe.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="slider-taylor-x"
              type="range"
              min={(cfg.xMin + 0.1).toFixed(2)}
              max={(cfg.xMax - 0.1).toFixed(2)}
              step="0.05"
              value={xProbe}
              onChange={(e) => setXProbe(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          {/* Numeric Readout Summary */}
          <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Exact <KatexInline tex="f(x)" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {exactAtProbe !== null && Number.isFinite(exactAtProbe)
                  ? exactAtProbe.toFixed(4)
                  : 'Undefined'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Taylor <KatexInline tex={`T_{${degree}}(x)`} />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {Number.isFinite(taylorAtProbe) ? taylorAtProbe.toFixed(4) : '-'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Error <KatexInline tex={`|f(x) - T_{${degree}}(x)|`} />
              </span>
              <span className="font-semibold text-rose-700 dark:text-rose-400">
                {absError !== null ? absError.toFixed(4) : '-'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Radius of Convergence</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                <KatexInline tex={cfg.radiusTex} />
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setPreset('exp');
              setDegree(4);
              setXProbe(0.75);
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}


function SeriesPartialSumsVisual({ visualId }: { visualId: SectionVisualId }) {
  const isComparisonMode = visualId === 'convergence-tests-comparison';
  const isAlternatingMode = visualId === 'alternating-series-bounds';

  const [geoPreset, setGeoPreset] = useState<GeoPresetId>('geometric');
  const [ratioAbs, setRatioAbs] = useState(0.62);
  const [numTerms, setNumTerms] = useState(14);

  const [compPreset, setCompPreset] = useState<CompPresetId>('p-series');
  const [pValue, setPValue] = useState(1.6);

  const [altPreset, setAltPreset] = useState<AltPresetId>('alt-harmonic');
  const [altPValue, setAltPValue] = useState(1.25);

  const activeR = geoPreset === 'geometric' ? ratioAbs : -ratioAbs;
  const effectiveP = compPreset === 'harmonic' ? 1.0 : pValue;
  const effectiveAltP = altPreset === 'alt-harmonic' ? 1.0 : altPValue;

  const dataPoints = useMemo(() => {
    const pts: Array<{ n: number; term: number; partialSum: number }> = [];
    let running = 0;

    if (isAlternatingMode) {
      for (let n = 1; n <= numTerms; n += 1) {
        const sign = n % 2 === 1 ? 1 : -1;
        const term = sign / Math.pow(n, effectiveAltP);
        running += term;
        pts.push({ n, term, partialSum: running });
      }
    } else if (!isComparisonMode) {
      for (let n = 0; n <= numTerms; n += 1) {
        const term = Math.pow(activeR, n);
        running += term;
        pts.push({ n, term, partialSum: running });
      }
    } else {
      for (let n = 1; n <= numTerms; n += 1) {
        const term = 1 / Math.pow(n, effectiveP);
        running += term;
        pts.push({ n, term, partialSum: running });
      }
    }
    return pts;
  }, [isComparisonMode, isAlternatingMode, numTerms, activeR, effectiveP, effectiveAltP]);

  const { minY, maxY, exactLimit, isConvergent, statusLabel, leibnizNextMag } = useMemo(() => {
    if (isAlternatingMode) {
      let approxLimit = 0;
      if (Math.abs(effectiveAltP - 1) < 1e-6) {
        approxLimit = Math.LN2;
      } else {
        let s = 0;
        for (let k = 1; k <= 2400; k += 1) {
          s += (k % 2 === 1 ? 1 : -1) / Math.pow(k, effectiveAltP);
        }
        // Midpoint correction for alternating decreasing series
        s += 0.5 * ((2401 % 2 === 1 ? 1 : -1) / Math.pow(2401, effectiveAltP));
        approxLimit = s;
      }
      const nextMag = 1 / Math.pow(numTerms + 1, effectiveAltP);
      const isAbsolute = effectiveAltP > 1;
      const vals = dataPoints.flatMap((d) => [d.term, d.partialSum, 0]);
      vals.push(approxLimit);
      const rawMin = Math.min(...vals);
      const rawMax = Math.max(...vals);
      const span = Math.max(0.8, rawMax - rawMin);
      return {
        minY: rawMin - span * 0.12,
        maxY: rawMax + span * 0.14,
        exactLimit: approxLimit,
        isConvergent: effectiveAltP > 0,
        statusLabel:
          effectiveAltP <= 0
            ? 'Divergent'
            : isAbsolute
            ? 'Convergent'
            : 'Conditionally Convergent',
        leibnizNextMag: nextMag,
      };
    }

    if (!isComparisonMode) {
      const conv = Math.abs(activeR) < 1;
      const limit = conv ? 1 / (1 - activeR) : null;
      const vals = dataPoints.flatMap((d) => [d.term, d.partialSum, 0]);
      if (limit !== null) vals.push(limit);
      const rawMin = Math.min(...vals);
      const rawMax = Math.max(...vals);
      const span = Math.max(1, rawMax - rawMin);
      return {
        minY: rawMin - span * 0.12,
        maxY: rawMax + span * 0.15,
        exactLimit: limit,
        isConvergent: conv,
        statusLabel: conv ? 'Convergent' : 'Divergent',
        leibnizNextMag: null,
      };
    }

    const conv = effectiveP > 1;
    let approxLimit: number | null = null;
    if (conv) {
      let s = 0;
      for (let k = 1; k <= 1200; k += 1) s += 1 / Math.pow(k, effectiveP);
      s += Math.pow(1200, 1 - effectiveP) / (effectiveP - 1);
      approxLimit = s;
    }
    const vals = dataPoints.flatMap((d) => [d.term, d.partialSum, 0]);
    if (approxLimit !== null && approxLimit < 25) vals.push(approxLimit);
    const rawMin = Math.min(0, ...vals);
    const rawMax = Math.max(1.5, ...vals);
    const span = Math.max(1, rawMax - rawMin);
    return {
      minY: rawMin - span * 0.08,
      maxY: rawMax + span * 0.15,
      exactLimit: approxLimit,
      isConvergent: conv,
      statusLabel: conv ? 'Convergent' : 'Divergent',
      leibnizNextMag: null,
    };
  }, [isComparisonMode, isAlternatingMode, activeR, effectiveP, effectiveAltP, numTerms, dataPoints]);

  // SVG Plot Geometry
  const width = 640;
  const height = 296;
  const pad = { top: 20, right: 24, bottom: 28, left: 52 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const minN = isComparisonMode || isAlternatingMode ? 1 : 0;
  const maxN = Math.max(minN + 1, numTerms);
  const scaleX = (n: number) => pad.left + ((n - minN) / (maxN - minN)) * plotW;
  const scaleY = (y: number) =>
    pad.top + (1 - (y - minY) / Math.max(1e-6, maxY - minY)) * plotH;

  const zeroY = scaleY(0);
  const limitY =
    exactLimit !== null && exactLimit <= maxY && exactLimit >= minY ? scaleY(exactLimit) : null;

  const partialPath = dataPoints
    .map(
      (pt, idx) =>
        `${idx === 0 ? 'M' : 'L'} ${scaleX(pt.n).toFixed(1)} ${scaleY(pt.partialSum).toFixed(1)}`
    )
    .join(' ');

  const latestPoint = dataPoints[dataPoints.length - 1];

  const yTicks = useMemo(() => {
    const out: number[] = [];
    const steps = 4;
    for (let i = 0; i <= steps; i += 1) {
      out.push(minY + ((maxY - minY) * i) / steps);
    }
    return out;
  }, [minY, maxY]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {isAlternatingMode ? (
              'Alternating Series'
            ) : isComparisonMode ? (
              <>
                <KatexInline tex="p" />
                -Series Comparison
              </>
            ) : (
              'Geometric Series'
            )}
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isAlternatingMode
                ? effectiveAltP > 1
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
                : isConvergent
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {isConvergent ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>{statusLabel}</span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          {isAlternatingMode ? (
            <KatexInline
              tex={String.raw`a_n = \dfrac{(-1)^{n-1}}{n^{${effectiveAltP.toFixed(2)}}}, \qquad S_N = \sum_{n=1}^{${numTerms}} a_n`}
              className="katex-wrap"
            />
          ) : isComparisonMode ? (
            <KatexInline
              tex={String.raw`a_n = \dfrac{1}{n^{${effectiveP.toFixed(2)}}}, \qquad S_N = \sum_{n=1}^{${numTerms}} a_n`}
              className="katex-wrap"
            />
          ) : (
            <KatexInline
              tex={String.raw`a_n = (${activeR.toFixed(2)})^n, \qquad S_N = \sum_{n=0}^{${numTerms}} a_n`}
              className="katex-wrap"
            />
          )}
        </div>
      </div>

      {/* Two-zone Interactive Layout: Graph (Left) + Controls (Right) */}
      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Coordinate plot of series terms and cumulative partial sums"
              className="h-auto w-full select-none"
            >
              {/* Horizontal Grid Lines & Y Numeric Ticks */}
              {yTicks.map((val, idx) => {
                const py = scaleY(val);
                return (
                  <g key={idx}>
                    <line
                      x1={pad.left}
                      y1={py}
                      x2={width - pad.right}
                      y2={py}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={pad.left - 8}
                      y={py + 3.5}
                      textAnchor="end"
                      fontSize="10.5"
                      fill="var(--diagram-muted)"
                    >
                      {val.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {/* Zero Baseline */}
              {zeroY >= pad.top && zeroY <= height - pad.bottom && (
                <line
                  x1={pad.left}
                  y1={zeroY}
                  x2={width - pad.right}
                  y2={zeroY}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.2"
                />
              )}

              {/* Leibniz Error Corridor [S_N - |a_{N+1}|, S_N + |a_{N+1}|] */}
              {isAlternatingMode && latestPoint && leibnizNextMag !== null && (
                (() => {
                  const nextSign = (numTerms + 1) % 2 === 1 ? 1 : -1;
                  const sNext = latestPoint.partialSum + nextSign * leibnizNextMag;
                  const topY = scaleY(Math.max(latestPoint.partialSum, sNext));
                  const botY = scaleY(Math.min(latestPoint.partialSum, sNext));
                  return (
                    <rect
                      x={pad.left}
                      y={topY}
                      width={plotW}
                      height={Math.max(2, botY - topY)}
                      fill="var(--diagram-amber)"
                      opacity="0.12"
                    />
                  );
                })()
              )}

              {/* Exact / Asymptotic Limit Line */}
              {limitY !== null && exactLimit !== null && (
                <line
                  x1={pad.left}
                  y1={limitY}
                  x2={width - pad.right}
                  y2={limitY}
                  stroke="var(--diagram-emerald)"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
              )}

              {/* Optional Integral Curve in Comparison Mode */}
              {isComparisonMode && (
                <path
                  d={Array.from({ length: 60 }, (_, idx) => {
                    const xVal = 1 + (idx / 59) * (maxN - 1);
                    const yVal = 1 / Math.pow(xVal, effectiveP);
                    return `${idx === 0 ? 'M' : 'L'} ${scaleX(xVal).toFixed(1)} ${scaleY(yVal).toFixed(1)}`;
                  }).join(' ')}
                  fill="none"
                  stroke="var(--diagram-amber)"
                  strokeWidth="1.4"
                  strokeDasharray="3 3"
                  opacity="0.85"
                />
              )}

              {/* Individual Terms */}
              {dataPoints.map((pt) => {
                const px = scaleX(pt.n);
                const py = scaleY(pt.term);
                const base = Math.min(Math.max(zeroY, pad.top), height - pad.bottom);
                return (
                  <g key={`term-${pt.n}`}>
                    <line
                      x1={px}
                      y1={base}
                      x2={px}
                      y2={py}
                      stroke="var(--diagram-rose)"
                      strokeWidth="2"
                      opacity="0.4"
                    />
                    <circle cx={px} cy={py} r="3.2" fill="var(--diagram-rose)" />
                  </g>
                );
              })}

              {/* Partial Sum Sequence */}
              <path
                d={partialPath}
                fill="none"
                stroke="var(--diagram-blue)"
                strokeWidth="2.2"
              />
              {dataPoints.map((pt) => (
                <circle
                  key={`sum-${pt.n}`}
                  cx={scaleX(pt.n)}
                  cy={scaleY(pt.partialSum)}
                  r="3.6"
                  fill="var(--diagram-surface)"
                  stroke="var(--diagram-blue)"
                  strokeWidth="2"
                />
              ))}

              {/* Axes Frame */}
              <line
                x1={pad.left}
                y1={pad.top}
                x2={pad.left}
                y2={height - pad.bottom}
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />
              <line
                x1={pad.left}
                y1={height - pad.bottom}
                x2={width - pad.right}
                y2={height - pad.bottom}
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {/* X Numeric Ticks */}
              {dataPoints
                .filter((pt) => numTerms <= 12 || pt.n % 2 === 0 || pt.n === numTerms)
                .map((pt) => (
                  <text
                    key={`xlabel-${pt.n}`}
                    x={scaleX(pt.n)}
                    y={height - pad.bottom + 15}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--diagram-muted)"
                  >
                    {pt.n}
                  </text>
                ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Horizontal axis: term index <KatexInline tex="n" />
            </p>

            {/* KaTeX Legend */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-700 bg-white dark:border-blue-400 dark:bg-slate-900" />
                Partial Sum <KatexInline tex="S_N" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-700 dark:bg-rose-400" />
                Individual Term <KatexInline tex="a_n" />
              </span>
              {isComparisonMode && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                  Integral Curve <KatexInline tex="f(x) = x^{-p}" />
                </span>
              )}
              {isAlternatingMode && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-3.5 rounded-xs bg-amber-600/25 border border-amber-600/50 dark:bg-amber-400/25 dark:border-amber-400/50" />
                  Leibniz Band <KatexInline tex="[S_N,\, S_{N+1}]" />
                </span>
              )}
              {limitY !== null && exactLimit !== null && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                  Limit{' '}
                  <KatexInline
                    tex={
                      isComparisonMode || isAlternatingMode
                        ? `S_{\\infty} \\approx ${exactLimit.toFixed(4)}`
                        : `S_{\\infty} = ${exactLimit.toFixed(3)}`
                    }
                  />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          {isAlternatingMode ? (
            <div>
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                Alternating Family
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setAltPreset('alt-harmonic')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    altPreset === 'alt-harmonic'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Alternating Harmonic
                </button>
                <button
                  type="button"
                  onClick={() => setAltPreset('alt-p-series')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    altPreset === 'alt-p-series'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Alternating <KatexInline tex="p" />-Series
                </button>
              </div>
            </div>
          ) : !isComparisonMode ? (
            <div>
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                Series Family
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setGeoPreset('geometric')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    geoPreset === 'geometric'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Geometric (<KatexInline tex="r > 0" />)
                </button>
                <button
                  type="button"
                  onClick={() => setGeoPreset('alternating-geo')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    geoPreset === 'alternating-geo'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Geometric (<KatexInline tex="r < 0" />)
                </button>
              </div>
            </div>
          ) : (
            <div>
              <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
                Benchmark Series
              </p>
              <div className="mt-2 grid grid-cols-1 gap-2">
                <button
                  type="button"
                  onClick={() => setCompPreset('p-series')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    compPreset === 'p-series'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  General <KatexInline tex="p" />-Series
                </button>
                <button
                  type="button"
                  onClick={() => setCompPreset('harmonic')}
                  className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                    compPreset === 'harmonic'
                      ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  Harmonic Benchmark
                </button>
              </div>
            </div>
          )}

          {isAlternatingMode ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label
                  htmlFor="slider-alt-p"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  Exponent <KatexInline tex="p" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={`p = ${effectiveAltP.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="slider-alt-p"
                type="range"
                min="0.40"
                max="2.20"
                step="0.05"
                disabled={altPreset === 'alt-harmonic'}
                value={effectiveAltP}
                onChange={(e) => setAltPValue(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer disabled:opacity-50 dark:accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-400 tabular-nums">
                <span>0.40</span>
                <span>
                  Abs. Conv. <KatexInline tex="p > 1" />
                </span>
                <span>2.20</span>
              </div>
            </div>
          ) : !isComparisonMode ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label
                  htmlFor="slider-ratio"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  Common Ratio <KatexInline tex="r" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={`r = ${activeR.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="slider-ratio"
                type="range"
                min="0.15"
                max="1.15"
                step="0.01"
                value={ratioAbs}
                onChange={(e) => setRatioAbs(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-400 tabular-nums">
                <span>0.15</span>
                <span>
                  Threshold <KatexInline tex="|r| = 1" />
                </span>
                <span>1.15</span>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label
                  htmlFor="slider-p-val"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  Exponent <KatexInline tex="p" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  <KatexInline tex={`p = ${effectiveP.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="slider-p-val"
                type="range"
                min="0.50"
                max="2.80"
                step="0.05"
                disabled={compPreset === 'harmonic'}
                value={effectiveP}
                onChange={(e) => setPValue(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer disabled:opacity-50 dark:accent-blue-500"
              />
              <div className="flex justify-between text-xs text-slate-400 tabular-nums">
                <span>0.50</span>
                <span>
                  Threshold <KatexInline tex="p = 1" />
                </span>
                <span>2.80</span>
              </div>
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-terms"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Cutoff Index <KatexInline tex="N" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`N = ${numTerms}`} />
              </span>
            </div>
            <input
              id="slider-terms"
              type="range"
              min="4"
              max="24"
              step="1"
              value={numTerms}
              onChange={(e) => setNumTerms(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          {/* Numeric Readout Summary */}
          <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Current term <KatexInline tex={`a_{${numTerms}}`} />
              </span>
              <span className="font-semibold text-rose-700 dark:text-rose-400">
                {latestPoint ? latestPoint.term.toFixed(4) : '-'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Partial sum <KatexInline tex={`S_{${numTerms}}`} />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {latestPoint ? latestPoint.partialSum.toFixed(4) : '-'}
              </span>
            </div>
            {exactLimit !== null && (
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>
                  Remainder <KatexInline tex={`|S_{\\infty} - S_{${numTerms}}|`} />
                </span>
                <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                  {latestPoint ? Math.abs(exactLimit - latestPoint.partialSum).toFixed(4) : '-'}
                </span>
              </div>
            )}
            {isAlternatingMode && leibnizNextMag !== null && (
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>
                  Leibniz bound <KatexInline tex={`|a_{${numTerms + 1}}|`} />
                </span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {leibnizNextMag.toFixed(4)}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setGeoPreset('geometric');
              setRatioAbs(0.62);
              setCompPreset('p-series');
              setPValue(1.6);
              setAltPreset('alt-harmonic');
              setAltPValue(1.25);
              setNumTerms(14);
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset plot parameters
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Ch01Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'taylor-series-approximation':
      return <TaylorApproximationVisual />;
    default:
      return <SeriesPartialSumsVisual visualId={visualId} />;
  }
}
