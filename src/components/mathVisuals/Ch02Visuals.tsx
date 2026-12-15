import { useMemo, useState } from 'react';
import { AlertTriangle, CheckCircle2, RotateCcw } from 'lucide-react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';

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


export default function Ch02Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'argand-conjugate-geometry':
      return <ArgandConjugateVisual />;
    case 'euler-roots-unity':
      return <EulerRootsUnityVisual />;
    case 'complex-log-hyperbolic':
      return <ComplexLogHyperbolicVisual />;
    default:
      return null;
  }
}
