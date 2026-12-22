import { useMemo, useState } from 'react';
import { KatexProse } from './KatexInline';
import { PageHeader } from './PageHeader';
import { useLanguage } from '../utils/language';

type TrackFilterId = 'all' | 'math-olympiad' | 'chem-olympiad' | 'international-exams';

interface MedalCounts {
  absolute?: number;
  gold?: number;
  silver?: number;
  bronze?: number;
}

interface CoachingProgram {
  id: string;
  track: Exclude<TrackFilterId, 'all'>;
  trackLabel: string;
  trackLabelId: string;
  title: string;
  titleId: string;
  targetExams: string;
  targetExamsId: string;
  focus: string;
  focusId: string;
}

interface MedalRecord {
  year: string;
  competition: string;
  fullName: string;
  fullNameId: string;
  tier: 'International' | 'National';
  discipline: 'Chemistry' | 'Mathematics';
  medals: MedalCounts;
}

const FILTER_TABS: Array<{ id: TrackFilterId; label: string; labelId: string }> = [
  { id: 'all', label: 'All Tracks', labelId: 'Semua Jalur' },
  { id: 'chem-olympiad', label: 'Chemistry Olympiad', labelId: 'Olimpiade Kimia' },
  { id: 'math-olympiad', label: 'Mathematics Olympiad', labelId: 'Olimpiade Matematika' },
  { id: 'international-exams', label: 'IB, A-Level & Admissions', labelId: 'IB, A-Level & Persiapan Masuk Universitas' },
];

const COACHING_PROGRAMS: CoachingProgram[] = [
  {
    id: 'star-gen-leadership',
    track: 'math-olympiad',
    trackLabel: 'Mathematics Olympiad',
    trackLabelId: 'Olimpiade Matematika',
    title: 'Mathematics Olympiad Coaching',
    titleId: 'Pembinaan Olimpiade Matematika',
    targetExams: 'SEAMO · SEAMO X · AMO · WMI',
    targetExamsId: 'SEAMO · SEAMO X · AMO · WMI',
    focus:
      'Problem-solving practice focused mainly on Algebra and Number Theory for secondary students (Grade 7 and up).',
    focusId:
      'Latihan pemecahan masalah yang berfokus terutama pada Aljabar dan Teori Bilangan untuk siswa sekolah menengah (kelas 7 ke atas).',
  },
  {
    id: 'chem-olympiad-coaching',
    track: 'chem-olympiad',
    trackLabel: 'Chemistry Olympiad',
    trackLabelId: 'Olimpiade Kimia',
    title: 'Chemistry Olympiad Coaching',
    titleId: 'Pembinaan Olimpiade Kimia',
    targetExams: 'OSN Kimia · IChO · IAChO · IoM (Moscow)',
    targetExamsId: 'OSN Kimia · IChO · IAChO · IoM (Moskow)',
    focus:
      'Guided study of organic mechanisms, coordination chemistry, and quantitative thermodynamics aligned with olympiad syllabi.',
    focusId:
      'Pembelajaran terarah mengenai mekanisme reaksi organik, kimia koordinasi, dan termodinamika kuantitatif yang selaras dengan silabus olimpiade.',
  },
  {
    id: 'sg-a-level',
    track: 'international-exams',
    trackLabel: 'Admissions & Entrance Prep · 2021',
    trackLabelId: 'Konseling & Persiapan Masuk Universitas · 2021',
    title: 'University Counseling & Singapore A-Level (H2)',
    titleId: 'Konseling Universitas & Singapore A-Level (H2)',
    targetExams: 'Hong Kong University Applications · GCE A-Level H2 · NTU & NUS Prep',
    targetExamsId: 'Aplikasi Universitas Hong Kong · GCE A-Level H2 · Persiapan NTU & NUS',
    focus:
      'Student advising for Hong Kong university applications at Wardaya College alongside daily problem sets for A-Level H2 and NTU/NUS entrance classes.',
    focusId:
      'Pendampingan siswa untuk pendaftaran universitas Hong Kong di Wardaya College disertai latihan soal harian bagi kelas A-Level H2 serta persiapan ujian masuk NTU dan NUS.',
  },
  {
    id: 'ib-chemistry',
    track: 'international-exams',
    trackLabel: 'International Baccalaureate · 2023–Present',
    trackLabelId: 'International Baccalaureate · 2023–Sekarang',
    title: 'IB Chemistry Tutoring (SL & HL)',
    titleId: 'Bimbingan IB Chemistry (SL & HL)',
    targetExams: 'IB Diploma Standard & Higher Level',
    targetExamsId: 'IB Diploma Standard & Higher Level',
    focus:
      'Individualized sessions covering atomic structure, bonding, kinetics, and practical data interpretation.',
    focusId:
      'Sesi bimbingan terpersonalisasi yang mencakup struktur atom, ikatan kimia, kinetika, dan interpretasi data praktikum.',
  },
];

const MEDAL_RECORDS: MedalRecord[] = [
  {
    year: '2026',
    competition: 'SEAMO X 2026',
    fullName: 'Southeast Asian Mathematical Olympiad X (Indonesia)',
    fullNameId: 'Southeast Asian Mathematical Olympiad X (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { absolute: 1, silver: 1 },
  },
  {
    year: '2026',
    competition: 'SEAMO 2026',
    fullName: 'Southeast Asian Mathematical Olympiad (Indonesia)',
    fullNameId: 'Southeast Asian Mathematical Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, silver: 4, bronze: 8 },
  },
  {
    year: '2026',
    competition: 'AMO 2026',
    fullName: 'American Mathematics Olympiad (Indonesia)',
    fullNameId: 'American Mathematics Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, bronze: 6 },
  },
  {
    year: '2025',
    competition: 'IAChO 2025',
    fullName: 'International Applied Chemistry Olympiad (Indonesia)',
    fullNameId: 'International Applied Chemistry Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { gold: 1 },
  },
  {
    year: '2020',
    competition: 'IChO 2020',
    fullName: 'International Chemistry Olympiad (Istanbul)',
    fullNameId: 'International Chemistry Olympiad (Istanbul)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { silver: 1 },
  },
  {
    year: '2019',
    competition: 'IoM 2019',
    fullName: 'International Olympiad of Metropolises (Moscow)',
    fullNameId: 'International Olympiad of Metropolises (Moskow)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { silver: 1, bronze: 1 },
  },
  {
    year: '2019',
    competition: 'OSN Kimia 2019',
    fullName: 'National Chemistry Olympiad (Indonesia)',
    fullNameId: 'Olimpiade Sains Nasional Kimia (Indonesia)',
    tier: 'National',
    discipline: 'Chemistry',
    medals: { gold: 1, silver: 1 },
  },
  {
    year: '2018',
    competition: 'OSN Kimia 2018',
    fullName: 'National Chemistry Olympiad (Indonesia)',
    fullNameId: 'Olimpiade Sains Nasional Kimia (Indonesia)',
    tier: 'National',
    discipline: 'Chemistry',
    medals: { silver: 2 },
  },
];

const MENTORSHIP_PILLARS = [
  {
    index: '01.',
    title: 'First-Principles Reasoning',
    titleId: 'Penalaran dari Prinsip Dasar',
    description:
      'Students learn why reactivity, symmetry, and mathematical patterns hold rather than relying on rote memorization, helping them approach unfamiliar Olympiad problems steadily.',
    descriptionId:
      'Siswa belajar memahami mengapa reaktivitas, simetri, dan pola matematika berlaku alih-alih sekadar menghafal, sehingga mereka dapat menghadapi soal Olimpiade yang belum pernah ditemui dengan tenang.',
  },
  {
    index: '02.',
    title: 'Progressive Problem Sets',
    titleId: 'Kumpulan Soal Bertahap',
    description:
      'Training advances systematically from foundational exercises to multi-step problems modeled after OSN Kimia, IChO, IAChO, SEAMO, and AMO standards.',
    descriptionId:
      'Latihan disusun secara sistematis mulai dari soal dasar hingga persoalan multi-langkah yang mengikuti standar OSN Kimia, IChO, IAChO, SEAMO, dan AMO.',
  },
  {
    index: '03.',
    title: 'Interactive Visual Aids',
    titleId: 'Alat Bantu Visual Interaktif',
    description:
      'Abstract concepts such as molecular orbitals, VSEPR geometries, HSAB selectivity, and $d$-orbital splitting are reinforced using the live visualizers built into this site.',
    descriptionId:
      'Konsep abstrak seperti orbital molekul, geometri VSEPR, selektivitas HSAB, dan pemisahan orbital $d$ diperkuat melalui visualisasi interaktif yang tersedia di situs ini.',
  },
];

export function CompetitionsSection() {
  const { isId, t } = useLanguage();
  const [selectedTrack, setSelectedTrack] = useState<TrackFilterId>('all');
  const [disciplineFilter, setDisciplineFilter] = useState<'all' | 'Chemistry' | 'Mathematics'>('all');

  const filteredPrograms = useMemo(() => {
    if (selectedTrack === 'all') return COACHING_PROGRAMS;
    return COACHING_PROGRAMS.filter((p) => p.track === selectedTrack);
  }, [selectedTrack]);

  const filteredRecords = useMemo(() => {
    if (disciplineFilter === 'all') return MEDAL_RECORDS;
    return MEDAL_RECORDS.filter((r) => r.discipline === disciplineFilter);
  }, [disciplineFilter]);

  const summary = useMemo(() => {
    let absolute = 0;
    let gold = 0;
    let silver = 0;
    let bronze = 0;
    let chemTotal = 0;
    let mathTotal = 0;

    for (const row of filteredRecords) {
      const a = row.medals.absolute ?? 0;
      const g = row.medals.gold ?? 0;
      const s = row.medals.silver ?? 0;
      const b = row.medals.bronze ?? 0;
      absolute += a;
      gold += g;
      silver += s;
      bronze += b;
      const rowTotal = a + g + s + b;
      if (row.discipline === 'Chemistry') chemTotal += rowTotal;
      else mathTotal += rowTotal;
    }

    const total = absolute + gold + silver + bronze;
    return {
      absolute,
      gold,
      silver,
      bronze,
      total,
      chemTotal,
      mathTotal,
      competitionsCount: filteredRecords.length,
    };
  }, [filteredRecords]);

  const pct = (value: number) => (summary.total > 0 ? (value / summary.total) * 100 : 0);

  const disciplineLabel = (d: 'all' | 'Chemistry' | 'Mathematics') => {
    if (d === 'all') return t('All Disciplines', 'Semua Bidang');
    if (d === 'Chemistry') return t('Chemistry', 'Kimia');
    return t('Mathematics', 'Matematika');
  };

  const tierLabel = (tier: 'International' | 'National') =>
    tier === 'International' ? t('International', 'Internasional') : t('National', 'Nasional');

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHeader
        kicker={t('Teaching & Olympiad Tutoring', 'Pengajaran & Bimbingan Olimpiade')}
        title={t('Mentorship', 'Bimbingan')}
        description={t(
          'A simple overview of national and international mathematics and chemistry olympiad mentorship, alongside ongoing IB Chemistry tutoring.',
          'Ringkasan pembinaan olimpiade matematika dan kimia tingkat nasional maupun internasional, beserta bimbingan IB Chemistry yang berjalan hingga kini.'
        )}
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {t('Student Olympiad Record', 'Rekam Jejak Olimpiade Siswa')}
              </h2>
              <p className="mt-1 font-latex text-[15.5px] text-slate-600 dark:text-slate-300">
                {t(
                  'Student award counts across national and international olympiads (2018-2026).',
                  'Perolehan medali siswa pada olimpiade nasional dan internasional (2018-2026).'
                )}
              </p>
            </div>

            <div
              role="group"
              aria-label={t('Filter Olympiad record by discipline', 'Saring rekam jejak Olimpiade berdasarkan bidang')}
              className="inline-flex items-center gap-1 self-start rounded-lg border border-slate-200 bg-slate-100 p-1 sm:self-auto dark:border-slate-800 dark:bg-slate-900"
            >
              {(['all', 'Chemistry', 'Mathematics'] as const).map((opt) => {
                const isActive = disciplineFilter === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setDisciplineFilter(opt)}
                    className={`rounded-md px-3 py-1.5 font-sans text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-paper text-slate-950 shadow-xs dark:bg-slate-800 dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {disciplineLabel(opt)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200/90 bg-paper p-5 shadow-[0_1px_3px_rgba(30,27,24,0.04)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('Total Awards', 'Total Medali')}
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {summary.total}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {isId
                    ? `Dari ${summary.competitionsCount} kompetisi`
                    : `Across ${summary.competitionsCount} ${summary.competitionsCount === 1 ? 'competition' : 'competitions'}`}
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('Absolute & Gold', 'Absolut & Emas')}
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                  {summary.absolute + summary.gold}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {summary.absolute} {t('Absolute', 'Absolut')} · {summary.gold} {t('Gold', 'Emas')}
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('Silver Medals', 'Medali Perak')}
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-slate-700 tabular-nums dark:text-slate-200">
                  {summary.silver}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Math.round(pct(summary.silver))}% {t('of filtered awards', 'dari medali terpilih')}
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t('Bronze Medals', 'Medali Perunggu')}
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-orange-800 tabular-nums dark:text-orange-400">
                  {summary.bronze}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Math.round(pct(summary.bronze))}% {t('of filtered awards', 'dari medali terpilih')}
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  {t('Medal Tier Breakdown', 'Rincian Tingkat Medali')}
                </span>
                {disciplineFilter === 'all' && (
                  <span className="font-mono text-[11px] tabular-nums">
                    {t('Mathematics', 'Matematika')}: {summary.mathTotal} · {t('Chemistry', 'Kimia')}: {summary.chemTotal}
                  </span>
                )}
              </div>

              <div
                role="img"
                aria-label={t(
                  `Medal breakdown: ${summary.absolute} Absolute, ${summary.gold} Gold, ${summary.silver} Silver, ${summary.bronze} Bronze`,
                  `Rincian medali: ${summary.absolute} Absolut, ${summary.gold} Emas, ${summary.silver} Perak, ${summary.bronze} Perunggu`
                )}
                className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              >
                {summary.absolute > 0 && (
                  <div
                    className="h-full bg-blue-700 transition-all duration-200 dark:bg-blue-500"
                    style={{ width: `${pct(summary.absolute)}%` }}
                    title={`${t('Absolute Winner', 'Juara Absolut')}: ${summary.absolute}`}
                  />
                )}
                {summary.gold > 0 && (
                  <div
                    className="h-full bg-amber-500 transition-all duration-200 dark:bg-amber-400"
                    style={{ width: `${pct(summary.gold)}%` }}
                    title={`${t('Gold', 'Emas')}: ${summary.gold}`}
                  />
                )}
                {summary.silver > 0 && (
                  <div
                    className="h-full bg-slate-400 transition-all duration-200 dark:bg-slate-500"
                    style={{ width: `${pct(summary.silver)}%` }}
                    title={`${t('Silver', 'Perak')}: ${summary.silver}`}
                  />
                )}
                {summary.bronze > 0 && (
                  <div
                    className="h-full bg-orange-700/80 transition-all duration-200 dark:bg-orange-500/80"
                    style={{ width: `${pct(summary.bronze)}%` }}
                    title={`${t('Bronze', 'Perunggu')}: ${summary.bronze}`}
                  />
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-blue-700 dark:bg-blue-500" aria-hidden="true" />
                  <span>{t('Absolute', 'Absolut')}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.absolute}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-amber-500 dark:bg-amber-400" aria-hidden="true" />
                  <span>{t('Gold', 'Emas')}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.gold}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                  <span>{t('Silver', 'Perak')}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.silver}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-orange-700/80 dark:bg-orange-500/80" aria-hidden="true" />
                  <span>{t('Bronze', 'Perunggu')}</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.bronze}
                  </span>
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200/90 bg-paper shadow-[0_1px_3px_rgba(30,27,24,0.04)] dark:border-slate-800 dark:bg-slate-900">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 font-sans text-xs font-semibold text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300">
                  <th className="px-5 py-3.5">{t('Year', 'Tahun')}</th>
                  <th className="px-5 py-3.5">{t('Olympiad', 'Olimpiade')}</th>
                  <th className="px-5 py-3.5">{t('Subject', 'Bidang')}</th>
                  <th className="px-4 py-3.5 text-center whitespace-nowrap">{t('Absolute', 'Absolut')}</th>
                  <th className="px-4 py-3.5 text-center">{t('Gold', 'Emas')}</th>
                  <th className="px-4 py-3.5 text-center">{t('Silver', 'Perak')}</th>
                  <th className="px-4 py-3.5 text-center">{t('Bronze', 'Perunggu')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {filteredRecords.map((row) => {
                  const cells: Array<{ count: number | undefined; tone: string }> = [
                    { count: row.medals.absolute, tone: 'text-blue-700 dark:text-blue-400' },
                    { count: row.medals.gold, tone: 'text-amber-700 dark:text-amber-400' },
                    { count: row.medals.silver, tone: 'text-slate-800 dark:text-slate-100' },
                    { count: row.medals.bronze, tone: 'text-orange-800 dark:text-orange-400' },
                  ];
                  return (
                    <tr
                      key={`${row.year}-${row.competition}`}
                      className="hover:bg-slate-50/70 transition-colors dark:hover:bg-slate-800/50"
                    >
                      <td className="px-5 py-4 font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap dark:text-slate-300">
                        {row.year}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-sans font-semibold text-slate-900 dark:text-slate-100">
                          {row.competition}
                        </p>
                        <p className="font-sans text-xs text-slate-500 dark:text-slate-400">
                          {isId ? row.fullNameId : row.fullName}
                        </p>
                      </td>
                      <td className="px-5 py-4 font-sans text-xs text-slate-600 whitespace-nowrap dark:text-slate-300">
                        {tierLabel(row.tier)} · {disciplineLabel(row.discipline)}
                      </td>
                      {cells.map((cell, idx) => (
                        <td
                          key={idx}
                          className={`px-4 py-4 text-center font-mono text-sm tabular-nums ${
                            cell.count
                              ? `font-semibold ${cell.tone}`
                              : 'text-slate-300 dark:text-slate-600'
                          }`}
                        >
                          {cell.count ?? '-'}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <tr className="border-t border-slate-200 bg-slate-50/90 font-sans text-xs font-semibold text-slate-700 dark:border-slate-800 dark:bg-slate-950/60 dark:text-slate-200">
                  <td colSpan={3} className="px-5 py-3.5">
                    {isId ? `Total (${summary.total} medali)` : `Total (${summary.total} awards)`}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-sm font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                    {summary.absolute}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-sm font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                    {summary.gold}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-sm font-semibold text-slate-800 tabular-nums dark:text-slate-100">
                    {summary.silver}
                  </td>
                  <td className="px-4 py-3.5 text-center font-mono text-sm font-semibold text-orange-800 tabular-nums dark:text-orange-400">
                    {summary.bronze}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-10 dark:border-slate-800">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                {t('Mentorship Tracks', 'Jalur Pembinaan')}
              </h2>
              <p className="mt-1 font-latex text-[15.5px] text-slate-600 dark:text-slate-300">
                {t(
                  'Areas of olympiad coaching and school curriculum support.',
                  'Bidang pembinaan olimpiade dan pendampingan kurikulum sekolah.'
                )}
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:min-w-[220px]">
              <label
                htmlFor="comp-track-filter"
                className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                {t('Track Filter', 'Saring Jalur')}
              </label>
              <select
                id="comp-track-filter"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value as TrackFilterId)}
                className="w-full rounded-lg border border-slate-300 bg-paper px-3 py-2 font-sans text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
              >
                {FILTER_TABS.map((tab) => (
                  <option key={tab.id} value={tab.id}>
                    {isId ? tab.labelId : tab.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                className="rounded-xl border border-slate-200/90 bg-paper p-5 shadow-[0_1px_3px_rgba(30,27,24,0.04)] dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-sans text-xs font-medium text-blue-700 dark:text-blue-400">
                  {isId ? program.trackLabelId : program.trackLabel}
                </p>
                <h3 className="mt-1 font-latex text-lg font-bold text-slate-900 dark:text-slate-100">
                  {isId ? program.titleId : program.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                  {isId ? program.targetExamsId : program.targetExams}
                </p>
                <p className="mt-2.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                  {isId ? program.focusId : program.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            {t('Teaching Notes', 'Prinsip Pengajaran')}
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {MENTORSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-slate-200/90 bg-paper p-5 shadow-[0_1px_3px_rgba(30,27,24,0.04)] dark:border-slate-800 dark:bg-slate-900"
              >
                <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-blue-400">
                  {pillar.index}
                </p>
                <h3 className="mt-1.5 font-latex text-lg font-bold text-slate-900 dark:text-slate-100">
                  {isId ? pillar.titleId : pillar.title}
                </h3>
                <p className="mt-1.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                  <KatexProse text={isId ? pillar.descriptionId : pillar.description} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
