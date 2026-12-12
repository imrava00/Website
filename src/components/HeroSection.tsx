import { useState } from 'react';
import { FlaskConical } from 'lucide-react';
import type { PageId } from '../App';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="overview" className="border-b border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-latex text-4xl font-bold tracking-[-0.015em] text-slate-900 dark:text-slate-100 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
              Structure, Bonding, and Mechanism.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-[1.65] text-slate-700 dark:text-slate-300 sm:text-[18px]">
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
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-slate-800 dark:bg-slate-900 sm:h-96 lg:h-full lg:min-h-[380px]">
              {!imgFailed ? (
                <img
                  src="/assets/aistudio/image_e2cb99fa.png"
                  alt="View of Clear Water Bay and campus buildings at the Hong Kong University of Science and Technology under a clear blue sky"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center dark:from-slate-900 dark:to-slate-800">
                  <FlaskConical className="h-10 w-10 text-slate-500 dark:text-slate-400" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                    Chemistry Research &amp; Reference
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
