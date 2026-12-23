/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, useCallback, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { AboutCvSection } from './components/AboutCvSection';
import { Navbar } from './components/Navbar';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { useTheme } from './utils/theme';

const CompetitionsSection = lazyWithRetry(
  () =>
    import('./components/CompetitionsSection').then((m) => ({
      default: m.CompetitionsSection,
    })),
  'competitions-section'
);

const ChemistryToolsSection = lazyWithRetry(
  () =>
    import('./components/ChemistryToolsSection').then((m) => ({
      default: m.ChemistryToolsSection,
    })),
  'chemistry-tools-section'
);

const ProblemSetsSection = lazyWithRetry(
  () =>
    import('./components/ProblemSetsSection').then((m) => ({
      default: m.ProblemSetsSection,
    })),
  'problem-sets-section'
);

const LecturesSection = lazyWithRetry(
  () =>
    import('./components/LecturesSection').then((m) => ({
      default: m.LecturesSection,
    })),
  'lectures-section'
);

const AdminSection = lazyWithRetry(
  () =>
    import('./components/AdminSection').then((m) => ({
      default: m.AdminSection,
    })),
  'admin-section'
);

export type LectureSubject = 'chemistry' | 'math';

export type PageId =
  | 'about'
  | 'mentorship'
  | 'problem-sets'
  | 'lectures'
  | 'math-lectures'
  | 'chemistry-lectures'
  | 'admin'
  | 'simulation'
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
  'lectures',
  'math-lectures',
  'chemistry-lectures',
  'admin',
  'simulation',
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

export function getLectureSubjectFromHash(): LectureSubject | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart, query = ''] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  if (normalized === 'math-lectures' || normalized === 'math-foundation') {
    return 'math';
  }
  if (normalized === 'chemistry-lectures') {
    return 'chemistry';
  }
  if (normalized === 'lectures' && query) {
    const subj = new URLSearchParams(query).get('subject')?.toLowerCase();
    if (subj === 'math' || subj === 'mathematics') return 'math';
    if (subj === 'chemistry' || subj === 'chem') return 'chemistry';
  }
  return null;
}

export function getMathSectionFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart, query = ''] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  if (!query) return null;
  const params = new URLSearchParams(query);
  if (normalized === 'math-lectures' || normalized === 'math-foundation') {
    const section = params.get('section');
    return section ? section.trim() : null;
  }
  if (normalized === 'lectures') {
    const subj = params.get('subject')?.toLowerCase();
    if (subj === 'math' || subj === 'mathematics') {
      const section = params.get('section');
      return section ? section.trim() : null;
    }
  }
  return null;
}

export function getChemistrySectionFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart, query = ''] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  if (!query) return null;
  const params = new URLSearchParams(query);
  if (normalized === 'chemistry-lectures') {
    const section = params.get('section');
    return section ? section.trim() : null;
  }
  if (normalized === 'lectures') {
    const subj = params.get('subject')?.toLowerCase();
    if (!subj || subj === 'chemistry' || subj === 'chem') {
      const section = params.get('section');
      return section ? section.trim() : null;
    }
  }
  return null;
}

function getPageFromHash(): PageId {
  if (typeof window === 'undefined') return 'about';
  const raw = window.location.hash.replace(/^#\/?/, '');
  const [pagePart] = raw.split('?');
  const normalized = pagePart.toLowerCase();
  const hash = (
    normalized === 'competitions'
      ? 'mentorship'
      : normalized === 'chemistry-tools'
      ? 'simulation'
      : normalized === 'math-foundation' ||
        normalized === 'math-lectures' ||
        normalized === 'chemistry-lectures'
      ? 'lectures'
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
      } else if (normalized === 'chemistry-tools') {
        window.history.replaceState(null, '', '#simulation');
      } else if (normalized === 'math-foundation' || normalized === 'math-lectures') {
        const params = new URLSearchParams(query ?? '');
        params.set('subject', 'math');
        window.history.replaceState(null, '', `#lectures?${params.toString()}`);
      } else if (normalized === 'chemistry-lectures') {
        const params = new URLSearchParams(query ?? '');
        params.set('subject', 'chemistry');
        window.history.replaceState(null, '', `#lectures?${params.toString()}`);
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
              <HeroSection />
              <AboutCvSection onNavigate={handleNavigate} />
            </>
          ) : (
            <ErrorBoundary resetKey={activePage}>
              <Suspense fallback={<SectionFallback />}>
                {activePage === 'mentorship' ? (
                  <CompetitionsSection />
                ) : activePage === 'problem-sets' ? (
                  <ProblemSetsSection />
                ) : activePage === 'lectures' ||
                  activePage === 'math-lectures' ||
                  activePage === 'chemistry-lectures' ? (
                  <LecturesSection onNavigate={handleNavigate} />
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
            </ErrorBoundary>
          )}
        </main>
        <Footer />
      </div>
    </ErrorBoundary>
  );
}
