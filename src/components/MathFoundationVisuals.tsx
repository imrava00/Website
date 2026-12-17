import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import type { SectionVisualId } from '../data/mathFoundationSyllabus';

interface MathFoundationVisualsProps {
  visualId: SectionVisualId;
}

type ChapterVisualProps = { visualId: SectionVisualId };
type LazyChapterVisual = LazyExoticComponent<ComponentType<ChapterVisualProps>>;

const Ch01Visuals = lazy(() => import('./mathVisuals/Ch01Visuals'));
const Ch02Visuals = lazy(() => import('./mathVisuals/Ch02Visuals'));
const Ch03Visuals = lazy(() => import('./mathVisuals/Ch03Visuals'));
const Ch04Visuals = lazy(() => import('./mathVisuals/Ch04Visuals'));
const Ch05Visuals = lazy(() => import('./mathVisuals/Ch05Visuals'));
const Ch06Visuals = lazy(() => import('./mathVisuals/Ch06Visuals'));
const Ch07Visuals = lazy(() => import('./mathVisuals/Ch07Visuals'));
const Ch08Visuals = lazy(() => import('./mathVisuals/Ch08Visuals'));
const Ch09Visuals = lazy(() => import('./mathVisuals/Ch09Visuals'));
const Ch10Visuals = lazy(() => import('./mathVisuals/Ch10Visuals'));
const Ch11Visuals = lazy(() => import('./mathVisuals/Ch11Visuals'));
const Ch12Visuals = lazy(() => import('./mathVisuals/Ch12Visuals'));
const Ch13Visuals = lazy(() => import('./mathVisuals/Ch13Visuals'));
const Ch14Visuals = lazy(() => import('./mathVisuals/Ch14Visuals'));
const Ch15Visuals = lazy(() => import('./mathVisuals/Ch15Visuals'));
const Ch16Visuals = lazy(() => import('./mathVisuals/Ch16Visuals'));

const VISUAL_CHAPTER_MAP: Record<SectionVisualId, LazyChapterVisual> = {
  'partial-sums-convergence': Ch01Visuals,
  'convergence-tests-comparison': Ch01Visuals,
  'alternating-series-bounds': Ch01Visuals,
  'taylor-series-approximation': Ch01Visuals,
  'argand-conjugate-geometry': Ch02Visuals,
  'euler-roots-unity': Ch02Visuals,
  'complex-log-hyperbolic': Ch02Visuals,
  'matrix-algebra-transforms': Ch03Visuals,
  'linear-systems-rref': Ch03Visuals,
  'determinants-inner-products': Ch03Visuals,
  'eigenvalues-diagonalization': Ch03Visuals,
  'calculus-tangent-extrema': Ch04Visuals,
  'calculus-riemann-ftc': Ch04Visuals,
  'calculus-improper-gaussian': Ch04Visuals,
  'calculus-polar-cylindrical': Ch04Visuals,
  'calculus-mvt-convexity': Ch04Visuals,
  'partial-total-exactness': Ch05Visuals,
  'chain-rule-cyclic-implicit': Ch05Visuals,
  'jacobian-area-thermo': Ch05Visuals,
  'hessian-lagrange-optimization': Ch05Visuals,
  'double-integral-fubini': Ch06Visuals,
  'triple-centroid-inertia': Ch06Visuals,
  'curvilinear-multiple-integrals': Ch06Visuals,
  'parametric-surface-area': Ch06Visuals,
  'vector-triple-frenet': Ch07Visuals,
  'grad-div-curl-fields': Ch07Visuals,
  'line-integrals-potentials': Ch07Visuals,
  'greens-gauss-stokes': Ch07Visuals,
  'curvilinear-del-operators': Ch07Visuals,
  'fourier-partial-sums': Ch08Visuals,
  'fourier-symmetry-gibbs': Ch08Visuals,
  'fourier-complex-parseval': Ch08Visuals,
  'fourier-transform-pairs': Ch08Visuals,
  'fourier-convolution-uncertainty': Ch08Visuals,
  'ode-slope-integrating': Ch09Visuals,
  'ode-damping-phase': Ch09Visuals,
  'ode-driven-resonance': Ch09Visuals,
  'ode-laplace-poles': Ch09Visuals,
  'ode-systems-phase-plane': Ch09Visuals,
  'ode-runge-kutta': Ch09Visuals,
  'var-euler-lagrange': Ch10Visuals,
  'var-isoperimetric': Ch10Visuals,
  'var-hamilton-lagrange': Ch10Visuals,
  'var-rayleigh-ritz': Ch10Visuals,
  'tensor-index-notation': Ch11Visuals,
  'tensor-cartesian-transform': Ch11Visuals,
  'tensor-general-metric': Ch11Visuals,
  'tensor-covariant-derivative': Ch11Visuals,
  'spec-gamma-factorial': Ch12Visuals,
  'spec-beta-elliptic': Ch12Visuals,
  'spec-erf-incomplete': Ch12Visuals,
  'spec-stirling-laplace': Ch12Visuals,
  'series-frobenius-hermite': Ch13Visuals,
  'series-frobenius-indicial': Ch13Visuals,
  'series-legendre-harmonics': Ch13Visuals,
  'series-laguerre-bessel': Ch13Visuals,
  'series-sturm-liouville': Ch13Visuals,
  'pde-characteristics-wave': Ch14Visuals,
  'pde-diffusion-cartesian': Ch14Visuals,
  'pde-cylindrical-spherical': Ch14Visuals,
  'pde-greens-transforms': Ch14Visuals,
  'complex-analytic-conformal': Ch15Visuals,
  'complex-cauchy-contours': Ch15Visuals,
  'complex-laurent-residues': Ch15Visuals,
  'complex-contour-applications': Ch15Visuals,
  'prob-combinatorics-bayes': Ch16Visuals,
  'prob-distributions-moments': Ch16Visuals,
  'prob-clt-boltzmann': Ch16Visuals,
  'prob-regression-errors': Ch16Visuals,
};

export function MathFoundationVisuals({ visualId }: MathFoundationVisualsProps) {
  const ChapterVisualComponent = VISUAL_CHAPTER_MAP[visualId] ?? Ch01Visuals;

  return (
    <Suspense
      fallback={
        <div className="my-6 h-80 animate-pulse rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" />
      }
    >
      <ChapterVisualComponent visualId={visualId} />
    </Suspense>
  );
}
