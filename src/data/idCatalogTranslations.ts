import type { ChemistryToolId } from './chemistryCurriculum';

export interface ChapterIdTranslation {
  title: string;
  learningFocus: string;
}

export interface ToolIdTranslation {
  sublabel: string;
  title: string;
  scopeMeta: string;
  description: string;
  ctaLabel: string;
}

export const SIMULATION_CHAPTERS_ID: Record<string, ChapterIdTranslation> = {
  'lab-ch1': {
    title: 'Penemuan Atom & Partikel Subatomik',
    learningFocus:
      'Pembelokan berkas elektron, hamburan inti, dan percobaan tetes minyak mengenai muatan serta massa partikel subatomik.',
  },
  'lab-ch2': {
    title: 'Spektroskopi Atom & Optik',
    learningFocus:
      'Garis emisi atom, dispersi prisma, dan spektroskopi serapan UV-Vis kuantitatif.',
  },
  'lab-ch3': {
    title: 'Analisis Volumetrik & Pemisahan Fasa',
    learningFocus:
      'Titrasi volumetrik asam-basa, distilasi fraksional, dan kromatografi kolom.',
  },
  'lab-ch4': {
    title: 'Gas, Termokimia & Kinetika',
    learningFocus:
      'Hukum kompresi gas, pengukuran entalpi kalorimetri, dan kinetika reaksi Arrhenius.',
  },
  'lab-ch5': {
    title: 'Elektrokimia & Hukum Faraday',
    learningFocus:
      'Potensial sel galvanik Nernst, hasil elektrolisis Faraday, dan voltametri siklik.',
  },
  'theory-ch1': {
    title: 'Periodisitas & Stoikiometri',
    learningFocus:
      'Tren periodik pada 118 unsur, perisaian Slater $Z_{\\mathrm{eff}}$, dan penyetaraan reaksi berbasis matriks.',
  },
  'theory-ch2': {
    title: 'Mekanika Kuantum & Spektroskopi',
    learningFocus:
      'Kuantisasi keadaan terikat, orbital atom hidrogen 3D, dan vibrasi anharmonik Morse.',
  },
  'theory-ch3': {
    title: 'Struktur Molekul & Ikatan Kimia',
    learningFocus:
      'Geometri VSEPR 3D, diagram LCAO-MO diatomik, dan orbital $\\pi$ terkonjugasi Hückel.',
  },
  'theory-ch4': {
    title: 'Kimia Koordinasi & Reaktivitas',
    learningFocus:
      'Pemisahan medan kristal, deskriptor reaktivitas HSAB, dan ikatan balik $\\pi$ logam-alkena.',
  },
  'theory-ch5': {
    title: 'Termodinamika & Kesetimbangan Ionik',
    learningFocus:
      'Lanskap energi bebas Gibbs, spesiasi asam poliprotik, dan kesetimbangan $E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$.',
  },
};

export const SIMULATION_TOOLS_ID: Record<ChemistryToolId, ToolIdTranslation> = {
  'cathode-ray': {
    sublabel: 'Perangkat Dasar',
    title: 'Percobaan Sinar Katoda',
    scopeMeta: 'J.J. Thomson (1897) · Medan $E$ & $B$ · $e/m_e$',
    description:
      'Belokkan berkas elektron dengan medan $E$ dan $B$ saling tegak lurus untuk mengukur rasio muatan terhadap massa elektron $e/m_e$.',
    ctaLabel: 'Buka Tabung Sinar Katoda',
  },
  'gold-foil': {
    sublabel: 'Perangkat Dasar',
    title: 'Percobaan Lempeng Emas',
    scopeMeta: 'Rutherford (1909) · Hamburan $\\alpha$ · Inti Atom',
    description:
      'Bandingkan hamburan $\\alpha$ Thomson dan Rutherford pada lempeng logam dengan lintasan langsung dan hitungan hamburan balik.',
    ctaLabel: 'Buka Percobaan Lempeng Emas',
  },
  'oil-drop': {
    sublabel: 'Perangkat Dasar',
    title: 'Percobaan Tetes Minyak',
    scopeMeta: 'Millikan (1909) · Hukum Stokes · Muatan Terkuantisasi $e$',
    description:
      'Ukur massa tetes minyak dari kecepatan terminal dan seimbangkan tegangan listrik untuk menentukan muatan elementer $e$.',
    ctaLabel: 'Buka Percobaan Tetes Minyak',
  },
  'flame-test': {
    sublabel: 'Spektroskopi Atom',
    title: 'Uji Nyala & Spektroskop Emisi',
    scopeMeta: 'Pembakar Bunsen · Filter Kobalt · Spektrum Garis NIST',
    description:
      'Eksitasikan garam klorida logam dalam nyala Bunsen 3D, aktifkan filter kobalt, dan amati garis emisi atom.',
    ctaLabel: 'Buka Lab Uji Nyala',
  },
  spectrophotometry: {
    sublabel: 'Spektroskopi Optik',
    title: 'Spektrofotometri UV-Vis',
    scopeMeta: 'Monokromator · Kuvet Kuarsa · Beer-Lambert',
    description:
      'Pindai panjang gelombang tampak $\\lambda$ melalui monokromator 3D dan susun kurva kalibrasi absorbansi Beer-Lambert.',
    ctaLabel: 'Buka Spektrofotometer',
  },
  'rydberg-spectroscopy': {
    sublabel: 'Goniometer Prisma · Rydberg',
    title: 'Goniometer Prisma & Spektroskopi Rydberg',
    scopeMeta: 'Lampu Geissler · Dispersi Cauchy · Pergeseran $\\mathrm{H/D}$',
    description:
      'Uraikan garis lucutan gas melalui prisma kaca $60^\\circ$, ukur deviasi $\\delta(\\lambda)$, dan tentukan konstanta $R_\\infty$.',
    ctaLabel: 'Buka Goniometer Prisma',
  },
  titration: {
    sublabel: 'Meja Volumetrik',
    title: 'Simulasi Titrasi',
    scopeMeta: 'Buret 3D · Kurva $\\mathrm{pH}$ Eksak · Indikator',
    description:
      'Teteskan titran dari buret 3D lengkap dengan pembacaan $\\mathrm{pH}$ langsung, perubahan warna indikator, dan kurva titik ekivalen.',
    ctaLabel: 'Buka Simulasi Titrasi',
  },
  'distillation-lab': {
    sublabel: 'Pemisahan Fasa & VLE',
    title: 'Distilasi Fraksional & Vakum',
    scopeMeta: 'Kolom Vigreux · Antoine VLE · Azeotrop',
    description:
      'Pisahkan campuran biner dalam kolom Vigreux lengkap dengan diagram fasa $T\\text{-}x\\text{-}y$ langsung dan pelacakan distilat.',
    ctaLabel: 'Buka Lab Distilasi',
  },
  'chromatography-lab': {
    sublabel: 'Kromatografi · Elusi',
    title: 'Kromatografi Kolom & Pemisahan $R_f$',
    scopeMeta: 'Kolom Silika · KLT $R_f$ · Van Deemter $N = L/H$',
    description:
      'Elusi pita analit melalui kolom silika 3D yang tersinkronisasi dengan pelat KLT $R_f$ dan puncak elusi UV.',
    ctaLabel: 'Buka Lab Kromatografi',
  },
  'gas-laws': {
    sublabel: 'Teori Kinetik Gas',
    title: 'Hukum Gas & Kompresi Piston',
    scopeMeta: 'Piston 3D · Manometer Bourdon · Ideal vs. Van der Waals',
    description:
      'Kompresi dan panaskan gas dalam silinder piston 3D dengan tumbukan molekul, tekanan ukur, dan isoterm $P\\text{–}V$.',
    ctaLabel: 'Buka Lab Hukum Gas',
  },
  calorimetry: {
    sublabel: 'Meja Termokimia',
    title: 'Kalorimetri & Entalpi',
    scopeMeta: 'Bejana Terisolasi · Termistor · $\\Delta H_{\\mathrm{rxn}}$',
    description:
      'Jalankan reaksi eksotermik dan endotermik dalam kalorimeter 3D untuk merekam termogram dan menghitung $\\Delta H_{\\mathrm{rxn}}$.',
    ctaLabel: 'Buka Kalorimeter',
  },
  'kinetics-lab': {
    sublabel: 'Dinamika Reaksi',
    title: 'Kinetika Kimia & Reaksi Jam Iodin',
    scopeMeta: 'Penangas Termostat · Spuit Gas · Kurva Arrhenius $E_a$',
    description:
      'Ukur waktu reaksi jam dan evolusi gas dalam reaktor 3D untuk menyusun plot Arrhenius dan menghitung $E_a$.',
    ctaLabel: 'Buka Lab Kinetika',
  },
  'galvanic-cell': {
    sublabel: 'Elektrokimia · Galvanik',
    title: 'Sel Galvanik & Potensiometer Nernst',
    scopeMeta: 'Setengah Sel · Jembatan Garam · Persamaan Nernst',
    description:
      'Rangkai setengah sel logam dengan jembatan garam $\\mathrm{KNO_3}$ untuk mengamati aliran ion dan potensial sel Nernst.',
    ctaLabel: 'Buka Sel Galvanik',
  },
  'electrolysis-lab': {
    sublabel: 'Elektrokimia · Hukum Faraday',
    title: 'Elektrolisis & Perangkat Faraday',
    scopeMeta: 'Tabung Hofmann · Elektroplating · $Q = It$',
    description:
      'Jalankan elektrolisis larutan dengan catu daya DC untuk menghitung pelapisan logam dan hasil gas melalui hukum Faraday.',
    ctaLabel: 'Buka Lab Elektrolisis',
  },
  'cyclic-voltammetry': {
    sublabel: 'Elektrokimia · Voltametri',
    title: 'Potensiostat 3-Elektroda & Voltametri Siklik',
    scopeMeta: 'Sel $\\mathrm{WE/CE/RE}$ · Randles-Ševčík · Butler-Volmer $k^0$',
    description:
      'Pindai potensial pada sel tiga elektroda 3D untuk mengamati lapisan difusi, $\\Delta E_p$, dan puncak Randles-Ševčík.',
    ctaLabel: 'Buka Lab Voltametri',
  },
  'periodic-table': {
    sublabel: 'Matriks Referensi',
    title: 'Tabel Periodik Unsur',
    scopeMeta: '118 Unsur · Kulit Bohr · Tren Periodik',
    description:
      'Jelajahi konfigurasi elektron, jari-jari atom, energi ionisasi, dan tren elektronegativitas pada 118 unsur.',
    ctaLabel: 'Buka Tabel Periodik',
  },
  'equation-balancer': {
    sublabel: 'Stoikiometri',
    title: 'Penyetara Persamaan Reaksi Kimia',
    scopeMeta: 'Matriks $A$ · Animasi RREF · Kernel Ruang Nol',
    description:
      'Setarakan persamaan molekuler dan ionik dengan mereduksi matriks atom serta muatan ke bentuk RREF rasional eksak.',
    ctaLabel: 'Buka Penyetara Reaksi',
  },
  'slater-shielding': {
    sublabel: 'Perisaian & Periodisitas',
    title: 'Aturan Slater & Periodisitas $Z_{\\mathrm{eff}}$',
    scopeMeta: '$Z_{\\mathrm{eff}} = Z - \\sigma$ · Lompatan Inti · Radial $P(r)$',
    description:
      'Hitung konstanta perisaian Slater $\\sigma$ dan $Z_{\\mathrm{eff}}$ pada unsur, ion, serta distribusi probabilitas radial.',
    ctaLabel: 'Buka Eksplorer Slater',
  },
  'particle-box': {
    sublabel: 'Mekanika Kuantum',
    title: 'Partikel dalam Kotak & FEMO Poliena',
    scopeMeta: '$E_n \\propto n^2/L^2$ · Penerowongan Terbatas · $\\lambda_{\\max}$',
    description:
      'Bandingkan keadaan eigen sumur potensial tak hingga dan terbatas, penerowongan kuantum, serta celah $\\mathrm{HOMO} \\to \\mathrm{LUMO}$ poliena.',
    ctaLabel: 'Buka Sumur Kuantum',
  },
  'atomic-orbitals': {
    sublabel: 'Fungsi Gelombang Kuantum',
    title: 'Orbital Atom Hidrogenik',
    scopeMeta: '$n = 1\\text{–}4$ · Isopermukaan 3D · Penetrasi Radial',
    description:
      'Visualisasikan fungsi gelombang hidrogenik 3D $\\psi_{nlm}$, penampang bidang datar, dan simpul probabilitas radial.',
    ctaLabel: 'Buka Orbital Atom',
  },
  'morse-oscillator': {
    sublabel: 'Spektroskopi Vibrasional',
    title: 'Potensial Morse & Osilator Anharmonik',
    scopeMeta: 'Sumur Anharmonik · Fungsi Eigen $\\psi_v$ · Pergeseran Isotop',
    description:
      'Bandingkan parabola harmonik dengan potensial Morse, fungsi eigen analitik $\\psi_v$, dan pergeseran isotop.',
    ctaLabel: 'Buka Osilator Morse',
  },
  'molecular-geometry': {
    sublabel: 'VSEPR & Kepolaran',
    title: 'Eksplorer Geometri Molekul & Dipol',
    scopeMeta: '$\\mathrm{AX_2}$ hingga $\\mathrm{AX_6}$ · Dipol 3D · Elemen Simetri',
    description:
      'Manipulasi geometri VSEPR 3D, vektor dipol ikatan serta dipol total $\\vec{\\mu}$, dan elemen simetri grup titik.',
    ctaLabel: 'Buka Geometri Molekul',
  },
  'molecular-orbitals': {
    sublabel: 'Teori LCAO-MO',
    title: 'Orbital Molekul Diatomik',
    scopeMeta: '$\\mathrm{H_2}$ hingga $\\mathrm{Ne_2}$ · $\\mathrm{CO},\\;\\mathrm{NO},\\;\\mathrm{CN}$ · Keadaan Redoks',
    description:
      'Pelajari pencampuran orbital $2s\\text{–}2p$, diagram korelasi energi MO, cuping 3D, dan orde ikatan redoks.',
    ctaLabel: 'Buka Orbital Molekul',
  },
  'huckel-mo': {
    sublabel: 'Sistem $\\pi$ Terkonjugasi',
    title: 'Eksplorer Orbital Molekul Hückel',
    scopeMeta: 'Lingkaran Frost · $\\mathrm{DE}_\\pi$ · Coulson $p_{rs},\\;q_r$',
    description:
      'Diagonalisasi Hamiltonian $\\pi$ terkonjugasi untuk lingkaran Frost, cuping $p_z$, orde ikatan, dan aromatisitas $4n+2$.',
    ctaLabel: 'Buka MO Hückel',
  },
  'crystal-field': {
    sublabel: 'Kimia Koordinasi',
    title: 'Eksplorer Pemisahan Medan Kristal & Keadaan Spin',
    scopeMeta: '$d^1\\text{–}d^9$ · Spin Tinggi/Rendah · $\\mathrm{CFSE}$ & $\\mu_{\\mathrm{eff}}$',
    description:
      'Analisis pemisahan orbital $d$ pada berbagai geometri koordinasi, keadaan spin, momen magnetik, dan warna transisi $d\\text{–}d$.',
    ctaLabel: 'Buka Eksplorer Medan Kristal',
  },
  hsab: {
    sublabel: 'Reaktivitas & Deskriptor',
    title: 'Asam dan Basa Keras-Lunak (HSAB)',
    scopeMeta: 'Parr-Pearson $\\eta/S$ · Klopman-Salem · Kompetisi',
    description:
      'Evaluasi pasangan asam-basa Lewis berdasarkan kekerasan kimia $\\eta$, elektronegativitas $\\chi$, dan orbital terdepan.',
    ctaLabel: 'Buka Penganalisis HSAB',
  },
  'dewar-chatt-duncanson': {
    sublabel: 'Ikatan Organologam',
    title: 'Model Dewar-Chatt-Duncanson ($\\eta^2$-Alkena)',
    scopeMeta: 'Donasi $\\pi \\to d_\\sigma$ · Ikatan Balik $d_\\pi \\to \\pi^*$ · Orbital 3D',
    description:
      'Amati donasi $\\sigma$ alkena dan ikatan balik $d_\\pi \\to \\pi^*$ dalam 3D bersama interaksi orbital HSAB.',
    ctaLabel: 'Buka Model DCD',
  },
  'thermodynamics-phase': {
    sublabel: 'Termodinamika Kimia',
    title: 'Energi Bebas Gibbs & Sumur Kesetimbangan',
    scopeMeta: 'Perpotongan $\\Delta G^\\circ(T)$ · Van’t Hoff $K_{\\mathrm{eq}}$ · Kemajuan $\\xi$',
    description:
      'Jelajahi perubahan tanda $\\Delta G^\\circ(T)$ akibat suhu, konstanta van’t Hoff $K_{\\mathrm{eq}}$, dan sumur energi Gibbs.',
    ctaLabel: 'Buka Eksplorer Termodinamika',
  },
  'speciation-equilibria': {
    sublabel: 'Kesetimbangan Ionik',
    title: 'Spesiasi Poliprotik & Diagram Bjerrum',
    scopeMeta: '$\\alpha_k(\\mathrm{pH})$ · Plot Log Sillén · Kapasitas Penyangga $\\beta$',
    description:
      'Telusuri fraksi protonasi poliprotik $\\alpha_k(\\mathrm{pH})$, plot logaritmik Sillén, dan kapasitas penyangga $\\beta$.',
    ctaLabel: 'Buka Eksplorer Spesiasi',
  },
  'pourbaix-diagram': {
    sublabel: 'Kesetimbangan Elektrokimia',
    title: 'Diagram Pourbaix & Lanskap Stabilitas 3D',
    scopeMeta: '$E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$ · Permukaan $\\Phi$ 3D · Pasivasi',
    description:
      'Petakan domain imunitas, pasivasi, dan korosi $E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$ dengan permukaan potensial agung 3D.',
    ctaLabel: 'Buka Eksplorer Pourbaix',
  },
};

export const CHEM_CHAPTER_TITLES_ID: Record<number, string> = {
  1: 'Materi: Sifat dan Pengukurannya',
  2: 'Atom dan Teori Atom',
  3: 'Senyawa Kimia',
  4: 'Reaksi Kimia',
  5: 'Pengantar Reaksi dalam Larutan Berair',
  6: 'Gas',
  7: 'Termokimia',
  8: 'Elektron dalam Atom',
  9: 'Tabel Periodik dan Beberapa Sifat Atom',
  10: 'Ikatan Kimia I: Konsep Dasar',
  11: 'Ikatan Kimia II: Teori Ikatan Valensi dan Orbital Molekul',
  12: 'Gaya Antarmolekul: Cairan dan Padatan',
  13: 'Perubahan Spontan: Entropi dan Energi Gibbs',
  14: 'Larutan dan Sifat Fisiknya',
  15: 'Prinsip Kesetimbangan Kimia',
  16: 'Asam dan Basa',
  17: 'Aspek Lanjutan Kesetimbangan Asam-Basa',
  18: 'Kesetimbangan Kelarutan dan Ion Kompleks',
  19: 'Elektrokimia',
  20: 'Kinetika Kimia',
  21: 'Kimia Unsur Golongan Utama I: Golongan 1, 2, 13, dan 14',
  22: 'Kimia Unsur Golongan Utama II: Golongan 18, 17, 16, 15, dan Hidrogen',
  23: 'Unsur-Unsur Transisi',
  24: 'Ion Kompleks dan Senyawa Koordinasi',
  25: 'Kimia Inti',
  26: 'Struktur Senyawa Organik',
  27: 'Reaksi Senyawa Organik',
};

export const MATH_CHAPTER_TITLES_ID: Record<number, string> = {
  1: 'Deret Tak Hingga dan Deret Pangkat',
  2: 'Bilangan Kompleks',
  3: 'Aljabar Linear',
  4: 'Kalkulus Dasar',
  5: 'Diferensiasi Parsial',
  6: 'Integral Lipat',
  7: 'Analisis Vektor',
  8: 'Deret dan Transformasi Fourier',
  9: 'Persamaan Diferensial Biasa',
  10: 'Kalkulus Variasi',
  11: 'Analisis Tensor',
  12: 'Fungsi-Fungsi Khusus',
  13: 'Solusi Deret Persamaan Diferensial',
  14: 'Persamaan Diferensial Parsial',
  15: 'Fungsi Variabel Kompleks',
  16: 'Probabilitas, Mekanika Statistik, dan Analisis Galat',
};

export function translateDifficultyLabel(difficulty: string, isId: boolean): string {
  if (!isId) return difficulty;
  switch (difficulty) {
    case 'Introductory':
      return 'Pengantar';
    case 'Intermediate':
      return 'Menengah';
    case 'Olympiad':
      return 'Olimpiade';
    case 'Research':
      return 'Riset';
    case 'Foundational':
      return 'Dasar';
    case 'Standard':
      return 'Standar';
    case 'Derivation':
      return 'Penurunan Rumus';
    default:
      return difficulty;
  }
}
