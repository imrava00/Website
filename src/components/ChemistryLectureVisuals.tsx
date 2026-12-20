import { lazy, Suspense } from 'react';
import type { ChemistryVisualId } from '../types/chemistryLectures';

const PetrucciVisuals = lazy(() => import('./chemVisuals/PetrucciVisuals'));
const Ch24Visuals = lazy(() => import('./chemVisuals/Ch24Visuals'));
const Ch26Visuals = lazy(() => import('./chemVisuals/Ch26Visuals'));
const Ch27Visuals = lazy(() => import('./chemVisuals/Ch27Visuals'));

export const CHEM_VISUAL_TITLES: Record<ChemistryVisualId, string> = {
  'chem-stoichiometry-yield': 'Visual Intuition: Limiting Reactant & Theoretical Yield',
  'chem-optical-isomers': String.raw`Visual Intuition: Optical Isomers (Enantiomers), Mirror Planes & $\Delta/\Lambda$ Chirality`,
  'chem-lft-jahn-teller': String.raw`Visual Intuition: LFT $\pi$-Bonding Control of $\Delta_o$ & Jahn-Teller Elongation`,
  'chem-uvvis-color-selection': String.raw`Visual Intuition: Complementary Color Wheel, Selection Rules & UV-Vis Spectra`,
  'chem-alkane-conformations': String.raw`Visual Intuition: Newman Projection Torsional Energy & Chair Cyclohexane Flip`,
  'chem-organic-stereochemistry': String.raw`Visual Intuition: Organic Stereochemistry, CIP $(R)/(S)$ Chirality, Meso Symmetry & $(E)/(Z)$ Alkenes`,
  'chem-sn-e-mechanisms': String.raw`Mechanism: $\mathrm{S_N2}$, $\mathrm{S_N1}$, and Anti-Periplanar $\mathrm{E2}$ Electron Flow`,
  'chem-alkene-addition-mechanisms': String.raw`Mechanism: Markovnikov $\ce{HBr}$, Bromonium *Anti*-Addition & Radical $\ce{HBr}/\ce{ROOR}$`,
  'chem-aromatic-eas-mechanisms': String.raw`Mechanism: $\mathrm{EAS}$ Nitration (Wheland Complex) & $\mathrm{S_NAr}$ Meisenheimer Pathway`,
  'chem-carbonyl-mechanisms': String.raw`Mechanism: $107^\circ$ Burgi-Dunitz Addition vs. Nucleophilic Acyl Substitution`,
  'chem-enolate-mechanisms': String.raw`Mechanism: Aldol Enolate $\ce{C-C}$ Coupling & $1,4$-Michael Conjugate Addition`,
  'chem-pericyclic-polymer-mechanisms': String.raw`Mechanism: Radical Chain-Growth Polymerization`,
};

export function ChemistryLectureVisuals({ visualId }: { visualId: ChemistryVisualId }) {
  const isCh24 =
    visualId === 'chem-optical-isomers' ||
    visualId === 'chem-lft-jahn-teller' ||
    visualId === 'chem-uvvis-color-selection';
  const isCh26 =
    visualId === 'chem-alkane-conformations' ||
    visualId === 'chem-organic-stereochemistry';
  const isCh27 =
    visualId === 'chem-sn-e-mechanisms' ||
    visualId === 'chem-alkene-addition-mechanisms' ||
    visualId === 'chem-aromatic-eas-mechanisms' ||
    visualId === 'chem-carbonyl-mechanisms' ||
    visualId === 'chem-enolate-mechanisms' ||
    visualId === 'chem-pericyclic-polymer-mechanisms';
  return (
    <Suspense
      fallback={
        <div className="my-5 h-56 animate-pulse rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900" />
      }
    >
      {isCh24 ? (
        <Ch24Visuals visualId={visualId} />
      ) : isCh26 ? (
        <Ch26Visuals visualId={visualId} />
      ) : isCh27 ? (
        <Ch27Visuals visualId={visualId} />
      ) : (
        <PetrucciVisuals visualId={visualId} />
      )}
    </Suspense>
  );
}
