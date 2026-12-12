import { useMemo, useState } from 'react';
import {
  computeEnclosedProbability,
  getMeanRadiusA0,
  type AtomicOrbitalSpec,
} from '../data/orbitals';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';

type PlotMode = 'P' | 'R' | 'R2';

interface RadialWavefunctionPlotProps {
  orbital: AtomicOrbitalSpec;
  probeR: number;
  onChangeProbeR: (r: number) => void;
}

export function RadialWavefunctionPlot({
  orbital,
  probeR,
  onChangeProbeR,
}: RadialWavefunctionPlotProps) {
  const [mode, setMode] = useState<PlotMode>('P');

  const meanR = useMemo(
    () => getMeanRadiusA0(orbital.n, orbital.l),
    [orbital.n, orbital.l]
  );

  const clampedProbeR = Math.min(orbital.rMaxPlotA0, Math.max(0, probeR));

  const enclosedPct = useMemo(
    () => computeEnclosedProbability(orbital, clampedProbeR) * 100,
    [orbital, clampedProbeR]
  );

  const chart = useMemo(() => {
    const W = 520;
    const H = 204;
    const padL = 44;
    const padR = 16;
    const padT = 20;
    const padB = 30;
    const innerW = W - padL - padR;
    const innerH = H - padT - padB;
    const maxR = orbital.rMaxPlotA0;
    const steps = 180;

    const samples: Array<{ r: number; val: number }> = [];
    let minVal = 0;
    let maxVal = 0;
    let peakR = 0;
    let peakP = -Infinity;

    for (let i = 0; i <= steps; i++) {
      const r = (i / steps) * maxR;
      const rnl = orbital.radialValue(r);
      const pVal = r * r * rnl * rnl;
      if (pVal > peakP) {
        peakP = pVal;
        peakR = r;
      }

      const val = mode === 'P' ? pVal : mode === 'R' ? rnl : rnl * rnl;
      samples.push({ r, val });
      if (val > maxVal) maxVal = val;
      if (val < minVal) minVal = val;
    }

    const yMin = mode === 'R' ? Math.min(minVal * 1.15, -maxVal * 0.15) : 0;
    const yMax = Math.max(1e-6, maxVal * 1.14);
    const ySpan = Math.max(1e-6, yMax - yMin);

    const toX = (r: number) => padL + (r / maxR) * innerW;
    const toY = (v: number) => padT + ((yMax - v) / ySpan) * innerH;

    const zeroY = toY(0);
    const linePath = samples
      .map((s, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(s.r).toFixed(2)} ${toY(s.val).toFixed(2)}`)
      .join(' ');

    const posAreaPath =
      samples
        .map((s, idx) => {
          const yClamped = toY(Math.max(0, s.val));
          return `${idx === 0 ? 'M' : 'L'} ${toX(s.r).toFixed(2)} ${yClamped.toFixed(2)}`;
        })
        .join(' ') +
      ` L ${toX(maxR).toFixed(2)} ${zeroY.toFixed(2)} L ${toX(0).toFixed(2)} ${zeroY.toFixed(2)} Z`;

    const negAreaPath =
      mode === 'R'
        ? samples
            .map((s, idx) => {
              const yClamped = toY(Math.min(0, s.val));
              return `${idx === 0 ? 'M' : 'L'} ${toX(s.r).toFixed(2)} ${yClamped.toFixed(2)}`;
            })
            .join(' ') +
          ` L ${toX(maxR).toFixed(2)} ${zeroY.toFixed(2)} L ${toX(0).toFixed(2)} ${zeroY.toFixed(2)} Z`
        : '';

    const tickStep = maxR <= 10 ? 2 : maxR <= 16 ? 2 : maxR <= 24 ? 4 : 6;
    const ticks: number[] = [];
    for (let t = 0; t <= maxR; t += tickStep) {
      ticks.push(t);
    }

    const probeRnl = orbital.radialValue(clampedProbeR);
    const probeVal =
      mode === 'P'
        ? clampedProbeR * clampedProbeR * probeRnl * probeRnl
        : mode === 'R'
          ? probeRnl
          : probeRnl * probeRnl;

    return {
      W,
      H,
      padL,
      padR,
      padT,
      padB,
      zeroY,
      linePath,
      posAreaPath,
      negAreaPath,
      ticks,
      toX,
      toY,
      peakR,
      peakVal: peakP,
      probeVal,
    };
  }, [orbital, mode, clampedProbeR]);

  const meanX = chart.toX(Math.min(orbital.rMaxPlotA0, meanR));
  const probeX = chart.toX(clampedProbeR);
  const probeY = chart.toY(chart.probeVal);

  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 p-4">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h4 className="text-xs font-semibold text-slate-900 dark:text-slate-100">
            {mode === 'P' ? (
              <>
                Radial Distribution <KatexInline tex="P_{n,l}(r) = r^2 R_{n,l}^2(r)" />
              </>
            ) : mode === 'R' ? (
              <>
                Radial Wavefunction <KatexInline tex="R_{n,l}(r)" />
              </>
            ) : (
              <>
                Radial Density <KatexInline tex="R_{n,l}^2(r)" />
              </>
            )}
          </h4>
          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
            <KatexInline tex={`r_{\\mathrm{mp}} \\approx ${chart.peakR.toFixed(1)}\\,a_0`} />
            {' · '}
            <KatexInline tex={`\\langle r \\rangle = ${meanR.toFixed(1)}\\,a_0`} />
            {orbital.radialNodePositionsA0.length > 0 && (
              <>
                {' · '}Nodes:{' '}
                <KatexInline
                  tex={orbital.radialNodePositionsA0
                    .map((v) => `${Number(v.toFixed(2))}\\,a_0`)
                    .join(',\\; ')}
                />
              </>
            )}
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center gap-1.5">
          <LatexSelect
            id="radial-mode-select"
            ariaLabel="Radial function display mode"
            compact
            value={mode}
            onChange={(val) => setMode(val as PlotMode)}
            className="min-w-[170px]"
            options={[
              { value: 'P', label: <KatexInline tex="\text{Radial Dist. }r^2R^2(r)" /> },
              { value: 'R', label: <KatexInline tex="\text{Wavefunction }R(r)" /> },
              { value: 'R2', label: <KatexInline tex="\text{Density }R^2(r)" /> },
            ]}
          />
        </div>
      </div>

      <div className="relative mt-2.5 w-full">
        {meanR <= orbital.rMaxPlotA0 && (
          <div
            className="pointer-events-none absolute top-0.5 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap"
            style={{ left: `${((meanX + 4) / chart.W) * 100}%` }}
          >
            <KatexInline tex="\langle r \rangle" />
          </div>
        )}
        <svg
          viewBox={`0 0 ${chart.W} ${chart.H}`}
          className="h-auto w-full select-none"
          role="img"
          aria-label={`Radial plot for ${orbital.label}`}
        >
          {/* Baseline / Zero Axis */}
          <line
            x1={chart.padL}
            y1={chart.zeroY}
            x2={chart.W - chart.padR}
            y2={chart.zeroY}
            stroke="var(--diagram-muted)"
            strokeWidth="1.1"
          />
          {/* Left Axis */}
          <line
            x1={chart.padL}
            y1={chart.padT}
            x2={chart.padL}
            y2={chart.H - chart.padB}
            stroke="var(--diagram-border)"
            strokeWidth="1.1"
          />

          {/* Expectation value <r> reference guide */}
          {meanR <= orbital.rMaxPlotA0 && (
            <line
              x1={meanX}
              y1={chart.padT}
              x2={meanX}
              y2={chart.H - chart.padB}
              stroke="var(--diagram-muted)"
              strokeWidth="1"
              strokeDasharray="2 3"
              opacity="0.7"
            />
          )}

          {/* Positive & Negative Shaded Areas */}
          <path d={chart.posAreaPath} fill="var(--diagram-blue)" fillOpacity="0.13" />
          {chart.negAreaPath && (
            <path d={chart.negAreaPath} fill="var(--diagram-rose)" fillOpacity="0.14" />
          )}

          {/* Main Curve */}
          <path
            d={chart.linePath}
            fill="none"
            stroke="var(--diagram-blue)"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
          />

          {/* Radial Node Markers */}
          {orbital.radialNodePositionsA0.map((nodeR) => {
            const nx = chart.toX(nodeR);
            return (
              <g key={nodeR}>
                <line
                  x1={nx}
                  y1={chart.padT}
                  x2={nx}
                  y2={chart.H - chart.padB}
                  stroke="var(--diagram-rose)"
                  strokeWidth="1"
                  strokeDasharray="3 3"
                  opacity="0.65"
                />
                <circle cx={nx} cy={chart.zeroY} r="3.5" fill="var(--diagram-rose)" />
              </g>
            );
          })}

          {/* Interactive Shell Probe Crosshair */}
          <line
            x1={probeX}
            y1={chart.padT}
            x2={probeX}
            y2={chart.H - chart.padB}
            stroke="var(--diagram-ink)"
            strokeWidth="1.1"
            strokeDasharray="4 2"
            opacity="0.6"
          />
          <circle cx={probeX} cy={probeY} r="4" fill="var(--diagram-ink)" stroke="var(--diagram-surface)" strokeWidth="1.2" />

          {/* X-axis ticks */}
          {chart.ticks.map((t) => {
            const x = chart.toX(t);
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={chart.H - chart.padB}
                  x2={x}
                  y2={chart.H - chart.padB + 4}
                  stroke="var(--diagram-muted)"
                  strokeWidth="1"
                />
                <text
                  x={x}
                  y={chart.H - chart.padB + 15}
                  textAnchor="middle"
                  className="fill-slate-500 dark:fill-slate-400 text-[10px]"
                  style={{ fontFamily: '"CMU Serif", "KaTeX_Main", Georgia, serif' }}
                >
                  {t}
                </text>
              </g>
            );
          })}

        </svg>
        <div className="flex justify-end pr-2 text-[11px] font-medium text-slate-600 dark:text-slate-400">
          <KatexInline tex="r / a_0" />
        </div>
      </div>

      {/* Interactive Radial Shell Probe Slider */}
      <div className="mt-2.5 flex flex-wrap items-center gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 px-3 py-2">
        <label htmlFor="radial-probe-slider" className="text-[11px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
          Shell Probe <KatexInline tex="r" />:
        </label>
        <input
          id="radial-probe-slider"
          type="range"
          min={0.2}
          max={orbital.rMaxPlotA0}
          step={0.2}
          value={clampedProbeR}
          onChange={(e) => onChangeProbeR(parseFloat(e.target.value))}
          className="h-1.5 min-w-[110px] flex-1 cursor-pointer accent-blue-700 dark:accent-blue-500"
        />
        <span className="font-latex text-xs font-semibold text-slate-900 dark:text-slate-100 tabular-nums whitespace-nowrap">
          {clampedProbeR.toFixed(1)} <KatexInline tex="a_0" className="font-normal text-slate-500 dark:text-slate-400" />
        </span>
        <span className="border-l border-slate-200 dark:border-slate-800 pl-3 font-latex text-xs font-medium text-blue-700 dark:text-blue-400 tabular-nums whitespace-nowrap">
          <KatexInline tex={`P(r \\le ${clampedProbeR.toFixed(1)}a_0) = ${enclosedPct.toFixed(1)}\\%`} />
        </span>
      </div>
    </div>
  );
}
