import type { PageId } from '../App';

interface NavbarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const NAV_ITEMS: Array<{ id: PageId; label: string }> = [
  { id: 'about', label: 'About' },
  { id: 'competitions', label: 'Mentorship' },
  { id: 'problem-sets', label: 'Problem Sets' },
  { id: 'chemistry-tools', label: 'Chemistry Tools' },
];

export function Navbar({ activePage, onNavigate }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <a
          href="#about"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('about');
          }}
          className="font-serif text-lg font-semibold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          Imanuel Rava
        </a>

        <nav
          aria-label="Primary pages"
          className="order-3 flex w-full flex-wrap items-center gap-1.5 border-t border-slate-100 pt-2 sm:order-2 sm:w-auto sm:border-t-0 sm:pt-0"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.id === 'about'
                ? activePage === 'about'
                : item.id === 'competitions'
                ? activePage === 'competitions'
                : item.id === 'problem-sets'
                ? activePage === 'problem-sets'
                : activePage !== 'about' &&
                  activePage !== 'competitions' &&
                  activePage !== 'problem-sets' &&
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
                className={`rounded-md px-3 py-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="order-2 flex items-center shrink-0 lg:order-3">
          <a
            href="mailto:imanuelrava790@gmail.com"
            className="inline-flex min-h-9 items-center justify-center rounded-lg bg-blue-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
}
