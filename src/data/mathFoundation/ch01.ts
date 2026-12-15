import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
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
  };

export default chapter;
