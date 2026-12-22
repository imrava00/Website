import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  FileText,
  FlaskConical,
  Lightbulb,
  ListChecks,
  PanelLeft,
  Search,
  Sparkles,
  X,
} from 'lucide-react';
import { getMathSectionFromHash, type PageId } from '../App';
import {
  ALL_MATH_SECTION_SUMMARIES,
  getCachedMathChapter,
  getChapterSummary,
  getMathSectionSummaryById,
  loadMathChapter,
  MATH_CHAPTER_INDEX,
  type MathChapterGroup,
  type MathChapterSummary,
  type MathSectionEntry,
  type MathSectionSummary,
} from '../data/mathFoundationSyllabus';
import { KatexInline } from './KatexInline';
import { countDisplayEquations, LatexDocument, LatexInlineText } from './LatexDocument';
import { MathFoundationVisuals } from './MathFoundationVisuals';
import { PageHeader } from './PageHeader';
import {
  estimateReadingMinutes,
  ExpandableVisualFrame,
  LectureOutlineRail,
  ReadingProgressBar,
  StickyOutlineDropdown,
  type OutlineItem,
} from './LectureReadingHelpers';
import { stripLatex } from '../utils/latexText';
import { useLanguage } from '../utils/language';
import { MATH_CHAPTER_TITLES_ID, translateDifficultyLabel } from '../data/idCatalogTranslations';

interface MathFoundationSectionProps {
  onNavigate: (page: PageId) => void;
  embedded?: boolean;
}

type LectureMode = 'notes' | 'practice' | 'formulas';

const STORAGE_KEY_COMPLETED = 'math_lectures_completed_sections_v1';
const STORAGE_KEY_ACTIVE = 'math_lectures_active_section_v1';
const LEGACY_STORAGE_KEY_COMPLETED = 'math_foundation_completed_sections_v1';
const LEGACY_STORAGE_KEY_ACTIVE = 'math_foundation_active_section_v1';

function loadCompletedSet(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY_COMPLETED) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY_COMPLETED);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed)
      ? new Set(parsed.filter((item): item is string => typeof item === 'string'))
      : new Set();
  } catch {
    return new Set();
  }
}

function normalizeSearchText(text: string): string {
  return text
    .replace(/[–—−]/g, '-')
    .replace(/[’‘]/g, "'")
    .toLowerCase();
}

export function MathFoundationSection({
  onNavigate,
  embedded = false,
}: MathFoundationSectionProps) {
  const { isId, t } = useLanguage();
  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    if (typeof window === 'undefined') return '1-1';
    const fromHash = getMathSectionFromHash();
    if (fromHash && getMathSectionSummaryById(fromHash)) return fromHash;
    const saved =
      window.localStorage.getItem(STORAGE_KEY_ACTIVE) ??
      window.localStorage.getItem(LEGACY_STORAGE_KEY_ACTIVE);
    return saved && getMathSectionSummaryById(saved) ? saved : '1-1';
  });

  const [lectureMode, setLectureMode] = useState<LectureMode>('notes');
  const [syllabusQuery, setSyllabusQuery] = useState('');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [expandedChapters, setExpandedChapters] = useState<Record<number, boolean>>({});
  const [objectivesOpen, setObjectivesOpen] = useState(false);

  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedSet());

  const [openExampleSolutions, setOpenExampleSolutions] = useState<Record<string, boolean>>({});
  const [openPracticeHints, setOpenPracticeHints] = useState<Record<string, boolean>>({});
  const [openPracticeSolutions, setOpenPracticeSolutions] = useState<Record<string, boolean>>({});

  const activeSectionMeta: MathSectionSummary = useMemo(
    () => getMathSectionSummaryById(activeSectionId) ?? ALL_MATH_SECTION_SUMMARIES[0],
    [activeSectionId]
  );

  const activeChapterMeta: MathChapterSummary = useMemo(
    () => getChapterSummary(activeSectionMeta.chapterNumber) ?? MATH_CHAPTER_INDEX[0],
    [activeSectionMeta.chapterNumber]
  );

  const [loadedChapter, setLoadedChapter] = useState<MathChapterGroup | null>(
    () => getCachedMathChapter(activeSectionMeta.chapterNumber) ?? null
  );
  const [chapterLoadError, setChapterLoadError] = useState<string | null>(null);

  useEffect(() => {
    const targetChapter = activeSectionMeta.chapterNumber;
    const cached = getCachedMathChapter(targetChapter);
    if (cached) {
      setLoadedChapter(cached);
      setChapterLoadError(null);
      return;
    }

    let cancelled = false;
    setLoadedChapter(null);
    setChapterLoadError(null);
    void loadMathChapter(targetChapter)
      .then((ch) => {
        if (!cancelled) setLoadedChapter(ch);
      })
      .catch(() => {
        if (!cancelled) setChapterLoadError('Failed to load chapter content. Please retry.');
      });

    return () => {
      cancelled = true;
    };
  }, [activeSectionMeta.chapterNumber]);

  const activeSection: MathSectionEntry | null = useMemo(() => {
    if (!loadedChapter || loadedChapter.number !== activeSectionMeta.chapterNumber) {
      return null;
    }
    return loadedChapter.sections.find((s) => s.id === activeSectionMeta.id) ?? null;
  }, [loadedChapter, activeSectionMeta.chapterNumber, activeSectionMeta.id]);

  const getMathChapterTitle = (num: number, fallback: string) =>
    isId ? (MATH_CHAPTER_TITLES_ID[num] ?? fallback) : fallback;

  const activeLinearIndex = useMemo(
    () => ALL_MATH_SECTION_SUMMARIES.findIndex((s) => s.id === activeSectionMeta.id),
    [activeSectionMeta.id]
  );

  const prevSection =
    activeLinearIndex > 0 ? ALL_MATH_SECTION_SUMMARIES[activeLinearIndex - 1] : undefined;
  const nextSection =
    activeLinearIndex >= 0 && activeLinearIndex < ALL_MATH_SECTION_SUMMARIES.length - 1
      ? ALL_MATH_SECTION_SUMMARIES[activeLinearIndex + 1]
      : undefined;

  useEffect(() => {
    const syncSectionFromHash = () => {
      const fromHash = getMathSectionFromHash();
      if (fromHash && getMathSectionSummaryById(fromHash)) {
        setActiveSectionId(fromHash);
        setOpenExampleSolutions({});
        setOpenPracticeHints({});
        setOpenPracticeSolutions({});
        setSidebarOpen(false);
      }
    };
    window.addEventListener('hashchange', syncSectionFromHash);
    window.addEventListener('popstate', syncSectionFromHash);
    return () => {
      window.removeEventListener('hashchange', syncSectionFromHash);
      window.removeEventListener('popstate', syncSectionFromHash);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_ACTIVE, activeSectionMeta.id);
    } catch {
    }
  }, [activeSectionMeta.id]);

  const selectSection = (sectionId: string, preferredMode: LectureMode = 'notes') => {
    setActiveSectionId(sectionId);
    setLectureMode(preferredMode);
    setObjectivesOpen(false);
    setOpenExampleSolutions({});
    setOpenPracticeHints({});
    setOpenPracticeSolutions({});
    setSidebarOpen(false);
    if (typeof window !== 'undefined') {
      const h = window.location.hash.toLowerCase();
      if (
        h.startsWith('#lectures') ||
        h.startsWith('#math-lectures') ||
        h.startsWith('#math-foundation')
      ) {
        window.history.replaceState(null, '', `#lectures?subject=math&section=${sectionId}`);
      }
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    if (!sidebarOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [sidebarOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      if (e.key === 'Escape' && sidebarOpen) {
        e.preventDefault();
        setSidebarOpen(false);
        return;
      }
      if (sidebarOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === 'ArrowLeft' && prevSection) {
        e.preventDefault();
        selectSection(prevSection.id);
      } else if (e.key === 'ArrowRight' && nextSection) {
        e.preventDefault();
        selectSection(nextSection.id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevSection, nextSection, sidebarOpen]);

  const toggleChapter = (chapterNum: number) => {
    setExpandedChapters((prev) => ({ ...prev, [chapterNum]: !prev[chapterNum] }));
  };

  const hasAnyExpandedChapter = Object.values(expandedChapters).some(Boolean);
  const collapseAllChapters = () => {
    setExpandedChapters({});
  };

  const toggleCompleted = (sectionId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      try {
        window.localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify([...next]));
      } catch {
      }
      return next;
    });
  };

  const normalizedQuery = normalizeSearchText(syllabusQuery.trim());

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return MATH_CHAPTER_INDEX;
    return MATH_CHAPTER_INDEX.map((chapter) => {
      const chapterMatches =
        normalizeSearchText(chapter.title).includes(normalizedQuery) ||
        normalizeSearchText(chapter.subtitle).includes(normalizedQuery) ||
        `chapter ${chapter.number}`.includes(normalizedQuery) ||
        `ch ${chapter.number}`.includes(normalizedQuery);

      const matchedSections = chapter.sections.filter(
        (sec) =>
          chapterMatches ||
          normalizeSearchText(sec.title).includes(normalizedQuery) ||
          sec.sectionCode.toLowerCase().includes(normalizedQuery) ||
          sec.searchTerms.some((term) => normalizeSearchText(term).includes(normalizedQuery))
      );

      return { ...chapter, sections: matchedSections };
    }).filter((chapter) => chapter.sections.length > 0);
  }, [normalizedQuery]);

  const activeSectionDisplayTitle = activeSection?.title ?? activeSectionMeta.title;
  const activeChemConnections =
    activeSection?.chemistryConnections ?? activeSectionMeta.chemistryConnections;

  const workedExamples = activeSection?.workedExamples ?? [];
  const practiceProblems = activeSection?.practiceProblems ?? [];

  const lectureBlockEquationStarts = useMemo(() => {
    const starts: number[] = [];
    let nextEq = 1 + countDisplayEquations(activeSection?.overviewTex ?? '', true);
    for (const block of activeSection?.lectureBlocks ?? []) {
      starts.push(nextEq);
      nextEq += countDisplayEquations(block.bodyTex, true);
    }
    return starts;
  }, [activeSection]);

  const workedExampleSolutionStarts = useMemo(
    () =>
      workedExamples.map(
        (example) => 1 + countDisplayEquations(example.promptTex, true)
      ),
    [workedExamples]
  );

  const practiceSolutionStarts = useMemo(
    () =>
      practiceProblems.map(
        (problem) => 1 + countDisplayEquations(problem.promptTex, true)
      ),
    [practiceProblems]
  );
  const allExamplesOpen =
    workedExamples.length > 0 && workedExamples.every((ex) => !!openExampleSolutions[ex.id]);
  const allPracticeSolutionsOpen =
    practiceProblems.length > 0 && practiceProblems.every((p) => !!openPracticeSolutions[p.id]);
  const practiceWithHints = practiceProblems.filter((p) => !!p.hintTex);
  const allPracticeHintsOpen =
    practiceWithHints.length > 0 && practiceWithHints.every((p) => !!openPracticeHints[p.id]);
  const hasAnySolutions = workedExamples.length > 0 || practiceProblems.length > 0;
  const allSectionSolutionsOpen =
    hasAnySolutions &&
    (workedExamples.length === 0 || allExamplesOpen) &&
    (practiceProblems.length === 0 || allPracticeSolutionsOpen);

  const toggleAllExampleSolutions = () => {
    const nextValue = !allExamplesOpen;
    const next: Record<string, boolean> = {};
    for (const ex of workedExamples) next[ex.id] = nextValue;
    setOpenExampleSolutions(next);
  };

  const toggleAllPracticeSolutions = () => {
    const nextValue = !allPracticeSolutionsOpen;
    const next: Record<string, boolean> = {};
    for (const p of practiceProblems) next[p.id] = nextValue;
    setOpenPracticeSolutions(next);
  };

  const toggleAllPracticeHints = () => {
    const nextValue = !allPracticeHintsOpen;
    const next: Record<string, boolean> = {};
    for (const p of practiceWithHints) next[p.id] = nextValue;
    setOpenPracticeHints(next);
  };

  const toggleAllSectionSolutions = () => {
    const nextValue = !allSectionSolutionsOpen;
    const nextExamples: Record<string, boolean> = {};
    for (const ex of workedExamples) nextExamples[ex.id] = nextValue;
    const nextPractice: Record<string, boolean> = {};
    for (const p of practiceProblems) nextPractice[p.id] = nextValue;
    setOpenExampleSolutions(nextExamples);
    setOpenPracticeSolutions(nextPractice);
    if (!nextValue) {
      setOpenPracticeHints({});
    }
  };

  const jumpToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isCompleted = completedIds.has(activeSectionMeta.id);

  const outlineItems = useMemo<OutlineItem[]>(() => {
    if (!activeSection || activeSection.status !== 'published') return [];
    const items: OutlineItem[] = [];
    if (activeSection.overviewTex || activeSection.learningObjectives.length > 0) {
      items.push({ id: 'lecture-overview', label: t('Overview', 'Ringkasan') });
    }
    for (const block of activeSection.lectureBlocks ?? []) {
      items.push({ id: block.id, label: block.heading, useLatex: true });
    }
    if (activeSection.visualId) {
      items.push({ id: 'lecture-visual', label: t('Visual Intuition', 'Intuisi Visual') });
    }
    if (workedExamples.length > 0) {
      items.push({
        id: 'lecture-examples',
        label: t(`Worked Examples (${workedExamples.length})`, `Contoh Soal (${workedExamples.length})`),
      });
    }
    return items;
  }, [activeSection, workedExamples.length, t]);

  const readingMinutes = useMemo(() => {
    if (!activeSection || activeSection.status !== 'published') return 0;
    return estimateReadingMinutes([
      activeSection.overviewTex,
      ...(activeSection.lectureBlocks?.map((b) => b.bodyTex) ?? []),
      ...workedExamples.map((ex) => `${ex.promptTex} ${ex.solutionTex}`),
    ]);
  }, [activeSection, workedExamples]);

  const showOutlineRail = lectureMode === 'notes' && outlineItems.length >= 2;

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      {!embedded && (
        <PageHeader
          kicker={t('Undergraduate & Olympiad Mathematics Curriculum', 'Kurikulum Matematika Sarjana & Olimpiade')}
          title={t('Math Learning Materials', 'Materi Belajar Matematika')}
          description={t(
            'Step-by-step mathematical methods for undergraduate students and Olympiad preparation, organized by chapter and section from foundational proofs to worked examples and practice sets.',
            'Metode matematika langkah demi langkah untuk mahasiswa sarjana dan persiapan Olimpiade, disusun per bab dan subbab mulai dari pembuktian dasar hingga contoh soal dan latihan.'
          )}
          printHidden
        />
      )}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('Math chapters and sections', 'Daftar bab dan subbab materi matematika')}
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] transition-opacity"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label={t('Math syllabus navigation', 'Navigasi silabus materi matematika')}
            className="relative z-10 flex h-full w-[340px] max-w-[88vw] flex-col border-r border-slate-200 bg-paper shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="shrink-0 border-b border-slate-200 p-4 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <BookOpen
                    className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  <span className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {t('Table of Contents', 'Daftar Isi Materi')}
                  </span>
                </div>
                <div className="flex items-center gap-2.5">
                  {hasAnyExpandedChapter && (
                    <button
                      type="button"
                      onClick={collapseAllChapters}
                      className="text-xs font-medium text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                    >
                      {t('Collapse all', 'Tutup semua')}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    aria-label={t('Close chapters sidebar', 'Tutup daftar bab')}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between text-xs text-slate-500 tabular-nums dark:text-slate-400">
                <span>
                  {MATH_CHAPTER_INDEX.length} {t('chapters', 'bab')}
                </span>
                <span>
                  {completedIds.size}/{ALL_MATH_SECTION_SUMMARIES.length} {t('completed', 'selesai')}
                </span>
              </div>

              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="text"
                  value={syllabusQuery}
                  onChange={(e) => setSyllabusQuery(e.target.value)}
                  placeholder={t(
                    'Search theorems, formulas, sections...',
                    'Cari teorema, rumus, atau subbab...'
                  )}
                  aria-label={t(
                    'Filter syllabus by topic, formula, or theorem',
                    'Saring silabus berdasarkan topik, rumus, atau teorema'
                  )}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-8 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-paper focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                />
                {syllabusQuery && (
                  <button
                    type="button"
                    onClick={() => setSyllabusQuery('')}
                    aria-label={t('Clear syllabus search', 'Hapus pencarian silabus')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer dark:text-slate-500 dark:hover:text-slate-200"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <nav className="flex-1 divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/80">
              {filteredChapters.length === 0 ? (
                <p className="p-4 text-center text-[13px] text-slate-500 dark:text-slate-400">
                  {t('No matching sections found.', 'Tidak ada subbab yang cocok.')}
                </p>
              ) : (
                filteredChapters.map((chapter) => {
                  const isOpen = !!expandedChapters[chapter.number] || normalizedQuery.length > 0;
                  const containsActive = chapter.number === activeSectionMeta.chapterNumber;
                  return (
                    <div key={chapter.number} className="py-1.5">
                      <button
                        type="button"
                        onClick={() => toggleChapter(chapter.number)}
                        aria-expanded={isOpen}
                        className={`flex w-full items-start justify-between gap-2 px-4 py-2 text-left transition-colors cursor-pointer ${
                          containsActive
                            ? 'text-slate-950 dark:text-white'
                            : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="flex flex-wrap items-center gap-x-1.5 text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                            <span>
                              {t('Chapter', 'Bab')} {chapter.number}
                            </span>
                            <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                              ·
                            </span>
                            <span className="font-normal text-slate-500 dark:text-slate-400">
                              {chapter.sections.length} {t('sections', 'subbab')}
                            </span>
                            {containsActive && !isOpen && (
                              <>
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                                  ·
                                </span>
                                <span className="font-semibold text-blue-700 dark:text-blue-400">
                                  {t('Current', 'Aktif')}
                                </span>
                              </>
                            )}
                          </p>
                          <p className="mt-0.5 font-latex text-[14px] font-bold leading-snug">
                            <LatexInlineText text={getMathChapterTitle(chapter.number, chapter.title)} />
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronDown
                            className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        ) : (
                          <ChevronRight
                            className="mt-1 h-4 w-4 shrink-0 text-slate-400"
                            aria-hidden="true"
                          />
                        )}
                      </button>

                      {isOpen && (
                        <div className="pb-1.5">
                          {chapter.sections.map((section) => {
                            const isSelected = section.id === activeSectionMeta.id;
                            const done = completedIds.has(section.id);
                            const isPublished = section.status === 'published';
                            const titleMatched =
                              !normalizedQuery ||
                              normalizeSearchText(section.title).includes(normalizedQuery) ||
                              section.sectionCode.toLowerCase().includes(normalizedQuery);
                            const matchedTerm =
                              !titleMatched && normalizedQuery
                                ? section.searchTerms.find((term) =>
                                    normalizeSearchText(term).includes(normalizedQuery)
                                  )
                                : undefined;

                            return (
                              <button
                                key={section.id}
                                type="button"
                                onClick={() => selectSection(section.id)}
                                className={`flex w-full items-start gap-2 px-4 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-blue-50/85 font-semibold text-blue-900 dark:bg-blue-950/60 dark:text-blue-100'
                                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                                }`}
                              >
                                <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                                  §{section.sectionCode}
                                </span>
                                <span className="min-w-0 flex-1 leading-snug">
                                  <span className="block">
                                    <LatexInlineText text={section.title} />
                                  </span>
                                  {matchedTerm && (
                                    <span className="mt-0.5 block truncate text-[11px] font-normal text-blue-700 dark:text-blue-400">
                                      {matchedTerm}
                                    </span>
                                  )}
                                </span>
                                <span className="mt-0.5 shrink-0">
                                  {done ? (
                                    <CheckCircle2
                                      className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
                                      aria-label="Completed"
                                    />
                                  ) : isPublished ? (
                                    <span
                                      className="block h-1.5 w-1.5 translate-y-1 rounded-full bg-blue-700 dark:bg-blue-400"
                                      title={t('Full material available', 'Materi lengkap tersedia')}
                                    />
                                  ) : null}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </nav>
          </aside>
        </div>
      )}

      <div className="sticky top-[var(--navbar-height,4rem)] z-30 border-b border-slate-200/90 bg-slate-50/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95 print:hidden">
        <div className="w-full px-4 py-2.5 sm:px-6 lg:px-8 xl:px-10">
          <div className="flex flex-nowrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-expanded={sidebarOpen}
              aria-haspopup="dialog"
              title={stripLatex(
                `Ch. ${activeChapterMeta.number} · § ${activeSectionMeta.sectionCode} ${activeSectionMeta.title}`
              )}
              className="flex min-w-0 flex-initial items-center gap-2.5 overflow-hidden rounded-xl border border-slate-200 bg-paper px-3.5 py-2 text-left text-sm font-semibold text-slate-900 shadow-xs hover:border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800"
            >
              <PanelLeft className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span className="shrink-0 whitespace-nowrap">{t('Chapters & Sections', 'Bab & Subbab')}</span>
              <span aria-hidden="true" className="hidden shrink-0 text-slate-300 sm:inline dark:text-slate-600">
                |
              </span>
              <span className="hidden min-w-0 flex-1 truncate font-normal text-slate-600 sm:block dark:text-slate-300">
                {t('Ch.', 'Bab')} {activeChapterMeta.number} · § {activeSectionMeta.sectionCode}{' '}
                <LatexInlineText text={activeSectionDisplayTitle} />
              </span>
            </button>

            <div className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-xs text-slate-500 tabular-nums dark:text-slate-400">
              <span className="hidden lg:inline">
                {completedIds.size}/{ALL_MATH_SECTION_SUMMARIES.length} {t('completed', 'selesai')}
              </span>
              {showOutlineRail && (
                <StickyOutlineDropdown
                  items={outlineItems}
                  accent="blue"
                  readingMinutes={readingMinutes}
                  onJump={jumpToElement}
                />
              )}
              <div className="inline-flex shrink-0 items-center overflow-hidden rounded-lg border border-slate-200 bg-paper dark:border-slate-800 dark:bg-slate-900">
                <button
                  type="button"
                  disabled={!prevSection}
                  onClick={() => prevSection && selectSection(prevSection.id)}
                  title={
                    prevSection
                      ? stripLatex(
                          `${t('Previous', 'Sebelumnya')}: § ${prevSection.sectionCode} ${prevSection.title}`
                        )
                      : t('No previous section', 'Tidak ada subbab sebelumnya')
                  }
                  aria-label={t('Previous section', 'Subbab sebelumnya')}
                  className="inline-flex h-8 items-center gap-1 whitespace-nowrap px-2.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span className="hidden md:inline">
                    {prevSection ? `§${prevSection.sectionCode}` : t('Prev', 'Sblm')}
                  </span>
                </button>
                <span className="h-4 w-px bg-slate-200 dark:bg-slate-800" aria-hidden="true" />
                <button
                  type="button"
                  disabled={!nextSection}
                  onClick={() => nextSection && selectSection(nextSection.id)}
                  title={
                    nextSection
                      ? stripLatex(
                          `${t('Next', 'Berikutnya')}: § ${nextSection.sectionCode} ${nextSection.title}`
                        )
                      : t('No next section', 'Tidak ada subbab berikutnya')
                  }
                  aria-label={t('Next section', 'Subbab berikutnya')}
                  className="inline-flex h-8 items-center gap-1 whitespace-nowrap px-2.5 font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <span className="hidden md:inline">
                    {nextSection ? `§${nextSection.sectionCode}` : t('Next', 'Lanjut')}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <ReadingProgressBar accent="blue" embedded />
      </div>

      <section className="w-full px-4 py-5 sm:px-6 lg:px-8 xl:px-10 print:py-2">

        <div
          className={
            showOutlineRail
              ? 'xl:grid xl:grid-cols-[minmax(0,1fr)_224px] xl:gap-6'
              : ''
          }
        >
        <article className="w-full min-w-0 rounded-xl border border-slate-200/90 bg-paper p-6 shadow-[0_1px_3px_rgba(30,27,24,0.04)] sm:p-9 lg:p-10 xl:px-12 dark:border-slate-800 dark:bg-slate-900 print:border-0 print:bg-white print:p-0 print:shadow-none">
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {t('Chapter', 'Bab')} {activeChapterMeta.number}:{' '}
                    <LatexInlineText text={getMathChapterTitle(activeChapterMeta.number, activeChapterMeta.title)} />
                  </span>
                  <span aria-hidden="true">/</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100">
                    {t('Section', 'Subbab')} {activeSectionMeta.sectionCode}
                  </span>
                  {readingMinutes > 0 && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {readingMinutes} {t('min read', 'mnt baca')}
                      </span>
                    </>
                  )}
                </div>

                <h2 className="mt-2 font-latex text-xl font-bold tracking-tight text-slate-900 sm:text-[1.45rem] sm:leading-snug dark:text-slate-100">
                  § {activeSectionMeta.sectionCode} <LatexInlineText text={activeSectionDisplayTitle} />
                </h2>

                {(activeSectionMeta.prerequisites.length > 0 ||
                  (activeSectionMeta.chemistryConnections &&
                    activeSectionMeta.chemistryConnections.length > 0)) && (
                  <div className="mt-3.5 flex flex-col gap-1.5 text-[13px] text-slate-600 dark:text-slate-300">
                    {activeSectionMeta.prerequisites.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {t('Prerequisites:', 'Prasyarat:')}
                        </span>
                        {activeSectionMeta.prerequisites.map((preId, idx) => {
                          const pre = getMathSectionSummaryById(preId);
                          if (!pre) return null;
                          return (
                            <span key={pre.id} className="inline-flex items-center gap-1">
                              {idx > 0 && (
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                                  ,
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => selectSection(pre.id)}
                                className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                              >
                                § {pre.sectionCode}
                              </button>
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {activeChemConnections &&
                      activeChemConnections.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-slate-500 dark:text-slate-400">
                            {t('Applied in:', 'Diterapkan pada:')}
                          </span>
                          {activeChemConnections.map((conn, idx) => (
                            <span key={conn.pageId} className="inline-flex items-center gap-1">
                              {idx > 0 && (
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                                  ·
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => onNavigate(conn.pageId)}
                                title={stripLatex(conn.context)}
                                className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline underline-offset-4 cursor-pointer dark:text-emerald-400"
                              >
                                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                                <LatexInlineText text={conn.label} />
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                  </div>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-2 print:hidden">
                <button
                  type="button"
                  onClick={() => toggleCompleted(activeSectionMeta.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {isCompleted ? t('Completed', 'Selesai') : t('Mark Completed', 'Tandai Selesai')}
                </button>
              </div>
            </div>

            {chapterLoadError ? (
              <div className="mt-6 rounded-lg border border-rose-200 bg-rose-50/50 p-6 text-center dark:border-rose-900 dark:bg-rose-950/30">
                <p className="text-sm font-medium text-rose-800 dark:text-rose-200">
                  {t(chapterLoadError, 'Gagal memuat isi bab. Silakan coba lagi.')}
                </p>
              </div>
            ) : !activeSection ? (
              <div className="mt-6 space-y-4">
                <div className="h-10 w-72 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
                <div className="h-28 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
                <div className="h-64 animate-pulse rounded-lg bg-slate-100 dark:bg-slate-800" />
              </div>
            ) : activeSection.status === 'published' ? (
              <>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800 print:hidden">
                  <div
                    role="tablist"
                    aria-label={t('Section study mode', 'Mode belajar subbab')}
                    className="inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:bg-slate-800"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={lectureMode === 'notes'}
                      onClick={() => setLectureMode('notes')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        lectureMode === 'notes'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <BookOpen className="h-4 w-4" aria-hidden="true" />
                      {t('Study Notes', 'Catatan Materi')}
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={lectureMode === 'practice'}
                      onClick={() => setLectureMode('practice')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        lectureMode === 'practice'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <ListChecks className="h-4 w-4" aria-hidden="true" />
                      {t('Practice Problems', 'Latihan Soal')} ({activeSection.practiceProblems?.length ?? 0})
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={lectureMode === 'formulas'}
                      onClick={() => setLectureMode('formulas')}
                      className={`inline-flex items-center gap-1.5 rounded-md px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                        lectureMode === 'formulas'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                      }`}
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      {t('Formulas & Pitfalls', 'Rumus & Kesalahan Umum')}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    {hasAnySolutions && lectureMode !== 'formulas' && (
                      <button
                        type="button"
                        onClick={toggleAllSectionSolutions}
                        className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        {allSectionSolutionsOpen ? (
                          <>
                            <EyeOff className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                            {t('Collapse All Solutions', 'Tutup Semua Solusi')}
                          </>
                        ) : (
                          <>
                            <Eye className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                            {t('Expand All Solutions', 'Buka Semua Solusi')}
                          </>
                        )}
                      </button>
                    )}
                  </div>
                </div>

                {lectureMode === 'notes' && (
                  <div className="mt-6">
                    <section id="lecture-overview" className="scroll-mt-36">
                      {activeSection.overviewTex && (
                        <div>
                          <h3 className="mb-3 font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                            {t('Overview', 'Ringkasan')}
                          </h3>
                          <LatexDocument
                            source={activeSection.overviewTex}
                            enumerateAllEquations
                            equationStartNumber={1}
                          />
                        </div>
                      )}

                      {activeSection.learningObjectives.length > 0 && (
                        <div className={activeSection.overviewTex ? 'mt-5' : ''}>
                          <button
                            type="button"
                            onClick={() => setObjectivesOpen((v) => !v)}
                            aria-expanded={objectivesOpen}
                            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-blue-700 transition-colors cursor-pointer dark:text-slate-300 dark:hover:text-blue-400 print:hidden"
                          >
                            {objectivesOpen ? (
                              <ChevronDown className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            ) : (
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                            )}
                            <span>
                              {t('Learning Objectives', 'Tujuan Pembelajaran')} (
                              {activeSection.learningObjectives.length})
                            </span>
                          </button>

                          <div
                            className={`${
                              objectivesOpen || !activeSection.overviewTex ? 'block' : 'hidden print:block'
                            } mt-2.5 rounded-lg bg-slate-50/75 px-4 py-3.5 dark:bg-slate-800/40`}
                          >
                            <p className="mb-2 hidden text-[13px] font-semibold text-slate-800 dark:text-slate-200 print:block">
                              {t('Learning Objectives', 'Tujuan Pembelajaran')}
                            </p>
                            <ul className="list-disc space-y-1.5 pl-5 text-[14.5px] leading-relaxed text-slate-600 dark:text-slate-300">
                              {activeSection.learningObjectives.map((obj, idx) => (
                                <li key={idx}>
                                  <LatexInlineText text={obj} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </section>

                    {activeSection.lectureBlocks?.map((block, blockIdx) => (
                      <section
                        key={block.id}
                        id={block.id}
                        className="mt-9 scroll-mt-36 border-t border-slate-100 pt-7 dark:border-slate-800"
                      >
                        <h3 className="mb-3.5 font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                          <LatexInlineText text={block.heading} />
                        </h3>
                        <LatexDocument
                          source={block.bodyTex}
                          enumerateAllEquations
                          equationStartNumber={lectureBlockEquationStarts[blockIdx] ?? 1}
                        />
                      </section>
                    ))}

                    {activeSection.visualId && (
                      <section
                        id="lecture-visual"
                        className="mt-9 scroll-mt-36 border-t border-slate-100 pt-7 dark:border-slate-800"
                      >
                        <ExpandableVisualFrame
                          figureLabel={`${t('Figure', 'Gambar')} ${activeSection.sectionCode}`}
                          accent="blue"
                          titleNode={
                            <>
                              {activeSection.visualId === 'argand-conjugate-geometry'
                            ? 'Visual Intuition: Argand Plane & Conjugate Geometry'
                            : activeSection.visualId === 'euler-roots-unity'
                            ? "Visual Intuition: Euler's Circle & Roots of Unity"
                            : activeSection.visualId === 'complex-log-hyperbolic'
                            ? 'Visual Intuition: Complex Logarithms & Hyperbolic Bridge'
                            : activeSection.visualId === 'matrix-algebra-transforms'
                            ? 'Visual Intuition: Matrix Transformations & Invertibility'
                            : activeSection.visualId === 'linear-systems-rref'
                            ? 'Visual Intuition: Row Reduction, Rank & Intersection Geometry'
                            : activeSection.visualId === 'determinants-inner-products'
                            ? 'Visual Intuition: Signed Volume & Gram-Schmidt Orthogonalization'
                            : activeSection.visualId === 'eigenvalues-diagonalization'
                            ? 'Visual Intuition: Eigenvectors, Invariant Axes & Spectrum'
                            : activeSection.visualId === 'calculus-tangent-extrema'
                            ? 'Visual Intuition: Secant-to-Tangent Limit & Curvature Extrema'
                            : activeSection.visualId === 'calculus-riemann-ftc'
                            ? 'Visual Intuition: Riemann Quadrature & Fundamental Theorem Accumulation'
                            : activeSection.visualId === 'calculus-improper-gaussian'
                            ? 'Visual Intuition: Improper Tail Convergence & Gaussian Normalization'
                            : activeSection.visualId === 'calculus-polar-cylindrical'
                            ? 'Visual Intuition: Polar Sector Area & Cylindrical Shell Integration'
                            : activeSection.visualId === 'calculus-mvt-convexity'
                            ? 'Visual Intuition: Mean Value Theorem, Convexity & Newton Tangents'
                            : activeSection.visualId === 'partial-total-exactness'
                            ? 'Visual Intuition: Total Differentials, Exactness & Path Independence'
                            : activeSection.visualId === 'chain-rule-cyclic-implicit'
                            ? 'Visual Intuition: Thermodynamic Cyclic Identity & Polar Chain Rule'
                            : activeSection.visualId === 'jacobian-area-thermo'
                            ? 'Visual Intuition: Curvilinear Jacobians & Heat Capacity Difference'
                            : activeSection.visualId === 'hessian-lagrange-optimization'
                            ? 'Visual Intuition: Lagrange Tangency & Potential Energy Hessians'
                            : activeSection.visualId === 'double-integral-fubini'
                            ? 'Visual Intuition: Fubini Slicing & Order of Integration'
                            : activeSection.visualId === 'triple-centroid-inertia'
                            ? 'Visual Intuition: Mass Centers, Moments of Inertia & Parallel-Axis Theorem'
                            : activeSection.visualId === 'curvilinear-multiple-integrals'
                            ? 'Visual Intuition: Polar Gaussian & Spherical Orbital Shell Integrals'
                            : activeSection.visualId === 'parametric-surface-area'
                            ? 'Visual Intuition: Tangent Patch Projection & Surface Area Elements'
                            : activeSection.visualId === 'fourier-partial-sums'
                            ? 'Visual Intuition: Trigonometric Harmonics & Fourier Convergence'
                            : activeSection.visualId === 'fourier-symmetry-gibbs'
                            ? 'Visual Intuition: Half-Range Extensions & Gibbs Ringing'
                            : activeSection.visualId === 'fourier-complex-parseval'
                            ? 'Visual Intuition: Complex Spectral Lines & Parseval Energy'
                            : activeSection.visualId === 'fourier-transform-pairs'
                            ? 'Visual Intuition: Time-Domain Decay & Continuous Fourier Spectra'
                            : activeSection.visualId === 'fourier-convolution-uncertainty'
                            ? 'Visual Intuition: Convolution Broadening & Uncertainty Reciprocity'
                            : activeSection.visualId === 'ode-slope-integrating'
                            ? 'Visual Intuition: Direction Fields & Integrating-Factor Trajectories'
                            : activeSection.visualId === 'ode-damping-phase'
                            ? 'Visual Intuition: Damping Regimes & Oscillator Phase Portraits'
                            : activeSection.visualId === 'ode-driven-resonance'
                            ? 'Visual Intuition: Driven Resonance Peak, Phase Lag & Beats'
                            : activeSection.visualId === 'ode-laplace-poles'
                            ? 'Visual Intuition: Complex s-Plane Poles & Impulse/Step Response'
                            : activeSection.visualId === 'ode-systems-phase-plane'
                            ? 'Visual Intuition: Coupled Linear Systems, Eigenvectors & Phase-Plane Stability'
                            : activeSection.visualId === 'ode-runge-kutta'
                            ? 'Visual Intuition: Euler vs. RK2 vs. RK4 Trajectories & Error Scaling'
                            : activeSection.visualId === 'var-euler-lagrange'
                            ? 'Visual Intuition: Extremal Curves & First Variation Stationarity'
                            : activeSection.visualId === 'var-isoperimetric'
                            ? 'Visual Intuition: Isoperimetric Constraints Under Fixed Arc Length'
                            : activeSection.visualId === 'var-hamilton-lagrange'
                            ? "Visual Intuition: Hamilton's Stationary Action vs. Virtual Paths"
                            : activeSection.visualId === 'var-rayleigh-ritz'
                            ? 'Visual Intuition: Quantum Trial Wavefunctions & Variational Upper Bounds'
                            : activeSection.visualId === 'tensor-index-notation'
                            ? 'Visual Intuition: Symmetric Strain vs. Antisymmetric Spin & Index Contraction'
                            : activeSection.visualId === 'tensor-cartesian-transform'
                            ? 'Visual Intuition: Coordinate Rotations, Principal Axes & Tensor Invariants'
                            : activeSection.visualId === 'tensor-general-metric'
                            ? 'Visual Intuition: Covariant Lattice Basis vs. Dual Contravariant Basis'
                            : activeSection.visualId === 'tensor-covariant-derivative'
                            ? 'Visual Intuition: Christoffel Cancellation & Curved-Space Holonomy'
                            : activeSection.visualId === 'spec-gamma-factorial'
                            ? 'Visual Intuition: Gamma Poles, Reflection & Factorial Extension'
                            : activeSection.visualId === 'spec-beta-elliptic'
                            ? 'Visual Intuition: Beta Density & Complete Elliptic Integrals'
                            : activeSection.visualId === 'spec-erf-incomplete'
                            ? 'Visual Intuition: Error Function Diffusion & Incomplete Gamma Split'
                            : activeSection.visualId === 'spec-stirling-laplace'
                            ? "Visual Intuition: Laplace's Gaussian Saddle, Stirling & Planck Integrals"
                            : activeSection.visualId === 'vector-triple-frenet'
                            ? 'Visual Intuition: Frenet–Serret Curvature & Triple-Product Cell Volume'
                            : activeSection.visualId === 'grad-div-curl-fields'
                            ? 'Visual Intuition: Gradient Ascent, Divergence Sources & Curl Circulation'
                            : activeSection.visualId === 'line-integrals-potentials'
                            ? 'Visual Intuition: Path Independence, Conservative Potentials & Punctured Holes'
                            : activeSection.visualId === 'greens-gauss-stokes'
                            ? "Visual Intuition: Green's, Gauss's Divergence & Stokes' Surface Theorems"
                            : activeSection.visualId === 'curvilinear-del-operators'
                            ? 'Visual Intuition: Curvilinear Scale Factors & Moving Orthonormal Bases'
                            : activeSection.visualId === 'series-frobenius-hermite'
                            ? 'Visual Intuition: Hermite Truncation & Quantum Harmonic Quantization'
                            : activeSection.visualId === 'series-frobenius-indicial'
                            ? 'Visual Intuition: Frobenius Indicial Roots & Logarithmic Branching'
                            : activeSection.visualId === 'series-legendre-harmonics'
                            ? 'Visual Intuition: Legendre Polynomials & Spherical Harmonic Lobes'
                            : activeSection.visualId === 'series-laguerre-bessel'
                            ? 'Visual Intuition: Hydrogenic Radial Nodes & Cylindrical Bessel Zeros'
                            : activeSection.visualId === 'series-sturm-liouville'
                            ? 'Visual Intuition: Sturm–Liouville Weights & Generalized Fourier Series'
                            : activeSection.visualId === 'pde-characteristics-wave'
                            ? "Visual Intuition: Wave Characteristics & D'Alembert Reflection"
                            : activeSection.visualId === 'pde-diffusion-cartesian'
                            ? 'Visual Intuition: Fourier Diffusion Decay & Steady-State Shifting'
                            : activeSection.visualId === 'pde-cylindrical-spherical'
                            ? 'Visual Intuition: Spherical Dielectric Harmonics & Drumhead Bessel Modes'
                            : activeSection.visualId === 'pde-greens-transforms'
                            ? "Visual Intuition: Diffusion Kernels & Boundary Green's Functions"
                            : activeSection.visualId === 'complex-analytic-conformal'
                            ? 'Visual Intuition: Conformal Angle Preservation Under Analytic Maps'
                            : activeSection.visualId === 'complex-cauchy-contours'
                            ? 'Visual Intuition: Pole Enclosure & Cauchy Contour Deformation'
                            : activeSection.visualId === 'complex-laurent-residues'
                            ? 'Visual Intuition: Annular Laurent Domains & Taylor/Principal Splits'
                            : activeSection.visualId === 'complex-contour-applications'
                            ? "Visual Intuition: Jordan's Lemma Closure & Kramers–Kronig Dispersion"
                            : activeSection.visualId === 'prob-combinatorics-bayes'
                            ? 'Visual Intuition: Microstate Multiplicities & Sequential Bayesian Updating'
                            : activeSection.visualId === 'prob-distributions-moments'
                            ? 'Visual Intuition: Binomial-to-Poisson Limit & Maxwell–Boltzmann Speeds'
                            : activeSection.visualId === 'prob-clt-boltzmann'
                            ? 'Visual Intuition: Central Limit Convergence & Canonical Boltzmann Ladder'
                            : activeSection.visualId === 'prob-regression-errors'
                            ? 'Visual Intuition: Least-Squares Linear Regression & Parameter Uncertainties'
                            : activeSection.visualId === 'convergence-tests-comparison'
                            ? 'Visual Intuition: Harmonic Divergence vs. p-Series Convergence'
                            : activeSection.visualId === 'alternating-series-bounds'
                            ? 'Visual Intuition: Alternating Partial Sums & Leibniz Error Bounds'
                            : activeSection.visualId === 'taylor-series-approximation'
                            ? 'Visual Intuition: Taylor Polynomials & Radius of Convergence'
                              : 'Visual Intuition: Watch Terms & Partial Sums Evolve'}
                            </>
                          }
                          subtitleNode={
                            <>
                              {activeSection.visualId === 'argand-conjugate-geometry' ? (
                            <>
                              Move the real coordinate <KatexInline tex="x = \operatorname{Re} z" />{' '}
                              and imaginary coordinate <KatexInline tex="y = \operatorname{Im} z" />{' '}
                              to watch the complex conjugate <KatexInline tex="z^*" />, modulus{' '}
                              <KatexInline tex="|z|" />, argument <KatexInline tex="\theta" />, and
                              reciprocal <KatexInline tex="z^{-1}" /> respond geometrically in the
                              Argand plane.
                            </>
                          ) : activeSection.visualId === 'euler-roots-unity' ? (
                            <>
                              Sweep the angle <KatexInline tex="\theta" /> and exponent{' '}
                              <KatexInline tex="n" /> on the unit circle to visualize De Moivre
                              rotations <KatexInline tex="(e^{i\theta})^n = e^{in\theta}" /> and the
                              symmetric regular <KatexInline tex="n" />-gon formed by the{' '}
                              <KatexInline tex="n" />-th roots of unity.
                            </>
                          ) : activeSection.visualId === 'complex-log-hyperbolic' ? (
                            <>
                              Adjust the modulus <KatexInline tex="r = |z|" /> and principal
                              argument <KatexInline tex="\theta" /> to watch the{' '}
                              <KatexInline tex="2\pi i" /> sheet structure of{' '}
                              <KatexInline tex="\ln z" /> and the branch-cut jump across{' '}
                              <KatexInline tex="(-\infty, 0]" />, or switch modes to compare
                              hyperbolic curves against circular functions.
                            </>
                          ) : activeSection.visualId === 'matrix-algebra-transforms' ? (
                            <>
                              Adjust the matrix entries <KatexInline tex="a_{11}, a_{12}, a_{21}, a_{22}" />{' '}
                              or pick a matrix preset to watch how <KatexInline tex="A" /> maps the
                              basis vectors <KatexInline tex="\mathbf{e}_1, \mathbf{e}_2" /> and the
                              unit square, and see when <KatexInline tex="A^{-1}" /> exists or
                              collapses at <KatexInline tex="ad - bc = 0" />.
                            </>
                          ) : activeSection.visualId === 'linear-systems-rref' ? (
                            <>
                              Tune the coefficients <KatexInline tex="a_{21}, a_{22}, b_2" /> of the
                              second equation to watch the live reduced row echelon form{' '}
                              <KatexInline tex="\operatorname{rref}[A\mid\mathbf{b}]" />, matrix
                              rank, and geometric intersection transition between unique, infinite,
                              and inconsistent solution regimes.
                            </>
                          ) : activeSection.visualId === 'determinants-inner-products' ? (
                            <>
                              Move the endpoints of <KatexInline tex="\mathbf{u}" /> and{' '}
                              <KatexInline tex="\mathbf{v}" /> to see how{' '}
                              <KatexInline tex="\det[\mathbf{u}\ \mathbf{v}]" /> tracks signed
                              parallelogram area and orientation, or switch to Gram-Schmidt mode to
                              subtract the orthogonal projection and build{' '}
                              <KatexInline tex="\mathbf{v}_{\perp}" />.
                            </>
                          ) : activeSection.visualId === 'eigenvalues-diagonalization' ? (
                            <>
                              Sweep the probe vector <KatexInline tex="\mathbf{u}(\theta)" /> around
                              the unit circle or adjust the entries of{' '}
                              <KatexInline tex="A" /> to locate invariant eigendirections where{' '}
                              <KatexInline tex="A\mathbf{u} = \lambda\mathbf{u}" />, and compare
                              symmetric, defective, and complex spectral regimes.
                            </>
                          ) : activeSection.visualId === 'calculus-tangent-extrema' ? (
                            <>
                              Slide the probe coordinate <KatexInline tex="x_0" /> and shrink the
                              secant step <KatexInline tex="\Delta x \to 0" /> to watch the secant
                              slope <KatexInline tex="\Delta f / \Delta x" /> converge to the
                              instantaneous derivative <KatexInline tex="f'(x_0)" />, and track how
                              critical points (<KatexInline tex="f' = 0" />) and inflection points (
                              <KatexInline tex="f'' = 0" />) classify local extrema.
                            </>
                          ) : activeSection.visualId === 'calculus-riemann-ftc' ? (
                            <>
                              Adjust the partition count <KatexInline tex="N" />, upper limit{' '}
                              <KatexInline tex="b" />, and quadrature rule (Left, Midpoint,
                              Trapezoid, Right) to watch discrete approximations{' '}
                              <KatexInline tex="S_N" /> converge to the exact Fundamental Theorem
                              integral <KatexInline tex="F(b) - F(a)" />.
                            </>
                          ) : activeSection.visualId === 'calculus-improper-gaussian' ? (
                            <>
                              Extend the cutoff <KatexInline tex="B" /> and tune the decay
                              parameter (<KatexInline tex="\alpha" /> for Gaussian tails or{' '}
                              <KatexInline tex="p" /> for <KatexInline tex="x^{-p}" /> tails) to
                              observe finite asymptotic convergence versus logarithmic/power
                              divergence across <KatexInline tex="p = 1" />.
                            </>
                          ) : activeSection.visualId === 'calculus-polar-cylindrical' ? (
                            <>
                              Sweep the polar angle <KatexInline tex="\theta_{\max}" /> and sector
                              count <KatexInline tex="N" /> to see wedges{' '}
                              <KatexInline tex="\dfrac{1}{2}r^2\Delta\theta" /> integrate{' '}
                              <KatexInline tex="r(\theta)" />, or switch to Cylindrical Shell mode to
                              slice solids by concentric shells{' '}
                              <KatexInline tex="2\pi r\,h(r)\,\Delta r" /> and link directly to{' '}
                              <KatexInline tex="dV = r\,dr\,d\theta\,dz" />.
                            </>
                          ) : activeSection.visualId === 'calculus-mvt-convexity' ? (
                            <>
                              Move the interval endpoints <KatexInline tex="[a, b]" /> to locate the
                              Mean Value Theorem point <KatexInline tex="c" /> where the tangent
                              matches the secant slope and compare chord vs. tangent convexity bounds,
                              or switch to Newton–Raphson mode to trace quadratic tangent steps{' '}
                              <KatexInline tex="x_{n+1} = x_n - f(x_n)/f'(x_n)" />.
                            </>
                          ) : activeSection.visualId === 'partial-total-exactness' ? (
                            <>
                              Move the base point and increments{' '}
                              <KatexInline tex="(\Delta x, \Delta y)" /> to compare the tangent-plane
                              linear differential <KatexInline tex="df" /> against exact{' '}
                              <KatexInline tex="\Delta f" />, or switch to Exact vs. Inexact mode to
                              see state functions <KatexInline tex="\Delta U, \Delta S" /> hold
                              constant while path-dependent work <KatexInline tex="w" /> differs.
                            </>
                          ) : activeSection.visualId === 'chain-rule-cyclic-implicit' ? (
                            <>
                              Adjust molar volume <KatexInline tex="V" /> and temperature{' '}
                              <KatexInline tex="T" /> along ideal and van der Waals isotherms to
                              verify the triple product{' '}
                              <KatexInline tex="(\partial P/\partial T)_V (\partial T/\partial V)_P (\partial V/\partial P)_T = -1" />
                              , or switch to Polar Chain Rule mode to decompose{' '}
                              <KatexInline tex="df/dt" /> into radial and angular parts.
                            </>
                          ) : activeSection.visualId === 'jacobian-area-thermo' ? (
                            <>
                              Explore how curvilinear mappings stretch coordinate cells by{' '}
                              <KatexInline tex="|\det J|" /> to produce{' '}
                              <KatexInline tex="r\,dr\,d\theta" /> and parabolic area elements, or
                              switch to Heat Capacities mode to track{' '}
                              <KatexInline tex="C_P - C_V = TV\alpha^2/\kappa_T" /> across van der
                              Waals states.
                            </>
                          ) : activeSection.visualId === 'hessian-lagrange-optimization' ? (
                            <>
                              Sweep along the constraint curve <KatexInline tex="g(x,y) = R^2" />{' '}
                              to spot constrained extrema where gradients align (
                              <KatexInline tex="\nabla f = \lambda\nabla g" />
                              ), or switch to Hessian PES mode to inspect stable wells (
                              <KatexInline tex="D > 0, f_{xx} > 0" />) versus transition-state
                              saddles (<KatexInline tex="D < 0" />).
                            </>
                          ) : activeSection.visualId === 'double-integral-fubini' ? (
                            <>
                              Switch between vertical (<KatexInline tex="dy\,dx" />) and horizontal (
                              <KatexInline tex="dx\,dy" />) Fubini slicing strips across triangular,
                              parabolic, and circular domains to see why reversing integration order
                              unlocks integrals such as <KatexInline tex="e^{-x^2}" />.
                            </>
                          ) : activeSection.visualId === 'triple-centroid-inertia' ? (
                            <>
                              Vary shell thickness, cylinder aspect ratio, or linear density gradient
                              and shift the rotation axis by <KatexInline tex="d" /> to watch the
                              parallel-axis theorem <KatexInline tex="I(d) = I_{\mathrm{cm}} + Md^2" />{' '}
                              and rotational constant scaling <KatexInline tex="B \propto 1/I" />.
                            </>
                          ) : activeSection.visualId === 'curvilinear-multiple-integrals' ? (
                            <>
                              Integrate the 2D Gaussian radial ring{' '}
                              <KatexInline tex="2\pi r e^{-\alpha r^2}" /> to see how polar
                              coordinates yield <KatexInline tex="\pi/\alpha" />, or inspect
                              hydrogenic radial shell probabilities{' '}
                              <KatexInline tex="r^2 |R_{nl}(r)|^2" /> and nodal shells.
                            </>
                          ) : activeSection.visualId === 'parametric-surface-area' ? (
                            <>
                              Adjust surface steepness and disk radius to see how flat base elements{' '}
                              <KatexInline tex="dx\,dy" /> stretch onto curved surface patches{' '}
                              <KatexInline tex="d\sigma = \sec\gamma\,dx\,dy" /> along the local
                              normal vector <KatexInline tex="\mathbf{n}" />.
                            </>
                          ) : activeSection.visualId === 'fourier-partial-sums' ? (
                            <>
                              Select square, sawtooth, or triangular periodic waveforms, vary the
                              harmonic cutoff <KatexInline tex="N" />, and scale the half-period{' '}
                              <KatexInline tex="L" /> to watch orthogonal sine and cosine modes
                              reconstruct sharp corners and jumps.
                            </>
                          ) : activeSection.visualId === 'fourier-symmetry-gibbs' ? (
                            <>
                              Compare odd (Dirichlet sine) and even (Neumann cosine) half-range
                              extensions of <KatexInline tex="f(x) = x/\pi" />, or zoom into{' '}
                              <KatexInline tex="x = 0" /> to inspect the persistent{' '}
                              <KatexInline tex="8.95\%" /> Gibbs overshoot.
                            </>
                          ) : activeSection.visualId === 'fourier-complex-parseval' ? (
                            <>
                              Explore two-sided complex coefficients{' '}
                              <KatexInline tex="|c_n|" />, shift the signal by{' '}
                              <KatexInline tex="x_0" /> without altering its amplitude spectrum, and
                              track cumulative Parseval energy capture as modes are added.
                            </>
                          ) : activeSection.visualId === 'fourier-transform-pairs' ? (
                            <>
                              Compare time-domain waveforms (NMR free-induction decay, Gaussian
                              pulses, and boxcar gates) against their continuous Fourier transforms to
                              see how faster decay broadens spectral linewidths.
                            </>
                          ) : activeSection.visualId === 'fourier-convolution-uncertainty' ? (
                            <>
                              Tighten position localization <KatexInline tex="\Delta x" /> to watch
                              momentum spread <KatexInline tex="\Delta p" /> expand reciprocally
                              along <KatexInline tex="\Delta x\,\Delta p = \hbar/2" />, or widen an
                              optical slit to observe convolution broadening.
                            </>
                          ) : activeSection.visualId === 'ode-slope-integrating' ? (
                            <>
                              Adjust rate constants and initial concentration{' '}
                              <KatexInline tex="y(0)" /> across consecutive reaction chains,
                              logistic autocatalysis, and variable-coefficient integrating factors to
                              watch integral curves follow the tangent direction field.
                            </>
                          ) : activeSection.visualId === 'ode-damping-phase' ? (
                            <>
                              Sweep the damping ratio <KatexInline tex="\zeta" /> across{' '}
                              <KatexInline tex="\zeta = 0" />, underdamped, critically damped (
                              <KatexInline tex="\zeta = 1" />), and overdamped regimes to connect
                              characteristic roots to time decay and phase-plane spirals.
                            </>
                          ) : activeSection.visualId === 'ode-driven-resonance' ? (
                            <>
                              Tune the driving frequency ratio{' '}
                              <KatexInline tex="\omega/\omega_0" /> and damping{' '}
                              <KatexInline tex="\zeta" /> to observe resonance magnification,
                              beat envelopes near <KatexInline tex="\omega \approx \omega_0" />,
                              and linear amplitude blow-up at undamped resonance.
                            </>
                          ) : activeSection.visualId === 'ode-laplace-poles' ? (
                            <>
                              Shift the real decay rate <KatexInline tex="a" /> and natural
                              frequency <KatexInline tex="\omega_0" /> to watch complex{' '}
                              <KatexInline tex="s" />-plane poles govern impulse, step, and
                              delayed-kick stability in real time.
                            </>
                          ) : activeSection.visualId === 'ode-systems-phase-plane' ? (
                            <>
                              Switch between reversible kinetics nodes, damped spirals, unstable
                              saddles, and centers while dragging the initial state{' '}
                              <KatexInline tex="(x_1(0), x_2(0))" /> to inspect eigenvector rays
                              and trace–determinant stability.
                            </>
                          ) : activeSection.visualId === 'ode-runge-kutta' ? (
                            <>
                              Vary the step size <KatexInline tex="h" /> across stiff decay,
                              logistic autocatalysis, and oscillatory forcing to compare Forward
                              Euler, RK2 Midpoint, and Classical RK4 trajectories alongside their{' '}
                              <KatexInline tex="\log\text{--}\log" /> global error slopes.
                            </>
                          ) : activeSection.visualId === 'var-euler-lagrange' ? (
                            <>
                              Add an endpoint-preserving variation <KatexInline tex="\varepsilon\eta(x)" />{' '}
                              to planar geodesics, brachistochrone cycloids, or catenoids to watch
                              the functional <KatexInline tex="J(\varepsilon)" /> sit squarely at its
                              stationary minimum where <KatexInline tex="\delta J = 0" />.
                            </>
                          ) : activeSection.visualId === 'var-isoperimetric' ? (
                            <>
                              Deform the curve shape exponent <KatexInline tex="\gamma" /> while
                              enforcing a strictly fixed arc length <KatexInline tex="L" /> to see
                              Dido&apos;s circular arc maximize enclosed area and the catenary
                              minimize gravitational energy.
                            </>
                          ) : activeSection.visualId === 'var-hamilton-lagrange' ? (
                            <>
                              Perturb a physical oscillator or ballistic path by{' '}
                              <KatexInline tex="\varepsilon\sin(\pi t/T)" /> between fixed endpoints
                              to verify that the true Newtonian trajectory minimizes the action{' '}
                              <KatexInline tex="S = \int (T - V)\,dt" />.
                            </>
                          ) : activeSection.visualId === 'var-rayleigh-ritz' ? (
                            <>
                              Adjust the variational exponent <KatexInline tex="\alpha" /> on
                              quantum harmonic, anharmonic, and Helium <KatexInline tex="1s^2" />{' '}
                              trial wavefunctions to watch{' '}
                              <KatexInline tex="E(\alpha) = \langle H\rangle" /> approach yet never
                              drop below the exact ground state <KatexInline tex="E_0" />.
                            </>
                          ) : activeSection.visualId === 'tensor-index-notation' ? (
                            <>
                              Vary the components of a rank-2 tensor <KatexInline tex="T_{ij}" />{' '}
                              to watch its symmetric strain field{' '}
                              <KatexInline tex="S_{ij}" /> and antisymmetric spin field{' '}
                              <KatexInline tex="A_{ij}" /> separate with{' '}
                              <KatexInline tex="S_{ij}A_{ij} = 0" />, or explore the{' '}
                              <KatexInline tex="\varepsilon_{ijk}\varepsilon_{imn}" /> BAC-CAB identity.
                            </>
                          ) : activeSection.visualId === 'tensor-cartesian-transform' ? (
                            <>
                              Rotate the coordinate axes <KatexInline tex="(x', y')" /> around a
                              fixed physical tensor quadric to watch{' '}
                              <KatexInline tex="T'_{ij}" /> transform while trace and determinant
                              remain invariant, or snap directly onto the principal axes.
                            </>
                          ) : activeSection.visualId === 'tensor-general-metric' ? (
                            <>
                              Skew the lattice angle <KatexInline tex="\gamma" /> and basis length{' '}
                              <KatexInline tex="|\mathbf{e}_2|" /> to compare tangent covariant{' '}
                              <KatexInline tex="\mathbf{e}_i" /> and perpendicular reciprocal{' '}
                              <KatexInline tex="\mathbf{e}^i" /> projections of{' '}
                              <KatexInline tex="\mathbf{v}" />.
                            </>
                          ) : activeSection.visualId === 'tensor-covariant-derivative' ? (
                            <>
                              Sweep polar coordinates <KatexInline tex="(r, \theta)" /> to watch{' '}
                              <KatexInline tex="\Gamma^r_{\theta\theta}v^\theta" /> cancel{' '}
                              <KatexInline tex="\partial_\theta v^r" /> to zero, or transport a
                              tangent vector around a latitude circle on{' '}
                              <KatexInline tex="S^2" /> to see intrinsic holonomy curvature.
                            </>
                          ) : activeSection.visualId === 'spec-gamma-factorial' ? (
                            <>
                              Explore <KatexInline tex="\Gamma(p)" /> across positive and negative
                              real values to see simple poles at{' '}
                              <KatexInline tex="0, -1, -2, \dots" /> and half-integer Gaussian
                              links, or inspect the peaked Euler integrand{' '}
                              <KatexInline tex="t^{p-1}e^{-t}" />.
                            </>
                          ) : activeSection.visualId === 'spec-beta-elliptic' ? (
                            <>
                              Vary exponents <KatexInline tex="(p, q)" /> to watch the normalized
                              Beta distribution reshape on <KatexInline tex="[0, 1]" />, or increase
                              pendulum amplitude <KatexInline tex="\theta_0" /> to see{' '}
                              <KatexInline tex="K(k)" /> lengthen the exact oscillation period.
                            </>
                          ) : activeSection.visualId === 'spec-erf-incomplete' ? (
                            <>
                              Compare <KatexInline tex="\operatorname{erf}(x)" />,{' '}
                              <KatexInline tex="\operatorname{erfc}(x)" />, and a broadening Fickian
                              diffusion wave, or split the Gamma integral into lower{' '}
                              <KatexInline tex="\gamma(s, x)" /> and upper tail{' '}
                              <KatexInline tex="\Gamma(s, x)" />.
                            </>
                          ) : activeSection.visualId === 'spec-stirling-laplace' ? (
                            <>
                              Increase <KatexInline tex="N" /> to see the factorial integrand sharpen
                              into Laplace&apos;s Gaussian saddle and tighten Stirling&apos;s{' '}
                              <KatexInline tex="\ln N!" /> bound, or compare Bose and Fermi Planck
                              integrals.
                            </>
                          ) : activeSection.visualId === 'vector-triple-frenet' ? (
                            <>
                              Switch between the moving Frenet–Serret frame{' '}
                              <KatexInline tex="(\mathbf{T}, \mathbf{N})" /> with osculating radius{' '}
                              <KatexInline tex="\rho = 1/\kappa" /> and the sheared parallelepiped
                              whose signed volume equals{' '}
                              <KatexInline tex="\mathbf{a}_1 \cdot (\mathbf{a}_2 \times \mathbf{a}_3)" />.
                            </>
                          ) : activeSection.visualId === 'grad-div-curl-fields' ? (
                            <>
                              Move the probe point across scalar equipotentials{' '}
                              <KatexInline tex="\phi(x, y)" /> or radial and vortex vector fields to
                              watch <KatexInline tex="\nabla\phi" />,{' '}
                              <KatexInline tex="\nabla\cdot\mathbf{F}" />, and{' '}
                              <KatexInline tex="(\nabla\times\mathbf{F})_z" /> respond in real time.
                            </>
                          ) : activeSection.visualId === 'line-integrals-potentials' ? (
                            <>
                              Compare straight-line and curved paths in conservative fields{' '}
                              <KatexInline tex="\mathbf{F} = \nabla\phi" /> versus the punctured
                              vortex <KatexInline tex="\mathbf{F}_\theta / r" /> whose closed loop
                              encircling the origin yields <KatexInline tex="2\pi" />.
                            </>
                          ) : activeSection.visualId === 'greens-gauss-stokes' ? (
                            <>
                              Toggle between Green&apos;s 2D circulation theorem, Gauss&apos;s
                              spherical flux divergence, and Stokes&apos; surface-cap invariance to
                              connect boundary integrals with interior derivatives.
                            </>
                          ) : activeSection.visualId === 'curvilinear-del-operators' ? (
                            <>
                              Inspect orthogonal polar and spherical grid cells to see how scale
                              factors <KatexInline tex="h_i" /> turn coordinate steps into arc
                              lengths and drive the moving basis vectors.
                            </>
                          ) : activeSection.visualId === 'series-frobenius-hermite' ? (
                            <>
                              Tune the energy parameter <KatexInline tex="\nu" /> off integer values
                              to watch the quantum harmonic wavefunction diverge at{' '}
                              <KatexInline tex="|x| \to \infty" />, and snap to integer eigenvalues
                              to recover terminating Hermite modes <KatexInline tex="H_n(x)" />.
                            </>
                          ) : activeSection.visualId === 'series-frobenius-indicial' ? (
                            <>
                              Compare the regular Frobenius branch <KatexInline tex="y_1(x)" />{' '}
                              against the second solution <KatexInline tex="y_2(x)" /> when indicial
                              roots differ by a non-integer, collide (<KatexInline tex="Y_0 \sim \ln x" />
                              ), or separate centrifugal angular momentum barriers.
                            </>
                          ) : activeSection.visualId === 'series-legendre-harmonics' ? (
                            <>
                              Select orbital degree <KatexInline tex="\ell" /> and magnetic quantum
                              number <KatexInline tex="m" /> to plot Legendre polynomials{' '}
                              <KatexInline tex="P_\ell(x)" /> or polar cross-sections of real
                              spherical harmonics <KatexInline tex="|Y_\ell^m(\theta, \phi)|" />.
                            </>
                          ) : activeSection.visualId === 'series-laguerre-bessel' ? (
                            <>
                              Switch between hydrogenic radial densities{' '}
                              <KatexInline tex="r^2 |R_{n\ell}(r)|^2" /> with{' '}
                              <KatexInline tex="n - \ell - 1" /> nodes and cylindrical Bessel modes{' '}
                              <KatexInline tex="J_\nu(x)" /> and <KatexInline tex="Y_\nu(x)" />.
                            </>
                          ) : activeSection.visualId === 'series-sturm-liouville' ? (
                            <>
                              Increase the eigenmode cutoff <KatexInline tex="N" /> to see
                              weighted orthogonal projections converge in the{' '}
                              <KatexInline tex="L^2_w" /> norm for Legendre and Hermite Sturm–Liouville
                              expansions.
                            </>
                          ) : activeSection.visualId === 'pde-characteristics-wave' ? (
                            <>
                              Advance time <KatexInline tex="t" /> to watch D&apos;Alembert&apos;s
                              left- and right-moving characteristics <KatexInline tex="x \pm ct" />{' '}
                              separate and invert upon reflection at a fixed boundary{' '}
                              <KatexInline tex="u(0,t) = 0" />.
                            </>
                          ) : activeSection.visualId === 'pde-diffusion-cartesian' ? (
                            <>
                              Increase dimensionless time <KatexInline tex="Dt/L^2" /> to watch
                              high-frequency Fourier sine/cosine modes damp exponentially toward
                              absorbing, unequal-reservoir, or insulated Neumann steady states.
                            </>
                          ) : activeSection.visualId === 'pde-cylindrical-spherical' ? (
                            <>
                              Explore spherical dielectric polarization (<KatexInline tex="\varepsilon_r" />
                              ) governed by <KatexInline tex="P_1(\cos\theta)" /> or cylindrical
                              drumhead zeros <KatexInline tex="J_m(\alpha_{mn} r/R)" />.
                            </>
                          ) : activeSection.visualId === 'pde-greens-transforms' ? (
                            <>
                              Track the widening Gaussian heat kernel{' '}
                              <KatexInline tex="\sigma = \sqrt{2Dt}" /> and Cottrell error-function
                              profile, or drag source coordinate <KatexInline tex="\xi" /> to see
                              the unit slope kink of <KatexInline tex="G(x, \xi)" />.
                            </>
                          ) : activeSection.visualId === 'complex-analytic-conformal' ? (
                            <>
                              Compare Cartesian coordinate grids before and after{' '}
                              <KatexInline tex="w = f(z)" /> to verify <KatexInline tex="90^\circ" />{' '}
                              angle preservation everywhere <KatexInline tex="f'(z) \neq 0" />.
                            </>
                          ) : activeSection.visualId === 'complex-cauchy-contours' ? (
                            <>
                              Drag the circle center and radius to move the contour{' '}
                              <KatexInline tex="\gamma" /> across the simple poles{' '}
                              <KatexInline tex="z = \pm 1" /> and watch{' '}
                              <KatexInline tex="\oint_\gamma (z^2 - 1)^{-1}\,dz" /> jump by{' '}
                              <KatexInline tex="2\pi i\,\sum\operatorname{Res}" />.
                            </>
                          ) : activeSection.visualId === 'complex-laurent-residues' ? (
                            <>
                              Switch between the inner Taylor disk <KatexInline tex="|z| < 1" />,
                              middle annulus <KatexInline tex="1 < |z| < 3" />, and outer region{' '}
                              <KatexInline tex="|z| > 3" /> to compare partial sums against the
                              exact rational function.
                            </>
                          ) : activeSection.visualId === 'complex-contour-applications' ? (
                            <>
                              Flip the sign of <KatexInline tex="a" /> to switch Jordan&apos;s
                              semicircular closure between upper and lower half-planes, or sweep
                              Lorentzian dispersion <KatexInline tex="\chi'(\omega)" /> vs.
                              absorption <KatexInline tex="\chi''(\omega)" />.
                            </>
                          ) : activeSection.visualId === 'prob-combinatorics-bayes' ? (
                            <>
                              Adjust particle count <KatexInline tex="N" /> to see the binomial
                              microstate multiplicity <KatexInline tex="\Omega(n_1)" /> sharpen, or
                              tune test sensitivity and specificity to update Bayesian posteriors.
                            </>
                          ) : activeSection.visualId === 'prob-distributions-moments' ? (
                            <>
                              Increase trial count <KatexInline tex="N" /> at fixed{' '}
                              <KatexInline tex="\lambda = Np" /> to watch the Binomial converge to
                              Poisson, or vary <KatexInline tex="a = \sqrt{k_B T / m}" /> in the
                              Maxwell–Boltzmann speed distribution.
                            </>
                          ) : activeSection.visualId === 'prob-clt-boltzmann' ? (
                            <>
                              Convolve <KatexInline tex="N" /> uniform variables to watch the
                              standardized sum <KatexInline tex="Z_N" /> collapse onto{' '}
                              <KatexInline tex="\mathcal{N}(0, 1)" />, or raise dimensionless
                              temperature <KatexInline tex="k_B T / \varepsilon" /> in the Boltzmann
                              ladder.
                            </>
                          ) : activeSection.visualId === 'prob-regression-errors' ? (
                            <>
                              Adjust measurement noise <KatexInline tex="\sigma_y" /> to watch the
                              ordinary least-squares line, residual scatter, and propagated slope/intercept
                              uncertainties <KatexInline tex="(\hat{m} \pm \sigma_m,\; \hat{b} \pm \sigma_b)" />{' '}
                              update live.
                            </>
                          ) : activeSection.visualId === 'taylor-series-approximation' ? (
                            <>
                              Increase the polynomial degree <KatexInline tex="N" /> and move the
                              probe coordinate <KatexInline tex="x" /> to compare the exact curve{' '}
                              <KatexInline tex="f(x)" /> against <KatexInline tex="T_N(x)" /> inside
                              and outside the radius of convergence <KatexInline tex="R" />.
                            </>
                          ) : activeSection.visualId === 'alternating-series-bounds' ? (
                            <>
                              Adjust the exponent <KatexInline tex="p" /> and cutoff index{' '}
                              <KatexInline tex="N" /> to see how alternating partial sums{' '}
                              <KatexInline tex="S_N" /> bracket the exact limit{' '}
                              <KatexInline tex="S_{\infty}" /> inside the Leibniz error band{' '}
                              <KatexInline tex="|S_{\infty} - S_N| \le |a_{N+1}|" />.
                            </>
                          ) : activeSection.visualId === 'convergence-tests-comparison' ? (
                            <>
                              Vary the exponent <KatexInline tex="p" /> and cutoff index{' '}
                              <KatexInline tex="N" /> to compare the divergent harmonic series (
                              <KatexInline tex="p = 1" />) against convergent{' '}
                              <KatexInline tex="p" />-series (<KatexInline tex="p > 1" />).
                            </>
                          ) : (
                            <>
                              Vary the series parameter and cutoff index{' '}
                              <KatexInline tex="N" /> directly to observe how the discrete terms{' '}
                              <KatexInline tex="a_n" /> dictate whether the cumulative sum{' '}
                              <KatexInline tex="S_N" /> stabilizes or grows unbounded.
                            </>
                          )}
                            </>
                          }
                        >
                          <MathFoundationVisuals visualId={activeSection.visualId} />
                        </ExpandableVisualFrame>
                      </section>
                    )}

                    {activeSection.workedExamples &&
                      activeSection.workedExamples.length > 0 && (
                        <section
                          id="lecture-examples"
                          className="mt-9 scroll-mt-36 border-t border-slate-200 pt-8 dark:border-slate-800"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                                {t('Worked Examples', 'Contoh Soal')}
                              </h3>
                              <p className="mt-1 text-[15.5px] leading-relaxed text-slate-600 dark:text-slate-400">
                                {t(
                                  'Attempt each problem on paper first, then open the step-by-step derivation to verify every algebraic transition.',
                                  'Coba kerjakan setiap soal di kertas terlebih dahulu, lalu buka penurunan langkah demi langkah untuk memeriksa setiap transisi aljabar.'
                                )}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={toggleAllExampleSolutions}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 print:hidden"
                            >
                              {allExamplesOpen ? (
                                <>
                                  <EyeOff className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                                  {t('Collapse Worked Solutions', 'Tutup Solusi Contoh')}
                                </>
                              ) : (
                                <>
                                  <Eye className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
                                  {t('Expand Worked Solutions', 'Buka Solusi Contoh')}
                                </>
                              )}
                            </button>
                          </div>

                          <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                            {activeSection.workedExamples.map((example, exampleIdx) => {
                              const isOpen = !!openExampleSolutions[example.id];
                              const solutionStart = workedExampleSolutionStarts[exampleIdx] ?? 1;
                              return (
                                <div key={example.id} className="py-6">
                                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                                    <span className="text-[13px] font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                                      {isId
                                        ? `Contoh ${example.number.replace(/^Example\s*/i, '')}`
                                        : example.number}
                                    </span>
                                    <h4 className="font-latex text-base font-bold text-slate-900 sm:text-[16.5px] dark:text-slate-100">
                                      <LatexInlineText text={example.title} />
                                    </h4>
                                  </div>

                                  <div className="mt-3">
                                    <LatexDocument
                                      source={example.promptTex}
                                      enumerateAllEquations
                                      equationStartNumber={1}
                                    />
                                  </div>

                                  {example.stepsNote && (
                                    <p className="mt-2.5 text-[13.5px] italic text-slate-500 dark:text-slate-400">
                                      {t('Study note:', 'Catatan belajar:')}{' '}
                                      <LatexInlineText text={example.stepsNote} />
                                    </p>
                                  )}

                                  <div className="mt-4">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        setOpenExampleSolutions((prev) => ({
                                          ...prev,
                                          [example.id]: !prev[example.id],
                                        }))
                                      }
                                      aria-expanded={isOpen}
                                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                                        isOpen
                                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                      }`}
                                    >
                                      {isOpen ? (
                                        <>
                                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                                          {t('Hide Solution', 'Sembunyikan Solusi')}
                                        </>
                                      ) : (
                                        <>
                                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                          {t('Show Step-by-Step Solution', 'Tampilkan Solusi Bertahap')}
                                        </>
                                      )}
                                    </button>
                                  </div>

                                  {isOpen && (
                                    <div className="mt-4 rounded-lg border border-emerald-200/80 bg-emerald-50/25 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25">
                                      <p className="mb-2.5 text-[13px] font-bold text-emerald-800 dark:text-emerald-400">
                                        {t('Step-by-Step Solution', 'Solusi Bertahap')}
                                      </p>
                                      <LatexDocument
                                        source={example.solutionTex}
                                        enumerateAllEquations
                                        equationStartNumber={solutionStart}
                                      />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      )}

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-50 px-5 py-4 dark:bg-slate-800/60 print:hidden">
                      <p className="text-[14.5px] text-slate-600 dark:text-slate-300">
                        {t(
                          `Ready to test your mastery of § ${activeSection.sectionCode} without looking at worked notes?`,
                          `Siap menguji pemahaman Anda pada § ${activeSection.sectionCode} tanpa melihat catatan contoh?`
                        )}
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setLectureMode('practice');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        {t('Go to Practice Problems', 'Buka Latihan Soal')} ({activeSection.practiceProblems?.length ?? 0})
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {lectureMode === 'practice' && (
                  <div className="mt-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                          {t('Practice Problems:', 'Latihan Soal:')} § {activeSection.sectionCode}
                        </h3>
                        <p className="mt-1.5 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
                          {t(
                            'Work through each problem completely before opening the hint or solution. Every problem corresponds directly to the techniques in the study notes.',
                            'Kerjakan setiap soal secara tuntas terlebih dahulu sebelum membuka petunjuk atau solusi. Setiap soal berkaitan langsung dengan teknik pada catatan materi.'
                          )}
                        </p>
                      </div>
                      {practiceProblems.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2 print:hidden">
                          {practiceWithHints.length > 0 && (
                            <button
                              type="button"
                              onClick={toggleAllPracticeHints}
                              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                            >
                              <Lightbulb className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" aria-hidden="true" />
                              {allPracticeHintsOpen
                                ? t('Hide All Hints', 'Sembunyikan Semua Petunjuk')
                                : t('Show All Hints', 'Tampilkan Semua Petunjuk')}
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={toggleAllPracticeSolutions}
                            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 shadow-xs hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            {allPracticeSolutionsOpen ? (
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
                        </div>
                      )}
                    </div>

                    <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {activeSection.practiceProblems?.map((problem, problemIdx) => {
                        const hintOpen = !!openPracticeHints[problem.id];
                        const solOpen = !!openPracticeSolutions[problem.id];
                        const afterPromptStart = practiceSolutionStarts[problemIdx] ?? 1;

                        return (
                          <div key={problem.id} className="py-6">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <span className="text-[13px] font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                                  {t('Problem', 'Soal')} {problem.number}
                                </span>
                                <h4 className="font-latex text-base font-bold text-slate-900 sm:text-[16.5px] dark:text-slate-100">
                                  <LatexInlineText text={problem.title} />
                                </h4>
                              </div>
                              <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
                                {translateDifficultyLabel(problem.difficulty, isId)}
                              </span>
                            </div>

                            <div className="mt-3">
                              <LatexDocument
                                source={problem.promptTex}
                                enumerateAllEquations
                                equationStartNumber={1}
                              />
                            </div>

                            <div className="mt-4 flex flex-wrap items-center gap-2.5">
                              {problem.hintTex && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setOpenPracticeHints((prev) => ({
                                      ...prev,
                                      [problem.id]: !prev[problem.id],
                                    }))
                                  }
                                  aria-expanded={hintOpen}
                                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                                    hintOpen
                                      ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-200'
                                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                  }`}
                                >
                                  <Lightbulb className="h-4 w-4" aria-hidden="true" />
                                  {hintOpen ? t('Hide Hint', 'Sembunyikan Petunjuk') : t('Show Hint', 'Tampilkan Petunjuk')}
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() =>
                                  setOpenPracticeSolutions((prev) => ({
                                    ...prev,
                                    [problem.id]: !prev[problem.id],
                                  }))
                                }
                                aria-expanded={solOpen}
                                className={`inline-flex items-center gap-1.5 rounded-lg border px-3.5 py-2 text-[13px] font-semibold transition-colors cursor-pointer ${
                                  solOpen
                                    ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                                }`}
                              >
                                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                                {solOpen ? t('Hide Solution', 'Sembunyikan Solusi') : t('Show Solution', 'Tampilkan Solusi')}
                              </button>
                            </div>

                            {hintOpen && problem.hintTex && (
                              <div className="mt-3.5 rounded-lg border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-900/70 dark:bg-amber-950/30">
                                <p className="mb-1.5 text-[13px] font-bold text-amber-800 dark:text-amber-400">
                                  {t('Hint', 'Petunjuk')}
                                </p>
                                <LatexDocument
                                  source={problem.hintTex}
                                  enumerateAllEquations
                                  equationStartNumber={afterPromptStart}
                                />
                              </div>
                            )}

                            {solOpen && (
                              <div className="mt-3.5 rounded-lg border border-emerald-200/80 bg-emerald-50/25 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25">
                                <p className="mb-2.5 text-[13px] font-bold text-emerald-800 dark:text-emerald-400">
                                  {t('Full Solution', 'Solusi Lengkap')}
                                </p>
                                <LatexDocument
                                  source={problem.solutionTex}
                                  enumerateAllEquations
                                  equationStartNumber={afterPromptStart}
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 print:hidden">
                      <button
                        type="button"
                        onClick={() => {
                          setLectureMode('notes');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        {t(
                          `Back to § ${activeSection.sectionCode} Study Notes`,
                          `Kembali ke Catatan Materi § ${activeSection.sectionCode}`
                        )}
                      </button>
                    </div>
                  </div>
                )}

                {lectureMode === 'formulas' && (
                  <div className="mt-6 space-y-8">
                    <div>
                      <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                        {t('Key Identities & Convergence Criteria', 'Identitas Utama & Kriteria Konvergensi')}
                      </h3>
                      <div className="mt-3.5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[14.5px] sm:text-[15px]">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-[13px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                              <th className="px-3 py-3.5 sm:px-4">{t('Rule / Identity', 'Aturan / Identitas')}</th>
                              <th className="px-3 py-3.5 sm:px-4">{t('Mathematical Statement', 'Pernyataan Matematis')}</th>
                              <th className="px-3 py-3.5 sm:px-4">{t('Validity & Scope', 'Syarat & Batas Berlaku')}</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {activeSection.formulaSheet?.map((item) => (
                              <tr key={item.name}>
                                <td className="px-3 py-4 align-top font-semibold text-slate-900 sm:px-4 dark:text-slate-100">
                                  <LatexInlineText text={item.name} />
                                </td>
                                <td className="px-3 py-4 align-top text-slate-900 sm:px-4 dark:text-slate-100">
                                  <KatexInline tex={item.formulaTex} className="katex-wrap" />
                                </td>
                                <td className="px-3 py-4 align-top text-[13.5px] text-slate-600 sm:px-4 dark:text-slate-300">
                                  <LatexInlineText text={item.conditionNote} />
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {activeSection.commonMistakes && activeSection.commonMistakes.length > 0 && (
                      <div className="border-t border-slate-200 pt-7 dark:border-slate-800">
                        <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                          {t('Common Pitfalls to Watch Out For', 'Kesalahan Umum yang Perlu Diwaspadai')}
                        </h3>
                        <ul className="mt-3.5 list-disc space-y-2.5 pl-6 text-base leading-[1.75] text-slate-700 sm:text-[16.5px] dark:text-slate-300">
                          {activeSection.commonMistakes.map((mistake, idx) => (
                            <li key={idx}>
                              <LatexInlineText text={mistake} />
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </>
            ) : (
              <div className="mt-6 space-y-6">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex items-start gap-3">
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div className="text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        {t(
                          'Section Syllabus Outline · Manuscript In Progress',
                          'Garis Besar Silabus Subbab · Naskah Sedang Disusun'
                        )}
                      </p>
                      <p className="mt-1">
                        {t(
                          `The complete step-by-step study notes, derivations, and practice sets for § ${activeSection.sectionCode} are currently being authored. Meanwhile, inspect `,
                          `Catatan materi bertahap, penurunan rumus, dan latihan soal lengkap untuk § ${activeSection.sectionCode} sedang disusun. Sementara itu, silakan lihat `
                        )}
                        <button
                          type="button"
                          onClick={() => selectSection('1-1')}
                          className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                        >
                          § 1.1 Partial Sums &amp; Geometric Series
                        </button>{' '}
                        {t('or', 'atau')}{' '}
                        <button
                          type="button"
                          onClick={() => selectSection('1-2')}
                          className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                        >
                          § 1.2 Convergence Tests
                        </button>{' '}
                        {t('for live authored examples.', 'sebagai contoh materi yang telah terbit.')}
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                    {t('Chapter Context', 'Konteks Bab')}
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
                    <LatexInlineText text={activeChapterMeta.subtitle} />
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
                  <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                    {t('Planned Learning Objectives', 'Rencana Tujuan Pembelajaran')}
                  </h3>
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-[1.75] text-slate-700 sm:text-[16.5px] dark:text-slate-300">
                    {activeSection.learningObjectives.map((obj, idx) => (
                      <li key={idx}>
                        <LatexInlineText text={obj} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            <footer className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 print:hidden">
              {prevSection ? (
                <button
                  type="button"
                  onClick={() => selectSection(prevSection.id)}
                  title={stripLatex(
                    `${t('Previous section', 'Subbab sebelumnya')}: § ${prevSection.sectionCode} ${prevSection.title}`
                  )}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-paper px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t('Previous', 'Sebelumnya')} (§ {prevSection.sectionCode})</span>
                </button>
              ) : (
                <div />
              )}

              {nextSection && (
                <button
                  type="button"
                  onClick={() => selectSection(nextSection.id)}
                  title={stripLatex(
                    `${t('Next section', 'Subbab berikutnya')}: § ${nextSection.sectionCode} ${nextSection.title}`
                  )}
                  className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-paper px-3.5 py-2 text-sm font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <span>{t('Next', 'Berikutnya')} (§ {nextSection.sectionCode})</span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </footer>
        </article>
        {showOutlineRail && (
          <LectureOutlineRail
            items={outlineItems}
            accent="blue"
            readingMinutes={readingMinutes}
            onJump={jumpToElement}
          />
        )}
        </div>
      </section>
    </div>
  );
}
