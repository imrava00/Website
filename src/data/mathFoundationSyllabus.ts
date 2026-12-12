import type { PageId } from '../App';

export type LectureSectionStatus = 'published' | 'planned';

export type SectionVisualId =
  | 'partial-sums-convergence'
  | 'convergence-tests-comparison'
  | 'alternating-series-bounds';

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
  boasReference: string;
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
  boasRange: string;
  subtitle: string;
  sections: MathSectionEntry[];
}

export const MATH_CHAPTERS: MathChapterGroup[] = [
  {
    number: 1,
    title: 'Infinite Series, Power Series',
    boasRange: 'Boas Ch. 1 (§1–§16)',
    subtitle: 'Sequences, partial sums, convergence tests, Taylor expansions, and perturbation approximations.',
    sections: [
      {
        id: '1-1',
        chapterNumber: 1,
        sectionCode: '1.1',
        title: 'Infinite Sequences, Partial Sums, and Geometric Series',
        boasReference: 'Boas 3rd ed., Ch. 1 §§1–4',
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
$$\sum_{n=2}^{\infty} \dfrac{3^{n+1}}{5^n} = \sum_{k=0}^{\infty} \dfrac{3^{k+3}}{5^{k+2}} = \dfrac{27}{25} \sum_{k=0}^{\infty} \left(\dfrac{3}{5}\right)^k = \dfrac{27}{25} \cdot \dfrac{1}{1 - \dfrac{3}{5}} = \dfrac{27}{25} \cdot \dfrac{5}{2} = \dfrac{27}{10}.$$`,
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
$$Z(\beta) = \dfrac{e^{-\beta\hbar\omega/2}}{1 - e^{-\beta\hbar\omega}} = \dfrac{1}{e^{\beta\hbar\omega/2} - e^{-\beta\hbar\omega/2}} = \dfrac{1}{2\sinh\!\left(\dfrac{\beta\hbar\omega}{2}\right)}.$$`,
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
$$\sum_{n=1}^{\infty} \left(\dfrac{1}{2}\right)^n = \dfrac{\dfrac{1}{2}}{1 - \dfrac{1}{2}} = 1, \qquad \sum_{n=1}^{\infty} \left(-\dfrac{1}{4}\right)^n = \dfrac{-\dfrac{1}{4}}{1 - \left(-\dfrac{1}{4}\right)} = -\dfrac{1}{5}.$$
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
        boasReference: 'Boas 3rd ed., Ch. 1 §§5–6',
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

\begin{remark}[Why Boas Emphasizes Limit Comparison]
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
$$L = \lim_{n\to\infty} \dfrac{a_n}{b_n} = \lim_{n\to\infty} \left(\dfrac{\sqrt{n}+4}{n^2 - n + 1} \cdot n^{3/2}\right) = \lim_{n\to\infty} \dfrac{n^2 + 4 n^{3/2}}{n^2 - n + 1} = 1.$$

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
        boasReference: 'Boas 3rd ed., Ch. 1 §§7–9',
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

Compare the two flagship examples of Boas Ch. 1:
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

Why does this matter in physics and chemistry? Consider calculating the electrostatic lattice energy (Madelung constant) of an ionic crystal such as $\text{NaCl}$ by summing alternating Coulomb interactions $\sum \pm \dfrac{1}{r_{ij}}$ over all ions. Because $r_{ij}$ grows slowly in 3D while the number of neighbors grows like $r_{ij}^2$, naive radial summation is only conditionally convergent (or even oscillatory depending on surface boundaries). As Boas stresses, you must never rearrange, regroup infinitely, or multiply two series term-by-term unless you have verified \textbf{absolute convergence} (or grouped in physically neutral Evjen cells).`,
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
$$\left(\dfrac{1}{2} - \dfrac{1}{4}\right) + \left(\dfrac{1}{6} - \dfrac{1}{8}\right) + \left(\dfrac{1}{10} - \dfrac{1}{12}\right) + \cdots = \dfrac{1}{2}\left(1 - \dfrac{1}{2} + \dfrac{1}{3} - \dfrac{1}{4} + \dfrac{1}{5} - \dfrac{1}{6} + \cdots\right).$$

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
            formulaTex: String.raw`\displaystyle \sum_{n=1}^{\infty} (-1)^{n-1} b_n \;\text{ converges if }\; b_{n+1} \le b_n \text{ and } \lim_{n\to\infty} b_n = 0`,
            conditionNote: String.raw`Requires $b_n > 0$ eventually decreasing and vanishing`,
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
        boasReference: 'Boas 3rd ed., Ch. 1 §§10–15',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['1-2', '1-3'],
        learningObjectives: [
          'Find radius and interval of convergence including endpoint testing.',
          String.raw`Derive Maclaurin and Taylor expansions for $e^x$, $\sin x$, $\cos x$, $\ln(1+x)$, and $(1+x)^p$.`,
          'Substitute and differentiate power series to linearize physical laws (e.g., Debye–Hückel, relativistic kinetic energy).',
        ],
      },
    ],
  },
  {
    number: 2,
    title: 'Complex Numbers',
    boasRange: 'Boas Ch. 2 (§1–§17)',
    subtitle: 'Argand geometry, Euler identity, roots of unity, and complex oscillatory representations.',
    sections: [
      {
        id: '2-1',
        chapterNumber: 2,
        sectionCode: '2.1',
        title: 'The Complex Plane, Modulus, and Conjugate Algebra',
        boasReference: 'Boas 3rd ed., Ch. 2 §§1–6',
        status: 'planned',
        estimatedMinutes: 20,
        prerequisites: ['1-4'],
        learningObjectives: [
          String.raw`Convert fluently between Cartesian ($x + iy$) and polar ($r e^{i\theta}$) coordinates.`,
          String.raw`Use complex conjugates to rationalize denominators and compute probability densities $|\psi|^2$.`,
        ],
      },
      {
        id: '2-2',
        chapterNumber: 2,
        sectionCode: '2.2',
        title: "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
        boasReference: 'Boas 3rd ed., Ch. 2 §§7–10',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['2-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel Molecular Orbitals',
            context: 'Frost circles and cyclic polyene energy levels derived from n-th roots of unity.',
          },
        ],
        learningObjectives: [
          String.raw`Prove $e^{i\theta} = \cos\theta + i\sin\theta$ directly from Maclaurin power series.`,
          String.raw`Compute all $n$ distinct complex $n$-th roots and relate them to cyclic symmetry in conjugated rings.`,
        ],
      },
      {
        id: '2-3',
        chapterNumber: 2,
        sectionCode: '2.3',
        title: 'Complex Logarithms, Hyperbolic Functions, and Phase',
        boasReference: 'Boas 3rd ed., Ch. 2 §§11–17',
        status: 'planned',
        estimatedMinutes: 25,
        prerequisites: ['2-2'],
        learningObjectives: [
          String.raw`Relate $\cosh x$ and $\sinh x$ to circular trigonometric functions via imaginary arguments.`,
          String.raw`Evaluate principal and multi-valued branches of $\ln z$ and $z^w$.`,
        ],
      },
    ],
  },
  {
    number: 3,
    title: 'Linear Algebra',
    boasRange: 'Boas Ch. 3 (§1–§14)',
    subtitle: 'Vector spaces, determinants, eigenvalue problems, and Hermitian diagonalization.',
    sections: [
      {
        id: '3-1',
        chapterNumber: 3,
        sectionCode: '3.1',
        title: 'Linear Systems, Row Reduction, and Rank',
        boasReference: 'Boas 3rd ed., Ch. 3 §§1–2',
        status: 'planned',
        estimatedMinutes: 25,
        prerequisites: [],
        chemistryConnections: [
          {
            pageId: 'equation-balancer',
            label: 'Stoichiometric Equation Balancer',
            context: 'Null-space kernel vectors of elemental composition matrices.',
          },
        ],
        learningObjectives: [
          'Reduce augmented matrices to RREF to classify unique, infinite, or inconsistent solutions.',
          'Compute the null space (kernel) for stoichiometric conservation equations.',
        ],
      },
      {
        id: '3-2',
        chapterNumber: 3,
        sectionCode: '3.2',
        title: 'Determinants, Vector Spaces, and Inner Products',
        boasReference: 'Boas 3rd ed., Ch. 3 §§3–8, 10',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['3-1'],
        learningObjectives: [
          'Interpret determinants geometrically as signed volume scaling factors.',
          'Construct orthonormal basis sets using Gram–Schmidt orthogonalization.',
        ],
      },
      {
        id: '3-3',
        chapterNumber: 3,
        sectionCode: '3.3',
        title: 'Eigenvalues, Eigenvectors, and Similarity Diagonalization',
        boasReference: 'Boas 3rd ed., Ch. 3 §11',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['3-2', '2-2'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Secular determinants det(H - E S) = 0 and LCAO coefficient eigenvectors.',
          },
        ],
        learningObjectives: [
          String.raw`Solve characteristic secular polynomials $\det(A - \lambda I) = 0$ and find eigenspaces.`,
          String.raw`Diagonalize real symmetric matrices via orthogonal change-of-basis matrices $C^T A C = D$.`,
        ],
      },
    ],
  },
  {
    number: 4,
    title: 'Partial Differentiation',
    boasRange: 'Boas Ch. 4 (§1–§13)',
    subtitle: 'Total differentials, Maxwell relations, Jacobians, and Lagrange multipliers.',
    sections: [
      {
        id: '4-1',
        chapterNumber: 4,
        sectionCode: '4.1',
        title: 'Total Differentials, Exactness, and Chain Rule',
        boasReference: 'Boas 3rd ed., Ch. 4 §§1–5',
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
        boasReference: 'Boas 3rd ed., Ch. 4 §§6–10',
        status: 'planned',
        estimatedMinutes: 35,
        prerequisites: ['4-1', '3-2'],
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
    boasRange: 'Boas Ch. 5 (§1–§5)',
    subtitle: 'Iterated integrals, Jacobian determinants, and spherical coordinate normalization.',
    sections: [
      {
        id: '5-1',
        chapterNumber: 5,
        sectionCode: '5.1',
        title: 'Multiple Integrals, Polar/Spherical Jacobians, and Orbital Normalization',
        boasReference: 'Boas 3rd ed., Ch. 5 §§1–5',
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
    boasRange: 'Boas Ch. 6 (§1–§11)',
    subtitle: 'Gradient, divergence, curl, conservative fields, and Stokes / Gauss theorems.',
    sections: [
      {
        id: '6-1',
        chapterNumber: 6,
        sectionCode: '6.1',
        title: 'Gradient, Divergence, Curl, and Conservative Potentials',
        boasReference: 'Boas 3rd ed., Ch. 6 §§1–8',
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
        boasReference: 'Boas 3rd ed., Ch. 6 §§9–11',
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
    boasRange: 'Boas Ch. 7 (§1–§12)',
    subtitle: 'Harmonic decomposition, Parseval energy identity, and wavepacket transforms.',
    sections: [
      {
        id: '7-1',
        chapterNumber: 7,
        sectionCode: '7.1',
        title: 'Orthogonality, Trigonometric & Complex Fourier Series',
        boasReference: 'Boas 3rd ed., Ch. 7 §§1–8',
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
        boasReference: 'Boas 3rd ed., Ch. 7 §§9–12',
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
    boasRange: 'Boas Ch. 8 (§1–§13)',
    subtitle: 'First-order integrating factors, harmonic oscillators, resonance, and Laplace transforms.',
    sections: [
      {
        id: '8-1',
        chapterNumber: 8,
        sectionCode: '8.1',
        title: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
        boasReference: 'Boas 3rd ed., Ch. 8 §§1–4',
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
        boasReference: 'Boas 3rd ed., Ch. 8 §§5–11',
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
    boasRange: 'Boas Ch. 9 (§1–§8)',
    subtitle: 'Stationary functionals, Euler–Lagrange equations, and variational quantum bounds.',
    sections: [
      {
        id: '9-1',
        chapterNumber: 9,
        sectionCode: '9.1',
        title: 'Functionals, Variation, and the Euler–Lagrange Equation',
        boasReference: 'Boas 3rd ed., Ch. 9 §§1–8',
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
    boasRange: 'Boas Ch. 10 (§1–§10)',
    subtitle: 'Index notation, Kronecker delta, Levi-Civita symbol, and Cartesian coordinate invariants.',
    sections: [
      {
        id: '10-1',
        chapterNumber: 10,
        sectionCode: '10.1',
        title: 'Cartesian Tensors, Index Contraction, and Inertia/Polarizability Tensors',
        boasReference: 'Boas 3rd ed., Ch. 10 §§1–5',
        status: 'planned',
        estimatedMinutes: 30,
        prerequisites: ['3-3', '6-1'],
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
    boasRange: 'Boas Ch. 11 (§1–§12)',
    subtitle: 'Gamma, Beta, Error functions, and Stirling’s asymptotic factorial expansion.',
    sections: [
      {
        id: '11-1',
        chapterNumber: 11,
        sectionCode: '11.1',
        title: 'Gamma, Beta, Error Functions, and Stirling’s Formula',
        boasReference: 'Boas 3rd ed., Ch. 11 §§1–11',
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
    boasRange: 'Boas Ch. 12 (§1–§23)',
    subtitle: 'Frobenius expansions, Legendre & Hermite polynomials, and spherical harmonics.',
    sections: [
      {
        id: '12-1',
        chapterNumber: 12,
        sectionCode: '12.1',
        title: 'Legendre, Hermite, Laguerre Polynomials, and Spherical Harmonics',
        boasReference: 'Boas 3rd ed., Ch. 12 §§1–22',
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
    boasRange: 'Boas Ch. 13 (§1–§9)',
    subtitle: 'Separation of variables in Cartesian, cylindrical, and spherical geometries.',
    sections: [
      {
        id: '13-1',
        chapterNumber: 13,
        sectionCode: '13.1',
        title: 'Separation of Variables: Diffusion, Wave, and Schrödinger Equations',
        boasReference: 'Boas 3rd ed., Ch. 13 §§1–7',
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
    boasRange: 'Boas Ch. 14 (§1–§11)',
    subtitle: 'Cauchy–Riemann equations, Laurent expansions, and contour residue integration.',
    sections: [
      {
        id: '14-1',
        chapterNumber: 14,
        sectionCode: '14.1',
        title: 'Analytic Functions, Cauchy–Riemann Conditions, and Residue Theorem',
        boasReference: 'Boas 3rd ed., Ch. 14 §§1–7',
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
    boasRange: 'Boas Ch. 15 (§1–§10)',
    subtitle: 'Distributions, expectation values, Stirling microstates, and experimental error propagation.',
    sections: [
      {
        id: '15-1',
        chapterNumber: 15,
        sectionCode: '15.1',
        title: 'Probability Distributions, Expectation Values, and Variance',
        boasReference: 'Boas 3rd ed., Ch. 15 §§1–8',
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
