import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BookOpen, FlaskConical } from 'lucide-react';
import { getLectureSubjectFromHash, type LectureSubject, type PageId } from '../App';
import { PageHeader } from './PageHeader';

const ChemistryLecturesSection = lazy(() =>
  import('./ChemistryLecturesSection').then((m) => ({
    default: m.ChemistryLecturesSection,
  }))
);

const MathFoundationSection = lazy(() =>
  import('./MathFoundationSection').then((m) => ({
    default: m.MathFoundationSection,
  }))
);

const STORAGE_KEY_SUBJECT = 'lectures_active_subject_v1';

interface LecturesSectionProps {
  onNavigate: (page: PageId) => void;
}

function LecturePaneFallback() {
  return (
    <div className="w-full px-4 py-6 sm:px-6 lg:px-8 xl:px-10">
      <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white/70 dark:border-slate-800 dark:bg-slate-900/70" />
    </div>
  );
}

export function LecturesSection({ onNavigate }: LecturesSectionProps) {
  const [subject, setSubject] = useState<LectureSubject>(() => {
    const fromHash = getLectureSubjectFromHash();
    if (fromHash) return fromHash;
    if (typeof window !== 'undefined') {
      try {
        const saved = window.localStorage.getItem(STORAGE_KEY_SUBJECT);
        if (saved === 'chemistry' || saved === 'math') return saved;
      } catch {
      }
    }
    return 'chemistry';
  });

  useEffect(() => {
    const syncSubjectFromHash = () => {
      const fromHash = getLectureSubjectFromHash();
      if (fromHash) {
        setSubject(fromHash);
      }
    };
    window.addEventListener('hashchange', syncSubjectFromHash);
    window.addEventListener('popstate', syncSubjectFromHash);
    return () => {
      window.removeEventListener('hashchange', syncSubjectFromHash);
      window.removeEventListener('popstate', syncSubjectFromHash);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY_SUBJECT, subject);
    } catch {
    }
  }, [subject]);

  const handleSelectSubject = useCallback((nextSubject: LectureSubject) => {
    setSubject(nextSubject);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#lectures?subject=${nextSubject}`);
    }
  }, []);

  return (
    <div className="bg-slate-50 dark:bg-slate-950 print:bg-white">
      <PageHeader
        kicker="Undergraduate & Olympiad Curriculum · Self-Study & Reference"
        title="Learning Materials"
        description={
          <>
            These learning materials are intended for{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              undergraduate students and students preparing for Olympiads
            </strong>
            , pairing textbook-grade derivations and interactive visuals with worked examples and
            practice sets across Chemistry and Mathematics.
          </>
        }
        aside={
          <>
            <span className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
              Select Subject
            </span>
            <div
              role="tablist"
              aria-label="Learning material subject"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-950/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={subject === 'chemistry'}
                onClick={() => handleSelectSubject('chemistry')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  subject === 'chemistry'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <FlaskConical
                  className={`h-4 w-4 shrink-0 ${
                    subject === 'chemistry'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Chemistry</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={subject === 'math'}
                onClick={() => handleSelectSubject('math')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  subject === 'math'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <BookOpen
                  className={`h-4 w-4 shrink-0 ${
                    subject === 'math'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Mathematics</span>
              </button>
            </div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
              {subject === 'chemistry'
                ? 'General & Olympiad Chemistry · Stoichiometry to Organic Mechanisms'
                : 'Undergraduate & Olympiad Mathematics · Foundations to Differential Equations'}
            </p>
          </>
        }
        printHidden
      />

      <Suspense fallback={<LecturePaneFallback />}>
        {subject === 'chemistry' ? (
          <ChemistryLecturesSection onNavigate={onNavigate} embedded />
        ) : (
          <MathFoundationSection onNavigate={onNavigate} embedded />
        )}
      </Suspense>
    </div>
  );
}
