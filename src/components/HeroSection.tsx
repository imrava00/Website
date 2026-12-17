import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, FlaskConical } from 'lucide-react';
import type { PageId } from '../App';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

interface HeroSlide {
  src: string;
  alt: string;
  caption: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/assets/aistudio/HKUST__1__52a28e97.jpeg',
    alt: 'The red sundial sculpture on the Entrance Piazza at the Hong Kong University of Science and Technology',
    caption: 'HKUST Entrance Piazza · Clear Water Bay',
  },
  {
    src: '/assets/aistudio/HKUST__2__47d29ada.jpeg',
    alt: 'Tree-shaded campus walkway leading toward academic buildings at the Hong Kong University of Science and Technology',
    caption: 'Campus Walkway · Clear Water Bay',
  },
  {
    src: '/assets/aistudio/HKUST__3__e2cb99fa.png',
    alt: 'View of Clear Water Bay and campus buildings at the Hong Kong University of Science and Technology under a clear blue sky',
    caption: 'Clear Water Bay Panorama · HKUST',
  },
];

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(goToNext, 5500);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const markFailed = (idx: number) => {
    setFailedSlides((prev) => (prev[idx] ? prev : { ...prev, [idx]: true }));
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section id="overview" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-latex text-4xl font-bold tracking-[-0.015em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Structure, Bonding, and Mechanism.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-slate-600 dark:text-slate-300 sm:text-[18px]">
              Investigating molecular architecture, electronic structure and chemical bonding through
              conceptual DFT, and elementary pathways in organometallic catalysis.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#mentorship"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('mentorship');
                }}
                className="inline-flex min-h-10 items-center rounded-lg bg-emerald-700 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
              >
                Mentorship
              </a>
              <a
                href="#problem-sets"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('problem-sets');
                }}
                className="inline-flex min-h-10 items-center rounded-lg bg-amber-700 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-amber-800 dark:bg-amber-600 dark:hover:bg-amber-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-700"
              >
                Problem Sets
              </a>
              <a
                href="#math-lectures"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('math-lectures');
                }}
                className="inline-flex min-h-10 items-center rounded-lg bg-slate-900 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Math Lectures
              </a>
              <a
                href="#chemistry-lectures"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('chemistry-lectures');
                }}
                className="inline-flex min-h-10 items-center rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-[15px] font-semibold text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
              >
                Chemistry Lectures
              </a>
              <a
                href="#chemistry-tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('chemistry-tools');
                }}
                className="inline-flex min-h-10 items-center rounded-lg bg-blue-700 px-5 py-2.5 text-[15px] font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Chemistry Tools
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div
              role="region"
              aria-roledescription="carousel"
              aria-label="HKUST campus gallery"
              tabIndex={0}
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              onFocus={() => setIsPaused(true)}
              onBlur={() => setIsPaused(false)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  goToPrev();
                } else if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  goToNext();
                }
              }}
              className="group relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-800 dark:bg-slate-900 sm:h-96 lg:h-full lg:min-h-[380px]"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={slide.src}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-opacity duration-500 ease-out motion-reduce:transition-none ${
                      isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
                    }`}
                  >
                    {!failedSlides[idx] ? (
                      <img
                        src={slide.src}
                        alt={slide.alt}
                        referrerPolicy="no-referrer"
                        onError={() => markFailed(idx)}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-slate-900 dark:to-slate-800">
                        <FlaskConical className="h-10 w-10 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                        <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                          {slide.caption}
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Previous / Next Controls */}
              <button
                type="button"
                onClick={goToPrev}
                aria-label="Previous campus photo"
                className="absolute left-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-xs transition-colors hover:bg-slate-950/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={goToNext}
                aria-label="Next campus photo"
                className="absolute right-3 top-1/2 z-20 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-slate-950/60 text-white backdrop-blur-xs transition-colors hover:bg-slate-950/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>

              {/* Measured Scrim & Slide Indicators */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-4 pb-3.5 pt-10">
                <p className="text-xs font-medium text-white/95 sm:text-[13px]">
                  <span>{currentSlide.caption}</span>
                  <span aria-hidden="true" className="mx-1.5 text-white/50">
                    ·
                  </span>
                  <span className="tabular-nums text-white/80">
                    {activeIndex + 1} / {HERO_SLIDES.length}
                  </span>
                </p>

                <div className="pointer-events-auto flex items-center gap-1.5" role="tablist" aria-label="Select campus photo">
                  {HERO_SLIDES.map((slide, idx) => {
                    const isSelected = idx === activeIndex;
                    return (
                      <button
                        key={slide.src}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                        onClick={() => setActiveIndex(idx)}
                        className="inline-flex h-7 items-center justify-center px-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-white rounded"
                      >
                        <span
                          className={`block h-1.5 rounded-full transition-all duration-200 ${
                            isSelected ? 'w-6 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
