import { useState } from 'react';
import { ArrowUpRight, CalendarClock, ExternalLink, Mail, MapPin } from 'lucide-react';
import type { PageId } from '../App';

const RESEARCH_SUBJECTS = [
  'Organic Chemistry',
  'Organometallic Chemistry',
  'Structure and Bonding',
  'Reaction Mechanism',
  'Conceptual DFT',
];

const EXPERIENCE = [
  {
    role: 'Head of Competition Department · Star Generation',
    year: 'Present',
    summary:
      'Lead competition strategy, curriculum planning, and student Olympiad training within the Competition Department at Star Generation.',
  },
  {
    role: 'Mathematics & Chemistry Olympiad Tutor',
    year: '2025–Present',
    summary:
      'Mentor Olympiad students across international competitions: 1 Gold at IAChO 2025; 1 Absolute Winner and 1 Silver at SEAMO X 2026; 1 Gold, 4 Silver, and 8 Bronze at SEAMO 2026; and 1 Gold and 6 Bronze at AMO 2026.',
  },
  {
    role: 'Chemistry IB Tutor',
    year: '2023–Present',
    summary:
      'Provide individualized tutoring for International Baccalaureate (IB) Chemistry students, focusing on conceptual understanding and exam readiness across standard and higher-level courses.',
  },
  {
    role: 'Education Counselor (Hong Kong-Based Universities)',
    year: '2021',
    summary:
      'Worked with Wardaya Education Agency as a specialist counselor advising students applying to Hong Kong-based universities, supporting academic pathway selection and application preparation.',
  },
  {
    role: 'Singaporean A Level (H2) Mathematics & Chemistry Teacher',
    year: '2021',
    summary:
      'Engaged by Wardaya College as a Top University Class teacher. Developed comprehensive daily problem sets and tailored curricula for Nanyang Technological University (NTU) and National University of Singapore (NUS) entrance exam preparation.',
  },
  {
    role: 'Head Tutor, International Olympiad of Metropolises',
    year: '2019',
    summary:
      'Provided specialized organic chemistry tutoring for the International Olympiad in Metropolises (IoM) in Moscow, Russia. Both students secured medals (one silver and one bronze).',
  },
  {
    role: 'OSN Kimia & IChO Chemistry Olympiad Teacher',
    year: '2018–2020',
    summary:
      'Guided high school students for national and international chemistry competitions, achieving 2 Silver medals at OSN Kimia 2018, 1 Gold and 1 Silver at OSN Kimia 2019, and 1 Silver medal at IChO 2020.',
  },
];

interface AboutCvSectionProps {
  onNavigate?: (page: PageId) => void;
}

export function AboutCvSection({ onNavigate }: AboutCvSectionProps) {
  const [photoFailed, setPhotoFailed] = useState(false);

  return (
    <section id="research-cv" className="border-b border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Profile & Credentials Header */}
        <div className="grid grid-cols-1 gap-8 border-b border-slate-200 pb-10 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center lg:col-span-7">
            <div className="h-32 w-32 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-slate-900 sm:h-36 sm:w-36">
              {!photoFailed ? (
                <img
                  src="/src/assets/images/imanuel_rava_photo.png"
                  alt="Imanuel Rava working on chemistry research notes"
                  referrerPolicy="no-referrer"
                  onError={() => setPhotoFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-slate-100 text-sm font-semibold text-slate-700">
                  Imanuel Rava
                </div>
              )}
            </div>

            <div>
              <p className="text-sm font-medium text-blue-700">About &amp; Curriculum Vitae</p>
              <h2 className="mt-1 font-serif text-3xl font-semibold tracking-tight text-slate-900">
                Imanuel Rava
              </h2>
              <div className="mt-2 space-y-0.5 text-sm font-medium text-slate-700">
                <p>Head of Competition Department · Star Generation</p>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                <a
                  href="mailto:imanuelrava790@gmail.com"
                  className="inline-flex items-center gap-1.5 hover:text-blue-700 hover:underline hover:underline-offset-4 transition-colors"
                >
                  <Mail className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  imanuelrava790@gmail.com
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                  North Jakarta, Indonesia
                </span>
                {onNavigate && (
                  <a
                    href="#competitions"
                    onClick={(e) => {
                      e.preventDefault();
                      try {
                        window.sessionStorage.setItem('scrollToTarget', 'consultation-schedule');
                      } catch {
                        // Ignore storage access restrictions
                      }
                      onNavigate('competitions');
                      window.setTimeout(() => {
                        const target = document.getElementById('consultation-schedule');
                        if (target) {
                          try {
                            window.sessionStorage.removeItem('scrollToTarget');
                          } catch {
                            // Ignore storage access restrictions
                          }
                          target.scrollIntoView({ behavior: 'smooth' });
                        }
                      }, 80);
                    }}
                    className="inline-flex items-center gap-1.5 font-medium text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4 transition-colors"
                  >
                    <CalendarClock className="h-4 w-4" aria-hidden="true" />
                    Consultation Schedule
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Education & Research Focus */}
          <div className="space-y-4 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-8">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-slate-500">Education</h3>
              <dl className="mt-2 space-y-2 text-sm">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-semibold text-slate-900">Ph.D. Chemistry</dt>
                  <dd className="font-latex text-xs text-slate-600 tabular-nums text-right">
                    <span className="font-sans">HKUST ·</span> 2026
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-semibold text-slate-900">B.Sc. Chemistry</dt>
                  <dd className="font-latex text-xs text-slate-600 tabular-nums text-right">
                    <span className="font-sans">HKUST ·</span> 2022
                  </dd>
                </div>
              </dl>
              <p className="mt-1 text-xs text-slate-500">
                The Hong Kong University of Science and Technology
              </p>
            </div>

            <div className="border-t border-slate-100 pt-3">
              <h3 className="text-xs font-semibold tracking-wide text-slate-500">
                Research Subjects
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                {RESEARCH_SUBJECTS.join(' · ')}
              </p>
            </div>
          </div>
        </div>

        {/* Publication & Teaching Experience Split */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Selected Publication */}
          <div className="lg:col-span-5">
            <h3 className="font-serif text-xl font-semibold text-slate-900">
              Selected Publication
            </h3>
            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5">
              <p className="text-xs font-medium text-slate-500">
                Organic Chemistry Frontiers · <span className="font-latex">2025</span>
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-800">
                Zhu, J., Wang, Y.,{' '}
                <span className="font-semibold text-slate-950 underline decoration-slate-300 underline-offset-2">
                  Rava, I.
                </span>
                , Chen, S., Zou, Z., Huang, Y., Lin, Z., &amp; Su, H. (
                <span className="font-latex">2025</span>). Unravelling the evolution of
                nickel-catalyzed C-O bond activation with data-driven strategies.{' '}
                <em className="italic">Organic Chemistry Frontiers</em>,{' '}
                <span className="font-latex">13(1), 182–193</span>.
              </p>
              <a
                href="https://doi.org/10.1039/d5qo00947b"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4"
              >
                Read paper (DOI: <span className="font-latex">10.1039/d5qo00947b</span>)
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Teaching & Olympiad Experience */}
          <div id="experience" className="lg:col-span-7 scroll-mt-20">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="font-serif text-xl font-semibold text-slate-900">
                Teaching &amp; Olympiad Experience
              </h3>
              {onNavigate && (
                <a
                  href="#competitions"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('competitions');
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0"
                >
                  Mentorship
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
              {EXPERIENCE.map((item) => (
                <div key={`${item.year}-${item.role}`} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-sm font-semibold text-slate-900">{item.role}</h4>
                    <span className="font-latex text-xs text-slate-500 tabular-nums">
                      {item.year}
                    </span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
