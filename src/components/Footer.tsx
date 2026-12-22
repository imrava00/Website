import { KatexInline } from './KatexInline';
import { VisitorWorldMap } from './VisitorWorldMap';
import { useLanguage } from '../utils/language';

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer
      translate="no"
      className="notranslate border-t border-slate-200 bg-slate-50 py-10 dark:border-slate-800 dark:bg-slate-950 print:hidden"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <VisitorWorldMap />

        <div className="mt-8 flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 dark:border-slate-800 md:flex-row md:items-center">
          <div>
            <p className="inline-flex items-center gap-2 font-latex text-xl font-bold text-slate-900 dark:text-slate-100">
              <img
                src="/assets/aistudio/image_cf234f6f.png"
                alt=""
                aria-hidden="true"
                className="h-6 w-6 shrink-0 object-contain"
              />
              <span>Imanuel Rava</span>
            </p>
            <p className="mt-1 text-[15px] text-slate-600 dark:text-slate-400">
              {t('North Jakarta, Indonesia', 'Jakarta Utara, Indonesia')} ·{' '}
              <a
                href="mailto:imanuelrava790@gmail.com"
                className="text-blue-700 hover:underline underline-offset-4 dark:text-blue-400"
              >
                imanuelrava790@gmail.com
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-slate-700 dark:text-slate-300 tabular-nums">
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

        <div className="mt-6 text-[13px] text-slate-500 dark:text-slate-400 tabular-nums">
          <p>© 2026 Imanuel Rava.</p>
        </div>
      </div>
    </footer>
  );
}
