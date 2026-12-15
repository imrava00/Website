import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { Minus, Plus } from 'lucide-react';
import {
  ATOMS,
  SIMPLE_MOLECULES,
  VSEPR_SPECS,
  findVseprSpec,
  getAngleControlSpec,
  type SimpleMoleculePreset,
  type VseprClassId,
} from '../data/vsepr';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexSelect } from './LatexSelect';
import { VseprAnalyzerPanel } from './VseprAnalyzerPanel';
import { VseprViewer3D, type VseprBondSite } from './VseprViewer3D';
import { Viewer3DErrorBoundary } from './ErrorBoundary';

export function VseprWorkbench() {
  const [selectedPresetId, setSelectedPresetId] = useState<string | null>('h2o');
  const [bondingPairs, setBondingPairs] = useState<number>(2);
  const [lonePairs, setLonePairs] = useState<number>(2);
  const [snFilter, setSnFilter] = useState<number | 'all'>('all');
  const [customAngle, setCustomAngle] = useState<number | null>(null);

  const activePreset: SimpleMoleculePreset | null = useMemo(
    () => SIMPLE_MOLECULES.find((m) => m.id === selectedPresetId) ?? null,
    [selectedPresetId]
  );

  const activeSpec = useMemo(() => {
    if (activePreset) return VSEPR_SPECS[activePreset.vseprId];
    return findVseprSpec(bondingPairs, lonePairs) ?? VSEPR_SPECS.AX4;
  }, [activePreset, bondingPairs, lonePairs]);

  const angleControl = useMemo(
    () => getAngleControlSpec(activeSpec.id, activePreset?.angleDegrees),
    [activeSpec.id, activePreset]
  );
  const liveAngle = customAngle ?? angleControl.defaultAngle;

  const handleSelectPreset = (mol: SimpleMoleculePreset) => {
    const spec = VSEPR_SPECS[mol.vseprId];
    setSelectedPresetId(mol.id);
    setBondingPairs(spec.bondingPairs);
    setLonePairs(spec.lonePairs);
    setCustomAngle(null);
  };

  const handleAdjustPairs = (nextBonding: number, nextLone: number) => {
    const found = findVseprSpec(nextBonding, nextLone);
    if (!found) return;
    setSelectedPresetId(null);
    setBondingPairs(nextBonding);
    setLonePairs(nextLone);
    setCustomAngle(null);
  };

  const handleSelectVseprClass = (vseprId: VseprClassId) => {
    const spec = VSEPR_SPECS[vseprId];
    setSelectedPresetId(null);
    setBondingPairs(spec.bondingPairs);
    setLonePairs(spec.lonePairs);
    setCustomAngle(null);
  };

  const visibleMolecules = useMemo(() => {
    if (snFilter === 'all') return SIMPLE_MOLECULES;
    return SIMPLE_MOLECULES.filter(
      (m) => VSEPR_SPECS[m.vseprId].stericNumber === snFilter
    );
  }, [snFilter]);

  const viewerConfig = useMemo(() => {
    if (activePreset) {
      return {
        vseprId: activePreset.vseprId,
        centralAtom: activePreset.centralAtom,
        outerBonds: activePreset.outerAtoms,
        angleDegrees: activePreset.angleDegrees,
        formulaTex: activePreset.formulaTex,
        formulaAriaLabel: activePreset.formula,
      };
    }
    const genericBonds: VseprBondSite[] = Array.from(
      { length: activeSpec.bondingPairs },
      () => ({ atom: ATOMS.F, bondOrder: 1 })
    );
    return {
      vseprId: activeSpec.id,
      centralAtom: ATOMS.C,
      outerBonds: genericBonds,
      angleDegrees: undefined,
      formulaTex: activeSpec.notationTex,
      formulaAriaLabel: activeSpec.notation,
    };
  }, [activePreset, activeSpec]);

  const canAddBond = findVseprSpec(bondingPairs + 1, lonePairs) !== null;
  const canSubBond = findVseprSpec(bondingPairs - 1, lonePairs) !== null;
  const canAddLone = findVseprSpec(bondingPairs, lonePairs + 1) !== null;
  const canSubLone = findVseprSpec(bondingPairs, lonePairs - 1) !== null;

  return (
    <section id="vsepr-explorer" className="border-b border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="molecular-geometry" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              VSEPR Molecular Geometry &amp; 3D Structure
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Explore simple molecules and steric classes from linear (
              <KatexInline tex="\mathrm{AX}_2" />) to octahedral (<KatexInline tex="\mathrm{AX}_6" />
              ), comparing electron-domain arrangements, orbital hybridization, lone-pair repulsion,
              and molecular polarity.
            </p>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <label htmlFor="vsepr-sn-filter" className="text-xs font-medium text-slate-600 whitespace-nowrap dark:text-slate-400">
              Steric Number
            </label>
            <LatexSelect
              id="vsepr-sn-filter"
              ariaLabel="Filter molecules by steric number"
              compact
              className="min-w-[165px]"
              value={String(snFilter)}
              onChange={(v) => setSnFilter(v === 'all' ? 'all' : Number(v))}
              options={[
                { value: 'all', label: 'All Steric Numbers' },
                ...[2, 3, 4, 5, 6].map((sn) => ({
                  value: String(sn),
                  label: <KatexInline tex={`\\mathrm{SN} = ${sn}`} />,
                })),
              ]}
            />
          </div>
        </div>

        {/* Simple Molecule Presets Dropdown */}
        <div className="mt-6 flex flex-col gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900">
          <label
            htmlFor="vsepr-molecule-select"
            className="text-xs font-semibold text-slate-700 whitespace-nowrap dark:text-slate-200"
          >
            Select Molecule Preset
          </label>
          <select
            id="vsepr-molecule-select"
            value={
              activePreset && visibleMolecules.some((m) => m.id === activePreset.id)
                ? activePreset.id
                : '__custom__'
            }
            onChange={(e) => {
              const mol = SIMPLE_MOLECULES.find((m) => m.id === e.target.value);
              if (mol) handleSelectPreset(mol);
            }}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:max-w-md sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {(!activePreset || !visibleMolecules.some((m) => m.id === activePreset.id)) && (
              <option value="__custom__" disabled>
                {activePreset
                  ? `${activePreset.name} (outside filter)`
                  : 'Custom VSEPR Class'}
              </option>
            )}
            {visibleMolecules.map((mol) => (
              <option key={mol.id} value={mol.id}>
                {mol.name}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: VSEPR Analysis & Domain Controls */}
          <div className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="space-y-5">
              {/* Active Molecule / Model Header */}
              <div className="flex items-start justify-between gap-3 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {activePreset ? activePreset.name : 'Custom VSEPR Model'}
                  </p>
                  <p className="mt-0.5 text-2xl font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline
                      tex={activePreset ? activePreset.formulaTex : activeSpec.notationTex}
                    />
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">VSEPR Class</p>
                  <p className="mt-0.5 text-xl font-semibold text-blue-700 dark:text-blue-400">
                    <KatexInline tex={activeSpec.notationTex} />{' '}
                    <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      (<KatexInline tex={`\\mathrm{SN} = ${activeSpec.stericNumber}`} />)
                    </span>
                  </p>
                </div>
              </div>

              {/* Electron vs Molecular Geometry */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Molecular Geometry</p>
                  <p className="mt-1 font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                    {activeSpec.molecularGeometry}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Electron Geometry</p>
                  <p className="mt-1 font-serif text-base font-semibold text-slate-900 dark:text-slate-100">
                    {activeSpec.electronGeometry}
                  </p>
                </div>
              </div>

              {/* Angles, Hybridization, Point Group */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {activePreset ? 'Exp. Angle' : 'Ideal Angle'}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <KatexInline
                      tex={
                        activePreset
                          ? activePreset.experimentalAngleTex
                          : activeSpec.idealAngleTex
                      }
                    />
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Hybridization</p>
                  <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex={activeSpec.hybridizationTex} />
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-950">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">Symmetry</p>
                  <p className="mt-1 text-base font-semibold text-slate-900 dark:text-slate-100">
                    <KatexInline tex={activeSpec.pointGroupTex} />
                  </p>
                </div>
              </div>

              {/* Polarity & Valence Breakdown */}
              {activePreset && (
                <div className="space-y-2 rounded-lg border border-slate-200 bg-white p-3.5 text-xs dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">Dipole Polarity</span>
                    <span
                      className={`font-semibold ${
                        activePreset.polar
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {activePreset.polar ? 'Polar' : 'Nonpolar'}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400">
                    <KatexProse text={activePreset.polarityNote} />
                  </p>
                  <p className="border-t border-slate-100 pt-2 text-slate-700 dark:border-slate-800 dark:text-slate-300">
                    <KatexProse text={activePreset.valenceBreakdown} />
                  </p>
                </div>
              )}

              {/* Interactive Bonding Pairs / Lone Pairs Stepper */}
              <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    Adjust Electron Domains (<KatexInline tex="\mathrm{AX}_m\mathrm{E}_n" />)
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    <KatexInline tex={`\\mathrm{SN} = ${activeSpec.stericNumber}`} />
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Bonds (<KatexInline tex="\mathrm{X}" />)
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAdjustPairs(bondingPairs - 1, lonePairs)}
                        disabled={!canSubBond}
                        aria-label="Decrease bonding pairs"
                        className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="w-4 text-center font-latex text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {activeSpec.bondingPairs}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdjustPairs(bondingPairs + 1, lonePairs)}
                        disabled={!canAddBond}
                        aria-label="Increase bonding pairs"
                        className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 dark:border-slate-800 dark:bg-slate-900">
                    <span className="text-xs font-medium text-slate-700 dark:text-slate-300">
                      Lone Pairs (<KatexInline tex="\mathrm{E}" />)
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleAdjustPairs(bondingPairs, lonePairs - 1)}
                        disabled={!canSubLone}
                        aria-label="Decrease lone pairs"
                        className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="w-4 text-center font-latex text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {activeSpec.lonePairs}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAdjustPairs(bondingPairs, lonePairs + 1)}
                        disabled={!canAddLone}
                        aria-label="Increase lone pairs"
                        className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Direct VSEPR class dropdown */}
                <div className="pt-1">
                  <label
                    htmlFor="vsepr-class-select"
                    className="mb-1 block text-[11px] font-medium text-slate-600 dark:text-slate-400"
                  >
                    VSEPR Class
                  </label>
                  <LatexSelect
                    id="vsepr-class-select"
                    ariaLabel="Select VSEPR geometry class"
                    compact
                    value={activeSpec.id}
                    onChange={(val) => handleSelectVseprClass(val as VseprClassId)}
                    options={(Object.keys(VSEPR_SPECS) as VseprClassId[]).map((vId) => {
                      const spec = VSEPR_SPECS[vId];
                      return {
                        value: vId,
                        label: (
                          <span className="flex items-center gap-1.5">
                            <KatexInline tex={spec.notationTex} className="font-semibold" />
                            <span>{spec.molecularGeometry}</span>
                            <span className="text-slate-500 dark:text-slate-400">
                              (<KatexInline tex={`\\mathrm{SN} = ${spec.stericNumber}`} />)
                            </span>
                          </span>
                        ),
                      };
                    })}
                  />
                </div>
              </div>
            </div>

            <p className="border-t border-slate-200 pt-3 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <KatexProse text={activePreset ? activePreset.note : activeSpec.description} />
            </p>
          </div>

          {/* Right: 3D VSEPR Molecular Structure Viewer */}
          <div className="lg:col-span-7">
            <Viewer3DErrorBoundary viewerName="3D VSEPR geometry viewer" resetKey={viewerConfig.vseprId}>
              <VseprViewer3D
                vseprId={viewerConfig.vseprId}
                centralAtom={viewerConfig.centralAtom}
                outerBonds={viewerConfig.outerBonds}
                angleDegrees={angleControl.adjustable ? liveAngle : viewerConfig.angleDegrees}
                formulaTex={viewerConfig.formulaTex}
                formulaAriaLabel={viewerConfig.formulaAriaLabel}
              />
            </Viewer3DErrorBoundary>
          </div>
        </div>

        {/* Bond Angle Deformation, Dipole Vector & Coulson Hybridization Explorer */}
        <VseprAnalyzerPanel
          vseprId={viewerConfig.vseprId}
          centralAtom={viewerConfig.centralAtom}
          outerBonds={viewerConfig.outerBonds}
          liveAngle={liveAngle}
          defaultAngle={angleControl.defaultAngle}
          onChangeAngle={(ang) => setCustomAngle(ang)}
          onResetAngle={() => setCustomAngle(null)}
          onSelectPreset={handleSelectPreset}
          activePresetId={activePreset?.id ?? null}
        />
      </div>
    </section>
  );
}
