import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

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


export default function Ch10Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'var-euler-lagrange':
      return <VarEulerLagrangeVisual />;
    case 'var-isoperimetric':
      return <VarIsoperimetricVisual />;
    case 'var-hamilton-lagrange':
      return <VarHamiltonLagrangeVisual />;
    case 'var-rayleigh-ritz':
      return <VarRayleighRitzVisual />;
    default:
      return null;
  }
}
