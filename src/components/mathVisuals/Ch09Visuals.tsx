import { useMemo, useState } from 'react';
import type { SectionVisualId } from '../../data/mathFoundationSyllabus';
import { KatexInline } from '../KatexInline';
import { LatexInlineText } from '../LatexDocument';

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


export default function Ch09Visuals({ visualId }: { visualId: SectionVisualId }) {
  switch (visualId) {
    case 'ode-slope-integrating':
      return <OdeSlopeIntegratingVisual />;
    case 'ode-damping-phase':
      return <OdeDampingPhaseVisual />;
    case 'ode-driven-resonance':
      return <OdeDrivenResonanceVisual />;
    case 'ode-laplace-poles':
      return <OdeLaplacePolesVisual />;
    case 'ode-systems-phase-plane':
      return <OdeSystemsPhasePlaneVisual />;
    case 'ode-runge-kutta':
      return <OdeRungeKuttaVisual />;
    default:
      return null;
  }
}
