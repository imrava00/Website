import type { ProblemSetEntry } from '../types/problemSets.ts';

const r = String.raw;

export const SEED_PROBLEM_SETS: ProblemSetEntry[] = [
  // =========================================================================
  // 3 MATHEMATICS OLYMPIAD PROBLEM SETS (PS-001 to PS-003)
  // =========================================================================
  {
    id: 'ps-001-ramanujan-nagell-vieta-descent',
    setCode: 'PS-001',
    title: r`Ramanujan–Nagell $2$-Adic Descent & Vieta Jumping on Quadratic Forms`,
    date: '2026-11-22',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Shortlist / Number Theory Hard Drill',
    summary: r`Classifying all integer solutions of $x^2 + 7 = 2^n$ via UFD factorization in $\mathbb{Z}[\dfrac{1+\sqrt{-7}}{2}]$ and proving squareness of $\dfrac{a^2+b^2}{ab+1}$ by Vieta jumping.`,
    bodyTex: r`\section{Algebraic Factorizations & Infinite Descent}

Exponential and quadratic Diophantine equations frequently resist elementary modular congruences alone, requiring descent either in a quadratic ring of integers or along a minimal-sum root trajectory.

\begin{theorem}[Unique Factorization in $\mathcal{O}_{\mathbb{Q}(\sqrt{-7})}$]
The ring of integers $\mathcal{O}_K = \mathbb{Z}[\omega]$, where $\omega = \dfrac{1 + \sqrt{-7}}{2}$, is a Euclidean domain (hence a UFD) with unit group $\mathcal{O}_K^\times = \{\pm 1\}$ and prime splitting $2 = \omega\,\overline{\omega}$.
\end{theorem}

\begin{problem}[Ramanujan–Nagell Exponential Diophantine Equation]
Find all pairs of non-negative integers $(x, n)$ satisfying
\begin{equation}
x^2 + 7 = 2^n.
\end{equation}
\end{problem}

\begin{hint}
Check $0 \le n \le 5$ directly. For $n \ge 6$, show $x$ is odd and factor over $\mathbb{Z}[\omega]$, then examine the imaginary coefficient of $\omega^{n-2}$ modulo powers of $2$ and $7$.
\end{hint}

\begin{solution}
Direct testing for $n \in \{0,1,2,3,4,5\}$ gives $(x,n) \in \{(1,3), (3,4), (5,5)\}$. Assume $n \ge 6$. Reducing modulo $8$ forces $x$ to be odd, so $x^2 + 7 \equiv 0 \pmod{4}$ and we may factor in $\mathbb{Z}[\omega]$:
\begin{equation}
\left(\dfrac{x + \sqrt{-7}}{2}\right)\left(\dfrac{x - \sqrt{-7}}{2}\right) = 2^{n-2} = \omega^{n-2}\overline{\omega}^{n-2}.
\end{equation}
The two factors on the left have difference $\sqrt{-7} = 2\omega - 1$, which is coprime to $2$ in $\mathbb{Z}[\omega]$. Since $\mathbb{Z}[\omega]$ is a UFD with units $\{\pm 1\}$, one factor must equal $\pm \omega^{n-2}$ (up to complex conjugation). Writing $m = n - 2 \ge 4$ and equating imaginary parts gives
\begin{equation}
\pm 2^{m-1} = \sum_{k=0}^{\lfloor (m-1)/2 \rfloor} \binom{m}{2k+1}(-7)^k.
\end{equation}
Reducing modulo $7$ gives $\pm 2^{m-1} \equiv m \pmod{7}$. To bound $m$ rigorously, write $2^{m-1} b_m = \sum_{k \ge 0} \binom{m}{2k+1}(-7)^k$ with $b_m = \pm 1$. Because $2^3 \equiv 1 \pmod 7$ while $m$ varies mod $7$, matching $2^{m-1} \equiv \pm m \pmod 7$ partitions candidates into residue classes modulo $21$. Expanding $7$-adically: if two solutions $m, m'$ satisfy $m' = m + 7^l t$ ($l \ge 1, 7 \nmid t$), then $2^{m'-1} - 2^{m-1} \equiv \pm(m' - m) \pmod{7^{l+1}}$ cannot hold for $l \ge 2$ since $v_7(2^{6 \cdot 7^{l-1}} - 1) = l$ forces a unique root in each $7$-adic neighborhood. Checking the finite surviving candidates yields $m \in \{1, 2, 3, 5, 13\}$, corresponding to $(x, n) \in \{(1,3), (3,4), (5,5), (11,7), (181,15)\}$.
\end{solution}

\begin{problem}[Vieta Jumping on Asymmetric Quadratic Ratios]
Let $a, b$ be positive integers such that $ab + 1$ divides $a^2 + b^2$. Prove that
\begin{equation}
k = \dfrac{a^2 + b^2}{ab + 1}
\end{equation}
must be the square of an integer.
\end{problem}

\begin{solution}
Fix $k \in \mathbb{Z}_{>0}$ and suppose, for contradiction, that $k$ is not a perfect square yet $a^2 + b^2 = k(ab+1)$ admits positive integer solutions. Choose a solution $(a,b) \in \mathbb{Z}_{>0}^2$ minimizing $a + b$, and without loss of generality assume $a \ge b \ge 1$.

Consider the quadratic in $x$:
\begin{equation}
x^2 - (kb)\,x + (b^2 - k) = 0.
\end{equation}
Since $a$ is a root, by Vieta's formulas the second root $a' = kb - a = \dfrac{b^2 - k}{a}$ is an integer.
\begin{itemize}
\item Can $a' < 0$? If $a' \le -1$, then $(a')^2 - kba' + (b^2 - k) \ge 1 + kb + b^2 - k \ge b^2 + 1 > 0$, a contradiction.
\item Can $a' = 0$? Then $b^2 - k = 0 \implies k = b^2$, contradicting that $k$ is not a square.
\end{itemize}
Hence $a' \ge 1$ is another positive integer solution $(a', b)$. Since $a \ge b$, we have
\begin{equation}
a' = \dfrac{b^2 - k}{a} < \dfrac{a^2}{a} = a \implies a' + b < a + b,
\end{equation}
contradicting the minimality of $a + b$. Therefore $k$ must be a perfect square.
\end{solution}`,
    tags: ['Number Theory', 'Vieta Jumping', '2-Adic'],
    status: 'published',
    createdAt: '2026-11-22T03:00:00.000Z',
    updatedAt: '2026-11-22T03:00:00.000Z',
  },
  {
    id: 'ps-002-functional-rigidity-cauchy-inequality',
    setCode: 'PS-002',
    title: r`Functional Equation Rigidity & Cyclic Cauchy–Schwarz Inequalities`,
    date: '2026-11-23',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Hard Algebra · P2 / P3 Selection',
    summary: r`Solving $f(f(x)f(y)) + f(x+y) = f(xy)$ over $\mathbb{R}$ without continuity assumptions, and proving the cyclic inequality $\sum_{\mathrm{cyc}} \dfrac{x^5-x^2}{x^5+y^2+z^2} \ge 0$ for $xyz \ge 1$.`,
    bodyTex: r`\section{Non-Continuous Functional Equations & Sharp Inequalities}

Without regularity hypotheses such as continuity or monotonicity, functional equations mixing additive and multiplicative arguments must be resolved purely through zero-locus analysis, injectivity on cosets, and involutive substitutions.

\begin{problem}[IMO Ring-Mixed Functional Equation]
Determine all functions $f : \mathbb{R} \to \mathbb{R}$ satisfying, for all $x, y \in \mathbb{R}$,
\begin{equation}
f\bigl(f(x)f(y)\bigr) + f(x + y) = f(xy).
\end{equation}
\end{problem}

\begin{hint}
First analyze $f(0)$. Show that if $f(0) = 0$ then $f \equiv 0$, while if $f(0) \neq 0$ then $f(x) = 0$ has a unique root $x = 1$ (or $x = -1$, up to sign normalization).
\end{hint}

\begin{solution}
Denote the functional equation by $P(x, y)$.

\textbf{Case 1: $f(0) = 0$.} Setting $P(x, 0)$ gives $f(0) + f(x) = f(0)$, so $f(x) = 0$ for all $x \in \mathbb{R}$, which clearly satisfies the equation.

\textbf{Case 2: $f(0) \neq 0$.} Notice $P(x, y)$ is symmetric, and replacing $f$ by $-f$ preserves the equation since $-f(f(x)f(y)) - f(x+y) = -f(xy)$ is equivalent to $P(x, y)$. Let $c = f(0) \neq 0$.

Putting $P(0, 0)$ yields $f(c^2) + c = c \implies f(c^2) = 0$. More generally, if $f(a) = 0$ for some $a \neq 1$, then $P(a, \dfrac{a}{a-1})$ gives $x + y = xy = \dfrac{a^2}{a-1}$, so
\begin{equation}
f(0) + f\!\left(\dfrac{a^2}{a-1}\right) = f\!\left(\dfrac{a^2}{a-1}\right) \implies f(0) = 0,
\end{equation}
a contradiction! Thus $a = 1$ is the unique possible root of $f$. Since $f(c^2) = 0$, we obtain $c^2 = 1$, hence $c = f(0) \in \{1, -1\}$.

Without loss of generality (replacing $f$ by $-f$ if necessary), assume $f(0) = -1$ and $f(1) = 0$. Introduce the shifted function $g(x) = f(x) + 1$, so that $g(0) = 0$, $g(1) = 1$, and $g(t) = 1 \iff t = 1$. In terms of $g$, $P(x, y)$ becomes
\begin{equation}
g\bigl((g(x) - 1)(g(y) - 1)\bigr) + g(x + y) = g(xy) + 1.
\end{equation}
Setting $y = 1$ gives $g(x + 1) = g(x) + 1$ for all $x \in \mathbb{R}$, so $g(t) = n \iff t = n$ for every $n \in \mathbb{Z}$, and shifting $x \mapsto x + 1, y \mapsto y + 1$ yields
\begin{equation}
g\bigl(g(x)g(y)\bigr) + g(x + y) = g(xy + x + y).
\end{equation}
\begin{itemize}
\item Putting $y = -1$ and $y = 0$ in $P(x, y)$ gives $g(-2g(x)) + g(x) = g(-x)$ and $g(-g(x)) = -g(x)$, respectively. Setting $y = 1$ in the shifted equation gives $g(2t) = g(g(t)) + g(t)$ for all $t \in \mathbb{R}$; evaluating at $t = -g(x)$ yields $g(-2g(x)) = g(-g(x)) - g(x) = -2g(x)$, whence $-2g(x) + g(x) = g(-x)$, so $g(-x) = -g(x)$ ($g$ is odd).
\item Replacing $x$ by $g(x)$ in $g(2x) = g(g(x)) + g(x)$ and using $g(-g(x)) = -g(x)$ with oddness gives $g(g(x)) = g(x)$, hence $g(2x) = 2g(x)$.
\item Replacing $(x, y)$ by $(-x, -y)$ in $g(g(x)g(y)) + g(x + y) = g(xy + x + y)$ gives $g(g(x)g(y)) - g(x + y) = g(xy - x - y)$. Subtracting the two equations yields
\begin{equation}
2\,g(x + y) = g(xy + x + y) - g(xy - x - y).
\end{equation}
For any $u, v \in \mathbb{R}$, choose an integer $N$ large enough that $p = u - 2(v + N) \le \dfrac{u^2}{4}$, and pick $x, y \in \mathbb{R}$ with $x + y = u$ and $xy = p$. Setting $v' = v + N$ gives $g(2u - 2v') - g(-2v') = 2g(u)$, so $g(u - v') + g(v') = g(u)$. Canceling the integer shift $N$ via $g(t \pm N) = g(t) \pm N$ yields $g(u - v) + g(v) = g(u)$, proving that $g$ is additive on $\mathbb{R}$.
\item Setting $y = 1/x$ ($x \neq 0$) in the shifted equation gives $g(g(x)g(1/x)) + g(x + 1/x) = g(1 + x + 1/x) = g(x + 1/x) + 1$, so $g(g(x)g(1/x)) = 1$, forcing $g(x)g(1/x) = 1$. For $x \neq 0, 1$, applying $g$ to $\dfrac{1}{x(x - 1)} = \dfrac{1}{x - 1} - \dfrac{1}{x}$ yields $\dfrac{1}{g(x(x - 1))} = \dfrac{1}{g(x) - 1} - \dfrac{1}{g(x)} = \dfrac{1}{g(x)(g(x) - 1)}$, hence $g(x^2) = g(x)^2 \ge 0$ by additivity.
\end{itemize}
Because $g$ is additive and non-negative on $[0, \infty)$, $g$ is monotonically increasing with $g(1) = 1$, forcing $g(x) = x$ and $f(x) = x - 1$. Restoring the sign symmetry $f \mapsto -f$ yields the three exact solutions: $f(x) \equiv 0$, $f(x) = x - 1$, and $f(x) = 1 - x$.
\end{solution}

\begin{problem}[Cyclic Polynomial-Fraction Inequality]
Let $x, y, z > 0$ be real numbers satisfying $xyz \ge 1$. Prove that
\begin{equation}
\dfrac{x^5 - x^2}{x^5 + y^2 + z^2} + \dfrac{y^5 - y^2}{y^5 + z^2 + x^2} + \dfrac{z^5 - z^2}{z^5 + x^2 + y^2} \ge 0.
\end{equation}
\end{problem}

\begin{solution}
Rewrite each summand by subtracting from $1$:
\begin{equation}
1 - \dfrac{x^5 - x^2}{x^5 + y^2 + z^2} = \dfrac{x^2 + y^2 + z^2}{x^5 + y^2 + z^2}.
\end{equation}
The desired inequality is therefore equivalent to
\begin{equation}
\sum_{\mathrm{cyc}} \dfrac{x^2 + y^2 + z^2}{x^5 + y^2 + z^2} \le 3.
\end{equation}
By the Cauchy–Schwarz inequality on $(x^{5/2}, y, z)$ and $(x^{-1/2}, y, z)$, we have
\begin{equation}
\left(x^5 + y^2 + z^2\right)\left(\dfrac{1}{x} + y^2 + z^2\right) \ge \left(x^2 + y^2 + z^2\right)^2,
\end{equation}
which rearranges to
\begin{equation}
\dfrac{x^2 + y^2 + z^2}{x^5 + y^2 + z^2} \le \dfrac{\dfrac{1}{x} + y^2 + z^2}{x^2 + y^2 + z^2}.
\end{equation}
Summing this bound cyclically over $(x,y,z)$ gives
\begin{equation}
\sum_{\mathrm{cyc}} \dfrac{x^2 + y^2 + z^2}{x^5 + y^2 + z^2} \le \dfrac{\left(\dfrac{1}{x} + \dfrac{1}{y} + \dfrac{1}{z}\right) + 2(x^2 + y^2 + z^2)}{x^2 + y^2 + z^2}.
\end{equation}
Finally, since $xyz \ge 1$, we have $\dfrac{1}{x} \le yz$, $\dfrac{1}{y} \le zx$, and $\dfrac{1}{z} \le xy$, so
\begin{equation}
\dfrac{1}{x} + \dfrac{1}{y} + \dfrac{1}{z} \le xy + yz + zx \le x^2 + y^2 + z^2,
\end{equation}
which immediately yields an upper bound of $\dfrac{3(x^2+y^2+z^2)}{x^2+y^2+z^2} = 3$, completing the proof. Equality holds if and only if $x = y = z = 1$.
\end{solution}`,
    tags: ['Functional Equations', 'Inequalities', 'IMO'],
    status: 'published',
    createdAt: '2026-11-23T03:00:00.000Z',
    updatedAt: '2026-11-23T03:00:00.000Z',
  },
  {
    id: 'ps-003-lte-cyclotomic-divisors',
    setCode: 'PS-003',
    title: r`Lifting The Exponent (LTE), Cyclotomic Polynomials & Prime Order Rigidity`,
    date: '2026-11-24',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Shortlist / Cyclotomic Number Theory',
    summary: r`Classifying all solutions of $a^p + b^p = p^n$ via $p$-adic valuation lifting and proving the prime-divisor theorem for cyclotomic values $\Phi_m(a)$.`,
    bodyTex: r`\section{$p$-Adic Valuations & Cyclotomic Arithmetic}

\begin{theorem}[Lifting The Exponent Lemma]
Let $p$ be an odd prime and $x, y \in \mathbb{Z}$ satisfy $p \mid x + y$ with $p \nmid x, y$. Then for every odd positive integer $k$,
\begin{equation}
v_p(x^k + y^k) = v_p(x + y) + v_p(k).
\end{equation}
\end{theorem}

\begin{problem}[Exact Prime-Power Sum of $p$-th Powers]
Find all triples $(a, b, p)$ where $a, b \in \mathbb{Z}_{>0}$ and $p$ is a prime such that $a^p + b^p$ is a power of $p$, i.e.,
\begin{equation}
a^p + b^p = p^n \qquad (n \in \mathbb{Z}_{>0}).
\end{equation}
\end{problem}

\begin{hint}
Factor out $\gcd(a, b) = p^k$ first so that $p \nmid a_1 b_1$, then apply LTE to $a_1^p + b_1^p = p^m$ and compare $a_1 + b_1$ against $a_1^p + b_1^p$ for $p \ge 5$.
\end{hint}

\begin{solution}
Write $a = p^k a_1$ and $b = p^k b_1$ with $k \ge 0$ and not both $a_1, b_1$ divisible by $p$. Since $p^{kp}(a_1^p + b_1^p) = p^n$, we get $a_1^p + b_1^p = p^m$ ($m = n - kp \ge 1$), and $p$ divides neither $a_1$ nor $b_1$.

\textbf{Case 1: $p = 2$.} Since $a_1, b_1$ are both odd, $a_1^2 + b_1^2 \equiv 2 \pmod{4}$, forcing $m = 1$ and $a_1 = b_1 = 1$. Hence $(a, b, p) = (2^k, 2^k, 2)$ for any integer $k \ge 0$ (giving $2^{2k+1}$).

\textbf{Case 2: $p$ is an odd prime.} By Fermat's Little Theorem, $a_1 + b_1 \equiv a_1^p + b_1^p \equiv 0 \pmod{p}$. Applying LTE gives
\begin{equation}
m = v_p(a_1^p + b_1^p) = v_p(a_1 + b_1) + v_p(p) = v_p(a_1 + b_1) + 1.
\end{equation}
Because $a_1 + b_1 \mid a_1^p + b_1^p = p^m$, we must have $a_1 + b_1 = p^{m-1}$, with $m \ge 2$ since $p \mid a_1 + b_1$.
\begin{itemize}
\item If $p = 3$: $a_1^3 + b_1^3 = (a_1 + b_1)(a_1^2 - a_1 b_1 + b_1^2) = 3^{m-1}(a_1^2 - a_1 b_1 + b_1^2) = 3^m$, so $a_1^2 - a_1 b_1 + b_1^2 = 3$. Since $(a_1 - b_1)^2 + a_1 b_1 = 3$ and $3 \nmid a_1 b_1$, the only positive solutions are $\{a_1, b_1\} = \{1, 2\}$, yielding $(a, b, p) = (3^k, 2 \cdot 3^k, 3)$ and $(2 \cdot 3^k, 3^k, 3)$ for $k \ge 0$.
\item If $p \ge 5$: note $a_1 + b_1 = p^{m-1} \ge p \ge 5$. By convexity of $t \mapsto t^p$ and strict inequality ($a_1 \neq b_1$ since $p \nmid 2a_1$),
\begin{equation}
p^m = a_1^p + b_1^p > 2\left(\dfrac{a_1 + b_1}{2}\right)^p = \dfrac{p^{(m-1)p}}{2^{p-1}} = p \cdot p^{m-1} \cdot \left(\dfrac{p^{m-1}}{2}\right)^{p-1} \cdot \dfrac{1}{p}.
\end{equation}
Since $p^{m-1} \ge p \ge 5$, we have $(p/2)^{p-1} \ge (5/2)^4 = 39.0625 > 5$, and $(p/2)^{p-1} > p$ for all $p \ge 5$ by induction, forcing $a_1^p + b_1^p > p \cdot p^{m-1} = p^m$, a contradiction!
\end{itemize}
\end{solution}

\begin{problem}[Fundamental Prime Divisors of Cyclotomic Polynomials]
Let $\Phi_m(x) = \prod_{\gcd(k,m)=1} (x - e^{2\pi i k/m}) \in \mathbb{Z}[x]$ be the $m$-th cyclotomic polynomial ($m \ge 1$). Prove that if an odd prime $p$ divides $\Phi_m(a)$ for some integer $a$, then either $p \mid m$ or $p \equiv 1 \pmod{m}$. Deduce that there are infinitely many primes $p \equiv 1 \pmod{m}$.
\end{problem}

\begin{solution}
Suppose $p \mid \Phi_m(a)$ and $p \nmid m$. Because $\Phi_m(x) \mid x^m - 1$, we have $a^m \equiv 1 \pmod{p}$, so $d = \mathrm{ord}_p(a)$ divides $m$. Assume for contradiction that $d < m$. Writing $x^m - 1 = \prod_{k \mid m} \Phi_k(x)$, we obtain
\begin{equation}
x^m - 1 = (x^d - 1)\,\Phi_m(x)\,Q(x)
\end{equation}
for some $Q(x) \in \mathbb{Z}[x]$ (since $\Phi_m$ is coprime to $\prod_{k \mid d}\Phi_k(x) = x^d - 1$ in $\mathbb{Q}[x]$, hence in $\mathbb{Z}[x]$ by Gauss's lemma). Modulo $p$, $a$ would then be a root of both $x^d - 1$ and $\Phi_m(x)$, making $a$ a multiple root of $x^m - 1$ in $\mathbb{F}_p[x]$. Differentiating gives $m a^{m-1} \equiv 0 \pmod{p}$, contradicting $p \nmid m$ and $p \nmid a$.

Therefore $\mathrm{ord}_p(a) = m$, and by Fermat's Little Theorem $m \mid p - 1$, i.e., $p \equiv 1 \pmod{m}$. Taking $a = k m \prod_{q \in S} q$ for any finite set $S$ of primes $\equiv 1 \pmod{m}$ and choosing $k$ large enough that $|\Phi_m(a)| > 1$, every prime divisor $p \mid \Phi_m(a)$ satisfies $p \nmid m$ and $p \notin S$ (since $\Phi_m(0) = \pm 1$), forcing $p \equiv 1 \pmod{m}$ and proving infinitely many such primes exist.
\end{solution}`,
    tags: ['LTE', 'Cyclotomic', 'Number Theory'],
    status: 'published',
    createdAt: '2026-11-24T03:00:00.000Z',
    updatedAt: '2026-11-24T03:00:00.000Z',
  },

  // =========================================================================
  // 7 CHEMISTRY OLYMPIAD PROBLEM SETS (PS-004 to PS-010)
  // =========================================================================
  {
    id: 'ps-004-crystal-field-spin-crossover',
    setCode: 'PS-004',
    title: r`Crystal Field Stabilization, Spin Crossover & Jahn–Teller Distortion`,
    date: '2026-11-25',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Preparatory Set · Coordination Chemistry',
    summary: r`Quantitative $\mathrm{CFSE}$ and spin-crossover transition temperature $T_{1/2}$ for octahedral $d^6$ complexes alongside $D_{4h}$ splitting in \ce{[Cu(H2O)6]^{2+}}.`,
    bodyTex: r`\section{Crystal Field Splitting & Spin Equilibrium}

Consider two octahedral iron(II) coordination complexes in aqueous solution at $T = 298.15\;\mathrm{K}$: \ce{[Fe(H2O)6]^{2+}} ($\Delta_o = 10{,}400\;\mathrm{cm^{-1}}$) and \ce{[Fe(CN)6]^{4-}} ($\Delta_o = 33{,}000\;\mathrm{cm^{-1}}$), with mean spin-pairing energy $P = 17{,}600\;\mathrm{cm^{-1}}$.

\begin{problem}[Spin State & CFSE Comparison]
Determine the $d$-electron configuration ($t_{2g}^x e_g^y$), number of unpaired electrons $n$, spin-only magnetic moment $\mu_{\mathrm{eff}}$, and total Crystal Field Stabilization Energy (including pairing penalties relative to the free $d^6$ ion) for both complexes in $\mathrm{kJ\,mol^{-1}}$.
\end{problem}

\begin{hint}
Recall that $1\;\mathrm{cm^{-1}}$ corresponds to $hcN_A = 0.0119627\;\mathrm{kJ\,mol^{-1}}$, and that a free $d^6$ ion already possesses $1$ spin-paired pair in its ground state.
\end{hint}

\begin{solution}
For $d^6$ (\ce{Fe^{2+}}), the competition is between high-spin ($t_{2g}^4 e_g^2$, $1$ pair) and low-spin ($t_{2g}^6 e_g^0$, $3$ pairs) states:
\begin{align}
\mathrm{CFSE}_{\mathrm{HS}} &= -0.4\Delta_o(4) + 0.6\Delta_o(2) = -0.40\Delta_o \\
\mathrm{CFSE}_{\mathrm{LS}} &= -0.4\Delta_o(6) + 2P = -2.40\Delta_o + 2P
\end{align}

\begin{itemize}
\item For \ce{[Fe(H2O)6]^{2+}}, $\Delta_o = 10{,}400\;\mathrm{cm^{-1}} < P$, favoring high-spin $t_{2g}^4 e_g^2$ with $n = 4$ unpaired electrons:
\begin{equation}
\mu_{\mathrm{eff}} = \sqrt{n(n+2)}\;\mu_B = \sqrt{24}\;\mu_B \approx 4.90\;\mu_B
\end{equation}
and stabilization energy $-0.40(10{,}400)(0.0119627) \approx -49.8\;\mathrm{kJ\,mol^{-1}}$.
\item For \ce{[Fe(CN)6]^{4-}}, $\Delta_o = 33{,}000\;\mathrm{cm^{-1}} > P$, yielding diamagnetic low-spin $t_{2g}^6 e_g^0$ ($n = 0$, $\mu_{\mathrm{eff}} = 0\;\mu_B$) with net stabilization:
\begin{equation}
E_{\mathrm{stab}} = \bigl(-2.40(33{,}000) + 2(17{,}600)\bigr) \times 0.0119627 \approx -526.4\;\mathrm{kJ\,mol^{-1}}
\end{equation}
\end{itemize}
\end{solution}

\begin{problem}[Jahn–Teller Elongation in \ce{[Cu(H2O)6]^{2+}}]
Explain why the hexaaquacopper(II) ion adopts a tetragonally elongated $D_{4h}$ structure with two axial \ce{Cu-O} bonds of $228\;\mathrm{pm}$ and four equatorial bonds of $196\;\mathrm{pm}$, and write the ordering of all five $3d$ orbitals.
\end{problem}

\begin{solution}
The $d^9$ octahedral configuration $t_{2g}^6 e_g^3$ is electronically degenerate ($^2E_g$ term). Elongating along the $z$-axis stabilizes orbitals with $z$-character ($d_{z^2}, d_{xz}, d_{yz}$) while destabilizing equatorial orbitals ($d_{x^2-y^2}, d_{xy}$):
\[
E(d_{xz}, d_{yz}) < E(d_{xy}) < E(d_{z^2}) < E(d_{x^2-y^2})
\]
Placing two electrons in $d_{z^2}$ and only one electron in the raised $d_{x^2-y^2}$ orbital yields a net electronic stabilization $-\delta_1$ that drives the geometric distortion.
\end{solution}

\begin{problem}[Thermodynamic Spin-Crossover Equilibrium]
A synthetic \ce{Fe(II)} complex undergoes reversible thermal spin crossover $\mathrm{LS} \rightleftharpoons \mathrm{HS}$ with $\Delta H^\circ_{\mathrm{SCO}} = +14.8\;\mathrm{kJ\,mol^{-1}}$ and transition temperature $T_{1/2} = 185\;\mathrm{K}$ (where $\gamma_{\mathrm{HS}} = 0.50$). Compute $\Delta S^\circ_{\mathrm{SCO}}$, estimate the purely electronic spin-degeneracy contribution $\Delta S_{\mathrm{spin}} = R \ln(g_{\mathrm{HS}}/g_{\mathrm{LS}})$, and account for the remaining vibrational entropy $\Delta S_{\mathrm{vib}}$.
\end{problem}

\begin{solution}
At $T_{1/2}$, $K_{\mathrm{SCO}} = 1 \implies \Delta G^\circ = 0$, giving
\begin{equation}
\Delta S^\circ_{\mathrm{SCO}} = \dfrac{\Delta H^\circ_{\mathrm{SCO}}}{T_{1/2}} = \dfrac{14{,}800}{185} = 80.0\;\mathrm{J\,K^{-1}\,mol^{-1}}.
\end{equation}
The spin multiplicity ratio for $^5T_{2g}$ ($S = 2, g_S = 5$) vs. $^1A_{1g}$ ($S = 0, g_S = 1$) gives
\begin{equation}
\Delta S_{\mathrm{spin}} = R \ln 5 = 8.3145 \times 1.6094 \approx 13.38\;\mathrm{J\,K^{-1}\,mol^{-1}}.
\end{equation}
The remaining $\Delta S_{\mathrm{vib}} = 80.0 - 13.4 = 66.6\;\mathrm{J\,K^{-1}\,mol^{-1}}$ arises from population of antibonding $e_g^*$ orbitals in the HS state, lengthening \ce{Fe-N} bonds by $\sim 18\;\mathrm{pm}$ and softening metal–ligand stretching/bending vibrational frequencies.
\end{solution}`,
    tags: ['Crystal Field', 'IChO', 'Spin Crossover'],
    status: 'published',
    createdAt: '2026-11-25T03:00:00.000Z',
    updatedAt: '2026-11-25T03:00:00.000Z',
  },
  {
    id: 'ps-005-debye-huckel-polyprotic-equilibria',
    setCode: 'PS-005',
    title: r`Davies Activity Corrections & Exact Polyprotic Charge-Balance Equilibria`,
    date: '2026-11-26',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Analytical Chemistry · Non-Ideal Solutions',
    summary: r`Computing exact ionic strength, Davies mean activity coefficients $\gamma_{\pm}$, and coupled proton-condition $\mathrm{pH}$ in concentrated \ce{H3PO4}/\ce{Na2CO3} mixtures.`,
    bodyTex: r`\section{Electrolyte Activities & Rigorous Charge Balance}

In quantitative analytical chemistry at finite ionic strength $I = \dfrac{1}{2}\sum_i c_i z_i^2$, thermodynamic equilibrium constants $K^\circ$ must be coupled with the Davies activity-coefficient expression at $298.15\;\mathrm{K}$:
\begin{equation}
\log_{10} \gamma_i = -0.509\,z_i^2 \left( \dfrac{\sqrt{I}}{1 + \sqrt{I}} - 0.30\,I \right).
\end{equation}

\begin{problem}[Solubility of Sparingly Soluble Salts with Complexation]
Silver phosphate (\ce{Ag3PO4}, $K_{\mathrm{sp}}^\circ = 8.89 \times 10^{-17}$) is equilibrated in $0.100\;\mathrm{M}$ \ce{KNO3} buffered at $\mathrm{pH} = 7.00$ ($a_{\ce{H+}} = 1.00 \times 10^{-7}$). Given $\mathrm{p}K_{a1}^\circ = 2.15$, $\mathrm{p}K_{a2}^\circ = 7.20$, and $\mathrm{p}K_{a3}^\circ = 12.35$ for \ce{H3PO4}, compute the ionic-strength-corrected molar solubility $S$ of \ce{Ag3PO4}.
\end{problem}

\begin{hint}
Calculate $\gamma_{\ce{Ag+}}$, $\gamma_{\ce{H2PO4-}}$, $\gamma_{\ce{HPO4^{2-}}}$, and $\gamma_{\ce{PO4^{3-}}}$ at $I \approx 0.100\;\mathrm{M}$ first, then obtain the concentration-based conditional fraction $\alpha_3' = [\ce{PO4^{3-}}] / S$.
\end{hint}

\begin{solution}
At $I = 0.100\;\mathrm{M}$, $\sqrt{I} = 0.3162$, so
\begin{equation}
f(I) = \dfrac{0.3162}{1.3162} - 0.030 = 0.2102.
\end{equation}
Thus $\log_{10}\gamma_1 = -0.509(1)(0.2102) = -0.1070 \implies \gamma_1 = 0.782$, $\gamma_2 = 10^{-4(0.1070)} = 0.373$, and $\gamma_3 = 10^{-9(0.1070)} = 0.109$.

The concentration solubility product is
\begin{equation}
K_{\mathrm{sp}}' = \dfrac{K_{\mathrm{sp}}^\circ}{\gamma_1^3 \gamma_3} = \dfrac{8.89 \times 10^{-17}}{(0.782)^3(0.109)} = 1.71 \times 10^{-15}.
\end{equation}
Using $a_{\ce{H+}} = 1.00 \times 10^{-7}$ directly in the thermodynamic dissociation expressions:
\begin{align}
\dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4^-}]} &= \dfrac{K_{a2}^\circ}{a_{\ce{H+}}} \dfrac{\gamma_1}{\gamma_2} = \dfrac{6.31 \times 10^{-8}}{1.00 \times 10^{-7}} \times \dfrac{0.782}{0.373} = 1.32, \\
\dfrac{[\ce{PO4^{3-}}]}{[\ce{HPO4^{2-}}]} &= \dfrac{K_{a3}^\circ}{a_{\ce{H+}}} \dfrac{\gamma_2}{\gamma_3} = \dfrac{4.47 \times 10^{-13}}{1.00 \times 10^{-7}} \times \dfrac{0.373}{0.109} = 1.53 \times 10^{-5}.
\end{align}
Since $[\ce{H3PO4}]$ is negligible at $\mathrm{pH} = 7.00$ ($\dfrac{[\ce{H3PO4}]}{[\ce{H2PO4^-}]} \approx 1.1 \times 10^{-5}$), the concentration fraction of $\ce{PO4^{3-}}$ is
\begin{equation}
\alpha_3' = \dfrac{[\ce{PO4^{3-}}]}{[\ce{H2PO4^-}] + [\ce{HPO4^{2-}}] + [\ce{PO4^{3-}}]} = \dfrac{(1.32)(1.53 \times 10^{-5})}{1 + 1.32} = 8.71 \times 10^{-6}.
\end{equation}
With $[\ce{Ag^+}] = 3S$ and $[\ce{PO4^{3-}}] = \alpha_3' S$,
\begin{equation}
27\,\alpha_3'\,S^4 = 1.71 \times 10^{-15} \implies S = \left(\dfrac{1.71 \times 10^{-15}}{27 \times 8.71 \times 10^{-6}}\right)^{1/4} \approx 1.64 \times 10^{-3}\;\mathrm{M}.
\end{equation}
\end{solution}

\begin{problem}[Exact Proton Balance of Amphiprotic Mixture]
Derive the exact equation (without neglecting water autoprotolysis) for $[\ce{H^+}]$ when $0.050\;\mathrm{M}$ \ce{NaH2PO4} is mixed with an equal volume of $0.050\;\mathrm{M}$ \ce{NaHCO3}, and solve for the limiting $\mathrm{pH}$ using $\mathrm{p}K_{a1}(\ce{H2CO3^*}) = 6.35$ and $\mathrm{p}K_{a2}(\ce{HCO3^-}) = 10.33$.
\end{problem}

\begin{solution}
After $1:1$ mixing, total analytical concentrations are $C_{\mathrm{P}} = 0.025\;\mathrm{M}$ and $C_{\mathrm{C}} = 0.025\;\mathrm{M}$. Setting the proton reference level at \ce{H2PO4^-}, \ce{HCO3^-}, and \ce{H2O}, the proton balance condition reads:
\begin{equation}
[\ce{H^+}] + [\ce{H3PO4}] + [\ce{H2CO3^*}] = [\ce{OH^-}] + [\ce{HPO4^{2-}}] + 2[\ce{PO4^{3-}}] + [\ce{CO3^{2-}}].
\end{equation}
Because $\mathrm{p}K_{a1}(\ce{H2CO3^*}) = 6.35 < \mathrm{p}K_{a2}(\ce{H2PO4^-}) = 7.20$, proton transfer \ce{H2PO4^- + HCO3^- <=> HPO4^{2-} + H2CO3^*} has $K = 10^{6.35 - 7.20} = 0.141$, buffering near the geometric mean $\mathrm{pH} \approx \dfrac{1}{2}(6.35 + 7.20) = 6.775$. Checking numerically with full $\alpha$-fractions confirms $[\ce{H^+}] \approx 1.68 \times 10^{-7}\;\mathrm{M}$ ($\mathrm{pH} = 6.78$).
\end{solution}`,
    tags: ['Analytical', 'Davies Equation', 'Equilibria'],
    status: 'published',
    createdAt: '2026-11-26T03:00:00.000Z',
    updatedAt: '2026-11-26T03:00:00.000Z',
  },
  {
    id: 'ps-006-steady-state-oscillatory-kinetics',
    setCode: 'PS-006',
    title: r`Chain Radical Kinetics & Oregonator Hopf-Bifurcation Stability`,
    date: '2026-11-27',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical Chemistry · Non-Linear Kinetics',
    summary: r`Deriving fractional-order Rice–Herzfeld chain propagation laws and analyzing oscillatory Hopf instabilities in the dimensionless two-variable Belousov–Zhabotinsky model.`,
    bodyTex: r`\section{Radical Chain Mechanisms & Chemical Oscillations}

\begin{problem}[Rice–Herzfeld Pyrolysis Rate Law]
Acetaldehyde decomposes thermally via the free-radical chain:
\begin{align}
\ce{CH3CHO} &\xrightarrow{k_1} \ce{.CH3 + .CHO} \\
\ce{.CH3 + CH3CHO} &\xrightarrow{k_2} \ce{CH4 + CH3\dot{C}O} \\
\ce{CH3\dot{C}O} &\xrightarrow{k_3} \ce{.CH3 + CO} \\
\ce{2 .CH3} &\xrightarrow{k_4} \ce{C2H6}
\end{align}
Assuming the steady-state approximation on all radical intermediates and long chain length, derive the exact rate law for $-\dfrac{d[\ce{CH3CHO}]}{dt}$ and express the apparent activation energy $E_{a,\mathrm{app}}$ in terms of $E_{a,1}, E_{a,2}, E_{a,4}$.
\end{problem}

\begin{solution}
Applying steady state to $[\ce{CH3\dot{C}O}]$ and $[\ce{.CH3}]$ (where $[\ce{.CHO}]$ rapidly decomposes or terminates at negligible initiation flux):
\begin{align}
\dfrac{d[\ce{CH3\dot{C}O}]}{dt} &= k_2[\ce{.CH3}][\ce{CH3CHO}] - k_3[\ce{CH3\dot{C}O}] = 0 \\
\dfrac{d[\ce{.CH3}]}{dt} &= k_1[\ce{CH3CHO}] - k_2[\ce{.CH3}][\ce{CH3CHO}] + k_3[\ce{CH3\dot{C}O}] - 2k_4[\ce{.CH3}]^2 = 0.
\end{align}
Adding these two equations cancels the propagation steps, yielding $k_1[\ce{CH3CHO}] = 2k_4[\ce{.CH3}]^2$, or
\begin{equation}
[\ce{.CH3}] = \left(\dfrac{k_1}{2k_4}\right)^{1/2} [\ce{CH3CHO}]^{1/2}.
\end{equation}
In the long-chain limit, substrate consumption is dominated by propagation $k_2$:
\begin{equation}
-\dfrac{d[\ce{CH3CHO}]}{dt} \approx k_2[\ce{.CH3}][\ce{CH3CHO}] = k_2\left(\dfrac{k_1}{2k_4}\right)^{1/2} [\ce{CH3CHO}]^{3/2}.
\end{equation}
Because $k_{\mathrm{eff}} = k_2 (k_1 / 2k_4)^{1/2}$, differentiating $\ln k_{\mathrm{eff}}$ with respect to $-1/(RT)$ gives
\begin{equation}
E_{a,\mathrm{app}} = E_{a,2} + \dfrac{1}{2}\left(E_{a,1} - E_{a,4}\right).
\end{equation}
\end{solution}

\begin{problem}[Jacobian Hopf-Bifurcation in the Two-Variable Oregonator]
The reduced Belousov–Zhabotinsky Oregonator obeys the dimensionless ODE system for $x \propto [\ce{HBrO2}]$ and $z \propto [\ce{Ce^{4+}}]$:
\begin{equation}
\epsilon \dfrac{dx}{d\tau} = x(1 - x) - f z \dfrac{x - q}{x + q}, \qquad \dfrac{dz}{d\tau} = x - z,
\end{equation}
with $\epsilon = 0.02$, $q = 10^{-3}$, and stoichiometric parameter $f > 0$. Find the steady-state $(x_*, z_*)$ for $f = 1.0$, compute the Jacobian trace $\mathrm{Tr}(\mathbf{J})$ and determinant $\det(\mathbf{J})$, and prove that the steady state is an unstable focus surrounded by a limit cycle.
\end{problem}

\begin{solution}
At steady state, $\dfrac{dz}{d\tau} = 0 \implies z_* = x_*$. Substituting into the first equation yields $x_*(1 - x_*) = f x_* \dfrac{x_* - q}{x_* + q}$. Dividing by $x_* > 0$ at $f = 1.0$ gives
\begin{equation}
(1 - x_*)(x_* + q) = x_* - q \implies x_*^2 + q x_* - 2q = 0.
\end{equation}
For $q = 10^{-3}$, the positive root is $x_* = \dfrac{-q + \sqrt{q^2 + 8q}}{2} \approx \sqrt{2q} - \dfrac{q}{2} \approx 0.04422$.

Evaluating the partial derivatives of $F(x,z) = \dfrac{1}{\epsilon}\bigl[x(1-x) - f z \dfrac{x-q}{x+q}\bigr]$ and $G(x,z) = x - z$ at $(x_*, x_*)$:
\begin{align}
\dfrac{\partial F}{\partial x} &= \dfrac{1}{\epsilon}\left[1 - 2x_* - \dfrac{2f q x_*}{(x_*+q)^2}\right] \approx \dfrac{1}{0.02}\bigl[1 - 0.0884 - 0.0434\bigr] \approx +43.4 \\
\dfrac{\partial F}{\partial z} &= -\dfrac{f}{\epsilon}\dfrac{x_* - q}{x_* + q} \approx -47.8, \qquad \dfrac{\partial G}{\partial x} = 1, \qquad \dfrac{\partial G}{\partial z} = -1.
\end{align}
Hence $\mathrm{Tr}(\mathbf{J}) = 43.4 - 1 = +42.4 > 0$ and $\det(\mathbf{J}) = (43.4)(-1) - (-47.8)(1) = +4.4 > 0$. Since $\mathrm{Tr}(\mathbf{J})^2 - 4\det(\mathbf{J}) > 0$ (or complex near the Hopf threshold where $\mathrm{Tr}(\mathbf{J}) = 0$), the positive trace and positive determinant force instability toward a relaxation limit-cycle oscillation.
\end{solution}`,
    tags: ['Kinetics', 'Oregonator', 'IChO'],
    status: 'published',
    createdAt: '2026-11-27T03:00:00.000Z',
    updatedAt: '2026-11-27T03:00:00.000Z',
  },
  {
    id: 'ps-007-woodward-hoffmann-isotope-kinetics',
    setCode: 'PS-007',
    title: r`Woodward–Hoffmann Pericyclic Selection, Torquoselectivity & Kinetic Isotope Effects`,
    date: '2026-11-28',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Chemistry · Stereoelectronic Theory',
    summary: r`Predicting concerted thermal vs. photochemical stereochemical outcomes in $6\pi$-electrocyclizations and quantifying primary deuterium kinetic isotope effects $k_{\mathrm{H}} / k_{\mathrm{D}}$ from zero-point vibrational energies.`,
    bodyTex: r`\section{Orbital Symmetry & Vibrational Isotope Shifts}

\begin{problem}[Cascade Electrocyclic–Sigmatropic Stereoselectivity]
The conjugated triene below undergoes concerted thermal $6\pi$-electrocyclization at $130^\circ\mathrm{C}$ to yield a single diastereomeric cyclic diene $\mathbf{A}$. Subsequent irradiation ($\lambda = 254\;\mathrm{nm}$) of $\mathbf{A}$ opens the ring cleanly to isomer $\mathbf{B}$, whereas heating $\mathbf{B}$ gives $\mathbf{C}$.
\chemdiagram{ps007-electrocyclic-scheme}
Draw and assign the exact relative and absolute stereochemistry of $\mathbf{A}$, $\mathbf{B}$, and $\mathbf{C}$ using Woodward–Hoffmann rules.
\end{problem}

\begin{hint}
For a $6\pi$ ($4q + 2$) system, thermal HOMO symmetry is symmetric ($C_2$ vs. $\sigma_v$), enforcing disrotatory closure; photochemical excitation promotes an electron into the $\psi_4^*$ LUMO, reversing the nodal parity.
\end{hint}

\begin{solution}
The conjugated triene contains $4q + 2 = 6$ $\pi$-electrons:
\chemdiagram{ps007-electrocyclic-solution}
\begin{itemize}
\item Under \textbf{thermal} activation, the HOMO ($\psi_3$) has identical phase at $\mathrm{C1}$ and $\mathrm{C6}$ ($+ / +$), requiring \textbf{disrotatory} ring closure. Both outward terminal methyl groups rotate onto the same face, producing meso cis-$\mathbf{A}$ ($5,6$-dimethylcyclohexa-$1,3$-diene).
\item Under \textbf{photochemical} irradiation ($254\;\mathrm{nm}$), excitation to $\psi_4^*$ reverses terminal phase symmetry, enforcing \textbf{conrotatory} ring opening of cis-$\mathbf{A}$ to afford $(2\mathrm{E},4\mathrm{Z},6\mathrm{Z})$-triene $\mathbf{B}$.
\item Thermal disrotatory ring closure of $\mathbf{B}$ rotates one outward and one inward methyl group, affording racemic trans-$(5\mathrm{R},6\mathrm{R}) / (5\mathrm{S},6\mathrm{S})$-$\mathbf{C}$.
\end{itemize}
\end{solution}

\begin{problem}[Zero-Point Energy Derivation of Primary Deuterium KIE]
For the concerted $[1,5]$-sigmatropic shift below, the reactant \ce{C-H} stretching wavenumber is $\tilde{\nu}_{\ce{C-H}} = 2980\;\mathrm{cm^{-1}}$.
\chemdiagram{ps007-sigmatropic-scheme}
Using the harmonic reduced-mass approximation ($\mu_{\ce{C-H}} = \dfrac{12 \times 1}{13}$, $\mu_{\ce{C-D}} = \dfrac{12 \times 2}{14}$) and assuming complete loss of the \ce{C-H} stretching mode in a symmetric linear transition state at $T = 298.15\;\mathrm{K}$, calculate the theoretical maximum primary kinetic isotope effect $k_{\mathrm{H}} / k_{\mathrm{D}}$.
\end{problem}

\begin{solution}
Assuming an identical force constant $k$ for \ce{C-H} and \ce{C-D} bonds,
\begin{equation}
\dfrac{\tilde{\nu}_{\ce{C-D}}}{\tilde{\nu}_{\ce{C-H}}} = \sqrt{\dfrac{\mu_{\ce{C-H}}}{\mu_{\ce{C-D}}}} = \sqrt{\dfrac{12/13}{24/14}} = \sqrt{\dfrac{7}{13}} \approx 0.7338.
\end{equation}
Thus $\tilde{\nu}_{\ce{C-D}} = 2980 \times 0.7338 = 2186.7\;\mathrm{cm^{-1}}$, and the zero-point energy difference is
\begin{equation}
\Delta\mathrm{ZPE} = \dfrac{1}{2} h c N_A (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}}) = \dfrac{1}{2}(0.0119627)(2980 - 2186.7) = 4.745\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Since the stretching mode vanishes along the reaction coordinate at the transition state, $\Delta\Delta G^\ddagger \approx \Delta\mathrm{ZPE}$, giving
\begin{equation}
\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}} = \exp\left(\dfrac{\Delta\mathrm{ZPE}}{R T}\right) = \exp\left(\dfrac{4745}{8.3145 \times 298.15}\right) = \exp(1.914) \approx 6.78.
\end{equation}
\end{solution}`,
    tags: ['Pericyclic', 'Kinetic Isotope Effect', 'Organic'],
    status: 'published',
    createdAt: '2026-11-28T03:00:00.000Z',
    updatedAt: '2026-11-28T03:00:00.000Z',
  },
  {
    id: 'ps-008-wade-mingos-cluster-bonding',
    setCode: 'PS-008',
    title: r`Wade–Mingos Polyhedral Skeletal Electron Pairs & Cluster Structural Transitions`,
    date: '2026-11-29',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Inorganic Chemistry · Cluster & Organometallic',
    summary: r`Applying PSEPT ($n+1$, $n+2$, $n+3$ skeletal electron pairs) and isolobal analogies to predict core deltahedral geometries in \ce{[Os6(CO)18]}, \ce{[Os6(CO)18]^{2-}}, and carbide clusters.`,
    bodyTex: r`\section{Polyhedral Skeletal Electron Pair Theory (PSEPT)}

For an $n$-vertex main-group borane or transition-metal carbonyl cluster, each $\mathrm{M}(\mathrm{CO})_3$ fragment is isolobal with \ce{BH} ($12$ non-skeletal valence electrons in $t_{2g}$-like metal orbitals + $3$ ligand pairs = $12$, leaving $2$ skeletal electrons per vertex).

\begin{problem}[Redox Polyhedral Rearrangement of Hexaosmium Clusters]
Neutral \ce{Os6(CO)18} adopts a bicapped tetrahedral ($C_{2v}$) metal framework, whereas two-electron reduction to \ce{[Os6(CO)18]^{2-}} triggers skeletal rearrangement to a regular $O_h$ octahedron. Calculate the total valence electron count ($\mathrm{VEC}$) and polyhedral skeletal electron pairs ($\mathrm{PSEP}$) of both species and explain the structural transformation using the capping principle.
\end{problem}

\begin{hint}
For $n$ vertices, a closo deltahedron requires $n + 1$ skeletal pairs ($14n + 2$ $\mathrm{VEC}$), whereas capping a triangular face adds $12$ valence electrons without increasing the skeletal pair count of the parent polyhedron.
\end{hint}

\begin{solution}
\begin{itemize}
\item For \ce{[Os6(CO)18]^{2-}}:
\begin{equation}
\mathrm{VEC} = 6(8) + 18(2) + 2 = 86\;e^-.
\end{equation}
Subtracting $12n = 72$ non-skeletal electrons gives $86 - 72 = 14$ skeletal electrons, i.e., $7 = n + 1$ skeletal pairs. A $6$-vertex cluster with $n + 1$ pairs is closo, adopting the $O_h$ octahedron!
\item For neutral \ce{Os6(CO)18}:
\begin{equation}
\mathrm{VEC} = 6(8) + 18(2) = 84\;e^- \implies 84 - 72 = 12\;\text{skeletal } e^- \;(6\text{ pairs}).
\end{equation}
With only $n = 6$ skeletal pairs, it is monocapped closo: a $5$-vertex trigonal bipyramid ($n_{\mathrm{parent}} + 1 = 6$ pairs, $72\;e^-$) plus $1$ capping \ce{Os(CO)3} unit ($+12\;e^-$) — or equivalently a bicapped tetrahedron ($4$-vertex tetrahedron $= 60\;e^-$ plus two caps $= 60 + 2(12) = 84\;e^-$).
\end{itemize}
\end{solution}

\begin{problem}[Interstitial Carbide Cluster Geometry]
Predict the metal core geometry of \ce{[Fe5C(CO)15]} and \ce{[Fe6C(CO)16]^{2-}}, and determine the formal $\mathrm{M-M}$ bond order per edge in \ce{Rh6(CO)16}.
\end{problem}

\begin{solution}
An interstitial carbon atom donates all $4$ valence electrons directly to the skeletal pool:
\begin{align}
\mathrm{VEC}(\ce{[Fe5C(CO)15]}) &= 5(8) + 4 + 15(2) = 74\;e^- \implies \text{skeletal } e^- = 74 - 5(12) = 14 \;(7\text{ pairs}).
\end{align}
Since $n = 5$ vertices with $n + 2 = 7$ pairs corresponds to nido, \ce{[Fe5C(CO)15]} forms a square pyramid (octahedron missing one vertex) with carbon sitting slightly below the basal plane.

For \ce{[Fe6C(CO)16]^{2-}}: $\mathrm{VEC} = 6(8) + 4 + 16(2) + 2 = 86\;e^- \implies 7 = n + 1$ pairs, predicting a closo octahedron encapsulating the carbon atom.

In \ce{Rh6(CO)16}, $\mathrm{VEC} = 6(9) + 16(2) = 86\;e^-$. Relative to $6 \times 18 = 108\;e^-$, the $22$ missing electrons require $11$ two-center metal–metal bonds distributed across the $12$ edges of the octahedron, giving average \ce{Rh-Rh} bond order $11/12 \approx 0.917$.
\end{solution}`,
    tags: ['Inorganic', 'PSEPT', 'Organometallic'],
    status: 'published',
    createdAt: '2026-11-29T03:00:00.000Z',
    updatedAt: '2026-11-29T03:00:00.000Z',
  },
  {
    id: 'ps-009-asymmetric-synthesis-zimmerman-traxler',
    setCode: 'PS-009',
    title: r`Evans Aldol, Ireland–Claisen $[3,3]$ Rearrangement & Karplus NMR Elucidation`,
    date: '2026-11-30',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Synthesis · Asymmetric Catalysis',
    summary: r`Predicting absolute $(\mathrm{R})/(\mathrm{S})$ configurations across an Evans boron-enolate aldol and $\mathrm{Z}$-selective Ireland–Claisen $[3,3]$ rearrangement, verified by $^3J_{\mathrm{HH}}$ Karplus coupling.`,
    bodyTex: r`\section{Stereocontrolled Carbon–Carbon Bond Construction}

\begin{problem}[Evans Chiral Auxiliary Aldol & Ireland–Claisen Cascade]
Consider the asymmetric synthesis sequence below starting from chiral oxazolidinone imide $\mathbf{1}$:
\chemdiagram{ps009-cascade-scheme}
Determine the exact structures and $(\mathrm{R})/(\mathrm{S})$ configurations of intermediates $\mathbf{2}$, $\mathbf{3}$, and $\mathbf{4}$, as well as the stereochemistry and $(\mathrm{E})/(\mathrm{Z})$ geometry of carboxylic acid $\mathbf{5}$.
\end{problem}

\begin{hint}
$\mathrm{Bu_2BOTf}/\mathrm{iPr_2NEt}$ generates the $(\mathrm{Z})$-boron enolate selectively; dipole minimization in the $(4\mathrm{S})$-oxazolidinone places the imide \ce{C=O} anti to the auxiliary carbonyl so the $(4\mathrm{S})$-benzyl group shields the top face. In pure $\mathrm{THF}$, $\mathrm{LDA}$ generates the $(\mathrm{E})$-lithium enolate, which upon silylation becomes the $(\mathrm{Z})$-silyl ketene acetal.
\end{hint}

\begin{solution}
\chemdiagram{ps009-cascade-solution}
\begin{enumerate}
\item \textbf{Evans Aldol ($\mathbf{1} \to \mathbf{2}$):} Dibutylboron triflate forms the $(\mathrm{Z})$-enolate cleanly. Dipole minimization between the oxazolidinone and imide carbonyls exposes the bottom face opposite the $(4\mathrm{S})$-benzyl substituent. Approaching through a six-membered Zimmerman–Traxler chair transition state with the styryl group equatorial produces the Evans syn-aldol adduct $\mathbf{2}$ with exact acyl-chain configuration $(2\mathrm{S}, 3\mathrm{R})$ (CIP priorities: at $\mathrm{C2}$, $\mathrm{C(=O)N} > \mathrm{CH(OH)CH=CHPh} > \ce{CH3} > \ce{H}$; at $\mathrm{C3}$, $\ce{OH} > \mathrm{C2} > \mathrm{CH=CHPh} > \ce{H}$).
\item \textbf{Ireland–Claisen ($\mathbf{4} \to \mathbf{5}$):} Reductive cleavage gives $(2\mathrm{R}, 3\mathrm{R})$-diol $\mathbf{3}$, and selective protection/esterification yields allylic propionate $\mathbf{4}$. Deprotonation of $\mathbf{4}$ with $\mathrm{LDA}$ in pure $\mathrm{THF}$ forms the $(\mathrm{E})$-lithium enolate ($\mathrm{OR} > \mathrm{OLi}$), which upon trapping with $\mathrm{TMSCl}$ yields the $(\mathrm{Z})$-silyl ketene acetal ($\mathrm{OSiMe_3} > \mathrm{OR}$). Rearrangement through a chair $[3,3]$-transition state placing the $\mathrm{CH(Me)CH_2OTBS}$ substituent and the cinnamyl phenyl group equatorial transfers chirality across the $\ce{C-O -> C-C}$ axis, yielding $(\mathrm{E})$-carboxylic acid $\mathbf{5}$ with $\mathrm{syn}$-$(2\mathrm{S}, 3\mathrm{R})$ stereochemistry along the newly formed \ce{C2-C3} bond and preserved $(6\mathrm{S})$ configuration at the remote methyl stereocenter (priority reversal from $\mathrm{C2}(\mathrm{R})$ in $\mathbf{3}$ because $\mathrm{CH_2OTBS}$ outranks $-\mathrm{CH=CH-}$).
\end{enumerate}
\end{solution}

\begin{problem}[Quantitative Karplus Coupling Analysis]
For the rigid six-membered chair lactone derivative of $\mathbf{2}$ shown below, the vicinal coupling constant $^3J_{\mathrm{H2-H3}}$ obeys the Karplus relation
\chemdiagram{ps009-lactone-diagram}
\begin{equation}
^3J(\phi) = 9.5\cos^2\phi - 1.2\cos\phi + 0.8\;\mathrm{Hz}.
\end{equation}
Calculate the predicted $^3J$ values for trans-diaxial ($\phi = 175^\circ$) vs. syn-axial/equatorial ($\phi = 58^\circ$) protons and identify which isomer corresponds to an observed doublet of $J = 3.1\;\mathrm{Hz}$.
\end{problem}

\begin{solution}
\begin{align}
^3J(175^\circ) &= 9.5(-0.9962)^2 - 1.2(-0.9962) + 0.8 = 9.43 + 1.20 + 0.80 = 11.43\;\mathrm{Hz} \\
^3J(58^\circ) &= 9.5(0.5299)^2 - 1.2(0.5299) + 0.8 = 2.67 - 0.64 + 0.80 = 2.83\;\mathrm{Hz}.
\end{align}
Thus the observed $J = 3.1\;\mathrm{Hz}$ confirms the syn axial–equatorial arrangement ($\phi \approx 56^\circ$–$58^\circ$).
\end{solution}`,
    tags: ['Asymmetric Synthesis', 'NMR', 'Stereochemistry'],
    status: 'published',
    createdAt: '2026-11-30T03:00:00.000Z',
    updatedAt: '2026-11-30T03:00:00.000Z',
  },
  {
    id: 'ps-010-born-haber-kapustinskii-frost',
    setCode: 'PS-010',
    title: r`Kapustinskii Lattice Energetics, Bartlett's \ce{XePtF6} & Frost Redox Stability`,
    date: '2026-12-01',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Inorganic Thermodynamics · Heavy Elements',
    summary: r`Predicting thermodynamic disproportionation of \ce{AuF}, oxidation of \ce{Xe} by \ce{PtF6}, and aqueous \ce{Tl^+}/\ce{Tl^{3+}} Frost potentials via Born–Haber–Kapustinskii cycles.`,
    bodyTex: r`\section{Ionic Lattice Thermodynamics & Heavy-Element Redox}

The Kapustinskii equation estimates the molar lattice energy $U_L$ (endothermic crystal $\to$ gaseous ions, in $\mathrm{kJ\,mol^{-1}}$) of an ionic solid with $\nu$ ions per formula unit:
\begin{equation}
U_L = \dfrac{120{,}200\,\nu\,|z_+ z_-|}{r_+ + r_-} \left(1 - \dfrac{34.5}{r_+ + r_-}\right),
\end{equation}
where ionic radii $r_+, r_-$ are in picometers ($\mathrm{pm}$).

\begin{problem}[Thermodynamic Disproportionation of Gold(I) Fluoride]
Using the Born–Haber parameters: $\Delta_{\mathrm{sub}} H^\circ(\ce{Au}) = +368\;\mathrm{kJ\,mol^{-1}}$, $\mathrm{IE}_1(\ce{Au}) = +890\;\mathrm{kJ\,mol^{-1}}$, $\mathrm{IE}_2 + \mathrm{IE}_3(\ce{Au}) = +4880\;\mathrm{kJ\,mol^{-1}}$, $\dfrac{1}{2}D(\ce{F2}) = +79\;\mathrm{kJ\,mol^{-1}}$, $\mathrm{EA}(\ce{F}) = -328\;\mathrm{kJ\,mol^{-1}}$, $r(\ce{Au^+}) = 137\;\mathrm{pm}$, $r(\ce{Au^{3+}}) = 85\;\mathrm{pm}$, and $r(\ce{F^-}) = 133\;\mathrm{pm}$, calculate $\Delta_f H^\circ(\ce{AuF})$ and $\Delta_f H^\circ(\ce{AuF3})$, and determine $\Delta H^\circ$ for the disproportionation
\begin{equation}
\ce{3 AuF(s) -> 2 Au(s) + AuF3(s)}.
\end{equation}
\end{problem}

\begin{solution}
First compute lattice energies with the Kapustinskii formula:
\begin{itemize}
\item For \ce{AuF} ($\nu = 2$, $z_+ = +1, z_- = -1$, $r_+ + r_- = 270\;\mathrm{pm}$):
\begin{equation}
U_L(\ce{AuF}) = \dfrac{120{,}200(2)(1)}{270}\left(1 - \dfrac{34.5}{270}\right) = 890.4 \times 0.8722 = 776.6\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
\item For \ce{AuF3} ($\nu = 4$, $|z_+ z_-| = 3$, $r_+ + r_- = 218\;\mathrm{pm}$):
\begin{equation}
U_L(\ce{AuF3}) = \dfrac{120{,}200(4)(3)}{218}\left(1 - \dfrac{34.5}{218}\right) = 6616.5 \times 0.8417 = 5569.4\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
\end{itemize}
Applying Born–Haber cycles ($\Delta_f H^\circ = \Delta_{\mathrm{sub}} H + \sum \mathrm{IE} + n_{\ce{F}}(\dfrac{1}{2}D + \mathrm{EA}) - U_L$):
\begin{align}
\Delta_f H^\circ(\ce{AuF}) &= 368 + 890 + (79 - 328) - 776.6 = +232.4\;\mathrm{kJ\,mol^{-1}} \\
\Delta_f H^\circ(\ce{AuF3}) &= 368 + (890 + 4880) + 3(79 - 328) - 5569.4 = -178.4\;\mathrm{kJ\,mol^{-1}}.
\end{align}
Therefore, the disproportionation enthalpy is strongly exothermic:
\begin{equation}
\Delta H^\circ = \Delta_f H^\circ(\ce{AuF3}) - 3\,\Delta_f H^\circ(\ce{AuF}) = -178.4 - 3(232.4) = -875.6\;\mathrm{kJ\,mol^{-1}},
\end{equation}
explaining why solid \ce{AuF} is unstable against disproportionation while \ce{AuF3} is isolable.
\end{solution}

\begin{problem}[Bartlett's Noble-Gas Oxidation Cycle]
Given $\mathrm{IE}_1(\ce{Xe}) = 1170\;\mathrm{kJ\,mol^{-1}}$, electron affinity $\mathrm{EA}(\ce{PtF6}) \approx 770\;\mathrm{kJ\,mol^{-1}}$, and Kapustinskii radius sum $r(\ce{Xe^+}) + r(\ce{PtF6^-}) \approx 435\;\mathrm{pm}$, show quantitatively why \ce{Xe(g) + PtF6(g) -> [Xe^+][PtF6^-](s)} is thermodynamically spontaneous while \ce{Kr} ($\mathrm{IE}_1 = 1351\;\mathrm{kJ\,mol^{-1}}$, $r_+ + r_- \approx 415\;\mathrm{pm}$) fails to react cleanly at $298\;\mathrm{K}$.
\end{problem}

\begin{solution}
Evaluating $U_L$ for $\nu = 2, |z_+ z_-| = 1$:
\begin{equation}
U_L(\ce{XePtF6}) \approx \dfrac{240{,}400}{435}\left(1 - \dfrac{34.5}{435}\right) \approx 508.8\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Then $\Delta H^\circ(\ce{XePtF6}) \approx 1170 - 770 - 508.8 = -108.8\;\mathrm{kJ\,mol^{-1}}$ (sufficiently negative to overcome $\Delta S^\circ < 0$ at $298\;\mathrm{K}$). For \ce{KrPtF6}, $U_L \approx 531\;\mathrm{kJ\,mol^{-1}}$, giving $\Delta H^\circ \approx 1351 - 770 - 531 = +50\;\mathrm{kJ\,mol^{-1}} > 0$ (endothermic and non-spontaneous).
\end{solution}`,
    tags: ['Born-Haber', 'Thermodynamics', 'Noble Gas'],
    status: 'published',
    createdAt: '2026-12-01T03:00:00.000Z',
    updatedAt: '2026-12-01T03:00:00.000Z',
  },

  // =========================================================================
  // 5 RESEARCH PROBLEM SETS (PS-011 to PS-015)
  // =========================================================================
  {
    id: 'ps-011-quantum-stark-hellmann-feynman',
    setCode: 'PS-011',
    title: r`Degenerate Stark Perturbation Theory & Hellmann–Feynman Virial Scaling`,
    date: '2026-12-02',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Graduate Quantum Mechanics · Perturbation & Variational Methods',
    summary: r`Diagonalizing the electric-dipole perturbation $\hat{H}' = e\mathcal{E}z$ across the fourfold-degenerate $n=2$ hydrogen manifold and deriving the quantum virial theorem via Hellmann–Feynman scaling.`,
    bodyTex: r`\section{Degenerate Perturbation Matrix & Exact Scaling Laws}

\begin{theorem}[Hellmann–Feynman Theorem]
If $|\psi(\lambda)\rangle$ is a normalized eigenstate of $\hat{H}(\lambda)$ with eigenvalue $E(\lambda)$, then
\begin{equation}
\dfrac{\partial E}{\partial \lambda} = \left\langle \psi(\lambda) \left| \dfrac{\partial \hat{H}}{\partial \lambda} \right| \psi(\lambda) \right\rangle.
\end{equation}
\end{theorem}

\begin{problem}[Linear Stark Splitting of the Hydrogen $n=2$ Manifold]
A hydrogen atom in its $n=2$ shell ($|2,0,0\rangle, |2,1,0\rangle, |2,1,1\rangle, |2,1,-1\rangle$) is placed in a uniform static electric field $\mathbf{\mathcal{E}} = \mathcal{E}\hat{z}$, giving perturbation $\hat{H}' = e\mathcal{E}r\cos\theta$. Using selection rules $\Delta m = 0$, $\Delta l = \pm 1$ and the radial integral
\begin{equation}
\langle 2,0,0 | r\cos\theta | 2,1,0 \rangle = -3a_0,
\end{equation}
construct the $4 \times 4$ perturbation matrix, compute all four first-order energy shifts $E^{(1)}$, and write the exact hybridized Stark eigenstates.
\end{problem}

\begin{solution}
Because $\hat{H}'$ commutes with $\hat{L}_z$ ($\Delta m = 0$) and has odd parity ($\Delta l = \pm 1$), all diagonal elements vanish and the states $|2,1,\pm 1\rangle$ decouple completely ($E^{(1)} = 0$). In the ordered basis $\{|2,0,0\rangle, |2,1,0\rangle, |2,1,1\rangle, |2,1,-1\rangle\}$, the perturbation matrix is
\begin{equation}
\mathbf{H}' = \begin{pmatrix} 0 & -3e\mathcal{E}a_0 & 0 & 0 \\ -3e\mathcal{E}a_0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{pmatrix}.
\end{equation}
Diagonalizing the upper-left $2 \times 2$ block yields eigenvalues $E_{\pm}^{(1)} = \pm 3e\mathcal{E}a_0$ alongside the doubly degenerate zero shift $E_0^{(1)} = 0$. The hybridized polarized states are
\begin{equation}
|\psi_{\pm}\rangle = \dfrac{1}{\sqrt{2}}\bigl(|2,0,0\rangle \mp |2,1,0\rangle\bigr),
\end{equation}
possessing permanent induced electric dipole moments $\mp 3e a_0$ aligned parallel and antiparallel to the applied field.
\end{solution}

\begin{problem}[Quantum Virial Theorem from Scale-Parameter Differentiation]
For a $3\mathrm{D}$ Hamiltonian $\hat{H} = -\dfrac{\hbar^2}{2m}\nabla^2 + V(\mathbf{r})$ where $V(\alpha\mathbf{r}) = \alpha^k V(\mathbf{r})$ is homogeneous of degree $k$, introduce the unitary scale transformation $\psi_\alpha(\mathbf{r}) = \alpha^{3/2}\psi(\alpha\mathbf{r})$ and differentiate $\langle \psi_\alpha | \hat{H} | \psi_\alpha \rangle$ with respect to $\alpha$ at $\alpha = 1$ to prove $2\langle T \rangle = k\langle V \rangle$. Deduce the exact Slater screening condition $Z_{\mathrm{eff}} = \dfrac{27}{16}$ for the variational two-electron helium ground state.
\end{problem}

\begin{solution}
Substituting $\mathbf{u} = \alpha\mathbf{r}$ ($d^3r = \alpha^{-3}d^3u$, $\nabla_{\mathbf{r}}^2 = \alpha^2\nabla_{\mathbf{u}}^2$):
\begin{equation}
E(\alpha) = \langle \psi_\alpha | \hat{H} | \psi_\alpha \rangle = \alpha^2 \langle T \rangle + \alpha^{-k} \langle V \rangle.
\end{equation}
Because $|\psi\rangle$ is stationary with respect to arbitrary normalized variations, $\left.\dfrac{dE}{d\alpha}\right|_{\alpha=1} = 0$:
\begin{equation}
2\langle T \rangle - k\langle V \rangle = 0 \implies 2\langle T \rangle = k\langle V \rangle.
\end{equation}
For helium ($k = -1$ Coulomb potential), choosing $\psi(\mathbf{r}_1,\mathbf{r}_2) = \phi_{1s}(\zeta;\mathbf{r}_1)\phi_{1s}(\zeta;\mathbf{r}_2)$ yields kinetic energy $\langle T \rangle = \zeta^2 E_h$ and potential $\langle V \rangle = \left(-2Z\zeta + \dfrac{5}{8}\zeta\right) E_h$. Minimizing $E(\zeta) = \left(\zeta^2 - \left(2Z - \dfrac{5}{8}\right)\zeta\right)E_h$ enforces the virial ratio $\langle V \rangle / \langle T \rangle = -2$, giving
\begin{equation}
\zeta_{\mathrm{opt}} = Z - \dfrac{5}{16} = 2 - \dfrac{5}{16} = \dfrac{27}{16} = 1.6875,
\end{equation}
where each electron screens the nucleus by $\sigma = \dfrac{5}{16} = 0.3125$ (close to Slater's empirical $1s$ rule $\sigma = 0.30$).
\end{solution}`,
    tags: ['Quantum Mechanics', 'Stark Effect', 'Virial Theorem'],
    status: 'published',
    createdAt: '2026-12-02T03:00:00.000Z',
    updatedAt: '2026-12-02T03:00:00.000Z',
  },
  {
    id: 'ps-012-marcus-electron-transfer-inverted',
    setCode: 'PS-012',
    title: r`Marcus Reorganization Energy, Outer-Sphere Dielectric Continuum & Inverted Region`,
    date: '2026-12-03',
    discipline: 'Organic & Inorganic',
    difficulty: 'Research',
    sourceNote: 'Photoredox & Bioinorganic Kinetics · Marcus Theory',
    summary: r`Deriving the parabolic activation free energy $\Delta G^\ddagger = \dfrac{(\lambda + \Delta G^\circ)^2}{4\lambda}$, evaluating dielectric Born outer-sphere $\lambda_o$, and predicting the Marcus inverted-region turnover.`,
    bodyTex: r`\section{Non-Adiabatic Electron Transfer & Solvent Reorganization}

In semiclassical Marcus theory, the reactant ($\mathrm{R}$) and product ($\mathrm{P}$) free-energy surfaces along a collective solvent-nuclear reaction coordinate $q$ are harmonic parabolas of equal curvature $\dfrac{1}{2}k$:
\begin{equation}
G_{\mathrm{R}}(q) = \dfrac{1}{2}k\,q^2, \qquad G_{\mathrm{P}}(q) = \dfrac{1}{2}k\,(q - q_0)^2 + \Delta G^\circ,
\end{equation}
where the reorganization energy is $\lambda = \dfrac{1}{2}k q_0^2$.

\begin{problem}[Exact Derivation of the Marcus Barrier & Inverted Turnover]
Find the crossing coordinate $q_\ddagger$ where $G_{\mathrm{R}}(q_\ddagger) = G_{\mathrm{P}}(q_\ddagger)$, prove that
\begin{equation}
\Delta G^\ddagger = \dfrac{(\lambda + \Delta G^\circ)^2}{4\lambda},
\end{equation}
and show why increasing driving force beyond $-\Delta G^\circ > \lambda$ counterintuitively slows the electron-transfer rate $k_{\mathrm{ET}}$.
\end{problem}

\begin{solution}
Equating $G_{\mathrm{R}}(q_\ddagger) = G_{\mathrm{P}}(q_\ddagger)$:
\begin{equation}
\dfrac{1}{2}k q_\ddagger^2 = \dfrac{1}{2}k q_\ddagger^2 - k q_0 q_\ddagger + \dfrac{1}{2}k q_0^2 + \Delta G^\circ \implies k q_0 q_\ddagger = \lambda + \Delta G^\circ.
\end{equation}
Substituting $q_\ddagger = \dfrac{\lambda + \Delta G^\circ}{k q_0}$ into $\Delta G^\ddagger = \dfrac{1}{2}k q_\ddagger^2$ and using $k q_0^2 = 2\lambda$ gives
\begin{equation}
\Delta G^\ddagger = \dfrac{1}{2}k \dfrac{(\lambda + \Delta G^\circ)^2}{k^2 q_0^2} = \dfrac{(\lambda + \Delta G^\circ)^2}{4\lambda}.
\end{equation}
In the \textbf{normal region} ($0 < -\Delta G^\circ < \lambda$), $\Delta G^\ddagger$ decreases until activationless transfer occurs at $-\Delta G^\circ = \lambda$ ($\Delta G^\ddagger = 0$). When $-\Delta G^\circ > \lambda$ (the \textbf{Marcus inverted region}), the intersection point $q_\ddagger$ shifts to negative coordinates beyond the minimum of $G_{\mathrm{R}}$, forcing $\Delta G^\ddagger$ to rise quadratically and causing $\ln k_{\mathrm{ET}}$ to decrease as exergonicity increases.
\end{solution}

\begin{problem}[Outer-Sphere Reorganization in \ce{[Ru(bpy)3]^{2+*}} Oxidative Quenching]
Consider photoinduced electron transfer from \ce{[Ru(bpy)3]^{2+*}} ($r_{\mathrm{D}} = 680\;\mathrm{pm}$) to methyl viologen \ce{MV^{2+}} ($r_{\mathrm{A}} = 440\;\mathrm{pm}$) at contact separation $d = r_{\mathrm{D}} + r_{\mathrm{A}}$ in acetonitrile ($\varepsilon_{\mathrm{op}} = n^2 = 1.806$, $\varepsilon_s = 36.64$) at $298.15\;\mathrm{K}$. Using the two-sphere Marcus continuum expression
\begin{equation}
\lambda_o = \dfrac{e^2 N_A}{4\pi\varepsilon_0}\left(\dfrac{1}{2r_{\mathrm{D}}} + \dfrac{1}{2r_{\mathrm{A}}} - \dfrac{1}{d}\right)\left(\dfrac{1}{\varepsilon_{\mathrm{op}}} - \dfrac{1}{\varepsilon_s}\right),
\end{equation}
compute $\lambda_o$ in $\mathrm{eV}$ and $\mathrm{kJ\,mol^{-1}}$ (note $\dfrac{e^2}{4\pi\varepsilon_0} = 1.440\;\mathrm{eV\cdot nm}$). If $\lambda_i = 0.18\;\mathrm{eV}$ and $\Delta G^\circ = -0.82\;\mathrm{eV}$, compute $\Delta G^\ddagger$ and locate the kinetic regime.
\end{problem}

\begin{solution}
Converting radii to nanometers ($r_{\mathrm{D}} = 0.680\;\mathrm{nm}$, $r_{\mathrm{A}} = 0.440\;\mathrm{nm}$, $d = 1.120\;\mathrm{nm}$):
\begin{align}
\dfrac{1}{2r_{\mathrm{D}}} + \dfrac{1}{2r_{\mathrm{A}}} - \dfrac{1}{d} &= \dfrac{1}{1.360} + \dfrac{1}{0.880} - \dfrac{1}{1.120} = 0.7353 + 1.1364 - 0.8929 = 0.9788\;\mathrm{nm^{-1}} \\
\dfrac{1}{\varepsilon_{\mathrm{op}}} - \dfrac{1}{\varepsilon_s} &= \dfrac{1}{1.806} - \dfrac{1}{36.64} = 0.5537 - 0.0273 = 0.5264.
\end{align}
Multiplying by $1.440\;\mathrm{eV\cdot nm}$ gives
\begin{equation}
\lambda_o = 1.440 \times 0.9788 \times 0.5264 = 0.742\;\mathrm{eV} \approx 71.6\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Total reorganization energy is $\lambda = \lambda_i + \lambda_o = 0.18 + 0.742 = 0.922\;\mathrm{eV}$. Thus
\begin{equation}
\Delta G^\ddagger = \dfrac{(0.922 - 0.82)^2}{4(0.922)} = \dfrac{(0.102)^2}{3.688} = 2.82 \times 10^{-3}\;\mathrm{eV} \approx 0.27\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Since $-\Delta G^\circ = 0.82\;\mathrm{eV} < \lambda = 0.922\;\mathrm{eV}$, the reaction lies in the normal region, just shy of the activationless Marcus peak.
\end{solution}`,
    tags: ['Marcus Theory', 'Photoredox', 'Kinetics'],
    status: 'published',
    createdAt: '2026-12-03T03:00:00.000Z',
    updatedAt: '2026-12-03T03:00:00.000Z',
  },
  {
    id: 'ps-013-butler-volmer-tafel-kinetics',
    setCode: 'PS-013',
    title: r`Butler–Volmer Overpotential, Tafel Slope & Randles–Ševčík Diffusion`,
    date: '2026-12-04',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Electrochemistry Seminar · Kinetic Voltammetry',
    summary: r`Deriving the high-overpotential Tafel slope from Butler–Volmer kinetics, evaluating mass-transport reversibility via $\Lambda$, and extracting $k^0$ from Nicholson's $\Psi$ parameter.`,
    bodyTex: r`\section{Interfacial Electron Transfer Kinetics}

At an inert glassy carbon electrode of geometric area $A = 0.0707\;\mathrm{cm^2}$ immersed in an unstirred solution of \ce{[Fe(CN)6]^{4-}} ($C^* = 2.0\;\mathrm{mM}$, $D = 7.2 \times 10^{-6}\;\mathrm{cm^2\,s^{-1}}$) at $298.15\;\mathrm{K}$, the Faradaic current density obeys the Butler–Volmer equation:
\begin{equation}
j(\eta) = j_0 \left[ \exp\left(\dfrac{(1 - \alpha) n F \eta}{R T}\right) - \exp\left(- \dfrac{\alpha n F \eta}{R T}\right) \right].
\end{equation}

\begin{problem}[Tafel Approximation & Transfer Coefficient]
Suppose the anodic current density rises from $j_1 = 0.25\;\mathrm{mA\,cm^{-2}}$ at $\eta_1 = +110\;\mathrm{mV}$ to $j_2 = 2.50\;\mathrm{mA\,cm^{-2}}$ at $\eta_2 = +228\;\mathrm{mV}$. Calculate the cathodic transfer coefficient $\alpha$ and the exchange current density $j_0$ (assuming $n = 1$).
\end{problem}

\begin{solution}
For $\eta \gg \dfrac{RT}{F} \approx 25.69\;\mathrm{mV}$, the cathodic back-reaction term vanishes and the anodic Tafel relation becomes:
\begin{align}
\eta &= -\dfrac{2.303\,RT}{(1-\alpha)F} \log_{10} j_0 + b_a \log_{10} j \\
b_a &= \dfrac{\eta_2 - \eta_1}{\log_{10}(j_2 / j_1)} = \dfrac{228 - 110}{\log_{10}(10)} = 118.0\;\mathrm{mV\,dec^{-1}}.
\end{align}
Since $2.303\,RT/F = 59.16\;\mathrm{mV}$ at $298.15\;\mathrm{K}$, we obtain $1 - \alpha = \dfrac{59.16}{118.0} = 0.501 \implies \alpha \approx 0.50$. Substituting $\eta_1 = 110\;\mathrm{mV}$ gives:
\[
\log_{10} j_0 = \log_{10}(0.25) - \dfrac{110}{118.0} = -0.602 - 0.932 = -1.534 \implies j_0 \approx 2.92 \times 10^{-2}\;\mathrm{mA\,cm^{-2}}.
\]
\end{solution}

\begin{problem}[Cyclic Voltammetry Reversibility & Nicholson Extraction]
Given standard heterogeneous rate constant $k^0 = 2.2 \times 10^{-2}\;\mathrm{cm\,s^{-1}}$ and equal diffusivities $D_{\mathrm{O}} = D_{\mathrm{R}} = D = 7.2 \times 10^{-6}\;\mathrm{cm^2\,s^{-1}}$, determine the maximum scan rate $\nu$ (in $\mathrm{V\,s^{-1}}$) for which the Matsuda–Ayabe parameter $\Lambda = \dfrac{k^0}{\sqrt{nF\nu D / RT}}$ remains Nernstian ($\Lambda \ge 15$). Then compute the Nicholson kinetic parameter $\Psi = \dfrac{k^0}{\sqrt{\pi D n F \nu / RT}}$ at $\nu = 0.200\;\mathrm{V\,s^{-1}}$ and predict the peak-to-peak separation $\Delta E_p$.
\end{problem}

\begin{solution}
Solving $\Lambda \ge 15$ for $\nu$:
\begin{equation}
\nu \le \dfrac{RT}{n F D} \left(\dfrac{k^0}{15}\right)^2 = \dfrac{0.02569}{7.2 \times 10^{-6}} \left(\dfrac{2.2 \times 10^{-2}}{15}\right)^2 \approx 7.68 \times 10^{-3}\;\mathrm{V\,s^{-1}}.
\end{equation}
At $\nu = 0.200\;\mathrm{V\,s^{-1}}$:
\begin{equation}
\Psi = \dfrac{2.2 \times 10^{-2}}{\sqrt{\pi (7.2 \times 10^{-6})(0.200) / 0.02569}} = \dfrac{0.022}{0.01327} \approx 1.66.
\end{equation}
Using the empirical Nicholson interpolation $\Delta E_p \approx 59 + \dfrac{10.5}{\Psi}$ ($\mathrm{mV}$) around $\Psi \sim 1$–$5$, the peak separation widens moderately into the quasi-reversible regime at $\Delta E_p \approx 65$–$68\;\mathrm{mV}$.
\end{solution}`,
    tags: ['Electrochemistry', 'Voltammetry', 'Kinetics'],
    status: 'published',
    createdAt: '2026-12-04T03:00:00.000Z',
    updatedAt: '2026-12-04T03:00:00.000Z',
  },
  {
    id: 'ps-014-dewar-chatt-kozuch-shaik-catalysis',
    setCode: 'PS-014',
    title: r`Dewar–Chatt–Duncanson Backbonding & Kozuch–Shaik Energetic Span Catalysis`,
    date: '2026-12-05',
    discipline: 'Organic & Inorganic',
    difficulty: 'Research',
    sourceNote: 'Organometallic Catalysis · Microkinetic Modeling',
    summary: r`Evaluating $\mathrm{M} \to \pi^*$ backbonding via Tolman electronic parameters and deriving turnover frequencies ($\mathrm{TOF}$) from the Kozuch–Shaik TDI/TDTS energetic span model.`,
    bodyTex: r`\section{Catalytic Microkinetics & Ligand Electronic Effects}

In modern cross-coupling catalysis, catalytic efficiency is governed not by a single isolated rate-determining step, but by the \textbf{Energetic Span Model} between the Turnover-Determining Intermediate ($\mathrm{TDI}$) and Turnover-Determining Transition State ($\mathrm{TDTS}$):
\begin{equation}
\mathrm{TOF} \approx \dfrac{k_B T}{h} \exp\left(-\dfrac{\delta E}{R T}\right), \qquad \delta E = \begin{cases} G_{\mathrm{TDTS}} - G_{\mathrm{TDI}} & \text{if }\mathrm{TDTS}\text{ follows }\mathrm{TDI}, \\ G_{\mathrm{TDTS}} - G_{\mathrm{TDI}} + \Delta G_r & \text{if }\mathrm{TDTS}\text{ precedes }\mathrm{TDI}. \end{cases}
\end{equation}

\begin{problem}[Energetic Span & Degree of Turnover Control]
A \ce{Pd(0)} cross-coupling cycle at $T = 353.15\;\mathrm{K}$ with overall reaction free energy $\Delta G_r = -62.0\;\mathrm{kJ\,mol^{-1}}$ visits three intermediates and three transition states with standard free energies (in $\mathrm{kJ\,mol^{-1}}$ relative to resting \ce{PdL2 + ArX}):
\[
I_1 = 0.0, \quad TS_1 = +74.0, \quad I_2 = -18.0, \quad TS_2 = +68.0, \quad I_3 = -34.0, \quad TS_3 = +39.0.
\]
Identify the $\mathrm{TDI}$ and $\mathrm{TDTS}$, compute the energetic span $\delta E$, and evaluate the predicted $\mathrm{TOF}$ in $\mathrm{s^{-1}}$ ($\dfrac{k_B T}{h} = 7.36 \times 10^{12}\;\mathrm{s^{-1}}$ at $353.15\;\mathrm{K}$).
\end{problem}

\begin{solution}
We inspect all pairs $(I_j, TS_i)$ across the periodic catalytic cycle:
\begin{itemize}
\item Pair $(I_1 = 0.0, TS_1 = +74.0)$ ($TS_1$ follows $I_1$): span $= 74.0\;\mathrm{kJ\,mol^{-1}}$.
\item Pair $(I_2 = -18.0, TS_2 = +68.0)$ ($TS_2$ follows $I_2$): span $= 68.0 - (-18.0) = 86.0\;\mathrm{kJ\,mol^{-1}}$.
\item Pair $(I_3 = -34.0, TS_1 = +74.0)$ ($TS_1$ precedes $I_3$ in the next cycle, adding $\Delta G_r = -62.0$):
\begin{equation}
\delta E(I_3, TS_1) = 74.0 - (-34.0) + (-62.0) = +46.0\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
\item Pair $(I_2 = -18.0, TS_3 = +39.0)$: span $= 57.0\;\mathrm{kJ\,mol^{-1}}$.
\end{itemize}
The global maximum is $\delta E = 86.0\;\mathrm{kJ\,mol^{-1}}$, identifying $I_2$ (\ce{Ar-Pd(II)(L)2-X}) as $\mathrm{TDI}$ and $TS_2$ (transmetallation) as $\mathrm{TDTS}$. Thus
\begin{equation}
\mathrm{TOF} = 7.36 \times 10^{12} \exp\left(-\dfrac{86{,}000}{8.3145 \times 353.15}\right) = 7.36 \times 10^{12} \times 1.91 \times 10^{-13} \approx 1.40\;\mathrm{s^{-1}}.
\end{equation}
\end{solution}

\begin{problem}[Tolman Electronic Parameter & Dewar–Chatt–Duncanson $\pi$-Acidity]
In \ce{Ni(CO)3(PR3)}, the symmetric $A_1$ carbonyl stretching frequency shifts from $2056.1\;\mathrm{cm^{-1}}$ for \ce{P(t-Bu)3} to $2110.8\;\mathrm{cm^{-1}}$ for \ce{PF3}. Explain both the $\sigma$-donation and $\pi^*$-backbonding contributions in terms of molecular orbital perturbations, and predict whether replacing \ce{P(t-Bu)3} by \ce{PF3} lowers or raises $TS_1$ (oxidative addition) vs. $TS_3$ (reductive elimination).
\end{problem}

\begin{solution}
Strong $\sigma$-donating phosphines (\ce{P(t-Bu)3}) raise the electron density on \ce{Ni(0)}, enhancing $d \to \pi^*(\ce{CO})$ Dewar–Chatt–Duncanson backdonation and lowering $\nu_{\ce{CO}}$ ($2056.1\;\mathrm{cm^{-1}}$). Conversely, strongly $\pi$-acidic \ce{PF3} competes with \ce{CO} for metal $d$-electron density via its low-lying $\sigma^*(\ce{P-F})$ orbitals, weakening \ce{Ni -> CO} backbonding and stiffening the \ce{C#O} bond ($2110.8\;\mathrm{cm^{-1}}$). Consequently, switching from \ce{P(t-Bu)3} to \ce{PF3} destabilizes the electron-rich $\mathrm{M}(0) \to \sigma^*(\ce{C-X})$ oxidative addition transition state ($TS_1$ rises) while accelerating reductive elimination ($TS_3$ lowers).
\end{solution}`,
    tags: ['Catalysis', 'Organometallic', 'Backbonding'],
    status: 'published',
    createdAt: '2026-12-05T03:00:00.000Z',
    updatedAt: '2026-12-05T03:00:00.000Z',
  },
  {
    id: 'ps-015-statistical-partition-eyring-tst',
    setCode: 'PS-015',
    title: r`Canonical Partition Functions, Sackur–Tetrode Entropy & Eyring Transition-State Flux`,
    date: '2026-12-06',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Statistical Mechanics & Reaction Dynamics · Final Synthesis',
    summary: r`Deriving the Sackur–Tetrode ideal-gas molar entropy from the canonical translational partition function and establishing Eyring's universal prefactor $\dfrac{k_B T}{h} e^{\Delta S^\ddagger / R}$.`,
    bodyTex: r`\section{Statistical Thermodynamics & Transition-State Dynamics}

\begin{definition}[Canonical Partition Function & Helmholtz Free Energy]
For $N$ indistinguishable non-interacting molecules with molecular partition function $q(V, T) = q_{\mathrm{trans}}\,q_{\mathrm{rot}}\,q_{\mathrm{vib}}\,q_{\mathrm{elec}}$, the canonical partition function and Helmholtz energy are
\begin{equation}
Q(N, V, T) = \dfrac{q(V, T)^N}{N!}, \qquad A = -k_B T \ln Q.
\end{equation}
\end{definition}

\begin{problem}[Exact Derivation of the Sackur–Tetrode Equation]
Starting from $q_{\mathrm{trans}} = \dfrac{V}{\Lambda^3}$ with thermal de Broglie wavelength $\Lambda = \dfrac{h}{\sqrt{2\pi m k_B T}}$, apply Stirling's approximation $\ln N! \approx N\ln N - N$ and thermodynamic identity $S = -\left(\dfrac{\partial A}{\partial T}\right)_{N,V}$ to derive the Sackur–Tetrode molar entropy $S_m^\circ$ at standard pressure $P^\circ = 1\;\mathrm{bar}$ ($V = N k_B T / P^\circ$). Evaluate $S_m^\circ$ for \ce{Ar(g)} ($M = 39.948\;\mathrm{g\,mol^{-1}}$) at $298.15\;\mathrm{K}$.
\end{problem}

\begin{solution}
Using $A = -N k_B T \bigl(\ln V - 3\ln\Lambda - \ln N + 1\bigr)$ and noticing $\Lambda \propto T^{-1/2} \implies \dfrac{\partial \ln \Lambda}{\partial T} = -\dfrac{1}{2T}$:
\begin{align}
S &= -\left(\dfrac{\partial A}{\partial T}\right)_{N,V} = N k_B \left[\ln\left(\dfrac{V}{N\Lambda^3}\right) + 1\right] + N k_B T \left(\dfrac{3}{2T}\right) \\
S_m^\circ &= R \left[\ln\left(\dfrac{k_B T}{P^\circ \Lambda^3}\right) + \dfrac{5}{2}\right].
\end{align}
For \ce{Ar} at $298.15\;\mathrm{K}$, $m = 6.6335 \times 10^{-26}\;\mathrm{kg}$, giving
\begin{equation}
\Lambda = \dfrac{6.6261 \times 10^{-34}}{\sqrt{2\pi(6.6335 \times 10^{-26})(1.38065 \times 10^{-23})(298.15)}} = 1.602 \times 10^{-11}\;\mathrm{m}.
\end{equation}
Then $\dfrac{k_B T}{P^\circ \Lambda^3} = \dfrac{4.1164 \times 10^{-21}}{10^5 \times (1.602 \times 10^{-11})^3} = 1.001 \times 10^7$, so
\begin{equation}
S_m^\circ = 8.3145 \bigl(\ln(1.001 \times 10^7) + 2.5\bigr) = 8.3145(16.119 + 2.500) = 154.8\;\mathrm{J\,K^{-1}\,mol^{-1}},
\end{equation}
matching the experimental CODATA value ($154.84\;\mathrm{J\,K^{-1}\,mol^{-1}}$) to four significant figures!
\end{solution}

\begin{problem}[Eyring Transition-State Rate Constant & Quasi-Equilibrium Partition Separation]
In Transition-State Theory for a bimolecular gas-phase reaction \ce{A + B -> [AB]^\ddagger -> P}, assume the activated complex $[\ce{AB}]^\ddagger$ lies in quasi-equilibrium with reactants and factor out the loose 1D translational mode along the reaction coordinate $q_{\mathrm{rc}} = \dfrac{\sqrt{2\pi \mu^\ddagger k_B T}}{h}\,\delta$ of barrier length $\delta$. Combining with the average one-way crossing velocity $\langle v_+ \rangle = \sqrt{\dfrac{k_B T}{2\pi\mu^\ddagger}}$, derive the Eyring equation:
\begin{equation}
k(T) = \kappa \dfrac{k_B T}{h} (c^\circ)^{1 - m} \exp\left(-\dfrac{\Delta^\ddagger G^\circ}{R T}\right).
\end{equation}
\end{problem}

\begin{solution}
The concentration of activated complexes localized inside width $\delta$ at the barrier top is
\begin{equation}
[\ce{AB}]^\ddagger = K^\ddagger [\ce{A}][\ce{B}] = \dfrac{q_{\mathrm{rc}} \, q_{\ddagger}'}{q_{\mathrm{A}} q_{\mathrm{B}}} e^{-\Delta E_0^\ddagger / k_B T} [\ce{A}][\ce{B}],
\end{equation}
where $q_\ddagger'$ omits the reaction-coordinate mode. The forward crossing frequency per complex is $\nu_\ddagger = \kappa \dfrac{\langle v_+ \rangle}{\delta}$ (or $\dfrac{1}{2}$ flux normalized to positive velocities). Multiplying $[\ce{AB}]^\ddagger \cdot \nu_\ddagger$:
\begin{equation}
\text{Rate} = \kappa \dfrac{\langle v_+ \rangle}{\delta} \cdot \left(\dfrac{\sqrt{2\pi\mu^\ddagger k_B T}}{h}\,\delta\right) K^{\ddagger\prime}[\ce{A}][\ce{B}] = \kappa \dfrac{k_B T}{h} K^{\ddagger\prime}[\ce{A}][\ce{B}],
\end{equation}
canceling both the arbitrary box width $\delta$ and effective mass $\mu^\ddagger$ identically! Expressing $K^{\ddagger\prime} = (c^\circ)^{-1}\exp(-\Delta^\ddagger G^\circ / RT)$ yields the exact Eyring equation for a bimolecular reaction ($m = 2$).
\end{solution}`,
    tags: ['Statistical Mechanics', 'Eyring TST', 'Thermodynamics'],
    status: 'published',
    createdAt: '2026-12-06T03:00:00.000Z',
    updatedAt: '2026-12-06T03:00:00.000Z',
  },

  // =========================================================================
  // 5 MATHEMATICS OLYMPIAD PROBLEM SETS (PS-016 to PS-020)
  // =========================================================================
  {
    id: 'ps-016-pell-continued-fractions-reciprocity',
    setCode: 'PS-016',
    title: r`Negative Pell Equations, Periodic Continued Fractions & Binary Quadratic Primes`,
    date: '2026-12-07',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Shortlist / Algebraic Number Theory',
    summary: r`Characterizing solvability of $x^2 - d y^2 = -1$ via parity of the continued-fraction period of $\sqrt{d}$ and classifying primes represented by $x^2 + 5y^2$.`,
    bodyTex: r`\section{Continued Fractions & Norm-Form Equations}

\begin{theorem}[Lagrange–Legendre Negative Pell Criterion]
Let $d > 1$ be a squarefree positive integer, and write the purely periodic tail of $\sqrt{d} = [a_0; \overline{a_1, a_2, \dots, a_\ell}]$. The negative Pell equation $x^2 - d y^2 = -1$ admits integer solutions $(x, y) \in \mathbb{Z}^2$ if and only if the minimal period length $\ell$ is odd.
\end{theorem}

\begin{problem}[Parity Obstruction & Complete Solution of $x^2 - 61 y^2 = -1$]
Prove that $x^2 - d y^2 = -1$ has no integer solutions whenever $d$ has a prime divisor $p \equiv 3 \pmod{4}$. Conversely, verify that $d = 61$ permits a solution by computing the continued fraction of $\sqrt{61}$ and finding the minimal positive solution $(x_1, y_1)$ to $x^2 - 61 y^2 = -1$.
\end{problem}

\begin{hint}
Modulo $p$, $x^2 \equiv -1 \pmod{p}$ requires Legendre symbol $\left(\dfrac{-1}{p}\right) = (-1)^{(p-1)/2} = +1$. For $d = 61$, solve $u^2 - 61 v^2 = -4$ in $\mathbb{Z}\!\left[\dfrac{1+\sqrt{61}}{2}\right]$ and cube the fundamental unit!
\end{hint}

\begin{solution}
If $p \mid d$ with $p \equiv 3 \pmod{4}$ and $x^2 - d y^2 = -1$, reducing modulo $p$ gives $x^2 \equiv -1 \pmod{p}$, impossible since $-1$ is a quadratic non-residue modulo $p$.

For $d = 61$, note that $K = \mathbb{Q}(\sqrt{61})$ has ring of integers $\mathcal{O}_K = \mathbb{Z}[\omega]$ with $\omega = \dfrac{1 + \sqrt{61}}{2}$ and $\omega^2 - \omega - 15 = 0$. Testing $u^2 - 61 v^2 = \pm 4$ for $v = 1, 2, 3, 4$ yields no squares ($61 \pm 4$, $244 \pm 4$, $549 \pm 4$, $976 \pm 4$ are non-squares), whereas at $v = 5$ we have $61 \cdot 5^2 - 4 = 1521 = 39^2$. Hence
\begin{equation}
\varepsilon = \dfrac{39 + 5\sqrt{61}}{2} = 17 + 5\omega \in \mathcal{O}_K^\times
\end{equation}
is the fundamental unit of $\mathcal{O}_K$ with norm $N(\varepsilon) = \dfrac{39^2 - 61 \cdot 25}{4} = -1$. Because $39$ and $5$ are both odd, $\varepsilon \notin \mathbb{Z}[\sqrt{61}]$ and $\varepsilon^2 = \dfrac{1523 + 195\sqrt{61}}{2} \notin \mathbb{Z}[\sqrt{61}]$; the smallest power lying in $\mathbb{Z}[\sqrt{61}]$ with norm $-1$ is $\varepsilon^3$:
\begin{align}
\varepsilon^3 &= \left(\dfrac{1523 + 195\sqrt{61}}{2}\right)\left(\dfrac{39 + 5\sqrt{61}}{2}\right) \\
&= \dfrac{(59{,}397 + 59{,}475) + (7{,}615 + 7{,}605)\sqrt{61}}{4} = 29{,}718 + 3{,}805\sqrt{61}.
\end{align}
Indeed, $29{,}718^2 = 883{,}159{,}524$ and $61 \times 3{,}805^2 = 883{,}159{,}525$, so $(x_1, y_1) = (29{,}718,\; 3{,}805)$ is the minimal positive integer solution to $x^2 - 61 y^2 = -1$ (matching the half-period convergent $h_{10}/k_{10}$ of $\sqrt{61} = [7; \overline{1, 4, 3, 1, 2, 2, 1, 3, 4, 1, 14}]$ of odd period length $\ell = 11$, while $\varepsilon^6$ yields the minimal $+1$ solution $(1{,}766{,}319{,}049,\; 226{,}153{,}980)$).
\end{solution}

\begin{problem}[Primes Represented by $x^2 + 5y^2$]
Let $p \neq 2, 5$ be an odd prime. Using quadratic reciprocity and ideal class theory on $\mathbb{Z}[\sqrt{-5}]$, prove that $p = x^2 + 5y^2$ has an integer solution $(x, y)$ if and only if $p \equiv 1 \text{ or } 9 \pmod{20}$.
\end{problem}

\begin{solution}
If $p = x^2 + 5y^2$, then $x^2 \equiv -5 \pmod{p}$, so $\left(\dfrac{-5}{p}\right) = 1$. By quadratic reciprocity:
\begin{equation}
\left(\dfrac{-5}{p}\right) = \left(\dfrac{-1}{p}\right)\left(\dfrac{5}{p}\right) = (-1)^{(p-1)/2} \left(\dfrac{p}{5}\right).
\end{equation}
Examining $p \pmod{20}$ shows $\left(\dfrac{-5}{p}\right) = 1 \iff p \equiv 1, 3, 7, 9 \pmod{20}$. Reducing $x^2 + 5y^2$ modulo $4$ yields only $0, 1, 2 \pmod{4}$ (never $3 \pmod{4}$), eliminating $p \equiv 3, 7 \pmod{20}$ and leaving $p \equiv 1, 9 \pmod{20}$.

Conversely, assume $p \equiv 1, 9 \pmod{20}$. Then $\left(\dfrac{-5}{p}\right) = 1$, so there exists $a \in \mathbb{Z}$ with $a^2 \equiv -5 \pmod{p}$, and the prime ideal $(p)$ splits in $\mathcal{O} = \mathbb{Z}[\sqrt{-5}]$ as $(p) = \mathfrak{p}\overline{\mathfrak{p}}$, where $\mathfrak{p} = (p, a + \sqrt{-5})$ has norm $N(\mathfrak{p}) = p$. Since the Minkowski bound of $\mathbb{Q}(\sqrt{-5})$ is
\begin{equation}
M_K = \dfrac{2}{\pi}\sqrt{20} = \dfrac{4\sqrt{5}}{\pi} \approx 2.847 < 3,
\end{equation}
the ideal class group $\mathrm{Cl}(\mathcal{O})$ is generated by primes of norm at most $2$, hence has order $2$ with unique non-principal class represented by $\mathfrak{p}_2 = (2, 1 + \sqrt{-5})$. Every ideal in the non-principal class $[\mathfrak{p}_2]$ corresponds to the reduced quadratic form $2x^2 + 2xy + 3y^2$: for an odd integer $n = 2x^2 + 2xy + 3y^2$, $y$ must be odd, giving $n \equiv 2x(x + 1) + 3 \equiv 3 \pmod{4}$. Since $p \equiv 1, 9 \pmod{20}$ satisfies $p \equiv 1 \pmod{4}$, $\mathfrak{p}$ cannot lie in $[\mathfrak{p}_2]$. Therefore $\mathfrak{p} = (x + y\sqrt{-5})$ is principal, giving $p = N(\mathfrak{p}) = x^2 + 5y^2$.
\end{solution}`,
    tags: ['Pell Equation', 'Quadratic Reciprocity', 'Number Theory'],
    status: 'published',
    createdAt: '2026-12-07T03:00:00.000Z',
    updatedAt: '2026-12-07T03:00:00.000Z',
  },
  {
    id: 'ps-017-inversion-miquel-geometry',
    setCode: 'PS-017',
    title: r`Euclidean Inversion, Complete Quadrilaterals & Miquel Point Spiral Similarity`,
    date: '2026-12-08',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Geometry · Inversion & Projective Techniques',
    summary: r`Transforming tangent circle configurations via inversion centered at the Miquel point and proving collinearity of orthocenters in complete quadrilaterals.`,
    bodyTex: r`\section{Circle Inversion & Spiral Similarities}

\begin{problem}[Steiner's Theorem on the Orthocenters of a Complete Quadrilateral]
Four lines in general position form a complete quadrilateral with four triangles $\triangle_1, \triangle_2, \triangle_3, \triangle_4$. Prove that:
\begin{enumerate}
\item The circumcircles of all four triangles share a unique common point $M$ (the Miquel point).
\item The reflections of $M$ across all four lines are collinear, and the four orthocenters $H_1, H_2, H_3, H_4$ all lie on this common Steiner line.
\end{enumerate}
\end{problem}

\begin{hint}
Express directed angles modulo $180^\circ$ to locate the second intersection $M$ of two circumcircles, then apply the Simson–Steiner reflection property across the four lines.
\end{hint}

\begin{solution}
Let the four lines be $\ell_1, \ell_2, \ell_3, \ell_4$, intersecting at six vertices $A_{ij} = \ell_i \cap \ell_j$. Let $M$ be the second intersection of $(A_{12} A_{23} A_{13})$ and $(A_{14} A_{24} A_{12})$.

\textbf{Part 1 (Existence of $M$):} Using directed angles modulo $180^\circ$:
\begin{align}
\measuredangle(M A_{14}, M A_{34}) &= \measuredangle(M A_{14}, M A_{12}) + \measuredangle(M A_{12}, M A_{23}) + \measuredangle(M A_{23}, M A_{34}) \\
&= \measuredangle(A_{24} A_{14}, A_{24} A_{12}) + \measuredangle(A_{13} A_{12}, A_{13} A_{23}) + \measuredangle(M A_{23}, M A_{34}).
\end{align}
Equivalently, reflect $M$ across $\ell_1, \ell_2, \ell_3, \ell_4$ to obtain $M_1, M_2, M_3, M_4$. Since $M$ lies on the circumcircle of the triangle bounded by $(\ell_1, \ell_2, \ell_3)$, the projections of $M$ onto $\ell_1, \ell_2, \ell_3$ are collinear (Simson line), and scaling by $2$ from $M$ shows $M_1, M_2, M_3$ lie on the Steiner line of $\triangle_{123}$ passing through its orthocenter $H_4$. Similarly, $M$ lies on the circumcircle of $(\ell_1, \ell_2, \ell_4)$, so $M_1, M_2, M_4$ are collinear. Because $M_1 \neq M_2$, all four reflections $M_1, M_2, M_3, M_4$ lie on the same line $\mathcal{L}$.

\textbf{Part 2 (Steiner Line of Orthocenters):} Since $M_2, M_3, M_4$ are collinear on $\mathcal{L}$, the projections of $M$ onto $\ell_2, \ell_3, \ell_4$ are collinear, so by the converse Simson theorem $M$ lies on the circumcircle of $(\ell_2, \ell_3, \ell_4)$ (and symmetrically on $(\ell_1, \ell_3, \ell_4)$). For each triangle $\triangle_i$ formed by the three lines other than $\ell_i$, the Steiner line of $M$ with respect to $\triangle_i$ passes through $H_i$ and coincides with $\mathcal{L}$. Hence all four orthocenters $H_1, H_2, H_3, H_4$ are collinear on $\mathcal{L}$.
\end{solution}

\begin{problem}[Mixtilinear Incircle via $\sqrt{bc}$-Inversion and Pascal's Theorem]
Let $\Gamma$ be the circumcircle of $\triangle ABC$ and let $\Omega_A$ be the $A$-mixtilinear incircle, tangent to rays $AB, AC$ at $E, F$ respectively and internally tangent to $\Gamma$ at $T$. Prove that:
\begin{enumerate}
\item Under $\sqrt{bc}$-inversion (inversion centered at $A$ with radius $\sqrt{AB \cdot AC}$ followed by reflection across the angle bisector $AI$), $\Omega_A$ maps to the $A$-excircle $\omega_A$, so $AT$ and $AD_A$ (where $D_A = \omega_A \cap BC$) are isogonal conjugates in $\angle BAC$.
\item The incenter $I$ of $\triangle ABC$ is the midpoint of chord $EF$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Under $\sqrt{bc}$-inversion $\Psi$ (inversion at $A$ with power $AB \cdot AC$ composed with reflection across $AI$):
\begin{itemize}
\item $\Psi(B) = C$ and $\Psi(C) = B$, so line $BC$ maps to $\Gamma = (ABC)$ and $\Gamma$ maps to line $BC$.
\item Rays $AB$ and $AC$ map to rays $AC$ and $AB$ respectively.
\end{itemize}
Because $\Omega_A$ lies inside $\Gamma$ on the $A$-side of $BC$ and is tangent to $AB, AC$, and $\Gamma$, its image $\Psi(\Omega_A)$ lies outside $\triangle ABC$ on the far side of $BC$ and is tangent to $AC, AB$, and line $BC$. Therefore $\Psi(\Omega_A)$ is the $A$-excircle $\omega_A$, and the tangency point $T = \Omega_A \cap \Gamma$ maps to $D_A = \omega_A \cap BC$, proving that $AT$ and $AD_A$ are isogonal conjugates in $\angle BAC$.

\item Consider the homothety centered at $T$ mapping $\Omega_A$ to $\Gamma$. It carries the touchpoints $E = \Omega_A \cap AB$ and $F = \Omega_A \cap AC$ to the midpoints $M_C$ and $M_B$ of arcs $AB$ (not containing $C$) and $AC$ (not containing $B$) on $\Gamma$, so $T, E, M_C$ and $T, F, M_B$ are collinear. Applying Pascal's theorem to the cyclic hexagon $A B M_B T M_C C$ inscribed in $\Gamma$:
\begin{itemize}
\item $A B \cap T M_C = E$,
\item $B M_B \cap M_C C = I$ (since $B M_B$ and $C M_C$ are internal angle bisectors of $\angle B$ and $\angle C$),
\item $M_B T \cap C A = F$.
\end{itemize}
By Pascal's theorem, $E, I, F$ are collinear. Since $AE = AF$ are equal tangents from $A$ to $\Omega_A$, $\triangle AEF$ is isosceles and $I$ lies on the angle bisector $AI$ of $\angle EAF$; hence $I$ is the midpoint of $EF$.
\end{enumerate}
\end{solution}`,
    tags: ['Inversion', 'Pascal Theorem', 'Olympiad Geometry'],
    status: 'published',
    createdAt: '2026-12-08T03:00:00.000Z',
    updatedAt: '2026-12-08T03:00:00.000Z',
  },
  {
    id: 'ps-018-generating-functions-turan-combinatorics',
    setCode: 'PS-018',
    title: r`Roots-of-Unity Multisection, Binomial Sums & Zarankiewicz Extremal Graphs`,
    date: '2026-12-09',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Combinatorics · Generating Functions & Extremal Graph Theory',
    summary: r`Evaluating exact $p$-element subset sums divisible by prime $p$ via roots-of-unity filtering and proving the Kövári–Sós–Turán $K_{2,2}$-free bipartite edge bound.`,
    bodyTex: r`\section{Complex Multisection & Extremal Combinatorics}

\begin{problem}[IMO Subset Sum Divisibility via Multisection]
Let $p$ be an odd prime. Determine the exact number of subsets $A \subseteq \{1, 2, \dots, 2p\}$ such that $|A| = p$ and the sum of elements in $A$ is divisible by $p$.
\end{problem}

\begin{hint}
Consider the bivariate generating polynomial $P(x, y) = \prod_{k=1}^{2p} (1 + x y^k)$ and apply the $p$-th roots of unity filter in $y$, remembering that $1 + x \zeta^k$ factors cleanly over $\mathbb{F}_p$ or $\mathbb{C}$ when $k$ runs over two complete residue systems mod $p$.
\end{hint}

\begin{solution}
Let $\zeta = e^{2\pi i / p}$ be a primitive $p$-th root of unity, and set
\begin{equation}
P(x, y) = \prod_{k=1}^{2p} (1 + x y^k).
\end{equation}
The number of $p$-element subsets with sum $\equiv 0 \pmod{p}$ is the coefficient $[x^p]$ of the sum-filtered polynomial:
\begin{equation}
S(x) = \dfrac{1}{p} \sum_{j=0}^{p-1} P(x, \zeta^j).
\end{equation}
\begin{itemize}
\item For $j = 0$: $P(x, 1) = (1 + x)^{2p}$, whose coefficient of $x^p$ is $\binom{2p}{p}$.
\item For $1 \le j \le p - 1$: since $\gcd(j, p) = 1$, as $k$ runs from $1$ to $2p$, $\zeta^{jk}$ visits every $p$-th root of unity $1, \zeta, \dots, \zeta^{p-1}$ exactly twice. Using $\prod_{r=0}^{p-1}(t - \zeta^r) = t^p - 1$ at $t = -1/x$ together with oddness of $p$, we have $\prod_{r=0}^{p-1}(1 + x\zeta^r) = (-x)^p\bigl((-1/x)^p - 1\bigr) = 1 + x^p$, and hence
\begin{equation}
P(x, \zeta^j) = (1 + x^p)^2 = 1 + 2x^p + x^{2p}.
\end{equation}
\end{itemize}
Extracting $[x^p]$ across all $p$ terms yields
\begin{equation}
[x^p] S(x) = \dfrac{1}{p} \left( \binom{2p}{p} + 2(p - 1) \right) = \dfrac{\binom{2p}{p} - 2}{p} + 2.
\end{equation}
For $p = 3$, this gives $\dfrac{\binom{6}{3} - 2}{3} + 2 = 8$, matching the direct count among the $\binom{6}{3} = 20$ three-element subsets of $\{1, \dots, 6\}$.
\end{solution}

\begin{problem}[Kövári–Sós–Turán Rectangle-Free Grid Bound]
Let $G = (U \cup V, E)$ be a bipartite graph with $|U| = m$, $|V| = n$, containing no $K_{2,2}$ (four-cycle $C_4$). Prove that
\begin{equation}
|E| \le \dfrac{n + \sqrt{n^2 + 4m n(m - 1)}}{2}.
\end{equation}
Deduce the asymptotic bound on the maximum number of $1$s in an $n \times n$ binary matrix with no $2 \times 2$ all-$1$ submatrix, and verify exact optimality for $n = 7$ using the Fano plane.
\end{problem}

\begin{solution}
Count unordered pairs of distinct vertices in $U$ that share a common neighbor $v \in V$ (i.e., copies of $K_{2,1}$ with two endpoints in $U$).
\begin{itemize}
\item On one hand, summing over $v \in V$ gives $\sum_{v \in V} \binom{\deg(v)}{2}$.
\item On the other hand, because $G$ contains no $K_{2,2}$, any pair $\{u_1, u_2\} \subseteq U$ has at most $1$ common neighbor in $V$, so the total count is at most $\binom{m}{2}$.
\end{itemize}
Applying Jensen's inequality to the convex function $f(d) = \binom{d}{2} = \dfrac{d(d-1)}{2}$ with average degree $\bar{d} = \dfrac{|E|}{n}$ on $V$:
\begin{equation}
n \dfrac{\bar{d}(\bar{d} - 1)}{2} \le \sum_{v \in V} \binom{\deg(v)}{2} \le \binom{m}{2} = \dfrac{m(m-1)}{2}.
\end{equation}
Multiplying by $\dfrac{2n}{1}$ gives $|E|^2 - n|E| - m n(m - 1) \le 0$. Solving the quadratic inequality in $|E|$ yields
\begin{equation}
|E| \le \dfrac{n + \sqrt{n^2 + 4m n(m - 1)}}{2}.
\end{equation}
For an $n \times n$ matrix ($m = n$), this gives $|E| \le \dfrac{n + n\sqrt{4n - 3}}{2} = n^{3/2} + \mathcal{O}(n)$. At $n = 7$, the bound is $\dfrac{7 + \sqrt{49 + 4(49)(6)}}{2} = \dfrac{7 + 35}{2} = 21$. Equality is attained identically by the point–line incidence matrix of the $7$-point Fano plane $\mathrm{PG}(2, \mathbb{F}_2)$: $7$ lines of $3$ points each give $21$ ones, and any two distinct lines intersect in at most one point, forbidding any $2 \times 2$ rectangle of ones.
\end{solution}`,
    tags: ['Combinatorics', 'Generating Functions', 'Extremal Graph'],
    status: 'published',
    createdAt: '2026-12-09T03:00:00.000Z',
    updatedAt: '2026-12-09T03:00:00.000Z',
  },
  {
    id: 'ps-019-holder-schur-olympiad-inequalities',
    setCode: 'PS-019',
    title: r`Three-Term Hölder, Degree-4 Schur Decomposition & Nesbitt Generalizations`,
    date: '2026-12-10',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Algebra · Sharp Symmetric & Cyclic Inequalities',
    summary: r`Proving $a^3 + b^3 + c^3 + 3abc \ge ab(a+b) + bc(b+c) + ca(c+a)$ via generalized Schur identities and sharpening weighted cyclic fraction bounds via $3$-array Hölder.`,
    bodyTex: r`\section{Convexity, Generalized Schur & Multi-Array Hölder}

\begin{problem}[Degree-4 Symmetric Polynomial Inequality via Generalized Schur]
For non-negative real numbers $a, b, c \ge 0$, prove the sharp degree-$4$ Schur inequality
\begin{equation}
a^2(a - b)(a - c) + b^2(b - c)(b - a) + c^2(c - a)(c - b) \ge 0,
\end{equation}
and deduce that if $a, b, c > 0$ satisfy $a + b + c = 3$, then
\begin{equation}
\dfrac{a^2 + b^2 + c^2 + 2abc}{ab + bc + ca} \ge \dfrac{5}{3}.
\end{equation}
\end{problem}

\begin{solution}
First, assume without loss of generality by symmetry that $a \ge b \ge c \ge 0$. Group the first two terms of the $r = 2$ Schur expression:
\begin{equation}
S_2 = (a - b)\bigl[a^2(a - c) - b^2(b - c)\bigr] + c^2(a - c)(b - c).
\end{equation}
Since $a \ge b \ge c \ge 0$, we have $c^2(a - c)(b - c) \ge 0$ and $a^2(a - c) \ge b^2(b - c) \ge 0$, so both summands are non-negative, establishing $S_2 \ge 0$ (equality at $a = b = c$ or $c = 0, a = b$). Expanding $S_2 \ge 0$ gives
\begin{equation}
a^4 + b^4 + c^4 + abc(a + b + c) \ge a^3(b + c) + b^3(c + a) + c^3(a + b).
\end{equation}

For the second part, set $p = a + b + c = 3$, $q = ab + bc + ca \le 3$, and $r = abc$. Note that $a^2 + b^2 + c^2 = p^2 - 2q = 9 - 2q$. Applying the degree-$3$ Schur inequality ($r = 1$):
\begin{equation}
p^3 - 4pq + 9r \ge 0 \implies r \ge \dfrac{4pq - p^3}{9} = \dfrac{4q - 9}{3}.
\end{equation}
Hence $2r \ge \dfrac{8q - 18}{3}$, so
\begin{equation}
\dfrac{a^2 + b^2 + c^2 + 2abc}{ab + bc + ca} = \dfrac{9 - 2q + 2r}{q} \ge \dfrac{9 - 2q + \dfrac{8q - 18}{3}}{q} = \dfrac{3 + \dfrac{2}{3}q}{q} = \dfrac{3}{q} + \dfrac{2}{3}.
\end{equation}
Since $q = ab + bc + ca \le \dfrac{(a + b + c)^2}{3} = 3$, we have $\dfrac{3}{q} \ge 1$, yielding
\begin{equation}
\dfrac{a^2 + b^2 + c^2 + 2abc}{ab + bc + ca} \ge 1 + \dfrac{2}{3} = \dfrac{5}{3},
\end{equation}
with equality if and only if $a = b = c = 1$.
\end{solution}

\begin{problem}[Three-Array Hölder Bound on Cyclic Radical Fractions]
Let $a, b, c > 0$ satisfy $a + b + c = 3$. Prove by Hölder's inequality that
\begin{equation}
\dfrac{a}{\sqrt{b + c}} + \dfrac{b}{\sqrt{c + a}} + \dfrac{c}{\sqrt{a + b}} \ge \dfrac{3}{\sqrt{2}}.
\end{equation}
\end{problem}

\begin{solution}
Write $S = \sum_{\mathrm{cyc}} \dfrac{a}{\sqrt{b + c}}$ and $T = \sum_{\mathrm{cyc}} a(b + c) = 2(ab + bc + ca)$. Applying the $3$-factor Hölder inequality to $\bigl(\dfrac{a}{\sqrt{b+c}}\bigr)^2 \cdot \bigl(a(b+c)\bigr)$:
\begin{equation}
\left(\sum_{\mathrm{cyc}} \dfrac{a}{\sqrt{b + c}}\right)^2 \left(\sum_{\mathrm{cyc}} a(b + c)\right) \ge \left(\sum_{\mathrm{cyc}} a\right)^3 = 27.
\end{equation}
Notice $T = 2(ab + bc + ca) \le \dfrac{2(a+b+c)^2}{3} = 6$, so
\begin{equation}
S^2 \ge \dfrac{27}{T} \ge \dfrac{27}{6} = \dfrac{9}{2} \implies S \ge \dfrac{3}{\sqrt{2}},
\end{equation}
with equality if and only if $a = b = c = 1$.
\end{solution}`,
    tags: ['Inequalities', 'Schur', 'Holder'],
    status: 'published',
    createdAt: '2026-12-10T03:00:00.000Z',
    updatedAt: '2026-12-10T03:00:00.000Z',
  },
  {
    id: 'ps-020-zsigmondy-polynomial-irreducibility',
    setCode: 'PS-020',
    title: r`Zsigmondy Primitive Prime Divisors & Integer Polynomial Irreducibility`,
    date: '2026-12-11',
    discipline: 'Mathematics Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IMO Number Theory & Algebra · Cyclotomic Orders',
    summary: r`Applying Zsigmondy's theorem to exponential Diophantine equations $2^n - 1 = k^m$ and proving irreducibility of $\prod_{k=1}^n (x - a_k) - 1$ over $\mathbb{Z}[x]$.`,
    bodyTex: r`\section{Primitive Prime Divisors & Arithmetic Irreducibility}

\begin{theorem}[Zsigmondy's Theorem]
If $a > b > 0$ are coprime integers and $n \ge 2$, then $a^n - b^n$ has a prime divisor $p$ that does not divide $a^k - b^k$ for any $1 \le k < n$, except in the two cases: (1) $n = 2$ and $a + b$ is a power of $2$, or (2) $a = 2, b = 1, n = 6$.
\end{theorem}

\begin{problem}[Perfect Powers in Mersenne Differences]
Find all pairs of integers $(n, m)$ with $n \ge 2$ and $m \ge 2$ such that $2^n - 1$ is a perfect $m$-th power, i.e., $2^n - 1 = k^m$ for some integer $k \ge 1$.
\end{problem}

\begin{hint}
Reduce modulo $4$ to rule out even $m$, then factor $k^m + 1 = 2^n$ over $\mathbb{Z}$ or apply Zsigmondy's theorem to $k^{2m} - 1$.
\end{hint}

\begin{solution}
If $m$ is even, then $2^n - 1 = (k^{m/2})^2 \equiv 0 \text{ or } 1 \pmod{4}$, whereas $2^n - 1 \equiv 3 \pmod{4}$ for all $n \ge 2$, a contradiction. Thus $m \ge 3$ must be odd (and $k$ is odd).

Rewrite the equation as $k^m + 1 = 2^n$. If $k = 1$, then $2 = 2^n$ gives $n = 1$, contradicting $n \ge 2$. Thus $k \ge 3$ is odd, and for odd $m \ge 3$:
\begin{equation}
2^n = k^m + 1 = (k + 1)(k^{m-1} - k^{m-2} + \dots - k + 1).
\end{equation}
The second factor is a sum of $m$ odd integers (since $k$ is odd and $m$ is odd), so it is strictly greater than $1$ and **odd**! Yet every divisor of $2^n$ greater than $1$ is even—contradiction! (Equivalently, by Zsigmondy's theorem on $k^{2m} - 1$, there exists an odd prime $p \mid k^m + 1$ since $(k, m) \neq (2, 3)$, forbidding $k^m + 1 = 2^n$.) Hence **no** solutions exist for $n, m \ge 2$.
\end{solution}

\begin{problem}[Schur-Type Irreducibility of Shifted Nodal Polynomials]
Let $a_1 < a_2 < \dots < a_n$ be $n \ge 2$ distinct integers. Prove that the polynomial
\begin{equation}
P(x) = \prod_{k=1}^{n} (x - a_k) - 1
\end{equation}
is irreducible in $\mathbb{Z}[x]$.
\end{problem}

\begin{solution}
Suppose for contradiction that $P(x) = f(x) g(x)$ with non-constant polynomials $f, g \in \mathbb{Z}[x]$ of degrees $1 \le \deg f, \deg g < n$. For every $k \in \{1, \dots, n\}$,
\begin{equation}
f(a_k) g(a_k) = P(a_k) = -1,
\end{equation}
so $f(a_k), g(a_k) \in \{1, -1\}$ and $f(a_k) + g(a_k) = 0$. Consequently, the polynomial $h(x) = f(x) + g(x)$ vanishes at all $n$ distinct integers $a_1, \dots, a_n$.

However, $\deg h \le \max(\deg f, \deg g) < n$, which forces $h(x) \equiv 0$, i.e., $g(x) = -f(x)$. Therefore,
\begin{equation}
P(x) = -f(x)^2.
\end{equation}
Comparing leading coefficients: the leading coefficient of $P(x)$ is $+1$, whereas the leading coefficient of $-f(x)^2$ is $-c^2 < 0$ (where $c \in \mathbb{Z} \setminus \{0\}$ is the leading coefficient of $f$), an immediate contradiction! Thus $P(x)$ is irreducible over $\mathbb{Z}$ (and by Gauss's Lemma, over $\mathbb{Q}$).
\end{solution}`,
    tags: ['Zsigmondy', 'Irreducibility', 'Olympiad'],
    status: 'published',
    createdAt: '2026-12-11T03:00:00.000Z',
    updatedAt: '2026-12-11T03:00:00.000Z',
  },

  // =========================================================================
  // 5 CHEMISTRY OLYMPIAD PROBLEM SETS (PS-021 to PS-025)
  // =========================================================================
  {
    id: 'ps-021-pourbaix-latimer-electrochemistry',
    setCode: 'PS-021',
    title: r`Pourbaix $E$–$\mathrm{pH}$ Phase Boundaries, Latimer Potentials & Disproportionation`,
    date: '2026-12-12',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Electrochemistry · Aqueous Redox Stability',
    summary: r`Deriving exact $\mathrm{pH}$-dependent Pourbaix boundary lines for the \ce{MnO4^-}/\ce{MnO2}/\ce{Mn^{2+}} manifold and resolving thermodynamic disproportionation from Latimer–Frost diagrams.`,
    bodyTex: r`\section{Thermodynamic Pourbaix Diagrams & Frost Potentials}

At $T = 298.15\;\mathrm{K}$, the Nernst factor is $\dfrac{RT \ln 10}{F} = 0.05916\;\mathrm{V}$. For a general half-reaction $\mathrm{Ox} + m\,\ce{H^+} + n\,e^- \rightleftharpoons \mathrm{Red} + w\,\ce{H2O}$, the electrode potential scales linearly with $\mathrm{pH}$ at slope $-\dfrac{0.05916\,m}{n}\;\mathrm{V}/\mathrm{pH}$.

\begin{problem}[Pourbaix Boundaries of Manganese]
Given standard reduction potentials at $298.15\;\mathrm{K}$:
\begin{align}
\ce{MnO4^- + 4 H^+ + 3 e^- -> MnO2(s) + 2 H2O} \qquad &E^\circ_1 = +1.679\;\mathrm{V}, \\
\ce{MnO2(s) + 4 H^+ + 2 e^- -> Mn^{2+} + 2 H2O} \qquad &E^\circ_2 = +1.224\;\mathrm{V}, \\
\ce{Mn(OH)2(s) + 2 H^+ <=> Mn^{2+} + 2 H2O} \qquad &K_{\mathrm{sp}}(\ce{Mn(OH)2}) = 2.0 \times 10^{-13}.
\end{align}
Assume fixed total dissolved manganese activity $a_{\mathrm{Mn,tot}} = 1.0 \times 10^{-4}\;\mathrm{M}$ ($K_w = 1.0 \times 10^{-14}$):
\begin{enumerate}
\item Derive the exact $E(\mathrm{pH})$ equations for the \ce{MnO4^-}/\ce{MnO2(s)} and \ce{MnO2(s)}/\ce{Mn^{2+}} boundaries.
\item Determine the vertical precipitation $\mathrm{pH}$ separating \ce{Mn^{2+}} from \ce{Mn(OH)2(s)}.
\item Compute the standard potential $E^\circ(\ce{MnO4^-}/\ce{Mn^{2+}})$ and find whether \ce{MnO2(s)} is thermodynamically stable against disproportionation at $\mathrm{pH} = 0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For \ce{MnO4^-}/\ce{MnO2(s)} ($m = 4, n = 3$, $a_{\ce{MnO4^-}} = 10^{-4}$):
\begin{align}
E_1(\mathrm{pH}) &= 1.679 - \dfrac{0.05916}{3}\log_{10}\left(\dfrac{1}{10^{-4}[\ce{H^+}]^4}\right) \\
&= 1.679 + \dfrac{0.05916}{3}(-4) - \dfrac{4(0.05916)}{3}\mathrm{pH} = 1.600 - 0.0789\,\mathrm{pH}\;\mathrm{V}.
\end{align}
For \ce{MnO2(s)}/\ce{Mn^{2+}} ($m = 4, n = 2$, $a_{\ce{Mn^{2+}}} = 10^{-4}$):
\begin{align}
E_2(\mathrm{pH}) &= 1.224 - \dfrac{0.05916}{2}\log_{10}\left(\dfrac{10^{-4}}{[\ce{H^+}]^4}\right) \\
&= 1.224 + 0.02958(4) - 2(0.05916)\mathrm{pH} = 1.342 - 0.1183\,\mathrm{pH}\;\mathrm{V}.
\end{align}
\item Precipitation of \ce{Mn(OH)2(s)} begins when $[\ce{Mn^{2+}}][\ce{OH^-}]^2 = K_{\mathrm{sp}}$:
\begin{equation}
[\ce{OH^-}] = \sqrt{\dfrac{2.0 \times 10^{-13}}{1.0 \times 10^{-4}}} = 4.472 \times 10^{-5}\;\mathrm{M} \implies \mathrm{pOH} = 4.35 \implies \mathrm{pH} = 9.65.
\end{equation}
\item Combining the two reduction steps using $\Delta G^\circ = -nFE^\circ$:
\begin{equation}
E^\circ(\ce{MnO4^-}/\ce{Mn^{2+}}) = \dfrac{3(1.679) + 2(1.224)}{5} = \dfrac{5.037 + 2.448}{5} = +1.497\;\mathrm{V}.
\end{equation}
Because on the Latimer diagram $\ce{MnO4^-} \xrightarrow{+1.679\;\mathrm{V}} \ce{MnO2} \xrightarrow{+1.224\;\mathrm{V}} \ce{Mn^{2+}}$ satisfies $E^\circ_{\mathrm{right}} = +1.224\;\mathrm{V} < E^\circ_{\mathrm{left}} = +1.679\;\mathrm{V}$, the Frost point for $\mathrm{Mn(IV)}$ lies below the chord connecting $\mathrm{Mn(VII)}$ and $\mathrm{Mn(II)}$, so \ce{MnO2(s)} is stable against disproportionation (instead, \ce{MnO4^-} and \ce{Mn^{2+}} comproportionate in acid!).
\end{enumerate}
\end{solution}

\begin{problem}[Ferrate(VI) vs. Manganate(VI) Disproportionation]
At $\mathrm{pH} = 14$, the basic Latimer chain for manganese is $\ce{MnO4^-} \xrightarrow{+0.56\;\mathrm{V}} \ce{MnO4^{2-}} \xrightarrow{+0.60\;\mathrm{V}} \ce{MnO2(s)}$ (note $+0.60\;\mathrm{V}$ is a $2e^-$ reduction). Calculate the equilibrium constant $K$ for the disproportionation
\begin{equation}
\ce{3 MnO4^{2-} + 2 H2O <=> 2 MnO4^- + MnO2(s) + 4 OH^-}
\end{equation}
at $298.15\;\mathrm{K}$, and explain why green \ce{K2MnO4} solutions rapidly turn purple–brown upon acidification.
\end{problem}

\begin{solution}
Here $E^\circ_{\mathrm{right}} = +0.60\;\mathrm{V} > E^\circ_{\mathrm{left}} = +0.56\;\mathrm{V}$, so $\Delta E^\circ = +0.60 - 0.56 = +0.04\;\mathrm{V}$ with $n = 2$ electrons transferred in the balanced reaction:
\begin{equation}
\log_{10} K = \dfrac{n\,\Delta E^\circ}{0.05916} = \dfrac{2(0.04)}{0.05916} = 1.352 \implies K \approx 22.5.
\end{equation}
Even at $\mathrm{pH} = 14$, disproportionation is moderately spontaneous ($K \approx 22.5$), and because $K$ contains $[\ce{OH^-}]^4$ in the reaction quotient $Q = \dfrac{[\ce{MnO4^-}]^2 [\ce{OH^-}]^4}{[\ce{MnO4^{2-}}]^3}$, lowering the $\mathrm{pH}$ from $14$ to $7$ increases the thermodynamic driving force by $(10^7)^4 = 10^{28}$, driving quantitative disproportionation into purple \ce{MnO4^-} and brown \ce{MnO2(s)}!
\end{solution}`,
    tags: ['Pourbaix', 'Latimer Diagram', 'IChO'],
    status: 'published',
    createdAt: '2026-12-12T03:00:00.000Z',
    updatedAt: '2026-12-12T03:00:00.000Z',
  },
  {
    id: 'ps-022-sharpless-felkin-anh-stereocontrol',
    setCode: 'PS-022',
    title: r`Sharpless Asymmetric Epoxidation, Felkin–Anh Addition & Eschenmoser–Claisen`,
    date: '2026-12-13',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Synthesis · Acyclic Stereocontrol',
    summary: r`Predicting absolute $(\mathrm{R})/(\mathrm{S})$ epoxide stereochemistry using the Sharpless mnemonic, Felkin–Anh nucleophilic addition selectivity, and Eschenmoser–Claisen amide stereotransfer.`,
    bodyTex: r`\section{Asymmetric Epoxidation & Acyclic Conformational Control}

\begin{problem}[Sharpless Asymmetric Epoxidation & Regioselective Opening]
Allylic alcohol $\mathbf{1}$ undergoes Sharpless asymmetric epoxidation to yield $\mathbf{2}$ ($95\%\;\mathrm{ee}$), followed by divergent nucleophilic ring openings to diol $\mathbf{3}$ and thioether $\mathbf{4}$:
\chemdiagram{ps022-sharpless-scheme}
Assign the exact absolute configuration $(\mathrm{R})/(\mathrm{S})$ of $\mathbf{2}$ and $\mathbf{3}$, and explain the regioselectivity of $\mathrm{Red\text{-}Al}$ ($\mathrm{NaAlH_2(OCH_2CH_2OMe)_2}$) opening.
\end{problem}

\begin{hint}
Draw the $\ce{C=C}$ bond vertically with $\ce{CH2OH}$ at the lower-right quadrant: $(+)$-$\mathrm{DET}$ delivers oxygen from the **back** ($\alpha$-face), while $(-)$-$\mathrm{DET}$ delivers from the **front** ($\beta$-face).
\end{hint}

\begin{solution}
\chemdiagram{ps022-sharpless-solution}
\begin{enumerate}
\item Drawing $\mathbf{1}$ vertically with $\mathrm{C1}(\ce{CH2OH})$ at the lower right places the trans phenyl ring at the upper left. $(+)$-$\mathrm{DET}$ delivers oxygen from the **back (bottom) face**, forming $(2\mathrm{S}, 3\mathrm{S})$-epoxide $\mathbf{2}$. Assigning CIP priorities:
\begin{itemize}
\item At $\mathrm{C2}$: $-\mathrm{OR}$ ($\mathrm{O}$, $1$) $>$ $-\mathrm{CH(O)Ph}$ ($\mathrm{C(O,C,H)}$, $2$) $>$ $-\mathrm{CH_2OH}$ ($\mathrm{C(O,H,H)}$, $3$) $>$ $-\mathrm{H}$ ($4$), giving $(2\mathrm{S})$.
\item At $\mathrm{C3}$: $-\mathrm{OR}$ ($\mathrm{O}$, $1$) $>$ $-\mathrm{C2}$ ($\mathrm{C(O,C,H)}$, $2$) $>$ $-\mathrm{Ph}$ ($\mathrm{C(C,C,C)}$, $3$) $>$ $-\mathrm{H}$ ($4$), giving $(3\mathrm{S})$.
\end{itemize}
\item Intramolecular coordination of $\mathrm{Red\text{-}Al}$ to the $\mathrm{C1}$ hydroxymethyl oxygen delivers hydride selectively to $\mathrm{C2}$ via a strain-minimized $5$-membered chelate transition state (whereas $\mathrm{Ti(OiPr)_4 / PhSH}$ attacks the benzylic $\mathrm{C3}$ position to give $\mathbf{4}$), yielding $(3\mathrm{R})$-diol $\mathbf{3}$ with retention at $\mathrm{C3}$ (CIP priority reversal: $\mathrm{OH} > \mathrm{Ph} > \mathrm{CH_2CH_2OH} > \mathrm{H}$).
\end{enumerate}
\end{solution}

\begin{problem}[Felkin–Anh vs. Cram-Chelation Addition]
Chiral $\alpha$-alkoxy aldehyde $\mathbf{5}$ reacts under non-chelating vs. chelating conditions to give opposite diastereomers $\mathbf{6a}$ and $\mathbf{6b}$:
\chemdiagram{ps022-felkin-scheme}
Predict the major diastereomer (anti vs. syn, and exact $(\mathrm{R})/(\mathrm{S})$ configuration) for $\mathbf{6a}$ and $\mathbf{6b}$ using Felkin–Anh and Cram-chelate transition-state models.
\end{problem}

\begin{solution}
\chemdiagram{ps022-felkin-solution}
\begin{itemize}
\item \textbf{Felkin–Anh Model ($\mathrm{MeMgBr}$ in $\mathrm{THF}$, non-chelating):} The electronegative $\mathrm{OBn}$ substituent (lowest $\sigma^*_{\ce{C-O}}$) aligns perpendicular to the carbonyl ($\sim 90^\circ$ to $\ce{C=O}$) to maximize $\pi^* + \sigma^*_{\ce{C-O}}$ LUMO stabilization and minimize dipole repulsion. Placing the small $\ce{H}$ atom along the incoming Bürgi–Dunitz trajectory ($107^\circ$ to $\ce{C=O}$, with $\ce{Me}$ tucked away from the nucleophile), attack opposite $\mathrm{OBn}$ yields the **anti** Felkin–Anh product $\mathbf{6a}$, $(2\mathrm{S}, 3\mathrm{R})$ ($\mathrm{C3}$ retains $3\mathrm{R}$).
\item \textbf{Cram-Chelation Model ($\mathrm{TiCl_4}$ / $\mathrm{Me_2Zn}$ in \ce{CH2Cl2}):} Strong bidentate Lewis acid $\mathrm{TiCl_4}$ locks the $\alpha$-$\mathrm{OBn}$ oxygen and carbonyl oxygen into a rigid $5$-membered chelate ring, forcing the $\mathrm{C3}$-$\ce{Me}$ group onto the top face and exposing the bottom face opposite $\ce{Me}$. Nucleophilic attack from the less-hindered bottom face yields the **syn** Cram-chelate diastereomer $\mathbf{6b}$, $(2\mathrm{R}, 3\mathrm{R})$.
\end{itemize}
\end{solution}`,
    tags: ['Sharpless', 'Felkin-Anh', 'Asymmetric Synthesis'],
    status: 'published',
    createdAt: '2026-12-13T03:00:00.000Z',
    updatedAt: '2026-12-13T03:00:00.000Z',
  },
  {
    id: 'ps-023-huckel-secular-frost-aromaticity',
    setCode: 'PS-023',
    title: r`Hückel $\pi$-Secular Determinants, Frost Circles & Dewar Resonance Energies`,
    date: '2026-12-14',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Quantum Organic Chemistry · Huckel Theory',
    summary: r`Solving cyclic $N$-gon Hückel secular determinants analytically to evaluate $\pi$-delocalization energies of \ce{C4H4}, \ce{C6H6}, and tropylium \ce{C7H7^+}, plus bond-order matrices in butadiene.`,
    bodyTex: r`\section{Cyclic Hückel Eigenvalues & $\pi$-Delocalization}

Within Hückel Molecular Orbital (HMO) theory for a monocyclic conjugated polyene $\ce{C_n H_n}$ with Coulomb integral $\alpha$ and resonance integral $\beta < 0$, the secular matrix is circulant with eigenvalues
\begin{equation}
E_k = \alpha + 2\beta \cos\left(\dfrac{2\pi k}{n}\right), \qquad k = 0, 1, \dots, n - 1.
\end{equation}

\begin{problem}[Tropylium vs. Cyclopentadienyl Aromatic Stabilization]
Compute the total $\pi$-electron energy $E_\pi$ and Hückel delocalization energy $\mathrm{DE} = E_\pi - n_{\mathrm{db}}(2\alpha + 2\beta)$ (relative to isolated localized ethylenic $\pi$-bonds, in units of $|\beta|$) for the conjugated systems drawn below:
\chemdiagram{ps023-polyenes-diagram}
\begin{enumerate}
\item Square \ce{C4H4},
\item \ce{C7H7^+} cation,
\item \ce{C8H8^{2-}} dianion (planar $D_{8h}$).
\end{enumerate}
Explain why \ce{C7H7Br} behaves as an ionic salt in polar media whereas \ce{C5H5Br} does not form a stable \ce{C5H5^+} cation.
\end{problem}

\begin{solution}
\begin{enumerate}
\item \textbf{Cyclobutadiene (\ce{C4H4}, $4\;\pi\;e^-$):} Eigenvalues are $E_0 = \alpha + 2\beta$, $E_{1,3} = \alpha$, $E_2 = \alpha - 2\beta$. Filling $4$ electrons gives $2(\alpha + 2\beta) + 2(\alpha) = 4\alpha + 4\beta$. Relative to two isolated ethylene bonds ($4\alpha + 4\beta$), $\mathrm{DE} = 0\;\beta$ (zero stabilization, and triplet/rectangular Jahn–Teller antiaromaticity!).
\item \textbf{Tropylium cation (\ce{C7H7^+}, $6\;\pi\;e^-$):} Eigenvalues with $\cos\left(\dfrac{2\pi k}{7}\right)$ ($k = 0, \pm 1, \pm 2, \pm 3$):
\begin{equation}
E_\pi(\ce{C7H7^+}) = 2(\alpha + 2\beta) + 4\left(\alpha + 2\beta\cos\dfrac{2\pi}{7}\right) = 6\alpha + 4\beta\left(1 + 2\cos\dfrac{2\pi}{7}\right).
\end{equation}
Since $\cos(2\pi/7) = \cos(51.43^\circ) \approx 0.6235$, $1 + 2(0.6235) = 2.2470$, giving $E_\pi = 6\alpha + 8.988\beta$. Relative to $3$ localized $\pi$-bonds ($6\alpha + 6\beta$), the delocalization energy is
\begin{equation}
\mathrm{DE}(\ce{C7H7^+}) = +2.988\,|\beta| \quad (\text{even larger than benzene's } 2.00\,|\beta|!).
\end{equation}
\item \textbf{Planar \ce{C8H8^{2-}} ($10\;\pi\;e^-$):} Angles $2\pi k/8$ give $\cos = 1, \dfrac{\sqrt{2}}{2}, \dfrac{\sqrt{2}}{2}, 0, 0, -\dfrac{\sqrt{2}}{2}, -\dfrac{\sqrt{2}}{2}, -1$. Filling the lowest $5$ orbitals ($10\;e^-$) yields
\begin{equation}
E_\pi = 10\alpha + \beta\bigl[2(2) + 4(\sqrt{2}) + 4(0)\bigr] = 10\alpha + (4 + 4\sqrt{2})\beta = 10\alpha + 9.657\beta.
\end{equation}
\end{enumerate}
\ce{C7H7Br} ionizes readily into $[\ce{C7H7^+}][\ce{Br^-}]$ because \ce{C7H7^+} satisfies Hückel's $4n + 2 = 6\;\pi$-electron rule with $2.99|\beta|$ aromatic stabilization, whereas \ce{C5H5^+} has $4\;\pi$-electrons ($4n$ antiaromatic, $\mathrm{DE} \approx 1.24|\beta|$ vs. $2.47|\beta|$ for \ce{C5H5^-}).
\end{solution}

\begin{problem}[Exact Secular Determinant & $\pi$-Bond Orders of $1,3$-Butadiene]
Solve the $4 \times 4$ Hückel secular equation for linear $1,3$-butadiene (\ce{CH2=CH-CH=CH2}) by writing $x = \dfrac{\alpha - E}{\beta}$ and factoring the characteristic polynomial $P_4(x) = x^4 - 3x^2 + 1 = 0$. Compute the exact Coulson $\pi$-bond orders $p_{12}$ and $p_{23}$ and verify that $p_{23} > 0$ accounts for partial double-bond character of the central \ce{C2-C3} bond.
\end{problem}

\begin{solution}
Solving $x^4 - 3x^2 + 1 = 0$ via $x^2 = \dfrac{3 \pm \sqrt{5}}{2}$ gives roots $x = \pm \dfrac{\sqrt{5} + 1}{2} = \pm 1.6180$ ($\pm \varphi$) and $x = \pm \dfrac{\sqrt{5} - 1}{2} = \pm 0.6180$ ($\pm \varphi^{-1}$). Notice $\varphi^2 - \varphi - 1 = 0$.

For bonding orbitals ($x_1 = -\varphi$, $E_1 = \alpha + 1.618\beta$; $x_2 = -\varphi^{-1}$, $E_2 = \alpha + 0.618\beta$):
\begin{align}
\psi_1 &= 0.3717\,\phi_1 + 0.6015\,\phi_2 + 0.6015\,\phi_3 + 0.3717\,\phi_4, \\
\psi_2 &= 0.6015\,\phi_1 + 0.3717\,\phi_2 - 0.3717\,\phi_3 - 0.6015\,\phi_4.
\end{align}
Computing the Coulson bond orders $p_{rs} = \sum_{j=1}^2 2 c_{jr} c_{js}$:
\begin{align}
p_{12} &= 2\bigl[(0.3717)(0.6015) + (0.6015)(0.3717)\bigr] = 4(0.2236) = \dfrac{2}{\sqrt{5}} \approx 0.894, \\
p_{23} &= 2\bigl[(0.6015)^2 - (0.3717)^2\bigr] = 2(0.3618 - 0.1382) = \dfrac{1}{\sqrt{5}} \approx 0.447.
\end{align}
Thus the terminal bonds have $\pi$-order $0.894$ (total bond order $1.894$) while the central \ce{C2-C3} bond acquires $\pi$-order $0.447$ (total bond order $1.447$), explaining its shortened length ($146\;\mathrm{pm}$ vs. $154\;\mathrm{pm}$ in ethane) and $16\;\mathrm{kJ\,mol^{-1}}$ rotational barrier.
\end{solution}`,
    tags: ['Huckel MO', 'Aromaticity', 'Quantum Organic'],
    status: 'published',
    createdAt: '2026-12-14T03:00:00.000Z',
    updatedAt: '2026-12-14T03:00:00.000Z',
  },
  {
    id: 'ps-024-rovibrational-spectroscopy-birge-sponer',
    setCode: 'PS-024',
    title: r`Rovibrational $P/R$-Branch Combination Differences & Birge–Sponer Dissociation`,
    date: '2026-12-15',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical Chemistry · Molecular Spectroscopy',
    summary: r`Extracting ground- and excited-state rotational constants $B_0, B_1, B_e, \alpha_e$ from $P(J)$ and $R(J)$ IR bands of \ce{H^{35}Cl} and computing Morse anharmonicity $\omega_e x_e$ and $D_0$ from overtone progressions.`,
    bodyTex: r`\section{Rovibrational Fine Structure & Anharmonic Potentials}

The rovibrational term values of a vibrating-rotator diatomic molecule are
\begin{equation}
\tilde{G}(v, J) = \tilde{\nu}_e\left(v + \dfrac{1}{2}\right) - \tilde{\nu}_e x_e\left(v + \dfrac{1}{2}\right)^2 + B_v J(J+1), \qquad B_v = B_e - \alpha_e\left(v + \dfrac{1}{2}\right).
\end{equation}

\begin{problem}[Combination Differences in the Fundamental Band of \ce{H^{35}Cl}]
For the $v = 0 \to v = 1$ infrared absorption band of \ce{H^{35}Cl}, selected $R$-branch ($\Delta J = +1$) and $P$-branch ($\Delta J = -1$) lines are observed at:
\begin{align}
R(0) &= 2906.24\;\mathrm{cm^{-1}}, \quad R(1) = 2925.90\;\mathrm{cm^{-1}}, \quad R(2) = 2944.90\;\mathrm{cm^{-1}}, \\
P(1) &= 2865.10\;\mathrm{cm^{-1}}, \quad P(2) = 2843.62\;\mathrm{cm^{-1}}, \quad P(3) = 2821.56\;\mathrm{cm^{-1}}.
\end{align}
Using combination differences $\Delta_2'' F(J) = R(J - 1) - P(J + 1)$ and $\Delta_2' F(J) = R(J) - P(J)$:
\begin{enumerate}
\item Determine $B_0$ and $B_1$ cleanly by separating upper- and lower-state rotational constants.
\item Compute the vibration–rotation coupling constant $\alpha_e$, equilibrium constant $B_e$, and equilibrium bond length $r_e$ ($m(\ce{^1H}) = 1.007825\;\mathrm{u}$, $m(\ce{^{35}Cl}) = 34.96885\;\mathrm{u}$).
\item Evaluate the pure vibrational band origin $\tilde{\nu}_0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Because $R(J - 1)$ and $P(J + 1)$ share the **same upper level** $J' = J$, their difference isolates $B_0$:
\begin{equation}
R(J - 1) - P(J + 1) = B_0\bigl[(J+1)(J+2) - (J-1)J\bigr] = 4B_0\left(J + \dfrac{1}{2}\right).
\end{equation}
Evaluated at $J = 1$ ($R(0) - P(2)$) and $J = 2$ ($R(1) - P(3)$):
\begin{align}
6B_0 &= 2906.24 - 2843.62 = 62.62\;\mathrm{cm^{-1}} \implies B_0 = 10.437\;\mathrm{cm^{-1}}, \\
10B_0 &= 2925.90 - 2821.56 = 104.34\;\mathrm{cm^{-1}} \implies B_0 = 10.434\;\mathrm{cm^{-1}} \quad (\text{avg } 10.435\;\mathrm{cm^{-1}}).
\end{align}
Similarly, $R(J)$ and $P(J)$ share the **same lower level** $J'' = J$, isolating $B_1$:
\begin{equation}
R(J) - P(J) = 4B_1\left(J + \dfrac{1}{2}\right).
\end{equation}
At $J = 1$ and $J = 2$:
\begin{align}
6B_1 &= 2925.90 - 2865.10 = 60.80\;\mathrm{cm^{-1}} \implies B_1 = 10.133\;\mathrm{cm^{-1}}, \\
10B_1 &= 2944.90 - 2843.62 = 101.28\;\mathrm{cm^{-1}} \implies B_1 = 10.128\;\mathrm{cm^{-1}} \quad (\text{avg } 10.131\;\mathrm{cm^{-1}}).
\end{align}
\item Thus $\alpha_e = B_0 - B_1 = 10.435 - 10.131 = 0.304\;\mathrm{cm^{-1}}$ and $B_e = B_0 + \dfrac{1}{2}\alpha_e = 10.587\;\mathrm{cm^{-1}}$. Reduced mass $\mu = \dfrac{(1.007825)(34.96885)}{35.97668} \times 1.66054 \times 10^{-27} = 1.62665 \times 10^{-27}\;\mathrm{kg}$. Using $I_e = \dfrac{h}{8\pi^2 c B_e} = \mu r_e^2$:
\begin{equation}
r_e = \sqrt{\dfrac{6.62607 \times 10^{-34}}{8\pi^2(2.99792 \times 10^{10})(10.587)(1.62665 \times 10^{-27})}} = 1.275 \times 10^{-10}\;\mathrm{m} = 127.5\;\mathrm{pm}.
\end{equation}
\item From $R(0) = \tilde{\nu}_0 + 2B_1$: $\tilde{\nu}_0 = 2906.24 - 2(10.131) = 2885.98\;\mathrm{cm^{-1}}$.
\end{enumerate}
\end{solution}

\begin{problem}[Overtone Anharmonicity & Morse Dissociation Energy]
The fundamental ($0 \to 1$) and first overtone ($0 \to 2$) band origins of \ce{H^{35}Cl} lie at $\tilde{\nu}_{0\to 1} = 2885.98\;\mathrm{cm^{-1}}$ and $\tilde{\nu}_{0\to 2} = 5667.98\;\mathrm{cm^{-1}}$. Calculate $\tilde{\nu}_e$, $\tilde{\nu}_e x_e$, and the Morse equilibrium dissociation energy $D_e = \dfrac{\tilde{\nu}_e^2}{4\tilde{\nu}_e x_e}$ and $D_0$ in $\mathrm{kJ\,mol^{-1}}$.
\end{problem}

\begin{solution}
Using $\tilde{\nu}_{0\to v} = v\tilde{\nu}_e - v(v + 1)\tilde{\nu}_e x_e$:
\begin{align}
\tilde{\nu}_{0\to 1} &= \tilde{\nu}_e - 2\tilde{\nu}_e x_e = 2885.98\;\mathrm{cm^{-1}}, \\
\tilde{\nu}_{0\to 2} &= 2\tilde{\nu}_e - 6\tilde{\nu}_e x_e = 5667.98\;\mathrm{cm^{-1}}.
\end{align}
Computing $2\tilde{\nu}_{0\to 1} - \tilde{\nu}_{0\to 2} = 2\tilde{\nu}_e x_e = 5771.96 - 5667.98 = 103.98\;\mathrm{cm^{-1}}$ gives $\tilde{\nu}_e x_e = 51.99\;\mathrm{cm^{-1}}$ and $\tilde{\nu}_e = 2885.98 + 103.98 = 2989.96\;\mathrm{cm^{-1}}$.

In the Morse potential:
\begin{equation}
D_e = \dfrac{(2989.96)^2}{4(51.99)} = 42{,}988\;\mathrm{cm^{-1}} \approx 514.3\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Subtracting zero-point energy $\mathrm{ZPE} = \dfrac{1}{2}\tilde{\nu}_e - \dfrac{1}{4}\tilde{\nu}_e x_e = 1482.0\;\mathrm{cm^{-1}}$ gives $D_0 = 41{,}506\;\mathrm{cm^{-1}} \approx 496.5\;\mathrm{kJ\,mol^{-1}}$ (a classic Morse overestimate relative to experimental $427.8\;\mathrm{kJ\,mol^{-1}}$ due to neglect of higher anharmonic terms $\omega_e y_e$).
\end{solution}`,
    tags: ['Spectroscopy', 'Morse Potential', 'Physical Chemistry'],
    status: 'published',
    createdAt: '2026-12-15T03:00:00.000Z',
    updatedAt: '2026-12-15T03:00:00.000Z',
  },
  {
    id: 'ps-025-enzyme-allostery-lindemann-unimolecular',
    setCode: 'PS-025',
    title: r`Mixed Enzyme Inhibition, Hill Cooperativity & Lindemann–Hinshelwood Falloff`,
    date: '2026-12-16',
    discipline: 'Chemistry Olympiad',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Kinetics & Biophysical Chemistry',
    summary: r`Deriving exact Michaelis–Menten inhibition constants $K_I, K_I'$ from Lineweaver–Burk shifts and analyzing the Lindemann high-to-low pressure unimolecular crossover $P_{1/2}$.`,
    bodyTex: r`\section{Catalytic Saturation & Pressure-Dependent Unimolecular Kinetics}

\begin{problem}[Quantitative Mixed Inhibition Analysis]
An enzyme $\mathrm{E}$ obeys reversible mixed inhibition where inhibitor $\mathrm{I}$ binds both free enzyme $\mathrm{E}$ ($K_I = [\mathrm{E}][\mathrm{I}]/[\mathrm{EI}]$) and the Michaelis complex $\mathrm{ES}$ ($K_I' = [\mathrm{ES}][\mathrm{I}]/[\mathrm{ESI}]$), with rapid equilibrium for binding and irreversible turnover $k_{\mathrm{cat}}$.
\begin{enumerate}
\item Derive the rate law $v([\mathrm{S}], [\mathrm{I}])$ and show how apparent $V_{\max}^{\mathrm{app}}$ and $K_M^{\mathrm{app}}$ depend on $\alpha = 1 + \dfrac{[\mathrm{I}]}{K_I}$ and $\alpha' = 1 + \dfrac{[\mathrm{I}]}{K_I'}$.
\item At $[\mathrm{I}] = 4.0\;\mu\mathrm{M}$, $V_{\max}$ decreases from $120\;\mu\mathrm{M\,s^{-1}}$ to $80\;\mu\mathrm{M\,s^{-1}}$ while $K_M^{\mathrm{app}}$ increases from $2.0\;\mathrm{mM}$ to $3.6\;\mathrm{mM}$. Determine $K_I$ and $K_I'$ and find the substrate concentration $[\mathrm{S}]_*$ at which the uninhibited and inhibited Lineweaver–Burk lines intersect.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Total enzyme mass balance is
\begin{equation}
[\mathrm{E}]_T = [\mathrm{E}]\left(1 + \dfrac{[\mathrm{I}]}{K_I}\right) + [\mathrm{ES}]\left(1 + \dfrac{[\mathrm{I}]}{K_I'}\right) = [\mathrm{ES}]\left(\dfrac{\alpha K_M}{[\mathrm{S}]} + \alpha'\right),
\end{equation}
so $v = k_{\mathrm{cat}}[\mathrm{ES}] = \dfrac{V_{\max} [\mathrm{S}]}{\alpha K_M + \alpha' [\mathrm{S}]} = \dfrac{(V_{\max}/\alpha')[\mathrm{S}]}{(\alpha/\alpha')K_M + [\mathrm{S}]}$. Thus $V_{\max}^{\mathrm{app}} = \dfrac{V_{\max}}{\alpha'}$ and $K_M^{\mathrm{app}} = \dfrac{\alpha}{\alpha'} K_M$.
\item From $\alpha' = \dfrac{120}{80} = 1.50$:
\begin{equation}
1 + \dfrac{4.0}{K_I'} = 1.50 \implies K_I' = 8.0\;\mu\mathrm{M}.
\end{equation}
From $\dfrac{\alpha}{\alpha'} = \dfrac{3.6}{2.0} = 1.80$: $\alpha = 1.80 \times 1.50 = 2.70$, giving
\begin{equation}
1 + \dfrac{4.0}{K_I} = 2.70 \implies K_I = \dfrac{4.0}{1.70} = 2.35\;\mu\mathrm{M}.
\end{equation}
Setting $\dfrac{1}{v([\mathrm{S}], 0)} = \dfrac{1}{v([\mathrm{S}], [\mathrm{I}])}$ yields $\dfrac{\alpha K_M + \alpha' [\mathrm{S}]}{[\mathrm{S}]} = \dfrac{K_M + [\mathrm{S}]}{[\mathrm{S}]}$. Subtracting gives $(\alpha - 1)K_M + (\alpha' - 1)[\mathrm{S}] = 0$, so the intersection occurs in the second quadrant at
\begin{equation}
\dfrac{1}{[\mathrm{S}]_*} = -\dfrac{\alpha' - 1}{(\alpha - 1)K_M} = -\dfrac{0.50}{1.70(2.0\;\mathrm{mM})} = -0.147\;\mathrm{mM^{-1}} \implies [\mathrm{S}]_* = -6.80\;\mathrm{mM}.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Lindemann–Hinshelwood Falloff & Transition Pressure]
The thermal isomerization of cyclopropane (\ce{A -> P}) proceeds via collisional activation with bath gas $\ce{M}$:
\begin{equation}
\ce{A + M <=>[k_1][k_{-1}] A^* + M}, \qquad \ce{A^* ->[k_2] P}.
\end{equation}
Applying the steady-state approximation to $[\ce{A}^*]$, express the effective unimolecular rate constant $k_{\mathrm{uni}} = -\dfrac{1}{[\ce{A}]}\dfrac{d[\ce{A}]}{dt}$ as a function of $[\ce{M}]$. At $770\;\mathrm{K}$, $k_\infty = 5.95 \times 10^{-4}\;\mathrm{s^{-1}}$ and $k_{\mathrm{uni}}$ drops to $\dfrac{1}{2}k_\infty$ at pressure $P_{1/2} = 110\;\mathrm{Torr}$ ($1\;\mathrm{atm} = 760\;\mathrm{Torr}$). Calculate $k_2$ given the gas-kinetic deactivation rate constant $k_{-1} = 3.2 \times 10^{11}\;\mathrm{L\,mol^{-1}\,s^{-1}}$, and find the low-pressure second-order rate constant $k_1$.
\end{problem}

\begin{solution}
Steady state on $[\ce{A}^*]$ gives $k_1[\ce{A}][\ce{M}] = (k_{-1}[\ce{M}] + k_2)[\ce{A}^*]$, so
\begin{equation}
k_{\mathrm{uni}} = \dfrac{k_1 k_2 [\ce{M}]}{k_{-1}[\ce{M}] + k_2} = \dfrac{k_\infty}{1 + \dfrac{k_2}{k_{-1}[\ce{M}]}}, \qquad k_\infty = \dfrac{k_1 k_2}{k_{-1}}.
\end{equation}
At $P_{1/2} = 110\;\mathrm{Torr} = 0.1447\;\mathrm{atm}$, $k_{\mathrm{uni}} = \dfrac{1}{2}k_\infty \implies k_2 = k_{-1}[\ce{M}]_{1/2}$. Using the ideal-gas molar concentration:
\begin{equation}
[\ce{M}]_{1/2} = \dfrac{P_{1/2}}{RT} = \dfrac{0.1447}{(0.082057)(770)} = 2.290 \times 10^{-3}\;\mathrm{mol\,L^{-1}}.
\end{equation}
Hence
\begin{align}
k_2 &= (3.2 \times 10^{11})(2.290 \times 10^{-3}) = 7.33 \times 10^{8}\;\mathrm{s^{-1}}, \\
k_1 &= \dfrac{k_\infty k_{-1}}{k_2} = \dfrac{(5.95 \times 10^{-4})(3.2 \times 10^{11})}{7.33 \times 10^{8}} = 0.260\;\mathrm{L\,mol^{-1}\,s^{-1}}.
\end{align}
\end{solution}`,
    tags: ['Enzyme Kinetics', 'Lindemann', 'IChO'],
    status: 'published',
    createdAt: '2026-12-16T03:00:00.000Z',
    updatedAt: '2026-12-16T03:00:00.000Z',
  },

  // =========================================================================
  // 5 CHEMISTRY RESEARCH PROBLEM SETS (PS-026 to PS-030)
  // =========================================================================
  {
    id: 'ps-026-conceptual-dft-fukui-hsab',
    setCode: 'PS-026',
    title: r`Conceptual DFT: Chemical Hardness, Electrophilicity $\omega$ & Condensed Fukui Regioselectivity`,
    date: '2026-12-17',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Conceptual Density Functional Theory · Reactivity Descriptors',
    summary: r`Deriving Parr–Pearson electronic chemical potential $\mu$, hardness $\eta$, and electrophilicity index $\omega = \dfrac{\mu^2}{2\eta}$ from parabolic $E(N)$ curves, and predicting hard vs. soft regioselectivity via condensed Fukui functions $f_k^+$.`,
    bodyTex: r`\section{Global & Local Conceptual DFT Descriptors}

In Conceptual Density Functional Theory, the ground-state electronic energy $E(N, v(\mathbf{r}))$ is expanded around $N_0$ electrons as a quadratic function of $\Delta N = N - N_0$:
\begin{equation}
E(N) \approx E(N_0) + \mu\,\Delta N + \dfrac{1}{2}\eta\,(\Delta N)^2,
\end{equation}
where $\mu = \left(\dfrac{\partial E}{\partial N}\right)_{v}$ is the electronic chemical potential and $\eta = \left(\dfrac{\partial^2 E}{\partial N^2}\right)_{v}$ is the chemical hardness (in the Parr–Pearson finite-difference convention without the $\dfrac{1}{2}$ factor, giving $\eta_{\mathrm{PP}} = \mathrm{IE} - \mathrm{EA}$, or equivalently $\eta = \dfrac{\mathrm{IE} - \mathrm{EA}}{2}$ when defined with $\eta(\Delta N)^2$).

\begin{problem}[Finite-Difference Descriptors & Maximum Electron Flow $\omega$]
Using vertical ionization energy $\mathrm{IE} = E(N_0 - 1) - E(N_0)$ and electron affinity $\mathrm{EA} = E(N_0) - E(N_0 + 1)$:
\begin{enumerate}
\item Derive the finite-difference formulas $\mu = -\dfrac{\mathrm{IE} + \mathrm{EA}}{2}$ and $\eta_{\mathrm{PP}} = \mathrm{IE} - \mathrm{EA}$ (or $\eta = \dfrac{\mathrm{IE} - \mathrm{EA}}{2}$ under the $E = E_0 + \mu\Delta N + \eta(\Delta N)^2$ convention). Minimize $E(\Delta N)$ with respect to electron uptake $\Delta N_{\max}$ from an ideal sea of electrons ($\mu_{\mathrm{bath}} = 0$) to derive Parr's electrophilicity index $\omega = \dfrac{\mu^2}{2\eta_{\mathrm{PP}}} = \dfrac{\mu^2}{4\eta}$.
\item Compute $\mu$, $\eta_{\mathrm{PP}} = \mathrm{IE} - \mathrm{EA}$, and $\omega = \dfrac{\mu^2}{2\eta_{\mathrm{PP}}}$ for acrolein ($\mathrm{IE} = 10.11\;\mathrm{eV}$, $\mathrm{EA} = 0.15\;\mathrm{eV}$) vs. $\ce{BF3}$ ($\mathrm{IE} = 15.56\;\mathrm{eV}$, $\mathrm{EA} = -0.78\;\mathrm{eV}$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Solving $E(N_0 + 1) - E(N_0) = -\mathrm{EA} = \mu + \dfrac{1}{2}\eta_{\mathrm{PP}}$ and $E(N_0 - 1) - E(N_0) = \mathrm{IE} = -\mu + \dfrac{1}{2}\eta_{\mathrm{PP}}$ yields:
\begin{equation}
\mu = -\dfrac{\mathrm{IE} + \mathrm{EA}}{2}, \qquad \eta_{\mathrm{PP}} = \mathrm{IE} - \mathrm{EA}.
\end{equation}
Minimizing $\Delta E(\Delta N) = \mu\,\Delta N + \dfrac{1}{2}\eta_{\mathrm{PP}}(\Delta N)^2$ gives $\dfrac{\partial \Delta E}{\partial (\Delta N)} = 0 \implies \Delta N_{\max} = -\dfrac{\mu}{\eta_{\mathrm{PP}}}$, with energy stabilization $\Delta E_{\min} = -\dfrac{\mu^2}{2\eta_{\mathrm{PP}}}$. Hence Parr's electrophilicity index is
\begin{equation}
\omega = -\Delta E_{\min} = \dfrac{\mu^2}{2\eta_{\mathrm{PP}}} = \dfrac{(\mathrm{IE} + \mathrm{EA})^2}{8(\mathrm{IE} - \mathrm{EA})}.
\end{equation}
(Note: if $\eta = \dfrac{\mathrm{IE} - \mathrm{EA}}{2}$ is defined instead, $\Delta E = \mu\Delta N + \eta(\Delta N)^2$ yields $\omega = \dfrac{\mu^2}{4\eta}$, giving the identical physical value in $\mathrm{eV}$.)
\item For acrolein: $\mu = -\dfrac{10.11 + 0.15}{2} = -5.13\;\mathrm{eV}$, $\eta_{\mathrm{PP}} = 9.96\;\mathrm{eV}$, giving
\begin{equation}
\omega_{\mathrm{acrolein}} = \dfrac{(-5.13)^2}{2(9.96)} = 1.32\;\mathrm{eV}, \qquad \Delta N_{\max} = 0.515\;e^-.
\end{equation}
For $\ce{BF3}$: $\mu = -\dfrac{15.56 - 0.78}{2} = -7.39\;\mathrm{eV}$, $\eta_{\mathrm{PP}} = 16.34\;\mathrm{eV}$, giving $\omega_{\ce{BF3}} = \dfrac{(-7.39)^2}{2(16.34)} = 1.67\;\mathrm{eV}$. Notice $\ce{BF3}$ is much harder ($\eta_{\mathrm{PP}} = 16.34$ vs. $9.96\;\mathrm{eV}$).
\end{enumerate}
\end{solution}

\begin{problem}[Condensed Fukui Function $f_k^+$ & Klopman–Salem Regioselectivity]
For the $\alpha,\beta$-unsaturated aldehyde below, Hirshfeld population analysis gives atomic charges $q_{\mathrm{C1}}(N_0) = +0.26$, $q_{\mathrm{C1}}(N_0 + 1) = +0.11$ at the carbonyl carbon ($\mathrm{C1}$) and $q_{\mathrm{C\beta}}(N_0) = -0.07$, $q_{\mathrm{C\beta}}(N_0 + 1) = -0.35$ at the $\beta$-carbon ($\mathrm{C3}$):
\chemdiagram{ps026-acrolein-diagram}
Compute the condensed nucleophilic Fukui indices $f_k^+ = q_k(N_0) - q_k(N_0 + 1)$ and local softness $s_k^+ = S f_k^+$ ($S = 1/\eta_{\mathrm{PP}}$) at both carbons, and rationalize why $\mathrm{MeLi}$ gives $1,2$-addition whereas $\mathrm{Me_2CuLi}$ gives $1,4$-conjugate addition.
\end{problem}

\begin{solution}
Computing the condensed Fukui indices for nucleophilic attack ($f_k^+ = \text{gain in electron population upon } N_0 \to N_0 + 1$):
\begin{align}
f_{\mathrm{C1}}^+ &= q_{\mathrm{C1}}(N_0) - q_{\mathrm{C1}}(N_0 + 1) = +0.26 - (+0.11) = 0.15, \\
f_{\mathrm{C\beta}}^+ &= q_{\mathrm{C\beta}}(N_0) - q_{\mathrm{C\beta}}(N_0 + 1) = -0.07 - (-0.35) = 0.28.
\end{align}
Local softnesses are $s_{\mathrm{C1}}^+ = \dfrac{0.15}{9.96} = 0.0151\;\mathrm{eV^{-1}}$ and $s_{\mathrm{C\beta}}^+ = \dfrac{0.28}{9.96} = 0.0281\;\mathrm{eV^{-1}}$. In the Klopman–Salem equation,
\begin{equation}
\Delta E_{\mathrm{int}} = -\dfrac{q_A q_B}{\varepsilon R_{AB}} + \dfrac{2(\sum c_{\mathrm{HOMO}} c_{\mathrm{LUMO}} \beta)^2}{E_{\mathrm{HOMO}} - E_{\mathrm{LUMO}}},
\end{equation}
hard organolithium $\mathrm{MeLi}$ (large $\eta$, low-lying HOMO) is dominated by the **charge-controlled electrostatic term** ($q_{\mathrm{C1}} = +0.26 > q_{\mathrm{C\beta}} = -0.07$), driving $1,2$-carbonyl addition. Soft organocuprate $\mathrm{Me_2CuLi}$ (small $\eta$, high-lying $d$-HOMO) is dominated by the **orbital-controlled term** proportional to $f_k^+$ ($f_{\mathrm{C\beta}}^+ = 0.28 > f_{\mathrm{C1}}^+ = 0.15$), selectively yielding $1,4$-conjugate addition!
\end{solution}`,
    tags: ['Conceptual DFT', 'Fukui Function', 'HSAB'],
    status: 'published',
    createdAt: '2026-12-17T03:00:00.000Z',
    updatedAt: '2026-12-17T03:00:00.000Z',
  },
  {
    id: 'ps-027-nickel-co-activation-organometallic',
    setCode: 'PS-027',
    title: r`Nickel-Catalyzed $\ce{C-O}$ Bond Activation: $\eta^2$-Arene Pre-Coordination & Ligands`,
    date: '2026-12-18',
    discipline: 'Organic & Inorganic',
    difficulty: 'Research',
    sourceNote: 'Organometallic Catalysis · C–O Cross-Coupling Mechanism',
    summary: r`Analyzing competing $\mathrm{C(acyl)-O}$ vs. $\mathrm{C(aryl)-O}$ oxidative addition barriers at $\ce{Ni(0)}$ phosphine/NHC centers and evaluating ligand steric/electronic distortion-interaction energy.`,
    bodyTex: r`\section{Site-Selective $\ce{C-O}$ Cleavage at $\ce{Ni(0)}$ Centers}

Aryl esters offer two distinct $\ce{C-O}$ bonds for oxidative addition at $\ce{Ni(0)L_n}$ catalysts: the $\mathrm{C(acyl)-O}$ bond ($\mathrm{BDE} \approx 345\;\mathrm{kJ\,mol^{-1}}$) and the stronger $\mathrm{C(aryl)-O}$ bond ($\mathrm{BDE} \approx 430\;\mathrm{kJ\,mol^{-1}}$).

\begin{problem}[Chemo-Selectivity via Activation Strain & Distortion–Interaction Analysis]
Consider oxidative addition of the aryl pivalate below catalyzed by $\ce{Ni(0)(dcype)}$ (bidentate phosphine) vs. $\ce{Ni(0)(SIPr)}$ (monodentate NHC):
\chemdiagram{ps027-ester-cleavage-scheme}
DFT calculations at $298.15\;\mathrm{K}$ yield transition-state free energies (relative to separated $\ce{NiL_n + substrate}$):
\begin{equation*}
\begin{array}{l|cc}
\text{Catalyst} & \Delta G^\ddagger(\ce{C_{acyl}-O})\;(\mathrm{kJ\,mol^{-1}}) & \Delta G^\ddagger(\ce{C_{aryl}-O})\;(\mathrm{kJ\,mol^{-1}}) \\
\hline
\ce{Ni(dcype)} & +78.2 & +65.4 \\
\ce{Ni(SIPr)} & +61.0 & +92.5
\end{array}
\end{equation*}
\begin{enumerate}
\item Under kinetic Curtiss–Hammett control at $373.15\;\mathrm{K}$, compute the exact product ratio $[\mathrm{C_{aryl}\text{-}coupled}] : [\mathrm{C_{acyl}\text{-}coupled}]$ for each catalyst.
\item Using Activation Strain ($\Delta E^\ddagger = \Delta E^\ddagger_{\mathrm{dist}} + \Delta E^\ddagger_{\mathrm{int}}$) and $\eta^2$-arene coordination arguments, explain why $\ce{Ni(dcype)}$ cleaves the stronger $\mathrm{C(aryl)-O}$ bond preferentially while $\ce{Ni(SIPr)}$ switches selectivity to $\mathrm{C(acyl)-O}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item From $\dfrac{k_{\mathrm{aryl}}}{k_{\mathrm{acyl}}} = \exp\left(-\dfrac{\Delta G^\ddagger_{\mathrm{aryl}} - \Delta G^\ddagger_{\mathrm{acyl}}}{R T}\right)$ with $RT = 8.3145 \times 373.15 = 3102.6\;\mathrm{J\,mol^{-1}}$:
\begin{itemize}
\item For $\ce{Ni(dcype)}$: $\Delta\Delta G^\ddagger = 65.4 - 78.2 = -12.8\;\mathrm{kJ\,mol^{-1}}$:
\begin{equation}
\dfrac{k_{\mathrm{aryl}}}{k_{\mathrm{acyl}}} = \exp\left(\dfrac{12{,}800}{3102.6}\right) = \exp(4.126) \approx 61.9 : 1 \quad (\ce{C_{aryl}-O}\text{ selective}).
\end{equation}
\item For $\ce{Ni(SIPr)}$: $\Delta\Delta G^\ddagger = 92.5 - 61.0 = +31.5\;\mathrm{kJ\,mol^{-1}}$:
\begin{equation}
\dfrac{k_{\mathrm{acyl}}}{k_{\mathrm{aryl}}} = \exp\left(\dfrac{31{,}500}{3102.6}\right) = \exp(10.153) \approx 25{,}700 : 1 \quad (\ce{C_{acyl}-O}\text{ selective}).
\end{equation}
\end{itemize}
\item \textbf{Electronic & Steric Origin:}
\begin{itemize}
\item \textbf{Monodentate NHC ($\ce{Ni(SIPr)}$):} Forms a low-coordinate, strongly electron-rich monoligated $[\ce{Ni(SIPr)}]$ species with minimal geometric distortion penalty. Nucleophilic attack at the low-lying $\pi^*(\ce{C=O})$ orbital of the acyl carbonyl is sterically accessible and proceeds via a three-centered tetrahedral-intermediate-like transition state ($\mathrm{C(acyl)-O}$ cleavage, lower $\Delta E^\ddagger_{\mathrm{dist}}$).
\item \textbf{Bidentate Phosphine ($\ce{Ni(dcype)}$):} Strong electron donation paired with $\mathrm{cis}$-chelating $\mathrm{P\text{–}Ni\text{–}P}$ bite geometry stabilizes a pre-reactive $\eta^2$-arene $\pi$-complex ($\ce{Ni -> \pi^*_{Ph}}$ backbonding), lowering $\Delta E^\ddagger_{\mathrm{int}}$ specifically along the $\mathrm{C(aryl)-O}$ bond-insertion pathway ($5$-centered concerted $\eta^2 \to \mathrm{C(aryl)-O}$ oxidative addition) while sterically disfavoring approach to the bulky pivalate carbonyl.
\end{itemize}
\end{enumerate}
\end{solution}

\begin{problem}[$\pi$-Extended Arene Effect in Naphthyl vs. Phenyl \ce{C-O} Cleavage]
Experimentally, the bicyclic aryl pivalate below undergoes $\ce{Ni(dcype)}$-catalyzed $\mathrm{C(aryl)-O}$ activation $10^3$ times faster than the monocyclic phenyl analog.
\chemdiagram{ps027-naphthyl-eta2-diagram}
Account for this dramatic acceleration using dearomatization energy penalties in the $\eta^2$-arene intermediate.
\end{problem}

\begin{solution}
Upon $\eta^2$-coordination of $\ce{Ni(0)}$ across the $\mathrm{C1=C2}$ bond of a naphthalene ring, the adjacent $6\;\pi$-electron benzene ring retains nearly full Clar sextet aromaticity ($\sim 84\;\mathrm{kJ\,mol^{-1}}$ loss vs. full $150\;\mathrm{kJ\,mol^{-1}}$ aromaticity loss when breaking the single sextet of benzene!). This reduces the distortion energy $\Delta E_{\mathrm{dist}}$ required to form the $\eta^2$-arene complex by $\sim 20$–$25\;\mathrm{kJ\,mol^{-1}}$, lowering the subsequent $\mathrm{C(aryl)-O}$ oxidative addition barrier cleanly into the room-temperature/mild-heating regime.
\end{solution}`,
    tags: ['Nickel Catalysis', 'C-O Activation', 'Organometallic'],
    status: 'published',
    createdAt: '2026-12-18T03:00:00.000Z',
    updatedAt: '2026-12-18T03:00:00.000Z',
  },
  {
    id: 'ps-028-hammett-lfer-isokinetic',
    setCode: 'PS-028',
    title: r`Hammett $\rho$–$\sigma^+$ Linear Free-Energy Plots & Mechanistic Crossover`,
    date: '2026-12-19',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Physical Organic Chemistry · LFER & Transition-State Structure',
    summary: r`Interpreting negative $\rho^+$ values in $\mathrm{S_N1}$ cumyl chloride solvolysis, diagnosing concave-up Hammett curvature in competing $\mathrm{S_N1}/\mathrm{S_N2}$ benzyl bromide solvolysis, and avoiding false isokinetic artifacts.`,
    bodyTex: r`\section{Linear Free-Energy Relationships & Curved Hammett Diagnostics}

The Hammett and Brown–Okamoto equations correlate rate constants across meta/para substituents $X$ relative to $X = \ce{H}$:
\begin{equation}
\log_{10}\left(\dfrac{k_X}{k_{\ce{H}}}\right) = \rho\,\sigma_X \qquad \text{or} \qquad \log_{10}\left(\dfrac{k_X}{k_{\ce{H}}}\right) = \rho^+\,\sigma_X^+.
\end{equation}

\begin{problem}[$\mathrm{S_N1}$ vs. $\mathrm{S_N2}$ Concave-Up Hammett Crossover]
Solvolysis of the substituted benzylic substrate below in $80\%$ aqueous ethanol proceeds simultaneously via parallel $\mathrm{S_N1}$ and $\mathrm{S_N2}$ pathways:
\chemdiagram{ps028-hammett-scheme}
\begin{equation}
k_{\mathrm{obs}}(X) = k_1(X) + k_2(X) = k_1^\circ 10^{\rho_1^+ \sigma_X^+} + k_2^\circ 10^{\rho_2 \sigma_X},
\end{equation}
with $\rho_1^+ = -4.20$ ($\mathrm{S_N1}$ carbocation formation), $\rho_2 = +0.65$ ($\mathrm{S_N2}$ nucleophilic attack), $k_1^\circ = 2.0 \times 10^{-6}\;\mathrm{s^{-1}}$, and $k_2^\circ = 3.0 \times 10^{-5}\;\mathrm{s^{-1}}$ at $323\;\mathrm{K}$.
\begin{enumerate}
\item Compute $k_{\mathrm{obs}}$ and the percentage of $\mathrm{S_N1}$ flux for $p\text{-}\ce{OMe}$ ($\sigma^+ = -0.78, \sigma = -0.27$), $p\text{-}\ce{H}$ ($0, 0$), and $p\text{-}\ce{NO2}$ ($\sigma^+ = +0.79, \sigma = +0.78$).
\item Locate the exact crossover substituent value $\sigma^*$ (assuming $\sigma^+ \approx \sigma$ in the transition window) where $k_1 = k_2$, and explain why a **concave-up** Hammett plot signifies parallel competing mechanisms rather than a change in rate-determining step (which yields **concave-down** curvature).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Evaluating both terms directly:
\begin{itemize}
\item \textbf{$p\text{-}\ce{OMe}$:} $k_1 = 2.0 \times 10^{-6} \cdot 10^{(-4.20)(-0.78)} = 2.0 \times 10^{-6} \cdot 10^{3.276} = 3.78 \times 10^{-3}\;\mathrm{s^{-1}}$; $k_2 = 3.0 \times 10^{-5} \cdot 10^{(0.65)(-0.27)} = 2.00 \times 10^{-5}\;\mathrm{s^{-1}}$. Thus $k_{\mathrm{obs}} = 3.80 \times 10^{-3}\;\mathrm{s^{-1}}$ ($99.5\%$ $\mathrm{S_N1}$!).
\item \textbf{$p\text{-}\ce{H}$:} $k_1 = 2.0 \times 10^{-6}\;\mathrm{s^{-1}}$, $k_2 = 3.0 \times 10^{-5}\;\mathrm{s^{-1}}$, giving $k_{\mathrm{obs}} = 3.20 \times 10^{-5}\;\mathrm{s^{-1}}$ ($6.25\%$ $\mathrm{S_N1}$, $93.75\%$ $\mathrm{S_N2}$).
\item \textbf{$p\text{-}\ce{NO2}$:} $k_1 = 2.0 \times 10^{-6} \cdot 10^{(-4.20)(0.79)} \approx 9.6 \times 10^{-10}\;\mathrm{s^{-1}}$ (negligible); $k_2 = 3.0 \times 10^{-5} \cdot 10^{(0.65)(0.78)} = 9.64 \times 10^{-5}\;\mathrm{s^{-1}}$ ($>99.99\%$ $\mathrm{S_N2}$).
\end{itemize}
\item Equating $k_1^\circ 10^{\rho_1^+ \sigma^*} = k_2^\circ 10^{\rho_2 \sigma^*}$:
\begin{equation}
(\rho_1^+ - \rho_2)\sigma^* = \log_{10}\left(\dfrac{k_2^\circ}{k_1^\circ}\right) \implies (-4.20 - 0.65)\sigma^* = \log_{10}(15) = 1.176 \implies \sigma^* = -0.242.
\end{equation}
Because $k_{\mathrm{obs}} = k_1 + k_2$ is governed by the **faster** parallel pathway ($\max(k_1, k_2)$), the slope shifts from $-4.20$ (left) to $+0.65$ (right), producing a **concave-up (V-shaped)** curve. In contrast, a sequential two-step reaction with rate constant $\dfrac{k_a k_b}{k_{-a} + k_b}$ is governed by the **slower** step, yielding a **concave-down** plot.
\end{enumerate}
\end{solution}

\begin{problem}[Exner Statistical Test for Enthalpy–Entropy Compensation]
Across a series of substituted esters, an investigator observes an apparent linear correlation $\Delta H^\ddagger = \Delta H_0^\ddagger + \beta\,\Delta S^\ddagger$ with slope $\beta = 310\;\mathrm{K}$ while all rate measurements were taken between $T_{\min} = 290\;\mathrm{K}$ and $T_{\max} = 320\;\mathrm{K}$ (harmonic mean $T_{\mathrm{hm}} = 304\;\mathrm{K}$). Explain why $\Delta H^\ddagger$ vs. $\Delta S^\ddagger$ plots generate spurious correlations near $T_{\mathrm{hm}}$, and write the statistically valid Exner criterion using $\ln k(T_2)$ vs. $\ln k(T_1)$.
\end{problem}

\begin{solution}
Because $\Delta H^\ddagger$ and $\Delta S^\ddagger$ are both extracted from the slope and intercept of the *same* Eyring regression $\ln(k/T)$ vs. $1/T$, random experimental error $\delta(\Delta H^\ddagger)$ induces a strongly correlated error $\delta(\Delta S^\ddagger) \approx \dfrac{\delta(\Delta H^\ddagger)}{T_{\mathrm{hm}}}$, creating a mathematical artifact line of slope $\beta \approx T_{\mathrm{hm}}$ even when true $\Delta G^\ddagger$ varies randomly!

To bypass shared-error covariance, Exner replaces $\Delta H^\ddagger$ vs. $\Delta S^\ddagger$ with a direct linear regression of **independently measured** rate constants at two well-separated temperatures $T_2 > T_1$:
\begin{equation}
\ln k_i(T_2) = a + b \ln k_i(T_1), \qquad b_{\mathrm{iso}} = \dfrac{T_1(T_2 - \beta)}{T_2(T_1 - \beta)}.
\end{equation}
A true chemical isokinetic temperature $\beta$ is established only if the confidence interval of $b$ excludes both $b = 1$ (isoentropic) and $b = \dfrac{T_1}{T_2}$ (isoenthalpic, $\beta = \infty$).
\end{solution}`,
    tags: ['Hammett LFER', 'Physical Organic', 'Isokinetic'],
    status: 'published',
    createdAt: '2026-12-19T03:00:00.000Z',
    updatedAt: '2026-12-19T03:00:00.000Z',
  },
  {
    id: 'ps-029-nonadiabatic-conical-intersection-berry',
    setCode: 'PS-029',
    title: r`Born–Oppenheimer Derivative Coupling, Conical Intersections & Berry Phase`,
    date: '2026-12-20',
    discipline: 'Physical & Quantum',
    difficulty: 'Research',
    sourceNote: 'Theoretical Chemistry · Non-Adiabatic Dynamics',
    summary: r`Constructing the $2 \times 2$ diabatic-to-adiabatic mixing angle near a conical intersection, deriving the Hellmann–Feynman derivative coupling vector $\mathbf{d}_{12}(\mathbf{R})$, and proving the topological $\pi$ Berry phase sign flip.`,
    bodyTex: r`\section{Breakdown of the Born–Oppenheimer Approximation}

In a two-state diabatic electronic basis $\{|\phi_1\rangle, |\phi_2\rangle\}$ near an avoided crossing or conical intersection parameterized by nuclear coordinates $\mathbf{R} = (x, y)$, the electronic Hamiltonian takes the linear vibronic coupling form
\begin{equation}
\mathbf{H}^{\mathrm{dia}}(x, y) = \begin{pmatrix} \kappa x & \lambda y \\ \lambda y & -\kappa x \end{pmatrix}.
\end{equation}

\begin{problem}[Adiabatic Surfaces, Derivative Coupling Singularity & Geometric Phase]
Diagonalize $\mathbf{H}^{\mathrm{dia}}(x, y)$ in polar coordinates $X = \kappa x = \rho \cos\theta$, $Y = \lambda y = \rho \sin\theta$ ($\rho = \sqrt{\kappa^2 x^2 + \lambda^2 y^2}$):
\begin{enumerate}
\item Find the adiabatic potential energy surfaces $E_{\pm}(x, y)$ and prove that the branching-space gap $\Delta E = E_+ - E_-$ vanishes strictly at the seam origin $(x, y) = (0, 0)$ (forming a double-cone topology).
\item Express the lower adiabatic eigenstate $|\psi_-(\theta)\rangle$ in terms of the mixing angle $\alpha(\theta)$ and compute the non-adiabatic derivative coupling $\mathbf{d}_{-+}(\mathbf{R}) = \langle \psi_- | \nabla_{\mathbf{R}} \psi_+ \rangle$ cleanly via the Hellmann–Feynman identity
\begin{equation}
\mathbf{d}_{-+}(\mathbf{R}) = \dfrac{\langle \psi_- | \nabla_{\mathbf{R}} \hat{H}_e | \psi_+ \rangle}{E_+(\mathbf{R}) - E_-(\mathbf{R})}.
\end{equation}
\item Transport $|\psi_-(\theta)\rangle$ continuously along a closed loop $\theta : 0 \to 2\pi$ encircling the conical intersection and verify the topological Berry phase sign flip $|\psi_-(2\pi)\rangle = -|\psi_-(0)\rangle$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Solving $\det(\mathbf{H}^{\mathrm{dia}} - E\mathbf{I}) = E^2 - (\kappa^2 x^2 + \lambda^2 y^2) = 0$ yields the adiabatic double cone:
\begin{equation}
E_{\pm}(x, y) = \pm\sqrt{\kappa^2 x^2 + \lambda^2 y^2} = \pm \rho, \qquad \Delta E = 2\rho.
\end{equation}
Both $X = \kappa x = 0$ and $Y = \lambda y = 0$ must vanish simultaneously for degeneracy ($N_{\mathrm{int}} - 2$ seam dimension in polyatomics).
\item Writing $\mathbf{H}^{\mathrm{dia}} = \rho \begin{pmatrix} \cos\theta & \sin\theta \\ \sin\theta & -\cos\theta \end{pmatrix}$, its normalized eigenvectors are:
\begin{equation}
|\psi_+(\theta)\rangle = \cos\left(\dfrac{\theta}{2}\right)|\phi_1\rangle + \sin\left(\dfrac{\theta}{2}\right)|\phi_2\rangle, \qquad |\psi_-(\theta)\rangle = -\sin\left(\dfrac{\theta}{2}\right)|\phi_1\rangle + \cos\left(\dfrac{\theta}{2}\right)|\phi_2\rangle.
\end{equation}
Indeed, $\mathbf{H}^{\mathrm{dia}} |\psi_-\rangle = \rho\bigl[\left(-\sin\dfrac{\theta}{2}\cos\theta + \cos\dfrac{\theta}{2}\sin\theta\right)|\phi_1\rangle - \left(\sin\dfrac{\theta}{2}\sin\theta + \cos\dfrac{\theta}{2}\cos\theta\right)|\phi_2\rangle\bigr] = \rho\sin\dfrac{\theta}{2}|\phi_1\rangle - \rho\cos\dfrac{\theta}{2}|\phi_2\rangle = -\rho|\psi_-\rangle$.

Differentiating with respect to $\theta$ directly (ignoring negligible diabatic basis derivative):
\begin{equation}
\langle \psi_- | \partial_\theta \psi_+ \rangle = \left(-\sin\dfrac{\theta}{2}, \cos\dfrac{\theta}{2}\right) \cdot \left(-\dfrac{1}{2}\sin\dfrac{\theta}{2}, \dfrac{1}{2}\cos\dfrac{\theta}{2}\right) = \dfrac{1}{2}\left(\sin^2\dfrac{\theta}{2} + \cos^2\dfrac{\theta}{2}\right) = \dfrac{1}{2}.
\end{equation}
In Cartesian branching coordinates $(x, y)$ with $\tan\theta = \dfrac{\lambda y}{\kappa x}$, the gradient is $\nabla_{(x, y)} \theta = \left(-\dfrac{\kappa\lambda y}{\rho^2}, \dfrac{\kappa\lambda x}{\rho^2}\right)$, so
\begin{equation}
\mathbf{d}_{-+}(x, y) = \dfrac{1}{2\rho^2}\begin{pmatrix} -\kappa\lambda y \\ \kappa\lambda x \end{pmatrix},
\end{equation}
diverging as $\dfrac{1}{\rho}$ at the conical intersection!
\item As $\theta$ advances by $2\pi$ around the closed loop, the half-angle $\dfrac{\theta}{2}$ advances by $\pi$:
\begin{equation}
|\psi_-(2\pi)\rangle = -\sin\left(\dfrac{\theta}{2} + \pi\right)|\phi_1\rangle + \cos\left(\dfrac{\theta}{2} + \pi\right)|\phi_2\rangle = -|\psi_-(0)\rangle.
\end{equation}
This geometric phase factor $e^{i\pi} = -1$ (Longuet-Higgins / Berry phase) forces the coupled nuclear wavefunction $\chi_-(\mathbf{R})$ on the lower surface to also be double-valued (changing sign around the loop) so that the total vibronic wavefunction $\Psi_{\mathrm{tot}} = \chi_- \psi_-$ remains single-valued!
\end{enumerate}
\end{solution}`,
    tags: ['Conical Intersection', 'Berry Phase', 'Quantum Dynamics'],
    status: 'published',
    createdAt: '2026-12-20T03:00:00.000Z',
    updatedAt: '2026-12-20T03:00:00.000Z',
  },
  {
    id: 'ps-030-sabatier-volcano-degree-rate-control',
    setCode: 'PS-030',
    title: r`Bell–Evans–Polanyi Catalysis Scaling, Sabatier Volcano & Degree of Rate Control`,
    date: '2026-12-21',
    discipline: 'Organic & Inorganic',
    difficulty: 'Research',
    sourceNote: 'Heterogeneous & Homogeneous Catalysis · Microkinetic Scaling',
    summary: r`Deriving the asymmetric Sabatier volcano peak from Brønsted–Evans–Polanyi scaling relations and proving Campbell's summation theorem $\sum_i X_{\mathrm{RC},i} = 1$ for microkinetic degree of rate control.`,
    bodyTex: r`\section{Microkinetic Scaling Relations & Sabatier Optimality}

Consider a two-step catalytic cycle on surface sites $*$ converting reactant $\ce{A(g) -> B(g)}$ via a single adsorbed intermediate $\ce{A^*}$:
\begin{align}
\text{Step 1 (Adsorption):} \quad &\ce{A(g) + * <=>[k_1][k_{-1}] A^*} \\
\text{Step 2 (Surface Reaction/Desorption):} \quad &\ce{A^* <=>[k_2][k_{-2}] B(g) + *}
\end{align}
Let $\Delta G_{\mathrm{ads}}$ denote the binding free energy of $\ce{A^*}$ (more negative = stronger binding) and assume overall exergonic reaction free energy $\Delta G_{\mathrm{rxn}} < 0$ (far from equilibrium, so $k_{-2} \approx 0$).

\begin{problem}[Exact Volcano Curve & Optimal Sabatier Binding Energy]
Assume Brønsted–Evans–Polanyi (BEP) linear scaling with symmetry factor $\alpha \in (0, 1)$ for both steps:
\begin{align}
G^\ddagger_1 &= \Delta G_{\mathrm{ads}, 0}^\ddagger + \alpha_1\,\Delta G_{\mathrm{ads}} \qquad (\text{adsorption barrier}), \\
\Delta G^\ddagger_2 &= \Delta G^\ddagger_{2,0} - \alpha_2\,\Delta G_{\mathrm{ads}} \qquad (\text{surface reaction/desorption barrier}).
\end{align}
Writing $\theta_* = \dfrac{1}{1 + K_1 P_{\mathrm{A}}}$ and quasi-equilibrium adsorption $K_1 = \exp(-\Delta G_{\mathrm{ads}} / RT)$ (or full steady-state $\theta_{\mathrm{A^*}}$):
\begin{enumerate}
\item Derive the steady-state turnover frequency $\mathrm{TOF} = k_2 \theta_{\mathrm{A^*}}$ as a function of $\Delta G_{\mathrm{ads}}$ when $k_1 P_{\mathrm{A}} = \nu_1 e^{-\Delta G^\ddagger_1 / RT}$, $k_{-1} = \nu_1 e^{-(\Delta G^\ddagger_1 - \Delta G_{\mathrm{ads}})/RT}$, and $k_2 = \nu_2 e^{-\Delta G^\ddagger_2 / RT}$ (taking $P_{\mathrm{A}} = 1\;\mathrm{bar}$ and $\nu_1 = \nu_2 = \nu$).
\item Show that the volcano maximum occurs at $\Delta G_{\mathrm{ads}}^{\mathrm{opt}}$ where adsorption and desorption branches balance, and evaluate the slope of $\ln(\mathrm{TOF})$ vs. $\Delta G_{\mathrm{ads}}$ on both the weak-binding ($\theta_{\mathrm{A^*}} \ll 1$) and strong-binding ($\theta_{\mathrm{A^*}} \to 1$) flanks.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Solving the steady-state site balance $k_1 P_{\mathrm{A}} \theta_* = (k_{-1} + k_2)\theta_{\mathrm{A^*}}$ with $\theta_* + \theta_{\mathrm{A^*}} = 1$ gives
\begin{equation}
\theta_{\mathrm{A^*}} = \dfrac{k_1 P_{\mathrm{A}}}{k_1 P_{\mathrm{A}} + k_{-1} + k_2} \implies \mathrm{TOF} = \dfrac{k_1 P_{\mathrm{A}} k_2}{k_1 P_{\mathrm{A}} + k_{-1} + k_2}.
\end{equation}
Inverting gives the classic electrical-resistor decomposition:
\begin{equation}
\dfrac{1}{\mathrm{TOF}} = \dfrac{1}{k_1 P_{\mathrm{A}}} + \dfrac{1 + K_1 P_{\mathrm{A}}}{K_1 P_{\mathrm{A}} k_2} = \dfrac{1}{k_1 P_{\mathrm{A}}} + \dfrac{1}{K_1 P_{\mathrm{A}} k_2} + \dfrac{1}{k_2}.
\end{equation}
\item Examining the two asymptotic limits as $\Delta G_{\mathrm{ads}}$ varies:
\begin{itemize}
\item \textbf{Weak-binding flank ($\Delta G_{\mathrm{ads}} \gg 0$, $\theta_{\mathrm{A^*}} \ll 1$):} Assuming quasi-equilibrated adsorption ($k_{-1} \gg k_2$), $\mathrm{TOF} \approx K_1 P_{\mathrm{A}} k_2 = \nu \exp\left(-\dfrac{\Delta G^\ddagger_{2,0} + (1 - \alpha_2)\Delta G_{\mathrm{ads}}}{RT}\right)$, so
\begin{equation}
\dfrac{\partial (RT \ln\mathrm{TOF})}{\partial (\Delta G_{\mathrm{ads}})} = -(1 - \alpha_2) < 0 \quad (\text{stronger binding accelerates turnover}).
\end{equation}
(If instead adsorption is irreversible and rate-limiting, the slope is $-\alpha_1 < 0$.)
\item \textbf{Strong-binding flank ($\Delta G_{\mathrm{ads}} \ll 0$, $\theta_{\mathrm{A^*}} \to 1$):} The surface is poisoned by $\ce{A^*}$, so $\mathrm{TOF} \approx k_2 = \nu \exp\left(-\dfrac{\Delta G^\ddagger_{2,0} - \alpha_2 \Delta G_{\mathrm{ads}}}{RT}\right)$, giving positive slope
\begin{equation}
\dfrac{\partial (RT \ln\mathrm{TOF})}{\partial (\Delta G_{\mathrm{ads}})} = +\alpha_2 > 0 \quad (\text{stronger binding hurts!}).
\end{equation}
\end{itemize}
Maximizing $\mathrm{TOF} = \dfrac{K_1 P_{\mathrm{A}} k_2}{1 + K_1 P_{\mathrm{A}}} = \dfrac{\nu e^{-\Delta G^\ddagger_{2,0}/RT}}{e^{(1-\alpha_2)\Delta G_{\mathrm{ads}}/RT} + e^{-\alpha_2 \Delta G_{\mathrm{ads}}/RT}}$ with respect to $\Delta G_{\mathrm{ads}}$ locates the exact **Sabatier volcano peak** at
\begin{equation}
\Delta G_{\mathrm{ads}}^{\mathrm{opt}} = RT\ln\!\left(\dfrac{\alpha_2}{1 - \alpha_2}\right), \qquad \theta_{\mathrm{A^*}}^{\mathrm{opt}} = 1 - \alpha_2,
\end{equation}
which equals thermoneutral binding ($\Delta G_{\mathrm{ads}}^{\mathrm{opt}} = 0$, $\theta_{\mathrm{A^*}}^{\mathrm{opt}} = \dfrac{1}{2}$) when $\alpha_2 = \dfrac{1}{2}$.
\end{enumerate}
\end{solution}

\begin{problem}[Campbell's Degree of Rate Control Summation Theorem]
For any catalytic network, Campbell defines the Degree of Rate Control of transition state $i$ as
\begin{equation}
X_{\mathrm{RC}, i} = \dfrac{k_i}{r}\left(\dfrac{\partial r}{\partial k_i}\right)_{K_i,\,k_{j \neq i}} = -\left(\dfrac{\partial \ln r}{\partial (G_i^\ddagger / RT)}\right)_{G_{j \neq i}},
\end{equation}
holding all equilibrium constants $K_i$ and other barrier heights fixed. Using Euler's homogeneous function theorem (scaling every elementary forward and reverse rate constant identically by $\lambda$, $k_i \to \lambda k_i$ and $k_{-i} \to \lambda k_{-i}$), prove that $\sum_i X_{\mathrm{RC}, i} = 1$, and evaluate $X_{\mathrm{RC}, 1}$ and $X_{\mathrm{RC}, 2}$ explicitly at the Sabatier volcano peak above.
\end{problem}

\begin{solution}
Multiplying every transition-state rate constant ($k_i$ and $k_{-i}$ simultaneously, preserving every equilibrium constant $K_i = k_i / k_{-i}$ and hence every steady-state surface coverage $\theta_m$) by a dimensionless factor $\lambda > 0$ multiplies the net turnover rate $r$ identically by $\lambda$:
\begin{equation}
r(\lambda k_1, \lambda k_{-1}, \dots, \lambda k_M, \lambda k_{-M}) = \lambda\,r(k_1, k_{-1}, \dots, k_M, k_{-M}).
\end{equation}
Differentiating both sides with respect to $\lambda$ at $\lambda = 1$ via the chain rule (noting that varying step $i$'s barrier $G_i^\ddagger$ scales both $k_i$ and $k_{-i}$ together at fixed $K_i$) gives:
\begin{equation}
\sum_{i=1}^{M} \dfrac{k_i}{r}\left(\dfrac{\partial r}{\partial k_i}\right)_{K_i,\,k_{j\neq i}} = \sum_{i=1}^{M} X_{\mathrm{RC}, i} = 1.
\end{equation}
For the two-step Sabatier cycle $\mathrm{TOF} = \left(\dfrac{1}{k_1 P_{\mathrm{A}}} + \dfrac{1}{K_1 P_{\mathrm{A}} k_2} + \dfrac{1}{k_2}\right)^{-1}$:
\begin{align}
X_{\mathrm{RC}, 1} &= \dfrac{\mathrm{TOF}}{k_1 P_{\mathrm{A}}}, \\
X_{\mathrm{RC}, 2} &= \mathrm{TOF}\left(\dfrac{1}{K_1 P_{\mathrm{A}} k_2} + \dfrac{1}{k_2}\right) = 1 - X_{\mathrm{RC}, 1}.
\end{align}
At the quasi-equilibrated volcano peak ($k_{-1} \gg k_2$, $K_1 P_{\mathrm{A}} = 1 \implies \theta_{\mathrm{A^*}} = \dfrac{1}{2}$ for $\alpha_2 = \dfrac{1}{2}$), $X_{\mathrm{RC}, 1} \approx 0$ and $X_{\mathrm{RC}, 2} \approx 1$, whereas in the irreversible-adsorption limit ($k_{-1} \ll k_2$) with matched barriers ($k_1 P_{\mathrm{A}} = k_2$), rate control splits evenly ($X_{\mathrm{RC}, 1} = X_{\mathrm{RC}, 2} = 0.5$).
\end{solution}`,
    tags: ['Catalysis', 'Sabatier Volcano', 'Microkinetics'],
    status: 'published',
    createdAt: '2026-12-21T03:00:00.000Z',
    updatedAt: '2026-12-21T03:00:00.000Z',
  },
  // =========================================================================
  // MÖBIUS AROMATICITY & RELATIVISTIC FERMIONS (PS-031 to PS-032)
  // =========================================================================
  {
    id: 'ps-031-mobius-aromaticity-heilbronner-topology',
    setCode: 'PS-031',
    title: r`Möbius Aromaticity: Heilbronner Twist Topology, Antiperiodic Secular Spectrum & Pericyclic Selection`,
    date: '2026-12-22',
    discipline: 'Organic & Inorganic',
    difficulty: 'Research',
    sourceNote: 'Physical Organic & Quantum Topology · Heilbronner (1964) / Zimmerman (1966)',
    summary: r`Deriving the Möbius Hückel-MO spectrum $E_j = \alpha + 2\beta\cos\bigl(\dfrac{(2j+1)\pi}{N}\bigr)$ under antiperiodic boundary conditions, proving the $4n$ closed-shell aromaticity rule, Heilbronner's overlap-attenuation identity, and conrotatory $4n\pi$ electrocyclization selection.`,
    bodyTex: r`\section{Topological Phase Inversion in Conjugated $\pi$-Rings}

In 1964, Edgar Heilbronner proposed that a cyclic conjugated polyene of $N$ $sp^2$-hybridized carbons twisted continuously by one half-twist ($\pi\;\mathrm{rad}$) along its perimeter forms a non-orientable Möbius strip of $2p$ orbitals. Unlike an untwisted Hückel cylinder, traversing the loop once reverses the sign of the $p$-orbital basis at the closing seam.

\chemdiagram[Hückel ($0$ half-twists, vertex-down Frost polygon, $4n+2$ closed shell) vs. Heilbronner Möbius ($1$ half-twist, edge-down Frost polygon, $4n$ closed shell).]{ps031-mobius-topology-diagram}

\begin{problem}[Antiperiodic Secular Equation & Zimmerman's $4n$ Frost Circle]
Consider a monocyclic $\pi$-network of $N \ge 4$ sites ($m = 0, 1, \dots, N-1$) with uniform Coulomb integral $\alpha$ and resonance integral $\beta < 0$ between adjacent sites $m$ and $m+1$, except across the topological seam $(N-1, 0)$ where phase inversion imposes $H_{N-1, 0} = H_{0, N-1} = -\beta$:
\begin{enumerate}
\item Using the Bloch ansatz $c_m = e^{i k m}$ subject to the antiperiodic boundary condition $c_{m+N} = -c_m$, derive the exact Möbius MO eigenvalues $E_j^{\mathrm{M}}$ ($j = 0, 1, \dots, N-1$) and show why the ground bonding level is doubly degenerate (unlike Hückel's non-degenerate lowest level).
\item Formulate Zimmerman's inscribed-polygon geometric rule (circle of radius $2|\beta|$ centered at $\alpha$) and prove that closed-shell aromaticity occurs strictly for $4n$ $\pi$-electrons, whereas $4n+2$ yields an open-shell diradical.
\item Suppose the $\pi$ twist is instead distributed uniformly across every bond so that adjacent orbitals tilt by $\phi = \dfrac{\pi}{N}$, attenuating each resonance integral to $\beta_{\mathrm{eff}} = \beta \cos\!\left(\dfrac{\pi}{N}\right)$. For $N = 4n$ electrons, evaluate the total $\pi$-energy $E_\pi^{\mathrm{M, twist}}$ using exact trigonometric summation and compare it with planar Hückel $[4n]$annulene ($E_\pi^{\mathrm{H}} = 4n\alpha + 4\beta \cot\!\left(\dfrac{\pi}{N}\right)$).
\end{enumerate}
\end{problem}

\begin{hint}
Write the site-$0$ secular equation carefully: $(\alpha - E)c_0 + \beta c_1 - \beta c_{N-1} = 0$, and notice that defining $c_{-1} := -c_{N-1}$ makes every site equation identical: $(\alpha - E)c_m + \beta(c_{m-1} + c_{m+1}) = 0$. For part (3), sum the geometric progression $\sum_{j=0}^{2n-1} e^{i(2j+1)\pi/N}$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item With $c_{m+N} = -c_m$, the interior equations ($1 \le m \le N-2$) and both seam equations ($m = 0$ and $m = N-1$) collapse into the single translation-invariant difference equation
\begin{equation}
\alpha c_m + \beta(c_{m-1} + c_{m+1}) = E c_m.
\end{equation}
Substituting $c_m = e^{i k m}$ yields $E = \alpha + 2\beta \cos k$. Enforcing antiperiodicity $c_{m+N} = e^{ikN}c_m = -c_m$ requires
\begin{equation}
e^{i k N} = -1 = e^{i(2j+1)\pi} \implies k_j = \dfrac{(2j + 1)\pi}{N}, \qquad j = 0, 1, \dots, N-1.
\end{equation}
The Möbius molecular orbital energies are therefore
\begin{equation}
E_j^{\mathrm{M}} = \alpha + 2\beta \cos\!\left(\dfrac{(2j + 1)\pi}{N}\right), \qquad j = 0, 1, \dots, N-1.
\end{equation}
Because $\cos\!\left(\dfrac{(2j+1)\pi}{N}\right) = \cos\!\left(\dfrac{(2(N - 1 - j) + 1)\pi}{N}\right)$, the $j = 0$ and $j = N-1$ states share the exact lowest energy $\alpha + 2\beta \cos\!\left(\dfrac{\pi}{N}\right) < \alpha$ (since $\beta < 0$), forming a doubly degenerate HOMO-like bonding pair capable of holding **4 electrons**, and every subsequent bonding level likewise pairs up ($j$ with $N-1-j$).
\item Placing a regular $N$-gon inside a circle of radius $2|\beta|$ centered at $\alpha$ such that a **horizontal edge** lies flat at the bottom positions the vertices symmetrically at angles $\theta_j = \dfrac{(2j+1)\pi}{N}$ ($j = 0, 1, \dots, N-1$) measured from the lowest point ($\alpha - 2|\beta| = \alpha + 2\beta$). Vertical projection yields
\begin{equation}
E_j^{\mathrm{M}} = \alpha + 2\beta \cos\!\left(\dfrac{(2j+1)\pi}{N}\right),
\end{equation}
where the bottom horizontal edge spans $\pm \dfrac{\pi}{N}$. Because every bonding level below $\alpha$ is doubly degenerate ($4$ electrons per vertex pair), filling all bonding shells requires $4n$ $\pi$-electrons ($4, 8, 12, \dots$), giving a **closed-shell** aromatic ground state, whereas $4n+2$ leaves a degenerate pair half-filled (triplet/antiaromatic).
\item For $N = 4n$ $\pi$-electrons, the lowest $2n$ orbitals correspond to $j \in \{0, 1, \dots, n-1\}$ together with their degenerate partners $j' \in \{4n-1, 4n-2, \dots, 3n\}$, each doubly occupied. Using the unweighted antiperiodic eigenvalues,
\begin{equation}
E_\pi^{\mathrm{M, top}} = 4n\alpha + 4\beta \sum_{j=0}^{n-1} 2\cos\!\left(\dfrac{(2j+1)\pi}{4n}\right) = 4n\alpha + 8\beta\,\mathrm{Re}\!\left(\sum_{j=0}^{n-1} e^{i(2j+1)\pi / (4n)}\right).
\end{equation}
Evaluating the geometric progression with ratio $r = e^{i\pi/(2n)}$:
\begin{equation}
\sum_{j=0}^{n-1} e^{i(2j+1)\pi / (4n)} = e^{i\pi/(4n)}\dfrac{1 - e^{i\pi/2}}{1 - e^{i\pi/(2n)}} = \dfrac{1 - i}{e^{-i\pi/(4n)} - e^{i\pi/(4n)}} = \dfrac{1 - i}{-2i\sin\!\left(\dfrac{\pi}{4n}\right)} = \dfrac{1 + i}{2\sin\!\left(\dfrac{\pi}{4n}\right)},
\end{equation}
whose real part is $\dfrac{1}{2\sin(\pi/4n)} = \dfrac{1}{2\sin(\pi/N)}$. Substituting this into $E_\pi^{\mathrm{M, top}}$ gives
\begin{equation}
E_\pi^{\mathrm{M, top}} = 4n\alpha + \dfrac{4\beta}{\sin\!\left(\dfrac{\pi}{N}\right)} = 4n\alpha + 4\beta \csc\!\left(\dfrac{\pi}{N}\right).
\end{equation}
Now include Heilbronner's uniform twist attenuation $\beta_{\mathrm{eff}} = \beta \cos\!\left(\dfrac{\pi}{N}\right)$:
\begin{equation}
E_\pi^{\mathrm{M, twist}} = 4n\alpha + 4\beta \cos\!\left(\dfrac{\pi}{N}\right)\csc\!\left(\dfrac{\pi}{N}\right) = 4n\alpha + 4\beta \cot\!\left(\dfrac{\pi}{N}\right) = E_\pi^{\mathrm{H}}!
\end{equation}
Remarkably, uniform-twist Möbius $[4n]$annulene has the **exact same total Hückel $\pi$-energy** as planar Hückel $[4n]$annulene, yet replaces a zero-gap triplet diradical with a **closed-shell** singlet possessing a wide HOMO–LUMO gap $\Delta E = 4|\beta|\cos\!\left(\dfrac{\pi}{N}\right)\cos\!\left(\dfrac{(2n-1)\pi}{4n}\right) = 4|\beta|\cos\!\left(\dfrac{\pi}{N}\right)\sin\!\left(\dfrac{\pi}{N}\right) = 2|\beta|\sin\!\left(\dfrac{2\pi}{N}\right)$! For small rings ($N = 4, 8$), $\sigma$-framework torsion overwhelms this gap, whereas for larger rings ($N \ge 16$, as realized in Herges' $[16]$annulene) or localized transition states, Möbius aromaticity wins cleanly.
\end{enumerate}
\end{solution}

\begin{problem}[Zimmerman–Dewar Aromatic Transition States & Pericyclic Selection]
Using the Hückel vs. Möbius phase-inversion criterion (count the number of out-of-phase nodal overlaps around the cyclic array of interacting orbitals at the transition state):
\begin{enumerate}
\item Explain why thermal $6\pi$ electrocyclization of $(2E,4Z,6E)$-octatriene proceeds strictly **disrotatorily**, whereas thermal $8\pi$ electrocyclization of $(2E,4Z,6Z,8E)$-decatetraene proceeds strictly **conrotatorily**, and predict the stereochemical inversion under photochemical excitation ($S_1$).
\item A neutral cyclic polyene $[16]$annulene can adopt either a planar Hückel conformation or a figure-eight / single-twist Möbius conformation. Determine which topology is electronically aromatic for the $16\pi$ neutral state vs. its $14\pi$ dication $[16]\text{annulene}^{2+}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item At the electrocyclic ring closure, the terminal $p$-lobes rotate into $\sigma$-bonding overlap:
\begin{itemize}
\item **Disrotatory closure** rotates opposite termini in opposite directions, bringing in-phase lobes together across the forming bond ($0$ phase inversions $\implies$ **Hückel transition state**). A Hückel TS is aromatic (thermally allowed) for $4n + 2$ electrons ($6\pi$), and antiaromatic (forbidden thermally, allowed photochemically) for $4n$ electrons ($8\pi$).
\item **Conrotatory closure** rotates both termini in the same sense, inverting one terminal lobe relative to the other across the newly formed $\sigma$-bond ($1$ phase inversion $\implies$ **Möbius transition state**). A Möbius TS is aromatic (thermally allowed) for $4n$ electrons ($8\pi$), and thermally forbidden for $4n + 2$ ($6\pi$).
\item Under **photochemical ($S_1$) excitation**, promotion of one electron across the HOMO–LUMO gap reverses the aromaticity preference (Baird/Evans–Dewar rule: excited-state aromaticity holds for $4n$ Hückel and $4n+2$ Möbius), flipping $6\pi$ to conrotatory and $8\pi$ to disrotatory.
\end{itemize}
\item For neutral $[16]$annulene ($16 = 4 \times 4$ $\pi$-electrons, a $4n$ count), the **Möbius** ($1$-half-twist) topology is electronically aromatic (closed shell), whereas the planar Hückel topology is antiaromatic. Oxidizing to the $14\pi$ dication ($14 = 4 \times 3 + 2$, a $4n + 2$ count) reverses the preference: the **Hückel** ($0$-twist or $2$-twist) topology becomes aromatic while the Möbius conformation becomes antiaromatic.
\end{enumerate}
\end{solution}`,
    tags: ['Möbius Aromaticity', 'Hückel MO', 'Pericyclic Rules'],
    status: 'published',
    createdAt: '2026-12-22T03:00:00.000Z',
    updatedAt: '2026-12-22T03:00:00.000Z',
  },
  {
    id: 'ps-032-dirac-weyl-majorana-fermions',
    setCode: 'PS-032',
    title: r`Dirac, Weyl & Majorana Fermions: Clifford Algebra, Chirality & Charge Conjugation`,
    date: '2026-12-23',
    discipline: 'Physics',
    difficulty: 'Research',
    sourceNote: 'Relativistic Quantum Field Theory & Topological Condensed Matter',
    summary: r`Decomposing the $(3+1)$D Dirac equation in the chiral Weyl representation into coupled left/right spinors, proving chirality–helicity locking for massless Weyl fermions, and deriving the Majorana reality condition $\psi = \psi^c$, $U(1)$ neutrality, and topological Majorana zero-mode algebra.`,
    bodyTex: r`\section{Clifford Spinors & The Three Fundamental Fermion Classes}

In $(3+1)$-dimensional Minkowski spacetime with metric $\eta_{\mu\nu} = \mathrm{diag}(+1, -1, -1, -1)$ and natural units $\hbar = c = 1$, a four-component Dirac field $\psi(x)$ obeys
\begin{equation}
\bigl(i\gamma^\mu \partial_\mu - m\bigr)\psi = 0, \qquad \{\gamma^\mu, \gamma^\nu\} = 2\eta^{\mu\nu}\mathbf{I}_4.
\end{equation}
Working in the **chiral (Weyl) representation** (with Pauli matrices $\sigma^1, \sigma^2, \sigma^3$):
\begin{equation}
\gamma^0 = \begin{pmatrix} 0 & \mathbf{I}_2 \\ \mathbf{I}_2 & 0 \end{pmatrix}, \qquad \gamma^j = \begin{pmatrix} 0 & \sigma^j \\ -\sigma^j & 0 \end{pmatrix}, \qquad \gamma^5 := i\gamma^0\gamma^1\gamma^2\gamma^3 = \begin{pmatrix} -\mathbf{I}_2 & 0 \\ 0 & +\mathbf{I}_2 \end{pmatrix}.
\end{equation}

\begin{problem}[From Dirac to Weyl: Chiral Decoupling & Helicity Locking]
Define the chiral projectors $P_L = \dfrac{1}{2}(\mathbf{I}_4 - \gamma^5)$ and $P_R = \dfrac{1}{2}(\mathbf{I}_4 + \gamma^5)$, splitting $\psi = \begin{pmatrix} \psi_L \\ \psi_R \end{pmatrix}$ into two-component left- and right-handed Weyl spinors, and define $\sigma^\mu := (\mathbf{I}_2, \boldsymbol{\sigma})$ and $\bar{\sigma}^\mu := (\mathbf{I}_2, -\boldsymbol{\sigma})$.
\begin{enumerate}
\item Verify $\{\gamma^5, \gamma^\mu\} = 0$ and $(\gamma^5)^2 = \mathbf{I}_4$, then substitute $\psi = (\psi_L, \psi_R)^T$ into the Dirac equation to obtain the coupled two-component equations
\begin{equation}
i\bar{\sigma}^\mu \partial_\mu \psi_L - m\psi_R = 0, \qquad i\sigma^\mu \partial_\mu \psi_R - m\psi_L = 0.
\end{equation}
\item Set $m = 0$ to obtain the decoupled **Weyl equations**. Using positive-energy plane waves $\psi_{L,R}(x) = u_{L,R}(\mathbf{p})e^{-i(E t - \mathbf{p}\cdot\mathbf{x})}$ ($E > 0$), prove that $E = |\mathbf{p}|$ and that a massless Weyl fermion's chirality coincides strictly with its **helicity** $h := \dfrac{\boldsymbol{\sigma}\cdot\mathbf{p}}{|\mathbf{p}|}$.
\item Explain physically why a Dirac mass $m\bar{\psi}\psi = m(\psi_L^\dagger \psi_R + \psi_R^\dagger \psi_L)$ couples the two chiralities, whereas in a condensed-matter Weyl semimetal a single $2 \times 2$ crossing $H(\mathbf{k}) = \pm v_F\,\boldsymbol{\sigma}\cdot(\mathbf{k} - \mathbf{k}_0)$ resists local gap opening unless two nodes of opposite Berry monopole charge $\mathcal{C} = \pm 1$ meet in momentum space.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Because $\gamma^5 = i\gamma^0\gamma^1\gamma^2\gamma^3$ is the product of four mutually anticommuting $\gamma$-matrices, commuting any $\gamma^\mu$ past $\gamma^5$ produces three sign flips and one self-commutation: $(-1)^3 = -1$, so $\{\gamma^5, \gamma^\mu\} = 0$. Moreover,
\begin{equation}
(\gamma^5)^2 = \begin{pmatrix} -\mathbf{I}_2 & 0 \\ 0 & +\mathbf{I}_2 \end{pmatrix}^2 = \mathbf{I}_4.
\end{equation}
Expanding the Dirac operator explicitly in $2 \times 2$ blocks:
\begin{equation}
i\gamma^\mu \partial_\mu - m\mathbf{I}_4 = \begin{pmatrix} -m\mathbf{I}_2 & i(\partial_0 + \boldsymbol{\sigma}\cdot\nabla) \\ i(\partial_0 - \boldsymbol{\sigma}\cdot\nabla) & -m\mathbf{I}_2 \end{pmatrix} = \begin{pmatrix} -m\mathbf{I}_2 & i\sigma^\mu \partial_\mu \\ i\bar{\sigma}^\mu \partial_\mu & -m\mathbf{I}_2 \end{pmatrix}.
\end{equation}
Multiplying against $\begin{pmatrix} \psi_L \\ \psi_R \end{pmatrix} = 0$ yields the two coupled equations:
\begin{equation}
i\bar{\sigma}^\mu \partial_\mu \psi_L - m\psi_R = 0, \qquad i\sigma^\mu \partial_\mu \psi_R - m\psi_L = 0.
\end{equation}
\item When $m = 0$, the two chiral sectors decouple completely into two independent 2-component **Weyl equations**: $i\bar{\sigma}^\mu\partial_\mu\psi_L = 0$ and $i\sigma^\mu\partial_\mu\psi_R = 0$. Substituting $\psi_{L,R}(x) = u_{L,R}(\mathbf{p})e^{-i(Et - \mathbf{p}\cdot\mathbf{x})}$ gives $\partial_0 \to -iE$ and $\nabla \to +i\mathbf{p}$, so $i\partial_0 \to E$ and $i\nabla \to -\mathbf{p}$:
\begin{equation}
(E + \boldsymbol{\sigma}\cdot\mathbf{p})u_L = 0, \qquad (E - \boldsymbol{\sigma}\cdot\mathbf{p})u_R = 0.
\end{equation}
Since $(\boldsymbol{\sigma}\cdot\mathbf{p})^2 = |\mathbf{p}|^2 \mathbf{I}_2$, multiplying by $(E \mp \boldsymbol{\sigma}\cdot\mathbf{p})$ forces $E^2 - |\mathbf{p}|^2 = 0$, so $E = |\mathbf{p}|$ for positive-energy particles. Dividing by $|\mathbf{p}| > 0$ gives
\begin{equation}
\dfrac{\boldsymbol{\sigma}\cdot\mathbf{p}}{|\mathbf{p}|} u_L = -u_L \quad (h = -1), \qquad \dfrac{\boldsymbol{\sigma}\cdot\mathbf{p}}{|\mathbf{p}|} u_R = +u_R \quad (h = +1).
\end{equation}
Thus left-handed ($P_L$) positive-energy Weyl fermions strictly have negative helicity ($h = -1$, spin antiparallel to $\mathbf{p}$), while right-handed ($P_R$) Weyl fermions have positive helicity ($h = +1$, spin parallel to $\mathbf{p}$).
\item A Lorentz-invariant Dirac mass $m(\psi_L^\dagger \psi_R + \psi_R^\dagger \psi_L)$ acts as a scattering vertex converting left-handed into right-handed states (since for $m > 0$, one can boost faster than the particle and flip its helicity!). In contrast, a single $2 \times 2$ Weyl Hamiltonian $H_\pm(\mathbf{q}) = \pm v_F\,\boldsymbol{\sigma}\cdot\mathbf{q}$ already exhausts all three Pauli matrices ($\sigma^x, \sigma^y, \sigma^z$) with no fourth anticommuting matrix available to open a gap; its Berry curvature $\mathbf{\Omega}(\mathbf{q}) = \pm \dfrac{\mathbf{q}}{2|\mathbf{q}|^3}$ carries quantized Chern flux $\mathcal{C} = \pm 1$, so it is topologically stable until annihilated by a node of opposite chirality $\mathcal{C} = \mp 1$.
\end{enumerate}
\end{solution}

\begin{problem}[Charge Conjugation, Majorana Condition & Zero-Mode Qubit Algebra]
In the Weyl representation above, define the charge-conjugated spinor $\psi^c := C\bar{\psi}^T$ with $C = i\gamma^2\gamma^0$ and $\bar{\psi} = \psi^\dagger \gamma^0$.
\begin{enumerate}
\item Verify explicitly that $\psi^c = i\gamma^2\psi^*$, prove the involution $(\psi^c)^c = +\psi$, and write $\psi^c$ in terms of $\psi_L^*$ and $\psi_R^*$.
\item Impose the **Majorana reality condition** $\psi = \psi^c$ to eliminate $\psi_R$ in favor of $\psi_L$, write the resulting massive 2-component **Majorana equation** for $\chi_L := \psi_L$, and prove why a Majorana particle must be strictly **electrically neutral** (zero $U(1)$ gauge charge).
\item Show briefly how a unitary rotation produces the **Majorana representation** $\{\tilde{\gamma}^\mu\}$ where every $\tilde{\gamma}^\mu$ is purely imaginary (so the Dirac operator $i\tilde{\gamma}^\mu \partial_\mu - m$ is purely real and admits real spinors $\tilde{\psi}^* = \tilde{\psi}$), and contrast this with a condensed-matter pair of Hermitian **Majorana zero modes** $\gamma_1, \gamma_2$ ($\gamma_j = \gamma_j^\dagger$, $\{\gamma_j, \gamma_k\} = 2\delta_{jk}$) forming one Dirac fermion $c = \dfrac{1}{2}(\gamma_1 + i\gamma_2)$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Since $\bar{\psi}^T = (\psi^\dagger \gamma^0)^T = (\gamma^0)^T \psi^* = \gamma^0 \psi^*$ (as $\gamma^0$ is real symmetric) and $(\gamma^0)^2 = \mathbf{I}_4$, we immediately obtain
\begin{equation}
\psi^c = (i\gamma^2\gamma^0)\gamma^0\psi^* = i\gamma^2\psi^*.
\end{equation}
Because $\sigma^2 = \begin{pmatrix} 0 & -i \\ i & 0 \end{pmatrix}$ is purely imaginary, $(\sigma^2)^* = -\sigma^2$ and $(\gamma^2)^* = -\gamma^2$. Using $(\gamma^2)^2 = -\mathbf{I}_4$:
\begin{equation}
(\psi^c)^c = i\gamma^2\bigl(i\gamma^2\psi^*\bigr)^* = i\gamma^2(-i)(\gamma^2)^*\psi = \gamma^2(-\gamma^2)\psi = -(\gamma^2)^2\psi = +\psi.
\end{equation}
In block form, using $\gamma^2 = \begin{pmatrix} 0 & \sigma^2 \\ -\sigma^2 & 0 \end{pmatrix}$:
\begin{equation}
\psi^c = \begin{pmatrix} 0 & i\sigma^2 \\ -i\sigma^2 & 0 \end{pmatrix} \begin{pmatrix} \psi_L^* \\ \psi_R^* \end{pmatrix} = \begin{pmatrix} i\sigma^2\psi_R^* \\ -i\sigma^2\psi_L^* \end{pmatrix}.
\end{equation}
\item Setting $\psi = \psi^c$ locks the right-handed component to the conjugate of the left-handed component:
\begin{equation}
\psi_R = -i\sigma^2 \psi_L^* \implies \psi_M = \begin{pmatrix} \chi_L \\ -i\sigma^2 \chi_L^* \end{pmatrix},
\end{equation}
cutting the independent complex degrees of freedom in half (from $4$ complex / $8$ real components for Dirac to $2$ complex / $4$ real components for Majorana). Substituting $\psi_R = -i\sigma^2 \chi_L^*$ into $i\bar{\sigma}^\mu\partial_\mu \psi_L - m\psi_R = 0$ yields the 2-component **Majorana equation**:
\begin{equation}
i\bar{\sigma}^\mu \partial_\mu \chi_L + i m \sigma^2 \chi_L^* = 0.
\end{equation}
Under a global or local $U(1)$ phase rotation $\chi_L \to e^{iq\alpha}\chi_L$, the kinetic term transforms by $e^{iq\alpha}$ whereas the mass term $\propto \chi_L^*$ transforms by $e^{-iq\alpha}$ (equivalently, the Lagrangian Majorana mass $-\dfrac{1}{2}m\bigl(\chi_L^T(i\sigma^2)\chi_L + \text{h.c.}\bigr)$ transforms by $e^{2iq\alpha}$). Invariance forces $q = 0$: a Majorana fermion is its own antiparticle and cannot carry any unbroken additive $U(1)$ charge such as electric charge!
\item Transforming to the **Majorana representation** via a unitary similarity rotation $\tilde{\gamma}^\mu = U\gamma^\mu U^\dagger$ yields a basis in which every Dirac matrix is purely imaginary ($(\tilde{\gamma}^\mu)^* = -\tilde{\gamma}^\mu$); an explicit choice is $\tilde{\gamma}^0 = \begin{pmatrix} 0 & \sigma^2 \\ \sigma^2 & 0 \end{pmatrix}$, $\tilde{\gamma}^1 = \begin{pmatrix} i\sigma^3 & 0 \\ 0 & i\sigma^3 \end{pmatrix}$, $\tilde{\gamma}^2 = \begin{pmatrix} 0 & -\sigma^2 \\ \sigma^2 & 0 \end{pmatrix}$, $\tilde{\gamma}^3 = \begin{pmatrix} -i\sigma^1 & 0 \\ 0 & -i\sigma^1 \end{pmatrix}$, which satisfies $\{\tilde{\gamma}^\mu, \tilde{\gamma}^\nu\} = 2\eta^{\mu\nu}\mathbf{I}_4$. Consequently, the operator $(i\tilde{\gamma}^\mu \partial_\mu - m)$ is **purely real**, so $\tilde{\psi}^c = \tilde{\psi}^* = \tilde{\psi}$ is solved directly by real 4-component Majorana wavefunctions.

In topological superconductors (Kitaev chain / $p$-wave vortices), zero-energy Bogoliubov quasiparticles satisfy self-conjugacy $\gamma_j = \gamma_j^\dagger$ and Clifford anticommutation $\{\gamma_j, \gamma_k\} = 2\delta_{jk}$ ($\gamma_j^2 = 1$). Two spatially separated Majorana zero modes $\gamma_1, \gamma_2$ combine into one ordinary complex fermion operator:
\begin{equation}
c = \dfrac{1}{2}(\gamma_1 + i\gamma_2), \qquad c^\dagger = \dfrac{1}{2}(\gamma_1 - i\gamma_2),
\end{equation}
which obeys $\{c, c^\dagger\} = 1$, $c^2 = 0$, and number operator $n = c^\dagger c = \dfrac{1}{2}(1 + i\gamma_1\gamma_2) \in \{0, 1\}$, encoding one topologically protected non-local qubit state.
\end{enumerate}
\end{solution}`,
    tags: ['Dirac Spinors', 'Weyl Fermions', 'Majorana Modes'],
    status: 'published',
    createdAt: '2026-12-23T03:00:00.000Z',
    updatedAt: '2026-12-23T03:00:00.000Z',
  },
];
