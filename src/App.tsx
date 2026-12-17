/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { AboutCvSection } from './components/AboutCvSection';
import { Navbar } from './components/Navbar';
import { useTheme } from './utils/theme';

const CompetitionsSection = lazy(() =>
  import('./components/CompetitionsSection').then((m) => ({
    default: m.CompetitionsSection,
  }))
);

const ChemistryToolsSection = lazy(() =>
  import('./components/ChemistryToolsSection').then((m) => ({
    default: m.ChemistryToolsSection,
  }))
);

const ProblemSetsSection = lazy(() =>
  import('./components/ProblemSetsSection').then((m) => ({
    default: m.ProblemSetsSection,
  }))
);

const MathFoundationSection = lazy(() =>
  import('./components/MathFoundationSection').then((m) => ({
    default: m.MathFoundationSection,
  }))
);

const ChemistryLecturesSection = lazy(() =>
  import('./components/ChemistryLecturesSection').then((m) => ({
    default: m.ChemistryLecturesSection,
  }))
);

const AdminSection = lazy(() =>
  import('./components/AdminSection').then((m) => ({
    default: m.AdminSection,
  }))
);

export type PageId =
  | 'about'
  | 'mentorship'
  | 'problem-sets'
  | 'math-lectures'
  | 'chemistry-lectures'
  | 'admin'
  | 'chemistry-tools'
  | 'periodic-table'
  | 'atomic-orbitals'
  | 'molecular-orbitals'
  | 'molecular-geometry'
  | 'hsab'
  | 'crystal-field'
  | 'cathode-ray'
  | 'gold-foil'
  | 'oil-drop'
  | 'titration'
  | 'spectrophotometry'
  | 'calorimetry'
  | 'galvanic-cell'
  | 'flame-test'
  | 'gas-laws'
  | 'kinetics-lab'
  | 'electrolysis-lab'
  | 'distillation-lab'
  | 'chromatography-lab'
  | 'equation-balancer'
  | 'morse-oscillator'
  | 'thermodynamics-phase'
  | 'speciation-equilibria'
  | 'pourbaix-diagram'
  | 'dewar-chatt-duncanson'
  | 'particle-box'
  | 'huckel-mo'
  | 'rydberg-spectroscopy'
  | 'cyclic-voltammetry'
  | 'slater-shielding';

const VALID_PAGES = new Set<PageId>([
  'about',
  'mentorship',
  'problem-sets',
  'math-lectures',
  'chemistry-lectures',
  'admin',
  'chemistry-tools',
  'periodic-table',
  'atomic-orbitals',
  'molecular-orbitals',
  'molecular-geometry',
  'hsab',
  'crystal-field',
  'cathode-ray',
  'gold-foil',
  'oil-drop',
  'titration',
  'spectrophotometry',
  'calorimetry',
  'galvanic-cell',
  'flame-test',
  'gas-laws',
  'kinetics-lab',
  'electrolysis-lab',
  'distillation-lab',
  'chromatography-lab',
  'equation-balancer',
  'morse-oscillator',
  'thermodynamics-phase',
  'speciation-equilibria',
  'pourbaix-diagram',
  'dewar-chatt-duncanson',
  'particle-box',
  'huckel-mo',
  'rydberg-spectroscopy',
  'cyclic-voltammetry',
  'slater-shielding',
]);

export function getMathSectionFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart, query = ''] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  if ((normalized !== 'math-lectures' && normalized !== 'math-foundation') || !query) {
    return null;
  }
  const section = new URLSearchParams(query).get('section');
  return section ? section.trim() : null;
}

export function getChemistrySectionFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart, query = ''] = raw.split('?');
  if (pagePart.toLowerCase() !== 'chemistry-lectures' || !query) {
    return null;
  }
  const section = new URLSearchParams(query).get('section');
  return section ? section.trim() : null;
}

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'about';
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  const hash = (
    normalized === 'competitions'
      ? 'mentorship'
      : normalized === 'math-foundation'
      ? 'math-lectures'
      : normalized
  ) as PageId;
  return VALID_PAGES.has(hash) ? hash : 'about';
}

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="h-64 animate-pulse rounded-xl border border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/70" />
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() => getPageFromHash());
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const canonicalizeHash = () => {
      const raw = window.location.hash.replace(/^#\/?/, '');
      const [pagePart, query] = raw.split('?');
      const normalized = pagePart.toLowerCase();
      if (normalized === 'competitions') {
        window.history.replaceState(null, '', '#mentorship');
      } else if (normalized === 'math-foundation') {
        window.history.replaceState(null, '', query ? `#math-lectures?${query}` : '#math-lectures');
      }
    };
    canonicalizeHash();
    const syncFromLocation = () => {
      canonicalizeHash();
      setActivePage(getPageFromHash());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);
    return () => {
      window.removeEventListener('hashchange', syncFromLocation);
      window.removeEventListener('popstate', syncFromLocation);
    };
  }, []);

  const handleNavigate = useCallback((page: PageId) => {
    setActivePage(page);
    const targetHash = `#${page}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0 });
  }, []);

  return (
    <ErrorBoundary>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="flex-1">
          {activePage === 'about' ? (
            <>
              <HeroSection onNavigate={handleNavigate} />
              <AboutCvSection onNavigate={handleNavigate} />
            </>
          ) : (
            <Suspense fallback={<SectionFallback />}>
              {activePage === 'mentorship' ? (
                <CompetitionsSection />
              ) : activePage === 'problem-sets' ? (
                <ProblemSetsSection />
              ) : activePage === 'math-lectures' ? (
                <MathFoundationSection onNavigate={handleNavigate} />
              ) : activePage === 'chemistry-lectures' ? (
                <ChemistryLecturesSection onNavigate={handleNavigate} />
              ) : activePage === 'admin' ? (
                <AdminSection
                  adminToken={adminToken}
                  onAdminTokenChange={setAdminToken}
                  onNavigate={handleNavigate}
                />
              ) : (
                <ChemistryToolsSection
                  activePage={activePage}
                  onNavigate={handleNavigate}
                />
              )}
            </Suspense>
          )}
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
