import type { PageId } from '../App';
import { KatexInline } from './KatexInline';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-lg font-semibold text-slate-900">Imanuel Rava</p>
            <p className="mt-1 text-sm text-slate-600">
              North Jakarta, Indonesia ·{' '}
              <a
                href="mailto:imanuelrava790@gmail.com"
                className="text-blue-700 hover:underline underline-offset-4"
              >
                imanuelrava790@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-700 tabular-nums">
            <span>
              <KatexInline tex="N_A = 6.022 \times 10^{23}\;\mathrm{mol^{-1}}" />
            </span>
            <span>
              <KatexInline tex="R = 8.314\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}" />
            </span>
            <span>
              <KatexInline tex="h = 6.626 \times 10^{-34}\;\mathrm{J\cdot s}" />
            </span>
          </div>
        </div>

        <div className="mt-6 flex flex-col justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>
            © <span className="font-latex">2026</span> Imanuel Rava. All rights reserved. Atomic
            weights per IUPAC standard intervals.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#problem-sets"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('problem-sets');
              }}
              className="hover:text-slate-900 hover:underline underline-offset-4"
            >
              Problem Sets
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
