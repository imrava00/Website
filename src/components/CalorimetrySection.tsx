import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Flame, Pause, Play, RotateCcw, Snowflake } from 'lucide-react';
import { CalorimetryViewer3D } from './CalorimetryViewer3D';
import { KatexInline, KatexProse } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type ExperimentId = 'hcl-naoh' | 'nh4no3' | 'cacl2' | 'mg-hcl';

interface CalorimetryExperiment {
  id: ExperimentId;
  title: string;
  shortLabel: string;
  shortLabelTex: string;
  equationTex: string;
  deltaHStdKjPerMol: number; // negative = exothermic, positive = endothermic
  molarMassGPerMol: number;
  defaultMoles: number;
  minMoles: number;
  maxMoles: number;
  kineticsRatePerSec: number; // exponential mixing/reaction rate constant
  hasBubbles: boolean;
  note: string;
}

const EXPERIMENTS: CalorimetryExperiment[] = [
  {
    id: 'hcl-naoh',
    title: 'Strong Acid-Base Neutralization',
    shortLabel: 'HCl + NaOH',
    shortLabelTex: '\\mathrm{HCl} + \\mathrm{NaOH}',
    equationTex: '\\mathrm{HCl(aq)} + \\mathrm{NaOH(aq)} \\rightarrow \\mathrm{NaCl(aq)} + \\mathrm{H_2O(l)}',
    deltaHStdKjPerMol: -57.32,
    molarMassGPerMol: 40.0,
    defaultMoles: 0.1,
    minMoles: 0.02,
    maxMoles: 0.2,
    kineticsRatePerSec: 0.28,
    hasBubbles: false,
    note: 'Rapid proton transfer releases $57.32\\;\\mathrm{kJ}$ per mole of water formed.',
  },
  {
    id: 'nh4no3',
    title: 'Ammonium Nitrate Dissolution',
    shortLabel: 'NH₄NO₃(s) in H₂O',
    shortLabelTex: '\\mathrm{NH_4NO_3(s)}\\text{ in }\\mathrm{H_2O}',
    equationTex: '\\mathrm{NH_4NO_3(s)} \\xrightarrow{\\mathrm{H_2O}} \\mathrm{NH_4^+(aq)} + \\mathrm{NO_3^-(aq)}',
    deltaHStdKjPerMol: 25.69,
    molarMassGPerMol: 80.04,
    defaultMoles: 0.12,
    minMoles: 0.03,
    maxMoles: 0.25,
    kineticsRatePerSec: 0.16,
    hasBubbles: false,
    note: 'Lattice enthalpy exceeds hydration enthalpy, producing an endothermic cooling drop.',
  },
  {
    id: 'cacl2',
    title: 'Calcium Chloride Dissolution',
    shortLabel: 'CaCl₂(s) in H₂O',
    shortLabelTex: '\\mathrm{CaCl_2(s)}\\text{ in }\\mathrm{H_2O}',
    equationTex: '\\mathrm{CaCl_2(s)} \\xrightarrow{\\mathrm{H_2O}} \\mathrm{Ca^{2+}(aq)} + 2\\,\\mathrm{Cl^-(aq)}',
    deltaHStdKjPerMol: -81.3,
    molarMassGPerMol: 110.98,
    defaultMoles: 0.06,
    minMoles: 0.015,
    maxMoles: 0.14,
    kineticsRatePerSec: 0.18,
    hasBubbles: false,
    note: 'High charge density of $\\mathrm{Ca^{2+}}$ yields strongly exothermic hydration.',
  },
  {
    id: 'mg-hcl',
    title: 'Magnesium + Hydrochloric Acid',
    shortLabel: 'Mg(s) + 2 HCl',
    shortLabelTex: '\\mathrm{Mg(s)} + 2\\,\\mathrm{HCl}',
    equationTex: '\\mathrm{Mg(s)} + 2\\,\\mathrm{HCl(aq)} \\rightarrow \\mathrm{MgCl_2(aq)} + \\mathrm{H_2(g)}\\uparrow',
    deltaHStdKjPerMol: -466.85,
    molarMassGPerMol: 24.305,
    defaultMoles: 0.015,
    minMoles: 0.004,
    maxMoles: 0.03,
    kineticsRatePerSec: 0.12,
    hasBubbles: true,
    note: 'Vigorous metal-acid redox reaction releasing $\\mathrm{H_2}$ gas bubbles and large enthalpy.',
  },
];

const WATER_CP_J_PER_G_K = 4.184;
const MIX_TIME_S = 10;
const TOTAL_TIME_S = 80;
const NEWTON_COOL_GAMMA = 0.0032; // subtle non-adiabatic calorimeter drift

function computeTemperatureAt(
  tSec: number,
  t0: number,
  idealDeltaT: number,
  kRate: number
): number {
  if (tSec <= MIX_TIME_S) {
    return t0;
  }
  const dt = tSec - MIX_TIME_S;
  // Coupled 1st-order reaction heat release + Newtonian heat loss to ambient T0
  const reactionProgress = 1 - Math.exp(-kRate * dt);
  const ambientDrift = Math.exp(-NEWTON_COOL_GAMMA * dt);
  return t0 + idealDeltaT * reactionProgress * ambientDrift;
}

export function CalorimetrySection() {
  const [expId, setExpId] = useState<ExperimentId>('hcl-naoh');
  const experiment = EXPERIMENTS.find((e) => e.id === expId) ?? EXPERIMENTS[0];

  const [moles, setMoles] = useState<number>(experiment.defaultMoles);
  const [waterVolumeMl, setWaterVolumeMl] = useState<number>(100);
  const [calorimeterC, setCalorimeterC] = useState<number>(35); // J/K
  const [initialTempC, setInitialTempC] = useState<number>(22.0);
  const [currentTimeS, setCurrentTimeS] = useState<number>(0);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [triggerCount, setTriggerCount] = useState<number>(0);

  // Advance simulation clock while running
  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setCurrentTimeS((prev) => {
        if (prev >= TOTAL_TIME_S) {
          setIsRunning(false);
          return TOTAL_TIME_S;
        }
        const next = Math.min(TOTAL_TIME_S, prev + 0.5);
        return next;
      });
    }, 80);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  // Trigger 3D pellet/reagent drop as clock crosses MIX_TIME_S
  useEffect(() => {
    if (isRunning && Math.abs(currentTimeS - MIX_TIME_S) < 0.3) {
      setTriggerCount((c) => c + 1);
    }
  }, [isRunning, currentTimeS]);

  const handleSelectExperiment = (nextId: ExperimentId) => {
    const next = EXPERIMENTS.find((e) => e.id === nextId) ?? EXPERIMENTS[0];
    setExpId(nextId);
    setMoles(next.defaultMoles);
    setCurrentTimeS(0);
    setIsRunning(false);
  };

  const handleStartTrial = () => {
    if (currentTimeS >= TOTAL_TIME_S) {
      setCurrentTimeS(0);
    }
    if (currentTimeS < MIX_TIME_S) {
      setCurrentTimeS(MIX_TIME_S - 1.5);
    }
    setIsRunning(true);
  };

  // Total heat capacity C_total = m_water * c_water + C_cal
  const totalHeatCapJPerK = waterVolumeMl * WATER_CP_J_PER_G_K + calorimeterC;
  const qRxnJ = -moles * experiment.deltaHStdKjPerMol * 1000; // heat absorbed by solution/calorimeter
  const idealDeltaT = qRxnJ / totalHeatCapJPerK;
  const currentTempC = computeTemperatureAt(
    currentTimeS,
    initialTempC,
    idealDeltaT,
    experiment.kineticsRatePerSec
  );
  const currentDeltaT = currentTempC - initialTempC;

  // Full theoretical curve for SVG thermogram
  const thermogram = useMemo(() => {
    const pts: Array<{ t: number; temp: number }> = [];
    let minT = initialTempC - 1.5;
    let maxT = initialTempC + 1.5;
    for (let t = 0; t <= TOTAL_TIME_S; t += 1) {
      const temp = computeTemperatureAt(
        t,
        initialTempC,
        idealDeltaT,
        experiment.kineticsRatePerSec
      );
      if (temp < minT) minT = temp;
      if (temp > maxT) maxT = temp;
      pts.push({ t, temp });
    }
    const padRange = Math.max(2.0, (maxT - minT) * 0.22);
    return {
      pts,
      yMin: Math.floor((minT - padRange) * 2) / 2,
      yMax: Math.ceil((maxT + padRange) * 2) / 2,
    };
  }, [initialTempC, idealDeltaT, experiment.kineticsRatePerSec]);

  const peakOrMinTempC =
    idealDeltaT >= 0
      ? Math.max(...thermogram.pts.map((p) => p.temp))
      : Math.min(...thermogram.pts.map((p) => p.temp));
  const observedDeltaT = peakOrMinTempC - initialTempC;

  // SVG dimensions
  const svgW = 540;
  const svgH = 220;
  const padL = 48;
  const padR = 16;
  const padT = 18;
  const padB = 32;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;
  const mapX = (t: number) => padL + (t / TOTAL_TIME_S) * plotW;
  const mapY = (temp: number) =>
    padT +
    plotH -
    ((temp - thermogram.yMin) / Math.max(0.5, thermogram.yMax - thermogram.yMin)) * plotH;

  const activePts = thermogram.pts.filter((p) => p.t <= currentTimeS + 0.01);
  const activePath = activePts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapY(p.temp).toFixed(1)}`)
    .join(' ');
  const fullGuidePath = thermogram.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.t).toFixed(1)} ${mapY(p.temp).toFixed(1)}`)
    .join(' ');

  const isExothermic = experiment.deltaHStdKjPerMol < 0;
  const massG = moles * experiment.molarMassGPerMol;

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="calorimetry" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Calorimetry &amp; Enthalpy of Reaction
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Initiate exothermic and endothermic reactions inside an insulated 3D calorimeter, record
          the live thermistor thermogram <KatexInline tex="T(t)" />, and determine{' '}
          <KatexInline tex="q_{\text{rxn}} = -(m_{\text{soln}} c_p + C_{\text{cal}})\,\Delta T" />{' '}
          and molar enthalpy <KatexInline tex="\Delta H^\circ_{\text{rxn}}" />.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          {/* Experiment Selection */}
          <div>
            <label htmlFor="cal-exp-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              1. Reaction System
            </label>
            <select
              id="cal-exp-select"
              value={expId}
              onChange={(e) => handleSelectExperiment(e.target.value as ExperimentId)}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 cursor-pointer"
            >
              {EXPERIMENTS.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.shortLabel} ({item.deltaHStdKjPerMol < 0 ? 'Exothermic' : 'Endothermic'})
                </option>
              ))}
            </select>
            <div className="mt-2.5 flex items-center gap-2 rounded-md border border-slate-100 bg-slate-50 px-2.5 py-2 text-[11px] leading-snug text-slate-800 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
              {experiment.deltaHStdKjPerMol < 0 ? (
                <Flame className="h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" aria-hidden="true" />
              ) : (
                <Snowflake className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" aria-hidden="true" />
              )}
              <div className="min-w-0 flex-1 [&_.katex]:whitespace-normal">
                <KatexInline tex={experiment.equationTex} />
              </div>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={experiment.note} />
            </p>
          </div>

          {/* Trial Controls */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold">2. Run Trial</span>
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                <KatexInline tex={`t = ${currentTimeS.toFixed(1)}\\;\\mathrm{s}`} />
              </span>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isRunning) {
                    setIsRunning(false);
                  } else {
                    handleStartTrial();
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
                    {currentTimeS < MIX_TIME_S
                      ? 'Mix & Record'
                      : currentTimeS >= TOTAL_TIME_S
                        ? 'Replay Trial'
                        : 'Resume'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsRunning(false);
                  setCurrentTimeS(0);
                }}
                className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>
            <input
              type="range"
              min={0}
              max={TOTAL_TIME_S}
              step={0.5}
              value={currentTimeS}
              onChange={(e) => {
                setIsRunning(false);
                setCurrentTimeS(Number(e.target.value));
              }}
              aria-label="Calorimetry elapsed time in seconds"
              className="mt-2.5 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
            />
          </div>

          {/* Reactant & Calorimeter Parameters */}
          <div className="border-t border-slate-100 pt-4 space-y-3 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Limiting Reagent Moles</span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {moles.toFixed(3)} mol ({massG.toFixed(2)} g)
                </span>
              </div>
              <input
                type="range"
                min={experiment.minMoles}
                max={experiment.maxMoles}
                step={(experiment.maxMoles - experiment.minMoles) / 30}
                value={moles}
                onChange={(e) => setMoles(Number(e.target.value))}
                aria-label="Limiting reagent moles"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Aqueous Volume</span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {waterVolumeMl} mL
                </span>
              </div>
              <input
                type="range"
                min={50}
                max={200}
                step={10}
                value={waterVolumeMl}
                onChange={(e) => setWaterVolumeMl(Number(e.target.value))}
                aria-label="Aqueous solution volume in milliliters"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Calorimeter Constant (<KatexInline tex="C_{\text{cal}}" />)
                </span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {calorimeterC} J/K
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={120}
                step={5}
                value={calorimeterC}
                onChange={(e) => setCalorimeterC(Number(e.target.value))}
                aria-label="Calorimeter heat capacity in Joules per Kelvin"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Initial Temp (<KatexInline tex="T_0" />)
                </span>
                <span className="font-mono font-semibold text-slate-800 dark:text-slate-200 tabular-nums">
                  {initialTempC.toFixed(1)} °C
                </span>
              </div>
              <input
                type="range"
                min={18}
                max={28}
                step={0.5}
                value={initialTempC}
                onChange={(e) => setInitialTempC(Number(e.target.value))}
                aria-label="Initial baseline temperature in Celsius"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & Live Thermogram */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Viewer3DErrorBoundary viewerName="3D calorimetry bench viewer">
              <CalorimetryViewer3D
                currentTempC={currentTempC}
                deltaTC={currentDeltaT}
                solutionVolumeMl={waterVolumeMl}
                reactionType={isExothermic ? 'exothermic' : 'endothermic'}
                hasBubbles={experiment.hasBubbles}
                isMixing={isRunning}
                triggerCount={triggerCount}
                experimentLabel={experiment.shortLabel}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Live Thermogram Plot */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Calorimeter Thermogram (<KatexInline tex="T" /> vs. Time <KatexInline tex="t" />)
              </span>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 tabular-nums">
                Mixing initiated at <KatexInline tex={`t = ${MIX_TIME_S}\\;\\mathrm{s}`} /> ·{' '}
                <KatexInline tex={`C_{\\text{total}} = ${totalHeatCapJPerK.toFixed(1)}\\;\\mathrm{J/K}`} />
              </span>
            </div>

            <div className="relative mt-2 pl-7 pb-6">
              <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                <KatexInline tex="T\;(^\circ\mathrm{C})" />
              </div>
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full"
                role="img"
                aria-label="Calorimetry temperature versus time plot"
              >
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const tempVal =
                  thermogram.yMin + frac * (thermogram.yMax - thermogram.yMin);
                const y = mapY(tempVal);
                return (
                  <g key={frac}>
                    <line
                      x1={padL}
                      x2={svgW - padR}
                      y1={y}
                      y2={y}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={padL - 7}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="10"
                      fill="var(--diagram-muted)"
                    >
                      {tempVal.toFixed(1)}°
                    </text>
                  </g>
                );
              })}
              {[0, 10, 20, 40, 60, 80].map((tVal) => (
                <text
                  key={tVal}
                  x={mapX(tVal)}
                  y={svgH - 8}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--diagram-muted)"
                >
                  {tVal}s
                </text>
              ))}

              {/* Mixing vertical line */}
              <line
                x1={mapX(MIX_TIME_S)}
                x2={mapX(MIX_TIME_S)}
                y1={padT}
                y2={svgH - padB}
                stroke="var(--diagram-faint)"
                strokeWidth="1.25"
                strokeDasharray="4 3"
              />

              {/* Faint theoretical preview guide */}
              <path
                d={fullGuidePath}
                fill="none"
                stroke="var(--diagram-border)"
                strokeWidth="1.5"
                strokeDasharray="3 3"
              />

              {/* Ideal adiabatic plateau line */}
              <line
                x1={mapX(MIX_TIME_S)}
                x2={svgW - padR}
                y1={mapY(initialTempC + idealDeltaT)}
                y2={mapY(initialTempC + idealDeltaT)}
                stroke={isExothermic ? '#fb923c' : '#38bdf8'}
                strokeOpacity="0.6"
                strokeWidth="1.25"
                strokeDasharray="5 4"
              />

              {/* Active recorded trace */}
              {activePath && (
                <path
                  d={activePath}
                  fill="none"
                  stroke={isExothermic ? '#ea580c' : '#0284c7'}
                  strokeWidth="2.5"
                />
              )}

              {/* Current thermistor readout marker */}
              <circle
                cx={mapX(currentTimeS)}
                cy={mapY(currentTempC)}
                r="4.5"
                fill={isExothermic ? '#ea580c' : '#0284c7'}
                stroke="var(--diagram-surface)"
                strokeWidth="1.5"
              />
            </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\text{Time } t\;(\mathrm{s})" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Current Solution Temp</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {currentTempC.toFixed(2)} °C
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Baseline <KatexInline tex={`T_0 = ${initialTempC.toFixed(1)}^\\circ\\text{C}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Observed / Ideal <KatexInline tex="\Delta T" />
            </p>
            <p
              className={`mt-1 font-mono text-xl font-semibold tabular-nums ${
                isExothermic ? 'text-orange-600 dark:text-orange-400' : 'text-sky-700 dark:text-sky-400'
              }`}
            >
              {observedDeltaT >= 0 ? '+' : ''}
              {observedDeltaT.toFixed(2)} °C
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Adiabatic{' '}
              <KatexInline
                tex={`\\Delta T_{\\text{corr}} = ${idealDeltaT >= 0 ? '+' : ''}${idealDeltaT.toFixed(2)}^\\circ\\text{C}`}
              />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Heat Exchange</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {(-qRxnJ / 1000).toFixed(2)} <KatexInline tex="\mathrm{kJ}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="q_{\text{rxn}} = -C_{\text{total}}\,\Delta T_{\text{corr}}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Molar Enthalpy</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {experiment.deltaHStdKjPerMol.toFixed(2)} <KatexInline tex="\mathrm{kJ/mol}" />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\Delta H^\circ_{\text{rxn}} = q_{\text{rxn}} / n" />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
