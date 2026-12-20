import type { PageId } from '../App';

export type ChemistryToolId = Exclude<
  PageId,
  | 'about'
  | 'mentorship'
  | 'problem-sets'
  | 'lectures'
  | 'math-lectures'
  | 'chemistry-lectures'
  | 'admin'
  | 'chemistry-tools'
>;
export type ToolCategory = 'lab' | 'theoretical';

export interface ChapterDefinition {
  id: string;
  category: ToolCategory;
  chapterNumber: number;
  title: string;
  learningFocus: string;
}

export interface ToolEntry {
  id: ChemistryToolId;
  category: ToolCategory;
  chapterId: string;
  sublabel: string;
  title: string;
  scopeMeta: string;
  description: string;
  ctaLabel: string;
}

export interface EnrichedToolEntry extends ToolEntry {
  moduleNumber: number;
  moduleCode: string;
  chapterNumber: number;
  chapterTitle: string;
  chapterLearningFocus: string;
}

export const LAB_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'lab-ch1',
    category: 'lab',
    chapterNumber: 1,
    title: 'Atomic Discovery & Subatomic Particles',
    learningFocus:
      'Beam deflection, nuclear scattering, and oil-drop experiments on subatomic charge and mass.',
  },
  {
    id: 'lab-ch2',
    category: 'lab',
    chapterNumber: 2,
    title: 'Atomic & Optical Spectroscopy',
    learningFocus:
      'Atomic emission lines, prism dispersion, and quantitative UV-Vis absorption spectroscopy.',
  },
  {
    id: 'lab-ch3',
    category: 'lab',
    chapterNumber: 3,
    title: 'Volumetric Analysis & Phase Separation',
    learningFocus:
      'Acid–base volumetric titration, fractional distillation, and column chromatography.',
  },
  {
    id: 'lab-ch4',
    category: 'lab',
    chapterNumber: 4,
    title: 'Gases, Thermochemistry & Kinetics',
    learningFocus:
      'Gas compression laws, calorimetric enthalpy measurement, and Arrhenius reaction kinetics.',
  },
  {
    id: 'lab-ch5',
    category: 'lab',
    chapterNumber: 5,
    title: 'Electrochemistry & Faraday’s Law',
    learningFocus:
      'Nernst galvanic potentials, Faraday electrolysis yields, and cyclic voltammetry.',
  },
];

export const THEORETICAL_CHAPTERS: ChapterDefinition[] = [
  {
    id: 'theory-ch1',
    category: 'theoretical',
    chapterNumber: 1,
    title: 'Periodicity & Stoichiometry',
    learningFocus:
      'Periodic trends across 118 elements, Slater screening $Z_{\\mathrm{eff}}$, and matrix balancing.',
  },
  {
    id: 'theory-ch2',
    category: 'theoretical',
    chapterNumber: 2,
    title: 'Quantum Mechanics & Spectroscopy',
    learningFocus:
      'Bound-state quantization, 3D hydrogenic orbitals, and anharmonic Morse vibrations.',
  },
  {
    id: 'theory-ch3',
    category: 'theoretical',
    chapterNumber: 3,
    title: 'Molecular Structure & Chemical Bonding',
    learningFocus:
      '3D VSEPR geometry, diatomic LCAO-MO diagrams, and conjugated Hückel $\\pi$ orbitals.',
  },
  {
    id: 'theory-ch4',
    category: 'theoretical',
    chapterNumber: 4,
    title: 'Coordination Chemistry & Reactivity',
    learningFocus:
      'Crystal field splitting, HSAB reactivity descriptors, and metal–alkene $\\pi$-backbonding.',
  },
  {
    id: 'theory-ch5',
    category: 'theoretical',
    chapterNumber: 5,
    title: 'Thermodynamics & Ionic Equilibria',
    learningFocus:
      'Gibbs free energy landscapes, polyprotic acid speciation, and $E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$ equilibria.',
  },
];

export const ALL_CHAPTERS: ChapterDefinition[] = [...LAB_CHAPTERS, ...THEORETICAL_CHAPTERS];

const RAW_LAB_TOOLS: ToolEntry[] = [
  {
    id: 'cathode-ray',
    category: 'lab',
    chapterId: 'lab-ch1',
    sublabel: 'Foundational Apparatus',
    title: 'Cathode Ray Experiment',
    scopeMeta: 'J.J. Thomson (1897) · $E$ & $B$ Fields · $e/m_e$',
    description:
      'Deflect an electron beam with crossed $E$ and $B$ fields to measure the electron charge-to-mass ratio $e/m_e$.',
    ctaLabel: 'Open Cathode Ray Tube',
  },
  {
    id: 'gold-foil',
    category: 'lab',
    chapterId: 'lab-ch1',
    sublabel: 'Foundational Apparatus',
    title: 'Gold Foil Experiment',
    scopeMeta: 'Rutherford (1909) · $\\alpha$-Scattering · Nucleus',
    description:
      'Compare Thomson and Rutherford $\\alpha$-scattering across metal foils with live trajectories and backscatter counts.',
    ctaLabel: 'Open Gold Foil Experiment',
  },
  {
    id: 'oil-drop',
    category: 'lab',
    chapterId: 'lab-ch1',
    sublabel: 'Foundational Apparatus',
    title: 'Oil Drop Experiment',
    scopeMeta: 'Millikan (1909) · Stokes Law · Quantized $e$',
    description:
      'Measure droplet mass from terminal velocity and balance electric voltage to extract the elementary charge $e$.',
    ctaLabel: 'Open Oil Drop Experiment',
  },
  {
    id: 'flame-test',
    category: 'lab',
    chapterId: 'lab-ch2',
    sublabel: 'Atomic Spectroscopy',
    title: 'Flame Test & Emission Spectroscope',
    scopeMeta: 'Bunsen Burner · Cobalt Filter · NIST Line Spectrum',
    description:
      'Excite metal chloride salts in a 3D Bunsen flame, toggle a cobalt filter, and inspect atomic emission lines.',
    ctaLabel: 'Open Flame Test Lab',
  },
  {
    id: 'spectrophotometry',
    category: 'lab',
    chapterId: 'lab-ch2',
    sublabel: 'Optical Spectroscopy',
    title: 'UV-Vis Spectrophotometry',
    scopeMeta: 'Monochromator · Quartz Cuvette · Beer-Lambert',
    description:
      'Scan visible wavelengths $\\lambda$ through a 3D monochromator and fit Beer–Lambert absorbance calibration curves.',
    ctaLabel: 'Open Spectrophotometer',
  },
  {
    id: 'rydberg-spectroscopy',
    category: 'lab',
    chapterId: 'lab-ch2',
    sublabel: 'Prism Goniometer · Rydberg',
    title: 'Prism Goniometer & Rydberg Spectroscopy',
    scopeMeta: 'Geissler Lamp · Cauchy Dispersion · $\\mathrm{H/D}$ Shift',
    description:
      'Disperse discharge lines through a $60^\\circ$ glass prism, measure deviation $\\delta(\\lambda)$, and extract $R_\\infty$.',
    ctaLabel: 'Open Prism Goniometer',
  },
  {
    id: 'titration',
    category: 'lab',
    chapterId: 'lab-ch3',
    sublabel: 'Volumetric Bench',
    title: 'Titration Tools',
    scopeMeta: '3D Burette · Exact $\\mathrm{pH}$ Curve · Indicators',
    description:
      'Dispense titrant from a 3D burette with live $\\mathrm{pH}$ readouts, indicator shifts, and equivalence curves.',
    ctaLabel: 'Open Titration Tools',
  },
  {
    id: 'distillation-lab',
    category: 'lab',
    chapterId: 'lab-ch3',
    sublabel: 'Phase Separation & VLE',
    title: 'Fractional & Vacuum Distillation',
    scopeMeta: 'Vigreux Column · Antoine VLE · Azeotrope',
    description:
      'Separate binary mixtures in a Vigreux column with live $T\\text{-}x\\text{-}y$ phase diagrams and distillate tracking.',
    ctaLabel: 'Open Distillation Lab',
  },
  {
    id: 'chromatography-lab',
    category: 'lab',
    chapterId: 'lab-ch3',
    sublabel: 'Chromatography · Elution',
    title: 'Column Chromatography & $R_f$ Separation',
    scopeMeta: 'Silica Column · TLC $R_f$ · Van Deemter $N = L/H$',
    description:
      'Elute analyte bands through a 3D silica column with synchronized TLC $R_f$ plates and UV elution peaks.',
    ctaLabel: 'Open Chromatography Lab',
  },
  {
    id: 'gas-laws',
    category: 'lab',
    chapterId: 'lab-ch4',
    sublabel: 'Kinetic Molecular Theory',
    title: 'Gas Laws & Piston Compression',
    scopeMeta: '3D Piston · Bourdon Gauge · Ideal vs. Van der Waals',
    description:
      'Compress and heat gases in a 3D piston cylinder with molecular collisions, gauge pressure, and $P\\text{–}V$ isotherms.',
    ctaLabel: 'Open Gas Laws Lab',
  },
  {
    id: 'calorimetry',
    category: 'lab',
    chapterId: 'lab-ch4',
    sublabel: 'Thermochemistry Bench',
    title: 'Calorimetry & Enthalpy',
    scopeMeta: 'Insulated Vessel · Thermistor · $\\Delta H_{\\mathrm{rxn}}$',
    description:
      'Run exothermic and endothermic reactions in a 3D calorimeter to record thermograms and extract $\\Delta H_{\\mathrm{rxn}}$.',
    ctaLabel: 'Open Calorimeter',
  },
  {
    id: 'kinetics-lab',
    category: 'lab',
    chapterId: 'lab-ch4',
    sublabel: 'Reaction Dynamics',
    title: 'Chemical Kinetics & Iodine Clock',
    scopeMeta: 'Thermostat Bath · Gas Syringe · Arrhenius $E_a$ Fit',
    description:
      'Time clock reactions and gas evolution in a 3D reactor to construct Arrhenius plots and extract $E_a$.',
    ctaLabel: 'Open Kinetics Lab',
  },
  {
    id: 'galvanic-cell',
    category: 'lab',
    chapterId: 'lab-ch5',
    sublabel: 'Electrochemistry · Galvanic',
    title: 'Galvanic Cell & Nernst Potentiometer',
    scopeMeta: 'Half-Cells · Salt Bridge · Nernst Equation',
    description:
      'Assemble metal half-cells with a $\\mathrm{KNO_3}$ salt bridge to observe ion flow and Nernst cell potentials.',
    ctaLabel: 'Open Galvanic Cell',
  },
  {
    id: 'electrolysis-lab',
    category: 'lab',
    chapterId: 'lab-ch5',
    sublabel: 'Electrochemistry · Faraday’s Law',
    title: 'Electrolysis & Faraday Apparatus',
    scopeMeta: 'Hofmann Tubes · Electroplating · $Q = It$',
    description:
      'Drive aqueous electrolysis with a DC supply to quantify metal plating and gas yields via Faraday’s law.',
    ctaLabel: 'Open Electrolysis Lab',
  },
  {
    id: 'cyclic-voltammetry',
    category: 'lab',
    chapterId: 'lab-ch5',
    sublabel: 'Electrochemistry · Voltammetry',
    title: '3-Electrode Potentiostat & Cyclic Voltammetry',
    scopeMeta: '$\\mathrm{WE/CE/RE}$ Cell · Randles–Ševčík · Butler–Volmer $k^0$',
    description:
      'Sweep potential in a 3D three-electrode cell to inspect diffusion layers, $\\Delta E_p$, and Randles–Ševčík peaks.',
    ctaLabel: 'Open Voltammetry Lab',
  },
];

const RAW_THEORETICAL_TOOLS: ToolEntry[] = [
  {
    id: 'periodic-table',
    category: 'theoretical',
    chapterId: 'theory-ch1',
    sublabel: 'Reference Matrix',
    title: 'Periodic Table of the Elements',
    scopeMeta: '118 Elements · Bohr Shells · Periodic Trends',
    description:
      'Inspect electron configurations, atomic radii, ionization energies, and electronegativity trends across 118 elements.',
    ctaLabel: 'Open Periodic Table',
  },
  {
    id: 'equation-balancer',
    category: 'theoretical',
    chapterId: 'theory-ch1',
    sublabel: 'Stoichiometry',
    title: 'Chemical Equation Balancer',
    scopeMeta: 'Matrix $A$ · Animated RREF · Null Space Kernel',
    description:
      'Balance molecular and ionic equations by reducing atom and charge matrices to exact rational RREF.',
    ctaLabel: 'Open Equation Balancer',
  },
  {
    id: 'slater-shielding',
    category: 'theoretical',
    chapterId: 'theory-ch1',
    sublabel: 'Screening & Periodicity',
    title: 'Slater’s Rules & $Z_{\\mathrm{eff}}$ Periodicity',
    scopeMeta: '$Z_{\\mathrm{eff}} = Z - \\sigma$ · Core Jumps · Radial $P(r)$',
    description:
      'Compute Slater shielding $\\sigma$ and $Z_{\\mathrm{eff}}$ across elements, ions, and radial probability distributions.',
    ctaLabel: 'Open Slater Explorer',
  },
  {
    id: 'particle-box',
    category: 'theoretical',
    chapterId: 'theory-ch2',
    sublabel: 'Quantum Mechanics',
    title: 'Particle in a Box & Polyene FEMO',
    scopeMeta: '$E_n \\propto n^2/L^2$ · Finite Tunneling · $\\lambda_{\\max}$',
    description:
      'Compare infinite and finite square-well eigenstates, tunneling, and polyene $\\mathrm{HOMO} \\to \\mathrm{LUMO}$ gaps.',
    ctaLabel: 'Open Quantum Well',
  },
  {
    id: 'atomic-orbitals',
    category: 'theoretical',
    chapterId: 'theory-ch2',
    sublabel: 'Quantum Wavefunctions',
    title: 'Hydrogenic Atomic Orbitals',
    scopeMeta: '$n = 1\\text{–}4$ · 3D Isosurfaces · Radial Penetration',
    description:
      'Visualize 3D hydrogenic wavefunctions $\\psi_{nlm}$, planar cross-sections, and radial probability nodes.',
    ctaLabel: 'Open Atomic Orbitals',
  },
  {
    id: 'morse-oscillator',
    category: 'theoretical',
    chapterId: 'theory-ch2',
    sublabel: 'Vibrational Spectroscopy',
    title: 'Morse Potential & Anharmonic Oscillator',
    scopeMeta: 'Anharmonic Well · Eigenfunctions $\\psi_v$ · Isotope Shift',
    description:
      'Compare harmonic parabolas with Morse potentials, analytical eigenfunctions $\\psi_v$, and isotope shifts.',
    ctaLabel: 'Open Morse Oscillator',
  },
  {
    id: 'molecular-geometry',
    category: 'theoretical',
    chapterId: 'theory-ch3',
    sublabel: 'VSEPR & Polarity',
    title: 'Molecular Geometry & Dipole Explorer',
    scopeMeta: '$\\mathrm{AX_2}$ to $\\mathrm{AX_6}$ · 3D Dipoles · Symmetry Elements',
    description:
      'Manipulate 3D VSEPR geometries, bond and net dipole vectors $\\vec{\\mu}$, and point-group symmetry elements.',
    ctaLabel: 'Open Molecular Geometry',
  },
  {
    id: 'molecular-orbitals',
    category: 'theoretical',
    chapterId: 'theory-ch3',
    sublabel: 'LCAO-MO Theory',
    title: 'Diatomic Molecular Orbitals',
    scopeMeta: '$\\mathrm{H_2}$ to $\\mathrm{Ne_2}$ · $\\mathrm{CO},\\;\\mathrm{NO},\\;\\mathrm{CN}$ · Redox States',
    description:
      'Explore $2s\\text{–}2p$ orbital mixing, MO energy correlation diagrams, 3D lobes, and redox bond orders.',
    ctaLabel: 'Open Molecular Orbitals',
  },
  {
    id: 'huckel-mo',
    category: 'theoretical',
    chapterId: 'theory-ch3',
    sublabel: 'Conjugated $\\pi$ Systems',
    title: 'Hückel Molecular Orbital Explorer',
    scopeMeta: 'Frost Circle · $\\mathrm{DE}_\\pi$ · Coulson $p_{rs},\\;q_r$',
    description:
      'Diagonalize conjugated $\\pi$-Hamiltonians for Frost circles, $p_z$ lobes, bond orders, and $4n+2$ aromaticity.',
    ctaLabel: 'Open Hückel MO',
  },
  {
    id: 'crystal-field',
    category: 'theoretical',
    chapterId: 'theory-ch4',
    sublabel: 'Coordination Chemistry',
    title: 'Crystal Field Splitting & Spin-State Explorer',
    scopeMeta: '$d^1\\text{–}d^9$ · High/Low Spin · $\\mathrm{CFSE}$ & $\\mu_{\\mathrm{eff}}$',
    description:
      'Analyze $d$-orbital splitting across coordination geometries, spin states, magnetic moments, and $d\\text{–}d$ color.',
    ctaLabel: 'Open Crystal Field Explorer',
  },
  {
    id: 'hsab',
    category: 'theoretical',
    chapterId: 'theory-ch4',
    sublabel: 'Reactivity & Descriptors',
    title: 'Hard & Soft Acids and Bases (HSAB)',
    scopeMeta: 'Parr–Pearson $\\eta/S$ · Klopman–Salem · Competition',
    description:
      'Evaluate Lewis acid–base pairing from chemical hardness $\\eta$, electronegativity $\\chi$, and frontier orbitals.',
    ctaLabel: 'Open HSAB Analyzer',
  },
  {
    id: 'dewar-chatt-duncanson',
    category: 'theoretical',
    chapterId: 'theory-ch4',
    sublabel: 'Organometallic Bonding',
    title: 'Dewar–Chatt–Duncanson ($\\eta^2$-Alkene) Model',
    scopeMeta: '$\\pi \\to d_\\sigma$ Donation · $d_\\pi \\to \\pi^*$ Backbonding · 3D Orbitals',
    description:
      'Inspect alkene $\\sigma$-donation and $d_\\pi \\to \\pi^*$ backbonding in 3D alongside HSAB orbital interactions.',
    ctaLabel: 'Open DCD Model',
  },
  {
    id: 'thermodynamics-phase',
    category: 'theoretical',
    chapterId: 'theory-ch5',
    sublabel: 'Chemical Thermodynamics',
    title: 'Gibbs Free Energy & Equilibrium Well',
    scopeMeta: '$\\Delta G^\\circ(T)$ Crossover · Van’t Hoff $K_{\\mathrm{eq}}$ · Extent $\\xi$',
    description:
      'Explore temperature-driven $\\Delta G^\\circ(T)$ crossovers, van’t Hoff $K_{\\mathrm{eq}}$, and Gibbs energy wells.',
    ctaLabel: 'Open Thermodynamics Explorer',
  },
  {
    id: 'speciation-equilibria',
    category: 'theoretical',
    chapterId: 'theory-ch5',
    sublabel: 'Ionic Equilibria',
    title: 'Polyprotic Speciation & Bjerrum Diagrams',
    scopeMeta: '$\\alpha_k(\\mathrm{pH})$ · Sillén Log Plot · Van Slyke $\\beta$',
    description:
      'Trace polyprotic protonation fractions $\\alpha_k(\\mathrm{pH})$, Sillén log plots, and buffer capacity $\\beta$.',
    ctaLabel: 'Open Speciation Explorer',
  },
  {
    id: 'pourbaix-diagram',
    category: 'theoretical',
    chapterId: 'theory-ch5',
    sublabel: 'Electrochemical Equilibria',
    title: 'Pourbaix Diagrams & 3D Stability Landscape',
    scopeMeta: '$E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$ · 3D $\\Phi$-Hull · Passivation',
    description:
      'Map $E_{\\mathrm{SHE}}\\text{–}\\mathrm{pH}$ immunity, passivation, and corrosion domains with 3D grand potential hulls.',
    ctaLabel: 'Open Pourbaix Explorer',
  },
];

const CHAPTER_BY_ID = new Map(ALL_CHAPTERS.map((ch) => [ch.id, ch]));

function enrichTool(tool: ToolEntry, index: number): EnrichedToolEntry {
  const chapter = CHAPTER_BY_ID.get(tool.chapterId)!;
  const prefix = tool.category === 'lab' ? 'Lab' : 'Theory';
  const moduleNumber = index + 1;
  return {
    ...tool,
    moduleNumber,
    moduleCode: `${prefix} ${String(moduleNumber).padStart(2, '0')}`,
    chapterNumber: chapter.chapterNumber,
    chapterTitle: chapter.title,
    chapterLearningFocus: chapter.learningFocus,
  };
}

export const LAB_TOOLS: EnrichedToolEntry[] = RAW_LAB_TOOLS.map(enrichTool);
export const THEORETICAL_TOOLS: EnrichedToolEntry[] = RAW_THEORETICAL_TOOLS.map(enrichTool);
export const CHEMISTRY_TOOLS: EnrichedToolEntry[] = [...LAB_TOOLS, ...THEORETICAL_TOOLS];

const TOOL_BY_ID = new Map<ChemistryToolId, EnrichedToolEntry>(
  CHEMISTRY_TOOLS.map((tool) => [tool.id, tool])
);

export function getToolCurriculum(id: ChemistryToolId): EnrichedToolEntry {
  const tool = TOOL_BY_ID.get(id);
  if (!tool) {
    throw new Error(`Unknown chemistry tool id: ${id}`);
  }
  return tool;
}

export interface MathBackgroundLink {
  sectionId: string;
  sectionCode: string;
  label: string;
  tooltip: string;
}

const MATH_BACKGROUND_BY_TOOL: Partial<Record<ChemistryToolId, MathBackgroundLink[]>> = {
  'cathode-ray': [
    {
      sectionId: '9-1',
      sectionCode: '9.1',
      label: 'First-Order ODEs',
      tooltip: 'Equations of motion in crossed electric and magnetic fields',
    },
    {
      sectionId: '7-1',
      sectionCode: '7.1',
      label: 'Cross Products & Curves',
      tooltip: 'Lorentz force vector geometry and cyclotron trajectories',
    },
  ],
  'gold-foil': [
    {
      sectionId: '6-3',
      sectionCode: '6.3',
      label: 'Spherical Integrals',
      tooltip: 'Solid angle differential cross-section dσ/dΩ',
    },
    {
      sectionId: '4-4',
      sectionCode: '4.4',
      label: 'Polar Geometry',
      tooltip: 'Impact parameter and scattering angle transformations',
    },
  ],
  'oil-drop': [
    {
      sectionId: '9-1',
      sectionCode: '9.1',
      label: 'Separable & Linear ODEs',
      tooltip: 'Stokes drag relaxation and terminal velocity',
    },
  ],
  'flame-test': [
    {
      sectionId: '8-4',
      sectionCode: '8.4',
      label: 'Fourier Spectra',
      tooltip: 'Discrete emission lines and spectral frequency decomposition',
    },
  ],
  spectrophotometry: [
    {
      sectionId: '8-4',
      sectionCode: '8.4',
      label: 'Fourier Transforms',
      tooltip: 'Monochromator bandwidth and continuous absorption spectra',
    },
    {
      sectionId: '16-4',
      sectionCode: '16.4',
      label: 'Least-Squares Regression',
      tooltip: 'Beer–Lambert calibration curve fitting and uncertainty',
    },
  ],
  'rydberg-spectroscopy': [
    {
      sectionId: '8-4',
      sectionCode: '8.4',
      label: 'Fourier Spectra',
      tooltip: 'Optical dispersion and spectral line resolution',
    },
    {
      sectionId: '13-4',
      sectionCode: '13.4',
      label: 'Hydrogen Radial States',
      tooltip: 'Quantum origin of the Rydberg energy levels',
    },
  ],
  titration: [
    {
      sectionId: '4-1',
      sectionCode: '4.1',
      label: 'Derivatives & Inflection',
      tooltip: 'First and second derivatives locating the equivalence point',
    },
    {
      sectionId: '5-4',
      sectionCode: '5.4',
      label: 'Equilibrium Extrema',
      tooltip: 'Charge-balance and acid–base speciation equations',
    },
  ],
  'distillation-lab': [
    {
      sectionId: '5-1',
      sectionCode: '5.1',
      label: 'Exact Differentials',
      tooltip: 'Chemical potential and Clausius–Clapeyron phase equilibrium',
    },
    {
      sectionId: '5-3',
      sectionCode: '5.3',
      label: 'Thermodynamic Jacobians',
      tooltip: 'Raoult and Antoine vapor–liquid equilibrium transformations',
    },
  ],
  'chromatography-lab': [
    {
      sectionId: '8-5',
      sectionCode: '8.5',
      label: 'Convolution & Gaussians',
      tooltip: 'Plate theory convolution and Gaussian elution peaks',
    },
    {
      sectionId: '14-2',
      sectionCode: '14.2',
      label: '1D Diffusion PDE',
      tooltip: 'Longitudinal band broadening in porous columns',
    },
  ],
  'gas-laws': [
    {
      sectionId: '5-1',
      sectionCode: '5.1',
      label: 'Thermodynamic Differentials',
      tooltip: 'Equation of state partial derivatives and P–V work',
    },
    {
      sectionId: '12-3',
      sectionCode: '12.3',
      label: 'Error Function',
      tooltip: 'Maxwell–Boltzmann molecular speed tail integrals',
    },
    {
      sectionId: '16-2',
      sectionCode: '16.2',
      label: 'Moments & Distributions',
      tooltip: 'Mean, RMS, and most-probable gas speeds',
    },
  ],
  calorimetry: [
    {
      sectionId: '5-3',
      sectionCode: '5.3',
      label: 'Thermodynamic Derivatives',
      tooltip: 'Constant-pressure vs. constant-volume heat capacity relations',
    },
    {
      sectionId: '16-4',
      sectionCode: '16.4',
      label: 'Error Propagation',
      tooltip: 'Thermogram linear extrapolation and ΔH uncertainty',
    },
  ],
  'kinetics-lab': [
    {
      sectionId: '9-1',
      sectionCode: '9.1',
      label: 'Integrated Rate ODEs',
      tooltip: 'First- and second-order concentration decay laws',
    },
    {
      sectionId: '9-5',
      sectionCode: '9.5',
      label: 'Linear ODE Systems',
      tooltip: 'Consecutive and reversible reaction networks via matrix exponentials',
    },
    {
      sectionId: '9-6',
      sectionCode: '9.6',
      label: 'Runge–Kutta Integrators',
      tooltip: 'Numerical time-stepping for nonlinear kinetic rate laws',
    },
  ],
  'galvanic-cell': [
    {
      sectionId: '7-3',
      sectionCode: '7.3',
      label: 'Scalar Potentials',
      tooltip: 'Electrochemical potential work along reversible paths',
    },
    {
      sectionId: '5-1',
      sectionCode: '5.1',
      label: 'Total Differentials',
      tooltip: 'Gibbs free energy differential and the Nernst equation',
    },
  ],
  'electrolysis-lab': [
    {
      sectionId: '4-2',
      sectionCode: '4.2',
      label: 'Definite Integrals',
      tooltip: 'Integrating current I(t) over time to obtain Faradaic charge Q',
    },
  ],
  'cyclic-voltammetry': [
    {
      sectionId: '14-4',
      sectionCode: '14.4',
      label: 'Diffusion Green’s Functions',
      tooltip: 'Semi-infinite Fickian diffusion and the Cottrell/Randles–Ševčík response',
    },
    {
      sectionId: '15-1',
      sectionCode: '15.1',
      label: 'Complex Impedance & Mapping',
      tooltip: 'Analytic Warburg impedance and boundary geometry',
    },
  ],
  'periodic-table': [
    {
      sectionId: '13-4',
      sectionCode: '13.4',
      label: 'Hydrogenic Shell States',
      tooltip: 'Quantum numbers (n, l, m) underpinning periodic shell structure',
    },
  ],
  'equation-balancer': [
    {
      sectionId: '3-2',
      sectionCode: '3.2',
      label: 'Linear Systems & RREF',
      tooltip: 'Stoichiometric null-space kernel via reduced row echelon form',
    },
  ],
  'slater-shielding': [
    {
      sectionId: '1-2',
      sectionCode: '1.2',
      label: 'Convergence & Screening',
      tooltip: 'Asymptotic radial decay of Slater-type orbitals',
    },
    {
      sectionId: '6-3',
      sectionCode: '6.3',
      label: 'Spherical Integrals',
      tooltip: 'Radial probability density P(r) = 4πr²|R(r)|²',
    },
    {
      sectionId: '13-4',
      sectionCode: '13.4',
      label: 'Laguerre Radial States',
      tooltip: 'Comparison of exact hydrogenic radial nodes and Slater orbitals',
    },
  ],
  'particle-box': [
    {
      sectionId: '9-2',
      sectionCode: '9.2',
      label: 'Second-Order ODEs',
      tooltip: '1D Schrödinger eigenvalue boundary-value equation',
    },
    {
      sectionId: '14-1',
      sectionCode: '14.1',
      label: 'Standing Wave Modes',
      tooltip: 'Quantized spatial eigenmodes and dispersion relations',
    },
    {
      sectionId: '8-1',
      sectionCode: '8.1',
      label: 'Orthogonal Sine Basis',
      tooltip: 'Fourier expansion and orthogonality of box eigenstates',
    },
  ],
  'atomic-orbitals': [
    {
      sectionId: '13-3',
      sectionCode: '13.3',
      label: 'Spherical Harmonics',
      tooltip: 'Associated Legendre polynomials and angular orbital lobes Y_lm',
    },
    {
      sectionId: '13-4',
      sectionCode: '13.4',
      label: 'Laguerre Radial States',
      tooltip: 'Associated Laguerre radial wavefunctions R_nl(r)',
    },
    {
      sectionId: '6-3',
      sectionCode: '6.3',
      label: 'Spherical Coordinates',
      tooltip: 'Normalization and expectation values ⟨r⟩ over spherical shells',
    },
  ],
  'morse-oscillator': [
    {
      sectionId: '1-4',
      sectionCode: '1.4',
      label: 'Taylor Expansions',
      tooltip: 'Harmonic quadratic expansion and cubic/quartic anharmonicity',
    },
    {
      sectionId: '13-1',
      sectionCode: '13.1',
      label: 'Hermite Polynomials',
      tooltip: 'Series solution of the quantum harmonic oscillator baseline',
    },
    {
      sectionId: '9-2',
      sectionCode: '9.2',
      label: 'Oscillator ODEs',
      tooltip: 'Second-order vibrational eigenvalue equation',
    },
  ],
  'molecular-geometry': [
    {
      sectionId: '3-1',
      sectionCode: '3.1',
      label: 'Symmetry Matrices',
      tooltip: 'Point-group rotation and reflection matrix representations',
    },
    {
      sectionId: '11-3',
      sectionCode: '11.3',
      label: 'Metric & Bond Geometry',
      tooltip: 'Internal bond-length and valence-angle vector metrics',
    },
    {
      sectionId: '13-3',
      sectionCode: '13.3',
      label: 'Multipole Harmonics',
      tooltip: 'Molecular dipole and quadrupole angular expansions',
    },
  ],
  'molecular-orbitals': [
    {
      sectionId: '3-3',
      sectionCode: '3.3',
      label: 'Inner Products',
      tooltip: 'LCAO overlap integrals S_ij and orbital orthogonalization',
    },
    {
      sectionId: '3-4',
      sectionCode: '3.4',
      label: 'Matrix Diagonalization',
      tooltip: 'Solving the secular equation HC = SCE for MO energies',
    },
    {
      sectionId: '11-1',
      sectionCode: '11.1',
      label: 'Index Notation',
      tooltip: 'Einstein summation over atomic orbital basis expansions',
    },
  ],
  'huckel-mo': [
    {
      sectionId: '3-4',
      sectionCode: '3.4',
      label: 'Eigenvalues & Diagonalization',
      tooltip: 'Topological Hückel matrix diagonalization for π-orbital energies',
    },
    {
      sectionId: '2-2',
      sectionCode: '2.2',
      label: 'Roots of Unity',
      tooltip: 'Circulant cyclic polyenes and the Frost circle construction',
    },
    {
      sectionId: '10-4',
      sectionCode: '10.4',
      label: 'Rayleigh–Ritz Variational',
      tooltip: 'Variational derivation of linear combination orbital coefficients',
    },
  ],
  'crystal-field': [
    {
      sectionId: '1-3',
      sectionCode: '1.3',
      label: 'Alternating Lattice Sums',
      tooltip: 'Madelung-type electrostatic ligand series',
    },
    {
      sectionId: '11-2',
      sectionCode: '11.2',
      label: 'Rotated d-Orbital Tensors',
      tooltip: 'Coordinate transformation of quadratic d-orbital basis functions',
    },
    {
      sectionId: '13-3',
      sectionCode: '13.3',
      label: 'Spherical Harmonics',
      tooltip: 'Octahedral and tetrahedral crystal-field multipole expansion',
    },
  ],
  hsab: [
    {
      sectionId: '5-4',
      sectionCode: '5.4',
      label: 'Variational Extrema',
      tooltip: 'DFT electronegativity equalization χ = −(∂E/∂N)_v and hardness η',
    },
    {
      sectionId: '10-4',
      sectionCode: '10.4',
      label: 'Perturbation & Variational Bounds',
      tooltip: 'Klopman–Salem frontier orbital perturbation energy',
    },
  ],
  'dewar-chatt-duncanson': [
    {
      sectionId: '3-4',
      sectionCode: '3.4',
      label: 'Two-State Diagonalization',
      tooltip: 'σ-donation and π*-backbonding frontier orbital mixing',
    },
    {
      sectionId: '11-2',
      sectionCode: '11.2',
      label: 'Tensor Symmetry',
      tooltip: 'Orbital symmetry matching under rotation around the metal–alkene axis',
    },
  ],
  'thermodynamics-phase': [
    {
      sectionId: '5-1',
      sectionCode: '5.1',
      label: 'Exact Differentials & Maxwell',
      tooltip: 'Thermodynamic potentials G, H, A, U and Maxwell relations',
    },
    {
      sectionId: '5-2',
      sectionCode: '5.2',
      label: 'Chain Rule & Cyclic Identities',
      tooltip: 'Gibbs–Helmholtz and van’t Hoff temperature derivatives',
    },
    {
      sectionId: '5-3',
      sectionCode: '5.3',
      label: 'Thermodynamic Jacobians',
      tooltip: 'Systematic conversion between (T,P) and (S,V) partial derivatives',
    },
  ],
  'speciation-equilibria': [
    {
      sectionId: '5-4',
      sectionCode: '5.4',
      label: 'Lagrange Multipliers',
      tooltip: 'Minimizing Gibbs free energy subject to mass and charge conservation',
    },
    {
      sectionId: '16-1',
      sectionCode: '16.1',
      label: 'Normalized State Fractions',
      tooltip: 'Partition-function weighting of protonation microstates α_k(pH)',
    },
  ],
  'pourbaix-diagram': [
    {
      sectionId: '5-1',
      sectionCode: '5.1',
      label: 'Gibbs–Nernst Differentials',
      tooltip: 'Linear stability boundary slopes dE/d(pH) = −(2.303RT/F)(m/n)',
    },
    {
      sectionId: '7-4',
      sectionCode: '7.4',
      label: 'Domain Boundaries',
      tooltip: 'Lower-envelope potential surfaces and phase-boundary lines',
    },
  ],
};

export function getToolMathBackground(id: ChemistryToolId): MathBackgroundLink[] {
  return MATH_BACKGROUND_BY_TOOL[id] ?? [];
}

export interface ChemLectureLink {
  sectionId: string;
  sectionCode: string;
  label: string;
  tooltip: string;
}

const CHEM_LECTURE_BY_TOOL: Partial<Record<ChemistryToolId, ChemLectureLink[]>> = {
  'cathode-ray': [
    { sectionId: 'chem-2-2', sectionCode: '2.2', label: 'Electrons & Thomson e/m Discovery', tooltip: 'Cathode ray beam deflection and subatomic charge-to-mass ratio' },
  ],
  'gold-foil': [
    { sectionId: 'chem-2-3', sectionCode: '2.3', label: 'Rutherford Nuclear Atom', tooltip: 'Alpha-particle scattering and discovery of the compact atomic nucleus' },
  ],
  'oil-drop': [
    { sectionId: 'chem-2-2', sectionCode: '2.2', label: 'Millikan Charge Quantization', tooltip: 'Determining the fundamental electron charge e and electron mass' },
  ],
  'flame-test': [
    { sectionId: 'chem-8-1', sectionCode: '8.1', label: 'Electromagnetic Radiation & Photons', tooltip: 'Wavelength-frequency duality and quantized photon emission' },
    { sectionId: 'chem-8-2', sectionCode: '8.2', label: 'Atomic Line Spectra & Bohr-Rydberg Levels', tooltip: 'Discrete atomic emission lines from quantized electronic transitions' },
  ],
  spectrophotometry: [
    { sectionId: 'chem-20-1', sectionCode: '20.1', label: 'Beer-Lambert Rate Tracking', tooltip: 'Using absorbance A = εbc to monitor reaction concentration vs. time' },
    { sectionId: 'chem-24-5', sectionCode: '24.5', label: 'Transition-Metal UV-Vis Color', tooltip: 'Connecting d-d absorption λ_max to crystal field splitting Δ_o, selection rules, and charge transfer' },
  ],
  'rydberg-spectroscopy': [
    { sectionId: 'chem-8-2', sectionCode: '8.2', label: 'Bohr-Rydberg Spectra & Isotope Shift', tooltip: 'Hydrogen/deuterium spectral series and reduced-mass correction' },
  ],
  titration: [
    { sectionId: 'chem-17-3', sectionCode: '17.3', label: 'Acid–Base Titration Curves', tooltip: 'Four titration regimes, half-equivalence pH = pK_a, and indicator selection' },
    { sectionId: 'chem-5-2', sectionCode: '5.2', label: 'Neutralization Stoichiometry', tooltip: 'Equivalence-point molarity calculations in aqueous volumetric analysis' },
  ],
  'distillation-lab': [
    { sectionId: 'chem-1-3', sectionCode: '1.3', label: 'Classification & Physical Separation of Mixtures', tooltip: 'Separating miscible liquids via boiling-point and vapor-pressure contrasts' },
    { sectionId: 'chem-14-2', sectionCode: '14.2', label: 'Raoult’s Law & Vapor–Liquid Equilibria', tooltip: 'Ideal binary vapor enrichment y_i > x_i and azeotropes' },
    { sectionId: 'chem-12-3', sectionCode: '12.3', label: 'Clausius–Clapeyron Vapor Pressure', tooltip: 'Boiling-point shifts under reduced vacuum pressure' },
  ],
  'chromatography-lab': [
    { sectionId: 'chem-1-3', sectionCode: '1.3', label: 'TLC Retention Factor & Extraction Partitioning', tooltip: 'Rf = d_solute / d_solvent and interfacial partitioning in mixture separation' },
    { sectionId: 'chem-14-2', sectionCode: '14.2', label: 'Solution Partition Equilibria', tooltip: 'Phase partitioning underlying chromatographic retention and separation' },
  ],
  'gas-laws': [
    { sectionId: 'chem-6-2', sectionCode: '6.2', label: 'Ideal Gas Law & Molar Volume', tooltip: 'Ideal gas PV = nRT, gas density, and Dumas vapor molar mass' },
    { sectionId: 'chem-6-5', sectionCode: '6.5', label: 'Kinetic Molecular Theory & Effusion', tooltip: 'Maxwell-Boltzmann speeds, Graham effusion, and mean free path' },
    { sectionId: 'chem-6-6', sectionCode: '6.6', label: 'Real Gases & van der Waals Equation', tooltip: 'Compressibility Z, Boyle temperature, and van der Waals critical constants' },
  ],
  calorimetry: [
    { sectionId: 'chem-7-1', sectionCode: '7.1', label: 'Specific Heat & Thermal Equilibrium', tooltip: 'Heat capacity, Dulong-Petit law, and multi-stage phase-transition heating curves' },
    { sectionId: 'chem-7-3', sectionCode: '7.3', label: 'Enthalpy & Calorimetry (q_V and q_P)', tooltip: 'Coffee-cup vs. bomb calorimetry and ΔH = ΔU + Δn_gas RT' },
  ],
  'kinetics-lab': [
    { sectionId: 'chem-20-1', sectionCode: '20.1', label: 'Initial Rates & Iodine Clock', tooltip: 'Stoichiometric rate normalization, empirical rate orders, and clock-reaction kinetics' },
    { sectionId: 'chem-20-2', sectionCode: '20.2', label: 'Integrated Rate Laws & Half-Lives', tooltip: 'Zero-, first-, second-, and p-th order decays plus coupled first-order networks' },
    { sectionId: 'chem-20-4', sectionCode: '20.4', label: 'Arrhenius & Eyring Activation Barriers', tooltip: 'Activation energy Ea, collision theory, Eyring TST, and kinetic isotope effects' },
  ],
  'galvanic-cell': [
    { sectionId: 'chem-19-1', sectionCode: '19.1', label: 'Galvanic Cells & Standard Potentials', tooltip: 'Cell notation, ΔG° = −nFE°, and Latimer additivity' },
    { sectionId: 'chem-19-2', sectionCode: '19.2', label: 'Nernst Concentration Potentials', tooltip: 'Non-standard ion activities and concentration-cell voltages' },
  ],
  'electrolysis-lab': [
    { sectionId: 'chem-19-3', sectionCode: '19.3', label: 'Faraday Electrolysis & Overpotential', tooltip: 'Charge-to-mass stoichiometry m = ItM/(nF) and product selectivity' },
  ],
  'cyclic-voltammetry': [
    { sectionId: 'chem-19-6', sectionCode: '19.6', label: 'Electrode Kinetics & Cyclic Voltammetry', tooltip: 'Butler-Volmer, Tafel slopes, reversible ΔE_p diagnostics, and Randles-Ševčík peak currents' },
  ],
  'periodic-table': [
    { sectionId: 'chem-2-6', sectionCode: '2.6', label: 'Introduction to the Periodic Table', tooltip: 'Mendeleev/Moseley ordering, periods, groups, metals/nonmetals, and main-group ions' },
    { sectionId: 'chem-9-1', sectionCode: '9.1', label: 'Periodic Law & Valence Architecture', tooltip: 'Moseley X-ray law, atomic blocks, core vs. valence shells, and ion motifs' },
    { sectionId: 'chem-9-3', sectionCode: '9.3', label: 'Atomic & Ionic Radii and Contractions', tooltip: 'Covalent, metallic, van der Waals, and ionic radii plus d-block and lanthanide contractions' },
  ],
  'equation-balancer': [
    { sectionId: 'chem-4-1', sectionCode: '4.1', label: 'Stoichiometry & Matrix Balancing', tooltip: 'Atom-conservation null space for chemical equation coefficients' },
  ],
  'slater-shielding': [
    { sectionId: 'chem-9-2', sectionCode: '9.2', label: 'Slater Screening & Z_eff', tooltip: 'Slater screening constants σ, effective nuclear charge Z_eff, and radial penetration' },
  ],
  'particle-box': [
    { sectionId: 'chem-8-4', sectionCode: '8.4', label: 'Schrodinger Equation & Particle in a Box', tooltip: 'Quantized well eigenstates, tunneling, and conjugated dye FEMO gaps' },
  ],
  'atomic-orbitals': [
    { sectionId: 'chem-8-5', sectionCode: '8.5', label: 'Hydrogenic Orbitals & Nodal Geometry', tooltip: 'Radial (n-l-1) and angular (l) nodes and radial distribution functions' },
  ],
  'morse-oscillator': [
    { sectionId: 'chem-10-6', sectionCode: '10.6', label: 'Morse Potential & Bond Enthalpies', tooltip: 'Equilibrium well depth D_e, zero-point energy D_0, and bond dissociation thermochemistry' },
    { sectionId: 'chem-26-3', sectionCode: '26.3', label: 'Functional-Group IR Bond Stretching', tooltip: 'Hooke/Morse bond stiffness across C=O, O–H, and C≡N bonds' },
  ],
  'molecular-geometry': [
    { sectionId: 'chem-10-5', sectionCode: '10.5', label: 'VSEPR Geometry & Dipole Vectors', tooltip: 'Steric domains, Bent’s rule, and 3D molecular polarity cancellation' },
    { sectionId: 'chem-11-1', sectionCode: '11.1', label: 'Valence Bond & Hybridization', tooltip: 'Orthonormal sp/sp2/sp3 hybrids, Coulson angles, and Bent’s rule' },
    { sectionId: 'chem-26-2', sectionCode: '26.2', label: 'Chirality & Symmetry Planes', tooltip: 'Testing improper axes S_n and mirror symmetry in chiral molecules' },
  ],
  'molecular-orbitals': [
    { sectionId: 'chem-11-3', sectionCode: '11.3', label: 'LCAO Secular Equations & Period 1', tooltip: 'Variational 2x2 MO splitting, overlap asymmetry, and g/u parity' },
    { sectionId: 'chem-11-4', sectionCode: '11.4', label: 'Period 2 MO Diagrams & 2s-2p Mixing', tooltip: 'Diatomic MO diagrams for Li2 to Ne2, CO, NO, HF, and redox bond orders' },
  ],
  'huckel-mo': [
    { sectionId: 'chem-11-6', sectionCode: '11.6', label: 'Hückel π Orbitals, Frost Circles & Bands', tooltip: 'Linear/cyclic Hückel eigenvalues, 4n+2 aromaticity, and band theory' },
    { sectionId: 'chem-27-3', sectionCode: '27.3', label: 'Pericyclic Frontier Orbital Symmetry', tooltip: 'Thermal vs. photochemical Hückel/Möbius cyclization rules' },
  ],
  'crystal-field': [
    { sectionId: 'chem-24-3', sectionCode: '24.3', label: 'Crystal Field Splitting & Spin States', tooltip: 'Oh/Td/D4h splittings, CFSE, pairing energy P, and normal vs. inverse spinels' },
    { sectionId: 'chem-24-4', sectionCode: '24.4', label: 'Ligand Field MO Theory & Jahn-Teller', tooltip: 'Pi-donor/pi-acceptor origins of the spectrochemical series and tetragonal elongation' },
  ],
  hsab: [
    { sectionId: 'chem-24-6', sectionCode: '24.6', label: 'HSAB, Substitution Kinetics & Trans Effect', tooltip: 'Hard/soft metal-ligand pairing, lability vs. inertness, trans effect, and electron transfer' },
    { sectionId: 'chem-16-6', sectionCode: '16.6', label: 'Lewis Acids & HSAB Strength', tooltip: 'Electron-pair acceptors, Pearson hardness, Drago-Wayland E-C, and superacids' },
  ],
  'dewar-chatt-duncanson': [
    { sectionId: 'chem-23-5', sectionCode: '23.5', label: '18e- Rule & DCD Backbonding', tooltip: 'Synergistic pi -> d_sigma donation and d_pi -> pi* backbonding in alkenes & CO' },
    { sectionId: 'chem-23-6', sectionCode: '23.6', label: 'Organometallic Catalysis & Mechanisms', tooltip: 'Oxidative addition, migratory insertion, Wilkinson hydrogenation, and Ziegler-Natta cycles' },
  ],
  'thermodynamics-phase': [
    { sectionId: 'chem-13-2', sectionCode: '13.2', label: 'Gibbs Energy & Spontaneity Crossovers', tooltip: 'Temperature crossovers ΔG° = ΔH° − TΔS° and work limits' },
    { sectionId: 'chem-15-3', sectionCode: '15.3', label: 'van ’t Hoff & Le Chatelier Shifts', tooltip: 'Temperature dependence of K_eq and reaction extent G(ξ)' },
  ],
  'speciation-equilibria': [
    { sectionId: 'chem-16-3', sectionCode: '16.3', label: 'Polyprotic Speciation α_k(pH)', tooltip: 'Fractional distribution curves, amphiprotic pH, and salt hydrolysis' },
    { sectionId: 'chem-17-1', sectionCode: '17.1', label: 'Buffer Action & van Slyke Capacity', tooltip: 'Buffer capacity β(pH) peaking sharply at pH = pK_a' },
  ],
  'pourbaix-diagram': [
    { sectionId: 'chem-19-4', sectionCode: '19.4', label: 'Pourbaix E_SHE-pH Stability Maps', tooltip: 'Nernst-pH boundary slopes, passivation, corrosion protection, and water stability limits' },
  ],
};

export function getToolChemistryLectures(id: ChemistryToolId): ChemLectureLink[] {
  return CHEM_LECTURE_BY_TOOL[id] ?? [];
}

