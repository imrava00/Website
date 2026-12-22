import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Search,
  X,
} from 'lucide-react';
import type { PageId } from '../App';
import { PageHeader } from './PageHeader';
import { ErrorBoundary } from './ErrorBoundary';
import { stripLatex } from '../utils/latexText';
import {
  CHEMISTRY_TOOLS,
  LAB_CHAPTERS,
  LAB_TOOLS,
  THEORETICAL_CHAPTERS,
  THEORETICAL_TOOLS,
  type ChapterDefinition,
  type EnrichedToolEntry,
  type ToolCategory,
} from '../data/chemistryCurriculum';
import { KatexProse } from './KatexInline';
import { ChemistryToolThumbnail } from './ChemistryToolThumbnail';

const AtomicOrbitalsSection = lazy(() =>
  import('./AtomicOrbitalsSection').then((m) => ({ default: m.AtomicOrbitalsSection }))
);
const CalorimetrySection = lazy(() =>
  import('./CalorimetrySection').then((m) => ({ default: m.CalorimetrySection }))
);
const CathodeRaySection = lazy(() =>
  import('./CathodeRaySection').then((m) => ({ default: m.CathodeRaySection }))
);
const ChromatographySection = lazy(() =>
  import('./ChromatographySection').then((m) => ({ default: m.ChromatographySection }))
);
const CrystalFieldSection = lazy(() =>
  import('./CrystalFieldSection').then((m) => ({ default: m.CrystalFieldSection }))
);
const DewarChattSection = lazy(() =>
  import('./DewarChattSection').then((m) => ({ default: m.DewarChattSection }))
);
const DistillationSection = lazy(() =>
  import('./DistillationSection').then((m) => ({ default: m.DistillationSection }))
);
const ElectrolysisSection = lazy(() =>
  import('./ElectrolysisSection').then((m) => ({ default: m.ElectrolysisSection }))
);
const EquationBalancerSection = lazy(() =>
  import('./EquationBalancerSection').then((m) => ({ default: m.EquationBalancerSection }))
);
const FlameTestSection = lazy(() =>
  import('./FlameTestSection').then((m) => ({ default: m.FlameTestSection }))
);
const GalvanicCellSection = lazy(() =>
  import('./GalvanicCellSection').then((m) => ({ default: m.GalvanicCellSection }))
);
const GasLawsSection = lazy(() =>
  import('./GasLawsSection').then((m) => ({ default: m.GasLawsSection }))
);
const GoldFoilSection = lazy(() =>
  import('./GoldFoilSection').then((m) => ({ default: m.GoldFoilSection }))
);
const HsabSection = lazy(() =>
  import('./HsabSection').then((m) => ({ default: m.HsabSection }))
);
const HuckelMoSection = lazy(() =>
  import('./HuckelMoSection').then((m) => ({ default: m.HuckelMoSection }))
);
const KineticsSection = lazy(() =>
  import('./KineticsSection').then((m) => ({ default: m.KineticsSection }))
);
const MolecularOrbitalsSection = lazy(() =>
  import('./MolecularOrbitalsSection').then((m) => ({ default: m.MolecularOrbitalsSection }))
);
const MorseOscillatorSection = lazy(() =>
  import('./MorseOscillatorSection').then((m) => ({ default: m.MorseOscillatorSection }))
);
const OilDropSection = lazy(() =>
  import('./OilDropSection').then((m) => ({ default: m.OilDropSection }))
);
const ParticleBoxSection = lazy(() =>
  import('./ParticleBoxSection').then((m) => ({ default: m.ParticleBoxSection }))
);
const PeriodicTableSection = lazy(() =>
  import('./PeriodicTableSection').then((m) => ({ default: m.PeriodicTableSection }))
);
const PourbaixSection = lazy(() =>
  import('./PourbaixSection').then((m) => ({ default: m.PourbaixSection }))
);
const SpeciationSection = lazy(() =>
  import('./SpeciationSection').then((m) => ({ default: m.SpeciationSection }))
);
const SpectrophotometrySection = lazy(() =>
  import('./SpectrophotometrySection').then((m) => ({ default: m.SpectrophotometrySection }))
);
const ThermodynamicsSection = lazy(() =>
  import('./ThermodynamicsSection').then((m) => ({ default: m.ThermodynamicsSection }))
);
const TitrationSection = lazy(() =>
  import('./TitrationSection').then((m) => ({ default: m.TitrationSection }))
);
const VseprWorkbench = lazy(() =>
  import('./VseprWorkbench').then((m) => ({ default: m.VseprWorkbench }))
);
const RydbergPrismSection = lazy(() =>
  import('./RydbergPrismSection').then((m) => ({ default: m.RydbergPrismSection }))
);
const CyclicVoltammetrySection = lazy(() =>
  import('./CyclicVoltammetrySection').then((m) => ({ default: m.CyclicVoltammetrySection }))
);
const SlaterShieldingSection = lazy(() =>
  import('./SlaterShieldingSection').then((m) => ({ default: m.SlaterShieldingSection }))
);

interface ChemistryToolsSectionProps {
  activePage: Exclude<
    PageId,
    'about' | 'mentorship' | 'problem-sets' | 'lectures' | 'math-lectures' | 'chemistry-lectures' | 'admin'
  >;
  onNavigate: (page: PageId) => void;
}

function ToolCard({
  tool,
  onNavigate,
}: {
  tool: EnrichedToolEntry;
  onNavigate: (page: PageId) => void;
}) {
  const isLab = tool.category === 'lab';
  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200/90 bg-paper transition-all duration-150 hover:border-slate-300 hover:shadow-[0_4px_14px_rgba(30,27,24,0.06)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
      <div>
        <a
          href={`#${tool.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(tool.id);
          }}
          aria-label={`Open ${stripLatex(tool.title)}`}
          className="block h-32 overflow-hidden border-b border-slate-100 bg-slate-50/80 dark:border-slate-800 dark:bg-slate-950/70"
        >
          <div className="h-full w-full transition-transform duration-200 ease-out group-hover:scale-[1.02]">
            <ChemistryToolThumbnail toolId={tool.id} />
          </div>
        </a>

        <div className="p-5 sm:p-6">
          <p
            className={`font-sans text-xs font-medium ${
              isLab ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
            }`}
          >
            <span className="font-mono text-[11px] font-semibold">{tool.moduleCode}</span>
            <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-slate-600">
              ·
            </span>
            <KatexProse text={tool.sublabel} />
          </p>
          <h3 className="mt-1.5 font-latex text-xl font-bold text-slate-900 dark:text-slate-100">
            <a
              href={`#${tool.id}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(tool.id);
              }}
              className="hover:text-blue-700 transition-colors dark:hover:text-blue-400"
            >
              <KatexProse text={tool.title} />
            </a>
          </h3>
          <p className="mt-1 font-sans text-xs text-slate-500 dark:text-slate-400">
            <KatexProse text={tool.scopeMeta} />
          </p>
          <p className="mt-3 font-latex text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
            <KatexProse text={tool.description} />
          </p>
        </div>
      </div>

      <div className="border-t border-slate-100 px-5 py-4 sm:px-6 dark:border-slate-800">
        <a
          href={`#${tool.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(tool.id);
          }}
          className="inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:text-blue-400 dark:hover:text-blue-300"
        >
          {tool.ctaLabel}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

function CategoryOverviewSection({
  category,
  title,
  subtitle,
  chapters,
  tools,
  chapterFilter,
  onNavigate,
}: {
  category: ToolCategory;
  title: string;
  subtitle: string;
  chapters: ChapterDefinition[];
  tools: EnrichedToolEntry[];
  chapterFilter: string;
  onNavigate: (page: PageId) => void;
}) {
  const isLab = category === 'lab';

  if (tools.length === 0) return null;

  const visibleChapters = chapters.filter(
    (ch) => chapterFilter === 'all' || ch.id === chapterFilter
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border ${
              isLab
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/60 dark:text-emerald-400'
                : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/60 dark:text-blue-400'
            }`}
          >
            {isLab ? (
              <FlaskConical className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Atom className="h-4 w-4" aria-hidden="true" />
            )}
          </span>
          <div>
            <h2 className="font-serif text-2xl font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              <KatexProse text={subtitle} />
            </p>
          </div>
        </div>
        <span
          className={`font-mono text-xs font-medium tabular-nums ${
            isLab ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
          }`}
        >
          {tools.length} {tools.length === 1 ? 'Module' : 'Modules'}
        </span>
      </div>

      <div className="mt-8 space-y-10">
        {visibleChapters.map((chapter) => {
          const chapterTools = tools.filter((t) => t.chapterId === chapter.id);
          if (chapterTools.length === 0) return null;
          return (
            <div key={chapter.id}>
              <div className="flex flex-col gap-1 border-b border-slate-200/80 pb-2.5 sm:flex-row sm:items-baseline sm:justify-between dark:border-slate-800">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-slate-100">
                    <span
                      className={`mr-2 font-sans text-xs font-semibold ${
                        isLab ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
                      }`}
                    >
                      Chapter {chapter.chapterNumber}
                    </span>
                    <span aria-hidden="true" className="mr-2 text-slate-300 dark:text-slate-600">
                      ·
                    </span>
                    {chapter.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                    <KatexProse text={chapter.learningFocus} />
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium text-slate-500 tabular-nums shrink-0 dark:text-slate-400">
                  {chapterTools.length} {chapterTools.length === 1 ? 'Module' : 'Modules'}
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {chapterTools.map((tool) => (
                  <ToolCard key={tool.id} tool={tool} onNavigate={onNavigate} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ChemistryToolsSection({
  activePage,
  onNavigate,
}: ChemistryToolsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<ToolCategory>('lab');
  const [chapterFilter, setChapterFilter] = useState<string>('all');
  const [overviewSearchInput, setOverviewSearchInput] = useState('');
  const [appliedOverviewQuery, setAppliedOverviewQuery] = useState('');
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherQuery, setSwitcherQuery] = useState('');
  const [mobileGroupTab, setMobileGroupTab] = useState<ToolCategory>('lab');
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isOverview = activePage === 'simulation';
  const activeIndex = CHEMISTRY_TOOLS.findIndex((tool) => tool.id === activePage);
  const activeTool = activeIndex >= 0 ? CHEMISTRY_TOOLS[activeIndex] : undefined;
  const prevTool =
    activeIndex >= 0
      ? CHEMISTRY_TOOLS[(activeIndex - 1 + CHEMISTRY_TOOLS.length) % CHEMISTRY_TOOLS.length]
      : undefined;
  const nextTool =
    activeIndex >= 0 ? CHEMISTRY_TOOLS[(activeIndex + 1) % CHEMISTRY_TOOLS.length] : undefined;

  useEffect(() => {
    setSwitcherOpen(false);
    setSwitcherQuery('');
    if (activeTool) {
      setMobileGroupTab(activeTool.category);
    }
  }, [activePage, activeTool]);

  useEffect(() => {
    if (!switcherOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [switcherOpen]);

  const availableChapters = useMemo(
    () => (categoryFilter === 'lab' ? LAB_CHAPTERS : THEORETICAL_CHAPTERS),
    [categoryFilter]
  );

  const handleCategoryChange = (nextCategory: ToolCategory) => {
    setCategoryFilter(nextCategory);
    setChapterFilter('all');
  };

  const normalizedQuery = switcherQuery.trim().toLowerCase();
  const matchesQuery = (tool: EnrichedToolEntry) => {
    if (!normalizedQuery) return true;
    const cleanTitle = stripLatex(tool.title).toLowerCase();
    const cleanScope = stripLatex(tool.scopeMeta).toLowerCase();
    const cleanSublabel = stripLatex(tool.sublabel).toLowerCase();
    const chapterText = `chapter ${tool.chapterNumber} ${tool.chapterTitle}`.toLowerCase();
    return (
      cleanTitle.includes(normalizedQuery) ||
      tool.title.toLowerCase().includes(normalizedQuery) ||
      cleanScope.includes(normalizedQuery) ||
      tool.moduleCode.toLowerCase().includes(normalizedQuery) ||
      cleanSublabel.includes(normalizedQuery) ||
      chapterText.includes(normalizedQuery)
    );
  };

  const filteredOverviewTools = useMemo(() => {
    const source = categoryFilter === 'lab' ? LAB_TOOLS : THEORETICAL_TOOLS;
    const q = appliedOverviewQuery.trim().toLowerCase();
    return source.filter((tool) => {
      if (chapterFilter !== 'all' && tool.chapterId !== chapterFilter) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        stripLatex(tool.title),
        tool.title,
        tool.moduleCode,
        stripLatex(tool.sublabel),
        stripLatex(tool.scopeMeta),
        stripLatex(tool.description),
        `chapter ${tool.chapterNumber} ${tool.chapterTitle}`,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [categoryFilter, chapterFilter, appliedOverviewQuery]);

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      {!isOverview && activeTool && (
        <div className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
          <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
              <a
                href="#simulation"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('simulation');
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0 dark:text-blue-400 dark:hover:text-blue-300"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Simulation
              </a>
              <span aria-hidden="true" className="hidden lg:inline shrink-0 text-slate-300 dark:text-slate-600">
                /
              </span>
              <span
                className={`hidden lg:inline shrink-0 font-medium ${
                  activeTool.category === 'lab' ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
                }`}
              >
                {activeTool.category === 'lab' ? 'Lab Simulation' : 'Theoretical Simulation'}
              </span>
              <span aria-hidden="true" className="hidden md:inline shrink-0 text-slate-300 dark:text-slate-600">
                /
              </span>
              <span className="hidden md:inline truncate max-w-[240px] text-slate-500 dark:text-slate-400">
                Chapter {activeTool.chapterNumber}: {activeTool.chapterTitle}
              </span>
              <span aria-hidden="true" className="shrink-0 text-slate-300 dark:text-slate-600">
                /
              </span>
              <span className="truncate text-slate-800 font-medium dark:text-slate-100">
                <KatexProse text={activeTool.title} />
              </span>
            </div>

            <nav
              aria-label="Simulation switcher"
              className="flex items-center gap-1.5 self-start sm:self-auto shrink-0"
            >
              {prevTool && (
                <button
                  type="button"
                  onClick={() => onNavigate(prevTool.id)}
                  aria-label={`Previous tool: ${stripLatex(prevTool.title)}`}
                  title={`Previous: ${stripLatex(prevTool.title)}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <div ref={switcherRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={switcherOpen}
                  onClick={() => {
                    setSwitcherOpen((prev) => {
                      const next = !prev;
                      if (next) {
                        window.setTimeout(() => searchInputRef.current?.focus(), 20);
                      }
                      return next;
                    });
                  }}
                  className="inline-flex h-8 max-w-[240px] items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer sm:max-w-[300px] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-600 dark:hover:bg-slate-700"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`font-mono text-[11px] font-semibold shrink-0 ${
                        activeTool.category === 'lab' ? 'text-emerald-700 dark:text-emerald-400' : 'text-blue-700 dark:text-blue-400'
                      }`}
                    >
                      {activeTool.moduleCode}
                    </span>
                    <span className="text-slate-300 shrink-0 dark:text-slate-600" aria-hidden="true">
                      ·
                    </span>
                    <span className="truncate">
                      <KatexProse text={activeTool.title} />
                    </span>
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform dark:text-slate-400 ${
                      switcherOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {switcherOpen && (
                  <div
                    role="dialog"
                    aria-label="Quick experiment and tool switcher"
                    className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,720px)] rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg sm:left-auto sm:right-0 dark:border-slate-700 dark:bg-slate-900"
                  >
                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                      <div className="relative flex-1 min-w-[180px]">
                        <Search
                          className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                          aria-hidden="true"
                        />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={switcherQuery}
                          onChange={(e) => setSwitcherQuery(e.target.value)}
                          placeholder="Filter experiments, chapters, or topics..."
                          className="h-8 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-950"
                        />
                        {switcherQuery && (
                          <button
                            type="button"
                            onClick={() => setSwitcherQuery('')}
                            aria-label="Clear filter"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:text-slate-200"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      <select
                        aria-label="Filter mobile tool directory group"
                        value={mobileGroupTab}
                        onChange={(e) => setMobileGroupTab(e.target.value as ToolCategory)}
                        className="h-8 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none cursor-pointer sm:hidden dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      >
                        <option value="lab">Labs ({LAB_TOOLS.length})</option>
                        <option value="theoretical">Theory ({THEORETICAL_TOOLS.length})</option>
                      </select>
                    </div>

                    <div className="mt-3 max-h-[68vh] overflow-y-auto grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div
                        className={`${
                          mobileGroupTab === 'lab' || normalizedQuery ? 'block' : 'hidden sm:block'
                        }`}
                      >
                        <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                          <span className="inline-flex items-center gap-1.5">
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                            Lab Simulation
                          </span>
                          <span className="font-mono tabular-nums">{LAB_TOOLS.length}</span>
                        </div>
                        <div className="space-y-2.5">
                          {LAB_CHAPTERS.map((chapter) => {
                            const chapterTools = LAB_TOOLS.filter(
                              (tool) => tool.chapterId === chapter.id && matchesQuery(tool)
                            );
                            if (chapterTools.length === 0) return null;
                            return (
                              <div key={chapter.id}>
                                <p className="px-2 pb-1 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                                  Ch. {chapter.chapterNumber} · {chapter.title}
                                </p>
                                <div className="space-y-0.5">
                                  {chapterTools.map((tool) => {
                                    const isSelected = tool.id === activeTool.id;
                                    return (
                                      <button
                                        key={tool.id}
                                        type="button"
                                        onClick={() => {
                                          setSwitcherOpen(false);
                                          onNavigate(tool.id);
                                        }}
                                        className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                          isSelected
                                            ? 'bg-emerald-50 font-semibold text-emerald-900 dark:bg-emerald-950/70 dark:text-emerald-200'
                                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                                        }`}
                                      >
                                        <span className="flex min-w-0 items-center gap-2">
                                          <span
                                            className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                              isSelected ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-400 dark:text-slate-500'
                                            }`}
                                          >
                                            {String(tool.moduleNumber).padStart(2, '0')}
                                          </span>
                                          <span className="truncate">
                                            <KatexProse text={tool.title} />
                                          </span>
                                        </span>
                                        {isSelected && (
                                          <Check
                                            className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div
                        className={`${
                          mobileGroupTab === 'theoretical' || normalizedQuery
                            ? 'block'
                            : 'hidden sm:block'
                        } sm:border-l sm:border-slate-100 sm:pl-4 dark:sm:border-slate-800`}
                      >
                        <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-semibold text-blue-700 dark:text-blue-400">
                          <span className="inline-flex items-center gap-1.5">
                            <Atom className="h-3.5 w-3.5" aria-hidden="true" />
                            Theoretical Simulation
                          </span>
                          <span className="font-mono tabular-nums">
                            {THEORETICAL_TOOLS.length}
                          </span>
                        </div>
                        <div className="space-y-2.5">
                          {THEORETICAL_CHAPTERS.map((chapter) => {
                            const chapterTools = THEORETICAL_TOOLS.filter(
                              (tool) => tool.chapterId === chapter.id && matchesQuery(tool)
                            );
                            if (chapterTools.length === 0) return null;
                            return (
                              <div key={chapter.id}>
                                <p className="px-2 pb-1 text-[10px] font-semibold text-slate-400 dark:text-slate-500">
                                  Ch. {chapter.chapterNumber} · {chapter.title}
                                </p>
                                <div className="space-y-0.5">
                                  {chapterTools.map((tool) => {
                                    const isSelected = tool.id === activeTool.id;
                                    return (
                                      <button
                                        key={tool.id}
                                        type="button"
                                        onClick={() => {
                                          setSwitcherOpen(false);
                                          onNavigate(tool.id);
                                        }}
                                        className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                          isSelected
                                            ? 'bg-blue-50 font-semibold text-blue-900 dark:bg-blue-950/70 dark:text-blue-200'
                                            : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                                        }`}
                                      >
                                        <span className="flex min-w-0 items-center gap-2">
                                          <span
                                            className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                              isSelected ? 'text-blue-700 dark:text-blue-400' : 'text-slate-400 dark:text-slate-500'
                                            }`}
                                          >
                                            {String(tool.moduleNumber).padStart(2, '0')}
                                          </span>
                                          <span className="truncate">
                                            <KatexProse text={tool.title} />
                                          </span>
                                        </span>
                                        {isSelected && (
                                          <Check
                                            className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-blue-400"
                                            aria-hidden="true"
                                          />
                                        )}
                                      </button>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {normalizedQuery &&
                      !LAB_TOOLS.some(matchesQuery) &&
                      !THEORETICAL_TOOLS.some(matchesQuery) && (
                        <p className="py-4 text-center text-xs text-slate-500 dark:text-slate-400">
                          No experiments match &ldquo;{switcherQuery}&rdquo;.
                        </p>
                      )}
                  </div>
                )}
              </div>

              {nextTool && (
                <button
                  type="button"
                  onClick={() => onNavigate(nextTool.id)}
                  aria-label={`Next tool: ${stripLatex(nextTool.title)}`}
                  title={`Next: ${stripLatex(nextTool.title)}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-slate-100"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </nav>
          </div>
        </div>
      )}

      {isOverview ? (
        <>
          <PageHeader
            kicker="Interactive Chemistry Workbench · 3D Labs & Theoretical Models"
            title="Simulation"
            description={
              <>
                Interactive{' '}
                <strong className="font-semibold text-slate-900 dark:text-slate-100">
                  3D laboratory experiments and theoretical chemistry models
                </strong>{' '}
                designed to build physical intuition through hands-on manipulation, organized by
                chapter across atomic structure, spectroscopy, bonding, kinetics, and equilibria.
              </>
            }
            aside={
              <>
                <span className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  Select Category
                </span>
                <div
                  role="tablist"
                  aria-label="Simulation category"
                  className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-950/80"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === 'lab'}
                    onClick={() => handleCategoryChange('lab')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                      categoryFilter === 'lab'
                        ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <FlaskConical
                      className={`h-4 w-4 shrink-0 ${
                        categoryFilter === 'lab'
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Lab Simulation</span>
                  </button>

                  <button
                    type="button"
                    role="tab"
                    aria-selected={categoryFilter === 'theoretical'}
                    onClick={() => handleCategoryChange('theoretical')}
                    className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      categoryFilter === 'theoretical'
                        ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Atom
                      className={`h-4 w-4 shrink-0 ${
                        categoryFilter === 'theoretical'
                          ? 'text-blue-700 dark:text-blue-400'
                          : 'text-slate-400 dark:text-slate-500'
                      }`}
                      aria-hidden="true"
                    />
                    <span>Theoretical</span>
                  </button>
                </div>
                <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                  {categoryFilter === 'lab'
                    ? `3D Laboratory Apparatus · Particle Physics, Spectroscopy & Benchtop Labs (${LAB_TOOLS.length} Modules)`
                    : `Quantum Mechanics & Bonding · Orbitals, VSEPR, Equilibria & MO Theory (${THEORETICAL_TOOLS.length} Modules)`}
                </p>
              </>
            }
          />

          <section className="border-b border-slate-200 bg-slate-50 py-8 sm:py-10 dark:border-slate-800 dark:bg-slate-950">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col gap-3 border-b border-slate-200 pb-5 dark:border-slate-800 md:flex-row md:items-end">
                <div className="flex w-full flex-col gap-1 md:w-72 md:shrink-0">
                  <label
                    htmlFor="simulation-chapter"
                    className="font-sans text-[11px] font-semibold text-slate-500 dark:text-slate-400"
                  >
                    Chapter
                  </label>
                  <select
                    id="simulation-chapter"
                    value={chapterFilter}
                    onChange={(e) => setChapterFilter(e.target.value)}
                    className="h-9 w-full truncate rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
                  >
                    <option value="all">All Chapters</option>
                    {availableChapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch. {ch.chapterNumber} · {ch.title}
                      </option>
                    ))}
                  </select>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setAppliedOverviewQuery(overviewSearchInput);
                  }}
                  className="flex min-w-0 flex-1 flex-col gap-1"
                >
                  <label
                    htmlFor="simulation-search"
                    className="font-sans text-[11px] font-semibold text-slate-500 dark:text-slate-400"
                  >
                    Search Simulations
                  </label>
                  <div className="flex items-center gap-2">
                    <div className="relative min-w-0 flex-1">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                        aria-hidden="true"
                      />
                      <input
                        id="simulation-search"
                        type="text"
                        value={overviewSearchInput}
                        onChange={(e) => {
                          const nextVal = e.target.value;
                          setOverviewSearchInput(nextVal);
                          setAppliedOverviewQuery(nextVal);
                        }}
                        placeholder="Search modules, chapters, or topics..."
                        className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-8 text-xs text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-500"
                      />
                      {overviewSearchInput && (
                        <button
                          type="button"
                          onClick={() => {
                            setOverviewSearchInput('');
                            setAppliedOverviewQuery('');
                          }}
                          aria-label="Clear search"
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:text-slate-200"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 font-sans text-xs font-semibold text-white shadow-xs hover:bg-blue-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-500"
                    >
                      <Search className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Search</span>
                    </button>
                  </div>
                </form>
              </div>

              <div className="mt-8">
                {filteredOverviewTools.length === 0 ? (
                  <div className="rounded-xl border border-slate-200 bg-paper p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                    <Search
                      className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500"
                      aria-hidden="true"
                    />
                    <h2 className="mt-3 font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
                      No matching simulations
                    </h2>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      Try another search term, choose a different chapter, or switch simulation
                      categories above.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setOverviewSearchInput('');
                        setAppliedOverviewQuery('');
                        setChapterFilter('all');
                      }}
                      className="mt-4 inline-flex items-center rounded-lg border border-slate-300 bg-white px-4 py-2 font-sans text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                    >
                      Reset Filters
                    </button>
                  </div>
                ) : categoryFilter === 'lab' ? (
                  <CategoryOverviewSection
                    category="lab"
                    title="Lab Simulation"
                    subtitle="3D laboratory apparatus, particle experiments, spectroscopy, and analytical benchtop simulations."
                    chapters={LAB_CHAPTERS}
                    tools={filteredOverviewTools}
                    chapterFilter={chapterFilter}
                    onNavigate={onNavigate}
                  />
                ) : (
                  <CategoryOverviewSection
                    category="theoretical"
                    title="Theoretical Simulation"
                    subtitle="Quantum mechanics, molecular structure, bonding theory, and equilibrium computational models."
                    chapters={THEORETICAL_CHAPTERS}
                    tools={filteredOverviewTools}
                    chapterFilter={chapterFilter}
                    onNavigate={onNavigate}
                  />
                )}
              </div>
            </div>
          </section>
        </>
      ) : (
        <ErrorBoundary
          resetKey={activePage}
          title="Simulation Viewport Interrupted"
          description="This simulation encountered an error while rendering. Use the tool switcher above to open another module or retry."
          retryLabel="Retry Module"
        >
          <Suspense
            fallback={
              <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
                <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
              </div>
            }
          >
            {activePage === 'periodic-table' && <PeriodicTableSection />}
            {activePage === 'atomic-orbitals' && <AtomicOrbitalsSection />}
            {activePage === 'molecular-orbitals' && <MolecularOrbitalsSection />}
            {activePage === 'molecular-geometry' && <VseprWorkbench />}
            {activePage === 'hsab' && <HsabSection />}
            {activePage === 'crystal-field' && <CrystalFieldSection />}
            {activePage === 'cathode-ray' && <CathodeRaySection />}
            {activePage === 'gold-foil' && <GoldFoilSection />}
            {activePage === 'oil-drop' && <OilDropSection />}
            {activePage === 'titration' && <TitrationSection />}
            {activePage === 'spectrophotometry' && <SpectrophotometrySection />}
            {activePage === 'calorimetry' && <CalorimetrySection />}
            {activePage === 'galvanic-cell' && <GalvanicCellSection />}
            {activePage === 'flame-test' && <FlameTestSection />}
            {activePage === 'gas-laws' && <GasLawsSection />}
            {activePage === 'kinetics-lab' && <KineticsSection />}
            {activePage === 'electrolysis-lab' && <ElectrolysisSection />}
            {activePage === 'distillation-lab' && <DistillationSection />}
            {activePage === 'chromatography-lab' && <ChromatographySection />}
            {activePage === 'equation-balancer' && <EquationBalancerSection />}
            {activePage === 'morse-oscillator' && <MorseOscillatorSection />}
            {activePage === 'thermodynamics-phase' && <ThermodynamicsSection />}
            {activePage === 'speciation-equilibria' && <SpeciationSection />}
            {activePage === 'pourbaix-diagram' && <PourbaixSection />}
            {activePage === 'dewar-chatt-duncanson' && <DewarChattSection />}
            {activePage === 'particle-box' && <ParticleBoxSection />}
            {activePage === 'huckel-mo' && <HuckelMoSection />}
            {activePage === 'rydberg-spectroscopy' && <RydbergPrismSection />}
            {activePage === 'cyclic-voltammetry' && <CyclicVoltammetrySection />}
            {activePage === 'slater-shielding' && <SlaterShieldingSection />}
          </Suspense>
        </ErrorBoundary>
      )}
    </div>
  );
}
