import { lazy, Suspense } from 'react';
import type { ChemistryVisualId } from '../types/chemistryLectures';

const PetrucciVisuals = lazy(() => import('./chemVisuals/PetrucciVisuals'));

export const CHEM_VISUAL_TITLES: Record<ChemistryVisualId, string> = {
  'chem-stoichiometry-yield': 'Visual Intuition: Limiting Reactant & Theoretical Yield',
};

export function ChemistryLectureVisuals({ visualId }: { visualId: ChemistryVisualId }) {
  return (
    <Suspense
      fallback={
        <div className="my-5 h-56 animate-pulse rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900" />
      }
    >
      <PetrucciVisuals visualId={visualId} />
    </Suspense>
  );
}
