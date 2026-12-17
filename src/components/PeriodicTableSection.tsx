import { useMemo, useState } from 'react';
import { ToolChapterKicker } from './ToolChapterKicker';
import { ChevronDown, ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import {
  CATEGORY_META,
  ELEMENTS,
  type ChemicalElement,
  type ElementCategory,
} from '../data/elements';
import { formatKelvin } from '../utils/chemistry';
import { BohrModel } from './BohrModel';
import { ElectronConfigLatex } from './ElectronConfigLatex';
import { KatexInline } from './KatexInline';
import { PeriodicTrendPanel } from './PeriodicTrendPanel';
import { getAtomicRadiusPm, getElectronAffinity } from '../data/periodicProperties';

type OverlayMode =
  | 'families'
  | 'radius'
  | 'electronAffinity'
  | 'electronegativity'
  | 'ionization'
  | 'phase';

const CATEGORY_ORDER: ElementCategory[] = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'reactive-nonmetal',
  'noble-gas',
  'lanthanide',
  'actinide',
];

function getOverlayCellStyle(
  el: ChemicalElement,
  mode: OverlayMode
): { bg: string; border: string; text: string; metricLabel: string } {
  if (mode === 'families') {
    const meta = CATEGORY_META[el.category];
    return {
      bg: meta.bgClass,
      border: meta.borderClass,
      text: meta.textClass,
      metricLabel: el.atomicMass >= 100 ? el.atomicMass.toFixed(1) : el.atomicMass.toFixed(2),
    };
  }

  if (mode === 'electronegativity') {
    const en = el.electronegativity;
    if (en === null) {
      return {
        bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-500 dark:text-slate-400',
        metricLabel: '-',
      };
    }
    if (en >= 3.0) {
      return {
        bg: 'bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500',
        border: 'border-blue-800 dark:border-blue-500',
        text: 'text-white',
        metricLabel: en.toFixed(2),
      };
    }
    if (en >= 2.2) {
      return {
        bg: 'bg-blue-500 hover:bg-blue-600 dark:bg-blue-700 dark:hover:bg-blue-600',
        border: 'border-blue-600 dark:border-blue-600',
        text: 'text-white',
        metricLabel: en.toFixed(2),
      };
    }
    if (en >= 1.6) {
      return {
        bg: 'bg-blue-200 hover:bg-blue-300 dark:bg-blue-900/80 dark:hover:bg-blue-800/80',
        border: 'border-blue-300 dark:border-blue-700',
        text: 'text-slate-900 dark:text-blue-100',
        metricLabel: en.toFixed(2),
      };
    }
    return {
      bg: 'bg-blue-50 hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/70',
      border: 'border-blue-200 dark:border-blue-800/80',
      text: 'text-slate-800 dark:text-blue-200',
      metricLabel: en.toFixed(2),
    };
  }

  if (mode === 'ionization') {
    const ie = el.ionizationEnergy;
    if (ie === null) {
      return {
        bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-500 dark:text-slate-400',
        metricLabel: '-',
      };
    }
    if (ie >= 1300) {
      return {
        bg: 'bg-indigo-700 hover:bg-indigo-800 dark:bg-indigo-600 dark:hover:bg-indigo-500',
        border: 'border-indigo-800 dark:border-indigo-500',
        text: 'text-white',
        metricLabel: `${ie}`,
      };
    }
    if (ie >= 900) {
      return {
        bg: 'bg-indigo-500 hover:bg-indigo-600 dark:bg-indigo-700 dark:hover:bg-indigo-600',
        border: 'border-indigo-600 dark:border-indigo-600',
        text: 'text-white',
        metricLabel: `${ie}`,
      };
    }
    if (ie >= 650) {
      return {
        bg: 'bg-indigo-200 hover:bg-indigo-300 dark:bg-indigo-900/80 dark:hover:bg-indigo-800/80',
        border: 'border-indigo-300 dark:border-indigo-700',
        text: 'text-slate-900 dark:text-indigo-100',
        metricLabel: `${ie}`,
      };
    }
    return {
      bg: 'bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/60 dark:hover:bg-indigo-900/70',
      border: 'border-indigo-200 dark:border-indigo-800/80',
      text: 'text-slate-800 dark:text-indigo-200',
      metricLabel: `${ie}`,
    };
  }

  if (mode === 'radius') {
    const rPm = getAtomicRadiusPm(el.number);
    if (rPm === null) {
      return {
        bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-500 dark:text-slate-400',
        metricLabel: '-',
      };
    }
    if (rPm >= 190) {
      return {
        bg: 'bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500',
        border: 'border-teal-800 dark:border-teal-500',
        text: 'text-white',
        metricLabel: `${rPm} pm`,
      };
    }
    if (rPm >= 145) {
      return {
        bg: 'bg-teal-500 hover:bg-teal-600 dark:bg-teal-700 dark:hover:bg-teal-600',
        border: 'border-teal-600 dark:border-teal-600',
        text: 'text-white',
        metricLabel: `${rPm} pm`,
      };
    }
    if (rPm >= 110) {
      return {
        bg: 'bg-teal-200 hover:bg-teal-300 dark:bg-teal-900/80 dark:hover:bg-teal-800/80',
        border: 'border-teal-300 dark:border-teal-700',
        text: 'text-slate-900 dark:text-teal-100',
        metricLabel: `${rPm} pm`,
      };
    }
    return {
      bg: 'bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/70',
      border: 'border-teal-200 dark:border-teal-800/80',
      text: 'text-slate-800 dark:text-teal-200',
      metricLabel: `${rPm} pm`,
    };
  }

  if (mode === 'electronAffinity') {
    const ea = getElectronAffinity(el.number);
    if (!ea) {
      return {
        bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-500 dark:text-slate-400',
        metricLabel: '-',
      };
    }
    if (ea.unbound) {
      return {
        bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/70 dark:hover:bg-slate-800',
        border: 'border-slate-200 dark:border-slate-700',
        text: 'text-slate-500 dark:text-slate-400',
        metricLabel: '< 0',
      };
    }
    if (ea.kjMol >= 200) {
      return {
        bg: 'bg-amber-600 hover:bg-amber-700',
        border: 'border-amber-700 dark:border-amber-500',
        text: 'text-white',
        metricLabel: `${ea.kjMol}`,
      };
    }
    if (ea.kjMol >= 100) {
      return {
        bg: 'bg-amber-400 hover:bg-amber-500 dark:bg-amber-700 dark:hover:bg-amber-600',
        border: 'border-amber-500 dark:border-amber-600',
        text: 'text-slate-950 dark:text-white',
        metricLabel: `${ea.kjMol}`,
      };
    }
    if (ea.kjMol >= 45) {
      return {
        bg: 'bg-amber-200 hover:bg-amber-300 dark:bg-amber-900/80 dark:hover:bg-amber-800/80',
        border: 'border-amber-300 dark:border-amber-700',
        text: 'text-slate-900 dark:text-amber-100',
        metricLabel: `${ea.kjMol}`,
      };
    }
    return {
      bg: 'bg-amber-50 hover:bg-amber-100 dark:bg-amber-950/60 dark:hover:bg-amber-900/70',
      border: 'border-amber-200 dark:border-amber-800/80',
      text: 'text-slate-800 dark:text-amber-200',
      metricLabel: `${ea.kjMol}`,
    };
  }

  // Phase at 298 K
  if (el.phase === 'Gas') {
    return {
      bg: 'bg-sky-100 hover:bg-sky-200 dark:bg-sky-950/75 dark:hover:bg-sky-900/80',
      border: 'border-sky-300 dark:border-sky-700',
      text: 'text-sky-950 dark:text-sky-200',
      metricLabel: 'Gas',
    };
  }
  if (el.phase === 'Liquid') {
    return {
      bg: 'bg-teal-600 hover:bg-teal-700',
      border: 'border-teal-700 dark:border-teal-500',
      text: 'text-white',
      metricLabel: 'Liq',
    };
  }
  return {
    bg: 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800/80 dark:hover:bg-slate-800',
    border: 'border-slate-300 dark:border-slate-700',
    text: 'text-slate-900 dark:text-slate-100',
    metricLabel: 'Solid',
  };
}

export function PeriodicTableSection() {
  const [selectedNumber, setSelectedNumber] = useState<number>(6); // Carbon default
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ElementCategory | 'all'>('all');
  const [overlayMode, setOverlayMode] = useState<OverlayMode>('families');
  const [tempUnit, setTempUnit] = useState<'C' | 'K'>('C');

  const selectedElement = useMemo(
    () => ELEMENTS.find((e) => e.number === selectedNumber) ?? ELEMENTS[5],
    [selectedNumber]
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchingNumbers = useMemo(() => {
    const set = new Set<number>();
    for (const el of ELEMENTS) {
      const catMatch = activeCategory === 'all' || el.category === activeCategory;
      const queryMatch =
        !normalizedQuery ||
        el.name.toLowerCase().includes(normalizedQuery) ||
        el.symbol.toLowerCase().includes(normalizedQuery) ||
        String(el.number) === normalizedQuery;

      if (catMatch && queryMatch) {
        set.add(el.number);
      }
    }
    return set;
  }, [activeCategory, normalizedQuery]);

  const handleStep = (delta: number) => {
    const next = Math.min(118, Math.max(1, selectedNumber + delta));
    setSelectedNumber(next);
  };

  return (
    <section id="periodic-table" className="border-b border-slate-200 bg-slate-50 py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-6 lg:flex-row lg:items-end dark:border-slate-800">
          <div className="max-w-3xl">
            <ToolChapterKicker toolId="periodic-table" />
            <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
              Periodic Table of the Elements
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Select any element to inspect its Bohr electron shells, atomic radius, electron
              affinity, ionization energy, and electronegativity. Switch property overlays to
              visualize periodic trends.
            </p>
          </div>

          {/* Search & Overlay Controls */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search symbol, name, or Z..."
                aria-label="Search elements by name, symbol, or atomic number"
                className="min-h-10 w-full rounded-lg border border-slate-300 bg-white pl-9 pr-8 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 sm:w-56 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:text-slate-200"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="relative">
              <label htmlFor="periodic-overlay-select" className="sr-only">
                Periodic property overlay
              </label>
              <select
                id="periodic-overlay-select"
                value={overlayMode}
                onChange={(e) => setOverlayMode(e.target.value as OverlayMode)}
                aria-label="Periodic property overlay"
                className="min-h-10 w-full appearance-none rounded-lg border border-slate-300 bg-white pl-3.5 pr-9 text-sm font-medium text-slate-800 transition-colors hover:border-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer sm:w-52 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-600 dark:focus:border-blue-500"
              >
                <option value="families">Families</option>
                <option value="radius">Atomic Radius (pm)</option>
                <option value="electronAffinity">Electron Affinity</option>
                <option value="ionization">1st Ionization</option>
                <option value="electronegativity">Electronegativity</option>
                <option value="phase">Phase (298 K)</option>
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500 dark:text-slate-400"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Interactive Family Filter Dropdown */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor="periodic-category-select"
              className="text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              Chemical Family Filter
            </label>
            <select
              id="periodic-category-select"
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value as ElementCategory | 'all')}
              className="min-w-[220px] rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
            >
              <option value="all">All Elements (118)</option>
              {CATEGORY_ORDER.map((catId) => (
                <option key={catId} value={catId}>
                  {CATEGORY_META[catId].label}
                </option>
              ))}
            </select>
          </div>
          {activeCategory !== 'all' && (
            <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-xs border border-black/15 shrink-0 dark:border-white/25"
                style={{ backgroundColor: CATEGORY_META[activeCategory].swatchHex }}
              />
              <span>{CATEGORY_META[activeCategory].label}</span>
            </div>
          )}
        </div>

        {/* 18-Column Periodic Table Matrix */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white p-3 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="overflow-x-auto pb-2">
            <div className="min-w-[960px]">
              {/* Group Column Headers 1..18 */}
              <div className="mb-1.5 grid grid-cols-[repeat(18,minmax(0,1fr))] gap-1 text-center font-latex text-xs font-medium text-slate-400 tabular-nums dark:text-slate-500">
                {Array.from({ length: 18 }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>

              <div className="grid grid-cols-[repeat(18,minmax(0,1fr))] grid-rows-[repeat(10,minmax(62px,auto))] gap-1">
                {ELEMENTS.map((el) => {
                  const isMatch = matchingNumbers.has(el.number);
                  const isSelected = el.number === selectedNumber;
                  const style = getOverlayCellStyle(el, overlayMode);

                  return (
                    <button
                      key={el.number}
                      type="button"
                      onClick={() => setSelectedNumber(el.number)}
                      style={{
                        gridRow: el.gridRow,
                        gridColumn: el.gridCol,
                      }}
                      aria-label={`${el.name}, atomic number ${el.number}, symbol ${el.symbol}`}
                      aria-pressed={isSelected}
                      className={`group relative flex flex-col justify-between rounded-md border px-1 py-1.5 text-left transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-700 ${style.bg} ${style.border} ${style.text} ${
                        isSelected
                          ? 'ring-2 ring-blue-700 ring-offset-1 z-10 shadow-sm dark:ring-blue-400 dark:ring-offset-slate-900'
                          : ''
                      } ${!isMatch ? 'opacity-20' : 'opacity-100'}`}
                    >
                      <div className="flex items-baseline justify-between gap-0.5">
                        <span className="font-latex text-[11px] leading-none font-medium tabular-nums opacity-85">
                          {el.number}
                        </span>
                      </div>
                      <div className="font-sans text-sm font-bold leading-tight tracking-tight sm:text-[15px]">
                        {el.symbol}
                      </div>
                      <div
                        className={`truncate leading-tight opacity-85 ${
                          overlayMode === 'families'
                            ? 'text-[9px]'
                            : 'font-latex text-[10px] tabular-nums'
                        }`}
                      >
                        {overlayMode === 'families' ? el.name : style.metricLabel}
                      </div>
                    </button>
                  );
                })}

                {/* Lanthanide / Actinide Reference Markers in main grid col 3 */}
                <button
                  type="button"
                  onClick={() => setActiveCategory('lanthanide')}
                  style={{ gridRow: 6, gridColumn: 3 }}
                  className="flex flex-col items-center justify-center rounded-md border border-dashed border-orange-300 bg-orange-50/70 px-1 py-1.5 text-center text-orange-900 hover:bg-orange-100 transition-colors cursor-pointer dark:border-orange-700/80 dark:bg-orange-950/60 dark:text-orange-200 dark:hover:bg-orange-900/70"
                >
                  <span className="font-latex text-[11px] font-semibold tabular-nums">57–71</span>
                  <span className="text-[9px] font-medium">La–Lu</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveCategory('actinide')}
                  style={{ gridRow: 7, gridColumn: 3 }}
                  className="flex flex-col items-center justify-center rounded-md border border-dashed border-stone-300 bg-stone-100/80 px-1 py-1.5 text-center text-stone-800 hover:bg-stone-200 transition-colors cursor-pointer dark:border-stone-600 dark:bg-stone-900/80 dark:text-stone-200 dark:hover:bg-stone-800"
                >
                  <span className="font-latex text-[11px] font-semibold tabular-nums">89–103</span>
                  <span className="text-[9px] font-medium">Ac–Lr</span>
                </button>

                {/* Spacer divider label row 8 */}
                <div
                  style={{ gridRow: 8, gridColumn: '1 / span 18' }}
                  className="flex items-end pb-1 pt-2 text-[11px] font-medium text-slate-400 dark:text-slate-500"
                >
                  <span>
                    <KatexInline tex="f" />-Block Series (Lanthanides &amp; Actinides)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Empty Search State */}
          {matchingNumbers.size === 0 && (
            <div className="mt-4 flex flex-col items-center justify-center rounded-lg border border-dashed border-slate-200 bg-slate-50 py-6 text-center dark:border-slate-700 dark:bg-slate-950">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                No elements match "{searchQuery}" within the current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                }}
                className="mt-2 text-xs font-semibold text-blue-700 hover:underline cursor-pointer dark:text-blue-400"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* Selected Element Inspection Deck */}
        <div
          id="element-inspector"
          className="mt-8 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center dark:border-slate-800">
            <div className="flex items-center gap-5">
              <div
                className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-xl border ${
                  CATEGORY_META[selectedElement.category].bgClass
                } ${CATEGORY_META[selectedElement.category].borderClass} ${
                  CATEGORY_META[selectedElement.category].textClass
                }`}
              >
                <span className="font-latex text-xs font-medium tabular-nums">
                  {selectedElement.number}
                </span>
                <span className="font-sans text-2xl font-bold leading-none">
                  {selectedElement.symbol}
                </span>
                <span className="mt-1 font-latex text-[11px] tabular-nums opacity-85">
                  {selectedElement.atomicMass}
                </span>
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>{CATEGORY_META[selectedElement.category].label}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    Period <span className="font-latex">{selectedElement.period}</span>
                  </span>
                  {selectedElement.group !== null && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>
                        Group <span className="font-latex">{selectedElement.group}</span>
                      </span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span>
                    {selectedElement.phase} at <KatexInline tex="298\;\mathrm{K}" />
                  </span>
                </div>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-slate-900 sm:text-3xl dark:text-slate-100">
                  {selectedElement.name}
                </h3>
                <p className="mt-1 flex flex-wrap items-baseline gap-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <span>Electron configuration:</span>
                  <ElectronConfigLatex
                    config={selectedElement.electronConfig}
                    className="text-sm font-medium text-slate-900 dark:text-slate-100"
                  />
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <label htmlFor="periodic-temp-unit" className="sr-only">
                Temperature scale
              </label>
              <select
                id="periodic-temp-unit"
                value={tempUnit}
                onChange={(e) => setTempUnit(e.target.value as 'C' | 'K')}
                aria-label="Temperature scale"
                className="min-h-9 rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              >
                <option value="C">°C (Celsius)</option>
                <option value="K">K (Kelvin)</option>
              </select>

              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={selectedNumber <= 1}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={selectedNumber >= 118}
                className="inline-flex min-h-9 items-center gap-1 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed whitespace-nowrap shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Bohr Orbital Model */}
            <div className="lg:col-span-4">
              <BohrModel element={selectedElement} />
            </div>

            {/* Right: Physical Constants & Classroom Notes */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-8">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Atomic Mass</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums sm:text-lg dark:text-slate-100">
                    {selectedElement.atomicMass}{' '}
                    <span className="text-xs font-normal text-slate-500 dark:text-slate-400">u</span>
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Atomic Radius</p>
                  <p className="mt-1 font-latex text-base font-semibold text-teal-800 tabular-nums sm:text-lg dark:text-teal-300">
                    {(() => {
                      const rPm = getAtomicRadiusPm(selectedElement.number);
                      return rPm !== null ? (
                        <>
                          {rPm}{' '}
                          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">pm</span>
                        </>
                      ) : (
                        '-'
                      );
                    })()}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Electron Affinity</p>
                  <p className="mt-1 font-latex text-base font-semibold text-amber-800 tabular-nums sm:text-lg dark:text-amber-300">
                    {(() => {
                      const ea = getElectronAffinity(selectedElement.number);
                      if (!ea) return '-';
                      if (ea.unbound) {
                        return <span className="text-sm text-slate-600 dark:text-slate-300">&lt; 0 (unbound)</span>;
                      }
                      return (
                        <>
                          {ea.kjMol}{' '}
                          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                            <KatexInline tex="\mathrm{kJ/mol}" />
                          </span>
                        </>
                      );
                    })()}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">1st Ionization</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums sm:text-lg dark:text-slate-100">
                    {selectedElement.ionizationEnergy !== null
                      ? selectedElement.ionizationEnergy
                      : '-'}
                    {selectedElement.ionizationEnergy !== null && (
                      <span className="ml-1 text-xs font-normal text-slate-500 dark:text-slate-400">
                        <KatexInline tex="\mathrm{kJ/mol}" />
                      </span>
                    )}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Electronegativity</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums sm:text-lg dark:text-slate-100">
                    {selectedElement.electronegativity !== null
                      ? selectedElement.electronegativity.toFixed(2)
                      : '-'}
                    {selectedElement.electronegativity !== null && (
                      <span className="ml-1 text-xs font-normal text-slate-500 dark:text-slate-400">
                        Pauling
                      </span>
                    )}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Oxidation States</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {selectedElement.oxidationStates}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Melting Point</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {formatKelvin(selectedElement.meltingPoint, tempUnit)}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Boiling Point</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {formatKelvin(selectedElement.boilingPoint, tempUnit)}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Density (STP)</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {selectedElement.density !== null ? `${selectedElement.density}` : '-'}
                    {selectedElement.density !== null && (
                      <span className="ml-1 text-xs font-normal text-slate-500 dark:text-slate-400">
                        <KatexInline tex="\mathrm{g/cm^3}" />
                      </span>
                    )}
                  </p>
                </div>
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950/70">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Discovery</p>
                  <p className="mt-1 font-latex text-base font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {selectedElement.discoveryYear}
                  </p>
                </div>
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-5 dark:border-slate-800">
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Chemical Profile</h4>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {selectedElement.summary}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Key Applications</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedElement.applications}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">Attribution</h4>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {selectedElement.discoveredBy} ({selectedElement.discoveryYear})
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <PeriodicTrendPanel
            element={selectedElement}
            onSelectElement={setSelectedNumber}
          />
        </div>
      </div>
    </section>
  );
}
