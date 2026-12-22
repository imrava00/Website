import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Mail, MapPin } from 'lucide-react';
import type { PageId } from '../App';

const RESEARCH_SUBJECTS = [
  'Organic Chemistry',
  'Organometallic Chemistry',
  'Structure and Bonding',
  'Reaction Mechanism',
  'Conceptual DFT',
];

interface ExperienceItem {
  role: string;
  year: string;
  summary: string;
}

const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Operational Manager · Star Generation',
    year: 'Present',
    summary:
      'Direct day-to-day institutional operations, academic scheduling, and cross-departmental coordination across teaching, competition, and student support teams at Star Generation. Manage instructional logistics, tutor allocation, and program workflows to ensure consistent delivery across regular enrichment classes and intensive academic tracks. Partner with academic leadership, tutors, and families to refine operational standards, streamline enrollment and communication processes, and sustain high instructional quality as programs expand.',
  },
  {
    role: 'Head of Competition Department · Star Generation',
    year: '2026',
    summary:
      'Directed competition strategy, Olympiad curriculum architecture, and training roadmaps for the Competition Department at Star Generation, preparing students for national and international mathematics and science contests. Oversaw the design of progressive problem sets, diagnostic mock examinations, and targeted review sessions aligned with each competition syllabus. Coordinated tutors and mentors to track student progress, maintain teaching standards across cohorts, and guide students from foundational problem solving to medal-level performance.',
  },
  {
    role: 'Mathematics Olympiad Tutor · Star Generation',
    year: '2025–Present',
    summary:
      'Coach students in Olympiad mathematics through Star Generation, building strong analytical foundations across algebra, combinatorics, number theory, geometry, and non-routine problem solving. Design structured training modules, curated contest problem sets, and timed mock sessions tailored to the format and rigor of international mathematics competitions. Mentored students to medal-winning results, including 1 Absolute Winner and 1 Silver at SEAMO X 2026; 1 Gold, 4 Silver, and 8 Bronze at SEAMO 2026; and 1 Gold and 6 Bronze at AMO 2026.',
  },
  {
    role: 'Chemistry IB Tutor · Star Generation',
    year: '2023–Present',
    summary:
      'Provide individualized and small-group tutoring for International Baccalaureate (IB) Diploma Programme Chemistry students across Standard Level (SL) and Higher Level (HL) through Star Generation. Strengthen conceptual mastery across physical, organic, and analytical chemistry through structured topic reviews, quantitative problem solving, and past-paper analysis. Support students with Internal Assessment (IA) planning and systematic exam strategies to build lasting understanding and assessment readiness.',
  },
  {
    role: 'Education Counselor (Hong Kong-Based Universities) · Wardaya College',
    year: '2021',
    summary:
      'Served as a specialist education counselor affiliated with Wardaya College, advising prospective students pursuing undergraduate admission to leading Hong Kong-based universities. Guided applicants through academic pathway planning, major selection, personal statement refinement, and interview preparation tailored to Hong Kong institutional standards. Coordinated with students and families throughout the application cycle to align academic profiles with competitive admissions expectations.',
  },
  {
    role: 'Singaporean A Level (H2) Mathematics & Chemistry Tutor · Wardaya College',
    year: '2021',
    summary:
      'Taught in the Top University Class program at Wardaya College, preparing secondary students for Singapore-Cambridge GCE A-Level (H2) Mathematics and Chemistry as well as university entrance examinations. Developed comprehensive daily problem sets, structured lecture notes, and progressive mock tests aligned with Nanyang Technological University (NTU) and National University of Singapore (NUS) admission requirements. Mentored cohorts to sharpen analytical rigor, multi-step synthesis, and problem-solving speed under timed conditions.',
  },
  {
    role: 'Head Coach, International Olympiad of Metropolises · DKI Jakarta & Indonesia',
    year: '2019',
    summary:
      'Served as Head Coach representing DKI Jakarta and Indonesia for the International Olympiad of Metropolises (IoM) in Moscow, Russia, leading specialized organic chemistry preparation for the competing delegation. Structured intensive training sessions covering mechanistic organic chemistry, multistep synthesis, and Olympiad-level theoretical analysis ahead of the competition. Guided students through final readiness and post-session debriefs, with both coached students earning medals (one Silver and one Bronze).',
  },
  {
    role: 'OSN Kimia & IChO Chemistry Olympiad Tutor · SMAK 1 BPK Penabur',
    year: '2018–2020',
    summary:
      'Led chemistry Olympiad tutoring at SMAK 1 BPK Penabur, training high school students for the National Science Olympiad (OSN Kimia) and the International Chemistry Olympiad (IChO) selection pipeline. Designed structured training curricula spanning physical, inorganic, analytical, and organic chemistry alongside intensive problem-solving workshops and diagnostic assessments. Mentored students to national and international honors, including 2 Silver medals at OSN Kimia 2018, 1 Gold and 1 Silver at OSN Kimia 2019, and 1 Silver medal at IChO 2020.',
  },
];

interface AboutCvSectionProps {
  onNavigate?: (page: PageId) => void;
}

export function AboutCvSection({ onNavigate }: AboutCvSectionProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="research-cv" className="border-b border-slate-200/90 bg-paper py-14 dark:border-slate-800 dark:bg-slate-950 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-10 dark:border-slate-800 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:col-span-7">
            <div className="h-32 w-32 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 dark:border-slate-700 sm:h-36 sm:w-36">
              {!photoFailed ? (
                <img
                  src="/src/assets/images/imanuel_rava_photo.png"
                  alt="Imanuel Rava working on chemistry research notes"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-200">
                  Imanuel Rava
                </div>
              )}
            </div>

            <div>
              <p className="font-sans text-xs font-semibold tracking-wide text-blue-700 dark:text-blue-400">
                About &amp; Curriculum Vitae
              </p>
              <h2 className="mt-1 font-latex text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Imanuel Rava
              </h2>
              <div className="mt-2 space-y-0.5 font-sans text-sm font-medium text-slate-700 dark:text-slate-300">
                <p>Operational Manager · Star Generation</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-sans text-sm text-slate-600 dark:text-slate-400">
                <a
                  href="mailto:imanuelrava790@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 hover:underline hover:underline-offset-4 dark:hover:text-blue-400 transition-colors"
                >
                  <Mail className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                  imanuelrava790@gmail.com
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400 dark:text-slate-500" aria-hidden="true" />
                  North Jakarta, Indonesia
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-8">
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Education
              </h3>
              <dl className="mt-2 space-y-2 text-[15px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-latex font-bold text-slate-900 dark:text-slate-100">
                    Ph.D. Chemistry
                  </dt>
                  <dd className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums text-right">
                    HKUST · 2026
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-latex font-bold text-slate-900 dark:text-slate-100">
                    B.Sc. Chemistry
                  </dt>
                  <dd className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums text-right">
                    HKUST · 2022
                  </dd>
                </div>
              </dl>
              <p className="mt-1 font-sans text-xs text-slate-500 dark:text-slate-400">
                The Hong Kong University of Science and Technology
              </p>
            </div>

            <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
              <h3 className="font-sans text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Research Subjects
              </h3>
              <p className="mt-1.5 font-latex text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                {RESEARCH_SUBJECTS.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <h3 className="font-latex text-2xl font-bold text-slate-900 dark:text-slate-100">
                Selected Publication
              </h3>
              <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400 tabular-nums">
                  Organic Chemistry Frontiers · 2025
                </p>
                <p className="mt-2 font-latex text-[15.5px] leading-[1.68] text-slate-800 dark:text-slate-200 tabular-nums">
                  Zhu, J., Wang, Y.,{' '}
                  <span className="font-semibold text-slate-950 underline decoration-slate-300 underline-offset-2 dark:text-white dark:decoration-slate-600">
                    Rava, I.
                  </span>
                  , Chen, S., Zou, Z., Huang, Y., Lin, Z., &amp; Su, H. (2025). Unravelling the
                  evolution of nickel-catalyzed C-O bond activation with data-driven strategies.{' '}
                  <em className="italic">Organic Chemistry Frontiers</em>, 13(1), 182-193.
                </p>
                <a
                  href="https://doi.org/10.1039/d5qo00947b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-sans text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4 dark:text-blue-400 dark:hover:text-blue-300 tabular-nums"
                >
                  <span>Read paper</span>
                  <span className="font-mono font-normal text-slate-500 dark:text-slate-400">
                    (10.1039/d5qo00947b)
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-sans text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                Academic &amp; Teaching Overview
              </p>
              <dl className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                  <div>
                    <dt className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Olympiad Awards Mentored
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      1 Absolute · 4 Gold · 10 Silver · 14 Bronze
                    </dd>
                  </div>
                  <div className="flex shrink-0 items-baseline gap-2">
                    <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      29
                    </span>
                    {onNavigate && (
                      <a
                        href="#mentorship"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('mentorship');
                        }}
                        aria-label="View Olympiad record"
                        className="text-blue-700 hover:text-blue-800 dark:text-blue-400"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3">
                  <div>
                    <dt className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Learning Material Chapters
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      27 Chemistry · 16 Mathematical Methods
                    </dd>
                  </div>
                  <div className="flex shrink-0 items-baseline gap-2">
                    <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      43
                    </span>
                    {onNavigate && (
                      <a
                        href="#lectures"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('lectures');
                        }}
                        aria-label="Explore Learning Materials"
                        className="text-blue-700 hover:text-blue-800 dark:text-blue-400"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-4 py-3 last:pb-0">
                  <div>
                    <dt className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Interactive Chemistry Modules
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      15 Lab Simulations · 15 Theoretical Models
                    </dd>
                  </div>
                  <div className="flex shrink-0 items-baseline gap-2">
                    <span className="font-mono text-lg font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      30
                    </span>
                    {onNavigate && (
                      <a
                        href="#simulation"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('simulation');
                        }}
                        aria-label="Open Simulation"
                        className="text-blue-700 hover:text-blue-800 dark:text-blue-400"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </dl>
            </div>
          </div>

          <div id="experience" className="lg:col-span-7 scroll-mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-latex text-2xl font-bold text-slate-900 dark:text-slate-100">
                Teaching &amp; Olympiad Experience
              </h3>
              {onNavigate && (
                <a
                  href="#mentorship"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('mentorship');
                  }}
                  className="inline-flex items-center gap-1 font-sans text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4 dark:text-blue-400 dark:hover:text-blue-300 whitespace-nowrap shrink-0"
                >
                  Mentorship
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {EXPERIENCE.map((item) => (
                <div key={`${item.year}-${item.role}`} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-latex text-[16.5px] font-bold text-slate-900 dark:text-slate-100">
                      {item.role}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-400">
                    {item.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
