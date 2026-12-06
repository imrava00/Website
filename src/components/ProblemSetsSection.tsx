import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownUp,
  BookOpen,
  Check,
  Copy,
  Eye,
  EyeOff,
  Printer,
  Search,
} from 'lucide-react';
import type { ProblemSetDiscipline, ProblemSetEntry } from '../types/problemSets';
import { SEED_PROBLEM_SETS } from '../data/seedProblemSets';
import { LatexDocument, LatexInlineText } from './LatexDocument';

type DisciplineFilter = 'all' | ProblemSetDiscipline;

const DISCIPLINE_TABS: Array<{ id: DisciplineFilter; label: string }> = [
  { id: 'all', label: 'All Sets' },
  { id: 'Chemistry Olympiad', label: 'Chemistry Olympiad' },
  { id: 'Mathematics Olympiad', label: 'Mathematics Olympiad' },
  { id: 'Physical & Quantum', label: 'Physical & Quantum' },
  { id: 'Organic & Inorganic', label: 'Organic & Inorganic' },
];

export function ProblemSetsSection() {
  const [problemSets, setProblemSets] = useState<ProblemSetEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [disciplineFilter, setDisciplineFilter] = useState<DisciplineFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [expandAllSolutions, setExpandAllSolutions] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchProblemSets = useCallback(async () => {
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/problem-sets');
      const contentType = res.headers.get('content-type') ?? '';
      if (!res.ok || !contentType.includes('application/json')) {
        const publishedSeeds = SEED_PROBLEM_SETS.filter((item) => item.status === 'published');
        setProblemSets(publishedSeeds);
        setActiveId((prev) =>
          prev && publishedSeeds.some((item) => item.id === prev)
            ? prev
            : publishedSeeds[0]?.id ?? null
        );
        return;
      }
      const data = (await res.json()) as { problemSets?: ProblemSetEntry[] };
      const list = Array.isArray(data.problemSets) ? data.problemSets : [];
      setProblemSets(list);
      setActiveId((prev) =>
        prev && list.some((item) => item.id === prev) ? prev : list[0]?.id ?? null
      );
    } catch {
      const publishedSeeds = SEED_PROBLEM_SETS.filter((item) => item.status === 'published');
      setProblemSets(publishedSeeds);
      setActiveId((prev) =>
        prev && publishedSeeds.some((item) => item.id === prev)
          ? prev
          : publishedSeeds[0]?.id ?? null
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProblemSets();
  }, [fetchProblemSets]);

  const filteredSets = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = problemSets.filter((item) => {
      if (disciplineFilter !== 'all' && item.discipline !== disciplineFilter) {
        return false;
      }
      if (!q) return true;
      const hay = [
        item.setCode,
        item.title,
        item.summary,
        item.sourceNote,
        item.discipline,
        item.difficulty,
        ...item.tags,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return [...list].sort((a, b) =>
      sortOrder === 'newest' ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)
    );
  }, [problemSets, disciplineFilter, searchQuery, sortOrder]);

  const activeSet = useMemo(() => {
    if (filteredSets.length === 0) return null;
    return filteredSets.find((item) => item.id === activeId) ?? filteredSets[0];
  }, [filteredSets, activeId]);

  const handleCopyLatex = async (entry: ProblemSetEntry) => {
    try {
      await navigator.clipboard.writeText(entry.bodyTex);
      setCopiedId(entry.id);
      window.setTimeout(() => setCopiedId((cur) => (cur === entry.id ? null : cur)), 1800);
    } catch {
      // Clipboard blocked in restricted browser contexts
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Editorial Header */}
      <div className="flex flex-col justify-between gap-5 border-b border-slate-200 pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium tracking-wide text-blue-700">
            Daily Writing · Problem Sets
          </p>
          <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Daily Problem Sets &amp; Mathematical Notes
          </h1>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
            Original Olympiad chemistry, physical chemistry, and mathematics problem sets typeset in
            LaTeX and KaTeX with interactive hints, aligned derivations, and complete worked
            solutions.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setExpandAllSolutions((v) => !v)}
            className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {expandAllSolutions ? (
              <>
                <EyeOff className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                Collapse Solutions
              </>
            ) : (
              <>
                <Eye className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                Expand Solutions
              </>
            )}
          </button>
        </div>
      </div>

      {/* Filter & Search Toolbar */}
      <div className="mt-6 flex flex-col gap-3 border-b border-slate-200 pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1">
          {DISCIPLINE_TABS.map((tab) => {
            const active = disciplineFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setDisciplineFilter(tab.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:w-64 sm:flex-none">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search problem sets..."
              aria-label="Search daily problem sets"
              className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20"
            />
          </div>

          <button
            type="button"
            onClick={() => setSortOrder((s) => (s === 'newest' ? 'oldest' : 'newest'))}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowDownUp className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
            {sortOrder === 'newest' ? 'Newest First' : 'Oldest First'}
          </button>
        </div>
      </div>

      {/* Content States */}
      {loading ? (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-3 lg:col-span-4">
            <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
            <div className="h-28 animate-pulse rounded-xl border border-slate-200 bg-white" />
          </div>
          <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white lg:col-span-8" />
        </div>
      ) : errorMsg ? (
        <div className="mt-8 rounded-xl border border-rose-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">{errorMsg}</p>
          <button
            type="button"
            onClick={() => void fetchProblemSets()}
            className="mt-4 inline-flex items-center rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 cursor-pointer"
          >
            Retry Loading
          </button>
        </div>
      ) : filteredSets.length === 0 ? (
        <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-slate-400" aria-hidden="true" />
          <h2 className="mt-3 font-serif text-xl font-semibold text-slate-900">
            No matching problem sets
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Adjust your discipline filter or search query, or publish a new entry from the Admin
            Studio.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left Archive Index */}
          <aside className="space-y-3 lg:col-span-4">
            <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-500 tabular-nums">
              <span>Published Archive</span>
              <span>
                {filteredSets.length} {filteredSets.length === 1 ? 'set' : 'sets'}
              </span>
            </div>

            <div className="divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
              {filteredSets.map((item) => {
                const isSelected = activeSet?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`block w-full p-4 text-left transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50/70'
                        : 'bg-white hover:bg-slate-50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 tabular-nums">
                      <span className={isSelected ? 'font-semibold text-blue-700' : 'font-medium'}>
                        {item.setCode} · {item.date}
                      </span>
                      <span>{item.difficulty}</span>
                    </div>
                    <h2 className="mt-1.5 font-serif text-base font-semibold leading-snug text-slate-900">
                      <LatexInlineText text={item.title} />
                    </h2>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      <LatexInlineText text={item.summary} />
                    </p>
                    <div className="mt-2 text-[11px] text-slate-500">
                      {item.discipline}
                      {item.tags.length > 0 ? ` · ${item.tags.slice(0, 3).join(' · ')}` : ''}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Right Manuscript Canvas */}
          {activeSet && (
            <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-start">
                <div>
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-blue-700">{activeSet.setCode}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSet.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSet.discipline}</span>
                    <span aria-hidden="true">·</span>
                    <span>{activeSet.difficulty}</span>
                  </div>
                  <h2 className="mt-2 font-serif text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    <LatexInlineText text={activeSet.title} />
                  </h2>
                  {activeSet.sourceNote && (
                    <p className="mt-1.5 text-xs font-medium text-slate-500">
                      <LatexInlineText text={activeSet.sourceNote} />
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0 print:hidden">
                  <button
                    type="button"
                    onClick={() => void handleCopyLatex(activeSet)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {copiedId === activeSet.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        Copied TeX
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                        Copy LaTeX
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Printer className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                    Print
                  </button>
                </div>
              </div>

              {activeSet.tags.length > 0 && (
                <div className="border-b border-slate-100 py-3 text-xs text-slate-500">
                  <span className="font-medium text-slate-700">Topics: </span>
                  {activeSet.tags.join(' · ')}
                </div>
              )}

              <div className="mt-6">
                <LatexDocument
                  source={activeSet.bodyTex}
                  defaultRevealSolutions={expandAllSolutions}
                />
              </div>
            </article>
          )}
        </div>
      )}
    </section>
  );
}
