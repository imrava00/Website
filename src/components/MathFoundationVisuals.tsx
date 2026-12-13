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
    if (Math.abs(pExp - 1) < 0.01) return Math.log(pBound);
    return (Math.pow(pBound, 1 - pExp) - 1) / (1 - pExp);
  }, [pExp, pBound]);
  const pConvergent = pExp > 1;
  const pExact = pConvergent ? 1 / (pExp - 1) : null;

  const width = 640;
  const height = 286;
  const pad = { top: 20, right: 24, bottom: 28, left: 48 };
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;

  const xMin = mode === 'gaussian' ? -3.6 : 1.0;
  const xMax = mode === 'gaussian' ? 3.6 : 16.0;
  const yMax = mode === 'gaussian' ? 1.15 : 1.15;

  const scaleX = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const scaleY = (y: number) => pad.top + (1 - y / yMax) * plotH;

  const { curvePath, fillPath } = useMemo(() => {
    const steps = 120;
    const pts: string[] = [];
    const fillPts: string[] = [];
    const fn =
      mode === 'gaussian'
        ? (x: number) => Math.exp(-alpha * x * x)
        : (x: number) => Math.pow(x, -pExp);

    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const y = fn(x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${scaleX(x).toFixed(1)} ${scaleY(y).toFixed(1)}`);
    }

    const lo = mode === 'gaussian' ? -boundB : 1.0;
    const hi = mode === 'gaussian' ? boundB : Math.min(xMax, pBound);
    const fSteps = 80;
    fillPts.push(`M ${scaleX(lo).toFixed(1)} ${scaleY(0).toFixed(1)}`);
    for (let i = 0; i <= fSteps; i += 1) {
      const x = lo + ((hi - lo) * i) / fSteps;
      fillPts.push(`L ${scaleX(x).toFixed(1)} ${scaleY(fn(x)).toFixed(1)}`);
    }
    fillPts.push(`L ${scaleX(hi).toFixed(1)} ${scaleY(0).toFixed(1)} Z`);

    return { curvePath: pts.join(' '), fillPath: fillPts.join(' ') };
  }, [mode, alpha, boundB, pExp, pBound, xMin, xMax]);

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
              <line
                x1={pad.left}
                y1={scaleY(0)}
                x2={width - pad.right}
                y2={scaleY(0)}
                stroke="var(--diagram-faint)"
                strokeWidth={1.1}
              />
              {mode === 'gaussian' && (
                <line
                  x1={scaleX(0)}
                  y1={pad.top}
                  x2={scaleX(0)}
                  y2={scaleY(0)}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                />
              )}
              <path d={fillPath} fill="var(--diagram-blue)" fillOpacity={0.22} />
              <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
            </svg>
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
                <KatexInline tex="dA = \frac{1}{2}r^2 d\theta" />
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
                    Wedges <KatexInline tex="\frac{1}{2}r^2\Delta\theta" />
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

function buildContourPathForLevel(
  fn: (x: number, y: number) => number,
  level: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  toSvgX: (x: number) => number,
  toSvgY: (y: number) => number,
  nx = 42,
  ny = 32
): string {
  const segs: string[] = [];
  const dx = (xMax - xMin) / nx;
  const dy = (yMax - yMin) / ny;
  const L = level + 1e-7;

  const interp = (a: number, b: number, va: number, vb: number) => {
    const denom = vb - va;
    if (Math.abs(denom) < 1e-12) return 0.5 * (a + b);
    return a + ((L - va) / denom) * (b - a);
  };

  for (let i = 0; i < nx; i += 1) {
    const x0 = xMin + i * dx;
    const x1 = x0 + dx;
    for (let j = 0; j < ny; j += 1) {
      const y0 = yMin + j * dy;
      const y1 = y0 + dy;
      const v00 = fn(x0, y0);
      const v10 = fn(x1, y0);
      const v11 = fn(x1, y1);
      const v01 = fn(x0, y1);
      if (
        !Number.isFinite(v00) ||
        !Number.isFinite(v10) ||
        !Number.isFinite(v11) ||
        !Number.isFinite(v01)
      ) {
        continue;
      }

      const pts: Array<{ x: number; y: number }> = [];
      if ((v00 < L) !== (v10 < L)) pts.push({ x: interp(x0, x1, v00, v10), y: y0 });
      if ((v10 < L) !== (v11 < L)) pts.push({ x: x1, y: interp(y0, y1, v10, v11) });
      if ((v11 < L) !== (v01 < L)) pts.push({ x: interp(x1, x0, v11, v01), y: y1 });
      if ((v01 < L) !== (v00 < L)) pts.push({ x: x0, y: interp(y1, y0, v01, v00) });

      if (pts.length === 2) {
        segs.push(
          `M ${toSvgX(pts[0].x).toFixed(1)} ${toSvgY(pts[0].y).toFixed(1)} L ${toSvgX(
            pts[1].x
          ).toFixed(1)} ${toSvgY(pts[1].y).toFixed(1)}`
        );
      } else if (pts.length === 4) {
        segs.push(
          `M ${toSvgX(pts[0].x).toFixed(1)} ${toSvgY(pts[0].y).toFixed(1)} L ${toSvgX(
            pts[1].x
          ).toFixed(1)} ${toSvgY(pts[1].y).toFixed(1)} M ${toSvgX(pts[2].x).toFixed(1)} ${toSvgY(
            pts[2].y
          ).toFixed(1)} L ${toSvgX(pts[3].x).toFixed(1)} ${toSvgY(pts[3].y).toFixed(1)}`
        );
      }
    }
  }
  return segs.join(' ');
}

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
                    {loopWork.toFixed(3)} ≠ 0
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
              <KatexInline tex="\left(\frac{\partial P}{\partial T}\right)_V \left(\frac{\partial T}{\partial V}\right)_P \left(\frac{\partial V}{\partial P}\right)_T = -1" />
            ) : (
              <KatexInline tex="\frac{df}{dt} = f_r r'(t) + f_\theta \theta'(t)" />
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
    formulaTex: String.raw`x = \tfrac{1}{2}(u^2 - v^2),\quad y = uv \implies \dfrac{\partial(x,y)}{\partial(u,v)} = u^2 + v^2`,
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
                : String.raw`C_P - C_V = \dfrac{T V \alpha^2}{\kappa_T}, \qquad \dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} \qquad (\text{vdW: } a=1.2,\; b=0.35,\; C_V=\tfrac{3}{2}R)`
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

type FubiniRegionId = 'triangle' | 'parabola' | 'quarter-disk';

function DoubleIntegralFubiniVisual() {
  const [regionId, setRegionId] = useState<FubiniRegionId>('triangle');
  const [order, setOrder] = useState<'dydx' | 'dxdy'>('dydx');
  const [scaleA, setScaleA] = useState(1.4);
  const [probeFrac, setProbeFrac] = useState(0.55);

  // SVG plot frame
  const w = 620;
  const h = 296;
  const pad = { top: 22, right: 26, bottom: 38, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const maxCoord = 2.0;
  const toX = (x: number) => pad.left + (x / maxCoord) * plotW;
  const toY = (y: number) => pad.top + (1 - y / maxCoord) * plotH;

  // Domain bounds and exact integral values for f(x, y) = xy (clean analytic check) or e^(-x^2) note
  const info = useMemo(() => {
    const a = scaleA;
    if (regionId === 'triangle') {
      // D: 0 <= y <= x <= a
      const exactXY = Math.pow(a, 4) / 8;
      const exactGauss = 0.5 * (1 - Math.exp(-a * a));
      const x0 = Math.max(0.05, Math.min(a - 0.02, probeFrac * a));
      const y0 = Math.max(0.05, Math.min(a - 0.02, probeFrac * a));
      return {
        labelTex: String.raw`D:\; 0 \le y \le x \le ${a.toFixed(2)}`,
        orderTex:
          order === 'dydx'
            ? String.raw`\int_{0}^{${a.toFixed(2)}} \int_{0}^{x} e^{-x^2}\,dy\,dx`
            : String.raw`\int_{0}^{${a.toFixed(2)}} \int_{y}^{${a.toFixed(2)}} e^{-x^2}\,dx\,dy`,
        exactTex: String.raw`\iint_D xy\,dA = ${exactXY.toFixed(4)}, \quad \iint_D e^{-x^2}\,dA = ${exactGauss.toFixed(4)}`,
        stripLen: order === 'dydx' ? x0 : a - y0,
        xProbe: x0,
        yProbe: y0,
        yLow: 0,
        yHigh: x0,
        xLow: y0,
        xHigh: a,
        analyticNote:
          order === 'dydx'
            ? 'Elementary inner integral for exp(-x^2): inner y-integral produces x*exp(-x^2).'
            : 'Non-elementary inner integral for exp(-x^2): requires reversing order to dy dx.',
      };
    }
    if (regionId === 'parabola') {
      // D: x^2 / a <= y <= x for 0 <= x <= a
      const exactXY = Math.pow(a, 4) / 24;
      const x0 = Math.max(0.06, Math.min(a - 0.04, probeFrac * a));
      const y0 = Math.max(0.06, Math.min(a - 0.04, probeFrac * a));
      return {
        labelTex: String.raw`D:\; \dfrac{x^2}{${a.toFixed(2)}} \le y \le x, \;\; 0 \le x \le ${a.toFixed(2)}`,
        orderTex:
          order === 'dydx'
            ? String.raw`\int_{0}^{${a.toFixed(2)}} \int_{x^2/${a.toFixed(2)}}^{x} xy\,dy\,dx`
            : String.raw`\int_{0}^{${a.toFixed(2)}} \int_{y}^{\sqrt{${a.toFixed(2)}y}} xy\,dx\,dy`,
        exactTex: String.raw`\iint_D xy\,dA = \dfrac{a^4}{24} = ${exactXY.toFixed(4)}`,
        stripLen: order === 'dydx' ? x0 - (x0 * x0) / a : Math.sqrt(a * y0) - y0,
        xProbe: x0,
        yProbe: y0,
        yLow: (x0 * x0) / a,
        yHigh: x0,
        xLow: y0,
        xHigh: Math.sqrt(a * y0),
        analyticNote: 'Both iterated orders yield the identical Fubini volume under z = xy.',
      };
    }
    // quarter-disk: x^2 + y^2 <= a^2, x >= 0, y >= 0
    const exactXY = Math.pow(a, 4) / 8;
    const x0 = Math.max(0.05, Math.min(a - 0.04, probeFrac * a));
    const y0 = Math.max(0.05, Math.min(a - 0.04, probeFrac * a));
    return {
      labelTex: String.raw`D:\; x^2 + y^2 \le ${a.toFixed(2)}^2, \;\; x, y \ge 0`,
      orderTex:
        order === 'dydx'
          ? String.raw`\int_{0}^{${a.toFixed(2)}} \int_{0}^{\sqrt{a^2 - x^2}} xy\,dy\,dx`
          : String.raw`\int_{0}^{${a.toFixed(2)}} \int_{0}^{\sqrt{a^2 - y^2}} xy\,dx\,dy`,
      exactTex: String.raw`\iint_D xy\,dA = \dfrac{a^4}{8} = ${exactXY.toFixed(4)}`,
      stripLen: order === 'dydx' ? Math.sqrt(Math.max(0, a * a - x0 * x0)) : Math.sqrt(Math.max(0, a * a - y0 * y0)),
      xProbe: x0,
      yProbe: y0,
      yLow: 0,
      yHigh: Math.sqrt(Math.max(0, a * a - x0 * x0)),
      xLow: 0,
      xHigh: Math.sqrt(Math.max(0, a * a - y0 * y0)),
      analyticNote: 'Curved circular limits simplify immediately when switching to polar r dr dtheta.',
    };
  }, [regionId, order, scaleA, probeFrac]);

  const regionPath = useMemo(() => {
    const a = scaleA;
    const pts: string[] = [];
    if (regionId === 'triangle') {
      pts.push(`M ${toX(0)} ${toY(0)} L ${toX(a)} ${toY(0)} L ${toX(a)} ${toY(a)} Z`);
    } else if (regionId === 'parabola') {
      pts.push(`M ${toX(0)} ${toY(0)}`);
      const steps = 40;
      for (let i = 1; i <= steps; i += 1) {
        const x = (i / steps) * a;
        const y = (x * x) / a;
        pts.push(`L ${toX(x)} ${toY(y)}`);
      }
      pts.push(`L ${toX(0)} ${toY(0)} Z`);
    } else {
      pts.push(`M ${toX(0)} ${toY(0)} L ${toX(a)} ${toY(0)}`);
      const steps = 48;
      for (let i = 1; i <= steps; i += 1) {
        const th = (i / steps) * (Math.PI / 2);
        pts.push(`L ${toX(a * Math.cos(th))} ${toY(a * Math.sin(th))}`);
      }
      pts.push('Z');
    }
    return pts.join(' ');
  }, [regionId, scaleA]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Fubini Slicing &amp; Order of Integration
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={info.exactTex} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center gap-3 py-1 text-[14.5px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={info.orderTex} />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="h-auto w-full rounded-lg border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/60"
            role="img"
            aria-label="2D integration region and Fubini slicing strip"
          >
            {/* Grid lines */}
            {[0, 0.5, 1.0, 1.5, 2.0].map((v) => (
              <g key={`g-${v}`}>
                <line
                  x1={toX(v)}
                  y1={pad.top}
                  x2={toX(v)}
                  y2={h - pad.bottom}
                  stroke="currentColor"
                  className="text-slate-200/80 dark:text-slate-800"
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
                <line
                  x1={pad.left}
                  y1={toY(v)}
                  x2={w - pad.right}
                  y2={toY(v)}
                  stroke="currentColor"
                  className="text-slate-200/80 dark:text-slate-800"
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
                <text
                  x={toX(v)}
                  y={h - pad.bottom + 16}
                  textAnchor="middle"
                  className="fill-slate-500 text-[11px] tabular-nums dark:fill-slate-400"
                >
                  {v.toFixed(1)}
                </text>
                <text
                  x={pad.left - 10}
                  y={toY(v) + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[11px] tabular-nums dark:fill-slate-400"
                >
                  {v.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Shaded Domain D */}
            <path
              d={regionPath}
              fill="rgba(37, 99, 235, 0.16)"
              stroke="#2563eb"
              strokeWidth={2}
            />

            {/* Active Slicing Strip */}
            {order === 'dydx' ? (
              <g>
                <rect
                  x={toX(info.xProbe) - 6}
                  y={toY(info.yHigh)}
                  width={12}
                  height={Math.max(2, toY(info.yLow) - toY(info.yHigh))}
                  fill="rgba(5, 150, 105, 0.35)"
                  stroke="#059669"
                  strokeWidth={1.8}
                />
                <circle cx={toX(info.xProbe)} cy={toY(info.yLow)} r={4} fill="#059669" />
                <circle cx={toX(info.xProbe)} cy={toY(info.yHigh)} r={4} fill="#059669" />
                <text
                  x={toX(info.xProbe) + 10}
                  y={toY(0.5 * (info.yLow + info.yHigh))}
                  className="fill-emerald-800 text-[11px] font-semibold dark:fill-emerald-300"
                >
                  dy slice at x={info.xProbe.toFixed(2)}
                </text>
              </g>
            ) : (
              <g>
                <rect
                  x={toX(info.xLow)}
                  y={toY(info.yProbe) - 6}
                  width={Math.max(2, toX(info.xHigh) - toX(info.xLow))}
                  height={12}
                  fill="rgba(217, 119, 6, 0.35)"
                  stroke="#d97706"
                  strokeWidth={1.8}
                />
                <circle cx={toX(info.xLow)} cy={toY(info.yProbe)} r={4} fill="#d97706" />
                <circle cx={toX(info.xHigh)} cy={toY(info.yProbe)} r={4} fill="#d97706" />
                <text
                  x={toX(0.5 * (info.xLow + info.xHigh))}
                  y={toY(info.yProbe) - 11}
                  textAnchor="middle"
                  className="fill-amber-800 text-[11px] font-semibold dark:fill-amber-300"
                >
                  dx slice at y={info.yProbe.toFixed(2)}
                </text>
              </g>
            )}

            <text
              x={w - pad.right}
              y={h - 10}
              textAnchor="end"
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
            >
              x
            </text>
            <text
              x={pad.left - 24}
              y={pad.top + 8}
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
            >
              y
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['triangle', 'Triangle'],
                ['parabola', 'Parabola'],
                ['quarter-disk', 'Disk'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setRegionId(id)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  regionId === id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setOrder('dydx')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                order === 'dydx'
                  ? 'bg-white text-emerald-700 shadow-sm dark:bg-slate-900 dark:text-emerald-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Vertical (dy dx)
            </button>
            <button
              type="button"
              onClick={() => setOrder('dxdy')}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                order === 'dxdy'
                  ? 'bg-white text-amber-700 shadow-sm dark:bg-slate-900 dark:text-amber-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Horizontal (dx dy)
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="fub-scale" className="font-medium text-slate-700 dark:text-slate-200">
                Domain Scale <KatexInline tex="a" />
              </label>
              <span className="font-semibold tabular-nums">{scaleA.toFixed(2)}</span>
            </div>
            <input
              id="fub-scale"
              type="range"
              min={0.8}
              max={1.8}
              step={0.05}
              value={scaleA}
              onChange={(e) => setScaleA(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="fub-probe" className="font-medium text-slate-700 dark:text-slate-200">
                Slice Position ({order === 'dydx' ? 'x' : 'y'})
              </label>
              <span className="font-semibold tabular-nums">
                {(order === 'dydx' ? info.xProbe : info.yProbe).toFixed(2)}
              </span>
            </div>
            <input
              id="fub-probe"
              type="range"
              min={0.12}
              max={0.9}
              step={0.02}
              value={probeFrac}
              onChange={(e) => setProbeFrac(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 tabular-nums dark:text-slate-300">
              <span>Active slice length</span>
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {info.stripLen.toFixed(4)}
              </span>
            </div>
            <p className="text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {info.analyticNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type InertiaPresetId = 'shell-sphere' | 'cylinder' | 'inhomogeneous-rod';

function TripleCentroidInertiaVisual() {
  const [preset, setPreset] = useState<InertiaPresetId>('shell-sphere');
  const [shapeParam, setShapeParam] = useState(0.4); // inner radius fraction, H/R, or alpha
  const [axisOffset, setAxisOffset] = useState(0.35); // parallel-axis shift d/R or d/L

  const metrics = useMemo(() => {
    const M = 1.0;
    const R = 1.0;
    if (preset === 'shell-sphere') {
      const k = Math.max(0, Math.min(0.95, shapeParam));
      // Spherical shell inner radius k*R, outer R: I_cm / (M R^2) = (2/5) * (1 - k^5) / (1 - k^3)
      const ratio =
        k < 0.01 ? 0.4 : (0.4 * (1 - Math.pow(k, 5))) / (1 - Math.pow(k, 3));
      const d = axisOffset;
      const iTotal = ratio + d * d;
      return {
        formulaTex: String.raw`I(d) = I_{\mathrm{cm}} + M d^2, \qquad \dfrac{I_{\mathrm{cm}}}{MR^2} = \dfrac{2}{5}\dfrac{1 - (r_{\mathrm{in}}/R)^5}{1 - (r_{\mathrm{in}}/R)^3}`,
        paramLabel: 'Inner Radius Ratio r_in / R',
        paramMin: 0.0,
        paramMax: 0.94,
        iCm: ratio,
        iTotal,
        xCm: 0.0,
        rotBScale: 1 / iTotal,
        note:
          k < 0.05
            ? 'Solid uniform sphere: I_cm = (2/5) M R^2.'
            : k > 0.85
            ? 'Thin spherical shell limit: I_cm approaches (2/3) M R^2.'
            : 'Intermediate hollow shell concentrates mass farther from the center.',
      };
    }
    if (preset === 'cylinder') {
      const hOverR = Math.max(0.2, Math.min(3.0, shapeParam));
      // Transverse axis through CM of solid cylinder: I_cm / (M R^2) = 1/4 + (H/R)^2 / 12
      const ratio = 0.25 + (hOverR * hOverR) / 12;
      const d = axisOffset;
      const iTotal = ratio + d * d;
      return {
        formulaTex: String.raw`I_{\perp}(d) = M R^2\!\left(\dfrac{1}{4} + \dfrac{H^2}{12 R^2}\right) + M d^2`,
        paramLabel: 'Aspect Ratio H / R',
        paramMin: 0.2,
        paramMax: 2.8,
        iCm: ratio,
        iTotal,
        xCm: 0.0,
        rotBScale: 1 / iTotal,
        note: 'Models prolate (rod-like) vs oblate (disk-like) molecular rotors.',
      };
    }
    // inhomogeneous-rod: rho(x) = 1 + alpha*(x/L) on x in [0, 1], M = 1 + alpha/2
    const alpha = Math.max(0, Math.min(3.0, shapeParam));
    const mass = 1 + alpha / 2;
    const xBar = (0.5 + alpha / 3) / mass;
    const iOrigin = (1 / 3 + alpha / 4) / mass; // I_0 / (M L^2)
    const iCm = iOrigin - xBar * xBar;
    const d = axisOffset;
    const iTotal = iCm + d * d;
    return {
      formulaTex: String.raw`\rho(x) = \rho_0\left(1 + \alpha\dfrac{x}{L}\right), \qquad \bar{x} = \dfrac{\int_0^L x\,\rho\,dx}{\int_0^L \rho\,dx}`,
      paramLabel: 'Density Gradient alpha',
      paramMin: 0.0,
      paramMax: 3.0,
      iCm,
      iTotal,
      xCm: xBar,
      rotBScale: 1 / iTotal,
      note: `Mass center shifts right to x_cm / L = ${xBar.toFixed(3)}, minimizing rotational inertia at d = 0.`,
    };
  }, [preset, shapeParam, axisOffset]);

  // Build parallel-axis parabola curve I(d) = I_cm + d^2
  const w = 620;
  const h = 296;
  const pad = { top: 24, right: 26, bottom: 38, left: 56 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const dMin = -1.2;
  const dMax = 1.2;
  const yMax = 2.6;
  const toX = (d: number) => pad.left + ((d - dMin) / (dMax - dMin)) * plotW;
  const toY = (val: number) => pad.top + (1 - val / yMax) * plotH;

  const curvePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i += 1) {
      const d = dMin + (i / 60) * (dMax - dMin);
      const val = metrics.iCm + d * d;
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(d).toFixed(1)} ${toY(val).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [metrics.iCm]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Centroids, Inertia Tensors &amp; Parallel-Axis Theorem
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`I(d) = ${metrics.iTotal.toFixed(4)}\\,MR^2`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[14.5px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={metrics.formulaTex} />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="h-auto w-full rounded-lg border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/60"
            role="img"
            aria-label="Parallel-axis moment of inertia parabola and geometry schematic"
          >
            {/* Grid */}
            {[0, 0.5, 1.0, 1.5, 2.0, 2.5].map((v) => (
              <g key={`iy-${v}`}>
                <line
                  x1={pad.left}
                  y1={toY(v)}
                  x2={w - pad.right}
                  y2={toY(v)}
                  stroke="currentColor"
                  className="text-slate-200/80 dark:text-slate-800"
                  strokeWidth={v === 0 ? 1.5 : 1}
                />
                <text
                  x={pad.left - 8}
                  y={toY(v) + 4}
                  textAnchor="end"
                  className="fill-slate-500 text-[10.5px] tabular-nums dark:fill-slate-400"
                >
                  {v.toFixed(1)}
                </text>
              </g>
            ))}

            {[-1.0, -0.5, 0, 0.5, 1.0].map((d) => (
              <g key={`ix-${d}`}>
                <line
                  x1={toX(d)}
                  y1={pad.top}
                  x2={toX(d)}
                  y2={h - pad.bottom}
                  stroke="currentColor"
                  className="text-slate-200/80 dark:text-slate-800"
                  strokeWidth={d === 0 ? 1.5 : 1}
                />
                <text
                  x={toX(d)}
                  y={h - pad.bottom + 16}
                  textAnchor="middle"
                  className="fill-slate-500 text-[10.5px] tabular-nums dark:fill-slate-400"
                >
                  {d.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Baseline I_cm dashed */}
            <line
              x1={pad.left}
              y1={toY(metrics.iCm)}
              x2={w - pad.right}
              y2={toY(metrics.iCm)}
              stroke="#059669"
              strokeWidth={1.5}
              strokeDasharray="5 4"
            />

            {/* Steiner Parabola */}
            <path d={curvePath} fill="none" stroke="#2563eb" strokeWidth={2.5} />

            {/* CM minimum & shifted point */}
            <circle cx={toX(0)} cy={toY(metrics.iCm)} r={5} fill="#059669" />
            <circle cx={toX(axisOffset)} cy={toY(metrics.iTotal)} r={6} fill="#d97706" />

            {/* Vertical M d^2 contribution */}
            <line
              x1={toX(axisOffset)}
              y1={toY(metrics.iCm)}
              x2={toX(axisOffset)}
              y2={toY(metrics.iTotal)}
              stroke="#d97706"
              strokeWidth={2}
              strokeDasharray="3 3"
            />

            {/* Schematic shape inset (top right of SVG) */}
            <g transform="translate(495, 58)">
              <rect
                x={-55}
                y={-36}
                width={110}
                height={72}
                rx={8}
                className="fill-white/90 stroke-slate-200 dark:fill-slate-900/90 dark:stroke-slate-700"
                strokeWidth={1}
              />
              {preset === 'shell-sphere' ? (
                <>
                  <circle cx={0} cy={0} r={24} fill="rgba(37,99,235,0.22)" stroke="#2563eb" strokeWidth={1.8} />
                  <circle
                    cx={0}
                    cy={0}
                    r={Math.max(1, shapeParam * 24)}
                    className="fill-white dark:fill-slate-900"
                    stroke="#2563eb"
                    strokeWidth={1.2}
                    strokeDasharray="2 2"
                  />
                </>
              ) : preset === 'cylinder' ? (
                <rect
                  x={-18}
                  y={-Math.min(26, 8 + shapeParam * 6)}
                  width={36}
                  height={Math.min(52, 16 + shapeParam * 12)}
                  rx={3}
                  fill="rgba(37,99,235,0.22)"
                  stroke="#2563eb"
                  strokeWidth={1.8}
                />
              ) : (
                <>
                  <rect x={-34} y={-8} width={68} height={16} rx={3} fill="rgba(37,99,235,0.24)" stroke="#2563eb" strokeWidth={1.8} />
                  <circle cx={-34 + metrics.xCm * 68} cy={0} r={4} fill="#059669" />
                </>
              )}
              <line
                x1={axisOffset * 20}
                y1={-30}
                x2={axisOffset * 20}
                y2={30}
                stroke="#d97706"
                strokeWidth={2}
              />
            </g>

            <text
              x={w - pad.right}
              y={h - 10}
              textAnchor="end"
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
            >
              Axis Offset d / R
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['shell-sphere', 'Sphere'],
                ['cylinder', 'Cylinder'],
                ['inhomogeneous-rod', 'Wedge Rod'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setPreset(id);
                  setShapeParam(id === 'shell-sphere' ? 0.4 : id === 'cylinder' ? 1.2 : 1.5);
                }}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  preset === id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="in-shape" className="font-medium text-slate-700 dark:text-slate-200">
                {metrics.paramLabel}
              </label>
              <span className="font-semibold tabular-nums">{shapeParam.toFixed(2)}</span>
            </div>
            <input
              id="in-shape"
              type="range"
              min={metrics.paramMin}
              max={metrics.paramMax}
              step={0.05}
              value={Math.max(metrics.paramMin, Math.min(metrics.paramMax, shapeParam))}
              onChange={(e) => setShapeParam(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="in-offset" className="font-medium text-slate-700 dark:text-slate-200">
                Axis Offset <KatexInline tex="d / R" />
              </label>
              <span className="font-semibold tabular-nums">{axisOffset.toFixed(2)}</span>
            </div>
            <input
              id="in-offset"
              type="range"
              min={-1.0}
              max={1.0}
              step={0.05}
              value={axisOffset}
              onChange={(e) => setAxisOffset(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-amber-600 cursor-pointer dark:accent-amber-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Centroid <KatexInline tex="I_{\mathrm{cm}}/(MR^2)" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {metrics.iCm.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Steiner shift <KatexInline tex="d^2/R^2" /></span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                {(axisOffset * axisOffset).toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Rotational scale <KatexInline tex="B / B_0" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {metrics.rotBScale.toFixed(4)}
              </span>
            </div>
            <p className="pt-1 text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {metrics.note}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

type OrbitalModeId = '1s' | '2s' | '2p';

function CurvilinearMultipleIntegralsVisual() {
  const [mode, setMode] = useState<'polar-gauss' | 'spherical-orbital'>('polar-gauss');
  const [alpha, setAlpha] = useState(1.0);
  const [cutoffR, setCutoffR] = useState(1.6);

  const [orbital, setOrbital] = useState<OrbitalModeId>('1s');
  const [zCharge, setZCharge] = useState(1);
  const [shellCutoff, setShellCutoff] = useState(4.0);

  const w = 620;
  const h = 296;
  const pad = { top: 24, right: 24, bottom: 38, left: 50 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  // Mode 1: Polar Gaussian radial shell density P(r) = 2 alpha r e^(-alpha r^2)
  const polarData = useMemo(() => {
    const rMax = 3.2;
    const toX = (r: number) => pad.left + (r / rMax) * plotW;
    const peak = Math.sqrt(2 * alpha) * Math.exp(-0.5);
    const yMax = Math.max(1.2, peak * 1.25);
    const toY = (val: number) => pad.top + (1 - val / yMax) * plotH;

    const pts: string[] = [];
    const fillPts: string[] = [`M ${toX(0).toFixed(1)} ${toY(0).toFixed(1)}`];
    for (let i = 0; i <= 80; i += 1) {
      const r = (i / 80) * rMax;
      const val = 2 * alpha * r * Math.exp(-alpha * r * r);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(r).toFixed(1)} ${toY(val).toFixed(1)}`);
      if (r <= cutoffR) {
        fillPts.push(`L ${toX(r).toFixed(1)} ${toY(val).toFixed(1)}`);
      }
    }
    const cutVal = 2 * alpha * cutoffR * Math.exp(-alpha * cutoffR * cutoffR);
    fillPts.push(`L ${toX(cutoffR).toFixed(1)} ${toY(cutVal).toFixed(1)}`);
    fillPts.push(`L ${toX(cutoffR).toFixed(1)} ${toY(0).toFixed(1)} Z`);

    const fracContained = 1 - Math.exp(-alpha * cutoffR * cutoffR);
    const rMode = 1 / Math.sqrt(2 * alpha);

    return {
      rMax,
      yMax,
      toX,
      toY,
      curvePath: pts.join(' '),
      fillPath: fillPts.join(' '),
      fracContained,
      rMode,
      integralValue: (Math.PI / alpha) * fracContained,
    };
  }, [alpha, cutoffR]);

  // Mode 2: Hydrogenic radial probability density P_{nl}(r) = r^2 |R_{nl}(r)|^2 (in a_0 = 1 units)
  const orbitalData = useMemo(() => {
    const rMax = 14.0 / zCharge;
    const evalP = (r: number) => {
      const rho = zCharge * r;
      if (orbital === '1s') {
        return 4 * Math.pow(zCharge, 3) * r * r * Math.exp(-2 * rho);
      }
      if (orbital === '2s') {
        const term = 2 - rho;
        return (Math.pow(zCharge, 3) / 8) * r * r * term * term * Math.exp(-rho);
      }
      // 2p
      return (Math.pow(zCharge, 5) / 24) * Math.pow(r, 4) * Math.exp(-rho);
    };

    const cumP = (R: number) => {
      // Numerical Simpson integration on [0, R] for exact enclosed probability
      const n = 120;
      const dr = R / n;
      let sum = evalP(0) + evalP(R);
      for (let i = 1; i < n; i += 1) {
        sum += (i % 2 === 0 ? 2 : 4) * evalP(i * dr);
      }
      return Math.min(1, (sum * dr) / 3);
    };

    let yMax = 0.25;
    for (let i = 0; i <= 100; i += 1) {
      yMax = Math.max(yMax, evalP((i / 100) * rMax) * 1.18);
    }

    const toX = (r: number) => pad.left + (r / rMax) * plotW;
    const toY = (val: number) => pad.top + (1 - val / yMax) * plotH;

    const rCap = Math.min(shellCutoff, rMax);
    const pts: string[] = [];
    const fillPts: string[] = [`M ${toX(0).toFixed(1)} ${toY(0).toFixed(1)}`];
    for (let i = 0; i <= 100; i += 1) {
      const r = (i / 100) * rMax;
      const val = evalP(r);
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(r).toFixed(1)} ${toY(val).toFixed(1)}`);
      if (r <= rCap) {
        fillPts.push(`L ${toX(r).toFixed(1)} ${toY(val).toFixed(1)}`);
      }
    }
    fillPts.push(`L ${toX(rCap).toFixed(1)} ${toY(evalP(rCap)).toFixed(1)}`);
    fillPts.push(`L ${toX(rCap).toFixed(1)} ${toY(0).toFixed(1)} Z`);

    const rMostProb = orbital === '1s' ? 1 / zCharge : orbital === '2s' ? 5.236 / zCharge : 4 / zCharge;
    const expR = orbital === '1s' ? 1.5 / zCharge : orbital === '2s' ? 6 / zCharge : 5 / zCharge;

    return {
      rMax,
      rCap,
      toX,
      toY,
      curvePath: pts.join(' '),
      fillPath: fillPts.join(' '),
      enclosedProb: cumP(rCap),
      rMostProb,
      expR,
    };
  }, [orbital, zCharge, shellCutoff]);

  const active = mode === 'polar-gauss' ? polarData : orbitalData;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Polar Gaussian &amp; Spherical Orbital Shell Integrals
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'polar-gauss' ? (
              <KatexInline tex={`I^2(R) = ${polarData.integralValue.toFixed(4)}`} />
            ) : (
              <KatexInline tex={`P(r \\le R) = ${(orbitalData.enclosedProb * 100).toFixed(1)}\\%`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[14.5px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'polar-gauss'
                ? String.raw`\int_0^{2\pi}\int_0^{R} e^{-\alpha r^2}\,r\,dr\,d\theta = \dfrac{\pi}{\alpha}\bigl(1 - e^{-\alpha R^2}\bigr)`
                : String.raw`\int_0^{R}\!\!\int_0^{\pi}\!\!\int_0^{2\pi} |\psi_{${orbital}}(r,\theta,\phi)|^2\,r^2\sin\theta\,d\phi\,d\theta\,dr = \int_0^{R} r^2|R_{${orbital}}(r)|^2\,dr`
            }
          />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="h-auto w-full rounded-lg border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/60"
            role="img"
            aria-label="Radial shell probability density integral"
          >
            {/* Axis baseline */}
            <line
              x1={pad.left}
              y1={active.toY(0)}
              x2={w - pad.right}
              y2={active.toY(0)}
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth={1.5}
            />
            <line
              x1={pad.left}
              y1={pad.top}
              x2={pad.left}
              y2={active.toY(0)}
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth={1.5}
            />

            {/* Filled enclosed area */}
            <path d={active.fillPath} fill="rgba(5, 150, 105, 0.22)" />

            {/* Density curve */}
            <path d={active.curvePath} fill="none" stroke="#2563eb" strokeWidth={2.5} />

            {/* Cutoff vertical marker */}
            <line
              x1={active.toX(mode === 'polar-gauss' ? cutoffR : orbitalData.rCap)}
              y1={pad.top}
              x2={active.toX(mode === 'polar-gauss' ? cutoffR : orbitalData.rCap)}
              y2={active.toY(0)}
              stroke="#059669"
              strokeWidth={2}
              strokeDasharray="4 3"
            />

            {/* Peak / Most Probable Radius */}
            <line
              x1={active.toX(mode === 'polar-gauss' ? polarData.rMode : orbitalData.rMostProb)}
              y1={pad.top + 14}
              x2={active.toX(mode === 'polar-gauss' ? polarData.rMode : orbitalData.rMostProb)}
              y2={active.toY(0)}
              stroke="#d97706"
              strokeWidth={1.5}
              strokeDasharray="3 3"
            />
            <text
              x={active.toX(mode === 'polar-gauss' ? polarData.rMode : orbitalData.rMostProb) + 6}
              y={pad.top + 20}
              className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-400"
            >
              r_mp = {(mode === 'polar-gauss' ? polarData.rMode : orbitalData.rMostProb).toFixed(2)}
            </text>

            {/* X ticks */}
            {[0, 0.25, 0.5, 0.75, 1.0].map((frac) => {
              const rTick = frac * active.rMax;
              return (
                <text
                  key={`rt-${frac}`}
                  x={active.toX(rTick)}
                  y={h - pad.bottom + 18}
                  textAnchor="middle"
                  className="fill-slate-500 text-[11px] tabular-nums dark:fill-slate-400"
                >
                  {rTick.toFixed(1)}
                </text>
              );
            })}

            <text
              x={w - pad.right}
              y={h - 8}
              textAnchor="end"
              className="fill-slate-600 text-[11px] font-medium dark:fill-slate-400"
            >
              {mode === 'polar-gauss' ? 'Radius r' : 'Radius r / a0'}
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setMode('polar-gauss')}
              className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'polar-gauss'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Polar Gaussian
            </button>
            <button
              type="button"
              onClick={() => setMode('spherical-orbital')}
              className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                mode === 'spherical-orbital'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
              }`}
            >
              Orbital Shells
            </button>
          </div>

          {mode === 'polar-gauss' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="pg-alpha" className="font-medium text-slate-700 dark:text-slate-200">
                    Decay <KatexInline tex="\alpha" />
                  </label>
                  <span className="font-semibold tabular-nums">{alpha.toFixed(2)}</span>
                </div>
                <input
                  id="pg-alpha"
                  type="range"
                  min={0.4}
                  max={2.4}
                  step={0.05}
                  value={alpha}
                  onChange={(e) => setAlpha(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="pg-cut" className="font-medium text-slate-700 dark:text-slate-200">
                    Disk Radius <KatexInline tex="R" />
                  </label>
                  <span className="font-semibold tabular-nums">{cutoffR.toFixed(2)}</span>
                </div>
                <input
                  id="pg-cut"
                  type="range"
                  min={0.3}
                  max={3.0}
                  step={0.05}
                  value={cutoffR}
                  onChange={(e) => setCutoffR(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Asymptote <KatexInline tex="\pi/\alpha" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {(Math.PI / alpha).toFixed(4)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Enclosed fraction</span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {(polarData.fracContained * 100).toFixed(2)}%
                  </span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                {(['1s', '2s', '2p'] as const).map((orb) => (
                  <button
                    key={orb}
                    type="button"
                    onClick={() => setOrbital(orb)}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors cursor-pointer ${
                      orbital === orb
                        ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                    }`}
                  >
                    {orb}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="so-z" className="font-medium text-slate-700 dark:text-slate-200">
                    Nuclear Charge <KatexInline tex="Z" />
                  </label>
                  <span className="font-semibold tabular-nums">{zCharge}</span>
                </div>
                <input
                  id="so-z"
                  type="range"
                  min={1}
                  max={3}
                  step={1}
                  value={zCharge}
                  onChange={(e) => setZCharge(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="so-cut" className="font-medium text-slate-700 dark:text-slate-200">
                    Sphere Radius <KatexInline tex="R / a_0" />
                  </label>
                  <span className="font-semibold tabular-nums">{orbitalData.rCap.toFixed(2)}</span>
                </div>
                <input
                  id="so-cut"
                  type="range"
                  min={0.4}
                  max={13.0}
                  step={0.1}
                  value={shellCutoff}
                  onChange={(e) => setShellCutoff(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Most probable <KatexInline tex="r_{\mathrm{mp}}/a_0" /></span>
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {orbitalData.rMostProb.toFixed(2)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Expectation <KatexInline tex="\langle r \rangle / a_0" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {orbitalData.expR.toFixed(2)}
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

type SurfacePresetId = 'paraboloid' | 'cone' | 'hemisphere-cap';

function ParametricSurfaceAreaVisual() {
  const [surfaceId, setSurfaceId] = useState<SurfacePresetId>('paraboloid');
  const [steepness, setSteepness] = useState(0.8);
  const [probeR, setProbeR] = useState(0.85);

  const info = useMemo(() => {
    const a = steepness;
    const r = Math.min(1.3, probeR);
    if (surfaceId === 'paraboloid') {
      // z = a (x^2 + y^2) over x^2 + y^2 <= R^2
      const dzdr = 2 * a * r;
      const secGamma = Math.sqrt(1 + dzdr * dzdr);
      const areaExact = (Math.PI / (6 * a * a)) * (Math.pow(1 + 4 * a * a * r * r, 1.5) - 1);
      const flatArea = Math.PI * r * r;
      return {
        formulaTex: String.raw`z = ${a.toFixed(2)}(x^2+y^2), \qquad d\sigma = \sqrt{1 + 4a^2 r^2}\,r\,dr\,d\theta`,
        secGamma,
        gammaDeg: (Math.acos(1 / secGamma) * 180) / Math.PI,
        flatArea,
        areaExact,
        profileY: (x: number) => a * x * x,
        slopeAtProbe: 2 * a * r,
      };
    }
    if (surfaceId === 'cone') {
      // z = a sqrt(x^2 + y^2) over r <= R
      const secGamma = Math.sqrt(1 + a * a);
      const flatArea = Math.PI * r * r;
      const areaExact = flatArea * secGamma;
      return {
        formulaTex: String.raw`z = ${a.toFixed(2)}\sqrt{x^2+y^2}, \qquad d\sigma = \sqrt{1 + a^2}\,r\,dr\,d\theta`,
        secGamma,
        gammaDeg: (Math.acos(1 / secGamma) * 180) / Math.PI,
        flatArea,
        areaExact,
        profileY: (x: number) => a * Math.abs(x),
        slopeAtProbe: a,
      };
    }
    // hemisphere cap: z = sqrt(R0^2 - r^2) with R0 = 1.6, capped at r <= probeR
    const R0 = 1.6;
    const rCap = Math.min(R0 - 0.05, r);
    const secGamma = R0 / Math.sqrt(R0 * R0 - rCap * rCap);
    const flatArea = Math.PI * rCap * rCap;
    const areaExact = 2 * Math.PI * R0 * (R0 - Math.sqrt(R0 * R0 - rCap * rCap));
    return {
      formulaTex: String.raw`z = \sqrt{${R0}^2 - r^2}, \qquad d\sigma = \dfrac{R_0}{\sqrt{R_0^2 - r^2}}\,r\,dr\,d\theta`,
      secGamma,
      gammaDeg: (Math.acos(1 / secGamma) * 180) / Math.PI,
      flatArea,
      areaExact,
      profileY: (x: number) => Math.sqrt(Math.max(0, R0 * R0 - x * x)) - 0.4,
      slopeAtProbe: -rCap / Math.sqrt(R0 * R0 - rCap * rCap),
    };
  }, [surfaceId, steepness, probeR]);

  const w = 620;
  const h = 296;
  const pad = { top: 24, right: 30, bottom: 38, left: 48 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const xMin = -1.6;
  const xMax = 1.6;
  const yMin = -0.2;
  const yMax = 2.4;
  const toX = (x: number) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW;
  const toY = (z: number) => pad.top + (1 - (z - yMin) / (yMax - yMin)) * plotH;

  const profilePath = useMemo(() => {
    const pts: string[] = [];
    for (let i = 0; i <= 80; i += 1) {
      const x = xMin + (i / 80) * (xMax - xMin);
      const z = Math.min(yMax, Math.max(yMin, info.profileY(x)));
      pts.push(`${i === 0 ? 'M' : 'L'} ${toX(x).toFixed(1)} ${toY(z).toFixed(1)}`);
    }
    return pts.join(' ');
  }, [info]);

  const rPx = Math.min(surfaceId === 'hemisphere-cap' ? 1.5 : 1.3, probeR);
  const zPx = info.profileY(rPx);
  // Tangent patch half-width
  const dr = 0.16;
  const x1 = rPx - dr;
  const x2 = rPx + dr;
  const z1 = zPx + info.slopeAtProbe * -dr;
  const z2 = zPx + info.slopeAtProbe * dr;

  // Normal direction (-slope, 1)
  const nLen = Math.hypot(info.slopeAtProbe, 1);
  const nx = -info.slopeAtProbe / nLen;
  const nz = 1 / nLen;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Surface Area Projection &amp; Secant Stretching
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`\\sec\\gamma = ${info.secGamma.toFixed(4)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[3.25rem] flex-wrap items-center py-1 text-[14.5px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={info.formulaTex} />
        </div>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-8">
          <svg
            viewBox={`0 0 ${w} ${h}`}
            className="h-auto w-full rounded-lg border border-slate-100 bg-slate-50/50 dark:border-slate-800 dark:bg-slate-950/60"
            role="img"
            aria-label="Cross section showing base dx dy projected to surface element d sigma"
          >
            {/* Base axis z = 0 and vertical axis r = 0 */}
            <line
              x1={pad.left}
              y1={toY(0)}
              x2={w - pad.right}
              y2={toY(0)}
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth={1.5}
            />
            <line
              x1={toX(0)}
              y1={pad.top}
              x2={toX(0)}
              y2={h - pad.bottom}
              stroke="currentColor"
              className="text-slate-300 dark:text-slate-700"
              strokeWidth={1.5}
            />

            {/* Surface profile */}
            <path d={profilePath} fill="none" stroke="#2563eb" strokeWidth={2.5} />

            {/* Projected shadow on z = 0 */}
            <line
              x1={toX(x1)}
              y1={toY(0)}
              x2={toX(x2)}
              y2={toY(0)}
              stroke="#d97706"
              strokeWidth={5}
            />

            {/* Vertical projection rays */}
            <line
              x1={toX(x1)}
              y1={toY(0)}
              x2={toX(x1)}
              y2={toY(z1)}
              stroke="#94a3b8"
              strokeWidth={1.3}
              strokeDasharray="3 3"
            />
            <line
              x1={toX(x2)}
              y1={toY(0)}
              x2={toX(x2)}
              y2={toY(z2)}
              stroke="#94a3b8"
              strokeWidth={1.3}
              strokeDasharray="3 3"
            />

            {/* Tilted tangent patch d sigma */}
            <line
              x1={toX(x1)}
              y1={toY(z1)}
              x2={toX(x2)}
              y2={toY(z2)}
              stroke="#059669"
              strokeWidth={5}
            />

            {/* Vertical k reference and surface normal n */}
            <line
              x1={toX(rPx)}
              y1={toY(zPx)}
              x2={toX(rPx)}
              y2={toY(zPx + 0.55)}
              stroke="#64748b"
              strokeWidth={1.6}
              strokeDasharray="3 3"
            />
            <line
              x1={toX(rPx)}
              y1={toY(zPx)}
              x2={toX(rPx + nx * 0.55)}
              y2={toY(zPx + nz * 0.55)}
              stroke="#e11d48"
              strokeWidth={2.2}
            />
            <circle cx={toX(rPx + nx * 0.55)} cy={toY(zPx + nz * 0.55)} r={3.5} fill="#e11d48" />
            <text
              x={toX(rPx + nx * 0.6)}
              y={toY(zPx + nz * 0.6) - 6}
              className="fill-rose-600 text-[11px] font-semibold dark:fill-rose-400"
            >
              n (tilt {info.gammaDeg.toFixed(1)} deg)
            </text>

            <text
              x={toX(rPx)}
              y={toY(0) + 18}
              textAnchor="middle"
              className="fill-amber-700 text-[11px] font-semibold dark:fill-amber-400"
            >
              base dA
            </text>
            <text
              x={toX(x2) + 8}
              y={toY(z2)}
              className="fill-emerald-700 text-[11px] font-semibold dark:fill-emerald-400"
            >
              d sigma = sec(gamma) dA
            </text>
          </svg>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['paraboloid', 'Paraboloid'],
                ['cone', 'Cone'],
                ['hemisphere-cap', 'Sphere Cap'],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setSurfaceId(id)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  surfaceId === id
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {surfaceId !== 'hemisphere-cap' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="surf-a" className="font-medium text-slate-700 dark:text-slate-200">
                  Steepness <KatexInline tex="a" />
                </label>
                <span className="font-semibold tabular-nums">{steepness.toFixed(2)}</span>
              </div>
              <input
                id="surf-a"
                type="range"
                min={0.2}
                max={1.8}
                step={0.05}
                value={steepness}
                onChange={(e) => setSteepness(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="surf-r" className="font-medium text-slate-700 dark:text-slate-200">
                Disk Radius <KatexInline tex="R" />
              </label>
              <span className="font-semibold tabular-nums">{probeR.toFixed(2)}</span>
            </div>
            <input
              id="surf-r"
              type="range"
              min={0.35}
              max={1.3}
              step={0.05}
              value={probeR}
              onChange={(e) => setProbeR(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Shadow disk <KatexInline tex="\pi R^2" /></span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">
                {info.flatArea.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Curved area <KatexInline tex="\iint d\sigma" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {info.areaExact.toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Ratio <KatexInline tex="S / (\pi R^2)" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {(info.areaExact / info.flatArea).toFixed(4)}
              </span>
            </div>
          </div>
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
  if (visualId === 'calculus-tangent-extrema') {
    return <CalculusTangentVisual />;
  }
  if (visualId === 'calculus-riemann-ftc') {
    return <CalculusRiemannFtcVisual />;
  }
  if (visualId === 'calculus-improper-gaussian') {
    return <CalculusImproperGaussianVisual />;
  }
  if (visualId === 'calculus-polar-cylindrical') {
    return <CalculusPolarCylindricalVisual />;
  }
  if (visualId === 'partial-total-exactness') {
    return <PartialTotalExactnessVisual />;
  }
  if (visualId === 'chain-rule-cyclic-implicit') {
    return <ChainRuleCyclicImplicitVisual />;
  }
  if (visualId === 'jacobian-area-thermo') {
    return <JacobianAreaThermoVisual />;
  }
  if (visualId === 'hessian-lagrange-optimization') {
    return <HessianLagrangeVisual />;
  }
  if (visualId === 'double-integral-fubini') {
    return <DoubleIntegralFubiniVisual />;
  }
  if (visualId === 'triple-centroid-inertia') {
    return <TripleCentroidInertiaVisual />;
  }
  if (visualId === 'curvilinear-multiple-integrals') {
    return <CurvilinearMultipleIntegralsVisual />;
  }
  if (visualId === 'parametric-surface-area') {
    return <ParametricSurfaceAreaVisual />;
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
