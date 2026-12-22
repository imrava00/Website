import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownUp,
  Atom,
  BookOpen,
  ChevronDown,
  Eye,
  EyeOff,
  FlaskConical,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Search,
} from 'lucide-react';
import type { ProblemSetDiscipline, ProblemSetEntry } from '../types/problemSets';
import { LatexDocument, LatexInlineText } from './LatexDocument';
import { PageHeader } from './PageHeader';

const DISCIPLINE_CAPTION: Record<ProblemSetDiscipline, string> = {
  'Advanced Chemistry': 'Advanced Chemistry · Olympiad, Physical & Conceptual DFT Sets',
  'Advanced Physics': 'Advanced Physics · Quantum Mechanics & Quantum Field Theory',
  'Advanced Mathematics': 'Advanced Mathematics · Real Analysis, Calculus & Olympiad Proofs',
};

export function ProblemSetsSection() {
  const [problemSets, setProblemSets] = useState<ProblemSetEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [disciplineFilter, setDisciplineFilter] =
    useState<ProblemSetDiscipline>('Advanced Chemistry');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [expandAllSolutions, setExpandAllSolutions] = useState(false);
  const [problemCount, setProblemCount] = useState(0);
  const [activeProblemNumber, setActiveProblemNumber] = useState<number | null>(null);
  const [showArchive, setShowArchive] = useState(true);
  const [mobileArchiveOpen, setMobileArchiveOpen] = useState(false);

  const loadFallbackSeeds = useCallback(async () => {
    const { SEED_PROBLEM_SETS } = await import('../data/seedProblemSets');
    const publishedSeeds = SEED_PROBLEM_SETS.filter((item) => item.status === 'published');
    setProblemSets(publishedSeeds);
    setActiveId((prev) =>
      prev && publishedSeeds.some((item) => item.id === prev)
        ? prev
        : publishedSeeds[0]?.id ?? null
    );
  }, []);

  const fetchProblemSets = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/problem-sets', { cache: 'no-store' });
      const contentType = res.headers.get('content-type') ?? '';
      if (!res.ok || !contentType.includes('application/json')) {
        await loadFallbackSeeds();
        return;
      }
      const data = (await res.json()) as { problemSets?: ProblemSetEntry[] };
      const list = Array.isArray(data.problemSets) ? data.problemSets : [];
      setProblemSets(list);
      setActiveId((prev) =>
        prev && list.some((item) => item.id === prev) ? prev : list[0]?.id ?? null
      );
    } catch {
      await loadFallbackSeeds();
    } finally {
      setLoading(false);
    }
  }, [loadFallbackSeeds]);

  useEffect(() => {
    void fetchProblemSets();
  }, [fetchProblemSets]);

  const filteredSets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = problemSets.filter((item) => {
      if (item.discipline !== disciplineFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.setCode,
        item.title,
        item.summary,
        item.sourceNote,
        item.discipline,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return [...list].sort((a, b) => {
      const codeCmp = b.setCode.localeCompare(a.setCode, undefined, { numeric: true });
      const cmp = codeCmp !== 0 ? codeCmp : b.createdAt.localeCompare(a.createdAt);
      return sortOrder === 'newest' ? cmp : -cmp;
    });
  }, [problemSets, disciplineFilter, searchQuery, sortOrder]);

  const activeSet = useMemo(() => {
    if (filteredSets.length === 0) return null;
    return filteredSets.find((item) => item.id === activeId) ?? filteredSets[0];
  }, [filteredSets, activeId]);

  useEffect(() => {
    setActiveProblemNumber(null);
  }, [activeSet?.id]);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      <PageHeader
        kicker="Advanced Topics & Curated Problems · Worked Solutions"
        title="Problem Sets"
        description={
          <>
            A curated collection of{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              advanced problems and specialized topics
            </strong>{' '}
            across Chemistry, Physics, and Mathematics, featuring Olympiad-style challenges,
            rigorous derivations, and multi-step proofs with complete step-by-step solutions.
          </>
        }
        aside={
          <>
            <span className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
              Select Discipline
            </span>
            <div
              role="tablist"
              aria-label="Problem set discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-950/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={disciplineFilter === 'Advanced Chemistry'}
                onClick={() => setDisciplineFilter('Advanced Chemistry')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  disciplineFilter === 'Advanced Chemistry'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <FlaskConical
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'Advanced Chemistry'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Chemistry</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={disciplineFilter === 'Advanced Physics'}
                onClick={() => setDisciplineFilter('Advanced Physics')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 ${
                  disciplineFilter === 'Advanced Physics'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Atom
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'Advanced Physics'
                      ? 'text-indigo-700 dark:text-indigo-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Physics</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={disciplineFilter === 'Advanced Mathematics'}
                onClick={() => setDisciplineFilter('Advanced Mathematics')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  disciplineFilter === 'Advanced Mathematics'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <BookOpen
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'Advanced Mathematics'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Mathematics</span>
              </button>
            </div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
              {DISCIPLINE_CAPTION[disciplineFilter]}
            </p>
          </>
        }
        printHidden
      />

      <section className="mx-auto max-w-7xl px-3 py-7 sm:px-6 sm:py-9 lg:px-8 print:py-2">
        <div className="flex flex-col gap-2.5 border-b border-slate-200 pb-5 dark:border-slate-800 md:flex-row md:items-center print:hidden">
          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problem sets..."
              aria-label="Search problem sets"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-xs text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>

          <div className="flex flex-wrap shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowDownUp className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
              {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
            </button>

            <button
              type="button"
              onClick={() => setExpandAllSolutions((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {expandAllSolutions ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  Collapse Solutions
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  Expand Solutions
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowArchive((v) => !v)}
              className="hidden lg:inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showArchive ? (
                <>
                  <PanelLeftClose className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  Hide Index
                </>
              ) : (
                <>
                  <PanelLeftOpen className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  Show Index
                </>
              )}
            </button>
          </div>
        </div>

        {loading ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)]">
            <div className="space-y-3">
              <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-paper dark:border-slate-800 dark:bg-slate-900" />
              <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-paper dark:border-slate-800 dark:bg-slate-900" />
            </div>
            <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-paper dark:border-slate-800 dark:bg-slate-900" />
          </div>
        ) : errorMsg ? (
          <div className="mt-8 rounded-xl border border-rose-200 bg-paper p-8 text-center dark:border-rose-800 dark:bg-slate-900">
            <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{errorMsg}</p>
            <button
              type="button"
              onClick={() => void fetchProblemSets()}
              className="mt-4 inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              Retry Loading
            </button>
          </div>
        ) : filteredSets.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-paper p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <BookOpen className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <h2 className="mt-3 font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
              No matching problem sets
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Adjust your search query or switch disciplines, or publish a new entry from the Admin Studio.
            </p>
          </div>
        ) : (
          <div
            className={`mt-6 grid grid-cols-1 gap-6 lg:items-start ${
              showArchive
                ? 'lg:grid-cols-[264px_minmax(0,1fr)] xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-7'
                : 'lg:grid-cols-1'
            }`}
          >
            <div className="lg:hidden print:hidden">
              <button
                type="button"
                onClick={() => setMobileArchiveOpen((v) => !v)}
                aria-expanded={mobileArchiveOpen}
                className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-paper px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <BookOpen className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  <span className="truncate">
                    {activeSet
                      ? `${activeSet.setCode} · ${activeSet.discipline}`
                      : 'Problem Set Archive'}{' '}
                    ({filteredSets.length})
                  </span>
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                    mobileArchiveOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <aside
              aria-label="Published problem sets archive"
              className={`space-y-2.5 lg:sticky lg:top-20 print:hidden ${
                mobileArchiveOpen ? 'block' : 'hidden'
              } ${showArchive ? 'lg:block' : 'lg:hidden'}`}
            >
              <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>Published Archive</span>
                <span>
                  {filteredSets.length} {filteredSets.length === 1 ? 'set' : 'sets'}
                </span>
              </div>

              <div className="max-h-[58vh] lg:max-h-[70vh] divide-y divide-slate-200 overflow-y-auto rounded-xl border border-slate-200/90 bg-paper shadow-[0_1px_3px_rgba(30,27,24,0.04)] dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {filteredSets.map((item) => {
                  const isSelected = activeSet?.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setActiveId(item.id);
                        setMobileArchiveOpen(false);
                      }}
                      className={`block w-full px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/75 dark:bg-blue-950/50'
                          : 'bg-paper hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className={isSelected ? 'font-semibold text-blue-700 dark:text-blue-400' : 'font-medium'}>
                          {item.setCode}
                        </span>
                      </div>
                      <h2 className="mt-1 line-clamp-2 font-latex text-[14px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                        <LatexInlineText text={item.title} />
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {item.discipline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {activeSet && (
              <article className="min-w-0 rounded-xl border border-slate-200/90 bg-paper p-4 shadow-[0_1px_3px_rgba(30,27,24,0.04)] sm:p-7 lg:p-9 dark:border-slate-800 dark:bg-slate-900 print:border-slate-200 print:bg-white print:p-0 print:text-slate-900 print:shadow-none">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">{activeSet.setCode}</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeSet.discipline}</span>
                    </div>
                    <h2 className="mt-1.5 font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-[1.65rem]">
                      <LatexInlineText text={activeSet.title} />
                    </h2>
                    {(activeSet.sourceNote || activeSet.tags.length > 0) && (
                      <p className="mt-1.5 text-[13px] text-slate-500 dark:text-slate-400">
                        {activeSet.sourceNote && <LatexInlineText text={activeSet.sourceNote} />}
                        {activeSet.sourceNote && activeSet.tags.length > 0 && ' · '}
                        {activeSet.tags.length > 0 && activeSet.tags.join(', ')}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-paper px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <Printer className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                      Print
                    </button>
                  </div>
                </div>

                {problemCount > 1 && (
                  <div className="mt-4 flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-fit dark:bg-slate-800 print:hidden">
                    <button
                      type="button"
                      onClick={() => setActiveProblemNumber(null)}
                      className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        activeProblemNumber === null
                          ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      All ({problemCount})
                    </button>
                    {Array.from({ length: problemCount }, (_, i) => i + 1).map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setActiveProblemNumber(num)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          activeProblemNumber === num
                            ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                        }`}
                      >
                        Problem {num}
                      </button>
                    ))}
                  </div>
                )}

                <div className="mt-5">
                  <LatexDocument
                    source={activeSet.bodyTex}
                    defaultRevealSolutions={expandAllSolutions}
                    activeProblemNumber={activeProblemNumber}
                    onProblemCountChange={setProblemCount}
                  />
                </div>
              </article>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
