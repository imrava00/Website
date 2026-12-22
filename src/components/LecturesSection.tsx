import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BookOpen, FlaskConical } from 'lucide-react';
import { getLectureSubjectFromHash, type LectureSubject, type PageId } from '../App';
import { useLanguage } from '../utils/language';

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
  const { isId, t } = useLanguage();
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
      <section
        translate="no"
        className="notranslate border-b border-slate-200/90 bg-paper dark:border-slate-800 dark:bg-slate-900 print:hidden"
      >
        <div className="mx-auto max-w-7xl px-4 py-9 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-sans text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                {t(
                  'Undergraduate & Olympiad Curriculum · Self-Study & Reference',
                  'Kurikulum Sarjana & Olimpiade · Belajar Mandiri & Referensi'
                )}
              </p>
              <h1 className="mt-1.5 font-latex text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-slate-100">
                {t('Learning Materials', 'Materi Belajar')}
              </h1>
              <p className="mt-3 font-latex text-[16px] leading-[1.72] text-slate-600 sm:text-[17.5px] dark:text-slate-300">
                {isId ? (
                  <>
                    Materi belajar ini ditujukan bagi{' '}
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      mahasiswa tingkat sarjana maupun siswa yang sedang mempersiapkan diri untuk Olimpiade
                    </strong>
                    , memadukan penurunan rumus setingkat buku teks dan visualisasi interaktif
                    dengan contoh soal serta paket latihan untuk Kimia dan Matematika.
                  </>
                ) : (
                  <>
                    These learning materials are intended for{' '}
                    <strong className="font-semibold text-slate-900 dark:text-slate-100">
                      undergraduate students and students preparing for Olympiads
                    </strong>
                    , pairing textbook-grade derivations and interactive visuals with worked examples
                    and practice sets across Chemistry and Mathematics.
                  </>
                )}
              </p>
              {isId && (
                <p className="mt-2 font-sans text-xs text-slate-500 dark:text-slate-400">
                  Isi materi belajar diterjemahkan melalui Google Translate dengan rumus matematika dan kimia tetap utuh.
                </p>
              )}
            </div>

            <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
              <span className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                {t('Select Subject', 'Pilih Bidang')}
              </span>
              <div
                role="tablist"
                aria-label={t('Learning material subject', 'Bidang materi belajar')}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-950/80"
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
                  <span>{t('Chemistry', 'Kimia')}</span>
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
                  <span>{t('Mathematics', 'Matematika')}</span>
                </button>
              </div>
              <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                {subject === 'chemistry'
                  ? t(
                      'General & Olympiad Chemistry · Stoichiometry to Organic Mechanisms',
                      'Kimia Dasar & Olimpiade · Stoikiometri hingga Mekanisme Organik'
                    )
                  : t(
                      'Undergraduate & Olympiad Mathematics · Foundations to Differential Equations',
                      'Matematika Sarjana & Olimpiade · Dasar hingga Persamaan Diferensial'
                    )}
              </p>
            </div>
          </div>
        </div>
      </section>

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
