import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowDownUp,
  BookOpen,
  ChevronDown,
  Eye,
  EyeOff,
  PanelLeftClose,
  PanelLeftOpen,
  Printer,
  Search,
} from 'lucide-react';
import type { ProblemSetDiscipline, ProblemSetEntry } from '../types/problemSets';
import { LatexDocument, LatexInlineText } from './LatexDocument';
import { PageHeader } from './PageHeader';
import { useLanguage } from '../utils/language';

type DisciplineFilter = 'all' | ProblemSetDiscipline;

const DISCIPLINE_OPTIONS: Array<{ id: DisciplineFilter; label: string; labelId: string }> = [
  { id: 'all', label: 'All Disciplines', labelId: 'Semua Bidang' },
  { id: 'Advanced Chemistry', label: 'Advanced Chemistry', labelId: 'Kimia Lanjutan' },
  { id: 'Advanced Physics', label: 'Advanced Physics', labelId: 'Fisika Lanjutan' },
  { id: 'Advanced Mathematics', label: 'Advanced Mathematics', labelId: 'Matematika Lanjutan' },
];

export function ProblemSetsSection() {
  const { isId, t } = useLanguage();
  const [problemSets, setProblemSets] = useState<ProblemSetEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [disciplineFilter, setDisciplineFilter] = useState<DisciplineFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');
  const [expandAllSolutions, setExpandAllSolutions] = useState(false);
  const [problemCount, setProblemCount] = useState(0);
  const [activeProblemNumber, setActiveProblemNumber] = useState<number | null>(null);
  const [showArchive, setShowArchive] = useState(true);
  const [mobileArchiveOpen, setMobileArchiveOpen] = useState(false);

  const translateDiscipline = (d: ProblemSetDiscipline) => {
    const found = DISCIPLINE_OPTIONS.find((opt) => opt.id === d);
    return found ? (isId ? found.labelId : found.label) : d;
  };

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

  useEffect(() => {
    setActiveProblemNumber(null);
  }, [activeSet?.id]);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      <div translate="no" className="notranslate">
        <PageHeader
          kicker={t('Curated Practice & Solutions', 'Latihan Terkurasi & Solusi')}
          title={t('Problem Sets', 'Kumpulan Soal')}
          description={t(
            'Curated problem sets in advanced chemistry, physics, and mathematics, complete with step-by-step solutions.',
            'Kumpulan soal pilihan dalam kimia, fisika, dan matematika tingkat lanjut, lengkap dengan solusi langkah demi langkah.'
          )}
          printHidden
        />
      </div>

      <section className="mx-auto max-w-7xl px-3 py-7 sm:px-6 sm:py-9 lg:px-8 print:py-2">
        <div
          translate="no"
          className="notranslate flex flex-col gap-2.5 border-b border-slate-200 pb-5 dark:border-slate-800 md:flex-row md:items-center print:hidden"
        >
          <select
            id="problem-sets-discipline"
            aria-label={t('Filter by discipline', 'Saring berdasarkan bidang')}
            value={disciplineFilter}
            onChange={(e) => setDisciplineFilter(e.target.value as DisciplineFilter)}
            className="h-9 w-full shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 md:w-52"
          >
            {DISCIPLINE_OPTIONS.map((option) => (
              <option key={option.id} value={option.id}>
                {isId ? option.labelId : option.label}
              </option>
            ))}
          </select>

          <div className="relative min-w-0 flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search problem sets...', 'Cari kumpulan soal...')}
              aria-label={t('Search problem sets', 'Cari kumpulan soal')}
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
              {sortOrder === 'newest' ? t('Newest First', 'Terbaru') : t('Oldest First', 'Terlama')}
            </button>

            <button
              type="button"
              onClick={() => setExpandAllSolutions((v) => !v)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {expandAllSolutions ? (
                <>
                  <EyeOff className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  {t('Collapse Solutions', 'Tutup Solusi')}
                </>
              ) : (
                <>
                  <Eye className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                  {t('Expand Solutions', 'Buka Solusi')}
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
                  {t('Hide Index', 'Sembunyikan Indeks')}
                </>
              ) : (
                <>
                  <PanelLeftOpen className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                  {t('Show Index', 'Tampilkan Indeks')}
                </>
              )}
            </button>
          </div>
        </div>

        {isId && (
          <p
            translate="no"
            className="notranslate mt-3 font-sans text-xs text-slate-500 dark:text-slate-400 print:hidden"
          >
            Naskah soal dan solusi diterjemahkan melalui Google Translate dengan rumus matematika dan kimia tetap utuh.
          </p>
        )}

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
              {t('Retry Loading', 'Muat Ulang')}
            </button>
          </div>
        ) : filteredSets.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-paper p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <BookOpen className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <h2 className="mt-3 font-serif text-xl font-semibold text-slate-900 dark:text-slate-100">
              {t('No matching problem sets', 'Tidak ada kumpulan soal yang cocok')}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t(
                'Adjust your discipline filter or search query, or publish a new entry from the Admin Studio.',
                'Ubah filter bidang atau kata kunci pencarian, atau terbitkan entri baru melalui Admin Studio.'
              )}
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
                      ? `${activeSet.setCode} · ${translateDiscipline(activeSet.discipline)}`
                      : t('Problem Set Archive', 'Arsip Kumpulan Soal')}{' '}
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
              aria-label={t('Published problem sets archive', 'Arsip kumpulan soal terbit')}
              className={`space-y-2.5 lg:sticky lg:top-20 print:hidden ${
                mobileArchiveOpen ? 'block' : 'hidden'
              } ${showArchive ? 'lg:block' : 'lg:hidden'}`}
            >
              <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>{t('Published Archive', 'Arsip Terbit')}</span>
                <span>
                  {filteredSets.length}{' '}
                  {isId ? 'paket' : filteredSets.length === 1 ? 'set' : 'sets'}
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
                          {item.setCode} · {item.date}
                        </span>
                      </div>
                      <h2 className="mt-1 line-clamp-2 font-latex text-[14px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                        <LatexInlineText text={item.title} />
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {translateDiscipline(item.discipline)}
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
                      <span>{activeSet.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{translateDiscipline(activeSet.discipline)}</span>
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
                      {t('Print', 'Cetak')}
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
                      {t(`All (${problemCount})`, `Semua (${problemCount})`)}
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
                        {t(`Problem ${num}`, `Soal ${num}`)}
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
