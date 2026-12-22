import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowUp, ChevronDown, Clock, List, Maximize2, Minimize2, X } from 'lucide-react';
import { LatexInlineText } from './LatexDocument';
import { useLanguage } from '../utils/language';

interface ReadingProgressBarProps {
  accent?: 'emerald' | 'blue';
  embedded?: boolean;
}

export function ReadingProgressBar({
  accent = 'emerald',
  embedded = false,
}: ReadingProgressBarProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={
        embedded
          ? 'pointer-events-none absolute bottom-0 left-0 right-0 h-[2.5px] bg-slate-200/70 dark:bg-slate-800/80 print:hidden'
          : 'pointer-events-none fixed left-0 right-0 top-[var(--navbar-height,4rem)] z-30 h-[2.5px] bg-slate-200/70 dark:bg-slate-800/80 print:hidden'
      }
    >
      <div
        className={`h-full origin-left transition-transform duration-75 ${
          accent === 'emerald'
            ? 'bg-emerald-600 dark:bg-emerald-400'
            : 'bg-blue-600 dark:bg-blue-400'
        }`}
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  );
}

export interface OutlineItem {
  id: string;
  label: string;
  useLatex?: boolean;
}

interface LectureOutlineRailProps {
  items: OutlineItem[];
  accent?: 'emerald' | 'blue';
  readingMinutes?: number;
  onJump: (id: string) => void;
}

function useActiveOutlineId(items: OutlineItem[]) {
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;
    setActiveId(items[0].id);

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const visibleMap = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleMap.set(entry.target.id, entry.boundingClientRect.top);
          } else {
            visibleMap.delete(entry.target.id);
          }
        }
        if (visibleMap.size > 0) {
          const sorted = [...visibleMap.entries()].sort((a, b) => Math.abs(a[1]) - Math.abs(b[1]));
          setActiveId(sorted[0][0]);
        }
      },
      {
        rootMargin: '-140px 0px -60% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [items]);

  return [activeId, setActiveId] as const;
}

export function LectureOutlineRail({
  items,
  accent = 'emerald',
  readingMinutes,
  onJump,
}: LectureOutlineRailProps) {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useActiveOutlineId(items);

  if (items.length < 2) return null;

  const activeColor =
    accent === 'emerald'
      ? 'text-emerald-700 font-semibold dark:text-emerald-400'
      : 'text-blue-700 font-semibold dark:text-blue-400';

  const activeBar =
    accent === 'emerald'
      ? 'bg-emerald-600 dark:bg-emerald-400'
      : 'bg-blue-600 dark:bg-blue-400';

  return (
    <aside
      aria-label={t('On this page', 'Pada halaman ini')}
      className="hidden xl:block xl:sticky xl:top-[calc(var(--navbar-height,4rem)+4.5rem)] xl:self-start print:hidden"
    >
      <div className="rounded-xl border border-slate-200/90 bg-paper p-4 shadow-[0_1px_3px_rgba(30,27,24,0.04)] dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2.5 dark:border-slate-800">
          <p className="font-sans text-xs font-semibold text-slate-900 dark:text-slate-100">
            {t('On This Page', 'Pada Halaman Ini')}
          </p>
          {typeof readingMinutes === 'number' && readingMinutes > 0 && (
            <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
              <Clock className="h-3 w-3" aria-hidden="true" />
              {readingMinutes}m
            </span>
          )}
        </div>

        <nav className="mt-3 max-h-[calc(100vh-17rem)] space-y-1 overflow-y-auto pr-1">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveId(item.id);
                  onJump(item.id);
                }}
                className={`relative flex items-start gap-2 rounded-md py-1.5 pl-3 pr-2 font-sans text-xs leading-snug transition-colors ${
                  isActive
                    ? `${activeColor} bg-slate-50 dark:bg-slate-800/70`
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-0.5 top-1.5 w-[2px] rounded-full transition-opacity ${activeBar} ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <span className="min-w-0">
                  {item.useLatex ? <LatexInlineText text={item.label} /> : item.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="mt-3 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            {t('Back to top', 'Kembali ke atas')}
          </button>
        </div>
      </div>
    </aside>
  );
}

export function StickyOutlineDropdown({
  items,
  accent = 'emerald',
  readingMinutes,
  onJump,
}: LectureOutlineRailProps) {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useActiveOutlineId(items);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setOpen(false);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (items.length < 2) return null;

  const activeColor =
    accent === 'emerald'
      ? 'text-emerald-700 font-semibold dark:text-emerald-400'
      : 'text-blue-700 font-semibold dark:text-blue-400';

  const activeBar =
    accent === 'emerald'
      ? 'bg-emerald-600 dark:bg-emerald-400'
      : 'bg-blue-600 dark:bg-blue-400';

  const activeBtn =
    accent === 'emerald'
      ? 'border-emerald-300 bg-emerald-50/80 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
      : 'border-blue-300 bg-blue-50/80 text-blue-800 dark:border-blue-800 dark:bg-blue-950/60 dark:text-blue-300';

  return (
    <div ref={containerRef} className="relative xl:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={t('On this page', 'Pada halaman ini')}
        className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 font-sans text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          open
            ? activeBtn
            : 'border-slate-200 bg-paper text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800'
        }`}
      >
        <List className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">{t('On This Page', 'Pada Halaman Ini')}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-40 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-xl border border-slate-200 bg-paper p-3.5 shadow-lg dark:border-slate-700 dark:bg-slate-900"
        >
          <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-2 dark:border-slate-800">
            <p className="font-sans text-xs font-semibold text-slate-900 dark:text-slate-100">
              {t('On This Page', 'Pada Halaman Ini')}
            </p>
            {typeof readingMinutes === 'number' && readingMinutes > 0 && (
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-500 tabular-nums dark:text-slate-400">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {readingMinutes}m
              </span>
            )}
          </div>

          <nav className="mt-2.5 max-h-[60vh] space-y-1 overflow-y-auto pr-1">
            {items.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  role="menuitem"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveId(item.id);
                    setOpen(false);
                    onJump(item.id);
                  }}
                  className={`relative flex items-start gap-2 rounded-md py-1.5 pl-3 pr-2 font-sans text-xs leading-snug whitespace-normal transition-colors ${
                    isActive
                      ? `${activeColor} bg-slate-50 dark:bg-slate-800/70`
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/50 dark:hover:text-slate-100'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1.5 left-0.5 top-1.5 w-[2px] rounded-full transition-opacity ${activeBar} ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                  <span className="min-w-0">
                    {item.useLatex ? <LatexInlineText text={item.label} /> : item.label}
                  </span>
                </a>
              );
            })}
          </nav>

          <div className="mt-2.5 border-t border-slate-100 pt-2 dark:border-slate-800">
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 font-sans text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:text-slate-100"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              {t('Back to top', 'Kembali ke atas')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

interface ExpandableVisualFrameProps {
  figureLabel: string;
  titleNode: ReactNode;
  subtitleNode?: ReactNode;
  accent?: 'emerald' | 'blue';
  children: ReactNode;
}

export function ExpandableVisualFrame({
  figureLabel,
  titleNode,
  subtitleNode,
  accent = 'emerald',
  children,
}: ExpandableVisualFrameProps) {
  const { t } = useLanguage();
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    if (!expanded) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setExpanded(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [expanded]);

  const accentText =
    accent === 'emerald'
      ? 'text-emerald-700 dark:text-emerald-400'
      : 'text-blue-700 dark:text-blue-400';

  if (expanded) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t(`${figureLabel} expanded view`, `Tampilan penuh ${figureLabel}`)}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-3 backdrop-blur-xs sm:p-6 print:hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) setExpanded(false);
        }}
      >
        <div className="flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-paper shadow-2xl dark:border-slate-700 dark:bg-slate-900">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b border-slate-200 px-5 py-3.5 dark:border-slate-800">
            <div className="min-w-0">
              <p className={`font-mono text-[11px] font-semibold ${accentText}`}>
                {figureLabel} · {t('Interactive Visualization', 'Visualisasi Interaktif')}
              </p>
              <div className="mt-0.5 truncate font-latex text-base font-bold text-slate-900 sm:text-lg dark:text-slate-100">
                {titleNode}
              </div>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setExpanded(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 font-sans text-xs font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950 transition-colors cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                {t('Exit Fullscreen', 'Keluar Layar Penuh')}
              </button>
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label={t('Close expanded visualization', 'Tutup visualisasi penuh')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-5 sm:p-7">
            {subtitleNode && (
              <div className="mb-4 font-latex text-[15px] leading-relaxed text-slate-600 dark:text-slate-300">
                {subtitleNode}
              </div>
            )}
            {children}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className={`font-mono text-[11px] font-semibold ${accentText}`}>
            {figureLabel} · {t('Interactive Visualization', 'Visualisasi Interaktif')}
          </p>
          <h3 className="mt-1 font-latex text-[17px] font-bold text-slate-900 sm:text-[18.5px] dark:text-slate-100">
            {titleNode}
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-paper px-2.5 font-sans text-xs font-medium text-slate-700 hover:border-slate-300 hover:bg-slate-50 hover:text-slate-950 transition-colors cursor-pointer whitespace-nowrap dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700 print:hidden"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          {t('Expand View', 'Perluas Tampilan')}
        </button>
      </div>
      {subtitleNode && (
        <div className="mt-1.5 font-latex text-base leading-[1.75] text-slate-600 sm:text-[16.5px] dark:text-slate-300">
          {subtitleNode}
        </div>
      )}
      {children}
    </div>
  );
}

export function estimateReadingMinutes(texts: Array<string | undefined>): number {
  const combined = texts.filter(Boolean).join(' ');
  const cleaned = combined
    .replace(/\\(?:begin|end)\{[^}]+\}/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}$^_\\|]/g, ' ');
  const words = cleaned.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 185));
}
