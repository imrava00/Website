import { useLayoutEffect, useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { PageId } from '../App';
import { useLanguage } from '../utils/language';
import type { ThemeMode } from '../utils/theme';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
}

const NAV_ITEMS: Array<{ id: PageId; en: string; idLabel: string }> = [
  { id: 'about', en: 'About', idLabel: 'Tentang' },
  { id: 'mentorship', en: 'Mentorship', idLabel: 'Bimbingan' },
  { id: 'problem-sets', en: 'Problem Sets', idLabel: 'Kumpulan Soal' },
  { id: 'lectures', en: 'Learning Materials', idLabel: 'Materi Belajar' },
  { id: 'simulation', en: 'Simulation', idLabel: 'Simulasi' },
];

export function Navbar({ activePage, onNavigate, theme, onToggleTheme }: NavbarProps) {
  const isDark = theme === 'dark';
  const { lang, setLang, t } = useLanguage();
  const headerRef = useRef<HTMLElement | null>(null);

  useLayoutEffect(() => {
    const syncHeight = () => {
      const el = headerRef.current;
      if (!el) return;
      const height = Math.round(el.getBoundingClientRect().height);
      if (height > 0) {
        document.documentElement.style.setProperty('--navbar-height', `${height}px`);
      }
    };
    syncHeight();
    window.addEventListener('resize', syncHeight, { passive: true });
    return () => {
      window.removeEventListener('resize', syncHeight);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      translate="no"
      className="notranslate sticky top-0 z-40 border-b border-slate-200/90 bg-paper/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-950/95 print:hidden"
    >
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:flex-nowrap lg:px-8">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('about');
          }}
          className="inline-flex items-center gap-2 font-latex text-[21px] font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          <img
            src="/assets/aistudio/image_cf234f6f.png"
            alt=""
            aria-hidden="true"
            className="h-7 w-7 shrink-0 object-contain"
          />
          <span>Imanuel Rava</span>
        </a>

        <nav
          aria-label={t('Primary pages', 'Navigasi utama')}
          className="order-3 flex w-full flex-wrap items-center gap-1 border-t border-slate-200/70 pt-2 dark:border-slate-800 sm:order-2 sm:w-auto sm:gap-2 sm:border-t-0 sm:pt-0 lg:flex-nowrap"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'about'
                ? activePage === 'about'
                : item.id === 'mentorship'
                ? activePage === 'mentorship'
                : item.id === 'problem-sets'
                ? activePage === 'problem-sets'
                : item.id === 'lectures'
                ? activePage === 'lectures' ||
                  activePage === 'math-lectures' ||
                  activePage === 'chemistry-lectures'
                : activePage !== 'about' &&
                  activePage !== 'mentorship' &&
                  activePage !== 'problem-sets' &&
                  activePage !== 'lectures' &&
                  activePage !== 'math-lectures' &&
                  activePage !== 'chemistry-lectures' &&
                  activePage !== 'admin';
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.id);
                }}
                className={`relative rounded-md px-2.5 py-1.5 font-sans text-[13.5px] xl:px-3 xl:text-[14px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'font-semibold text-slate-900 after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-[2px] after:rounded-full after:bg-blue-700 dark:text-slate-100 dark:after:bg-blue-400'
                    : 'font-medium text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                }`}
              >
                {t(item.en, item.idLabel)}
              </a>
            );
          })}
        </nav>

        <div className="order-2 flex items-center gap-2 shrink-0 sm:order-3">
          <div
            role="group"
            aria-label={t('Language selection', 'Pilihan bahasa')}
            className="inline-flex h-9 items-center rounded-lg border border-slate-200 bg-paper p-0.5 font-sans text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              title="English"
              className={`h-full rounded-md px-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                lang === 'en'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang('id')}
              aria-pressed={lang === 'id'}
              title="Bahasa Indonesia"
              className={`h-full rounded-md px-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-blue-600 ${
                lang === 'id'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              isDark
                ? t('Switch to light theme', 'Beralih ke tema terang')
                : t('Switch to dark theme', 'Beralih ke tema gelap')
            }
            title={
              isDark
                ? t('Switch to light theme', 'Beralih ke tema terang')
                : t('Switch to dark theme', 'Beralih ke tema gelap')
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-paper text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4 text-amber-400" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" aria-hidden="true" />
            )}
          </button>

          <a
            href="mailto:imanuelrava790@gmail.com"
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            {t('Contact', 'Kontak')}
          </a>
        </div>
      </div>
    </header>
  );
}
