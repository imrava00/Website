import { useState } from 'react';
import { ArrowUpRight, ExternalLink, Mail, MapPin } from 'lucide-react';
import type { PageId } from '../App';
import { useLanguage } from '../utils/language';

const RESEARCH_SUBJECTS_EN = [
  'Organic Chemistry',
  'Organometallic Chemistry',
  'Structure and Bonding',
  'Reaction Mechanism',
  'Conceptual DFT',
];

const RESEARCH_SUBJECTS_ID = [
  'Kimia Organik',
  'Kimia Organologam',
  'Struktur dan Ikatan',
  'Mekanisme Reaksi',
  'DFT Konseptual',
];

interface ExperienceItem {
  roleEn: string;
  roleId: string;
  yearEn: string;
  yearId: string;
  summaryEn: string;
  summaryId: string;
}

const EXPERIENCE: ExperienceItem[] = [
  {
    roleEn: 'Operational Manager · Star Generation',
    roleId: 'Manajer Operasional · Star Generation',
    yearEn: 'Present',
    yearId: 'Sekarang',
    summaryEn:
      'Direct day-to-day institutional operations, academic scheduling, and cross-departmental coordination across teaching, competition, and student support teams at Star Generation. Manage instructional logistics, tutor allocation, and program workflows to ensure consistent delivery across regular enrichment classes and intensive academic tracks. Partner with academic leadership, tutors, and families to refine operational standards, streamline enrollment and communication processes, and sustain high instructional quality as programs expand.',
    summaryId:
      'Memimpin operasional harian lembaga, penjadwalan akademik, serta koordinasi lintas departemen antara tim pengajaran, kompetisi, dan dukungan siswa di Star Generation. Mengelola logistik pembelajaran, alokasi tutor, dan alur program untuk memastikan kualitas pengajaran yang konsisten di kelas reguler maupun program intensif. Bekerja sama dengan pimpinan akademik, tutor, dan orang tua untuk menyempurnakan standar operasional, memperlancar proses pendaftaran serta komunikasi, dan menjaga mutu pengajaran seiring berkembangnya program.',
  },
  {
    roleEn: 'Head of Competition Department · Star Generation',
    roleId: 'Kepala Departemen Kompetisi · Star Generation',
    yearEn: '2026',
    yearId: '2026',
    summaryEn:
      'Directed competition strategy, Olympiad curriculum architecture, and training roadmaps for the Competition Department at Star Generation, preparing students for national and international mathematics and science contests. Oversaw the design of progressive problem sets, diagnostic mock examinations, and targeted review sessions aligned with each competition syllabus. Coordinated tutors and mentors to track student progress, maintain teaching standards across cohorts, and guide students from foundational problem solving to medal-level performance.',
    summaryId:
      'Mengarahkan strategi kompetisi, perancangan kurikulum Olimpiade, dan peta jalan pembinaan di Departemen Kompetisi Star Generation guna mempersiapkan siswa menghadapi kompetisi matematika dan sains tingkat nasional maupun internasional. Mengawasi penyusunan kumpulan soal bertingkat, ujian simulasi diagnostik, dan sesi pembahasan terarah yang selaras dengan silabus masing-masing kompetisi. Mengoordinasikan para tutor dan mentor untuk memantau perkembangan siswa, menjaga standar pengajaran antar angkatan, dan membimbing siswa dari pemecahan masalah dasar hingga capaian medali.',
  },
  {
    roleEn: 'Mathematics Olympiad Tutor · Star Generation',
    roleId: 'Tutor Olimpiade Matematika · Star Generation',
    yearEn: '2025–Present',
    yearId: '2025–Sekarang',
    summaryEn:
      'Coach students in Olympiad mathematics through Star Generation, building strong analytical foundations across algebra, combinatorics, number theory, geometry, and non-routine problem solving. Design structured training modules, curated contest problem sets, and timed mock sessions tailored to the format and rigor of international mathematics competitions. Mentored students to medal-winning results, including 1 Absolute Winner and 1 Silver at SEAMO X 2026; 1 Gold, 4 Silver, and 8 Bronze at SEAMO 2026; and 1 Gold and 6 Bronze at AMO 2026.',
    summaryId:
      'Membimbing siswa dalam Olimpiade matematika melalui Star Generation dengan membangun fondasi analitis yang kuat pada aljabar, kombinatorika, teori bilangan, geometri, dan pemecahan masalah non-rutin. Menyusun modul pelatihan terstruktur, kumpulan soal kompetisi pilihan, serta latihan berwaktu yang disesuaikan dengan format dan tingkat kesulitan kompetisi matematika internasional. Membina siswa meraih berbagai prestasi, termasuk 1 Absolute Winner dan 1 Perak di SEAMO X 2026; 1 Emas, 4 Perak, dan 8 Perunggu di SEAMO 2026; serta 1 Emas dan 6 Perunggu di AMO 2026.',
  },
  {
    roleEn: 'Chemistry IB Tutor · Star Generation',
    roleId: 'Tutor Kimia IB · Star Generation',
    yearEn: '2023–Present',
    yearId: '2023–Sekarang',
    summaryEn:
      'Provide individualized and small-group tutoring for International Baccalaureate (IB) Diploma Programme Chemistry students across Standard Level (SL) and Higher Level (HL) through Star Generation. Strengthen conceptual mastery across physical, organic, and analytical chemistry through structured topic reviews, quantitative problem solving, and past-paper analysis. Support students with Internal Assessment (IA) planning and systematic exam strategies to build lasting understanding and assessment readiness.',
    summaryId:
      'Memberikan bimbingan individual maupun kelompok kecil untuk siswa International Baccalaureate (IB) Diploma Programme bidang Kimia pada jenjang Standard Level (SL) dan Higher Level (HL) melalui Star Generation. Memperkuat penguasaan konsep kimia fisik, organik, dan analitik melalui ulasan topik terstruktur, latihan soal kuantitatif, serta pembahasan soal ujian tahun sebelumnya. Mendampingi siswa dalam perencanaan Internal Assessment (IA) dan strategi ujian yang sistematis demi pemahaman mendalam dan kesiapan ujian.',
  },
  {
    roleEn: 'Education Counselor (Hong Kong-Based Universities) · Wardaya College',
    roleId: 'Konselor Pendidikan (Universitas di Hong Kong) · Wardaya College',
    yearEn: '2021',
    yearId: '2021',
    summaryEn:
      'Served as a specialist education counselor affiliated with Wardaya College, advising prospective students pursuing undergraduate admission to leading Hong Kong-based universities. Guided applicants through academic pathway planning, major selection, personal statement refinement, and interview preparation tailored to Hong Kong institutional standards. Coordinated with students and families throughout the application cycle to align academic profiles with competitive admissions expectations.',
    summaryId:
      'Bertugas sebagai konselor pendidikan spesialis yang berafiliasi dengan Wardaya College untuk mendampingi calon mahasiswa yang mendaftar ke universitas-universitas terkemuka di Hong Kong. Membimbing peserta dalam perencanaan jalur akademik, pemilihan jurusan, penyempurnaan esai pribadi, serta persiapan wawancara sesuai standar institusi pendidikan di Hong Kong. Berkoordinasi dengan siswa dan keluarga sepanjang siklus pendaftaran guna menyelaraskan profil akademik dengan persyaratan seleksi yang kompetitif.',
  },
  {
    roleEn: 'Singaporean A Level (H2) Mathematics & Chemistry Tutor · Wardaya College',
    roleId: 'Tutor Matematika & Kimia A-Level Singapura (H2) · Wardaya College',
    yearEn: '2021',
    yearId: '2021',
    summaryEn:
      'Taught in the Top University Class program at Wardaya College, preparing secondary students for Singapore-Cambridge GCE A-Level (H2) Mathematics and Chemistry as well as university entrance examinations. Developed comprehensive daily problem sets, structured lecture notes, and progressive mock tests aligned with Nanyang Technological University (NTU) and National University of Singapore (NUS) admission requirements. Mentored cohorts to sharpen analytical rigor, multi-step synthesis, and problem-solving speed under timed conditions.',
    summaryId:
      'Mengajar pada program Top University Class di Wardaya College untuk mempersiapkan siswa sekolah menengah menghadapi ujian Singapore-Cambridge GCE A-Level (H2) Matematika dan Kimia serta ujian masuk universitas. Menyusun kumpulan soal harian yang komprehensif, catatan kuliah terstruktur, dan ujian simulasi bertahap sesuai standar seleksi masuk Nanyang Technological University (NTU) dan National University of Singapore (NUS). Membimbing siswa mengasah ketajaman analisis, sintesis bertahap, dan kecepatan pemecahan masalah dalam batas waktu ujian.',
  },
  {
    roleEn: 'Head Coach, International Olympiad of Metropolises · DKI Jakarta & Indonesia',
    roleId: 'Pelatih Kepala, International Olympiad of Metropolises · DKI Jakarta & Indonesia',
    yearEn: '2019',
    yearId: '2019',
    summaryEn:
      'Served as Head Coach representing DKI Jakarta and Indonesia for the International Olympiad of Metropolises (IoM) in Moscow, Russia, leading specialized organic chemistry preparation for the competing delegation. Structured intensive training sessions covering mechanistic organic chemistry, multistep synthesis, and Olympiad-level theoretical analysis ahead of the competition. Guided students through final readiness and post-session debriefs, with both coached students earning medals (one Silver and one Bronze).',
    summaryId:
      'Bertugas sebagai Pelatih Kepala mewakili DKI Jakarta dan Indonesia pada International Olympiad of Metropolises (IoM) di Moskow, Rusia, dengan memimpin pembinaan khusus kimia organik bagi delegasi peserta. Menyusun sesi pelatihan intensif yang mencakup mekanisme kimia organik, sintesis multi-tahap, serta analisis teoretis tingkat Olimpiade menjelang kompetisi. Mendampingi siswa hingga kesiapan akhir dan evaluasi sesi, dengan kedua siswa binaan berhasil meraih medali (satu Perak dan satu Perunggu).',
  },
  {
    roleEn: 'OSN Kimia & IChO Chemistry Olympiad Tutor · SMAK 1 BPK Penabur',
    roleId: 'Tutor Olimpiade Kimia OSN & IChO · SMAK 1 BPK Penabur',
    yearEn: '2018–2020',
    yearId: '2018–2020',
    summaryEn:
      'Led chemistry Olympiad tutoring at SMAK 1 BPK Penabur, training high school students for the National Science Olympiad (OSN Kimia) and the International Chemistry Olympiad (IChO) selection pipeline. Designed structured training curricula spanning physical, inorganic, analytical, and organic chemistry alongside intensive problem-solving workshops and diagnostic assessments. Mentored students to national and international honors, including 2 Silver medals at OSN Kimia 2018, 1 Gold and 1 Silver at OSN Kimia 2019, and 1 Silver medal at IChO 2020.',
    summaryId:
      'Memimpin pembinaan Olimpiade kimia di SMAK 1 BPK Penabur dengan melatih siswa SMA untuk jalur seleksi Olimpiade Sains Nasional (OSN Kimia) dan International Chemistry Olympiad (IChO). Merancang kurikulum pelatihan terstruktur yang meliputi kimia fisik, anorganik, analitik, dan organik disertai lokakarya pemecahan soal intensif serta evaluasi diagnostik. Membina siswa meraih prestasi nasional dan internasional, termasuk 2 medali Perak di OSN Kimia 2018, 1 Emas dan 1 Perak di OSN Kimia 2019, serta 1 medali Perak di IChO 2020.',
  },
];

interface AboutCvSectionProps {
  onNavigate?: (page: PageId) => void;
}

export function AboutCvSection({ onNavigate }: AboutCvSectionProps) {
  const { isId, t } = useLanguage();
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
                  alt={t('Imanuel Rava working on chemistry research notes', 'Imanuel Rava mengerjakan catatan riset kimia')}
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
                {t('About & Curriculum Vitae', 'Tentang & Daftar Riwayat Hidup')}
              </p>
              <h2 className="mt-1 font-latex text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Imanuel Rava
              </h2>
              <div className="mt-2 space-y-0.5 font-sans text-sm font-medium text-slate-700 dark:text-slate-300">
                <p>{t('Operational Manager · Star Generation', 'Manajer Operasional · Star Generation')}</p>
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
                  {t('North Jakarta, Indonesia', 'Jakarta Utara, Indonesia')}
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5 lg:border-l lg:border-slate-200 dark:lg:border-slate-800 lg:pl-8">
            <div>
              <h3 className="font-sans text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                {t('Education', 'Pendidikan')}
              </h3>
              <dl className="mt-2 space-y-2 text-[15px]">
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-latex font-bold text-slate-900 dark:text-slate-100">
                    {t('Ph.D. Chemistry', 'Ph.D. Kimia')}
                  </dt>
                  <dd className="font-mono text-xs text-slate-600 dark:text-slate-400 tabular-nums text-right">
                    HKUST · 2026
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <dt className="font-latex font-bold text-slate-900 dark:text-slate-100">
                    {t('B.Sc. Chemistry', 'B.Sc. Kimia')}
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
                {t('Research Subjects', 'Bidang Riset')}
              </h3>
              <p className="mt-1.5 font-latex text-[15.5px] leading-relaxed text-slate-700 dark:text-slate-300">
                {(isId ? RESEARCH_SUBJECTS_ID : RESEARCH_SUBJECTS_EN).join(' · ')}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-6 lg:sticky lg:top-24 lg:col-span-5">
            <div>
              <h3 className="font-latex text-2xl font-bold text-slate-900 dark:text-slate-100">
                {t('Selected Publication', 'Publikasi Pilihan')}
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
                  <span>{t('Read paper', 'Baca makalah')}</span>
                  <span className="font-mono font-normal text-slate-500 dark:text-slate-400">
                    (10.1039/d5qo00947b)
                  </span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-sans text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
                {t('Academic & Teaching Overview', 'Ringkasan Akademik & Pengajaran')}
              </p>
              <dl className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                <div className="flex items-baseline justify-between gap-4 py-3 first:pt-0">
                  <div>
                    <dt className="font-sans text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {t('Olympiad Awards Mentored', 'Penghargaan Olimpiade Binaan')}
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      {t(
                        '1 Absolute · 4 Gold · 10 Silver · 14 Bronze',
                        '1 Absolute · 4 Emas · 10 Perak · 14 Perunggu'
                      )}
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
                        aria-label={t('View Olympiad record', 'Lihat rekam jejak Olimpiade')}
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
                      {t('Learning Material Chapters', 'Bab Materi Belajar')}
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      {t(
                        '27 Chemistry · 16 Mathematical Methods',
                        '27 Kimia · 16 Metode Matematika'
                      )}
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
                        aria-label={t('Explore Learning Materials', 'Jelajahi Materi Belajar')}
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
                      {t('Interactive Chemistry Modules', 'Modul Kimia Interaktif')}
                    </dt>
                    <dd className="mt-0.5 font-sans text-xs text-slate-500 dark:text-slate-400">
                      {t(
                        '15 Lab Simulations · 15 Theoretical Models',
                        '15 Simulasi Laboratorium · 15 Model Teoretis'
                      )}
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
                        aria-label={t('Open Simulation', 'Buka Simulasi')}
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
                {t('Teaching & Olympiad Experience', 'Pengalaman Mengajar & Olimpiade')}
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
                  {t('Mentorship', 'Bimbingan')}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            </div>
            <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200 dark:divide-slate-800 dark:border-slate-800">
              {EXPERIENCE.map((item) => (
                <div key={`${item.yearEn}-${item.roleEn}`} className="py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="font-latex text-[16.5px] font-bold text-slate-900 dark:text-slate-100">
                      {t(item.roleEn, item.roleId)}
                    </h4>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                      {t(item.yearEn, item.yearId)}
                    </span>
                  </div>
                  <p className="mt-1.5 font-latex text-[15.5px] leading-[1.68] text-slate-600 dark:text-slate-400">
                    {t(item.summaryEn, item.summaryId)}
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
