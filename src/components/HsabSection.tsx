import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { AlertTriangle, CheckCircle2, GitCompareArrows } from 'lucide-react';
import {
  LEWIS_ACIDS,
  LEWIS_BASES,
  analyzeAcidBasePair,
  type HsabClass,
  type HsabSpecies,
} from '../data/hsab';
import { HsabCompetitionPanel } from './HsabCompetitionPanel';
import { HsabInteractionDiagram } from './HsabInteractionDiagram';
import { KatexInline, KatexProse } from './KatexInline';

type FilterClass = 'all' | HsabClass;

const CLASS_LABEL: Record<HsabClass, string> = {
  hard: 'Hard',
  borderline: 'Borderline',
  soft: 'Soft',
};

const CLASS_BADGE_STYLE: Record<HsabClass, string> = {
  hard: 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300',
  borderline: 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-300',
  soft: 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/60 dark:text-rose-300',
};

const CLASS_ACTIVE_CARD: Record<HsabClass, string> = {
  hard: 'border-blue-700 bg-blue-50/70 ring-1 ring-blue-700/20 dark:border-blue-500 dark:bg-blue-950/45 dark:ring-blue-500/30',
  borderline: 'border-amber-600 bg-amber-50/70 ring-1 ring-amber-600/20 dark:border-amber-500 dark:bg-amber-950/45 dark:ring-amber-500/30',
  soft: 'border-rose-700 bg-rose-50/70 ring-1 ring-rose-700/20 dark:border-rose-500 dark:bg-rose-950/45 dark:ring-rose-500/30',
};

const CLASS_TEXT_COLOR: Record<HsabClass, string> = {
  hard: 'text-blue-700 dark:text-blue-400',
  borderline: 'text-amber-700 dark:text-amber-400',
  soft: 'text-rose-700 dark:text-rose-400',
};

export function HsabSection() {
  const [filterClass, setFilterClass] = useState<FilterClass>('all');
  const [selectedAcidId, setSelectedAcidId] = useState<string>('pd_2plus');
  const [selectedBaseId, setSelectedBaseId] = useState<string>('pph3');

  const filteredAcids = useMemo(
    () =>
      filterClass === 'all'
        ? LEWIS_ACIDS
        : LEWIS_ACIDS.filter((item) => item.hsabClass === filterClass),
    [filterClass]
  );

  const filteredBases = useMemo(
    () =>
      filterClass === 'all'
        ? LEWIS_BASES
        : LEWIS_BASES.filter((item) => item.hsabClass === filterClass),
    [filterClass]
  );

  const activeAcid: HsabSpecies = useMemo(
    () => LEWIS_ACIDS.find((a) => a.id === selectedAcidId) ?? LEWIS_ACIDS[0],
    [selectedAcidId]
  );

  const activeBase: HsabSpecies = useMemo(
    () => LEWIS_BASES.find((b) => b.id === selectedBaseId) ?? LEWIS_BASES[0],
    [selectedBaseId]
  );

  const analysis = useMemo(
    () => analyzeAcidBasePair(activeAcid, activeBase),
    [activeAcid, activeBase]
  );

  const handleFilterChange = (next: FilterClass) => {
    setFilterClass(next);
    if (next !== 'all') {
      const nextAcid = LEWIS_ACIDS.find((a) => a.hsabClass === next);
      const nextBase = LEWIS_BASES.find((b) => b.hsabClass === next);
      if (nextAcid && activeAcid.hsabClass !== next) setSelectedAcidId(nextAcid.id);
      if (nextBase && activeBase.hsabClass !== next) setSelectedBaseId(nextBase.id);
    }
  };

  const verdictStyle =
    analysis.verdict === 'hard-hard'
      ? 'border-blue-200 bg-blue-50 text-blue-950 dark:border-blue-800 dark:bg-blue-950/45 dark:text-blue-100'
      : analysis.verdict === 'soft-soft'
        ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/45 dark:text-emerald-100'
        : analysis.verdict === 'mismatch'
          ? 'border-rose-200 bg-rose-50 text-rose-950 dark:border-rose-800 dark:bg-rose-950/45 dark:text-rose-100'
          : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/45 dark:text-amber-100';

  const VerdictIcon =
    analysis.verdict === 'mismatch'
      ? AlertTriangle
      : analysis.verdict === 'borderline'
        ? GitCompareArrows
        : CheckCircle2;

  return (
    <section id="hsab" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="hsab" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Hard and Soft Acids &amp; Bases
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Evaluate Lewis acid–base complementarity using Parr–Pearson chemical hardness,
              softness, and Klopman–Salem charge- versus frontier-orbital control.
            </p>
          </div>

          {/* Class Filter Tabs */}
          <div
            role="group"
            aria-label="Filter species by HSAB classification"
            className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-50 p-1 sm:self-auto dark:border-slate-800 dark:bg-slate-900"
          >
            {(['all', 'hard', 'borderline', 'soft'] as const).map((cls) => {
              const active = filterClass === cls;
              return (
                <button
                  key={cls}
                  type="button"
                  onClick={() => handleFilterChange(cls)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-blue-600 dark:text-white'
                      : 'text-slate-600 hover:bg-white hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                  }`}
                >
                  {cls === 'all' ? 'All Classes' : CLASS_LABEL[cls]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Workbench */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Clickable Lewis Acid & Lewis Base Grids */}
          <div className="flex flex-col gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            {/* Lewis Acid Card Selector */}
            <div>
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  1. Select Lewis Acid (Electron Acceptor)
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {filteredAcids.length} species
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {filteredAcids.map((acid) => {
                  const isSelected = acid.id === activeAcid.id;
                  return (
                    <button
                      key={acid.id}
                      type="button"
                      onClick={() => setSelectedAcidId(acid.id)}
                      aria-pressed={isSelected}
                      className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? CLASS_ACTIVE_CARD[acid.hsabClass]
                          : 'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          <KatexInline tex={acid.formulaTex} />
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${CLASS_BADGE_STYLE[acid.hsabClass]}`}
                        >
                          {CLASS_LABEL[acid.hsabClass]}
                        </span>
                      </div>
                      <span className="mt-1 truncate w-full text-[11px] font-medium text-slate-700 dark:text-slate-300">
                        {acid.name}
                      </span>
                      <span className="mt-0.5 text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                        <KatexInline tex={`\\eta = ${acid.etaEv.toFixed(1)}\\;\\mathrm{eV}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Acid Profile */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={activeAcid.formulaTex} /> ({activeAcid.name})
                </p>
                <span className={`font-medium ${CLASS_TEXT_COLOR[activeAcid.hsabClass]}`}>
                  {CLASS_LABEL[activeAcid.hsabClass]} Acid
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={activeAcid.description} />
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>
                  LUMO: <KatexInline tex={activeAcid.frontierOrbitalTex} />
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <KatexInline tex={activeAcid.characteristicTex} />
                </span>
              </div>
            </div>

            {/* Lewis Base Card Selector */}
            <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  2. Select Lewis Base (Electron Donor)
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {filteredBases.length} species
                </span>
              </div>
              <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2">
                {filteredBases.map((base) => {
                  const isSelected = base.id === activeBase.id;
                  return (
                    <button
                      key={base.id}
                      type="button"
                      onClick={() => setSelectedBaseId(base.id)}
                      aria-pressed={isSelected}
                      className={`flex flex-col items-start rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? CLASS_ACTIVE_CARD[base.hsabClass]
                          : 'border-slate-200 bg-white hover:border-slate-400 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-600'
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                          <KatexInline tex={base.formulaTex} />
                        </span>
                        <span
                          className={`rounded border px-1.5 py-0.5 text-[10px] font-medium ${CLASS_BADGE_STYLE[base.hsabClass]}`}
                        >
                          {CLASS_LABEL[base.hsabClass]}
                        </span>
                      </div>
                      <span className="mt-1 truncate w-full text-[11px] font-medium text-slate-700 dark:text-slate-300">
                        {base.name}
                      </span>
                      <span className="mt-0.5 text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                        <KatexInline tex={`\\eta = ${base.etaEv.toFixed(1)}\\;\\mathrm{eV}`} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Base Profile */}
            <div className="rounded-xl border border-slate-200 bg-white p-4 text-xs dark:border-slate-800 dark:bg-slate-950">
              <div className="flex items-baseline justify-between gap-2">
                <p className="font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={activeBase.formulaTex} /> ({activeBase.name})
                </p>
                <span className={`font-medium ${CLASS_TEXT_COLOR[activeBase.hsabClass]}`}>
                  {CLASS_LABEL[activeBase.hsabClass]} Base
                </span>
              </div>
              <p className="mt-1.5 leading-relaxed text-slate-600 dark:text-slate-400">
                <KatexProse text={activeBase.description} />
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-slate-100 pt-2 text-[11px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <span>
                  HOMO: <KatexInline tex={activeBase.frontierOrbitalTex} />
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <KatexInline tex={activeBase.characteristicTex} />
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Live Klopman-Salem & Pearson Pairing Analyzer */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            {/* Pairing Verdict Card */}
            <div className={`rounded-xl border p-5 ${verdictStyle}`}>
              <div className="flex items-start gap-3">
                <VerdictIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium opacity-80">{analysis.controlRegime}</p>
                  <h3 className="mt-0.5 text-lg font-semibold">{analysis.verdictLabel}</h3>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed">
                <KatexProse text={analysis.summaryText} />
              </p>
              <p className="mt-2 text-xs leading-relaxed opacity-90">
                <KatexProse text={analysis.mechanisticNote} />
              </p>
            </div>

            {/* SVG Frontier Orbital & Charge/Orbital Diagram */}
            <HsabInteractionDiagram
              acid={activeAcid}
              base={activeBase}
              analysis={analysis}
            />

            {/* Governing Equations (below Frontier Orbital & Perturbation Schematic) */}
            <div className="grid grid-cols-1 gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-12 dark:border-slate-800 dark:bg-slate-900">
              <div className="sm:col-span-7 sm:border-r sm:border-slate-200 sm:pr-4 dark:sm:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Klopman–Salem Perturbation Equation
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex="\Delta E_{\mathrm{int}} = -\dfrac{q_A q_B}{\varepsilon R_{AB}} + \dfrac{2\,(c_A c_B \beta)^2}{E_{\mathrm{HOMO}, B} - E_{\mathrm{LUMO}, A}}" />
                </div>
              </div>

              <div className="border-t border-slate-200 pt-3 sm:col-span-5 sm:border-t-0 sm:pt-0 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Charge Transfer Equation
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex="\Delta N = \dfrac{\chi_A - \chi_B}{2(\eta_A + \eta_B)}" />
                </div>
              </div>
            </div>

            {/* Quantitative Parr-Pearson Descriptor Comparison */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Acid Hardness (<KatexInline tex="\eta_A" />)
                </p>
                <p className="mt-1 font-latex text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {activeAcid.etaEv.toFixed(1)}{' '}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{eV}" />
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  <KatexInline tex={`S_A = ${activeAcid.softnessEvInv.toFixed(3)}\\;\\mathrm{eV^{-1}}`} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Base Hardness (<KatexInline tex="\eta_B" />)
                </p>
                <p className="mt-1 font-latex text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {activeBase.etaEv.toFixed(1)}{' '}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="\mathrm{eV}" />
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                  <KatexInline tex={`S_B = ${activeBase.softnessEvInv.toFixed(3)}\\;\\mathrm{eV^{-1}}`} />
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Electronegativity (<KatexInline tex="\chi_A / \chi_B" />)
                </p>
                <p className="mt-1 font-latex text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {activeAcid.chiEv.toFixed(1)} / {activeBase.chiEv.toFixed(1)}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\mathrm{eV}" /> (Mulliken scale)
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  Charge Transfer (<KatexInline tex="\Delta N" />)
                </p>
                <p className="mt-1 font-latex text-lg font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {analysis.deltaN >= 0 ? '+' : ''}
                  {analysis.deltaN.toFixed(3)}{' '}
                  <span className="font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                    <KatexInline tex="e^-" />
                  </span>
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  <KatexInline tex="\text{Base} \to \text{Acid}" /> electron flow
                </p>
              </div>
            </div>

            {/* Interactive Competitive Partner Ranking & Displacement */}
            <HsabCompetitionPanel
              activeAcid={activeAcid}
              activeBase={activeBase}
              onSelectAcid={(id) => {
                setFilterClass('all');
                setSelectedAcidId(id);
              }}
              onSelectBase={(id) => {
                setFilterClass('all');
                setSelectedBaseId(id);
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
