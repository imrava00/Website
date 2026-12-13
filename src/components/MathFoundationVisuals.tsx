import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../data/mathFoundationSyllabus';
import { KatexInline } from './KatexInline';

interface MathFoundationVisualsProps {
  visualId: SectionVisualId;
}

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

type ArgandOverlayMode = 'conjugate' | 'reciprocal';

function ArgandConjugateVisual() {
  const [overlayMode, setOverlayMode] = useState<ArgandOverlayMode>('conjugate');
  const [reVal, setReVal] = useState(1.6);
  const [imVal, setImVal] = useState(1.2);

  const rSq = reVal * reVal + imVal * imVal;
  const modulus = Math.sqrt(rSq);
  const argRad = modulus > 1e-6 ? Math.atan2(imVal, reVal) : 0;
  const argDeg = (argRad * 180) / Math.PI;

  const invRe = rSq > 1e-6 ? reVal / rSq : 0;
  const invIm = rSq > 1e-6 ? -imVal / rSq : 0;

  const isOnUnit = Math.abs(modulus - 1) < 0.06;
  const isInsideUnit = modulus < 1 - 0.06;
  const statusLabel = isOnUnit
    ? 'On Unit Circle'
    : isInsideUnit
    ? 'Inside Unit Circle'
    : 'Outside Unit Circle';

  // 1:1 geometric aspect ratio on [-5.5, 5.5] x [-3.2, 3.2]
  const width = 640;
  const height = 340;
  const pad = { top: 20, right: 24, bottom: 26, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 6.4;
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;

  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const zx = scaleX(reVal);
  const zy = scaleY(imVal);
  const conjY = scaleY(-imVal);
  const invPx = scaleX(invRe);
  const invPy = scaleY(invIm);

  const arcRadius = Math.min(34, Math.max(16, modulus * unitPx * 0.45));
  const showArc = modulus > 0.2 && Math.abs(argRad) > 0.05;
  const arcEndX = cx + arcRadius * Math.cos(argRad);
  const arcEndY = cy - arcRadius * Math.sin(argRad);
  const arcSweep = argRad >= 0 ? 0 : 1;

  const reFormatted = reVal.toFixed(2);
  const imSign = imVal >= 0 ? '+' : '-';
  const imAbs = Math.abs(imVal).toFixed(2);

  const formulaTex =
    overlayMode === 'conjugate'
      ? String.raw`z = ${reFormatted} ${imSign} ${imAbs}i, \qquad z^* = ${reFormatted} ${imVal >= 0 ? '-' : '+'} ${imAbs}i, \qquad |z|^2 = z z^* = ${rSq.toFixed(2)}`
      : String.raw`z = ${reFormatted} ${imSign} ${imAbs}i, \qquad z^{-1} = \dfrac{z^*}{|z|^2} = ${invRe.toFixed(2)} ${invIm >= 0 ? '+' : '-'} ${Math.abs(invIm).toFixed(2)}i`;

  const xGrid = [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5];
  const yGrid = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Argand Plane &amp; Conjugates
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isOnUnit
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-blue-700 dark:text-blue-400'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{statusLabel}</span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Argand complex plane plotting z, its conjugate, and modulus geometry"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="argand-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="argand-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="argand-arrow-rose"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-rose)" />
                </marker>
                <marker
                  id="argand-arrow-amber"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-amber)" />
                </marker>
              </defs>

              <g clipPath="url(#argand-plot-clip)">
                {/* Square Gridlines */}
                {xGrid.map((xv) => (
                  <line
                    key={`gx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {yGrid.map((yv) => (
                  <line
                    key={`gy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Unit Circle Reference */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={unitPx}
                  fill="none"
                  stroke="var(--diagram-emerald)"
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                  opacity="0.7"
                />

                {/* Modulus Circle |w| = |z| */}
                {modulus > 0.15 && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={modulus * unitPx}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                    opacity="0.7"
                  />
                )}

                {/* Real & Imaginary Principal Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Argument Angle Arc */}
                {showArc && (
                  <path
                    d={`M ${cx + arcRadius} ${cy} A ${arcRadius} ${arcRadius} 0 0 ${arcSweep} ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.8"
                  />
                )}

                {/* Conjugate Reflection Dashed Segment */}
                {overlayMode === 'conjugate' && Math.abs(imVal) > 0.05 && (
                  <line
                    x1={zx}
                    y1={zy}
                    x2={zx}
                    y2={conjY}
                    stroke="var(--diagram-faint)"
                    strokeWidth="1.3"
                    strokeDasharray="4 3"
                  />
                )}

                {/* Conjugate or Reciprocal Vector */}
                {overlayMode === 'conjugate' ? (
                  <>
                    {modulus > 0.12 && (
                      <line
                        x1={cx}
                        y1={cy}
                        x2={zx}
                        y2={conjY}
                        stroke="var(--diagram-rose)"
                        strokeWidth="2"
                        markerEnd="url(#argand-arrow-rose)"
                      />
                    )}
                    <circle cx={zx} cy={conjY} r="4.5" fill="var(--diagram-rose)" />
                    <text
                      x={zx + 8}
                      y={conjY + (imVal >= 0 ? 14 : -8)}
                      fontSize="12"
                      fontWeight="600"
                      fill="var(--diagram-rose)"
                    >
                      z*
                    </text>
                  </>
                ) : (
                  rSq > 0.05 && (
                    <>
                      <line
                        x1={cx}
                        y1={cy}
                        x2={invPx}
                        y2={invPy}
                        stroke="var(--diagram-amber)"
                        strokeWidth="2"
                        markerEnd="url(#argand-arrow-amber)"
                      />
                      <circle cx={invPx} cy={invPy} r="4.5" fill="var(--diagram-amber)" />
                      <text
                        x={invPx + 8}
                        y={invPy + (invIm >= 0 ? -8 : 14)}
                        fontSize="12"
                        fontWeight="600"
                        fill="var(--diagram-amber)"
                      >
                        1/z
                      </text>
                    </>
                  )
                )}

                {/* Primary Complex Vector z */}
                {modulus > 0.12 && (
                  <line
                    x1={cx}
                    y1={cy}
                    x2={zx}
                    y2={zy}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.4"
                    markerEnd="url(#argand-arrow-blue)"
                  />
                )}
                <circle
                  cx={zx}
                  cy={zy}
                  r="4.8"
                  fill="var(--diagram-surface)"
                  stroke="var(--diagram-blue)"
                  strokeWidth="2.4"
                />
                <text
                  x={zx + 8}
                  y={zy + (imVal >= 0 ? -8 : 14)}
                  fontSize="12.5"
                  fontWeight="700"
                  fill="var(--diagram-blue)"
                >
                  z
                </text>
              </g>

              {/* Plot Frame */}
              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {/* Numeric Axis Ticks */}
              {[-4, -2, 0, 2, 4].map((xv) => (
                <text
                  key={`tx-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
                <text
                  key={`ty-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv === 0 ? '0' : `${yv}i`}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Horizontal axis: <KatexInline tex="\operatorname{Re} z" /> · Vertical axis:{' '}
              <KatexInline tex="\operatorname{Im} z" />
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-700 bg-white dark:border-blue-400 dark:bg-slate-900" />
                Vector <KatexInline tex="z" />
              </span>
              {overlayMode === 'conjugate' ? (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-rose-700 dark:bg-rose-400" />
                  Conjugate <KatexInline tex="z^*" />
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full bg-amber-700 dark:bg-amber-400" />
                  Reciprocal <KatexInline tex="z^{-1}" />
                </span>
              )}
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Unit Circle <KatexInline tex="|z| = 1" />
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Geometric Operation
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setOverlayMode('conjugate')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  overlayMode === 'conjugate'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Conjugate Reflection (<KatexInline tex="z^*" />)
              </button>
              <button
                type="button"
                onClick={() => setOverlayMode('reciprocal')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  overlayMode === 'reciprocal'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Reciprocal Inversion (<KatexInline tex="z^{-1}" />)
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-argand-x"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Real Part <KatexInline tex="x" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`x = ${reVal.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="slider-argand-x"
              type="range"
              min="-3.20"
              max="3.20"
              step="0.10"
              value={reVal}
              onChange={(e) => setReVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-argand-y"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Imaginary Part <KatexInline tex="y" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`y = ${imVal.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="slider-argand-y"
              type="range"
              min="-2.60"
              max="2.60"
              step="0.10"
              value={imVal}
              onChange={(e) => setImVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Modulus <KatexInline tex="|z|" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {modulus.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Principal <KatexInline tex="\operatorname{Arg} z" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {argRad.toFixed(3)} rad ({argDeg.toFixed(0)}&deg;)
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Conjugate product <KatexInline tex="z z^*" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {rSq.toFixed(3)}
              </span>
            </div>
            {overlayMode === 'reciprocal' && (
              <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                <span>
                  Reciprocal modulus <KatexInline tex="|z^{-1}|" />
                </span>
                <span className="font-semibold text-amber-700 dark:text-amber-400">
                  {modulus > 1e-4 ? (1 / modulus).toFixed(3) : '-'}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              setOverlayMode('conjugate');
              setReVal(1.6);
              setImVal(1.2);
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

type EulerMode = 'demoivre' | 'roots';

function EulerRootsUnityVisual() {
  const [mode, setMode] = useState<EulerMode>('demoivre');
  const [thetaPi, setThetaPi] = useState(0.25); // angle in multiples of pi
  const [powerM, setPowerM] = useState(3);
  const [rootOrder, setRootOrder] = useState(6);

  const theta = thetaPi * Math.PI;
  const poweredAngle = powerM * theta;
  const cos1 = Math.cos(theta);
  const sin1 = Math.sin(theta);
  const cosM = Math.cos(poweredAngle);
  const sinM = Math.sin(poweredAngle);

  const width = 640;
  const height = 340;
  const pad = { top: 20, right: 24, bottom: 26, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 2.8; // unit circle radius ~ 105px, range ~ [-1.4, 1.4] vertically
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;

  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const roots = useMemo(() => {
    return Array.from({ length: rootOrder }, (_, k) => {
      const ang = (2 * Math.PI * k) / rootOrder;
      return {
        k,
        ang,
        re: Math.cos(ang),
        im: Math.sin(ang),
      };
    });
  }, [rootOrder]);

  const polygonPath =
    roots
      .map(
        (rt, idx) =>
          `${idx === 0 ? 'M' : 'L'} ${scaleX(rt.re).toFixed(1)} ${scaleY(rt.im).toFixed(1)}`
      )
      .join(' ') + ' Z';

  const thetaStr = `${thetaPi.toFixed(2)}\\pi`;
  const formulaTex =
    mode === 'demoivre'
      ? String.raw`z = e^{i(${thetaStr})}, \qquad z^{${powerM}} = e^{i(${(powerM * thetaPi).toFixed(2)}\pi)} = ${cosM.toFixed(2)} ${sinM >= 0 ? '+' : '-'} ${Math.abs(sinM).toFixed(2)}i`
      : String.raw`\omega_k = e^{2\pi i k / ${rootOrder}}, \qquad \sum_{k=0}^{${rootOrder - 1}} \omega_k = 0 \qquad (k = 0, \dots, ${rootOrder - 1})`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Euler&apos;s Circle &amp; Roots of Unity
          </p>

          <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Unit Circle (<KatexInline tex="|z| = 1" />)
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Unit circle plot showing Euler rotations and nth roots of unity"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="euler-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="euler-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
                <marker
                  id="euler-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
              </defs>

              <g clipPath="url(#euler-plot-clip)">
                {/* Gridlines */}
                {[-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2].map((xv) => (
                  <line
                    key={`egx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-1, -0.5, 0, 0.5, 1].map((yv) => (
                  <line
                    key={`egy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Unit Circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={unitPx}
                  fill="none"
                  stroke="var(--diagram-ink-soft)"
                  strokeWidth="1.4"
                  opacity="0.55"
                />

                {mode === 'demoivre' ? (
                  <>
                    {/* Cosine & Sine Projections for z^m */}
                    <line
                      x1={scaleX(cosM)}
                      y1={scaleY(sinM)}
                      x2={scaleX(cosM)}
                      y2={cy}
                      stroke="var(--diagram-blue)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      opacity="0.6"
                    />
                    <line
                      x1={scaleX(cosM)}
                      y1={scaleY(sinM)}
                      x2={cx}
                      y2={scaleY(sinM)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                      opacity="0.6"
                    />

                    {/* Base e^{i theta} */}
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(cos1)}
                      y2={scaleY(sin1)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2"
                      markerEnd="url(#euler-arrow-emerald)"
                    />
                    <circle
                      cx={scaleX(cos1)}
                      cy={scaleY(sin1)}
                      r="4.2"
                      fill="var(--diagram-emerald)"
                    />
                    <text
                      x={scaleX(cos1 * 1.15)}
                      y={scaleY(sin1 * 1.15) + 4}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="600"
                      fill="var(--diagram-emerald)"
                    >
                      z
                    </text>

                    {/* Powered e^{i m theta} */}
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(cosM)}
                      y2={scaleY(sinM)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.4"
                      markerEnd="url(#euler-arrow-blue)"
                    />
                    <circle
                      cx={scaleX(cosM)}
                      cy={scaleY(sinM)}
                      r="4.8"
                      fill="var(--diagram-surface)"
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.4"
                    />
                    <text
                      x={scaleX(cosM * 1.17)}
                      y={scaleY(sinM * 1.17) + 4}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--diagram-blue)"
                    >
                      z<tspan dy="-4" fontSize="9">{powerM}</tspan>
                    </text>
                  </>
                ) : (
                  <>
                    {/* Regular n-gon connecting n-th roots of unity */}
                    <path
                      d={polygonPath}
                      fill="var(--diagram-blue)"
                      fillOpacity="0.06"
                      stroke="var(--diagram-blue)"
                      strokeWidth="1.8"
                    />
                    {roots.map((rt) => {
                      const px = scaleX(rt.re);
                      const py = scaleY(rt.im);
                      const lx = scaleX(rt.re * 1.19);
                      const ly = scaleY(rt.im * 1.19) + 3.5;
                      return (
                        <g key={rt.k}>
                          <line
                            x1={cx}
                            y1={cy}
                            x2={px}
                            y2={py}
                            stroke="var(--diagram-faint)"
                            strokeWidth="1.2"
                            strokeDasharray="3 3"
                          />
                          <circle
                            cx={px}
                            cy={py}
                            r="4.6"
                            fill={rt.k === 0 ? 'var(--diagram-emerald)' : 'var(--diagram-surface)'}
                            stroke={rt.k === 0 ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
                            strokeWidth="2.2"
                          />
                          <text
                            x={lx}
                            y={ly}
                            textAnchor="middle"
                            fontSize="11"
                            fontWeight="600"
                            fill="var(--diagram-ink-soft)"
                          >
                            k={rt.k}
                          </text>
                        </g>
                      );
                    })}
                  </>
                )}
              </g>

              {/* Frame */}
              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {/* Numeric Ticks */}
              {[-2, -1, 0, 1, 2].map((xv) => (
                <text
                  key={`ext-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-1, 0, 1].map((yv) => (
                <text
                  key={`eyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv === 0 ? '0' : yv === 1 ? 'i' : '-i'}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Unit circle <KatexInline tex="|z| = 1" /> in the complex plane
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              {mode === 'demoivre' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                    Base <KatexInline tex="z = e^{i\theta}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-700 bg-white dark:border-blue-400 dark:bg-slate-900" />
                    De Moivre Power <KatexInline tex={`z^{${powerM}} = e^{i ${powerM}\\theta}`} />
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                    Principal Root <KatexInline tex="\omega_0 = 1" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-700 bg-white dark:border-blue-400 dark:bg-slate-900" />
                    Roots <KatexInline tex={`\\omega_k = e^{2\\pi i k / ${rootOrder}}`} />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Exploration Mode
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setMode('demoivre')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'demoivre'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Euler &amp; De Moivre (<KatexInline tex="z^m" />)
              </button>
              <button
                type="button"
                onClick={() => setMode('roots')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'roots'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Roots of Unity (<KatexInline tex="z^n = 1" />)
              </button>
            </div>
          </div>

          {mode === 'demoivre' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-euler-theta"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Angle <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`\\theta = ${thetaPi.toFixed(2)}\\pi`} />
                  </span>
                </div>
                <input
                  id="slider-euler-theta"
                  type="range"
                  min="-1.00"
                  max="1.00"
                  step="0.05"
                  value={thetaPi}
                  onChange={(e) => setThetaPi(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-euler-m"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Integer Exponent <KatexInline tex="m" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`m = ${powerM}`} />
                  </span>
                </div>
                <input
                  id="slider-euler-m"
                  type="range"
                  min="1"
                  max="6"
                  step="1"
                  value={powerM}
                  onChange={(e) => setPowerM(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Real part <KatexInline tex={`\\cos(${powerM}\\theta)`} />
                  </span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {cosM.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Imag part <KatexInline tex={`\\sin(${powerM}\\theta)`} />
                  </span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {sinM.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Base <KatexInline tex="(\cos\theta, \sin\theta)" />
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    ({cos1.toFixed(2)}, {sin1.toFixed(2)})
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-roots-n"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Root Order <KatexInline tex="n" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`n = ${rootOrder}`} />
                  </span>
                </div>
                <input
                  id="slider-roots-n"
                  type="range"
                  min="2"
                  max="8"
                  step="1"
                  value={rootOrder}
                  onChange={(e) => setRootOrder(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Step Angle</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    <KatexInline tex={`\\dfrac{2\\pi}{${rootOrder}}`} /> ({(360 / rootOrder).toFixed(1)}&deg;)
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Vector Sum <KatexInline tex="\sum \omega_k" />
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    0.0000 + 0.0000i
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Hückel Lowest Shift</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex="+2\beta" />
                  </span>
                </div>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setMode('demoivre');
              setThetaPi(0.25);
              setPowerM(3);
              setRootOrder(6);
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

type LogHyperbolicMode = 'log' | 'hyperbolic';

function ComplexLogHyperbolicVisual() {
  const [mode, setMode] = useState<LogHyperbolicMode>('log');
  const [modR, setModR] = useState(1.6);
  const [thetaPi, setThetaPi] = useState(0.4);
  const [probeY, setProbeY] = useState(0.9);

  const theta = thetaPi * Math.PI;
  const zRe = modR * Math.cos(theta);
  const zIm = modR * Math.sin(theta);
  const lnR = Math.log(modR);
  const nearBranchCut = Math.abs(thetaPi) >= 0.9;

  // Dual-panel geometry for Log mode (640 x 340)
  const width = 640;
  const height = 340;

  // Left panel: z-plane (1:1 aspect)
  const zPanel = { left: 32, top: 28, size: 266 };
  const zUnitPx = 42; // range ~ [-3.16, 3.16]
  const zCx = zPanel.left + zPanel.size / 2;
  const zCy = zPanel.top + zPanel.size / 2;
  const zScaleX = (x: number) => zCx + x * zUnitPx;
  const zScaleY = (y: number) => zCy - y * zUnitPx;

  // Angle arc path in z-plane
  const arcRadius = Math.min(28, modR * zUnitPx * 0.55);
  const angleArcPath = useMemo(() => {
    const steps = 28;
    if (Math.abs(theta) < 0.04) return '';
    return Array.from({ length: steps + 1 }, (_, idx) => {
      const ang = (idx / steps) * theta;
      const ax = zCx + arcRadius * Math.cos(ang);
      const ay = zCy - arcRadius * Math.sin(ang);
      return `${idx === 0 ? 'M' : 'L'} ${ax.toFixed(1)} ${ay.toFixed(1)}`;
    }).join(' ');
  }, [theta, arcRadius, zCx, zCy]);

  // Right panel: w = ln z plane (u = ln|z|, v = Im w)
  const wPanel = { left: 344, top: 28, width: 268, height: 266 };
  const uMin = -1.4;
  const uMax = 1.4;
  const vMin = -3.3 * Math.PI;
  const vMax = 3.3 * Math.PI;
  const wScaleX = (u: number) => wPanel.left + ((u - uMin) / (uMax - uMin)) * wPanel.width;
  const wScaleY = (v: number) =>
    wPanel.top + (1 - (v - vMin) / (vMax - vMin)) * wPanel.height;

  const logSheets = [-1, 0, 1].map((k) => ({
    k,
    v: theta + 2 * Math.PI * k,
  }));

  // Hyperbolic bridge plot geometry (640 x 312)
  const hHeight = 312;
  const hPad = { top: 22, right: 24, bottom: 28, left: 48 };
  const hPlotW = width - hPad.left - hPad.right;
  const hPlotH = hHeight - hPad.top - hPad.bottom;
  const hyMinX = -2.0;
  const hyMaxX = 2.0;
  const hyMinY = -4.2;
  const hyMaxY = 4.2;
  const hScaleX = (x: number) => hPad.left + ((x - hyMinX) / (hyMaxX - hyMinX)) * hPlotW;
  const hScaleY = (y: number) =>
    hPad.top + (1 - (y - hyMinY) / (hyMaxY - hyMinY)) * hPlotH;

  const coshY = Math.cosh(probeY);
  const sinhY = Math.sinh(probeY);
  const cosY = Math.cos(probeY);
  const sinY = Math.sin(probeY);
  const hypIdentity = coshY * coshY - sinhY * sinhY;

  const buildCurvePath = (fn: (v: number) => number) => {
    const steps = 90;
    return Array.from({ length: steps + 1 }, (_, idx) => {
      const xv = hyMinX + (idx / steps) * (hyMaxX - hyMinX);
      const yv = fn(xv);
      return `${idx === 0 ? 'M' : 'L'} ${hScaleX(xv).toFixed(1)} ${hScaleY(yv).toFixed(1)}`;
    }).join(' ');
  };

  const coshPath = useMemo(() => buildCurvePath((v) => Math.cosh(v)), []);
  const sinhPath = useMemo(() => buildCurvePath((v) => Math.sinh(v)), []);
  const cosPath = useMemo(() => buildCurvePath((v) => Math.cos(v)), []);
  const sinPath = useMemo(() => buildCurvePath((v) => Math.sin(v)), []);

  const formulaTex =
    mode === 'log'
      ? String.raw`\operatorname{Ln} z = \ln(${modR.toFixed(2)}) + i(${thetaPi.toFixed(2)}\pi) = ${lnR.toFixed(3)} ${theta >= 0 ? '+' : '-'} ${Math.abs(theta).toFixed(3)}i`
      : String.raw`\cos(i y_0) = \cosh(${probeY.toFixed(2)}) = ${coshY.toFixed(3)}, \qquad \dfrac{\sin(i y_0)}{i} = \sinh(${probeY.toFixed(2)}) = ${sinhY.toFixed(3)}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'log'
              ? 'Complex Logarithm & Branch Cut'
              : 'Circular & Hyperbolic Bridge'}
          </p>

          {mode === 'log' ? (
            <div
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
                nearBranchCut
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-emerald-700 dark:text-emerald-400'
              }`}
            >
              {nearBranchCut ? (
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>{nearBranchCut ? 'Near Branch Cut' : 'Principal Sheet'}</span>
            </div>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <KatexInline tex="\cosh^2 y - \sinh^2 y = 1" />
              </span>
            </div>
          )}
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'log' ? (
              <svg
                viewBox={`0 0 ${width} ${height}`}
                role="img"
                aria-label="Mapping from the complex z-plane with branch cut to multi-valued sheets in the w equals ln z plane"
                className="h-auto w-full select-none"
              >
                <defs>
                  <clipPath id="log-z-clip">
                    <rect
                      x={zPanel.left}
                      y={zPanel.top}
                      width={zPanel.size}
                      height={zPanel.size}
                    />
                  </clipPath>
                  <clipPath id="log-w-clip">
                    <rect
                      x={wPanel.left}
                      y={wPanel.top}
                      width={wPanel.width}
                      height={wPanel.height}
                    />
                  </clipPath>
                  <marker
                    id="log-arrow-blue"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6"
                    markerHeight="6"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                  </marker>
                </defs>

                {/* Panel Headers */}
                <text
                  x={zPanel.left + zPanel.size / 2}
                  y={18}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="var(--diagram-ink-soft)"
                >
                  z-plane (Branch cut on negative real axis)
                </text>
                <text
                  x={wPanel.left + wPanel.width / 2}
                  y={18}
                  textAnchor="middle"
                  fontSize="11.5"
                  fontWeight="600"
                  fill="var(--diagram-ink-soft)"
                >
                  w = ln z plane (Sheets separated by 2&#960;i)
                </text>

                {/* LEFT PANEL: z-plane */}
                <g clipPath="url(#log-z-clip)">
                  {[-2, -1, 0, 1, 2].map((gv) => (
                    <g key={`zg-${gv}`}>
                      <line
                        x1={zScaleX(gv)}
                        y1={zPanel.top}
                        x2={zScaleX(gv)}
                        y2={zPanel.top + zPanel.size}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                      <line
                        x1={zPanel.left}
                        y1={zScaleY(gv)}
                        x2={zPanel.left + zPanel.size}
                        y2={zScaleY(gv)}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                    </g>
                  ))}

                  {/* Axes */}
                  <line
                    x1={zPanel.left}
                    y1={zCy}
                    x2={zPanel.left + zPanel.size}
                    y2={zCy}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.3"
                  />
                  <line
                    x1={zCx}
                    y1={zPanel.top}
                    x2={zCx}
                    y2={zPanel.top + zPanel.size}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.3"
                  />

                  {/* Unit circle & modulus circle */}
                  <circle
                    cx={zCx}
                    cy={zCy}
                    r={zUnitPx}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="1.2"
                    strokeDasharray="3 3"
                    opacity="0.6"
                  />
                  <circle
                    cx={zCx}
                    cy={zCy}
                    r={modR * zUnitPx}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.2"
                    opacity="0.3"
                  />

                  {/* Branch cut along (-infty, 0] */}
                  <line
                    x1={zPanel.left}
                    y1={zCy}
                    x2={zCx}
                    y2={zCy}
                    stroke="var(--diagram-rose)"
                    strokeWidth="2.6"
                    strokeDasharray="6 4"
                  />
                  <circle
                    cx={zCx}
                    cy={zCy}
                    r="3.8"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-rose)"
                    strokeWidth="2"
                  />

                  {/* Angle arc */}
                  {angleArcPath && (
                    <path
                      d={angleArcPath}
                      fill="none"
                      stroke="var(--diagram-emerald)"
                      strokeWidth="1.8"
                    />
                  )}

                  {/* Vector z */}
                  <line
                    x1={zCx}
                    y1={zCy}
                    x2={zScaleX(zRe)}
                    y2={zScaleY(zIm)}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.2"
                    markerEnd="url(#log-arrow-blue)"
                  />
                  <circle
                    cx={zScaleX(zRe)}
                    cy={zScaleY(zIm)}
                    r="4.5"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.3"
                  />
                  <text
                    x={zScaleX(zRe * 1.15)}
                    y={zScaleY(zIm * 1.15) + 4}
                    textAnchor="middle"
                    fontSize="11.5"
                    fontWeight="700"
                    fill="var(--diagram-blue)"
                  >
                    z
                  </text>
                </g>

                <rect
                  x={zPanel.left}
                  y={zPanel.top}
                  width={zPanel.size}
                  height={zPanel.size}
                  fill="none"
                  stroke="var(--diagram-ink-soft)"
                  strokeWidth="1.2"
                />

                {[-2, -1, 0, 1, 2].map((xv) => (
                  <text
                    key={`lzt-${xv}`}
                    x={zScaleX(xv)}
                    y={zPanel.top + zPanel.size + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    {xv}
                  </text>
                ))}
                {[-2, 0, 2].map((yv) => (
                  <text
                    key={`lzy-${yv}`}
                    x={zPanel.left - 6}
                    y={zScaleY(yv) + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    {yv === 0 ? '0' : `${yv}i`}
                  </text>
                ))}

                {/* RIGHT PANEL: w = ln z plane */}
                <g clipPath="url(#log-w-clip)">
                  {/* Shaded principal strip (-pi, pi] */}
                  <rect
                    x={wPanel.left}
                    y={wScaleY(Math.PI)}
                    width={wPanel.width}
                    height={wScaleY(-Math.PI) - wScaleY(Math.PI)}
                    fill="var(--diagram-emerald)"
                    fillOpacity="0.11"
                  />

                  {/* Sheet boundary lines at -3pi, -pi, +pi, +3pi */}
                  {[-3, -1, 1, 3].map((mult) => (
                    <line
                      key={`wb-${mult}`}
                      x1={wPanel.left}
                      y1={wScaleY(mult * Math.PI)}
                      x2={wPanel.left + wPanel.width}
                      y2={wScaleY(mult * Math.PI)}
                      stroke={Math.abs(mult) === 1 ? 'var(--diagram-rose)' : 'var(--diagram-grid)'}
                      strokeWidth={Math.abs(mult) === 1 ? '1.3' : '1'}
                      strokeDasharray={Math.abs(mult) === 1 ? '5 4' : undefined}
                    />
                  ))}

                  {/* Zero axes in w-plane */}
                  <line
                    x1={wPanel.left}
                    y1={wScaleY(0)}
                    x2={wPanel.left + wPanel.width}
                    y2={wScaleY(0)}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.2"
                  />
                  <line
                    x1={wScaleX(0)}
                    y1={wPanel.top}
                    x2={wScaleX(0)}
                    y2={wPanel.top + wPanel.height}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.2"
                  />

                  {/* Vertical line u = ln|z| */}
                  <line
                    x1={wScaleX(lnR)}
                    y1={wPanel.top}
                    x2={wScaleX(lnR)}
                    y2={wPanel.top + wPanel.height}
                    stroke="var(--diagram-blue)"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                    opacity="0.7"
                  />

                  {/* Multi-valued dots k = -1, 0, +1 */}
                  {logSheets.map((sheet) => {
                    const px = wScaleX(lnR);
                    const py = wScaleY(sheet.v);
                    const isPrincipal = sheet.k === 0;
                    const labelOffset = lnR > 0.55 ? -10 : 10;
                    const anchor = lnR > 0.55 ? 'end' : 'start';
                    return (
                      <g key={`sheet-${sheet.k}`}>
                        <circle
                          cx={px}
                          cy={py}
                          r={isPrincipal ? 5 : 4.2}
                          fill={isPrincipal ? 'var(--diagram-emerald)' : 'var(--diagram-surface)'}
                          stroke={isPrincipal ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
                          strokeWidth="2.2"
                        />
                        <text
                          x={px + labelOffset}
                          y={py + 3.5}
                          textAnchor={anchor}
                          fontSize="10.5"
                          fontWeight={isPrincipal ? '700' : '600'}
                          fill={isPrincipal ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
                        >
                          k={sheet.k === 1 ? '+1' : sheet.k}
                        </text>
                      </g>
                    );
                  })}
                </g>

                <rect
                  x={wPanel.left}
                  y={wPanel.top}
                  width={wPanel.width}
                  height={wPanel.height}
                  fill="none"
                  stroke="var(--diagram-ink-soft)"
                  strokeWidth="1.2"
                />

                {[-1, 0, 1].map((uv) => (
                  <text
                    key={`lwt-${uv}`}
                    x={wScaleX(uv)}
                    y={wPanel.top + wPanel.height + 15}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    {uv}
                  </text>
                ))}
                {[
                  { val: -3 * Math.PI, label: '-3\u03c0i' },
                  { val: -Math.PI, label: '-\u03c0i' },
                  { val: 0, label: '0' },
                  { val: Math.PI, label: '\u03c0i' },
                  { val: 3 * Math.PI, label: '3\u03c0i' },
                ].map((tick) => (
                  <text
                    key={`lwy-${tick.label}`}
                    x={wPanel.left - 6}
                    y={wScaleY(tick.val) + 3.5}
                    textAnchor="end"
                    fontSize="9.8"
                    fill="var(--diagram-muted)"
                  >
                    {tick.label}
                  </text>
                ))}
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${width} ${hHeight}`}
                role="img"
                aria-label="Comparison of hyperbolic cosh and sinh against oscillatory cosine and sine"
                className="h-auto w-full select-none"
              >
                <defs>
                  <clipPath id="hyp-plot-clip">
                    <rect x={hPad.left} y={hPad.top} width={hPlotW} height={hPlotH} />
                  </clipPath>
                </defs>

                <g clipPath="url(#hyp-plot-clip)">
                  {[-4, -2, 0, 2, 4].map((yv) => (
                    <line
                      key={`hg-y-${yv}`}
                      x1={hPad.left}
                      y1={hScaleY(yv)}
                      x2={width - hPad.right}
                      y2={hScaleY(yv)}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                  ))}
                  {[-2, -1, 0, 1, 2].map((xv) => (
                    <line
                      key={`hg-x-${xv}`}
                      x1={hScaleX(xv)}
                      y1={hPad.top}
                      x2={hScaleX(xv)}
                      y2={hHeight - hPad.bottom}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Axes */}
                  <line
                    x1={hPad.left}
                    y1={hScaleY(0)}
                    x2={width - hPad.right}
                    y2={hScaleY(0)}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.3"
                  />
                  <line
                    x1={hScaleX(0)}
                    y1={hPad.top}
                    x2={hScaleX(0)}
                    y2={hHeight - hPad.bottom}
                    stroke="var(--diagram-border)"
                    strokeWidth="1.3"
                  />

                  {/* Bounded circular curves cos y and sin y */}
                  <path
                    d={cosPath}
                    fill="none"
                    stroke="var(--diagram-rose)"
                    strokeWidth="1.6"
                    strokeDasharray="5 4"
                    opacity="0.85"
                  />
                  <path
                    d={sinPath}
                    fill="none"
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.6"
                    strokeDasharray="3 3"
                    opacity="0.85"
                  />

                  {/* Unbounded hyperbolic curves cosh y and sinh y */}
                  <path
                    d={coshPath}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.4"
                  />
                  <path
                    d={sinhPath}
                    fill="none"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.4"
                  />

                  {/* Vertical probe at y0 */}
                  <line
                    x1={hScaleX(probeY)}
                    y1={hPad.top}
                    x2={hScaleX(probeY)}
                    y2={hHeight - hPad.bottom}
                    stroke="var(--diagram-ink-soft)"
                    strokeWidth="1.3"
                    strokeDasharray="3 3"
                    opacity="0.65"
                  />

                  <circle
                    cx={hScaleX(probeY)}
                    cy={hScaleY(cosY)}
                    r="3.5"
                    fill="var(--diagram-rose)"
                  />
                  <circle
                    cx={hScaleX(probeY)}
                    cy={hScaleY(sinY)}
                    r="3.5"
                    fill="var(--diagram-amber)"
                  />
                  <circle
                    cx={hScaleX(probeY)}
                    cy={hScaleY(coshY)}
                    r="4.5"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx={hScaleX(probeY)}
                    cy={hScaleY(sinhY)}
                    r="4.5"
                    fill="var(--diagram-surface)"
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.2"
                  />
                </g>

                <rect
                  x={hPad.left}
                  y={hPad.top}
                  width={hPlotW}
                  height={hPlotH}
                  fill="none"
                  stroke="var(--diagram-ink-soft)"
                  strokeWidth="1.2"
                />

                {[-2, -1, 0, 1, 2].map((xv) => (
                  <text
                    key={`hxt-${xv}`}
                    x={hScaleX(xv)}
                    y={hHeight - hPad.bottom + 15}
                    textAnchor="middle"
                    fontSize="10.5"
                    fill="var(--diagram-muted)"
                  >
                    {xv}
                  </text>
                ))}
                {[-4, -2, 0, 2, 4].map((yv) => (
                  <text
                    key={`hyt-${yv}`}
                    x={hPad.left - 8}
                    y={hScaleY(yv) + 3.5}
                    textAnchor="end"
                    fontSize="10.5"
                    fill="var(--diagram-muted)"
                  >
                    {yv}
                  </text>
                ))}
              </svg>
            )}

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {mode === 'log' ? (
                <>
                  Left: polar input <KatexInline tex="z = r e^{i\theta}" /> · Right: logarithmic
                  sheets <KatexInline tex="w = \ln r + i(\theta + 2\pi k)" />
                </>
              ) : (
                <>
                  Horizontal axis: imaginary shift <KatexInline tex="y" /> in{' '}
                  <KatexInline tex="\cos(i y)" /> and <KatexInline tex="\sin(i y)" />
                </>
              )}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              {mode === 'log' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full bg-emerald-700 dark:bg-emerald-400" />
                    Principal <KatexInline tex="\operatorname{Ln} z" /> (<KatexInline tex="k=0" />)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-blue-700 bg-white dark:border-blue-400 dark:bg-slate-900" />
                    Other Sheets (<KatexInline tex="k = \pm 1" />)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-700 dark:border-rose-400" />
                    Branch Cut <KatexInline tex="(-\infty, 0]" />
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                    <KatexInline tex="\cosh y = \cos(i y)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                    <KatexInline tex="\sinh y = \sin(i y)/i" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-700 dark:border-rose-400" />
                    <KatexInline tex="\cos y" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                    <KatexInline tex="\sin y" />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Exploration Mode
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setMode('log')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'log'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Complex Log &amp; Sheets (<KatexInline tex="\ln z" />)
              </button>
              <button
                type="button"
                onClick={() => setMode('hyperbolic')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'hyperbolic'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Hyperbolic Bridge (<KatexInline tex="\cosh y, \sinh y" />)
              </button>
            </div>
          </div>

          {mode === 'log' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-log-r"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Modulus <KatexInline tex="r = |z|" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`r = ${modR.toFixed(2)}`} />
                  </span>
                </div>
                <input
                  id="slider-log-r"
                  type="range"
                  min="0.40"
                  max="2.80"
                  step="0.05"
                  value={modR}
                  onChange={(e) => setModR(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-log-theta"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Principal <KatexInline tex="\operatorname{Arg} z" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`\\theta = ${thetaPi.toFixed(2)}\\pi`} />
                  </span>
                </div>
                <input
                  id="slider-log-theta"
                  type="range"
                  min="-0.98"
                  max="1.00"
                  step="0.02"
                  value={thetaPi}
                  onChange={(e) => setThetaPi(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Real part <KatexInline tex="\ln|z|" />
                  </span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {lnR.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    Principal <KatexInline tex="\operatorname{Im}(\operatorname{Ln} z)" />
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {theta.toFixed(4)} rad
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Sheet Spacing</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex="2\pi i \approx 6.2832i" />
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label
                    htmlFor="slider-hyp-y"
                    className="font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Probe Coordinate <KatexInline tex="y_0" />
                  </label>
                  <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline tex={`y_0 = ${probeY.toFixed(2)}`} />
                  </span>
                </div>
                <input
                  id="slider-hyp-y"
                  type="range"
                  min="-1.80"
                  max="1.80"
                  step="0.05"
                  value={probeY}
                  onChange={(e) => setProbeY(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
                />
              </div>

              <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\cosh y_0 = \cos(i y_0)" />
                  </span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {coshY.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\sinh y_0 = \sin(i y_0)/i" />
                  </span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {sinhY.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\cos y_0" /> (Real Axis)
                  </span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">
                    {cosY.toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>
                    <KatexInline tex="\cosh^2 y_0 - \sinh^2 y_0" />
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    {hypIdentity.toFixed(4)}
                  </span>
                </div>
              </div>
            </>
          )}

          <button
            type="button"
            onClick={() => {
              setMode('log');
              setModR(1.6);
              setThetaPi(0.4);
              setProbeY(0.9);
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

type LinearRegime = 'unique' | 'infinite' | 'inconsistent';

function formatMatrixVal(v: number): string {
  const cleaned = Math.abs(v) < 1e-8 ? 0 : v;
  if (Math.abs(cleaned - Math.round(cleaned)) < 1e-6) {
    return `${Math.round(cleaned)}`;
  }
  return cleaned.toFixed(2).replace(/\.?0+$/, '');
}

function LinearSystemsRrefVisual() {
  // Equation 1 fixed cleanly: 2x - y = 1
  const a11 = 2;
  const a12 = -1;
  const b1 = 1;

  // Interactive Equation 2: a21 x + a22 y = b2
  const [a21, setA21] = useState(1);
  const [a22, setA22] = useState(1);
  const [b2, setB2] = useState(2);

  const det = a11 * a22 - a12 * a21;

  // Compute exact 2x3 RREF of [[a11, a12, b1], [a21, a22, b2]]
  const { rrefRows, rankA, rankAug, nullityA, regime, solX, solY } = useMemo(() => {
    const eps = 1e-9;
    const mat = [
      [a11, a12, b1],
      [a21, a22, b2],
    ];

    let pivotRow = 0;
    const pivotCols: number[] = [];

    for (let col = 0; col < 3 && pivotRow < 2; col += 1) {
      let best = pivotRow;
      for (let r = pivotRow + 1; r < 2; r += 1) {
        if (Math.abs(mat[r][col]) > Math.abs(mat[best][col])) {
          best = r;
        }
      }
      if (Math.abs(mat[best][col]) < eps) continue;

      if (best !== pivotRow) {
        const tmp = mat[pivotRow];
        mat[pivotRow] = mat[best];
        mat[best] = tmp;
      }

      const pivVal = mat[pivotRow][col];
      for (let c = col; c < 3; c += 1) {
        mat[pivotRow][c] /= pivVal;
      }

      for (let r = 0; r < 2; r += 1) {
        if (r === pivotRow) continue;
        const factor = mat[r][col];
        if (Math.abs(factor) < eps) continue;
        for (let c = col; c < 3; c += 1) {
          mat[r][c] -= factor * mat[pivotRow][c];
        }
      }

      pivotCols.push(col);
      pivotRow += 1;
    }

    const rA = pivotCols.filter((c) => c < 2).length;
    const rAug = pivotCols.length;
    const nA = 2 - rA;

    let reg: LinearRegime = 'unique';
    let sx: number | null = null;
    let sy: number | null = null;

    if (rAug > rA) {
      reg = 'inconsistent';
    } else if (rA < 2) {
      reg = 'infinite';
    } else {
      reg = 'unique';
      sx = (b1 * a22 - a12 * b2) / det;
      sy = (a11 * b2 - b1 * a21) / det;
    }

    return {
      rrefRows: mat,
      rankA: rA,
      rankAug: rAug,
      nullityA: nA,
      regime: reg,
      solX: sx,
      solY: sy,
    };
  }, [a21, a22, b2, det]);

  // SVG Coordinate Geometry
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 8.4; // y in [-4.2, 4.2], 1:1 aspect
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const getLineSegment = (ca: number, cb: number, cc: number) => {
    const eps = 1e-6;
    if (Math.abs(ca) < eps && Math.abs(cb) < eps) return null;
    const pts: Array<{ x: number; y: number }> = [];
    const xBound = (plotW / 2) / unitPx + 0.5;
    const yBound = 4.6;
    if (Math.abs(cb) >= eps) {
      pts.push({ x: -xBound, y: (cc - ca * -xBound) / cb });
      pts.push({ x: xBound, y: (cc - ca * xBound) / cb });
    } else {
      const xVal = cc / ca;
      pts.push({ x: xVal, y: -yBound });
      pts.push({ x: xVal, y: yBound });
    }
    return {
      x1: scaleX(pts[0].x),
      y1: scaleY(pts[0].y),
      x2: scaleX(pts[1].x),
      y2: scaleY(pts[1].y),
    };
  };

  const seg1 = getLineSegment(a11, a12, b1);
  const seg2 = getLineSegment(a21, a22, b2);

  const augMatrixTex = String.raw`\left[\begin{array}{cc|c} ${a11} & ${a12} & ${b1} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} & ${formatMatrixVal(b2)} \end{array}\right]`;
  const rrefMatrixTex = String.raw`\left[\begin{array}{cc|c} ${formatMatrixVal(rrefRows[0][0])} & ${formatMatrixVal(rrefRows[0][1])} & ${formatMatrixVal(rrefRows[0][2])} \\ ${formatMatrixVal(rrefRows[1][0])} & ${formatMatrixVal(rrefRows[1][1])} & ${formatMatrixVal(rrefRows[1][2])} \end{array}\right]`;
  const formulaTex = String.raw`${augMatrixTex} \;\longrightarrow\; \operatorname{rref} = ${rrefMatrixTex}`;

  const eq2Sign = a22 >= 0 ? '+' : '-';
  const eq2Tex = `${formatMatrixVal(a21)}x ${eq2Sign} ${formatMatrixVal(Math.abs(a22))}y = ${formatMatrixVal(b2)}`;

  const applyPreset = (preset: LinearRegime) => {
    if (preset === 'unique') {
      setA21(1);
      setA22(1);
      setB2(2);
    } else if (preset === 'infinite') {
      setA21(4);
      setA22(-2);
      setB2(2);
    } else {
      setA21(4);
      setA22(-2);
      setB2(5);
    }
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · 2x2 Linear System, Rank &amp; RREF
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              regime === 'unique'
                ? 'text-emerald-700 dark:text-emerald-400'
                : regime === 'infinite'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {regime === 'inconsistent' ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {regime === 'unique'
                ? 'Unique Solution (Rank 2)'
                : regime === 'infinite'
                ? 'Infinitely Many (Rank 1)'
                : 'Inconsistent (No Solution)'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Coordinate plot of two linear equations showing intersecting, coincident, or parallel lines"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="linsys-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              <g clipPath="url(#linsys-plot-clip)">
                {/* Gridlines */}
                {[-6, -4, -2, 0, 2, 4, 6].map((xv) => (
                  <line
                    key={`lgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-4, -2, 0, 2, 4].map((yv) => (
                  <line
                    key={`lgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Line 1: 2x - y = 1 */}
                {seg1 && (
                  <line
                    x1={seg1.x1}
                    y1={seg1.y1}
                    x2={seg1.x2}
                    y2={seg1.y2}
                    stroke="var(--diagram-blue)"
                    strokeWidth={regime === 'infinite' ? '4.5' : '2.4'}
                    opacity={regime === 'infinite' ? '0.45' : '0.95'}
                  />
                )}

                {/* Line 2: a21 x + a22 y = b2 */}
                {seg2 && (
                  <line
                    x1={seg2.x1}
                    y1={seg2.y1}
                    x2={seg2.x2}
                    y2={seg2.y2}
                    stroke={
                      regime === 'inconsistent'
                        ? 'var(--diagram-rose)'
                        : regime === 'infinite'
                        ? 'var(--diagram-amber)'
                        : 'var(--diagram-emerald)'
                    }
                    strokeWidth="2.4"
                    strokeDasharray={regime === 'infinite' ? '7 5' : undefined}
                  />
                )}

                {/* Intersection Point when Unique */}
                {regime === 'unique' && solX !== null && solY !== null && (
                  <>
                    <line
                      x1={scaleX(solX)}
                      y1={scaleY(solY)}
                      x2={scaleX(solX)}
                      y2={cy}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1={scaleX(solX)}
                      y1={scaleY(solY)}
                      x2={cx}
                      y2={scaleY(solY)}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <circle
                      cx={scaleX(solX)}
                      cy={scaleY(solY)}
                      r="5.5"
                      fill="var(--diagram-surface)"
                      stroke="var(--diagram-ink)"
                      strokeWidth="2.4"
                    />
                    <text
                      x={scaleX(solX) + 10}
                      y={scaleY(solY) - 8}
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-ink)"
                    >
                      ({solX.toFixed(2)}, {solY.toFixed(2)})
                    </text>
                  </>
                )}
              </g>

              {/* Frame */}
              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-6, -4, -2, 0, 2, 4, 6].map((xv) => (
                <text
                  key={`lxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-4, -2, 0, 2, 4].map((yv) => (
                <text
                  key={`lyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Row 1 fixed: <KatexInline tex="2x - y = 1" /> · Row 2 tuned:{' '}
              <KatexInline tex={eq2Tex} />
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Line 1 (<KatexInline tex="2x - y = 1" />)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  className={`inline-block h-0.5 w-4 ${
                    regime === 'inconsistent'
                      ? 'bg-rose-700 dark:bg-rose-400'
                      : regime === 'infinite'
                      ? 'bg-amber-600 dark:bg-amber-400'
                      : 'bg-emerald-700 dark:bg-emerald-400'
                  }`}
                />
                Line 2 (<KatexInline tex={eq2Tex} />)
              </span>
              {regime === 'unique' && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-2.5 w-2.5 rounded-full border-2 border-slate-900 bg-white dark:border-slate-100 dark:bg-slate-900" />
                  Intersection <KatexInline tex="(x^*, y^*)" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Solution Regime Presets
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('unique')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'unique'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Unique Solution (<KatexInline tex="r = 2" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('infinite')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'infinite'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Coincident Lines (<KatexInline tex="r = r_{\text{aug}} = 1" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('inconsistent')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  regime === 'inconsistent'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Parallel Inconsistent (<KatexInline tex="r < r_{\text{aug}}" />)
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-a21"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 <KatexInline tex="x" />-coeff <KatexInline tex="a_{21}" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`a_{21} = ${formatMatrixVal(a21)}`} />
              </span>
            </div>
            <input
              id="slider-rref-a21"
              type="range"
              min="-4.0"
              max="4.0"
              step="0.5"
              value={a21}
              onChange={(e) => setA21(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-a22"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 <KatexInline tex="y" />-coeff <KatexInline tex="a_{22}" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`a_{22} = ${formatMatrixVal(a22)}`} />
              </span>
            </div>
            <input
              id="slider-rref-a22"
              type="range"
              min="-4.0"
              max="4.0"
              step="0.5"
              value={a22}
              onChange={(e) => setA22(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-rref-b2"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Row 2 RHS <KatexInline tex="b_2" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                <KatexInline tex={`b_2 = ${formatMatrixVal(b2)}`} />
              </span>
            </div>
            <input
              id="slider-rref-b2"
              type="range"
              min="-4.0"
              max="6.0"
              step="0.5"
              value={b2}
              onChange={(e) => setB2(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3.5 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{rank}(A)" /> /{' '}
                <KatexInline tex="\operatorname{rank}[A\mid\mathbf{b}]" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {rankA} / {rankAug}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{nullity}(A)" /> (<KatexInline tex="2 - r" />)
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {nullityA}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\det(A)" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {formatMatrixVal(det)}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => applyPreset('unique')}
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

type MatrixPresetId = 'rotation' | 'shear' | 'scale' | 'singular';

function MatrixAlgebraVisual() {
  const [a11, setA11] = useState(0.75);
  const [a12, setA12] = useState(-0.75);
  const [a21, setA21] = useState(0.75);
  const [a22, setA22] = useState(0.75);

  const det = a11 * a22 - a12 * a21;
  const trace = a11 + a22;
  const isSingular = Math.abs(det) < 1e-6;
  const isSymmetric = Math.abs(a12 - a21) < 1e-6;
  const atA00 = a11 * a11 + a21 * a21;
  const atA01 = a11 * a12 + a21 * a22;
  const atA11 = a12 * a12 + a22 * a22;
  const isOrthogonal =
    Math.abs(atA00 - 1) < 0.08 && Math.abs(atA11 - 1) < 0.08 && Math.abs(atA01) < 0.08;

  const applyPreset = (preset: MatrixPresetId) => {
    if (preset === 'rotation') {
      setA11(0.75);
      setA12(-0.75);
      setA21(0.75);
      setA22(0.75);
    } else if (preset === 'shear') {
      setA11(1.0);
      setA12(1.0);
      setA21(0.0);
      setA22(1.0);
    } else if (preset === 'scale') {
      setA11(1.5);
      setA12(0.0);
      setA21(0.0);
      setA22(0.75);
    } else {
      setA11(1.0);
      setA12(1.0);
      setA21(1.0);
      setA22(1.0);
    }
  };

  // SVG coordinate setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 5.4; // y in [-2.7, 2.7]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  // Transformed vertices of unit square [0,1]^2: O, e1, e1+e2, e2
  const p0 = { x: 0, y: 0 };
  const p1 = { x: a11, y: a21 };
  const p2 = { x: a11 + a12, y: a21 + a22 };
  const p3 = { x: a12, y: a22 };

  const polyPath = [p0, p1, p2, p3]
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
    .join(' ') + ' Z';

  const aTex = String.raw`A = \begin{bmatrix} ${formatMatrixVal(a11)} & ${formatMatrixVal(a12)} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} \end{bmatrix}`;
  const invTex = isSingular
    ? String.raw`\det(A) = 0 \implies A^{-1}\text{ does not exist}`
    : String.raw`A^{-1} = \begin{bmatrix} ${formatMatrixVal(a22 / det)} & ${formatMatrixVal(-a12 / det)} \\ ${formatMatrixVal(-a21 / det)} & ${formatMatrixVal(a11 / det)} \end{bmatrix}`;
  const formulaTex = String.raw`${aTex}, \qquad ${invTex}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · 2x2 Matrix Action &amp; Inverse
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isSingular
                ? 'text-rose-700 dark:text-rose-400'
                : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {isSingular ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isSingular
                ? 'Singular (No Inverse)'
                : isOrthogonal
                ? 'Near-Orthogonal & Invertible'
                : isSymmetric
                ? 'Symmetric & Invertible'
                : 'Invertible (Nonsingular)'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Geometric transformation of the unit square and basis vectors by a 2 by 2 matrix"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="mat-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="mat-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="mat-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
              </defs>

              <g clipPath="url(#mat-plot-clip)">
                {/* Gridlines */}
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                  <line
                    key={`mgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-2, -1, 0, 1, 2].map((yv) => (
                  <line
                    key={`mgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Reference Unit Square [0,1]^2 */}
                <rect
                  x={scaleX(0)}
                  y={scaleY(1)}
                  width={unitPx}
                  height={unitPx}
                  fill="var(--diagram-faint)"
                  fillOpacity="0.08"
                  stroke="var(--diagram-faint)"
                  strokeWidth="1.3"
                  strokeDasharray="4 3"
                />

                {/* Transformed Parallelogram A([0,1]^2) */}
                <path
                  d={polyPath}
                  fill={isSingular ? 'var(--diagram-rose)' : 'var(--diagram-blue)'}
                  fillOpacity={isSingular ? '0.16' : '0.14'}
                  stroke={isSingular ? 'var(--diagram-rose)' : 'var(--diagram-blue)'}
                  strokeWidth={isSingular ? '2.4' : '1.6'}
                />

                {/* Transformed Basis Vector A e1 */}
                {(Math.abs(a11) > 1e-4 || Math.abs(a21) > 1e-4) && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(a11)}
                      y2={scaleY(a21)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.5"
                      markerEnd="url(#mat-arrow-blue)"
                    />
                    <text
                      x={scaleX(a11) + (a11 >= 0 ? 10 : -12)}
                      y={scaleY(a21) + (a21 >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-blue)"
                    >
                      Ae&#8321;
                    </text>
                  </>
                )}

                {/* Transformed Basis Vector A e2 */}
                {(Math.abs(a12) > 1e-4 || Math.abs(a22) > 1e-4) && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(a12)}
                      y2={scaleY(a22)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.5"
                      markerEnd="url(#mat-arrow-emerald)"
                    />
                    <text
                      x={scaleX(a12) + (a12 >= 0 ? 10 : -12)}
                      y={scaleY(a22) + (a22 >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      Ae&#8322;
                    </text>
                  </>
                )}
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                <text
                  key={`mxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-2, -1, 0, 1, 2].map((yv) => (
                <text
                  key={`myt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              Dashed square: unit cell <KatexInline tex="[0, 1]^2" /> · Solid region: image under{' '}
              <KatexInline tex="A" /> (columns <KatexInline tex="A\mathbf{e}_1, A\mathbf{e}_2" />)
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Column 1 <KatexInline tex="A\mathbf{e}_1" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Column 2 <KatexInline tex="A\mathbf{e}_2" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-2.5 w-2.5 border border-dashed border-slate-500 bg-slate-200/50 dark:border-slate-400 dark:bg-slate-800" />
                Unit Square
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Matrix Operator Presets
            </p>
            <div className="mt-2 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => applyPreset('rotation')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Rotate (<KatexInline tex="45^\circ" />)
              </button>
              <button
                type="button"
                onClick={() => applyPreset('shear')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Shear
              </button>
              <button
                type="button"
                onClick={() => applyPreset('scale')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Diagonal Scale
              </button>
              <button
                type="button"
                onClick={() => applyPreset('singular')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Singular Collapse
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a11"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{11}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a11)}
                </span>
              </div>
              <input
                id="slider-mat-a11"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a11}
                onChange={(e) => setA11(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a12"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{12}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a12)}
                </span>
              </div>
              <input
                id="slider-mat-a12"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a12}
                onChange={(e) => setA12(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a21"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{21}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a21)}
                </span>
              </div>
              <input
                id="slider-mat-a21"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a21}
                onChange={(e) => setA21(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-mat-a22"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{22}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a22)}
                </span>
              </div>
              <input
                id="slider-mat-a22"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.25"
                value={a22}
                onChange={(e) => setA22(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Trace <KatexInline tex="\operatorname{Tr}(A)" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {formatMatrixVal(trace)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Area Factor <KatexInline tex="ad - bc" />
              </span>
              <span
                className={`font-semibold ${
                  isSingular
                    ? 'text-rose-700 dark:text-rose-400'
                    : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {formatMatrixVal(det)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Symmetric (<KatexInline tex="A^T = A" />)
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {isSymmetric ? 'Yes' : 'No'}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => applyPreset('rotation')}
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

type DetGramMode = 'det' | 'gram';

function DeterminantsInnerProductsVisual() {
  const [mode, setMode] = useState<DetGramMode>('det');
  const [ux, setUx] = useState(2.2);
  const [uy, setUy] = useState(0.6);
  const [vx, setVx] = useState(0.8);
  const [vy, setVy] = useState(2.0);

  const detVal = ux * vy - uy * vx;
  const area = Math.abs(detVal);
  const uNormSq = ux * ux + uy * uy;
  const vNormSq = vx * vx + vy * vy;
  const uNorm = Math.sqrt(uNormSq);
  const vNorm = Math.sqrt(vNormSq);
  const dotProd = ux * vx + uy * vy;

  const projScalar = uNormSq > 1e-8 ? dotProd / uNormSq : 0;
  const projX = projScalar * ux;
  const projY = projScalar * uy;
  const perpX = vx - projX;
  const perpY = vy - projY;
  const perpNorm = Math.hypot(perpX, perpY);
  const cosTheta = uNorm > 1e-6 && vNorm > 1e-6 ? Math.max(-1, Math.min(1, dotProd / (uNorm * vNorm))) : 1;
  const angleDeg = (Math.acos(cosTheta) * 180) / Math.PI;

  const isCollinear = Math.abs(detVal) < 0.08;

  // SVG setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 6.8; // y in [-3.4, 3.4]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const paraPath = [
    { x: 0, y: 0 },
    { x: ux, y: uy },
    { x: ux + vx, y: uy + vy },
    { x: vx, y: vy },
  ]
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${scaleX(pt.x).toFixed(1)} ${scaleY(pt.y).toFixed(1)}`)
    .join(' ') + ' Z';

  // Right angle corner path between projection p and orthogonal v_perp
  const rightAnglePath = useMemo(() => {
    if (uNorm < 0.25 || perpNorm < 0.25) return '';
    const eps = 0.24;
    const uHatX = ux / uNorm;
    const uHatY = uy / uNorm;
    const nHatX = perpX / perpNorm;
    const nHatY = perpY / perpNorm;
    const signU = projScalar >= 0 ? -1 : 1;
    const pA = { x: projX + signU * eps * uHatX, y: projY + signU * eps * uHatY };
    const pB = { x: pA.x + eps * nHatX, y: pA.y + eps * nHatY };
    const pC = { x: projX + eps * nHatX, y: projY + eps * nHatY };
    return `M ${scaleX(pA.x).toFixed(1)} ${scaleY(pA.y).toFixed(1)} L ${scaleX(pB.x).toFixed(1)} ${scaleY(pB.y).toFixed(1)} L ${scaleX(pC.x).toFixed(1)} ${scaleY(pC.y).toFixed(1)}`;
  }, [ux, uy, uNorm, perpX, perpY, perpNorm, projX, projY, projScalar]);

  const formulaTex =
    mode === 'det'
      ? String.raw`\det[\mathbf{u}\ \mathbf{v}] = (${ux.toFixed(1)})(${vy.toFixed(1)}) - (${uy.toFixed(1)})(${vx.toFixed(1)}) = ${detVal.toFixed(2)}, \qquad \text{Area} = ${area.toFixed(2)}`
      : uNormSq > 1e-8
      ? String.raw`\mathbf{v}_{\perp} = \mathbf{v} - \dfrac{\langle\mathbf{u}\mid\mathbf{v}\rangle}{\|\mathbf{u}\|^2}\mathbf{u} = (${perpX.toFixed(2)}, ${perpY.toFixed(2)}), \qquad \langle\mathbf{u}\mid\mathbf{v}_{\perp}\rangle = 0`
      : String.raw`\mathbf{u} = \mathbf{0} \implies \text{projection } \operatorname{proj}_{\mathbf{u}}\mathbf{v} \text{ is undefined}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'det'
              ? 'Determinant Signed Area & Orientation'
              : 'Orthogonal Projection & Gram-Schmidt'}
          </p>

          {mode === 'det' ? (
            <div
              className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
                isCollinear
                  ? 'text-rose-700 dark:text-rose-400'
                  : detVal > 0
                  ? 'text-emerald-700 dark:text-emerald-400'
                  : 'text-amber-700 dark:text-amber-400'
              }`}
            >
              {isCollinear ? (
                <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              ) : (
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                {isCollinear
                  ? 'Linearly Dependent (det = 0)'
                  : detVal > 0
                  ? 'Positive Orientation (det > 0)'
                  : 'Reversed Orientation (det < 0)'}
              </span>
            </div>
          ) : (
            <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <KatexInline tex="\mathbf{u} \perp \mathbf{v}_{\perp}" />
              </span>
            </div>
          )}
        </div>

        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Vector plot illustrating determinant parallelogram area and Gram-Schmidt orthogonal projection"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="det-gram-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="dg-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="dg-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
                <marker
                  id="dg-arrow-rose"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-rose)" />
                </marker>
              </defs>

              <g clipPath="url(#det-gram-clip)">
                {/* Gridlines */}
                {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
                  <line
                    key={`dgx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
                  <line
                    key={`dgy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {mode === 'det' ? (
                  <path
                    d={paraPath}
                    fill={
                      isCollinear
                        ? 'var(--diagram-rose)'
                        : detVal >= 0
                        ? 'var(--diagram-emerald)'
                        : 'var(--diagram-amber)'
                    }
                    fillOpacity="0.16"
                    stroke={
                      isCollinear
                        ? 'var(--diagram-rose)'
                        : detVal >= 0
                        ? 'var(--diagram-emerald)'
                        : 'var(--diagram-amber)'
                    }
                    strokeWidth="1.4"
                  />
                ) : (
                  <>
                    {/* Line of span(u) */}
                    {uNorm > 1e-5 && (
                      <line
                        x1={scaleX((-8 * ux) / uNorm)}
                        y1={scaleY((-8 * uy) / uNorm)}
                        x2={scaleX((8 * ux) / uNorm)}
                        y2={scaleY((8 * uy) / uNorm)}
                        stroke="var(--diagram-blue)"
                        strokeWidth="1"
                        strokeDasharray="4 4"
                        opacity="0.35"
                      />
                    )}
                    {/* Orthogonal drop from v to proj_u(v) */}
                    <line
                      x1={scaleX(vx)}
                      y1={scaleY(vy)}
                      x2={scaleX(projX)}
                      y2={scaleY(projY)}
                      stroke="var(--diagram-faint)"
                      strokeWidth="1.3"
                      strokeDasharray="3 3"
                    />
                    {/* Projection vector p */}
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(projX)}
                      y2={scaleY(projY)}
                      stroke="var(--diagram-amber)"
                      strokeWidth="3"
                    />
                    {/* Right-angle marker */}
                    {rightAnglePath && (
                      <path
                        d={rightAnglePath}
                        fill="none"
                        stroke="var(--diagram-ink-soft)"
                        strokeWidth="1.2"
                      />
                    )}
                    {/* Orthogonal component v_perp from origin */}
                    {perpNorm > 0.08 && (
                      <>
                        <line
                          x1={cx}
                          y1={cy}
                          x2={scaleX(perpX)}
                          y2={scaleY(perpY)}
                          stroke="var(--diagram-rose)"
                          strokeWidth="2.4"
                          markerEnd="url(#dg-arrow-rose)"
                        />
                        <text
                          x={scaleX(perpX) + (perpX >= 0 ? 12 : -14)}
                          y={scaleY(perpY) + (perpY >= 0 ? -8 : 14)}
                          textAnchor="middle"
                          fontSize="11.5"
                          fontWeight="700"
                          fill="var(--diagram-rose)"
                        >
                          v&#8869;
                        </text>
                      </>
                    )}
                  </>
                )}

                {/* Vector u */}
                {uNorm > 0.08 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(ux)}
                      y2={scaleY(uy)}
                      stroke="var(--diagram-blue)"
                      strokeWidth="2.5"
                      markerEnd="url(#dg-arrow-blue)"
                    />
                    <text
                      x={scaleX(ux) + (ux >= 0 ? 11 : -12)}
                      y={scaleY(uy) + (uy >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--diagram-blue)"
                    >
                      u
                    </text>
                  </>
                )}

                {/* Vector v */}
                {vNorm > 0.08 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(vx)}
                      y2={scaleY(vy)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.5"
                      markerEnd="url(#dg-arrow-emerald)"
                    />
                    <text
                      x={scaleX(vx) + (vx >= 0 ? 11 : -12)}
                      y={scaleY(vy) + (vy >= 0 ? -8 : 14)}
                      textAnchor="middle"
                      fontSize="12"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      v
                    </text>
                  </>
                )}
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((xv) => (
                <text
                  key={`dgxt-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-3, -2, -1, 0, 1, 2, 3].map((yv) => (
                <text
                  key={`dgyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {mode === 'det' ? (
                <>
                  Shaded parallelogram area equals <KatexInline tex="|\det[\mathbf{u}\ \mathbf{v}]|" />
                </>
              ) : (
                <>
                  Subtracting <KatexInline tex="\operatorname{proj}_{\mathbf{u}}\mathbf{v}" /> leaves{' '}
                  <KatexInline tex="\mathbf{v}_{\perp}" /> orthogonal to <KatexInline tex="\mathbf{u}" />
                </>
              )}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Vector <KatexInline tex="\mathbf{u}" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Vector <KatexInline tex="\mathbf{v}" />
              </span>
              {mode === 'gram' && (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-1 w-4 bg-amber-600 dark:bg-amber-400" />
                    Projection <KatexInline tex="\mathbf{p}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                    Orthogonal <KatexInline tex="\mathbf{v}_{\perp}" />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Parameter Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Geometric View
            </p>
            <div className="mt-2 grid grid-cols-1 gap-2">
              <button
                type="button"
                onClick={() => setMode('det')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'det'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Determinant Signed Area (<KatexInline tex="\det[\mathbf{u}\ \mathbf{v}]" />)
              </button>
              <button
                type="button"
                onClick={() => setMode('gram')}
                className={`rounded-lg border px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                  mode === 'gram'
                    ? 'border-blue-600 bg-blue-50/70 font-semibold text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Gram-Schmidt Projection (<KatexInline tex="\mathbf{v}_{\perp}" />)
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-ux" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="u_x" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {ux.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-ux"
                type="range"
                min="-3.0"
                max="3.0"
                step="0.2"
                value={ux}
                onChange={(e) => setUx(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-uy" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="u_y" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {uy.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-uy"
                type="range"
                min="-2.6"
                max="2.6"
                step="0.2"
                value={uy}
                onChange={(e) => setUy(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-vx" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="v_x" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {vx.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-vx"
                type="range"
                min="-3.0"
                max="3.0"
                step="0.2"
                value={vx}
                onChange={(e) => setVx(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label htmlFor="slider-dg-vy" className="font-semibold text-slate-700 dark:text-slate-200">
                  <KatexInline tex="v_y" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {vy.toFixed(1)}
                </span>
              </div>
              <input
                id="slider-dg-vy"
                type="range"
                min="-2.6"
                max="2.6"
                step="0.2"
                value={vy}
                onChange={(e) => setVy(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Inner product <KatexInline tex="\langle \mathbf{u} \mid \mathbf{v} \rangle" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {dotProd.toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Cauchy-Schwarz <KatexInline tex="\|\mathbf{u}\|\|\mathbf{v}\|" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {(uNorm * vNorm).toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Angle <KatexInline tex="\theta" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {angleDeg.toFixed(1)}&deg;
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setMode('det');
              setUx(2.2);
              setUy(0.6);
              setVx(0.8);
              setVy(2.0);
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

type EigenPresetId = 'symmetric' | 'distinct' | 'shear' | 'rotation';

interface RealEigenMode {
  kind: 'distinct' | 'isotropic' | 'defective' | 'complex';
  lambda1: number;
  lambda2: number;
  imagPart: number;
  v1: { x: number; y: number } | null;
  v2: { x: number; y: number } | null;
}

function solve2x2Eigen(a11: number, a12: number, a21: number, a22: number): RealEigenMode {
  const trace = a11 + a22;
  const det = a11 * a22 - a12 * a21;
  const disc = trace * trace - 4 * det;

  const extractUnitNullVec = (b11: number, b12: number, b21: number, b22: number) => {
    // Candidate vectors orthogonal to row 1 and row 2 of (A - lambda I)
    const n1 = Math.hypot(-b12, b11);
    const n2 = Math.hypot(b22, -b21);
    if (n1 >= n2 && n1 > 1e-6) {
      return { x: -b12 / n1, y: b11 / n1 };
    }
    if (n2 > 1e-6) {
      return { x: b22 / n2, y: -b21 / n2 };
    }
    return { x: 1, y: 0 };
  };

  if (disc < -1e-5) {
    return {
      kind: 'complex',
      lambda1: trace / 2,
      lambda2: trace / 2,
      imagPart: Math.sqrt(-disc) / 2,
      v1: null,
      v2: null,
    };
  }

  if (Math.abs(disc) <= 1e-5) {
    const lam = trace / 2;
    const b11 = a11 - lam;
    const b22 = a22 - lam;
    const maxEntry = Math.max(Math.abs(b11), Math.abs(a12), Math.abs(a21), Math.abs(b22));
    if (maxEntry < 1e-5) {
      return {
        kind: 'isotropic',
        lambda1: lam,
        lambda2: lam,
        imagPart: 0,
        v1: { x: 1, y: 0 },
        v2: { x: 0, y: 1 },
      };
    }
    return {
      kind: 'defective',
      lambda1: lam,
      lambda2: lam,
      imagPart: 0,
      v1: extractUnitNullVec(b11, a12, a21, b22),
      v2: null,
    };
  }

  const sqrtDisc = Math.sqrt(disc);
  const lam1 = (trace + sqrtDisc) / 2;
  const lam2 = (trace - sqrtDisc) / 2;
  return {
    kind: 'distinct',
    lambda1: lam1,
    lambda2: lam2,
    imagPart: 0,
    v1: extractUnitNullVec(a11 - lam1, a12, a21, a22 - lam1),
    v2: extractUnitNullVec(a11 - lam2, a12, a21, a22 - lam2),
  };
}

function EigenDiagonalizationVisual() {
  const [a11, setA11] = useState(1.5);
  const [a12, setA12] = useState(0.5);
  const [a21, setA21] = useState(0.5);
  const [a22, setA22] = useState(1.5);
  const [thetaDeg, setThetaDeg] = useState(25);

  const trace = a11 + a22;
  const det = a11 * a22 - a12 * a21;
  const disc = trace * trace - 4 * det;
  const eigen = useMemo(() => solve2x2Eigen(a11, a12, a21, a22), [a11, a12, a21, a22]);
  const isSymmetric = Math.abs(a12 - a21) < 1e-5;

  const thetaRad = (thetaDeg * Math.PI) / 180;
  const ux = Math.cos(thetaRad);
  const uy = Math.sin(thetaRad);
  const aux = a11 * ux + a12 * uy;
  const auy = a21 * ux + a22 * uy;
  const auNorm = Math.hypot(aux, auy);

  // Measure collinearity between u and Au via |det([u Au])| = |ux*auy - uy*aux|
  const cross = Math.abs(ux * auy - uy * aux);
  const isAligned =
    eigen.kind !== 'complex' && (auNorm < 1e-4 || cross / Math.max(auNorm, 1e-4) < 0.055);
  const rayleigh = ux * aux + uy * auy;

  const angleBetweenDeg = useMemo(() => {
    if (auNorm < 1e-6) return 0;
    const cosVal = Math.max(-1, Math.min(1, (ux * aux + uy * auy) / auNorm));
    return (Math.acos(cosVal) * 180) / Math.PI;
  }, [ux, uy, aux, auy, auNorm]);

  const applyPreset = (preset: EigenPresetId) => {
    if (preset === 'symmetric') {
      setA11(1.5);
      setA12(0.5);
      setA21(0.5);
      setA22(1.5);
      setThetaDeg(45);
    } else if (preset === 'distinct') {
      setA11(1.4);
      setA12(0.8);
      setA21(0.2);
      setA22(0.8);
      setThetaDeg(20);
    } else if (preset === 'shear') {
      setA11(1.2);
      setA12(1.0);
      setA21(0.0);
      setA22(1.2);
      setThetaDeg(35);
    } else {
      setA11(0.6);
      setA12(-0.8);
      setA21(0.8);
      setA22(0.6);
      setThetaDeg(30);
    }
  };

  const snapToVec = (vec: { x: number; y: number } | null) => {
    if (!vec) return;
    let deg = Math.round((Math.atan2(vec.y, vec.x) * 180) / Math.PI);
    if (deg < 0) deg += 360;
    setThetaDeg(deg);
  };

  // SVG coordinate setup (1:1 aspect ratio)
  const width = 640;
  const height = 318;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const unitPx = plotH / 5.4; // y in [-2.7, 2.7]
  const cx = pad.left + plotW / 2;
  const cy = pad.top + plotH / 2;
  const scaleX = (x: number) => cx + x * unitPx;
  const scaleY = (y: number) => cy - y * unitPx;

  const aTex = String.raw`A = \begin{bmatrix} ${formatMatrixVal(a11)} & ${formatMatrixVal(a12)} \\ ${formatMatrixVal(a21)} & ${formatMatrixVal(a22)} \end{bmatrix}`;
  const specTex =
    eigen.kind === 'complex'
      ? String.raw`\lambda_{1,2} = ${eigen.lambda1.toFixed(2)} \pm ${eigen.imagPart.toFixed(2)}i`
      : eigen.kind === 'defective' || eigen.kind === 'isotropic'
      ? String.raw`\lambda_1 = \lambda_2 = ${eigen.lambda1.toFixed(2)}`
      : String.raw`\lambda_1 = ${eigen.lambda1.toFixed(2)},\;\; \lambda_2 = ${eigen.lambda2.toFixed(2)}`;
  const actionTex = isAligned
    ? String.raw`A\mathbf{u} = ${rayleigh.toFixed(2)}\mathbf{u}`
    : String.raw`A\mathbf{u} = (${aux.toFixed(2)}, ${auy.toFixed(2)})^T`;
  const formulaTex = String.raw`${aTex}, \quad ${specTex}, \quad ${actionTex}`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex items-center justify-between gap-3">
          <p className="min-w-0 truncate text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Eigenvector Alignment &amp; Spectrum
          </p>

          <div
            className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold tabular-nums ${
              isAligned
                ? 'text-emerald-700 dark:text-emerald-400'
                : eigen.kind === 'complex' || eigen.kind === 'defective'
                ? 'text-amber-700 dark:text-amber-400'
                : 'text-blue-700 dark:text-blue-400'
            }`}
          >
            {eigen.kind === 'complex' || (eigen.kind === 'defective' && !isAligned) ? (
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {isAligned
                ? 'Eigenvector Aligned (Au = λu)'
                : eigen.kind === 'complex'
                ? 'Complex Spectrum (No Real Line)'
                : eigen.kind === 'defective'
                ? 'Defective (1 Eigendirection)'
                : isSymmetric
                ? 'Symmetric Orthogonal Basis'
                : '2 Real Eigendirections'}
            </span>
          </div>
        </div>

        <div className="mt-1.5 flex min-h-[3.5rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={formulaTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              role="img"
              aria-label="Vector action Au of a 2 by 2 matrix on a rotating unit vector u showing invariant eigendirections"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="eig-plot-clip">
                  <rect x={pad.left} y={pad.top} width={plotW} height={plotH} />
                </clipPath>
                <marker
                  id="eig-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-blue)" />
                </marker>
                <marker
                  id="eig-arrow-emerald"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--diagram-emerald)" />
                </marker>
              </defs>

              <g clipPath="url(#eig-plot-clip)">
                {/* Gridlines */}
                {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                  <line
                    key={`egx-${xv}`}
                    x1={scaleX(xv)}
                    y1={pad.top}
                    x2={scaleX(xv)}
                    y2={height - pad.bottom}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}
                {[-2, -1, 0, 1, 2].map((yv) => (
                  <line
                    key={`egy-${yv}`}
                    x1={pad.left}
                    y1={scaleY(yv)}
                    x2={width - pad.right}
                    y2={scaleY(yv)}
                    stroke="var(--diagram-grid)"
                    strokeWidth="1"
                  />
                ))}

                {/* Axes */}
                <line
                  x1={pad.left}
                  y1={cy}
                  x2={width - pad.right}
                  y2={cy}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />
                <line
                  x1={cx}
                  y1={pad.top}
                  x2={cx}
                  y2={height - pad.bottom}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.4"
                />

                {/* Reference Unit Circle */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={unitPx}
                  fill="none"
                  stroke="var(--diagram-faint)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />

                {/* Eigenspace Direction Lines */}
                {eigen.v1 && (
                  <line
                    x1={scaleX(-6 * eigen.v1.x)}
                    y1={scaleY(-6 * eigen.v1.y)}
                    x2={scaleX(6 * eigen.v1.x)}
                    y2={scaleY(6 * eigen.v1.y)}
                    stroke="var(--diagram-amber)"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                )}
                {eigen.v2 && (
                  <line
                    x1={scaleX(-6 * eigen.v2.x)}
                    y1={scaleY(-6 * eigen.v2.y)}
                    x2={scaleX(6 * eigen.v2.x)}
                    y2={scaleY(6 * eigen.v2.y)}
                    stroke="var(--diagram-rose)"
                    strokeWidth="1.6"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                )}

                {/* Transformed Image Vector Au */}
                {auNorm > 1e-4 && (
                  <>
                    <line
                      x1={cx}
                      y1={cy}
                      x2={scaleX(aux)}
                      y2={scaleY(auy)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth="2.8"
                      markerEnd="url(#eig-arrow-emerald)"
                    />
                    <text
                      x={scaleX(aux) + (aux >= 0 ? 13 : -14)}
                      y={scaleY(auy) + (auy >= 0 ? -9 : 15)}
                      textAnchor="middle"
                      fontSize="11.5"
                      fontWeight="700"
                      fill="var(--diagram-emerald)"
                    >
                      Au
                    </text>
                  </>
                )}

                {/* Probe Unit Vector u */}
                <line
                  x1={cx}
                  y1={cy}
                  x2={scaleX(ux)}
                  y2={scaleY(uy)}
                  stroke="var(--diagram-blue)"
                  strokeWidth="2.4"
                  markerEnd="url(#eig-arrow-blue)"
                />
                <text
                  x={scaleX(ux) + (ux >= 0 ? 11 : -12)}
                  y={scaleY(uy) + (uy >= 0 ? -8 : 14)}
                  textAnchor="middle"
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--diagram-blue)"
                >
                  u
                </text>
              </g>

              <rect
                x={pad.left}
                y={pad.top}
                width={plotW}
                height={plotH}
                fill="none"
                stroke="var(--diagram-ink-soft)"
                strokeWidth="1.2"
              />

              {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((xv) => (
                <text
                  key={`ext-${xv}`}
                  x={scaleX(xv)}
                  y={height - pad.bottom + 15}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {xv}
                </text>
              ))}
              {[-2, -1, 0, 1, 2].map((yv) => (
                <text
                  key={`eyt-${yv}`}
                  x={pad.left - 8}
                  y={scaleY(yv) + 3.5}
                  textAnchor="end"
                  fontSize="10.5"
                  fill="var(--diagram-muted)"
                >
                  {yv}
                </text>
              ))}
            </svg>

            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {eigen.kind === 'complex' ? (
                <>
                  Every unit vector rotates away from itself because{' '}
                  <KatexInline tex="\Delta < 0" /> gives complex eigenvalues
                </>
              ) : (
                <>
                  Rotate <KatexInline tex="\mathbf{u}" /> onto a dashed eigenline to align{' '}
                  <KatexInline tex="A\mathbf{u}" /> collinearly with <KatexInline tex="\mathbf{u}" />
                </>
              )}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 px-2 pt-2.5 text-[13px] text-slate-600 dark:border-slate-800 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Probe <KatexInline tex="\mathbf{u}" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Image <KatexInline tex="A\mathbf{u}" />
              </span>
              {eigen.v1 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600 dark:border-amber-400" />
                  Eigenspace <KatexInline tex="E_{\lambda_1}" />
                </span>
              )}
              {eigen.v2 && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-700 dark:border-rose-400" />
                  Eigenspace <KatexInline tex="E_{\lambda_2}" />
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Interactive Control Deck */}
        <div className="space-y-3.5 lg:col-span-4">
          <div>
            <p className="text-[13px] font-semibold text-slate-700 dark:text-slate-200">
              Spectral Regime Preset
            </p>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => applyPreset('symmetric')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Symmetric
              </button>
              <button
                type="button"
                onClick={() => applyPreset('distinct')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Distinct Real
              </button>
              <button
                type="button"
                onClick={() => applyPreset('shear')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Defective Shear
              </button>
              <button
                type="button"
                onClick={() => applyPreset('rotation')}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Rotation
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label
                htmlFor="slider-eig-theta"
                className="font-semibold text-slate-700 dark:text-slate-200"
              >
                Probe Angle <KatexInline tex="\theta" />
              </label>
              <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {thetaDeg}&deg;
              </span>
            </div>
            <input
              id="slider-eig-theta"
              type="range"
              min="0"
              max="360"
              step="1"
              value={thetaDeg}
              onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
            />
            {(eigen.v1 || eigen.v2) && (
              <div className="mt-1.5 flex flex-wrap gap-2">
                {eigen.v1 && (
                  <button
                    type="button"
                    onClick={() => snapToVec(eigen.v1)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Snap to <KatexInline tex="\mathbf{v}_1" />
                  </button>
                )}
                {eigen.v2 && (
                  <button
                    type="button"
                    onClick={() => snapToVec(eigen.v2)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                  >
                    Snap to <KatexInline tex="\mathbf{v}_2" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a11"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{11}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a11)}
                </span>
              </div>
              <input
                id="slider-eig-a11"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a11}
                onChange={(e) => setA11(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a12"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{12}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a12)}
                </span>
              </div>
              <input
                id="slider-eig-a12"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a12}
                onChange={(e) => setA12(parseFloat(e.target.value))}
                className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a21"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{21}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a21)}
                </span>
              </div>
              <input
                id="slider-eig-a21"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a21}
                onChange={(e) => setA21(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[12.5px]">
                <label
                  htmlFor="slider-eig-a22"
                  className="font-semibold text-slate-700 dark:text-slate-200"
                >
                  <KatexInline tex="a_{22}" />
                </label>
                <span className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {formatMatrixVal(a22)}
                </span>
              </div>
              <input
                id="slider-eig-a22"
                type="range"
                min="-2.0"
                max="2.0"
                step="0.1"
                value={a22}
                onChange={(e) => setA22(parseFloat(e.target.value))}
                className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-500"
              />
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3 text-[13px] tabular-nums dark:border-slate-800">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\operatorname{Tr}(A) = \lambda_1 + \lambda_2" />
              </span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {trace.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                <KatexInline tex="\det(A) = \lambda_1\lambda_2" />
              </span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {det.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Discriminant <KatexInline tex="\Delta" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {disc.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>
                Angle <KatexInline tex="\angle(\mathbf{u}, A\mathbf{u})" />
              </span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {angleBetweenDeg.toFixed(1)}&deg;
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setA11(1.5);
              setA12(0.5);
              setA21(0.5);
              setA22(1.5);
              setThetaDeg(25);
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

export function MathFoundationVisuals({ visualId }: MathFoundationVisualsProps) {
  if (visualId === 'argand-conjugate-geometry') {
    return <ArgandConjugateVisual />;
  }
  if (visualId === 'euler-roots-unity') {
    return <EulerRootsUnityVisual />;
  }
  if (visualId === 'complex-log-hyperbolic') {
    return <ComplexLogHyperbolicVisual />;
  }
  if (visualId === 'matrix-algebra-transforms') {
    return <MatrixAlgebraVisual />;
  }
  if (visualId === 'linear-systems-rref') {
    return <LinearSystemsRrefVisual />;
  }
  if (visualId === 'determinants-inner-products') {
    return <DeterminantsInnerProductsVisual />;
  }
  if (visualId === 'eigenvalues-diagonalization') {
    return <EigenDiagonalizationVisual />;
  }
  if (visualId === 'taylor-series-approximation') {
    return <TaylorApproximationVisual />;
  }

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
