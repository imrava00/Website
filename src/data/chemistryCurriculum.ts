import type { PageId } from '../App';

export type ChemistryToolId = Exclude<
  PageId,
  'about' | 'competitions' | 'problem-sets' | 'admin' | 'chemistry-tools'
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
