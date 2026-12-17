import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import type { ChemistryVisualId } from '../types/chemistryLectures';

type VisualProps = { visualId: ChemistryVisualId };
type LazyVisualComponent = LazyExoticComponent<ComponentType<VisualProps>>;

const PetrucciVisuals = lazy(() => import('./chemVisuals/PetrucciVisuals'));
const Ch01_02Visuals = lazy(() => import('./chemVisuals/Ch01_02Visuals'));
const Ch03_04Visuals = lazy(() => import('./chemVisuals/Ch03_04Visuals'));
const Ch05_06Visuals = lazy(() => import('./chemVisuals/Ch05_06Visuals'));
const Ch07_08Visuals = lazy(() => import('./chemVisuals/Ch07_08Visuals'));

const VISUAL_MAP: Record<ChemistryVisualId, LazyVisualComponent> = {
  'chem-density-sigfigs': PetrucciVisuals,
  'chem-atomic-mass-isotopes': PetrucciVisuals,
  'chem-stoichiometry-yield': PetrucciVisuals,
  'chem-ideal-real-gas': PetrucciVisuals,
  'chem-clausius-phase': PetrucciVisuals,
  'chem-colligative-props': PetrucciVisuals,
  'chem-nuclear-decay': PetrucciVisuals,
  'chem-bohr-rydberg': Ch01_02Visuals,
  'chem-particle-box': Ch01_02Visuals,
  'chem-radial-nodes': Ch01_02Visuals,
  'chem-slater-zeff': Ch01_02Visuals,
  'chem-vsepr-dipoles': Ch01_02Visuals,
  'chem-lcao-mo': Ch01_02Visuals,
  'chem-morse-anharmonic': Ch01_02Visuals,
  'chem-huckel-frost': Ch01_02Visuals,
  'chem-calorimetry-cpcv': Ch03_04Visuals,
  'chem-boltzmann-entropy': Ch03_04Visuals,
  'chem-vant-hoff': Ch03_04Visuals,
  'chem-vle-raoult': Ch03_04Visuals,
  'chem-gibbs-extent': Ch03_04Visuals,
  'chem-titration-curve': Ch03_04Visuals,
  'chem-polyprotic-alpha': Ch03_04Visuals,
  'chem-ksp-solubility': Ch03_04Visuals,
  'chem-rate-orders': Ch05_06Visuals,
  'chem-consecutive-kinetics': Ch05_06Visuals,
  'chem-michaelis-menten': Ch05_06Visuals,
  'chem-eyring-arrhenius': Ch05_06Visuals,
  'chem-nernst-cell': Ch05_06Visuals,
  'chem-faraday-electrolysis': Ch05_06Visuals,
  'chem-pourbaix-map': Ch05_06Visuals,
  'chem-cv-randles': Ch05_06Visuals,
  'chem-cft-splitting': Ch07_08Visuals,
  'chem-hsab-frontier': Ch07_08Visuals,
  'chem-dcd-backbonding': Ch07_08Visuals,
  'chem-organometallic-cycle': Ch07_08Visuals,
  'chem-chair-conformers': Ch07_08Visuals,
  'chem-sn1-sn2-profile': Ch07_08Visuals,
  'chem-felkin-anh': Ch07_08Visuals,
  'chem-hammett-lfer': Ch07_08Visuals,
};

export const CHEM_VISUAL_TITLES: Record<ChemistryVisualId, string> = {
  'chem-density-sigfigs': 'Visual Intuition: Density & Propagated Significant Figures',
  'chem-atomic-mass-isotopes': 'Visual Intuition: Isotopic Mass Spectrometry & Average Atomic Mass',
  'chem-stoichiometry-yield': 'Visual Intuition: Limiting Reactant & Theoretical Yield',
  'chem-ideal-real-gas': 'Visual Intuition: Ideal Gas Law vs. van der Waals Real Gas Z',
  'chem-clausius-phase': 'Visual Intuition: Clausius–Clapeyron Vapor Pressure Curve',
  'chem-colligative-props': 'Visual Intuition: Boiling-Point Elevation & Freezing-Point Depression',
  'chem-nuclear-decay': 'Visual Intuition: First-Order Nuclear Decay & Radiometric Dating',
  'chem-bohr-rydberg': 'Visual Intuition: Hydrogenic Transitions & Spectral Series',
  'chem-particle-box': 'Visual Intuition: 1D Box Wavefunctions & Polyene FEMO',
  'chem-radial-nodes': 'Visual Intuition: Radial Probability & Nodal Counting',
  'chem-slater-zeff': 'Visual Intuition: Slater Shielding & Effective Nuclear Charge',
  'chem-vsepr-dipoles': 'Visual Intuition: VSEPR Symmetry & Dipole Cancellation',
  'chem-lcao-mo': 'Visual Intuition: Diatomic MO Diagrams & s–p Mixing',
  'chem-morse-anharmonic': 'Visual Intuition: Harmonic vs. Anharmonic Morse Oscillator',
  'chem-huckel-frost': 'Visual Intuition: Frost Polygons & Hückel 4n+2 Aromaticity',
  'chem-calorimetry-cpcv': 'Visual Intuition: Equipartition Heat Capacities',
  'chem-boltzmann-entropy': 'Visual Intuition: Two-Level Boltzmann Population & Entropy',
  'chem-vant-hoff': 'Visual Intuition: Van’t Hoff Plot & Equilibrium Shift',
  'chem-vle-raoult': 'Visual Intuition: Raoult–Dalton Vapor Enrichment',
  'chem-gibbs-extent': 'Visual Intuition: Gibbs Reaction Extent Well G(ξ)',
  'chem-titration-curve': 'Visual Intuition: Weak Acid Titration & Buffer Zone',
  'chem-polyprotic-alpha': 'Visual Intuition: Polyprotic Speciation Fractions α_k(pH)',
  'chem-ksp-solubility': 'Visual Intuition: Common-Ion Solubility Suppression',
  'chem-rate-orders': 'Visual Intuition: Integrated Rate Decay Orders',
  'chem-consecutive-kinetics': 'Visual Intuition: Bateman Consecutive Intermediate Peak',
  'chem-michaelis-menten': 'Visual Intuition: Michaelis–Menten Enzyme Saturation',
  'chem-eyring-arrhenius': 'Visual Intuition: Arrhenius Rate Temperature Acceleration',
  'chem-nernst-cell': 'Visual Intuition: Nernst Cell Voltage vs. Reaction Quotient',
  'chem-faraday-electrolysis': 'Visual Intuition: Faraday Electroplating Coulometry',
  'chem-pourbaix-map': 'Visual Intuition: Iron Pourbaix E_SHE–pH Stability Probe',
  'chem-cv-randles': 'Visual Intuition: Cyclic Voltammetry Randles–Ševčík Scaling',
  'chem-cft-splitting': 'Visual Intuition: Crystal Field Spin States & CFSE',
  'chem-hsab-frontier': 'Visual Intuition: Klopman–Salem Charge vs. Orbital Control',
  'chem-dcd-backbonding': 'Visual Intuition: Metal-Carbonyl Backbonding & ν_CO Shift',
  'chem-organometallic-cycle': 'Visual Intuition: Pd(0)/Pd(II) Catalytic Cycle Stepper',
  'chem-chair-conformers': 'Visual Intuition: Cyclohexane A-Value Equilibrium',
  'chem-sn1-sn2-profile': 'Visual Intuition: SN2 vs. SN1 Free-Energy Coordinate',
  'chem-felkin-anh': 'Visual Intuition: Felkin–Anh vs. Cram Chelate Selectivity',
  'chem-hammett-lfer': 'Visual Intuition: Hammett ρσ Reactivity Slope',
};

export function ChemistryLectureVisuals({ visualId }: VisualProps) {
  const Component = VISUAL_MAP[visualId] ?? PetrucciVisuals;
  return (
    <Suspense
      fallback={
        <div className="my-5 h-44 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
      }
    >
      <Component visualId={visualId} />
    </Suspense>
  );
}
