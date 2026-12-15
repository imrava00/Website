import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../data/mathFoundationSyllabus';
import { KatexInline } from './KatexInline';
import { LatexInlineText } from './LatexDocument';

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
            Interactive Graph · <KatexInline tex="2\times 2" /> Linear System, Rank &amp; RREF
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
            Interactive Graph · <KatexInline tex="2\times 2" /> Matrix Action &amp; Inverse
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
                ? <>Eigenvector Aligned (<KatexInline tex="A\mathbf{u} = \lambda\mathbf{u}" />)</>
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
            ? String.raw`Elementary inner integral for $e^{-x^2}$: inner $y$-integral produces $x e^{-x^2}$.`
            : String.raw`Non-elementary inner integral for $e^{-x^2}$: requires reversing order to $dy\,dx$.`,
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
        analyticNote: 'Both iterated orders yield the identical Fubini volume under $z = xy$.',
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
      analyticNote: 'Curved circular limits simplify immediately when switching to polar $r\\,dr\\,d\\theta$.',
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
              <LatexInlineText text={info.analyticNote} />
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
        paramLabel: String.raw`Inner Radius Ratio $r_{\mathrm{in}} / R$`,
        paramMin: 0.0,
        paramMax: 0.94,
        iCm: ratio,
        iTotal,
        xCm: 0.0,
        rotBScale: 1 / iTotal,
        note:
          k < 0.05
            ? String.raw`Solid uniform sphere: $I_{\mathrm{cm}} = \dfrac{2}{5} M R^2$.`
            : k > 0.85
            ? String.raw`Thin spherical shell limit: $I_{\mathrm{cm}}$ approaches $\dfrac{2}{3} M R^2$.`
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
        paramLabel: 'Aspect Ratio $H / R$',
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
      paramLabel: String.raw`Density Gradient $\alpha$`,
      paramMin: 0.0,
      paramMax: 3.0,
      iCm,
      iTotal,
      xCm: xBar,
      rotBScale: 1 / iTotal,
      note: `Mass center shifts right to $x_{\\mathrm{cm}} / L = ${xBar.toFixed(3)}$, minimizing rotational inertia at $d = 0$.`,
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
                <LatexInlineText text={metrics.paramLabel} />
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
              <LatexInlineText text={metrics.note} />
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

type VectorFrenetMode = 'frenet' | 'triple';
type FrenetCurveId = 'ellipse' | 'cubic-irc';

function VectorTripleFrenetVisual() {
  const [mode, setMode] = useState<VectorFrenetMode>('frenet');
  const [curveId, setCurveId] = useState<FrenetCurveId>('ellipse');
  const [paramT, setParamT] = useState(0.85);
  const [shapeAmp, setShapeAmp] = useState(1.1);
  const [gammaDeg, setGammaDeg] = useState(65);
  const [tiltDeg, setTiltDeg] = useState(24);

  const frenetData = useMemo(() => {
    const t = paramT;
    let x = 0;
    let y = 0;
    let dx = 0;
    let dy = 0;
    let ddx = 0;
    let ddy = 0;
    if (curveId === 'ellipse') {
      const a = 1.65;
      const b = 0.72 * shapeAmp;
      x = a * Math.cos(t);
      y = b * Math.sin(t);
      dx = -a * Math.sin(t);
      dy = b * Math.cos(t);
      ddx = -a * Math.cos(t);
      ddy = -b * Math.sin(t);
    } else {
      const s = t - 1.5;
      x = s * 1.15;
      y = shapeAmp * (0.45 * s * s * s - 0.85 * s);
      dx = 1.15;
      dy = shapeAmp * (1.35 * s * s - 0.85);
      ddx = 0;
      ddy = shapeAmp * 2.7 * s;
    }
    const speed = Math.hypot(dx, dy) || 1e-6;
    const tx = dx / speed;
    const ty = dy / speed;
    const crossZ = dx * ddy - dy * ddx;
    const kappa = Math.abs(crossZ) / Math.pow(speed, 3);
    const rho = kappa > 1e-4 ? 1 / kappa : 999;
    const aT = (dx * ddx + dy * ddy) / speed;
    const aN = kappa * speed * speed;
    const signN = crossZ >= 0 ? 1 : -1;
    const nx = -ty * signN;
    const ny = tx * signN;

    return { x, y, tx, ty, nx, ny, speed, kappa, rho, aT, aN };
  }, [curveId, paramT, shapeAmp]);

  const tripleData = useMemo(() => {
    const gRad = (gammaDeg * Math.PI) / 180;
    const thRad = (tiltDeg * Math.PI) / 180;
    const a1 = [1.55, 0, 0] as const;
    const a2 = [1.25 * Math.cos(gRad), 1.25 * Math.sin(gRad), 0] as const;
    const a3 = [0.45, 1.3 * Math.sin(thRad), 1.3 * Math.cos(thRad)] as const;
    const cross23 = [
      a2[1] * a3[2] - a2[2] * a3[1],
      a2[2] * a3[0] - a2[0] * a3[2],
      a2[0] * a3[1] - a2[1] * a3[0],
    ];
    const signedVol = a1[0] * cross23[0] + a1[1] * cross23[1] + a1[2] * cross23[2];
    const baseArea = Math.hypot(
      a1[1] * a2[2] - a1[2] * a2[1],
      a1[2] * a2[0] - a1[0] * a2[2],
      a1[0] * a2[1] - a1[1] * a2[0]
    );
    const proj = (v: readonly [number, number, number]): [number, number] => [
      300 + (v[0] - 0.55 * v[1]) * 115,
      195 - (v[2] - 0.36 * v[1]) * 115,
    ];
    return { a1, a2, a3, signedVol, absVol: Math.abs(signedVol), baseArea, proj };
  }, [gammaDeg, tiltDeg]);

  const w = 640;
  const h = 296;
  const cx = 320;
  const cy = 150;
  const sc = 96;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const curvePath = useMemo(() => {
    const steps = 110;
    const tStart = curveId === 'ellipse' ? 0 : 0.1;
    const tEnd = curveId === 'ellipse' ? 2 * Math.PI : 2.9;
    return Array.from({ length: steps + 1 }, (_, i) => {
      const u = tStart + ((tEnd - tStart) * i) / steps;
      const px =
        curveId === 'ellipse' ? 1.65 * Math.cos(u) : (u - 1.5) * 1.15;
      const py =
        curveId === 'ellipse'
          ? 0.72 * shapeAmp * Math.sin(u)
          : shapeAmp * (0.45 * Math.pow(u - 1.5, 3) - 0.85 * (u - 1.5));
      return `${i === 0 ? 'M' : 'L'} ${sx(px).toFixed(1)} ${sy(py).toFixed(1)}`;
    }).join(' ');
  }, [curveId, shapeAmp]);

  const oscRadiusClipped = Math.min(2.6, frenetData.rho);
  const oscCx = frenetData.x + frenetData.nx * oscRadiusClipped;
  const oscCy = frenetData.y + frenetData.ny * oscRadiusClipped;

  const pO = tripleData.proj([0, 0, 0]);
  const pA1 = tripleData.proj(tripleData.a1);
  const pA2 = tripleData.proj(tripleData.a2);
  const pA3 = tripleData.proj(tripleData.a3);
  const p12 = tripleData.proj([
    tripleData.a1[0] + tripleData.a2[0],
    tripleData.a1[1] + tripleData.a2[1],
    tripleData.a1[2] + tripleData.a2[2],
  ]);
  const p13 = tripleData.proj([
    tripleData.a1[0] + tripleData.a3[0],
    tripleData.a1[1] + tripleData.a3[1],
    tripleData.a1[2] + tripleData.a3[2],
  ]);
  const p23 = tripleData.proj([
    tripleData.a2[0] + tripleData.a3[0],
    tripleData.a2[1] + tripleData.a3[1],
    tripleData.a2[2] + tripleData.a3[2],
  ]);
  const p123 = tripleData.proj([
    tripleData.a1[0] + tripleData.a2[0] + tripleData.a3[0],
    tripleData.a1[1] + tripleData.a2[1] + tripleData.a3[1],
    tripleData.a1[2] + tripleData.a2[2] + tripleData.a3[2],
  ]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'frenet'
              ? 'Frenet–Serret Frame (T, N) & Osculating Curvature'
              : 'Scalar Triple Product & Crystal Unit-Cell Volume'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'frenet' ? (
              <KatexInline tex={`\\kappa = ${frenetData.kappa.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`V = \\bigl|\\mathbf{a}_1 \\cdot (\\mathbf{a}_2 \\times \\mathbf{a}_3)\\bigr| = ${tripleData.absVol.toFixed(3)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'frenet'
                ? String.raw`\mathbf{T} = \dfrac{\mathbf{r}'}{\|\mathbf{r}'\|}, \qquad \kappa = \dfrac{\|\mathbf{r}'\times\mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \mathbf{a} = \dot{v}\,\mathbf{T} + \kappa v^2\,\mathbf{N}`
                : String.raw`V_{\mathrm{cell}} = \bigl|\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)\bigr| = \bigl|\det[\mathbf{a}_1\;\mathbf{a}_2\;\mathbf{a}_3]\bigr|`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'frenet' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Space curve with unit tangent T, principal normal N, and osculating circle"
                className="h-auto w-full select-none"
              >
                <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={cx} y1={18} x2={cx} y2={h - 18} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {frenetData.rho < 3.5 && (
                  <circle
                    cx={sx(oscCx)}
                    cy={sy(oscCy)}
                    r={oscRadiusClipped * sc}
                    fill="var(--diagram-amber)"
                    fillOpacity={0.07}
                    stroke="var(--diagram-amber)"
                    strokeWidth={1.4}
                    strokeDasharray="4 4"
                  />
                )}

                <path d={curvePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

                {/* Unit Tangent T */}
                <line
                  x1={sx(frenetData.x)}
                  y1={sy(frenetData.y)}
                  x2={sx(frenetData.x + frenetData.tx * 0.72)}
                  y2={sy(frenetData.y + frenetData.ty * 0.72)}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={2.6}
                />
                <circle
                  cx={sx(frenetData.x + frenetData.tx * 0.72)}
                  cy={sy(frenetData.y + frenetData.ty * 0.72)}
                  r={4}
                  fill="var(--diagram-emerald)"
                />
                <text
                  x={sx(frenetData.x + frenetData.tx * 0.82)}
                  y={sy(frenetData.y + frenetData.ty * 0.82)}
                  fill="var(--diagram-emerald)"
                  fontSize={12}
                  fontWeight={700}
                >
                  T
                </text>

                {/* Unit Normal N */}
                <line
                  x1={sx(frenetData.x)}
                  y1={sy(frenetData.y)}
                  x2={sx(frenetData.x + frenetData.nx * 0.65)}
                  y2={sy(frenetData.y + frenetData.ny * 0.65)}
                  stroke="var(--diagram-rose)"
                  strokeWidth={2.4}
                />
                <circle
                  cx={sx(frenetData.x + frenetData.nx * 0.65)}
                  cy={sy(frenetData.y + frenetData.ny * 0.65)}
                  r={4}
                  fill="var(--diagram-rose)"
                />
                <text
                  x={sx(frenetData.x + frenetData.nx * 0.76)}
                  y={sy(frenetData.y + frenetData.ny * 0.76)}
                  fill="var(--diagram-rose)"
                  fontSize={12}
                  fontWeight={700}
                >
                  N
                </text>

                <circle
                  cx={sx(frenetData.x)}
                  cy={sy(frenetData.y)}
                  r={5.5}
                  fill="var(--diagram-blue)"
                  stroke="var(--diagram-surface)"
                  strokeWidth={1.8}
                />
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Parallelepiped spanned by three vectors illustrating scalar triple product volume"
                className="h-auto w-full select-none"
              >
                {/* Base parallelogram */}
                <polygon
                  points={`${pO[0]},${pO[1]} ${pA1[0]},${pA1[1]} ${p12[0]},${p12[1]} ${pA2[0]},${pA2[1]}`}
                  fill="var(--diagram-blue)"
                  fillOpacity={0.14}
                  stroke="var(--diagram-blue)"
                  strokeWidth={1.3}
                />
                {/* Top parallelogram */}
                <polygon
                  points={`${pA3[0]},${pA3[1]} ${p13[0]},${p13[1]} ${p123[0]},${p123[1]} ${p23[0]},${p23[1]}`}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.3}
                />
                {/* Vertical / slant edges */}
                {[
                  [pA1, p13],
                  [p12, p123],
                  [pA2, p23],
                ].map(([u, v], idx) => (
                  <line
                    key={idx}
                    x1={u[0]}
                    y1={u[1]}
                    x2={v[0]}
                    y2={v[1]}
                    stroke="var(--diagram-muted)"
                    strokeWidth={1.2}
                    strokeDasharray="4 3"
                  />
                ))}
                {/* Primary vectors */}
                <line x1={pO[0]} y1={pO[1]} x2={pA1[0]} y2={pA1[1]} stroke="var(--diagram-blue)" strokeWidth={2.6} />
                <line x1={pO[0]} y1={pO[1]} x2={pA2[0]} y2={pA2[1]} stroke="var(--diagram-emerald)" strokeWidth={2.6} />
                <line x1={pO[0]} y1={pO[1]} x2={pA3[0]} y2={pA3[1]} stroke="var(--diagram-rose)" strokeWidth={2.6} />
                <text x={pA1[0] + 8} y={pA1[1] + 4} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>a1</text>
                <text x={pA2[0] - 18} y={pA2[1] - 4} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>a2</text>
                <text x={pA3[0] + 8} y={pA3[1] - 6} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>a3</text>
              </svg>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              {mode === 'frenet' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                    Unit Tangent <KatexInline tex="\mathbf{T}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-rose-700 dark:bg-rose-400" />
                    Principal Normal <KatexInline tex="\mathbf{N}" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-2.5 w-2.5 rounded-full border border-dashed border-amber-700 dark:border-amber-400" />
                    Osculating Circle (<KatexInline tex="\rho = 1/\kappa" />)
                  </span>
                </>
              ) : (
                <span>
                  Base area <KatexInline tex="\|\mathbf{a}_1\times\mathbf{a}_2\|" /> scaled by height along <KatexInline tex="\mathbf{a}_3" /> gives <KatexInline tex="V_{\mathrm{cell}}" />.
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['frenet', 'Frenet Frame'],
                ['triple', 'Triple Volume'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === m
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'frenet' ? (
            <>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    ['ellipse', 'Elliptic Orbit'],
                    ['cubic-irc', 'Cubic IRC Path'],
                  ] as const
                ).map(([cid, label]) => (
                  <button
                    key={cid}
                    type="button"
                    onClick={() => {
                      setCurveId(cid);
                      setParamT(cid === 'ellipse' ? 0.85 : 1.9);
                    }}
                    className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      curveId === cid
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="frenet-t" className="font-medium text-slate-700 dark:text-slate-200">
                    Parameter <KatexInline tex="t" />
                  </label>
                  <span className="font-semibold tabular-nums">{paramT.toFixed(2)}</span>
                </div>
                <input
                  id="frenet-t"
                  type="range"
                  min={curveId === 'ellipse' ? 0 : 0.25}
                  max={curveId === 'ellipse' ? 6.2 : 2.75}
                  step={0.05}
                  value={paramT}
                  onChange={(e) => setParamT(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="frenet-amp" className="font-medium text-slate-700 dark:text-slate-200">
                    Shape Scale <KatexInline tex="b" />
                  </label>
                  <span className="font-semibold tabular-nums">{shapeAmp.toFixed(2)}</span>
                </div>
                <input
                  id="frenet-amp"
                  type="range"
                  min={0.5}
                  max={1.6}
                  step={0.05}
                  value={shapeAmp}
                  onChange={(e) => setShapeAmp(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Speed <KatexInline tex="\|\mathbf{r}'(t)\|" /></span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{frenetData.speed.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Radius <KatexInline tex="\rho = 1/\kappa" /></span>
                  <span className="font-semibold text-amber-700 dark:text-amber-400">
                    {frenetData.rho > 50 ? '> 50' : frenetData.rho.toFixed(3)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Centripetal <KatexInline tex="a_N = \kappa v^2" /></span>
                  <span className="font-semibold text-rose-700 dark:text-rose-400">{frenetData.aN.toFixed(3)}</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="triple-gamma" className="font-medium text-slate-700 dark:text-slate-200">
                    Base Angle <KatexInline tex="\gamma" />
                  </label>
                  <span className="font-semibold tabular-nums">{gammaDeg}&deg;</span>
                </div>
                <input
                  id="triple-gamma"
                  type="range"
                  min={15}
                  max={150}
                  step={1}
                  value={gammaDeg}
                  onChange={(e) => setGammaDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="triple-tilt" className="font-medium text-slate-700 dark:text-slate-200">
                    Out-of-Plane Tilt <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold tabular-nums">{tiltDeg}&deg;</span>
                </div>
                <input
                  id="triple-tilt"
                  type="range"
                  min={-90}
                  max={90}
                  step={1}
                  value={tiltDeg}
                  onChange={(e) => setTiltDeg(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
                />
              </div>

              <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Base area</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-400">{tripleData.baseArea.toFixed(3)}</span>
                </div>
                <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
                  <span>Signed <KatexInline tex="\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)" /></span>
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">{tripleData.signedVol.toFixed(3)}</span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

type DelFieldMode = 'gradient' | 'divergence' | 'curl';

function GradDivCurlVisual() {
  const [mode, setMode] = useState<DelFieldMode>('gradient');
  const [x0, setX0] = useState(0.75);
  const [y0, setY0] = useState(0.55);
  const [strength, setStrength] = useState(1.0);
  const [dirDeg, setDirDeg] = useState(30);

  const w = 640;
  const h = 300;
  const cx = 320;
  const cy = 150;
  const sc = 88;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const evalField = (x: number, y: number): [number, number] => {
    if (mode === 'gradient') {
      const e = Math.exp(-0.45 * (x * x + y * y));
      return [-0.9 * strength * x * e, -0.9 * strength * y * e];
    }
    if (mode === 'divergence') {
      return [0.75 * strength * x, 0.75 * strength * y];
    }
    return [-0.75 * strength * y, 0.75 * strength * x];
  };

  const probeVec = evalField(x0, y0);
  const thetaRad = (dirDeg * Math.PI) / 180;
  const uVec: [number, number] = [Math.cos(thetaRad), Math.sin(thetaRad)];
  const dirDeriv = probeVec[0] * uVec[0] + probeVec[1] * uVec[1];
  const divVal = mode === 'divergence' ? 1.5 * strength : mode === 'curl' ? 0 : -0.9 * strength * (2 - 0.9 * (x0 * x0 + y0 * y0)) * Math.exp(-0.45 * (x0 * x0 + y0 * y0));
  const curlZ = mode === 'curl' ? 1.5 * strength : 0;

  const gridArrows = useMemo(() => {
    const out: Array<{ x: number; y: number; vx: number; vy: number }> = [];
    for (let gx = -2.0; gx <= 2.01; gx += 0.5) {
      for (let gy = -1.2; gy <= 1.21; gy += 0.4) {
        if (Math.hypot(gx, gy) < 0.15) continue;
        const [vx, vy] = evalField(gx, gy);
        const mag = Math.hypot(vx, vy) || 1;
        const cap = Math.min(0.32, mag * 0.28);
        out.push({ x: gx, y: gy, vx: (vx / mag) * cap, vy: (vy / mag) * cap });
      }
    }
    return out;
  }, [mode, strength]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Del Operators (<KatexInline tex="\nabla\phi,\; \nabla\cdot\mathbf{F},\; \nabla\times\mathbf{F}" />)
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'gradient' ? (
              <KatexInline tex={`D_{\\hat{\\mathbf{u}}}\\phi = ${dirDeriv.toFixed(3)}`} />
            ) : mode === 'divergence' ? (
              <KatexInline tex={`\\nabla\\cdot\\mathbf{F} = ${divVal.toFixed(2)}`} />
            ) : (
              <KatexInline tex={`(\\nabla\\times\\mathbf{F})_z = ${curlZ.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'gradient'
                ? String.raw`\phi(x,y) = k\,e^{-0.45(x^2+y^2)}, \qquad D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}`
                : mode === 'divergence'
                ? String.raw`\mathbf{F} = 0.75\,k\,(x\hat{\mathbf{i}} + y\hat{\mathbf{j}}), \qquad \nabla\cdot\mathbf{F} = 1.5\,k`
                : String.raw`\mathbf{F} = 0.75\,k\,(-y\hat{\mathbf{i}} + x\hat{\mathbf{j}}), \qquad (\nabla\times\mathbf{F})_z = 1.5\,k`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Vector field showing gradient, divergence, or curl behavior around probe point"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={cx} y1={16} x2={cx} y2={h - 16} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {mode === 'gradient' &&
                [0.45, 0.9, 1.35].map((rad) => (
                  <circle
                    key={rad}
                    cx={cx}
                    cy={cy}
                    r={rad * sc}
                    fill="none"
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                    strokeDasharray="4 4"
                  />
                ))}

              {gridArrows.map((a, idx) => (
                <g key={idx}>
                  <line
                    x1={sx(a.x)}
                    y1={sy(a.y)}
                    x2={sx(a.x + a.vx)}
                    y2={sy(a.y + a.vy)}
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.5}
                    strokeOpacity={0.68}
                  />
                  <circle
                    cx={sx(a.x + a.vx)}
                    cy={sy(a.y + a.vy)}
                    r={2.1}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.78}
                  />
                </g>
              ))}

              {/* Divergence test box or Curl loop around probe */}
              {mode === 'divergence' && (
                <rect
                  x={sx(x0 - 0.25)}
                  y={sy(y0 + 0.25)}
                  width={0.5 * sc}
                  height={0.5 * sc}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.14}
                  stroke="var(--diagram-emerald)"
                  strokeWidth={1.6}
                />
              )}
              {mode === 'curl' && (
                <circle
                  cx={sx(x0)}
                  cy={sy(y0)}
                  r={0.28 * sc}
                  fill="var(--diagram-rose)"
                  fillOpacity={0.12}
                  stroke="var(--diagram-rose)"
                  strokeWidth={1.6}
                  strokeDasharray="4 3"
                />
              )}

              {/* Probe vector */}
              <line
                x1={sx(x0)}
                y1={sy(y0)}
                x2={sx(x0 + probeVec[0] * 0.65)}
                y2={sy(y0 + probeVec[1] * 0.65)}
                stroke="var(--diagram-emerald)"
                strokeWidth={2.7}
              />
              <circle
                cx={sx(x0 + probeVec[0] * 0.65)}
                cy={sy(y0 + probeVec[1] * 0.65)}
                r={4}
                fill="var(--diagram-emerald)"
              />

              {mode === 'gradient' && (
                <>
                  <line
                    x1={sx(x0)}
                    y1={sy(y0)}
                    x2={sx(x0 + uVec[0] * 0.55)}
                    y2={sy(y0 + uVec[1] * 0.55)}
                    stroke="var(--diagram-amber)"
                    strokeWidth={2.2}
                    strokeDasharray="4 3"
                  />
                  <circle
                    cx={sx(x0 + uVec[0] * 0.55)}
                    cy={sy(y0 + uVec[1] * 0.55)}
                    r={3.5}
                    fill="var(--diagram-amber)"
                  />
                </>
              )}

              <circle
                cx={sx(x0)}
                cy={sy(y0)}
                r={5.5}
                fill="var(--diagram-rose)"
                stroke="var(--diagram-surface)"
                strokeWidth={1.6}
              />
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Probe Vector ({mode === 'gradient' ? <KatexInline tex="\nabla\phi" /> : <KatexInline tex="\mathbf{F}" />})
              </span>
              {mode === 'gradient' && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-700 dark:border-amber-400" />
                  Unit Direction <KatexInline tex="\hat{\mathbf{u}}" />
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['gradient', 'Gradient'],
                ['divergence', 'Divergence'],
                ['curl', 'Curl'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === m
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
              <label htmlFor="del-x0" className="font-medium text-slate-700 dark:text-slate-200">
                Probe <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">{x0.toFixed(2)}</span>
            </div>
            <input
              id="del-x0"
              type="range"
              min={-1.6}
              max={1.6}
              step={0.05}
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="del-y0" className="font-medium text-slate-700 dark:text-slate-200">
                Probe <KatexInline tex="y_0" />
              </label>
              <span className="font-semibold tabular-nums">{y0.toFixed(2)}</span>
            </div>
            <input
              id="del-y0"
              type="range"
              min={-1.0}
              max={1.0}
              step={0.05}
              value={y0}
              onChange={(e) => setY0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {mode === 'gradient' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="del-dir" className="font-medium text-slate-700 dark:text-slate-200">
                  Direction <KatexInline tex="\theta" />
                </label>
                <span className="font-semibold tabular-nums">{dirDeg}&deg;</span>
              </div>
              <input
                id="del-dir"
                type="range"
                min={0}
                max={355}
                step={5}
                value={dirDeg}
                onChange={(e) => setDirDeg(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-amber-700 cursor-pointer dark:accent-amber-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="del-k" className="font-medium text-slate-700 dark:text-slate-200">
                  Field Scale <KatexInline tex="k" />
                </label>
                <span className="font-semibold tabular-nums">{strength.toFixed(2)}</span>
              </div>
              <input
                id="del-k"
                type="range"
                min={-1.5}
                max={1.5}
                step={0.1}
                value={strength}
                onChange={(e) => setStrength(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Magnitude <KatexInline tex="\|\mathbf{v}\|" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {Math.hypot(probeVec[0], probeVec[1]).toFixed(3)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Divergence <KatexInline tex="\nabla\cdot\mathbf{F}" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{divVal.toFixed(3)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Curl <KatexInline tex="(\nabla\times\mathbf{F})_z" /></span>
              <span className="font-semibold text-rose-700 dark:text-rose-400">{curlZ.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type LineFieldId = 'conservative' | 'nonconservative' | 'vortex';

function LineIntegralsPotentialsVisual() {
  const [fieldId, setFieldId] = useState<LineFieldId>('conservative');
  const [bend1, setBend1] = useState(0.55);
  const [bend2, setBend2] = useState(-0.65);

  const evalF = (x: number, y: number): [number, number] => {
    if (fieldId === 'conservative') return [2 * x * y + 1, x * x];
    if (fieldId === 'nonconservative') return [-y, x];
    const r2 = Math.max(0.02, x * x + y * y);
    return [-y / r2, x / r2];
  };

  const integratePath = (bend: number): { work: number; pathPts: Array<[number, number]> } => {
    const n = 160;
    let sum = 0;
    const pts: Array<[number, number]> = [];
    for (let i = 0; i <= n; i += 1) {
      const t = i / n;
      const x = -1.15 + 2.3 * t;
      const y = bend * Math.sin(Math.PI * t);
      pts.push([x, y]);
      if (i > 0) {
        const tm = (i - 0.5) / n;
        const xm = -1.15 + 2.3 * tm;
        const ym = bend * Math.sin(Math.PI * tm);
        const dx = 2.3 / n;
        const dy = (bend * Math.PI * Math.cos(Math.PI * tm)) / n;
        const [fx, fy] = evalF(xm, ym);
        sum += fx * dx + fy * dy;
      }
    }
    return { work: sum, pathPts: pts };
  };

  const res1 = useMemo(() => integratePath(bend1), [fieldId, bend1]);
  const res2 = useMemo(() => integratePath(bend2), [fieldId, bend2]);
  const loopCirculation = res2.work - res1.work;

  const w = 640;
  const h = 290;
  const cx = 320;
  const cy = 148;
  const sc = 98;
  const sx = (x: number) => cx + x * sc;
  const sy = (y: number) => cy - y * sc;

  const toSvgPath = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], idx) => `${idx === 0 ? 'M' : 'L'} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`)
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Line Integrals, Path Independence &amp; Punctured Domains
          </p>
          <span
            className={`text-[13px] font-semibold tabular-nums ${
              Math.abs(loopCirculation) < 1e-3
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-amber-700 dark:text-amber-400'
            }`}
          >
            {Math.abs(loopCirculation) < 1e-3 ? (
              <KatexInline tex="W(C_1) = W(C_2)" />
            ) : (
              <>
                Loop <KatexInline tex={`\\Delta W = ${loopCirculation.toFixed(3)}`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              fieldId === 'conservative'
                ? String.raw`\mathbf{F} = (2xy + 1,\, x^2) = \nabla(x^2 y + x), \qquad \nabla\times\mathbf{F} = \mathbf{0} \text{ on } \mathbb{R}^2`
                : fieldId === 'nonconservative'
                ? String.raw`\mathbf{F} = (-y,\, x), \qquad (\nabla\times\mathbf{F})_z = 2 \neq 0`
                : String.raw`\mathbf{F} = \dfrac{(-y,\, x)}{x^2 + y^2}, \qquad \nabla\times\mathbf{F} = \mathbf{0} \text{ for } r > 0,\;\; \oint \mathbf{F}\cdot d\mathbf{r} = \pm 2\pi \text{ if } (0,0) \text{ enclosed}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Two paths connecting points A and B inside a vector field"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={cx} y1={14} x2={cx} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {fieldId === 'vortex' && (
                <>
                  <circle cx={cx} cy={cy} r={8} fill="var(--diagram-rose)" fillOpacity={0.2} stroke="var(--diagram-rose)" strokeWidth={1.8} />
                  <text x={cx + 12} y={cy - 10} fill="var(--diagram-rose)" fontSize={11} fontWeight={600}>
                    singularity (0,0)
                  </text>
                </>
              )}

              <path d={toSvgPath(res1.pathPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
              <path d={toSvgPath(res2.pathPts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.5} strokeDasharray="6 4" />

              <circle cx={sx(-1.15)} cy={sy(0)} r={5.5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
              <circle cx={sx(1.15)} cy={sy(0)} r={5.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
              <text x={sx(-1.15) - 16} y={sy(0) + 18} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>A</text>
              <text x={sx(1.15) + 8} y={sy(0) + 18} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>B</text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Path <KatexInline tex="C_1" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-emerald-700 dark:border-emerald-400" />
                Path <KatexInline tex="C_2" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['conservative', 'Conservative (Simply Connected)'],
                ['nonconservative', String.raw`Non-Conservative ($\nabla\times\mathbf{F} \neq \mathbf{0}$)`],
                ['vortex', 'Punctured Vortex (Hole at Origin)'],
              ] as const
            ).map(([fid, label]) => (
              <button
                key={fid}
                type="button"
                onClick={() => setFieldId(fid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  fieldId === fid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="line-b1" className="font-medium text-slate-700 dark:text-slate-200">
                Arc <KatexInline tex="C_1" /> Bend
              </label>
              <span className="font-semibold tabular-nums">{bend1.toFixed(2)}</span>
            </div>
            <input
              id="line-b1"
              type="range"
              min={-1.25}
              max={1.25}
              step={0.05}
              value={bend1}
              onChange={(e) => setBend1(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="line-b2" className="font-medium text-slate-700 dark:text-slate-200">
                Arc <KatexInline tex="C_2" /> Bend
              </label>
              <span className="font-semibold tabular-nums">{bend2.toFixed(2)}</span>
            </div>
            <input
              id="line-b2"
              type="range"
              min={-1.25}
              max={1.25}
              step={0.05}
              value={bend2}
              onChange={(e) => setBend2(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Work <KatexInline tex="\int_{C_1} \mathbf{F}\cdot d\mathbf{r}" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{res1.work.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Work <KatexInline tex="\int_{C_2} \mathbf{F}\cdot d\mathbf{r}" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{res2.work.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Difference <KatexInline tex="W_2 - W_1" /></span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">{loopCirculation.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type IntegralTheoremId = 'greens' | 'gauss' | 'stokes';

function GreensGaussStokesVisual() {
  const [theorem, setTheorem] = useState<IntegralTheoremId>('greens');
  const [radius, setRadius] = useState(1.1);
  const [coeffK, setCoeffK] = useState(1.2);
  const [domeH, setDomeH] = useState(1.05);

  const greenCirc = Math.PI * radius * radius * (coeffK + 1);
  const gaussFlux = 4 * Math.PI * coeffK * Math.pow(radius, 3);
  const stokesVal = 2 * coeffK * Math.PI * radius * radius;

  const w = 640;
  const h = 290;
  const cx = 320;
  const cy = 152;
  const rPx = radius * 78;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {theorem === 'greens'
              ? "Green's Theorem (2D Circulation vs Curl)"
              : theorem === 'gauss'
              ? "Gauss's Divergence Theorem (3D Flux vs Volume Source)"
              : "Stokes' Theorem (Surface-Cap Invariance)"}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            LHS = RHS ={' '}
            {theorem === 'greens'
              ? greenCirc.toFixed(3)
              : theorem === 'gauss'
              ? gaussFlux.toFixed(3)
              : stokesVal.toFixed(3)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              theorem === 'greens'
                ? String.raw`\mathbf{F}=(-y,kx): \quad \oint_{\partial D} \mathbf{F}\cdot d\mathbf{r} = \iint_D (Q_x - P_y)\,dA = (k+1)\pi R^2`
                : theorem === 'gauss'
                ? String.raw`\mathbf{F}=k\mathbf{r}: \quad \oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV = 4\pi k R^3`
                : String.raw`\mathbf{F}=k(-y,x,z^2): \quad \oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = 2k\pi R^2`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Geometric diagram illustrating Green's, Gauss's Divergence, or Stokes' Theorem"
              className="h-auto w-full select-none"
            >
              {theorem === 'greens' && (
                <>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={rPx}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.14}
                    stroke="var(--diagram-emerald)"
                    strokeWidth={2.6}
                  />
                  {[-0.45, 0.45].flatMap((ox) =>
                    [-0.45, 0.45].map((oy) => (
                      <circle
                        key={`${ox}-${oy}`}
                        cx={cx + ox * rPx}
                        cy={cy + oy * rPx}
                        r={rPx * 0.24}
                        fill="none"
                        stroke="var(--diagram-blue)"
                        strokeWidth={1.5}
                        strokeDasharray="4 3"
                      />
                    ))
                  )}
                  <text x={cx} y={cy - rPx - 10} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={12} fontWeight={600}>
                    CCW Boundary ∂D (R = {radius.toFixed(2)})
                  </text>
                </>
              )}

              {theorem === 'gauss' && (
                <>
                  <circle
                    cx={cx}
                    cy={cy}
                    r={rPx}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.14}
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.2}
                  />
                  <ellipse
                    cx={cx}
                    cy={cy}
                    rx={rPx}
                    ry={rPx * 0.34}
                    fill="none"
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.3}
                    strokeDasharray="4 3"
                  />
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                    const rad = (deg * Math.PI) / 180;
                    const x1 = cx + Math.cos(rad) * rPx;
                    const y1 = cy - Math.sin(rad) * rPx;
                    const len = 18 + coeffK * 14;
                    const x2 = cx + Math.cos(rad) * (rPx + len);
                    const y2 = cy - Math.sin(rad) * (rPx + len);
                    return (
                      <g key={deg}>
                        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--diagram-emerald)" strokeWidth={2.2} />
                        <circle cx={x2} cy={y2} r={3.2} fill="var(--diagram-emerald)" />
                      </g>
                    );
                  })}
                </>
              )}

              {theorem === 'stokes' && (
                <>
                  {/* Base loop */}
                  <ellipse
                    cx={cx}
                    cy={cy + 44}
                    rx={rPx}
                    ry={rPx * 0.32}
                    fill="var(--diagram-emerald)"
                    fillOpacity={0.12}
                    stroke="var(--diagram-emerald)"
                    strokeWidth={2.5}
                  />
                  {/* Adjustable cap S */}
                  <path
                    d={`M ${cx - rPx} ${cy + 44} Q ${cx} ${cy + 44 - domeH * 115} ${cx + rPx} ${cy + 44}`}
                    fill="var(--diagram-blue)"
                    fillOpacity={0.16}
                    stroke="var(--diagram-blue)"
                    strokeWidth={2.4}
                  />
                  <line
                    x1={cx}
                    y1={cy + 44 - domeH * 57}
                    x2={cx}
                    y2={cy + 44 - domeH * 57 - 36}
                    stroke="var(--diagram-rose)"
                    strokeWidth={2.2}
                  />
                  <circle cx={cx} cy={cy + 44 - domeH * 57 - 36} r={3.5} fill="var(--diagram-rose)" />
                  <text x={cx + 8} y={cy + 44 - domeH * 57 - 26} fill="var(--diagram-rose)" fontSize={12} fontWeight={600}>
                    n
                  </text>
                  <text x={cx} y={cy + 44 + rPx * 0.32 + 20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={12} fontWeight={600}>
                    Shared Loop ∂S (Circulation Fixed)
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['greens', "Green's"],
                ['gauss', 'Gauss'],
                ['stokes', "Stokes'"],
              ] as const
            ).map(([t, label]) => (
              <button
                key={t}
                type="button"
                onClick={() => setTheorem(t)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  theorem === t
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
              <label htmlFor="thm-r" className="font-medium text-slate-700 dark:text-slate-200">
                Radius <KatexInline tex="R" />
              </label>
              <span className="font-semibold tabular-nums">{radius.toFixed(2)}</span>
            </div>
            <input
              id="thm-r"
              type="range"
              min={0.5}
              max={1.45}
              step={0.05}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="thm-k" className="font-medium text-slate-700 dark:text-slate-200">
                Field Coupling <KatexInline tex="k" />
              </label>
              <span className="font-semibold tabular-nums">{coeffK.toFixed(2)}</span>
            </div>
            <input
              id="thm-k"
              type="range"
              min={0.3}
              max={2.2}
              step={0.1}
              value={coeffK}
              onChange={(e) => setCoeffK(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          {theorem === 'stokes' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="thm-h" className="font-medium text-slate-700 dark:text-slate-200">
                  Dome Height <KatexInline tex="h" />
                </label>
                <span className="font-semibold tabular-nums">{domeH.toFixed(2)}</span>
              </div>
              <input
                id="thm-h"
                type="range"
                min={0.0}
                max={1.8}
                step={0.05}
                value={domeH}
                onChange={(e) => setDomeH(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Boundary Integral</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {(theorem === 'greens' ? greenCirc : theorem === 'gauss' ? gaussFlux : stokesVal).toFixed(4)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Interior Integral</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {(theorem === 'greens' ? greenCirc : theorem === 'gauss' ? gaussFlux : stokesVal).toFixed(4)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type CurvCoordMode = 'cylindrical' | 'spherical';

function CurvilinearDelOperatorsVisual() {
  const [coordMode, setCoordMode] = useState<CurvCoordMode>('spherical');
  const [rVal, setRVal] = useState(1.25);
  const [thetaDeg, setThetaDeg] = useState(52);
  const [phiDeg, setPhiDeg] = useState(38);

  const th = (thetaDeg * Math.PI) / 180;
  const ph = (phiDeg * Math.PI) / 180;

  const data = useMemo(() => {
    const proj = (v: readonly [number, number, number]): [number, number] => [
      310 + (v[0] - 0.52 * v[1]) * 66,
      152 - (v[2] - 0.34 * v[1]) * 66,
    ];
    if (coordMode === 'cylindrical') {
      const p: [number, number, number] = [rVal * Math.cos(ph), rVal * Math.sin(ph), 0.7];
      const er: [number, number, number] = [Math.cos(ph), Math.sin(ph), 0];
      const eth: [number, number, number] = [-Math.sin(ph), Math.cos(ph), 0];
      const ez: [number, number, number] = [0, 0, 1];
      return {
        h1: 1,
        h2: rVal,
        h3: 1,
        jac: rVal,
        p,
        e1: er,
        e2: eth,
        e3: ez,
        proj,
      };
    }
    const p: [number, number, number] = [
      rVal * Math.sin(th) * Math.cos(ph),
      rVal * Math.sin(th) * Math.sin(ph),
      rVal * Math.cos(th),
    ];
    const er: [number, number, number] = [
      Math.sin(th) * Math.cos(ph),
      Math.sin(th) * Math.sin(ph),
      Math.cos(th),
    ];
    const eth: [number, number, number] = [
      Math.cos(th) * Math.cos(ph),
      Math.cos(th) * Math.sin(ph),
      -Math.sin(th),
    ];
    const eph: [number, number, number] = [-Math.sin(ph), Math.cos(ph), 0];
    return {
      h1: 1,
      h2: rVal,
      h3: rVal * Math.sin(th),
      jac: rVal * rVal * Math.sin(th),
      p,
      e1: er,
      e2: eth,
      e3: eph,
      proj,
    };
  }, [coordMode, rVal, th, ph]);

  const w = 640;
  const h = 290;
  const oPt = data.proj([0, 0, 0]);
  const pPt = data.proj(data.p);
  const addScaled = (
    a: readonly [number, number, number],
    b: readonly [number, number, number],
    k: number
  ): [number, number, number] => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  const e1Pt = data.proj(addScaled(data.p, data.e1, 0.55));
  const e2Pt = data.proj(addScaled(data.p, data.e2, 0.55));
  const e3Pt = data.proj(addScaled(data.p, data.e3, 0.55));
  const xAx = data.proj([1.65, 0, 0]);
  const yAx = data.proj([0, 1.65, 0]);
  const zAx = data.proj([0, 0, 1.45]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Orthogonal Curvilinear Scale Factors &amp; Moving Basis
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            h1 h2 h3 = {data.jac.toFixed(3)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              coordMode === 'cylindrical'
                ? String.raw`(h_r, h_\theta, h_z) = (1,\, r,\, 1), \qquad \nabla^2\psi = \dfrac{1}{r}\partial_r(r\partial_r\psi) + \dfrac{1}{r^2}\partial_\theta^2\psi + \partial_z^2\psi`
                : String.raw`(h_r, h_\theta, h_\phi) = (1,\, r,\, r\sin\theta), \qquad dV = r^2\sin\theta\,dr\,d\theta\,d\phi`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Moving orthonormal curvilinear basis vectors at point r"
              className="h-auto w-full select-none"
            >
              {/* Cartesian axes */}
              <line x1={oPt[0]} y1={oPt[1]} x2={xAx[0]} y2={xAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={oPt[0]} y1={oPt[1]} x2={yAx[0]} y2={yAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={oPt[0]} y1={oPt[1]} x2={zAx[0]} y2={zAx[1]} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <text x={xAx[0] + 6} y={xAx[1]} fill="var(--diagram-muted)" fontSize={11}>x</text>
              <text x={yAx[0] - 12} y={yAx[1]} fill="var(--diagram-muted)" fontSize={11}>y</text>
              <text x={zAx[0] + 6} y={zAx[1]} fill="var(--diagram-muted)" fontSize={11}>z</text>

              {/* Position vector r */}
              <line x1={oPt[0]} y1={oPt[1]} x2={pPt[0]} y2={pPt[1]} stroke="var(--diagram-muted)" strokeWidth={1.6} strokeDasharray="4 3" />

              {/* Rotating triad */}
              <line x1={pPt[0]} y1={pPt[1]} x2={e1Pt[0]} y2={e1Pt[1]} stroke="var(--diagram-blue)" strokeWidth={2.6} />
              <line x1={pPt[0]} y1={pPt[1]} x2={e2Pt[0]} y2={e2Pt[1]} stroke="var(--diagram-emerald)" strokeWidth={2.6} />
              <line x1={pPt[0]} y1={pPt[1]} x2={e3Pt[0]} y2={e3Pt[1]} stroke="var(--diagram-rose)" strokeWidth={2.6} />

              <text x={e1Pt[0] + 6} y={e1Pt[1]} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>e_r</text>
              <text x={e2Pt[0] + 6} y={e2Pt[1]} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>
                {coordMode === 'cylindrical' ? 'e_θ' : 'e_θ'}
              </text>
              <text x={e3Pt[0] + 6} y={e3Pt[1]} fill="var(--diagram-rose)" fontSize={12} fontWeight={700}>
                {coordMode === 'cylindrical' ? 'e_z' : 'e_φ'}
              </text>

              <circle cx={pPt[0]} cy={pPt[1]} r={5.5} fill="var(--diagram-amber)" stroke="var(--diagram-surface)" strokeWidth={1.6} />
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['spherical', 'Spherical'],
                ['cylindrical', 'Cylindrical'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setCoordMode(m)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  coordMode === m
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
              <label htmlFor="curv-r" className="font-medium text-slate-700 dark:text-slate-200">
                Radius <KatexInline tex="r" />
              </label>
              <span className="font-semibold tabular-nums">{rVal.toFixed(2)}</span>
            </div>
            <input
              id="curv-r"
              type="range"
              min={0.5}
              max={1.6}
              step={0.05}
              value={rVal}
              onChange={(e) => setRVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {coordMode === 'spherical' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="curv-th" className="font-medium text-slate-700 dark:text-slate-200">
                  Colatitude <KatexInline tex="\theta" />
                </label>
                <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
              </div>
              <input
                id="curv-th"
                type="range"
                min={10}
                max={170}
                step={2}
                value={thetaDeg}
                onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="curv-ph" className="font-medium text-slate-700 dark:text-slate-200">
                Azimuth <KatexInline tex={coordMode === 'spherical' ? '\\phi' : '\\theta'} />
              </label>
              <span className="font-semibold tabular-nums">{phiDeg}&deg;</span>
            </div>
            <input
              id="curv-ph"
              type="range"
              min={0}
              max={350}
              step={5}
              value={phiDeg}
              onChange={(e) => setPhiDeg(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-rose-700 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Scale factors <KatexInline tex="(h_1, h_2, h_3)" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                (1.00, {data.h2.toFixed(2)}, {data.h3.toFixed(2)})
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Volume factor <KatexInline tex="h_1 h_2 h_3" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{data.jac.toFixed(3)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type FourierWavePreset = 'square' | 'sawtooth' | 'triangle';

function FourierPartialSumsVisual() {
  const [wave, setWave] = useState<FourierWavePreset>('square');
  const [numHarmonics, setNumHarmonics] = useState(5);
  const [periodScale, setPeriodScale] = useState(1.0);

  const L = Math.PI * periodScale;

  const { exactPts, approxPts, harmonics, rmsError } = useMemo(() => {
    const evalExact = (x: number): number => {
      const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
      if (wave === 'square') return u >= 0 ? 1 : -1;
      if (wave === 'sawtooth') return u / L;
      return 1 - (2 * Math.abs(u)) / L;
    };

    const coeffs: Array<{ n: number; amp: number; kind: 'cos' | 'sin' }> = [];
    for (let n = 1; n <= Math.max(numHarmonics, 8); n += 1) {
      if (wave === 'square') {
        coeffs.push({ n, amp: n % 2 === 1 ? 4 / (n * Math.PI) : 0, kind: 'sin' });
      } else if (wave === 'sawtooth') {
        coeffs.push({ n, amp: (2 * (n % 2 === 1 ? 1 : -1)) / (n * Math.PI), kind: 'sin' });
      } else {
        coeffs.push({ n, amp: n % 2 === 1 ? 8 / (Math.PI * Math.PI * n * n) : 0, kind: 'cos' });
      }
    }

    const evalApprox = (x: number): number => {
      let s = 0;
      for (let n = 1; n <= numHarmonics; n += 1) {
        const c = coeffs[n - 1];
        if (!c || c.amp === 0) continue;
        const arg = (n * Math.PI * x) / L;
        s += c.kind === 'sin' ? c.amp * Math.sin(arg) : c.amp * Math.cos(arg);
      }
      return s;
    };

    const samples = 240;
    const xMin = -1.25 * L;
    const xMax = 1.25 * L;
    const exPts: Array<[number, number]> = [];
    const apPts: Array<[number, number]> = [];
    let errSq = 0;
    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const fx = evalExact(x);
      const sx = evalApprox(x);
      exPts.push([x, fx]);
      apPts.push([x, sx]);
      errSq += (fx - sx) * (fx - sx);
    }
    return {
      exactPts: exPts,
      approxPts: apPts,
      harmonics: coeffs.slice(0, 8),
      rmsError: Math.sqrt(errSq / (samples + 1)),
    };
  }, [wave, numHarmonics, L]);

  const w = 640;
  const h = 290;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const xMin = -1.25 * L;
  const xMax = 1.25 * L;
  const yMin = -1.45;
  const yMax = 1.45;
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
  const sy = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * (h - padT - padB);

  const toPath = (pts: Array<[number, number]>, breakJumps = false) =>
    pts
      .map(([x, y], idx) => {
        if (idx === 0) return `M ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
        const prevY = pts[idx - 1][1];
        const cmd = breakJumps && Math.abs(y - prevY) > 0.9 ? 'M' : 'L';
        return `${cmd} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Trigonometric Fourier Partial Sums <KatexInline tex="S_N(x)" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            RMS Error = {rmsError.toFixed(4)}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              wave === 'square'
                ? String.raw`S_N(x) = \dfrac{4}{\pi}\sum_{k=0}^{\lfloor(N-1)/2\rfloor}\dfrac{\sin\!\bigl((2k+1)\pi x/L\bigr)}{2k+1}`
                : wave === 'sawtooth'
                ? String.raw`S_N(x) = \dfrac{2}{\pi}\sum_{n=1}^{N}\dfrac{(-1)^{n+1}}{n}\sin\!\left(\dfrac{n\pi x}{L}\right)`
                : String.raw`S_N(x) = \dfrac{8}{\pi^2}\sum_{k=0}^{\lfloor(N-1)/2\rfloor}\dfrac{\cos\!\bigl((2k+1)\pi x/L\bigr)}{(2k+1)^2}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Target periodic waveform and Fourier partial sum S_N(x)"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={sx(0)} y1={padT} x2={sx(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              {[-L, L].map((xv) => (
                <line
                  key={xv}
                  x1={sx(xv)}
                  y1={padT}
                  x2={sx(xv)}
                  y2={h - padB}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.1}
                  strokeDasharray="4 4"
                />
              ))}

              <path d={toPath(exactPts, wave !== 'triangle')} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.8} strokeDasharray="5 4" />
              <path d={toPath(approxPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />

              <text x={sx(-L)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>-L</text>
              <text x={sx(0)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={sx(L)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>+L</text>
              <text x={padL - 8} y={sy(1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>+1</text>
              <text x={padL - 8} y={sy(-1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>-1</text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-slate-500" />
                Target <KatexInline tex="f(x)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Partial Sum <KatexInline tex="S_N(x)" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-3 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['square', 'Square'],
                ['sawtooth', 'Sawtooth'],
                ['triangle', 'Triangle'],
              ] as const
            ).map(([wid, label]) => (
              <button
                key={wid}
                type="button"
                onClick={() => setWave(wid)}
                className={`rounded-md px-2 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  wave === wid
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
              <label htmlFor="fourier-n" className="font-medium text-slate-700 dark:text-slate-200">
                Harmonics <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">{numHarmonics}</span>
            </div>
            <input
              id="fourier-n"
              type="range"
              min={1}
              max={25}
              step={1}
              value={numHarmonics}
              onChange={(e) => setNumHarmonics(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="fourier-l" className="font-medium text-slate-700 dark:text-slate-200">
                Half-Period <KatexInline tex="L/\pi" />
              </label>
              <span className="font-semibold tabular-nums">{periodScale.toFixed(2)}</span>
            </div>
            <input
              id="fourier-l"
              type="range"
              min={0.6}
              max={1.5}
              step={0.05}
              value={periodScale}
              onChange={(e) => setPeriodScale(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <p className="font-semibold text-slate-700 dark:text-slate-200">First 8 Harmonic Amplitudes</p>
            <div className="grid grid-cols-4 gap-1.5 pt-1">
              {harmonics.map((hm) => (
                <div key={hm.n} className="rounded bg-white px-2 py-1 text-center dark:bg-slate-900">
                  <div className="text-[10.5px] text-slate-500 dark:text-slate-400">n={hm.n}</div>
                  <div className={`font-semibold ${hm.n <= numHarmonics ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400'}`}>
                    {Math.abs(hm.amp).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type SymmetryExtMode = 'half-sine' | 'half-cosine' | 'gibbs-zoom';

function FourierSymmetryGibbsVisual() {
  const [extMode, setExtMode] = useState<SymmetryExtMode>('half-sine');
  const [nTerms, setNTerms] = useState(9);

  const { exactPts, seriesPts, maxOvershootPct, decayExponentTex } = useMemo(() => {
    const L = Math.PI;
    const evalBaseRamp = (x: number): number => {
      if (extMode === 'gibbs-zoom') {
        return x >= 0 ? 1 : -1;
      }
      if (extMode === 'half-sine') {
        const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
        return u / L;
      }
      const u = ((((x + L) % (2 * L)) + 2 * L) % (2 * L)) - L;
      return Math.abs(u) / L;
    };

    const evalSeries = (x: number): number => {
      if (extMode === 'gibbs-zoom') {
        let s = 0;
        for (let k = 0; k < nTerms; k += 1) {
          const m = 2 * k + 1;
          s += (4 / (m * Math.PI)) * Math.sin(m * x);
        }
        return s;
      }
      if (extMode === 'half-sine') {
        let s = 0;
        for (let n = 1; n <= nTerms; n += 1) {
          s += ((2 * (n % 2 === 1 ? 1 : -1)) / (n * Math.PI)) * Math.sin(n * x);
        }
        return s;
      }
      let s = 0.5;
      for (let n = 1; n <= nTerms; n += 1) {
        if (n % 2 === 1) {
          s += (-4 / (Math.PI * Math.PI * n * n)) * Math.cos(n * x);
        }
      }
      return s;
    };

    const xMin = extMode === 'gibbs-zoom' ? -1.1 : -Math.PI;
    const xMax = extMode === 'gibbs-zoom' ? 1.1 : Math.PI;
    const samples = 240;
    const ex: Array<[number, number]> = [];
    const sr: Array<[number, number]> = [];
    let peak = 0;
    for (let i = 0; i <= samples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / samples;
      const fx = evalBaseRamp(x);
      const sx = evalSeries(x);
      ex.push([x, fx]);
      sr.push([x, sx]);
      if (extMode === 'gibbs-zoom' && x > 0) peak = Math.max(peak, sx);
      if (extMode === 'half-sine' && x > 0 && x < Math.PI) peak = Math.max(peak, sx);
    }
    const overshoot =
      extMode === 'gibbs-zoom'
        ? Math.max(0, ((peak - 1) / 2) * 100)
        : extMode === 'half-sine'
        ? Math.max(0, ((peak - 1) / 2) * 100)
        : 0;
    return {
      exactPts: ex,
      seriesPts: sr,
      maxOvershootPct: overshoot,
      decayExponentTex: extMode === 'half-cosine' ? String.raw`O\!\left(\dfrac{1}{n^2}\right)` : String.raw`O\!\left(\dfrac{1}{n}\right)`,
    };
  }, [extMode, nTerms]);

  const w = 640;
  const h = 290;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const xMin = extMode === 'gibbs-zoom' ? -1.1 : -Math.PI;
  const xMax = extMode === 'gibbs-zoom' ? 1.1 : Math.PI;
  const yMin = extMode === 'half-cosine' ? -0.15 : -1.35;
  const yMax = extMode === 'half-cosine' ? 1.25 : 1.35;
  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * (w - padL - padR);
  const sy = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * (h - padT - padB);

  const toPath = (pts: Array<[number, number]>, breakJumps = false) =>
    pts
      .map(([x, y], idx) => {
        if (idx === 0) return `M ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
        const prevY = pts[idx - 1][1];
        const cmd = breakJumps && Math.abs(y - prevY) > 0.7 ? 'M' : 'L';
        return `${cmd} ${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
      })
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Half-Range Extensions &amp; Gibbs Overshoot
          </p>
          <span className="text-[13px] font-semibold text-amber-700 tabular-nums dark:text-amber-400">
            {extMode === 'half-cosine' ? (
              <>
                Continuous (<KatexInline tex="0\%" /> overshoot) · <KatexInline tex={decayExponentTex} />
              </>
            ) : (
              <>
                Overshoot <KatexInline tex={`\\approx ${maxOvershootPct.toFixed(2)}\\%`} /> of jump ·{' '}
                <KatexInline tex={decayExponentTex} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              extMode === 'half-sine'
                ? String.raw`\text{Odd Extension of } f(x) = x/\pi \text{ on } [0,\pi] \implies \text{jump at } x = \pm\pi, \;\; b_n = O(1/n)`
                : extMode === 'half-cosine'
                ? String.raw`\text{Even Extension of } f(x) = x/\pi \text{ on } [0,\pi] \implies |x|/\pi \text{ (continuous corners)}, \;\; a_n = O(1/n^2)`
                : String.raw`\text{Gibbs Peak near Jump } x=0^+: \; S_N(\pi/2N) \to \dfrac{2}{\pi}\operatorname{Si}(\pi) \approx 1.179 \;\; (\approx 8.95\% \text{ of jump})`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Half-range Fourier sine/cosine extensions and Gibbs overshoot near discontinuities"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={sx(0)} y1={padT} x2={sx(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              {extMode !== 'gibbs-zoom' && (
                <rect
                  x={sx(0)}
                  y={padT}
                  width={sx(Math.PI) - sx(0)}
                  height={h - padT - padB}
                  fill="var(--diagram-emerald)"
                  fillOpacity={0.07}
                />
              )}

              <path d={toPath(exactPts, extMode !== 'half-cosine')} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.8} strokeDasharray="5 4" />
              <path d={toPath(seriesPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              {/* Dirichlet midpoint marker at x = 0 */}
              {extMode === 'gibbs-zoom' && (
                <>
                  <circle cx={sx(0)} cy={sy(0)} r={4.5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
                  <line x1={padL} y1={sy(1.17898)} x2={w - padR} y2={sy(1.17898)} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                  <text x={w - padR - 4} y={sy(1.17898) - 5} textAnchor="end" fill="var(--diagram-amber)" fontSize={11} fontWeight={600}>
                    Gibbs limit 1.179
                  </text>
                </>
              )}

              <text x={sx(0)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={padL - 8} y={sy(1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>+1</text>
              <text x={padL - 8} y={sy(0) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>0</text>
              {extMode !== 'half-cosine' && (
                <text x={padL - 8} y={sy(-1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>-1</text>
              )}
              {extMode !== 'gibbs-zoom' && (
                <>
                  <text x={sx(-Math.PI)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>-L</text>
                  <text x={sx(Math.PI)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>+L</text>
                  <text x={sx(Math.PI / 2)} y={padT + 14} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11} fontWeight={600}>
                    Physical Domain [0, L]
                  </text>
                  <text x={sx(-Math.PI / 2)} y={padT + 14} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    {extMode === 'half-sine' ? 'Odd Extension' : 'Even Extension'}
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['half-sine', 'Odd Half-Range (Sine)'],
                ['half-cosine', 'Even Half-Range (Cosine)'],
                ['gibbs-zoom', 'Gibbs Jump Zoom ($x = 0$)'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setExtMode(m)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  extMode === m
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="gibbs-n" className="font-medium text-slate-700 dark:text-slate-200">
                Harmonic Terms <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">{nTerms}</span>
            </div>
            <input
              id="gibbs-n"
              type="range"
              min={1}
              max={35}
              step={1}
              value={nTerms}
              onChange={(e) => setNTerms(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] text-slate-600 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-300">
            <div className="flex items-center justify-between">
              <span>Boundary at <KatexInline tex="0, L" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                <KatexInline tex={extMode === 'half-cosine' ? "f'(0)=f'(L)=0" : 'f(0)=f(L)=0'} />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Decay Rate</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {extMode === 'half-cosine' ? (
                  <>
                    <KatexInline tex="\dfrac{1}{n^2}" /> (fast)
                  </>
                ) : (
                  <>
                    <KatexInline tex="\dfrac{1}{n}" /> (slow)
                  </>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type ComplexSignalId = 'pulse' | 'exponential' | 'cosine';

function FourierComplexParsevalVisual() {
  const [sigId, setSigId] = useState<ComplexSignalId>('pulse');
  const [cutoffN, setCutoffN] = useState(5);
  const [shiftX0, setShiftX0] = useState(0);

  const { spectrum, totalEnergy, capturedEnergy, pctCaptured } = useMemo(() => {
    const computeCn = (n: number): { re: number; im: number } => {
      if (sigId === 'pulse') {
        const c0 = n === 0 ? 0.5 : Math.sin((n * Math.PI) / 2) / (n * Math.PI);
        const phase = -n * shiftX0;
        return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
      }
      if (sigId === 'exponential') {
        // f(x) = e^{-|x|} on [-pi, pi]
        const denom = 1 + n * n;
        const c0 = ((1 - Math.exp(-Math.PI) * (n % 2 === 0 ? 1 : -1)) / (Math.PI * denom));
        const phase = -n * shiftX0;
        return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
      }
      const c0 = Math.abs(n) === 2 ? 0.5 : Math.abs(n) === 1 ? 0.25 : 0;
      const phase = -n * shiftX0;
      return { re: c0 * Math.cos(phase), im: c0 * Math.sin(phase) };
    };

    const items: Array<{ n: number; mag: number; phase: number }> = [];
    let cap = 0;
    for (let n = -8; n <= 8; n += 1) {
      const { re, im } = computeCn(n);
      const mag = Math.hypot(re, im);
      const phase = Math.atan2(im, re);
      items.push({ n, mag, phase });
      if (Math.abs(n) <= cutoffN) cap += mag * mag;
    }

    let fullEnergy = 0;
    if (sigId === 'pulse') {
      fullEnergy = 0.5;
    } else if (sigId === 'exponential') {
      fullEnergy = (1 - Math.exp(-2 * Math.PI)) / (2 * Math.PI);
    } else {
      fullEnergy = 2 * (0.25 * 0.25 + 0.5 * 0.5);
    }
    const pct = fullEnergy > 0 ? Math.min(100, (cap / fullEnergy) * 100) : 100;
    return { spectrum: items, totalEnergy: fullEnergy, capturedEnergy: cap, pctCaptured: pct };
  }, [sigId, cutoffN, shiftX0]);

  const w = 640;
  const h = 285;
  const padL = 46;
  const padR = 24;
  const padT = 26;
  const padB = 40;
  const barStep = (w - padL - padR) / 17;
  const maxMag = Math.max(...spectrum.map((s) => s.mag), 0.55);
  const baseLine = h - padB;
  const plotH = baseLine - padT;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Two-Sided Complex Spectrum <KatexInline tex="|c_n|" /> &amp; Parseval Power
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Captured Power = {pctCaptured.toFixed(1)}%
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`f(x - x_0) = \sum_{n=-\infty}^{\infty} \bigl(c_n e^{-i n x_0}\bigr)e^{i n x}, \qquad \dfrac{1}{2\pi}\int_{-\pi}^{\pi} |f(x)|^2\,dx = \sum_{n=-\infty}^{\infty} |c_n|^2`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Two-sided Fourier magnitude spectrum for modes n = -8 to +8"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={baseLine} x2={w - padR} y2={baseLine} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={padL + 8.5 * barStep} y1={padT} x2={padL + 8.5 * barStep} y2={baseLine} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />

              {spectrum.map((item, idx) => {
                const bx = padL + idx * barStep + barStep * 0.2;
                const bw = barStep * 0.6;
                const bh = (item.mag / maxMag) * (plotH - 12);
                const active = Math.abs(item.n) <= cutoffN;
                return (
                  <g key={item.n}>
                    <rect
                      x={bx}
                      y={baseLine - bh}
                      width={bw}
                      height={Math.max(2, bh)}
                      rx={2}
                      fill={active ? 'var(--diagram-blue)' : 'var(--diagram-faint)'}
                      fillOpacity={active ? 0.85 : 0.45}
                    />
                    <text
                      x={bx + bw / 2}
                      y={baseLine + 14}
                      textAnchor="middle"
                      fill={active ? 'var(--diagram-blue)' : 'var(--diagram-muted)'}
                      fontSize={10.5}
                      fontWeight={active ? 700 : 400}
                    >
                      {item.n}
                    </text>
                  </g>
                );
              })}

              <text x={w / 2} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                Mode index n (Conjugate symmetry: |c₋ₙ| = |cₙ| for real signals)
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['pulse', 'Boxcar Pulse (50% Duty)'],
                ['exponential', 'Symmetric Exponential'],
                ['cosine', 'Dual-Mode Beat cos(x)/2 + cos(2x)'],
              ] as const
            ).map(([sid, label]) => (
              <button
                key={sid}
                type="button"
                onClick={() => setSigId(sid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  sigId === sid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
                {sid === 'exponential' && (
                  <>
                    {' '}
                    <KatexInline tex="e^{-|x|}" />
                  </>
                )}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="parseval-n" className="font-medium text-slate-700 dark:text-slate-200">
                Bandwidth Cutoff <KatexInline tex="|n| \le N" />
              </label>
              <span className="font-semibold tabular-nums">{cutoffN}</span>
            </div>
            <input
              id="parseval-n"
              type="range"
              min={0}
              max={8}
              step={1}
              value={cutoffN}
              onChange={(e) => setCutoffN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="parseval-shift" className="font-medium text-slate-700 dark:text-slate-200">
                Spatial Shift <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">{shiftX0.toFixed(2)} rad</span>
            </div>
            <input
              id="parseval-shift"
              type="range"
              min={-1.5}
              max={1.5}
              step={0.1}
              value={shiftX0}
              onChange={(e) => setShiftX0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Sum <KatexInline tex="\sum_{-N}^N |c_n|^2" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{capturedEnergy.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Exact Mean Power</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{totalEnergy.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type FTTransformPreset = 'gaussian' | 'fid-lorentzian' | 'boxcar-sinc';

function FourierTransformPairsVisual() {
  const [preset, setPreset] = useState<FTTransformPreset>('fid-lorentzian');
  const [decayA, setDecayA] = useState(0.8);
  const [omega0, setOmega0] = useState(2.8);

  const { timePts, freqPts, fwhm } = useMemo(() => {
    const tPts: Array<[number, number]> = [];
    const fPts: Array<[number, number]> = [];
    const n = 200;

    if (preset === 'gaussian') {
      for (let i = 0; i <= n; i += 1) {
        const t = -3.6 + (7.2 * i) / n;
        tPts.push([t, Math.exp(-decayA * t * t)]);
        const w = -6 + (12 * i) / n;
        const gHat = Math.sqrt(Math.PI / decayA) * Math.exp(-(w * w) / (4 * decayA));
        fPts.push([w, gHat]);
      }
      return {
        timePts: tPts,
        freqPts: fPts,
        fwhm: 4 * Math.sqrt(decayA * Math.LN2),
      };
    }

    if (preset === 'fid-lorentzian') {
      for (let i = 0; i <= n; i += 1) {
        const t = -0.4 + (4.4 * i) / n;
        const val = t >= 0 ? Math.exp(-decayA * t) * Math.cos(omega0 * t) : 0;
        tPts.push([t, val]);
        const w = -6 + (12 * i) / n;
        // Real absorption part of 1/(a + i(w - w0)) + 1/(a + i(w + w0))
        const absPlus = decayA / (decayA * decayA + Math.pow(w - omega0, 2));
        const absMinus = decayA / (decayA * decayA + Math.pow(w + omega0, 2));
        fPts.push([w, 0.5 * (absPlus + absMinus)]);
      }
      return {
        timePts: tPts,
        freqPts: fPts,
        fwhm: 2 * decayA,
      };
    }

    // boxcar-sinc: rect of half-width T = 1 / decayA
    const halfT = Math.min(2.6, 1.4 / decayA);
    for (let i = 0; i <= n; i += 1) {
      const t = -3.2 + (6.4 * i) / n;
      tPts.push([t, Math.abs(t) <= halfT ? 1 : 0]);
      const w = -6 + (12 * i) / n;
      const val = Math.abs(w) < 1e-4 ? 2 * halfT : (2 * Math.sin(w * halfT)) / w;
      fPts.push([w, val]);
    }
    return {
      timePts: tPts,
      freqPts: fPts,
      fwhm: (3.79 / halfT),
    };
  }, [preset, decayA, omega0]);

  const w = 640;
  const h = 290;
  const midX = 320;

  const mapBox = (pts: Array<[number, number]>, x0: number, x1: number, yMin: number, yMax: number) => {
    const txMin = pts[0][0];
    const txMax = pts[pts.length - 1][0];
    return pts
      .map(([xv, yv], i) => {
        const px = x0 + ((xv - txMin) / (txMax - txMin)) * (x1 - x0);
        const py = 30 + ((yMax - yv) / (yMax - yMin)) * (h - 68);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  };

  const maxFreqY = Math.max(...freqPts.map((p) => p[1]), 1.2);
  const minFreqY = Math.min(...freqPts.map((p) => p[1]), -0.15);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Time-Domain Signal vs. Continuous Fourier Spectrum
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Linewidth <KatexInline tex={`\\Delta\\omega \\approx ${fwhm.toFixed(2)}`} /> rad/s
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'fid-lorentzian'
                ? String.raw`\mathcal{F}\!\bigl\{u(t)e^{-a t}\cos(\omega_0 t)\bigr\} \;\xrightarrow{\;\mathrm{Re}\;}\; \text{Lorentzian NMR Peaks at } \pm\omega_0 \text{ (FWHM} = 2a\text{)}`
                : preset === 'gaussian'
                ? String.raw`e^{-a t^2} \;\xleftrightarrow{\;\mathcal{F}\;}\; \sqrt{\dfrac{\pi}{a}}\,e^{-\omega^2 / (4a)} \qquad (\text{narrow time} \iff \text{wide spectrum})`
                : String.raw`\Pi(t/2T) \;\xleftrightarrow{\;\mathcal{F}\;}\; 2T\,\operatorname{sinc}(\omega T) = \dfrac{2\sin(\omega T)}{\omega}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Dual panel showing time-domain signal f(t) and frequency-domain Fourier transform"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={155} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Time Domain f(t)
              </text>
              <text x={485} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Frequency Domain Re F(ω)
              </text>

              <line x1={22} y1={30 + ((1.15 - 0) / (1.15 - (-1.1))) * (h - 68)} x2={midX - 18} y2={30 + ((1.15 - 0) / (1.15 - (-1.1))) * (h - 68)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={midX + 18} y1={30 + ((maxFreqY * 1.1 - 0) / (maxFreqY * 1.1 - (minFreqY - 0.1))) * (h - 68)} x2={w - 20} y2={30 + ((maxFreqY * 1.1 - 0) / (maxFreqY * 1.1 - (minFreqY - 0.1))) * (h - 68)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line
                x1={22 + ((0 - timePts[0][0]) / (timePts[timePts.length - 1][0] - timePts[0][0])) * (midX - 40)}
                y1={28}
                x2={22 + ((0 - timePts[0][0]) / (timePts[timePts.length - 1][0] - timePts[0][0])) * (midX - 40)}
                y2={h - 28}
                stroke="var(--diagram-faint)"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <line x1={(midX + 18 + w - 20) / 2} y1={28} x2={(midX + 18 + w - 20) / 2} y2={h - 28} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
              <path d={mapBox(timePts, 22, midX - 18, -1.1, 1.15)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.3} />
              <path d={mapBox(freqPts, midX + 18, w - 20, minFreqY - 0.1, maxFreqY * 1.1)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.3} />

              <text x={155} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t</text>
              <text x={485} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>ω</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['fid-lorentzian', String.raw`Damped FID $\leftrightarrow$ Lorentzian (NMR)`],
                ['gaussian', String.raw`Gaussian $\leftrightarrow$ Gaussian`],
                ['boxcar-sinc', String.raw`Rect Pulse $\leftrightarrow$ Sinc Spectrum`],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ft-decay" className="font-medium text-slate-700 dark:text-slate-200">
                {preset === 'fid-lorentzian' ? 'Relaxation Rate a' : preset === 'gaussian' ? 'Compression a' : 'Inverse Width a'}
              </label>
              <span className="font-semibold tabular-nums">{decayA.toFixed(2)}</span>
            </div>
            <input
              id="ft-decay"
              type="range"
              min={0.3}
              max={2.0}
              step={0.05}
              value={decayA}
              onChange={(e) => setDecayA(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {preset === 'fid-lorentzian' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ft-w0" className="font-medium text-slate-700 dark:text-slate-200">
                  Resonance <KatexInline tex="\omega_0" />
                </label>
                <span className="font-semibold tabular-nums">{omega0.toFixed(2)} rad/s</span>
              </div>
              <input
                id="ft-w0"
                type="range"
                min={0.5}
                max={4.5}
                step={0.1}
                value={omega0}
                onChange={(e) => setOmega0(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type ConvUncMode = 'uncertainty' | 'convolution';

function FourierConvolutionUncertaintyVisual() {
  const [mode, setMode] = useState<ConvUncMode>('uncertainty');
  const [sigmaX, setSigmaX] = useState(0.85);
  const [convWidth, setConvWidth] = useState(0.9);

  const sigmaP = 0.5 / sigmaX;

  const { leftPts, rightPts } = useMemo(() => {
    const n = 180;
    const lPts: Array<[number, number]> = [];
    const rPts: Array<[number, number]> = [];

    if (mode === 'uncertainty') {
      for (let i = 0; i <= n; i += 1) {
        const x = -3.4 + (6.8 * i) / n;
        const probX = (1 / (Math.sqrt(2 * Math.PI) * sigmaX)) * Math.exp(-(x * x) / (2 * sigmaX * sigmaX));
        lPts.push([x, probX]);

        const p = -3.4 + (6.8 * i) / n;
        const probP = (1 / (Math.sqrt(2 * Math.PI) * sigmaP)) * Math.exp(-(p * p) / (2 * sigmaP * sigmaP));
        rPts.push([p, probP]);
      }
      return { leftPts: lPts, rightPts: rPts };
    }

    // Convolution: Rect[-1, 1] * Rect[-convWidth, convWidth] / (2*convWidth)
    const a = 1.0;
    const b = convWidth;
    for (let i = 0; i <= n; i += 1) {
      const t = -2.6 + (5.2 * i) / n;
      lPts.push([t, Math.abs(t) <= a ? 1 : 0]);
      // Normalized box kernel smoothed output
      const lo = Math.max(-a, t - b);
      const hi = Math.min(a, t + b);
      const conv = hi > lo ? (hi - lo) / (2 * b) : 0;
      rPts.push([t, conv]);
    }
    return { leftPts: lPts, rightPts: rPts };
  }, [mode, sigmaX, sigmaP, convWidth]);

  const w = 640;
  const h = 290;
  const midX = 320;
  const maxY = mode === 'uncertainty' ? Math.max(1.05, ...leftPts.map((p) => p[1]), ...rightPts.map((p) => p[1])) : 1.25;

  const mapPanel = (pts: Array<[number, number]>, x0: number, x1: number) => {
    const xMin = pts[0][0];
    const xMax = pts[pts.length - 1][0];
    return pts
      .map(([xv, yv], i) => {
        const px = x0 + ((xv - xMin) / (xMax - xMin)) * (x1 - x0);
        const py = 32 + ((maxY - yv) / maxY) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'uncertainty' ? (
              <>
                Fourier Duality &amp; Heisenberg Uncertainty (<KatexInline tex="\hbar = 1" />)
              </>
            ) : (
              'Slit-Function Convolution Broadening'
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'uncertainty' ? (
              <KatexInline
                tex={`\\Delta x \\cdot \\Delta p = ${(sigmaX * sigmaP).toFixed(2)} = \\dfrac{\\hbar}{2}`}
              />
            ) : (
              `Output Base Half-Width = ${(1 + convWidth).toFixed(2)}`
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'uncertainty'
                ? String.raw`\Delta x\,\Delta p \ge \dfrac{\hbar}{2}, \qquad \sigma_p = \dfrac{\hbar}{2\sigma_x} \;\; (\text{minimum uncertainty for Gaussians})`
                : String.raw`(f * g)(t) = \int_{-\infty}^{\infty} f(\tau)g(t-\tau)\,d\tau \;\xleftrightarrow{\;\mathcal{F}\;}\; \hat{f}(\omega)\,\hat{g}(\omega)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Position vs momentum probability distributions or convolution broadening"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line x1={22} y1={h - 38} x2={midX - 18} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={midX + 18} y1={h - 38} x2={w - 22} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={(22 + midX - 18) / 2} y1={28} x2={(22 + midX - 18) / 2} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
              <line x1={(midX + 18 + w - 22) / 2} y1={28} x2={(midX + 18 + w - 22) / 2} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />

              <text x={155} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                {mode === 'uncertainty' ? 'Position |ψ(x)|²' : 'Raw Spectrum f(t)'}
              </text>
              <text x={485} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                {mode === 'uncertainty' ? 'Momentum |φ(p)|²' : 'Convolved (f * g)(t)'}
              </text>

              <path d={mapPanel(leftPts, 22, midX - 18)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
              <path d={mapPanel(rightPts, midX + 18, w - 22)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />

              <text x={155} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                {mode === 'uncertainty' ? `x (Δx = ${sigmaX.toFixed(2)})` : 't (box width = 2.00)'}
              </text>
              <text x={485} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                {mode === 'uncertainty' ? `p (Δp = ${sigmaP.toFixed(2)})` : `t (slit half-width = ${convWidth.toFixed(2)})`}
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {(
              [
                ['uncertainty', 'Uncertainty'],
                ['convolution', 'Convolution'],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  mode === m
                    ? 'bg-white text-slate-900 shadow-sm dark:bg-slate-900 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {mode === 'uncertainty' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="unc-sx" className="font-medium text-slate-700 dark:text-slate-200">
                  Position Spread <KatexInline tex="\Delta x" />
                </label>
                <span className="font-semibold tabular-nums">{sigmaX.toFixed(2)}</span>
              </div>
              <input
                id="unc-sx"
                type="range"
                min={0.35}
                max={1.7}
                step={0.05}
                value={sigmaX}
                onChange={(e) => setSigmaX(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="conv-b" className="font-medium text-slate-700 dark:text-slate-200">
                  Slit Kernel Half-Width <KatexInline tex="b" />
                </label>
                <span className="font-semibold tabular-nums">{convWidth.toFixed(2)}</span>
              </div>
              <input
                id="conv-b"
                type="range"
                min={0.2}
                max={1.4}
                step={0.05}
                value={convWidth}
                onChange={(e) => setConvWidth(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
              />
            </div>
          )}

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>{mode === 'uncertainty' ? <>Position <KatexInline tex="\Delta x" /></> : 'Signal Half-Width'}</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                {mode === 'uncertainty' ? sigmaX.toFixed(3) : '1.000'}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>{mode === 'uncertainty' ? <>Momentum <KatexInline tex="\Delta p" /></> : 'Total Support Half-Width'}</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {mode === 'uncertainty' ? sigmaP.toFixed(3) : (1 + convWidth).toFixed(3)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type OdeSlopePreset = 'consecutive' | 'logistic' | 'integrating';

function OdeSlopeIntegratingVisual() {
  const [preset, setPreset] = useState<OdeSlopePreset>('consecutive');
  const [rateK1, setRateK1] = useState(1.1);
  const [rateK2, setRateK2] = useState(0.75);
  const [y0, setY0] = useState(0.2);

  const { fieldSegs, exactPts, eulerPts, peakTime, peakVal, endVal } = useMemo(() => {
    const tMax = 6.0;
    const slope = (t: number, y: number): number => {
      if (preset === 'consecutive') return rateK1 * Math.exp(-rateK1 * t) - rateK2 * y;
      if (preset === 'logistic') return rateK1 * y * (1 - y);
      return rateK1 - (2 / (t + 1)) * y;
    };

    const evalExact = (t: number): number => {
      if (preset === 'consecutive') {
        if (Math.abs(rateK2 - rateK1) < 1e-3) {
          return (y0 + rateK1 * t) * Math.exp(-rateK1 * t);
        }
        return (
          y0 * Math.exp(-rateK2 * t) +
          (rateK1 / (rateK2 - rateK1)) * (Math.exp(-rateK1 * t) - Math.exp(-rateK2 * t))
        );
      }
      if (preset === 'logistic') {
        if (y0 <= 1e-6) return 0;
        return y0 / (y0 + (1 - y0) * Math.exp(-rateK1 * t));
      }
      return (rateK1 / 3) * (t + 1) + (y0 - rateK1 / 3) / Math.pow(t + 1, 2);
    };

    const yLimit =
      preset === 'integrating'
        ? Math.max(2.5, Math.ceil(((rateK1 * 7) / 3 + 0.4) * 2) / 2)
        : 1.35;
    const segs: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    for (let it = 0; it <= 12; it += 1) {
      const t = 0.25 + (it * (tMax - 0.5)) / 12;
      for (let iy = 0; iy <= 8; iy += 1) {
        const y = 0.08 + (iy * (yLimit - 0.16)) / 8;
        const m = slope(t, y);
        const dt = 0.16;
        const dy = m * dt;
        const norm = Math.hypot(dt, dy * (tMax / yLimit) * 0.45);
        const scale = 0.17 / Math.max(0.15, norm);
        segs.push({
          x1: t - dt * scale,
          y1: y - dy * scale,
          x2: t + dt * scale,
          y2: y + dy * scale,
        });
      }
    }

    const ex: Array<[number, number]> = [];
    let pVal = y0;
    let pTime = 0;
    for (let i = 0; i <= 160; i += 1) {
      const t = (tMax * i) / 160;
      const val = evalExact(t);
      ex.push([t, val]);
      if (val > pVal) {
        pVal = val;
        pTime = t;
      }
    }

    const eu: Array<[number, number]> = [[0, y0]];
    const hStep = 0.5;
    let curY = y0;
    for (let step = 0; step < 12; step += 1) {
      const t = step * hStep;
      curY += hStep * slope(t, curY);
      eu.push([t + hStep, curY]);
    }

    return {
      fieldSegs: segs,
      exactPts: ex,
      eulerPts: eu,
      peakTime: pTime,
      peakVal: pVal,
      endVal: evalExact(tMax),
    };
  }, [preset, rateK1, rateK2, y0]);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const tMax = 6.0;
  const yMax =
    preset === 'integrating'
      ? Math.max(2.5, Math.ceil(((rateK1 * 7) / 3 + 0.4) * 2) / 2)
      : 1.35;
  const sx = (t: number) => padL + (t / tMax) * (w - padL - padR);
  const sy = (y: number) => padT + ((yMax - y) / (yMax + 0.05)) * (h - padT - padB);

  const toPath = (pts: Array<[number, number]>) =>
    pts
      .map(([t, y], i) => `${i === 0 ? 'M' : 'L'} ${sx(t).toFixed(1)} ${sy(y).toFixed(1)}`)
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Slope Field &amp; Integrating-Factor Trajectory
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {preset === 'consecutive'
              ? `Peak [B] = ${peakVal.toFixed(3)} at t = ${peakTime.toFixed(2)}`
              : `y(6.0) = ${endVal.toFixed(3)}`}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'consecutive'
                ? String.raw`\dfrac{dy}{dt} + k_2 y = k_1 e^{-k_1 t}, \qquad \mu(t) = e^{k_2 t} \implies y(t) = y_0 e^{-k_2 t} + \dfrac{k_1}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr)`
                : preset === 'logistic'
                ? String.raw`\dfrac{dy}{dt} = k y(1 - y) \implies y(t) = \dfrac{y_0}{y_0 + (1 - y_0)e^{-kt}}`
                : String.raw`\dfrac{dy}{dt} + \dfrac{2}{t+1}y = a, \qquad \mu(t) = (t+1)^2 \implies \dfrac{d}{dt}\bigl[(t+1)^2 y\bigr] = a(t+1)^2`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Direction slope field with exact solution curve and Euler polygonal approximation"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ode1-plot-clip">
                  <rect x={padL} y={padT} width={w - padL - padR} height={h - padT - padB} />
                </clipPath>
              </defs>
              <line x1={padL} y1={sy(0)} x2={w - padR} y2={sy(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={sx(0)} y1={padT} x2={sx(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />

              <g clipPath="url(#ode1-plot-clip)">
                {fieldSegs.map((seg, idx) => (
                  <line
                    key={idx}
                    x1={sx(seg.x1)}
                    y1={sy(seg.y1)}
                    x2={sx(seg.x2)}
                    y2={sy(seg.y2)}
                    stroke="var(--diagram-muted)"
                    strokeOpacity={0.45}
                    strokeWidth={1.2}
                    strokeLinecap="round"
                  />
                ))}

                <path d={toPath(eulerPts)} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.8} strokeDasharray="4 4" />
                <path d={toPath(exactPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
              </g>
              <circle cx={sx(0)} cy={sy(y0)} r={4.5} fill="var(--diagram-emerald)" stroke="var(--diagram-surface)" strokeWidth={1.5} />

              <text x={sx(0)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={sx(3)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t = 3</text>
              <text x={sx(6)} y={h - 12} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t = 6</text>
              <text x={padL - 8} y={sy(0) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>0</text>
              <text x={padL - 8} y={sy(1) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>1.0</text>
              {preset === 'integrating' && (
                <text x={padL - 8} y={padT + 10} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>
                  {yMax.toFixed(1)}
                </text>
              )}
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Exact <KatexInline tex="y(t)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600" />
                Euler Step (<KatexInline tex="h = 0.5" />)
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['consecutive', String.raw`Consecutive Kinetics $\mathrm{A} \to \mathrm{B} \to \mathrm{C}$`],
                ['logistic', 'Logistic Growth / Autocatalysis'],
                ['integrating', String.raw`Linear Factor $\mu(t) = (t + 1)^2$`],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode1-y0" className="font-medium text-slate-700 dark:text-slate-200">
                Initial Value <KatexInline tex="y(0)" />
              </label>
              <span className="font-semibold tabular-nums">{y0.toFixed(2)}</span>
            </div>
            <input
              id="ode1-y0"
              type="range"
              min={0}
              max={1.2}
              step={0.05}
              value={y0}
              onChange={(e) => setY0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode1-k1" className="font-medium text-slate-700 dark:text-slate-200">
                {preset === 'consecutive' ? (
                  <>Rate <KatexInline tex="k_1" /></>
                ) : preset === 'logistic' ? (
                  <>Growth <KatexInline tex="k" /></>
                ) : (
                  <>Forcing <KatexInline tex="a" /></>
                )}
              </label>
              <span className="font-semibold tabular-nums">{rateK1.toFixed(2)}</span>
            </div>
            <input
              id="ode1-k1"
              type="range"
              min={0.2}
              max={2.0}
              step={0.05}
              value={rateK1}
              onChange={(e) => setRateK1(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {preset === 'consecutive' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ode1-k2" className="font-medium text-slate-700 dark:text-slate-200">
                  Decay Rate <KatexInline tex="k_2" />
                </label>
                <span className="font-semibold tabular-nums">{rateK2.toFixed(2)}</span>
              </div>
              <input
                id="ode1-k2"
                type="range"
                min={0.2}
                max={2.0}
                step={0.05}
                value={rateK2}
                onChange={(e) => setRateK2(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-amber-600 cursor-pointer dark:accent-amber-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function OdeDampingPhaseVisual() {
  const [zeta, setZeta] = useState(0.25);
  const [omega0, setOmega0] = useState(1.6);

  const regime =
    zeta < 0.005
      ? 'Undamped'
      : zeta < 0.995
      ? 'Underdamped'
      : zeta <= 1.005
      ? 'Critically Damped'
      : 'Overdamped';

  const { timePts, envPos, envNeg, phasePts, rootsTex } = useMemo(() => {
    const evalState = (t: number): { y: number; yp: number } => {
      if (zeta < 0.995) {
        const sq = Math.sqrt(1 - zeta * zeta);
        const wd = omega0 * sq;
        const env = Math.exp(-zeta * omega0 * t);
        const y = env * (Math.cos(wd * t) + (zeta / sq) * Math.sin(wd * t));
        const yp = -(omega0 / sq) * env * Math.sin(wd * t);
        return { y, yp };
      }
      if (zeta <= 1.005) {
        const env = Math.exp(-omega0 * t);
        return { y: (1 + omega0 * t) * env, yp: -omega0 * omega0 * t * env };
      }
      const g = omega0 * Math.sqrt(zeta * zeta - 1);
      const r1 = -zeta * omega0 + g;
      const r2 = -zeta * omega0 - g;
      const y = (r1 * Math.exp(r2 * t) - r2 * Math.exp(r1 * t)) / (r1 - r2);
      const yp = (r1 * r2 * (Math.exp(r2 * t) - Math.exp(r1 * t))) / (r1 - r2);
      return { y, yp };
    };

    const tPts: Array<[number, number]> = [];
    const ePos: Array<[number, number]> = [];
    const eNeg: Array<[number, number]> = [];
    const pPts: Array<[number, number]> = [];
    const n = 220;
    const tMax = 10;
    for (let i = 0; i <= n; i += 1) {
      const t = (tMax * i) / n;
      const st = evalState(t);
      tPts.push([t, st.y]);
      pPts.push([st.y, st.yp / omega0]);
      if (zeta < 0.995) {
        const amp = Math.exp(-zeta * omega0 * t) / Math.sqrt(1 - zeta * zeta);
        ePos.push([t, amp]);
        eNeg.push([t, -amp]);
      }
    }

    let rTex = '';
    if (zeta < 0.995) {
      const re = -zeta * omega0;
      const im = omega0 * Math.sqrt(1 - zeta * zeta);
      rTex = `r = ${re.toFixed(2)} \\pm ${im.toFixed(2)}i`;
    } else if (zeta <= 1.005) {
      rTex = `r_1 = r_2 = ${(-omega0).toFixed(2)}`;
    } else {
      const g = omega0 * Math.sqrt(zeta * zeta - 1);
      rTex = `r_1 = ${(-zeta * omega0 + g).toFixed(2)}, \\; r_2 = ${(-zeta * omega0 - g).toFixed(2)}`;
    }

    return { timePts: tPts, envPos: ePos, envNeg: eNeg, phasePts: pPts, rootsTex: rTex };
  }, [zeta, omega0]);

  const w = 640;
  const h = 290;
  const midX = 335;

  const mapTime = (pts: Array<[number, number]>) =>
    pts
      .map(([t, y], i) => {
        const px = 34 + (t / 10) * (midX - 54);
        const py = 32 + ((1.25 - y) / 2.5) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mapPhase = (pts: Array<[number, number]>) =>
    pts
      .map(([y, v], i) => {
        const cx = (midX + 24 + w - 22) / 2;
        const cy = (32 + h - 38) / 2;
        const rad = 98;
        const px = cx + y * rad;
        const py = cy - v * rad;
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const cx = (midX + 24 + w - 22) / 2;
  const cy = (32 + h - 38) / 2;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Damped Harmonic Oscillator &amp; Phase Portrait
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Regime: {regime}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`y'' + 2\zeta\omega_0 y' + \omega_0^2 y = 0, \qquad ${rootsTex}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Time response y(t) and phase-plane trajectory (y, y'/omega0) of a damped linear oscillator"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ode2-time-clip">
                  <rect x={34} y={28} width={midX - 54} height={h - 62} />
                </clipPath>
              </defs>
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={175} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Time Response y(t)
              </text>
              <text x={cx} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Phase Plane (y, y&apos;/ω₀)
              </text>

              <line x1={34} y1={32 + (1.25 / 2.5) * (h - 70)} x2={midX - 20} y2={32 + (1.25 / 2.5) * (h - 70)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={34} y1={30} x2={34} y2={h - 36} stroke="var(--diagram-faint)" strokeWidth={1} />
              <text x={28} y={32 + (0.25 / 2.5) * (h - 70) + 3} textAnchor="end" fill="var(--diagram-muted)" fontSize={10}>+1</text>
              <text x={28} y={32 + (2.25 / 2.5) * (h - 70) + 3} textAnchor="end" fill="var(--diagram-muted)" fontSize={10}>-1</text>
              <g clipPath="url(#ode2-time-clip)">
                {envPos.length > 0 && (
                  <>
                    <path d={mapTime(envPos)} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                    <path d={mapTime(envNeg)} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                  </>
                )}
                <path d={mapTime(timePts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
              </g>

              <line x1={midX + 24} y1={cy} x2={w - 22} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={cx} y1={34} x2={cx} y2={h - 34} stroke="var(--diagram-faint)" strokeWidth={1} />
              <path d={mapPhase(phasePts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.3} />
              <circle cx={cx + 98} cy={cy} r={4} fill="var(--diagram-blue)" />
              <circle cx={cx} cy={cy} r={3.5} fill="var(--diagram-rose)" />

              <text x={175} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t ∈ [0, 10]</text>
              <text x={cx} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>y (starts at y = 1)</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                [0.0, String.raw`Undamped ($\zeta = 0$)`],
                [0.2, 'Underdamped'],
                [1.0, String.raw`Critical ($\zeta = 1$)`],
                [1.6, 'Overdamped'],
              ] as const
            ).map(([zVal, label]) => (
              <button
                key={label}
                type="button"
                onClick={() => setZeta(zVal)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  Math.abs(zeta - zVal) < 0.02
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode2-zeta" className="font-medium text-slate-700 dark:text-slate-200">
                Damping Ratio <KatexInline tex="\zeta" />
              </label>
              <span className="font-semibold tabular-nums">{zeta.toFixed(2)}</span>
            </div>
            <input
              id="ode2-zeta"
              type="range"
              min={0}
              max={2.0}
              step={0.05}
              value={zeta}
              onChange={(e) => setZeta(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode2-w0" className="font-medium text-slate-700 dark:text-slate-200">
                Natural Frequency <KatexInline tex="\omega_0" />
              </label>
              <span className="font-semibold tabular-nums">{omega0.toFixed(2)} rad/s</span>
            </div>
            <input
              id="ode2-w0"
              type="range"
              min={0.8}
              max={2.8}
              step={0.1}
              value={omega0}
              onChange={(e) => setOmega0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function OdeDrivenResonanceVisual() {
  const [freqRatio, setFreqRatio] = useState(0.95);
  const [zeta, setZeta] = useState(0.12);

  const w0 = 2.0;
  const wDrive = freqRatio * w0;

  const { gainPts, currentGain, timePts, maxAbsTime, qFactor, phaseDeg } = useMemo(() => {
    const gPts: Array<[number, number]> = [];
    const gainFn = (r: number, z: number): number => {
      const denom = Math.hypot(1 - r * r, 2 * z * r);
      return denom < 1e-4 ? 12 : Math.min(12, 1 / denom);
    };
    for (let i = 0; i <= 140; i += 1) {
      const r = (2.4 * i) / 140;
      gPts.push([r, gainFn(r, zeta)]);
    }

    // Integrate y'' + 2*zeta*w0*y' + w0^2*y = w0^2 * cos(wDrive*t), y(0)=y'(0)=0 via RK4
    const tMax = 14;
    const steps = 280;
    const dt = tMax / steps;
    let y = 0;
    let v = 0;
    const tPts: Array<[number, number]> = [[0, 0]];
    let mAbs = 1.0;

    const deriv = (t: number, ys: number, vs: number): [number, number] => [
      vs,
      w0 * w0 * Math.cos(wDrive * t) - 2 * zeta * w0 * vs - w0 * w0 * ys,
    ];

    for (let s = 0; s < steps; s += 1) {
      const t = s * dt;
      const [k1y, k1v] = deriv(t, y, v);
      const [k2y, k2v] = deriv(t + 0.5 * dt, y + 0.5 * dt * k1y, v + 0.5 * dt * k1v);
      const [k3y, k3v] = deriv(t + 0.5 * dt, y + 0.5 * dt * k2y, v + 0.5 * dt * k2v);
      const [k4y, k4v] = deriv(t + dt, y + dt * k3y, v + dt * k3v);
      y += (dt / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
      v += (dt / 6) * (k1v + 2 * k2v + 2 * k3v + k4v);
      tPts.push([t + dt, y]);
      mAbs = Math.max(mAbs, Math.abs(y));
    }

    const phi = Math.atan2(2 * zeta * freqRatio, 1 - freqRatio * freqRatio);
    return {
      gainPts: gPts,
      currentGain: gainFn(freqRatio, zeta),
      timePts: tPts,
      maxAbsTime: mAbs,
      qFactor: zeta > 0.005 ? 1 / (2 * zeta) : Infinity,
      phaseDeg: (phi * 180) / Math.PI,
    };
  }, [freqRatio, zeta, wDrive]);

  const w = 640;
  const h = 290;
  const midX = 300;
  const maxGainY = Math.max(3.5, Math.min(8, ...gainPts.map((p) => p[1])));

  const mapGain = (pts: Array<[number, number]>) =>
    pts
      .map(([r, g], i) => {
        const px = 34 + (r / 2.4) * (midX - 54);
        const py = 34 + ((maxGainY - Math.min(maxGainY, g)) / maxGainY) * (h - 72);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mapTime = (pts: Array<[number, number]>) =>
    pts
      .map(([t, y], i) => {
        const px = midX + 24 + (t / 14) * (w - midX - 44);
        const py = 34 + ((maxAbsTime - y) / (2 * maxAbsTime)) * (h - 72);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const curPx = 34 + (freqRatio / 2.4) * (midX - 54);
  const curPy = 34 + ((maxGainY - Math.min(maxGainY, currentGain)) / maxGainY) * (h - 72);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Driven Resonance Curve &amp; Transient/Steady Response
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {Number.isFinite(qFactor) ? (
              <>
                <KatexInline tex={`Q = ${qFactor.toFixed(1)}`} /> · Phase Lag{' '}
                <KatexInline tex={`${phaseDeg.toFixed(0)}^\\circ`} />
              </>
            ) : (
              <>
                Undamped Resonance (<KatexInline tex="Q = \infty" />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`y'' + 2\zeta\omega_0 y' + \omega_0^2 y = \omega_0^2\cos(\omega t), \qquad M(\omega/\omega_0) = \dfrac{1}{\sqrt{(1 - r^2)^2 + (2\zeta r)^2}}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Resonance magnification curve M(omega/omega0) and driven oscillator response y(t)"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={155} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Resonance Gain M(ω/ω₀)
              </text>
              <text x={(midX + w) / 2} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Driven Trajectory y(t)
              </text>

              {/* Left panel: resonance */}
              <line x1={34} y1={h - 38} x2={midX - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={34 + (1 / 2.4) * (midX - 54)} y1={32} x2={34 + (1 / 2.4) * (midX - 54)} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="4 4" />
              <path d={mapGain(gainPts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />
              <circle cx={curPx} cy={curPy} r={5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />

              {/* Right panel: y(t) */}
              <line x1={midX + 24} y1={34 + 0.5 * (h - 72)} x2={w - 20} y2={34 + 0.5 * (h - 72)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <path d={mapTime(timePts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.2} />

              <text x={34 + (1 / 2.4) * (midX - 54)} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>ω/ω₀ = 1</text>
              <text x={(midX + w) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t ∈ [0, 14]</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setFreqRatio(1.0);
                setZeta(0.0);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Pure Resonance
            </button>
            <button
              type="button"
              onClick={() => {
                setFreqRatio(0.86);
                setZeta(0.0);
              }}
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              Near-Resonance Beats
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode3-ratio" className="font-medium text-slate-700 dark:text-slate-200">
                Frequency Ratio <KatexInline tex="\omega/\omega_0" />
              </label>
              <span className="font-semibold tabular-nums">{freqRatio.toFixed(2)}</span>
            </div>
            <input
              id="ode3-ratio"
              type="range"
              min={0.2}
              max={2.2}
              step={0.02}
              value={freqRatio}
              onChange={(e) => setFreqRatio(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ode3-zeta" className="font-medium text-slate-700 dark:text-slate-200">
                Damping Ratio <KatexInline tex="\zeta" />
              </label>
              <span className="font-semibold tabular-nums">{zeta.toFixed(2)}</span>
            </div>
            <input
              id="ode3-zeta"
              type="range"
              min={0}
              max={0.6}
              step={0.02}
              value={zeta}
              onChange={(e) => setZeta(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Steady Gain <KatexInline tex="M" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                {zeta === 0 && Math.abs(freqRatio - 1) < 0.01 ? 'Unbounded' : currentGain.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Peak Plot Scale</span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">
                <KatexInline tex={`\\pm ${maxAbsTime.toFixed(2)}`} />
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type LaplaceForcingMode = 'impulse' | 'step' | 'delayed-kick';

function OdeLaplacePolesVisual() {
  const [forcing, setForcing] = useState<LaplaceForcingMode>('impulse');
  const [decayA, setDecayA] = useState(0.5);
  const [omega0, setOmega0] = useState(1.8);

  const { poles, timePts, yMin, yMax, stabilityText } = useMemo(() => {
    const disc = decayA * decayA - omega0 * omega0;
    const poleList: Array<{ re: number; im: number }> = [];
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      poleList.push({ re: -decayA + s, im: 0 }, { re: -decayA - s, im: 0 });
    } else {
      const s = Math.sqrt(-disc);
      poleList.push({ re: -decayA, im: s }, { re: -decayA, im: -s });
    }

    const evalImpulse = (t: number): number => {
      if (t < 0) return 0;
      if (Math.abs(disc) < 1e-4) {
        return t * Math.exp(-decayA * t);
      }
      if (disc < 0) {
        const wd = Math.sqrt(-disc);
        return (Math.exp(-decayA * t) * Math.sin(wd * t)) / wd;
      }
      const s = Math.sqrt(disc);
      return (Math.exp((-decayA + s) * t) - Math.exp((-decayA - s) * t)) / (2 * s);
    };

    const evalStep = (t: number): number => {
      if (t < 0) return 0;
      if (Math.abs(disc) < 1e-4) {
        return 1 - (1 + decayA * t) * Math.exp(-decayA * t);
      }
      if (disc < 0) {
        const wd = Math.sqrt(-disc);
        return 1 - Math.exp(-decayA * t) * (Math.cos(wd * t) + (decayA / wd) * Math.sin(wd * t));
      }
      const s = Math.sqrt(disc);
      const r1 = -decayA + s;
      const r2 = -decayA - s;
      return 1 + (r2 * Math.exp(r1 * t) - r1 * Math.exp(r2 * t)) / (r1 - r2);
    };

    const pts: Array<[number, number]> = [];
    let lo = -0.25;
    let hi = 0.7;
    const tMax = 8.0;
    for (let i = 0; i <= 200; i += 1) {
      const t = (tMax * i) / 200;
      let y = 0;
      if (forcing === 'impulse') {
        y = evalImpulse(t);
      } else if (forcing === 'step') {
        y = evalStep(t);
      } else {
        y = evalImpulse(t) + (t >= 2.5 ? 0.7 * evalImpulse(t - 2.5) : 0);
      }
      const clamped = Math.max(-3.5, Math.min(3.5, y));
      pts.push([t, clamped]);
      lo = Math.min(lo, clamped);
      hi = Math.max(hi, clamped);
    }

    const stab =
      decayA > 0.02
        ? 'Stable (LHP Poles)'
        : decayA < -0.02
        ? 'Unstable (RHP Poles)'
        : String.raw`Marginally Stable ($j\omega$ Axis)`;

    return { poles: poleList, timePts: pts, yMin: lo, yMax: hi, stabilityText: stab };
  }, [forcing, decayA, omega0]);

  const w = 640;
  const h = 290;
  const midX = 270;

  // s-plane bounds: re in [-2.6, 1.4], im in [-3.0, 3.0]
  const spX = (re: number) => 24 + ((re - (-2.6)) / 4.0) * (midX - 46);
  const spY = (im: number) => 34 + ((3.0 - im) / 6.0) * (h - 72);

  const mapTime = (pts: Array<[number, number]>) =>
    pts
      .map(([t, y], i) => {
        const px = midX + 24 + (t / 8.0) * (w - midX - 44);
        const py = 34 + ((yMax - y) / Math.max(0.5, yMax - yMin)) * (h - 72);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const zeroPy = 34 + ((yMax - 0) / Math.max(0.5, yMax - yMin)) * (h - 72);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Complex <KatexInline tex="s" />-Plane Poles vs. Time Response
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <LatexInlineText text={stabilityText} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              forcing === 'impulse'
                ? String.raw`Y(s) = \dfrac{1}{s^2 + 2as + \omega_0^2} \;\xleftrightarrow{\;\mathcal{L}^{-1}\;}\; h(t) \qquad (\text{poles } s = -a \pm \sqrt{a^2 - \omega_0^2})`
                : forcing === 'step'
                ? String.raw`Y(s) = \dfrac{\omega_0^2}{s\,(s^2 + 2as + \omega_0^2)} \;\xleftrightarrow{\;\mathcal{L}^{-1}\;}\; y_{\text{step}}(t)`
                : String.raw`Y(s) = \dfrac{1 + 0.7\,e^{-2.5s}}{s^2 + 2as + \omega_0^2} \;\xleftrightarrow{\;\mathcal{L}^{-1}\;}\; h(t) + 0.7\,u_{2.5}(t)h(t - 2.5)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Complex s-plane pole locations and corresponding Laplace inverse time response"
              className="h-auto w-full select-none"
            >
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={midX / 2} y={20} textAnchor="middle" fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>
                Complex s-Plane Poles
              </text>
              <text x={(midX + w) / 2} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Time Response y(t)
              </text>

              {/* LHP shaded */}
              <rect x={24} y={34} width={spX(0) - 24} height={h - 72} fill="var(--diagram-emerald)" fillOpacity={0.07} />
              <line x1={24} y1={spY(0)} x2={midX - 22} y2={spY(0)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={spX(0)} y1={34} x2={spX(0)} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1.3} strokeDasharray="4 4" />

              {poles.map((p, idx) => {
                const px = Math.max(28, Math.min(midX - 26, spX(p.re)));
                const py = Math.max(38, Math.min(h - 42, spY(p.im)));
                return (
                  <g key={idx}>
                    <line x1={px - 5} y1={py - 5} x2={px + 5} y2={py + 5} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                    <line x1={px - 5} y1={py + 5} x2={px + 5} y2={py - 5} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                  </g>
                );
              })}

              {/* Time plot */}
              <line x1={midX + 24} y1={zeroPy} x2={w - 20} y2={zeroPy} stroke="var(--diagram-faint)" strokeWidth={1} />
              {forcing === 'delayed-kick' && (
                <line
                  x1={midX + 24 + (2.5 / 8.0) * (w - midX - 44)}
                  y1={34}
                  x2={midX + 24 + (2.5 / 8.0) * (w - midX - 44)}
                  y2={h - 38}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.2}
                  strokeDasharray="4 4"
                />
              )}
              <path d={mapTime(timePts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />

              <text x={spX(0)} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>Re(s) = 0</text>
              <text x={(midX + w) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t ∈ [0, 8]</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['impulse', String.raw`Dirac Impulse $\delta(t)$`],
                ['step', 'Unit Step $u(t)$'],
                ['delayed-kick', 'Delayed Second Kick ($t = 2.5$)'],
              ] as const
            ).map(([fid, label]) => (
              <button
                key={fid}
                type="button"
                onClick={() => setForcing(fid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  forcing === fid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="lap-a" className="font-medium text-slate-700 dark:text-slate-200">
                Decay Parameter <KatexInline tex="a" />
              </label>
              <span className="font-semibold tabular-nums">{decayA.toFixed(2)}</span>
            </div>
            <input
              id="lap-a"
              type="range"
              min={-0.25}
              max={2.2}
              step={0.05}
              value={decayA}
              onChange={(e) => setDecayA(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="lap-w0" className="font-medium text-slate-700 dark:text-slate-200">
                Natural Frequency <KatexInline tex="\omega_0" />
              </label>
              <span className="font-semibold tabular-nums">{omega0.toFixed(2)}</span>
            </div>
            <input
              id="lap-w0"
              type="range"
              min={0.8}
              max={2.6}
              step={0.1}
              value={omega0}
              onChange={(e) => setOmega0(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

type SystemPresetId = 'kinetics' | 'spiral' | 'saddle' | 'center';

function OdeSystemsPhasePlaneVisual() {
  const [preset, setPreset] = useState<SystemPresetId>('kinetics');
  const [initX, setInitX] = useState(1.9);
  const [initY, setInitY] = useState(-0.7);

  const matrix = useMemo(() => {
    if (preset === 'kinetics') return { a11: -0.9, a12: 0.35, a21: 0.7, a22: -1.1 };
    if (preset === 'spiral') return { a11: -0.25, a12: 1.4, a21: -1.5, a22: -0.35 };
    if (preset === 'saddle') return { a11: 0.75, a12: 0.55, a21: 0.55, a22: -0.75 };
    return { a11: 0.0, a12: 1.4, a21: -1.4, a22: 0.0 };
  }, [preset]);

  const { arrows, trajectories, eigLines, trace, det, disc, classification, eigenTex } = useMemo(() => {
    const { a11, a12, a21, a22 } = matrix;
    const tr = a11 + a22;
    const dtVal = a11 * a22 - a12 * a21;
    const dc = tr * tr - 4 * dtVal;

    let cls = '';
    if (dtVal < -1e-4) cls = 'Saddle Point (Unstable)';
    else if (Math.abs(tr) < 1e-4 && dtVal > 1e-4) cls = 'Center (Neutrally Stable)';
    else if (dc < -1e-4) cls = tr < 0 ? 'Stable Spiral Sink' : 'Unstable Spiral Source';
    else cls = tr < 0 ? 'Stable Node' : 'Unstable Node';

    let eTex = '';
    const eLines: Array<[number, number, number, number]> = [];
    if (dc >= 0) {
      const sq = Math.sqrt(dc);
      const l1 = 0.5 * (tr + sq);
      const l2 = 0.5 * (tr - sq);
      eTex = `\\lambda_1 = ${l1.toFixed(2)}, \\; \\lambda_2 = ${l2.toFixed(2)}`;
      for (const lam of [l1, l2]) {
        const vx = Math.abs(a12) > 1e-3 ? a12 : lam - a22;
        const vy = Math.abs(a12) > 1e-3 ? lam - a11 : a21;
        const nrm = Math.hypot(vx, vy) || 1;
        eLines.push([(-2.4 * vx) / nrm, (-2.4 * vy) / nrm, (2.4 * vx) / nrm, (2.4 * vy) / nrm]);
      }
    } else {
      const re = 0.5 * tr;
      const im = 0.5 * Math.sqrt(-dc);
      eTex = `\\lambda = ${re.toFixed(2)} \\pm ${im.toFixed(2)}i`;
    }

    const arr: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    for (let ix = -4; ix <= 4; ix += 1) {
      for (let iy = -4; iy <= 4; iy += 1) {
        if (ix === 0 && iy === 0) continue;
        const x = ix * 0.55;
        const y = iy * 0.55;
        const dx = a11 * x + a12 * y;
        const dy = a21 * x + a22 * y;
        const mag = Math.hypot(dx, dy);
        if (mag > 1e-4) {
          const len = 0.22;
          arr.push({
            x1: x - (dx / mag) * (len * 0.4),
            y1: y - (dy / mag) * (len * 0.4),
            x2: x + (dx / mag) * (len * 0.6),
            y2: y + (dy / mag) * (len * 0.6),
          });
        }
      }
    }

    const integrate = (x0: number, y0: number): Array<[number, number]> => {
      const pts: Array<[number, number]> = [[x0, y0]];
      let x = x0;
      let y = y0;
      const step = 0.04;
      for (let i = 0; i < 160; i += 1) {
        const k1x = a11 * x + a12 * y;
        const k1y = a21 * x + a22 * y;
        const k2x = a11 * (x + 0.5 * step * k1x) + a12 * (y + 0.5 * step * k1y);
        const k2y = a21 * (x + 0.5 * step * k1x) + a22 * (y + 0.5 * step * k1y);
        const k3x = a11 * (x + 0.5 * step * k2x) + a12 * (y + 0.5 * step * k2y);
        const k3y = a21 * (x + 0.5 * step * k2x) + a22 * (y + 0.5 * step * k2y);
        const k4x = a11 * (x + step * k3x) + a12 * (y + step * k3y);
        const k4y = a21 * (x + step * k3x) + a22 * (y + step * k3y);
        x += (step / 6) * (k1x + 2 * k2x + 2 * k3x + k4x);
        y += (step / 6) * (k1y + 2 * k2y + 2 * k3y + k4y);
        if (Math.abs(x) > 2.8 || Math.abs(y) > 2.8) break;
        pts.push([x, y]);
      }
      return pts;
    };

    const seeds: Array<[number, number]> = [
      [-1.9, 1.5],
      [1.8, 1.7],
      [-1.7, -1.6],
      [0.4, 2.0],
      [initX, initY],
    ];

    return {
      arrows: arr,
      trajectories: seeds.map(([x, y]) => integrate(x, y)),
      eigLines: eLines,
      trace: tr,
      det: dtVal,
      disc: dc,
      classification: cls,
      eigenTex: eTex,
    };
  }, [matrix, initX, initY]);

  const w = 640;
  const h = 290;
  const cx = 320;
  const cy = 145;
  const scale = 50;
  const px = (x: number) => cx + x * scale;
  const py = (y: number) => cy - y * scale;

  const toPath = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${px(x).toFixed(1)} ${py(y).toFixed(1)}`)
      .join(' ');

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Linear System <KatexInline tex="\mathbf{x}' = A\mathbf{x}" /> Phase Portrait
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {classification}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`A = \begin{pmatrix} ${matrix.a11.toFixed(2)} & ${matrix.a12.toFixed(2)} \\ ${matrix.a21.toFixed(2)} & ${matrix.a22.toFixed(2)} \end{pmatrix}, \qquad ${eigenTex}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="2D linear ODE vector field, invariant eigendirections, and solution trajectories"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ode5-phase-clip">
                  <rect x={cx - 145} y={16} width={290} height={h - 32} />
                </clipPath>
              </defs>
              <line x1={cx - 140} y1={cy} x2={cx + 140} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={cx} y1={16} x2={cx} y2={h - 16} stroke="var(--diagram-faint)" strokeWidth={1.1} />

              <g clipPath="url(#ode5-phase-clip)">
                {eigLines.map(([x1, y1, x2, y2], idx) => (
                  <line
                    key={idx}
                    x1={px(x1)}
                    y1={py(y1)}
                    x2={px(x2)}
                    y2={py(y2)}
                    stroke="var(--diagram-amber)"
                    strokeWidth={1.3}
                    strokeDasharray="5 4"
                    strokeOpacity={0.75}
                  />
                ))}

                {arrows.map((a, idx) => (
                  <line
                    key={idx}
                    x1={px(a.x1)}
                    y1={py(a.y1)}
                    x2={px(a.x2)}
                    y2={py(a.y2)}
                    stroke="var(--diagram-muted)"
                    strokeOpacity={0.45}
                    strokeWidth={1.2}
                  />
                ))}

                {trajectories.slice(0, 4).map((trj, idx) => (
                  <path key={idx} d={toPath(trj)} fill="none" stroke="var(--diagram-emerald)" strokeOpacity={0.55} strokeWidth={1.7} />
                ))}

                <path d={toPath(trajectories[4])} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
              </g>
              <circle cx={px(initX)} cy={py(initY)} r={5} fill="var(--diagram-blue)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
              <circle cx={cx} cy={cy} r={3.5} fill="var(--diagram-rose)" />

              <text x={cx + 132} y={cy - 6} textAnchor="end" fill="var(--diagram-muted)" fontSize={11}>x₁</text>
              <text x={cx + 8} y={24} fill="var(--diagram-muted)" fontSize={11}>x₂</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                ['kinetics', 'Kinetics Node'],
                ['spiral', 'Spiral Sink'],
                ['saddle', 'Saddle Point'],
                ['center', 'Closed Center'],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="sys-x0" className="font-medium text-slate-700 dark:text-slate-200">
                Start <KatexInline tex="x_1(0)" />
              </label>
              <span className="font-semibold tabular-nums">{initX.toFixed(2)}</span>
            </div>
            <input
              id="sys-x0"
              type="range"
              min={-2.2}
              max={2.2}
              step={0.1}
              value={initX}
              onChange={(e) => setInitX(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="sys-y0" className="font-medium text-slate-700 dark:text-slate-200">
                Start <KatexInline tex="x_2(0)" />
              </label>
              <span className="font-semibold tabular-nums">{initY.toFixed(2)}</span>
            </div>
            <input
              id="sys-y0"
              type="range"
              min={-2.2}
              max={2.2}
              step={0.1}
              value={initY}
              onChange={(e) => setInitY(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Trace <KatexInline tex="\tau" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{trace.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Determinant <KatexInline tex="\Delta" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{det.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Discriminant <KatexInline tex="\tau^2 - 4\Delta" /></span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">{disc.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type RkPresetId = 'decay' | 'logistic' | 'oscillatory';

function OdeRungeKuttaVisual() {
  const [preset, setPreset] = useState<RkPresetId>('decay');
  const [stepSize, setStepSize] = useState(0.4);
  const [showEuler, setShowEuler] = useState(true);
  const [showRk2, setShowRk2] = useState(true);
  const [showRk4, setShowRk4] = useState(true);

  const {
    tMax,
    yMin,
    yMax,
    exactPts,
    eulerPts,
    rk2Pts,
    rk4Pts,
    errEuler,
    errRk2,
    errRk4,
    convEuler,
    convRk2,
    convRk4,
    eulerUnstable,
  } = useMemo(() => {
    const cfg =
      preset === 'decay'
        ? {
            tMax: 3.0,
            y0: 1.0,
            yMin: -0.6,
            yMax: 1.25,
            f: (_t: number, y: number) => -3.0 * y,
            exact: (t: number) => Math.exp(-3.0 * t),
          }
        : preset === 'logistic'
        ? {
            tMax: 4.0,
            y0: 0.1,
            yMin: -0.05,
            yMax: 1.15,
            f: (_t: number, y: number) => 1.8 * y * (1 - y),
            exact: (t: number) => 0.1 / (0.1 + 0.9 * Math.exp(-1.8 * t)),
          }
        : {
            tMax: 6.0,
            y0: 0.2,
            yMin: -0.55,
            yMax: 0.65,
            f: (t: number, y: number) => Math.cos(2.5 * t) - 0.4 * y,
            exact: (t: number) => {
              const a = 0.4;
              const om = 2.5;
              const denom = a * a + om * om;
              const A = a / denom;
              const B = om / denom;
              return (0.2 - A) * Math.exp(-a * t) + A * Math.cos(om * t) + B * Math.sin(om * t);
            },
          };

    const runMethod = (method: 'euler' | 'rk2' | 'rk4', h: number) => {
      const nSteps = Math.max(1, Math.round(cfg.tMax / h));
      const dt = cfg.tMax / nSteps;
      const pts: Array<[number, number]> = [[0, cfg.y0]];
      let y = cfg.y0;
      let maxErr = 0;
      for (let i = 0; i < nSteps; i += 1) {
        const t = i * dt;
        if (method === 'euler') {
          y += dt * cfg.f(t, y);
        } else if (method === 'rk2') {
          const k1 = cfg.f(t, y);
          const k2 = cfg.f(t + 0.5 * dt, y + 0.5 * dt * k1);
          y += dt * k2;
        } else {
          const k1 = cfg.f(t, y);
          const k2 = cfg.f(t + 0.5 * dt, y + 0.5 * dt * k1);
          const k3 = cfg.f(t + 0.5 * dt, y + 0.5 * dt * k2);
          const k4 = cfg.f(t + dt, y + dt * k3);
          y += (dt / 6) * (k1 + 2 * k2 + 2 * k3 + k4);
        }
        const tNext = t + dt;
        const clamped = Math.max(-50, Math.min(50, y));
        pts.push([tNext, clamped]);
        maxErr = Math.max(maxErr, Math.abs(y - cfg.exact(tNext)));
      }
      return { pts, maxErr };
    };

    const ex: Array<[number, number]> = [];
    for (let i = 0; i <= 180; i += 1) {
      const t = (cfg.tMax * i) / 180;
      ex.push([t, cfg.exact(t)]);
    }

    const eu = runMethod('euler', stepSize);
    const r2 = runMethod('rk2', stepSize);
    const r4 = runMethod('rk4', stepSize);

    const hSamples = [0.05, 0.1, 0.2, 0.3, 0.4, 0.6];
    const cE: Array<[number, number]> = [];
    const c2: Array<[number, number]> = [];
    const c4: Array<[number, number]> = [];
    for (const hs of hSamples) {
      const lx = Math.log10(hs);
      cE.push([lx, Math.log10(Math.max(1e-11, Math.min(10, runMethod('euler', hs).maxErr)))]);
      c2.push([lx, Math.log10(Math.max(1e-11, Math.min(10, runMethod('rk2', hs).maxErr)))]);
      c4.push([lx, Math.log10(Math.max(1e-11, Math.min(10, runMethod('rk4', hs).maxErr)))]);
    }

    return {
      tMax: cfg.tMax,
      yMin: cfg.yMin,
      yMax: cfg.yMax,
      exactPts: ex,
      eulerPts: eu.pts,
      rk2Pts: r2.pts,
      rk4Pts: r4.pts,
      errEuler: eu.maxErr,
      errRk2: r2.maxErr,
      errRk4: r4.maxErr,
      convEuler: cE,
      convRk2: c2,
      convRk4: c4,
      eulerUnstable: preset === 'decay' && stepSize > 2 / 3 + 1e-4,
    };
  }, [preset, stepSize]);

  const w = 640;
  const h = 290;
  const midX = 365;

  const mapTraj = (pts: Array<[number, number]>) =>
    pts
      .map(([t, y], i) => {
        const px = 38 + (t / tMax) * (midX - 58);
        const py = 32 + ((yMax - y) / (yMax - yMin)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const trajPt = (t: number, y: number): [number, number] => [
    38 + (t / tMax) * (midX - 58),
    32 + ((yMax - y) / (yMax - yMin)) * (h - 70),
  ];

  // Log-log plot bounds: log10(h) in [-1.35, -0.15], log10(err) in [-10.5, 1.0]
  const mapLog = (pts: Array<[number, number]>) =>
    pts
      .map(([lx, ly], i) => {
        const px = midX + 36 + ((lx - -1.35) / 1.2) * (w - midX - 56);
        const py = 32 + ((1.0 - ly) / 11.5) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const curLogX =
    midX + 36 + ((Math.log10(Math.max(0.05, Math.min(0.7, stepSize))) - -1.35) / 1.2) * (w - midX - 56);
  const zeroY = 32 + ((yMax - 0) / (yMax - yMin)) * (h - 70);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Euler vs. RK2 vs. Classical RK4 Convergence
          </p>
          <span
            className={`text-[13px] font-semibold tabular-nums ${
              eulerUnstable ? 'text-rose-700 dark:text-rose-400' : 'text-emerald-700 dark:text-emerald-400'
            }`}
          >
            {eulerUnstable ? 'Euler Unstable (h > 2/3)' : `Step Size h = ${stepSize.toFixed(2)}`}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'decay'
                ? String.raw`y' = -3y, \; y(0) = 1 \implies y(t) = e^{-3t} \qquad (\text{Euler stable iff } h \le 2/3)`
                : preset === 'logistic'
                ? String.raw`y' = 1.8\,y(1 - y), \; y(0) = 0.1 \qquad (\text{RK4: } y_{n+1} = y_n + \dfrac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4))`
                : String.raw`y' = \cos(2.5t) - 0.4y, \; y(0) = 0.2 \qquad (\text{Global errors: } O(h), \; O(h^2), \; O(h^4))`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Comparison of exact solution with Euler, RK2 midpoint, and RK4 trajectories and log-log global error scaling"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ode6-traj-clip">
                  <rect x={38} y={30} width={midX - 58} height={h - 66} />
                </clipPath>
                <clipPath id="ode6-err-clip">
                  <rect x={midX + 36} y={30} width={w - midX - 56} height={h - 66} />
                </clipPath>
              </defs>

              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={200} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Numerical Trajectories y(t)
              </text>
              <text x={(midX + w + 16) / 2} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Log-Log Global Error
              </text>

              {/* Left panel: trajectories */}
              <line x1={38} y1={zeroY} x2={midX - 20} y2={zeroY} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={38} y1={30} x2={38} y2={h - 36} stroke="var(--diagram-faint)" strokeWidth={1} />
              <text x={32} y={zeroY + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={10}>0</text>
              <text x={32} y={32 + ((yMax - 1) / (yMax - yMin)) * (h - 70) + 4} textAnchor="end" fill="var(--diagram-muted)" fontSize={10}>
                {preset === 'oscillatory' ? '' : '1.0'}
              </text>

              <g clipPath="url(#ode6-traj-clip)">
                <path d={mapTraj(exactPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                {showEuler && (
                  <>
                    <path d={mapTraj(eulerPts)} fill="none" stroke="var(--diagram-rose)" strokeWidth={1.8} strokeDasharray="4 4" />
                    {eulerPts.map(([t, y], i) => {
                      const [cxp, cyp] = trajPt(t, y);
                      return <circle key={`eu-${i}`} cx={cxp} cy={cyp} r={2.7} fill="var(--diagram-rose)" />;
                    })}
                  </>
                )}
                {showRk2 && (
                  <path d={mapTraj(rk2Pts)} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.9} strokeDasharray="6 3" />
                )}
                {showRk4 && (
                  <>
                    <path d={mapTraj(rk4Pts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.1} />
                    {rk4Pts.map(([t, y], i) => {
                      const [cxp, cyp] = trajPt(t, y);
                      return <circle key={`r4-${i}`} cx={cxp} cy={cyp} r={2.8} fill="var(--diagram-emerald)" />;
                    })}
                  </>
                )}
              </g>

              {/* Right panel: log-log convergence */}
              <line x1={midX + 36} y1={h - 38} x2={w - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={midX + 36} y1={32} x2={midX + 36} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              {[-2, -6, -10].map((exp) => {
                const py = 32 + ((1.0 - exp) / 11.5) * (h - 70);
                return (
                  <g key={exp}>
                    <line x1={midX + 36} y1={py} x2={w - 20} y2={py} stroke="var(--diagram-faint)" strokeOpacity={0.5} strokeDasharray="2 3" />
                    <text x={midX + 32} y={py + 3} textAnchor="end" fill="var(--diagram-muted)" fontSize={9.5}>
                      10<tspan dy="-4" fontSize={7.5}>{exp}</tspan>
                    </text>
                  </g>
                );
              })}

              <g clipPath="url(#ode6-err-clip)">
                <line x1={curLogX} y1={32} x2={curLogX} y2={h - 38} stroke="var(--diagram-muted)" strokeWidth={1.1} strokeDasharray="3 3" />
                <path d={mapLog(convEuler)} fill="none" stroke="var(--diagram-rose)" strokeWidth={2} />
                <path d={mapLog(convRk2)} fill="none" stroke="var(--diagram-amber)" strokeWidth={2} />
                <path d={mapLog(convRk4)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.2} />
              </g>

              <text x={200} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t ∈ [0, {tMax}]</text>
              <text x={(midX + w + 16) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>log₁₀(h) (slopes 1, 2, 4)</text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-blue-700 dark:bg-blue-400" />
                Exact
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-rose-600" />
                Euler (<KatexInline tex="O(h)" />)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-amber-600" />
                RK2 (<KatexInline tex="O(h^2)" />)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                RK4 (<KatexInline tex="O(h^4)" />)
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['decay', "Stiff Linear Decay (y' = −3y)"],
                ['logistic', 'Logistic Autocatalysis'],
                ['oscillatory', "Driven Cosine (y' = cos 2.5t − 0.4y)"],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="rk-h" className="font-medium text-slate-700 dark:text-slate-200">
                Step Size <KatexInline tex="h" />
              </label>
              <span className="font-semibold tabular-nums">{stepSize.toFixed(2)}</span>
            </div>
            <input
              id="rk-h"
              type="range"
              min={0.1}
              max={0.85}
              step={0.05}
              value={stepSize}
              onChange={(e) => setStepSize(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => setShowEuler((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 text-xs font-semibold cursor-pointer ${
                showEuler
                  ? 'border-rose-500 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/50 dark:text-rose-200'
                  : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              Euler
            </button>
            <button
              type="button"
              onClick={() => setShowRk2((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 text-xs font-semibold cursor-pointer ${
                showRk2
                  ? 'border-amber-500 bg-amber-50 text-amber-900 dark:border-amber-500 dark:bg-amber-950/50 dark:text-amber-200'
                  : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              RK2
            </button>
            <button
              type="button"
              onClick={() => setShowRk4((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 text-xs font-semibold cursor-pointer ${
                showRk4
                  ? 'border-emerald-600 bg-emerald-50 text-emerald-900 dark:border-emerald-500 dark:bg-emerald-950/50 dark:text-emerald-200'
                  : 'border-slate-200 bg-white text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400'
              }`}
            >
              RK4
            </button>
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Euler Max Error</span>
              <span className="font-semibold text-rose-700 dark:text-rose-400">{errEuler.toExponential(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>RK2 Max Error</span>
              <span className="font-semibold text-amber-700 dark:text-amber-400">{errRk2.toExponential(2)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>RK4 Max Error</span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{errRk4.toExponential(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type VarElPresetId = 'shortest' | 'brachistochrone' | 'catenoid';

function VarEulerLagrangeVisual() {
  const [preset, setPreset] = useState<VarElPresetId>('brachistochrone');
  const [eps, setEps] = useState(0.35);

  const {
    xMin,
    xMax,
    yMin,
    yMax,
    extPts,
    trialPts,
    jCurvePts,
    jExtremal,
    jTrial,
    jMinPlot,
    jMaxPlot,
    invertY,
  } = useMemo(() => {
    const integrateTrap = (xs: number[], fn: (i: number) => number) => {
      let sum = 0;
      for (let i = 0; i < xs.length - 1; i += 1) {
        sum += 0.5 * (fn(i) + fn(i + 1)) * (xs[i + 1] - xs[i]);
      }
      return sum;
    };

    // Solve cycloid (0,0) -> (1,1) downward: th1 = 2.412011144, R = 0.572917038
    const th1 = 2.4120111439135252;
    const R = 1 / (1 - Math.cos(th1));
    const evalCycloidY = (xTarget: number): number => {
      if (xTarget <= 0) return 0;
      if (xTarget >= 1) return 1;
      let lo = 0;
      let hi = th1;
      for (let iter = 0; iter < 32; iter += 1) {
        const m = 0.5 * (lo + hi);
        if (R * (m - Math.sin(m)) < xTarget) lo = m;
        else hi = m;
      }
      const th = 0.5 * (lo + hi);
      return R * (1 - Math.cos(th));
    };

    const n = 120;
    const xs: number[] = [];
    const xA = preset === 'catenoid' ? -1 : 0;
    const xB = 1;
    for (let i = 0; i <= n; i += 1) {
      xs.push(xA + ((xB - xA) * i) / n);
    }

    const evalExtremal = (x: number): number => {
      if (preset === 'shortest') return x;
      if (preset === 'brachistochrone') return evalCycloidY(x);
      return Math.cosh(x);
    };

    const evalPerturb = (x: number): number => {
      if (preset === 'catenoid') return Math.cos(0.5 * Math.PI * x);
      return Math.sin(Math.PI * x);
    };

    const evalFunctional = (eVal: number): { pts: Array<[number, number]>; J: number } => {
      const pts: Array<[number, number]> = xs.map((x) => {
        const raw = evalExtremal(x) + eVal * evalPerturb(x);
        const safeY =
          preset === 'brachistochrone'
            ? x <= 0
              ? 0
              : Math.max(0.002, raw)
            : preset === 'catenoid'
            ? Math.max(0.2, raw)
            : raw;
        return [x, safeY];
      });
      if (preset === 'brachistochrone') {
        const m = 160;
        let J = 0;
        for (let i = 0; i < m; i += 1) {
          const u0 = i / m;
          const u1 = (i + 1) / m;
          const x0 = u0 * u0 * u0;
          const x1 = u1 * u1 * u1;
          const y0 = x0 <= 0 ? 0 : Math.max(0, evalCycloidY(x0) + eVal * evalPerturb(x0));
          const y1 = Math.max(0, evalCycloidY(x1) + eVal * evalPerturb(x1));
          const ds = Math.hypot(x1 - x0, y1 - y0);
          const denom = 0.5 * (Math.sqrt(y0) + Math.sqrt(y1));
          if (denom > 1e-12) {
            J += ds / denom;
          }
        }
        return { pts, J };
      }
      const J = integrateTrap(xs, (i) => {
        const i0 = Math.max(0, i - 1);
        const i1 = Math.min(n, i + 1);
        const yp = (pts[i1][1] - pts[i0][1]) / (xs[i1] - xs[i0]);
        const yv = pts[i][1];
        if (preset === 'shortest') return Math.hypot(1, yp);
        return yv * Math.hypot(1, yp);
      });
      return { pts, J };
    };

    const ext = evalFunctional(0);
    const tri = evalFunctional(eps);
    const jSweep: Array<[number, number]> = [];
    let jLo = Infinity;
    let jHi = -Infinity;
    for (let k = -24; k <= 24; k += 1) {
      const ev = (0.5 * k) / 24;
      const val = evalFunctional(ev).J;
      jSweep.push([ev, val]);
      jLo = Math.min(jLo, val);
      jHi = Math.max(jHi, val);
    }

    return {
      xMin: xA,
      xMax: xB,
      yMin: preset === 'catenoid' ? 0.4 : -0.2,
      yMax: preset === 'catenoid' ? 2.15 : 1.35,
      extPts: ext.pts,
      trialPts: tri.pts,
      jCurvePts: jSweep,
      jExtremal: ext.J,
      jTrial: tri.J,
      jMinPlot: jLo - 0.08 * Math.max(0.05, jHi - jLo),
      jMaxPlot: jHi + 0.08 * Math.max(0.05, jHi - jLo),
      invertY: preset === 'brachistochrone',
    };
  }, [preset, eps]);

  const w = 640;
  const h = 290;
  const midX = 335;

  const mapCurve = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], i) => {
        const px = 38 + ((x - xMin) / (xMax - xMin)) * (midX - 58);
        const py = invertY
          ? 32 + ((y - yMin) / (yMax - yMin)) * (h - 70)
          : 32 + ((yMax - y) / (yMax - yMin)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mapJ = (pts: Array<[number, number]>) =>
    pts
      .map(([ev, val], i) => {
        const px = midX + 34 + ((ev - -0.5) / 1.0) * (w - midX - 54);
        const py = 32 + ((jMaxPlot - val) / Math.max(0.02, jMaxPlot - jMinPlot)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const curJx = midX + 34 + ((eps - -0.5) / 1.0) * (w - midX - 54);
  const curJy = 32 + ((jMaxPlot - jTrial) / Math.max(0.02, jMaxPlot - jMinPlot)) * (h - 70);
  const minJx = midX + 34 + (0.5) * (w - midX - 54);
  const minJy = 32 + ((jMaxPlot - jExtremal) / Math.max(0.02, jMaxPlot - jMinPlot)) * (h - 70);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Extremal Curve vs. First Variation <KatexInline tex="\delta J = 0" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`J(\\varepsilon) - J(0) = ${
                jTrial - jExtremal >= -5e-5
                  ? `+${Math.max(0, jTrial - jExtremal).toFixed(4)}`
                  : (jTrial - jExtremal).toFixed(4)
              }`}
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'shortest'
                ? String.raw`J[y] = \int_0^1 \sqrt{1 + (y')^2}\,dx, \qquad y_*(x) = x`
                : preset === 'brachistochrone'
                ? String.raw`T[y] = \int_0^1 \sqrt{\dfrac{1 + (y')^2}{y}}\,dx \quad (\text{cycloid minimizes descent time})`
                : String.raw`A[y] = \int_{-1}^{1} y\sqrt{1 + (y')^2}\,dx, \qquad y_*(x) = \cosh x`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Euler-Lagrange stationary extremal curve versus perturbed trial curve and resulting functional minimum J(epsilon)"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="var1-curve-clip">
                  <rect x={36} y={30} width={midX - 54} height={h - 66} />
                </clipPath>
              </defs>
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={185} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Extremal y*(x) vs. Trial y(x) + εη(x)
              </text>
              <text x={(midX + w + 12) / 2} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Functional J(ε)
              </text>

              <line x1={38} y1={h - 38} x2={midX - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={38} y1={32} x2={38} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#var1-curve-clip)">
                <path d={mapCurve(extPts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.6} />
                <path d={mapCurve(trialPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.1} strokeDasharray="5 4" />
              </g>

              <line x1={midX + 34} y1={h - 38} x2={w - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={minJx} y1={32} x2={minJx} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="4 4" />
              <path d={mapJ(jCurvePts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.3} />
              <circle cx={minJx} cy={minJy} r={4} fill="var(--diagram-emerald)" />
              <circle cx={curJx} cy={curJy} r={5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />

              <text x={185} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                x ∈ [{xMin}, {xMax}] {invertY ? '(y downward)' : ''}
              </text>
              <text x={(midX + w + 12) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                Perturbation ε ∈ [−0.5, 0.5]
              </text>
            </svg>

            <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-200/70 pt-2 text-[12px] text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 bg-emerald-700 dark:bg-emerald-400" />
                Extremal <KatexInline tex="y_*(x)" />
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="inline-block h-0.5 w-4 border-t-2 border-dashed border-blue-700 dark:border-blue-400" />
                Perturbed <KatexInline tex="y_* + \varepsilon\eta" />
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['brachistochrone', 'Brachistochrone Descent (Cycloid)'],
                ['shortest', 'Shortest Planar Path (Line)'],
                ['catenoid', 'Minimum Surface of Revolution (Catenoid)'],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="var1-eps" className="font-medium text-slate-700 dark:text-slate-200">
                Variation Amplitude <KatexInline tex="\varepsilon" />
              </label>
              <span className="font-semibold tabular-nums">{eps.toFixed(2)}</span>
            </div>
            <input
              id="var1-eps"
              type="range"
              min={-0.5}
              max={0.5}
              step={0.05}
              value={eps}
              onChange={(e) => setEps(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Extremal <KatexInline tex="J(0)" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{jExtremal.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Trial <KatexInline tex="J(\varepsilon)" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{jTrial.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type IsoPresetId = 'dido' | 'catenary';

function VarIsoperimetricVisual() {
  const [preset, setPreset] = useState<IsoPresetId>('dido');
  const [shapeGamma, setShapeGamma] = useState(0.5);

  const { optPts, trialPts, sweepPts, optMetric, trialMetric, fixedLength, minG, maxG } = useMemo(() => {
    const n = 120;
    const xs: number[] = [];
    for (let i = 0; i <= n; i += 1) {
      xs.push(-1 + (2 * i) / n);
    }

    const arcLength = (ys: number[]) => {
      let len = 0;
      for (let i = 0; i < xs.length - 1; i += 1) {
        len += Math.hypot(xs[i + 1] - xs[i], ys[i + 1] - ys[i]);
      }
      return len;
    };

    const evalDido = (gamma: number) => {
      const targetL = Math.PI;
      const shape = (x: number, amp: number) => amp * Math.pow(Math.max(0, 1 - x * x), gamma);
      let lo = 0.05;
      let hi = 2.6;
      for (let it = 0; it < 28; it += 1) {
        const m = 0.5 * (lo + hi);
        const ys = xs.map((x) => shape(x, m));
        if (arcLength(ys) < targetL) lo = m;
        else hi = m;
      }
      const amp = 0.5 * (lo + hi);
      const pts: Array<[number, number]> = xs.map((x) => [x, shape(x, amp)]);
      let area = 0;
      for (let i = 0; i < xs.length - 1; i += 1) {
        area += 0.5 * (pts[i][1] + pts[i + 1][1]) * (xs[i + 1] - xs[i]);
      }
      return { pts, metric: area, len: arcLength(pts.map((p) => p[1])) };
    };

    const evalCatenary = (gamma: number) => {
      const targetL = 2.6;
      const shape = (x: number, sag: number) => 1.0 - sag * (1 - Math.pow(Math.abs(x), gamma));
      let lo = 0.05;
      let hi = 2.0;
      for (let it = 0; it < 28; it += 1) {
        const m = 0.5 * (lo + hi);
        const ys = xs.map((x) => shape(x, m));
        if (arcLength(ys) < targetL) lo = m;
        else hi = m;
      }
      const sag = 0.5 * (lo + hi);
      const pts: Array<[number, number]> = xs.map((x) => [x, shape(x, sag)]);
      let potU = 0;
      for (let i = 0; i < xs.length - 1; i += 1) {
        const ds = Math.hypot(xs[i + 1] - xs[i], pts[i + 1][1] - pts[i][1]);
        potU += 0.5 * (pts[i][1] + pts[i + 1][1]) * ds;
      }
      return { pts, metric: potU, len: arcLength(pts.map((p) => p[1])) };
    };

    // Exact catenary for L = 2.6 on [-1, 1]: 2/a * sinh(a) = 2.6 => a = 1.24689
    const exactCatenaryPts = (): { pts: Array<[number, number]>; metric: number } => {
      let lo = 0.2;
      let hi = 3.0;
      for (let it = 0; it < 36; it += 1) {
        const a = 0.5 * (lo + hi);
        if ((2 / a) * Math.sinh(a) < 2.6) lo = a;
        else hi = a;
      }
      const a = 0.5 * (lo + hi);
      const cOffset = 1.0 - Math.cosh(a) / a;
      const pts: Array<[number, number]> = xs.map((x) => [x, Math.cosh(a * x) / a + cOffset]);
      let potU = 0;
      for (let i = 0; i < xs.length - 1; i += 1) {
        const ds = Math.hypot(xs[i + 1] - xs[i], pts[i + 1][1] - pts[i][1]);
        potU += 0.5 * (pts[i][1] + pts[i + 1][1]) * ds;
      }
      return { pts, metric: potU };
    };

    const gMin = 0.25;
    const gMax = 2.5;
    const sPts: Array<[number, number]> = [];
    for (let k = 0; k <= 24; k += 1) {
      const g = gMin + ((gMax - gMin) * k) / 24;
      sPts.push([g, preset === 'dido' ? evalDido(g).metric : evalCatenary(g).metric]);
    }

    if (preset === 'dido') {
      const opt = evalDido(0.5);
      const tri = evalDido(shapeGamma);
      return {
        optPts: opt.pts,
        trialPts: tri.pts,
        sweepPts: sPts,
        optMetric: opt.metric,
        trialMetric: tri.metric,
        fixedLength: tri.len,
        minG: gMin,
        maxG: gMax,
      };
    }

    const opt = exactCatenaryPts();
    const tri = evalCatenary(shapeGamma);
    return {
      optPts: opt.pts,
      trialPts: tri.pts,
      sweepPts: sPts,
      optMetric: opt.metric,
      trialMetric: tri.metric,
      fixedLength: tri.len,
      minG: gMin,
      maxG: gMax,
    };
  }, [preset, shapeGamma]);

  const w = 640;
  const h = 290;
  const midX = 335;

  const yLo = preset === 'dido' ? -0.1 : -0.15;
  const yHi = preset === 'dido' ? 1.45 : 1.2;

  const mapShape = (pts: Array<[number, number]>) =>
    pts
      .map(([x, y], i) => {
        const px = 38 + ((x - -1) / 2) * (midX - 58);
        const py = 32 + ((yHi - y) / (yHi - yLo)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mVals = sweepPts.map((p) => p[1]);
  const mLo = Math.min(...mVals, optMetric) - 0.05;
  const mHi = Math.max(...mVals, optMetric) + 0.05;

  const mapSweep = (pts: Array<[number, number]>) =>
    pts
      .map(([g, m], i) => {
        const px = midX + 34 + ((g - minG) / (maxG - minG)) * (w - midX - 54);
        const py = 32 + ((mHi - m) / Math.max(0.05, mHi - mLo)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const curPx = midX + 34 + ((shapeGamma - minG) / (maxG - minG)) * (w - midX - 54);
  const curPy = 32 + ((mHi - trialMetric) / Math.max(0.05, mHi - mLo)) * (h - 70);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Isoperimetric Constraint (<KatexInline tex={`L = ${fixedLength.toFixed(3)}`} /> Fixed)
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {preset === 'dido' ? (
              <>
                Area <KatexInline tex={`A = ${trialMetric.toFixed(4)}`} /> (max{' '}
                <KatexInline tex={optMetric.toFixed(4)} />)
              </>
            ) : (
              <>
                Potential <KatexInline tex={`U = ${trialMetric.toFixed(4)}`} /> (min{' '}
                <KatexInline tex={optMetric.toFixed(4)} />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'dido'
                ? String.raw`\max \int_{-1}^1 y\,dx \quad \text{subject to } \int_{-1}^1 \sqrt{1+y'^2}\,dx = \pi \implies \text{semicircle } y_* = \sqrt{1 - x^2}`
                : String.raw`\min \int_{-1}^1 y\sqrt{1+y'^2}\,dx \quad \text{subject to } L = 2.60 \implies \text{catenary } y_*(x) = a^{-1}\cosh(ax) + c`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Fixed arc-length curve compared to optimal isoperimetric solution and objective curve"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="var2-left-clip">
                  <rect x={36} y={26} width={midX - 54} height={h - 60} />
                </clipPath>
                <clipPath id="var2-right-clip">
                  <rect x={midX + 30} y={26} width={w - midX - 46} height={h - 60} />
                </clipPath>
              </defs>
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={185} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Optimal vs. Trial Curve (Same L)
              </text>
              <text x={(midX + w + 12) / 2} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                {preset === 'dido' ? 'Enclosed Area A(γ)' : 'Potential U(γ)'}
              </text>

              <line x1={38} y1={32 + (yHi / (yHi - yLo)) * (h - 70)} x2={midX - 20} y2={32 + (yHi / (yHi - yLo)) * (h - 70)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#var2-left-clip)">
                <path d={mapShape(optPts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.6} />
                <path d={mapShape(trialPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.2} strokeDasharray="5 4" />
              </g>

              <line x1={midX + 34} y1={h - 38} x2={w - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#var2-right-clip)">
                <path d={mapSweep(sweepPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.2} />
                <circle cx={curPx} cy={curPy} r={5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
              </g>

              <text x={185} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>x ∈ [−1, 1]</text>
              <text x={(midX + w + 12) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>Shape Exponent γ</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setPreset('dido');
                setShapeGamma(0.5);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'dido'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Dido&apos;s Isoperimetric Area (<KatexInline tex="L = \pi" />)
            </button>
            <button
              type="button"
              onClick={() => {
                setPreset('catenary');
                setShapeGamma(2.0);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'catenary'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Heavy Hanging Catenary (<KatexInline tex="L = 2.6" />)
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="iso-gamma" className="font-medium text-slate-700 dark:text-slate-200">
                Shape Exponent <KatexInline tex="\gamma" />
              </label>
              <span className="font-semibold tabular-nums">{shapeGamma.toFixed(2)}</span>
            </div>
            <input
              id="iso-gamma"
              type="range"
              min={0.25}
              max={2.5}
              step={0.05}
              value={shapeGamma}
              onChange={(e) => setShapeGamma(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

type HamPresetId = 'harmonic' | 'gravity';

function VarHamiltonLagrangeVisual() {
  const [preset, setPreset] = useState<HamPresetId>('harmonic');
  const [eps, setEps] = useState(0.5);

  const { tMax, yMin, yMax, truePts, trialPts, actionCurve, sTrue, sTrial, sMin, sMax } = useMemo(() => {
    const T = preset === 'harmonic' ? 0.5 * Math.PI : 2.0;
    const n = 120;
    const ts: number[] = [];
    for (let i = 0; i <= n; i += 1) ts.push((T * i) / n);

    const qTrue = (t: number) => (preset === 'harmonic' ? Math.sin(t) : t * (2 - t));
    const evalS = (eVal: number) => {
      const pts: Array<[number, number]> = ts.map((t) => [t, qTrue(t) + eVal * Math.sin((Math.PI * t) / T)]);
      let act = 0;
      for (let i = 0; i < ts.length - 1; i += 1) {
        const dt = ts[i + 1] - ts[i];
        const q = 0.5 * (pts[i][1] + pts[i + 1][1]);
        const qd = (pts[i + 1][1] - pts[i][1]) / dt;
        const L = preset === 'harmonic' ? 0.5 * qd * qd - 0.5 * q * q : 0.5 * qd * qd - 2.0 * q;
        act += L * dt;
      }
      return { pts, act };
    };

    const tr = evalS(0);
    const tri = evalS(eps);
    const sweep: Array<[number, number]> = [];
    let lo = Infinity;
    let hi = -Infinity;
    for (let k = -24; k <= 24; k += 1) {
      const ev = (0.8 * k) / 24;
      const sVal = evalS(ev).act;
      sweep.push([ev, sVal]);
      lo = Math.min(lo, sVal);
      hi = Math.max(hi, sVal);
    }

    return {
      tMax: T,
      yMin: preset === 'harmonic' ? -0.45 : -0.4,
      yMax: preset === 'harmonic' ? 1.65 : 1.9,
      truePts: tr.pts,
      trialPts: tri.pts,
      actionCurve: sweep,
      sTrue: tr.act,
      sTrial: tri.act,
      sMin: lo - 0.08 * Math.max(0.1, hi - lo),
      sMax: hi + 0.08 * Math.max(0.1, hi - lo),
    };
  }, [preset, eps]);

  const w = 640;
  const h = 290;
  const midX = 335;

  const mapQ = (pts: Array<[number, number]>) =>
    pts
      .map(([t, q], i) => {
        const px = 38 + (t / tMax) * (midX - 58);
        const py = 32 + ((yMax - q) / (yMax - yMin)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mapS = (pts: Array<[number, number]>) =>
    pts
      .map(([ev, s], i) => {
        const px = midX + 34 + ((ev - -0.8) / 1.6) * (w - midX - 54);
        const py = 32 + ((sMax - s) / Math.max(0.05, sMax - sMin)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const curSx = midX + 34 + ((eps - -0.8) / 1.6) * (w - midX - 54);
  const curSy = 32 + ((sMax - sTrial) / Math.max(0.05, sMax - sMin)) * (h - 70);
  const minSx = midX + 34 + 0.5 * (w - midX - 54);
  const minSy = 32 + ((sMax - sTrue) / Math.max(0.05, sMax - sMin)) * (h - 70);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Hamilton&apos;s Stationary Action <KatexInline tex="\delta S = 0" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`S(\\varepsilon) = ${sTrial.toFixed(3)} \\quad (S_* = ${sTrue.toFixed(3)})`}
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'harmonic'
                ? String.raw`S[q] = \int_0^{\pi/2} \left(\dfrac{1}{2}\dot{q}^2 - \dfrac{1}{2}q^2\right)dt, \qquad q_*(t) = \sin t`
                : String.raw`S[q] = \int_0^2 \left(\dfrac{1}{2}\dot{q}^2 - g\,q\right)dt, \qquad q_*(t) = t(2 - t) \quad (g = 2)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Physical Lagrangian path versus virtual varied path and action integral S(epsilon)"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="var3-left-clip">
                  <rect x={36} y={26} width={midX - 54} height={h - 60} />
                </clipPath>
                <clipPath id="var3-right-clip">
                  <rect x={midX + 30} y={26} width={w - midX - 46} height={h - 60} />
                </clipPath>
              </defs>
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={185} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                True Path q*(t) vs. Virtual Path
              </text>
              <text x={(midX + w + 12) / 2} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                Action Integral S(ε)
              </text>

              <line x1={38} y1={32 + (yMax / (yMax - yMin)) * (h - 70)} x2={midX - 20} y2={32 + (yMax / (yMax - yMin)) * (h - 70)} stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#var3-left-clip)">
                <path d={mapQ(truePts)} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.6} />
                <path d={mapQ(trialPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.1} strokeDasharray="5 4" />
              </g>

              <line x1={midX + 34} y1={h - 38} x2={w - 20} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <line x1={minSx} y1={32} x2={minSx} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="4 4" />
              <g clipPath="url(#var3-right-clip)">
                <path d={mapS(actionCurve)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.3} />
                <circle cx={minSx} cy={minSy} r={4} fill="var(--diagram-emerald)" />
                <circle cx={curSx} cy={curSy} r={5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
              </g>

              <text x={185} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>t ∈ [0, {tMax.toFixed(2)}]</text>
              <text x={(midX + w + 12) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>Path Variation ε</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setPreset('harmonic')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'harmonic'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Harmonic Oscillator (sin t)
            </button>
            <button
              type="button"
              onClick={() => setPreset('gravity')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'gravity'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Ballistic Trajectory Under Gravity
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ham-eps" className="font-medium text-slate-700 dark:text-slate-200">
                Virtual Perturbation <KatexInline tex="\varepsilon" />
              </label>
              <span className="font-semibold tabular-nums">{eps.toFixed(2)}</span>
            </div>
            <input
              id="ham-eps"
              type="range"
              min={-0.8}
              max={0.8}
              step={0.05}
              value={eps}
              onChange={(e) => setEps(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

type RitzPresetId = 'harmonic' | 'helium' | 'anharmonic';

function VarRayleighRitzVisual() {
  const [preset, setPreset] = useState<RitzPresetId>('helium');
  const [alpha, setAlpha] = useState(1.69);

  const selectPreset = (pid: RitzPresetId) => {
    setPreset(pid);
    if (pid === 'helium') setAlpha(1.69);
    else if (pid === 'harmonic') setAlpha(0.5);
    else setAlpha(0.72);
  };

  const {
    aMin,
    aMax,
    eExact,
    eTrial,
    eOpt,
    aOpt,
    densityPts,
    refDensityPts,
    energyCurvePts,
    ePlotMin,
    ePlotMax,
  } = useMemo(() => {
    const cfg =
      preset === 'helium'
        ? {
            aMin: 0.9,
            aMax: 2.5,
            eExact: -2.9037,
            aOpt: 27 / 16,
            evalE: (a: number) => a * a - (27 / 8) * a,
            xMin: 0,
            xMax: 3.6,
            evalPsi: (x: number, a: number) => 4 * a * a * a * x * x * Math.exp(-2 * a * x),
            refA: 2.0,
          }
        : preset === 'harmonic'
        ? {
            aMin: 0.18,
            aMax: 1.4,
            eExact: 0.5,
            aOpt: 0.5,
            evalE: (a: number) => 0.5 * a + 1 / (8 * a),
            xMin: -3.2,
            xMax: 3.2,
            evalPsi: (x: number, a: number) => Math.sqrt((2 * a) / Math.PI) * Math.exp(-2 * a * x * x),
            refA: 0.5,
          }
        : {
            aMin: 0.25,
            aMax: 1.6,
            eExact: 0.53018,
            aOpt: Math.pow(3 / 8, 1 / 3),
            evalE: (a: number) => 0.5 * a + 3 / (32 * a * a),
            xMin: -2.8,
            xMax: 2.8,
            evalPsi: (x: number, a: number) => Math.sqrt((2 * a) / Math.PI) * Math.exp(-2 * a * x * x),
            refA: Math.pow(3 / 8, 1 / 3),
          };

    const aClamped = Math.max(cfg.aMin, Math.min(cfg.aMax, alpha));
    const dPts: Array<[number, number]> = [];
    const rPts: Array<[number, number]> = [];
    for (let i = 0; i <= 140; i += 1) {
      const x = cfg.xMin + ((cfg.xMax - cfg.xMin) * i) / 140;
      dPts.push([x, cfg.evalPsi(x, aClamped)]);
      rPts.push([x, cfg.evalPsi(x, cfg.refA)]);
    }

    const ePts: Array<[number, number]> = [];
    let lo = cfg.eExact;
    let hi = -Infinity;
    for (let i = 0; i <= 100; i += 1) {
      const a = cfg.aMin + ((cfg.aMax - cfg.aMin) * i) / 100;
      const ev = cfg.evalE(a);
      ePts.push([a, ev]);
      lo = Math.min(lo, ev);
      hi = Math.max(hi, ev);
    }

    const pad = 0.1 * Math.max(0.2, hi - lo);
    return {
      aMin: cfg.aMin,
      aMax: cfg.aMax,
      eExact: cfg.eExact,
      eTrial: cfg.evalE(aClamped),
      eOpt: cfg.evalE(cfg.aOpt),
      aOpt: cfg.aOpt,
      densityPts: dPts,
      refDensityPts: rPts,
      energyCurvePts: ePts,
      ePlotMin: lo - pad,
      ePlotMax: hi + pad,
    };
  }, [preset, alpha]);

  const w = 640;
  const h = 290;
  const midX = 325;

  const dMax = Math.max(1.0, ...densityPts.map((p) => p[1]), ...refDensityPts.map((p) => p[1]));
  const xLo = densityPts[0][0];
  const xHi = densityPts[densityPts.length - 1][0];

  const mapDensity = (pts: Array<[number, number]>) =>
    pts
      .map(([x, d], i) => {
        const px = 34 + ((x - xLo) / (xHi - xLo)) * (midX - 52);
        const py = 32 + ((dMax * 1.08 - d) / (dMax * 1.08)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const mapE = (pts: Array<[number, number]>) =>
    pts
      .map(([a, ev], i) => {
        const px = midX + 36 + ((a - aMin) / (aMax - aMin)) * (w - midX - 56);
        const py = 32 + ((ePlotMax - ev) / (ePlotMax - ePlotMin)) * (h - 70);
        return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
      })
      .join(' ');

  const aCur = Math.max(aMin, Math.min(aMax, alpha));
  const curEx = midX + 36 + ((aCur - aMin) / (aMax - aMin)) * (w - midX - 56);
  const curEy = 32 + ((ePlotMax - eTrial) / (ePlotMax - ePlotMin)) * (h - 70);
  const exactEy = 32 + ((ePlotMax - eExact) / (ePlotMax - ePlotMin)) * (h - 70);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Quantum Variational Bound <KatexInline tex="E(\alpha) \ge E_0" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`E(\\alpha) = ${eTrial.toFixed(4)} \\ge E_0 = ${eExact.toFixed(4)}`}
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'helium'
                ? String.raw`\text{Helium } 1s^2:\; E(\alpha) = \alpha^2 - \dfrac{27}{8}\alpha \quad \left(\alpha_* = \dfrac{27}{16} \approx 1.688\right)`
                : preset === 'harmonic'
                ? String.raw`\text{Harmonic } V = \dfrac{1}{2}x^2:\; E(\alpha) = \dfrac{\alpha}{2} + \dfrac{1}{8\alpha} \quad (\alpha_* = 0.50)`
                : String.raw`\text{Quartic } V = \dfrac{1}{2}x^4:\; E(\alpha) = \dfrac{\alpha}{2} + \dfrac{3}{32\alpha^2} \quad (\alpha_* \approx 0.721)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Trial quantum probability density and variational energy curve E(alpha) bounded above exact ground state E0"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="var4-left-clip">
                  <rect x={32} y={26} width={midX - 48} height={h - 60} />
                </clipPath>
                <clipPath id="var4-right-clip">
                  <rect x={midX + 32} y={26} width={w - midX - 48} height={h - 60} />
                </clipPath>
              </defs>
              <line x1={midX} y1={14} x2={midX} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <text x={180} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                {preset === 'helium' ? 'Radial Density P(r) = r²|R(r)|²' : 'Trial Density |ψ(x)|²'}
              </text>
              <text x={(midX + w + 12) / 2} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                Variational Energy E(α)
              </text>

              <line x1={34} y1={h - 38} x2={midX - 18} y2={h - 38} stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#var4-left-clip)">
                <path d={mapDensity(refDensityPts)} fill="none" stroke="var(--diagram-muted)" strokeWidth={1.5} strokeDasharray="4 4" />
                <path d={mapDensity(densityPts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.4} />
              </g>

              <line x1={midX + 36} y1={exactEy} x2={w - 20} y2={exactEy} stroke="var(--diagram-emerald)" strokeWidth={1.4} strokeDasharray="5 4" />
              <g clipPath="url(#var4-right-clip)">
                <path d={mapE(energyCurvePts)} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.3} />
                <circle cx={curEx} cy={curEy} r={5} fill="var(--diagram-rose)" stroke="var(--diagram-surface)" strokeWidth={1.5} />
              </g>

              <text x={180} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                {preset === 'helium' ? 'r (Bohr radii)' : 'Position x'}
              </text>
              <text x={(midX + w + 12) / 2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                Trial Exponent α (opt {aOpt.toFixed(2)})
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['helium', 'Helium $1s^2$ Nuclear Screening'],
                ['harmonic', '1D Quantum Harmonic Oscillator'],
                ['anharmonic', '1D Quartic Anharmonic Oscillator'],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => selectPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ritz-alpha" className="font-medium text-slate-700 dark:text-slate-200">
                Trial Exponent <KatexInline tex="\alpha" />
              </label>
              <span className="font-semibold tabular-nums">{aCur.toFixed(2)}</span>
            </div>
            <input
              id="ritz-alpha"
              type="range"
              min={aMin}
              max={aMax}
              step={0.02}
              value={aCur}
              onChange={(e) => setAlpha(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
          </div>

          <div className="space-y-1.5 rounded-lg border border-slate-200/80 bg-slate-50/70 px-3.5 py-3 text-[12.5px] tabular-nums dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Optimal Bound <KatexInline tex="E(\alpha_*)" /></span>
              <span className="font-semibold text-blue-700 dark:text-blue-400">{eOpt.toFixed(4)}</span>
            </div>
            <div className="flex items-center justify-between text-slate-600 dark:text-slate-300">
              <span>Exact Ground <KatexInline tex="E_0" /></span>
              <span className="font-semibold text-emerald-700 dark:text-emerald-400">{eExact.toFixed(4)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type TensorIndexMode = 'sym-split' | 'bac-cab';

function TensorIndexNotationVisual() {
  const [mode, setMode] = useState<TensorIndexMode>('sym-split');
  const [t12, setT12] = useState(0.9);
  const [t21, setT21] = useState(-0.5);
  const [t11, setT11] = useState(0.8);
  const [angleB, setAngleB] = useState(25);
  const [angleC, setAngleC] = useState(110);

  const s12 = 0.5 * (t12 + t21);
  const a12 = 0.5 * (t12 - t21);
  const t22 = 0.4;
  const contraction = t11 * 0 + t22 * 0 + s12 * a12 + s12 * -a12;

  const w = 640;
  const h = 292;
  const cx1 = 165;
  const cy1 = 152;
  const sc1 = 56;
  const cx2 = 475;
  const cy2 = 152;

  const sampleDirs = useMemo(() => {
    const dirs: Array<{ ux: number; uy: number }> = [];
    for (let k = 0; k < 12; k += 1) {
      const ang = (2 * Math.PI * k) / 12;
      dirs.push({ ux: Math.cos(ang), uy: Math.sin(ang) });
    }
    return dirs;
  }, []);

  const radB = (angleB * Math.PI) / 180;
  const radC = (angleC * Math.PI) / 180;
  const aVec = [1.0, 0.2, 0.4];
  const bVec = [Math.cos(radB), Math.sin(radB), 0.3];
  const cVec = [Math.cos(radC), Math.sin(radC), -0.25];
  const dotAC = aVec[0] * cVec[0] + aVec[1] * cVec[1] + aVec[2] * cVec[2];
  const dotAB = aVec[0] * bVec[0] + aVec[1] * bVec[1] + aVec[2] * bVec[2];
  const bacCab = [
    dotAC * bVec[0] - dotAB * cVec[0],
    dotAC * bVec[1] - dotAB * cVec[1],
    dotAC * bVec[2] - dotAB * cVec[2],
  ];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · {mode === 'sym-split' ? 'Symmetric / Antisymmetric Split & Contraction' : 'Epsilon–Delta BAC-CAB Identity'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'sym-split' ? (
              <KatexInline tex={`S_{ij} A_{ij} = ${contraction.toFixed(4)}`} />
            ) : (
              <KatexInline
                tex={`\\bigl|\\mathbf{a}\\times(\\mathbf{b}\\times\\mathbf{c})\\bigr| = ${Math.hypot(bacCab[0], bacCab[1], bacCab[2]).toFixed(3)}`}
              />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'sym-split'
                ? String.raw`T_{ij} = \underbrace{\begin{pmatrix} ${t11.toFixed(2)} & ${s12.toFixed(2)} \\ ${s12.toFixed(2)} & ${t22.toFixed(2)} \end{pmatrix}}_{S_{(ij)}} + \underbrace{\begin{pmatrix} 0 & ${a12.toFixed(2)} \\ ${(-a12).toFixed(2)} & 0 \end{pmatrix}}_{A_{[ij]}}, \qquad S_{ij}A_{ij} = 0`
                : String.raw`\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km} \implies \mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (${dotAC.toFixed(2)})\mathbf{b} - (${dotAB.toFixed(2)})\mathbf{c}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Tensor symmetric versus antisymmetric vector field decomposition or epsilon-delta vector triple product"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten1-left-clip">
                  <rect x={24} y={26} width={282} height={h - 52} />
                </clipPath>
                <clipPath id="ten1-right-clip">
                  <rect x={334} y={26} width={282} height={h - 52} />
                </clipPath>
              </defs>
              <line x1={320} y1={14} x2={320} y2={h - 14} stroke="var(--diagram-faint)" strokeWidth={1.3} />

              {mode === 'sym-split' ? (
                <>
                  <text x={cx1} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                    Symmetric Part S·u (Pure Strain)
                  </text>
                  <text x={cx2} y={20} textAnchor="middle" fill="var(--diagram-amber)" fontSize={11.5} fontWeight={700}>
                    Antisymmetric Part A·u (Pure Spin)
                  </text>
                  <g clipPath="url(#ten1-left-clip)">
                    <circle cx={cx1} cy={cy1} r={sc1} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.2} strokeDasharray="4 4" />
                    {sampleDirs.map(({ ux, uy }, idx) => {
                      const bx = cx1 + ux * sc1;
                      const by = cy1 - uy * sc1;
                      const sx = t11 * ux + s12 * uy;
                      const sy = s12 * ux + t22 * uy;
                      return (
                        <g key={`sym-${idx}`}>
                          <circle cx={bx} cy={by} r={2.3} fill="var(--diagram-muted)" />
                          <line x1={bx} y1={by} x2={bx + sx * 24} y2={by - sy * 24} stroke="var(--diagram-emerald)" strokeWidth={2} />
                        </g>
                      );
                    })}
                  </g>
                  <g clipPath="url(#ten1-right-clip)">
                    <circle cx={cx2} cy={cy2} r={sc1} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.2} strokeDasharray="4 4" />
                    {sampleDirs.map(({ ux, uy }, idx) => {
                      const bx = cx2 + ux * sc1;
                      const by = cy2 - uy * sc1;
                      const ax = a12 * uy;
                      const ay = -a12 * ux;
                      return (
                        <g key={`asym-${idx}`}>
                          <circle cx={bx} cy={by} r={2.3} fill="var(--diagram-muted)" />
                          <line x1={bx} y1={by} x2={bx + ax * 28} y2={by - ay * 28} stroke="var(--diagram-amber)" strokeWidth={2} />
                        </g>
                      );
                    })}
                  </g>
                  <text x={cx1} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    S = Sᵀ stretches along principal axes
                  </text>
                  <text x={cx2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    A = −Aᵀ rotates tangentially (vorticity ω = {(-a12).toFixed(2)})
                  </text>
                </>
              ) : (
                <>
                  <text x={cx1} y={20} textAnchor="middle" fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                    Input Plane Vectors (b, c) &amp; Probe a
                  </text>
                  <text x={cx2} y={20} textAnchor="middle" fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                    Resultant a×(b×c) in span(b, c)
                  </text>
                  <g clipPath="url(#ten1-left-clip)">
                    <line x1={cx1 - 110} y1={cy1} x2={cx1 + 110} y2={cy1} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx1} y1={cy1 - 95} x2={cx1} y2={cy1 + 95} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx1} y1={cy1} x2={cx1 + aVec[0] * 78} y2={cy1 - aVec[1] * 78} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                    <line x1={cx1} y1={cy1} x2={cx1 + bVec[0] * 86} y2={cy1 - bVec[1] * 86} stroke="var(--diagram-blue)" strokeWidth={2.4} />
                    <line x1={cx1} y1={cy1} x2={cx1 + cVec[0] * 86} y2={cy1 - cVec[1] * 86} stroke="var(--diagram-amber)" strokeWidth={2.4} />
                    <text x={cx1 + aVec[0] * 84} y={cy1 - aVec[1] * 84 - 4} fill="var(--diagram-rose)" fontSize={11} fontWeight={700}>a</text>
                    <text x={cx1 + bVec[0] * 92} y={cy1 - bVec[1] * 92 - 4} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>b</text>
                    <text x={cx1 + cVec[0] * 92} y={cy1 - cVec[1] * 92 - 4} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>c</text>
                  </g>
                  <g clipPath="url(#ten1-right-clip)">
                    <line x1={cx2 - 110} y1={cy2} x2={cx2 + 110} y2={cy2} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx2} y1={cy2 - 95} x2={cx2} y2={cy2 + 95} stroke="var(--diagram-faint)" strokeWidth={1} />
                    <line x1={cx2} y1={cy2} x2={cx2 + dotAC * bVec[0] * 72} y2={cy2 - dotAC * bVec[1] * 72} stroke="var(--diagram-blue)" strokeWidth={1.8} strokeDasharray="4 4" />
                    <line x1={cx2} y1={cy2} x2={cx2 - dotAB * cVec[0] * 72} y2={cy2 + dotAB * cVec[1] * 72} stroke="var(--diagram-amber)" strokeWidth={1.8} strokeDasharray="4 4" />
                    <line x1={cx2} y1={cy2} x2={cx2 + bacCab[0] * 72} y2={cy2 - bacCab[1] * 72} stroke="var(--diagram-emerald)" strokeWidth={2.8} />
                    <text x={cx2 + bacCab[0] * 78} y={cy2 - bacCab[1] * 78 - 6} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                      a×(b×c)
                    </text>
                  </g>
                  <text x={cx1} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    (b·a) = {dotAB.toFixed(2)}, (c·a) = {dotAC.toFixed(2)}
                  </text>
                  <text x={cx2} y={h - 10} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    XY projection of (a·c)b − (a·b)c
                  </text>
                </>
              )}
            </svg>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('sym-split')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'sym-split'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Symmetric + Antisymmetric Split
            </button>
            <button
              type="button"
              onClick={() => setMode('bac-cab')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bac-cab'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Epsilon–Delta BAC-CAB Explorer
            </button>
          </div>

          {mode === 'sym-split' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t11" className="font-medium text-slate-700 dark:text-slate-200">
                    Diagonal Stretch <KatexInline tex="T_{11}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t11.toFixed(2)}</span>
                </div>
                <input id="ten1-t11" type="range" min={-1.2} max={1.5} step={0.1} value={t11} onChange={(e) => setT11(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t12" className="font-medium text-slate-700 dark:text-slate-200">
                    Off-Diagonal <KatexInline tex="T_{12}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t12.toFixed(2)}</span>
                </div>
                <input id="ten1-t12" type="range" min={-1.2} max={1.2} step={0.1} value={t12} onChange={(e) => setT12(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-t21" className="font-medium text-slate-700 dark:text-slate-200">
                    Off-Diagonal <KatexInline tex="T_{21}" />
                  </label>
                  <span className="font-semibold tabular-nums">{t21.toFixed(2)}</span>
                </div>
                <input id="ten1-t21" type="range" min={-1.2} max={1.2} step={0.1} value={t21} onChange={(e) => setT21(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-angb" className="font-medium text-slate-700 dark:text-slate-200">
                    Angle of <KatexInline tex="\mathbf{b}" />
                  </label>
                  <span className="font-semibold tabular-nums">{angleB}&deg;</span>
                </div>
                <input id="ten1-angb" type="range" min={0} max={180} step={5} value={angleB} onChange={(e) => setAngleB(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten1-angc" className="font-medium text-slate-700 dark:text-slate-200">
                    Angle of <KatexInline tex="\mathbf{c}" />
                  </label>
                  <span className="font-semibold tabular-nums">{angleC}&deg;</span>
                </div>
                <input id="ten1-angc" type="range" min={0} max={180} step={5} value={angleC} onChange={(e) => setAngleC(parseInt(e.target.value, 10))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type CartTensorPreset = 'polarizability' | 'inertia' | 'diffusion';

function TensorCartesianTransformVisual() {
  const [preset, setPreset] = useState<CartTensorPreset>('polarizability');
  const [thetaDeg, setThetaDeg] = useState(30);

  const base = useMemo(() => {
    if (preset === 'polarizability') {
      return { t11: 2.2, t12: 0.6, t22: 1.0, label: 'Polarizability α' };
    }
    if (preset === 'inertia') {
      return { t11: 2.6, t12: -0.7, t22: 1.2, label: 'Inertia Tensor I' };
    }
    return { t11: 1.8, t12: 0.45, t22: 0.9, label: 'Diffusion D' };
  }, [preset]);

  const th = (thetaDeg * Math.PI) / 180;
  const c = Math.cos(th);
  const s = Math.sin(th);
  // T' = R T R^T for rotated frame x' = R x
  const tp11 = c * c * base.t11 + 2 * c * s * base.t12 + s * s * base.t22;
  const tp22 = s * s * base.t11 - 2 * c * s * base.t12 + c * c * base.t22;
  const tp12 = (base.t22 - base.t11) * c * s + (c * c - s * s) * base.t12;

  const tr = base.t11 + base.t22;
  const det = base.t11 * base.t22 - base.t12 * base.t12;
  const principalAng = 0.5 * Math.atan2(2 * base.t12, base.t11 - base.t22);

  // Representation quadric u^T T u = 1 => radius r(phi) = 1 / sqrt(t11 cos^2 + 2 t12 cos sin + t22 sin^2)
  const w = 640;
  const h = 290;
  const cx = 310;
  const cy = 148;
  const pxScale = 128;

  const ellipsePath = useMemo(() => {
    const pts: string[] = [];
    for (let k = 0; k <= 120; k += 1) {
      const phi = (2 * Math.PI * k) / 120;
      const cp = Math.cos(phi);
      const sp = Math.sin(phi);
      const qf = base.t11 * cp * cp + 2 * base.t12 * cp * sp + base.t22 * sp * sp;
      const r = 1 / Math.sqrt(Math.max(0.1, qf));
      const px = cx + r * cp * pxScale;
      const py = cy - r * sp * pxScale;
      pts.push(`${k === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ') + ' Z';
  }, [base]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Cartesian Rotation <KatexInline tex="T'_{ij} = R_{ik}R_{jl}T_{kl}" />
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`\\operatorname{Tr}(T') = ${tr.toFixed(2)},\\; \\det(T') = ${det.toFixed(2)}`}
            />{' '}
            (Invariant)
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`T'(${thetaDeg}^\circ) = \begin{pmatrix} ${tp11.toFixed(2)} & ${tp12.toFixed(2)} \\ ${tp12.toFixed(2)} & ${tp22.toFixed(2)} \end{pmatrix}, \qquad T_{\text{lab}} = \begin{pmatrix} ${base.t11.toFixed(2)} & ${base.t12.toFixed(2)} \\ ${base.t12.toFixed(2)} & ${base.t22.toFixed(2)} \end{pmatrix}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Tensor representation quadric ellipse fixed in space while rotated coordinate axes x-prime and y-prime rotate"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten2-clip">
                  <rect x={20} y={16} width={w - 40} height={h - 36} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten2-clip)">
                {/* Lab Axes */}
                <line x1={60} y1={cy} x2={560} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                <line x1={cx} y1={22} x2={cx} y2={h - 22} stroke="var(--diagram-faint)" strokeWidth={1.1} />

                {/* Principal Axes */}
                <line
                  x1={cx - 140 * Math.cos(principalAng)}
                  y1={cy + 140 * Math.sin(principalAng)}
                  x2={cx + 140 * Math.cos(principalAng)}
                  y2={cy - 140 * Math.sin(principalAng)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="3 4"
                />
                <line
                  x1={cx + 140 * Math.sin(principalAng)}
                  y1={cy + 140 * Math.cos(principalAng)}
                  x2={cx - 140 * Math.sin(principalAng)}
                  y2={cy - 140 * Math.cos(principalAng)}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.5}
                  strokeDasharray="3 4"
                />

                {/* Fixed Representation Quadric */}
                <path d={ellipsePath} fill="var(--diagram-emerald)" fillOpacity={0.08} stroke="var(--diagram-emerald)" strokeWidth={2.4} />

                {/* Rotated Coordinate Frame */}
                <line x1={cx - 145 * c} y1={cy + 145 * s} x2={cx + 145 * c} y2={cy - 145 * s} stroke="var(--diagram-blue)" strokeWidth={2.1} strokeDasharray="6 4" />
                <line x1={cx + 125 * s} y1={cy + 125 * c} x2={cx - 125 * s} y2={cy - 125 * c} stroke="var(--diagram-rose)" strokeWidth={2.1} strokeDasharray="6 4" />
                <text x={cx + 150 * c} y={cy - 150 * s} fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>x&apos;</text>
                <text x={cx - 130 * s} y={cy - 130 * c} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>y&apos;</text>
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Quadric ellipsoid <KatexInline tex="\mathbf{u}^T T\mathbf{u} = 1" /> is geometrically
              fixed while components <KatexInline tex="T'_{ij}" /> rotate with{' '}
              <KatexInline tex="(x', y')" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['polarizability', String.raw`Molecular Polarizability $\alpha_{ij}$`],
                ['inertia', 'Moment of Inertia Tensor $I_{ij}$'],
                ['diffusion', 'Anisotropic Diffusion $D_{ij}$'],
              ] as const
            ).map(([pid, label]) => (
              <button
                key={pid}
                type="button"
                onClick={() => setPreset(pid)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === pid
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten2-theta" className="font-medium text-slate-700 dark:text-slate-200">
                Frame Rotation <KatexInline tex="\theta" />
              </label>
              <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
            </div>
            <input
              id="ten2-theta"
              type="range"
              min={0}
              max={180}
              step={2}
              value={thetaDeg}
              onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
            <button
              type="button"
              onClick={() => {
                let deg = Math.round((principalAng * 180) / Math.PI);
                if (deg < 0) deg += 180;
                setThetaDeg(deg);
              }}
              className="mt-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Snap to Principal Axes (<KatexInline tex="T'_{12} = 0" />)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function TensorGeneralMetricVisual() {
  const [gammaDeg, setGammaDeg] = useState(60);
  const [lenB, setLenB] = useState(1.2);
  const [vecAngDeg, setVecAngDeg] = useState(32);

  const gRad = (gammaDeg * Math.PI) / 180;
  const vRad = (vecAngDeg * Math.PI) / 180;
  const e1 = [1.0, 0.0];
  const e2 = [lenB * Math.cos(gRad), lenB * Math.sin(gRad)];

  // Metric g_ij = e_i . e_j
  const g11 = 1.0;
  const g12 = lenB * Math.cos(gRad);
  const g22 = lenB * lenB;
  const detG = g11 * g22 - g12 * g12;
  const gi11 = g22 / detG;
  const gi12 = -g12 / detG;
  const gi22 = g11 / detG;

  // Dual reciprocal basis e^1, e^2
  const eu1 = [gi11 * e1[0] + gi12 * e2[0], gi11 * e1[1] + gi12 * e2[1]];
  const eu2 = [gi12 * e1[0] + gi22 * e2[0], gi12 * e1[1] + gi22 * e2[1]];

  const vx = 1.25 * Math.cos(vRad);
  const vy = 1.25 * Math.sin(vRad);
  // Covariant components v_i = v . e_i
  const vSub1 = vx * e1[0] + vy * e1[1];
  const vSub2 = vx * e2[0] + vy * e2[1];
  // Contravariant components v^i = v . e^i
  const vSup1 = vx * eu1[0] + vy * eu1[1];
  const vSup2 = vx * eu2[0] + vy * eu2[1];
  const normSq = vSub1 * vSup1 + vSub2 * vSup2;

  const w = 640;
  const h = 294;
  const cx = 215;
  const cy = 205;
  const sc = 96;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · Covariant (<KatexInline tex="\mathbf{e}_i" />) vs. Reciprocal Dual (<KatexInline tex="\mathbf{e}^i" />) Basis
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`\\|\\mathbf{v}\\|^2 = v_i v^i = ${normSq.toFixed(4)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`g_{ij} = \begin{pmatrix} ${g11.toFixed(2)} & ${g12.toFixed(2)} \\ ${g12.toFixed(2)} & ${g22.toFixed(2)} \end{pmatrix}, \quad v^i = (${vSup1.toFixed(2)}, ${vSup2.toFixed(2)}), \quad v_i = (${vSub1.toFixed(2)}, ${vSub2.toFixed(2)})`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Skewed lattice covariant basis e1 e2 versus dual contravariant basis e-upper-1 e-upper-2 and parallelogram projections of vector v"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten3-clip">
                  <rect x={16} y={14} width={w - 32} height={h - 32} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten3-clip)">
                {/* Parallelogram contravariant decomposition lines */}
                <line x1={cx + vSup1 * e1[0] * sc} y1={cy - vSup1 * e1[1] * sc} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-emerald)" strokeWidth={1.4} strokeDasharray="4 4" />
                <line x1={cx + vSup2 * e2[0] * sc} y1={cy - vSup2 * e2[1] * sc} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-emerald)" strokeWidth={1.4} strokeDasharray="4 4" />

                {/* Covariant basis e1, e2 */}
                <line x1={cx} y1={cy} x2={cx + e1[0] * sc} y2={cy - e1[1] * sc} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
                <line x1={cx} y1={cy} x2={cx + e2[0] * sc} y2={cy - e2[1] * sc} stroke="var(--diagram-emerald)" strokeWidth={2.5} />
                <text x={cx + e1[0] * sc + 8} y={cy - e1[1] * sc + 14} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>e₁</text>
                <text x={cx + e2[0] * sc - 16} y={cy - e2[1] * sc - 6} fill="var(--diagram-emerald)" fontSize={12} fontWeight={700}>e₂</text>

                {/* Dual contravariant basis e^1, e^2 */}
                <line x1={cx} y1={cy} x2={cx + eu1[0] * sc} y2={cy - eu1[1] * sc} stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 3" />
                <line x1={cx} y1={cy} x2={cx + eu2[0] * sc} y2={cy - eu2[1] * sc} stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 3" />
                <text x={cx + eu1[0] * sc + 6} y={cy - eu1[1] * sc + 4} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>e¹ (⊥ e₂)</text>
                <text x={cx + eu2[0] * sc - 26} y={cy - eu2[1] * sc - 8} fill="var(--diagram-amber)" fontSize={12} fontWeight={700}>e² (⊥ e₁)</text>

                {/* Probe Vector v */}
                <line x1={cx} y1={cy} x2={cx + vx * sc} y2={cy - vy * sc} stroke="var(--diagram-blue)" strokeWidth={2.8} />
                <circle cx={cx + vx * sc} cy={cy - vy * sc} r={4.2} fill="var(--diagram-blue)" />
                <text x={cx + vx * sc + 10} y={cy - vy * sc - 6} fill="var(--diagram-blue)" fontSize={12.5} fontWeight={700}>v</text>
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Parallelogram rule gives <KatexInline tex="v^i" />; orthogonal dot projections onto{' '}
              <KatexInline tex="\mathbf{e}_i" /> give <KatexInline tex="v_i = g_{ij}v^j" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-gamma" className="font-medium text-slate-700 dark:text-slate-200">
                Cell Skew Angle <KatexInline tex="\gamma" />
              </label>
              <span className="font-semibold tabular-nums">{gammaDeg}&deg;</span>
            </div>
            <input id="ten3-gamma" type="range" min={40} max={140} step={2} value={gammaDeg} onChange={(e) => setGammaDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-lenb" className="font-medium text-slate-700 dark:text-slate-200">
                Basis Length <KatexInline tex="|\mathbf{e}_2|" />
              </label>
              <span className="font-semibold tabular-nums">{lenB.toFixed(2)}</span>
            </div>
            <input id="ten3-lenb" type="range" min={0.6} max={1.5} step={0.05} value={lenB} onChange={(e) => setLenB(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ten3-vang" className="font-medium text-slate-700 dark:text-slate-200">
                Probe Vector Angle
              </label>
              <span className="font-semibold tabular-nums">{vecAngDeg}&deg;</span>
            </div>
            <input id="ten3-vang" type="range" min={0} max={120} step={2} value={vecAngDeg} onChange={(e) => setVecAngDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

type CovPresetId = 'polar' | 'sphere';

function TensorCovariantDerivativeVisual() {
  const [preset, setPreset] = useState<CovPresetId>('polar');
  const [thetaDeg, setThetaDeg] = useState(45);
  const [radiusR, setRadiusR] = useState(1.4);
  const [latDeg, setLatDeg] = useState(40);
  const [sweepPhiDeg, setSweepPhiDeg] = useState(180);

  const th = (thetaDeg * Math.PI) / 180;
  // Constant planar vector v = (1, 0) in polar coords: v^r = cos th, v^th = -sin th / r
  const vr = Math.cos(th);
  const vth = -Math.sin(th) / radiusR;
  const gammaRtt = -radiusR;
  const covDeriv = -Math.sin(th) + gammaRtt * vth; // d(v^r)/dth + Gamma^r_{th,th} v^th -> wait: 0 + 0 = 0! Actually d_th v^r + Gamma^r_{th,th} v^th = -sin(th) + (-r)(-sin(th)/r) = 0!
  const latRad = (latDeg * Math.PI) / 180;
  const holonomyRad = ((sweepPhiDeg * Math.PI) / 180) * (1 - Math.cos(latRad));
  const holonomyDeg = (holonomyRad * 180) / Math.PI;

  const w = 640;
  const h = 290;
  const cx = 295;
  const cy = 148;
  const pxR = radiusR * 46;
  const ptX = cx + pxR * Math.cos(th);
  const ptY = cy - pxR * Math.sin(th);

  // Spherical orthographic projection from 22 deg elevation
  const spR = 98;
  const tilt = (22 * Math.PI) / 180;
  const projSphere = (theta: number, phi: number): [number, number] => {
    const x3 = Math.sin(theta) * Math.cos(phi);
    const y3 = Math.sin(theta) * Math.sin(phi);
    const z3 = Math.cos(theta);
    const yp = y3 * Math.sin(tilt) + z3 * Math.cos(tilt);
    return [cx + spR * x3, cy - spR * yp];
  };

  const latPath = useMemo(() => {
    const pts: string[] = [];
    const maxP = (sweepPhiDeg * Math.PI) / 180;
    for (let k = 0; k <= 64; k += 1) {
      const p = (maxP * k) / 64;
      const [sx, sy] = projSphere(latRad, p);
      pts.push(`${k === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [latRad, sweepPhiDeg]);

  const [sStartX, sStartY] = projSphere(latRad, 0);
  const [sEndX, sEndY] = projSphere(latRad, (sweepPhiDeg * Math.PI) / 180);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Diagram · {preset === 'polar' ? 'Polar Covariant Transport & Christoffel Cancellation' : 'Curved-Sphere Parallel Transport Holonomy'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {preset === 'polar' ? (
              <>
                <KatexInline tex={`\\nabla_\\theta v^r = ${covDeriv.toFixed(4)}`} /> (Exact Zero)
              </>
            ) : (
              <>
                Holonomy <KatexInline tex={`\\Delta\\alpha = ${holonomyDeg.toFixed(1)}^\\circ`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'polar'
                ? String.raw`\partial_\theta v^r = ${(-Math.sin(th)).toFixed(2)}, \quad \Gamma^r_{\theta\theta}v^\theta = ${(-radiusR * vth).toFixed(2)} \implies \nabla_\theta v^r = 0`
                : String.raw`\text{Sphere } S^2 \; (K = 1/R^2): \quad \Delta\alpha = \Delta\phi(1 - \cos\theta_0) = ${holonomyDeg.toFixed(1)}^\circ`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Covariant derivative cancellation in plane polar coordinates or parallel transport holonomy angle on a sphere"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ten4-clip">
                  <rect x={20} y={14} width={w - 40} height={h - 32} />
                </clipPath>
              </defs>
              <g clipPath="url(#ten4-clip)">
                {preset === 'polar' ? (
                  <>
                    <line x1={80} y1={cy} x2={520} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                    <line x1={cx} y1={24} x2={cx} y2={h - 28} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                    <circle cx={cx} cy={cy} r={pxR} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.3} strokeDasharray="4 4" />
                    <line x1={cx} y1={cy} x2={ptX} y2={ptY} stroke="var(--diagram-faint)" strokeWidth={1.3} />

                    {/* Local polar basis at (r, theta) */}
                    <line x1={ptX} y1={ptY} x2={ptX + 44 * Math.cos(th)} y2={ptY - 44 * Math.sin(th)} stroke="var(--diagram-emerald)" strokeWidth={2.2} />
                    <line x1={ptX} y1={ptY} x2={ptX - 44 * Math.sin(th)} y2={ptY - 44 * Math.cos(th)} stroke="var(--diagram-amber)" strokeWidth={2.2} />
                    <text x={ptX + 48 * Math.cos(th)} y={ptY - 48 * Math.sin(th)} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>ê_r</text>
                    <text x={ptX - 48 * Math.sin(th)} y={ptY - 48 * Math.cos(th)} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>ê_θ</text>

                    {/* Constant transported vector v = (1, 0) */}
                    <line x1={ptX} y1={ptY} x2={ptX + 68} y2={ptY} stroke="var(--diagram-blue)" strokeWidth={2.8} />
                    <circle cx={ptX} cy={ptY} r={4} fill="var(--diagram-rose)" />
                    <text x={ptX + 74} y={ptY + 4} fill="var(--diagram-blue)" fontSize={12} fontWeight={700}>v (constant)</text>
                  </>
                ) : (
                  <>
                    <circle cx={cx} cy={cy} r={spR} fill="var(--diagram-blue)" fillOpacity={0.05} stroke="var(--diagram-ink-soft)" strokeWidth={1.6} />
                    <ellipse cx={cx} cy={cy} rx={spR} ry={spR * Math.sin(tilt)} fill="none" stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />
                    <path d={latPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.5} />
                    <circle cx={sStartX} cy={sStartY} r={4} fill="var(--diagram-emerald)" />
                    <circle cx={sEndX} cy={sEndY} r={4.5} fill="var(--diagram-rose)" />

                    {/* Initial tangent arrow at phi = 0 */}
                    <line x1={sStartX} y1={sStartY} x2={sStartX} y2={sStartY - 42} stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    {/* Rotated parallel-transported vector */}
                    <line
                      x1={sEndX}
                      y1={sEndY}
                      x2={sEndX + 42 * Math.sin(holonomyRad)}
                      y2={sEndY - 42 * Math.cos(holonomyRad)}
                      stroke="var(--diagram-blue)"
                      strokeWidth={2.6}
                    />
                  </>
                )}
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {preset === 'polar' ? (
                <>
                  <KatexInline tex={`v^r = ${vr.toFixed(2)},\\; v^\\theta = ${vth.toFixed(2)}`} />{' '}
                  rotate only because the basis{' '}
                  <KatexInline tex="(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta)" /> turns
                </>
              ) : (
                <>
                  Curved surface holonomy <KatexInline tex="\Delta\alpha" /> equals enclosed
                  Gaussian curvature <KatexInline tex="K \cdot \text{Area}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setPreset('polar')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'polar'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Flat-Plane Polar Covariant Derivative
            </button>
            <button
              type="button"
              onClick={() => setPreset('sphere')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                preset === 'sphere'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Curved Sphere <KatexInline tex="S^2" /> Holonomy Loop
            </button>
          </div>

          {preset === 'polar' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-th" className="font-medium text-slate-700 dark:text-slate-200">
                    Azimuth <KatexInline tex="\theta" />
                  </label>
                  <span className="font-semibold tabular-nums">{thetaDeg}&deg;</span>
                </div>
                <input id="ten4-th" type="range" min={0} max={360} step={5} value={thetaDeg} onChange={(e) => setThetaDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-rad" className="font-medium text-slate-700 dark:text-slate-200">
                    Radius <KatexInline tex="r" />
                  </label>
                  <span className="font-semibold tabular-nums">{radiusR.toFixed(2)}</span>
                </div>
                <input id="ten4-rad" type="range" min={0.6} max={2.1} step={0.05} value={radiusR} onChange={(e) => setRadiusR(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-lat" className="font-medium text-slate-700 dark:text-slate-200">
                    Colatitude <KatexInline tex="\theta_0" />
                  </label>
                  <span className="font-semibold tabular-nums">{latDeg}&deg;</span>
                </div>
                <input id="ten4-lat" type="range" min={15} max={85} step={5} value={latDeg} onChange={(e) => setLatDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="ten4-dphi" className="font-medium text-slate-700 dark:text-slate-200">
                    Transport Sweep <KatexInline tex="\Delta\phi" />
                  </label>
                  <span className="font-semibold tabular-nums">{sweepPhiDeg}&deg;</span>
                </div>
                <input id="ten4-dphi" type="range" min={0} max={360} step={10} value={sweepPhiDeg} onChange={(e) => setSweepPhiDeg(parseInt(e.target.value, 10))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ---------- Chapter 12: Special Functions Visualizers ----------

function gammaLanczos(z: number): number {
  if (z <= 0 && Math.abs(z - Math.round(z)) < 1e-6) return NaN;
  if (z < 0.5) {
    const s = Math.sin(Math.PI * z);
    if (Math.abs(s) < 1e-9) return NaN;
    return Math.PI / (s * gammaLanczos(1 - z));
  }
  const p = [
    0.99999999999980993,
    676.5203681218851,
    -1259.1392167224028,
    771.32342877765313,
    -176.61502916214059,
    12.507343278686905,
    -0.13857109526572012,
    9.9843695780195716e-6,
    1.5056327351493116e-7,
  ];
  const zm = z - 1;
  let x = p[0];
  for (let i = 1; i < p.length; i += 1) {
    x += p[i] / (zm + i);
  }
  const t = zm + 7.5;
  return Math.sqrt(2 * Math.PI) * Math.pow(t, zm + 0.5) * Math.exp(-t) * x;
}

function erfApprox(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const ax = Math.abs(x);
  const t = 1 / (1 + 0.3275911 * ax);
  const poly =
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
      0.254829592) *
      t);
  return sign * (1 - poly * Math.exp(-ax * ax));
}

function ellipticKE(k: number): { K: number; E: number } {
  const kk = Math.min(0.9995, Math.max(0, k));
  let a = 1;
  let b = Math.sqrt(1 - kk * kk);
  let sumC = 0.5 * kk * kk;
  let pow2 = 1;
  for (let n = 0; n < 8; n += 1) {
    const aNext = 0.5 * (a + b);
    const bNext = Math.sqrt(a * b);
    const cNext = 0.5 * (a - b);
    pow2 *= 2;
    sumC += pow2 * cNext * cNext;
    a = aNext;
    b = bNext;
    if (Math.abs(a - b) < 1e-12) break;
  }
  const K = Math.PI / (2 * a);
  const E = K * (1 - sumC);
  return { K, E };
}

function lowerGammaSimp(s: number, x: number): number {
  if (x <= 0) return 0;
  // Substitution t = u^(1/s) removes t=0 singularity for all s > 0
  const uMax = Math.pow(x, s);
  const steps = 64;
  const h = uMax / steps;
  let total = 0;
  for (let i = 0; i <= steps; i += 1) {
    const u = i * h;
    const t = i === 0 ? 0 : Math.pow(u, 1 / s);
    const val = Math.exp(-t);
    const w = i === 0 || i === steps ? 1 : i % 2 === 1 ? 4 : 2;
    total += w * val;
  }
  return (h / (3 * s)) * total;
}

type GammaVisualMode = 'continuation' | 'integrand';

function SpecGammaFactorialVisual() {
  const [mode, setMode] = useState<GammaVisualMode>('continuation');
  const [pVal, setPVal] = useState(3.5);

  const gammaP = gammaLanczos(pVal);
  const gammaPrev = gammaLanczos(pVal - 1);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const contPaths = useMemo(() => {
    const xMin = -3.6;
    const xMax = 4.4;
    const yMin = -6;
    const yMax = 10;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    // Split curve across poles at -3, -2, -1, 0
    const segments: Array<[number, number]> = [
      [-3.55, -3.03],
      [-2.97, -2.03],
      [-1.97, -1.03],
      [-0.97, -0.04],
      [0.08, 4.35],
    ];
    const paths = segments.map(([a, b]) => {
      const pts: string[] = [];
      const steps = 70;
      for (let i = 0; i <= steps; i += 1) {
        const x = a + ((b - a) * i) / steps;
        const y = gammaLanczos(x);
        if (!Number.isFinite(y) || y < yMin - 1 || y > yMax + 1) continue;
        const cmd = pts.length === 0 ? 'M' : 'L';
        pts.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
      }
      return pts.join(' ');
    });
    return { paths, mapX, mapY, xMin, xMax, yMin, yMax };
  }, [plotW, plotH]);

  const intData = useMemo(() => {
    const tMax = 12;
    const peakT = Math.max(0.001, pVal - 1);
    const peakVal =
      pVal <= 1 ? 2.2 : Math.pow(peakT, pVal - 1) * Math.exp(-peakT);
    const yMax = Math.max(0.5, peakVal * 1.18);
    const mapX = (t: number) => padL + (t / tMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / yMax) * plotH;
    const pts: string[] = [];
    const areaPts: string[] = [`M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)}`];
    const steps = 120;
    for (let i = 0; i <= steps; i += 1) {
      const t = (tMax * i) / steps;
      const val =
        t === 0
          ? pVal > 1
            ? 0
            : pVal === 1
            ? 1
            : yMax
          : Math.min(yMax * 1.1, Math.pow(t, pVal - 1) * Math.exp(-t));
      const sx = mapX(t).toFixed(1);
      const sy = mapY(val).toFixed(1);
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
      areaPts.push(`L ${sx} ${sy}`);
    }
    areaPts.push(`L ${mapX(tMax).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    return { linePath: pts.join(' '), areaPath: areaPts.join(' '), mapX, mapY, peakT, yMax };
  }, [pVal, plotW, plotH]);

  const factorialPts = [
    { x: 0.5, y: Math.sqrt(Math.PI), label: 'Γ(½)=√π' },
    { x: 1, y: 1, label: '0!' },
    { x: 2, y: 1, label: '1!' },
    { x: 3, y: 2, label: '2!' },
    { x: 4, y: 6, label: '3!' },
  ];

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'continuation' ? (
              'Analytic Continuation & Factorial Poles'
            ) : (
              <>
                Euler Integral Area <KatexInline tex="t^{p-1}e^{-t}" />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline
              tex={`\\Gamma(${pVal.toFixed(2)}) = ${Number.isFinite(gammaP) ? gammaP.toFixed(4) : '\\infty'}`}
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              Number.isFinite(gammaP) && Number.isFinite(gammaPrev)
                ? String.raw`\Gamma(${pVal.toFixed(2)}) = ${(pVal - 1).toFixed(2)}\,\Gamma(${(pVal - 1).toFixed(2)}) = ${gammaP.toFixed(4)} \qquad \left(\Gamma\!\left(\dfrac{1}{2}\right) = \sqrt{\pi} \approx 1.7725\right)`
                : String.raw`\Gamma(n) = (n-1)! \text{ for } n \in \mathbb{Z}_{>0}, \quad \text{simple poles at } 0, -1, -2, \dots`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Gamma function analytic continuation with poles or Euler integral integrand curve"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'continuation' ? (
                <>
                  <line
                    x1={padL}
                    y1={contPaths.mapY(0)}
                    x2={w - padR}
                    y2={contPaths.mapY(0)}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <line
                    x1={contPaths.mapX(0)}
                    y1={padT}
                    x2={contPaths.mapX(0)}
                    y2={h - padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <g clipPath="url(#sp1-clip)">
                    {[-3, -2, -1, 0].map((pole) => (
                      <line
                        key={`pole-${pole}`}
                        x1={contPaths.mapX(pole)}
                        y1={padT}
                        x2={contPaths.mapX(pole)}
                        y2={h - padB}
                        stroke="var(--diagram-rose)"
                        strokeWidth={1.1}
                        strokeDasharray="4 4"
                      />
                    ))}
                    {contPaths.paths.map((d, idx) => (
                      <path
                        key={`gseg-${idx}`}
                        d={d}
                        fill="none"
                        stroke="var(--diagram-blue)"
                        strokeWidth={2.5}
                      />
                    ))}
                    {factorialPts.map((pt) => (
                      <g key={pt.label}>
                        <circle
                          cx={contPaths.mapX(pt.x)}
                          cy={contPaths.mapY(pt.y)}
                          r={4}
                          fill="var(--diagram-emerald)"
                        />
                        <text
                          x={contPaths.mapX(pt.x) + 5}
                          y={contPaths.mapY(pt.y) - 6}
                          fill="var(--diagram-emerald)"
                          fontSize={10.5}
                          fontWeight={700}
                        >
                          {pt.label}
                        </text>
                      </g>
                    ))}
                    {pVal >= -3.5 &&
                      pVal <= 4.3 &&
                      Number.isFinite(gammaP) &&
                      gammaP >= -6 &&
                      gammaP <= 10 && (
                        <circle
                          cx={contPaths.mapX(pVal)}
                          cy={contPaths.mapY(gammaP)}
                          r={5}
                          fill="var(--diagram-amber)"
                        />
                      )}
                  </g>
                  <text x={w / 2} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    Simple poles at non-positive integers (dashed); factorial integers highlighted in green
                  </text>
                </>
              ) : (
                <>
                  <line
                    x1={padL}
                    y1={intData.mapY(0)}
                    x2={w - padR}
                    y2={intData.mapY(0)}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <line
                    x1={intData.mapX(0)}
                    y1={padT}
                    x2={intData.mapX(0)}
                    y2={h - padB}
                    stroke="var(--diagram-faint)"
                    strokeWidth={1.2}
                  />
                  <g clipPath="url(#sp1-clip)">
                    <path d={intData.areaPath} fill="var(--diagram-blue)" fillOpacity={0.14} />
                    <path d={intData.linePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    {pVal > 1 && (
                      <>
                        <line
                          x1={intData.mapX(intData.peakT)}
                          y1={padT}
                          x2={intData.mapX(intData.peakT)}
                          y2={intData.mapY(0)}
                          stroke="var(--diagram-amber)"
                          strokeWidth={1.4}
                          strokeDasharray="4 4"
                        />
                        <text
                          x={intData.mapX(intData.peakT) + 6}
                          y={padT + 14}
                          fill="var(--diagram-amber)"
                          fontSize={11}
                          fontWeight={700}
                        >
                          Peak t = p − 1 = {(pVal - 1).toFixed(2)}
                        </text>
                      </>
                    )}
                  </g>
                  <text x={w / 2} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11}>
                    Shaded integrand area for positive p
                  </text>
                </>
              )}
            </svg>
            {mode === 'integrand' && (
              <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
                Shaded area under <KatexInline tex="t^{p-1}e^{-t}" /> equals{' '}
                <KatexInline
                  tex={`\\Gamma(${pVal.toFixed(2)}) = ${Number.isFinite(gammaP) ? gammaP.toFixed(3) : '\\infty'}`}
                />
              </p>
            )}
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setMode('continuation');
                if (pVal < 0.5) setPVal(2.5);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'continuation'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Analytic Continuation Curve <KatexInline tex="\Gamma(x)" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('integrand');
                if (pVal < 0.5) setPVal(3.0);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'integrand'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Integrand Area <KatexInline tex="t^{p-1}e^{-t}" /> (<KatexInline tex="p > 0" />)
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="sp1-p" className="font-medium text-slate-700 dark:text-slate-200">
                Parameter <KatexInline tex="p" />
              </label>
              <span className="font-semibold tabular-nums">{pVal.toFixed(2)}</span>
            </div>
            <input
              id="sp1-p"
              type="range"
              min={mode === 'continuation' ? -2.5 : 0.4}
              max={4.2}
              step={0.1}
              value={pVal}
              onChange={(e) => setPVal(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {[0.5, 1.5, 2.5, 3.5].map((preset) => (
                <button
                  key={`gp-${preset}`}
                  type="button"
                  onClick={() => setPVal(preset)}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11.5px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <KatexInline tex={`p = ${preset}`} />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

type BetaEllipticMode = 'beta' | 'elliptic';

function SpecBetaEllipticVisual() {
  const [mode, setMode] = useState<BetaEllipticMode>('beta');
  const [pParam, setPParam] = useState(2.5);
  const [qParam, setQParam] = useState(3.5);
  const [ampDeg, setAmpDeg] = useState(90);

  const betaVal =
    (gammaLanczos(pParam) * gammaLanczos(qParam)) / gammaLanczos(pParam + qParam);
  const kMod = Math.sin(((ampDeg * Math.PI) / 180) * 0.5);
  const { K, E } = ellipticKE(kMod);
  const periodRatio = (2 / Math.PI) * K;

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const betaCurve = useMemo(() => {
    const steps = 110;
    const vals: Array<{ x: number; y: number }> = [];
    let maxY = 0.6;
    for (let i = 0; i <= steps; i += 1) {
      const x = 0.008 + (0.984 * i) / steps;
      const pdf =
        (Math.pow(x, pParam - 1) * Math.pow(1 - x, qParam - 1)) / betaVal;
      const clamped = Math.min(6, pdf);
      vals.push({ x, y: clamped });
      if (clamped > maxY) maxY = clamped;
    }
    const yCeil = maxY * 1.15;
    const mapX = (x: number) => padL + x * plotW;
    const mapY = (y: number) => padT + ((yCeil - y) / yCeil) * plotH;
    const pts = vals.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`);
    const areaPts = [
      `M ${mapX(vals[0].x).toFixed(1)} ${mapY(0).toFixed(1)}`,
      ...vals.map((pt) => `L ${mapX(pt.x).toFixed(1)} ${mapY(pt.y).toFixed(1)}`),
      `L ${mapX(vals[vals.length - 1].x).toFixed(1)} ${mapY(0).toFixed(1)} Z`,
    ];
    return { linePath: pts.join(' '), areaPath: areaPts.join(' '), mapX, mapY };
  }, [pParam, qParam, betaVal, plotW, plotH]);

  const ellipCurves = useMemo(() => {
    const steps = 90;
    const maxY = 3.2;
    const mapX = (phi: number) => padL + (phi / (0.5 * Math.PI)) * plotW;
    const mapY = (y: number) => padT + ((maxY - y) / maxY) * plotH;
    const kPts: string[] = [];
    const ePts: string[] = [];
    for (let i = 0; i <= steps; i += 1) {
      const phi = (0.5 * Math.PI * i) / steps;
      const rad = Math.sqrt(Math.max(0.05, 1 - kMod * kMod * Math.sin(phi) * Math.sin(phi)));
      kPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(phi).toFixed(1)} ${mapY(Math.min(maxY, 1 / rad)).toFixed(1)}`);
      ePts.push(`${i === 0 ? 'M' : 'L'} ${mapX(phi).toFixed(1)} ${mapY(rad).toFixed(1)}`);
    }
    return { kPath: kPts.join(' '), ePath: ePts.join(' '), mapX, mapY };
  }, [kMod, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'beta' ? (
              <>
                Normalized Beta Distribution &amp; Euler Beta <KatexInline tex="B(p, q)" />
              </>
            ) : (
              <>
                Complete Elliptic Integrals <KatexInline tex="K(k), E(k)" /> &amp; Nonlinear Pendulum
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'beta' ? (
              <KatexInline tex={`B(${pParam.toFixed(1)}, ${qParam.toFixed(1)}) = ${betaVal.toFixed(4)}`} />
            ) : (
              <>
                <KatexInline tex={`\\dfrac{T}{T_0} = ${periodRatio.toFixed(4)}`} /> (
                <KatexInline tex={`+${((periodRatio - 1) * 100).toFixed(1)}\\%`} />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'beta'
                ? String.raw`B(p,q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)} = ${betaVal.toFixed(4)}, \qquad \mu = \dfrac{p}{p+q} = ${(pParam / (pParam + qParam)).toFixed(3)}`
                : String.raw`k = \sin(\theta_0/2) = ${kMod.toFixed(3)} \implies K(k) = ${K.toFixed(4)}, \quad E(k) = ${E.toFixed(4)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Beta probability density curve or elliptic integral integrands K and E"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'beta' ? (
                <>
                  <line x1={padL} y1={betaCurve.mapY(0)} x2={w - padR} y2={betaCurve.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp2-clip)">
                    <path d={betaCurve.areaPath} fill="var(--diagram-blue)" fillOpacity={0.14} />
                    <path d={betaCurve.linePath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <line
                      x1={betaCurve.mapX(pParam / (pParam + qParam))}
                      y1={padT}
                      x2={betaCurve.mapX(pParam / (pParam + qParam))}
                      y2={betaCurve.mapY(0)}
                      stroke="var(--diagram-emerald)"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={ellipCurves.mapY(0)} x2={w - padR} y2={ellipCurves.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={ellipCurves.mapY(1)} x2={w - padR} y2={ellipCurves.mapY(1)} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 4" />
                  <g clipPath="url(#sp2-clip)">
                    <path d={ellipCurves.kPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.4} />
                    <path d={ellipCurves.ePath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    <text x={padL + plotW - 145} y={padT + 18} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>
                      K integrand: (1 − k²sin²φ)^(-½)
                    </text>
                    <text x={padL + plotW - 145} y={ellipCurves.mapY(0.55)} fill="var(--diagram-emerald)" fontSize={11.5} fontWeight={700}>
                      E integrand: (1 − k²sin²φ)^(+½)
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'beta' ? (
                <>
                  Normalized Beta density <KatexInline tex="\dfrac{x^{p-1}(1-x)^{q-1}}{B(p,q)}" /> on{' '}
                  <KatexInline tex="[0, 1]" /> with mean <KatexInline tex="\mu = \dfrac{p}{p+q}" />
                </>
              ) : (
                <>
                  Integrands over <KatexInline tex="\phi \in [0, \pi/2]" /> for amplitude{' '}
                  <KatexInline tex={`\\theta_0 = ${ampDeg}^\\circ`} /> (
                  <KatexInline tex={`k = ${kMod.toFixed(3)}`} />)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('beta')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'beta'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Euler Beta Function <KatexInline tex="B(p, q)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('elliptic')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'elliptic'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Complete Elliptic <KatexInline tex="K(k)" /> &amp; <KatexInline tex="E(k)" />
            </button>
          </div>

          {mode === 'beta' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp2-p" className="font-medium text-slate-700 dark:text-slate-200">
                    Exponent <KatexInline tex="p" />
                  </label>
                  <span className="font-semibold tabular-nums">{pParam.toFixed(1)}</span>
                </div>
                <input id="sp2-p" type="range" min={0.6} max={5.0} step={0.2} value={pParam} onChange={(e) => setPParam(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp2-q" className="font-medium text-slate-700 dark:text-slate-200">
                    Exponent <KatexInline tex="q" />
                  </label>
                  <span className="font-semibold tabular-nums">{qParam.toFixed(1)}</span>
                </div>
                <input id="sp2-q" type="range" min={0.6} max={5.0} step={0.2} value={qParam} onChange={(e) => setQParam(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp2-amp" className="font-medium text-slate-700 dark:text-slate-200">
                  Pendulum Swing <KatexInline tex="\theta_0" />
                </label>
                <span className="font-semibold tabular-nums">{ampDeg}&deg;</span>
              </div>
              <input id="sp2-amp" type="range" min={5} max={165} step={5} value={ampDeg} onChange={(e) => setAmpDeg(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type ErfMode = 'erf-diffusion' | 'incomplete-gamma';

function SpecErfIncompleteVisual() {
  const [mode, setMode] = useState<ErfMode>('erf-diffusion');
  const [probeX, setProbeX] = useState(1.1);
  const [diffDt, setDiffDt] = useState(0.5);
  const [sOrder, setSOrder] = useState(2.5);
  const [cutX, setCutX] = useState(2.2);

  const erfVal = erfApprox(probeX);
  const erfcVal = 1 - erfVal;

  const gammaTotal = gammaLanczos(sOrder);
  const gammaLow = lowerGammaSimp(sOrder, cutX);
  const gammaUp = Math.max(0, gammaTotal - gammaLow);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const erfPaths = useMemo(() => {
    const xMax = 3.0;
    const mapX = (x: number) => padL + (x / xMax) * plotW;
    const mapY = (y: number) => padT + ((1.1 - y) / 1.15) * plotH;
    const erfP: string[] = [];
    const erfcP: string[] = [];
    const cP: string[] = [];
    const sigma = 2 * Math.sqrt(diffDt);
    for (let i = 0; i <= 100; i += 1) {
      const x = (xMax * i) / 100;
      const e = erfApprox(x);
      erfP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(e).toFixed(1)}`);
      erfcP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(1 - e).toFixed(1)}`);
      cP.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(1 - erfApprox(x / sigma)).toFixed(1)}`);
    }
    return { erfP: erfP.join(' '), erfcP: erfcP.join(' '), cP: cP.join(' '), mapX, mapY };
  }, [diffDt, plotW, plotH]);

  const incData = useMemo(() => {
    const tMax = 10;
    const peakT = Math.max(0.01, sOrder - 1);
    const peakVal = sOrder <= 1 ? 1.8 : Math.pow(peakT, sOrder - 1) * Math.exp(-peakT);
    const yMax = Math.max(0.4, peakVal * 1.18);
    const mapX = (t: number) => padL + (t / tMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / yMax) * plotH;

    const linePts: string[] = [];
    const lowArea: string[] = [`M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)}`];
    const upArea: string[] = [`M ${mapX(cutX).toFixed(1)} ${mapY(0).toFixed(1)}`];

    for (let i = 0; i <= 120; i += 1) {
      const t = (tMax * i) / 120;
      const v = t === 0 ? (sOrder > 1 ? 0 : yMax) : Math.min(yMax * 1.05, Math.pow(t, sOrder - 1) * Math.exp(-t));
      const sx = mapX(t).toFixed(1);
      const sy = mapY(v).toFixed(1);
      linePts.push(`${i === 0 ? 'M' : 'L'} ${sx} ${sy}`);
      if (t <= cutX) {
        lowArea.push(`L ${sx} ${sy}`);
      }
      if (t >= cutX) {
        upArea.push(`L ${sx} ${sy}`);
      }
    }
    const cutVal = Math.min(yMax * 1.05, Math.pow(cutX, sOrder - 1) * Math.exp(-cutX));
    lowArea.push(`L ${mapX(cutX).toFixed(1)} ${mapY(cutVal).toFixed(1)}`, `L ${mapX(cutX).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    upArea.push(`L ${mapX(tMax).toFixed(1)} ${mapY(0).toFixed(1)} Z`);
    return { linePath: linePts.join(' '), lowArea: lowArea.join(' '), upArea: upArea.join(' '), mapX, mapY };
  }, [sOrder, cutX, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'erf-diffusion' ? (
              <>
                Error Function <KatexInline tex="\operatorname{erf}(x), \operatorname{erfc}(x)" /> &amp;
                Fickian Diffusion
              </>
            ) : (
              <>
                Lower <KatexInline tex="\gamma(s, x)" /> vs. Upper Tail{' '}
                <KatexInline tex="\Gamma(s, x)" />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'erf-diffusion' ? (
              <KatexInline
                tex={`\\operatorname{erf}(${probeX.toFixed(2)}) = ${erfVal.toFixed(4)} \\;|\\; \\operatorname{erfc} = ${erfcVal.toFixed(4)}`}
              />
            ) : (
              <>
                Tail <KatexInline tex={`\\dfrac{\\Gamma(s,x)}{\\Gamma(s)} = ${((gammaUp / gammaTotal) * 100).toFixed(1)}\\%`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'erf-diffusion'
                ? String.raw`\operatorname{erf}(${probeX.toFixed(2)}) + \operatorname{erfc}(${probeX.toFixed(2)}) = 1, \qquad c(x,t)/c_0 = \operatorname{erfc}\!\left(\dfrac{x}{\sqrt{4Dt}}\right)`
                : String.raw`\gamma(${sOrder.toFixed(1)}, ${cutX.toFixed(1)}) = ${gammaLow.toFixed(3)}, \quad \Gamma(${sOrder.toFixed(1)}, ${cutX.toFixed(1)}) = ${gammaUp.toFixed(3)} \quad (\text{Sum } = ${gammaTotal.toFixed(3)})`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Error function curves or incomplete Gamma split into lower and upper shaded integrals"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp3-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'erf-diffusion' ? (
                <>
                  <line x1={padL} y1={erfPaths.mapY(0)} x2={w - padR} y2={erfPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={erfPaths.mapY(1)} x2={w - padR} y2={erfPaths.mapY(1)} stroke="var(--diagram-faint)" strokeWidth={1.1} strokeDasharray="4 4" />
                  <g clipPath="url(#sp3-clip)">
                    <path d={erfPaths.erfP} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <path d={erfPaths.erfcP} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="5 4" />
                    <path d={erfPaths.cP} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.4} />
                    <circle cx={erfPaths.mapX(probeX)} cy={erfPaths.mapY(erfVal)} r={4.5} fill="var(--diagram-blue)" />
                    <circle cx={erfPaths.mapX(probeX)} cy={erfPaths.mapY(erfcVal)} r={4.5} fill="var(--diagram-amber)" />
                    <text x={padL + 12} y={erfPaths.mapY(1) - 6} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>erf(x) → 1</text>
                    <text x={w - padR - 140} y={padT + 20} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>c(x,t)/c₀ = erfc(x/√(4Dt))</text>
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={incData.mapY(0)} x2={w - padR} y2={incData.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp3-clip)">
                    <path d={incData.lowArea} fill="var(--diagram-blue)" fillOpacity={0.22} />
                    <path d={incData.upArea} fill="var(--diagram-amber)" fillOpacity={0.28} />
                    <path d={incData.linePath} fill="none" stroke="var(--diagram-ink)" strokeWidth={2.3} />
                    <line x1={incData.mapX(cutX)} y1={padT} x2={incData.mapX(cutX)} y2={incData.mapY(0)} stroke="var(--diagram-rose)" strokeWidth={1.7} strokeDasharray="4 3" />
                    <text x={incData.mapX(cutX) + 6} y={padT + 16} fill="var(--diagram-rose)" fontSize={11} fontWeight={700}>
                      Cutoff x = {cutX.toFixed(1)}
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'erf-diffusion' ? (
                <>
                  Fick diffusion front (green) broadens as <KatexInline tex="Dt" /> increases while{' '}
                  <KatexInline tex="\operatorname{erf} + \operatorname{erfc} = 1" />
                </>
              ) : (
                <>
                  Lower <KatexInline tex="\gamma(s, x)" /> (blue) <KatexInline tex="+" /> Upper tail{' '}
                  <KatexInline tex="\Gamma(s, x)" /> (amber) <KatexInline tex="= \Gamma(s)" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('erf-diffusion')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'erf-diffusion'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Error Function &amp; Fick Diffusion
            </button>
            <button
              type="button"
              onClick={() => setMode('incomplete-gamma')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'incomplete-gamma'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Incomplete Gamma Split <KatexInline tex="\gamma(s, x) + \Gamma(s, x)" />
            </button>
          </div>

          {mode === 'erf-diffusion' ? (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-x" className="font-medium text-slate-700 dark:text-slate-200">
                    Probe <KatexInline tex="x" />
                  </label>
                  <span className="font-semibold tabular-nums">{probeX.toFixed(2)}</span>
                </div>
                <input id="sp3-x" type="range" min={0} max={2.8} step={0.05} value={probeX} onChange={(e) => setProbeX(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-dt" className="font-medium text-slate-700 dark:text-slate-200">
                    Diffusion Progress <KatexInline tex="Dt" />
                  </label>
                  <span className="font-semibold tabular-nums">{diffDt.toFixed(2)}</span>
                </div>
                <input id="sp3-dt" type="range" min={0.08} max={1.5} step={0.04} value={diffDt} onChange={(e) => setDiffDt(parseFloat(e.target.value))} className="mt-1 w-full accent-emerald-700 cursor-pointer dark:accent-emerald-400" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-s" className="font-medium text-slate-700 dark:text-slate-200">
                    Order <KatexInline tex="s" />
                  </label>
                  <span className="font-semibold tabular-nums">{sOrder.toFixed(1)}</span>
                </div>
                <input id="sp3-s" type="range" min={1.0} max={4.5} step={0.25} value={sOrder} onChange={(e) => setSOrder(parseFloat(e.target.value))} className="mt-1 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="sp3-cut" className="font-medium text-slate-700 dark:text-slate-200">
                    Threshold <KatexInline tex="x" />
                  </label>
                  <span className="font-semibold tabular-nums">{cutX.toFixed(1)}</span>
                </div>
                <input id="sp3-cut" type="range" min={0.2} max={7.0} step={0.2} value={cutX} onChange={(e) => setCutX(parseFloat(e.target.value))} className="mt-1 w-full accent-amber-600 cursor-pointer dark:accent-amber-400" />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type StirlingMode = 'laplace' | 'bose-fermi';

function SpecStirlingLaplaceVisual() {
  const [mode, setMode] = useState<StirlingMode>('laplace');
  const [nVal, setNVal] = useState(8);
  const [sOrder, setSOrder] = useState(4);

  const lnExact = Math.log(gammaLanczos(nVal + 1));
  const lnCrude = nVal * Math.log(nVal) - nVal;
  const lnStirling = lnCrude + 0.5 * Math.log(2 * Math.PI * nVal);
  const relErrPct = (Math.abs(lnExact - lnStirling) / Math.max(1e-9, lnExact)) * 100;

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 22;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const laplacePaths = useMemo(() => {
    const tMin = Math.max(0.01, nVal - 3.8 * Math.sqrt(nVal));
    const tMax = nVal + 3.8 * Math.sqrt(nVal);
    const mapX = (t: number) => padL + ((t - tMin) / (tMax - tMin)) * plotW;
    const mapY = (y: number) => padT + ((1.12 - y) / 1.16) * plotH;
    const exactPts: string[] = [];
    const gaussPts: string[] = [];
    for (let i = 0; i <= 110; i += 1) {
      const t = tMin + ((tMax - tMin) * i) / 110;
      const logRatio = nVal * Math.log(t / nVal) - (t - nVal);
      const exactY = Math.exp(logRatio);
      const gaussY = Math.exp(-((t - nVal) * (t - nVal)) / (2 * nVal));
      exactPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(t).toFixed(1)} ${mapY(exactY).toFixed(1)}`);
      gaussPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(t).toFixed(1)} ${mapY(gaussY).toFixed(1)}`);
    }
    return { exactPath: exactPts.join(' '), gaussPath: gaussPts.join(' '), mapX, mapY };
  }, [nVal, plotW, plotH]);

  const planckPaths = useMemo(() => {
    const xMax = 10;
    const steps = 110;
    const boseVals: number[] = [];
    const fermiVals: number[] = [];
    let maxY = 0.5;
    for (let i = 0; i <= steps; i += 1) {
      const x = 0.05 + ((xMax - 0.05) * i) / steps;
      const b = Math.pow(x, sOrder - 1) / (Math.exp(x) - 1);
      const f = Math.pow(x, sOrder - 1) / (Math.exp(x) + 1);
      boseVals.push(b);
      fermiVals.push(f);
      if (b > maxY) maxY = b;
    }
    const yCeil = maxY * 1.15;
    const mapX = (i: number) => padL + (i / steps) * plotW;
    const mapY = (y: number) => padT + ((yCeil - y) / yCeil) * plotH;
    const bPath = boseVals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' ');
    const fPath = fermiVals.map((v, i) => `${i === 0 ? 'M' : 'L'} ${mapX(i).toFixed(1)} ${mapY(v).toFixed(1)}`).join(' ');
    return { bPath, fPath, mapY };
  }, [sOrder, plotW, plotH]);

  const zetaValues: Record<number, string> = {
    2: String.raw`\Gamma(2)\zeta(2) = \dfrac{\pi^2}{6} \approx 1.6449`,
    3: String.raw`\Gamma(3)\zeta(3) = 2\zeta(3) \approx 2.4041`,
    4: String.raw`\Gamma(4)\zeta(4) = \dfrac{\pi^4}{15} \approx 6.4939`,
    5: String.raw`\Gamma(5)\zeta(5) = 24\zeta(5) \approx 24.886`,
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'laplace'
              ? "Laplace's Gaussian Peak & Stirling Approximation"
              : 'Bose–Einstein & Fermi–Dirac Integrals'}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'laplace' ? (
              <>
                <KatexInline tex={`\\ln(${nVal}!) = ${lnExact.toFixed(3)}`} /> | Stirling err ={' '}
                <KatexInline tex={`${relErrPct.toFixed(3)}\\%`} />
              </>
            ) : (
              <>
                Order <KatexInline tex={`s = ${sOrder}`} />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'laplace'
                ? String.raw`\ln(${nVal}!) = ${lnExact.toFixed(3)}, \quad N\ln N - N = ${lnCrude.toFixed(3)}, \quad + \dfrac{1}{2}\ln(2\pi N) = ${lnStirling.toFixed(3)}`
                : String.raw`\int_0^\infty \dfrac{x^{${sOrder - 1}}}{e^x - 1}\,dx = ${zetaValues[sOrder]}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Laplace Gaussian saddle approximation to the factorial integral or Bose and Fermi integrands"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="sp4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>

              {mode === 'laplace' ? (
                <>
                  <line x1={padL} y1={laplacePaths.mapY(0)} x2={w - padR} y2={laplacePaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp4-clip)">
                    <path d={laplacePaths.exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                    <path d={laplacePaths.gaussPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2.2} strokeDasharray="6 4" />
                    <line x1={laplacePaths.mapX(nVal)} y1={padT} x2={laplacePaths.mapX(nVal)} y2={laplacePaths.mapY(0)} stroke="var(--diagram-emerald)" strokeWidth={1.3} strokeDasharray="3 4" />
                    <text x={laplacePaths.mapX(nVal) + 8} y={padT + 18} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>Exact (t/N)^N e^(-(t-N))</text>
                    <text x={laplacePaths.mapX(nVal) + 8} y={padT + 34} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>Gaussian e^(-(t-N)²/2N)</text>
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={planckPaths.mapY(0)} x2={w - padR} y2={planckPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#sp4-clip)">
                    <path d={planckPaths.bPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.5} />
                    <path d={planckPaths.fPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <text x={w - padR - 140} y={padT + 20} fill="var(--diagram-rose)" fontSize={11.5} fontWeight={700}>
                      Bose: x^(s−1) / (e^x − 1)
                    </text>
                    <text x={w - padR - 140} y={padT + 38} fill="var(--diagram-blue)" fontSize={11.5} fontWeight={700}>
                      Fermi: x^(s−1) / (e^x + 1)
                    </text>
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'laplace' ? (
                <>
                  As <KatexInline tex="N" /> grows, the skewed Gamma integrand sharpens into a
                  symmetric Gaussian around <KatexInline tex="t = N" />
                </>
              ) : (
                <>
                  Bose ratio to Fermi integral equals{' '}
                  <KatexInline tex="\dfrac{1}{1 - 2^{1-s}} = \dfrac{\Gamma(s)\zeta(s)}{(1 - 2^{1-s})\Gamma(s)\zeta(s)}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('laplace')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'laplace'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Laplace Peak &amp; Stirling <KatexInline tex="\ln(N!)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('bose-fermi')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bose-fermi'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Bose &amp; Fermi Polylog Integrals
            </button>
          </div>

          {mode === 'laplace' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp4-n" className="font-medium text-slate-700 dark:text-slate-200">
                  Integer <KatexInline tex="N" />
                </label>
                <span className="font-semibold tabular-nums">{nVal}</span>
              </div>
              <input id="sp4-n" type="range" min={2} max={40} step={1} value={nVal} onChange={(e) => setNVal(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400" />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="sp4-s" className="font-medium text-slate-700 dark:text-slate-200">
                  Integer Order <KatexInline tex="s" />
                </label>
                <span className="font-semibold tabular-nums">{sOrder}</span>
              </div>
              <input id="sp4-s" type="range" min={2} max={5} step={1} value={sOrder} onChange={(e) => setSOrder(parseInt(e.target.value, 10))} className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function evalHermitePoly(n: number, x: number): number {
  if (n === 0) return 1;
  if (n === 1) return 2 * x;
  let h0 = 1;
  let h1 = 2 * x;
  for (let k = 1; k < n; k += 1) {
    const hNext = 2 * x * h1 - 2 * k * h0;
    h0 = h1;
    h1 = hNext;
  }
  return h1;
}

function evalHermiteSeriesQHO(x: number, nu: number, parity: number): number {
  let sum = 0;
  let term = parity === 0 ? 1 : x;
  let k = parity;
  sum += term;
  for (let step = 0; step < 18; step += 1) {
    term *= (2 * (k - nu) * x * x) / ((k + 2) * (k + 1));
    sum += term;
    k += 2;
  }
  return sum * Math.exp(-0.5 * x * x);
}

function SeriesFrobeniusHermiteVisual() {
  const [nLevel, setNLevel] = useState(2);
  const [detune, setDetune] = useState(0);

  const eps = 2 * nLevel + 1 + detune;
  const nu = nLevel + 0.5 * detune;
  const parity = nLevel % 2;
  const isQuantized = Math.abs(detune) < 1e-6;

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = -3.8;
  const xMax = 3.8;
  const yMin = -1.35;
  const yMax = 1.35;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { exactPath, detunedPath, turningX } = useMemo(() => {
    const fact = (m: number) => {
      let r = 1;
      for (let i = 2; i <= m; i += 1) r *= i;
      return r;
    };
    const normN = 1 / Math.sqrt(Math.sqrt(Math.PI) * Math.pow(2, nLevel) * fact(nLevel));
    const scaleDetuned = evalHermiteSeriesQHO(0.25, nu, parity);
    const exactAt025 = normN * evalHermitePoly(nLevel, 0.25) * Math.exp(-0.5 * 0.25 * 0.25);
    const matchFactor = Math.abs(scaleDetuned) > 1e-6 ? exactAt025 / scaleDetuned : normN;

    const ex: string[] = [];
    const dt: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      const psiExact = normN * evalHermitePoly(nLevel, x) * Math.exp(-0.5 * x * x);
      const psiTrial = matchFactor * evalHermiteSeriesQHO(x, nu, parity);
      ex.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(psiExact).toFixed(1)}`);
      const clamped = Math.max(-2.6, Math.min(2.6, psiTrial));
      dt.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(clamped).toFixed(1)}`);
    }
    return {
      exactPath: ex.join(' '),
      detunedPath: dt.join(' '),
      turningX: Math.sqrt(Math.max(0.1, eps)),
    };
  }, [nLevel, nu, parity, eps]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Hermite Truncation &amp; QHO Quantization
          </p>
          <span
            className={`text-[13px] font-semibold tabular-nums ${
              isQuantized
                ? 'text-emerald-700 dark:text-emerald-400'
                : 'text-rose-700 dark:text-rose-400'
            }`}
          >
            {isQuantized ? (
              <>
                Quantized (<KatexInline tex={`\\nu = ${nLevel} \\in \\mathbb{Z}_{\\ge 0}`} />) · Finite Norm
              </>
            ) : (
              <>
                Non-Integer <KatexInline tex={`\\nu = ${nu.toFixed(2)}`} /> · Tail Diverges (<KatexInline tex="e^{+x^2/2}" />)
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\varepsilon = ${eps.toFixed(2)}, \quad \nu = \dfrac{\varepsilon - 1}{2} = ${nu.toFixed(2)}, \quad a_{k+2} = \dfrac{2(k - \nu)}{(k+2)(k+1)}a_k`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Quantum harmonic oscillator Hermite eigenstate versus detuned non-terminating power series showing Gaussian tail divergence"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#ser1-clip)">
                <line x1={mapX(-turningX)} y1={padT} x2={mapX(-turningX)} y2={h - padB} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <line x1={mapX(turningX)} y1={padT} x2={mapX(turningX)} y2={h - padB} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                {!isQuantized && (
                  <path d={detunedPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.3} strokeDasharray="6 4" />
                )}
              </g>
              <text x={mapX(turningX) + 5} y={padT + 14} fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                Turning pts ±√ε
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Quantized <KatexInline tex={`\\psi_${nLevel}(x)`} /> (blue) decays to <KatexInline tex="0" />; detuning{' '}
              <KatexInline tex="\Delta\varepsilon \neq 0" /> prevents truncation so the series explodes in the tails (dashed rose)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <p className="mb-1.5 text-[12px] font-semibold text-slate-700 dark:text-slate-200">
              Vibrational Level <KatexInline tex="n" />
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {[0, 1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setNLevel(n)}
                  className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    nLevel === n
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`n=${n}`} />
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ser1-detune" className="font-medium text-slate-700 dark:text-slate-200">
                Energy Detuning <KatexInline tex="\Delta\varepsilon" />
              </label>
              <span className="font-semibold tabular-nums">
                {detune >= 0 ? '+' : ''}
                {detune.toFixed(2)}
              </span>
            </div>
            <input
              id="ser1-detune"
              type="range"
              min={-0.36}
              max={0.36}
              step={0.02}
              value={detune}
              onChange={(e) => setDetune(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-rose-600 cursor-pointer dark:accent-rose-400"
            />
            <button
              type="button"
              onClick={() => setDetune(0)}
              className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[12px] font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Snap to Quantized <KatexInline tex={`\\varepsilon = ${2 * nLevel + 1}`} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type FrobeniusCaseMode = 'case1' | 'case2' | 'case3-centrifugal';

function evalJ0(x: number): number {
  let sum = 1;
  let term = 1;
  for (let m = 1; m <= 14; m += 1) {
    term *= (-x * x) / (4 * m * m);
    sum += term;
  }
  return sum;
}

function evalY0Approx(x: number): number {
  let h = 0;
  let term = 1;
  let sumH = 0;
  for (let m = 1; m <= 14; m += 1) {
    h += 1 / m;
    term *= (-x * x) / (4 * m * m);
    sumH += term * h;
  }
  const j0 = evalJ0(x);
  return (2 / Math.PI) * ((Math.log(0.5 * x) + 0.5772156649) * j0 - sumH);
}

function SeriesFrobeniusIndicialVisual() {
  const [caseMode, setCaseMode] = useState<FrobeniusCaseMode>('case1');
  const [lQuantum, setLQuantum] = useState(1);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = 0.04;
  const xMax = 2.6;
  const yMin = -2.2;
  const yMax = 3.2;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { y1Path, y2Path, eqTex, noteTex } = useMemo(() => {
    const p1: string[] = [];
    const p2: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      let v1 = 0;
      let v2 = 0;
      if (caseMode === 'case1') {
        v1 = Math.sqrt(x) * (1 + x / 6 - (x * x) / 120 + Math.pow(x, 3) / 5040);
        v2 = 1 + x;
      } else if (caseMode === 'case2') {
        v1 = evalJ0(x * 2);
        v2 = evalY0Approx(x * 2);
      } else {
        v1 = Math.pow(x * 0.7, lQuantum);
        v2 = 0.35 * Math.pow(x, -lQuantum - 1);
      }
      const c1 = Math.max(yMin - 0.3, Math.min(yMax + 0.3, v1));
      const c2 = Math.max(yMin - 0.3, Math.min(yMax + 0.3, v2));
      p1.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(c1).toFixed(1)}`);
      p2.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(c2).toFixed(1)}`);
    }

    if (caseMode === 'case1') {
      return {
        y1Path: p1.join(' '),
        y2Path: p2.join(' '),
        eqTex: String.raw`r\left(r - \dfrac{1}{2}\right) = 0 \implies r_1 = \dfrac{1}{2},\;\; r_2 = 0 \quad (r_1 - r_2 \notin \mathbb{Z})`,
        noteTex: String.raw`\text{Both } y_1 \sim x^{1/2} \text{ (blue) and } y_2 = 1 + x \text{ (rose) are log-free}`,
      };
    }
    if (caseMode === 'case2') {
      return {
        y1Path: p1.join(' '),
        y2Path: p2.join(' '),
        eqTex: String.raw`r^2 = 0 \implies r_1 = r_2 = 0 \quad \Longrightarrow \quad Y_0(x) \sim \dfrac{2}{\pi}J_0(x)\ln x`,
        noteTex: String.raw`\text{Repeated root forces logarithmic singularity in } Y_0 \text{ (rose) at } x \to 0^+`,
      };
    }
    return {
      y1Path: p1.join(' '),
      y2Path: p2.join(' '),
      eqTex: String.raw`(r - ${lQuantum})(r + ${lQuantum + 1}) = 0 \implies r_1 = ${lQuantum},\;\; r_2 = -${lQuantum + 1}`,
      noteTex: String.raw`\text{Nucleus regularity discards } r^{-${lQuantum + 1}} \text{ (rose) and selects } R \sim r^{${lQuantum}}`,
    };
  }, [caseMode, lQuantum]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Frobenius Indicial Branches (<KatexInline tex="r_1 \ge r_2" />)
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 dark:text-emerald-400">
            <KatexInline tex="y_1(x)" /> Regular · <KatexInline tex="y_2(x)" /> Second Branch
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline tex={eqTex} className="katex-wrap" />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Frobenius regular versus second singular or logarithmic branch behavior near the regular singular point at zero"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#ser2-clip)">
                <path d={y1Path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                <path d={y2Path} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.3} strokeDasharray={caseMode === 'case1' ? undefined : '6 4'} />
              </g>
              <text x={padL + 8} y={h - 10} fill="var(--diagram-muted)" fontSize={11}>
                x = 0 (singular point)
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexInline tex={noteTex} />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['case1', String.raw`Case I: $r_1 - r_2 = \dfrac{1}{2} \notin \mathbb{Z}$`],
                ['case2', String.raw`Case II: $r_1 = r_2 = 0$ ($J_0$ vs $Y_0$)`],
                ['case3-centrifugal', String.raw`Case III: 3D Centrifugal ($\ell, -\ell - 1$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setCaseMode(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  caseMode === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          {caseMode === 'case3-centrifugal' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ser2-l" className="font-medium text-slate-700 dark:text-slate-200">
                  Angular Momentum <KatexInline tex="\ell" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`\\ell = ${lQuantum}`} />
                </span>
              </div>
              <input
                id="ser2-l"
                type="range"
                min={0}
                max={3}
                step={1}
                value={lQuantum}
                onChange={(e) => setLQuantum(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type LegendreViewMode = 'legendre-poly' | 'spherical-harmonic';

function evalLegendreP(l: number, x: number): number {
  if (l === 0) return 1;
  if (l === 1) return x;
  let p0 = 1;
  let p1 = x;
  for (let k = 1; k < l; k += 1) {
    const pNext = ((2 * k + 1) * x * p1 - k * p0) / (k + 1);
    p0 = p1;
    p1 = pNext;
  }
  return p1;
}

function evalRealYlmTheta(l: number, mAbs: number, theta: number): number {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  if (l === 0) return Math.sqrt(1 / (4 * Math.PI));
  if (l === 1) {
    return mAbs === 0 ? Math.sqrt(3 / (4 * Math.PI)) * c : -Math.sqrt(3 / (8 * Math.PI)) * s;
  }
  if (l === 2) {
    if (mAbs === 0) return Math.sqrt(5 / (16 * Math.PI)) * (3 * c * c - 1);
    if (mAbs === 1) return -Math.sqrt(15 / (8 * Math.PI)) * s * c;
    return Math.sqrt(15 / (32 * Math.PI)) * s * s;
  }
  if (mAbs === 0) return Math.sqrt(7 / (16 * Math.PI)) * (5 * c * c * c - 3 * c);
  if (mAbs === 1) return -Math.sqrt(21 / (64 * Math.PI)) * s * (5 * c * c - 1);
  if (mAbs === 2) return Math.sqrt(105 / (32 * Math.PI)) * s * s * c;
  return -Math.sqrt(35 / (64 * Math.PI)) * s * s * s;
}

function SeriesLegendreHarmonicsVisual() {
  const [viewMode, setViewMode] = useState<LegendreViewMode>('spherical-harmonic');
  const [lDeg, setLDeg] = useState(2);
  const [mAbs, setMAbs] = useState(0);

  const safeM = Math.min(mAbs, lDeg);
  const w = 640;
  const h = 290;

  const polyPaths = useMemo(() => {
    const padL = 48;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const mapX = (x: number) => padL + ((x + 1) / 2) * plotW;
    const mapY = (y: number) => padT + ((1.22 - y) / 2.44) * plotH;
    const pts: string[] = [];
    for (let i = 0; i <= 140; i += 1) {
      const x = -1 + (2 * i) / 140;
      const y = evalLegendreP(lDeg, x);
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
    }
    return { path: pts.join(' '), mapX, mapY };
  }, [lDeg]);

  const polarLobes = useMemo(() => {
    const cx = 320;
    const cy = 146;
    let maxVal = 0.05;
    const samples = 240;
    const raw: Array<{ theta: number; val: number }> = [];
    for (let i = 0; i <= samples; i += 1) {
      const th = (2 * Math.PI * i) / samples;
      const v = evalRealYlmTheta(lDeg, safeM, th);
      raw.push({ theta: th, val: v });
      maxVal = Math.max(maxVal, Math.abs(v));
    }
    const scale = 112 / maxVal;
    const posPts: string[] = [];
    const negPts: string[] = [];
    for (let i = 0; i <= samples; i += 1) {
      const { theta, val } = raw[i];
      const rPos = val >= 0 ? val * scale : 0;
      const rNeg = val < 0 ? -val * scale : 0;
      const xP = cx + rPos * Math.sin(theta);
      const yP = cy - rPos * Math.cos(theta);
      const xN = cx + rNeg * Math.sin(theta);
      const yN = cy - rNeg * Math.cos(theta);
      posPts.push(`${i === 0 ? 'M' : 'L'} ${xP.toFixed(1)} ${yP.toFixed(1)}`);
      negPts.push(`${i === 0 ? 'M' : 'L'} ${xN.toFixed(1)} ${yN.toFixed(1)}`);
    }
    return { posPath: posPts.join(' ') + ' Z', negPath: negPts.join(' ') + ' Z', cx, cy };
  }, [lDeg, safeM]);

  const polyTexMap: Record<number, string> = {
    0: 'P_0(x) = 1',
    1: 'P_1(x) = x',
    2: String.raw`P_2(x) = \dfrac{1}{2}(3x^2 - 1)`,
    3: String.raw`P_3(x) = \dfrac{1}{2}(5x^3 - 3x)`,
    4: String.raw`P_4(x) = \dfrac{1}{8}(35x^4 - 30x^2 + 3)`,
  };

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {viewMode === 'legendre-poly' ? (
              <>
                Legendre Polynomials <KatexInline tex="P_\ell(x)" />
              </>
            ) : (
              <>
                Spherical Harmonic Polar Lobe <KatexInline tex={`Y_{${lDeg}}^{\\pm ${safeM}}(\\theta, 0)`} />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            <KatexInline tex={`\\hat{L}^2 = ${lDeg * (lDeg + 1)}\\hbar^2`} /> ·{' '}
            <KatexInline tex={`\\ell - |m| = ${lDeg - safeM}`} /> polar nodes
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              viewMode === 'legendre-poly'
                ? `${polyTexMap[lDeg]}, \\qquad \\int_{-1}^{1} \\bigl[P_${lDeg}(x)\\bigr]^2 dx = \\dfrac{2}{${2 * lDeg + 1}}`
                : String.raw`Y_${lDeg}^{${safeM}}(\theta,\phi) \propto P_${lDeg}^{${safeM}}(\cos\theta)\,e^{i(${safeM})\phi}, \qquad \text{orbital type: } ${['s', 'p', 'd', 'f'][lDeg] ?? 'g'}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Legendre polynomials on minus one to one or spherical harmonic angular cross section lobes"
              className="h-auto w-full select-none"
            >
              {viewMode === 'legendre-poly' ? (
                <>
                  <line x1={48} y1={polyPaths.mapY(0)} x2={w - 20} y2={polyPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={polyPaths.mapX(0)} y1={22} x2={polyPaths.mapX(0)} y2={h - 34} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <path d={polyPaths.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.6} />
                  <circle cx={polyPaths.mapX(1)} cy={polyPaths.mapY(1)} r={4.5} fill="var(--diagram-emerald)" />
                  <circle cx={polyPaths.mapX(-1)} cy={polyPaths.mapY(lDeg % 2 === 0 ? 1 : -1)} r={4.5} fill="var(--diagram-emerald)" />
                </>
              ) : (
                <>
                  <line x1={80} y1={polarLobes.cy} x2={560} y2={polarLobes.cy} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                  <line x1={polarLobes.cx} y1={18} x2={polarLobes.cx} y2={h - 18} stroke="var(--diagram-faint)" strokeWidth={1.1} />
                  <path d={polarLobes.posPath} fill="var(--diagram-blue)" fillOpacity={0.22} stroke="var(--diagram-blue)" strokeWidth={2.4} />
                  <path d={polarLobes.negPath} fill="var(--diagram-rose)" fillOpacity={0.22} stroke="var(--diagram-rose)" strokeWidth={2.4} />
                  <text x={polarLobes.cx + 8} y={26} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                    +z (θ = 0)
                  </text>
                  <text x={515} y={polarLobes.cy - 8} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                    eq (θ = π/2)
                  </text>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {viewMode === 'legendre-poly' ? (
                <>
                  Every <KatexInline tex="P_\ell(x)" /> is regular at the poles with <KatexInline tex="P_\ell(1) = 1" /> and{' '}
                  <KatexInline tex="P_\ell(-1) = (-1)^\ell" />
                </>
              ) : (
                <>
                  Polar magnitude slice <KatexInline tex="|Y_\ell^m(\theta,0)|" />: positive phase (blue) vs negative phase (rose)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => {
                setViewMode('spherical-harmonic');
                if (lDeg > 3) setLDeg(3);
              }}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'spherical-harmonic'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Spherical Harmonics <KatexInline tex="Y_\ell^m(\theta,\phi)" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('legendre-poly')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'legendre-poly'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Legendre Polynomials <KatexInline tex="P_\ell(x)" />
            </button>
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ser3-l" className="font-medium text-slate-700 dark:text-slate-200">
                Degree / Angular <KatexInline tex="\ell" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\ell = ${lDeg}`} />
              </span>
            </div>
            <input
              id="ser3-l"
              type="range"
              min={0}
              max={viewMode === 'legendre-poly' ? 4 : 3}
              step={1}
              value={lDeg}
              onChange={(e) => {
                const nextL = parseInt(e.target.value, 10);
                setLDeg(nextL);
                if (mAbs > nextL) setMAbs(nextL);
              }}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>

          {viewMode === 'spherical-harmonic' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="ser3-m" className="font-medium text-slate-700 dark:text-slate-200">
                  Magnetic <KatexInline tex="|m|" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`|m| = ${safeM}`} />
                </span>
              </div>
              <input
                id="ser3-m"
                type="range"
                min={0}
                max={lDeg}
                step={1}
                value={safeM}
                disabled={lDeg === 0}
                onChange={(e) => setMAbs(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-emerald-700 cursor-pointer disabled:opacity-40 dark:accent-emerald-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type LaguerreBesselMode = 'hydrogen-radial' | 'bessel';

function evalAssocLaguerre(q: number, k: number, x: number): number {
  const fact = (m: number) => {
    let r = 1;
    for (let i = 2; i <= m; i += 1) r *= i;
    return r;
  };
  let sum = 0;
  for (let m = 0; m <= q; m += 1) {
    const binom = fact(q + k) / (fact(q - m) * fact(k + m));
    sum += (Math.pow(-1, m) * binom * Math.pow(x, m)) / fact(m);
  }
  return sum;
}

function evalBesselJ(nu: number, x: number): number {
  let sum = 0;
  for (let m = 0; m <= 24; m += 1) {
    let factM = 1;
    for (let i = 2; i <= m; i += 1) factM *= i;
    const term = (Math.pow(-1, m) * Math.pow(0.5 * x, 2 * m + nu)) / (factM * gammaLanczos(m + nu + 1));
    sum += term;
  }
  return sum;
}

function evalBesselY(nu: number, x: number): number {
  if (Math.abs(nu - Math.round(nu)) < 1e-4) {
    const eps = 1e-3;
    const mu = nu + eps;
    return (evalBesselJ(mu, x) * Math.cos(mu * Math.PI) - evalBesselJ(-mu, x)) / Math.sin(mu * Math.PI);
  }
  return (evalBesselJ(nu, x) * Math.cos(nu * Math.PI) - evalBesselJ(-nu, x)) / Math.sin(nu * Math.PI);
}

function SeriesLaguerreBesselVisual() {
  const [mode, setMode] = useState<LaguerreBesselMode>('hydrogen-radial');
  const [orbital, setOrbital] = useState<'1s' | '2s' | '2p' | '3s' | '3p' | '3d'>('3s');
  const [showProb, setShowProb] = useState(true);
  const [besselNu, setBesselNu] = useState<0 | 0.5 | 1 | 2>(0);

  const orbMap: Record<typeof orbital, { n: number; l: number }> = {
    '1s': { n: 1, l: 0 },
    '2s': { n: 2, l: 0 },
    '2p': { n: 2, l: 1 },
    '3s': { n: 3, l: 0 },
    '3p': { n: 3, l: 1 },
    '3d': { n: 3, l: 2 },
  };
  const { n, l } = orbMap[orbital];
  const radialNodes = n - l - 1;
  const meanR = 0.5 * (3 * n * n - l * (l + 1));

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const hydroPaths = useMemo(() => {
    const rMax = n === 1 ? 6 : n === 2 ? 14 : 24;
    const fact = (m: number) => {
      let r = 1;
      for (let i = 2; i <= m; i += 1) r *= i;
      return r;
    };
    const q = n - l - 1;
    const k = 2 * l + 1;
    const pre = Math.sqrt((Math.pow(2 / n, 3) * fact(q)) / (2 * n * fact(n + l)));
    const samples = 160;
    const vals: number[] = [];
    let maxAbs = 0.05;
    for (let i = 0; i <= samples; i += 1) {
      const r = (rMax * i) / samples;
      const rho = (2 * r) / n;
      const Rnl = pre * Math.pow(rho, l) * Math.exp(-0.5 * rho) * evalAssocLaguerre(q, k, rho);
      const y = showProb ? r * r * Rnl * Rnl : Rnl;
      vals.push(y);
      maxAbs = Math.max(maxAbs, Math.abs(y));
    }
    const yMin = showProb ? -0.06 * maxAbs : -1.1 * maxAbs;
    const yMax = 1.15 * maxAbs;
    const mapX = (r: number) => padL + (r / rMax) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;
    const pts: string[] = [];
    for (let i = 0; i <= samples; i += 1) {
      const r = (rMax * i) / samples;
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(r).toFixed(1)} ${mapY(vals[i]).toFixed(1)}`);
    }
    return { path: pts.join(' '), mapX, mapY, rMax };
  }, [n, l, showProb, plotW, plotH]);

  const besselPaths = useMemo(() => {
    const xMax = 11.5;
    const mapX = (x: number) => padL + (x / xMax) * plotW;
    const mapY = (y: number) => padT + ((1.2 - y) / 2.4) * plotH;
    const jPts: string[] = [];
    const yPts: string[] = [];
    for (let i = 0; i <= 160; i += 1) {
      const x = 0.08 + ((xMax - 0.08) * i) / 160;
      const jv = evalBesselJ(besselNu, x);
      const yv = Math.max(-1.4, Math.min(1.4, evalBesselY(besselNu, x)));
      jPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(jv).toFixed(1)}`);
      yPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(yv).toFixed(1)}`);
    }
    return { jPath: jPts.join(' '), yPath: yPts.join(' '), mapX, mapY };
  }, [besselNu, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph ·{' '}
            {mode === 'hydrogen-radial' ? (
              <>
                Hydrogenic Laguerre Orbital <KatexInline tex={orbital} />
              </>
            ) : (
              <>
                Cylindrical Bessel Functions <KatexInline tex={`J_{${besselNu}}(x),\\; Y_{${besselNu}}(x)`} />
              </>
            )}
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            {mode === 'hydrogen-radial' ? (
              <>
                <KatexInline tex={`n - \\ell - 1 = ${radialNodes}`} /> radial nodes ·{' '}
                <KatexInline tex={`\\langle r \\rangle = ${meanR.toFixed(1)}\\,a_0`} />
              </>
            ) : (
              <>
                Regular <KatexInline tex="J_\nu(x)" /> vs Singular <KatexInline tex="Y_\nu(x)" />
              </>
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'hydrogen-radial'
                ? String.raw`R_{${n}${l}}(r) \propto \rho^{${l}} e^{-\rho/2} L_{${radialNodes}}^{${2 * l + 1}}(\rho), \qquad \rho = \dfrac{2r}{${n}a_0}`
                : String.raw`x^2 y'' + x y' + \bigl(x^2 - (${besselNu})^2\bigr)y = 0`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Hydrogen radial Laguerre wavefunctions and probability densities or Bessel functions J and Y"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              {mode === 'hydrogen-radial' ? (
                <>
                  <line x1={padL} y1={hydroPaths.mapY(0)} x2={w - padR} y2={hydroPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#ser4-clip)">
                    <line x1={hydroPaths.mapX(meanR)} y1={padT} x2={hydroPaths.mapX(meanR)} y2={hydroPaths.mapY(0)} stroke="var(--diagram-amber)" strokeWidth={1.4} strokeDasharray="4 4" />
                    <path d={hydroPaths.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                  </g>
                  <text x={hydroPaths.mapX(meanR) + 5} y={padT + 15} fill="var(--diagram-amber)" fontSize={11} fontWeight={700}>
                    ⟨r⟩ = {meanR.toFixed(1)} a₀
                  </text>
                </>
              ) : (
                <>
                  <line x1={padL} y1={besselPaths.mapY(0)} x2={w - padR} y2={besselPaths.mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#ser4-clip)">
                    <path d={besselPaths.jPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                    <path d={besselPaths.yPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.2} strokeDasharray="6 4" />
                  </g>
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'hydrogen-radial' ? (
                <>
                  {showProb ? <KatexInline tex="r^2 |R_{n\ell}(r)|^2" /> : <KatexInline tex="R_{n\ell}(r)" />} vs{' '}
                  <KatexInline tex="r/a_0" /> with <KatexInline tex={`${radialNodes}`} /> finite radial node(s)
                </>
              ) : (
                <>
                  Regular <KatexInline tex={`J_{${besselNu}}(x)`} /> (blue) vs singular Neumann{' '}
                  <KatexInline tex={`Y_{${besselNu}}(x)`} /> (dashed rose) on <KatexInline tex="(0, 11.5]" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('hydrogen-radial')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'hydrogen-radial'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Hydrogenic Radial Orbitals <KatexInline tex="R_{n\ell}(r)" />
            </button>
            <button
              type="button"
              onClick={() => setMode('bessel')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bessel'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              Bessel Functions <KatexInline tex="J_\nu(x), Y_\nu(x)" />
            </button>
          </div>

          {mode === 'hydrogen-radial' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-3 gap-1.5">
                {(['1s', '2s', '2p', '3s', '3p', '3d'] as const).map((orb) => (
                  <button
                    key={orb}
                    type="button"
                    onClick={() => setOrbital(orb)}
                    className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                      orbital === orb
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <KatexInline tex={orb} />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowProb((p) => !p)}
                className="w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Plot: {showProb ? <KatexInline tex="r^2 |R_{n\ell}(r)|^2" /> : <KatexInline tex="R_{n\ell}(r)" />} (click to toggle)
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              {([0, 0.5, 1, 2] as const).map((nu) => (
                <button
                  key={nu}
                  type="button"
                  onClick={() => setBesselNu(nu)}
                  className={`rounded-lg border px-3 py-2 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    besselNu === nu
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`\\nu = ${nu === 0.5 ? '\\dfrac{1}{2}' : nu}`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

type SLBasisMode = 'legendre-sgn' | 'legendre-abs' | 'hermite-abs';

function SeriesSturmLiouvilleVisual() {
  const [basisMode, setBasisMode] = useState<SLBasisMode>('legendre-sgn');
  const [maxN, setMaxN] = useState(5);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { exactPath, approxPath, parsevalPct, weightTex } = useMemo(() => {
    const isHermite = basisMode === 'hermite-abs';
    const xMin = isHermite ? -2.8 : -1;
    const xMax = isHermite ? 2.8 : 1;
    const yMin = basisMode === 'legendre-sgn' ? -1.35 : -0.25;
    const yMax = basisMode === 'legendre-sgn' ? 1.35 : isHermite ? 2.9 : 1.25;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

    const targetFn = (x: number) => {
      if (basisMode === 'legendre-sgn') return x >= 0 ? 1 : -1;
      return Math.abs(x);
    };

    // Numerical Gauss-like Riemann quadrature for clean general coefficients
    const quadSteps = 260;
    const coeffs: number[] = [];
    let captured = 0;
    let totalNorm2 = 0;

    if (!isHermite) {
      for (let i = 0; i < quadSteps; i += 1) {
        const x = -1 + ((2 * (i + 0.5)) / quadSteps);
        const fx = targetFn(x);
        totalNorm2 += fx * fx * (2 / quadSteps);
      }
      for (let l = 0; l <= maxN; l += 1) {
        let dot = 0;
        for (let i = 0; i < quadSteps; i += 1) {
          const x = -1 + ((2 * (i + 0.5)) / quadSteps);
          dot += targetFn(x) * evalLegendreP(l, x) * (2 / quadSteps);
        }
        const norm2 = 2 / (2 * l + 1);
        const cl = dot / norm2;
        coeffs.push(cl);
        captured += cl * cl * norm2;
      }
    } else {
      const qMin = -4.2;
      const qMax = 4.2;
      const dq = (qMax - qMin) / quadSteps;
      const fact = (m: number) => {
        let r = 1;
        for (let i = 2; i <= m; i += 1) r *= i;
        return r;
      };
      for (let i = 0; i < quadSteps; i += 1) {
        const x = qMin + (i + 0.5) * dq;
        totalNorm2 += Math.exp(-x * x) * x * x * dq;
      }
      for (let n = 0; n <= maxN; n += 1) {
        let dot = 0;
        for (let i = 0; i < quadSteps; i += 1) {
          const x = qMin + (i + 0.5) * dq;
          dot += Math.exp(-x * x) * Math.abs(x) * evalHermitePoly(n, x) * dq;
        }
        const norm2 = Math.sqrt(Math.PI) * Math.pow(2, n) * fact(n);
        const cn = dot / norm2;
        coeffs.push(cn);
        captured += cn * cn * norm2;
      }
    }

    const exPts: string[] = [];
    const apPts: string[] = [];
    const plotSamples = 160;
    for (let i = 0; i <= plotSamples; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / plotSamples;
      const ex = targetFn(x);
      let ap = 0;
      for (let n = 0; n <= maxN; n += 1) {
        ap += coeffs[n] * (isHermite ? evalHermitePoly(n, x) : evalLegendreP(n, x));
      }
      const cmdEx =
        basisMode === 'legendre-sgn' && i > 0 && Math.abs(ex - targetFn(xMin + ((xMax - xMin) * (i - 1)) / plotSamples)) > 1
          ? 'M'
          : i === 0
          ? 'M'
          : 'L';
      exPts.push(`${cmdEx} ${mapX(x).toFixed(1)} ${mapY(ex).toFixed(1)}`);
      apPts.push(`${i === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(ap).toFixed(1)}`);
    }

    return {
      exactPath: exPts.join(' '),
      approxPath: apPts.join(' '),
      parsevalPct: Math.min(100, (captured / Math.max(1e-9, totalNorm2)) * 100),
      weightTex: isHermite ? String.raw`w(x) = e^{-x^2}` : String.raw`w(x) = 1`,
    };
  }, [basisMode, maxN, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Sturm–Liouville Generalized Fourier Expansion
          </p>
          <span className="text-[13px] font-semibold text-emerald-700 tabular-nums dark:text-emerald-400">
            Parseval Energy Captured: {parsevalPct.toFixed(1)}%
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`S_{${maxN}}(x) = \sum_{n=0}^{${maxN}} c_n y_n(x), \qquad c_n = \dfrac{\langle y_n | f \rangle_w}{\langle y_n | y_n \rangle_w}, \qquad ${weightTex}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Generalized Sturm-Liouville orthogonal polynomial expansion compared against target function"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="ser5-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={padT + plotH * 0.5} x2={w - padR} y2={padT + plotH * 0.5} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <line x1={padL + plotW * 0.5} y1={padT} x2={padL + plotW * 0.5} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.1} />
              <g clipPath="url(#ser5-clip)">
                <path d={exactPath} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={approxPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
              </g>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Target <KatexInline tex="f(x)" /> (dashed gray) vs weighted Sturm–Liouville projection{' '}
              <KatexInline tex={`S_${maxN}(x)`} /> (blue)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['legendre-sgn', String.raw`Legendre $P_\ell(x)$ on $\operatorname{sgn}(x)$`],
                ['legendre-abs', String.raw`Legendre $P_\ell(x)$ on $|x|$`],
                ['hermite-abs', String.raw`Hermite $H_n(x)$ ($w = e^{-x^2}$) on $|x|$`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBasisMode(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  basisMode === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="ser5-n" className="font-medium text-slate-700 dark:text-slate-200">
                Basis Cutoff <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`N = ${maxN}`} />
              </span>
            </div>
            <input
              id="ser5-n"
              type="range"
              min={0}
              max={9}
              step={1}
              value={maxN}
              onChange={(e) => setMaxN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdeCharacteristicsWaveVisual() {
  const [preset, setPreset] = useState<'gaussian-plucked' | 'velocity-kick' | 'fixed-reflection'>(
    'gaussian-plucked',
  );
  const [time, setTime] = useState(0.75);

  const c = 1;
  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const isHalfLine = preset === 'fixed-reflection';
  const xMin = isHalfLine ? 0 : -2.6;
  const xMax = isHalfLine ? 3.2 : 2.6;
  const yMin = -1.15;
  const yMax = 1.15;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { totalPath, rightPath, leftPath } = useMemo(() => {
    const fGauss = (s: number) => Math.exp(-10 * s * s);
    const fOddHalf = (s: number) => {
      if (s >= 0) return Math.exp(-18 * (s - 1.2) * (s - 1.2));
      return -Math.exp(-18 * (-s - 1.2) * (-s - 1.2));
    };

    const tot: string[] = [];
    const rgt: string[] = [];
    const lft: string[] = [];
    const steps = 200;

    for (let i = 0; i <= steps; i += 1) {
      const x = xMin + ((xMax - xMin) * i) / steps;
      let uTotal = 0;
      let uRight = 0;
      let uLeft = 0;

      if (preset === 'gaussian-plucked') {
        uRight = 0.5 * fGauss(x - c * time);
        uLeft = 0.5 * fGauss(x + c * time);
        uTotal = uRight + uLeft;
      } else if (preset === 'fixed-reflection') {
        uRight = 0.5 * fOddHalf(x - c * time);
        uLeft = 0.5 * fOddHalf(x + c * time);
        uTotal = uRight + uLeft;
      } else {
        const a = x - c * time;
        const b = x + c * time;
        const k = Math.sqrt(14);
        uTotal = 0.5 * (Math.sqrt(Math.PI) / (2 * k)) * (erfApprox(k * b) - erfApprox(k * a)) * 1.4;
        uRight = 0;
        uLeft = 0;
      }

      const cmd = i === 0 ? 'M' : 'L';
      tot.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uTotal).toFixed(1)}`);
      rgt.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uRight).toFixed(1)}`);
      lft.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(uLeft).toFixed(1)}`);
    }

    return {
      totalPath: tot.join(' '),
      rightPath: rgt.join(' '),
      leftPath: lft.join(' '),
    };
  }, [preset, time, xMin, xMax]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Characteristics &amp; D&apos;Alembert Wave Splitting
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`c = 1,\\quad ct = ${time.toFixed(2)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              preset === 'velocity-kick'
                ? String.raw`u(x,t) = \dfrac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds \quad (f \equiv 0)`
                : preset === 'fixed-reflection'
                  ? String.raw`u(x,t) = \dfrac{1}{2}\bigl[f_{\text{odd}}(x-ct) + f_{\text{odd}}(x+ct)\bigr],\quad u(0,t) = 0`
                  : String.raw`u(x,t) = \dfrac{1}{2}\bigl[f(x-ct) + f(x+ct)\bigr] \quad (g \equiv 0)`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="1D wave equation D'Alembert solution decomposing into right-moving and left-moving characteristic waves"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde1-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#pde1-clip)">
                {preset !== 'velocity-kick' && (
                  <>
                    <path d={rightPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.8} strokeDasharray="5 4" />
                    <path d={leftPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.8} strokeDasharray="5 4" />
                  </>
                )}
                <path d={totalPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                {isHalfLine && (
                  <circle cx={mapX(0)} cy={mapY(0)} r={5} fill="var(--diagram-rose)" />
                )}
              </g>
              {isHalfLine && (
                <text x={mapX(0) + 8} y={padT + 14} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                  Fixed wall u(0,t)=0
                </text>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {preset === 'velocity-kick' ? (
                <>
                  Total displacement <KatexInline tex="u(x,t)" /> (blue): impulse spreads as a flat plateau inside <KatexInline tex="[x_0 - ct, x_0 + ct]" />
                </>
              ) : (
                <>
                  Total <KatexInline tex="u(x,t)" /> (blue) = right wave{' '}
                  <KatexInline tex="\dfrac{1}{2}f(x-ct)" /> (emerald) + left wave <KatexInline tex="\dfrac{1}{2}f(x+ct)" /> (amber)
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['gaussian-plucked', String.raw`Plucked Gaussian ($g = 0$)`],
                ['velocity-kick', String.raw`Velocity Kick ($f = 0$)`],
                ['fixed-reflection', String.raw`Half-Line Fixed End ($u(0,t)=0$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  setPreset(id);
                  if (id === 'fixed-reflection' && time < 0.8) setTime(1.55);
                }}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  preset === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="pde1-t" className="font-medium text-slate-700 dark:text-slate-200">
                Propagation Time <KatexInline tex="t" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`t = ${time.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="pde1-t"
              type="range"
              min={0}
              max={2.2}
              step={0.05}
              value={time}
              onChange={(e) => setTime(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdeDiffusionCartesianVisual() {
  const [bcPreset, setBcPreset] = useState<'absorbing' | 'unequal-reservoirs' | 'insulated'>('unequal-reservoirs');
  const [tau, setTau] = useState(0.06);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const mapX = (x: number) => padL + x * plotW;
  const mapY = (y: number) => padT + ((1.25 - y) / 1.4) * plotH;

  const { currentPath, steadyPath } = useMemo(() => {
    const evalU = (x: number, dt: number): number => {
      if (bcPreset === 'absorbing') {
        const mode1 = Math.sin(Math.PI * x) * Math.exp(-Math.PI * Math.PI * dt);
        const mode3 = 0.45 * Math.sin(3 * Math.PI * x) * Math.exp(-9 * Math.PI * Math.PI * dt);
        return mode1 + mode3;
      }
      if (bcPreset === 'unequal-reservoirs') {
        const steady = 1 - 0.8 * x;
        let transient = 0;
        for (let n = 1; n <= 35; n += 1) {
          const signN = n % 2 === 0 ? 1 : -1;
          const bn = -(2 / (n * Math.PI)) * (1 + 0.2 * signN);
          transient += bn * Math.sin(n * Math.PI * x) * Math.exp(-n * n * Math.PI * Math.PI * dt);
        }
        return steady + transient;
      }
      return (
        0.55 +
        0.4 * Math.cos(Math.PI * x) * Math.exp(-Math.PI * Math.PI * dt) +
        0.25 * Math.cos(2 * Math.PI * x) * Math.exp(-4 * Math.PI * Math.PI * dt)
      );
    };

    const evalSteady = (x: number): number => {
      if (bcPreset === 'absorbing') return 0;
      if (bcPreset === 'unequal-reservoirs') return 1 - 0.8 * x;
      return 0.55;
    };

    const cur: string[] = [];
    const std: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const x = i / steps;
      const cmd = i === 0 ? 'M' : 'L';
      cur.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(evalU(x, tau)).toFixed(1)}`);
      std.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(evalSteady(x)).toFixed(1)}`);
    }
    return { currentPath: cur.join(' '), steadyPath: std.join(' ') };
  }, [bcPreset, tau]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Diffusion Modes &amp; Boundary-Condition Steady States
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`\\dfrac{Dt}{L^2} = ${tau.toFixed(3)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              bcPreset === 'absorbing'
                ? String.raw`C(0,t)=C(L,t)=0:\quad C(x,t)=\sum_{n=1}^\infty B_n \sin\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
                : bcPreset === 'unequal-reservoirs'
                  ? String.raw`C(0,t)=1,\;C(L,t)=0.2:\quad C(x,t)=C_{\text{ss}}(x)+\sum_{n=1}^\infty B_n\sin\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
                  : String.raw`C_x(0,t)=C_x(L,t)=0:\quad C(x,t)=a_0+\sum_{n=1}^\infty a_n\cos\!\left(\dfrac{n\pi x}{L}\right)e^{-(n\pi/L)^2 Dt}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="1D Fick diffusion concentration profile relaxing toward its steady state"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde2-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(0)} y1={padT} x2={mapX(0)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={mapX(1)} y1={padT} x2={mapX(1)} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <g clipPath="url(#pde2-clip)">
                <path d={steadyPath} fill="none" stroke="var(--diagram-amber)" strokeWidth={2} strokeDasharray="6 4" />
                <path d={currentPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
              </g>
              <text x={mapX(0) + 4} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                x = 0
              </text>
              <text x={mapX(1) - 28} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                x = L
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Instantaneous profile <KatexInline tex="C(x,t)" /> (blue) relaxing toward steady state{' '}
              <KatexInline tex={bcPreset === 'insulated' ? '\\bar{C}' : 'C_{\\text{ss}}(x)'} /> (dashed amber)
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['unequal-reservoirs', String.raw`Unequal Reservoirs ($C_1=1, C_2=0.2$)`],
                ['absorbing', String.raw`Absorbing Walls ($C(0)=C(L)=0$)`],
                ['insulated', String.raw`Insulated Neumann Ends ($C_x=0$)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setBcPreset(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  bcPreset === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="pde2-tau" className="font-medium text-slate-700 dark:text-slate-200">
                Dimensionless Time <KatexInline tex="Dt/L^2" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={tau.toFixed(3)} />
              </span>
            </div>
            <input
              id="pde2-tau"
              type="range"
              min={0.002}
              max={0.35}
              step={0.004}
              value={tau}
              onChange={(e) => setTau(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function PdeCylindricalSphericalVisual() {
  const [mode, setMode] = useState<'dielectric-sphere' | 'bessel-mode'>('dielectric-sphere');
  const [epsR, setEpsR] = useState(4.5);
  const [besselIdx, setBesselIdx] = useState<0 | 1 | 2 | 3>(0);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const interiorRatio = 3 / (epsR + 2);
  const dipoleFactor = (epsR - 1) / (epsR + 2);

  const sphereLines = useMemo(() => {
    const cx = w * 0.5;
    const cy = h * 0.5;
    const R = 64;
    const streamlines: string[] = [];
    const ySeeds = [-108, -82, -56, -32, -12, 12, 32, 56, 82, 108];

    const fieldAt = (x: number, y: number): [number, number] => {
      const r2 = x * x + y * y;
      const r = Math.sqrt(r2);
      if (r < R) {
        return [interiorRatio, 0];
      }
      const r5 = Math.pow(r, 5);
      const R3 = R * R * R;
      const ex = 1 + dipoleFactor * R3 * ((2 * x * x - y * y) / r5);
      const ey = dipoleFactor * R3 * ((3 * x * y) / r5);
      return [ex, ey];
    };

    for (const y0 of ySeeds) {
      let x = -255;
      let y = y0;
      const pts: string[] = [`M ${(cx + x).toFixed(1)} ${(cy - y).toFixed(1)}`];
      const dt = 4.5;
      for (let step = 0; step < 125; step += 1) {
        const [ex1, ey1] = fieldAt(x, y);
        const norm1 = Math.hypot(ex1, ey1) || 1;
        const mx = x + 0.5 * dt * (ex1 / norm1);
        const my = y + 0.5 * dt * (ey1 / norm1);
        const [ex2, ey2] = fieldAt(mx, my);
        const norm2 = Math.hypot(ex2, ey2) || 1;
        x += dt * (ex2 / norm2);
        y += dt * (ey2 / norm2);
        pts.push(`L ${(cx + x).toFixed(1)} ${(cy - y).toFixed(1)}`);
        if (x > 255) break;
      }
      streamlines.push(pts.join(' '));
    }
    return { cx, cy, R, streamlines };
  }, [epsR, interiorRatio, dipoleFactor]);

  const besselSpecs = [
    { m: 0, n: 1, alpha: 2.4048, label: String.raw`J_0(\alpha_{01} r/R)` },
    { m: 0, n: 2, alpha: 5.5201, label: String.raw`J_0(\alpha_{02} r/R)` },
    { m: 1, n: 1, alpha: 3.8317, label: String.raw`J_1(\alpha_{11} r/R)` },
    { m: 2, n: 1, alpha: 5.1356, label: String.raw`J_2(\alpha_{21} r/R)` },
  ] as const;
  const activeBessel = besselSpecs[besselIdx];

  const besselPath = useMemo(() => {
    const pts: string[] = [];
    const steps = 140;
    for (let i = 0; i <= steps; i += 1) {
      const rNorm = i / steps;
      const val =
        activeBessel.m === 0
          ? evalJ0(activeBessel.alpha * rNorm)
          : evalBesselJ(activeBessel.m, activeBessel.alpha * rNorm);
      const px = padL + rNorm * plotW;
      const py = padT + ((1.15 - val) / 1.7) * plotH;
      pts.push(`${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [activeBessel, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Spherical Dielectric Harmonics &amp; Cylindrical Bessel Modes
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'dielectric-sphere' ? (
              <KatexInline tex={`\\dfrac{E_{\\text{in}}}{E_0} = ${interiorRatio.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\alpha_{${activeBessel.m}${activeBessel.n}} = ${activeBessel.alpha.toFixed(4)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'dielectric-sphere'
                ? String.raw`\mathbf{E}_{\text{in}} = \dfrac{3}{\varepsilon_r + 2}E_0\hat{z},\qquad V_{\text{out}}(r,\theta) = -E_0 r\cos\theta + \dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}E_0\dfrac{a^3}{r^2}\cos\theta`
                : String.raw`R_{mn}(r) = J_${activeBessel.m}\!\left(\dfrac{\alpha_{${activeBessel.m}${activeBessel.n}}\,r}{R}\right),\qquad R_{mn}(R) = 0`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'dielectric-sphere' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Dielectric sphere in a uniform external electric field showing uniform reduced interior field and exterior dipole distortion"
                className="h-auto w-full select-none"
              >
                <circle
                  cx={sphereLines.cx}
                  cy={sphereLines.cy}
                  r={sphereLines.R}
                  fill="rgba(59, 130, 246, 0.14)"
                  stroke="var(--diagram-blue)"
                  strokeWidth={2}
                />
                {sphereLines.streamlines.map((d, idx) => (
                  <path key={idx} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.7} opacity={0.85} />
                ))}
                <text x={sphereLines.cx - 34} y={sphereLines.cy + sphereLines.R + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Dielectric r &lt; a
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Cylindrical Bessel radial eigenmode J_m with zero boundary condition at r = R"
                className="h-auto w-full select-none"
              >
                <line
                  x1={padL}
                  y1={padT + (1.15 / 1.7) * plotH}
                  x2={w - padR}
                  y2={padT + (1.15 / 1.7) * plotH}
                  stroke="var(--diagram-faint)"
                  strokeWidth={1.2}
                />
                <path d={besselPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                <circle cx={padL + plotW} cy={padT + (1.15 / 1.7) * plotH} r={4.5} fill="var(--diagram-rose)" />
                <text x={padL} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  r = 0
                </text>
                <text x={padL + plotW - 28} y={h - 14} fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  r = R
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'dielectric-sphere' ? (
                <>
                  Interior field stays uniform and reduced by <KatexInline tex="\dfrac{3}{\varepsilon_r + 2}" /> as{' '}
                  <KatexInline tex="\varepsilon_r" /> increases
                </>
              ) : (
                <>
                  Radial Bessel eigenmode <KatexInline tex={activeBessel.label} /> vanishing at <KatexInline tex="r = R" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('dielectric-sphere')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'dielectric-sphere'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Spherical Dielectric ($\ell = 1$)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('bessel-mode')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bessel-mode'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Cylindrical Bessel Mode $J_m$`} />
            </button>
          </div>

          {mode === 'dielectric-sphere' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde3-eps" className="font-medium text-slate-700 dark:text-slate-200">
                  Permittivity <KatexInline tex="\varepsilon_r" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`\\varepsilon_r = ${epsR.toFixed(1)}`} />
                </span>
              </div>
              <input
                id="pde3-eps"
                type="range"
                min={1}
                max={12}
                step={0.5}
                value={epsR}
                onChange={(e) => setEpsR(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-1.5">
              {besselSpecs.map((spec, idx) => (
                <button
                  key={spec.label}
                  type="button"
                  onClick={() => setBesselIdx(idx as 0 | 1 | 2 | 3)}
                  className={`rounded-lg border px-2 py-1.5 text-center text-xs font-semibold transition-colors cursor-pointer ${
                    besselIdx === idx
                      ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                  }`}
                >
                  <KatexInline tex={`(m,n)=(${spec.m},${spec.n})`} />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PdeGreensTransformsVisual() {
  const [mode, setMode] = useState<'fourier-kernel' | 'greens-1d'>('fourier-kernel');
  const [dtVal, setDtVal] = useState(0.12);
  const [xiVal, setXiVal] = useState(0.35);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const { primaryPath, secondaryPath, peakX, peakY } = useMemo(() => {
    if (mode === 'fourier-kernel') {
      const xMin = -2.4;
      const xMax = 2.4;
      const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
      const mapY = (y: number) => padT + ((1.55 - y) / 1.7) * plotH;
      const gPts: string[] = [];
      const erfPts: string[] = [];
      const steps = 160;
      const denom = Math.sqrt(4 * Math.PI * dtVal);
      const scale = 2 * Math.sqrt(dtVal);
      for (let i = 0; i <= steps; i += 1) {
        const x = xMin + ((xMax - xMin) * i) / steps;
        const gVal = Math.exp(-(x * x) / (4 * dtVal)) / denom;
        const cmd = i === 0 ? 'M' : 'L';
        gPts.push(`${cmd} ${mapX(x).toFixed(1)} ${mapY(Math.min(1.5, gVal)).toFixed(1)}`);
        if (x >= 0) {
          const cVal = erfApprox(x / scale);
          erfPts.push(`${erfPts.length === 0 ? 'M' : 'L'} ${mapX(x).toFixed(1)} ${mapY(cVal).toFixed(1)}`);
        }
      }
      return {
        primaryPath: gPts.join(' '),
        secondaryPath: erfPts.join(' '),
        peakX: mapX(0),
        peakY: mapY(Math.min(1.5, 1 / denom)),
      };
    }

    const mapX = (x: number) => padL + x * plotW;
    const mapY = (y: number) => padT + ((0.32 - y) / 0.36) * plotH;
    const gPeak = xiVal * (1 - xiVal);
    const leftPts = `M ${mapX(0).toFixed(1)} ${mapY(0).toFixed(1)} L ${mapX(xiVal).toFixed(1)} ${mapY(gPeak).toFixed(1)} L ${mapX(1).toFixed(1)} ${mapY(0).toFixed(1)}`;
    return {
      primaryPath: leftPts,
      secondaryPath: '',
      peakX: mapX(xiVal),
      peakY: mapY(gPeak),
    };
  }, [mode, dtVal, xiVal, plotW, plotH]);

  const sigma = Math.sqrt(2 * dtVal);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Diffusion Kernels &amp; Boundary Green&apos;s Functions
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'fourier-kernel' ? (
              <KatexInline tex={`\\sigma = \\sqrt{2Dt} = ${sigma.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`G(\\xi,\\xi) = \\xi(1-\\xi) = ${(xiVal * (1 - xiVal)).toFixed(3)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'fourier-kernel'
                ? String.raw`G(x,t) = \dfrac{1}{\sqrt{4\pi Dt}}\exp\!\left(-\dfrac{x^2}{4Dt}\right),\qquad C_{\text{Cottrell}}(x,t) = C_{\text{bulk}}\operatorname{erf}\!\left(\dfrac{x}{2\sqrt{Dt}}\right)`
                : String.raw`G(x,\xi) = \dfrac{x_<(L - x_>)}{L},\qquad \left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^+} - \left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^-} = -\xi - (1-\xi) = -1`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Gaussian diffusion kernel with Cottrell error function or 1D Sturm-Liouville Green's function kink"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="pde4-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              {mode === 'fourier-kernel' ? (
                <>
                  <line x1={padL} y1={padT + (1.55 / 1.7) * plotH} x2={w - padR} y2={padT + (1.55 / 1.7) * plotH} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={padL + 0.5 * plotW} y1={padT} x2={padL + 0.5 * plotW} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <g clipPath="url(#pde4-clip)">
                    <path d={primaryPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                    <path d={secondaryPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.3} strokeDasharray="6 4" />
                  </g>
                </>
              ) : (
                <>
                  <line x1={padL} y1={padT + (0.32 / 0.36) * plotH} x2={w - padR} y2={padT + (0.32 / 0.36) * plotH} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                  <line x1={peakX} y1={padT} x2={peakX} y2={padT + (0.32 / 0.36) * plotH} stroke="var(--diagram-amber)" strokeWidth={1.3} strokeDasharray="4 4" />
                  <path d={primaryPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
                  <circle cx={peakX} cy={peakY} r={5} fill="var(--diagram-rose)" />
                </>
              )}
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'fourier-kernel' ? (
                <>
                  Gaussian kernel <KatexInline tex="G(x,t)" /> (blue) and semi-infinite Cottrell profile{' '}
                  <KatexInline tex="\operatorname{erf}(x/\sqrt{4Dt})" /> (dashed emerald, <KatexInline tex="x \ge 0" />)
                </>
              ) : (
                <>
                  Piecewise linear Green&apos;s function <KatexInline tex="G(x,\xi)" /> with unit slope jump{' '}
                  <KatexInline tex="-1" /> at <KatexInline tex={`\\xi = ${xiVal.toFixed(2)}`} />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('fourier-kernel')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'fourier-kernel'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Gaussian Kernel & Cottrell $\operatorname{erf}$`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('greens-1d')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'greens-1d'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`1D Dirichlet Green's Kink $G(x,\xi)$`} />
            </button>
          </div>

          {mode === 'fourier-kernel' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde4-dt" className="font-medium text-slate-700 dark:text-slate-200">
                  Diffusive Variance <KatexInline tex="Dt" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={dtVal.toFixed(2)} />
                </span>
              </div>
              <input
                id="pde4-dt"
                type="range"
                min={0.04}
                max={0.75}
                step={0.02}
                value={dtVal}
                onChange={(e) => setDtVal(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="pde4-xi" className="font-medium text-slate-700 dark:text-slate-200">
                  Source Position <KatexInline tex="\xi / L" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={xiVal.toFixed(2)} />
                </span>
              </div>
              <input
                id="pde4-xi"
                type="range"
                min={0.12}
                max={0.88}
                step={0.02}
                value={xiVal}
                onChange={(e) => setXiVal(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ComplexAnalyticConformalVisual() {
  const [mapId, setMapId] = useState<'cayley' | 'square' | 'exp'>('cayley');
  const [probeX, setProbeX] = useState(0.6);

  const w = 640;
  const h = 290;
  const panelW = 285;
  const panelH = 240;
  const leftCx = 165;
  const rightCx = 480;
  const cy = 148;
  const scale = 52;

  const evalMap = (x: number, y: number): [number, number] => {
    if (mapId === 'square') {
      return [0.45 * (x * x - y * y), 0.9 * x * y];
    }
    if (mapId === 'exp') {
      const ex = Math.exp(0.75 * x);
      return [ex * Math.cos(1.1 * y), ex * Math.sin(1.1 * y)];
    }
    const denom = x * x + (y + 1) * (y + 1);
    const u = (x * x + y * y - 1) / Math.max(1e-6, denom);
    const v = (-2 * x) / Math.max(1e-6, denom);
    return [u, v];
  };

  const { xLinesLeft, yLinesLeft, xLinesRight, yLinesRight, probeZ, probeW, derivMag } = useMemo(() => {
    const xlL: string[] = [];
    const ylL: string[] = [];
    const xlR: string[] = [];
    const ylR: string[] = [];

    const xVals = mapId === 'cayley' ? [-1.5, -0.75, 0, 0.75, 1.5] : [-1.2, -0.6, 0, 0.6, 1.2];
    const yVals = mapId === 'cayley' ? [0.15, 0.55, 1.0, 1.6, 2.3] : [-1.0, -0.5, 0, 0.5, 1.0];
    const ySpan: [number, number] = mapId === 'cayley' ? [0.05, 2.6] : [-1.35, 1.35];
    const xSpan: [number, number] = [-1.8, 1.8];
    const steps = 64;

    for (const xv of xVals) {
      const pL: string[] = [];
      const pR: string[] = [];
      for (let i = 0; i <= steps; i += 1) {
        const yv = ySpan[0] + ((ySpan[1] - ySpan[0]) * i) / steps;
        const cmd = i === 0 ? 'M' : 'L';
        const lx = leftCx + xv * (scale * 0.78);
        const ly = cy - (mapId === 'cayley' ? (yv - 1.2) : yv) * (scale * 0.85);
        pL.push(`${cmd} ${lx.toFixed(1)} ${ly.toFixed(1)}`);
        const [u, v] = evalMap(xv, yv);
        const rx = rightCx + u * (mapId === 'cayley' ? 88 : scale * 0.85);
        const ry = cy - v * (mapId === 'cayley' ? 88 : scale * 0.85);
        pR.push(`${cmd} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
      }
      xlL.push(pL.join(' '));
      xlR.push(pR.join(' '));
    }

    for (const yv of yVals) {
      const pL: string[] = [];
      const pR: string[] = [];
      for (let i = 0; i <= steps; i += 1) {
        const xv = xSpan[0] + ((xSpan[1] - xSpan[0]) * i) / steps;
        const cmd = i === 0 ? 'M' : 'L';
        const lx = leftCx + xv * (scale * 0.78);
        const ly = cy - (mapId === 'cayley' ? (yv - 1.2) : yv) * (scale * 0.85);
        pL.push(`${cmd} ${lx.toFixed(1)} ${ly.toFixed(1)}`);
        const [u, v] = evalMap(xv, yv);
        const rx = rightCx + u * (mapId === 'cayley' ? 88 : scale * 0.85);
        const ry = cy - v * (mapId === 'cayley' ? 88 : scale * 0.85);
        pR.push(`${cmd} ${rx.toFixed(1)} ${ry.toFixed(1)}`);
      }
      ylL.push(pL.join(' '));
      ylR.push(pR.join(' '));
    }

    const py = mapId === 'cayley' ? 1.0 : 0.65;
    const [pu, pv] = evalMap(probeX, py);
    const pZ: [number, number] = [
      leftCx + probeX * (scale * 0.78),
      cy - (mapId === 'cayley' ? (py - 1.2) : py) * (scale * 0.85),
    ];
    const pW: [number, number] = [
      rightCx + pu * (mapId === 'cayley' ? 88 : scale * 0.85),
      cy - pv * (mapId === 'cayley' ? 88 : scale * 0.85),
    ];

    let mag = 1;
    if (mapId === 'square') mag = 2 * Math.hypot(probeX, py);
    else if (mapId === 'exp') mag = Math.exp(probeX);
    else mag = 2 / (probeX * probeX + (py + 1) * (py + 1));

    return { xLinesLeft: xlL, yLinesLeft: ylL, xLinesRight: xlR, yLinesRight: ylR, probeZ: pZ, probeW: pW, derivMag: mag };
  }, [mapId, probeX]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Conformal Grid Preservation (<KatexInline tex="z \mapsto w = f(z)" />)
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`|f'(z_0)| = ${derivMag.toFixed(3)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mapId === 'cayley'
                ? String.raw`w(z) = \dfrac{z - i}{z + i},\qquad f'(z) = \dfrac{2i}{(z + i)^2} \neq 0\quad (\operatorname{Im} z > 0 \mapsto |w| < 1)`
                : mapId === 'square'
                  ? String.raw`w(z) = z^2 = (x^2 - y^2) + i(2xy),\qquad f'(z) = 2z \quad (\text{conformal away from } z = 0)`
                  : String.raw`w(z) = e^z = e^x(\cos y + i\sin y),\qquad |f'(z)| = e^x > 0\quad (\text{strips} \mapsto \text{sectors})`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Conformal mapping transforming an orthogonal grid in the z-plane into an orthogonal curvilinear grid in the w-plane"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="c15-1-l">
                  <rect x={20} y={24} width={panelW} height={panelH} rx={6} />
                </clipPath>
                <clipPath id="c15-1-r">
                  <rect x={335} y={24} width={panelW} height={panelH} rx={6} />
                </clipPath>
              </defs>
              <rect x={20} y={24} width={panelW} height={panelH} rx={6} fill="none" stroke="var(--diagram-faint)" strokeWidth={1} />
              <rect x={335} y={24} width={panelW} height={panelH} rx={6} fill="none" stroke="var(--diagram-faint)" strokeWidth={1} />
              <g clipPath="url(#c15-1-l)">
                {xLinesLeft.map((d, i) => (
                  <path key={`xl-${i}`} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.6} opacity={0.75} />
                ))}
                {yLinesLeft.map((d, i) => (
                  <path key={`yl-${i}`} d={d} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.6} opacity={0.75} />
                ))}
                <circle cx={probeZ[0]} cy={probeZ[1]} r={5} fill="var(--diagram-rose)" />
              </g>
              <g clipPath="url(#c15-1-r)">
                {mapId === 'cayley' && (
                  <circle cx={rightCx} cy={cy} r={88} fill="none" stroke="var(--diagram-amber)" strokeWidth={1.6} strokeDasharray="5 4" />
                )}
                {xLinesRight.map((d, i) => (
                  <path key={`xr-${i}`} d={d} fill="none" stroke="var(--diagram-blue)" strokeWidth={1.6} opacity={0.75} />
                ))}
                {yLinesRight.map((d, i) => (
                  <path key={`yr-${i}`} d={d} fill="none" stroke="var(--diagram-emerald)" strokeWidth={1.6} opacity={0.75} />
                ))}
                <circle cx={probeW[0]} cy={probeW[1]} r={5} fill="var(--diagram-rose)" />
              </g>
              <text x={leftCx - 22} y={18} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z-plane
              </text>
              <text x={rightCx - 22} y={18} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                w-plane
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Constant-<KatexInline tex="x" /> (blue) and constant-<KatexInline tex="y" /> (emerald) grid lines stay orthogonal at{' '}
              <KatexInline tex="90^\circ" /> under conformal <KatexInline tex="w = f(z)" />; rose dot tracks <KatexInline tex="z_0 \mapsto f(z_0)" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['cayley', String.raw`Cayley Disk Map $w = \dfrac{z-i}{z+i}$`],
                ['square', String.raw`Corner Doubler $w = z^2$`],
                ['exp', String.raw`Exponential Strip Map $w = e^z$`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setMapId(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  mapId === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-1-x" className="font-medium text-slate-700 dark:text-slate-200">
                Probe Real Part <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`x_0 = ${probeX.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-1-x"
              type="range"
              min={-1.4}
              max={1.4}
              step={0.1}
              value={probeX}
              onChange={(e) => setProbeX(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexCauchyContoursVisual() {
  const [centerX, setCenterX] = useState(0.5);
  const [radius, setRadius] = useState(1.2);

  const w = 640;
  const h = 290;
  const cx = w * 0.5;
  const cy = h * 0.5;
  const scale = 68;
  const mapX = (x: number) => cx + x * scale;
  const mapY = (y: number) => cy - y * scale;

  const hasPlus1 = Math.abs(1 - centerX) < radius - 1e-4;
  const hasMinus1 = Math.abs(-1 - centerX) < radius - 1e-4;
  const sumRes = (hasPlus1 ? 0.5 : 0) + (hasMinus1 ? -0.5 : 0);

  const integralTex =
    Math.abs(sumRes) < 1e-6
      ? '0'
      : sumRes > 0
        ? String.raw`+\pi i`
        : String.raw`-\pi i`;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Cauchy Pole Enclosure &amp; Contour Deformation
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`\\oint_\\gamma \\dfrac{dz}{z^2 - 1} = ${integralTex}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\dfrac{1}{z^2 - 1} = \dfrac{1}{2(z - 1)} - \dfrac{1}{2(z + 1)},\qquad \gamma : |z - (${centerX.toFixed(2)})| = ${radius.toFixed(2)}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Circular closed contour enclosing zero, one, or both simple poles at z = -1 and z = +1"
              className="h-auto w-full select-none"
            >
              <line x1={30} y1={cy} x2={w - 30} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <line x1={cx} y1={20} x2={cx} y2={h - 20} stroke="var(--diagram-faint)" strokeWidth={1.2} />
              <circle
                cx={mapX(centerX)}
                cy={cy}
                r={radius * scale}
                fill="rgba(59, 130, 246, 0.12)"
                stroke="var(--diagram-blue)"
                strokeWidth={2.5}
              />
              <circle cx={mapX(-1)} cy={cy} r={6} fill={hasMinus1 ? 'var(--diagram-rose)' : 'var(--diagram-muted)'} />
              <circle cx={mapX(1)} cy={cy} r={6} fill={hasPlus1 ? 'var(--diagram-emerald)' : 'var(--diagram-muted)'} />
              <text x={mapX(-1) - 18} y={cy + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z = -1
              </text>
              <text x={mapX(1) - 16} y={cy + 20} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                z = +1
              </text>
              <text x={mapX(centerX) - 4} y={cy - radius * scale - 6} fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                γ (CCW)
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Enclosed poles:{' '}
              <KatexInline
                tex={
                  hasMinus1 && hasPlus1
                    ? 'z = \\pm 1\\;(\\text{residues } \\mp \\dfrac{1}{2} \\text{ cancel})'
                    : hasPlus1
                      ? 'z = +1\\;(\\text{Res} = +\\dfrac{1}{2})'
                      : hasMinus1
                        ? 'z = -1\\;(\\text{Res} = -\\dfrac{1}{2})'
                        : '\\text{none (Cauchy–Goursat } = 0\\text{)}'
                }
              />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-2-cx" className="font-medium text-slate-700 dark:text-slate-200">
                Center <KatexInline tex="x_0" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`x_0 = ${centerX.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-2-cx"
              type="range"
              min={-1.8}
              max={1.8}
              step={0.1}
              value={centerX}
              onChange={(e) => setCenterX(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-2-r" className="font-medium text-slate-700 dark:text-slate-200">
                Contour Radius <KatexInline tex="R" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`R = ${radius.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-2-r"
              type="range"
              min={0.4}
              max={2.1}
              step={0.05}
              value={radius}
              onChange={(e) => setRadius(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexLaurentResiduesVisual() {
  const [annulus, setAnnulus] = useState<'inner' | 'mid' | 'outer'>('mid');
  const [termsN, setTermsN] = useState(6);

  const w = 640;
  const h = 290;
  const padL = 46;
  const padR = 20;
  const padT = 22;
  const padB = 34;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const xMin = -0.6;
  const xMax = 4.6;
  const yMin = -3.0;
  const yMax = 3.0;
  const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const mapY = (y: number) => padT + ((yMax - y) / (yMax - yMin)) * plotH;

  const { exactSeg1, exactSeg2, exactSeg3, approxPath, convStart, convEnd } = useMemo(() => {
    const evalExact = (x: number) => 1 / ((x - 1) * (x - 3));
    const evalLaurent = (x: number): number => {
      if (annulus === 'inner') {
        let s = 0;
        for (let n = 0; n <= termsN; n += 1) {
          s += 0.5 * (1 - 1 / Math.pow(3, n + 1)) * Math.pow(x, n);
        }
        return s;
      }
      if (annulus === 'mid') {
        if (Math.abs(x) < 0.08) return NaN;
        let s = 0;
        for (let n = 1; n <= termsN; n += 1) {
          s -= 0.5 * Math.pow(x, -n);
        }
        for (let n = 0; n <= termsN; n += 1) {
          s -= 0.5 * (Math.pow(x, n) / Math.pow(3, n + 1));
        }
        return s;
      }
      if (Math.abs(x) < 0.25) return NaN;
      let s = 0;
      for (let n = 1; n <= termsN; n += 1) {
        s += 0.5 * (Math.pow(3, n - 1) - 1) * Math.pow(x, -n);
      }
      return s;
    };

    const buildSeg = (a: number, b: number, fn: (x: number) => number) => {
      const pts: string[] = [];
      const steps = 90;
      let started = false;
      for (let i = 0; i <= steps; i += 1) {
        const x = a + ((b - a) * i) / steps;
        const y = fn(x);
        if (!Number.isFinite(y) || Math.abs(y) > 4.2) {
          started = false;
          continue;
        }
        pts.push(`${started ? 'L' : 'M'} ${mapX(x).toFixed(1)} ${mapY(y).toFixed(1)}`);
        started = true;
      }
      return pts.join(' ');
    };

    const cStart = annulus === 'inner' ? -0.6 : annulus === 'mid' ? 1.0 : 3.0;
    const cEnd = annulus === 'inner' ? 1.0 : annulus === 'mid' ? 3.0 : 4.6;

    return {
      exactSeg1: buildSeg(xMin, 0.94, evalExact),
      exactSeg2: buildSeg(1.06, 2.94, evalExact),
      exactSeg3: buildSeg(3.06, xMax, evalExact),
      approxPath: buildSeg(cStart + 0.04, cEnd - 0.04, evalLaurent),
      convStart: mapX(cStart),
      convEnd: mapX(cEnd),
    };
  }, [annulus, termsN]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Annular Laurent Regions for <KatexInline tex="f(z) = \dfrac{1}{(z-1)(z-3)}" />
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline
              tex={
                annulus === 'inner'
                  ? '|z| < 1'
                  : annulus === 'mid'
                    ? '1 < |z| < 3'
                    : '|z| > 3'
              }
            />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              annulus === 'inner'
                ? String.raw`f(z) = \dfrac{1}{2}\sum_{n=0}^{\infty}\left(1 - \dfrac{1}{3^{n+1}}\right)z^n \quad (|z| < 1,\;\text{Taylor})`
                : annulus === 'mid'
                  ? String.raw`f(z) = -\dfrac{1}{2}\sum_{n=1}^{\infty}z^{-n} - \dfrac{1}{2}\sum_{n=0}^{\infty}\dfrac{z^n}{3^{n+1}} \quad (1 < |z| < 3,\;\text{Laurent})`
                  : String.raw`f(z) = \dfrac{1}{2}\sum_{n=1}^{\infty}\left(3^{n-1} - 1\right)z^{-n} \quad (|z| > 3,\;\text{Outer Laurent})`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Real-axis slice comparing exact rational function against Laurent partial sums inside three concentric convergence regions"
              className="h-auto w-full select-none"
            >
              <defs>
                <clipPath id="c15-3-clip">
                  <rect x={padL} y={padT} width={plotW} height={plotH} />
                </clipPath>
              </defs>
              <g clipPath="url(#c15-3-clip)">
                <rect x={convStart} y={padT} width={Math.max(0, convEnd - convStart)} height={plotH} fill="rgba(59, 130, 246, 0.08)" />
                <line x1={padL} y1={mapY(0)} x2={w - padR} y2={mapY(0)} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <line x1={mapX(1)} y1={padT} x2={mapX(1)} y2={h - padB} stroke="var(--diagram-rose)" strokeWidth={1.2} strokeDasharray="4 4" />
                <line x1={mapX(3)} y1={padT} x2={mapX(3)} y2={h - padB} stroke="var(--diagram-rose)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={exactSeg1} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={exactSeg2} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={exactSeg3} fill="none" stroke="var(--diagram-muted)" strokeWidth={2} strokeDasharray="5 4" />
                <path d={approxPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.7} />
              </g>
              <text x={mapX(1) - 12} y={h - 12} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                x = 1
              </text>
              <text x={mapX(3) - 12} y={h - 12} fill="var(--diagram-rose)" fontSize={10.5} fontWeight={700}>
                x = 3
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Truncated Laurent sum <KatexInline tex={`S_${termsN}(x)`} /> (blue) converges only inside the shaded annulus between poles{' '}
              <KatexInline tex="z = 1" /> and <KatexInline tex="z = 3" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            {(
              [
                ['inner', String.raw`Disk $|z| < 1$ (Taylor)`],
                ['mid', String.raw`Annulus $1 < |z| < 3$ (Two-Sided)`],
                ['outer', String.raw`Exterior $|z| > 3$ ($z^{-n}$ only)`],
              ] as const
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => setAnnulus(id)}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                  annulus === id
                    ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                }`}
              >
                <LatexInlineText text={label} />
              </button>
            ))}
          </div>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-3-n" className="font-medium text-slate-700 dark:text-slate-200">
                Series Cutoff <KatexInline tex="N" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`N = ${termsN}`} />
              </span>
            </div>
            <input
              id="c15-3-n"
              type="range"
              min={1}
              max={14}
              step={1}
              value={termsN}
              onChange={(e) => setTermsN(parseInt(e.target.value, 10))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplexContourApplicationsVisual() {
  const [mode, setMode] = useState<'jordans-lemma' | 'kramers-kronig'>('jordans-lemma');
  const [freqA, setFreqA] = useState(1.2);
  const [gammaW, setGammaW] = useState(0.45);

  const w = 640;
  const h = 290;
  const cx = w * 0.5;
  const cy = h * 0.5;

  const isUpper = freqA >= 0;
  const integralVal = (Math.PI / gammaW) * Math.exp(-Math.abs(freqA) * gammaW);

  const { dispPath, absPath } = useMemo(() => {
    const padL = 46;
    const padR = 20;
    const padT = 22;
    const padB = 34;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const wMin = 0.0;
    const wMax = 2.2;
    const mapX = (om: number) => padL + ((om - wMin) / (wMax - wMin)) * plotW;
    const mapY = (y: number) => padT + ((2.6 - y) / 5.2) * plotH;

    const dPts: string[] = [];
    const aPts: string[] = [];
    const steps = 180;
    for (let i = 0; i <= steps; i += 1) {
      const om = wMin + ((wMax - wMin) * i) / steps;
      const denom = Math.pow(1 - om * om, 2) + Math.pow(gammaW * om, 2);
      const chiP = (1 - om * om) / Math.max(1e-5, denom);
      const chiPP = (gammaW * om) / Math.max(1e-5, denom);
      const cmd = i === 0 ? 'M' : 'L';
      dPts.push(`${cmd} ${mapX(om).toFixed(1)} ${mapY(Math.max(-2.5, Math.min(2.5, chiP))).toFixed(1)}`);
      aPts.push(`${cmd} ${mapX(om).toFixed(1)} ${mapY(Math.max(-2.5, Math.min(2.5, chiPP))).toFixed(1)}`);
    }
    return { dispPath: dPts.join(' '), absPath: aPts.join(' ') };
  }, [gammaW]);

  const arcR = 96;
  const poleYUpper = cy - 48 * gammaW;
  const poleYLower = cy + 48 * gammaW;

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Jordan&apos;s Lemma Closure &amp; Kramers–Kronig Spectra
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'jordans-lemma' ? (
              <KatexInline tex={`I = \\dfrac{\\pi}{\\gamma}e^{-|a|\\gamma} = ${integralVal.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\text{Linewidth } \\gamma = ${gammaW.toFixed(2)}\\,\\omega_0`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'jordans-lemma'
                ? isUpper
                  ? String.raw`a = ${freqA.toFixed(1)} \ge 0:\;\text{Close Upper }\Gamma_R^+\text{ (encloses } +i\gamma\text{)},\quad \int_{-\infty}^{\infty}\dfrac{e^{iax}}{x^2+\gamma^2}\,dx = \dfrac{\pi}{\gamma}e^{-a\gamma}`
                  : String.raw`a = ${freqA.toFixed(1)} < 0:\;\text{Close Lower }\Gamma_R^-\text{ (encloses } -i\gamma\text{)},\quad \int_{-\infty}^{\infty}\dfrac{e^{iax}}{x^2+\gamma^2}\,dx = \dfrac{\pi}{\gamma}e^{-|a|\gamma}`
                : String.raw`\chi(\omega) = \dfrac{\omega_p^2}{\omega_0^2 - \omega^2 - i\gamma\omega} = \chi'(\omega) + i\chi''(\omega),\qquad \text{poles in }\operatorname{Im}\omega < 0`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'jordans-lemma' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Jordan's Lemma semicircular contour closing in upper or lower half plane depending on the sign of frequency parameter a"
                className="h-auto w-full select-none"
              >
                <line x1={60} y1={cy} x2={w - 60} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={cx} y1={22} x2={cx} y2={h - 22} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <path
                  d={
                    isUpper
                      ? `M ${cx - arcR} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 0 ${cx - arcR} ${cy} Z`
                      : `M ${cx - arcR} ${cy} L ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 1 ${cx - arcR} ${cy} Z`
                  }
                  fill="rgba(59, 130, 246, 0.13)"
                  stroke="var(--diagram-blue)"
                  strokeWidth={2.5}
                />
                <circle cx={cx} cy={poleYUpper} r={5.5} fill={isUpper ? 'var(--diagram-emerald)' : 'var(--diagram-muted)'} />
                <circle cx={cx} cy={poleYLower} r={5.5} fill={!isUpper ? 'var(--diagram-rose)' : 'var(--diagram-muted)'} />
                <text x={cx + 10} y={poleYUpper + 4} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                  +iγ
                </text>
                <text x={cx + 10} y={poleYLower + 4} fill="var(--diagram-muted)" fontSize={11} fontWeight={700}>
                  -iγ
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Lorentzian optical susceptibility dispersion curve chi-prime and absorption peak chi-double-prime"
                className="h-auto w-full select-none"
              >
                <line x1={46} y1={cy} x2={w - 20} y2={cy} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <line x1={46 + ((1.0 - 0) / 2.2) * (w - 66)} y1={22} x2={46 + ((1.0 - 0) / 2.2) * (w - 66)} y2={h - 34} stroke="var(--diagram-amber)" strokeWidth={1.2} strokeDasharray="4 4" />
                <path d={dispPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.5} />
                <path d={absPath} fill="none" stroke="var(--diagram-rose)" strokeWidth={2.5} />
                <text x={46 + ((1.0 - 0) / 2.2) * (w - 66) + 5} y={36} fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                  ω = ω₀
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'jordans-lemma' ? (
                <>
                  Sign of <KatexInline tex="a" /> dictates upper (<KatexInline tex="a \ge 0" />) vs lower (<KatexInline tex="a < 0" />) exponential decay
                </>
              ) : (
                <>
                  Dispersion <KatexInline tex="\chi'(\omega)" /> (blue) and absorption <KatexInline tex="\chi''(\omega)" /> (rose) satisfy Kramers–Kronig causality
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('jordans-lemma')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'jordans-lemma'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Jordan's Lemma Contour`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('kramers-kronig')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'kramers-kronig'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Kramers–Kronig Spectrum ($\chi', \chi''$)`} />
            </button>
          </div>

          {mode === 'jordans-lemma' && (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c15-4-a" className="font-medium text-slate-700 dark:text-slate-200">
                  Frequency Parameter <KatexInline tex="a" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`a = ${freqA.toFixed(1)}`} />
                </span>
              </div>
              <input
                id="c15-4-a"
                type="range"
                min={-2.5}
                max={2.5}
                step={0.1}
                value={freqA}
                onChange={(e) => setFreqA(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c15-4-g" className="font-medium text-slate-700 dark:text-slate-200">
                Damping / Pole Width <KatexInline tex="\gamma" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\gamma = ${gammaW.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c15-4-g"
              type="range"
              min={0.25}
              max={1.3}
              step={0.05}
              value={gammaW}
              onChange={(e) => setGammaW(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function ProbCombinatoricsBayesVisual() {
  const [mode, setMode] = useState<'microstates' | 'bayes-update'>('microstates');
  const [particleN, setParticleN] = useState(12);
  const [priorPct, setPriorPct] = useState(5);
  const [sensPct, setSensPct] = useState(95);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 24;
  const padT = 26;
  const padB = 42;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const microData = useMemo(() => {
    const probs: number[] = [];
    const pow2 = Math.pow(2, -particleN);
    let binom = 1;
    let maxP = 0;
    for (let k = 0; k <= particleN; k += 1) {
      if (k > 0) {
        binom = (binom * (particleN - k + 1)) / k;
      }
      const p = binom * pow2;
      probs.push(p);
      if (p > maxP) maxP = p;
    }
    const mu = particleN / 2;
    const sigma = Math.sqrt(particleN) / 2;
    const relWidth = 1 / Math.sqrt(particleN);
    return { probs, maxP, mu, sigma, relWidth };
  }, [particleN]);

  const bayesData = useMemo(() => {
    const prior = priorPct / 100;
    const sens = sensPct / 100;
    const fp = 0.04;
    const pPos = sens * prior + fp * (1 - prior);
    const post1 = (sens * prior) / pPos;
    const num2 = sens * sens * prior;
    const post2 = num2 / (num2 + fp * fp * (1 - prior));
    return { prior, sens, fp, pPos, post1, post2 };
  }, [priorPct, sensPct]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Microstate Multiplicities &amp; Bayesian Updating
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'microstates' ? (
              <KatexInline tex={`\\dfrac{\\sigma}{\\mu} = \\dfrac{1}{\\sqrt{${particleN}}} = ${microData.relWidth.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`P(D \\mid +) = ${(bayesData.post1 * 100).toFixed(1)}\\%`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'microstates'
                ? String.raw`\Omega(n_1) = \dfrac{N!}{n_1!(N - n_1)!},\qquad P(n_1) = \Omega(n_1)\,2^{-N},\qquad \mu = ${microData.mu.toFixed(1)},\;\sigma = ${microData.sigma.toFixed(2)}`
                : String.raw`P(D \mid +) = \dfrac{P(+\mid D)\,P(D)}{P(+\mid D)\,P(D) + P(+\mid D^c)\,P(D^c)} = ${(bayesData.post1).toFixed(4)},\qquad P(D \mid +,+) = ${(bayesData.post2).toFixed(4)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'microstates' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Symmetric binomial probability distribution over lattice microstates showing relative width narrowing as particle count N increases"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                {microData.probs.map((p, k) => {
                  const barSlot = plotW / (particleN + 1);
                  const barW = Math.max(6, barSlot * 0.72);
                  const cx = padL + (k + 0.5) * barSlot;
                  const barH = (p / (microData.maxP * 1.12)) * plotH;
                  const isPeak = k === particleN / 2;
                  return (
                    <g key={k}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={2}
                        fill={isPeak ? 'var(--diagram-emerald)' : 'var(--diagram-blue)'}
                        fillOpacity={isPeak ? 0.88 : 0.68}
                      />
                      {(particleN <= 14 || k % 2 === 0) && (
                        <text
                          x={cx}
                          y={h - padB + 16}
                          textAnchor="middle"
                          fill="var(--diagram-muted)"
                          fontSize={10.5}
                          fontWeight={600}
                        >
                          {k}
                        </text>
                      )}
                    </g>
                  );
                })}
                {[-1, 1].map((sign) => {
                  const kBound = microData.mu + sign * microData.sigma;
                  const barSlot = plotW / (particleN + 1);
                  const xLine = padL + (kBound + 0.5) * barSlot;
                  return (
                    <line
                      key={sign}
                      x1={xLine}
                      y1={padT}
                      x2={xLine}
                      y2={h - padB}
                      stroke="var(--diagram-amber)"
                      strokeWidth={1.5}
                      strokeDasharray="4 4"
                    />
                  );
                })}
                <text x={padL + plotW * 0.5} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Left-side count n₁ (dashed lines: μ ± σ)
                </text>
                <text x={padL + 8} y={padT + 10} fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Peak P({particleN / 2}) = {microData.maxP.toFixed(3)}
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Comparison of prior probability, single positive test posterior, and two-test sequential posterior"
                className="h-auto w-full select-none"
              >
                {[0, 0.25, 0.5, 0.75, 1.0].map((tick) => {
                  const x = 148 + tick * (w - 196);
                  return (
                    <g key={tick}>
                      <line x1={x} y1={34} x2={x} y2={h - 46} stroke="var(--diagram-faint)" strokeWidth={1} strokeDasharray="3 3" />
                      <text x={x} y={h - 24} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                        {Math.round(tick * 100)}%
                      </text>
                    </g>
                  );
                })}
                {(
                  [
                    { label: 'Prior P(D)', val: bayesData.prior, color: 'var(--diagram-muted)', y: 58 },
                    { label: 'After 1 Test P(D|+)', val: bayesData.post1, color: 'var(--diagram-blue)', y: 120 },
                    { label: 'After 2 Tests P(D|+,+)', val: bayesData.post2, color: 'var(--diagram-emerald)', y: 182 },
                  ] as const
                ).map((row) => {
                  const maxBarW = w - 196;
                  const barW = Math.max(4, row.val * maxBarW);
                  return (
                    <g key={row.label}>
                      <text x={136} y={row.y + 20} textAnchor="end" fill="var(--diagram-ink)" fontSize={11.5} fontWeight={700}>
                        {row.label}
                      </text>
                      <rect x={148} y={row.y} width={maxBarW} height={30} rx={5} fill="var(--diagram-faint)" fillOpacity={0.25} />
                      <rect x={148} y={row.y} width={barW} height={30} rx={5} fill={row.color} fillOpacity={0.85} />
                      <text
                        x={Math.min(148 + barW + 8, w - 42)}
                        y={row.y + 20}
                        fill="var(--diagram-ink)"
                        fontSize={11.5}
                        fontWeight={700}
                      >
                        {(row.val * 100).toFixed(1)}%
                      </text>
                    </g>
                  );
                })}
                <text x={w * 0.56} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                  False positive rate fixed at P(+ | Dᶜ) = 4.0% per test
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'microstates' ? (
                <>
                  Symmetric binomial occupancy sharpens as <KatexInline tex="N" /> grows, suppressing relative fluctuations as <KatexInline tex="N^{-1/2}" />
                </>
              ) : (
                <>
                  Even with high test sensitivity, a rare prior <KatexInline tex="P(D)" /> requires a second independent test to raise posterior confidence
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('microstates')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'microstates'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Two-State Microstates ($\Omega(n_1)$)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('bayes-update')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'bayes-update'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Sequential Bayes' Updating ($P(D\mid +)$)`} />
            </button>
          </div>

          {mode === 'microstates' ? (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-1-n" className="font-medium text-slate-700 dark:text-slate-200">
                  Particle Count <KatexInline tex="N" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`N = ${particleN}`} />
                </span>
              </div>
              <input
                id="c16-1-n"
                type="range"
                min={4}
                max={24}
                step={2}
                value={particleN}
                onChange={(e) => setParticleN(parseInt(e.target.value, 10))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-1-prior" className="font-medium text-slate-700 dark:text-slate-200">
                    Prior Prevalence <KatexInline tex="P(D)" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`${priorPct}\\%`} />
                  </span>
                </div>
                <input
                  id="c16-1-prior"
                  type="range"
                  min={1}
                  max={30}
                  step={1}
                  value={priorPct}
                  onChange={(e) => setPriorPct(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-1-sens" className="font-medium text-slate-700 dark:text-slate-200">
                    Sensitivity <KatexInline tex="P(+\mid D)" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`${sensPct}\\%`} />
                  </span>
                </div>
                <input
                  id="c16-1-sens"
                  type="range"
                  min={70}
                  max={99}
                  step={1}
                  value={sensPct}
                  onChange={(e) => setSensPct(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbDistributionsMomentsVisual() {
  const [mode, setMode] = useState<'poisson-vs-binomial' | 'maxwell-boltzmann'>('poisson-vs-binomial');
  const [trialsN, setTrialsN] = useState(12);
  const [lambdaVal, setLambdaVal] = useState(4.0);
  const [scaleA, setScaleA] = useState(0.9);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 22;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const discreteData = useMemo(() => {
    const maxK = 12;
    const p = lambdaVal / trialsN;
    const rows: Array<{ k: number; binom: number; pois: number }> = [];
    let maxProb = 0;
    let maxDiff = 0;
    let fact = 1;
    for (let k = 0; k <= maxK; k += 1) {
      if (k > 0) fact *= k;
      const pois = (Math.pow(lambdaVal, k) * Math.exp(-lambdaVal)) / fact;
      let binom = 0;
      if (k <= trialsN) {
        let c = 1;
        for (let j = 1; j <= k; j += 1) {
          c = (c * (trialsN - j + 1)) / j;
        }
        binom = c * Math.pow(p, k) * Math.pow(1 - p, trialsN - k);
      }
      rows.push({ k, binom, pois });
      maxProb = Math.max(maxProb, binom, pois);
      maxDiff = Math.max(maxDiff, Math.abs(binom - pois));
    }
    return { rows, maxProb: Math.max(0.22, maxProb * 1.12), maxDiff, p };
  }, [trialsN, lambdaVal]);

  const mbData = useMemo(() => {
    const vMax = 4.6;
    const vMp = Math.SQRT2 * scaleA;
    const vMean = Math.sqrt(8 / Math.PI) * scaleA;
    const vRms = Math.sqrt(3) * scaleA;
    const pdf = (v: number) =>
      Math.sqrt(2 / Math.PI) * ((v * v) / Math.pow(scaleA, 3)) * Math.exp(-(v * v) / (2 * scaleA * scaleA));
    const yPeak = pdf(vMp);
    const yMax = Math.max(0.9, yPeak * 1.16);
    const mapX = (v: number) => padL + (v / vMax) * plotW;
    const mapY = (y: number) => padT + (1 - y / yMax) * plotH;
    const pts: string[] = [];
    const steps = 160;
    for (let i = 0; i <= steps; i += 1) {
      const v = (vMax * i) / steps;
      pts.push(`${i === 0 ? 'M' : 'L'} ${mapX(v).toFixed(1)} ${mapY(pdf(v)).toFixed(1)}`);
    }
    return { path: pts.join(' '), vMp, vMean, vRms, mapX, mapY, pdf };
  }, [scaleA, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Poisson Rare-Event Limit &amp; Maxwell–Boltzmann Speeds
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'poisson-vs-binomial' ? (
              <KatexInline tex={`\\max_k |P_B(k) - P_P(k)| = ${discreteData.maxDiff.toFixed(4)}`} />
            ) : (
              <KatexInline tex={`v_{\\text{mp}} = ${mbData.vMp.toFixed(2)},\\;v_{\\text{rms}} = ${mbData.vRms.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'poisson-vs-binomial'
                ? String.raw`B(N=${trialsN},\,p=${discreteData.p.toFixed(3)}) \longrightarrow \operatorname{Pois}(\lambda = ${lambdaVal.toFixed(1)}),\qquad P(k) = \dfrac{\lambda^k e^{-\lambda}}{k!}`
                : String.raw`f(v) = \sqrt{\dfrac{2}{\pi}}\,\dfrac{v^2}{a^3}\,e^{-v^2/(2a^2)},\qquad v_{\text{mp}} = \sqrt{2}\,a < \langle v \rangle = \sqrt{\dfrac{8}{\pi}}\,a < v_{\text{rms}} = \sqrt{3}\,a`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'poisson-vs-binomial' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Overlay of Binomial bars and Poisson limit dots as trial count N grows at fixed mean lambda"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                {discreteData.rows.map((row) => {
                  const slot = plotW / discreteData.rows.length;
                  const cx = padL + (row.k + 0.5) * slot;
                  const barW = slot * 0.58;
                  const barH = (row.binom / discreteData.maxProb) * plotH;
                  const dotY = h - padB - (row.pois / discreteData.maxProb) * plotH;
                  return (
                    <g key={row.k}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={2}
                        fill="var(--diagram-blue)"
                        fillOpacity={0.55}
                      />
                      <circle cx={cx} cy={dotY} r={4.5} fill="var(--diagram-emerald)" stroke="white" strokeWidth={1.3} />
                      <text x={cx} y={h - padB + 16} textAnchor="middle" fill="var(--diagram-muted)" fontSize={10.5} fontWeight={600}>
                        {row.k}
                      </text>
                    </g>
                  );
                })}
                <text x={w - padR - 4} y={padT + 12} textAnchor="end" fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                  Bars: Binomial(N, λ/N)
                </text>
                <text x={w - padR - 4} y={padT + 28} textAnchor="end" fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Dots: Poisson(λ)
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Maxwell-Boltzmann molecular speed distribution with most probable, mean, and root-mean-square speed markers"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <path d={mbData.path} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.8} />
                {(
                  [
                    { label: 'v_mp', v: mbData.vMp, color: 'var(--diagram-amber)', yOff: 12 },
                    { label: '<v>', v: mbData.vMean, color: 'var(--diagram-emerald)', yOff: 27 },
                    { label: 'v_rms', v: mbData.vRms, color: 'var(--diagram-rose)', yOff: 42 },
                  ] as const
                ).map((m) => (
                  <g key={m.label}>
                    <line
                      x1={mbData.mapX(m.v)}
                      y1={mbData.mapY(mbData.pdf(m.v))}
                      x2={mbData.mapX(m.v)}
                      y2={h - padB}
                      stroke={m.color}
                      strokeWidth={1.8}
                      strokeDasharray="4 4"
                    />
                    <circle cx={mbData.mapX(m.v)} cy={mbData.mapY(mbData.pdf(m.v))} r={4} fill={m.color} />
                    <text x={w - padR - 4} y={padT + m.yOff} textAnchor="end" fill={m.color} fontSize={11} fontWeight={700}>
                      {m.label} = {m.v.toFixed(2)}
                    </text>
                  </g>
                ))}
                <text x={padL + plotW * 0.5} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Dimensionless Speed v
                </text>
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'poisson-vs-binomial' ? (
                <>
                  Increasing <KatexInline tex="N" /> at fixed <KatexInline tex="\lambda = Np" /> drives the binomial bars onto the limiting Poisson dots
                </>
              ) : (
                <>
                  Rightward skew of <KatexInline tex="v^2 e^{-v^2/(2a^2)}" /> enforces the invariant ordering <KatexInline tex="v_{\text{mp}} < \langle v \rangle < v_{\text{rms}}" />
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('poisson-vs-binomial')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'poisson-vs-binomial'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Poisson Limit of $B(N, \lambda/N)$`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('maxwell-boltzmann')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'maxwell-boltzmann'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Maxwell–Boltzmann Speed PDF`} />
            </button>
          </div>

          {mode === 'poisson-vs-binomial' ? (
            <>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-2-n" className="font-medium text-slate-700 dark:text-slate-200">
                    Trials <KatexInline tex="N" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`N = ${trialsN}`} />
                  </span>
                </div>
                <input
                  id="c16-2-n"
                  type="range"
                  min={8}
                  max={40}
                  step={1}
                  value={trialsN}
                  onChange={(e) => setTrialsN(parseInt(e.target.value, 10))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-[13px]">
                  <label htmlFor="c16-2-lam" className="font-medium text-slate-700 dark:text-slate-200">
                    Mean Rate <KatexInline tex="\lambda" />
                  </label>
                  <span className="font-semibold tabular-nums">
                    <KatexInline tex={`\\lambda = ${lambdaVal.toFixed(1)}`} />
                  </span>
                </div>
                <input
                  id="c16-2-lam"
                  type="range"
                  min={2}
                  max={6}
                  step={0.5}
                  value={lambdaVal}
                  onChange={(e) => setLambdaVal(parseFloat(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
                />
              </div>
            </>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-2-a" className="font-medium text-slate-700 dark:text-slate-200">
                  Thermal Scale <KatexInline tex="a = \sqrt{k_B T / m}" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`a = ${scaleA.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="c16-2-a"
                type="range"
                min={0.55}
                max={1.35}
                step={0.05}
                value={scaleA}
                onChange={(e) => setScaleA(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbCltBoltzmannVisual() {
  const [mode, setMode] = useState<'clt-uniform' | 'boltzmann-levels'>('clt-uniform');
  const [cltN, setCltN] = useState(2);
  const [tempTheta, setTempTheta] = useState(1.1);

  const w = 640;
  const h = 290;
  const padL = 48;
  const padR = 22;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const cltData = useMemo(() => {
    const zMin = -3.4;
    const zMax = 3.4;
    const yMax = 0.56;
    const mapX = (z: number) => padL + ((z - zMin) / (zMax - zMin)) * plotW;
    const mapY = (y: number) => padT + (1 - y / yMax) * plotH;

    const fact = (n: number) => {
      let res = 1;
      for (let i = 2; i <= n; i += 1) res *= i;
      return res;
    };
    const binom = (n: number, k: number) => fact(n) / (fact(k) * fact(n - k));
    const irwinHall = (u: number, n: number) => {
      if (u <= 0 || u >= n) return 0;
      let sum = 0;
      const limit = Math.floor(u);
      const signFact = 1 / fact(n - 1);
      for (let k = 0; k <= limit; k += 1) {
        const term = binom(n, k) * Math.pow(u - k, n - 1);
        sum += k % 2 === 0 ? term : -term;
      }
      return Math.max(0, sum * signFact);
    };

    const sigma = Math.sqrt(cltN / 12);
    const exactPts: string[] = [];
    const gaussPts: string[] = [];
    const steps = 170;
    let maxErr = 0;
    for (let i = 0; i <= steps; i += 1) {
      const z = zMin + ((zMax - zMin) * i) / steps;
      const u = cltN / 2 + sigma * z;
      const fExact = cltN === 1 ? (Math.abs(z) <= Math.sqrt(3) ? sigma : 0) : sigma * irwinHall(u, cltN);
      const fGauss = Math.exp(-0.5 * z * z) / Math.sqrt(2 * Math.PI);
      maxErr = Math.max(maxErr, Math.abs(fExact - fGauss));
      const cmd = i === 0 ? 'M' : 'L';
      exactPts.push(`${cmd} ${mapX(z).toFixed(1)} ${mapY(Math.min(yMax, fExact)).toFixed(1)}`);
      gaussPts.push(`${cmd} ${mapX(z).toFixed(1)} ${mapY(fGauss).toFixed(1)}`);
    }
    return { exactPath: exactPts.join(' '), gaussPath: gaussPts.join(' '), maxErr };
  }, [cltN, plotW, plotH]);

  const boltzData = useMemo(() => {
    const levels = [0, 1, 2, 3, 4];
    const weights = levels.map((n) => Math.exp(-n / tempTheta));
    const Z = weights.reduce((acc, val) => acc + val, 0);
    const probs = weights.map((val) => val / Z);
    const meanE = probs.reduce((acc, p, n) => acc + n * p, 0);
    const meanE2 = probs.reduce((acc, p, n) => acc + n * n * p, 0);
    const sigmaE = Math.sqrt(Math.max(0, meanE2 - meanE * meanE));
    return { levels, probs, Z, meanE, sigmaE };
  }, [tempTheta]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Central Limit Convergence &amp; Canonical Boltzmann Ladder
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            {mode === 'clt-uniform' ? (
              <KatexInline tex={`N = ${cltN},\\;\\max |f_{Z_N} - \\phi| = ${cltData.maxErr.toFixed(3)}`} />
            ) : (
              <KatexInline tex={`\\langle E \\rangle/\\varepsilon = ${boltzData.meanE.toFixed(2)},\\;\\sigma_E/\\varepsilon = ${boltzData.sigmaE.toFixed(2)}`} />
            )}
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={
              mode === 'clt-uniform'
                ? String.raw`Z_N = \dfrac{\sum_{i=1}^{N} X_i}{\sqrt{N/12}} \xrightarrow{\,d\,} \mathcal{N}(0, 1),\qquad X_i \stackrel{\text{i.i.d.}}{\sim} \operatorname{Uniform}\!\left[-\dfrac{1}{2}, \dfrac{1}{2}\right]`
                : String.raw`p_n = \dfrac{e^{-n\varepsilon/(k_B T)}}{Z},\qquad Z = \sum_{n=0}^{4} e^{-n\varepsilon/(k_B T)} = ${boltzData.Z.toFixed(2)},\qquad \dfrac{k_B T}{\varepsilon} = ${tempTheta.toFixed(2)}`
            }
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            {mode === 'clt-uniform' ? (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Exact standardized Irwin-Hall sum density converging rapidly to the standard normal Gaussian curve"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL + plotW * 0.5} y1={padT} x2={padL + plotW * 0.5} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.2} />
                <path d={cltData.gaussPath} fill="none" stroke="var(--diagram-emerald)" strokeWidth={2.2} strokeDasharray="5 4" />
                <path d={cltData.exactPath} fill="none" stroke="var(--diagram-blue)" strokeWidth={2.8} />
                <text x={w - padR - 4} y={padT + 12} textAnchor="end" fill="var(--diagram-blue)" fontSize={11} fontWeight={700}>
                  Exact sum density (N = {cltN})
                </text>
                <text x={w - padR - 4} y={padT + 28} textAnchor="end" fill="var(--diagram-emerald)" fontSize={11} fontWeight={700}>
                  Standard Normal N(0, 1)
                </text>
                <text x={padL + plotW * 0.5} y={h - 8} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                  Standardized Variable z
                </text>
              </svg>
            ) : (
              <svg
                viewBox={`0 0 ${w} ${h}`}
                role="img"
                aria-label="Canonical Boltzmann occupation probabilities across five equally spaced energy levels"
                className="h-auto w-full select-none"
              >
                <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
                <line
                  x1={padL}
                  y1={h - padB - 0.2 * plotH}
                  x2={w - padR}
                  y2={h - padB - 0.2 * plotH}
                  stroke="var(--diagram-amber)"
                  strokeWidth={1.3}
                  strokeDasharray="4 4"
                />
                <text x={w - padR - 4} y={h - padB - 0.2 * plotH - 6} textAnchor="end" fill="var(--diagram-amber)" fontSize={10.5} fontWeight={700}>
                  High-T uniform limit (1/5 = 0.20)
                </text>
                {boltzData.probs.map((p, n) => {
                  const slot = plotW / 5;
                  const barW = slot * 0.5;
                  const cx = padL + (n + 0.5) * slot;
                  const barH = p * plotH;
                  return (
                    <g key={n}>
                      <rect
                        x={cx - barW / 2}
                        y={h - padB - barH}
                        width={barW}
                        height={barH}
                        rx={3}
                        fill="var(--diagram-blue)"
                        fillOpacity={0.82}
                      />
                      <text x={cx} y={h - padB - barH - 7} textAnchor="middle" fill="var(--diagram-ink)" fontSize={11} fontWeight={700}>
                        {p.toFixed(3)}
                      </text>
                      <text x={cx} y={h - padB + 17} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                        E = {n}ε
                      </text>
                    </g>
                  );
                })}
              </svg>
            )}
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              {mode === 'clt-uniform' ? (
                <>
                  Even starting from a flat <KatexInline tex="\operatorname{Uniform}[-0.5, 0.5]" /> box, <KatexInline tex="N = 4" /> terms already mimic <KatexInline tex="\mathcal{N}(0, 1)" />
                </>
              ) : (
                <>
                  Raising <KatexInline tex="k_B T / \varepsilon" /> flattens the exponential Boltzmann ladder toward maximum-entropy equipartition
                </>
              )}
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <div className="grid grid-cols-1 gap-1.5">
            <button
              type="button"
              onClick={() => setMode('clt-uniform')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'clt-uniform'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Central Limit Theorem ($N$ Uniforms)`} />
            </button>
            <button
              type="button"
              onClick={() => setMode('boltzmann-levels')}
              className={`rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'boltzmann-levels'
                  ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
              }`}
            >
              <LatexInlineText text={String.raw`Boltzmann Population Ladder ($p_n$)`} />
            </button>
          </div>

          {mode === 'clt-uniform' ? (
            <div>
              <p className="mb-2 text-[13px] font-medium text-slate-700 dark:text-slate-200">
                Summands <KatexInline tex="N" />
              </p>
              <div className="grid grid-cols-4 gap-1.5">
                {[1, 2, 4, 8].map((nVal) => (
                  <button
                    key={nVal}
                    type="button"
                    onClick={() => setCltN(nVal)}
                    className={`rounded-lg border py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      cltN === nVal
                        ? 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <KatexInline tex={`${nVal}`} />
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between text-[13px]">
                <label htmlFor="c16-3-t" className="font-medium text-slate-700 dark:text-slate-200">
                  Thermal Ratio <KatexInline tex="k_B T / \varepsilon" />
                </label>
                <span className="font-semibold tabular-nums">
                  <KatexInline tex={`${tempTheta.toFixed(2)}`} />
                </span>
              </div>
              <input
                id="c16-3-t"
                type="range"
                min={0.3}
                max={4.0}
                step={0.05}
                value={tempTheta}
                onChange={(e) => setTempTheta(parseFloat(e.target.value))}
                className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProbRegressionErrorsVisual() {
  const [noiseAmp, setNoiseAmp] = useState(0);
  const [withOutlier, setWithOutlier] = useState(false);

  const w = 640;
  const h = 290;
  const padL = 52;
  const padR = 24;
  const padT = 24;
  const padB = 38;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  const fit = useMemo(() => {
    const xs = [1, 2, 3, 4, 5];
    const baseYs = [0.21, 0.39, 0.62, 0.78, 1.0];
    const signs = [-1, 1, -1, 1, -0.5];
    const ys = baseYs.map((y, i) => {
      const outlierBoost = withOutlier && i === 3 ? 0.14 : 0;
      return y + signs[i] * noiseAmp + outlierBoost;
    });

    const n = xs.length;
    const meanX = xs.reduce((a, b) => a + b, 0) / n;
    const meanY = ys.reduce((a, b) => a + b, 0) / n;
    let sxx = 0;
    let sxy = 0;
    let syy = 0;
    for (let i = 0; i < n; i += 1) {
      const dx = xs[i] - meanX;
      const dy = ys[i] - meanY;
      sxx += dx * dx;
      sxy += dx * dy;
      syy += dy * dy;
    }
    const mHat = sxy / sxx;
    const bHat = meanY - mHat * meanX;
    const yHats = xs.map((x) => mHat * x + bHat);
    let sse = 0;
    for (let i = 0; i < n; i += 1) {
      const r = ys[i] - yHats[i];
      sse += r * r;
    }
    const sy = Math.sqrt(sse / (n - 2));
    const sigmaM = sy / Math.sqrt(sxx);
    const sigmaB = sy * Math.sqrt(1 / n + (meanX * meanX) / sxx);
    const r2 = 1 - sse / syy;

    const xMin = 0.5;
    const xMax = 5.5;
    const yMin = 0;
    const yMax = 1.25;
    const mapX = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
    const mapY = (y: number) => padT + (1 - (y - yMin) / (yMax - yMin)) * plotH;

    return { xs, ys, yHats, mHat, bHat, sy, sigmaM, sigmaB, r2, mapX, mapY, xMin, xMax };
  }, [noiseAmp, withOutlier, plotW, plotH]);

  return (
    <div className="my-6 rounded-xl border border-slate-200 bg-white p-5 sm:p-6 dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-100 pb-3.5 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
            Interactive Graph · Beer–Lambert Least-Squares Fit &amp; Parameter Uncertainties
          </p>
          <span className="text-[13px] font-semibold tabular-nums text-slate-700 dark:text-slate-300">
            <KatexInline tex={`R^2 = ${fit.r2.toFixed(4)}`} />
          </span>
        </div>
        <div className="mt-1.5 flex min-h-[2.75rem] flex-wrap items-center py-1 text-[15px] font-medium text-slate-900 dark:text-slate-100">
          <KatexInline
            tex={String.raw`\hat{m} = ${fit.mHat.toFixed(4)} \pm ${fit.sigmaM.toFixed(4)},\qquad \hat{b} = ${fit.bHat.toFixed(4)} \pm ${fit.sigmaB.toFixed(4)},\qquad s_y = ${fit.sy.toFixed(4)}`}
            className="katex-wrap"
          />
        </div>
      </div>

      <div className="mt-4 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-lg border border-slate-200/80 bg-slate-50/70 p-2.5 dark:border-slate-800 dark:bg-slate-950/60">
            <svg
              viewBox={`0 0 ${w} ${h}`}
              role="img"
              aria-label="Beer-Lambert ordinary least-squares line fit showing measured absorbance points and vertical residual segments"
              className="h-auto w-full select-none"
            >
              <line x1={padL} y1={h - padB} x2={w - padR} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line x1={padL} y1={padT} x2={padL} y2={h - padB} stroke="var(--diagram-faint)" strokeWidth={1.3} />
              <line
                x1={fit.mapX(fit.xMin)}
                y1={fit.mapY(fit.mHat * fit.xMin + fit.bHat)}
                x2={fit.mapX(fit.xMax)}
                y2={fit.mapY(fit.mHat * fit.xMax + fit.bHat)}
                stroke="var(--diagram-blue)"
                strokeWidth={2.5}
              />
              {fit.xs.map((x, i) => {
                const px = fit.mapX(x);
                const py = fit.mapY(fit.ys[i]);
                const pyHat = fit.mapY(fit.yHats[i]);
                const isOutlier = withOutlier && i === 3;
                return (
                  <g key={x}>
                    <line x1={px} y1={py} x2={px} y2={pyHat} stroke="var(--diagram-rose)" strokeWidth={2} />
                    <circle
                      cx={px}
                      cy={py}
                      r={5}
                      fill={isOutlier ? 'var(--diagram-rose)' : 'var(--diagram-emerald)'}
                      stroke="white"
                      strokeWidth={1.4}
                    />
                    <text x={px} y={h - padB + 16} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                      {x}
                    </text>
                  </g>
                );
              })}
              <text x={padL + plotW * 0.5} y={h - 6} textAnchor="middle" fill="var(--diagram-muted)" fontSize={11} fontWeight={600}>
                Concentration c (mM): vertical rose bars show residuals yᵢ − ŷᵢ
              </text>
            </svg>
            <p className="mt-2 text-center text-[11.5px] leading-relaxed text-slate-500 dark:text-slate-400">
              Minimizing <KatexInline tex="\sum_i (y_i - \hat{m}x_i - \hat{b})^2" /> determines both the Beer–Lambert slope and its standard error{' '}
              <KatexInline tex="\sigma_m = \dfrac{s_y}{\sqrt{S_{xx}}}" />
            </p>
          </div>
        </div>

        <div className="space-y-4 lg:col-span-4">
          <button
            type="button"
            onClick={() => setWithOutlier((prev) => !prev)}
            className={`w-full rounded-lg border px-3 py-2 text-left text-xs font-semibold transition-colors cursor-pointer ${
              withOutlier
                ? 'border-rose-600 bg-rose-50 text-rose-900 dark:border-rose-500 dark:bg-rose-950/60 dark:text-rose-100'
                : 'border-blue-600 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
            }`}
          >
            <LatexInlineText
              text={
                withOutlier
                  ? String.raw`Outlier Active at $c = 4\text{ mM}$ ($+0.14$)`
                  : String.raw`Toggle Outlier at $c = 4\text{ mM}$`
              }
            />
          </button>

          <div>
            <div className="flex items-center justify-between text-[13px]">
              <label htmlFor="c16-4-noise" className="font-medium text-slate-700 dark:text-slate-200">
                Noise Perturbation <KatexInline tex="\eta" />
              </label>
              <span className="font-semibold tabular-nums">
                <KatexInline tex={`\\eta = ${noiseAmp.toFixed(2)}`} />
              </span>
            </div>
            <input
              id="c16-4-noise"
              type="range"
              min={0}
              max={0.08}
              step={0.01}
              value={noiseAmp}
              onChange={(e) => setNoiseAmp(parseFloat(e.target.value))}
              className="mt-1.5 w-full accent-blue-700 cursor-pointer dark:accent-blue-400"
            />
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
  if (visualId === 'vector-triple-frenet') {
    return <VectorTripleFrenetVisual />;
  }
  if (visualId === 'grad-div-curl-fields') {
    return <GradDivCurlVisual />;
  }
  if (visualId === 'line-integrals-potentials') {
    return <LineIntegralsPotentialsVisual />;
  }
  if (visualId === 'greens-gauss-stokes') {
    return <GreensGaussStokesVisual />;
  }
  if (visualId === 'curvilinear-del-operators') {
    return <CurvilinearDelOperatorsVisual />;
  }
  if (visualId === 'fourier-partial-sums') {
    return <FourierPartialSumsVisual />;
  }
  if (visualId === 'fourier-symmetry-gibbs') {
    return <FourierSymmetryGibbsVisual />;
  }
  if (visualId === 'fourier-complex-parseval') {
    return <FourierComplexParsevalVisual />;
  }
  if (visualId === 'fourier-transform-pairs') {
    return <FourierTransformPairsVisual />;
  }
  if (visualId === 'fourier-convolution-uncertainty') {
    return <FourierConvolutionUncertaintyVisual />;
  }
  if (visualId === 'ode-slope-integrating') {
    return <OdeSlopeIntegratingVisual />;
  }
  if (visualId === 'ode-damping-phase') {
    return <OdeDampingPhaseVisual />;
  }
  if (visualId === 'ode-driven-resonance') {
    return <OdeDrivenResonanceVisual />;
  }
  if (visualId === 'ode-laplace-poles') {
    return <OdeLaplacePolesVisual />;
  }
  if (visualId === 'ode-systems-phase-plane') {
    return <OdeSystemsPhasePlaneVisual />;
  }
  if (visualId === 'ode-runge-kutta') {
    return <OdeRungeKuttaVisual />;
  }
  if (visualId === 'var-euler-lagrange') {
    return <VarEulerLagrangeVisual />;
  }
  if (visualId === 'var-isoperimetric') {
    return <VarIsoperimetricVisual />;
  }
  if (visualId === 'var-hamilton-lagrange') {
    return <VarHamiltonLagrangeVisual />;
  }
  if (visualId === 'var-rayleigh-ritz') {
    return <VarRayleighRitzVisual />;
  }
  if (visualId === 'tensor-index-notation') {
    return <TensorIndexNotationVisual />;
  }
  if (visualId === 'tensor-cartesian-transform') {
    return <TensorCartesianTransformVisual />;
  }
  if (visualId === 'tensor-general-metric') {
    return <TensorGeneralMetricVisual />;
  }
  if (visualId === 'tensor-covariant-derivative') {
    return <TensorCovariantDerivativeVisual />;
  }
  if (visualId === 'spec-gamma-factorial') {
    return <SpecGammaFactorialVisual />;
  }
  if (visualId === 'spec-beta-elliptic') {
    return <SpecBetaEllipticVisual />;
  }
  if (visualId === 'spec-erf-incomplete') {
    return <SpecErfIncompleteVisual />;
  }
  if (visualId === 'spec-stirling-laplace') {
    return <SpecStirlingLaplaceVisual />;
  }
  if (visualId === 'series-frobenius-hermite') {
    return <SeriesFrobeniusHermiteVisual />;
  }
  if (visualId === 'series-frobenius-indicial') {
    return <SeriesFrobeniusIndicialVisual />;
  }
  if (visualId === 'series-legendre-harmonics') {
    return <SeriesLegendreHarmonicsVisual />;
  }
  if (visualId === 'series-laguerre-bessel') {
    return <SeriesLaguerreBesselVisual />;
  }
  if (visualId === 'series-sturm-liouville') {
    return <SeriesSturmLiouvilleVisual />;
  }
  if (visualId === 'pde-characteristics-wave') {
    return <PdeCharacteristicsWaveVisual />;
  }
  if (visualId === 'pde-diffusion-cartesian') {
    return <PdeDiffusionCartesianVisual />;
  }
  if (visualId === 'pde-cylindrical-spherical') {
    return <PdeCylindricalSphericalVisual />;
  }
  if (visualId === 'pde-greens-transforms') {
    return <PdeGreensTransformsVisual />;
  }
  if (visualId === 'complex-analytic-conformal') {
    return <ComplexAnalyticConformalVisual />;
  }
  if (visualId === 'complex-cauchy-contours') {
    return <ComplexCauchyContoursVisual />;
  }
  if (visualId === 'complex-laurent-residues') {
    return <ComplexLaurentResiduesVisual />;
  }
  if (visualId === 'complex-contour-applications') {
    return <ComplexContourApplicationsVisual />;
  }
  if (visualId === 'prob-combinatorics-bayes') {
    return <ProbCombinatoricsBayesVisual />;
  }
  if (visualId === 'prob-distributions-moments') {
    return <ProbDistributionsMomentsVisual />;
  }
  if (visualId === 'prob-clt-boltzmann') {
    return <ProbCltBoltzmannVisual />;
  }
  if (visualId === 'prob-regression-errors') {
    return <ProbRegressionErrorsVisual />;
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
