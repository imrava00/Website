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
  | 'eigenvalues-diagonalization';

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
          String.raw`Verify linear independence, span, basis, and dimension in $\mathbb{R}^n$, $\mathbb{C}^n$, and function spaces.`,
          String.raw`Evaluate real and complex inner products $\langle \mathbf{u}\mid\mathbf{v}\rangle$, verify Cauchy-Schwarz, and construct orthonormal bases via Gram-Schmidt.`,
        ],
        overviewTex: String.raw`In Sections 3.1 and 3.2 we manipulated matrices algebraically and tracked their pivots. Now we attach geometric measurement to linear algebra. First, the \textbf{determinant} distills any square matrix down to a single scalar measuring signed area or volume distortion, giving an immediate test for invertibility and linear independence.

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

For $n$ column vectors $\mathbf{v}_1, \dots, \mathbf{v}_n \in \mathbb{R}^n$, stacking them into an $n \times n$ matrix $A = [\mathbf{v}_1\ \cdots\ \mathbf{v}_n]$ provides an instant basis criterion: they are linearly independent (and hence form a basis of $\mathbb{R}^n$) \textbf{if and only if} $\det(A) \neq 0$.`,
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
    title: 'Partial Differentiation',
    subtitle: 'Total differentials, Maxwell relations, Jacobians, and Lagrange multipliers.',
    sections: [
      {
        id: '4-1',
        chapterNumber: 4,
        sectionCode: '4.1',
        title: 'Total Differentials, Exactness, and Chain Rule',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['1-4'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'State functions (U, H, A, G), Euler reciprocity, and Maxwell relations.',
          },
        ],
        learningObjectives: [
          'Distinguish exact differentials of state functions from path-dependent inexact differentials.',
          'Derive thermodynamic Maxwell relations using equality of mixed partial derivatives.',
        ],
      },
      {
        id: '4-2',
        chapterNumber: 4,
        sectionCode: '4.2',
        title: 'Implicit Differentiation, Jacobians, and Lagrange Multipliers',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['4-1', '3-3'],
        learningObjectives: [
          'Compute cyclic partial derivative identities and thermodynamic coordinate Jacobians.',
          'Optimize functions subject to algebraic constraints using Lagrange multipliers (Boltzmann distribution).',
        ],
      },
    ],
  },
  {
    number: 5,
    title: 'Multiple Integrals',
    subtitle: 'Iterated integrals, Jacobian determinants, and spherical coordinate normalization.',
    sections: [
      {
        id: '5-1',
        chapterNumber: 5,
        sectionCode: '5.1',
        title: 'Multiple Integrals, Polar/Spherical Jacobians, and Orbital Normalization',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['4-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Radial probability density 4 pi r^2 |R_{nl}(r)|^2 dr in spherical coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Transform volume integrals using the Jacobian determinant $|\det(\partial(x,y,z)/\partial(u,v,w))|$.`,
          String.raw`Normalize hydrogenic 3D wavefunctions over spherical volume element $r^2 \sin\theta\,dr\,d\theta\,d\phi$.`,
        ],
      },
    ],
  },
  {
    number: 6,
    title: 'Vector Analysis',
    subtitle: 'Gradient, divergence, curl, conservative fields, and Stokes / Gauss theorems.',
    sections: [
      {
        id: '6-1',
        chapterNumber: 6,
        sectionCode: '6.1',
        title: 'Gradient, Divergence, Curl, and Conservative Potentials',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['4-1', '5-1'],
        learningObjectives: [
          String.raw`Interpret $\nabla\phi$, $\nabla\cdot\mathbf{F}$, and $\nabla\times\mathbf{F}$ physically in electrostatic and fluid fields.`,
          String.raw`Verify path independence via $\nabla\times\mathbf{F} = \mathbf{0}$ and construct scalar potentials $U(\mathbf{r})$.`,
        ],
      },
      {
        id: '6-2',
        chapterNumber: 6,
        sectionCode: '6.2',
        title: "Green's, Divergence (Gauss), and Stokes' Theorems",
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['6-1'],
        learningObjectives: [
          'Convert flux integrals over closed surfaces into volume integrals of divergence.',
          'Connect circulation line integrals around closed loops to surface flux of curl.',
        ],
      },
    ],
  },
  {
    number: 7,
    title: 'Fourier Series and Transforms',
    subtitle: 'Harmonic decomposition, Parseval energy identity, and wavepacket transforms.',
    sections: [
      {
        id: '7-1',
        chapterNumber: 7,
        sectionCode: '7.1',
        title: 'Orthogonality, Trigonometric & Complex Fourier Series',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['2-2', '1-4'],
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
        id: '7-2',
        chapterNumber: 7,
        sectionCode: '7.2',
        title: 'Fourier Transforms, Convolution, and Uncertainty',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['7-1'],
        learningObjectives: [
          String.raw`Pass from discrete Fourier series to continuous Fourier integrals as $L \to \infty$.`,
          'Connect FT NMR free-induction decay and position–momentum wavepackets via Parseval.',
        ],
      },
    ],
  },
  {
    number: 8,
    title: 'Ordinary Differential Equations',
    subtitle: 'First-order integrating factors, harmonic oscillators, resonance, and Laplace transforms.',
    sections: [
      {
        id: '8-1',
        chapterNumber: 8,
        sectionCode: '8.1',
        title: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['4-1'],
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
        id: '8-2',
        chapterNumber: 8,
        sectionCode: '8.2',
        title: 'Second-Order Linear ODEs, Damping, and Driven Resonance',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['8-1', '2-2'],
        learningObjectives: [
          'Classify underdamped, critically damped, and overdamped solutions via characteristic roots.',
          'Find particular solutions using undetermined coefficients and variation of parameters.',
        ],
      },
    ],
  },
  {
    number: 9,
    title: 'Calculus of Variations',
    subtitle: 'Stationary functionals, Euler–Lagrange equations, and variational quantum bounds.',
    sections: [
      {
        id: '9-1',
        chapterNumber: 9,
        sectionCode: '9.1',
        title: 'Functionals, Variation, and the Euler–Lagrange Equation',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['4-2', '8-2'],
        learningObjectives: [
          String.raw`Derive the Euler–Lagrange equation from first-order stationarity $\delta J = 0$.`,
          'Connect variational stationary energy principles to Hartree–Fock and DFT.',
        ],
      },
    ],
  },
  {
    number: 10,
    title: 'Tensor Analysis',
    subtitle: 'Index notation, Kronecker delta, Levi-Civita symbol, and Cartesian coordinate invariants.',
    sections: [
      {
        id: '10-1',
        chapterNumber: 10,
        sectionCode: '10.1',
        title: 'Cartesian Tensors, Index Contraction, and Inertia/Polarizability Tensors',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['3-4', '6-1'],
        learningObjectives: [
          String.raw`Manipulate Einstein summation convention, $\delta_{ij}$, and $\varepsilon_{ijk}$ cleanly.`,
          'Represent anisotropic molecular polarizability and moment-of-inertia tensors.',
        ],
      },
    ],
  },
  {
    number: 11,
    title: 'Special Functions',
    subtitle: 'Gamma, Beta, Error functions, and Stirling’s asymptotic factorial expansion.',
    sections: [
      {
        id: '11-1',
        chapterNumber: 11,
        sectionCode: '11.1',
        title: 'Gamma, Beta, Error Functions, and Stirling’s Formula',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['5-1'],
        learningObjectives: [
          String.raw`Evaluate Gaussian and radial Slater integrals via $\Gamma\!\left(n + \dfrac{1}{2}\right)$.`,
          String.raw`Derive Stirling’s approximation $\ln N! \approx N \ln N - N$ via Laplace’s method.`,
        ],
      },
    ],
  },
  {
    number: 12,
    title: 'Series Solutions of Differential Equations',
    subtitle: 'Frobenius expansions, Legendre & Hermite polynomials, and spherical harmonics.',
    sections: [
      {
        id: '12-1',
        chapterNumber: 12,
        sectionCode: '12.1',
        title: 'Legendre, Hermite, Laguerre Polynomials, and Spherical Harmonics',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['8-2', '1-4'],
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
    number: 13,
    title: 'Partial Differential Equations',
    subtitle: 'Separation of variables in Cartesian, cylindrical, and spherical geometries.',
    sections: [
      {
        id: '13-1',
        chapterNumber: 13,
        sectionCode: '13.1',
        title: 'Separation of Variables: Diffusion, Wave, and Schrödinger Equations',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['7-1', '12-1'],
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
    number: 14,
    title: 'Functions of a Complex Variable',
    subtitle: 'Cauchy–Riemann equations, Laurent expansions, and contour residue integration.',
    sections: [
      {
        id: '14-1',
        chapterNumber: 14,
        sectionCode: '14.1',
        title: 'Analytic Functions, Cauchy–Riemann Conditions, and Residue Theorem',
        status: 'planned',
        estimatedMinutes: 40,
        prerequisites: ['2-3', '6-2'],
        learningObjectives: [
          'Test complex differentiability via Cauchy–Riemann equations and construct harmonic conjugates.',
          'Evaluate real improper integrals by closing contours and summing pole residues.',
        ],
      },
    ],
  },
  {
    number: 15,
    title: 'Probability and Statistics',
    subtitle: 'Distributions, expectation values, Stirling microstates, and experimental error propagation.',
    sections: [
      {
        id: '15-1',
        chapterNumber: 15,
        sectionCode: '15.1',
        title: 'Probability Distributions, Expectation Values, and Variance',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['11-1'],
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
