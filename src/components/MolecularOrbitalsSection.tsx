import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import {
  DIATOMICS,
  MO_LEVELS,
  computeMoFilling,
  formatFormulaWithChargeTex,
  getLcaoEquationTex,
  type DiatomicSpec,
  type MoLevelId,
} from '../data/molecularOrbitals';
import { KatexInline, KatexProse } from './KatexInline';
import { MoAxialProfile } from './MoAxialProfile';
import { MoEnergyDiagram, type SpMixingMode } from './MoEnergyDiagram';
import { MoRedoxPanel } from './MoRedoxPanel';
import { MoViewer3D } from './MoViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

export function MolecularOrbitalsSection() {
  const [selectedId, setSelectedId] = useState<string>('o2');
  const [charge, setCharge] = useState<number>(0);
  const [selectedMoId, setSelectedMoId] = useState<MoLevelId>('pi2px_star');
  const [spMixingMode, setSpMixingMode] = useState<SpMixingMode>('auto');
  const [bondDistance, setBondDistance] = useState<number>(2.2);

  const diatomic: DiatomicSpec = useMemo(
    () => DIATOMICS.find((d) => d.id === selectedId) ?? DIATOMICS[5],
    [selectedId]
  );

  const spOverride = spMixingMode === 'auto' ? null : spMixingMode === 'on';

  const filling = useMemo(
    () => computeMoFilling(diatomic, charge, spOverride),
    [diatomic, charge, spOverride]
  );
  const selectedMo = MO_LEVELS[selectedMoId];
  const lcaoTex = useMemo(
    () => getLcaoEquationTex(diatomic, selectedMo),
    [diatomic, selectedMo]
  );

  const handleSelectDiatomic = (d: DiatomicSpec) => {
    setSelectedId(d.id);
    setCharge(0);
    setSpMixingMode('auto');
    const nextFilling = computeMoFilling(d, 0, null);
    setSelectedMoId(nextFilling.homoLevelId);
  };

  const formulaWithChargeTex = formatFormulaWithChargeTex(diatomic.formulaTex, charge);

  const bondOrderTex = `\\mathrm{BO} = \\dfrac{${filling.bondingElectrons} - ${filling.antibondingElectrons}}{2} = ${Number.isInteger(filling.bondOrder) ? filling.bondOrder : filling.bondOrder.toFixed(1)}`;

  return (
    <section id="molecular-orbitals" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="molecular-orbitals" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Diatomic Molecular Orbitals
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Explore linear combinations of atomic orbitals (<KatexInline tex="\mathrm{LCAO}" />),
              <KatexInline tex="2s\text{–}2p" /> mixing, axial wavefunction overlap, frontier{' '}
              <KatexInline tex="\mathrm{HOMO/LUMO}" /> symmetry, and redox bond trends.
            </p>
          </div>

          {/* Charge Selector */}
          <div className="flex flex-col gap-1 self-start sm:self-auto sm:min-w-[160px]">
            <label htmlFor="mo-charge-select" className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              Species Charge
            </label>
            <select
              id="mo-charge-select"
              value={charge}
              onChange={(e) => setCharge(Number(e.target.value))}
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-semibold text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            >
              {[-2, -1, 0, 1, 2].map((c) => (
                <option key={c} value={c}>
                  {c === 0 ? 'Neutral (0)' : c > 0 ? `Cation (+${c})` : `Anion (${c})`}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Diatomic Molecules Selector */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor="mo-diatomic-select" className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Diatomic Species:
            </label>
            <select
              id="mo-diatomic-select"
              value={diatomic.id}
              onChange={(e) => {
                const target = DIATOMICS.find((d) => d.id === e.target.value);
                if (target) handleSelectDiatomic(target);
              }}
              className="min-w-[230px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {DIATOMICS.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>
          <span className="text-xs text-slate-600 dark:text-slate-300">
            <KatexInline tex={formulaWithChargeTex} />
          </span>
        </div>

        {/* Main Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Summary Metrics, MO Energy Diagram, LCAO Wavefunction */}
          <div className="flex flex-col gap-5 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {diatomic.name} {diatomic.heteronuclear ? '(Heteronuclear)' : '(Homonuclear)'}
                </p>
                <p className="mt-0.5 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={formulaWithChargeTex} />
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Valence Electrons</p>
                <p className="mt-0.5 font-latex text-2xl font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {filling.totalValenceElectrons}{' '}
                  <KatexInline tex="e^-" className="text-base font-normal text-slate-600 dark:text-slate-400" />
                </p>
              </div>
            </div>

            {/* Key MO Readout Cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Bond Order</p>
                <div className="mt-1 text-xs font-semibold text-slate-900 dark:text-slate-100">
                  <KatexInline tex={bondOrderTex} />
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Magnetism</p>
                <p
                  className={`mt-1 text-sm font-semibold ${
                    filling.unpairedElectrons > 0
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                  }`}
                >
                  {filling.unpairedElectrons > 0 ? 'Paramagnetic' : 'Diamagnetic'}
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Unpaired Spins</p>
                <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {filling.unpairedElectrons}{' '}
                  <KatexInline tex="e^-" className="text-xs font-normal text-slate-500 dark:text-slate-400" />
                </p>
              </div>
            </div>

            {/* MO Electron Configuration */}
            <div className="rounded-lg border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-950">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                Valence MO Configuration
              </p>
              <div className="mt-1 text-sm leading-relaxed text-slate-900 dark:text-slate-100">
                <KatexInline tex={filling.configTex} />
              </div>
            </div>

            {/* Interactive MO Energy Diagram */}
            <MoEnergyDiagram
              diatomic={diatomic}
              filling={filling}
              selectedMoId={selectedMoId}
              onSelectMo={setSelectedMoId}
              spMixingMode={spMixingMode}
              onChangeSpMixingMode={setSpMixingMode}
            />

            {/* Selected MO LCAO Equation Card (no scrollbars, uses \dfrac) */}
            <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
              <div>
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  Selected Orbital LCAO Wavefunction
                </p>
                <div className="mt-1.5 text-[13px] leading-relaxed text-slate-900 sm:text-sm dark:text-slate-100">
                  <KatexInline tex={lcaoTex} />
                </div>
              </div>
              <div className="border-t border-slate-100 pt-2 dark:border-slate-800">
                <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Nodal Structure</p>
                <div className="mt-1 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  <KatexInline tex={selectedMo.nodalDescTex} />
                </div>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              <KatexProse text={diatomic.summary} />
            </p>
          </div>

          {/* Right Column: 3D LCAO Isosurface Viewer + Axial Profile */}
          <div className="lg:col-span-6">
            <Viewer3DErrorBoundary viewerName="3D molecular orbital viewer" resetKey={diatomic.id}>
              <MoViewer3D
                diatomic={diatomic}
                moLevel={selectedMo}
                halfBond={bondDistance / 2}
              />
            </Viewer3DErrorBoundary>

            <MoAxialProfile
              diatomic={diatomic}
              moLevel={selectedMo}
              bondDistance={bondDistance}
              onChangeBondDistance={setBondDistance}
            />
          </div>
        </div>

        {/* Lower Analytical Band: Redox Ionization Series & Frontier Symmetry */}
        <MoRedoxPanel
          diatomic={diatomic}
          activeCharge={charge}
          activeFilling={filling}
          selectedMo={selectedMo}
          onSelectCharge={setCharge}
        />
      </div>
    </section>
  );
}

