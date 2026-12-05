import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Atom,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FlaskConical,
  Search,
  X,
} from 'lucide-react';
import type { PageId } from '../App';
import { KatexProse } from './KatexInline';

const AtomicOrbitalsSection = lazy(() =>
  import('./AtomicOrbitalsSection').then((m) => ({ default: m.AtomicOrbitalsSection }))
);
const CalorimetrySection = lazy(() =>
  import('./CalorimetrySection').then((m) => ({ default: m.CalorimetrySection }))
);
const CathodeRaySection = lazy(() =>
  import('./CathodeRaySection').then((m) => ({ default: m.CathodeRaySection }))
);
const CrystalFieldSection = lazy(() =>
  import('./CrystalFieldSection').then((m) => ({ default: m.CrystalFieldSection }))
);
const DistillationSection = lazy(() =>
  import('./DistillationSection').then((m) => ({ default: m.DistillationSection }))
);
const ElectrolysisSection = lazy(() =>
  import('./ElectrolysisSection').then((m) => ({ default: m.ElectrolysisSection }))
);
const EquationBalancerSection = lazy(() =>
  import('./EquationBalancerSection').then((m) => ({ default: m.EquationBalancerSection }))
);
const FlameTestSection = lazy(() =>
  import('./FlameTestSection').then((m) => ({ default: m.FlameTestSection }))
);
const GalvanicCellSection = lazy(() =>
  import('./GalvanicCellSection').then((m) => ({ default: m.GalvanicCellSection }))
);
const GasLawsSection = lazy(() =>
  import('./GasLawsSection').then((m) => ({ default: m.GasLawsSection }))
);
const GoldFoilSection = lazy(() =>
  import('./GoldFoilSection').then((m) => ({ default: m.GoldFoilSection }))
);
const HsabSection = lazy(() =>
  import('./HsabSection').then((m) => ({ default: m.HsabSection }))
);
const HuckelMoSection = lazy(() =>
  import('./HuckelMoSection').then((m) => ({ default: m.HuckelMoSection }))
);
const KineticsSection = lazy(() =>
  import('./KineticsSection').then((m) => ({ default: m.KineticsSection }))
);
const MolecularOrbitalsSection = lazy(() =>
  import('./MolecularOrbitalsSection').then((m) => ({ default: m.MolecularOrbitalsSection }))
);
const MorseOscillatorSection = lazy(() =>
  import('./MorseOscillatorSection').then((m) => ({ default: m.MorseOscillatorSection }))
);
const OilDropSection = lazy(() =>
  import('./OilDropSection').then((m) => ({ default: m.OilDropSection }))
);
const ParticleBoxSection = lazy(() =>
  import('./ParticleBoxSection').then((m) => ({ default: m.ParticleBoxSection }))
);
const PeriodicTableSection = lazy(() =>
  import('./PeriodicTableSection').then((m) => ({ default: m.PeriodicTableSection }))
);
const SpeciationSection = lazy(() =>
  import('./SpeciationSection').then((m) => ({ default: m.SpeciationSection }))
);
const SpectrophotometrySection = lazy(() =>
  import('./SpectrophotometrySection').then((m) => ({ default: m.SpectrophotometrySection }))
);
const ThermodynamicsSection = lazy(() =>
  import('./ThermodynamicsSection').then((m) => ({ default: m.ThermodynamicsSection }))
);
const TitrationSection = lazy(() =>
  import('./TitrationSection').then((m) => ({ default: m.TitrationSection }))
);
const VseprWorkbench = lazy(() =>
  import('./VseprWorkbench').then((m) => ({ default: m.VseprWorkbench }))
);

type ChemistryToolId = Exclude<PageId, 'about' | 'competitions' | 'chemistry-tools'>;

type ToolCategory = 'lab' | 'theoretical';

interface ChemistryToolsSectionProps {
  activePage: Exclude<PageId, 'about' | 'competitions'>;
  onNavigate: (page: PageId) => void;
}

interface ToolEntry {
  id: ChemistryToolId;
  category: ToolCategory;
  indexLabel: string;
  title: string;
  scopeMeta: string;
  description: string;
  ctaLabel: string;
}

const LAB_TOOLS: ToolEntry[] = [
  {
    id: 'cathode-ray',
    category: 'lab',
    indexLabel: 'Lab 01 · Foundational Apparatus',
    title: 'Cathode Ray Experiment',
    scopeMeta: 'J.J. Thomson (1897) · $E$ & $B$ Fields · $e/m_e$',
    description:
      'Deflect an electron beam across parallel electric plates and perpendicular magnetic fields, balance crossed fields ($E = vB$), and measure the universal $e/m_e$ ratio.',
    ctaLabel: 'Open Cathode Ray Tube',
  },
  {
    id: 'gold-foil',
    category: 'lab',
    indexLabel: 'Lab 02 · Foundational Apparatus',
    title: 'Gold Foil Experiment',
    scopeMeta: 'Rutherford (1909) · $\\alpha$-Scattering · Nucleus',
    description:
      'Compare Thomson plum-pudding vs. Rutherford nuclear scattering across $\\mathrm{Au}$, $\\mathrm{Ag}$, and $\\mathrm{Al}$ foils with live $\\alpha$ trajectories, backscatter counts, and closest approach.',
    ctaLabel: 'Open Gold Foil Experiment',
  },
  {
    id: 'oil-drop',
    category: 'lab',
    indexLabel: 'Lab 03 · Foundational Apparatus',
    title: 'Oil Drop Experiment',
    scopeMeta: 'Millikan (1909) · Stokes Law · Quantized $e$',
    description:
      'Determine droplet mass from terminal velocity, tune plate voltage to suspend charged droplets under X-ray ionization, and log integer multiples of $e$.',
    ctaLabel: 'Open Oil Drop Experiment',
  },
  {
    id: 'titration',
    category: 'lab',
    indexLabel: 'Lab 04 · Volumetric Bench',
    title: 'Titration Tools',
    scopeMeta: '3D Burette · Exact $\\mathrm{pH}$ Curve · Indicators',
    description:
      'Dispense titrant from a graduated 3D burette into a stirred flask with live digital $\\mathrm{pH}$ readout, indicator color changes, and real-time titration curves.',
    ctaLabel: 'Open Titration Tools',
  },
  {
    id: 'spectrophotometry',
    category: 'lab',
    indexLabel: 'Lab 05 · Optical Spectroscopy',
    title: 'UV-Vis Spectrophotometry',
    scopeMeta: 'Monochromator · Quartz Cuvette · Beer-Lambert',
    description:
      'Tune a 3D diffraction grating monochromator across visible wavelengths $\\lambda$, measure sample absorbance and transmittance, and fit Beer-Lambert calibration curves.',
    ctaLabel: 'Open Spectrophotometer',
  },
  {
    id: 'calorimetry',
    category: 'lab',
    indexLabel: 'Lab 06 · Thermochemistry Bench',
    title: 'Calorimetry & Enthalpy',
    scopeMeta: 'Insulated Vessel · Thermistor · $\\Delta H_{\\mathrm{rxn}}$',
    description:
      'Run exothermic and endothermic reactions inside an insulated 3D calorimeter, record live $T$ vs. $t$ thermograms, and extract molar enthalpy.',
    ctaLabel: 'Open Calorimeter',
  },
  {
    id: 'galvanic-cell',
    category: 'lab',
    indexLabel: 'Lab 07 · Electrochemistry Bench',
    title: 'Galvanic Cell & Nernst Potentiometer',
    scopeMeta: 'Half-Cells · Salt Bridge · Nernst Equation',
    description:
      'Assemble two metal-ion half-cells with an aqueous $\\mathrm{KNO_3}$ salt bridge, observe 3D electron and ion flow, and measure non-standard potentials via the Nernst equation.',
    ctaLabel: 'Open Galvanic Cell',
  },
  {
    id: 'flame-test',
    category: 'lab',
    indexLabel: 'Lab 08 · Atomic Spectroscopy',
    title: 'Flame Test & Emission Spectroscope',
    scopeMeta: 'Bunsen Burner · Cobalt Filter · NIST Line Spectrum',
    description:
      'Introduce metal chloride salts into a tunable 3D Bunsen burner flame, slide in a cobalt-blue filter to isolate potassium, and inspect atomic emission lines.',
    ctaLabel: 'Open Flame Test Lab',
  },
  {
    id: 'gas-laws',
    category: 'lab',
    indexLabel: 'Lab 09 · Kinetic Molecular Theory',
    title: 'Gas Laws & Piston Compression',
    scopeMeta: '3D Piston · Bourdon Gauge · Ideal vs. Van der Waals',
    description:
      'Compress and heat real gases inside a 3D borosilicate cylinder with animated molecular collisions, live Bourdon gauge readouts, and $P\\text{–}V$ isotherm curves.',
    ctaLabel: 'Open Gas Laws Lab',
  },
  {
    id: 'kinetics-lab',
    category: 'lab',
    indexLabel: 'Lab 10 · Reaction Dynamics',
    title: 'Chemical Kinetics & Iodine Clock',
    scopeMeta: 'Thermostat Bath · Gas Syringe · Arrhenius $E_a$ Fit',
    description:
      'Time iodine clock transitions, dye bleaching, and $\\mathrm{H_2O_2}$ decomposition in a 3D stirred reactor and construct Arrhenius plots to determine activation energy.',
    ctaLabel: 'Open Kinetics Lab',
  },
  {
    id: 'electrolysis-lab',
    category: 'lab',
    indexLabel: 'Lab 11 · Electrochemistry & Faraday’s Law',
    title: 'Electrolysis & Faraday Apparatus',
    scopeMeta: 'Hofmann Tubes · Electroplating · $Q = It$',
    description:
      'Drive aqueous electrolysis with a DC power supply, observe real-time metal plating and stoichiometric $\\mathrm{H_2}/\\mathrm{O_2}/\\mathrm{Cl_2}$ gas evolution, and quantify Faraday yields.',
    ctaLabel: 'Open Electrolysis Lab',
  },
  {
    id: 'distillation-lab',
    category: 'lab',
    indexLabel: 'Lab 12 · Phase Separation & VLE',
    title: 'Fractional & Vacuum Distillation',
    scopeMeta: 'Vigreux Column · Antoine VLE · Azeotrope',
    description:
      'Separate binary liquid mixtures across multi-plate Vigreux glassware under atmospheric or vacuum pressure with live $T\\text{-}x\\text{-}y$ phase diagrams and distillate tracking.',
    ctaLabel: 'Open Distillation Lab',
  },
];

const THEORETICAL_TOOLS: ToolEntry[] = [
  {
    id: 'periodic-table',
    category: 'theoretical',
    indexLabel: 'Theory 01 · Reference Matrix',
    title: 'Periodic Table of the Elements',
    scopeMeta: '118 Elements · Bohr Shells · Periodic Trends',
    description:
      'Inspect electron configurations, atomic radii, electron affinities, ionization energies, and Pauling electronegativities with Period and Group trend plots.',
    ctaLabel: 'Open Periodic Table',
  },
  {
    id: 'atomic-orbitals',
    category: 'theoretical',
    indexLabel: 'Theory 02 · Quantum Wavefunctions',
    title: 'Hydrogenic Atomic Orbitals',
    scopeMeta: '$n = 1\\text{–}4$ · 3D Isosurfaces · Radial Penetration',
    description:
      'Explore real spherical harmonics and full 3D hydrogenic wavefunctions $\\psi_{nlm}$ alongside 2D planar cross-sections, radial distribution nodes, and shell penetration.',
    ctaLabel: 'Open Atomic Orbitals',
  },
  {
    id: 'molecular-orbitals',
    category: 'theoretical',
    indexLabel: 'Theory 03 · LCAO-MO Theory',
    title: 'Diatomic Molecular Orbitals',
    scopeMeta: '$\\mathrm{H_2}$ to $\\mathrm{Ne_2}$ · $\\mathrm{CO},\\;\\mathrm{NO},\\;\\mathrm{CN}$ · Redox States',
    description:
      'Compare $2s\\text{–}2p$ configuration mixing, Walsh-style energy correlation diagrams, 3D orbital lobes, axial density profiles, and oxidation-state bond order.',
    ctaLabel: 'Open Molecular Orbitals',
  },
  {
    id: 'molecular-geometry',
    category: 'theoretical',
    indexLabel: 'Theory 04 · VSEPR & Polarity',
    title: 'Molecular Geometry & Dipole Explorer',
    scopeMeta: '$\\mathrm{AX_2}$ to $\\mathrm{AX_6}$ · 3D Dipoles · Symmetry Elements',
    description:
      'Manipulate steric numbers and lone pairs in real-time 3D, overlay bond/net dipole vectors $\\vec{\\mu}$ and point-group symmetry, and deform angles via Coulson hybridization.',
    ctaLabel: 'Open Molecular Geometry',
  },
  {
    id: 'hsab',
    category: 'theoretical',
    indexLabel: 'Theory 05 · Reactivity & Descriptors',
    title: 'Hard & Soft Acids and Bases (HSAB)',
    scopeMeta: 'Parr–Pearson $\\eta/S$ · Klopman–Salem · Competition',
    description:
      'Evaluate Lewis acid–base complementarity using chemical hardness $\\eta$, Mulliken electronegativity $\\chi$, frontier orbital alignment, and partner displacement rankings.',
    ctaLabel: 'Open HSAB Analyzer',
  },
  {
    id: 'crystal-field',
    category: 'theoretical',
    indexLabel: 'Theory 06 · Coordination Chemistry',
    title: 'Crystal Field Splitting & Spin-State Explorer',
    scopeMeta: '$d^1\\text{–}d^9$ · High/Low Spin · $\\mathrm{CFSE}$ & $\\mu_{\\mathrm{eff}}$',
    description:
      'Analyze $d$-orbital splitting across octahedral, tetrahedral, square-planar, and Jahn-Teller complexes, spin-pairing competition, magnetic moments, and $d\\text{–}d$ color.',
    ctaLabel: 'Open Crystal Field Explorer',
  },
  {
    id: 'equation-balancer',
    category: 'theoretical',
    indexLabel: 'Theory 07 · Stoichiometry',
    title: 'Chemical Equation Balancer',
    scopeMeta: 'Matrix $A$ · Animated RREF · Null Space Kernel',
    description:
      'Balance molecular, coordination, and ionic equations by reducing atom and charge conservation matrices to exact rational RREF and scaling $\\ker(A)$.',
    ctaLabel: 'Open Equation Balancer',
  },
  {
    id: 'morse-oscillator',
    category: 'theoretical',
    indexLabel: 'Theory 08 · Vibrational Spectroscopy',
    title: 'Morse Potential & Anharmonic Oscillator',
    scopeMeta: 'Anharmonic Well · Eigenfunctions $\\psi_v$ · Isotope Shift',
    description:
      'Compare harmonic parabolas against exact Morse potentials, inspect analytical vibrational wavefunctions, and compute IR overtones and deuteration shifts.',
    ctaLabel: 'Open Morse Oscillator',
  },
  {
    id: 'thermodynamics-phase',
    category: 'theoretical',
    indexLabel: 'Theory 09 · Chemical Thermodynamics',
    title: 'Gibbs Free Energy & Equilibrium Well',
    scopeMeta: '$\\Delta G^\\circ(T)$ Crossover · Van’t Hoff $K_{\\mathrm{eq}}$ · Extent $\\xi$',
    description:
      'Explore temperature-driven spontaneity flips, crossover temperatures $T^*$, reaction quotient driving forces, and convex Gibbs energy wells across reaction extent.',
    ctaLabel: 'Open Thermodynamics Explorer',
  },
  {
    id: 'speciation-equilibria',
    category: 'theoretical',
    indexLabel: 'Theory 10 · Ionic Equilibria',
    title: 'Polyprotic Speciation & Bjerrum Diagrams',
    scopeMeta: '$\\alpha_k(\\mathrm{pH})$ · Sillén Log Plot · Van Slyke $\\beta$',
    description:
      'Trace fractional protonation states, logarithmic Sillén-Bjerrum concentration lines, average bound protons, and Van Slyke buffer capacity from $\\mathrm{pH}\\;0\\text{ to }14$.',
    ctaLabel: 'Open Speciation Explorer',
  },
  {
    id: 'particle-box',
    category: 'theoretical',
    indexLabel: 'Theory 11 · Quantum Mechanics',
    title: 'Particle in a Box & Polyene FEMO',
    scopeMeta: '$E_n \\propto n^2/L^2$ · Finite Tunneling · $\\lambda_{\\max}$',
    description:
      'Compare infinite and finite square-well eigenstates, barrier tunneling probabilities, and free-electron $\\mathrm{HOMO} \\to \\mathrm{LUMO}$ absorptions in conjugated polyenes.',
    ctaLabel: 'Open Quantum Well',
  },
  {
    id: 'huckel-mo',
    category: 'theoretical',
    indexLabel: 'Theory 12 · Conjugated Pi Systems',
    title: 'Hückel Molecular Orbital Explorer',
    scopeMeta: 'Frost Circle · $\\mathrm{DE}_\\pi$ · Coulson $p_{rs},\\;q_r$',
    description:
      'Diagonalize topological $\\pi$-Hamiltonians for cyclic, linear, and heterocyclic systems to inspect Frost–Musulin circles, LCAO $p_z$ lobes, and $4n+2$ aromaticity.',
    ctaLabel: 'Open Hückel MO',
  },
];

const CHEMISTRY_TOOLS: ToolEntry[] = [...LAB_TOOLS, ...THEORETICAL_TOOLS];

function ToolCard({
  tool,
  onNavigate,
}: {
  tool: ToolEntry;
  onNavigate: (page: PageId) => void;
}) {
  const isLab = tool.category === 'lab';
  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-colors hover:border-slate-300">
      <div>
        <p
          className={`text-xs font-medium ${
            isLab ? 'text-emerald-700' : 'text-blue-700'
          }`}
        >
          {tool.indexLabel}
        </p>
        <h3 className="mt-1.5 font-serif text-xl font-semibold text-slate-900">
          <a
            href={`#${tool.id}`}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(tool.id);
            }}
            className="hover:text-blue-700 transition-colors"
          >
            {tool.title}
          </a>
        </h3>
        <p className="mt-1 text-xs text-slate-500">
          <KatexProse text={tool.scopeMeta} />
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          <KatexProse text={tool.description} />
        </p>
      </div>

      <div className="mt-6 border-t border-slate-100 pt-4">
        <a
          href={`#${tool.id}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(tool.id);
          }}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
        >
          {tool.ctaLabel}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </article>
  );
}

export function ChemistryToolsSection({
  activePage,
  onNavigate,
}: ChemistryToolsSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | ToolCategory>('all');
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [switcherQuery, setSwitcherQuery] = useState('');
  const [mobileGroupTab, setMobileGroupTab] = useState<ToolCategory>('lab');
  const switcherRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const isOverview = activePage === 'chemistry-tools';
  const activeIndex = CHEMISTRY_TOOLS.findIndex((t) => t.id === activePage);
  const activeTool = activeIndex >= 0 ? CHEMISTRY_TOOLS[activeIndex] : undefined;
  const prevTool =
    activeIndex >= 0
      ? CHEMISTRY_TOOLS[(activeIndex - 1 + CHEMISTRY_TOOLS.length) % CHEMISTRY_TOOLS.length]
      : undefined;
  const nextTool =
    activeIndex >= 0 ? CHEMISTRY_TOOLS[(activeIndex + 1) % CHEMISTRY_TOOLS.length] : undefined;

  useEffect(() => {
    setSwitcherOpen(false);
    setSwitcherQuery('');
    if (activeTool) {
      setMobileGroupTab(activeTool.category);
    }
  }, [activePage, activeTool]);

  useEffect(() => {
    if (!switcherOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (switcherRef.current && !switcherRef.current.contains(e.target as Node)) {
        setSwitcherOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSwitcherOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [switcherOpen]);

  const normalizedQuery = switcherQuery.trim().toLowerCase();
  const matchesQuery = (tool: ToolEntry) => {
    if (!normalizedQuery) return true;
    const cleanScope = tool.scopeMeta.replace(/[\\${}]/g, '').toLowerCase();
    return (
      tool.title.toLowerCase().includes(normalizedQuery) ||
      cleanScope.includes(normalizedQuery) ||
      tool.indexLabel.toLowerCase().includes(normalizedQuery)
    );
  };

  const activeCategoryIdx = activeTool
    ? activeTool.category === 'lab'
      ? LAB_TOOLS.findIndex((t) => t.id === activeTool.id)
      : THEORETICAL_TOOLS.findIndex((t) => t.id === activeTool.id)
    : -1;
  const activeBadgeLabel =
    activeTool && activeCategoryIdx >= 0
      ? `${activeTool.category === 'lab' ? 'Lab' : 'Theory'} ${String(activeCategoryIdx + 1).padStart(2, '0')}`
      : '';

  return (
    <div className="bg-slate-50">
      {/* Dedicated Tool Sub-Navigation Bar (compact single-row across all modules) */}
      {!isOverview && activeTool && (
        <div className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
            <div className="flex min-w-0 items-center gap-2 text-xs font-medium text-slate-600">
              <a
                href="#chemistry-tools"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('chemistry-tools');
                }}
                className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:text-blue-800 hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Chemistry Tools
              </a>
              <span aria-hidden="true" className="hidden md:inline shrink-0 text-slate-300">
                /
              </span>
              <span
                className={`hidden md:inline shrink-0 font-medium ${
                  activeTool.category === 'lab' ? 'text-emerald-700' : 'text-blue-700'
                }`}
              >
                {activeTool.category === 'lab' ? 'Lab Simulation' : 'Theoretical Simulation'}
              </span>
              <span aria-hidden="true" className="shrink-0 text-slate-300">
                /
              </span>
              <span className="truncate text-slate-700">{activeTool.title}</span>
            </div>

            <nav
              aria-label="Chemistry tools switcher"
              className="flex items-center gap-1.5 self-start sm:self-auto shrink-0"
            >
              {prevTool && (
                <button
                  type="button"
                  onClick={() => onNavigate(prevTool.id)}
                  aria-label={`Previous tool: ${prevTool.title}`}
                  title={`Previous: ${prevTool.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}

              <div ref={switcherRef} className="relative">
                <button
                  type="button"
                  aria-haspopup="true"
                  aria-expanded={switcherOpen}
                  onClick={() => {
                    setSwitcherOpen((prev) => {
                      const next = !prev;
                      if (next) {
                        window.setTimeout(() => searchInputRef.current?.focus(), 20);
                      }
                      return next;
                    });
                  }}
                  className="inline-flex h-8 max-w-[240px] items-center justify-between gap-2 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-800 hover:border-slate-300 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 cursor-pointer sm:max-w-[300px]"
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    <span
                      className={`font-mono text-[11px] font-semibold shrink-0 ${
                        activeTool.category === 'lab' ? 'text-emerald-700' : 'text-blue-700'
                      }`}
                    >
                      {activeBadgeLabel}
                    </span>
                    <span className="text-slate-300 shrink-0" aria-hidden="true">
                      ·
                    </span>
                    <span className="truncate">{activeTool.title}</span>
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 shrink-0 text-slate-500 transition-transform ${
                      switcherOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {switcherOpen && (
                  <div
                    role="dialog"
                    aria-label="Quick experiment and tool switcher"
                    className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,700px)] rounded-xl border border-slate-200 bg-white p-3.5 shadow-lg sm:left-auto sm:right-0"
                  >
                    {/* Top Search + Mobile Category Switch */}
                    <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 pb-3">
                      <div className="relative flex-1 min-w-[180px]">
                        <Search
                          className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          ref={searchInputRef}
                          type="text"
                          value={switcherQuery}
                          onChange={(e) => setSwitcherQuery(e.target.value)}
                          placeholder="Filter experiments or topics..."
                          className="h-8 w-full rounded-md border border-slate-200 bg-slate-50 pl-8 pr-7 text-xs text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:bg-white focus:outline-none"
                        />
                        {switcherQuery && (
                          <button
                            type="button"
                            onClick={() => setSwitcherQuery('')}
                            aria-label="Clear filter"
                            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      {/* Mobile-only category select so small screens show one column cleanly */}
                      <select
                        aria-label="Filter mobile tool directory group"
                        value={mobileGroupTab}
                        onChange={(e) => setMobileGroupTab(e.target.value as 'lab' | 'theoretical')}
                        className="h-8 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-800 focus:border-blue-600 focus:bg-white focus:outline-none cursor-pointer sm:hidden"
                      >
                        <option value="lab">Labs ({LAB_TOOLS.length})</option>
                        <option value="theoretical">Theory ({THEORETICAL_TOOLS.length})</option>
                      </select>
                    </div>

                    {/* Two-Column Directory (Zero Scrolling on Desktop) */}
                    <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Column 1: Lab Simulations */}
                      <div
                        className={`${
                          mobileGroupTab === 'lab' || normalizedQuery ? 'block' : 'hidden sm:block'
                        }`}
                      >
                        <div className="mb-1.5 flex items-center justify-between px-2 text-[11px] font-semibold text-emerald-700">
                          <span className="inline-flex items-center gap-1.5">
                            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                            Lab Simulation
                          </span>
                          <span className="font-mono tabular-nums">{LAB_TOOLS.length}</span>
                        </div>
                        <div className="space-y-0.5">
                          {LAB_TOOLS.map((tool, idx) => {
                            if (!matchesQuery(tool)) return null;
                            const isSelected = tool.id === activeTool.id;
                            return (
                              <button
                                key={tool.id}
                                type="button"
                                onClick={() => {
                                  setSwitcherOpen(false);
                                  onNavigate(tool.id);
                                }}
                                className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-emerald-50 font-semibold text-emerald-900'
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span
                                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                      isSelected ? 'text-emerald-700' : 'text-slate-400'
                                    }`}
                                  >
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="truncate">{tool.title}</span>
                                </span>
                                {isSelected && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-700" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Column 2: Theoretical Simulations */}
                      <div
                        className={`${
                          mobileGroupTab === 'theoretical' || normalizedQuery
                            ? 'block'
                            : 'hidden sm:block'
                        } sm:border-l sm:border-slate-100 sm:pl-4`}
                      >
                        <div className="mb-1.5 flex items-center justify-between px-2 text-[11px] font-semibold text-blue-700">
                          <span className="inline-flex items-center gap-1.5">
                            <Atom className="h-3.5 w-3.5" aria-hidden="true" />
                            Theoretical Simulation
                          </span>
                          <span className="font-mono tabular-nums">{THEORETICAL_TOOLS.length}</span>
                        </div>
                        <div className="space-y-0.5">
                          {THEORETICAL_TOOLS.map((tool, idx) => {
                            if (!matchesQuery(tool)) return null;
                            const isSelected = tool.id === activeTool.id;
                            return (
                              <button
                                key={tool.id}
                                type="button"
                                onClick={() => {
                                  setSwitcherOpen(false);
                                  onNavigate(tool.id);
                                }}
                                className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-blue-50 font-semibold text-blue-900'
                                    : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2">
                                  <span
                                    className={`font-mono text-[11px] tabular-nums shrink-0 ${
                                      isSelected ? 'text-blue-700' : 'text-slate-400'
                                    }`}
                                  >
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span className="truncate">{tool.title}</span>
                                </span>
                                {isSelected && (
                                  <Check className="h-3.5 w-3.5 shrink-0 text-blue-700" aria-hidden="true" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {normalizedQuery &&
                      !LAB_TOOLS.some(matchesQuery) &&
                      !THEORETICAL_TOOLS.some(matchesQuery) && (
                        <p className="py-4 text-center text-xs text-slate-500">
                          No experiments match &ldquo;{switcherQuery}&rdquo;.
                        </p>
                      )}
                  </div>
                )}
              </div>

              {nextTool && (
                <button
                  type="button"
                  onClick={() => onNavigate(nextTool.id)}
                  aria-label={`Next tool: ${nextTool.title}`}
                  title={`Next: ${nextTool.title}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer shrink-0"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </nav>
          </div>
        </div>
      )}

      {/* Tools Hub Overview vs. Dedicated Tool View */}
      {isOverview ? (
        <section className="border-b border-slate-200 bg-slate-50 py-14 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-medium text-blue-700">Interactive Reference Suite</p>
                <h1 className="mt-1.5 font-serif text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                  Chemistry Tools
                </h1>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  Organized into interactive 3D laboratory apparatus simulations and theoretical
                  computational models for electronic structure, bonding, and stoichiometry.
                </p>
              </div>

              {/* Category Filter Dropdown */}
              <div className="flex flex-col gap-1 self-start md:self-auto shrink-0 sm:min-w-[230px]">
                <label
                  htmlFor="chemistry-tools-category"
                  className="text-[11px] font-semibold text-slate-500"
                >
                  Category View
                </label>
                <select
                  id="chemistry-tools-category"
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as 'all' | 'lab' | 'theoretical')
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs sm:text-sm font-medium text-slate-900 shadow-xs focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 cursor-pointer"
                >
                  <option value="all">All Tools ({CHEMISTRY_TOOLS.length})</option>
                  <option value="lab">Lab Simulation ({LAB_TOOLS.length})</option>
                  <option value="theoretical">
                    Theoretical Simulation ({THEORETICAL_TOOLS.length})
                  </option>
                </select>
              </div>
            </div>

            <div className="mt-10 space-y-12">
              {/* Section 1: Lab Simulation */}
              {(categoryFilter === 'all' || categoryFilter === 'lab') && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 text-emerald-700">
                        <FlaskConical className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-slate-900">
                          Lab Simulation
                        </h2>
                        <p className="text-xs text-slate-500">
                          3D benchtop apparatus, classical particle experiments, and volumetric titration.
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-medium text-emerald-700 tabular-nums">
                      {LAB_TOOLS.length} Modules
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {LAB_TOOLS.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}

              {/* Section 2: Theoretical Simulation */}
              {(categoryFilter === 'all' || categoryFilter === 'theoretical') && (
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-blue-200 bg-blue-50 text-blue-700">
                        <Atom className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-serif text-2xl font-semibold text-slate-900">
                          Theoretical Simulation
                        </h2>
                        <p className="text-xs text-slate-500">
                          <KatexProse text={'Quantum wavefunctions, Hückel $\\pi$-MOs, VSEPR geometry, HSAB descriptors, crystal field theory, thermodynamics, and exact stoichiometry.'} />
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-medium text-blue-700 tabular-nums">
                      {THEORETICAL_TOOLS.length} Modules
                    </span>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {THEORETICAL_TOOLS.map((tool) => (
                      <ToolCard key={tool.id} tool={tool} onNavigate={onNavigate} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      ) : (
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
              <div className="h-96 animate-pulse rounded-xl border border-slate-200 bg-white" />
            </div>
          }
        >
          {activePage === 'periodic-table' && <PeriodicTableSection />}
          {activePage === 'atomic-orbitals' && <AtomicOrbitalsSection />}
          {activePage === 'molecular-orbitals' && <MolecularOrbitalsSection />}
          {activePage === 'molecular-geometry' && <VseprWorkbench />}
          {activePage === 'hsab' && <HsabSection />}
          {activePage === 'crystal-field' && <CrystalFieldSection />}
          {activePage === 'cathode-ray' && <CathodeRaySection />}
          {activePage === 'gold-foil' && <GoldFoilSection />}
          {activePage === 'oil-drop' && <OilDropSection />}
          {activePage === 'titration' && <TitrationSection />}
          {activePage === 'spectrophotometry' && <SpectrophotometrySection />}
          {activePage === 'calorimetry' && <CalorimetrySection />}
          {activePage === 'galvanic-cell' && <GalvanicCellSection />}
          {activePage === 'flame-test' && <FlameTestSection />}
          {activePage === 'gas-laws' && <GasLawsSection />}
          {activePage === 'kinetics-lab' && <KineticsSection />}
          {activePage === 'electrolysis-lab' && <ElectrolysisSection />}
          {activePage === 'distillation-lab' && <DistillationSection />}
          {activePage === 'equation-balancer' && <EquationBalancerSection />}
          {activePage === 'morse-oscillator' && <MorseOscillatorSection />}
          {activePage === 'thermodynamics-phase' && <ThermodynamicsSection />}
          {activePage === 'speciation-equilibria' && <SpeciationSection />}
          {activePage === 'particle-box' && <ParticleBoxSection />}
          {activePage === 'huckel-mo' && <HuckelMoSection />}
        </Suspense>
      )}
    </div>
  );
}
