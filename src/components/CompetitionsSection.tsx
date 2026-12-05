import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../App';
import { KatexProse } from './KatexInline';

interface CompetitionsSectionProps {
  onNavigate: (page: PageId) => void;
}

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
      'Student advising for Hong Kong university applications at Wardaya Education Agency alongside daily problem sets for A-Level H2 and NTU/NUS entrance classes.',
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

export function CompetitionsSection({ onNavigate }: CompetitionsSectionProps) {
  const [selectedTrack, setSelectedTrack] = useState<TrackFilterId>('all');

  const filteredPrograms = useMemo(() => {
    if (selectedTrack === 'all') return COACHING_PROGRAMS;
    return COACHING_PROGRAMS.filter((p) => p.track === selectedTrack);
  }, [selectedTrack]);

  return (
    <div className="bg-slate-50">
      {/* Simple Header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-blue-700">
                Teaching &amp; Olympiad Tutoring
              </p>
              <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Mentorship
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                A simple overview of national and international mathematics and chemistry olympiad
                mentorship, alongside ongoing IB Chemistry tutoring.
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('chemistry-tools')}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Chemistry Tools
              <ArrowRight className="h-4 w-4 text-slate-500" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Olympiad Record Table */}
        <div>
          <div>
            <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Student Olympiad Record
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Student award counts across national and international olympiads.
            </p>
          </div>

          <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3">Year</th>
                  <th className="px-5 py-3">Olympiad</th>
                  <th className="px-5 py-3">Subject</th>
                  <th className="px-4 py-3 text-center whitespace-nowrap">Absolute</th>
                  <th className="px-4 py-3 text-center">Gold</th>
                  <th className="px-4 py-3 text-center">Silver</th>
                  <th className="px-4 py-3 text-center">Bronze</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {MEDAL_RECORDS.map((row) => {
                  const cells: Array<number | undefined> = [
                    row.medals.absolute,
                    row.medals.gold,
                    row.medals.silver,
                    row.medals.bronze,
                  ];
                  return (
                    <tr
                      key={`${row.year}-${row.competition}`}
                      className="hover:bg-slate-50/70 transition-colors"
                    >
                      <td className="px-5 py-3.5 font-mono text-xs font-medium text-slate-600 tabular-nums whitespace-nowrap">
                        {row.year}
                      </td>
                      <td className="px-5 py-3.5">
                        <p className="font-medium text-slate-900">{row.competition}</p>
                        <p className="text-xs text-slate-500">{row.fullName}</p>
                      </td>
                      <td className="px-5 py-3.5 text-xs text-slate-600 whitespace-nowrap">
                        {row.tier} · {row.discipline}
                      </td>
                      {cells.map((count, idx) => (
                        <td
                          key={idx}
                          className={`px-4 py-3.5 text-center font-mono text-sm tabular-nums ${
                            count ? 'font-semibold text-slate-900' : 'text-slate-300'
                          }`}
                        >
                          {count ?? '-'}
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coaching Tracks */}
        <div className="mt-10 border-t border-slate-200 pt-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                Mentorship Tracks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Areas of olympiad coaching and school curriculum support.
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:min-w-[220px]">
              <label
                htmlFor="comp-track-filter"
                className="text-[11px] font-medium text-slate-500"
              >
                Track Filter
              </label>
              <select
                id="comp-track-filter"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value as TrackFilterId)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none cursor-pointer"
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
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="text-xs font-medium text-blue-700">
                  {program.trackLabel}
                </p>
                <h3 className="mt-1 font-serif text-lg font-semibold text-slate-900">
                  {program.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-500">
                  {program.targetExams}
                </p>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {program.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Approach */}
        <div className="mt-10 border-t border-slate-200 pt-10">
          <h2 className="font-serif text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
            Teaching Notes
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {MENTORSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-slate-200 bg-white p-5"
              >
                <p className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="mt-1.5 font-serif text-base font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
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
