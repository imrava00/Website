import { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Eye, EyeOff, Printer, Search } from 'lucide-react';
import type { PageId } from '../App';
import {
  BOAS_CHAPTERS,
  BOAS_PARTS,
  type BoasPartId,
} from '../data/boasCurriculum';
import { KatexInline, KatexProse } from './KatexInline';
import { LatexDocument } from './LatexDocument';
import { MathFoundationVisuals } from './MathFoundationVisuals';

interface MathFoundationSectionProps {
  onNavigate: (page: PageId) => void;
}

export function MathFoundationSection({ onNavigate }: MathFoundationSectionProps) {
  const [partFilter, setPartFilter] = useState<BoasPartId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeId, setActiveId] = useState<string>(BOAS_CHAPTERS[0].id);
  const [expandAllSolutions, setExpandAllSolutions] = useState(false);

  const filteredChapters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOAS_CHAPTERS.filter((ch) => {
      if (partFilter !== 'all' && ch.partId !== partFilter) return false;
      if (!q) return true;
      const haystack = [
        `ch ${ch.chapterNumber}`,
        `chapter ${ch.chapterNumber}`,
        ch.title,
        ch.partLabel,
        ch.physicalContext,
        ch.summary,
        ...ch.chemistryLinks.map((l) => l.label),
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [partFilter, searchQuery]);

  const activeChapter = useMemo(() => {
    if (filteredChapters.length === 0) return null;
    return filteredChapters.find((ch) => ch.id === activeId) ?? filteredChapters[0];
  }, [filteredChapters, activeId]);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      {/* Page Header */}
      <section className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950 print:hidden">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-[13px] font-semibold text-blue-700 dark:text-blue-400">
              Mary L. Boas · Mathematical Methods in the Physical Sciences (3rd ed.)
            </p>
            <h1 className="mt-1.5 font-latex text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-4xl">
              Mathematical Foundation
            </h1>
            <p className="mt-3 text-[15px] leading-[1.65] text-slate-600 dark:text-slate-400 sm:text-[17px]">
              Core mathematical methods across all fifteen chapters of Boas—paired with interactive
              explorers, worked physical-science examples, and links to chemistry simulations.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 print:py-2">
        {/* Filter & Search Toolbar */}
        <div className="flex flex-col gap-2.5 border-b border-slate-200 pb-5 dark:border-slate-800 md:flex-row md:items-center print:hidden">
          <select
            id="boas-part-filter"
            aria-label="Filter by book part"
            value={partFilter}
            onChange={(e) => setPartFilter(e.target.value as BoasPartId)}
            className="h-9 w-full shrink-0 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-xs font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 md:w-72"
          >
            {BOAS_PARTS.map((part) => (
              <option key={part.id} value={part.id}>
                {part.label}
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
              placeholder="Search Boas chapters, theorems, or chemistry topics..."
              aria-label="Search Mathematical Foundation chapters"
              className="h-9 w-full rounded-lg border border-slate-300 bg-white pl-8 pr-3 text-xs text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>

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
        </div>

        {filteredChapters.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
            <BookOpen className="mx-auto h-7 w-7 text-slate-400 dark:text-slate-500" aria-hidden="true" />
            <h2 className="mt-3 font-latex text-xl font-semibold text-slate-900 dark:text-slate-100">
              No matching chapters
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Adjust the part filter or search query to browse all 15 chapters of Boas.
            </p>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Sticky Chapter Index */}
            <aside className="space-y-2.5 lg:sticky lg:top-20 lg:col-span-4 print:hidden">
              <div className="flex items-center justify-between px-1 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                <span>Chapter Index</span>
                <span>
                  {filteredChapters.length} {filteredChapters.length === 1 ? 'chapter' : 'chapters'}
                </span>
              </div>

              <div className="max-h-[560px] divide-y divide-slate-200 overflow-y-auto rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
                {filteredChapters.map((ch) => {
                  const isSelected = activeChapter?.id === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setActiveId(ch.id)}
                      className={`block w-full px-3.5 py-2.5 text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/75 dark:bg-blue-950/50'
                          : 'bg-white hover:bg-slate-50 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                        <span className={isSelected ? 'font-semibold text-blue-700 dark:text-blue-400' : 'font-medium'}>
                          Chapter {String(ch.chapterNumber).padStart(2, '0')}
                        </span>
                        <span className="truncate">{ch.partLabel}</span>
                      </div>
                      <h2 className="mt-1 line-clamp-2 font-latex text-[14.5px] font-semibold leading-snug text-slate-900 dark:text-slate-100">
                        {ch.title}
                      </h2>
                      <p className="mt-0.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {ch.physicalContext}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Chapter Reference & Interactive Workbench */}
            {activeChapter && (
              <article className="space-y-6 rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900 print:border-slate-200 print:bg-white print:text-slate-900">
                <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800 sm:flex-row sm:items-start">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
                      <span className="font-semibold text-blue-700 dark:text-blue-400">
                        {activeChapter.boasSections}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{activeChapter.partLabel}</span>
                    </div>
                    <h2 className="mt-1.5 font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-[1.75rem]">
                      Chapter {activeChapter.chapterNumber}. {activeChapter.title}
                    </h2>
                    <p className="mt-2 text-[15px] leading-[1.65] text-slate-600 dark:text-slate-300">
                      <KatexProse text={activeChapter.summary} />
                    </p>

                    {activeChapter.chemistryLinks.length > 0 && (
                      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 dark:text-slate-400 print:hidden">
                        <span className="font-medium text-slate-600 dark:text-slate-300">
                          Applied in site tools:
                        </span>
                        {activeChapter.chemistryLinks.map((link) => (
                          <a
                            key={link.pageId}
                            href={`#${link.pageId}`}
                            onClick={(e) => {
                              e.preventDefault();
                              onNavigate(link.pageId);
                            }}
                            className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap"
                          >
                            {link.label}
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 transition-colors cursor-pointer whitespace-nowrap shrink-0 print:hidden"
                  >
                    <Printer className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                    Print
                  </button>
                </div>

                {/* Interactive Mathematical Sandbox */}
                <div className="print:hidden">
                  <h3 className="mb-2.5 font-latex text-lg font-bold text-slate-900 dark:text-slate-100">
                    Interactive Explorer
                  </h3>
                  <MathFoundationVisuals kind={activeChapter.visualKind} />
                </div>

                {/* Key Equations Summary Grid */}
                <div>
                  <h3 className="mb-3 font-latex text-lg font-bold text-slate-900 dark:text-slate-100">
                    Core Equations &amp; Identities
                  </h3>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeChapter.keyFormulas.map((formula) => (
                      <div
                        key={formula.label}
                        className="rounded-lg border border-slate-200 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40"
                      >
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                          <KatexProse text={formula.label} />
                        </p>
                        <div className="mt-2 overflow-x-auto text-sm text-slate-900 dark:text-slate-100">
                          <KatexInline tex={formula.tex} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Theorems & Worked Physical-Science Examples */}
                <div className="border-t border-slate-200 pt-5 dark:border-slate-800">
                  <LatexDocument
                    source={activeChapter.bodyTex}
                    defaultRevealSolutions={expandAllSolutions}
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
