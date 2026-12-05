import { useState } from 'react';
import { ArrowRight, FlaskConical } from 'lucide-react';
import type { PageId } from '../App';

interface HeroSectionProps {
  onNavigate: (page: PageId) => void;
}

export function HeroSection({ onNavigate }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section id="overview" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <h1 className="font-serif text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
              Structure, Bonding, and Mechanism.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px]">
              Investigating molecular architecture, electronic structure and chemical bonding through
              conceptual DFT, and elementary pathways in organometallic catalysis.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#chemistry-tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('chemistry-tools');
                }}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Chemistry Tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#periodic-table"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('periodic-table');
                }}
                className="inline-flex min-h-11 items-center px-2 py-2 text-sm font-semibold text-slate-700 hover:text-blue-700 hover:underline hover:underline-offset-4 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Periodic Table
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-72 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full lg:min-h-[380px]">
              {!imgFailed ? (
                <img
                  src="/assets/aistudio/image_e2cb99fa.png"
                  alt="View of Clear Water Bay and campus buildings at the Hong Kong University of Science and Technology under a clear blue sky"
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 to-slate-200 p-6 text-center">
                  <FlaskConical className="h-10 w-10 text-slate-500" aria-hidden="true" />
                  <p className="text-sm font-medium text-slate-700">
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
