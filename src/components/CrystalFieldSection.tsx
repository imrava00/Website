import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { AlertTriangle, CheckCircle2, GitCompareArrows } from 'lucide-react';
import {
  CFT_BENCHMARKS,
  CFT_GEOMETRIES,
  CFT_METALS,
  SPECTROCHEMICAL_LIGANDS,
  computeCrystalFieldState,
  type CftGeometryId,
  type SpinPreference,
} from '../data/crystalField';
import { CrystalFieldDiagram } from './CrystalFieldDiagram';
import { KatexInline, KatexProse } from './KatexInline';

function buildComplexFormulaTex(
  metalFormulaTex: string,
  ligandFormulaTex: string,
  cn: number,
  metalId: string,
  ligandId: string
): string {
  // Compute net complex charge based on metal oxidation state and ligand charge
  const metalCharge =
    metalId === 'ti3' || metalId === 'v3' || metalId === 'cr3' || metalId === 'fe3' || metalId === 'co3'
      ? 3
      : 2;
  const ligandCharge =
    ligandId === 'i' || ligandId === 'br' || ligandId === 'cl' || ligandId === 'f' || ligandId === 'cn'
      ? -1
      : 0;
  const effectiveCn = ligandId === 'en' || ligandId === 'bpy' ? (cn === 6 ? 3 : 2) : cn;
  const netCharge = metalCharge + cn * ligandCharge;
  const chargeStr =
    netCharge === 0
      ? ''
      : netCharge === 1
        ? '^+'
        : netCharge === -1
          ? '^-'
          : netCharge > 1
            ? `^{${netCharge}+}`
            : `^{${Math.abs(netCharge)}-}`;

  const metalCore = metalFormulaTex.replace(/\^\{\d?\+\}/g, '').replace(/\^\+/g, '');
  const ligandCore = ligandFormulaTex.replace(/\^-/g, '').replace(/\^\{.*?\}/g, '');
  const needsParens =
    ligandId === 'h2o' ||
    ligandId === 'nh3' ||
    ligandId === 'en' ||
    ligandId === 'bpy' ||
    ligandId === 'cn' ||
    ligandId === 'co';
  const ligPart = needsParens ? `(${ligandCore})_{${effectiveCn}}` : `${ligandCore}_{${effectiveCn}}`;

  return `[${metalCore}${ligPart}]${chargeStr}`;
}

function getBenchmarkTag(label: string): string {
  const match = label.match(/\(([^)]+)\)$/);
  return match ? match[1] : '';
}

export function CrystalFieldSection() {
  const [geometry, setGeometry] = useState<CftGeometryId>('octahedral');
  const [metalId, setMetalId] = useState<string>('fe2');
  const [ligandId, setLigandId] = useState<string>('h2o');
  const [spinPreference, setSpinPreference] = useState<SpinPreference>('auto');

  const activeGeometry = useMemo(
    () => CFT_GEOMETRIES.find((g) => g.id === geometry) ?? CFT_GEOMETRIES[0],
    [geometry]
  );

  const activeMetal = useMemo(
    () => CFT_METALS.find((m) => m.id === metalId) ?? CFT_METALS[6],
    [metalId]
  );

  const activeLigand = useMemo(
    () => SPECTROCHEMICAL_LIGANDS.find((l) => l.id === ligandId) ?? SPECTROCHEMICAL_LIGANDS[4],
    [ligandId]
  );

  const result = useMemo(
    () => computeCrystalFieldState(geometry, activeMetal, activeLigand, spinPreference),
    [geometry, activeMetal, activeLigand, spinPreference]
  );

  const complexFormulaTex = useMemo(
    () =>
      buildComplexFormulaTex(
        activeMetal.formulaTex,
        activeLigand.formulaTex,
        activeGeometry.cn,
        activeMetal.id,
        activeLigand.id
      ),
    [activeMetal, activeLigand, activeGeometry.cn]
  );

  const canToggleSpin =
    result.spinCrossoverApplicable ||
    (geometry === 'tetragonal-elongated' && activeMetal.dCount >= 4 && activeMetal.dCount <= 7);

  // Scale bar for Δ vs. P comparison (max scale 45,000 cm⁻¹)
  const scaleMax = 45000;
  const deltaPct = Math.min(100, (result.effectiveSplitCmInv / scaleMax) * 100);
  const pairingPct = Math.min(100, (result.pairingEnergyCmInv / scaleMax) * 100);
  const ratioDeltaP = result.effectiveSplitCmInv / result.pairingEnergyCmInv;

  return (
    <section id="crystal-field" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
          <ToolChapterKicker toolId="crystal-field" />
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
            Crystal Field Splitting &amp; Spin-State Explorer
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            Examine how coordination geometry, metal oxidation state, and the spectrochemical
            series govern <KatexInline tex="d" />-orbital splitting, spin-pairing competition,
            magnetic moments, and <KatexInline tex="d\text{–}d" /> optical transitions.
          </p>
        </div>

        {/* Benchmark Complexes Strip with LaTeX Chemical Formulas */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Benchmark Complex Presets</p>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {CFT_BENCHMARKS.map((bench) => {
              const active =
                bench.geometry === geometry &&
                bench.metalId === metalId &&
                bench.ligandId === ligandId;
              const tag = getBenchmarkTag(bench.label);
              return (
                <button
                  key={bench.id}
                  type="button"
                  onClick={() => {
                    setGeometry(bench.geometry);
                    setMetalId(bench.metalId);
                    setLigandId(bench.ligandId);
                    setSpinPreference(bench.spinPreference);
                  }}
                  aria-pressed={active}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'border-blue-700 bg-blue-50 text-blue-900 ring-1 ring-blue-700/20 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-500/30'
                      : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600'
                  }`}
                >
                  <KatexInline tex={bench.formulaTex} className="font-semibold" />
                  {tag && <span className="text-[11px] text-slate-500 dark:text-slate-400">({tag})</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Complex Controls */}
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            {/* Active Complex Summary Card */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={complexFormulaTex} />
                </p>
                <span className="text-xs font-medium text-slate-500 tabular-nums whitespace-nowrap shrink-0 dark:text-slate-400">
                  <KatexInline tex={`\\mathrm{CN} = ${activeGeometry.cn}`} /> ·{' '}
                  <KatexInline tex={activeGeometry.pointGroupTex} />
                </span>
              </div>
              <p className="mt-2 min-h-[3.75rem] text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={activeMetal.note} />
              </p>
            </div>

            {/* 1. Coordination Geometry */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  1. Coordination Geometry
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  <KatexInline tex={`\\mathrm{CN} = ${activeGeometry.cn}`} /> ·{' '}
                  <KatexInline tex={activeGeometry.pointGroupTex} />
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {CFT_GEOMETRIES.map((geom) => {
                  const active = geom.id === geometry;
                  return (
                    <button
                      key={geom.id}
                      type="button"
                      onClick={() => setGeometry(geom.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-50/70 text-blue-950 ring-1 ring-blue-700/20 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-500/30'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600'
                      }`}
                    >
                      <span className="text-xs font-semibold">{geom.name}</span>
                      <span className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <KatexInline tex={`\\mathrm{CN} = ${geom.cn},\\;${geom.pointGroupTex}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2.5 min-h-[3.5rem] text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={activeGeometry.description} />
              </p>
            </div>

            {/* 2. Metal Ion (d1 - d9) */}
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  2. Transition Metal Ion (<KatexInline tex="d^1\text{–}d^9" />)
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  <KatexInline tex={`P = ${activeMetal.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}}`} />
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-3 gap-2 sm:grid-cols-4">
                {CFT_METALS.map((m) => {
                  const active = m.id === metalId;
                  return (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setMetalId(m.id)}
                      aria-pressed={active}
                      className={`flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-50/70 text-blue-950 ring-1 ring-blue-700/20 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-500/30'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600'
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        <KatexInline tex={m.formulaTex} />
                      </span>
                      <span className="mt-0.5 text-[10px] text-slate-500 dark:text-slate-400">
                        <KatexInline tex={`d^{${m.dCount}}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Spectrochemical Series Ligand */}
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
                  3. Spectrochemical Series Ligand
                </h2>
                <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0 dark:text-slate-400">
                  {activeLigand.fieldClass}
                </span>
              </div>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Ordered from weak-field <KatexInline tex="\pi" />-donors to strong-field{' '}
                <KatexInline tex="\pi" />-acceptors (Jørgensen <KatexInline tex="f" />-factor).
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {SPECTROCHEMICAL_LIGANDS.map((lig) => {
                  const active = lig.id === ligandId;
                  return (
                    <button
                      key={lig.id}
                      type="button"
                      onClick={() => setLigandId(lig.id)}
                      aria-pressed={active}
                      className={`inline-flex flex-col items-center rounded-lg border px-2.5 py-1.5 transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-50/70 text-blue-950 ring-1 ring-blue-700/20 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200 dark:ring-blue-500/30'
                          : 'border-slate-200 bg-white text-slate-800 hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-600'
                      }`}
                    >
                      <span className="text-xs font-semibold">
                        <KatexInline tex={lig.formulaTex} />
                      </span>
                      <span className="text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                        <KatexInline tex={`f=${lig.fFactor.toFixed(2)}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Spin-State Rule */}
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  4. Spin-State Assignment
                </h2>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {canToggleSpin ? 'Spin-crossover active' : 'Geometry-determined'}
                </span>
              </div>
              <div
                role="group"
                aria-label="Spin-state override"
                className="mt-2.5 grid grid-cols-3 gap-1.5 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-950"
              >
                {([
                  { id: 'auto', label: 'Auto' },
                  { id: 'high-spin', label: 'High-Spin' },
                  { id: 'low-spin', label: 'Low-Spin' },
                ] as const).map((opt) => {
                  const active = spinPreference === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      disabled={!canToggleSpin}
                      onClick={() => setSpinPreference(opt.id)}
                      aria-pressed={active}
                      className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        !canToggleSpin
                          ? 'cursor-not-allowed text-slate-400 dark:text-slate-600'
                          : active
                            ? 'bg-slate-900 text-white shadow-xs cursor-pointer dark:bg-blue-600'
                            : 'text-slate-700 hover:bg-slate-100 cursor-pointer dark:text-slate-300 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.id === 'auto' ? (
                        <span>
                          Auto (<KatexInline tex="\Delta / P" />)
                        </span>
                      ) : (
                        opt.label
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Splitting Diagram + Jahn-Teller + Δ/P Gauge */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <CrystalFieldDiagram
              geometry={geometry}
              metal={activeMetal}
              ligand={activeLigand}
              result={result}
            />

            {/* Jahn–Teller Distortion Verdict Card */}
            <div
              className={`min-h-[6.75rem] rounded-xl border p-4 ${
                result.jahnTellerStatus === 'strong'
                  ? 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/45 dark:text-amber-100'
                  : result.jahnTellerStatus === 'weak'
                    ? 'border-slate-200 bg-slate-50 text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100'
                    : result.jahnTellerStatus === 'distorted'
                      ? 'border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/45 dark:text-blue-100'
                      : 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/45 dark:text-emerald-100'
              }`}
            >
              <div className="flex items-start gap-3">
                {result.jahnTellerStatus === 'strong' ? (
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
                ) : result.jahnTellerStatus === 'weak' || result.jahnTellerStatus === 'distorted' ? (
                  <GitCompareArrows
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      result.jahnTellerStatus === 'distorted'
                        ? 'text-blue-700 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                    aria-hidden="true"
                  />
                ) : (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                )}
                <div className="min-w-0">
                  <p className="text-[11px] font-medium opacity-80">
                    Jahn–Teller Theorem Prediction
                  </p>
                  <p className="mt-0.5 text-sm font-semibold">
                    <KatexProse text={result.jahnTellerLabel} />
                  </p>
                  <p className="mt-1 text-xs leading-relaxed opacity-90">
                    <KatexProse text={result.jahnTellerNote} />
                  </p>
                </div>
              </div>
            </div>

            {/* Δ vs Pairing Energy Comparison Bar */}
            <div className="min-h-[6.75rem] rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Splitting vs. Pairing Energy (<KatexInline tex={`${result.splitTex} / P`} />)
                </p>
                <p className="text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap dark:text-slate-300">
                  <KatexInline
                    tex={`${result.splitTex} = ${result.effectiveSplitCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}} \\cdot P = ${result.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}}`}
                  />{' '}
                  · Ratio {ratioDeltaP.toFixed(2)}
                </p>
              </div>

              <div className="relative mt-3 h-3 w-full overflow-hidden rounded-md bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full transition-all duration-200 ${
                    result.effectiveSplitCmInv > result.pairingEnergyCmInv
                      ? 'bg-blue-700 dark:bg-blue-500'
                      : 'bg-slate-700 dark:bg-slate-500'
                  }`}
                  style={{ width: `${deltaPct}%` }}
                />
                <div
                  title={`Pairing energy P = ${result.pairingEnergyCmInv.toLocaleString()} cm⁻¹`}
                  className="absolute top-0 bottom-0 w-0.5 bg-rose-600 dark:bg-rose-400"
                  style={{ left: `${pairingPct}%` }}
                />
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="whitespace-nowrap">
                  Red marker: mean pairing energy{' '}
                  <KatexInline tex={`P\\;(${result.pairingEnergyCmInv.toLocaleString()}\\;\\mathrm{cm^{-1}})`} />
                </span>
                <span className="whitespace-nowrap">
                  <KatexInline tex={`\\Delta E = ${result.deltaEv.toFixed(2)}\\,\\mathrm{eV}`} />
                </span>
              </div>
            </div>

            {/* Optical d-d Absorption Spectrum & Complementary Solution Color */}
            <div className="min-h-[9.5rem] rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Optical <KatexInline tex="d\text{–}d" /> Absorption &amp; Complementary Color
                </p>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-700 whitespace-nowrap dark:text-slate-300">
                  <span
                    aria-hidden="true"
                    className="inline-block h-3.5 w-3.5 rounded-sm border border-slate-300 shrink-0 dark:border-slate-600"
                    style={{ backgroundColor: result.swatchHex }}
                  />
                  <span>{result.solutionColorNote}</span>
                </div>
              </div>

              {/* Visible Spectrum Band (280 nm - 980 nm) with Gaussian Absorption Peak */}
              {(() => {
                const minNm = 280;
                const maxNm = 980;
                const clampedPeak = Math.max(minNm + 12, Math.min(maxNm - 12, result.lambdaNm));
                const toX = (nm: number) => ((nm - minNm) / (maxNm - minNm)) * 520;
                const sigma = geometry === 'tetrahedral' ? 42 : 52;
                const amp =
                  result.effectiveSpinState === 'high-spin' && activeMetal.dCount === 5
                    ? 14
                    : geometry === 'tetrahedral'
                      ? 44
                      : 34;
                const pts: string[] = [];
                for (let x = 0; x <= 520; x += 6) {
                  const nm = minNm + (x / 520) * (maxNm - minNm);
                  const val = amp * Math.exp(-0.5 * Math.pow((nm - clampedPeak) / sigma, 2));
                  const y = 52 - val;
                  pts.push(`${x === 0 ? 'M' : 'L'}${x},${y.toFixed(1)}`);
                }
                const visStart = toX(380);
                const visEnd = toX(750);
                const peakX = toX(clampedPeak);

                return (
                  <div>
                    <svg
                      viewBox="0 0 520 62"
                      className="mt-2.5 w-full overflow-visible"
                      role="img"
                      aria-label={`Simulated d-d absorption band centered near ${result.lambdaNm} nm`}
                    >
                      <defs>
                        <linearGradient id="cft-vis-spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stopColor="#7c3aed" />
                          <stop offset="18%" stopColor="#2563eb" />
                          <stop offset="38%" stopColor="#06b6d4" />
                          <stop offset="56%" stopColor="#16a34a" />
                          <stop offset="72%" stopColor="#eab308" />
                          <stop offset="86%" stopColor="#f97316" />
                          <stop offset="100%" stopColor="#dc2626" />
                        </linearGradient>
                      </defs>

                      {/* UV / Visible / Near-IR backdrop */}
                      <rect x="0" y="54" width={visStart} height="6" fill="var(--diagram-border)" rx="1" />
                      <rect
                        x={visStart}
                        y="54"
                        width={visEnd - visStart}
                        height="6"
                        fill="url(#cft-vis-spectrum)"
                        opacity="0.82"
                      />
                      <rect
                        x={visEnd}
                        y="54"
                        width={520 - visEnd}
                        height="6"
                        fill="var(--diagram-border)"
                        rx="1"
                      />

                      {/* Baseline */}
                      <line x1="0" y1="52" x2="520" y2="52" stroke="var(--diagram-border)" strokeWidth="1" />

                      {/* Absorption Gaussian */}
                      <path
                        d={pts.join(' ')}
                        fill="none"
                        stroke="var(--diagram-blue)"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />

                      {/* Peak marker */}
                      <line
                        x1={peakX}
                        y1="52"
                        x2={peakX}
                        y2={52 - amp}
                        stroke="var(--diagram-blue)"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                      <circle cx={peakX} cy={52 - amp} r="3" fill="var(--diagram-blue)" />
                    </svg>
                    <div className="mt-1 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                      <span>
                        UV (&lt;<KatexInline tex="380\;\mathrm{nm}" />)
                      </span>
                      <span>
                        Visible Spectrum (<KatexInline tex="\lambda\;(\mathrm{nm})" />: 380–750)
                      </span>
                      <span>
                        Near-IR (&gt;<KatexInline tex="750\;\mathrm{nm}" />)
                      </span>
                    </div>
                  </div>
                );
              })()}

              <p className="mt-1.5 min-h-[2.25rem] text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={result.selectionRuleNote} />
              </p>
            </div>
          </div>
        </div>

        {/* Dedicated Separate Quantitative Readouts Box (Fixed Card Dimensions) */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex min-h-[6.25rem] flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">CFSE</p>
              <p className="text-lg font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
                <KatexInline
                  tex={`${result.cfseDeltaO.toFixed(2)}\\,\\Delta_o${
                    result.extraPairedCount > 0 ? ` + ${result.extraPairedCount}P` : ''
                  }`}
                />
              </p>
              <p className="text-xs text-slate-500 whitespace-nowrap dark:text-slate-400">
                <KatexInline tex={`${result.cfseKjMol.toFixed(0)}\\,\\mathrm{kJ\\cdot mol^{-1}}`} />
              </p>
            </div>

            <div className="flex min-h-[6.25rem] flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Spin-Only Moment (<KatexInline tex="\mu_{\mathrm{so}}" />)
              </p>
              <p className="font-latex text-lg font-semibold text-blue-700 tabular-nums whitespace-nowrap dark:text-blue-400">
                {result.muEffBohr.toFixed(2)}{' '}
                <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\mu_B" />
                </span>
              </p>
              <p className="text-xs text-slate-500 whitespace-nowrap dark:text-slate-400">
                {result.unpairedCount === 0 ? 'Diamagnetic' : 'Paramagnetic'}
              </p>
            </div>

            <div className="flex min-h-[6.25rem] flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                <KatexInline tex="d" />-Configuration
              </p>
              <p className="text-base font-semibold text-slate-900 whitespace-nowrap dark:text-slate-100">
                <KatexInline tex={result.configTex} />
              </p>
              <p className="text-xs text-slate-500 whitespace-nowrap dark:text-slate-400">
                {result.effectiveSpinState === 'high-spin'
                  ? 'High-Spin'
                  : result.effectiveSpinState === 'low-spin'
                    ? 'Low-Spin'
                    : 'Unique Ground State'}{' '}
                (<KatexInline tex={`S = ${result.spinTotalS.toFixed(1)}`} />)
              </p>
            </div>

            <div className="flex min-h-[6.25rem] flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Splitting (<KatexInline tex={result.splitTex} />) &amp; Color
              </p>
              <p className="font-latex text-lg font-semibold text-slate-900 tabular-nums whitespace-nowrap dark:text-slate-100">
                {result.effectiveSplitCmInv.toLocaleString()}{' '}
                <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\mathrm{cm^{-1}}" />
                </span>
              </p>
              <p className="truncate text-xs text-slate-500 tabular-nums dark:text-slate-400">
                <KatexInline tex={`${result.lambdaNm}\\;\\mathrm{nm}`} /> · {result.solutionColorNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
