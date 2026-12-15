import type { PageId } from '../App';

export type LectureSectionStatus = 'published' | 'planned';

export type SectionVisualId =
  | 'partial-sums-convergence'
  | 'convergence-tests-comparison'
  | 'alternating-series-bounds'
  | 'taylor-series-approximation'
  | 'argand-conjugate-geometry'
  | 'euler-roots-unity'
  | 'complex-log-hyperbolic'
  | 'matrix-algebra-transforms'
  | 'linear-systems-rref'
  | 'determinants-inner-products'
  | 'eigenvalues-diagonalization'
  | 'calculus-tangent-extrema'
  | 'calculus-riemann-ftc'
  | 'calculus-improper-gaussian'
  | 'calculus-polar-cylindrical'
  | 'partial-total-exactness'
  | 'chain-rule-cyclic-implicit'
  | 'jacobian-area-thermo'
  | 'hessian-lagrange-optimization'
  | 'double-integral-fubini'
  | 'triple-centroid-inertia'
  | 'curvilinear-multiple-integrals'
  | 'parametric-surface-area'
  | 'vector-triple-frenet'
  | 'grad-div-curl-fields'
  | 'line-integrals-potentials'
  | 'greens-gauss-stokes'
  | 'curvilinear-del-operators'
  | 'fourier-partial-sums'
  | 'fourier-symmetry-gibbs'
  | 'fourier-complex-parseval'
  | 'fourier-transform-pairs'
  | 'fourier-convolution-uncertainty'
  | 'ode-slope-integrating'
  | 'ode-damping-phase'
  | 'ode-driven-resonance'
  | 'ode-laplace-poles'
  | 'ode-systems-phase-plane'
  | 'ode-runge-kutta'
  | 'var-euler-lagrange'
  | 'var-isoperimetric'
  | 'var-hamilton-lagrange'
  | 'var-rayleigh-ritz'
  | 'tensor-index-notation'
  | 'tensor-cartesian-transform'
  | 'tensor-general-metric'
  | 'tensor-covariant-derivative'
  | 'spec-gamma-factorial'
  | 'spec-beta-elliptic'
  | 'spec-erf-incomplete'
  | 'spec-stirling-laplace';

export interface WorkedExampleItem {
  id: string;
  number: string;
  title: string;
  promptTex: string;
  stepsNote?: string;
  solutionTex: string;
}

export interface PracticeProblemItem {
  id: string;
  number: string;
  title: string;
  difficulty: 'Foundational' | 'Standard' | 'Derivation';
  promptTex: string;
  hintTex?: string;
  solutionTex: string;
}

export interface FormulaReferenceItem {
  name: string;
  formulaTex: string;
  conditionNote: string;
}

export interface LectureSubsectionBlock {
  id: string;
  heading: string;
  bodyTex: string;
}

export interface MathSectionEntry {
  id: string;
  chapterNumber: number;
  sectionCode: string; // e.g. "1.1"
  title: string;
  status: LectureSectionStatus;
  estimatedMinutes: number;
  prerequisites: string[]; // section IDs
  chemistryConnections?: Array<{ pageId: PageId; label: string; context: string }>;
  learningObjectives: string[];
  /** Present when status === 'published' */
  overviewTex?: string;
  lectureBlocks?: LectureSubsectionBlock[];
  visualId?: SectionVisualId;
  workedExamples?: WorkedExampleItem[];
  practiceProblems?: PracticeProblemItem[];
  formulaSheet?: FormulaReferenceItem[];
  commonMistakes?: string[];
}

export interface MathChapterGroup {
  number: number;
  title: string;
  subtitle: string;
  sections: MathSectionEntry[];
}

export const MATH_CHAPTERS: MathChapterGroup[] = [
  {
    number: 1,
    title: 'Infinite Series, Power Series',
    subtitle: 'Sequences, partial sums, convergence tests, Taylor expansions, and perturbation approximations.',
    sections: [
      {
        id: '1-1',
        chapterNumber: 1,
        sectionCode: '1.1',
        title: 'Infinite Sequences, Partial Sums, and Geometric Series',
        status: 'published',
        estimatedMinutes: 25,
        prerequisites: [],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Successive radioactive decay generations and geometric half-life progressions.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Anharmonic vibrational ladder sums and partition-function expansions.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish carefully between the limit of individual terms $a_n$ and the limit of partial sums $S_N$.`,
          String.raw`Derive the exact closed form for a finite geometric partial sum $S_N$ without memorizing by inspection.`,
          String.raw`Apply the divergence test correctly and recognize why $a_n \to 0$ is necessary but never sufficient for convergence.`,
        ],
        overviewTex: String.raw`In physical chemistry and theoretical physics, exact closed-form integrals or algebraic roots are rare. We routinely expand partition functions, electrostatic multipole potentials, and vibrational anharmonicities into infinite sums. Before differentiating or truncating any infinite series, we must know precisely what it means for an infinite sum to equal a finite number.

A common first mistake is treating $\sum_{n=0}^\infty a_n$ as ordinary addition carried out infinitely many times. Addition is only defined for finitely many terms; an infinite series is strictly defined as the \textbf{limit of a sequence of finite partial sums}.`,
        lectureBlocks: [
          {
            id: 'sec-1-1-partial-sums',
            heading: '1. Partial Sums and the Definition of Convergence',
            bodyTex: String.raw`Suppose we are given an infinite sequence of numbers $a_0, a_1, a_2, \dots$ (sometimes indexed starting at $n=1$). Rather than attempting to add infinitely many numbers at once, we form the $N$-th \textbf{partial sum} by stopping after a finite number of terms:

\begin{definition}[Sequence of Partial Sums]
Given an infinite series $\sum_{n=0}^{\infty} a_n$, its $N$-th partial sum is the finite sum
\begin{equation}
S_N = \sum_{n=0}^{N} a_n = a_0 + a_1 + a_2 + \cdots + a_N.
\end{equation}
The infinite series \textbf{converges} to the sum $S$ if and only if the sequence of partial sums $\{S_N\}$ approaches a finite limit as $N \to \infty$:
\begin{equation}
S = \lim_{N \to \infty} S_N.
\end{equation}
If $\lim_{N \to \infty} S_N$ does not exist as a finite real (or complex) number, whether because $S_N \to \pm\infty$ or because $S_N$ oscillates without settling, the series \textbf{diverges}.
\end{definition}

Notice how clean this reframing is: every question about an infinite series becomes an ordinary calculus question about the limit of a sequence $\{S_N\}$.`,
          },
          {
            id: 'sec-1-1-geometric',
            heading: '2. Derivation of the Geometric Series',
            bodyTex: String.raw`A \textbf{geometric series} is one in which the ratio between consecutive terms is a constant $r$:
$$a_0 + a_0 r + a_0 r^2 + \cdots = \sum_{n=0}^{\infty} a_0 r^n, \qquad (a_0 \neq 0).$$
Instead of guessing its sum, we derive the exact finite partial sum $S_N$ by shifting and subtracting:

\begin{theorem}[Finite & Infinite Geometric Series]
For any constant ratio $r \neq 1$, the finite sum of the first $N+1$ terms is
\begin{equation}
S_N = \sum_{n=0}^{N} a_0 r^n = \dfrac{a_0\,(1 - r^{N+1})}{1 - r}.
\end{equation}
Consequently, the infinite series $\sum_{n=0}^\infty a_0 r^n$ converges if and only if $|r| < 1$, in which case
\begin{equation}
\sum_{n=0}^{\infty} a_0 r^n = \dfrac{a_0}{1 - r}, \qquad |r| < 1.
\end{equation}
\end{theorem}

\begin{proof}
Write out the finite sum $S_N$ and multiply every term by $r$:
\begin{align*}
S_N &= a_0 + a_0 r + a_0 r^2 + \cdots + a_0 r^N, \\
r S_N &= a_0 r + a_0 r^2 + \cdots + a_0 r^N + a_0 r^{N+1}.
\end{align*}
Subtracting the second line from the first cancels every intermediate power of $r$ cleanly:
$$S_N - r S_N = a_0 - a_0 r^{N+1} \implies (1 - r) S_N = a_0(1 - r^{N+1}).$$
For $r \neq 1$, dividing by $1-r$ yields $S_N = \dfrac{a_0(1 - r^{N+1})}{1-r}$. Now take $N \to \infty$:
\begin{itemize}
  \item If $|r| < 1$, then $r^{N+1} \to 0$, so $S_N \to \dfrac{a_0}{1 - r}$.
  \item If $|r| > 1$, then $|r|^{N+1} \to \infty$, so $S_N$ diverges.
  \item If $r = 1$, $S_N = (N+1)a_0 \to \pm\infty$; if $r = -1$, $S_N$ alternates between $a_0$ and $0$ and has no limit.
\end{itemize}
\end{proof}

\begin{remark}[Remainder Estimate]
When $|r| < 1$, the truncation error made by stopping at $S_N$ is known exactly:
$$R_N = S - S_N = \sum_{n=N+1}^{\infty} a_0 r^n = \dfrac{a_0 r^{N+1}}{1 - r}.$$
\end{remark}`,
          },
          {
            id: 'sec-1-1-divergence-test',
            heading: '3. The Preliminary (Divergence) Test',
            bodyTex: String.raw`Before investing effort in elaborate convergence tests, always inspect the $n$-th term $a_n$ itself.

\begin{theorem}[$n$-th Term Test for Divergence]
If $\sum_{n=0}^{\infty} a_n$ converges to a finite sum $S$, then necessarily
$$\lim_{n \to \infty} a_n = 0.$$
Equivalently (the contrapositive): if $\lim_{n \to \infty} a_n \neq 0$ or the limit fails to exist, then the series \textbf{must diverge}.
\end{theorem}

\begin{proof}
Because $S_n = S_{n-1} + a_n$, we can write $a_n = S_n - S_{n-1}$. If $\lim_{n \to \infty} S_n = S$ exists and is finite, then $\lim_{n \to \infty} S_{n-1} = S$ as well, so
$$\lim_{n \to \infty} a_n = \lim_{n \to \infty} S_n - \lim_{n \to \infty} S_{n-1} = S - S = 0.$$
\end{proof}

\textbf{Critical Warning:} The converse is \emph{false}. Seeing $\lim_{n\to\infty} a_n = 0$ tells you only that the series \emph{might} converge, never that it \emph{does} converge. The harmonic series $\sum_{n=1}^\infty \dfrac{1}{n}$ satisfies $\dfrac{1}{n} \to 0$, yet its partial sums grow logarithmically without bound ($\approx \ln N + \gamma$).`,
          },
        ],
        visualId: 'partial-sums-convergence',
        workedExamples: [
          {
            id: 'ex-1-1-1',
            number: 'Example 1.1.1',
            title: 'Shifted Indexing & Rewriting into Standard Geometric Form',
            promptTex: String.raw`Determine whether the series $\displaystyle \sum_{n=2}^{\infty} \dfrac{3^{n+1}}{5^n}$ converges, and if so, find its exact sum.`,
            stepsNote: String.raw`Notice the starting index is $n = 2$, not $n = 0$. Factor out powers carefully so $a_{\text{first}}$ is literally the $n = 2$ term.`,
            solutionTex: String.raw`\textbf{Step 1: Identify the $n$-th term and test the ratio.}
Let $a_n = \dfrac{3^{n+1}}{5^n} = 3 \left(\dfrac{3}{5}\right)^n$. Since consecutive terms satisfy $\dfrac{a_{n+1}}{a_n} = \dfrac{3}{5}$, this is a geometric series with ratio $r = \dfrac{3}{5}$.

\textbf{Step 2: Check the convergence condition.}
Because $|r| = \dfrac{3}{5} < 1$, the series converges.

\textbf{Step 3: Identify the true first term $a_{\text{first}}$.}
Do \emph{not} blindly substitute $a_0 = 3$ into $\dfrac{a_0}{1-r}$! The sum begins at $n = 2$, so the actual leading term is
$$a_{\text{first}} = a_2 = \dfrac{3^{2+1}}{5^2} = \dfrac{27}{25}.$$

\textbf{Step 4: Shift the index ($k = n - 2$) to verify.}
\begin{align*}
\sum_{n=2}^{\infty} \dfrac{3^{n+1}}{5^n} &= \sum_{k=0}^{\infty} \dfrac{3^{k+3}}{5^{k+2}} = \dfrac{27}{25} \sum_{k=0}^{\infty} \left(\dfrac{3}{5}\right)^k \\
&= \dfrac{27}{25} \cdot \dfrac{1}{1 - \dfrac{3}{5}} = \dfrac{27}{25} \cdot \dfrac{5}{2} = \dfrac{27}{10}.
\end{align*}`,
          },
          {
            id: 'ex-1-1-2',
            number: 'Example 1.1.2',
            title: 'Telescoping Partial Sums (When Terms Cancel Algebraically)',
            promptTex: String.raw`Find the $N$-th partial sum $S_N$ of $\displaystyle \sum_{n=1}^{\infty} \dfrac{1}{n(n+2)}$ and evaluate its infinite sum.`,
            stepsNote: String.raw`Use partial fractions to rewrite the general term, then write $S_N$ explicitly for $N \ge 3$ to watch the cancellation.`,
            solutionTex: String.raw`\textbf{Step 1: Partial fraction decomposition.}
$$\dfrac{1}{n(n+2)} = \dfrac{A}{n} + \dfrac{B}{n+2} \implies 1 = A(n+2) + B n.$$
Setting $n = 0$ gives $A = \dfrac{1}{2}$; setting $n = -2$ gives $B = -\dfrac{1}{2}$. Thus:
$$a_n = \dfrac{1}{2}\left(\dfrac{1}{n} - \dfrac{1}{n+2}\right).$$

\textbf{Step 2: Write out $S_N$ explicitly without skipping terms.}
Notice the terms are spaced two indices apart ($n$ vs. $n+2$), so two front terms and two tail terms survive:
\begin{align*}
S_N &= \dfrac{1}{2}\Big[ \left(1 - \dfrac{1}{3}\right) + \left(\dfrac{1}{2} - \dfrac{1}{4}\right) + \left(\dfrac{1}{3} - \dfrac{1}{5}\right) + \cdots \\
&\qquad\quad + \left(\dfrac{1}{N-1} - \dfrac{1}{N+1}\right) + \left(\dfrac{1}{N} - \dfrac{1}{N+2}\right) \Big] \\
&= \dfrac{1}{2}\left(1 + \dfrac{1}{2} - \dfrac{1}{N+1} - \dfrac{1}{N+2}\right).
\end{align*}

\textbf{Step 3: Take $N \to \infty$.}
As $N \to \infty$, both $\dfrac{1}{N+1} \to 0$ and $\dfrac{1}{N+2} \to 0$, leaving
$$S = \lim_{N\to\infty} S_N = \dfrac{1}{2}\left(1 + \dfrac{1}{2}\right) = \dfrac{3}{4}.$$`,
          },
          {
            id: 'ex-1-1-3',
            number: 'Example 1.1.3',
            title: 'Physical Application: Quantum Partition Function of a Harmonic Ladder',
            promptTex: String.raw`A quantum harmonic oscillator has non-degenerate energy levels $E_n = \left(n + \dfrac{1}{2}\right)\hbar\omega$ for $n = 0, 1, 2, \dots$. Evaluate the canonical partition function $\displaystyle Z(\beta) = \sum_{n=0}^{\infty} e^{-\beta E_n}$ where $\beta = \dfrac{1}{k_{\mathrm{B}} T} > 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Factor out the zero-point energy term.}
$$Z(\beta) = \sum_{n=0}^{\infty} e^{-\beta \hbar\omega (n + 1/2)} = e^{-\beta\hbar\omega/2} \sum_{n=0}^{\infty} \left(e^{-\beta\hbar\omega}\right)^n.$$

\textbf{Step 2: Check the geometric ratio.}
Because $T > 0$ and $\omega > 0$, we have $\beta\hbar\omega > 0$, so $r = e^{-\beta\hbar\omega} \in (0, 1)$. Thus $|r| < 1$ holds at all positive temperatures.

\textbf{Step 3: Sum the geometric series and express symmetrically.}
\begin{align*}
Z(\beta) &= \dfrac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}} = \dfrac{1}{e^{\beta\hbar\omega/2} - e^{-\beta\hbar\omega/2}} \\
&= \dfrac{1}{2\sinh\!\left(\dfrac{\beta\hbar\omega}{2}\right)}.
\end{align*}`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-1-1-1',
            number: '1.1.1',
            title: 'Preliminary Divergence Screening',
            difficulty: 'Foundational',
            promptTex: String.raw`Does the series $\displaystyle \sum_{n=1}^{\infty} \dfrac{2n^2 + 3}{5n^2 - n + 1}$ converge or diverge? Justify rigorously.`,
            hintTex: String.raw`Check $\lim_{n\to\infty} a_n$ before attempting any partial-sum algebra.`,
            solutionTex: String.raw`Compute the limit of the $n$-th term by dividing numerator and denominator by $n^2$:
$$\lim_{n\to\infty} a_n = \lim_{n\to\infty} \dfrac{2 + 3/n^2}{5 - 1/n + 1/n^2} = \dfrac{2}{5} \neq 0.$$
By the $n$-th Term Test for Divergence, the series \textbf{diverges}.`,
          },
          {
            id: 'prob-1-1-2',
            number: '1.1.2',
            title: 'Coupled Geometric Differences',
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the exact sum of $\displaystyle \sum_{n=1}^{\infty} \dfrac{2^n - (-1)^n}{4^n}$.`,
            hintTex: String.raw`Split into two geometric series only after checking each piece converges individually.`,
            solutionTex: String.raw`First examine the two component series:
$$\sum_{n=1}^{\infty} \left(\dfrac{2}{4}\right)^n = \sum_{n=1}^{\infty} \left(\dfrac{1}{2}\right)^n \quad\text{and}\quad \sum_{n=1}^{\infty} \left(-\dfrac{1}{4}\right)^n.$$
Both have $|r| < 1$ ($\dfrac{1}{2} < 1$ and $\dfrac{1}{4} < 1$), so linearity of convergent series applies:
\begin{align*}
\sum_{n=1}^{\infty} \left(\dfrac{1}{2}\right)^n &= \dfrac{\dfrac{1}{2}}{1 - \dfrac{1}{2}} = 1, \\
\sum_{n=1}^{\infty} \left(-\dfrac{1}{4}\right)^n &= \dfrac{-\dfrac{1}{4}}{1 - \left(-\dfrac{1}{4}\right)} = -\dfrac{1}{5}.
\end{align*}
Subtracting gives
$$S = 1 - \left(-\dfrac{1}{5}\right) = \dfrac{6}{5}.$$`,
          },
          {
            id: 'prob-1-1-3',
            number: '1.1.3',
            title: 'Logarithmic Telescoping Series',
            difficulty: 'Derivation',
            promptTex: String.raw`Find the $N$-th partial sum $S_N$ of $\displaystyle \sum_{n=1}^{\infty} \ln\!\left(\dfrac{n+1}{n}\right)$ and determine whether the series converges.`,
            hintTex: String.raw`Use $\ln(a/b) = \ln a - \ln b$ to write $S_N$ explicitly.`,
            solutionTex: String.raw`Write $a_n = \ln(n+1) - \ln(n)$. Then the $N$-th partial sum is
\begin{align*}
S_N &= (\ln 2 - \ln 1) + (\ln 3 - \ln 2) + \cdots + (\ln(N+1) - \ln N) \\
&= \ln(N+1) - \ln 1 = \ln(N+1).
\end{align*}
Notice that $\lim_{n\to\infty} a_n = \lim_{n\to\infty} \ln\!\left(1 + \dfrac{1}{n}\right) = 0$, yet $\lim_{N\to\infty} S_N = \lim_{N\to\infty} \ln(N+1) = +\infty$. Therefore the series \textbf{diverges}.`,
          },
          {
            id: 'prob-1-1-4',
            number: '1.1.4',
            title: 'Determining Parameter Values for a Target Sum',
            difficulty: 'Standard',
            promptTex: String.raw`Find all real values of $x$ for which the series $\displaystyle \sum_{n=0}^{\infty} (2x - 1)^n$ converges, and solve for $x$ if the sum equals $\dfrac{3}{4}$.`,
            solutionTex: String.raw`This is a geometric series with $a_0 = 1$ and $r = 2x - 1$. It converges if and only if
$$|2x - 1| < 1 \iff -1 < 2x - 1 < 1 \iff 0 < x < 1.$$
Within $x \in (0, 1)$, its sum is
$$S(x) = \dfrac{1}{1 - (2x - 1)} = \dfrac{1}{2 - 2x}.$$
Setting $\dfrac{1}{2 - 2x} = \dfrac{3}{4}$ gives $6 - 6x = 4 \implies x = \dfrac{1}{3}$, which indeed lies inside $(0, 1)$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Partial Sum Definition',
            formulaTex: String.raw`\displaystyle S_N = \sum_{n=0}^{N} a_n, \qquad S = \lim_{N\to\infty} S_N`,
            conditionNote: 'Converges iff the finite limit exists',
          },
          {
            name: 'Finite Geometric Sum',
            formulaTex: String.raw`\displaystyle \sum_{n=0}^{N} a_0 r^n = \dfrac{a_0(1 - r^{N+1})}{1 - r}`,
            conditionNote: String.raw`Valid for all $r \neq 1$`,
          },
          {
            name: 'Infinite Geometric Sum',
            formulaTex: String.raw`\displaystyle \sum_{n=n_0}^{\infty} a\,r^{n-n_0} = \dfrac{a}{1 - r}`,
            conditionNote: String.raw`Converges iff $|r| < 1$`,
          },
          {
            name: 'Divergence Test',
            formulaTex: String.raw`\displaystyle \lim_{n\to\infty} a_n \neq 0 \implies \sum a_n \text{ diverges}`,
            conditionNote: String.raw`Necessary condition only; $a_n \to 0$ proves nothing alone`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming $a_n \to 0$ guarantees convergence. Remember Problem 1.1.3 and the harmonic series.`,
          String.raw`Using $\dfrac{a_0}{1 - r}$ when the index starts at $n = 1$ or $n = 2$ without substituting the true leading term.`,
          String.raw`Splitting a divergent difference like $\sum (a_n - b_n)$ before verifying that $\sum a_n$ and $\sum b_n$ each converge individually.`,
        ],
      },
      {
        id: '1-2',
        chapterNumber: 1,
        sectionCode: '1.2',
        title: 'Convergence Tests: Comparison, Integral, and Ratio Tests',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['1-1'],
        chemistryConnections: [
          {
            pageId: 'slater-shielding',
            label: 'Slater Screening & Radial Tail',
            context: 'Comparing factorial vs. exponential decay in radial orbital normalization.',
          },
        ],
        learningObjectives: [
          String.raw`Use the Integral Test to establish the $p$-series benchmark threshold $p > 1$.`,
          String.raw`Apply Direct and Limit Comparison Tests cleanly by matching asymptotic power-law behavior.`,
          String.raw`Compute the D'Alembert Ratio Test limit $\rho$ and interpret $\rho < 1$, $\rho > 1$, and $\rho = 1$.`,
        ],
        overviewTex: String.raw`Geometric and telescoping series are exceptional because we can write their $N$-th partial sum $S_N$ in closed form. Most series encountered in quantum mechanics and statistical thermodynamics do not have elementary closed forms for $S_N$. Instead, we determine whether $\lim_{N\to\infty} S_N$ exists by comparing the tail decay rate against benchmark series whose behavior we understand completely.

In this section we restrict attention to \textbf{positive-term series} ($a_n > 0$ for all large $n$). Because $S_N = S_{N-1} + a_N$ is strictly increasing, a positive-term series \emph{never} oscillates: it either converges to a finite ceiling or diverges to $+\infty$.`,
        lectureBlocks: [
          {
            id: 'sec-1-2-integral',
            heading: String.raw`1. The Integral Test and the $p$-Series Benchmark`,
            bodyTex: String.raw`Think of a sum $\sum_{n=1}^{\infty} f(n)$ as a Riemann sum of unit-width rectangles. If $f(x)$ is continuous, positive, and decreasing for $x \ge 1$, then the rectangles with heights $f(2), f(3), \dots$ sit \emph{underneath} the curve $y = f(x)$, while the rectangles with heights $f(1), f(2), \dots$ sit \emph{above} it:
$$\int_1^{N+1} f(x)\,dx \;\le\; \sum_{n=1}^{N} f(n) \;\le\; f(1) + \int_1^{N} f(x)\,dx.$$

\begin{theorem}[Integral Test & $p$-Series Criterion]
Let $f(x)$ be continuous, positive, and monotonically decreasing for $x \ge n_0$, with $a_n = f(n)$. Then $\sum_{n=n_0}^{\infty} a_n$ converges if and only if the improper integral $\int_{n_0}^{\infty} f(x)\,dx$ converges to a finite number.

In particular, the \textbf{$p$-series}
\begin{equation}
\sum_{n=1}^{\infty} \dfrac{1}{n^p} \qquad \text{converges if } p > 1, \quad \text{and diverges if } p \le 1.
\end{equation}
\end{theorem}

\begin{proof}[Proof of the $p$-Series Threshold]
For $p > 0$, $f(x) = x^{-p}$ is continuous, positive, and decreasing on $[1, \infty)$.
\begin{itemize}
  \item If $p = 1$, $\int_1^R \dfrac{dx}{x} = \ln R \to +\infty$ as $R \to \infty$, proving the harmonic series $\sum \dfrac{1}{n}$ diverges.
  \item If $p \neq 1$, $\int_1^R x^{-p}\,dx = \dfrac{R^{1-p} - 1}{1 - p}$. When $p > 1$, $1 - p < 0$, so $R^{1-p} \to 0$ and the integral equals the finite value $\dfrac{1}{p - 1}$. When $p < 1$, $1 - p > 0$, so $R^{1-p} \to +\infty$.
\end{itemize}
Finally, if $p \le 0$, $a_n = n^{-p} \not\to 0$, so divergence follows from the $n$-th term test.
\end{proof}`,
          },
          {
            id: 'sec-1-2-comparison',
            heading: '2. Direct Comparison vs. Limit Comparison',
            bodyTex: String.raw`Once we possess the geometric series ($|r|<1$) and the $p$-series ($p>1$) as rulers, we can test messy rational or radical expressions by looking only at their dominant behavior for large $n$.

\begin{theorem}[Comparison Tests for Positive Series]
Suppose $a_n > 0$ and $b_n > 0$ for all $n \ge n_0$.
\begin{enumerate}
  \item \textbf{Direct Comparison:} If $a_n \le b_n$ and $\sum b_n$ converges, then $\sum a_n$ converges. Conversely, if $a_n \ge b_n$ and $\sum b_n$ diverges, then $\sum a_n$ diverges.
  \item \textbf{Limit Comparison:} Compute $L = \lim_{n\to\infty} \dfrac{a_n}{b_n}$. If $0 < L < \infty$, then $\sum a_n$ and $\sum b_n$ \textbf{both converge or both diverge}.
\end{enumerate}
\end{theorem}

\begin{remark}[Why Limit Comparison Is Preferred]
Direct inequalities can fail because of annoying lower-order signs (for example, comparing $\dfrac{1}{n^2 - 3n}$ directly against $\dfrac{1}{n^2}$ goes the wrong way!). Limit comparison ignores finite initial terms and lower-order perturbations automatically: simply take the leading power of $n$ in numerator and denominator to pick $b_n$.
\end{remark}`,
          },
          {
            id: 'sec-1-2-ratio',
            heading: '3. The Ratio Test (Workhorse for Factorials & Powers)',
            bodyTex: String.raw`When terms contain factorials $n!$, exponentials $x^n$, or products like $1\cdot 3 \cdot 5 \cdots (2n-1)$, the ratio of consecutive terms $a_{n+1}/a_n$ simplifies dramatically.

\begin{theorem}[D'Alembert's Ratio Test]
For a series with nonzero terms $a_n$, compute
\begin{equation}
\rho = \lim_{n\to\infty} \left| \dfrac{a_{n+1}}{a_n} \right|.
\end{equation}
\begin{itemize}
  \item If $\rho < 1$, the series converges (in fact, absolutely).
  \item If $\rho > 1$ (or $\rho = \infty$), the series diverges.
  \item If $\rho = 1$, the Ratio Test is \textbf{inconclusive}; you must use another test (such as $p$-series or Comparison).
\end{itemize}
\end{theorem}

Notice why $\rho = 1$ gives no answer: both $\sum \dfrac{1}{n}$ (divergent) and $\sum \dfrac{1}{n^2}$ (convergent) yield $\rho = 1$!`,
          },
        ],
        visualId: 'convergence-tests-comparison',
        workedExamples: [
          {
            id: 'ex-1-2-1',
            number: 'Example 1.2.1',
            title: 'Limit Comparison with Dominant Asymptotics',
            promptTex: String.raw`Test for convergence: $\displaystyle \sum_{n=2}^{\infty} \dfrac{\sqrt{n} + 4}{n^2 - n + 1}$.`,
            solutionTex: String.raw`\textbf{Step 1: Determine the large-$n$ scaling.}
For large $n$, the numerator behaves like $n^{1/2}$ and the denominator behaves like $n^2$. Thus
$$a_n \sim \dfrac{n^{1/2}}{n^2} = \dfrac{1}{n^{3/2}}.$$
Choose the benchmark series $\sum_{n=2}^{\infty} b_n$ with $b_n = \dfrac{1}{n^{3/2}}$.

\textbf{Step 2: Evaluate the Limit Comparison ratio.}
\begin{align*}
L = \lim_{n\to\infty} \dfrac{a_n}{b_n} &= \lim_{n\to\infty} \left(\dfrac{\sqrt{n}+4}{n^2 - n + 1} \cdot n^{3/2}\right) \\
&= \lim_{n\to\infty} \dfrac{n^2 + 4 n^{3/2}}{n^2 - n + 1} = 1.
\end{align*}

\textbf{Step 3: Conclude using the $p$-series benchmark.}
Since $0 < L = 1 < \infty$, both series share the same fate. Because $\sum b_n = \sum n^{-3/2}$ is a $p$-series with $p = \dfrac{3}{2} > 1$, it converges. Therefore the given series \textbf{converges}.`,
          },
          {
            id: 'ex-1-2-2',
            number: 'Example 1.2.2',
            title: 'Ratio Test on Factorials and Exponential Powers',
            promptTex: String.raw`Determine whether $\displaystyle \sum_{n=1}^{\infty} \dfrac{n^n}{n!\,3^n}$ converges or diverges.`,
            solutionTex: String.raw`\textbf{Step 1: Form the ratio $\left|\dfrac{a_{n+1}}{a_n}\right|$ carefully.}
\begin{align*}
\dfrac{a_{n+1}}{a_n} &= \dfrac{(n+1)^{n+1}}{(n+1)!\,3^{n+1}} \cdot \dfrac{n!\,3^n}{n^n} \\
&= \dfrac{(n+1)\,(n+1)^n}{(n+1)\,n!} \cdot \dfrac{n!}{n^n} \cdot \dfrac{1}{3} \\
&= \dfrac{1}{3} \left(\dfrac{n+1}{n}\right)^n = \dfrac{1}{3} \left(1 + \dfrac{1}{n}\right)^n.
\end{align*}

\textbf{Step 2: Take the limit $n \to \infty$.}
Recall the fundamental exponential limit $\lim_{n\to\infty} \left(1 + \dfrac{1}{n}\right)^n = e \approx 2.71828$. Hence:
$$\rho = \lim_{n\to\infty} \dfrac{a_{n+1}}{a_n} = \dfrac{e}{3} \approx 0.9061 < 1.$$

\textbf{Step 3: Conclude.}
Since $\rho = \dfrac{e}{3} < 1$, the series \textbf{converges} by the Ratio Test.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-1-2-1',
            number: '1.2.1',
            title: 'Integral Test with Substitution',
            difficulty: 'Standard',
            promptTex: String.raw`Determine whether $\displaystyle \sum_{n=2}^{\infty} \dfrac{1}{n\,(\ln n)^2}$ converges or diverges.`,
            hintTex: String.raw`Check that $f(x) = \dfrac{1}{x(\ln x)^2}$ is positive and decreasing on $[2, \infty)$, then substitute $u = \ln x$.`,
            solutionTex: String.raw`For $x \ge 2$, $x(\ln x)^2 > 0$ is strictly increasing, so $f(x) = \dfrac{1}{x(\ln x)^2}$ is positive, continuous, and decreasing. Compute the improper integral with $u = \ln x$, $du = \dfrac{dx}{x}$:
$$\int_2^{\infty} \dfrac{dx}{x(\ln x)^2} = \int_{\ln 2}^{\infty} u^{-2}\,du = \left[ -\dfrac{1}{u} \right]_{\ln 2}^{\infty} = \dfrac{1}{\ln 2} < \infty.$$
Because the improper integral converges, the series \textbf{converges} by the Integral Test.`,
          },
          {
            id: 'prob-1-2-2',
            number: '1.2.2',
            title: 'Ratio Test vs. Inconclusive Boundary',
            difficulty: 'Standard',
            promptTex: String.raw`Test $\displaystyle \sum_{n=1}^{\infty} \dfrac{(n!)^2}{(2n)!}$ for convergence.`,
            solutionTex: String.raw`Compute the consecutive term ratio:
$$\dfrac{a_{n+1}}{a_n} = \dfrac{((n+1)!)^2}{(2n+2)!} \cdot \dfrac{(2n)!}{(n!)^2} = \dfrac{(n+1)^2}{(2n+2)(2n+1)} = \dfrac{n+1}{2(2n+1)}.$$
Taking the limit:
$$\rho = \lim_{n\to\infty} \dfrac{n+1}{4n+2} = \dfrac{1}{4} < 1.$$
By the Ratio Test, the series \textbf{converges}.`,
          },
          {
            id: 'prob-1-2-3',
            number: '1.2.3',
            title: 'Asymptotic Screening with Trigonometric Boundedness',
            difficulty: 'Derivation',
            promptTex: String.raw`Use a comparison test to determine whether $\displaystyle \sum_{n=1}^{\infty} \dfrac{2 + \sin n}{\sqrt{n^3 + n}}$ converges.`,
            solutionTex: String.raw`Since $-1 \le \sin n \le 1$, every numerator satisfies $1 \le 2 + \sin n \le 3$, and the denominator satisfies $\sqrt{n^3 + n} > \sqrt{n^3} = n^{3/2}$. Thus for all $n \ge 1$:
$$0 < \dfrac{2 + \sin n}{\sqrt{n^3 + n}} \le \dfrac{3}{n^{3/2}}.$$
Because $\sum_{n=1}^\infty \dfrac{3}{n^{3/2}} = 3\sum_{n=1}^\infty n^{-3/2}$ converges ($p = \dfrac{3}{2} > 1$), the given series \textbf{converges} by Direct Comparison.`,
          },
        ],
        formulaSheet: [
          {
            name: String.raw`$p$-Series Criterion`,
            formulaTex: String.raw`\displaystyle \sum_{n=1}^{\infty} \dfrac{1}{n^p} \;\text{ converges iff }\; p > 1`,
            conditionNote: String.raw`Diverges for $p \le 1$ (including the $p = 1$ harmonic series)`,
          },
          {
            name: 'Limit Comparison Test',
            formulaTex: String.raw`\displaystyle L = \lim_{n\to\infty} \dfrac{a_n}{b_n} \in (0, \infty)`,
            conditionNote: String.raw`Positive terms: $\sum a_n$ and $\sum b_n$ converge or diverge together`,
          },
          {
            name: 'Ratio Test',
            formulaTex: String.raw`\displaystyle \rho = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|`,
            conditionNote: String.raw`$\rho < 1$ converges; $\rho > 1$ diverges; $\rho = 1$ inconclusive`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to verify that $f(x)$ is decreasing before applying the Integral Test.`,
          String.raw`Stopping when the Ratio Test returns $\rho = 1$ and concluding convergence or divergence; $\rho = 1$ requires switching tests.`,
        ],
      },
      {
        id: '1-3',
        chapterNumber: 1,
        sectionCode: '1.3',
        title: 'Alternating Series, Absolute Convergence, and Conditional Sums',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['1-1', '1-2'],
        chemistryConnections: [
          {
            pageId: 'crystal-field',
            label: 'Crystal Field & Lattice Splitting',
            context: 'Alternating electrostatic shell sums and Madelung potential convergence in ionic crystals.',
          },
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Alternating Fourier series expansions of localized wavefunctions across nodal symmetries.',
          },
        ],
        learningObjectives: [
          String.raw`Apply the Leibniz Alternating Series Test cleanly by checking both monotonic decrease ($b_{n+1} \le b_n$) and $\lim_{n\to\infty} b_n = 0$.`,
          String.raw`Bound truncation errors using the Leibniz remainder inequality $|S - S_N| \le |a_{N+1}|$ to determine how many terms guarantee a target precision.`,
          String.raw`Distinguish absolute convergence ($\sum |a_n|$ converges) from conditional convergence ($\sum a_n$ converges while $\sum |a_n|$ diverges) and apply the Generalized Ratio Test.`,
          String.raw`Explain why conditionally convergent series change values under term rearrangement (Riemann Rearrangement Theorem).`,
        ],
        overviewTex: String.raw`In § 1.2 every term was positive, so partial sums could only climb upward. In Fourier expansions, perturbation series, and ionic crystal Madelung potentials, signs flip back and forth. Cancellation between consecutive positive and negative terms can force a series to converge even when the absolute values $|a_n|$ would diverge on their own.

This cancellation splits convergent series into two fundamentally different regimes: rock-solid \textbf{absolute convergence}, which behaves just like finite addition, and delicate \textbf{conditional convergence}, whose sum actually depends on the order in which terms are added.`,
        lectureBlocks: [
          {
            id: 'sec-1-3-leibniz',
            heading: '1. Alternating Series and the Leibniz Test',
            bodyTex: String.raw`An \textbf{alternating series} has terms whose signs strictly flip between positive and negative:
$$\sum_{n=1}^{\infty} (-1)^{n-1} b_n = b_1 - b_2 + b_3 - b_4 + \cdots \qquad \text{or} \qquad \sum_{n=1}^{\infty} (-1)^n b_n,$$
where $b_n = |a_n| > 0$. Unlike positive-term series, an alternating series can converge even if $b_n$ shrinks slowly, provided the magnitudes decrease monotonically to zero.

\begin{theorem}[Leibniz Alternating Series Test]
Let $\sum_{n=1}^{\infty} (-1)^{n-1} b_n$ be an alternating series with $b_n > 0$. If:
\begin{enumerate}
  \item $b_{n+1} \le b_n$ for all $n \ge n_0$ (the magnitudes are eventually nonincreasing), and
  \item $\lim_{n\to\infty} b_n = 0$,
\end{enumerate}
then the alternating series \textbf{converges} to a finite sum $S$.
\end{theorem}

\begin{proof}
Assume $b_{n+1} \le b_n$ from $n = 1$ onward (if it holds from $n_0$, simply separate the first $n_0 - 1$ finite terms). Pair consecutive terms in the even partial sums $S_{2k}$:
$$S_{2k} = (b_1 - b_2) + (b_3 - b_4) + \cdots + (b_{2k-1} - b_{2k}).$$
Because $b_{2j-1} - b_{2j} \ge 0$, we have $S_{2k+2} = S_{2k} + (b_{2k+1} - b_{2k+2}) \ge S_{2k}$, so $\{S_{2k}\}$ is nondecreasing. Rewriting the grouping inside-out gives an upper ceiling:
$$S_{2k} = b_1 - (b_2 - b_3) - (b_4 - b_5) - \cdots - (b_{2k-2} - b_{2k-1}) - b_{2k} \le b_1.$$
Since $\{S_{2k}\}$ is nondecreasing and bounded above by $b_1$, it converges to a finite limit $S = \lim_{k\to\infty} S_{2k}$. Meanwhile, the odd partial sums satisfy $S_{2k+1} = S_{2k} + b_{2k+1}$. Using $\lim_{k\to\infty} b_{2k+1} = 0$, we obtain
$$\lim_{k\to\infty} S_{2k+1} = \lim_{k\to\infty} S_{2k} + \lim_{k\to\infty} b_{2k+1} = S + 0 = S.$$
Because both even and odd subsequences approach the same limit $S$, the full sequence $\{S_N\}$ converges to $S$.
\end{proof}

A remarkable bonus follows directly from this alternating bracketing geometry: the true sum $S$ is always trapped between any two consecutive partial sums $S_N$ and $S_{N+1}$.

\begin{theorem}[Leibniz Remainder Estimate]
If $\sum_{n=1}^{\infty} (-1)^{n-1} b_n$ satisfies the Leibniz hypotheses ($0 < b_{n+1} \le b_n$ and $b_n \to 0$), then for every $N \ge 1$ the truncation error $R_N = S - S_N$ is bounded in magnitude by the very first omitted term:
\begin{equation}
|S - S_N| \le b_{N+1} = |a_{N+1}|.
\end{equation}
Moreover, $S - S_N$ has the exact same sign as the first omitted term $a_{N+1}$.
\end{theorem}

\begin{proof}
From the proof above, the even partial sums approach $S$ from below ($S_{2k} \le S$) while the odd partial sums decrease toward $S$ from above ($S \le S_{2k+1}$). Therefore $S$ lies inside $[S_{2k}, S_{2k+1}]$ and inside $[S_{2k}, S_{2k-1}]$. In either case, the distance from $S_N$ to $S$ cannot exceed the width $|S_{N+1} - S_N| = b_{N+1}$ between consecutive partial sums.
\end{proof}`,
          },
          {
            id: 'sec-1-3-absolute',
            heading: '2. Absolute vs. Conditional Convergence',
            bodyTex: String.raw`Now consider general series $\sum a_n$ whose signs may alternate, vary irregularly (like $\cos n$), or contain blocks of positive and negative terms. We test strength of convergence by taking absolute values first.

\begin{definition}[Absolute and Conditional Convergence]
\begin{itemize}
  \item A series $\sum a_n$ \textbf{converges absolutely} if the series of magnitudes $\sum |a_n|$ converges.
  \item A series $\sum a_n$ \textbf{converges conditionally} if $\sum a_n$ converges, while $\sum |a_n|$ diverges.
\end{itemize}
\end{definition}

Why test $\sum |a_n|$ first whenever possible? Because every positive-term test from § 1.2 (Integral, Comparison, Limit Comparison) applies directly to $|a_n| \ge 0$, and absolute convergence guarantees convergence of the signed series automatically.

\begin{theorem}[Absolute Convergence Implies Convergence]
If $\sum_{n=1}^{\infty} |a_n|$ converges, then $\sum_{n=1}^{\infty} a_n$ also converges, and
$$\left|\sum_{n=1}^{\infty} a_n\right| \le \sum_{n=1}^{\infty} |a_n|.$$
\end{theorem}

\begin{proof}
Define two nonnegative sequences by splitting positive and negative contributions:
$$p_n = \dfrac{|a_n| + a_n}{2}, \qquad q_n = \dfrac{|a_n| - a_n}{2}.$$
Notice that $0 \le p_n \le |a_n|$ and $0 \le q_n \le |a_n|$ for every $n$, and $a_n = p_n - q_n$. Because $\sum |a_n|$ converges, the Direct Comparison Test forces both $\sum p_n$ and $\sum q_n$ to converge. By linearity of convergent series, $\sum a_n = \sum p_n - \sum q_n$ converges as well.
\end{proof}

Compare two benchmark series that illustrate this contrast:
\begin{itemize}
  \item \textbf{Alternating Harmonic Series:} $\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n} = 1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \cdots$ converges (in fact to $\ln 2$) by the Leibniz Test because $b_n = \dfrac{1}{n} \downarrow 0$. However, $\sum_{n=1}^{\infty} \left|\dfrac{(-1)^{n-1}}{n}\right| = \sum_{n=1}^{\infty} \dfrac{1}{n}$ diverges ($p = 1$). Hence the alternating harmonic series is \textbf{conditionally convergent}.
  \item \textbf{Alternating Inverse-Square Series:} $\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n^2}$ satisfies $\sum_{n=1}^{\infty} \dfrac{1}{n^2} = \dfrac{\pi^2}{6} < \infty$ ($p = 2 > 1$), so it is \textbf{absolutely convergent}.
\end{itemize}

This also explains why the \textbf{Generalized Ratio Test} handles arbitrary signs seamlessly: if
$$\rho = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right| < 1,$$
then $\sum |a_n|$ converges by the positive-term Ratio Test, so $\sum a_n$ converges \textbf{absolutely}. If $\rho > 1$, then $|a_n|$ eventually grows without tending to zero, so $\sum a_n$ diverges by the $n$-th term test. Only when $\rho = 1$ is the test inconclusive.`,
          },
          {
            id: 'sec-1-3-rearrangement',
            heading: '3. Conditional Fragility and Riemann Rearrangement',
            bodyTex: String.raw`In finite arithmetic, addition is commutative: $a + b = b + a$. For infinite series, commutativity survives \emph{only} under absolute convergence.

\begin{theorem}[Dirichlet and Riemann Rearrangement]
\begin{enumerate}
  \item If $\sum a_n$ converges \textbf{absolutely}, then every rearrangement of its terms converges to the exact same sum $S$.
  \item If $\sum a_n$ converges \textbf{conditionally}, then the sum of its positive terms alone diverges to $+\infty$ and the sum of its negative terms alone diverges to $-\infty$. Consequently, by reordering its terms, the series can be made to converge to \textbf{any target real number $L$}, or even to diverge to $\pm\infty$.
\end{enumerate}
\end{theorem}

Why does this matter in physics and chemistry? Consider calculating the electrostatic lattice energy (Madelung constant) of an ionic crystal such as $\text{NaCl}$ by summing alternating Coulomb interactions $\sum \pm \dfrac{1}{r_{ij}}$ over all ions. Because $r_{ij}$ grows slowly in 3D while the number of neighbors grows like $r_{ij}^2$, naive radial summation is only conditionally convergent (or even oscillatory depending on surface boundaries). Therefore, you must never rearrange, regroup infinitely, or multiply two series term-by-term unless you have verified \textbf{absolute convergence} (or grouped in physically neutral Evjen cells).`,
          },
        ],
        visualId: 'alternating-series-bounds',
        workedExamples: [
          {
            id: 'ex-1-3-1',
            number: 'Example 1.3.1',
            title: 'Classifying Absolute vs. Conditional Convergence',
            promptTex: String.raw`Determine whether the series $\displaystyle \sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{\sqrt{n + 3}}$ diverges, converges conditionally, or converges absolutely.`,
            stepsNote: String.raw`Always test $\sum |a_n|$ first. If it converges, you are done immediately. Only if $\sum |a_n|$ diverges do you apply the Leibniz Test to $\sum a_n$.`,
            solutionTex: String.raw`\textbf{Step 1: Test for absolute convergence ($\sum |a_n|$).}
Take magnitudes:
$$\sum_{n=1}^{\infty} |a_n| = \sum_{n=1}^{\infty} \dfrac{1}{\sqrt{n + 3}}.$$
Compare against the benchmark $p$-series $b_n = \dfrac{1}{\sqrt{n}} = \dfrac{1}{n^{1/2}}$ via the Limit Comparison Test:
$$L = \lim_{n\to\infty} \dfrac{1/\sqrt{n+3}}{1/\sqrt{n}} = \lim_{n\to\infty} \sqrt{\dfrac{n}{n+3}} = 1 \in (0, \infty).$$
Because $\sum_{n=1}^{\infty} \dfrac{1}{n^{1/2}}$ diverges ($p = \dfrac{1}{2} \le 1$), $\sum |a_n|$ diverges. Thus the series is \emph{not} absolutely convergent.

\textbf{Step 2: Apply the Leibniz Alternating Series Test to $\sum a_n$.}
Let $b_n = \dfrac{1}{\sqrt{n+3}} > 0$:
\begin{enumerate}
  \item \emph{Monotonic decrease:} Since $\sqrt{n+4} > \sqrt{n+3} > 0$, we have $\dfrac{1}{\sqrt{n+4}} < \dfrac{1}{\sqrt{n+3}}$, so $b_{n+1} < b_n$ for all $n \ge 1$.
  \item \emph{Zero limit:} $\lim_{n\to\infty} \dfrac{1}{\sqrt{n+3}} = 0$.
\end{enumerate}
Both Leibniz conditions hold, so $\sum a_n$ converges.

\textbf{Conclusion:} Since $\sum a_n$ converges while $\sum |a_n|$ diverges, the series \textbf{converges conditionally}.`,
          },
          {
            id: 'ex-1-3-2',
            number: 'Example 1.3.2',
            title: 'Leibniz Error Bound and Minimum Term Count',
            promptTex: String.raw`Consider the alternating series $\displaystyle S = \sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n^3}$. Find the smallest cutoff $N$ that guarantees the partial sum $S_N$ is within $10^{-3}$ of the exact sum $S$, and state whether $S_N$ overestimates or underestimates $S$ at that $N$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify the Leibniz hypotheses.}
Here $b_n = \dfrac{1}{n^3} > 0$ is strictly decreasing ($b_{n+1} = \dfrac{1}{(n+1)^3} < \dfrac{1}{n^3} = b_n$) and $\lim_{n\to\infty} \dfrac{1}{n^3} = 0$. Hence the Leibniz Remainder Estimate applies.

\textbf{Step 2: Solve $|S - S_N| \le b_{N+1} \le 10^{-3}$.}
We require
$$\dfrac{1}{(N+1)^3} \le \dfrac{1}{1000} \iff (N+1)^3 \ge 1000 \iff N + 1 \ge 10 \iff N \ge 9.$$
At $N = 9$, $b_{10} = \dfrac{1}{10^3} = 10^{-3}$; because the magnitudes are strictly decreasing, $|S - S_9| = b_{10} - (b_{11} - b_{12}) - \cdots < b_{10} = 10^{-3}$ strictly. Thus $N = 9$ is the smallest cutoff guaranteeing error strictly less than $10^{-3}$.

\textbf{Step 3: Determine the sign of the error at $N = 9$.}
The first omitted term is $a_{10} = \dfrac{(-1)^{10-1}}{10^3} = -\dfrac{1}{1000} < 0$. Because $S - S_9$ has the same sign as $a_{10}$, we have $S < S_9$, meaning $S_9$ \textbf{overestimates} $S$.`,
          },
          {
            id: 'ex-1-3-3',
            number: 'Example 1.3.3',
            title: 'Explicit Riemann Rearrangement of the Alternating Harmonic Series',
            promptTex: String.raw`Given that $\displaystyle \ln 2 = 1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \dfrac{1}{5} - \dfrac{1}{6} + \cdots$, evaluate the rearranged series formed by taking one positive term followed by two negative terms:
$$\left(1 - \dfrac{1}{2} - \dfrac{1}{4}\right) + \left(\dfrac{1}{3} - \dfrac{1}{6} - \dfrac{1}{8}\right) + \left(\dfrac{1}{5} - \dfrac{1}{10} - \dfrac{1}{12}\right) + \cdots.$$`,
            solutionTex: String.raw`\textbf{Step 1: Simplify the first pair inside each bracket.}
For every $k \ge 1$, the $k$-th group has the form $\left(\dfrac{1}{2k-1} - \dfrac{1}{2(2k-1)} - \dfrac{1}{4k}\right)$:
$$\dfrac{1}{2k-1} - \dfrac{1}{2(2k-1)} = \dfrac{1}{2(2k-1)} = \dfrac{1}{4k-2}.$$

\textbf{Step 2: Rewrite the entire grouped series.}
Substituting back into every group gives:
\begin{align*}
&\left(\dfrac{1}{2} - \dfrac{1}{4}\right) + \left(\dfrac{1}{6} - \dfrac{1}{8}\right) + \left(\dfrac{1}{10} - \dfrac{1}{12}\right) + \cdots \\
&\qquad = \dfrac{1}{2}\left(1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \dfrac{1}{5} - \dfrac{1}{6} + \cdots\right).
\end{align*}

\textbf{Step 3: Evaluate the sum.}
Since every term of the original alternating harmonic series appears exactly once (every odd denominator $2k-1$ once, and every even denominator $2(2k-1)$ or $4k$ once), this genuine rearrangement converges to
$$\dfrac{1}{2}\ln 2 \neq \ln 2.$$
This directly illustrates why conditional convergence forbids arbitrary rearrangement!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-1-3-1',
            number: '1.3.1',
            title: 'Logarithmic Alternating Series Classification',
            difficulty: 'Standard',
            promptTex: String.raw`Classify the series $\displaystyle \sum_{n=2}^{\infty} \dfrac{(-1)^n}{n \ln n}$ as absolutely convergent, conditionally convergent, or divergent.`,
            hintTex: String.raw`Test $\sum |a_n|$ with the Integral Test first (recall Problem 1.2.1 with exponent $1$ instead of $2$), then check the Leibniz conditions.`,
            solutionTex: String.raw`\textbf{Step 1: Test $\sum |a_n| = \sum_{n=2}^{\infty} \dfrac{1}{n \ln n}$.}
Let $f(x) = \dfrac{1}{x \ln x}$, which is continuous, positive, and decreasing on $[2, \infty)$. Compute the improper integral using $u = \ln x$, $du = \dfrac{dx}{x}$:
$$\int_2^{\infty} \dfrac{dx}{x \ln x} = \lim_{R\to\infty} \Big[\ln(\ln x)\Big]_2^R = +\infty.$$
By the Integral Test, $\sum |a_n|$ diverges.

\textbf{Step 2: Apply the Leibniz Test to $\sum a_n$.}
Since $n \ln n$ is positive and strictly increasing for $n \ge 2$, $b_n = \dfrac{1}{n \ln n}$ is strictly decreasing with $\lim_{n\to\infty} \dfrac{1}{n \ln n} = 0$. Therefore $\sum a_n$ converges by the Leibniz Test.

\textbf{Conclusion:} The series \textbf{converges conditionally}.`,
          },
          {
            id: 'prob-1-3-2',
            number: '1.3.2',
            title: 'Alternating Divergence Trap',
            difficulty: 'Foundational',
            promptTex: String.raw`Determine whether $\displaystyle \sum_{n=1}^{\infty} \dfrac{(-1)^n n^2}{n^2 + 5}$ converges or diverges.`,
            hintTex: String.raw`Never jump straight to monotonicity without checking $\lim_{n\to\infty} |a_n|$ first.`,
            solutionTex: String.raw`Inspect the limit of the magnitudes $b_n = |a_n|$:
$$\lim_{n\to\infty} |a_n| = \lim_{n\to\infty} \dfrac{n^2}{n^2 + 5} = \lim_{n\to\infty} \dfrac{1}{1 + \dfrac{5}{n^2}} = 1 \neq 0.$$
Because $a_n$ oscillates near $\pm 1$ and never approaches $0$, the $n$-th Term Test for Divergence shows immediately that the series \textbf{diverges}.`,
          },
          {
            id: 'prob-1-3-3',
            number: '1.3.3',
            title: 'Non-Alternating Mixed-Sign Series',
            difficulty: 'Standard',
            promptTex: String.raw`Prove that $\displaystyle \sum_{n=1}^{\infty} \dfrac{\cos\!\left(\dfrac{n\pi}{3}\right)}{n^2}$ converges.`,
            hintTex: String.raw`The signs repeat in blocks ($+,-,-,-,+,+,\dots$) rather than strictly alternating, so Leibniz does not apply. Test absolute convergence instead!`,
            solutionTex: String.raw`Notice that $\cos\!\left(\dfrac{n\pi}{3}\right)$ repeats in blocks of signs rather than strictly alternating, so we cannot use the Leibniz Test. Instead, test absolute convergence:
$$0 \le \left|\dfrac{\cos\!\left(\dfrac{n\pi}{3}\right)}{n^2}\right| \le \dfrac{1}{n^2} \qquad \text{for all } n \ge 1.$$
Because $\sum_{n=1}^{\infty} \dfrac{1}{n^2}$ is a convergent $p$-series ($p = 2 > 1$), the Direct Comparison Test shows $\sum |a_n|$ converges. Since absolute convergence implies convergence, the original series \textbf{converges absolutely} (and therefore converges).`,
          },
          {
            id: 'prob-1-3-4',
            number: '1.3.4',
            title: 'Precision Cutoff for Factorial Alternating Series',
            difficulty: 'Derivation',
            promptTex: String.raw`The exact sum $\displaystyle e^{-1} = \sum_{n=0}^{\infty} \dfrac{(-1)^n}{n!}$ satisfies the Leibniz conditions for $n \ge 1$. Find the smallest integer $N$ such that the partial sum $S_N = \sum_{n=0}^{N} \dfrac{(-1)^n}{n!}$ approximates $e^{-1}$ with error strictly less than $5 \times 10^{-5}$.`,
            solutionTex: String.raw`By the Leibniz Remainder Estimate, the truncation error after $S_N$ satisfies
$$|e^{-1} - S_N| \le |a_{N+1}| = \dfrac{1}{(N+1)!}.$$
Note that for $N \ge 1$, the terms $b_n = \dfrac{1}{n!}$ decrease strictly, so $|e^{-1} - S_N| < \dfrac{1}{(N+1)!}$. We need
$$\dfrac{1}{(N+1)!} \le 5 \times 10^{-5} = \dfrac{1}{20000} \iff (N+1)! \ge 20000.$$
Evaluate consecutive factorials:
$$7! = 5040 < 20000, \qquad 8! = 40320 > 20000.$$
Thus $N + 1 = 8$, giving $N = 7$ (corresponding to $S_7 = \sum_{n=0}^{7} \dfrac{(-1)^n}{n!} \approx 0.367857$, whereas $e^{-1} \approx 0.367879$, an actual error of $2.2 \times 10^{-5} < 5 \times 10^{-5}$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Leibniz Alternating Series Test',
            formulaTex: String.raw`\displaystyle \sum_{n=1}^{\infty} (-1)^{n-1} b_n \;\text{ converges}`,
            conditionNote: String.raw`Requires $b_n > 0$ with $b_{n+1} \le b_n$ and $\lim_{n\to\infty} b_n = 0$`,
          },
          {
            name: 'Leibniz Remainder Bound',
            formulaTex: String.raw`\displaystyle |S - S_N| \le b_{N+1} = |a_{N+1}|`,
            conditionNote: String.raw`Valid under Leibniz hypotheses; sign of $S - S_N$ matches $a_{N+1}$`,
          },
          {
            name: 'Absolute Convergence',
            formulaTex: String.raw`\displaystyle \sum |a_n| \text{ converges} \implies \sum a_n \text{ converges}`,
            conditionNote: 'Safe to rearrange and group terms in any order',
          },
          {
            name: 'Generalized Ratio Test',
            formulaTex: String.raw`\displaystyle \rho = \lim_{n\to\infty} \left|\dfrac{a_{n+1}}{a_n}\right|`,
            conditionNote: String.raw`$\rho < 1$ converges absolutely; $\rho > 1$ diverges; $\rho = 1$ inconclusive`,
          },
        ],
        commonMistakes: [
          String.raw`Applying the Leibniz Test without checking $\lim_{n\to\infty} b_n = 0$ (as in Problem 1.3.2, where $(-1)^n \dfrac{n^2}{n^2+5}$ alternates and decreases toward $1$, so it diverges).`,
          String.raw`Concluding that $\sum a_n$ diverges merely because $\sum |a_n|$ diverges; that only rules out absolute convergence, leaving conditional convergence possible.`,
          String.raw`Applying the Leibniz Test to mixed-sign series like $\sum \dfrac{\cos n}{n^2}$ whose signs do not strictly alternate; use absolute comparison instead.`,
          String.raw`Rearranging or splitting a conditionally convergent series without proving absolute convergence first.`,
        ],
      },
      {
        id: '1-4',
        chapterNumber: 1,
        sectionCode: '1.4',
        title: 'Power Series, Taylor Expansions, and Physical Approximations',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['1-1', '1-2', '1-3'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Taylor expansion of anharmonic bond potentials around equilibrium bond length r_e.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Virial compressibility expansions and small-perturbation thermodynamic laws.',
          },
        ],
        learningObjectives: [
          String.raw`Determine the radius of convergence $R$ and full interval of convergence (including endpoint testing) for any power series centered at $x_0$.`,
          String.raw`Derive Maclaurin and Taylor expansions from $f^{(n)}(x_0)$ and use the benchmark series for $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, and $(1+x)^p$.`,
          String.raw`Construct new expansions rapidly via substitution, term-by-term differentiation, and integration inside the interval of convergence.`,
          String.raw`Bound truncation error using Taylor's Lagrange Remainder Theorem and linearize physical laws in limiting regimes.`,
        ],
        overviewTex: String.raw`In §§ 1.1 to 1.3 our series had fixed numerical terms $a_n$. A \textbf{power series} turns each term into a monomial $c_n (x - x_0)^n$, turning an infinite sum into a function $f(x)$ defined on an interval around $x_0$. Think of a Taylor expansion as an infinite-degree polynomial built to match a function's value, slope, curvature, and all higher derivatives at a single anchor point $x_0$.

Every power series carries a strict domain boundary: its \textbf{radius of convergence} $R$. Inside $|x - x_0| < R$, power series behave almost like ordinary polynomials and can be differentiated or integrated term-by-term; outside $|x - x_0| > R$, truncating higher terms makes approximations worse rather than better.`,
        lectureBlocks: [
          {
            id: 'sec-1-4-power-series',
            heading: '1. Power Series and the Interval of Convergence',
            bodyTex: String.raw`A \textbf{power series} centered at $x_0$ has the general form
$$\sum_{n=0}^{\infty} c_n (x - x_0)^n = c_0 + c_1(x - x_0) + c_2(x - x_0)^2 + \cdots.$$
Because changing $x$ scales every term geometrically by $(x - x_0)$, convergence is governed by a symmetric interval centered at $x_0$.

\begin{theorem}[Radius and Interval of Convergence]
For any power series $\sum_{n=0}^{\infty} c_n (x - x_0)^n$, exactly one of three behaviors holds:
\begin{enumerate}
  \item The series converges only at the center $x = x_0$ ($R = 0$).
  \item The series converges absolutely for all real $x \in (-\infty, \infty)$ ($R = \infty$).
  \item There exists a finite positive \textbf{radius of convergence} $R > 0$ such that the series converges absolutely for $|x - x_0| < R$ and diverges for $|x - x_0| > R$.
\end{enumerate}
Whenever the ratio limit exists, the radius $R$ is given directly by the Generalized Ratio Test:
\begin{equation}
R = \lim_{n\to\infty} \left| \dfrac{c_n}{c_{n+1}} \right|.
\end{equation}
\end{theorem}

\begin{proof}
Apply the Generalized Ratio Test from § 1.3 to the $n$-th term $a_n(x) = c_n(x - x_0)^n$:
\begin{align*}
\rho(x) &= \lim_{n\to\infty} \left|\dfrac{c_{n+1}(x - x_0)^{n+1}}{c_n(x - x_0)^n}\right| \\
&= |x - x_0| \lim_{n\to\infty} \left|\dfrac{c_{n+1}}{c_n}\right| = \dfrac{|x - x_0|}{R}.
\end{align*}
The Ratio Test guarantees absolute convergence whenever $\rho(x) < 1$, which is equivalent to $|x - x_0| < R$, and guarantees divergence whenever $\rho(x) > 1$, meaning $|x - x_0| > R$. At the boundary points $x = x_0 \pm R$, we get $\rho(x) = 1$, where the Ratio Test is inconclusive.
\end{proof}

\textbf{Endpoint Rule:} Finding $R$ never tells you what happens at $x = x_0 - R$ or $x = x_0 + R$. You must substitute each endpoint value separately into $\sum c_n (x - x_0)^n$ and test the resulting numerical series with the Comparison, Integral, or Leibniz tests!`,
          },
          {
            id: 'sec-1-4-taylor',
            heading: '2. Taylor Expansions, Standard Series, and Remainder Error',
            bodyTex: String.raw`Suppose a smooth function $f(x)$ admits a power series representation $f(x) = \sum_{n=0}^{\infty} c_n (x - x_0)^n$ on $|x - x_0| < R$. Differentiating $k$ times term-by-term and evaluating at $x = x_0$ kills every power $(x - x_0)^{n-k}$ except the $n = k$ constant term, leaving $f^{(k)}(x_0) = k!\,c_k$. Solving for $c_k$ yields the Taylor coefficients:

\begin{theorem}[Taylor and Maclaurin Series]
If $f$ can be represented as a power series centered at $x_0$, its unique expansion is the \textbf{Taylor series}
\begin{align}
f(x) &= \sum_{n=0}^{\infty} \dfrac{f^{(n)}(x_0)}{n!} (x - x_0)^n \\
&= f(x_0) + f'(x_0)(x - x_0) + \dfrac{f''(x_0)}{2!}(x - x_0)^2 + \cdots.
\end{align}
When $x_0 = 0$, this is called a \textbf{Maclaurin series}. Truncating at degree $N$ gives the $N$-th \textbf{Taylor polynomial} $T_N(x) = \sum_{n=0}^{N} \dfrac{f^{(n)}(x_0)}{n!}(x - x_0)^n$.
\end{theorem}

How close is $T_N(x)$ to $f(x)$? Taylor's Remainder Theorem bounds the exact discrepancy $R_N(x) = f(x) - T_N(x)$ using the $(N+1)$-st derivative:

\begin{theorem}[Taylor's Theorem with Lagrange Remainder]
If $f$ has $N + 1$ continuous derivatives on an interval containing $x_0$ and $x$, then there exists at least one point $\xi$ strictly between $x_0$ and $x$ such that
\begin{equation}
f(x) - T_N(x) = R_N(x) = \dfrac{f^{(N+1)}(\xi)}{(N+1)!} (x - x_0)^{N+1}.
\end{equation}
Consequently, if $|f^{(N+1)}(t)| \le M$ everywhere between $x_0$ and $x$, then
$$|f(x) - T_N(x)| \le \dfrac{M}{(N+1)!} |x - x_0|^{N+1}.$$
\end{theorem}

\begin{remark}[Benchmark Maclaurin Catalog]
Memorize these six foundational expansions and their convergence domains so you rarely need to recompute repeated derivatives:
\begin{itemize}
  \item $e^x = \sum_{n=0}^{\infty} \dfrac{x^n}{n!} = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \cdots \qquad (x \in \mathbb{R})$
  \item $\sin x = \sum_{k=0}^{\infty} \dfrac{(-1)^k x^{2k+1}}{(2k+1)!} = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} - \cdots \qquad (x \in \mathbb{R})$
  \item $\cos x = \sum_{k=0}^{\infty} \dfrac{(-1)^k x^{2k}}{(2k)!} = 1 - \dfrac{x^2}{2!} + \dfrac{x^4}{4!} - \cdots \qquad (x \in \mathbb{R})$
  \item $\dfrac{1}{1 - x} = \sum_{n=0}^{\infty} x^n = 1 + x + x^2 + x^3 + \cdots \qquad (|x| < 1)$
  \item $\ln(1 + x) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n-1} x^n}{n} = x - \dfrac{x^2}{2} + \dfrac{x^3}{3} - \cdots \qquad (-1 < x \le 1)$
  \item $(1 + x)^p = \sum_{n=0}^{\infty} \binom{p}{n} x^n = 1 + p x + \dfrac{p(p-1)}{2!} x^2 + \cdots \qquad (|x| < 1,\; p \in \mathbb{R})$
\end{itemize}
\end{remark}`,
          },
          {
            id: 'sec-1-4-algebra',
            heading: '3. Series Manipulation and Physical Approximations',
            bodyTex: String.raw`Computing the $5$-th derivative of $\arctan(x^2)$ or $e^{-x^2}$ directly by the product and chain rules is slow and error-prone. Instead, operate directly on the benchmark Maclaurin catalog!

\begin{theorem}[Term-by-Term Calculus Inside the Radius of Convergence]
Suppose $f(x) = \sum_{n=0}^{\infty} c_n (x - x_0)^n$ converges on $|x - x_0| < R$ with $R > 0$. Then on the open interval $|x - x_0| < R$, $f$ is infinitely differentiable and:
\begin{enumerate}
  \item \textbf{Differentiation:} $f'(x) = \sum_{n=1}^{\infty} n c_n (x - x_0)^{n-1}$ (same radius $R$).
  \item \textbf{Integration:} $\int_{x_0}^{x} f(t)\,dt = \sum_{n=0}^{\infty} \dfrac{c_n}{n+1} (x - x_0)^{n+1}$ (same radius $R$; convergence at endpoints can improve!).
  \item \textbf{Substitution & Products:} Replacing $x$ by $g(x)$ (such as $-x^2$) or multiplying two power series converges on the common interior where $|g(x)| < R$.
\end{enumerate}
\end{theorem}

\begin{remark}[Small-Parameter Linearization in Chemistry and Physics]
When a dimensionless ratio $\varepsilon \ll 1$ appears (such as $a(r - r_e)$ near equilibrium, $v/c$ in relativity, or $\hbar\omega / k_{\mathrm{B}} T$ at high temperature), retaining the first nonzero terms of the Maclaurin series reveals the limiting physical law plus its leading correction:
\begin{itemize}
  \item \textbf{High-$T$ Partition Function:} Since $e^{-x} \approx 1 - x + \dfrac{x^2}{2}$, $2\sinh\!\left(\dfrac{\beta\hbar\omega}{2}\right) \approx \beta\hbar\omega$, recovering the classical equipartition limit $Z \approx \dfrac{k_{\mathrm{B}} T}{\hbar\omega}$.
  \item \textbf{Debye–Hückel / Ionic Screening:} Linearizing $e^{-z_i e \phi / k_{\mathrm{B}} T} \approx 1 - \dfrac{z_i e \phi}{k_{\mathrm{B}} T}$ turns the nonlinear Poisson–Boltzmann equation into the solvable Helmholtz screening law.
\end{itemize}
\end{remark}`,
          },
        ],
        visualId: 'taylor-series-approximation',
        workedExamples: [
          {
            id: 'ex-1-4-1',
            number: 'Example 1.4.1',
            title: 'Radius and Full Interval of Convergence with Endpoint Testing',
            promptTex: String.raw`Find the radius of convergence $R$ and full interval of convergence of the power series
$$\displaystyle \sum_{n=1}^{\infty} \dfrac{(x - 2)^n}{n \, 3^n}.$$`,
            stepsNote: String.raw`First locate the open interval via the Ratio Test, then substitute both boundary values of $x$ one by one.`,
            solutionTex: String.raw`\textbf{Step 1: Apply the Generalized Ratio Test to $a_n(x) = \dfrac{(x-2)^n}{n\,3^n}$.}
Compute the ratio limit:
\begin{align*}
\rho(x) &= \lim_{n\to\infty} \left|\dfrac{(x-2)^{n+1}}{(n+1)\,3^{n+1}} \cdot \dfrac{n\,3^n}{(x-2)^n}\right| \\
&= \dfrac{|x - 2|}{3} \lim_{n\to\infty} \dfrac{n}{n + 1} = \dfrac{|x - 2|}{3}.
\end{align*}
For absolute convergence we require $\rho(x) < 1$:
$$\dfrac{|x - 2|}{3} < 1 \iff |x - 2| < 3 \iff -1 < x < 5.$$
Hence the radius of convergence is $R = 3$, centered at $x_0 = 2$.

\textbf{Step 2: Test the left endpoint $x = -1$.}
Substitute $x = -1$ ($x - 2 = -3$) into the series:
$$\sum_{n=1}^{\infty} \dfrac{(-3)^n}{n \, 3^n} = \sum_{n=1}^{\infty} \dfrac{(-1)^n}{n}.$$
This is the alternating harmonic series, which \textbf{converges} (conditionally) by the Leibniz Test.

\textbf{Step 3: Test the right endpoint $x = 5$.}
Substitute $x = 5$ ($x - 2 = 3$) into the series:
$$\sum_{n=1}^{\infty} \dfrac{3^n}{n \, 3^n} = \sum_{n=1}^{\infty} \dfrac{1}{n}.$$
This is the harmonic series ($p = 1$), which \textbf{diverges}.

\textbf{Conclusion:} The radius of convergence is $R = 3$, and the full interval of convergence is $[-1, 5)$.`,
          },
          {
            id: 'ex-1-4-2',
            number: 'Example 1.4.2',
            title: 'Building a Maclaurin Series via Integration & Substitution',
            promptTex: String.raw`Use a known geometric series to derive the Maclaurin series for $\displaystyle f(x) = \arctan(x^2)$, and state its interval of convergence.`,
            stepsNote: String.raw`Do not differentiate $\arctan(x^2)$ repeatedly! Start from $\dfrac{d}{dt}(\arctan t) = \dfrac{1}{1 + t^2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Expand the derivative $\dfrac{1}{1 + t^2}$ as a geometric series.}
Replace $r$ by $-t^2$ in $\dfrac{1}{1 - r} = \sum_{n=0}^{\infty} r^n$ ($|r| < 1$):
$$\dfrac{1}{1 + t^2} = \sum_{n=0}^{\infty} (-1)^n t^{2n} = 1 - t^2 + t^4 - t^6 + \cdots, \qquad |t| < 1.$$

\textbf{Step 2: Integrate term-by-term from $0$ to $t$.}
Since $\arctan(0) = 0$:
\begin{align*}
\arctan(t) &= \int_0^{t} \dfrac{du}{1 + u^2} \\
&= \sum_{n=0}^{\infty} \dfrac{(-1)^n t^{2n+1}}{2n + 1} = t - \dfrac{t^3}{3} + \dfrac{t^5}{5} - \cdots.
\end{align*}
By the Ratio Test this converges for $|t| < 1$; testing $t = \pm 1$ gives $\pm \sum_{n=0}^{\infty} \dfrac{(-1)^n}{2n+1}$, both of which converge by the Leibniz Test (in fact yielding Leibniz's formula $\arctan(1) = \dfrac{\pi}{4}$). So the expansion holds on $[-1, 1]$.

\textbf{Step 3: Substitute $t = x^2$.}
Replacing $t$ with $x^2$ leaves $|x^2| \le 1 \iff |x| \le 1$:
\begin{align*}
\arctan(x^2) &= \sum_{n=0}^{\infty} \dfrac{(-1)^n x^{4n + 2}}{2n + 1} \\
&= x^2 - \dfrac{x^6}{3} + \dfrac{x^{10}}{5} - \cdots, \qquad x \in [-1, 1].
\end{align*}`,
          },
          {
            id: 'ex-1-4-3',
            number: 'Example 1.4.3',
            title: 'Physical Application: Anharmonic Expansion of the Morse Potential',
            promptTex: String.raw`The Morse potential for a diatomic bond is $\displaystyle V(q) = D_e \left(1 - e^{-a q}\right)^2$, where $q = r - r_e$ is the bond stretch from equilibrium. Expand $V(q)$ in powers of $q$ through cubic order ($q^3$) to extract the harmonic force constant $k$ and leading anharmonic correction.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $1 - e^{-a q}$ around $q = 0$.}
Using $e^{-u} = 1 - u + \dfrac{u^2}{2!} - \dfrac{u^3}{3!} + \cdots$ with $u = a q$:
$$1 - e^{-a q} = a q - \dfrac{a^2 q^2}{2} + \dfrac{a^3 q^3}{6} - \cdots.$$

\textbf{Step 2: Square the series and collect terms up to $q^3$.}
Factor out $a q$ first for clean bookkeeping:
$$1 - e^{-a q} = a q \left(1 - \dfrac{a q}{2} + \dfrac{a^2 q^2}{6} - \cdots\right).$$
Squaring gives:
\begin{align*}
\left(1 - e^{-a q}\right)^2 &= a^2 q^2 \left[ 1 + 2\left(-\dfrac{a q}{2}\right) + O(q^2) \right] \\
&= a^2 q^2 - a^3 q^3 + O(q^4).
\end{align*}

\textbf{Step 3: Identify the harmonic force constant and cubic anharmonicity.}
Multiplying by $D_e$ yields
$$V(q) = D_e a^2 q^2 - D_e a^3 q^3 + O(q^4).$$
Comparing the quadratic term $\dfrac{1}{2} k q^2$ gives the harmonic bond force constant $k = 2 D_e a^2$. The negative cubic coefficient $-D_e a^3 < 0$ explains why stretching a real chemical bond ($q > 0$) softens the restoring force relative to an ideal Hooke's law parabola, while compression ($q < 0$) stiffens it sharply.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-1-4-1',
            number: '1.4.1',
            title: 'Shifted Power Series Convergence at Both Endpoints',
            difficulty: 'Foundational',
            promptTex: String.raw`Determine the radius and exact interval of convergence of $\displaystyle \sum_{n=1}^{\infty} \dfrac{(-1)^n (2x + 1)^n}{n^2}$.`,
            hintTex: String.raw`Apply the Ratio Test to the full term $a_n(x)$, solve for $|2x + 1| < 1$, and inspect both endpoints using the $p$-series criterion.`,
            solutionTex: String.raw`\textbf{Step 1: Apply the Generalized Ratio Test.}
\begin{align*}
\rho(x) &= \lim_{n\to\infty} \left|\dfrac{(-1)^{n+1}(2x+1)^{n+1}}{(n+1)^2} \cdot \dfrac{n^2}{(-1)^n(2x+1)^n}\right| \\
&= |2x + 1| \lim_{n\to\infty} \left(\dfrac{n}{n+1}\right)^2 = |2x + 1|.
\end{align*}
Requiring $\rho(x) < 1$ gives:
$$|2x + 1| < 1 \iff \left|x + \dfrac{1}{2}\right| < \dfrac{1}{2} \iff -1 < x < 0.$$
Thus the center is $x_0 = -\dfrac{1}{2}$ and the radius of convergence is $R = \dfrac{1}{2}$.

Check the endpoints:
\begin{itemize}
  \item At $x = -1$: $2x + 1 = -1$, giving $\sum_{n=1}^{\infty} \dfrac{(-1)^n (-1)^n}{n^2} = \sum_{n=1}^{\infty} \dfrac{1}{n^2}$, which converges ($p = 2 > 1$).
  \item At $x = 0$: $2x + 1 = 1$, giving $\sum_{n=1}^{\infty} \dfrac{(-1)^n}{n^2}$, which converges absolutely ($p = 2 > 1$).
\end{itemize}
Therefore the interval of convergence is $[-1, 0]$.`,
          },
          {
            id: 'prob-1-4-2',
            number: '1.4.2',
            title: 'Binomial Expansion and Relativistic Kinetic Energy',
            difficulty: 'Standard',
            promptTex: String.raw`Using the binomial series for $(1 + u)^p$, expand $\displaystyle K = m c^2 \left[\left(1 - \dfrac{v^2}{c^2}\right)^{-1/2} - 1\right]$ in powers of $\beta = \dfrac{v}{c}$ up to order $\beta^4$, verifying the Newtonian limit and the leading relativistic correction.`,
            hintTex: String.raw`Set $u = -\beta^2$ and $p = -\dfrac{1}{2}$ in $(1 + u)^p = 1 + p u + \dfrac{p(p-1)}{2!} u^2 + \cdots$.`,
            solutionTex: String.raw`Apply the binomial series with $p = -\dfrac{1}{2}$ and $u = -\beta^2$ (valid for $|\beta| < 1$):
\begin{align*}
(1 - \beta^2)^{-1/2} &= 1 + \left(-\dfrac{1}{2}\right)(-\beta^2) \\
&\quad + \dfrac{\left(-\dfrac{1}{2}\right)\left(-\dfrac{3}{2}\right)}{2!} (-\beta^2)^2 + O(\beta^6) \\
&= 1 + \dfrac{1}{2}\beta^2 + \dfrac{3}{8}\beta^4 + O(\beta^6).
\end{align*}
Subtract $1$ and multiply by $m c^2$ (with $\beta = \dfrac{v}{c}$):
\begin{align*}
K &= m c^2 \left(\dfrac{1}{2}\dfrac{v^2}{c^2} + \dfrac{3}{8}\dfrac{v^4}{c^4} + \cdots\right) \\
&= \dfrac{1}{2} m v^2 + \dfrac{3}{8} \dfrac{m v^4}{c^2} + O\!\left(\dfrac{v^6}{c^4}\right).
\end{align*}
As $v \ll c$, the leading term reproduces classical kinetic energy $\dfrac{1}{2} m v^2$, while $\dfrac{3}{8}\dfrac{m v^4}{c^2}$ is the first relativistic correction.`,
          },
          {
            id: 'prob-1-4-3',
            number: '1.4.3',
            title: 'Evaluating Indeterminate Limits via Maclaurin Expansions',
            difficulty: 'Standard',
            promptTex: String.raw`Use Maclaurin series (rather than repeated L'Hôpital differentiation) to evaluate
$$\displaystyle \lim_{x \to 0} \dfrac{\sin x - x + \dfrac{x^3}{6}}{x^5}.$$`,
            hintTex: String.raw`Expand $\sin x$ through degree $5$, watch the lower-order powers cancel identically, and divide by $x^5$.`,
            solutionTex: String.raw`Write the Maclaurin expansion of $\sin x$ up to $x^5$:
$$\sin x = x - \dfrac{x^3}{3!} + \dfrac{x^5}{5!} + O(x^7) = x - \dfrac{x^3}{6} + \dfrac{x^5}{120} + O(x^7).$$
Substitute into the numerator:
$$\sin x - x + \dfrac{x^3}{6} = \dfrac{x^5}{120} + O(x^7).$$
Divide by $x^5$ for $x \neq 0$ and take $x \to 0$:
$$\lim_{x \to 0} \dfrac{\sin x - x + \dfrac{x^3}{6}}{x^5} = \lim_{x \to 0} \left(\dfrac{1}{120} + O(x^2)\right) = \dfrac{1}{120}.$$`,
          },
          {
            id: 'prob-1-4-4',
            number: '1.4.4',
            title: 'Lagrange Remainder Bound on a Compact Interval',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\displaystyle T_4(x) = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + \dfrac{x^4}{4!}$ be the degree-$4$ Maclaurin polynomial of $e^x$. Use Taylor's Lagrange Remainder Theorem (together with $e < 3$) to prove an upper bound on $|e^x - T_4(x)|$ valid for all $x \in [-1, 1]$.`,
            hintTex: String.raw`Compute the $(4+1)$-st derivative $f^{(5)}(\xi) = e^{\xi}$ and maximize both $|e^\xi|$ and $|x|^5$ over $[-1, 1]$.`,
            solutionTex: String.raw`For $f(x) = e^x$ centered at $x_0 = 0$ with $N = 4$, every derivative satisfies $f^{(5)}(\xi) = e^{\xi}$. By Taylor's Theorem with Lagrange Remainder, for any $x \in [-1, 1]$ there exists $\xi$ between $0$ and $x$ (so $\xi \in [-1, 1]$) such that
$$|e^x - T_4(x)| = \left|\dfrac{e^{\xi}}{5!}\,x^5\right| = \dfrac{e^{\xi}}{120} |x|^5.$$
Since $e^{\xi}$ is strictly increasing and $\xi \le 1$, we have $e^{\xi} \le e^1 = e < 3$. Moreover, $|x|^5 \le 1$ on $[-1, 1]$. Combining both bounds gives
$$|e^x - T_4(x)| \le \dfrac{e}{120} < \dfrac{3}{120} = \dfrac{1}{40} = 0.025 \qquad \text{for all } x \in [-1, 1].$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Radius of Convergence',
            formulaTex: String.raw`\displaystyle R = \lim_{n\to\infty} \left|\dfrac{c_n}{c_{n+1}}\right|`,
            conditionNote: String.raw`Converges absolutely for $|x - x_0| < R$; test $x = x_0 \pm R$ individually`,
          },
          {
            name: 'Taylor Series',
            formulaTex: String.raw`\displaystyle f(x) = \sum_{n=0}^{\infty} \dfrac{f^{(n)}(x_0)}{n!} (x - x_0)^n`,
            conditionNote: String.raw`Maclaurin series sets $x_0 = 0$`,
          },
          {
            name: 'Lagrange Remainder Bound',
            formulaTex: String.raw`\displaystyle |R_N(x)| \le \dfrac{M}{(N+1)!} |x - x_0|^{N+1}`,
            conditionNote: String.raw`Holds when $|f^{(N+1)}(t)| \le M$ everywhere between $x_0$ and $x$`,
          },
          {
            name: 'Exponential Series',
            formulaTex: String.raw`\displaystyle e^x = \sum_{n=0}^{\infty} \dfrac{x^n}{n!}`,
            conditionNote: String.raw`Converges for all $x \in \mathbb{R}$ ($R = \infty$)`,
          },
          {
            name: 'Sine Series',
            formulaTex: String.raw`\displaystyle \sin x = \sum_{k=0}^{\infty} \dfrac{(-1)^k x^{2k+1}}{(2k+1)!}`,
            conditionNote: String.raw`Converges for all $x \in \mathbb{R}$ ($R = \infty$)`,
          },
          {
            name: 'Cosine Series',
            formulaTex: String.raw`\displaystyle \cos x = \sum_{k=0}^{\infty} \dfrac{(-1)^k x^{2k}}{(2k)!}`,
            conditionNote: String.raw`Converges for all $x \in \mathbb{R}$ ($R = \infty$)`,
          },
          {
            name: 'Geometric Maclaurin Series',
            formulaTex: String.raw`\displaystyle \dfrac{1}{1 - x} = \sum_{n=0}^{\infty} x^n`,
            conditionNote: String.raw`Converges for $|x| < 1$ ($R = 1$)`,
          },
          {
            name: 'Logarithmic Series',
            formulaTex: String.raw`\displaystyle \ln(1 + x) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n-1} x^n}{n}`,
            conditionNote: String.raw`Converges on $-1 < x \le 1$ ($R = 1$)`,
          },
          {
            name: 'Binomial Series',
            formulaTex: String.raw`\displaystyle (1 + x)^p = \sum_{n=0}^{\infty} \binom{p}{n} x^n`,
            conditionNote: String.raw`Converges for $|x| < 1$ and any $p \in \mathbb{R}$`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to check both endpoints $x = x_0 - R$ and $x = x_0 + R$ individually after finding $R$ from the Ratio Test.`,
          String.raw`Confusing the coefficient ratio limit with $R$ when powers appear as $(2x + 1)^n$ or $x^{2n}$; always apply the Ratio Test to the full $x$-dependent term $a_n(x)$.`,
          String.raw`Using $\dfrac{1}{1-x}$, $\ln(1+x)$, or $(1+x)^p$ at values $|x| > 1$ outside their radius of convergence $R = 1$.`,
          String.raw`Forgetting the $n!$ denominator in Taylor coefficients $c_n = \dfrac{f^{(n)}(x_0)}{n!}$ or substituting $x = x_0$ before differentiating.`,
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Complex Numbers',
    subtitle: 'Argand geometry, Euler identity, roots of unity, and complex oscillatory representations.',
    sections: [
      {
        id: '2-1',
        chapterNumber: 2,
        sectionCode: '2.1',
        title: 'The Complex Plane, Modulus, and Conjugate Algebra',
        status: 'published',
        estimatedMinutes: 25,
        prerequisites: ['1-4'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Complex time-evolution phase factors and probability densities |psi|^2 = psi* psi.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Complex spherical harmonics Y_l^m vs. real p_x and p_y linear combinations.',
          },
        ],
        learningObjectives: [
          String.raw`Operate fluently in rectangular form $z = x + iy$ and interpret complex addition as vector addition in the Argand plane.`,
          String.raw`Compute complex conjugates $z^*$ and moduli $|z| = \sqrt{z z^*}$, and rationalize complex quotients cleanly.`,
          String.raw`Convert between rectangular $(x, y)$ and polar $(r, \theta)$ coordinates while tracking the quadrant of $\arg z$.`,
          String.raw`Apply conjugate algebra and the triangle inequality to quantum superposition intensities $|\Psi|^2$.`,
        ],
        overviewTex: String.raw`Extending the real numbers by a single imaginary unit $i$ satisfying $i^2 = -1$ closes every polynomial equation and turns two-dimensional plane geometry into scalar algebra. In quantum chemistry, wavefunctions $\psi(\mathbf{r}, t)$ and scattering amplitudes are inherently complex, even though every measurable observable, such as electron probability density $\rho = |\psi|^2$, is real.

Mastering complex numbers begins with treating $z = x + i y$ simultaneously as a single algebraic number and as a point $(x, y)$ in the \textbf{Argand plane}, equipped with reflection symmetry across the real axis ($z \mapsto z^*$) and Euclidean distance from the origin ($|z|$).`,
        lectureBlocks: [
          {
            id: 'sec-2-1-argand',
            heading: '1. Rectangular Algebra and the Argand Plane',
            bodyTex: String.raw`A \textbf{complex number} $z \in \mathbb{C}$ is an expression of the form
$$z = x + i y, \qquad x, y \in \mathbb{R},$$
where $i^2 = -1$. We call $x = \operatorname{Re} z$ the \textbf{real part} and $y = \operatorname{Im} z$ the \textbf{imaginary part} (note that $\operatorname{Im} z$ is itself a \emph{real} number, without $i$).

\begin{definition}[Argand Geometry & Arithmetic]
Representing $z = x + i y$ by the point $(x, y)$ in the plane with horizontal real axis and vertical imaginary axis produces the \textbf{Argand plane}. For $z_1 = x_1 + i y_1$ and $z_2 = x_2 + i y_2$:
\begin{itemize}
  \item \textbf{Equality:} $z_1 = z_2 \iff x_1 = x_2 \text{ and } y_1 = y_2$.
  \item \textbf{Addition:} $z_1 + z_2 = (x_1 + x_2) + i(y_1 + y_2)$ (identical to 2D vector addition).
  \item \textbf{Multiplication:} Expand distributively using $i^2 = -1$:
  $$z_1 z_2 = (x_1 x_2 - y_1 y_2) + i(x_1 y_2 + y_1 x_2).$$
\end{itemize}
\end{definition}

Because $i^2 = -1$, powers of $i$ cycle with period $4$:
$$i^0 = 1, \quad i^1 = i, \quad i^2 = -1, \quad i^3 = -i, \quad i^4 = 1,$$
and multiplying by $i$ rotates any point $(x, y)$ counterclockwise by $90^\circ$ to $(-y, x)$. Moreover, $\dfrac{1}{i} = \dfrac{i}{i^2} = -i$.`,
          },
          {
            id: 'sec-2-1-conjugate',
            heading: '2. Complex Conjugation, Modulus, and Division',
            bodyTex: String.raw`The single most important symmetry operation on $\mathbb{C}$ is reflecting across the real axis ($y \mapsto -y$).

\begin{definition}[Complex Conjugate & Modulus]
For $z = x + i y$:
\begin{enumerate}
  \item The \textbf{complex conjugate} of $z$ (written $z^*$ in physics and chemistry, or $\bar{z}$ in pure mathematics) is
  $$z^* = x - i y.$$
  \item The \textbf{modulus} (or absolute value) of $z$ is the Euclidean distance from the origin:
  $$|z| = \sqrt{x^2 + y^2} \ge 0.$$
\end{enumerate}
\end{definition}

Multiplying any complex number by its conjugate destroys the cross term $+ixy - ixy$ and yields a strictly real, nonnegative square:
\begin{equation}
z z^* = (x + i y)(x - i y) = x^2 - i^2 y^2 = x^2 + y^2 = |z|^2.
\end{equation}
This immediately gives the algebraic recipe for dividing by a nonzero complex number $w$: multiply numerator and denominator by $w^*$ so the denominator becomes the real number $|w|^2$:
$$\dfrac{z}{w} = \dfrac{z w^*}{w w^*} = \dfrac{z w^*}{|w|^2}, \qquad w^{-1} = \dfrac{w^*}{|w|^2}.$$

\begin{theorem}[Conjugate and Modulus Identities]
For all $z, w \in \mathbb{C}$:
\begin{enumerate}
  \item $\operatorname{Re} z = \dfrac{z + z^*}{2}$ and $\operatorname{Im} z = \dfrac{z - z^*}{2i}$.
  \item Conjugation distributes over sums, products, and quotients: $(z + w)^* = z^* + w^*$, $(z w)^* = z^* w^*$, and $(z / w)^* = z^* / w^*$.
  \item Multiplicativity of modulus: $|z w| = |z|\,|w|$ and $\left|\dfrac{z}{w}\right| = \dfrac{|z|}{|w|}$.
  \item \textbf{Triangle Inequality:} $\big||z| - |w|\big| \le |z + w| \le |z| + |w|$.
\end{enumerate}
\end{theorem}

\begin{proof}[Proof of Multiplicativity and the Triangle Inequality]
Using $|u|^2 = u u^*$ and $(zw)^* = z^* w^*$:
$$|z w|^2 = (z w)(z w)^* = (z z^*)(w w^*) = |z|^2 |w|^2 \implies |z w| = |z|\,|w|.$$
Similarly, for the sum $z + w$:
\begin{align*}
|z + w|^2 &= (z + w)(z^* + w^*) \\
&= |z|^2 + |w|^2 + (z w^* + z^* w) \\
&= |z|^2 + |w|^2 + 2\operatorname{Re}(z w^*).
\end{align*}
Since $\operatorname{Re}(u) \le |u|$ for every complex number $u$, we have $2\operatorname{Re}(z w^*) \le 2|z w^*| = 2|z|\,|w|$, giving
$$|z + w|^2 \le |z|^2 + 2|z|\,|w| + |w|^2 = (|z| + |w|)^2.$$
Taking nonnegative square roots yields $|z + w| \le |z| + |w|$. Applying this to $z = (z + w) + (-w)$ gives the lower bound $\big||z| - |w|\big| \le |z + w|$.
\end{proof}

Notice how the cross term $2\operatorname{Re}(\psi_1^* \psi_2)$ in $|\psi_1 + \psi_2|^2$ is literally \textbf{quantum interference}: probabilities add linearly ($|\psi_1|^2 + |\psi_2|^2$) only when the two complex amplitudes are orthogonal or averaged over random phases.`,
          },
          {
            id: 'sec-2-1-polar',
            heading: '3. Polar Coordinates and the Principal Argument',
            bodyTex: String.raw`Instead of horizontal and vertical offsets $(x, y)$, we can locate any nonzero point $z \neq 0$ by its radial distance $r = |z| > 0$ and its counterclockwise angle $\theta$ from the positive real axis:

\begin{theorem}[Polar Form & Principal Argument]
Every nonzero complex number $z = x + i y$ can be written in \textbf{polar form} as
\begin{equation}
z = r(\cos\theta + i\sin\theta), \qquad r = |z| = \sqrt{x^2 + y^2},
\end{equation}
where $x = r\cos\theta$ and $y = r\sin\theta$. Because adding any integer multiple of $2\pi$ leaves $\cos\theta$ and $\sin\theta$ unchanged, the angle $\arg z = \theta + 2\pi k$ ($k \in \mathbb{Z}$) is multi-valued. Choosing the unique representative in $(-\pi, \pi]$ defines the \textbf{principal argument} $\operatorname{Arg} z \in (-\pi, \pi]$.
\end{theorem}

\textbf{Quadrant Warning:} Never blindly set $\theta = \arctan\!\left(\dfrac{y}{x}\right)$! The standard $\arctan$ function returns values only in $\left(-\dfrac{\pi}{2}, \dfrac{\pi}{2}\right)$ (Quadrants I and IV). When $x < 0$, the point lies in Quadrant II or III, so you must shift by $\pi$:
$$\operatorname{Arg}(x + i y) = \begin{cases} \arctan(y/x), & x > 0, \\ \arctan(y/x) + \pi, & x < 0,\; y \ge 0, \\ \arctan(y/x) - \pi, & x < 0,\; y < 0. \end{cases}$$`,
          },
        ],
        visualId: 'argand-conjugate-geometry',
        workedExamples: [
          {
            id: 'ex-2-1-1',
            number: 'Example 2.1.1',
            title: 'Rationalizing a Complex Quotient and Cycling Powers of i',
            promptTex: String.raw`Express $\displaystyle z = \dfrac{3 + 4i}{1 - 2i} + i^{27}$ in standard rectangular form $x + i y$, and find its modulus $|z|$.`,
            stepsNote: String.raw`Multiply numerator and denominator by the conjugate of $1 - 2i$, and reduce $27 \pmod 4$.`,
            solutionTex: String.raw`\textbf{Step 1: Rationalize the fraction.}
Multiply top and bottom by $(1 - 2i)^* = 1 + 2i$:
\begin{align*}
\dfrac{3 + 4i}{1 - 2i} &= \dfrac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)} \\
&= \dfrac{3 + 6i + 4i + 8i^2}{1^2 + 2^2} = \dfrac{-5 + 10i}{5} = -1 + 2i.
\end{align*}

\textbf{Step 2: Reduce $i^{27}$.}
Divide $27$ by $4$: $27 = 4(6) + 3$, so
$$i^{27} = (i^4)^6 i^3 = (1)^6 (-i) = -i.$$

\textbf{Step 3: Combine and compute the modulus.}
Adding the two pieces gives
$$z = (-1 + 2i) + (-i) = -1 + i.$$
Its modulus is
$$|z| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}.$$`,
          },
          {
            id: 'ex-2-1-2',
            number: 'Example 2.1.2',
            title: 'Quadrant-Safe Conversion from Rectangular to Polar Form',
            promptTex: String.raw`Find the modulus $r$ and principal argument $\theta = \operatorname{Arg} z \in (-\pi, \pi]$ for $\displaystyle z = -2\sqrt{3} - 2i$, and verify $z^*$ in polar form.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the modulus $r = |z|$.}
$$r = \sqrt{(-2\sqrt{3})^2 + (-2)^2} = \sqrt{12 + 4} = \sqrt{16} = 4.$$

\textbf{Step 2: Locate the quadrant before computing $\theta$.}
Both $x = -2\sqrt{3} < 0$ and $y = -2 < 0$, so $z$ lies in \textbf{Quadrant III}. The reference angle is
$$\arctan\!\left(\dfrac{y}{x}\right) = \arctan\!\left(\dfrac{-2}{-2\sqrt{3}}\right) = \arctan\!\left(\dfrac{1}{\sqrt{3}}\right) = \dfrac{\pi}{6},$$
which would falsely point into Quadrant I! Subtracting $\pi$ moves the angle into Quadrant III inside $(-\pi, \pi]$:
$$\theta = \dfrac{\pi}{6} - \pi = -\dfrac{5\pi}{6}.$$
Thus $z = 4\!\left[\cos\!\left(-\dfrac{5\pi}{6}\right) + i\sin\!\left(-\dfrac{5\pi}{6}\right)\right]$.

\textbf{Step 3: Conjugate in polar form.}
Because $(x, y) \mapsto (x, -y)$ negates the polar angle, $z^* = -2\sqrt{3} + 2i$ has the same radius $r = 4$ and principal argument $\operatorname{Arg}(z^*) = -\theta = +\dfrac{5\pi}{6}$ (Quadrant II).`,
          },
          {
            id: 'ex-2-1-3',
            number: 'Example 2.1.3',
            title: 'Physical Application: Complex Wavefunction Normalization & Interference',
            promptTex: String.raw`A normalized two-state quantum superposition has spatial wavefunction $\displaystyle \Psi(x) = c_1 \phi_1(x) + c_2 \phi_2(x)$ with complex amplitudes $\displaystyle c_1 = \dfrac{1 + i}{2}$ and $\displaystyle c_2 = \dfrac{1 - i}{\sqrt{2}}$, where $\phi_1, \phi_2$ are orthonormal real orbitals. Verify that $\displaystyle \int |\Psi(x)|^2\,dx \neq 1$, compute the true total norm, and write the normalized superposition.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $|\Psi(x)|^2 = \Psi^*(x)\Psi(x)$.}
$$\int |\Psi|^2\,dx = |c_1|^2 \int \phi_1^2\,dx + |c_2|^2 \int \phi_2^2\,dx + 2\operatorname{Re}\!\left(c_1^* c_2 \int \phi_1 \phi_2\,dx\right).$$
Because $\phi_1$ and $\phi_2$ are orthonormal ($\int \phi_i \phi_j\,dx = \delta_{ij}$), the overlap integral vanishes, leaving $|c_1|^2 + |c_2|^2$.

\textbf{Step 2: Compute $|c_1|^2$ and $|c_2|^2$ using $c c^* = |c|^2$.}
\begin{align*}
|c_1|^2 &= \left(\dfrac{1 + i}{2}\right)\left(\dfrac{1 - i}{2}\right) = \dfrac{1 + 1}{4} = \dfrac{1}{2}, \\
|c_2|^2 &= \left(\dfrac{1 - i}{\sqrt{2}}\right)\left(\dfrac{1 + i}{\sqrt{2}}\right) = \dfrac{1 + 1}{2} = 1.
\end{align*}
Hence $|c_1|^2 + |c_2|^2 = \dfrac{1}{2} + 1 = \dfrac{3}{2} \neq 1$.

\textbf{Step 3: Rescale by $1/\sqrt{3/2} = \sqrt{2/3}$.}
The properly normalized wavefunction is
$$\Psi_{\text{norm}}(x) = \sqrt{\dfrac{2}{3}}\left(\dfrac{1 + i}{2}\,\phi_1(x) + \dfrac{1 - i}{\sqrt{2}}\,\phi_2(x)\right),$$
giving state probabilities $P_1 = \dfrac{1}{3}$ and $P_2 = \dfrac{2}{3}$ summing to $1$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-1-1',
            number: '2.1.1',
            title: 'Complex Quotient & Modulus Algebra',
            difficulty: 'Foundational',
            promptTex: String.raw`Simplify $\displaystyle z = \dfrac{(2 - i)^2}{3 + 4i}$ to $x + i y$ form and compute $|z|$ in two independent ways (directly from $x + i y$, and via the quotient modulus rule).`,
            hintTex: String.raw`Expand $(2 - i)^2$ first, then multiply numerator and denominator by $3 - 4i$. Check $\dfrac{|2 - i|^2}{|3 + 4i|}$.`,
            solutionTex: String.raw`First expand the numerator:
$$(2 - i)^2 = 4 - 4i + i^2 = 3 - 4i.$$
Now divide by $3 + 4i$ by multiplying top and bottom by $(3 + 4i)^* = 3 - 4i$:
\begin{align*}
z &= \dfrac{(3 - 4i)^2}{(3 + 4i)(3 - 4i)} \\
&= \dfrac{9 - 24i + 16i^2}{9 + 16} = \dfrac{-7 - 24i}{25} = -\dfrac{7}{25} - \dfrac{24}{25}i.
\end{align*}
Computing $|z|$ directly:
$$|z| = \sqrt{\left(-\dfrac{7}{25}\right)^2 + \left(-\dfrac{24}{25}\right)^2} = \dfrac{\sqrt{49 + 576}}{25} = \dfrac{25}{25} = 1.$$
Checking via modulus multiplicativity:
$$|z| = \dfrac{|2 - i|^2}{|3 + 4i|} = \dfrac{(\sqrt{4 + 1})^2}{\sqrt{9 + 16}} = \dfrac{5}{5} = 1.$$`,
          },
          {
            id: 'prob-2-1-2',
            number: '2.1.2',
            title: 'Solving a Linear Conjugate Equation',
            difficulty: 'Standard',
            promptTex: String.raw`Find all complex numbers $z = x + i y$ satisfying $\displaystyle z + 2 z^* = 6 - 3i$.`,
            hintTex: String.raw`Substitute $z = x + iy$ and $z^* = x - iy$, then equate real and imaginary parts separately.`,
            solutionTex: String.raw`Substitute $z = x + i y$ and $z^* = x - i y$:
$$(x + i y) + 2(x - i y) = 3x - i y = 6 - 3i.$$
Equating real and imaginary components independently gives
$$3x = 6 \implies x = 2, \qquad -y = -3 \implies y = 3.$$
Therefore the unique solution is $z = 2 + 3i$.`,
          },
          {
            id: 'prob-2-1-3',
            number: '2.1.3',
            title: 'Moduli and Principal Arguments of Quotients',
            difficulty: 'Standard',
            promptTex: String.raw`Let $z_1 = -1 + i$ and $z_2 = 1 - \sqrt{3}\,i$. Find $|z_1 z_2|$ and compute the rectangular form and principal argument of $\displaystyle \dfrac{z_1}{z_2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Moduli.}
We have $|z_1| = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$ and $|z_2| = \sqrt{1^2 + (-\sqrt{3})^2} = 2$. Hence
$$|z_1 z_2| = |z_1|\,|z_2| = 2\sqrt{2}.$$

\textbf{Step 2: Rectangular quotient.}
$$\dfrac{z_1}{z_2} = \dfrac{(-1 + i)(1 + \sqrt{3}\,i)}{1^2 + (\sqrt{3})^2} = \dfrac{(-1 - \sqrt{3}) + i(1 - \sqrt{3})}{4}.$$

\textbf{Step 3: Principal argument from polar angles.}
In Quadrant II, $\operatorname{Arg}(-1 + i) = \dfrac{3\pi}{4}$; in Quadrant IV, $\operatorname{Arg}(1 - \sqrt{3}\,i) = -\dfrac{\pi}{3}$. Subtracting angles (modulo $2\pi$ inside $(-\pi, \pi]$):
$$\theta = \dfrac{3\pi}{4} - \left(-\dfrac{\pi}{3}\right) = \dfrac{13\pi}{12} \equiv \dfrac{13\pi}{12} - 2\pi = -\dfrac{11\pi}{12} \in (-\pi, \pi].$$
Notice that both real and imaginary parts of $\dfrac{z_1}{z_2}$ are negative (Quadrant III), matching $-\dfrac{11\pi}{12}$!`,
          },
          {
            id: 'prob-2-1-4',
            number: '2.1.4',
            title: 'Parallelogram Law from Conjugate Algebra',
            difficulty: 'Derivation',
            promptTex: String.raw`Using only the identity $|u|^2 = u u^*$, prove the \textbf{Parallelogram Law}
$$\displaystyle |z + w|^2 + |z - w|^2 = 2\left(|z|^2 + |w|^2\right)$$
for all $z, w \in \mathbb{C}$, and state its geometric meaning in the Argand plane.`,
            solutionTex: String.raw`Expand both squared moduli using $|u|^2 = u u^*$:
\begin{align*}
|z + w|^2 &= (z + w)(z^* + w^*) = |z|^2 + |w|^2 + z w^* + z^* w, \\
|z - w|^2 &= (z - w)(z^* - w^*) = |z|^2 + |w|^2 - z w^* - z^* w.
\end{align*}
Adding the two equations cancels the cross terms $\pm(z w^* + z^* w)$ identically:
$$|z + w|^2 + |z - w|^2 = 2\left(|z|^2 + |w|^2\right).$$
Geometrically, $z + w$ and $z - w$ are the two diagonals of the parallelogram spanned by the vectors $z$ and $w$ in the Argand plane, so the sum of the squares of the diagonals equals the sum of the squares of all four sides.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Real & Imaginary Parts',
            formulaTex: String.raw`\displaystyle \operatorname{Re} z = \dfrac{z + z^*}{2}, \quad \operatorname{Im} z = \dfrac{z - z^*}{2i}`,
            conditionNote: String.raw`Extracts rectangular components from $z = x + i y$ and $z^* = x - i y$`,
          },
          {
            name: 'Modulus & Reciprocal',
            formulaTex: String.raw`\displaystyle |z|^2 = z z^* = x^2 + y^2, \quad z^{-1} = \dfrac{z^*}{|z|^2}`,
            conditionNote: String.raw`Reciprocal defined for all $z \neq 0$`,
          },
          {
            name: 'Multiplicativity of Modulus',
            formulaTex: String.raw`\displaystyle |z w| = |z|\,|w|, \quad \left|\dfrac{z}{w}\right| = \dfrac{|z|}{|w|}`,
            conditionNote: String.raw`Quotient requires $w \neq 0$`,
          },
          {
            name: 'Triangle Inequality',
            formulaTex: String.raw`\displaystyle \big||z| - |w|\big| \le |z + w| \le |z| + |w|`,
            conditionNote: String.raw`Upper equality holds when $z$ and $w$ share the same ray`,
          },
          {
            name: 'Polar Representation',
            formulaTex: String.raw`\displaystyle z = r(\cos\theta + i\sin\theta), \quad r = \sqrt{x^2 + y^2}`,
            conditionNote: String.raw`Principal argument $\operatorname{Arg} z \in (-\pi, \pi]$ requires quadrant check`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $|z|^2 = z^2$ instead of $z z^*$; remember $(x + i y)^2 = x^2 - y^2 + 2i x y$ is generally complex, whereas $z z^* = x^2 + y^2$ is real.`,
          String.raw`Evaluating $\arg(x + i y)$ blindly as $\arctan(y/x)$ when $x < 0$ (Quadrants II and III), which misses a $\pm\pi$ half-turn.`,
          String.raw`Applying the real square-root identity $\sqrt{ab} = \sqrt{a}\sqrt{b}$ to negative numbers (which would falsely give $-1 = i^2 = \sqrt{-1}\sqrt{-1} = \sqrt{1} = 1$).`,
          String.raw`Forgetting to conjugate complex scalar coefficients when taking $(c_1 \psi_1 + c_2 \psi_2)^* = c_1^* \psi_1^* + c_2^* \psi_2^*$.`,
        ],
      },
      {
        id: '2-2',
        chapterNumber: 2,
        sectionCode: '2.2',
        title: "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['2-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Frost circles and cyclic polyene energy levels derived from n-th roots of unity.',
          },
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Traveling exponential waves exp(+-ikx) vs. standing-wave sine/cosine eigenfunctions.',
          },
        ],
        learningObjectives: [
          String.raw`Prove Euler's formula $e^{i\theta} = \cos\theta + i\sin\theta$ directly from Maclaurin power series.`,
          String.raw`Multiply, divide, and exponentiate complex numbers using $z = r e^{i\theta}$ and De Moivre's Theorem.`,
          String.raw`Use Euler's inverse formulas for $\cos\theta$ and $\sin\theta$ to derive trigonometric and power-reduction identities.`,
          String.raw`Compute all $n$ distinct complex $n$-th roots and relate the $n$-th roots of unity to cyclic Hückel $\pi$-systems.`,
        ],
        overviewTex: String.raw`In § 1.4 we saw that $e^x$, $\sin x$, and $\cos x$ converge for all real $x$ via Maclaurin series. Substituting a pure imaginary exponent $i\theta$ into the exponential series unites trigonometry and exponentials into one compact relation: \textbf{Euler's formula}, $e^{i\theta} = \cos\theta + i\sin\theta$.

This identity converts planar rotation into ordinary exponent arithmetic. Multiplying two complex numbers adds their angles, raising to a power scales the angle, and solving $z^n = 1$ yields a regular $n$-gon on the unit circle whose projections directly generate Hückel molecular orbital energies for cyclic conjugated molecules.`,
        lectureBlocks: [
          {
            id: 'sec-2-2-euler',
            heading: "1. Maclaurin Derivation of Euler's Formula",
            bodyTex: String.raw`Because the power series $\sum_{n=0}^{\infty} \dfrac{w^n}{n!}$ converges absolutely for every complex number $w \in \mathbb{C}$, we can rearrange its even and odd terms safely (by § 1.3) to define the complex exponential $e^w$:

\begin{theorem}[Euler's Formula]
For every real angle $\theta \in \mathbb{R}$,
\begin{equation}
e^{i\theta} = \cos\theta + i\sin\theta.
\end{equation}
In particular, $|e^{i\theta}| = \sqrt{\cos^2\theta + \sin^2\theta} = 1$, so $e^{i\theta}$ traces the unit circle as $\theta$ varies, and setting $\theta = \pi$ gives $e^{i\pi} + 1 = 0$.
\end{theorem}

\begin{proof}
Substitute $w = i\theta$ into the Maclaurin series $e^w = \sum_{n=0}^{\infty} \dfrac{w^n}{n!}$:
$$e^{i\theta} = 1 + i\theta + \dfrac{(i\theta)^2}{2!} + \dfrac{(i\theta)^3}{3!} + \dfrac{(i\theta)^4}{4!} + \dfrac{(i\theta)^5}{5!} + \cdots.$$
Evaluate $i^n$ ($i^2 = -1$, $i^3 = -i$, $i^4 = 1$, $i^5 = i$) and group the purely real even terms and purely imaginary odd terms (valid by absolute convergence):
\begin{align*}
e^{i\theta} &= \left(1 - \dfrac{\theta^2}{2!} + \dfrac{\theta^4}{4!} - \cdots\right) + i\left(\theta - \dfrac{\theta^3}{3!} + \dfrac{\theta^5}{5!} - \cdots\right) \\
&= \cos\theta + i\sin\theta.
\end{align*}
\end{proof}

Replacing $\theta$ with $-\theta$ gives the conjugate identity $e^{-i\theta} = \cos\theta - i\sin\theta$. Adding and subtracting these two equations yields \textbf{Euler's inverse formulas} for cosine and sine:
\begin{equation}
\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}.
\end{equation}
For a general complex number $z = x + i y$, Euler's formula extends directly to $e^{x + iy} = e^x(\cos y + i\sin y)$, which has modulus $|e^z| = e^x$ and argument $y$.`,
          },
          {
            id: 'sec-2-2-demoivre',
            heading: "2. Exponential Arithmetic and De Moivre's Theorem",
            bodyTex: String.raw`Combining polar coordinates (§ 2.1) with Euler's formula expresses every nonzero $z \in \mathbb{C}$ in \textbf{exponential form}:
$$z = r e^{i\theta}, \qquad r = |z|, \quad \theta = \arg z.$$
Products and quotients simplify immediately using $e^{i\theta_1} e^{i\theta_2} = e^{i(\theta_1 + \theta_2)}$:
$$z_1 z_2 = (r_1 r_2)\, e^{i(\theta_1 + \theta_2)}, \qquad \dfrac{z_1}{z_2} = \dfrac{r_1}{r_2}\, e^{i(\theta_1 - \theta_2)}, \qquad z^* = r e^{-i\theta}.$$
Applying the power law $(e^{i\theta})^n = e^{i n \theta}$ to unit-circle points yields:

\begin{theorem}[De Moivre's Theorem]
For every real angle $\theta$ and every integer $n \in \mathbb{Z}$,
\begin{equation}
(\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta).
\end{equation}
More generally, $(r e^{i\theta})^n = r^n e^{i n \theta} = r^n\big(\cos(n\theta) + i\sin(n\theta)\big)$.
\end{theorem}

De Moivre's Theorem turns two tedious problems into one-line algebra:
\begin{itemize}
  \item \textbf{Multiple-angle identities:} Expand $(\cos\theta + i\sin\theta)^n$ by the Binomial Theorem and equate real and imaginary parts with $\cos(n\theta) + i\sin(n\theta)$.
  \item \textbf{Power reduction for integrals:} Expand $\cos^n\theta = \left(\dfrac{e^{i\theta} + e^{-i\theta}}{2}\right)^n$ and pair $e^{ik\theta} + e^{-ik\theta} = 2\cos(k\theta)$ to linearize trigonometric powers before integrating.
\end{itemize}`,
          },
          {
            id: 'sec-2-2-roots',
            heading: '3. n-th Roots of Unity and Hückel Frost Circles',
            bodyTex: String.raw`Because $e^{i\phi} = e^{i(\phi + 2\pi k)}$ for every integer $k$, solving $z^n = w$ in $\mathbb{C}$ produces $n$ distinct solutions rather than just one.

\begin{theorem}[Distinct Complex $n$-th Roots]
Let $w = R e^{i\phi}$ be a nonzero complex number ($R > 0$) and $n \ge 1$ an integer. The equation $z^n = w$ has \textbf{exactly $n$ distinct complex solutions}:
\begin{equation}
z_k = R^{1/n} \exp\!\left(i\,\dfrac{\phi + 2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1,
\end{equation}
where $R^{1/n}$ denotes the unique positive real $n$-th root of $R$. Geometrically, these $n$ roots form the vertices of a regular $n$-gon inscribed on the circle $|z| = R^{1/n}$.
\end{theorem}

\begin{proof}
Write an unknown solution as $z = r e^{i\theta}$ with $r > 0$. Then $z^n = r^n e^{i n\theta} = R e^{i\phi}$. Equating moduli forces $r^n = R \implies r = R^{1/n}$. Equating angles modulo $2\pi$ gives
$$n\theta = \phi + 2\pi k \implies \theta_k = \dfrac{\phi + 2\pi k}{n}, \qquad k \in \mathbb{Z}.$$
For $k = 0, 1, \dots, n - 1$, the angles $\theta_k$ increase by $\dfrac{2\pi}{n}$ and lie within a single interval of width $2\pi$, so all $n$ points are distinct; any $k' = k + q n$ shifts $\theta_k$ by $2\pi q$ and repeats the same point.
\end{proof}

When $w = 1$ ($R = 1$, $\phi = 0$), the $n$ solutions to $z^n = 1$ are the \textbf{$n$-th roots of unity}:
$$\omega_k = e^{2\pi i k / n}, \qquad k = 0, 1, \dots, n - 1.$$
Writing $\omega = e^{2\pi i / n}$, the roots are $1, \omega, \omega^2, \dots, \omega^{n-1}$. For $n \ge 2$, the finite geometric sum (§ 1.1) with $\omega^n = 1$ and $\omega \neq 1$ gives
$$\sum_{k=0}^{n-1} \omega^k = \dfrac{1 - \omega^n}{1 - \omega} = 0,$$
meaning the centroid of any regular $n$-gon centered at the origin vanishes identically.

\begin{remark}[Frost Circles in Cyclic Conjugated Molecules]
In Hückel molecular orbital theory for a regular $n$-membered cyclic polyene (such as benzene, $n = 6$, or the cyclopentadienyl anion, $n = 5$), cyclic boundary conditions force the molecular orbital phase factor around the ring to be an $n$-th root of unity $\omega_k = e^{2\pi i k / n}$. Taking the real part gives the exact orbital energies:
$$\varepsilon_k = \alpha + 2\beta \operatorname{Re}\!\left(e^{2\pi i k / n}\right) = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1.$$
That is why Frost's mnemonic works: inscribing a vertex-down regular $n$-gon inside a circle of radius $2|\beta|$ directly plots $\operatorname{Re}(e^{2\pi i k / n})$ (rotated so $\beta < 0$ places the $k = 0$ totally symmetric MO lowest in energy)!
\end{remark}`,
          },
        ],
        visualId: 'euler-roots-unity',
        workedExamples: [
          {
            id: 'ex-2-2-1',
            number: 'Example 2.2.1',
            title: 'High Powers and Quotients via Exponential Form',
            promptTex: String.raw`Evaluate $\displaystyle z = \dfrac{(1 + i\sqrt{3})^6}{(-1 + i)^4}$ in both exponential and rectangular form.`,
            stepsNote: String.raw`Convert numerator and denominator bases to $r e^{i\theta}$ first, then apply exponent laws.`,
            solutionTex: String.raw`\textbf{Step 1: Write each base in exponential form.}
For $w_1 = 1 + i\sqrt{3}$ (Quadrant I):
$$r_1 = \sqrt{1 + 3} = 2, \qquad \theta_1 = \arctan(\sqrt{3}) = \dfrac{\pi}{3} \implies w_1 = 2 e^{i\pi/3}.$$
For $w_2 = -1 + i$ (Quadrant II):
$$r_2 = \sqrt{1 + 1} = \sqrt{2}, \qquad \theta_2 = \dfrac{3\pi}{4} \implies w_2 = \sqrt{2}\,e^{3\pi i / 4}.$$

\textbf{Step 2: Apply De Moivre's power laws.}
\begin{align*}
w_1^6 &= 2^6 e^{6(i\pi/3)} = 64 e^{2\pi i} = 64, \\
w_2^4 &= (\sqrt{2})^4 e^{4(3\pi i / 4)} = 4 e^{3\pi i} = 4(-1) = -4.
\end{align*}

\textbf{Step 3: Divide.}
$$z = \dfrac{64}{-4} = -16 = 16 e^{i\pi}.$$`,
          },
          {
            id: 'ex-2-2-2',
            number: 'Example 2.2.2',
            title: 'Linearizing Trigonometric Powers with Euler Inverse Formulas',
            promptTex: String.raw`Use $\displaystyle \cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$ to rewrite $\cos^3\theta$ as a sum of first-power cosines, and evaluate $\displaystyle \int_0^{\pi/2} \cos^3\theta\,d\theta$.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $\cos^3\theta$ algebraically.}
\begin{align*}
\cos^3\theta &= \left(\dfrac{e^{i\theta} + e^{-i\theta}}{2}\right)^3 \\
&= \dfrac{1}{8}\left(e^{3i\theta} + 3 e^{2i\theta} e^{-i\theta} + 3 e^{i\theta} e^{-2i\theta} + e^{-3i\theta}\right) \\
&= \dfrac{1}{8}\left[(e^{3i\theta} + e^{-3i\theta}) + 3(e^{i\theta} + e^{-i\theta})\right].
\end{align*}

\textbf{Step 2: Convert exponential pairs back to cosines.}
Using $e^{ik\theta} + e^{-ik\theta} = 2\cos(k\theta)$:
$$\cos^3\theta = \dfrac{1}{8}\big(2\cos(3\theta) + 6\cos\theta\big) = \dfrac{1}{4}\cos(3\theta) + \dfrac{3}{4}\cos\theta.$$

\textbf{Step 3: Integrate trivially.}
\begin{align*}
\int_0^{\pi/2} \cos^3\theta\,d\theta &= \left[\dfrac{\sin(3\theta)}{12} + \dfrac{3\sin\theta}{4}\right]_0^{\pi/2} \\
&= -\dfrac{1}{12} + \dfrac{3}{4} = \dfrac{2}{3}.
\end{align*}`,
          },
          {
            id: 'ex-2-2-3',
            number: 'Example 2.2.3',
            title: 'Finding All Cube Roots of -8i and Plotting Hückel Benzene MOs',
            promptTex: String.raw`Find all three distinct complex roots of $\displaystyle z^3 = -8i$ in both polar and rectangular form.`,
            solutionTex: String.raw`\textbf{Step 1: Write $-8i$ in exponential form.}
The point $(0, -8)$ lies on the negative imaginary axis, so $R = 8$ and $\phi = -\dfrac{\pi}{2}$:
$$z^3 = 8 \exp\!\left(i\left(-\dfrac{\pi}{2} + 2\pi k\right)\right), \qquad k = 0, 1, 2.$$

\textbf{Step 2: Take the cube root of modulus and divide the phase by $3$.}
Since $8^{1/3} = 2$:
$$z_k = 2 \exp\!\left(i\left(-\dfrac{\pi}{6} + \dfrac{2\pi k}{3}\right)\right), \qquad k = 0, 1, 2.$$

\textbf{Step 3: Evaluate each root explicitly.}
\begin{itemize}
  \item $k = 0$: $\theta_0 = -\dfrac{\pi}{6}$, so $z_0 = 2\left(\dfrac{\sqrt{3}}{2} - \dfrac{i}{2}\right) = \sqrt{3} - i$.
  \item $k = 1$: $\theta_1 = \dfrac{\pi}{2}$, so $z_1 = 2 e^{i\pi/2} = 2i$.
  \item $k = 2$: $\theta_2 = \dfrac{7\pi}{6} \equiv -\dfrac{5\pi}{6}$, so $z_2 = 2\left(-\dfrac{\sqrt{3}}{2} - \dfrac{i}{2}\right) = -\sqrt{3} - i$.
\end{itemize}
Note that $z_0 + z_1 + z_2 = (\sqrt{3} - i) + 2i + (-\sqrt{3} - i) = 0$, confirming equilateral symmetry around the origin.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-2-1',
            number: '2.2.1',
            title: 'High Power in Exponential Form',
            difficulty: 'Foundational',
            promptTex: String.raw`Compute $\displaystyle (-\sqrt{3} + i)^9$ in standard rectangular form $x + i y$.`,
            hintTex: String.raw`Notice $-\sqrt{3} + i$ lies in Quadrant II with modulus $2$ and angle $\dfrac{5\pi}{6}$.`,
            solutionTex: String.raw`Convert the base $w = -\sqrt{3} + i$ (Quadrant II) to exponential form:
$$r = \sqrt{(-\sqrt{3})^2 + 1^2} = 2, \qquad \theta = \pi - \arctan\!\left(\dfrac{1}{\sqrt{3}}\right) = \dfrac{5\pi}{6}.$$
Raise $w = 2 e^{5\pi i / 6}$ to the $9$-th power:
$$w^9 = 2^9 e^{45\pi i / 6} = 512 e^{15\pi i / 2}.$$
Reduce the angle modulo $2\pi$: $\dfrac{15\pi}{2} = 6\pi + \dfrac{3\pi}{2} \equiv -\dfrac{\pi}{2}$, so $e^{15\pi i / 2} = -i$. Therefore:
$$(-\sqrt{3} + i)^9 = -512i.$$`,
          },
          {
            id: 'prob-2-2-2',
            number: '2.2.2',
            title: 'Fourth Roots and Real Polynomial Factorization',
            difficulty: 'Standard',
            promptTex: String.raw`Find all four solutions to $\displaystyle z^4 = -16$, and pair conjugate roots to factor $z^4 + 16$ into two quadratics with purely real coefficients.`,
            hintTex: String.raw`Write $-16 = 16 e^{i\pi}$, divide $\pi + 2\pi k$ by $4$, and multiply each root with its complex conjugate.`,
            solutionTex: String.raw`Write $-16 = 16 e^{i(\pi + 2\pi k)}$. Taking fourth roots ($16^{1/4} = 2$) for $k = 0, 1, 2, 3$:
$$z_k = 2 \exp\!\left(i\,\dfrac{\pi + 2\pi k}{4}\right).$$
This yields the four roots on the circle $|z| = 2$:
\begin{align*}
z_0 &= 2 e^{i\pi/4} = \sqrt{2} + i\sqrt{2}, & z_3 &= 2 e^{7i\pi/4} = \sqrt{2} - i\sqrt{2}, \\
z_1 &= 2 e^{3i\pi/4} = -\sqrt{2} + i\sqrt{2}, & z_2 &= 2 e^{5i\pi/4} = -\sqrt{2} - i\sqrt{2}.
\end{align*}
Group conjugate pairs $(z - z_0)(z - z_3)$ and $(z - z_1)(z - z_2)$ using $(z - w)(z - w^*) = z^2 - 2(\operatorname{Re} w) z + |w|^2$:
\begin{align*}
(z - z_0)(z - z_3) &= z^2 - 2\sqrt{2}\,z + 4, \\
(z - z_1)(z - z_2) &= z^2 + 2\sqrt{2}\,z + 4.
\end{align*}
Thus $z^4 + 16 = \left(z^2 - 2\sqrt{2}\,z + 4\right)\left(z^2 + 2\sqrt{2}\,z + 4\right)$.`,
          },
          {
            id: 'prob-2-2-3',
            number: '2.2.3',
            title: 'Triple-Angle Identity via De Moivre',
            difficulty: 'Standard',
            promptTex: String.raw`Use De Moivre's Theorem with $n = 3$ to prove $\displaystyle \sin(3\theta) = 3\sin\theta - 4\sin^3\theta$.`,
            solutionTex: String.raw`By De Moivre's Theorem:
$$\cos(3\theta) + i\sin(3\theta) = (\cos\theta + i\sin\theta)^3.$$
Expand the right-hand side with the binomial coefficients $1, 3, 3, 1$ and $i^2 = -1$, $i^3 = -i$:
\begin{align*}
(\cos\theta + i\sin\theta)^3 &= \cos^3\theta + 3i\cos^2\theta\sin\theta - 3\cos\theta\sin^2\theta - i\sin^3\theta \\
&= (\cos^3\theta - 3\cos\theta\sin^2\theta) + i(3\cos^2\theta\sin\theta - \sin^3\theta).
\end{align*}
Equating the imaginary parts on both sides and replacing $\cos^2\theta = 1 - \sin^2\theta$ gives:
\begin{align*}
\sin(3\theta) &= 3(1 - \sin^2\theta)\sin\theta - \sin^3\theta \\
&= 3\sin\theta - 4\sin^3\theta.
\end{align*}`,
          },
          {
            id: 'prob-2-2-4',
            number: '2.2.4',
            title: 'Vanishing Sum of Hückel Cyclic Energy Shifts',
            difficulty: 'Derivation',
            promptTex: String.raw`For any integer $n \ge 2$, use the finite geometric series of the $n$-th roots of unity to prove that
$$\displaystyle \sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right) = 0 \qquad \text{and} \qquad \sum_{k=0}^{n-1} \sin\!\left(\dfrac{2\pi k}{n}\right) = 0.$$
Explain briefly what this implies for the sum of all $\pi$-orbital energies $\sum_{k=0}^{n-1} \varepsilon_k$ in a cyclic Hückel ring.`,
            solutionTex: String.raw`Let $\omega = e^{2\pi i / n}$. Because $n \ge 2$, we have $0 < \dfrac{2\pi}{n} \le \pi$, so $\omega \neq 1$, while $\omega^n = e^{2\pi i} = 1$. Summing the finite geometric series (§ 1.1):
$$\sum_{k=0}^{n-1} e^{2\pi i k / n} = \sum_{k=0}^{n-1} \omega^k = \dfrac{1 - \omega^n}{1 - \omega} = \dfrac{1 - 1}{1 - \omega} = 0.$$
Expand each term via Euler's formula $e^{2\pi i k / n} = \cos\!\left(\dfrac{2\pi k}{n}\right) + i\sin\!\left(\dfrac{2\pi k}{n}\right)$:
$$\left[\sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right)\right] + i\left[\sum_{k=0}^{n-1} \sin\!\left(\dfrac{2\pi k}{n}\right)\right] = 0.$$
Taking real and imaginary parts proves both identities vanish identically. Consequently, the total Hückel energy of the $n$ cyclic molecular orbitals $\varepsilon_k = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{n}\right)$ is
$$\sum_{k=0}^{n-1} \varepsilon_k = n\alpha + 2\beta \sum_{k=0}^{n-1} \cos\!\left(\dfrac{2\pi k}{n}\right) = n\alpha,$$
confirming conservation of trace ($\operatorname{Tr} H = n\alpha$): bonding stabilization and antibonding destabilization balance exactly across the complete basis.`,
          },
        ],
        formulaSheet: [
          {
            name: "Euler's Formula",
            formulaTex: String.raw`\displaystyle e^{i\theta} = \cos\theta + i\sin\theta`,
            conditionNote: String.raw`Valid for all $\theta \in \mathbb{R}$; $|e^{i\theta}| = 1$`,
          },
          {
            name: 'Exponential Cosine & Sine',
            formulaTex: String.raw`\displaystyle \cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}, \quad \sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}`,
            conditionNote: String.raw`Linearizes trig powers and products rapidly`,
          },
          {
            name: "De Moivre's Theorem",
            formulaTex: String.raw`\displaystyle (\cos\theta + i\sin\theta)^n = \cos(n\theta) + i\sin(n\theta)`,
            conditionNote: String.raw`Exact for every integer $n \in \mathbb{Z}$`,
          },
          {
            name: 'Complex $n$-th Roots',
            formulaTex: String.raw`\displaystyle z_k = R^{1/n} \exp\!\left(i\,\dfrac{\phi + 2\pi k}{n}\right)`,
            conditionNote: String.raw`$k = 0, 1, \dots, n - 1$ for $z^n = R e^{i\phi}$ ($R > 0$)`,
          },
          {
            name: 'Roots of Unity Sum',
            formulaTex: String.raw`\displaystyle \sum_{k=0}^{n-1} e^{2\pi i k / n} = 0`,
            conditionNote: String.raw`Holds for every integer $n \ge 2$`,
          },
        ],
        commonMistakes: [
          String.raw`Reporting only the $k = 0$ principal root $R^{1/n} e^{i\phi/n}$ when solving $z^n = w$ instead of generating all $n$ rotations $k = 0, 1, \dots, n - 1$.`,
          String.raw`Raising a base in Quadrant II or III to a power using an unshifted $\arctan(y/x)$ angle rather than the true quadrant angle $\theta$.`,
          String.raw`Dropping the factor of $i$ from the denominator of $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.`,
          String.raw`Forgetting that $e^{x + i y} = e^x e^{i y}$ has modulus $e^x$, not $1$, whenever $x = \operatorname{Re} z \neq 0$.`,
        ],
      },
      {
        id: '2-3',
        chapterNumber: 2,
        sectionCode: '2.3',
        title: 'Complex Logarithms, Hyperbolic Functions, and Phase',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['2-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Quantum Particle in a Box',
            context: 'Oscillatory wavevectors k vs. imaginary tunneling wavevectors i kappa inside barriers.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Hyperbolic identities for vibrational partition functions Z = 1 / [2 sinh(beta hbar omega / 2)].',
          },
        ],
        learningObjectives: [
          String.raw`Define the multi-valued complex logarithm $\ln z$ and its principal branch $\operatorname{Ln} z = \ln|z| + i\operatorname{Arg} z$.`,
          String.raw`Evaluate general complex powers $z^w = \exp(w\ln z)$ and recognize when $z^w$ is single-valued, finitely multi-valued, or infinitely multi-valued.`,
          String.raw`Convert freely between circular and hyperbolic functions using $\cos(i z) = \cosh z$ and $\sin(i z) = i\sinh z$.`,
          String.raw`Solve complex trigonometric equations outside $[-1, 1]$ and map oscillatory wavefunctions to evanescent tunneling states.`,
        ],
        overviewTex: String.raw`In real calculus, $\ln x$ exists only for $x > 0$, and $\cos x$ is trapped inside $[-1, 1]$. Stepping into the complex plane removes both barriers. Because $e^{z + 2\pi i} = e^z$, inverting the complex exponential defines a \textbf{multi-valued logarithm} $\ln z$ whose sheets sit $2\pi i$ apart, organized by a branch cut along the negative real axis.

At the same time, Euler's formula turns hyperbolic functions $\cosh z$ and $\sinh z$ into ordinary sine and cosine rotated onto the imaginary axis. This bridge lets us solve equations like $\cos z = 2$ and connect standing quantum waves directly to exponential tunneling across energy barriers.`,
        lectureBlocks: [
          {
            id: 'sec-2-3-log',
            heading: '1. The Multi-Valued Complex Logarithm & Branch Cuts',
            bodyTex: String.raw`To define $w = \ln z$ for a nonzero complex number $z \neq 0$, we invert the exponential relation $e^w = z$. Write $w = u + i v$ in rectangular form and $z = r e^{i\theta}$ in polar form ($r = |z| > 0$, $\theta = \operatorname{Arg} z \in (-\pi, \pi]$):
$$e^u e^{i v} = r e^{i(\theta + 2\pi k)}, \qquad k \in \mathbb{Z}.$$
Equating moduli forces $e^u = r \implies u = \ln|z|$ (the ordinary real natural logarithm), while equating phases yields $v = \operatorname{Arg} z + 2\pi k$:

\begin{definition}[General & Principal Complex Logarithm]
For any $z \neq 0$, the \textbf{multi-valued complex logarithm} is
\begin{equation}
\ln z = \ln|z| + i\big(\operatorname{Arg} z + 2\pi k\big), \qquad k \in \mathbb{Z}.
\end{equation}
Setting $k = 0$ selects the \textbf{principal value} (capitalized $\operatorname{Ln} z$), whose imaginary part lies inside $(-\pi, \pi]$:
\begin{equation}
\operatorname{Ln} z = \ln|z| + i\operatorname{Arg} z, \qquad -\pi < \operatorname{Arg} z \le \pi.
\end{equation}
\end{definition}

Why must we be careful with $\operatorname{Ln} z$? As $z$ crosses the negative real axis $(-\infty, 0]$ from the upper half-plane to the lower half-plane, $\operatorname{Arg} z$ jumps discontinuously from $+\pi$ to $-\pi$. Thus the ray $(-\infty, 0]$ acts as a \textbf{branch cut} separating sheets, and $z = 0$ is a \textbf{branch point}.

\textbf{Algebra Warning:} The familiar identity $\ln(z_1 z_2) = \ln z_1 + \ln z_2$ holds for the \emph{full sets} of multi-valued logarithms, but can fail for the principal branch $\operatorname{Ln}$ by $\pm 2\pi i$ whenever $\operatorname{Arg} z_1 + \operatorname{Arg} z_2$ exits $(-\pi, \pi]$. For instance, $\operatorname{Ln}((-1)(-1)) = \operatorname{Ln}(1) = 0$, whereas $\operatorname{Ln}(-1) + \operatorname{Ln}(-1) = i\pi + i\pi = 2\pi i$.`,
          },
          {
            id: 'sec-2-3-powers',
            heading: '2. General Complex Powers',
            bodyTex: String.raw`Using $a^b = e^{b\ln a}$ for positive reals as our model, we define arbitrary complex exponents through the complex logarithm:

\begin{definition}[General Complex Power]
For $z \neq 0$ and any complex exponent $w \in \mathbb{C}$,
\begin{align}
z^w &= \exp(w \ln z) \\
&= \exp\!\Big(w\big(\ln|z| + i\operatorname{Arg} z + 2\pi i k\big)\Big), \qquad k \in \mathbb{Z},
\end{align}
with \textbf{principal value} $z^w_{\text{prin}} = \exp(w\operatorname{Ln} z)$ corresponding to $k = 0$.
\end{definition}

Look at how $k$ controls the multiplicity of $z^w$:
\begin{itemize}
  \item If $w = n \in \mathbb{Z}$, then $e^{2\pi i n k} = 1$, so all $k$ collapse to a \textbf{single} value.
  \item If $w = p/q \in \mathbb{Q}$ in lowest terms ($q > 0$), then $e^{2\pi i p k / q}$ cycles through \textbf{exactly $q$ distinct values}, reproducing the $q$-th roots from § 2.2.
  \item If $w$ is irrational or non-real, distinct integers $k$ generate \textbf{infinitely many} distinct values.
\end{itemize}
A famous surprise occurs for $i^i$: since $\ln i = i\left(\dfrac{\pi}{2} + 2\pi k\right)$, multiplying by $i$ makes every value \textbf{purely real}:
$$i^i = \exp\!\left(i \cdot i\left(\dfrac{\pi}{2} + 2\pi k\right)\right) = e^{-\pi/2 - 2\pi k}, \qquad k \in \mathbb{Z},$$
with principal value $e^{-\pi/2} \approx 0.2079$.`,
          },
          {
            id: 'sec-2-3-hyperbolic',
            heading: '3. Hyperbolic Functions as Imaginary-Angle Trigonometry',
            bodyTex: String.raw`Recall the real hyperbolic cosine, sine, and tangent functions:
\begin{align*}
\cosh z &= \dfrac{e^z + e^{-z}}{2}, & \sinh z &= \dfrac{e^z - e^{-z}}{2}, \\
\tanh z &= \dfrac{\sinh z}{\cosh z},
\end{align*}
which are defined for all $z \in \mathbb{C}$ just like $\cos z = \dfrac{e^{iz} + e^{-iz}}{2}$ and $\sin z = \dfrac{e^{iz} - e^{-iz}}{2i}$. Comparing these definitions directly gives the bridge between oscillation and exponential decay:

\begin{theorem}[Circular-Hyperbolic Bridge Identities]
For every $z \in \mathbb{C}$:
\begin{align}
\cos(i z) &= \cosh z, & \sin(i z) &= i\sinh z, \\
\cosh(i z) &= \cos z, & \sinh(i z) &= i\sin z,
\end{align}
and the fundamental hyperbolic identity holds for all $z \in \mathbb{C}$:
\begin{equation}
\cosh^2 z - \sinh^2 z = 1.
\end{equation}
\end{theorem}

\begin{proof}
Substitute $i z$ into Euler's inverse formulas (§ 2.2):
\begin{align*}
\cos(i z) &= \dfrac{e^{i(i z)} + e^{-i(i z)}}{2} = \dfrac{e^{-z} + e^{z}}{2} = \cosh z, \\
\sin(i z) &= \dfrac{e^{i(i z)} - e^{-i(i z)}}{2i} = \dfrac{e^{-z} - e^{z}}{2i} \\
&= \dfrac{i(e^z - e^{-z})}{2} = i\sinh z.
\end{align*}
Setting $z \mapsto i z$ in $\cos^2(iz) + \sin^2(iz) = 1$ immediately gives $\cosh^2 z + (i\sinh z)^2 = \cosh^2 z - \sinh^2 z = 1$.
\end{proof}

Applying the angle-addition formulas to $z = x + i y$ separates complex trigonometric functions cleanly into real and imaginary components:
\begin{align*}
\sin(x + i y) &= \sin x \cos(i y) + \cos x \sin(i y) \\
&= \sin x \cosh y + i\cos x \sinh y, \\
\cos(x + i y) &= \cos x \cos(i y) - \sin x \sin(i y) \\
&= \cos x \cosh y - i\sin x \sinh y.
\end{align*}
Because $\cosh y$ and $\sinh y$ grow like $\dfrac{1}{2}e^{|y|}$, $|\sin z|$ and $|\cos z|$ are \textbf{unbounded} on $\mathbb{C}$! Consequently, equations such as $\cos z = 2$ or $\sin z = 5$ have valid complex solutions whenever $y \neq 0$.

\begin{remark}[Oscillation vs. Quantum Tunneling]
In the 1D time-independent Schrödinger equation $-\dfrac{\hbar^2}{2m}\psi'' + V_0 \psi = E \psi$, the general solution has wavevector $k = \dfrac{\sqrt{2m(E - V_0)}}{\hbar}$. When $E > V_0$, $k$ is real and $\psi(x) = A\cos(kx) + B\sin(kx)$ oscillates. Inside a classically forbidden barrier ($E < V_0$), $k = i\kappa$ becomes purely imaginary with $\kappa = \dfrac{\sqrt{2m(V_0 - E)}}{\hbar} > 0$, and the bridge identities automatically transform the wavefunction into real decaying and growing tunneling modes:
$$\cos(i\kappa x) = \cosh(\kappa x), \qquad \sin(i\kappa x) = i\sinh(\kappa x).$$
\end{remark}`,
          },
        ],
        visualId: 'complex-log-hyperbolic',
        workedExamples: [
          {
            id: 'ex-2-3-1',
            number: 'Example 2.3.1',
            title: 'Principal & Multi-Valued Complex Logarithms and Powers',
            promptTex: String.raw`Compute the full set of values $\ln(-1 + i)$ and its principal value $\operatorname{Ln}(-1 + i)$, then evaluate the principal value of $\displaystyle (1 + i)^{1 - i}$.`,
            stepsNote: String.raw`Always convert the base to modulus $r$ and principal argument $\operatorname{Arg} z \in (-\pi, \pi]$ before taking logarithms.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\ln(-1 + i)$ and $\operatorname{Ln}(-1 + i)$.}
In Quadrant II, $z = -1 + i$ has modulus $r = \sqrt{(-1)^2 + 1^2} = \sqrt{2}$ and principal argument $\operatorname{Arg}(-1 + i) = \dfrac{3\pi}{4}$. Therefore:
$$\ln(-1 + i) = \ln\sqrt{2} + i\left(\dfrac{3\pi}{4} + 2\pi k\right) = \dfrac{1}{2}\ln 2 + i\left(\dfrac{3\pi}{4} + 2\pi k\right), \qquad k \in \mathbb{Z}.$$
Setting $k = 0$ gives the principal value $\operatorname{Ln}(-1 + i) = \dfrac{1}{2}\ln 2 + \dfrac{3\pi}{4}i$.

\textbf{Step 2: Find $\operatorname{Ln}(1 + i)$.}
For $1 + i$ (Quadrant I), $|1 + i| = \sqrt{2}$ and $\operatorname{Arg}(1 + i) = \dfrac{\pi}{4}$, so
$$\operatorname{Ln}(1 + i) = \dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}i.$$

\textbf{Step 3: Exponentiate $(1 + i)^{1 - i} = \exp\!\big((1 - i)\operatorname{Ln}(1 + i)\big)$.}
Multiply the exponent carefully:
\begin{align*}
(1 - i)\left(\dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}i\right) &= \left(\dfrac{1}{2}\ln 2 + \dfrac{\pi}{4}\right) + i\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right).
\end{align*}
Applying $\exp(u + iv) = e^u(\cos v + i\sin v)$ yields the principal value:
\begin{align*}
(1 + i)^{1 - i}_{\text{prin}} &= \sqrt{2}\,e^{\pi/4}\cos\!\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right) \\
&\quad + i\sqrt{2}\,e^{\pi/4}\sin\!\left(\dfrac{\pi}{4} - \dfrac{1}{2}\ln 2\right).
\end{align*}`,
          },
          {
            id: 'ex-2-3-2',
            number: 'Example 2.3.2',
            title: 'Solving a Complex Trigonometric Equation Beyond [-1, 1]',
            promptTex: String.raw`Find all complex solutions $z \in \mathbb{C}$ to $\displaystyle \cos z = 2$.`,
            solutionTex: String.raw`\textbf{Step 1: Rewrite $\cos z$ in complex exponential form.}
$$\dfrac{e^{iz} + e^{-iz}}{2} = 2 \implies e^{iz} + e^{-iz} = 4.$$

\textbf{Step 2: Multiply by $e^{iz}$ to form a quadratic in $u = e^{iz}$.}
$$u^2 - 4u + 1 = 0 \implies u = \dfrac{4 \pm \sqrt{16 - 4}}{2} = 2 \pm \sqrt{3}.$$
Notice both $2 + \sqrt{3} > 0$ and $2 - \sqrt{3} = \dfrac{1}{2 + \sqrt{3}} > 0$ are positive real numbers!

\textbf{Step 3: Take the multi-valued complex logarithm.}
Since $u > 0$, $\operatorname{Arg} u = 0$, so $\ln u = \ln(2 \pm \sqrt{3}) + 2\pi i k$ ($k \in \mathbb{Z}$). Setting $i z = \ln u$ and dividing by $i$ (using $1/i = -i$):
$$z = -i\big[\ln(2 \pm \sqrt{3}) + 2\pi i k\big] = 2\pi k \mp i\ln(2 + \sqrt{3}), \qquad k \in \mathbb{Z}.$$
Check at $k = 0$: $\cos\!\big(\pm i\ln(2 + \sqrt{3})\big) = \cosh\!\big(\ln(2 + \sqrt{3})\big) = \dfrac{(2+\sqrt{3}) + (2-\sqrt{3})}{2} = 2$.`,
          },
          {
            id: 'ex-2-3-3',
            number: 'Example 2.3.3',
            title: 'Modulus Squared of Complex Cosine and Barrier Decay',
            promptTex: String.raw`Prove that for all $x, y \in \mathbb{R}$, $\displaystyle |\cos(x + i y)|^2 = \cos^2 x + \sinh^2 y$, and locate all zeros of $\cos z$ in $\mathbb{C}$.`,
            solutionTex: String.raw`\textbf{Step 1: Expand $\cos(x + i y)$ into real and imaginary parts.}
$$\cos(x + i y) = \cos x \cosh y - i\sin x \sinh y.$$

\textbf{Step 2: Compute $|\cos(x + i y)|^2 = (\operatorname{Re}\cos z)^2 + (\operatorname{Im}\cos z)^2$.}
\begin{align*}
|\cos(x + i y)|^2 &= \cos^2 x \cosh^2 y + \sin^2 x \sinh^2 y \\
&= \cos^2 x\,(1 + \sinh^2 y) + (1 - \cos^2 x)\sinh^2 y \\
&= \cos^2 x + \cos^2 x\sinh^2 y + \sinh^2 y - \cos^2 x\sinh^2 y \\
&= \cos^2 x + \sinh^2 y.
\end{align*}

\textbf{Step 3: Find all complex zeros.}
Because $\cos^2 x \ge 0$ and $\sinh^2 y \ge 0$ are nonnegative real squares, their sum vanishes if and only if both vanish simultaneously:
$$\sinh y = 0 \implies y = 0, \qquad \cos x = 0 \implies x = \dfrac{\pi}{2} + \pi k \quad (k \in \mathbb{Z}).$$
Hence $\cos z$ has no non-real complex zeros: all zeros lie strictly on the real axis.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-2-3-1',
            number: '2.3.1',
            title: 'Principal Logarithms and Branch-Cut Discontinuity',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $\operatorname{Ln}(-e^3)$ and $\operatorname{Ln}(1 - i\sqrt{3})$. Then let $z_1 = -1 + i\varepsilon$ and $z_2 = -1 - i\varepsilon$ ($\varepsilon > 0$ small) and evaluate $\displaystyle \lim_{\varepsilon \to 0^+} \big(\operatorname{Ln} z_1 - \operatorname{Ln} z_2\big)$.`,
            hintTex: String.raw`Use $\operatorname{Arg} z \in (-\pi, \pi]$; as $z$ sits just above vs. just below the negative real axis, its principal argument approaches $+\pi$ vs. $-\pi$.`,
            solutionTex: String.raw`For $z = -e^3$ on the negative real axis, $|z| = e^3$ and $\operatorname{Arg}(-e^3) = \pi$:
$$\operatorname{Ln}(-e^3) = \ln(e^3) + i\pi = 3 + i\pi.$$
For $z = 1 - i\sqrt{3}$ in Quadrant IV, $|z| = \sqrt{1 + 3} = 2$ and $\operatorname{Arg} z = -\dfrac{\pi}{3}$:
$$\operatorname{Ln}(1 - i\sqrt{3}) = \ln 2 - i\dfrac{\pi}{3}.$$
Finally, as $\varepsilon \to 0^+$, $z_1 = -1 + i\varepsilon$ approaches $-1$ from Quadrant II ($\operatorname{Arg} z_1 \to +\pi$) whereas $z_2 = -1 - i\varepsilon$ approaches $-1$ from Quadrant III ($\operatorname{Arg} z_2 \to -\pi$). Therefore:
$$\lim_{\varepsilon \to 0^+} \big(\operatorname{Ln} z_1 - \operatorname{Ln} z_2\big) = (0 + i\pi) - (0 - i\pi) = 2\pi i,$$
illustrating the $2\pi i$ jump across the branch cut $(-\infty, 0]$.`,
          },
          {
            id: 'prob-2-3-2',
            number: '2.3.2',
            title: 'Multi-Valued Complex Exponentiation',
            difficulty: 'Standard',
            promptTex: String.raw`Find all values of $\displaystyle (-i)^{\sqrt{2}}$ and compute the principal value of $\displaystyle (2i)^i$.`,
            hintTex: String.raw`Write $\ln(-i) = i\!\left(-\dfrac{\pi}{2} + 2\pi k\right)$ and $\operatorname{Ln}(2i) = \ln 2 + i\dfrac{\pi}{2}$.`,
            solutionTex: String.raw`For $z = -i$, $|-i| = 1$ ($\ln 1 = 0$) and $\operatorname{Arg}(-i) = -\dfrac{\pi}{2}$, so $\ln(-i) = i\!\left(-\dfrac{\pi}{2} + 2\pi k\right)$. Multiplying by $\sqrt{2}$ and exponentiating gives infinitely many unit-modulus values:
$$(-i)^{\sqrt{2}} = \exp\!\left(i\sqrt{2}\left(-\dfrac{\pi}{2} + 2\pi k\right)\right), \qquad k \in \mathbb{Z}.$$
For the principal value of $(2i)^i$, we have $\operatorname{Ln}(2i) = \ln 2 + i\dfrac{\pi}{2}$, so
$$i \operatorname{Ln}(2i) = i\ln 2 - \dfrac{\pi}{2}.$$
Exponentiating yields
$$(2i)^i_{\text{prin}} = e^{-\pi/2}\big(\cos(\ln 2) + i\sin(\ln 2)\big).$$`,
          },
          {
            id: 'prob-2-3-3',
            number: '2.3.3',
            title: 'Hyperbolic Reflection & Complex Sine Modulus',
            difficulty: 'Standard',
            promptTex: String.raw`Prove that $\displaystyle |\sin(x + i y)|^2 = \sin^2 x + \sinh^2 y$ for all $x, y \in \mathbb{R}$, and deduce all complex solutions to $\sin z = 0$.`,
            solutionTex: String.raw`Expand $\sin(x + i y) = \sin x \cosh y + i\cos x \sinh y$. Taking the sum of squared real and imaginary parts and substituting $\cosh^2 y = 1 + \sinh^2 y$ and $\cos^2 x = 1 - \sin^2 x$:
\begin{align*}
|\sin(x + i y)|^2 &= \sin^2 x \cosh^2 y + \cos^2 x \sinh^2 y \\
&= \sin^2 x\,(1 + \sinh^2 y) + (1 - \sin^2 x)\sinh^2 y \\
&= \sin^2 x + \sinh^2 y.
\end{align*}
Since $\sin^2 x \ge 0$ and $\sinh^2 y \ge 0$, $|\sin(x + i y)|^2 = 0 \iff \sin x = 0 \text{ and } \sinh y = 0$. Thus $y = 0$ and $x = n\pi$ ($n \in \mathbb{Z}$), confirming $\sin z$ has only its real zeros.`,
          },
          {
            id: 'prob-2-3-4',
            number: '2.3.4',
            title: 'Solving Complex Hyperbolic Equations & Osborn Verification',
            difficulty: 'Derivation',
            promptTex: String.raw`Find all complex solutions $z \in \mathbb{C}$ to $\displaystyle \cosh z = \dfrac{1}{2}$, and verify the hyperbolic identity $\displaystyle \sinh(2z) = 2\sinh z \cosh z$ directly from $\sin(2i z) = 2\sin(i z)\cos(i z)$.`,
            solutionTex: String.raw`\textbf{Part 1: Solve $\cosh z = \dfrac{1}{2}$.}
Write $\cosh z = \dfrac{e^z + e^{-z}}{2} = \dfrac{1}{2}$, so $e^z + e^{-z} = 1$. Multiplying both sides by $e^z$ forms the quadratic $e^{2z} - e^z + 1 = 0$, whose roots are
$$e^z = \dfrac{1 \pm i\sqrt{3}}{2} = e^{\pm i\pi/3}.$$
Taking the multi-valued complex logarithm gives all solutions:
$$z = i\left(\pm\dfrac{\pi}{3} + 2\pi k\right), \qquad k \in \mathbb{Z}.$$

\textbf{Part 2: Derive $\sinh(2z) = 2\sinh z \cosh z$ via the circular-hyperbolic bridge.}
Start from the trigonometric identity $\sin(2w) = 2\sin w \cos w$, valid for all $w \in \mathbb{C}$, and set $w = i z$:
$$\sin(2i z) = 2\sin(i z)\cos(i z).$$
Apply $\sin(i z) = i\sinh z$, $\sin(2iz) = i\sinh(2z)$, and $\cos(i z) = \cosh z$:
$$i\sinh(2z) = 2(i\sinh z)(\cosh z).$$
Dividing both sides by $i$ gives $\sinh(2z) = 2\sinh z \cosh z$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Complex Logarithm',
            formulaTex: String.raw`\displaystyle \ln z = \ln|z| + i(\operatorname{Arg} z + 2\pi k)`,
            conditionNote: String.raw`$z \neq 0$, $k \in \mathbb{Z}$; principal $\operatorname{Ln} z$ sets $k = 0$`,
          },
          {
            name: 'General Complex Power',
            formulaTex: String.raw`\displaystyle z^w = \exp(w\ln z)`,
            conditionNote: String.raw`Principal value uses $w\operatorname{Ln} z$; single-valued if $w \in \mathbb{Z}$`,
          },
          {
            name: 'Hyperbolic Definitions',
            formulaTex: String.raw`\displaystyle \cosh z = \dfrac{e^z + e^{-z}}{2}, \quad \sinh z = \dfrac{e^z - e^{-z}}{2}`,
            conditionNote: String.raw`Satisfies $\cosh^2 z - \sinh^2 z = 1$ for all $z \in \mathbb{C}$`,
          },
          {
            name: 'Circular-Hyperbolic Bridge',
            formulaTex: String.raw`\displaystyle \cos(i z) = \cosh z, \quad \sin(i z) = i\sinh z`,
            conditionNote: String.raw`Also $\cosh(i z) = \cos z$ and $\sinh(i z) = i\sin z$`,
          },
          {
            name: 'Complex Trig Decomposition',
            formulaTex: String.raw`\displaystyle \sin(x + i y) = \sin x\cosh y + i\cos x\sinh y`,
            conditionNote: String.raw`Yields $|\sin(x + i y)|^2 = \sin^2 x + \sinh^2 y$`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming $\operatorname{Ln}(z_1 z_2) = \operatorname{Ln} z_1 + \operatorname{Ln} z_2$ holds without shifting by $\pm 2\pi i$ when $\operatorname{Arg} z_1 + \operatorname{Arg} z_2$ falls outside $(-\pi, \pi]$.`,
          String.raw`Applying real power laws like $(z^a)^b = z^{ab}$ blindly to multi-valued complex powers (for example, $(i^4)^{1/4} = 1^{1/4}$ has four roots, not just $i$).`,
          String.raw`Forgetting the factor of $i$ in $\sin(i z) = i\sinh z$ or flipping the minus sign in $\cos(x + i y) = \cos x\cosh y - i\sin x\sinh y$.`,
          String.raw`Assuming $|\sin z| \le 1$ and $|\cos z| \le 1$ remain true off the real axis; for $y \neq 0$, both grow exponentially like $\dfrac{1}{2}e^{|y|}$.`,
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Linear Algebra',
    subtitle: 'Matrix algebra, linear systems, determinants, vector spaces, and Hermitian diagonalization.',
    sections: [
      {
        id: '3-1',
        chapterNumber: 3,
        sectionCode: '3.1',
        title: 'Matrix Algebra, Operations, and Special Matrices',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: [],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Symmetric Hamiltonian and topological adjacency matrices encoding pi-bond connectivity.',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Orthogonal rotation and reflection matrices acting on molecular coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Perform matrix addition, scalar multiplication, and non-commutative matrix multiplication $AB$ using index notation.`,
          String.raw`Compute transposes $A^T$, Hermitian conjugates $A^\dagger$, and traces $\operatorname{Tr}(A)$, applying reversal rules cleanly.`,
          String.raw`Identify diagonal, symmetric, skew-symmetric, Hermitian, orthogonal, and unitary matrices.`,
          String.raw`Invert nonsingular matrices via the $2\times 2$ explicit formula and Gauss-Jordan elimination $[A \mid I] \longrightarrow [I \mid A^{-1}]$.`,
        ],
        overviewTex: String.raw`Before solving linear systems or computing eigenvalues, we need the grammar of matrices themselves. A matrix is far more than a rectangular grid of numbers: it is an operator that stretches, shears, reflects, or rotates vectors, and multiplying two matrices corresponds to applying one linear transformation after another.

Because composition of geometric actions depends on order, matrix multiplication is fundamentally \textbf{non-commutative} ($AB \neq BA$). Special matrix families ($A^T = A$, $A^\dagger = A$, $Q^T Q = I$, $U^\dagger U = I$) preserve symmetry, real energy eigenvalues, or geometric lengths, making them the algebraic backbone of quantum chemistry and molecular symmetry.`,
        lectureBlocks: [
          {
            id: 'sec-3-1-operations',
            heading: '1. Matrix Dimensions, Index Notation & Matrix Multiplication',
            bodyTex: String.raw`An $m \times n$ matrix $A = [a_{ij}]$ has $m$ rows and $n$ columns, where $a_{ij}$ sits in row $i$ ($1 \le i \le m$) and column $j$ ($1 \le j \le n$). Matrices of identical dimensions add and scale entrywise: $(cA + B)_{ij} = c\,a_{ij} + b_{ij}$. Multiplication, however, pairs rows of the left factor with columns of the right factor.

\begin{definition}[Matrix Product & Trace]
Let $A$ be an $m \times p$ matrix and $B$ be a $p \times n$ matrix (inner dimensions match). Their product $C = AB$ is the $m \times n$ matrix whose $(i, j)$ entry is:
\begin{equation}
(AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}.
\end{equation}
For a square $n \times n$ matrix $A$, the \textbf{trace} is the sum of its main diagonal entries:
\begin{equation}
\operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii}.
\end{equation}
\end{definition}

While matrix multiplication is associative ($(AB)C = A(BC)$) and distributive ($A(B + C) = AB + AC$), two everyday scalar rules \textbf{fail}:
\begin{itemize}
  \item \textbf{Non-commutativity:} Even when $AB$ and $BA$ are both defined, generally $AB \neq BA$. The difference $[A, B] = AB - BA$ is the \textbf{commutator}, which measures whether two quantum observables can be known simultaneously.
  \item \textbf{Zero divisors & cancellation:} $AB = 0$ does \emph{not} imply $A = 0$ or $B = 0$.
\end{itemize}
Even though $AB \neq BA$, the trace always obeys the \textbf{cyclic property} $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$ whenever both products are square.`,
          },
          {
            id: 'sec-3-1-special',
            heading: '2. Transpose, Hermitian Adjoint & Special Matrix Families',
            bodyTex: String.raw`Flipping rows and columns defines the \textbf{transpose} $(A^T)_{ij} = a_{ji}$. When entries are complex numbers, combining transposition with complex conjugation yields the \textbf{Hermitian conjugate} (or adjoint):
$$A^\dagger = (A^*)^T, \qquad (A^\dagger)_{ij} = a_{ji}^*.$$
Notice both operations reverse the order of multiplication:
$$(AB)^T = B^T A^T, \qquad (AB)^\dagger = B^\dagger A^\dagger.$$

\begin{definition}[Fundamental Square Matrix Classes]
Let $I_n = [\delta_{ij}]$ denote the $n \times n$ identity matrix ($\delta_{ij} = 1$ if $i = j$, else $0$):
\begin{itemize}
  \item \textbf{Diagonal & Triangular:} $D$ is diagonal if $d_{ij} = 0$ for $i \neq j$; upper (lower) triangular matrices vanish below (above) the main diagonal.
  \item \textbf{Symmetric & Skew-Symmetric:} $A^T = A$ (symmetric) vs. $A^T = -A$ (skew-symmetric, forcing diagonal entries $a_{ii} = 0$).
  \item \textbf{Hermitian:} $A^\dagger = A$, forcing every diagonal entry $a_{ii} = a_{ii}^*$ to be real and $a_{ji} = a_{ij}^*$.
  \item \textbf{Orthogonal & Unitary:} A real matrix $Q$ is \textbf{orthogonal} if $Q^T Q = Q Q^T = I_n$; a complex matrix $U$ is \textbf{unitary} if $U^\dagger U = U U^\dagger = I_n$.
\end{itemize}
\end{definition}

Every square matrix splits uniquely into a symmetric plus skew-symmetric part:
$$A = \dfrac{1}{2}(A + A^T) + \dfrac{1}{2}(A - A^T).$$`,
          },
          {
            id: 'sec-3-1-inverses',
            heading: '3. Matrix Inverses & Gauss-Jordan Inversion',
            bodyTex: String.raw`A square $n \times n$ matrix $A$ is \textbf{invertible} (or \textbf{nonsingular}) if there exists an $n \times n$ matrix $A^{-1}$ such that
$$A A^{-1} = A^{-1} A = I_n.$$
When an inverse exists, it is unique. A matrix with no inverse is called \textbf{singular}. Just like transposes, inverses reverse product order:
\begin{equation}
(AB)^{-1} = B^{-1} A^{-1}.
\end{equation}

For any $2 \times 2$ matrix with $ad - bc \neq 0$, the inverse has a direct closed-form formula:
\begin{equation}
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \implies A^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}.
\end{equation}
For $3 \times 3$ and larger matrices, we compute $A^{-1}$ systematically via \textbf{Gauss-Jordan inversion}: form the $n \times 2n$ block matrix $[A \mid I_n]$ and apply elementary row operations until the left half reaches $I_n$; the right half automatically transforms into $A^{-1}$:
$$[A \mid I_n] \xrightarrow{\text{RREF}} [I_n \mid A^{-1}].$$
If the left block produces a row of zeros before reaching $I_n$, then $A$ is singular and $A^{-1}$ does not exist.

\begin{remark}[Rotations & Adjacency Matrices in Chemistry]
The 2D molecular rotation matrix $R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ is orthogonal ($R(\theta)^T R(\theta) = I_2$), so undoing a rotation requires no elimination: $R(\theta)^{-1} = R(\theta)^T = R(-\theta)$. In Hückel theory, the $\pi$-connectivity of a conjugated molecule is stored in a real symmetric adjacency matrix ($A^T = A$).
\end{remark}`,
          },
        ],
        visualId: 'matrix-algebra-transforms',
        workedExamples: [
          {
            id: 'ex-3-1-1',
            number: 'Example 3.1.1',
            title: 'Non-Commutativity, Commutator & Trace Cyclic Property',
            promptTex: String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}$, compute $AB$, $BA$, the commutator $[A, B] = AB - BA$, and verify that $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$.`,
            stepsNote: String.raw`Entry $(i, j)$ of a product equals the dot product of row $i$ of the left matrix with column $j$ of the right matrix.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $AB$ and $BA$.}
\begin{align*}
AB &= \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}
= \begin{bmatrix} 1(2) + 2(3) & 1(-1) + 2(4) \\ 0(2) - 1(3) & 0(-1) - 1(4) \end{bmatrix}
= \begin{bmatrix} 8 & 7 \\ -3 & -4 \end{bmatrix}, \\
BA &= \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}
= \begin{bmatrix} 2(1) - 1(0) & 2(2) - 1(-1) \\ 3(1) + 4(0) & 3(2) + 4(-1) \end{bmatrix}
= \begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix}.
\end{align*}

\textbf{Step 2: Evaluate the commutator $[A, B] = AB - BA$.}
$$[A, B] = \begin{bmatrix} 8 & 7 \\ -3 & -4 \end{bmatrix} - \begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ -6 & -6 \end{bmatrix} \neq 0,$$
confirming that $A$ and $B$ do not commute.

\textbf{Step 3: Verify cyclic trace invariance.}
$$\operatorname{Tr}(AB) = 8 + (-4) = 4, \qquad \operatorname{Tr}(BA) = 2 + 2 = 4.$$`,
          },
          {
            id: 'ex-3-1-2',
            number: 'Example 3.1.2',
            title: 'Gauss-Jordan Inversion of a 3x3 Matrix',
            promptTex: String.raw`Use Gauss-Jordan elimination on $[A \mid I_3]$ to find $A^{-1}$ for
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 3 \\ 1 & 3 & 3 \end{bmatrix}.$$`,
            solutionTex: String.raw`\textbf{Step 1: Augment $A$ with $I_3$ and clear column 1.}
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
2 & 5 & 3 & 0 & 1 & 0 \\
1 & 3 & 3 & 0 & 0 & 1
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
0 & 1 & 1 & -2 & 1 & 0 \\
0 & 1 & 2 & -1 & 0 & 1
\end{array}\right].
\end{align*}

\textbf{Step 2: Clear below the second pivot, then back-eliminate upward.}
Apply $R_3 \rightarrow R_3 - R_2$, followed by $R_2 \rightarrow R_2 - R_3$ and $R_1 \rightarrow R_1 - R_3$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
0 & 1 & 1 & -2 & 1 & 0 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - R_3 \\ R_1 \rightarrow R_1 - R_3}}
\left[\begin{array}{ccc|ccc}
1 & 2 & 0 & 0 & 1 & -1 \\
0 & 1 & 0 & -3 & 2 & -1 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right].
\end{align*}
Finally clear column 2 above row 2 with $R_1 \rightarrow R_1 - 2R_2$:
$$\left[\begin{array}{ccc|ccc}
1 & 0 & 0 & 6 & -3 & 1 \\
0 & 1 & 0 & -3 & 2 & -1 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right] \implies A^{-1} = \begin{bmatrix} 6 & -3 & 1 \\ -3 & 2 & -1 \\ 1 & -1 & 1 \end{bmatrix}.$$
Multiplying $A A^{-1}$ confirms every entry matches $I_3$.`,
          },
          {
            id: 'ex-3-1-3',
            number: 'Example 3.1.3',
            title: 'Hermitian and Unitary Properties of a Pauli Spin Matrix',
            promptTex: String.raw`Show that the Pauli spin matrix $\sigma_y = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}$ is both \textbf{Hermitian} ($\sigma_y^\dagger = \sigma_y$) and \textbf{unitary} ($\sigma_y^\dagger \sigma_y = I_2$), and determine $\sigma_y^{-1}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the Hermitian adjoint $\sigma_y^\dagger = (\sigma_y^*)^T$.}
Take the complex conjugate of every entry, then transpose rows and columns:
$$\sigma_y^* = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix} \implies \sigma_y^\dagger = (\sigma_y^*)^T = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix} = \sigma_y.$$
Hence $\sigma_y$ is Hermitian.

\textbf{Step 2: Test unitarity $\sigma_y^\dagger \sigma_y = I_2$.}
Using $\sigma_y^\dagger = \sigma_y$ and $i^2 = -1$:
$$\sigma_y^\dagger \sigma_y = \sigma_y^2 = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}\begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix} = \begin{bmatrix} -i^2 & 0 \\ 0 & -i^2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2.$$
Thus $\sigma_y$ is unitary, and $\sigma_y^2 = I_2$ implies $\sigma_y^{-1} = \sigma_y^\dagger = \sigma_y$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-1-1',
            number: '3.1.1',
            title: 'Matrix Dimensions, Products & Transpose Reversal',
            difficulty: 'Foundational',
            promptTex: String.raw`Let $A = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1 \\ -1 & 0 \\ 3 & 2 \end{bmatrix}$. State which of $A + B$, $AB$, and $BA$ are defined, evaluate $AB$, and verify directly that $(AB)^T = B^T A^T$.`,
            hintTex: String.raw`$A$ is $2 \times 3$ and $B$ is $3 \times 2$; check inner dimensions before multiplying.`,
            solutionTex: String.raw`Because $A$ is $2 \times 3$ and $B$ is $3 \times 2$, $A + B$ is \textbf{undefined} (mismatched shapes), while $AB$ ($2 \times 2$) and $BA$ ($3 \times 3$) are both defined. Computing $AB$:
$$AB = \begin{bmatrix} 1(2) + (-2)(-1) + 3(3) & 1(1) + (-2)(0) + 3(2) \\ 0(2) + 4(-1) + (-1)(3) & 0(1) + 4(0) + (-1)(2) \end{bmatrix} = \begin{bmatrix} 13 & 7 \\ -7 & -2 \end{bmatrix}.$$
Taking the transpose gives $(AB)^T = \begin{bmatrix} 13 & -7 \\ 7 & -2 \end{bmatrix}$. Computing $B^T A^T$ directly:
$$B^T A^T = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -2 & 4 \\ 3 & -1 \end{bmatrix} = \begin{bmatrix} 13 & -7 \\ 7 & -2 \end{bmatrix} = (AB)^T.$$`,
          },
          {
            id: 'prob-3-1-2',
            number: '3.1.2',
            title: 'Symmetric-Skew Decomposition & 2x2 Inversion',
            difficulty: 'Standard',
            promptTex: String.raw`For $M = \begin{bmatrix} 4 & 5 \\ 1 & 2 \end{bmatrix}$, decompose $M = S + K$ into symmetric ($S^T = S$) and skew-symmetric ($K^T = -K$) parts, then compute $M^{-1}$ using the explicit $2 \times 2$ inverse formula.`,
            hintTex: String.raw`Use $S = \dfrac{1}{2}(M + M^T)$ and $K = \dfrac{1}{2}(M - M^T)$.`,
            solutionTex: String.raw`With $M^T = \begin{bmatrix} 4 & 1 \\ 5 & 2 \end{bmatrix}$:
$$S = \dfrac{1}{2}(M + M^T) = \begin{bmatrix} 4 & 3 \\ 3 & 2 \end{bmatrix}, \qquad K = \dfrac{1}{2}(M - M^T) = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}.$$
Check: $S^T = S$, $K^T = -K$, and $S + K = \begin{bmatrix} 4 & 5 \\ 1 & 2 \end{bmatrix} = M$. For the inverse, $ad - bc = 4(2) - 5(1) = 3 \neq 0$, so:
$$M^{-1} = \dfrac{1}{3}\begin{bmatrix} 2 & -5 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} \dfrac{2}{3} & -\dfrac{5}{3} \\ -\dfrac{1}{3} & \dfrac{4}{3} \end{bmatrix}.$$`,
          },
          {
            id: 'prob-3-1-3',
            number: '3.1.3',
            title: '3x3 Gauss-Jordan Matrix Inversion',
            difficulty: 'Standard',
            promptTex: String.raw`Find the inverse matrix $A^{-1}$ using Gauss-Jordan elimination on $[A \mid I_3]$ for
$$A = \begin{bmatrix} 1 & 0 & 2 \\ 2 & -1 & 3 \\ 4 & 1 & 8 \end{bmatrix}.$$`,
            solutionTex: String.raw`Clear column 1 using $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 - 4R_1$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
2 & -1 & 3 & 0 & 1 & 0 \\
4 & 1 & 8 & 0 & 0 & 1
\end{array}\right]
&\longrightarrow
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & -1 & -1 & -2 & 1 & 0 \\
0 & 1 & 0 & -4 & 0 & 1
\end{array}\right].
\end{align*}
Swap $R_2 \leftrightarrow R_3$, then eliminate row 3 via $R_3 \rightarrow R_3 + R_2$ and $R_3 \rightarrow -R_3$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & -1 & -1 & -2 & 1 & 0
\end{array}\right]
&\longrightarrow
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & 0 & 1 & 6 & -1 & -1
\end{array}\right].
\end{align*}
Finally apply $R_1 \rightarrow R_1 - 2R_3$:
$$\left[\begin{array}{ccc|ccc}
1 & 0 & 0 & -11 & 2 & 2 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & 0 & 1 & 6 & -1 & -1
\end{array}\right] \implies A^{-1} = \begin{bmatrix} -11 & 2 & 2 \\ -4 & 0 & 1 \\ 6 & -1 & -1 \end{bmatrix}.$$`,
          },
          {
            id: 'prob-3-1-4',
            number: '3.1.4',
            title: 'Orthogonal 2D Rotation Group & Product Inverse',
            difficulty: 'Derivation',
            promptTex: String.raw`For the 2D counterclockwise rotation matrix $R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$:
(a) prove that $R(\theta)^T R(\theta) = I_2$ so $R(\theta)^{-1} = R(-\theta)$;
(b) compute $R(\alpha)R(\beta)$ explicitly to prove $R(\alpha)R(\beta) = R(\alpha + \beta)$.`,
            solutionTex: String.raw`\textbf{Part (a): Verify orthogonality.}
\begin{align*}
R(\theta)^T R(\theta) &= \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\
&= \begin{bmatrix} \cos^2\theta + \sin^2\theta & 0 \\ 0 & \sin^2\theta + \cos^2\theta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2.
\end{align*}
Because $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$, we have $R(\theta)^{-1} = R(\theta)^T = R(-\theta)$.

\textbf{Part (b): Composition of rotations.}
\begin{align*}
R(\alpha)R(\beta) &= \begin{bmatrix} \cos\alpha\cos\beta - \sin\alpha\sin\beta & -(\cos\alpha\sin\beta + \sin\alpha\cos\beta) \\ \sin\alpha\cos\beta + \cos\alpha\sin\beta & \cos\alpha\cos\beta - \sin\alpha\sin\beta \end{bmatrix} \\
&= \begin{bmatrix} \cos(\alpha+\beta) & -\sin(\alpha+\beta) \\ \sin(\alpha+\beta) & \cos(\alpha+\beta) \end{bmatrix} = R(\alpha+\beta).
\end{align*}`,
          },
        ],
        formulaSheet: [
          {
            name: 'Matrix Product Entry',
            formulaTex: String.raw`\displaystyle (AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}`,
            conditionNote: String.raw`Defined when $A$ is $m \times p$ and $B$ is $p \times n$; generally $AB \neq BA$`,
          },
          {
            name: 'Trace & Cyclic Property',
            formulaTex: String.raw`\displaystyle \operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii}, \qquad \operatorname{Tr}(AB) = \operatorname{Tr}(BA)`,
            conditionNote: String.raw`Linear and invariant under cyclic permutations`,
          },
          {
            name: 'Transpose & Adjoint Reversal',
            formulaTex: String.raw`\displaystyle (AB)^T = B^T A^T, \qquad (AB)^\dagger = B^\dagger A^\dagger`,
            conditionNote: String.raw`Where $A^\dagger = (A^*)^T$ is the conjugate transpose`,
          },
          {
            name: '2x2 Matrix Inverse',
            formulaTex: String.raw`\displaystyle \begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
            conditionNote: String.raw`Exists if and only if $ad - bc \neq 0$; also $(AB)^{-1} = B^{-1}A^{-1}$`,
          },
          {
            name: 'Hermitian & Unitary Criteria',
            formulaTex: String.raw`\displaystyle A^\dagger = A \;\text{(Hermitian)}, \qquad U^\dagger U = I \;\text{(Unitary)}`,
            conditionNote: String.raw`Real special cases: symmetric ($A^T = A$) and orthogonal ($Q^T Q = I$)`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming $AB = BA$: matrix multiplication is generally non-commutative, and even dimension compatibility can fail for $BA$ when $AB$ exists.`,
          String.raw`Forgetting to reverse factor order in $(AB)^T = B^T A^T$, $(AB)^\dagger = B^\dagger A^\dagger$, and $(AB)^{-1} = B^{-1} A^{-1}$.`,
          String.raw`Taking the transpose $A^T$ instead of the conjugate transpose $A^\dagger = (A^*)^T$ when testing whether a complex matrix is Hermitian or unitary.`,
          String.raw`Swapping the wrong signs or forgetting to divide by $ad - bc$ when applying the explicit $2 \times 2$ inverse formula.`,
        ],
      },
      {
        id: '3-2',
        chapterNumber: 3,
        sectionCode: '3.2',
        title: 'Linear Systems, Row Reduction, and Rank',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['3-1'],
        chemistryConnections: [
          {
            pageId: 'equation-balancer',
            label: 'Stoichiometric Equation Balancer',
            context: 'Null-space kernel vectors of elemental composition matrices.',
          },
        ],
        learningObjectives: [
          'Encode linear systems as augmented matrices and reduce them systematically to row echelon form (REF) and reduced row echelon form (RREF).',
          'Classify consistent (unique vs. infinitely many solutions) and inconsistent systems using pivot positions and matrix rank.',
          'Write general solution sets in parametric vector form separating a particular solution from the null space (kernel).',
          'Apply the Rank-Nullity Theorem to solve chemical stoichiometry conservation equations.',
        ],
        overviewTex: String.raw`Systems of simultaneous linear equations appear across physical chemistry whenever conservation laws, multicomponent spectroscopic Beer-Lambert mixtures, or steady-state kinetic rate networks are coupled together. Rather than solving equations ad hoc by substitution, matrix elimination turns every linear system $A\mathbf{x} = \mathbf{b}$ into an invariant canonical structure.

By counting pivots in the reduced matrix, we extract the \textbf{rank} and \textbf{nullity} of $A$, determine immediately whether a solution exists and whether it is unique, and characterize all degrees of freedom as vectors in the null space $\ker(A)$.`,
        lectureBlocks: [
          {
            id: 'sec-3-2-rref',
            heading: '1. Augmented Matrices, Row Operations & RREF',
            bodyTex: String.raw`A system of $m$ linear equations in $n$ unknowns $x_1, x_2, \dots, x_n$ is written in compact matrix form as $A\mathbf{x} = \mathbf{b}$ and stored as an $m \times (n + 1)$ \textbf{augmented matrix} $[A \mid \mathbf{b}]$. Three \textbf{elementary row operations} transform $[A \mid \mathbf{b}]$ without changing its solution set:
\begin{enumerate}
  \item \textbf{Row swap} ($R_i \leftrightarrow R_j$): interchange two rows.
  \item \textbf{Row scaling} ($R_i \rightarrow c R_i$, $c \neq 0$): multiply a row by a nonzero scalar.
  \item \textbf{Row replacement} ($R_i \rightarrow R_i + c R_j$, $i \neq j$): add a multiple of one row to another.
\end{enumerate}
Because every elementary row operation is invertible, any matrix obtained by these steps represents an equivalent linear system with the exact same solutions.

\begin{definition}[Row Echelon Form (REF) & Reduced Row Echelon Form (RREF)]
A matrix is in \textbf{row echelon form (REF)} if:
\begin{enumerate}
  \item All zero rows sit at the bottom of the matrix.
  \item Each leading nonzero entry (\textbf{pivot}) of a nonzero row lies strictly to the right of the pivot in the row above it.
\end{enumerate}
It is in \textbf{reduced row echelon form (RREF)} if, additionally:
\begin{enumerate}
  \item Every pivot equals $1$ (a leading $1$).
  \item Every pivot is the \emph{only} nonzero entry in its column (entries above and below each pivot are $0$).
\end{enumerate}
\end{definition}

While a matrix can have many different row echelon forms depending on scaling choices, the \textbf{reduced row echelon form} $\operatorname{rref}(A)$ is \textbf{mathematically unique}. Columns containing pivots correspond to \textbf{pivot (basic) variables}, while columns without pivots correspond to \textbf{free variables}.`,
          },
          {
            id: 'sec-3-2-rank-classification',
            heading: '2. Rank, Nullity & Solution Classification',
            bodyTex: String.raw`Reducing an augmented matrix $[A \mid \mathbf{b}]$ exposes two fundamental integers that govern existence and uniqueness.

\begin{definition}[Rank and Nullity]
Let $A$ be an $m \times n$ matrix.
\begin{itemize}
  \item The \textbf{rank} of $A$, denoted $\operatorname{rank}(A)$ or $r$, is the number of pivot positions in any row echelon form of $A$.
  \item The \textbf{null space} (or \textbf{kernel}) of $A$ is the solution set of the homogeneous system:
  $$\ker(A) = \{ \mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0} \}.$$
  Its dimension, equal to the number of free variables $n - r$, is the \textbf{nullity} $\operatorname{nullity}(A) = \dim\ker(A)$.
\end{itemize}
\end{definition}

\begin{theorem}[Rouché-Capelli Classification & Rank-Nullity]
Consider an $m \times n$ linear system $A\mathbf{x} = \mathbf{b}$ with $r = \operatorname{rank}(A)$:
\begin{enumerate}
  \item \textbf{Consistency:} The system is consistent (has at least one solution) if and only if no pivot lies in the augmented column $\mathbf{b}$, equivalently:
  $$\operatorname{rank}[A \mid \mathbf{b}] = \operatorname{rank}(A).$$
  A row of the form $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ yields $\operatorname{rank}[A\mid\mathbf{b}] = r + 1$ and signals \textbf{inconsistency}.
  \item \textbf{Uniqueness vs. Freedom:} If consistent, the system has a \textbf{unique solution} when $r = n$ (zero free variables) and \textbf{infinitely many solutions} when $r < n$.
  \item \textbf{Rank-Nullity Identity:} For every $m \times n$ matrix $A$:
  $$\operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$
\end{enumerate}
\end{theorem}

\begin{remark}[Geometric Meaning in $\mathbb{R}^2$ and $\mathbb{R}^3$]
In $\mathbb{R}^2$, two lines $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$ intersect at one point ($\operatorname{rank}(A) = 2$), coincide along the same line ($\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 1$, nullity $= 1$), or run parallel without meeting ($\operatorname{rank}(A) = 1 < \operatorname{rank}[A\mid\mathbf{b}] = 2$).
\end{remark}`,
          },
          {
            id: 'sec-3-2-nullspace-stoich',
            heading: '3. Parametric Vector Form & Stoichiometric Conservation',
            bodyTex: String.raw`When a consistent system has free variables ($n - r > 0$), solving each pivot equation from the RREF in terms of the free variables expresses the solution set geometrically as a translated copy of $\ker(A)$.

\begin{theorem}[Structure of the General Solution]
Suppose $\mathbf{x}_p$ is any one particular solution satisfying $A\mathbf{x}_p = \mathbf{b}$. Then every solution $\mathbf{x}$ to $A\mathbf{x} = \mathbf{b}$ has the form
\begin{equation}
\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h, \qquad \mathbf{x}_h \in \ker(A).
\end{equation}
Equivalently, in parametric vector form with free parameters $t_1, \dots, t_{n-r} \in \mathbb{R}$ and kernel basis vectors $\mathbf{v}_1, \dots, \mathbf{v}_{n-r}$,
\begin{equation}
\mathbf{x} = \mathbf{x}_p + t_1 \mathbf{v}_1 + t_2 \mathbf{v}_2 + \dots + t_{n-r} \mathbf{v}_{n-r}.
\end{equation}
\end{theorem}

\begin{remark}[Chemical Stoichiometry as a Null-Space Problem]
Every chemical reaction with $n$ molecular species and $m$ conserved elements (or net charge) imposes homogeneous linear conservation constraints $M\mathbf{\nu} = \mathbf{0}$, where entries $M_{ij}$ record the signed atom count of element $i$ in species $j$ (positive on reactants, negative on products, or vice versa) and $\mathbf{\nu} = (\nu_1, \dots, \nu_n)^T$ lists the stoichiometric coefficients. Balancing a chemical reaction is precisely finding a strictly positive integer vector inside $\ker(M)$! When $\operatorname{nullity}(M) = 1$, the reaction has a unique minimal balanced equation up to scaling; when $\operatorname{nullity}(M) \ge 2$, the species can react in two or more independent reaction pathways simultaneously.
\end{remark}`,
          },
        ],
        visualId: 'linear-systems-rref',
        workedExamples: [
          {
            id: 'ex-3-2-1',
            number: 'Example 3.2.1',
            title: 'Reducing a 3x4 System to RREF & Parametric Vector Form',
            promptTex: String.raw`Use Gauss-Jordan elimination to solve the linear system
$$\begin{aligned}
x_1 + 2x_2 - x_3 + 3x_4 &= 5, \\
2x_1 + 4x_2 + x_3 &= 4, \\
-x_1 - 2x_2 + 2x_3 - 5x_4 &= -7,
\end{aligned}$$
and write the general solution in parametric vector form $\mathbf{x} = \mathbf{x}_p + s\mathbf{v}_1 + t\mathbf{v}_2$.`,
            stepsNote: String.raw`Track pivot columns carefully and express pivot variables ($x_1, x_3$) in terms of free variables ($x_2, x_4$).`,
            solutionTex: String.raw`\textbf{Step 1: Form the augmented matrix and clear column 1.}
\begin{align*}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
2 & 4 & 1 & 0 & 4 \\
-1 & -2 & 2 & -5 & -7
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 + R_1}}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
0 & 0 & 3 & -6 & -6 \\
0 & 0 & 1 & -2 & -2
\end{array}\right].
\end{align*}

\textbf{Step 2: Scale the second pivot row and eliminate above and below.}
Apply $R_2 \rightarrow \dfrac{1}{3}R_2$, then $R_3 \rightarrow R_3 - R_2$ and $R_1 \rightarrow R_1 + R_2$:
\begin{align*}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
0 & 0 & 1 & -2 & -2 \\
0 & 0 & 1 & -2 & -2
\end{array}\right]
&\xrightarrow{\substack{R_3 \rightarrow R_3 - R_2 \\ R_1 \rightarrow R_1 + R_2}}
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 1 & 3 \\
0 & 0 & 1 & -2 & -2 \\
0 & 0 & 0 & 0 & 0
\end{array}\right].
\end{align*}

\textbf{Step 3: Read off pivots, rank, and parametric form.}
Pivots sit in columns $1$ and $3$, so $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2$ (consistent) and $\operatorname{nullity}(A) = 4 - 2 = 2$. Setting the free variables $x_2 = s$ and $x_4 = t$ gives:
$$x_1 = 3 - 2s - t, \qquad x_3 = -2 + 2t.$$
Grouping constants and parameters yields the affine parametric vector form:
\begin{align*}
\mathbf{x} &= \begin{bmatrix} 3 \\ 0 \\ -2 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 2 \\ 1 \end{bmatrix}, \qquad s, t \in \mathbb{R}.
\end{align*}`,
          },
          {
            id: 'ex-3-2-2',
            number: 'Example 3.2.2',
            title: 'Classifying Solutions with a Parameter k',
            promptTex: String.raw`Determine all values of the real parameter $k \in \mathbb{R}$ for which the linear system
$$\begin{aligned}
x + y + z &= 2, \\
2x + 3y + 2z &= 5, \\
x + y + (k^2 - 3)z &= k
\end{aligned}$$
has (a) no solution, (b) infinitely many solutions, or (c) a unique solution.`,
            solutionTex: String.raw`\textbf{Step 1: Row-reduce the augmented matrix to echelon form.}
$$\left[\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
2 & 3 & 2 & 5 \\
1 & 1 & k^2 - 3 & k
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 0 & 1 \\
0 & 0 & k^2 - 4 & k - 2
\end{array}\right].$$

\textbf{Step 2: Analyze the bottom row $[0 \ \ 0 \ \ (k-2)(k+2) \mid k - 2]$.}
\begin{itemize}
  \item \textbf{Case $k = -2$:} Row 3 becomes $[0 \ \ 0 \ \ 0 \mid -4]$. Here $\operatorname{rank}(A) = 2 < \operatorname{rank}[A\mid\mathbf{b}] = 3$, so the system has \textbf{no solution} (inconsistent).
  \item \textbf{Case $k = 2$:} Row 3 becomes $[0 \ \ 0 \ \ 0 \mid 0]$. Here $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2 < 3$, leaving $1$ free variable ($z = t$, $y = 1$, $x = 1 - t$), so there are \textbf{infinitely many solutions}.
  \item \textbf{Case $k \neq \pm 2$:} Since $k^2 - 4 \neq 0$, row 3 has a third pivot, giving $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 3$ and a \textbf{unique solution}.
\end{itemize}`,
          },
          {
            id: 'ex-3-2-3',
            number: 'Example 3.2.3',
            title: 'Stoichiometric Balancing via the Elemental Kernel',
            promptTex: String.raw`Balance the combustion of propane
$$\nu_1\,\mathrm{C_3H_8} + \nu_2\,\mathrm{O_2} \longrightarrow \nu_3\,\mathrm{CO_2} + \nu_4\,\mathrm{H_2O}$$
by finding a minimal positive integer vector $\mathbf{\nu} = (\nu_1, \nu_2, \nu_3, \nu_4)^T$ in $\ker(M)$.`,
            solutionTex: String.raw`\textbf{Step 1: Construct the elemental balance matrix $M\mathbf{\nu} = \mathbf{0}$.}
Using positive counts for reactants and negative counts for products across elements C, H, and O:
$$\begin{aligned}
\text{C:} &\quad 3\nu_1 - \nu_3 = 0, \\
\text{H:} &\quad 8\nu_1 - 2\nu_4 = 0, \\
\text{O:} &\quad 2\nu_2 - 2\nu_3 - \nu_4 = 0,
\end{aligned}$$
$$M = \begin{bmatrix}
3 & 0 & -1 & 0 \\
8 & 0 & 0 & -2 \\
0 & 2 & -2 & -1
\end{bmatrix}.$$

\textbf{Step 2: Reduce $M$ to RREF.}
Scale $R_1 \rightarrow \dfrac{1}{3}R_1$, eliminate below via $R_2 \rightarrow R_2 - 8R_1$, then scale $R_2 \rightarrow \dfrac{3}{8}R_2$ and $R_3 \rightarrow \dfrac{1}{2}R_3$:
\begin{align*}
M &\longrightarrow \begin{bmatrix}
1 & 0 & -\dfrac{1}{3} & 0 \\
0 & 0 & 1 & -\dfrac{3}{4} \\
0 & 1 & -1 & -\dfrac{1}{2}
\end{bmatrix} \\
&\xrightarrow{R_2 \leftrightarrow R_3}
\begin{bmatrix}
1 & 0 & -\dfrac{1}{3} & 0 \\
0 & 1 & -1 & -\dfrac{1}{2} \\
0 & 0 & 1 & -\dfrac{3}{4}
\end{bmatrix}.
\end{align*}
Finally clear column 3 above the third pivot ($R_1 \rightarrow R_1 + \dfrac{1}{3}R_3$, $R_2 \rightarrow R_2 + R_3$):
$$\operatorname{rref}(M) = \begin{bmatrix}
1 & 0 & 0 & -\dfrac{1}{4} \\
0 & 1 & 0 & -\dfrac{5}{4} \\
0 & 0 & 1 & -\dfrac{3}{4}
\end{bmatrix}.$$

\textbf{Step 3: Extract the 1D kernel and scale to smallest positive integers.}
With $\operatorname{rank}(M) = 3$ and $n = 4$, Rank-Nullity gives $\operatorname{nullity}(M) = 1$. Setting free variable $\nu_4 = t$ gives $\mathbf{\nu} = t\left(\dfrac{1}{4}, \dfrac{5}{4}, \dfrac{3}{4}, 1\right)^T$. Choosing $t = 4$ clears denominators and yields $\mathbf{\nu} = (1, 5, 3, 4)^T$:
$$\mathrm{C_3H_8} + 5\,\mathrm{O_2} \longrightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-2-1',
            number: '3.2.1',
            title: 'RREF Reduction & Rank Classification',
            difficulty: 'Foundational',
            promptTex: String.raw`Reduce the augmented matrix
$$\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
2 & -3 & -1 & 5 \\
-1 & 3 & -4 & -7
\end{array}\right]$$
to RREF. State $\operatorname{rank}(A)$, $\operatorname{rank}[A\mid\mathbf{b}]$, $\operatorname{nullity}(A)$, and find all solutions.`,
            hintTex: String.raw`Eliminate below the first pivot using $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$, then compare the resulting second and third rows.`,
            solutionTex: String.raw`Perform forward elimination:
$$\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
2 & -3 & -1 & 5 \\
-1 & 3 & -4 & -7
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 + R_1}}
\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
0 & 1 & -3 & -3 \\
0 & 1 & -3 & -3
\end{array}\right].$$
Now eliminate row 3 ($R_3 \rightarrow R_3 - R_2$) and clear above the second pivot ($R_1 \rightarrow R_1 + 2R_2$):
$$\operatorname{rref}[A\mid\mathbf{b}] = \left[\begin{array}{ccc|c}
1 & 0 & -5 & -2 \\
0 & 1 & -3 & -3 \\
0 & 0 & 0 & 0
\end{array}\right].$$
Therefore $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2$ and $\operatorname{nullity}(A) = 3 - 2 = 1$. Setting $x_3 = t \in \mathbb{R}$ gives the infinite family of solutions:
$$\mathbf{x} = \begin{bmatrix} -2 \\ -3 \\ 0 \end{bmatrix} + t\begin{bmatrix} 5 \\ 3 \\ 1 \end{bmatrix}, \qquad t \in \mathbb{R}.$$`,
          },
          {
            id: 'prob-3-2-2',
            number: '3.2.2',
            title: 'Null Space Basis & Rank-Nullity Check',
            difficulty: 'Standard',
            promptTex: String.raw`Find $\operatorname{rref}(A)$, compute $\operatorname{rank}(A)$ and $\operatorname{nullity}(A)$, and find a basis for $\ker(A)$ for the matrix
$$A = \begin{bmatrix}
1 & 3 & -2 & 0 \\
2 & 6 & -3 & 2 \\
-1 & -3 & 0 & -4
\end{bmatrix}.$$`,
            hintTex: String.raw`Columns 2 and 4 are non-pivot columns; set $x_2 = s$ and $x_4 = t$ after reaching RREF.`,
            solutionTex: String.raw`Eliminate column 1 via $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$:
$$A \longrightarrow \begin{bmatrix}
1 & 3 & -2 & 0 \\
0 & 0 & 1 & 2 \\
0 & 0 & -2 & -4
\end{bmatrix}
\xrightarrow{\substack{R_3 \rightarrow R_3 + 2R_2 \\ R_1 \rightarrow R_1 + 2R_2}}
\begin{bmatrix}
1 & 3 & 0 & 4 \\
0 & 0 & 1 & 2 \\
0 & 0 & 0 & 0
\end{bmatrix} = \operatorname{rref}(A).$$
Pivots are in columns $1$ and $3$, so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 4 - 2 = 2$ (verifying $2 + 2 = 4$). Solving $A\mathbf{x} = \mathbf{0}$ with $x_2 = s, x_4 = t$ gives $x_1 = -3s - 4t$ and $x_3 = -2t$:
$$\mathbf{x} = s\begin{bmatrix} -3 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -4 \\ 0 \\ -2 \\ 1 \end{bmatrix}.$$
Thus a basis for $\ker(A)$ is $\left\{ (-3, 1, 0, 0)^T,\ (-4, 0, -2, 1)^T \right\}$.`,
          },
          {
            id: 'prob-3-2-3',
            number: '3.2.3',
            title: 'Consistency Condition on the Right-Hand Side',
            difficulty: 'Standard',
            promptTex: String.raw`Find the exact algebraic condition on $(b_1, b_2, b_3)$ under which the linear system
$$\begin{aligned}
x_1 + 2x_2 - x_3 &= b_1, \\
2x_1 + x_2 + x_3 &= b_2, \\
x_1 - x_2 + 2x_3 &= b_3
\end{aligned}$$
is consistent, and state $\operatorname{rank}(A)$.`,
            solutionTex: String.raw`Row-reduce the symbolic augmented matrix $[A\mid\mathbf{b}]$:
$$\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
2 & 1 & 1 & b_2 \\
1 & -1 & 2 & b_3
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
0 & -3 & 3 & b_2 - 2b_1 \\
0 & -3 & 3 & b_3 - b_1
\end{array}\right].$$
Subtracting row 2 from row 3 ($R_3 \rightarrow R_3 - R_2$) gives:
$$\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
0 & -3 & 3 & b_2 - 2b_1 \\
0 & 0 & 0 & b_1 - b_2 + b_3
\end{array}\right].$$
Here $\operatorname{rank}(A) = 2$. By the Rouché-Capelli condition $\operatorname{rank}[A\mid\mathbf{b}] = \operatorname{rank}(A)$, the system is consistent if and only if the augmented entry in the zero row vanishes:
$$b_1 - b_2 + b_3 = 0.$$`,
          },
          {
            id: 'prob-3-2-4',
            number: '3.2.4',
            title: 'Ostwald Ammonia Oxidation via the Null Space',
            difficulty: 'Derivation',
            promptTex: String.raw`Formulate the elemental balance matrix $M\mathbf{\nu} = \mathbf{0}$ for the catalytic oxidation of ammonia
$$\nu_1\,\mathrm{NH_3} + \nu_2\,\mathrm{O_2} \longrightarrow \nu_3\,\mathrm{NO} + \nu_4\,\mathrm{H_2O},$$
reduce $M$ to RREF to find the minimal positive integer coefficients, and explain via Rank-Nullity why the stoichiometric ratio is unique up to an overall scale factor.`,
            solutionTex: String.raw`Balancing N, H, and O atoms gives $M\mathbf{\nu} = \mathbf{0}$ with
$$M = \begin{bmatrix}
1 & 0 & -1 & 0 \\
3 & 0 & 0 & -2 \\
0 & 2 & -1 & -1
\end{bmatrix}.$$
Perform $R_2 \rightarrow R_2 - 3R_1$, scale $R_2 \rightarrow \dfrac{1}{3}R_2$ and $R_3 \rightarrow \dfrac{1}{2}R_3$, then swap $R_2 \leftrightarrow R_3$:
\begin{align*}
M &\longrightarrow \begin{bmatrix}
1 & 0 & -1 & 0 \\
0 & 1 & -\dfrac{1}{2} & -\dfrac{1}{2} \\
0 & 0 & 1 & -\dfrac{2}{3}
\end{bmatrix} \\
&\xrightarrow{\substack{R_1 \rightarrow R_1 + R_3 \\ R_2 \rightarrow R_2 + \dfrac{1}{2}R_3}}
\begin{bmatrix}
1 & 0 & 0 & -\dfrac{2}{3} \\
0 & 1 & 0 & -\dfrac{5}{6} \\
0 & 0 & 1 & -\dfrac{2}{3}
\end{bmatrix}.
\end{align*}
Setting the single free variable $\nu_4 = t$ gives $\mathbf{\nu} = t\left(\dfrac{2}{3}, \dfrac{5}{6}, \dfrac{2}{3}, 1\right)^T$. Clearing fractions with $t = 6$ produces $\mathbf{\nu} = (4, 5, 4, 6)^T$:
$$4\,\mathrm{NH_3} + 5\,\mathrm{O_2} \longrightarrow 4\,\mathrm{NO} + 6\,\mathrm{H_2O}.$$
Because $\operatorname{rank}(M) = 3$ and there are $n = 4$ species, $\operatorname{nullity}(M) = 4 - 3 = 1$: the kernel is a 1D line through the origin, proving the relative stoichiometric proportions are uniquely determined.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Augmented Matrix Form',
            formulaTex: String.raw`\displaystyle A\mathbf{x} = \mathbf{b} \iff [A \mid \mathbf{b}]`,
            conditionNote: String.raw`Elementary row operations preserve the exact solution set`,
          },
          {
            name: 'Rouché-Capelli Consistency',
            formulaTex: String.raw`\displaystyle \text{Consistent} \iff \operatorname{rank}(A) = \operatorname{rank}[A \mid \mathbf{b}]`,
            conditionNote: String.raw`Equivalently, no row reduces to $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$`,
          },
          {
            name: 'Rank-Nullity Theorem',
            formulaTex: String.raw`\displaystyle \operatorname{rank}(A) + \operatorname{nullity}(A) = n`,
            conditionNote: String.raw`For any $m \times n$ matrix ($n$ total columns / variables)`,
          },
          {
            name: 'General Affine Solution',
            formulaTex: String.raw`\displaystyle \mathbf{x} = \mathbf{x}_p + \sum_{j=1}^{n-r} t_j \mathbf{v}_j`,
            conditionNote: String.raw`Particular solution $\mathbf{x}_p$ plus linear combination of $\ker(A)$ basis`,
          },
          {
            name: 'Stoichiometric Null Space',
            formulaTex: String.raw`\displaystyle M\mathbf{\nu} = \mathbf{0}, \qquad \mathbf{\nu} \in \ker(M)`,
            conditionNote: String.raw`Minimal positive integer kernel vector gives balanced coefficients`,
          },
        ],
        commonMistakes: [
          String.raw`Applying row operations only to the coefficient block $A$ and forgetting to update the right-hand side column $\mathbf{b}$ in $[A \mid \mathbf{b}]$.`,
          String.raw`Confusing a zero row $[0\ 0\ 0 \mid 0]$ (consistent, creates a free variable) with a contradictory row $[0\ 0\ 0 \mid c]$ for $c \neq 0$ (inconsistent, zero solutions).`,
          String.raw`Dropping minus signs when moving free variables to the right-hand side of pivot equations (for example, $x_1 + 3x_2 = 0$ yields $x_1 = -3x_2$, not $+3x_2$).`,
          String.raw`Counting nonzero rows of an \emph{unreduced} matrix instead of finding $\operatorname{rank}(A)$ after reducing completely to row echelon form.`,
        ],
      },
      {
        id: '3-3',
        chapterNumber: 3,
        sectionCode: '3.3',
        title: 'Determinants, Vector Spaces, and Inner Products',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Orthogonal radial and spherical-harmonic basis sets over weighted inner products.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals',
            context: 'LCAO overlap integrals S_{ij} = <phi_i | phi_j> and Gram-Schmidt orthogonalization.',
          },
        ],
        learningObjectives: [
          String.raw`Compute determinants $\det(A)$ via cofactor expansion and elementary row operations, and apply $\det(AB) = \det(A)\det(B)$.`,
          String.raw`Interpret $|\det A|$ geometrically as signed area/volume scaling and solve systems via Cramer's rule.`,
          String.raw`Verify linear independence, span, basis, and dimension in $\mathbb{R}^n$, $\mathbb{C}^n$, and function spaces using the Wronskian determinant $W(f_1, \dots, f_n)(x)$.`,
          String.raw`Evaluate real and complex inner products $\langle \mathbf{u}\mid\mathbf{v}\rangle$, verify Cauchy-Schwarz, and construct orthonormal bases via Gram-Schmidt.`,
        ],
        overviewTex: String.raw`In Sections 3.1 and 3.2 we manipulated matrices algebraically and tracked their pivots. Now we attach geometric measurement to linear algebra. First, the \textbf{determinant} distills any square matrix down to a single scalar measuring signed area or volume distortion, giving an immediate test for invertibility and linear independence, both for coordinate vectors in $\mathbb{R}^n$ and, via the \textbf{Wronskian determinant}, for differentiable functions and quantum wavefunctions.

Second, an \textbf{inner product} equips abstract vector spaces and quantum wavefunction spaces with lengths, angles, Cauchy-Schwarz bounds, and orthogonality. Using the \textbf{Gram-Schmidt process}, any linearly independent orbital or polynomial basis can be converted systematically into an orthonormal basis.`,
        lectureBlocks: [
          {
            id: 'sec-3-3-determinants',
            heading: '1. Determinants, Row Operations & Geometric Volume',
            bodyTex: String.raw`For a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, $\det(A) = ad - bc$. For any $n \times n$ matrix $A$, the determinant is defined recursively by \textbf{Laplace cofactor expansion} along any fixed row $i$:
\begin{equation}
\det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij} \det(M_{ij}),
\end{equation}
where $M_{ij}$ is the $(n-1) \times (n-1)$ submatrix formed by deleting row $i$ and column $j$. Choosing a row or column rich in zeros minimizes computation, while for $n \ge 4$ \textbf{row reduction to triangular form} is far faster once we track how each elementary row operation scales $\det(A)$:
\begin{itemize}
  \item \textbf{Row swap} ($R_i \leftrightarrow R_j$): flips sign, $\det \mapsto -\det$.
  \item \textbf{Row scaling} ($R_i \rightarrow c R_i$): scales by $c$, $\det \mapsto c\det$.
  \item \textbf{Row replacement} ($R_i \rightarrow R_i + c R_j$, $i \neq j$): leaves $\det(A)$ \textbf{completely unchanged}.
\end{itemize}

\begin{theorem}[Determinant Laws, Invertibility & Signed Volume]
For any square $n \times n$ matrices $A, B$ and scalar $c \in \mathbb{C}$:
\begin{enumerate}
  \item $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, and $\det(cA) = c^n \det(A)$.
  \item $A$ is invertible if and only if $\det(A) \neq 0$, in which case $\det(A^{-1}) = \dfrac{1}{\det(A)}$.
  \item For any triangular or diagonal matrix $T$, $\det(T) = \prod_{i=1}^{n} t_{ii}$.
  \item Geometrically, $|\det(A)|$ equals the $n$-dimensional volume (area in $\mathbb{R}^2$) of the parallelepiped spanned by the columns of $A$, and the sign of $\det(A)$ records orientation.
\end{enumerate}
\end{theorem}

When $\det(A) \neq 0$, \textbf{Cramer's Rule} gives each unknown $x_j$ of $A\mathbf{x} = \mathbf{b}$ explicitly as $x_j = \dfrac{\det(A_j(\mathbf{b}))}{\det(A)}$, where $A_j(\mathbf{b})$ replaces column $j$ of $A$ with $\mathbf{b}$.`,
          },
          {
            id: 'sec-3-3-vectorspaces',
            heading: '2. Vector Spaces, Linear Independence & Basis',
            bodyTex: String.raw`A \textbf{vector space} $V$ over $\mathbb{R}$ or $\mathbb{C}$ is any set closed under vector addition and scalar multiplication. Beyond coordinate tuples $\mathbb{R}^n$ and $\mathbb{C}^n$, physical chemistry relies heavily on \textbf{function vector spaces}, such as polynomials $\mathcal{P}_n$ and the Hilbert space $L^2(\mathbb{R})$ of square-integrable quantum wavefunctions $\psi(x)$.

\begin{definition}[Span, Linear Independence & Basis]
Let $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\} \subset V$:
\begin{itemize}
  \item The \textbf{span} $\operatorname{span}(S)$ is the set of all linear combinations $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k$.
  \item $S$ is \textbf{linearly independent} if the homogeneous equation
  $$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_k\mathbf{v}_k = \mathbf{0}$$
  has only the trivial solution $c_1 = c_2 = \dots = c_k = 0$.
  \item A linearly independent set that spans $V$ is a \textbf{basis} of $V$; every basis of $V$ contains the same number of elements, called the \textbf{dimension} $\dim(V)$.
\end{itemize}
\end{definition}

For $n$ column vectors $\mathbf{v}_1, \dots, \mathbf{v}_n \in \mathbb{R}^n$, stacking them into an $n \times n$ matrix $A = [\mathbf{v}_1\ \cdots\ \mathbf{v}_n]$ provides an instant basis criterion: they are linearly independent (and hence form a basis of $\mathbb{R}^n$) \textbf{if and only if} $\det(A) \neq 0$.

For $n$ smooth functions $f_1(x), \dots, f_n(x)$ on an interval $I$, we cannot evaluate at just one point $x$ to form an $n \times n$ matrix; instead, we differentiate $n - 1$ times to build the \textbf{Wronskian determinant}:
\begin{equation}
W(f_1, \dots, f_n)(x) = \det\begin{bmatrix}
f_1(x) & f_2(x) & \cdots & f_n(x) \\
f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\
\vdots & \vdots & \ddots & \vdots \\
f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x)
\end{bmatrix}.
\end{equation}
If $c_1 f_1(x) + \dots + c_n f_n(x) = 0$ identically on $I$ with some $c_j \neq 0$, differentiating $(n - 1)$ times shows that $\mathbf{c} = (c_1, \dots, c_n)^T$ is a nontrivial null vector of the Wronskian matrix at every $x \in I$, forcing $W(x) \equiv 0$. Taking the contrapositive yields the fundamental function-space independence test:

\begin{theorem}[Wronskian Linear Independence Criterion]
Let $f_1, \dots, f_n$ be $(n - 1)$-times differentiable on an open interval $I$:
\begin{enumerate}
  \item \textbf{Sufficient Test:} If $W(f_1, \dots, f_n)(x_0) \neq 0$ at \emph{even a single point} $x_0 \in I$, then $\{f_1, \dots, f_n\}$ are \textbf{linearly independent} on $I$.
  \item \textbf{Converse Caveat:} For arbitrary $C^{n-1}$ functions, $W(x) \equiv 0$ does \emph{not} automatically guarantee dependence (e.g., $x^2$ and $x|x|$ on $\mathbb{R}$). However, if $f_1, \dots, f_n$ are real-analytic or solve the \emph{same} homogeneous linear ODE $y^{(n)} + p_{n-1}(x)y^{(n-1)} + \dots + p_0(x)y = 0$ with continuous coefficients (Section 9.2), then $W(x) \equiv 0$ holds \textbf{if and only if} $\{f_1, \dots, f_n\}$ are linearly dependent.
\end{enumerate}
\end{theorem}
In quantum mechanics, the Wronskian verifies that counter-propagating states $\{e^{ikx}, e^{-ikx}\}$ form a complete basis for scattering solutions, determines probability flux $j \propto \operatorname{Im} W(\psi^*, \psi)$, and explains why 1D bound eigenstates cannot be degenerate.`,
          },
          {
            id: 'sec-3-3-innerproducts',
            heading: '3. Inner Products, Cauchy-Schwarz & Gram-Schmidt',
            bodyTex: String.raw`To measure lengths, angles, and projections, we equip a complex or real vector space $V$ with an \textbf{inner product} $\langle \mathbf{u} \mid \mathbf{v} \rangle$ (physicist/quantum convention: conjugate-linear in the left slot, linear in the right slot):
\begin{align*}
\langle \mathbf{u} \mid \mathbf{v} \rangle &= \sum_{i=1}^{n} u_i^* v_i \qquad \text{on } \mathbb{C}^n, \\
\langle f \mid g \rangle &= \int_a^b f^*(x) g(x)\,dx \qquad \text{on } L^2[a,b].
\end{align*}
The induced norm (length) is $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v} \mid \mathbf{v} \rangle} \ge 0$, and two vectors are \textbf{orthogonal} when $\langle \mathbf{u} \mid \mathbf{v} \rangle = 0$. Every inner product obeys the \textbf{Cauchy-Schwarz inequality}:
\begin{equation}
|\langle \mathbf{u} \mid \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|,
\end{equation}
with equality if and only if $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent (parallel).

\begin{definition}[Gram-Schmidt Orthonormalization Process]
Starting from any linearly independent set $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k\}$, subtract each vector's projections onto all previously constructed orthogonal directions:
\begin{align}
\mathbf{u}_1 &= \mathbf{v}_1, \\
\mathbf{u}_j &= \mathbf{v}_j - \sum_{i=1}^{j-1} \dfrac{\langle \mathbf{u}_i \mid \mathbf{v}_j \rangle}{\langle \mathbf{u}_i \mid \mathbf{u}_i \rangle}\,\mathbf{u}_i \quad (j = 2, \dots, k).
\end{align}
Dividing each orthogonal vector by its norm gives an \textbf{orthonormal basis} $\{\mathbf{e}_1, \dots, \mathbf{e}_k\}$ with $\mathbf{e}_j = \dfrac{\mathbf{u}_j}{\|\mathbf{u}_j\|}$ and $\langle \mathbf{e}_i \mid \mathbf{e}_j \rangle = \delta_{ij}$.
\end{definition}

\begin{remark}[Orbital Overlap & Orthogonalization in Quantum Chemistry]
Atomic orbitals centered on neighboring nuclei are \emph{not} orthogonal: their overlap integral $S_{AB} = \langle \phi_A \mid \phi_B \rangle \neq 0$. Before constructing molecular orbital matrices or Slater determinants, Gram-Schmidt (or symmetric Löwdin orthogonalization via $S^{-1/2}$) converts the raw atomic orbital basis into orthonormal basis functions.
\end{remark}`,
          },
        ],
        visualId: 'determinants-inner-products',
        workedExamples: [
          {
            id: 'ex-3-3-1',
            number: 'Example 3.3.1',
            title: 'Evaluating a 4x4 Determinant via Triangular Row Reduction',
            promptTex: String.raw`Compute $\det(A)$ by combining elementary row replacements with the triangular product rule for
$$A = \begin{bmatrix}
1 & 2 & -1 & 0 \\
2 & 5 & -1 & 3 \\
0 & 2 & 3 & 4 \\
-1 & -2 & 4 & 2
\end{bmatrix}.$$`,
            stepsNote: String.raw`Row replacements ($R_i \rightarrow R_i + c R_j$) never alter the determinant, letting you build zeros without tracking extra factors.`,
            solutionTex: String.raw`\textbf{Step 1: Clear column 1 below row 1 using row replacements.}
Apply $R_2 \rightarrow R_2 - 2R_1$ and $R_4 \rightarrow R_4 + R_1$:
$$\det(A) = \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 2 & 3 & 4 \\
0 & 0 & 3 & 2
\end{bmatrix}.$$

\textbf{Step 2: Clear columns 2 and 3 below the diagonal.}
Apply $R_3 \rightarrow R_3 - 2R_2$, then $R_4 \rightarrow R_4 - 3R_3$:
\begin{align*}
\det(A) &= \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 3 & 2
\end{bmatrix} \\
&= \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 0 & 8
\end{bmatrix}.
\end{align*}

\textbf{Step 3: Multiply the diagonal entries of the upper-triangular matrix.}
Because no row swaps or row scalings were used:
$$\det(A) = 1 \cdot 1 \cdot 1 \cdot 8 = 8.$$`,
          },
          {
            id: 'ex-3-3-2',
            number: 'Example 3.3.2',
            title: 'Gram-Schmidt Orthonormalization in R^3',
            promptTex: String.raw`Apply the Gram-Schmidt process to convert the linearly independent vectors
$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{v}_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$
into an orthonormal basis $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ of $\mathbb{R}^3$.`,
            solutionTex: String.raw`\textbf{Step 1: Set $\mathbf{u}_1 = \mathbf{v}_1$ and construct $\mathbf{u}_2$.}
With $\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle = 1^2 + 1^2 + 0^2 = 2$ and $\langle \mathbf{u}_1 \mid \mathbf{v}_2 \rangle = 1$:
\begin{align*}
\mathbf{u}_2 &= \mathbf{v}_2 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{v}_2 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 \\
&= \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{2} \\ -\dfrac{1}{2} \\ 1 \end{bmatrix}.
\end{align*}
Notice $\langle \mathbf{u}_2 \mid \mathbf{u}_2 \rangle = \dfrac{1}{4} + \dfrac{1}{4} + 1 = \dfrac{3}{2}$.

\textbf{Step 2: Subtract projections onto $\mathbf{u}_1$ and $\mathbf{u}_2$ from $\mathbf{v}_3$.}
Compute $\langle \mathbf{u}_1 \mid \mathbf{v}_3 \rangle = 1$ and $\langle \mathbf{u}_2 \mid \mathbf{v}_3 \rangle = 0 - \dfrac{1}{2} + 1 = \dfrac{1}{2}$:
\begin{align*}
\mathbf{u}_3 &= \mathbf{v}_3 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{v}_3 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 - \dfrac{\langle \mathbf{u}_2 \mid \mathbf{v}_3 \rangle}{\langle \mathbf{u}_2 \mid \mathbf{u}_2 \rangle}\mathbf{u}_2 \\
&= \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} - \dfrac{1}{3}\begin{bmatrix} 1/2 \\ -1/2 \\ 1 \end{bmatrix} = \begin{bmatrix} -\dfrac{2}{3} \\ \dfrac{2}{3} \\ \dfrac{2}{3} \end{bmatrix}.
\end{align*}

\textbf{Step 3: Normalize each orthogonal vector.}
\begin{align*}
\mathbf{e}_1 &= \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, &
\mathbf{e}_2 &= \dfrac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix}, \\
\mathbf{e}_3 &= \dfrac{1}{\sqrt{3}}\begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}. &&
\end{align*}`,
          },
          {
            id: 'ex-3-3-3',
            number: 'Example 3.3.3',
            title: 'Function Inner Product & Orthogonal Polynomials on [-1, 1]',
            promptTex: String.raw`Equip the polynomial space $\mathcal{P}_2$ with the integral inner product $\displaystyle \langle f \mid g \rangle = \int_{-1}^{1} f(x) g(x)\,dx$. Orthogonalize the monomial basis $\{1, x, x^2\}$ via Gram-Schmidt to obtain the first three Legendre polynomials.`,
            solutionTex: String.raw`\textbf{Step 1: Start with $u_0(x) = 1$ and check $u_1(x)$.}
Since $\langle 1 \mid x \rangle = \displaystyle \int_{-1}^{1} x\,dx = 0$ by odd symmetry, $x$ is already orthogonal to $1$, so $u_1(x) = x$.

\textbf{Step 2: Orthogonalize $v_2(x) = x^2$ against $1$ and $x$.}
Compute the needed integrals over $[-1, 1]$:
\begin{align*}
\langle 1 \mid 1 \rangle &= \int_{-1}^{1} 1\,dx = 2, \\
\langle 1 \mid x^2 \rangle &= \int_{-1}^{1} x^2\,dx = \dfrac{2}{3}, \\
\langle x \mid x^2 \rangle &= \int_{-1}^{1} x^3\,dx = 0.
\end{align*}
Subtract the projections:
$$u_2(x) = x^2 - \dfrac{2/3}{2}(1) - 0 = x^2 - \dfrac{1}{3}.$$
Scaling so $P_n(1) = 1$ yields the Legendre polynomials $P_0(x) = 1$, $P_1(x) = x$, and $P_2(x) = \dfrac{1}{2}(3x^2 - 1)$ (the angular factor of a $d_{z^2}$ atomic orbital with $x = \cos\theta$).`,
          },
          {
            id: 'ex-3-3-4',
            number: 'Example 3.3.4',
            title: String.raw`Wronskian Tests for Exponential, Trigonometric, and Degenerate Modes`,
            promptTex: String.raw`Compute the Wronskian determinant to test linear independence on $\mathbb{R}$ for each set of functions:
(a) $\{e^{r_1 x}, e^{r_2 x}, e^{r_3 x}\}$ with distinct constants $r_1, r_2, r_3$;
(b) $\{1, \cos^2 x, \sin^2 x\}$;
(c) $\{e^{-\alpha x}, x e^{-\alpha x}\}$ ($\alpha \in \mathbb{R}$), arising in critically damped kinetics and hydrogenic radial equations.`,
            stepsNote: String.raw`Factor common exponentials out of columns before taking determinants, and check whether a single point gives $W \neq 0$.`,
            solutionTex: String.raw`\textbf{Part (a): Distinct exponentials via the Vandermonde determinant.}
Differentiating $e^{r_j x}$ twice and factoring $e^{r_j x}$ out of each column gives:
\begin{align*}
W(e^{r_1 x}, e^{r_2 x}, e^{r_3 x}) &= \det\begin{bmatrix}
e^{r_1 x} & e^{r_2 x} & e^{r_3 x} \\
r_1 e^{r_1 x} & r_2 e^{r_2 x} & r_3 e^{r_3 x} \\
r_1^2 e^{r_1 x} & r_2^2 e^{r_2 x} & r_3^2 e^{r_3 x}
\end{bmatrix} \\
&= e^{(r_1 + r_2 + r_3)x}\det\begin{bmatrix} 1 & 1 & 1 \\ r_1 & r_2 & r_3 \\ r_1^2 & r_2^2 & r_3^2 \end{bmatrix} \\
&= e^{(r_1 + r_2 + r_3)x}(r_2 - r_1)(r_3 - r_1)(r_3 - r_2).
\end{align*}
Since $r_1, r_2, r_3$ are distinct, $W(x) \neq 0$ everywhere on $\mathbb{R}$, proving linear independence.

\textbf{Part (b): Trigonometric identity detected by $W \equiv 0$.}
Expanding along the first column gives:
$$W(1, \cos^2 x, \sin^2 x) = \det\begin{bmatrix}
1 & \cos^2 x & \sin^2 x \\
0 & -\sin 2x & \sin 2x \\
0 & -2\cos 2x & 2\cos 2x
\end{bmatrix} = (-2\sin 2x\cos 2x) - (-2\sin 2x\cos 2x) = 0$$
identically on $\mathbb{R}$, consistent with the linear relation $\cos^2 x + \sin^2 x - 1 = 0$.

\textbf{Part (c): Repeated-root / radial-factor pair $\{e^{-\alpha x}, x e^{-\alpha x}\}$.}
\begin{align*}
W(e^{-\alpha x}, x e^{-\alpha x}) &= \det\begin{bmatrix}
e^{-\alpha x} & x e^{-\alpha x} \\
-\alpha e^{-\alpha x} & (1 - \alpha x)e^{-\alpha x}
\end{bmatrix} \\
&= e^{-2\alpha x}\bigl[(1 - \alpha x) - (-\alpha x)\bigr] = e^{-2\alpha x} > 0,
\end{align*}
proving that multiplying by $x$ produces a genuinely independent second solution.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-3-1',
            number: '3.3.1',
            title: 'Determinant Evaluation & Multiplicative Rules',
            difficulty: 'Foundational',
            promptTex: String.raw`Compute $\det(A)$ for
$$A = \begin{bmatrix}
2 & 1 & -1 \\
4 & 5 & 1 \\
-2 & 2 & 6
\end{bmatrix}.$$
Then, if $B$ is a $3 \times 3$ matrix with $\det(B) = -3$, evaluate $\det(A^T B^2 A^{-1})$ and $\det(2A)$.`,
            hintTex: String.raw`Use $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$, and remember $\det(cA) = c^n \det(A)$ for an $n \times n$ matrix.`,
            solutionTex: String.raw`Perform row replacements (leaving $\det$ unchanged):
\begin{align*}
\det(A) &= \det\begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 3 \\ 0 & 3 & 5 \end{bmatrix} \\
&= \det\begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 3 \\ 0 & 0 & 2 \end{bmatrix} = 2 \cdot 3 \cdot 2 = 12.
\end{align*}
Using $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, and $\det(A^{-1}) = \dfrac{1}{\det(A)}$:
$$\det(A^T B^2 A^{-1}) = \det(A)\,[\det(B)]^2\,\dfrac{1}{\det(A)} = (-3)^2 = 9.$$
For $3 \times 3$ scalar multiplication ($n = 3$), multiplying all three rows by $2$ gives:
$$\det(2A) = 2^3 \det(A) = 8(12) = 96.$$`,
          },
          {
            id: 'prob-3-3-2',
            number: '3.3.2',
            title: 'Determinant Basis Test & Cramer’s Rule',
            difficulty: 'Standard',
            promptTex: String.raw`(a) Find all $k \in \mathbb{R}$ for which $\mathbf{v}_1 = (1, 2, -1)^T$, $\mathbf{v}_2 = (2, k, 1)^T$, and $\mathbf{v}_3 = (0, 1, 2)^T$ form a basis of $\mathbb{R}^3$.
(b) Solve the $2 \times 2$ system $2x - y = 5$, $3x + 4y = 2$ using Cramer’s Rule.`,
            hintTex: String.raw`Three vectors in $\mathbb{R}^3$ form a basis if and only if $\det[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3] \neq 0$.`,
            solutionTex: String.raw`\textbf{Part (a):} Expand $\det[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3]$ along row 1:
\begin{align*}
\det\begin{bmatrix} 1 & 2 & 0 \\ 2 & k & 1 \\ -1 & 1 & 2 \end{bmatrix}
&= 1(2k - 1) - 2\bigl(2(2) - 1(-1)\bigr) + 0 \\
&= 2k - 1 - 10 = 2k - 11.
\end{align*}
Thus the vectors form a basis of $\mathbb{R}^3$ if and only if $2k - 11 \neq 0$, i.e. $k \neq \dfrac{11}{2}$.

\textbf{Part (b):} For $A = \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}$, $\det(A) = 8 - (-3) = 11$, so Cramer's Rule gives:
\begin{align*}
x &= \dfrac{\det\begin{bmatrix} 5 & -1 \\ 2 & 4 \end{bmatrix}}{11} = \dfrac{22}{11} = 2, \\
y &= \dfrac{\det\begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix}}{11} = \dfrac{-11}{11} = -1.
\end{align*}`,
          },
          {
            id: 'prob-3-3-3',
            number: '3.3.3',
            title: 'Complex Inner Product, Cauchy-Schwarz & Gram-Schmidt in C^2',
            difficulty: 'Standard',
            promptTex: String.raw`Using the Hermitian inner product $\langle \mathbf{u} \mid \mathbf{v} \rangle = u_1^* v_1 + u_2^* v_2$ on $\mathbb{C}^2$, apply Gram-Schmidt to $\mathbf{v}_1 = \begin{bmatrix} 1 \\ i \end{bmatrix}$ and $\mathbf{v}_2 = \begin{bmatrix} 2 \\ 1 - i \end{bmatrix}$, and verify the Cauchy-Schwarz inequality for $\mathbf{v}_1, \mathbf{v}_2$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize $\mathbf{v}_1$.}
Since $\langle \mathbf{v}_1 \mid \mathbf{v}_1 \rangle = 1^2 + |i|^2 = 2$, we obtain $\mathbf{e}_1 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ i \end{bmatrix}$.

\textbf{Step 2: Compute $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle$ and subtract the projection.}
Remember to conjugate the left vector $\mathbf{v}_1$:
$$\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = (1)^*(2) + (i)^*(1 - i) = 2 - i(1 - i) = 2 - i - 1 = 1 - i.$$
Subtract the projection:
\begin{align*}
\mathbf{u}_2 &= \mathbf{v}_2 - \dfrac{\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle}{\langle \mathbf{v}_1 \mid \mathbf{v}_1 \rangle}\mathbf{v}_1 \\
&= \begin{bmatrix} 2 \\ 1 - i \end{bmatrix} - \dfrac{1 - i}{2}\begin{bmatrix} 1 \\ i \end{bmatrix} = \dfrac{1}{2}\begin{bmatrix} 3 + i \\ 1 - 3i \end{bmatrix}.
\end{align*}
Notice $\|\mathbf{u}_2\|^2 = \dfrac{1}{4}(10 + 10) = 5$, giving $\mathbf{e}_2 = \dfrac{1}{2\sqrt{5}}\begin{bmatrix} 3 + i \\ 1 - 3i \end{bmatrix}$ with $\langle \mathbf{e}_1 \mid \mathbf{e}_2 \rangle = 0$.

\textbf{Step 3: Check Cauchy-Schwarz.}
$|\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle|^2 = |1 - i|^2 = 2$, while $\|\mathbf{v}_1\|^2 \|\mathbf{v}_2\|^2 = 2 \cdot (4 + |1 - i|^2) = 12$, confirming $2 \le 12$.`,
          },
          {
            id: 'prob-3-3-4',
            number: '3.3.4',
            title: 'Orthonormalizing Overlapping Atomic Orbitals',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\phi_1$ and $\phi_2$ be two real, normalized atomic orbitals ($\langle \phi_1 \mid \phi_1 \rangle = \langle \phi_2 \mid \phi_2 \rangle = 1$) with overlap integral $S = \langle \phi_1 \mid \phi_2 \rangle$ satisfying $|S| < 1$. Use Gram-Schmidt with $\psi_1 = \phi_1$ to derive the normalized orthogonal orbital $\psi_2$ in terms of $\phi_1, \phi_2$, and $S$.`,
            solutionTex: String.raw`Subtract the projection of $\phi_2$ onto $\psi_1 = \phi_1$:
$$u_2 = \phi_2 - \dfrac{\langle \phi_1 \mid \phi_2 \rangle}{\langle \phi_1 \mid \phi_1 \rangle}\phi_1 = \phi_2 - S\phi_1.$$
Compute the squared norm of $u_2$ by expanding the inner product bilinearly:
\begin{align*}
\|u_2\|^2 &= \langle \phi_2 - S\phi_1 \mid \phi_2 - S\phi_1 \rangle \\
&= \langle \phi_2 \mid \phi_2 \rangle - 2S\langle \phi_1 \mid \phi_2 \rangle + S^2\langle \phi_1 \mid \phi_1 \rangle \\
&= 1 - 2S^2 + S^2 = 1 - S^2 > 0.
\end{align*}
Dividing $u_2$ by $\|u_2\| = \sqrt{1 - S^2}$ yields the orthonormal molecular basis orbital:
$$\psi_2 = \dfrac{\phi_2 - S\phi_1}{\sqrt{1 - S^2}}.$$`,
          },
          {
            id: 'prob-3-3-5',
            number: '3.3.5',
            title: String.raw`Wronskian for Quantum Plane Waves and Peano's Counterexample`,
            difficulty: 'Standard',
            promptTex: String.raw`(a) Compute the Wronskian $W(e^{ikx}, e^{-ikx})$ ($k > 0$) for 1D free-particle wavefunctions, show that $W$ is constant on $\mathbb{R}$, and relate $W(\psi^*, \psi)$ for $\psi(x) = e^{ikx}$ to the quantum probability current $j = \dfrac{\hbar}{2mi}\bigl(\psi^*\psi' - \psi\psi^{*\prime}\bigr)$.
(b) For $f_1(x) = x^2$ and $f_2(x) = x|x|$, compute $W(f_1, f_2)(x)$ for $x > 0$, $x < 0$, and $x = 0$, and prove directly from $c_1 f_1 + c_2 f_2 = 0$ that $\{f_1, f_2\}$ are nonetheless linearly independent on $[-1, 1]$.`,
            hintTex: String.raw`In part (b), evaluate $c_1 x^2 + c_2 x|x| = 0$ at $x = 1$ and $x = -1$ separately.`,
            solutionTex: String.raw`\textbf{Part (a): Free-particle plane waves and probability current.}
$$W(e^{ikx}, e^{-ikx}) = \det\begin{bmatrix}
e^{ikx} & e^{-ikx} \\
ik e^{ikx} & -ik e^{-ikx}
\end{bmatrix} = -ik - ik = -2ik \neq 0.$$
Because $e^{ikx}$ and $e^{-ikx}$ are independent everywhere, they span the 2D solution space of $\psi'' + k^2\psi = 0$. Moreover, for $\psi = e^{ikx}$ ($\psi^* = e^{-ikx}$), $W(\psi^*, \psi) = \psi^*\psi' - \psi(\psi^*)' = 2ik$, giving a uniform probability current
$$j = \dfrac{\hbar}{2mi} W(\psi^*, \psi) = \dfrac{\hbar k}{m} = \dfrac{p}{m} = v.$$

\textbf{Part (b): Peano's non-analytic counterexample.}
Notice $f_2(x) = x^2$ for $x \ge 0$ and $f_2(x) = -x^2$ for $x < 0$, so $f_2'(x) = 2|x|$ is continuous at $x = 0$:
- For $x > 0$: $W(x^2, x^2) = x^2(2x) - x^2(2x) = 0$.
- For $x < 0$: $W(x^2, -x^2) = x^2(-2x) - (-x^2)(2x) = 0$.
- At $x = 0$: $f_1(0) = f_2(0) = f_1'(0) = f_2'(0) = 0 \implies W(0) = 0$.

Thus $W(x) \equiv 0$ everywhere on $[-1, 1]$. Yet setting $c_1 x^2 + c_2 x|x| = 0$ at $x = 1$ and $x = -1$ gives $c_1 + c_2 = 0$ and $c_1 - c_2 = 0$, forcing $c_1 = c_2 = 0$: $\{x^2, x|x|\}$ is linearly independent on $[-1, 1]$ (which poses no contradiction because $f_2$ is not real-analytic at $0$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Laplace Cofactor Expansion',
            formulaTex: String.raw`\displaystyle \det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij}\det(M_{ij})`,
            conditionNote: String.raw`Row replacement $R_i \rightarrow R_i + cR_j$ preserves $\det(A)$; row swap flips sign`,
          },
          {
            name: 'Determinant Product & Inverse',
            formulaTex: String.raw`\displaystyle \det(AB) = \det(A)\det(B), \qquad \det(A^{-1}) = \dfrac{1}{\det(A)}`,
            conditionNote: String.raw`Also $\det(cA) = c^n \det(A)$ and $\det(A^T) = \det(A)$`,
          },
          {
            name: 'Wronskian Determinant',
            formulaTex: String.raw`\displaystyle W(f_1, \dots, f_n)(x) = \det\bigl[f_j^{(i-1)}(x)\bigr]_{i,j=1}^n`,
            conditionNote: String.raw`$W(x_0) \neq 0$ at any point proves linear independence; if ODE solutions, $W \equiv 0 \iff$ dependent`,
          },
          {
            name: 'Hermitian Inner Product',
            formulaTex: String.raw`\displaystyle \begin{aligned} \langle \mathbf{u} \mid \mathbf{v} \rangle &= \sum_{i=1}^{n} u_i^* v_i \\ \langle f \mid g \rangle &= \int_a^b f^*(x) g(x)\,dx \end{aligned}`,
            conditionNote: String.raw`Conjugate-linear in left slot; induces norm $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}\mid\mathbf{v}\rangle}$`,
          },
          {
            name: 'Cauchy-Schwarz Inequality',
            formulaTex: String.raw`\displaystyle |\langle \mathbf{u} \mid \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`,
            conditionNote: String.raw`Equality holds if and only if $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent`,
          },
          {
            name: 'Gram-Schmidt Projection Step',
            formulaTex: String.raw`\displaystyle \mathbf{u}_j = \mathbf{v}_j - \sum_{i=1}^{j-1} \dfrac{\langle \mathbf{u}_i \mid \mathbf{v}_j \rangle}{\langle \mathbf{u}_i \mid \mathbf{u}_i \rangle}\,\mathbf{u}_i`,
            conditionNote: String.raw`Normalize via $\mathbf{e}_j = \dfrac{\mathbf{u}_j}{\|\mathbf{u}_j\|}$ to obtain $\langle \mathbf{e}_i \mid \mathbf{e}_j \rangle = \delta_{ij}$`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $\det(cA) = c\det(A)$ instead of $c^n\det(A)$ for an $n \times n$ matrix, or assuming $\det(A + B) = \det(A) + \det(B)$.`,
          String.raw`Forgetting the alternating $(-1)^{i+j}$ checkerboard signs during Laplace cofactor expansion.`,
          String.raw`Concluding that $W(f_1, f_2)(x) \equiv 0$ proves linear dependence for arbitrary $C^1$ functions; that converse requires real-analytic functions or solutions to the same homogeneous linear ODE.`,
          String.raw`Forgetting to conjugate the left vector $\mathbf{u}^*$ inside $\langle \mathbf{u} \mid \mathbf{v} \rangle$ over $\mathbb{C}^n$ or $L^2$.`,
          String.raw`Projecting $\mathbf{v}_j$ onto the original raw vectors $\mathbf{v}_i$ instead of the already orthogonalized vectors $\mathbf{u}_i$ during Gram-Schmidt.`,
        ],
      },
      {
        id: '3-4',
        chapterNumber: 3,
        sectionCode: '3.4',
        title: 'Eigenvalues, Eigenvectors, and Similarity Diagonalization',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-3', '2-2'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Secular determinants det(H - E S) = 0 and LCAO coefficient eigenvectors.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals',
            context: 'Energy-ordered orthogonal molecular orbitals from diagonalizing Hamiltonian matrices.',
          },
        ],
        learningObjectives: [
          String.raw`Solve the characteristic secular equation $\det(A - \lambda I) = 0$ to find eigenvalues and eigenspaces, and verify trace and determinant invariants.`,
          String.raw`Distinguish algebraic multiplicity from geometric multiplicity to test whether a square matrix is diagonalizable.`,
          String.raw`Construct similarity diagonalizations $A = C D C^{-1}$ to compute matrix powers $A^k$ and matrix exponentials $e^{At}$ in coupled chemical kinetics.`,
          String.raw`Apply the Spectral Theorem to orthogonally/unitarily diagonalize real symmetric and Hermitian matrices ($Q^T A Q = D$, $U^\dagger H U = D$).`,
        ],
        overviewTex: String.raw`A general linear transformation $A\mathbf{x}$ rotates and stretches vectors into entirely new directions, coupling all coordinates together. Yet almost every square matrix possesses special invariant directions along which its action reduces to pure scalar stretching: $A\mathbf{v} = \lambda\mathbf{v}$.

Finding these \textbf{eigenvalues} $\lambda$ and \textbf{eigenvectors} $\mathbf{v}$ decouples multidimensional problems into independent scalar modes. Across physical chemistry and quantum mechanics, diagonalizing matrices reveals normal vibrational frequencies, coupled reaction relaxation rates, and quantized molecular orbital energies from the Hückel secular equation.`,
        lectureBlocks: [
          {
            id: 'sec-3-4-characteristic',
            heading: '1. Characteristic Polynomial, Eigenvalues & Eigenspaces',
            bodyTex: String.raw`Given an $n \times n$ matrix $A$, a nonzero vector $\mathbf{v} \in \mathbb{C}^n$ ($\mathbf{v} \neq \mathbf{0}$) is an \textbf{eigenvector} with \textbf{eigenvalue} $\lambda \in \mathbb{C}$ if
\begin{equation}
A\mathbf{v} = \lambda \mathbf{v} \iff (A - \lambda I)\mathbf{v} = \mathbf{0}.
\end{equation}
By the invertibility theorem (Section 3.3), $(A - \lambda I)\mathbf{v} = \mathbf{0}$ admits a nontrivial solution $\mathbf{v} \neq \mathbf{0}$ if and only if $A - \lambda I$ is singular:
\begin{equation}
p(\lambda) = \det(A - \lambda I) = 0.
\end{equation}
This degree-$n$ polynomial $p(\lambda)$ is the \textbf{characteristic polynomial} (or \textbf{secular equation}). For each root $\lambda$, the subspace $E_\lambda = \ker(A - \lambda I)$ is the corresponding \textbf{eigenspace}.

\begin{theorem}[Trace, Determinant & Multiplicity Bounds]
Let $\lambda_1, \dots, \lambda_n \in \mathbb{C}$ be the roots of $\det(A - \lambda I) = 0$ counted with multiplicity:
\begin{enumerate}
  \item \textbf{Trace and Determinant Invariants:}
  $$\operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii} = \sum_{i=1}^{n} \lambda_i, \qquad \det(A) = \prod_{i=1}^{n} \lambda_i.$$
  \item \textbf{Multiplicity Inequality:} For each distinct eigenvalue $\lambda$, its \textbf{geometric multiplicity} $m_g(\lambda) = \dim E_\lambda = n - \operatorname{rank}(A - \lambda I)$ satisfies
  $$1 \le m_g(\lambda) \le m_a(\lambda),$$
  where $m_a(\lambda)$ is its \textbf{algebraic multiplicity} in $p(\lambda)$.
\end{enumerate}
\end{theorem}`,
          },
          {
            id: 'sec-3-4-diagonalization',
            heading: '2. Similarity Transformations & Matrix Diagonalization',
            bodyTex: String.raw`Two $n \times n$ matrices $A$ and $B$ are \textbf{similar} if there exists an invertible change-of-basis matrix $C$ such that $B = C^{-1} A C$. Similarity transformations leave the characteristic polynomial unchanged:
$$\det(C^{-1}AC - \lambda I) = \det\bigl(C^{-1}(A - \lambda I)C\bigr) = \det(A - \lambda I),$$
so similar matrices always share identical eigenvalues, trace, and determinant.

\begin{theorem}[Diagonalizability Criterion]
An $n \times n$ matrix $A$ is \textbf{diagonalizable} (meaning $A = C D C^{-1}$ or $C^{-1} A C = D$ for a diagonal matrix $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$) \textbf{if and only if} $A$ possesses $n$ linearly independent eigenvectors, equivalently:
$$\sum_{\text{distinct }\lambda} m_g(\lambda) = n \quad \Longleftrightarrow \quad m_g(\lambda) = m_a(\lambda) \text{ for every eigenvalue }\lambda.$$
In that basis, $C = [\mathbf{v}_1 \ \mathbf{v}_2 \ \cdots \ \mathbf{v}_n]$ contains the eigenvectors as columns. Having $n$ distinct eigenvalues is sufficient (though not necessary) for diagonalizability. If any eigenvalue has $m_g(\lambda) < m_a(\lambda)$, $A$ is \textbf{defective} and cannot be diagonalized.
\end{theorem}

Once $A = C D C^{-1}$ is established, powers and analytic functions of $A$ collapse to scalar operations on the diagonal entries:
\begin{align}
A^k &= C D^k C^{-1} = C \operatorname{diag}(\lambda_1^k, \dots, \lambda_n^k) C^{-1}, \\
e^{At} &= C e^{Dt} C^{-1} = C \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t}) C^{-1}.
\end{align}
In coupled first-order chemical kinetics $\mathbf{c}'(t) = K\mathbf{c}(t)$, the exact trajectory is immediately $\mathbf{c}(t) = e^{Kt}\mathbf{c}(0)$.`,
          },
          {
            id: 'sec-3-4-spectral',
            heading: '3. Spectral Theorem for Symmetric & Hermitian Matrices',
            bodyTex: String.raw`In physics and quantum chemistry, observable operators (Hamiltonians, dipole matrices, kinetic Hessian matrices) are represented by \textbf{Hermitian} matrices ($H^\dagger = H$) or, when real, \textbf{symmetric} matrices ($A^T = A$). These matrices enjoy the strongest possible diagonalization guarantee.

\begin{theorem}[Spectral Theorem]
Let $H \in \mathbb{C}^{n \times n}$ satisfy $H^\dagger = H$ (or $A \in \mathbb{R}^{n \times n}$ satisfy $A^T = A$):
\begin{enumerate}
  \item Every eigenvalue $\lambda$ of $H$ is \textbf{strictly real} ($\lambda \in \mathbb{R}$).
  \item Eigenvectors belonging to distinct eigenvalues ($\lambda_1 \neq \lambda_2$) are \textbf{automatically orthogonal}: $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$.
  \item $H$ is \textbf{always unitarily diagonalizable} (no defective eigenvalues ever occur): applying Gram-Schmidt within any degenerate eigenspace yields an orthonormal eigenbasis $U = [\mathbf{e}_1 \ \cdots \ \mathbf{e}_n]$ ($U^\dagger U = I_n$) satisfying
  \begin{align*}
  U^\dagger H U &= D && (H^\dagger = H), \\
  Q^T A Q &= D && (A^T = A,\; Q^T Q = I_n).
  \end{align*}
\end{enumerate}
\end{theorem}

\begin{remark}[Generalized Eigenvalue Problem & Hückel Theory]
When an LCAO molecular orbital basis $\{\phi_i\}$ is non-orthogonal with overlap matrix $S_{ij} = \langle \phi_i \mid \phi_j \rangle$, the variational principle yields the \textbf{generalized eigenvalue problem} $H\mathbf{c} = E S\mathbf{c}$, whose allowed energy levels are the roots of the \textbf{secular determinant} $\det(H - E S) = 0$. In standard Hückel $\pi$-electron theory ($S = I$), this reduces directly to $H\mathbf{c} = E\mathbf{c}$.
\end{remark}`,
          },
        ],
        visualId: 'eigenvalues-diagonalization',
        workedExamples: [
          {
            id: 'ex-3-4-1',
            number: 'Example 3.4.1',
            title: 'Eigenvalues, Eigenvectors & Matrix Powers via Diagonalization',
            promptTex: String.raw`Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 4 & 2 \\ 1 & 3 \end{bmatrix}$, construct $C$ and $D$ such that $A = C D C^{-1}$, and derive a closed-form formula for $A^k$ ($k \ge 0$).`,
            stepsNote: String.raw`Always verify your eigenvalues using $\lambda_1 + \lambda_2 = \operatorname{Tr}(A)$ and $\lambda_1 \lambda_2 = \det(A)$, and check $A\mathbf{v}_i = \lambda_i\mathbf{v}_i$ directly.`,
            solutionTex: String.raw`\textbf{Step 1: Solve the characteristic equation $\det(A - \lambda I) = 0$.}
\begin{align*}
\det\begin{bmatrix} 4 - \lambda & 2 \\ 1 & 3 - \lambda \end{bmatrix}
&= (4 - \lambda)(3 - \lambda) - 2 \\
&= \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0.
\end{align*}
Thus $\lambda_1 = 5$ and $\lambda_2 = 2$. Check invariants: $5 + 2 = 7 = \operatorname{Tr}(A)$ and $5 \cdot 2 = 10 = 12 - 2 = \det(A)$.

\textbf{Step 2: Find a basis vector for each eigenspace $\ker(A - \lambda_i I)$.}
For $\lambda_1 = 5$:
\begin{align*}
(A - 5I)\mathbf{v}_1 &= \begin{bmatrix} -1 & 2 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \\
&\implies x_1 = 2x_2 \implies \mathbf{v}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.
\end{align*}
For $\lambda_2 = 2$:
\begin{align*}
(A - 2I)\mathbf{v}_2 &= \begin{bmatrix} 2 & 2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \\
&\implies x_1 = -x_2 \implies \mathbf{v}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}.
\end{align*}

\textbf{Step 3: Assemble $C, D, C^{-1}$ and evaluate $A^k = C D^k C^{-1}$.}
Set $C = \begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 5 & 0 \\ 0 & 2 \end{bmatrix}$. Since $\det(C) = -2 - 1 = -3$, we have $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix}$, and therefore:
\begin{align*}
A^k &= C D^k C^{-1} \\
&= \dfrac{1}{3}\begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5^k & 0 \\ 0 & 2^k \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 2\cdot 5^k + 2^k & 2\cdot 5^k - 2\cdot 2^k \\ 5^k - 2^k & 5^k + 2\cdot 2^k \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'ex-3-4-2',
            number: 'Example 3.4.2',
            title: 'Orthogonal Diagonalization of a Symmetric 3x3 Matrix',
            promptTex: String.raw`Orthogonally diagonalize the real symmetric matrix
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{bmatrix}$$
by finding an orthogonal matrix $Q$ ($Q^T Q = I_3$) and diagonal matrix $D$ satisfying $Q^T A Q = D$.`,
            solutionTex: String.raw`\textbf{Step 1: Find the eigenvalues and note the degenerate eigenspace.}
Observe that subtracting $1$ along the diagonal gives
$$A - I_3 = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix},$$
which has rank $1$. Hence $\lambda_1 = \lambda_2 = 1$ has geometric multiplicity $m_g(1) = 3 - 1 = 2$. Using the trace invariant:
$$\operatorname{Tr}(A) = 2 + 2 + 2 = 6 = 1 + 1 + \lambda_3 \implies \lambda_3 = 4.$$

\textbf{Step 2: Build an orthonormal basis for $E_1 = \ker(A - I_3)$ and $E_4$.}
Vectors in $E_1$ satisfy $x_1 + x_2 + x_3 = 0$, spanned by $\mathbf{u}_1 = (1, -1, 0)^T$ and $\mathbf{u}_2 = (1, 0, -1)^T$. Apply Gram-Schmidt to orthogonalize $\mathbf{u}_2$ against $\mathbf{u}_1$:
$$\mathbf{w}_2 = \mathbf{u}_2 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{u}_2 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{2} \\ \dfrac{1}{2} \\ -1 \end{bmatrix}.$$
Normalizing $\mathbf{u}_1$ and $\mathbf{w}_2$ gives $\mathbf{q}_1 = \dfrac{1}{\sqrt{2}}(1, -1, 0)^T$ and $\mathbf{q}_2 = \dfrac{1}{\sqrt{6}}(1, 1, -2)^T$.
For $\lambda_3 = 4$, $A(1,1,1)^T = (4,4,4)^T$, so normalizing gives $\mathbf{q}_3 = \dfrac{1}{\sqrt{3}}(1, 1, 1)^T$, which is automatically orthogonal to both $\mathbf{q}_1$ and $\mathbf{q}_2$.

\textbf{Step 3: Assemble $Q$ and $D$.}
\begin{align*}
Q &= \begin{bmatrix}
\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\
-\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\
0 & -\dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}}
\end{bmatrix}, \\
D &= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'ex-3-4-3',
            number: 'Example 3.4.3',
            title: 'Hückel Molecular Orbitals of the Allyl pi-System',
            promptTex: String.raw`In the Hückel $\pi$-electron model of the allyl system ($\mathrm{C_3H_5}$), the Hamiltonian matrix in the orthonormal $2p_z$ basis is
$$H = \begin{bmatrix} \alpha & \beta & 0 \\ \beta & \alpha & \beta \\ 0 & \beta & \alpha \end{bmatrix} \qquad (\beta < 0).$$
Solve the secular equation $\det(H - E I_3) = 0$ for the molecular orbital energies $E_1 < E_2 < E_3$ and find the normalized LCAO coefficient vectors $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$.`,
            solutionTex: String.raw`\textbf{Step 1: Factor out $\beta$ using the Hückel substitution $x = \dfrac{\alpha - E}{\beta}$.}
Since $E = \alpha - x\beta$, the secular determinant becomes $\beta^3 \det(A_x) = 0$:
\begin{align*}
\det\begin{bmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{bmatrix}
&= x(x^2 - 1) - 1(x) \\
&= x(x^2 - 2) = 0.
\end{align*}
The roots are $x \in \{-\sqrt{2}, 0, +\sqrt{2}\}$. Because $\beta < 0$, the ordered orbital energies are:
\begin{align*}
E_1 &= \alpha + \sqrt{2}\beta \qquad \text{(bonding)}, \\
E_2 &= \alpha \qquad\qquad\;\;\text{(nonbonding)}, \\
E_3 &= \alpha - \sqrt{2}\beta \qquad \text{(antibonding)}.
\end{align*}

\textbf{Step 2: Solve $x c_1 + c_2 = 0$ and $c_1 + x c_2 + c_3 = 0$, then normalize.}
\begin{itemize}
  \item For $x = -\sqrt{2}$ ($E_1$): $c_2 = \sqrt{2}c_1$ and $c_3 = c_1$, so normalizing $c_1^2 + 2c_1^2 + c_1^2 = 1$ gives $\mathbf{c}_1 = \dfrac{1}{2}(1, \sqrt{2}, 1)^T$.
  \item For $x = 0$ ($E_2$): $c_2 = 0$ and $c_3 = -c_1$, so normalizing gives $\mathbf{c}_2 = \dfrac{1}{\sqrt{2}}(1, 0, -1)^T$ (a node at the central carbon).
  \item For $x = +\sqrt{2}$ ($E_3$): $c_2 = -\sqrt{2}c_1$ and $c_3 = c_1$, giving $\mathbf{c}_3 = \dfrac{1}{2}(1, -\sqrt{2}, 1)^T$.
\end{itemize}
Because $H$ is symmetric, $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ automatically form an orthonormal eigenbasis.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-4-1',
            number: '3.4.1',
            title: 'Characteristic Roots, Diagonalization & Matrix Power',
            difficulty: 'Foundational',
            promptTex: String.raw`Diagonalize $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ in the form $A = C D C^{-1}$, and use the diagonalization to evaluate $A^4$ explicitly.`,
            hintTex: String.raw`Solve $\lambda^2 - \operatorname{Tr}(A)\lambda + \det(A) = 0$, then use $A^4 = C D^4 C^{-1}$.`,
            solutionTex: String.raw`Here $\operatorname{Tr}(A) = 4$ and $\det(A) = 3 - 8 = -5$, giving the characteristic polynomial:
$$\lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0 \implies \lambda_1 = 5, \quad \lambda_2 = -1.$$
Finding eigenvectors:
\begin{itemize}
  \item For $\lambda_1 = 5$: $A - 5I = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix} \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
  \item For $\lambda_2 = -1$: $A + I = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix} \implies \mathbf{v}_2 = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$.
\end{itemize}
Form $C = \begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}$ ($\det C = -3$), so $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$. Then:
\begin{align*}
A^4 &= C \begin{bmatrix} 5^4 & 0 \\ 0 & (-1)^4 \end{bmatrix} C^{-1} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 625 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 627 & 1248 \\ 624 & 1251 \end{bmatrix} = \begin{bmatrix} 209 & 416 \\ 208 & 417 \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'prob-3-4-2',
            number: '3.4.2',
            title: 'Algebraic vs. Geometric Multiplicity (Defective Matrix Test)',
            difficulty: 'Standard',
            promptTex: String.raw`Compute the eigenvalues, algebraic multiplicities $m_a(\lambda)$, and geometric multiplicities $m_g(\lambda)$ of
$$M = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 5 \end{bmatrix},$$
and determine whether $M$ is diagonalizable.`,
            hintTex: String.raw`$M$ is upper-triangular; compute $\dim\ker(M - \lambda I) = 3 - \operatorname{rank}(M - \lambda I)$ for each eigenvalue.`,
            solutionTex: String.raw`Because $M$ is upper-triangular, $\det(M - \lambda I) = (2 - \lambda)^2 (5 - \lambda) = 0$, giving eigenvalues $\lambda = 2$ ($m_a(2) = 2$) and $\lambda = 5$ ($m_a(5) = 1$).
\begin{itemize}
  \item For $\lambda = 5$: $M - 5I = \begin{bmatrix} -3 & 1 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ has rank $2$, so $m_g(5) = 3 - 2 = 1$ with $E_5 = \operatorname{span}\{(0, 0, 1)^T\}$.
  \item For $\lambda = 2$: $M - 2I = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 3 \end{bmatrix}$ also has rank $2$, so $m_g(2) = 3 - 2 = 1 < m_a(2) = 2$ with $E_2 = \operatorname{span}\{(1, 0, 0)^T\}$.
\end{itemize}
Because $m_g(2) + m_g(5) = 1 + 1 = 2 < 3$, $M$ lacks a full basis of $3$ linearly independent eigenvectors and is \textbf{not diagonalizable} (defective).`,
          },
          {
            id: 'prob-3-4-3',
            number: '3.4.3',
            title: 'Reversible Chemical Kinetics via Matrix Exponential',
            difficulty: 'Standard',
            promptTex: String.raw`Consider the reversible first-order isomerization $\mathrm{A} \rightleftharpoons \mathrm{B}$ with forward rate $k_1 = 2\,\mathrm{s}^{-1}$ and reverse rate $k_{-1} = 1\,\mathrm{s}^{-1}$:
$$\dfrac{d}{dt}\begin{bmatrix} [\mathrm{A}] \\ [\mathrm{B}] \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} [\mathrm{A}] \\ [\mathrm{B}] \end{bmatrix}, \qquad \begin{bmatrix} [\mathrm{A}](0) \\ [\mathrm{B}](0) \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}.$$
Diagonalize the rate matrix $K$ to compute $\mathbf{c}(t) = e^{Kt}\mathbf{c}(0)$ and verify the equilibrium limit as $t \to \infty$.`,
            solutionTex: String.raw`For $K = \begin{bmatrix} -2 & 1 \\ 2 & -1 \end{bmatrix}$, $\operatorname{Tr}(K) = -3$ and $\det(K) = 0$, so $\lambda^2 + 3\lambda = 0$ yields $\lambda_1 = 0$ and $\lambda_2 = -3$.
\begin{itemize}
  \item For $\lambda_1 = 0$: $K\mathbf{v}_1 = \mathbf{0} \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ (equilibrium mode).
  \item For $\lambda_2 = -3$: $(K + 3I)\mathbf{v}_2 = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}\mathbf{v}_2 = \mathbf{0} \implies \mathbf{v}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$ (relaxation mode).
\end{itemize}
With $C = \begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}$ and $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}$:
\begin{align*}
\begin{bmatrix} [\mathrm{A}](t) \\ [\mathrm{B}](t) \end{bmatrix}
&= C \begin{bmatrix} e^{0\cdot t} & 0 \\ 0 & e^{-3t} \end{bmatrix} C^{-1}\begin{bmatrix} 1 \\ 0 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & e^{-3t} \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 + 2e^{-3t} \\ 2 - 2e^{-3t} \end{bmatrix}.
\end{align*}
At $t = 0$, $\mathbf{c}(0) = (1, 0)^T$; as $t \to \infty$, $\mathbf{c}(t) \to \left(\dfrac{1}{3}, \dfrac{2}{3}\right)^T$, matching $\dfrac{[\mathrm{B}]_{\mathrm{eq}}}{[\mathrm{A}]_{\mathrm{eq}}} = \dfrac{k_1}{k_{-1}} = 2$ and mass conservation $[\mathrm{A}] + [\mathrm{B}] = 1$.`,
          },
          {
            id: 'prob-3-4-4',
            number: '3.4.4',
            title: 'Proof of the Hermitian Spectral Properties',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $H \in \mathbb{C}^{n \times n}$ be Hermitian ($H^\dagger = H$) with eigenpairs $H\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ ($\mathbf{v}_1 \neq \mathbf{0}$) and $H\mathbf{v}_2 = \lambda_2\mathbf{v}_2$. Using the inner product property $\langle \mathbf{u} \mid H\mathbf{w} \rangle = \langle H^\dagger\mathbf{u} \mid \mathbf{w} \rangle$, prove that:
(a) $\lambda_1$ is strictly real ($\lambda_1 \in \mathbb{R}$);
(b) if $\lambda_1 \neq \lambda_2$, then $\mathbf{v}_1$ and $\mathbf{v}_2$ are orthogonal ($\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$).`,
            solutionTex: String.raw`\textbf{Part (a): Reality of eigenvalues.}
Evaluate $\langle \mathbf{v}_1 \mid H\mathbf{v}_1 \rangle$ directly and via $H^\dagger = H$ (remembering conjugate-linearity in the left slot):
$$\lambda_1 \|\mathbf{v}_1\|^2 = \langle \mathbf{v}_1 \mid H\mathbf{v}_1 \rangle = \langle H^\dagger \mathbf{v}_1 \mid \mathbf{v}_1 \rangle = \langle H\mathbf{v}_1 \mid \mathbf{v}_1 \rangle = \lambda_1^* \|\mathbf{v}_1\|^2.$$
Subtracting gives $(\lambda_1 - \lambda_1^*)\|\mathbf{v}_1\|^2 = 0$. Since $\mathbf{v}_1 \neq \mathbf{0}$, $\|\mathbf{v}_1\|^2 > 0$, forcing $\lambda_1 = \lambda_1^*$ and hence $\lambda_1 \in \mathbb{R}$.

\textbf{Part (b): Orthogonality of distinct eigenspaces.}
Apply the same adjoint symmetry to $\langle \mathbf{v}_1 \mid H\mathbf{v}_2 \rangle$, using $\lambda_1^* = \lambda_1$ from Part (a):
$$\lambda_2 \langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = \langle \mathbf{v}_1 \mid H\mathbf{v}_2 \rangle = \langle H\mathbf{v}_1 \mid \mathbf{v}_2 \rangle = \lambda_1 \langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle.$$
Rearranging yields $(\lambda_2 - \lambda_1)\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$. Because $\lambda_1 \neq \lambda_2$, we conclude $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Characteristic Secular Equation',
            formulaTex: String.raw`\displaystyle \det(A - \lambda I) = 0, \qquad E_\lambda = \ker(A - \lambda I)`,
            conditionNote: String.raw`Eigenvectors satisfy $\mathbf{v} \neq \mathbf{0}$ and $1 \le \dim E_\lambda \le m_a(\lambda)$`,
          },
          {
            name: 'Trace & Determinant Spectral Invariants',
            formulaTex: String.raw`\displaystyle \operatorname{Tr}(A) = \sum_{i=1}^{n} \lambda_i, \qquad \det(A) = \prod_{i=1}^{n} \lambda_i`,
            conditionNote: String.raw`Eigenvalues $\lambda_i$ counted with algebraic multiplicity`,
          },
          {
            name: 'Similarity Diagonalization',
            formulaTex: String.raw`\displaystyle A = C D C^{-1}, \qquad C^{-1} A C = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`,
            conditionNote: String.raw`Valid if and only if columns of $C$ form $n$ linearly independent eigenvectors`,
          },
          {
            name: 'Matrix Powers & Matrix Exponential',
            formulaTex: String.raw`\displaystyle \begin{aligned} A^k &= C D^k C^{-1} \\ e^{At} &= C \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t}) C^{-1} \end{aligned}`,
            conditionNote: String.raw`Solves coupled linear ODEs $\mathbf{c}'(t) = A\mathbf{c}(t)$ via $\mathbf{c}(t) = e^{At}\mathbf{c}(0)$`,
          },
          {
            name: 'Spectral Theorem (Hermitian / Symmetric)',
            formulaTex: String.raw`\displaystyle \begin{aligned} U^\dagger H U &= D \quad (H^\dagger = H) \\ Q^T A Q &= D \quad (A^T = A) \end{aligned}`,
            conditionNote: String.raw`Guarantees real eigenvalues and orthonormal eigenvectors ($U^\dagger U = I$, $Q^T Q = I$)`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\det(A + \lambda I) = 0$ instead of $\det(A - \lambda I) = 0$, which flips the sign of every eigenvalue.`,
          String.raw`Accepting $\mathbf{v} = \mathbf{0}$ as an eigenvector: eigenvectors must be nonzero, and if $A - \lambda I$ reduces to full rank then $\lambda$ was not an eigenvalue.`,
          String.raw`Assuming every $n \times n$ matrix is diagonalizable: repeated eigenvalues with $m_g(\lambda) < m_a(\lambda)$ create defective matrices with too few eigenvectors.`,
          String.raw`Using $Q^{-1} \neq Q^T$ or forgetting to normalize eigenvectors when constructing an orthogonal diagonalization $Q^T A Q = D$.`,
        ],
      },
    ],
  },
  {
    number: 4,
    title: 'Basic Calculus',
    subtitle:
      'Limits, derivatives and extrema, Fundamental Theorem integration techniques, improper Gaussian integrals, and polar/cylindrical integration.',
    sections: [
      {
        id: '4-1',
        chapterNumber: 4,
        sectionCode: '4.1',
        title: 'Limits, Continuity, and Differentiation Rules',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['1-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Instantaneous reaction rates d[A]/dt and consecutive-intermediate extrema.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Lennard-Jones equilibrium bond distance, force constant, and inflection points.',
          },
        ],
        learningObjectives: [
          String.raw`Evaluate indeterminate limits ($0/0$, $\infty/\infty$, $1^\infty$) using L'Hôpital's rule and Taylor expansions from § 1.4.`,
          String.raw`Apply the product, quotient, chain, implicit, and logarithmic differentiation rules cleanly to composite physical functions.`,
          String.raw`Classify stationary points ($f'(x_0) = 0$) and inflection points ($f''(x_0) = 0$) to locate energy minima and activation maxima.`,
        ],
        overviewTex: String.raw`Differential calculus measures how a physical observable $f(x)$ responds to an infinitesimal change in a control coordinate, whether that is concentration evolving in time $d[\mathrm{A}]/dt$, intermolecular potential energy $V(r)$ varying with bond length, or molar free energy shifting with temperature. The derivative $f'(x)$ is the slope of the tangent line to the curve $y = f(x)$ at a point $x$, and the second derivative $f''(x)$ measures local curvature. The Fundamental Theorem of Calculus connects derivatives to integrals, allowing us to compute areas under curves and solve differential equations.`,
        lectureBlocks: [
          {
            id: '4-1-limits',
            heading: "Limits, Continuity, and L'Hôpital's Rule",
            bodyTex: String.raw`The limit $\lim_{x \to a} f(x) = L$ describes the value $f(x)$ approaches as $x$ gets arbitrarily close to $a$ (without requiring $f(a)$ to be defined). A function is continuous at $a$ when $\lim_{x \to a} f(x) = f(a)$. When direct substitution yields an indeterminate form $0/0$ or $\infty/\infty$, **L'Hôpital's Rule** relates the limit to the ratio of derivatives (provided $f, g$ are differentiable near $a$, $g'(x) \neq 0$, and the right-hand limit exists):
$$\lim_{x \to a} \dfrac{f(x)}{g(x)} = \lim_{x \to a} \dfrac{f'(x)}{g'(x)}.$$
Other indeterminate forms ($0 \cdot \infty$, $\infty - \infty$, $0^0$, $1^\infty$, $\infty^0$) are first converted into $0/0$ or $\infty/\infty$ algebraically or by taking logarithms ($\ln y$). In practice, Taylor series from § 1.4 often resolve higher-order $0/0$ limits faster and with less algebra than repeated differentiation.`,
          },
          {
            id: '4-1-rules',
            heading: 'The Derivative & Exact Differentiation Rules',
            bodyTex: String.raw`The derivative $f'(x) = \dfrac{df}{dx}$ is defined as the limit of the difference quotient (secant slope shrinking to the tangent slope):
$$f'(x) = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x) - f(x)}{\Delta x}.$$
For differentiable functions $u(x)$ and $v(x)$, linearity plus four core structural rules govern every derivative:
\begin{align*}
\text{Product Rule:} \qquad (uv)' &= u'v + uv', \\
\text{Quotient Rule:} \qquad \left(\dfrac{u}{v}\right)' &= \dfrac{u'v - uv'}{v^2} \quad (v \neq 0), \\
\text{Chain Rule:} \qquad \dfrac{d}{dx} f\bigl(g(x)\bigr) &= f'\bigl(g(x)\bigr)\,g'(x), \\
\text{Implicit / Inverse Rule:} \qquad \dfrac{dy}{dx} &= -\dfrac{F_x}{F_y} \quad \text{along } F(x, y) = c, \qquad \dfrac{d}{dx}\bigl[f^{-1}(x)\bigr] = \dfrac{1}{f'\bigl(f^{-1}(x)\bigr)}.
\end{align*}
For products, powers, or variable exponents $y = u(x)^{v(x)}$ ($u > 0$), **logarithmic differentiation** converts products and exponents into sums before differentiating:
$$\ln y = v(x)\ln u(x) \implies \dfrac{y'}{y} = v'(x)\ln u(x) + v(x)\dfrac{u'(x)}{u(x)}.$$`,
          },
          {
            id: '4-1-extrema',
            heading: 'Critical Points, Curvature, and Potential Energy Surfaces',
            bodyTex: String.raw`By Fermat's Theorem, any interior local extremum of a differentiable function satisfies $f'(x_0) = 0$ (a **critical point**; endpoints and non-differentiable corners must be checked separately). The **Second Derivative Test** classifies a smooth critical point $x_0$ via local curvature:
\begin{itemize}
  \item $f''(x_0) > 0$: strictly concave up, so $x_0$ is a **local minimum** (stable mechanical equilibrium with restoring force constant $k = V''(x_0)$);
  \item $f''(x_0) < 0$: strictly concave down, so $x_0$ is a **local maximum** (activation barrier or unstable saddle along a reaction coordinate);
  \item $f''(x_0) = 0$: inconclusive; check whether $f'(x)$ changes sign, or inspect the first nonzero higher derivative $f^{(n)}(x_0)$. Points where $f''$ changes sign are **inflection points** (e.g., where the attractive restoring force of a bond reaches maximum magnitude before bond dissociation).
\end{itemize}`,
          },
        ],
        visualId: 'calculus-tangent-extrema',
        workedExamples: [
          {
            id: 'ex-4-1-1',
            number: 'Example 4.1.1',
            title: "Higher-Order Indeterminate Limit via L'Hôpital and Taylor Check",
            promptTex: String.raw`Evaluate the limit
$$L = \lim_{x \to 0} \dfrac{e^x - 1 - x - \dfrac{1}{2}x^2}{x - \sin x}$$
using L'Hôpital's rule, and verify the answer with Maclaurin series.`,
            stepsNote: String.raw`Confirm $0/0$ before each application of L'Hôpital's rule.`,
            solutionTex: String.raw`\textbf{Method 1: Repeated L'Hôpital's Rule.}
At $x = 0$, both numerator and denominator vanish ($0/0$). Differentiating top and bottom sequentially:
\begin{align*}
L &= \lim_{x \to 0} \dfrac{e^x - 1 - x}{1 - \cos x} && \left[\dfrac{0}{0}\right] \\
  &= \lim_{x \to 0} \dfrac{e^x - 1}{\sin x} && \left[\dfrac{0}{0}\right] \\
  &= \lim_{x \to 0} \dfrac{e^x}{\cos x} = \dfrac{e^0}{\cos 0} = 1.
\end{align*}

\textbf{Method 2: Maclaurin Series Cross-Check (§ 1.4).}
Substitute $e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + O(x^4)$ and $\sin x = x - \dfrac{x^3}{3!} + O(x^5)$:
$$L = \lim_{x \to 0} \dfrac{\dfrac{x^3}{6} + O(x^4)}{\dfrac{x^3}{6} + O(x^5)} = \lim_{x \to 0} \dfrac{\dfrac{1}{6} + O(x)}{\dfrac{1}{6} + O(x^2)} = 1.$$`,
          },
          {
            id: 'ex-4-1-2',
            number: 'Example 4.1.2',
            title: 'Logarithmic Differentiation of a Variable-Exponent Function',
            promptTex: String.raw`Find $\dfrac{dy}{dx}$ for $y = x^{\sin x}$ ($x > 0$) and determine the slope of the tangent line at $x = \dfrac{\pi}{2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Take the natural logarithm of both sides.}
Because both the base and exponent depend on $x$, apply $\ln$:
$$\ln y = \ln\bigl(x^{\sin x}\bigr) = \sin x \ln x.$$

\textbf{Step 2: Differentiate implicitly with respect to $x$.}
Using the chain rule on the left and the product rule on the right:
$$\dfrac{1}{y}\dfrac{dy}{dx} = (\cos x)\ln x + (\sin x)\dfrac{1}{x}.$$

\textbf{Step 3: Multiply by $y = x^{\sin x}$ and evaluate at $x = \dfrac{\pi}{2}$.}
$$\dfrac{dy}{dx} = x^{\sin x}\left(\cos x \ln x + \dfrac{\sin x}{x}\right).$$
At $x = \dfrac{\pi}{2}$, $\sin\left(\dfrac{\pi}{2}\right) = 1$ and $\cos\left(\dfrac{\pi}{2}\right) = 0$, giving:
$$\left.\dfrac{dy}{dx}\right|_{x = \pi/2} = \left(\dfrac{\pi}{2}\right)^1 \left(0 + \dfrac{1}{\pi/2}\right) = 1.$$`,
          },
          {
            id: 'ex-4-1-3',
            number: 'Example 4.1.3',
            title: 'Lennard-Jones Potential Equilibrium, Harmonic Constant, and Inflection Point',
            promptTex: String.raw`Two neutral atoms interact via the Lennard-Jones $12\text{--}6$ potential
$$V(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right] \qquad (r > 0, \;\varepsilon, \sigma > 0).$$
Find the equilibrium separation $r_{\min}$, the well depth $V(r_{\min})$, the harmonic force constant $k_{\mathrm{eff}} = V''(r_{\min})$, and the inflection point $r_{\mathrm{inf}}$ where the attractive restoring force $-V'(r)$ is maximal.`,
            solutionTex: String.raw`\textbf{Step 1: Locate the stationary point $V'(r) = 0$.}
Write $V(r) = 4\varepsilon(\sigma^{12} r^{-12} - \sigma^6 r^{-6})$ and differentiate:
$$V'(r) = 4\varepsilon\left(-12\,\sigma^{12} r^{-13} + 6\,\sigma^6 r^{-7}\right) = \dfrac{24\varepsilon}{r}\left(\dfrac{\sigma}{r}\right)^6\left[1 - 2\left(\dfrac{\sigma}{r}\right)^6\right].$$
Setting $V'(r) = 0$ yields $\left(\dfrac{\sigma}{r_{\min}}\right)^6 = \dfrac{1}{2}$, so:
$$r_{\min} = 2^{1/6}\sigma \approx 1.1225\,\sigma.$$
At this minimum, the potential energy is:
$$V(r_{\min}) = 4\varepsilon\left(\dfrac{1}{4} - \dfrac{1}{2}\right) = -\varepsilon.$$

\textbf{Step 2: Compute $V''(r)$ to verify stability and extract $k_{\mathrm{eff}}$.}
$$V''(r) = 4\varepsilon\left(156\,\sigma^{12} r^{-14} - 42\,\sigma^6 r^{-8}\right) = \dfrac{24\varepsilon}{r^2}\left(\dfrac{\sigma}{r}\right)^6\left[26\left(\dfrac{\sigma}{r}\right)^6 - 7\right].$$
Evaluating at $\left(\dfrac{\sigma}{r_{\min}}\right)^6 = \dfrac{1}{2}$ and $r_{\min}^2 = 2^{1/3}\sigma^2$:
$$k_{\mathrm{eff}} = V''(r_{\min}) = \dfrac{24\varepsilon}{2^{1/3}\sigma^2}\left(\dfrac{1}{2}\right)\left[26\left(\dfrac{1}{2}\right) - 7\right] = \dfrac{72\varepsilon}{2^{1/3}\sigma^2} = \dfrac{36 \cdot 2^{2/3}\varepsilon}{\sigma^2} > 0.$$

\textbf{Step 3: Find the inflection point $V''(r_{\mathrm{inf}}) = 0$.}
Setting the bracket to zero gives $26\left(\dfrac{\sigma}{r_{\mathrm{inf}}}\right)^6 = 7$, hence:
$$r_{\mathrm{inf}} = \left(\dfrac{26}{7}\right)^{1/6}\sigma \approx 1.2445\,\sigma,$$
beyond which $V''(r) < 0$ and the attractive force $-V'(r)$ softens toward dissociation.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-1-1',
            number: '4.1.1',
            title: 'Product, Chain, and Logarithmic Simplification Derivatives',
            difficulty: 'Foundational',
            promptTex: String.raw`Differentiate each function with respect to the indicated variable and simplify cleanly:
(a) $f(t) = t^2 e^{-kt}$ ($k$ constant);
(b) $g(x) = \ln\sqrt{\dfrac{1+x}{1-x}}$ ($|x| < 1$).`,
            hintTex: String.raw`For (b), rewrite $\ln\sqrt{(1+x)/(1-x)} = \dfrac{1}{2}[\ln(1+x) - \ln(1-x)]$ before differentiating.`,
            solutionTex: String.raw`\textbf{Part (a):} Apply the product and chain rules:
$$f'(t) = 2t\,e^{-kt} + t^2(-k e^{-kt}) = t(2 - kt)e^{-kt}.$$

\textbf{Part (b):} Expanding the logarithm first avoids nested quotient and square-root chain rules:
$$g(x) = \dfrac{1}{2}\bigl[\ln(1+x) - \ln(1-x)\bigr] \implies g'(x) = \dfrac{1}{2}\left(\dfrac{1}{1+x} - \dfrac{-1}{1-x}\right) = \dfrac{1}{2}\cdot\dfrac{(1-x) + (1+x)}{1 - x^2} = \dfrac{1}{1 - x^2}.$$`,
          },
          {
            id: 'prob-4-1-2',
            number: '4.1.2',
            title: 'Einstein Solid High-Temperature Heat Capacity Limit',
            difficulty: 'Standard',
            promptTex: String.raw`In the Einstein model of a crystalline solid, the molar heat capacity at constant volume is $C_V = 3R\,\dfrac{x^2 e^x}{(e^x - 1)^2}$, where $x = \dfrac{\Theta_E}{T}$. Compute
$$\lim_{x \to 0^+} \dfrac{x^2 e^x}{(e^x - 1)^2}$$
to prove recovery of the classical Dulong–Petit law $C_V \to 3R$ as $T \to \infty$.`,
            hintTex: String.raw`Factor the ratio as $e^x \left(\dfrac{x}{e^x - 1}\right)^2$ and apply L'Hôpital's rule once inside the parentheses.`,
            solutionTex: String.raw`Using continuity of squaring and products:
$$\lim_{x \to 0^+} \dfrac{x^2 e^x}{(e^x - 1)^2} = \left(\lim_{x \to 0^+} e^x\right)\left(\lim_{x \to 0^+} \dfrac{x}{e^x - 1}\right)^2.$$
Since $\lim_{x \to 0^+} e^x = 1$ and L'Hôpital's rule on the $0/0$ inner factor gives $\lim_{x \to 0^+} \dfrac{x}{e^x - 1} = \lim_{x \to 0^+} \dfrac{1}{e^x} = 1$, the limit equals $1 \cdot 1^2 = 1$, so $C_V \to 3R$.`,
          },
          {
            id: 'prob-4-1-3',
            number: '4.1.3',
            title: 'Implicit Differentiation and Second Derivative Curvature',
            difficulty: 'Standard',
            promptTex: String.raw`Given the Folium of Descartes $x^3 + y^3 = 6xy$, compute the slope $\dfrac{dy}{dx}$ and the second derivative $\dfrac{d^2y}{dx^2}$ at the point $(3, 3)$.`,
            hintTex: String.raw`Differentiate once to find $y'(3,3) = -1$, then differentiate the implicit relation a second time before plugging in $x = 3, y = 3, y' = -1$.`,
            solutionTex: String.raw`Verify $(3,3)$ lies on the curve: $27 + 27 = 54 = 6(3)(3)$.
Differentiate $x^3 + y^3 = 6xy$ with respect to $x$ and divide by $3$:
$$x^2 + y^2 y' = 2y + 2x y' \implies y' = \dfrac{2y - x^2}{y^2 - 2x}.$$
At $(3, 3)$, $y'(3) = \dfrac{6 - 9}{9 - 6} = -1$.

Differentiate $x^2 + y^2 y' = 2y + 2x y'$ a second time using the product rule:
$$2x + 2y(y')^2 + y^2 y'' = 2y' + 2y' + 2x y''.$$
Substitute $x = 3$, $y = 3$, and $y' = -1$:
$$6 + 6(1) + 9y'' = -4 + 6y'' \implies 3y'' = -16 \implies \left.\dfrac{d^2y}{dx^2}\right|_{(3,3)} = -\dfrac{16}{3}.$$`,
          },
          {
            id: 'prob-4-1-4',
            number: '4.1.4',
            title: 'Maximum Intermediate Concentration in Consecutive Kinetics',
            difficulty: 'Derivation',
            promptTex: String.raw`For the consecutive first-order reaction $\mathrm{A} \xrightarrow{k_1} \mathrm{B} \xrightarrow{k_2} \mathrm{C}$ ($k_1 \neq k_2$) starting from $[\mathrm{A}](0) = [\mathrm{A}]_0$ and $[\mathrm{B}](0) = 0$, the intermediate concentration is
$$[\mathrm{B}](t) = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(e^{-k_1 t} - e^{-k_2 t}\right) \qquad (t \ge 0).$$
Find the time $t_{\max}$ at which $[\mathrm{B}](t)$ peaks, verify via the second derivative that it is a maximum, and show that $[\mathrm{B}]_{\max} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{k_2/(k_2 - k_1)}$.`,
            solutionTex: String.raw`Differentiate $[\mathrm{B}](t)$ with respect to $t$:
$$\dfrac{d[\mathrm{B}]}{dt} = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(-k_1 e^{-k_1 t} + k_2 e^{-k_2 t}\right) = 0 \implies k_2 e^{-k_2 t_{\max}} = k_1 e^{-k_1 t_{\max}}.$$
Rearranging gives $e^{(k_2 - k_1)t_{\max}} = \dfrac{k_2}{k_1}$, so:
$$t_{\max} = \dfrac{\ln(k_2 / k_1)}{k_2 - k_1} > 0 \qquad (\text{positive whether } k_2 > k_1 \text{ or } k_2 < k_1).$$
At $t_{\max}$, $k_2 e^{-k_2 t_{\max}} = k_1 e^{-k_1 t_{\max}}$, so the second derivative simplifies to:
$$\left.\dfrac{d^2[\mathrm{B}]}{dt^2}\right|_{t_{\max}} = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(k_1^2 e^{-k_1 t_{\max}} - k_2^2 e^{-k_2 t_{\max}}\right) = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\,k_1 e^{-k_1 t_{\max}}(k_1 - k_2) = -k_1^2[\mathrm{A}]_0 e^{-k_1 t_{\max}} < 0,$$
confirming a strict maximum. Finally, using $e^{-k_1 t_{\max}} = \left(\dfrac{k_1}{k_2}\right)^{k_1/(k_2-k_1)}$ and $e^{-k_2 t_{\max}} = \dfrac{k_1}{k_2}e^{-k_1 t_{\max}}$:
$$[\mathrm{B}]_{\max} = [\mathrm{A}]_0 \dfrac{k_1}{k_2 - k_1}\left(1 - \dfrac{k_1}{k_2}\right)\left(\dfrac{k_1}{k_2}\right)^{\frac{k_1}{k_2 - k_1}} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{1 + \frac{k_1}{k_2 - k_1}} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{\frac{k_2}{k_2 - k_1}}.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Derivative & Tangent Definition',
            formulaTex: String.raw`\displaystyle f'(x) = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x) - f(x)}{\Delta x}`,
            conditionNote: String.raw`Differentiability at $x$ implies continuity at $x$, though the converse can fail`,
          },
          {
            name: 'Product, Quotient & Chain Rules',
            formulaTex: String.raw`\displaystyle \begin{aligned} (uv)' &= u'v + uv' \\ \left(\dfrac{u}{v}\right)' &= \dfrac{u'v - uv'}{v^2} \\ \bigl[f(g(x))\bigr]' &= f'(g(x))\,g'(x) \end{aligned}`,
            conditionNote: String.raw`Core algebraic rules for all elementary and physical composite functions`,
          },
          {
            name: 'Logarithmic & Implicit Differentiation',
            formulaTex: String.raw`\displaystyle \bigl(u^v\bigr)' = u^v\left(v'\ln u + v\dfrac{u'}{u}\right), \qquad \dfrac{dy}{dx} = -\dfrac{F_x}{F_y}`,
            conditionNote: String.raw`Requires $u(x) > 0$ for $u^v$, and $F_y \neq 0$ along level curves $F(x,y) = c$`,
          },
          {
            name: "L'Hôpital's Rule",
            formulaTex: String.raw`\displaystyle \lim_{x \to a}\dfrac{f(x)}{g(x)} = \lim_{x \to a}\dfrac{f'(x)}{g'(x)}`,
            conditionNote: String.raw`Valid only for $0/0$ or $\infty/\infty$ forms when the right-hand limit exists`,
          },
          {
            name: 'Second Derivative & Inflection Tests',
            formulaTex: String.raw`\displaystyle f'(x_0) = 0 \;\text{and}\; \begin{cases} f''(x_0) > 0 \implies \text{local min} \\ f''(x_0) < 0 \implies \text{local max} \end{cases}`,
            conditionNote: String.raw`Inflection points occur where $f''$ changes sign ($f'' = 0$ is necessary when $f''$ is continuous)`,
          },
        ],
        commonMistakes: [
          String.raw`Applying L'Hôpital's rule blindly when the ratio is not $0/0$ or $\infty/\infty$, or differentiating top and bottom together via the quotient rule instead of separately ($f'/g'$).`,
          String.raw`Applying the power rule $\dfrac{d}{dx}(x^n) = nx^{n-1}$ to $x^x$ or $a^x$: variable exponents require rewriting as $e^{v \ln u}$ or logarithmic differentiation.`,
          String.raw`Forgetting the inner factor $g'(x)$ in the chain rule, especially in implicit differentiation where $\dfrac{d}{dx}(y^3) = 3y^2 \dfrac{dy}{dx}$, not $3y^2$.`,
          String.raw`Assuming every point with $f''(x_0) = 0$ is an inflection point: $f(x) = x^4$ has $f''(0) = 0$ yet has a local minimum with no concavity change.`,
        ],
      },
      {
        id: '4-2',
        chapterNumber: 4,
        sectionCode: '4.2',
        title: 'Definite Integrals, the Fundamental Theorem, and Integration Techniques',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Reversible PV expansion work, heat-capacity enthalpy integrals, and Clausius entropy.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Integrating mixed second-order rate laws via partial fraction decomposition.',
          },
        ],
        learningObjectives: [
          String.raw`Connect Riemann sums to antiderivatives using both parts of the Fundamental Theorem of Calculus and Leibniz's rule for variable limits.`,
          String.raw`Evaluate integrals systematically using $u$-substitution, integration by parts (including tabular/cyclic integrals), trigonometric identities, and partial fractions.`,
          String.raw`Exploit even/odd symmetry and change-of-limits invariance to eliminate unnecessary algebra in symmetric physics integrals.`,
        ],
        overviewTex: String.raw`While differentiation extracts local rates of change, integration reconstructs cumulative physical totals, including reversible work $w = -\int P\,dV$, integrated kinetic rate laws, quantum expectation values $\langle x^2 \rangle$, and Fourier coefficients. The **Fundamental Theorem of Calculus (FTC)** connects these two operations, allowing us to compute definite integrals via antiderivatives. Systematic techniques such as $u$-substitution, integration by parts, trigonometric reduction, and partial fraction decomposition cover nearly all closed-form integrals encountered in physical chemistry.`,
        lectureBlocks: [
          {
            id: '4-2-ftc',
            heading: 'Riemann Sums, Fundamental Theorem of Calculus, and Leibniz Rule',
            bodyTex: String.raw`On a partition $a = x_0 < x_1 < \dots < x_N = b$ with $\Delta x_k = x_k - x_{k-1}$ and sample points $x_k^* \in [x_{k-1}, x_k]$, the definite integral is the limit of Riemann sums:
$$\int_a^b f(x)\,dx = \lim_{\max \Delta x_k \to 0} \sum_{k=1}^{N} f(x_k^*)\,\Delta x_k.$$
The **Fundamental Theorem of Calculus (FTC)** binds differentiation and integration as inverse operations for continuous $f$:
\begin{align*}
\text{FTC I (Accumulation):} \qquad \dfrac{d}{dx}\int_a^x f(t)\,dt &= f(x), \\
\text{FTC II (Evaluation):} \qquad \int_a^b f(x)\,dx &= F(b) - F(a) \qquad \text{whenever } F'(x) = f(x).
\end{align*}
Combining FTC I with the chain rule produces **Leibniz's Rule for variable limits** (for smooth $u(x), v(x)$ and continuous $f$):
$$\dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x).$$`,
          },
          {
            id: '4-2-techniques',
            heading: 'Core Integration Toolkit: Substitution, IBP, Trig & Partial Fractions',
            bodyTex: String.raw`Four systematic methods cover nearly all closed-form integrals in physical science:
\begin{enumerate}
  \item \textbf{$u$-Substitution (Reverse Chain Rule):} Setting $u = g(x)$ gives $du = g'(x)\,dx$, and for definite integrals the limits transform cleanly via $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$.
  \item \textbf{Integration by Parts (Reverse Product Rule):} $\int u\,dv = uv - \int v\,du$ (or $[uv]_a^b - \int_a^b v\,du$). Repeated IBP handles $x^n e^{ax}$, $x^n \sin(ax)$, and cyclic $e^{ax}\cos(bx)$ forms.
  \item \textbf{Trigonometric Reduction & Substitutions:} Even powers like $\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$ and $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$ collapse via half-angle identities; radicals $\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, and $\sqrt{x^2 - a^2}$ rationalize via $x = a\sin\theta$, $a\tan\theta$, and $a\sec\theta$, respectively.
  \item \textbf{Partial Fractions:} Every proper rational function $P(x)/Q(x)$ ($\deg P < \deg Q$) splits into linear $\dfrac{A}{(x-r)^k}$ and irreducible quadratic $\dfrac{Bx + C}{(x^2 + px + q)^m}$ terms, turning rate-law and propagator integrals into logarithms and $\arctan$.
\end{enumerate}`,
          },
          {
            id: '4-2-symmetry',
            heading: 'Parity Symmetry on $[-a, a]$ & Mean Value Intuition',
            bodyTex: String.raw`Before computing an integral on a symmetric domain $[-a, a]$, inspect parity:
$$\int_{-a}^{a} f(x)\,dx = \begin{cases} 0 & \text{if } f(-x) = -f(x) \text{ (odd)}, \\ 2\displaystyle\int_0^a f(x)\,dx & \text{if } f(-x) = f(x) \text{ (even)}. \end{cases}$$
In quantum mechanics, parity immediately forces expectation values such as $\langle x \rangle = \int_{-a}^a x |\psi(x)|^2\,dx = 0$ for symmetric wavefunctions, and zeroes half of all transition dipole matrix elements by selection rules without computing a single antiderivative.`,
          },
        ],
        visualId: 'calculus-riemann-ftc',
        workedExamples: [
          {
            id: 'ex-4-2-1',
            number: 'Example 4.2.1',
            title: 'Particle-in-a-Box Position Variance Integral',
            promptTex: String.raw`For the ground state $\psi_1(x) = \sqrt{\dfrac{2}{L}}\sin\left(\dfrac{\pi x}{L}\right)$ of a particle in a 1D box $[0, L]$, evaluate
$$\langle x^2 \rangle = \dfrac{2}{L}\int_0^L x^2 \sin^2\left(\dfrac{\pi x}{L}\right)\,dx$$
using the half-angle identity and integration by parts.`,
            stepsNote: String.raw`Lower $\sin^2(\pi x/L)$ first, then apply IBP twice to $x^2 \cos(2\pi x/L)$.`,
            solutionTex: String.raw`\textbf{Step 1: Apply $\sin^2\theta = \dfrac{1}{2}(1 - \cos 2\theta)$.}
$$\langle x^2 \rangle = \dfrac{1}{L}\int_0^L x^2\left[1 - \cos\left(\dfrac{2\pi x}{L}\right)\right]dx = \dfrac{1}{L}\left(\dfrac{L^3}{3} - \int_0^L x^2\cos\left(\dfrac{2\pi x}{L}\right)dx\right).$$

\textbf{Step 2: Integrate $I = \int_0^L x^2\cos\left(\dfrac{2\pi x}{L}\right)dx$ by parts twice.}
First IBP ($u = x^2$, $dv = \cos\left(\dfrac{2\pi x}{L}\right)dx$):
$$I = \left[x^2 \dfrac{L}{2\pi}\sin\left(\dfrac{2\pi x}{L}\right)\right]_0^L - \dfrac{L}{\pi}\int_0^L x\sin\left(\dfrac{2\pi x}{L}\right)dx = 0 - \dfrac{L}{\pi}\int_0^L x\sin\left(\dfrac{2\pi x}{L}\right)dx.$$
Second IBP ($u = x$, $dv = \sin\left(\dfrac{2\pi x}{L}\right)dx$):
\begin{align*}
I &= -\dfrac{L}{\pi}\left(\left[-x\dfrac{L}{2\pi}\cos\left(\dfrac{2\pi x}{L}\right)\right]_0^L + \dfrac{L}{2\pi}\int_0^L \cos\left(\dfrac{2\pi x}{L}\right)dx\right) \\
  &= -\dfrac{L}{\pi}\left(-\dfrac{L^2}{2\pi} + 0\right) = \dfrac{L^3}{2\pi^2}.
\end{align*}

\textbf{Step 3: Combine results.}
$$\langle x^2 \rangle = \dfrac{1}{L}\left(\dfrac{L^3}{3} - \dfrac{L^3}{2\pi^2}\right) = L^2\left(\dfrac{1}{3} - \dfrac{1}{2\pi^2}\right).$$`,
          },
          {
            id: 'ex-4-2-2',
            number: 'Example 4.2.2',
            title: 'Mixed Second-Order Chemical Kinetics via Partial Fractions',
            promptTex: String.raw`For the bimolecular reaction $\mathrm{A} + \mathrm{B} \to \mathrm{Products}$ with initial concentrations $a = [\mathrm{A}]_0 \neq b = [\mathrm{B}]_0$, the reacted extent $x(t)$ satisfies
$$\int_0^x \dfrac{d\xi}{(a - \xi)(b - \xi)} = k t \qquad \bigl(0 \le x < \min(a, b)\bigr).$$
Evaluate the integral using partial fractions to obtain the integrated second-order rate law.`,
            solutionTex: String.raw`\textbf{Step 1: Decompose the integrand into partial fractions.}
Write
$$\dfrac{1}{(a - \xi)(b - \xi)} = \dfrac{A}{a - \xi} + \dfrac{B}{b - \xi}.$$
Clearing denominators gives $1 = A(b - \xi) + B(a - \xi)$. Setting $\xi = a$ yields $A = \dfrac{1}{b - a}$; setting $\xi = b$ yields $B = \dfrac{1}{a - b} = -\dfrac{1}{b - a}$.

\textbf{Step 2: Integrate from $0$ to $x$.}
\begin{align*}
k t &= \dfrac{1}{b - a}\int_0^x \left(\dfrac{1}{a - \xi} - \dfrac{1}{b - \xi}\right)d\xi \\
    &= \dfrac{1}{b - a}\Bigl[-\ln(a - \xi) + \ln(b - \xi)\Bigr]_0^x \\
    &= \dfrac{1}{b - a}\left[\ln\left(\dfrac{b - x}{a - x}\right) - \ln\left(\dfrac{b}{a}\right)\right] \\
    &= \dfrac{1}{b - a}\ln\left(\dfrac{a(b - x)}{b(a - x)}\right) = \dfrac{1}{[\mathrm{B}]_0 - [\mathrm{A}]_0}\ln\left(\dfrac{[\mathrm{A}]_0 [\mathrm{B}](t)}{[\mathrm{B}]_0 [\mathrm{A}](t)}\right).
\end{align*}`,
          },
          {
            id: 'ex-4-2-3',
            number: 'Example 4.2.3',
            title: 'Differentiating an Integral with Variable Limits (Leibniz Rule)',
            promptTex: String.raw`Let $G(x) = \displaystyle\int_x^{x^2} \dfrac{\sin t}{t}\,dt$ for $x > 0$ (where the integrand extends continuously to $1$ at $t = 0$). Compute $G'(x)$ without finding an elementary antiderivative for $\dfrac{\sin t}{t}$.`,
            solutionTex: String.raw`Identify $f(t) = \dfrac{\sin t}{t}$, lower limit $u(x) = x$ ($u'(x) = 1$), and upper limit $v(x) = x^2$ ($v'(x) = 2x$). By Leibniz's variable-limit formula:
\begin{align*}
G'(x) &= f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x) \\
      &= \dfrac{\sin(x^2)}{x^2}\cdot(2x) - \dfrac{\sin x}{x}\cdot(1) \\
      &= \dfrac{2\sin(x^2) - \sin x}{x}.
\end{align*}
Notice that even though $\operatorname{Si}(x) = \int_0^x \frac{\sin t}{t}\,dt$ is non-elementary, its derivative is completely elementary.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-2-1',
            number: '4.2.1',
            title: 'Trigonometric Powers & Parity Symmetry Shortcut',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate both definite integrals:
(a) $\displaystyle\int_0^{\pi/2} \sin^3\theta \cos^2\theta\,d\theta$;
(b) $\displaystyle\int_{-a}^{a} x^3 \cos(x^2)\,dx$ ($a > 0$).`,
            hintTex: String.raw`In (a), peel off one $\sin\theta\,d\theta$ and set $u = \cos\theta$. In (b), check whether the integrand is even or odd.`,
            solutionTex: String.raw`\textbf{Part (a):} Rewrite $\sin^2\theta = 1 - \cos^2\theta$ and substitute $u = \cos\theta$, $du = -\sin\theta\,d\theta$ (mapping $\theta = 0 \mapsto u = 1$ and $\theta = \pi/2 \mapsto u = 0$):
$$\int_0^{\pi/2} (1 - \cos^2\theta)\cos^2\theta\sin\theta\,d\theta = \int_1^0 (1 - u^2)u^2(-du) = \int_0^1 (u^2 - u^4)\,du = \dfrac{1}{3} - \dfrac{1}{5} = \dfrac{2}{15}.$$

\textbf{Part (b):} Let $f(x) = x^3 \cos(x^2)$. Since $f(-x) = (-x)^3\cos((-x)^2) = -x^3\cos(x^2) = -f(x)$, $f$ is continuous and odd on $[-a, a]$, so:
$$\int_{-a}^{a} x^3\cos(x^2)\,dx = 0.$$`,
          },
          {
            id: 'prob-4-2-2',
            number: '4.2.2',
            title: 'Trigonometric Substitution for Coulomb / Biot–Savart Radicals',
            difficulty: 'Standard',
            promptTex: String.raw`For $a > 0$, evaluate
$$I = \int_0^{a/2} \dfrac{dx}{(a^2 - x^2)^{3/2}}.$$`,
            hintTex: String.raw`Use $x = a\sin\theta$, transforming the limits from $x \in [0, a/2]$ to $\theta \in [0, \pi/6]$.`,
            solutionTex: String.raw`Set $x = a\sin\theta$, so $dx = a\cos\theta\,d\theta$ and $(a^2 - x^2)^{3/2} = (a^2\cos^2\theta)^{3/2} = a^3\cos^3\theta$ on $[0, \pi/6]$ (where $\cos\theta > 0$):
$$I = \int_0^{\pi/6} \dfrac{a\cos\theta\,d\theta}{a^3\cos^3\theta} = \dfrac{1}{a^2}\int_0^{\pi/6} \sec^2\theta\,d\theta = \dfrac{1}{a^2}\Bigl[\tan\theta\Bigr]_0^{\pi/6} = \dfrac{1}{a^2\sqrt{3}}.$$`,
          },
          {
            id: 'prob-4-2-3',
            number: '4.2.3',
            title: 'Cyclic Integration by Parts (Damped Cosine / Laplace Kernel)',
            difficulty: 'Standard',
            promptTex: String.raw`For constants $\alpha > 0$ and $\omega \neq 0$, find the antiderivative
$$I(x) = \int e^{-\alpha x}\cos(\omega x)\,dx,$$
and use it to compute $\displaystyle\int_0^L e^{-\alpha x}\cos(\omega x)\,dx$ and its $L \to \infty$ limit.`,
            hintTex: String.raw`Integrate by parts twice with $u = \cos(\omega x)$ then $u = \sin(\omega x)$ until $I(x)$ reappears on the right-hand side.`,
            solutionTex: String.raw`First IBP ($u = \cos(\omega x)$, $dv = e^{-\alpha x}dx \implies v = -\dfrac{1}{\alpha}e^{-\alpha x}$):
$$I(x) = -\dfrac{1}{\alpha}e^{-\alpha x}\cos(\omega x) - \dfrac{\omega}{\alpha}\int e^{-\alpha x}\sin(\omega x)\,dx.$$
Second IBP on the remaining integral ($u = \sin(\omega x)$, $dv = e^{-\alpha x}dx$):
\begin{align*}
I(x) &= -\dfrac{1}{\alpha}e^{-\alpha x}\cos(\omega x) - \dfrac{\omega}{\alpha}\left(-\dfrac{1}{\alpha}e^{-\alpha x}\sin(\omega x) + \dfrac{\omega}{\alpha}\int e^{-\alpha x}\cos(\omega x)\,dx\right) \\
     &= \dfrac{e^{-\alpha x}}{\alpha^2}\bigl(\omega\sin(\omega x) - \alpha\cos(\omega x)\bigr) - \dfrac{\omega^2}{\alpha^2}I(x).
\end{align*}
Solving for $I(x)$ gives $\left(1 + \dfrac{\omega^2}{\alpha^2}\right)I(x)$, hence:
$$I(x) = \dfrac{e^{-\alpha x}\bigl(\omega\sin(\omega x) - \alpha\cos(\omega x)\bigr)}{\alpha^2 + \omega^2} + C.$$
Evaluating from $0$ to $L$ gives:
$$\int_0^L e^{-\alpha x}\cos(\omega x)\,dx = \dfrac{\alpha}{\alpha^2 + \omega^2} + \dfrac{e^{-\alpha L}\bigl(\omega\sin(\omega L) - \alpha\cos(\omega L)\bigr)}{\alpha^2 + \omega^2} \xrightarrow{L \to \infty} \dfrac{\alpha}{\alpha^2 + \omega^2}.$$`,
          },
          {
            id: 'prob-4-2-4',
            number: '4.2.4',
            title: 'Isothermal Reversible Work of a van der Waals Gas',
            difficulty: 'Derivation',
            promptTex: String.raw`A van der Waals gas satisfies $P(V) = \dfrac{nRT}{V - nb} - \dfrac{a n^2}{V^2}$ at constant temperature $T$. Compute the reversible expansion work $w_{\mathrm{rev}} = -\displaystyle\int_{V_1}^{V_2} P(V)\,dV$ from volume $V_1 > nb$ to $V_2 > nb$, and verify that $a = b = 0$ reproduces the ideal-gas work formula.`,
            solutionTex: String.raw`Integrate term-by-term with respect to $V$:
\begin{align*}
w_{\mathrm{rev}} &= -\int_{V_1}^{V_2} \left(\dfrac{nRT}{V - nb} - \dfrac{a n^2}{V^2}\right)dV \\
                 &= -nRT\Bigl[\ln(V - nb)\Bigr]_{V_1}^{V_2} + a n^2\left[-\dfrac{1}{V}\right]_{V_1}^{V_2} \\
                 &= -nRT\ln\left(\dfrac{V_2 - nb}{V_1 - nb}\right) + a n^2\left(\dfrac{1}{V_1} - \dfrac{1}{V_2}\right).
\end{align*}
Setting $a = 0$ and $b = 0$ leaves $w_{\mathrm{rev}}^{\mathrm{ideal}} = -nRT\ln(V_2/V_1)$, confirming the ideal-gas limit.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Fundamental Theorem of Calculus',
            formulaTex: String.raw`\displaystyle \dfrac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \int_a^b f(x)\,dx = F(b) - F(a)`,
            conditionNote: String.raw`Holds for continuous $f$ on $[a, b]$ with $F' = f$`,
          },
          {
            name: 'Leibniz Variable-Limit Differentiation',
            formulaTex: String.raw`\displaystyle \dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x)`,
            conditionNote: String.raw`Essential for parametric and Green's-function derivatives`,
          },
          {
            name: 'Integration by Parts',
            formulaTex: String.raw`\displaystyle \int_a^b u\,dv = \Bigl[uv\Bigr]_a^b - \int_a^b v\,du`,
            conditionNote: String.raw`Also underpins variational Euler–Lagrange and Sturm–Liouville adjoints`,
          },
          {
            name: 'Half-Angle & Trigonometric Substitutions',
            formulaTex: String.raw`\displaystyle \sin^2\theta = \dfrac{1 - \cos 2\theta}{2}, \qquad \cos^2\theta = \dfrac{1 + \cos 2\theta}{2}`,
            conditionNote: String.raw`Pair with $x = a\sin\theta$, $a\tan\theta$, $a\sec\theta$ for quadratic radicals`,
          },
          {
            name: String.raw`Parity Symmetry on $[-a, a]$`,
            formulaTex: String.raw`\displaystyle \int_{-a}^{a} f_{\mathrm{odd}}(x)\,dx = 0, \qquad \int_{-a}^{a} f_{\mathrm{even}}(x)\,dx = 2\int_0^a f_{\mathrm{even}}(x)\,dx`,
            conditionNote: String.raw`Applies only when limits are strictly symmetric about $0$ and $f$ is integrable`,
          },
        ],
        commonMistakes: [
          String.raw`Changing variables $u = g(x)$ while leaving the old $x$-limits on the integral, or forgetting to convert $dx$ via $du = g'(x)\,dx$.`,
          String.raw`Integrating $\int (1/x)\,dx = \ln x$ without absolute value $\ln|x|$ when $x < 0$, or forgetting $+C$ on indefinite integrals inside ODEs.`,
          String.raw`Dropping the boundary term $[uv]_a^b$ in definite integration by parts, or misapplying even/odd parity on asymmetric intervals such as $[0, L]$.`,
          String.raw`Attempting partial fractions before performing polynomial long division when $\deg P \ge \deg Q$.`,
        ],
      },
      {
        id: '4-3',
        chapterNumber: 4,
        sectionCode: '4.3',
        title: 'Improper Integrals, Numerical Quadrature, and Physical Applications',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '1-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Normalizing radial hydrogenic wavefunctions over [0, infinity) and computing <r>.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: 'Comparing continuous normalization and discrete numerical quadrature.',
          },
        ],
        learningObjectives: [
          String.raw`Define and test Type I (infinite interval) and Type II (unbounded integrand) improper integrals using limit definitions, $p$-integrals, and comparison tests.`,
          String.raw`Evaluate Gaussian moments $\int_{-\infty}^\infty x^{2n}e^{-\alpha x^2}\,dx$ and radial Gamma integrals $\int_0^\infty r^n e^{-cr}\,dr$ via differentiation with respect to a parameter.`,
          String.raw`Approximate non-elementary definite integrals using the Trapezoidal and Simpson's $1/3$ quadrature rules and compute physical arc lengths and average values.`,
        ],
        overviewTex: String.raw`Quantum orbitals extend to $r \to \infty$, Maxwell–Boltzmann speeds range over $[0, \infty)$, and real spectra require integrating experimental data or non-elementary functions such as $e^{-x^2}$. Section 4.3 bridges exact calculus with physical normalization and numerical computation: classifying improper integrals by rigorous limits, evaluating Gaussian and radial integrals via parameter differentiation, and approximating definite integrals with Newton–Cotes quadrature rules for arc lengths and physical averages.`,
        lectureBlocks: [
          {
            id: '4-3-improper',
            heading: 'Type I & Type II Improper Integrals and $p$-Integral Benchmarks',
            bodyTex: String.raw`An integral is **improper** if either an integration limit is infinite (**Type I**) or the integrand blows up at a point $c \in [a, b]$ (**Type II**). Both must be evaluated as limits of proper definite integrals:
$$\int_a^\infty f(x)\,dx = \lim_{B \to \infty}\int_a^B f(x)\,dx, \qquad \int_a^b f(x)\,dx = \lim_{t \to b^-}\int_a^t f(x)\,dx \quad (\text{singularity at } b).$$
For doubly infinite integrals $\int_{-\infty}^\infty f(x)\,dx$ or interior singularities at $c \in (a, b)$, split the integral into two pieces; **both** one-sided limits must converge independently for the integral to converge.
The fundamental $p$-integral benchmarks (mirroring the $p$-series in § 1.2) are:
$$\int_1^\infty \dfrac{dx}{x^p}\;\text{converges} \iff p > 1, \qquad\qquad \int_0^1 \dfrac{dx}{x^p}\;\text{converges} \iff p < 1.$$
Note the opposite thresholds: large-$x$ tails need fast decay ($p > 1$), whereas near-$0$ singularities allow integrable spikes ($p < 1$). By the **Comparison Test**, if $0 \le f(x) \le g(x)$ and $\int g$ converges, then $\int f$ converges; if $\int f$ diverges, then $\int g$ diverges.`,
          },
          {
            id: '4-3-gaussian',
            heading: 'The Gaussian Integral, Radial Gamma Formula & Parameter Differentiation',
            bodyTex: String.raw`Although $e^{-\alpha x^2}$ ($\alpha > 0$) has no elementary antiderivative, its improper integral over $(-\infty, \infty)$ evaluates exactly by squaring and switching to polar coordinates ($x^2 + y^2 = r^2$, $dx\,dy = r\,dr\,d\theta$):
$$I_0(\alpha)^2 = \left(\int_{-\infty}^\infty e^{-\alpha x^2}\,dx\right)^2 = \int_0^{2\pi}\int_0^\infty e^{-\alpha r^2}\,r\,dr\,d\theta = 2\pi\left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha} \implies \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}.$$
Notice how **differentiating with respect to $\alpha$** generates all even Gaussian moments effortlessly ($\frac{d}{d\alpha}e^{-\alpha x^2} = -x^2 e^{-\alpha x^2}$):
$$\int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx = -\dfrac{d}{d\alpha}\left(\sqrt{\dfrac{\pi}{\alpha}}\right) = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}}, \qquad \int_{-\infty}^\infty x^4 e^{-\alpha x^2}\,dx = \dfrac{3}{4}\sqrt{\dfrac{\pi}{\alpha^5}}.$$
Similarly, applying repeated IBP (or differentiating $\int_0^\infty e^{-cr}\,dr = \dfrac{1}{c}$ with respect to $c > 0$) gives the radial Slater/hydrogenic integral for integer $n \ge 0$:
$$\int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}.$$`,
          },
          {
            id: '4-3-quadrature',
            heading: 'Numerical Quadrature, Arc Length, and Physical Averages',
            bodyTex: String.raw`When $f(x)$ lacks a closed antiderivative or comes from discrete spectroscopy data on $[a, b]$ with $N$ uniform steps of width $h = \dfrac{b - a}{N}$ at nodes $x_k = a + kh$, two classical Newton–Cotes rules apply:
\begin{align*}
\text{Trapezoidal Rule } \bigl(O(h^2)\bigr): \qquad T_N &= \dfrac{h}{2}\Bigl[f(x_0) + 2f(x_1) + 2f(x_2) + \dots + 2f(x_{N-1}) + f(x_N)\Bigr], \\
\text{Simpson's } \tfrac{1}{3} \text{ Rule } \bigl(O(h^4),\; N \text{ even}\bigr): \qquad S_N &= \dfrac{h}{3}\Bigl[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \dots + 4f(x_{N-1}) + f(x_N)\Bigr].
\end{align*}
Finally, two continuous geometric applications of $\int_a^b$ appear throughout mechanics and statistical data analysis: the **average value** $\bar{f} = \dfrac{1}{b-a}\int_a^b f(x)\,dx$, and the **arc length** of a smooth curve $y = f(x)$:
$$s = \int_a^b \sqrt{1 + \bigl[f'(x)\bigr]^2}\,dx.$$`,
          },
        ],
        visualId: 'calculus-improper-gaussian',
        workedExamples: [
          {
            id: 'ex-4-3-1',
            number: 'Example 4.3.1',
            title: String.raw`Hydrogen $1s$ Orbital Normalization and Mean Radius`,
            promptTex: String.raw`The trial ground-state hydrogen wavefunction has radial dependence $\psi_{1s}(r) = N e^{-r/a_0}$ ($a_0 > 0$). Using the spherical shell volume element $4\pi r^2\,dr$, find the normalization constant $N > 0$ from $\displaystyle\int_0^\infty 4\pi r^2 |\psi_{1s}(r)|^2\,dr = 1$, and compute the expectation value $\langle r \rangle = \displaystyle\int_0^\infty 4\pi r^3 |\psi_{1s}(r)|^2\,dr$.`,
            stepsNote: String.raw`Apply the radial integral identity $\int_0^\infty r^n e^{-cr}\,dr = n!/c^{n+1}$ with $c = 2/a_0$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize the wavefunction.}
With $c = \dfrac{2}{a_0}$ and $n = 2$:
$$1 = 4\pi N^2 \int_0^\infty r^2 e^{-2r/a_0}\,dr = 4\pi N^2 \cdot \dfrac{2!}{(2/a_0)^3} = 4\pi N^2 \cdot \dfrac{2 a_0^3}{8} = \pi a_0^3 N^2.$$
Taking the positive root gives:
$$N = \dfrac{1}{\sqrt{\pi a_0^3}} \implies \psi_{1s}(r) = \dfrac{1}{\sqrt{\pi a_0^3}}\,e^{-r/a_0}.$$

\textbf{Step 2: Compute $\langle r \rangle$ ($n = 3$).}
$$\langle r \rangle = 4\pi N^2 \int_0^\infty r^3 e^{-2r/a_0}\,dr = \dfrac{4}{a_0^3}\cdot\dfrac{3!}{(2/a_0)^4} = \dfrac{4}{a_0^3}\cdot\dfrac{6 a_0^4}{16} = \dfrac{3}{2}a_0.$$
Because the radial density peaks at $r_{\mathrm{mp}} = a_0$ yet has an asymmetric exponential tail, the mean radius $\dfrac{3}{2}a_0$ exceeds the Bohr radius.`,
          },
          {
            id: 'ex-4-3-2',
            number: 'Example 4.3.2',
            title: 'Type II Improper Integrals: Direct Limit vs. Comparison Test',
            promptTex: String.raw`Determine whether each improper integral converges or diverges, and evaluate if convergent:
(a) $\displaystyle\int_0^1 \dfrac{dx}{\sqrt{x}}$;
(b) $\displaystyle\int_0^1 \dfrac{dx}{x(1 + x)}$.`,
            solutionTex: String.raw`\textbf{Part (a): Convergent Type II integral ($p = 1/2 < 1$).}
The integrand diverges at $x = 0$, so replace $0$ by $t \to 0^+$:
$$\int_0^1 x^{-1/2}\,dx = \lim_{t \to 0^+} \Bigl[2x^{1/2}\Bigr]_t^1 = \lim_{t \to 0^+}\left(2 - 2\sqrt{t}\right) = 2.$$

\textbf{Part (b): Divergent Type II integral via Comparison Test.}
On $(0, 1]$, we have $1 + x \le 2$, so
$$\dfrac{1}{x(1 + x)} \ge \dfrac{1}{2x} > 0.$$
Since $\displaystyle\int_0^1 \dfrac{dx}{2x} = \lim_{t \to 0^+}\dfrac{1}{2}(-\ln t) = +\infty$, by the Comparison Test $\displaystyle\int_0^1 \dfrac{dx}{x(1+x)}$ **diverges** to $+\infty$.`,
          },
          {
            id: 'ex-4-3-3',
            number: 'Example 4.3.3',
            title: 'Maxwell–Boltzmann Mean Squared Molecular Speed',
            promptTex: String.raw`The 3D Maxwell–Boltzmann speed distribution for molecules of mass $m$ at temperature $T$ is
$$f(v) = 4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-\alpha v^2}, \qquad \alpha = \dfrac{m}{2k_B T}.$$
Using parametric Gaussian differentiation, verify $\displaystyle\int_0^\infty f(v)\,dv = 1$ and compute $\langle v^2 \rangle = \displaystyle\int_0^\infty v^2 f(v)\,dv$ and $v_{\mathrm{rms}} = \sqrt{\langle v^2 \rangle}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the even half-line Gaussian integrals.}
Because $v^{2k}e^{-\alpha v^2}$ is even, half-line integrals equal half of the full-line values:
\begin{align*}
J_2(\alpha) &= \int_0^\infty v^2 e^{-\alpha v^2}\,dv = \dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}}, \\
J_4(\alpha) &= -\dfrac{dJ_2}{d\alpha} = \dfrac{3}{8}\sqrt{\dfrac{\pi}{\alpha^5}}.
\end{align*}

\textbf{Step 2: Verify normalization.}
Notice $4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2} = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2} = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}$, so:
$$\int_0^\infty f(v)\,dv = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}\cdot \dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}} = 1.$$

\textbf{Step 3: Compute $\langle v^2 \rangle$ and $v_{\mathrm{rms}}$.}
$$\langle v^2 \rangle = \dfrac{J_4(\alpha)}{J_2(\alpha)} = \dfrac{\dfrac{3}{8}\sqrt{\dfrac{\pi}{\alpha^5}}}{\dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}}} = \dfrac{3}{2\alpha} = \dfrac{3 k_B T}{m}.$$
Hence $v_{\mathrm{rms}} = \sqrt{\dfrac{3 k_B T}{m}}$ and the mean translational kinetic energy is $\langle E_{\mathrm{kin}} \rangle = \dfrac{1}{2}m\langle v^2 \rangle = \dfrac{3}{2}k_B T$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-3-1',
            number: '4.3.1',
            title: 'Type I & Type II Convergence Classification',
            difficulty: 'Foundational',
            promptTex: String.raw`Determine whether each improper integral converges or diverges, and find its exact value if convergent:
(a) $\displaystyle\int_1^\infty x^{-3/2}\,dx$;
(b) $\displaystyle\int_0^4 (4 - x)^{-2/3}\,dx$;
(c) $\displaystyle\int_2^\infty \dfrac{dx}{x\ln x}$.`,
            hintTex: String.raw`In (b), take the limit at the upper endpoint $x \to 4^-$. In (c), substitute $u = \ln x$.`,
            solutionTex: String.raw`\textbf{Part (a):} Converges ($p = 3/2 > 1$):
$$\lim_{B \to \infty}\int_1^B x^{-3/2}\,dx = \lim_{B \to \infty}\Bigl[-2x^{-1/2}\Bigr]_1^B = 0 - (-2) = 2.$$

\textbf{Part (b):} Singularity at $x = 4$ ($p = 2/3 < 1$):
$$\lim_{t \to 4^-}\int_0^t (4 - x)^{-2/3}\,dx = \lim_{t \to 4^-}\Bigl[-3(4 - x)^{1/3}\Bigr]_0^t = 0 - (-3 \cdot 4^{1/3}) = 3\cdot 4^{1/3}.$$

\textbf{Part (c):} Set $u = \ln x$, $du = \dfrac{dx}{x}$:
$$\lim_{B \to \infty}\int_2^B \dfrac{dx}{x\ln x} = \lim_{B \to \infty}\Bigl[\ln(\ln B) - \ln(\ln 2)\Bigr] = +\infty \qquad (\text{diverges}).$$`,
          },
          {
            id: 'prob-4-3-2',
            number: '4.3.2',
            title: 'Quantum Harmonic Oscillator Ground-State Normalization & Variance',
            difficulty: 'Standard',
            promptTex: String.raw`The ground-state wavefunction of a 1D quantum harmonic oscillator is $\psi_0(x) = A e^{-\alpha x^2/2}$ ($\alpha = m\omega/\hbar > 0$). Find the normalization constant $A > 0$ from $\displaystyle\int_{-\infty}^\infty |\psi_0(x)|^2\,dx = 1$, and compute the position variance $\langle x^2 \rangle = \displaystyle\int_{-\infty}^\infty x^2|\psi_0(x)|^2\,dx$.`,
            hintTex: String.raw`Note that $|\psi_0(x)|^2 = A^2 e^{-\alpha x^2}$ has exponent $-\alpha x^2$ (not $-\alpha x^2/2$).`,
            solutionTex: String.raw`Integrating $|\psi_0(x)|^2 = A^2 e^{-\alpha x^2}$ over $(-\infty, \infty)$:
$$1 = A^2 \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = A^2 \sqrt{\dfrac{\pi}{\alpha}} \implies A = \left(\dfrac{\alpha}{\pi}\right)^{1/4}.$$
Using the Gaussian second-moment formula:
$$\langle x^2 \rangle = A^2 \int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\alpha}{\pi}}\cdot\dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}} = \dfrac{1}{2\alpha} = \dfrac{\hbar}{2m\omega}.$$`,
          },
          {
            id: 'prob-4-3-3',
            number: '4.3.3',
            title: "Numerical Gaussian Integral via Simpson's 1/3 Rule",
            difficulty: 'Standard',
            promptTex: String.raw`Use Simpson's $1/3$ rule with $N = 4$ subintervals ($h = 0.5$) to approximate the non-elementary error-function integral
$$I = \int_0^2 e^{-x^2}\,dx,$$
rounding intermediate evaluations to five decimal places (compare with the true value $\approx 0.88208$).`,
            hintTex: String.raw`Evaluate $f(x) = e^{-x^2}$ at $x \in \{0, 0.5, 1.0, 1.5, 2.0\}$ and apply weights $1, 4, 2, 4, 1$.`,
            solutionTex: String.raw`The node values are:
\begin{align*}
f(0) &= 1, & f(0.5) &= e^{-0.25} \approx 0.77880, & f(1) &= e^{-1} \approx 0.36788, \\
f(1.5) &= e^{-2.25} \approx 0.10540, & f(2) &= e^{-4} \approx 0.01832.
\end{align*}
Applying $S_4 = \dfrac{h}{3}[f_0 + 4f_1 + 2f_2 + 4f_3 + f_4]$ with $h = 0.5$:
\begin{align*}
S_4 &= \dfrac{0.5}{3}\Bigl[1 + 4(0.77880) + 2(0.36788) + 4(0.10540) + 0.01832\Bigr] \\
    &= \dfrac{1}{6}(5.29088) \approx 0.88181,
\end{align*}
within $2.7 \times 10^{-4}$ of the exact value using only $5$ function evaluations.`,
          },
          {
            id: 'prob-4-3-4',
            number: '4.3.4',
            title: String.raw`Divergence vs. Cauchy Principal Value on $(-\infty, +\infty)$`,
            difficulty: 'Derivation',
            promptTex: String.raw`Explain carefully why $\displaystyle\int_{-\infty}^\infty \dfrac{x}{1 + x^2}\,dx$ **diverges**, even though the symmetric limit $\lim_{B \to \infty}\displaystyle\int_{-B}^B \dfrac{x}{1 + x^2}\,dx$ equals $0$.`,
            solutionTex: String.raw`By definition, an improper integral over $(-\infty, \infty)$ converges if and only if **both** half-line integrals $\int_{-\infty}^0$ and $\int_0^\infty$ converge independently. Splitting at $0$:
$$\int_0^\infty \dfrac{x}{1+x^2}\,dx = \lim_{B \to \infty}\left[\dfrac{1}{2}\ln(1 + x^2)\right]_0^B = \lim_{B \to \infty}\dfrac{1}{2}\ln(1 + B^2) = +\infty,$$
and similarly $\int_{-\infty}^0 \dfrac{x}{1+x^2}\,dx = -\infty$. Because neither tail converges to a finite number, the integral **diverges** ($\infty - \infty$ is indeterminate). The symmetric limit $\lim_{B \to \infty}\int_{-B}^B f(x)\,dx = 0$ is only the **Cauchy Principal Value**, which relies on cancelling opposite infinite tails.`,
          },
        ],
        formulaSheet: [
          {
            name: String.raw`$p$-Integral Convergence Thresholds`,
            formulaTex: String.raw`\displaystyle \int_1^\infty x^{-p}\,dx < \infty \iff p > 1, \qquad \int_0^1 x^{-p}\,dx < \infty \iff p < 1`,
            conditionNote: String.raw`Borderline $p = 1$ ($1/x$) diverges logarithmically at both $0$ and $\infty$`,
          },
          {
            name: 'Gaussian Integrals & Even Moments',
            formulaTex: String.raw`\displaystyle \begin{aligned} \int_{-\infty}^\infty e^{-\alpha x^2}\,dx &= \sqrt{\dfrac{\pi}{\alpha}} \\ \int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx &= \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}} \end{aligned}`,
            conditionNote: String.raw`Valid for $\operatorname{Re}(\alpha) > 0$; half-line integrals $[0, \infty)$ carry an extra factor $1/2$`,
          },
          {
            name: 'Radial Exponential / Gamma Integral',
            formulaTex: String.raw`\displaystyle \int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}`,
            conditionNote: String.raw`Valid for integer $n \ge 0$ and $c > 0$; generalizes to $\Gamma(n+1)/c^{n+1}$`,
          },
          {
            name: "Trapezoidal & Simpson's 1/3 Rules",
            formulaTex: String.raw`\displaystyle S_N = \dfrac{h}{3}\bigl(f_0 + 4f_1 + 2f_2 + \dots + 4f_{N-1} + f_N\bigr)`,
            conditionNote: String.raw`Simpson requires even $N$, has $O(h^4)$ error, and integrates cubics exactly`,
          },
          {
            name: 'Curve Arc Length & Average Value',
            formulaTex: String.raw`\displaystyle s = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx, \qquad \bar{f} = \dfrac{1}{b - a}\int_a^b f(x)\,dx`,
            conditionNote: String.raw`Requires $f'$ continuous on $[a, b]$ for smooth arc length`,
          },
        ],
        commonMistakes: [
          String.raw`Cancelling infinite tails via $\lim_{B \to \infty}\int_{-B}^B f(x)\,dx$ and declaring convergence when $\int_0^\infty f(x)\,dx$ and $\int_{-\infty}^0 f(x)\,dx$ diverge individually.`,
          String.raw`Evaluating an integral across an interior singularity (such as $\int_{-1}^1 x^{-2}\,dx = [-x^{-1}]_{-1}^1 = -2$) without noticing the positive integrand blows up at $x = 0$.`,
          String.raw`Reversing the $p$-integral rule: $\int_0^1 x^{-1/2}\,dx$ converges ($p = 1/2 < 1$), whereas $\int_1^\infty x^{-1/2}\,dx$ diverges.`,
          String.raw`Applying Simpson's $1/3$ rule with an odd number of subintervals $N$ or swapping the $4, 2, 4$ weight pattern.`,
        ],
      },
      {
        id: '4-4',
        chapterNumber: 4,
        sectionCode: '4.4',
        title: 'Polar Integration, Cylindrical Shells, and Coordinate Volume Elements',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '4-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Polar, cylindrical, and spherical volume elements used in orbital densities and dipole symmetries.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Cylindrical & spherical integration for moments of inertia and equipartition phase spaces.',
          },
        ],
        learningObjectives: [
          String.raw`Compute area and arc length of parametric and polar curves via $A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta$ and $ds = \sqrt{r^2 + (dr/d\theta)^2}\,d\theta$.`,
          String.raw`Calculate volumes and surface areas of revolution using the disk/washer and cylindrical shell methods ($V = 2\pi\int_a^b x\,h(x)\,dx$).`,
          String.raw`Set up and evaluate integrals using polar ($dA = r\,dr\,d\theta$), cylindrical ($dV = r\,dr\,d\theta\,dz$), and spherical ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$) elements for physical masses and moments of inertia.`,
        ],
        overviewTex: String.raw`Physical systems rarely align with Cartesian boxes: diatomic rotors spin around cylindrical axes, atomic wavefunctions depend on spherical radius $r$, and spectroscopy phase plots live in polar angle $\theta$. Section 4.4 completes single-variable calculus by developing parametric and polar integration ($dA = \frac{1}{2}r^2\,d\theta$), disk and cylindrical-shell solids of revolution ($dV = 2\pi r h(r)\,dr$), and the coordinate area and volume elements (polar $r\,dr\,d\theta$, cylindrical $r\,dr\,d\theta\,dz$, and spherical $r^2\sin\theta\,dr\,d\theta\,d\phi$) that anchor Chapter 6 multiple integrals.`,
        lectureBlocks: [
          {
            id: '4-4-polar',
            heading: 'Parametric Calculus and Polar Integration ($dA = \\frac{1}{2}r^2\\,d\\theta$)',
            bodyTex: String.raw`For a smooth parametric curve $x = x(t)$, $y = y(t)$ ($t \in [t_1, t_2]$), the chain rule gives the tangent slope and parametric arc length:
$$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} \quad \bigl(x'(t) \neq 0\bigr), \qquad s = \int_{t_1}^{t_2} \sqrt{\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2}\,dt.$$
Converting to **polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$) for a curve $r = r(\theta)$ traced over $[\theta_1, \theta_2]$, a thin circular sector of radius $r$ and central angle $d\theta$ has area $\dfrac{1}{2}r^2\,d\theta$ and arc length $ds = \sqrt{dr^2 + (r\,d\theta)^2}$:
$$A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} \bigl[r(\theta)\bigr]^2\,d\theta, \qquad s = \int_{\theta_1}^{\theta_2} \sqrt{\bigl[r(\theta)\bigr]^2 + \left(\dfrac{dr}{d\theta}\right)^2}\,d\theta.$$
Notice that when $r(\theta)$ sweeps between two bounding curves $r_{\mathrm{in}}(\theta) \le r \le r_{\mathrm{out}}(\theta)$, the net sector area is $A = \dfrac{1}{2}\displaystyle\int_{\theta_1}^{\theta_2}\bigl(r_{\mathrm{out}}(\theta)^2 - r_{\mathrm{in}}(\theta)^2\bigr)\,d\theta$.`,
          },
          {
            id: '4-4-shells',
            heading: 'Volumes of Revolution: Disks, Washers, and Cylindrical Shells',
            bodyTex: String.raw`When a plane region revolves around an axis, slicing along the coordinate axis gives two complementary single-variable integration formulas:
\begin{align*}
\text{Disk / Washer (perpendicular to axis } x\text{):} \qquad V &= \pi\int_a^b \Bigl(\bigl[R(x)\bigr]^2 - \bigl[r(x)\bigr]^2\Bigr)\,dx, \\
\text{Cylindrical Shells (parallel to axis } y\text{):} \qquad V &= 2\pi\int_a^b r\,h(r)\,dr \qquad (0 \le a \le r \le b), \\
\text{Surface Area of Revolution (about } x\text{-axis):} \qquad S &= 2\pi\int_a^b y(x)\sqrt{1 + \bigl[y'(x)\bigr]^2}\,dx.
\end{align*}
Each cylindrical shell at radius $r$ has circumference $2\pi r$, height $h(r)$, and radial wall thickness $dr$, yielding $dV = 2\pi r\,h(r)\,dr$. Choosing cylindrical shells over washers avoids inverting complicated height functions $z = h(r)$ into $r = h^{-1}(z)$.`,
          },
          {
            id: '4-4-elements',
            heading: 'Polar, Cylindrical, and Spherical Coordinate Integration Elements',
            bodyTex: String.raw`Cylindrical shells bridge directly to two- and three-dimensional integration in curvilinear coordinates (expanded fully in Chapter 6):
\begin{align*}
\text{Polar Area Element:} \qquad dA &= r\,dr\,d\theta, \\
\text{Cylindrical Volume Element:} \qquad dV &= r\,dr\,d\theta\,dz \qquad (x = r\cos\theta,\; y = r\sin\theta,\; z = z), \\
\text{Spherical Volume Element:} \qquad dV &= r^2\sin\theta\,dr\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi).
\end{align*}
Because an axial solid has radial height $0 \le z \le h(r)$ and full azimuth $0 \le \theta < 2\pi$, integrating $dV = r\,dr\,d\theta\,dz$ over $\theta$ and $z$ immediately recovers the cylindrical shell element $2\pi r\,h(r)\,dr$. In rotational mechanics and molecular spectroscopy, integrating $r^2\,dm = \rho\,r^2\,dV$ in cylindrical coordinates gives axial moments of inertia $I_z = \int r^2\rho\,dV$, while spherical integration over $\theta$ and $\phi$ produces the $4\pi r^2\,dr$ radial shell element used in hydrogenic orbitals.`,
          },
        ],
        visualId: 'calculus-polar-cylindrical',
        workedExamples: [
          {
            id: 'ex-4-4-1',
            number: 'Example 4.4.1',
            title: String.raw`Cardioid Polar Area and Full Perimeter Arc Length`,
            promptTex: String.raw`Consider the cardioid $r(\theta) = a(1 + \cos\theta)$ for $0 \le \theta \le 2\pi$ ($a > 0$). Compute both:
(a) the enclosed polar area $A = \dfrac{1}{2}\displaystyle\int_0^{2\pi} r(\theta)^2\,d\theta$;
(b) the total perimeter arc length $s$.`,
            stepsNote: String.raw`Use $\cos^2\theta = \frac{1}{2}(1 + \cos 2\theta)$ for the area, and $1 + \cos\theta = 2\cos^2(\theta/2)$ for the arc length radical.`,
            solutionTex: String.raw`\textbf{Part (a): Enclosed polar area.}
Expand $r(\theta)^2 = a^2(1 + 2\cos\theta + \cos^2\theta)$ and integrate over $[0, 2\pi]$:
\begin{align*}
A &= \dfrac{a^2}{2}\int_0^{2\pi} \left(1 + 2\cos\theta + \dfrac{1 + \cos 2\theta}{2}\right)d\theta \\
  &= \dfrac{a^2}{2}\left[\dfrac{3}{2}\theta + 2\sin\theta + \dfrac{1}{4}\sin 2\theta\right]_0^{2\pi} = \dfrac{a^2}{2}(3\pi) = \dfrac{3}{2}\pi a^2.
\end{align*}

\textbf{Part (b): Total arc length.}
With $r'(\theta) = -a\sin\theta$, the polar integrand simplifies via $\cos^2\theta + \sin^2\theta = 1$:
$$r^2 + (r')^2 = a^2(1 + 2\cos\theta + \cos^2\theta + \sin^2\theta) = 2a^2(1 + \cos\theta) = 4a^2\cos^2\!\left(\dfrac{\theta}{2}\right).$$
By symmetry across the polar axis and because $\cos(\theta/2) \ge 0$ on $[0, \pi]$:
$$s = 2\int_0^\pi 2a\cos\!\left(\dfrac{\theta}{2}\right)d\theta = 4a\Bigl[2\sin\!\left(\dfrac{\theta}{2}\right)\Bigr]_0^\pi = 8a.$$`,
          },
          {
            id: 'ex-4-4-2',
            number: 'Example 4.4.2',
            title: String.raw`Cylindrical Integration for Volume and Axial Moment of Inertia`,
            promptTex: String.raw`A solid right circular cylinder of radius $R$, height $H$, and uniform mass density $\rho$ (total mass $M = \rho\pi R^2 H$) lies along the $z$-axis ($0 \le z \le H$). Using cylindrical coordinates $dV = r\,dr\,d\theta\,dz$, compute its volume $V$ and its moment of inertia $I_z = \displaystyle\int r^2\rho\,dV$ about the symmetry axis.`,
            solutionTex: String.raw`\textbf{Step 1: Volume via cylindrical coordinates.}
Because the bounds $0 \le r \le R$, $0 \le \theta \le 2\pi$, and $0 \le z \le H$ are independent, the triple integral factors cleanly:
$$V = \int_0^{2\pi} d\theta \int_0^H dz \int_0^R r\,dr = (2\pi)(H)\left[\dfrac{r^2}{2}\right]_0^R = \pi R^2 H.$$

\textbf{Step 2: Axial moment of inertia $I_z$.}
Notice the distance squared from the $z$-axis is $x^2 + y^2 = r^2$, so multiplying $dV = r\,dr\,d\theta\,dz$ by $\rho r^2$ gives:
\begin{align*}
I_z &= \rho \int_0^{2\pi} d\theta \int_0^H dz \int_0^R r^3\,dr \\
    &= 2\pi H \rho \left[\dfrac{r^4}{4}\right]_0^R = \dfrac{1}{2}(\rho\pi R^2 H)R^2 = \dfrac{1}{2}M R^2.
\end{align*}`,
          },
          {
            id: 'ex-4-4-3',
            number: 'Example 4.4.3',
            title: String.raw`Paraboloid Volume via Cylindrical Shells vs. Cylindrical Coordinates`,
            promptTex: String.raw`Find the volume of the solid dome bounded below by $z = 0$ and above by the paraboloid $z = H\!\left(1 - \dfrac{r^2}{R^2}\right)$ ($0 \le r \le R$, $H > 0$), first by the single-variable cylindrical shell method and then directly in cylindrical coordinates.`,
            solutionTex: String.raw`\textbf{Method 1: Single-variable cylindrical shells.}
Each thin shell at radius $r$ has circumference $2\pi r$, height $h(r) = H(1 - r^2/R^2)$, and thickness $dr$:
$$V = 2\pi\int_0^R r\cdot H\!\left(1 - \dfrac{r^2}{R^2}\right)dr = 2\pi H\left[\dfrac{r^2}{2} - \dfrac{r^4}{4R^2}\right]_0^R = 2\pi H\left(\dfrac{R^2}{4}\right) = \dfrac{1}{2}\pi R^2 H.$$

\textbf{Method 2: Iterated cylindrical volume integral.}
Integrating $dV = r\,dz\,dr\,d\theta$ from $z = 0$ up to $z = H(1 - r^2/R^2)$ reproduces the shell integrand automatically:
$$V = \int_0^{2\pi}d\theta \int_0^R r\left(\int_0^{H(1 - r^2/R^2)} dz\right)dr = 2\pi\int_0^R r H\!\left(1 - \dfrac{r^2}{R^2}\right)dr = \dfrac{1}{2}\pi R^2 H,$$
exactly half the volume $\pi R^2 H$ of the circumscribing cylinder.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-4-1',
            number: '4.4.1',
            title: String.raw`Area of a Four-Leaf Polar Rose`,
            difficulty: 'Foundational',
            promptTex: String.raw`Consider the four-leaf polar rose $r(\theta) = a\cos(2\theta)$ ($a > 0$). Find the area enclosed by a single petal ($\theta \in [-\pi/4, \pi/4]$) and deduce the total area enclosed by all four petals.`,
            hintTex: String.raw`Use symmetry on $[0, \pi/4]$ and the half-angle identity $\cos^2(2\theta) = \dfrac{1}{2}(1 + \cos 4\theta)$.`,
            solutionTex: String.raw`One full petal is traced as $\theta$ runs from $-\pi/4$ (where $r = 0$) to $+\pi/4$. By even symmetry:
\begin{align*}
A_{\mathrm{petal}} &= \dfrac{1}{2}\int_{-\pi/4}^{\pi/4} a^2\cos^2(2\theta)\,d\theta = a^2\int_0^{\pi/4}\dfrac{1 + \cos(4\theta)}{2}\,d\theta \\
                   &= \dfrac{a^2}{2}\left[\theta + \dfrac{\sin(4\theta)}{4}\right]_0^{\pi/4} = \dfrac{a^2}{2}\left(\dfrac{\pi}{4} + 0\right) = \dfrac{\pi a^2}{8}.
\end{align*}
Multiplying by the $4$ symmetric petals gives total area $A_{\mathrm{total}} = 4\cdot\dfrac{\pi a^2}{8} = \dfrac{\pi a^2}{2}$ (half the circumscribing disk $\pi a^2$).`,
          },
          {
            id: 'prob-4-4-2',
            number: '4.4.2',
            title: String.raw`Parametric Cycloid Slope and Arch Arc Length`,
            difficulty: 'Standard',
            promptTex: String.raw`A cycloid traced by a rolling circle of radius $a > 0$ has parameterization $x(t) = a(t - \sin t)$, $y(t) = a(1 - \cos t)$ for $0 \le t \le 2\pi$. Compute the tangent slope $\dfrac{dy}{dx}$ at $t = \dfrac{\pi}{2}$ and the total arc length $s$ of one full arch.`,
            hintTex: String.raw`Use $1 - \cos t = 2\sin^2(t/2)$ inside the arc-length square root.`,
            solutionTex: String.raw`Differentiating $x(t)$ and $y(t)$ gives $x'(t) = a(1 - \cos t)$ and $y'(t) = a\sin t$. At $t = \dfrac{\pi}{2}$:
$$\left.\dfrac{dy}{dx}\right|_{t = \pi/2} = \dfrac{a\sin(\pi/2)}{a(1 - \cos(\pi/2))} = \dfrac{1}{1 - 0} = 1.$$
For the arc length, compute the speed squared:
$$\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2 = a^2\bigl(1 - 2\cos t + \cos^2 t + \sin^2 t\bigr) = 2a^2(1 - \cos t) = 4a^2\sin^2\!\left(\dfrac{t}{2}\right).$$
Because $\sin(t/2) \ge 0$ for $t \in [0, 2\pi]$:
$$s = \int_0^{2\pi} 2a\sin\!\left(\dfrac{t}{2}\right)dt = 2a\Bigl[-2\cos\!\left(\dfrac{t}{2}\right)\Bigr]_0^{2\pi} = 4a\bigl(1 - (-1)\bigr) = 8a.$$`,
          },
          {
            id: 'prob-4-4-3',
            number: '4.4.3',
            title: String.raw`Hollow Cylindrical Rotor Volume and Moment of Inertia`,
            difficulty: 'Standard',
            promptTex: String.raw`A uniform annular cylinder (hollow rotor) of mass $M$ and uniform density $\rho$ spans inner radius $R_1$, outer radius $R_2$ ($0 < R_1 < R_2$), and height $H$. Using cylindrical integration $dV = r\,dr\,d\theta\,dz$, compute its volume $V$ and prove that $I_z = \dfrac{1}{2}M(R_1^2 + R_2^2)$.`,
            hintTex: String.raw`Factor $R_2^4 - R_1^4 = (R_2^2 - R_1^2)(R_2^2 + R_1^2)$ and substitute $M = \rho V$.`,
            solutionTex: String.raw`Integrating $dV = r\,dr\,d\theta\,dz$ over $r \in [R_1, R_2]$, $\theta \in [0, 2\pi]$, $z \in [0, H]$:
$$V = \int_0^{2\pi} d\theta \int_0^H dz \int_{R_1}^{R_2} r\,dr = 2\pi H\left[\dfrac{r^2}{2}\right]_{R_1}^{R_2} = \pi H\bigl(R_2^2 - R_1^2\bigr).$$
Next integrate $I_z = \displaystyle\int r^2\rho\,dV$:
\begin{align*}
I_z &= \rho\int_0^{2\pi} d\theta \int_0^H dz \int_{R_1}^{R_2} r^3\,dr = 2\pi H\rho\left[\dfrac{r^4}{4}\right]_{R_1}^{R_2} \\
    &= \dfrac{1}{2}\rho\pi H\bigl(R_2^2 - R_1^2\bigr)\bigl(R_2^2 + R_1^2\bigr) = \dfrac{1}{2}M\bigl(R_1^2 + R_2^2\bigr).
\end{align*}
Setting $R_1 \to 0$ recovers the solid cylinder $\frac{1}{2}MR_2^2$, while $R_1 \to R_2$ recovers the thin hoop $MR_2^2$.`,
          },
          {
            id: 'prob-4-4-4',
            number: '4.4.4',
            title: String.raw`Polar Disk Gaussian Integral & Spherical Volume Recovery`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Using polar coordinates $dA = r\,dr\,d\theta$, evaluate $\displaystyle\iint_{x^2+y^2 \le R^2} e^{-\alpha(x^2+y^2)}\,dx\,dy$ ($\alpha > 0$) on a finite disk of radius $R$ and take the limit $R \to \infty$.
(b) Using the spherical volume element $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, integrate over $0 \le r \le R$, $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$ to recover $V_{\mathrm{sphere}} = \dfrac{4}{3}\pi R^3$.`,
            solutionTex: String.raw`\textbf{Part (a): Polar Gaussian disk integral.}
With $x^2 + y^2 = r^2$ and $dx\,dy = r\,dr\,d\theta$:
$$\int_0^{2\pi} d\theta \int_0^R e^{-\alpha r^2} r\,dr = 2\pi\left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^R = \dfrac{\pi}{\alpha}\bigl(1 - e^{-\alpha R^2}\bigr) \xrightarrow{R \to \infty} \dfrac{\pi}{\alpha}.$$

\textbf{Part (b): Spherical volume element check.}
Integrating $1$ over all $r, \theta, \phi$ separates into three 1D integrals:
$$V_{\mathrm{sphere}} = \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \sin\theta\,d\theta\right)\left(\int_0^R r^2\,dr\right) = (2\pi)\Bigl[-\cos\theta\Bigr]_0^\pi\left(\dfrac{R^3}{3}\right) = (2\pi)(2)\left(\dfrac{R^3}{3}\right) = \dfrac{4}{3}\pi R^3.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Polar Area & Arc Length',
            formulaTex: String.raw`\displaystyle A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta, \qquad s = \int_{\theta_1}^{\theta_2} \sqrt{r^2 + \left(\dfrac{dr}{d\theta}\right)^2}\,d\theta`,
            conditionNote: String.raw`Requires non-overlapping sweep $\theta_1 \le \theta \le \theta_2$; check $r(\theta) = 0$ petals separately`,
          },
          {
            name: 'Parametric Slope & Arc Length',
            formulaTex: String.raw`\displaystyle \dfrac{dy}{dx} = \dfrac{y'(t)}{x'(t)}, \qquad s = \int_{t_1}^{t_2} \sqrt{\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2}\,dt`,
            conditionNote: String.raw`Valid along smooth regular curves with $x'(t) \neq 0$ for slope`,
          },
          {
            name: 'Cylindrical Shell & Disk/Washer Volumes',
            formulaTex: String.raw`\displaystyle V_{\mathrm{shell}} = 2\pi\int_a^b r\,h(r)\,dr, \qquad V_{\mathrm{washer}} = \pi\int_a^b \bigl(R^2 - r^2\bigr)\,dx`,
            conditionNote: String.raw`Shell integrates parallel to the axis of symmetry ($0 \le a \le r \le b$); washer integrates perpendicular`,
          },
          {
            name: 'Polar & Cylindrical Coordinate Elements',
            formulaTex: String.raw`\displaystyle dA = r\,dr\,d\theta, \qquad dV_{\mathrm{cyl}} = r\,dr\,d\theta\,dz`,
            conditionNote: String.raw`Factor $r$ is the Jacobian $|\partial(x,y)/\partial(r,\theta)|$ accounting for widening arcs`,
          },
          {
            name: 'Spherical Coordinate Volume Element',
            formulaTex: String.raw`\displaystyle dV_{\mathrm{sph}} = r^2\sin\theta\,dr\,d\theta\,d\phi`,
            conditionNote: String.raw`Polar angle $\theta \in [0, \pi]$, azimuth $\phi \in [0, 2\pi)$; angular integral gives $4\pi$`,
          },
        ],
        commonMistakes: [
          String.raw`Integrating $\int_{\theta_1}^{\theta_2} r(\theta)\,d\theta$ or dropping the factor $\dfrac{1}{2}$ in the polar sector area formula $A = \dfrac{1}{2}\int r^2\,d\theta$.`,
          String.raw`Integrating over $0 \le \theta \le 2\pi$ blindly when a polar curve such as $r = 2\sin\theta$ or $r = \cos(3\theta)$ traces the entire curve twice on $[0, 2\pi]$.`,
          String.raw`Forgetting the Jacobian radius factor $r$ in $dA = r\,dr\,d\theta$ and $dV = r\,dr\,d\theta\,dz$ (or $r^2\sin\theta$ in spherical coordinates).`,
          String.raw`Confusing shell radius $r$ with shell height $h(r)$, or using $2\pi\int r h\,dr$ with washers' $\pi\int R^2\,dx$ limits simultaneously.`,
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'Partial Differentiation',
    subtitle:
      'Total differentials, exactness and Maxwell relations, multivariable chain rules, Jacobians, and Lagrange multipliers.',
    sections: [
      {
        id: '5-1',
        chapterNumber: 5,
        sectionCode: '5.1',
        title: 'Partial Derivatives, Total Differentials, Exactness, and Maxwell Relations',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['4-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'State functions (U, H, A, G), Euler reciprocity, and Maxwell relations.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Kinetic Theory',
            context: 'Ideal and van der Waals equations of state and internal pressure derivatives.',
          },
        ],
        learningObjectives: [
          String.raw`Compute first-order and mixed higher-order partial derivatives while explicitly tracking held-constant variables such as $\left(\dfrac{\partial U}{\partial T}\right)_V$ versus $\left(\dfrac{\partial U}{\partial T}\right)_P$.`,
          String.raw`Construct the total differential $df$ and linear tangent-plane approximation for experimental error propagation in physical laws.`,
          String.raw`Distinguish exact state differentials ($dU, dH, dA, dG$) from path-dependent inexact differentials ($\delta q, \delta w$) using Clairaut's equality of mixed partials (Euler reciprocity) and integrating factors.`,
          String.raw`Derive all four thermodynamic Maxwell relations directly from the fundamental thermodynamic differential identities.`,
        ],
        overviewTex: String.raw`Physical quantities almost never depend on a single control variable: pressure $P(V, T, n)$ depends on volume, temperature, and amount of substance; reaction rate $k(A, E_a, T)$ depends on pre-exponential factor, barrier height, and temperature; and potential energy surfaces depend on many nuclear coordinates. **Partial differentiation** extends single-variable calculus to multivariable functions by varying one coordinate at a time while holding all other independent coordinates strictly fixed.

In thermodynamics and physical chemistry, holding different variables constant changes the physical meaning and numerical value of a derivative completely, motivating the mandatory subscript notation $\left(\dfrac{\partial U}{\partial T}\right)_V \neq \left(\dfrac{\partial U}{\partial T}\right)_P$. Even more fundamentally, testing whether a differential form $M\,dx + N\,dy$ satisfies **Euler's reciprocity criterion** $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$ separates path-independent state functions (like $U, H, S, G$) from path-dependent transfers (heat $\delta q$ and work $\delta w$) and yields the thermodynamic **Maxwell relations**.`,
        lectureBlocks: [
          {
            id: '5-1-partials-differential',
            heading: 'Partial Derivatives, Subscripts, and the Total Differential',
            bodyTex: String.raw`For a smooth function $f(x, y)$ on an open domain in $\mathbb{R}^2$, the first-order **partial derivatives** measure directional rates of change along the coordinate axes:
$$\left(\dfrac{\partial f}{\partial x}\right)_y = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x, y) - f(x, y)}{\Delta x}, \qquad \left(\dfrac{\partial f}{\partial y}\right)_x = \lim_{\Delta y \to 0} \dfrac{f(x, y + \Delta y) - f(x, y)}{\Delta y}.$$
Subscripts remind us which variables are held constant, which is crucial whenever multiple equations of state relate variables such as $P, V, T, S$.

When $x$ and $y$ both change simultaneously by small increments $\Delta x = dx$ and $\Delta y = dy$, the tangent-plane linear approximation gives the **total differential**:
$$df = \left(\dfrac{\partial f}{\partial x}\right)_y dx + \left(\dfrac{\partial f}{\partial y}\right)_x dy, \qquad \Delta f = f(x + \Delta x, y + \Delta y) - f(x, y) \approx df.$$
Dividing $df$ by $f$ converts absolute changes into **relative (fractional) uncertainties**: for any product/quotient law $f = C\,x^a y^b$, taking $\ln f$ first gives $\dfrac{df}{f} = a\,\dfrac{dx}{x} + b\,\dfrac{dy}{y}$.

\begin{theorem}[Clairaut–Schwarz Equality of Mixed Partials]
If $f(x, y)$ has continuous second-order partial derivatives $f_{xy}$ and $f_{yx}$ on an open neighborhood of $(x_0, y_0)$, then the order of differentiation commutes:
$$\dfrac{\partial}{\partial y}\!\left(\dfrac{\partial f}{\partial x}\right)_y = \dfrac{\partial}{\partial x}\!\left(\dfrac{\partial f}{\partial y}\right)_x, \qquad \text{or concisely } f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0).$$
\end{theorem}`,
          },
          {
            id: '5-1-exactness-path',
            heading: 'Exact vs. Inexact Differentials and Integrating Factors',
            bodyTex: String.raw`Consider a general first-order differential form (Pfaffian form) in two variables:
$$\delta\omega = M(x, y)\,dx + N(x, y)\,dy.$$
We say $\delta\omega$ is an **exact differential** if there exists a single-valued potential (state function) $\phi(x, y)$ such that $\delta\omega = d\phi = \phi_x\,dx + \phi_y\,dy$. Whenever $\delta\omega = d\phi$ is exact, its line integral between two endpoints $A$ and $B$ depends *only* on the endpoints and vanishes around every closed cycle:
$$\int_A^B d\phi = \phi(B) - \phi(A), \qquad \oint d\phi = 0.$$
By Clairaut's theorem ($\phi_{xy} = \phi_{yx}$), exactness immediately implies the **Euler reciprocity condition** $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$. Conversely, on a simply connected domain (no holes), Euler's test is both necessary and sufficient:

\begin{theorem}[Euler Criterion & Potential Reconstruction]
Let $M(x, y)$ and $N(x, y)$ be continuously differentiable on a simply connected open region $D \subseteq \mathbb{R}^2$. Then $M\,dx + N\,dy$ is an exact differential $d\phi$ on $D$ if and only if
$$\left(\dfrac{\partial M}{\partial y}\right)_x = \left(\dfrac{\partial N}{\partial x}\right)_y \quad \text{everywhere on } D.$$
When this test passes, integrate $\phi(x, y) = \displaystyle\int M(x, y)\,dx + g(y)$ and solve $g'(y) = N(x, y) - \dfrac{\partial}{\partial y}\displaystyle\int M(x, y)\,dx$ to recover the state function $\phi(x, y)$.
\end{theorem}

If $\dfrac{\partial M}{\partial y} \neq \dfrac{\partial N}{\partial x}$, the form $\delta\omega$ is **inexact** and path-dependent: $\oint \delta\omega \neq 0$. In thermodynamics, reversible heat $\delta q_{\mathrm{rev}} = dU + P\,dV = C_V\,dT + \dfrac{nRT}{V}\,dV$ is inexact because $\dfrac{\partial C_V}{\partial V} = 0 \neq \dfrac{nR}{V} = \dfrac{\partial}{\partial T}\!\left(\dfrac{nRT}{V}\right)$. Multiplying an inexact two-variable differential by a suitable **integrating factor** $\mu(x, y)$ restores exactness: dividing $\delta q_{\mathrm{rev}}$ by $\mu^{-1} = T$ yields entropy,
$$dS = \dfrac{\delta q_{\mathrm{rev}}}{T} = \dfrac{C_V}{T}\,dT + \dfrac{nR}{V}\,dV, \qquad \dfrac{\partial}{\partial V}\!\left(\dfrac{C_V}{T}\right) = 0 = \dfrac{\partial}{\partial T}\!\left(\dfrac{nR}{V}\right),$$
making $S(T, V)$ a true thermodynamic state function.`,
          },
          {
            id: '5-1-maxwell',
            heading: 'Thermodynamic State Potentials and Maxwell Relations',
            bodyTex: String.raw`Combining the First and Second Laws of thermodynamics for a reversible closed system ($P$-$V$ work only) gives the four exact **fundamental differential equations** corresponding to internal energy $U(S, V)$, enthalpy $H(S, P) = U + PV$, Helmholtz free energy $A(T, V) = U - TS$, and Gibbs free energy $G(T, P) = H - TS$:
\begin{align*}
dU &= T\,dS - P\,dV \quad &\Longrightarrow& \quad T = \left(\dfrac{\partial U}{\partial S}\right)_V, \quad -P = \left(\dfrac{\partial U}{\partial V}\right)_S, \\
dH &= T\,dS + V\,dP \quad &\Longrightarrow& \quad T = \left(\dfrac{\partial H}{\partial S}\right)_P, \quad V = \left(\dfrac{\partial H}{\partial P}\right)_S, \\
dA &= -S\,dT - P\,dV \quad &\Longrightarrow& \quad -S = \left(\dfrac{\partial A}{\partial T}\right)_V, \quad -P = \left(\dfrac{\partial A}{\partial V}\right)_T, \\
dG &= -S\,dT + V\,dP \quad &\Longrightarrow& \quad -S = \left(\dfrac{\partial G}{\partial T}\right)_P, \quad V = \left(\dfrac{\partial G}{\partial P}\right)_T.
\end{align*}
Applying Euler reciprocity ($\phi_{xy} = \phi_{yx}$) to each of these four exact differentials immediately produces the four classical **Maxwell relations**:
\begin{align*}
\text{From } dU:\quad \left(\dfrac{\partial T}{\partial V}\right)_S &= -\left(\dfrac{\partial P}{\partial S}\right)_V, \qquad
&\text{From } dH:\quad \left(\dfrac{\partial T}{\partial P}\right)_S &= \left(\dfrac{\partial V}{\partial S}\right)_P, \\
\text{From } dA:\quad \left(\dfrac{\partial S}{\partial V}\right)_T &= \left(\dfrac{\partial P}{\partial T}\right)_V, \qquad
&\text{From } dG:\quad \left(\dfrac{\partial S}{\partial P}\right)_T &= -\left(\dfrac{\partial V}{\partial T}\right)_P.
\end{align*}
Notice why these identities are indispensable in the laboratory: entropy derivatives like $\left(\dfrac{\partial S}{\partial V}\right)_T$ and $\left(\dfrac{\partial S}{\partial P}\right)_T$ cannot be read off a pressure gauge directly, yet the Maxwell relations convert them into measurable equation-of-state slopes $\left(\dfrac{\partial P}{\partial T}\right)_V$ and $-\left(\dfrac{\partial V}{\partial T}\right)_P$.`,
          },
        ],
        visualId: 'partial-total-exactness',
        workedExamples: [
          {
            id: 'ex-5-1-1',
            number: 'Example 5.1.1',
            title: String.raw`Total Differential & Error Propagation for Gas Density`,
            promptTex: String.raw`An ideal gas of molar mass $M$ obeys $\rho(P, T) = \dfrac{P M}{R T}$.
(a) Derive the exact total differential $d\rho$ and the fractional uncertainty formula $\dfrac{d\rho}{\rho}$.
(b) Estimate the maximum fractional error and linear change in $\rho$ if $P = 1.00 \pm 0.02\ \text{atm}$ and $T = 300 \pm 3\ \text{K}$.`,
            stepsNote: String.raw`Compute $(\partial \rho / \partial P)_T$ and $(\partial \rho / \partial T)_P$ first, then divide by $\rho$ to reveal dimensionless relative errors.`,
            solutionTex: String.raw`\textbf{Part (a): Total differential and fractional change.}
Differentiating $\rho = \dfrac{PM}{RT}$ partially with respect to $P$ and $T$:
$$\left(\dfrac{\partial \rho}{\partial P}\right)_T = \dfrac{M}{R T}, \qquad \left(\dfrac{\partial \rho}{\partial T}\right)_P = -\dfrac{P M}{R T^2}.$$
Hence the total differential is
$$d\rho = \dfrac{M}{R T}\,dP - \dfrac{P M}{R T^2}\,dT.$$
Dividing both sides by $\rho = \dfrac{PM}{RT}$ cancels $M, R, P, T$ cleanly:
$$\dfrac{d\rho}{\rho} = \dfrac{dP}{P} - \dfrac{dT}{T}.$$

\textbf{Part (b): Worst-case linear uncertainty bound.}
Here $\left|\dfrac{\Delta P}{P}\right| = \dfrac{0.02}{1.00} = 0.020$ ($2.0\%$) and $\left|\dfrac{\Delta T}{T}\right| = \dfrac{3}{300} = 0.010$ ($1.0\%$). Because $\Delta P$ and $\Delta T$ can push $\rho$ in the same direction (higher $P$, lower $T$), the worst-case linear error bound adds their magnitudes:
$$\left|\dfrac{\Delta \rho}{\rho}\right|_{\max} \approx \left|\dfrac{\Delta P}{P}\right| + \left|\dfrac{\Delta T}{T}\right| = 0.020 + 0.010 = 0.030 \quad (3.0\%).$$
(If errors in $P$ and $T$ are statistically independent, quadrature gives $\sigma_\rho/\rho = \sqrt{0.020^2 + 0.010^2} \approx 2.24\%$.)`,
          },
          {
            id: 'ex-5-1-2',
            number: 'Example 5.1.2',
            title: String.raw`Testing Exactness, Finding Potentials, and Integrating Factors`,
            promptTex: String.raw`Determine whether each differential form is exact on $\mathbb{R}^2$:
(a) $\omega_1 = (2xy + e^x)\,dx + (x^2 + 3y^2)\,dy$; if exact, find the state function $\phi(x, y)$ such that $\omega_1 = d\phi$.
(b) $\omega_2 = y\,dx - x\,dy$; show it is inexact and verify that $\mu(x) = \dfrac{1}{x^2}$ ($x \neq 0$) converts it into an exact differential.`,
            solutionTex: String.raw`\textbf{Part (a): Euler test and potential reconstruction for $\omega_1$.}
Identify $M = 2xy + e^x$ and $N = x^2 + 3y^2$. Compute the cross partials:
$$\dfrac{\partial M}{\partial y} = 2x, \qquad \dfrac{\partial N}{\partial x} = 2x.$$
Since $M_y = N_x$ everywhere on $\mathbb{R}^2$, $\omega_1$ is **exact**. Integrate $M$ partially with respect to $x$:
$$\phi(x, y) = \int (2xy + e^x)\,dx = x^2 y + e^x + g(y).$$
Differentiate with respect to $y$ and match against $N$:
$$\dfrac{\partial \phi}{\partial y} = x^2 + g'(y) = x^2 + 3y^2 \implies g'(y) = 3y^2 \implies g(y) = y^3 + C.$$
Thus $\phi(x, y) = x^2 y + e^x + y^3 + C$.

\textbf{Part (b): Inexactness of $\omega_2$ and integrating factor.}
For $\omega_2 = y\,dx - x\,dy$, $M_y = 1 \neq -1 = N_x$, so $\omega_2$ is **inexact** (around the unit circle, $\oint (y\,dx - x\,dy) = -2\pi \neq 0$). Multiplying by $\mu(x) = \dfrac{1}{x^2}$ for $x \neq 0$ yields
$$\dfrac{\omega_2}{x^2} = \dfrac{y}{x^2}\,dx - \dfrac{1}{x}\,dy,$$
which now satisfies $\dfrac{\partial}{\partial y}\!\left(\dfrac{y}{x^2}\right) = \dfrac{1}{x^2} = \dfrac{\partial}{\partial x}\!\left(-\dfrac{1}{x}\right)$ and equals $-d\!\left(\dfrac{y}{x}\right)$.`,
          },
          {
            id: 'ex-5-1-3',
            number: 'Example 5.1.3',
            title: String.raw`Internal Pressure $(\partial U/\partial V)_T$ of a van der Waals Gas`,
            promptTex: String.raw`Use $dU = T\,dS - P\,dV$ and an appropriate Maxwell relation to prove the thermodynamic equation of state
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P,$$
and evaluate the molar internal pressure $\left(\dfrac{\partial U_m}{\partial V_m}\right)_T$ for a van der Waals gas $\left(P + \dfrac{a}{V_m^2}\right)(V_m - b) = RT$.`,
            solutionTex: String.raw`\textbf{Step 1: Divide $dU = T\,dS - P\,dV$ along an isotherm ($dT = 0$).}
Treating $U$ and $S$ as functions of $(T, V)$ and dividing by $dV$ while holding $T$ fixed yields:
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial S}{\partial V}\right)_T - P.$$

\textbf{Step 2: Apply the Helmholtz Maxwell relation.}
From $dA = -S\,dT - P\,dV$, equality of mixed partials gives $\left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V$. Substituting this eliminates entropy completely:
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P.$$

\textbf{Step 3: Evaluate for the van der Waals equation of state.}
Solving for $P$ gives $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$, so at fixed molar volume $V_m$:
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m} = \dfrac{R}{V_m - b}.$$
Substituting back produces the classic result:
$$\left(\dfrac{\partial U_m}{\partial V_m}\right)_T = T\left(\dfrac{R}{V_m - b}\right) - \left(\dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}\right) = \dfrac{a}{V_m^2}.$$
For an ideal gas ($a = 0$), $\left(\dfrac{\partial U_m}{\partial V_m}\right)_T = 0$ (Joule's law); for real attractive forces ($a > 0$), expanding a gas isothermally increases $U_m$ because work must be done against intermolecular attraction.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-1-1',
            number: '5.1.1',
            title: String.raw`Mixed Partial Derivatives and Clairaut Symmetry`,
            difficulty: 'Foundational',
            promptTex: String.raw`For $f(x, y) = e^{-2x}\cos(3y) + x^2 y$, compute $f_x$, $f_y$, $f_{xx}$, $f_{yy}$, and verify directly that $f_{xy} = f_{yx}$.`,
            hintTex: String.raw`Treat $y$ as a constant when differentiating with respect to $x$, and vice versa.`,
            solutionTex: String.raw`First partials:
$$f_x = -2e^{-2x}\cos(3y) + 2xy, \qquad f_y = -3e^{-2x}\sin(3y) + x^2.$$
Pure second partials:
$$f_{xx} = 4e^{-2x}\cos(3y) + 2y, \qquad f_{yy} = -9e^{-2x}\cos(3y).$$
Mixed partials computed in both orders:
\begin{align*}
f_{xy} = \dfrac{\partial}{\partial y}\!\bigl(-2e^{-2x}\cos(3y) + 2xy\bigr) &= 6e^{-2x}\sin(3y) + 2x, \\
f_{yx} = \dfrac{\partial}{\partial x}\!\bigl(-3e^{-2x}\sin(3y) + x^2\bigr) &= 6e^{-2x}\sin(3y) + 2x,
\end{align*}
confirming $f_{xy} = f_{yx}$.`,
          },
          {
            id: 'prob-5-1-2',
            number: '5.1.2',
            title: String.raw`Thermodynamic Sensitivity of the Arrhenius Rate Constant`,
            difficulty: 'Standard',
            promptTex: String.raw`The Arrhenius rate law is $k(A, E_a, T) = A\,e^{-E_a / (RT)}$. Derive the relative differential $\dfrac{dk}{k}$ in terms of $\dfrac{dA}{A}$, $dE_a$, and $\dfrac{dT}{T}$. Then estimate the fractional error $\left|\dfrac{\Delta k}{k}\right|$ induced solely by a temperature uncertainty $\Delta T = \pm 1\ \text{K}$ at $T = 300\ \text{K}$ when $E_a = 50.0\ \text{kJ mol}^{-1}$ ($R = 8.3145\ \text{J mol}^{-1}\text{K}^{-1}$).`,
            hintTex: String.raw`Take $\ln k = \ln A - \dfrac{E_a}{R T}$ before taking the total differential.`,
            solutionTex: String.raw`Taking the natural logarithm simplifies products and exponentials:
$$\ln k = \ln A - \dfrac{E_a}{R T}.$$
Taking the total differential gives:
$$\dfrac{dk}{k} = \dfrac{dA}{A} - \dfrac{dE_a}{RT} + \dfrac{E_a}{RT}\dfrac{dT}{T}.$$
When $A$ and $E_a$ are fixed ($dA = dE_a = 0$), $\dfrac{E_a}{RT} = \dfrac{50{,}000}{8.3145 \times 300} \approx 20.05$, so a $\pm 1\ \text{K}$ uncertainty ($\left|\Delta T/T\right| = 1/300$) amplifies twentyfold:
$$\left|\dfrac{\Delta k}{k}\right| \approx 20.05 \times \dfrac{1}{300} \approx 0.0668 \quad (\pm 6.7\%).$$`,
          },
          {
            id: 'prob-5-1-3',
            number: '5.1.3',
            title: String.raw`Exact Differential Path Integral`,
            difficulty: 'Standard',
            promptTex: String.raw`Verify that $\delta\omega = (3x^2 y - \sin x)\,dx + (x^3 + 2y)\,dy$ is exact on $\mathbb{R}^2$, recover its potential $\phi(x, y)$, and evaluate $\displaystyle\int_{(0,0)}^{(\pi, 2)} \delta\omega$ along any smooth curve connecting $(0, 0)$ to $(\pi, 2)$.`,
            hintTex: String.raw`Check $M_y = N_x$ first; then evaluate $\phi(\pi, 2) - \phi(0, 0)$ without parameterizing a curve.`,
            solutionTex: String.raw`With $M = 3x^2 y - \sin x$ and $N = x^3 + 2y$:
$$\dfrac{\partial M}{\partial y} = 3x^2 = \dfrac{\partial N}{\partial x},$$
so $\delta\omega = d\phi$ is exact. Integrating $M$ with respect to $x$ gives $\phi(x, y) = x^3 y + \cos x + g(y)$, and matching $\phi_y = x^3 + g'(y) = x^3 + 2y$ gives $g'(y) = 2y \implies g(y) = y^2 + C$. Hence $\phi(x, y) = x^3 y + \cos x + y^2$.
By path independence:
$$\int_{(0,0)}^{(\pi, 2)} \delta\omega = \phi(\pi, 2) - \phi(0, 0) = \bigl(2\pi^3 + \cos\pi + 4\bigr) - (0 + \cos 0 + 0) = 2\pi^3 + 2.$$`,
          },
          {
            id: 'prob-5-1-4',
            number: '5.1.4',
            title: String.raw`Isothermal Enthalpy-Pressure Slope (Joule–Thomson Numerator)`,
            difficulty: 'Derivation',
            promptTex: String.raw`Starting from $dH = T\,dS + V\,dP$ and the Gibbs free energy differential $dG = -S\,dT + V\,dP$, prove the thermodynamic identity
$$\left(\dfrac{\partial H}{\partial P}\right)_T = V - T\left(\dfrac{\partial V}{\partial T}\right)_P,$$
and verify that $\left(\dfrac{\partial H}{\partial P}\right)_T = 0$ for an ideal gas ($PV = nRT$).`,
            solutionTex: String.raw`Dividing $dH = T\,dS + V\,dP$ by $dP$ along an isotherm ($dT = 0$) gives:
$$\left(\dfrac{\partial H}{\partial P}\right)_T = T\left(\dfrac{\partial S}{\partial P}\right)_T + V.$$
Applying Clairaut's equality of mixed partials to $dG = -S\,dT + V\,dP$ yields the fourth Maxwell relation:
$$\left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P.$$
Substituting this back into the enthalpy slope gives:
$$\left(\dfrac{\partial H}{\partial P}\right)_T = V - T\left(\dfrac{\partial V}{\partial T}\right)_P.$$
For an ideal gas, $V = \dfrac{nRT}{P} \implies \left(\dfrac{\partial V}{\partial T}\right)_P = \dfrac{nR}{P}$, so $V - T\left(\dfrac{nR}{P}\right) = 0$: ideal-gas enthalpy depends only on temperature and experiences zero Joule–Thomson cooling.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Total Differential & Tangent Plane',
            formulaTex: String.raw`\displaystyle df = \left(\dfrac{\partial f}{\partial x}\right)_y dx + \left(\dfrac{\partial f}{\partial y}\right)_x dy`,
            conditionNote: String.raw`Requires continuous partials; $\Delta f \approx df$ for small increments`,
          },
          {
            name: 'Relative Error Propagation',
            formulaTex: String.raw`\displaystyle f = C\,x^a y^b \implies \dfrac{df}{f} = a\dfrac{dx}{x} + b\dfrac{dy}{y}`,
            conditionNote: String.raw`Sum absolute magnitudes for worst-case linear bound`,
          },
          {
            name: 'Euler Exactness Criterion',
            formulaTex: String.raw`\displaystyle M\,dx + N\,dy = d\phi \iff \left(\dfrac{\partial M}{\partial y}\right)_x = \left(\dfrac{\partial N}{\partial x}\right)_y`,
            conditionNote: String.raw`Holds on simply connected domains with $C^1$ coefficients`,
          },
          {
            name: 'Integrating Factor for Entropy',
            formulaTex: String.raw`\displaystyle dS = \dfrac{\delta q_{\mathrm{rev}}}{T}`,
            conditionNote: String.raw`$1/T$ converts inexact heat $\delta q_{\mathrm{rev}}$ into exact state function $S$`,
          },
          {
            name: 'The Four Maxwell Relations',
            formulaTex: String.raw`\displaystyle \begin{aligned} \left(\dfrac{\partial T}{\partial V}\right)_S &= -\left(\dfrac{\partial P}{\partial S}\right)_V, & \left(\dfrac{\partial T}{\partial P}\right)_S &= \left(\dfrac{\partial V}{\partial S}\right)_P, \\ \left(\dfrac{\partial S}{\partial V}\right)_T &= \left(\dfrac{\partial P}{\partial T}\right)_V, & \left(\dfrac{\partial S}{\partial P}\right)_T &= -\left(\dfrac{\partial V}{\partial T}\right)_P \end{aligned}`,
            conditionNote: String.raw`Derived directly from Clairaut's theorem on $dU, dH, dA, dG$`,
          },
        ],
        commonMistakes: [
          String.raw`Omitting subscripts in thermodynamics and treating $\left(\dfrac{\partial U}{\partial T}\right)_V$ ($= C_V$) as equal to $\left(\dfrac{\partial U}{\partial T}\right)_P$.`,
          String.raw`Reversing the order of derivatives in Euler's test: checking $M_x = N_y$ instead of $M_y = N_x$.`,
          String.raw`Forgetting the arbitrary function $g(y)$ (writing only $+ C$) when integrating $\phi = \int M\,dx$ to reconstruct a potential.`,
          String.raw`Assuming $\oint \delta q_{\mathrm{rev}} = 0$ around a cyclic thermodynamic process; heat and work are path-dependent, and only state functions ($U, H, S, A, G$) have zero cyclic integrals.`,
        ],
      },
      {
        id: '5-2',
        chapterNumber: 5,
        sectionCode: '5.2',
        title: 'Multivariable Chain Rule, Implicit Differentiation, and Cyclic Identities',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-1', '4-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Thermodynamic cyclic rule (dP/dT)_V (dT/dV)_P (dV/dP)_T = -1 and Legendre transforms.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Transforming two-body kinetic energy into center-of-mass and reduced-mass bond coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Apply the first- and second-order multivariable chain rules along parameterized trajectories and under orthogonal coordinate transformations such as the 2D polar Laplacian.`,
          String.raw`Compute partial derivatives of implicitly defined surfaces $F(x, y, z) = 0$ directly without solving explicitly for $z(x, y)$.`,
          String.raw`Derive and apply the reciprocal and triple-product cyclic identities $\left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = -1$ to real equations of state.`,
          String.raw`Construct Legendre transformations systematically to switch natural independent variables between $U, H, A$, and $G$.`,
        ],
        overviewTex: String.raw`In real experiments and quantum calculations, the variables in which a law is simplest are rarely the variables we directly control. Quantum wavefunctions separate cleanly in polar or center-of-mass coordinates rather than raw Cartesian coordinates; thermodynamic laws start naturally in $(S, V)$, whereas benchtop reactors run at controlled $(T, P)$; and equations of state like van der Waals relate $P, V, T$ through an implicit relation $F(P, V, T) = 0$ that cannot be inverted smoothly near a phase transition.

The **multivariable chain rule**, **implicit differentiation**, **cyclic triple-product identity**, and **Legendre transformations** provide the exact algebraic machinery for changing independent variables cleanly without losing track of held-constant constraints.`,
        lectureBlocks: [
          {
            id: '5-2-chain-rule',
            heading: 'Multivariable Chain Rule and Second-Order Coordinate Transformations',
            bodyTex: String.raw`Suppose $f(x, y)$ is differentiable and the arguments $x = x(u, v)$, $y = y(u, v)$ themselves depend smoothly on new coordinates $(u, v)$. Substituting into the total differential $df = f_x\,dx + f_y\,dy$ and expanding $dx = x_u\,du + x_v\,dv$, $dy = y_u\,du + y_v\,dv$ gives the **multivariable chain rule**:
$$\left(\dfrac{\partial f}{\partial u}\right)_v = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial u}\right)_v + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial u}\right)_v, \qquad \left(\dfrac{\partial f}{\partial v}\right)_u = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial v}\right)_u + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial v}\right)_u.$$
Along a single-parameter curve $(x(t), y(t))$, this specializes to the total time derivative $\dfrac{df}{dt} = \dfrac{\partial f}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial f}{\partial y}\dfrac{dy}{dt} = \nabla f \cdot \mathbf{v}(t)$.

Notice an essential operational rule for **differential operators** in physics and quantum chemistry: we write the operator transformation explicitly,
$$\dfrac{\partial}{\partial x} = \left(\dfrac{\partial u}{\partial x}\right)_y \dfrac{\partial}{\partial u} + \left(\dfrac{\partial v}{\partial x}\right)_y \dfrac{\partial}{\partial v},$$
and apply it *twice* with the product rule whenever converting second-order operators such as the kinetic-energy Laplacian $\nabla^2 = \partial_{xx} + \partial_{yy}$ into polar or internal molecular coordinates.`,
          },
          {
            id: '5-2-implicit-cyclic',
            heading: 'Implicit Differentiation and the Cyclic Triple-Product Rule',
            bodyTex: String.raw`Suppose three physical variables $(x, y, z)$ satisfy a single smooth constraint $F(x, y, z) = 0$ (such as an equation of state $F(P, V, T) = 0$), leaving two independent degrees of freedom. Taking the total differential along the surface gives
$$dF = F_x\,dx + F_y\,dy + F_z\,dz = 0.$$
Holding $y$ constant ($dy = 0$) immediately yields the **implicit partial derivative** (valid whenever $F_z \neq 0$):
$$\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z} = -\dfrac{(\partial F/\partial x)_{y,z}}{(\partial F/\partial z)_{x,y}}.$$
Permuting $x \to y \to z \to x$ cyclically produces two immediate consequences:

\begin{theorem}[Reciprocal and Cyclic Triple-Product Identities]
For any smooth surface $F(x, y, z) = 0$ with nonzero first partials $F_x, F_y, F_z \neq 0$:
\begin{enumerate}
  \item \textbf{Reciprocal Rule (same variable held constant):}
  $$\left(\dfrac{\partial x}{\partial y}\right)_z = \dfrac{1}{\left(\dfrac{\partial y}{\partial x}\right)_z}.$$
  \item \textbf{Cyclic Triple-Product Rule (Euler Chain Relation):}
  $$\left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = \left(-\dfrac{F_y}{F_x}\right)\left(-\dfrac{F_z}{F_y}\right)\left(-\dfrac{F_x}{F_z}\right) = -1.$$
\end{enumerate}
\end{theorem}
Notice the **minus sign** in the cyclic rule! Do not blindly cancel differentials as if they were ordinary fractions because each derivative holds a *different* third variable constant. Alternatively, setting $dz = \left(\frac{\partial z}{\partial x}\right)_y dx + \left(\frac{\partial z}{\partial y}\right)_x dy$ inside $dx = \left(\frac{\partial x}{\partial y}\right)_z dy + \left(\frac{\partial x}{\partial z}\right)_y dz$ gives $\left(\frac{\partial x}{\partial y}\right)_z + \left(\frac{\partial x}{\partial z}\right)_y\left(\frac{\partial z}{\partial y}\right)_x = 0$, which rearranges immediately to the $-1$ triple product.`,
          },
          {
            id: '5-2-legendre',
            heading: 'Legendre Transformations: Swapping Natural Variables',
            bodyTex: String.raw`In thermodynamics and analytical mechanics (Lagrangian $\leftrightarrow$ Hamiltonian), we frequently want to replace an inconvenient independent variable $x$ by its conjugate slope $p = \left(\dfrac{\partial f}{\partial x}\right)_y$. Simply substituting $x(p)$ loses information unless we subtract the product $p x$ via a **Legendre transform**:
$$g(p, y) = f - p\,x, \qquad p = \left(\dfrac{\partial f}{\partial x}\right)_y.$$
Taking the differential proves why $p$ and $y$ automatically become the new natural independent variables of $g$:
$$dg = df - p\,dx - x\,dp = \bigl(p\,dx + f_y\,dy\bigr) - p\,dx - x\,dp = -x\,dp + f_y\,dy.$$
Applying this systematic recipe to internal energy $dU = T\,dS - P\,dV$ generates the entire thermodynamic potential hierarchy without guessing signs:
\begin{align*}
\text{Swap } V \leftrightarrow -P:\quad H(S, P) &= U - (-P)V = U + PV \implies dH = T\,dS + V\,dP, \\
\text{Swap } S \leftrightarrow T:\quad A(T, V) &= U - T S \implies dA = -S\,dT - P\,dV, \\
\text{Swap both}:\quad G(T, P) &= U - TS + PV \implies dG = -S\,dT + V\,dP.
\end{align*}`,
          },
        ],
        visualId: 'chain-rule-cyclic-implicit',
        workedExamples: [
          {
            id: 'ex-5-2-1',
            number: 'Example 5.2.1',
            title: String.raw`Transforming the 2D Laplacian $\nabla^2 f$ to Polar Coordinates`,
            promptTex: String.raw`Given $x = r\cos\theta$, $y = r\sin\theta$ ($r > 0$), use the multivariable chain rule to express $\dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2}$ in polar coordinates $(r, \theta)$.`,
            stepsNote: String.raw`Invert to $r_x = \cos\theta$, $\theta_x = -\dfrac{\sin\theta}{r}$, $r_y = \sin\theta$, $\theta_y = \dfrac{\cos\theta}{r}$ first, then differentiate the operator $\partial_x$ carefully with the product rule.`,
            solutionTex: String.raw`\textbf{Step 1: First-order inverse partial derivatives.}
From $r^2 = x^2 + y^2$ and $\tan\theta = \dfrac{y}{x}$, differentiating implicitly gives:
$$r_x = \dfrac{x}{r} = \cos\theta, \quad r_y = \dfrac{y}{r} = \sin\theta, \quad \theta_x = -\dfrac{y}{r^2} = -\dfrac{\sin\theta}{r}, \quad \theta_y = \dfrac{x}{r^2} = \dfrac{\cos\theta}{r}.$$
Therefore the first-order differential operators are:
$$\partial_x = \cos\theta\,\partial_r - \dfrac{\sin\theta}{r}\,\partial_\theta, \qquad \partial_y = \sin\theta\,\partial_r + \dfrac{\cos\theta}{r}\,\partial_\theta.$$

\textbf{Step 2: Apply $\partial_x$ to $\partial_x f$ using the product rule.}
\begin{align*}
\dfrac{\partial^2 f}{\partial x^2} &= \left(\cos\theta\,\partial_r - \dfrac{\sin\theta}{r}\,\partial_\theta\right)\!\left(\cos\theta\,f_r - \dfrac{\sin\theta}{r}\,f_\theta\right) \\
&= \cos^2\theta\,f_{rr} - \dfrac{2\sin\theta\cos\theta}{r}\,f_{r\theta} + \dfrac{2\sin\theta\cos\theta}{r^2}\,f_\theta + \dfrac{\sin^2\theta}{r}\,f_r + \dfrac{\sin^2\theta}{r^2}\,f_{\theta\theta}.
\end{align*}
Similarly, replacing $\theta \to \theta - \frac{\pi}{2}$ (or applying $\partial_y$ to $\partial_y f$) gives:
$$\dfrac{\partial^2 f}{\partial y^2} = \sin^2\theta\,f_{rr} + \dfrac{2\sin\theta\cos\theta}{r}\,f_{r\theta} - \dfrac{2\sin\theta\cos\theta}{r^2}\,f_\theta + \dfrac{\cos^2\theta}{r}\,f_r + \dfrac{\cos^2\theta}{r^2}\,f_{\theta\theta}.$$

\textbf{Step 3: Sum $\partial_{xx}f + \partial_{yy}f$.}
Using $\cos^2\theta + \sin^2\theta = 1$, all cross terms cancel identically:
$$\nabla^2 f = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2} = \dfrac{\partial^2 f}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial f}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 f}{\partial \theta^2}.$$`,
          },
          {
            id: 'ex-5-2-2',
            number: 'Example 5.2.2',
            title: String.raw`Cyclic Triple-Product Identity for the van der Waals Equation`,
            promptTex: String.raw`Consider $F(P, V_m, T) = \left(P + \dfrac{a}{V_m^2}\right)(V_m - b) - RT = 0$. Compute $\left(\dfrac{\partial P}{\partial T}\right)_{V_m}$, $\left(\dfrac{\partial T}{\partial V_m}\right)_P$, and $\left(\dfrac{\partial V_m}{\partial P}\right)_T$ by implicit differentiation and verify the cyclic identity.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the three partials of $F(P, V_m, T)$.}
\begin{align*}
F_P &= V_m - b, \qquad F_T = -R, \\
F_{V_m} &= \left(P + \dfrac{a}{V_m^2}\right) - \dfrac{2a(V_m - b)}{V_m^3} = \dfrac{RT}{V_m - b} - \dfrac{2a(V_m - b)}{V_m^3}.
\end{align*}

\textbf{Step 2: Evaluate each cyclic slope via $-F_{\text{num}}/F_{\text{den}}$.}
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m} = -\dfrac{F_T}{F_P} = \dfrac{R}{V_m - b}, \qquad \left(\dfrac{\partial T}{\partial V_m}\right)_P = -\dfrac{F_{V_m}}{F_T} = \dfrac{F_{V_m}}{R}, \qquad \left(\dfrac{\partial V_m}{\partial P}\right)_T = -\dfrac{F_P}{F_{V_m}} = -\dfrac{V_m - b}{F_{V_m}}.$$

\textbf{Step 3: Multiply the three slopes.}
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m}\left(\dfrac{\partial T}{\partial V_m}\right)_P\left(\dfrac{\partial V_m}{\partial P}\right)_T = \left(\dfrac{R}{V_m - b}\right)\left(\dfrac{F_{V_m}}{R}\right)\left(-\dfrac{V_m - b}{F_{V_m}}\right) = -1.$$
Notice that at the gas–liquid critical point, $F_{V_m} = 0$, causing the isothermal compressibility $\kappa_T = -\frac{1}{V_m}(\partial V_m/\partial P)_T$ to diverge to $+\infty$.`,
          },
          {
            id: 'ex-5-2-3',
            number: 'Example 5.2.3',
            title: String.raw`Center-of-Mass & Reduced-Mass Transformation in Diatomic Quantum Mechanics`,
            promptTex: String.raw`Two particles of masses $m_1, m_2$ move in 1D with coordinates $x_1, x_2$. Define total mass $M = m_1 + m_2$, center-of-mass coordinate $R = \dfrac{m_1 x_1 + m_2 x_2}{M}$, and relative bond displacement $r = x_2 - x_1$. Prove that
$$\dfrac{1}{m_1}\dfrac{\partial^2 \psi}{\partial x_1^2} + \dfrac{1}{m_2}\dfrac{\partial^2 \psi}{\partial x_2^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \dfrac{1}{\mu}\dfrac{\partial^2 \psi}{\partial r^2}, \qquad \text{where } \dfrac{1}{\mu} = \dfrac{1}{m_1} + \dfrac{1}{m_2}.$$`,
            solutionTex: String.raw`\textbf{Step 1: Chain rule for first derivatives.}
Since $R_{x_1} = \dfrac{m_1}{M}$, $R_{x_2} = \dfrac{m_2}{M}$, $r_{x_1} = -1$, and $r_{x_2} = +1$:
$$\dfrac{\partial}{\partial x_1} = \dfrac{m_1}{M}\dfrac{\partial}{\partial R} - \dfrac{\partial}{\partial r}, \qquad \dfrac{\partial}{\partial x_2} = \dfrac{m_2}{M}\dfrac{\partial}{\partial R} + \dfrac{\partial}{\partial r}.$$

\textbf{Step 2: Square each constant-coefficient operator.}
$$\dfrac{1}{m_1}\dfrac{\partial^2}{\partial x_1^2} = \dfrac{m_1}{M^2}\dfrac{\partial^2}{\partial R^2} - \dfrac{2}{M}\dfrac{\partial^2}{\partial R\,\partial r} + \dfrac{1}{m_1}\dfrac{\partial^2}{\partial r^2},$$
$$\dfrac{1}{m_2}\dfrac{\partial^2}{\partial x_2^2} = \dfrac{m_2}{M^2}\dfrac{\partial^2}{\partial R^2} + \dfrac{2}{M}\dfrac{\partial^2}{\partial R\,\partial r} + \dfrac{1}{m_2}\dfrac{\partial^2}{\partial r^2}.$$

\textbf{Step 3: Add the two terms.}
The mixed derivative $\mp \dfrac{2}{M}\partial_{Rr}^2$ cancels identically, while $\dfrac{m_1 + m_2}{M^2} = \dfrac{1}{M}$:
$$\dfrac{1}{m_1}\dfrac{\partial^2 \psi}{\partial x_1^2} + \dfrac{1}{m_2}\dfrac{\partial^2 \psi}{\partial x_2^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \left(\dfrac{1}{m_1} + \dfrac{1}{m_2}\right)\dfrac{\partial^2 \psi}{\partial r^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \dfrac{1}{\mu}\dfrac{\partial^2 \psi}{\partial r^2},$$
separating overall molecular translation ($M$) from internal vibration ($\mu$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-2-1',
            number: '5.2.1',
            title: String.raw`Chain Rule Along a Decaying Spiral Trajectory`,
            difficulty: 'Foundational',
            promptTex: String.raw`Let $z = \ln(x^2 + y^2)$ along the inward spiral $x(t) = e^{-t}\cos t$, $y(t) = e^{-t}\sin t$. Compute $\dfrac{dz}{dt}$ using the multivariable chain rule and verify your answer by substituting $x(t), y(t)$ first.`,
            hintTex: String.raw`Keep $x$ and $y$ symbolic in $z_x$ and $z_y$, then substitute $x^2 + y^2 = e^{-2t}$ at the end.`,
            solutionTex: String.raw`Computing partials: $z_x = \dfrac{2x}{x^2+y^2}$, $z_y = \dfrac{2y}{x^2+y^2}$, and $x'(t) = -e^{-t}(\cos t + \sin t)$, $y'(t) = e^{-t}(\cos t - \sin t)$.
By the chain rule:
\begin{align*}
\dfrac{dz}{dt} &= \dfrac{2x\,x'(t) + 2y\,y'(t)}{x^2 + y^2} \\
&= \dfrac{2e^{-2t}\bigl[-\cos t(\cos t + \sin t) + \sin t(\cos t - \sin t)\bigr]}{e^{-2t}} \\
&= -2(\cos^2 t + \sin^2 t) = -2.
\end{align*}
Direct check: $z(t) = \ln(e^{-2t}) = -2t \implies dz/dt = -2$.`,
          },
          {
            id: 'prob-5-2-2',
            number: '5.2.2',
            title: String.raw`Implicit Tangent Plane Slope on a Cubic Surface`,
            difficulty: 'Standard',
            promptTex: String.raw`The surface $x^3 + y^3 + z^3 - 3xyz = 4$ defines $z(x, y)$ implicitly near $(1, 1, 2)$. Compute $\left(\dfrac{\partial z}{\partial x}\right)_y$ and $\left(\dfrac{\partial z}{\partial y}\right)_x$ in general and evaluate both at $(1, 1, 2)$.`,
            hintTex: String.raw`Apply $\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z}$ to $F(x, y, z) = x^3 + y^3 + z^3 - 3xyz - 4 = 0$.`,
            solutionTex: String.raw`Verify $(1, 1, 2)$ lies on the surface: $1 + 1 + 8 - 6 = 4$. Compute the gradient components of $F$:
$$F_x = 3(x^2 - yz), \qquad F_y = 3(y^2 - xz), \qquad F_z = 3(z^2 - xy).$$
Hence
$$\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{x^2 - yz}{z^2 - xy}, \qquad \left(\dfrac{\partial z}{\partial y}\right)_x = -\dfrac{y^2 - xz}{z^2 - xy}.$$
At $(1, 1, 2)$, $z^2 - xy = 4 - 1 = 3$ and $x^2 - yz = 1 - 2 = -1 = y^2 - xz$, giving
$$\left.\left(\dfrac{\partial z}{\partial x}\right)_y\right|_{(1,1,2)} = \dfrac{1}{3}, \qquad \left.\left(\dfrac{\partial z}{\partial y}\right)_x\right|_{(1,1,2)} = \dfrac{1}{3}.$$`,
          },
          {
            id: 'prob-5-2-3',
            number: '5.2.3',
            title: String.raw`Isochoric Thermal Pressure Coefficient from $\alpha$ and $\kappa_T$`,
            difficulty: 'Standard',
            promptTex: String.raw`Define the isobaric thermal expansion coefficient $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$ and isothermal compressibility $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$. Use the cyclic rule to prove $\left(\dfrac{\partial P}{\partial T}\right)_V = \dfrac{\alpha}{\kappa_T}$, and compute the pressure rise $\Delta P$ needed to hold liquid water at constant volume if heated by $10\ \text{K}$ near $25^\circ\text{C}$ ($\alpha = 2.57 \times 10^{-4}\ \text{K}^{-1}$, $\kappa_T = 4.52 \times 10^{-5}\ \text{bar}^{-1}$).`,
            hintTex: String.raw`Isolate $\left(\dfrac{\partial P}{\partial T}\right)_V$ in $\left(\dfrac{\partial P}{\partial T}\right)_V \left(\dfrac{\partial T}{\partial V}\right)_P \left(\dfrac{\partial V}{\partial P}\right)_T = -1$.`,
            solutionTex: String.raw`By the cyclic and reciprocal rules:
$$\left(\dfrac{\partial P}{\partial T}\right)_V = -\dfrac{(\partial V/\partial T)_P}{(\partial V/\partial P)_T} = -\dfrac{V\alpha}{-V\kappa_T} = \dfrac{\alpha}{\kappa_T}.$$
For liquid water at $25^\circ\text{C}$:
$$\left(\dfrac{\partial P}{\partial T}\right)_V = \dfrac{2.57 \times 10^{-4}\ \text{K}^{-1}}{4.52 \times 10^{-5}\ \text{bar}^{-1}} \approx 5.69\ \text{bar K}^{-1}.$$
Heating by $\Delta T = 10\ \text{K}$ in a rigid sealed vessel raises pressure by $\Delta P \approx 56.9\ \text{bar}$!`,
          },
          {
            id: 'prob-5-2-4',
            number: '5.2.4',
            title: String.raw`Characteristic Coordinates & d'Alembert Wave Equation`,
            difficulty: 'Derivation',
            promptTex: String.raw`Use characteristic coordinates $\xi = x - ct$, $\eta = x + ct$ ($c > 0$) and the multivariable chain rule to transform the 1D wave equation $\dfrac{\partial^2 u}{\partial t^2} - c^2\dfrac{\partial^2 u}{\partial x^2} = 0$ into $\dfrac{\partial^2 u}{\partial \xi\,\partial \eta} = 0$, and deduce the general solution $u(x, t) = f(x - ct) + g(x + ct)$.`,
            solutionTex: String.raw`The chain rule gives first-order operators:
$$\partial_x = \partial_\xi + \partial_\eta, \qquad \partial_t = -c\,\partial_\xi + c\,\partial_\eta.$$
Applying each twice:
$$\partial_{xx}u = u_{\xi\xi} + 2u_{\xi\eta} + u_{\eta\eta}, \qquad \partial_{tt}u = c^2\bigl(u_{\xi\xi} - 2u_{\xi\eta} + u_{\eta\eta}\bigr).$$
Subtracting $c^2\partial_{xx}u$ from $\partial_{tt}u$ cancels $u_{\xi\xi}$ and $u_{\eta\eta}$:
$$\partial_{tt}u - c^2\partial_{xx}u = -4c^2 u_{\xi\eta} = 0 \implies \dfrac{\partial^2 u}{\partial\xi\,\partial\eta} = 0.$$
Integrating first with respect to $\eta$ gives $\partial_\xi u = \phi(\xi)$, and integrating with respect to $\xi$ gives $u(\xi, \eta) = f(\xi) + g(\eta) = f(x - ct) + g(x + ct)$, representing counter-propagating waves.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Multivariable Chain Rule',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial f}{\partial u}\right)_v = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial u}\right)_v + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial u}\right)_v`,
            conditionNote: String.raw`Same held variable $v$ must appear on every partial with respect to $u$`,
          },
          {
            name: 'Implicit Surface Differentiation',
            formulaTex: String.raw`\displaystyle F(x, y, z) = 0 \implies \left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z}`,
            conditionNote: String.raw`Valid wherever $F_z \neq 0$ by the Implicit Function Theorem`,
          },
          {
            name: 'Thermodynamic Cyclic Triple Product',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = -1`,
            conditionNote: String.raw`Three cyclic derivatives holding distinct third variables fixed multiply to $-1$`,
          },
          {
            name: 'Legendre Transform Recipe',
            formulaTex: String.raw`\displaystyle g(p, y) = f(x, y) - p\,x, \qquad p = \left(\dfrac{\partial f}{\partial x}\right)_y \implies dg = -x\,dp + f_y\,dy`,
            conditionNote: String.raw`Constructs $H = U + PV$, $A = U - TS$, $G = U + PV - TS$`,
          },
          {
            name: '2D Polar Laplacian Operator',
            formulaTex: String.raw`\displaystyle \nabla^2 f = \dfrac{\partial^2 f}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial f}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 f}{\partial \theta^2}`,
            conditionNote: String.raw`Used in 2D rotors, disk membranes, and cylindrical problems ($r > 0$)`,
          },
        ],
        commonMistakes: [
          String.raw`Canceling partial derivatives like ordinary fractions to get $+1$ instead of $-1$ in the cyclic triple product $\left(\dfrac{\partial P}{\partial T}\right)_V\left(\dfrac{\partial T}{\partial V}\right)_P\left(\dfrac{\partial V}{\partial P}\right)_T = -1$.`,
          String.raw`Inverting $\left(\dfrac{\partial x}{\partial y}\right)_z = 1\big/\left(\dfrac{\partial y}{\partial x}\right)_w$ when the held-constant variables $z \neq w$ do not match.`,
          String.raw`Forgetting the product rule on $\cos\theta$, $\sin\theta$, and $1/r$ when computing second derivatives $\partial_{xx}f$ in polar coordinates.`,
          String.raw`Changing variables from $U(S, V)$ to $U(T, P)$ by direct substitution without performing a Legendre transform ($G = U - TS + PV$), which forfeits the simple conjugate relations $\partial G/\partial T = -S$ and $\partial G/\partial P = V$.`,
        ],
      },
      {
        id: '5-3',
        chapterNumber: 5,
        sectionCode: '5.3',
        title: 'Jacobians, Coordinate Transformations, and Thermodynamic Derivatives',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-2', '3-3'],
        chemistryConnections: [
          {
            pageId: 'calorimetry',
            label: 'Calorimetry & Heat Capacity',
            context: 'Exact Jacobian derivation of C_P - C_V = T V alpha^2 / kappa_T and kappa_T / kappa_S = gamma.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Systematic transformation of arbitrary thermodynamic partial derivatives via Maxwell Jacobians.',
          },
        ],
        learningObjectives: [
          String.raw`Compute $2 \times 2$ and $3 \times 3$ Jacobian determinants $\dfrac{\partial(u, v)}{\partial(x, y)}$ and interpret $|\det J|$ geometrically as local area or volume magnification.`,
          String.raw`Apply the Jacobian chain rule, inverse identity, and antisymmetry rules to invert coupled nonlinear coordinate mappings without solving explicitly.`,
          String.raw`Derive curvilinear area and volume factors ($r$ in polar/cylindrical, $r^2\sin\theta$ in spherical coordinates) from determinant algebra.`,
          String.raw`Reduce thermodynamic heat-capacity and compressibility relations (including $C_P - C_V$ and $\kappa_T/\kappa_S = C_P/C_V$) systematically using Jacobian identities.`,
        ],
        overviewTex: String.raw`Whenever we map one coordinate grid $(u, v)$ onto another $(x, y)$, a small coordinate rectangle of area $du\,dv$ stretches and shears into a parallelogram in $(x, y)$-space. The local ratio of mapped area to parameter area is governed by a determinant of partial derivatives called the **Jacobian**.

Beyond supplying the $r\,dr\,d\theta$ and $r^2\sin\theta\,dr\,d\theta\,d\phi$ stretching factors required in multiple integrals (Chapter 6), Jacobians serve a second superpower widely used in thermodynamics: **any partial derivative is a ratio of two Jacobians**, turning messy multi-variable thermodynamic proofs (like $C_P - C_V = T V \alpha^2 / \kappa_T$) into clean 3-line determinant algebra.`,
        lectureBlocks: [
          {
            id: '5-3-jacobian-algebra',
            heading: 'Jacobian Determinants, Local Area Scaling, and Algebraic Rules',
            bodyTex: String.raw`Let $u(x, y)$ and $v(x, y)$ be smooth functions of $(x, y)$ (or inversely $x(u, v), y(u, v)$). The **Jacobian determinant** of $(u, v)$ with respect to $(x, y)$ is the determinant of the $2 \times 2$ matrix of first partial derivatives:
$$J = \dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} \dfrac{\partial u}{\partial x} & \dfrac{\partial u}{\partial y} \\[8pt] \dfrac{\partial v}{\partial x} & \dfrac{\partial v}{\partial y} \end{bmatrix} = \dfrac{\partial u}{\partial x}\dfrac{\partial v}{\partial y} - \dfrac{\partial u}{\partial y}\dfrac{\partial v}{\partial x}.$$
Analogously in 3D, $\dfrac{\partial(x, y, z)}{\partial(u, v, w)}$ is the $3 \times 3$ determinant whose columns (or rows) are the tangent vectors $\dfrac{\partial\mathbf{r}}{\partial u}, \dfrac{\partial\mathbf{r}}{\partial v}, \dfrac{\partial\mathbf{r}}{\partial w}$, so $|\det J|$ gives the signed local parallelogram area (2D) or parallelepiped volume (3D) magnification factor:
$$dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv, \qquad dx\,dy\,dz = \left|\dfrac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw.$$

Because the Jacobian is a determinant of derivative matrices, linear algebra (Section 3.3) yields four effortless identities:
\begin{align*}
\text{1. Antisymmetry:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)} = -\dfrac{\partial(v, u)}{\partial(x, y)} = -\dfrac{\partial(u, v)}{\partial(y, x)}, \\
\text{2. Chain Rule:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(s, t)} = \dfrac{\partial(u, v)}{\partial(s, t)}, \\
\text{3. Inverse Identity:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(u, v)} = 1 \qquad (\det J \neq 0), \\
\text{4. Partial Derivative Rule:} \qquad &\dfrac{\partial(u, y)}{\partial(x, y)} = \det\begin{bmatrix} \left(\frac{\partial u}{\partial x}\right)_y & \left(\frac{\partial u}{\partial y}\right)_x \\ 0 & 1 \end{bmatrix} = \left(\dfrac{\partial u}{\partial x}\right)_y.
\end{align*}`,
          },
          {
            id: '5-3-curvilinear-jacobians',
            heading: 'Curvilinear Coordinate Jacobians: Polar, Cylindrical, and Spherical',
            bodyTex: String.raw`Evaluating the Jacobian matrix directly derives every coordinate area and volume element used across physics and quantum chemistry:

- **Polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$):
$$\dfrac{\partial(x, y)}{\partial(r, \theta)} = \det\begin{bmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{bmatrix} = r(\cos^2\theta + \sin^2\theta) = r \implies dA = r\,dr\,d\theta.$$
- **Cylindrical coordinates** ($x = r\cos\theta$, $y = r\sin\theta$, $z = z$): the $3 \times 3$ matrix is block-diagonal with $\partial z/\partial z = 1$, giving $\dfrac{\partial(x,y,z)}{\partial(r,\theta,z)} = r \implies dV = r\,dr\,d\theta\,dz$.
- **Spherical coordinates** ($x = r\sin\theta\cos\phi$, $y = r\sin\theta\sin\phi$, $z = r\cos\theta$): as derived in Example 5.3.1, $\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} = r^2\sin\theta \implies dV = r^2\sin\theta\,dr\,d\theta\,d\phi$.

Notice what happens where $\det J = 0$: at the origin $r = 0$ in polar/cylindrical coordinates, or along the polar $z$-axis ($\sin\theta = 0$) in spherical coordinates, the coordinate map fails to be one-to-one because distinct angular values collapse onto the same spatial point. Everywhere else ($r > 0$, $0 < \theta < \pi$), the inverse transformation is locally smooth by the Inverse Function Theorem.`,
          },
          {
            id: '5-3-thermo-jacobians',
            heading: 'Thermodynamic Jacobian Method for State Derivatives',
            bodyTex: String.raw`By Property 4 above, **every thermodynamic partial derivative can be rewritten as a Jacobian ratio** with an arbitrary pair of independent state variables $(X, Y)$:
$$\left(\dfrac{\partial u}{\partial x}\right)_y = \dfrac{\partial(u, y)}{\partial(x, y)} = \dfrac{\partial(u, y)/\partial(X, Y)}{\partial(x, y)/\partial(X, Y)}.$$
Even better, the four Maxwell relations collapse into a **single symmetric Jacobian identity**:
$$\dfrac{\partial(T, S)}{\partial(P, V)} = 1.$$
To verify this in one line, expand $\dfrac{\partial(T, S)}{\partial(P, V)}$ in natural variables $(T, P)$:
$$\dfrac{\partial(T, S)}{\partial(P, V)} = \dfrac{\partial(T, S)/\partial(T, P)}{\partial(P, V)/\partial(T, P)} = \dfrac{\left(\partial S/\partial P\right)_T}{-\left(\partial V/\partial T\right)_P} = \dfrac{-\left(\partial V/\partial T\right)_P}{-\left(\partial V/\partial T\right)_P} = 1,$$
by the Gibbs Maxwell relation $\left(\partial S/\partial P\right)_T = -\left(\partial V/\partial T\right)_P$! Multiplying or dividing by $\dfrac{\partial(T, S)}{\partial(P, V)} = 1$ converts any $(S, T)$ determinant into a measurable $(P, V)$ determinant without hunting through memorized formulas.`,
          },
        ],
        visualId: 'jacobian-area-thermo',
        workedExamples: [
          {
            id: 'ex-5-3-1',
            number: 'Example 5.3.1',
            title: String.raw`Deriving the Spherical Volume Jacobian $\partial(x,y,z)/\partial(r,\theta,\phi)$`,
            promptTex: String.raw`Compute the $3 \times 3$ Jacobian determinant $\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)}$ for spherical coordinates
$$x = r\sin\theta\cos\phi, \qquad y = r\sin\theta\sin\phi, \qquad z = r\cos\theta \qquad (r > 0,\; 0 < \theta < \pi).$$`,
            solutionTex: String.raw`Assemble the $3 \times 3$ matrix of partial derivatives and expand along the third row (which has a zero entry $\partial z/\partial \phi = 0$):
\begin{align*}
\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} &= \det\begin{bmatrix}
\sin\theta\cos\phi & r\cos\theta\cos\phi & -r\sin\theta\sin\phi \\
\sin\theta\sin\phi & r\cos\theta\sin\phi & r\sin\theta\cos\phi \\
\cos\theta & -r\sin\theta & 0
\end{bmatrix} \\[8pt]
&= \cos\theta\det\begin{bmatrix} r\cos\theta\cos\phi & -r\sin\theta\sin\phi \\ r\cos\theta\sin\phi & r\sin\theta\cos\phi \end{bmatrix} \\
&\quad - (-r\sin\theta)\det\begin{bmatrix} \sin\theta\cos\phi & -r\sin\theta\sin\phi \\ \sin\theta\sin\phi & r\sin\theta\cos\phi \end{bmatrix}.
\end{align*}
Evaluate each $2 \times 2$ minor using $\cos^2\phi + \sin^2\phi = 1$:
- First minor: $r^2\sin\theta\cos\theta(\cos^2\phi + \sin^2\phi) = r^2\sin\theta\cos\theta$.
- Second minor: $r\sin^2\theta(\cos^2\phi + \sin^2\phi) = r\sin^2\theta$.

Combining both terms gives:
$$\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} = r^2\sin\theta\cos^2\theta + r^2\sin^3\theta = r^2\sin\theta(\cos^2\theta + \sin^2\theta) = r^2\sin\theta.$$`,
          },
          {
            id: 'ex-5-3-2',
            number: 'Example 5.3.2',
            title: String.raw`Inverting Coupled Nonlinear Coordinates via Jacobians`,
            promptTex: String.raw`Suppose $u = x^2 - y^2$ and $v = 2xy$ (for $x^2 + y^2 > 0$). Without solving explicitly for $x(u, v)$ and $y(u, v)$, use Jacobians to evaluate $\left(\dfrac{\partial x}{\partial u}\right)_v$ and $\left(\dfrac{\partial y}{\partial u}\right)_v$ in terms of $(x, y)$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the forward Jacobian $\dfrac{\partial(u, v)}{\partial(x, y)}$.}
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 2x & -2y \\ 2y & 2x \end{bmatrix} = 4(x^2 + y^2).$$

\textbf{Step 2: Write each inverse partial as a ratio of Jacobians.}
Using $\left(\dfrac{\partial x}{\partial u}\right)_v = \dfrac{\partial(x, v)}{\partial(u, v)} = \dfrac{\partial(x, v)/\partial(x, y)}{\partial(u, v)/\partial(x, y)}$:
$$\dfrac{\partial(x, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 0 \\ 2y & 2x \end{bmatrix} = 2x \implies \left(\dfrac{\partial x}{\partial u}\right)_v = \dfrac{2x}{4(x^2 + y^2)} = \dfrac{x}{2(x^2 + y^2)}.$$
Similarly, for $\left(\dfrac{\partial y}{\partial u}\right)_v = \dfrac{\partial(y, v)}{\partial(u, v)}$:
$$\dfrac{\partial(y, v)}{\partial(x, y)} = \det\begin{bmatrix} 0 & 1 \\ 2y & 2x \end{bmatrix} = -2y \implies \left(\dfrac{\partial y}{\partial u}\right)_v = -\dfrac{2y}{4(x^2 + y^2)} = -\dfrac{y}{2(x^2 + y^2)}.$$`,
          },
          {
            id: 'ex-5-3-3',
            number: 'Example 5.3.3',
            title: String.raw`Exact Thermodynamic Derivation of $C_P - C_V = \dfrac{T V \alpha^2}{\kappa_T}$`,
            promptTex: String.raw`Using $C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V$, $C_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$, and Jacobian identities in $(T, P)$ coordinates, prove that
$$C_P - C_V = -T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T} = \dfrac{T V \alpha^2}{\kappa_T}.$$`,
            solutionTex: String.raw`Rewrite $C_V$ as a Jacobian ratio in $(T, P)$ coordinates:
$$C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V = T\dfrac{\partial(S, V)}{\partial(T, V)} = T\dfrac{\partial(S, V)/\partial(T, P)}{\partial(T, V)/\partial(T, P)}.$$
Expand both $2 \times 2$ determinants with respect to $(T, P)$:
\begin{align*}
\dfrac{\partial(S, V)}{\partial(T, P)} &= \left(\dfrac{\partial S}{\partial T}\right)_P \left(\dfrac{\partial V}{\partial P}\right)_T - \left(\dfrac{\partial S}{\partial P}\right)_T \left(\dfrac{\partial V}{\partial T}\right)_P, \\
\dfrac{\partial(T, V)}{\partial(T, P)} &= \det\begin{bmatrix} 1 & 0 \\ (\partial V/\partial T)_P & (\partial V/\partial P)_T \end{bmatrix} = \left(\dfrac{\partial V}{\partial P}\right)_T.
\end{align*}
Substitute $\left(\dfrac{\partial S}{\partial T}\right)_P = \dfrac{C_P}{T}$ and the Maxwell relation $\left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P$:
$$C_V = T\dfrac{\dfrac{C_P}{T}\left(\dfrac{\partial V}{\partial P}\right)_T + \left(\dfrac{\partial V}{\partial T}\right)_P^2}{\left(\partial V/\partial P\right)_T} = C_P + T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T}.$$
Rearranging and substituting $\left(\partial V/\partial T\right)_P = V\alpha$ and $\left(\partial V/\partial P\right)_T = -V\kappa_T$ yields:
$$C_P - C_V = -T\dfrac{(V\alpha)^2}{-V\kappa_T} = \dfrac{T V \alpha^2}{\kappa_T}.$$
Because thermodynamic stability requires $\kappa_T > 0$ and $\alpha^2 \ge 0$, we always have $C_P \ge C_V$ (even for water at $4^\circ\text{C}$, where $\alpha = 0$ makes $C_P = C_V$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-3-1',
            number: '5.3.1',
            title: String.raw`Parabolic Coordinate Jacobian & Orthogonality`,
            difficulty: 'Foundational',
            promptTex: String.raw`Parabolic cylindrical coordinates in the $xy$-plane are $x = \dfrac{1}{2}(u^2 - v^2)$, $y = uv$. Compute the Jacobian $\dfrac{\partial(x, y)}{\partial(u, v)}$ and show that the coordinate tangent vectors $\dfrac{\partial \mathbf{r}}{\partial u}$ and $\dfrac{\partial \mathbf{r}}{\partial v}$ are perpendicular everywhere.`,
            hintTex: String.raw`Form the $2 \times 2$ derivative matrix; its columns are $\partial \mathbf{r}/\partial u$ and $\partial \mathbf{r}/\partial v$.`,
            solutionTex: String.raw`The coordinate tangent vectors are $\dfrac{\partial \mathbf{r}}{\partial u} = \begin{bmatrix} u \\ v \end{bmatrix}$ and $\dfrac{\partial \mathbf{r}}{\partial v} = \begin{bmatrix} -v \\ u \end{bmatrix}$.
Their Jacobian determinant is:
$$\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} u & -v \\ v & u \end{bmatrix} = u^2 + v^2.$$
Their dot product is $\dfrac{\partial \mathbf{r}}{\partial u} \cdot \dfrac{\partial \mathbf{r}}{\partial v} = u(-v) + vu = 0$, proving the parabolic coordinate grid is orthogonal everywhere away from the origin.`,
          },
          {
            id: 'prob-5-3-2',
            number: '5.3.2',
            title: String.raw`Euler Beta Substitution Jacobian & Inverse Check`,
            difficulty: 'Standard',
            promptTex: String.raw`Consider the transformation $x = u(1 - v)$, $y = uv$ ($u > 0$, $0 < v < 1$), used to convert double Gamma integrals into Beta functions. Compute $\dfrac{\partial(x, y)}{\partial(u, v)}$, invert to $u = x + y$, $v = \dfrac{y}{x+y}$, compute $\dfrac{\partial(u, v)}{\partial(x, y)}$, and verify their product equals $1$.`,
            hintTex: String.raw`Compute both $2 \times 2$ determinants separately and multiply them.`,
            solutionTex: String.raw`Forward Jacobian:
$$\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} 1 - v & -u \\ v & u \end{bmatrix} = u(1 - v) - (-uv) = u.$$
For the inverse $u = x + y$, $v = \dfrac{y}{x+y}$, we have $v_x = -\dfrac{y}{(x+y)^2}$ and $v_y = \dfrac{x}{(x+y)^2}$:
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 1 \\ -\dfrac{y}{(x+y)^2} & \dfrac{x}{(x+y)^2} \end{bmatrix} = \dfrac{x + y}{(x+y)^2} = \dfrac{1}{x+y} = \dfrac{1}{u}.$$
Multiplying gives $u \cdot \dfrac{1}{u} = 1$, confirming the inverse Jacobian theorem.`,
          },
          {
            id: 'prob-5-3-3',
            number: '5.3.3',
            title: String.raw`Adiabatic Temperature–Pressure Slope $(\partial T/\partial P)_S$`,
            difficulty: 'Standard',
            promptTex: String.raw`Use Jacobian identities in $(T, P)$ coordinates to prove that the reversible adiabatic compression coefficient is
$$\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{T V \alpha}{C_P},$$
where $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$ and $C_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$.`,
            hintTex: String.raw`Write $\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{\partial(T, S)}{\partial(P, S)}$ and divide numerator and denominator by $\partial(T, P)$.`,
            solutionTex: String.raw`Expressing the adiabatic derivative as a Jacobian ratio in $(T, P)$:
$$\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{\partial(T, S)/\partial(T, P)}{\partial(P, S)/\partial(T, P)}.$$
Evaluating both $2 \times 2$ determinants:
- Numerator: $\dfrac{\partial(T, S)}{\partial(T, P)} = \det\begin{bmatrix} 1 & 0 \\ (\partial S/\partial T)_P & (\partial S/\partial P)_T \end{bmatrix} = \left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P = -V\alpha$.
- Denominator: $\dfrac{\partial(P, S)}{\partial(T, P)} = \det\begin{bmatrix} 0 & 1 \\ (\partial S/\partial T)_P & (\partial S/\partial P)_T \end{bmatrix} = -\left(\dfrac{\partial S}{\partial T}\right)_P = -\dfrac{C_P}{T}$.

Dividing yields $\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{-V\alpha}{-C_P/T} = \dfrac{T V \alpha}{C_P}$.`,
          },
          {
            id: 'prob-5-3-4',
            number: '5.3.4',
            title: String.raw`Ratio of Isothermal to Adiabatic Compressibility ($\kappa_T/\kappa_S = C_P/C_V$)`,
            difficulty: 'Derivation',
            promptTex: String.raw`Given $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$ and the adiabatic compressibility $\kappa_S = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_S$, use the Jacobian chain rule to prove
$$\dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} = \gamma.$$`,
            solutionTex: String.raw`Form the ratio $\dfrac{\kappa_S}{\kappa_T}$ and replace both partials with Jacobians:
$$\dfrac{\kappa_S}{\kappa_T} = \dfrac{(\partial V/\partial P)_S}{(\partial V/\partial P)_T} = \dfrac{\partial(V, S)/\partial(P, S)}{\partial(V, T)/\partial(P, T)}.$$
By the Jacobian chain rule, factor the numerator as:
$$\dfrac{\partial(V, S)}{\partial(P, S)} = \dfrac{\partial(V, S)}{\partial(V, T)}\cdot\dfrac{\partial(V, T)}{\partial(P, T)}\cdot\dfrac{\partial(P, T)}{\partial(P, S)}.$$
Dividing by $\dfrac{\partial(V, T)}{\partial(P, T)}$ and applying the inverse Jacobian rule $\dfrac{\partial(P, T)}{\partial(P, S)} = \left[\dfrac{\partial(P, S)}{\partial(P, T)}\right]^{-1}$ gives:
$$\dfrac{\kappa_S}{\kappa_T} = \dfrac{\partial(V, S)/\partial(V, T)}{\partial(P, S)/\partial(P, T)} = \dfrac{(\partial S/\partial T)_V}{(\partial S/\partial T)_P} = \dfrac{C_V/T}{C_P/T} = \dfrac{C_V}{C_P}.$$
Inverting both sides proves $\dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} = \gamma$ (essential for the speed of sound $c_s = \sqrt{\gamma / (\rho\kappa_T)}$).`,
          },
        ],
        formulaSheet: [
          {
            name: '2D & 3D Jacobian Determinant',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} u_x & u_y \\ v_x & v_y \end{bmatrix}, \qquad dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right|du\,dv`,
            conditionNote: String.raw`Measures local oriented area/volume distortion under change of coordinates`,
          },
          {
            name: 'Jacobian Chain & Inverse Identities',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(s, t)} = \dfrac{\partial(u, v)}{\partial(s, t)}, \qquad \dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(u, v)} = 1`,
            conditionNote: String.raw`Swapping two top or two bottom variables flips the sign of the determinant`,
          },
          {
            name: 'Curvilinear Jacobians',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(x,y)}{\partial(r,\theta)} = r, \qquad \dfrac{\partial(x,y,z)}{\partial(r,\theta,z)} = r, \qquad \dfrac{\partial(x,y,z)}{\partial(r,\theta,\phi)} = r^2\sin\theta`,
            conditionNote: String.raw`Gives polar $r\,dr\,d\theta$, cylindrical $r\,dr\,d\theta\,dz$, spherical $r^2\sin\theta\,dr\,d\theta\,d\phi$`,
          },
          {
            name: 'Partial Derivative as Jacobian Ratio',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial u}{\partial x}\right)_y = \dfrac{\partial(u, y)}{\partial(x, y)} = \dfrac{\partial(u, y)/\partial(X, Y)}{\partial(x, y)/\partial(X, Y)}`,
            conditionNote: String.raw`Converts any state derivative into any chosen independent pair $(X, Y)$`,
          },
          {
            name: 'Heat Capacity Difference Identity',
            formulaTex: String.raw`\displaystyle C_P - C_V = -T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T} = \dfrac{T V \alpha^2}{\kappa_T}`,
            conditionNote: String.raw`Reduces to $C_P - C_V = nR$ for an ideal gas ($\alpha = 1/T$, $\kappa_T = 1/P$)`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $\dfrac{\partial(u, v)}{\partial(x, y)} = \dfrac{\partial(u, v)}{\partial(y, x)}$ without the mandatory minus sign when two columns or rows are swapped.`,
          String.raw`Confusing the Jacobian $\dfrac{\partial(x, y)}{\partial(u, v)}$ with its reciprocal $\dfrac{\partial(u, v)}{\partial(x, y)}$ when transforming integrals $dx\,dy \to du\,dv$.`,
          String.raw`Dropping absolute-value bars around $\left|\det J\right|$ inside area/volume integrals when an orientation-reversing coordinate order is chosen.`,
          String.raw`Misreading $\dfrac{\partial(S, V)}{\partial(T, P)}$ as a single partial derivative rather than the full $2 \times 2$ determinant $S_T V_P - S_P V_T$.`,
        ],
      },
      {
        id: '5-4',
        chapterNumber: 5,
        sectionCode: '5.4',
        title: 'Multivariable Extrema, Lagrange Multipliers, and Leibniz Integral Rule',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['5-1', '5-3', '4-3'],
        chemistryConnections: [
          {
            pageId: 'speciation-equilibria',
            label: 'Speciation & Chemical Equilibria',
            context: 'Minimizing Gibbs free energy subject to elemental mass conservation to derive chemical equilibrium.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Kinetic Theory',
            context: 'Maximizing entropy subject to fixed particle count and average energy to derive the Boltzmann distribution.',
          },
        ],
        learningObjectives: [
          String.raw`Locate stationary points ($\nabla f = \mathbf{0}$) and classify them as local minima, local maxima, or saddle points (reaction transition states) using the Hessian determinant $D = f_{xx}f_{yy} - f_{xy}^2$.`,
          String.raw`Solve constrained optimization problems on curves and surfaces using Lagrange multipliers ($\nabla f = \lambda \nabla g$) and interpret $\lambda$ physically.`,
          String.raw`Derive fundamental physical laws, including the canonical Boltzmann distribution and chemical equilibrium $\sum_i \nu_i \mu_i = 0$, via constrained Lagrangian optimization.`,
          String.raw`Differentiate parameterized integrals with variable limits and interior parameters using Leibniz's rule (Feynman's integration trick).`,
        ],
        overviewTex: String.raw`In chemical thermodynamics, molecular geometry optimization, and statistical mechanics, nature seeks **extrema**: molecules relax to minima on potential energy surfaces $V(\mathbf{R})$ while crossing first-order saddle points (transition states), canonical ensembles maximize entropy $S$ at fixed mean energy $\langle E\rangle$, and reacting mixtures minimize Gibbs free energy $G$ subject to elemental conservation.

Section 5.4 brings together the three central optimization and calculus tools: unconstrained **Hessian classification** of multivariable extrema, **Lagrange multipliers** for algebraic constraints, and **Leibniz's rule for differentiation under the integral sign**, which turns parameter-dependent integrals and partition functions into algebraic differentiation.`,
        lectureBlocks: [
          {
            id: '5-4-hessian-extrema',
            heading: 'Stationary Points, the Hessian Matrix, and Potential Energy Surfaces',
            bodyTex: String.raw`Expanding a smooth function $f(x, y)$ to second order around a point $\mathbf{x}_0 = (x_0, y_0)$ with displacement $\mathbf{h} = (h_1, h_2)^T$ gives the **multivariable Taylor expansion**:
$$f(\mathbf{x}_0 + \mathbf{h}) = f(\mathbf{x}_0) + \nabla f(\mathbf{x}_0)\cdot \mathbf{h} + \dfrac{1}{2}\mathbf{h}^T H(\mathbf{x}_0)\mathbf{h} + O(\|\mathbf{h}\|^3),$$
where $\nabla f = (f_x, f_y)^T$ is the gradient and $H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}$ is the symmetric **Hessian matrix** (symmetric because $f_{xy} = f_{yx}$). At an interior **stationary (critical) point**, $\nabla f(\mathbf{x}_0) = \mathbf{0}$, so local curvature is governed entirely by the eigenvalues $\lambda_1, \lambda_2 \in \mathbb{R}$ of $H$, or equivalently by the Hessian determinant $D = \det H = \lambda_1 \lambda_2 = f_{xx}f_{yy} - f_{xy}^2$ and trace $f_{xx} + f_{yy} = \lambda_1 + \lambda_2$:

\begin{theorem}[Second-Derivative Hessian Classification]
Let $\nabla f(x_0, y_0) = \mathbf{0}$ and $D = f_{xx}(x_0, y_0)f_{yy}(x_0, y_0) - \bigl[f_{xy}(x_0, y_0)\bigr]^2$:
\begin{enumerate}
  \item $D > 0$ and $f_{xx} > 0$ ($\lambda_1, \lambda_2 > 0$): \textbf{Local Minimum} (stable equilibrium geometry / reactant or product well).
  \item $D > 0$ and $f_{xx} < 0$ ($\lambda_1, \lambda_2 < 0$): \textbf{Local Maximum}.
  \item $D < 0$ ($\lambda_1 \lambda_2 < 0$, one positive and one negative eigenvalue): \textbf{Saddle Point} (in computational chemistry, a \textbf{first-order transition state}: a maximum along the reaction coordinate and a minimum in all perpendicular vibrational modes).
  \item $D = 0$: Test is inconclusive; inspect higher-order terms directly.
\end{enumerate}
\end{theorem}`,
          },
          {
            id: '5-4-lagrange',
            heading: 'Constrained Optimization via Lagrange Multipliers',
            bodyTex: String.raw`Often we must extremize an objective $f(\mathbf{x})$ while restricted to a constraint surface $g(\mathbf{x}) = c$ (or $m$ constraints $g_1(\mathbf{x}) = c_1, \dots, g_m(\mathbf{x}) = c_m$). Along any smooth curve $\mathbf{r}(t)$ lying inside the constraint surface, $g(\mathbf{r}(t)) = c \implies \nabla g \cdot \mathbf{r}'(t) = 0$: every allowed displacement $\mathbf{r}'(t)$ is orthogonal to $\nabla g$. At a constrained extremum, the directional derivative of $f$ along every allowed direction must also vanish ($\nabla f \cdot \mathbf{r}'(t) = 0$). Therefore $\nabla f$ must be parallel to $\nabla g$ (or lie in the span of $\{\nabla g_k\}$):

\begin{theorem}[Method of Lagrange Multipliers]
To extremize $f(\mathbf{x})$ subject to smooth independent constraints $g_k(\mathbf{x}) = c_k$ ($k = 1, \dots, m$, with linearly independent gradients $\nabla g_k$), form the **Lagrangian function**
$$\mathcal{L}(\mathbf{x}, \lambda_1, \dots, \lambda_m) = f(\mathbf{x}) - \sum_{k=1}^{m} \lambda_k \bigl(g_k(\mathbf{x}) - c_k\bigr),$$
and solve the coupled stationarity system $\nabla_{\mathbf{x}}\mathcal{L} = \mathbf{0}$ together with $g_k(\mathbf{x}) = c_k$:
$$\nabla f(\mathbf{x}) = \sum_{k=1}^{m} \lambda_k \nabla g_k(\mathbf{x}), \qquad g_k(\mathbf{x}) = c_k.$$
\end{theorem}

Crucially, **Lagrange multipliers carry direct physical meaning**: differentiating the optimal value $f^*$ with respect to $c_k$ gives $\dfrac{\partial f^*}{\partial c_k} = \lambda_k$, so $\lambda$ measures sensitivity to relaxing the constraint (e.g., inverse temperature $\beta = 1/(k_B T)$ in statistical mechanics, or atomic chemical potential in stoichiometry). Remember also to check boundary points if the constraint region has endpoints.`,
          },
          {
            id: '5-4-leibniz',
            heading: 'Differentiation Under the Integral Sign (Leibniz Integral Rule)',
            bodyTex: String.raw`Physical models regularly contain definite integrals that depend on an external parameter $\alpha$ both inside the integrand and in the integration limits:
$$I(\alpha) = \int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx.$$
Combining the Fundamental Theorem of Calculus (Section 4.2) with the multivariable chain rule produces **Leibniz's integral rule**:

\begin{theorem}[Leibniz Rule for Differentiation Under the Integral Sign]
If $f(x, \alpha)$ and $\dfrac{\partial f}{\partial \alpha}(x, \alpha)$ are continuous on $[a, b] \times [\alpha_1, \alpha_2]$ and $u(\alpha), v(\alpha)$ are differentiable with values in $[a, b]$, then
$$\dfrac{d}{d\alpha}\int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx = f\bigl(v(\alpha), \alpha\bigr)\,v'(\alpha) - f\bigl(u(\alpha), \alpha\bigr)\,u'(\alpha) + \int_{u(\alpha)}^{v(\alpha)} \dfrac{\partial f}{\partial \alpha}(x, \alpha)\,dx.$$
When the limits $u, v$ are constant (independent of $\alpha$), the boundary terms drop out and $\dfrac{d}{d\alpha}$ passes cleanly inside the integral as $\dfrac{\partial}{\partial\alpha}$.
\end{theorem}
For improper integrals on $[0, \infty)$ or $(-\infty, \infty)$, passing $\frac{d}{d\alpha}$ inside the integral is valid whenever $\int \left|\frac{\partial f}{\partial\alpha}\right| dx$ converges uniformly in $\alpha$. In statistical thermodynamics, differentiating the partition function $Z(\beta) = \int e^{-\beta H}\,dq\,dp$ under the integral sign gives mean energy $\langle E\rangle = -\dfrac{\partial \ln Z}{\partial \beta}$ immediately; in pure integration, differentiating with respect to an introduced parameter (**Feynman's trick**) solves many stubborn definite integrals in seconds.`,
          },
        ],
        visualId: 'hessian-lagrange-optimization',
        workedExamples: [
          {
            id: 'ex-5-4-1',
            number: 'Example 5.4.1',
            title: String.raw`Minima and Transition-State Saddle on a Coupled 2D Potential Energy Surface`,
            promptTex: String.raw`Locate and classify all stationary points of the coupled 2D double-well potential energy surface
$$V(x, y) = x^4 - 2x^2 + 2y^2 - 2xy,$$
and compute the activation barrier $\Delta V^\ddagger = V_{\text{saddle}} - V_{\min}$ separating the two equilibrium wells.`,
            stepsNote: String.raw`Set $V_x = 0$ and $V_y = 0$ simultaneously, then evaluate the Hessian matrix $H(x,y)$ and its determinant $D = V_{xx}V_{yy} - V_{xy}^2$ at each point.`,
            solutionTex: String.raw`\textbf{Step 1: Find all stationary points ($\nabla V = \mathbf{0}$).}
$$V_x = 4x^3 - 4x - 2y = 0, \qquad V_y = 4y - 2x = 0 \implies y = \dfrac{x}{2}.$$
Substituting $y = \dfrac{x}{2}$ into $V_x = 0$:
$$4x^3 - 4x - x = x(4x^2 - 5) = 0 \implies x = 0 \quad \text{or} \quad x = \pm\dfrac{\sqrt{5}}{2}.$$
Thus there are three stationary points: $S_0 = (0, 0)$ and $W_{\pm} = \left(\pm\dfrac{\sqrt{5}}{2}, \pm\dfrac{\sqrt{5}}{4}\right)$.

\textbf{Step 2: Evaluate the Hessian matrix and classify each point.}
The second partial derivatives are $V_{xx} = 12x^2 - 4$, $V_{xy} = -2$, $V_{yy} = 4$, giving
$$D(x, y) = V_{xx}V_{yy} - V_{xy}^2 = 4(12x^2 - 4) - (-2)^2 = 48x^2 - 20.$$
- At $S_0 = (0, 0)$: $D = -20 < 0$ (Hessian eigenvalues $\lambda_{\pm} = \pm 2\sqrt{5}$), so $(0, 0)$ is a **first-order transition-state saddle point** with $V(0, 0) = 0$.
- At $W_{\pm}$ ($x^2 = \frac{5}{4}$): $V_{xx} = 12\!\left(\frac{5}{4}\right) - 4 = 11 > 0$ and $D = 48\!\left(\frac{5}{4}\right) - 20 = 40 > 0$, so both $W_{+}$ and $W_{-}$ are **symmetric stable minima** (reactant and product wells).

\textbf{Step 3: Activation barrier.}
Evaluating $V$ at $W_{\pm}$:
$$V_{\min} = \left(\dfrac{5}{4}\right)^2 - 2\left(\dfrac{5}{4}\right) + 2\left(\dfrac{5}{16}\right) - 2\left(\dfrac{5}{8}\right) = \dfrac{25 - 40 + 10 - 20}{16} = -\dfrac{25}{16}.$$
Hence the activation barrier between the wells is $\Delta V^\ddagger = V(0,0) - V_{\min} = \dfrac{25}{16}$.`,
          },
          {
            id: 'ex-5-4-2',
            number: 'Example 5.4.2',
            title: String.raw`Deriving the Canonical Boltzmann Distribution via Lagrange Multipliers`,
            promptTex: String.raw`A physical system occupies discrete microstates $i = 1, 2, \dots, M$ of energies $E_i$ with probabilities $p_i > 0$. Maximize the Gibbs–Shannon entropy $S(\{p_i\}) = -k_B \sum_{i=1}^M p_i \ln p_i$ subject to normalization $\sum_{i=1}^M p_i = 1$ and fixed mean energy $\sum_{i=1}^M p_i E_i = \langle E\rangle$ to derive the Boltzmann distribution.`,
            solutionTex: String.raw`\textbf{Step 1: Construct the Lagrangian with multipliers $\alpha$ and $\beta$.}
Introduce dimensionless multipliers $\alpha$ (normalization) and $\beta$ (mean energy) on $S/k_B$:
$$\mathcal{L}(\{p_i\}, \alpha, \beta) = -\sum_{i=1}^M p_i \ln p_i - \alpha\left(\sum_{i=1}^M p_i - 1\right) - \beta\left(\sum_{i=1}^M p_i E_i - \langle E\rangle\right).$$

\textbf{Step 2: Set partial derivatives $\dfrac{\partial \mathcal{L}}{\partial p_i} = 0$.}
For each state $i$:
$$\dfrac{\partial \mathcal{L}}{\partial p_i} = -(\ln p_i + 1) - \alpha - \beta E_i = 0 \implies \ln p_i = -(1 + \alpha) - \beta E_i,$$
which exponentiates to $p_i = e^{-(1+\alpha)} e^{-\beta E_i}$.

\textbf{Step 3: Enforce $\sum_{i=1}^M p_i = 1$ and check concavity.}
Summing over $i$ yields $e^{1+\alpha} = \sum_{j=1}^M e^{-\beta E_j} \equiv Z$ (the canonical partition function), giving:
$$p_i = \dfrac{e^{-\beta E_i}}{Z}, \qquad \beta = \dfrac{1}{k_B T}.$$
Because $\dfrac{\partial^2 \mathcal{L}}{\partial p_i \partial p_j} = -\dfrac{1}{p_i}\delta_{ij}$ has strictly negative eigenvalues on $p_i > 0$, this stationary distribution is a strict global maximum of entropy.`,
          },
          {
            id: 'ex-5-4-3',
            number: 'Example 5.4.3',
            title: String.raw`Evaluating $\int_0^\infty \frac{e^{-x} - e^{-\alpha x}}{x}\,dx$ via Leibniz's Rule`,
            promptTex: String.raw`Use differentiation under the integral sign (Feynman's trick) to evaluate the Frullani-type integral
$$I(\alpha) = \int_0^\infty \dfrac{e^{-x} - e^{-\alpha x}}{x}\,dx \qquad (\alpha > 0).$$`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate with respect to $\alpha$.}
Notice that for $\alpha \ge \alpha_0 > 0$, $\left|\dfrac{\partial}{\partial \alpha}\!\left(\dfrac{e^{-x} - e^{-\alpha x}}{x}\right)\right| = e^{-\alpha x} \le e^{-\alpha_0 x}$, which is integrable on $[0, \infty)$. Differentiating under the integral sign removes the troublesome $\dfrac{1}{x}$ factor:
$$I'(\alpha) = \int_0^\infty \dfrac{\partial}{\partial \alpha}\!\left(\dfrac{e^{-x} - e^{-\alpha x}}{x}\right)dx = \int_0^\infty e^{-\alpha x}\,dx = \left[-\dfrac{e^{-\alpha x}}{\alpha}\right]_0^\infty = \dfrac{1}{\alpha}.$$

\textbf{Step 2: Integrate $I'(\alpha)$ and apply $I(1) = 0$.}
Integrating $I'(\alpha) = \dfrac{1}{\alpha}$ gives $I(\alpha) = \ln\alpha + C$. Setting $\alpha = 1$ directly in the definition gives $I(1) = \displaystyle\int_0^\infty \frac{e^{-x} - e^{-x}}{x}\,dx = 0$, so $C = 0$ and therefore:
$$I(\alpha) = \int_0^\infty \dfrac{e^{-x} - e^{-\alpha x}}{x}\,dx = \ln\alpha \qquad (\alpha > 0).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-4-1',
            number: '5.4.1',
            title: String.raw`Classifying Stationary Points of a Coupled Cubic`,
            difficulty: 'Foundational',
            promptTex: String.raw`Find all stationary points of $f(x, y) = x^3 + y^3 - 3xy$ and classify each using the Hessian determinant test.`,
            hintTex: String.raw`Solve $f_x = 3x^2 - 3y = 0$ for $y$ in terms of $x$, then substitute into $f_y = 0$.`,
            solutionTex: String.raw`Setting the gradient to zero:
$$f_x = 3(x^2 - y) = 0 \implies y = x^2; \qquad f_y = 3(y^2 - x) = 3(x^4 - x) = 3x(x^3 - 1) = 0.$$
Real stationary points are $(0, 0)$ and $(1, 1)$. Compute the Hessian entries:
$$f_{xx} = 6x, \qquad f_{xy} = -3, \qquad f_{yy} = 6y, \qquad D = 36xy - 9.$$
- At $(0, 0)$: $D = -9 < 0 \implies$ **saddle point**.
- At $(1, 1)$: $f_{xx} = 6 > 0$ and $D = 36 - 9 = 27 > 0 \implies$ **local minimum** with $f(1, 1) = -1$.`,
          },
          {
            id: 'prob-5-4-2',
            number: '5.4.2',
            title: String.raw`Minimum-Area Cylindrical Reactor via Lagrange Multipliers`,
            difficulty: 'Standard',
            promptTex: String.raw`A closed cylindrical batch reactor of radius $r > 0$ and height $h > 0$ must hold a fixed volume $V_0 = \pi r^2 h$. Use Lagrange multipliers to minimize its total outer surface area $S(r, h) = 2\pi r^2 + 2\pi r h$ and find the optimal height-to-radius aspect ratio $h/r$.`,
            hintTex: String.raw`Write $\nabla S = \lambda \nabla(\pi r^2 h)$ and eliminate $\lambda$ between the two component equations.`,
            solutionTex: String.raw`Form $\mathcal{L}(r, h, \lambda) = 2\pi r^2 + 2\pi r h - \lambda(\pi r^2 h - V_0)$:
\begin{align*}
\dfrac{\partial \mathcal{L}}{\partial r} &= 4\pi r + 2\pi h - 2\pi\lambda r h = 0 \implies 2r + h = \lambda r h, \\
\dfrac{\partial \mathcal{L}}{\partial h} &= 2\pi r - \pi\lambda r^2 = 0 \implies \lambda = \dfrac{2}{r}.
\end{align*}
Substituting $\lambda = \dfrac{2}{r}$ into the first equation yields:
$$2r + h = \left(\dfrac{2}{r}\right) r h = 2h \implies h = 2r \quad \left(\dfrac{h}{r} = 2\right).$$
With $V_0 = \pi r^2(2r) = 2\pi r^3$, the unique minimum-area proportions are $r = \left(\dfrac{V_0}{2\pi}\right)^{1/3}$ and $h = 2r$ (diameter equals height).`,
          },
          {
            id: 'prob-5-4-3',
            number: '5.4.3',
            title: String.raw`Parameter Differentiation of a Logarithmic Integral`,
            difficulty: 'Standard',
            promptTex: String.raw`Using Leibniz's rule on $J(\alpha) = \displaystyle\int_0^1 \dfrac{x^\alpha - 1}{\ln x}\,dx$ for $\alpha > -1$, find a closed-form expression for $J(\alpha)$.`,
            hintTex: String.raw`Use $\dfrac{\partial}{\partial\alpha}\left(x^\alpha\right) = x^\alpha \ln x$ to cancel $\ln x$ in the denominator.`,
            solutionTex: String.raw`Differentiating under the integral sign with respect to $\alpha > -1$:
$$J'(\alpha) = \int_0^1 \dfrac{\partial}{\partial \alpha}\!\left(\dfrac{x^\alpha - 1}{\ln x}\right)dx = \int_0^1 \dfrac{x^\alpha \ln x}{\ln x}\,dx = \int_0^1 x^\alpha\,dx = \left[\dfrac{x^{\alpha + 1}}{\alpha + 1}\right]_0^1 = \dfrac{1}{\alpha + 1}.$$
Integrating with respect to $\alpha$ gives $J(\alpha) = \ln(\alpha + 1) + C$. Since $J(0) = \displaystyle\int_0^1 \frac{1 - 1}{\ln x}\,dx = 0$, we obtain $C = 0$ and:
$$J(\alpha) = \int_0^1 \dfrac{x^\alpha - 1}{\ln x}\,dx = \ln(\alpha + 1) \qquad (\alpha > -1).$$`,
          },
          {
            id: 'prob-5-4-4',
            number: '5.4.4',
            title: String.raw`Chemical Equilibrium via Constrained Gibbs Energy Minimization`,
            difficulty: 'Derivation',
            promptTex: String.raw`An ideal gas mixture at fixed $(T, P)$ undergoes the dissociation reaction $\mathrm{A}(g) \rightleftharpoons 2\mathrm{B}(g)$, with molar amounts $n_A, n_B > 0$ constrained by atom conservation $g(n_A, n_B) = n_A + \dfrac{1}{2}n_B = n_0$. Given chemical potentials $\mu_i = \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\neq i}} = \mu_i^\circ(T) + RT\ln\!\left(\dfrac{P_i}{P^\circ}\right)$, use Lagrange multipliers to prove the equilibrium condition $\mu_A = 2\mu_B$ and derive the mass-action law $K_P = \dfrac{(P_B/P^\circ)^2}{P_A/P^\circ} = e^{-\Delta_r G^\circ/(RT)}$, where $\Delta_r G^\circ = 2\mu_B^\circ - \mu_A^\circ$.`,
            solutionTex: String.raw`Set up the Lagrangian $\mathcal{L}(n_A, n_B, \lambda) = G(n_A, n_B) - \lambda\left(n_A + \dfrac{1}{2}n_B - n_0\right)$ and enforce stationarity at fixed $(T, P)$:
\begin{align*}
\dfrac{\partial \mathcal{L}}{\partial n_A} &= \left(\dfrac{\partial G}{\partial n_A}\right)_{T,P,n_B} - \lambda = \mu_A - \lambda = 0 \implies \mu_A = \lambda, \\
\dfrac{\partial \mathcal{L}}{\partial n_B} &= \left(\dfrac{\partial G}{\partial n_B}\right)_{T,P,n_A} - \dfrac{1}{2}\lambda = \mu_B - \dfrac{1}{2}\lambda = 0 \implies 2\mu_B = \lambda.
\end{align*}
Eliminating $\lambda$ gives the exact chemical equilibrium criterion $\Delta_r G = 2\mu_B - \mu_A = 0$, or $\mu_A = 2\mu_B$. Substituting $\mu_i = \mu_i^\circ + RT\ln(P_i/P^\circ)$ yields:
$$0 = (2\mu_B^\circ - \mu_A^\circ) + RT\ln\!\left[\dfrac{(P_B/P^\circ)^2}{P_A/P^\circ}\right] = \Delta_r G^\circ + RT\ln K_P,$$
which rearranges directly to $K_P = e^{-\Delta_r G^\circ / (RT)}$.`,
          },
        ],
        formulaSheet: [
          {
            name: '2D Hessian Determinant Test',
            formulaTex: String.raw`\displaystyle D = f_{xx}f_{yy} - f_{xy}^2 \quad \text{at } \nabla f = \mathbf{0}`,
            conditionNote: String.raw`$D > 0, f_{xx} > 0$: min; $D > 0, f_{xx} < 0$: max; $D < 0$: saddle (transition state)`,
          },
          {
            name: 'Lagrange Multiplier Condition',
            formulaTex: String.raw`\displaystyle \nabla f(\mathbf{x}) = \sum_{k=1}^{m} \lambda_k \nabla g_k(\mathbf{x}), \qquad g_k(\mathbf{x}) = c_k`,
            conditionNote: String.raw`Requires linearly independent constraint gradients $\nabla g_k$; check boundaries separately`,
          },
          {
            name: 'Leibniz Integral Rule',
            formulaTex: String.raw`\displaystyle \dfrac{d}{d\alpha}\int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx = f(v,\alpha)v'(\alpha) - f(u,\alpha)u'(\alpha) + \int_{u(\alpha)}^{v(\alpha)} \dfrac{\partial f}{\partial \alpha}\,dx`,
            conditionNote: String.raw`Boundary terms vanish when limits $u, v$ are independent of $\alpha$`,
          },
          {
            name: 'Canonical Boltzmann Probability',
            formulaTex: String.raw`\displaystyle p_i = \dfrac{e^{-\beta E_i}}{Z}, \qquad Z = \sum_i e^{-\beta E_i}, \qquad \langle E\rangle = -\dfrac{\partial \ln Z}{\partial \beta}`,
            conditionNote: String.raw`Maximizes entropy $S = -k_B \sum p_i\ln p_i$ at fixed $\langle E\rangle$ with $\beta = 1/(k_B T)$`,
          },
          {
            name: 'Chemical Equilibrium Mass-Action Criterion',
            formulaTex: String.raw`\displaystyle \Delta_r G = \sum_i \nu_i \mu_i = 0 \implies K = \exp\!\left(-\dfrac{\Delta_r G^\circ}{R T}\right)`,
            conditionNote: String.raw`Derived by minimizing $G(\{n_i\})$ at constant $(T, P)$ under elemental conservation`,
          },
        ],
        commonMistakes: [
          String.raw`Checking only $f_{xx} > 0$ without checking $D = f_{xx}f_{yy} - f_{xy}^2 > 0$: a steep negative $f_{xy}^2$ can still turn a point into a saddle!`,
          String.raw`Forgetting to solve the constraint equation $g(\mathbf{x}) = c$ alongside $\nabla f = \lambda \nabla g$, or assuming $\lambda$ cannot vanish ($\lambda = 0$ occurs whenever an unconstrained stationary point happens to lie on $g = c$).`,
          String.raw`Dropping the endpoint derivative terms $f(v(\alpha), \alpha)v'(\alpha) - f(u(\alpha), \alpha)u'(\alpha)$ when the integration limits themselves depend on $\alpha$.`,
          String.raw`Differentiating under an improper integral without verifying convergence of $\int |\partial f/\partial \alpha|\,dx$ (e.g., differentiating $\int_0^\infty \sin(\alpha x)\,dx$ blindly without an $e^{-\epsilon x}$ convergence factor).`,
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Multiple Integrals',
    subtitle:
      'Iterated Fubini double integrals, 3D mass and inertia tensors, polar/cylindrical/spherical Jacobians, orbital normalization, and surface integrals.',
    sections: [
      {
        id: '6-1',
        chapterNumber: 6,
        sectionCode: '6.1',
        title: "Double Integrals, Fubini's Theorem, and Order Reversal",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['4-2', '4-4'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: '2D rectangular box normalization and separable expectation values over [0, L_x] x [0, L_y].',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Two-dimensional state integrals and area-bounded thermodynamic cycle regions.',
          },
        ],
        learningObjectives: [
          String.raw`Interpret $\iint_D f(x, y)\,dA$ geometrically as signed volume and physically as total mass, charge, or probability over a 2D domain $D$.`,
          String.raw`Set up iterated Cartesian integrals over Type I ($dy\,dx$) and Type II ($dx\,dy$) regions and apply separability over rectangles.`,
          String.raw`Reverse the order of integration via Fubini's theorem by sketching $D$ and reslicing to evaluate integrals with non-elementary inner antiderivatives.`,
          String.raw`Normalize 2D quantum particle-in-a-box wavefunctions and joint probability densities over rectangular and triangular domains.`,
        ],
        overviewTex: String.raw`Single integrals accumulate a quantity along one line segment $[a, b]$. In physical chemistry and applied mathematics, we constantly accumulate densities across two-dimensional planes and surfaces: electron probability $|\psi(x, y)|^2$ inside a quantum well, surface catalyst loading $\sigma(x, y)$ on an electrode, or joint molecular velocity probability $P(v_x, v_y)$ in a planar gas.

Section 6.1 formulates double integrals $\iint_D f(x, y)\,dA$ via 2D Riemann sums and applies Fubini's Theorem to evaluate them as iterated integrals. Sketching the region $D$ and reversing integration order between $dy\,dx$ and $dx\,dy$ turns integrals like $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$ into quick, direct computations.`,
        lectureBlocks: [
          {
            id: '6-1-fubini-iterated',
            heading: "Riemann Double Integrals, Fubini's Theorem, and Iterated Limits",
            bodyTex: String.raw`Partition a bounded region $D \subset \mathbb{R}^2$ into small rectangles of area $\Delta A_{ij} = \Delta x_i\,\Delta y_j$. Summing $f(x_i^*, y_j^*)\,\Delta A_{ij}$ over all cells inside $D$ and refining the mesh defines the **double integral**:
$$\iint_D f(x, y)\,dA = \lim_{\Delta x, \Delta y \to 0} \sum_{i, j} f(x_i^*, y_j^*)\,\Delta x_i\,\Delta y_j.$$
When $f(x, y) \ge 0$, $\iint_D f\,dA$ equals the volume under the surface $z = f(x, y)$ above $D$; when $f(x, y) \equiv 1$, $\iint_D 1\,dA = \operatorname{Area}(D)$.

\begin{theorem}[Fubini's Theorem for Rectangular & Bounded Domains]
If $f(x, y)$ is continuous on a region $D$:
\begin{enumerate}
  \item \textbf{Type I ($y$-simple, vertical slices):} If $D = \{(x, y) : a \le x \le b,\; g_1(x) \le y \le g_2(x)\}$, then
  $$\iint_D f(x, y)\,dA = \int_a^b \left[\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right] dx.$$
  \item \textbf{Type II ($x$-simple, horizontal slices):} If $D = \{(x, y) : c \le y \le d,\; h_1(y) \le x \le h_2(y)\}$, then
  $$\iint_D f(x, y)\,dA = \int_c^d \left[\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right] dy.$$
  \item \textbf{Separable Rectangles:} On $R = [a, b] \times [c, d]$, if $f(x, y) = p(x)\,q(y)$, the double integral factors immediately:
  $$\int_a^b \int_c^d p(x)q(y)\,dy\,dx = \left(\int_a^b p(x)\,dx\right)\left(\int_c^d q(y)\,dy\right).$$
\end{enumerate}
\end{theorem}`,
          },
          {
            id: '6-1-reversal-symmetry',
            heading: 'Reversing Integration Order and Parity Symmetry',
            bodyTex: String.raw`In any iterated integral, the **outer limits must be constants**, while the **inner limits depend only on the outer variable**. When an inner integral has no elementary antiderivative (such as $\int e^{-x^2}\,dx$, $\int \frac{\sin y}{y}\,dy$, or $\int \cos(x^2)\,dx$) or splits into multiple awkward pieces, **reverse the order of integration** using a three-step geometric protocol:
\begin{enumerate}
  \item \textbf{Extract inequalities:} Read off the outer constant range and inner curve bounds directly from the given iterated integral.
  \item \textbf{Sketch the region $D$:} Plot every boundary curve, compute their intersection points, and shade the interior $D$.
  \item \textbf{Reslice orthogonally:} Draw a strip parallel to the new inner variable (horizontal for $dx\,dy$, vertical for $dy\,dx$) to read off its entry curve, exit curve, and the new outer constant span.
\end{enumerate}
Always check **symmetry** before integrating: if $D$ is symmetric across the $y$-axis ($(-x, y) \in D$ whenever $(x, y) \in D$), then $\iint_D f(x, y)\,dA = 0$ whenever $f(-x, y) = -f(x, y)$ (odd in $x$), and $\iint_D f\,dA = 2\iint_{D_+} f\,dA$ whenever $f(-x, y) = f(x, y)$ (even in $x$).`,
          },
          {
            id: '6-1-quantum-joint-density',
            heading: 'Chemistry Link: 2D Quantum Wells and Joint Probability Distributions',
            bodyTex: String.raw`For a particle of mass $m$ confined to a two-dimensional rectangular quantum corral or conjugated graphene nano-island $[0, L_x] \times [0, L_y]$, the stationary eigenstates separate as $\psi_{n_x, n_y}(x, y) = \psi_{n_x}(x)\,\psi_{n_y}(y) = A \sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$. Because the domain is rectangular and $|\psi|^2$ factors, **normalization** reduces to a product of two 1D integrals:
$$\int_0^{L_x}\int_0^{L_y} |\psi_{n_x, n_y}(x, y)|^2\,dy\,dx = |A|^2 \left(\int_0^{L_x} \sin^2\!\dfrac{n_x\pi x}{L_x}\,dx\right)\left(\int_0^{L_y} \sin^2\!\dfrac{n_y\pi y}{L_y}\,dy\right) = 1.$$
By contrast, when two coordinates are coupled through a triangular or circular constraint (such as mole fractions $x_1 + x_2 \le 1$ with $x_1, x_2 \ge 0$, or kinetic energies $E_1 + E_2 \le E_{\mathrm{tot}}$ in Rice–Ramsperger–Kassel–Marcus unimolecular rate theory), the integration limits become coupled and Fubini slicing over non-rectangular regions is mandatory.`,
          },
        ],
        visualId: 'double-integral-fubini',
        workedExamples: [
          {
            id: 'ex-6-1-1',
            number: 'Example 6.1.1',
            title: String.raw`Evaluating $\iint_D (x + 2y)\,dA$ in Both Fubini Orders`,
            promptTex: String.raw`Evaluate $I = \displaystyle\iint_D (x + 2y)\,dA$ over the region $D$ bounded by $y = x^2$ and $y = x$ in both orders ($dy\,dx$ and $dx\,dy$) to verify Fubini's theorem.`,
            stepsNote: String.raw`Find the intersection points of $y = x^2$ and $y = x$ first so both vertical and horizontal bounds are exact.`,
            solutionTex: String.raw`\textbf{Step 1: Locate intersections.}
Setting $x^2 = x$ gives $x(x - 1) = 0$, so the curves intersect at $(0, 0)$ and $(1, 1)$. On $[0, 1]$, $x^2 \le x$, so $y = x$ forms the upper boundary and $y = x^2$ forms the lower boundary.

\textbf{Step 2: Type I order ($dy\,dx$).}
\begin{align*}
I &= \int_0^1 \int_{x^2}^x (x + 2y)\,dy\,dx \\
&= \int_0^1 \Bigl[xy + y^2\Bigr]_{y=x^2}^{y=x}\,dx \\
&= \int_0^1 \bigl[(x^2 + x^2) - (x^3 + x^4)\bigr]\,dx \\
&= \int_0^1 (2x^2 - x^3 - x^4)\,dx = \left[\dfrac{2}{3}x^3 - \dfrac{1}{4}x^4 - \dfrac{1}{5}x^5\right]_0^1 = \dfrac{40 - 15 - 12}{60} = \dfrac{13}{60}.
\end{align*}

\textbf{Step 3: Type II order ($dx\,dy$).}
Solving for $x$ gives $y \le x \le \sqrt{y}$ for $0 \le y \le 1$:
\begin{align*}
I &= \int_0^1 \int_y^{\sqrt{y}} (x + 2y)\,dx\,dy \\
&= \int_0^1 \left[\dfrac{1}{2}x^2 + 2xy\right]_{x=y}^{x=\sqrt{y}}\,dy \\
&= \int_0^1 \left(\dfrac{1}{2}y + 2y^{3/2} - \dfrac{5}{2}y^2\right)dy = \left[\dfrac{1}{4}y^2 + \dfrac{4}{5}y^{5/2} - \dfrac{5}{6}y^3\right]_0^1 = \dfrac{15 + 48 - 50}{60} = \dfrac{13}{60}.
\end{align*}`,
          },
          {
            id: 'ex-6-1-2',
            number: 'Example 6.1.2',
            title: String.raw`Reversing Order to Evaluate $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$`,
            promptTex: String.raw`Evaluate the iterated integral $\displaystyle I = \int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$ by sketching the domain and reversing the order of integration.`,
            stepsNote: String.raw`Although $\int e^{-x^2}\,dx$ cannot be written in elementary functions, integrating first with respect to $y$ produces a factor of $x$ that enables $u = x^2$.`,
            solutionTex: String.raw`\textbf{Step 1: Read the inequalities and sketch $D$.}
The given limits describe $0 \le y \le 1$ and $y \le x \le 1$, which is the lower-right triangle bounded by $x = y$, $y = 0$, and $x = 1$.

\textbf{Step 2: Reslice vertically ($dy\,dx$).}
For fixed $x \in [0, 1]$, a vertical slice rises from $y = 0$ up to $y = x$:
$$I = \int_0^1 \int_0^x e^{-x^2}\,dy\,dx.$$

\textbf{Step 3: Integrate.}
Since $e^{-x^2}$ is constant during the inner $y$-integration:
$$I = \int_0^1 x\,e^{-x^2}\,dx = \left[-\dfrac{1}{2}e^{-x^2}\right]_0^1 = \dfrac{1}{2}\left(1 - e^{-1}\right) \approx 0.3161.$$`,
          },
          {
            id: 'ex-6-1-3',
            number: 'Example 6.1.3',
            title: String.raw`2D Particle-in-a-Box Normalization and Coupled Phase-Space Average`,
            promptTex: String.raw`(a) Find the positive normalization constant $A$ for the 2D box eigenstate $\psi_{n_x, n_y}(x, y) = A \sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$ on $R = [0, L_x] \times [0, L_y]$.
(b) In a simplified microcanonical two-mode reaction model, two dimensionless mode energies $(x, y)$ lie uniformly over the simplex $T = \{(x, y) : x \ge 0,\; y \ge 0,\; x + y \le E\}$. Compute the average product $\langle xy \rangle = \dfrac{\iint_T xy\,dA}{\iint_T 1\,dA}$.`,
            solutionTex: String.raw`\textbf{Part (a): Rectangular separability.}
Using $\displaystyle\int_0^L \sin^2\!\left(\dfrac{n\pi u}{L}\right)du = \dfrac{L}{2}$ for any positive integer $n$:
$$1 = \int_0^{L_x}\int_0^{L_y} A^2 \sin^2\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin^2\!\left(\dfrac{n_y\pi y}{L_y}\right)dy\,dx = A^2 \left(\dfrac{L_x}{2}\right)\left(\dfrac{L_y}{2}\right),$$
so $A = \dfrac{2}{\sqrt{L_x L_y}}$.

\textbf{Part (b): Simplex integration.}
The area of the triangle $0 \le y \le E - x$, $0 \le x \le E$ is $\operatorname{Area}(T) = \dfrac{1}{2}E^2$. Now evaluate the numerator:
\begin{align*}
\iint_T xy\,dA &= \int_0^E x \left[\int_0^{E-x} y\,dy\right]dx = \dfrac{1}{2}\int_0^E x(E - x)^2\,dx \\
&= \dfrac{1}{2}\int_0^E (E^2 x - 2E x^2 + x^3)\,dx = \dfrac{1}{2}\left[\dfrac{E^4}{2} - \dfrac{2E^4}{3} + \dfrac{E^4}{4}\right] = \dfrac{E^4}{24}.
\end{align*}
Dividing by $\operatorname{Area}(T) = \dfrac{E^2}{2}$ gives $\langle xy \rangle = \dfrac{E^4/24}{E^2/2} = \dfrac{E^2}{12}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-1-1',
            number: '6.1.1',
            title: String.raw`Order Reversal with $\cos(x^2)$`,
            difficulty: 'Foundational',
            promptTex: String.raw`Sketch the domain of integration and evaluate $\displaystyle \int_0^2 \int_{y^2}^4 y\cos(x^2)\,dx\,dy$ by reversing the order of integration.`,
            hintTex: String.raw`Notice $x = y^2$ with $y \ge 0$ means $0 \le y \le \sqrt{x}$ for $0 \le x \le 4$.`,
            solutionTex: String.raw`The region is $0 \le x \le 4$ and $0 \le y \le \sqrt{x}$. Reversing the order gives:
\begin{align*}
\int_0^4 \int_0^{\sqrt{x}} y\cos(x^2)\,dy\,dx &= \int_0^4 \cos(x^2)\left[\dfrac{y^2}{2}\right]_0^{\sqrt{x}}dx \\
&= \dfrac{1}{2}\int_0^4 x\cos(x^2)\,dx = \dfrac{1}{4}\Bigl[\sin(x^2)\Bigr]_0^4 = \dfrac{1}{4}\sin(16).
\end{align*}`,
          },
          {
            id: 'prob-6-1-2',
            number: '6.1.2',
            title: String.raw`Sine-Ratio Order Reversal`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the iterated integral $\displaystyle I = \int_0^{\pi/2} \int_x^{\pi/2} \dfrac{\sin y}{y}\,dy\,dx$.`,
            hintTex: String.raw`In the $xy$-plane, $0 \le x \le \pi/2$ and $x \le y \le \pi/2$ describes the triangle $0 \le x \le y \le \pi/2$.`,
            solutionTex: String.raw`Rewriting $0 \le x \le y \le \pi/2$ with $y$ as the outer variable gives $0 \le y \le \pi/2$ and $0 \le x \le y$:
$$I = \int_0^{\pi/2} \int_0^y \dfrac{\sin y}{y}\,dx\,dy = \int_0^{\pi/2} \dfrac{\sin y}{y}\cdot y\,dy = \int_0^{\pi/2} \sin y\,dy = \Bigl[-\cos y\Bigr]_0^{\pi/2} = 1.$$`,
          },
          {
            id: 'prob-6-1-3',
            number: '6.1.3',
            title: String.raw`Choosing the Optimal Slicing Direction Over a Triangle`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle \iint_D x\,dA$, where $D$ is the triangle bounded by $y = 0$, $y = 2x$, and $x + y = 3$.`,
            hintTex: String.raw`Integrate $dx\,dy$ so the triangle requires only a single iterated integral from $x = y/2$ to $x = 3 - y$.`,
            solutionTex: String.raw`The lines $y = 2x$ and $x + y = 3$ intersect at $(1, 2)$, while $y = 0$ meets them at $(0, 0)$ and $(3, 0)$. Using horizontal slices ($0 \le y \le 2$, $\frac{y}{2} \le x \le 3 - y$):
\begin{align*}
\iint_D x\,dA &= \int_0^2 \int_{y/2}^{3-y} x\,dx\,dy = \dfrac{1}{2}\int_0^2 \left[(3 - y)^2 - \dfrac{y^2}{4}\right]dy \\
&= \dfrac{1}{2}\int_0^2 \left(9 - 6y + \dfrac{3}{4}y^2\right)dy = \dfrac{1}{2}\left[9y - 3y^2 + \dfrac{1}{4}y^3\right]_0^2 = \dfrac{1}{2}(18 - 12 + 2) = 4.
\end{align*}`,
          },
          {
            id: 'prob-6-1-4',
            number: '6.1.4',
            title: String.raw`2D Quantum Corral Quadrant Probability and Orthogonality`,
            difficulty: 'Derivation',
            promptTex: String.raw`For the normalized 2D particle-in-a-box states $\psi_{n_x, n_y}(x, y) = \dfrac{2}{\sqrt{L_x L_y}}\sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$:
(a) Compute the probability of finding the $(1, 1)$ ground-state particle inside the lower-left quadrant $[0, L_x/2] \times [0, L_y/2]$.
(b) Prove orthogonality $\displaystyle \iint_R \psi_{1, 1}(x, y)\,\psi_{1, 2}(x, y)\,dA = 0$ over $R = [0, L_x] \times [0, L_y]$.`,
            solutionTex: String.raw`\textbf{Part (a): Quadrant probability.}
By separability over $[0, L_x/2] \times [0, L_y/2]$:
$$P = \left(\dfrac{2}{L_x}\int_0^{L_x/2} \sin^2\!\dfrac{\pi x}{L_x}\,dx\right)\left(\dfrac{2}{L_y}\int_0^{L_y/2} \sin^2\!\dfrac{\pi y}{L_y}\,dy\right).$$
Since $\sin^2(\pi u/L) = \frac{1}{2}\bigl(1 - \cos(2\pi u/L)\bigr)$ integrates over $[0, L/2]$ to $\frac{L}{4}$, each parenthetical factor equals $\dfrac{2}{L}\cdot\dfrac{L}{4} = \dfrac{1}{2}$, giving $P = \dfrac{1}{2}\cdot\dfrac{1}{2} = \dfrac{1}{4}$ (matching fourfold box symmetry).

\textbf{Part (b): Orthogonality.}
Factoring the rectangular integral separates the $x$ and $y$ integrals:
$$\iint_R \psi_{1,1}\psi_{1,2}\,dA = \left(\dfrac{2}{L_x}\int_0^{L_x}\sin^2\!\dfrac{\pi x}{L_x}\,dx\right)\left(\dfrac{2}{L_y}\int_0^{L_y}\sin\!\dfrac{\pi y}{L_y}\sin\!\dfrac{2\pi y}{L_y}\,dy\right) = 1 \cdot 0 = 0,$$
because $\sin u \sin 2u = \frac{1}{2}(\cos u - \cos 3u)$ vanishes identically when integrated over $[0, \pi]$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Fubini Type I & Type II Reduction',
            formulaTex: String.raw`\displaystyle \int_a^b \int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\,dx = \int_c^d \int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\,dy`,
            conditionNote: String.raw`Valid when $f$ is continuous on the bounded region $D$; always sketch $D$ before swapping limits`,
          },
          {
            name: 'Separable Rectangular Integral',
            formulaTex: String.raw`\displaystyle \int_a^b \int_c^d p(x)q(y)\,dy\,dx = \left(\int_a^b p(x)\,dx\right)\left(\int_c^d q(y)\,dy\right)`,
            conditionNote: String.raw`Requires constant limits AND a multiplicatively factored integrand`,
          },
          {
            name: '2D Average Value & Density Integral',
            formulaTex: String.raw`\displaystyle f_{\mathrm{avg}} = \dfrac{1}{\operatorname{Area}(D)}\iint_D f(x, y)\,dA, \qquad M = \iint_D \sigma(x, y)\,dA`,
            conditionNote: String.raw`Gives mean value over $D$ or total mass/charge from areal density $\sigma(x, y)$`,
          },
        ],
        commonMistakes: [
          String.raw`Blindly swapping $\int_a^b \int_{g_1(x)}^{g_2(x)}$ to $\int_{g_1(x)}^{g_2(x)} \int_a^b$ without solving for the inverse boundaries on a sketch (outer limits must always be constants!).`,
          String.raw`Applying rectangular separability $\iint p(x)q(y)\,dA = (\int p\,dx)(\int q\,dy)$ over a non-rectangular triangle or disk where limits depend on $x$ or $y$.`,
          String.raw`Claiming $\iint_D f\,dA = 0$ by odd parity when the domain $D$ itself is not symmetric across the reflection axis.`,
        ],
      },
      {
        id: '6-2',
        chapterNumber: 6,
        sectionCode: '6.2',
        title: 'Triple Integrals, Mass, Centroids, and Moments of Inertia',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['6-1'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Center of mass and principal moments of inertia (I_a, I_b, I_c) that classify rotational spectra.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Three-dimensional integration of electron density rho(x,y,z) and charge moments.',
          },
        ],
        learningObjectives: [
          String.raw`Set up 3D Cartesian triple integrals $\iiint_V f(x, y, z)\,dz\,dy\,dx$ by projecting a solid $V$ onto a 2D shadow domain $D_{xy}$.`,
          String.raw`Compute total mass, total charge, geometric centroids, and centers of mass $\bar{\mathbf{r}} = \dfrac{1}{M}\iiint_V \mathbf{r}\,\rho\,dV$ for inhomogeneous bodies.`,
          String.raw`Evaluate moments of inertia $I_z = \iiint_V (x^2 + y^2)\rho\,dV$, and apply Steiner's parallel-axis theorem and the perpendicular-axis theorem.`,
          String.raw`Connect moments of inertia and reduced mass directly to molecular rotational constants $B = \dfrac{h}{8\pi^2 c I}$ and rigid-rotor energy levels.`,
        ],
        overviewTex: String.raw`Moving from two dimensions to three dimensions replaces area elements $dA = dx\,dy$ with the Cartesian volume element $dV = dx\,dy\,dz$. Extending iterated integration into three dimensions, triple integrals evaluate 3D volumes, total mass or electron charge from variable density $\rho(x, y, z)$, centers of mass, and **moments of inertia**.

In physical chemistry and spectroscopy, rotational energy spacings $E_J = \dfrac{\hbar^2}{2I}J(J+1)$ and microwave rotational constants $B = \dfrac{h}{8\pi^2 c I}$ depend inversely on the principal moments of inertia $I_a, I_b, I_c$. Using moment-of-inertia integrals together with the **parallel-axis theorem** and **perpendicular-axis theorem** provides a clean way to find rotational inertia parameters for both continuous rigid bodies and discrete polyatomic molecules.`,
        lectureBlocks: [
          {
            id: '6-2-triple-projection',
            heading: 'Setting Up 3D Triple Integrals by Shadow Projection',
            bodyTex: String.raw`For a 3D region $V$ bounded below by a surface $z = z_1(x, y)$ and above by $z = z_2(x, y)$, first project every vertical line through $V$ onto its 2D **shadow** $D_{xy}$ in the $xy$-plane:
$$\iiint_V f(x, y, z)\,dV = \iint_{D_{xy}} \left[\int_{z_1(x, y)}^{z_2(x, y)} f(x, y, z)\,dz\right] dA_{xy}.$$
More generally, any of the $3! = 6$ integration orders ($dz\,dy\,dx$, $dx\,dz\,dy$, etc.) may be chosen depending on which coordinate yields the cleanest boundary surfaces and shadow $D$. Once the inner $z$-integral is completed, the remaining double integral over $D_{xy}$ is handled by Section 6.1.`,
          },
          {
            id: '6-2-mass-centroid',
            heading: 'Total Mass, Charge Density, and Centers of Mass',
            bodyTex: String.raw`Given a mass density $\rho(x, y, z)$ (or electron probability density $|\psi(x, y, z)|^2$), the total mass $M$ and **center of mass** coordinates $(\bar{x}, \bar{y}, \bar{z})$ are ratios of first moments to total mass:
$$M = \iiint_V \rho(x, y, z)\,dV, \qquad \bar{x} = \dfrac{1}{M}\iiint_V x\,\rho\,dV, \qquad \bar{y} = \dfrac{1}{M}\iiint_V y\,\rho\,dV, \qquad \bar{z} = \dfrac{1}{M}\iiint_V z\,\rho\,dV.$$
When $\rho$ is constant, $\rho$ cancels between numerator and denominator, reducing $(\bar{x}, \bar{y}, \bar{z})$ to the purely geometric **centroid** $\bar{\mathbf{r}} = \dfrac{1}{\operatorname{Vol}(V)}\iiint_V \mathbf{r}\,dV$. Similarly, in quantum chemistry, the electric dipole expectation value $\langle \boldsymbol{\mu} \rangle = -e\iiint \mathbf{r}\,|\psi|^2\,dV$ is simply the charge-weighted centroid of the electron cloud.`,
          },
          {
            id: '6-2-inertia-theorems',
            heading: 'Moments of Inertia, Parallel-Axis Theorem, and Rotational Spectroscopy',
            bodyTex: String.raw`The **moment of inertia** about any axis measures resistance to angular acceleration and equals the integral of mass times squared perpendicular distance $r_\perp^2$ from that axis:
$$I_x = \iiint_V (y^2 + z^2)\rho\,dV, \qquad I_y = \iiint_V (x^2 + z^2)\rho\,dV, \qquad I_z = \iiint_V (x^2 + y^2)\rho\,dV.$$
Two powerful structural theorems eliminate redundant integrations:

\begin{theorem}[Parallel-Axis (Steiner) &amp; Perpendicular-Axis Theorems]
\begin{enumerate}
  \item \textbf{Parallel-Axis Theorem (any 3D body):} If $I_{\mathrm{cm}}$ is the moment of inertia about an axis passing through the center of mass, then the moment of inertia about a parallel axis displaced by distance $d$ is
  $$I = I_{\mathrm{cm}} + M d^2.$$
  Consequently, $I$ is always strictly minimized when the axis passes through the center of mass ($d = 0$).
  \item \textbf{Perpendicular-Axis Theorem (planar 2D bodies only):} For any flat lamina lying in the $xy$-plane ($z = 0$), the out-of-plane moment satisfies
  $$I_z = I_x + I_y.$$
\end{enumerate}
\end{theorem}
In microwave rotational spectroscopy, a molecule's principal moments $(I_a \le I_b \le I_c)$ determine its rotational constants $B_k = \dfrac{h}{8\pi^2 c I_k}$ (in $\mathrm{cm}^{-1}$). For any planar molecule such as $\mathrm{BF}_3$ or benzene, the perpendicular-axis theorem requires $I_c = I_a + I_b$ (up to small zero-point vibrational inertial defects), immediately distinguishing planar geometries from non-planar ones.`,
          },
        ],
        visualId: 'triple-centroid-inertia',
        workedExamples: [
          {
            id: 'ex-6-2-1',
            number: 'Example 6.2.1',
            title: String.raw`Mass and Center of Mass of an Inhomogeneous Tetrahedron`,
            promptTex: String.raw`Find the total mass $M$ and center of mass $(\bar{x}, \bar{y}, \bar{z})$ of the tetrahedron $T = \{(x, y, z) : x \ge 0,\; y \ge 0,\; z \ge 0,\; x + y + z \le a\}$ with variable density $\rho(x, y, z) = \rho_0 z$.`,
            stepsNote: String.raw`Project $T$ onto the $xy$-plane triangle $x \ge 0, y \ge 0, x + y \le a$, with $0 \le z \le a - x - y$. Notice the symmetry between $x$ and $y$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute total mass $M$.}
\begin{align*}
M &= \rho_0 \int_0^a \int_0^{a-x} \int_0^{a-x-y} z\,dz\,dy\,dx = \dfrac{\rho_0}{2}\int_0^a \int_0^{a-x} (a - x - y)^2\,dy\,dx \\
&= \dfrac{\rho_0}{6}\int_0^a (a - x)^3\,dx = \dfrac{\rho_0 a^4}{24}.
\end{align*}

\textbf{Step 2: Compute $\bar{z}$.}
\begin{align*}
\iiint_T z\,\rho\,dV &= \rho_0 \int_0^a \int_0^{a-x} \int_0^{a-x-y} z^2\,dz\,dy\,dx = \dfrac{\rho_0}{3}\int_0^a \int_0^{a-x} (a - x - y)^3\,dy\,dx \\
&= \dfrac{\rho_0}{12}\int_0^a (a - x)^4\,dx = \dfrac{\rho_0 a^5}{60}.
\end{align*}
Hence $\bar{z} = \dfrac{\rho_0 a^5 / 60}{\rho_0 a^4 / 24} = \dfrac{2}{5}a$ (shifted upward relative to the uniform-density centroid $a/4$ because $\rho$ increases with $z$).

\textbf{Step 3: Compute $\bar{x}$ and $\bar{y}$ by symmetry.}
Since both $T$ and $\rho(x,y,z) = \rho_0 z$ are invariant under swapping $x \leftrightarrow y$, we have $\bar{x} = \bar{y}$:
$$\iiint_T x\,\rho\,dV = \rho_0 \int_0^a x \left[\dfrac{(a - x)^3}{6}\right] dx = \dfrac{\rho_0}{6}\int_0^a (a - u)^3 u\,du = \dfrac{\rho_0 a^5}{120},$$
so $\bar{x} = \bar{y} = \dfrac{\rho_0 a^5 / 120}{\rho_0 a^4 / 24} = \dfrac{a}{5}$. Thus $(\bar{x}, \bar{y}, \bar{z}) = \left(\dfrac{a}{5}, \dfrac{a}{5}, \dfrac{2a}{5}\right)$.`,
          },
          {
            id: 'ex-6-2-2',
            number: 'Example 6.2.2',
            title: String.raw`Moments of Inertia of a Solid Cylinder and Parallel/Perpendicular-Axis Shortcuts`,
            promptTex: String.raw`For a uniform solid cylinder of mass $M$, radius $R$, and height $H$ centered at the origin along the $z$-axis ($x^2 + y^2 \le R^2$, $-H/2 \le z \le H/2$):
(a) Derive $I_z$ and $I_x$ using $dA_{xy} = r\,dr\,d\theta$ and $dz$.
(b) Deduce the thin-disk limit ($H \to 0$) and the moment $I_{\mathrm{edge}}$ about an axis tangent to the cylinder's outer wall parallel to $z$.`,
            solutionTex: String.raw`\textbf{Part (a): Axial moment $I_z$ and transverse moment $I_x$.}
With uniform density $\rho = \dfrac{M}{\pi R^2 H}$:
$$I_z = \rho \int_{-H/2}^{H/2} \int_0^{2\pi} \int_0^R r^2 \cdot r\,dr\,d\theta\,dz = \rho H (2\pi)\dfrac{R^4}{4} = \dfrac{1}{2}(\rho \pi R^2 H)R^2 = \dfrac{1}{2}M R^2.$$
For the transverse $x$-axis ($r_\perp^2 = y^2 + z^2 = r^2\sin^2\theta + z^2$), use $\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$:
\begin{align*}
I_x &= \rho \int_{-H/2}^{H/2} \int_0^{2\pi} \int_0^R (r^2\sin^2\theta + z^2)\,r\,dr\,d\theta\,dz \\
&= \rho \left[ H\cdot \pi\cdot \dfrac{R^4}{4} + 2\pi\cdot \dfrac{R^2}{2}\cdot \dfrac{2(H/2)^3}{3} \right] = M\left(\dfrac{1}{4}R^2 + \dfrac{1}{12}H^2\right).
\end{align*}

\textbf{Part (b): Thin-disk perpendicular-axis check and parallel-axis shift.}
Setting $H \to 0$ gives a flat circular disk with $I_x = I_y = \dfrac{1}{4}MR^2$ and $I_z = \dfrac{1}{2}MR^2$, verifying $I_z = I_x + I_y$. Shifting the $z$-axis to a parallel line on the cylinder rim ($d = R$) by Steiner's theorem gives:
$$I_{\mathrm{edge}} = I_z + M R^2 = \dfrac{1}{2}MR^2 + MR^2 = \dfrac{3}{2}M R^2.$$`,
          },
          {
            id: 'ex-6-2-3',
            number: 'Example 6.2.3',
            title: String.raw`Connecting Steiner's Theorem to Diatomic Reduced Mass ($I_{\mathrm{cm}} = \mu r_e^2$)`,
            promptTex: String.raw`Model a heteronuclear diatomic molecule (such as $\mathrm{H}^{35}\mathrm{Cl}$) as two masses $m_1, m_2$ separated by bond length $r_e$ along the $x$-axis, with $m_1$ at $x = 0$ and $m_2$ at $x = r_e$. Compute $x_{\mathrm{cm}}$ and apply the parallel-axis theorem to prove that the rotational inertia about the center of mass equals $I_{\mathrm{cm}} = \mu r_e^2$, where $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ is the reduced mass.`,
            solutionTex: String.raw`\textbf{Step 1: Locate the center of mass.}
For total mass $M = m_1 + m_2$:
$$x_{\mathrm{cm}} = \dfrac{m_1(0) + m_2(r_e)}{m_1 + m_2} = \dfrac{m_2}{M}r_e.$$

\textbf{Step 2: Apply the parallel-axis theorem from $x = 0$.}
The moment of inertia about an axis perpendicular to the bond passing through $m_1$ at $x = 0$ is simply $I_0 = m_1(0)^2 + m_2 r_e^2 = m_2 r_e^2$. By Steiner's theorem $I_0 = I_{\mathrm{cm}} + M x_{\mathrm{cm}}^2$:
\begin{align*}
I_{\mathrm{cm}} &= I_0 - M x_{\mathrm{cm}}^2 = m_2 r_e^2 - M\left(\dfrac{m_2}{M}r_e\right)^2 \\
&= m_2 r_e^2 \left(1 - \dfrac{m_2}{m_1 + m_2}\right) = \dfrac{m_1 m_2}{m_1 + m_2} r_e^2 = \mu r_e^2.
\end{align*}
Thus isotopic substitution ($\mathrm{DCl}$ vs $\mathrm{HCl}$) alters $\mu$, directly shifting the microwave line spacing $2B = \dfrac{h}{4\pi^2 c I_{\mathrm{cm}}}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-2-1',
            number: '6.2.1',
            title: String.raw`Volume and Centroid of a Uniform Square Pyramid`,
            difficulty: 'Foundational',
            promptTex: String.raw`A uniform square pyramid of height $H$ and base side $a$ occupies $0 \le z \le H$ with $|x| \le \dfrac{a}{2}\left(1 - \dfrac{z}{H}\right)$ and $|y| \le \dfrac{a}{2}\left(1 - \dfrac{z}{H}\right)$. Compute its volume $V$ and vertical centroid $\bar{z}$ using triple integration.`,
            hintTex: String.raw`Integrate $dx\,dy$ first at fixed $z$ to obtain the horizontal cross-sectional area $A(z) = a^2(1 - z/H)^2$, then integrate over $z \in [0, H]$.`,
            solutionTex: String.raw`At fixed height $z$, the square slice has side $a(1 - z/H)$ and area $a^2(1 - z/H)^2$:
$$V = \int_0^H a^2\left(1 - \dfrac{z}{H}\right)^2 dz = a^2 \left[-\dfrac{H}{3}\left(1 - \dfrac{z}{H}\right)^3\right]_0^H = \dfrac{1}{3}a^2 H.$$
With $u = 1 - z/H$ ($z = H(1 - u)$, $dz = -H\,du$):
$$\iiint_V z\,dV = \int_0^H z\,a^2\left(1 - \dfrac{z}{H}\right)^2 dz = a^2 H^2 \int_0^1 (1 - u)u^2\,du = a^2 H^2 \left(\dfrac{1}{3} - \dfrac{1}{4}\right) = \dfrac{a^2 H^2}{12}.$$
Dividing by $V = \frac{1}{3}a^2 H$ yields $\bar{z} = \dfrac{a^2 H^2 / 12}{a^2 H / 3} = \dfrac{H}{4}$.`,
          },
          {
            id: 'prob-6-2-2',
            number: '6.2.2',
            title: String.raw`Inhomogeneous Rectangular Plate Mass, Centroid & Inertia`,
            difficulty: 'Standard',
            promptTex: String.raw`A flat rectangular lamina $[0, a] \times [0, b]$ has variable areal density $\sigma(x, y) = \sigma_0 x y$. Compute its total mass $M$, center of mass $(\bar{x}, \bar{y})$, and out-of-plane moment of inertia $I_z$ about the origin.`,
            solutionTex: String.raw`Because $[0, a] \times [0, b]$ is rectangular and $\sigma$ is separable:
$$M = \sigma_0 \left(\int_0^a x\,dx\right)\left(\int_0^b y\,dy\right) = \dfrac{1}{4}\sigma_0 a^2 b^2.$$
For the center of mass:
$$\bar{x} = \dfrac{\sigma_0 \left(\int_0^a x^2\,dx\right)\left(\int_0^b y\,dy\right)}{M} = \dfrac{\sigma_0 (a^3/3)(b^2/2)}{\sigma_0 a^2 b^2 / 4} = \dfrac{2}{3}a, \qquad \bar{y} = \dfrac{2}{3}b.$$
Using $I_z = I_x + I_y = \iint (x^2 + y^2)\sigma_0 x y\,dx\,dy$:
$$I_z = \sigma_0\left[\left(\int_0^a x^3\,dx\right)\left(\int_0^b y\,dy\right) + \left(\int_0^a x\,dx\right)\left(\int_0^b y^3\,dy\right)\right] = \sigma_0\left(\dfrac{a^4 b^2}{8} + \dfrac{a^2 b^4}{8}\right) = \dfrac{1}{2}M(a^2 + b^2).$$`,
          },
          {
            id: 'prob-6-2-3',
            number: '6.2.3',
            title: String.raw`Proof of Steiner's Parallel-Axis Theorem`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\mathbf{r}_\perp = (x, y)$ denote position perpendicular to the $z$-axis and $\mathbf{r}_{\mathrm{cm}, \perp} = (\bar{x}, \bar{y})$ denote the center of mass in that plane. Derive $I_z = I_{\mathrm{cm}} + M d^2$ for an arbitrary parallel axis displaced to $\mathbf{a} = (a_x, a_y)$ at distance $d = \|\mathbf{r}_{\mathrm{cm}, \perp} - \mathbf{a}\|$ from the center of mass.`,
            solutionTex: String.raw`Write $\mathbf{r}_\perp - \mathbf{a} = (\mathbf{r}_\perp - \mathbf{r}_{\mathrm{cm},\perp}) + (\mathbf{r}_{\mathrm{cm},\perp} - \mathbf{a}) = \mathbf{u} + \mathbf{D}$, where $\|\mathbf{D}\| = d$ is constant. Expanding $\|\mathbf{u} + \mathbf{D}\|^2 = \|\mathbf{u}\|^2 + 2\mathbf{D}\cdot\mathbf{u} + d^2$ inside the mass integral:
$$I_{\mathbf{a}} = \iiint_V \|\mathbf{u}\|^2 \rho\,dV + 2\mathbf{D}\cdot \iiint_V (\mathbf{r}_\perp - \mathbf{r}_{\mathrm{cm},\perp})\rho\,dV + d^2\iiint_V \rho\,dV.$$
By definition of $\mathbf{r}_{\mathrm{cm},\perp}$, $\iiint_V \mathbf{r}_\perp \rho\,dV = M\mathbf{r}_{\mathrm{cm},\perp}$, so the middle cross-term vanishes identically:
$$I_{\mathbf{a}} = I_{\mathrm{cm}} + M d^2.$$`,
          },
          {
            id: 'prob-6-2-4',
            number: '6.2.4',
            title: String.raw`Planar Ring Rotor and Benzene Symmetry Top Identity`,
            difficulty: 'Standard',
            promptTex: String.raw`A planar symmetric molecule (such as benzene, $\mathrm{C}_6\mathrm{H}_6$, approximated by a thin circular ring of mass $M$ and radius $R$ in the $xy$-plane) rotates freely in 3D. Compute $I_z$, use the perpendicular-axis theorem and planar symmetry to find $I_x$ and $I_y$, and deduce the ratio of principal rotational constants $C / B$ (where $C \propto 1/I_z$ and $B \propto 1/I_x$).`,
            solutionTex: String.raw`Every mass element on the ring lies at fixed radius $R$ from the $z$-axis, so:
$$I_z = \int r_\perp^2\,dm = M R^2.$$
Because the ring lies entirely in the $xy$-plane and is rotationally invariant between the $x$- and $y$-axes ($I_x = I_y$), the perpendicular-axis theorem $I_z = I_x + I_y$ gives:
$$2 I_x = M R^2 \implies I_x = I_y = \dfrac{1}{2}M R^2.$$
Since rotational constants satisfy $B \propto \dfrac{1}{I_x}$ and $C \propto \dfrac{1}{I_z}$, we obtain $\dfrac{C}{B} = \dfrac{I_x}{I_z} = \dfrac{1}{2}$, which is the hallmark experimental signature of a planar oblate symmetric top.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Cartesian Mass & Center of Mass',
            formulaTex: String.raw`\displaystyle M = \iiint_V \rho\,dV, \qquad \bar{\mathbf{r}} = \dfrac{1}{M}\iiint_V \mathbf{r}\,\rho\,dV`,
            conditionNote: String.raw`Reduces to geometric centroid when $\rho$ is constant`,
          },
          {
            name: 'Moments of Inertia (Cartesian)',
            formulaTex: String.raw`\displaystyle I_z = \iiint_V (x^2 + y^2)\rho\,dV, \qquad I_x = \iiint_V (y^2 + z^2)\rho\,dV`,
            conditionNote: String.raw`Integrates perpendicular squared distance $r_\perp^2$ weighted by mass density $\rho$`,
          },
          {
            name: "Steiner's Parallel-Axis Theorem",
            formulaTex: String.raw`\displaystyle I = I_{\mathrm{cm}} + M d^2`,
            conditionNote: String.raw`Valid for any 3D body; $d$ is distance between the parallel axis and the center of mass`,
          },
          {
            name: 'Perpendicular-Axis Theorem',
            formulaTex: String.raw`\displaystyle I_z = I_x + I_y \qquad (\text{planar bodies in } z = 0)`,
            conditionNote: String.raw`Applies strictly to 2D flat laminas or planar molecules; fails for 3D solids with $z$-thickness`,
          },
          {
            name: 'Rigid-Rotor Spectroscopic Constant',
            formulaTex: String.raw`\displaystyle E_J = \dfrac{\hbar^2}{2I}J(J + 1), \qquad B = \dfrac{h}{8\pi^2 c I}`,
            conditionNote: String.raw`For diatomic rotors, $I_{\mathrm{cm}} = \mu r_e^2$ with $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$`,
          },
        ],
        commonMistakes: [
          String.raw`Applying the perpendicular-axis theorem $I_z = I_x + I_y$ to a 3D solid (like a cylinder or sphere) instead of only planar ($z = 0$) bodies.`,
          String.raw`Shifting between two non-centroid axes using $I_2 = I_1 + Md^2$ instead of always stepping through the center of mass ($I_1 - Md_1^2 = I_{\mathrm{cm}} = I_2 - Md_2^2$).`,
          String.raw`Forgetting to divide by total mass $M$ when reporting $(\bar{x}, \bar{y}, \bar{z})$ (the numerator alone has units of mass times length).`,
          String.raw`Evaluating $\iiint r_\perp^2\,dV$ without multiplying by density $\rho$, leaving volume units instead of mass $\cdot$ length$^2$.`,
        ],
      },
      {
        id: '6-3',
        chapterNumber: 6,
        sectionCode: '6.3',
        title: 'Change of Variables: Polar, Cylindrical, and Spherical Integrals',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['6-2', '5-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Spherical volume element r^2 sin(theta) dr dtheta dphi for 1s, 2s, 2p orbital normalization and <r>.',
          },
          {
            pageId: 'gas-laws',
            label: 'Kinetic Theory & Gas Laws',
            context: '3D Maxwell-Boltzmann velocity distribution normalized via spherical velocity-space shells.',
          },
          {
            pageId: 'slater-shielding',
            label: 'Slater Rules & Radial Shielding',
            context: 'Radial exponential Slater integrals evaluated in spherical coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Transform double and triple integrals under general curvilinear mappings using the Jacobian determinant factor $|\det J|$.`,
          String.raw`Evaluate Gaussian integrals $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\pi/\alpha}$ and disk/annular integrals via polar coordinates ($dA = r\,dr\,d\theta$).`,
          String.raw`Set up cylindrical ($dV = r\,dr\,d\theta\,dz$) and spherical ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$) integrals cleanly using physics conventions.`,
          String.raw`Normalize 3D hydrogenic atomic orbitals and the Maxwell-Boltzmann speed distribution via spherical shell integration.`,
        ],
        overviewTex: String.raw`Cartesian boxes rarely match atomic, molecular, or statistical geometry. Changing coordinates transforms curved boundaries into simple rectangles or boxes while introducing the local **Jacobian stretching factor** $|\det J|$ inside the integrand.

This section covers the three indispensable curvilinear coordinate systems of chemistry and physics: **polar** ($dA = r\,dr\,d\theta$, which unlocks the Gaussian integral trick), **cylindrical** ($dV = r\,dr\,d\theta\,dz$), and **spherical** ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, which separates radial wavefunctions $R_{nl}(r)$ from spherical harmonics $Y_l^m(\theta, \phi)$ and converts 3D Maxwell-Boltzmann velocity vectors into molecular speeds).`,
        lectureBlocks: [
          {
            id: '6-3-jacobian-transformation',
            heading: 'General Jacobian Change of Variables in 2D and 3D',
            bodyTex: String.raw`As derived in Section 5.3, an invertible smooth mapping $(x, y) = \bigl(x(u, v), y(u, v)\bigr)$ maps an infinitesimal rectangle of area $du\,dv$ in parameter space to a parallelogram of area $\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$ in physical space:
$$\iint_R f(x, y)\,dx\,dy = \iint_{R^*} f\bigl(x(u, v), y(u, v)\bigr)\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv.$$
In three dimensions, $\iiint_V f(x, y, z)\,dx\,dy\,dz = \iiint_{V^*} f(\mathbf{r}(u,v,w))\left|\dfrac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw$. Whenever you define a linear substitution $u = ax + by$, $v = cx + dy$, remember that the reciprocal identity gives $\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| = \left|\dfrac{\partial(u, v)}{\partial(x, y)}\right|^{-1}$, saving you from solving for $x, y$ explicitly just to differentiate.`,
          },
          {
            id: '6-3-polar-cylindrical-gauss',
            heading: 'Polar Coordinates, Cylindrical Coordinates, and the Gaussian Integral',
            bodyTex: String.raw`For **2D polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$) and **3D cylindrical coordinates** ($x = r\cos\theta$, $y = r\sin\theta$, $z = z$), the Jacobian determinant is $r \ge 0$, yielding:
$$dA = r\,dr\,d\theta, \qquad dV = r\,dr\,d\theta\,dz \qquad \bigl(r^2 = x^2 + y^2\bigr).$$
A canonical application of polar coordinate substitution is evaluating the **Gaussian integral** $I = \int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx$ ($\alpha > 0$) by squaring it into a separable 2D integral over $\mathbb{R}^2$ and switching to polar coordinates:
$$I^2 = \left(\int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-\alpha y^2}\,dy\right) = \int_0^{2\pi} \int_0^\infty e^{-\alpha r^2}\,r\,dr\,d\theta = 2\pi \left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha},$$
which yields $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}$ immediately, even though $e^{-\alpha x^2}$ has no elementary antiderivative in 1D!`,
          },
          {
            id: '6-3-spherical-orbitals',
            heading: 'Spherical Coordinates, Solid Angle, and Atomic Orbitals',
            bodyTex: String.raw`In physics/chemistry convention, **spherical coordinates** $(r, \theta, \phi)$ measure radial distance $r \ge 0$, polar colatitude $\theta \in [0, \pi]$ from the $+z$ axis, and azimuthal angle $\phi \in [0, 2\pi)$ around the $z$-axis:
$$x = r\sin\theta\cos\phi, \qquad y = r\sin\theta\sin\phi, \qquad z = r\cos\theta, \qquad dV = r^2\sin\theta\,dr\,d\theta\,d\phi.$$
Note carefully that $\sin\theta \ge 0$ over $[0, \pi]$ and the angular integral over a full sphere gives the solid angle $\int_0^{2\pi} \int_0^\pi \sin\theta\,d\theta\,d\phi = 4\pi$.

In quantum chemistry, hydrogenic wavefunctions factor as $\psi_{nlm}(r, \theta, \phi) = R_{nl}(r)\,Y_l^m(\theta, \phi)$ with normalized spherical harmonics $\int_0^{2\pi}\int_0^\pi |Y_l^m|^2\sin\theta\,d\theta\,d\phi = 1$, leaving the 1D **radial probability density** $P_{nl}(r) = r^2 |R_{nl}(r)|^2$ (or $4\pi r^2 |\psi_{ns}(r)|^2$ for spherically symmetric $s$ orbitals). Similarly, in statistical thermodynamics, integrating the 3D Maxwell-Boltzmann velocity density over spherical shells $4\pi v^2\,dv$ converts Cartesian components $(v_x, v_y, v_z)$ into the 1D speed distribution $f(v)\,dv$.`,
          },
        ],
        visualId: 'curvilinear-multiple-integrals',
        workedExamples: [
          {
            id: 'ex-6-3-1',
            number: 'Example 6.3.1',
            title: String.raw`Normalizing the 3D Maxwell-Boltzmann Speed Distribution & Mean Speed $\langle v \rangle$`,
            promptTex: String.raw`In kinetic molecular theory, the 3D velocity vector $\mathbf{v} = (v_x, v_y, v_z)$ of a gas molecule of mass $m$ at temperature $T$ has unnormalized density $e^{-m(v_x^2 + v_y^2 + v_z^2)/(2k_B T)}$. Using spherical coordinates in velocity space, find the normalized speed distribution $f(v)$ and compute the mean molecular speed $\langle v \rangle$.`,
            stepsNote: String.raw`Write $v = \|\mathbf{v}\|$, let $\beta = m/(2k_B T)$, and integrate over spherical shells $d^3\mathbf{v} = v^2\sin\theta\,dv\,d\theta\,d\phi$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize over $\mathbb{R}^3$ velocity space.}
Let $\alpha = \dfrac{m}{2k_B T}$. Since the integrand depends only on speed $v = \sqrt{v_x^2 + v_y^2 + v_z^2}$, integrating over all angles gives $4\pi$:
$$\iiint_{\mathbb{R}^3} e^{-\alpha v^2}\,d^3\mathbf{v} = 4\pi \int_0^\infty v^2 e^{-\alpha v^2}\,dv.$$
Using integration by parts ($u = v$, $dv' = v e^{-\alpha v^2}\,dv$) and the Gaussian result $\int_0^\infty e^{-\alpha v^2}\,dv = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha}}$:
$$\int_0^\infty v^2 e^{-\alpha v^2}\,dv = \left[-\dfrac{v}{2\alpha}e^{-\alpha v^2}\right]_0^\infty + \dfrac{1}{2\alpha}\int_0^\infty e^{-\alpha v^2}\,dv = \dfrac{1}{4\alpha}\sqrt{\dfrac{\pi}{\alpha}}.$$
Multiplying by $4\pi$ gives $\left(\dfrac{\pi}{\alpha}\right)^{3/2} = \left(\dfrac{2\pi k_B T}{m}\right)^{3/2}$, so the normalized 1D speed distribution is:
$$f(v) = 4\pi \left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-m v^2/(2k_B T)} \qquad (v \ge 0).$$

\textbf{Step 2: Evaluate mean speed $\langle v \rangle$.}
\begin{align*}
\langle v \rangle &= \int_0^\infty v\,f(v)\,dv = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2}\int_0^\infty v^3 e^{-\alpha v^2}\,dv \\
&= 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2} \left(\dfrac{1}{2\alpha^2}\right) \qquad \left(\text{via } u = \alpha v^2,\; \int_0^\infty u e^{-u}\,du = 1\right) \\
&= \dfrac{2}{\sqrt{\pi\alpha}} = \sqrt{\dfrac{8 k_B T}{\pi m}}.
\end{align*}`,
          },
          {
            id: 'ex-6-3-2',
            number: 'Example 6.3.2',
            title: String.raw`Moment of Inertia of a Uniform Solid Sphere via Spherical Coordinates`,
            promptTex: String.raw`Using spherical coordinates $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, derive the moment of inertia $I_z = \dfrac{2}{5}M R^2$ of a uniform solid sphere of radius $R$ and total mass $M = \dfrac{4}{3}\pi R^3 \rho$.`,
            solutionTex: String.raw`\textbf{Step 1: Express $r_\perp^2 = x^2 + y^2$ in spherical coordinates.}
Since $x = r\sin\theta\cos\phi$ and $y = r\sin\theta\sin\phi$, the squared perpendicular distance to the $z$-axis is $x^2 + y^2 = r^2\sin^2\theta$.

\textbf{Step 2: Separate the spherical triple integral.}
Because the limits ($0 \le r \le R$, $0 \le \theta \le \pi$, $0 \le \phi \le 2\pi$) are all constants and the integrand factors:
$$I_z = \rho \int_0^{2\pi} \int_0^\pi \int_0^R (r^2\sin^2\theta)\,r^2\sin\theta\,dr\,d\theta\,d\phi = \rho \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \sin^3\theta\,d\theta\right)\left(\int_0^R r^4\,dr\right).$$

\textbf{Step 3: Evaluate each 1D factor.}
With $\int_0^\pi \sin^3\theta\,d\theta = \int_{-1}^1 (1 - u^2)\,du = \dfrac{4}{3}$ ($u = \cos\theta$):
$$I_z = \rho (2\pi)\left(\dfrac{4}{3}\right)\left(\dfrac{R^5}{5}\right) = \dfrac{8\pi}{15}\rho R^5 = \dfrac{2}{5}\left(\dfrac{4}{3}\pi R^3\rho\right)R^2 = \dfrac{2}{5}M R^2.$$`,
          },
          {
            id: 'ex-6-3-3',
            number: 'Example 6.3.3',
            title: String.raw`Hydrogen $2p_z$ Orbital Normalization and Average Electron Radius $\langle r \rangle$`,
            promptTex: String.raw`The unnormalized hydrogen $2p_z$ wavefunction is $\psi_{2p_z}(r, \theta, \phi) = C\,r\,e^{-r/(2a_0)}\cos\theta$ ($C > 0$). Determine $C$ so that $\iiint_{\mathbb{R}^3} |\psi_{2p_z}|^2\,dV = 1$, and compute the expectation value $\langle r \rangle$.`,
            stepsNote: String.raw`Use the standard gamma factorial identity $\int_0^\infty r^n e^{-r/a_0}\,dr = n!\,a_0^{n+1}$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize in spherical coordinates.}
\begin{align*}
1 &= C^2 \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \cos^2\theta \sin\theta\,d\theta\right)\left(\int_0^\infty r^4 e^{-r/a_0}\,dr\right) \\
&= C^2 (2\pi)\left[-\dfrac{\cos^3\theta}{3}\right]_0^\pi (4!\,a_0^5) = C^2 (2\pi)\left(\dfrac{2}{3}\right)(24\,a_0^5) = 32\pi a_0^5 C^2.
\end{align*}
Solving for $C > 0$ gives $C = \dfrac{1}{4\sqrt{2\pi}\,a_0^{5/2}}$.

\textbf{Step 2: Compute $\langle r \rangle$.}
The angular factors cancel identically against normalization:
$$\langle r \rangle = C^2 (2\pi)\left(\dfrac{2}{3}\right)\int_0^\infty r^5 e^{-r/a_0}\,dr = \dfrac{1}{32\pi a_0^5}\cdot \dfrac{4\pi}{3}\cdot (5!\,a_0^6) = \dfrac{5!}{4!}\,a_0 = 5 a_0.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-3-1',
            number: '6.3.1',
            title: String.raw`Linear Jacobian Transformation Over a Skewed Parallelogram`,
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $\displaystyle \iint_R (x - y)\,dx\,dy$ over the parallelogram $R$ bounded by $x - y = 0$, $x - y = 2$, $x + 2y = 0$, and $x + 2y = 3$.`,
            hintTex: String.raw`Let $u = x - y$ and $v = x + 2y$, compute $\partial(u, v)/\partial(x, y)$, and invert to find $|\partial(x, y)/\partial(u, v)|$.`,
            solutionTex: String.raw`Setting $u = x - y \in [0, 2]$ and $v = x + 2y \in [0, 3]$, the forward Jacobian is:
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & -1 \\ 1 & 2 \end{bmatrix} = 3 \implies dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right|du\,dv = \dfrac{1}{3}\,du\,dv.$$
Integrating over the mapped rectangle $[0, 2] \times [0, 3]$ gives:
$$\iint_R (x - y)\,dx\,dy = \dfrac{1}{3}\int_0^3 \int_0^2 u\,du\,dv = \dfrac{1}{3}\left(\dfrac{2^2}{2}\right)(3) = 2.$$`,
          },
          {
            id: 'prob-6-3-2',
            number: '6.3.2',
            title: String.raw`Polar Integral Over an Off-Center Disk`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle \iint_D \sqrt{x^2 + y^2}\,dA$, where $D$ is the disk $x^2 + y^2 \le 2ax$ ($a > 0$).`,
            hintTex: String.raw`In polar coordinates, $x^2 + y^2 \le 2ax$ becomes $r \le 2a\cos\theta$ for $-\pi/2 \le \theta \le \pi/2$.`,
            solutionTex: String.raw`Converting to polar coordinates ($r \le 2a\cos\theta$, $\theta \in [-\pi/2, \pi/2]$) with $dA = r\,dr\,d\theta$:
\begin{align*}
\iint_D r\,dA &= \int_{-\pi/2}^{\pi/2} \int_0^{2a\cos\theta} r^2\,dr\,d\theta = \dfrac{8a^3}{3}\int_{-\pi/2}^{\pi/2} \cos^3\theta\,d\theta \\
&= \dfrac{16a^3}{3}\int_0^{\pi/2} (1 - \sin^2\theta)\cos\theta\,d\theta = \dfrac{16a^3}{3}\left(1 - \dfrac{1}{3}\right) = \dfrac{32a^3}{9}.
\end{align*}`,
          },
          {
            id: 'prob-6-3-3',
            number: '6.3.3',
            title: String.raw`Cylindrical Volume of a Sphere Pierced by a Cylinder`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the volume inside the sphere $x^2 + y^2 + z^2 = 4$ and outside the cylinder $x^2 + y^2 = 1$ using cylindrical coordinates.`,
            solutionTex: String.raw`In cylindrical coordinates, the solid occupies $1 \le r \le 2$, $0 \le \theta \le 2\pi$, and $-\sqrt{4 - r^2} \le z \le \sqrt{4 - r^2}$:
\begin{align*}
V &= \int_0^{2\pi} \int_1^2 \int_{-\sqrt{4-r^2}}^{\sqrt{4-r^2}} r\,dz\,dr\,d\theta = 4\pi \int_1^2 r\sqrt{4 - r^2}\,dr \\
&= 4\pi \left[-\dfrac{1}{3}(4 - r^2)^{3/2}\right]_1^2 = 4\pi\left(0 + \dfrac{3^{3/2}}{3}\right) = 4\sqrt{3}\,\pi.
\end{align*}`,
          },
          {
            id: 'prob-6-3-4',
            number: '6.3.4',
            title: String.raw`Hydrogen $2s$ Radial Node Probability Check`,
            difficulty: 'Derivation',
            promptTex: String.raw`For the normalized hydrogen $2s$ orbital $\psi_{2s}(r) = \dfrac{1}{4\sqrt{2\pi}\,a_0^{3/2}}\left(2 - \dfrac{r}{a_0}\right)e^{-r/(2a_0)}$:
(a) Verify that $\displaystyle\int_0^\infty 4\pi r^2 |\psi_{2s}(r)|^2\,dr = 1$.
(b) Compute the exact probability $P(r \le 2a_0)$ of finding the electron inside the radial node at $r = 2a_0$.`,
            solutionTex: String.raw`\textbf{Part (a): Normalization.}
Set the dimensionless variable $x = r/a_0$ ($dr = a_0\,dx$). Then:
$$\int_0^\infty 4\pi r^2 |\psi_{2s}|^2\,dr = \dfrac{4\pi}{32\pi}\int_0^\infty x^2(2 - x)^2 e^{-x}\,dx = \dfrac{1}{8}\int_0^\infty (4x^2 - 4x^3 + x^4)e^{-x}\,dx.$$
Using $\int_0^\infty x^n e^{-x}\,dx = n!$, this equals $\dfrac{1}{8}\bigl(4(2!) - 4(3!) + 4!\bigr) = \dfrac{1}{8}(8 - 24 + 24) = 1$.

\textbf{Part (b): Inner-node probability.}
Verify by differentiating that $\dfrac{d}{dx}\bigl[-(x^4 + 4x^2 + 8x + 8)e^{-x}\bigr] = (x^4 - 4x^3 + 4x^2)e^{-x}$. Evaluating between $x = 0$ and $x = 2$:
$$P(r \le 2a_0) = \dfrac{1}{8}\Bigl[-(x^4 + 4x^2 + 8x + 8)e^{-x}\Bigr]_0^2 = \dfrac{1}{8}\left(8 - 56e^{-2}\right) = 1 - \dfrac{7}{e^2} \approx 0.0527,$$
showing that nearly $95\%$ of the $2s$ electron density resides beyond the radial node $r = 2a_0$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'General 2D & 3D Jacobian Substitution',
            formulaTex: String.raw`\displaystyle dx\,dy = \left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv, \qquad dx\,dy\,dz = \left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw`,
            conditionNote: String.raw`Remember absolute value $|\det J|$; inverse Jacobian satisfies $\partial(x,y)/\partial(u,v) = [\partial(u,v)/\partial(x,y)]^{-1}$`,
          },
          {
            name: 'Polar & Cylindrical Volume Elements',
            formulaTex: String.raw`\displaystyle dA = r\,dr\,d\theta, \qquad dV = r\,dr\,d\theta\,dz \qquad (x = r\cos\theta,\; y = r\sin\theta)`,
            conditionNote: String.raw`Include $r \ge 0$ in every integrand before integrating over $r$`,
          },
          {
            name: 'Spherical Volume Element (Physics Convention)',
            formulaTex: String.raw`\displaystyle dV = r^2\sin\theta\,dr\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi)`,
            conditionNote: String.raw`Full-sphere angular integral gives $\int_0^{2\pi}\int_0^\pi \sin\theta\,d\theta\,d\phi = 4\pi$`,
          },
          {
            name: 'Gaussian Integral & Gamma Exponential Identity',
            formulaTex: String.raw`\displaystyle \int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}, \qquad \int_0^\infty r^n e^{-r/a_0}\,dr = n!\,a_0^{n+1}`,
            conditionNote: String.raw`First proved via polar $I^2$; second evaluates Slater & hydrogenic radial expectations`,
          },
          {
            name: 'Radial Probability Density',
            formulaTex: String.raw`\displaystyle P_{nl}(r)\,dr = r^2 |R_{nl}(r)|^2\,dr = 4\pi r^2 |\psi_{ns}(r)|^2\,dr`,
            conditionNote: String.raw`Peaks at most probable radius $r_{\mathrm{mp}}$ ($= a_0$ for H $1s$)`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the Jacobian stretching factor $r$ in polar/cylindrical coordinates or $r^2\sin\theta$ in spherical coordinates.`,
          String.raw`Confusing the physics colatitude angle $\theta \in [0, \pi]$ (measured from $+z$) with the azimuthal angle $\phi \in [0, 2\pi)$ (measured in the $xy$-plane).`,
          String.raw`Evaluating $\theta$ from $0$ to $2\pi$ when integrating over a full sphere, which doubles the negative hemisphere ($\sin\theta < 0$ on $(\pi, 2\pi)$) or cancels integrals erroneously.`,
          String.raw`Using $1s$ angular $4\pi$ symmetry for non-$s$ orbitals ($p, d, f$) without integrating the angular factor $|Y_l^m(\theta, \phi)|^2$ properly.`,
        ],
      },
      {
        id: '6-4',
        chapterNumber: 6,
        sectionCode: '6.4',
        title: 'Parametric Surfaces and Surface Integrals',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['6-3', '5-3'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & Solvent Surfaces',
            context: 'Curved surface area elements for van der Waals and solvent-accessible molecular cavities.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Interfacial Energy',
            context: 'Curved droplet interfacial energy gamma d sigma and Gauss-flux boundaries.',
          },
        ],
        learningObjectives: [
          String.raw`Parameterize surfaces $\mathbf{r}(u, v)$ and compute the fundamental cross-product normal $\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v$ and scalar surface element $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$.`,
          String.raw`Derive and apply the explicit graph surface element $d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sec\gamma\,dx\,dy$ and its implicit counterpart $F(x, y, z) = c$.`,
          String.raw`Evaluate surface areas, curved shell masses/centroids, and scalar surface integrals $\iint_S g(x, y, z)\,d\sigma$.`,
          String.raw`Connect scalar surface elements $d\sigma$ directly to oriented vector flux $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ for Chapter 7.`,
        ],
        overviewTex: String.raw`In single-variable calculus, arc length $ds = \sqrt{1 + (y')^2}\,dx$ stretches a horizontal increment $dx$ along a slanted tangent line. Surface integrals generalize arc length to curved two-dimensional surfaces $S \subset \mathbb{R}^3$: a flat coordinate cell $du\,dv$ maps onto a tilted tangent parallelogram of area $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$.

Understanding how $d\sigma$ stretches a shadow area $dx\,dy$ by $\sec\gamma = \sqrt{1 + z_x^2 + z_y^2}$ lets us integrate surface charge densities, interfacial free energies on curved droplets, and spherical shell moments of inertia, while building the exact geometric foundation for flux, Gauss's theorem, and Stokes' theorem in Chapter 7.`,
        lectureBlocks: [
          {
            id: '6-4-parametric-element',
            heading: 'Parametric Surfaces and the Fundamental Cross-Product Element',
            bodyTex: String.raw`Represent a smooth surface $S$ by a vector-valued parameterization $\mathbf{r}(u, v) = \bigl(x(u, v), y(u, v), z(u, v)\bigr)$ over a parameter region $D_{uv}$. Varying $u$ and $v$ independently generates two tangent vectors $\mathbf{r}_u = \dfrac{\partial \mathbf{r}}{\partial u}$ and $\mathbf{r}_v = \dfrac{\partial \mathbf{r}}{\partial v}$ spanning the local tangent plane. The infinitesimal parallelogram spanned by $\mathbf{r}_u\,du$ and $\mathbf{r}_v\,dv$ has area equal to the magnitude of their cross product:
$$d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv, \qquad \text{Area}(S) = \iint_{D_{uv}} \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv.$$
Whenever $\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}$, the surface is smooth and $\hat{\mathbf{n}} = \dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ defines a unit normal vector perpendicular to $S$.`,
          },
          {
            id: '6-4-explicit-secant',
            heading: 'Explicit Surfaces $z = f(x, y)$ and the Secant Tilt Factor',
            bodyTex: String.raw`When $S$ is given explicitly as a graph $z = f(x, y)$ above a shadow region $D_{xy}$, choosing parameters $u = x$ and $v = y$ gives $\mathbf{r}(x, y) = \bigl(x, y, f(x, y)\bigr)$, with tangents $\mathbf{r}_x = (1, 0, f_x)$ and $\mathbf{r}_y = (0, 1, f_y)$. Their cross product is the upward normal $\mathbf{N} = \mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)$, so:
$$d\sigma = \sqrt{1 + \left(\dfrac{\partial f}{\partial x}\right)^2 + \left(\dfrac{\partial f}{\partial y}\right)^2}\,dx\,dy = \sec\gamma\,dx\,dy,$$
where $\gamma$ is the angle between the local surface normal $\mathbf{N}$ and the vertical unit vector $\hat{\mathbf{k}}$, satisfying $\cos\gamma = \dfrac{|\mathbf{N}\cdot\hat{\mathbf{k}}|}{\|\mathbf{N}\|} = \dfrac{1}{\sqrt{1 + f_x^2 + f_y^2}}$. More generally, for an implicit level surface $F(x, y, z) = c$ projecting onto $D_{xy}$, the gradient $\nabla F$ points along the normal, giving the universal projection formula:
$$d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy \qquad \text{(provided } F_z \neq 0\text{)}.$$`,
          },
          {
            id: '6-4-scalar-flux-bridge',
            heading: 'Scalar Surface Integrals, Molecular Surfaces, and Bridge to Vector Flux',
            bodyTex: String.raw`Integrating a scalar field $g(x, y, z)$ (such as surface mass density $\sigma$, electrostatic surface charge density, or solvent-accessible free-energy density $\gamma$) over $S$ simply weights each area patch by $d\sigma$:
$$\iint_S g(x, y, z)\,d\sigma = \iint_{D_{uv}} g\bigl(\mathbf{r}(u, v)\bigr)\,\|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv.$$
Notice the algebraic shortcut coming in Chapter 7: when computing the **oriented flux** of a vector field $\mathbf{F}$ across $S$, the normal vector $\hat{\mathbf{n}} = \dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ cancels the norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ in $d\sigma$, leaving $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$. By contrast, **scalar surface integrals** always retain the full radical factor $\|\mathbf{r}_u \times \mathbf{r}_v\|$ or $\sec\gamma$.`,
          },
        ],
        visualId: 'parametric-surface-area',
        workedExamples: [
          {
            id: 'ex-6-4-1',
            number: 'Example 6.4.1',
            title: String.raw`Surface Area of a Paraboloid Cut by a Horizontal Plane`,
            promptTex: String.raw`Find the surface area of the paraboloid $z = x^2 + y^2$ lying below the plane $z = a^2$ ($a > 0$).`,
            stepsNote: String.raw`Compute $d\sigma$ in Cartesian $(x, y)$ first, then convert the shadow integral over $x^2 + y^2 \le a^2$ to polar coordinates.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the explicit secant factor.}
With $f(x, y) = x^2 + y^2$, the partial derivatives are $f_x = 2x$ and $f_y = 2y$, so:
$$d\sigma = \sqrt{1 + 4x^2 + 4y^2}\,dx\,dy = \sqrt{1 + 4r^2}\,r\,dr\,d\theta.$$

\textbf{Step 2: Integrate over the polar shadow $0 \le r \le a$, $0 \le \theta \le 2\pi$.}
Using $u = 1 + 4r^2$ ($du = 8r\,dr \implies r\,dr = \dfrac{du}{8}$):
\begin{align*}
S &= \int_0^{2\pi} \int_0^a \sqrt{1 + 4r^2}\,r\,dr\,d\theta = 2\pi \cdot \dfrac{1}{8}\int_1^{1+4a^2} u^{1/2}\,du \\
&= \dfrac{\pi}{4}\left[\dfrac{2}{3}u^{3/2}\right]_1^{1+4a^2} = \dfrac{\pi}{6}\Bigl[(1 + 4a^2)^{3/2} - 1\Bigr].
\end{align*}`,
          },
          {
            id: 'ex-6-4-2',
            number: 'Example 6.4.2',
            title: String.raw`Parametric Sphere Area Element and Hollow Shell Moment of Inertia`,
            promptTex: String.raw`Parameterize the sphere of radius $R$ by $\mathbf{r}(\theta, \phi) = R(\sin\theta\cos\phi,\; \sin\theta\sin\phi,\; \cos\theta)$ for $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$. Derive $d\sigma = R^2\sin\theta\,d\theta\,d\phi$ from $\mathbf{r}_\theta \times \mathbf{r}_\phi$, verify $S = 4\pi R^2$, and compute the moment of inertia $I_z = \dfrac{2}{3}M R^2$ of a uniform thin spherical shell.`,
            solutionTex: String.raw`\textbf{Step 1: Tangent vectors and cross product.}
Differentiating $\mathbf{r}(\theta, \phi)$ gives:
$$\mathbf{r}_\theta = R(\cos\theta\cos\phi,\; \cos\theta\sin\phi,\; -\sin\theta), \qquad \mathbf{r}_\phi = R(-\sin\theta\sin\phi,\; \sin\theta\cos\phi,\; 0).$$
Taking the cross product yields:
$$\mathbf{r}_\theta \times \mathbf{r}_\phi = R^2\bigl(\sin^2\theta\cos\phi,\; \sin^2\theta\sin\phi,\; \sin\theta\cos\theta\bigr) = R\sin\theta\,\mathbf{r}(\theta, \phi).$$
Since $\|\mathbf{r}\| = R$ and $\sin\theta \ge 0$ on $[0, \pi]$:
$$d\sigma = \|\mathbf{r}_\theta \times \mathbf{r}_\phi\|\,d\theta\,d\phi = R^2\sin\theta\,d\theta\,d\phi.$$

\textbf{Step 2: Surface area and shell moment of inertia.}
Integrating $1$ over $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$ gives $S = R^2(2\pi)(2) = 4\pi R^2$. With uniform areal density $\sigma_0 = \dfrac{M}{4\pi R^2}$ and perpendicular distance squared $x^2 + y^2 = R^2\sin^2\theta$:
$$I_z = \sigma_0 \int_0^{2\pi} \int_0^\pi (R^2\sin^2\theta)\,R^2\sin\theta\,d\theta\,d\phi = \sigma_0 R^4 (2\pi)\left(\dfrac{4}{3}\right) = \dfrac{2}{3}(4\pi R^2\sigma_0)R^2 = \dfrac{2}{3}M R^2.$$`,
          },
          {
            id: 'ex-6-4-3',
            number: 'Example 6.4.3',
            title: String.raw`Scalar Surface Integral Over a Slanted Plane Inside a Cylinder`,
            promptTex: String.raw`Evaluate the scalar surface integral $\displaystyle \iint_S (x^2 + y^2 + z)\,d\sigma$, where $S$ is the portion of the plane $z = 2 - x - 2y$ lying inside the cylinder $x^2 + y^2 \le 1$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $d\sigma$ on the plane.}
With $z_x = -1$ and $z_y = -2$, the secant factor is constant:
$$d\sigma = \sqrt{1 + (-1)^2 + (-2)^2}\,dx\,dy = \sqrt{6}\,dx\,dy.$$

\textbf{Step 2: Substitute $z = 2 - x - 2y$ into the integrand.}
$$\iint_S (x^2 + y^2 + z)\,d\sigma = \sqrt{6}\iint_{x^2+y^2 \le 1} (x^2 + y^2 + 2 - x - 2y)\,dx\,dy.$$

\textbf{Step 3: Use disk symmetry and polar coordinates.}
Because $x^2 + y^2 \le 1$ is symmetric across both axes, the odd terms $-x$ and $-2y$ integrate to zero. Converting the remaining radially symmetric terms to polar coordinates gives:
$$\sqrt{6}\int_0^{2\pi}\int_0^1 (r^2 + 2)\,r\,dr\,d\theta = 2\pi\sqrt{6}\left[\dfrac{r^4}{4} + r^2\right]_0^1 = 2\pi\sqrt{6}\left(\dfrac{5}{4}\right) = \dfrac{5\sqrt{6}\,\pi}{2}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-4-1',
            number: '6.4.1',
            title: String.raw`Surface Area of a Tilted Plane Above a Rectangle`,
            difficulty: 'Foundational',
            promptTex: String.raw`Compute the surface area of the portion of the plane $2x + 3y + 6z = 12$ lying directly above the rectangle $[0, 1] \times [0, 2]$ in the $xy$-plane.`,
            hintTex: String.raw`Solve for $z(x, y)$ or use $d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy$ with $F(x, y, z) = 2x + 3y + 6z$.`,
            solutionTex: String.raw`With $F(x, y, z) = 2x + 3y + 6z$, $\nabla F = (2, 3, 6)$ has magnitude $\|\nabla F\| = \sqrt{4 + 9 + 36} = 7$ and vertical component $|\nabla F \cdot \hat{\mathbf{k}}| = 6$. Hence $\sec\gamma = \dfrac{7}{6}$, and:
$$\operatorname{Area}(S) = \int_0^2 \int_0^1 \dfrac{7}{6}\,dx\,dy = \dfrac{7}{6}(1\cdot 2) = \dfrac{7}{3}.$$`,
          },
          {
            id: 'prob-6-4-2',
            number: '6.4.2',
            title: String.raw`Lateral Surface Area of a Circular Cone`,
            difficulty: 'Standard',
            promptTex: String.raw`Use surface integration to prove that the lateral area of the cone $z = c\sqrt{x^2 + y^2}$ ($c > 0$) inside $x^2 + y^2 \le R^2$ equals $\pi R \ell$, where $\ell = \sqrt{R^2 + (cR)^2}$ is the slant height.`,
            solutionTex: String.raw`For $z = c\sqrt{x^2 + y^2} = c r$ ($r > 0$), $z_x = \dfrac{cx}{r}$ and $z_y = \dfrac{cy}{r}$, so $z_x^2 + z_y^2 = c^2\dfrac{x^2 + y^2}{r^2} = c^2$. The stretching factor is therefore constant:
$$d\sigma = \sqrt{1 + c^2}\,dx\,dy.$$
Integrating over the base disk of area $\pi R^2$:
$$S = \sqrt{1 + c^2}\,\pi R^2 = \pi R \sqrt{R^2 + c^2 R^2} = \pi R \ell.$$`,
          },
          {
            id: 'prob-6-4-3',
            number: '6.4.3',
            title: String.raw`Centroid of a Thin Hemispherical Shell`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the vertical center-of-mass height $\bar{z}$ of a uniform thin hemispherical shell $x^2 + y^2 + z^2 = R^2$, $z \ge 0$.`,
            solutionTex: String.raw`The shell has surface area $S = 2\pi R^2$ and parameterization $z = R\cos\theta$, $d\sigma = R^2\sin\theta\,d\theta\,d\phi$ for $0 \le \theta \le \pi/2$, $0 \le \phi < 2\pi$:
$$\bar{z} = \dfrac{1}{2\pi R^2}\int_0^{2\pi}\int_0^{\pi/2} (R\cos\theta)\,R^2\sin\theta\,d\theta\,d\phi = R\int_0^{\pi/2} \cos\theta\sin\theta\,d\theta = R\left[\dfrac{\sin^2\theta}{2}\right]_0^{\pi/2} = \dfrac{R}{2}.$$`,
          },
          {
            id: 'prob-6-4-4',
            number: '6.4.4',
            title: String.raw`Quadrupole Moment Integral Over a Spherical Surface`,
            difficulty: 'Derivation',
            promptTex: String.raw`Evaluate $\displaystyle\iint_S z^2\,d\sigma$ over the full sphere $S: x^2 + y^2 + z^2 = R^2$ both by spherical surface integration and by rotational symmetry.`,
            solutionTex: String.raw`\textbf{Method 1: Explicit spherical surface integration.}
With $z = R\cos\theta$ and $d\sigma = R^2\sin\theta\,d\theta\,d\phi$:
$$\iint_S z^2\,d\sigma = \int_0^{2\pi}\int_0^\pi R^2\cos^2\theta \cdot R^2\sin\theta\,d\theta\,d\phi = 2\pi R^4 \left[-\dfrac{\cos^3\theta}{3}\right]_0^\pi = \dfrac{4}{3}\pi R^4.$$

\textbf{Method 2: Spherical symmetry shortcut.}
By permutation symmetry of $x, y, z$ on the sphere, $\iint_S x^2\,d\sigma = \iint_S y^2\,d\sigma = \iint_S z^2\,d\sigma$. Summing all three gives:
$$3\iint_S z^2\,d\sigma = \iint_S (x^2 + y^2 + z^2)\,d\sigma = R^2\iint_S d\sigma = R^2(4\pi R^2) = 4\pi R^4,$$
yielding $\iint_S z^2\,d\sigma = \dfrac{4}{3}\pi R^4$ immediately.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Parametric Surface Area Element',
            formulaTex: String.raw`\displaystyle d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv, \qquad \operatorname{Area}(S) = \iint_{D_{uv}} d\sigma`,
            conditionNote: String.raw`Most general surface area formula for any smooth parameterization $\mathbf{r}(u, v)$`,
          },
          {
            name: 'Explicit Graph Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sec\gamma\,dx\,dy`,
            conditionNote: String.raw`For $z = f(x, y)$ projected onto $D_{xy}$; $\gamma$ is angle between normal and $\hat{\mathbf{k}}$`,
          },
          {
            name: 'Implicit Level Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy \qquad (F(x, y, z) = c)`,
            conditionNote: String.raw`Replace $\hat{\mathbf{k}}$ by $\hat{\mathbf{i}}$ or $\hat{\mathbf{j}}$ when projecting onto $yz$- or $xz$-planes`,
          },
          {
            name: 'Spherical Shell Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = R^2\sin\theta\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi)`,
            conditionNote: String.raw`Constant-radius slice of spherical $dV = dr \cdot d\sigma$`,
          },
        ],
        commonMistakes: [
          String.raw`Replacing $d\sigma$ by the flat shadow $dx\,dy$ and omitting the secant stretching factor $\sqrt{1 + f_x^2 + f_y^2}$.`,
          String.raw`Evaluating the integrand $g(x, y, z)$ over $D_{xy}$ while leaving $z$ un-substituted instead of plugging in $z = f(x, y)$ on the surface.`,
          String.raw`Applying $d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$ to a vertical cylinder $x^2 + y^2 = R^2$ where $F_z = 0$ (use cylindrical parameters $(\theta, z)$ with $d\sigma = R\,d\theta\,dz$ instead!).`,
          String.raw`Including $\|\mathbf{r}_u \times \mathbf{r}_v\|$ a second time when later computing vector flux $\mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$.`,
        ],
      },
    ],
  },
  {
    number: 7,
    title: 'Vector Analysis',
    subtitle: 'Triple products, space-curve kinematics, del operators, conservative potentials, integral theorems, and orthogonal curvilinear coordinates.',
    sections: [
      {
        id: '7-1',
        chapterNumber: 7,
        sectionCode: '7.1',
        title: 'Triple Products, Space Curves, and Frenet–Serret Kinematics',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['3-3', '4-1'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Crystal unit-cell volumes via scalar triple products, reciprocal lattice vectors, and molecular dihedral chirality.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Intrinsic reaction coordinate (IRC) curvature and centripetal kinetic-energy coupling during barrier crossing.',
          },
        ],
        learningObjectives: [
          String.raw`Compute scalar triple products $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$ to determine signed parallelepiped volumes, coplanarity, and crystal unit-cell / reciprocal lattice vectors.`,
          String.raw`Apply the vector triple product identity (BAC-CAB rule) $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$ and Lagrange's identity to vector algebra.`,
          String.raw`Differentiate vector-valued curves $\mathbf{r}(t)$ to obtain velocity, arc length $ds = \|\mathbf{r}'(t)\|\,dt$, and the orthonormal Frenet–Serret triad $(\mathbf{T}, \mathbf{N}, \mathbf{B})$.`,
          String.raw`Decompose acceleration into tangential and normal curvature components $\mathbf{a} = \dot{v}\mathbf{T} + \kappa v^2\mathbf{N}$ along curved molecular trajectories.`,
        ],
        overviewTex: String.raw`Before differentiating vector fields in space, we must master the three-dimensional algebra of triple vector products and the calculus of curves parameterized by time or arc length. The **scalar triple product** $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$ measures signed three-dimensional volume, providing the exact foundation for crystal unit-cell volumes and **reciprocal lattice vectors** in X-ray diffraction, while the **BAC-CAB vector triple product rule** powers both rigid-body angular momentum and the vector Laplacian identities of electromagnetism.

In kinematics and reaction-path theory, a trajectory $\mathbf{r}(t)$ carries its own moving local frame: the **unit tangent** $\mathbf{T}$, **principal normal** $\mathbf{N}$, and **binormal** $\mathbf{B}$, governed by **curvature** $\kappa$ and **torsion** $\tau$. Decomposing acceleration along $\mathbf{T}$ and $\mathbf{N}$ explains both planetary/cyclotron orbits and why tunneling and vibrational energy transfer spike along sharply curved reaction paths.`,
        lectureBlocks: [
          {
            id: '7-1-triple-products',
            heading: 'Scalar & Vector Triple Products and Reciprocal Lattice Geometry',
            bodyTex: String.raw`For any three vectors $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3$, the **scalar triple product** combines a dot product and cross product into a single determinant equal to the **signed volume** of the parallelepiped spanned by the three edges:
$$[\mathbf{A}, \mathbf{B}, \mathbf{C}] = \mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \det\begin{bmatrix} A_x & A_y & A_z \\ B_x & B_y & B_z \\ C_x & C_y & C_z \end{bmatrix}.$$
Cyclic row permutations preserve the determinant, giving $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A}) = \mathbf{C}\cdot(\mathbf{A}\times\mathbf{B})$, whereas swapping two vectors reverses sign. Three vectors are coplanar (linearly dependent) if and only if $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = 0$.

When two cross products are nested, the **vector triple product** obeys the indispensable **BAC-CAB identity**:
$$\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B}).$$
Notice immediately that $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ lies in the plane spanned by $\mathbf{B}$ and $\mathbf{C}$ (perpendicular to $\mathbf{B}\times\mathbf{C}$), and that the cross product is **non-associative**: $(\mathbf{A}\times\mathbf{B})\times\mathbf{C} \neq \mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ in general. Combining scalar and vector triple products produces **Lagrange's identity**:
$$(\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C}).$$

**Chemistry Link (Crystallography):** For primitive crystal lattice vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ with unit-cell volume $V_{\mathrm{cell}} = |\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)|$, the **reciprocal lattice vectors** governing Bragg X-ray diffraction peaks are defined via cross and scalar triple products:
$$\mathbf{b}_1 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_2\times\mathbf{a}_3), \qquad \mathbf{b}_2 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_3\times\mathbf{a}_1), \qquad \mathbf{b}_3 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_1\times\mathbf{a}_2),$$
automatically guaranteeing the crystallographic biorthogonality relation $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$.`,
          },
          {
            id: '7-1-vector-derivatives',
            heading: 'Differentiating Vector Curves, Arc Length, and Constant-Magnitude Orthogonality',
            bodyTex: String.raw`A smooth space curve $\mathbf{r}(t) = \bigl(x(t), y(t), z(t)\bigr)$ has velocity $\mathbf{v}(t) = \mathbf{r}'(t)$, speed $v(t) = \|\mathbf{v}(t)\| = \dfrac{ds}{dt}$, and acceleration $\mathbf{a}(t) = \mathbf{r}''(t)$. Arc length from $t_0$ to $t$ accumulates as:
$$s(t) = \int_{t_0}^{t} \|\mathbf{r}'(\tau)\|\,d\tau \qquad \Longleftrightarrow \qquad ds = \|\mathbf{r}'(t)\|\,dt.$$
Vector differentiation obeys standard product rules (preserving factor order in cross products):
$$\dfrac{d}{dt}(\mathbf{u}\cdot\mathbf{v}) = \mathbf{u}'\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{v}', \qquad \dfrac{d}{dt}(\mathbf{u}\times\mathbf{v}) = \mathbf{u}'\times\mathbf{v} + \mathbf{u}\times\mathbf{v}'.$$
A fundamental geometric corollary follows whenever $\|\mathbf{u}(t)\| = c$ is constant (for example, any unit vector or a fixed-length bond rotating in space): differentiating $\mathbf{u}\cdot\mathbf{u} = c^2$ yields $2\mathbf{u}\cdot\mathbf{u}' = 0$, proving that $\mathbf{u}'(t)$ is always **orthogonal** to $\mathbf{u}(t)$.`,
          },
          {
            id: '7-1-frenet-serret',
            heading: 'Frenet–Serret Frame (T, N, B), Curvature, and Trajectory Acceleration',
            bodyTex: String.raw`Reparameterizing a curve by arc length $s$ generates a right-handed moving orthonormal triad at every non-inflection point ($\mathbf{r}' \times \mathbf{r}'' \neq \mathbf{0}$):
\begin{align*}
\text{Unit Tangent:} \qquad \mathbf{T}(t) &= \dfrac{\mathbf{r}'(t)}{\|\mathbf{r}'(t)\|} = \dfrac{d\mathbf{r}}{ds}, \\
\text{Principal Normal:} \qquad \mathbf{N}(t) &= \dfrac{\mathbf{T}'(t)}{\|\mathbf{T}'(t)\|}, \\
\text{Binormal:} \qquad \mathbf{B}(t) &= \mathbf{T}(t)\times\mathbf{N}(t).
\end{align*}
Because $\|\mathbf{T}\| = 1$, $\mathbf{T}'$ is automatically perpendicular to $\mathbf{T}$. The **curvature** $\kappa = \left\|\dfrac{d\mathbf{T}}{ds}\right\| = \dfrac{1}{\rho}$ measures how rapidly the curve bends away from its tangent line ($\rho$ is the radius of the osculating circle), while **torsion** $\tau$ measures how rapidly the osculating plane twists out of 2D planarity:
$$\kappa = \dfrac{\|\mathbf{r}' \times \mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \tau = \dfrac{(\mathbf{r}' \times \mathbf{r}'')\cdot\mathbf{r}'''}{\|\mathbf{r}' \times \mathbf{r}''\|^2}.$$
Their arc-length derivatives form the closed skew-symmetric **Frenet–Serret system**:
$$\dfrac{d\mathbf{T}}{ds} = \kappa\mathbf{N}, \qquad \dfrac{d\mathbf{N}}{ds} = -\kappa\mathbf{T} + \tau\mathbf{B}, \qquad \dfrac{d\mathbf{B}}{ds} = -\tau\mathbf{N}.$$
Differentiating $\mathbf{v} = v\mathbf{T}$ with respect to time $t$ via $\dfrac{d\mathbf{T}}{dt} = \dfrac{d\mathbf{T}}{ds}\dfrac{ds}{dt} = \kappa v \mathbf{N}$ splits acceleration cleanly into speed-change ($a_T$) and centripetal-bending ($a_N$) components:
$$\mathbf{a}(t) = \dfrac{dv}{dt}\,\mathbf{T} + \kappa v^2\,\mathbf{N}, \qquad (\text{zero binormal component!}).$$
In chemical dynamics, large reaction-path curvature $\kappa(s)$ couples translational progress along the intrinsic reaction coordinate to transverse vibrations, causing corner-cutting quantum tunneling across narrow activation barriers.`,
          },
        ],
        visualId: 'vector-triple-frenet',
        workedExamples: [
          {
            id: 'ex-7-1-1',
            number: 'Example 7.1.1',
            title: String.raw`Proving Reciprocal Lattice Biorthogonality and Volume via Triple Products`,
            promptTex: String.raw`Given non-coplanar primitive lattice vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ with $V = \mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3) \neq 0$ and reciprocal basis $\mathbf{b}_1 = \dfrac{2\pi}{V}(\mathbf{a}_2\times\mathbf{a}_3)$, $\mathbf{b}_2 = \dfrac{2\pi}{V}(\mathbf{a}_3\times\mathbf{a}_1)$, $\mathbf{b}_3 = \dfrac{2\pi}{V}(\mathbf{a}_1\times\mathbf{a}_2)$, prove that:
(a) $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$;
(b) the reciprocal unit-cell volume satisfies $V^* = \mathbf{b}_1\cdot(\mathbf{b}_2\times\mathbf{b}_3) = \dfrac{(2\pi)^3}{V}$.`,
            stepsNote: String.raw`In (b), apply the BAC-CAB identity to $(\mathbf{a}_3\times\mathbf{a}_1)\times(\mathbf{a}_1\times\mathbf{a}_2)$ by treating $\mathbf{a}_3\times\mathbf{a}_1$ as the single vector $\mathbf{A}$.`,
            solutionTex: String.raw`\textbf{Part (a): Biorthogonality.}
For $i = j = 1$, $\mathbf{a}_1\cdot\mathbf{b}_1 = \dfrac{2\pi}{V}\,\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3) = \dfrac{2\pi V}{V} = 2\pi$ (and similarly for $i=j=2,3$ by cyclic permutation). When $i \neq j$, two arguments in the scalar triple product coincide, such as $\mathbf{a}_2\cdot\mathbf{b}_1 = \dfrac{2\pi}{V}\mathbf{a}_2\cdot(\mathbf{a}_2\times\mathbf{a}_3) = 0$. Hence $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$.

\textbf{Part (b): Reciprocal unit-cell volume.}
Let $\mathbf{A} = \mathbf{a}_3\times\mathbf{a}_1$. By the BAC-CAB rule on $\mathbf{A}\times(\mathbf{a}_1\times\mathbf{a}_2)$:
$$\mathbf{A}\times(\mathbf{a}_1\times\mathbf{a}_2) = \mathbf{a}_1(\mathbf{A}\cdot\mathbf{a}_2) - \mathbf{a}_2(\mathbf{A}\cdot\mathbf{a}_1).$$
Since $\mathbf{A}\cdot\mathbf{a}_1 = (\mathbf{a}_3\times\mathbf{a}_1)\cdot\mathbf{a}_1 = 0$ and $\mathbf{A}\cdot\mathbf{a}_2 = \mathbf{a}_2\cdot(\mathbf{a}_3\times\mathbf{a}_1) = V$, this collapses to $V\mathbf{a}_1$. Therefore:
$$\mathbf{b}_2\times\mathbf{b}_3 = \dfrac{(2\pi)^2}{V^2}(V\mathbf{a}_1) = \dfrac{(2\pi)^2}{V}\mathbf{a}_1,$$
and dotting with $\mathbf{b}_1$ gives:
$$V^* = \mathbf{b}_1\cdot(\mathbf{b}_2\times\mathbf{b}_3) = \dfrac{(2\pi)^2}{V}(\mathbf{b}_1\cdot\mathbf{a}_1) = \dfrac{(2\pi)^3}{V}.$$`,
          },
          {
            id: 'ex-7-1-2',
            number: 'Example 7.1.2',
            title: String.raw`Frenet–Serret Frame, Curvature, and Torsion of a Circular Helix`,
            promptTex: String.raw`For the circular helix $\mathbf{r}(t) = (a\cos t,\, a\sin t,\, b t)$ ($a > 0$, $b \neq 0$, modeling an $\alpha$-helical polypeptide backbone or charged ion cyclotron path), compute the arc length $s(t)$ from $t=0$, the orthonormal frame $(\mathbf{T}, \mathbf{N}, \mathbf{B})$, the curvature $\kappa$, and the torsion $\tau$.`,
            solutionTex: String.raw`\textbf{Step 1: Velocity, speed, and tangent $\mathbf{T}$.}
$$\mathbf{r}'(t) = (-a\sin t,\, a\cos t,\, b), \qquad v = \|\mathbf{r}'(t)\| = \sqrt{a^2 + b^2}.$$
Because speed is constant, arc length is $s(t) = t\sqrt{a^2 + b^2}$, and:
$$\mathbf{T}(t) = \dfrac{1}{\sqrt{a^2 + b^2}}(-a\sin t,\, a\cos t,\, b).$$

\textbf{Step 2: Principal normal $\mathbf{N}$ and curvature $\kappa$.}
Differentiating $\mathbf{T}(t)$ gives $\mathbf{T}'(t) = \dfrac{1}{\sqrt{a^2 + b^2}}(-a\cos t,\, -a\sin t,\, 0)$ with norm $\|\mathbf{T}'\| = \dfrac{a}{\sqrt{a^2 + b^2}}$, so:
$$\mathbf{N}(t) = (-\cos t,\, -\sin t,\, 0) \qquad \text{(pointing radially inward toward the helix axis!)}$$
$$\kappa = \dfrac{\|\mathbf{T}'(t)\|}{v} = \dfrac{a}{a^2 + b^2}.$$

\textbf{Step 3: Binormal $\mathbf{B}$ and torsion $\tau$.}
$$\mathbf{B}(t) = \mathbf{T}\times\mathbf{N} = \dfrac{1}{\sqrt{a^2 + b^2}}\det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ -a\sin t & a\cos t & b \\ -\cos t & -\sin t & 0\end{bmatrix} = \dfrac{(b\sin t,\, -b\cos t,\, a)}{\sqrt{a^2 + b^2}}.$$
With $\mathbf{r}'' = (-a\cos t, -a\sin t, 0)$ and $\mathbf{r}''' = (a\sin t, -a\cos t, 0)$, $\mathbf{r}'\times\mathbf{r}'' = (ab\sin t, -ab\cos t, a^2)$ has squared norm $a^2(a^2 + b^2)$, and $(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}''' = a^2 b(\sin^2 t + \cos^2 t) = a^2 b$, yielding constant torsion:
$$\tau = \dfrac{a^2 b}{a^2(a^2 + b^2)} = \dfrac{b}{a^2 + b^2}.$$`,
          },
          {
            id: 'ex-7-1-3',
            number: 'Example 7.1.3',
            title: String.raw`Tangential and Normal Acceleration Decomposition`,
            promptTex: String.raw`A particle traces $\mathbf{r}(t) = \left(t,\, \dfrac{1}{2}t^2,\, \dfrac{1}{3}t^3\right)$ (a twisted cubic). At $t = 1$, find the velocity $\mathbf{v}$, speed $v$, tangential acceleration $a_T$, normal acceleration $a_N$, and curvature $\kappa$.`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate $\mathbf{r}(t)$ twice and evaluate at $t = 1$.}
$$\mathbf{v}(t) = \mathbf{r}'(t) = (1, t, t^2) \implies \mathbf{v}(1) = (1, 1, 1), \qquad v(1) = \sqrt{1 + 1 + 1} = \sqrt{3}.$$
$$\mathbf{a}(t) = \mathbf{r}''(t) = (0, 1, 2t) \implies \mathbf{a}(1) = (0, 1, 2).$$

\textbf{Step 2: Project $\mathbf{a}$ onto $\mathbf{T} = \mathbf{v}/v$ to isolate $a_T$ and $a_N$.}
$$a_T = \dfrac{\mathbf{v}(1)\cdot\mathbf{a}(1)}{v(1)} = \dfrac{0 + 1 + 2}{\sqrt{3}} = \sqrt{3}.$$
By orthogonality $\mathbf{a} = a_T\mathbf{T} + a_N\mathbf{N}$ with $\|\mathbf{a}(1)\|^2 = 0 + 1 + 4 = 5$:
$$a_N = \sqrt{\|\mathbf{a}(1)\|^2 - a_T^2} = \sqrt{5 - 3} = \sqrt{2}.$$
(Alternatively, $\mathbf{v}(1)\times\mathbf{a}(1) = (1, -2, 1)$ has norm $\sqrt{6}$, giving $a_N = \|\mathbf{v}\times\mathbf{a}\|/v = \sqrt{6}/\sqrt{3} = \sqrt{2}$.)

\textbf{Step 3: Extract curvature $\kappa$.}
Using $a_N = \kappa v^2$:
$$\kappa(1) = \dfrac{a_N}{v(1)^2} = \dfrac{\sqrt{2}}{3}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-1-1',
            number: '7.1.1',
            title: String.raw`Chiral Tetrahedral Volume & Coplanarity Test`,
            difficulty: 'Foundational',
            promptTex: String.raw`Four atoms sit at $\mathbf{P}_0 = (0, 0, 0)$, $\mathbf{P}_1 = (1, 1, 0)$, $\mathbf{P}_2 = (0, 1, 1)$, and $\mathbf{P}_3 = (2, 0, c)$.
(a) Compute the signed parallelepiped volume $\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3)$ and the tetrahedral volume $V_{\mathrm{tet}} = \frac{1}{6}|\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3)|$.
(b) Determine the value of $c$ for which all four atoms become coplanar (achiral planar configuration).`,
            hintTex: String.raw`Evaluate the $3\times 3$ determinant with rows $\mathbf{P}_1, \mathbf{P}_2, \mathbf{P}_3$ and set it equal to zero for coplanarity.`,
            solutionTex: String.raw`\textbf{Part (a):}
$$\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3) = \det\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 2 & 0 & c \end{bmatrix} = 1(c - 0) - 1(0 - 2) + 0 = c + 2.$$
Hence $V_{\mathrm{tet}} = \dfrac{|c + 2|}{6}$.

\textbf{Part (b):} The four points are coplanar when the signed volume vanishes: $c + 2 = 0 \implies c = -2$.`,
          },
          {
            id: 'prob-7-1-2',
            number: '7.1.2',
            title: String.raw`Jacobi Identity via BAC-CAB Expansion`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the BAC-CAB identity $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$, prove the **Jacobi identity** for any three vectors $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3$:
$$\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) + \mathbf{B}\times(\mathbf{C}\times\mathbf{A}) + \mathbf{C}\times(\mathbf{A}\times\mathbf{B}) = \mathbf{0}.$$`,
            hintTex: String.raw`Expand each of the three cyclic triple products with BAC-CAB and sum all six terms.`,
            solutionTex: String.raw`Applying BAC-CAB cyclically to all three terms gives:
\begin{align*}
\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) &= \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B}), \\
\mathbf{B}\times(\mathbf{C}\times\mathbf{A}) &= \mathbf{C}(\mathbf{B}\cdot\mathbf{A}) - \mathbf{A}(\mathbf{B}\cdot\mathbf{C}), \\
\mathbf{C}\times(\mathbf{A}\times\mathbf{B}) &= \mathbf{A}(\mathbf{C}\cdot\mathbf{B}) - \mathbf{B}(\mathbf{C}\cdot\mathbf{A}).
\end{align*}
Since the dot product is symmetric ($\mathbf{A}\cdot\mathbf{B} = \mathbf{B}\cdot\mathbf{A}$), adding the three equations cancels every $\mathbf{A}, \mathbf{B}, \mathbf{C}$ pair identically, leaving $\mathbf{0}$.`,
          },
          {
            id: 'prob-7-1-3',
            number: '7.1.3',
            title: String.raw`Magnetic Cyclotron Orbit and Curvature`,
            difficulty: 'Standard',
            promptTex: String.raw`In mass spectrometry (FT-ICR), an ion of mass $m$ and charge $q > 0$ moves in a uniform magnetic field $\mathbf{B} = B_0\hat{\mathbf{k}}$ obeying $m\dfrac{d\mathbf{v}}{dt} = q(\mathbf{v}\times\mathbf{B})$. Starting from $\mathbf{v}(0) = v_0\hat{\mathbf{i}}$ at the origin:
(a) Prove that speed $\|\mathbf{v}(t)\|$ is conserved ($a_T = 0$).
(b) Equate the Lorentz force magnitude to centripetal $m\kappa v_0^2$ to deduce the cyclotron radius $\rho = 1/\kappa = \dfrac{m v_0}{q B_0}$.`,
            solutionTex: String.raw`\textbf{Part (a):} Take the dot product of the equation of motion with $\mathbf{v}$:
$$\dfrac{1}{2}m\dfrac{d}{dt}(\mathbf{v}\cdot\mathbf{v}) = m\mathbf{v}\cdot\dfrac{d\mathbf{v}}{dt} = q\,\mathbf{v}\cdot(\mathbf{v}\times\mathbf{B}) = 0,$$
because $\mathbf{v}\times\mathbf{B}$ is strictly orthogonal to $\mathbf{v}$. Hence $\|\mathbf{v}(t)\| = v_0$ is constant and $a_T = \dot{v} = 0$.

\textbf{Part (b):} Since $a_T = 0$, the full acceleration is purely normal: $\|\mathbf{a}\| = a_N = \kappa v_0^2$. Because $\mathbf{v}$ lies in the $xy$-plane perpendicular to $\mathbf{B} = B_0\hat{\mathbf{k}}$, the Lorentz acceleration magnitude is $\dfrac{q}{m}v_0 B_0$. Equating $\kappa v_0^2 = \dfrac{q v_0 B_0}{m}$ yields $\kappa = \dfrac{q B_0}{m v_0}$, so the cyclotron radius is $\rho = \dfrac{1}{\kappa} = \dfrac{m v_0}{q B_0}$.`,
          },
          {
            id: 'prob-7-1-4',
            number: '7.1.4',
            title: String.raw`Curvature Peak Along a Hyperbolic Tangent Barrier Path`,
            difficulty: 'Derivation',
            promptTex: String.raw`A simplified 2D reaction path in mass-weighted coordinates follows $y(x) = \tanh x$ ($\mathbf{r}(x) = (x, \tanh x)$). Find an explicit formula for the curvature $\kappa(x)$ and locate the values of $x$ where $\kappa(x)$ attains its maximum magnitude (strongest corner-cutting coupling).`,
            solutionTex: String.raw`For a plane graph $y = f(x)$, $\mathbf{r}' = (1, f')$ and $\mathbf{r}'' = (0, f'')$, giving $\kappa(x) = \dfrac{|f''(x)|}{\bigl[1 + (f'(x))^2\bigr]^{3/2}}$.
Here $f'(x) = \operatorname{sech}^2 x$ and $f''(x) = -2\operatorname{sech}^2 x \tanh x$, so:
$$\kappa(x) = \dfrac{2\operatorname{sech}^2 x |\tanh x|}{\bigl(1 + \operatorname{sech}^4 x\bigr)^{3/2}}.$$
Let $u = \operatorname{sech}^2 x \in (0, 1]$, so $\tanh^2 x = 1 - u$. Maximizing $\kappa^2(u) = \dfrac{4u^2(1 - u)}{(1 + u^2)^3}$ by logarithmic differentiation:
$$\dfrac{d}{du}\ln\kappa^2 = \dfrac{2}{u} - \dfrac{1}{1 - u} - \dfrac{6u}{1 + u^2} = 0 \implies (2 - 3u)(1 + u^2) - 6u^2(1 - u) = 0,$$
which simplifies to the cubic $3u^3 - 4u^2 - 3u + 2 = 0$. Since $p(0) = 2 > 0$ and $p(1) = -2 < 0$, there is a unique critical root in $(0, 1)$ at $u \approx 0.4737$, giving $\operatorname{sech}^2 x \approx 0.4737$ and $|x| = \operatorname{arccosh}(1/\sqrt{u}) \approx 0.919$. Thus curvature vanishes at the barrier saddle ($x = 0$, inflection point) and peaks symmetrically at the entry and exit bends $|x| \approx 0.919$ ($\kappa_{\max} \approx 0.507$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Scalar Triple Product & Volume',
            formulaTex: String.raw`\displaystyle \mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \det[\mathbf{A}\;\mathbf{B}\;\mathbf{C}] = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A})`,
            conditionNote: String.raw`Absolute value equals parallelepiped volume; zero iff coplanar`,
          },
          {
            name: 'BAC-CAB Vector Triple Product',
            formulaTex: String.raw`\displaystyle \mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})`,
            conditionNote: String.raw`Used in reciprocal lattices, angular momentum, and $\nabla\times(\nabla\times\mathbf{F})$`,
          },
          {
            name: 'Lagrange Cross-Dot Identity',
            formulaTex: String.raw`\displaystyle (\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C})`,
            conditionNote: String.raw`Reduces to $\|\mathbf{A}\times\mathbf{B}\|^2 = \|\mathbf{A}\|^2\|\mathbf{B}\|^2 - (\mathbf{A}\cdot\mathbf{B})^2$`,
          },
          {
            name: 'Curvature, Torsion & Acceleration',
            formulaTex: String.raw`\displaystyle \kappa = \dfrac{\|\mathbf{r}'\times\mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \tau = \dfrac{(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}'''}{\|\mathbf{r}'\times\mathbf{r}''\|^2}, \qquad \mathbf{a} = \dot{v}\mathbf{T} + \kappa v^2\mathbf{N}`,
            conditionNote: String.raw`$\mathbf{T} = \mathbf{r}'/\|\mathbf{r}'\|$, $\mathbf{N} = \mathbf{T}'/\|\mathbf{T}'\|$, $\mathbf{B} = \mathbf{T}\times\mathbf{N}$`,
          },
          {
            name: 'Frenet–Serret Equations',
            formulaTex: String.raw`\displaystyle \dfrac{d\mathbf{T}}{ds} = \kappa\mathbf{N}, \qquad \dfrac{d\mathbf{N}}{ds} = -\kappa\mathbf{T} + \tau\mathbf{B}, \qquad \dfrac{d\mathbf{B}}{ds} = -\tau\mathbf{N}`,
            conditionNote: String.raw`Skew-symmetric evolution of the orthonormal frame along arc length $s$`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming the cross product is associative and writing $(\mathbf{A}\times\mathbf{B})\times\mathbf{C} = \mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ instead of applying BAC-CAB carefully.`,
          String.raw`Evaluating curvature as $\kappa = \|\mathbf{T}'(t)\|$ without dividing by speed $\|\mathbf{r}'(t)\|$ when the curve is not parameterized by arc length $s$.`,
          String.raw`Forgetting that the binormal component $\mathbf{a}\cdot\mathbf{B}$ of acceleration is always zero: acceleration lies strictly inside the osculating plane spanned by $\mathbf{T}$ and $\mathbf{N}$.`,
        ],
      },
      {
        id: '7-2',
        chapterNumber: 7,
        sectionCode: '7.2',
        title: 'Gradient, Divergence, Curl, and Differential Del Identities',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['5-1', '7-1'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Restoring forces F = -grad V and steepest-descent optimization on potential energy surfaces.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Transport Phenomena',
            context: "Fick's First Law J = -D grad c and the local mass continuity equation dc/dt + div J = 0.",
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Kinetic energy Laplacian operator -(hbar^2 / 2m) laplacian psi and quantum probability flux.',
          },
        ],
        learningObjectives: [
          String.raw`Compute directional derivatives $D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}$, normals to level surfaces, and tangent planes using the gradient vector $\nabla\phi$.`,
          String.raw`Evaluate divergence $\nabla\cdot\mathbf{F}$ and curl $\nabla\times\mathbf{F}$ in Cartesian coordinates and interpret them physically as flux-source density and local vorticity.`,
          String.raw`Derive transport equations such as $\dfrac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0$ and Fick's diffusion law $\dfrac{\partial c}{\partial t} = D\nabla^2 c$.`,
          String.raw`Prove and apply second-order del identities, including $\nabla\times(\nabla\phi) = \mathbf{0}$, $\nabla\cdot(\nabla\times\mathbf{F}) = 0$, and $\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}$.`,
        ],
        overviewTex: String.raw`Physical laws in chemistry and physics act on **fields**: scalar fields such as electrostatic potential $\phi(\mathbf{r})$, concentration $c(\mathbf{r}, t)$, and electron density $\rho(\mathbf{r})$, paired with vector fields such as force $\mathbf{F}(\mathbf{r}) = -\nabla V$, diffusion flux $\mathbf{J}(\mathbf{r})$, and electromagnetic fields $(\mathbf{E}, \mathbf{B})$.

Three fundamental first-order differential operations built from the vector operator $\nabla = \hat{\mathbf{i}}\dfrac{\partial}{\partial x} + \hat{\mathbf{j}}\dfrac{\partial}{\partial y} + \hat{\mathbf{k}}\dfrac{\partial}{\partial z}$ govern all local field behavior: the **gradient** $\nabla\phi$ (pointing steeply uphill and normal to equipotentials), the **divergence** $\nabla\cdot\mathbf{F}$ (measuring net outflow from a point source), and the **curl** $\nabla\times\mathbf{F}$ (measuring microscopic swirl or vorticity). Combining them yields the **Laplacian** $\nabla^2\phi$ and the exact differential identities behind Maxwell's equations, fluid conservation, and the Schrödinger equation.`,
        lectureBlocks: [
          {
            id: '7-2-grad-directional',
            heading: 'Scalar Fields, Directional Derivatives, and Geometry of the Gradient',
            bodyTex: String.raw`Let $\phi(x, y, z)$ be a differentiable scalar field. Its **gradient** is the vector field $\nabla\phi = \left(\dfrac{\partial\phi}{\partial x},\, \dfrac{\partial\phi}{\partial y},\, \dfrac{\partial\phi}{\partial z}\right)$. Moving along a unit direction $\hat{\mathbf{u}}$ ($\|\hat{\mathbf{u}}\| = 1$) gives the **directional derivative**:
$$D_{\hat{\mathbf{u}}}\phi(\mathbf{r}) = \left.\dfrac{d}{ds}\phi(\mathbf{r} + s\hat{\mathbf{u}})\right|_{s=0} = \nabla\phi(\mathbf{r})\cdot\hat{\mathbf{u}} = \|\nabla\phi(\mathbf{r})\|\cos\theta.$$
Three decisive geometric properties follow immediately:
\begin{enumerate}
  \item \textbf{Steepest Ascent:} $D_{\hat{\mathbf{u}}}\phi$ is maximized when $\theta = 0$ ($\hat{\mathbf{u}} = \nabla\phi/\|\nabla\phi\|$), with maximum rate $\|\nabla\phi\|$, and minimized (steepest descent, $-\nabla V$) along $-\nabla\phi$.
  \item \textbf{Orthogonality to Level Surfaces:} Along any curve $\mathbf{r}(t)$ confined to an equipotential surface $\phi(\mathbf{r}(t)) = c$, differentiating gives $\nabla\phi\cdot\mathbf{r}'(t) = 0$. Hence $\nabla\phi(\mathbf{r}_0)$ is **strictly normal** to the level surface through $\mathbf{r}_0$.
  \item \textbf{Tangent Plane Equation:} Whenever $\nabla\phi(\mathbf{r}_0) \neq \mathbf{0}$, the tangent plane to $\phi(\mathbf{r}) = c$ at $\mathbf{r}_0$ is $\nabla\phi(\mathbf{r}_0)\cdot(\mathbf{r} - \mathbf{r}_0) = 0$.
\end{enumerate}`,
          },
          {
            id: '7-2-div-curl-transport',
            heading: 'Divergence, Curl, and Chemical Transport Conservation',
            bodyTex: String.raw`For a differentiable vector field $\mathbf{F} = (F_x, F_y, F_z)$, the **divergence** (a scalar) and **curl** (a vector) are defined by acting $\nabla$ as a differential vector:
$$\nabla\cdot\mathbf{F} = \dfrac{\partial F_x}{\partial x} + \dfrac{\partial F_y}{\partial y} + \dfrac{\partial F_z}{\partial z}, \qquad \nabla\times\mathbf{F} = \det\begin{bmatrix} \hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ F_x & F_y & F_z \end{bmatrix}.$$
Physically, $\nabla\cdot\mathbf{F}$ measures the net outward flux density per unit volume: $\nabla\cdot\mathbf{F} > 0$ marks a local **source** (positive electric charge in $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$), $\nabla\cdot\mathbf{F} < 0$ marks a **sink**, and $\nabla\cdot\mathbf{F} = 0$ defines a **solenoidal (incompressible)** field (such as $\nabla\cdot\mathbf{B} = 0$). Conservation of chemical species with molar concentration $c(\mathbf{r}, t)$ and molar flux $\mathbf{J}(\mathbf{r}, t)$ obeys the **continuity equation**, which pairs with **Fick's First Law** ($\mathbf{J} = -D\nabla c$) to produce **Fick's Second Law of Diffusion**:
$$\dfrac{\partial c}{\partial t} + \nabla\cdot\mathbf{J} = 0 \qquad \xRightarrow{\mathbf{J} = -D\nabla c} \qquad \dfrac{\partial c}{\partial t} = \nabla\cdot(D\nabla c) = D\nabla^2 c \quad (\text{constant } D).$$
Meanwhile, $\nabla\times\mathbf{F}$ measures local microscopic rotation: for rigid-body rotation $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$, direct evaluation gives $\nabla\times\mathbf{v} = 2\boldsymbol{\omega}$. Fields with $\nabla\times\mathbf{F} = \mathbf{0}$ are called **irrotational**.`,
          },
          {
            id: '7-2-laplacian-identities',
            heading: 'Product Rules, the Laplacian, and Fundamental Del Identities',
            bodyTex: String.raw`Because $\nabla$ is simultaneously a vector and a first-order derivative, it obeys **both** vector algebra and the product rule. Differentiating one factor at a time yields:
\begin{align*}
\nabla(\phi\psi) &= \psi\nabla\phi + \phi\nabla\psi, \\
\nabla\cdot(\phi\mathbf{F}) &= (\nabla\phi)\cdot\mathbf{F} + \phi(\nabla\cdot\mathbf{F}), \\
\nabla\times(\phi\mathbf{F}) &= (\nabla\phi)\times\mathbf{F} + \phi(\nabla\times\mathbf{F}), \\
\nabla\cdot(\mathbf{F}\times\mathbf{G}) &= \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G}).
\end{align*}
Two universal second-order **zero identities** hold for every $C^2$ field by Clairaut's equality of mixed partial derivatives ($\partial_x \partial_y = \partial_y \partial_x$):
$$\nabla\times(\nabla\phi) \equiv \mathbf{0} \quad (\text{curl of a gradient is zero}), \qquad \nabla\cdot(\nabla\times\mathbf{F}) \equiv 0 \quad (\text{div of a curl is zero}).$$
The scalar **Laplacian** $\nabla^2\phi = \nabla\cdot(\nabla\phi) = \dfrac{\partial^2\phi}{\partial x^2} + \dfrac{\partial^2\phi}{\partial y^2} + \dfrac{\partial^2\phi}{\partial z^2}$ governs electrostatic Poisson equations, diffusion, and quantum kinetic energy $-\dfrac{\hbar^2}{2m}\nabla^2\psi$. Applying the BAC-CAB identity carefully to $\nabla\times(\nabla\times\mathbf{F})$ yields the **curl-of-curl identity**:
$$\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F},$$
where in Cartesian coordinates $\nabla^2\mathbf{F} = (\nabla^2 F_x)\hat{\mathbf{i}} + (\nabla^2 F_y)\hat{\mathbf{j}} + (\nabla^2 F_z)\hat{\mathbf{k}}$.`,
          },
        ],
        visualId: 'grad-div-curl-fields',
        workedExamples: [
          {
            id: 'ex-7-2-1',
            number: 'Example 7.2.1',
            title: String.raw`Directional Derivative, Maximum Ascent, and Tangent Plane`,
            promptTex: String.raw`Consider the scalar potential field $\phi(x, y, z) = x^2 y - y z^3$ at the point $P_0 = (1, 2, -1)$.
(a) Find the directional derivative $D_{\hat{\mathbf{u}}}\phi$ at $P_0$ in the direction of $\mathbf{v} = (2, -1, 2)$.
(b) What is the maximum rate of increase of $\phi$ at $P_0$, and in what unit direction does it occur?
(c) Write the equation of the tangent plane to the level surface $\phi(x, y, z) = 4$ at $P_0$.`,
            stepsNote: String.raw`Always normalize $\mathbf{v}$ to a unit vector $\hat{\mathbf{u}} = \mathbf{v}/\|\mathbf{v}\|$ before taking the dot product $\nabla\phi\cdot\hat{\mathbf{u}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\nabla\phi(P_0)$.}
$$\nabla\phi(x, y, z) = (2xy,\, x^2 - z^3,\, -3yz^2) \implies \nabla\phi(1, 2, -1) = (4,\, 1 - (-1),\, -6) = (4, 2, -6).$$
Note $\phi(1, 2, -1) = 1(2) - 2(-1) = 4$, confirming $P_0$ lies on the level surface.

\textbf{Part (a): Directional derivative along $\mathbf{v}$.}
Normalize $\mathbf{v} = (2, -1, 2)$: $\|\mathbf{v}\| = \sqrt{4 + 1 + 4} = 3$, so $\hat{\mathbf{u}} = \left(\dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3}\right)$.
$$D_{\hat{\mathbf{u}}}\phi(P_0) = (4, 2, -6)\cdot\left(\dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3}\right) = \dfrac{8 - 2 - 12}{3} = -2.$$

\textbf{Part (b): Maximum ascent.}
The maximum rate of increase equals $\|\nabla\phi(P_0)\| = \sqrt{16 + 4 + 36} = \sqrt{56} = 2\sqrt{14}$, occurring in the unit direction $\dfrac{\nabla\phi}{\|\nabla\phi\|} = \dfrac{1}{\sqrt{14}}(2, 1, -3)$.

\textbf{Part (c): Tangent plane.}
Using $\nabla\phi(P_0)\cdot(\mathbf{r} - \mathbf{r}_0) = 0$:
$$4(x - 1) + 2(y - 2) - 6(z + 1) = 0 \implies 2x + y - 3z = 7.$$`,
          },
          {
            id: 'ex-7-2-2',
            number: 'Example 7.2.2',
            title: String.raw`Radial Power-Law Fields $\mathbf{r}/r^n$: Divergence, Curl, and Electrostatics`,
            promptTex: String.raw`Let $\mathbf{r} = (x, y, z)$ with $r = \|\mathbf{r}\| = \sqrt{x^2 + y^2 + z^2} > 0$. Compute $\nabla r$, $\nabla\cdot(r^{-n}\mathbf{r})$, and $\nabla\times(r^{-n}\mathbf{r})$ for any real exponent $n$. Interpret the special exponent $n = 3$ (Coulomb inverse-square electric field).`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\nabla r$.}
$$\dfrac{\partial r}{\partial x} = \dfrac{x}{r} \implies \nabla r = \dfrac{\mathbf{r}}{r} = \hat{\mathbf{r}}, \qquad \nabla(r^{-n}) = -n r^{-n-1}\nabla r = -n r^{-n-2}\mathbf{r}.$$

\textbf{Step 2: Divergence via the product rule $\nabla\cdot(\phi\mathbf{r}) = (\nabla\phi)\cdot\mathbf{r} + \phi(\nabla\cdot\mathbf{r})$.}
Since $\nabla\cdot\mathbf{r} = 1 + 1 + 1 = 3$ and $\mathbf{r}\cdot\mathbf{r} = r^2$:
$$\nabla\cdot(r^{-n}\mathbf{r}) = \bigl(-n r^{-n-2}\mathbf{r}\bigr)\cdot\mathbf{r} + 3r^{-n} = (3 - n)r^{-n}.$$
For the **Coulomb field** ($n = 3$, $\mathbf{E} \propto \mathbf{r}/r^3 = \hat{\mathbf{r}}/r^2$), we get $\nabla\cdot(\mathbf{r}/r^3) = (3 - 3)r^{-3} = 0$ everywhere away from the point charge at $r = 0$!

\textbf{Step 3: Curl via $\nabla\times(\phi\mathbf{r}) = (\nabla\phi)\times\mathbf{r} + \phi(\nabla\times\mathbf{r})$.}
Because $\nabla\phi = -n r^{-n-2}\mathbf{r}$ is parallel to $\mathbf{r}$ ($\mathbf{r}\times\mathbf{r} = \mathbf{0}$) and $\nabla\times\mathbf{r} = \mathbf{0}$:
$$\nabla\times(r^{-n}\mathbf{r}) = \mathbf{0} \qquad \text{for every } n \in \mathbb{R} \quad (r > 0).$$`,
          },
          {
            id: 'ex-7-2-3',
            number: 'Example 7.2.3',
            title: String.raw`Deriving the Electromagnetic Wave Equation via Curl of Curl`,
            promptTex: String.raw`In charge-free, current-free vacuum ($\rho = 0$, $\mathbf{J} = \mathbf{0}$), Maxwell's equations give $\nabla\cdot\mathbf{E} = 0$, $\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$, and $\nabla\times\mathbf{B} = \mu_0\varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$. Use the curl-of-curl identity $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E}$ to prove that light satisfies the 3D wave equation $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$.`,
            solutionTex: String.raw`Take the curl of Faraday's law $\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$ and commute spatial curl with $\dfrac{\partial}{\partial t}$:
$$\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{\partial}{\partial t}(\nabla\times\mathbf{B}) = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}.$$
Meanwhile, by the vector Laplacian identity and $\nabla\cdot\mathbf{E} = 0$:
$$\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} = -\nabla^2\mathbf{E}.$$
Equating both expressions gives $-\nabla^2\mathbf{E} = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$, hence:
$$\nabla^2\mathbf{E} = \dfrac{1}{c^2}\dfrac{\partial^2\mathbf{E}}{\partial t^2} \qquad \left(c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}}\right).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-2-1',
            number: '7.2.1',
            title: String.raw`Computing Divergence, Curl, and Laplacian Explicitly`,
            difficulty: 'Foundational',
            promptTex: String.raw`For the vector field $\mathbf{F}(x, y, z) = (x^2 z,\, -2 y^3 z^2,\, x y^2 z)$ and scalar field $\psi(x, y, z) = e^{-x}\cos y + z^2$, compute $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and $\nabla^2\psi$ at $(0, 0, 1)$.`,
            hintTex: String.raw`Evaluate partial derivatives symbolically first, then substitute $(0, 0, 1)$ at the end.`,
            solutionTex: String.raw`\textbf{Divergence:} $\nabla\cdot\mathbf{F} = 2xz - 6y^2 z^2 + xy^2 \implies (\nabla\cdot\mathbf{F})(0, 0, 1) = 0$.

\textbf{Curl:}
$$\nabla\times\mathbf{F} = \Bigl(2xyz - (-4y^3 z),\; x^2 - y^2 z,\; 0 - 0\Bigr) = (2xyz + 4y^3 z,\; x^2 - y^2 z,\; 0),$$
which also evaluates to $(0, 0, 0)$ at $(0, 0, 1)$.

\textbf{Laplacian:} $\psi_{xx} = e^{-x}\cos y$, $\psi_{yy} = -e^{-x}\cos y$, $\psi_{zz} = 2$, so $\nabla^2\psi = 2$ identically everywhere (including $(0, 0, 1)$).`,
          },
          {
            id: 'prob-7-2-2',
            number: '7.2.2',
            title: String.raw`Proving the Divergence of a Cross Product Identity`,
            difficulty: 'Standard',
            promptTex: String.raw`Prove that for any differentiable vector fields $\mathbf{F}, \mathbf{G}$,
$$\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$$
by expanding the $x$-component derivative and grouping terms cleanly.`,
            solutionTex: String.raw`Write $(\mathbf{F}\times\mathbf{G})_x = F_y G_z - F_z G_y$ and apply the product rule:
$$\partial_x(F_y G_z - F_z G_y) = (\partial_x F_y)G_z - (\partial_x F_z)G_y + F_y(\partial_x G_z) - F_z(\partial_x G_y).$$
Writing the cyclic $y$- and $z$-components similarly and summing $\partial_x(\cdot)_x + \partial_y(\cdot)_y + \partial_z(\cdot)_z$:
- Collecting coefficients of $G_x, G_y, G_z$ yields $G_x(\partial_y F_z - \partial_z F_y) + G_y(\partial_z F_x - \partial_x F_z) + G_z(\partial_x F_y - \partial_y F_x) = \mathbf{G}\cdot(\nabla\times\mathbf{F})$.
- Collecting coefficients of $F_x, F_y, F_z$ yields $-\mathbf{F}\cdot(\nabla\times\mathbf{G})$.
Adding them yields $\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$.`,
          },
          {
            id: 'prob-7-2-3',
            number: '7.2.3',
            title: String.raw`Angle Between Two Intersecting Equipotential Surfaces`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the cosine of the acute angle of intersection between the sphere $x^2 + y^2 + z^2 = 14$ and the paraboloid $z = x^2 + y^2 - 2$ at the point $(1, 2, 3)$.`,
            hintTex: String.raw`The angle between two surfaces equals the angle between their normal vectors $\nabla F_1$ and $\nabla F_2$ at the intersection point.`,
            solutionTex: String.raw`Define $F_1 = x^2 + y^2 + z^2$ and $F_2 = x^2 + y^2 - z$:
$$\nabla F_1(1, 2, 3) = (2x, 2y, 2z)\big|_{(1,2,3)} = (2, 4, 6), \qquad \nabla F_2(1, 2, 3) = (2x, 2y, -1)\big|_{(1,2,3)} = (2, 4, -1).$$
Compute dot product and norms:
$$\nabla F_1 \cdot \nabla F_2 = 4 + 16 - 6 = 14, \qquad \|\nabla F_1\| = \sqrt{4 + 16 + 36} = \sqrt{56}, \qquad \|\nabla F_2\| = \sqrt{4 + 16 + 1} = \sqrt{21}.$$
Hence $\cos\theta = \dfrac{14}{\sqrt{56 \cdot 21}} = \dfrac{14}{\sqrt{7^2 \cdot 8 \cdot 3}} = \dfrac{14}{7\sqrt{24}} = \dfrac{1}{\sqrt{6}}$.`,
          },
          {
            id: 'prob-7-2-4',
            number: '7.2.4',
            title: String.raw`Harmonic Radial Potentials ($\nabla^2 r^{-1} = 0$) and Debye–Hückel Screening`,
            difficulty: 'Derivation',
            promptTex: String.raw`For a spherically symmetric function $f(r)$ ($r > 0$), prove by Cartesian differentiation that $\nabla^2 f(r) = f''(r) + \dfrac{2}{r}f'(r)$. Use this to verify that the Coulomb potential $\phi(r) = \dfrac{q}{4\pi\varepsilon_0 r}$ is harmonic ($\nabla^2\phi = 0$ for $r > 0$), whereas the Debye–Hückel ionic-atmosphere potential $\phi_{\mathrm{DH}}(r) = \dfrac{q}{4\pi\varepsilon_0 r}e^{-\kappa_D r}$ satisfies the screened Poisson equation $\nabla^2\phi_{\mathrm{DH}} = \kappa_D^2\phi_{\mathrm{DH}}$.`,
            solutionTex: String.raw`Using $\nabla f(r) = f'(r)\dfrac{\mathbf{r}}{r}$ and Example 7.2.2 ($\nabla\cdot(g(r)\mathbf{r}) = r g'(r) + 3 g(r)$ with $g(r) = f'(r)/r$):
$$\nabla^2 f(r) = \nabla\cdot\left(\dfrac{f'(r)}{r}\mathbf{r}\right) = r\dfrac{r f''(r) - f'(r)}{r^2} + 3\dfrac{f'(r)}{r} = f''(r) + \dfrac{2}{r}f'(r) = \dfrac{1}{r}\dfrac{d^2}{dr^2}\bigl(r f(r)\bigr).$$
Equivalently, using $\dfrac{d^2}{dr^2}(rf) = r f'' + 2f'$, we have the radial Laplacian shortcut $\nabla^2 f(r) = \dfrac{1}{r}(rf)''$:
- For Coulomb $f(r) = C/r$, $rf(r) = C$ is constant, so $(rf)'' = 0 \implies \nabla^2(1/r) = 0$ for $r > 0$.
- For Debye–Hückel $f(r) = C\dfrac{e^{-\kappa_D r}}{r}$, $rf(r) = C e^{-\kappa_D r}$, so $(rf)'' = \kappa_D^2 C e^{-\kappa_D r}$, giving $\nabla^2\phi_{\mathrm{DH}} = \dfrac{\kappa_D^2 C e^{-\kappa_D r}}{r} = \kappa_D^2\phi_{\mathrm{DH}}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Gradient & Directional Derivative',
            formulaTex: String.raw`\displaystyle D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}, \qquad \nabla\phi \perp \{\phi = c\}`,
            conditionNote: String.raw`$\hat{\mathbf{u}}$ must be a unit vector ($\|\hat{\mathbf{u}}\| = 1$); max rate is $\|\nabla\phi\|$`,
          },
          {
            name: 'Divergence & Continuity Equation',
            formulaTex: String.raw`\displaystyle \nabla\cdot\mathbf{F} = \partial_x F_x + \partial_y F_y + \partial_z F_z, \qquad \dfrac{\partial c}{\partial t} + \nabla\cdot\mathbf{J} = 0`,
            conditionNote: String.raw`Pairs with Fick's First Law $\mathbf{J} = -D\nabla c$ to give $\partial_t c = D\nabla^2 c$`,
          },
          {
            name: 'Curl Determinant',
            formulaTex: String.raw`\displaystyle \nabla\times\mathbf{F} = \det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ F_x & F_y & F_z\end{bmatrix}`,
            conditionNote: String.raw`Vanishes everywhere for irrotational fields; equals $2\boldsymbol{\omega}$ for rigid rotation`,
          },
          {
            name: 'Second-Order Del Identities',
            formulaTex: String.raw`\displaystyle \nabla\times(\nabla\phi) = \mathbf{0}, \qquad \nabla\cdot(\nabla\times\mathbf{F}) = 0, \qquad \nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}`,
            conditionNote: String.raw`Requires $C^2$ continuous mixed partial derivatives`,
          },
          {
            name: 'Product Rule for Div of Cross Product',
            formulaTex: String.raw`\displaystyle \nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})`,
            conditionNote: String.raw`Crucial for Poynting electromagnetic energy flux $\mathbf{E}\times\mathbf{B}$`,
          },
        ],
        commonMistakes: [
          String.raw`Computing the directional derivative by dotting $\nabla\phi\cdot\mathbf{v}$ without dividing $\mathbf{v}$ by $\|\mathbf{v}\|$.`,
          String.raw`Evaluating the derivative $\nabla\cdot(\phi\mathbf{F})$ as $\phi(\nabla\cdot\mathbf{F})$ and forgetting the product-rule term $(\nabla\phi)\cdot\mathbf{F}$.`,
          String.raw`Treating $\nabla\cdot\mathbf{F}$ as a vector or $\nabla\times\mathbf{F}$ as a scalar (divergence is scalar; gradient and curl are vectors).`,
          String.raw`Forgetting the minus sign in $\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$.`,
        ],
      },
      {
        id: '7-3',
        chapterNumber: 7,
        sectionCode: '7.3',
        title: 'Line Integrals, Conservative Fields, and Scalar & Vector Potentials',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['7-2', '4-2', '5-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Exact state differentials dU, dH, dG (closed-cycle integral zero) versus path-dependent heat and work.',
          },
          {
            pageId: 'galvanic-cell',
            label: 'Galvanic Cells & Electrochemistry',
            context: 'Electrostatic potential work Delta V = -integral E . dr along ionic transport paths.',
          },
        ],
        learningObjectives: [
          String.raw`Parameterize smooth and piecewise curves to evaluate scalar line integrals $\int_C f\,ds$ and vector work integrals $\int_C \mathbf{F}\cdot d\mathbf{r}$.`,
          String.raw`Apply the Fundamental Theorem for Line Integrals $\int_A^B \nabla\phi\cdot d\mathbf{r} = \phi(B) - \phi(A)$ to evaluate conservative work in one step.`,
          String.raw`Test vector fields on simply connected domains via $\nabla\times\mathbf{F} = \mathbf{0}$, recognize punctured-domain exceptions, and construct scalar potentials $\phi(x,y,z)$.`,
          String.raw`Construct vector potentials $\mathbf{A}$ satisfying $\mathbf{B} = \nabla\times\mathbf{A}$ for divergence-free fields ($\nabla\cdot\mathbf{B} = 0$) and understand gauge invariance $\mathbf{A} \to \mathbf{A} + \nabla\chi$.`,
        ],
        overviewTex: String.raw`In thermodynamics and mechanics, some integrals depend intimately on the **path** taken (such as friction or reversible $P\,dV$ work around a Carnot cycle), while others depend **exclusively on the initial and final endpoints** (such as changes in internal energy $\Delta U$, Gibbs free energy $\Delta G$, or electrostatic potential energy $\Delta V$).

Section 7.3 formalizes both **scalar** and **vector line integrals** $\int_C \mathbf{F}\cdot d\mathbf{r}$, establishes the exact equivalence between path independence, vanishing closed-loop circulation, conservative potential gradients $\mathbf{F} = -\nabla U$, and the curl condition $\nabla\times\mathbf{F} = \mathbf{0}$ on simply connected domains, and explores both topological holes (the punctured vortex trap) and **vector potentials** $\mathbf{B} = \nabla\times\mathbf{A}$ used in NMR magnetic shielding.`,
        lectureBlocks: [
          {
            id: '7-3-line-integrals',
            heading: 'Scalar Arc-Length Integrals and Vector Work / Circulation Integrals',
            bodyTex: String.raw`Given a piecewise smooth curve $C$ parameterized by $\mathbf{r}(t) = \bigl(x(t), y(t), z(t)\bigr)$ for $a \le t \le b$, we define two distinct line integrals:
\begin{enumerate}
  \item \textbf{Scalar Line Integral (orientation-independent):} Accumulates a scalar density $f$ (such as mass per unit length) against differential arc length $ds = \|\mathbf{r}'(t)\|\,dt$:
  $$\int_C f(x, y, z)\,ds = \int_a^b f\bigl(\mathbf{r}(t)\bigr)\,\|\mathbf{r}'(t)\|\,dt.$$
  \item \textbf{Vector Work / Circulation Integral (orientation-dependent):} Projects a vector field $\mathbf{F} = (P, Q, R)$ onto the tangent displacement $d\mathbf{r} = \mathbf{T}\,ds = \mathbf{r}'(t)\,dt$:
  $$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (P\,dx + Q\,dy + R\,dz) = \int_a^b \mathbf{F}\bigl(\mathbf{r}(t)\bigr)\cdot\mathbf{r}'(t)\,dt.$$
\end{enumerate}
Reversing the direction of traversal along $C$ leaves $\int_C f\,ds$ unchanged, but flips the sign of vector work: $\int_{-C} \mathbf{F}\cdot d\mathbf{r} = -\int_C \mathbf{F}\cdot d\mathbf{r}$. A line integral over a closed loop ($A = B$) is denoted $\oint_C \mathbf{F}\cdot d\mathbf{r}$ and called the **circulation** of $\mathbf{F}$ around $C$.`,
          },
          {
            id: '7-3-conservative-topology',
            heading: 'Conservative Fields, Potential Reconstruction, and Topological Holes',
            bodyTex: String.raw`By the multivariable chain rule, $\dfrac{d}{dt}\phi(\mathbf{r}(t)) = \nabla\phi(\mathbf{r}(t))\cdot\mathbf{r}'(t)$. Integrating from $t = a$ to $t = b$ immediately gives the **Fundamental Theorem for Line Integrals**:
$$\int_C \nabla\phi\cdot d\mathbf{r} = \phi\bigl(\mathbf{r}(b)\bigr) - \phi\bigl(\mathbf{r}(a)\bigr).$$

\begin{theorem}[Characterization of Conservative Fields]
Let $\mathbf{F}$ be a $C^1$ vector field on an open, connected domain $\Omega \subseteq \mathbb{R}^3$. The first three conditions are always equivalent:
\begin{enumerate}
  \item $\mathbf{F} = \nabla\phi$ (or $-\nabla U$) for a scalar potential $\phi$ on $\Omega$;
  \item $\int_C \mathbf{F}\cdot d\mathbf{r}$ is independent of path between any two points in $\Omega$;
  \item $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0$ for every closed loop $C \subset \Omega$.
\end{enumerate}
Moreover, if $\Omega$ is **simply connected** (every closed loop can shrink continuously to a point inside $\Omega$ without snagging a hole), these three conditions are equivalent to the local **curl test**:
$$\nabla\times\mathbf{F} = \mathbf{0} \quad \text{everywhere in } \Omega.$$
\end{theorem}

**Crucial Topology Warning:** On the punctured plane $\Omega = \mathbb{R}^2 \setminus \{(0, 0)\}$ (not simply connected), the vortex field $\mathbf{F} = \dfrac{-y\hat{\mathbf{i}} + x\hat{\mathbf{j}}}{x^2 + y^2}$ satisfies $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere in $\Omega$, yet $\oint_{x^2+y^2=1} \mathbf{F}\cdot d\mathbf{r} = 2\pi \neq 0$ because the loop winds around the excluded singularity at the origin! Always verify domain connectivity alongside $\nabla\times\mathbf{F} = \mathbf{0}$.`,
          },
          {
            id: '7-3-potentials-gauge',
            heading: 'Reconstructing Scalar Potentials & Magnetic Vector Potentials',
            bodyTex: String.raw`Once $\nabla\times\mathbf{F} = \mathbf{0}$ holds on a simply connected region (matching the exact differential criterion $\partial_y P = \partial_x Q$, etc., from Section 5.1), we reconstruct $\phi(x, y, z)$ by integrating sequentially:
$$\phi(x, y, z) = \int P(x, y, z)\,dx + g(y, z),$$
then differentiating $\partial_y \phi = Q$ to pin down $g(y, z)$ up to $h(z)$, and finally differentiating $\partial_z \phi = R$ to determine $h(z)$ up to an additive constant $C$.

Conversely, when a vector field is **solenoidal** ($\nabla\cdot\mathbf{B} = 0$) on a star-shaped domain, it can be written as the curl of a **vector potential** $\mathbf{B} = \nabla\times\mathbf{A}$. Because $\nabla\times(\nabla\chi) \equiv \mathbf{0}$, $\mathbf{A}$ is never unique: replacing $\mathbf{A}' = \mathbf{A} + \nabla\chi$ for any smooth scalar gauge function $\chi$ leaves the physical magnetic field $\mathbf{B}$ strictly unchanged (**gauge invariance**, exploited in quantum chemistry via Gauge-Including Atomic Orbitals for NMR chemical shift calculations).`,
          },
        ],
        visualId: 'line-integrals-potentials',
        workedExamples: [
          {
            id: 'ex-7-3-1',
            number: 'Example 7.3.1',
            title: String.raw`Path Dependence vs. Conservative Potential Reconstruction`,
            promptTex: String.raw`(a) Evaluate $\displaystyle \int_C \bigl(y^2\,dx + 2xy\,dy + 3z^2\,dz\bigr)$ from $A = (1, 0, 0)$ to $B = (2, 1, 2)$ by first testing whether $\mathbf{F} = (y^2, 2xy, 3z^2)$ is conservative and finding $\phi(x, y, z)$.
(b) Contrast this with $\displaystyle \int_C (-y\,dx + x\,dy)$ from $(1, 0)$ to $(0, 1)$ along the straight segment versus the quarter unit circle.`,
            stepsNote: String.raw`Always run $\nabla\times\mathbf{F}$ before parameterizing complicated paths; if $\nabla\times\mathbf{F} = \mathbf{0}$ on $\mathbb{R}^3$, finding $\phi$ saves pages of algebra.`,
            solutionTex: String.raw`\textbf{Part (a): Conservative test and potential recovery.}
Check $\nabla\times\mathbf{F}$:
$$\nabla\times\mathbf{F} = (0 - 0,\; 0 - 0,\; 2y - 2y) = \mathbf{0} \quad \text{on all of } \mathbb{R}^3.$$
Since $\mathbb{R}^3$ is simply connected, $\mathbf{F} = \nabla\phi$. Integrate $\phi_x = y^2$:
$$\phi(x, y, z) = x y^2 + g(y, z).$$
Differentiate in $y$: $\phi_y = 2xy + g_y = 2xy \implies g_y = 0 \implies g = h(z)$. Differentiate in $z$: $\phi_z = h'(z) = 3z^2 \implies h(z) = z^3$. Thus $\phi(x, y, z) = x y^2 + z^3$, and:
$$\int_A^B \mathbf{F}\cdot d\mathbf{r} = \phi(2, 1, 2) - \phi(1, 0, 0) = (2\cdot 1^2 + 2^3) - 0 = 10.$$

\textbf{Part (b): Path-dependent field.}
Here $(\nabla\times\mathbf{F})_z = 1 - (-1) = 2 \neq 0$, so the integral depends on path:
- Straight line $(1-t, t)$, $0 \le t \le 1$: $-t(-dt) + (1-t)dt = dt \implies \int_0^1 1\,dt = 1$.
- Quarter circle $(\cos t, \sin t)$, $0 \le t \le \pi/2$: $(-\sin t)(-\sin t)dt + (\cos t)(\cos t)dt = dt \implies \int_0^{\pi/2} 1\,dt = \dfrac{\pi}{2} \neq 1$.`,
          },
          {
            id: 'ex-7-3-2',
            number: 'Example 7.3.2',
            title: String.raw`The Punctured Vortex Trap ($\nabla\times\mathbf{F} = \mathbf{0}$ Yet Circulation $= 2\pi$)`,
            promptTex: String.raw`Consider $\mathbf{F}(x, y) = \left(-\dfrac{y}{x^2 + y^2},\; \dfrac{x}{x^2 + y^2},\; 0\right)$ on $\Omega = \mathbb{R}^3 \setminus \{x = y = 0\}$. Show that $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere on $\Omega$, yet evaluate $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r}$ counter-clockwise around any circle $x^2 + y^2 = a^2$ ($a > 0$) to prove $\mathbf{F}$ has no global single-valued potential on $\Omega$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify $\nabla\times\mathbf{F} = \mathbf{0}$ away from the $z$-axis.}
For $x^2 + y^2 > 0$:
$$\dfrac{\partial Q}{\partial x} = \dfrac{(x^2 + y^2)(1) - x(2x)}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}, \qquad \dfrac{\partial P}{\partial y} = \dfrac{-(x^2 + y^2)(1) + y(2y)}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}.$$
Hence $(\nabla\times\mathbf{F})_z = Q_x - P_y = 0$ identically everywhere in $\Omega$.

\textbf{Step 2: Evaluate the closed-loop integral around $r = a$.}
Parameterize $C$ as $\mathbf{r}(\theta) = (a\cos\theta, a\sin\theta, 0)$ for $0 \le \theta \le 2\pi$, so $\mathbf{r}'(\theta) = (-a\sin\theta, a\cos\theta, 0)$ and $x^2 + y^2 = a^2$:
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} \left(-\dfrac{\sin\theta}{a},\, \dfrac{\cos\theta}{a},\, 0\right)\cdot(-a\sin\theta,\, a\cos\theta,\, 0)\,d\theta = \int_0^{2\pi} (\sin^2\theta + \cos^2\theta)\,d\theta = 2\pi \neq 0.$$
Locally $\mathbf{F} = \nabla\theta$ (polar angle!), which jumps by $2\pi$ upon circling the origin, preventing any continuous single-valued potential on $\Omega$.`,
          },
          {
            id: 'ex-7-3-3',
            number: 'Example 7.3.3',
            title: String.raw`Constructing a Magnetic Vector Potential and Verifying Gauge Freedom`,
            promptTex: String.raw`For a uniform static NMR magnetic field $\mathbf{B} = B_0\hat{\mathbf{k}}$, verify that both the Landau gauge $\mathbf{A}_1 = -B_0 y\hat{\mathbf{i}}$ and the symmetric gauge $\mathbf{A}_2 = \dfrac{1}{2}\mathbf{B}\times\mathbf{r} = \dfrac{B_0}{2}(-y\hat{\mathbf{i}} + x\hat{\mathbf{j}})$ satisfy $\nabla\times\mathbf{A} = \mathbf{B}$, and find the explicit scalar gauge function $\chi(x, y)$ linking $\mathbf{A}_2 = \mathbf{A}_1 + \nabla\chi$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify curls.}
$$\nabla\times\mathbf{A}_1 = \det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ -B_0 y & 0 & 0\end{bmatrix} = \bigl(0 - (-B_0)\bigr)\hat{\mathbf{k}} = B_0\hat{\mathbf{k}}.$$
$$\nabla\times\mathbf{A}_2 = \left(0,\; 0,\; \dfrac{\partial}{\partial x}\left(\dfrac{B_0 x}{2}\right) - \dfrac{\partial}{\partial y}\left(-\dfrac{B_0 y}{2}\right)\right) = \left(\dfrac{B_0}{2} + \dfrac{B_0}{2}\right)\hat{\mathbf{k}} = B_0\hat{\mathbf{k}}.$$

\textbf{Step 2: Find the gauge transformation $\chi$.}
Compute the difference:
$$\mathbf{A}_2 - \mathbf{A}_1 = \left(\dfrac{B_0}{2}y,\, \dfrac{B_0}{2}x,\, 0\right) = \nabla\left(\dfrac{B_0}{2}x y\right).$$
Therefore $\chi(x, y) = \dfrac{B_0}{2}x y$ generates the gauge transformation between the two vector potentials.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-3-1',
            number: '7.3.1',
            title: String.raw`Scalar Arc-Length Integral Over a Helix`,
            difficulty: 'Foundational',
            promptTex: String.raw`A thin polymer filament follows $\mathbf{r}(t) = (\cos t,\, \sin t,\, t)$ for $0 \le t \le 2\pi$ with linear mass density $\lambda(x, y, z) = z$. Compute its total mass $M = \displaystyle\int_C \lambda\,ds$.`,
            hintTex: String.raw`Compute $ds = \|\mathbf{r}'(t)\|\,dt = \sqrt{2}\,dt$ and substitute $z = t$.`,
            solutionTex: String.raw`With $\mathbf{r}'(t) = (-\sin t, \cos t, 1)$, we get $ds = \sqrt{\sin^2 t + \cos^2 t + 1}\,dt = \sqrt{2}\,dt$:
$$M = \int_0^{2\pi} t\sqrt{2}\,dt = \sqrt{2}\left[\dfrac{t^2}{2}\right]_0^{2\pi} = 2\sqrt{2}\,\pi^2.$$`,
          },
          {
            id: 'prob-7-3-2',
            number: '7.3.2',
            title: String.raw`Conservative Potential Recovery with Exponential & Trig Terms`,
            difficulty: 'Standard',
            promptTex: String.raw`Show that $\mathbf{F}(x, y, z) = \bigl(e^x\sin y + y z,\, e^x\cos y + x z,\, x y + 2z\bigr)$ is conservative on $\mathbb{R}^3$, find a scalar potential $\phi$ with $\phi(0, 0, 0) = 0$, and evaluate $\displaystyle \int_{(0,0,0)}^{(1, \pi/2, 3)} \mathbf{F}\cdot d\mathbf{r}$.`,
            solutionTex: String.raw`Checking curl components:
- $R_y - Q_z = x - x = 0$;
- $P_z - R_x = y - y = 0$;
- $Q_x - P_y = e^x\cos y + z - (e^x\cos y + z) = 0$.
Integrating $P = e^x\sin y + yz$ in $x$: $\phi = e^x\sin y + xyz + g(y, z)$.
Since $\phi_y = e^x\cos y + xz + g_y = Q$, $g_y = 0$; since $\phi_z = xy + h'(z) = R = xy + 2z$, $h(z) = z^2$. With $\phi(0,0,0) = 0$:
$$\phi(x, y, z) = e^x\sin y + x y z + z^2 \implies \int_{(0,0,0)}^{(1,\pi/2,3)} \mathbf{F}\cdot d\mathbf{r} = e^1(1) + \dfrac{3\pi}{2} + 9 = e + \dfrac{3\pi}{2} + 9.$$`,
          },
          {
            id: 'prob-7-3-3',
            number: '7.3.3',
            title: String.raw`Exactness Parameter in a 3D Differential Form`,
            difficulty: 'Standard',
            promptTex: String.raw`For what constant values of $a$ and $b$ is the differential form $(2x y + a z^3)\,dx + (x^2 + 3z)\,dy + (b x z^2 + 3y)\,dz$ exact on $\mathbb{R}^3$? Find the potential function $\phi(x, y, z)$ for those parameters.`,
            solutionTex: String.raw`Requiring $\nabla\times\mathbf{F} = \mathbf{0}$:
- $R_y - Q_z = 3 - 3 = 0$ (satisfied automatically);
- $Q_x - P_y = 2x - 2x = 0$ (satisfied automatically);
- $P_z - R_x = 3a z^2 - b z^2 = 0 \implies b = 3a$ (for any real $a$).
With $b = 3a$, integrating gives $\phi(x, y, z) = x^2 y + a x z^3 + 3 y z + C$.`,
          },
          {
            id: 'prob-7-3-4',
            number: '7.3.4',
            title: String.raw`Work Along an Oriented Piecewise Triangle`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the closed circulation $\displaystyle\oint_C (x y\,dx + x^2\,dy)$ counter-clockwise around the triangle with vertices $(0, 0) \to (1, 0) \to (1, 2) \to (0, 0)$ by direct piecewise parameterization.`,
            solutionTex: String.raw`Split $C$ into three directed segments:
1. $C_1$: $(t, 0)$, $0 \le t \le 1$, $dy = 0 \implies \int_0^1 0\,dt = 0$.
2. $C_2$: $(1, t)$, $0 \le t \le 2$, $dx = 0 \implies \int_0^2 1^2\,dt = 2$.
3. $C_3$: $(1-t, 2-2t)$, $0 \le t \le 1$ ($dx = -dt$, $dy = -2\,dt$):
$$\int_0^1 \Bigl[(1-t)(2-2t)(-1) + (1-t)^2(-2)\Bigr]\,dt = -4\int_0^1 (1 - t)^2\,dt = -\dfrac{4}{3}.$$
Summing the three segments gives $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0 + 2 - \dfrac{4}{3} = \dfrac{2}{3}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Scalar & Vector Line Integrals',
            formulaTex: String.raw`\displaystyle \int_C f\,ds = \int_a^b f(\mathbf{r}(t))\,\|\mathbf{r}'(t)\|\,dt, \qquad \int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt`,
            conditionNote: String.raw`Reversing path $C \to -C$ preserves $\int f\,ds$ but negates $\int \mathbf{F}\cdot d\mathbf{r}$`,
          },
          {
            name: 'Fundamental Theorem for Line Integrals',
            formulaTex: String.raw`\displaystyle \int_A^B \nabla\phi\cdot d\mathbf{r} = \phi(B) - \phi(A), \qquad \oint_C \nabla\phi\cdot d\mathbf{r} = 0`,
            conditionNote: String.raw`Holds for any piecewise smooth curve inside the domain of $\phi$`,
          },
          {
            name: 'Conservative Curl Criterion',
            formulaTex: String.raw`\displaystyle \mathbf{F} = \nabla\phi \iff \nabla\times\mathbf{F} = \mathbf{0} \quad (\text{on simply connected } \Omega)`,
            conditionNote: String.raw`Beware punctured domains where $\nabla\times\mathbf{F}=\mathbf{0}$ yet $\oint \mathbf{F}\cdot d\mathbf{r} \neq 0$`,
          },
          {
            name: 'Vector Potential & Gauge Freedom',
            formulaTex: String.raw`\displaystyle \nabla\cdot\mathbf{B} = 0 \implies \mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{A}' = \mathbf{A} + \nabla\chi`,
            conditionNote: String.raw`Every gradient shift $\nabla\chi$ leaves $\nabla\times\mathbf{A}' = \mathbf{B}$ invariant`,
          },
        ],
        commonMistakes: [
          String.raw`Concluding a field is conservative everywhere just because $\nabla\times\mathbf{F} = \mathbf{0}$ away from a point or line singularity (always check if closed loops enclose holes!).`,
          String.raw`Integrating $P\,dx$, $Q\,dy$, $R\,dz$ separately and blindly summing all three antiderivatives instead of merging shared mixed terms ($x^2 y$, etc.) once.`,
          String.raw`Evaluating $\int_C f\,ds$ by dropping $\|\mathbf{r}'(t)\|$ and integrating $f(\mathbf{r}(t))\,dt$ directly.`,
          String.raw`Forgetting to reverse the sign when parameterizing a return segment from $(1, 2)$ back to $(0, 0)$.`,
        ],
      },
      {
        id: '7-4',
        chapterNumber: 7,
        sectionCode: '7.4',
        title: "Green's, Divergence (Gauss'), and Stokes' Integral Theorems",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['7-3', '6-1', '6-4'],
        chemistryConnections: [
          {
            pageId: 'galvanic-cell',
            label: 'Galvanic Cells & Electrochemistry',
            context: "Gauss's law div E = rho/eps_0 and Poisson–Boltzmann electrostatic screening in electrolyte double layers.",
          },
          {
            pageId: 'pourbaix-diagram',
            label: 'Pourbaix & Corrosion Diagrams',
            context: 'Interfacial potential-flux balances and steady-state Laplace/Poisson boundary problems.',
          },
          {
            pageId: 'cyclic-voltammetry',
            label: 'Cyclic Voltammetry',
            context: "Deriving Fick's Second Law dc/dt = D laplacian c from Gauss's Divergence Theorem on electrode control volumes.",
          },
        ],
        learningObjectives: [
          String.raw`Apply both circulation and outward-flux forms of Green's Theorem in the plane, including area computation via $\frac{1}{2}\oint (x\,dy - y\,dx)$ and multiply connected domains.`,
          String.raw`Evaluate oriented surface flux integrals $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$.`,
          String.raw`Convert closed-surface flux integrals into volume divergence integrals via Gauss's Divergence Theorem and derive integral/differential forms of Gauss's Law and diffusion conservation.`,
          String.raw`Convert closed-loop circulation integrals into curl-flux surface integrals via Stokes' Theorem and exploit surface-cap invariance.`,
        ],
        overviewTex: String.raw`The Fundamental Theorem of Calculus states that integrating a derivative over an interval $[a, b]$ equals evaluating the function at its endpoints $a$ and $b$. Section 7.4 elevates that single principle across two and three dimensions through the three towering integral theorems of vector calculus: **Green's Theorem** (2D regions bounded by loops), **Gauss's Divergence Theorem** (3D volumes bounded by closed surfaces), and **Stokes' Theorem** (curved 3D surface caps bounded by closed space loops).

Far from being pure calculation shortcuts, these theorems convert integral conservation laws (total enclosed electric charge, net mass conservation, magnetic induction around a circuit) directly into the local partial differential equations ($\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\partial_t c = D\nabla^2 c$, Maxwell's equations) that govern physical chemistry, electrochemistry, and spectroscopy.`,
        lectureBlocks: [
          {
            id: '7-4-greens-theorem',
            heading: "Green's Theorem in the Plane: Circulation Form, Flux Form, and Area",
            bodyTex: String.raw`Let $D \subset \mathbb{R}^2$ be a bounded plane region whose piecewise smooth boundary $\partial D$ is oriented **positively** (counter-clockwise on the outer boundary, keeping $D$ on your left).

\begin{theorem}[Green's Theorem (2D Circulation & 2D Flux Forms)]
For any $C^1$ planar field $\mathbf{F} = (P, Q)$ on an open set containing $D$ and $\partial D$:
\begin{enumerate}
  \item \textbf{Circulation / Curl Form:}
  $$\oint_{\partial D} (P\,dx + Q\,dy) = \iint_D \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right) dA = \iint_D (\nabla\times\mathbf{F})\cdot\hat{\mathbf{k}}\,dA.$$
  \item \textbf{Outward Flux / Divergence Form} (with outward unit normal $\hat{\mathbf{n}}\,ds = (dy, -dx)$):
  $$\oint_{\partial D} \mathbf{F}\cdot\hat{\mathbf{n}}\,ds = \oint_{\partial D} (P\,dy - Q\,dx) = \iint_D \left(\dfrac{\partial P}{\partial x} + \dfrac{\partial Q}{\partial y}\right) dA = \iint_D (\nabla\cdot\mathbf{F})\,dA.$$
\end{enumerate}
\end{theorem}

Choosing $P = -\frac{1}{2}y$ and $Q = \frac{1}{2}x$ gives $Q_x - P_y = 1$, producing the classic **planimeter area formula** (used to integrate $P\text{--}V$ indicator diagrams and hysteresis loops):
$$\operatorname{Area}(D) = \dfrac{1}{2}\oint_{\partial D} (x\,dy - y\,dx) = \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx.$$
If $D$ contains an interior hole $D_{\mathrm{in}}$, orient the outer loop CCW and the inner loop **clockwise** so that the interior $D$ remains on the left of every boundary piece: $\oint_{\partial D_{\mathrm{out}}} - \oint_{\partial D_{\mathrm{in}}} = \iint_D (Q_x - P_y)\,dA$.`,
          },
          {
            id: '7-4-surface-flux-gauss',
            heading: "Oriented Surface Flux and Gauss's Divergence Theorem",
            bodyTex: String.raw`For a smooth oriented surface $S$ parameterized by $\mathbf{r}(u, v)$ with unit normal $\hat{\mathbf{n}} = \pm\dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ and scalar area element $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$ (Section 6.4), the **oriented flux** of $\mathbf{F}$ across $S$ simplifies because the norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ cancels:
$$\Phi = \iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \pm\iint_{D_{uv}} \mathbf{F}\bigl(\mathbf{r}(u, v)\bigr)\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv.$$
When $S = \partial V$ is a closed surface enclosing a 3D solid $V$ with outward normal $\hat{\mathbf{n}}$, summing microscopic flux boxes across $V$ cancels all interior faces, leaving **Gauss's Divergence Theorem**:
$$\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV.$$
Applying this to an arbitrary control volume $V$ turns global **charge conservation** $\dfrac{d}{dt}\iiint_V \rho\,dV = -\oiint_{\partial V}\mathbf{J}\cdot\hat{\mathbf{n}}\,d\sigma$ into $\iiint_V \left(\dfrac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J}\right)dV = 0$; since $V$ is arbitrary, the integrand itself must vanish identically ($\partial_t\rho + \nabla\cdot\mathbf{J} = 0$). Likewise, Gauss's electrostatic flux law $\oiint_{\partial V}\mathbf{E}\cdot\hat{\mathbf{n}}\,d\sigma = \dfrac{1}{\varepsilon_0}\iiint_V \rho\,dV$ reduces directly to $\nabla\cdot\mathbf{E} = \dfrac{\rho}{\varepsilon_0}$.`,
          },
          {
            id: '7-4-stokes-theorem',
            heading: "Stokes' Theorem, Cap Invariance, and Unification",
            bodyTex: String.raw`Lifting Green's circulation theorem from a flat $xy$-plane to any curved oriented surface $S \subset \mathbb{R}^3$ bounded by a piecewise smooth closed curve $\partial S$ gives **Stokes' Theorem**:
$$\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma,$$
where the boundary traversal $\partial S$ obeys the **right-hand rule** relative to the chosen unit normal $\hat{\mathbf{n}}$ (curling fingers along $\partial S$ aligns your thumb with $\hat{\mathbf{n}}$).

**Surface-Cap Invariance Corollary:** Notice that the left-hand side $\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r}$ depends **only on the boundary loop** $\partial S$, not on which surface $S$ spans it! Therefore, if $S_1$ and $S_2$ share the same oriented boundary $\partial S$, then $\iint_{S_1}(\nabla\times\mathbf{F})\cdot d\mathbf{S} = \iint_{S_2}(\nabla\times\mathbf{F})\cdot d\mathbf{S}$. Whenever a flux integral asks for $\iint_S (\nabla\times\mathbf{F})\cdot d\mathbf{S}$ over a messy curved dome, you may freely swap $S$ for the flat disk spanning $\partial S$!`,
          },
        ],
        visualId: 'greens-gauss-stokes',
        workedExamples: [
          {
            id: 'ex-7-4-1',
            number: 'Example 7.4.1',
            title: String.raw`Green's Theorem on a Multiply Connected Annulus`,
            promptTex: String.raw`Let $\mathbf{F} = \left(\dfrac{-y}{x^2 + y^2} + 3y,\; \dfrac{x}{x^2 + y^2} + 5x\right)$ and let $C_{\mathrm{out}}$ be the counter-clockwise ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ enclosing the origin. Evaluate $\displaystyle\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r}$ cleanly by pairing $C_{\mathrm{out}}$ with an inner unit circle $C_{\mathrm{in}}: x^2 + y^2 = 1$ via Green's Theorem.`,
            stepsNote: String.raw`Because $\mathbf{F}$ blows up at $(0, 0)$, you cannot apply Green's theorem to the whole elliptical disk; instead apply it on the annulus $D$ between $C_{\mathrm{out}}$ and $C_{\mathrm{in}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $(\nabla\times\mathbf{F})_z$ on the annulus $D$.}
In Example 7.3.2, the singular vortex part $(-y/r^2, x/r^2)$ has zero curl on $D$. Thus only $(3y, 5x)$ contributes:
$$\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y} = 5 - 3 = 2 \qquad \text{everywhere on } D.$$

\textbf{Step 2: Apply Green's theorem with CCW orientation on both $C_{\mathrm{out}}$ and $C_{\mathrm{in}}$.}
$$\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r} - \oint_{C_{\mathrm{in}}} \mathbf{F}\cdot d\mathbf{r} = \iint_D 2\,dA = 2\bigl(\operatorname{Area}(E_{3,2}) - \operatorname{Area}(B_1)\bigr) = 2(6\pi - \pi) = 10\pi.$$

\textbf{Step 3: Evaluate the easy inner circle integral.}
Around $C_{\mathrm{in}}$ ($r = 1$), the vortex part contributes $2\pi$ and the $(3y, 5x)$ part contributes $2\cdot\operatorname{Area}(B_1) = 2\pi$, so $\oint_{C_{\mathrm{in}}} \mathbf{F}\cdot d\mathbf{r} = 4\pi$. Adding yields:
$$\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r} = 10\pi + 4\pi = 14\pi.$$`,
          },
          {
            id: 'ex-7-4-2',
            number: 'Example 7.4.2',
            title: String.raw`Gauss's Divergence Theorem Across a Hemisphere + Disk vs. Closed Sphere`,
            promptTex: String.raw`Let $\mathbf{F}(x, y, z) = (x^3 + y z,\; y^3 - x z,\; z^3 + x y)$. Compute the outward flux $\displaystyle\oiint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ across the full closed sphere $S: x^2 + y^2 + z^2 = R^2$, and also compute the upward flux across ONLY the open upper hemisphere $z = \sqrt{R^2 - x^2 - y^2}$ without parameterizing spherical cross products.`,
            solutionTex: String.raw`\textbf{Step 1: Full closed sphere via Gauss's Divergence Theorem.}
$$\nabla\cdot\mathbf{F} = 3x^2 + 3y^2 + 3z^2 = 3r^2.$$
Integrating over the solid ball $V_R$ in spherical coordinates ($dV = 4\pi r^2\,dr$ for spherically symmetric integrands):
$$\oiint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_{V_R} 3r^2\,dV = \int_0^R 3r^2 (4\pi r^2)\,dr = 12\pi\left[\dfrac{r^5}{5}\right]_0^R = \dfrac{12\pi}{5}R^5.$$

\textbf{Step 2: Open upper hemisphere $S_+$ by closing the bottom with disk $D_0$.}
Close the upper hemisphere $S_+$ with the flat bottom disk $D_0$ ($z = 0$, $x^2 + y^2 \le R^2$, whose outward unit normal from the upper half-ball $V_+$ is $\hat{\mathbf{n}} = -\hat{\mathbf{k}}$):
$$\iint_{D_0} \mathbf{F}\cdot(-\hat{\mathbf{k}})\,dA = \iint_{x^2+y^2\le R^2} -(0 + xy)\,dx\,dy = 0 \quad (\text{by odd parity in } x).$$
Meanwhile, over the upper half-ball $V_+$, $\iiint_{V_+} 3r^2\,dV = \dfrac{1}{2}\iiint_{V_R} 3r^2\,dV = \dfrac{6\pi}{5}R^5$. Thus:
$$\iint_{S_+} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_{V_+} (\nabla\cdot\mathbf{F})\,dV - \iint_{D_0} \mathbf{F}\cdot(-\hat{\mathbf{k}})\,dA = \dfrac{6\pi}{5}R^5.$$`,
          },
          {
            id: 'ex-7-4-3',
            number: 'Example 7.4.3',
            title: String.raw`Stokes' Theorem and Surface-Cap Replacement on a Paraboloid`,
            promptTex: String.raw`Let $S$ be the paraboloid cap $z = 4 - x^2 - y^2$ above $z = 0$ oriented with upward unit normal $\hat{\mathbf{n}}$, and let $\mathbf{F} = (z - y,\; x + z^2,\; x^2 y)$. Compute $\displaystyle\iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma$ using Stokes' Theorem and cap invariance.`,
            solutionTex: String.raw`\textbf{Method 1: Convert directly to the boundary circle $\partial S$ ($z = 0$, $x^2 + y^2 = 4$, CCW).}
Parameterize $\partial S$ by $\mathbf{r}(t) = (2\cos t, 2\sin t, 0)$ for $0 \le t \le 2\pi$, with $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$, $dz = 0$, and $z = 0$:
$$\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} \bigl[(-2\sin t)(-2\sin t) + (2\cos t)(2\cos t)\bigr]\,dt = \int_0^{2\pi} 4\,dt = 8\pi.$$

\textbf{Method 2: Cap-invariance check via the flat disk $D: z = 0, x^2+y^2 \le 4$ ($\hat{\mathbf{n}} = \hat{\mathbf{k}}$).}
Compute only the $z$-component of $\nabla\times\mathbf{F}$:
$$(\nabla\times\mathbf{F})_z = \dfrac{\partial}{\partial x}(x + z^2) - \dfrac{\partial}{\partial y}(z - y) = 1 - (-1) = 2.$$
Replacing the paraboloid $S$ with the flat disk $D$ sharing the same boundary $\partial S$:
$$\iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = \iint_D (\nabla\times\mathbf{F})\cdot\hat{\mathbf{k}}\,dA = \iint_{x^2+y^2 \le 4} 2\,dA = 2(4\pi) = 8\pi.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-4-1',
            number: '7.4.1',
            title: String.raw`Area of an Astroid / Ellipse via Green's Planimeter Formula`,
            difficulty: 'Foundational',
            promptTex: String.raw`Use Green's area formula $A = \dfrac{1}{2}\displaystyle\oint_C (x\,dy - y\,dx)$ to find the area enclosed by the astroid $\mathbf{r}(t) = (a\cos^3 t,\, a\sin^3 t)$ ($0 \le t \le 2\pi$, $a > 0$).`,
            hintTex: String.raw`Compute $x\,dy - y\,dx$ using $dx = -3a\cos^2 t\sin t\,dt$ and $dy = 3a\sin^2 t\cos t\,dt$, then simplify $\sin^2 t\cos^2 t = \frac{1}{4}\sin^2(2t)$.`,
            solutionTex: String.raw`Evaluate $x\,dy - y\,dx$:
$$x\,dy - y\,dx = (a\cos^3 t)(3a\sin^2 t\cos t\,dt) - (a\sin^3 t)(-3a\cos^2 t\sin t\,dt) = 3a^2\sin^2 t\cos^2 t(\cos^2 t + \sin^2 t)\,dt = \dfrac{3a^2}{4}\sin^2(2t)\,dt.$$
Since the average of $\sin^2(2t)$ over $[0, 2\pi]$ is $\frac{1}{2}$:
$$A = \dfrac{1}{2}\int_0^{2\pi} \dfrac{3a^2}{4}\sin^2(2t)\,dt = \dfrac{3a^2}{8}\cdot\pi = \dfrac{3}{8}\pi a^2.$$`,
          },
          {
            id: 'prob-7-4-2',
            number: '7.4.2',
            title: String.raw`Divergence Theorem on a Closed Cylinder`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ for $\mathbf{F}(x, y, z) = (x^2 y,\, x y^2,\, z(x^2 + y^2))$ over the entire closed surface of the cylinder $x^2 + y^2 \le R^2$, $0 \le z \le H$ (including top and bottom disks).`,
            solutionTex: String.raw`Compute $\nabla\cdot\mathbf{F} = 2xy + 2xy + (x^2 + y^2) = 4xy + (x^2 + y^2)$. By Gauss's Divergence Theorem in cylindrical coordinates ($r \in [0, R]$, $\theta \in [0, 2\pi]$, $z \in [0, H]$):
- Notice $4xy = 4r^2\cos\theta\sin\theta$ integrates to $0$ over $[0, 2\pi]$.
- The remaining term gives:
$$\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \int_0^H \int_0^{2\pi} \int_0^R r^2\cdot r\,dr\,d\theta\,dz = H(2\pi)\dfrac{R^4}{4} = \dfrac{1}{2}\pi H R^4.$$`,
          },
          {
            id: 'prob-7-4-3',
            number: '7.4.3',
            title: String.raw`Stokes' Circulation Around a Plane-Cylinder Intersection Ellipse`,
            difficulty: 'Standard',
            promptTex: String.raw`Use Stokes' Theorem to evaluate $\displaystyle\oint_C \mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F} = (y^2,\, z^2,\, x^2)$ along the closed curve $C$ where the plane $x + y + z = 1$ cuts the cylinder $x^2 + y^2 = 4$, oriented counter-clockwise when viewed from above.`,
            hintTex: String.raw`Span $C$ with the flat tilted plane disk $S: z = 1 - x - y$ above $x^2 + y^2 \le 4$, where $\mathbf{N}\,dA = (-z_x, -z_y, 1)\,dx\,dy = (1, 1, 1)\,dx\,dy$.`,
            solutionTex: String.raw`Compute $\nabla\times\mathbf{F} = (-2z, -2x, -2y)$.
On the planar cap $z = 1 - x - y$ above $D_{xy}: x^2 + y^2 \le 4$, the upward surface-area normal vector is $\hat{\mathbf{n}}\,d\sigma = (1, 1, 1)\,dx\,dy$. Thus:
$$(\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = -2(z + x + y)\,dx\,dy = -2(1)\,dx\,dy,$$
since $x + y + z = 1$ everywhere on the plane $S$! Integrating over $D_{xy}$ (radius $2$) gives:
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_{x^2+y^2\le 4} (-2)\,dx\,dy = -2(4\pi) = -8\pi.$$`,
          },
          {
            id: 'prob-7-4-4',
            number: '7.4.4',
            title: String.raw`Gauss's Law for a Uniformly Charged Sphere and Green's First Identity`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Use Gauss's Divergence Theorem to prove **Green's First Identity**: for smooth scalar fields $u, v$ on a solid $V$,
$$\iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u(\nabla v\cdot\hat{\mathbf{n}})\,d\sigma.$$
(b) Setting $u = v$ when $v = 0$ on $\partial V$ and $\nabla^2 v = 0$ in $V$, prove that Laplace's equation has a **unique solution** (crucial for quantum/electrostatic boundary-value uniqueness).`,
            solutionTex: String.raw`\textbf{Part (a):} Apply the divergence product rule to $\mathbf{F} = u\nabla v$:
$$\nabla\cdot(u\nabla v) = \nabla u\cdot\nabla v + u(\nabla\cdot\nabla v) = \nabla u\cdot\nabla v + u\nabla^2 v.$$
Integrating over $V$ and applying Gauss's Divergence Theorem immediately yields:
$$\iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u(\nabla v\cdot\hat{\mathbf{n}})\,d\sigma.$$

\textbf{Part (b):} If two solutions $\phi_1, \phi_2$ satisfy $\nabla^2\phi_i = f$ in $V$ and $\phi_i = g$ on $\partial V$, let $w = \phi_1 - \phi_2$. Then $\nabla^2 w = 0$ in $V$ and $w = 0$ on $\partial V$. Setting $u = v = w$ in Green's First Identity zeroes both $u\nabla^2 v$ and the boundary integral, leaving:
$$\iiint_V \|\nabla w\|^2\,dV = 0 \implies \nabla w = \mathbf{0} \text{ in } V \implies w = \text{const} = 0 \quad (\text{since } w|_{\partial V} = 0).$$
Thus $\phi_1 \equiv \phi_2$ identically!`,
          },
        ],
        formulaSheet: [
          {
            name: "Green's Theorem (Circulation & Flux)",
            formulaTex: String.raw`\displaystyle \oint_{\partial D} (P\,dx + Q\,dy) = \iint_D (Q_x - P_y)\,dA, \qquad \oint_{\partial D}\mathbf{F}\cdot\hat{\mathbf{n}}\,ds = \iint_D (\nabla\cdot\mathbf{F})\,dA`,
            conditionNote: String.raw`Requires positive boundary orientation (interior $D$ on the left)`,
          },
          {
            name: 'Oriented Surface Flux Integral',
            formulaTex: String.raw`\displaystyle \iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \pm\iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv`,
            conditionNote: String.raw`The norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ cancels between $\hat{\mathbf{n}}$ and $d\sigma$`,
          },
          {
            name: "Gauss's Divergence Theorem",
            formulaTex: String.raw`\displaystyle \oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV`,
            conditionNote: String.raw`Closed surface $\partial V$ with outward normal $\hat{\mathbf{n}}$; field must be $C^1$ throughout $V$`,
          },
          {
            name: "Stokes' Theorem",
            formulaTex: String.raw`\displaystyle \oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma`,
            conditionNote: String.raw`Right-hand-rule coupling between $\partial S$ and $\hat{\mathbf{n}}$; invariant across caps sharing $\partial S$`,
          },
          {
            name: "Green's First Identity",
            formulaTex: String.raw`\displaystyle \iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u\,\dfrac{\partial v}{\partial n}\,d\sigma`,
            conditionNote: String.raw`3D integration by parts; proves uniqueness of electrostatic and quantum boundary-value problems`,
          },
        ],
        commonMistakes: [
          String.raw`Applying Gauss's Divergence Theorem to an **open** surface (like an uncapped hemisphere) without first closing it with a flat cap and subtracting the cap flux.`,
          String.raw`Applying Green's or Gauss's Theorem across a singularity (such as $1/r^2$ at the origin) where $\nabla\cdot\mathbf{F}$ fails to exist everywhere inside $V$.`,
          String.raw`Confusing the outward flux normal $\mathbf{F}\cdot\hat{\mathbf{n}}\,ds = P\,dy - Q\,dx$ with the tangential circulation form $P\,dx + Q\,dy$ in Green's Theorem.`,
          String.raw`Forgetting to keep $\|\mathbf{r}_u\times\mathbf{r}_v\|$ out of vector flux $\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$ (it already cancels against the normal denominator).`,
        ],
      },
      {
        id: '7-5',
        chapterNumber: 7,
        sectionCode: '7.5',
        title: 'Orthogonal Curvilinear Coordinates: Scale Factors and Laplacian',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['7-2', '6-3', '5-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Spherical Laplacian separating radial wavefunctions R_{nl}(r) from angular spherical harmonics Y_l^m.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: 'Cylindrical and spherical symmetry reduction of the quantum kinetic energy operator.',
          },
        ],
        learningObjectives: [
          String.raw`Compute Lamé scale factors $h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|$ and moving orthonormal basis vectors $\hat{\mathbf{e}}_i$ for any orthogonal curvilinear coordinate system.`,
          String.raw`Write arc lengths $ds^2 = \sum h_i^2 dq_i^2$, area elements, and volume elements $dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3$ directly from scale factors.`,
          String.raw`Apply the unified curvilinear formulas for $\nabla\psi$, $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and $\nabla^2\psi$ in cylindrical and spherical coordinates.`,
          String.raw`Connect the spherical Laplacian $\nabla^2\psi$ directly to the radial-angular separation of the hydrogen atom Schrödinger equation.`,
        ],
        overviewTex: String.raw`Real atoms, linear molecules, and cylindrical electrodes do not sit inside Cartesian cubes. Solving Laplace's equation, Fick's diffusion equation, or the quantum mechanical Schrödinger equation $\hat{H}\psi = E\psi$ for a central Coulomb potential $V(r) = -e^2/(4\pi\varepsilon_0 r)$ requires expressing $\nabla\psi$, $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and especially the **Laplacian** $\nabla^2\psi$ directly in **cylindrical** and **spherical** coordinates.

Rather than memorizing dozens of disconnected coordinate formulas, Section 7.5 derives all four differential operators once and for all from three **Lamé scale factors** $(h_1, h_2, h_3)$ using Gauss's and Stokes' theorems on infinitesimal curvilinear boxes. With $(h_r, h_\theta, h_z) = (1, r, 1)$ and $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$, every curvilinear operator follows immediately.`,
        lectureBlocks: [
          {
            id: '7-5-scale-factors',
            heading: 'Orthogonal Coordinate Geometry and Lamé Scale Factors',
            bodyTex: String.raw`Suppose coordinates $(q_1, q_2, q_3)$ parameterize space via $\mathbf{r}(q_1, q_2, q_3)$ such that the three coordinate tangent vectors $\dfrac{\partial\mathbf{r}}{\partial q_i}$ are mutually perpendicular everywhere. Define the **Lamé scale factors** $h_i > 0$ and the local right-handed orthonormal triad $\hat{\mathbf{e}}_i$:
$$h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|, \qquad \hat{\mathbf{e}}_i = \dfrac{1}{h_i}\dfrac{\partial\mathbf{r}}{\partial q_i}, \qquad \hat{\mathbf{e}}_i\cdot\hat{\mathbf{e}}_j = \delta_{ij}, \qquad \hat{\mathbf{e}}_1\times\hat{\mathbf{e}}_2 = \hat{\mathbf{e}}_3.$$
Because $d\mathbf{r} = h_1 dq_1\,\hat{\mathbf{e}}_1 + h_2 dq_2\,\hat{\mathbf{e}}_2 + h_3 dq_3\,\hat{\mathbf{e}}_3$, an infinitesimal coordinate cell is a rectangular box with side lengths $h_1 dq_1$, $h_2 dq_2$, and $h_3 dq_3$:
$$ds^2 = h_1^2 dq_1^2 + h_2^2 dq_2^2 + h_3^2 dq_3^2, \qquad dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3.$$
For our two flagship chemistry coordinate systems:
\begin{itemize}
  \item \textbf{Cylindrical $(r, \theta, z)$:} $\mathbf{r} = (r\cos\theta,\, r\sin\theta,\, z) \implies (h_r, h_\theta, h_z) = (1,\, r,\, 1)$, $dV = r\,dr\,d\theta\,dz$.
  \item \textbf{Spherical $(r, \theta, \phi)$:} $\mathbf{r} = (r\sin\theta\cos\phi,\, r\sin\theta\sin\phi,\, r\cos\theta) \implies (h_r, h_\theta, h_\phi) = (1,\, r,\, r\sin\theta)$, $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$.
\end{itemize}
Critically, unlike Cartesian $\hat{\mathbf{i}}, \hat{\mathbf{j}}, \hat{\mathbf{k}}$, the unit basis vectors $\hat{\mathbf{e}}_i$ rotate as you move in space ($\partial_\theta \hat{\mathbf{e}}_r = \hat{\mathbf{e}}_\theta$, etc.), which is precisely why extra $r$ and $\sin\theta$ factors appear inside divergence, curl, and Laplacian!`,
          },
          {
            id: '7-5-unified-operators',
            heading: 'Unified Formulas for Gradient, Divergence, Curl, and Laplacian',
            bodyTex: String.raw`Applying directional derivatives ($d\psi = \nabla\psi\cdot d\mathbf{r}$), Gauss's Divergence Theorem to the six faces of an infinitesimal $h_1 dq_1 \times h_2 dq_2 \times h_3 dq_3$ box, and Stokes' Theorem to its edges produces four exact universal formulas for any vector field $\mathbf{F} = F_1\hat{\mathbf{e}}_1 + F_2\hat{\mathbf{e}}_2 + F_3\hat{\mathbf{e}}_3$:

\begin{align*}
\text{Gradient:} \qquad \nabla\psi &= \dfrac{1}{h_1}\dfrac{\partial\psi}{\partial q_1}\hat{\mathbf{e}}_1 + \dfrac{1}{h_2}\dfrac{\partial\psi}{\partial q_2}\hat{\mathbf{e}}_2 + \dfrac{1}{h_3}\dfrac{\partial\psi}{\partial q_3}\hat{\mathbf{e}}_3, \\[6pt]
\text{Divergence:} \qquad \nabla\cdot\mathbf{F} &= \dfrac{1}{h_1 h_2 h_3}\left[\dfrac{\partial}{\partial q_1}(h_2 h_3 F_1) + \dfrac{\partial}{\partial q_2}(h_3 h_1 F_2) + \dfrac{\partial}{\partial q_3}(h_1 h_2 F_3)\right], \\[6pt]
\text{Curl:} \qquad \nabla\times\mathbf{F} &= \dfrac{1}{h_1 h_2 h_3}\det\begin{bmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_{q_1} & \partial_{q_2} & \partial_{q_3} \\ h_1 F_1 & h_2 F_2 & h_3 F_3 \end{bmatrix}, \\[6pt]
\text{Laplacian:} \qquad \nabla^2\psi &= \dfrac{1}{h_1 h_2 h_3}\left[\dfrac{\partial}{\partial q_1}\!\left(\dfrac{h_2 h_3}{h_1}\dfrac{\partial\psi}{\partial q_1}\right) + \dfrac{\partial}{\partial q_2}\!\left(\dfrac{h_3 h_1}{h_2}\dfrac{\partial\psi}{\partial q_2}\right) + \dfrac{\partial}{\partial q_3}\!\left(\dfrac{h_1 h_2}{h_3}\dfrac{\partial\psi}{\partial q_3}\right)\right].
\end{align*}`,
          },
          {
            id: '7-5-spherical-hydrogen',
            heading: 'Spherical & Cylindrical Operators in Quantum Chemistry',
            bodyTex: String.raw`Substituting $(h_r, h_\theta, h_z) = (1, r, 1)$ gives the **cylindrical Laplacian**:
$$\nabla^2\psi = \dfrac{1}{r}\dfrac{\partial}{\partial r}\!\left(r\dfrac{\partial\psi}{\partial r}\right) + \dfrac{1}{r^2}\dfrac{\partial^2\psi}{\partial\theta^2} + \dfrac{\partial^2\psi}{\partial z^2}.$$
Substituting $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$ with $h_1 h_2 h_3 = r^2\sin\theta$ gives the **spherical gradient and Laplacian**:
$$\nabla\psi = \dfrac{\partial\psi}{\partial r}\hat{\mathbf{e}}_r + \dfrac{1}{r}\dfrac{\partial\psi}{\partial\theta}\hat{\mathbf{e}}_\theta + \dfrac{1}{r\sin\theta}\dfrac{\partial\psi}{\partial\phi}\hat{\mathbf{e}}_\phi,$$
$$\nabla^2\psi = \dfrac{1}{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial\psi}{\partial r}\right) + \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial\psi}{\partial\theta}\right) + \dfrac{1}{r^2\sin^2\theta}\dfrac{\partial^2\psi}{\partial\phi^2}.$$
In the **hydrogen atom Schrödinger equation** $-\dfrac{\hbar^2}{2\mu}\nabla^2\psi - \dfrac{e^2}{4\pi\varepsilon_0 r}\psi = E\psi$, the angular portion of $\nabla^2\psi$ equals $-\dfrac{\hat{L}^2}{\hbar^2 r^2}$, where $\hat{L}^2 Y_l^m = \hbar^2 l(l+1) Y_l^m$. That single separation converts the 3D PDE directly into the 1D radial hydrogen orbital equation that quantizes energy levels $E_n$ and generates $s, p, d, f$ atomic orbitals!`,
          },
        ],
        visualId: 'curvilinear-del-operators',
        workedExamples: [
          {
            id: 'ex-7-5-1',
            number: 'Example 7.5.1',
            title: String.raw`Deriving Spherical Scale Factors and Basis Orthogonality`,
            promptTex: String.raw`From $\mathbf{r}(r, \theta, \phi) = (r\sin\theta\cos\phi,\, r\sin\theta\sin\phi,\, r\cos\theta)$, compute $\partial_r\mathbf{r}$, $\partial_\theta\mathbf{r}$, and $\partial_\phi\mathbf{r}$, prove they are mutually orthogonal, extract $(h_r, h_\theta, h_\phi)$, and check $\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_\phi$.`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate $\mathbf{r}$ with respect to each coordinate.}
\begin{align*}
\dfrac{\partial\mathbf{r}}{\partial r} &= (\sin\theta\cos\phi,\; \sin\theta\sin\phi,\; \cos\theta), \\
\dfrac{\partial\mathbf{r}}{\partial\theta} &= (r\cos\theta\cos\phi,\; r\cos\theta\sin\phi,\; -r\sin\theta), \\
\dfrac{\partial\mathbf{r}}{\partial\phi} &= (-r\sin\theta\sin\phi,\; r\sin\theta\cos\phi,\; 0).
\end{align*}

\textbf{Step 2: Norms (scale factors) and mutual dot products.}
- $h_r = \sqrt{\sin^2\theta(\cos^2\phi + \sin^2\phi) + \cos^2\theta} = 1$;
- $h_\theta = r\sqrt{\cos^2\theta(\cos^2\phi + \sin^2\phi) + \sin^2\theta} = r$;
- $h_\phi = r\sin\theta\sqrt{\sin^2\phi + \cos^2\phi} = r\sin\theta$.
Checking dot products: $\hat{\mathbf{e}}_r\cdot\hat{\mathbf{e}}_\theta = \sin\theta\cos\theta - \sin\theta\cos\theta = 0$, $\hat{\mathbf{e}}_r\cdot\hat{\mathbf{e}}_\phi = 0$, and $\hat{\mathbf{e}}_\theta\cdot\hat{\mathbf{e}}_\phi = 0$.

\textbf{Step 3: Right-handedness check.}
$\hat{\mathbf{e}}_r\times\hat{\mathbf{e}}_\theta$ has $x$-component $-\sin^2\theta\sin\phi - \cos^2\theta\sin\phi = -\sin\phi$, $y$-component $\cos^2\theta\cos\phi + \sin^2\theta\cos\phi = \cos\phi$, and $z$-component $\sin\theta\cos\theta\sin\phi\cos\phi - \sin\theta\cos\theta\sin\phi\cos\phi = 0$, matching $\hat{\mathbf{e}}_\phi = (-\sin\phi, \cos\phi, 0)$.`,
          },
          {
            id: 'ex-7-5-2',
            number: 'Example 7.5.2',
            title: String.raw`Verifying Hydrogen $2p_z$ and $3d_{z^2}$ Angular Eigenvalues in Spherical Coordinates`,
            promptTex: String.raw`Using the spherical angular Laplacian operator
$$\Lambda = \dfrac{1}{\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial}{\partial\theta}\right) + \dfrac{1}{\sin^2\theta}\dfrac{\partial^2}{\partial\phi^2},$$
prove explicitly that $Y_1^0 \propto \cos\theta$ ($p_z$ orbital) and $Y_2^0 \propto (3\cos^2\theta - 1)$ ($d_{z^2}$ orbital) satisfy $\Lambda Y_l^0 = -l(l+1)Y_l^0$ with $l = 1$ and $l = 2$, respectively.`,
            stepsNote: String.raw`Notice that $\partial_\phi Y_l^0 = 0$, so only the $\theta$-derivative term acts here.`,
            solutionTex: String.raw`\textbf{Case 1: $p_z$ angular factor $f_1(\theta) = \cos\theta$.}
$$\dfrac{\partial f_1}{\partial\theta} = -\sin\theta \implies \Lambda(\cos\theta) = \dfrac{1}{\sin\theta}\dfrac{\partial}{\partial\theta}(-\sin^2\theta) = \dfrac{-2\sin\theta\cos\theta}{\sin\theta} = -2\cos\theta = -1(1+1)f_1.$$

\textbf{Case 2: $d_{z^2}$ angular factor $f_2(\theta) = 3\cos^2\theta - 1$.}
First differentiate: $\dfrac{\partial f_2}{\partial\theta} = -6\cos\theta\sin\theta$, so $\sin\theta\dfrac{\partial f_2}{\partial\theta} = -6\cos\theta\sin^2\theta$. Differentiating again using the product rule:
$$\dfrac{\partial}{\partial\theta}\bigl(-6\cos\theta\sin^2\theta\bigr) = 6\sin^3\theta - 12\cos^2\theta\sin\theta = \sin\theta\bigl[6(1 - \cos^2\theta) - 12\cos^2\theta\bigr] = \sin\theta(6 - 18\cos^2\theta).$$
Dividing by $\sin\theta$ gives:
$$\Lambda(3\cos^2\theta - 1) = 6 - 18\cos^2\theta = -6(3\cos^2\theta - 1) = -2(2+1)f_2.$$`,
          },
          {
            id: 'ex-7-5-3',
            number: 'Example 7.5.3',
            title: String.raw`Divergence and Curl of an Azimuthal Vortex in Cylindrical Coordinates`,
            promptTex: String.raw`Consider the infinite-wire magnetic field $\mathbf{B}(r, \theta, z) = \dfrac{\mu_0 I}{2\pi r}\hat{\mathbf{e}}_\theta$ ($r > 0$) in cylindrical coordinates $(r, \theta, z)$ with $(h_r, h_\theta, h_z) = (1, r, 1)$. Compute $\nabla\cdot\mathbf{B}$ and $\nabla\times\mathbf{B}$ directly from the curvilinear scale-factor formulas.`,
            solutionTex: String.raw`Here $B_r = 0$, $B_\theta = \dfrac{\mu_0 I}{2\pi r}$, $B_z = 0$, and $h_1 h_2 h_3 = r$.

\textbf{Divergence:}
$$\nabla\cdot\mathbf{B} = \dfrac{1}{r}\left[\dfrac{\partial}{\partial r}(r\cdot 0) + \dfrac{\partial}{\partial\theta}\left(1\cdot\dfrac{\mu_0 I}{2\pi r}\right) + \dfrac{\partial}{\partial z}(r\cdot 0)\right] = 0.$$

\textbf{Curl:}
$$\nabla\times\mathbf{B} = \dfrac{1}{r}\det\begin{bmatrix} \hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & r\cdot\dfrac{\mu_0 I}{2\pi r} & 0 \end{bmatrix} = \dfrac{1}{r}\det\begin{bmatrix} \hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & \dfrac{\mu_0 I}{2\pi} & 0 \end{bmatrix} = \mathbf{0} \quad (r > 0),$$
because $h_\theta B_\theta = r\cdot\dfrac{\mu_0 I}{2\pi r} = \dfrac{\mu_0 I}{2\pi}$ is constant! This cleanly recovers Example 7.3.2 in cylindrical coordinates.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-5-1',
            number: '7.5.1',
            title: String.raw`Scale Factors of Parabolic Cylindrical Coordinates`,
            difficulty: 'Foundational',
            promptTex: String.raw`Parabolic cylindrical coordinates $(u, v, z)$ are defined by $x = \dfrac{1}{2}(u^2 - v^2)$, $y = u v$, $z = z$ ($u > 0$). Prove that the coordinate system is orthogonal, compute the Lamé scale factors $(h_u, h_v, h_z)$, and write the Laplacian $\nabla^2\psi$ in $(u, v, z)$ coordinates.`,
            hintTex: String.raw`Use $h_u = \|\partial_u\mathbf{r}\| = \sqrt{u^2 + v^2}$ and check $\partial_u\mathbf{r}\cdot\partial_v\mathbf{r} = 0$.`,
            solutionTex: String.raw`The tangent vectors are $\partial_u\mathbf{r} = (u, v, 0)$, $\partial_v\mathbf{r} = (-v, u, 0)$, $\partial_z\mathbf{r} = (0, 0, 1)$, which are pairwise orthogonal ($\partial_u\mathbf{r}\cdot\partial_v\mathbf{r} = -uv + uv = 0$). Their norms give:
$$h_u = h_v = \sqrt{u^2 + v^2}, \qquad h_z = 1, \qquad h_u h_v h_z = u^2 + v^2.$$
Substituting into the general curvilinear Laplacian (noting $h_v h_z / h_u = 1$ and $h_u h_z / h_v = 1$):
$$\nabla^2\psi = \dfrac{1}{u^2 + v^2}\left(\dfrac{\partial^2\psi}{\partial u^2} + \dfrac{\partial^2\psi}{\partial v^2}\right) + \dfrac{\partial^2\psi}{\partial z^2}.$$`,
          },
          {
            id: 'prob-7-5-2',
            number: '7.5.2',
            title: String.raw`Radial Divergence and Curl in Spherical Coordinates`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $\mathbf{F} = r^k\hat{\mathbf{e}}_r$ in spherical coordinates $(r, \theta, \phi)$, compute $\nabla\cdot\mathbf{F}$ and $\nabla\times\mathbf{F}$ using $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$, and identify the exponent $k$ for which $\nabla\cdot\mathbf{F} = 0$ ($r > 0$).`,
            solutionTex: String.raw`With $F_r = r^k$, $F_\theta = F_\phi = 0$, $h_1 h_2 h_3 = r^2\sin\theta$, and $h_2 h_3 = r^2\sin\theta$:
$$\nabla\cdot\mathbf{F} = \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial r}\bigl(r^2\sin\theta\cdot r^k\bigr) = \dfrac{1}{r^2}\dfrac{d}{dr}(r^{k+2}) = (k + 2)r^{k-1}.$$
This vanishes for $k = -2$ (the Coulomb inverse-square field $\hat{\mathbf{e}}_r / r^2$!).
In the curl determinant, only row 3 column 1 ($h_r F_r = r^k$) is nonzero, and since $\partial_\theta(r^k) = \partial_\phi(r^k) = 0$, $\nabla\times\mathbf{F} = \mathbf{0}$ identically.`,
          },
          {
            id: 'prob-7-5-3',
            number: '7.5.3',
            title: String.raw`Toroidal / Solenoidal Field Curl in Cylindrical Coordinates`,
            difficulty: 'Standard',
            promptTex: String.raw`For the swirl flow $\mathbf{v} = \omega r\,\hat{\mathbf{e}}_\theta$ (rigid rotation at angular velocity $\omega\hat{\mathbf{k}}$), compute $\nabla\cdot\mathbf{v}$ and $\nabla\times\mathbf{v}$ in cylindrical coordinates $(r, \theta, z)$.`,
            solutionTex: String.raw`Here $v_r = 0$, $v_\theta = \omega r$, $v_z = 0$, and $h_\theta = r$, so $h_\theta v_\theta = \omega r^2$.
- $\nabla\cdot\mathbf{v} = \dfrac{1}{r}\partial_\theta(\omega r) = 0$.
- $\nabla\times\mathbf{v} = \dfrac{1}{r}\det\begin{bmatrix}\hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & \omega r^2 & 0\end{bmatrix} = \dfrac{1}{r}\dfrac{\partial}{\partial r}(\omega r^2)\,\hat{\mathbf{e}}_z = 2\omega\,\hat{\mathbf{e}}_z$.`,
          },
          {
            id: 'prob-7-5-4',
            number: '7.5.4',
            title: String.raw`Ground-State Hydrogen Atom $1s$ Schrödinger Verification`,
            difficulty: 'Derivation',
            promptTex: String.raw`Verify using the spherical Laplacian $\nabla^2\psi = \dfrac{1}{r^2}\dfrac{d}{dr}\!\left(r^2\dfrac{d\psi}{dr}\right)$ (for spherically symmetric states) that the hydrogen $1s$ wavefunction $\psi_{1s}(r) = C\,e^{-r/a_0}$ satisfies
$$-\dfrac{\hbar^2}{2\mu}\nabla^2\psi_{1s} - \dfrac{e^2}{4\pi\varepsilon_0 r}\psi_{1s} = E_1\psi_{1s}$$
for $r > 0$, provided $a_0 = \dfrac{4\pi\varepsilon_0 \hbar^2}{\mu e^2}$ and $E_1 = -\dfrac{\hbar^2}{2\mu a_0^2}$.`,
            solutionTex: String.raw`Compute the radial Laplacian of $\psi_{1s}(r) = C e^{-r/a_0}$:
$$\dfrac{d\psi_{1s}}{dr} = -\dfrac{1}{a_0}\psi_{1s} \implies \dfrac{d}{dr}\left(r^2\dfrac{d\psi_{1s}}{dr}\right) = -\dfrac{1}{a_0}\left(2r - \dfrac{r^2}{a_0}\right)\psi_{1s}.$$
Dividing by $r^2$ gives:
$$\nabla^2\psi_{1s} = \left(\dfrac{1}{a_0^2} - \dfrac{2}{a_0 r}\right)\psi_{1s}.$$
Multiplying by $-\dfrac{\hbar^2}{2\mu}$ and adding the Coulomb potential energy $-\dfrac{e^2}{4\pi\varepsilon_0 r}\psi_{1s}$:
$$\hat{H}\psi_{1s} = \left[-\dfrac{\hbar^2}{2\mu a_0^2} + \left(\dfrac{\hbar^2}{\mu a_0} - \dfrac{e^2}{4\pi\varepsilon_0}\right)\dfrac{1}{r}\right]\psi_{1s}.$$
Substituting $a_0 = \dfrac{4\pi\varepsilon_0\hbar^2}{\mu e^2}$ cancels the $1/r$ singularity coefficient identically to zero, leaving $\hat{H}\psi_{1s} = -\dfrac{\hbar^2}{2\mu a_0^2}\psi_{1s} = E_1\psi_{1s}$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Lamé Scale Factors & Volume Element',
            formulaTex: String.raw`\displaystyle h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|, \qquad ds^2 = \sum_{i=1}^3 h_i^2\,dq_i^2, \qquad dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3`,
            conditionNote: String.raw`Cylindrical $(1, r, 1)$; Spherical $(1, r, r\sin\theta)$`,
          },
          {
            name: 'Curvilinear Gradient & Divergence',
            formulaTex: String.raw`\displaystyle \nabla\psi = \sum_{i=1}^3 \dfrac{1}{h_i}\dfrac{\partial\psi}{\partial q_i}\hat{\mathbf{e}}_i, \qquad \nabla\cdot\mathbf{F} = \dfrac{1}{h_1 h_2 h_3}\sum_{\mathrm{cyc}} \dfrac{\partial}{\partial q_1}(h_2 h_3 F_1)`,
            conditionNote: String.raw`Derived directly from $d\psi = \nabla\psi\cdot d\mathbf{r}$ and Gauss's Divergence Theorem`,
          },
          {
            name: 'Curvilinear Curl Determinant',
            formulaTex: String.raw`\displaystyle \nabla\times\mathbf{F} = \dfrac{1}{h_1 h_2 h_3}\det\begin{bmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_{q_1} & \partial_{q_2} & \partial_{q_3} \\ h_1 F_1 & h_2 F_2 & h_3 F_3 \end{bmatrix}`,
            conditionNote: String.raw`Be sure $h_i$ multiplies both the top basis row AND the bottom component row`,
          },
          {
            name: 'Spherical Laplacian',
            formulaTex: String.raw`\displaystyle \nabla^2\psi = \dfrac{1}{r^2}\partial_r(r^2\partial_r\psi) + \dfrac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta\psi) + \dfrac{1}{r^2\sin^2\theta}\partial_\phi^2\psi`,
            conditionNote: String.raw`Separates radial motion from angular spherical harmonics $Y_l^m(\theta, \phi)$`,
          },
          {
            name: 'Cylindrical Laplacian',
            formulaTex: String.raw`\displaystyle \nabla^2\psi = \dfrac{1}{r}\partial_r(r\partial_r\psi) + \dfrac{1}{r^2}\partial_\theta^2\psi + \partial_z^2\psi`,
            conditionNote: String.raw`Governs Bessel wavefunctions, coaxial fields, and cylindrical diffusion`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating the spherical Laplacian as $\partial_r^2\psi + r^{-2}\partial_\theta^2\psi + (r\sin\theta)^{-2}\partial_\phi^2\psi$ without the curvature metric terms $\frac{2}{r}\partial_r\psi$ and $\frac{\cot\theta}{r^2}\partial_\theta\psi$.`,
          String.raw`Omitting the scale factors $h_i$ inside the bottom row $(h_1 F_1, h_2 F_2, h_3 F_3)$ when taking the curvilinear curl determinant.`,
          String.raw`Treating $\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta, \hat{\mathbf{e}}_\phi$ as spatially constant unit vectors when differentiating a vector field directly.`,
          String.raw`Forgetting the $1/r$ and $1/(r\sin\theta)$ denominators in the angular components of $\nabla\psi$ (remember $\nabla\psi$ must have units of field per unit length!).`,
        ],
      },
    ],
  },
  {
    number: 8,
    title: 'Fourier Series and Transforms',
    subtitle: 'Trigonometric orthogonality, symmetry & Gibbs phenomenon, complex spectra, Parseval identity, continuous Fourier transforms, convolution, and uncertainty.',
    sections: [
      {
        id: '8-1',
        chapterNumber: 8,
        sectionCode: '8.1',
        title: 'Periodic Functions, Orthogonal Trigonometric Basis, and Real Fourier Series',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['2-2', '4-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Orthogonal standing-wave eigenmodes sin(n pi x / L) forming a complete basis for confined quantum wavefunctions.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Decomposing periodic anharmonic bond oscillations into fundamental and overtone harmonics.',
          },
        ],
        learningObjectives: [
          String.raw`Use inner-product orthogonality of $\{1, \cos(n\pi x/L), \sin(n\pi x/L)\}$ on $[-L, L]$ to derive Euler–Fourier coefficients $a_0, a_n, b_n$.`,
          String.raw`Compute real Fourier series on $[-\pi, \pi]$ and arbitrary periodic intervals $[-L, L]$ (or $[0, 2L]$).`,
          String.raw`Evaluate exact infinite numerical series (such as $\pi/4$ and $\pi^2/6$) by evaluating convergent Fourier expansions at strategic points.`,
          String.raw`Distinguish when Fourier series may be integrated term by term versus when term-by-term differentiation fails at discontinuities.`,
        ],
        overviewTex: String.raw`Whereas Taylor series expand a smooth function locally around a single point $x_0$ using powers $(x - x_0)^n$, **Fourier series** expand a periodic function globally across an entire interval $[-L, L]$ as a superposition of pure harmonics $\cos(n\pi x/L)$ and $\sin(n\pi x/L)$. Even functions with corners, cusps, or discontinuous jumps admit exact Fourier representations!

At the heart of Fourier analysis lies **orthogonality** with respect to the function inner product $\langle f, g \rangle = \int_{-L}^L f(x)g(x)\,dx$: distinct sines and cosines are mutually perpendicular in Hilbert space, allowing us to project out each harmonic amplitude individually with a single integral, just as we extract Cartesian vector components using $\hat{\mathbf{i}}, \hat{\mathbf{j}}, \hat{\mathbf{k}}$.`,
        lectureBlocks: [
          {
            id: '8-1-orthogonality',
            heading: 'Periodicity and Orthogonality of the Trigonometric Basis',
            bodyTex: String.raw`A function $f$ is **periodic with period $T = 2L > 0$** if $f(x + 2L) = f(x)$ for all $x$. Whenever $f$ is periodic of period $2L$, its integral over **any** interval of length $2L$ is identical:
$$\int_{c}^{c + 2L} f(x)\,dx = \int_{-L}^{L} f(x)\,dx \qquad (\text{for every } c \in \mathbb{R}).$$
Consider the fundamental angular spatial frequency $\omega_n = \dfrac{n\pi}{L}$ ($n = 1, 2, 3, \dots$). Applying trigonometric product-to-sum identities on $[-L, L]$ yields exact **orthogonality relations** for all integers $m, n \ge 1$:
\begin{align*}
\int_{-L}^{L} \cos\!\left(\dfrac{m\pi x}{L}\right)\cos\!\left(\dfrac{n\pi x}{L}\right)dx &= L\,\delta_{mn} \qquad \left(\text{and } \int_{-L}^{L} 1^2\,dx = 2L \text{ for } m=n=0\right), \\
\int_{-L}^{L} \sin\!\left(\dfrac{m\pi x}{L}\right)\sin\!\left(\dfrac{n\pi x}{L}\right)dx &= L\,\delta_{mn}, \\
\int_{-L}^{L} \cos\!\left(\dfrac{m\pi x}{L}\right)\sin\!\left(\dfrac{n\pi x}{L}\right)dx &= 0 \qquad (\text{including } m = 0).
\end{align*}`,
          },
          {
            id: '8-1-euler-fourier',
            heading: 'Euler–Fourier Coefficient Formulas',
            bodyTex: String.raw`Suppose a $2L$-periodic function $f(x)$ admits a trigonometric Fourier series:
$$f(x) \sim \dfrac{a_0}{2} + \sum_{n=1}^{\infty} \left[ a_n\cos\!\left(\dfrac{n\pi x}{L}\right) + b_n\sin\!\left(\dfrac{n\pi x}{L}\right) \right].$$
Multiplying both sides by $1$, $\cos(m\pi x/L)$, or $\sin(m\pi x/L)$ and integrating over $[-L, L]$ kills every non-matching term by orthogonality, leaving the **Euler–Fourier formulas**:
$$a_0 = \dfrac{1}{L}\int_{-L}^{L} f(x)\,dx, \qquad a_n = \dfrac{1}{L}\int_{-L}^{L} f(x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx, \qquad b_n = \dfrac{1}{L}\int_{-L}^{L} f(x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
Notice the factor of $\dfrac{1}{2}$ in $\dfrac{a_0}{2}$: it ensures the **same** formula $a_n$ with $\frac{1}{L}$ works uniformly for $n = 0$ (since $\cos 0 = 1$), while $\dfrac{a_0}{2} = \dfrac{1}{2L}\int_{-L}^L f(x)\,dx$ equals the exact **DC average value** of $f$ over one period! On $[-\pi, \pi]$, set $L = \pi$ so $\frac{n\pi x}{L} = nx$ and $\frac{1}{L} = \frac{1}{\pi}$.`,
          },
          {
            id: '8-1-calculus-termwise',
            heading: 'Term-by-Term Integration vs. Differentiation',
            bodyTex: String.raw`Because integration smooths functions, **term-by-term integration** of any piecewise continuous Fourier series is always valid and actually **improves** convergence speed by a factor of $1/n$:
$$\int_{x_0}^{x} f(t)\,dt = \dfrac{a_0}{2}(x - x_0) + \sum_{n=1}^{\infty}\int_{x_0}^{x}\left[a_n\cos\!\left(\dfrac{n\pi t}{L}\right) + b_n\sin\!\left(\dfrac{n\pi t}{L}\right)\right]dt.$$
By contrast, **term-by-term differentiation** multiplies each coefficient by $\pm\dfrac{n\pi}{L}$ and **fails** whenever the periodic extension of $f$ has jump discontinuities! Differentiating a Fourier series term by term is valid only if $f$ is continuous everywhere **including** at the periodic wrap-around $f(-L^+) = f(L^-)$, with $f'$ piecewise smooth.`,
          },
        ],
        visualId: 'fourier-partial-sums',
        workedExamples: [
          {
            id: 'ex-8-1-1',
            number: 'Example 8.1.1',
            title: String.raw`Fourier Series of a Square Wave and Leibniz's $\pi/4$ Series`,
            promptTex: String.raw`Find the Fourier series of the $2\pi$-periodic square wave defined on $(-\pi, \pi)$ by
$$f(x) = \begin{cases} -1, & -\pi < x < 0, \\ +1, & 0 < x < \pi, \end{cases}$$
and evaluate the series at $x = \pi/2$ to deduce the exact sum $1 - \dfrac{1}{3} + \dfrac{1}{5} - \dfrac{1}{7} + \cdots$.`,
            stepsNote: String.raw`Here $L = \pi$. Integrate separately on $(-\pi, 0)$ and $(0, \pi)$ (or exploit odd symmetry).`,
            solutionTex: String.raw`\textbf{Step 1: Compute $a_0$ and $a_n$.}
Because $f(-x) = -f(x)$ on $(-\pi, \pi)$ and $\cos(nx)$ is even, the products $f(x)$ and $f(x)\cos(nx)$ are odd on $[-\pi, \pi]$, giving:
$$a_0 = 0, \qquad a_n = 0 \quad (n \ge 1).$$

\textbf{Step 2: Compute $b_n$.}
Because $f(x)\sin(nx)$ is even on $[-\pi, \pi]$:
$$b_n = \dfrac{2}{\pi}\int_0^\pi (1)\sin(nx)\,dx = \dfrac{2}{\pi}\left[-\dfrac{\cos(nx)}{n}\right]_0^\pi = \dfrac{2}{n\pi}\bigl(1 - (-1)^n\bigr) = \begin{cases} \dfrac{4}{n\pi}, & n \text{ odd}, \\ 0, & n \text{ even}. \end{cases}$$
Writing $n = 2k + 1$ ($k = 0, 1, 2, \dots$):
$$f(x) = \dfrac{4}{\pi}\sum_{k=0}^{\infty}\dfrac{\sin\bigl((2k+1)x\bigr)}{2k+1} = \dfrac{4}{\pi}\left(\sin x + \dfrac{\sin 3x}{3} + \dfrac{\sin 5x}{5} + \cdots\right).$$

\textbf{Step 3: Evaluate at $x = \pi/2$.}
Since $f$ is continuous at $x = \pi/2$ with $f(\pi/2) = 1$, and $\sin\!\big((2k+1)\pi/2\big) = (-1)^k$:
$$1 = \dfrac{4}{\pi}\left(1 - \dfrac{1}{3} + \dfrac{1}{5} - \dfrac{1}{7} + \cdots\right) \implies \sum_{k=0}^{\infty}\dfrac{(-1)^k}{2k+1} = \dfrac{\pi}{4}.$$`,
          },
          {
            id: 'ex-8-1-2',
            number: 'Example 8.1.2',
            title: String.raw`Full-Wave Rectified Sine $|\sin x|$ on $[-\pi, \pi]$`,
            promptTex: String.raw`Find the real Fourier series of $f(x) = |\sin x|$ on $[-\pi, \pi]$ (used in AC rectification and symmetric double-well potentials).`,
            solutionTex: String.raw`\textbf{Step 1: Parity and $a_0$.}
$f(-x) = |\sin(-x)| = |\sin x|$ is even, so $b_n = 0$ for all $n \ge 1$. On $[0, \pi]$, $|\sin x| = \sin x$:
$$a_0 = \dfrac{2}{\pi}\int_0^\pi \sin x\,dx = \dfrac{4}{\pi} \implies \dfrac{a_0}{2} = \dfrac{2}{\pi}.$$

\textbf{Step 2: Compute $a_n$ via product-to-sum.}
For $n = 1$, $a_1 = \dfrac{2}{\pi}\int_0^\pi \sin x\cos x\,dx = \dfrac{1}{\pi}\int_0^\pi \sin(2x)\,dx = 0$. For $n \ge 2$:
$$a_n = \dfrac{1}{\pi}\int_0^\pi \Bigl[\sin\bigl((n+1)x\bigr) - \sin\bigl((n-1)x\bigr)\Bigr]dx = \dfrac{1}{\pi}\left[\dfrac{1 - (-1)^{n+1}}{n+1} - \dfrac{1 - (-1)^{n-1}}{n-1}\right].$$
- When $n$ is odd, $(-1)^{n\pm 1} = 1$, so $a_n = 0$.
- When $n = 2k$ is even ($k \ge 1$), $1 - (-1)^{2k\pm 1} = 2$, so:
$$a_{2k} = \dfrac{2}{\pi}\left(\dfrac{1}{2k+1} - \dfrac{1}{2k-1}\right) = -\dfrac{4}{\pi(4k^2 - 1)}.$$
Therefore:
$$|\sin x| = \dfrac{2}{\pi} - \dfrac{4}{\pi}\sum_{k=1}^{\infty}\dfrac{\cos(2kx)}{4k^2 - 1}.$$`,
          },
          {
            id: 'ex-8-1-3',
            number: 'Example 8.1.3',
            title: String.raw`Arbitrary-Period $[-L, L]$ Sawtooth Wave`,
            promptTex: String.raw`Compute the Fourier series of the $2L$-periodic linear ramp $f(x) = x$ for $-L < x < L$, and verify its behavior when $L = \pi$ at $x = \pi/2$.`,
            solutionTex: String.raw`\textbf{Step 1: Odd symmetry kills all cosine terms.}
Since $f(-x) = -x = -f(x)$, $a_0 = 0$ and $a_n = 0$ for all $n \ge 1$.

\textbf{Step 2: Integrate $b_n$ by parts.}
$$b_n = \dfrac{2}{L}\int_0^L x\sin\!\left(\dfrac{n\pi x}{L}\right)dx = \dfrac{2}{L}\left[-\dfrac{x L}{n\pi}\cos\!\left(\dfrac{n\pi x}{L}\right) + \dfrac{L^2}{n^2\pi^2}\sin\!\left(\dfrac{n\pi x}{L}\right)\right]_0^L.$$
Because $\sin(n\pi) = 0$ and $\cos(n\pi) = (-1)^n$:
$$b_n = \dfrac{2}{L}\left(-\dfrac{L^2(-1)^n}{n\pi}\right) = \dfrac{2L(-1)^{n+1}}{n\pi}.$$
Hence for $-L < x < L$:
$$x = \dfrac{2L}{\pi}\sum_{n=1}^{\infty}\dfrac{(-1)^{n+1}}{n}\sin\!\left(\dfrac{n\pi x}{L}\right).$$
Setting $L = \pi$ and $x = \pi/2$ yields $\dfrac{\pi}{2} = 2\left(1 - \dfrac{1}{3} + \dfrac{1}{5} - \cdots\right)$, confirming $\sum \dfrac{(-1)^k}{2k+1} = \dfrac{\pi}{4}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-8-1-1',
            number: '8.1.1',
            title: String.raw`Direct Proof of Sine/Cosine Orthogonality`,
            difficulty: 'Foundational',
            promptTex: String.raw`Using product-to-sum identities, prove that for integers $m, n \ge 1$,
$$\int_{-L}^{L} \sin\!\left(\dfrac{m\pi x}{L}\right)\sin\!\left(\dfrac{n\pi x}{L}\right)dx = \begin{cases} 0, & m \neq n, \\ L, & m = n. \end{cases}$$`,
            hintTex: String.raw`Substitute $u = \pi x/L$ and use $2\sin(mu)\sin(nu) = \cos\bigl((m-n)u\bigr) - \cos\bigl((m+n)u\bigr)$.`,
            solutionTex: String.raw`With $u = \pi x/L$ ($dx = (L/\pi)\,du$):
$$I = \dfrac{L}{2\pi}\int_{-\pi}^{\pi} \Bigl[\cos\bigl((m-n)u\bigr) - \cos\bigl((m+n)u\bigr)\Bigr]du.$$
Since $m, n \ge 1$, $m + n \ge 2$ is nonzero, so $\int_{-\pi}^\pi \cos\bigl((m+n)u\bigr)\,du = 0$. If $m \neq n$, then $m - n \neq 0$, so the first integral also vanishes ($I = 0$). If $m = n$, $\cos(0) = 1$, leaving $I = \dfrac{L}{2\pi}(2\pi) = L$.`,
          },
          {
            id: 'prob-8-1-2',
            number: '8.1.2',
            title: String.raw`Parabolic Wave $x^2$ and Basel Sum $\zeta(2) = \pi^2/6$`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the Fourier series of $f(x) = x^2$ on $[-\pi, \pi]$ (extended $2\pi$-periodically). Evaluate at $x = \pi$ and $x = 0$ to prove Euler's Basel identity $\displaystyle\sum_{n=1}^{\infty}\dfrac{1}{n^2} = \dfrac{\pi^2}{6}$ and $\displaystyle\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{n^2} = \dfrac{\pi^2}{12}$.`,
            solutionTex: String.raw`Because $x^2$ is even, $b_n = 0$. Computing $a_0$ and $a_n$ ($n \ge 1$) via integration by parts twice:
$$a_0 = \dfrac{2}{\pi}\int_0^\pi x^2\,dx = \dfrac{2\pi^2}{3}, \qquad a_n = \dfrac{2}{\pi}\left[\dfrac{x^2\sin nx}{n} + \dfrac{2x\cos nx}{n^2} - \dfrac{2\sin nx}{n^3}\right]_0^\pi = \dfrac{4(-1)^n}{n^2}.$$
Thus on $[-\pi, \pi]$:
$$x^2 = \dfrac{\pi^2}{3} + 4\sum_{n=1}^{\infty}\dfrac{(-1)^n}{n^2}\cos(nx).$$
Notice $f(-\pi) = f(\pi) = \pi^2$ is continuous! Evaluating at $x = \pi$ gives $\pi^2 = \dfrac{\pi^2}{3} + 4\sum_{n=1}^\infty \dfrac{1}{n^2} \implies \sum_{n=1}^\infty \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$. Evaluating at $x = 0$ gives $0 = \dfrac{\pi^2}{3} + 4\sum_{n=1}^\infty \dfrac{(-1)^n}{n^2} \implies \sum_{n=1}^\infty \dfrac{(-1)^{n-1}}{n^2} = \dfrac{\pi^2}{12}$.`,
          },
          {
            id: 'prob-8-1-3',
            number: '8.1.3',
            title: String.raw`Unipolar Step Pulse on $[-2, 2]$`,
            difficulty: 'Foundational',
            promptTex: String.raw`Compute the Fourier series of the period-$4$ square pulse $f(x) = \begin{cases} 0, & -2 < x < 0, \\ 3, & 0 < x < 2. \end{cases}$`,
            hintTex: String.raw`Here $L = 2$. Notice $f(x) - \frac{3}{2}$ is odd, so $a_n = 0$ for all $n \ge 1$!`,
            solutionTex: String.raw`With $L = 2$:
$$a_0 = \dfrac{1}{2}\int_0^2 3\,dx = 3 \implies \dfrac{a_0}{2} = \dfrac{3}{2}.$$
$$a_n = \dfrac{1}{2}\int_0^2 3\cos\!\left(\dfrac{n\pi x}{2}\right)dx = \left[\dfrac{3}{n\pi}\sin\!\left(\dfrac{n\pi x}{2}\right)\right]_0^2 = 0.$$
$$b_n = \dfrac{1}{2}\int_0^2 3\sin\!\left(\dfrac{n\pi x}{2}\right)dx = \dfrac{3}{n\pi}\bigl(1 - (-1)^n\bigr) = \begin{cases} \dfrac{6}{n\pi}, & n \text{ odd}, \\ 0, & n \text{ even}. \end{cases}$$
Hence $f(x) = \dfrac{3}{2} + \dfrac{6}{\pi}\sum_{k=0}^{\infty}\dfrac{\sin\!\big((2k+1)\pi x/2\big)}{2k+1}$.`,
          },
          {
            id: 'prob-8-1-4',
            number: '8.1.4',
            title: String.raw`Periodic Exponential $e^{ax}$ and Term-by-Term Integration`,
            difficulty: 'Derivation',
            promptTex: String.raw`Compute the Fourier series of $f(x) = e^{ax}$ ($a \neq 0$) on $(-\pi, \pi)$. What value does the series converge to at $x = \pi$?`,
            solutionTex: String.raw`Compute $a_0 = \dfrac{1}{\pi}\int_{-\pi}^\pi e^{ax}\,dx = \dfrac{2\sinh(a\pi)}{a\pi}$. Using $\int e^{ax}\cos(nx)\,dx = \dfrac{e^{ax}(a\cos nx + n\sin nx)}{a^2 + n^2}$ and $\int e^{ax}\sin(nx)\,dx = \dfrac{e^{ax}(a\sin nx - n\cos nx)}{a^2 + n^2}$:
$$a_n = \dfrac{2a(-1)^n\sinh(a\pi)}{\pi(a^2 + n^2)}, \qquad b_n = -\dfrac{2n(-1)^n\sinh(a\pi)}{\pi(a^2 + n^2)}.$$
Therefore:
$$e^{ax} = \dfrac{\sinh(a\pi)}{\pi}\left[\dfrac{1}{a} + 2\sum_{n=1}^{\infty}\dfrac{(-1)^n}{a^2 + n^2}\bigl(a\cos nx - n\sin nx\bigr)\right] \quad (-\pi < x < \pi).$$
At $x = \pm\pi$, the periodic extension jumps between $e^{-a\pi}$ and $e^{a\pi}$, so the series converges to the midpoint $\dfrac{e^{a\pi} + e^{-a\pi}}{2} = \cosh(a\pi)$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Real Fourier Series ($2L$-Periodic)',
            formulaTex: String.raw`\displaystyle f(x) \sim \dfrac{a_0}{2} + \sum_{n=1}^{\infty}\left[a_n\cos\!\left(\dfrac{n\pi x}{L}\right) + b_n\sin\!\left(\dfrac{n\pi x}{L}\right)\right]`,
            conditionNote: String.raw`Constant term $a_0/2$ equals the mean value of $f$ over $[-L, L]$`,
          },
          {
            name: 'Euler–Fourier Coefficient Integrals',
            formulaTex: String.raw`\displaystyle a_n = \dfrac{1}{L}\int_{-L}^{L} f(x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx, \qquad b_n = \dfrac{1}{L}\int_{-L}^{L} f(x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx`,
            conditionNote: String.raw`Formula for $a_n$ holds for $n = 0$ as well as $n \ge 1$`,
          },
          {
            name: 'Trigonometric Orthogonality on $[-L, L]$',
            formulaTex: String.raw`\displaystyle \int_{-L}^{L} \cos\!\left(\dfrac{m\pi x}{L}\right)\cos\!\left(\dfrac{n\pi x}{L}\right)dx = \int_{-L}^{L} \sin\!\left(\dfrac{m\pi x}{L}\right)\sin\!\left(\dfrac{n\pi x}{L}\right)dx = L\,\delta_{mn} \quad (m,n \ge 1)`,
            conditionNote: String.raw`All cross integrals between $\cos$ and $\sin$ vanish identically`,
          },
        ],
        commonMistakes: [
          String.raw`Writing the constant term as $a_0$ instead of $\dfrac{a_0}{2}$ while still using $\dfrac{1}{L}\int_{-L}^L f(x)\,dx$ (this doubles the DC offset!).`,
          String.raw`Forgetting to normalize by $\dfrac{1}{L}$ (or mistakenly using $\dfrac{1}{\pi}$) when the period is $2L \neq 2\pi$.`,
          String.raw`Differentiating a Fourier series with jump discontinuities term by term and overlooking the missing Dirac delta spikes at the jumps.`,
        ],
      },
      {
        id: '8-2',
        chapterNumber: 8,
        sectionCode: '8.2',
        title: 'Symmetry, Half-Range Expansions, Convergence, and Gibbs Phenomenon',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['8-1'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Dirichlet zero boundary conditions psi(0) = psi(L) = 0 select a pure half-range sine basis.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Insulated (Neumann zero-flux) vs. fixed-temperature (Dirichlet) boundary extensions in 1D diffusion.',
          },
        ],
        learningObjectives: [
          String.raw`Exploit even and odd parity to eliminate half the Fourier coefficients immediately and halve the integration interval to $[0, L]$.`,
          String.raw`Construct both half-range sine (odd extension, Dirichlet boundaries) and half-range cosine (even extension, Neumann boundaries) series for a function defined only on $[0, L]$.`,
          String.raw`State Dirichlet's pointwise convergence theorem at continuous points and jump discontinuities, and predict coefficient decay ($1/n$ vs. $1/n^2$ vs. $1/n^k$) from boundary regularity.`,
          String.raw`Explain the Gibbs phenomenon (~8.95% overshoot of the jump height) near step discontinuities.`,
        ],
        overviewTex: String.raw`In quantum mechanics and heat/mass transport, physical domains such as a particle-in-a-box $[0, L]$ or a slab of thickness $L$ are **not** defined on $[-L, L]$: they live strictly on $[0, L]$! By extending $f(x)$ from $[0, L]$ to $[-L, L]$ either as an **odd** function (forcing $f(0) = f(L) = 0$) or an **even** function (forcing zero slope $f'(0) = f'(L) = 0$), we tailor a pure sine or pure cosine Fourier series to match physical boundary conditions.

Equally important in computational chemistry and signal processing is knowing **how fast** a Fourier series converges and **what happens at discontinuities**: smooth periodic extensions decay rapidly, whereas any jump in $f$ or its periodic wrap-around triggers slow $O(1/n)$ decay and the persistent ~8.95% **Gibbs ringing overshoot**.`,
        lectureBlocks: [
          {
            id: '8-2-symmetry-halfrange',
            heading: 'Even/Odd Parity and Half-Range Sine & Cosine Extensions',
            bodyTex: String.raw`When $f$ is defined on $[-L, L]$:
\begin{itemize}
  \item \textbf{Even ($f(-x) = f(x)$):} Every $b_n = 0$, leaving a pure cosine series with $a_n = \dfrac{2}{L}\int_0^L f(x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx$ ($n \ge 0$).
  \item \textbf{Odd ($f(-x) = -f(x)$):} Every $a_n = 0$ ($n \ge 0$), leaving a pure sine series with $b_n = \dfrac{2}{L}\int_0^L f(x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx$ ($n \ge 1$).
\end{itemize}
If $f(x)$ is given **only** on $[0, L]$, we choose its extension on $[-L, 0)$ to match our boundary problem:
\begin{enumerate}
  \item \textbf{Half-Range Sine Series (Odd Extension, $2L$-periodic):} Matches homogeneous Dirichlet conditions ($u(0) = u(L) = 0$, particle-in-a-box eigenmodes):
  $$f(x) \sim \sum_{n=1}^{\infty} b_n\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad b_n = \dfrac{2}{L}\int_0^L f(x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
  \item \textbf{Half-Range Cosine Series (Even Extension, $2L$-periodic):} Matches homogeneous Neumann zero-flux conditions ($u'(0) = u'(L) = 0$, insulated reactor walls):
  $$f(x) \sim \dfrac{a_0}{2} + \sum_{n=1}^{\infty} a_n\cos\!\left(\dfrac{n\pi x}{L}\right), \qquad a_n = \dfrac{2}{L}\int_0^L f(x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx.$$
\end{enumerate}`,
          },
          {
            id: '8-2-dirichlet-regularity',
            heading: 'Dirichlet Convergence Theorem and Smoothness-Decay Law',
            bodyTex: String.raw`\begin{theorem}[Dirichlet Pointwise Convergence]
If $f$ is piecewise smooth on $[-L, L]$ (both $f$ and $f'$ have at most finitely many finite jump discontinuities), then at every $x \in \mathbb{R}$, its Fourier series converges to the **midpoint average** of left and right limits of its $2L$-periodic extension:
$$\lim_{N\to\infty} S_N(x) = \dfrac{f(x^+) + f(x^-)}{2}.$$
In particular, at continuity points it converges to $f(x)$, and at periodic endpoints $x = \pm L$ it converges to $\dfrac{f(-L^+) + f(L^-)}{2}$.
\end{theorem}

By repeatedly integrating the Euler–Fourier integrals by parts, the **decay rate** of $(a_n, b_n)$ as $n \to \infty$ directly reflects periodic smoothness:
\begin{itemize}
  \item Jump discontinuity (including $f(-L^+) \neq f(L^-)$ wrap-around jump): coefficients decay slowly as $O(1/n)$.
  \item Continuous everywhere (periodic wrap-around continuous!) with corners (jump in $f'$): coefficients decay as $O(1/n^2)$.
  \item $C^{k-1}$ periodic extension with piecewise smooth $f^{(k)}$: coefficients decay as $O(1/n^{k+1})$.
\end{itemize}`,
          },
          {
            id: '8-2-gibbs',
            heading: 'The Gibbs Phenomenon Near Jump Discontinuities',
            bodyTex: String.raw`At a jump discontinuity of height $\Delta = f(x_0^+) - f(x_0^-)$, the partial sums $S_N(x)$ converge **pointwise** to the midpoint, yet **fail to converge uniformly** on any neighborhood of $x_0$. As $N$ grows, the first ringing ripple moves closer to $x_0$ (at distance $\approx L/N$), while its peak height does **not** shrink to zero!

Near a jump of height $\Delta$ at $x_0$ with midpoint $m_0 = \frac{1}{2}[f(x_0^+) + f(x_0^-)]$, the partial sum behaves locally like $S_N(x_0 + \delta) \approx m_0 + \dfrac{\Delta}{\pi}\int_0^{N\delta} \dfrac{\sin t}{t}\,dt$. Its first extremum sits at $N\delta \approx \pi$, reaching $\dfrac{\operatorname{Si}(\pi)}{\pi}\Delta \approx 0.58949\,\Delta$ above the midpoint, an overshoot of:
$$\dfrac{0.58949\,\Delta - 0.5\,\Delta}{\Delta} \approx 8.95\% \quad \text{of the total jump } \Delta \quad (\text{or } \approx 17.9\% \text{ of the half-jump}).$$
In FT-IR and NMR signal processing, sharp boxcar truncation of an interferogram creates identical **sinc ringing** artifacts around sharp peaks unless softened by smooth **apodization** windows (Section 8.5).`,
          },
        ],
        visualId: 'fourier-symmetry-gibbs',
        workedExamples: [
          {
            id: 'ex-8-2-1',
            number: 'Example 8.2.1',
            title: String.raw`Contrasting Half-Range Sine and Cosine Expansions of $f(x) = L - x$`,
            promptTex: String.raw`For $f(x) = L - x$ on $0 < x < L$, compute both its half-range sine series and its half-range cosine series, and compare their coefficient decay rates.`,
            stepsNote: String.raw`Check the periodic extension at $x = 0$: the odd extension jumps from $-L$ to $+L$, whereas the even extension forms a continuous tent!`,
            solutionTex: String.raw`\textbf{Part (a): Half-Range Sine Series (Odd Extension).}
$$b_n = \dfrac{2}{L}\int_0^L (L - x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
Integrate by parts ($u = L-x$, $dv = \sin(n\pi x/L)\,dx$):
$$b_n = \dfrac{2}{L}\left[-\dfrac{(L-x)L}{n\pi}\cos\!\left(\dfrac{n\pi x}{L}\right) - \dfrac{L^2}{n^2\pi^2}\sin\!\left(\dfrac{n\pi x}{L}\right)\right]_0^L = \dfrac{2L}{n\pi}.$$
Thus $L - x = \dfrac{2L}{\pi}\sum_{n=1}^{\infty}\dfrac{1}{n}\sin\!\left(\dfrac{n\pi x}{L}\right)$ on $(0, L)$. Notice $O(1/n)$ decay because the odd extension jumps at $x = 0$, where the series evaluates to $0 \neq L$.

\textbf{Part (b): Half-Range Cosine Series (Even Extension).}
$$a_0 = \dfrac{2}{L}\int_0^L (L - x)\,dx = L \implies \dfrac{a_0}{2} = \dfrac{L}{2}.$$
$$a_n = \dfrac{2}{L}\int_0^L (L - x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx = \dfrac{2}{L}\left[\dfrac{(L-x)L}{n\pi}\sin\!\left(\dfrac{n\pi x}{L}\right) - \dfrac{L^2}{n^2\pi^2}\cos\!\left(\dfrac{n\pi x}{L}\right)\right]_0^L = \dfrac{2L\bigl(1 - (-1)^n\bigr)}{n^2\pi^2}.$$
Hence $L - x = \dfrac{L}{2} + \dfrac{4L}{\pi^2}\sum_{k=0}^{\infty}\dfrac{\cos\bigl((2k+1)\pi x/L\bigr)}{(2k+1)^2}$ for all $x \in [0, L]$, converging rapidly as $O(1/n^2)$ because the even extension $|L - |x||$ is continuous everywhere!`,
          },
          {
            id: 'ex-8-2-2',
            number: 'Example 8.2.2',
            title: String.raw`Half-Range Sine Expansion of a Triangular Quantum Wavepacket`,
            promptTex: String.raw`A particle in a 1D box $[0, L]$ starts in the symmetric triangular tent state
$$\psi(x) = \begin{cases} \dfrac{2h}{L}x, & 0 \le x \le L/2, \\ \dfrac{2h}{L}(L - x), & L/2 < x \le L. \end{cases}$$
Expand $\psi(x)$ in the box eigenbasis $\sin(n\pi x/L)$ ($n \ge 1$).`,
            solutionTex: String.raw`Because $\psi(0) = \psi(L) = 0$ and the tent is symmetric about $x = L/2$, expand on $[0, L]$ in half-range sine functions:
$$b_n = \dfrac{2}{L}\left[\int_0^{L/2} \dfrac{2h x}{L}\sin\!\left(\dfrac{n\pi x}{L}\right)dx + \int_{L/2}^{L} \dfrac{2h(L-x)}{L}\sin\!\left(\dfrac{n\pi x}{L}\right)dx\right].$$
Substitute $u = L - x$ in the second integral ($\sin(n\pi(L-u)/L) = (-1)^{n+1}\sin(n\pi u/L)$):
- For even $n$, the two halves cancel ($b_{2k} = 0$) because $\psi$ is even about $x = L/2$ while $\sin(2k\pi x/L)$ is odd about $x = L/2$.
- For odd $n$, both halves add equally:
$$b_n = \dfrac{8h}{L^2}\int_0^{L/2} x\sin\!\left(\dfrac{n\pi x}{L}\right)dx = \dfrac{8h}{L^2}\left[-\dfrac{x L}{n\pi}\cos\!\left(\dfrac{n\pi x}{L}\right) + \dfrac{L^2}{n^2\pi^2}\sin\!\left(\dfrac{n\pi x}{L}\right)\right]_0^{L/2}.$$
At $x = L/2$ with $n$ odd, $\cos(n\pi/2) = 0$, leaving:
$$b_n = \dfrac{8h}{n^2\pi^2}\sin\!\left(\dfrac{n\pi}{2}\right) \implies \psi(x) = \dfrac{8h}{\pi^2}\sum_{k=0}^{\infty}\dfrac{(-1)^k}{(2k+1)^2}\sin\!\left(\dfrac{(2k+1)\pi x}{L}\right).$$`,
          },
          {
            id: 'ex-8-2-3',
            number: 'Example 8.2.3',
            title: String.raw`Dirichlet Convergence Points and Regularity Diagnosis`,
            promptTex: String.raw`Consider $f(x) = x + 1$ on $[-1, 1)$ extended periodically with period $2$. Without computing the coefficients explicitly:
(a) Determine what value its Fourier series converges to at $x = 0$, $x = 1$, and $x = -3$.
(b) Predict the asymptotic decay rate ($1/n$, $1/n^2$, or $1/n^3$) of $a_n$ and $b_n$.`,
            solutionTex: String.raw`\textbf{Part (a): Pointwise limits via Dirichlet's Theorem.}
- At $x = 0$ (interior continuity point): $S(0) = f(0) = 1$.
- At $x = 1$ (periodic endpoint): $f(1^-) = 1 + 1 = 2$ and $f(1^+) = f(-1^+) = -1 + 1 = 0$, so $S(1) = \dfrac{2 + 0}{2} = 1$.
- At $x = -3 = 1 - 2(2)$ (period-$2$ translate of $x = 1$): $S(-3) = S(1) = 1$.

\textbf{Part (b): Decay rate.}
Because $f(-1^+) = 0 \neq 2 = f(1^-)$, the periodic extension has a jump discontinuity of size $\Delta = -2$ at every odd integer. Integrating by parts once leaves a nonzero boundary jump, so coefficients decay as $O(1/n)$ (specifically $a_n = 0$ for $n \ge 1$ since $f(x) - 1 = x$ is odd, while $b_n \sim O(1/n)$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-8-2-1',
            number: '8.2.1',
            title: String.raw`Quarter-Wave and Parity Check by Inspection`,
            difficulty: 'Foundational',
            promptTex: String.raw`Without evaluating integrals, identify which coefficients ($a_0$, $a_n$, $b_n$) vanish for the following $2\pi$-periodic functions on $(-\pi, \pi)$:
(a) $f(x) = x\cos x$;
(b) $g(x) = x\sin x$;
(c) $h(x) = \sin(3x) + \cos(2x)$.`,
            hintTex: String.raw`Check the product parities: (odd)$\times$(even) = odd, (odd)$\times$(odd) = even.`,
            solutionTex: String.raw`(a) $f(-x) = (-x)\cos(-x) = -f(x)$ is **odd**, so $a_0 = 0$ and all $a_n = 0$ (pure sine series).
(b) $g(-x) = (-x)\sin(-x) = +g(x)$ is **even**, so all $b_n = 0$ (pure cosine series).
(c) $h(x)$ is already a finite Fourier sum! Thus $a_2 = 1$, $b_3 = 1$, and all other $a_n, b_n$ vanish.`,
          },
          {
            id: 'prob-8-2-2',
            number: '8.2.2',
            title: String.raw`Half-Range Sine & Cosine Series of $f(x) = x(1 - x)$ on $[0, 1]$`,
            difficulty: 'Standard',
            promptTex: String.raw`Let $f(x) = x(1 - x)$ for $0 \le x \le 1$.
(a) Compute its half-range sine series on $[0, 1]$ and explain why its coefficients decay as $O(1/n^3)$!
(b) Compute its half-range cosine series on $[0, 1]$.`,
            solutionTex: String.raw`\textbf{Part (a): Half-range sine series ($L = 1$).}
$$b_n = 2\int_0^1 (x - x^2)\sin(n\pi x)\,dx = 2\left[-\dfrac{(x-x^2)\cos(n\pi x)}{n\pi} + \dfrac{(1-2x)\sin(n\pi x)}{n^2\pi^2} - \dfrac{2\cos(n\pi x)}{n^3\pi^3}\right]_0^1 = \dfrac{4\bigl(1 - (-1)^n\bigr)}{n^3\pi^3}.$$
Hence $x(1-x) = \dfrac{8}{\pi^3}\sum_{k=0}^{\infty}\dfrac{\sin\bigl((2k+1)\pi x\bigr)}{(2k+1)^3}$. Because $f(0)=f(1)=0$ AND the odd extension matches slopes at $0$ ($f'(0^+) = f'(0^-) = 1$) and at $\pm 1$ ($f'(1^-) = -1 = f'((-1)^+)$), the odd periodic extension is $C^1$ smooth everywhere, yielding fast $O(1/n^3)$ convergence!

\textbf{Part (b): Half-range cosine series ($L = 1$).}
$a_0 = 2\int_0^1 (x - x^2)\,dx = \frac{1}{3}$ ($\frac{a_0}{2} = \frac{1}{6}$), and:
$$a_n = 2\int_0^1 (x - x^2)\cos(n\pi x)\,dx = 2\left[\dfrac{(1-2x)\cos(n\pi x)}{n^2\pi^2}\right]_0^1 = -\dfrac{2\bigl(1 + (-1)^n\bigr)}{n^2\pi^2} = \begin{cases} -\dfrac{1}{k^2\pi^2}, & n = 2k, \\ 0, & n \text{ odd}. \end{cases}$$
So $x(1-x) = \dfrac{1}{6} - \sum_{k=1}^{\infty}\dfrac{\cos(2k\pi x)}{k^2\pi^2}$ (slower $O(1/n^2)$ decay because the even extension has corners at $x = 0, 1$).`,
          },
          {
            id: 'prob-8-2-3',
            number: '8.2.3',
            title: String.raw`Evaluating Jump Discontinuity Midpoints`,
            difficulty: 'Foundational',
            promptTex: String.raw`A $2\pi$-periodic function is defined on $[-\pi, \pi)$ by
$$f(x) = \begin{cases} 0, & -\pi \le x < 0, \\ x^2 + 1, & 0 \le x < \pi. \end{cases}$$
To what numerical values does its Fourier series converge at $x = 0$, $x = \pi$, $x = -\pi/2$, and $x = 3\pi$?`,
            solutionTex: String.raw`- At $x = 0$: $f(0^-) = 0$ and $f(0^+) = 1$, so $S(0) = \dfrac{0 + 1}{2} = \dfrac{1}{2}$.
- At $x = \pi$: $f(\pi^-) = \pi^2 + 1$ and $f(\pi^+) = f(-\pi^+) = 0$, so $S(\pi) = \dfrac{\pi^2 + 1}{2}$.
- At $x = -\pi/2$: continuous interior point, so $S(-\pi/2) = 0$.
- At $x = 3\pi = \pi + 2\pi$: by $2\pi$-periodicity, $S(3\pi) = S(\pi) = \dfrac{\pi^2 + 1}{2}$.`,
          },
          {
            id: 'prob-8-2-4',
            number: '8.2.4',
            title: String.raw`Calculating the Exact Gibbs Overshoot Integral`,
            difficulty: 'Derivation',
            promptTex: String.raw`For the unit-step square wave $f(x) = \operatorname{sgn}(x)$ ($-\pi < x < \pi$, jump $\Delta = 2$), approximate the partial sum $S_{2M-1}(x) = \dfrac{4}{\pi}\sum_{k=0}^{M-1}\dfrac{\sin\bigl((2k+1)x\bigr)}{2k+1}$ near $x = 0^+$ as a Riemann integral by letting $u_k = \frac{(2k+1)\pi}{2M}$ when $x = \dfrac{\pi}{2M}$. Express the limiting overshoot height using $\operatorname{Si}(\pi) = \int_0^\pi \dfrac{\sin t}{t}\,dt \approx 1.851937$.`,
            solutionTex: String.raw`Setting $x_M = \dfrac{\pi}{2M}$:
$$S_{2M-1}\!\left(\dfrac{\pi}{2M}\right) = \dfrac{2}{\pi}\sum_{k=0}^{M-1} \dfrac{\sin\!\bigl(\frac{(2k+1)\pi}{2M}\bigr)}{\frac{(2k+1)\pi}{2M}}\cdot\dfrac{\pi}{M}.$$
This is a midpoint Riemann sum on $[0, \pi]$ with step $\Delta t = \pi/M$:
$$\lim_{M\to\infty} S_{2M-1}\!\left(\dfrac{\pi}{2M}\right) = \dfrac{2}{\pi}\int_0^\pi \dfrac{\sin t}{t}\,dt = \dfrac{2}{\pi}\operatorname{Si}(\pi) \approx \dfrac{2}{\pi}(1.851937) \approx 1.17898.$$
Relative to the full jump $\Delta = 2$ (from $-1$ to $+1$), the overshoot above $+1$ is $\dfrac{1.17898 - 1}{2} \approx 0.08949$ ($8.95\%$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Half-Range Sine Series (Odd Extension)',
            formulaTex: String.raw`\displaystyle f(x) = \sum_{n=1}^{\infty} b_n\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad b_n = \dfrac{2}{L}\int_0^L f(x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx`,
            conditionNote: String.raw`Forces $f(0) = f(L) = 0$ (Dirichlet box boundary conditions)`,
          },
          {
            name: 'Half-Range Cosine Series (Even Extension)',
            formulaTex: String.raw`\displaystyle f(x) = \dfrac{a_0}{2} + \sum_{n=1}^{\infty} a_n\cos\!\left(\dfrac{n\pi x}{L}\right), \qquad a_n = \dfrac{2}{L}\int_0^L f(x)\cos\!\left(\dfrac{n\pi x}{L}\right)dx`,
            conditionNote: String.raw`Forces $f'(0) = f'(L) = 0$ (Neumann zero-flux walls)`,
          },
          {
            name: 'Dirichlet Midpoint Convergence & Gibbs Limit',
            formulaTex: String.raw`\displaystyle \lim_{N\to\infty} S_N(x) = \dfrac{f(x^+) + f(x^-)}{2}, \qquad \text{Gibbs Overshoot} \approx 8.95\% \text{ of jump}`,
            conditionNote: String.raw`Applies to any piecewise smooth periodic function`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to double the integral to $\dfrac{2}{L}\int_0^L$ when using even/odd parity shortcuts or half-range expansions.`,
          String.raw`Assuming a function that is smooth on $(-L, L)$ has $O(1/n^2)$ decay when its periodic wrap-around fails $f(-L^+) = f(L^-)$ (such as $f(x) = x$, which jumps at $\pm L$).`,
          String.raw`Thinking the Gibbs overshoot disappears if you add more harmonics $N \to \infty$ (the width shrinks as $1/N$, while the peak amplitude stays fixed at $\approx 8.95\%$ of the jump!).`,
        ],
      },
      {
        id: '8-3',
        chapterNumber: 8,
        sectionCode: '8.3',
        title: "Complex Exponential Fourier Series and Parseval's Identity",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['8-1', '2-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Parseval normalization sum |c_n|^2 = 1 and modal energy distribution <E> = sum |c_n|^2 E_n.',
          },
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Decomposing signal intensity into harmonic spectral power lines |c_n|^2.',
          },
        ],
        learningObjectives: [
          String.raw`Convert between real trigonometric coefficients $(a_n, b_n)$ and complex exponential coefficients $c_n$ via Euler's formula.`,
          String.raw`Evaluate two-sided complex Fourier series $f(x) = \sum_{n=-\infty}^\infty c_n e^{i n\pi x/L}$ and apply conjugate symmetry $c_{-n} = \overline{c_n}$ for real signals.`,
          String.raw`Use spatial shifting $f(x - x_0) \leftrightarrow c_n e^{-i n\pi x_0/L}$ to see why amplitude spectra $|c_n|$ are shift-invariant.`,
          String.raw`Apply Parseval's identity to compute mean-square power, quantum probability normalization, and higher zeta sums ($\sum n^{-4}$, $\sum (a^2 + n^2)^{-1}$).`,
        ],
        overviewTex: String.raw`Instead of juggling separate sines, cosines, and a special $a_0/2$ factor, **complex exponential Fourier series** unite every harmonic into a single compact basis $e^{i n\pi x/L}$ summed symmetrically over $n \in \mathbb{Z}$. For any complex-valued quantum wavefunction $\psi(x)$ or damped oscillator signal, one unified projection integral computes **all** modes $n = 0, \pm 1, \pm 2, \dots$ at once!

Summing squared magnitudes $\sum_{n=-\infty}^\infty |c_n|^2$ gives **Parseval's Identity**, the infinite-dimensional Pythagorean theorem stating that total signal power in space equals total spectral energy across all frequency modes.`,
        lectureBlocks: [
          {
            id: '8-3-complex-expansion',
            heading: 'Complex Exponential Basis and Euler Conversion',
            bodyTex: String.raw`For any integers $m, n \in \mathbb{Z}$, the complex exponentials $\phi_n(x) = e^{i n\pi x/L}$ are **mutually orthogonal** under the Hermitian inner product $\int_{-L}^L \overline{\phi_m(x)}\,\phi_n(x)\,dx$:
$$\int_{-L}^{L} e^{-i m\pi x/L}\,e^{i n\pi x/L}\,dx = \int_{-L}^{L} e^{i(n-m)\pi x/L}\,dx = 2L\,\delta_{mn}.$$
Consequently, any piecewise smooth $2L$-periodic function (real or complex!) expands as:
$$f(x) \sim \sum_{n=-\infty}^{\infty} c_n\,e^{i n\pi x/L}, \qquad c_n = \dfrac{1}{2L}\int_{-L}^{L} f(x)\,e^{-i n\pi x/L}\,dx \quad (n \in \mathbb{Z}).$$
Substituting $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ and $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$ links $c_n$ directly to $(a_n, b_n)$:
$$c_0 = \dfrac{a_0}{2}, \qquad c_n = \dfrac{a_n - i b_n}{2}, \qquad c_{-n} = \dfrac{a_n + i b_n}{2} \qquad (n \ge 1),$$
so $a_n = c_n + c_{-n}$ and $b_n = i(c_n - c_{-n})$. Whenever $f(x)$ is **real-valued**, $c_{-n} = \overline{c_n}$ (Hermitian conjugate symmetry), guaranteeing a symmetric magnitude spectrum $|c_{-n}| = |c_n|$ and antisymmetric phase $\arg c_{-n} = -\arg c_n$.`,
          },
          {
            id: '8-3-shift-derivative',
            heading: 'Shift Invariance and Derivative Multiplier Rules',
            bodyTex: String.raw`Complex notation makes operational rules effortless:
\begin{enumerate}
  \item \textbf{Translation (Phase Shift):} Replacing $x$ by $x - x_0$ shifts every coefficient only by a pure unit-modulus phase factor:
  $$f(x - x_0) \sim \sum_{n=-\infty}^{\infty} \left(c_n e^{-i n\pi x_0/L}\right) e^{i n\pi x/L} \implies \bigl|c_n^{\text{shifted}}\bigr| = |c_n|.$$
  \item \textbf{Differentiation:} If $f$ is continuous and periodic with piecewise smooth $f'$, differentiation acts algebraically as multiplication by $i n\pi/L$:
  $$f'(x) \sim \sum_{n=-\infty}^{\infty} \left(\dfrac{i n\pi}{L}\,c_n\right) e^{i n\pi x/L}.$$
\end{enumerate}`,
          },
          {
            id: '8-3-parseval',
            heading: "Parseval's Identity and Quantum State Normalization",
            bodyTex: String.raw`\begin{theorem}[Parseval's Identity (Energy Conservation)]
For any square-integrable $2L$-periodic function $f$, the mean-square signal energy over one period equals the sum of squared modal amplitudes:
$$\dfrac{1}{2L}\int_{-L}^{L} |f(x)|^2\,dx = \sum_{n=-\infty}^{\infty} |c_n|^2 = \dfrac{a_0^2}{4} + \dfrac{1}{2}\sum_{n=1}^{\infty}\bigl(a_n^2 + b_n^2\bigr).$$
\end{theorem}
In quantum mechanics, expanding a normalized wavefunction on $[0, L]$ as $\psi(x) = \sum_{n=1}^\infty c_n \sqrt{\frac{2}{L}}\sin(\frac{n\pi x}{L})$ yields $\int_0^L |\psi(x)|^2\,dx = \sum_{n=1}^\infty |c_n|^2 = 1$: each $|c_n|^2$ is the exact probability of measuring the $n$-th quantized energy eigenvalue $E_n$.`,
          },
        ],
        visualId: 'fourier-complex-parseval',
        workedExamples: [
          {
            id: 'ex-8-3-1',
            number: 'Example 8.3.1',
            title: String.raw`Complex Series of $e^{ax}$ and Exact Evaluation of $\sum (a^2 + n^2)^{-1}$`,
            promptTex: String.raw`Compute the complex Fourier coefficients $c_n$ ($n \in \mathbb{Z}$) of $f(x) = e^{ax}$ ($a > 0$) on $(-\pi, \pi)$. Apply Parseval's identity to evaluate $\displaystyle \sum_{n=1}^{\infty}\dfrac{1}{a^2 + n^2}$ in closed form.`,
            stepsNote: String.raw`Integrating a single exponential $e^{(a - in)x}$ is dramatically cleaner than integrating $\cos(nx)$ and $\sin(nx)$ separately!`,
            solutionTex: String.raw`\textbf{Step 1: Compute $c_n$ in one integral.}
With $L = \pi$ and $e^{\pm i n\pi} = (-1)^n$:
$$c_n = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} e^{(a - i n)x}\,dx = \dfrac{e^{(a - in)\pi} - e^{-(a - in)\pi}}{2\pi(a - in)} = \dfrac{(-1)^n\sinh(a\pi)}{\pi(a - in)} = \dfrac{(-1)^n(a + in)\sinh(a\pi)}{\pi(a^2 + n^2)}.$$
Notice $|c_n|^2 = \dfrac{\sinh^2(a\pi)}{\pi^2(a^2 + n^2)}$!

\textbf{Step 2: Apply Parseval's identity.}
Left-hand side (mean-square value of $e^{ax}$):
$$\dfrac{1}{2\pi}\int_{-\pi}^{\pi} e^{2ax}\,dx = \dfrac{e^{2a\pi} - e^{-2a\pi}}{4a\pi} = \dfrac{\sinh(2a\pi)}{2a\pi} = \dfrac{\sinh(a\pi)\cosh(a\pi)}{a\pi}.$$
Equating to $\sum_{n=-\infty}^\infty |c_n|^2 = \dfrac{\sinh^2(a\pi)}{\pi^2}\left(\dfrac{1}{a^2} + 2\sum_{n=1}^{\infty}\dfrac{1}{a^2 + n^2}\right)$ and dividing by $\dfrac{2\sinh^2(a\pi)}{\pi^2}$:
$$\sum_{n=1}^{\infty}\dfrac{1}{a^2 + n^2} = \dfrac{\pi}{2a}\coth(a\pi) - \dfrac{1}{2a^2}.$$`,
          },
          {
            id: 'ex-8-3-2',
            number: 'Example 8.3.2',
            title: String.raw`Using Parseval on $x^2$ to Prove $\sum_{n=1}^\infty n^{-4} = \pi^4/90$`,
            promptTex: String.raw`Recall from Problem 8.1.2 that $x^2 = \dfrac{\pi^2}{3} + 4\sum_{n=1}^{\infty}\dfrac{(-1)^n}{n^2}\cos(nx)$ on $[-\pi, \pi]$. Apply Parseval's identity to compute $\zeta(4) = \displaystyle\sum_{n=1}^{\infty}\dfrac{1}{n^4}$.`,
            solutionTex: String.raw`Here $a_0 = \dfrac{2\pi^2}{3}$, $a_n = \dfrac{4(-1)^n}{n^2}$, and $b_n = 0$. Evaluate the LHS mean-square integral:
$$\dfrac{1}{2\pi}\int_{-\pi}^{\pi} (x^2)^2\,dx = \dfrac{1}{\pi}\left[\dfrac{x^5}{5}\right]_0^\pi = \dfrac{\pi^4}{5}.$$
Evaluate the RHS Parseval sum:
$$\dfrac{a_0^2}{4} + \dfrac{1}{2}\sum_{n=1}^{\infty} a_n^2 = \left(\dfrac{\pi^2}{3}\right)^2 + \dfrac{1}{2}\sum_{n=1}^{\infty}\dfrac{16}{n^4} = \dfrac{\pi^4}{9} + 8\sum_{n=1}^{\infty}\dfrac{1}{n^4}.$$
Equating LHS and RHS:
$$8\sum_{n=1}^{\infty}\dfrac{1}{n^4} = \pi^4\left(\dfrac{1}{5} - \dfrac{1}{9}\right) = \dfrac{4\pi^4}{45} \implies \sum_{n=1}^{\infty}\dfrac{1}{n^4} = \dfrac{\pi^4}{90}.$$`,
          },
          {
            id: 'ex-8-3-3',
            number: 'Example 8.3.3',
            title: String.raw`Particle-in-a-Box Modal Probabilities & Parseval Check`,
            promptTex: String.raw`A particle in a 1D box $[0, L]$ is prepared in the normalized parabolic ground-trial wavefunction $\psi(x) = \sqrt{\dfrac{30}{L^5}}\,x(L - x)$. Find the expansion coefficients $c_n = \displaystyle\int_0^L \psi_n(x)\psi(x)\,dx$ in the orthonormal eigenbasis $\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right)$, and verify ground-state dominance $|c_1|^2$.`,
            solutionTex: String.raw`Compute the projection integral using the sine integral from Problem 8.2.2:
$$c_n = \sqrt{\dfrac{60}{L^6}}\int_0^L x(L - x)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
Substituting $u = x/L \in [0, 1]$:
$$c_n = \sqrt{60}\int_0^1 u(1-u)\sin(n\pi u)\,du = \sqrt{60}\cdot\dfrac{2\bigl(1 - (-1)^n\bigr)}{n^3\pi^3} = \dfrac{4\sqrt{15}\bigl(1 - (-1)^n\bigr)}{n^3\pi^3}.$$
For even $n$, $c_n = 0$. For $n = 1$, $c_1 = \dfrac{8\sqrt{15}}{\pi^3}$, so the ground-state occupation probability is:
$$|c_1|^2 = \dfrac{960}{\pi^6} \approx 0.998555 \quad (99.86\% \text{ in } n = 1!).$$
By Parseval's identity $\sum_{n=1}^\infty |c_n|^2 = 1$, this simultaneously proves $\sum_{k=0}^\infty \dfrac{1}{(2k+1)^6} = \dfrac{\pi^6}{960}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-8-3-1',
            number: '8.3.1',
            title: String.raw`Converting Real Coefficients to Complex $c_n$`,
            difficulty: 'Foundational',
            promptTex: String.raw`Rewrite $f(x) = 3 + 4\cos(2x) - 6\sin(5x)$ directly in complex Fourier form $\sum_{n=-\infty}^{\infty} c_n e^{i n x}$ without performing any integrals.`,
            hintTex: String.raw`Use $\cos\theta = \frac{1}{2}(e^{i\theta} + e^{-i\theta})$ and $\sin\theta = \frac{1}{2i}(e^{i\theta} - e^{-i\theta})$.`,
            solutionTex: String.raw`Expanding via Euler's identities:
$$f(x) = 3 + 2(e^{2ix} + e^{-2ix}) + 3i(e^{5ix} - e^{-5ix}),$$
so $c_0 = 3$, $c_2 = c_{-2} = 2$, $c_5 = 3i$, $c_{-5} = -3i$ (checking $c_{-5} = \overline{c_5}$!), and all other $c_n = 0$.`,
          },
          {
            id: 'prob-8-3-2',
            number: '8.3.2',
            title: String.raw`Complex Fourier Series of a Narrow Pulse Train`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the complex Fourier coefficients $c_n$ ($n \in \mathbb{Z}$) of the $2\pi$-periodic symmetric rectangular pulse $f(x) = 1$ for $|x| < \alpha$ and $f(x) = 0$ for $\alpha < |x| \le \pi$ ($0 < \alpha < \pi$).`,
            solutionTex: String.raw`For $n = 0$: $c_0 = \dfrac{1}{2\pi}\int_{-\alpha}^{\alpha} 1\,dx = \dfrac{\alpha}{\pi}$.
For $n \neq 0$:
$$c_n = \dfrac{1}{2\pi}\int_{-\alpha}^{\alpha} e^{-i n x}\,dx = \dfrac{e^{i n\alpha} - e^{-i n\alpha}}{2\pi i n} = \dfrac{\sin(n\alpha)}{n\pi}.$$
As $\alpha \to 0$ with $1/(2\alpha)$-scaled Dirac delta strength, the discrete envelope $\frac{\sin(n\alpha)}{n\alpha}$ broadens into a flat spectrum, foreshadowing the continuous Fourier transform!`,
          },
          {
            id: 'prob-8-3-3',
            number: '8.3.3',
            title: String.raw`Parseval Verification of $\sum_{k=0}^\infty (2k+1)^{-2} = \pi^2/8$`,
            difficulty: 'Standard',
            promptTex: String.raw`Apply Parseval's identity to the square wave $f(x) = \dfrac{4}{\pi}\sum_{k=0}^\infty \dfrac{\sin\bigl((2k+1)x\bigr)}{2k+1}$ from Example 8.1.1 to deduce $\displaystyle\sum_{k=0}^{\infty}\dfrac{1}{(2k+1)^2} = \dfrac{\pi^2}{8}$.`,
            solutionTex: String.raw`On $(-\pi, \pi)$, $|f(x)|^2 = 1$ almost everywhere, so the LHS mean-square value is $\dfrac{1}{2\pi}\int_{-\pi}^\pi 1\,dx = 1$. On the RHS, $a_n = 0$ and $b_{2k+1} = \dfrac{4}{\pi(2k+1)}$:
$$1 = \dfrac{1}{2}\sum_{k=0}^{\infty}\dfrac{16}{\pi^2(2k+1)^2} \implies \sum_{k=0}^{\infty}\dfrac{1}{(2k+1)^2} = \dfrac{\pi^2}{8}.$$`,
          },
          {
            id: 'prob-8-3-4',
            number: '8.3.4',
            title: String.raw`Spectral Shift Invariance Proof`,
            difficulty: 'Standard',
            promptTex: String.raw`Let $g(x) = f(x - x_0)$ be a shifted version of a $2L$-periodic signal $f(x)$ with complex Fourier coefficients $c_n$. Prove that the complex coefficients $d_n$ of $g$ satisfy $d_n = c_n e^{-i n\pi x_0/L}$, and deduce that $|d_n|^2 = |c_n|^2$.`,
            solutionTex: String.raw`Substitute $u = x - x_0$ ($du = dx$) in the coefficient integral, remembering that shifting a $2L$-periodic integrand over a full period $[-L, L]$ preserves its integral:
$$d_n = \dfrac{1}{2L}\int_{-L}^{L} f(x - x_0)e^{-i n\pi x/L}\,dx = \dfrac{1}{2L}\int_{-L}^{L} f(u)e^{-i n\pi(u + x_0)/L}\,du = e^{-i n\pi x_0/L}\,c_n.$$
Taking moduli gives $|d_n|^2 = |e^{-i n\pi x_0/L}|^2 |c_n|^2 = 1\cdot |c_n|^2 = |c_n|^2$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Complex Exponential Fourier Series',
            formulaTex: String.raw`\displaystyle f(x) = \sum_{n=-\infty}^{\infty} c_n e^{i n\pi x/L}, \qquad c_n = \dfrac{1}{2L}\int_{-L}^{L} f(x)e^{-i n\pi x/L}\,dx`,
            conditionNote: String.raw`Valid for complex or real $2L$-periodic signals; $c_{-n} = \overline{c_n}$ iff $f$ is real`,
          },
          {
            name: 'Real ↔ Complex Bridge',
            formulaTex: String.raw`\displaystyle c_0 = \dfrac{a_0}{2}, \qquad c_{\pm n} = \dfrac{a_n \mp i b_n}{2} \quad (n \ge 1)`,
            conditionNote: String.raw`Equivalently $a_n = c_n + c_{-n}$ and $b_n = i(c_n - c_{-n})$`,
          },
          {
            name: "Parseval's Energy Identity",
            formulaTex: String.raw`\displaystyle \dfrac{1}{2L}\int_{-L}^{L} |f(x)|^2\,dx = \sum_{n=-\infty}^{\infty} |c_n|^2 = \dfrac{a_0^2}{4} + \dfrac{1}{2}\sum_{n=1}^{\infty}(a_n^2 + b_n^2)`,
            conditionNote: String.raw`Mean signal power equals sum of modal spectral powers`,
          },
        ],
        commonMistakes: [
          String.raw`Using $\dfrac{1}{L}$ instead of $\dfrac{1}{2L}$ in front of the complex integral $c_n = \dfrac{1}{2L}\int_{-L}^L f(x)e^{-i n\pi x/L}\,dx$.`,
          String.raw`Forgetting the factor of $\dfrac{1}{2}$ in front of $\sum_{n=1}^\infty (a_n^2 + b_n^2)$ inside the real form of Parseval's identity.`,
          String.raw`Using $e^{+in\pi x/L}$ inside BOTH the synthesis sum AND the analysis integral (one must carry $-i$ and the other $+i$).`,
        ],
      },
      {
        id: '8-4',
        chapterNumber: 8,
        sectionCode: '8.4',
        title: 'Continuous Fourier Transforms, Inverse Pairs, and the Dirac Delta',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['8-3', '4-3'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'FT-IR interferograms and NMR free-induction decay (FID) transforming exponential decay into Lorentzian peaks.',
          },
          {
            pageId: 'rydberg-spectroscopy',
            label: 'Rydberg Spectroscopy & Line Spectra',
            context: 'Transforming time-domain dipole oscillations into frequency-domain emission/absorption lineshapes.',
          },
        ],
        learningObjectives: [
          String.raw`Pass from discrete complex Fourier series on $[-L, L]$ to the continuous Fourier integral as $L \to \infty$ ($\Delta\omega = \pi/L \to d\omega$).`,
          String.raw`Apply core Fourier transform operational properties: linearity, time/frequency shift, scaling, and differentiation $\mathcal{F}\{f'(t)\} = i\omega\hat{f}(\omega)$.`,
          String.raw`Evaluate hallmark transform pairs: Gaussian $\leftrightarrow$ Gaussian, boxcar $\leftrightarrow$ sinc, and damped cosine FID $\leftrightarrow$ Lorentzian NMR lineshape.`,
          String.raw`Use Fourier sine/cosine transforms on $[0, \infty)$ and the integral representation of the Dirac delta $\delta(x - x_0)$.`,
        ],
        overviewTex: String.raw`Non-periodic signals in nature, such as a single laser pulse, an isolated molecular wavepacket in free space, or a decaying NMR free-induction decay (FID), do not repeat every $2L$. Letting the period $L \to \infty$ shrinks the harmonic spacing $\Delta\omega = \pi/L \to d\omega$, transforming the discrete Fourier sum into the **continuous Fourier Transform**: an invertible bridge between time ($t$) and angular frequency ($\omega$), or position ($x$) and wavenumber ($k = p/\hbar$).

In modern analytical chemistry, **FT-NMR** and **FT-IR** spectrometers measure signals directly in the time or optical-path domain and rely on the Fourier transform to decode resonant frequencies and natural linewidths.`,
        lectureBlocks: [
          {
            id: '8-4-limit-conventions',
            heading: 'From Fourier Series ($L \\to \\infty$) to the Continuous Fourier Transform',
            bodyTex: String.raw`Write $\omega_n = \dfrac{n\pi}{L}$ with spacing $\Delta\omega = \dfrac{\pi}{L}$ (so $\frac{1}{2L} = \frac{\Delta\omega}{2\pi}$) and define $\hat{f}(\omega_n) = 2L\,c_n = \int_{-L}^L f(t)e^{-i\omega_n t}\,dt$. Substituting into $f(t) = \sum c_n e^{i\omega_n t}$ and letting $L \to \infty$ turns the Riemann sum into an integral:
\begin{align*}
\text{Forward Transform:} \qquad \hat{f}(\omega) &= \mathcal{F}\{f\}(\omega) = \int_{-\infty}^{\infty} f(t)\,e^{-i\omega t}\,dt, \\
\text{Inverse Transform:} \qquad f(t) &= \mathcal{F}^{-1}\{\hat{f}\}(t) = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \hat{f}(\omega)\,e^{i\omega t}\,d\omega.
\end{align*}
(\emph{Convention Note:} Quantum mechanics often splits the $2\pi$ factor symmetrically as $\dfrac{1}{\sqrt{2\pi}}$ in both integrals, while ordinary-frequency spectroscopy using $\nu = \omega/(2\pi)$ puts $e^{\mp 2\pi i \nu t}$ with prefactor $1$ in both; check which convention a textbook adopts before comparing constants!)

For functions defined only on $[0, \infty)$, real **Fourier Cosine and Sine Transforms** read:
$$\hat{f}_c(\omega) = \int_0^{\infty} f(t)\cos(\omega t)\,dt, \qquad \hat{f}_s(\omega) = \int_0^{\infty} f(t)\sin(\omega t)\,dt,$$
each inverted with prefactor $\dfrac{2}{\pi}\int_0^\infty (\cdot)\,d\omega$.`,
          },
          {
            id: '8-4-properties',
            heading: 'Operational Rules: Shift, Scaling, and Algebraic Differentiation',
            bodyTex: String.raw`Every differential equation in $t$ becomes a simple algebraic equation in $\omega$ once transformed (assuming $f(t) \to 0$ as $|t| \to \infty$):
\begin{align*}
\text{Time Shift:} \qquad \mathcal{F}\{f(t - t_0)\} &= e^{-i\omega t_0}\,\hat{f}(\omega), \\
\text{Frequency Modulation:} \qquad \mathcal{F}\{e^{i\omega_0 t} f(t)\} &= \hat{f}(\omega - \omega_0), \\
\text{Scaling } (a \neq 0): \qquad \mathcal{F}\{f(at)\} &= \dfrac{1}{|a|}\,\hat{f}\!\left(\dfrac{\omega}{a}\right), \\
\text{Differentiation:} \qquad \mathcal{F}\!\left\{f^{(n)}(t)\right\} &= (i\omega)^n\,\hat{f}(\omega), \\
\text{Frequency Derivative:} \qquad \mathcal{F}\{t\,f(t)\} &= i\,\dfrac{d\hat{f}}{d\omega}.
\end{align*}
Notice the **Scaling Reciprocity**: compressing a signal in time ($|a| > 1$) automatically **stretches** its frequency spectrum by $|a|$ while reducing peak height by $1/|a|$!`,
          },
          {
            id: '8-4-delta',
            heading: 'Fourier Representation of the Dirac Delta Distribution',
            bodyTex: String.raw`Formally transforming the impulse $\delta(t - t_0)$ (which sifts out the value at $t = t_0$) gives:
$$\mathcal{F}\{\delta(t - t_0)\} = \int_{-\infty}^{\infty} \delta(t - t_0)e^{-i\omega t}\,dt = e^{-i\omega t_0} \qquad (\text{for } t_0 = 0, \; \mathcal{F}\{\delta(t)\} = 1).$$
Inverting this relation yields the **Fourier integral representation of the Dirac delta**, indispensable throughout quantum scattering and Green's functions:
$$\delta(t - t_0) = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} e^{i\omega(t - t_0)}\,d\omega, \qquad \text{and symmetrically } \mathcal{F}\{1\} = 2\pi\,\delta(\omega).$$`,
          },
        ],
        visualId: 'fourier-transform-pairs',
        workedExamples: [
          {
            id: 'ex-8-4-1',
            number: 'Example 8.4.1',
            title: String.raw`Fourier Transform of a Gaussian (Completing the Square)`,
            promptTex: String.raw`Evaluate the Fourier transform of the normalized or unnormalized Gaussian $f(t) = e^{-a t^2}$ ($a > 0$) by completing the square in the exponent.`,
            stepsNote: String.raw`Recall the Gaussian integral $\int_{-\infty}^\infty e^{-a u^2}\,du = \sqrt{\pi/a}$ from Chapter 4.`,
            solutionTex: String.raw`Write out the Fourier integral and combine the exponents:
$$\hat{f}(\omega) = \int_{-\infty}^{\infty} e^{-a t^2 - i\omega t}\,dt = \int_{-\infty}^{\infty} \exp\!\left[-a\left(t + \dfrac{i\omega}{2a}\right)^2 - \dfrac{\omega^2}{4a}\right]dt.$$
Factoring out $e^{-\omega^2/(4a)}$ (independent of $t$) and shifting the contour back to the real line (justified by Cauchy's theorem since the integrand decays rapidly as $|\operatorname{Re} t| \to \infty$):
$$\hat{f}(\omega) = e^{-\omega^2/(4a)}\int_{-\infty}^{\infty} e^{-a u^2}\,du = \sqrt{\dfrac{\pi}{a}}\,e^{-\omega^2/(4a)}.$$
Thus the Fourier transform of a Gaussian of variance $\sigma_t^2 = \frac{1}{2a}$ is **another Gaussian** of inverse variance $\sigma_\omega^2 = 2a$!`,
          },
          {
            id: 'ex-8-4-2',
            number: 'Example 8.4.2',
            title: String.raw`FT-NMR Free-Induction Decay and Lorentzian Lineshapes`,
            promptTex: String.raw`In pulsed NMR spectroscopy, a nuclear spin precessing at Larmor frequency $\omega_0$ with transverse relaxation rate $a = 1/T_2^*$ produces the causal FID signal
$$f(t) = u(t)\,e^{-a t}\cos(\omega_0 t) \qquad (a > 0),$$
where $u(t)$ is the unit step ($u(t) = 1$ for $t \ge 0$, $0$ for $t < 0$). Compute $\hat{f}(\omega)$, separate its real (**absorption**) and imaginary (**dispersion**) parts near $\omega \approx \omega_0$, and find the full width at half maximum (FWHM).`,
            solutionTex: String.raw`\textbf{Step 1: Transform the causal exponential first.}
For $g(t) = u(t)e^{-a t}$:
$$\hat{g}(\omega) = \int_0^{\infty} e^{-(a + i\omega)t}\,dt = \dfrac{1}{a + i\omega} = \dfrac{a - i\omega}{a^2 + \omega^2}.$$

\textbf{Step 2: Apply frequency modulation $\cos(\omega_0 t) = \frac{1}{2}(e^{i\omega_0 t} + e^{-i\omega_0 t})$.}
$$\hat{f}(\omega) = \dfrac{1}{2}\Bigl[\hat{g}(\omega - \omega_0) + \hat{g}(\omega + \omega_0)\Bigr] = \dfrac{1}{2}\left[\dfrac{a - i(\omega - \omega_0)}{a^2 + (\omega - \omega_0)^2} + \dfrac{a - i(\omega + \omega_0)}{a^2 + (\omega + \omega_0)^2}\right].$$

\textbf{Step 3: Isolate the positive-frequency NMR resonance peak ($\omega \approx +\omega_0$).}
- **Absorption spectrum** (real part): $A(\omega) = \dfrac{1}{2}\dfrac{a}{a^2 + (\omega - \omega_0)^2}$, a classic **Lorentzian** peaking at $\omega = \omega_0$ with half-maximum at $|\omega - \omega_0| = a$, giving $\text{FWHM} = 2a = \dfrac{2}{T_2^*}$.
- **Dispersion spectrum** (imaginary part): $D(\omega) = -\dfrac{1}{2}\dfrac{\omega - \omega_0}{a^2 + (\omega - \omega_0)^2}$.`,
          },
          {
            id: 'ex-8-4-3',
            number: 'Example 8.4.3',
            title: String.raw`Solving a 1D Screened Potential ODE via Fourier Transform`,
            promptTex: String.raw`Use the spatial Fourier transform $\hat{G}(k) = \int_{-\infty}^\infty G(x)e^{-i k x}\,dx$ to solve the 1D screened Helmholtz equation
$$-\dfrac{d^2 G}{dx^2} + \kappa^2 G(x) = \delta(x) \qquad (\kappa > 0, \; G(\pm\infty) = 0).$$`,
            solutionTex: String.raw`\textbf{Step 1: Transform the ODE into algebra.}
Using $\mathcal{F}\{G''(x)\} = (ik)^2 \hat{G}(k) = -k^2\hat{G}(k)$ and $\mathcal{F}\{\delta(x)\} = 1$:
$$(k^2 + \kappa^2)\hat{G}(k) = 1 \implies \hat{G}(k) = \dfrac{1}{k^2 + \kappa^2}.$$

\textbf{Step 2: Identify the inverse transform from the symmetric exponential pair.}
Compute the forward transform of $e^{-\kappa|x|}$:
$$\int_{-\infty}^{\infty} e^{-\kappa|x|}e^{-ikx}\,dx = \int_{-\infty}^{0} e^{(\kappa - ik)x}\,dx + \int_0^{\infty} e^{-(\kappa + ik)x}\,dx = \dfrac{1}{\kappa - ik} + \dfrac{1}{\kappa + ik} = \dfrac{2\kappa}{k^2 + \kappa^2}.$$
Dividing by $2\kappa$ matches $\hat{G}(k)$ identically, giving the exact Yukawa/screened Green's function:
$$G(x) = \dfrac{1}{2\kappa}\,e^{-\kappa|x|}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-8-4-1',
            number: '8.4.1',
            title: String.raw`Boxcar Pulse and Sinc Spectrum`,
            difficulty: 'Foundational',
            promptTex: String.raw`Compute the Fourier transform $\hat{f}(\omega)$ of the rectangular pulse $f(t) = 1$ for $|t| \le T$ and $0$ for $|t| > T$ ($T > 0$). Where are the zeros of $\hat{f}(\omega)$?`,
            hintTex: String.raw`Integrate $e^{-i\omega t}$ directly from $-T$ to $T$ and convert to $\sin(\omega T)$.`,
            solutionTex: String.raw`For $\omega \neq 0$:
$$\hat{f}(\omega) = \int_{-T}^{T} e^{-i\omega t}\,dt = \dfrac{e^{i\omega T} - e^{-i\omega T}}{i\omega} = \dfrac{2\sin(\omega T)}{\omega} = 2T\,\operatorname{sinc}(\omega T),$$
where $\operatorname{sinc}(u) \equiv \dfrac{\sin u}{u}$, and at $\omega = 0$, $\hat{f}(0) = 2T$. Zeros occur whenever $\omega T = n\pi$ ($n = \pm 1, \pm 2, \dots$), i.e. $\omega_n = \pm n\pi/T$.`,
          },
          {
            id: 'prob-8-4-2',
            number: '8.4.2',
            title: String.raw`Double-Sided Exponential & Duality Inversion`,
            difficulty: 'Standard',
            promptTex: String.raw`Using $\mathcal{F}\{e^{-a|t|}\} = \dfrac{2a}{a^2 + \omega^2}$ ($a > 0$) and the Fourier Inversion Formula, deduce the Fourier transform of the Lorentzian function $h(t) = \dfrac{1}{a^2 + t^2}$.`,
            hintTex: String.raw`Write the inverse integral for $e^{-a|x|}$ and swap the dummy variable names $(x, \omega) \leftrightarrow (\omega, t)$.`,
            solutionTex: String.raw`By Fourier inversion of $\dfrac{2a}{a^2 + \omega^2}$:
$$e^{-a|x|} = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \dfrac{2a}{a^2 + \omega^2}e^{i\omega x}\,d\omega \implies \int_{-\infty}^{\infty} \dfrac{e^{i\omega x}}{a^2 + \omega^2}\,d\omega = \dfrac{\pi}{a}e^{-a|x|}.$$
Renaming $\omega \to t$ and $x \to -\omega$ (noting $|- \omega| = |\omega|$) yields:
$$\mathcal{F}\!\left\{\dfrac{1}{a^2 + t^2}\right\} = \int_{-\infty}^{\infty} \dfrac{e^{-i\omega t}}{a^2 + t^2}\,dt = \dfrac{\pi}{a}\,e^{-a|\omega|}.$$`,
          },
          {
            id: 'prob-8-4-3',
            number: '8.4.3',
            title: String.raw`Fourier Cosine Transform Integral Evaluation`,
            difficulty: 'Standard',
            promptTex: String.raw`Use the Fourier cosine transform pair $f(t) = e^{-a t}$ ($t \ge 0$, $a > 0$) $\longleftrightarrow \hat{f}_c(\omega) = \dfrac{a}{a^2 + \omega^2}$ and its inverse formula $f(t) = \dfrac{2}{\pi}\int_0^\infty \hat{f}_c(\omega)\cos(\omega t)\,d\omega$ to evaluate $\displaystyle\int_0^{\infty}\dfrac{\cos(\omega t)}{a^2 + \omega^2}\,d\omega$ ($t \ge 0$).`,
            solutionTex: String.raw`Verify $\hat{f}_c(\omega) = \int_0^\infty e^{-a t}\cos(\omega t)\,dt = \operatorname{Re}\int_0^\infty e^{-(a - i\omega)t}\,dt = \dfrac{a}{a^2 + \omega^2}$.
Applying the Fourier cosine inversion formula at any $t \ge 0$ immediately gives:
$$e^{-a t} = \dfrac{2}{\pi}\int_0^\infty \dfrac{a\cos(\omega t)}{a^2 + \omega^2}\,d\omega \implies \int_0^{\infty}\dfrac{\cos(\omega t)}{a^2 + \omega^2}\,d\omega = \dfrac{\pi}{2a}\,e^{-a t}.$$`,
          },
          {
            id: 'prob-8-4-4',
            number: '8.4.4',
            title: String.raw`Dirac Delta Sifting & Momentum-Space Eigenfunction`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the Fourier transforms of (a) $f(t) = \cos(\omega_0 t)$ and (b) $g(t) = \delta'(t - t_0)$ (using $\int \delta'(t - t_0)\phi(t)\,dt = -\phi'(t_0)$).`,
            solutionTex: String.raw`\textbf{Part (a):} Using $\mathcal{F}\{e^{\pm i\omega_0 t}\} = 2\pi\delta(\omega \mp \omega_0)$:
$$\mathcal{F}\{\cos(\omega_0 t)\} = \pi\bigl[\delta(\omega - \omega_0) + \delta(\omega + \omega_0)\bigr].$$

\textbf{Part (b):} Integrating against $e^{-i\omega t}$ by parts (or using $\mathcal{F}\{\delta'\} = i\omega\,\mathcal{F}\{\delta\}$):
$$\mathcal{F}\{\delta'(t - t_0)\} = -\left.\dfrac{d}{dt}\bigl(e^{-i\omega t}\bigr)\right|_{t = t_0} = i\omega\,e^{-i\omega t_0}.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Continuous Fourier Transform Pair',
            formulaTex: String.raw`\displaystyle \hat{f}(\omega) = \int_{-\infty}^{\infty} f(t)e^{-i\omega t}\,dt, \qquad f(t) = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \hat{f}(\omega)e^{i\omega t}\,d\omega`,
            conditionNote: String.raw`Asymmetric angular-frequency convention ($\omega = 2\pi\nu$)`,
          },
          {
            name: 'Shift, Scaling & Differentiation',
            formulaTex: String.raw`\displaystyle \mathcal{F}\{f(at - t_0)\} = \dfrac{e^{-i\omega t_0/a}}{|a|}\hat{f}\!\left(\dfrac{\omega}{a}\right), \qquad \mathcal{F}\{f^{(n)}(t)\} = (i\omega)^n\hat{f}(\omega)`,
            conditionNote: String.raw`Time compression stretches frequency bandwidth inversely`,
          },
          {
            name: 'Gaussian, Boxcar, and Exponential Pairs',
            formulaTex: String.raw`\displaystyle e^{-a t^2} \leftrightarrow \sqrt{\dfrac{\pi}{a}}e^{-\omega^2/(4a)}, \qquad e^{-a|t|} \leftrightarrow \dfrac{2a}{a^2+\omega^2}, \qquad u(t)e^{-at} \leftrightarrow \dfrac{1}{a+i\omega}`,
            conditionNote: String.raw`All assume $a > 0$; $u(t)e^{-at}\cos(\omega_0 t)$ yields Lorentzian NMR peaks`,
          },
          {
            name: 'Dirac Delta Integral Identity',
            formulaTex: String.raw`\displaystyle \delta(t - t_0) = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} e^{i\omega(t - t_0)}\,d\omega`,
            conditionNote: String.raw`Equivalently $\mathcal{F}\{\delta(t - t_0)\} = e^{-i\omega t_0}$ and $\mathcal{F}\{1\} = 2\pi\delta(\omega)$`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the $\dfrac{1}{2\pi}$ factor in the inverse Fourier transform (or doubling it by mixing symmetric $1/\sqrt{2\pi}$ formulas with asymmetric formulas).`,
          String.raw`Missing the absolute value $|a|$ in the scaling theorem $\mathcal{F}\{f(at)\} = \dfrac{1}{|a|}\hat{f}(\omega/a)$ when $a < 0$.`,
          String.raw`Confusing the one-sided causal decay $u(t)e^{-at}$ (complex transform $\frac{1}{a+i\omega}$, absorption + dispersion) with the two-sided symmetric decay $e^{-a|t|}$ (purely real Lorentzian $\frac{2a}{a^2+\omega^2}$).`,
        ],
      },
      {
        id: '8-5',
        chapterNumber: 8,
        sectionCode: '8.5',
        title: "Convolution Theorem, Plancherel's Theorem, and Heisenberg Uncertainty",
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['8-4', '4-3'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Instrumental slit-function convolution, Voigt (Gaussian * Lorentzian) profiles, and apodization windowing.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Position–momentum Fourier duality psi(x) <-> phi(p) and the Heisenberg uncertainty bound Delta x Delta p >= hbar/2.',
          },
        ],
        learningObjectives: [
          String.raw`Compute convolutions $(f * g)(t) = \int_{-\infty}^\infty f(\tau)g(t - \tau)\,d\tau$ directly and verify commutativity, associativity, and broadening of support.`,
          String.raw`Apply the Convolution Theorem $\mathcal{F}\{f * g\} = \hat{f}(\omega)\hat{g}(\omega)$ and its dual windowing theorem $\mathcal{F}\{f\cdot g\} = \frac{1}{2\pi}(\hat{f} * \hat{g})$ to spectroscopy and apodization.`,
          String.raw`Use Plancherel's inner-product identity to evaluate difficult squared-magnitude integrals in one line.`,
          String.raw`Derive the Heisenberg–Gabor bandwidth uncertainty relation $\Delta x\,\Delta p \ge \hbar/2$ (and $\Delta\nu\,\Delta t \ge \frac{1}{4\pi}$) and show Gaussians uniquely achieve equality.`,
        ],
        overviewTex: String.raw`Every real spectrometer blurs an ideal narrow spectral line by its finite slit width or laser linewidth, an operation described mathematically by **convolution** $(f * g)$. Calculating a convolution integral directly can be tedious, yet the **Convolution Theorem** turns it into ordinary pointwise multiplication in Fourier space! Conversely, multiplying a time-domain interferogram by an apodization window $w(t)$ smears sharp features in frequency by $\hat{w}(\omega)$.

Combined with **Plancherel's Theorem** (the continuous analog of Parseval's energy theorem), Fourier duality yields one of the deepest theorems in quantum mechanics and ultrafast spectroscopy: **no function and its Fourier transform can both be arbitrarily narrow**, establishing the Heisenberg uncertainty principle $\Delta x\,\Delta p \ge \hbar/2$.`,
        lectureBlocks: [
          {
            id: '8-5-convolution',
            heading: 'Convolution Integral and the Dual Convolution Theorems',
            bodyTex: String.raw`The **convolution** of two functions $f$ and $g$ is the moving weighted overlap integral:
$$(f * g)(t) = \int_{-\infty}^{\infty} f(\tau)\,g(t - \tau)\,d\tau = \int_{-\infty}^{\infty} f(t - \tau)\,g(\tau)\,d\tau = (g * f)(t).$$
Taking the Fourier transform of $(f * g)$ and swapping integration order (via $u = t - \tau$, so $e^{-i\omega t} = e^{-i\omega\tau}e^{-i\omega u}$) yields the **Convolution Theorem**:
\begin{align*}
\mathcal{F}\{f * g\}(\omega) &= \hat{f}(\omega)\,\hat{g}(\omega) \qquad (\text{convolution in time} \iff \text{multiplication in frequency}), \\
\mathcal{F}\{f \cdot g\}(\omega) &= \dfrac{1}{2\pi}(\hat{f} * \hat{g})(\omega) \qquad (\text{multiplication/windowing in time} \iff \text{convolution in frequency}).
\end{align*}
**Spectroscopy Link:**
\begin{itemize}
  \item **Voigt Line Profile:** Homogeneous lifetime broadening (Lorentzian) convolved with inhomogeneous Doppler broadening (Gaussian) gives a Voigt profile, whose Fourier transform is simply the **product** of an exponential $e^{-a|t|}$ and a Gaussian $e^{-\sigma^2 t^2/2}$!
  \item **Apodization:** Multiplying an abruptly truncated FID ($w_{\text{box}}(t)$) by a decaying Gaussian/Hann window replaces $\operatorname{sinc}$ side-lobes with smooth, ripple-free lines at the cost of slight peak broadening.
\end{itemize}`,
          },
          {
            id: '8-5-plancherel',
            heading: "Plancherel's Theorem and Spectral Power",
            bodyTex: String.raw`\begin{theorem}[Plancherel's Inner-Product & Energy Identity]
For square-integrable functions $f, g \in L^2(\mathbb{R})$ in the angular-frequency convention:
$$\int_{-\infty}^{\infty} f(t)\overline{g(t)}\,dt = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \hat{f}(\omega)\overline{\hat{g}(\omega)}\,d\omega, \qquad \int_{-\infty}^{\infty} |f(t)|^2\,dt = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} |\hat{f}(\omega)|^2\,d\omega.$$
\end{theorem}
In quantum mechanics, using the symmetric momentum-space transform $\tilde{\psi}(p) = \dfrac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^\infty \psi(x)e^{-i p x/\hbar}\,dx$, the $\frac{1}{2\pi}$ factor is absorbed symmetrically so $\int_{-\infty}^\infty |\psi(x)|^2\,dx = \int_{-\infty}^\infty |\tilde{\psi}(p)|^2\,dp = 1$ (total probability is preserved identically between position and momentum representations!).`,
          },
          {
            id: '8-5-uncertainty',
            heading: 'Fourier Duality and the Heisenberg Uncertainty Principle',
            bodyTex: String.raw`For any normalized wavefunction $\psi(x)$ centered at $\langle x \rangle = 0$ and $\langle p \rangle = 0$, the position and momentum standard deviations are $\Delta x = \sqrt{\int x^2 |\psi(x)|^2\,dx}$ and $\Delta p = \sqrt{\int p^2 |\tilde{\psi}(p)|^2\,dp}$. Because multiplication by $p$ in momentum space corresponds to the operator $-i\hbar\frac{d}{dx}$ in position space:
$$\Delta p^2 = \int_{-\infty}^{\infty} |p\,\tilde{\psi}(p)|^2\,dp = \hbar^2 \int_{-\infty}^{\infty} |\psi'(x)|^2\,dx \qquad (\text{by Plancherel}).$$
Applying the **Cauchy–Schwarz inequality** to $x\psi$ and $\psi'$ gives the celebrated **Heisenberg–Weyl Uncertainty Inequality**:
$$\Delta x\,\Delta p = \hbar\sqrt{\int |x\psi|^2\,dx \int |\psi'|^2\,dx} \ge \hbar\left|\operatorname{Re}\int_{-\infty}^{\infty} x\overline{\psi(x)}\psi'(x)\,dx\right| = \dfrac{\hbar}{2}\left|\int_{-\infty}^{\infty} x\dfrac{d}{dx}|\psi(x)|^2\,dx\right| = \dfrac{\hbar}{2}.$$
Equality holds if and only if $\psi'(x) = -c x\psi(x)$ ($c > 0$), i.e., **uniquely for Gaussian wavepackets**! Analogously, in ultrafast laser spectroscopy and FT-NMR, time duration $\Delta t$ and frequency bandwidth $\Delta\omega$ obey $\Delta\omega\,\Delta t \ge \frac{1}{2}$ ($\Delta\nu\,\Delta t \ge \frac{1}{4\pi}$): shorter femtosecond pulses necessarily span a broader spectrum of colors.`,
          },
        ],
        visualId: 'fourier-convolution-uncertainty',
        workedExamples: [
          {
            id: 'ex-8-5-1',
            number: 'Example 8.5.1',
            title: String.raw`Self-Convolution of a Boxcar Slit Function ($\Pi * \Pi \to \text{Triangle}$)`,
            promptTex: String.raw`Let $\Pi_a(t) = 1$ for $|t| \le a$ and $0$ otherwise ($a > 0$). Compute the self-convolution $(\Pi_a * \Pi_a)(t)$ directly, and check that its Fourier transform matches $[\hat{\Pi}_a(\omega)]^2 = \dfrac{4\sin^2(\omega a)}{\omega^2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Overlap geometry.}
By definition, $(\Pi_a * \Pi_a)(t) = \int_{-\infty}^\infty \Pi_a(\tau)\Pi_a(t - \tau)\,d\tau$ measures the overlap length of the fixed interval $[-a, a]$ and the shifted interval $[t - a, t + a]$:
- If $|t| \ge 2a$: the two intervals do not overlap, so $(\Pi_a * \Pi_a)(t) = 0$.
- If $0 \le t \le 2a$: overlap is $[t - a, a]$ of length $a - (t - a) = 2a - t$.
- If $-2a \le t < 0$: overlap is $[-a, t + a]$ of length $2a + t$.
Combined: $(\Pi_a * \Pi_a)(t) = \max(0,\, 2a - |t|)$, a **symmetric triangular slit function** of height $2a$ and base $[-2a, 2a]$!

\textbf{Step 2: Verify the Convolution Theorem.}
By Problem 8.4.1, $\hat{\Pi}_a(\omega) = \dfrac{2\sin(\omega a)}{\omega}$. Transforming the triangle $2a - |t|$ on $[-2a, 2a]$ via integration by parts twice:
$$\int_{-2a}^{2a} (2a - |t|)e^{-i\omega t}\,dt = 2\int_0^{2a}(2a - t)\cos(\omega t)\,dt = \dfrac{2(1 - \cos(2\omega a))}{\omega^2} = \dfrac{4\sin^2(\omega a)}{\omega^2} = \bigl[\hat{\Pi}_a(\omega)\bigr]^2.$$`,
          },
          {
            id: 'ex-8-5-2',
            number: 'Example 8.5.2',
            title: String.raw`Gaussian Convolution Broadening (Variances Add!)`,
            promptTex: String.raw`Two normalized Gaussians $g_1(t) = \dfrac{1}{\sqrt{2\pi}\sigma_1}e^{-t^2/(2\sigma_1^2)}$ and $g_2(t) = \dfrac{1}{\sqrt{2\pi}\sigma_2}e^{-t^2/(2\sigma_2^2)}$ represent Doppler broadening and instrument resolution. Use the Convolution Theorem to prove in three lines that $g_1 * g_2$ is a normalized Gaussian with variance $\sigma_{\mathrm{total}}^2 = \sigma_1^2 + \sigma_2^2$.`,
            solutionTex: String.raw`From Example 8.4.1 with $a = \dfrac{1}{2\sigma_k^2}$ (noting $\frac{1}{\sqrt{2\pi}\sigma_k}\sqrt{\frac{\pi}{1/(2\sigma_k^2)}} = 1$):
$$\hat{g}_1(\omega) = e^{-\sigma_1^2 \omega^2 / 2}, \qquad \hat{g}_2(\omega) = e^{-\sigma_2^2 \omega^2 / 2}.$$
By the Convolution Theorem:
$$\mathcal{F}\{g_1 * g_2\}(\omega) = \hat{g}_1(\omega)\hat{g}_2(\omega) = \exp\!\left(-\dfrac{(\sigma_1^2 + \sigma_2^2)\omega^2}{2}\right).$$
Inverting immediately reveals a Gaussian of standard deviation $\sigma_{\mathrm{total}} = \sqrt{\sigma_1^2 + \sigma_2^2}$:
$$(g_1 * g_2)(t) = \dfrac{1}{\sqrt{2\pi(\sigma_1^2 + \sigma_2^2)}}\exp\!\left(-\dfrac{t^2}{2(\sigma_1^2 + \sigma_2^2)}\right).$$`,
          },
          {
            id: 'ex-8-5-3',
            number: 'Example 8.5.3',
            title: String.raw`Evaluating Tough Improper Integrals via Plancherel's Theorem`,
            promptTex: String.raw`Use Plancherel's Theorem $\displaystyle\int_{-\infty}^\infty |f(t)|^2\,dt = \dfrac{1}{2\pi}\int_{-\infty}^\infty |\hat{f}(\omega)|^2\,d\omega$ together with known Fourier transform pairs to evaluate:
(a) $\displaystyle\int_{-\infty}^{\infty} \dfrac{\sin^2(a t)}{t^2}\,dt$ ($a > 0$);
(b) $\displaystyle\int_{-\infty}^{\infty} \dfrac{dx}{(x^2 + a^2)^2}$ ($a > 0$).`,
            solutionTex: String.raw`\textbf{Part (a):} Take $f(t) = \Pi_a(t)$ (height $1$ on $[-a, a]$), so $\hat{f}(\omega) = \dfrac{2\sin(\omega a)}{\omega}$. By Plancherel:
$$\int_{-a}^{a} 1^2\,dt = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \dfrac{4\sin^2(\omega a)}{\omega^2}\,d\omega \implies 2a = \dfrac{2}{\pi}\int_{-\infty}^{\infty}\dfrac{\sin^2(a t)}{t^2}\,dt \implies \int_{-\infty}^{\infty}\dfrac{\sin^2(a t)}{t^2}\,dt = \pi a.$$

\textbf{Part (b):} Take $f(x) = e^{-a|x|}$ ($a > 0$), whose transform is $\hat{f}(k) = \dfrac{2a}{k^2 + a^2}$. By Plancherel:
$$\int_{-\infty}^{\infty} e^{-2a|x|}\,dx = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} \dfrac{4a^2}{(k^2 + a^2)^2}\,dk.$$
The LHS equals $2\int_0^\infty e^{-2ax}\,dx = \dfrac{1}{a}$. Thus:
$$\dfrac{1}{a} = \dfrac{2a^2}{\pi}\int_{-\infty}^{\infty}\dfrac{dx}{(x^2 + a^2)^2} \implies \int_{-\infty}^{\infty}\dfrac{dx}{(x^2 + a^2)^2} = \dfrac{\pi}{2a^3}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-8-5-1',
            number: '8.5.1',
            title: String.raw`Convolving Two Normalized Lorentzians (Widths Add Linearly!)`,
            difficulty: 'Standard',
            promptTex: String.raw`Let $L_a(t) = \dfrac{a/\pi}{t^2 + a^2}$ and $L_b(t) = \dfrac{b/\pi}{t^2 + b^2}$ ($a, b > 0$). Use $\mathcal{F}\{L_a\} = e^{-a|\omega|}$ and the Convolution Theorem to show that $(L_a * L_b)(t) = L_{a+b}(t)$, meaning homogeneous Lorentzian linewidths add **linearly** ($a + b$) rather than in quadrature!`,
            hintTex: String.raw`Multiply $\hat{L}_a(\omega)\hat{L}_b(\omega) = e^{-(a+b)|\omega|}$ and invert.`,
            solutionTex: String.raw`From Problem 8.4.2, $\mathcal{F}\!\left\{\dfrac{1}{t^2 + a^2}\right\} = \dfrac{\pi}{a}e^{-a|\omega|}$, so $\hat{L}_a(\omega) = e^{-a|\omega|}$ and $\hat{L}_b(\omega) = e^{-b|\omega|}$. Multiplying in Fourier space:
$$\mathcal{F}\{L_a * L_b\}(\omega) = e^{-a|\omega|}e^{-b|\omega|} = e^{-(a+b)|\omega|} = \hat{L}_{a+b}(\omega).$$
By uniqueness of the Fourier transform, $(L_a * L_b)(t) = L_{a+b}(t) = \dfrac{(a+b)/\pi}{t^2 + (a+b)^2}$.`,
          },
          {
            id: 'prob-8-5-2',
            number: '8.5.2',
            title: String.raw`Direct Convolution of Two Causal Exponentials`,
            difficulty: 'Foundational',
            promptTex: String.raw`For consecutive irreversible reaction kinetics $A \xrightarrow{k} B$ ($u(t)e^{-k t}$ convolved with itself, $k > 0$), compute $(f * f)(t)$ for $f(t) = u(t)e^{-kt}$ directly and verify that its Fourier transform equals $\dfrac{1}{(k + i\omega)^2}$.`,
            solutionTex: String.raw`For $t < 0$, the integrand $u(\tau)u(t - \tau)$ vanishes identically. For $t \ge 0$, the overlap is $0 \le \tau \le t$:
$$(f * f)(t) = \int_0^t e^{-k\tau}e^{-k(t-\tau)}\,d\tau = e^{-kt}\int_0^t 1\,d\tau = t\,e^{-kt}\,u(t).$$
Transforming via $\mathcal{F}\{t\,f(t)\} = i\dfrac{d}{d\omega}\left(\dfrac{1}{k + i\omega}\right) = i\left(\dfrac{-i}{(k+i\omega)^2}\right) = \dfrac{1}{(k + i\omega)^2} = [\hat{f}(\omega)]^2$.`,
          },
          {
            id: 'prob-8-5-3',
            number: '8.5.3',
            title: String.raw`Bandwidth–Duration Product of a Femtosecond Gaussian Laser Pulse`,
            difficulty: 'Standard',
            promptTex: String.raw`A Gaussian laser pulse has electric-field envelope $E(t) \propto e^{-t^2/(4\sigma_t^2)}$ (so intensity $|E(t)|^2$ has standard deviation $\sigma_t = 25\text{ fs}$). Compute the minimum root-mean-square angular-frequency spread $\sigma_\omega$ and ordinary-frequency spread $\sigma_\nu = \sigma_\omega/(2\pi)$ in terahertz ($\text{THz}$).`,
            solutionTex: String.raw`By Fourier duality with intensity probability density $\propto |E(t)|^2 = e^{-t^2/(2\sigma_t^2)}$:
- $|E(t)|^2$ has $\sigma_t = 25\times 10^{-15}\text{ s}$.
- Its Fourier transform $\hat{E}(\omega) \propto e^{-\sigma_t^2 \omega^2}$ gives intensity spectrum $|\hat{E}(\omega)|^2 \propto e^{-2\sigma_t^2\omega^2} = e^{-\omega^2/(2\sigma_\omega^2)}$ with $\sigma_\omega = \dfrac{1}{2\sigma_t}$ (saturating $\sigma_t\,\sigma_\omega = \frac{1}{2}$).
Therefore:
$$\sigma_\omega = \dfrac{1}{2(25\times 10^{-15}\text{ s})} = 2.0\times 10^{13}\text{ rad s}^{-1}, \qquad \sigma_\nu = \dfrac{\sigma_\omega}{2\pi} \approx 3.18\text{ THz}.$$`,
          },
          {
            id: 'prob-8-5-4',
            number: '8.5.4',
            title: String.raw`Uncertainty Product for a Non-Gaussian Hydrogen-like 1D Exponential`,
            difficulty: 'Derivation',
            promptTex: String.raw`Consider the normalized cusp wavefunction $\psi(x) = \sqrt{\alpha}\,e^{-\alpha|x|}$ ($\alpha > 0$). Compute $\Delta x$, its momentum wavefunction $\tilde{\psi}(p) = \dfrac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^\infty \psi(x)e^{-ipx/\hbar}\,dx$, $\Delta p$, and verify strictly that $\Delta x\,\Delta p > \dfrac{\hbar}{2}$.`,
            hintTex: String.raw`Evaluate $\Delta x^2 = 2\alpha\int_0^\infty x^2 e^{-2\alpha x}\,dx$, and get $\Delta p^2$ via $\hbar^2 \int |\psi'(x)|^2\,dx$ or directly from the Lorentzian $|\tilde{\psi}(p)|^2$!`,
            solutionTex: String.raw`\textbf{Step 1: Position spread $\Delta x$.} By symmetry ($\langle x \rangle = 0$):
$$\Delta x^2 = 2\alpha\int_0^{\infty} x^2 e^{-2\alpha x}\,dx = 2\alpha\cdot\dfrac{2!}{(2\alpha)^3} = \dfrac{1}{2\alpha^2} \implies \Delta x = \dfrac{1}{\sqrt{2}\,\alpha}.$$

\textbf{Step 2: Momentum wavefunction and $\Delta p$.}
$$\tilde{\psi}(p) = \sqrt{\dfrac{\alpha}{2\pi\hbar}}\cdot\dfrac{2\alpha}{\alpha^2 + (p/\hbar)^2} \implies |\tilde{\psi}(p)|^2 = \dfrac{2\alpha^3\hbar^3}{\pi\bigl(\alpha^2\hbar^2 + p^2\bigr)^2}.$$
Even faster via Plancherel ($\psi'(x) = -\alpha\operatorname{sgn}(x)\psi(x)$, so $|\psi'(x)|^2 = \alpha^2|\psi(x)|^2$ everywhere except the isolated cusp $x = 0$):
$$\Delta p^2 = \hbar^2\int_{-\infty}^{\infty} |\psi'(x)|^2\,dx = \hbar^2\alpha^2\int_{-\infty}^{\infty}|\psi(x)|^2\,dx = \alpha^2\hbar^2 \implies \Delta p = \alpha\hbar.$$
Multiplying gives $\Delta x\,\Delta p = \dfrac{\hbar}{\sqrt{2}} \approx 0.707\hbar > \dfrac{\hbar}{2}$, strictly exceeding the Gaussian minimum bound!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Convolution & Fourier Convolution Theorem',
            formulaTex: String.raw`\displaystyle (f * g)(t) = \int_{-\infty}^{\infty} f(\tau)g(t - \tau)\,d\tau, \qquad \mathcal{F}\{f * g\}(\omega) = \hat{f}(\omega)\,\hat{g}(\omega)`,
            conditionNote: String.raw`Windowing dual: $\mathcal{F}\{f\cdot g\} = \frac{1}{2\pi}(\hat{f} * \hat{g})$`,
          },
          {
            name: "Plancherel's Theorem",
            formulaTex: String.raw`\displaystyle \int_{-\infty}^{\infty} |f(t)|^2\,dt = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} |\hat{f}(\omega)|^2\,d\omega`,
            conditionNote: String.raw`In symmetric quantum convention, $\int |\psi(x)|^2\,dx = \int |\tilde{\psi}(p)|^2\,dp$`,
          },
          {
            name: 'Broadening Addition Laws',
            formulaTex: String.raw`\displaystyle \sigma_{\text{Gauss}}^2 = \sigma_1^2 + \sigma_2^2 \quad (\text{quadrature}), \qquad \gamma_{\text{Lorentz}} = \gamma_1 + \gamma_2 \quad (\text{linear})`,
            conditionNote: String.raw`Reflects multiplying $e^{-\sigma^2\omega^2/2}$ vs. $e^{-\gamma|\omega|}$ in Fourier space`,
          },
          {
            name: 'Heisenberg / Bandwidth Uncertainty',
            formulaTex: String.raw`\displaystyle \Delta x\,\Delta p \ge \dfrac{\hbar}{2}, \qquad \Delta t\,\Delta\omega \ge \dfrac{1}{2} \quad \left(\Delta t\,\Delta\nu \ge \dfrac{1}{4\pi}\right)`,
            conditionNote: String.raw`Equality holds uniquely for Gaussian packets`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $(f * g)(t)$ as $\int f(\tau)g(t + \tau)\,d\tau$ without flipping $g$ to $g(t - \tau)$ (that is cross-correlation, not convolution!).`,
          String.raw`Assuming $\mathcal{F}\{f\cdot g\} = \hat{f}\cdot\hat{g}$ (pointwise multiplication transforms to \emph{convolution}, not pointwise multiplication!).`,
          String.raw`Using $\Delta\nu\,\Delta t \ge 1$ instead of $\Delta\nu\,\Delta t \ge \frac{1}{4\pi}$ (or $\Delta\omega\,\Delta t \ge \frac{1}{2}$) when $\Delta t$ and $\Delta\omega$ are RMS standard deviations.`,
        ],
      },
    ],
  },
  {
    number: 9,
    title: 'Ordinary Differential Equations',
    subtitle: 'First-order integrating factors, Wronskians, harmonic oscillators, driven resonance, Laplace transforms, coupled linear systems, and Runge–Kutta numerical methods.',
    sections: [
      {
        id: '9-1',
        chapterNumber: 9,
        sectionCode: '9.1',
        title: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '5-1'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'First-order, second-order, logistic autocatalytic, and consecutive A -> B -> C rate equations.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Separating and integrating the Clausius-Clapeyron differential equation dP/dT = Delta H_vap / (R T^2) * P.',
          },
        ],
        learningObjectives: [
          String.raw`Interpret first-order initial-value problems $y' = f(t, y)$ geometrically via direction fields and state the Picard–Lindelöf local existence/uniqueness conditions.`,
          String.raw`Solve separable, homogeneous ($y/x$), and Bernoulli ($y' + p(x)y = q(x)y^n$) differential equations cleanly.`,
          String.raw`Compute the linear integrating factor $\mu(t) = \exp\!\left(\int p(t)\,dt\right)$ to solve $y' + p(t)y = q(t)$ for arbitrary rate forcing.`,
          String.raw`Test for exactness $\partial M/\partial y = \partial N/\partial x$ and construct integrating factors $\mu(x)$ or $\mu(y)$ when an equation is inexact.`,
        ],
        overviewTex: String.raw`Nearly every dynamic law in chemistry and physics expresses a **rate of change** rather than an algebraic formula: reaction concentrations evolve via $d[A]/dt = -k[A]^n$, vapor pressures respond to temperature via $dP/dT = \Delta H_{\text{vap}} P/(RT^2)$, and radioactive nuclei decay exponentially. Solving these **first-order ordinary differential equations (ODEs)** turns differential rate laws into explicit time or temperature trajectories.

In this section we organize first-order ODEs into five exact solution techniques: **separation of variables**, **linear integrating factors**, **exact differentials**, **inexact-to-exact multipliers**, and **homogeneous/Bernoulli substitutions**.`,
        lectureBlocks: [
          {
            id: '9-1-direction-separable',
            heading: 'Direction Fields, Uniqueness, and Separable Equations',
            bodyTex: String.raw`An explicit first-order IVP takes the form:
$$\dfrac{dy}{dx} = f(x, y), \qquad y(x_0) = y_0.$$
By the **Picard–Lindelöf Theorem**, if both $f$ and $\partial f/\partial y$ are continuous on an open rectangle containing $(x_0, y_0)$, then a **unique** local solution curve exists passing through $(x_0, y_0)$, meaning distinct integral curves never cross! (For example, $y' = 3y^{2/3}$ has $\partial f/\partial y = 2y^{-1/3}$ blowing up at $y = 0$, allowing both $y \equiv 0$ and $y = x^3$ through $(0,0)$.)

When $f(x, y) = g(x)h(y)$ factors into functions of $x$ and $y$ alone, the ODE is **separable**:
$$\int \dfrac{dy}{h(y)} = \int g(x)\,dx + C \qquad \bigl(\text{plus any constant equilibrium roots } h(y_*) = 0\bigr).$$`,
          },
          {
            id: '9-1-integrating-factor',
            heading: 'Linear First-Order ODEs and the Integrating Factor',
            bodyTex: String.raw`Every linear first-order ODE can be written in standard form:
$$\dfrac{dy}{dt} + p(t)\,y = q(t).$$
We look for a positive multiplier $\mu(t)$ such that the left-hand side collapses into a single product-rule derivative $\dfrac{d}{dt}[\mu(t)y] = \mu(t)y' + \mu'(t)y$. Comparing with $\mu(t)y' + \mu(t)p(t)y$ requires $\mu'(t) = p(t)\mu(t)$, yielding the **integrating factor**:
$$\mu(t) = \exp\!\left(\int p(t)\,dt\right) \implies \dfrac{d}{dt}\bigl[\mu(t)\,y(t)\bigr] = \mu(t)\,q(t) \implies y(t) = \dfrac{1}{\mu(t)}\left[\int \mu(t)q(t)\,dt + C\right].$$
Notice that the general solution splits naturally into a **homogeneous decay term** $C/\mu(t)$ (set by initial condition) plus a **particular forced response** driven by $q(t)$.`,
          },
          {
            id: '9-1-exact-bernoulli',
            heading: 'Exact Equations, Integrating Multipliers, and Bernoulli Substitutions',
            bodyTex: String.raw`A differential form $M(x, y)\,dx + N(x, y)\,dy = 0$ is **exact** on a simply connected domain if there exists a potential function $\Phi(x, y)$ with $d\Phi = M\,dx + N\,dy$ (matching Section 5.1 exact thermodynamics state functions!). By Clairaut's theorem on mixed partials, exactness holds if and only if:
$$\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}, \qquad \text{with implicit solution } \Phi(x, y) = C.$$
If $M_y \neq N_x$, an integrating factor depending purely on $x$ exists when $\dfrac{M_y - N_x}{N} = \psi(x)$ depends solely on $x$ (giving $\mu(x) = e^{\int \psi(x)\,dx}$); analogously, if $\dfrac{N_x - M_y}{M} = \chi(y)$ depends only on $y$, then $\mu(y) = e^{\int \chi(y)\,dy}$.

Finally, two classic substitutions reduce nonlinear ODEs back to linear or separable forms:
\begin{itemize}
  \item \textbf{Homogeneous (Degree-$0$ Scaling):} If $y' = F(y/x)$, substitute $v = y/x$ ($y = vx$, $y' = v + x\,dv/dx$) to get the separable ODE $x\,dv/dx = F(v) - v$.
  \item \textbf{Bernoulli ODE:} $y' + p(x)y = q(x)y^n$ ($n \neq 0, 1$) becomes linear via $u = y^{1-n}$:
  $$\dfrac{du}{dx} + (1 - n)p(x)\,u = (1 - n)q(x).$$
\end{itemize}`,
          },
        ],
        visualId: 'ode-slope-integrating',
        workedExamples: [
          {
            id: 'ex-9-1-1',
            number: 'Example 9.1.1',
            title: String.raw`Consecutive First-Order Reaction $A \xrightarrow{k_1} B \xrightarrow{k_2} C$`,
            promptTex: String.raw`In chemical kinetics, reactant $A$ decays as $[A](t) = A_0 e^{-k_1 t}$ while intermediate $B$ satisfies
$$\dfrac{d[B]}{dt} + k_2 [B] = k_1 A_0 e^{-k_1 t}, \qquad [B](0) = 0 \quad (k_1, k_2 > 0).$$
Solve for $[B](t)$ using an integrating factor (considering both $k_2 \neq k_1$ and $k_2 = k_1$), and find the time $t_{\max}$ at which $[B]$ peaks.`,
            stepsNote: String.raw`Always normalize to standard form $y' + p(t)y = q(t)$ before computing $\mu(t)$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the integrating factor.}
Here $p(t) = k_2$, so $\mu(t) = e^{\int k_2\,dt} = e^{k_2 t}$. Multiplying both sides:
$$\dfrac{d}{dt}\bigl(e^{k_2 t}[B]\bigr) = k_1 A_0 e^{(k_2 - k_1)t}.$$

\textbf{Step 2: Integrate both cases ($k_2 \neq k_1$ vs. $k_2 = k_1$).}
- For $k_2 \neq k_1$:
$$e^{k_2 t}[B](t) = \dfrac{k_1 A_0}{k_2 - k_1}e^{(k_2 - k_1)t} + C.$$
Enforcing $[B](0) = 0$ gives $C = -\dfrac{k_1 A_0}{k_2 - k_1}$, yielding the classic Bateman equation:
$$[B](t) = \dfrac{k_1 A_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr).$$
- For $k_2 = k_1 = k$: $\dfrac{d}{dt}(e^{kt}[B]) = k A_0 \implies [B](t) = k A_0 t\,e^{-kt}$.

\textbf{Step 3: Peak intermediate time $t_{\max}$.}
Setting $\dfrac{d[B]}{dt} = 0$ when $k_2 \neq k_1$ requires $k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$, so:
$$t_{\max} = \dfrac{\ln(k_2/k_1)}{k_2 - k_1} \qquad (\text{and } t_{\max} = 1/k \text{ when } k_2 = k_1).$$`,
          },
          {
            id: 'ex-9-1-2',
            number: 'Example 9.1.2',
            title: String.raw`Logistic Autocatalysis via Partial Fractions (and Bernoulli Check)`,
            promptTex: String.raw`In autocatalytic kinetics ($A + B \xrightarrow{k} 2B$), conservation $[A] + [B] = C_{\text{tot}}$ gives the logistic ODE
$$\dfrac{dy}{dt} = k\,y\,(C_{\text{tot}} - y), \qquad y(0) = y_0 \in (0, C_{\text{tot}}).$$
Solve for $y(t)$ explicitly and locate its inflection point.`,
            solutionTex: String.raw`\textbf{Step 1: Separate variables and decompose by partial fractions.}
$$\dfrac{dy}{y(C_{\text{tot}} - y)} = k\,dt \implies \dfrac{1}{C_{\text{tot}}}\left(\dfrac{1}{y} + \dfrac{1}{C_{\text{tot}} - y}\right)dy = k\,dt.$$

\textbf{Step 2: Integrate and solve for $y(t)$.}
$$\ln\!\left(\dfrac{y}{C_{\text{tot}} - y}\right) = C_{\text{tot}}k t + \ln\!\left(\dfrac{y_0}{C_{\text{tot}} - y_0}\right) \implies \dfrac{y}{C_{\text{tot}} - y} = \dfrac{y_0}{C_{\text{tot}} - y_0}e^{C_{\text{tot}} k t}.$$
Isolating $y(t)$ gives the sigmoidal logistic curve:
$$y(t) = \dfrac{C_{\text{tot}}\,y_0}{y_0 + (C_{\text{tot}} - y_0)e^{-C_{\text{tot}}k t}}.$$
(\emph{Bernoulli alternative:} Rewrite $y' - k C_{\text{tot}} y = -k y^2$ with $u = y^{-1}$, giving the linear ODE $u' + k C_{\text{tot}} u = k$!)

\textbf{Step 3: Inflection point (maximum reaction rate).}
By the chain rule, $y'' = k(C_{\text{tot}} - 2y)y' = 0 \implies y = C_{\text{tot}}/2$, where autocatalytic conversion rate peaks.`,
          },
          {
            id: 'ex-9-1-3',
            number: 'Example 9.1.3',
            title: String.raw`Making an Inexact Differential Equation Exact`,
            promptTex: String.raw`Test whether $(3xy + y^2)\,dx + (x^2 + xy)\,dy = 0$ is exact. If not, find an integrating factor $\mu(x)$ depending only on $x$ and solve the resulting exact equation implicitly.`,
            solutionTex: String.raw`\textbf{Step 1: Test exactness.}
Let $M = 3xy + y^2$ and $N = x^2 + xy$. Then $M_y = 3x + 2y$ while $N_x = 2x + y$. Since $M_y \neq N_x$, the ODE is **inexact**.

\textbf{Step 2: Find $\mu(x)$.}
Compute the ratio:
$$\psi(x) = \dfrac{M_y - N_x}{N} = \dfrac{(3x + 2y) - (2x + y)}{x^2 + xy} = \dfrac{x + y}{x(x + y)} = \dfrac{1}{x},$$
which depends cleanly on $x$ alone! Thus $\mu(x) = \exp\!\left(\int \frac{1}{x}\,dx\right) = x$.

\textbf{Step 3: Solve the multiplied exact equation.}
Multiplying by $x$ yields $(3x^2 y + x y^2)\,dx + (x^3 + x^2 y)\,dy = 0$. Checking: $\tilde{M}_y = 3x^2 + 2xy = \tilde{N}_x$. Integrating $\tilde{M}$ with respect to $x$:
$$\Phi(x, y) = \int (3x^2 y + x y^2)\,dx = x^3 y + \dfrac{1}{2}x^2 y^2 + g(y).$$
Matching $\Phi_y = x^3 + x^2 y + g'(y) = \tilde{N} = x^3 + x^2 y$ gives $g'(y) = 0$, so the general implicit solution is:
$$x^3 y + \dfrac{1}{2}x^2 y^2 = C.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-1-1',
            number: '9.1.1',
            title: String.raw`Clausius–Clapeyron Phase Boundary Integration`,
            difficulty: 'Foundational',
            promptTex: String.raw`Integrating the ideal-gas Clausius–Clapeyron ODE $\dfrac{dP}{dT} = \dfrac{\Delta H_{\text{vap}}}{R T^2} P$ (with constant $\Delta H_{\text{vap}}$) from $(T_1, P_1)$ to $(T_2, P_2)$, derive $\ln(P_2/P_1)$ as a function of $T_1, T_2$.`,
            hintTex: String.raw`Separate variables into $dP/P$ and $(\Delta H_{\text{vap}}/R) T^{-2}\,dT$.`,
            solutionTex: String.raw`Separating variables and integrating between definite limits:
$$\int_{P_1}^{P_2} \dfrac{dP}{P} = \dfrac{\Delta H_{\text{vap}}}{R}\int_{T_1}^{T_2} \dfrac{dT}{T^2} \implies \ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta H_{\text{vap}}}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right).$$`,
          },
          {
            id: 'prob-9-1-2',
            number: '9.1.2',
            title: String.raw`Linear Variable-Coefficient Integrating Factor`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve the initial-value problem $x\,y' + 3y = 5x^2$ ($x > 0$), $y(1) = 2$.`,
            hintTex: String.raw`First divide by $x$ to reach standard linear form $y' + (3/x)y = 5x$.`,
            solutionTex: String.raw`Standard form: $y' + \dfrac{3}{x}y = 5x$, giving integrating factor $\mu(x) = e^{\int (3/x)\,dx} = x^3$.
Multiplying through:
$$\dfrac{d}{dx}\bigl(x^3 y\bigr) = 5x^4 \implies x^3 y = x^5 + C \implies y(x) = x^2 + \dfrac{C}{x^3}.$$
Using $y(1) = 1 + C = 2 \implies C = 1$, so $y(x) = x^2 + x^{-3}$.`,
          },
          {
            id: 'prob-9-1-3',
            number: '9.1.3',
            title: String.raw`Homogeneous Scaling Substitution`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve $\dfrac{dy}{dx} = \dfrac{x^2 + y^2}{xy}$ for $x, y > 0$ with $y(1) = 2$.`,
            solutionTex: String.raw`Rewrite as $\dfrac{dy}{dx} = \dfrac{x}{y} + \dfrac{y}{x} = \dfrac{1}{v} + v$, where $v = y/x$ ($y = vx \implies y' = v + x\,dv/dx$).
Substituting:
$$v + x\dfrac{dv}{dx} = \dfrac{1}{v} + v \implies v\,dv = \dfrac{dx}{x}.$$
Integrating gives $\frac{1}{2}v^2 = \ln x + C \implies y^2 = 2x^2(\ln x + C)$. Since $y(1) = 2$, $4 = 2(0 + C) \implies C = 2$, so $y(x) = x\sqrt{4 + 2\ln x}$.`,
          },
          {
            id: 'prob-9-1-4',
            number: '9.1.4',
            title: String.raw`Bernoulli Equation with Square-Root Non-Linearity`,
            difficulty: 'Derivation',
            promptTex: String.raw`Solve the Bernoulli IVP $y' + \dfrac{1}{x}y = x\sqrt{y}$ ($x > 0$) subject to $y(1) = 4$.`,
            solutionTex: String.raw`Here $n = 1/2$, so set $u = y^{1 - 1/2} = y^{1/2}$ ($u' = \frac{1}{2}y^{-1/2}y'$). Dividing the ODE by $2\sqrt{y}$:
$$u' + \dfrac{1}{2x}u = \dfrac{x}{2}.$$
The integrating factor is $\mu(x) = e^{\int dx/(2x)} = \sqrt{x}$:
$$\dfrac{d}{dx}\bigl(\sqrt{x}\,u\bigr) = \dfrac{1}{2}x^{3/2} \implies \sqrt{x}\,u = \dfrac{1}{5}x^{5/2} + C \implies \sqrt{y} = \dfrac{x^2}{5} + \dfrac{C}{\sqrt{x}}.$$
With $y(1) = 4 \implies 2 = \frac{1}{5} + C \implies C = \frac{9}{5}$, so $y(x) = \left(\dfrac{x^2}{5} + \dfrac{9}{5\sqrt{x}}\right)^2$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Linear First-Order Integrating Factor',
            formulaTex: String.raw`\displaystyle y' + p(t)y = q(t) \implies \mu(t) = e^{\int p(t)\,dt}, \quad y(t) = \dfrac{1}{\mu(t)}\left[\int \mu(t)q(t)\,dt + C\right]`,
            conditionNote: String.raw`Requires leading coefficient of $y'$ normalized to $1$`,
          },
          {
            name: 'Exactness Criterion & Potential',
            formulaTex: String.raw`\displaystyle M(x,y)\,dx + N(x,y)\,dy = 0 \text{ exact} \iff \dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}`,
            conditionNote: String.raw`General solution is $\Phi(x,y) = C$ with $\Phi_x = M, \Phi_y = N$`,
          },
          {
            name: 'Bernoulli & Homogeneous Substitutions',
            formulaTex: String.raw`\displaystyle y' + p(x)y = q(x)y^n \xrightarrow{u = y^{1-n}} u' + (1-n)p(x)u = (1-n)q(x)`,
            conditionNote: String.raw`For $y' = F(y/x)$, set $v = y/x$ so $x v' = F(v) - v$`,
          },
        ],
        commonMistakes: [
          String.raw`Computing the integrating factor $\mu(t) = \exp\!\left(\int p(t)\,dt\right)$ BEFORE dividing the ODE by a non-unit coefficient on $y'$ (always normalize $a(t)y' + b(t)y = f(t)$ first!).`,
          String.raw`Dropping equilibrium solutions $h(y_*) = 0$ when dividing by $h(y)$ during separation of variables.`,
          String.raw`Forgetting to integrate the constant $C$ multiplied by $\mu(t)^{-1}$ in linear ODEs (writing $y = \mu^{-1}\int \mu q\,dt + C$ instead of $\mu^{-1}[\int \mu q\,dt + C]$).`,
        ],
      },
      {
        id: '9-2',
        chapterNumber: 9,
        sectionCode: '9.2',
        title: 'Second-Order Linear Homogeneous ODEs, Wronskian, Damping, and Cauchy–Euler Equations',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['9-1', '2-2', '3-3'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Harmonic approximation V(x) ~ k x^2 / 2 yielding natural frequency omega_0 = sqrt(k/mu) and damped bond relaxation.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Solving the 1D time-independent Schrödinger ODE psi\'\' + k^2 psi = 0 and quantum tunneling evanescence psi\'\' - kappa^2 psi = 0.',
          },
        ],
        learningObjectives: [
          String.raw`Apply superposition and test whether $\{y_1, y_2\}$ forms a fundamental solution set using the Wronskian $W(y_1, y_2)$ and Abel's identity.`,
          String.raw`Find a second linearly independent solution $y_2(x) = u(x)y_1(x)$ via Reduction of Order (critical for repeated roots and Frobenius ODEs).`,
          String.raw`Solve constant-coefficient homogeneous ODEs $ay'' + by' + cy = 0$ and classify Undamped, Underdamped, Critically Damped, and Overdamped oscillator dynamics.`,
          String.raw`Solve Cauchy–Euler (equidimensional) equations $x^2 y'' + \alpha x y' + \beta y = 0$ using trial powers $y = x^r$ and logarithmic transforms.`,
        ],
        overviewTex: String.raw`Second-order linear differential equations form the structural backbone of classical mechanics, chemical bond vibrations, electrical circuits, and the 1D time-independent Schrödinger equation. Unlike nonlinear equations, homogeneous linear equations obey the **Principle of Superposition**: any linear combination $c_1 y_1 + c_2 y_2$ of two solutions is automatically a solution, and finding **two linearly independent** solutions solves the entire 2D solution space!

In this section we bridge linear algebra (Wronskians from Section 3.3) with calculus: **Abel's identity** tracks the Wronskian without knowing $y_1, y_2$, **Reduction of Order** constructs $y_2$ from a single known solution $y_1$, and characteristic polynomials solve both **constant-coefficient oscillators** and **Cauchy–Euler radial equations**.`,
        lectureBlocks: [
          {
            id: '9-2-wronskian-abel',
            heading: "Fundamental Solution Sets, Wronskian, and Abel's Identity",
            bodyTex: String.raw`Consider the normalized homogeneous linear second-order ODE on an interval $I$ where $p, q$ are continuous:
$$y'' + p(x)\,y' + q(x)\,y = 0.$$
Two solutions $y_1, y_2$ span every solution $y = c_1 y_1 + c_2 y_2$ (a **fundamental set**) if and only if their **Wronskian determinant** $W(x) = y_1 y_2' - y_1' y_2$ is nonzero on $I$. Differentiating $W$ directly gives $W' = y_1 y_2'' - y_1'' y_2 = -p(x)(y_1 y_2' - y_1' y_2) = -p(x)W$, yielding **Abel's Identity**:
\begin{theorem}[Abel's Wronskian Identity]
For any two solutions $y_1, y_2$ of $y'' + p(x)y' + q(x)y = 0$, the Wronskian obeys the exact first-order formula:
$$W(x) = W(x_0)\exp\!\left(-\int_{x_0}^{x} p(t)\,dt\right).$$
Consequently, $W(x)$ is either **identically zero** everywhere on $I$ or **never zero** on $I$.
\end{theorem}
In quantum mechanics, the 1D Schrödinger equation $\psi'' + \frac{2m}{\hbar^2}(E - V(x))\psi = 0$ has $p(x) \equiv 0$, so $W(\psi_1, \psi_2) = \text{constant}$ everywhere, which directly proves conservation of probability flux across potential barriers!`,
          },
          {
            id: '9-2-reduction-order',
            heading: 'Reduction of Order (Building a Second Solution)',
            bodyTex: String.raw`If one nontrivial solution $y_1(x)$ is already known, substituting $y_2(x) = u(x)\,y_1(x)$ eliminates the $u$ term because $y_1$ solves the homogeneous ODE, reducing the equation to a separable first-order ODE in $v = u'$:
$$y_1 u'' + (2y_1' + p(x)y_1)u' = 0 \implies u'(x) = \dfrac{1}{[y_1(x)]^2}\exp\!\left(-\int p(x)\,dx\right) = \dfrac{W(x)}{[y_1(x)]^2}.$$
Integrating $u'$ yields $y_2(x) = y_1(x)\int \dfrac{e^{-\int p(x)\,dx}}{[y_1(x)]^2}\,dx$, automatically guaranteeing $W(y_1, y_2) \neq 0$!`,
          },
          {
            id: '9-2-constant-coeff-damping',
            heading: 'Constant Coefficients, Damping Regimes, and Cauchy–Euler ODEs',
            bodyTex: String.raw`For $a y'' + b y' + c y = 0$ ($a > 0$), substituting $y = e^{rx}$ yields the **characteristic polynomial** $a r^2 + b r + c = 0$ with roots $r_{1,2} = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Defining natural frequency $\omega_0 = \sqrt{c/a}$ and damping ratio $\zeta = \dfrac{b}{2\sqrt{ac}}$ ($y'' + 2\zeta\omega_0 y' + \omega_0^2 y = 0$):
\begin{enumerate}
  \item \textbf{Overdamped ($\zeta > 1$, $b^2 - 4ac > 0$):} Distinct real roots $r_1 \neq r_2 \implies y(t) = c_1 e^{r_1 t} + c_2 e^{r_2 t}$ (sluggish non-oscillatory relaxation).
  \item \textbf{Critically Damped ($\zeta = 1$, $b^2 - 4ac = 0$):} Repeated root $r = -b/(2a) = -\omega_0$. Reduction of order produces the extra $t$ factor:
  $$y(t) = (c_1 + c_2 t)e^{rt} \qquad (\text{fastest return to equilibrium without overshoot}).$$
  \item \textbf{Underdamped / Undamped ($0 \le \zeta < 1$, $b^2 - 4ac < 0$):} Complex conjugate roots $r = \alpha \pm i\omega_d$ ($\alpha = -\zeta\omega_0$, $\omega_d = \omega_0\sqrt{1-\zeta^2}$) combine by Euler's formula into real damped oscillations:
  $$y(t) = e^{\alpha t}\bigl(c_1\cos(\omega_d t) + c_2\sin(\omega_d t)\bigr).$$
\end{enumerate}

**Cauchy–Euler (Equidimensional) ODE:** $x^2 y'' + \alpha x y' + \beta y = 0$ ($x > 0$, invariant under $x \mapsto kx$, ubiquitous in spherical electrostatic and centrifugal barriers!). Substituting $y = x^r$ (equivalently $t = \ln x$) gives the **indicial equation** $r(r - 1) + \alpha r + \beta = 0$:
\begin{itemize}
  \item Distinct real roots $r_1 \neq r_2$: $y = c_1 x^{r_1} + c_2 x^{r_2}$.
  \item Repeated root $r$: $y = (c_1 + c_2\ln x)x^r$ (Reduction of Order gives $\ln x$!).
  \item Complex roots $\lambda \pm i\mu$: $y = x^\lambda\bigl[c_1\cos(\mu\ln x) + c_2\sin(\mu\ln x)\bigr]$.
\end{itemize}`,
          },
        ],
        visualId: 'ode-damping-phase',
        workedExamples: [
          {
            id: 'ex-9-2-1',
            number: 'Example 9.2.1',
            title: String.raw`Critical vs. Underdamped Vibrational Relaxation`,
            promptTex: String.raw`Solve the damped harmonic oscillator $y'' + 4y' + 4y = 0$ with $y(0) = 1$, $y'(0) = 3$, and compare it with $y'' + 4y' + 13y = 0$, $y(0) = 1$, $y'(0) = 3$.`,
            solutionTex: String.raw`\textbf{Case 1: Critically Damped ($y'' + 4y' + 4y = 0$).}
Characteristic equation: $r^2 + 4r + 4 = (r + 2)^2 = 0 \implies r = -2$ (repeated).
General solution: $y(t) = (c_1 + c_2 t)e^{-2t}$, so $y'(t) = (c_2 - 2c_1 - 2c_2 t)e^{-2t}$.
Initial conditions: $y(0) = c_1 = 1$ and $y'(0) = c_2 - 2 = 3 \implies c_2 = 5$:
$$y(t) = (1 + 5t)e^{-2t}.$$

\textbf{Case 2: Underdamped ($y'' + 4y' + 13y = 0$).}
Characteristic equation: $r^2 + 4r + 13 = (r + 2)^2 + 9 = 0 \implies r = -2 \pm 3i$.
General solution: $y(t) = e^{-2t}(c_1\cos 3t + c_2\sin 3t)$.
Enforcing $y(0) = c_1 = 1$ and $y'(0) = -2c_1 + 3c_2 = 3 \implies c_2 = \frac{5}{3}$:
$$y(t) = e^{-2t}\left(\cos 3t + \dfrac{5}{3}\sin 3t\right).$$`,
          },
          {
            id: 'ex-9-2-2',
            number: 'Example 9.2.2',
            title: String.raw`Reduction of Order on a Bessel-Type / Variable-Coefficient ODE`,
            promptTex: String.raw`Verify that $y_1(x) = x$ solves $x^2 y'' - x(x + 2)y' + (x + 2)y = 0$ ($x > 0$), then use Reduction of Order (via Abel's Wronskian formula) to construct a second independent solution $y_2(x)$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify $y_1 = x$ and normalize $p(x)$.}
Check: $x^2(0) - x(x+2)(1) + (x+2)(x) = 0$. Dividing by $x^2$ puts the ODE into standard form:
$$y'' - \left(1 + \dfrac{2}{x}\right)y' + \dfrac{x + 2}{x^2}y = 0 \implies p(x) = -1 - \dfrac{2}{x}.$$

\textbf{Step 2: Apply Abel's Wronskian / Reduction of Order formula.}
$$\exp\!\left(-\int p(x)\,dx\right) = \exp\!\left(\int\left(1 + \dfrac{2}{x}\right)dx\right) = x^2 e^x.$$
Therefore:
$$u'(x) = \dfrac{x^2 e^x}{[y_1(x)]^2} = \dfrac{x^2 e^x}{x^2} = e^x \implies u(x) = e^x \implies y_2(x) = x\,e^x.$$
Checking the Wronskian: $W(x, x e^x) = x(e^x + x e^x) - 1(x e^x) = x^2 e^x \neq 0$ for all $x > 0$!`,
          },
          {
            id: 'ex-9-2-3',
            number: 'Example 9.2.3',
            title: String.raw`Cauchy–Euler Radial Equation for a Spherical Potential`,
            promptTex: String.raw`Solve the radial Laplace/centrifugal-type Cauchy–Euler equation
$$r^2 R''(r) + 2 r R'(r) - \ell(\ell + 1) R(r) = 0 \qquad (r > 0, \; \ell \in \mathbb{Z}_{\ge 0}),$$
which governs both the radial dependence of electrostatic multipoles and the zero-potential limit of the 3D Schrödinger equation.`,
            solutionTex: String.raw`Substitute $R(r) = r^\gamma$ ($R' = \gamma r^{\gamma-1}$, $R'' = \gamma(\gamma-1)r^{\gamma-2}$):
$$\bigl[\gamma(\gamma - 1) + 2\gamma - \ell(\ell + 1)\bigr]r^\gamma = 0 \implies \gamma^2 + \gamma - \ell(\ell + 1) = (\gamma - \ell)(\gamma + \ell + 1) = 0.$$
Thus the two roots are $\gamma_1 = \ell$ (regular at $r = 0$) and $\gamma_2 = -(\ell + 1)$ (decaying as $r \to \infty$, governing electric multipole potentials $V_{\ell m} \propto r^{-(\ell+1)}$!):
$$R(r) = c_1 r^{\ell} + \dfrac{c_2}{r^{\ell + 1}}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-2-1',
            number: '9.2.1',
            title: String.raw`Abel's Identity Without Solving the ODE`,
            difficulty: 'Foundational',
            promptTex: String.raw`Let $y_1, y_2$ be solutions of Bessel's equation $x^2 y'' + x y' + (x^2 - \nu^2)y = 0$ ($x > 0$) satisfying $W(y_1, y_2)(2) = 5$. Without solving for $y_1$ or $y_2$, determine $W(y_1, y_2)(x)$ for all $x > 0$.`,
            hintTex: String.raw`Divide by $x^2$ to read off $p(x) = 1/x$, then integrate in Abel's formula.`,
            solutionTex: String.raw`In standard form, $y'' + \frac{1}{x}y' + \left(1 - \frac{\nu^2}{x^2}\right)y = 0$, so $p(x) = 1/x$. By Abel's identity:
$$W(x) = W(2)\exp\!\left(-\int_2^x \dfrac{dt}{t}\right) = 5\,e^{-\ln(x/2)} = \dfrac{10}{x}.$$`,
          },
          {
            id: 'prob-9-2-2',
            number: '9.2.2',
            title: String.raw`Overdamped vs. Complex Oscillations`,
            difficulty: 'Foundational',
            promptTex: String.raw`Find the general solution of (a) $2y'' - 5y' - 3y = 0$ and (b) $y'' - 6y' + 25y = 0$.`,
            solutionTex: String.raw`\textbf{(a)} Characteristic equation $2r^2 - 5r - 3 = (2r + 1)(r - 3) = 0 \implies r = -\frac{1}{2}, 3$, so $y(x) = c_1 e^{-x/2} + c_2 e^{3x}$.
\textbf{(b)} Characteristic equation $r^2 - 6r + 25 = (r - 3)^2 + 16 = 0 \implies r = 3 \pm 4i$, so $y(x) = e^{3x}(c_1\cos 4x + c_2\sin 4x)$.`,
          },
          {
            id: 'prob-9-2-3',
            number: '9.2.3',
            title: String.raw`Cauchy–Euler Repeated Root & Complex Indicial Root`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve (a) $x^2 y'' - 3x y' + 4y = 0$ ($x > 0$) and (b) $x^2 y'' + x y' + 4y = 0$ ($x > 0$).`,
            solutionTex: String.raw`\textbf{(a)} Indicial equation $r(r - 1) - 3r + 4 = r^2 - 4r + 4 = (r - 2)^2 = 0 \implies r = 2$ (repeated). Thus:
$$y(x) = (c_1 + c_2\ln x)x^2.$$
\textbf{(b)} Indicial equation $r(r - 1) + r + 4 = r^2 + 4 = 0 \implies r = \pm 2i$. Thus:
$$y(x) = c_1\cos(2\ln x) + c_2\sin(2\ln x).$$`,
          },
          {
            id: 'prob-9-2-4',
            number: '9.2.4',
            title: String.raw`Reduction of Order for Legendre's $\ell = 0$ Solution`,
            difficulty: 'Derivation',
            promptTex: String.raw`Clearly $y_1(x) = 1$ solves Legendre's $\ell = 0$ equation $(1 - x^2)y'' - 2x y' = 0$ on $(-1, 1)$. Use Reduction of Order to find the second singular Legendre function $Q_0(x) = y_2(x)$.`,
            solutionTex: String.raw`In standard form, $y'' - \dfrac{2x}{1 - x^2}y' = 0$, so $p(x) = -\dfrac{2x}{1 - x^2}$.
Computing $\exp\!\left(-\int p(x)\,dx\right) = \exp\!\left(\int \frac{2x}{1-x^2}\,dx\right) = \exp\bigl(-\ln(1 - x^2)\bigr) = \dfrac{1}{1 - x^2}$.
With $y_1(x) = 1$, $u'(x) = \dfrac{1}{1 - x^2}$, integrating via partial fractions yields:
$$Q_0(x) = \int \dfrac{dx}{1 - x^2} = \dfrac{1}{2}\ln\!\left(\dfrac{1 + x}{1 - x}\right) = \operatorname{artanh}(x),$$
which blows up logarithmically at the poles $x = \pm 1$ (explaining why quantum angular wavefunctions must discard $Q_\ell$!).`,
          },
        ],
        formulaSheet: [
          {
            name: "Wronskian & Abel's Identity",
            formulaTex: String.raw`\displaystyle W(y_1, y_2) = y_1 y_2' - y_1' y_2 = W(x_0)\exp\!\left(-\int_{x_0}^{x} p(t)\,dt\right)`,
            conditionNote: String.raw`Applies to normalized $y'' + p(x)y' + q(x)y = 0$`,
          },
          {
            name: 'Reduction of Order Formula',
            formulaTex: String.raw`\displaystyle y_2(x) = y_1(x)\int \dfrac{\exp\!\left(-\int p(x)\,dx\right)}{[y_1(x)]^2}\,dx`,
            conditionNote: String.raw`Constructs a second independent solution from $y_1$`,
          },
          {
            name: 'Damping Regimes ($y\'\' + 2\zeta\omega_0 y\' + \omega_0^2 y = 0$)',
            formulaTex: String.raw`\displaystyle r = \omega_0\left(-\zeta \pm \sqrt{\zeta^2 - 1}\right), \qquad \zeta < 1 \text{ underdamped}, \;\; \zeta = 1 \text{ critical}, \;\; \zeta > 1 \text{ overdamped}`,
            conditionNote: String.raw`Repeated root multiplies second solution by $t$`,
          },
          {
            name: 'Cauchy–Euler Indicial Equation',
            formulaTex: String.raw`\displaystyle x^2 y'' + \alpha x y' + \beta y = 0 \implies r(r-1) + \alpha r + \beta = 0`,
            conditionNote: String.raw`Repeated root gives $(c_1 + c_2\ln x)x^r$ for $x > 0$`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $r^2 + \alpha r + \beta = 0$ instead of $r(r - 1) + \alpha r + \beta = 0$ for the Cauchy–Euler equation $x^2 y'' + \alpha x y' + \beta y = 0$.`,
          String.raw`Evaluating Abel's identity $W = W_0 e^{-\int p\,dx}$ using the un-normalized coefficient of $y'$ before dividing out the coefficient of $y''$.`,
          String.raw`Using $t\,e^{rt}$ as the second solution for a repeated Cauchy–Euler root (the scaling factor is $\ln x$, NOT $x$!).`,
        ],
      },
      {
        id: '9-3',
        chapterNumber: 9,
        sectionCode: '9.3',
        title: 'Nonhomogeneous Equations: Undetermined Coefficients, Variation of Parameters, and Driven Resonance',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-2'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Lorentz oscillator model of bound molecular electrons driven by monochromatic electromagnetic radiation.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Infrared vibrational excitation driven at the bond frequency omega_0 and resonance linewidth / Q-factor.',
          },
        ],
        learningObjectives: [
          String.raw`Solve $y'' + p(x)y' + q(x)y = g(x)$ via superposition $y = y_h + y_p$, separating the transient homogeneous decay from the particular driven response.`,
          String.raw`Construct trial particular solutions $y_p$ via Undetermined Coefficients, including the resonance multiplicity factor $x^s$ when forcing overlaps $y_h$.`,
          String.raw`Apply Variation of Parameters using the Wronskian ($u_1' = -y_2 g/W$, $u_2' = y_1 g/W$) to solve arbitrary forcing functions and variable-coefficient ODEs.`,
          String.raw`Analyze driven harmonic resonance $y'' + 2\zeta\omega_0 y' + \omega_0^2 y = (F_0/m)\cos(\omega t)$: amplitude magnification $M(\omega/\omega_0)$, phase lag $\delta$, quality factor $Q$, and beats.`,
        ],
        overviewTex: String.raw`Real molecules do not oscillate in isolation: infrared photons push polar chemical bonds at frequency $\omega$, NMR radiofrequency pulses torque nuclear spins, and reactors experience time-varying heat inputs. Mathematically, external forcing adds a nonzero right-hand side $g(t)$ to produce a **nonhomogeneous linear ODE** $L[y] = g(t)$.

Every solution decomposes cleanly into $y(t) = y_h(t) + y_p(t)$, where the **homogeneous transient** $y_h$ carries the two arbitrary constants (and decays away whenever damping is positive) while any **particular solution** $y_p$ locks onto the external drive. When the driving frequency $\omega$ approaches the oscillator's natural frequency $\omega_0$, the system exhibits **resonance**, explaining why molecules absorb light sharply at discrete vibrational and electronic frequencies.`,
        lectureBlocks: [
          {
            id: '9-3-undetermined-coeff',
            heading: 'Superposition and the Method of Undetermined Coefficients',
            bodyTex: String.raw`For a constant-coefficient ODE $ay'' + by' + cy = g(x)$ whose right-hand side consists of polynomials $P_k(x)$, exponentials $e^{\alpha x}$, sines/cosines $\cos(\beta x), \sin(\beta x)$, or finite products thereof, we construct a trial $y_p(x)$ of the **exact same family** and solve for its unknown coefficients algebraically.

**Crucial Modification Rule (Resonance):** If any term in the initial trial already solves the homogeneous equation $ay'' + by' + cy = 0$ (i.e., $\alpha$ or $\alpha + i\beta$ is a root of the characteristic polynomial of multiplicity $s \in \{1, 2\}$), multiply the entire trial block by $x^s$!
\begin{itemize}
  \item Forcing $g(x) = e^{rx}$ with $r$ a simple root ($s = 1$): try $y_p = A x e^{rx}$.
  \item Forcing $g(x) = e^{rx}$ with $r$ a double root ($s = 2$): try $y_p = A x^2 e^{rx}$.
\end{itemize}`,
          },
          {
            id: '9-3-variation-parameters',
            heading: 'Variation of Parameters (General Forcing via the Wronskian)',
            bodyTex: String.raw`Undetermined Coefficients fails for forcing terms like $\sec x$, $\ln x$, or $e^{-x}/x$, and fails completely when coefficients $(p(x), q(x))$ vary with $x$. **Variation of Parameters** solves **any** normalized linear ODE $y'' + p(x)y' + q(x)y = g(x)$ once $\{y_1, y_2\}$ is known!

Assume $y_p(x) = u_1(x)y_1(x) + u_2(x)y_2(x)$ and impose the auxiliary gauge constraint $u_1' y_1 + u_2' y_2 = 0$ so that $y_p'$ stays free of second derivatives $u_k''$. Substituting $y_p''$ into the ODE gives the $2 \times 2$ system:
$$\begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix} \begin{pmatrix} u_1' \\ u_2' \end{pmatrix} = \begin{pmatrix} 0 \\ g(x) \end{pmatrix} \implies u_1'(x) = -\dfrac{y_2(x)g(x)}{W(y_1, y_2)}, \qquad u_2'(x) = \dfrac{y_1(x)g(x)}{W(y_1, y_2)}.$$
Integrating gives the **exact particular integral** (which is valid for every continuous $g(x)$!):
$$y_p(x) = -y_1(x)\int \dfrac{y_2(x)g(x)}{W(x)}\,dx + y_2(x)\int \dfrac{y_1(x)g(x)}{W(x)}\,dx.$$`,
          },
          {
            id: '9-3-driven-resonance',
            heading: 'Driven Damped Oscillations, Beats, and Spectral Resonance',
            bodyTex: String.raw`Consider a forced vibrational bond coordinate $x'' + 2\zeta\omega_0 x' + \omega_0^2 x = \dfrac{F_0}{m}\cos(\omega t)$. Using complex phasors $x_p(t) = \operatorname{Re}\!\left[X(\omega)e^{i\omega t}\right]$:
$$\bigl[(\omega_0^2 - \omega^2) + 2i\zeta\omega_0\omega\bigr] X(\omega) = \dfrac{F_0}{m} \implies x_p(t) = A(\omega)\cos\bigl(\omega t - \delta(\omega)\bigr),$$
with **steady-state amplitude** and **phase lag**:
$$A(\omega) = \dfrac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\zeta\omega_0\omega)^2}}, \qquad \tan\delta = \dfrac{2\zeta\omega_0\omega}{\omega_0^2 - \omega^2} \quad (\delta \in (0, \pi)).$$
Notice two pivotal physical limits:
\begin{enumerate}
  \item \textbf{Damped Resonance Peak ($0 < \zeta < 1/\sqrt{2}$):} Peak steady amplitude scales inversely with damping as $A_{\max} \approx \dfrac{F_0}{m\omega_0^2}\cdot Q$, where the **quality factor** is $Q = \dfrac{1}{2\zeta}$, and the phase lags by exactly $\delta = \pi/2$ at $\omega = \omega_0$.
  \item \textbf{Undamped Beats and Pure Resonance ($\zeta = 0$):} Starting from rest ($x(0) = x'(0) = 0$) at $\omega \neq \omega_0$ gives $x(t) = \dfrac{2 F_0/m}{\omega_0^2 - \omega^2}\sin\!\left(\dfrac{\omega_0 - \omega}{2}t\right)\sin\!\left(\dfrac{\omega_0 + \omega}{2}t\right)$ (low-frequency **beats**). As $\omega \to \omega_0$, L'Hôpital's rule yields **unbounded linear amplitude growth**: $x(t) = \dfrac{F_0}{2m\omega_0}t\sin(\omega_0 t)$!
\end{enumerate}`,
          },
        ],
        visualId: 'ode-driven-resonance',
        workedExamples: [
          {
            id: 'ex-9-3-1',
            number: 'Example 9.3.1',
            title: String.raw`Undetermined Coefficients with Multiplicity Resonance`,
            promptTex: String.raw`Solve the initial-value problem $y'' - 4y' + 4y = 6e^{2x} + 4x$ with $y(0) = 0$, $y'(0) = 1$.`,
            stepsNote: String.raw`Split $y_p = y_{p1} + y_{p2}$ by linearity and watch the multiplicity of root $r = 2$!`,
            solutionTex: String.raw`\textbf{Step 1: Homogeneous solution.}
Characteristic polynomial $(r - 2)^2 = 0$ gives double root $r = 2$ ($s = 2$), so $y_h(x) = (c_1 + c_2 x)e^{2x}$.

\textbf{Step 2: Particular solution for $6e^{2x}$ and $4x$.}
- Because $r = 2$ is a **double root** of $r^2 - 4r + 4 = 0$, try $y_{p1} = A x^2 e^{2x}$. Computing $y_{p1}' = (2Ax + 2Ax^2)e^{2x}$ and $y_{p1}'' = (2A + 8Ax + 4Ax^2)e^{2x}$:
$$y_{p1}'' - 4y_{p1}' + 4y_{p1} = 2A e^{2x} = 6e^{2x} \implies A = 3.$$
- For $4x$, try $y_{p2} = B x + C$: $0 - 4B + 4(Bx + C) = 4x \implies B = 1, \; C = 1$.
Thus $y(x) = (c_1 + c_2 x + 3x^2)e^{2x} + x + 1$.

\textbf{Step 3: Apply initial conditions.}
$y(0) = c_1 + 1 = 0 \implies c_1 = -1$. Differentiating, $y'(0) = 2c_1 + c_2 + 1 = 1 \implies c_2 = 2$:
$$y(x) = (-1 + 2x + 3x^2)e^{2x} + x + 1.$$`,
          },
          {
            id: 'ex-9-3-2',
            number: 'Example 9.3.2',
            title: String.raw`Variation of Parameters on $y'' + y = \sec x$`,
            promptTex: String.raw`Find the general solution of $y'' + y = \sec x$ on $(-\pi/2, \pi/2)$ using Variation of Parameters.`,
            solutionTex: String.raw`\textbf{Step 1: Fundamental set and Wronskian.}
Here $y_1 = \cos x$, $y_2 = \sin x$, so $W = \cos^2 x + \sin^2 x = 1$, and $g(x) = \sec x$.

\textbf{Step 2: Compute $u_1$ and $u_2$.}
$$u_1'(x) = -\dfrac{\sin x\sec x}{1} = -\tan x \implies u_1(x) = \ln|\cos x|,$$
$$u_2'(x) = \dfrac{\cos x\sec x}{1} = 1 \implies u_2(x) = x.$$

\textbf{Step 3: Assemble the general solution.}
$$y(x) = c_1\cos x + c_2\sin x + \cos x\,\ln(\cos x) + x\sin x.$$`,
          },
          {
            id: 'ex-9-3-3',
            number: 'Example 9.3.3',
            title: String.raw`Beats and Pure Resonance in an Undamped Bond Oscillator`,
            promptTex: String.raw`Solve $y'' + 9y = 5\cos(\omega t)$ starting from rest ($y(0) = y'(0) = 0$) for (a) $\omega = 2$ (off-resonance) and (b) $\omega = 3$ (exact resonance).`,
            solutionTex: String.raw`\textbf{Part (a): $\omega = 2 \neq 3$.}
$y_h = c_1\cos 3t + c_2\sin 3t$ and $y_p = A\cos 2t \implies (-4 + 9)A = 5 \implies A = 1$.
Enforcing $y(0) = c_1 + 1 = 0$ and $y'(0) = 3c_2 = 0$:
$$y(t) = \cos(2t) - \cos(3t) = 2\sin\!\left(\dfrac{5}{2}t\right)\sin\!\left(\dfrac{1}{2}t\right).$$

\textbf{Part (b): $\omega = 3$ (resonance).}
Try $y_p = t(A\cos 3t + B\sin 3t)$, so $y_p'' + 9y_p = -6A\sin 3t + 6B\cos 3t = 5\cos 3t \implies A = 0, \; B = \frac{5}{6}$.
Enforcing $y(0) = c_1 = 0$ and $y'(0) = 3c_2 + 0 = 0$:
$$y(t) = \dfrac{5}{6}t\sin(3t),$$
whose envelope grows linearly without bound!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-3-1',
            number: '9.3.1',
            title: String.raw`Selecting Undetermined Coefficient Trial Forms`,
            difficulty: 'Foundational',
            promptTex: String.raw`Determine the proper trial form $y_p(x)$ (do not solve for constants) for $y'' - 2y' + y = g(x)$ when:
(a) $g(x) = x^2 e^{3x}$;
(b) $g(x) = e^{x}$;
(c) $g(x) = e^x \cos(2x)$.`,
            hintTex: String.raw`Factor the characteristic polynomial first: $r^2 - 2r + 1 = (r - 1)^2 = 0$.`,
            solutionTex: String.raw`Characteristic root is $r = 1$ with multiplicity $2$.
\textbf{(a)} $3$ is not a root: $y_p = (A x^2 + B x + C)e^{3x}$.
\textbf{(b)} $\alpha = 1$ matches the double root ($s = 2$): $y_p = A x^2 e^x$.
\textbf{(c)} $1 + 2i$ is not a root: $y_p = e^x(A\cos 2x + B\sin 2x)$.`,
          },
          {
            id: 'prob-9-3-2',
            number: '9.3.2',
            title: String.raw`Variation of Parameters on a Cauchy–Euler Equation`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $y_1 = x$ and $y_2 = x^2$ solve $x^2 y'' - 2xy' + 2y = 0$, find a particular solution of $x^2 y'' - 2xy' + 2y = x^3 \ln x$ ($x > 0$).`,
            hintTex: String.raw`First divide the nonhomogeneous equation by $x^2$ to obtain $g(x) = x\ln x$!`,
            solutionTex: String.raw`Normalized ODE: $y'' - \frac{2}{x}y' + \frac{2}{x^2}y = x\ln x$, so $g(x) = x\ln x$.
Wronskian: $W(x, x^2) = x(2x) - 1(x^2) = x^2$.
$$u_1'(x) = -\dfrac{x^2(x\ln x)}{x^2} = -x\ln x \implies u_1 = -\dfrac{x^2}{2}\ln x + \dfrac{x^2}{4},$$
$$u_2'(x) = \dfrac{x(x\ln x)}{x^2} = \ln x \implies u_2 = x\ln x - x.$$
Combining $y_p = x u_1 + x^2 u_2 = \dfrac{x^3}{2}\ln x - \dfrac{3}{4}x^3$.`,
          },
          {
            id: 'prob-9-3-3',
            number: '9.3.3',
            title: String.raw`Steady-State Forced Damped Amplitude`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the steady-state particular solution $y_p(t)$ of $y'' + 2y' + 5y = 10\cos t$ and express it in phase-shifted form $A\cos(t - \delta)$.`,
            solutionTex: String.raw`Using complex ansatz $y_p = \operatorname{Re}(X e^{it})$:
$$(-1 + 2i + 5)X = 10 \implies (4 + 2i)X = 10 \implies X = \dfrac{10(4 - 2i)}{20} = 2 - i.$$
Here $|X| = \sqrt{2^2 + (-1)^2} = \sqrt{5}$ and $\arg(X) = -\arctan(1/2)$, so $\delta = \arctan(1/2) \approx 26.6^\circ$:
$$y_p(t) = 2\cos t + \sin t = \sqrt{5}\cos\bigl(t - \arctan(1/2)\bigr).$$`,
          },
          {
            id: 'prob-9-3-4',
            number: '9.3.4',
            title: String.raw`Lorentz Oscillator Absorption & Dispersion Linewidth`,
            difficulty: 'Derivation',
            promptTex: String.raw`In the Lorentz model of molecular spectroscopy, a bound charge satisfies $x'' + \gamma x' + \omega_0^2 x = \frac{q E_0}{m}\cos(\omega t)$. Near resonance ($\omega \approx \omega_0$, with $\gamma \ll \omega_0$), approximate $\omega_0^2 - \omega^2 \approx 2\omega_0(\omega_0 - \omega)$ to show that the **in-phase dispersion** amplitude $\operatorname{Re} X$ and **out-of-phase absorption** power $\propto \omega\operatorname{Im}(-X)$ trace Lorentzian dispersion and absorption profiles with FWHM $= \gamma$.`,
            solutionTex: String.raw`Writing $X(\omega) = \dfrac{q E_0/m}{(\omega_0^2 - \omega^2) + i\gamma\omega} \approx \dfrac{q E_0/(2m\omega_0)}{(\omega_0 - \omega) + i(\gamma/2)}$:
- Real (refractive dispersion) part: $\operatorname{Re} X \approx \dfrac{q E_0}{2m\omega_0}\dfrac{\omega_0 - \omega}{(\omega_0 - \omega)^2 + (\gamma/2)^2}$.
- Negative imaginary (absorptive dissipation) part: $-\operatorname{Im} X \approx \dfrac{q E_0}{2m\omega_0}\dfrac{\gamma/2}{(\omega_0 - \omega)^2 + (\gamma/2)^2}$, peaking at $\omega = \omega_0$ and dropping to half-peak at $|\omega - \omega_0| = \gamma/2$, giving FWHM $= \gamma$ (matching the FT-NMR Lorentzian in Section 8.4!).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Variation of Parameters',
            formulaTex: String.raw`\displaystyle y_p = -y_1\int\dfrac{y_2 g}{W}\,dx + y_2\int\dfrac{y_1 g}{W}\,dx \qquad \bigl(W = y_1 y_2' - y_1' y_2\bigr)`,
            conditionNote: String.raw`Requires $y'' + p(x)y' + q(x)y = g(x)$ normalized (coefficient $1$ on $y''$)`,
          },
          {
            name: 'Driven Damped Steady Response',
            formulaTex: String.raw`\displaystyle A(\omega) = \dfrac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\zeta\omega_0\omega)^2}}, \qquad \tan\delta = \dfrac{2\zeta\omega_0\omega}{\omega_0^2 - \omega^2}`,
            conditionNote: String.raw`Resonance peak $Q \approx 1/(2\zeta)$ when damping $\zeta \ll 1$`,
          },
          {
            name: 'Resonance Modification Rule',
            formulaTex: String.raw`\displaystyle y_p^{\text{trial}} \longrightarrow x^s\,y_p^{\text{trial}}`,
            conditionNote: String.raw`$s$ is the multiplicity of the forcing exponent as a characteristic root`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to normalize the leading coefficient of $y''$ to $1$ before substituting $g(x)$ into Variation of Parameters (missing division by $a(x)$ scales $y_p$ wrong!).`,
          String.raw`Ignoring overlap between $g(x)$ and $y_h(x)$ in Undetermined Coefficients, which collapses the left-hand side to $0 = g(x)$.`,
          String.raw`Evaluating only the particular solution $y_p$ and ignoring $y_h$ when matching initial conditions $y(0), y'(0)$.`,
        ],
      },
      {
        id: '9-4',
        chapterNumber: 9,
        sectionCode: '9.4',
        title: 'Laplace Transforms, Step and Impulse Forcing, and Transfer Functions',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-2', '9-3', '4-3', '8-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Solving multi-step reaction networks A -> B -> C algebraically in Laplace s-space without guessing particular forms.',
          },
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Instrument impulse-response transfer functions H(s) and exponential relaxation time constants.',
          },
        ],
        learningObjectives: [
          String.raw`Compute Laplace transforms $\mathcal{L}\{f\}(s) = \int_0^\infty f(t)e^{-st}\,dt$ and invert rational functions via partial fractions and completing the square.`,
          String.raw`Apply the derivative laws $\mathcal{L}\{y'\} = sY(s) - y(0)$ and $\mathcal{L}\{y''\} = s^2 Y(s) - sy(0) - y'(0)$ to turn initial-value ODEs directly into algebra.`,
          String.raw`Use the $s$-shifting theorem ($e^{at}f(t)$), time-shifting Heaviside step theorem ($u_c(t)f(t-c)$), and Dirac delta transform $\mathcal{L}\{\delta(t - c)\} = e^{-cs}$ for piecewise and pulsed forcing.`,
          String.raw`Apply the Laplace Convolution Theorem $\mathcal{L}\{f * g\} = F(s)G(s)$ to interpret transfer functions $H(s) = Y(s)/G(s)$ and $s$-plane pole stability.`,
        ],
        overviewTex: String.raw`In Chapter 8, the Fourier transform converted differentiation on $(-\infty, \infty)$ into multiplication by $i\omega$, yet required signals to decay at infinity. For causal physical processes starting at $t = 0$ with explicit initial values $y(0), y'(0)$ (and even exponentially growing instabilities or discontinuous step/impulse switches), the **Laplace transform** multiplies by $e^{-st}$ on $[0, \infty)$ instead.

Its killer advantage is three-fold: initial conditions bake **automatically** into the algebraic $s$-domain equation, **discontinuous Heaviside steps and Dirac delta kicks** become smooth exponentials $e^{-cs}$, and the **poles** of $Y(s)$ in the complex $s$-plane immediately expose whether a system relaxes smoothly, rings, or blows up.`,
        lectureBlocks: [
          {
            id: '9-4-def-derivatives',
            heading: 'Definition, Core Pairs, and Derivative Initial-Value Rules',
            bodyTex: String.raw`For any piecewise continuous function $f(t)$ of exponential order ($|f(t)| \le M e^{\sigma_0 t}$ for $t \ge 0$), the **Laplace Transform** is defined for $\operatorname{Re} s > \sigma_0$ by:
$$F(s) = \mathcal{L}\{f\}(s) = \int_{0}^{\infty} f(t)\,e^{-st}\,dt.$$
Integrating by parts establishes the hallmark differentiation rules (valid when $f, f'$ are continuous):
\begin{align*}
\mathcal{L}\{y'(t)\} &= s Y(s) - y(0), \\
\mathcal{L}\{y''(t)\} &= s^2 Y(s) - s\,y(0) - y'(0), \\
\mathcal{L}\{y^{(n)}(t)\} &= s^n Y(s) - \sum_{k=0}^{n-1} s^{n-1-k}\,y^{(k)}(0).
\end{align*}
Core transform pairs computed directly from the integral:
$$\mathcal{L}\{t^n\} = \dfrac{n!}{s^{n+1}}, \qquad \mathcal{L}\{e^{at}\} = \dfrac{1}{s - a}, \qquad \mathcal{L}\{\cos(\omega t)\} = \dfrac{s}{s^2 + \omega^2}, \qquad \mathcal{L}\{\sin(\omega t)\} = \dfrac{\omega}{s^2 + \omega^2}.$$`,
          },
          {
            id: '9-4-shifting-step-delta',
            heading: 'Shifting Theorems, Heaviside Steps, and Dirac Delta Impulses',
            bodyTex: String.raw`Two dual shifting theorems handle damped oscillations and delayed switches effortlessly:
\begin{enumerate}
  \item \textbf{First Shifting Theorem ($s$-Shift / Exponential Damping):}
  $$\mathcal{L}\bigl\{e^{at}f(t)\bigr\}(s) = F(s - a) \implies \mathcal{L}\bigl\{e^{at}\cos(\omega t)\bigr\} = \dfrac{s - a}{(s - a)^2 + \omega^2}.$$
  \item \textbf{Second Shifting Theorem (Time Delay with Heaviside Step $u_c(t) = u(t - c)$, $c \ge 0$):}
  $$\mathcal{L}\bigl\{u_c(t)\,f(t - c)\bigr\}(s) = e^{-c s} F(s), \qquad \text{or equivalently } \mathcal{L}\bigl\{u_c(t)\,g(t)\bigr\} = e^{-cs}\mathcal{L}\bigl\{g(t + c)\bigr\}.$$
  \item \textbf{Dirac Delta Impulse ($c \ge 0$):} Using the sifting property at $t = c$:
  $$\mathcal{L}\bigl\{\delta(t - c)\bigr\}(s) = e^{-cs} \qquad (\text{for } c = 0^+, \; \mathcal{L}\{\delta(t)\} = 1).$$
\end{enumerate}
Notice the physical meaning of $\delta(t - c)$ in $y'' + b y' + k y = P_0\delta(t - c)$: integrating across $[c^-, c^+]$ preserves continuity of $y(c)$ while imparting an instantaneous velocity jump $y'(c^+) - y'(c^-) = P_0$!`,
          },
          {
            id: '9-4-convolution-poles',
            heading: 'Causal Convolution, Transfer Functions, and Pole Stability',
            bodyTex: String.raw`For causal functions ($t \ge 0$), the **Laplace convolution** is $(f * g)(t) = \int_0^t f(\tau)g(t - \tau)\,d\tau$, obeying the **Laplace Convolution Theorem**:
$$\mathcal{L}\{f * g\}(s) = F(s)\,G(s), \qquad \text{and } \mathcal{L}\left\{\int_0^t f(\tau)\,d\tau\right\} = \dfrac{F(s)}{s}.$$
For a linear ODE $a y'' + b y' + c y = g(t)$ starting from rest ($y(0)=y'(0)=0$), $Y(s) = H(s)G(s)$, where the **transfer function** $H(s) = \dfrac{1}{a s^2 + b s + c}$ inverts to the **unit-impulse response** $h(t) = \mathcal{L}^{-1}\{H(s)\}$, so the general forced response is simply $y(t) = (h * g)(t)$.
Because every pole $s_k = \sigma_k + i\omega_k$ of $H(s)$ contributes a mode $e^{\sigma_k t}e^{i\omega_k t}$, the system is **asymptotically stable if and only if all poles lie strictly in the left-half plane ($\operatorname{Re} s_k < 0$)**.`,
          },
        ],
        visualId: 'ode-laplace-poles',
        workedExamples: [
          {
            id: 'ex-9-4-1',
            number: 'Example 9.4.1',
            title: String.raw`Solving a Damped IVP with Completing the Square`,
            promptTex: String.raw`Use Laplace transforms to solve $y'' + 4y' + 13y = 13$, $y(0) = 0$, $y'(0) = 6$.`,
            solutionTex: String.raw`\textbf{Step 1: Transform the ODE.}
$$\bigl[s^2 Y(s) - s(0) - 6\bigr] + 4\bigl[s Y(s) - 0\bigr] + 13 Y(s) = \dfrac{13}{s}.$$
Combining terms:
$$(s^2 + 4s + 13)Y(s) = 6 + \dfrac{13}{s} = \dfrac{6s + 13}{s} \implies Y(s) = \dfrac{6s + 13}{s(s^2 + 4s + 13)}.$$

\textbf{Step 2: Partial fractions and completing the square.}
Write $\dfrac{6s + 13}{s(s^2 + 4s + 13)} = \dfrac{A}{s} + \dfrac{Bs + C}{s^2 + 4s + 13}$.
Setting $s = 0$: $A = \dfrac{13}{13} = 1$. Matching numerators: $6s + 13 = (s^2 + 4s + 13) + (Bs + C)s \implies B = -1, \; C = 2$:
$$Y(s) = \dfrac{1}{s} - \dfrac{s - 2}{(s + 2)^2 + 3^2} = \dfrac{1}{s} - \dfrac{s + 2}{(s + 2)^2 + 3^2} + \dfrac{4}{3}\cdot\dfrac{3}{(s + 2)^2 + 3^2}.$$

\textbf{Step 3: Invert term by term using the first shifting theorem.}
$$y(t) = 1 - e^{-2t}\cos(3t) + \dfrac{4}{3}e^{-2t}\sin(3t).$$`,
          },
          {
            id: 'ex-9-4-2',
            number: 'Example 9.4.2',
            title: String.raw`Piecewise Step & Impulse Forcing in a Relaxing Oscillator`,
            promptTex: String.raw`Solve $y'' + y = u_0(t) - u_\pi(t) + 2\delta(t - 2\pi)$ with $y(0) = 0$, $y'(0) = 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Transform the piecewise and delta RHS.}
$$(s^2 + 1)Y(s) = \dfrac{1}{s} - \dfrac{e^{-\pi s}}{s} + 2e^{-2\pi s} \implies Y(s) = \dfrac{1 - e^{-\pi s}}{s(s^2 + 1)} + \dfrac{2e^{-2\pi s}}{s^2 + 1}.$$

\textbf{Step 2: Invert using partial fractions $\frac{1}{s(s^2+1)} = \frac{1}{s} - \frac{s}{s^2+1}$ and the second shifting theorem.}
- $\mathcal{L}^{-1}\!\left\{\dfrac{1}{s(s^2+1)}\right\} = 1 - \cos t$.
- $\mathcal{L}^{-1}\!\left\{\dfrac{e^{-\pi s}}{s(s^2+1)}\right\} = u_\pi(t)\bigl[1 - \cos(t - \pi)\bigr] = u_\pi(t)(1 + \cos t)$.
- $\mathcal{L}^{-1}\!\left\{\dfrac{2e^{-2\pi s}}{s^2+1}\right\} = 2\,u_{2\pi}(t)\sin(t - 2\pi) = 2\,u_{2\pi}(t)\sin t$.

\textbf{Step 3: Write piecewise explicitly.}
$$y(t) = \begin{cases} 1 - \cos t, & 0 \le t < \pi, \\ -2\cos t, & \pi \le t < 2\pi, \\ -2\cos t + 2\sin t, & t \ge 2\pi. \end{cases}$$
Notice at $t = 2\pi$, $y$ stays continuous ($-2$) while the Dirac impulse kicks the velocity $y'$ up by $+2$!`,
          },
          {
            id: 'ex-9-4-3',
            number: 'Example 9.4.3',
            title: String.raw`Solving Consecutive Kinetics $A \to B \to C$ Algebraically in $s$-Space`,
            promptTex: String.raw`Given $[A]'(t) = -k_1[A]$ and $[B]'(t) = k_1[A] - k_2[B]$ with $[A](0) = A_0$ and $[B](0) = 0$ ($k_1 \neq k_2$), find $[B](t)$ directly via Laplace transforms.`,
            solutionTex: String.raw`Transform both first-order equations simultaneously:
$$s\tilde{A}(s) - A_0 = -k_1\tilde{A}(s) \implies \tilde{A}(s) = \dfrac{A_0}{s + k_1},$$
$$s\tilde{B}(s) - 0 = k_1\tilde{A}(s) - k_2\tilde{B}(s) \implies \tilde{B}(s) = \dfrac{k_1 A_0}{(s + k_1)(s + k_2)}.$$
Decomposing into partial fractions (or applying the convolution $(u(t)k_1 A_0 e^{-k_1 t}) * e^{-k_2 t}$):
$$\tilde{B}(s) = \dfrac{k_1 A_0}{k_2 - k_1}\left(\dfrac{1}{s + k_1} - \dfrac{1}{s + k_2}\right) \implies [B](t) = \dfrac{k_1 A_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr),$$
recovering the exact Bateman solution from Section 9.1 in three algebraic lines!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-4-1',
            number: '9.4.1',
            title: String.raw`Direct Integral & Differentiation of Transform`,
            difficulty: 'Foundational',
            promptTex: String.raw`Using $\mathcal{L}\{t f(t)\} = -\dfrac{dF}{ds}$, compute $\mathcal{L}\{t\sin(\omega t)\}$ and $\mathcal{L}\{t^2 e^{-at}\}$.`,
            hintTex: String.raw`Differentiate $\dfrac{\omega}{s^2 + \omega^2}$ once with respect to $s$, and $\dfrac{1}{s+a}$ twice.`,
            solutionTex: String.raw`\textbf{(a)} $\mathcal{L}\{t\sin(\omega t)\} = -\dfrac{d}{ds}\left(\dfrac{\omega}{s^2 + \omega^2}\right) = \dfrac{2\omega s}{(s^2 + \omega^2)^2}$.
\textbf{(b)} $\mathcal{L}\{t^2 e^{-at}\} = (-1)^2\dfrac{d^2}{ds^2}\left(\dfrac{1}{s+a}\right) = \dfrac{2}{(s+a)^3}$ (matching $s$-shifting of $\mathcal{L}\{t^2\} = 2/s^3$).`,
          },
          {
            id: 'prob-9-4-2',
            number: '9.4.2',
            title: String.raw`Inverting a Rational Function via Shifting`,
            difficulty: 'Standard',
            promptTex: String.raw`Find $\mathcal{L}^{-1}\!\left\{\dfrac{2s + 5}{s^2 + 6s + 13} + \dfrac{e^{-3s}}{(s - 1)^3}\right\}$.`,
            solutionTex: String.raw`Complete the square: $s^2 + 6s + 13 = (s + 3)^2 + 2^2$, and write $2s + 5 = 2(s + 3) - 1$:
$$\dfrac{2s + 5}{s^2 + 6s + 13} = 2\dfrac{s + 3}{(s + 3)^2 + 2^2} - \dfrac{1}{2}\cdot\dfrac{2}{(s + 3)^2 + 2^2} \xrightarrow{\mathcal{L}^{-1}} e^{-3t}\left(2\cos 2t - \dfrac{1}{2}\sin 2t\right).$$
For the second term, $\mathcal{L}^{-1}\{(s - 1)^{-3}\} = \frac{1}{2}t^2 e^t$, so by the second shifting theorem:
$$f(t) = e^{-3t}\left(2\cos 2t - \dfrac{1}{2}\sin 2t\right) + \dfrac{1}{2}u_3(t)(t - 3)^2 e^{t - 3}.$$`,
          },
          {
            id: 'prob-9-4-3',
            number: '9.4.3',
            title: String.raw`Solving an Integro-Differential Equation via Convolution`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve the causal Volterra integro-differential equation $y'(t) + 4\int_0^t y(\tau)\,d\tau = e^{-2t}$ with $y(0) = 1$.`,
            hintTex: String.raw`Notice $\int_0^t y(\tau)\,d\tau = (1 * y)(t)$ transforms cleanly to $\dfrac{Y(s)}{s}$.`,
            solutionTex: String.raw`Taking the Laplace transform of every term:
$$\bigl[s Y(s) - 1\bigr] + \dfrac{4}{s}Y(s) = \dfrac{1}{s + 2} \implies \dfrac{s^2 + 4}{s}Y(s) = 1 + \dfrac{1}{s+2} = \dfrac{s + 3}{s + 2}.$$
Hence:
$$Y(s) = \dfrac{s(s + 3)}{(s + 2)(s^2 + 4)} = \dfrac{A}{s + 2} + \dfrac{Bs + C}{s^2 + 4}.$$
Setting $s = -2$: $A = \dfrac{-2(1)}{8} = -\dfrac{1}{4}$. Matching $s^2$: $A + B = 1 \implies B = \dfrac{5}{4}$. Matching constant term: $4A + 2C = 0 \implies C = \dfrac{1}{2}$:
$$Y(s) = -\dfrac{1/4}{s + 2} + \dfrac{5}{4}\dfrac{s}{s^2 + 4} + \dfrac{1}{4}\dfrac{2}{s^2 + 4} \implies y(t) = -\dfrac{1}{4}e^{-2t} + \dfrac{5}{4}\cos(2t) + \dfrac{1}{4}\sin(2t).$$`,
          },
          {
            id: 'prob-9-4-4',
            number: '9.4.4',
            title: String.raw`Transfer Function Impulse Response & Inverse`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the Convolution Theorem, invert $Y(s) = \dfrac{1}{s(s^2 + \omega^2)}$ and $G(s) = \dfrac{s}{(s^2 + 1)^2}$ without partial fractions.`,
            solutionTex: String.raw`\textbf{(a)} Factor $Y(s) = \dfrac{1}{s}\cdot\dfrac{1}{s^2 + \omega^2} = \mathcal{L}\{1\}\,\mathcal{L}\!\left\{\dfrac{\sin\omega t}{\omega}\right\}$:
$$y(t) = \int_0^t 1\cdot\dfrac{\sin(\omega\tau)}{\omega}\,d\tau = \dfrac{1 - \cos(\omega t)}{\omega^2}.$$
\textbf{(b)} Factor $G(s) = \dfrac{s}{s^2 + 1}\cdot\dfrac{1}{s^2 + 1} = \mathcal{L}\{\cos t\}\,\mathcal{L}\{\sin t\}$:
$$g(t) = \int_0^t \cos(t - \tau)\sin\tau\,d\tau = \dfrac{1}{2}\int_0^t \bigl[\sin t + \sin(2\tau - t)\bigr]\,d\tau = \dfrac{1}{2}t\sin t.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Laplace Derivative Rules',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2 Y - s\,y(0) - y'(0)`,
            conditionNote: String.raw`Initial conditions at $t = 0$ enter directly in $s$-space`,
          },
          {
            name: 'First & Second Shifting Theorems',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{e^{at}f(t)\} = F(s - a), \qquad \mathcal{L}\{u_c(t)f(t - c)\} = e^{-cs}F(s)`,
            conditionNote: String.raw`Here $c \ge 0$ and $u_c(t) = 1$ for $t \ge c$, $0$ for $t < c$`,
          },
          {
            name: 'Dirac Impulse & Causal Convolution',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{\delta(t - c)\} = e^{-cs}, \qquad \mathcal{L}\!\left\{\int_0^t f(\tau)g(t-\tau)\,d\tau\right\} = F(s)G(s)`,
            conditionNote: String.raw`All poles of $H(s)$ in $\operatorname{Re} s < 0 \iff$ asymptotic stability`,
          },
        ],
        commonMistakes: [
          String.raw`Inverting $e^{-cs}F(s)$ as $u_c(t)f(t)$ instead of shifting $f$ to $u_c(t)\,f(t - c)$!`,
          String.raw`Evaluating $\mathcal{L}\{u_c(t)g(t)\}$ directly as $e^{-cs}G(s)$ when $g(t)$ is not already written in terms of $(t - c)$ (you must write $g(t) = f(t - c)$ by shifting $f(\tau) = g(\tau + c)$!).`,
          String.raw`Forgetting initial conditions $y(0), y'(0)$ inside $\mathcal{L}\{y'\}, \mathcal{L}\{y''\}$, or mis-splitting $\dfrac{s}{s^2 + \omega^2}$ ($\cos\omega t$) versus $\dfrac{\omega}{s^2 + \omega^2}$ ($\sin\omega t$).`,
        ],
      },
      {
        id: '9-5',
        chapterNumber: 9,
        sectionCode: '9.5',
        title: 'Linear ODE Systems, Matrix Exponentials, and Phase-Plane Stability',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['9-2', '3-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Coupled reversible reactions A <-> B <-> C diagonalized into chemical relaxation eigenmodes with lifetimes tau_k = -1/lambda_k.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Jacobian linearization around chemical/thermal steady states to diagnose stable sinks vs. oscillatory instabilities.',
          },
        ],
        learningObjectives: [
          String.raw`Convert higher-order linear ODEs and coupled chemical rate networks into first-order matrix systems $\mathbf{x}'(t) = A\mathbf{x}(t) + \mathbf{g}(t)$.`,
          String.raw`Solve $\mathbf{x}' = A\mathbf{x}$ across distinct real eigenvalues, complex conjugate pairs ($\alpha \pm i\beta$), and repeated defective eigenvalues using generalized eigenvectors.`,
          String.raw`Construct the fundamental matrix $\Phi(t)$ and matrix exponential $e^{At} = \Phi(t)\Phi^{-1}(0)$ to solve both IVPs and nonhomogeneous systems via variation of parameters.`,
          String.raw`Classify 2D equilibrium stability (nodes, saddles, spirals, centers) via the trace–determinant ($\tau$–$\Delta$) diagram and linearize nonlinear systems at fixed points via the Jacobian matrix.`,
        ],
        overviewTex: String.raw`In chemical kinetics, coupled heat exchangers, and normal-mode molecular vibrations, variables rarely evolve alone: the concentration of species $A$ feeds $B$, which equilibrates back to $A$ or proceeds to $C$. Writing coupled equations as a single matrix differential equation $\mathbf{x}' = A\mathbf{x}$ turns linear systems into an **eigenvalue problem** from Section 3.4!

Even better, the $2 \times 2$ **trace–determinant ($\tau$–$\Delta$) classification** and **Jacobian linearization** let us sketch phase portraits and predict equilibrium stability (or sustained chemical oscillations) directly from the eigenvalues of $A$ without solving every trajectory explicitly.`,
        lectureBlocks: [
          {
            id: '9-5-eigen-method',
            heading: 'Eigenvalue–Eigenvector Solutions and Generalized Eigenvectors',
            bodyTex: String.raw`Any $n$-th order scalar ODE $y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0 y = g(t)$ converts immediately into a first-order system by setting $x_1 = y$, $x_2 = y'$, $\dots$, $x_n = y^{(n-1)}$. For a constant-matrix homogeneous system $\mathbf{x}' = A\mathbf{x}$ ($n \times n$):
\begin{enumerate}
  \item \textbf{Distinct Real Eigenvalues ($A\mathbf{v}_k = \lambda_k\mathbf{v}_k$):}
  $$\mathbf{x}(t) = \sum_{k=1}^{n} c_k\,e^{\lambda_k t}\mathbf{v}_k.$$
  \item \textbf{Complex Conjugate Pair ($\lambda = \alpha \pm i\beta$, $\mathbf{v} = \mathbf{a} \pm i\mathbf{b}$):} Taking real and imaginary parts of $e^{(\alpha + i\beta)t}(\mathbf{a} + i\mathbf{b})$ gives two real independent solutions:
  $$\mathbf{x}_1(t) = e^{\alpha t}\bigl(\mathbf{a}\cos\beta t - \mathbf{b}\sin\beta t\bigr), \qquad \mathbf{x}_2(t) = e^{\alpha t}\bigl(\mathbf{a}\sin\beta t + \mathbf{b}\cos\beta t\bigr).$$
  \item \textbf{Defective Repeated Eigenvalue ($\lambda$ of algebraic multiplicity $2$, geometric multiplicity $1$):} Find eigenvector $(A - \lambda I)\mathbf{v} = \mathbf{0}$ and a **generalized eigenvector** $(A - \lambda I)\mathbf{w} = \mathbf{v}$! Then:
  $$\mathbf{x}_1(t) = e^{\lambda t}\mathbf{v}, \qquad \mathbf{x}_2(t) = e^{\lambda t}\bigl(t\mathbf{v} + \mathbf{w}\bigr).$$
\end{enumerate}`,
          },
          {
            id: '9-5-matrix-exponential',
            heading: 'Fundamental Matrix, Matrix Exponential $e^{At}$, and Forced Systems',
            bodyTex: String.raw`Placing $n$ linearly independent solution vectors into the columns of $\Phi(t) = \bigl[\mathbf{x}_1(t) \mid \dots \mid \mathbf{x}_n(t)\bigr]$ forms a **fundamental matrix** satisfying $\Phi'(t) = A\Phi(t)$ and $\det\Phi(t) \neq 0$. The canonical normalized fundamental matrix that equals $I$ at $t = 0$ is the **matrix exponential**:
$$e^{At} \equiv \sum_{k=0}^{\infty}\dfrac{(At)^k}{k!} = \Phi(t)\,\Phi(0)^{-1} \qquad \bigl(\text{solving } \mathbf{x}' = A\mathbf{x}, \; \mathbf{x}(0) = \mathbf{x}_0 \text{ via } \mathbf{x}(t) = e^{At}\mathbf{x}_0\bigr).$$
Moreover, $e^{At}$ solves **nonhomogeneous** systems $\mathbf{x}' = A\mathbf{x} + \mathbf{g}(t)$ by exact Variation of Parameters ($\mathbf{x} = \Phi(t)\mathbf{u}(t)$):
$$\mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_{0}^{t} e^{A(t - \tau)}\,\mathbf{g}(\tau)\,d\tau.$$
Notice how $e^{A(t-\tau)}$ acts as the exact **matrix Green's kernel** (propagator) generalizing $e^{a(t-\tau)}$ from Section 9.1!`,
          },
          {
            id: '9-5-phase-plane-jacobian',
            heading: 'Trace–Determinant Phase Plane and Nonlinear Jacobian Linearization',
            bodyTex: String.raw`For any $2 \times 2$ real matrix $A$ with trace $\tau = \operatorname{tr} A = \lambda_1 + \lambda_2$ and determinant $\Delta = \det A = \lambda_1\lambda_2$, the characteristic polynomial is $\lambda^2 - \tau\lambda + \Delta = 0$, classifying the origin instantaneously:
\begin{itemize}
  \item $\Delta < 0$: **Saddle Point** ($\lambda_1 > 0 > \lambda_2$, always unstable).
  \item $\Delta > 0$ and $\tau^2 - 4\Delta \ge 0$: **Node** ($\tau < 0$ asymptotically stable sink; $\tau > 0$ unstable source).
  \item $\Delta > 0$ and $\tau^2 - 4\Delta < 0$: **Spiral** ($\tau < 0$ stable spiral sink; $\tau > 0$ unstable spiral source), or **Center** if $\tau = 0$.
\end{itemize}
For a **nonlinear** autonomous system $\mathbf{x}' = \mathbf{F}(\mathbf{x})$ (such as enzyme kinetics, Lotka–Volterra oscillators, or Belousov–Zhabotinsky reactions), equilibrium points $\mathbf{x}_*$ satisfy $\mathbf{F}(\mathbf{x}_*) = \mathbf{0}$. Near $\mathbf{x}_*$, $\delta\mathbf{x}' \approx J(\mathbf{x}_*)\delta\mathbf{x}$ is governed by the **Jacobian matrix** $J_{ij} = \partial F_i / \partial x_j$ (Hartman–Grobman Theorem: all hyperbolic fixed points with $\operatorname{Re}\lambda_k \neq 0$ match the phase portrait of their Jacobian locally!).`,
          },
        ],
        visualId: 'ode-systems-phase-plane',
        workedExamples: [
          {
            id: 'ex-9-5-1',
            number: 'Example 9.5.1',
            title: String.raw`Temperature-Jump Relaxation in Reversible Isomerization $A \rightleftharpoons B$`,
            promptTex: String.raw`Reversible reaction $A \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} B$ satisfies
$$\dfrac{d}{dt}\begin{pmatrix} [A] \\ [B] \end{pmatrix} = \begin{pmatrix} -k_1 & k_{-1} \\ k_1 & -k_{-1} \end{pmatrix}\begin{pmatrix} [A] \\ [B] \end{pmatrix}.$$
Find the eigenvalues and eigenvectors, compute $e^{At}$, and identify the chemical relaxation time $\tau_{\text{relax}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Trace, Determinant, and Eigenvalues.}
Here $\tau = -(k_1 + k_{-1})$ and $\Delta = k_1 k_{-1} - k_1 k_{-1} = 0$, so the characteristic polynomial is $\lambda^2 + (k_1 + k_{-1})\lambda = 0$:
$$\lambda_1 = 0, \qquad \lambda_2 = -(k_1 + k_{-1}).$$

\textbf{Step 2: Eigenvectors.}
- For $\lambda_1 = 0$: $(-k_1 v_1 + k_{-1} v_2 = 0) \implies \mathbf{v}_1 = \begin{pmatrix} k_{-1} \\ k_1 \end{pmatrix}$ (the **thermodynamic equilibrium** composition $[B]_{\text{eq}}/[A]_{\text{eq}} = k_1/k_{-1}$!).
- For $\lambda_2 = -(k_1 + k_{-1})$: $\bigl(A - \lambda_2 I\bigr) = \begin{pmatrix} k_{-1} & k_{-1} \\ k_1 & k_1 \end{pmatrix} \implies \mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ (stoichiometric exchange mode conserving $[A] + [B]$!).

\textbf{Step 3: Compute $e^{At} = \Phi(t)\Phi(0)^{-1}$ and relaxation time.}
With $\Phi(t) = \begin{pmatrix} k_{-1} & e^{-(k_1+k_{-1})t} \\ k_1 & -e^{-(k_1+k_{-1})t} \end{pmatrix}$ and $\Phi(0)^{-1} = \dfrac{1}{k_1 + k_{-1}}\begin{pmatrix} 1 & 1 \\ k_1 & -k_{-1} \end{pmatrix}$:
$$e^{At} = \dfrac{1}{k_1 + k_{-1}}\left[\begin{pmatrix} k_{-1} & k_{-1} \\ k_1 & k_1 \end{pmatrix} + e^{-(k_1 + k_{-1})t}\begin{pmatrix} k_1 & -k_{-1} \\ -k_1 & k_{-1} \end{pmatrix}\right].$$
Thus perturbations decay exponentially with characteristic relaxation time $\tau_{\text{relax}} = \dfrac{1}{k_1 + k_{-1}}$!`,
          },
          {
            id: 'ex-9-5-2',
            number: 'Example 9.5.2',
            title: String.raw`Complex Spiral System and Defective Generalized Eigenvector`,
            promptTex: String.raw`Solve $\mathbf{x}' = A\mathbf{x}$ for:
(a) $A = \begin{pmatrix} -1 & 2 \\ -2 & -1 \end{pmatrix}$ (complex eigenvalues);
(b) $B = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$ (defective repeated eigenvalue).`,
            solutionTex: String.raw`\textbf{Part (a): Complex spiral sink.}
$\tau = -2$, $\Delta = 1 + 4 = 5$, so $\lambda = -1 \pm 2i$. For $\lambda = -1 + 2i$:
$(A - \lambda I)\mathbf{v} = \begin{pmatrix} -2i & 2 \\ -2 & -2i \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v} = \begin{pmatrix} 1 \\ i \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix} + i\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.
Taking $\operatorname{Re}$ and $\operatorname{Im}$ of $e^{(-1 + 2i)t}\begin{pmatrix} 1 \\ i \end{pmatrix} = e^{-t}\begin{pmatrix} \cos 2t + i\sin 2t \\ -\sin 2t + i\cos 2t \end{pmatrix}$:
$$\mathbf{x}(t) = c_1 e^{-t}\begin{pmatrix} \cos 2t \\ -\sin 2t \end{pmatrix} + c_2 e^{-t}\begin{pmatrix} \sin 2t \\ \cos 2t \end{pmatrix}.$$

\textbf{Part (b): Defective repeated eigenvalue.}
$\tau = 4$, $\Delta = 4$, so $(\lambda - 2)^2 = 0 \implies \lambda = 2$.
Eigenvector: $(B - 2I)\mathbf{v} = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
Generalized eigenvector: $(B - 2I)\mathbf{w} = \mathbf{v} \implies w_1 + w_2 = 1$; choose $\mathbf{w} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$:
$$\mathbf{x}(t) = c_1 e^{2t}\begin{pmatrix} 1 \\ -1 \end{pmatrix} + c_2 e^{2t}\left[t\begin{pmatrix} 1 \\ -1 \end{pmatrix} + \begin{pmatrix} 1 \\ 0 \end{pmatrix}\right].$$`,
          },
          {
            id: 'ex-9-5-3',
            number: 'Example 9.5.3',
            title: String.raw`Jacobian Linearization of Nonlinear Competition / Autocatalysis`,
            promptTex: String.raw`Consider the dimensionless nonlinear reaction-competition system
$$x' = x(3 - x - 2y), \qquad y' = y(2 - x - y) \qquad (x, y \ge 0).$$
Find all equilibria and use the Jacobian $J(x_*, y_*)$ to classify the coexistence steady state.`,
            solutionTex: String.raw`\textbf{Step 1: Find all fixed points ($x' = 0, y' = 0$).}
Boundary equilibria are $(0, 0)$, $(3, 0)$, and $(0, 2)$. For coexistence ($x, y > 0$), solve $x + 2y = 3$ and $x + y = 2 \implies (x_*, y_*) = (1, 1)$.

\textbf{Step 2: Compute Jacobian at $(1, 1)$.}
$$J(x, y) = \begin{pmatrix} 3 - 2x - 2y & -2x \\ -y & 2 - x - 2y \end{pmatrix} \implies J(1, 1) = \begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}.$$

\textbf{Step 3: Classify via trace and determinant.}
$\tau = -2 < 0$, $\Delta = (-1)(-1) - (-2)(-1) = 1 - 2 = -1 < 0$.
Because $\Delta < 0$ (eigenvalues $\lambda = -1 \pm \sqrt{2}$ have opposite signs), the coexistence state $(1, 1)$ is an **unstable saddle point**: trajectories bifurcate toward either $(3, 0)$ or $(0, 2)$!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-5-1',
            number: '9.5.1',
            title: String.raw`Distinct Real Eigenvalues and Saddle Trajectories`,
            difficulty: 'Foundational',
            promptTex: String.raw`Solve $\mathbf{x}' = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}\mathbf{x}$ with $\mathbf{x}(0) = \begin{pmatrix} 4 \\ 0 \end{pmatrix}$, and identify the equilibrium type at the origin.`,
            hintTex: String.raw`Compute $\tau = 2$ and $\Delta = -3$; find $\mathbf{v}_1, \mathbf{v}_2$ for $\lambda = 3, -1$.`,
            solutionTex: String.raw`Characteristic equation $\lambda^2 - 2\lambda - 3 = (\lambda - 3)(\lambda + 1) = 0$.
Since $\Delta = -3 < 0$, the origin is a **saddle point**.
Eigenvectors: $\mathbf{v}_1 = (1, 1)^T$ ($\lambda = 3$) and $\mathbf{v}_2 = (1, -1)^T$ ($\lambda = -1$).
Matching $\mathbf{x}(0) = c_1(1, 1)^T + c_2(1, -1)^T = (4, 0)^T$ gives $c_1 = c_2 = 2$:
$$\mathbf{x}(t) = 2e^{3t}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + 2e^{-t}\begin{pmatrix} 1 \\ -1 \end{pmatrix}.$$`,
          },
          {
            id: 'prob-9-5-2',
            number: '9.5.2',
            title: String.raw`Matrix Exponential and Nonhomogeneous Variation of Parameters`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, compute $e^{At}$ directly from its power series (or eigenvalues), and use $\mathbf{x}(t) = \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau$ to solve $\mathbf{x}' = A\mathbf{x} + \begin{pmatrix} 0 \\ \sec t \end{pmatrix}$ with $\mathbf{x}(0) = \mathbf{0}$ ($-\pi/2 < t < \pi/2$).`,
            solutionTex: String.raw`Notice $A^2 = -I$, $A^3 = -A$, $A^4 = I$, so grouping even and odd powers in $\sum (At)^k/k!$ yields the 2D rotation matrix:
$$e^{At} = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix}.$$
Computing $e^{A(t - \tau)}\begin{pmatrix} 0 \\ \sec\tau \end{pmatrix} = \begin{pmatrix} \sin(t - \tau)\sec\tau \\ \cos(t - \tau)\sec\tau \end{pmatrix}$:
- First component $x_1(t) = \int_0^t (\sin t\cos\tau - \cos t\sin\tau)\sec\tau\,d\tau = t\sin t + \cos t\,\ln(\cos t)$, reproducing Example 9.3.2 for $y'' + y = \sec t$!`,
          },
          {
            id: 'prob-9-5-3',
            number: '9.5.3',
            title: String.raw`Diagonalizing Two Coupled Harmonic Oscillators (Normal Modes)`,
            difficulty: 'Standard',
            promptTex: String.raw`Two identical masses coupled by identical springs obey $\mathbf{x}'' = \begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}\mathbf{x}$ (writing $K\mathbf{x} = \mathbf{x}''$). Find the eigenvalues $\lambda = -\omega^2$ and normal-mode eigenvectors of $K$, and state the symmetric and antisymmetric vibrational frequencies.`,
            solutionTex: String.raw`For $K = \begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}$: $\tau = -4$, $\Delta = 3$, giving $(\lambda + 1)(\lambda + 3) = 0$.
- **Symmetric (in-phase) mode:** $\lambda_1 = -1 \implies \omega_1 = 1$, eigenvector $\mathbf{v}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.
- **Antisymmetric (out-of-phase) mode:** $\lambda_2 = -3 \implies \omega_2 = \sqrt{3}$, eigenvector $\mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
General oscillation: $\mathbf{x}(t) = \mathbf{v}_1(a_1\cos t + b_1\sin t) + \mathbf{v}_2(a_2\cos\sqrt{3}t + b_2\sin\sqrt{3}t)$.`,
          },
          {
            id: 'prob-9-5-4',
            number: '9.5.4',
            title: String.raw`Trace–Determinant Bifurcation Parameter Sweep`,
            difficulty: 'Derivation',
            promptTex: String.raw`Classify the equilibrium at the origin of $\mathbf{x}' = \begin{pmatrix} \alpha & 2 \\ -1 & -1 \end{pmatrix}\mathbf{x}$ across all real values $\alpha \in \mathbb{R}$, pinpointing the exact bifurcation thresholds where stability or oscillatory character changes.`,
            solutionTex: String.raw`Here $\tau = \alpha - 1$, $\Delta = -\alpha + 2 = 2 - \alpha$, and discriminant:
$$\tau^2 - 4\Delta = (\alpha - 1)^2 - 4(2 - \alpha) = \alpha^2 + 2\alpha - 7 = (\alpha + 1)^2 - 8.$$
Key thresholds ($\alpha = -1 \pm 2\sqrt{2} \approx -3.83, 1.83$, plus $\alpha = 1, 2$):
- $\alpha < -1 - 2\sqrt{2}$ ($\approx -3.83$): $\tau < 0, \Delta > 0, \tau^2 - 4\Delta > 0 \implies$ **Stable Node**.
- $-1 - 2\sqrt{2} < \alpha < 1$: $\tau < 0, \tau^2 - 4\Delta < 0 \implies$ **Stable Spiral Sink**.
- $\alpha = 1$: $\tau = 0, \Delta = 1 > 0 \implies$ **Neutrally Stable Center** (Hopf bifurcation point!).
- $1 < \alpha < -1 + 2\sqrt{2}$ ($\approx 1.83$): $\tau > 0, \tau^2 - 4\Delta < 0 \implies$ **Unstable Spiral Source**.
- $1.83 < \alpha < 2$: $\tau > 0, \Delta > 0, \tau^2 - 4\Delta > 0 \implies$ **Unstable Node** (with degenerate nodes at the boundaries $\alpha = -1 \pm 2\sqrt{2}$ where $\tau^2 = 4\Delta$).
- $\alpha = 2$: $\Delta = 0 \implies$ **Non-isolated line of equilibria**; for $\alpha > 2$, $\Delta < 0 \implies$ **Saddle Point**.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Matrix Exponential & Fundamental Matrix',
            formulaTex: String.raw`\displaystyle e^{At} = \Phi(t)\Phi(0)^{-1}, \qquad \mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau`,
            conditionNote: String.raw`Valid for any constant $n\times n$ matrix $A$ and continuous drive $\mathbf{g}(t)$`,
          },
          {
            name: 'Defective Repeated Eigenvalue Solution',
            formulaTex: String.raw`\displaystyle \mathbf{x}_1(t) = e^{\lambda t}\mathbf{v}, \quad \mathbf{x}_2(t) = e^{\lambda t}(t\mathbf{v} + \mathbf{w}) \qquad \bigl[(A - \lambda I)\mathbf{w} = \mathbf{v}\bigr]`,
            conditionNote: String.raw`Required when geometric multiplicity $< 2$ for a double eigenvalue $\lambda$`,
          },
          {
            name: '2D Trace–Determinant Classification',
            formulaTex: String.raw`\displaystyle \lambda^2 - \tau\lambda + \Delta = 0 \qquad (\tau = \operatorname{tr} A, \; \Delta = \det A)`,
            conditionNote: String.raw`$\Delta < 0$ saddle; $\Delta > 0$ node/spiral with stability iff $\tau < 0$ ($\tau=0$ center)`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $(A - \lambda I)\mathbf{w} = \mathbf{0}$ instead of $(A - \lambda I)\mathbf{w} = \mathbf{v}$ when solving for a generalized eigenvector (or picking $\mathbf{v}$ arbitrarily before checking compatibility with $\mathbf{w}$).`,
          String.raw`Computing $e^{At}$ simply by exponentiating every matrix entry individually ($e^{a_{ij} t}$ is ONLY valid when $A$ is diagonal!).`,
          String.raw`Forgetting that a nonlinear fixed point with $\tau = 0, \Delta > 0$ (non-hyperbolic center of the linearization $J$) can actually become a weak spiral when nonlinear terms are restored.`,
        ],
      },
      {
        id: '9-6',
        chapterNumber: 9,
        sectionCode: '9.6',
        title: 'Numerical ODE Integrators: Euler, Taylor, and Runge–Kutta Methods',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-1', '9-5', '1-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Time-marching nonlinear Michaelis–Menten, autocatalytic, and stiff radical-chain rate laws with RK4 and adaptive step control.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Numerical integration of anharmonic bond trajectories where closed-form elementary solutions do not exist.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish local truncation error (LTE) from global truncation error (GTE) and explain why Forward Euler is $O(h)$ globally despite $O(h^2)$ local Taylor error.`,
          String.raw`Derive second-order Runge–Kutta schemes (Heun's method and Midpoint method) by matching Taylor expansions without computing analytical partial derivatives of $f(t,y)$.`,
          String.raw`Execute the Classical Fourth-Order Runge–Kutta (RK4) four-stage algorithm on both scalar ODEs and coupled vector systems $\mathbf{y}' = \mathbf{f}(t,\mathbf{y})$.`,
          String.raw`Evaluate numerical stability regions on $y' = \lambda y$ ($z = h\lambda$), recognize chemical stiffness, and understand adaptive embedded RK45 error control.`,
        ],
        overviewTex: String.raw`Most realistic differential equations in chemistry and physics (such as Michaelis–Menten enzyme saturation, nonlinear oscillators, three-body molecular trajectories, or Belousov–Zhabotinsky chemical clocks) cannot be solved in closed elementary form. Instead, computational solvers march forward from $(t_0, y_0)$ on a discrete time grid $t_n = t_0 + nh$ by approximating the integral $y(t_{n+1}) - y(t_n) = \int_{t_n}^{t_{n+1}} f(t, y(t))\,dt$.

Rather than evaluating analytical total derivatives $y'' = f_t + f_y f$, **Runge–Kutta (RK) methods** probe the slope field at carefully weighted trial points inside each step $[t_n, t_n + h]$. In particular, **Classical RK4** achieves extraordinary **fourth-order global accuracy $O(h^4)$** (halving $h$ cuts the error by a factor of $16$!) using just four slope evaluations per step.`,
        lectureBlocks: [
          {
            id: '9-6-euler-truncation',
            heading: "Euler's Method, Taylor Series, and Local vs. Global Truncation Error",
            bodyTex: String.raw`Expanding the exact solution of $y'(t) = f(t, y(t))$ around $t_n$ with step size $h > 0$:
$$y(t_n + h) = y(t_n) + h\,f(t_n, y(t_n)) + \dfrac{h^2}{2}\,y''(\xi_n) = \underbrace{y_n + h\,f(t_n, y_n)}_{\text{Forward Euler } y_{n+1}} + O(h^2).$$
This defines two crucial error metrics:
\begin{itemize}
  \item \textbf{Local Truncation Error (LTE):} Error incurred in a \emph{single step} starting from exact data, $O(h^{p+1})$ for an order-$p$ method ($O(h^2)$ for Euler).
  \item \textbf{Global Truncation Error (GTE):} Accumulated error at final time $T = t_0 + N h$. Taking $N = (T - t_0)/h$ steps multiplies the per-step error roughly by $N \propto h^{-1}$, yielding **global order $O(h^p)$** ($O(h)$ for Euler).
\end{itemize}
Higher-order Taylor methods match $\frac{h^2}{2}(f_t + f_y f) + \cdots$ directly, which quickly becomes algebraically painful for nonlinear systems. Runge–Kutta methods reproduce the exact same Taylor accuracy using only evaluations of $f$ itself!`,
          },
          {
            id: '9-6-rk2-rk4',
            heading: 'Second-Order RK2 (Heun & Midpoint) and Classical RK4',
            bodyTex: String.raw`Evaluating $f$ at two points inside $[t_n, t_n + h]$ achieves **second-order global accuracy $O(h^2)$** (LTE $O(h^3)$):
\begin{itemize}
  \item \textbf{Heun's Method (Improved Euler / Trapezoidal RK2):}
  $$k_1 = f(t_n, y_n), \qquad k_2 = f(t_n + h, \, y_n + h k_1), \qquad y_{n+1} = y_n + \dfrac{h}{2}(k_1 + k_2).$$
  \item \textbf{Explicit Midpoint Method (RK2):}
  $$k_1 = f(t_n, y_n), \qquad k_2 = f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_1\right), \qquad y_{n+1} = y_n + h\,k_2.$$
\end{itemize}
Stepping up to four stages yields the workhorse **Classical Fourth-Order Runge–Kutta (RK4)** method ($O(h^4)$ global accuracy, LTE $O(h^5)$):
\begin{align*}
k_1 &= f(t_n, \, y_n), && \text{(initial slope)} \\
k_2 &= f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_1\right), && \text{(first midpoint slope)} \\
k_3 &= f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_2\right), && \text{(refined midpoint slope)} \\
k_4 &= f(t_n + h, \, y_n + h k_3), && \text{(endpoint predicted slope)} \\
y_{n+1} &= y_n + \dfrac{h}{6}\bigl(k_1 + 2k_2 + 2k_3 + k_4\bigr).
\end{align*}
Notice the weights $\left(\frac{1}{6}, \frac{2}{6}, \frac{2}{6}, \frac{1}{6}\right)$: whenever $f(t, y) = g(t)$ depends only on $t$, $k_2 = k_3$ and RK4 reduces identically to **Simpson's $1/3$ quadrature rule**!`,
          },
          {
            id: '9-6-systems-stability',
            heading: 'Vector RK4 for Systems, Adaptive Step Control, and Chemical Stiffness',
            bodyTex: String.raw`For any coupled first-order system $\mathbf{y}' = \mathbf{f}(t, \mathbf{y})$ (including second-order equations like $y'' = F(t, y, y')$ converted via $\mathbf{y} = (y, y')^T$), RK4 applies **componentwise as vectors** $\mathbf{k}_1, \mathbf{k}_2, \mathbf{k}_3, \mathbf{k}_4$: every stage vector $\mathbf{k}_j$ must be updated across **all state variables simultaneously** before evaluating $\mathbf{k}_{j+1}$!

Two practical pillars govern scientific ODE solvers:
\begin{enumerate}
  \item \textbf{Adaptive Embedded Pairs (RK45 / Dormand–Prince):} Modern ODE libraries (such as SciPy's Dormand–Prince RK45 solver) evaluate 6 stages (with FSAL reuse) to obtain both a 4th-order and 5th-order estimate, measuring local error $E = \|y^{(5)}_{n+1} - y^{(4)}_{n+1}\|$ and automatically adjusting $h_{\text{new}} = 0.9\,h(\text{tol}/E)^{1/5}$.
  \item \textbf{Absolute Stability & Stiffness:} Applying an explicit integrator to the linear test equation $y' = \lambda y$ ($\operatorname{Re}\lambda < 0$, $z = h\lambda$) yields $y_{n+1} = R(z)\,y_n$. Stability requires $|R(z)| \le 1$:
  \begin{itemize}
    \item Forward Euler: $R(z) = 1 + z \implies$ real negative stability limit $-2 \le h\lambda \le 0$.
    \item Classical RK4: $R(z) = 1 + z + \frac{z^2}{2} + \frac{z^3}{6} + \frac{z^4}{24} \implies$ real negative limit $-2.785 \lesssim h\lambda \le 0$.
  \end{itemize}
  In **stiff chemical kinetics** (where fast radical equilibration $k_{\text{fast}} \sim 10^8\text{ s}^{-1}$ coexists with slow product drift), explicit RK4 is forced to tiny steps $h \lesssim 2.78/k_{\text{fast}}$ long after the fast transient has vanished, motivating **A-stable implicit integrators** (such as Backward Euler $R(z) = (1 - z)^{-1}$ or implicit Runge–Kutta/BDF solvers).
\end{enumerate}`,
          },
        ],
        visualId: 'ode-runge-kutta',
        workedExamples: [
          {
            id: 'ex-9-6-1',
            number: 'Example 9.6.1',
            title: String.raw`Comparing Euler, Heun (RK2), and Classical RK4 on a Linear IVP`,
            promptTex: String.raw`For the initial-value problem $y' = t + y$, $y(0) = 1$, compute one step of size $h = 0.2$ using (a) Forward Euler, (b) Heun's RK2, and (c) Classical RK4, and compare against the exact value $y(0.2) = 2e^{0.2} - 1.2 \approx 1.2428055$.`,
            stepsNote: String.raw`Track how each stage improves the slope estimate across $[0, 0.2]$.`,
            solutionTex: String.raw`\textbf{(a) Forward Euler ($O(h)$):}
$$k_1 = f(0, 1) = 0 + 1 = 1 \implies y_1^{\text{Euler}} = 1 + 0.2(1) = 1.200000 \quad (\text{error } \approx 4.28 \times 10^{-2}).$$

\textbf{(b) Heun's Method (RK2, $O(h^2)$):}
$$k_1 = 1, \qquad k_2 = f(0.2, 1 + 0.2(1)) = 0.2 + 1.2 = 1.4,$$
$$y_1^{\text{Heun}} = 1 + \dfrac{0.2}{2}(1 + 1.4) = 1.240000 \quad (\text{error } \approx 2.81 \times 10^{-3}).$$

\textbf{(c) Classical RK4 ($O(h^4)$):}
\begin{align*}
k_1 &= f(0, \, 1) = 1, \\
k_2 &= f(0.1, \, 1 + 0.1(1)) = 0.1 + 1.1 = 1.2, \\
k_3 &= f(0.1, \, 1 + 0.1(1.2)) = 0.1 + 1.12 = 1.22, \\
k_4 &= f(0.2, \, 1 + 0.2(1.22)) = 0.2 + 1.244 = 1.444.
\end{align*}
Combining with the RK4 weights:
$$y_1^{\text{RK4}} = 1 + \dfrac{0.2}{6}\bigl(1 + 2(1.2) + 2(1.22) + 1.444\bigr) = 1 + \dfrac{0.2}{6}(7.284) = 1.242800.$$
Notice the RK4 error is only $5.5 \times 10^{-6}$, nearly $7800\times$ smaller than Forward Euler at the same step size $h = 0.2$!`,
          },
          {
            id: 'ex-9-6-2',
            number: 'Example 9.6.2',
            title: String.raw`Vector RK4 Step on a Harmonic Oscillator $y'' + y = 0$`,
            promptTex: String.raw`Convert the second-order oscillator $y'' + y = 0$, $y(0) = 1$, $y'(0) = 0$ into a first-order system $\mathbf{u}' = \mathbf{f}(\mathbf{u})$ with $\mathbf{u} = (y, v)^T$ and execute one RK4 step with $h = 0.5$.`,
            solutionTex: String.raw`\textbf{Step 1: Rewrite as a 2D vector system.}
Let $v = y'$, so $\mathbf{f}(y, v) = \begin{pmatrix} v \\ -y \end{pmatrix}$ and $\mathbf{u}_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

\textbf{Step 2: Evaluate all four vector stages simultaneously.}
\begin{align*}
\mathbf{k}_1 &= \mathbf{f}(1, 0) = \begin{pmatrix} 0 \\ -1 \end{pmatrix}, \\
\mathbf{k}_2 &= \mathbf{f}\bigl(1 + 0.25(0), \, 0 + 0.25(-1)\bigr) = \mathbf{f}(1, -0.25) = \begin{pmatrix} -0.25 \\ -1 \end{pmatrix}, \\
\mathbf{k}_3 &= \mathbf{f}\bigl(1 + 0.25(-0.25), \, 0 + 0.25(-1)\bigr) = \mathbf{f}(0.9375, -0.25) = \begin{pmatrix} -0.25 \\ -0.9375 \end{pmatrix}, \\
\mathbf{k}_4 &= \mathbf{f}\bigl(1 + 0.5(-0.25), \, 0 + 0.5(-0.9375)\bigr) = \mathbf{f}(0.875, -0.46875) = \begin{pmatrix} -0.46875 \\ -0.875 \end{pmatrix}.
\end{align*}

\textbf{Step 3: Combine stages.}
$$y_1 = 1 + \dfrac{0.5}{6}\bigl(0 + 2(-0.25) + 2(-0.25) - 0.46875\bigr) = 1 - \dfrac{1.46875}{12} \approx 0.877604,$$
$$v_1 = 0 + \dfrac{0.5}{6}\bigl(-1 + 2(-1) + 2(-0.9375) - 0.875\bigr) = -\dfrac{2.875}{6} \approx -0.479167.$$
Compare against exact $\cos(0.5) \approx 0.877583$ and $-\sin(0.5) \approx -0.479426$: even at $h = 0.5$, RK4 reproduces the 4th-degree Taylor polynomials of $\cos(0.5)$ and $-\sin(0.5)$ identically!`,
          },
          {
            id: 'ex-9-6-3',
            number: 'Example 9.6.3',
            title: String.raw`Deriving the RK2 Parameter Family & Stiff Stability Step Limit`,
            promptTex: String.raw`(a) Derive the algebraic conditions on $(w_1, w_2, \alpha, \beta)$ so that the two-stage scheme $y_{n+1} = y_n + h\bigl[w_1 f(t_n, y_n) + w_2 f(t_n + \alpha h, \, y_n + \beta h f(t_n, y_n))\bigr]$ has local truncation error $O(h^3)$.
(b) Find the maximum stable step size $h_{\max}$ for Forward Euler on the fast radical quenching mode $y' = -1000 y$, and compare with Backward Euler.`,
            solutionTex: String.raw`\textbf{Part (a): Taylor matching for RK2.}
Expanding the exact solution via the multivariable chain rule ($y'' = f_t + f_y f$):
$$y(t_n + h) = y_n + h f + \dfrac{h^2}{2}(f_t + f_y f) + O(h^3).$$
Expanding $k_2 = f(t_n + \alpha h, \, y_n + \beta h f) = f + \alpha h f_t + \beta h f f_y + O(h^2)$:
$$y_{n+1} = y_n + h(w_1 + w_2)f + h^2\bigl(w_2\alpha\,f_t + w_2\beta\,f_y f\bigr) + O(h^3).$$
Equating powers of $h$ and $h^2$ gives **three equations in four unknowns**:
$$w_1 + w_2 = 1, \qquad w_2\alpha = \dfrac{1}{2}, \qquad w_2\beta = \dfrac{1}{2} \implies \alpha = \beta, \quad w_2 = \dfrac{1}{2\alpha}, \quad w_1 = 1 - \dfrac{1}{2\alpha}.$$
Choosing $\alpha = 1$ yields Heun's method ($w_1 = w_2 = 1/2$); choosing $\alpha = 1/2$ yields Midpoint ($w_1 = 0, w_2 = 1$); choosing $\alpha = 2/3$ yields Ralston's minimum-error RK2!

\textbf{Part (b): Stiff stability limit.}
Forward Euler yields $y_{n+1} = (1 - 1000h)y_n$. Requiring $|1 - 1000h| \le 1$ forces $h_{\max} = \frac{2}{1000} = 0.002$. By contrast, implicit Backward Euler $y_{n+1} = y_n + h(-1000 y_{n+1}) \implies y_{n+1} = \dfrac{y_n}{1 + 1000h}$ satisfies $\left|\frac{1}{1 + 1000h}\right| < 1$ for **every** $h > 0$!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-6-1',
            number: '9.6.1',
            title: String.raw`Equal-Cost Comparison: Two Euler Steps vs. One Heun Step`,
            difficulty: 'Foundational',
            promptTex: String.raw`For $y' = 2t y$, $y(0) = 1$, approximate $y(0.4)$ using (a) two steps of Forward Euler with $h = 0.2$ and (b) one step of Heun's RK2 method with $h = 0.4$ (note both require exactly two evaluations of $f$!). Compare both with the exact value $y(0.4) = e^{0.16} \approx 1.173511$.`,
            hintTex: String.raw`Recall $k_1 = f(0, 1) = 0$ vanishes at $t = 0$.`,
            solutionTex: String.raw`\textbf{(a) Forward Euler ($h = 0.2$, 2 steps):}
- Step 1 ($t = 0 \to 0.2$): $y_1 = 1 + 0.2(2\cdot 0\cdot 1) = 1.000$.
- Step 2 ($t = 0.2 \to 0.4$): $y_2 = 1 + 0.2(2\cdot 0.2\cdot 1) = 1.080$ (error $\approx 0.0935$).

\textbf{(b) Heun's RK2 ($h = 0.4$, 1 step):}
$k_1 = 2(0)(1) = 0$, $k_2 = 2(0.4)\bigl(1 + 0.4(0)\bigr) = 0.8$:
$$y_{\text{Heun}}(0.4) = 1 + \dfrac{0.4}{2}(0 + 0.8) = 1.160 \quad (\text{error } \approx 0.0135),$$
roughly $7\times$ more accurate for the exact same computational work!`,
          },
          {
            id: 'prob-9-6-2',
            number: '9.6.2',
            title: String.raw`Classical RK4 on Second-Order Dimerization Kinetics`,
            difficulty: 'Standard',
            promptTex: String.raw`Second-order dimerization $2A \to A_2$ follows $y' = -y^2$, $y(0) = 1$. Compute one step of Classical RK4 with $h = 0.2$ to approximate $y(0.2)$, and find the absolute error against the exact concentration $y(0.2) = \dfrac{1}{1 + 0.2} = \dfrac{5}{6} \approx 0.8333333$.`,
            solutionTex: String.raw`Evaluating the four stages at $t_0 = 0, y_0 = 1, h = 0.2$:
\begin{align*}
k_1 &= -(1)^2 = -1, \\
k_2 &= -\bigl(1 + 0.1(-1)\bigr)^2 = -(0.9)^2 = -0.81, \\
k_3 &= -\bigl(1 + 0.1(-0.81)\bigr)^2 = -(0.919)^2 = -0.844561, \\
k_4 &= -\bigl(1 + 0.2(-0.844561)\bigr)^2 = -(0.8310878)^2 \approx -0.6907069.
\end{align*}
Thus:
$$y_1^{\text{RK4}} = 1 + \dfrac{0.2}{6}\bigl(-1 + 2(-0.81) + 2(-0.844561) - 0.6907069\bigr) = 1 + \dfrac{0.2}{6}(-4.9998289) \approx 0.8333390,$$
differing from $5/6 = 0.8333333$ by only $5.7 \times 10^{-6}$!`,
          },
          {
            id: 'prob-9-6-3',
            number: '9.6.3',
            title: String.raw`Midpoint RK2 Step on a Damped Second-Order System`,
            difficulty: 'Standard',
            promptTex: String.raw`Rewrite $y'' + 2y' + 2y = 0$, $y(0) = 0$, $y'(0) = 1$ as a first-order vector system $\mathbf{u}' = \mathbf{f}(\mathbf{u})$ and perform one step of the Explicit Midpoint method (RK2) with $h = 0.5$ to approximate $y(0.5)$ and $y'(0.5)$.`,
            solutionTex: String.raw`Set $\mathbf{u} = \begin{pmatrix} y \\ v \end{pmatrix}$ with $\mathbf{f}(y, v) = \begin{pmatrix} v \\ -2y - 2v \end{pmatrix}$ and $\mathbf{u}_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$.
- Stage 1: $\mathbf{k}_1 = \mathbf{f}(0, 1) = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$.
- Half-step state: $\mathbf{u}_{1/2} = \begin{pmatrix} 0 \\ 1 \end{pmatrix} + 0.25\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} 0.25 \\ 0.5 \end{pmatrix}$.
- Stage 2: $\mathbf{k}_2 = \mathbf{f}(0.25, 0.5) = \begin{pmatrix} 0.5 \\ -2(0.25) - 2(0.5) \end{pmatrix} = \begin{pmatrix} 0.5 \\ -1.5 \end{pmatrix}$.
- Midpoint update: $\mathbf{u}_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix} + 0.5\begin{pmatrix} 0.5 \\ -1.5 \end{pmatrix} = \begin{pmatrix} 0.25 \\ 0.25 \end{pmatrix}$.
(Exact solution $y = e^{-t}\sin t$ gives $y(0.5) \approx 0.2908$, $y'(0.5) \approx 0.2415$.)`,
          },
          {
            id: 'prob-9-6-4',
            number: '9.6.4',
            title: String.raw`Simpson Quadrature Reduction & RK4 Amplification Polynomial`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Show that if $f(t, y) = g(t)$ depends only on $t$, Classical RK4 reduces identically to Simpson's $1/3$ quadrature rule on $[t_n, t_n + h]$.
(b) Apply Classical RK4 to $y' = \lambda y$ (with $z = h\lambda$) to derive the stability amplification factor $R(z) = y_{n+1}/y_n$.`,
            solutionTex: String.raw`\textbf{(a) Reduction to Simpson's Rule:}
Since $f(t, y) = g(t)$ ignores its second argument:
$$k_1 = g(t_n), \qquad k_2 = k_3 = g\!\left(t_n + \dfrac{h}{2}\right), \qquad k_4 = g(t_n + h).$$
Therefore:
$$y_{n+1} - y_n = \dfrac{h}{6}\left[g(t_n) + 4\,g\!\left(t_n + \dfrac{h}{2}\right) + g(t_n + h)\right],$$
which is Simpson's $1/3$ rule on $[t_n, t_n + h]$!

\textbf{(b) Amplification polynomial on $y' = \lambda y$ ($z = h\lambda$):}
\begin{align*}
k_1 &= \lambda y_n, \\
k_2 &= \lambda\left(1 + \dfrac{z}{2}\right)y_n, \\
k_3 &= \lambda\left(1 + \dfrac{z}{2} + \dfrac{z^2}{4}\right)y_n, \\
k_4 &= \lambda\left(1 + z + \dfrac{z^2}{2} + \dfrac{z^3}{4}\right)y_n.
\end{align*}
Substituting into $y_{n+1} = y_n + \frac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$:
$$y_{n+1} = \left[1 + \dfrac{1}{6}\Bigl(z + (2z + z^2) + \left(2z + z^2 + \tfrac{z^3}{2}\right) + \left(z + z^2 + \tfrac{z^3}{2} + \tfrac{z^4}{4}\right)\Bigr)\right]y_n = \left(1 + z + \dfrac{z^2}{2!} + \dfrac{z^3}{3!} + \dfrac{z^4}{4!}\right)y_n,$$
matching the 4th-degree Taylor expansion of $e^z$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Classical Fourth-Order Runge–Kutta (RK4)',
            formulaTex: String.raw`\displaystyle y_{n+1} = y_n + \dfrac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4), \quad \text{GTE } = O(h^4)`,
            conditionNote: String.raw`$k_1 = f(t_n, y_n)$, $k_{2,3} = f(t_n + \frac{h}{2}, y_n + \frac{h}{2}k_{1,2})$, $k_4 = f(t_n + h, y_n + h k_3)$`,
          },
          {
            name: "Second-Order RK2 (Heun & Midpoint)",
            formulaTex: String.raw`\displaystyle y_{n+1}^{\text{Heun}} = y_n + \dfrac{h}{2}\bigl[f(t_n, y_n) + f(t_n + h, y_n + h k_1)\bigr], \quad \text{GTE } = O(h^2)`,
            conditionNote: String.raw`Explicit Midpoint uses $y_{n+1} = y_n + h\,f(t_n + h/2, \, y_n + \frac{h}{2}k_1)$`,
          },
          {
            name: 'Linear Stability Thresholds ($z = h\lambda$)',
            formulaTex: String.raw`\displaystyle |R(z)| \le 1: \quad \text{Euler } z \in [-2, 0], \qquad \text{RK4 } z \in [-2.785, 0] \text{ (real axis)}`,
            conditionNote: String.raw`Stiff systems ($|\lambda| \gg 1$) require implicit A-stable solvers`,
          },
        ],
        commonMistakes: [
          String.raw`Updating one component of a coupled system $\mathbf{y}' = \mathbf{f}(t, \mathbf{y})$ through all four RK4 stages before updating the second component (every stage vector $\mathbf{k}_j$ must advance all components together!).`,
          String.raw`Confusing local truncation error $O(h^5)$ for RK4 with global truncation error $O(h^4)$ accumulated over $N \propto 1/h$ integration steps.`,
          String.raw`Pushing explicit RK4 onto stiff chemical reaction networks with large time steps $h$ instead of reducing $h$ below the stability limit or switching to an implicit stiff solver.`,
        ],
      },
    ],
  },
  {
    number: 10,
    title: 'Calculus of Variations',
    subtitle: 'Functionals, Euler–Lagrange equations, constraints, Lagrangian mechanics, and Rayleigh–Ritz quantum bounds.',
    sections: [
      {
        id: '10-1',
        chapterNumber: 10,
        sectionCode: '10.1',
        title: 'Functionals, First Variation, and the Euler–Lagrange Equation',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-4', '9-2'],
        visualId: 'var-euler-lagrange',
        learningObjectives: [
          String.raw`Distinguish functions of points from functionals of paths $J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx$ and compute the first variation $\delta J$.`,
          String.raw`Derive the Euler–Lagrange equation from $\delta J = 0$ using integration by parts and the Fundamental Lemma of the Calculus of Variations.`,
          String.raw`Use the $y$-absent first integral and the Beltrami identity ($x$-absent first integral) to solve classical variational problems such as the catenoid, brachistochrone, and Fermat optical rays.`,
        ],
        overviewTex: String.raw`In ordinary differential calculus, a function $f(x)$ maps a point $x \in \mathbb{R}$ to a number, and extrema satisfy $f'(x) = 0$. In physics and quantum chemistry, optimal quantities (path length, descent time, surface area, classical action, or quantum energy expectation values) depend on the entire shape of a curve $y(x)$ or wavefunction $\psi(\mathbf{r})$ rather than a single coordinate. A rule $J[y]$ that assigns a scalar to a function $y$ is called a \textbf{functional}.

Setting the first variation $\delta J = 0$ over smooth endpoint-preserving perturbations yields the second-order \textbf{Euler–Lagrange equation}, while two built-in symmetries (cyclic dependent variables and the \textbf{Beltrami identity}) immediately lower classical variational problems such as the catenoid, brachistochrone, and optical ray refraction to first-order differential equations.`,
        lectureBlocks: [
          {
            id: '10-1-first-variation',
            heading: 'Functionals, First Variation, and the Euler–Lagrange Equation',
            bodyTex: String.raw`Consider the standard single-variable functional on a fixed interval $[x_1, x_2]$ with prescribed boundary values $y(x_1) = y_1$ and $y(x_2) = y_2$:
$$J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx.$$
To test whether $y(x)$ makes $J$ stationary, introduce an arbitrary $C^2$ variation function $\eta(x)$ satisfying $\eta(x_1) = \eta(x_2) = 0$, and form the perturbed path $Y(x; \varepsilon) = y(x) + \varepsilon\eta(x)$. Differentiating under the integral sign at $\varepsilon = 0$ gives the \textbf{first variation}:
$$\delta J \equiv \left.\frac{d}{d\varepsilon}\int_{x_1}^{x_2} F(x, y + \varepsilon\eta, y' + \varepsilon\eta')\,dx\right|_{\varepsilon = 0} = \int_{x_1}^{x_2} \left(\frac{\partial F}{\partial y}\eta + \frac{\partial F}{\partial y'}\eta'\right)dx.$$
Assuming $F_{y'}$ is continuously differentiable, integrate the $\eta'$ term by parts:
$$\int_{x_1}^{x_2} \frac{\partial F}{\partial y'}\eta'(x)\,dx = \left[\frac{\partial F}{\partial y'}\eta(x)\right]_{x_1}^{x_2} - \int_{x_1}^{x_2} \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right)\eta(x)\,dx.$$
The boundary bracket vanishes when $\eta(x_1) = \eta(x_2) = 0$. By the \textbf{Fundamental Lemma of the Calculus of Variations} (if a continuous function $g(x)$ satisfies $\int_{x_1}^{x_2} g(x)\eta(x)\,dx = 0$ for every smooth $\eta$ vanishing at the endpoints, then $g(x) \equiv 0$), every smooth extremal must satisfy the \textbf{Euler–Lagrange equation}:
$$\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) = 0.$$`,
          },
          {
            id: '10-1-total-natural-bcs',
            heading: 'Total vs. Partial Derivatives and Natural Boundary Conditions',
            bodyTex: String.raw`A critical algebraic distinction occurs inside $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)$: $F_{y'}(x, y(x), y'(x))$ depends on $x$ explicitly as well as implicitly through $y(x)$ and $y'(x)$, so expanding the total derivative yields
$$\frac{\partial F}{\partial y} - \frac{\partial^2 F}{\partial x\partial y'} - \frac{\partial^2 F}{\partial y\partial y'}y' - \frac{\partial^2 F}{\partial (y')^2}y'' = 0.$$
If an endpoint is \textbf{free} rather than clamped, say $y(x_2)$ is unspecified, then $\eta(x_2)$ is arbitrary. Requiring $\delta J = 0$ forces both the interior Euler–Lagrange ODE and the boundary term to vanish separately, yielding the \textbf{natural boundary condition} $\left.\dfrac{\partial F}{\partial y'}\right|_{x = x_2} = 0$.`,
          },
          {
            id: '10-1-cyclic-beltrami',
            heading: 'Cyclic Variables and the Beltrami Identity',
            bodyTex: String.raw`Before expanding second derivatives, always check whether $F$ omits $y$ or $x$:
\begin{itemize}
\item \textbf{Case I ($y$ absent, $F = F(x, y')$):} Since $\partial F / \partial y = 0$, the Euler–Lagrange equation reduces immediately to $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) = 0$, so
$$\frac{\partial F}{\partial y'} = C \quad (\text{constant along the extremal}).$$
\item \textbf{Case II ($x$ absent, $F = F(y, y')$):} Compute the total $x$-derivative of $F - y' F_{y'}$:
$$\frac{d}{dx}\left(F - y'\frac{\partial F}{\partial y'}\right) = \frac{\partial F}{\partial x} + y'\left[\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right)\right].$$
Along any solution of the Euler–Lagrange equation, the bracket vanishes. When $\partial F/\partial x = 0$, the quantity $F - y' F_{y'}$ is conserved (\textbf{Beltrami identity}):
$$F - y'\frac{\partial F}{\partial y'} = C.$$
\end{itemize}
For several dependent functions $y_1(x), \dots, y_n(x)$, varying each independently produces a coupled system $\dfrac{\partial F}{\partial y_k} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y_k'}\right) = 0$ for $k = 1, \dots, n$.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-1-1',
            number: '10.1a',
            title: 'Minimum Surface of Revolution (The Catenoid)',
            promptTex: String.raw`A soap film spans two coaxial circular rings of radius $\cosh(1)$ located at $x = -1$ and $x = 1$, minimizing its surface area $A[y] = 2\pi \int_{-1}^{1} y\sqrt{1 + (y')^2}\,dx$. Find the stationary radial profile $y(x)$.`,
            stepsNote: 'Notice that x does not appear explicitly in the integrand, so apply the Beltrami identity before taking derivatives.',
            solutionTex: String.raw`Drop the constant factor $2\pi$ and work with $F(y, y') = y\sqrt{1 + (y')^2}$. Since $\partial F/\partial x = 0$, the Beltrami identity applies:
$$F - y'\frac{\partial F}{\partial y'} = y\sqrt{1 + (y')^2} - \frac{y(y')^2}{\sqrt{1 + (y')^2}} = \frac{y}{\sqrt{1 + (y')^2}} = a,$$
where $a > 0$ is a constant. Squaring both sides and solving for $y'$ yields
$$(y')^2 = \frac{y^2}{a^2} - 1 \implies \frac{dy}{dx} = \pm\sqrt{\left(\frac{y}{a}\right)^2 - 1}.$$
Separating variables with $y = a\cosh u$ ($dy = a\sinh u\,du$) integrates cleanly:
$$\int \frac{dy}{\sqrt{(y/a)^2 - 1}} = \int du \implies u = \frac{x - b}{a} \implies y(x) = a\cosh\left(\frac{x - b}{a}\right).$$
By symmetry of the boundary values $y(-1) = y(1) = \cosh(1)$, the midpoint shift is $b = 0$, and $a\cosh(1/a) = \cosh(1)$ has the principal root $a = 1$. Hence the minimal soap-film profile is the catenary of revolution $y(x) = \cosh x$.`,
          },
          {
            id: 'ex-10-1-2',
            number: '10.1b',
            title: 'The Brachistochrone Problem (Curve of Fastest Descent)',
            promptTex: String.raw`A bead slides without friction from rest at $(0, 0)$ to $(1, 1)$ under uniform gravity $g$, with $y$ measured downward so speed is $v = \sqrt{2gy}$. Minimize the descent time $T[y] = \dfrac{1}{\sqrt{2g}}\int_0^1 \sqrt{\dfrac{1 + (y')^2}{y}}\,dx$ and show the optimal curve is a cycloid.`,
            stepsNote: 'Use the Beltrami identity on F(y, y\') and parametrize the resulting slope equation with a half-angle substitution.',
            solutionTex: String.raw`Take $F(y, y') = y^{-1/2}(1 + (y')^2)^{1/2}$. Because $x$ is absent, the Beltrami identity gives
$$F - y'\frac{\partial F}{\partial y'} = \frac{1}{\sqrt{y}\sqrt{1 + (y')^2}} = \text{const} = \frac{1}{\sqrt{2R}},$$
for a positive diameter constant $2R$. Rearranging gives $y\left(1 + (y')^2\right) = 2R$, or
$$\frac{dx}{dy} = \sqrt{\frac{y}{2R - y}}.$$
Introduce the parametric angle $\theta \in [0, 2\pi)$ via $y(\theta) = R(1 - \cos\theta) = 2R\sin^2(\theta/2)$, so $dy = R\sin\theta\,d\theta$. Substituting into the square root:
$$\sqrt{\frac{y}{2R - y}} = \sqrt{\frac{2R\sin^2(\theta/2)}{2R\cos^2(\theta/2)}} = \tan\!\left(\frac{\theta}{2}\right),$$
so
$$dx = \tan\!\left(\frac{\theta}{2}\right) R\sin\theta\,d\theta = 2R\sin^2\!\left(\frac{\theta}{2}\right) d\theta = R(1 - \cos\theta)\,d\theta.$$
Integrating from $\theta = 0$ at $(0,0)$ yields the inverted cycloid equations:
$$x(\theta) = R(\theta - \sin\theta), \qquad y(\theta) = R(1 - \cos\theta).$$
Matching $(1, 1)$ requires $\dfrac{\theta_1 - \sin\theta_1}{1 - \cos\theta_1} = 1$, whose numerical root is $\theta_1 \approx 2.4120\text{ rad}$ ($138.2^\circ$) with $R = \dfrac{1}{1 - \cos\theta_1} \approx 0.5729$.`,
          },
          {
            id: 'ex-10-1-3',
            number: '10.1c',
            title: 'Fermat Optical Refraction and Free-Endpoint Natural Conditions',
            promptTex: String.raw`(a) A light ray travels in a medium with depth-dependent refractive index $n(y)$, minimizing optical path $T[y] = \dfrac{1}{c}\int n(y)\sqrt{1 + (y')^2}\,dx$. Derive Snell's law $n(y)\sin\theta = \text{const}$, where $\theta$ is the angle to the vertical interface normal. (b) Minimize $J[y] = \int_0^1 \left[\dfrac{1}{2}(y')^2 + y\right]dx$ given $y(0) = 0$ with $y(1)$ completely free.`,
            solutionTex: String.raw`\textbf{(a) Fermat's Principle and Snell's Law:} With $F(y, y') = n(y)\sqrt{1 + (y')^2}$ independent of $x$, the Beltrami identity yields
$$F - y' F_{y'} = n(y)\sqrt{1 + (y')^2} - \frac{n(y)(y')^2}{\sqrt{1 + (y')^2}} = \frac{n(y)}{\sqrt{1 + (y')^2}} = C.$$
Because the interfaces of constant $n(y)$ are horizontal, their normal vector points along $\hat{\mathbf{j}}$. Along the ray tangent $(1, y')$, the sine of the angle $\theta$ measured from the vertical normal $\hat{\mathbf{j}}$ is $\sin\theta = \dfrac{|(1, y') \times \hat{\mathbf{j}}|}{\|(1, y')\|} = \dfrac{1}{\sqrt{1 + (y')^2}}$. Therefore $n(y)\sin\theta = C$ throughout the medium.

\textbf{(b) Natural Boundary Condition:} Here $F = \dfrac{1}{2}(y')^2 + y$, so Euler–Lagrange gives
$$F_y - \frac{d}{dx}F_{y'} = 1 - y'' = 0 \implies y(x) = \frac{1}{2}x^2 + c_1 x + c_2.$$
The fixed condition $y(0) = 0$ sets $c_2 = 0$. At the free endpoint $x = 1$, the natural boundary condition requires
$$\left.\frac{\partial F}{\partial y'}\right|_{x = 1} = y'(1) = 0 \implies 1 + c_1 = 0 \implies c_1 = -1.$$
The unique minimizing curve is $y(x) = \dfrac{1}{2}x^2 - x$, hitting $y(1) = -\dfrac{1}{2}$ horizontally.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-1-1',
            number: '10.1',
            title: 'Planar Geodesic via Both Symmetries',
            difficulty: 'Foundational',
            promptTex: String.raw`Prove that the shortest smooth plane curve $y(x)$ connecting $(x_1, y_1)$ to $(x_2, y_2)$ with $x_1 < x_2$ is a straight line using $L[y] = \int_{x_1}^{x_2}\sqrt{1 + (y')^2}\,dx$.`,
            hintTex: String.raw`Apply the cyclic $y$-absent rule $\partial F / \partial y' = C$ directly.`,
            solutionTex: String.raw`Since $F(x, y, y') = \sqrt{1 + (y')^2}$ has no explicit $y$ dependence, Euler–Lagrange simplifies to $\dfrac{d}{dx}\left(\dfrac{y'}{\sqrt{1 + (y')^2}}\right) = 0$, so
$$\frac{y'}{\sqrt{1 + (y')^2}} = C \implies (y')^2 = \frac{C^2}{1 - C^2} = m^2 \quad (|C| < 1).$$
Thus $y'(x) = m$ is constant and $y(x) = mx + b$, the straight line segment passing through $(x_1, y_1)$ and $(x_2, y_2)$.`,
          },
          {
            id: 'prob-10-1-2',
            number: '10.2',
            title: 'Quadratic Extremal on a Quarter-Period',
            difficulty: 'Standard',
            promptTex: String.raw`Find the stationary curve $y(x)$ and stationary value of $J[y] = \int_0^{\pi/2} \left[(y')^2 - y^2\right]dx$ subject to $y(0) = 0$ and $y(\pi/2) = 1$.`,
            hintTex: String.raw`Be careful with signs in $F_y = -2y$ and $\dfrac{d}{dx}F_{y'} = 2y''$.`,
            solutionTex: String.raw`With $F = (y')^2 - y^2$, we have $F_y = -2y$ and $F_{y'} = 2y'$. The Euler–Lagrange equation is
$$-2y - \frac{d}{dx}(2y') = 0 \implies y'' + y = 0.$$
Its general solution is $y(x) = A\cos x + B\sin x$. Imposing $y(0) = 0$ yields $A = 0$, and $y(\pi/2) = 1$ gives $B = 1$, so $y_*(x) = \sin x$. Evaluating the functional gives
$$J[\sin x] = \int_0^{\pi/2} (\cos^2 x - \sin^2 x)\,dx = \int_0^{\pi/2} \cos(2x)\,dx = \left[\frac{1}{2}\sin(2x)\right]_0^{\pi/2} = 0.$$`,
          },
          {
            id: 'prob-10-1-3',
            number: '10.3',
            title: 'Helical Geodesics on a Circular Cylinder',
            difficulty: 'Standard',
            promptTex: String.raw`Find the shortest paths on the circular cylinder of radius $R$ ($x = R\cos\theta$, $y = R\sin\theta$) by writing arc length in terms of $\theta(z)$: $L[\theta] = \int_{z_1}^{z_2} \sqrt{1 + R^2(\theta')^2}\,dz$.`,
            hintTex: String.raw`Here $\theta$ is the dependent variable and $\theta$ does not appear explicitly in the integrand.`,
            solutionTex: String.raw`Because $F(z, \theta, \theta') = \sqrt{1 + R^2(\theta')^2}$ is independent of $\theta$, Euler–Lagrange reduces to
$$\frac{\partial F}{\partial \theta'} = \frac{R^2 \theta'}{\sqrt{1 + R^2(\theta')^2}} = C.$$
Solving algebraically for $\theta'$ shows that $\theta'(z) = \alpha$ is constant, so $\theta(z) = \alpha z + \beta$. On the cylinder $(R\cos(\alpha z + \beta), R\sin(\alpha z + \beta), z)$, these curves are circular helices (straight lines when the cylinder is unrolled onto a flat sheet).`,
          },
          {
            id: 'prob-10-1-4',
            number: '10.4',
            title: 'Non-Euclidean Circular Geodesic',
            difficulty: 'Derivation',
            promptTex: String.raw`Find the curve $y(x)$ connecting $(1, \sqrt{3})$ to $(\sqrt{3}, 1)$ that minimizes $J[y] = \int_1^{\sqrt{3}} \dfrac{\sqrt{1 + (y')^2}}{x}\,dx$, and compute the minimal value of $J$.`,
            hintTex: String.raw`Notice $y$ is absent, so integrate $F_{y'} = c$ to get a circle centered on the $y$-axis.`,
            solutionTex: String.raw`Since $F(x, y, y') = \dfrac{\sqrt{1 + (y')^2}}{x}$ omits $y$, the cyclic integral gives
$$\frac{y'}{x\sqrt{1 + (y')^2}} = c \implies (y')^2 = \frac{c^2 x^2}{1 - c^2 x^2} \implies \frac{dy}{dx} = \pm\frac{cx}{\sqrt{1 - c^2 x^2}}.$$
Integrating gives $(y - y_0)^2 + x^2 = \dfrac{1}{c^2}$, a circle centered on the $y$-axis. Both endpoints $(1, \sqrt{3})$ and $(\sqrt{3}, 1)$ satisfy $x^2 + y^2 = 4$, giving $y_0 = 0$, radius $1/c = 2$, and $y(x) = \sqrt{4 - x^2}$. On this arc, $\sqrt{1 + (y')^2} = \dfrac{2}{\sqrt{4 - x^2}}$, so
$$J_{\min} = \int_1^{\sqrt{3}} \frac{2}{x\sqrt{4 - x^2}}\,dx = \left[\ln\!\left(\frac{x}{2 + \sqrt{4 - x^2}}\right)\right]_1^{\sqrt{3}} = \ln\!\left(\frac{2 + \sqrt{3}}{\sqrt{3}}\right) \approx 0.7677.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Euler–Lagrange Equation',
            formulaTex: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) = 0`,
            conditionNote: String.raw`Necessary condition for $J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx$; with free endpoint $y(x_2)$, also enforce $F_{y'}(x_2) = 0$`,
          },
          {
            name: 'Cyclic Dependent Variable Integral',
            formulaTex: String.raw`\frac{\partial F}{\partial y'} = C \quad (\text{when } \partial F/\partial y = 0)`,
            conditionNote: String.raw`Valid whenever $y$ does not appear explicitly in $F(x, y')$`,
          },
          {
            name: 'Beltrami Identity',
            formulaTex: String.raw`F - y'\frac{\partial F}{\partial y'} = C \quad (\text{when } \partial F/\partial x = 0)`,
            conditionNote: String.raw`When $x$ is absent from $F(y, y')$, reduces the second-order Euler–Lagrange ODE directly to first order`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)$ as a partial $\partial/\partial x$ while forgetting chain-rule terms through $y(x)$ and $y'(x)$.`,
          String.raw`Applying the Beltrami identity $F - y' F_{y'} = C$ to integrands that still contain $x$ explicitly (always verify $\partial F/\partial x = 0$ first!).`,
          String.raw`Assuming every Euler–Lagrange solution is automatically a global minimum without checking endpoint feasibility, constraints, or the second variation sign.`,
        ],
      },
      {
        id: '10-2',
        chapterNumber: 10,
        sectionCode: '10.2',
        title: 'Constrained Variations, Isoperimetric Problems, Higher Derivatives, and Transversality',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['10-1', '5-4'],
        visualId: 'var-isoperimetric',
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Statistical Equilibrium',
            context: 'Constrained maximization of statistical entropy yields the canonical Boltzmann distribution.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Anharmonic Potential & Vibrations',
            context: 'Curvature-dependent bending energy functionals govern polymer persistence length.',
          },
        ],
        learningObjectives: [
          String.raw`Solve isoperimetric variational problems subject to fixed integral constraints via Lagrange multipliers $F^* = F + \lambda G$.`,
          String.raw`Derive and apply the Euler–Poisson equation for functionals containing second derivatives $F(x, y, y', y'')$, such as elastic beams and semi-flexible polymers.`,
          String.raw`Handle moving-boundary variational problems using the transversality condition $\left[F + (\phi' - y')F_{y'}\right]_{x_2} = 0$.`,
        ],
        overviewTex: String.raw`Real physical and statistical variational problems rarely leave curves unconstrained: a hanging chain has fixed arc length, a thermodynamic equilibrium distribution has fixed total probability and mean energy, a semi-flexible biopolymer bends with curvature $y''$, and an optimal optical ray hits a curved detector boundary rather than a pinned point.

This section extends the first variation to **isoperimetric integral constraints** via functional Lagrange multipliers $F^* = F + \lambda G$, **higher-order curvature functionals** via the fourth-order **Euler–Poisson equation**, and **variable-endpoint boundaries** via the **transversality condition**.`,
        lectureBlocks: [
          {
            id: '10-2-isoperimetric-lagrange',
            heading: 'Isoperimetric Problems and Pointwise vs. Integral Constraints',
            bodyTex: String.raw`Suppose we wish to extremize
$$J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx \qquad \text{subject to} \qquad K[y] = \int_{x_1}^{x_2} G(x, y, y')\,dx = C_0,$$
with fixed endpoints $y(x_1) = y_1$ and $y(x_2) = y_2$. Arbitrary single variations $\eta(x)$ violate $K[y] = C_0$; forming a two-parameter family $Y = y + \varepsilon_1 \eta_1 + \varepsilon_2 \eta_2$ shows that whenever $y$ is not an extremal of $K$ alone, there exists a constant multiplier $\lambda \in \mathbb{R}$ such that $y$ satisfies the unconstrained Euler–Lagrange equation for the augmented integrand $F^* = F + \lambda G$:
$$\frac{\partial F^*}{\partial y} - \frac{d}{dx}\left(\frac{\partial F^*}{\partial y'}\right) = 0.$$
The two integration constants plus $\lambda$ are then fixed uniquely by $y(x_1) = y_1$, $y(x_2) = y_2$, and $K[y] = C_0$.

By contrast, if a pointwise geometric constraint $g(x, y, z) = 0$ holds at every $x$, then $\lambda(x)$ varies with $x$; and if a functional $J[p] = \int F(x, p)\,dx$ contains \emph{no derivative} $p'(x)$ (as in Gibbs–Shannon entropy maximization), Euler–Lagrange collapses to the algebraic condition $\partial F^*/\partial p = 0$.`,
          },
          {
            id: '10-2-euler-poisson',
            heading: 'Higher-Order Derivatives: The Euler–Poisson Equation',
            bodyTex: String.raw`Elastic rods, worm-like biopolymer chains, and beam deflection store energy proportional to squared curvature, leading to functionals containing $y''$:
$$J[y] = \int_{x_1}^{x_2} F(x, y, y', y'')\,dx.$$
Integrating $\int F_{y'}\eta'\,dx$ by parts once and $\int F_{y''}\eta''\,dx$ by parts twice yields
$$\delta J = \left[\left(F_{y'} - \frac{d}{dx}F_{y''}\right)\eta + F_{y''}\eta'\right]_{x_1}^{x_2} + \int_{x_1}^{x_2} \left[\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right)\right]\eta\,dx = 0.$$
Smooth extremals obey the fourth-order \textbf{Euler–Poisson equation}:
$$\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right) = 0,$$
with natural boundary conditions $F_{y''} = 0$ (zero bending moment) when $y'$ is free and $F_{y'} - \frac{d}{dx}F_{y''} = 0$ (zero shear force) when $y$ is free.`,
          },
          {
            id: '10-2-transversality',
            heading: 'Variable Endpoints and the Transversality Condition',
            bodyTex: String.raw`Suppose $y(x_1) = y_1$ is pinned, while the right endpoint $(x_2, y(x_2))$ slides freely along a smooth target curve $y = \phi(x)$. Shifting $x_2 \mapsto x_2 + \delta x_2$ alters the endpoint ordinate by $\delta y_2 = \phi'(x_2)\,\delta x_2 = \delta y(x_2) + y'(x_2)\,\delta x_2$, so $\delta y(x_2) = [\phi'(x_2) - y'(x_2)]\,\delta x_2$, while differentiating the upper integral limit adds $F|_{x_2}\,\delta x_2$. Requiring the total boundary variation to vanish gives the \textbf{transversality condition}:
$$\left[F + (\phi' - y')\frac{\partial F}{\partial y'}\right]_{x = x_2} = 0.$$
For isotropic arc-length metrics $F = g(x, y)\sqrt{1 + (y')^2}$, substituting $F_{y'} = g y'/\sqrt{1+(y')^2}$ reduces transversality directly to the orthogonality condition $1 + \phi'(x_2)y'(x_2) = 0$.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-2-1',
            number: '10.2a',
            title: "Dido's Isoperimetric Area Problem",
            promptTex: String.raw`Find the curve $y(x) \ge 0$ connecting $(-a, 0)$ to $(a, 0)$ of fixed length $L > 2a$ that encloses the maximum area $A[y] = \int_{-a}^{a} y\,dx$.`,
            stepsNote: 'Form F* = y + lambda * sqrt(1 + (y\')^2) and use Beltrami since x is absent.',
            solutionTex: String.raw`Maximize $A[y] = \int_{-a}^{a} y\,dx$ subject to $L[y] = \int_{-a}^{a} \sqrt{1 + (y')^2}\,dx = L$. Define the augmented integrand
$$F^*(y, y') = y + \lambda\sqrt{1 + (y')^2}.$$
Since $x$ does not appear explicitly, the Beltrami identity gives
$$F^* - y'\frac{\partial F^*}{\partial y'} = y + \lambda\sqrt{1 + (y')^2} - \frac{\lambda (y')^2}{\sqrt{1 + (y')^2}} = y + \frac{\lambda}{\sqrt{1 + (y')^2}} = c_1.$$
Isolating $y'$ yields $\dfrac{y - c_1}{-\lambda} = \dfrac{1}{\sqrt{1 + (y')^2}}$, so
$$y' = \pm\frac{\sqrt{\lambda^2 - (y - c_1)^2}}{y - c_1} \implies (x - c_2)^2 + (y - c_1)^2 = \lambda^2.$$
Thus the optimal shape is an arc of a circle. By symmetry $y(-a) = y(a) = 0$, $c_2 = 0$; in the special case $L = \pi a$, $c_1 = 0$ and $\lambda = -a$, producing the exact semicircle $y(x) = \sqrt{a^2 - x^2}$ with area $\frac{1}{2}\pi a^2$.`,
          },
          {
            id: 'ex-10-2-2',
            number: '10.2b',
            title: 'Maximum-Entropy Derivation of the Boltzmann Distribution',
            promptTex: String.raw`In statistical mechanics, maximize the Gibbs–Shannon entropy $S[p] = -k_B \int_0^\infty p(E)\ln p(E)\,dE$ over continuous probability densities $p(E) \ge 0$ subject to normalization $\int_0^\infty p(E)\,dE = 1$ and fixed mean energy $\int_0^\infty E\,p(E)\,dE = \langle E \rangle$.`,
            stepsNote: 'Notice that no derivative p\'(E) appears in S, so the constrained Euler–Lagrange equation reduces to dF*/dp = 0.',
            solutionTex: String.raw`Form the augmented integrand with Lagrange multipliers $\alpha$ and $\gamma$:
$$F^*(E, p) = -k_B p(E)\ln p(E) - \alpha p(E) - \gamma E\,p(E).$$
Because $p'(E)$ is absent, $\dfrac{d}{dE}\left(\dfrac{\partial F^*}{\partial p'}\right) = 0$, and the Euler–Lagrange condition is simply $\dfrac{\partial F^*}{\partial p} = 0$:
$$-k_B\left(\ln p(E) + 1\right) - \alpha - \gamma E = 0 \implies \ln p(E) = -1 - \frac{\alpha}{k_B} - \frac{\gamma}{k_B}E.$$
Exponentiating and defining $\beta = \gamma/k_B = 1/(k_B T)$ alongside the normalization factor $Z = e^{1 + \alpha/k_B} = \int_0^\infty e^{-\beta E}\,dE$ yields the canonical \textbf{Boltzmann distribution}:
$$p(E) = \frac{1}{Z} e^{-\beta E}.$$
Notice also that $\dfrac{\partial^2 F^*}{\partial p^2} = -\dfrac{k_B}{p} < 0$, confirming that the stationary distribution is a strict concave global maximum of entropy.`,
          },
          {
            id: 'ex-10-2-3',
            number: '10.2c',
            title: 'Euler–Poisson Cantilever Beam & Orthogonal Transversality',
            promptTex: String.raw`(a) A uniform cantilever beam of bending rigidity $EI$ is clamped horizontally at $x = 0$ ($y(0) = y'(0) = 0$) and free at $x = L$ under constant load $w_0$, minimizing $U[y] = \int_0^L \left[\frac{1}{2}EI(y'')^2 - w_0 y\right]dx$. Find its deflection $y(x)$. (b) Find the shortest path from $(0,0)$ to the line $\phi(x) = 4 - x$ using the transversality condition.`,
            solutionTex: String.raw`\textbf{(a) Euler–Poisson Beam:} Here $F = \frac{1}{2}EI(y'')^2 - w_0 y$, so $F_y = -w_0$, $F_{y'} = 0$, and $F_{y''} = EI y''$. The Euler–Poisson equation gives
$$-w_0 + \frac{d^2}{dx^2}(EI y'') = 0 \implies y^{(4)}(x) = \frac{w_0}{EI}.$$
At the free end $x = L$, the two natural boundary conditions are $F_{y''}(L) = EI y''(L) = 0$ and $\left(F_{y'} - \frac{d}{dx}F_{y''}\right)_{x=L} = -EI y'''(L) = 0$. Integrating four times backward from $x = L$ gives $y'''(x) = \frac{w_0}{EI}(x - L)$, $y''(x) = \frac{w_0}{2EI}(x - L)^2$, and matching $y'(0) = y(0) = 0$ yields
$$y(x) = \frac{w_0}{24 EI}x^2\left(x^2 - 4Lx + 6L^2\right).$$

\textbf{(b) Line Transversality:} For $L[y] = \int_0^{x_2} \sqrt{1 + (y')^2}\,dx$, the interior Euler–Lagrange equation gives straight rays $y(x) = mx$ starting at $(0,0)$. On $\phi(x) = 4 - x$, $\phi'(x) = -1$. Applying transversality at $x_2$:
$$\left[\sqrt{1 + (y')^2} + (\phi' - y')\frac{y'}{\sqrt{1 + (y')^2}}\right]_{x_2} = \frac{1 + \phi'(x_2)y'(x_2)}{\sqrt{1 + m^2}} = \frac{1 - m}{\sqrt{1 + m^2}} = 0 \implies m = 1.$$
Thus $y(x) = x$, intersecting $\phi(x) = 4 - x$ orthogonally at $(2, 2)$ with shortest distance $2\sqrt{2}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-2-1',
            number: '10.5',
            title: 'The Heavy Hanging Catenary',
            difficulty: 'Standard',
            promptTex: String.raw`A uniform flexible chain of fixed length $L$ hangs between $(-1, 1)$ and $(1, 1)$ in gravity, minimizing gravitational potential energy $U[y] = \rho g \int_{-1}^1 y\sqrt{1 + (y')^2}\,dx$. Derive the hanging catenary equation $y(x) = a\cosh(x/a) + c_0$.`,
            hintTex: String.raw`Combine U and length L via $F^* = (y + \lambda)\sqrt{1+(y')^2}$ and apply Beltrami.`,
            solutionTex: String.raw`Dividing out $\rho g$ and adding the arc-length constraint gives $F^*(y, y') = (y + \lambda)\sqrt{1 + (y')^2}$. Since $x$ is absent, Beltrami yields
$$\frac{y + \lambda}{\sqrt{1 + (y')^2}} = a \implies \frac{dy}{dx} = \pm\sqrt{\left(\frac{y + \lambda}{a}\right)^2 - 1}.$$
Integrating gives $y(x) + \lambda = a\cosh\left(\frac{x - b}{a}\right)$. Symmetry $y(-1) = y(1)$ sets $b = 0$, and setting $c_0 = -\lambda$ produces $y(x) = a\cosh(x/a) + c_0$, where $a$ is fixed by $\frac{2}{a}\sinh(a) = L$ and $c_0 = 1 - a\cosh(1/a)$.`,
          },
          {
            id: 'prob-10-2-2',
            number: '10.6',
            title: 'Quadratic Slope Functional Under Fixed Area',
            difficulty: 'Foundational',
            promptTex: String.raw`Minimize $J[y] = \int_0^1 (y')^2\,dx$ subject to $y(0) = 0$, $y(1) = 0$, and the area constraint $\int_0^1 y\,dx = 1$.`,
            hintTex: String.raw`Set $F^* = (y')^2 + \lambda y$ and enforce the integral area constraint to solve for $\lambda$.`,
            solutionTex: String.raw`The Euler–Lagrange equation for $F^* = (y')^2 + \lambda y$ is $\lambda - 2y'' = 0$, so $y'' = \lambda/2$ and $y(x) = \frac{\lambda}{4}x^2 + c_1 x + c_2$. Using $y(0) = y(1) = 0$ gives $c_2 = 0$ and $c_1 = -\lambda/4$, hence $y(x) = \frac{\lambda}{4}x(x - 1)$. Enforcing $\int_0^1 y\,dx = 1$:
$$\frac{\lambda}{4}\int_0^1 (x^2 - x)\,dx = \frac{\lambda}{4}\left(-\frac{1}{6}\right) = 1 \implies \lambda = -24.$$
Therefore $y(x) = 6x(1 - x)$, giving minimum value $J = \int_0^1 36(1 - 2x)^2\,dx = 12$.`,
          },
          {
            id: 'prob-10-2-3',
            number: '10.7',
            title: 'Great Circles on a Sphere via Surface Coordinates',
            difficulty: 'Derivation',
            promptTex: String.raw`On a sphere of radius $R$ with coordinates $(\theta, \phi)$, minimize arc length $L[\phi] = R\int_{\theta_1}^{\theta_2} \sqrt{1 + \sin^2\theta\,(\phi')^2}\,d\theta$ and prove that the extremal curves lie in planes passing through the sphere's center (great circles).`,
            hintTex: String.raw`$\phi$ is cyclic; integrate $d\phi/d\theta$ using the substitution $u = \cot\theta$.`,
            solutionTex: String.raw`Because $\phi$ does not appear in $F = \sqrt{1 + \sin^2\theta\,(\phi')^2}$, the cyclic integral gives
$$\frac{\sin^2\theta\,\phi'}{\sqrt{1 + \sin^2\theta\,(\phi')^2}} = C \implies \frac{d\phi}{d\theta} = \frac{C\csc^2\theta}{\sqrt{1 - C^2\csc^2\theta}} = \frac{C\csc^2\theta}{\sqrt{1 - C^2 - C^2\cot^2\theta}}.$$
Let $u = \cot\theta$ ($du = -\csc^2\theta\,d\theta$) and $k = C/\sqrt{1 - C^2}$:
$$\phi - \phi_0 = \arcsin\!\left(k\cot\theta\right) \implies \sin(\phi - \phi_0) = k\cot\theta.$$
Expanding $\sin\phi\cos\phi_0 - \cos\phi\sin\phi_0 = k\dfrac{\cos\theta}{\sin\theta}$ and multiplying by $R\sin\theta$ gives
$$(R\sin\theta\sin\phi)\cos\phi_0 - (R\sin\theta\cos\phi)\sin\phi_0 = k(R\cos\theta) \implies (\cos\phi_0)\,y - (\sin\phi_0)\,x - k\,z = 0,$$
which is the equation of a plane through the origin.`,
          },
          {
            id: 'prob-10-2-4',
            number: '10.8',
            title: 'Variable-Endpoint Geodesic to a Parabola',
            difficulty: 'Standard',
            promptTex: String.raw`Use the Euler–Lagrange and transversality equations to find the shortest straight path from $(0,0)$ to the parabola $\phi(x) = 2 - x^2$ in the first quadrant ($x > 0$), along with the exact terminal point $(x_2, y_2)$ and minimal distance.`,
            hintTex: String.raw`Combine $y_2 = mx_2 = 2 - x_2^2$ with the orthogonal transversality relation $1 + \phi'(x_2) m = 0$.`,
            solutionTex: String.raw`Interior extremals for $L = \int_0^{x_2}\sqrt{1 + (y')^2}\,dx$ through $(0,0)$ are $y(x) = mx$. With $\phi(x) = 2 - x^2$, $\phi'(x) = -2x$, and transversality requires
$$1 + \phi'(x_2)y'(x_2) = 1 - 2x_2 m = 0 \implies m = \frac{1}{2x_2}.$$
Because $(x_2, y_2)$ lies on both curves, $m x_2 = 2 - x_2^2$, so
$$\frac{1}{2} = 2 - x_2^2 \implies x_2^2 = \frac{3}{2} \implies x_2 = \sqrt{\frac{3}{2}}, \quad y_2 = \frac{1}{2}.$$
The shortest distance is $L_{\min} = \sqrt{x_2^2 + y_2^2} = \sqrt{\frac{3}{2} + \frac{1}{4}} = \frac{\sqrt{7}}{2} \approx 1.3229$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Isoperimetric Euler–Lagrange Rule',
            formulaTex: String.raw`\frac{\partial F^*}{\partial y} - \frac{d}{dx}\left(\frac{\partial F^*}{\partial y'}\right) = 0, \qquad F^* = F + \lambda G`,
            conditionNote: String.raw`Extremizing $\int F\,dx$ subject to $\int G\,dx = C_0$; constant $\lambda$ is fixed at the end by $K[y] = C_0$`,
          },
          {
            name: 'Euler–Poisson Equation (Order 2)',
            formulaTex: String.raw`\frac{\partial F}{\partial y} - \frac{d}{dx}\left(\frac{\partial F}{\partial y'}\right) + \frac{d^2}{dx^2}\left(\frac{\partial F}{\partial y''}\right) = 0`,
            conditionNote: String.raw`Integrands depending on second derivatives $y''$ (elastic beams, bending curvature)`,
          },
          {
            name: 'Variable-Endpoint Transversality',
            formulaTex: String.raw`\left[F + (\phi' - y')\frac{\partial F}{\partial y'}\right]_{x = x_2} = 0`,
            conditionNote: String.raw`Endpoint $(x_2, y_2)$ slides along $y = \phi(x)$; reduces to $1 + \phi'(x_2)y'(x_2) = 0$ for isotropic arc-length metrics`,
          },
        ],
        commonMistakes: [
          String.raw`Treating $\lambda$ in an integral isoperimetric problem as a function $\lambda(x)$ (integral constraints use a constant $\lambda$; only pointwise algebraic constraints $g(x, y, z) = 0$ use $\lambda(x)$).`,
          String.raw`Dropping the sign alternation $(-1)^2 = +1$ on the third term $+\dfrac{d^2}{dx^2}F_{y''}$ in the Euler–Poisson equation.`,
          String.raw`Applying $F_{y'}(x_2) = 0$ when the endpoint slides along a curve $y = \phi(x)$ instead of the full transversality condition $\left[F + (\phi' - y')F_{y'}\right]_{x_2} = 0$.`,
        ],
      },
      {
        id: '10-3',
        chapterNumber: 10,
        sectionCode: '10.3',
        title: "Lagrangian Mechanics, Generalized Coordinates, and Hamilton's Principle",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['10-1', '9-5'],
        visualId: 'var-hamilton-lagrange',
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Molecular Potential Energy Curves',
            context: 'Vibrational normal modes and effective centrifugal potentials govern diatomic spectroscopy.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Spherical Coordinates & Angular Momentum',
            context: 'Legendre-transformed spherical Hamiltonians match the exact form of atomic quantum operators.',
          },
        ],
        learningObjectives: [
          String.raw`Formulate Newton's equations in arbitrary generalized coordinates $q_i$ via Hamilton's Principle $\delta S = \delta \int_{t_1}^{t_2} (T - V)\,dt = 0$.`,
          String.raw`Identify cyclic coordinates and derive conserved conjugate momenta $p_i = \partial L/\partial\dot{q}_i$ and the Jacobi energy integral.`,
          String.raw`Perform the Legendre transformation from the Lagrangian $L(q, \dot{q}, t)$ to the Hamiltonian $H(q, p, t)$ and write Hamilton's canonical equations.`,
        ],
        overviewTex: String.raw`\textbf{Hamilton's Principle} rewrites all of classical mechanics (and internal molecular vibrational-rotational dynamics) as a single coordinate-free variational law: among all virtual paths joining fixed configurations $q(t_1)$ and $q(t_2)$, the physical trajectory makes the **action functional** $S[q] = \int_{t_1}^{t_2} (T - V)\,dt$ stationary ($\delta S = 0$).

Working with the scalar Lagrangian $L = T - V$ eliminates holonomic constraint forces automatically, exposes conservation laws directly through cyclic coordinates, and passes via the Legendre transform to **Hamilton's canonical equations** on phase space, the exact bridge to statistical mechanics and quantum operators.`,
        lectureBlocks: [
          {
            id: '10-3-hamilton-principle',
            heading: "Generalized Coordinates and Hamilton's Principle",
            bodyTex: String.raw`Describing constrained motion in Cartesian coordinates $(x_1, y_1, z_1, \dots)$ introduces unknown reaction forces (pendulum rod tension, rigid bond lengths, wire normal forces). If $N$ particles obey $k$ independent holonomic constraints, their configuration uses $n = 3N - k$ unconstrained \textbf{generalized coordinates} $q = (q_1, \dots, q_n)$ and velocities $\dot{q} = (\dot{q}_1, \dots, \dot{q}_n)$.

Defining the \textbf{Lagrangian} $L(q, \dot{q}, t) = T - V$ and the \textbf{action functional}
$$S[q] = \int_{t_1}^{t_2} L(q_1, \dots, q_n, \dot{q}_1, \dots, \dot{q}_n, t)\,dt,$$
\textbf{Hamilton's Principle} ($\delta S = 0$ with endpoints $q(t_1), q(t_2)$ fixed) produces \textbf{Lagrange's equations of motion}:
$$\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0, \qquad i = 1, \dots, n.$$`,
          },
          {
            id: '10-3-cyclic-noether',
            heading: 'Conjugate Momenta, Cyclic Coordinates, and Energy Conservation',
            bodyTex: String.raw`The derivative $p_i \equiv \dfrac{\partial L}{\partial \dot{q}_i}$ is the \textbf{generalized (conjugate) momentum} paired with $q_i$, while $\dfrac{\partial L}{\partial q_i}$ plays the role of the generalized force:
\begin{itemize}
\item \textbf{Cyclic (Ignorable) Coordinates:} If $q_k$ does not appear explicitly in $L$ ($\partial L/\partial q_k = 0$), then $\dot{p}_k = 0$, so $p_k = \text{const}$. Spatial translation invariance conserves linear momentum; rotational invariance ($\theta$ or $\phi$ absent) conserves angular momentum.
\item \textbf{Time-Translation Invariance:} Applying the multi-variable Beltrami identity to $L$ yields the energy function $h \equiv \sum_{i=1}^n \dot{q}_i \dfrac{\partial L}{\partial \dot{q}_i} - L$, satisfying $\dfrac{dh}{dt} = -\dfrac{\partial L}{\partial t}$. Whenever $\partial L/\partial t = 0$, $h$ is conserved; if constraints are time-independent and $V = V(q)$, Euler's homogeneous function theorem guarantees $h = 2T - (T - V) = T + V$.
\end{itemize}`,
          },
          {
            id: '10-3-legendre-hamilton',
            heading: "The Legendre Transform and Hamilton's Canonical Equations",
            bodyTex: String.raw`To pass from $n$ second-order Lagrange ODEs on $(q, \dot{q})$ to $2n$ first-order ODEs on \textbf{phase space} $(q, p)$, eliminate $\dot{q}_i$ in favor of $p_i = \partial L/\partial\dot{q}_i$ via the \textbf{Legendre transformation}:
$$H(q_1, \dots, q_n, p_1, \dots, p_n, t) = \sum_{i=1}^n p_i \dot{q}_i - L(q, \dot{q}(q, p, t), t).$$
Computing $dH$ cancels the $d\dot{q}_i$ terms identically ($p_i - \partial L/\partial\dot{q}_i = 0$), leaving
$$dH = \sum_{i=1}^n \left(\dot{q}_i\,dp_i - \dot{p}_i\,dq_i\right) - \frac{\partial L}{\partial t}dt \implies \dot{q}_i = \frac{\partial H}{\partial p_i}, \quad \dot{p}_i = -\frac{\partial H}{\partial q_i}, \quad \frac{dH}{dt} = \frac{\partial H}{\partial t} = -\frac{\partial L}{\partial t}.$$`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-3-1',
            number: '10.3a',
            title: 'Planar Central-Force Motion and the Centrifugal Barrier',
            promptTex: String.raw`A reduced-mass particle $\mu$ moves in a radial potential $V(r)$ in planar polar coordinates $(r, \theta)$. Construct $L(r, \theta, \dot{r}, \dot{\theta})$, identify the cyclic conservation law, and derive the effective radial potential $V_{\text{eff}}(r)$.`,
            stepsNote: 'Write T in polar coordinates first, then extract the conserved angular momentum p_theta.',
            solutionTex: String.raw`In polar coordinates, $v^2 = \dot{r}^2 + r^2\dot{\theta}^2$, so the Lagrangian is
$$L(r, \theta, \dot{r}, \dot{\theta}) = \frac{1}{2}\mu\left(\dot{r}^2 + r^2\dot{\theta}^2\right) - V(r).$$
Because $\theta$ does not appear explicitly in $L$, it is cyclic, conserving its conjugate angular momentum:
$$p_\theta = \frac{\partial L}{\partial \dot{\theta}} = \mu r^2\dot{\theta} = \ell \quad (\text{constant}).$$
Next, compute Lagrange's equation for $r$:
$$\frac{d}{dt}\left(\frac{\partial L}{\partial \dot{r}}\right) - \frac{\partial L}{\partial r} = \mu\ddot{r} - \mu r\dot{\theta}^2 + V'(r) = 0.$$
Substituting $\dot{\theta} = \ell/(\mu r^2)$ eliminates $\theta$ completely:
$$\mu\ddot{r} = \frac{\ell^2}{\mu r^3} - V'(r) = -\frac{d}{dr}\left[V(r) + \frac{\ell^2}{2\mu r^2}\right] = -\frac{d V_{\text{eff}}}{dr}.$$
The added repulsive term $\dfrac{\ell^2}{2\mu r^2}$ is the \textbf{centrifugal barrier} responsible for rotational-vibrational coupling in diatomic spectroscopy.`,
          },
          {
            id: 'ex-10-3-2',
            number: '10.3b',
            title: 'Normal Modes of Coupled Molecular Oscillators',
            promptTex: String.raw`Two equal masses $m$ have displacements $x_1, x_2$, tethered to rigid walls by springs $k$ and coupled to each other by spring $\kappa$. Write $L$, transform to symmetric/antisymmetric coordinates $Q_\pm = (x_1 \pm x_2)/\sqrt{2}$, and find both vibrational frequencies.`,
            solutionTex: String.raw`The coupled Lagrangian is
$$L = \frac{1}{2}m\left(\dot{x}_1^2 + \dot{x}_2^2\right) - \frac{1}{2}k\left(x_1^2 + x_2^2\right) - \frac{1}{2}\kappa(x_1 - x_2)^2.$$
Express $x_1 = (Q_+ + Q_-)/\sqrt{2}$ and $x_2 = (Q_+ - Q_-)/\sqrt{2}$. This orthogonal rotation preserves sums of squares ($x_1^2 + x_2^2 = Q_+^2 + Q_-^2$ and $\dot{x}_1^2 + \dot{x}_2^2 = \dot{Q}_+^2 + \dot{Q}_-^2$), while $(x_1 - x_2)^2 = 2Q_-^2$. Thus $L$ separates completely:
$$L(Q_+, Q_-, \dot{Q}_+, \dot{Q}_-) = \left[\frac{1}{2}m\dot{Q}_+^2 - \frac{1}{2}k Q_+^2\right] + \left[\frac{1}{2}m\dot{Q}_-^2 - \frac{1}{2}(k + 2\kappa)Q_-^2\right].$$
Lagrange's equations yield two uncoupled harmonic oscillators:
$$\ddot{Q}_+ + \frac{k}{m}Q_+ = 0 \implies \omega_+ = \sqrt{\frac{k}{m}}, \qquad \ddot{Q}_- + \frac{k + 2\kappa}{m}Q_- = 0 \implies \omega_- = \sqrt{\frac{k + 2\kappa}{m}}.$$`,
          },
          {
            id: 'ex-10-3-3',
            number: '10.3c',
            title: 'Spherical Polar Legendre Transformation',
            promptTex: String.raw`Given a particle of mass $m$ in spherical coordinates $(r, \theta, \phi)$ with potential $V(r, \theta, \phi)$, compute the conjugate momenta $(p_r, p_\theta, p_\phi)$ and construct the classical Hamiltonian $H(r, \theta, \phi, p_r, p_\theta, p_\phi)$.`,
            solutionTex: String.raw`The spherical Lagrangian is
$$L = \frac{1}{2}m\left(\dot{r}^2 + r^2\dot{\theta}^2 + r^2\sin^2\theta\,\dot{\phi}^2\right) - V(r, \theta, \phi).$$
Differentiating with respect to each generalized velocity gives
$$p_r = m\dot{r}, \qquad p_\theta = mr^2\dot{\theta}, \qquad p_\phi = mr^2\sin^2\theta\,\dot{\phi}.$$
Inverting for the velocities: $\dot{r} = \dfrac{p_r}{m}$, $\dot{\theta} = \dfrac{p_\theta}{mr^2}$, and $\dot{\phi} = \dfrac{p_\phi}{mr^2\sin^2\theta}$. Applying $H = p_r\dot{r} + p_\theta\dot{\theta} + p_\phi\dot{\phi} - L$:
$$H = \frac{p_r^2}{2m} + \frac{p_\theta^2}{2mr^2} + \frac{p_\phi^2}{2mr^2\sin^2\theta} + V(r, \theta, \phi).$$
Notice that $p_\theta^2 + \dfrac{p_\phi^2}{\sin^2\theta} = L^2$, reproducing $H = \dfrac{p_r^2}{2m} + \dfrac{L^2}{2mr^2} + V$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-3-1',
            number: '10.9',
            title: 'The Atwood Machine via One Generalized Coordinate',
            difficulty: 'Foundational',
            promptTex: String.raw`Two masses $m_1$ and $m_2$ hang over a massless, frictionless pulley connected by an inextensible cord of length $\ell$. Use a single coordinate $x$ (depth of $m_1$ below the pulley axle) to find the acceleration $\ddot{x}$ via Lagrange's equation.`,
            hintTex: String.raw`Mass $m_2$ lies at depth $\ell - \pi R - x$, so $\dot{x}_2 = -\dot{x}$.`,
            solutionTex: String.raw`Taking $y_1 = -x$ and $y_2 = -(\ell_{\text{eff}} - x)$ relative to the axle height, both masses move at speed $|\dot{x}|$:
$$T = \frac{1}{2}(m_1 + m_2)\dot{x}^2, \qquad V = -m_1 g x - m_2 g(\ell_{\text{eff}} - x).$$
Lagrange's equation for $L = T - V$ gives
$$\frac{d}{dt}\left[(m_1 + m_2)\dot{x}\right] - (m_1 - m_2)g = 0 \implies \ddot{x} = \frac{m_1 - m_2}{m_1 + m_2}g.$$`,
          },
          {
            id: 'prob-10-3-2',
            number: '10.10',
            title: 'Bead on a Rotating Parabolic Wire',
            difficulty: 'Standard',
            promptTex: String.raw`A bead of mass $m$ slides without friction along a parabolic wire $z = c r^2$ ($c > 0$) spinning around the vertical $z$-axis at constant angular speed $\omega$. Write $L(r, \dot{r})$, derive the radial equation of motion, and find the critical spin speed $\omega_c$ at which every radius $r$ becomes an equilibrium.`,
            hintTex: String.raw`With $\phi = \omega t$ prescribed, cylindrical speed squared is $\dot{r}^2 + r^2\omega^2 + \dot{z}^2$ with $\dot{z} = 2cr\dot{r}$.`,
            solutionTex: String.raw`Because $\dot{z} = 2cr\dot{r}$ and $\dot{\phi} = \omega$, the kinetic and potential energies are
$$T = \frac{1}{2}m\left[\dot{r}^2(1 + 4c^2r^2) + r^2\omega^2\right], \qquad V = mgcr^2.$$
Thus $L = \frac{1}{2}m\dot{r}^2(1 + 4c^2r^2) - \frac{1}{2}m(2gc - \omega^2)r^2$. Lagrange's equation reads
$$m(1 + 4c^2r^2)\ddot{r} + 4mc^2 r\dot{r}^2 + m(2gc - \omega^2)r = 0.$$
Equilibria ($\dot{r} = \ddot{r} = 0$) require $(2gc - \omega^2)r = 0$. At the critical spin speed $\omega_c = \sqrt{2gc}$, the effective potential vanishes identically and the bead can rest in neutral equilibrium at any radius $r \ge 0$.`,
          },
          {
            id: 'prob-10-3-3',
            number: '10.11',
            title: 'Spherical Pendulum Conical Orbit Condition',
            difficulty: 'Standard',
            promptTex: String.raw`A bob of mass $m$ swings on a rigid massless rod of length $\ell$ parametrized by polar angle $\theta$ (measured from the downward vertical) and azimuth $\phi$. Write $L(\theta, \dot{\theta}, \dot{\phi})$ and show that steady horizontal circular motion at constant angle $\theta_0 \in (0, \pi/2)$ requires $\dot{\phi}^2 = \dfrac{g}{\ell\cos\theta_0}$.`,
            hintTex: String.raw`Write $z = -\ell\cos\theta$, compute Lagrange's equation for $\theta$, and set $\ddot{\theta} = 0$.`,
            solutionTex: String.raw`On the sphere of radius $\ell$, $L = \frac{1}{2}m\ell^2(\dot{\theta}^2 + \sin^2\theta\,\dot{\phi}^2) + mg\ell\cos\theta$. Lagrange's $\theta$-equation is
$$m\ell^2\ddot{\theta} - m\ell^2\sin\theta\cos\theta\,\dot{\phi}^2 + mg\ell\sin\theta = 0.$$
For a steady conical orbit $\theta(t) \equiv \theta_0 \in (0, \pi/2)$, $\ddot{\theta} = 0$ and $\sin\theta_0 \ne 0$, leaving
$$\ell\cos\theta_0\,\dot{\phi}^2 = g \implies \dot{\phi}^2 = \frac{g}{\ell\cos\theta_0}.$$
Notice that a non-vertical conical orbit exists only when $\dot{\phi} > \sqrt{g/\ell}$.`,
          },
          {
            id: 'prob-10-3-4',
            number: '10.12',
            title: 'Time-Dependent Caldirola–Kanai Damped Oscillator',
            difficulty: 'Derivation',
            promptTex: String.raw`Consider the explicitly time-dependent Lagrangian $L(q, \dot{q}, t) = e^{\gamma t}\left(\frac{1}{2}m\dot{q}^2 - \frac{1}{2}kq^2\right)$ with $\gamma > 0$. Show that Lagrange's equation reproduces the damped harmonic oscillator equation, and construct the Hamiltonian $H(q, p, t)$.`,
            hintTex: String.raw`Compute $p = \partial L/\partial \dot{q}$ cleanly; notice $e^{\gamma t}$ cancels out of the ODE after differentiating.`,
            solutionTex: String.raw`Here $\dfrac{\partial L}{\partial \dot{q}} = m e^{\gamma t}\dot{q}$ and $\dfrac{\partial L}{\partial q} = -k e^{\gamma t}q$. Lagrange's equation gives
$$\frac{d}{dt}\left(m e^{\gamma t}\dot{q}\right) + k e^{\gamma t}q = e^{\gamma t}\left(m\ddot{q} + m\gamma\dot{q} + kq\right) = 0.$$
Dividing by $e^{\gamma t} > 0$ yields $m\ddot{q} + m\gamma\dot{q} + kq = 0$. For the Legendre transform, $p = m e^{\gamma t}\dot{q} \implies \dot{q} = \dfrac{p}{m}e^{-\gamma t}$, so
$$H(q, p, t) = p\dot{q} - L = \frac{p^2}{2m}e^{-\gamma t} + \frac{1}{2}kq^2 e^{\gamma t}.$$
Because $\partial L/\partial t \ne 0$, $H$ is not conserved ($\dot{H} = -\gamma L$).`,
          },
        ],
        formulaSheet: [
          {
            name: "Hamilton's Principle & Lagrange Equations",
            formulaTex: String.raw`\delta \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt = 0 \iff \frac{d}{dt}\left(\frac{\partial L}{\partial \dot{q}_i}\right) - \frac{\partial L}{\partial q_i} = 0`,
            conditionNote: String.raw`Derives equations of motion in arbitrary generalized coordinates $q_i$ with $L = T - V$`,
          },
          {
            name: 'Legendre Transform to Hamiltonian',
            formulaTex: String.raw`H(q, p, t) = \sum_i p_i\dot{q}_i - L(q, \dot{q}, t), \qquad p_i = \frac{\partial L}{\partial \dot{q}_i}`,
            conditionNote: String.raw`Equals $T + V$ when constraints are time-independent and $V = V(q)$`,
          },
          {
            name: "Hamilton's Canonical Equations",
            formulaTex: String.raw`\dot{q}_i = \frac{\partial H}{\partial p_i}, \qquad \dot{p}_i = -\frac{\partial H}{\partial q_i}, \qquad \frac{dH}{dt} = \frac{\partial H}{\partial t}`,
            conditionNote: String.raw`First-order phase-space dynamics and canonical quantization`,
          },
        ],
        commonMistakes: [
          String.raw`Setting $L = T + V$ instead of $L = T - V$ (adding $V$ reverses the sign of the force!).`,
          String.raw`Forgetting to substitute $\dot{q} = \dot{q}(q, p)$ when writing the Hamiltonian $H(q, p, t)$ (leaving $\dot{q}$ inside $H$ invalidates $\partial H/\partial q_i$).`,
          String.raw`Substituting conserved constants such as $\dot{\theta} = \ell/(\mu r^2)$ into $L$ before taking the radial derivative $\partial L/\partial r$ (always substitute conserved momenta \emph{after} computing Lagrange's equations, because $\partial(r^2\dot{\theta}^2)/\partial r = +2r\dot{\theta}^2$ flips sign relative to $\ell^2/(\mu^2 r^2)$!).`,
        ],
      },
      {
        id: '10-4',
        chapterNumber: 10,
        sectionCode: '10.4',
        title: 'Rayleigh–Ritz Variational Method and Quantum Ground-State Bounds',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['10-1', '3-4', '4-3'],
        visualId: 'var-rayleigh-ritz',
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D Box',
            context: 'Comparing simple polynomial trial wavefunctions against exact standing-wave eigenstates.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals & Screening',
            context: 'Variational optimization of effective nuclear charge Z_eff in multi-electron atoms.',
          },
          {
            pageId: 'huckel-mo',
            label: 'Hückel Molecular Orbitals',
            context: 'Linear LCAO basis expansions yield the generalized secular matrix problem Hc = ESc.',
          },
        ],
        learningObjectives: [
          String.raw`Prove the Variational Theorem $E[\psi] \ge E_0$ and show that first-order errors $\delta$ in a wavefunction produce only $O(\delta^2)$ errors in energy.`,
          String.raw`Minimize nonlinear Rayleigh quotients $E(\alpha) = \langle \psi_\alpha | \hat{H} | \psi_\alpha \rangle / \langle \psi_\alpha | \psi_\alpha \rangle$ to extract optimal physical parameters such as Helium nuclear screening.`,
          String.raw`Derive and solve the generalized linear Rayleigh–Ritz matrix eigenvalue equation $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$ for molecular orbital expansions.`,
        ],
        overviewTex: String.raw`Aside from idealized models such as the hydrogen atom or harmonic oscillator, the multi-electron Schrödinger equation cannot be solved analytically. The **Variational Theorem** and the **Rayleigh–Ritz method** turn quantum mechanics into variational calculus: minimizing the energy functional $E[\psi] = \langle \psi | \hat{H} | \psi \rangle / \langle \psi | \psi \rangle$ yields guaranteed upper bounds to true ground and excited state energies, forming the mathematical foundation of Hartree–Fock theory, LCAO molecular orbitals, and modern basis-set quantum chemistry.`,
        lectureBlocks: [
          {
            id: '10-4-variational-theorem',
            heading: 'The Variational Theorem and Second-Order Energy Stationarity',
            bodyTex: String.raw`Let $\hat{H}$ be a Hermitian Hamiltonian with exact orthonormal eigenstates $\{\psi_n\}$ and ordered eigenvalues $E_0 \le E_1 \le E_2 \le \cdots$. For any normalizable trial wavefunction $\psi$ obeying the domain boundary conditions, define the \textbf{Rayleigh quotient}:
$$E[\psi] = \frac{\langle \psi | \hat{H} | \psi \rangle}{\langle \psi | \psi \rangle}.$$
Expanding $\psi = \sum_n c_n \psi_n$ and subtracting $E_0$:
$$E[\psi] - E_0 = \frac{\sum_n |c_n|^2 (E_n - E_0)}{\sum_n |c_n|^2} \ge 0 \implies E[\psi] \ge E_0.$$
Equality holds if and only if $\psi$ is an exact ground-state eigenfunction. Moreover, if $\psi = \psi_0 + \delta\,\eta$ differs from $\psi_0$ by a small normalized error $\delta$, then because $|c_n|^2 = O(\delta^2)$ for $n \ge 1$, the energy error vanishes to first order: $E[\psi_0 + \delta\,\eta] = E_0 + O(\delta^2)$.`,
          },
          {
            id: '10-4-schrodinger-euler',
            heading: 'Schrödinger Equation as an Isoperimetric Variational Problem',
            bodyTex: String.raw`Minimizing $J[\psi] = \int \psi^* \hat{H} \psi\,dx$ subject to unit normalization $K[\psi] = \int \psi^* \psi\,dx = 1$ introduces a Lagrange multiplier $E$:
$$\mathcal{L}[\psi] = \langle \psi | \hat{H} | \psi \rangle - E\left(\langle \psi | \psi \rangle - 1\right).$$
Varying $\psi^* \mapsto \psi^* + \delta\psi^*$ and integrating kinetic derivatives by parts gives
$$\delta \mathcal{L} = \int \delta\psi^*\left(\hat{H}\psi - E\psi\right)dx + \text{c.c.} = 0 \implies \hat{H}\psi = E\psi.$$
Every quantized energy eigenvalue $E$ is therefore the Lagrange multiplier enforcing probability normalization.`,
          },
          {
            id: '10-4-rayleigh-ritz-secular',
            heading: 'Nonlinear Trial Optimization vs. Linear Rayleigh–Ritz Secular Equations',
            bodyTex: String.raw`Two complementary variational strategies dominate computational chemistry:
\begin{enumerate}
\item \textbf{Nonlinear Trial Parameters:} Choose a physical ansatz $\psi(\mathbf{r}; \alpha_1, \dots, \alpha_p)$ carrying tunable exponents or screening widths, evaluate $E(\boldsymbol{\alpha}) = \langle\psi|\hat{H}|\psi\rangle/\langle\psi|\psi\rangle$, and minimize $\partial E/\partial\alpha_k = 0$.
\item \textbf{Linear Rayleigh–Ritz Expansion:} Expand $\psi = \sum_{j=1}^M c_j \phi_j$ in a fixed (generally non-orthogonal) basis $\{\phi_j\}_{j=1}^M$, defining $H_{ij} = \langle \phi_i | \hat{H} | \phi_j \rangle$ and $S_{ij} = \langle \phi_i | \phi_j \rangle$:
$$E(\mathbf{c}) = \frac{\mathbf{c}^\dagger \mathbf{H} \mathbf{c}}{\mathbf{c}^\dagger \mathbf{S} \mathbf{c}}.$$
Setting $\partial/\partial c_i^*$ of $\mathbf{c}^\dagger \mathbf{H} \mathbf{c} - E\,\mathbf{c}^\dagger \mathbf{S} \mathbf{c}$ to zero gives the \textbf{generalized secular equation} $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$, $\det(\mathbf{H} - E\mathbf{S}) = 0$.
\end{enumerate}
By the \textbf{Hylleraas–Undheim–MacDonald theorem}, the sorted roots $\tilde{E}_0 \le \tilde{E}_1 \le \cdots \le \tilde{E}_{M-1}$ satisfy $\tilde{E}_k \ge E_k$ for excited states as well, and adding basis functions lowers every bound monotonically.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-4-1',
            number: '10.4a',
            title: '1D Particle in a Box via a Polynomial Trial Function',
            promptTex: String.raw`Estimate the ground-state energy of a particle of mass $m$ in a 1D infinite well $x \in [0, L]$ using the simplest polynomial vanishing at both walls, $\psi(x) = x(L - x)$, without invoking trigonometry.`,
            stepsNote: 'Compute <psi|psi> and integrate <psi|-d^2/dx^2|psi> by parts.',
            solutionTex: String.raw`The trial function satisfies $\psi(0) = \psi(L) = 0$. First compute its squared norm:
$$\langle \psi | \psi \rangle = \int_0^L x^2(L - x)^2\,dx = \int_0^L (L^2 x^2 - 2Lx^3 + x^4)\,dx = L^5\left(\frac{1}{3} - \frac{1}{2} + \frac{1}{5}\right) = \frac{L^5}{30}.$$
Next evaluate the kinetic expectation value using $\psi'(x) = L - 2x$:
$$\langle \psi | \hat{T} | \psi \rangle = \frac{\hbar^2}{2m}\int_0^L |\psi'(x)|^2\,dx = \frac{\hbar^2}{2m}\int_0^L (L - 2x)^2\,dx = \frac{\hbar^2 L^3}{6m}.$$
Forming the Rayleigh quotient gives
$$E[\psi] = \frac{\hbar^2 L^3 / (6m)}{L^5 / 30} = \frac{5\hbar^2}{m L^2}.$$
Comparing against the exact eigenvalue $E_1 = \dfrac{\pi^2\hbar^2}{2mL^2} \approx 4.9348\,\dfrac{\hbar^2}{mL^2}$, this single quadratic ansatz satisfies $E[\psi] > E_1$ and comes within $+1.32\%$ of the exact ground-state energy!`,
          },
          {
            id: 'ex-10-4-2',
            number: '10.4b',
            title: 'Variational Nuclear Screening in the Helium Atom',
            promptTex: String.raw`For a two-electron atom with nuclear charge $Z = 2$ (Helium) in atomic units ($\hat{H} = -\frac{1}{2}\nabla_1^2 - \frac{1}{2}\nabla_2^2 - \frac{Z}{r_1} - \frac{Z}{r_2} + \frac{1}{r_{12}}$), minimize $E(\alpha)$ for the product $1s^2$ trial wavefunction $\psi(\mathbf{r}_1, \mathbf{r}_2) = \dfrac{\alpha^3}{\pi}e^{-\alpha(r_1 + r_2)}$.`,
            stepsNote: 'Use the known hydrogenic integrals <T>_1 = alpha^2/2, <-Z/r>_1 = -Z*alpha, and <1/r12> = (5/8)*alpha.',
            solutionTex: String.raw`For each $1s$-like orbital $\phi_\alpha(\mathbf{r}) = \sqrt{\alpha^3/\pi}\,e^{-\alpha r}$, kinetic energy scales quadratically as $\langle \hat{T}_i \rangle = \frac{1}{2}\alpha^2$ while nuclear attraction scales linearly as $\langle -Z/r_i \rangle = -Z\alpha$. Multipole integration over $\mathbf{r}_1, \mathbf{r}_2$ yields the mean electron–electron repulsion $\langle 1/r_{12} \rangle = \frac{5}{8}\alpha$. Summing all contributions:
$$E(\alpha) = 2\left(\frac{1}{2}\alpha^2\right) - 2Z\alpha + \frac{5}{8}\alpha = \alpha^2 - \left(2Z - \frac{5}{8}\right)\alpha.$$
For Helium ($Z = 2$), $E(\alpha) = \alpha^2 - \frac{27}{8}\alpha$. Setting $\dfrac{dE}{d\alpha} = 0$ gives
$$2\alpha_* - \frac{27}{8} = 0 \implies \alpha_* = Z - \frac{5}{16} = \frac{27}{16} = 1.6875.$$
The optimal variational energy is
$$E_{\min} = -\left(\frac{27}{16}\right)^2 = -\frac{729}{256} \approx -2.8477\text{ Ha}.$$
Physically, each electron screens the nucleus by $\sigma = 5/16 \approx 0.3125$, reducing the effective nuclear charge from $2$ to $1.6875$ and bringing the estimate within $1.9\%$ of the exact non-relativistic Helium energy $-2.9037\text{ Ha}$ (compared to $-2.75\text{ Ha}$ at unscreened $\alpha = 2$).`,
          },
          {
            id: 'ex-10-4-3',
            number: '10.4c',
            title: '2x2 Linear Rayleigh–Ritz Secular Equation for H2+',
            promptTex: String.raw`Construct a bonding/antibonding LCAO wavefunction $\psi = c_A\phi_A + c_B\phi_B$ from two normalized $1s$ atomic orbitals with $H_{AA} = H_{BB} = \alpha$, resonance integral $H_{AB} = \beta < 0$, and overlap $S_{AB} = s \in (0, 1)$. Solve $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$ for both eigenvalues.`,
            solutionTex: String.raw`The secular matrix system is
$$\begin{pmatrix} \alpha - E & \beta - Es \\ \beta - Es & \alpha - E \end{pmatrix} \begin{pmatrix} c_A \\ c_B \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Setting the determinant to zero gives $(\alpha - E)^2 - (\beta - Es)^2 = 0$, which factors directly into $\alpha - E = \pm(\beta - Es)$:
$$E_+ = \frac{\alpha + \beta}{1 + s} \quad (c_A = c_B), \qquad E_- = \frac{\alpha - \beta}{1 - s} \quad (c_A = -c_B).$$
Because $\beta < 0$ (and $\beta - \alpha s < 0$ for attraction), $E_+ < \alpha < E_-$. Notice the crucial chemical asymmetry caused by overlap $s > 0$: dividing by $1 - s < 1$ lifts the antibonding energy $E_- - \alpha = \dfrac{-\beta + \alpha s}{1 - s}$ strictly more than dividing by $1 + s > 1$ lowers the bonding energy $\alpha - E_+ = \dfrac{-\beta + \alpha s}{1 + s}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-4-1',
            number: '10.13',
            title: 'Variational Theorem and Second-Order Energy Error',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\psi = \psi_0 + \delta\,\eta$ where $\psi_0$ is the normalized ground eigenstate ($\hat{H}\psi_0 = E_0\psi_0$) and $\eta$ is normalized and orthogonal to $\psi_0$ ($\langle \psi_0 | \eta \rangle = 0$). Expand $E[\psi]$ to prove $E[\psi] \ge E_0$ and show that the linear $O(\delta)$ term vanishes identically.`,
            hintTex: String.raw`Use $\langle \psi_0 | \hat{H} | \eta \rangle = E_0 \langle \psi_0 | \eta \rangle = 0$ by Hermiticity of $\hat{H}$.`,
            solutionTex: String.raw`Because $\langle \psi_0 | \eta \rangle = 0$ and $\hat{H}$ is Hermitian, $\langle \psi_0 | \hat{H} | \eta \rangle = E_0\langle \psi_0 | \eta \rangle = 0$. Therefore:
$$\langle \psi | \psi \rangle = 1 + \delta^2, \qquad \langle \psi | \hat{H} | \psi \rangle = E_0 + \delta^2 \langle \eta | \hat{H} | \eta \rangle.$$
Dividing and expanding $(1 + \delta^2)^{-1} = 1 - \delta^2 + O(\delta^4)$ gives
$$E[\psi] = \frac{E_0 + \delta^2\langle \eta | \hat{H} | \eta \rangle}{1 + \delta^2} = E_0 + \frac{\delta^2}{1 + \delta^2}\left(\langle \eta | \hat{H} | \eta \rangle - E_0\right).$$
Since $\langle \eta | \hat{H} | \eta \rangle \ge E_0$, we have $E[\psi] \ge E_0$, and the leading correction is strictly $O(\delta^2)$.`,
          },
          {
            id: 'prob-10-4-2',
            number: '10.14',
            title: 'Gaussian Trial for the 1D Quantum Harmonic Oscillator',
            difficulty: 'Foundational',
            promptTex: String.raw`In units $\hbar = m = \omega = 1$, $\hat{H} = -\dfrac{1}{2}\dfrac{d^2}{dx^2} + \dfrac{1}{2}x^2$. Minimize the Rayleigh quotient $E(\alpha)$ for the Gaussian trial family $\psi(x) = e^{-\alpha x^2}$ ($\alpha > 0$).`,
            hintTex: String.raw`Use $\int_{-\infty}^{\infty} x^2 e^{-2\alpha x^2}\,dx = \dfrac{1}{4\alpha}\sqrt{\dfrac{\pi}{2\alpha}}$.`,
            solutionTex: String.raw`The normalization integral is $\langle \psi | \psi \rangle = \int_{-\infty}^{\infty} e^{-2\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{2\alpha}}$. Using Gaussian moments:
$$\langle x^2 \rangle = \frac{1}{4\alpha}, \qquad \langle \psi | \hat{T} | \psi \rangle = \frac{1}{2}\int_{-\infty}^{\infty} (2\alpha x)^2 e^{-2\alpha x^2}\,dx \Big/ \langle \psi | \psi \rangle = \frac{1}{2}(4\alpha^2)\frac{1}{4\alpha} = \frac{\alpha}{2}.$$
Hence
$$E(\alpha) = \frac{\alpha}{2} + \frac{1}{8\alpha}.$$
Setting $E'(\alpha) = \frac{1}{2} - \frac{1}{8\alpha^2} = 0$ yields $\alpha_* = \frac{1}{2}$ and $E_{\min} = \frac{1}{2}$, recovering the exact harmonic oscillator ground state $\psi_0(x) \propto e^{-x^2/2}$.`,
          },
          {
            id: 'prob-10-4-3',
            number: '10.15',
            title: 'Hydrogen Atom Ground State via Exponential Ansatz',
            difficulty: 'Standard',
            promptTex: String.raw`In atomic units, the $s$-wave Hydrogen Hamiltonian is $\hat{H} = -\frac{1}{2}\nabla^2 - \frac{1}{r}$. Using $\psi(r) = e^{-\alpha r}$ ($\alpha > 0$) and volume element $4\pi r^2\,dr$, compute $E(\alpha)$ and find the optimal $\alpha_*$ and $E_{\min}$.`,
            hintTex: String.raw`Recall $\int_0^\infty r^n e^{-2\alpha r}\,dr = n! / (2\alpha)^{n+1}$ and integrate $\langle -\nabla^2 \rangle = \langle |\nabla\psi|^2 \rangle$ by parts.`,
            solutionTex: String.raw`Computing radial integrals via $\int_0^\infty r^n e^{-2\alpha r}\,dr = n!/(2\alpha)^{n+1}$:
$$\langle \psi | \psi \rangle = 4\pi \int_0^\infty r^2 e^{-2\alpha r}\,dr = \frac{\pi}{\alpha^3}, \qquad \langle \psi | \tfrac{1}{r} | \psi \rangle = 4\pi \int_0^\infty r e^{-2\alpha r}\,dr = \frac{\pi}{\alpha^2}.$$
For the kinetic term, $|\nabla\psi|^2 = (\psi'(r))^2 = \alpha^2 e^{-2\alpha r}$, so $\langle \hat{T} \rangle = \frac{1}{2}\alpha^2$. Dividing by $\langle \psi|\psi \rangle$ yields
$$E(\alpha) = \frac{1}{2}\alpha^2 - \alpha.$$
Setting $E'(\alpha) = \alpha - 1 = 0$ gives $\alpha_* = 1\text{ a.u.}$ and $E_{\min} = -\frac{1}{2}\text{ Ha}$, matching the exact $1s$ orbital.`,
          },
          {
            id: 'prob-10-4-4',
            number: '10.16',
            title: 'Anharmonic Quartic Quantum Oscillator',
            difficulty: 'Standard',
            promptTex: String.raw`The 1D quartic anharmonic oscillator $\hat{H} = -\dfrac{1}{2}\dfrac{d^2}{dx^2} + \dfrac{1}{2}x^4$ has no closed-form analytical solution. Apply the Gaussian trial $\psi(x) = e^{-\alpha x^2}$ to derive an upper bound $E_{\min}$ on its ground-state energy.`,
            hintTex: String.raw`Evaluate the fourth Gaussian moment $\langle x^4 \rangle = \dfrac{3}{16\alpha^2}$ and minimize $E(\alpha)$.`,
            solutionTex: String.raw`From the Gaussian kinetic expectation value $\langle \hat{T} \rangle = \frac{1}{2}\alpha$ and the fourth moment $\langle x^4 \rangle = \dfrac{\int_{-\infty}^{\infty} x^4 e^{-2\alpha x^2}\,dx}{\int_{-\infty}^{\infty} e^{-2\alpha x^2}\,dx} = \dfrac{3}{16\alpha^2}$, the Rayleigh quotient is
$$E(\alpha) = \frac{1}{2}\alpha + \frac{1}{2}\left(\frac{3}{16\alpha^2}\right) = \frac{1}{2}\alpha + \frac{3}{32\alpha^2}.$$
Differentiating and setting $E'(\alpha) = 0$:
$$\frac{1}{2} - \frac{3}{16\alpha^3} = 0 \implies \alpha_* = \left(\frac{3}{8}\right)^{1/3} \approx 0.7211.$$
Evaluating $E(\alpha_*)$ gives the variational upper bound
$$E_{\min} = \frac{3}{4}\left(\frac{3}{8}\right)^{1/3} \approx 0.5408\text{ a.u.},$$
only $2.0\%$ above the exact numerical eigenvalue $E_0 \approx 0.5302\text{ a.u.}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Variational Theorem (Rayleigh Quotient)',
            formulaTex: String.raw`E[\psi] = \frac{\langle \psi | \hat{H} | \psi \rangle}{\langle \psi | \psi \rangle} \ge E_0`,
            conditionNote: String.raw`Upper bound to exact ground-state energy; first-order error $\delta\psi$ produces only $O(\delta^2)$ error in $E[\psi]$`,
          },
          {
            name: 'Linear Rayleigh–Ritz Secular Equation',
            formulaTex: String.raw`\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}, \qquad H_{ij} = \langle \phi_i | \hat{H} | \phi_j \rangle, \quad S_{ij} = \langle \phi_i | \phi_j \rangle`,
            conditionNote: String.raw`Sorted roots of $\det(\mathbf{H} - E\mathbf{S}) = 0$ satisfy $\tilde{E}_k \ge E_k$ for ground and excited states`,
          },
          {
            name: 'Kinetic Integration-by-Parts Identity',
            formulaTex: String.raw`\left\langle \psi \middle| -\frac{\hbar^2}{2m}\nabla^2 \middle| \psi \right\rangle = \frac{\hbar^2}{2m}\int |\nabla\psi|^2\,d\tau`,
            conditionNote: String.raw`Computes trial kinetic integrals cleanly when $\psi$ vanishes at walls or infinity`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to divide by $\langle \psi | \psi \rangle$ when the trial wavefunction $\psi(\mathbf{r}; \alpha)$ is unnormalized.`,
          String.raw`Evaluating $-\nabla^2\psi$ pointwise on functions with slope discontinuities or boundary cusps instead of using the symmetric gradient integral $\int |\nabla\psi|^2\,d\tau$ (or verifying boundary vanishing).`,
          String.raw`Assuming the Variational Theorem bounds excited states for arbitrary single trial functions (excited-state upper bounds hold only when $\psi$ is strictly orthogonal to all lower exact eigenstates or obtained via the full linear Rayleigh–Ritz matrix $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$).`,
        ],
      },
    ],
  },
  {
    number: 11,
    title: 'Tensor Analysis',
    subtitle: 'Index notation, Cartesian transformations, general metrics, covariant derivatives, and curved-space tensors.',
    sections: [
      {
        id: '11-1',
        chapterNumber: 11,
        sectionCode: '11.1',
        title: 'Index Notation, Einstein Summation, Kronecker Delta, and Levi-Civita Symbol',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-4', '7-1'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals & Angular Momentum',
            context: 'Compact derivation of spherical-harmonic angular momentum commutators [L_i, L_j] = i*hbar*epsilon_{ijk} L_k.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals & Symmetry',
            context: 'Orthogonal projections, antisymmetric fermion determinants, and spin-orbit cross-product couplings.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish free indices from summed dummy indices and enforce index balance across tensor equations.`,
          String.raw`Decompose any rank-2 array into orthogonal symmetric and antisymmetric parts and prove $S_{ij}A_{ij} = 0$.`,
          String.raw`Express dot products, cross products, and $3\times 3$ determinants using $\delta_{ij}$ and $\varepsilon_{ijk}$.`,
          String.raw`Apply the $\varepsilon$-$\delta$ contraction identity to prove multi-cross vector and operator identities rapidly.`,
        ],
        overviewTex: String.raw`Vector and matrix notation works smoothly up to two indices, but physics and physical chemistry routinely require rank-3 and rank-4 objects (such as piezoelectricity, hyperpolarizability, elastic stiffness, and angular momentum commutators) plus arbitrary curvilinear coordinates. **Index notation** replaces coordinate-dependent arrow pictures with unambiguous scalar component equations governed by two universal symbols: the **Kronecker delta** $\delta_{ij}$ and the **Levi-Civita permutation symbol** $\varepsilon_{ijk}$.

Once you master index bookkeeping and the fundamental $\varepsilon$-$\delta$ contraction identity, vector calculus proofs (such as $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$ or $\nabla\times(\nabla\times\mathbf{A})$) reduce from pages of component algebra to three clean lines.`,
        lectureBlocks: [
          {
            id: '11-1-einstein-delta',
            heading: 'Einstein Summation Convention, Index Discipline, and Kronecker Delta',
            bodyTex: String.raw`In **Einstein summation convention**, any index appearing **twice** in a single product term (a **dummy index**) is automatically summed over $\{1, 2, 3\}$ (or $1 \dots n$):
$$v_i w_i \equiv \sum_{i=1}^3 v_i w_i = \mathbf{v}\cdot\mathbf{w}, \qquad A_{ij}v_j \equiv \sum_{j=1}^3 A_{ij}v_j = (A\mathbf{v})_i.$$
Three strict bookkeeping rules prevent almost every index error:
\begin{enumerate}
  \item \textbf{Free indices} appear \emph{once} in every additive term and must match identically on both sides of an equality (for example, $C_{ik} = A_{ij}B_{jk}$ has free indices $i, k$).
  \item \textbf{Dummy indices} appear \emph{exactly twice} in a term and may be renamed freely ($A_{ij}v_j = A_{ik}v_k$), provided the new name does not collide with another index in that term.
  \item \textbf{Never triple an index} in one term (expressions like $A_{ii}v_i$ are illegal unless an explicit $\sum$ is restored).
\end{enumerate}

The **Kronecker delta** represents the identity matrix in index form:
$$\delta_{ij} = \begin{cases} 1, & i = j, \\ 0, & i \neq j. \end{cases}$$
Its two workhorse properties are **trace** ($\delta_{ii} = 1 + 1 + 1 = 3$ in $\mathbb{R}^3$) and **index substitution (sifting)**:
$$\delta_{ij}v_j = v_i, \qquad \delta_{ij}T_{jk} = T_{ik}, \qquad \delta_{ij}\delta_{jk} = \delta_{ik}.$$

Any rank-2 array $T_{ij}$ splits uniquely into a **symmetric part** $S_{ij}$ and an **antisymmetric (skew) part** $A_{ij}$:
$$T_{ij} = \underbrace{\frac{1}{2}(T_{ij} + T_{ji})}_{S_{ij} = S_{ji}} + \underbrace{\frac{1}{2}(T_{ij} - T_{ji})}_{A_{ij} = -A_{ji}}.$$
Because swapping dummy indices leaves a full double sum unchanged, any full contraction between a symmetric tensor and an antisymmetric tensor vanishes identically:
$$S_{ij}A_{ij} = S_{ji}A_{ji} = S_{ij}(-A_{ij}) = -S_{ij}A_{ij} \implies S_{ij}A_{ij} = 0.$$`,
          },
          {
            id: '11-1-levi-civita',
            heading: 'The Levi-Civita Symbol, Cross Products, and Determinants',
            bodyTex: String.raw`In right-handed 3D space, the totally antisymmetric **Levi-Civita symbol** $\varepsilon_{ijk}$ encodes cyclic orientation:
$$\varepsilon_{ijk} = \begin{cases} +1, & (i,j,k) \text{ is an even permutation of } (1,2,3): (123),(231),(312), \\ -1, & (i,j,k) \text{ is an odd permutation of } (1,2,3): (321),(213),(132), \\ 0, & \text{any two indices are equal}. \end{cases}$$
Rotating indices cyclically preserves sign ($\varepsilon_{ijk} = \varepsilon_{jki} = \varepsilon_{kij}$), while swapping any two adjacent indices flips sign ($\varepsilon_{ijk} = -\varepsilon_{ikj}$).

With orthonormal basis vectors $\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3$ ($\hat{\mathbf{e}}_j \times \hat{\mathbf{e}}_k = \varepsilon_{ijk}\hat{\mathbf{e}}_i$), every 3D cross product, scalar triple product, and determinant becomes algebraic:
$$(\mathbf{a}\times\mathbf{b})_i = \varepsilon_{ijk}a_j b_k, \qquad \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = \varepsilon_{ijk}a_i b_j c_k,$$
$$\det M = \varepsilon_{ijk}M_{1i}M_{2j}M_{3k} = \varepsilon_{ijk}M_{i1}M_{j2}M_{k3}, \qquad (\nabla\times\mathbf{F})_i = \varepsilon_{ijk}\partial_j F_k.$$`,
          },
          {
            id: '11-1-contractions',
            heading: 'Contracted Epsilon–Delta Identities and Operator Proofs',
            bodyTex: String.raw`Whenever two Levi-Civita symbols share one or more summed indices, the **contracted $\varepsilon$-$\delta$ identity** converts them directly into Kronecker deltas:
$$\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}.$$
One quick mnemonic is **"first-first times second-second minus outer-inner"** once the shared index $i$ is cycled to the front of both $\varepsilon$ factors. Contracting further pairs yields two immediate corollaries in $\mathbb{R}^3$:
\begin{itemize}
  \item \textbf{Two summed indices:} $\varepsilon_{ijk}\varepsilon_{ijn} = \delta_{jj}\delta_{kn} - \delta_{jn}\delta_{kj} = 3\delta_{kn} - \delta_{kn} = 2\delta_{kn}$.
  \item \textbf{All three summed indices:} $\varepsilon_{ijk}\varepsilon_{ijk} = 2\delta_{kk} = 2(3) = 6$ (the number of non-zero permutations of $(1,2,3)$).
\end{itemize}
For uncontracted products, $\varepsilon_{ijk}\varepsilon_{pqr} = \det\begin{pmatrix} \delta_{ip} & \delta_{iq} & \delta_{ir} \\ \delta_{jp} & \delta_{jq} & \delta_{jr} \\ \delta_{kp} & \delta_{kq} & \delta_{kr} \end{pmatrix}$. Notice that differentiating products with $\partial_j = \frac{\partial}{\partial x_j}$ obeys the exact same product rule inside index notation, making vector-calculus identities like $\nabla\times(\nabla\times\mathbf{A})$ effortless.`,
          },
        ],
        visualId: 'tensor-index-notation',
        workedExamples: [
          {
            id: 'ex-11-1-1',
            number: 'Example 11.1.1',
            title: String.raw`Deriving the BAC-CAB and Jacobi Vector Identities via Index Contraction`,
            promptTex: String.raw`Use $\varepsilon$-$\delta$ identities to prove (a) $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}$, and (b) the Jacobi identity $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) + \mathbf{b}\times(\mathbf{c}\times\mathbf{a}) + \mathbf{c}\times(\mathbf{a}\times\mathbf{b}) = \mathbf{0}$.`,
            stepsNote: String.raw`Write the outer cross product first, cycle the shared index to the first slot of each $\varepsilon$, and sift with $\delta$.`,
            solutionTex: String.raw`\textbf{(a)} Write the $i$-th component of $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$:
$$\bigl[\mathbf{a}\times(\mathbf{b}\times\mathbf{c})\bigr]_i = \varepsilon_{ijk}a_j(\mathbf{b}\times\mathbf{c})_k = \varepsilon_{ijk}a_j\varepsilon_{klm}b_l c_m.$$
Cycle $k$ to the front of the first symbol ($\varepsilon_{ijk} = \varepsilon_{kij}$):
$$\varepsilon_{kij}\varepsilon_{klm}a_j b_l c_m = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})a_j b_l c_m = a_m b_i c_m - a_l b_l c_i = (\mathbf{a}\cdot\mathbf{c})b_i - (\mathbf{a}\cdot\mathbf{b})c_i.$$
Since this holds for every $i \in \{1, 2, 3\}$, $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}$.

\textbf{(b)} Cyclic permutation of $(\mathbf{a}, \mathbf{b}, \mathbf{c})$ gives:
$$\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c},$$
$$\mathbf{b}\times(\mathbf{c}\times\mathbf{a}) = (\mathbf{b}\cdot\mathbf{a})\mathbf{c} - (\mathbf{b}\cdot\mathbf{c})\mathbf{a},$$
$$\mathbf{c}\times(\mathbf{a}\times\mathbf{b}) = (\mathbf{c}\cdot\mathbf{b})\mathbf{a} - (\mathbf{c}\cdot\mathbf{a})\mathbf{b}.$$
Adding the three equations cancels every term pairwise by dot-product symmetry, yielding $\mathbf{0}$.`,
          },
          {
            id: 'ex-11-1-2',
            number: 'Example 11.1.2',
            title: String.raw`Velocity-Gradient Decomposition into Strain Rate and Vorticity`,
            promptTex: String.raw`In fluid mechanics and polymer rheology, the velocity-gradient tensor is $L_{ij} = \partial_j v_i$. Decompose $L_{ij}$ into symmetric rate-of-strain $D_{ij}$ and antisymmetric spin $W_{ij}$, show $D_{ij}W_{ij} = 0$, and express $W_{ij}$ in terms of the vorticity vector $\boldsymbol{\omega} = \nabla\times\mathbf{v}$.`,
            solutionTex: String.raw`Split $L_{ij}$ into symmetric and antisymmetric parts:
$$D_{ij} = \frac{1}{2}(\partial_j v_i + \partial_i v_j), \qquad W_{ij} = \frac{1}{2}(\partial_j v_i - \partial_i v_j).$$
Because $D_{ij} = D_{ji}$ and $W_{ij} = -W_{ji}$, relabeling dummy indices $(i \leftrightarrow j)$ gives
$$D_{ij}W_{ij} = D_{ji}W_{ji} = -D_{ij}W_{ij} \implies D_{ij}W_{ij} = 0.$$
Thus pure rigid rotation contributes zero dissipative viscous heating $2\eta D_{ij}D_{ij}$.

To link $W_{ij}$ with $\omega_k = (\nabla\times\mathbf{v})_k = \varepsilon_{klm}\partial_l v_m$, evaluate $-\frac{1}{2}\varepsilon_{ijk}\omega_k$:
$$-\frac{1}{2}\varepsilon_{ijk}\omega_k = -\frac{1}{2}\varepsilon_{kij}\varepsilon_{klm}\partial_l v_m = -\frac{1}{2}(\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\partial_l v_m = \frac{1}{2}(\partial_j v_i - \partial_i v_j) = W_{ij}.$$
Consequently, the spin action on any vector $\mathbf{u}$ is $(W\mathbf{u})_i = W_{ij}u_j = -\frac{1}{2}\varepsilon_{ijk}\omega_k u_j = \frac{1}{2}\varepsilon_{ikj}\omega_k u_j = \frac{1}{2}(\boldsymbol{\omega}\times\mathbf{u})_i$.`,
          },
          {
            id: 'ex-11-1-3',
            number: 'Example 11.1.3',
            title: String.raw`Curl-of-Curl Identity and Quantum Angular Momentum Commutator`,
            promptTex: String.raw`Using index notation, (a) prove $\nabla\times(\nabla\times\mathbf{A}) = \nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}$, and (b) verify $[\hat{L}_i, \hat{L}_j] = i\hbar\varepsilon_{ijk}\hat{L}_k$ from $\hat{L}_i = \varepsilon_{ijk}\hat{x}_j\hat{p}_k$ and $[\hat{x}_a, \hat{p}_b] = i\hbar\delta_{ab}$.`,
            solutionTex: String.raw`\textbf{(a)} Assuming smooth $\mathbf{A}$ so partial derivatives commute ($\partial_j\partial_l = \partial_l\partial_j$):
$$\bigl[\nabla\times(\nabla\times\mathbf{A})\bigr]_i = \varepsilon_{ijk}\partial_j(\varepsilon_{klm}\partial_l A_m) = \varepsilon_{kij}\varepsilon_{klm}\partial_j\partial_l A_m = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\partial_j\partial_l A_m = \partial_i(\partial_j A_j) - \partial_j\partial_j A_i,$$
which is precisely $\bigl[\nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}\bigr]_i$.

\textbf{(b)} Using the commutator identity $[AB, CD] = A[B,C]D + C[A,D]B$ when $[A,C] = [B,D] = 0$:
$$[\hat{L}_i, \hat{L}_j] = \varepsilon_{iab}\varepsilon_{jcd}[\hat{x}_a\hat{p}_b, \hat{x}_c\hat{p}_d] = \varepsilon_{iab}\varepsilon_{jcd}\bigl(-i\hbar\delta_{bc}\hat{x}_a\hat{p}_d + i\hbar\delta_{ad}\hat{x}_c\hat{p}_b\bigr).$$
Contracting $\delta_{bc}$ and $\delta_{ad}$ separately:
$$\text{Term 1} = i\hbar\varepsilon_{bia}\varepsilon_{bjd}\hat{x}_a\hat{p}_d = i\hbar(\delta_{ij}\delta_{ad} - \delta_{id}\delta_{aj})\hat{x}_a\hat{p}_d = i\hbar\bigl(\delta_{ij}\hat{x}_a\hat{p}_a - \hat{x}_j\hat{p}_i\bigr),$$
$$\text{Term 2} = -i\hbar\varepsilon_{aib}\varepsilon_{ajc}\hat{x}_c\hat{p}_b = -i\hbar(\delta_{ij}\delta_{bc} - \delta_{ic}\delta_{bj})\hat{x}_c\hat{p}_b = -i\hbar\bigl(\delta_{ij}\hat{x}_b\hat{p}_b - \hat{x}_i\hat{p}_j\bigr).$$
The $\delta_{ij}\hat{x}_a\hat{p}_a$ pieces cancel, leaving
$$[\hat{L}_i, \hat{L}_j] = i\hbar(\hat{x}_i\hat{p}_j - \hat{x}_j\hat{p}_i) = i\hbar(\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\hat{x}_l\hat{p}_m = i\hbar\varepsilon_{kij}\varepsilon_{klm}\hat{x}_l\hat{p}_m = i\hbar\varepsilon_{ijk}\hat{L}_k.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-1-1',
            number: '11.1',
            title: 'Basic Index Contractions in 3D',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate and simplify each expression in $\mathbb{R}^3$: (a) $\delta_{ij}\delta_{jk}\delta_{ki}$, (b) $\varepsilon_{ijk}\delta_{jk}$, (c) $\varepsilon_{ijk}\varepsilon_{pjk}v_i w_p$, and (d) $(T_{ij} - T_{ji})\delta_{ij}$.`,
            hintTex: String.raw`Use symmetry of $\delta_{jk}$ against antisymmetry of $\varepsilon_{ijk}$, and cycle $i$ or $(j,k)$ in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $\delta_{ij}\delta_{jk}\delta_{ki} = \delta_{ik}\delta_{ki} = \delta_{ii} = 3$.
  \item \textbf{(b)} $\varepsilon_{ijk}$ is antisymmetric in $(j,k)$ while $\delta_{jk}$ is symmetric, so $\varepsilon_{ijk}\delta_{jk} = \varepsilon_{ijj} = 0$.
  \item \textbf{(c)} $\varepsilon_{ijk}\varepsilon_{pjk} = \varepsilon_{jki}\varepsilon_{jkp} = 2\delta_{ip}$, so $\varepsilon_{ijk}\varepsilon_{pjk}v_i w_p = 2\delta_{ip}v_i w_p = 2\mathbf{v}\cdot\mathbf{w}$.
  \item \textbf{(d)} $(T_{ij} - T_{ji})\delta_{ij} = T_{ii} - T_{ii} = 0$.
\end{itemize}`,
          },
          {
            id: 'prob-11-1-2',
            number: '11.2',
            title: 'Permutation Formula for the 3x3 Determinant',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $A$ be any $3\times 3$ matrix. Define $D_{pqr} = \varepsilon_{ijk}A_{pi}A_{qj}A_{rk}$. Prove that $D_{pqr} = (\det A)\,\varepsilon_{pqr}$.`,
            hintTex: String.raw`Check what happens to $D_{pqr}$ when any two indices among $(p,q,r)$ are swapped, then evaluate $D_{123}$.`,
            solutionTex: String.raw`Swapping $p \leftrightarrow q$ and relabeling dummy indices $i \leftrightarrow j$:
$$D_{qpr} = \varepsilon_{ijk}A_{qi}A_{pj}A_{rk} = \varepsilon_{jik}A_{qj}A_{pi}A_{rk} = -\varepsilon_{ijk}A_{pi}A_{qj}A_{rk} = -D_{pqr}.$$
The same sign reversal holds for swapping $(q,r)$ or $(p,r)$, so $D_{pqr}$ is totally antisymmetric in $(p,q,r)$. In 3 dimensions, every totally antisymmetric array of three indices is a scalar multiple of $\varepsilon_{pqr}$: $D_{pqr} = c\,\varepsilon_{pqr}$. Setting $(p,q,r) = (1,2,3)$ gives $c = D_{123} = \varepsilon_{ijk}A_{1i}A_{2j}A_{3k} = \det A$, proving $\varepsilon_{ijk}A_{pi}A_{qj}A_{rk} = (\det A)\varepsilon_{pqr}$.`,
          },
          {
            id: 'prob-11-1-3',
            number: '11.3',
            title: 'Inverting the Dual Axial Vector of an Antisymmetric Matrix',
            difficulty: 'Standard',
            promptTex: String.raw`Suppose $A_{ij} = -\varepsilon_{ijk}\omega_k$ in $\mathbb{R}^3$. Invert this relation to express $\omega_k$ directly in terms of $A_{ij}$, and verify that $(A\mathbf{u})_i = (\boldsymbol{\omega}\times\mathbf{u})_i$ for any vector $\mathbf{u}$.`,
            hintTex: String.raw`Multiply both sides by $\varepsilon_{ijm}$ and apply the double-contraction identity $\varepsilon_{ijm}\varepsilon_{ijk} = 2\delta_{mk}$.`,
            solutionTex: String.raw`Contracting with $\varepsilon_{ijm}$:
$$\varepsilon_{ijm}A_{ij} = -\varepsilon_{ijm}\varepsilon_{ijk}\omega_k = -2\delta_{mk}\omega_k = -2\omega_m \implies \omega_m = -\frac{1}{2}\varepsilon_{ijm}A_{ij}.$$
For any vector $\mathbf{u}$,
$$(A\mathbf{u})_i = A_{ij}u_j = -\varepsilon_{ijk}\omega_k u_j = \varepsilon_{ikj}\omega_k u_j = (\boldsymbol{\omega}\times\mathbf{u})_i.$$
For example, if $A = \begin{pmatrix} 0 & -3 & 2 \\ 3 & 0 & -1 \\ -2 & 1 & 0 \end{pmatrix}$, then $\omega_1 = -\frac{1}{2}(A_{23} - A_{32}) = 1$, $\omega_2 = 2$, $\omega_3 = 3$.`,
          },
          {
            id: 'prob-11-1-4',
            number: '11.4',
            title: 'Divergence and Curl of a Cross Product',
            difficulty: 'Standard',
            promptTex: String.raw`Using index notation and the product rule, prove both identities for smooth 3D vector fields $\mathbf{u}, \mathbf{v}$:
$$\nabla\cdot(\mathbf{u}\times\mathbf{v}) = \mathbf{v}\cdot(\nabla\times\mathbf{u}) - \mathbf{u}\cdot(\nabla\times\mathbf{v}),$$
$$\nabla\times(\mathbf{u}\times\mathbf{v}) = \mathbf{u}(\nabla\cdot\mathbf{v}) - \mathbf{v}(\nabla\cdot\mathbf{u}) + (\mathbf{v}\cdot\nabla)\mathbf{u} - (\mathbf{u}\cdot\nabla)\mathbf{v}.$$`,
            hintTex: String.raw`Apply $\partial_i$ to $\varepsilon_{ijk}u_j v_k$ for the divergence, and expand $\varepsilon_{ijk}\partial_j(\varepsilon_{klm}u_l v_m)$ for the curl.`,
            solutionTex: String.raw`\textbf{Divergence:}
$$\nabla\cdot(\mathbf{u}\times\mathbf{v}) = \partial_i(\varepsilon_{ijk}u_j v_k) = v_k(\varepsilon_{kij}\partial_i u_j) - u_j(\varepsilon_{jik}\partial_i v_k) = \mathbf{v}\cdot(\nabla\times\mathbf{u}) - \mathbf{u}\cdot(\nabla\times\mathbf{v}).$$
\textbf{Curl:} Cycling $k$ to the front ($\varepsilon_{ijk} = \varepsilon_{kij}$):
$$\bigl[\nabla\times(\mathbf{u}\times\mathbf{v})\bigr]_i = \varepsilon_{kij}\varepsilon_{klm}\partial_j(u_l v_m) = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\bigl[(\partial_j u_l)v_m + u_l(\partial_j v_m)\bigr].$$
Expanding the four product-rule terms gives
$$(\partial_j u_i)v_j + u_i(\partial_j v_j) - (\partial_j u_j)v_i - u_j(\partial_j v_i) = \bigl[(\mathbf{v}\cdot\nabla)\mathbf{u} + \mathbf{u}(\nabla\cdot\mathbf{v}) - \mathbf{v}(\nabla\cdot\mathbf{u}) - (\mathbf{u}\cdot\nabla)\mathbf{v}\bigr]_i.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Kronecker Delta Properties',
            formulaTex: String.raw`\delta_{ii} = n, \qquad \delta_{ij}v_j = v_i, \qquad \delta_{ij}\delta_{jk} = \delta_{ik}`,
            conditionNote: String.raw`In $\mathbb{R}^3$, $n = 3$; index sifting replaces $j$ by $i$`,
          },
          {
            name: 'Symmetric–Antisymmetric Decomposition',
            formulaTex: String.raw`T_{ij} = \frac{1}{2}(T_{ij} + T_{ji}) + \frac{1}{2}(T_{ij} - T_{ji}), \qquad S_{ij}A_{ij} = 0`,
            conditionNote: String.raw`Any symmetric tensor contracts to zero with any antisymmetric tensor`,
          },
          {
            name: 'Contracted Epsilon–Delta Identities',
            formulaTex: String.raw`\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}, \qquad \varepsilon_{ijk}\varepsilon_{ijn} = 2\delta_{kn}, \qquad \varepsilon_{ijk}\varepsilon_{ijk} = 6`,
            conditionNote: String.raw`Valid in 3D right-handed Cartesian coordinates`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\delta_{ii} = 1$ instead of $3$ in $\mathbb{R}^3$ (forgetting that repeated indices imply summation over all spatial dimensions).`,
          String.raw`Using the same dummy index letter twice in one factor or letting a single index appear three times in a product term (e.g., $\varepsilon_{ijk}a_j\varepsilon_{klm}b_j c_m$).`,
          String.raw`Applying $\varepsilon_{ijk}\varepsilon_{imn}$ before cycling the shared index into matching positions ($\varepsilon_{jik} = -\varepsilon_{ijk}$, whereas $\varepsilon_{kij} = +\varepsilon_{ijk}$).`,
        ],
      },
      {
        id: '11-2',
        chapterNumber: 11,
        sectionCode: '11.2',
        title: 'Cartesian Tensors, Coordinate Rotations, and Physical Tensor Fields',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['11-1', '3-2', '3-4'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & Quadrupoles',
            context: 'Moment-of-inertia principal axes for rotational spectroscopy and traceless electric quadrupole tensors.',
          },
          {
            pageId: 'crystal-field',
            label: 'Crystal Field & Anisotropy',
            context: 'Rotating anisotropic polarizability, g-tensors, and crystal susceptibility tensors to principal frames.',
          },
        ],
        learningObjectives: [
          String.raw`Write the orthogonal rotation matrix $R$ and the rank-$r$ Cartesian tensor transformation law.`,
          String.raw`Use the Quotient Theorem to establish whether an empirical constitutive matrix is genuinely a Cartesian tensor.`,
          String.raw`Distinguish proper tensors from pseudotensors under improper reflections ($\det R = -1$) and classify isotropic tensors up to rank 4.`,
          String.raw`Construct and diagonalize molecular polarizability, moment-of-inertia, and traceless quadrupole tensors.`,
        ],
        overviewTex: String.raw`A $3\times 3$ table of numbers is **not** automatically a tensor: a genuine physical tensor is defined by how its components transform when the observer rotates the Cartesian axes so that the underlying physical law (like $\boldsymbol{\mu} = \boldsymbol{\alpha}\mathbf{E}$ or $\mathbf{L} = \mathbf{I}\boldsymbol{\omega}$) remains unchanged in space.

In chemistry and materials physics, rotating from a laboratory frame to a molecule-fixed principal-axis frame turns dense rank-2 property arrays into clean diagonal eigenvalues (principal polarizabilities, principal moments of inertia $I_a \le I_b \le I_c$, and quadrupole coupling constants) while leaving **tensor invariants** untouched.`,
        lectureBlocks: [
          {
            id: '11-2-rotations-rank',
            heading: 'Orthogonal Coordinate Rotations and Rank-r Transformation Laws',
            bodyTex: String.raw`Consider two orthonormal Cartesian coordinate frames $Oxyz$ and $Ox'y'z'$ related by an **orthogonal transformation** $R$ ($R^T R = R R^T = I$, equivalently $R_{ki}R_{kj} = \delta_{ij}$ and $R_{ik}R_{jk} = \delta_{ij}$):
$$x'_i = R_{ij}x_j \qquad \Longleftrightarrow \qquad x_j = R_{ij}x'_i, \qquad \text{where } R_{ij} = \hat{\mathbf{e}}'_i \cdot \hat{\mathbf{e}}_j = \frac{\partial x'_i}{\partial x_j}.$$
For a passive counter-clockwise rotation of the $(x,y)$ axes by angle $\theta$ around $z$,
$$R(\theta) = \begin{pmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad \det R(\theta) = +1.$$
A **Cartesian tensor of rank $r$** is an array of $3^r$ components that transforms with one $R$ factor per index:
\begin{itemize}
  \item \textbf{Rank 0 (Scalar):} $\phi' = \phi$ (e.g., temperature, charge, $\mathbf{u}\cdot\mathbf{v}$).
  \item \textbf{Rank 1 (Vector):} $v'_i = R_{ij}v_j$.
  \item \textbf{Rank 2:} $T'_{ij} = R_{ik}R_{jl}T_{kl}$, which in matrix form is $T' = R T R^T$ ($= R T R^{-1}$ because $R$ is orthogonal!).
  \item \textbf{Rank $r$:} $T'_{i_1\dots i_r} = R_{i_1 j_1}\cdots R_{i_r j_r}T_{j_1\dots j_r}$.
\end{itemize}
Because $R^T R = I$, contractions across indices eliminate transformation matrices pairwise. For a rank-2 tensor $T$, the trace $T'_{ii} = R_{ik}R_{il}T_{kl} = \delta_{kl}T_{kl} = T_{kk}$, the Frobenius norm squared $T'_{ij}T'_{ij} = T_{kl}T_{kl}$, the determinant $\det T' = \det T$, and all eigenvalues are coordinate invariants.`,
          },
          {
            id: '11-2-quotient-isotropic',
            heading: 'Quotient Theorem, Pseudotensors, and Isotropic Tensors',
            bodyTex: String.raw`Suppose a physical relation links two known tensors via an unknown coefficient array $A_{ij\dots k}$. The **Quotient Theorem** states that if $B_{i} = A_{ij}v_j$ (or $S = A_{ij}u_i v_j$) produces a genuine tensor (here vector $B_i$ or scalar $S$) for **every arbitrary** choice of test vector(s) $\mathbf{v}$, then $A_{ij}$ itself is guaranteed to transform as a Cartesian tensor.

Orthogonal matrices split into **proper rotations** ($\det R = +1$) and **improper transformations** ($\det R = -1$, such as inversion $R = -I$ or mirror reflections). Using the determinant permutation identity from Section 11.1,
$$R_{ia}R_{jb}R_{kc}\varepsilon_{abc} = (\det R)\,\varepsilon_{ijk}.$$
Consequently, $\varepsilon_{ijk}$ (and cross products $\mathbf{a}\times\mathbf{b}$, angular momentum $\mathbf{L}$, magnetic field $\mathbf{B}$) transforms as a **pseudotensor (or axial tensor)**: under inversion ($R = -I$), a true polar vector reverses sign ($\mathbf{r}' = -\mathbf{r}$), whereas an axial vector $\mathbf{L} = \mathbf{r}\times\mathbf{p}$ does not ($\mathbf{L}' = +\mathbf{L}$).

A tensor whose components are identical in \emph{every} rotated frame ($T'_{i_1\dots i_r} = T_{i_1\dots i_r}$) is **isotropic**:
\begin{itemize}
  \item \textbf{Rank 1:} Only the zero vector $\mathbf{0}$ is isotropic.
  \item \textbf{Rank 2:} Only scalar multiples of the Kronecker delta, $c\,\delta_{ij}$.
  \item \textbf{Rank 3 (proper rotations):} Only scalar multiples of $\varepsilon_{ijk}$ (pseudotensor).
  \item \textbf{Rank 4:} General linear combination of the three delta pairings:
  $$C_{ijkl} = \lambda\,\delta_{ij}\delta_{kl} + \mu\,(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu\,(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}).$$
\end{itemize}`,
          },
          {
            id: '11-2-chemistry-tensors',
            heading: 'Physical Rank-2 Tensors in Chemistry and Principal-Axis Diagonalization',
            bodyTex: String.raw`Linear anisotropic material and molecular responses are naturally rank-2 symmetric tensors:
\begin{itemize}
  \item \textbf{Molecular Polarizability $\alpha_{ij}$:} Induced electric dipole $\mu_i = \alpha_{ij}E_j$, where the energy $U = -\frac{1}{2}E_i \alpha_{ij}E_j$ requires $\alpha_{ij} = \alpha_{ji}$ by mixed second partials $\alpha_{ij} = -\partial^2 U / \partial E_i \partial E_j$.
  \item \textbf{Moment of Inertia $I_{ij}$:} For point masses $m_\alpha$ at $\mathbf{r}_\alpha$,
  $$I_{ij} = \sum_\alpha m_\alpha\bigl(r_\alpha^2 \delta_{ij} - x_{\alpha i}x_{\alpha j}\bigr), \qquad L_i = I_{ij}\omega_j, \qquad T_{\text{rot}} = \frac{1}{2}\omega_i I_{ij}\omega_j.$$
  \item \textbf{Traceless Electric Quadrupole $Q_{ij}$:} For charges $q_\alpha$ (or continuous density $\rho$),
  $$Q_{ij} = \sum_\alpha q_\alpha\bigl(3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij}\bigr) \qquad (Q_{ii} = 0, \text{ traceless by definition}).$$
  \item \textbf{Anisotropic Diffusion $D_{ij}$ / Stress $\sigma_{ij}$:} Fick's flux $J_i = -D_{ij}\partial_j c$ in layered crystals or porous membranes.
\end{itemize}
By the spectral theorem, every real symmetric rank-2 tensor $T_{ij} = T_{ji}$ has three orthogonal **principal axes** where $T' = R T R^T = \operatorname{diag}(\lambda_1, \lambda_2, \lambda_3)$ and all off-diagonal products vanish. Visually, the **representation quadric** $u_i T_{ij} u_j = 1$ forms an ellipsoid (for positive-definite $T$) fixed in space whose semiaxes $1/\sqrt{\lambda_k}$ point along those principal directions.`,
          },
        ],
        visualId: 'tensor-cartesian-transform',
        workedExamples: [
          {
            id: 'ex-11-2-1',
            number: 'Example 11.2.1',
            title: String.raw`Inertia Tensor of a Planar Bent Triatomic Molecule and Rotation`,
            promptTex: String.raw`A model bent triatomic molecule in the $xy$-plane has central mass $M = 2$ at $(0, -1, 0)$ and two identical outer atoms $m = 1$ at $(\pm 1, +1, 0)$ (so the center of mass lies at $(0, 0, 0)$). Compute its inertia tensor $I_{ij}$, verify the planar identity $I_{zz} = I_{xx} + I_{yy}$, and evaluate $I'$ after rotating the $(x,y)$ axes by $\theta = 30^\circ$ about $z$.`,
            solutionTex: String.raw`From $I_{ij} = \sum_\alpha m_\alpha (r_\alpha^2 \delta_{ij} - x_{\alpha i}x_{\alpha j})$ with $z_\alpha = 0$ for all three atoms:
$$I_{xx} = \sum_\alpha m_\alpha y_\alpha^2 = 2(-1)^2 + 1(1)^2 + 1(1)^2 = 4,$$
$$I_{yy} = \sum_\alpha m_\alpha x_\alpha^2 = 2(0)^2 + 1(1)^2 + 1(-1)^2 = 2,$$
$$I_{zz} = \sum_\alpha m_\alpha (x_\alpha^2 + y_\alpha^2) = 2(1) + 1(2) + 1(2) = 6.$$
Notice $I_{zz} = 4 + 2 = I_{xx} + I_{yy}$ (perpendicular-axis theorem), and by $x \to -x$ symmetry, $I_{xy} = -\sum m_\alpha x_\alpha y_\alpha = 0$, $I_{xz} = I_{yz} = 0$. Thus the body axes are already principal axes: $I = \operatorname{diag}(4, 2, 6)$.

Rotating $(x,y)$ by $\theta = 30^\circ$ ($c = \frac{\sqrt{3}}{2}$, $s = \frac{1}{2}$) via $I' = R I R^T$:
$$I'_{11} = c^2 I_{xx} + s^2 I_{yy} = \frac{3}{4}(4) + \frac{1}{4}(2) = 3.5,$$
$$I'_{22} = s^2 I_{xx} + c^2 I_{yy} = \frac{1}{4}(4) + \frac{3}{4}(2) = 2.5,$$
$$I'_{12} = (I_{yy} - I_{xx})cs = (2 - 4)\frac{\sqrt{3}}{4} = -\frac{\sqrt{3}}{2} \approx -0.8660,$$
while $I'_{33} = 6$ stays fixed. Both $\operatorname{Tr}(I') = 3.5 + 2.5 + 6 = 12$ and $\det(I') = (3.5\cdot 2.5 - 0.75)\cdot 6 = 48$ match the unrotated frame.`,
          },
          {
            id: 'ex-11-2-2',
            number: 'Example 11.2.2',
            title: String.raw`Diagonalizing an Anisotropic Molecular Polarizability Tensor`,
            promptTex: String.raw`In an arbitrary lab frame, the planar polarizability tensor (in $\text{\AA}^3$) of a molecule is $\alpha = \begin{pmatrix} 2.2 & 0.6 \\ 0.6 & 1.0 \end{pmatrix}$. Find the rotation angle $\theta_p$ that aligns the axes with the principal directions ($\alpha'_{12} = 0$), compute the principal polarizabilities $\alpha_1, \alpha_2$, and check the invariant isotropic mean $\bar{\alpha}$.`,
            solutionTex: String.raw`Under axis rotation $x' = R(\theta)x$, the off-diagonal component transforms as
$$\alpha'_{12}(\theta) = (\alpha_{22} - \alpha_{11})\sin\theta\cos\theta + (\cos^2\theta - \sin^2\theta)\alpha_{12} = -\frac{\alpha_{11} - \alpha_{22}}{2}\sin(2\theta) + \alpha_{12}\cos(2\theta).$$
Setting $\alpha'_{12}(\theta_p) = 0$ gives
$$\tan(2\theta_p) = \frac{2\alpha_{12}}{\alpha_{11} - \alpha_{22}} = \frac{2(0.6)}{2.2 - 1.0} = 1.0 \implies 2\theta_p = 45^\circ \implies \theta_p = 22.5^\circ.$$
Evaluating the eigenvalues directly (or plugging $\cos 45^\circ = \sin 45^\circ = \frac{1}{\sqrt{2}}$ into $\alpha'_{11}, \alpha'_{22}$):
$$\alpha_{1,2} = \frac{\alpha_{11} + \alpha_{22}}{2} \pm \sqrt{\left(\frac{\alpha_{11} - \alpha_{22}}{2}\right)^2 + \alpha_{12}^2} = 1.6 \pm \sqrt{0.6^2 + 0.6^2} = 1.6 \pm 0.6\sqrt{2}.$$
Hence $\alpha_1 \approx 2.4485\,\text{\AA}^3$ and $\alpha_2 \approx 0.7515\,\text{\AA}^3$, with invariant mean polarizability $\bar{\alpha} = \frac{1}{2}(\alpha_1 + \alpha_2) = 1.6\,\text{\AA}^3$ and determinant $2.2(1.0) - 0.6^2 = 1.84\,\text{\AA}^6$.`,
          },
          {
            id: 'ex-11-2-3',
            number: 'Example 11.2.3',
            title: String.raw`Quotient Theorem Proof and Pseudotensor Behavior Under Inversion`,
            promptTex: String.raw`(a) Suppose current density $\mathbf{J}$ and electric field $\mathbf{E}$ are genuine rank-1 vectors related by $J_i = \sigma_{ij}E_j$ in every Cartesian frame. Prove by the Quotient Theorem that $\sigma_{ij}$ is a rank-2 tensor. (b) Show how the magnetic field $\mathbf{B} = \nabla\times\mathbf{A}$ (from polar vector potential $\mathbf{A}$) behaves under spatial inversion $R = -I$.`,
            solutionTex: String.raw`\textbf{(a)} In the primed frame, $J'_i = \sigma'_{ij}E'_j$. Since $J_k$ and $E_l$ are vectors, $J'_i = R_{ik}J_k = R_{ik}\sigma_{kl}E_l$ and $E_l = R_{jl}E'_j$ (using $R^{-1} = R^T$). Substituting $E_l$ gives
$$\sigma'_{ij}E'_j = R_{ik}R_{jl}\sigma_{kl}E'_j \implies \bigl(\sigma'_{ij} - R_{ik}R_{jl}\sigma_{kl}\bigr)E'_j = 0.$$
Because $\mathbf{E}'$ can be chosen arbitrarily along each basis vector $\hat{\mathbf{e}}'_m$ ($E'_j = \delta_{jm}$), the parenthesized factor must vanish for every $(i,j)$:
$$\sigma'_{ij} = R_{ik}R_{jl}\sigma_{kl}.$$
Thus $\sigma_{ij}$ is a true rank-2 Cartesian tensor.

\textbf{(b)} Under spatial inversion $x'_i = -x_i$ ($R_{ij} = -\delta_{ij}$, $\det R = -1$), $\partial'_j = -\partial_j$ and $A'_k = -A_k$, whereas $\varepsilon_{ijk}$ is fixed numerically as $+1/-1$. Therefore
$$B'_i = \varepsilon_{ijk}\partial'_j A'_k = \varepsilon_{ijk}(-\partial_j)(-A_k) = +B_i.$$
If $B$ had been a polar vector, inversion would have produced $B'_i = -B_i$. The extra minus sign difference equals $\det R = -1$, confirming $\mathbf{B}$ is an **axial vector (pseudovector)**.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-2-1',
            number: '11.5',
            title: '45-Degree Tensor Rotation and Invariants',
            difficulty: 'Foundational',
            promptTex: String.raw`Given the rank-2 Cartesian tensor $T = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$, compute $T'$ in coordinates rotated counter-clockwise by $\theta = 45^\circ$ ($x' = R x$). Verify explicitly that $\operatorname{Tr}(T') = \operatorname{Tr}(T)$ and $\det(T') = \det(T)$.`,
            hintTex: String.raw`Use $R(45^\circ) = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ and $T' = R T R^T$.`,
            solutionTex: String.raw`With $c = s = \frac{1}{\sqrt{2}}$:
$$R T = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix} = \frac{1}{\sqrt{2}}\begin{pmatrix} 7 & 3 \\ -3 & -1 \end{pmatrix}.$$
Multiplying on the right by $R^T = \frac{1}{\sqrt{2}}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$:
$$T' = \frac{1}{2}\begin{pmatrix} 7+3 & -7+3 \\ -3-1 & 3-1 \end{pmatrix} = \begin{pmatrix} 5 & -2 \\ -2 & 1 \end{pmatrix}.$$
Trace: $\operatorname{Tr}(T') = 5 + 1 = 6 = \operatorname{Tr}(T)$. Determinant: $\det(T') = 5(1) - (-2)^2 = 1 = \det(T)$.`,
          },
          {
            id: 'prob-11-2-2',
            number: '11.6',
            title: 'Traceless Electric Quadrupole Tensor of Linear CO2',
            difficulty: 'Standard',
            promptTex: String.raw`Model a linear $\text{CO}_2$-like molecule along the $z$-axis with point charges $+q$ at $(0, 0, \pm d)$ and $-2q$ at $(0, 0, 0)$. Compute all components of the traceless quadrupole tensor $Q_{ij} = \sum_\alpha q_\alpha (3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij})$ and verify $Q_{ii} = 0$.`,
            hintTex: String.raw`Only the two outer charges have $r_\alpha \neq 0$, with $x = y = 0$ and $z = \pm d$.`,
            solutionTex: String.raw`The central charge at the origin contributes $0$. For the two $+q$ charges at $(0, 0, \pm d)$, $r_\alpha^2 = d^2$ and $z_\alpha^2 = d^2$:
$$Q_{zz} = (+q)(3d^2 - d^2) + (+q)(3d^2 - d^2) = 4qd^2,$$
$$Q_{xx} = Q_{yy} = (+q)(0 - d^2) + (+q)(0 - d^2) = -2qd^2.$$
All off-diagonal components vanish since $x_\alpha = y_\alpha = 0$. Thus $Q = \operatorname{diag}(-2qd^2, -2qd^2, 4qd^2)$, and $\operatorname{Tr}(Q) = (-2 - 2 + 4)qd^2 = 0$.`,
          },
          {
            id: 'prob-11-2-3',
            number: '11.7',
            title: 'Bilinear Form Quotient Theorem',
            difficulty: 'Derivation',
            promptTex: String.raw`Suppose $S = A_{ij}u_i v_j$ yields a frame-invariant scalar ($S' = S$) for **every** pair of Cartesian vectors $\mathbf{u}, \mathbf{v}$. Prove that $A_{ij}$ must transform as a rank-2 Cartesian tensor.`,
            hintTex: String.raw`Express $u_k = R_{ik}u'_i$ and $v_l = R_{jl}v'_j$ inside $A'_{ij}u'_i v'_j = A_{kl}u_k v_l$.`,
            solutionTex: String.raw`By invariance of the scalar, $A'_{ij}u'_i v'_j = A_{kl}u_k v_l$. Substituting the inverse orthogonal relations $u_k = R_{ik}u'_i$ and $v_l = R_{jl}v'_j$:
$$A'_{ij}u'_i v'_j = A_{kl}R_{ik}R_{jl}u'_i v'_j \implies \bigl(A'_{ij} - R_{ik}R_{jl}A_{kl}\bigr)u'_i v'_j = 0.$$
Since $\mathbf{u}'$ and $\mathbf{v}'$ are completely arbitrary (set $u'_i = \delta_{ia}$, $v'_j = \delta_{jb}$ for any chosen $a, b \in \{1, 2, 3\}$), every component vanishes: $A'_{ab} = R_{ak}R_{bl}A_{kl}$. Hence $A_{ij}$ is a rank-2 Cartesian tensor.`,
          },
          {
            id: 'prob-11-2-4',
            number: '11.8',
            title: 'Isotropic Hooke Elasticity Tensor and Bulk Modulus',
            difficulty: 'Standard',
            promptTex: String.raw`An isotropic elastic solid relates symmetric stress $\sigma_{ij}$ to symmetric strain $\epsilon_{kl}$ via $\sigma_{ij} = C_{ijkl}\epsilon_{kl}$, where $C_{ijkl}$ is the general rank-4 isotropic tensor. Show that $\sigma_{ij} = \lambda\,\epsilon_{kk}\delta_{ij} + 2\mu\,\epsilon_{ij}$, and for isotropic compression $\epsilon_{ij} = \frac{1}{3}\frac{\Delta V}{V}\delta_{ij}$ with pressure $p = -\frac{1}{3}\sigma_{ii}$, deduce the bulk modulus $K = -p/(\Delta V/V)$.`,
            hintTex: String.raw`Use symmetry $\epsilon_{kl} = \epsilon_{lk}$ to simplify the $\mu$ and $\nu$ terms in $C_{ijkl}$.`,
            solutionTex: String.raw`Contracting $C_{ijkl} = \lambda\delta_{ij}\delta_{kl} + \mu(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk})$ with symmetric $\epsilon_{kl} = \epsilon_{lk}$:
- The $\lambda$ term gives $\lambda\delta_{ij}\epsilon_{kk}$.
- The $\mu$ term gives $\mu(\epsilon_{ij} + \epsilon_{ji}) = 2\mu\epsilon_{ij}$.
- The $\nu$ term gives $\nu(\epsilon_{ij} - \epsilon_{ji}) = 0$.
Thus $\sigma_{ij} = \lambda\epsilon_{kk}\delta_{ij} + 2\mu\epsilon_{ij}$.

For isotropic compression $\epsilon_{ij} = \frac{\theta}{3}\delta_{ij}$ ($\theta = \Delta V/V$, so $\epsilon_{kk} = \theta$):
$$\sigma_{ij} = \left(\lambda + \frac{2}{3}\mu\right)\theta\,\delta_{ij} \implies p = -\frac{1}{3}\sigma_{ii} = -\left(\lambda + \frac{2}{3}\mu\right)\frac{\Delta V}{V},$$
giving the bulk modulus $K = \lambda + \frac{2}{3}\mu$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Rank-r Cartesian Tensor Transformation',
            formulaTex: String.raw`T'_{i_1\dots i_r} = R_{i_1 j_1}\cdots R_{i_r j_r} T_{j_1\dots j_r}, \qquad T' = R T R^T \text{ (rank 2)}`,
            conditionNote: String.raw`Valid for orthogonal transformations $R^T R = I$ ($x'_i = R_{ij}x_j$)`,
          },
          {
            name: 'Proper vs. Improper Levi-Civita Rule',
            formulaTex: String.raw`R_{ia}R_{jb}R_{kc}\varepsilon_{abc} = (\det R)\,\varepsilon_{ijk}`,
            conditionNote: String.raw`$\det R = +1$ for pure rotations; $\det R = -1$ reveals pseudotensors`,
          },
          {
            name: 'Isotropic Rank-4 Tensor & Molecular Quadrupole',
            formulaTex: String.raw`C_{ijkl} = \lambda\delta_{ij}\delta_{kl} + \mu(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}), \quad Q_{ij} = \sum_\alpha q_\alpha(3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij})`,
            conditionNote: String.raw`For symmetric strain $\epsilon_{kl}$, the $\nu$ antisymmetric piece vanishes identically`,
          },
        ],
        commonMistakes: [
          String.raw`Transforming a rank-2 tensor with $R^T T R$ when $x' = Rx$ calls for $T' = R T R^T$ (swapping active/passive signs flips the off-diagonal sign of $T'_{12}$).`,
          String.raw`Using $T'_{ij} = R_{ik}R_{jl}T_{kl}$ under **non-orthogonal** or nonlinear coordinate changes (like skewed crystal axes or polar coordinates), where $R^T \neq R^{-1}$ and general Jacobians are required.`,
          String.raw`Treating axial vectors (torque, angular momentum, magnetic field) as ordinary polar vectors under mirror reflections or spatial inversion.`,
        ],
      },
      {
        id: '11-3',
        chapterNumber: 11,
        sectionCode: '11.3',
        title: 'General Coordinates, Metric Tensor, Covariant and Contravariant Components',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['11-2', '7-4'],
        chemistryConnections: [
          {
            pageId: 'crystal-field',
            label: 'Crystal Lattices & Reciprocal Space',
            context: 'Direct vs. reciprocal lattice bases in monoclinic/triclinic unit cells and X-ray Bragg plane d-spacings.',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Internal Coordinates & Vibrations',
            context: 'Non-orthogonal bond-stretch and valence-angle coordinates in Wilson G-matrix vibrational analysis.',
          },
        ],
        learningObjectives: [
          String.raw`Construct the tangent covariant basis $\mathbf{e}_i = \partial\mathbf{r}/\partial q^i$ and dual reciprocal contravariant basis $\mathbf{e}^i = \nabla q^i$.`,
          String.raw`Distinguish contravariant ($v^i$) from covariant ($\omega_i$) transformation laws under general invertible coordinate maps.`,
          String.raw`Compute the metric tensor $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$, its inverse $g^{ij}$, and the volume factor $\sqrt{g}$.`,
          String.raw`Raise and lower indices with $g^{ij}$ and $g_{ij}$, and calculate real-space distances and Bragg $d_{hkl}$ spacings in skewed crystal lattices.`,
        ],
        overviewTex: String.raw`In Cartesian coordinates, coordinate axes are perpendicular unit vectors, so there is no difference between superscripts and subscripts. The moment we step onto curved coordinates $(r,\theta,\phi)$ or skewed triclinic/monoclinic crystal unit cells $(\mathbf{a}, \mathbf{b}, \mathbf{c})$, two distinct dual bases emerge: **covariant tangent vectors** $\mathbf{e}_i$ parallel to the coordinate curves, and **contravariant reciprocal vectors** $\mathbf{e}^i$ perpendicular to coordinate surfaces.

Bridging these two representations is the symmetric **metric tensor** $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$, which stores all local lengths and angles and generalizes the dot product, volume element, and reciprocal-lattice crystallography in one unified framework.`,
        lectureBlocks: [
          {
            id: '11-3-bases-jacobians',
            heading: 'Covariant Tangent Basis, Reciprocal Dual Basis, and General Transformations',
            bodyTex: String.raw`Let $\mathbf{r}(q^1, q^2, q^3)$ parametrize 3D space in general invertible coordinates $q^i$ (by convention, curvilinear coordinates $q^i$ wear **superscripts**). The total differential $d\mathbf{r} = \frac{\partial\mathbf{r}}{\partial q^i}\,dq^i$ defines the **covariant (tangent) basis** $\mathbf{e}_i$:
$$\mathbf{e}_i = \frac{\partial\mathbf{r}}{\partial q^i}, \qquad \mathbf{e}^i = \nabla q^i.$$
By the multivariable chain rule $\frac{\partial q^i}{\partial x^a}\frac{\partial x^a}{\partial q^j} = \delta^i_j$, these two sets form a **biorthogonal dual pair**:
$$\mathbf{e}^i \cdot \mathbf{e}_j = \delta^i_j.$$
Geometrically, $\mathbf{e}_1$ points along the $q^1$-curve, whereas the reciprocal vector $\mathbf{e}^1$ stands **perpendicular** to both $\mathbf{e}_2$ and $\mathbf{e}_3$ ($\mathbf{e}^1 \propto \mathbf{e}_2 \times \mathbf{e}_3$).

Any physical vector $\mathbf{v}$ can be expanded in either basis:
$$\mathbf{v} = v^i\mathbf{e}_i = v_i\mathbf{e}^i, \qquad \text{with } v^i = \mathbf{v}\cdot\mathbf{e}^i \text{ (contravariant)}, \quad v_i = \mathbf{v}\cdot\mathbf{e}_i \text{ (covariant)}.$$
Under a smooth change of coordinates $q^j \mapsto q'^i(q)$, basis vectors and components transform by the Jacobian matrix $J^i_j = \frac{\partial q'^i}{\partial q^j}$ and its inverse $\bar{J}^j_i = \frac{\partial q^j}{\partial q'^i}$:
$$\mathbf{e}'_i = \frac{\partial q^j}{\partial q'^i}\mathbf{e}_j, \qquad v'^i = \frac{\partial q'^i}{\partial q^j}v^j \quad (\text{contravariant}),$$
$$\mathbf{e}'^i = \frac{\partial q'^i}{\partial q^j}\mathbf{e}^j, \qquad \omega'_i = \frac{\partial q^j}{\partial q'^i}\omega_j \quad (\text{covariant}).$$
In short: **co-variant** objects transform with the same partial matrix $\frac{\partial q^j}{\partial q'^i}$ as the basis $\mathbf{e}_i$, while **contra-variant** components transform inversely (like $dq'^i = \frac{\partial q'^i}{\partial q^j}dq^j$) so that $\mathbf{v} = v^i\mathbf{e}_i$ stays invariant!`,
          },
          {
            id: '11-3-metric-raising',
            heading: 'The Metric Tensor, Raising and Lowering Indices, and Volume Elements',
            bodyTex: String.raw`The **covariant metric tensor** $g_{ij}$ and **contravariant (inverse) metric tensor** $g^{ij}$ record the inner products of the bases:
$$g_{ij} = \mathbf{e}_i \cdot \mathbf{e}_j = g_{ji}, \qquad g^{ij} = \mathbf{e}^i \cdot \mathbf{e}^j = g^{ji}, \qquad g^{ik}g_{kj} = \delta^i_j.$$
Inserting $d\mathbf{r} = \mathbf{e}_i\,dq^i$ yields the **arc-length squared (first fundamental form)**:
$$ds^2 = d\mathbf{r}\cdot d\mathbf{r} = g_{ij}\,dq^i\,dq^j.$$
For **orthogonal coordinates**, $g_{ij} = \operatorname{diag}(h_1^2, h_2^2, h_3^2)$ where $h_i = |\mathbf{e}_i|$ are the scale factors of Chapter 7, and $g^{ij} = \operatorname{diag}(h_1^{-2}, h_2^{-2}, h_3^{-2})$.

The metric converts seamlessly between contravariant and covariant components (**raising and lowering indices**):
$$v_i = \mathbf{v}\cdot\mathbf{e}_i = (v^j\mathbf{e}_j)\cdot\mathbf{e}_i = g_{ij}v^j, \qquad v^i = g^{ij}v_j.$$
Dot products and squared lengths become completely coordinate-independent contractions:
$$\mathbf{u}\cdot\mathbf{v} = u_i v^i = u^i g_{ij} v^j = u_i g^{ij} v_j, \qquad \|\mathbf{v}\|^2 = v_i v^i.$$
Finally, because the Jacobian $J$ of Cartesian $(x,y,z)$ with respect to $(q^1, q^2, q^3)$ satisfies $g_{ij} = (J^T J)_{ij}$, taking determinants yields $g \equiv \det[g_{ij}] = (\det J)^2$, giving the invariant **volume element**:
$$d\tau = \sqrt{g}\,dq^1\,dq^2\,dq^3.$$`,
          },
          {
            id: '11-3-crystallography',
            heading: 'Non-Orthogonal Crystal Unit Cells and Reciprocal Bragg Spacing',
            bodyTex: String.raw`A general triclinic crystal cell has basis vectors $\mathbf{e}_1 = \mathbf{a}, \mathbf{e}_2 = \mathbf{b}, \mathbf{e}_3 = \mathbf{c}$ of lengths $a, b, c$ and interaxial angles $\alpha = \angle(\mathbf{b},\mathbf{c})$, $\beta = \angle(\mathbf{a},\mathbf{c})$, $\gamma = \angle(\mathbf{a},\mathbf{b})$. Its direct-space **metric tensor** is immediately
$$g_{ij} = \begin{pmatrix} a^2 & ab\cos\gamma & ac\cos\beta \\ ab\cos\gamma & b^2 & bc\cos\alpha \\ ac\cos\beta & bc\cos\alpha & c^2 \end{pmatrix},$$
with cell volume $V_{\text{cell}} = \sqrt{\det g}$. A displacement $\mathbf{r} = u^1\mathbf{a} + u^2\mathbf{b} + u^3\mathbf{c}$ in fractional coordinates $(u^1, u^2, u^3)$ has exact bond distance $d = \sqrt{u^i g_{ij} u^j}$.

In X-ray diffraction (crystallographic convention $\mathbf{a}^{*i}\cdot\mathbf{a}_j = \delta^i_j$, noting that physicists' wavevector convention adds a $2\pi$ factor), the reciprocal basis vectors are precisely the **contravariant dual basis** $\mathbf{e}^i = \mathbf{a}^{*i}$! Consequently, the reciprocal vector $\mathbf{G}_{hkl} = h\mathbf{e}^1 + k\mathbf{e}^2 + l\mathbf{e}^3$ normal to the $(hkl)$ Miller planes has squared magnitude equal to $d_{hkl}^{-2}$:
$$\frac{1}{d_{hkl}^2} = \|\mathbf{G}_{hkl}\|^2 = h_i g^{ij} h_j, \qquad (h_1, h_2, h_3) = (h, k, l).$$
Similarly, in vibrational spectroscopy, the Wilson $\mathbf{G}$ matrix of internal coordinates is formed directly from the contravariant metric $g^{ij}$ weighted by reciprocal atomic masses.`,
          },
        ],
        visualId: 'tensor-general-metric',
        workedExamples: [
          {
            id: 'ex-11-3-1',
            number: 'Example 11.3.1',
            title: String.raw`Monoclinic Crystal Metric Tensor and Bragg d-Spacing`,
            promptTex: String.raw`A monoclinic crystal lattice has cell parameters $a, b, c$ with $\alpha = \gamma = 90^\circ$ and $\beta \neq 90^\circ$. Compute the metric tensor $g_{ij}$, the unit-cell volume $\sqrt{g}$, the inverse metric $g^{ij}$, and the exact $(hkl)$ Bragg spacing formula $d_{hkl}^{-2}$.`,
            solutionTex: String.raw`Since $\cos\alpha = \cos\gamma = 0$, the direct metric tensor is
$$g_{ij} = \begin{pmatrix} a^2 & 0 & ac\cos\beta \\ 0 & b^2 & 0 \\ ac\cos\beta & 0 & c^2 \end{pmatrix}.$$
Expanding the determinant along the second row gives
$$g = b^2\bigl(a^2 c^2 - a^2 c^2\cos^2\beta\bigr) = a^2 b^2 c^2 \sin^2\beta \implies V_{\text{cell}} = \sqrt{g} = abc\sin\beta.$$
Inverting the $(1,3)$ $2\times 2$ block yields the reciprocal metric tensor:
$$g^{ij} = \begin{pmatrix} \dfrac{1}{a^2\sin^2\beta} & 0 & -\dfrac{\cos\beta}{ac\sin^2\beta} \\[6pt] 0 & \dfrac{1}{b^2} & 0 \\[6pt] -\dfrac{\cos\beta}{ac\sin^2\beta} & 0 & \dfrac{1}{c^2\sin^2\beta} \end{pmatrix}.$$
Evaluating $d_{hkl}^{-2} = h_i g^{ij} h_j$ for $(h_1, h_2, h_3) = (h, k, l)$ gives the standard monoclinic Bragg formula:
$$\frac{1}{d_{hkl}^2} = \frac{h^2}{a^2\sin^2\beta} + \frac{k^2}{b^2} + \frac{l^2}{c^2\sin^2\beta} - \frac{2hl\cos\beta}{ac\sin^2\beta}.$$`,
          },
          {
            id: 'ex-11-3-2',
            number: 'Example 11.3.2',
            title: String.raw`Spherical Coordinates: Metric, Volume Element, and Coordinate vs. Physical Components`,
            promptTex: String.raw`For spherical coordinates $(q^1, q^2, q^3) = (r, \theta, \phi)$ with $\mathbf{r} = (r\sin\theta\cos\phi, r\sin\theta\sin\phi, r\cos\theta)$, find $\mathbf{e}_i$, $g_{ij}$, $g^{ij}$, $\sqrt{g}$, and relate coordinate contravariant velocity components $(\dot{r}, \dot{\theta}, \dot{\phi})$ to physical speed components $(v^{\hat{r}}, v^{\hat{\theta}}, v^{\hat{\phi}})$.`,
            solutionTex: String.raw`Computing $\mathbf{e}_i = \partial\mathbf{r}/\partial q^i$:
$$\mathbf{e}_r = \hat{\mathbf{e}}_r, \qquad \mathbf{e}_\theta = r\hat{\mathbf{e}}_\theta, \qquad \mathbf{e}_\phi = r\sin\theta\,\hat{\mathbf{e}}_\phi.$$
Because the unit vectors $(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta, \hat{\mathbf{e}}_\phi)$ are mutually orthonormal,
$$g_{ij} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & r^2 & 0 \\ 0 & 0 & r^2\sin^2\theta \end{pmatrix}, \qquad g^{ij} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & r^{-2} & 0 \\ 0 & 0 & (r\sin\theta)^{-2} \end{pmatrix}, \qquad \sqrt{g} = r^2\sin\theta.$$
Thus $d\tau = \sqrt{g}\,dr\,d\theta\,d\phi = r^2\sin\theta\,dr\,d\theta\,d\phi$.

For velocity $\mathbf{v} = \dot{r}\mathbf{e}_r + \dot{\theta}\mathbf{e}_\theta + \dot{\phi}\mathbf{e}_\phi$, the coordinate contravariant components are $(v^r, v^\theta, v^\phi) = (\dot{r}, \dot{\theta}, \dot{\phi})$, while the **covariant** components are $(v_r, v_\theta, v_\phi) = (\dot{r}, r^2\dot{\theta}, r^2\sin^2\theta\,\dot{\phi})$ (note $v_\phi$ is angular momentum per unit mass!). Expanding in the unit orthonormal basis $\hat{\mathbf{e}}_i = \mathbf{e}_i / \sqrt{g_{ii}}$ gives the physical components
$$v^{\hat{r}} = \dot{r}, \qquad v^{\hat{\theta}} = r\dot{\theta}, \qquad v^{\hat{\phi}} = r\sin\theta\,\dot{\phi},$$
with invariant speed squared $\|\mathbf{v}\|^2 = v_i v^i = \dot{r}^2 + r^2\dot{\theta}^2 + r^2\sin^2\theta\,\dot{\phi}^2$.`,
          },
          {
            id: 'ex-11-3-3',
            number: 'Example 11.3.3',
            title: String.raw`Index Lowering and Raising in a Skewed 2D Basis`,
            promptTex: String.raw`In the $xy$-plane, let $\mathbf{e}_1 = (1, 0)$ and $\mathbf{e}_2 = (2\cos 60^\circ, 2\sin 60^\circ) = (1, \sqrt{3})$. Find $g_{ij}$, $g^{ij}$, the dual basis $(\mathbf{e}^1, \mathbf{e}^2)$, and compute both $v_i$ and $\|\mathbf{v}\|^2$ for $\mathbf{v} = 3\mathbf{e}_1 + \mathbf{e}_2$.`,
            solutionTex: String.raw`Computing $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$:
$$g_{11} = 1, \qquad g_{12} = g_{21} = 1, \qquad g_{22} = 1^2 + (\sqrt{3})^2 = 4 \implies g_{ij} = \begin{pmatrix} 1 & 1 \\ 1 & 4 \end{pmatrix}.$$
With $\det g = 4 - 1 = 3$, the inverse metric is
$$g^{ij} = \frac{1}{3}\begin{pmatrix} 4 & -1 \\ -1 & 1 \end{pmatrix}.$$
Using $\mathbf{e}^i = g^{ij}\mathbf{e}_j$:
$$\mathbf{e}^1 = \frac{4}{3}\mathbf{e}_1 - \frac{1}{3}\mathbf{e}_2 = \left(1, -\frac{1}{\sqrt{3}}\right), \qquad \mathbf{e}^2 = -\frac{1}{3}\mathbf{e}_1 + \frac{1}{3}\mathbf{e}_2 = \left(0, \frac{1}{\sqrt{3}}\right).$$
Check biorthogonality: $\mathbf{e}^1\cdot\mathbf{e}_2 = 1(1) - \frac{1}{\sqrt{3}}(\sqrt{3}) = 0$ and $\mathbf{e}^1\cdot\mathbf{e}_1 = 1$.

Here $\mathbf{v} = 3\mathbf{e}_1 + 1\mathbf{e}_2$ has contravariant components $(v^1, v^2) = (3, 1)$. Lowering the index with $v_i = g_{ij}v^j$:
$$v_1 = 1(3) + 1(1) = 4, \qquad v_2 = 1(3) + 4(1) = 7.$$
Then $\|\mathbf{v}\|^2 = v_i v^i = 4(3) + 7(1) = 19$, which matches the Cartesian vector $\mathbf{v} = (4, \sqrt{3})$ ($4^2 + 3 = 19$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-3-1',
            number: '11.9',
            title: '2D Hexagonal Lattice Metric and Dual Basis',
            difficulty: 'Foundational',
            promptTex: String.raw`A 2D hexagonal (graphene-like) lattice has primitive vectors $|\mathbf{e}_1| = |\mathbf{e}_2| = a$ separated by $\gamma = 60^\circ$. Compute $g_{ij}$, $g^{ij}$, the dual vectors $\mathbf{e}^1, \mathbf{e}^2$ in terms of $\mathbf{e}_1, \mathbf{e}_2$, and the squared length of the vector with contravariant indices $(v^1, v^2) = (1, 2)$.`,
            hintTex: String.raw`Here $g_{12} = a^2\cos 60^\circ = \frac{1}{2}a^2$ and $\det g = \frac{3}{4}a^4$.`,
            solutionTex: String.raw`The metric and inverse metric are
$$g_{ij} = a^2\begin{pmatrix} 1 & 1/2 \\ 1/2 & 1 \end{pmatrix}, \qquad g^{ij} = \frac{1}{a^2}\begin{pmatrix} 4/3 & -2/3 \\ -2/3 & 4/3 \end{pmatrix}.$$
Thus $\mathbf{e}^1 = \frac{2}{3a^2}(2\mathbf{e}_1 - \mathbf{e}_2)$ and $\mathbf{e}^2 = \frac{2}{3a^2}(-\mathbf{e}_1 + 2\mathbf{e}_2)$. For $(v^1, v^2) = (1, 2)$, lowering gives $v_1 = a^2(1 + 1) = 2a^2$ and $v_2 = a^2(\frac{1}{2} + 2) = \frac{5}{2}a^2$, so $\|\mathbf{v}\|^2 = v_i v^i = 2a^2(1) + \frac{5}{2}a^2(2) = 7a^2$.`,
          },
          {
            id: 'prob-11-3-2',
            number: '11.10',
            title: 'Cylindrical Metric and Converting Force Components',
            difficulty: 'Standard',
            promptTex: String.raw`In cylindrical coordinates $(q^1, q^2, q^3) = (\rho, \phi, z)$ ($x = \rho\cos\phi$, $y = \rho\sin\phi$, $z = z$), compute $g_{ij}$, $g^{ij}$, and $\sqrt{g}$. Given a uniform force $\mathbf{F} = F_0\hat{\mathbf{i}}$, determine both its covariant components $(F_\rho, F_\phi, F_z)$ and contravariant components $(F^\rho, F^\phi, F^z)$.`,
            hintTex: String.raw`Use $F_i = \mathbf{F}\cdot\mathbf{e}_i$ and raise indices via $F^i = g^{ij}F_j$.`,
            solutionTex: String.raw`Computing $\mathbf{e}_\rho = (\cos\phi, \sin\phi, 0)$, $\mathbf{e}_\phi = (-\rho\sin\phi, \rho\cos\phi, 0)$, $\mathbf{e}_z = (0, 0, 1)$:
$$g_{ij} = \operatorname{diag}(1, \rho^2, 1), \qquad g^{ij} = \operatorname{diag}(1, \rho^{-2}, 1), \qquad \sqrt{g} = \rho.$$
Dotting $\mathbf{F} = (F_0, 0, 0)$ with $\mathbf{e}_i$ gives the **covariant** generalized forces
$$F_\rho = F_0\cos\phi, \qquad F_\phi = -F_0\rho\sin\phi, \qquad F_z = 0.$$
Notice $F_\phi$ has dimensions of torque ($\mathbf{r}\times\mathbf{F}$)! Raising with $g^{ij}$ gives the **contravariant** components
$$F^\rho = F_0\cos\phi, \qquad F^\phi = -\frac{F_0\sin\phi}{\rho}, \qquad F^z = 0.$$`,
          },
          {
            id: 'prob-11-3-3',
            number: '11.11',
            title: 'Invariance of Contraction Under Nonlinear Coordinate Change',
            difficulty: 'Derivation',
            promptTex: String.raw`Using only the covariant and contravariant Jacobian transformation laws, prove that $A_i B^i$ is a true scalar invariant ($A'_k B'^k = A_i B^i$) under any smooth invertible change of coordinates $q^i \mapsto q'^k(q)$.`,
            hintTex: String.raw`Invoke the multivariable chain rule $\dfrac{\partial q^i}{\partial q'^k}\dfrac{\partial q'^k}{\partial q^j} = \delta^i_j$.`,
            solutionTex: String.raw`Applying the general transformation laws $A'_k = \frac{\partial q^i}{\partial q'^k}A_i$ and $B'^k = \frac{\partial q'^k}{\partial q^j}B^j$:
$$A'_k B'^k = \left(\frac{\partial q^i}{\partial q'^k}\frac{\partial q'^k}{\partial q^j}\right)A_i B^j.$$
By the chain rule applied to the identity map $q^i(q'(q)) = q^i$, the summed Jacobian product equals $\frac{\partial q^i}{\partial q^j} = \delta^i_j$. Sifting with $\delta^i_j$ yields
$$A'_k B'^k = \delta^i_j A_i B^j = A_i B^i.$$`,
          },
          {
            id: 'prob-11-3-4',
            number: '11.12',
            title: 'Parabolic Coordinate Metric and Orthogonality',
            difficulty: 'Standard',
            promptTex: String.raw`Two-dimensional parabolic coordinates $(u, v)$ are defined by $x = \frac{1}{2}(u^2 - v^2)$ and $y = uv$ ($u \ge 0$). Compute $\mathbf{e}_u$ and $\mathbf{e}_v$, prove that the coordinate grid is orthogonal, and find $g_{ij}$, $ds^2$, and the area element $dA = \sqrt{g}\,du\,dv$.`,
            hintTex: String.raw`Verify $\mathbf{e}_u \cdot \mathbf{e}_v = 0$ and factor $u^2 + v^2$.`,
            solutionTex: String.raw`Differentiating $\mathbf{r} = \bigl(\frac{1}{2}(u^2 - v^2),\, uv\bigr)$:
$$\mathbf{e}_u = (u, v), \qquad \mathbf{e}_v = (-v, u).$$
Their dot product is $\mathbf{e}_u\cdot\mathbf{e}_v = -uv + vu = 0$ everywhere, proving orthogonality! Furthermore,
$$g_{uu} = u^2 + v^2, \qquad g_{vv} = v^2 + u^2, \qquad g_{uv} = 0.$$
Thus $g_{ij} = (u^2 + v^2)\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, giving $ds^2 = (u^2 + v^2)(du^2 + dv^2)$ and area element $dA = \sqrt{(u^2 + v^2)^2}\,du\,dv = (u^2 + v^2)\,du\,dv$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Dual Bases & Biorthogonality',
            formulaTex: String.raw`\mathbf{e}_i = \frac{\partial\mathbf{r}}{\partial q^i}, \qquad \mathbf{e}^i = \nabla q^i, \qquad \mathbf{e}^i\cdot\mathbf{e}_j = \delta^i_j`,
            conditionNote: String.raw`Covariant tangent vectors vs. reciprocal dual normals`,
          },
          {
            name: 'General Contravariant & Covariant Transformations',
            formulaTex: String.raw`v'^i = \frac{\partial q'^i}{\partial q^j}v^j, \qquad \omega'_i = \frac{\partial q^j}{\partial q'^i}\omega_j`,
            conditionNote: String.raw`Valid for any smooth invertible coordinate transformation $q \mapsto q'$`,
          },
          {
            name: 'Metric Tensor, Index Raising/Lowering, and Volume',
            formulaTex: String.raw`g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j, \quad v_i = g_{ij}v^j, \quad v^i = g^{ij}v_j, \quad d\tau = \sqrt{\det g}\,dq^1\,dq^2\,dq^3`,
            conditionNote: String.raw`In crystallography, Bragg spacing satisfies $d_{hkl}^{-2} = h_i g^{ij} h_j$`,
          },
        ],
        commonMistakes: [
          String.raw`Confusing **coordinate contravariant** components ($\dot{\theta}, \dot{\phi}$) with **physical orthonormal** components ($r\dot{\theta}, r\sin\theta\,\dot{\phi}$), which carry scale factors $\sqrt{g_{ii}}$.`,
          String.raw`Evaluating $v^i$ by taking $\mathbf{v}\cdot\mathbf{e}_i$ instead of $\mathbf{v}\cdot\mathbf{e}^i$ (in a skewed basis, $\mathbf{v}\cdot\mathbf{e}_i$ gives covariant $v_i$, whereas parallelogram coefficients along $\mathbf{e}_i$ give $v^i$).`,
          String.raw`Omitting the $2$ in off-diagonal terms of $ds^2 = g_{ij}\,dq^i\,dq^j$ or $d_{hkl}^{-2} = h_i g^{ij} h_j$ (symmetric off-diagonal $g^{13}$ contributes $2h_1 g^{13} h_3$).`,
        ],
      },
      {
        id: '11-4',
        chapterNumber: 11,
        sectionCode: '11.4',
        title: 'Christoffel Symbols, Covariant Differentiation, and Curved-Space Tensors',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['11-3', '7-4', '10-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Spherical Laplacian & Orbitals',
            context: 'Deriving the spherical Laplace-Beltrami operator and angular momentum eigenvalue equation cleanly via Voss-Weyl.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamic Geometry & Curvature',
            context: 'Curved state-space metrics (Ruppeiner geometry) where intrinsic curvature measures intermolecular interactions.',
          },
        ],
        learningObjectives: [
          String.raw`Derive the Christoffel symbols $\Gamma^k_{ij}$ both from metric partial derivatives and as an Euler–Lagrange shortcut from $L = \frac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$.`,
          String.raw`Compute covariant derivatives $\nabla_j v^i$ and $\nabla_j \omega_i$ and verify Ricci's metric-compatibility theorem $\nabla_k g_{ij} = 0$.`,
          String.raw`Apply the Voss–Weyl contracted identity to write coordinate-free divergence and Laplace–Beltrami operators in any coordinate system.`,
          String.raw`Distinguish flat-space curvilinear coordinates ($R^l_{\;ijk} = 0$) from intrinsically curved manifolds ($S^2$, $K = 1/R^2$) via covariant commutators and parallel-transport holonomy.`,
        ],
        overviewTex: String.raw`In curved or polar coordinates, the basis vectors $\mathbf{e}_i(q)$ vary from point to point! Consequently, ordinary partial derivatives $\partial_j v^i$ fail to transform as tensors: even a spatially constant horizontal wind has non-zero $\partial_\theta v^r$ in polar coordinates purely because $(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta)$ rotates with $\theta$.

**Christoffel symbols** $\Gamma^k_{ij}$ measure the exact turning rate of the basis vectors, restoring true tensorial invariance via the **covariant derivative** $\nabla_j v^i$. From this single idea flow Newton's centripetal and Coriolis accelerations, geodesics on curved surfaces, the coordinate-free **Voss–Weyl Laplacian** for quantum mechanics, and the **Riemann curvature tensor** that separates flat coordinates from genuinely curved spaces.`,
        lectureBlocks: [
          {
            id: '11-4-christoffel',
            heading: 'Basis Derivatives, Christoffel Symbols, and the Geodesic Equation',
            bodyTex: String.raw`Expanding $\mathbf{v} = v^i\mathbf{e}_i$ and differentiating with respect to $q^j$ invokes the product rule:
$$\frac{\partial\mathbf{v}}{\partial q^j} = \left(\frac{\partial v^i}{\partial q^j}\right)\mathbf{e}_i + v^i\left(\frac{\partial\mathbf{e}_i}{\partial q^j}\right).$$
The **Christoffel symbols of the second kind** $\Gamma^k_{ij}$ are the expansion coefficients of $\partial_j\mathbf{e}_i$ in the local tangent basis:
$$\frac{\partial\mathbf{e}_i}{\partial q^j} = \Gamma^k_{ij}\mathbf{e}_k \qquad \Longleftrightarrow \qquad \Gamma^k_{ij} = \mathbf{e}^k \cdot \frac{\partial\mathbf{e}_i}{\partial q^j}.$$
Because $\partial_j\mathbf{e}_i = \frac{\partial^2\mathbf{r}}{\partial q^j \partial q^i} = \partial_i\mathbf{e}_j$, coordinate Christoffel symbols are **symmetric in their lower indices**: $\Gamma^k_{ij} = \Gamma^k_{ji}$. Differentiating $g_{mi} = \mathbf{e}_m\cdot\mathbf{e}_i$ and permuting indices cyclically eliminates $\mathbf{r}$ completely, yielding the fundamental **metric Christoffel formula**:
$$\Gamma^k_{ij} = \frac{1}{2}g^{km}\left(\frac{\partial g_{mi}}{\partial q^j} + \frac{\partial g_{mj}}{\partial q^i} - \frac{\partial g_{ij}}{\partial q^m}\right).$$

**Crucial Warning:** Although $\Gamma^k_{ij}$ carries three indices, it is **not a tensor**! Under a coordinate change, its inhomogeneous second-derivative term cancels the non-tensorial part of $\partial_j v^i$ (for instance, $\Gamma = 0$ in Cartesian coordinates yet $\Gamma \neq 0$ in polar coordinates).

**Fast Euler–Lagrange Shortcut:** From Section 10.3, extremizing arc length or kinetic energy $L = \frac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$ gives the **geodesic equation**:
$$\ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j = 0.$$
Therefore, writing Euler–Lagrange $\frac{d}{dt}(\partial_{\dot{q}^m}L) - \partial_{q^m}L = 0$ and reading off coefficients of $-\dot{q}^i\dot{q}^j$ yields all $\Gamma^k_{ij}$ in one pass without computing redundant zeros!`,
          },
          {
            id: '11-4-covariant-deriv',
            heading: 'Covariant Differentiation, Metric Compatibility, and Acceleration',
            bodyTex: String.raw`Grouping the $\mathbf{e}_k$ terms inside $\partial_j\mathbf{v} = (\nabla_j v^k)\mathbf{e}_k$ defines the **covariant derivative** of contravariant vectors, covariant vectors (recall $\partial_j\mathbf{e}^k = -\Gamma^k_{ij}\mathbf{e}^i$), and higher-rank tensors:
$$\nabla_j v^i = \partial_j v^i + \Gamma^i_{jk}v^k, \qquad \nabla_j \omega_i = \partial_j \omega_i - \Gamma^k_{ij}\omega_k,$$
$$\nabla_k T^{ij} = \partial_k T^{ij} + \Gamma^i_{km}T^{mj} + \Gamma^j_{km}T^{im}, \qquad \nabla_k T_{ij} = \partial_k T_{ij} - \Gamma^m_{ki}T_{mj} - \Gamma^m_{kj}T_{im}.$$
Every $\nabla_j$ adds $+\Gamma$ for each upper index and $-\Gamma$ for each lower index, and the result is guaranteed to transform as a true tensor of one higher covariant rank! In particular:
\begin{itemize}
  \item \textbf{Metric Compatibility (Ricci's Theorem):} $\nabla_k g_{ij} = \partial_k g_{ij} - \Gamma^m_{ki}g_{mj} - \Gamma^m_{kj}g_{im} = 0$ identically, so metric tensors commute freely inside covariant derivatives and inner products stay constant along parallel transport.
  \item \textbf{True Acceleration Vector:} The directional covariant derivative along velocity $\dot{q}^j$ gives $a^k = \dot{q}^j\nabla_j\dot{q}^k = \ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j$, explaining centripetal and Coriolis forces geometrically.
  \item \textbf{Parallel Transport:} A vector field $\mathbf{v}(t)$ moves without twisting relative to the geometry along $q^j(t)$ when $\frac{Dv^i}{dt} \equiv \dot{q}^j\nabla_j v^i = \dot{v}^i + \Gamma^i_{jk}v^k\dot{q}^j = 0$.
\end{itemize}`,
          },
          {
            id: '11-4-divergence-curvature',
            heading: 'Voss–Weyl Divergence, Laplace–Beltrami Operator, and Intrinsic Curvature',
            bodyTex: String.raw`Contracting the upper index with one lower index in $\Gamma^i_{ij}$ cancels the antisymmetric terms in the metric formula, leaving $\Gamma^i_{ij} = \frac{1}{2}g^{im}\partial_j g_{im}$. Using Jacobi's determinant derivative $\partial_j g = g\,g^{im}\partial_j g_{im}$, we obtain the **Voss–Weyl identity**:
$$\Gamma^i_{ij} = \frac{1}{2g}\frac{\partial g}{\partial q^j} = \frac{1}{\sqrt{g}}\frac{\partial\sqrt{g}}{\partial q^j}.$$
Substituting this into $\nabla_i v^i = \partial_i v^i + \Gamma^i_{ij}v^j$ yields the universal **covariant divergence** and **Laplace–Beltrami operator** for any orthogonal or skewed metric:
$$\nabla\cdot\mathbf{v} = \nabla_i v^i = \frac{1}{\sqrt{g}}\frac{\partial}{\partial q^i}\bigl(\sqrt{g}\,v^i\bigr), \qquad \nabla^2\Phi = \nabla_i(g^{ij}\partial_j\Phi) = \frac{1}{\sqrt{g}}\frac{\partial}{\partial q^i}\!\left(\sqrt{g}\,g^{ij}\frac{\partial\Phi}{\partial q^j}\right).$$

Finally, unlike partial derivatives ($\partial_j\partial_k = \partial_k\partial_j$), **covariant derivatives do not commute in curved space**. Computing the commutator defines the rank-4 **Riemann curvature tensor**:
$$[\nabla_j, \nabla_k]v^l = R^l_{\;ijk}v^i, \qquad R^l_{\;ijk} = \partial_j\Gamma^l_{ik} - \partial_k\Gamma^l_{ij} + \Gamma^l_{jm}\Gamma^m_{ik} - \Gamma^l_{km}\Gamma^m_{ij}.$$
If a space is **flat** (such as $\mathbb{R}^3$ written in polar, cylindrical, or spherical coordinates), then $R^l_{\;ijk} = 0$ identically everywhere even though $\Gamma^k_{ij} \neq 0$, and parallel transport around a closed loop brings every vector back unchanged. On an **intrinsically curved manifold** (like a sphere $S^2$ of radius $R$ with Gaussian curvature $K = R_{\theta\phi\theta\phi}/\det g = 1/R^2$), $R^l_{\;ijk} \neq 0$ and closed-loop parallel transport rotates tangent vectors by a path-dependent **holonomy angle** $\Delta\alpha = \iint K\,dA$.`,
          },
        ],
        visualId: 'tensor-covariant-derivative',
        workedExamples: [
          {
            id: 'ex-11-4-1',
            number: 'Example 11.4.1',
            title: String.raw`Polar Christoffel Symbols, Acceleration, and Exact Covariant Cancellation`,
            promptTex: String.raw`In plane polar coordinates $(q^1, q^2) = (r, \theta)$ with $ds^2 = dr^2 + r^2\,d\theta^2$, (a) find all $\Gamma^k_{ij}$ using the Euler–Lagrange geodesic shortcut, (b) recover the polar acceleration $(a^r, a^\theta)$, and (c) verify $\nabla_\theta v^r = 0$ for the spatially constant Cartesian vector $\mathbf{v} = \hat{\mathbf{i}}$.`,
            solutionTex: String.raw`\textbf{(a)} With $L = \frac{1}{2}(\dot{r}^2 + r^2\dot{\theta}^2)$, the Euler–Lagrange equations are
$$\frac{d}{dt}(\dot{r}) - r\dot{\theta}^2 = 0 \implies \ddot{r} - r\dot{\theta}^2 = 0,$$
$$\frac{d}{dt}(r^2\dot{\theta}) = 0 \implies r^2\ddot{\theta} + 2r\dot{r}\dot{\theta} = 0 \implies \ddot{\theta} + \frac{2}{r}\dot{r}\dot{\theta} = 0.$$
Comparing with $\ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j = 0$ (noting $2\Gamma^\theta_{r\theta}\dot{r}\dot{\theta}$ combines the two equal mixed terms):
$$\Gamma^r_{\theta\theta} = -r, \qquad \Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = \frac{1}{r}, \qquad \text{all other } \Gamma^k_{ij} = 0.$$

\textbf{(b)} Substituting into $a^k = \ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j$ gives the contravariant acceleration components $a^r = \ddot{r} - r\dot{\theta}^2$ (centripetal term) and $a^\theta = \ddot{\theta} + \frac{2}{r}\dot{r}\dot{\theta}$ (Euler + Coriolis terms, with physical tangential component $r a^\theta = r\ddot{\theta} + 2\dot{r}\dot{\theta}$).

\textbf{(c)} Expanding $\hat{\mathbf{i}} = \cos\theta\,\hat{\mathbf{e}}_r - \sin\theta\,\hat{\mathbf{e}}_\theta = \cos\theta\,\mathbf{e}_r - \frac{\sin\theta}{r}\mathbf{e}_\theta$ gives $v^r = \cos\theta$ and $v^\theta = -\frac{\sin\theta}{r}$. Thus
$$\nabla_\theta v^r = \partial_\theta v^r + \Gamma^r_{\theta r}v^r + \Gamma^r_{\theta\theta}v^\theta = (-\sin\theta) + 0 + (-r)\left(-\frac{\sin\theta}{r}\right) = -\sin\theta + \sin\theta = 0!$$`,
          },
          {
            id: 'ex-11-4-2',
            number: 'Example 11.4.2',
            title: String.raw`Spherical Laplace–Beltrami Operator via the Voss–Weyl Identity`,
            promptTex: String.raw`Use $g_{ij} = \operatorname{diag}(1, r^2, r^2\sin^2\theta)$, $g^{ij} = \operatorname{diag}(1, r^{-2}, r^{-2}\sin^{-2}\theta)$, and $\sqrt{g} = r^2\sin\theta$ in the Voss–Weyl Laplacian formula to derive $\nabla^2\psi$ in spherical coordinates.`,
            solutionTex: String.raw`Applying $\nabla^2\psi = \frac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,g^{ij}\partial_j\psi)$ across $i = r, \theta, \phi$ (all cross terms vanish because $g^{ij}$ is diagonal):
\begin{align*}
\nabla^2\psi &= \frac{1}{r^2\sin\theta}\left[\frac{\partial}{\partial r}\!\left(r^2\sin\theta \cdot 1 \cdot \frac{\partial\psi}{\partial r}\right) + \frac{\partial}{\partial\theta}\!\left(r^2\sin\theta \cdot \frac{1}{r^2}\frac{\partial\psi}{\partial\theta}\right) + \frac{\partial}{\partial\phi}\!\left(r^2\sin\theta \cdot \frac{1}{r^2\sin^2\theta}\frac{\partial\psi}{\partial\phi}\right)\right] \\
&= \frac{1}{r^2}\frac{\partial}{\partial r}\!\left(r^2\frac{\partial\psi}{\partial r}\right) + \frac{1}{r^2\sin\theta}\frac{\partial}{\partial\theta}\!\left(\sin\theta\frac{\partial\psi}{\partial\theta}\right) + \frac{1}{r^2\sin^2\theta}\frac{\partial^2\psi}{\partial\phi^2}.
\end{align*}
This recovers the exact radial and angular ($\hat{L}^2 / \hbar^2$) kinetic energy decomposition of the Hydrogen atom Schrödinger equation in two lines.`,
          },
          {
            id: 'ex-11-4-3',
            number: 'Example 11.4.3',
            title: String.raw`Christoffel Symbols, Geodesics, and Gaussian Curvature of a Sphere`,
            promptTex: String.raw`A 2-sphere $S^2$ of fixed radius $R$ has coordinates $(\theta, \phi)$ and metric $ds^2 = R^2(d\theta^2 + \sin^2\theta\,d\phi^2)$. Compute its Christoffel symbols, verify that the equator $\theta = \pi/2$ is a geodesic, and compute the Riemann component $R^\theta_{\;\phi\theta\phi}$ and Gaussian curvature $K = R_{\theta\phi\theta\phi}/\det g$.`,
            solutionTex: String.raw`From $L = \frac{1}{2}R^2(\dot{\theta}^2 + \sin^2\theta\,\dot{\phi}^2)$, Euler–Lagrange gives
$$\ddot{\theta} - \sin\theta\cos\theta\,\dot{\phi}^2 = 0, \qquad \frac{d}{dt}(\sin^2\theta\,\dot{\phi}) = 0 \implies \ddot{\phi} + 2\cot\theta\,\dot{\theta}\dot{\phi} = 0.$$
Reading off the non-zero Christoffel symbols:
$$\Gamma^\theta_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \Gamma^\phi_{\phi\theta} = \cot\theta.$$
On the equator $\theta(t) = \pi/2$ ($\dot{\theta} = \ddot{\theta} = 0$), $\cos(\pi/2) = 0$ and $\cot(\pi/2) = 0$, so both geodesic equations reduce to $0 = 0$ and $\ddot{\phi} = 0$ (constant-speed great circle!).

Now compute $R^\theta_{\;\phi\theta\phi} = \partial_\theta\Gamma^\theta_{\phi\phi} - \partial_\phi\Gamma^\theta_{\phi\theta} + \Gamma^\theta_{\theta m}\Gamma^m_{\phi\phi} - \Gamma^\theta_{\phi m}\Gamma^m_{\phi\theta}$:
- $\partial_\theta(-\sin\theta\cos\theta) = \sin^2\theta - \cos^2\theta$,
- $\Gamma^\theta_{\phi\theta} = 0$ and $\Gamma^\theta_{\theta m} = 0$ for $m \in \{\theta, \phi\}$,
- $-\Gamma^\theta_{\phi\phi}\Gamma^\phi_{\phi\theta} = -(-\sin\theta\cos\theta)(\cot\theta) = +\cos^2\theta$.

Adding gives $R^\theta_{\;\phi\theta\phi} = (\sin^2\theta - \cos^2\theta) + \cos^2\theta = \sin^2\theta$. Lowering the first index with $g_{\theta\theta} = R^2$ gives $R_{\theta\phi\theta\phi} = R^2\sin^2\theta$, and since $\det g = R^4\sin^2\theta$,
$$K = \frac{R_{\theta\phi\theta\phi}}{\det g} = \frac{R^2\sin^2\theta}{R^4\sin^2\theta} = \frac{1}{R^2} > 0,$$
independent of $(\theta, \phi)$ and strictly positive.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-4-1',
            number: '11.13',
            title: 'Cylindrical Christoffel Symbols and Geodesics',
            difficulty: 'Foundational',
            promptTex: String.raw`For cylindrical coordinates $(\rho, \phi, z)$ with $ds^2 = d\rho^2 + \rho^2\,d\phi^2 + dz^2$, find all non-zero $\Gamma^k_{ij}$ and write the three geodesic equations. Verify that constant-speed straight lines parallel to the $x$-axis satisfy them.`,
            hintTex: String.raw`Use $L = \frac{1}{2}(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2)$ and test $\rho\cos\phi = x_0 + v_0 t$, $\rho\sin\phi = y_0$.`,
            solutionTex: String.raw`Euler–Lagrange on $L = \frac{1}{2}(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2)$ gives $\ddot{\rho} - \rho\dot{\phi}^2 = 0$, $\ddot{\phi} + \frac{2}{\rho}\dot{\rho}\dot{\phi} = 0$, and $\ddot{z} = 0$. Hence
$$\Gamma^\rho_{\phi\phi} = -\rho, \qquad \Gamma^\phi_{\rho\phi} = \Gamma^\phi_{\phi\rho} = \frac{1}{\rho},$$
and all others vanish. For a line $x(t) = v_0 t, y(t) = y_0, z(t) = z_0$, we have $\rho^2\dot{\phi} = x\dot{y} - y\dot{x} = -y_0 v_0$ (constant angular momentum!), which implies $\frac{d}{dt}(\rho^2\dot{\phi}) = 0$, while $\ddot{\rho} - \rho\dot{\phi}^2 = a^\rho = \ddot{x}\cos\phi + \ddot{y}\sin\phi = 0$.`,
          },
          {
            id: 'prob-11-4-2',
            number: '11.14',
            title: 'Complete Covariant Vanishing of a Constant Planar Field',
            difficulty: 'Standard',
            promptTex: String.raw`Let $\mathbf{v} = v_x\hat{\mathbf{i}} + v_y\hat{\mathbf{j}}$ be a spatially constant vector field in the plane. Express its polar contravariant components $(v^r, v^\theta)$, and compute **all four** covariant derivatives $\nabla_r v^r$, $\nabla_\theta v^r$, $\nabla_r v^\theta$, and $\nabla_\theta v^\theta$, confirming every one is identically zero.`,
            hintTex: String.raw`Write $\hat{\mathbf{i}} = \cos\theta\,\mathbf{e}_r - \frac{\sin\theta}{r}\mathbf{e}_\theta$ and $\hat{\mathbf{j}} = \sin\theta\,\mathbf{e}_r + \frac{\cos\theta}{r}\mathbf{e}_\theta$.`,
            solutionTex: String.raw`In the polar coordinate basis, $v^r = v_x\cos\theta + v_y\sin\theta$ and $v^\theta = \frac{-v_x\sin\theta + v_y\cos\theta}{r}$.
\begin{itemize}
  \item $\nabla_r v^r = \partial_r v^r + 0 = 0$.
  \item $\nabla_\theta v^r = (-v_x\sin\theta + v_y\cos\theta) + (-r)\left(\frac{-v_x\sin\theta + v_y\cos\theta}{r}\right) = 0$.
  \item $\nabla_r v^\theta = \partial_r v^\theta + \Gamma^\theta_{r\theta}v^\theta = -\frac{v^\theta}{r} + \frac{1}{r}v^\theta = 0$.
  \item $\nabla_\theta v^\theta = \frac{-v_x\cos\theta - v_y\sin\theta}{r} + \Gamma^\theta_{\theta r}v^r = -\frac{v^r}{r} + \frac{v^r}{r} = 0$.
\end{itemize}`,
          },
          {
            id: 'prob-11-4-3',
            number: '11.15',
            title: 'Voss–Weyl Divergence and Laplacian in Parabolic Coordinates',
            difficulty: 'Standard',
            promptTex: String.raw`From Problem 11.12, 2D parabolic coordinates $(u, v)$ have $g_{ij} = (u^2 + v^2)I_2$. Use the Voss–Weyl formulas to write both the divergence $\nabla\cdot\mathbf{F}$ (in terms of $F^u, F^v$) and the 2D Laplacian $\nabla^2\Phi$.`,
            hintTex: String.raw`Notice $\sqrt{g} = u^2 + v^2$ cancels against $g^{uu} = g^{vv} = (u^2 + v^2)^{-1}$ inside the Laplacian!`,
            solutionTex: String.raw`Here $\sqrt{g} = u^2 + v^2$ and $g^{uu} = g^{vv} = \frac{1}{u^2 + v^2}$. By Voss–Weyl:
$$\nabla\cdot\mathbf{F} = \frac{1}{u^2 + v^2}\left[\frac{\partial}{\partial u}\bigl((u^2 + v^2)F^u\bigr) + \frac{\partial}{\partial v}\bigl((u^2 + v^2)F^v\bigr)\right].$$
For the Laplacian, $\sqrt{g}\,g^{uu} = 1$ and $\sqrt{g}\,g^{vv} = 1$, giving the conformal result
$$\nabla^2\Phi = \frac{1}{u^2 + v^2}\left(\frac{\partial^2\Phi}{\partial u^2} + \frac{\partial^2\Phi}{\partial v^2}\right).$$`,
          },
          {
            id: 'prob-11-4-4',
            number: '11.16',
            title: 'Parallel-Transport Holonomy Around a Latitude Circle on S2',
            difficulty: 'Derivation',
            promptTex: String.raw`On a unit sphere $S^2$ ($R = 1$), parallel-transport a tangent vector $(v^\theta, v^\phi)$ eastward around the circle of constant colatitude $\theta = \theta_0$ from $\phi = 0$ to $\phi = 2\pi$, starting at $(v^\theta(0), v^\phi(0)) = (1, 0)$. Solve the parallel transport ODEs $\dot{v}^k + \Gamma^k_{ij}v^i\dot{q}^j = 0$ (with $t = \phi$) and show that the returned vector is rotated by the holonomy angle $\Delta\alpha = 2\pi(1 - \cos\theta_0) = K\cdot\text{Area}(\text{cap})$.`,
            hintTex: String.raw`Introduce physical components $u = v^\theta$ and $w = \sin\theta_0\,v^\phi$ to decouple into harmonic oscillation in $\phi$.`,
            solutionTex: String.raw`Along $\theta = \theta_0$ ($\dot{\theta} = 0$, $\dot{\phi} = 1$), the parallel-transport equations reduce to
$$\frac{dv^\theta}{d\phi} + \Gamma^\theta_{\phi\phi}v^\phi = 0 \implies \frac{dv^\theta}{d\phi} = \sin\theta_0\cos\theta_0\,v^\phi,$$
$$\frac{dv^\phi}{d\phi} + \Gamma^\phi_{\phi\theta}v^\theta = 0 \implies \frac{dv^\phi}{d\phi} = -\cot\theta_0\,v^\theta.$$
Rewriting in terms of unit-frame components $u = v^\theta$ and $w = \sin\theta_0\,v^\phi$:
$$\frac{du}{d\phi} = (\cos\theta_0)\,w, \qquad \frac{dw}{d\phi} = -(\cos\theta_0)\,u.$$
With $(u(0), w(0)) = (1, 0)$, the unique solution is
$$u(\phi) = \cos(\phi\cos\theta_0), \qquad w(\phi) = -\sin(\phi\cos\theta_0).$$
At $\phi = 2\pi$, the vector sits at angle $-2\pi\cos\theta_0$ relative to the starting meridian $\hat{\mathbf{e}}_\theta$, differing from a full $2\pi$ turn by $\Delta\alpha = 2\pi(1 - \cos\theta_0)$. Since the enclosed polar cap has area $\int_0^{2\pi}\!\!\int_0^{\theta_0}\sin\theta\,d\theta\,d\phi = 2\pi(1 - \cos\theta_0)$ and $K = 1$, $\Delta\alpha = K\cdot\text{Area}(\text{cap})$ exactly (Gauss–Bonnet theorem).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Christoffel Symbols from Metric',
            formulaTex: String.raw`\Gamma^k_{ij} = \frac{1}{2}g^{km}\bigl(\partial_j g_{mi} + \partial_i g_{mj} - \partial_m g_{ij}\bigr) = \Gamma^k_{ji}`,
            conditionNote: String.raw`Computed fastest via Euler–Lagrange on $L = \frac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$`,
          },
          {
            name: 'Covariant Derivatives & Ricci Theorem',
            formulaTex: String.raw`\nabla_j v^i = \partial_j v^i + \Gamma^i_{jk}v^k, \qquad \nabla_j \omega_i = \partial_j \omega_i - \Gamma^k_{ij}\omega_k, \qquad \nabla_k g_{ij} = 0`,
            conditionNote: String.raw`Adds $+\Gamma$ for upper indices and $-\Gamma$ for lower indices`,
          },
          {
            name: 'Voss–Weyl Divergence & Laplace–Beltrami',
            formulaTex: String.raw`\nabla\cdot\mathbf{v} = \frac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,v^i), \qquad \nabla^2\Phi = \frac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,g^{ij}\partial_j\Phi)`,
            conditionNote: String.raw`Exact in both orthogonal and skewed curvilinear coordinates`,
          },
          {
            name: 'Riemann Curvature Tensor',
            formulaTex: String.raw`[\nabla_j, \nabla_k]v^l = R^l_{\;ijk}v^i, \qquad R^l_{\;ijk} = \partial_j\Gamma^l_{ik} - \partial_k\Gamma^l_{ij} + \Gamma^l_{jm}\Gamma^m_{ik} - \Gamma^l_{km}\Gamma^m_{ij}`,
            conditionNote: String.raw`Vanishes identically in flat space; determines Gaussian curvature $K = R_{1212}/\det g$ in 2D`,
          },
        ],
        commonMistakes: [
          String.raw`Treating $\Gamma^k_{ij}$ as a rank-3 tensor (a flat coordinate grid has $\Gamma = 0$, whereas polar coordinates have $\Gamma^r_{\theta\theta} = -r \neq 0$).`,
          String.raw`Forgetting to double-count symmetric mixed terms in Euler–Lagrange ($\ddot{q}^k + \Gamma^k_{12}\dot{q}^1\dot{q}^2 + \Gamma^k_{21}\dot{q}^2\dot{q}^1 = \ddot{q}^k + 2\Gamma^k_{12}\dot{q}^1\dot{q}^2$, so the coefficient of $\dot{q}^1\dot{q}^2$ must be divided by $2$).`,
          String.raw`Assuming non-zero Christoffel symbols imply curved space (polar, cylindrical, and spherical coordinates in $\mathbb{R}^3$ have $\Gamma \neq 0$ but Riemann curvature $R^l_{\;ijk} = 0$ identically).`,
        ],
      },
    ],
  },
  {
    number: 12,
    title: 'Special Functions',
    subtitle: 'Gamma, Beta, Elliptic, Error, Incomplete Gamma functions, Stirling asymptotics, and Planck polylogarithms.',
    sections: [
      {
        id: '12-1',
        chapterNumber: 12,
        sectionCode: '12.1',
        title: 'The Gamma Function, Factorial Extension, and Reflection Identities',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['4-3', '6-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals & Radial Expectation Values',
            context: 'Closed-form evaluation of Slater-type and hydrogenic radial overlap and expectation integrals <r^k>.',
          },
          {
            pageId: 'slater-shielding',
            label: 'Slater Shielding & Effective Nuclear Charge',
            context: 'Normalizing nodeless Slater radial orbitals r^{n*-1} exp(-zeta r) across principal shells.',
          },
        ],
        learningObjectives: [
          String.raw`Define $\Gamma(p)$ via Euler's integral for $\operatorname{Re} p > 0$ and prove the shift recursion $\Gamma(p+1) = p\Gamma(p)$.`,
          String.raw`Extend $\Gamma(p)$ analytically to negative non-integer values and locate its simple poles at $0, -1, -2, \dots$.`,
          String.raw`Evaluate Gaussian and half-integer integrals using $\Gamma\!\left(\frac{1}{2}\right) = \sqrt{\pi}$ and $\Gamma\!\left(n + \frac{1}{2}\right)$.`,
          String.raw`Apply Euler's reflection formula, Legendre's duplication formula, and the digamma function $\psi(z)$.`,
        ],
        overviewTex: String.raw`Elementary calculus handles $x^n e^{-x}$ for non-negative integers $n$ via repeated integration by parts, yielding $n!$. Yet quantum chemistry, statistical mechanics, and dimensional geometry constantly demand fractional and continuous powers: $r^{1/2} e^{-r}$, $n$-dimensional sphere volumes, and half-integer Gaussian moments.

**Euler's Gamma function** $\Gamma(p)$ is the unique log-convex analytic extension of the factorial to the entire complex plane (excluding non-positive integers), converting dozens of seemingly unrelated improper, logarithmic, and Gaussian integrals into instant table lookups.`,
        lectureBlocks: [
          {
            id: '12-1-euler-recursion',
            heading: "Euler's Integral, Factorial Shift, and Analytic Continuation",
            bodyTex: String.raw`For any complex number $p$ with $\operatorname{Re} p > 0$, Euler defined the **Gamma function** as the improper integral
$$\Gamma(p) = \int_0^\infty t^{p-1} e^{-t}\,dt \qquad (\operatorname{Re} p > 0).$$
Integrating by parts with $u = t^p$ and $dv = e^{-t}\,dt$ immediately yields the **fundamental shift recursion**:
$$\Gamma(p+1) = \Bigl[-t^p e^{-t}\Bigr]_0^\infty + p\int_0^\infty t^{p-1}e^{-t}\,dt = p\,\Gamma(p).$$
Because $\Gamma(1) = \int_0^\infty e^{-t}\,dt = 1$, induction gives $\Gamma(n+1) = n!$ for every non-negative integer $n \in \{0, 1, 2, \dots\}$ (meaning $\Gamma(n) = (n-1)!$ is shifted by $1$ relative to $n!$).

**Analytic Continuation to $p \le 0$:** Rewriting the recursion backwards as
$$\Gamma(p) = \frac{\Gamma(p+1)}{p} = \frac{\Gamma(p+k)}{p(p+1)\cdots(p+k-1)}$$
extends $\Gamma(p)$ meromorphically across the entire left half-plane! Notice that $\Gamma(p)$ has **simple poles** at every non-positive integer $p = 0, -1, -2, \dots$, alternating in sign across consecutive intervals $(-1, 0)$, $(-2, -1)$, $(-3, -2)$, and never vanishes anywhere ($\frac{1}{\Gamma(z)}$ is entire).`,
          },
          {
            id: '12-1-half-integers',
            heading: 'Half-Integer Values via the Gaussian Integral',
            bodyTex: String.raw`Setting $p = \frac{1}{2}$ and substituting $t = u^2$ ($dt = 2u\,du$) links $\Gamma$ directly to the Gaussian integral:
$$\Gamma\!\left(\frac{1}{2}\right) = \int_0^\infty t^{-1/2} e^{-t}\,dt = 2\int_0^\infty e^{-u^2}\,du = \sqrt{\pi}.$$
Iterating $\Gamma(p+1) = p\Gamma(p)$ generates every half-integer value in terms of the **double factorial** $(2n-1)!! = 1\cdot 3\cdot 5\cdots(2n-1)$:
$$\Gamma\!\left(\frac{3}{2}\right) = \frac{1}{2}\sqrt{\pi}, \qquad \Gamma\!\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}, \qquad \Gamma\!\left(n + \frac{1}{2}\right) = \frac{(2n-1)!!}{2^n}\sqrt{\pi} = \frac{(2n)!}{4^n n!}\sqrt{\pi}.$$
Working downward gives negative half-integers as well: $\Gamma(-1/2) = \frac{\Gamma(1/2)}{-1/2} = -2\sqrt{\pi}$ and $\Gamma(-3/2) = \frac{4}{3}\sqrt{\pi}$. More generally, substituting $t = a x^b$ collapses any stretched-exponential power integral in one stroke:
$$\int_0^\infty x^m e^{-a x^b}\,dx = \frac{1}{b\,a^{(m+1)/b}}\,\Gamma\!\left(\frac{m+1}{b}\right) \qquad (a, b > 0, \; m > -1).$$`,
          },
          {
            id: '12-1-reflection-digamma',
            heading: 'Euler Reflection, Legendre Duplication, and the Digamma Function',
            bodyTex: String.raw`Three classic functional identities govern $\Gamma(z)$:
\begin{itemize}
  \item \textbf{Euler's Reflection Formula:} For all non-integer $z \in \mathbb{C}\setminus\mathbb{Z}$,
  $$\Gamma(z)\,\Gamma(1-z) = \frac{\pi}{\sin(\pi z)}.$$
  \item \textbf{Legendre's Duplication Formula:} Linking arguments $z$ and $z + \frac{1}{2}$ to $2z$,
  $$\Gamma(z)\,\Gamma\!\left(z + \frac{1}{2}\right) = 2^{1 - 2z}\sqrt{\pi}\,\Gamma(2z).$$
  \item \textbf{Digamma Function $\psi(z)$:} Defined as the logarithmic derivative $\psi(z) = \frac{d}{dz}\ln\Gamma(z) = \frac{\Gamma'(z)}{\Gamma(z)}$, it shifts additively:
  $$\psi(z+1) = \psi(z) + \frac{1}{z}, \qquad \psi(1) = -\gamma \approx -0.57721566, \qquad \psi(n+1) = -\gamma + \sum_{k=1}^n \frac{1}{k},$$
  where $\gamma = \lim_{N\to\infty}(H_N - \ln N)$ is the Euler–Mascheroni constant.
\end{itemize}`,
          },
        ],
        visualId: 'spec-gamma-factorial',
        workedExamples: [
          {
            id: 'ex-12-1-1',
            number: 'Example 12.1.1',
            title: String.raw`Half-Integer Gamma Evaluations and Generalized Gaussian Moments`,
            promptTex: String.raw`Compute (a) $\Gamma\!\left(-\frac{1}{2}\right)$, (b) $\Gamma\!\left(\frac{7}{2}\right)$, and (c) the improper integral $I = \int_0^\infty x^4 e^{-2x^2}\,dx$.`,
            solutionTex: String.raw`\textbf{(a)} Using $\Gamma(p) = \frac{\Gamma(p+1)}{p}$ at $p = -\frac{1}{2}$:
$$\Gamma\!\left(-\frac{1}{2}\right) = \frac{\Gamma(1/2)}{-1/2} = -2\sqrt{\pi}.$$

\textbf{(b)} Applying $\Gamma(p+1) = p\Gamma(p)$ three times from $\frac{1}{2}$:
$$\Gamma\!\left(\frac{7}{2}\right) = \frac{5}{2}\cdot\frac{3}{2}\cdot\frac{1}{2}\Gamma\!\left(\frac{1}{2}\right) = \frac{15}{8}\sqrt{\pi}.$$

\textbf{(c)} Substitute $t = 2x^2$, so $x = \left(\frac{t}{2}\right)^{1/2}$ and $dx = \frac{1}{2\sqrt{2}}\,t^{-1/2}\,dt$:
$$I = \int_0^\infty \left(\frac{t}{2}\right)^2 e^{-t}\,\frac{t^{-1/2}}{2\sqrt{2}}\,dt = \frac{1}{8\sqrt{2}}\int_0^\infty t^{3/2} e^{-t}\,dt = \frac{1}{8\sqrt{2}}\,\Gamma\!\left(\frac{5}{2}\right).$$
Since $\Gamma\!\left(\frac{5}{2}\right) = \frac{3}{4}\sqrt{\pi}$, we obtain
$$I = \frac{1}{8\sqrt{2}}\cdot\frac{3}{4}\sqrt{\pi} = \frac{3\sqrt{\pi}}{32\sqrt{2}} = \frac{3\sqrt{2\pi}}{64}.$$`,
          },
          {
            id: 'ex-12-1-2',
            number: 'Example 12.1.2',
            title: String.raw`Slater 3s Radial Normalization and Expectation Values <r^k>`,
            promptTex: String.raw`A nodeless $3s$ Slater-type orbital has radial form $R(r) = C\,r^2 e^{-\zeta r}$ ($\zeta > 0$). Find the normalization constant $C$ satisfying $\int_0^\infty |R(r)|^2 r^2\,dr = 1$, and compute the radial moments $\langle r \rangle$, $\langle r^2 \rangle$, and $\langle r^{-1} \rangle$.`,
            solutionTex: String.raw`Using $\int_0^\infty r^m e^{-2\zeta r}\,dr = \frac{\Gamma(m+1)}{(2\zeta)^{m+1}} = \frac{m!}{(2\zeta)^{m+1}}$, the normalization integral (with spherical radial volume weight $r^2\,dr$, noting the $Y_{00}$ angular factor $(4\pi)^{-1/2}$ integrates to $1$) is:
$$\int_0^\infty C^2 r^4 e^{-2\zeta r}\,r^2\,dr = C^2 \int_0^\infty r^6 e^{-2\zeta r}\,dr = C^2\,\frac{6!}{(2\zeta)^7} = C^2\,\frac{720}{128\zeta^7} = C^2\,\frac{45}{8\zeta^7} = 1.$$
Hence $C = \sqrt{\frac{8\zeta^7}{45}} = \frac{2\sqrt{2}\,\zeta^{7/2}}{3\sqrt{5}}$ (so the full 3D orbital $\psi = (4\pi)^{-1/2} R(r)$ satisfies $\int |\psi|^2\,d\tau = \int_0^\infty R^2 r^2\,dr = 1$).

For any integer $k \ge -6$, the moment ratio cancels $C^2$ and $(2\zeta)^7$:
$$\langle r^k \rangle = \frac{\int_0^\infty r^{6+k} e^{-2\zeta r}\,dr}{\int_0^\infty r^6 e^{-2\zeta r}\,dr} = \frac{\Gamma(7+k)}{\Gamma(7)\,(2\zeta)^k}.$$
Evaluating for $k = 1, 2, -1$:
$$\langle r \rangle = \frac{7}{2\zeta}, \qquad \langle r^2 \rangle = \frac{7\cdot 8}{4\zeta^2} = \frac{14}{\zeta^2}, \qquad \langle r^{-1} \rangle = \frac{\Gamma(6)}{\Gamma(7)\,(2\zeta)^{-1}} = \frac{2\zeta}{6} = \frac{\zeta}{3}.$$`,
          },
          {
            id: 'ex-12-1-3',
            number: 'Example 12.1.3',
            title: String.raw`Reflection Values and Pole Residues of Gamma(z)`,
            promptTex: String.raw`Use Euler's reflection formula to find exact closed forms for (a) $\Gamma\!\left(\frac{1}{3}\right)\Gamma\!\left(\frac{2}{3}\right)$ and $\Gamma\!\left(\frac{1}{4}\right)\Gamma\!\left(\frac{3}{4}\right)$, and (b) find the residue of $\Gamma(z)$ at every simple pole $z = -n$ ($n = 0, 1, 2, \dots$).`,
            solutionTex: String.raw`\textbf{(a)} Plugging $z = \frac{1}{3}$ and $z = \frac{1}{4}$ into $\Gamma(z)\Gamma(1-z) = \frac{\pi}{\sin(\pi z)}$:
$$\Gamma\!\left(\frac{1}{3}\right)\Gamma\!\left(\frac{2}{3}\right) = \frac{\pi}{\sin(\pi/3)} = \frac{2\pi}{\sqrt{3}}, \qquad \Gamma\!\left(\frac{1}{4}\right)\Gamma\!\left(\frac{3}{4}\right) = \frac{\pi}{\sin(\pi/4)} = \pi\sqrt{2}.$$

\textbf{(b)} Iterating $\Gamma(z) = \frac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}$ isolates the factor $(z+n)$ in the denominator while $\Gamma(z+n+1) \to \Gamma(1) = 1$ stays analytic and non-zero as $z \to -n$:
$$\operatorname{Res}_{z = -n}\Gamma(z) = \lim_{z \to -n}(z+n)\Gamma(z) = \frac{\Gamma(1)}{(-n)(-n+1)\cdots(-1)} = \frac{1}{(-1)^n n!} = \frac{(-1)^n}{n!}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-1-1',
            number: '12.1',
            title: 'Negative Half-Integers and Logarithmic / Exponential Substitutions',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate in terms of $\sqrt{\pi}$: (a) $\Gamma\!\left(-\frac{5}{2}\right)$, (b) $\int_0^\infty \sqrt{x}\,e^{-x^3}\,dx$, and (c) $\int_0^1 \sqrt{-\ln x}\,dx$.`,
            hintTex: String.raw`Use $t = x^3$ in (b) and $t = -\ln x$ ($x = e^{-t}$) in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $\Gamma(-5/2) = \frac{\Gamma(1/2)}{(-5/2)(-3/2)(-1/2)} = -\frac{8}{15}\sqrt{\pi}$.
  \item \textbf{(b)} Setting $t = x^3$ ($x = t^{1/3}$, $dx = \frac{1}{3}t^{-2/3}\,dt$): $\frac{1}{3}\int_0^\infty t^{1/6 - 2/3}e^{-t}\,dt = \frac{1}{3}\int_0^\infty t^{-1/2}e^{-t}\,dt = \frac{1}{3}\Gamma\!\left(\frac{1}{2}\right) = \frac{\sqrt{\pi}}{3}$.
  \item \textbf{(c)} Setting $t = -\ln x$ ($x = e^{-t}$, $dx = -e^{-t}\,dt$): $\int_0^\infty t^{1/2}e^{-t}\,dt = \Gamma\!\left(\frac{3}{2}\right) = \frac{\sqrt{\pi}}{2}$.
\end{itemize}`,
          },
          {
            id: 'prob-12-1-2',
            number: '12.2',
            title: 'Volume and Surface Area of an n-Dimensional Hypersphere',
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $I_n = \int_{\mathbb{R}^n} e^{-(x_1^2 + \dots + x_n^2)}\,d^n x$ in two ways: first as a Cartesian product $(\sqrt{\pi})^n$, and second in $n$-dimensional spherical coordinates $S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}\,dr$, where $S_{n-1}$ is the unit $(n-1)$-sphere surface area. Deduce $S_{n-1}$ and the $n$-ball volume $V_n(R) = \frac{S_{n-1}}{n}R^n$, and verify $n = 3$ and $n = 4$.`,
            hintTex: String.raw`Substitute $t = r^2$ into the radial integral to express it as $\frac{1}{2}\Gamma(n/2)$.`,
            solutionTex: String.raw`Factoring in Cartesian coordinates gives $I_n = \left(\int_{-\infty}^\infty e^{-x^2}\,dx\right)^n = \pi^{n/2}$. In spherical coordinates with $t = r^2$ ($dr = \frac{dt}{2\sqrt{t}}$):
$$I_n = S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}\,dr = \frac{S_{n-1}}{2}\int_0^\infty t^{\frac{n}{2}-1}e^{-t}\,dt = \frac{S_{n-1}}{2}\,\Gamma\!\left(\frac{n}{2}\right).$$
Equating both expressions gives
$$S_{n-1} = \frac{2\pi^{n/2}}{\Gamma(n/2)}, \qquad V_n(R) = \frac{S_{n-1}}{n}R^n = \frac{\pi^{n/2}}{\frac{n}{2}\Gamma(n/2)}R^n = \frac{\pi^{n/2}}{\Gamma\!\left(\frac{n}{2} + 1\right)}R^n.$$
Checking $n = 3$: $V_3(R) = \frac{\pi^{3/2}}{\Gamma(5/2)}R^3 = \frac{\pi^{3/2}}{\frac{3}{4}\sqrt{\pi}}R^3 = \frac{4}{3}\pi R^3$. Checking $n = 4$: $V_4(R) = \frac{\pi^2}{\Gamma(3)}R^4 = \frac{1}{2}\pi^2 R^4$.`,
          },
          {
            id: 'prob-12-1-3',
            number: '12.3',
            title: 'Proof of Legendre Duplication at Integer Plus Half Arguments',
            difficulty: 'Derivation',
            promptTex: String.raw`Verify Legendre's duplication formula $\Gamma(z)\Gamma\!\left(z + \frac{1}{2}\right) = 2^{1 - 2z}\sqrt{\pi}\,\Gamma(2z)$ explicitly for every positive integer $z = n \in \mathbb{Z}_{>0}$ using $\Gamma\!\left(n + \frac{1}{2}\right) = \frac{(2n)!}{4^n n!}\sqrt{\pi}$.`,
            hintTex: String.raw`Multiply $\Gamma(n) = (n-1)!$ by $\Gamma(n + 1/2)$ and simplify factors of $2$ and $n$.`,
            solutionTex: String.raw`At $z = n$:
$$\Gamma(n)\,\Gamma\!\left(n + \frac{1}{2}\right) = (n-1)!\cdot\frac{(2n)!}{4^n n!}\sqrt{\pi} = \frac{(2n)!}{n\,2^{2n}}\sqrt{\pi} = \frac{2n\,(2n-1)!}{n\,2^{2n}}\sqrt{\pi} = 2^{1 - 2n}\sqrt{\pi}\,(2n-1)! = 2^{1 - 2n}\sqrt{\pi}\,\Gamma(2n).$$`,
          },
          {
            id: 'prob-12-1-4',
            number: '12.4',
            title: 'Digamma Recursion and Euler–Mascheroni Integral',
            difficulty: 'Standard',
            promptTex: String.raw`From $\psi(z) = \frac{d}{dz}\ln\Gamma(z)$, prove $\psi(z+1) = \psi(z) + \frac{1}{z}$. Given $\psi(1) = \int_0^\infty e^{-t}\ln t\,dt = -\gamma$, evaluate $\Gamma'(3)$ and $\int_0^\infty t^2 e^{-t}\ln t\,dt$ in exact terms of $\gamma$.`,
            hintTex: String.raw`Differentiate $\Gamma(z+1) = z\Gamma(z)$ logarithmically, then compute $\Gamma'(3) = \Gamma(3)\psi(3)$.`,
            solutionTex: String.raw`Taking $\frac{d}{dz}\ln$ of $\Gamma(z+1) = z\Gamma(z)$ gives $\psi(z+1) = \ln z$'s derivative $+ \psi(z) = \psi(z) + \frac{1}{z}$. Iterating from $\psi(1) = -\gamma$:
$$\psi(2) = -\gamma + 1, \qquad \psi(3) = -\gamma + 1 + \frac{1}{2} = \frac{3}{2} - \gamma.$$
Since $\int_0^\infty t^2 e^{-t}\ln t\,dt = \Gamma'(3) = \Gamma(3)\psi(3) = 2!\left(\frac{3}{2} - \gamma\right) = 3 - 2\gamma$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Euler Gamma Integral & Factorial Recursion',
            formulaTex: String.raw`\Gamma(p) = \int_0^\infty t^{p-1}e^{-t}\,dt, \qquad \Gamma(p+1) = p\Gamma(p), \qquad \Gamma(n+1) = n!`,
            conditionNote: String.raw`Integral converges for $\operatorname{Re} p > 0$; extends meromorphically with simple poles at $0, -1, -2, \dots$`,
          },
          {
            name: 'Half-Integer Values & Reflection',
            formulaTex: String.raw`\Gamma\!\left(n + \frac{1}{2}\right) = \frac{(2n-1)!!}{2^n}\sqrt{\pi}, \qquad \Gamma(z)\Gamma(1-z) = \frac{\pi}{\sin(\pi z)}`,
            conditionNote: String.raw`Base anchor $\Gamma(1/2) = \sqrt{\pi}$; reflection holds for $z \notin \mathbb{Z}$`,
          },
          {
            name: 'Duplication & Digamma Function',
            formulaTex: String.raw`\Gamma(z)\Gamma\!\left(z+\frac{1}{2}\right) = 2^{1-2z}\sqrt{\pi}\,\Gamma(2z), \qquad \psi(n+1) = \frac{\Gamma'(n+1)}{\Gamma(n+1)} = -\gamma + \sum_{k=1}^n \frac{1}{k}`,
            conditionNote: String.raw`Euler–Mascheroni constant $\gamma \approx 0.577216$`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\Gamma(n)$ as $n!$ instead of $(n-1)!$ (remember $\Gamma(1) = 0! = 1$, $\Gamma(4) = 3! = 6$).`,
          String.raw`Applying Euler's integral $\int_0^\infty t^{p-1}e^{-t}\,dt$ directly when $p \le 0$ (the integral diverges at $t=0$! Always use $\Gamma(p) = \Gamma(p+1)/p$ for $p \le 0$).`,
          String.raw`Forgetting the Jacobian factor when substituting $t = a x^b$ (especially $t^{-1/2}$ in $dx = \frac{dt}{2\sqrt{at}}$ when mapping Gaussians to $\Gamma$).`,
        ],
      },
      {
        id: '12-2',
        chapterNumber: 12,
        sectionCode: '12.2',
        title: 'The Beta Function, Euler Integrals, and Elliptic Integrals',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['12-1', '4-3', '6-2'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Large-Amplitude Vibrations & Ring Perimeters',
            context: 'Exact nonlinear oscillation periods for hindered internal rotors and eccentric orbital/ring geometries via K(k) and E(k).',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Statistical Partition & Phase-Space Integrals',
            context: 'Evaluating algebraic polynomial-root and trigonometric phase-space normalization integrals via B(p, q).',
          },
        ],
        learningObjectives: [
          String.raw`Convert finite $[0,1]$, trigonometric $[0,\pi/2]$, and rational $[0,\infty)$ integrals into Euler's Beta function $B(p,q)$.`,
          String.raw`Derive and apply the fundamental identity $B(p,q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ and Wallis trigonometric formulas.`,
          String.raw`Evaluate complete elliptic integrals of the first and second kind, $K(k)$ and $E(k)$, via hypergeometric series and AGM iteration.`,
          String.raw`Compute exact large-amplitude nonlinear pendulum periods and ellipse arc lengths using $K(k)$ and $E(k)$.`,
        ],
        overviewTex: String.raw`While the Gamma function governs exponential-decay integrals on $[0, \infty)$, the **Beta function** $B(p, q)$ governs finite algebraic integrals $x^{p-1}(1-x)^{q-1}$, trigonometric powers $\sin^m\theta\cos^n\theta$, and rational fractions $u^{p-1}/(1+u)^{p+q}$, evaluating all of them effortlessly via $\Gamma(p)\Gamma(q)/\Gamma(p+q)$.

When square roots of trigonometric terms like $(1 - k^2\sin^2\phi)^{\pm 1/2}$ appear (as in the exact period of a large-amplitude pendulum or the arc length of an ellipse), elementary antiderivatives fail altogether, leading naturally to **Legendre's complete elliptic integrals** $K(k)$ and $E(k)$.`,
        lectureBlocks: [
          {
            id: '12-2-beta-forms',
            heading: 'Euler Beta Integral, Equivalent Forms, and Connection to Gamma',
            bodyTex: String.raw`For $\operatorname{Re} p > 0$ and $\operatorname{Re} q > 0$, **Euler's integral of the first kind (the Beta function)** is defined by
$$B(p, q) = \int_0^1 x^{p-1}(1-x)^{q-1}\,dx = B(q, p),$$
where symmetry $B(p, q) = B(q, p)$ follows immediately from $x \mapsto 1 - x$. Two substitutions turn $B(p, q)$ into the master key for trigonometric and rational integrals:
\begin{enumerate}
  \item \textbf{Trigonometric Form ($x = \sin^2\theta$, $dx = 2\sin\theta\cos\theta\,d\theta$):}
  $$B(p, q) = 2\int_0^{\pi/2} (\sin\theta)^{2p-1}(\cos\theta)^{2q-1}\,d\theta \quad \Longleftrightarrow \quad \int_0^{\pi/2} \sin^m\theta\cos^n\theta\,d\theta = \frac{1}{2}B\!\left(\frac{m+1}{2}, \frac{n+1}{2}\right).$$
  \item \textbf{Rational Improper Form ($x = \frac{u}{1+u}$, $1 - x = \frac{1}{1+u}$, $dx = \frac{du}{(1+u)^2}$):}
  $$B(p, q) = \int_0^\infty \frac{u^{p-1}}{(1+u)^{p+q}}\,du.$$
\end{enumerate}

Every Beta value collapses into three Gamma values via the **fundamental Beta–Gamma identity**:
$$B(p, q) = \frac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}.$$
Consequently, for positive integers $m, n \ge 1$, $B(m, n) = \frac{(m-1)!(n-1)!}{(m+n-1)!}$, and for probability theory, $f(x) = \frac{x^{p-1}(1-x)^{q-1}}{B(p,q)}$ defines the normalized **Beta distribution** on $[0, 1]$ with mean $\mu = \frac{p}{p+q}$.`,
          },
          {
            id: '12-2-elliptic',
            heading: 'Complete Elliptic Integrals K(k) and E(k)',
            bodyTex: String.raw`No finite combination of elementary functions can integrate $\sqrt{1 - k^2\sin^2\phi}$ when $0 < k < 1$ (the **modulus** $k$, with complementary modulus $k' = \sqrt{1 - k^2}$). Instead, Legendre defined the **complete elliptic integrals of the first and second kind**:
$$K(k) = \int_0^{\pi/2} \frac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}, \qquad E(k) = \int_0^{\pi/2} \sqrt{1 - k^2\sin^2\phi}\,d\phi.$$
Expanding $(1 - k^2\sin^2\phi)^{\mp 1/2}$ via the binomial series and integrating term-by-term with Wallis's Beta formula gives rapidly convergent power series for $0 \le k < 1$:
$$K(k) = \frac{\pi}{2}\sum_{n=0}^\infty \left[\frac{(2n-1)!!}{(2n)!!}\right]^2 k^{2n} = \frac{\pi}{2}\left(1 + \frac{1}{4}k^2 + \frac{9}{64}k^4 + \frac{25}{256}k^6 + \cdots\right),$$
$$E(k) = \frac{\pi}{2}\left(1 - \sum_{n=1}^\infty \left[\frac{(2n-1)!!}{(2n)!!}\right]^2 \frac{k^{2n}}{2n - 1}\right) = \frac{\pi}{2}\left(1 - \frac{1}{4}k^2 - \frac{3}{64}k^4 - \frac{5}{256}k^6 - \cdots\right).$$
Near $k \to 1^-$, $E(1) = 1$, whereas $K(k)$ diverges logarithmically as $K(k) \sim \ln\!\left(\frac{4}{\sqrt{1-k^2}}\right)$ (corresponding physically to a pendulum balanced indefinitely at the top $\theta_0 \to 180^\circ$!). Numerically, Gauss's **Arithmetic–Geometric Mean (AGM)** computes $K(k) = \frac{\pi}{2\,\operatorname{AGM}(1, \sqrt{1-k^2})}$ to 15 decimal digits in 5 iterations!`,
          },
        ],
        visualId: 'spec-beta-elliptic',
        workedExamples: [
          {
            id: 'ex-12-2-1',
            number: 'Example 12.2.1',
            title: String.raw`Deriving B(p, q) = Gamma(p)Gamma(q) / Gamma(p + q) via Polar Coordinates`,
            promptTex: String.raw`Prove the Beta–Gamma identity $B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ for $p, q > 0$ by transforming $\Gamma(p)\Gamma(q)$ into polar coordinates.`,
            solutionTex: String.raw`Write $\Gamma(p) = 2\int_0^\infty x^{2p-1}e^{-x^2}\,dx$ and $\Gamma(q) = 2\int_0^\infty y^{2q-1}e^{-y^2}\,dy$ (via $t = x^2$ and $s = y^2$). Multiplying them over the first quadrant $x, y \ge 0$ and converting to polar coordinates $x = r\cos\theta$, $y = r\sin\theta$, $dx\,dy = r\,dr\,d\theta$:
$$\Gamma(p)\Gamma(q) = 4\int_0^\infty\!\!\int_0^\infty x^{2p-1}y^{2q-1}e^{-(x^2+y^2)}\,dx\,dy = \left(2\int_0^\infty r^{2(p+q)-1}e^{-r^2}\,dr\right)\left(2\int_0^{\pi/2}(\cos\theta)^{2p-1}(\sin\theta)^{2q-1}\,d\theta\right).$$
The radial factor is $\Gamma(p+q)$ (via $u = r^2$), and the angular factor is $B(q, p) = B(p, q)$. Hence $\Gamma(p)\Gamma(q) = \Gamma(p+q)\,B(p, q)$.`,
          },
          {
            id: 'ex-12-2-2',
            number: 'Example 12.2.2',
            title: String.raw`Trigonometric and Rational Integrals via the Beta Function`,
            promptTex: String.raw`Evaluate exactly: (a) $\int_0^{\pi/2}\sin^6\theta\cos^4\theta\,d\theta$ and (b) $\int_0^\infty \dfrac{\sqrt{x}}{(1+x)^2}\,dx$.`,
            solutionTex: String.raw`\textbf{(a)} Matching $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta = \frac{1}{2}B\!\left(\frac{m+1}{2}, \frac{n+1}{2}\right)$ with $m = 6, n = 4$:
$$\frac{1}{2}B\!\left(\frac{7}{2}, \frac{5}{2}\right) = \frac{\Gamma(7/2)\,\Gamma(5/2)}{2\,\Gamma(6)} = \frac{\left(\frac{15}{8}\sqrt{\pi}\right)\left(\frac{3}{4}\sqrt{\pi}\right)}{2\cdot 120} = \frac{45\pi}{7680} = \frac{3\pi}{512}.$$

\textbf{(b)} Matching $\int_0^\infty \frac{u^{p-1}}{(1+u)^{p+q}}\,du = B(p, q)$ with $p - 1 = \frac{1}{2} \implies p = \frac{3}{2}$ and $p + q = 2 \implies q = \frac{1}{2}$:
$$\int_0^\infty \frac{\sqrt{x}}{(1+x)^2}\,dx = B\!\left(\frac{3}{2}, \frac{1}{2}\right) = \frac{\Gamma(3/2)\,\Gamma(1/2)}{\Gamma(2)} = \frac{\left(\frac{1}{2}\sqrt{\pi}\right)\sqrt{\pi}}{1} = \frac{\pi}{2}.$$`,
          },
          {
            id: 'ex-12-2-3',
            number: 'Example 12.2.3',
            title: String.raw`Exact Large-Amplitude Period of a Planar Pendulum`,
            promptTex: String.raw`A rigid pendulum (or large-amplitude molecular bending rotor) swings between $\pm\theta_0$ under conservation of energy $\frac{1}{2}\dot{\theta}^2 + \frac{g}{\ell}(1 - \cos\theta) = \frac{g}{\ell}(1 - \cos\theta_0)$. Express its exact period $T(\theta_0)$ via $K(k)$, and evaluate the fractional period increase $T/T_0$ at $\theta_0 = 90^\circ$ ($T_0 = 2\pi\sqrt{\ell/g}$).`,
            solutionTex: String.raw`Using $1 - \cos\theta = 2\sin^2(\theta/2)$ and $k \equiv \sin(\theta_0/2)$, a quarter-period from $\theta = 0$ to $\theta_0$ takes time
$$\frac{T}{4} = \sqrt{\frac{\ell}{4g}}\int_0^{\theta_0} \frac{d\theta}{\sqrt{k^2 - \sin^2(\theta/2)}}.$$
Substitute $\sin(\theta/2) = k\sin\phi$ ($\frac{1}{2}\cos(\theta/2)\,d\theta = k\cos\phi\,d\phi$, with $\cos(\theta/2) = \sqrt{1 - k^2\sin^2\phi}$):
$$T(\theta_0) = 4\sqrt{\frac{\ell}{g}}\int_0^{\pi/2}\frac{d\phi}{\sqrt{1 - k^2\sin^2\phi}} = 4\sqrt{\frac{\ell}{g}}\,K\!\left(\sin\frac{\theta_0}{2}\right) = T_0\,\frac{2}{\pi}K(k).$$
At $\theta_0 = 90^\circ$, $k = \sin 45^\circ = \frac{1}{\sqrt{2}}$ ($k^2 = \frac{1}{2}$). Three series terms give
$$\frac{T}{T_0} \approx 1 + \frac{1}{4}\left(\frac{1}{2}\right) + \frac{9}{64}\left(\frac{1}{4}\right) + \frac{25}{256}\left(\frac{1}{8}\right) = 1 + 0.125 + 0.03516 + 0.01221 \approx 1.1724,$$
approaching the exact elliptic value $\frac{2}{\pi}K(1/\sqrt{2}) = \frac{\Gamma(1/4)^2}{4\pi^{3/2}} \approx 1.1803$ ($18.0\%$ slower than the small-angle linear approximation!).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-2-1',
            number: '12.5',
            title: 'Beta Transformations and Reflection Evaluations',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate using Beta and Gamma identities: (a) $\int_0^1 x^3(1-x)^4\,dx$, (b) $\int_0^a x^2\sqrt{a^2 - x^2}\,dx$ ($a > 0$), and (c) $\int_0^{\pi/2}\frac{d\theta}{\sqrt{\sin\theta}}$.`,
            hintTex: String.raw`Substitute $x = a\sqrt{t}$ in (b), and rewrite $\Gamma(3/4)$ in terms of $\Gamma(1/4)$ via Euler's reflection formula in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $B(4, 5) = \frac{3!\,4!}{8!} = \frac{6\cdot 24}{40320} = \frac{1}{280}$.
  \item \textbf{(b)} Let $x = a\sin\theta$: $a^4\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta = \frac{a^4}{2}B\!\left(\frac{3}{2}, \frac{3}{2}\right) = \frac{a^4\,\Gamma(3/2)^2}{2\,\Gamma(3)} = \frac{a^4(\pi/4)}{4} = \frac{\pi a^4}{16}$.
  \item \textbf{(c)} With $2p-1 = -\frac{1}{2}$ ($p = \frac{1}{4}$) and $2q-1 = 0$ ($q = \frac{1}{2}$): $\frac{1}{2}B\!\left(\frac{1}{4}, \frac{1}{2}\right) = \frac{\Gamma(1/4)\sqrt{\pi}}{2\,\Gamma(3/4)} = \frac{\Gamma(1/4)^2\sqrt{\pi}}{2\pi\sqrt{2}} = \frac{\Gamma(1/4)^2}{2\sqrt{2\pi}} \approx 2.6221$.
\end{itemize}`,
          },
          {
            id: 'prob-12-2-2',
            number: '12.6',
            title: "Wallis's Trigonometric Formulas from the Beta Function",
            difficulty: 'Standard',
            promptTex: String.raw`Using $B(p, q)$ and $\Gamma(n + 1/2)$, derive Wallis's even and odd power formulas for any integer $n \ge 1$:
$$\int_0^{\pi/2}\sin^{2n}\theta\,d\theta = \frac{(2n-1)!!}{(2n)!!}\frac{\pi}{2}, \qquad \int_0^{\pi/2}\sin^{2n+1}\theta\,d\theta = \frac{(2n)!!}{(2n+1)!!}.$$`,
            hintTex: String.raw`Match $\int_0^{\pi/2}\sin^m\theta\,d\theta = \frac{1}{2}B\!\left(\frac{m+1}{2}, \frac{1}{2}\right)$ for $m = 2n$ and $m = 2n+1$.`,
            solutionTex: String.raw`For even exponent $m = 2n$:
$$\int_0^{\pi/2}\sin^{2n}\theta\,d\theta = \frac{1}{2}B\!\left(n+\frac{1}{2}, \frac{1}{2}\right) = \frac{\Gamma(n+1/2)\Gamma(1/2)}{2\,\Gamma(n+1)} = \frac{\frac{(2n-1)!!}{2^n}\sqrt{\pi}\cdot\sqrt{\pi}}{2\,n!} = \frac{(2n-1)!!}{2^n n!}\frac{\pi}{2} = \frac{(2n-1)!!}{(2n)!!}\frac{\pi}{2}.$$
For odd exponent $m = 2n+1$:
$$\int_0^{\pi/2}\sin^{2n+1}\theta\,d\theta = \frac{1}{2}B\!\left(n+1, \frac{1}{2}\right) = \frac{\Gamma(n+1)\Gamma(1/2)}{2\,\Gamma(n + 3/2)} = \frac{n!\sqrt{\pi}}{2\,\frac{(2n+1)!!}{2^{n+1}}\sqrt{\pi}} = \frac{2^n n!}{(2n+1)!!} = \frac{(2n)!!}{(2n+1)!!}.$$`,
          },
          {
            id: 'prob-12-2-3',
            number: '12.7',
            title: 'Area Enclosed by a Generalized Lamé Superellipse',
            difficulty: 'Derivation',
            promptTex: String.raw`For any exponent $p > 0$, find the area $A_p$ enclosed by the unit $p$-norm curve $|x|^p + |y|^p = 1$ in terms of Gamma functions, and verify that it reproduces $2$ for the diamond ($p=1$) and $\pi$ for the circle ($p=2$).`,
            hintTex: String.raw`Write $A_p = 4\int_0^1 (1 - x^p)^{1/p}\,dx$ and substitute $t = x^p$.`,
            solutionTex: String.raw`By fourfold symmetry and substituting $t = x^p$ ($x = t^{1/p}$, $dx = \frac{1}{p}t^{\frac{1}{p}-1}\,dt$):
$$A_p = 4\int_0^1 (1 - x^p)^{1/p}\,dx = \frac{4}{p}\int_0^1 t^{\frac{1}{p}-1}(1 - t)^{\frac{1}{p}}\,dt = \frac{4}{p}\,B\!\left(\frac{1}{p},\, \frac{1}{p} + 1\right).$$
Simplifying with $\Gamma(z+1) = z\Gamma(z)$:
$$A_p = \frac{4}{p}\,\frac{\Gamma(1/p)\cdot\frac{1}{p}\Gamma(1/p)}{\frac{2}{p}\Gamma(2/p)} = \frac{2\bigl[\Gamma(1/p)\bigr]^2}{p\,\Gamma(2/p)}.$$
Checks: at $p = 1$, $A_1 = \frac{2\,\Gamma(1)^2}{1\cdot\Gamma(2)} = 2$; at $p = 2$, $A_2 = \frac{2(\sqrt{\pi})^2}{2\,\Gamma(1)} = \pi$.`,
          },
          {
            id: 'prob-12-2-4',
            number: '12.8',
            title: 'Arc Length of an Ellipse via E(k)',
            difficulty: 'Standard',
            promptTex: String.raw`Parametrize an ellipse with semiaxes $a > b > 0$ as $x = a\sin\phi$, $y = b\cos\phi$ ($\phi \in [0, 2\pi]$). Show that its total perimeter is $P = 4a\,E(e)$, where $e = \sqrt{1 - b^2/a^2}$ is the eccentricity, and compute the first two correction terms in powers of $e^2$.`,
            hintTex: String.raw`Simplify $ds = \sqrt{(dx)^2 + (dy)^2} = \sqrt{a^2\cos^2\phi + b^2\sin^2\phi}\,d\phi = a\sqrt{1 - e^2\sin^2\phi}\,d\phi$.`,
            solutionTex: String.raw`Using $x' = a\cos\phi$ and $y' = -b\sin\phi$:
$$ds = \sqrt{a^2\cos^2\phi + b^2\sin^2\phi}\,d\phi = \sqrt{a^2 - (a^2 - b^2)\sin^2\phi}\,d\phi = a\sqrt{1 - e^2\sin^2\phi}\,d\phi.$$
Integrating across four identical quadrants gives
$$P = 4a\int_0^{\pi/2}\sqrt{1 - e^2\sin^2\phi}\,d\phi = 4a\,E(e) = 2\pi a\left(1 - \frac{1}{4}e^2 - \frac{3}{64}e^4 - \cdots\right).$$
At $e = 0$ ($b = a$), $P = 2\pi a$ (circle); as $e \to 1^-$ ($b \to 0$), $E(1) = 1 \implies P \to 4a$ (back-and-forth line segment of length $2a$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Euler Beta Function & Equivalent Forms',
            formulaTex: String.raw`B(p, q) = \int_0^1 x^{p-1}(1-x)^{q-1}\,dx = 2\int_0^{\pi/2}(\sin\theta)^{2p-1}(\cos\theta)^{2q-1}\,d\theta = \int_0^\infty \frac{u^{p-1}}{(1+u)^{p+q}}\,du`,
            conditionNote: String.raw`Converges for $\operatorname{Re} p > 0$, $\operatorname{Re} q > 0$; symmetric $B(p,q) = B(q,p)$`,
          },
          {
            name: 'Beta–Gamma Identity',
            formulaTex: String.raw`B(p, q) = \frac{\Gamma(p)\,\Gamma(q)}{\Gamma(p+q)}`,
            conditionNote: String.raw`Converts polynomial, trigonometric, and rational Beta integrals into factorials and $\sqrt{\pi}$`,
          },
          {
            name: 'Complete Elliptic Integrals',
            formulaTex: String.raw`K(k) = \int_0^{\pi/2}\frac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}, \qquad E(k) = \int_0^{\pi/2}\sqrt{1 - k^2\sin^2\phi}\,d\phi`,
            conditionNote: String.raw`Modulus $0 \le k < 1$; pendulum period $T = 4\sqrt{\ell/g}\,K(\sin\frac{\theta_0}{2})$ and ellipse perimeter $4a\,E(e)$`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting the factor of $\frac{1}{2}$ when converting $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta = \frac{1}{2}B\!\left(\frac{m+1}{2}, \frac{n+1}{2}\right)$ (since the trigonometric definition of $B$ carries an explicit prefactor of $2$).`,
          String.raw`Writing the rational form $\int_0^\infty \frac{u^{p-1}}{(1+u)^{p+q}}\,du$ with denominator power $q$ instead of $p+q$ (the difference of denominator minus numerator exponent gives $q$).`,
          String.raw`Evaluating $K(k)$ or $E(k)$ with the parameter $m = k^2$ instead of the modulus $k$ without checking convention (here $k = \sin(\theta_0/2)$ and $e$ appear squared as $k^2\sin^2\phi$).`,
        ],
      },
      {
        id: '12-3',
        chapterNumber: 12,
        sectionCode: '12.3',
        title: 'Error Function, Incomplete Gamma Functions, and Exponential Integrals',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['12-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Fickian Diffusion & Electrochemical Transients',
            context: 'Solving 1D semi-infinite diffusion c(x,t) = c_0 erfc(x / sqrt(4Dt)) in Cottrell electrochemistry and catalysis.',
          },
          {
            pageId: 'gas-laws',
            label: 'Maxwell–Boltzmann Speed & Energy Distributions',
            context: 'Calculating the exact fraction of gas molecules exceeding activation threshold E_a via incomplete Gamma / erfc.',
          },
        ],
        learningObjectives: [
          String.raw`Define $\operatorname{erf}(x)$ and $\operatorname{erfc}(x)$ and evaluate Gaussian probability and semi-infinite diffusion profiles.`,
          String.raw`Contrast the everywhere-convergent Maclaurin series of $\operatorname{erf}(x)$ against the divergent-yet-accurate large-$x$ asymptotic expansion of $\operatorname{erfc}(x)$.`,
          String.raw`Decompose $\Gamma(s)$ into lower $\gamma(s,x)$ and upper $\Gamma(s,x)$ incomplete Gamma functions and relate integer cases to Poisson tails.`,
          String.raw`Use exponential integrals $E_1(x)$ and $E_n(x)$ for radiative attenuation and molecular Coulomb overlap integrals.`,
        ],
        overviewTex: String.raw`The Gaussian function $e^{-t^2}$ has no elementary antiderivative, yet its truncated integral defines the **error function** $\operatorname{erf}(x)$, the mathematical backbone of normal statistics, Fickian mass transport, and Maxwell–Boltzmann gas fractions.

Together with its generalization, the **incomplete Gamma functions** $\gamma(s,x)$ and $\Gamma(s,x)$, and their limiting $s \to 0$ sibling the **exponential integral** $E_1(x)$, these functions bridge continuous partial integrals and discrete summation tails while providing our first encounter with **asymptotic expansions** that beat convergent Taylor series at large $x$.`,
        lectureBlocks: [
          {
            id: '12-3-erf-asymptotic',
            heading: 'Error Function, Complementary Error Function, and Power vs. Asymptotic Series',
            bodyTex: String.raw`The **error function** $\operatorname{erf}(x)$ and **complementary error function** $\operatorname{erfc}(x)$ are normalized so that $\operatorname{erf}(\infty) = 1$:
$$\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt, \qquad \operatorname{erfc}(x) = 1 - \operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\int_x^\infty e^{-t^2}\,dt.$$
Notice $\operatorname{erf}(-x) = -\operatorname{erf}(x)$ (odd), $\operatorname{erf}(0) = 0$, and for a standard normal variable $Z \sim \mathcal{N}(0, \sigma^2)$, $P(|Z| \le z) = \operatorname{erf}\!\left(\frac{z}{\sigma\sqrt{2}}\right)$.

**Small-$x$ Convergent Maclaurin Series:** Integrating $e^{-t^2} = \sum_{n=0}^\infty \frac{(-1)^n t^{2n}}{n!}$ term by term yields an everywhere-convergent series:
$$\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\sum_{n=0}^\infty \frac{(-1)^n x^{2n+1}}{n!(2n+1)} = \frac{2}{\sqrt{\pi}}\left(x - \frac{x^3}{3} + \frac{x^5}{10} - \frac{x^7}{42} + \cdots\right).$$
However, for $x \ge 4$, catastrophic cancellation plagues this Maclaurin series! Instead, integrating $\int_x^\infty e^{-t^2}\,dt = \int_x^\infty \frac{-1}{2t}\,d(e^{-t^2})$ repeatedly by parts produces a **large-$x$ asymptotic series**:
$$\operatorname{erfc}(x) \sim \frac{e^{-x^2}}{x\sqrt{\pi}}\left[1 - \frac{1}{2x^2} + \frac{1\cdot 3}{(2x^2)^2} - \frac{1\cdot 3\cdot 5}{(2x^2)^3} + \cdots\right] \qquad (x \gg 1).$$
Although the infinite series diverges for any fixed $x$ because $(2n-1)!!$ eventually outgrows $(2x^2)^n$, truncating before the smallest term gives extraordinary accuracy (and the exact remainder has the same sign as, and smaller magnitude than, the first omitted term!). Related integrals define $\operatorname{erfi}(x) = -i\operatorname{erf}(ix) = \frac{2}{\sqrt{\pi}}\int_0^x e^{t^2}\,dt$ and Dawson's integral $D_+(x) = e^{-x^2}\int_0^x e^{t^2}\,dt$.`,
          },
          {
            id: '12-3-incomplete-gamma',
            heading: 'Lower and Upper Incomplete Gamma Functions and Poisson Tails',
            bodyTex: String.raw`Splitting Euler's Gamma integral at a finite threshold $x \ge 0$ defines the **lower** $\gamma(s,x)$ and **upper** $\Gamma(s,x)$ **incomplete Gamma functions**:
$$\gamma(s, x) = \int_0^x t^{s-1}e^{-t}\,dt, \qquad \Gamma(s, x) = \int_x^\infty t^{s-1}e^{-t}\,dt, \qquad \gamma(s, x) + \Gamma(s, x) = \Gamma(s).$$
Setting $s = \frac{1}{2}$ and $t = u^2$ connects directly to $\operatorname{erf}$:
$$\operatorname{erf}(x) = \frac{1}{\sqrt{\pi}}\gamma\!\left(\frac{1}{2}, x^2\right), \qquad \operatorname{erfc}(x) = \frac{1}{\sqrt{\pi}}\Gamma\!\left(\frac{1}{2}, x^2\right).$$
For any positive integer $s = n \in \mathbb{Z}_{>0}$, repeated integration by parts evaluates $\Gamma(n, x)$ in closed polynomial-exponential form:
$$\Gamma(n, x) = (n-1)!\,e^{-x}\sum_{k=0}^{n-1}\frac{x^k}{k!} \qquad \Longrightarrow \qquad \frac{\Gamma(n, x)}{\Gamma(n)} = \sum_{k=0}^{n-1} \frac{x^k e^{-x}}{k!},$$
equating the continuous waiting-time integral for $n$ Poisson arrivals directly to the cumulative Poisson probability of fewer than $n$ events!`,
          },
          {
            id: '12-3-exponential-integral',
            heading: 'Exponential Integrals E_1(x) and E_n(x)',
            bodyTex: String.raw`At $s = 0$, $\Gamma(0)$ diverges at $t=0$, yet the upper incomplete Gamma $\Gamma(0, x)$ remains perfectly finite for all $x > 0$, defining the **exponential integral** $E_1(x)$ and its higher-order family $E_n(x)$:
$$E_1(x) = \Gamma(0, x) = \int_x^\infty \frac{e^{-t}}{t}\,dt = \int_1^\infty \frac{e^{-xu}}{u}\,du, \qquad E_n(x) = \int_1^\infty \frac{e^{-xu}}{u^n}\,du \quad (x > 0).$$
Two properties make $E_n(x)$ indispensable in Beer–Lambert radiative transfer through planetary atmospheres and two-center Slater quantum integrals:
\begin{itemize}
  \item \textbf{Differentiation & Recursion:} $E'_n(x) = -E_{n-1}(x)$ ($n \ge 1$, with $E_0(x) = \frac{e^{-x}}{x}$), and $n E_{n+1}(x) = e^{-x} - x E_n(x)$.
  \item \textbf{Small-$x$ Logarithmic Expansion:} $E_1(x) = -\gamma - \ln x - \sum_{k=1}^\infty \frac{(-x)^k}{k\,k!}$ ($x > 0$), while $E_1(x) \sim \frac{e^{-x}}{x}\left(1 - \frac{1}{x} + \frac{2!}{x^2} - \cdots\right)$ as $x \to \infty$.
\end{itemize}`,
          },
        ],
        visualId: 'spec-erf-incomplete',
        workedExamples: [
          {
            id: 'ex-12-3-1',
            number: 'Example 12.3.1',
            title: String.raw`Small-x Series vs. Large-x Asymptotic Integration by Parts for erf and erfc`,
            promptTex: String.raw`(a) Use four terms of the Maclaurin series to approximate $\operatorname{erf}(0.5)$ and bound the truncation error. (b) Derive the first three terms of the large-$x$ asymptotic series for $\operatorname{erfc}(x)$ by integrating $\int_x^\infty e^{-t^2}\,dt$ by parts.`,
            solutionTex: String.raw`\textbf{(a)} Evaluating the alternating Maclaurin series at $x = 0.5$:
$$\operatorname{erf}(0.5) \approx \frac{2}{\sqrt{\pi}}\left(0.5 - \frac{0.5^3}{3} + \frac{0.5^5}{10} - \frac{0.5^7}{42}\right) \approx 1.128379\,(0.5 - 0.041667 + 0.003125 - 0.000186) \approx 0.52049.$$
By Leibniz's alternating-series test, the truncation error is smaller than $\frac{2}{\sqrt{\pi}}\frac{0.5^9}{216} \approx 1.0 \times 10^{-5}$ (exact $\operatorname{erf}(0.5) \approx 0.52050$).

\textbf{(b)} Rewrite $e^{-t^2}\,dt = \left(-\frac{1}{2t}\right)\left(-2t e^{-t^2}\,dt\right) = \left(-\frac{1}{2t}\right)d(e^{-t^2})$ and integrate by parts twice:
$$\int_x^\infty e^{-t^2}\,dt = \left[-\frac{e^{-t^2}}{2t}\right]_x^\infty - \frac{1}{2}\int_x^\infty \frac{e^{-t^2}}{t^2}\,dt = \frac{e^{-x^2}}{2x} - \frac{1}{2}\left(\frac{e^{-x^2}}{2x^3} - \frac{3}{2}\int_x^\infty \frac{e^{-t^2}}{t^4}\,dt\right).$$
Multiplying by $\frac{2}{\sqrt{\pi}}$ gives
$$\operatorname{erfc}(x) = \frac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \frac{1}{2x^2} + \frac{3}{4x^4}\right) - \frac{15}{4\sqrt{\pi}}\int_x^\infty \frac{e^{-t^2}}{t^6}\,dt.$$`,
          },
          {
            id: 'ex-12-3-2',
            number: 'Example 12.3.2',
            title: String.raw`Semi-Infinite Fickian Diffusion Profile via Similarity Variable`,
            promptTex: String.raw`Solute concentration $c(x, t)$ ($x > 0, t > 0$) obeys Fick's diffusion PDE $\frac{\partial c}{\partial t} = D\frac{\partial^2 c}{\partial x^2}$ with boundary concentration $c(0, t) = c_0$ and initial condition $c(x, 0) = 0$. Using the similarity variable $\eta = \frac{x}{2\sqrt{Dt}}$, derive $c(x,t) = c_0\operatorname{erfc}(\eta)$ and find the penetration depth $x_{1/2}(t)$ where $c = 0.5\,c_0$.`,
            solutionTex: String.raw`Assume $c(x,t) = f(\eta)$ with $\eta = \frac{x}{2\sqrt{Dt}}$. By the chain rule,
$$\frac{\partial \eta}{\partial t} = -\frac{\eta}{2t}, \qquad \frac{\partial \eta}{\partial x} = \frac{1}{2\sqrt{Dt}},$$
so Fick's PDE becomes $-\frac{\eta}{2t}f'(\eta) = D\cdot\frac{1}{4Dt}f''(\eta)$, or cleanly
$$f''(\eta) + 2\eta\,f'(\eta) = 0.$$
Multiplying by the integrating factor $e^{\eta^2}$ gives $(e^{\eta^2}f'(\eta))' = 0 \implies f'(\eta) = A e^{-\eta^2}$. Integrating from $0$ to $\eta$ and enforcing $f(0) = c_0$, $\lim_{\eta\to\infty}f(\eta) = 0$:
$$c(x, t) = c_0\left(1 - \frac{2}{\sqrt{\pi}}\int_0^\eta e^{-u^2}\,du\right) = c_0\operatorname{erfc}\!\left(\frac{x}{2\sqrt{Dt}}\right).$$
Since $\operatorname{erfc}(0.4769) \approx 0.500$, the half-concentration front advances as $x_{1/2}(t) \approx 0.9539\sqrt{Dt}$ (classic $\sqrt{t}$ diffusive scaling!).`,
          },
          {
            id: 'ex-12-3-3',
            number: 'Example 12.3.3',
            title: String.raw`Maxwell–Boltzmann Fraction Above Activation Energy E_a`,
            promptTex: String.raw`The 3D Maxwell–Boltzmann distribution of molecular kinetic energy $E$ at temperature $T$ is $P(E)\,dE = \frac{2}{\sqrt{\pi}}(k_B T)^{-3/2}\sqrt{E}\,e^{-E/(k_B T)}\,dE$. Express the fraction of molecules with $E \ge E_a$ (writing $u = E_a/(k_B T)$) in terms of $\Gamma(3/2, u)$ and simplify it using $\operatorname{erfc}(\sqrt{u})$.`,
            solutionTex: String.raw`Setting $t = E/(k_B T)$, the upper-tail fraction is
$$f(E \ge E_a) = \frac{2}{\sqrt{\pi}}\int_u^\infty t^{1/2}e^{-t}\,dt = \frac{\Gamma(3/2, u)}{\Gamma(3/2)}.$$
Integrating once by parts ($U = t^{1/2}$, $dV = e^{-t}\,dt$):
$$\frac{2}{\sqrt{\pi}}\left(\Bigl[-t^{1/2}e^{-t}\Bigr]_u^\infty + \frac{1}{2}\int_u^\infty t^{-1/2}e^{-t}\,dt\right) = 2\sqrt{\frac{u}{\pi}}\,e^{-u} + \frac{1}{\sqrt{\pi}}\Gamma\!\left(\frac{1}{2}, u\right).$$
Since $\frac{1}{\sqrt{\pi}}\Gamma(1/2, u) = \operatorname{erfc}(\sqrt{u})$, we obtain the exact Arrhenius-precursor fraction:
$$f(E \ge E_a) = 2\sqrt{\frac{E_a}{\pi k_B T}}\,e^{-E_a/(k_B T)} + \operatorname{erfc}\!\left(\sqrt{\frac{E_a}{k_B T}}\right).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-3-1',
            number: '12.9',
            title: 'Integrals Involving Error Functions',
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate exactly: (a) $\int_{-\infty}^\infty e^{-x^2}\operatorname{erf}(x)\,dx$, (b) $\int_0^\infty e^{-ax}\operatorname{erf}(x)\,dx$ ($a > 0$), and (c) $\int_0^\infty e^{-x^2}\bigl[\operatorname{erf}(x)\bigr]^2\,dx$.`,
            hintTex: String.raw`Check parity in (a), integrate by parts and complete the square in (b), and substitute $u = \operatorname{erf}(x)$ in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} Because $e^{-x^2}$ is even and $\operatorname{erf}(x)$ is odd, the integrand is odd on $(-\infty, \infty)$, so the integral is $0$.
  \item \textbf{(b)} Integrating by parts ($U = \operatorname{erf}(x)$, $dV = e^{-ax}\,dx$):
  $$\left[-\frac{e^{-ax}}{a}\operatorname{erf}(x)\right]_0^\infty + \frac{2}{a\sqrt{\pi}}\int_0^\infty e^{-(x^2 + ax)}\,dx = \frac{2e^{a^2/4}}{a\sqrt{\pi}}\int_{a/2}^\infty e^{-v^2}\,dv = \frac{1}{a}e^{a^2/4}\operatorname{erfc}\!\left(\frac{a}{2}\right).$$
  \item \textbf{(c)} With $u = \operatorname{erf}(x)$, $du = \frac{2}{\sqrt{\pi}}e^{-x^2}\,dx$, so $\frac{\sqrt{\pi}}{2}\int_0^1 u^2\,du = \frac{\sqrt{\pi}}{6}$.
\end{itemize}`,
          },
          {
            id: 'prob-12-3-2',
            number: '12.10',
            title: 'Recursion and Derivative Identities for Exponential Integrals',
            difficulty: 'Derivation',
            promptTex: String.raw`From $E_n(x) = \int_1^\infty \frac{e^{-xt}}{t^n}\,dt$ ($x > 0, n \ge 1$), prove that $E'_n(x) = -E_{n-1}(x)$ and derive the recurrence $n E_{n+1}(x) = e^{-x} - x E_n(x)$. Use this to express $E_2(x)$ in terms of $e^{-x}$ and $E_1(x)$.`,
            hintTex: String.raw`Differentiate under the integral sign with respect to $x$, and integrate $E_n(x)$ by parts with $dV = t^{-(n+1)}\,dt$ (for $E_{n+1}$).`,
            solutionTex: String.raw`Differentiating under the integral sign:
$$E'_n(x) = -\int_1^\infty t\frac{e^{-xt}}{t^n}\,dt = -\int_1^\infty \frac{e^{-xt}}{t^{n-1}}\,dt = -E_{n-1}(x).$$
Integrating $E_{n+1}(x) = \int_1^\infty e^{-xt}\cdot t^{-(n+1)}\,dt$ by parts ($U = e^{-xt}$, $V = -\frac{t^{-n}}{n}$):
$$E_{n+1}(x) = \left[-\frac{e^{-xt}}{n t^n}\right]_1^\infty - \frac{x}{n}\int_1^\infty \frac{e^{-xt}}{t^n}\,dt = \frac{e^{-x}}{n} - \frac{x}{n}E_n(x) \implies n E_{n+1}(x) = e^{-x} - x E_n(x).$$
Setting $n = 1$ gives $E_2(x) = e^{-x} - x E_1(x)$.`,
          },
          {
            id: 'prob-12-3-3',
            number: '12.11',
            title: 'Incomplete Gamma and Cumulative Poisson Identity',
            difficulty: 'Standard',
            promptTex: String.raw`Prove by induction (or repeated integration by parts) that for every integer $n \ge 1$ and $x \ge 0$,
$$\frac{\Gamma(n, x)}{\Gamma(n)} = e^{-x}\sum_{k=0}^{n-1}\frac{x^k}{k!}.$$
Verify the formula at $n = 3$ by computing $\int_x^\infty t^2 e^{-t}\,dt$ directly.`,
            hintTex: String.raw`Use $\Gamma(n+1, x) = x^n e^{-x} + n\Gamma(n, x)$.`,
            solutionTex: String.raw`For $n = 1$, $\Gamma(1, x) = \int_x^\infty e^{-t}\,dt = e^{-x}$, matching $0!\,e^{-x}\cdot 1$. Integration by parts on $\Gamma(n+1, x) = \int_x^\infty t^n e^{-t}\,dt$ gives $\Gamma(n+1, x) = x^n e^{-x} + n\Gamma(n, x)$. Dividing both sides by $n!$:
$$\frac{\Gamma(n+1, x)}{n!} = \frac{x^n e^{-x}}{n!} + \frac{\Gamma(n, x)}{(n-1)!}.$$
By induction, the identity holds for all $n \ge 1$. Direct check at $n = 3$: $\int_x^\infty t^2 e^{-t}\,dt = \bigl[-e^{-t}(t^2 + 2t + 2)\bigr]_x^\infty = 2!\,e^{-x}(1 + x + \frac{x^2}{2})$.`,
          },
          {
            id: 'prob-12-3-4',
            number: '12.12',
            title: 'Asymptotic Tail Approximation of erfc(3)',
            difficulty: 'Foundational',
            promptTex: String.raw`Use the 2-term asymptotic formula $\operatorname{erfc}(x) \approx \frac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \frac{1}{2x^2}\right)$ to estimate $\operatorname{erfc}(3)$ (given $e^{-9} \approx 1.23410 \times 10^{-4}$ and $\sqrt{\pi} \approx 1.77245$), and bound the error using the next omitted term $+\frac{3}{4x^4}$.`,
            hintTex: String.raw`Because the asymptotic remainder has the same sign as the first omitted term and smaller magnitude, exact $\operatorname{erfc}(3)$ lies between the 2-term and 3-term approximations!`,
            solutionTex: String.raw`Leading prefactor: $\frac{e^{-9}}{3\sqrt{\pi}} \approx \frac{1.23410 \times 10^{-4}}{5.31736} \approx 2.32089 \times 10^{-5}$.
- **2-term estimate:** $2.32089\times 10^{-5}\left(1 - \frac{1}{18}\right) = 2.32089\times 10^{-5}(0.94444) \approx 2.1920 \times 10^{-5}$.
- **3rd term magnitude:** $\frac{3}{4(81)} = \frac{1}{108} \approx 0.00926$, adding $+2.15 \times 10^{-7}$ to give $2.213 \times 10^{-5}$.
Thus $2.192 \times 10^{-5} < \operatorname{erfc}(3) < 2.213 \times 10^{-5}$ (exact value $2.209 \times 10^{-5}$!).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Error Function & Complementary Form',
            formulaTex: String.raw`\operatorname{erf}(x) = \frac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt, \qquad \operatorname{erfc}(x) = 1 - \operatorname{erf}(x) \sim \frac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \frac{1}{2x^2} + \frac{3}{4x^4} - \cdots\right)`,
            conditionNote: String.raw`Maclaurin series converges everywhere; asymptotic expansion excels for $x \gtrsim 2.5$`,
          },
          {
            name: 'Incomplete Gamma Split & Poisson Link',
            formulaTex: String.raw`\gamma(s, x) + \Gamma(s, x) = \Gamma(s), \qquad \frac{\Gamma(n, x)}{\Gamma(n)} = e^{-x}\sum_{k=0}^{n-1}\frac{x^k}{k!}`,
            conditionNote: String.raw`Lower $\gamma(1/2, x^2) = \sqrt{\pi}\operatorname{erf}(x)$; integer identity holds for $n \in \mathbb{Z}_{>0}$`,
          },
          {
            name: 'Exponential Integrals',
            formulaTex: String.raw`E_1(x) = \int_x^\infty \frac{e^{-t}}{t}\,dt = \Gamma(0, x), \qquad n E_{n+1}(x) = e^{-x} - x E_n(x)`,
            conditionNote: String.raw`Valid for $x > 0$; $E_1(x) \sim -\gamma - \ln x$ as $x \to 0^+$`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the normalization factor $\frac{2}{\sqrt{\pi}}$ in $\operatorname{erf}(x)$ (without it, $\int_0^\infty e^{-t^2}\,dt = \frac{\sqrt{\pi}}{2} \neq 1$).`,
          String.raw`Evaluating the Maclaurin series of $\operatorname{erf}(x)$ numerically at $x \ge 5$ (alternating huge terms like $5^{25}/12!$ cancel completely in floating-point arithmetic; use the asymptotic series for $\operatorname{erfc}(x)$ instead).`,
          String.raw`Confusing the diffusion similarity variable $\eta = \frac{x}{2\sqrt{Dt}}$ with $\frac{x}{\sqrt{Dt}}$ (missing the $2$ breaks $f'' + 2\eta f' = 0$).`,
        ],
      },
      {
        id: '12-4',
        chapterNumber: 12,
        sectionCode: '12.4',
        title: "Stirling's Asymptotic Formula, Laplace's Method, and Polylogarithms",
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['12-1', '4-3', '1-4'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Boltzmann Entropy, Mixing & Sackur–Tetrode',
            context: 'Deriving Gibbs mixing entropy and ideal-gas statistical thermodynamics from microstate multiplicity ln(N!).',
          },
          {
            pageId: 'calorimetry',
            label: 'Debye Heat Capacity & Blackbody Radiation',
            context: 'Evaluating Bose–Einstein and Fermi–Dirac lattice heat capacity integrals via Gamma(s)*zeta(s).',
          },
        ],
        learningObjectives: [
          String.raw`Explain the difference between convergent series and asymptotic expansions ($\sim$) with optimal truncation.`,
          String.raw`Apply Laplace's method to evaluate sharply peaked integrals $\int g(t)e^{N f(t)}\,dt$ around a stationary interior or boundary maximum.`,
          String.raw`Derive Stirling's asymptotic formula $N! \sim \sqrt{2\pi N}(N/e)^N$ and its statistical mechanics approximation $\ln N! \approx N\ln N - N$.`,
          String.raw`Evaluate Bose–Einstein and Fermi–Dirac thermodynamic integrals using polylogarithms $\operatorname{Li}_s(z)$ and Riemann zeta values.`,
        ],
        overviewTex: String.raw`In chemical thermodynamics, Avogadro-scale ensembles involve factorials like $(10^{23})!$, which cannot be computed directly yet govern entropy $S = k_B\ln\Omega$. **Laplace's method** explains why: as $N$ grows large, the Gamma integrand $t^N e^{-t}$ concentrates inside a tiny Gaussian peak of width $\sqrt{N}$ centered at $t = N$, giving **Stirling's formula** immediately.

The exact same asymptotic and series toolkit transforms quantum statistical mechanics: expanding $(e^x \mp 1)^{-1}$ converts Bose–Einstein phonon/photon integrals and Fermi–Dirac electron gas integrals into **polylogarithms** and exact multiples of **Riemann zeta constants** $\zeta(s)$.`,
        lectureBlocks: [
          {
            id: '12-4-laplace-method',
            heading: "Asymptotic Series and Laplace's Saddle Approximation",
            bodyTex: String.raw`An **asymptotic expansion** $F(x) \sim \sum_{n=0}^\infty a_n x^{-n}$ as $x \to \infty$ does \emph{not} require the infinite sum to converge at fixed $x$; instead, each partial sum $S_M(x)$ satisfies
$$\lim_{x \to \infty} x^M\bigl|F(x) - S_M(x)\bigr| = 0 \qquad \text{(fixed } M\text{)}.$$
At any fixed large $x$, accuracy improves until the smallest term $|a_n x^{-n}|$, after which adding more terms causes divergence (**optimal truncation**).

To approximate integrals dominated by a sharp interior maximum $t_0 \in (a, b)$ of $f(t)$ ($f'(t_0) = 0$, $f''(t_0) < 0$), **Laplace's method** Taylor-expands $f(t) = f(t_0) - \frac{1}{2}|f''(t_0)|(t - t_0)^2 + \cdots$ and extends the Gaussian tails to $\pm\infty$:
$$\int_a^b g(t)\,e^{N f(t)}\,dt \sim g(t_0)\,e^{N f(t_0)}\int_{-\infty}^\infty e^{-\frac{1}{2}N|f''(t_0)|(t-t_0)^2}\,dt = g(t_0)\,e^{N f(t_0)}\sqrt{\frac{2\pi}{N|f''(t_0)|}} \qquad (N \to \infty).$$
If the maximum sits at an endpoint $t_0 = a$ with $f'(a) < 0$, expanding $f(a + u) \approx f(a) + f'(a)u$ instead gives $\int_0^\infty g(a)e^{N f(a) + N f'(a) u}\,du = \frac{g(a)e^{N f(a)}}{N|f'(a)|}$; if $f'(a) = 0, f''(a) < 0$, only half the Gaussian peak sits inside $[a, b]$, halving the interior prefactor!`,
          },
          {
            id: '12-4-stirling',
            heading: "Deriving Stirling's Formula and Statistical Entropy",
            bodyTex: String.raw`Write $N! = \Gamma(N+1) = \int_0^\infty e^{-t + N\ln t}\,dt$ and rescale $t = N(1 + u)$ ($dt = N\,du$, $u \in [-1, \infty)$):
$$N! = N^{N+1}e^{-N}\int_{-1}^\infty e^{N[\ln(1+u) - u]}\,du.$$
Expanding $\ln(1+u) - u = -\frac{u^2}{2} + \frac{u^3}{3} - \frac{u^4}{4} + \cdots$ places the peak at $u = 0$ with $f''(0) = -1$. Applying Laplace's Gaussian integral $\int_{-\infty}^\infty e^{-N u^2/2}\,du = \sqrt{\frac{2\pi}{N}}$ yields **Stirling's asymptotic series**:
$$N! \sim \sqrt{2\pi N}\left(\frac{N}{e}\right)^N \left(1 + \frac{1}{12N} + \frac{1}{288 N^2} - \frac{139}{51840 N^3} - \cdots\right).$$
Notice how accurate even the leading term is: at $N = 10$, $\sqrt{20\pi}(10/e)^{10}$ is within $0.83\%$ of $10!$, and including $1 + \frac{1}{12N}$ reduces error to $0.002\%$. Taking logarithms for statistical thermodynamics ($N \sim 10^{23}$):
$$\ln N! = N\ln N - N + \frac{1}{2}\ln(2\pi N) + O(N^{-1}) \approx N\ln N - N,$$
because $\frac{\ln N}{N} \sim 10^{-22}$ is utterly negligible compared with $N$!`,
          },
          {
            id: '12-4-polylogs',
            heading: 'Polylogarithms, Riemann Zeta, and Quantum Statistical Integrals',
            bodyTex: String.raw`In quantum statistical mechanics, thermodynamic averages of massless bosons (photons, Debye phonons) and ideal Fermi gases introduce the **polylogarithm** $\operatorname{Li}_s(z)$ and **Riemann zeta function** $\zeta(s) = \operatorname{Li}_s(1)$:
$$\operatorname{Li}_s(z) = \sum_{k=1}^\infty \frac{z^k}{k^s} \quad (|z| \le 1, \; \operatorname{Re} s > 1), \qquad \zeta(s) = \sum_{k=1}^\infty \frac{1}{k^s}.$$
Expanding $\frac{1}{z^{-1}e^x - 1} = \sum_{k=1}^\infty z^k e^{-kx}$ inside the **Bose–Einstein integral** yields Gamma–polylogarithm products directly:
$$\int_0^\infty \frac{x^{s-1}}{z^{-1}e^x - 1}\,dx = \sum_{k=1}^\infty z^k \int_0^\infty x^{s-1}e^{-kx}\,dx = \Gamma(s)\sum_{k=1}^\infty \frac{z^k}{k^s} = \Gamma(s)\operatorname{Li}_s(z).$$
Flipping the sign for the **Fermi–Dirac integral** gives $-\Gamma(s)\operatorname{Li}_s(-z)$. At fugacity $z = 1$, separating even and odd terms gives $\operatorname{Li}_s(-1) = -(1 - 2^{1-s})\zeta(s)$, pairing exact zeta constants:
$$\zeta(2) = \frac{\pi^2}{6}, \qquad \zeta(4) = \frac{\pi^4}{90}, \qquad \int_0^\infty \frac{x^3}{e^x - 1}\,dx = \Gamma(4)\zeta(4) = 6\cdot\frac{\pi^4}{90} = \frac{\pi^4}{15}.$$`,
          },
        ],
        visualId: 'spec-stirling-laplace',
        workedExamples: [
          {
            id: 'ex-12-4-1',
            number: 'Example 12.4.1',
            title: String.raw`Applying Laplace's Method to a Peaked Integral`,
            promptTex: String.raw`Find the leading large-$N$ asymptotic behavior of $I(N) = \int_0^\infty (1 + t^2)\,e^{-N(t^2 - 2t)}\,dt$.`,
            solutionTex: String.raw`Write $f(t) = -(t^2 - 2t) = 2t - t^2$ and $g(t) = 1 + t^2$. Finding the maximum:
$$f'(t) = 2 - 2t = 0 \implies t_0 = 1 \in (0, \infty), \qquad f(1) = 1, \qquad f''(1) = -2 < 0.$$
Because $t_0 = 1$ lies strictly inside $(0, \infty)$ with $g(1) = 1 + 1^2 = 2$, Laplace's formula gives
$$I(N) \sim g(1)\,e^{N f(1)}\sqrt{\frac{2\pi}{N|f''(1)|}} = 2\,e^N\sqrt{\frac{2\pi}{2N}} = 2\,e^N\sqrt{\frac{\pi}{N}}.$$
(Note: completing the square directly gives $e^N\int_0^\infty (1+t^2)e^{-N(t-1)^2}\,dt$, confirming $2e^N\sqrt{\pi/N}$ identically!)`,
          },
          {
            id: 'ex-12-4-2',
            number: 'Example 12.4.2',
            title: String.raw`Boltzmann Microstates and Entropy of Ideal Mixing via Stirling`,
            promptTex: String.raw`Mixing $N_1$ molecules of gas A and $N_2$ molecules of gas B ($N = N_1 + N_2$, mole fractions $x_i = N_i/N$) on $N$ lattice sites gives $\Omega = \frac{N!}{N_1!\,N_2!}$ distinguishable configurations. Apply Stirling's approximation $\ln M! \approx M\ln M - M$ to derive Boltzmann's mixing entropy $\Delta S_{\text{mix}} = k_B\ln\Omega$.`,
            solutionTex: String.raw`Taking the logarithm and expanding with $\ln M! \approx M\ln M - M$:
$$\ln\Omega = \ln N! - \ln N_1! - \ln N_2! \approx (N\ln N - N) - (N_1\ln N_1 - N_1) - (N_2\ln N_2 - N_2).$$
Because $N - N_1 - N_2 = 0$, the linear $-M$ terms cancel completely! Writing $N = N_1 + N_2$ inside $N\ln N$:
$$\ln\Omega \approx N_1(\ln N - \ln N_1) + N_2(\ln N - \ln N_2) = -N\left(\frac{N_1}{N}\ln\frac{N_1}{N} + \frac{N_2}{N}\ln\frac{N_2}{N}\right).$$
Multiplying by $k_B$ yields the exact **Gibbs / Shannon mixing entropy**:
$$\Delta S_{\text{mix}} = -N k_B\bigl(x_1\ln x_1 + x_2\ln x_2\bigr) > 0.$$`,
          },
          {
            id: 'ex-12-4-3',
            number: 'Example 12.4.3',
            title: String.raw`Evaluating Blackbody Bose and Degenerate Fermi Integrals`,
            promptTex: String.raw`Derive exact closed-form values for the Stefan–Boltzmann photon integral $I_{\text{B}} = \int_0^\infty \frac{x^3}{e^x - 1}\,dx$ and its Fermi–Dirac counterpart $I_{\text{F}} = \int_0^\infty \frac{x^3}{e^x + 1}\,dx$ using geometric series and $\zeta(4) = \frac{\pi^4}{90}$.`,
            solutionTex: String.raw`Factoring $e^{-x}$ out of both denominators for $x > 0$:
$$\frac{1}{e^x - 1} = \sum_{k=1}^\infty e^{-kx}, \qquad \frac{1}{e^x + 1} = \sum_{k=1}^\infty (-1)^{k-1}e^{-kx}.$$
Integrating term-by-term with $\int_0^\infty x^3 e^{-kx}\,dx = \frac{\Gamma(4)}{k^4} = \frac{6}{k^4}$:
$$I_{\text{B}} = 6\sum_{k=1}^\infty \frac{1}{k^4} = 6\,\zeta(4) = 6\left(\frac{\pi^4}{90}\right) = \frac{\pi^4}{15}.$$
For the alternating Fermi sum, separate even terms ($k = 2m$):
$$\sum_{k=1}^\infty \frac{(-1)^{k-1}}{k^4} = \sum_{k=1}^\infty \frac{1}{k^4} - 2\sum_{m=1}^\infty \frac{1}{(2m)^4} = \left(1 - \frac{2}{16}\right)\zeta(4) = \frac{7}{8}\zeta(4),$$
giving $I_{\text{F}} = \frac{7}{8}I_{\text{B}} = \frac{7\pi^4}{120}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-4-1',
            number: '12.13',
            title: 'Half-Peak Laplace Asymptotics for Modified Bessel I_0(x)',
            difficulty: 'Standard',
            promptTex: String.raw`The modified Bessel function has the integral representation $I_0(x) = \frac{1}{\pi}\int_0^\pi e^{x\cos\theta}\,d\theta$. Apply Laplace's method near the endpoint maximum $\theta = 0$ to prove that $I_0(x) \sim \frac{e^x}{\sqrt{2\pi x}}$ as $x \to \infty$.`,
            hintTex: String.raw`Expand $\cos\theta \approx 1 - \frac{\theta^2}{2}$ near $\theta = 0$, noting the integration interval $[0, \pi]$ captures only the positive half of the Gaussian peak!`,
            solutionTex: String.raw`Near $\theta = 0$ (where $f(\theta) = \cos\theta$ attains its maximum $1$ with $f'(0) = 0$ and $f''(0) = -1$), substitute $\cos\theta \approx 1 - \frac{1}{2}\theta^2$ and extend the upper limit $\pi \to \infty$:
$$I_0(x) \sim \frac{e^x}{\pi}\int_0^\infty e^{-x\theta^2/2}\,d\theta.$$
Because $\int_0^\infty e^{-a\theta^2}\,d\theta = \frac{1}{2}\sqrt{\frac{\pi}{a}}$ with $a = \frac{x}{2}$, we obtain
$$I_0(x) \sim \frac{e^x}{\pi}\cdot\frac{1}{2}\sqrt{\frac{2\pi}{x}} = \frac{e^x}{\sqrt{2\pi x}}.$$`,
          },
          {
            id: 'prob-12-4-2',
            number: '12.14',
            title: 'Central Binomial Asymptotics and 1D Random Walk Return',
            difficulty: 'Foundational',
            promptTex: String.raw`Apply Stirling's leading formula $n! \sim \sqrt{2\pi n}(n/e)^n$ to prove $\binom{2n}{n} \sim \frac{4^n}{\sqrt{\pi n}}$ for $n \gg 1$, and deduce the probability $P_{2n} = 2^{-2n}\binom{2n}{n}$ that a symmetric 1D random walk returns to the origin after $2n$ steps.`,
            hintTex: String.raw`Substitute Stirling's formula into $\frac{(2n)!}{(n!)^2}$ and cancel $(n/e)^{2n}$.`,
            solutionTex: String.raw`Substituting into $\binom{2n}{n} = \frac{(2n)!}{(n!)^2}$:
$$\binom{2n}{n} \sim \frac{\sqrt{4\pi n}\,(2n/e)^{2n}}{\bigl[\sqrt{2\pi n}\,(n/e)^n\bigr]^2} = \frac{2\sqrt{\pi n}\,2^{2n}(n/e)^{2n}}{2\pi n\,(n/e)^{2n}} = \frac{4^n}{\sqrt{\pi n}}.$$
Therefore, the random-walk return probability decays as $P_{2n} = 2^{-2n}\binom{2n}{n} \sim \frac{1}{\sqrt{\pi n}}$.`,
          },
          {
            id: 'prob-12-4-3',
            number: '12.15',
            title: 'Polylogarithm Representation of Fermi–Dirac Integrals',
            difficulty: 'Standard',
            promptTex: String.raw`From $\operatorname{Li}_s(z) = \sum_{k=1}^\infty \frac{z^k}{k^s}$ ($|z| < 1$), prove that $\int_0^\infty \frac{x^{s-1}}{z^{-1}e^x + 1}\,dx = -\Gamma(s)\operatorname{Li}_s(-z)$ for $s > 0$, and evaluate $\int_0^\infty \frac{x}{e^x + 1}\,dx$ at $z = 1$ using $\zeta(2) = \frac{\pi^2}{6}$.`,
            hintTex: String.raw`Expand $\frac{1}{z^{-1}e^x + 1} = \frac{z e^{-x}}{1 + z e^{-x}} = -\sum_{k=1}^\infty (-z)^k e^{-kx}$.`,
            solutionTex: String.raw`For $|z| \le 1$ and $x > 0$, $|z e^{-x}| < 1$, so the geometric series converges uniformly on compact subintervals of $(0, \infty)$:
$$\frac{1}{z^{-1}e^x + 1} = \frac{z e^{-x}}{1 - (-z e^{-x})} = -\sum_{k=1}^\infty (-z)^k e^{-kx}.$$
Integrating term-by-term with $\int_0^\infty x^{s-1}e^{-kx}\,dx = \frac{\Gamma(s)}{k^s}$ yields
$$\int_0^\infty \frac{x^{s-1}}{z^{-1}e^x + 1}\,dx = -\Gamma(s)\sum_{k=1}^\infty \frac{(-z)^k}{k^s} = -\Gamma(s)\operatorname{Li}_s(-z).$$
At $s = 2$ and $z = 1$, $\operatorname{Li}_2(-1) = -(1 - 2^{-1})\zeta(2) = -\frac{\pi^2}{12}$, so $\int_0^\infty \frac{x}{e^x+1}\,dx = -\Gamma(2)\left(-\frac{\pi^2}{12}\right) = \frac{\pi^2}{12}$.`,
          },
          {
            id: 'prob-12-4-4',
            number: '12.16',
            title: 'Deriving the 1/(12N) Correction in Stirling’s Series',
            difficulty: 'Derivation',
            promptTex: String.raw`Inside $N! = N^{N+1}e^{-N}\int_{-1}^\infty e^{-N u^2/2}\exp\!\bigl(N(\frac{u^3}{3} - \frac{u^4}{4} + \cdots)\bigr)\,du$, expand the non-Gaussian exponential to order $N^{-1}$ (keeping $u^3$, $u^4$, and $(u^3)^2$ terms) and compute Gaussian moments $\langle u^4 \rangle = 3/N^2$, $\langle u^6 \rangle = 15/N^3$ to derive the $+\frac{1}{12N}$ Stirling correction.`,
            hintTex: String.raw`Notice the odd $u^3$ term integrates to $0$ by symmetry, while $\frac{1}{2}\left(\frac{N u^3}{3}\right)^2 = \frac{N^2 u^6}{18}$ stays at order $O(N^{-1})$!`,
            solutionTex: String.raw`Rescaling $w = \sqrt{N}\,u$ ($u = w/\sqrt{N}$) makes all powers of $N$ transparent:
$$N\left(\frac{u^3}{3} - \frac{u^4}{4} + \cdots\right) = \frac{w^3}{3\sqrt{N}} - \frac{w^4}{4N} + O(N^{-3/2}).$$
Expanding $\exp\!\left(\frac{w^3}{3\sqrt{N}} - \frac{w^4}{4N}\right) = 1 + \frac{w^3}{3\sqrt{N}} + \left(\frac{w^6}{18N} - \frac{w^4}{4N}\right) + O(N^{-3/2})$ and averaging against the unit normal density $\frac{1}{\sqrt{2\pi}}e^{-w^2/2}$ (where $\langle w^3 \rangle = 0$, $\langle w^4 \rangle = 3$, $\langle w^6 \rangle = 15$):
$$\frac{\langle w^6 \rangle}{18 N} - \frac{\langle w^4 \rangle}{4 N} = \frac{15}{18 N} - \frac{3}{4 N} = \frac{10 - 9}{12 N} = +\frac{1}{12 N}.$$
Thus $N! = \sqrt{2\pi N}\left(\frac{N}{e}\right)^N\left(1 + \frac{1}{12N} + O(N^{-2})\right)$.`,
          },
        ],
        formulaSheet: [
          {
            name: "Laplace's Interior Saddle Formula",
            formulaTex: String.raw`\int_a^b g(t)e^{N f(t)}\,dt \sim g(t_0)e^{N f(t_0)}\sqrt{\frac{2\pi}{N|f''(t_0)|}} \qquad \bigl(f'(t_0) = 0, \; f''(t_0) < 0\bigr)`,
            conditionNote: String.raw`Halve the prefactor when the stationary maximum $t_0$ lies on an endpoint $a$ or $b$`,
          },
          {
            name: "Stirling's Asymptotic Formula",
            formulaTex: String.raw`N! \sim \sqrt{2\pi N}\left(\frac{N}{e}\right)^N\left(1 + \frac{1}{12N} + \cdots\right), \qquad \ln N! \approx N\ln N - N + \frac{1}{2}\ln(2\pi N)`,
            conditionNote: String.raw`Valid for $N \gg 1$; thermodynamic limit drops $\frac{1}{2}\ln(2\pi N)$ relative to $N$`,
          },
          {
            name: 'Bose–Einstein & Fermi–Dirac Polylogarithms',
            formulaTex: String.raw`\int_0^\infty \frac{x^{s-1}}{z^{-1}e^x \mp 1}\,dx = \pm\Gamma(s)\operatorname{Li}_s(\pm z), \qquad \zeta(2) = \frac{\pi^2}{6}, \quad \zeta(4) = \frac{\pi^4}{90}`,
            conditionNote: String.raw`Upper sign ($-$ denominator) gives Bose $+\Gamma\operatorname{Li}_s(z)$; lower sign ($+$) gives Fermi $-\Gamma\operatorname{Li}_s(-z)$`,
          },
        ],
        commonMistakes: [
          String.raw`Missing the factor of $\frac{1}{2}$ in Laplace's method when the maximum $t_0$ occurs at an interval endpoint ($a$ or $b$) with $f'(t_0) = 0$ (as in $I_0(x)$).`,
          String.raw`Dropping the $\frac{N^2 u^6}{18}$ term when computing the $O(N^{-1})$ Stirling correction (the odd $u^3$ term vanishes, yet its \emph{square} scales as $N^2 \cdot N^{-3} = N^{-1}$, contributing $+\frac{15}{18N}$!).`,
          String.raw`Confusing $\ln N! \approx N\ln N - N$ (valid in large-$N$ entropy differences where errors $O(\ln N)$ cancel or are tiny) with $N! \approx (N/e)^N$, which misses the essential $\sqrt{2\pi N}$ prefactor when computing actual factorials or binomial ratios.`,
        ],
      },
    ],
  },
  {
    number: 13,
    title: 'Series Solutions of Differential Equations',
    subtitle: 'Frobenius expansions, Legendre & Hermite polynomials, and spherical harmonics.',
    sections: [
      {
        id: '13-1',
        chapterNumber: 13,
        sectionCode: '13.1',
        title: 'Legendre, Hermite, Laguerre Polynomials, and Spherical Harmonics',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['9-2', '1-4'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Angular Y_l^m(theta, phi) and radial Laguerre R_{nl}(r) eigenfunctions.',
          },
        ],
        learningObjectives: [
          'Apply the Frobenius method at regular singular points and see why quantization truncates series to polynomials.',
          'Use Rodrigues formulas and generating functions to verify orbital orthogonality.',
        ],
      },
    ],
  },
  {
    number: 14,
    title: 'Partial Differential Equations',
    subtitle: 'Separation of variables in Cartesian, cylindrical, and spherical geometries.',
    sections: [
      {
        id: '14-1',
        chapterNumber: 14,
        sectionCode: '14.1',
        title: 'Separation of Variables: Diffusion, Wave, and Schrödinger Equations',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['8-1', '8-2', '13-1'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: 'Standing-wave eigenvalues and nodal surfaces from boundary conditions.',
          },
        ],
        learningObjectives: [
          'Separate PDEs into coupled Sturm–Liouville eigenvalue ODEs.',
          'Enforce boundary and single-valuedness conditions to quantize allowed modes.',
        ],
      },
    ],
  },
  {
    number: 15,
    title: 'Functions of a Complex Variable',
    subtitle: 'Cauchy–Riemann equations, Laurent expansions, and contour residue integration.',
    sections: [
      {
        id: '15-1',
        chapterNumber: 15,
        sectionCode: '15.1',
        title: 'Analytic Functions, Cauchy–Riemann Conditions, and Residue Theorem',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['2-3', '7-3', '7-4'],
        learningObjectives: [
          'Test complex differentiability via Cauchy–Riemann equations and construct harmonic conjugates.',
          'Evaluate real improper integrals by closing contours and summing pole residues.',
        ],
      },
    ],
  },
  {
    number: 16,
    title: 'Probability and Statistics',
    subtitle: 'Distributions, expectation values, Stirling microstates, and experimental error propagation.',
    sections: [
      {
        id: '16-1',
        chapterNumber: 16,
        sectionCode: '16.1',
        title: 'Probability Distributions, Expectation Values, and Variance',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['12-1'],
        learningObjectives: [
          String.raw`Compute moments $\langle x \rangle$, $\langle x^2 \rangle$, and variance for Binomial, Poisson, and Gaussian densities.`,
          'Propagate experimental uncertainties cleanly via partial derivatives and variance summation.',
        ],
      },
    ],
  },
];

export const ALL_MATH_SECTIONS: MathSectionEntry[] = MATH_CHAPTERS.flatMap(
  (chapter) => chapter.sections
);

export function getMathSectionById(id: string): MathSectionEntry | undefined {
  return ALL_MATH_SECTIONS.find((sec) => sec.id === id);
}

export function getChapterForSection(chapterNumber: number): MathChapterGroup | undefined {
  return MATH_CHAPTERS.find((ch) => ch.number === chapterNumber);
}
