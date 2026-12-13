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
  | 'parametric-surface-area';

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
        overviewTex: String.raw`Differential calculus measures how a physical observable $f(x)$ responds to an infinitesimal change in a control coordinate, whether that is concentration evolving in time $d[\mathrm{A}]/dt$, intermolecular potential energy $V(r)$ varying with bond length, or molar free energy shifting with temperature. In Mary Boas's curriculum, single-variable differentiation acts as the workhorse behind Taylor series (§ 1.4), partial derivatives (Chapter 5), and differential equations (Chapter 9). Mastering limits, exact differentiation rules, and curvature diagnostics prepares every physical derivation that follows.`,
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
        overviewTex: String.raw`While differentiation extracts local rates of change, integration reconstructs cumulative physical totals, including reversible work $w = -\int P\,dV$, integrated kinetic rate laws, quantum expectation values $\langle x^2 \rangle$, and Fourier coefficients. In Boas's approach, fluency means recognizing which structural tool unlocks an integral immediately: symmetry, substitution, integration by parts, trigonometric reduction, or partial fractions, backed up by Leibniz differentiation under the integral sign whenever limits depend on a parameter.`,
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
        overviewTex: String.raw`Quantum orbitals extend to $r \to \infty$, Maxwell–Boltzmann speeds range over $[0, \infty)$, and real spectra require integrating experimental data or non-elementary functions such as $e^{-x^2}$. Section 4.3 bridges exact calculus with physical normalization and numerical computation: classifying improper integrals by rigorous limits, unlocking Boas's signature trick of differentiating under the integral sign with respect to a parameter $\alpha$, and bounding numerical approximations with Trapezoidal and Simpson quadrature.`,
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

Beyond supplying the $r\,dr\,d\theta$ and $r^2\sin\theta\,dr\,d\theta\,d\phi$ stretching factors required in multiple integrals (Chapter 6), Jacobians serve a second superpower emphasized by Mary Boas and thermodynamicists alike: **any partial derivative is a ratio of two Jacobians**, turning messy multi-variable thermodynamic proofs (like $C_P - C_V = T V \alpha^2 / \kappa_T$) into clean 3-line determinant algebra.`,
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

Section 5.4 brings together the three central optimization and calculus tools of Mary Boas Chapter 4: unconstrained **Hessian classification** of multivariable extrema, **Lagrange multipliers** for algebraic constraints, and **Leibniz's rule for differentiation under the integral sign**, which turns parameter-dependent integrals and partition functions into algebraic differentiation.`,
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

Following Mary Boas Chapter 5, Section 6.1 develops **double integrals** $\iint_D f(x, y)\,dA$ as limits of 2D Riemann sums and reduces them to sequential one-dimensional integrals via **Fubini's Theorem**. Mastering how to sketch a region $D$ and reverse between vertical ($dy\,dx$) and horizontal ($dx\,dy$) slices turns seemingly impossible integrals such as $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$ into one-line calculations.`,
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
            title: String.raw`Boas's Sine-Ratio Order Reversal`,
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
        overviewTex: String.raw`Moving from two dimensions to three dimensions replaces area elements $dA = dx\,dy$ with the Cartesian volume element $dV = dx\,dy\,dz$. Following Mary Boas Sections 5.2 and 5.3, triple integrals evaluate 3D volumes, total mass or electron charge from variable density $\rho(x, y, z)$, centers of mass, and **moments of inertia**.

In physical chemistry and spectroscopy, rotational energy spacings $E_J = \dfrac{\hbar^2}{2I}J(J+1)$ and microwave rotational constants $B = \dfrac{h}{8\pi^2 c I}$ depend inversely on the principal moments of inertia $I_a, I_b, I_c$. Using Boas's integral definitions alongside the **parallel-axis theorem** and **perpendicular-axis theorem** lets us determine inertial constants for both continuous solids and discrete polyatomic molecules cleanly.`,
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
        overviewTex: String.raw`Cartesian boxes rarely match atomic, molecular, or statistical geometry. In Mary Boas Section 5.4, changing coordinates transforms curved boundaries into simple rectangles or boxes while introducing the local **Jacobian stretching factor** $|\det J|$ inside the integrand.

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
A flagship Boas application is evaluating the **Gaussian integral** $I = \int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx$ ($\alpha > 0$) by squaring it into a 2D separable integral over $\mathbb{R}^2$ and switching to polar coordinates:
$$I^2 = \left(\int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-\alpha y^2}\,dy\right) = \int_0^{2\pi} \int_0^\infty e^{-\alpha r^2}\,r\,dr\,d\theta = 2\pi \left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha},$$
which yields $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}$ immediately, even though $e^{-\alpha x^2}$ has no elementary antiderivative in 1D!`,
          },
          {
            id: '6-3-spherical-orbitals',
            heading: 'Spherical Coordinates, Solid Angle, and Atomic Orbitals',
            bodyTex: String.raw`Following Mary Boas and physics/chemistry convention, **spherical coordinates** $(r, \theta, \phi)$ measure radial distance $r \ge 0$, polar colatitude $\theta \in [0, \pi]$ from the $+z$ axis, and azimuthal angle $\phi \in [0, 2\pi)$ around the $z$-axis:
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
        overviewTex: String.raw`In single-variable calculus, arc length $ds = \sqrt{1 + (y')^2}\,dx$ stretches a horizontal increment $dx$ along a slanted tangent line. In Mary Boas Section 5.5, **surface integrals** generalize arc length to curved two-dimensional surfaces $S \subset \mathbb{R}^3$: a flat coordinate cell $du\,dv$ maps onto a tilted tangent parallelogram of area $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$.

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
where $\gamma$ is the angle between the local surface normal $\mathbf{N}$ and the vertical unit vector $\hat{\mathbf{k}}$, satisfying $\cos\gamma = \dfrac{|\mathbf{N}\cdot\hat{\mathbf{k}}|}{\|\mathbf{N}\|} = \dfrac{1}{\sqrt{1 + f_x^2 + f_y^2}}$. More generally, for an implicit level surface $F(x, y, z) = c$ projecting onto $D_{xy}$, the gradient $\nabla F$ points along the normal, giving Boas's universal projection formula:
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
    subtitle: 'Gradient, divergence, curl, conservative fields, and Stokes / Gauss theorems.',
    sections: [
      {
        id: '7-1',
        chapterNumber: 7,
        sectionCode: '7.1',
        title: 'Gradient, Divergence, Curl, and Conservative Potentials',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['5-1', '6-3', '6-4'],
        learningObjectives: [
          String.raw`Interpret $\nabla\phi$, $\nabla\cdot\mathbf{F}$, and $\nabla\times\mathbf{F}$ physically in electrostatic and fluid fields.`,
          String.raw`Verify path independence via $\nabla\times\mathbf{F} = \mathbf{0}$ and construct scalar potentials $U(\mathbf{r})$.`,
        ],
      },
      {
        id: '7-2',
        chapterNumber: 7,
        sectionCode: '7.2',
        title: "Green's, Divergence (Gauss), and Stokes' Theorems",
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['7-1'],
        learningObjectives: [
          'Convert flux integrals over closed surfaces into volume integrals of divergence.',
          'Connect circulation line integrals around closed loops to surface flux of curl.',
        ],
      },
    ],
  },
  {
    number: 8,
    title: 'Fourier Series and Transforms',
    subtitle: 'Harmonic decomposition, Parseval energy identity, and wavepacket transforms.',
    sections: [
      {
        id: '8-1',
        chapterNumber: 8,
        sectionCode: '8.1',
        title: 'Orthogonality, Trigonometric & Complex Fourier Series',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['2-2', '4-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Expanding arbitrary initial wavefunctions psi(x,0) in sine eigenmodes.',
          },
        ],
        learningObjectives: [
          'Exploit sine/cosine orthogonality to project periodic signals into modal amplitudes.',
          String.raw`Express real Fourier expansions compactly in complex exponential basis $e^{i n \omega x}$.`,
        ],
      },
      {
        id: '8-2',
        chapterNumber: 8,
        sectionCode: '8.2',
        title: 'Fourier Transforms, Convolution, and Uncertainty',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['8-1', '4-3'],
        learningObjectives: [
          String.raw`Pass from discrete Fourier series to continuous Fourier integrals as $L \to \infty$.`,
          'Connect FT NMR free-induction decay and position–momentum wavepackets via Parseval.',
        ],
      },
    ],
  },
  {
    number: 9,
    title: 'Ordinary Differential Equations',
    subtitle: 'First-order integrating factors, harmonic oscillators, resonance, and Laplace transforms.',
    sections: [
      {
        id: '9-1',
        chapterNumber: 9,
        sectionCode: '9.1',
        title: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['4-2', '5-1'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Consecutive A -> B -> C rate laws solved via integrating factors.',
          },
        ],
        learningObjectives: [
          String.raw`Solve consecutive chemical reaction chains cleanly with integrating factor $\mu(t) = e^{k t}$.`,
        ],
      },
      {
        id: '9-2',
        chapterNumber: 9,
        sectionCode: '9.2',
        title: 'Second-Order Linear ODEs, Damping, and Driven Resonance',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['9-1', '2-2', '3-3'],
        learningObjectives: [
          'Classify underdamped, critically damped, and overdamped solutions via characteristic roots.',
          String.raw`Test fundamental solution sets using the Wronskian $W(y_1, y_2)$ and Abel's identity, and find particular solutions via undetermined coefficients and variation of parameters.`,
        ],
      },
    ],
  },
  {
    number: 10,
    title: 'Calculus of Variations',
    subtitle: 'Stationary functionals, Euler–Lagrange equations, and variational quantum bounds.',
    sections: [
      {
        id: '10-1',
        chapterNumber: 10,
        sectionCode: '10.1',
        title: 'Functionals, Variation, and the Euler–Lagrange Equation',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['5-4', '9-2'],
        learningObjectives: [
          String.raw`Derive the Euler–Lagrange equation from first-order stationarity $\delta J = 0$.`,
          'Connect variational stationary energy principles to Hartree–Fock and DFT.',
        ],
      },
    ],
  },
  {
    number: 11,
    title: 'Tensor Analysis',
    subtitle: 'Index notation, Kronecker delta, Levi-Civita symbol, and Cartesian coordinate invariants.',
    sections: [
      {
        id: '11-1',
        chapterNumber: 11,
        sectionCode: '11.1',
        title: 'Cartesian Tensors, Index Contraction, and Inertia/Polarizability Tensors',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['3-4', '7-1'],
        learningObjectives: [
          String.raw`Manipulate Einstein summation convention, $\delta_{ij}$, and $\varepsilon_{ijk}$ cleanly.`,
          'Represent anisotropic molecular polarizability and moment-of-inertia tensors.',
        ],
      },
    ],
  },
  {
    number: 12,
    title: 'Special Functions',
    subtitle: 'Gamma, Beta, Error functions, and Stirling’s asymptotic factorial expansion.',
    sections: [
      {
        id: '12-1',
        chapterNumber: 12,
        sectionCode: '12.1',
        title: 'Gamma, Beta, Error Functions, and Stirling’s Formula',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['4-3', '6-3'],
        learningObjectives: [
          String.raw`Evaluate Gaussian and radial Slater integrals via $\Gamma\!\left(n + \dfrac{1}{2}\right)$.`,
          String.raw`Derive Stirling’s approximation $\ln N! \approx N \ln N - N$ via Laplace’s method.`,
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
        prerequisites: ['8-1', '13-1'],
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
        prerequisites: ['2-3', '7-2'],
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
