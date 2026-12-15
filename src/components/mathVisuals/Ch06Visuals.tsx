import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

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


export default function Ch06Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'double-integral-fubini':
      return <DoubleIntegralFubiniVisual />;
    case 'triple-centroid-inertia':
      return <TripleCentroidInertiaVisual />;
    case 'curvilinear-multiple-integrals':
      return <CurvilinearMultipleIntegralsVisual />;
    case 'parametric-surface-area':
      return <ParametricSurfaceAreaVisual />;
    default:
      return null;
  }
}
