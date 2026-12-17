import { useEffect, useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Pause,
  Play,
  RotateCcw,
  Sigma,
} from 'lucide-react';
import {
  balanceEquationLinearAlgebra,
  formatFracPlain,
  formatFracTex,
} from '../utils/equationBalancer';
import { KatexInline } from './KatexInline';
import { LatexSelect } from './LatexSelect';

interface EquationPreset {
  id: string;
  label: string;
  labelTex: string;
  category: string;
  equation: string;
  note: string;
  defaultWeights?: number[];
}

const PRESETS: EquationPreset[] = [
  {
    id: 'kmno4-hcl',
    label: 'KMnO₄ + HCl',
    labelTex: '\\mathrm{KMnO_4} + \\mathrm{HCl}',
    category: 'Olympiad Redox',
    equation: 'KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O',
    note: '6 species, 5 conservation rows (rank 5, nullity 1).',
  },
  {
    id: 'cu-hno3',
    label: 'Cu + HNO₃',
    labelTex: '\\mathrm{Cu} + \\mathrm{HNO_3}',
    category: 'Oxidation-Reduction',
    equation: 'Cu + HNO3 -> Cu(NO3)2 + NO + H2O',
    note: 'Nested nitrate brackets and nitrogen disproportionation.',
  },
  {
    id: 'dichromate-ionic',
    label: 'Cr₂O₇²⁻ + Fe²⁺',
    labelTex: '\\mathrm{Cr_2O_7^{2-}} + \\mathrm{Fe^{2+}}',
    category: 'Ionic Charge Balance',
    equation: 'Cr2O7^2- + Fe^2+ + H+ -> Cr^3+ + Fe^3+ + H2O',
    note: 'Includes net ionic charge conservation row in matrix A.',
  },
  {
    id: 'ferrocyanide-permanganate',
    label: '[Fe(CN)₆]⁴⁻ + MnO₄⁻',
    labelTex: '[\\mathrm{Fe(CN)_6}]^{4-} + \\mathrm{MnO_4^-}',
    category: 'Complex Coordination',
    equation: '[Fe(CN)6]^4- + MnO4- + H+ -> Fe^3+ + CO2 + NO3- + Mn^2+ + H2O',
    note: '8 species, 6x8 matrix solved cleanly via exact RREF.',
  },
  {
    id: 'photosynthesis',
    label: 'Photosynthesis',
    labelTex: '\\text{Photosynthesis}',
    category: 'Organic Stoichiometry',
    equation: 'CO2 + H2O -> C6H12O6 + O2',
    note: '4x4 rank-3 linear homogeneous system.',
  },
  {
    id: 'nullity-two',
    label: 'KMnO₄ + H₂O₂ (Nullity 2)',
    labelTex: '\\mathrm{KMnO_4} + \\mathrm{H_2O_2}\\;(\\text{Nullity }2)',
    category: '2D Null Space',
    equation: 'KMnO4 + H2O2 + H2SO4 -> K2SO4 + MnSO4 + O2 + H2O',
    note: 'Two independent pathways: redox + H2O2 disproportionation.',
    defaultWeights: [5, 8, 1],
  },
];

export function EquationBalancerSection() {
  const [equationInput, setEquationInput] = useState<string>(PRESETS[0].equation);
  const [freeWeights, setFreeWeights] = useState<number[]>([1, 1, 1]);
  const [showRref, setShowRref] = useState<boolean>(true);
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const parsed = useMemo(() => {
    try {
      const result = balanceEquationLinearAlgebra(equationInput, freeWeights);
      return { result, error: null as string | null };
    } catch (err) {
      return {
        result: null,
        error: err instanceof Error ? err.message : 'Unable to parse chemical equation.',
      };
    }
  }, [equationInput, freeWeights]);

  const totalSteps = parsed.result?.rrefSteps.length ?? 0;
  const clampedStepIndex = Math.min(activeStepIndex, totalSteps);

  useEffect(() => {
    if (!isPlaying || !parsed.result) return;
    if (clampedStepIndex >= totalSteps) {
      setIsPlaying(false);
      return;
    }
    const timeoutId = window.setTimeout(() => {
      setActiveStepIndex((prev) => Math.min(totalSteps, prev + 1));
    }, 1050);
    return () => window.clearTimeout(timeoutId);
  }, [isPlaying, clampedStepIndex, totalSteps, parsed.result]);

  const updateEquation = (nextEq: string, nextWeights?: number[]) => {
    setEquationInput(nextEq);
    setFreeWeights(nextWeights ?? [1, 1, 1]);
    setActiveStepIndex(0);
    setIsPlaying(false);
  };

  const activePreset = PRESETS.find((p) => p.equation.trim() === equationInput.trim());

  const handleCopyPlain = async () => {
    if (!parsed.result?.balancedEquationPlain) return;
    try {
      await navigator.clipboard.writeText(parsed.result.balancedEquationPlain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard restricted in iframe; ignore silently
    }
  };

  const result = parsed.result;
  const allSpecies = result ? [...result.reactants, ...result.products] : [];

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="border-b border-slate-200 pb-6 dark:border-slate-800">
        <ToolChapterKicker toolId="equation-balancer" />
        <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
          Chemical Equation Balancer
        </h1>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
          Solve arbitrary molecular, coordination, and ionic equations by expressing atom and
          charge conservation as a homogeneous linear system{' '}
          <KatexInline tex="A\mathbf{x} = \mathbf{0}" />, reducing <KatexInline tex="A" /> to
          exact rational Reduced Row Echelon Form (RREF), and scaling the basis of{' '}
          <KatexInline tex="\ker(A)" />.
        </p>
      </div>

      {/* Main Two-Zone Workbench */}
      <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Input & Presets Column */}
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 lg:col-span-4">
          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="eq-input" className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Unbalanced Chemical Equation
              </label>
              <button
                type="button"
                onClick={() => updateEquation(PRESETS[0].equation)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            </div>
            <textarea
              id="eq-input"
              rows={3}
              value={equationInput}
              onChange={(e) => {
                setEquationInput(e.target.value);
                setFreeWeights([1, 1, 1]);
                setActiveStepIndex(0);
                setIsPlaying(false);
              }}
              spellCheck={false}
              placeholder="e.g. KMnO4 + HCl -> KCl + MnCl2 + Cl2 + H2O"
              className="mt-2 w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 font-mono text-xs text-slate-900 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:bg-slate-950"
            />
            <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
              Supports parentheses <span className="font-mono">Cu(NO3)2</span>, coordination
              brackets <span className="font-mono">[Fe(CN)6]^4-</span>, ionic charges{' '}
              <span className="font-mono">Cr2O7^2-</span>, <span className="font-mono">H+</span>,
              and hydrates <span className="font-mono">CuSO4·5H2O</span>.
            </p>
          </div>

          {parsed.error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2.5 text-xs text-rose-800 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-200">
              {parsed.error}
            </div>
          )}

          {/* Presets */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <label htmlFor="eq-preset-select" className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
              Example Reaction Systems
            </label>
            <LatexSelect
              id="eq-preset-select"
              ariaLabel="Example Reaction Systems"
              value={activePreset?.id ?? '__custom__'}
              onChange={(val) => {
                const preset = PRESETS.find((p) => p.id === val);
                if (preset) updateEquation(preset.equation, preset.defaultWeights);
              }}
              className="mt-2 w-full"
              options={[
                ...(!activePreset
                  ? [
                      {
                        value: '__custom__',
                        label: 'Custom Reaction Equation',
                        disabled: true,
                      },
                    ]
                  : []),
                ...PRESETS.map((preset) => ({
                  value: preset.id,
                  label: (
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <KatexInline tex={preset.labelTex} />
                      <span className="text-slate-500 dark:text-slate-400 font-normal">({preset.category})</span>
                    </span>
                  ),
                })),
              ]}
            />
            {activePreset && (
              <p className="mt-1.5 text-[11px] text-slate-500 dark:text-slate-400">{activePreset.note}</p>
            )}
          </div>

          {/* Multi-Dimensional Null Space Weights (only shown when nullity >= 2) */}
          {result && result.nullity >= 2 && (
            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Free Parameter Weights (<KatexInline tex="\dim\ker(A) = " />
                {result.nullity})
              </p>
              <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                Combine independent basis vectors{' '}
                <KatexInline tex="\mathbf{x} = \sum t_k \mathbf{v}_k" />:
              </p>
              <div className="mt-2.5 space-y-2.5">
                {result.freeCols.map((freeCol, idx) => (
                  <div key={freeCol}>
                    <div className="flex items-center justify-between text-xs text-slate-700 dark:text-slate-300">
                      <span className="text-slate-800 dark:text-slate-200">
                        <KatexInline tex={`t_{${idx + 1}} \\,(x_{${freeCol + 1}})`} />
                      </span>
                      <span className="font-mono font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                        {freeWeights[idx] ?? 1}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1}
                      max={10}
                      step={1}
                      value={freeWeights[idx] ?? 1}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setFreeWeights((prev) => {
                          const next = [...prev];
                          next[idx] = val;
                          return next;
                        });
                      }}
                      className="mt-1 w-full accent-blue-700 dark:accent-blue-500"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Matrix View Toggle */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            <label className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 cursor-pointer">
              <input
                type="checkbox"
                checked={showRref}
                onChange={(e) => setShowRref(e.target.checked)}
                className="rounded border-slate-300 dark:border-slate-700 accent-blue-700 dark:accent-blue-500"
              />
              Show Reduced Row Echelon Form (RREF)
            </label>
          </div>
        </div>

        {/* Right Linear Algebra Analysis & Matrix Workbench */}
        <div className="space-y-5 lg:col-span-8">
          {/* Balanced Result Banner Card */}
          <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                Balanced Chemical Equation
              </span>
              {result?.balancedEquationPlain && (
                <button
                  type="button"
                  onClick={handleCopyPlain}
                  className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy Equation
                    </>
                  )}
                </button>
              )}
            </div>

            {result ? (
              <div className="mt-4">
                {result.balancedEquationTex ? (
                  <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1.5 rounded-lg border border-slate-200 bg-slate-50 px-4 py-4 text-center text-base text-slate-900 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-100 sm:text-lg">
                    {result.reactants.map((sp, idx) => {
                      const c = result.coefficients![idx];
                      const termTex = c === 1n ? sp.tex : `${c.toString()}\\,${sp.tex}`;
                      return (
                        <span key={`r-${idx}`} className="inline-flex items-center gap-2">
                          {idx > 0 && <KatexInline tex="+" />}
                          <KatexInline tex={termTex} />
                        </span>
                      );
                    })}
                    <KatexInline tex="\longrightarrow" className="mx-1" />
                    {result.products.map((sp, idx) => {
                      const c = result.coefficients![result.reactants.length + idx];
                      const termTex = c === 1n ? sp.tex : `${c.toString()}\\,${sp.tex}`;
                      return (
                        <span key={`p-${idx}`} className="inline-flex items-center gap-2">
                          {idx > 0 && <KatexInline tex="+" />}
                          <KatexInline tex={termTex} />
                        </span>
                      );
                    })}
                  </div>
                ) : (
                  <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-xs text-amber-900 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200">
                    {result.statusMessage}
                  </div>
                )}

                <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-400">{result.statusMessage}</p>
              </div>
            ) : (
              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                Enter a valid reaction with reactants and products separated by{' '}
                <span className="font-mono">-&gt;</span> to compute its conservation matrix.
              </p>
            )}
          </div>

          {result && (
            <>
              {/* Step 1: Conservation Equations & Element Matrix A */}
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    1. Atom &amp; Charge Conservation Matrix{' '}
                    <KatexInline tex={`A \\in \\mathbb{Q}^{${result.rowLabels.length}\\times ${allSpecies.length}}`} />
                  </span>
                  <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    Reactants (<KatexInline tex="+" />) · Products (<KatexInline tex="-" />)
                  </span>
                </div>

                {/* Variable Assignment Key */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {allSpecies.map((sp, idx) => {
                    const isReactant = idx < result.reactants.length;
                    return (
                      <div
                        key={`${sp.raw}-${idx}`}
                        className={`rounded-md border px-2.5 py-1 text-xs tabular-nums ${
                          isReactant
                            ? 'border-blue-200 bg-blue-50 text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200'
                            : 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                        }`}
                      >
                        <span className="font-semibold">
                          <KatexInline tex={`x_{${idx + 1}}`} />
                        </span>
                        : <KatexInline tex={sp.tex} />
                      </div>
                    );
                  })}
                </div>

                {/* Conservation Matrix Table (fixed geometry, scrollbar-free) */}
                <div className="mt-4">
                  <table className="w-full table-fixed border-collapse text-[11px] sm:text-xs tabular-nums">
                    <thead>
                      <tr className="min-h-10 border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                        <th className="w-14 py-2 pr-1.5 text-left font-semibold sm:w-20 sm:pr-3">
                          Row
                        </th>
                        {allSpecies.map((_, idx) => (
                          <th key={idx} className="px-0.5 py-2 text-center font-semibold sm:px-2">
                            <KatexInline tex={`x_{${idx + 1}}`} />
                            <span className="block font-sans text-[9px] font-normal text-slate-400 dark:text-slate-500 sm:inline sm:ml-1 sm:text-[11px]">
                              ({idx < result.reactants.length ? '+' : '-'})
                            </span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {result.rowLabels.map((label, rIdx) => (
                        <tr key={label} className="min-h-10">
                          <td className="py-2 pr-1.5 font-semibold text-slate-800 dark:text-slate-200 truncate sm:pr-3">
                            {label === 'Charge (q)' ? <KatexInline tex="q" /> : label}
                          </td>
                          {result.matrix[rIdx].map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-0.5 py-2 text-center font-mono sm:px-2 ${
                                cell.num === 0n
                                  ? 'text-slate-300 dark:text-slate-700'
                                  : cell.num > 0n
                                    ? 'text-blue-700 dark:text-blue-400 font-semibold'
                                    : 'text-rose-700 dark:text-rose-400 font-semibold'
                              }`}
                            >
                              {formatFracPlain(cell)}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Linear Conservation Equations (wrapped cleanly below matrix) */}
                <div className="mt-4 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    Conservation Equations
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-x-4 gap-y-1.5 sm:grid-cols-2">
                    {result.linearEquationsTex.map((eqTex, rIdx) => (
                      <div
                        key={result.rowLabels[rIdx]}
                        className="rounded border border-slate-100 bg-slate-50/70 px-2.5 py-1.5 text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-300"
                      >
                        <KatexInline tex={eqTex} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 2: Reduced Row Echelon Form (RREF) & Null Space Kernel */}
              {showRref && (
                <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-300">
                      <Sigma className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                      2. Reduced Row Echelon Form (<KatexInline tex="\operatorname{RREF}(A)" />)
                      &amp; Null Space Basis
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      Pivot cols:{' '}
                      {result.pivotCols.map((c, i) => (
                        <span key={c}>
                          <KatexInline tex={`x_{${c + 1}}`} />
                          {i < result.pivotCols.length - 1 ? ', ' : ''}
                        </span>
                      ))}{' '}
                      · Free:{' '}
                      {result.freeCols.length > 0
                        ? result.freeCols.map((c, i) => (
                            <span key={c}>
                              <KatexInline tex={`x_{${c + 1}}`} />
                              {i < result.freeCols.length - 1 ? ', ' : ''}
                            </span>
                          ))
                        : 'None'}
                    </span>
                  </div>

                  {/* Single Animated Step-by-Step Gauss-Jordan Player */}
                  {result.rrefSteps.length > 0 && (() => {
                    const currentStep =
                      clampedStepIndex === 0 ? null : result.rrefSteps[clampedStepIndex - 1];
                    const activeMatrix = currentStep ? currentStep.matrix : result.matrix;

                    return (
                      <div className="mt-4 border-b border-slate-100 pb-4 dark:border-slate-800">
                        <div className="flex flex-wrap items-center justify-between gap-2 min-h-[2.5rem]">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 tabular-nums">
                              Gauss-Jordan Step {clampedStepIndex} / {totalSteps}
                            </span>
                            {currentStep ? (
                              <span
                                key={currentStep.stepNumber}
                                className="inline-flex h-9 items-center rounded border border-blue-200 bg-blue-50 px-2.5 text-xs text-blue-900 dark:border-blue-800 dark:bg-blue-950/50 dark:text-blue-200 transition-opacity duration-200"
                              >
                                <KatexInline tex={currentStep.operationTex} />
                              </span>
                            ) : (
                              <span className="inline-flex h-9 items-center rounded border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300">
                                Initial Matrix&nbsp;<KatexInline tex="A" />
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => {
                                setIsPlaying(false);
                                setActiveStepIndex(0);
                              }}
                              disabled={clampedStepIndex === 0 && !isPlaying}
                              title="Reset to Step 0"
                              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIsPlaying(false);
                                setActiveStepIndex((prev) => Math.max(0, prev - 1));
                              }}
                              disabled={clampedStepIndex === 0}
                              title="Previous Step"
                              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                if (isPlaying) {
                                  setIsPlaying(false);
                                } else {
                                  if (clampedStepIndex >= totalSteps) {
                                    setActiveStepIndex(0);
                                  }
                                  setIsPlaying(true);
                                }
                              }}
                              className="inline-flex items-center gap-1 rounded-md border border-slate-900 bg-slate-900 px-2.5 py-1 text-xs font-medium text-white hover:bg-slate-800 dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-slate-200 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              {isPlaying ? (
                                <>
                                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                                  Pause
                                </>
                              ) : (
                                <>
                                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                                  {clampedStepIndex >= totalSteps ? 'Replay' : 'Animate'}
                                </>
                              )}
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setIsPlaying(false);
                                setActiveStepIndex((prev) => Math.min(totalSteps, prev + 1));
                              }}
                              disabled={clampedStepIndex >= totalSteps}
                              title="Next Step"
                              className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white p-1.5 text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 disabled:opacity-40 cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>

                        {/* Scrubber */}
                        <div className="mt-2.5 flex items-center gap-3">
                          <input
                            type="range"
                            min={0}
                            max={totalSteps}
                            step={1}
                            value={clampedStepIndex}
                            onChange={(e) => {
                              setIsPlaying(false);
                              setActiveStepIndex(Number(e.target.value));
                            }}
                            aria-label="Gauss-Jordan elimination step"
                            className="w-full accent-blue-700 dark:accent-blue-500 cursor-pointer"
                          />
                        </div>

                        {/* Single Animated Matrix Display (fixed row height, never resizes, scrollbar-free) */}
                        <div className="mt-2.5 rounded-lg border border-slate-200 bg-slate-50/50 p-2 dark:border-slate-800 dark:bg-slate-950/60 sm:p-3">
                          <table className="w-full table-fixed border-collapse text-[11px] sm:text-xs tabular-nums">
                            <thead>
                              <tr className="min-h-10 border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                                <th className="w-10 py-2 pr-1 text-left font-semibold sm:w-14 sm:pr-2">
                                  Row
                                </th>
                                {allSpecies.map((_, idx) => (
                                  <th
                                    key={idx}
                                    className="px-0.5 py-2 text-center font-semibold sm:px-2"
                                  >
                                    <KatexInline tex={`x_{${idx + 1}}`} />
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                              {activeMatrix.map((row, rIdx) => {
                                const isTargetRow =
                                  currentStep !== null &&
                                  (rIdx === currentStep.targetRow ||
                                    rIdx === currentStep.swapRow);
                                return (
                                  <tr
                                    key={rIdx}
                                    className={`min-h-11 transition-colors duration-300 ${
                                      isTargetRow ? 'bg-blue-50/90 dark:bg-blue-950/40' : ''
                                    }`}
                                  >
                                    <td className="pr-1 text-left text-slate-500 dark:text-slate-400 sm:pr-2">
                                      <div className="flex min-h-11 items-center py-1.5">
                                        <KatexInline tex={`R_{${rIdx + 1}}`} />
                                      </div>
                                    </td>
                                    {row.map((cell, cIdx) => {
                                      const isActivePivot =
                                        currentStep !== null &&
                                        rIdx === currentStep.pivotRow &&
                                        cIdx === currentStep.pivotCol;
                                      return (
                                        <td
                                          key={cIdx}
                                          className={`px-0.5 text-center transition-colors duration-300 sm:px-2 ${
                                            isActivePivot
                                              ? 'bg-blue-100/90 font-bold text-blue-800 dark:bg-blue-900/50 dark:text-blue-200'
                                              : cell.num === 0n
                                                ? 'text-slate-300 dark:text-slate-700'
                                                : 'text-slate-800 dark:text-slate-200'
                                          }`}
                                        >
                                          <div className="flex min-h-11 items-center justify-center py-1.5">
                                            <KatexInline tex={formatFracTex(cell)} />
                                          </div>
                                        </td>
                                      );
                                    })}
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Final RREF Matrix (fixed row height, scrollbar-free) */}
                  <div className="mt-4">
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      Final <KatexInline tex="\operatorname{RREF}(A)" />
                    </p>
                    <div className="mt-2">
                      <table className="w-full table-fixed border-collapse text-[11px] sm:text-xs tabular-nums">
                        <thead>
                          <tr className="min-h-11 border-b border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400">
                            <th className="w-10 py-2 pr-1 text-left font-semibold sm:w-14 sm:pr-2">
                              Row
                            </th>
                            {allSpecies.map((_, idx) => {
                              const isFree = result.freeCols.includes(idx);
                              return (
                                <th
                                  key={idx}
                                  className={`px-0.5 py-2 text-center font-semibold sm:px-2 ${
                                    isFree ? 'bg-amber-50 text-amber-900 dark:bg-amber-950/30 dark:text-amber-200' : 'text-slate-600 dark:text-slate-400'
                                  }`}
                                >
                                  <KatexInline tex={`x_{${idx + 1}}`} />
                                  {isFree && (
                                    <span className="block font-sans text-[9px] font-normal text-amber-700 dark:text-amber-400 sm:text-[10px]">
                                      free
                                    </span>
                                  )}
                                </th>
                              );
                            })}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                          {result.rrefMatrix.map((row, rIdx) => {
                            const pivotCol = result.pivotCols[rIdx];
                            return (
                              <tr key={rIdx} className="min-h-11">
                                <td className="pr-1 text-slate-500 dark:text-slate-400 sm:pr-2">
                                  <div className="flex min-h-11 items-center py-1.5">
                                    <KatexInline tex={`R_{${rIdx + 1}}`} />
                                  </div>
                                </td>
                                {row.map((cell, cIdx) => {
                                  const isPivot = cIdx === pivotCol;
                                  const isFree = result.freeCols.includes(cIdx);
                                  return (
                                    <td
                                      key={cIdx}
                                      className={`px-0.5 text-center sm:px-2 ${
                                        isFree ? 'bg-amber-50/70 dark:bg-amber-950/20' : ''
                                      } ${
                                        isPivot
                                          ? 'font-bold text-blue-700 dark:text-blue-400'
                                          : cell.num === 0n
                                            ? 'text-slate-300 dark:text-slate-700'
                                            : 'text-slate-800 dark:text-slate-200'
                                      }`}
                                    >
                                      <div className="flex min-h-11 items-center justify-center py-1.5">
                                        <KatexInline tex={formatFracTex(cell)} />
                                      </div>
                                    </td>
                                  );
                                })}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Null Space Basis Vectors (wrapped, zero scrollbar) */}
                  {result.basisVectors.length > 0 && (
                    <div className="mt-4 border-t border-slate-100 pt-4 dark:border-slate-800">
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                        Exact Basis of <KatexInline tex="\ker(A)" />
                      </p>
                      <div className="mt-2 space-y-2">
                        {result.basisVectors.map((vec, bIdx) => (
                          <div
                            key={bIdx}
                            className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60 tabular-nums"
                          >
                            <div className="flex flex-wrap items-center gap-x-1 gap-y-1 text-slate-900 dark:text-slate-100">
                              <KatexInline tex={`\\mathbf{v}_{${bIdx + 1}} = \\big(`} />
                              {vec.map((entry, eIdx) => (
                                <span key={eIdx} className="inline-flex items-center">
                                  <KatexInline tex={formatFracTex(entry)} />
                                  {eIdx < vec.length - 1 && (
                                    <span className="mr-0.5 text-slate-500 dark:text-slate-400">,</span>
                                  )}
                                </span>
                              ))}
                              <KatexInline tex={`\\big)^{\\!T}`} />
                            </div>
                            <span className="font-mono text-slate-600 dark:text-slate-400">
                              Integer scale: [{result.basisIntegerVectors[bIdx].map((n) => n.toString()).join(', ')}]
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Fixed-Height Quantitative Readout Box */}
      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Species &amp; Constraints</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {result ? `${result.rowLabels.length} × ${allSpecies.length}` : '-'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\text{Rows (elements + q)} \times \text{Species}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Matrix Rank</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
              {result ? result.rank : '-'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\operatorname{rank}(A) = \text{pivot columns}" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Nullity (Degrees of Freedom)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
              {result ? result.nullity : '-'}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              <KatexInline tex="\operatorname{nullity}(A) = n - \operatorname{rank}(A)" />
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Conservation Check</p>
            <p className="mt-1 text-xl font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {result?.coefficients ? (
                <span className="inline-flex items-center gap-1.5">
                  <KatexInline tex="A\mathbf{x} = \mathbf{0}" />
                  <span className="font-mono">Verified</span>
                </span>
              ) : (
                <span className="font-mono">Pending</span>
              )}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {result?.coefficients
                ? `[${result.coefficients.map((c) => c.toString()).join(', ')}]`
                : 'Exact BigInt rational solver'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
