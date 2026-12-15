import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Clock, Pause, Play, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { KatexInline, KatexProse } from './KatexInline';
import { KineticsViewer3D } from './KineticsViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type KineticsExpId = 'iodine-clock' | 'crystal-violet' | 'h2o2-decomp';

interface KineticsExperiment {
  id: KineticsExpId;
  title: string;
  shortLabel: string;
  shortLabelTex: string;
  equationTex: string;
  eaKjPerMol: number; // activation energy
  kRef298: number; // rate constant at 298.15 K (s^-1)
  totalWindowSec: number;
  hasGasSyringe: boolean;
  note: string;
}

const KINETICS_EXPERIMENTS: KineticsExperiment[] = [
  {
    id: 'iodine-clock',
    title: 'Persulfate-Iodide Iodine Clock',
    shortLabel: 'Iodine Clock (Starch)',
    shortLabelTex: '\\text{Iodine Clock (Starch)}',
    equationTex: '\\mathrm{S_2O_8^{2-}} + 2\\,\\mathrm{I^-} \\rightarrow 2\\,\\mathrm{SO_4^{2-}} + \\mathrm{I_2}',
    eaKjPerMol: 46.5,
    kRef298: 0.045,
    totalWindowSec: 45,
    hasGasSyringe: false,
    note: 'Solution stays colorless until $\\mathrm{S_2O_3^{2-}}$ is exhausted, then snaps instantaneously to deep starch-iodine blue-black.',
  },
  {
    id: 'crystal-violet',
    title: 'Crystal Violet Alkaline Bleaching',
    shortLabel: 'Crystal Violet + OH⁻',
    shortLabelTex: '\\text{Crystal Violet} + \\mathrm{OH^-}',
    equationTex: '\\mathrm{CV^+(aq)} + \\mathrm{OH^-(aq)} \\rightarrow \\mathrm{CV\\text{-}OH(aq)}',
    eaKjPerMol: 52.0,
    kRef298: 0.055,
    totalWindowSec: 60,
    hasGasSyringe: false,
    note: 'Pseudo-first-order nucleophilic attack decolorizes intense purple $\\mathrm{CV^+}$ smoothly along $\\exp(-k_{\\mathrm{obs}} t)$.',
  },
  {
    id: 'h2o2-decomp',
    title: 'Catalyzed Hydrogen Peroxide Decomposition',
    shortLabel: '2 H₂O₂ -> 2 H₂O + O₂(g)',
    shortLabelTex: '2\\,\\mathrm{H_2O_2} \\rightarrow 2\\,\\mathrm{H_2O} + \\mathrm{O_2(g)}',
    equationTex: '2\\,\\mathrm{H_2O_2(aq)} \\xrightarrow{\\mathrm{I^-}} 2\\,\\mathrm{H_2O(l)} + \\mathrm{O_2(g)}\\uparrow',
    eaKjPerMol: 56.2,
    kRef298: 0.068,
    totalWindowSec: 50,
    hasGasSyringe: true,
    note: 'First-order $\\mathrm{O_2}$ gas evolution measured by volumetric displacement of the attached 3D gas syringe.',
  },
];

interface ArrheniusPoint {
  id: number;
  tempK: number;
  kVal: number;
}

const R_KJ = 0.0083144626;
const T_REF = 298.15;

export function KineticsSection() {
  const [expId, setExpId] = useState<KineticsExpId>('iodine-clock');
  const exp = KINETICS_EXPERIMENTS.find((e) => e.id === expId) ?? KINETICS_EXPERIMENTS[0];

  const [temperatureK, setTemperatureK] = useState<number>(298.15);
  const [concMultiplier, setConcMultiplier] = useState<number>(1.0); // 0.5x to 2.0x
  const [elapsedSec, setElapsedSec] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [arrheniusPoints, setArrheniusPoints] = useState<ArrheniusPoint[]>([]);

  // Arrhenius k(T) = k_298 * exp((-Ea/R) * (1/T - 1/298.15)) * concMultiplier
  const kT =
    exp.kRef298 *
    Math.exp((-exp.eaKjPerMol / R_KJ) * (1 / temperatureK - 1 / T_REF)) *
    concMultiplier;
  const halfLifeSec = Math.LN2 / Math.max(1e-5, kT);
  const clockTimeSec = 0.72 / Math.max(1e-5, kT); // exact thiosulfate depletion time for Iodine Clock

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev >= exp.totalWindowSec) {
          setIsRunning(false);
          return exp.totalWindowSec;
        }
        return Math.min(exp.totalWindowSec, prev + 0.25);
      });
    }, 60);
    return () => window.clearInterval(timer);
  }, [isRunning, exp.totalWindowSec]);

  const handleSelectExp = (nextId: KineticsExpId) => {
    setExpId(nextId);
    setElapsedSec(0);
    setIsRunning(false);
    setArrheniusPoints([]);
  };

  // Compute current 3D solution appearance & gas fraction
  let solutionHex = '#e0f2fe';
  let solutionOpacity = 0.36;
  let gasFraction = 0;

  if (exp.id === 'iodine-clock') {
    const snapped = elapsedSec >= clockTimeSec;
    if (snapped) {
      solutionHex = '#1e1b4b';
      solutionOpacity = 0.92;
    } else {
      solutionHex = '#e0f2fe';
      solutionOpacity = 0.38;
    }
  } else if (exp.id === 'crystal-violet') {
    const remaining = Math.exp(-kT * elapsedSec);
    solutionHex = '#7e22ce';
    solutionOpacity = 0.28 + remaining * 0.64;
  } else {
    gasFraction = 1 - Math.exp(-kT * elapsedSec);
    solutionHex = '#fef3c7';
    solutionOpacity = 0.44;
  }

  // Progress curve points
  const tracePts = useMemo(() => {
    const pts: Array<{ t: number; y: number }> = [];
    const nPts = 60;
    for (let i = 0; i <= nPts; i += 1) {
      const t = (i / nPts) * exp.totalWindowSec;
      let y = 0;
      if (exp.id === 'iodine-clock') {
        y = t >= clockTimeSec ? 1.0 : 0.02;
      } else if (exp.id === 'crystal-violet') {
        y = Math.exp(-kT * t);
      } else {
        y = 1 - Math.exp(-kT * t);
      }
      pts.push({ t, y });
    }
    return pts;
  }, [exp.id, exp.totalWindowSec, kT, clockTimeSec]);

  const curY =
    exp.id === 'iodine-clock'
      ? elapsedSec >= clockTimeSec
        ? 1.0
        : 0.02
      : exp.id === 'crystal-violet'
        ? Math.exp(-kT * elapsedSec)
        : 1 - Math.exp(-kT * elapsedSec);

  // Arrhenius OLS fit (ln k vs 1000/T)
  const arrheniusFit = useMemo(() => {
    if (arrheniusPoints.length < 2) return null;
    const n = arrheniusPoints.length;
    let sx = 0;
    let sy = 0;
    let sxx = 0;
    let sxy = 0;
    for (const pt of arrheniusPoints) {
      const x = 1000 / pt.tempK;
      const y = Math.log(pt.kVal);
      sx += x;
      sy += y;
      sxx += x * x;
      sxy += x * y;
    }
    const denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-12) return null;
    const slope = (n * sxy - sx * sy) / denom; // slope = -Ea / (R * 1000) -> Ea (kJ/mol) = -slope * R_KJ * 1000
    const intercept = (sy - slope * sx) / n;
    const eaExpKj = -slope * R_KJ * 1000;
    return { slope, intercept, eaExpKj };
  }, [arrheniusPoints]);

  // SVG dimensions
  const svgW = 460;
  const svgH = 195;
  const padL = 42;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const mapTimeX = (t: number) => padL + (t / exp.totalWindowSec) * plotW;
  const mapValY = (y: number) => padT + plotH - y * plotH;

  const activeTrace = tracePts.filter((p) => p.t <= elapsedSec + 0.05);
  const tracePath = activeTrace
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapTimeX(p.t).toFixed(1)} ${mapValY(p.y).toFixed(1)}`)
    .join(' ');
  const fullGuidePath = tracePts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapTimeX(p.t).toFixed(1)} ${mapValY(p.y).toFixed(1)}`)
    .join(' ');

  // Arrhenius plot mapping x = 1000/T in [2.90, 3.65], y = ln(k) in [-5.5, 0.5]
  const arrXMin = 2.9;
  const arrXMax = 3.65;
  const arrYMin = -5.5;
  const arrYMax = 0.5;
  const mapArrX = (invT: number) => padL + ((invT - arrXMin) / (arrXMax - arrXMin)) * plotW;
  const mapArrY = (lnk: number) =>
    padT + plotH - ((Math.max(arrYMin, Math.min(arrYMax, lnk)) - arrYMin) / (arrYMax - arrYMin)) * plotH;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="kinetics-lab" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Chemical Kinetics &amp; Iodine Clock Reactor
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Measure reaction rates inside a temperature-controlled 3D stirred reactor with a digital
          chronometer and volumetric gas syringe, and determine activation energy{' '}
          <KatexInline tex="E_a" /> from the Arrhenius relation{' '}
          <KatexInline tex="\ln k = \ln A - \dfrac{E_a}{RT}" />.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <label htmlFor="kin-exp-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              1. Kinetic Reaction System
            </label>
            <select
              id="kin-exp-select"
              value={expId}
              onChange={(e) => handleSelectExp(e.target.value as KineticsExpId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
            >
              {KINETICS_EXPERIMENTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.shortLabel}
                </option>
              ))}
            </select>
            <div className="mt-2.5 rounded-md border border-slate-100 bg-slate-50 px-3 py-2 text-xs text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
              <KatexInline tex={exp.equationTex} />
            </div>
            <div className="mt-2 flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300">
              <span className="font-medium text-slate-600 dark:text-slate-400">
                Reference Activation Energy (<KatexInline tex="E_a" />)
              </span>
              <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                {exp.eaKjPerMol.toFixed(1)} <KatexInline tex="\mathrm{kJ/mol}" />
              </span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={exp.note} />
            </p>
          </div>

          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span className="inline-flex items-center gap-1 font-semibold">
                <Clock className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                2. Chronometer Run
              </span>
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                {elapsedSec.toFixed(2)} s
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isRunning) {
                    setIsRunning(false);
                  } else {
                    if (elapsedSec >= exp.totalWindowSec) setElapsedSec(0);
                    setIsRunning(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isRunning ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {elapsedSec >= exp.totalWindowSec ? 'Replay Run' : 'Start Clock'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setElapsedSec(0);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Zero
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={exp.totalWindowSec}
              step={0.25}
              value={elapsedSec}
              onChange={(e) => {
                setIsRunning(false);
                setElapsedSec(Number(e.target.value));
              }}
              aria-label="Elapsed reaction time in seconds"
              className="mt-2.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
            />
          </div>

          <div className="border-t border-slate-100 pt-4 space-y-3 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Bath Temperature (<KatexInline tex="T" />)
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {temperatureK.toFixed(1)} K ({(temperatureK - 273.15).toFixed(1)} °C)
                </span>
              </div>
              <input
                type="range"
                min={278.15}
                max={338.15}
                step={2}
                value={temperatureK}
                onChange={(e) => setTemperatureK(Number(e.target.value))}
                aria-label="Thermostat bath temperature in Kelvin"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Reactant / Catalyst Loading</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {concMultiplier.toFixed(2)}×
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={2.0}
                step={0.1}
                value={concMultiplier}
                onChange={(e) => setConcMultiplier(Number(e.target.value))}
                aria-label="Reactant or catalyst concentration multiplier"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & Kinetic Plots */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Viewer3DErrorBoundary viewerName="3D kinetics benchtop viewer">
              <KineticsViewer3D
                elapsedSec={elapsedSec}
                temperatureK={temperatureK}
                solutionHex={solutionHex}
                solutionOpacity={solutionOpacity}
                gasFraction={gasFraction}
                hasGasSyringe={exp.hasGasSyringe}
                isRunning={isRunning}
                reactionTitle={exp.shortLabel}
                rateConstantLabel={`k = ${kT.toFixed(4)} s⁻¹`}
              />
            </Viewer3DErrorBoundary>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Plot 1: Kinetic Trace */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {exp.id === 'iodine-clock' ? (
                    'Starch-Iodine Signal vs. Time'
                  ) : exp.id === 'crystal-violet' ? (
                    <>
                      Normalized [<KatexInline tex="\mathrm{CV^+}" />] vs. Time
                    </>
                  ) : (
                    <>
                      Fractional <KatexInline tex="\mathrm{O_2}" /> Gas Evolution
                    </>
                  )}
                </span>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                  0-{exp.totalWindowSec} s
                </span>
              </div>
              <div className="relative mt-2 pl-7 pb-5">
                <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  <KatexInline
                    tex={
                      exp.id === 'crystal-violet'
                        ? '[\\mathrm{CV^+}]_t / [\\mathrm{CV^+}]_0'
                        : exp.id === 'h2o2-decomp'
                          ? 'V / V_\\infty'
                          : '\\text{Signal}'
                    }
                  />
                </div>
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full"
                  role="img"
                  aria-label="Reaction progress versus time plot"
                >
                {[0, 0.25, 0.5, 0.75, 1].map((v) => {
                  const y = mapValY(v);
                  return (
                    <g key={v}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 6}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="var(--diagram-muted)"
                      >
                        {v.toFixed(2)}
                      </text>
                    </g>
                  );
                })}
                {[0, 0.25, 0.5, 0.75, 1].map((f) => {
                  const tVal = Math.round(f * exp.totalWindowSec);
                  return (
                    <text
                      key={tVal}
                      x={mapTimeX(tVal)}
                      y={svgH - 8}
                      textAnchor="middle"
                      fontSize="10"
                      fill="var(--diagram-muted)"
                    >
                      {tVal}s
                    </text>
                  );
                })}

                <path
                  d={fullGuidePath}
                  fill="none"
                  stroke="var(--diagram-border)"
                  strokeWidth="1.5"
                  strokeDasharray="3 3"
                />
                {tracePath && (
                  <path
                    d={tracePath}
                    fill="none"
                    stroke={
                      exp.id === 'iodine-clock'
                        ? 'var(--diagram-blue)'
                        : exp.id === 'crystal-violet'
                          ? 'var(--diagram-violet)'
                          : '#0ea5e9'
                    }
                    strokeWidth="2.5"
                  />
                )}
                <circle
                  cx={mapTimeX(elapsedSec)}
                  cy={mapValY(curY)}
                  r="4.5"
                  fill="#0ea5e9"
                  stroke="var(--diagram-surface)"
                  strokeWidth="1.5"
                />
              </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  <KatexInline tex="t\;(\mathrm{s})" />
                </div>
              </div>
            </div>

            {/* Plot 2: Arrhenius Plot */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  Arrhenius Plot (<KatexInline tex="\ln k" /> vs <KatexInline tex="1000/T" />)
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setArrheniusPoints((prev) => [
                        ...prev,
                        { id: Date.now(), tempK: temperatureK, kVal: kT },
                      ])
                    }
                    className="inline-flex items-center gap-1 rounded border border-blue-200 bg-blue-50 px-2 py-0.5 text-[11px] font-semibold text-blue-800 hover:bg-blue-100 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-200 dark:hover:bg-blue-900/60 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="h-3 w-3" aria-hidden="true" />
                    Log Rate
                  </button>
                  {arrheniusPoints.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setArrheniusPoints([])}
                      title="Clear Arrhenius points"
                      className="inline-flex items-center rounded border border-slate-200 bg-slate-50 p-1 text-slate-500 hover:text-rose-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              <div className="relative mt-2 pl-6 pb-5">
                <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                  <KatexInline tex="\ln k" />
                </div>
                <svg
                  viewBox={`0 0 ${svgW} ${svgH}`}
                  className="w-full"
                  role="img"
                  aria-label="Arrhenius natural log rate constant versus inverse temperature plot"
                >
                {[-5, -4, -3, -2, -1, 0].map((v) => {
                  const y = mapArrY(v);
                  return (
                    <g key={v}>
                      <line
                        x1={padL}
                        x2={svgW - padR}
                        y1={y}
                        y2={y}
                        stroke="var(--diagram-grid)"
                        strokeWidth="1"
                      />
                      <text
                        x={padL - 6}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="var(--diagram-muted)"
                      >
                        {v}
                      </text>
                    </g>
                  );
                })}
                {[3.0, 3.2, 3.4, 3.6].map((xVal) => (
                  <text
                    key={xVal}
                    x={mapArrX(xVal)}
                    y={svgH - 8}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--diagram-muted)"
                  >
                    {xVal.toFixed(1)}
                  </text>
                ))}

                {arrheniusFit && (
                  <line
                    x1={mapArrX(arrXMin)}
                    y1={mapArrY(arrheniusFit.slope * arrXMin + arrheniusFit.intercept)}
                    x2={mapArrX(arrXMax)}
                    y2={mapArrY(arrheniusFit.slope * arrXMax + arrheniusFit.intercept)}
                    stroke="#0ea5e9"
                    strokeWidth="2"
                  />
                )}

                {arrheniusPoints.map((pt) => (
                  <circle
                    key={pt.id}
                    cx={mapArrX(1000 / pt.tempK)}
                    cy={mapArrY(Math.log(pt.kVal))}
                    r="4"
                    fill="#0ea5e9"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.5"
                  />
                ))}

                <circle
                  cx={mapArrX(1000 / temperatureK)}
                  cy={mapArrY(Math.log(kT))}
                  r="4.5"
                  fill="#10b981"
                  stroke="var(--diagram-surface)"
                  strokeWidth="1.5"
                />
              </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                  <KatexInline tex="1000/T\;(\mathrm{K^{-1}})" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Observed Rate Constant</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {kT.toFixed(4)} <KatexInline tex="\mathrm{s^{-1}}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              At <KatexInline tex={`T = ${temperatureK.toFixed(1)}\\;\\text{K}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {exp.id === 'iodine-clock' ? 'Iodine Clock Time' : 'Reaction Half-Life'}
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {(exp.id === 'iodine-clock' ? clockTimeSec : halfLifeSec).toFixed(2)} s
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {exp.id === 'iodine-clock' ? (
                'Exact starch-iodine snap time'
              ) : (
                <KatexInline tex="t_{1/2} = \ln 2 / k" />
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Activation Energy (<KatexInline tex="E_a" />)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {arrheniusFit ? arrheniusFit.eaExpKj.toFixed(1) : exp.eaKjPerMol.toFixed(1)}{' '}
              <KatexInline tex="\mathrm{kJ/mol}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {arrheniusFit ? 'Fitted from Arrhenius points' : (
                <>
                  Log points at <KatexInline tex="\ge 2" /> temps to fit
                </>
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Reaction Extent</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {(curY * 100).toFixed(0)}%
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Chronometer: {elapsedSec.toFixed(2)} s
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
