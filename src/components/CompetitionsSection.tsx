import { useId, useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { PageId } from '../App';
import { KatexProse } from './KatexInline';

interface CompetitionsSectionProps {
  onNavigate: (page: PageId) => void;
}

type TrackFilterId = 'all' | 'math-olympiad' | 'chem-olympiad' | 'international-exams';
type MedalTier = 'absolute' | 'gold' | 'silver' | 'bronze';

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

const MEDAL_LABELS: Record<MedalTier, string> = {
  absolute: 'Absolute Winner',
  gold: 'Gold Medal',
  silver: 'Silver Medal',
  bronze: 'Bronze Medal',
};

function MedalIllustration({
  tier,
  size = 'md',
}: {
  tier: MedalTier;
  size?: 'sm' | 'md';
}) {
  const uid = useId().replace(/:/g, '');
  const dims = size === 'sm' ? 'h-7 w-5' : 'h-9 w-7';

  const palette = {
    absolute: {
      discLight: '#FEF3C7',
      discMid: '#F59E0B',
      discDark: '#92400E',
      rim: '#78350F',
      ribbonLeft: '#1D4ED8',
      ribbonRight: '#1E3A8A',
      ribbonCenter: '#FBBF24',
      emblem: '#78350F',
    },
    gold: {
      discLight: '#FEF08A',
      discMid: '#EAB308',
      discDark: '#A16207',
      rim: '#854D0E',
      ribbonLeft: '#DC2626',
      ribbonRight: '#991B1B',
      ribbonCenter: '#1E3A8A',
      emblem: '#713F12',
    },
    silver: {
      discLight: '#F8FAFC',
      discMid: '#CBD5E1',
      discDark: '#64748B',
      rim: '#475569',
      ribbonLeft: '#2563EB',
      ribbonRight: '#1E40AF',
      ribbonCenter: '#E2E8F0',
      emblem: '#334155',
    },
    bronze: {
      discLight: '#FED7AA',
      discMid: '#D97706',
      discDark: '#7C2D12',
      rim: '#78350F',
      ribbonLeft: '#0F766E',
      ribbonRight: '#115E59',
      ribbonCenter: '#FDE68A',
      emblem: '#451A03',
    },
  }[tier];

  return (
    <svg
      viewBox="0 0 36 48"
      className={`${dims} shrink-0`}
      role="img"
      aria-label={MEDAL_LABELS[tier]}
    >
      <title>{MEDAL_LABELS[tier]}</title>
      <defs>
        <linearGradient id={`disc-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.discLight} />
          <stop offset="52%" stopColor={palette.discMid} />
          <stop offset="100%" stopColor={palette.discDark} />
        </linearGradient>
        <linearGradient id={`inner-${uid}`} x1="100%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={palette.discDark} stopOpacity="0.25" />
          <stop offset="100%" stopColor={palette.discLight} stopOpacity="0.45" />
        </linearGradient>
      </defs>

      {/* V-shaped competition ribbon */}
      <polygon points="8,2 16,2 18,17 14,17" fill={palette.ribbonLeft} />
      <polygon points="28,2 20,2 18,17 22,17" fill={palette.ribbonRight} />
      <polygon points="15,2 21,2 19.5,17 16.5,17" fill={palette.ribbonCenter} />

      {/* Top clasp ring */}
      <rect
        x="14.5"
        y="15.5"
        width="7"
        height="3.2"
        rx="1.2"
        fill={palette.discMid}
        stroke={palette.rim}
        strokeWidth="0.9"
      />

      {/* Outer medallion */}
      <circle
        cx="18"
        cy="31"
        r="13.5"
        fill={`url(#disc-${uid})`}
        stroke={palette.rim}
        strokeWidth="1.2"
      />

      {/* Inner recessed ring */}
      <circle
        cx="18"
        cy="31"
        r="10.2"
        fill={`url(#inner-${uid})`}
        stroke={palette.rim}
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />

      {/* Center emblem: crown + laurel star for Absolute Winner, 5-point star for medals */}
      {tier === 'absolute' ? (
        <g fill={palette.emblem}>
          {/* Crown */}
          <path d="M12.2 31.5 L11.5 26.2 L15 28.6 L18 24.5 L21 28.6 L24.5 26.2 L23.8 31.5 Z" />
          <rect x="12.2" y="32.4" width="11.6" height="1.8" rx="0.8" />
          {/* Base laurel arc */}
          <path
            d="M11 35.4 C13.5 38.2, 22.5 38.2, 25 35.4"
            fill="none"
            stroke={palette.emblem}
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <polygon
          points="18,24.8 19.8,28.8 24.1,29.3 20.9,32.2 21.8,36.5 18,34.4 14.2,36.5 15.1,32.2 11.9,29.3 16.2,28.8"
          fill={palette.emblem}
          fillOpacity="0.82"
        />
      )}
    </svg>
  );
}

function formatMedalAria(medals: MedalCounts): string {
  const parts: string[] = [];
  if (medals.absolute) parts.push(`${medals.absolute} Absolute Winner`);
  if (medals.gold) parts.push(`${medals.gold} Gold`);
  if (medals.silver) parts.push(`${medals.silver} Silver`);
  if (medals.bronze) parts.push(`${medals.bronze} Bronze`);
  return parts.join(', ');
}

function MedalSummaryTally({ medals }: { medals: MedalCounts }) {
  const items: Array<{ tier: MedalTier; count: number }> = (
    [
      { tier: 'absolute', count: medals.absolute ?? 0 },
      { tier: 'gold', count: medals.gold ?? 0 },
      { tier: 'silver', count: medals.silver ?? 0 },
      { tier: 'bronze', count: medals.bronze ?? 0 },
    ] as const
  ).filter((g) => g.count > 0);

  return (
    <div
      className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1.5"
      aria-label={formatMedalAria(medals)}
    >
      {items.map((item) => (
        <span
          key={item.tier}
          className="inline-flex items-center gap-1 font-serif text-lg font-semibold text-slate-900 tabular-nums"
        >
          <MedalIllustration tier={item.tier} size="sm" />
          <span>{item.count}</span>
        </span>
      ))}
    </div>
  );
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
    trackLabel: 'International Mathematics Competitions',
    title: 'Mathematics Olympiad Training',
    targetExams: 'SEAMO · SEAMO X · AMO · WMI',
    focus:
      'Structured problem-solving workshops, combinatorics, number theory, and timed competition strategy for primary and secondary Olympiad cohorts.',
  },
  {
    id: 'chem-olympiad-coaching',
    track: 'chem-olympiad',
    trackLabel: 'National & International Chemistry',
    title: 'Chemistry Olympiad Preparation',
    targetExams: 'OSN Kimia · IChO · IAChO · IoM (Moscow)',
    focus:
      'Mechanistic organic chemistry, stereoelectronic reasoning, coordination bonding, and quantitative thermodynamics aligned with national and international syllabi.',
  },
  {
    id: 'sg-a-level',
    track: 'international-exams',
    trackLabel: 'University Admissions & Entrance Prep · 2021',
    title: 'Hong Kong-Based University Counseling & Singapore A-Level (H2)',
    targetExams: 'Hong Kong-Based University Applications · GCE A-Level H2 · NTU & NUS Entrance',
    focus:
      'Worked with Wardaya Education Agency as an Education Counselor specializing in students applying to Hong Kong-based universities, alongside developing daily problem sets for Wardaya College Top University Class NTU and NUS entrance preparation.',
  },
  {
    id: 'ib-chemistry',
    track: 'international-exams',
    trackLabel: 'International Baccalaureate · 2023–Present',
    title: 'IB Chemistry Mentorship (SL & HL)',
    targetExams: 'IB Diploma Standard & Higher Level',
    focus:
      'Ongoing individualized coaching bridging atomic structure, chemical bonding, kinetics, and analytical data interpretation for consistent exam mastery.',
  },
];

const MEDAL_RECORDS: MedalRecord[] = [
  {
    year: '2026',
    competition: 'SEAMO X 2026',
    fullName: 'Southeast Asian Mathematical Olympiad X',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { absolute: 1, silver: 1 },
  },
  {
    year: '2026',
    competition: 'SEAMO 2026',
    fullName: 'Southeast Asian Mathematical Olympiad',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, silver: 4, bronze: 8 },
  },
  {
    year: '2026',
    competition: 'AMO 2026',
    fullName: 'American Mathematics Olympiad',
    tier: 'International',
    discipline: 'Mathematics',
    medals: { gold: 1, bronze: 6 },
  },
  {
    year: '2025',
    competition: 'IAChO 2025',
    fullName: 'International Applied Chemistry Olympiad',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { gold: 1 },
  },
  {
    year: '2020',
    competition: 'IChO 2020',
    fullName: 'International Chemistry Olympiad',
    tier: 'International',
    discipline: 'Chemistry',
    medals: { silver: 1 },
  },
  {
    year: '2019',
    competition: 'IoM 2019',
    fullName: 'International Olympiad of Metropolises (Moscow · Head Tutor)',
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
      'Students learn why reactivity, symmetry, and mathematical patterns hold rather than relying on rote memorization, enabling calm execution on unfamiliar Olympiad problems.',
  },
  {
    index: '02.',
    title: 'Progressive Problem Sets',
    description:
      'Training advances systematically from foundational drills to multi-step competition problems modeled after OSN Kimia, IChO, IAChO, SEAMO, and AMO standards.',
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
      {/* Header Band */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="text-xs font-semibold text-blue-700">
                Olympiad Coaching &amp; Academic Mentorship
              </p>
              <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                Competitions &amp; Mentorship Spotlight
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                Mentoring national and international Olympiad medalists in mathematics and
                chemistry alongside ongoing IB Chemistry (SL &amp; HL) instruction.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('chemistry-tools')}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                Chemistry Tools
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Tier-Separated Visual Medal Summary */}
          <dl className="mt-10 grid grid-cols-1 gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <dt className="text-xs font-medium text-slate-500">Active Roles</dt>
              <dd className="mt-1.5 font-serif text-lg font-semibold text-slate-900">
                Olympiad &amp; IB Tutor
              </dd>
              <p className="mt-1 text-xs text-slate-600">
                Math &amp; Chemistry Olympiad · IB (SL &amp; HL)
              </p>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                International Chemistry
              </dt>
              <dd>
                <MedalSummaryTally medals={{ gold: 1, silver: 2, bronze: 1 }} />
              </dd>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                IAChO 2025, IChO 2020 &amp; IoM 2019
              </p>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                OSN Kimia (National)
              </dt>
              <dd>
                <MedalSummaryTally medals={{ gold: 1, silver: 3 }} />
              </dd>
              <p className="mt-1 text-xs text-slate-600 tabular-nums">
                2018 &amp; 2019 National Chemistry Olympiad
              </p>
            </div>
            <div>
              <dt className="text-xs font-medium text-slate-500">
                2026 Math Olympiads
              </dt>
              <dd>
                <MedalSummaryTally
                  medals={{ absolute: 1, gold: 2, silver: 5, bronze: 14 }}
                />
              </dd>
              <p className="mt-1 text-xs text-slate-600">
                SEAMO X, SEAMO &amp; AMO
              </p>
            </div>
          </dl>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Competition Medalist Record Table with Medal Column Headers */}
        <div>
          <div>
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
              Medalist Record by Competition
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Student award counts across national and international competitions.
            </p>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200 bg-white">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                  <th className="px-5 py-3.5 align-bottom">Year</th>
                  <th className="px-5 py-3.5 align-bottom">Competition</th>
                  <th className="px-5 py-3.5 align-bottom">Level &amp; Subject</th>
                  <th className="px-4 py-3 text-center align-bottom">
                    <div className="inline-flex flex-col items-center gap-1">
                      <MedalIllustration tier="absolute" size="sm" />
                      <span className="whitespace-nowrap">Absolute Winner</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-center align-bottom">
                    <div className="inline-flex flex-col items-center gap-1">
                      <MedalIllustration tier="gold" size="sm" />
                      <span>Gold</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-center align-bottom">
                    <div className="inline-flex flex-col items-center gap-1">
                      <MedalIllustration tier="silver" size="sm" />
                      <span>Silver</span>
                    </div>
                  </th>
                  <th className="px-4 py-3 text-center align-bottom">
                    <div className="inline-flex flex-col items-center gap-1">
                      <MedalIllustration tier="bronze" size="sm" />
                      <span>Bronze</span>
                    </div>
                  </th>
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
                      <td className="px-5 py-4 font-latex font-semibold text-slate-900 tabular-nums whitespace-nowrap align-middle">
                        {row.year}
                      </td>
                      <td className="px-5 py-4 align-middle">
                        <p className="font-semibold text-slate-900">{row.competition}</p>
                        <p className="text-xs text-slate-500">{row.fullName}</p>
                      </td>
                      <td className="px-5 py-4 text-xs text-slate-600 whitespace-nowrap align-middle">
                        {row.tier} · {row.discipline}
                      </td>
                      {cells.map((count, idx) => (
                        <td
                          key={idx}
                          className={`px-4 py-4 text-center font-latex text-base font-semibold tabular-nums align-middle ${
                            count ? 'text-slate-900' : 'text-slate-300'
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
        <div className="mt-14 border-t border-slate-200 pt-12">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
                Mentorship &amp; Competition Tracks
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Filter by competition or academic curriculum track.
              </p>
            </div>

            <div className="flex flex-col gap-1 sm:min-w-[220px]">
              <label
                htmlFor="comp-track-filter"
                className="text-[11px] font-semibold text-slate-500"
              >
                Track Filter
              </label>
              <select
                id="comp-track-filter"
                value={selectedTrack}
                onChange={(e) => setSelectedTrack(e.target.value as TrackFilterId)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
              >
                {FILTER_TABS.map((tab) => (
                  <option key={tab.id} value={tab.id}>
                    {tab.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredPrograms.map((program) => (
              <article
                key={program.id}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="text-xs font-medium text-blue-700">
                  {program.trackLabel}
                </p>
                <h3 className="mt-1.5 font-serif text-xl font-semibold text-slate-900">
                  {program.title}
                </h3>
                <p className="mt-2 text-xs font-medium text-slate-500">
                  {program.targetExams}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {program.focus}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Mentorship Methodology */}
        <div className="mt-14 border-t border-slate-200 pt-12">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-slate-900">
            Mentorship Approach
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MENTORSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-xl border border-slate-200 bg-white p-6"
              >
                <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums">
                  {pillar.index}
                </p>
                <h3 className="mt-2 font-serif text-lg font-semibold text-slate-900">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
