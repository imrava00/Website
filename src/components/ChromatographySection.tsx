import { useEffect, useMemo, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { KatexInline, KatexProse } from './KatexInline';
import {
  ChromatographyViewer3D,
  type BandState3D,
  type FractionTubeState,
} from './ChromatographyViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

interface AnalyteSpec {
  id: string;
  name: string;
  formulaTex: string;
  colorHex: string;
  /** Base retention factor k' at 0% polar modifier (pure hexanes) */
  k0: number;
  /** Solvent polarity sensitivity parameter */
  polarityBeta: number;
  amplitude: number;
}

interface MixturePreset {
  id: string;
  name: string;
  defaultModifierPct: number;
  note: string;
  analytes: [AnalyteSpec, AnalyteSpec, AnalyteSpec];
}

const MIXTURE_PRESETS: MixturePreset[] = [
  {
    id: 'ferrocenes',
    name: 'Ferrocene & Acetyl Derivatives',
    defaultModifierPct: 18,
    note: 'Non-polar ferrocene elutes rapidly, whereas mono- and diacetylferrocene hydrogen-bond more strongly to silanol ($\\mathrm{Si\\text{–}OH}$) sites on silica gel.',
    analytes: [
      {
        id: 'fc',
        name: 'Ferrocene',
        formulaTex: '\\mathrm{Fe(\\eta^5\\text{-}C_5H_5)_2}',
        colorHex: '#f59e0b',
        k0: 2.4,
        polarityBeta: 3.1,
        amplitude: 0.95,
      },
      {
        id: 'acfc',
        name: 'Acetylferrocene',
        formulaTex: '\\mathrm{AcFe(\\eta^5\\text{-}C_5H_5)_2}',
        colorHex: '#ea580c',
        k0: 8.4,
        polarityBeta: 3.6,
        amplitude: 0.88,
      },
      {
        id: 'diacfc',
        name: '1,1′-Diacetylferrocene',
        formulaTex: '\\mathrm{Fe(\\eta^5\\text{-}C_5H_4Ac)_2}',
        colorHex: '#be123c',
        k0: 15.0,
        polarityBeta: 4.1,
        amplitude: 0.82,
      },
    ],
  },
  {
    id: 'nitroanilines',
    name: 'Nitroaniline Isomers (o, m, p)',
    defaultModifierPct: 26,
    note: 'Intramolecular hydrogen bonding in $o$-nitroaniline weakens silica adsorption relative to $m$- and $p$-nitroaniline.',
    analytes: [
      {
        id: 'o-na',
        name: 'o-Nitroaniline',
        formulaTex: 'o\\text{-}\\mathrm{C_6H_4(NH_2)(NO_2)}',
        colorHex: '#eab308',
        k0: 4.2,
        polarityBeta: 3.4,
        amplitude: 0.92,
      },
      {
        id: 'm-na',
        name: 'm-Nitroaniline',
        formulaTex: 'm\\text{-}\\mathrm{C_6H_4(NH_2)(NO_2)}',
        colorHex: '#f97316',
        k0: 11.2,
        polarityBeta: 3.8,
        amplitude: 0.86,
      },
      {
        id: 'p-na',
        name: 'p-Nitroaniline',
        formulaTex: 'p\\text{-}\\mathrm{C_6H_4(NH_2)(NO_2)}',
        colorHex: '#dc2626',
        k0: 20.5,
        polarityBeta: 4.3,
        amplitude: 0.8,
      },
    ],
  },
  {
    id: 'pigments',
    name: 'Leaf Pigments (Carotene, Xanthophyll, Chlorophyll)',
    defaultModifierPct: 22,
    note: 'Hydrocarbon $\\beta$-carotene travels near the solvent front, while oxygenated xanthophyll and polar chlorophyll $b$ are increasingly retained.',
    analytes: [
      {
        id: 'carotene',
        name: 'beta-Carotene',
        formulaTex: '\\beta\\text{-}\\mathrm{Carotene\\;(C_{40}H_{56})}',
        colorHex: '#f97316',
        k0: 1.9,
        polarityBeta: 2.6,
        amplitude: 0.98,
      },
      {
        id: 'lutein',
        name: 'Xanthophyll',
        formulaTex: '\\mathrm{C_{40}H_{56}O_2}',
        colorHex: '#eab308',
        k0: 8.2,
        polarityBeta: 3.6,
        amplitude: 0.86,
      },
      {
        id: 'chlb',
        name: 'Chlorophyll b',
        formulaTex: '\\mathrm{Chl}\\;b',
        colorHex: '#15803d',
        k0: 17.5,
        polarityBeta: 4.1,
        amplitude: 0.82,
      },
    ],
  },
];

const VOID_VOL_ML = 4.2; // V0 column dead volume
const MAX_VE_ML = 40.0; // 8 fraction tubes * 5 mL/tube
const TUBE_VOL_ML = 5.0;

export function ChromatographySection() {
  const [presetId, setPresetId] = useState<string>('ferrocenes');
  const [modifierPct, setModifierPct] = useState<number>(18);
  const [flowMlMin, setFlowMlMin] = useState<number>(2.5);
  const [columnLenCm, setColumnLenCm] = useState<number>(22);
  const [elutedMl, setElutedMl] = useState<number>(10.5);
  const [isRunning, setIsRunning] = useState<boolean>(true);

  const preset = useMemo(
    () => MIXTURE_PRESETS.find((p) => p.id === presetId) ?? MIXTURE_PRESETS[0],
    [presetId]
  );

  const handleReset = (nextPreset: MixturePreset = preset) => {
    setPresetId(nextPreset.id);
    setModifierPct(nextPreset.defaultModifierPct);
    setElutedMl(0);
    setIsRunning(true);
  };

  // Advance mobile phase volume when running
  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setElutedMl((prev) => {
        const next = prev + (flowMlMin / 60) * 1.6;
        if (next >= MAX_VE_ML) {
          setIsRunning(false);
          return MAX_VE_ML;
        }
        return next;
      });
    }, 80);
    return () => window.clearInterval(interval);
  }, [isRunning, flowMlMin]);

  // Van Deemter + Retention Physics
  const physics = useMemo(() => {
    const phi = modifierPct / 100;
    // Van Deemter HETP (mm): H = A + B/u + C*u
    const u = flowMlMin; // proportional to linear velocity
    const hetpMm = 0.08 + 0.14 / Math.max(0.5, u) + 0.055 * u;
    const plateCountN = Math.round((columnLenCm * 10) / hetpMm);

    const computedBands = preset.analytes.map((a) => {
      const kPrime = Math.max(0.15, a.k0 * Math.exp(-a.polarityBeta * phi));
      const vrMl = VOID_VOL_ML * (1 + kPrime);
      const sigmaMl = vrMl / Math.sqrt(Math.max(40, plateCountN));
      const rf = 1 / (1 + kPrime * 0.72);
      const columnProgress = elutedMl / Math.max(1, vrMl);

      return {
        ...a,
        kPrime,
        vrMl,
        sigmaMl,
        rf: Math.max(0.05, Math.min(0.95, rf)),
        columnProgress,
        bandwidth: 0.75 + sigmaMl * 0.32,
      };
    });

    // Resolution Rs between peak 1-2 and 2-3
    const b0 = computedBands[0];
    const b1 = computedBands[1];
    const b2 = computedBands[2];
    const rs12 = (2 * Math.abs(b1.vrMl - b0.vrMl)) / (4 * (b0.sigmaMl + b1.sigmaMl));
    const rs23 = (2 * Math.abs(b2.vrMl - b1.vrMl)) / (4 * (b1.sigmaMl + b2.sigmaMl));

    // Compute 8 fraction tubes (0..5 mL each) by integrating peak absorbance across collected volume
    const activeTubeIndex = Math.min(7, Math.floor(elutedMl / TUBE_VOL_ML));
    const tubes: FractionTubeState[] = Array.from({ length: 8 }, (_, idx) => {
      const tStart = idx * TUBE_VOL_ML;
      const tCurEnd = Math.min(elutedMl, (idx + 1) * TUBE_VOL_ML);
      const fillFraction = Math.max(0, Math.min(1, (elutedMl - tStart) / TUBE_VOL_ML));

      let bestColor = '#bae6fd';
      let maxBandWeight = 0;
      if (fillFraction > 0.01 && tCurEnd > tStart) {
        const samples = 10;
        for (const cb of computedBands) {
          let sumAbs = 0;
          for (let s = 0; s < samples; s += 1) {
            const vSample = tStart + ((s + 0.5) / samples) * (tCurEnd - tStart);
            sumAbs += cb.amplitude * Math.exp(-0.5 * Math.pow((vSample - cb.vrMl) / cb.sigmaMl, 2));
          }
          const avgAbs = sumAbs / samples;
          if (avgAbs > maxBandWeight) {
            maxBandWeight = avgAbs;
            bestColor = cb.colorHex;
          }
        }
      }

      const tintOpacity = maxBandWeight > 0.06 ? Math.min(1, maxBandWeight * 1.45) : 0;
      return {
        index: idx,
        fillFraction,
        colorHex: tintOpacity > 0.06 ? bestColor : '#bae6fd',
        tintOpacity,
      };
    });

    return {
      hetpMm,
      plateCountN,
      computedBands,
      rs12,
      rs23,
      activeTubeIndex,
      tubes,
    };
  }, [preset, modifierPct, flowMlMin, columnLenCm, elutedMl]);

  const bands3D: BandState3D[] = useMemo(
    () =>
      physics.computedBands.map((b) => ({
        id: b.id,
        name: b.name,
        colorHex: b.colorHex,
        columnProgress: b.columnProgress,
        bandwidth: b.bandwidth,
        rf: b.rf,
      })),
    [physics.computedBands]
  );

  // Chromatogram SVG
  const W = 680;
  const H = 260;
  const padL = 56;
  const padR = 24;
  const padT = 20;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const toX = (ve: number) => padL + (ve / MAX_VE_ML) * plotW;
  const toY = (abs: number) => padT + plotH - (abs / 1.15) * plotH;

  const chromPaths = useMemo(() => {
    return physics.computedBands.map((b) => {
      const pts: string[] = [];
      for (let i = 0; i <= 140; i += 1) {
        const ve = (i / 140) * MAX_VE_ML;
        const g = b.amplitude * Math.exp(-0.5 * Math.pow((ve - b.vrMl) / b.sigmaMl, 2));
        pts.push(`${toX(ve).toFixed(1)},${toY(g).toFixed(1)}`);
      }
      return {
        id: b.id,
        color: b.colorHex,
        d: `M ${pts.join(' L ')}`,
      };
    });
  }, [physics.computedBands]);

  return (
    <section id="chromatography-lab" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="chromatography-lab" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
            Column Chromatography &amp; <KatexInline tex="R_f" /> Separation
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Separate polar and non-polar analytes across a 3D packed silica gel column with
            synchronized TLC <KatexInline tex="R_f" /> spots, fraction collector tubes, and live UV
            chromatogram governed by <KatexInline tex="V_R = V_0(1 + k')" /> and Van Deemter plate
            efficiency <KatexInline tex="N = L/H" />.
          </p>
        </div>

        {/* Preset Toolbar */}
        <div className="mt-6 flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <label
              htmlFor="chrom-preset-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
            >
              Analyte Mixture
            </label>
            <select
              id="chrom-preset-select"
              value={presetId}
              onChange={(e) => {
                const found = MIXTURE_PRESETS.find((p) => p.id === e.target.value);
                if (found) handleReset(found);
              }}
              className="min-w-[230px] rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 cursor-pointer"
            >
              {MIXTURE_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                if (elutedMl >= MAX_VE_ML) setElutedMl(0);
                setIsRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer whitespace-nowrap shrink-0"
            >
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  Pause Elution
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  Run Elution
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleReset(preset)}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Column
            </button>
          </div>
        </div>

        {/* Main Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Controls */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
            <div className="space-y-4">
              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="chrom-polarity" className="font-medium text-slate-700 dark:text-slate-300">
                    Polar Eluent (<KatexInline tex="\%\;\mathrm{EtOAc}" /> in Hexanes)
                  </label>
                  <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                    {modifierPct}%
                  </span>
                </div>
                <input
                  id="chrom-polarity"
                  type="range"
                  min={2}
                  max={60}
                  step={1}
                  value={modifierPct}
                  onChange={(e) => setModifierPct(Number(e.target.value))}
                  className="mt-1.5 w-full accent-blue-700 dark:accent-blue-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="chrom-flow" className="font-medium text-slate-700 dark:text-slate-300">
                    Eluent Flow Rate (<KatexInline tex="u" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    <KatexInline tex={`${flowMlMin.toFixed(1)}\\;\\mathrm{mL/min}`} />
                  </span>
                </div>
                <input
                  id="chrom-flow"
                  type="range"
                  min={0.5}
                  max={6.0}
                  step={0.1}
                  value={flowMlMin}
                  onChange={(e) => setFlowMlMin(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="chrom-length" className="font-medium text-slate-700 dark:text-slate-300">
                    Silica Bed Length (<KatexInline tex="L" />)
                  </label>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                    <KatexInline tex={`${columnLenCm}\\;\\mathrm{cm}`} />
                  </span>
                </div>
                <input
                  id="chrom-length"
                  type="range"
                  min={10}
                  max={36}
                  step={1}
                  value={columnLenCm}
                  onChange={(e) => setColumnLenCm(Number(e.target.value))}
                  className="mt-1.5 w-full accent-slate-700 dark:accent-slate-400 cursor-pointer"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between text-xs">
                  <label htmlFor="chrom-volume" className="font-medium text-slate-700 dark:text-slate-300">
                    Eluted Volume (<KatexInline tex="V_e" />)
                  </label>
                  <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
                    <KatexInline tex={`${elutedMl.toFixed(1)}\\;\\mathrm{mL}`} />
                  </span>
                </div>
                <input
                  id="chrom-volume"
                  type="range"
                  min={0}
                  max={MAX_VE_ML}
                  step={0.2}
                  value={elutedMl}
                  onChange={(e) => {
                    setIsRunning(false);
                    setElutedMl(Number(e.target.value));
                  }}
                  className="mt-1.5 w-full accent-emerald-700 dark:accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>

            {/* Van Deemter Metrics */}
            <div className="grid grid-cols-2 gap-2.5 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Theoretical Plates (<KatexInline tex="N" />)
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  {physics.plateCountN.toLocaleString()}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Plate Height (<KatexInline tex="H" />)
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                  <KatexInline tex={`${physics.hetpMm.toFixed(2)}\\;\\mathrm{mm}`} />
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Resolution <KatexInline tex="R_{s,12}" />
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {physics.rs12.toFixed(2)}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-800/60">
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  Resolution <KatexInline tex="R_{s,23}" />
                </p>
                <p className="mt-1 font-mono text-sm font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                  {physics.rs23.toFixed(2)}
                </p>
              </div>
            </div>

            {/* Analyte Retention List */}
            <div className="space-y-2 border-t border-slate-200 pt-4 text-xs dark:border-slate-800">
              <p className="font-semibold text-slate-900 dark:text-slate-100">Analyte Retention &amp; TLC Readouts</p>
              {physics.computedBands.map((b) => (
                <div
                  key={b.id}
                  className="flex items-center justify-between rounded-lg border border-slate-200 bg-white px-3 py-2 dark:border-slate-800 dark:bg-slate-800/60"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="h-2.5 w-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: b.colorHex }}
                    />
                    <span className="truncate font-medium text-slate-800 dark:text-slate-200">{b.name}</span>
                  </div>
                  <span className="font-mono text-[11px] text-slate-600 dark:text-slate-400 tabular-nums shrink-0">
                    <KatexInline
                      tex={`R_f=${b.rf.toFixed(2)},\\;V_R=${b.vrMl.toFixed(1)}`}
                    />
                  </span>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse text={preset.note} />
            </p>
          </div>

          {/* Right Stage: 3D Apparatus + Chromatogram */}
          <div className="flex flex-col gap-5 lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    3D Packed Silica Column, Fraction Collector &amp; TLC Chamber
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Active Tube #{physics.activeTubeIndex + 1} · Total Eluent:{' '}
                    <KatexInline tex={`${elutedMl.toFixed(1)}\\;\\mathrm{mL}`} />
                  </p>
                </div>
              </div>

              <Viewer3DErrorBoundary viewerName="3D chromatography column viewer">
                <ChromatographyViewer3D
                  bands={bands3D}
                  tubes={physics.tubes}
                  activeTubeIndex={physics.activeTubeIndex}
                  elutedVolumeMl={elutedMl}
                  isRunning={isRunning}
                  solventPolarityPct={modifierPct}
                />
              </Viewer3DErrorBoundary>
            </div>

            {/* UV Chromatogram */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    UV Elution Chromatogram (<KatexInline tex="A_{254}" /> vs.{' '}
                    <KatexInline tex="V_e" />)
                  </h2>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    Vertical cursor tracks the active mobile phase volume collected across the 8
                    test tubes.
                  </p>
                </div>
              </div>

              <div className="relative pl-6 pb-5">
                <span className="pointer-events-none absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-xs font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap ml-2.5">
                  UV Absorbance (<KatexInline tex="A_{254}" />)
                </span>
                <svg
                  viewBox={`0 0 ${W} ${H}`}
                  className="w-full h-auto select-none"
                  role="img"
                  aria-label="Column chromatography UV elution chromatogram"
                >
                  {[0, 0.25, 0.5, 0.75, 1.0].map((yt) => (
                    <g key={yt}>
                      <line
                        x1={padL}
                        y1={toY(yt)}
                        x2={W - padR}
                        y2={toY(yt)}
                        stroke="var(--diagram-grid)"
                        strokeWidth={1}
                      />
                      <text
                        x={padL - 8}
                        y={toY(yt) + 4}
                        textAnchor="end"
                        fontSize={11}
                        className="fill-slate-600 dark:fill-slate-400 font-mono"
                      >
                        {yt.toFixed(2)}
                      </text>
                    </g>
                  ))}
                  {[0, 5, 10, 15, 20, 25, 30, 35, 40].map((vt) => (
                    <g key={vt}>
                      <line
                        x1={toX(vt)}
                        y1={padT}
                        x2={toX(vt)}
                        y2={H - padB}
                        stroke="var(--diagram-grid)"
                        strokeWidth={1}
                      />
                      <text
                        x={toX(vt)}
                        y={H - padB + 17}
                        textAnchor="middle"
                        fontSize={11}
                        className="fill-slate-600 dark:fill-slate-400 font-mono"
                      >
                        {vt}
                      </text>
                    </g>
                  ))}

                  <line
                    x1={toX(VOID_VOL_ML)}
                    y1={padT}
                    x2={toX(VOID_VOL_ML)}
                    y2={H - padB}
                    stroke="var(--diagram-faint)"
                    strokeDasharray="4 4"
                    strokeWidth={1.2}
                  />

                  {chromPaths.map((p) => (
                    <path key={p.id} d={p.d} fill="none" stroke={p.color} strokeWidth={2.6} />
                  ))}

                  <line
                    x1={toX(elutedMl)}
                    y1={padT}
                    x2={toX(elutedMl)}
                    y2={H - padB}
                    stroke="var(--diagram-blue)"
                    strokeWidth={1.8}
                    strokeDasharray="3 3"
                  />

                  <line x1={padL} y1={padT} x2={padL} y2={H - padB} stroke="var(--diagram-border)" strokeWidth={1.2} />
                  <line x1={padL} y1={H - padB} x2={W - padR} y2={H - padB} stroke="var(--diagram-border)" strokeWidth={1.2} />
                </svg>
                <div className="pointer-events-none absolute inset-x-0 bottom-0 pl-6 text-center text-xs font-medium text-slate-700 dark:text-slate-300">
                  Eluent Volume <KatexInline tex="V_e\;(\mathrm{mL})" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
