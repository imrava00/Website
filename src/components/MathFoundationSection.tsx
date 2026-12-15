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
  FileText,
  FlaskConical,
  Lightbulb,
  ListChecks,
  Search,
  Sparkles,
} from 'lucide-react';
import type { PageId } from '../App';
import {
  ALL_MATH_SECTIONS,
  getChapterForSection,
  getMathSectionById,
  MATH_CHAPTERS,
  type MathSectionEntry,
} from '../data/mathFoundationSyllabus';
import { KatexInline } from './KatexInline';
import { LatexDocument, LatexInlineText } from './LatexDocument';
import { MathFoundationVisuals } from './MathFoundationVisuals';
import { PageHeader } from './PageHeader';

interface MathFoundationSectionProps {
  onNavigate: (page: PageId) => void;
}

type LectureMode = 'notes' | 'practice' | 'formulas';

const STORAGE_KEY_COMPLETED = 'math_foundation_completed_sections_v1';
const STORAGE_KEY_ACTIVE = 'math_foundation_active_section_v1';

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

export function MathFoundationSection({ onNavigate }: MathFoundationSectionProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>(() => {
    if (typeof window === 'undefined') return '1-1';
    const saved = window.localStorage.getItem(STORAGE_KEY_ACTIVE);
    return saved && getMathSectionById(saved) ? saved : '1-1';
  });

  const [lectureMode, setLectureMode] = useState<LectureMode>('notes');
  const [syllabusQuery, setSyllabusQuery] = useState('');
  const [mobileIndexOpen, setMobileIndexOpen] = useState(false);

  const [expandedChapters, setExpandedChapters] = useState<Record<number, boolean>>(() => ({
    1: true,
    2: true,
    3: true,
    4: true,
    5: true,
    6: true,
    7: true,
    8: true,
    9: true,
    10: true,
    11: true,
    12: true,
  }));

  const [completedIds, setCompletedIds] = useState<Set<string>>(() => loadCompletedSet());

  // Expand/collapse individual solutions & hints in Lecture Notes & Practice Problems
  const [openExampleSolutions, setOpenExampleSolutions] = useState<Record<string, boolean>>({});
  const [openPracticeHints, setOpenPracticeHints] = useState<Record<string, boolean>>({});
  const [openPracticeSolutions, setOpenPracticeSolutions] = useState<Record<string, boolean>>({});

  const activeSection: MathSectionEntry = useMemo(
    () => getMathSectionById(activeSectionId) ?? ALL_MATH_SECTIONS[0],
    [activeSectionId]
  );

  const activeChapter = useMemo(
    () => getChapterForSection(activeSection.chapterNumber) ?? MATH_CHAPTERS[0],
    [activeSection.chapterNumber]
  );

  const activeLinearIndex = useMemo(
    () => ALL_MATH_SECTIONS.findIndex((s) => s.id === activeSection.id),
    [activeSection.id]
  );

  const prevSection =
    activeLinearIndex > 0 ? ALL_MATH_SECTIONS[activeLinearIndex - 1] : undefined;
  const nextSection =
    activeLinearIndex >= 0 && activeLinearIndex < ALL_MATH_SECTIONS.length - 1
      ? ALL_MATH_SECTIONS[activeLinearIndex + 1]
      : undefined;

  // Ensure active chapter stays expanded & persist active section
  useEffect(() => {
    setExpandedChapters((prev) =>
      prev[activeSection.chapterNumber]
        ? prev
        : { ...prev, [activeSection.chapterNumber]: true }
    );
    try {
      window.localStorage.setItem(STORAGE_KEY_ACTIVE, activeSection.id);
    } catch {
      // Ignore storage quota issues
    }
  }, [activeSection.id, activeSection.chapterNumber]);

  const selectSection = (sectionId: string, preferredMode: LectureMode = 'notes') => {
    setActiveSectionId(sectionId);
    setLectureMode(preferredMode);
    setOpenExampleSolutions({});
    setOpenPracticeHints({});
    setOpenPracticeSolutions({});
    setMobileIndexOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChapter = (chapterNum: number) => {
    setExpandedChapters((prev) => ({ ...prev, [chapterNum]: !prev[chapterNum] }));
  };

  const toggleCompleted = (sectionId: string) => {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) next.delete(sectionId);
      else next.add(sectionId);
      try {
        window.localStorage.setItem(STORAGE_KEY_COMPLETED, JSON.stringify([...next]));
      } catch {
        // Ignore storage quota issues
      }
      return next;
    });
  };

  const normalizedQuery = syllabusQuery.trim().toLowerCase();

  const filteredChapters = useMemo(() => {
    if (!normalizedQuery) return MATH_CHAPTERS;
    return MATH_CHAPTERS.map((chapter) => {
      const chapterMatches =
        chapter.title.toLowerCase().includes(normalizedQuery) ||
        `chapter ${chapter.number}`.includes(normalizedQuery) ||
        `ch ${chapter.number}`.includes(normalizedQuery);

      const matchedSections = chapter.sections.filter(
        (sec) =>
          chapterMatches ||
          sec.title.toLowerCase().includes(normalizedQuery) ||
          sec.sectionCode.toLowerCase().includes(normalizedQuery)
      );

      return { ...chapter, sections: matchedSections };
    }).filter((chapter) => chapter.sections.length > 0);
  }, [normalizedQuery]);

  const isCompleted = completedIds.has(activeSection.id);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      {/* Header */}
      <PageHeader
        kicker="Progressive Lecture Notes"
        title="Mathematical Foundation"
        description="Step-by-step mathematical methods organized by chapter and section, moving from foundational proofs to worked examples and practice sets."
        printHidden
      />

      {/* Main Split Textbook Workspace */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 print:py-2">
        {/* Mobile Syllabus Toggle */}
        <div className="mb-4 lg:hidden print:hidden">
          <button
            type="button"
            onClick={() => setMobileIndexOpen((v) => !v)}
            aria-expanded={mobileIndexOpen}
            className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-left text-sm font-semibold text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              <BookOpen className="h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400" aria-hidden="true" />
              <span className="truncate">
                Syllabus Index · § {activeSection.sectionCode} <LatexInlineText text={activeSection.title} />
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                mobileIndexOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[276px_minmax(0,1fr)] lg:items-start xl:grid-cols-[296px_minmax(0,1fr)] xl:gap-8">
          {/* Left Sticky Course Syllabus Tree */}
          <aside
            aria-label="Course syllabus navigation"
            className={`${
              mobileIndexOpen ? 'block' : 'hidden lg:block'
            } lg:sticky lg:top-20 print:hidden`}
          >
            <div className="rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="border-b border-slate-200 p-3.5 dark:border-slate-800">
                <div className="flex items-center justify-between pb-2.5">
                  <span className="text-[13px] font-semibold text-slate-900 dark:text-slate-100">
                    Course Contents
                  </span>
                  <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                    {completedIds.size}/{ALL_MATH_SECTIONS.length} completed
                  </span>
                </div>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={syllabusQuery}
                    onChange={(e) => setSyllabusQuery(e.target.value)}
                    placeholder="Filter chapters or sections..."
                    aria-label="Filter syllabus"
                    className="h-9 w-full rounded-lg border border-slate-200 bg-slate-50 pl-8 pr-3 text-[13px] text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>
              </div>

              <nav className="max-h-[70vh] divide-y divide-slate-100 overflow-y-auto dark:divide-slate-800/80">
                {filteredChapters.length === 0 ? (
                  <p className="p-4 text-center text-[13px] text-slate-500 dark:text-slate-400">
                    No matching sections found.
                  </p>
                ) : (
                  filteredChapters.map((chapter) => {
                    const isOpen = !!expandedChapters[chapter.number] || normalizedQuery.length > 0;
                    const containsActive = chapter.number === activeSection.chapterNumber;
                    return (
                      <div key={chapter.number} className="py-1.5">
                        <button
                          type="button"
                          onClick={() => toggleChapter(chapter.number)}
                          aria-expanded={isOpen}
                          className={`flex w-full items-start justify-between gap-2 px-3.5 py-2 text-left transition-colors cursor-pointer ${
                            containsActive
                              ? 'text-slate-950 dark:text-white'
                              : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 tabular-nums">
                              Chapter {chapter.number}
                            </p>
                            <p className="mt-0.5 font-latex text-[14px] font-bold leading-snug">
                              <LatexInlineText text={chapter.title} />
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
                              const isSelected = section.id === activeSection.id;
                              const done = completedIds.has(section.id);
                              const isPublished = section.status === 'published';

                              return (
                                <button
                                  key={section.id}
                                  type="button"
                                  onClick={() => selectSection(section.id)}
                                  className={`flex w-full items-start gap-2 px-3.5 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                                    isSelected
                                      ? 'bg-blue-50/85 font-semibold text-blue-900 dark:bg-blue-950/60 dark:text-blue-100'
                                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                                  }`}
                                >
                                  <span className="mt-0.5 shrink-0 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                                    §{section.sectionCode}
                                  </span>
                                  <span className="min-w-0 flex-1 leading-snug">
                                    <LatexInlineText text={section.title} />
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
                                        title="Full lecture available"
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
            </div>
          </aside>

          {/* Right Progressive Lecture Manuscript */}
          <article className="min-w-0 rounded-xl border border-slate-200 bg-white p-6 sm:p-9 lg:p-10 dark:border-slate-800 dark:bg-slate-900 print:border-0 print:p-0">
            {/* Breadcrumb & Section Actions */}
            <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-start sm:justify-between dark:border-slate-800">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    Chapter {activeChapter.number}: <LatexInlineText text={activeChapter.title} />
                  </span>
                  <span aria-hidden="true">/</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Section {activeSection.sectionCode}
                  </span>
                </div>

                <h2 className="mt-2 font-latex text-xl font-bold tracking-tight text-slate-900 sm:text-[1.45rem] sm:leading-snug dark:text-slate-100">
                  § {activeSection.sectionCode} <LatexInlineText text={activeSection.title} />
                </h2>

                {/* Prerequisites & Chemistry Links inline */}
                {(activeSection.prerequisites.length > 0 ||
                  (activeSection.chemistryConnections &&
                    activeSection.chemistryConnections.length > 0)) && (
                  <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[13px] text-slate-600 dark:text-slate-300">
                    {activeSection.prerequisites.length > 0 && (
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-medium text-slate-500 dark:text-slate-400">
                          Prerequisites:
                        </span>
                        {activeSection.prerequisites.map((preId, idx) => {
                          const pre = getMathSectionById(preId);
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

                    {activeSection.chemistryConnections &&
                      activeSection.chemistryConnections.length > 0 && (
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-medium text-slate-500 dark:text-slate-400">
                            Applied in:
                          </span>
                          {activeSection.chemistryConnections.map((conn, idx) => (
                            <span key={conn.pageId} className="inline-flex items-center gap-1">
                              {idx > 0 && (
                                <span aria-hidden="true" className="text-slate-300 dark:text-slate-600">
                                  ·
                                </span>
                              )}
                              <button
                                type="button"
                                onClick={() => onNavigate(conn.pageId)}
                                title={conn.context}
                                className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline underline-offset-4 cursor-pointer dark:text-emerald-400"
                              >
                                <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                                {conn.label}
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
                  onClick={() => toggleCompleted(activeSection.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isCompleted
                      ? 'border-emerald-300 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  <Check className="h-4 w-4" aria-hidden="true" />
                  {isCompleted ? 'Completed' : 'Mark Completed'}
                </button>
              </div>
            </div>

            {activeSection.status === 'published' ? (
              <>
                {/* Study Mode Selection Bar */}
                <div className="mt-5 border-b border-slate-100 pb-5 dark:border-slate-800 print:hidden">
                  <div
                    role="tablist"
                    aria-label="Section study mode"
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
                      Lecture Notes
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
                      Practice Problems ({activeSection.practiceProblems?.length ?? 0})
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
                      Formulas &amp; Pitfalls
                    </button>
                  </div>
                </div>

                {/* MODE 1: LECTURE NOTES */}
                {lectureMode === 'notes' && (
                  <div className="mt-6">
                    {/* Learning Goals & Overview */}
                    <section id="lecture-overview">
                      <p className="text-[13px] font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                        Learning Objectives
                      </p>
                      <ul className="mt-2.5 list-disc space-y-1.5 pl-6 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
                        {activeSection.learningObjectives.map((obj, idx) => (
                          <li key={idx}>
                            <LatexInlineText text={obj} />
                          </li>
                        ))}
                      </ul>

                      {activeSection.overviewTex && (
                        <div className="mt-6 border-t border-slate-100 pt-6 dark:border-slate-800">
                          <LatexDocument source={activeSection.overviewTex} />
                        </div>
                      )}
                    </section>

                    {/* Core Theory Blocks */}
                    {activeSection.lectureBlocks?.map((block) => (
                      <section
                        key={block.id}
                        id={block.id}
                        className="mt-9 border-t border-slate-100 pt-7 dark:border-slate-800"
                      >
                        <h3 className="mb-3.5 font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                          <LatexInlineText text={block.heading} />
                        </h3>
                        <LatexDocument source={block.bodyTex} />
                      </section>
                    ))}

                    {/* Interactive Visual Intuition */}
                    {activeSection.visualId && (
                      <section
                        id="lecture-visual"
                        className="mt-9 border-t border-slate-100 pt-7 dark:border-slate-800"
                      >
                        <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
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
                            : 'Visual Intuition: Watch Terms & Partial Sums Evolve'}
                        </h3>
                        <p className="mt-1.5 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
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
                          ) : (
                            <>
                              Vary the series parameter and cutoff index{' '}
                              <KatexInline tex="N" /> directly to observe how the discrete terms{' '}
                              <KatexInline tex="a_n" /> dictate whether the cumulative sum{' '}
                              <KatexInline tex="S_N" /> stabilizes or grows unbounded.
                            </>
                          )}
                        </p>
                        <MathFoundationVisuals visualId={activeSection.visualId} />
                      </section>
                    )}

                    {/* Worked Examples (Paul's Notes Signature Step-by-Step Reveal) */}
                    {activeSection.workedExamples &&
                      activeSection.workedExamples.length > 0 && (
                        <section
                          id="lecture-examples"
                          className="mt-9 border-t border-slate-200 pt-8 dark:border-slate-800"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <div>
                              <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                                Worked Examples
                              </h3>
                              <p className="mt-1 text-[15.5px] leading-relaxed text-slate-600 dark:text-slate-400">
                                Attempt each problem on paper first, then open the step-by-step
                                derivation to verify every algebraic transition.
                              </p>
                            </div>
                          </div>

                          <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                            {activeSection.workedExamples.map((example) => {
                              const isOpen = !!openExampleSolutions[example.id];
                              return (
                                <div key={example.id} className="py-6">
                                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                                    <span className="text-[13px] font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                                      {example.number}
                                    </span>
                                    <h4 className="font-latex text-base font-bold text-slate-900 sm:text-[16.5px] dark:text-slate-100">
                                      <LatexInlineText text={example.title} />
                                    </h4>
                                  </div>

                                  <div className="mt-3">
                                    <LatexDocument source={example.promptTex} />
                                  </div>

                                  {example.stepsNote && (
                                    <p className="mt-2.5 text-[13.5px] italic text-slate-500 dark:text-slate-400">
                                      Study note: <LatexInlineText text={example.stepsNote} />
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
                                          Hide Solution
                                        </>
                                      ) : (
                                        <>
                                          <ChevronRight className="h-4 w-4" aria-hidden="true" />
                                          Show Step-by-Step Solution
                                        </>
                                      )}
                                    </button>
                                  </div>

                                  {isOpen && (
                                    <div className="mt-4 rounded-lg border border-emerald-200/80 bg-emerald-50/25 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25">
                                      <p className="mb-2.5 text-[13px] font-bold text-emerald-800 dark:text-emerald-400">
                                        Step-by-Step Solution
                                      </p>
                                      <LatexDocument source={example.solutionTex} />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </section>
                      )}

                    {/* End-of-Notes CTA into Practice Problems */}
                    <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-lg bg-slate-50 px-5 py-4 dark:bg-slate-800/60 print:hidden">
                      <p className="text-[14.5px] text-slate-600 dark:text-slate-300">
                        Ready to test your mastery of § {activeSection.sectionCode} without looking
                        at worked notes?
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setLectureMode('practice');
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-blue-800 transition-colors cursor-pointer whitespace-nowrap shrink-0 dark:bg-blue-600 dark:hover:bg-blue-500"
                      >
                        Go to Practice Problems ({activeSection.practiceProblems?.length ?? 0})
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                )}

                {/* MODE 2: PRACTICE PROBLEMS (Paul's Online Math Notes Dedicated Practice Page) */}
                {lectureMode === 'practice' && (
                  <div className="mt-6">
                    <div>
                      <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                        Practice Problems: § {activeSection.sectionCode}
                      </h3>
                      <p className="mt-1.5 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
                        Work through each problem completely before opening the hint or solution.
                        Every problem corresponds directly to the techniques in the lecture notes.
                      </p>
                    </div>

                    <div className="mt-6 divide-y divide-slate-200 border-t border-b border-slate-200 dark:divide-slate-800 dark:border-slate-800">
                      {activeSection.practiceProblems?.map((problem) => {
                        const hintOpen = !!openPracticeHints[problem.id];
                        const solOpen = !!openPracticeSolutions[problem.id];

                        return (
                          <div key={problem.id} className="py-6">
                            <div className="flex flex-wrap items-baseline justify-between gap-2">
                              <div className="flex flex-wrap items-baseline gap-2.5">
                                <span className="text-[13px] font-bold text-blue-700 dark:text-blue-400 tabular-nums">
                                  Problem {problem.number}
                                </span>
                                <h4 className="font-latex text-base font-bold text-slate-900 sm:text-[16.5px] dark:text-slate-100">
                                  <LatexInlineText text={problem.title} />
                                </h4>
                              </div>
                              <span className="text-[13px] font-medium text-slate-500 dark:text-slate-400">
                                {problem.difficulty}
                              </span>
                            </div>

                            <div className="mt-3">
                              <LatexDocument source={problem.promptTex} />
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
                                  {hintOpen ? 'Hide Hint' : 'Show Hint'}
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
                                {solOpen ? 'Hide Solution' : 'Show Solution'}
                              </button>
                            </div>

                            {hintOpen && problem.hintTex && (
                              <div className="mt-3.5 rounded-lg border border-amber-200/80 bg-amber-50/40 p-4 dark:border-amber-900/70 dark:bg-amber-950/30">
                                <p className="mb-1.5 text-[13px] font-bold text-amber-800 dark:text-amber-400">
                                  Hint
                                </p>
                                <LatexDocument source={problem.hintTex} />
                              </div>
                            )}

                            {solOpen && (
                              <div className="mt-3.5 rounded-lg border border-emerald-200/80 bg-emerald-50/25 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/25">
                                <p className="mb-2.5 text-[13px] font-bold text-emerald-800 dark:text-emerald-400">
                                  Full Solution
                                </p>
                                <LatexDocument source={problem.solutionTex} />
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
                        Back to § {activeSection.sectionCode} Lecture Notes
                      </button>
                    </div>
                  </div>
                )}

                {/* MODE 3: FORMULAS & COMMON MISTAKES */}
                {lectureMode === 'formulas' && (
                  <div className="mt-6 space-y-8">
                    <div>
                      <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                        Key Identities &amp; Convergence Criteria
                      </h3>
                      <div className="mt-3.5 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[540px] border-collapse text-left text-[14.5px] sm:text-[15px]">
                          <thead>
                            <tr className="border-b border-slate-200 bg-slate-50 text-[13px] font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                              <th className="px-3 py-3 sm:px-4">Rule / Identity</th>
                              <th className="px-3 py-3 sm:px-4">Mathematical Statement</th>
                              <th className="px-3 py-3 sm:px-4">Validity &amp; Scope</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {activeSection.formulaSheet?.map((item) => (
                              <tr key={item.name}>
                                <td className="px-3 py-3.5 align-top font-semibold text-slate-900 sm:px-4 dark:text-slate-100">
                                  <LatexInlineText text={item.name} />
                                </td>
                                <td className="px-3 py-3.5 align-top text-slate-900 sm:px-4 dark:text-slate-100">
                                  <KatexInline tex={item.formulaTex} className="katex-wrap" />
                                </td>
                                <td className="px-3 py-3.5 align-top text-[13.5px] text-slate-600 sm:px-4 dark:text-slate-300">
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
                          Common Pitfalls to Watch Out For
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
              /* PLANNED SECTION SYLLABUS OUTLINE VIEW */
              <div className="mt-6 space-y-6">
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-800/40">
                  <div className="flex items-start gap-3">
                    <Sparkles
                      className="mt-0.5 h-4 w-4 shrink-0 text-blue-700 dark:text-blue-400"
                      aria-hidden="true"
                    />
                    <div className="text-[14px] leading-relaxed text-slate-600 dark:text-slate-300">
                      <p className="font-semibold text-slate-900 dark:text-slate-100">
                        Section Syllabus Outline · Manuscript In Progress
                      </p>
                      <p className="mt-1">
                        The complete step-by-step progressive lecture notes, derivations, and
                        practice sets for § {activeSection.sectionCode} will be authored next once
                        the lecture layout is finalized. Meanwhile, inspect{' '}
                        <button
                          type="button"
                          onClick={() => selectSection('1-1')}
                          className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                        >
                          § 1.1 Partial Sums &amp; Geometric Series
                        </button>{' '}
                        or{' '}
                        <button
                          type="button"
                          onClick={() => selectSection('1-2')}
                          className="font-semibold text-blue-700 hover:underline underline-offset-4 cursor-pointer dark:text-blue-400"
                        >
                          § 1.2 Convergence Tests
                        </button>{' '}
                        for live authored examples.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                    Chapter Context
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
                    <LatexInlineText text={activeChapter.subtitle} />
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-6 dark:border-slate-800">
                  <h3 className="font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
                    Planned Learning Objectives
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

            {/* Simple Sequential Section Stepper */}
            <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 dark:border-slate-800 print:hidden">
              {prevSection ? (
                <button
                  type="button"
                  onClick={() => selectSection(prevSection.id)}
                  className="inline-flex max-w-full items-center gap-1.5 text-[15px] font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 transition-colors cursor-pointer dark:text-blue-400 dark:hover:text-blue-300"
                >
                  <ChevronLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">
                    Previous: § {prevSection.sectionCode} <LatexInlineText text={prevSection.title} />
                  </span>
                </button>
              ) : (
                <div />
              )}

              {nextSection && (
                <button
                  type="button"
                  onClick={() => selectSection(nextSection.id)}
                  className="ml-auto inline-flex max-w-full items-center gap-1.5 text-[15px] font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 transition-colors cursor-pointer dark:text-blue-400 dark:hover:text-blue-300"
                >
                  <span className="truncate">
                    Next: § {nextSection.sectionCode} <LatexInlineText text={nextSection.title} />
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              )}
            </footer>
          </article>
        </div>
      </section>
    </div>
  );
}
