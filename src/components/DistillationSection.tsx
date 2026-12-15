import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Flame, Pause, Play, RotateCcw } from 'lucide-react';
import { DistillationViewer3D } from './DistillationViewer3D';
import { KatexInline } from './KatexInline';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

type MixtureId = 'hexane-toluene' | 'ethanol-water' | 'acetone-water';
type PlotMode = 'txy' | 'xy';

interface AntoineParams {
  name: string;
  A: number;
  B: number;
  C: number;
}

interface BinaryMixture {
  id: MixtureId;
  shortLabel: string;
  title: string;
  compA: AntoineParams;
  compB: AntoineParams;
  margulesA12: number;
  margulesA21: number;
  liquidHex: string;
  distillateHex: string;
  azeotropeNote: string;
}

const MIXTURES: BinaryMixture[] = [
  {
    id: 'hexane-toluene',
    shortLabel: 'Hexane / Toluene',
    title: 'n-Hexane + Toluene (Ideal)',
    compA: { name: 'n-Hexane', A: 6.87776, B: 1171.53, C: 224.366 },
    compB: { name: 'Toluene', A: 6.95464, B: 1344.8, C: 219.482 },
    margulesA12: 0,
    margulesA21: 0,
    liquidHex: '#fef08a',
    distillateHex: '#e0f2fe',
    azeotropeNote:
      'Near-ideal Raoult mixture (41.9 °C boiling gap at 760 mmHg); Vigreux plates yield over 99% n-hexane overhead.',
  },
  {
    id: 'ethanol-water',
    shortLabel: 'Ethanol / Water',
    title: 'Ethanol + Water (Azeotrope)',
    compA: { name: 'Ethanol', A: 8.20417, B: 1642.89, C: 230.3 },
    compB: { name: 'Water', A: 8.07131, B: 1730.63, C: 233.426 },
    margulesA12: 1.602,
    margulesA21: 0.795,
    liquidHex: '#7dd3fc',
    distillateHex: '#bae6fd',
    azeotropeNote:
      'Minimum-boiling azeotrope near 89.5 mol% ethanol limits fractional enrichment below pure ethanol.',
  },
  {
    id: 'acetone-water',
    shortLabel: 'Acetone / Water',
    title: 'Acetone + Water (Zeotropic)',
    compA: { name: 'Acetone', A: 7.02447, B: 1161.0, C: 224.0 },
    compB: { name: 'Water', A: 8.07131, B: 1730.63, C: 233.426 },
    margulesA12: 1.35,
    margulesA21: 0.68,
    liquidHex: '#93c5fd',
    distillateHex: '#dbeafe',
    azeotropeNote:
      'Strong positive deviation compresses the upper vapor-liquid envelope without forming an azeotropic pinch.',
  },
];

function vaporPressureMmHg(ant: AntoineParams, tempC: number): number {
  return Math.pow(10, ant.A - ant.B / (tempC + ant.C));
}

function activityCoeffs(
  xA: number,
  a12: number,
  a21: number
): { gammaA: number; gammaB: number } {
  const x1 = Math.max(0, Math.min(1, xA));
  const x2 = 1 - x1;
  if (a12 === 0 && a21 === 0) {
    return { gammaA: 1, gammaB: 1 };
  }
  const lnG1 = x2 * x2 * (a12 + 2 * (a21 - a12) * x1);
  const lnG2 = x1 * x1 * (a21 + 2 * (a12 - a21) * x2);
  return {
    gammaA: Math.exp(lnG1),
    gammaB: Math.exp(lnG2),
  };
}

function solveBubblePoint(
  mix: BinaryMixture,
  xA: number,
  pressureMmHg: number
): { tempC: number; yA: number; alphaAB: number } {
  const x1 = Math.max(0.0001, Math.min(0.9999, xA));
  const x2 = 1 - x1;
  const { gammaA, gammaB } = activityCoeffs(x1, mix.margulesA12, mix.margulesA21);

  let lo = -10;
  let hi = 140;
  for (let i = 0; i < 42; i += 1) {
    const mid = 0.5 * (lo + hi);
    const pA = vaporPressureMmHg(mix.compA, mid);
    const pB = vaporPressureMmHg(mix.compB, mid);
    const pTot = x1 * gammaA * pA + x2 * gammaB * pB;
    if (pTot < pressureMmHg) {
      lo = mid;
    } else {
      hi = mid;
    }
  }

  const tempC = 0.5 * (lo + hi);
  const pA = vaporPressureMmHg(mix.compA, tempC);
  const pB = vaporPressureMmHg(mix.compB, tempC);
  const pTot = x1 * gammaA * pA + x2 * gammaB * pB;
  const yA = (x1 * gammaA * pA) / pTot;
  const kA = (gammaA * pA) / pTot;
  const kB = (gammaB * pB) / pTot;
  const alphaAB = kB > 1e-6 ? kA / kB : 1;

  return { tempC, yA, alphaAB };
}

function solveColumnPath(
  mix: BinaryMixture,
  potX: number,
  plates: number,
  pressureMmHg: number
) {
  const steps: Array<{ x: number; y: number; tempC: number }> = [];
  let currX = potX;
  for (let i = 0; i < plates; i += 1) {
    const eq = solveBubblePoint(mix, currX, pressureMmHg);
    steps.push({ x: currX, y: eq.yA, tempC: eq.tempC });
    currX = eq.yA;
  }
  const topEq = solveBubblePoint(mix, steps[steps.length - 1].y, pressureMmHg);
  return {
    steps,
    potTempC: steps[0].tempC,
    headTempC: topEq.tempC,
    distillatePurity: steps[steps.length - 1].y,
    potAlpha: solveBubblePoint(mix, potX, pressureMmHg).alphaAB,
  };
}

// Integrate batch Rayleigh-like depletion over collected distillate fraction [0..0.7]
function simulatePotAtFraction(
  mix: BinaryMixture,
  initialXA: number,
  fractionCollected: number,
  plates: number,
  pressureMmHg: number
): number {
  let xPot = initialXA;
  const totalSteps = 28;
  const targetStep = Math.round((fractionCollected / 0.7) * totalSteps);
  const dFrac = 0.7 / totalSteps;
  let remainingMoles = 1.0;

  for (let s = 0; s < targetStep; s += 1) {
    const col = solveColumnPath(mix, xPot, plates, pressureMmHg);
    const dm = Math.min(remainingMoles * 0.5, dFrac);
    const molesA = xPot * remainingMoles - col.distillatePurity * dm;
    remainingMoles = Math.max(0.15, remainingMoles - dm);
    xPot = Math.max(0.005, Math.min(0.995, molesA / remainingMoles));
  }
  return xPot;
}

export function DistillationSection() {
  const [mixId, setMixId] = useState<MixtureId>('ethanol-water');
  const [initialXA, setInitialXA] = useState<number>(0.35);
  const [pressureMmHg, setPressureMmHg] = useState<number>(760);
  const [plates, setPlates] = useState<number>(4);
  const [fractionCollected, setFractionCollected] = useState<number>(0.22);
  const [plotMode, setPlotMode] = useState<PlotMode>('txy');
  const [isBoiling, setIsBoiling] = useState<boolean>(true);

  const mix = MIXTURES.find((m) => m.id === mixId) ?? MIXTURES[0];

  useEffect(() => {
    if (!isBoiling) return;
    const timer = window.setInterval(() => {
      setFractionCollected((prev) => {
        if (prev >= 0.7) {
          setIsBoiling(false);
          return 0.7;
        }
        return Math.min(0.7, prev + 0.005);
      });
    }, 140);
    return () => window.clearInterval(timer);
  }, [isBoiling]);

  const currentPotXA = useMemo(
    () => simulatePotAtFraction(mix, initialXA, fractionCollected, plates, pressureMmHg),
    [mix, initialXA, fractionCollected, plates, pressureMmHg]
  );

  const columnState = useMemo(
    () => solveColumnPath(mix, currentPotXA, plates, pressureMmHg),
    [mix, currentPotXA, plates, pressureMmHg]
  );

  // Compute full VLE curve across x_A in [0, 1]
  const vleCurve = useMemo(() => {
    const pts: Array<{ x: number; y: number; tempC: number }> = [];
    for (let i = 0; i <= 50; i += 1) {
      const x = i / 50;
      const eq = solveBubblePoint(mix, x, pressureMmHg);
      pts.push({ x, y: eq.yA, tempC: eq.tempC });
    }
    const minT = Math.floor(Math.min(...pts.map((p) => p.tempC)) / 5) * 5 - 5;
    const maxT = Math.ceil(Math.max(...pts.map((p) => p.tempC)) / 5) * 5 + 5;
    return { pts, minT, maxT };
  }, [mix, pressureMmHg]);

  // SVG layout
  const svgW = 540;
  const svgH = 236;
  const padL = 48;
  const padR = 18;
  const padT = 16;
  const padB = 26;
  const plotW = svgW - padL - padR;
  const plotH = svgH - padT - padB;

  const mapX = (x: number) => padL + x * plotW;
  const mapYT = (temp: number) =>
    padT + plotH - ((temp - vleCurve.minT) / Math.max(5, vleCurve.maxT - vleCurve.minT)) * plotH;
  const mapYY = (y: number) => padT + plotH - y * plotH;

  const bubblePath = vleCurve.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(1)} ${mapYT(p.tempC).toFixed(1)}`)
    .join(' ');
  const dewPath = vleCurve.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.y).toFixed(1)} ${mapYT(p.tempC).toFixed(1)}`)
    .join(' ');
  const xyPath = vleCurve.pts
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${mapX(p.x).toFixed(1)} ${mapYY(p.y).toFixed(1)}`)
    .join(' ');

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="distillation-lab" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Fractional &amp; Vacuum Distillation Apparatus
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Separate binary liquid mixtures across a Vigreux fractionating column under atmospheric or
          reduced vacuum pressure. Explore Antoine vapor pressures, Raoult/Margules non-ideality{' '}
          <KatexInline tex="y_i P = x_i \gamma_i P_i^{\text{sat}}(T)" />, theoretical plate enrichment,
          and azeotropic limits.
        </p>
      </div>

      {/* Main Two-Column Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Controls */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          {/* Mixture Selection */}
          <div>
            <label htmlFor="dist-mix-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-200">
              1. Binary Liquid Mixture
            </label>
            <select
              id="dist-mix-select"
              value={mixId}
              onChange={(e) => {
                setMixId(e.target.value as MixtureId);
                setFractionCollected(0.15);
              }}
              className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {MIXTURES.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>
            <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              <Flame className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-600 dark:text-orange-400" aria-hidden="true" />
              <span>{mix.azeotropeNote}</span>
            </p>
          </div>

          {/* Column & Vacuum Parameters */}
          <div className="border-t border-slate-100 pt-4 space-y-3.5 dark:border-slate-800">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">
                  Initial Pot Charge (<KatexInline tex="x_{A,0}" />)
                </span>
                <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {(initialXA * 100).toFixed(0)}% {mix.compA.name}
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.9}
                step={0.05}
                value={initialXA}
                onChange={(e) => setInitialXA(Number(e.target.value))}
                aria-label="Initial mole fraction of light component in boiling pot"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">System Pressure (Vacuum)</span>
                <span className="font-mono font-semibold text-sky-700 dark:text-sky-400 tabular-nums">
                  {pressureMmHg} mmHg ({(pressureMmHg / 760).toFixed(2)} atm)
                </span>
              </div>
              <input
                type="range"
                min={100}
                max={760}
                step={20}
                value={pressureMmHg}
                onChange={(e) => setPressureMmHg(Number(e.target.value))}
                aria-label="System pressure in millimeters of mercury"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                <span className="font-semibold">Theoretical Plates (N)</span>
                <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                  {plates} {plates === 1 ? 'plate (simple)' : 'plates (Vigreux)'}
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={8}
                step={1}
                value={plates}
                onChange={(e) => setPlates(Number(e.target.value))}
                aria-label="Number of theoretical plates in fractionating column"
                className="mt-1 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
              />
            </div>
          </div>

          {/* Distillation Run Progress */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
              <span className="font-semibold">2. Distillate Collected</span>
              <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                {(fractionCollected * 100).toFixed(0)}% vol
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (isBoiling) {
                    setIsBoiling(false);
                  } else {
                    if (fractionCollected >= 0.7) setFractionCollected(0);
                    setIsBoiling(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-900 bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 dark:border-blue-600 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap shrink-0"
              >
                {isBoiling ? (
                  <>
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    Pause Heat
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    {fractionCollected >= 0.7 ? 'Restart Run' : 'Heat & Distill'}
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsBoiling(false);
                  setFractionCollected(0);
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
              max={0.7}
              step={0.01}
              value={fractionCollected}
              onChange={(e) => {
                setIsBoiling(false);
                setFractionCollected(Number(e.target.value));
              }}
              aria-label="Fraction of initial pot liquid collected as distillate"
              className="mt-2.5 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Right 3D Apparatus & VLE Phase Diagram */}
        <div className="space-y-5 lg:col-span-8">
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <Viewer3DErrorBoundary viewerName="3D fractional distillation viewer">
              <DistillationViewer3D
                mixtureLabel={mix.shortLabel}
                potTempC={columnState.potTempC}
                headTempC={columnState.headTempC}
                pressureMmHg={pressureMmHg}
                theoreticalPlates={plates}
                fractionCollected={fractionCollected}
                distillatePurity={columnState.distillatePurity}
                potComposition={currentPotXA}
                liquidHex={mix.liquidHex}
                distillateHex={mix.distillateHex}
                isBoiling={isBoiling}
              />
            </Viewer3DErrorBoundary>
          </div>

          {/* Interactive VLE Diagram */}
          <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                  {plotMode === 'txy' ? (
                    <>
                      Vapor-Liquid Phase Diagram (<KatexInline tex="T\text{-}x\text{-}y" /> at{' '}
                      <KatexInline tex={`P = ${pressureMmHg}\\text{ mmHg}`} />)
                    </>
                  ) : (
                    <>
                      McCabe-Thiele Equilibrium Curve (<KatexInline tex="x\text{-}y" /> at{' '}
                      <KatexInline tex={`P = ${pressureMmHg}\\text{ mmHg}`} />)
                    </>
                  )}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="dist-plot-mode" className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Diagram
                </label>
                <select
                  id="dist-plot-mode"
                  value={plotMode}
                  onChange={(e) => setPlotMode(e.target.value as PlotMode)}
                  className="rounded-md border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
                >
                  <option value="txy">T-x-y Envelope</option>
                  <option value="xy">x-y Stages</option>
                </select>
              </div>
            </div>

            {/* LaTeX Curve Legend */}
            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {plotMode === 'txy' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-blue-600 dark:bg-blue-400" />
                    Bubble curve <KatexInline tex="T_{\text{bub}}(x_A)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-orange-600 dark:bg-orange-400" />
                    Dew curve <KatexInline tex="T_{\text{dew}}(y_A)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-600 dark:bg-emerald-400" />
                    Column stages (<KatexInline tex={`N = ${plates}`} />)
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-blue-600 dark:bg-blue-400" />
                    Equilibrium <KatexInline tex="y_A(x_A)" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 border-t border-dashed border-slate-400 dark:border-slate-500" />
                    Diagonal <KatexInline tex="y_A = x_A" />
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="inline-block h-0.5 w-4 bg-emerald-600 dark:bg-emerald-400" />
                    Stage staircase (<KatexInline tex={`N = ${plates}`} />)
                  </span>
                </>
              )}
            </div>

            {/* Plot with KaTeX X and Y axis titles */}
            <div className="relative mt-2 pl-7 pb-7">
              <div className="pointer-events-none absolute left-2 top-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                {plotMode === 'txy' ? (
                  <>
                    Temperature <KatexInline tex="T\;({}^\circ\mathrm{C})" />
                  </>
                ) : (
                  <>
                    Vapor Fraction <KatexInline tex="y_A" />
                  </>
                )}
              </div>

              <div className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                {plotMode === 'txy' ? (
                  <>
                    Mole Fraction of {mix.compA.name} (<KatexInline tex="x_A,\, y_A" />)
                  </>
                ) : (
                  <>
                    Liquid Mole Fraction of {mix.compA.name} (<KatexInline tex="x_A" />)
                  </>
                )}
              </div>

              <svg
                viewBox={`0 0 ${svgW} ${svgH}`}
                className="block w-full h-auto"
                role="img"
                aria-label="Binary mixture vapor-liquid equilibrium diagram showing theoretical distillation stages"
              >
                {/* Grid lines */}
                {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                  const y = padT + plotH - frac * plotH;
                  const yLabel =
                    plotMode === 'txy'
                      ? `${(vleCurve.minT + frac * (vleCurve.maxT - vleCurve.minT)).toFixed(0)}`
                      : frac.toFixed(2);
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
                        x={padL - 8}
                        y={y + 3.5}
                        textAnchor="end"
                        fontSize="11"
                        className="fill-slate-600 dark:fill-slate-400 font-mono"
                      >
                        {yLabel}
                      </text>
                    </g>
                  );
                })}

                {[0, 0.2, 0.4, 0.6, 0.8, 1.0].map((xVal) => (
                  <g key={xVal}>
                    <line
                      x1={mapX(xVal)}
                      x2={mapX(xVal)}
                      y1={padT}
                      y2={svgH - padB}
                      stroke="var(--diagram-grid)"
                      strokeWidth="1"
                    />
                    <text
                      x={mapX(xVal)}
                      y={svgH - padB + 16}
                      textAnchor="middle"
                      fontSize="11"
                      className="fill-slate-600 dark:fill-slate-400 font-mono"
                    >
                      {xVal.toFixed(1)}
                    </text>
                  </g>
                ))}

                {/* Crisp axis baselines */}
                <line
                  x1={padL}
                  x2={padL}
                  y1={padT}
                  y2={padT + plotH}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.25"
                />
                <line
                  x1={padL}
                  x2={svgW - padR}
                  y1={padT + plotH}
                  y2={padT + plotH}
                  stroke="var(--diagram-border)"
                  strokeWidth="1.25"
                />

              {plotMode === 'txy' ? (
                <>
                  {/* Dew-point vapor curve */}
                  <path d={dewPath} fill="none" stroke="#f97316" strokeWidth="2.2" />
                  {/* Bubble-point liquid curve */}
                  <path d={bubblePath} fill="none" stroke="var(--diagram-blue)" strokeWidth="2.2" />

                  {/* Theoretical plate tie-lines from pot -> still head */}
                  {columnState.steps.map((st, idx) => (
                    <g key={idx}>
                      <line
                        x1={mapX(st.x)}
                        y1={mapYT(st.tempC)}
                        x2={mapX(st.y)}
                        y2={mapYT(st.tempC)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                      {idx < columnState.steps.length - 1 && (
                        <line
                          x1={mapX(st.y)}
                          y1={mapYT(st.tempC)}
                          x2={mapX(st.y)}
                          y2={mapYT(columnState.steps[idx + 1].tempC)}
                          stroke="var(--diagram-emerald)"
                          strokeWidth="1.4"
                        />
                      )}
                    </g>
                  ))}

                  {/* Pot point & Head distillate point */}
                  <circle
                    cx={mapX(currentPotXA)}
                    cy={mapYT(columnState.potTempC)}
                    r="4.5"
                    fill="var(--diagram-blue)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx={mapX(columnState.distillatePurity)}
                    cy={mapYT(columnState.headTempC)}
                    r="4.5"
                    fill="#f97316"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.6"
                  />
                </>
              ) : (
                <>
                  {/* Diagonal y = x line */}
                  <line
                    x1={mapX(0)}
                    y1={mapYY(0)}
                    x2={mapX(1)}
                    y2={mapYY(1)}
                    stroke="var(--diagram-faint)"
                    strokeWidth="1.25"
                    strokeDasharray="4 3"
                  />
                  {/* Equilibrium curve y_A(x_A) */}
                  <path d={xyPath} fill="none" stroke="var(--diagram-blue)" strokeWidth="2.4" />

                  {/* Plate enrichment staircase */}
                  {columnState.steps.map((st, idx) => (
                    <g key={idx}>
                      <line
                        x1={mapX(st.x)}
                        y1={mapYY(st.x)}
                        x2={mapX(st.x)}
                        y2={mapYY(st.y)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth="1.7"
                      />
                      <line
                        x1={mapX(st.x)}
                        y1={mapYY(st.y)}
                        x2={mapX(st.y)}
                        y2={mapYY(st.y)}
                        stroke="var(--diagram-emerald)"
                        strokeWidth="1.5"
                        strokeDasharray="3 2"
                      />
                    </g>
                  ))}

                  <circle
                    cx={mapX(currentPotXA)}
                    cy={mapYY(columnState.steps[0].y)}
                    r="4.5"
                    fill="var(--diagram-blue)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.6"
                  />
                  <circle
                    cx={mapX(columnState.distillatePurity)}
                    cy={mapYY(columnState.distillatePurity)}
                    r="4.5"
                    fill="var(--diagram-emerald)"
                    stroke="var(--diagram-surface)"
                    strokeWidth="1.6"
                  />
                </>
              )}
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Quantitative Readout */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Still Head Temp</p>
            <p className="mt-1 font-mono text-xl font-semibold text-orange-600 dark:text-orange-400 tabular-nums">
              {columnState.headTempC.toFixed(2)} °C
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Pot boiling at{' '}
              <KatexInline tex={`T_{\\text{pot}} = ${columnState.potTempC.toFixed(1)}^\\circ\\text{C}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Overhead Distillate Purity</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {(columnState.distillatePurity * 100).toFixed(1)} mol%
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {mix.compA.name} (<KatexInline tex={`y_A = ${columnState.distillatePurity.toFixed(3)}`} />)
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Current Pot Composition</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {(currentPotXA * 100).toFixed(1)} mol%
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Depleted from <KatexInline tex={`x_{A,0} = ${initialXA.toFixed(2)}`} />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Relative Volatility</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              <KatexInline tex={`\\alpha_{AB} = ${columnState.potAlpha.toFixed(2)}`} />
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\alpha_{AB} = \dfrac{K_A}{K_B}" /> at pot state
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
