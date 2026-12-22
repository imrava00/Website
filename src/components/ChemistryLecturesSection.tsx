import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Calculator,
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
  X,
} from 'lucide-react';
import { getChemistrySectionFromHash, type PageId } from '../App';
import {
  ALL_CHEM_SECTION_SUMMARIES,
  CHEM_CHAPTER_INDEX,
  getCachedChemChapter,
  getChemChapterSummary,
  getChemSectionSummaryById,
  loadChemChapter,
  type ChemChapterSummary,
  type ChemSectionSummary,
} from '../data/chemistryLecturesSyllabus';
import type { ChemChapterGroup, ChemSectionEntry } from '../types/chemistryLectures';
import { CHEM_VISUAL_TITLES, ChemistryLectureVisuals } from './ChemistryLectureVisuals';
import { KatexInline } from './KatexInline';
import { countDisplayEquations, LatexDocument, LatexInlineText } from './LatexDocument';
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
import { CHEM_CHAPTER_TITLES_ID, translateDifficultyLabel } from '../data/idCatalogTranslations';

interface ChemistryLecturesSectionProps {
  onNavigate: (page: PageId) => void;
  embedded?: boolean;
}

type LectureMode = 'notes' | 'practice' | 'formulas';

const STORAGE_KEY_COMPLETED = 'chemistry_lectures_completed_sections_v1';
const STORAGE_KEY_ACTIVE = 'chemistry_lectures_active_section_v1';

function loadCompletedSet(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_COMPLETED);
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

export function ChemistryLecturesSection({
  onNavigate,
  embedded = false,
}: ChemistryLecturesSectionProps) {
  const { isId, t } = useLanguage();
  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    if (typeof window === 'undefined') return 'chem-1-1';
    const fromHash = getChemistrySectionFromHash();
    if (fromHash && getChemSectionSummaryById(fromHash)) return fromHash;
    const saved = window.localStorage.getItem(STORAGE_KEY_ACTIVE);
    return saved && getChemSectionSummaryById(saved) ? saved : 'chem-1-1';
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

  const activeSectionMeta: ChemSectionSummary = useMemo(
    () => getChemSectionSummaryById(activeSectionId) ?? ALL_CHEM_SECTION_SUMMARIES[0],
    [activeSectionId]
  );

  const activeChapterMeta: ChemChapterSummary = useMemo(
    () => getChemChapterSummary(activeSectionMeta.chapterNumber) ?? CHEM_CHAPTER_INDEX[0],
    [activeSectionMeta.chapterNumber]
  );

  const [loadedChapter, setLoadedChapter] = useState<ChemChapterGroup | null>(
    () => getCachedChemChapter(activeSectionMeta.chapterNumber) ?? null
  );
  const [chapterLoadError, setChapterLoadError] = useState<string | null>(null);

  useEffect(() => {
    const targetChapter = activeSectionMeta.chapterNumber;
    const cached = getCachedChemChapter(targetChapter);
    if (cached) {
      setLoadedChapter(cached);
      setChapterLoadError(null);
      return;
    }

    let cancelled = false;
    setLoadedChapter(null);
    setChapterLoadError(null);
    void loadChemChapter(targetChapter)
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

  const activeSection: ChemSectionEntry | null = useMemo(() => {
    if (!loadedChapter || loadedChapter.number !== activeSectionMeta.chapterNumber) {
      return null;
    }
    return loadedChapter.sections.find((s) => s.id === activeSectionMeta.id) ?? null;
  }, [loadedChapter, activeSectionMeta.chapterNumber, activeSectionMeta.id]);

  const getChemChapterTitle = (num: number, fallback: string) =>
    isId ? (CHEM_CHAPTER_TITLES_ID[num] ?? fallback) : fallback;

  const activeLinearIndex = useMemo(
    () => ALL_CHEM_SECTION_SUMMARIES.findIndex((s) => s.id === activeSectionMeta.id),
    [activeSectionMeta.id]
  );

  const prevSection =
    activeLinearIndex > 0 ? ALL_CHEM_SECTION_SUMMARIES[activeLinearIndex - 1] : undefined;
  const nextSection =
    activeLinearIndex >= 0 && activeLinearIndex < ALL_CHEM_SECTION_SUMMARIES.length - 1
      ? ALL_CHEM_SECTION_SUMMARIES[activeLinearIndex + 1]
      : undefined;

  useEffect(() => {
    const syncSectionFromHash = () => {
      const fromHash = getChemistrySectionFromHash();
      if (fromHash && getChemSectionSummaryById(fromHash)) {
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
      if (h.startsWith('#lectures') || h.startsWith('#chemistry-lectures')) {
        window.history.replaceState(null, '', `#lectures?subject=chemistry&section=${sectionId}`);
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
    if (!normalizedQuery) return CHEM_CHAPTER_INDEX;
    return CHEM_CHAPTER_INDEX.map((chapter) => {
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
  const activeToolConnections = activeSection?.toolConnections ?? activeSectionMeta.toolConnections;
  const activeMathConnections = activeSection?.mathConnections ?? activeSectionMeta.mathConnections;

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
    if (!activeSection) return [];
    const items: OutlineItem[] = [];
    if (activeSection.overviewTex || activeSection.learningObjectives.length > 0) {
      items.push({ id: 'chem-overview', label: t('Overview', 'Ringkasan') });
    }
    for (const block of activeSection.lectureBlocks ?? []) {
      items.push({ id: block.id, label: block.heading, useLatex: true });
    }
    if (activeSection.visualId) {
      items.push({ id: 'chem-visual', label: t('Visual Intuition', 'Intuisi Visual') });
    }
    if (workedExamples.length > 0) {
      items.push({
        id: 'chem-examples',
        label: t(`Worked Examples (${workedExamples.length})`, `Contoh Soal (${workedExamples.length})`),
      });
    }
    return items;
  }, [activeSection, workedExamples.length, t]);

  const readingMinutes = useMemo(() => {
    if (!activeSection) return 0;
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
          kicker={t('Undergraduate & Olympiad Chemistry Curriculum', 'Kurikulum Kimia Sarjana & Olimpiade')}
          title={t('Chemistry Learning Materials', 'Materi Belajar Kimia')}
          description={t(
            'Structured 27-chapter chemistry curriculum for undergraduate students and Olympiad preparation, moving from stoichiometry, thermochemistry, and quantum structure to electrochemistry and organic chemistry.',
            'Kurikulum kimia terstruktur sebanyak 27 bab untuk mahasiswa sarjana dan persiapan Olimpiade, mulai dari stoikiometri, termokimia, dan struktur kuantum hingga elektrokimia dan kimia organik.'
          )}
          printHidden
        />
      )}

      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 flex print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t('Chemistry chapters and sections', 'Daftar bab dan subbab materi kimia')}
        >
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[1px] transition-opacity"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label={t('Chemistry syllabus navigation', 'Navigasi silabus materi kimia')}
            className="relative z-10 flex h-full w-[340px] max-w-[88vw] flex-col border-r border-slate-200 bg-paper shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          >
            <div className="shrink-0 border-b border-slate-200 p-4 dark:border-slate-800">
              <div className="flex items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2 min-w-0">
                  <FlaskConical
                    className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400"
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
                  {CHEM_CHAPTER_INDEX.length} {t('chapters', 'bab')}
                </span>
                <span>
                  {completedIds.size}/{ALL_CHEM_SECTION_SUMMARIES.length} {t('completed', 'selesai')}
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
                    'Search stoichiometry, Born-Haber, Nernst, CFT...',
                    'Cari stoikiometri, Born-Haber, Nernst, CFT...'
                  )}
                  aria-label={t(
                    'Filter chemistry syllabus by topic, law, or section',
                    'Saring silabus kimia berdasarkan topik, hukum, atau subbab'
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
                          <p className="flex flex-wrap items-center gap-x-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums">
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
                            <LatexInlineText text={getChemChapterTitle(chapter.number, chapter.title)} />
                          </p>
                        </div>
                        {isOpen ? (
                          <ChevronDown className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
                        ) : (
                          <ChevronRight className="mt-1 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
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
              <PanelLeft className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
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
                {completedIds.size}/{ALL_CHEM_SECTION_SUMMARIES.length} {t('completed', 'selesai')}
              </span>
              {showOutlineRail && (
                <StickyOutlineDropdown
                  items={outlineItems}
                  accent="emerald"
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
        <ReadingProgressBar accent="emerald" embedded />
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
                  <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                    {t('Chapter', 'Bab')} {activeChapterMeta.number}:{' '}
                    <LatexInlineText text={getChemChapterTitle(activeChapterMeta.number, activeChapterMeta.title)} />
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
                  (activeSectionMeta.toolConnections && activeSectionMeta.toolConnections.length > 0) ||
                  (activeSectionMeta.mathConnections && activeSectionMeta.mathConnections.length > 0)) && (
                  <div className="mt-3.5 flex flex-col gap-1.5 text-[13px] text-slate-600 dark:text-slate-300">
                    {activeSectionMeta.prerequisites.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {t('Prerequisites:', 'Prasyarat:')}
                        </span>
                        {activeSectionMeta.prerequisites.map((preId, idx) => {
                          const pre = getChemSectionSummaryById(preId);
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
                                title={stripLatex(`§ ${pre.sectionCode}: ${pre.title}`)}
                                className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                              >
                                § {pre.sectionCode}
                              </button>
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {activeToolConnections && activeToolConnections.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {t('Interactive Lab / Tool:', 'Simulasi Interaktif:')}
                        </span>
                        {activeToolConnections.map((conn, idx) => (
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

                    {activeMathConnections && activeMathConnections.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          {t('Math Background:', 'Dasar Matematika:')}
                        </span>
                        {activeMathConnections.map((mc, idx) => (
                          <span key={mc.sectionId} className="inline-flex items-center gap-1">
                            {idx > 0 && (
                              <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                                ·
                              </span>
                            )}
                            <a
                              href={`#lectures?subject=math&section=${mc.sectionId}`}
                              title={stripLatex(`§ ${mc.sectionCode}: ${mc.context}`)}
                              className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline underline-offset-4 dark:text-blue-400"
                            >
                              <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                              § {mc.sectionCode} <LatexInlineText text={mc.label} />
                            </a>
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
            ) : (
              <>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800 print:hidden">
                  <div
                    role="tablist"
                    aria-label={t('Chemistry study mode', 'Mode belajar materi kimia')}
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
                      {t('Practice Problems', 'Latihan Soal')} ({practiceProblems.length})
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
                    <section id="chem-overview" className="scroll-mt-36">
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
                        id="chem-visual"
                        className="mt-9 scroll-mt-36 border-t border-slate-100 pt-7 dark:border-slate-800"
                      >
                        <ExpandableVisualFrame
                          figureLabel={`${t('Figure', 'Gambar')} ${activeSection.sectionCode}`}
                          titleNode={
                            <LatexInlineText text={CHEM_VISUAL_TITLES[activeSection.visualId]} />
                          }
                          accent="emerald"
                        >
                          <ChemistryLectureVisuals visualId={activeSection.visualId} />
                        </ExpandableVisualFrame>
                      </section>
                    )}

                    {workedExamples.length > 0 && (
                      <section
                        id="chem-examples"
                        className="mt-9 scroll-mt-36 border-t border-slate-200 pt-7 dark:border-slate-800"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                            {t('Worked Examples', 'Contoh Soal')}
                          </h3>
                        </div>

                        <div className="mt-4 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                          {workedExamples.map((example, exampleIdx) => {
                            const isOpen = !!openExampleSolutions[example.id];
                            const solutionStart = workedExampleSolutionStarts[exampleIdx] ?? 1;
                            return (
                              <div key={example.id} className="py-6">
                                <div className="flex flex-wrap items-baseline gap-2.5">
                                  <span className="text-[13px] font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
                                    {isId
                                      ? `Contoh ${example.number.replace(/^Example\s*/i, '')}`
                                      : example.number.startsWith('Example')
                                      ? example.number
                                      : `Example ${example.number}`}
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

                                <div className="mt-4 print:hidden">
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
                        {t('Go to Practice Problems', 'Buka Latihan Soal')} ({practiceProblems.length})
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
                            'Work through each problem completely before opening the hint or solution.',
                            'Kerjakan setiap soal secara tuntas terlebih dahulu sebelum membuka petunjuk atau solusi.'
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
                      {practiceProblems.map((problem, problemIdx) => {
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

                            <div className="mt-4 flex flex-wrap items-center gap-2.5 print:hidden">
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
                        {t('Key Laws, Equations & Scope', 'Hukum Utama, Persamaan & Batas Berlaku')}
                      </h3>
                      <div className="mt-3.5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[14.5px] sm:text-[15px]">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-[13px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                              <th className="px-3 py-3.5 sm:px-4">{t('Law / Expression', 'Hukum / Persamaan')}</th>
                              <th className="px-3 py-3.5 sm:px-4">{t('Quantitative Formula', 'Rumus Kuantitatif')}</th>
                              <th className="px-3 py-3.5 sm:px-4">{t('Validity & Conditions', 'Syarat & Batas Berlaku')}</th>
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
                          {t('Common Pitfalls', 'Kesalahan Umum')}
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
            accent="emerald"
            readingMinutes={readingMinutes}
            onJump={jumpToElement}
          />
        )}
        </div>
      </section>
    </div>
  );
}
