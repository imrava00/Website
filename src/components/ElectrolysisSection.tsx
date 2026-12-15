import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Pause, Play, RotateCcw, Zap } from 'lucide-react';
import { ElectrolysisViewer3D } from './ElectrolysisViewer3D';
import { KatexInline, KatexProse } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type ElectrolyteId = 'cuso4' | 'h2so4' | 'agno3' | 'nacl';
type AnodeMode = 'active' | 'inert';

interface ElectrolyteSpec {
  id: ElectrolyteId;
  shortLabelTex: string;
  formulaLabel: string;
  solutionHex: string;
  supportsActiveAnode: boolean;
  platedMetal: 'none' | 'cu' | 'ag';
  molarMassGPerMol: number;
  zMetal: number;
  cathodeGasType: 'none' | 'h2';
  zCathodeGas: number;
  anodeGasInert: 'o2' | 'cl2';
  zAnodeGas: number;
  decompVoltageActive: number;
  decompVoltageInert: number;
  cellResistanceOhm: number;
  cathodeHalfTex: string;
  anodeActiveTex: string;
  anodeInertTex: string;
  note: string;
}

const FARADAY_C_PER_MOL = 96485;
const STP_MOLAR_VOL_ML = 22414;
const MAX_TIME_S = 1800;

const ELECTROLYTES: ElectrolyteSpec[] = [
  {
    id: 'cuso4',
    shortLabelTex: '\\mathrm{CuSO_4(aq)}',
    formulaLabel: 'Copper(II) Sulfate (1.0 M)',
    solutionHex: '#0284c7',
    supportsActiveAnode: true,
    platedMetal: 'cu',
    molarMassGPerMol: 63.546,
    zMetal: 2,
    cathodeGasType: 'none',
    zCathodeGas: 0,
    anodeGasInert: 'o2',
    zAnodeGas: 4,
    decompVoltageActive: 0.05,
    decompVoltageInert: 0.89,
    cellResistanceOhm: 1.05,
    cathodeHalfTex: '\\mathrm{Cu^{2+}(aq)} + 2\\,e^- \\rightarrow \\mathrm{Cu(s)}',
    anodeActiveTex: '\\mathrm{Cu(s)} \\rightarrow \\mathrm{Cu^{2+}(aq)} + 2\\,e^-',
    anodeInertTex: '2\\,\\mathrm{H_2O(l)} \\rightarrow \\mathrm{O_2(g)}\\uparrow + 4\\,\\mathrm{H^+(aq)} + 4\\,e^-',
    note: 'With a copper anode, $\\mathrm{Cu}$ dissolves at the same rate it plates (electrorefining); an inert $\\mathrm{Pt}$ anode evolves $\\mathrm{O_2}$ gas instead.',
  },
  {
    id: 'h2so4',
    shortLabelTex: '\\mathrm{H_2SO_4(aq)}',
    formulaLabel: 'Dilute Sulfuric Acid (0.5 M)',
    solutionHex: '#bae6fd',
    supportsActiveAnode: false,
    platedMetal: 'none',
    molarMassGPerMol: 0,
    zMetal: 0,
    cathodeGasType: 'h2',
    zCathodeGas: 2,
    anodeGasInert: 'o2',
    zAnodeGas: 4,
    decompVoltageActive: 1.72,
    decompVoltageInert: 1.72,
    cellResistanceOhm: 0.92,
    cathodeHalfTex: '4\\,\\mathrm{H^+(aq)} + 4\\,e^- \\rightarrow 2\\,\\mathrm{H_2(g)}\\uparrow',
    anodeActiveTex: '2\\,\\mathrm{H_2O(l)} \\rightarrow \\mathrm{O_2(g)}\\uparrow + 4\\,\\mathrm{H^+(aq)} + 4\\,e^-',
    anodeInertTex: '2\\,\\mathrm{H_2O(l)} \\rightarrow \\mathrm{O_2(g)}\\uparrow + 4\\,\\mathrm{H^+(aq)} + 4\\,e^-',
    note: 'Hofmann water splitting generates $\\mathrm{H_2}$ at the cathode and $\\mathrm{O_2}$ at the anode in an exact $2:1$ molar and volumetric ratio.',
  },
  {
    id: 'agno3',
    shortLabelTex: '\\mathrm{AgNO_3(aq)}',
    formulaLabel: 'Silver Nitrate (0.8 M)',
    solutionHex: '#e0f2fe',
    supportsActiveAnode: true,
    platedMetal: 'ag',
    molarMassGPerMol: 107.868,
    zMetal: 1,
    cathodeGasType: 'none',
    zCathodeGas: 0,
    anodeGasInert: 'o2',
    zAnodeGas: 4,
    decompVoltageActive: 0.04,
    decompVoltageInert: 0.43,
    cellResistanceOhm: 1.12,
    cathodeHalfTex: '\\mathrm{Ag^+(aq)} + e^- \\rightarrow \\mathrm{Ag(s)}',
    anodeActiveTex: '\\mathrm{Ag(s)} \\rightarrow \\mathrm{Ag^+(aq)} + e^-',
    anodeInertTex: '2\\,\\mathrm{H_2O(l)} \\rightarrow \\mathrm{O_2(g)}\\uparrow + 4\\,\\mathrm{H^+(aq)} + 4\\,e^-',
    note: 'Monovalent $\\mathrm{Ag^+}$ ($z = 1$) deposits $107.87\\;\\mathrm{g}$ per mole of electrons, yielding more than triple the mass of $\\mathrm{Cu^{2+}}$ per coulomb.',
  },
  {
    id: 'nacl',
    shortLabelTex: '\\mathrm{NaCl(aq)}',
    formulaLabel: 'Concentrated Brine (4.0 M)',
    solutionHex: '#cffafe',
    supportsActiveAnode: false,
    platedMetal: 'none',
    molarMassGPerMol: 0,
    zMetal: 0,
    cathodeGasType: 'h2',
    zCathodeGas: 2,
    anodeGasInert: 'cl2',
    zAnodeGas: 2,
    decompVoltageActive: 2.19,
    decompVoltageInert: 2.19,
    cellResistanceOhm: 0.85,
    cathodeHalfTex: '2\\,\\mathrm{H_2O(l)} + 2\\,e^- \\rightarrow \\mathrm{H_2(g)}\\uparrow + 2\\,\\mathrm{OH^-(aq)}',
    anodeActiveTex: '2\\,\\mathrm{Cl^-(aq)} \\rightarrow \\mathrm{Cl_2(g)}\\uparrow + 2\\,e^-',
    anodeInertTex: '2\\,\\mathrm{Cl^-(aq)} \\rightarrow \\mathrm{Cl_2(g)}\\uparrow + 2\\,e^-',
    note: 'Chlor-alkali brine electrolysis evolves $\\mathrm{H_2}$ at the cathode and pale yellow-green $\\mathrm{Cl_2}$ at the anode in a $1:1$ volume ratio.',
  },
];

function computeFaradayOutputs(
  spec: ElectrolyteSpec,
  anodeMode: AnodeMode,
  currentA: number,
  timeS: number
) {
  const effectiveAnode: AnodeMode = spec.supportsActiveAnode ? anodeMode : 'inert';
  const chargeC = currentA * timeS;
  const molesE = chargeC / FARADAY_C_PER_MOL;

  const cathodeMassG =
    spec.zMetal > 0 ? (molesE / spec.zMetal) * spec.molarMassGPerMol : 0;

  const cathodeGasMl =
    spec.zCathodeGas > 0 ? (molesE / spec.zCathodeGas) * STP_MOLAR_VOL_ML : 0;

  const anodeGasType: 'none' | 'o2' | 'cl2' =
    effectiveAnode === 'active' ? 'none' : spec.anodeGasInert;

  const anodeGasMl =
    anodeGasType !== 'none' && spec.zAnodeGas > 0
      ? (molesE / spec.zAnodeGas) * STP_MOLAR_VOL_ML
      : 0;

  const eDecomp =
    effectiveAnode === 'active' ? spec.decompVoltageActive : spec.decompVoltageInert;
  const voltageV = eDecomp + currentA * spec.cellResistanceOhm;

  return {
    effectiveAnode,
    chargeC,
    molesE,
    cathodeMassG,
    cathodeGasMl,
    anodeGasType,
    anodeGasMl,
    voltageV,
  };
}

export function ElectrolysisSection() {
  const [electrolyteId, setElectrolyteId] = useState<ElectrolyteId>('cuso4');
  const [anodeMode, setAnodeMode] = useState<AnodeMode>('inert');
  const [currentA, setCurrentA] = useState<number>(2.5);
  const [elapsedTimeS, setElapsedTimeS] = useState<number>(600);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  const spec = ELECTROLYTES.find((e) => e.id === electrolyteId) ?? ELECTROLYTES[0];

  useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setElapsedTimeS((prev) => {
        if (prev >= MAX_TIME_S) {
          setIsRunning(false);
          return MAX_TIME_S;
        }
        return Math.min(MAX_TIME_S, prev + 10);
      });
    }, 90);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const handleSelectElectrolyte = (id: ElectrolyteId) => {
    const next = ELECTROLYTES.find((e) => e.id === id) ?? ELECTROLYTES[0];
    setElectrolyteId(id);
    if (!next.supportsActiveAnode) {
      setAnodeMode('inert');
    }
    setIsRunning(false);
  };

  const outputs = computeFaradayOutputs(spec, anodeMode, currentA, elapsedTimeS);

  // Build linear Faraday curves across [0 .. MAX_TIME_S]
  const chartData = useMemo(() => {
    const maxOutputs = computeFaradayOutputs(spec, anodeMode, currentA, MAX_TIME_S);
    const maxGasMl = Math.max(100, maxOutputs.cathodeGasMl, maxOutputs.anodeGasMl);
    const maxMassG = Math.max(0.5, maxOutputs.cathodeMassG);
    return {
      maxMassG,
      maxGasMl,
      maxOutputs,
    };
  }, [spec, anodeMode, currentA]);

  const svgW = 540;
  const svgH = 220;
  const padL = 52;
  const padR = 54;
  const padT = 20;
  const padB = 34;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const mapX = (t: number) => padL + (t / MAX_TIME_S) * plotW;
  const mapYMass = (m: number) =>
    padT + plotH - (m / Math.max(0.1, chartData.maxMassG)) * plotH;
  const mapYGas = (v: number) =>
    padT + plotH - (v / Math.max(10, chartData.maxGasMl)) * plotH;

  const hasMetal = spec.platedMetal !== 'none';
  const hasCatGas = spec.cathodeGasType !== 'none';
  const hasAnoGas = outputs.anodeGasType !== 'none';

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-6">
        <ToolChapterKicker toolId="electrolysis-lab" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Electrolysis &amp; Faraday&apos;s Law Apparatus
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Drive non-spontaneous redox electrolysis with a constant-current DC supply, observe real-time
          electroplating and stoichiometric gas evolution in inverted Hofmann tubes, and quantify yield
          using <KatexInline tex="Q = I t" /> and{' '}
          <KatexInline tex="m = \dfrac{M I t}{z F}" />.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 lg:col-span-4">
          {/* Electrolyte Selection */}
          <div>
            <label htmlFor="elec-electrolyte-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              1. Aqueous Electrolyte
            </label>
            <select
              id="elec-electrolyte-select"
              value={electrolyteId}
              onChange={(e) => handleSelectElectrolyte(e.target.value as ElectrolyteId)}
              className="mt-2 w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 dark:text-slate-100 shadow-xs focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
            >
              {ELECTROLYTES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.formulaLabel}
                </option>
              ))}
            </select>
            <div className="mt-2 flex items-center gap-2 rounded-md border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-200">
              <Zap className="h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" aria-hidden="true" />
              <KatexInline tex={spec.shortLabelTex} />
            </div>

            {/* Anode Material Selector */}
            <div className="mt-3 flex items-center justify-between gap-2">
              <label htmlFor="elec-anode-select" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Anode Electrode
              </label>
              <select
                id="elec-anode-select"
                value={outputs.effectiveAnode}
                disabled={!spec.supportsActiveAnode}
                onChange={(e) => setAnodeMode(e.target.value as AnodeMode)}
                className="rounded-md border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100 focus:border-blue-600 dark:focus:border-blue-400 focus:outline-none disabled:cursor-not-allowed disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-500 dark:disabled:text-slate-500 cursor-pointer"
              >
                <option value="active">Active Metal</option>
                <option value="inert">Inert Pt</option>
              </select>
            </div>

            {/* Electrode Half-Reactions */}
            <div className="mt-3 space-y-1.5 rounded-md border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 px-3 py-2.5 text-xs text-slate-800 dark:text-slate-200">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400 shrink-0">
                  Cathode (-)
                </span>
                <span className="text-right">
                  <KatexInline tex={spec.cathodeHalfTex} />
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2 border-t border-slate-200/70 dark:border-slate-800 pt-1.5">
                <span className="font-mono text-[11px] font-semibold text-red-600 dark:text-rose-400 shrink-0">
                  Anode (+)
                </span>
                <span className="text-right">
                  <KatexInline
                    tex={
                      outputs.effectiveAnode === 'active'
                        ? spec.anodeActiveTex
                        : spec.anodeInertTex
                    }
                  />
                </span>
              </div>
            </div>

            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <KatexProse text={spec.note} />
            </p>
          </div>

          {/* DC Current & Timer Controls */}
          <div className="border-t border-slate-100 dark:border-slate-800 pt-4 space-y-3.5">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  2. Applied Current (<KatexInline tex="I" />)
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {currentA.toFixed(2)} A
                </span>
              </div>
              <input
                type="range"
                min={0.2}
                max={5.0}
                step={0.05}
                value={currentA}
                onChange={(e) => setCurrentA(Number(e.target.value))}
                aria-label="Applied DC electrolysis current in amperes"
                className="mt-1.5 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  3. Electrolysis Time (<KatexInline tex="t" />)
                </span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {elapsedTimeS} s ({(elapsedTimeS / 60).toFixed(1)} min)
                </span>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (isRunning) {
                      setIsRunning(false);
                    } else {
                      if (elapsedTimeS >= MAX_TIME_S) setElapsedTimeS(0);
                      setIsRunning(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 dark:border-slate-100 bg-slate-900 dark:bg-slate-100 px-3 py-1.5 text-xs font-medium text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  {isRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      {elapsedTimeS >= MAX_TIME_S ? 'Replay Run' : 'Run Cell'}
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setElapsedTimeS(0);
                  }}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3 w-3" aria-hidden="true" />
                  Reset
                </button>
              </div>

              <input
                type="range"
                min={0}
                max={MAX_TIME_S}
                step={10}
                value={elapsedTimeS}
                onChange={(e) => {
                  setIsRunning(false);
                  setElapsedTimeS(Number(e.target.value));
                }}
                aria-label="Elapsed electrolysis time in seconds"
                className="mt-2.5 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Right 3D Viewer & Live Faraday Plot */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <Viewer3DErrorBoundary viewerName="3D electrolytic cell viewer">
              <ElectrolysisViewer3D
                electrolyteId={spec.id}
                electrolyteLabel={spec.formulaLabel}
                anodeType={outputs.effectiveAnode}
                currentA={currentA}
                voltageV={outputs.voltageV}
                elapsedTimeS={elapsedTimeS}
                chargeC={outputs.chargeC}
                cathodeMassG={outputs.cathodeMassG}
                cathodeGasMl={outputs.cathodeGasMl}
                anodeGasMl={outputs.anodeGasMl}
                anodeGasType={outputs.anodeGasType}
                cathodeGasType={spec.cathodeGasType}
                platedMetal={spec.platedMetal}
                solutionHex={spec.solutionHex}
                isRunning={isRunning}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Faraday Stoichiometry vs Time Chart */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-2.5">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Faraday Yield vs. Time (<KatexInline tex="Q = I t" />)
              </span>
              <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 dark:text-slate-400">
                {hasMetal && (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="h-2 w-2 rounded-sm bg-amber-600" />
                    Plated <KatexInline tex={`\\mathrm{${spec.platedMetal === 'cu' ? 'Cu' : 'Ag'}}`} /> (g)
                  </span>
                )}
                {hasCatGas && (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="h-2 w-2 rounded-sm bg-blue-600" />
                    Cathode <KatexInline tex="\mathrm{H_2}" /> (mL)
                  </span>
                )}
                {hasAnoGas && (
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <span className="h-2 w-2 rounded-sm bg-emerald-600" />
                    Anode{' '}
                    <KatexInline
                      tex={outputs.anodeGasType === 'cl2' ? '\\mathrm{Cl_2}' : '\\mathrm{O_2}'}
                    />{' '}
                    (mL)
                  </span>
                )}
              </div>
            </div>

            <div className={`relative mt-2 pb-6 ${hasMetal ? 'pl-7 pr-7' : 'pl-7'}`}>
              <div className="pointer-events-none absolute left-0.5 top-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-medium text-slate-600 dark:text-slate-400 whitespace-nowrap">
                <KatexInline tex={hasMetal ? 'm_{\\mathrm{metal}}\\;(\\mathrm{g})' : 'V_{\\mathrm{gas}}\\;(\\mathrm{mL})'} />
              </div>
              {hasMetal && (hasCatGas || hasAnoGas) && (
                <div className="pointer-events-none absolute right-0.5 top-1/2 -translate-y-1/2 rotate-90 text-[10px] font-medium text-sky-700 dark:text-sky-400 whitespace-nowrap">
                  <KatexInline tex="V_{\mathrm{gas}}\;(\mathrm{mL})" />
                </div>
              )}
              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="w-full"
                role="img"
                aria-label="Faraday electrolysis mass plated and gas evolved versus time"
              >
              {/* Horizontal gridlines */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = padT + plotH - frac * plotH;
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
                    {hasMetal && (
                      <text
                        x={padL - 7}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="var(--diagram-amber)"
                      >
                        {(frac * chartData.maxMassG).toFixed(2)}g
                      </text>
                    )}
                    {(hasCatGas || hasAnoGas) && (
                      <text
                        x={hasMetal ? svgW - padR + 7 : padL - 7}
                        y={y + 3}
                        textAnchor={hasMetal ? 'start' : 'end'}
                        fontSize="10"
                        fill="var(--diagram-blue)"
                      >
                        {Math.round(frac * chartData.maxGasMl)} mL
                      </text>
                    )}
                  </g>
                );
              })}

              {/* Time ticks */}
              {[0, 300, 600, 900, 1200, 1500, 1800].map((tVal) => (
                <text
                  key={tVal}
                  x={mapX(tVal)}
                  y={svgH - 10}
                  textAnchor="middle"
                  fontSize="10"
                  fill="var(--diagram-muted)"
                >
                  {tVal}s
                </text>
              ))}

              {/* Plated metal curve */}
              {hasMetal && (
                <>
                  <line
                    x1={mapX(0)}
                    y1={mapYMass(0)}
                    x2={mapX(MAX_TIME_S)}
                    y2={mapYMass(chartData.maxOutputs.cathodeMassG)}
                    stroke="var(--diagram-amber)"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={mapX(0)}
                    y1={mapYMass(0)}
                    x2={mapX(elapsedTimeS)}
                    y2={mapYMass(outputs.cathodeMassG)}
                    stroke="var(--diagram-amber)"
                    strokeWidth="2.6"
                  />
                  <circle
                    cx={mapX(elapsedTimeS)}
                    cy={mapYMass(outputs.cathodeMassG)}
                    r="4.5"
                    fill="var(--diagram-amber)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.4"
                  />
                </>
              )}

              {/* Cathode gas curve */}
              {hasCatGas && (
                <>
                  <line
                    x1={mapX(0)}
                    y1={mapYGas(0)}
                    x2={mapX(MAX_TIME_S)}
                    y2={mapYGas(chartData.maxOutputs.cathodeGasMl)}
                    stroke="var(--diagram-blue)"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={mapX(0)}
                    y1={mapYGas(0)}
                    x2={mapX(elapsedTimeS)}
                    y2={mapYGas(outputs.cathodeGasMl)}
                    stroke="var(--diagram-blue)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={mapX(elapsedTimeS)}
                    cy={mapYGas(outputs.cathodeGasMl)}
                    r="4.5"
                    fill="var(--diagram-blue)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.4"
                  />
                </>
              )}

              {/* Anode gas curve */}
              {hasAnoGas && (
                <>
                  <line
                    x1={mapX(0)}
                    y1={mapYGas(0)}
                    x2={mapX(MAX_TIME_S)}
                    y2={mapYGas(chartData.maxOutputs.anodeGasMl)}
                    stroke="var(--diagram-emerald)"
                    strokeOpacity="0.35"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <line
                    x1={mapX(0)}
                    y1={mapYGas(0)}
                    x2={mapX(elapsedTimeS)}
                    y2={mapYGas(outputs.anodeGasMl)}
                    stroke="var(--diagram-emerald)"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx={mapX(elapsedTimeS)}
                    cy={mapYGas(outputs.anodeGasMl)}
                    r="4.5"
                    fill="var(--diagram-emerald)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.4"
                  />
                </>
              )}

              {/* Active time vertical cursor */}
              <line
                x1={mapX(elapsedTimeS)}
                x2={mapX(elapsedTimeS)}
                y1={padT}
                y2={svgH - padB}
                stroke="var(--diagram-muted)"
                strokeWidth="1"
                strokeDasharray="3 3"
              />
            </svg>
              <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-7 text-center text-[10px] font-medium text-slate-600 dark:text-slate-400">
                <KatexInline tex="\text{Time } t\;(\mathrm{s})" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quantitative Readout */}
      <div className="mt-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Charge &amp; Electrons</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {outputs.chargeC.toFixed(0)} C
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex={`n_{e^-} = ${outputs.molesE.toFixed(4)}\\text{ mol } e^-`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cathode Mass Plated</p>
            <p className="mt-1 font-mono text-xl font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
              {hasMetal ? `${outputs.cathodeMassG.toFixed(3)} g` : '0.000 g'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {hasMetal ? (
                <KatexInline
                  tex={`\\text{Eq. mass } M/z = ${(spec.molarMassGPerMol / spec.zMetal).toFixed(2)}\\text{ g/mol } e^-`}
                />
              ) : (
                <>
                  <KatexInline tex="\mathrm{H_2}" /> gas evolved at cathode
                </>
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Cathode Gas (STP)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {outputs.cathodeGasMl.toFixed(1)} mL
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {hasCatGas ? (
                <KatexInline tex="V_{\mathrm{H_2}} = \dfrac{n_{e^-}}{2} V_m" />
              ) : (
                <>
                  Metal reduction preferred over <KatexInline tex="\mathrm{H_2O}" />
                </>
              )}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Anode Gas &amp; Cell Voltage</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {outputs.anodeGasMl.toFixed(1)} mL · {outputs.voltageV.toFixed(2)} V
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {outputs.anodeGasType === 'none' ? (
                'Active anode dissolves cleanly'
              ) : outputs.anodeGasType === 'cl2' ? (
                <>
                  <KatexInline tex="\mathrm{Cl_2(g)}" /> evolved (<KatexInline tex="z = 2" />)
                </>
              ) : (
                <>
                  <KatexInline tex="\mathrm{O_2(g)}" /> evolved (<KatexInline tex="z = 4" />)
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
