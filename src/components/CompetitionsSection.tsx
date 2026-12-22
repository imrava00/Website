import { useMemo, useState } from 'react';
import { Award, BookOpen, FlaskConical } from 'lucide-react';
import { KatexProse } from './KatexInline';
import { PageHeader } from './PageHeader';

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
  title: string;
  targetExams: string;
  focus: string;
}

interface MedalRecord {
  year: string;
  competition: string;
  fullName: string;
  tier: 'International' | 'National';
  discipline: 'Chemistry' | 'Mathematics';
  medals: MedalCounts;
}

const FILTER_TABS: Array<{ id: TrackFilterId; label: string }> = [
  { id: 'all', label: 'All Tracks' },
  { id: 'chem-olympiad', label: 'Chemistry Olympiad' },
  { id: 'math-olympiad', label: 'Mathematics Olympiad' },
  { id: 'international-exams', label: 'IB, A-Level & Admissions' },
];

const COACHING_PROGRAMS: CoachingProgram[] = [
  {
    id: 'star-gen-leadership',
    track: 'math-olympiad',
    trackLabel: 'Mathematics Olympiad',
    title: 'Mathematics Olympiad Coaching',
    targetExams: 'SEAMO · SEAMO X · AMO · WMI',
    focus:
      'Problem-solving practice focused mainly on Algebra and Number Theory for secondary students (Grade 7 and up).',
  },
  {
    id: 'chem-olympiad-coaching',
    track: 'chem-olympiad',
    trackLabel: 'Chemistry Olympiad',
    title: 'Chemistry Olympiad Coaching',
    targetExams: 'OSN Kimia · IChO · IAChO · IoM (Moscow)',
    focus:
      'Guided study of organic mechanisms, coordination chemistry, and quantitative thermodynamics aligned with olympiad syllabi.',
  },
  {
    id: 'sg-a-level',
    track: 'international-exams',
    trackLabel: 'Admissions & Entrance Prep · 2021',
    title: 'University Counseling & Singapore A-Level (H2)',
    targetExams: 'Hong Kong University Applications · GCE A-Level H2 · NTU & NUS Prep',
    focus:
      'Student advising for Hong Kong university applications at Wardaya College alongside daily problem sets for A-Level H2 and NTU/NUS entrance classes.',
  },
  {
    id: 'ib-chemistry',
    track: 'international-exams',
    trackLabel: 'International Baccalaureate · 2023–Present',
    title: 'IB Chemistry Tutoring (SL & HL)',
    targetExams: 'IB Diploma Standard & Higher Level',
    focus:
      'Individualized sessions covering atomic structure, bonding, kinetics, and practical data interpretation.',
  },
];

const MEDAL_RECORDS: MedalRecord[] = [
  {
    year: '2026',
    competition: 'SEAMO X 2026',
    fullName: 'Southeast Asian Mathematical Olympiad X (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { absolute: 1, silver: 1 },
  },
  {
    year: '2026',
    competition: 'SEAMO 2026',
    fullName: 'Southeast Asian Mathematical Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, silver: 4, bronze: 8 },
  },
  {
    year: '2026',
    competition: 'AMO 2026',
    fullName: 'American Mathematics Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, bronze: 6 },
  },
  {
    year: '2025',
    competition: 'IAChO 2025',
    fullName: 'International Applied Chemistry Olympiad (Indonesia)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { gold: 1 },
  },
  {
    year: '2020',
    competition: 'IChO 2020',
    fullName: 'International Chemistry Olympiad (Istanbul)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { silver: 1 },
  },
  {
    year: '2019',
    competition: 'IoM 2019',
    fullName: 'International Olympiad of Metropolises (Moscow)',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { silver: 1, bronze: 1 },
  },
  {
    year: '2019',
    competition: 'OSN Kimia 2019',
    fullName: 'National Chemistry Olympiad (Indonesia)',
    tier: 'National',
    discipline: 'Chemistry',
    medals: { gold: 1, silver: 1 },
  },
  {
    year: '2018',
    competition: 'OSN Kimia 2018',
    fullName: 'National Chemistry Olympiad (Indonesia)',
    tier: 'National',
    discipline: 'Chemistry',
    medals: { silver: 2 },
  },
];

const MENTORSHIP_PILLARS = [
  {
    index: '01.',
    title: 'First-Principles Reasoning',
    description:
      'Students learn why reactivity, symmetry, and mathematical patterns hold rather than relying on rote memorization, helping them approach unfamiliar Olympiad problems steadily.',
  },
  {
    index: '02.',
    title: 'Progressive Problem Sets',
    description:
      'Training advances systematically from foundational exercises to multi-step problems modeled after OSN Kimia, IChO, IAChO, SEAMO, and AMO standards.',
  },
  {
    index: '03.',
    title: 'Interactive Visual Aids',
    description:
      'Abstract concepts such as molecular orbitals, VSEPR geometries, HSAB selectivity, and $d$-orbital splitting are reinforced using the live visualizers built into this site.',
  },
];

export function CompetitionsSection() {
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

  return (
    <div className="bg-slate-50 dark:bg-slate-950">
      <PageHeader
        kicker="Teaching History & Olympiad Tutoring · Since 2018"
        title="Mentorship"
        description={
          <>
            A record of my tutoring work since 2018, centered on{' '}
            <strong className="font-semibold text-slate-900 dark:text-slate-100">
              one-on-one, individualized instruction
            </strong>{' '}
            tailored to each student&apos;s pace across national and international Chemistry and
            Mathematics Olympiads, IB Chemistry, and A-Level preparation.
          </>
        }
        aside={
          <>
            <span className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
              Select Discipline
            </span>
            <div
              role="tablist"
              aria-label="Filter Olympiad record by discipline"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 dark:border-slate-800 dark:bg-slate-950/80"
            >
              <button
                type="button"
                role="tab"
                aria-selected={disciplineFilter === 'all'}
                onClick={() => setDisciplineFilter('all')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
                  disciplineFilter === 'all'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <Award
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'all'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>All</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={disciplineFilter === 'Chemistry'}
                onClick={() => setDisciplineFilter('Chemistry')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                  disciplineFilter === 'Chemistry'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <FlaskConical
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'Chemistry'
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
                aria-selected={disciplineFilter === 'Mathematics'}
                onClick={() => setDisciplineFilter('Mathematics')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 font-sans text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  disciplineFilter === 'Mathematics'
                    ? 'bg-paper text-slate-900 shadow-xs dark:bg-slate-800 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                }`}
              >
                <BookOpen
                  className={`h-4 w-4 shrink-0 ${
                    disciplineFilter === 'Mathematics'
                      ? 'text-blue-700 dark:text-blue-400'
                      : 'text-slate-400 dark:text-slate-500'
                  }`}
                  aria-hidden="true"
                />
                <span>Mathematics</span>
              </button>
            </div>
            <p className="font-sans text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              {disciplineFilter === 'all'
                ? `National & International Olympiads · ${summary.total} Awards`
                : disciplineFilter === 'Chemistry'
                  ? `Chemistry Olympiad · IChO, IAChO, IoM & OSN (${summary.total} Awards)`
                  : `Mathematics Olympiad · SEAMO, SEAMO X & AMO (${summary.total} Awards)`}
            </p>
          </>
        }
      />

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <div>
            <h2 className="font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Student Olympiad Record
            </h2>
            <p className="mt-1 font-latex text-[15.5px] text-slate-600 dark:text-slate-300">
              Student award counts across national and international olympiads (2018-2026).
            </p>
          </div>

          <div className="mt-5 rounded-xl border border-slate-200/90 bg-paper p-5 shadow-[0_1px_3px_rgba(30,27,24,0.04)] sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  Total Awards
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                  {summary.total}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  Across {summary.competitionsCount}{' '}
                  {summary.competitionsCount === 1 ? 'competition' : 'competitions'}
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  Absolute &amp; Gold
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-amber-700 tabular-nums dark:text-amber-400">
                  {summary.absolute + summary.gold}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {summary.absolute} Absolute · {summary.gold} Gold
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  Silver Medals
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-slate-700 tabular-nums dark:text-slate-200">
                  {summary.silver}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Math.round(pct(summary.silver))}% of filtered awards
                </p>
              </div>

              <div>
                <p className="font-sans text-xs font-medium text-slate-500 dark:text-slate-400">
                  Bronze Medals
                </p>
                <p className="mt-1 font-mono text-2xl font-semibold text-orange-800 tabular-nums dark:text-orange-400">
                  {summary.bronze}
                </p>
                <p className="mt-0.5 font-sans text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {Math.round(pct(summary.bronze))}% of filtered awards
                </p>
              </div>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2 font-sans text-xs text-slate-500 dark:text-slate-400">
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Medal Tier Breakdown
                </span>
                {disciplineFilter === 'all' && (
                  <span className="font-mono text-[11px] tabular-nums">
                    Mathematics: {summary.mathTotal} · Chemistry: {summary.chemTotal}
                  </span>
                )}
              </div>

              <div
                role="img"
                aria-label={`Medal breakdown: ${summary.absolute} Absolute, ${summary.gold} Gold, ${summary.silver} Silver, ${summary.bronze} Bronze`}
                className="mt-2.5 flex h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800"
              >
                {summary.absolute > 0 && (
                  <div
                    className="h-full bg-blue-700 transition-all duration-200 dark:bg-blue-500"
                    style={{ width: `${pct(summary.absolute)}%` }}
                    title={`Absolute Winner: ${summary.absolute}`}
                  />
                )}
                {summary.gold > 0 && (
                  <div
                    className="h-full bg-amber-500 transition-all duration-200 dark:bg-amber-400"
                    style={{ width: `${pct(summary.gold)}%` }}
                    title={`Gold: ${summary.gold}`}
                  />
                )}
                {summary.silver > 0 && (
                  <div
                    className="h-full bg-slate-400 transition-all duration-200 dark:bg-slate-500"
                    style={{ width: `${pct(summary.silver)}%` }}
                    title={`Silver: ${summary.silver}`}
                  />
                )}
                {summary.bronze > 0 && (
                  <div
                    className="h-full bg-orange-700/80 transition-all duration-200 dark:bg-orange-500/80"
                    style={{ width: `${pct(summary.bronze)}%` }}
                    title={`Bronze: ${summary.bronze}`}
                  />
                )}
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 font-sans text-xs text-slate-600 dark:text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-blue-700 dark:bg-blue-500" aria-hidden="true" />
                  <span>Absolute</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.absolute}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-amber-500 dark:bg-amber-400" aria-hidden="true" />
                  <span>Gold</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.gold}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-slate-400 dark:bg-slate-500" aria-hidden="true" />
                  <span>Silver</span>
                  <span className="font-mono font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    {summary.silver}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-xs bg-orange-700/80 dark:bg-orange-500/80" aria-hidden="true" />
                  <span>Bronze</span>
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
                  <th className="px-5 py-3.5">Year</th>
                  <th className="px-5 py-3.5">Olympiad</th>
                  <th className="px-5 py-3.5">Subject</th>
                  <th className="px-4 py-3.5 text-center whitespace-nowrap">Absolute</th>
                  <th className="px-4 py-3.5 text-center">Gold</th>
                  <th className="px-4 py-3.5 text-center">Silver</th>
                  <th className="px-4 py-3.5 text-center">Bronze</th>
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
                          {row.fullName}
                        </p>
                      </td>
                      <td className="px-5 py-4 font-sans text-xs text-slate-600 whitespace-nowrap dark:text-slate-300">
                        {row.tier} · {row.discipline}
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
                    Total ({summary.total} awards)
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
                Mentorship Tracks
              </h2>
              <p className="mt-1 font-latex text-[15.5px] text-slate-600 dark:text-slate-300">
                Areas of olympiad coaching and school curriculum support.
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:min-w-[220px]">
              <label
                htmlFor="comp-track-filter"
                className="font-sans text-[11px] font-medium text-slate-500 dark:text-slate-400"
              >
                Track Filter
              </label>
              <select
                id="comp-track-filter"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value as TrackFilterId)}
                className="w-full rounded-lg border border-slate-300 bg-paper px-3 py-2 font-sans text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-500"
              >
                {FILTER_TABS.map((tab) => (
                  <option key={tab.id} value={tab.id}>
                    {tab.label}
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
                  {program.trackLabel}
                </p>
                <h3 className="mt-1 font-latex text-lg font-bold text-slate-900 dark:text-slate-100">
                  {program.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                  {program.targetExams}
                </p>
                <p className="mt-2.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                  {program.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-10 dark:border-slate-800">
          <h2 className="font-latex text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Teaching Notes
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
                  {pillar.title}
                </h3>
                <p className="mt-1.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-300">
                  <KatexProse text={pillar.description} />
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
