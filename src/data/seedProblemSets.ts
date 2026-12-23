import type { ProblemSetEntry } from '../types/problemSets.ts';

const r = String.raw;

export const SEED_PROBLEM_SETS: ProblemSetEntry[] = [
  {
    id: 'ps-001-ramanujan-nagell-vieta-descent',
    setCode: 'PS-001',
    title: r`Ramanujan–Nagell $2$-Adic Descent & Vieta Jumping on Quadratic Forms`,
    date: '2026-11-22',
    discipline: 'Advanced Mathematics',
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
Reducing modulo $7$ gives $\pm 2^{m-1} \equiv m \pmod{7}$. Because $2^3 \equiv 1 \pmod 7$, the congruence $2^{m-1} \equiv \pm m \pmod 7$ restricts candidates for each fixed sign $b_m = \pm 1$ into residue classes modulo $21$. Suppose two distinct solutions $m < m'$ share both their sign $b_m = b_{m'}$ and residue class modulo $21$; then $m' - m = 3 \cdot 7^l t$ with $l \ge 1$ and $7 \nmid t$. Since $v_7(2^3 - 1) = 1$, Lifting The Exponent gives $v_7(2^{m'-1} - 2^{m-1}) = v_7(2^{3\cdot 7^l t} - 1) = l + 1$. On the right-hand side of equation (3), every term with $k \ge 1$ satisfies $v_7\!\left(\bigl[\binom{m'}{2k+1} - \binom{m}{2k+1}\bigr](-7)^k\right) \ge l - v_7(2k+1) + k \ge l + 1$, whereas the $k = 0$ term is $m' - m = 3 \cdot 7^l t \not\equiv 0 \pmod{7^{l+1}}$, an immediate contradiction. Thus at most one solution exists per residue class modulo $21$ and sign choice; testing the finite candidates yields $m \in \{1, 2, 3, 5, 13\}$, corresponding to $(x, n) \in \{(1,3), (3,4), (5,5), (11,7), (181,15)\}$ (of which $(11,7)$ and $(181,15)$ have $n \ge 6$).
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
    discipline: 'Advanced Mathematics',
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
    discipline: 'Advanced Mathematics',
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

  {
    id: 'ps-004-crystal-field-spin-crossover',
    setCode: 'PS-004',
    title: r`Crystal Field Stabilization, Spin Crossover & Jahn–Teller Distortion`,
    date: '2026-11-25',
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
\dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4^-}]} &= \dfrac{K_{a2}^\circ}{a_{\ce{H+}}} \dfrac{\gamma_1}{\gamma_2}
= \dfrac{6.31 \times 10^{-8}}{1.00 \times 10^{-7}} \times \dfrac{0.782}{0.373} = 1.32, \\
\dfrac{[\ce{PO4^{3-}}]}{[\ce{HPO4^{2-}}]} &= \dfrac{K_{a3}^\circ}{a_{\ce{H+}}} \dfrac{\gamma_2}{\gamma_3}
= \dfrac{4.47 \times 10^{-13}}{1.00 \times 10^{-7}} \times \dfrac{0.373}{0.109} = 1.53 \times 10^{-5}.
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
    discipline: 'Advanced Chemistry',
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
\dfrac{\partial F}{\partial x} &= \dfrac{1}{\epsilon}\left[1 - 2x_* - \dfrac{2f q x_*}{(x_*+q)^2}\right] \approx \dfrac{1}{0.02}\bigl[1 - 0.0884 - 0.0434\bigr] \approx +43.4, \\
\dfrac{\partial F}{\partial z} &= -\dfrac{f}{\epsilon}\dfrac{x_* - q}{x_* + q} \approx -47.8, \\
\dfrac{\partial G}{\partial x} &= 1, \qquad \dfrac{\partial G}{\partial z} = -1.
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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

  {
    id: 'ps-011-quantum-stark-hellmann-feynman',
    setCode: 'PS-011',
    title: r`Degenerate Stark Perturbation Theory & Hellmann–Feynman Virial Scaling`,
    date: '2026-12-02',
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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

  {
    id: 'ps-016-pell-continued-fractions-reciprocity',
    setCode: 'PS-016',
    title: r`Negative Pell Equations, Periodic Continued Fractions & Binary Quadratic Primes`,
    date: '2026-12-07',
    discipline: 'Advanced Mathematics',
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
    discipline: 'Advanced Mathematics',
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
\measuredangle(M A_{14}, M A_{13}) &= \measuredangle(M A_{14}, M A_{12}) + \measuredangle(M A_{12}, M A_{13}) \\
&= \measuredangle(A_{24} A_{14}, A_{24} A_{12}) + \measuredangle(A_{23} A_{12}, A_{23} A_{13}) \\
&= \measuredangle(\ell_4, \ell_2) + \measuredangle(\ell_2, \ell_3) = \measuredangle(\ell_4, \ell_3) = \measuredangle(A_{34} A_{14}, A_{34} A_{13}),
\end{align}
so $M$ lies on $(A_{14} A_{13} A_{34})$; symmetrically, $\measuredangle(M A_{24}, M A_{23}) = \measuredangle(\ell_4, \ell_1) + \measuredangle(\ell_1, \ell_3) = \measuredangle(A_{34} A_{24}, A_{34} A_{23})$, placing $M$ on $(A_{24} A_{23} A_{34})$ as well. Equivalently, reflect $M$ across $\ell_1, \ell_2, \ell_3, \ell_4$ to obtain $M_1, M_2, M_3, M_4$. Since $M$ lies on the circumcircle of the triangle bounded by $(\ell_1, \ell_2, \ell_3)$, the projections of $M$ onto $\ell_1, \ell_2, \ell_3$ are collinear (Simson line), and scaling by $2$ from $M$ shows $M_1, M_2, M_3$ lie on the Steiner line of $\triangle_{123}$ passing through its orthocenter $H_4$. Similarly, $M$ lies on the circumcircle of $(\ell_1, \ell_2, \ell_4)$, so $M_1, M_2, M_4$ are collinear. Because $M_1 \neq M_2$, all four reflections $M_1, M_2, M_3, M_4$ lie on the same line $\mathcal{L}$.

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
    discipline: 'Advanced Mathematics',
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
    discipline: 'Advanced Mathematics',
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
    discipline: 'Advanced Mathematics',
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

  {
    id: 'ps-021-pourbaix-latimer-electrochemistry',
    setCode: 'PS-021',
    title: r`Pourbaix $E$–$\mathrm{pH}$ Phase Boundaries, Latimer Potentials & Disproportionation`,
    date: '2026-12-12',
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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

  {
    id: 'ps-026-conceptual-dft-fukui-hsab',
    setCode: 'PS-026',
    title: r`Conceptual DFT: Chemical Hardness, Electrophilicity $\omega$ & Condensed Fukui Regioselectivity`,
    date: '2026-12-17',
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Chemistry',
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
\begin{align}
|\psi_+(\theta)\rangle &= \cos\left(\dfrac{\theta}{2}\right)|\phi_1\rangle + \sin\left(\dfrac{\theta}{2}\right)|\phi_2\rangle, \\
|\psi_-(\theta)\rangle &= -\sin\left(\dfrac{\theta}{2}\right)|\phi_1\rangle + \cos\left(\dfrac{\theta}{2}\right)|\phi_2\rangle.
\end{align}
Indeed:
\begin{align*}
\mathbf{H}^{\mathrm{dia}} |\psi_-\rangle &= \rho\left[\left(-\sin\dfrac{\theta}{2}\cos\theta + \cos\dfrac{\theta}{2}\sin\theta\right)|\phi_1\rangle - \left(\sin\dfrac{\theta}{2}\sin\theta + \cos\dfrac{\theta}{2}\cos\theta\right)|\phi_2\rangle\right] \\
&= \rho\sin\dfrac{\theta}{2}|\phi_1\rangle - \rho\cos\dfrac{\theta}{2}|\phi_2\rangle = -\rho|\psi_-\rangle.
\end{align*}

Differentiating with respect to $\theta$ directly (ignoring negligible diabatic basis derivative):
\begin{align}
\langle \psi_- | \partial_\theta \psi_+ \rangle &= \left(-\sin\dfrac{\theta}{2}, \cos\dfrac{\theta}{2}\right) \cdot \left(-\dfrac{1}{2}\sin\dfrac{\theta}{2}, \dfrac{1}{2}\cos\dfrac{\theta}{2}\right) \\
&= \dfrac{1}{2}\left(\sin^2\dfrac{\theta}{2} + \cos^2\dfrac{\theta}{2}\right) = \dfrac{1}{2}.
\end{align}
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
    discipline: 'Advanced Chemistry',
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
\Delta G^\ddagger_1 &= \Delta G_{\mathrm{ads}, 0}^\ddagger + \alpha_1\,\Delta G_{\mathrm{ads}} \qquad (\text{adsorption barrier}), \\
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
  {
    id: 'ps-031-mobius-aromaticity-heilbronner-topology',
    setCode: 'PS-031',
    title: r`Möbius Aromaticity: Heilbronner Twist Topology, Antiperiodic Secular Spectrum & Pericyclic Selection`,
    date: '2026-12-22',
    discipline: 'Advanced Chemistry',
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
    discipline: 'Advanced Physics',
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
  {
    id: 'ps-033-noether-belinfante-canonical-quantization',
    setCode: 'PS-033',
    title: r`Noether's Theorem, Belinfante Tensor & Canonical Scalar Quantization`,
    date: '2026-12-24',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Classical Field Symmetries & Canonical Quantization in QFT',
    summary: r`Deriving conserved Noether currents and the symmetric Belinfante–Rosenfeld stress tensor for relativistic fields, quantizing the Klein–Gordon field in Fock space, and proving spacelike microcausality.`,
    bodyTex: r`\section{Continuous Symmetries & Canonical Quantization}

Consider a relativistic field theory on $(3+1)$-dimensional Minkowski spacetime ($\eta_{\mu\nu} = \mathrm{diag}(+1,-1,-1,-1)$) governed by a local action $S[\phi] = \int d^4x\,\mathcal{L}(\phi_a, \partial_\mu\phi_a)$. Under an infinitesimal variation $x^\mu \to x'^\mu = x^\mu + \delta x^\mu$ and $\phi'_a(x') = \phi_a(x) + \Delta\phi_a(x)$ that changes the Lagrangian density at most by a total divergence $\delta\mathcal{L} = \partial_\mu K^\mu$, Noether's first theorem yields an on-shell conserved current $\partial_\mu j^\mu = 0$.

\begin{problem}[Noether Currents, Internal $U(1)$ Charge & Belinfante Symmetrization]
Let $\mathcal{L}_{\mathrm{KG}} = (\partial_\mu \phi^*)(\partial^\mu \phi) - m^2 |\phi|^2$ describe a complex scalar field $\phi(x)$.
\begin{enumerate}
\item Derive the Noether current $J^\mu$ associated with the global $U(1)$ phase symmetry $\phi(x) \to e^{-i\alpha}\phi(x)$, verify $\partial_\mu J^\mu = 0$ using the Euler–Lagrange equations, and write the conserved charge $Q = \int d^3x\, J^0$ in terms of $\phi, \pi_\phi = \dot{\phi}^*$, and $\pi_{\phi^*} = \dot{\phi}$.
\item Compute the canonical energy-momentum tensor $\Theta^{\mu\nu} = \dfrac{\partial\mathcal{L}}{\partial(\partial_\mu\phi_a)}\partial^\nu\phi_a - \eta^{\mu\nu}\mathcal{L}$ for a general multicomponent field. Show that adding an improvement term $\partial_\lambda B^{\lambda\mu\nu}$ with $B^{\lambda\mu\nu} = -B^{\mu\lambda\nu}$ leaves $\partial_\mu T^{\mu\nu} = 0$ and the Poincaré four-momentum $P^\nu = \int d^3x\,T^{0\nu}$ unchanged (for localized fields), and verify why Lorentz invariance requires the Belinfante–Rosenfeld tensor $T^{\mu\nu}$ to be symmetric.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For an infinitesimal $U(1)$ shift $\alpha \ll 1$, $\delta\phi = -i\alpha\phi$ and $\delta\phi^* = +i\alpha\phi^*$ with $\delta x^\mu = 0$ and $K^\mu = 0$:
\begin{equation}
J^\mu = \dfrac{\partial\mathcal{L}}{\partial(\partial_\mu\phi)}\dfrac{\delta\phi}{\alpha} + \dfrac{\partial\mathcal{L}}{\partial(\partial_\mu\phi^*)}\dfrac{\delta\phi^*}{\alpha} = i\bigl(\phi^*\partial^\mu\phi - \phi\,\partial^\mu\phi^*\bigr).
\end{equation}
Taking the four-divergence and applying $(\Box + m^2)\phi = 0 = (\Box + m^2)\phi^*$:
\begin{equation}
\partial_\mu J^\mu = i\bigl(\partial_\mu\phi^*\partial^\mu\phi + \phi^*\Box\phi - \partial_\mu\phi\,\partial^\mu\phi^* - \phi\Box\phi^*\bigr) = i\bigl(-m^2|\phi|^2 + m^2|\phi|^2\bigr) = 0.
\end{equation}
Since $\pi_\phi = \dot{\phi}^*$ and $\pi_{\phi^*} = \dot{\phi}$, the conserved $U(1)$ charge operator is
\begin{equation}
Q = \int d^3x\, J^0 = i\int d^3x\,\bigl(\phi^*\pi_{\phi^*} - \phi\,\pi_\phi\bigr),
\end{equation}
which generates $[Q, \phi] = -\phi$ and $[Q, \phi^*] = +\phi^*$ upon canonical quantization (particles carry charge $+1$, antiparticles $-1$).
\item If $T^{\mu\nu} = \Theta^{\mu\nu} + \partial_\lambda B^{\lambda\mu\nu}$ with $B^{\lambda\mu\nu} = -B^{\mu\lambda\nu}$, then $\partial_\mu\partial_\lambda B^{\lambda\mu\nu} = 0$ identically by symmetry of $\partial_\mu\partial_\lambda$ contracted with an antisymmetric pair $[\lambda\mu]$, so $\partial_\mu T^{\mu\nu} = \partial_\mu\Theta^{\mu\nu} = 0$. Moreover, for $\mu = 0$, antisymmetry forces $B^{00\nu} = 0$, leaving only spatial divergences $\partial_k B^{k0\nu}$ in $T^{0\nu} - \Theta^{0\nu}$; integrating over $\mathbb{R}^3$ gives boundary terms vanishing at spatial infinity, so $P^\nu = \int d^3x\,T^{0\nu} = \int d^3x\,\Theta^{0\nu}$.

Under Lorentz transformations $\Lambda^\mu{}_\nu = \delta^\mu{}_\nu + \omega^\mu{}_\nu$, the total angular momentum density is $M^{\mu\rho\sigma} = x^\rho T^{\mu\sigma} - x^\sigma T^{\mu\rho} + \mathcal{S}^{\mu\rho\sigma}$ (orbital plus intrinsic spin). Choosing $B^{\lambda\mu\nu} = \dfrac{1}{2}\bigl(\mathcal{S}^{\lambda\mu\nu} + \mathcal{S}^{\mu\nu\lambda} + \mathcal{S}^{\nu\mu\lambda}\bigr)$ absorbs the spin current into $T^{\mu\nu}$ so that $\mathcal{M}^{\mu\rho\sigma} = x^\rho T^{\mu\sigma} - x^\sigma T^{\mu\rho}$. Conservation $\partial_\mu\mathcal{M}^{\mu\rho\sigma} = 0$ then simplifies to
\begin{equation}
\partial_\mu\bigl(x^\rho T^{\mu\sigma} - x^\sigma T^{\mu\rho}\bigr) = T^{\rho\sigma} - T^{\sigma\rho} = 0 \implies T^{\rho\sigma} = T^{\sigma\rho}.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Mode Expansion, Normal-Ordered Hamiltonian & Microcausality]
Consider a real Klein–Gordon field $\phi(x)$ with $\mathcal{L} = \dfrac{1}{2}(\partial_\mu\phi)^2 - \dfrac{1}{2}m^2\phi^2$ and mode expansion ($\omega_{\mathbf{p}} = \sqrt{|\mathbf{p}|^2 + m^2}$):
\begin{equation}
\phi(x) = \int \dfrac{d^3p}{(2\pi)^3}\dfrac{1}{\sqrt{2\omega_{\mathbf{p}}}}\left(a_{\mathbf{p}}e^{-ip\cdot x} + a_{\mathbf{p}}^\dagger e^{+ip\cdot x}\right), \qquad [a_{\mathbf{p}}, a_{\mathbf{q}}^\dagger] = (2\pi)^3\delta^{(3)}(\mathbf{p}-\mathbf{q}).
\end{equation}
\begin{enumerate}
\item Verify the equal-time canonical commutation relations $[\phi(t,\mathbf{x}), \pi(t,\mathbf{y})] = i\delta^{(3)}(\mathbf{x}-\mathbf{y})$ and express the normal-ordered Hamiltonian $:H:$ in terms of $a_{\mathbf{p}}^\dagger a_{\mathbf{p}}$.
\item Evaluate the unequal-time commutator $\Delta(x-y) := [\phi(x), \phi(y)]$ as a Lorentz-invariant momentum integral and prove **microcausality**: $[\phi(x), \phi(y)] = 0$ whenever $(x-y)^2 < 0$ (spacelike separation).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Using $\pi(t,\mathbf{y}) = \dot{\phi}(t,\mathbf{y}) = \int \dfrac{d^3q}{(2\pi)^3}(-i)\sqrt{\dfrac{\omega_{\mathbf{q}}}{2}}\bigl(a_{\mathbf{q}}e^{-iq\cdot y} - a_{\mathbf{q}}^\dagger e^{+iq\cdot y}\bigr)$ at $x^0 = y^0 = t$:
\begin{align}
[\phi(t,\mathbf{x}), \pi(t,\mathbf{y})] &= \int \dfrac{d^3p}{(2\pi)^3}\dfrac{d^3q}{(2\pi)^3}\dfrac{(-i)}{2}\sqrt{\dfrac{\omega_{\mathbf{q}}}{\omega_{\mathbf{p}}}} \nonumber \\
&\quad \times \Bigl(-[a_{\mathbf{p}},a_{\mathbf{q}}^\dagger]e^{i(\mathbf{p}\cdot\mathbf{x}-\mathbf{q}\cdot\mathbf{y})} + [a_{\mathbf{p}}^\dagger, a_{\mathbf{q}}]e^{-i(\mathbf{p}\cdot\mathbf{x}-\mathbf{q}\cdot\mathbf{y})}\Bigr) \nonumber \\
&= \dfrac{i}{2}\int\dfrac{d^3p}{(2\pi)^3}\bigl(e^{i\mathbf{p}\cdot(\mathbf{x}-\mathbf{y})} + e^{-i\mathbf{p}\cdot(\mathbf{x}-\mathbf{y})}\bigr) = i\delta^{(3)}(\mathbf{x}-\mathbf{y}).
\end{align}
Substituting the mode expansions into $H = \int d^3x\,\dfrac{1}{2}\bigl(\pi^2 + (\nabla\phi)^2 + m^2\phi^2\bigr)$ cancels the $a_{\mathbf{p}}a_{-\mathbf{p}}e^{-2i\omega_{\mathbf{p}}t}$ and $a_{\mathbf{p}}^\dagger a_{-\mathbf{p}}^\dagger e^{+2i\omega_{\mathbf{p}}t}$ cross terms via $\omega_{\mathbf{p}}^2 = |\mathbf{p}|^2 + m^2$, leaving after normal ordering:
\begin{equation}
:H: = \int \dfrac{d^3p}{(2\pi)^3}\,\omega_{\mathbf{p}}\, a_{\mathbf{p}}^\dagger a_{\mathbf{p}}.
\end{equation}
\item Evaluating $[\phi(x), \phi(y)]$ directly from $[a_{\mathbf{p}}, a_{\mathbf{q}}^\dagger] = (2\pi)^3\delta^{(3)}(\mathbf{p}-\mathbf{q})$ yields the Pauli–Jordan function:
\begin{equation}
[\phi(x), \phi(y)] = \int \dfrac{d^3p}{(2\pi)^3 2\omega_{\mathbf{p}}}\left(e^{-ip\cdot(x-y)} - e^{+ip\cdot(x-y)}\right), \qquad p^0 = \omega_{\mathbf{p}}.
\end{equation}
Because $\dfrac{d^3p}{(2\pi)^3 2\omega_{\mathbf{p}}} = \int \dfrac{d^4p}{(2\pi)^3}\delta(p^2-m^2)\theta(p^0)$ is manifestly Lorentz invariant under proper orthochronous transformations $SO^+(1,3)$, the integral depends only on Lorentz-invariant quantities. For any **spacelike** separation $(x-y)^2 < 0$, there exists an inertial frame in which $x^0 - y^0 = 0$ and $\mathbf{r} := \mathbf{x}-\mathbf{y} \neq \mathbf{0}$. In that frame, changing $\mathbf{p} \to -\mathbf{p}$ in the second term gives
\begin{equation}
[\phi(0,\mathbf{r}), \phi(0,\mathbf{0})] = \int \dfrac{d^3p}{(2\pi)^3 2\omega_{\mathbf{p}}}\left(e^{i\mathbf{p}\cdot\mathbf{r}} - e^{-i\mathbf{p}\cdot\mathbf{r}}\right) = 0,
\end{equation}
proving that local field observables cannot signal faster than light.
\end{enumerate}
\end{solution}`,
    tags: ['Noether Theorem', 'Belinfante Tensor', 'Canonical Quantization'],
    status: 'published',
    createdAt: '2026-12-24T03:00:00.000Z',
    updatedAt: '2026-12-24T03:00:00.000Z',
  },
  {
    id: 'ps-034-feynman-propagator-wicks-theorem',
    setCode: 'PS-034',
    title: r`Green's Functions, Feynman Propagator & Wick's Theorem in $\lambda\phi^4$`,
    date: '2026-12-25',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Perturbative Quantum Field Theory & Correlation Functions',
    summary: r`Evaluating Klein–Gordon Green's functions via $\pm i\epsilon$ contour prescriptions, deriving the coordinate-space Feynman propagator $\Delta_F(x-y)$, and computing 2- and 4-point correlators via Wick's theorem.`,
    bodyTex: r`\section{Causal Boundary Conditions & Perturbative Contractions}

Free correlation functions in relativistic QFT correspond to Green's functions of the Klein–Gordon operator $(\Box_x + m^2)G(x-y) = -\delta^{(4)}(x-y)$ (or $-i\delta^{(4)}(x-y)$ in the Feynman convention). Because the momentum-space denominator $p^2 - m^2 = (p^0 - \omega_{\mathbf{p}})(p^0 + \omega_{\mathbf{p}})$ vanishes on the mass shell, different complex-$p^0$ contour prescriptions select causal retarded, advanced, or time-ordered propagation.

\begin{problem}[Contour Prescriptions & The Feynman Propagator]
Define the Feynman propagator for a real scalar field by $\Delta_F(x-y) := \langle 0 | T\{\phi(x)\phi(y)\} | 0 \rangle$.
\begin{enumerate}
\item Prove via contour integration in the complex $p^0$-plane that
\begin{equation}
\Delta_F(x-y) = \int \dfrac{d^4p}{(2\pi)^4}\dfrac{i}{p^2 - m^2 + i\epsilon}\, e^{-ip\cdot(x-y)} \qquad (\epsilon \to 0^+),
\end{equation}
equals $\langle 0 | \phi(x)\phi(y) | 0 \rangle$ for $x^0 > y^0$ and $\langle 0 | \phi(y)\phi(x) | 0 \rangle$ for $x^0 < y^0$.
\item Verify directly that $(\Box_x + m^2)\Delta_F(x-y) = -i\delta^{(4)}(x-y)$, and show that shifting both poles into the lower half-plane ($p^0 \to p^0 + i\epsilon$) produces the retarded Green's function $D_R(x-y) = \theta(x^0 - y^0)\langle 0 | [\phi(x), \phi(y)] | 0 \rangle$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Factorizing the denominator with $\omega_{\mathbf{p}} = \sqrt{|\mathbf{p}|^2 + m^2}$ gives
\begin{equation}
p^2 - m^2 + i\epsilon = (p^0)^2 - \omega_{\mathbf{p}}^2 + i\epsilon = \bigl(p^0 - (\omega_{\mathbf{p}} - i\tilde{\epsilon})\bigr)\bigl(p^0 + (\omega_{\mathbf{p}} - i\tilde{\epsilon})\bigr),
\end{equation}
where $\tilde{\epsilon} = \epsilon/(2\omega_{\mathbf{p}}) > 0$. Thus the two simple poles lie at $p^0 = +\omega_{\mathbf{p}} - i\tilde{\epsilon}$ (lower half-plane) and $p^0 = -\omega_{\mathbf{p}} + i\tilde{\epsilon}$ (upper half-plane).
\begin{itemize}
\item For $x^0 > y^0$, the factor $e^{-ip^0(x^0 - y^0)}$ decays exponentially when $\operatorname{Im}p^0 < 0$, so we close the contour in the **lower half-plane** (clockwise, $-2\pi i \sum\mathrm{Res}$) enclosing only the pole $p^0 = +\omega_{\mathbf{p}}$:
\begin{equation}
\Delta_F(x-y) = (-2\pi i)\int \dfrac{d^3p}{(2\pi)^4}\dfrac{i}{2\omega_{\mathbf{p}}}e^{-i\omega_{\mathbf{p}}(x^0-y^0)+i\mathbf{p}\cdot(\mathbf{x}-\mathbf{y})} = \int \dfrac{d^3p}{(2\pi)^3 2\omega_{\mathbf{p}}}e^{-ip\cdot(x-y)} = \langle 0 | \phi(x)\phi(y) | 0 \rangle.
\end{equation}
\item For $x^0 < y^0$, we close in the **upper half-plane** (counterclockwise, $+2\pi i\,\mathrm{Res}$) around $p^0 = -\omega_{\mathbf{p}}$; substituting $\mathbf{p} \to -\mathbf{p}$ yields $\int \dfrac{d^3p}{(2\pi)^3 2\omega_{\mathbf{p}}} e^{-ip\cdot(y-x)} = \langle 0 | \phi(y)\phi(x) | 0 \rangle$.
\end{itemize}
Combining both regions reproduces $\theta(x^0-y^0)\langle 0|\phi(x)\phi(y)|0\rangle + \theta(y^0-x^0)\langle 0|\phi(y)\phi(x)|0\rangle = \langle 0|T\{\phi(x)\phi(y)\}|0\rangle$.
\item Acting with $\Box_x + m^2 = \partial_t^2 - \nabla^2 + m^2$ under the integral pulls down $(-p^2 + m^2)$:
\begin{equation}
(\Box_x + m^2)\Delta_F(x-y) = \lim_{\epsilon\to 0^+}\int\dfrac{d^4p}{(2\pi)^4}\dfrac{i(-p^2 + m^2)}{p^2 - m^2 + i\epsilon}e^{-ip\cdot(x-y)} = -i\int\dfrac{d^4p}{(2\pi)^4}e^{-ip\cdot(x-y)} = -i\delta^{(4)}(x-y).
\end{equation}
If instead we replace $p^0 \to p^0 + i\epsilon$ in the denominator, both poles $p^0 = \pm\omega_{\mathbf{p}} - i\epsilon$ sit in the lower half-plane. For $x^0 < y^0$, closing in the upper half-plane encloses zero poles, giving $D_R = 0$; for $x^0 > y^0$, closing in the lower half-plane picks up both residues, yielding $\theta(x^0 - y^0)\langle 0 | [\phi(x), \phi(y)] | 0 \rangle$.
\end{enumerate}
\end{solution}

\begin{problem}[Wick's Theorem, Symmetry Factors & Vacuum Bubble Cancellation]
In $\lambda\phi^4$ theory with interaction $\mathcal{L}_{\mathrm{int}} = -\dfrac{\lambda}{4!}\phi^4$, the interacting $n$-point function is given by the Gell-Mann–Low formula:
\begin{equation}
\langle\Omega|T\{\phi(x_1)\cdots\phi(x_n)\}|\Omega\rangle = \dfrac{\langle 0 | T\bigl\{\phi_I(x_1)\cdots\phi_I(x_n)\exp\!\bigl(-i\int d^4z\,\dfrac{\lambda}{4!}\phi_I^4(z)\bigr)\bigr\} | 0 \rangle}{\langle 0 | T\bigl\{\exp\!\bigl(-i\int d^4z\,\dfrac{\lambda}{4!}\phi_I^4(z)\bigr)\bigr\} | 0 \rangle}.
\end{equation}
\begin{enumerate}
\item State Wick's theorem for a product of $2k$ interaction-picture scalar fields and verify it explicitly for $T\{\phi_I(x_1)\phi_I(x_2)\phi_I(x_3)\phi_I(x_4)\}$.
\item Expand the numerator of the $4$-point function $\langle\Omega|T\{\phi(x_1)\phi(x_2)\phi(x_3)\phi(x_4)\}|\Omega\rangle$ to order $\mathcal{O}(\lambda)$, carefully separating **disconnected**, **connected**, and **vacuum-bubble** contractions, and determine the exact symmetry factor of every contributing diagram.
\item Explain how the denominator cancels all disconnected vacuum-bubble subdiagrams to all orders in perturbation theory.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Wick's theorem expresses any time-ordered product of free (interaction-picture) fields as a sum of normal-ordered products with all possible pairwise contractions $\overline{\phi(x)\phi(y)} := \Delta_F(x-y)$. Because $\langle 0 | :\cdots: | 0 \rangle = 0$ unless no uncontracted fields remain, the vacuum expectation value keeps only **fully contracted** pairings:
\begin{equation}
\langle 0 | T\{\phi_1\phi_2\phi_3\phi_4\} | 0 \rangle = \Delta_F(x_1-x_2)\Delta_F(x_3-x_4) + \Delta_F(x_1-x_3)\Delta_F(x_2-x_4) + \Delta_F(x_1-x_4)\Delta_F(x_2-x_3).
\end{equation}
\item At $\mathcal{O}(\lambda^0)$, the numerator gives the three disconnected propagator pairs above. At $\mathcal{O}(\lambda^1)$, we evaluate
\begin{equation}
-\dfrac{i\lambda}{4!}\int d^4z\, \langle 0 | T\bigl\{\phi_I(x_1)\phi_I(x_2)\phi_I(x_3)\phi_I(x_4)\,\phi_I(z)^4\bigr\} | 0 \rangle.
\end{equation}
Three distinct topological classes arise among the $7!! = 105$ full contractions of $8$ fields:
\begin{itemize}
\item **Connected $4$-point tree vertex** (each external $x_i$ contracts with one of the four $\phi_I(z)$ fields): there are $4! = 24$ permutations, canceling the $1/4!$ in the interaction vertex (symmetry factor $S = 1$), yielding
\begin{equation}
-i\lambda \int d^4z\, \Delta_F(x_1-z)\Delta_F(x_2-z)\Delta_F(x_3-z)\Delta_F(x_4-z).
\end{equation}
\item **Disconnected propagator $\times$ 1-loop tadpole** (say $x_1\text{–}x_2$, while $x_3, x_4$ contract with two $\phi_I(z)$'s and the remaining two $\phi_I(z)$'s self-contract into $\Delta_F(0)$): there are $4\times 3 = 12$ ways to attach $x_3, x_4$ to $z$, leaving $12/4! = 1/2$ (symmetry factor $S = 2$ from the tadpole loop), for each of the $\binom{4}{2} = 6$ ways of pairing two external legs.
\item **Free $4$-point product $\times$ figure-eight vacuum bubble** (external legs pair among themselves in $3$ ways, while all four $\phi_I(z)$ fields pair internally in $3$ ways): symmetry factor $S = 4! / 3 = 8$, giving $\langle 0|T\{\phi_1\phi_2\phi_3\phi_4\}|0\rangle \times \left(-\dfrac{i\lambda}{8}\int d^4z\,\Delta_F(0)^2\right)$.
\end{itemize}
\item By the combinatorics of exponential generating series, any Feynman diagram in the numerator factors cleanly into a subdiagram connected to at least one external point $x_i$ multiplied by a product of vacuum bubbles $V_m$ disconnected from all external points. Summing over multiplicities $n_m$ of each bubble type with symmetry factor $n_m!$, the numerator factorizes as
\begin{equation}
\Bigl(\sum\text{diagrams with no vacuum bubbles}\Bigr) \times \exp\Bigl(\sum_{\text{connected }B} B\Bigr),
\end{equation}
while the denominator $\langle 0 | T e^{-i\int \mathcal{H}_{\mathrm{int}}} | 0 \rangle$ evaluates to the exact same exponential $\exp\bigl(\sum_{\text{connected }B} B\bigr)$, dividing out all vacuum-to-vacuum bubbles identically.
\end{enumerate}
\end{solution}`,
    tags: ['Feynman Propagator', 'Wick Theorem', 'Perturbation Theory'],
    status: 'published',
    createdAt: '2026-12-25T03:00:00.000Z',
    updatedAt: '2026-12-25T03:00:00.000Z',
  },
  {
    id: 'ps-035-lsz-reduction-scattering-cross-section',
    setCode: 'PS-035',
    title: r`LSZ Reduction Formula, Dyson's Formula & Two-Body Scattering Cross Sections`,
    date: '2026-12-26',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'S-Matrix Theory & Relativistic Kinematics',
    summary: r`Connecting asymptotic S-matrix scattering amplitudes to amputated on-shell poles of Green's functions via LSZ reduction, and computing tree-level Yukawa/scalar differential cross sections in Mandelstam invariants.`,
    bodyTex: r`\section{From Green's Functions to Physical S-Matrix Elements}

In an interacting QFT, physical scattering states $|\mathbf{p}_1,\mathbf{p}_2;\mathrm{in}\rangle$ and $|\mathbf{k}_1,\mathbf{k}_2;\mathrm{out}\rangle$ reside in asymptotic Fock spaces where wavepackets are widely separated. The Lehmann–Symanzik–Zimmermann (LSZ) theorem bridges these physical states to momentum-space correlation functions of renormalized local fields.

\begin{problem}[LSZ Reduction & Field-Strength Renormalization]
Suppose an interacting real scalar field $\phi(x)$ satisfies $\langle\Omega|\phi(x)|\Omega\rangle = 0$ and creates a single-particle state $|\mathbf{p}\rangle$ of physical mass $m$ with overlap $\langle\Omega|\phi(x)|\mathbf{p}\rangle = \sqrt{Z}\,e^{-ip\cdot x}$, where $0 < Z \le 1$ is the field-strength renormalization constant.
\begin{enumerate}
\item Using the asymptotic condition $\phi(x) \xrightarrow{x^0\to \mp\infty} \sqrt{Z}\,\phi_{\mathrm{in/out}}(x)$ (in the weak/wavepacket sense) and the Klein–Gordon inner product $a_{\mathrm{in/out}}(\mathbf{k}) = i\int d^3x\, e^{ik\cdot x}\overleftrightarrow{\partial_0}\phi_{\mathrm{in/out}}(x)$ (up to $(2\pi)$ normalization), derive the **LSZ reduction formula** for a $2 \to 2$ scattering amplitude $\langle\mathbf{k}_1,\mathbf{k}_2;\mathrm{out}|\mathbf{p}_1,\mathbf{p}_2;\mathrm{in}\rangle$:
\begin{equation}
\prod_{j=1}^2 \left[\dfrac{i}{\sqrt{Z}}\int d^4y_j\,e^{ik_j\cdot y_j}(\Box_{y_j}+m^2)\right]\prod_{i=1}^2 \left[\dfrac{i}{\sqrt{Z}}\int d^4x_i\,e^{-ip_i\cdot x_i}(\Box_{x_i}+m^2)\right] \langle\Omega|T\{\phi(y_1)\phi(y_2)\phi(x_1)\phi(x_2)\}|\Omega\rangle.
\end{equation}
\item Explain why the factors $(\Box + m^2)$ replace external propagators $\dfrac{iZ}{p_i^2 - m^2 + i\epsilon}$ by unity (**amputation**), and invoke the **Källén–Lehmann spectral representation** to justify why $0 < Z \le 1$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Writing $a_{\mathrm{out}}(\mathbf{k}) - a_{\mathrm{in}}(\mathbf{k}) = \lim_{t_f\to+\infty}\lim_{t_i\to-\infty}\bigl(a(\mathbf{k}, t_f) - a(\mathbf{k}, t_i)\bigr)$ and applying the fundamental theorem of calculus $\int_{t_i}^{t_f} dt\,\partial_t[\cdots]$:
\begin{align}
a_{\mathrm{out}}(\mathbf{k}) - a_{\mathrm{in}}(\mathbf{k}) &= \dfrac{i}{\sqrt{Z}}\int d^4y\,\partial_0\bigl(e^{ik\cdot y}\partial_0\phi(y) - (\partial_0 e^{ik\cdot y})\phi(y)\bigr) \nonumber \\
&= \dfrac{i}{\sqrt{Z}}\int d^4y\, e^{ik\cdot y}\bigl(\partial_0^2\phi(y) + (k^0)^2\phi(y)\bigr).
\end{align}
Since $k^0 = \sqrt{|\mathbf{k}|^2 + m^2}$, $(k^0)^2 e^{ik\cdot y} = (-\nabla^2 + m^2)e^{ik\cdot y}$. Integrating the spatial Laplacian $\nabla^2$ twice by parts against localized wavepackets converts $(-\nabla^2 + m^2)$ into $(-\nabla_y^2 + m^2)\phi(y)$, combining with $\partial_0^2\phi$ into $(\Box_y + m^2)\phi(y)$:
\begin{equation}
a_{\mathrm{out}}(\mathbf{k}) - a_{\mathrm{in}}(\mathbf{k}) = \dfrac{i}{\sqrt{Z}}\int d^4y\, e^{ik\cdot y}(\Box_y + m^2)\phi(y).
\end{equation}
For incoming particles, taking the Hermitian conjugate gives $a_{\mathrm{out}}^\dagger(\mathbf{p}) - a_{\mathrm{in}}^\dagger(\mathbf{p}) = -\dfrac{i}{\sqrt{Z}}\int d^4x\, e^{-ip\cdot x}(\Box_x + m^2)\phi(x)$, so $a_{\mathrm{in}}^\dagger(\mathbf{p}) - a_{\mathrm{out}}^\dagger(\mathbf{p}) = +\dfrac{i}{\sqrt{Z}}\int d^4x\, e^{-ip\cdot x}(\Box_x + m^2)\phi(x)$ (time-ordering moves $a_{\mathrm{in}}^\dagger$ to $x^0 \to -\infty$ and $a_{\mathrm{out}}$ to $y^0 \to +\infty$, while disconnected forward pieces without poles vanish upon applying $(\Box + m^2)$). Repeating for all four external particles yields the quoted LSZ formula.
\item In momentum space, each external leg of an interacting $4$-point function carries an exact two-point propagator $G^{(2)}(p) = \dfrac{iZ}{p^2 - m^2 + i\epsilon} + (\text{regular multiparticle continuum})$. Writing $G^{(4)}$ in terms of the amputated $4$-point vertex $i\mathcal{M}_{\mathrm{amp}}$ and four external propagators gives factors of $(iZ)^4$: applying $\dfrac{i}{\sqrt{Z}}(-p^2 + m^2)$ to each of the four legs cancels the poles $(p_i^2 - m^2)$ and leaves $\sqrt{Z}^4$ times $i\mathcal{M}_{\mathrm{amp}}$ (equivalently, renormalizing $\phi = \sqrt{Z}\phi_R$ removes $Z$ completely into the amputated renormalized 1PI amplitude $i\mathcal{M}$).

By inserting a complete set of Poincaré eigenstates into $\langle\Omega|T\{\phi(x)\phi(0)\}|\Omega\rangle$, the Källén–Lehmann representation reads
\begin{equation}
G^{(2)}(p^2) = \dfrac{iZ}{p^2 - m^2 + i\epsilon} + \int_{4m^2}^\infty ds\,\dfrac{i\rho(s)}{p^2 - s + i\epsilon}, \qquad \rho(s) \ge 0.
\end{equation}
Evaluating the equal-time canonical commutator $[\phi(t,\mathbf{x}), \dot{\phi}(t,\mathbf{0})] = i\delta^{(3)}(\mathbf{x})$ enforces the sum rule $1 = Z + \int_{4m^2}^\infty ds\,\rho(s)$. Because $\rho(s) \ge 0$ in any unitary theory, $0 < Z \le 1$ ($Z$ measures the probability that $\phi|0\rangle$ overlaps the bare single-particle state rather than multiparticle states).
\end{enumerate}
\end{solution}

\begin{problem}[Mandelstam Invariants & Tree-Level Scalar/Yukawa Scattering]
Consider scalar Yukawa theory with a complex nucleon-like scalar $\psi$ of mass $M$ and real meson $\phi$ of mass $m$, coupled by $\mathcal{L}_{\mathrm{int}} = -g\,\psi^*\psi\,\phi$.
\begin{enumerate}
\item For the $2 \to 2$ process $\psi(p_1) + \psi(p_2) \to \psi(k_1) + \psi(k_2)$, define the Mandelstam variables $s = (p_1+p_2)^2$, $t = (p_1-k_1)^2$, and $u = (p_1-k_2)^2$, prove $s + t + u = 4M^2$, and express $t$ and $u$ in terms of the center-of-mass (CM) momentum $|\mathbf{p}|$ and scattering angle $\theta$.
\item Compute the tree-level invariant amplitude $i\mathcal{M}$ (summing $t$- and $u$-channel meson exchanges) and derive the unpolarized CM differential cross section $\dfrac{d\sigma}{d\Omega_{\mathrm{CM}}}$, including the identical-particle phase-space factor if needed.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Using momentum conservation $p_1 + p_2 = k_1 + k_2$ and $p_1^2 = p_2^2 = k_1^2 = k_2^2 = M^2$:
\begin{align}
s + t + u &= (p_1+p_2)^2 + (p_1-k_1)^2 + (p_1-k_2)^2 \nonumber \\
&= 3p_1^2 + p_2^2 + k_1^2 + k_2^2 + 2p_1\cdot(p_2 - k_1 - k_2) \nonumber \\
&= 6M^2 + 2p_1\cdot(-p_1) = 4M^2.
\end{align}
In the CM frame, $p_1 = (E, \mathbf{p})$, $p_2 = (E, -\mathbf{p})$, $k_1 = (E, \mathbf{k})$, $k_2 = (E, -\mathbf{k})$ with $|\mathbf{k}| = |\mathbf{p}|$ and $E = \sqrt{|\mathbf{p}|^2 + M^2}$. Thus $s = 4E^2$, while
\begin{equation}
t = (0, \mathbf{p}-\mathbf{k})^2 = -|\mathbf{p}-\mathbf{k}|^2 = -2|\mathbf{p}|^2(1 - \cos\theta), \qquad u = -2|\mathbf{p}|^2(1 + \cos\theta).
\end{equation}
\item Because $\psi$ carries a conserved $U(1)$ charge, $\psi\psi \to \psi\psi$ has no $s$-channel annihilation into a neutral $\phi$ meson; only the **$t$-channel** and **$u$-channel** diagrams contribute (each vertex contributes $-ig$):
\begin{equation}
i\mathcal{M} = (-ig)^2\left(\dfrac{i}{t - m^2} + \dfrac{i}{u - m^2}\right) \implies \mathcal{M} = -g^2\left(\dfrac{1}{t - m^2} + \dfrac{1}{u - m^2}\right).
\end{equation}
For elastic scattering of two identical particles of equal mass $M$, the CM differential cross section is
\begin{equation}
\left(\dfrac{d\sigma}{d\Omega_{\mathrm{CM}}}\right) = \dfrac{|\mathcal{M}|^2}{64\pi^2 s} = \dfrac{g^4}{64\pi^2 s}\left[\dfrac{1}{2|\mathbf{p}|^2(1-\cos\theta) + m^2} + \dfrac{1}{2|\mathbf{p}|^2(1+\cos\theta) + m^2}\right]^2,
\end{equation}
and integrating over half the solid angle ($0 \le \theta \le \pi/2$, or $\int d\Omega$ with factor $1/2!$) avoids double counting identical final-state bosons in the total cross section $\sigma_{\mathrm{tot}}$.
\end{enumerate}
\end{solution}`,
    tags: ['LSZ Reduction', 'Mandelstam Variables', 'Cross Section'],
    status: 'published',
    createdAt: '2026-12-26T03:00:00.000Z',
    updatedAt: '2026-12-26T03:00:00.000Z',
  },
  {
    id: 'ps-036-path-integrals-grassmann-schwinger-dyson',
    setCode: 'PS-036',
    title: r`Path Integrals, Grassmann Calculus & Schwinger–Dyson Equations`,
    date: '2026-12-27',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Functional Methods in Quantum Field Theory',
    summary: r`Constructing generating functionals $Z[J]$ and 1PI effective actions $\Gamma[\phi_c]$, deriving quantum Schwinger–Dyson equations, and evaluating Berezin Grassmann Gaussian integrals for Dirac fermions.`,
    bodyTex: r`\section{Functional Quantization & Quantum Equations of Motion}

In Feynman's functional integral formulation, all time-ordered correlation functions are encoded in the generating functional $Z[J] = \int \mathcal{D}\phi\,\exp\!\left(i S[\phi] + i\int d^4x\, J(x)\phi(x)\right)$, where a subtle $i\epsilon$ tilt in the action projects onto the interacting vacuum $|\Omega\rangle$.

\begin{problem}[Generating Functionals, 1PI Effective Action & Schwinger–Dyson Identity]
Let $W[J] := -i\ln Z[J]$ be the generator of connected Green's functions, and define the classical field expectation value $\phi_c(x) := \dfrac{\delta W[J]}{\delta J(x)} = \langle\Omega|\phi(x)|\Omega\rangle_J$.
\begin{enumerate}
\item Define the **quantum effective action** via the Legendre transform $\Gamma[\phi_c] := W[J] - \int d^4x\, J(x)\phi_c(x)$. Prove the dual identity $\dfrac{\delta\Gamma[\phi_c]}{\delta\phi_c(x)} = -J(x)$ and show that the second functional derivatives satisfy
\begin{equation}
\int d^4z\, \dfrac{\delta^2 \Gamma[\phi_c]}{\delta\phi_c(x)\delta\phi_c(z)} \dfrac{\delta^2 W[J]}{\delta J(z)\delta J(y)} = -\delta^{(4)}(x-y),
\end{equation}
demonstrating that $\Gamma$ generates the **one-particle irreducible (1PI)** vertex functions.
\item Using the invariance of the path-integral measure under an arbitrary infinitesimal field shift $\phi(x) \to \phi(x) + \varepsilon(x)$ inside $Z[J]$, derive the **Schwinger–Dyson equation** for $\phi^4$ theory,
\begin{equation}
\left[(\Box_x + m^2)\dfrac{1}{i}\dfrac{\delta}{\delta J(x)} + \dfrac{\lambda}{3!}\left(\dfrac{1}{i}\dfrac{\delta}{\delta J(x)}\right)^3 - J(x)\right]Z[J] = 0,
\end{equation}
and extract the resulting relation between the $2$-point propagator and the $4$-point correlator at $J = 0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Varying $\Gamma[\phi_c]$ with respect to $\phi_c(x)$ while viewing $J = J[\phi_c]$ as an implicit functional of $\phi_c$:
\begin{equation}
\dfrac{\delta\Gamma}{\delta\phi_c(x)} = \int d^4y\, \dfrac{\delta W}{\delta J(y)}\dfrac{\delta J(y)}{\delta\phi_c(x)} - J(x) - \int d^4y\, \dfrac{\delta J(y)}{\delta\phi_c(x)}\phi_c(y) = -J(x),
\end{equation}
because $\dfrac{\delta W}{\delta J(y)} = \phi_c(y)$ cancels the first and third terms identically. Differentiating $\dfrac{\delta\Gamma}{\delta\phi_c(x)} = -J(x)$ with respect to $J(y)$ via the chain rule yields
\begin{equation}
\int d^4z\, \dfrac{\delta^2 \Gamma[\phi_c]}{\delta\phi_c(x)\delta\phi_c(z)}\dfrac{\delta\phi_c(z)}{\delta J(y)} = -\delta^{(4)}(x-y) \implies \int d^4z\, \dfrac{\delta^2 \Gamma}{\delta\phi_c(x)\delta\phi_c(z)}\dfrac{\delta^2 W}{\delta J(z)\delta J(y)} = -\delta^{(4)}(x-y).
\end{equation}
Since $\dfrac{\delta^2 W}{\delta J(z)\delta J(y)} = -i\,\dfrac{\delta^2 \ln Z}{\delta J(z)\delta J(y)} = i\,G^{(2)}_c(z,y)$ (where $G^{(2)}_c(z,y) = \langle\Omega|T\{\phi(z)\phi(y)\}|\Omega\rangle_c$ is the full connected propagator), $\dfrac{\delta^2 \Gamma}{\delta\phi_c\delta\phi_c}$ is its exact inverse $i(G^{(2)}_c)^{-1} = p^2 - m^2 - \Sigma(p^2)$, proving that $\Gamma^{(2)}$ is the 1PI inverse propagator (and recursively all $\Gamma^{(n)}$ are 1PI vertices).
\item Changing integration variables $\phi \to \phi + \varepsilon$ leaves the integral $Z[J]$ invariant to $\mathcal{O}(\varepsilon)$ (assuming translational invariance of $\mathcal{D}\phi$):
\begin{equation}
0 = \int\mathcal{D}\phi\,\left[i\int d^4x\,\varepsilon(x)\left(\dfrac{\delta S}{\delta\phi(x)} + J(x)\right)\right]e^{iS[\phi]+i\int J\phi}.
\end{equation}
Stripping $\varepsilon(x)$ and substituting $\dfrac{\delta S}{\delta\phi(x)} = -(\Box_x + m^2)\phi(x) - \dfrac{\lambda}{3!}\phi(x)^3$ while replacing every factor of $\phi(x)$ inside the integral by $\dfrac{1}{i}\dfrac{\delta}{\delta J(x)}$ acting on $Z[J]$ gives
\begin{equation}
\left[(\Box_x + m^2)\dfrac{1}{i}\dfrac{\delta}{\delta J(x)} + \dfrac{\lambda}{3!}\left(\dfrac{1}{i}\dfrac{\delta}{\delta J(x)}\right)^3 - J(x)\right]Z[J] = 0.
\end{equation}
Differentiating once more with respect to $i^{-1}\dfrac{\delta}{\delta J(y)}$ and setting $J = 0$ produces the exact quantum equation of motion with a contact delta term:
\begin{equation}
(\Box_x + m^2)\langle\Omega|T\{\phi(x)\phi(y)\}|\Omega\rangle + \dfrac{\lambda}{3!}\langle\Omega|T\{\phi(x)^3\phi(y)\}|\Omega\rangle = -i\delta^{(4)}(x-y).
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Berezin Calculus & Fermionic Path Integrals]
Let $\{\theta_i, \bar{\theta}_i\}_{i=1}^N$ be independent Grassmann (anticommuting) generators satisfying $\{\theta_i, \theta_j\} = \{\bar{\theta}_i, \bar{\theta}_j\} = \{\theta_i, \bar{\theta}_j\} = 0$ and Berezin integration rules $\int d\theta_i\, 1 = 0$, $\int d\theta_i\,\theta_i = 1$.
\begin{enumerate}
\item Prove for any $N \times N$ invertible complex matrix $M$ that the Grassmann Gaussian integral evaluates to the **numerator** determinant:
\begin{equation}
\int \left(\prod_{k=1}^N d\bar{\theta}_k\, d\theta_k\right) \exp\!\left(-\sum_{i,j=1}^N \bar{\theta}_i M_{ij} \theta_j\right) = \det M,
\end{equation}
contrasting this with the commuting bosonic Gaussian integral $(\det M)^{-1}$ (and note why fermion loops carry a minus sign!).
\item Generalize to Dirac spinors with action $S[\psi,\bar{\psi};\eta,\bar{\eta}] = \int d^4x\,\bigl[\bar{\psi}(i\not\!\partial - m)\psi + \bar{\eta}\psi + \bar{\psi}\eta\bigr]$, complete the square to evaluate $Z_0[\eta, \bar{\eta}]$, and derive the Dirac Feynman propagator $S_F(x-y) = \langle 0 | T\{\psi(x)\bar{\psi}(y)\} | 0 \rangle$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Expand the exponential $\exp(-\bar{\theta}^T M \theta) = \sum_{n=0}^\infty \dfrac{(-1)^n}{n!}(\bar{\theta}_i M_{ij}\theta_j)^n$. Because every $\theta_k^2 = \bar{\theta}_k^2 = 0$, only the $n = N$ term contains all $N$ distinct $\theta$'s and all $N$ distinct $\bar{\theta}$'s:
\begin{equation}
I_N = \dfrac{(-1)^N}{N!}\int \left(\prod_{k=1}^N d\bar{\theta}_k\, d\theta_k\right) \sum_{\sigma,\tau\in S_N} \bar{\theta}_{\sigma(1)}M_{\sigma(1)\tau(1)}\theta_{\tau(1)}\cdots \bar{\theta}_{\sigma(N)}M_{\sigma(N)\tau(N)}\theta_{\tau(N)}.
\end{equation}
Commuting $\theta$ and $\bar{\theta}$ pairs past each other (each pair $\bar{\theta}_{\sigma(r)}\theta_{\tau(r)}$ is Grassmann-even, while ordering $\bar{\theta}_1\theta_1\cdots\bar{\theta}_N\theta_N$ with $\int d\bar{\theta}_k d\theta_k\,\theta_k\bar{\theta}_k = +1$ or $\int d\bar{\theta}_k d\theta_k\,\bar{\theta}_k\theta_k = -1$ picks up $(-1)^N$ times $\operatorname{sgn}(\sigma)\operatorname{sgn}(\tau)$), the $(-1)^N$ signs cancel and the $N!$ identical sums over $\sigma$ give
\begin{equation}
I_N = \sum_{\pi\in S_N}\operatorname{sgn}(\pi)\prod_{i=1}^N M_{i,\pi(i)} = \det M.
\end{equation}
In contrast, commuting bosonic variables yield $(\det M)^{-1}$ (or $(\det M)^{-1/2}$ for real fields). Expanding $\ln Z = \pm \ln\det M = \pm \operatorname{Tr}\ln M$ shows that closed fermion loops carry the opposite sign ($-1$) relative to closed boson loops!
\item Shifting the Grassmann integration variables by $\psi \to \psi - S_F\eta$ and $\bar{\psi} \to \bar{\psi} - \bar{\eta}S_F$, where $(i\not\!\partial - m)S_F(x-y) = i\delta^{(4)}(x-y)$ (so $(i\not\!\partial - m)^{-1} = -i S_F$), completes the square:
\begin{equation}
Z_0[\eta,\bar{\eta}] = Z_0[0,0]\exp\!\left(-\int d^4x\,d^4y\,\bar{\eta}(x)S_F(x-y)\eta(y)\right),
\end{equation}
with $Z_0[0,0] = \det(i\not\!\partial - m)$. Taking left/right Grassmann derivatives $\dfrac{\delta}{\delta\bar{\eta}(x)}$ and $-\dfrac{\delta}{\delta\eta(y)}$ at $\eta = \bar{\eta} = 0$ yields the momentum-space Dirac propagator:
\begin{equation}
S_F(x-y) = \int \dfrac{d^4p}{(2\pi)^4}\dfrac{i(\not\!p + m)}{p^2 - m^2 + i\epsilon}\, e^{-ip\cdot(x-y)}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Path Integrals', 'Grassmann Variables', 'Schwinger-Dyson'],
    status: 'published',
    createdAt: '2026-12-27T03:00:00.000Z',
    updatedAt: '2026-12-27T03:00:00.000Z',
  },
  {
    id: 'ps-037-qed-traces-casimir-ward-identity',
    setCode: 'PS-037',
    title: r`QED Feynman Rules, Spinor Traces & the Ward–Takahashi Identity`,
    date: '2026-12-28',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Quantum Electrodynamics & Gauge Invariance',
    summary: r`Computing unpolarized QED scattering cross sections ($e^- e^+ \to \mu^- \mu^+$) using the Casimir spinor-trace trick, and proving the Ward–Takahashi identity $k_\mu \mathcal{M}^\mu = 0$ from $U(1)$ current conservation.`,
    bodyTex: r`\section{Spinor Technology & Abelian Gauge Symmetry in S-Matrix Amplitudes}

In Quantum Electrodynamics ($\mathcal{L}_{\mathrm{QED}} = -\dfrac{1}{4}F_{\mu\nu}F^{\mu\nu} + \bar{\psi}(i\not\!\!D - m)\psi$ with $D_\mu = \partial_\mu + ieQ_f A_\mu$), tree-level unpolarized observables reduce to traces of Dirac $\gamma$-matrices via the Casimir completeness identities, while $U(1)$ gauge invariance constrains external photon amplitudes through the Ward–Takahashi identity.

\begin{problem}[Dirac Trace Identities & Unpolarized $e^- e^+ \to \mu^- \mu^+$ Scattering]
Using $\{\gamma^\mu, \gamma^\nu\} = 2\eta^{\mu\nu}\mathbf{I}_4$ in $d = 4$ dimensions and spin-sum completeness $\sum_s u(p,s)\bar{u}(p,s) = \not\!p + m$, $\sum_s v(p,s)\bar{v}(p,s) = \not\!p - m$:
\begin{enumerate}
\item Prove the basic trace identities $\operatorname{Tr}(\gamma^\mu\gamma^\nu) = 4\eta^{\mu\nu}$ and
\begin{equation}
\operatorname{Tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = 4\bigl(\eta^{\mu\nu}\eta^{\rho\sigma} - \eta^{\mu\rho}\eta^{\nu\sigma} + \eta^{\mu\sigma}\eta^{\nu\rho}\bigr),
\end{equation}
and show that the trace of any odd number of $\gamma$-matrices vanishes identically.
\item Compute the spin-averaged squared matrix element $\dfrac{1}{4}\sum_{\mathrm{spins}}|\mathcal{M}|^2$ for $e^-(p_1) + e^+(p_2) \to \mu^-(k_1) + \mu^+(k_2)$ in the high-energy ultrarelativistic limit ($m_e, m_\mu \ll \sqrt{s}$), and integrate over $4\pi$ solid angle to obtain the total cross section $\sigma_{\mathrm{tot}} = \dfrac{4\pi\alpha^2}{3s}$ ($\alpha = \dfrac{e^2}{4\pi}$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Because $(\gamma^5)^2 = \mathbf{I}_4$ and $\gamma^5 \gamma^\mu = -\gamma^\mu \gamma^5$, inserting $(\gamma^5)^2$ into the trace of an odd product $\gamma^{\mu_1}\cdots\gamma^{\mu_{2k+1}}$ gives
\begin{equation}
\operatorname{Tr}(\gamma^{\mu_1}\cdots\gamma^{\mu_{2k+1}}) = \operatorname{Tr}(\gamma^5 \gamma^{\mu_1}\cdots\gamma^{\mu_{2k+1}}\gamma^5) = (-1)^{2k+1}\operatorname{Tr}(\gamma^{\mu_1}\cdots\gamma^{\mu_{2k+1}}) = 0.
\end{equation}
For two matrices, $\operatorname{Tr}(\gamma^\mu\gamma^\nu) = \dfrac{1}{2}\operatorname{Tr}(\{\gamma^\mu,\gamma^\nu\}) = \eta^{\mu\nu}\operatorname{Tr}(\mathbf{I}_4) = 4\eta^{\mu\nu}$. For four matrices, commuting $\gamma^\mu$ rightward past $\gamma^\nu, \gamma^\rho, \gamma^\sigma$ using $\gamma^\mu\gamma^\alpha = 2\eta^{\mu\alpha} - \gamma^\alpha\gamma^\mu$ gives
\begin{equation}
\operatorname{Tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = 2\eta^{\mu\nu}\operatorname{Tr}(\gamma^\rho\gamma^\sigma) - 2\eta^{\mu\rho}\operatorname{Tr}(\gamma^\nu\gamma^\sigma) + 2\eta^{\mu\sigma}\operatorname{Tr}(\gamma^\nu\gamma^\rho) - \operatorname{Tr}(\gamma^\nu\gamma^\rho\gamma^\sigma\gamma^\mu).
\end{equation}
By cyclicity of the trace, the last term equals $-\operatorname{Tr}(\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma)$; moving it to the left and dividing by $2$ yields $4(\eta^{\mu\nu}\eta^{\rho\sigma} - \eta^{\mu\rho}\eta^{\nu\sigma} + \eta^{\mu\sigma}\eta^{\nu\rho})$.
\item The $s$-channel QED amplitude is $i\mathcal{M} = (-ie)^2\bigl[\bar{v}(p_2)\gamma^\mu u(p_1)\bigr]\dfrac{-i\eta_{\mu\nu}}{s}\bigl[\bar{u}(k_1)\gamma^\nu v(k_2)\bigr]$. Averaging over the $4$ initial spin states gives
\begin{equation}
\dfrac{1}{4}\sum_{\mathrm{spins}}|\mathcal{M}|^2 = \dfrac{e^4}{4s^2}\operatorname{Tr}(\not\!p_2 \gamma^\mu \not\!p_1 \gamma^\nu)\operatorname{Tr}(\not\!k_1 \gamma_\mu \not\!k_2 \gamma_\nu).
\end{equation}
Applying the four-gamma trace identity in the massless limit:
\begin{align}
L^{\mu\nu} := \operatorname{Tr}(\not\!p_2\gamma^\mu\not\!p_1\gamma^\nu) &= 4\bigl(p_2^\mu p_1^\nu + p_2^\nu p_1^\mu - (p_1\cdot p_2)\eta^{\mu\nu}\bigr), \\
M_{\mu\nu} := \operatorname{Tr}(\not\!k_1\gamma_\mu\not\!k_2\gamma_\nu) &= 4\bigl(k_{1\mu} k_{2\nu} + k_{1\nu} k_{2\mu} - (k_1\cdot k_2)\eta_{\mu\nu}\bigr).
\end{align}
Contracting $L^{\mu\nu}M_{\mu\nu}$ (noting $\eta^{\mu\nu}\eta_{\mu\nu} = 4$ cancels $-2(p_1\cdot p_2)(k_1\cdot k_2)$ with the $4$):
\begin{equation}
L^{\mu\nu}M_{\mu\nu} = 32\bigl[(p_1\cdot k_1)(p_2\cdot k_2) + (p_1\cdot k_2)(p_2\cdot k_1)\bigr] = 8(t^2 + u^2).
\end{equation}
In the CM frame ($t = -\dfrac{s}{2}(1-\cos\theta)$, $u = -\dfrac{s}{2}(1+\cos\theta)$), $\dfrac{1}{4}\sum|\mathcal{M}|^2 = e^4(1 + \cos^2\theta)$, so
\begin{equation}
\dfrac{d\sigma}{d\Omega_{\mathrm{CM}}} = \dfrac{1}{64\pi^2 s}\cdot e^4(1 + \cos^2\theta) = \dfrac{\alpha^2}{4s}(1 + \cos^2\theta) \implies \sigma_{\mathrm{tot}} = 2\pi\int_{-1}^1 d(\cos\theta)\,\dfrac{\alpha^2}{4s}(1+\cos^2\theta) = \dfrac{4\pi\alpha^2}{3s}.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[The Ward–Takahashi Identity & Photon Polarization Sums]
Let $\mathcal{M}^\mu(k)$ denote an amplitude with an external on-shell photon of momentum $k^\mu$ ($k^2 = 0$) stripped of its polarization vector $\epsilon_\mu(k)$, i.e., $\mathcal{M} = \epsilon_\mu^*(k)\mathcal{M}^\mu(k)$.
\begin{enumerate}
\item Using the Dirac propagator identity $\not\!k = (\not\!p + \not\!k - m) - (\not\!p - m)$ at a vertex insertion along an on-shell fermion line, prove explicitly at tree level (and explain in general via the Dyson–Schwinger path-integral identity for $\partial_\mu(\bar{\psi}\gamma^\mu\psi) = 0$) that **all external particles on-shell** implies the Ward identity $k_\mu \mathcal{M}^\mu(k) = 0$.
\item Suppose $k^\mu = (k^0, 0, 0, k^0)$ propagates along the $+z$-axis with two transverse polarizations $\epsilon^{(1)} = (0,1,0,0)$ and $\epsilon^{(2)} = (0,0,1,0)$. Using $k_\mu \mathcal{M}^\mu = 0$, prove why summing over the two physical transverse polarizations can be replaced inside $|\mathcal{M}|^2$ by
\begin{equation}
\sum_{\lambda=1,2}\epsilon_\mu^{(\lambda)}(k)\epsilon_\nu^{(\lambda)*}(k)\,\mathcal{M}^\mu \mathcal{M}^{\nu*} = -\eta_{\mu\nu}\mathcal{M}^\mu \mathcal{M}^{\nu*}.
\end{equation}
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Consider inserting an outgoing photon of momentum $k$ along an external fermion line carrying incoming momentum $p$ (so $(p+k)$ continues into the remainder of the diagram, or symmetrically from a fermion line exiting with $p'$):
\begin{equation}
\dfrac{i}{\not\!p + \not\!k - m}(-ie\not\!k)u(p) = e\,\dfrac{1}{\not\!p + \not\!k - m}\bigl[(\not\!p + \not\!k - m) - (\not\!p - m)\bigr]u(p) = e\,u(p),
\end{equation}
since $(\not\!p - m)u(p) = 0$ on shell! More generally, inserting $k_\mu (-ie\gamma^\mu) = e\bigl[S_F^{-1}(p+k) - S_F^{-1}(p)\bigr]$ into every internal fermion propagator segment of any Feynman graph creates a telescoping sum: adjacent $+e\,S_F^{-1}$ and $-e\,S_F^{-1}$ terms cancel pairwise across internal vertices, leaving only boundary terms proportional to $(\not\!p_{\mathrm{ext}} - m)u(p_{\mathrm{ext}}) = 0$ and $\bar{v}(p'_{\mathrm{ext}})(\not\!p'_{\mathrm{ext}} + m) = 0$ (or closed fermion loops whose shifted momentum integrals cancel in gauge-invariant regulators). Thus $k_\mu \mathcal{M}^\mu(k) = 0$ whenever all external fermions are on-shell. (In the path integral, varying $\psi \to e^{-ie\alpha(x)}\psi$ derives the exact off-shell **Ward–Takahashi identity** $k_\mu \Gamma^\mu(p+k, p) = S_F^{-1}(p+k) - S_F^{-1}(p)$.)
\item For $k^\mu = (k^0, 0, 0, k^0)$, $k_\mu \mathcal{M}^\mu = k^0(\mathcal{M}^0 - \mathcal{M}^3) = 0$ forces $\mathcal{M}^0 = \mathcal{M}^3$. Expanding the covariant contraction $-\eta_{\mu\nu}\mathcal{M}^\mu\mathcal{M}^{\nu*}$ yields
\begin{equation}
-\eta_{\mu\nu}\mathcal{M}^\mu\mathcal{M}^{\nu*} = -|\mathcal{M}^0|^2 + |\mathcal{M}^1|^2 + |\mathcal{M}^2|^2 + |\mathcal{M}^3|^2 = |\mathcal{M}^1|^2 + |\mathcal{M}^2|^2 = \sum_{\lambda=1,2}|\epsilon_\mu^{(\lambda)*}\mathcal{M}^\mu|^2,
\end{equation}
because the timelike and longitudinal contributions $-|\mathcal{M}^0|^2 + |\mathcal{M}^3|^2 = 0$ cancel identically! This guarantees that unphysical timelike/longitudinal photon modes decouple from QED S-matrix unitarity.
\end{enumerate}
\end{solution}`,
    tags: ['QED Traces', 'Ward Identity', 'Gauge Invariance'],
    status: 'published',
    createdAt: '2026-12-28T03:00:00.000Z',
    updatedAt: '2026-12-28T03:00:00.000Z',
  },
  {
    id: 'ps-038-dim-reg-msbar-renormalization-group',
    setCode: 'PS-038',
    title: r`Dimensional Regularization, $\overline{\text{MS}}$ Counterterms & Callan–Symanzik RG`,
    date: '2026-12-29',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Loop Corrections & Renormalization Group Flow',
    summary: r`Evaluating one-loop $\phi^4$ diagrams in $d = 4 - \epsilon$ dimensions via Wick rotation and Feynman parameters, extracting $\overline{\text{MS}}$ counterterms, and solving the Callan–Symanzik $\beta$-function flow.`,
    bodyTex: r`\section{Ultraviolet Divergences & Scale Dependence in $d = 4 - \epsilon$ Dimensions}

In $d = 4 - \epsilon$ spacetime dimensions, maintaining a dimensionless action $S = \int d^dx\,\bigl[\dfrac{1}{2}(\partial\phi_0)^2 - \dfrac{1}{2}m_0^2\phi_0^2 - \dfrac{\lambda_0}{4!}\phi_0^4\bigr]$ requires the bare scalar field dimension $[\phi_0] = \dfrac{d-2}{2} = 1 - \dfrac{\epsilon}{2}$ and bare coupling $\lambda_0 = \mu^\epsilon (\lambda + \delta_\lambda)$, introducing an arbitrary renormalization scale $\mu$.

\begin{problem}[One-Loop $\phi^4$ Vertex Integral in Dimensional Regularization]
Consider the $s$-channel one-loop "fish" diagram correcting the $4$-point function in $\lambda\phi^4$ theory, with external momenta $p_1 + p_2 = p_3 + p_4 =: P$ ($s = P^2$):
\begin{equation}
i\mathcal{M}_{1\text{-loop}}(s) = \dfrac{(-i\lambda_0)^2}{2}\int \dfrac{d^dk}{(2\pi)^d}\dfrac{i}{k^2 - m^2 + i\epsilon}\dfrac{i}{(k+P)^2 - m^2 + i\epsilon}.
\end{equation}
\begin{enumerate}
\item Combine the two propagators using Feynman's identity $\dfrac{1}{AB} = \int_0^1 dx\,\dfrac{1}{[x A + (1-x)B]^2}$, shift the loop momentum $\ell := k + xP$, and Wick rotate $\ell^0 = i\ell_E^0$ to obtain a $d$-dimensional Euclidean integral.
\item Using $\int \dfrac{d^d\ell_E}{(2\pi)^d}\dfrac{1}{(\ell_E^2 + \Delta)^2} = \dfrac{1}{(4\pi)^{d/2}}\Gamma\!\left(2 - \dfrac{d}{2}\right)\Delta^{d/2 - 2}$ and $\Gamma(\epsilon/2) = \dfrac{2}{\epsilon} - \gamma_E + \mathcal{O}(\epsilon)$, expand $i\mathcal{M}_{1\text{-loop}}(s)$ around $\epsilon = 4 - d \to 0$ and sum the $s$-, $t$-, and $u$-channel loops to determine the $\overline{\text{MS}}$ coupling counterterm $\delta_\lambda$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item With $A = (k+P)^2 - m^2 + i\epsilon$ and $B = k^2 - m^2 + i\epsilon$, the denominator becomes
\begin{equation}
x A + (1-x) B = k^2 + 2x\,k\cdot P + x P^2 - m^2 + i\epsilon = (k + xP)^2 - \bigl[m^2 - x(1-x)s\bigr] + i\epsilon.
\end{equation}
Defining $\ell := k + xP$ and $\Delta(s,x) := m^2 - x(1-x)s - i\epsilon$, Wick rotation $\ell^0 = i\ell_E^0$ gives $d^d\ell = i\,d^d\ell_E$ and $\ell^2 = -\ell_E^2$, so
\begin{equation}
i\mathcal{M}_{1\text{-loop}}(s) = \dfrac{\lambda_0^2}{2}\int_0^1 dx \int\dfrac{i\,d^d\ell_E}{(2\pi)^d}\dfrac{1}{(\ell_E^2 + \Delta)^2}.
\end{equation}
\item Substituting the master $d$-dimensional integral and setting $d = 4 - \epsilon$ with $\lambda_0 = \mu^\epsilon \lambda$:
\begin{equation}
i\mathcal{M}_{1\text{-loop}}(s) = \dfrac{i\lambda^2 \mu^\epsilon}{2(4\pi)^2}\int_0^1 dx\, \Gamma\!\left(\dfrac{\epsilon}{2}\right)\left(\dfrac{4\pi\mu^2}{\Delta(s,x)}\right)^{\epsilon/2}.
\end{equation}
Expanding $(4\pi\mu^2/\Delta)^{\epsilon/2} = 1 + \dfrac{\epsilon}{2}\ln\bigl(\dfrac{4\pi\mu^2}{\Delta}\bigr) + \mathcal{O}(\epsilon^2)$ and $\Gamma(\epsilon/2) = \dfrac{2}{\epsilon} - \gamma_E + \mathcal{O}(\epsilon)$ yields
\begin{equation}
i\mathcal{M}_{1\text{-loop}}(s) = \dfrac{i\lambda^2\mu^\epsilon}{32\pi^2}\left[\dfrac{2}{\epsilon} - \gamma_E + \ln(4\pi) - \int_0^1 dx\,\ln\!\left(\dfrac{m^2 - x(1-x)s - i\epsilon}{\mu^2}\right) + \mathcal{O}(\epsilon)\right].
\end{equation}
Summing the $s$-, $t$-, and $u$-channel diagrams multiplies the UV pole by $3$:
\begin{equation}
\mathcal{M}_{1\text{-loop}}^{\mathrm{UV}} = \dfrac{3\lambda^2 \mu^\epsilon}{32\pi^2}\left(\dfrac{2}{\epsilon} - \gamma_E + \ln 4\pi\right).
\end{equation}
In the **modified minimal subtraction ($\overline{\text{MS}}$)** scheme, the counterterm $-i\mu^\epsilon \delta_\lambda$ absorbs the universal combination $\dfrac{2}{\epsilon} - \gamma_E + \ln 4\pi$:
\begin{equation}
\delta_\lambda = \dfrac{3\lambda^2}{16\pi^2}\left(\dfrac{1}{\epsilon} + \dfrac{\ln(4\pi) - \gamma_E}{2}\right) \equiv \dfrac{3\lambda^2}{32\pi^2}\left(\dfrac{2}{\epsilon} - \gamma_E + \ln 4\pi\right).
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Callan–Symanzik $\beta$-Function & Running Coupling]
Because the bare coupling $\lambda_0 = \mu^\epsilon\bigl(\lambda(\mu) + \delta_\lambda(\lambda(\mu))\bigr)$ is strictly independent of the arbitrary renormalization scale $\mu$, i.e., $\mu\dfrac{d\lambda_0}{d\mu} = 0$:
\begin{enumerate}
\item Derive the one-loop $\beta$-function $\beta(\lambda) := \mu\dfrac{d\lambda}{d\mu}$ in the limit $\epsilon \to 0$ directly from $\lambda_0 = \mu^\epsilon\bigl(\lambda + \dfrac{c_1 \lambda^2}{\epsilon} + \mathcal{O}(\lambda^3)\bigr)$, verifying $\beta(\lambda) = +\dfrac{3\lambda^2}{16\pi^2}$ (and note why the one-loop field-strength anomalous dimension $\gamma_\phi$ vanishes in $\phi^4$).
\item Integrate the differential equation $\mu\dfrac{d\lambda}{d\mu} = \dfrac{3\lambda^2}{16\pi^2}$ from a reference scale $\mu_0$ to $\mu$, determine the scale of the **Landau pole**, and discuss what this implies for the UV vs. IR behavior of pure $\phi^4$ theory in $d = 4$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Differentiating $\ln\lambda_0 = \epsilon\ln\mu + \ln\!\left(\lambda + \dfrac{c_1\lambda^2}{\epsilon} + \cdots\right)$ with respect to $\ln\mu$ while holding $\lambda_0$ fixed gives
\begin{equation}
0 = \epsilon + \dfrac{1 + \dfrac{2c_1\lambda}{\epsilon}}{\lambda + \dfrac{c_1\lambda^2}{\epsilon}}\,\mu\dfrac{d\lambda}{d\mu} \implies \mu\dfrac{d\lambda}{d\mu} = -\epsilon\lambda + c_1\lambda^2 + \mathcal{O}(\epsilon\lambda^2, \lambda^3).
\end{equation}
Notice that the $1/\epsilon$ poles cancel automatically when matching orders in $\lambda$ (a crucial consistency check of renormalizability!). Taking $\epsilon \to 0$ with $c_1 = \dfrac{3}{16\pi^2}$ gives
\begin{equation}
\beta(\lambda) = \dfrac{3\lambda^2}{16\pi^2} > 0.
\end{equation}
At one loop, the only self-energy diagram in $\phi^4$ is the tadpole $-\dfrac{i\lambda}{2}\int \dfrac{d^dk}{(2\pi)^d}\dfrac{i}{k^2-m^2}$, which is independent of external momentum $p^2$. Hence $\left.\dfrac{d\Sigma}{dp^2}\right|_{1\text{-loop}} = 0$, giving $\delta_Z = 0$ and $\gamma_\phi = \dfrac{1}{2}\mu\dfrac{d\ln Z}{d\mu} = 0$ at one loop.
\item Separating variables $\dfrac{d\lambda}{\lambda^2} = \dfrac{3}{16\pi^2}d\ln\mu$ and integrating from $(\mu_0, \lambda_0 := \lambda(\mu_0))$ to $(\mu, \lambda(\mu))$ gives
\begin{equation}
\dfrac{1}{\lambda(\mu_0)} - \dfrac{1}{\lambda(\mu)} = \dfrac{3}{16\pi^2}\ln\!\left(\dfrac{\mu}{\mu_0}\right) \implies \lambda(\mu) = \dfrac{\lambda_0}{1 - \dfrac{3\lambda_0}{16\pi^2}\ln\!\left(\dfrac{\mu}{\mu_0}\right)}.
\end{equation}
As $\mu$ decreases toward the **infrared** ($\mu \to 0$), $\lambda(\mu) \to 0$ logarithmically (IR-free / Gaussian fixed point). Conversely, as $\mu$ increases into the **ultraviolet**, $\lambda(\mu)$ diverges at the **Landau pole**
\begin{equation}
\mu_{\mathrm{Landau}} = \mu_0 \exp\!\left(\dfrac{16\pi^2}{3\lambda_0}\right),
\end{equation}
signaling that pure $\lambda\phi^4$ theory in $d=4$ is only a consistent low-energy effective field theory (quantum triviality unless embedded in a UV-complete theory).
\end{enumerate}
\end{solution}`,
    tags: ['Dimensional Regularization', 'Renormalization Group', 'Landau Pole'],
    status: 'published',
    createdAt: '2026-12-29T03:00:00.000Z',
    updatedAt: '2026-12-29T03:00:00.000Z',
  },
  {
    id: 'ps-039-qed-vacuum-polarization-uehling',
    setCode: 'PS-039',
    title: r`QED Vacuum Polarization, Running $\alpha(Q^2)$ & the Uehling Potential`,
    date: '2026-12-30',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Radiative Corrections & Gauge-Invariant Regularization',
    summary: r`Evaluating the one-loop QED photon self-energy tensor $\Pi^{\mu\nu}(q)$ in dimensional regularization, proving gauge transversality $q_\mu\Pi^{\mu\nu}=0$, and deriving the running fine-structure constant and Uehling Coulomb shift.`,
    bodyTex: r`\section{Charge Screening by Virtual Electron–Positron Pairs}

Unlike pure scalar theory, QED radiative corrections dress the photon propagator via virtual $e^- e^+$ loops—the **vacuum polarization** tensor $i\Pi^{\mu\nu}(q)$. Maintaining $U(1)$ gauge invariance requires a regulator such as dimensional regularization that preserves the Ward identity $q_\mu \Pi^{\mu\nu}(q) = 0$, guaranteeing that the photon remains strictly massless at all loop orders.

\begin{problem}[One-Loop Vacuum Polarization Tensor & Transversality]
In $d = 4 - \epsilon$ dimensions with $\bar{e}_0 = \mu^{\epsilon/2} e$, the one-loop photon self-energy reads (including the fermionic loop minus sign):
\begin{equation}
i\Pi^{\mu\nu}(q) = (-1)(-ie\mu^{\epsilon/2})^2 \int \dfrac{d^dk}{(2\pi)^d}\operatorname{Tr}\!\left[\gamma^\mu\dfrac{i(\not\!k + m)}{k^2 - m^2 + i\epsilon}\gamma^\nu\dfrac{i(\not\!k + \not\!q + m)}{(k+q)^2 - m^2 + i\epsilon}\right].
\end{equation}
\begin{enumerate}
\item Introduce a Feynman parameter $x \in [0, 1]$, shift $\ell := k + xq$, and use symmetric integration ($\ell^\mu \to 0$, $\ell^\mu\ell^\nu \to \dfrac{\ell^2}{d}\eta^{\mu\nu}$) to evaluate the Dirac trace and cast $\Pi^{\mu\nu}(q)$ in the explicitly transverse form
\begin{equation}
\Pi^{\mu\nu}(q) = \bigl(q^2 \eta^{\mu\nu} - q^\mu q^\nu\bigr)\Pi(q^2).
\end{equation}
\item Integrate over Euclidean $\ell_E$ in $d = 4 - \epsilon$ dimensions to find the exact one-loop expression for $\Pi(q^2)$, identifying the UV pole in $\epsilon$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Combining the denominators gives $(k+xq)^2 - \Delta + i\epsilon$ with $\Delta := m^2 - x(1-x)q^2$. Setting $\ell = k + xq$, the numerator trace is
\begin{equation}
N^{\mu\nu} = \operatorname{Tr}\!\bigl[\gamma^\mu(\not\!\ell - x\not\!q + m)\gamma^\nu(\not\!\ell + (1-x)\not\!q + m)\bigr].
\end{equation}
Dropping odd powers of $\ell$ and odd products of $\gamma$-matrices (using $\operatorname{Tr}(\mathbf{I}) = 4$ in dim-reg trace conventions):
\begin{equation}
N^{\mu\nu} = 4\Bigl[2\ell^\mu\ell^\nu - \eta^{\mu\nu}\ell^2 - 2x(1-x)q^\mu q^\nu + \eta^{\mu\nu}\bigl(m^2 + x(1-x)q^2\bigr)\Bigr].
\end{equation}
Replacing $\ell^\mu\ell^\nu \to \dfrac{1}{d}\eta^{\mu\nu}\ell^2$ and Wick rotating $\ell^0 = i\ell_E^0$ ($\ell^2 = -\ell_E^2$, $d^d\ell = i\,d^d\ell_E$) yields
\begin{equation}
i\Pi^{\mu\nu}(q) = -4ie^2\mu^\epsilon\int_0^1 dx\int\dfrac{d^d\ell_E}{(2\pi)^d}\dfrac{\eta^{\mu\nu}\bigl[\left(1 - \dfrac{2}{d}\right)\ell_E^2 + m^2 + x(1-x)q^2\bigr] - 2x(1-x)q^\mu q^\nu}{(\ell_E^2 + \Delta)^2}.
\end{equation}
Evaluate the $\eta^{\mu\nu}$ coefficient using the $d$-dimensional identity $\int \dfrac{d^d\ell_E}{(2\pi)^d}\dfrac{\ell_E^2}{(\ell_E^2+\Delta)^2} = \dfrac{d/2}{1-d/2}\Delta\int\dfrac{d^d\ell_E}{(2\pi)^d}\dfrac{1}{(\ell_E^2+\Delta)^2}$:
\begin{equation}
\left(1 - \dfrac{2}{d}\right)\dfrac{d/2}{1 - d/2}\Delta = -\Delta = -m^2 + x(1-x)q^2.
\end{equation}
Adding $+m^2 + x(1-x)q^2$ cancels $m^2$ identically and leaves $+2x(1-x)q^2 \eta^{\mu\nu}$, combining with $-2x(1-x)q^\mu q^\nu$ into the exact **transverse** projector:
\begin{equation}
i\Pi^{\mu\nu}(q) = i\bigl(q^2 \eta^{\mu\nu} - q^\mu q^\nu\bigr)\left[-8e^2\mu^\epsilon \int_0^1 dx\, x(1-x)\int\dfrac{d^d\ell_E}{(2\pi)^d}\dfrac{1}{(\ell_E^2 + \Delta)^2}\right],
\end{equation}
satisfying $q_\mu \Pi^{\mu\nu}(q) = 0$ identically!
\item Performing the $d$-dimensional Euclidean integral and expanding around $d = 4 - \epsilon$:
\begin{equation}
\Pi(q^2) = -\dfrac{8e^2 \mu^\epsilon}{(4\pi)^{2-\epsilon/2}}\Gamma\!\left(\dfrac{\epsilon}{2}\right)\int_0^1 dx\,x(1-x)\,\Delta^{-\epsilon/2} = -\dfrac{e^2}{2\pi^2}\int_0^1 dx\, x(1-x)\left[\dfrac{2}{\epsilon} - \gamma_E + \ln\!\left(\dfrac{4\pi\mu^2}{m^2 - x(1-x)q^2}\right)\right].
\end{equation}
Since $\int_0^1 dx\,x(1-x) = \dfrac{1}{6}$, the UV divergence is $\Pi_{\mathrm{UV}} = -\dfrac{e^2}{12\pi^2}\left(\dfrac{2}{\epsilon} - \gamma_E + \ln 4\pi\right)$.
\end{enumerate}
\end{solution}

\begin{problem}[Running Fine-Structure Constant & the Uehling Potential]
Subtracting at on-shell momentum $q^2 = 0$ defines the physically renormalized vacuum polarization $\hat{\Pi}(q^2) := \Pi(q^2) - \Pi(0) = +\dfrac{2\alpha}{\pi}\int_0^1 dx\,x(1-x)\ln\!\left(1 - \dfrac{x(1-x)q^2}{m^2}\right)$, where $\alpha = e^2/(4\pi) \approx 1/137.036$.
\begin{enumerate}
\item Using Dyson resummation of the transverse propagator $G^{\mu\nu}(q) = \dfrac{-i\eta^{\mu\nu}}{q^2\bigl(1 - \hat{\Pi}(q^2)\bigr)}$ (up to gauge terms), define the effective running coupling $\alpha_{\mathrm{eff}}(Q^2) = \dfrac{\alpha}{1 - \hat{\Pi}(-Q^2)}$ at spacelike momentum $Q^2 := -q^2 \gg m^2$ and show it matches the QED $\beta$-function $\beta(e) = +\dfrac{e^3}{12\pi^2}$.
\item For static Coulomb scattering ($q^0 = 0$, $q^2 = -|\mathbf{q}|^2$) in the non-relativistic regime $|\mathbf{q}|^2 \ll m^2$, expand $\hat{\Pi}(-|\mathbf{q}|^2)$ to leading order in $|\mathbf{q}|^2/m^2$ and derive the corresponding **Uehling contact/short-range modification** $\delta V(r)$ to the Coulomb potential $V_0(r) = -\dfrac{\alpha}{r}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For $Q^2 = -q^2 \gg m^2$, $\ln\!\left(1 + \dfrac{x(1-x)Q^2}{m^2}\right) \approx \ln(Q^2/m^2) + \ln[x(1-x)]$, giving $\hat{\Pi}(-Q^2) > 0$:
\begin{equation}
\hat{\Pi}(-Q^2) \approx \dfrac{2\alpha}{\pi}\int_0^1 dx\,x(1-x)\ln\!\left(\dfrac{Q^2}{m^2}\right) - \dfrac{5\alpha}{9\pi} = \dfrac{\alpha}{3\pi}\left[\ln\!\left(\dfrac{Q^2}{m^2}\right) - \dfrac{5}{3}\right].
\end{equation}
Summing the 1PI geometric series $1 + \hat{\Pi} + \hat{\Pi}^2 + \cdots = (1 - \hat{\Pi})^{-1}$ increases the effective coupling at short distances ($Q^2 \gg m^2$):
\begin{equation}
\alpha_{\mathrm{eff}}(Q^2) = \dfrac{\alpha}{1 - \dfrac{\alpha}{3\pi}\ln\!\left(\dfrac{Q^2}{m^2}\right)} \implies Q\dfrac{d\alpha_{\mathrm{eff}}}{dQ} = \dfrac{2\alpha_{\mathrm{eff}}^2}{3\pi} \iff \mu\dfrac{de}{d\mu} = +\dfrac{e^3}{12\pi^2}.
\end{equation}
Physically, the quantum vacuum behaves as a dielectric medium: virtual $e^- e^+$ dipoles screen a bare test charge at large distances, so probing closer ($Q \to \infty$) penetrates the screening cloud and reveals a larger effective charge.
\item For $|\mathbf{q}|^2 \ll m^2$, expanding $\ln\bigl(1 + x(1-x)|\mathbf{q}|^2/m^2\bigr) \approx x(1-x)\dfrac{|\mathbf{q}|^2}{m^2}$ and integrating $\int_0^1 dx\,x^2(1-x)^2 = \dfrac{1}{30}$ gives
\begin{equation}
\hat{\Pi}(-|\mathbf{q}|^2) \approx \dfrac{2\alpha}{\pi}\dfrac{|\mathbf{q}|^2}{m^2}\int_0^1 dx\,x^2(1-x)^2 = \dfrac{\alpha}{15\pi}\dfrac{|\mathbf{q}|^2}{m^2}.
\end{equation}
Inserting this into the static potential Fourier transform $V(r) = -\int\dfrac{d^3q}{(2\pi)^3}\dfrac{4\pi\alpha}{|\mathbf{q}|^2}\bigl[1 + \hat{\Pi}(-|\mathbf{q}|^2)\bigr]e^{i\mathbf{q}\cdot\mathbf{r}}$ cancels the $|\mathbf{q}|^2$ denominator in the correction term:
\begin{equation}
\delta V(r) = -\dfrac{4\alpha^2}{15m^2}\int\dfrac{d^3q}{(2\pi)^3}e^{i\mathbf{q}\cdot\mathbf{r}} = -\dfrac{4\alpha^2}{15 m^2}\delta^{(3)}(\mathbf{r}) \qquad (\text{for } r \gg m^{-1}).
\end{equation}
This negative (attractive) Uehling contact term lowers the energy of $2S_{1/2}$ relative to $2P_{1/2}$ in hydrogen, contributing $-27\;\mathrm{MHz}$ to the classic Lamb shift!
\end{enumerate}
\end{solution}`,
    tags: ['Vacuum Polarization', 'Running Coupling', 'Uehling Potential'],
    status: 'published',
    createdAt: '2026-12-30T03:00:00.000Z',
    updatedAt: '2026-12-30T03:00:00.000Z',
  },
  {
    id: 'ps-040-yang-mills-faddeev-popov-asymptotic-freedom',
    setCode: 'PS-040',
    title: r`Yang–Mills Gauge Theory, Faddeev–Popov Ghosts & Asymptotic Freedom`,
    date: '2026-12-31',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Non-Abelian Gauge Fields, BRST & QCD',
    summary: r`Constructing $SU(N)$ Yang–Mills field strengths, deriving Faddeev–Popov ghost interactions and BRST invariance in covariant gauges, and analyzing gluon antiscreening and dimensional transmutation in QCD.`,
    bodyTex: r`\section{Non-Abelian Gauge Invariance & Quantum Chromodynamics}

Let $G = SU(N)$ have Hermitian Lie-algebra generators $T^a$ ($a = 1,\dots,N^2-1$) satisfying $[T^a, T^b] = i f^{abc} T^c$ and $\operatorname{Tr}(T^a T^b) = T_F\delta^{ab}$ in the fundamental representation ($T_F = 1/2$, $C_A = N$ in the adjoint). Under a local gauge transformation $U(x) = \exp(i\alpha^a(x)T^a)$, the covariant derivative $D_\mu = \partial_\mu - i g_s A_\mu^a T^a$ transforms as $D_\mu \to U D_\mu U^\dagger$.

\begin{problem}[Yang–Mills Field Strength, Faddeev–Popov Determinant & BRST Symmetry]
\begin{enumerate}
\item From the commutator $[D_\mu, D_\nu] = -i g_s F_{\mu\nu}^a T^a$, derive the explicit non-Abelian field strength $F_{\mu\nu}^a$ in terms of $A_\mu^a$ and structure constants $f^{abc}$, and verify why the Yang–Mills Lagrangian $\mathcal{L}_{\mathrm{YM}} = -\dfrac{1}{4}F_{\mu\nu}^a F^{a\,\mu\nu}$ contains cubic and quartic gluon self-interactions.
\item Apply the **Faddeev–Popov gauge-fixing procedure** in Lorenz gauge $G^a(A) = \partial^\mu A_\mu^a - \omega^a(x) = 0$ (averaging over $\omega^a$ with Gaussian width $\xi$) to show that the gauge-fixing determinant $\det\!\left(\dfrac{\delta G^a(A^\alpha)}{\delta \alpha^b}\right)$ introduces anticommuting scalar **ghost fields** $(c^a, \bar{c}^a)$ with Lagrangian
\begin{equation}
\mathcal{L}_{\mathrm{FP}} = -\dfrac{1}{2\xi}(\partial^\mu A_\mu^a)^2 + \bar{c}^a \bigl(-\partial^\mu D_\mu^{ab}\bigr)c^b, \qquad D_\mu^{ab} = \delta^{ab}\partial_\mu + g_s f^{acb} A_\mu^c.
\end{equation}
\item State the nilpotent **BRST transformation** ($\delta_B^2 = 0$) with Grassmann parameter $\theta$ on $A_\mu^a$, $\psi$, $c^a$, and $\bar{c}^a$ (using the Nakanishi–Lautrup auxiliary field $B^a$) and verify $\delta_B c^a = -\dfrac{1}{2}\theta g_s f^{abc} c^b c^c$ ensures $\delta_B^2 A_\mu^a = 0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Expanding $[D_\mu, D_\nu]\psi = [\partial_\mu - ig_s A_\mu, \partial_\nu - ig_s A_\nu]\psi$ yields
\begin{equation}
[D_\mu, D_\nu] = -ig_s\bigl(\partial_\mu A_\nu - \partial_\nu A_\mu - ig_s[A_\mu, A_\nu]\bigr) \implies F_{\mu\nu}^a = \partial_\mu A_\nu^a - \partial_\nu A_\mu^a + g_s f^{abc} A_\mu^b A_\nu^c.
\end{equation}
Squaring $F_{\mu\nu}^a F^{a\mu\nu}$ generates a quadratic kinetic term, an $\mathcal{O}(g_s)$ three-gluon derivative vertex $\propto g_s f^{abc}(\partial_\mu A_\nu^a)A^{b\mu}A^{c\nu}$, and an $\mathcal{O}(g_s^2)$ four-gluon contact vertex $\propto g_s^2 f^{abe}f^{cde} A_\mu^a A_\nu^b A^{c\mu} A^{d\nu}$ because gluons themselves carry color charge.
\item Under an infinitesimal gauge rotation $\delta A_\mu^a = D_\mu^{ab}\alpha^b$ (where $D_\mu^{ab} = \delta^{ab}\partial_\mu + g_s f^{acb} A_\mu^c$, since $(T^c_{\mathrm{adj}})_{ab} = -i f^{cab}$), the gauge condition shifts by
\begin{equation}
\dfrac{\delta G^a(A^\alpha)(x)}{\delta \alpha^b(y)} = \partial^\mu D_\mu^{ab}\,\delta^{(4)}(x-y).
\end{equation}
Inserting $1 = \int \mathcal{D}\alpha\,\delta(G(A^\alpha))\det\bigl(\dfrac{\delta G}{\delta\alpha}\bigr)$ into the path integral, factoring out the gauge-group volume $\int \mathcal{D}\alpha$, and integrating against $\exp\!\left(-\dfrac{i}{2\xi}\int d^4x\,(\omega^a)^2\right)$ yields the gauge-fixing term $-\dfrac{1}{2\xi}(\partial^\mu A_\mu^a)^2$ while expressing the determinant via Grassmann Berezin integration over complex adjoint scalars $c^a, \bar{c}^a$:
\begin{equation}
\det(-\partial^\mu D_\mu^{ab}) = \int \mathcal{D}\bar{c}\,\mathcal{D}c\,\exp\!\left(i\int d^4x\,\bar{c}^a (-\partial^\mu D_\mu^{ab}) c^b\right).
\end{equation}
\item Introducing the auxiliary field $B^a$ so $\mathcal{L}_{\mathrm{GF}} = \dfrac{\xi}{2}(B^a)^2 + B^a(\partial^\mu A_\mu^a)$, the BRST variations are
\begin{align}
s A_\mu^a &= D_\mu^{ab} c^b, \qquad s\psi = i g_s c^a T^a \psi, \\
s c^a &= -\dfrac{g_s}{2}f^{abc}c^b c^c, \qquad s\bar{c}^a = B^a, \qquad s B^a = 0.
\end{align}
Applying $s$ twice to $A_\mu^a$ as a graded odd derivation ($s^2 A_\mu^a = \partial_\mu(sc^a) + g_s f^{acb}(sA_\mu^c)c^b + g_s f^{acb}A_\mu^c(sc^b)$), the $\partial_\mu$ and $A_\mu$ terms cancel identically by antisymmetry of $f^{abc}$ and the Jacobi identity $f^{acd}f^{bde} + \text{cyclic} = 0$, proving $s^2 = 0$! Thus $\mathcal{L}_{\mathrm{GF}} + \mathcal{L}_{\mathrm{ghost}} = s\bigl[\bar{c}^a(\dfrac{\xi}{2}B^a + \partial^\mu A_\mu^a)\bigr]$ is BRST-exact, decoupling unphysical longitudinal gluons and ghosts from physical states.
\end{enumerate}
\end{solution}

\begin{problem}[Asymptotic Freedom & Dimensional Transmutation in QCD]
The Gross–Wilczek–Politzer one-loop $\beta$-function for $SU(N)$ Yang–Mills coupled to $n_f$ Dirac quark flavors is
\begin{equation}
\beta(g_s) := \mu\dfrac{dg_s}{d\mu} = -\dfrac{g_s^3}{16\pi^2}\,b_0, \qquad b_0 = \dfrac{11}{3}C_A - \dfrac{4}{3}T_F n_f \qquad (C_A = N,\; T_F = \dfrac{1}{2}).
\end{equation}
\begin{enumerate}
\item For real QCD ($N = 3$, $n_f = 6$), compute $b_0$, find the maximum number of flavors $n_f^{\max}$ preserving asymptotic freedom, and solve for the running strong coupling $\alpha_s(Q^2) := \dfrac{g_s^2(Q^2)}{4\pi}$ in terms of the **QCD scale** $\Lambda_{\mathrm{QCD}}$ (**dimensional transmutation**).
\item Explain physically (in terms of gluon vacuum polarization vs. Coulomb gauge orbital/paramagnetic spin interactions) why gluons generate a negative sign ($-\dfrac{11}{3}C_A$) leading to **antiscreening** rather than QED-like screening.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For $N = 3$ ($C_A = 3$) and $T_F = 1/2$:
\begin{equation}
b_0 = 11 - \dfrac{2}{3}n_f \implies \text{for } n_f = 6:\; b_0 = 11 - 4 = 7 > 0, \qquad n_f^{\max} = 16 \quad (\text{since } 11 - \dfrac{2}{3}n_f > 0 \iff n_f < 16.5).
\end{equation}
Converting $\mu \dfrac{dg_s}{d\mu} = -\dfrac{b_0 g_s^3}{16\pi^2}$ to $\alpha_s = \dfrac{g_s^2}{4\pi}$ gives $Q^2\dfrac{d\alpha_s}{dQ^2} = -\dfrac{b_0}{4\pi}\alpha_s^2$. Integrating:
\begin{equation}
\dfrac{1}{\alpha_s(Q^2)} - \dfrac{1}{\alpha_s(\mu_0^2)} = \dfrac{b_0}{4\pi}\ln\!\left(\dfrac{Q^2}{\mu_0^2}\right).
\end{equation}
Defining the renormalization-group-invariant scale $\Lambda_{\mathrm{QCD}} := \mu_0 \exp\!\left(-\dfrac{2\pi}{b_0\alpha_s(\mu_0^2)}\right)$ trades the dimensionless coupling $\alpha_s(\mu_0)$ for a single dimensionful mass scale (**dimensional transmutation**):
\begin{equation}
\alpha_s(Q^2) = \dfrac{4\pi}{b_0 \ln(Q^2/\Lambda_{\mathrm{QCD}}^2)} \xrightarrow{Q^2 \to \infty} 0,
\end{equation}
proving **asymptotic freedom**: quarks and gluons interact weakly at short distances ($Q \gg \Lambda_{\mathrm{QCD}} \approx 200\;\mathrm{MeV}$) while becoming strongly coupled in the infrared (**color confinement**).
\item In background-field or Coulomb gauge, the gluon contribution to $-b_0$ (the coefficient in $\beta(g_s) = -\dfrac{g_s^3}{16\pi^2}b_0$) splits into $+\dfrac{1}{3}C_A$ from **convective orbital** vacuum polarization (standard dielectric **screening** of color charges, identical in sign to $+\dfrac{4}{3}T_F n_f$ from quarks) and $-4 C_A$ from the **chromomagnetic dipole (spin-1)** coupling of transverse virtual gluons! Because a spin-1 gluon's paramagnetic alignment enhances the external chromoelectric field ($\dfrac{1}{3} - 4 = -\dfrac{11}{3}$, so $b_0 = +\dfrac{11}{3}C_A - \dfrac{4}{3}T_F n_f$), **paramagnetic antiscreening** overwhelms dielectric screening, spreading color flux outward and weakening the effective charge at short distances.
\end{enumerate}
\end{solution}`,
    tags: ['Yang-Mills', 'Faddeev-Popov Ghosts', 'Asymptotic Freedom'],
    status: 'published',
    createdAt: '2026-12-31T03:00:00.000Z',
    updatedAt: '2026-12-31T03:00:00.000Z',
  },
  {
    id: 'ps-041-goldstone-higgs-chiral-anomaly',
    setCode: 'PS-041',
    title: r`Goldstone's Theorem, the Higgs Mechanism & the Adler–Bell–Jackiw Anomaly`,
    date: '2027-01-01',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Spontaneous Symmetry Breaking & Quantum Anomalies',
    summary: r`Counting Goldstone modes under $O(N)\to O(N-1)$ symmetry breaking, deriving massive gauge bosons in the Abelian Higgs model ($R_\xi$ gauge), and obtaining the ABJ chiral anomaly via Fujikawa's path-integral Jacobian.`,
    bodyTex: r`\section{Symmetry Breaking & Quantum Non-Conservation of Classical Symmetries}

Modern gauge theories rest on two subtle ways a classical symmetry fails to appear directly in the particle spectrum: **spontaneous symmetry breaking** (the Lagrangian is invariant, while the vacuum $|\Omega\rangle$ is not) and **quantum anomalies** (the classical action is invariant, while the path-integral measure is not).

\begin{problem}[Goldstone's Theorem & the Abelian Higgs Mechanism]
\begin{enumerate}
\item Consider an $N$-component real scalar field $\boldsymbol{\Phi} = (\phi_1,\dots,\phi_N)^T$ with $O(N)$-symmetric potential $V(\boldsymbol{\Phi}) = -\dfrac{\mu^2}{2}\boldsymbol{\Phi}^2 + \dfrac{\lambda}{4}(\boldsymbol{\Phi}^2)^2$ ($\mu^2, \lambda > 0$). Expand around the vacuum expectation value $\langle\boldsymbol{\Phi}\rangle = (0,\dots,0,v)^T$, find $v$, and show explicitly that the spectrum contains $1$ massive Higgs-like radial mode and $\dim O(N) - \dim O(N-1) = N - 1$ **massless Nambu–Goldstone bosons**.
\item Couple a complex scalar $\phi$ to a $U(1)$ gauge field via $\mathcal{L} = -\dfrac{1}{4}F_{\mu\nu}F^{\mu\nu} + |(\partial_\mu - iqA_\mu)\phi|^2 - \lambda(|\phi|^2 - v^2/2)^2$. Parameterize $\phi(x) = \dfrac{v + h(x)}{\sqrt{2}}\,e^{i\pi(x)/v}$ (**polar / unitary gauge**), eliminate $\pi(x)$ by a gauge transformation $A_\mu \to A'_\mu = A_\mu - \dfrac{1}{qv}\partial_\mu\pi$, and determine the physical masses $M_A, M_h$ and degree-of-freedom count before and after symmetry breaking.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Minimizing $V(\boldsymbol{\Phi})$ sets $\boldsymbol{\Phi}_0^2 = v^2 = \dfrac{\mu^2}{\lambda}$. Expanding $\boldsymbol{\Phi}(x) = (\pi_1(x), \dots, \pi_{N-1}(x), v + \sigma(x))^T$ gives
\begin{equation}
\boldsymbol{\Phi}^2 - v^2 = 2v\sigma + \sigma^2 + \sum_{a=1}^{N-1}\pi_a^2.
\end{equation}
Rewriting $V(\boldsymbol{\Phi}) = \dfrac{\lambda}{4}(\boldsymbol{\Phi}^2 - v^2)^2 - \dfrac{\mu^4}{4\lambda}$ and expanding to quadratic order yields
\begin{equation}
V_{\mathrm{quad}} = \lambda v^2 \sigma^2 + 0 \cdot \sum_{a=1}^{N-1}\pi_a^2 \implies m_\sigma^2 = 2\lambda v^2 = 2\mu^2, \qquad m_{\pi_a}^2 = 0 \quad (a = 1,\dots,N-1).
\end{equation}
Because $O(N)$ has $\dfrac{1}{2}N(N-1)$ generators and the unbroken stabilizer $O(N-1)$ has $\dfrac{1}{2}(N-1)(N-2)$, there are $\dfrac{1}{2}N(N-1) - \dfrac{1}{2}(N-1)(N-2) = N - 1$ broken generators, matching the $N - 1$ massless Goldstone modes guaranteed by Goldstone's theorem.
\item Substituting $\phi = \dfrac{v+h}{\sqrt{2}}e^{i\pi/v}$ into the covariant derivative:
\begin{equation}
(\partial_\mu - iqA_\mu)\phi = \dfrac{e^{i\pi/v}}{\sqrt{2}}\left[\partial_\mu h - iq(v+h)\left(A_\mu - \dfrac{1}{qv}\partial_\mu\pi\right)\right].
\end{equation}
Performing the gauge transformation $A'_\mu := A_\mu - \dfrac{1}{qv}\partial_\mu\pi$ leaves $F'_{\mu\nu} = F_{\mu\nu}$ invariant and removes $\pi(x)$ completely from $\mathcal{L}$ (**unitary gauge**):
\begin{equation}
\mathcal{L} = -\dfrac{1}{4}F'_{\mu\nu}F'^{\mu\nu} + \dfrac{1}{2}(q v)^2 A'_\mu A'^\mu + \dfrac{1}{2}(\partial_\mu h)^2 - \lambda v^2 h^2 + \mathcal{L}_{\mathrm{int}}(h, A').
\end{equation}
Reading off the quadratic terms gives a **massive spin-1 vector boson** with $M_A = |q|v$ and a **massive Higgs boson** with $M_h = \sqrt{2\lambda}\,v$. Counting physical degrees of freedom:
\begin{itemize}
\item Before SSB: $2$ (complex scalar $\phi$) $+$ $2$ (massless photon polarizations) $= 4$.
\item After SSB: $1$ (real scalar $h$) $+$ $3$ (massive vector: $2$ transverse $+$ $1$ longitudinal eaten Goldstone $\pi$) $= 4$.
\end{itemize}
\end{enumerate}
\end{solution}

\begin{problem}[Fujikawa's Derivation of the ABJ Chiral Anomaly]
Consider a massless Dirac fermion coupled to a classical background electromagnetic field $A_\mu(x)$, with Euclidean Dirac operator $\not\!\!D_E = \gamma_E^\mu(\partial_\mu + ieA_\mu)$ (Hermitian $\not\!\!D_E^\dagger = \not\!\!D_E$ with orthonormal eigenmodes $\not\!\!D_E \varphi_n = \lambda_n \varphi_n$). Under a local chiral transformation $\psi(x) \to e^{i\alpha(x)\gamma_5}\psi(x)$, $\bar{\psi}(x) \to \bar{\psi}(x)e^{i\alpha(x)\gamma_5}$:
\begin{enumerate}
\item Show classically via Noether's theorem that the axial current $J_5^\mu := \bar{\psi}\gamma^\mu\gamma^5\psi$ satisfies $\partial_\mu J_5^\mu = 2im\,\bar{\psi}\gamma^5\psi$ (vanishing for $m = 0$).
\item Following Fujikawa's method, expand $\psi = \sum_n a_n \varphi_n$ and compute the regulated Jacobian $\ln J[\alpha] = -2i\int d^4x\,\alpha(x)\lim_{M\to\infty}\sum_n \varphi_n^\dagger(x)\gamma_5 e^{-\lambda_n^2/M^2}\varphi_n(x)$ using $\not\!\!D_E^2 = D_E^2 + \dfrac{e}{2}\sigma_E^{\mu\nu}F_{\mu\nu}$ (where $\sigma_E^{\mu\nu} = \dfrac{i}{2}[\gamma_E^\mu,\gamma_E^\nu]$) to derive the Minkowski **Adler–Bell–Jackiw (ABJ) chiral anomaly**:
\begin{equation}
\partial_\mu J_5^\mu = -\dfrac{e^2}{16\pi^2}\epsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma} \qquad (\epsilon^{0123} = +1),
\end{equation}
and explain briefly why this non-conservation governs the neutral pion decay $\pi^0 \to \gamma\gamma$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Varying $S = \int d^4x\,\bar{\psi}(i\not\!\!D - m)\psi$ under $\delta\psi = i\alpha(x)\gamma^5\psi$ and $\delta\bar{\psi} = i\alpha(x)\bar{\psi}\gamma^5$ (noting $\{\gamma^\mu, \gamma^5\} = 0$, so $\bar{\psi}\gamma^5\gamma^\mu\psi = -\bar{\psi}\gamma^\mu\gamma^5\psi$):
\begin{equation}
\delta S = \int d^4x\,\bigl[-(\partial_\mu\alpha)\bar{\psi}\gamma^\mu\gamma^5\psi - 2im\alpha\,\bar{\psi}\gamma^5\psi\bigr] = \int d^4x\,\alpha(x)\bigl(\partial_\mu J_5^\mu - 2im\,\bar{\psi}\gamma^5\psi\bigr),
\end{equation}
so on-shell classical invariance gives $\partial_\mu J_5^\mu = 2im\,\bar{\psi}\gamma^5\psi = 0$ at $m = 0$.
\item Because Grassmann integration measures transform inversely ($d a'_n = C_{nm}^{-1} d a_m$), shifting both $\psi$ and $\bar{\psi}$ by $e^{i\alpha\gamma_5}$ multiplies $\mathcal{D}\bar{\psi}\mathcal{D}\psi$ by $\det(e^{-i\alpha\gamma_5})^2 = \exp\!\left(-2i\int d^4x\,\alpha(x)\mathcal{A}(x)\right)$, where the regulated trace is
\begin{equation}
\mathcal{A}(x) = \lim_{M\to\infty}\operatorname{Tr}\!\left[\gamma_5 \exp\!\left(-\dfrac{\not\!\!D_E^2}{M^2}\right)\delta^{(4)}(x-y)\right]_{y\to x}.
\end{equation}
Using $\not\!\!D_E^2 = D_E^2 + \dfrac{e}{2}\sigma_E^{\mu\nu}F_{\mu\nu}$ (with $[\gamma_E^\mu, \gamma_E^\nu]\to 2\sigma_E^{\mu\nu}/i$ and $[D_\mu, D_\nu] = ie F_{\mu\nu}$) and plane-wave resolution $\delta^{(4)}(x-y) = \int \dfrac{d^4k}{(2\pi)^4}e^{ik\cdot(x-y)}$, only terms with at least four gamma matrices survive $\operatorname{Tr}(\gamma_5 \cdots)$! Thus the leading non-vanishing contribution comes from expanding $\exp\!\left(-\dfrac{e}{2M^2}\sigma_E^{\mu\nu}F_{\mu\nu}\right)$ to **second order**:
\begin{equation}
\mathcal{A}(x) = \lim_{M\to\infty}\dfrac{1}{2!}\left(\dfrac{e}{2M^2}\right)^2 F_{\mu\nu}F_{\rho\sigma}\operatorname{Tr}\!\left(\gamma_5 \dfrac{i}{2}[\gamma_E^\mu,\gamma_E^\nu]\dfrac{i}{2}[\gamma_E^\rho,\gamma_E^\sigma]\right)\int\dfrac{d^4k}{(2\pi)^4}e^{-k^2/M^2}.
\end{equation}
Evaluating the Euclidean Gaussian integral $\int \dfrac{d^4k}{(2\pi)^4}e^{-k^2/M^2} = \dfrac{M^4}{16\pi^2}$ cancels $M^{-4}$ identically! Rotating back to Minkowski signature (where $\operatorname{Tr}(\gamma^5\gamma^\mu\gamma^\nu\gamma^\rho\gamma^\sigma) = -4i\epsilon^{\mu\nu\rho\sigma}$ with $\epsilon^{0123} = +1$ and Euclidean $d^4x_E \to i d^4x$) yields the exact quantum anomaly:
\begin{equation}
\partial_\mu J_5^\mu = -\dfrac{e^2}{16\pi^2}\epsilon^{\mu\nu\rho\sigma}F_{\mu\nu}F_{\rho\sigma} = \dfrac{e^2}{2\pi^2}\,\mathbf{E}\cdot\mathbf{B}.
\end{equation}
In QCD, the neutral pion $\pi^0$ is the Goldstone boson of broken $SU(2)_A$ chiral symmetry associated with $J_5^{\mu\,3}$; without the ABJ anomaly, Sutherland–Veltman's low-energy theorem would strongly suppress $\pi^0 \to \gamma\gamma$. Including the anomaly with $N_c = 3$ quark colors matches the observed $\pi^0 \to \gamma\gamma$ decay rate within a few percent, providing classic experimental proof of $N_c = 3$.
\end{enumerate}
\end{solution}`,
    tags: ['Higgs Mechanism', 'Goldstone Theorem', 'Chiral Anomaly'],
    status: 'published',
    createdAt: '2027-01-01T03:00:00.000Z',
    updatedAt: '2027-01-01T03:00:00.000Z',
  },

  {
    id: 'ps-042-hohenberg-kohn-levy-lieb-derivative-discontinuity',
    setCode: 'PS-042',
    title: r`Hohenberg–Kohn Theorems, Levy–Lieb Search & the Derivative Discontinuity`,
    date: '2027-01-02',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Foundations of Density Functional Theory · Exact Theorems',
    summary: r`Extending Hohenberg–Kohn uniqueness via the Levy–Lieb constrained search over $N$-representable wavefunctions, constructing Lieb's convex conjugate functional, and proving PPLB piecewise linearity and the $\Delta_{\mathrm{xc}}$ jump.`,
    bodyTex: r`\section{Exact Variational Foundations & Fractional Electron Number}

In electronic structure theory, the $N$-electron Born–Oppenheimer Hamiltonian is $\hat{H}_v = \hat{T} + \hat{V}_{ee} + \sum_{i=1}^N v(\mathbf{r}_i)$, where the external potential $v(\mathbf{r})$ enters solely through $\int v(\mathbf{r})\rho(\mathbf{r})\,d^3r$. Conceptual DFT rests on the differentiability and convexity properties of the exact ground-state functional $E[N, v(\mathbf{r})]$.

\begin{problem}[Levy–Lieb Constrained Search & Convex Legendre Conjugate]
\begin{enumerate}
\item Prove the first Hohenberg–Kohn theorem by reductio ad absurdum: show that two external potentials $v_1(\mathbf{r})$ and $v_2(\mathbf{r})$ differing by more than an additive constant cannot share the same non-degenerate ground-state density $\rho(\mathbf{r})$.
\item Explain why the original HK domain ($v$-representable densities) is restrictive, define the Levy–Lieb constrained-search functional
\begin{equation}
F_{\mathrm{LL}}[\rho] := \inf_{\Psi \to \rho} \langle \Psi | \hat{T} + \hat{V}_{ee} | \Psi \rangle,
\end{equation}
over antisymmetric $N$-representable wavefunctions $\Psi \in \mathcal{W}_N$ yielding $\rho$, and show how $E_0[v] = \inf_{\rho \in \mathcal{I}_N} \bigl\{F_{\mathrm{LL}}[\rho] + \int v(\mathbf{r})\rho(\mathbf{r})\,d^3r\bigr\}$ resolves degenerate ground states cleanly.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Suppose $v_1(\mathbf{r})$ and $v_2(\mathbf{r})$ ($v_1 - v_2 \neq \text{const}$) produce normalized non-degenerate ground states $\Psi_1 \neq \Psi_2$ sharing the same electron density $\rho(\mathbf{r})$. By the Rayleigh–Ritz variational principle with strict inequality for non-degenerate ground states:
\begin{align}
E_1 &= \langle \Psi_1 | \hat{H}_{v_1} | \Psi_1 \rangle < \langle \Psi_2 | \hat{H}_{v_1} | \Psi_2 \rangle \\
&= E_2 + \int \bigl(v_1(\mathbf{r}) - v_2(\mathbf{r})\bigr)\rho(\mathbf{r})\,d^3r, \\
E_2 &= \langle \Psi_2 | \hat{H}_{v_2} | \Psi_2 \rangle < \langle \Psi_1 | \hat{H}_{v_2} | \Psi_1 \rangle \\
&= E_1 + \int \bigl(v_2(\mathbf{r}) - v_1(\mathbf{r})\bigr)\rho(\mathbf{r})\,d^3r.
\end{align}
Adding the two strict inequalities cancels the potential integrals identically and yields $E_1 + E_2 < E_1 + E_2$, a contradiction! Thus $\rho$ uniquely determines $v(\mathbf{r})$ up to an additive constant, and hence determines $\hat{H}_v$ and all ground- and excited-state observables.
\item Not every smooth non-negative density integrating to $N$ arises as a ground state of a local potential ($v$-representability fails even for certain weighted combinations of degenerate states). By contrast, any non-negative density with $\sqrt{\rho} \in H^1(\mathbb{R}^3)$ and $\int \rho\,d^3r = N$ is $N$-representable by an antisymmetric wavefunction (Harriman construction). Splitting the variational search into an inner search over $\Psi \to \rho$ and an outer search over $\rho$:
\begin{align}
E_0[v] &= \inf_{\Psi \in \mathcal{W}_N} \langle \Psi | \hat{T} + \hat{V}_{ee} + \hat{V}_{\mathrm{ext}} | \Psi \rangle \\
&= \inf_{\rho \in \mathcal{I}_N} \left\{\inf_{\Psi \to \rho}\langle\Psi|\hat{T}+\hat{V}_{ee}|\Psi\rangle + \int v(\mathbf{r})\rho(\mathbf{r})\,d^3r\right\},
\end{align}
defines $F_{\mathrm{LL}}[\rho]$ on all $\mathcal{I}_N$ without assuming non-degeneracy or $v$-representability. (Its convex hull, Lieb's Legendre transform $F_L[\rho] = \sup_v \{E_0[v] - \int v\rho\,d^3r\}$, extends seamlessly to ensemble density matrices $\hat{\Gamma}$ needed for fractional $N$.)
\end{enumerate}
\end{solution}

\begin{problem}[PPLB Ensemble Piecewise Linearity & Derivative Discontinuity]
Consider an open $T \to 0$ quantum system coupled to an electron reservoir at chemical potential $\mu$, modeled by the zero-temperature grand-canonical ensemble $\hat{\Gamma} = (1 - \omega)|N_0\rangle\langle N_0| + \omega|N_0 + 1\rangle\langle N_0 + 1|$ for fractional electron number $N = N_0 + \omega$ ($0 \le \omega \le 1$, assuming convexity $E(N_0 + 1) + E(N_0 - 1) - 2E(N_0) = \mathrm{IE} - \mathrm{EA} > 0$).
\begin{enumerate}
\item Prove that the zero-temperature ensemble energy $E(N)$ is strictly **piecewise linear** between consecutive integers, and compute the left and right one-sided chemical potentials $\mu^- = \left(\dfrac{\partial E}{\partial N}\right)_v^-$ and $\mu^+ = \left(\dfrac{\partial E}{\partial N}\right)_v^+$ at $N = N_0$.
\item Explain why the exact Kohn–Sham HOMO eigenvalue equals $-\mathrm{IE}$ on $(N_0 - 1, N_0)$ and $-\mathrm{EA}$ on $(N_0, N_0 + 1)$, jumping abruptly by the **exchange-correlation derivative discontinuity** $\Delta_{\mathrm{xc}}$ across integer $N_0$:
\begin{equation}
\mathrm{IE} - \mathrm{EA} = (\varepsilon_{\mathrm{LUMO}}^{\mathrm{KS}} - \varepsilon_{\mathrm{HOMO}}^{\mathrm{KS}}) + \Delta_{\mathrm{xc}}.
\end{equation}
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Minimizing $\operatorname{Tr}(\hat{\Gamma}\hat{H}_v)$ subject to $\operatorname{Tr}(\hat{\Gamma}\hat{N}) = N_0 + \omega$ and $\sum_M p_M = 1$ ($p_M \ge 0$) when $E(M)$ is strictly convex ($E(N_0+1) - E(N_0) > E(N_0) - E(N_0-1)$) concentrates probability weight solely onto the two adjacent integer ground states $N_0$ and $N_0 + 1$ ($p_{N_0} = 1 - \omega$, $p_{N_0+1} = \omega$):
\begin{equation}
E(N_0 + \omega) = (1 - \omega)E(N_0) + \omega E(N_0 + 1) = E(N_0) - \omega\,\mathrm{EA}(N_0),
\end{equation}
and symmetrically on $[N_0 - 1, N_0]$ with $N = N_0 - \delta$ ($0 \le \delta \le 1$): $E(N_0 - \delta) = E(N_0) + \delta\,\mathrm{IE}(N_0)$. Differentiating on either side of $N_0$ gives exact straight-line slopes:
\begin{equation}
\mu^- = \lim_{\delta \to 0^+} \dfrac{E(N_0) - E(N_0-\delta)}{\delta} = -\mathrm{IE}, \qquad \mu^+ = \lim_{\omega \to 0^+} \dfrac{E(N_0+\omega) - E(N_0)}{\omega} = -\mathrm{EA},
\end{equation}
so $\mu(N)$ is a staircase function jumping by $\mu^+ - \mu^- = \mathrm{IE} - \mathrm{EA} > 0$ at every integer $N_0$ (meaning exact $\left(\partial^2 E/\partial N^2\right)_v = (\mathrm{IE} - \mathrm{EA})\delta(N - N_0)$ in the zero-temperature PPLB limit, whereas smooth quadratic interpolation yields finite $\eta_{\mathrm{PP}} = \mathrm{IE} - \mathrm{EA}$).
\item By Janak's theorem, $\dfrac{\partial E}{\partial n_i} = \varepsilon_i^{\mathrm{KS}}$ for the highest partially occupied Kohn–Sham orbital. Approaching $N_0$ from below ($N_0 - 0^+$), the fractional occupation resides in the $N_0$-electron HOMO, pinning $\varepsilon_{\mathrm{HOMO}}^{\mathrm{KS}}(N_0^-) = \mu^- = -\mathrm{IE}$. Approaching from above ($N_0 + 0^+$), the $(N_0+1)$-th orbital (LUMO of the $N_0$-electron potential) begins filling, pinning $\varepsilon_{\mathrm{HOMO}}^{\mathrm{KS}}(N_0^+) = \mu^+ = -\mathrm{EA}$. Because the Hartree and external potentials vary continuously across $N_0$, the Kohn–Sham exchange-correlation potential $v_{\mathrm{xc}}(\mathbf{r})$ must shift uniformly by a spatially constant step $\Delta_{\mathrm{xc}}$ on crossing $N_0$:
\begin{equation}
\varepsilon_{\mathrm{HOMO}}^{\mathrm{KS}}(N_0^+) = \varepsilon_{\mathrm{LUMO}}^{\mathrm{KS}}(N_0^-) + \Delta_{\mathrm{xc}} \implies \mathrm{IE} - \mathrm{EA} = (\varepsilon_{\mathrm{LUMO}}^{\mathrm{KS}} - \varepsilon_{\mathrm{HOMO}}^{\mathrm{KS}}) + \Delta_{\mathrm{xc}}.
\end{equation}
Standard semilocal functionals (LDA/GGA) miss $\Delta_{\mathrm{xc}}$, systematically underestimating fundamental band gaps and causing delocalization (fractional-charge) errors.
\end{enumerate}
\end{solution}`,
    tags: ['Hohenberg-Kohn', 'Levy-Lieb', 'Derivative Discontinuity'],
    status: 'published',
    createdAt: '2027-01-02T03:00:00.000Z',
    updatedAt: '2027-01-02T03:00:00.000Z',
  },
  {
    id: 'ps-043-electronegativity-equalization-eem-charge-transfer',
    setCode: 'PS-043',
    title: r`Sanderson Electronegativity Equalization, Parr–Pearson $\Delta N$ & Mortier EEM`,
    date: '2027-01-03',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Charge Transfer & Equalization Models',
    summary: r`Deriving Parr–Pearson donor–acceptor electron transfer $\Delta N$ and stabilization energy $\Delta E_{\mathrm{CT}}$ for \ce{NH3 + BF3}, and solving Mortier's distance-dependent Electronegativity Equalization Method (EEM) with Coulomb coupling $J_{AB}$.`,
    bodyTex: r`\section{Chemical Potential Equalization & Interatomic Electrostatic Coupling}

When two isolated chemical fragments $A$ and $B$ approach to form a complex $A\text{–}B$, electrons flow from the higher chemical potential (lower Mulliken electronegativity $\chi = -\mu$) to the lower chemical potential until a unified molecular chemical potential $\mu_{\mathrm{eq}}$ is reached—Sanderson's **Electronegativity Equalization Principle**.

\begin{problem}[Parr–Pearson Donor–Acceptor Charge Transfer in \ce{NH3 -> BF3}]
In the isolated-fragment parabolic energy expansion (Parr–Pearson convention $\eta = \mathrm{IE} - \mathrm{EA}$), fragments $A$ and $B$ have ground-state energies $E_X(\Delta N_X) = E_X^0 + \mu_X^0 \Delta N_X + \dfrac{1}{2}\eta_X (\Delta N_X)^2$.
\begin{enumerate}
\item Enforcing total electron conservation $\Delta N_B = -\Delta N_A =: \Delta N > 0$ (electron flow $A \to B$), minimize $E_{\mathrm{tot}}(\Delta N) = E_A(-\Delta N) + E_B(+\Delta N)$ to derive the exact Parr–Pearson charge transfer $\Delta N$ and second-order charge-transfer stabilization $\Delta E_{\mathrm{CT}}$:
\begin{equation}
\Delta N = \dfrac{\mu_A^0 - \mu_B^0}{\eta_A + \eta_B}, \qquad \Delta E_{\mathrm{CT}} = -\dfrac{(\mu_A^0 - \mu_B^0)^2}{2(\eta_A + \eta_B)}.
\end{equation}
\item Evaluate $\mu^0$, $\eta$, $\Delta N$, and $\Delta E_{\mathrm{CT}}$ (in $\mathrm{eV}$ and $\mathrm{kJ\,mol^{-1}}$) for Lewis adduct formation $\ce{NH3} + \ce{BF3} \to \ce{H3N-BF3}$, given vertical values $\mathrm{IE}(\ce{NH3}) = 10.07\;\mathrm{eV}$, $\mathrm{EA}(\ce{NH3}) = -0.56\;\mathrm{eV}$, $\mathrm{IE}(\ce{BF3}) = 15.56\;\mathrm{eV}$, and $\mathrm{EA}(\ce{BF3}) = -0.78\;\mathrm{eV}$ ($1\;\mathrm{eV} = 96.485\;\mathrm{kJ\,mol^{-1}}$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Writing the total energy change upon transferring $\Delta N$ electrons from $A$ to $B$ ($\Delta N_A = -\Delta N$, $\Delta N_B = +\Delta N$):
\begin{equation}
\Delta E(\Delta N) = \bigl(\mu_B^0 - \mu_A^0\bigr)\Delta N + \dfrac{1}{2}\bigl(\eta_A + \eta_B\bigr)(\Delta N)^2.
\end{equation}
Setting $\dfrac{d\,\Delta E}{d(\Delta N)} = 0$ equalizes the instantaneous fragment chemical potentials $\mu_A(-\Delta N) = \mu_A^0 - \eta_A \Delta N$ and $\mu_B(+\Delta N) = \mu_B^0 + \eta_B \Delta N$:
\begin{equation}
\mu_B^0 - \mu_A^0 + (\eta_A + \eta_B)\Delta N = 0 \implies \Delta N = \dfrac{\mu_A^0 - \mu_B^0}{\eta_A + \eta_B} = \dfrac{\chi_B^0 - \chi_A^0}{\eta_A + \eta_B}.
\end{equation}
Substituting $\Delta N$ back into $\Delta E$ yields the universal exothermic charge-transfer stabilization:
\begin{equation}
\Delta E_{\mathrm{CT}} = (\mu_B^0 - \mu_A^0)\dfrac{\mu_A^0 - \mu_B^0}{\eta_A + \eta_B} + \dfrac{1}{2}\dfrac{(\mu_A^0 - \mu_B^0)^2}{\eta_A + \eta_B} = -\dfrac{(\mu_A^0 - \mu_B^0)^2}{2(\eta_A + \eta_B)}.
\end{equation}
\item Computing the global descriptors for $\ce{NH3}$ ($A$) and $\ce{BF3}$ ($B$):
\begin{align}
\mu_A^0 &= -\dfrac{10.07 - 0.56}{2} = -4.755\;\mathrm{eV}, \qquad \eta_A = 10.07 - (-0.56) = 10.63\;\mathrm{eV}, \\
\mu_B^0 &= -\dfrac{15.56 - 0.78}{2} = -7.390\;\mathrm{eV}, \qquad \eta_B = 15.56 - (-0.78) = 16.34\;\mathrm{eV}.
\end{align}
Thus $\mu_A^0 - \mu_B^0 = +2.635\;\mathrm{eV}$ and $\eta_A + \eta_B = 26.97\;\mathrm{eV}$, giving
\begin{align}
\Delta N &= \dfrac{2.635}{26.97} = 0.0977\;e^- \quad (\text{from }\ce{NH3}\text{ to }\ce{BF3}), \\
\Delta E_{\mathrm{CT}} &= -\dfrac{(2.635)^2}{2(26.97)} = -0.1287\;\mathrm{eV} \approx -12.4\;\mathrm{kJ\,mol^{-1}}.
\end{align}
Notice that $\Delta E_{\mathrm{CT}}$ represents only the purely covalent/charge-transfer component at $R \to \infty$; adding the strong dipole–quadrupole/electrostatic Madelung attraction at the $1.60\;\text{\AA}$ $\ce{N-B}$ bond accounts for the full $\sim 70\;\mathrm{kJ\,mol^{-1}}$ binding energy.
\end{enumerate}
\end{solution}

\begin{problem}[Mortier's Electronegativity Equalization Method (EEM) with Finite Coulomb Coupling]
In Mortier's EEM for an $n$-site molecule with net partial charges $q_i = -\Delta N_i$ constrained by $\sum_{i=1}^n q_i = Q_{\mathrm{tot}}$, the energy includes explicit intersite electrostatic interactions $J_{ij}$ ($J_{ii} = \eta_i^0$):
\begin{equation}
E(\mathbf{q}) = \sum_{i=1}^n \left(E_i^0 + \chi_i^0 q_i + \dfrac{1}{2}\eta_i^0 q_i^2\right) + \dfrac{1}{2}\sum_{i \neq j} J_{ij}\, q_i q_j.
\end{equation}
\begin{enumerate}
\item Using a Lagrange multiplier $\bar{\chi} = -\mu_{\mathrm{mol}}$ for the charge constraint $\sum_i q_i = Q_{\mathrm{tot}}$, derive the linear $(n+1)\times(n+1)$ EEM matrix equation determining all atomic charges $\{q_i\}$ and the equalized molecular electronegativity $\bar{\chi}$.
\item Solve the $n = 2$ neutral case ($Q_{\mathrm{tot}} = 0$, $q_A = -q_B = q$) with point-charge coupling $J_{AB} = \dfrac{14.40}{R_{AB}}\;\mathrm{eV}$ at $R_{AB} = 2.00\;\text{\AA}$ ($J_{AB} = 7.20\;\mathrm{eV}$) using the $\ce{NH3}/\ce{BF3}$ parameters above, and explain why $J_{AB} > 0$ **increases** charge transfer relative to the infinite-separation Parr–Pearson formula.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Forming the Lagrangian $\mathcal{L}(\mathbf{q}, \bar{\chi}) = E(\mathbf{q}) - \bar{\chi}\left(\sum_{i=1}^n q_i - Q_{\mathrm{tot}}\right)$ and setting $\dfrac{\partial \mathcal{L}}{\partial q_i} = 0$ for each $i = 1, \dots, n$:
\begin{equation}
\chi_i(\mathbf{q}) = \chi_i^0 + \eta_i^0 q_i + \sum_{j \neq i} J_{ij} q_j = \bar{\chi}, \qquad \sum_{i=1}^n q_i = Q_{\mathrm{tot}}.
\end{equation}
In block matrix form (negating the charge-conservation row to preserve symmetry since $J_{ij} = J_{ji}$), this gives the symmetric $(n+1)\times(n+1)$ linear system:
\begin{equation}
\begin{pmatrix} \eta_1^0 & J_{12} & \cdots & J_{1n} & -1 \\ J_{21} & \eta_2^0 & \cdots & J_{2n} & -1 \\ \vdots & \vdots & \ddots & \vdots & \vdots \\ J_{n1} & J_{n2} & \cdots & \eta_n^0 & -1 \\ -1 & -1 & \cdots & -1 & 0 \end{pmatrix} \begin{pmatrix} q_1 \\ q_2 \\ \vdots \\ q_n \\ \bar{\chi} \end{pmatrix} = \begin{pmatrix} -\chi_1^0 \\ -\chi_2^0 \\ \vdots \\ -\chi_n^0 \\ -Q_{\mathrm{tot}} \end{pmatrix}.
\end{equation}
\item For $n = 2$ neutral sites ($q_A = +q$, $q_B = -q$), subtracting the two equalization equations eliminates $\bar{\chi}$:
\begin{equation}
\bigl(\chi_A^0 + \eta_A^0 q - J_{AB} q\bigr) - \bigl(\chi_B^0 - \eta_B^0 q + J_{AB} q\bigr) = 0 \implies q = \dfrac{\chi_B^0 - \chi_A^0}{\eta_A^0 + \eta_B^0 - 2J_{AB}}.
\end{equation}
Inserting $\chi_B^0 - \chi_A^0 = 7.390 - 4.755 = 2.635\;\mathrm{eV}$, $\eta_A^0 + \eta_B^0 = 26.97\;\mathrm{eV}$, and $2J_{AB} = 14.40\;\mathrm{eV}$:
\begin{equation}
q = \dfrac{2.635}{26.97 - 14.40} = \dfrac{2.635}{12.57} = 0.2096\;e^- \quad (\text{more than double } 0.0977\;e^-!).
\end{equation}
Physically, because $q_A = +q$ and $q_B = -q$ carry **opposite** signs, the Coulomb cross-term $J_{AB} q_A q_B = -J_{AB} q^2 < 0$ is attractive, stabilizing the charge-separated state and reducing the effective hardness barrier against electron transfer from $\eta_A + \eta_B$ down to $\eta_A + \eta_B - 2J_{AB}$ (provided $\eta_A + \eta_B > 2J_{AB}$ to avoid the short-range point-charge polarization catastrophe, which damped Klopman–Ohno kernels prevent).
\end{enumerate}
\end{solution}`,
    tags: ['Electronegativity Equalization', 'EEM', 'Charge Transfer'],
    status: 'published',
    createdAt: '2027-01-03T03:00:00.000Z',
    updatedAt: '2027-01-03T03:00:00.000Z',
  },
  {
    id: 'ps-044-functional-hierarchy-linear-response-berkowitz-parr',
    setCode: 'PS-044',
    title: r`Canonical DFT Hierarchy, Linear Response Kernel $\chi$ & the Berkowitz–Parr Identity`,
    date: '2027-01-04',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Functional Derivatives & Response Functions',
    summary: r`Constructing the first- and second-order functional derivative table of $E[N, v(\mathbf{r})]$ via Maxwell reciprocity, and deriving the exact Berkowitz–Parr decomposition $\chi(\mathbf{r},\mathbf{r}') = -s(\mathbf{r},\mathbf{r}') + \dfrac{s(\mathbf{r})s(\mathbf{r}')}{S}$.`,
    bodyTex: r`\section{Functional Response Hierarchy & Canonical vs. Grand-Canonical Kernels}

In the **canonical** picture, the electronic energy $E[N, v(\mathbf{r})]$ is a state functional of the number of electrons $N$ and external potential $v(\mathbf{r})$. Shifting to the **grand canonical** ensemble via Legendre transform $\Omega[\mu, v(\mathbf{r})] = E - \mu N$ exchanges the independent variable $N$ for the chemical potential $\mu$, creating deep Maxwell and inverse-kernel identities linking global, local, and non-local reactivity descriptors.

\begin{problem}[Maxwell Reciprocity & First/Second Response Hierarchy of $E[N, v]$]
Using the Hellmann–Feynman theorem $\left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N = \rho(\mathbf{r})$ and $\left(\dfrac{\partial E}{\partial N}\right)_v = \mu$:
\begin{enumerate}
\item Expand $dE = \mu\,dN + \int \rho(\mathbf{r})\,\delta v(\mathbf{r})\,d^3r$ and invoke Schwarz/Maxwell symmetry of mixed second derivatives to prove that the Fukui function satisfies two equivalent definitions:
\begin{equation}
f(\mathbf{r}) := \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_v = \left(\dfrac{\delta \mu}{\delta v(\mathbf{r})}\right)_N, \qquad \int f(\mathbf{r})\,d^3r = 1.
\end{equation}
\item Identify all three second-order canonical derivatives of $E[N, v]$—global hardness $\eta$, Fukui function $f(\mathbf{r})$, and the static linear density response function $\chi(\mathbf{r}, \mathbf{r}') := \left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_N$—and prove that $\chi(\mathbf{r}, \mathbf{r}')$ is symmetric, negative semidefinite, and satisfies the zero-sum rule $\int \chi(\mathbf{r}, \mathbf{r}')\,d^3r' = 0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Since $E[N, v]$ is a state functional of $(N, v)$, its first differential is
\begin{equation}
dE = \left(\dfrac{\partial E}{\partial N}\right)_v dN + \int \left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N \delta v(\mathbf{r})\,d^3r = \mu\,dN + \int \rho(\mathbf{r})\,\delta v(\mathbf{r})\,d^3r.
\end{equation}
Equating mixed second partial/functional derivatives $\dfrac{\delta}{\delta v(\mathbf{r})}\left(\dfrac{\partial E}{\partial N}\right)_v = \dfrac{\partial}{\partial N}\left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N$ yields immediately
\begin{equation}
\left(\dfrac{\delta \mu}{\delta v(\mathbf{r})}\right)_N = \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_v = f(\mathbf{r}).
\end{equation}
Differentiating the electron-count identity $\int \rho(\mathbf{r})\,d^3r = N$ with respect to $N$ at fixed $v(\mathbf{r})$ gives $\int f(\mathbf{r})\,d^3r = \dfrac{\partial N}{\partial N} = 1$.
\item The three second derivatives of $E[N, v]$ are: (i) $\eta = \left(\dfrac{\partial^2 E}{\partial N^2}\right)_v = \left(\dfrac{\partial \mu}{\partial N}\right)_v$, (ii) $f(\mathbf{r}) = \dfrac{\partial}{\partial N}\!\left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N$, and (iii) $\chi(\mathbf{r},\mathbf{r}') = \left(\dfrac{\delta^2 E}{\delta v(\mathbf{r})\delta v(\mathbf{r}')}\right)_N = \left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_N$. Symmetry $\chi(\mathbf{r},\mathbf{r}') = \chi(\mathbf{r}',\mathbf{r})$ follows directly from interchangeability of functional derivatives (and explicitly from second-order perturbation theory $\chi(\mathbf{r},\mathbf{r}') = -2\sum_{k\neq 0}\dfrac{\langle 0|\hat{\rho}(\mathbf{r})|k\rangle\langle k|\hat{\rho}(\mathbf{r}')|0\rangle}{E_k - E_0}$ for real eigenstates, which is manifestly negative semidefinite: $\iint \delta v(\mathbf{r})\chi(\mathbf{r},\mathbf{r}')\delta v(\mathbf{r}')\,d^3r\,d^3r' \le 0$ because $E[N, v]$ is concave in $v$). Finally, varying $v(\mathbf{r}')$ at **fixed** $N$ leaves $\int \rho(\mathbf{r})\,d^3r = N$ unchanged, so
\begin{equation}
\int \chi(\mathbf{r},\mathbf{r}')\,d^3r = \left(\dfrac{\delta}{\delta v(\mathbf{r}')}\int \rho(\mathbf{r})\,d^3r\right)_N = \left(\dfrac{\delta N}{\delta v(\mathbf{r}')}\right)_N = 0,
\end{equation}
and by symmetry $\int \chi(\mathbf{r},\mathbf{r}')\,d^3r' = 0$.
\end{enumerate}
\end{solution}

\begin{problem}[Derivation of the Berkowitz–Parr Identity]
In the grand canonical ensemble $\Omega[\mu, v(\mathbf{r})] = E - \mu N$, define the grand-canonical softness kernel (density response at fixed $\mu$) by $s(\mathbf{r},\mathbf{r}') := -\left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_\mu$, the local softness by $s(\mathbf{r}) := \left(\dfrac{\partial \rho(\mathbf{r})}{\partial \mu}\right)_v = \int s(\mathbf{r},\mathbf{r}')\,d^3r'$, and the global softness by $S := \left(\dfrac{\partial N}{\partial \mu}\right)_v = \dfrac{1}{\eta}$.
\begin{enumerate}
\item Using the multivariate chain rule transforming between $(\mu, v)$ and $(N, v)$ variables, derive the **Berkowitz–Parr relation**:
\begin{equation}
\chi(\mathbf{r}, \mathbf{r}') = -s(\mathbf{r}, \mathbf{r}') + \dfrac{s(\mathbf{r})\,s(\mathbf{r}')}{S}.
\end{equation}
\item Verify directly from this relation that $\int \chi(\mathbf{r},\mathbf{r}')\,d^3r' = 0$ and show how $\chi(\mathbf{r},\mathbf{r}')$ splits into a purely polarization (intramolecular charge-redistribution) component and a global charge-transfer screening term.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item View $\rho(\mathbf{r})$ as a functional of $(\mu, v(\mathbf{r}'))$ where $\mu = \mu[N, v(\mathbf{r}')]$. Differentiating $\rho\bigl(\mathbf{r}; \mu[N, v], v\bigr)$ functionally with respect to $v(\mathbf{r}')$ at **constant $N$** via the chain rule gives:
\begin{equation}
\chi(\mathbf{r},\mathbf{r}') = \left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_N = \left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_\mu + \left(\dfrac{\partial \rho(\mathbf{r})}{\partial \mu}\right)_v \left(\dfrac{\delta \mu}{\delta v(\mathbf{r}')}\right)_N.
\end{equation}
By definition, $\left(\dfrac{\delta\rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_\mu = -s(\mathbf{r},\mathbf{r}')$ and $\left(\dfrac{\partial\rho(\mathbf{r})}{\partial \mu}\right)_v = s(\mathbf{r})$. Moreover, from Problem 1, $\left(\dfrac{\delta \mu}{\delta v(\mathbf{r}')}\right)_N = f(\mathbf{r}')$. Finally, applying the chain rule between $f(\mathbf{r}')$ and $s(\mathbf{r}')$:
\begin{equation}
s(\mathbf{r}') = \left(\dfrac{\partial \rho(\mathbf{r}')}{\partial \mu}\right)_v = \left(\dfrac{\partial \rho(\mathbf{r}')}{\partial N}\right)_v \left(\dfrac{\partial N}{\partial \mu}\right)_v = f(\mathbf{r}')\,S \implies f(\mathbf{r}') = \dfrac{s(\mathbf{r}')}{S}.
\end{equation}
Substituting these three identities into the chain rule gives the exact Berkowitz–Parr relation:
\begin{equation}
\chi(\mathbf{r},\mathbf{r}') = -s(\mathbf{r},\mathbf{r}') + \dfrac{s(\mathbf{r})\,s(\mathbf{r}')}{S}.
\end{equation}
\item Integrating over $\mathbf{r}'$ and using $\int s(\mathbf{r},\mathbf{r}')\,d^3r' = s(\mathbf{r})$ alongside $\int s(\mathbf{r}')\,d^3r' = S\int f(\mathbf{r}')\,d^3r' = S$:
\begin{equation}
\int \chi(\mathbf{r},\mathbf{r}')\,d^3r' = -s(\mathbf{r}) + \dfrac{s(\mathbf{r})\,S}{S} = 0,
\end{equation}
confirming exact particle-number conservation! Conceptually, $-s(\mathbf{r},\mathbf{r}')$ measures how the density responds to an external potential perturbation in an **open** reservoir where $N$ may fluctuate freely, while adding $+\dfrac{s(\mathbf{r})s(\mathbf{r}')}{S} = \eta\,s(\mathbf{r})s(\mathbf{r}')$ subtracts off the net change in total electron count (enforcing canonical $\delta N = 0$ charge redistribution).
\end{enumerate}
\end{solution}`,
    tags: ['Linear Response', 'Berkowitz-Parr', 'Functional Hierarchy'],
    status: 'published',
    createdAt: '2027-01-04T03:00:00.000Z',
    updatedAt: '2027-01-04T03:00:00.000Z',
  },
  {
    id: 'ps-045-fukui-dual-descriptor-spin-polarized',
    setCode: 'PS-045',
    title: r`The Morell–Grand–Toro-Labbé Dual Descriptor & Spin-Polarized Fukui Functions`,
    date: '2027-01-05',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Higher-Order & Spin-Resolved Reactivity',
    summary: r`Deriving the dual descriptor $\Delta f(\mathbf{r}) \approx f^+(\mathbf{r}) - f^-(\mathbf{r})$ from second-order density expansions, resolving ambident regioselectivity in enolates and $\alpha,\beta$-unsaturated systems, and formulating spin-polarized Fukui indices.`,
    bodyTex: r`\section{Second-Order Density Reactivity & Spin-Resolved Conceptual DFT}

While $f^+(\mathbf{r})$ and $f^-(\mathbf{r})$ separately probe nucleophilic and electrophilic susceptibility, Morell, Grand, and Toro-Labbé introduced the **dual descriptor** $f^{(2)}(\mathbf{r}) \equiv \Delta f(\mathbf{r})$ to map electrophilic and nucleophilic regions simultaneously in a single signed scalar field.

\begin{problem}[Dual Descriptor $\Delta f(\mathbf{r})$ & Ambident Enolate Regioselectivity]
\begin{enumerate}
\item Expand $\Delta \rho(\mathbf{r})$ to second order in $(\Delta N, \delta v)$ or expand $\rho(N + \Delta N, \mathbf{r})$ around $N_0$ to define the dual descriptor $\Delta f(\mathbf{r}) := \left(\dfrac{\partial f(\mathbf{r})}{\partial N}\right)_v = \left(\dfrac{\partial^2 \rho(\mathbf{r})}{\partial N^2}\right)_v$. Use Maxwell reciprocity on $E[N, v]$ to prove $\Delta f(\mathbf{r}) = \left(\dfrac{\delta \eta}{\delta v(\mathbf{r})}\right)_N$, show $\int \Delta f(\mathbf{r})\,d^3r = 0$, and derive its three-point finite-difference formula $\Delta f(\mathbf{r}) \approx f^+(\mathbf{r}) - f^-(\mathbf{r})$.
\item For an ambident acetaldehyde enolate anion (\ce{CH2=CH-O^-}), condensed Fukui values at the terminal carbon ($\mathrm{C\beta}$) and oxygen ($\mathrm{O}$) are $f_{\mathrm{C\beta}}^- = 0.42$, $f_{\mathrm{C\beta}}^+ = 0.08$ vs. $f_{\mathrm{O}}^- = 0.36$, $f_{\mathrm{O}}^+ = 0.52$ (with frozen-orbital approximation $f^+ \approx |\psi_{\mathrm{LUMO}}|^2$, $f^- \approx |\psi_{\mathrm{HOMO}}|^2$). Compute $\Delta f_k$ at both sites and explain why soft electrophiles attack $\mathrm{C\beta}$ while $\Delta f_{\mathrm{O}} > 0$ signals partial ambiphilic/hard character at $\mathrm{O}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Differentiating $f(\mathbf{r}) = \left(\dfrac{\delta \mu}{\delta v(\mathbf{r})}\right)_N$ with respect to $N$ at fixed $v(\mathbf{r})$ and exchanging derivative order gives:
\begin{equation}
\Delta f(\mathbf{r}) = \left(\dfrac{\partial f(\mathbf{r})}{\partial N}\right)_v = \dfrac{\partial}{\partial N}\left(\dfrac{\delta \mu}{\delta v(\mathbf{r})}\right)_N = \left(\dfrac{\delta}{\delta v(\mathbf{r})}\left(\dfrac{\partial \mu}{\partial N}\right)_v\right)_N = \left(\dfrac{\delta \eta}{\delta v(\mathbf{r})}\right)_N.
\end{equation}
Integrating over all space and differentiating $\int f(\mathbf{r})\,d^3r = 1$ with respect to $N$:
\begin{equation}
\int \Delta f(\mathbf{r})\,d^3r = \dfrac{\partial}{\partial N}\int f(\mathbf{r})\,d^3r = \dfrac{\partial (1)}{\partial N} = 0.
\end{equation}
Using one-sided differences $f^+(\mathbf{r}) \approx \rho_{N_0+1}(\mathbf{r}) - \rho_{N_0}(\mathbf{r})$ and $f^-(\mathbf{r}) \approx \rho_{N_0}(\mathbf{r}) - \rho_{N_0-1}(\mathbf{r})$ centered at $N_0$:
\begin{equation}
\Delta f(\mathbf{r}) \approx \dfrac{f^+(\mathbf{r}) - f^-(\mathbf{r})}{1} = \rho_{N_0+1}(\mathbf{r}) - 2\rho_{N_0}(\mathbf{r}) + \rho_{N_0-1}(\mathbf{r}) \approx |\psi_{\mathrm{LUMO}}(\mathbf{r})|^2 - |\psi_{\mathrm{HOMO}}(\mathbf{r})|^2.
\end{equation}
Notice that $\Delta f(\mathbf{r}) > 0$ identifies regions governed by LUMO accumulation (preferentially **electrophilic** sites awaiting nucleophilic attack), whereas $\Delta f(\mathbf{r}) < 0$ identifies regions governed by HOMO depletion (preferentially **nucleophilic** sites).
\item Evaluating $\Delta f_k = f_k^+ - f_k^-$:
\begin{align}
\Delta f_{\mathrm{C\beta}} &= 0.08 - 0.42 = -0.34 < 0 \quad (\text{strongly nucleophilic site}), \\
\Delta f_{\mathrm{O}} &= 0.52 - 0.36 = +0.16 > 0 \quad (\text{net LUMO-accepting / weak covalent donor}).
\end{align}
Because $\Delta f_{\mathrm{C\beta}} = -0.34$ is strongly negative ($f^-$ dominates overwhelmingly over $f^+$), soft covalent electrophiles (such as alkyl halides) selectively react at $\mathrm{C\beta}$ ($\mathrm{C}$-alkylation). Conversely, oxygen carries high negative electrostatic charge ($q_{\mathrm{O}} \approx -0.78$) despite $\Delta f_{\mathrm{O}} > 0$, explaining why hard electrophiles (e.g., $\ce{Me3SiCl}$, $\ce{H^+}$) bind $\mathrm{O}$ via electrostatic charge control while soft electrophiles favor $\mathrm{C\beta}$ via $\Delta f < 0$.
\end{enumerate}
\end{solution}

\begin{problem}[Spin-Polarized Conceptual DFT & Spin-Resolved Fukui Functions]
To describe radical additions, spin-state crossings, and open-shell reactions, Galván, Vela, and Gázquez replace $(N, v(\mathbf{r}))$ with total electron number $N = N_\alpha + N_\beta$, spin number $N_S = N_\alpha - N_\beta$, external potential $v(\mathbf{r})$, and external magnetic field $B(\mathbf{r})$ (coupling to spin density $\rho_S(\mathbf{r}) = \rho_\alpha(\mathbf{r}) - \rho_\beta(\mathbf{r})$ via $-\mu_B \int B(\mathbf{r})\rho_S(\mathbf{r})\,d^3r$).
\begin{enumerate}
\item Write the differential $dE[N, N_S, v, B]$ defining the charge chemical potential $\mu_N$ and **spin chemical potential** $\mu_S$, and define the four spin-polarized Fukui functions $f_{NN}(\mathbf{r}), f_{NS}(\mathbf{r}), f_{SN}(\mathbf{r}), f_{SS}(\mathbf{r})$.
\item Derive the exact expressions for $f_{NN}(\mathbf{r})$ and $f_{SS}(\mathbf{r})$ in the frozen-orbital limit for a doublet radical with singly occupied $\alpha$-orbital $\psi_{\mathrm{SOMO}}(\mathbf{r})$, and verify their spatial normalization integrals.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item In terms of $(N, N_S, v, B)$:
\begin{equation}
dE = \mu_N\,dN + \mu_S\,dN_S + \int \rho(\mathbf{r})\,\delta v(\mathbf{r})\,d^3r - \mu_B \int \rho_S(\mathbf{r})\,\delta B(\mathbf{r})\,d^3r,
\end{equation}
where $\mu_N = \left(\dfrac{\partial E}{\partial N}\right)_{N_S,v,B} = \dfrac{\mu_\alpha + \mu_\beta}{2}$ and $\mu_S = \left(\dfrac{\partial E}{\partial N_S}\right)_{N,v,B} = \dfrac{\mu_\alpha - \mu_\beta}{2}$. Differentiating $\rho(\mathbf{r})$ and $\rho_S(\mathbf{r})$ with respect to $N$ and $N_S$ yields four distinct spin-polarized Fukui functions:
\begin{align}
f_{NN}(\mathbf{r}) &= \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_{N_S,v,B}, \qquad f_{NS}(\mathbf{r}) = \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N_S}\right)_{N,v,B}, \\
f_{SN}(\mathbf{r}) &= \left(\dfrac{\partial \rho_S(\mathbf{r})}{\partial N}\right)_{N_S,v,B}, \qquad f_{SS}(\mathbf{r}) = \left(\dfrac{\partial \rho_S(\mathbf{r})}{\partial N_S}\right)_{N,v,B}.
\end{align}
\item In a doublet radical with unpaired $\alpha$-electron in $\psi_{\mathrm{SOMO}}$ ($N_\alpha = M + 1$, $N_\beta = M$), adding or removing an electron at fixed $N_S$ ($dN_\alpha = dN_\beta = \dfrac{1}{2}dN$) vs. changing spin at fixed $N$ ($dN_\alpha = -dN_\beta = \dfrac{1}{2}dN_S$) gives distinct one-sided frozen-orbital responses ($\psi_{\mathrm{SOMO}}^\alpha \approx \psi_{\mathrm{SOMO}}^\beta \equiv \psi_{\mathrm{SOMO}}$):
\begin{itemize}
\item At constant $N_S$, adding electrons ($\delta N > 0$) places $\dfrac{1}{2}\delta N$ in the empty $\beta$-$\mathrm{SOMO}$ and $\dfrac{1}{2}\delta N$ in the $\alpha$-$\mathrm{LUMO}$, whereas removing electrons ($\delta N < 0$) depletes $\dfrac{1}{2}|\delta N|$ from $\alpha$-$\mathrm{SOMO}$ and $\dfrac{1}{2}|\delta N|$ from $\beta$-$\mathrm{HOMO}$:
\begin{equation}
f_{NN}^+(\mathbf{r}) \approx \dfrac{1}{2}\bigl(|\psi_{\mathrm{LUMO}}(\mathbf{r})|^2 + |\psi_{\mathrm{SOMO}}(\mathbf{r})|^2\bigr), \qquad f_{NN}^-(\mathbf{r}) \approx \dfrac{1}{2}\bigl(|\psi_{\mathrm{SOMO}}(\mathbf{r})|^2 + |\psi_{\mathrm{HOMO}}(\mathbf{r})|^2\bigr).
\end{equation}
\item At constant $N$, decreasing spin ($\delta N_S < 0$, $\alpha$-$\mathrm{SOMO} \to \beta$-$\mathrm{SOMO}$) reverses the spin density solely within the SOMO, whereas increasing spin ($\delta N_S > 0$, $\beta$-$\mathrm{HOMO} \to \alpha$-$\mathrm{LUMO}$) promotes spin across the frontier gap:
\begin{equation}
f_{SS}^-(\mathbf{r}) \approx |\psi_{\mathrm{SOMO}}(\mathbf{r})|^2, \qquad f_{SS}^+(\mathbf{r}) \approx \dfrac{1}{2}\bigl(|\psi_{\mathrm{LUMO}}(\mathbf{r})|^2 + |\psi_{\mathrm{HOMO}}(\mathbf{r})|^2\bigr).
\end{equation}
\end{itemize}
From $\int \rho\,d^3r = N$ and $\int \rho_S\,d^3r = N_S$, their spatial normalizations are exact:
\begin{equation}
\int f_{NN}(\mathbf{r})\,d^3r = 1, \qquad \int f_{SS}(\mathbf{r})\,d^3r = 1, \qquad \int f_{NS}(\mathbf{r})\,d^3r = \int f_{SN}(\mathbf{r})\,d^3r = 0.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Dual Descriptor', 'Fukui Function', 'Spin DFT'],
    status: 'published',
    createdAt: '2027-01-05T03:00:00.000Z',
    updatedAt: '2027-01-05T03:00:00.000Z',
  },
  {
    id: 'ps-046-maximum-hardness-minimum-electrophilicity-gazquez-mendez-hsab',
    setCode: 'PS-046',
    title: r`Maximum Hardness Principle, Minimum Electrophilicity & Gazquez–Méndez Local HSAB`,
    date: '2027-01-06',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Stability Principles & Local HSAB',
    summary: r`Deriving Parr–Chattaraj's Maximum Hardness Principle from grand-canonical fluctuation-dissipation, formulating Minimum Electrophilicity, and proving Gazquez–Méndez's local softness-matching rule $s_A(\mathbf{r}_A) \approx s_B(\mathbf{r}_B)$ for soft–soft interactions.`,
    bodyTex: r`\section{Electronic Stability Extremum Principles & Local HSAB}

Beyond predicting reaction sites, Conceptual DFT encodes universal thermodynamic and structural stability rules: molecules rearrange at constant chemical potential and external potential to maximize hardness $\eta$ and minimize polarizability $\alpha$ and electrophilicity $\omega$.

\begin{problem}[Maximum Hardness Principle & Minimum Electrophilicity Along Coordinates]
\begin{enumerate}
\item Using the grand-canonical fluctuation formula at temperature $T > 0$, $\left(\dfrac{\partial N}{\partial \mu}\right)_{T,v} = S = \dfrac{1}{\eta} = \dfrac{\langle (\Delta N)^2 \rangle}{k_B T}$, together with the Gibbs–Bogoliubov convexity inequality on the grand potential $\Omega[\mu, v]$, outline Parr and Chattaraj's proof that an equilibrium nuclear geometry maximizes chemical hardness $\eta$ whenever $\mu$ and $v_{\mathrm{eff}}$ (or the symmetric chemical-potential constraint) remain constant along a distortion coordinate $Q$.
\item Apply the **Maximum Hardness Principle (MHP)** and **Minimum Electrophilicity Principle (MEP)** to contrast the equilibrium $C_{3v}$ pyramidal geometry of $\ce{NH3}$ against its planar $D_{3h}$ inversion transition state ($\eta(C_{3v}) = 10.6\;\mathrm{eV}$, $\mu(C_{3v}) = -4.76\;\mathrm{eV}$ vs. $\eta(D_{3h}) = 8.9\;\mathrm{eV}$, $\mu(D_{3h}) = -4.45\;\mathrm{eV}$), and note when MHP fails if $\mu$ is **not** conserved.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Consider a reaction or symmetric vibrational distortion parameterized by $Q$ that preserves the chemical potential $\mu$ (and imposes constant $v(\mathbf{r})$ or stationary $\Omega$ up to nuclear reorganization). Along a small displacement $\delta Q$ away from equilibrium, $\Omega(Q)$ attains a local minimum ($\delta\Omega = 0, \delta^2\Omega > 0$). Expressing the thermodynamic density-fluctuation susceptibility in the grand canonical ensemble gives:
\begin{equation}
\dfrac{1}{\eta} = S = \left(\dfrac{\partial N}{\partial \mu}\right)_{T,v} = \dfrac{\langle (N - \langle N\rangle)^2 \rangle}{k_B T} = -\left(\dfrac{\partial^2 \Omega}{\partial \mu^2}\right)_{T,v}.
\end{equation}
Because maximizing stability at fixed $\mu$ minimizes the electronic susceptibility to external charge fluctuations (analogous to minimizing the polarizability $\alpha \propto S^3$ or frontier gap closure), the equilibrium structure minimizes $S = 1/\eta$ and therefore **maximizes $\eta$** ($\eta_{\mathrm{eq}} > \eta_{\mathrm{TS}}$), while simultaneously minimizing $\omega = \dfrac{\mu^2}{2\eta}$ (**Minimum Electrophilicity Principle**) whenever $\mu$ varies negligibly across the distortion.
\item Evaluating $\omega = \dfrac{\mu^2}{2\eta}$ for pyramidal vs. planar $\ce{NH3}$:
\begin{equation}
\omega(C_{3v}) = \dfrac{(-4.76)^2}{2(10.6)} = 1.07\;\mathrm{eV}, \qquad \omega(D_{3h}) = \dfrac{(-4.45)^2}{2(8.9)} = 1.11\;\mathrm{eV}.
\end{equation}
At the planar $D_{3h}$ inversion transition state, the lone pair shifts from $sp^3$ into a higher-energy pure $2p_z$ orbital, shrinking the HOMO–LUMO gap ($\eta$ drops from $10.6$ to $8.9\;\mathrm{eV}$) and raising $\omega$ from $1.07$ to $1.11\;\mathrm{eV}$, cleanly obeying both MHP ($\eta_{\mathrm{eq}} > \eta_{\mathrm{TS}}$) and MEP ($\omega_{\mathrm{eq}} < \omega_{\mathrm{TS}}$). If a strongly non-totally-symmetric coordinate shifts $\mu$ significantly (e.g., charge-transfer internal rotation where $\Delta\mu \neq 0$), MHP need not hold strictly without projecting out $\Delta\mu$.
\end{enumerate}
\end{solution}

\begin{problem}[Gazquez–Méndez Local HSAB Rule & Ambident \ce{SCN^-} Reactivity]
According to Gazquez and Méndez (1994), when two species $A$ and $B$ interact covalently through local regions $A_k$ and $B_l$ at equalized chemical potential, the interaction energy up to second order in local softness mismatch is:
\begin{equation}
\Delta E_{\mathrm{cov}} \approx -\dfrac{(\mu_A - \mu_B)^2}{2}\dfrac{s_{A,k} s_{B,l}}{s_{A,k} + s_{B,l}} + \dfrac{\lambda}{2}\left(\dfrac{1}{s_{A,k}} - \dfrac{1}{s_{B,l}}\right)^2 \quad (\lambda > 0,\text{ minimized near } s_{A,k} \approx s_{B,l}).
\end{equation}
\begin{enumerate}
\item Explain from the local charge-transfer functional $\Delta E_{\mathrm{local}}(s_{A,k}, s_{B,l}) = -\dfrac{1}{2}\dfrac{(\mu_A - \mu_B)^2 s_{A,k} s_{B,l}}{s_{A,k} + s_{B,l}} + \dfrac{1}{2}\Delta E_{\mathrm{reorg}}$ why, for a fixed global driving force, **soft–soft covalent stabilization** requires matching local softnesses $s_{A,k} \approx s_{B,l}$ when combined with the global-hardness constraint $S_A = \sum_k s_{A,k}$.
\item Apply local softness ($s_k^\pm = S f_k^\pm$) to rationalize why the thiocyanate ion \ce{SCN^-} ($S = 0.24\;\mathrm{eV^{-1}}$, $f_{\mathrm{S}}^- = 0.68$, $f_{\mathrm{N}}^- = 0.24$; $q_{\mathrm{S}} = -0.35$, $q_{\mathrm{N}} = -0.58$) coordinates through nitrogen to hard \ce{Fe^{3+}} / \ce{H^+} yet coordinates through sulfur to soft \ce{Hg^{2+}} / \ce{Pt^{2+}}.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item When charge $\Delta N_{kl}$ transfers locally between active site $k \in A$ (local hardness $\eta_{A,k} = 1/s_{A,k}$) and site $l \in B$ ($\eta_{B,l} = 1/s_{B,l}$), equalizing local chemical potentials gives $\Delta N_{kl} = \dfrac{\mu_A - \mu_B}{\eta_{A,k} + \eta_{B,l}} = (\mu_A - \mu_B)\dfrac{s_{A,k} s_{B,l}}{s_{A,k} + s_{B,l}}$ and covalent energy lowering $-\dfrac{(\mu_A-\mu_B)^2}{2}\dfrac{s_{A,k} s_{B,l}}{s_{A,k}+s_{B,l}}$. Minimizing total energy with respect to a local density redistribution (under fixed total softness budget and reorganization penalty $\propto (\eta_{A,k} - \eta_{B,l})^2$ upon bond formation so that neither site polarizes asymmetrically) establishes the **Gazquez–Méndez local HSAB rule**: soft covalent bond formation is optimal when the two interacting atoms possess nearly identical local softnesses,
\begin{equation}
s_{A,k}^\pm \approx s_{B,l}^\mp.
\end{equation}
Meanwhile, hard–hard interactions possess small $s$ (large $\eta$) and negligible $\Delta N$, being governed instead by the electrostatic Madelung term $q_{A,k} q_{B,l} / R_{kl}$.
\item Computing the condensed nucleophilic local softnesses of \ce{SCN^-}:
\begin{equation}
s_{\mathrm{S}}^- = (0.24)(0.68) = 0.163\;\mathrm{eV^{-1}}, \qquad s_{\mathrm{N}}^- = (0.24)(0.24) = 0.058\;\mathrm{eV^{-1}}.
\end{equation}
\begin{itemize}
\item Soft cations (\ce{Hg^{2+}}, \ce{Pt^{2+}}) have large local softness $s^+$, matching $s_{\mathrm{S}}^- = 0.163\;\mathrm{eV^{-1}}$ closely and maximizing covalent $\Delta E_{\mathrm{cov}}$ at **sulfur** (forming \ce{M-SCN}).
\item Hard cations (\ce{Fe^{3+}}, \ce{H^+}) have small $s^+$ and high charge density, favoring **nitrogen** via electrostatic charge control ($q_{\mathrm{N}} = -0.58$ vs. $q_{\mathrm{S}} = -0.35$, plus smaller $s_{\mathrm{N}}^- = 0.058\;\mathrm{eV^{-1}}$ matching hard acid softness), forming \ce{M-NCS}.
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Maximum Hardness', 'HSAB', 'Local Softness'],
    status: 'published',
    createdAt: '2027-01-06T03:00:00.000Z',
    updatedAt: '2027-01-06T03:00:00.000Z',
  },
  {
    id: 'ps-047-grand-canonical-softness-kernel-electrodonating-accepting',
    setCode: 'PS-047',
    title: r`Grand Canonical $\Omega[\mu, v]$, Inverse Softness Kernel & Electrodonating/Accepting Power`,
    date: '2027-01-07',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Grand Canonical Ensemble & Dual Electrophilicity',
    summary: r`Proving the exact inverse-kernel integral identity between the hardness kernel $\eta(\mathbf{r},\mathbf{r}')$ and softness kernel $s(\mathbf{r},\mathbf{r}')$, and deriving Gázquez–Cedillo–Vela's asymmetric electrodonating ($\omega^-$) and electroaccepting ($\omega^+$) powers.`,
    bodyTex: r`\section{Grand Canonical Kernels & Asymmetric Charge-Exchange Powers}

Because electron addition and electron removal face fundamentally different energy barriers in asymmetric $E(N)$ curves, a single electrophilicity index $\omega$ cannot separately capture donating vs. accepting capability—prompting Gázquez, Cedillo, and Vela to introduce $\omega^-$ and $\omega^+$ alongside the nonlocal softness kernel $s(\mathbf{r},\mathbf{r}')$.

\begin{problem}[Hardness–Softness Kernel Reciprocity in $\Omega[\mu, v]$]
Define the nonlocal hardness kernel $\eta(\mathbf{r},\mathbf{r}') := \dfrac{\delta^2 F_{\mathrm{HK}}[\rho]}{\delta \rho(\mathbf{r})\delta \rho(\mathbf{r}')} = -\left(\dfrac{\delta u(\mathbf{r})}{\delta \rho(\mathbf{r}')}\right)$ (where $u(\mathbf{r}) := v(\mathbf{r}) - \mu$ is the negative of the modified chemical potential) and the grand-canonical softness kernel $s(\mathbf{r},\mathbf{r}') := -\left(\dfrac{\delta \rho(\mathbf{r})}{\delta u(\mathbf{r}')}\right)_T = -\left(\dfrac{\delta \rho(\mathbf{r})}{\delta v(\mathbf{r}')}\right)_\mu$.
\begin{enumerate}
\item Prove the functional inverse identity
\begin{equation}
\int \eta(\mathbf{r}, \mathbf{r}'')\, s(\mathbf{r}'', \mathbf{r}')\,d^3r'' = \delta^{(3)}(\mathbf{r} - \mathbf{r}').
\end{equation}
\item Starting from $s(\mathbf{r}) = \int s(\mathbf{r},\mathbf{r}')\,d^3r'$ and $S = \int s(\mathbf{r})\,d^3r$, prove that the **global hardness** is the Fukui-weighted spatial double integral of the hardness kernel:
\begin{equation}
\eta = \iint f(\mathbf{r})\,\eta(\mathbf{r},\mathbf{r}')\,f(\mathbf{r}')\,d^3r\,d^3r', \qquad \text{and} \qquad \int \eta(\mathbf{r},\mathbf{r}')\,f(\mathbf{r}')\,d^3r' = \eta.
\end{equation}
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item At equilibrium in the grand canonical ensemble, minimizing $\Omega[\rho] = F[\rho] + \int (v(\mathbf{r}) - \mu)\rho(\mathbf{r})\,d^3r = F[\rho] + \int u(\mathbf{r})\rho(\mathbf{r})\,d^3r$ gives the Euler–Lagrange equation:
\begin{equation}
\dfrac{\delta F[\rho]}{\delta \rho(\mathbf{r})} + u(\mathbf{r}) = 0 \implies u(\mathbf{r}) = -\dfrac{\delta F[\rho]}{\delta \rho(\mathbf{r})}.
\end{equation}
Because $u(\mathbf{r})$ and $\rho(\mathbf{r})$ are Legendre-dual variables, applying the functional chain rule to $\delta u(\mathbf{r}) / \delta u(\mathbf{r}') = \delta^{(3)}(\mathbf{r} - \mathbf{r}')$ gives
\begin{align}
\delta^{(3)}(\mathbf{r} - \mathbf{r}') &= \int \dfrac{\delta u(\mathbf{r})}{\delta \rho(\mathbf{r}'')}\dfrac{\delta \rho(\mathbf{r}'')}{\delta u(\mathbf{r}')}\,d^3r'' \\
&= \int \bigl(-\eta(\mathbf{r},\mathbf{r}'')\bigr)\bigl(-s(\mathbf{r}'',\mathbf{r}')\bigr)\,d^3r'' = \int \eta(\mathbf{r},\mathbf{r}'')s(\mathbf{r}'',\mathbf{r}')\,d^3r''.
\end{align}
\item Multiply $\int \eta(\mathbf{r},\mathbf{r}'')s(\mathbf{r}'',\mathbf{r}')\,d^3r'' = \delta^{(3)}(\mathbf{r}-\mathbf{r}')$ by $1$ and integrate over $\mathbf{r}'$:
\begin{equation}
\int \eta(\mathbf{r},\mathbf{r}'')\left(\int s(\mathbf{r}'',\mathbf{r}')\,d^3r'\right)d^3r'' = \int \eta(\mathbf{r},\mathbf{r}'')s(\mathbf{r}'')\,d^3r'' = 1.
\end{equation}
Substituting $s(\mathbf{r}'') = S\,f(\mathbf{r}'')$ and dividing by $S = 1/\eta$ yields the pointwise constant identity
\begin{equation}
\int \eta(\mathbf{r},\mathbf{r}'')\,f(\mathbf{r}'')\,d^3r'' = \dfrac{1}{S} = \eta \quad (\text{independent of }\mathbf{r}!).
\end{equation}
Multiplying both sides by $f(\mathbf{r})$ and integrating over $\mathbf{r}$ using $\int f(\mathbf{r})\,d^3r = 1$ gives
\begin{equation}
\iint f(\mathbf{r})\,\eta(\mathbf{r},\mathbf{r}')\,f(\mathbf{r}')\,d^3r\,d^3r' = \eta \int f(\mathbf{r})\,d^3r = \eta.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Electrodonating ($\omega^-$) vs. Electroaccepting ($\omega^+$) Power]
To decouple electron donation ($-1 \le \Delta N \le 0$) from electron acceptance ($0 \le \Delta N \le +1$), Gázquez, Cedillo, and Vela (2007) interpolate two separate quadratic branches $\Delta E^\pm(\Delta N) = \mu^\pm \Delta N + \dfrac{1}{2}\eta^\pm (\Delta N)^2$ anchored at $(0, 0)$ with boundary energies $\Delta E^-(-1) = +\mathrm{IE}$ and $\Delta E^+(+1) = -\mathrm{EA}$, taking midpoint chemical potentials $\mu^- = -\dfrac{3\mathrm{IE} + \mathrm{EA}}{4}$ (donation) and $\mu^+ = -\dfrac{\mathrm{IE} + 3\mathrm{EA}}{4}$ (acceptance).
\begin{enumerate}
\item Show that matching $\Delta E^-(-1) = +\mathrm{IE}$ and $\Delta E^+(+1) = -\mathrm{EA}$ uniquely fixes both branch hardnesses to $\eta^- = \eta^+ = \dfrac{\mathrm{IE} - \mathrm{EA}}{2}$, derive the **electrodonating power** $\omega^-$ and **electroaccepting power** $\omega^+$:
\begin{equation}
\omega^- = \dfrac{(3\mathrm{IE} + \mathrm{EA})^2}{16(\mathrm{IE} - \mathrm{EA})}, \qquad \omega^+ = \dfrac{(\mathrm{IE} + 3\mathrm{EA})^2}{16(\mathrm{IE} - \mathrm{EA})},
\end{equation}
and prove $\omega^- > \omega_{\mathrm{GCV}} > \omega^+$ whenever $\mathrm{IE} > \mathrm{EA}$ and $\mathrm{IE} + 3\mathrm{EA} \ge 0$, where $\omega_{\mathrm{GCV}} := \dfrac{\mu^2}{2(\mathrm{IE}-\mathrm{EA})/2} = \dfrac{(\mathrm{IE}+\mathrm{EA})^2}{4(\mathrm{IE}-\mathrm{EA})}$.
\item Compute $\omega_{\mathrm{GCV}}$, $\omega^-$, and $\omega^+$ for tetracyanoethylene ($\mathrm{TCNE}$: $\mathrm{IE} = 11.79\;\mathrm{eV}$, $\mathrm{EA} = 3.17\;\mathrm{eV}$) and tetrathiafulvalene ($\mathrm{TTF}$: $\mathrm{IE} = 6.70\;\mathrm{eV}$, $\mathrm{EA} = -0.30\;\mathrm{eV}$), and explain why a **stronger electron donor** has a **smaller** $\omega^-$ whereas a **stronger electron acceptor** has a **larger** $\omega^+$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Enforcing the integer-transfer boundary conditions on each quadratic branch $\Delta E^\pm(\Delta N) = \mu^\pm\Delta N + \dfrac{1}{2}\eta^\pm(\Delta N)^2$:
\begin{align}
\Delta E^-(-1) &= -\mu^- + \dfrac{1}{2}\eta^- = \mathrm{IE} \implies \dfrac{1}{2}\eta^- = \mathrm{IE} - \dfrac{3\mathrm{IE}+\mathrm{EA}}{4} = \dfrac{\mathrm{IE}-\mathrm{EA}}{4}, \\
\Delta E^+(+1) &= +\mu^+ + \dfrac{1}{2}\eta^+ = -\mathrm{EA} \implies \dfrac{1}{2}\eta^+ = -\mathrm{EA} + \dfrac{\mathrm{IE}+3\mathrm{EA}}{4} = \dfrac{\mathrm{IE}-\mathrm{EA}}{4},
\end{align}
yielding $\eta^- = \eta^+ = \dfrac{\mathrm{IE}-\mathrm{EA}}{2}$.
Minimizing each branch ($\Delta N^\pm_{\max} = -\mu^\pm / \eta^\pm$) gives the saturation stabilization $\omega^\pm := -\Delta E^\pm_{\min} = \dfrac{(\mu^\pm)^2}{2\eta^\pm}$:
\begin{align}
\omega^- &= \dfrac{\bigl(-(3\mathrm{IE}+\mathrm{EA})/4\bigr)^2}{2\bigl((\mathrm{IE}-\mathrm{EA})/2\bigr)} = \dfrac{(3\mathrm{IE}+\mathrm{EA})^2}{16(\mathrm{IE}-\mathrm{EA})}, \\
\omega^+ &= \dfrac{\bigl(-(\mathrm{IE}+3\mathrm{EA})/4\bigr)^2}{2\bigl((\mathrm{IE}-\mathrm{EA})/2\bigr)} = \dfrac{(\mathrm{IE}+3\mathrm{EA})^2}{16(\mathrm{IE}-\mathrm{EA})}.
\end{align}
Because $\mathrm{IE} > \mathrm{EA}$ and $\mathrm{IE} + 3\mathrm{EA} \ge 0$, we have $(3\mathrm{IE} + \mathrm{EA}) - 2(\mathrm{IE} + \mathrm{EA}) = \mathrm{IE} - \mathrm{EA} > 0$ and $2(\mathrm{IE} + \mathrm{EA}) - (\mathrm{IE} + 3\mathrm{EA}) = \mathrm{IE} - \mathrm{EA} > 0$; squaring these non-negative ordered quantities and dividing by $16(\mathrm{IE}-\mathrm{EA}) > 0$ proves $\omega^- > \omega_{\mathrm{GCV}} > \omega^+$. (Note that if Parr's single-curve definition $\omega_{\mathrm{PP}} = (\mathrm{IE}+\mathrm{EA})^2/[8(\mathrm{IE}-\mathrm{EA})] = \dfrac{1}{2}\omega_{\mathrm{GCV}}$ is used instead, $\omega_{\mathrm{PP}}$ uses $\eta_{\mathrm{PP}} = \mathrm{IE}-\mathrm{EA}$ rather than the branch hardness $\dfrac{1}{2}(\mathrm{IE}-\mathrm{EA})$.)
\item Evaluating the descriptors for $\mathrm{TCNE}$ ($\mathrm{IE} - \mathrm{EA} = 8.62\;\mathrm{eV}$) and $\mathrm{TTF}$ ($\mathrm{IE} - \mathrm{EA} = 7.00\;\mathrm{eV}$):
\begin{itemize}
\item **$\mathrm{TCNE}$ (acceptor):** $\omega_{\mathrm{GCV}} = \dfrac{(14.96)^2}{4(8.62)} = 6.49\;\mathrm{eV}$, $\omega^- = \dfrac{(38.54)^2}{16(8.62)} = 10.77\;\mathrm{eV}$, $\omega^+ = \dfrac{(21.30)^2}{16(8.62)} = 3.29\;\mathrm{eV}$.
\item **$\mathrm{TTF}$ (donor):** $\omega_{\mathrm{GCV}} = \dfrac{(6.40)^2}{4(7.00)} = 1.46\;\mathrm{eV}$, $\omega^- = \dfrac{(19.80)^2}{16(7.00)} = 3.50\;\mathrm{eV}$, $\omega^+ = \dfrac{(5.80)^2}{16(7.00)} = 0.30\;\mathrm{eV}$.
\end{itemize}
Both descriptors measure the propensity to **absorb** charge from the sea along their respective branches: a larger $\omega^+$ reflects a deep energy lowering upon electron acceptance (strong electrophile/acceptor, $\mathrm{TCNE}$: $\omega^+ = 3.29\;\mathrm{eV}$), whereas a strong electron donor resists electron *donation* only weakly, meaning the energy penalty of the $\omega^-$ curvature scale stays small (low $\mathrm{IE}$ makes $3\mathrm{IE}+\mathrm{EA}$ small, so $\mathrm{TTF}$ has a much **smaller** $\omega^- = 3.50\;\mathrm{eV}$ than $\mathrm{TCNE}$'s $10.77\;\mathrm{eV}$; donor power thus scales inversely as $1/\omega^-$).
\end{enumerate}
\end{solution}`,
    tags: ['Softness Kernel', 'Electrodonating Power', 'Grand Canonical'],
    status: 'published',
    createdAt: '2027-01-07T03:00:00.000Z',
    updatedAt: '2027-01-07T03:00:00.000Z',
  },
  {
    id: 'ps-048-nci-reduced-density-gradient-elf-qtaim',
    setCode: 'PS-048',
    title: r`Reduced Density Gradient (NCI), Electron Localization Function (ELF) & QTAIM Topology`,
    date: '2027-01-08',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual & Real-Space DFT · Topological Descriptors',
    summary: r`Classifying hydrogen bonding, dispersion, and steric clashes via Yang's Reduced Density Gradient $s(\mathbf{r})$ and $\operatorname{sgn}(\lambda_2)\rho$, deriving Becke–Edgecombe's ELF Pauli excess, and verifying Bader's Poincaré–Hopf rule.`,
    bodyTex: r`\section{Real-Space Electron-Density Topology & Pauli Localization}

Beyond global and condensed atomic indices, real-space Conceptual DFT extracts chemical bonding, non-covalent interactions, and electron-pair localization directly from derivatives of $\rho(\mathbf{r})$ and the Kohn–Sham kinetic energy density $\tau(\mathbf{r}) = \dfrac{1}{2}\sum_i |\nabla \psi_i(\mathbf{r})|^2$.

\begin{problem}[NCI Reduced Density Gradient & Hessian $\lambda_2$ Classification]
Johnson, Keinan, Mori-Sánchez, Contreras-García, Cohen, and Yang (2010) identify non-covalent interactions (NCIs) through the dimensionless **Reduced Density Gradient**:
\begin{equation}
s(\mathbf{r}) := \dfrac{1}{2(3\pi^2)^{1/3}} \dfrac{|\nabla \rho(\mathbf{r})|}{\rho(\mathbf{r})^{4/3}}.
\end{equation}
\begin{enumerate}
\item Verify why $s(\mathbf{r})$ is strictly dimensionless, evaluate its asymptotic behavior far from an isolated atom where $\rho(r) \sim A e^{-2\alpha r}$, and explain why $s(\mathbf{r}) \to 0$ produces sharp low-density spikes specifically in inter-fragment bonding and steric-contact regions.
\item Diagonalize the density Hessian $\mathbf{H}_{ij}(\mathbf{r}) = \dfrac{\partial^2 \rho}{\partial x_i \partial x_j}$ with eigenvalues $\lambda_1 \le \lambda_2 \le \lambda_3$ along the bond axis ($z$-axis, perpendicular to $x, y$). Using $\nabla^2\rho = \lambda_1 + \lambda_2 + \lambda_3$, prove why $\operatorname{sgn}(\lambda_2)\rho(\mathbf{r}) < 0$ diagnoses attractive interactions (hydrogen bonds), $\operatorname{sgn}(\lambda_2)\rho(\mathbf{r}) > 0$ diagnoses repulsive steric clashes, and $\lambda_2 \approx 0$ ($\rho \approx 0$) diagnoses weak van der Waals dispersion.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Since $[\rho] = L^{-3}$ and $[\nabla\rho] = L^{-4}$, the ratio $[\nabla\rho]/[\rho^{4/3}] = L^{-4}/(L^{-3})^{4/3} = L^0$ is strictly dimensionless (normalized to the Thomas–Fermi Fermi wavevector $k_F = (3\pi^2\rho)^{1/3}$). In an exponential tail $\rho(r) \sim A e^{-2\alpha r}$, $|\nabla\rho| \sim 2\alpha \rho$, so $s(r) \propto \rho^{-1/3} \sim e^{+(2/3)\alpha r} \to +\infty$: non-interacting tails diverge monotonically! By contrast, wherever two molecular fragments overlap, $\nabla\rho(\mathbf{r}) = \mathbf{0}$ at a density critical point ($\rho \neq 0$), forcing $s(\mathbf{r})$ to plummet cleanly to zero ($s \approx 0$) at low electron density ($\rho \le 0.05\;\text{a.u.}$), producing narrow diagnostic spikes on an $s$ vs. $\operatorname{sgn}(\lambda_2)\rho$ plot.
\item Choose local axes so that the $z$-axis ($e_3$) connects the two interacting atoms ($\lambda_3 > 0$, density reaches a minimum along the bond path between nuclear cusps) while $x, y$ lie perpendicular to the interaction line ($\lambda_1 \le \lambda_2$).
\begin{itemize}
\item **Attractive interaction (e.g., $\ce{O-H\cdots O}$ H-bond):** Electron density concentrates perpendicular to the bond axis toward the interatomic line, so $\rho$ has a perpendicular maximum ($\lambda_1 < 0, \lambda_2 < 0$), yielding $\operatorname{sgn}(\lambda_2)\rho < 0$ (typically $\rho \approx 0.01\text{–}0.05\;\text{a.u.}$).
\item **Steric ring/cage clash:** Density is depleted away from the center of a crowded ring or cage, creating a perpendicular minimum along at least one transverse axis ($\lambda_1 < 0$ or $>0$, $\lambda_2 > 0$, $\lambda_3 > 0$), giving $\operatorname{sgn}(\lambda_2)\rho > 0$.
\item **Dispersion (vdW):** Very small density ($\rho \lesssim 0.005\;\text{a.u.}$) with $\lambda_2 \approx 0^-$ or $0^+$, giving spikes clustered tightly around $\operatorname{sgn}(\lambda_2)\rho \approx 0$.
\end{itemize}
\end{enumerate}
\end{solution}

\begin{problem}[Becke–Edgecombe ELF & Bader's QTAIM Poincaré–Hopf Theorem]
\begin{enumerate}
\item Define Becke and Edgecombe's **Electron Localization Function (ELF)** in terms of the positive-definite Pauli kinetic-energy excess $D(\mathbf{r}) = \tau(\mathbf{r}) - \dfrac{|\nabla\rho(\mathbf{r})|^2}{8\rho(\mathbf{r})}$ and the uniform-electron-gas reference $D_h(\mathbf{r}) = \dfrac{3}{10}(3\pi^2)^{2/3}\rho(\mathbf{r})^{5/3}$:
\begin{equation}
\mathrm{ELF}(\mathbf{r}) := \dfrac{1}{1 + \bigl[D(\mathbf{r})/D_h(\mathbf{r})\bigr]^2}.
\end{equation}
Prove that $D(\mathbf{r}) \ge 0$ everywhere via the Cauchy–Schwarz inequality on $\tau(\mathbf{r}) = \dfrac{1}{2}\sum_i |\nabla \psi_i|^2$ (for a closed-shell determinant, or per spin channel), verify $\mathrm{ELF}(\mathbf{r}) = 1$ in any single-orbital / localized-pair region, and state its value in a homogeneous electron gas.
\item State the **Poincaré–Hopf topological relation** relating the counts of Nuclear ($n_{\mathrm{NCP}}$), Bond ($n_{\mathrm{BCP}}$), Ring ($n_{\mathrm{RCP}}$), and Cage ($n_{\mathrm{CCP}}$) critical points of $\rho(\mathbf{r})$ in any isolated molecule, and verify it explicitly for benzene ($\ce{C6H6}$) and cubane ($\ce{C8H8}$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For a spin-compensated closed-shell determinant of doubly occupied orbitals $\{\phi_i\}$ ($\rho = 2\sum_i |\phi_i|^2$, $\tau = \sum_i |\nabla\phi_i|^2$, or within one spin channel $\rho_\sigma = \sum_i |\psi_{i\sigma}|^2$, $\tau_\sigma = \dfrac{1}{2}\sum_i |\nabla\psi_{i\sigma}|^2$), write $\nabla\rho = 2\sum_i (\psi_i \nabla\psi_i^* + \text{c.c.})$ (for real orbitals, $\nabla\rho = 4\sum_i \phi_i\nabla\phi_i$). Applying Cauchy–Schwarz to $\sum_i \phi_i (\nabla\phi_i)$:
\begin{equation}
|\nabla\rho|^2 = 16\left|\sum_i \phi_i \nabla\phi_i\right|^2 \le 16\left(\sum_i \phi_i^2\right)\left(\sum_i |\nabla\phi_i|^2\right) = 8\rho\,\tau \implies \tau(\mathbf{r}) - \dfrac{|\nabla\rho(\mathbf{r})|^2}{8\rho(\mathbf{r})} \ge 0.
\end{equation}
In any one-orbital or localized electron-pair region (a single $\phi_1$, such as a covalent bonding pair, lone pair, or atomic $1s$ core), Cauchy–Schwarz becomes an equality: $D(\mathbf{r}) = \tau - T_W = 0$, yielding $\mathrm{ELF}(\mathbf{r}) = (1 + 0)^{-1} = 1$ (perfect localization!). In a homogeneous electron gas ($\nabla\rho = 0$ and $\tau = D_h$), $D(\mathbf{r}) = D_h(\mathbf{r})$, giving $\mathrm{ELF}(\mathbf{r}) = (1 + 1)^{-1} = 0.50$.
\item Bader's QTAIM Poincaré–Hopf theorem for an asymptotically decaying 3D density field ($\chi_{\mathrm{Euler}} = 1$) reads:
\begin{equation}
n_{\mathrm{NCP}} - n_{\mathrm{BCP}} + n_{\mathrm{RCP}} - n_{\mathrm{CCP}} = 1.
\end{equation}
\begin{itemize}
\item **Benzene (\ce{C6H6}):** $n_{\mathrm{NCP}} = 12$ ($6\;\ce{C} + 6\;\ce{H}$), $n_{\mathrm{BCP}} = 12$ ($6\;\ce{C-C} + 6\;\ce{C-H}$), $n_{\mathrm{RCP}} = 1$ (central ring point), $n_{\mathrm{CCP}} = 0 \implies 12 - 12 + 1 - 0 = 1$.
\item **Cubane (\ce{C8H8}):** $n_{\mathrm{NCP}} = 16$ ($8\;\ce{C} + 8\;\ce{H}$), $n_{\mathrm{BCP}} = 20$ ($12\;\ce{C-C} + 8\;\ce{C-H}$), $n_{\mathrm{RCP}} = 6$ ($6$ square faces), $n_{\mathrm{CCP}} = 1$ (interior cage point) $\implies 16 - 20 + 6 - 1 = 1$.
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['NCI', 'ELF', 'QTAIM'],
    status: 'published',
    createdAt: '2027-01-08T03:00:00.000Z',
    updatedAt: '2027-01-08T03:00:00.000Z',
  },
  {
    id: 'ps-049-reaction-force-electronic-flux-polar-diels-alder',
    setCode: 'PS-049',
    title: r`Reaction Force $F(\xi)$, Electronic Flux $J(\xi)$ & Polar Diels–Alder $\Delta\omega$ Reactivity`,
    date: '2027-01-09',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Intrinsic Reaction Coordinate Dynamics',
    summary: r`Partitioning activation barriers into structural and electronic work via Toro-Labbé's Reaction Force $F(\xi)$ and Reaction Electronic Flux $J(\xi)$, and quantifying polar Diels–Alder mechanisms via $\Delta\omega$ and global electron density transfer ($\mathrm{GEDT}$).`,
    bodyTex: r`\section{Conceptual DFT Along Intrinsic Reaction Coordinates}

Evaluating global DFT descriptors along an Intrinsic Reaction Coordinate ($\mathrm{IRC}$) $\xi$ transforms static molecular indices into time-resolved mechanistic probes separating structural distortion from bond-forming electronic reorganization.

\begin{problem}[Toro-Labbé Reaction Force $F(\xi)$ & Reaction Electronic Flux $J(\xi)$]
Along a single-step reaction profile $V(\xi)$ from reactant ($\xi_R$) through transition state ($\xi_\ddagger$, where $V'(\xi_\ddagger) = 0$) to product ($\xi_P$), Toro-Labbé defines the **Reaction Force** and **Reaction Electronic Flux**:
\begin{equation}
F(\xi) := -\dfrac{dV(\xi)}{d\xi}, \qquad J(\xi) := -\dfrac{d\mu(\xi)}{d\xi}.
\end{equation}
\begin{enumerate}
\item Locate the force minimum $\xi_1 < \xi_\ddagger$ and force maximum $\xi_2 > \xi_\ddagger$ ($F'(\xi_1) = F'(\xi_2) = 0$) partitioning the IRC into three physical regions: **reactant region** $[\xi_R, \xi_1]$, **transition-state region** $[\xi_1, \xi_2]$, and **product region** $[\xi_2, \xi_P]$. Decompose the activation energy $\Delta E^\ddagger$ into structural preparation work $W_1 = -\int_{\xi_R}^{\xi_1} F(\xi)\,d\xi$ and electronic transition work $W_2 = -\int_{\xi_1}^{\xi_\ddagger} F(\xi)\,d\xi$.
\item Explain the thermodynamic analogy $J(\xi) = J_{\mathrm{pol}}(\xi) + J_{\mathrm{et}}(\xi)$ and justify why $J(\xi) > 0$ ($\mu$ decreasing toward $\xi_P$) signals spontaneous **bond-strengthening / electron-accepting** electronic activity, whereas $J(\xi) < 0$ signals **bond-weakening / preparative** activity.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Because $V(\xi)$ rises monotonically from a minimum at $\xi_R$ to a maximum at $\xi_\ddagger$, it must possess an inflection point $\xi_1 \in (\xi_R, \xi_\ddagger)$ where $V''(\xi_1) = 0$ and $F(\xi) = -V'(\xi)$ reaches its negative minimum ($F(\xi_1) < 0$, maximal restoring force). Symmetrically, on the downhill side $(\xi_\ddagger, \xi_P)$, a second inflection point $\xi_2$ marks the positive force maximum ($F(\xi_2) > 0$, maximal driving force). Integrating $F(\xi) = -dV/d\xi$ splits the activation barrier identically:
\begin{align}
\Delta E^\ddagger &= V(\xi_\ddagger) - V(\xi_R) \\
&= \underbrace{-\int_{\xi_R}^{\xi_1} F(\xi)\,d\xi}_{W_1\;\text{(structural preparation)}} \;+\; \underbrace{-\int_{\xi_1}^{\xi_\ddagger} F(\xi)\,d\xi}_{W_2\;\text{(electronic reordering)}}.
\end{align}
In $[\xi_R, \xi_1]$, geometries distort (bond stretching, angle bending) with minimal bonding topology change ($W_1$ dominates steric/conformational barriers); inside the narrow TS zone $[\xi_1, \xi_2]$, structural rearrangements pause while bond cleavage and bond formation execute rapidly ($W_2$ dominates electronic barriers); finally $[\xi_2, \xi_P]$ covers structural relaxation ($W_3 + W_4 = \Delta E_{\mathrm{rxn}} - \Delta E^\ddagger$).
\item By analogy to Fick's law of particle diffusion $J_{\mathrm{diff}} \propto -\nabla\mu$, a negative gradient of chemical potential with respect to $\xi$ drives spontaneous electronic reorganization toward lower chemical potential ($J(\xi) = -d\mu/d\xi > 0$). Partitioning $\mu(\xi)$ across a bimolecular complex $A\text{–}B$ into intramolecular polarization $J_{\mathrm{pol}}$ and intermolecular charge transfer $J_{\mathrm{et}}$:
\begin{itemize}
\item In the reactant preparation zone $[\xi_R, \xi_1]$, bond stretching weakens existing bonds and transiently destabilizes the HOMO (raising $\mu$), giving $J(\xi) < 0$ (non-spontaneous electronic preparation).
\item Passing $\xi_1$ into $[\xi_1, \xi_2]$, rapid new-bond formation stabilizes electrons into lower-energy bonding orbitals (lowering $\mu$), creating a sharp positive spike $J(\xi) > 0$ driven by spontaneous electron-density accumulation in the emerging bond.
\end{itemize}
\end{enumerate}
\end{solution}

\begin{problem}[Domingo Polarity Index ($\Delta \omega$) & Global Electron Density Transfer ($\mathrm{GEDT}$)]
Domingo classifies Diels–Alder cycloadditions as **non-polar** ($\Delta\omega < 1.0\;\mathrm{eV}$, synchronous concerted) vs. **polar** ($\Delta\omega > 2.0\;\mathrm{eV}$, asynchronous two-stage one-step) using the electrophilicity difference $\Delta\omega = |\omega_{\mathrm{E}} - \omega_{\mathrm{Nu}}|$ and the transition-state Global Electron Density Transfer $\mathrm{GEDT} \approx \Delta N_{\max,\mathrm{pair}} = \dfrac{\mu_{\mathrm{Nu}} - \mu_{\mathrm{E}}}{\eta_{\mathrm{Nu}} + \eta_{\mathrm{E}}}$.

Given $\mathrm{HOMO}/\mathrm{LUMO}$ Kohn–Sham frontier energies (in $\mathrm{eV}$, taking $\mathrm{IE} \approx -\varepsilon_{\mathrm{HOMO}}$, $\mathrm{EA} \approx -\varepsilon_{\mathrm{LUMO}}$):
\begin{itemize}
\item **Cyclopentadiene ($\mathrm{Cp}$):** $\varepsilon_{\mathrm{HOMO}} = -5.88\;\mathrm{eV}$, $\varepsilon_{\mathrm{LUMO}} = -0.72\;\mathrm{eV}$;
\item **Tetracyanoethylene ($\mathrm{TCNE}$):** $\varepsilon_{\mathrm{HOMO}} = -9.12\;\mathrm{eV}$, $\varepsilon_{\mathrm{LUMO}} = -4.65\;\mathrm{eV}$.
\end{itemize}

Compute $\mu, \eta_{\mathrm{PP}}, \omega$ for both partners, evaluate $\Delta\omega$ and predicted $\mathrm{GEDT}$, and assign the cycloaddition regime (normal vs. inverse electron demand, polar vs. non-polar).
\end{problem}

\begin{solution}
Using $\mu = \dfrac{\varepsilon_{\mathrm{HOMO}} + \varepsilon_{\mathrm{LUMO}}}{2}$, $\eta_{\mathrm{PP}} = \varepsilon_{\mathrm{LUMO}} - \varepsilon_{\mathrm{HOMO}}$, and $\omega = \dfrac{\mu^2}{2\eta_{\mathrm{PP}}}$:
\begin{itemize}
\item **Cyclopentadiene ($\mathrm{Cp}$):**
\begin{equation}
\mu_{\mathrm{Cp}} = \dfrac{-5.88 - 0.72}{2} = -3.30\;\mathrm{eV}, \quad \eta_{\mathrm{Cp}} = -0.72 - (-5.88) = 5.16\;\mathrm{eV}, \quad \omega_{\mathrm{Cp}} = \dfrac{(-3.30)^2}{2(5.16)} = 1.055\;\mathrm{eV}.
\end{equation}
\item **Tetracyanoethylene ($\mathrm{TCNE}$):**
\begin{equation}
\mu_{\mathrm{TCNE}} = \dfrac{-9.12 - 4.65}{2} = -6.885\;\mathrm{eV}, \quad \eta_{\mathrm{TCNE}} = -4.65 - (-9.12) = 4.47\;\mathrm{eV}, \quad \omega_{\mathrm{TCNE}} = \dfrac{(-6.885)^2}{2(4.47)} = 5.302\;\mathrm{eV}.
\end{equation}
\end{itemize}
Evaluating the polarity and electron-transfer descriptors:
\begin{align}
\Delta\omega &= |\omega_{\mathrm{TCNE}} - \omega_{\mathrm{Cp}}| = 5.302 - 1.055 = 4.25\;\mathrm{eV} \gg 2.0\;\mathrm{eV}, \\
\mathrm{GEDT} &\approx \dfrac{\mu_{\mathrm{Cp}} - \mu_{\mathrm{TCNE}}}{\eta_{\mathrm{Cp}} + \eta_{\mathrm{TCNE}}} = \dfrac{-3.30 - (-6.885)}{5.16 + 4.47} = \dfrac{3.585}{9.63} = 0.372\;e^-
\end{align}
(flowing from $\mathrm{Cp}$ to $\mathrm{TCNE}$).
Because $\mu_{\mathrm{Cp}} > \mu_{\mathrm{TCNE}}$ and $\omega_{\mathrm{TCNE}} = 5.30\;\mathrm{eV}$ classifies $\mathrm{TCNE}$ as a superelectrophile while $\Delta\omega = 4.25\;\mathrm{eV}$, this is a **strongly polar normal-electron-demand** cycloaddition ($\mathrm{Cp}$ acts as nucleophile, $\mathrm{TCNE}$ as electrophile) featuring large $\mathrm{GEDT} \approx 0.37\;e^-$ that drives a rapid, low-barrier reaction even at room temperature.
\end{solution}`,
    tags: ['Reaction Force', 'Electronic Flux', 'Polar Diels-Alder'],
    status: 'published',
    createdAt: '2027-01-09T03:00:00.000Z',
    updatedAt: '2027-01-09T03:00:00.000Z',
  },
  {
    id: 'ps-050-information-theoretic-dft-fisher-shannon-steric-potential',
    setCode: 'PS-050',
    title: r`Information-Theoretic DFT: Shannon Entropy, Fisher Information & Liu's Steric Potential`,
    date: '2027-01-10',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Information-Theoretic Approach (ITA)',
    summary: r`Connecting Shannon entropy $S_S[\rho]$ and Fisher information $I_F[\rho] = 8T_W[\rho]$ analytically for hydrogenic atoms, and deriving Shubin Liu's steric energy $E_{\mathrm{steric}}$ and steric potential $v_s(\mathbf{r}) = \delta T_W / \delta \rho(\mathbf{r})$.`,
    bodyTex: r`\section{Information-Theoretic Measures & Steric Potential in DFT}

In the Information-Theoretic Approach (ITA) to Conceptual DFT (Nalewajski, Parr, Sears, and Shubin Liu), the normalized shape function $\sigma(\mathbf{r}) = \rho(\mathbf{r})/N$ (or total density $\rho$) serves as a spatial probability distribution whose Shannon entropy, Fisher information, and Kullback–Leibler divergence quantify delocalization, steric crowding, and aromaticity.

\begin{problem}[Shannon Entropy, Fisher Information & Exact Hydrogenic Evaluation]
For a normalized $1$-electron density $\rho(\mathbf{r})$ ($\int \rho\,d^3r = 1$), define the **Shannon entropy** $S_S[\rho]$ and **Fisher information** $I_F[\rho]$:
\begin{equation}
S_S[\rho] := -\int \rho(\mathbf{r})\ln\rho(\mathbf{r})\,d^3r, \qquad I_F[\rho] := \int \dfrac{|\nabla\rho(\mathbf{r})|^2}{\rho(\mathbf{r})}\,d^3r.
\end{equation}
\begin{enumerate}
\item Verify the exact identity $I_F[\rho] = 8\,T_W[\rho]$ relating Fisher information to the von Weizsäcker kinetic energy functional $T_W[\rho] = \dfrac{1}{8}\int \dfrac{|\nabla\rho|^2}{\rho}\,d^3r$ (in atomic units $\hbar = m_e = 1$), and show via $T_W[\rho] = \dfrac{1}{2}\int |\nabla\sqrt{\rho}|^2\,d^3r$ why $I_F$ measures spatial **sharpness / localization** while $S_S$ measures **delocalization**.
\item Evaluate $S_S[\rho]$ and $I_F[\rho]$ analytically for the ground-state $1s$ hydrogenic ion density $\rho(r) = \dfrac{Z^3}{\pi} e^{-2Zr}$, and explain why the Stam–Sears uncertainty inequality $S_S[\rho] + \dfrac{3}{2}\ln I_F[\rho]$ remains independent of nuclear charge $Z$!
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Writing $\nabla\sqrt{\rho} = \dfrac{\nabla\rho}{2\sqrt{\rho}}$ gives $|\nabla\sqrt{\rho}|^2 = \dfrac{|\nabla\rho|^2}{4\rho}$, so
\begin{equation}
T_W[\rho] = \dfrac{1}{8}\int \dfrac{|\nabla\rho(\mathbf{r})|^2}{\rho(\mathbf{r})}\,d^3r = \dfrac{1}{2}\int |\nabla\sqrt{\rho(\mathbf{r})}|^2\,d^3r = \dfrac{1}{8}I_F[\rho].
\end{equation}
Because $I_F[\rho]$ integrates the squared gradient of $\sqrt{\rho}$, sharp radial compression or nodal localization amplifies $I_F$ ($\propto L^{-2}$), whereas spreading density evenly increases $S_S$ ($\propto 3\ln L$): the two measures respond oppositely under scale dilation $\rho_\lambda(\mathbf{r}) = \lambda^3 \rho(\lambda\mathbf{r})$, where $S_S[\rho_\lambda] = S_S[\rho] - 3\ln\lambda$ and $I_F[\rho_\lambda] = \lambda^2 I_F[\rho]$.
\item Using $\int_0^\infty 4\pi r^2 \rho(r)\,d r = 1$ and $\langle r \rangle = 4\pi \dfrac{Z^3}{\pi}\int_0^\infty r^3 e^{-2Zr}\,dr = 4Z^3 \dfrac{3!}{(2Z)^4} = \dfrac{3}{2Z}$:
\begin{align}
S_S[\rho] &= -\int \rho(\mathbf{r})\bigl(\ln(Z^3/\pi) - 2Zr\bigr)\,d^3r = -\ln\!\left(\dfrac{Z^3}{\pi}\right) + 2Z\langle r \rangle = 3 + \ln\pi - 3\ln Z, \\
I_F[\rho] &= \int \dfrac{|-2Z\hat{r}\,\rho(\mathbf{r})|^2}{\rho(\mathbf{r})}\,d^3r = 4Z^2 \int \rho(\mathbf{r})\,d^3r = 4Z^2 \quad \Bigl(\text{so } T_W = \dfrac{1}{8}(4Z^2) = \dfrac{Z^2}{2}\Bigr).
\end{align}
For $Z = 1$ (hydrogen atom), $S_S = 3 + \ln\pi \approx 4.1447$ and $I_F = 4\;\text{a.u.}$ Notice that under $Z$-scaling:
\begin{equation}
S_S[\rho] + \dfrac{3}{2}\ln I_F[\rho] = \bigl(3 + \ln\pi - 3\ln Z\bigr) + \dfrac{3}{2}\bigl(\ln 4 + 2\ln Z\bigr) = 3 + \ln(8\pi),
\end{equation}
canceling $\ln Z$ identically—a manifestation of scale invariance of the dimensionless Shannon–Fisher product $I_F e^{2S_S/3} \ge 6\pi e$!
\end{enumerate}
\end{solution}

\begin{problem}[Liu's Steric Energy Partitioning & Local Steric Potential $v_s(\mathbf{r})$]
In Shubin Liu's energy decomposition of DFT, $E[\rho] = E_{\mathrm{steric}}[\rho] + E_{\mathrm{elec}}[\rho] + E_{\mathrm{quantum}}[\rho]$, the steric energy is identified purely with the von Weizsäcker kinetic energy $E_{\mathrm{steric}}[\rho] := T_W[\rho] = \dfrac{1}{8}I_F[\rho]$ (the hypothetical kinetic energy of $N$ non-interacting bosons sharing the identical ground-state density $\rho(\mathbf{r})$), while $E_{\mathrm{quantum}}[\rho] = T_s[\rho] - T_W[\rho] + E_{\mathrm{xc}}[\rho]$ captures the Pauli exclusion and exchange–correlation energy.
\begin{enumerate}
\item Compute the functional derivative $v_s(\mathbf{r}) := \dfrac{\delta E_{\mathrm{steric}}[\rho]}{\delta \rho(\mathbf{r})}$ (assuming $\rho$ vanishes exponentially at infinity) to derive Liu's **steric potential**:
\begin{equation}
v_s(\mathbf{r}) = \dfrac{1}{8}\dfrac{|\nabla\rho(\mathbf{r})|^2}{\rho(\mathbf{r})^2} - \dfrac{1}{4}\dfrac{\nabla^2\rho(\mathbf{r})}{\rho(\mathbf{r})},
\end{equation}
and evaluate $v_s(r)$ explicitly for the $1s$ hydrogenic density $\rho(r) = \dfrac{Z^3}{\pi}e^{-2Zr}$.
\item Explain physically why $E_{\mathrm{steric}}$ increases when electron clouds compress into a smaller volume (contributing to the $\sim 12\;\mathrm{kJ\,mol^{-1}}$ rotational barrier of ethane alongside Pauli/hyperconjugative $E_{\mathrm{quantum}}$), and evaluate the integrated **steric charge** $Q_s := \int v_s(\mathbf{r})\rho(\mathbf{r})\,d^3r$ explicitly in terms of $E_{\mathrm{steric}}[\rho]$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Taking the first variation of $T_W[\rho] = \dfrac{1}{8}\int \dfrac{|\nabla\rho|^2}{\rho}\,d^3r$ and integrating the $\nabla\delta\rho$ term once by parts (surface terms vanish at infinity):
\begin{align}
\delta T_W &= \dfrac{1}{8}\int \left(\dfrac{2\nabla\rho\cdot\nabla\delta\rho}{\rho} - \dfrac{|\nabla\rho|^2}{\rho^2}\delta\rho\right)d^3r \nonumber \\
&= \int \left[-\dfrac{1}{4}\nabla\cdot\left(\dfrac{\nabla\rho}{\rho}\right) - \dfrac{1}{8}\dfrac{|\nabla\rho|^2}{\rho^2}\right]\delta\rho\,d^3r.
\end{align}
Expanding $\nabla\cdot\left(\dfrac{\nabla\rho}{\rho}\right) = \dfrac{\nabla^2\rho}{\rho} - \dfrac{|\nabla\rho|^2}{\rho^2}$ gives
\begin{equation}
v_s(\mathbf{r}) = \dfrac{\delta T_W}{\delta \rho(\mathbf{r})} = -\dfrac{1}{4}\dfrac{\nabla^2\rho}{\rho} + \dfrac{1}{4}\dfrac{|\nabla\rho|^2}{\rho^2} - \dfrac{1}{8}\dfrac{|\nabla\rho|^2}{\rho^2} = \dfrac{1}{8}\dfrac{|\nabla\rho(\mathbf{r})|^2}{\rho(\mathbf{r})^2} - \dfrac{1}{4}\dfrac{\nabla^2\rho(\mathbf{r})}{\rho(\mathbf{r})}.
\end{equation}
(Notice that in terms of $\sqrt{\rho}$, this simplifies identically to $v_s(\mathbf{r}) = -\dfrac{\nabla^2\sqrt{\rho}}{2\sqrt{\rho}}$—the exact Bohm quantum potential!) For the $1s$ hydrogenic density $\sqrt{\rho} = \sqrt{Z^3/\pi}\,e^{-Zr}$, $\nabla^2(e^{-Zr}) = \left(Z^2 - \dfrac{2Z}{r}\right)e^{-Zr}$, yielding
\begin{equation}
v_s(r) = -\dfrac{1}{2}\left(Z^2 - \dfrac{2Z}{r}\right) = \dfrac{Z}{r} - \dfrac{Z^2}{2},
\end{equation}
which cancels the attractive nuclear Coulomb potential $-\dfrac{Z}{r}$ identically up to the ground-state eigenvalue $-\dfrac{Z^2}{2}$!
\item When bulky functional groups approach (such as the eclipsed conformation of ethane or crowded $\mathrm{S_N2}$ transition states), electron density is squeezed into a smaller spatial volume, increasing $|\nabla\rho|^2/\rho$ and raising $E_{\mathrm{steric}} = T_W[\rho]$ (greater steric confinement). Integrating $v_s(\mathbf{r})\rho(\mathbf{r})$ over $\mathbb{R}^3$ using $\int \nabla^2\rho\,d^3r = 0$ (divergence theorem for localized densities) gives
\begin{equation}
\int v_s(\mathbf{r})\rho(\mathbf{r})\,d^3r = \dfrac{1}{8}\int \dfrac{|\nabla\rho|^2}{\rho}\,d^3r - \dfrac{1}{4}\int \nabla^2\rho\,d^3r = T_W[\rho] = E_{\mathrm{steric}}[\rho] > 0!
\end{equation}
Thus $v_s(\mathbf{r})\rho(\mathbf{r})$ is the exact local **steric energy density**, while $-\nabla v_s(\mathbf{r})$ defines the microscopic **steric force** driving conformational relaxation.
\end{enumerate}
\end{solution}`,
    tags: ['Information-Theoretic DFT', 'Fisher Information', 'Steric Potential'],
    status: 'published',
    createdAt: '2027-01-10T03:00:00.000Z',
    updatedAt: '2027-01-10T03:00:00.000Z',
  },
  {
    id: 'ps-051-colligative-virial-donnan-thermodynamics',
    setCode: 'PS-051',
    title: r`Colligative Freezing-Point Thermodynamics, Osmotic Virial Expansion & Donnan Equilibria`,
    date: '2027-01-11',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical Chemistry · Solutions & Macromolecules',
    summary: r`Deriving exact cryoscopic depression with $\Delta C_p$ corrections for benzoic acid dimerization in benzene, extracting polymer $M_n$ and Flory $\chi$ from osmotic virial data, and solving Donnan membrane ion partitioning.`,
    bodyTex: r`\section{Chemical Potential of Solutions & Membrane Thermodynamics}

Colligative phenomena arise directly from equating the solvent chemical potential $\mu_A(T, p, x_A) = \mu_A^*(T, p) + RT\ln a_A$ across a phase boundary or semipermeable membrane.

\begin{problem}[Exact Cryoscopic Derivation & Carboxylic Acid Dimerization]
For pure benzene (\ce{C6H6}, $M_A = 78.11\;\mathrm{g\,mol^{-1}}$), the normal freezing point is $T_f^\circ = 278.68\;\mathrm{K}$, the enthalpy of fusion is $\Delta_{\mathrm{fus}}H^\circ = 9.95\;\mathrm{kJ\,mol^{-1}}$, and $\Delta_{\mathrm{fus}}C_p^\circ = C_{p,l} - C_{p,s} = +15.8\;\mathrm{J\,K^{-1}\,mol^{-1}}$.
\begin{enumerate}
\item Integrating the Gibbs–Helmholtz equation $\dfrac{\partial (\Delta_{\mathrm{fus}}G^\circ/T)}{\partial T} = -\dfrac{\Delta_{\mathrm{fus}}H^\circ(T)}{T^2}$ from $T_f^\circ$ to $T_f$, derive the exact solvent activity relation $-\ln a_A$ including the $\Delta_{\mathrm{fus}}C_p^\circ$ heat-capacity term, and verify the ideal cryoscopic constant $K_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}}H^\circ}$ for benzene.
\item Dissolving $1.2212\;\mathrm{g}$ of benzoic acid (\ce{C6H5COOH}, $M_B = 122.12\;\mathrm{g\,mol^{-1}}$) in $50.00\;\mathrm{g}$ of benzene produces a freezing-point depression $\Delta T_f = 0.560\;\mathrm{K}$. Evaluate the van 't Hoff factor $i$, the degree of dimerization $\beta$ in $2\ce{HA} \rightleftharpoons \ce{(HA)2}$, and the molality-based dimerization constant $K_d$.
\end{enumerate}
\end{problem}

\begin{hint}
At $\Delta T_f = 0.560\;\mathrm{K}$, check whether the $\Delta_{\mathrm{fus}}C_p^\circ$ correction scales as $\mathcal{O}\!\left((\Delta T_f / T_f^\circ)^2\right)$ and compute the total effective solute molality $m_{\mathrm{eff}} = m_0\left(1 - \dfrac{\beta}{2}\right)$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item At equilibrium between pure solid solvent and solution at $T_f$, $\mu_A^*(s, T_f) = \mu_A^*(l, T_f) + RT_f\ln a_A$, so $-\ln a_A = \dfrac{\Delta_{\mathrm{fus}}G^\circ(T_f)}{RT_f}$. Writing $\Delta_{\mathrm{fus}}H^\circ(T) = \Delta_{\mathrm{fus}}H^\circ(T_f^\circ) + \Delta_{\mathrm{fus}}C_p^\circ(T - T_f^\circ)$ and integrating $\dfrac{\Delta_{\mathrm{fus}}G^\circ(T_f)}{T_f} - 0 = -\int_{T_f^\circ}^{T_f} \dfrac{\Delta_{\mathrm{fus}}H^\circ(T)}{T^2}\,dT$ gives:
\begin{equation}
-\ln a_A = \dfrac{\Delta_{\mathrm{fus}}H^\circ(T_f^\circ)}{R}\left(\dfrac{1}{T_f} - \dfrac{1}{T_f^\circ}\right) - \dfrac{\Delta_{\mathrm{fus}}C_p^\circ}{R}\left(\dfrac{T_f^\circ - T_f}{T_f} - \ln\!\left(\dfrac{T_f^\circ}{T_f}\right)\right).
\end{equation}
Expanding in $\Delta T_f = T_f^\circ - T_f \ll T_f^\circ$, the $\Delta_{\mathrm{fus}}C_p^\circ$ bracket is $\dfrac{1}{2}\left(\dfrac{\Delta T_f}{T_f^\circ}\right)^2 + \dots \approx 2.0 \times 10^{-6}$ (giving a negligible relative correction of $\sim 3.8 \times 10^{-6}$ in $\ln a_A$). In the dilute limit $-\ln x_A \approx M_A m_{\mathrm{eff}}$, giving $\Delta T_f \approx K_f m_{\mathrm{eff}}$ with
\begin{equation}
K_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}}H^\circ} = \dfrac{8.3145 \times (278.68)^2 \times 0.07811}{9950} = 5.069\;\mathrm{K\,kg\,mol^{-1}}.
\end{equation}
\item The stoichiometric molality of benzoic acid is
\begin{equation}
m_0 = \dfrac{1.2212 / 122.12}{0.05000\;\mathrm{kg}} = 0.2000\;\mathrm{mol\,kg^{-1}}.
\end{equation}
The apparent van 't Hoff factor is
\begin{equation}
i = \dfrac{\Delta T_f}{K_f m_0} = \dfrac{0.560}{5.069 \times 0.2000} = 0.5524.
\end{equation}
Since each mole of monomer undergoing dimerization ($2\ce{HA} \rightleftharpoons \ce{(HA)2}$) converts to $\dfrac{1}{2}\;\mathrm{mol}$ of dimer, total solute molality is $m_{\mathrm{eff}} = (1 - \beta)m_0 + \dfrac{1}{2}\beta m_0 = m_0\left(1 - \dfrac{\beta}{2}\right) = i\,m_0$, giving:
\begin{equation}
\beta = 2(1 - i) = 2(1 - 0.5524) = 0.8952 \quad (89.5\%\text{ dimerized}).
\end{equation}
Thus $m_{\ce{HA}} = (1 - \beta)m_0 = 0.02096\;\mathrm{mol\,kg^{-1}}$ and $m_{\ce{(HA)2}} = \dfrac{1}{2}\beta m_0 = 0.08952\;\mathrm{mol\,kg^{-1}}$, yielding
\begin{equation}
K_d = \dfrac{m_{\ce{(HA)2}}/m^\circ}{(m_{\ce{HA}}/m^\circ)^2} = \dfrac{0.08952}{(0.02096)^2} = 203.8 \approx 2.04 \times 10^2.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Osmotic Virial Expansion & Donnan Membrane Equilibrium]
\begin{enumerate}
\item The osmotic pressure $\Pi$ of an aqueous polymer solution ($\bar{v}_2 = 0.780\;\mathrm{cm^3\,g^{-1}}$, solvent molar volume $V_1 = 18.07\;\mathrm{cm^3\,mol^{-1}}$) at $298.15\;\mathrm{K}$ obeys the McMillan–Mayer virial expansion $\dfrac{\Pi}{cRT} = \dfrac{1}{M_n} + B_2 c$. Measured values are $\Pi_1 = 316.0\;\mathrm{Pa}$ at $c_1 = 5.00\;\mathrm{g\,L^{-1}}$ and $\Pi_2 = 1189\;\mathrm{Pa}$ at $c_2 = 15.00\;\mathrm{g\,L^{-1}}$. Determine the number-average molar mass $M_n$ (in $\mathrm{g\,mol^{-1}}$), the second virial coefficient $B_2$ (in $\mathrm{mol\,m^3\,kg^{-2}} = \mathrm{mol\,cm^3\,g^{-2}}$), and the Flory–Huggins interaction parameter $\chi$ using $B_2 = \dfrac{\bar{v}_2^2}{V_1}\left(\dfrac{1}{2} - \chi\right)$.
\item A compartment $\alpha$ initially contains $1.00 \times 10^{-3}\;\mathrm{M}$ of non-permeating macroion salt \ce{Na10P} ($\ce{P^{10-}}$, $z = -10$) separated by a membrane permeable only to \ce{Na+} and \ce{Cl-} from an equal-volume compartment $\beta$ initially containing $0.0500\;\mathrm{M}$ \ce{NaCl} at $298.15\;\mathrm{K}$. Find the equilibrium ion concentrations in both compartments and the total ideal osmotic pressure $\Pi$ (in $\mathrm{Pa}$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Using $RT = (8.3145)(298.15) = 2478.97\;\mathrm{J\,mol^{-1}}$ and noting $1\;\mathrm{g\,L^{-1}} = 1\;\mathrm{kg\,m^{-3}}$:
\begin{align}
\dfrac{\Pi_1}{c_1 RT} &= \dfrac{316.0}{5.00 \times 2478.97} = 0.025494\;\mathrm{mol\,kg^{-1}}, \\
\dfrac{\Pi_2}{c_2 RT} &= \dfrac{1189}{15.00 \times 2478.97} = 0.031976\;\mathrm{mol\,kg^{-1}}.
\end{align}
Computing the slope and intercept against $c$:
\begin{align}
B_2 &= \dfrac{0.031976 - 0.025494}{15.00 - 5.00} = 6.482 \times 10^{-4}\;\mathrm{mol\,m^3\,kg^{-2}}, \\
\dfrac{1}{M_n} &= 0.025494 - (6.482 \times 10^{-4})(5.00) = 0.022253\;\mathrm{mol\,kg^{-1}}, \\
M_n &= 44.94\;\mathrm{kg\,mol^{-1}} \approx 4.49 \times 10^4\;\mathrm{g\,mol^{-1}}.
\end{align}
Note that $1\;\mathrm{mol\,m^3\,kg^{-2}} = 1\;\mathrm{mol\,cm^3\,g^{-2}}$, so
\begin{equation}
\dfrac{\bar{v}_2^2}{V_1} = \dfrac{(0.780)^2}{18.07} = 0.03367\;\mathrm{mol\,cm^3\,g^{-2}} \implies \chi = \dfrac{1}{2} - \dfrac{6.482 \times 10^{-4}}{0.03367} = 0.4807 < 0.50,
\end{equation}
indicating a mildly good solvent just above the $\Theta$-point ($\chi = 0.50$).
\item Let $x = [\ce{Cl-}]_\alpha$ at equilibrium. By conservation of chloride across equal volumes, $[\ce{Cl-}]_\beta = 0.0500 - x$. Electroneutrality in each compartment requires:
\begin{equation}
[\ce{Na+}]_\alpha = x + 10(1.00 \times 10^{-3}) = x + 0.0100\;\mathrm{M}, \qquad [\ce{Na+}]_\beta = [\ce{Cl-}]_\beta = 0.0500 - x.
\end{equation}
Equating the chemical potential of diffusible \ce{NaCl}, $[\ce{Na+}]_\alpha[\ce{Cl-}]_\alpha = [\ce{Na+}]_\beta[\ce{Cl-}]_\beta$:
\begin{equation}
x(x + 0.0100) = (0.0500 - x)^2 \implies 0.110\,x = 0.00250 \implies x = 0.02273\;\mathrm{M}.
\end{equation}
Hence $[\ce{Cl-}]_\alpha = 0.02273\;\mathrm{M}$, $[\ce{Na+}]_\alpha = 0.03273\;\mathrm{M}$, and $[\ce{Na+}]_\beta = [\ce{Cl-}]_\beta = 0.02727\;\mathrm{M}$. The total osmolality difference is
\begin{equation}
\Delta c_{\mathrm{osm}} = \bigl([\ce{P^{10-}}] + [\ce{Na+}]_\alpha + [\ce{Cl-}]_\alpha\bigr) - \bigl([\ce{Na+}]_\beta + [\ce{Cl-}]_\beta\bigr) = 0.05646 - 0.05455 = 1.91 \times 10^{-3}\;\mathrm{M} = 1.91\;\mathrm{mol\,m^{-3}},
\end{equation}
yielding $\Pi = \Delta c_{\mathrm{osm}} RT = 1.91 \times 2478.97 \approx 4.73 \times 10^3\;\mathrm{Pa}$ (nearly double the $2.48 \times 10^3\;\mathrm{Pa}$ value from the macroion alone due to asymmetric Donnan counterion excess).
\end{enumerate}
\end{solution}`,
    tags: ['Thermodynamics', 'Colligative Properties', 'Donnan Equilibrium'],
    status: 'published',
    createdAt: '2027-01-11T03:00:00.000Z',
    updatedAt: '2027-01-11T03:00:00.000Z',
  },
  {
    id: 'ps-052-xrd-structure-factors-wustite-defects',
    setCode: 'PS-052',
    title: r`X-Ray Structure Factor Extinctions, Powder Indexing & Wüstite Defect Stoichiometry`,
    date: '2027-01-12',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Solid-State & Crystallography · Diffraction & Non-Stoichiometry',
    summary: r`Deriving Bravais systematic absences from complex structure factors $F_{hkl}$, indexing a cubic metal powder diffractogram with $\ce{Cu}\;K\alpha$ radiation, and solving non-stoichiometric wüstite $\ce{Fe_{1-x}O}$ defect equilibria.`,
    bodyTex: r`\section{Reciprocal-Lattice Diffraction & Point-Defect Thermodynamics}

The intensity of a powder X-ray reflection $(hkl)$ is governed by the squared modulus of the unit-cell structure factor,
\begin{equation}
F_{hkl} = \sum_{j=1}^N f_j\,\exp\!\bigl[2\pi i(h x_j + k y_j + l z_j)\bigr].
\end{equation}

\begin{problem}[Structure Factor Extinctions & Powder XRD Indexing]
\begin{enumerate}
\item Starting from fractional atomic positions in a conventional cubic unit cell, derive the systematic absence conditions ($F_{hkl} = 0$) for: (a) a body-centered cubic ($\mathrm{BCC}$) metal ($2$ atoms at $(0,0,0)$ and $\left(\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{2}\right)$), (b) a face-centered cubic ($\mathrm{FCC}$) metal ($4$ atoms at $(0,0,0)$, $\left(0,\dfrac{1}{2},\dfrac{1}{2}\right)$, $\left(\dfrac{1}{2},0,\dfrac{1}{2}\right)$, $\left(\dfrac{1}{2},\dfrac{1}{2},0\right)$), and (c) the diamond cubic lattice (an $\mathrm{FCC}$ lattice with a two-atom basis $(0,0,0)$ and $\left(\dfrac{1}{4},\dfrac{1}{4},\dfrac{1}{4}\right)$).
\item A pure metallic element exhibits $\ce{Cu}\;K\alpha$ ($\lambda = 154.06\;\mathrm{pm}$) powder diffraction peaks at $2\theta = 38.47^\circ$, $44.72^\circ$, $65.10^\circ$, $78.23^\circ$, and $82.44^\circ$. Index all five reflections to determine the Bravais lattice, lattice parameter $a$, atomic radius $r$, crystal density $\rho$ ($M = 26.9815\;\mathrm{g\,mol^{-1}}$), and element identity.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Evaluating $F_{hkl}$ explicitly for each lattice:
\begin{itemize}
\item **$\mathrm{BCC}$:** $F_{hkl} = f\bigl[1 + e^{\pi i(h+k+l)}\bigr] = f\bigl[1 + (-1)^{h+k+l}\bigr]$, which vanishes whenever **$h + k + l$ is odd**; allowed reflections satisfy $h^2 + k^2 + l^2 = 2, 4, 6, 8, 10, \dots$
\item **$\mathrm{FCC}$:** $F_{hkl} = f\bigl[1 + (-1)^{k+l} + (-1)^{h+l} + (-1)^{h+k}\bigr]$. If $h, k, l$ are **all even** or **all odd** (unmixed parity), every exponent is even and $F_{hkl} = 4f$; if parity is mixed, two exponents are odd and one is even, giving $1 - 1 - 1 + 1 = 0$. Allowed sums are $h^2 + k^2 + l^2 = 3, 4, 8, 11, 12, 16, \dots$
\item **Diamond cubic:** Multiplication by the two-atom basis factor gives $F_{hkl}^{\mathrm{diam}} = F_{hkl}^{\mathrm{FCC}}\bigl[1 + e^{i\pi(h+k+l)/2}\bigr]$. When $h, k, l$ are all even and $h + k + l = 4n + 2$ (such as $(200)$ or $(222)$), $e^{i\pi(2n+1)} = -1 \implies F_{hkl}^{\mathrm{diam}} = 0$!
\end{itemize}
\item From Bragg's law $\sin^2\theta = \dfrac{\lambda^2}{4a^2}(h^2 + k^2 + l^2)$, computing $\sin^2\theta$ and ratios relative to $\sin^2\theta_1$:
\begin{align}
\sin^2(19.235^\circ) &= 0.10852 \quad (\text{ratio } 1.000 \times 3 = 3.00 \implies (111)), \\
\sin^2(22.36^\circ) &= 0.14469 \quad (\text{ratio } 1.333 \times 3 = 4.00 \implies (200)), \\
\sin^2(32.55^\circ) &= 0.28945 \quad (\text{ratio } 2.667 \times 3 = 8.00 \implies (220)), \\
\sin^2(39.115^\circ) &= 0.39804 \quad (\text{ratio } 3.668 \times 3 = 11.00 \implies (311)), \\
\sin^2(41.22^\circ) &= 0.43422 \quad (\text{ratio } 4.001 \times 3 = 12.00 \implies (222)).
\end{align}
The integer sequence $3 : 4 : 8 : 11 : 12$ uniquely identifies an **$\mathrm{FCC}$ lattice** ($Z = 4$). Using $a = \dfrac{\lambda\sqrt{h^2+k^2+l^2}}{2\sin\theta}$ across all five peaks gives $a = 404.95\;\mathrm{pm}$ ($4.0495\;\text{\AA}$). Since face-diagonal contact obeys $4r = a\sqrt{2}$:
\begin{equation}
r = \dfrac{a}{2\sqrt{2}} = \dfrac{404.95}{2.8284} = 143.2\;\mathrm{pm}, \qquad \rho = \dfrac{4 \times 26.9815}{6.02214 \times 10^{23} \times (404.95 \times 10^{-10}\;\mathrm{cm})^3} = 2.699\;\mathrm{g\,cm^{-3}},
\end{equation}
identifying **aluminum ($\ce{Al}$)**.
\end{enumerate}
\end{solution}

\begin{problem}[Non-Stoichiometric Wüstite ($\ce{Fe_{1-x}O}$) & Kröger–Vink Mass Action]
Wüstite adopts a rock-salt (\ce{NaCl}) structure ($Z = 4$ formula units based on a complete $\ce{O^{2-}}$ sublattice) in which iron vacancies $V_{\ce{Fe}}''$ are charge-compensated by $\ce{Fe^{3+}}$ electron holes ($\mathrm{h}^\bullet \equiv \ce{Fe_{Fe}^\bullet}$).
\begin{enumerate}
\item A wüstite sample has lattice parameter $a = 429.2\;\mathrm{pm}$ and measured bulk density $\rho = 5.640\;\mathrm{g\,cm^{-3}}$ ($M_{\ce{Fe}} = 55.845$, $M_{\ce{O}} = 15.999\;\mathrm{g\,mol^{-1}}$). Assuming all vacancies reside exclusively on the cation sublattice, calculate the non-stoichiometry parameter $x$ in $\ce{Fe_{1-x}O}$ and the percentage of iron atoms present as $\ce{Fe^{3+}}$.
\item Write the balanced Kröger–Vink defect incorporation equilibrium for $\ce{O2}(g)$ forming $V_{\ce{Fe}}''$ and $\mathrm{h}^\bullet$, and derive the power-law dependence of electrical conductivity $\sigma \propto [\mathrm{h}^\bullet] \propto P_{\ce{O2}}^{1/n}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Because the anion sublattice has $4$ $\ce{O^{2-}}$ ions per unit cell, there are $4$ formula units of $\ce{Fe_{1-x}O}$ per cell. Computing the apparent molar mass $M_{\mathrm{cell}}/4$ from the measured density:
\begin{equation}
M(\ce{Fe_{1-x}O}) = \dfrac{\rho N_A a^3}{4} = \dfrac{5.640 \times 6.02214 \times 10^{23} \times (429.2 \times 10^{-10})^3}{4} = 67.135\;\mathrm{g\,mol^{-1}}.
\end{equation}
Equating to $(1 - x)(55.845) + 15.999 = 67.135$:
\begin{equation}
1 - x = \dfrac{67.135 - 15.999}{55.845} = 0.9157 \implies x = 0.0843 \quad (\ce{Fe_{0.9157}O}).
\end{equation}
Charge neutrality per formula unit requires $2n_{\ce{Fe^{2+}}} + 3n_{\ce{Fe^{3+}}} = 2$ alongside $n_{\ce{Fe^{2+}}} + n_{\ce{Fe^{3+}}} = 1 - x$, giving $n_{\ce{Fe^{3+}}} = 2x = 0.1686$. Hence the fraction of iron oxidized to $\ce{Fe^{3+}}$ is
\begin{equation}
\dfrac{n_{\ce{Fe^{3+}}}}{1 - x} = \dfrac{2x}{1 - x} = \dfrac{0.1686}{0.9157} = 0.1841 \quad (18.4\%).
\end{equation}
\item Incorporating half a mole of $\ce{O2}(g)$ creates one normal lattice oxygen, one doubly negatively charged iron vacancy, and two holes:
\begin{equation}
\dfrac{1}{2}\ce{O2}(g) \rightleftharpoons \ce{O_O^\times} + V_{\ce{Fe}}'' + 2\,\mathrm{h}^\bullet, \qquad K_{\mathrm{ox}} = \dfrac{[V_{\ce{Fe}}''][\mathrm{h}^\bullet]^2}{P_{\ce{O2}}^{1/2}}.
\end{equation}
Applying the Brouwer electroneutrality approximation $[\mathrm{h}^\bullet] \approx 2[V_{\ce{Fe}}'']$ yields $\dfrac{1}{2}[\mathrm{h}^\bullet]^3 = K_{\mathrm{ox}} P_{\ce{O2}}^{1/2}$, so
\begin{equation}
[\mathrm{h}^\bullet] = (2K_{\mathrm{ox}})^{1/3} P_{\ce{O2}}^{1/6} \implies \sigma \propto P_{\ce{O2}}^{+1/6} \quad (n = 6,\; p\text{-type semiconductor}).
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Crystallography', 'XRD', 'Solid-State Defects'],
    status: 'published',
    createdAt: '2027-01-12T03:00:00.000Z',
    updatedAt: '2027-01-12T03:00:00.000Z',
  },
  {
    id: 'ps-053-complexometric-edta-masking-titrations',
    setCode: 'PS-053',
    title: r`Complexometric EDTA Titrations, Competing Ligands & Masking/Demasking Analysis`,
    date: '2027-01-13',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Analytical Chemistry · Ringbom Conditional Constants',
    summary: r`Computing Ringbom conditional formation constants $K'_{\mathrm{MY}} = \alpha_{\mathrm{M}}\alpha_{\ce{Y^{4-}}}K_{\mathrm{MY}}$ for ammoniacal $\ce{Zn^{2+}}$-EDTA titrations and solving multi-metal $\mathrm{pH}$/cyanide masking–demasking mixtures.`,
    bodyTex: r`\section{Ringbom Conditional Equilibria & Selective Complexometry}

In buffered complexometric titrations with \ce{H4Y} ($\mathrm{EDTA}$), both protonation of $\ce{Y^{4-}}$ and auxiliary complexation of the metal ion $\ce{M^{n+}}$ by buffer ligands $L$ (such as $\ce{NH3}$) shift the effective thermodynamic stability:
\begin{equation}
K'_{\mathrm{MY}} = \dfrac{[\ce{MY}]}{C_{\mathrm{M}}' C_{\mathrm{Y}}'} = \alpha_{\mathrm{M}} \alpha_{\ce{Y^{4-}}} K_{\mathrm{MY}},
\end{equation}
where $\alpha_{\mathrm{M}} = \dfrac{[\ce{M^{n+}}]}{C_{\mathrm{M}}'}$ and $\alpha_{\ce{Y^{4-}}} = \dfrac{[\ce{Y^{4-}}]}{C_{\mathrm{Y}}'}$.

\begin{problem}[Ammoniacal $\ce{Zn^{2+}}$–EDTA Titration Curve]
A $50.00\;\mathrm{mL}$ aliquot of $0.0100\;\mathrm{M}$ $\ce{Zn^{2+}}$ is buffered at $\mathrm{pH} = 10.00$ ($\alpha_{\ce{Y^{4-}}} = 0.35$) with a fixed free ammonia concentration $[\ce{NH3}] = 0.100\;\mathrm{M}$, and titrated with $0.0100\;\mathrm{M}$ $\mathrm{EDTA}$. Given $\log K_{\ce{ZnY}} = 16.50$ and overall zinc–ammine formation constants $\log\beta_1 = 2.21$, $\log\beta_2 = 4.50$, $\log\beta_3 = 6.86$, $\log\beta_4 = 8.89$:
\begin{enumerate}
\item Calculate $\alpha_{\ce{Zn^{2+}}}$ and the conditional formation constant $K'_{\ce{ZnY}}$.
\item Compute exact $\mathrm{pZn} = -\log_{10}[\ce{Zn^{2+}}]$ at titrant volumes $V = 0.00$, $25.00$, $50.00$ (equivalence), and $55.00\;\mathrm{mL}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Summing all $\ce{Zn(NH3)}_j^{2+}$ species ($j = 0,\dots,4$) at $[\ce{NH3}] = 0.100\;\mathrm{M}$:
\begin{align}
\alpha_{\ce{Zn^{2+}}}^{-1} &= 1 + 10^{2.21}(0.1) + 10^{4.50}(0.1)^2 + 10^{6.86}(0.1)^3 + 10^{8.89}(0.1)^4 \nonumber \\
&= 1 + 16.22 + 316.2 + 7244 + 77{,}625 = 8.520 \times 10^4,
\end{align}
so $\alpha_{\ce{Zn^{2+}}} = 1.174 \times 10^{-5}$. Thus the conditional stability constant is
\begin{equation}
K'_{\ce{ZnY}} = (1.174 \times 10^{-5})(0.35)(3.162 \times 10^{16}) = 1.299 \times 10^{11}.
\end{equation}
\item Using $[\ce{Zn^{2+}}] = \alpha_{\ce{Zn^{2+}}} C_{\mathrm{Zn}}'$ across the four regimes:
\begin{itemize}
\item **$V = 0.00\;\mathrm{mL}$:** $C_{\mathrm{Zn}}' = 0.0100\;\mathrm{M} \implies [\ce{Zn^{2+}}] = (1.174 \times 10^{-5})(0.0100) = 1.174 \times 10^{-7}\;\mathrm{M} \implies \mathrm{pZn} = 6.93$.
\item **$V = 25.00\;\mathrm{mL}$ ($50\%$):** $C_{\mathrm{Zn}}' = 0.0100 \times \dfrac{25.00}{75.00} = 3.333 \times 10^{-3}\;\mathrm{M} \implies [\ce{Zn^{2+}}] = 3.913 \times 10^{-8}\;\mathrm{M} \implies \mathrm{pZn} = 7.41$.
\item **$V = 50.00\;\mathrm{mL}$ (equivalence):** $C_{\ce{ZnY}} = \dfrac{0.0100 \times 50.00}{100.00} = 5.00 \times 10^{-3}\;\mathrm{M}$, and $C_{\mathrm{Zn}}' = C_{\mathrm{Y}}' = \sqrt{\dfrac{C_{\ce{ZnY}}}{K'_{\ce{ZnY}}}} = \sqrt{\dfrac{5.00 \times 10^{-3}}{1.299 \times 10^{11}}} = 1.962 \times 10^{-7}\;\mathrm{M}$. Multiplying by $\alpha_{\ce{Zn^{2+}}}$ gives $[\ce{Zn^{2+}}] = 2.303 \times 10^{-12}\;\mathrm{M} \implies \mathrm{pZn} = 11.64$.
\item **$V = 55.00\;\mathrm{mL}$ ($110\%$):** $C_{\ce{ZnY}} = \dfrac{0.500}{105.0}\;\mathrm{M}$ and excess EDTA $C_{\mathrm{Y}}' = \dfrac{0.0500}{105.0}\;\mathrm{M}$, so $C_{\mathrm{Zn}}' = \dfrac{C_{\ce{ZnY}}}{K'_{\ce{ZnY}} C_{\mathrm{Y}}'} = \dfrac{10.0}{1.299 \times 10^{11}} = 7.698 \times 10^{-11}\;\mathrm{M}$. Thus $[\ce{Zn^{2+}}] = (1.174 \times 10^{-5})(7.698 \times 10^{-11}) = 9.036 \times 10^{-16}\;\mathrm{M} \implies \mathrm{pZn} = 15.04$.
\end{itemize}
\end{enumerate}
\end{solution}

\begin{problem}[Sequential Masking & Back-Titration of a \ce{Bi^{3+}}/\ce{Pb^{2+}}/\ce{Zn^{2+}} Alloy]
A $25.00\;\mathrm{mL}$ acidic digest containing \ce{Bi^{3+}}, \ce{Pb^{2+}}, and \ce{Zn^{2+}} ($\log K_{\mathrm{MY}} = 27.94, 18.04, 16.50$, respectively) is analyzed in three steps using $0.02000\;\mathrm{M}$ $\mathrm{EDTA}$:
\begin{enumerate}
\item Adjusted to $\mathrm{pH} = 1.50$ ($\alpha_{\ce{Y^{4-}}} = 6.5 \times 10^{-16}$), direct titration with xylenol orange consumes $12.40\;\mathrm{mL}$ of EDTA. Prove quantitatively why \ce{Bi^{3+}} is titrated cleanly while \ce{Pb^{2+}} and \ce{Zn^{2+}} do not interfere ($K'_{\mathrm{MY}} \ge 10^6$ feasibility criterion).
\item Next, the same flask is buffered to $\mathrm{pH} = 5.50$ with hexamine and requires an additional $28.60\;\mathrm{mL}$ of EDTA to reach a second endpoint. Finally, a fresh $25.00\;\mathrm{mL}$ aliquot is adjusted to $\mathrm{pH} = 10.00$, excess tartrate (an auxiliary ligand preventing \ce{Bi^{3+}} hydroxide precipitation) and excess $\ce{KCN}$ are added, and titration requires $30.10\;\mathrm{mL}$ of $0.02000\;\mathrm{M}$ EDTA; subsequent addition of formaldehyde–acetic acid (\ce{HCHO}/\ce{HOAc}) selectively liberates one masked ion, which consumes $10.90\;\mathrm{mL}$ of EDTA. Determine the molarities of \ce{Bi^{3+}}, \ce{Pb^{2+}}, and \ce{Zn^{2+}} in the digest (verify consistency across the independent steps!).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item At $\mathrm{pH} = 1.50$ ($\alpha_{\ce{Y^{4-}}} = 6.5 \times 10^{-16}$):
\begin{align}
K'_{\ce{BiY}} &= (6.5 \times 10^{-16})(10^{27.94}) = 5.7 \times 10^{12} \gg 10^6 \quad (\text{quantitative}), \\
K'_{\ce{PbY}} &= (6.5 \times 10^{-16})(10^{18.04}) = 7.1 \times 10^2 \ll 10^6, \qquad K'_{\ce{ZnY}} = 21 \ll 10^6,
\end{align}
so neither \ce{Pb^{2+}} nor \ce{Zn^{2+}} binds EDTA significantly at $\mathrm{pH} = 1.50$. Thus
\begin{equation}
[\ce{Bi^{3+}}] = \dfrac{0.02000 \times 12.40}{25.00} = 0.009920\;\mathrm{M}.
\end{equation}
\item At $\mathrm{pH} = 5.50$, both \ce{Pb^{2+}} ($\log K' \approx 12.6$) and \ce{Zn^{2+}} ($\log K' \approx 11.1$) react quantitatively with EDTA, so the second endpoint ($28.60\;\mathrm{mL}$) equals the sum $n_{\ce{Pb}} + n_{\ce{Zn}}$:
\begin{equation}
[\ce{Pb^{2+}}] + [\ce{Zn^{2+}}] = \dfrac{0.02000 \times 28.60}{25.00} = 0.02288\;\mathrm{M}.
\end{equation}
In the fresh aliquot at $\mathrm{pH} = 10.00$, cyanide masks \ce{Zn^{2+}} tightly as \ce{[Zn(CN)4]^{2-}} ($\log\beta_4 = 19.6$), while tartrate prevents \ce{Bi^{3+}} hydrolysis without outcompeting EDTA and \ce{Pb^{2+}} does not form strong tetracyano complexes, so the $30.10\;\mathrm{mL}$ titration gives $n_{\ce{Bi}} + n_{\ce{Pb}}$:
\begin{equation}
[\ce{Bi^{3+}}] + [\ce{Pb^{2+}}] = \dfrac{0.02000 \times 30.10}{25.00} = 0.02408\;\mathrm{M} \implies [\ce{Pb^{2+}}] = 0.02408 - 0.009920 = 0.01416\;\mathrm{M}.
\end{equation}
Formaldehyde destroys the zinc–cyanide complex selectively ($\ce{[Zn(CN)4]^{2-} + 4HCHO + 4H+ -> Zn^{2+} + 4HOCH2CN}$), freeing \ce{Zn^{2+}} alone for titration ($10.90\;\mathrm{mL}$):
\begin{equation}
[\ce{Zn^{2+}}] = \dfrac{0.02000 \times 10.90}{25.00} = 0.008720\;\mathrm{M}.
\end{equation}
Cross-checking with step 2: $[\ce{Pb^{2+}}] + [\ce{Zn^{2+}}] = 0.01416 + 0.008720 = 0.02288\;\mathrm{M}$, matching the $28.60\;\mathrm{mL}$ hexamine sum identically!
\end{enumerate}
\end{solution}`,
    tags: ['Analytical', 'EDTA', 'Complexometry'],
    status: 'published',
    createdAt: '2027-01-13T03:00:00.000Z',
    updatedAt: '2027-01-13T03:00:00.000Z',
  },
  {
    id: 'ps-054-favorskii-luche-baeyer-villiger-beckmann',
    setCode: 'PS-054',
    title: r`Favorskii Ring Contraction, Luche Reduction, Retentive Baeyer–Villiger & Beckmann Rearrangement`,
    date: '2027-01-14',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Mechanisms · Skeletal Rearrangements & Isotopic Labeling',
    summary: r`Rationalizing $\ce{^{14}C}$-scrambling in Favorskii ring contraction via a symmetric cyclopropanone, $\ce{Ce^{3+}}$ hard/soft switching in Luche reduction, retentive Baeyer–Villiger oxidation of $(-)$-menthone, and antiperiplanar Beckmann stereospecificity.`,
    bodyTex: r`\section{Carbanion/Carbonyl Skeletal Rearrangements & Chemoselectivity}

\begin{problem}[Favorskii $\ce{^{14}C}$ Isotopic Scrambling & Luche 1,2-Reduction]
Consider the two classical organic transformations below:
\chemdiagram{ps054-favorskii-scheme}
\begin{enumerate}
\item When $2$-chlorocyclohexanone ($\mathbf{1}$) specifically labeled with $\ce{^{14}C}$ at $\mathrm{C2}$ (the $\mathrm{C\text{-}Cl}$ carbon) undergoes Favorskii rearrangement with $\ce{NaOMe}/\ce{MeOH}$, methyl cyclopentanecarboxylate ($\mathbf{A}$) is isolated. Using the cyclopropanone mechanism (Loftfield's classic labeling proof), determine the **exact percentage and ring/carbonyl positions** of $\ce{^{14}C}$ in $\mathbf{A}$, and explain why $1$-chlorobicyclo$[2.2.1]$heptan-$2$-one cannot form a symmetric cyclopropanone yet undergoes a **semibenzilic** ring contraction.
\item Predict the structure of major product $\mathbf{B}$ from $\Delta^{1,9}$-$2$-octalone ($\mathbf{2}$) with $\ce{NaBH4}/\ce{CeCl3\cdot 7H2O}$, explaining via HSAB theory and catalytic $\ce{Ce^{3+}}$–alcohol solvation why $\ce{CeCl3}$ suppresses $1,4$-conjugate reduction.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Deprotonation at the non-halogenated $\alpha'$-carbon ($\mathrm{C6}$) generates an enolate that displaces $\mathrm{Cl}^-$ intramolecularly via $3$-exo-tet closure to form the symmetrical $C_{2v}$ **bicyclo$[3.1.0]$hexan-$6$-one** cyclopropanone intermediate. In this symmetric cyclopropanone, original $\mathrm{C2}$ ($\ce{^{14}C}$) and $\mathrm{C6}$ become chemically equivalent cyclopropane bridgeheads flanking the bridge carbonyl ($\mathrm{C1}=\mathrm{O}$). Nucleophilic addition of $\ce{MeO^-}$ at the cyclopropanone carbonyl opens either the $\mathrm{C1\text{-}C6}$ bond or the $\mathrm{C1\text{-}C2}$ bond with equal $50:50$ probability:
\begin{itemize}
\item **$\mathrm{C1\text{-}C6}$ cleavage ($50\%$):** The $-\mathrm{CO_2Me}$ ester carbon remains bonded to $\mathrm{C2}$, placing $\ce{^{14}C}$ at the ring $\alpha$-methine carbon **$\mathrm{C1}_{\text{ring}}$ ($50\%$)**.
\item **$\mathrm{C1\text{-}C2}$ cleavage ($50\%$):** The $-\mathrm{CO_2Me}$ ester carbon remains bonded to $\mathrm{C6}$ instead, placing $\ce{^{14}C}$ at an adjacent ortho-methylene ring carbon (**$25\%$ at $\mathrm{C2}_{\text{ring}}$ and $25\%$ at $\mathrm{C5}_{\text{ring}}$** by ring symmetry, with $0\%$ in $-\mathrm{CO_2Me}$, $\mathrm{C3}_{\text{ring}}$, or $\mathrm{C4}_{\text{ring}}$).
\end{itemize}
Meanwhile, bridgehead $1$-chlorobicyclo$[2.2.1]$heptan-$2$-one lacks an enolizable $\alpha'$-proton that can generate a strained Bredt-violating cyclopropanone; instead, $\ce{MeO^-}$ adds directly to $\mathrm{C=O}$ followed by concerted $1,2$-alkyl migration displacing $\mathrm{Cl}^-$ (**semibenzilic** mechanism).
\item In Luche reduction, hard oxophilic $\ce{Ce^{3+}}$ coordinates strongly to $\ce{MeOH}$ and then binds the carbonyl oxygen, accelerating $\ce{NaBH4 + MeOH -> NaBH(OMe)_n}$ formation; harder methoxyborohydride species selectively deliver hydride in a $1,2$-fashion to the $\ce{Ce^{3+}}$-activated carbonyl carbon ($\mathrm{C2}$), producing the **allylic alcohol $\Delta^{1,9}$-$2$-octalol ($\mathbf{B}$)** in $>98\%$ chemoselectivity without conjugate saturation of the double bond.
\end{enumerate}
\end{solution}

\begin{problem}[Retentive Baeyer–Villiger Oxidation & Antiperiplanar Beckmann Rearrangement]
Examine the stereospecific oxidative and nitrogen-insertion rearrangements below:
\chemdiagram{ps054-bv-beckmann-scheme}
\begin{enumerate}
\item Using $\ce{^{18}O}$ carbonyl-labeled *m*-CPBA ($\mathrm{ArC({=}^{18}O)OOH}$), determine which oxygen atom of lactone $\mathbf{C}$ (carbonyl $\mathrm{C=O}$ vs. endocyclic $-\mathrm{O}-$) carries the $\ce{^{18}O}$ label, justify why the secondary $\mathrm{C2}$-isopropyl carbon migrates over the $\mathrm{C6}$-methylene, and assign the $(R)/(S)$ configuration of lactone $\mathbf{C}$.
\item Predict the product if the pure **$(Z)$-acetophenone oxime** isomer is treated with $\ce{TsCl}/\mathrm{Py}$ instead of the $(E)$-isomer, and explain why **$(Z)$-pivalophenone oxime** ($\mathrm{PhC(=NOH)CMe_3}$, where $-\ce{C6H5} > -\ce{C(CH3)3}$ by CIP priority so $-\mathrm{CMe_3}$ sits *anti* to $-\mathrm{OH}$) undergoes **second-order Beckmann fragmentation** upon acid treatment.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item In the Criegee intermediate formed from $(-)$-menthone and $\mathrm{ArC({=}^{18}O)OOH}$, the $\ce{^{18}O}$ atom resides solely on the **leaving carboxylate carbonyl**, NOT in the weak $\mathrm{O\text{-}O}$ peroxide bridge; therefore, **neither** oxygen in lactone $\mathbf{C}$ incorporates $\ce{^{18}O}$ ($100\%$ of the label departs in $m\text{-}\ce{ClC6H4CO^{18}OH}$)! Concerted $1,2$-migration into the $\sigma^*_{\mathrm{O\text{-}O}}$ antibonding orbital builds partial positive charge on the migrating group, favoring the more substituted carbon ($3^\circ > 2^\circ > 1^\circ > \mathrm{Me}$); thus the secondary $\mathrm{C2}$ stereocenter migrates selectively with **strict retention of configuration**, converting $(2S, 5R)$-menthone into **$(4R, 7S)$-$7$-isopropyl-$4$-methyloxepan-$2$-one ($\mathbf{C}$)**.
\item Because Beckmann rearrangement proceeds via concerted antiperiplanar $1,2$-migration opposite the leaving $-\mathrm{OTs}$ group:
\begin{itemize}
\item **$(E)$-Acetophenone oxime** places $\mathrm{Ph}$ *trans* (anti) to $-\mathrm{OH}$, giving acetanilide ($\mathbf{D}$, $\ce{PhNHCOCH3}$).
\item **$(Z)$-Acetophenone oxime** places $\ce{CH3}$ *trans* (anti) to $-\mathrm{OH}$, so methyl migrates to yield **$N$-methylbenzamide ($\ce{PhCONHCH3}$)**.
\item In **$(Z)$-pivalophenone oxime** (the sterically favored isomer placing $-\mathrm{CMe_3}$ *anti* to $-\mathrm{OH}$, since phenyl outranks *tert*-butyl at CIP sphere 2), cleavage of the $\mathrm{C\text{-}CMe_3}$ bond synchronously eliminates $\ce{H2O}$ directly into a stabilized tertiary carbocation (**second-order Beckmann fragmentation**) instead of $1,2$-migration, yielding **benzonitrile ($\ce{PhC#N}$)** plus the **$t$-butyl cation ($\ce{Me3C^+}$)** (giving isobutylene or $t$-butanol upon aqueous workup).
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Organic Synthesis', 'Favorskii', 'Baeyer-Villiger', 'Beckmann'],
    status: 'published',
    createdAt: '2027-01-14T03:00:00.000Z',
    updatedAt: '2027-01-14T03:00:00.000Z',
  },
  {
    id: 'ps-055-carbohydrate-anomeric-mutarotation-periodate',
    setCode: 'PS-055',
    title: r`Carbohydrate Anomeric Effect, Mutarotation Kinetics & Periodate/Permethylation Proof`,
    date: '2027-01-15',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Bioorganic Chemistry · Stereoelectronic & Structural Elucidation',
    summary: r`Explaining the $n_{\mathrm{O5}} \to \sigma^*_{\mathrm{C1\text{-}O}}$ anomeric preference in methyl D-glucopyranosides, solving coupled mutarotation optical-rotation kinetics, and determining glycosidic linkage connectivity via permethylation and $\ce{NaIO4}$ cleavage.`,
    bodyTex: r`\section{Stereoelectronics & Chemical Degradation of Carbohydrates}

\begin{problem}[Anomeric Equilibrium & First-Order Mutarotation Kinetics]
\chemdiagram{ps055-anomeric-scheme}
\begin{enumerate}
\item Explain the **endo-anomeric effect** ($n_{\mathrm{O5}} \to \sigma^*_{\mathrm{C1\text{-}OCH_3}}$ hyperconjugation and $\mathrm{C5\text{-}O5\text{-}C1\text{-}OCH_3}$ dipole alignment) and compute the equilibrium $\alpha : \beta$ percentage ratio of methyl D-glucopyranoside in acidic methanol at $298.15\;\mathrm{K}$ given $\Delta G^\circ_{\beta \to \alpha} = -1.80\;\mathrm{kJ\,mol^{-1}}$ (where steric $A$-value preference favors $\beta$ by $+4.20\;\mathrm{kJ\,mol^{-1}}$ while electronic anomeric stabilization favors $\alpha$ by $-6.00\;\mathrm{kJ\,mol^{-1}}$). Contrast why free D-glucose in **water** instead equilibrates to only $36.4\%$ $\alpha$-anomer.
\item Pure crystalline $\alpha$-D-glucose ($[\alpha]_D = +112.2^\circ$) and pure $\beta$-D-glucose ($[\alpha]_D = +18.7^\circ$) mutarotate in water at $298.15\;\mathrm{K}$ to an equilibrium specific rotation $[\alpha]_{D,\mathrm{eq}} = +52.7^\circ$, with an observed first-order relaxation rate constant $k_{\mathrm{obs}} = k_1 + k_{-1} = 2.40 \times 10^{-2}\;\mathrm{min^{-1}}$ for $\alpha \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} \beta$. Determine the equilibrium ratio $K = [\beta]/[\alpha]$, the individual forward and reverse rate constants $k_1$ and $k_{-1}$, and the time $t$ required for $[\alpha]_D$ starting from pure $\alpha$-D-glucose to reach $+75.0^\circ$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item In the $ {}^{4}C_1$ chair of methyl $\alpha$-D-glucopyranoside, an axial lone-pair orbital on ring oxygen $\mathrm{O5}$ lies strictly **antiperiplanar** ($\phi = 180^\circ$) to the axial $\mathrm{C1\text{-}OCH_3}$ antibonding orbital $\sigma^*_{\mathrm{C1\text{-}O}}$, permitting strong $n_{\mathrm{O5}} \to \sigma^*_{\mathrm{C1\text{-}O}}$ electron delocalization (shortening $\mathrm{O5\text{-}C1}$ and lengthening $\mathrm{C1\text{-}O1}$), while placing the $\mathrm{C1\text{-}O1}$ and $\mathrm{C5\text{-}O5\text{-}C1}$ dipoles nearly antiparallel (reducing electrostatic repulsion). At $298.15\;\mathrm{K}$ ($RT = 2.479\;\mathrm{kJ\,mol^{-1}}$):
\begin{equation}
K = \dfrac{[\alpha]}{[\beta]} = \exp\!\left(-\dfrac{\Delta G^\circ_{\beta\to\alpha}}{RT}\right) = \exp\!\left(+\dfrac{1.80}{2.479}\right) = 2.067 \implies \%\alpha = \dfrac{2.067}{3.067} = 67.4\%, \quad \%\beta = 32.6\%.
\end{equation}
In **water**, high solvent dielectric constant ($\varepsilon_r = 78.4$) screens dipole–dipole repulsion strongly and water preferentially hydrogen-bonds to the more sterically accessible **equatorial** $\mathrm{C1\text{-}OH}$ of the $\beta$-anomer, flipping preference to $36.4\%$ $\alpha$ and $63.6\%$ $\beta$.
\item By linear additivity of specific rotations, $x_\alpha(112.2) + (1 - x_\alpha)(18.7) = 52.7$:
\begin{equation}
x_{\alpha,\mathrm{eq}} = \dfrac{52.7 - 18.7}{112.2 - 18.7} = \dfrac{34.0}{93.5} = 0.3636 \;(36.4\%), \qquad x_{\beta,\mathrm{eq}} = 0.6364 \implies K = \dfrac{k_1}{k_{-1}} = \dfrac{0.6364}{0.3636} = 1.750.
\end{equation}
Solving $k_1 + k_{-1} = 2.40 \times 10^{-2}\;\mathrm{min^{-1}}$ with $k_1 = 1.750\,k_{-1}$:
\begin{equation}
k_{-1} = \dfrac{2.40 \times 10^{-2}}{2.750} = 8.73 \times 10^{-3}\;\mathrm{min^{-1}}, \qquad k_1 = 1.53 \times 10^{-2}\;\mathrm{min^{-1}}.
\end{equation}
Reversible first-order approach to equilibrium follows $\dfrac{[\alpha]_t - [\alpha]_{\mathrm{eq}}}{[\alpha]_0 - [\alpha]_{\mathrm{eq}}} = e^{-k_{\mathrm{obs}} t}$:
\begin{equation}
t = -\dfrac{1}{2.40 \times 10^{-2}}\ln\!\left(\dfrac{75.0 - 52.7}{112.2 - 52.7}\right) = -\dfrac{1}{0.0240}\ln(0.3748) = 40.9\;\mathrm{min}.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Permethylation & Periodate Degradation of $\beta$-D-Cellobiose]
\chemdiagram{ps055-cellobiose-diagram}
\begin{enumerate}
\item Reducing disaccharide $\beta$-D-cellobiose undergoes exhaustive methylation ($\ce{MeI}/\ce{Ag2O}$) followed by aqueous $\ce{HCl}$ hydrolysis. Identify the two resulting $O$-methylated D-glucose monosaccharides and explain why anomeric $\mathrm{C1\text{-}OCH_3}$ hydrolyzes cleanly while ether methyls ($\mathrm{C2, C3, C6\text{-}OCH_3}$) survive.
\item To distinguish $(1 \to 4)$ from $(1 \to 6)$ linkage without ambiguity, cellobiose is converted cleanly to **methyl $\beta$-D-cellobioside** (locking both rings as pyranosides) and oxidized with excess $\ce{NaIO4}$. Calculate the exact molar equivalents of $\ce{NaIO4}$ consumed, $\ce{HCOOH}$ released, and $\ce{HCHO}$ released per mole of methyl $\beta$-D-cellobioside, and contrast these counts against **methyl $\beta$-D-gentiobioside** ($\beta$-$(1 \to 6)$-linked D-glucose dimer).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Exhaustive $\ce{MeI}/\ce{Ag2O}$ methylates all $8$ free $-\mathrm{OH}$ groups to form octa-$O$-methyl-$\beta$-D-cellobiose. Acidic hydrolysis cleaves **only acetal bonds** ($\mathrm{C1'\text{-}O\text{-}C4}$ glycosidic bond and $\mathrm{C1\text{-}OCH_3}$ methyl glycoside) via oxocarbenium intermediates, leaving stable aliphatic ethers untouched. This yields an equimolar $1:1$ mixture of:
\begin{itemize}
\item **$2,3,4,6$-tetra-$O$-methyl-D-glucose** (from the non-reducing glucopyranosyl ring), and
\item **$2,3,6$-tri-$O$-methyl-D-glucose** (from the reducing ring, where $\mathrm{C4\text{-}OH}$ was engaged in the glycosidic bond).
\end{itemize}
\item Periodate ($\ce{IO4^-}$) cleaves each $1,2$-diol bond quantitatively using $1\;\mathrm{eq}$ $\ce{NaIO4}$, converting a middle secondary alcohol in a contiguous triol (\ce{-CH(OH)-CH(OH)-CH(OH)-}) into $1\;\mathrm{eq}$ formic acid ($\ce{HCOOH}$), and a primary terminal \ce{-CH(OH)-CH2OH} only if present into $\ce{HCHO}$:
\begin{itemize}
\item **Methyl $\beta$-D-cellobioside ($\beta$-$(1\to 4)$):** The non-reducing ring carries a contiguous $\mathrm{C2'\text{-}C3'\text{-}C4'}$ triol ($2\;\mathrm{eq}$ $\ce{NaIO4}$ $\to 1\;\mathrm{eq}$ $\ce{HCOOH}$). The reducing ring has $\mathrm{C4}$ blocked by the glycosidic link and $\mathrm{C1}$ blocked as $-\mathrm{OCH_3}$, leaving only an isolated $\mathrm{C2\text{-}C3}$ diol ($1\;\mathrm{eq}$ $\ce{NaIO4}$, $0\;\mathrm{eq}$ $\ce{HCOOH}$). **Total:** **$3\;\mathrm{mol}\;\ce{NaIO4}$**, **$1\;\mathrm{mol}\;\ce{HCOOH}$**, **$0\;\mathrm{mol}\;\ce{HCHO}$**.
\item **Methyl $\beta$-D-gentiobioside ($\beta$-$(1\to 6)$):** The non-reducing ring again consumes $2\;\mathrm{eq}$ $\ce{NaIO4}$ ($1\;\mathrm{eq}$ $\ce{HCOOH}$), and because $\mathrm{C4}$ on the reducing ring is now free ($\mathrm{C6}$ is linked instead!), the reducing ring carries a $\mathrm{C2\text{-}C3\text{-}C4}$ triol consuming another $2\;\mathrm{eq}$ $\ce{NaIO4}$ ($1\;\mathrm{eq}$ $\ce{HCOOH}$). **Total:** **$4\;\mathrm{mol}\;\ce{NaIO4}$**, **$2\;\mathrm{mol}\;\ce{HCOOH}$**, **$0\;\mathrm{mol}\;\ce{HCHO}$**.
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Carbohydrates', 'Anomeric Effect', 'Kinetics'],
    status: 'published',
    createdAt: '2027-01-15T03:00:00.000Z',
    updatedAt: '2027-01-15T03:00:00.000Z',
  },
  {
    id: 'ps-056-bioinorganic-hemoglobin-bohr-oxygen-carriers',
    setCode: 'PS-056',
    title: r`Bioinorganic Oxygen Transport: Wyman–Bohr Linkage, Adair Cooperativity & Non-Heme Sites`,
    date: '2027-01-16',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Bioinorganic Chemistry · Metalloproteins & Cooperative Binding',
    summary: r`Quantifying hemoglobin's pH-driven Bohr oxygen delivery via Wyman thermodynamic linkage, extracting intrinsic Adair interaction free energies, and contrasting $\ce{Fe^{III}-O2^{\bullet-}}$ myoglobin vs. $\mu$-$\eta^2:\eta^2$-peroxo hemocyanin.`,
    bodyTex: r`\section{Allosteric Linkage & Transition-Metal Dioxygen Activation}

\begin{problem}[Wyman–Bohr Thermodynamic Linkage & Adair Cooperativity]
Adult human hemoglobin ($\mathrm{Hb}$, $4$ subunits) binds $\ce{O2}$ cooperatively with Hill coefficient $n_H = 2.80$ and arterial half-saturation pressure $P_{50} = 26.8\;\mathrm{Torr}$ at $\mathrm{pH} = 7.40$ ($310\;\mathrm{K}$). The heterotropic **Bohr effect** obeys the Wyman linkage identity:
\begin{equation}
\left(\dfrac{\partial \log_{10} P_{50}}{\partial \mathrm{pH}}\right)_T = -\Delta\nu_{\ce{H+}} \approx -0.48,
\end{equation}
where $\Delta\nu_{\ce{H+}}$ is the number of protons released per $\ce{O2}$ molecule bound.
\begin{enumerate}
\item Compute the shifted $P_{50}$ inside exercising muscle at $\mathrm{pH} = 7.15$, evaluate the fractional $\ce{O2}$ saturation $Y_{\ce{O2}} = \dfrac{P_{\ce{O2}}^{n_H}}{P_{\ce{O2}}^{n_H} + P_{50}^{n_H}}$ in arterial lungs ($P_{\ce{O2}} = 100\;\mathrm{Torr}, \mathrm{pH} = 7.40$) vs. muscle ($P_{\ce{O2}} = 20.0\;\mathrm{Torr}, \mathrm{pH} = 7.15$), and find what percentage of total $\mathrm{Hb}$ capacity is delivered *specifically* because of the Bohr $\mathrm{pH}$ drop.
\item Relate the four macroscopic Adair binding constants $K_1, \dots, K_4$ to the intrinsic microscopic site constants $K_i^{\mathrm{intr}}$ via statistical degeneracy factors, and compute the total allosteric interaction free energy $\Delta\Delta G_{\mathrm{int}} = \Delta G_4^{\circ,\mathrm{intr}} - \Delta G_1^{\circ,\mathrm{intr}} = -RT\ln(K_4^{\mathrm{intr}}/K_1^{\mathrm{intr}})$ at $310\;\mathrm{K}$ if $K_1 = 0.018\;\mathrm{Torr^{-1}}$ and $K_4 = 0.42\;\mathrm{Torr^{-1}}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Over $\Delta\mathrm{pH} = 7.15 - 7.40 = -0.25$:
\begin{equation}
\log_{10}\!\left(\dfrac{P_{50}(7.15)}{26.8}\right) = (-0.48)(-0.25) = +0.120 \implies P_{50}(7.15) = 26.8 \times 10^{0.120} = 35.33\;\mathrm{Torr}.
\end{equation}
Evaluating the Hill saturation $Y_{\ce{O2}}$ with $n_H = 2.80$:
\begin{align}
Y_{\mathrm{art}}(100\;\mathrm{Torr}, \mathrm{pH}\;7.40) &= \dfrac{100^{2.80}}{100^{2.80} + 26.8^{2.80}} = 0.9756 \;(97.6\%), \\
Y_{\mathrm{mus}}^{\text{no Bohr}}(20.0\;\mathrm{Torr}, \mathrm{pH}\;7.40) &= \dfrac{20.0^{2.80}}{20.0^{2.80} + 26.8^{2.80}} = 0.3059 \;(30.6\%), \\
Y_{\mathrm{mus}}^{\mathrm{Bohr}}(20.0\;\mathrm{Torr}, \mathrm{pH}\;7.15) &= \dfrac{20.0^{2.80}}{20.0^{2.80} + 35.33^{2.80}} = 0.1689 \;(16.9\%).
\end{align}
Thus unloading increases from $97.6\% - 30.6\% = 67.0\%$ to $97.6\% - 16.9\% = 80.7\%$—an extra **$13.7\%$** of total carrying capacity delivered purely via the Bohr $\mathrm{pH}$ shift!
\item Because a tetramer has $\binom{4}{i}$ equivalent ways to occupy $i$ sites, the statistical ratio linking $i$-th step macroscopic $K_i$ and microscopic $K_i^{\mathrm{intr}}$ is $\dfrac{\binom{4}{i}}{\binom{4}{i-1}} = \dfrac{5 - i}{i}$:
\begin{equation}
K_1 = 4K_1^{\mathrm{intr}} \implies K_1^{\mathrm{intr}} = \dfrac{0.018}{4} = 4.5 \times 10^{-3}\;\mathrm{Torr^{-1}}, \qquad K_4 = \dfrac{1}{4}K_4^{\mathrm{intr}} \implies K_4^{\mathrm{intr}} = 4(0.42) = 1.68\;\mathrm{Torr^{-1}}.
\end{equation}
Hence the intrinsic T$\to$R cooperative free-energy change between the first and fourth $\ce{O2}$ molecules is
\begin{equation}
\Delta\Delta G_{\mathrm{int}} = -RT\ln\!\left(\dfrac{K_4^{\mathrm{intr}}}{K_1^{\mathrm{intr}}}\right) = -(8.3145)(310)\ln\!\left(\dfrac{1.68}{0.0045}\right) = -15.27\;\mathrm{kJ\,mol^{-1}} \quad (15.3\;\mathrm{kJ\,mol^{-1}}\text{ cooperative enhancement}).
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Heme vs. Non-Heme Dioxygen Binding Modes & $\ce{O2}/\ce{CO}$ Discrimination]
\begin{enumerate}
\item Compare the formal metal oxidation states, geometry of bound $\ce{O2}$, magnetic behavior, and resonance Raman $\nu(\ce{O-O})$ stretching frequencies ($1555\;\mathrm{cm^{-1}}$ in free $\ce{O2}(g)$) across: (a) oxy-myoglobin ($\mathrm{MbO_2}$), (b) oxy-hemocyanin ($\mathrm{HcO_2}$), and (c) oxy-hemerythrin ($\mathrm{HrO_2}$).
\item Free unhindered $\ce{Fe(II)}$-porphyrins bind toxic $\ce{CO}$ roughly $25{,}000\times$ more tightly than $\ce{O2}$, yet native myoglobin lowers $K_{\ce{CO}}/K_{\ce{O2}}$ to $\sim 25$. Explain the **electronic** and **hydrogen-bonding** roles of the distal histidine ($\mathrm{His64}$) in achieving this $\sim 1000$-fold selectivity shift.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Summarizing the three biological $\ce{O2}$-transport centers:
\begin{itemize}
\item **Oxy-myoglobin ($\mathrm{MbO_2}$):** One-electron transfer from low-spin $\ce{Fe(II)}$ gives bent ($\angle\ce{Fe-O-O} \approx 115^\circ\text{–}120^\circ$) end-on **$\eta^1$-superoxo** $\ce{Fe^{III}-O2^{\bullet-}}$, lowering $\nu(\ce{O\text{-}O})$ from $1555$ to **$1105\;\mathrm{cm^{-1}}$** (characteristic of $\ce{O2^{\bullet-}}$). Strong antiferromagnetic coupling between $S = \dfrac{1}{2}$ $\ce{Fe(III)}$ and $S = \dfrac{1}{2}$ $\ce{O2^{\bullet-}}$ renders $\mathrm{MbO_2}$ **diamagnetic** ($S_{\mathrm{tot}} = 0$).
\item **Oxy-hemocyanin ($\mathrm{HcO_2}$):** Two $\ce{Cu(I)}$ centers ($d^{10}$, colorless) transfer two electrons to form a side-on bridging **$\mu$-$\eta^2:\eta^2$-peroxo** $\ce{Cu^{II}_2(\mu\text{-}\eta^2:\eta^2\text{-}O2)}$ complex ($\nu(\ce{O-O}) \approx \mathbf{750\;\mathrm{cm^{-1}}}$), diamagnetic via superexchange across the $\ce{O2^{2-}}$ bridge and intense royal blue ($\lambda_{\max} \approx 350\;\mathrm{nm}$ $\ce{O2^{2-} -> Cu^{II}}$ LMCT).
\item **Oxy-hemerythrin ($\mathrm{HrO_2}$):** A diiron(II) center transfers two electrons plus a bridging $\mu$-hydroxo proton to yield an end-on **hydroperoxo** $\ce{Fe^{III}-O-OH}$ bridged to the second $\ce{Fe^{III}}$ via a $\mu$-oxo bridge ($\nu(\ce{O-O}) \approx \mathbf{845\;\mathrm{cm^{-1}}}$, diamagnetic).
\end{itemize}
\item Because $\ce{Fe^{III}-O2^{\bullet-}}$ carries strong negative charge on the terminal oxygen atom and adopts a bent $120^\circ$ geometry, distal $\mathrm{His64}$ forms a stabilizing **$\mathrm{N-H\cdots O}$ hydrogen bond** worth $\sim 15\;\mathrm{kJ\,mol^{-1}}$ selectively to bound $\ce{O2}$. By contrast, $\ce{Fe^{II}-C#O}$ prefers a nearly linear upright geometry with weak dipole/charge on oxygen and experiences steric clash with $\mathrm{His64}$ while gaining almost no hydrogen-bond stabilization—together reducing $K_{\ce{CO}}/K_{\ce{O2}}$ by three orders of magnitude ($\Delta\Delta G^\circ \approx 17\;\mathrm{kJ\,mol^{-1}}$).
\end{enumerate}
\end{solution}`,
    tags: ['Bioinorganic', 'Hemoglobin', 'O2 Activation'],
    status: 'published',
    createdAt: '2027-01-16T03:00:00.000Z',
    updatedAt: '2027-01-16T03:00:00.000Z',
  },
  {
    id: 'ps-057-radiochemistry-batemann-isochron-dating',
    setCode: 'PS-057',
    title: r`Radiochemistry: Bateman Transient Equilibrium, Medical Generators & $\mathrm{Rb\text{–}Sr}$ Isochrons`,
    date: '2027-01-17',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Nuclear & Radiochemistry · Decay Chains & Geochronology',
    summary: r`Solving the exact Bateman differential equation for sequential decay $A \to B \to C$, optimizing elution time $t_{\max}$ in a $ {}^{99}\mathrm{Mo}/{}^{99m}\mathrm{Tc}$ generator, and dating cogenetic minerals via $\mathrm{Rb\text{–}Sr}$ isochron regression.`,
    bodyTex: r`\section{Sequential Nuclear Decay & Geochronological Isochrons}

\begin{problem}[Bateman Equation & $ {}^{99}\mathrm{Mo} \to {}^{99m}\mathrm{Tc}$ Medical Generator]
Parent nuclide $A$ decays sequentially through radioactive daughter $B$ to stable $C$: $A \xrightarrow{\lambda_1} B \xrightarrow{\lambda_2} C$, with branching fraction $b$ from $A$ into $B$ and initial conditions $N_A(0) = N_{A,0}$, $N_B(0) = 0$.
\begin{enumerate}
\item Solve the first-order ODE $\dfrac{dN_B}{dt} = b\lambda_1 N_A(t) - \lambda_2 N_B(t)$ to prove the Bateman activity law:
\begin{equation}
A_B(t) = b\,A_A(0)\,\dfrac{\lambda_2}{\lambda_2 - \lambda_1}\bigl(e^{-\lambda_1 t} - e^{-\lambda_2 t}\bigr),
\end{equation}
and derive the exact time $t_{\max}$ of maximum daughter activity and the asymptotic **transient equilibrium** ratio $A_B(t)/A_A(t)$ when $\lambda_2 > \lambda_1$.
\item In a hospital $ {}^{99}\mathrm{Mo}/{}^{99m}\mathrm{Tc}$ generator ($t_{1/2}({}^{99}\mathrm{Mo}) = 65.94\;\mathrm{h}$, $t_{1/2}({}^{99m}\mathrm{Tc}) = 6.007\;\mathrm{h}$, branching $b = 0.876$), calculate $t_{\max}$ after full elution and the ratio $A_{{}^{99m}\mathrm{Tc}}(t_{\max}) / A_{{}^{99}\mathrm{Mo}}(0)$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Substituting $N_A(t) = N_{A,0} e^{-\lambda_1 t}$ and multiplying by integrating factor $e^{\lambda_2 t}$:
\begin{equation}
\dfrac{d}{dt}\bigl(N_B(t) e^{\lambda_2 t}\bigr) = b\lambda_1 N_{A,0} e^{(\lambda_2 - \lambda_1)t}.
\end{equation}
Integrating from $0$ to $t$ with $N_B(0) = 0$:
\begin{equation}
N_B(t) = b\,N_{A,0}\dfrac{\lambda_1}{\lambda_2 - \lambda_1}\bigl(e^{-\lambda_1 t} - e^{-\lambda_2 t}\bigr) \implies A_B(t) = \lambda_2 N_B(t) = b\,A_A(0)\dfrac{\lambda_2}{\lambda_2 - \lambda_1}\bigl(e^{-\lambda_1 t} - e^{-\lambda_2 t}\bigr).
\end{equation}
Setting $\dfrac{dA_B}{dt} = 0$ gives $\lambda_1 e^{-\lambda_1 t_{\max}} = \lambda_2 e^{-\lambda_2 t_{\max}}$, yielding
\begin{equation}
t_{\max} = \dfrac{\ln(\lambda_2/\lambda_1)}{\lambda_2 - \lambda_1}.
\end{equation}
At long times ($t \gg \lambda_2^{-1}$) when $\lambda_2 > \lambda_1$, $e^{-\lambda_2 t} \ll e^{-\lambda_1 t}$ and $A_A(t) = A_A(0)e^{-\lambda_1 t}$, so the **transient equilibrium** activity ratio stabilizes at $\dfrac{A_B(t)}{A_A(t)} \to b\,\dfrac{\lambda_2}{\lambda_2 - \lambda_1}$ (reducing to secular equilibrium $A_B \to b\,A_A$ when $\lambda_2 \gg \lambda_1$).
\item Evaluating decay constants $\lambda_1 = \dfrac{\ln 2}{65.94} = 0.010512\;\mathrm{h^{-1}}$ and $\lambda_2 = \dfrac{\ln 2}{6.007} = 0.11539\;\mathrm{h^{-1}}$:
\begin{equation}
t_{\max} = \dfrac{\ln(0.11539 / 0.010512)}{0.11539 - 0.010512} = \dfrac{\ln(10.977)}{0.10488} = \dfrac{2.3958}{0.10488} = 22.84\;\mathrm{h}.
\end{equation}
At $t_{\max} = 22.84\;\mathrm{h}$ ($e^{-\lambda_1 t_{\max}} = 0.7866$, $e^{-\lambda_2 t_{\max}} = 0.0717$):
\begin{equation}
\dfrac{A_{{}^{99m}\mathrm{Tc}}(t_{\max})}{A_{{}^{99}\mathrm{Mo}}(0)} = 0.876 \times \dfrac{0.11539}{0.10488}(0.7866 - 0.0717) = 0.6890 \quad (68.9\%\text{ of initial }\mathrm{Mo}\text{ activity}).
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[$\ce{^{87}Rb\text{–}^{87}Sr}$ Mineral Isochron Age Determination]
Rubidium-$87$ decays via $\beta^-$ emission ($\ce{^{87}Rb -> ^{87}Sr} + e^- + \bar{\nu}_e$) with half-life $t_{1/2} = 4.96 \times 10^{10}\;\mathrm{yr}$ ($\lambda = 1.3975 \times 10^{-11}\;\mathrm{yr^{-1}}$), while $\ce{^{86}Sr}$ is stable and non-radiogenic.
\begin{enumerate}
\item Derive the linear isochron equation relating the present-day ratios $\left(\dfrac{{}^{87}\mathrm{Sr}}{{}^{86}\mathrm{Sr}}\right)_t$ and $\left(\dfrac{{}^{87}\mathrm{Rb}}{{}^{86}\mathrm{Sr}}\right)_t$ for a closed system crystallizing at $t = 0$ with initial isotopic ratio $\left(\dfrac{{}^{87}\mathrm{Sr}}{{}^{86}\mathrm{Sr}}\right)_0$.
\item Two cogenetic minerals separated from a Precambrian granite yield: **Plagioclase** ($ {}^{87}\mathrm{Rb}/{}^{86}\mathrm{Sr} = 0.240$, $ {}^{87}\mathrm{Sr}/{}^{86}\mathrm{Sr} = 0.7098$) and **Biotite** ($ {}^{87}\mathrm{Rb}/{}^{86}\mathrm{Sr} = 3.640$, $ {}^{87}\mathrm{Sr}/{}^{86}\mathrm{Sr} = 0.7964$). Determine the crystallization age $t$ (in $\mathrm{Gyr}$) and initial mantle signature $({}^{87}\mathrm{Sr}/{}^{86}\mathrm{Sr})_0$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item In a closed mineral grain, total $ {}^{87}\mathrm{Sr}(t) = {}^{87}\mathrm{Sr}_0 + \bigl({}^{87}\mathrm{Rb}_0 - {}^{87}\mathrm{Rb}(t)\bigr)$. Using $ {}^{87}\mathrm{Rb}_0 = {}^{87}\mathrm{Rb}(t) e^{\lambda t}$ and dividing by constant $ {}^{86}\mathrm{Sr}$ gives the isochron line:
\begin{equation}
\left(\dfrac{{}^{87}\mathrm{Sr}}{{}^{86}\mathrm{Sr}}\right)_t = \left(\dfrac{{}^{87}\mathrm{Sr}}{{}^{86}\mathrm{Sr}}\right)_0 + \left(\dfrac{{}^{87}\mathrm{Rb}}{{}^{86}\mathrm{Sr}}\right)_t \bigl(e^{\lambda t} - 1\bigr).
\end{equation}
\item Computing the slope $m = e^{\lambda t} - 1$ from the two mineral phases:
\begin{equation}
m = \dfrac{0.7964 - 0.7098}{3.640 - 0.240} = \dfrac{0.08660}{3.400} = 0.02547.
\end{equation}
Solving $e^{\lambda t} = 1.02547$:
\begin{equation}
t = \dfrac{\ln(1.02547)}{1.3975 \times 10^{-11}\;\mathrm{yr^{-1}}} = \dfrac{0.02515}{1.3975 \times 10^{-11}} = 1.800 \times 10^9\;\mathrm{yr} = 1.80\;\mathrm{Gyr}.
\end{equation}
Evaluating the $y$-intercept from plagioclase:
\begin{equation}
\left(\dfrac{^{87}\mathrm{Sr}}{^{86}\mathrm{Sr}}\right)_0 = 0.7098 - (0.02547)(0.240) = 0.7037.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Radiochemistry', 'Nuclear Kinetics', 'Geochronology'],
    status: 'published',
    createdAt: '2027-01-17T03:00:00.000Z',
    updatedAt: '2027-01-17T03:00:00.000Z',
  },
  {
    id: 'ps-058-polymer-carothers-flory-stockmayer-mayo-lewis',
    setCode: 'PS-058',
    title: r`Polymer Networks: Carothers Stoichiometry, Flory–Stockmayer Gelation & Mayo–Lewis Copolymerization`,
    date: '2027-01-18',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Polymer Chemistry · Step-Growth & Radical Copolymerization',
    summary: r`Predicting critical gel-point conversion $p_c$ for trifunctional glycerol–phthalic anhydride polyesters via Flory–Stockmayer branching probability, and solving Mayo–Lewis azeotropic and alternating copolymerization regimes.`,
    bodyTex: r`\section{Step-Growth Branching & Radical Copolymer Composition}

\begin{problem}[Carothers Equation & Flory–Stockmayer Gelation Threshold]
Consider step-growth polyesterification between trifunctional glycerol ($\ce{A3}$, $f_A = 3$, molar count $N_A = 2.00\;\mathrm{mol}$) and difunctional phthalic anhydride ($\ce{B2}$, $f_B = 2$, molar count $N_B = 3.60\;\mathrm{mol}$, with $r = \dfrac{f_A N_A}{f_B N_B} \le 1$ measuring the ratio of limiting $-\mathrm{OH}$ to excess $-\mathrm{COOH}$ equivalents).
\begin{enumerate}
\item Derive the linear non-stoichiometric Carothers degree of polymerization $DP_n = \dfrac{1+r}{1+r-2rp_A}$ (for difunctional monomers at extent $p_A$ of limiting $A$-groups) and show why $DP_n \to \dfrac{1+r}{1-r}$ as $p_A \to 1$.
\item Defining the branching coefficient $\alpha$ as the probability that a chain originating at one branch unit ($\ce{A3}$) connects through $-\mathrm{B-B}-$ to another branch unit, derive Flory–Stockmayer's exact gelation threshold $\alpha_c = \dfrac{1}{f_A - 1}$ and calculate the critical conversion $p_{A,c}$ at gelation for the $2.00\;\mathrm{mol}$ glycerol + $3.60\;\mathrm{mol}$ phthalic anhydride mixture using $p_{A,c} = \dfrac{1}{\sqrt{r(f_A - 1)(f_B - 1)}}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item For difunctional $\ce{A2}$ ($N_A$ mol) + $\ce{B2}$ ($N_B = N_A/r$ mol), total initial molecules are $N_0 = N_A\left(1 + \dfrac{1}{r}\right) = \dfrac{N_A(1+r)}{r}$. Each reacted $A$-group consumes one molecule (forming an ester linkage), leaving $N_t = N_0 - 2N_A p_A$ molecules at fractional conversion $p_A$ of $A$-groups (because $2N_A$ total $A$-groups are present). Thus
\begin{equation}
DP_n = \dfrac{N_0}{N_t} = \dfrac{N_A(1+r)/r}{N_A(1+r)/r - 2N_A p_A} = \dfrac{1+r}{1 + r - 2r p_A}.
\end{equation}
At $p_A = 1$, $DP_n^{\max} = \dfrac{1+r}{1-r}$, showing that even a $1\%$ stoichiometric imbalance ($r = 0.99$) caps linear chains at $DP_n \le 199$.
\item Each branch unit entering a growing network via one reacted arm leaves $f_A - 1$ remaining arms. Each remaining arm leads with probability $\alpha$ to a *new* branch unit, spawning on average $\alpha(f_A - 1)$ new branches per generation. An infinite percolating gel network diverges when the expected branching multiplier hits $1$, giving $\alpha_c = \dfrac{1}{f_A - 1}$. Because connecting $\mathrm{A} \to \mathrm{B}$ occurs with probability $p_A$ and the second $\mathrm{B}$ group reacts with probability $p_B = r p_A$ (giving $\alpha = r p_A^2$ for $f_B = 2$):
\begin{equation}
\alpha = r p_A^2 = \dfrac{1}{(f_A - 1)(f_B - 1)} \implies p_{A,c} = \dfrac{1}{\sqrt{r(f_A - 1)(f_B - 1)}}.
\end{equation}
With $N_{\mathrm{OH}} = 3(2.00) = 6.00\;\mathrm{mol}$ and $N_{\mathrm{COOH}} = 2(3.60) = 7.20\;\mathrm{mol}$, $r = \dfrac{6.00}{7.20} = 0.8333$:
\begin{equation}
p_{A,c} = \dfrac{1}{\sqrt{0.8333(3 - 1)(2 - 1)}} = \dfrac{1}{\sqrt{1.6667}} = 0.7746 \quad (77.5\%\;\mathrm{OH}\text{ conversion}).
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Mayo–Lewis Copolymerization & Azeotropic Composition]
In free-radical copolymerization of monomers $M_1$ and $M_2$, terminal-model reactivity ratios are $r_1 = k_{11}/k_{12}$ and $r_2 = k_{22}/k_{21}$.
\begin{enumerate}
\item Applying the steady-state condition $k_{12}[M_1^\bullet][M_2] = k_{21}[M_2^\bullet][M_1]$ to the Mayo–Lewis equation $\dfrac{d[M_1]}{d[M_2]} = \dfrac{[M_1](r_1[M_1] + [M_2])}{[M_2]([M_1] + r_2[M_2])}$, express the instantaneous copolymer mole fraction $F_1 = \dfrac{d[M_1]}{d[M_1] + d[M_2]}$ in terms of monomer feed mole fraction $f_1 = \dfrac{[M_1]}{[M_1] + [M_2]}$ ($f_2 = 1 - f_1$), and derive the **azeotropic** feed composition $f_{1,\mathrm{az}}$ where $F_1 = f_1$.
\item Compute $f_{1,\mathrm{az}}$ for styrene ($M_1$) + methyl methacrylate ($M_2$) ($r_1 = 0.52$, $r_2 = 0.46$), and contrast how the $F_1$ vs. $f_1$ curve behaves for an **alternating** pair ($r_1 = 0.02, r_2 = 0.01$, e.g., styrene + maleic anhydride) vs. an **ideal** pair ($r_1 r_2 = 1$).
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Dividing numerator and denominator of the Mayo–Lewis rate ratio by $([M_1] + [M_2])^2$ and setting $F_1 = \dfrac{d[M_1]/d[M_2]}{1 + d[M_1]/d[M_2]}$:
\begin{equation}
F_1 = \dfrac{r_1 f_1^2 + f_1 f_2}{r_1 f_1^2 + 2 f_1 f_2 + r_2 f_2^2}.
\end{equation}
Setting $F_1 = f_1$ (for $0 < f_1 < 1$) gives $r_1 f_1 + f_2 = r_1 f_1^2 + 2 f_1 f_2 + r_2 f_2^2$, which simplifies via $f_1 + f_2 = 1$ to:
\begin{equation}
f_1(r_1 - 1)(f_1 - 1) = f_2(1 - r_2)(f_1 - 1) \implies (1 - r_1) f_1 = (1 - r_2)(1 - f_1) \implies f_{1,\mathrm{az}} = \dfrac{1 - r_2}{2 - r_1 - r_2}.
\end{equation}
Notice an interior azeotrope ($0 < f_{1,\mathrm{az}} < 1$) exists **only** when either $r_1 < 1, r_2 < 1$ or $r_1 > 1, r_2 > 1$.
\item For styrene / methyl methacrylate ($r_1 = 0.52$, $r_2 = 0.46$):
\begin{equation}
f_{1,\mathrm{az}} = \dfrac{1 - 0.46}{2 - 0.52 - 0.46} = \dfrac{0.54}{1.02} = 0.5294 \quad (52.9\;\mathrm{mol\%}\text{ styrene}),
\end{equation}
producing a compositionally uniform $52.9 : 47.1$ copolymer with zero compositional drift across all conversions. For **styrene + maleic anhydride** ($r_1 = 0.02, r_2 = 0.01$), $r_1 r_2 \approx 2 \times 10^{-4} \ll 1$, so cross-propagation overwhelms homopropagation: $F_1$ flattens into a broad plateau at $F_1 \approx 0.50$ across nearly the entire feed range $0.1 < f_1 < 0.9$ (**alternating copolymer**). By contrast, an **ideal** pair ($r_1 r_2 = 1$, $r_2 = 1/r_1$) never exhibits an azeotrope ($F_1 = \dfrac{r_1 f_1}{r_1 f_1 + f_2}$ stays strictly monotonic above or below $F_1 = f_1$).
\end{enumerate}
\end{solution}`,
    tags: ['Polymers', 'Gelation', 'Copolymerization'],
    status: 'published',
    createdAt: '2027-01-18T03:00:00.000Z',
    updatedAt: '2027-01-18T03:00:00.000Z',
  },
  {
    id: 'ps-059-photochemistry-stern-volmer-fret',
    setCode: 'PS-059',
    title: r`Photophysics: Combined Stern–Volmer Quenching & Förster Resonance Energy Transfer`,
    date: '2027-01-19',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical & Biophysical Photochemistry · Fluorescence',
    summary: r`Deconvolving dynamic collisional quenching ($K_D = k_q\tau_0$) from ground-state static complexation ($K_S$) using lifetime and steady-state Stern–Volmer plots, and deriving donor–acceptor distances via Förster FRET.`,
    bodyTex: r`\section{Excited-State Deactivation, Quenching & Dipole–Dipole Energy Transfer}

\begin{problem}[Dynamic vs. Static Stern–Volmer Quenching & Diffusion Limit]
An organic fluorophore $F^*$ in water at $298.15\;\mathrm{K}$ ($\eta = 0.890\;\mathrm{mPa\,s}$) has intrinsic unquenched fluorescence lifetime $\tau_0 = 4.20\;\mathrm{ns}$ and quantum yield $\Phi_F^0 = 0.35$. Adding quencher $Q$ yields both steady-state intensity ratios $I_0/I$ and time-resolved lifetime ratios $\tau_0/\tau$:
\begin{itemize}
\item At $[Q] = 0.0200\;\mathrm{M}$: $\tau_0 / \tau = 1.480$, while $I_0 / I = 1.924$;
\item At $[Q] = 0.0400\;\mathrm{M}$: $\tau_0 / \tau = 1.960$, while $I_0 / I = 3.136$.
\end{itemize}
\begin{enumerate}
\item Determine the radiative decay rate $k_r$ and total non-radiative rate $k_{\mathrm{nr}} = k_{\mathrm{ic}} + k_{\mathrm{isc}}$ of the unquenched fluorophore.
\item Using $\dfrac{\tau_0}{\tau} = 1 + K_D[Q]$ and the combined Stern–Volmer relation $\dfrac{I_0}{I} = (1 + K_D[Q])(1 + K_S[Q])$, extract the dynamic Stern–Volmer constant $K_D$, bimolecular quenching rate constant $k_q$, and static ground-state association constant $K_S$, and compare $k_q$ against the Smoluchowski diffusion-controlled rate constant $k_{\mathrm{diff}} = \dfrac{8RT}{3\eta}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Since $\tau_0 = (k_r + k_{\mathrm{nr}})^{-1}$ and $\Phi_F^0 = k_r \tau_0$:
\begin{align}
k_r &= \dfrac{\Phi_F^0}{\tau_0} = \dfrac{0.35}{4.20 \times 10^{-9}\;\mathrm{s}} = 8.33 \times 10^7\;\mathrm{s^{-1}}, \\
k_{\mathrm{nr}} &= \dfrac{1 - \Phi_F^0}{\tau_0} = \dfrac{0.65}{4.20 \times 10^{-9}\;\mathrm{s}} = 1.55 \times 10^8\;\mathrm{s^{-1}}.
\end{align}
\item Lifetime depends **only** on dynamic collisional quenching of $F^*$ (non-fluorescent ground-state $F\text{–}Q$ complexes do not emit and therefore do not perturb $\tau$ of free $F^*$):
\begin{equation}
K_D = \dfrac{1.480 - 1}{0.0200} = \dfrac{1.960 - 1}{0.0400} = 24.0\;\mathrm{M^{-1}} \implies k_q = \dfrac{K_D}{\tau_0} = \dfrac{24.0}{4.20 \times 10^{-9}} = 5.71 \times 10^9\;\mathrm{M^{-1}\,s^{-1}}.
\end{equation}
Dividing $I_0/I$ by $\tau_0/\tau = 1 + K_D[Q]$ isolates the pure static factor $1 + K_S[Q]$:
\begin{equation}
\dfrac{I_0/I}{\tau_0/\tau} = \dfrac{1.924}{1.480} = 1.300 \quad (\text{and } \dfrac{3.136}{1.960} = 1.600) \implies K_S = \dfrac{0.300}{0.0200} = \dfrac{0.600}{0.0400} = 15.0\;\mathrm{M^{-1}}.
\end{equation}
Evaluating the Smoluchowski diffusion rate constant in water ($\eta = 8.90 \times 10^{-4}\;\mathrm{kg\,m^{-1}\,s^{-1}}$, $1\;\mathrm{m^3} = 10^3\;\mathrm{L}$):
\begin{equation}
k_{\mathrm{diff}} = \dfrac{8RT}{3\eta} \times 10^3\;\mathrm{L\,m^{-3}} = \dfrac{8(8.3145)(298.15)}{3(8.90 \times 10^{-4})} \times 10^3 = 7.43 \times 10^9\;\mathrm{M^{-1}\,s^{-1}}.
\end{equation}
Thus $k_q / k_{\mathrm{diff}} = 0.77$, showing dynamic quenching operates near the diffusion limit with $77\%$ collisional efficiency.
\end{enumerate}
\end{solution}

\begin{problem}[Förster Resonance Energy Transfer (FRET) & Dipole Orientation]
A donor–acceptor FRET pair anchored onto a folded protein has Förster critical radius $R_0 = 5.40\;\mathrm{nm}$ (for $\kappa^2 = \dfrac{2}{3}$) and unquenched donor lifetime $\tau_D^0 = 4.20\;\mathrm{ns}$. Upon protein folding, the donor lifetime drops to $\tau_{DA} = 1.344\;\mathrm{ns}$.
\begin{enumerate}
\item From the $r^{-6}$ dipole–dipole transfer rate $k_{\mathrm{ET}} = (\tau_D^0)^{-1}(R_0/r)^6$, show that the FRET efficiency is $E_{\mathrm{FRET}} = 1 - \dfrac{\tau_{DA}}{\tau_D^0} = \dfrac{R_0^6}{R_0^6 + r^6}$, and compute $E_{\mathrm{FRET}}$ and the donor–acceptor distance $r$.
\item Write the orientational factor $\kappa^2 = (\cos\theta_T - 3\cos\theta_D\cos\theta_A)^2$ (where $\theta_T$ is the angle between donor and acceptor transition dipoles, and $\theta_D, \theta_A$ are their angles with the inter-dipole vector $\hat{R}$), determine the exact minimum and maximum possible values of $\kappa^2$, and explain why isotropic rotational averaging yields $\langle\kappa^2\rangle = \dfrac{2}{3}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item With energy transfer competing against intrinsic donor decay ($k_D = 1/\tau_D^0$), total donor lifetime is $\tau_{DA} = (k_D + k_{\mathrm{ET}})^{-1}$:
\begin{equation}
E_{\mathrm{FRET}} = \dfrac{k_{\mathrm{ET}}}{k_D + k_{\mathrm{ET}}} = 1 - \dfrac{\tau_{DA}}{\tau_D^0} = \dfrac{(R_0/r)^6}{1 + (R_0/r)^6} = \dfrac{R_0^6}{R_0^6 + r^6}.
\end{equation}
Evaluating numerically:
\begin{equation}
E_{\mathrm{FRET}} = 1 - \dfrac{1.344}{4.20} = 0.680 \;(68.0\%) \implies r = R_0\left(\dfrac{1 - E}{E}\right)^{1/6} = 5.40\left(\dfrac{0.320}{0.680}\right)^{1/6} = 5.40(0.8820) = 4.76\;\mathrm{nm}.
\end{equation}
\item Writing unit dipole vectors $\hat{\mu}_D = (\sin\theta_D\cos\phi_D, \sin\theta_D\sin\phi_D, \cos\theta_D)$ and $\hat{\mu}_A = (\sin\theta_A\cos\phi_A, \sin\theta_A\sin\phi_A, \cos\theta_A)$ relative to $\hat{R} = (0,0,1)$ gives $\kappa = \hat{\mu}_D\cdot\hat{\mu}_A - 3(\hat{\mu}_D\cdot\hat{R})(\hat{\mu}_A\cdot\hat{R}) = \sin\theta_D\sin\theta_A\cos(\phi_D-\phi_A) - 2\cos\theta_D\cos\theta_A$.
\begin{itemize}
\item **Minimum ($\kappa^2_{\min} = 0$):** Orthogonal dipoles ($\theta_T = 90^\circ$) with one perpendicular to $\hat{R}$ ($\theta_D = 90^\circ, \theta_A = 0^\circ$), or magic-angle canceling configurations.
\item **Maximum ($\kappa^2_{\max} = 4$):** Head-to-tail collinear dipoles along $\hat{R}$ ($\theta_D = \theta_A = 0^\circ$, $\theta_T = 0^\circ \implies \kappa = 1 - 3 = -2 \implies \kappa^2 = 4$).
\item **Dynamic isotropic average:** Averaging $\kappa^2$ independently over $\phi_D - \phi_A$ ($\langle\cos^2\Delta\phi\rangle = \dfrac{1}{2}$, cross term vanishes) and over $\cos\theta_{D,A} \in [-1, 1]$ ($\langle\cos^2\theta\rangle = \dfrac{1}{3}$, $\langle\sin^2\theta\rangle = \dfrac{2}{3}$) yields $\langle\kappa^2\rangle = \dfrac{1}{2}\left(\dfrac{2}{3}\right)\left(\dfrac{2}{3}\right) + 4\left(\dfrac{1}{3}\right)\left(\dfrac{1}{3}\right) = \dfrac{2}{9} + \dfrac{4}{9} = \dfrac{2}{3}$.
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Photochemistry', 'Stern-Volmer', 'FRET'],
    status: 'published',
    createdAt: '2027-01-19T03:00:00.000Z',
    updatedAt: '2027-01-19T03:00:00.000Z',
  },
  {
    id: 'ps-060-surface-bet-isotherm-ellingham-metallurgy',
    setCode: 'PS-060',
    title: r`BET Multilayer Adsorption Isotherm & Ellingham Thermodynamics of Carbothermic Reduction`,
    date: '2027-01-20',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical & Inorganic Chemistry · Surfaces & Extractive Metallurgy',
    summary: r`Deriving the linearized Brunauer–Emmett–Teller (BET) equation to determine porous catalyst surface area, and analyzing Ellingham $\Delta G^\circ(T)$ crossovers and Boudouard $\ce{CO}/\ce{CO2}$ equilibria in smelting furnaces.`,
    bodyTex: r`\section{Multilayer Surface Physisorption & High-Temperature Oxide Reduction}

\begin{problem}[BET Multilayer Isotherm & Catalyst Surface Area]
In the Brunauer–Emmett–Teller (BET) model, adsorption rate onto bare surface fraction $\theta_0$ equals desorption from monolayer $\theta_1$ ($k_a p\,\theta_0 = k_{d1}\theta_1$), while layers $j \ge 2$ experience condensation/evaporation rates governed by the bulk liquid vapor pressure $p_0$ ($k_c p\,\theta_{j-1} = k_v \theta_j$, with $C := \dfrac{k_a k_v}{k_{d1} k_c} \approx \exp\!\left(\dfrac{\Delta_{\mathrm{vap}}H^\circ - \Delta_{\mathrm{ads}}H_1^\circ}{RT}\right)$).
\begin{enumerate}
\item Using $\theta_j = C x^j \theta_0$ ($j \ge 1$, $x = p/p_0 < 1$) and total coverage $\dfrac{V}{V_m} = \dfrac{\sum_{j=1}^\infty j\theta_j}{\sum_{j=0}^\infty \theta_j}$, derive the linearized BET equation:
\begin{equation}
\dfrac{x}{V(1 - x)} = \dfrac{1}{V_m C} + \dfrac{C - 1}{V_m C}\,x,
\end{equation}
and show how it simplifies to the Langmuir isotherm when $x \ll 1$ and $C \gg 1$.
\item $\ce{N2}$ physisorption at $77.0\;\mathrm{K}$ on $1.00\;\mathrm{g}$ of a mesoporous catalyst yields a linear BET plot ($0.05 \le x \le 0.30$) with slope $s = 3.467 \times 10^{-2}\;\mathrm{g\,cm^{-3}(STP)}$ and intercept $b = 4.128 \times 10^{-4}\;\mathrm{g\,cm^{-3}(STP)}$ (where $V$ is specific volume in $\mathrm{cm^3(STP)\,g^{-1}}$). Compute the monolayer capacity $V_m$, the BET parameter $C$, the excess first-layer adsorption enthalpy $\Delta_{\mathrm{ads}}H_1^\circ - \Delta_{\mathrm{vap}}H^\circ$, and the specific surface area $S_{\mathrm{BET}}$ ($\mathrm{m^2\,g^{-1}}$) given $\sigma_{\ce{N2}} = 0.162\;\mathrm{nm^2}$ and STP molar volume $V_{\mathrm{STP}} = 22{,}414\;\mathrm{cm^3\,mol^{-1}}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Summing the geometric series for $x < 1$:
\begin{align}
\sum_{j=0}^\infty \theta_j &= \theta_0\left(1 + C\sum_{j=1}^\infty x^j\right) = \theta_0\left(1 + \dfrac{C x}{1 - x}\right) = \theta_0\dfrac{1 - x + C x}{1 - x}, \\
\sum_{j=1}^\infty j\theta_j &= \theta_0 C\sum_{j=1}^\infty j x^j = \theta_0\dfrac{C x}{(1 - x)^2}.
\end{align}
Dividing gives $\dfrac{V}{V_m} = \dfrac{C x}{(1 - x)(1 - x + C x)}$. Rearranging to isolate $\dfrac{x}{V(1-x)}$:
\begin{equation}
\dfrac{x}{V(1 - x)} = \dfrac{1 - x + C x}{V_m C} = \dfrac{1}{V_m C} + \dfrac{C - 1}{V_m C}\,x.
\end{equation}
At $x \ll 1$ with $C \gg 1$, $1 - x \approx 1$, reducing to $\dfrac{V}{V_m} \approx \dfrac{C x}{1 + C x}$, which is the exact **Langmuir** monolayer isotherm ($K_{\mathrm{L}} = C/p_0$).
\item Adding slope $s = \dfrac{C-1}{V_m C}$ and intercept $b = \dfrac{1}{V_m C}$ eliminates $C$ immediately:
\begin{align}
V_m &= \dfrac{1}{s + b} = \dfrac{1}{0.03467 + 0.0004128} = 28.50\;\mathrm{cm^3(STP)\,g^{-1}}, \\
C &= 1 + \dfrac{s}{b} = 1 + \dfrac{0.03467}{4.128 \times 10^{-4}} = 85.0.
\end{align}
From $C \approx \exp\!\left(-\dfrac{\Delta_{\mathrm{ads}}H_1^\circ - \Delta_{\mathrm{vap}}H^\circ}{RT}\right)$ at $T = 77.0\;\mathrm{K}$:
\begin{equation}
\Delta_{\mathrm{ads}}H_1^\circ - \Delta_{\mathrm{vap}}H^\circ = -RT\ln C = -(8.3145)(77.0)\ln(85.0) = -2.84\;\mathrm{kJ\,mol^{-1}} \quad (\text{exothermic beyond liquefaction}).
\end{equation}
Converting $V_m$ to molecules per gram and multiplying by $\sigma_{\ce{N2}} = 0.162 \times 10^{-18}\;\mathrm{m^2}$:
\begin{equation}
S_{\mathrm{BET}} = \dfrac{28.50}{22{,}414} \times 6.02214 \times 10^{23} \times 0.162 \times 10^{-18} = 124.1\;\mathrm{m^2\,g^{-1}}.
\end{equation}
\end{enumerate}
\end{solution}

\begin{problem}[Ellingham Diagram & Carbothermic Blast-Furnace Equilibria]
Given standard Gibbs free energies (in $\mathrm{kJ\,(mol\;\ce{O2})^{-1}}$) on an Ellingham diagram:
\begin{align}
\ce{2Fe}(s) + \ce{O2}(g) &\longrightarrow \ce{2FeO}(s), & \Delta G^\circ_1(T) &= -529.0 + 0.130\,T \\
\dfrac{4}{3}\,\ce{Al}(s) + \ce{O2}(g) &\longrightarrow \dfrac{2}{3}\,\ce{Al2O3}(s), & \Delta G^\circ_2(T) &= -1117.0 + 0.213\,T \\
\ce{C}(s) + \ce{O2}(g) &\longrightarrow \ce{CO2}(g), & \Delta G^\circ_3(T) &= -394.0 - 0.001\,T \\
\ce{2C}(s) + \ce{O2}(g) &\longrightarrow \ce{2CO}(g), & \Delta G^\circ_4(T) &= -221.0 - 0.179\,T.
\end{align}
\begin{enumerate}
\item Explain from $\Delta S^\circ = -\left(\dfrac{\partial \Delta G^\circ}{\partial T}\right)_p$ why metal oxidation lines slope upward, $\ce{C -> CO2}$ is essentially flat, and $\ce{2C -> 2CO}$ slopes sharply downward, and find the minimum temperature $T_{\min}$ required to reduce $\ce{FeO}$ and $\ce{Al2O3}$ carbothermically to $\ce{CO}(g)$.
\item Derive $\Delta G^\circ(T)$ for the **Boudouard equilibrium** $\ce{C}(s) + \ce{CO2}(g) \rightleftharpoons \ce{2CO}(g)$, determine the inversion temperature where $K_p = 1$, and compute the equilibrium gas mole fraction $P_{\ce{CO}}$ at $1100\;\mathrm{K}$ under total pressure $P_{\mathrm{tot}} = 1.00\;\mathrm{bar}$.
\end{enumerate}
\end{problem}

\begin{solution}
\begin{enumerate}
\item Each metal oxidation consumes $1\;\mathrm{mol}$ of high-entropy gas $\ce{O2}(g)$ to form condensed oxide ($\Delta n_{\mathrm{gas}} = -1$), making $\Delta S^\circ < 0$ and slope $-\Delta S^\circ > 0$. Converting solid $\ce{C}$ + $1\;\mathrm{mol}\;\ce{O2}(g)$ to $1\;\mathrm{mol}\;\ce{CO2}(g)$ preserves gas moles ($\Delta n_{\mathrm{gas}} = 0 \implies \Delta S^\circ \approx +1\;\mathrm{J\,K^{-1}}$), leaving a flat line. By contrast, $\ce{2C}(s) + \ce{O2}(g) \to \ce{2CO}(g)$ doubles the gas count ($\Delta n_{\mathrm{gas}} = +1$, $\Delta S^\circ = +179\;\mathrm{J\,K^{-1}\,mol^{-1}} > 0$), giving a steep negative slope $-0.179\;\mathrm{kJ\,K^{-1}}$ that eventually undercuts every metal oxide line! Setting $\Delta G^\circ_4(T) = \Delta G^\circ_1(T)$ and $\Delta G^\circ_4(T) = \Delta G^\circ_2(T)$:
\begin{align}
T_{\min}(\ce{FeO}) &= \dfrac{529.0 - 221.0}{0.130 + 0.179} = \dfrac{308.0}{0.309} = 997\;\mathrm{K} \;(724^\circ\mathrm{C}), \\
T_{\min}(\ce{Al2O3}) &= \dfrac{1117.0 - 221.0}{0.213 + 0.179} = \dfrac{896.0}{0.392} = 2286\;\mathrm{K} \;(2013^\circ\mathrm{C}),
\end{align}
where $2013^\circ\mathrm{C}$ is impractical for carbothermic blast furnaces, requiring Hall–Héroult electrolysis.
\item Subtracting reaction (3) from reaction (4) gives the endothermic Boudouard reaction $\ce{C}(s) + \ce{CO2}(g) \rightleftharpoons \ce{2CO}(g)$:
\begin{equation}
\Delta G^\circ_{\mathrm{Boud}}(T) = (-221.0 + 394.0) + (-0.179 + 0.001)T = +173.0 - 0.178\,T\;\mathrm{kJ\,mol^{-1}}.
\end{equation}
Thus $K_p = 1$ ($\Delta G^\circ_{\mathrm{Boud}} = 0$) at $T_{\mathrm{inv}} = \dfrac{173.0}{0.178} = 972\;\mathrm{K}$ ($699^\circ\mathrm{C}$). At $1100\;\mathrm{K}$:
\begin{equation}
\Delta G^\circ_{\mathrm{Boud}}(1100) = 173.0 - 0.178(1100) = -22.8\;\mathrm{kJ\,mol^{-1}} \implies K_p = \exp\!\left(\dfrac{22{,}800}{8.3145 \times 1100}\right) = 12.10.
\end{equation}
With $P_{\ce{CO}} + P_{\ce{CO2}} = 1.00\;\mathrm{bar}$, solving $\dfrac{P_{\ce{CO}}^2}{1.00 - P_{\ce{CO}}} = 12.10$ ($P_{\ce{CO}}^2 + 12.10\,P_{\ce{CO}} - 12.10 = 0$) yields
\begin{equation}
P_{\ce{CO}} = \dfrac{-12.10 + \sqrt{12.10^2 + 48.40}}{2} = 0.929\;\mathrm{bar} \quad (92.9\%\;\ce{CO},\;7.1\%\;\ce{CO2}).
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Surface Chemistry', 'BET Isotherm', 'Ellingham Diagram'],
    status: 'published',
    createdAt: '2027-01-20T03:00:00.000Z',
    updatedAt: '2027-01-20T03:00:00.000Z',
  },
  {
    id: 'ps-061-riemann-sum-asymptotic-factorial-limit',
    setCode: 'PS-061',
    title: r`Riemann Sums, Trapezoidal Error & First-Order Asymptotics of $\dfrac{1}{n}\left(\dfrac{(2n)!}{n!}\right)^{1/n}$`,
    date: '2027-01-21',
    discipline: 'Advanced Mathematics',
    difficulty: 'Olympiad',
    sourceNote: 'Real Analysis & Putnam Calculus · Limits & Asymptotics',
    summary: r`Evaluating $L = \lim_{n \to \infty} \dfrac{1}{n}\bigl((n+1)(n+2)\cdots(2n)\bigr)^{1/n}$ via Riemann sums of $\ln(1+x)$ and deriving the exact first-order asymptotic correction $\lim_{n\to\infty} n(a_n - L)$ using trapezoidal quadrature bounds.`,
    bodyTex: r`\section{Logarithmic Riemann Sums & Quadrature Corrections}

\begin{problem}[Asymptotic Limit and First-Order Correction of a Rising Factorial Root]
For each positive integer $n$, define
\begin{equation}
a_n = \dfrac{1}{n}\bigl((n + 1)(n + 2)\cdots(2n)\bigr)^{1/n} = \left(\prod_{k=1}^{n}\left(1 + \dfrac{k}{n}\right)\right)^{1/n}.
\end{equation}
\begin{enumerate}
\item Evaluate the exact limit $L = \lim_{n \to \infty} a_n$.
\item Prove, without invoking Stirling's formula, that
\begin{equation}
\lim_{n \to \infty} n\,(a_n - L) = \dfrac{2\ln 2}{e}.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Take $\ln a_n$ to convert the product into a right-endpoint Riemann sum for $f(x) = \ln(1 + x)$ on $[0, 1]$. For part (2), rewrite the right-endpoint sum as the composite trapezoidal rule plus $\dfrac{f(1) - f(0)}{2n}$ and bound the trapezoidal error using $\max_{x \in [0,1]} |f''(x)| = 1$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Taking the natural logarithm turns $a_n$ into a right-endpoint Riemann sum for the continuous function $f(x) = \ln(1 + x)$ on $[0, 1]$:
\begin{equation}
\ln a_n = \dfrac{1}{n}\sum_{k=1}^{n} \ln\!\left(1 + \dfrac{k}{n}\right).
\end{equation}
As $n \to \infty$, this converges to the definite integral
\begin{equation}
\int_0^1 \ln(1 + x)\,dx = \Bigl[(1 + x)\ln(1 + x) - x\Bigr]_0^1 = 2\ln 2 - 1 = \ln\!\left(\dfrac{4}{e}\right).
\end{equation}
By continuity of the exponential function,
\begin{equation}
L = \lim_{n \to \infty} a_n = \exp\!\left(\ln\dfrac{4}{e}\right) = \dfrac{4}{e}.
\end{equation}

\item Let $T_n$ denote the composite trapezoidal approximation to $\int_0^1 f(x)\,dx$ on the uniform partition $x_k = \dfrac{k}{n}$ ($k = 0, 1, \dots, n$):
\begin{equation}
T_n = \dfrac{1}{n}\left(\dfrac{f(0) + f(1)}{2} + \sum_{k=1}^{n-1} f\!\left(\dfrac{k}{n}\right)\right) = \ln a_n - \dfrac{f(1) - f(0)}{2n}.
\end{equation}
Since $f(0) = 0$ and $f(1) = \ln 2$, we have
\begin{equation}
\ln a_n - \ln L = \dfrac{\ln 2}{2n} + \left(T_n - \int_0^1 f(x)\,dx\right).
\end{equation}
On each subinterval $[x_{k-1}, x_k]$ of width $h = \dfrac{1}{n}$, since $f''(x) = -\dfrac{1}{(1+x)^2}$ satisfies $|f''(x)| \le 1$, the standard trapezoidal error bound gives
\begin{equation}
\left|T_n - \int_0^1 f(x)\,dx\right| \le \sum_{k=1}^{n} \dfrac{h^3}{12}\max_{x \in [0,1]} |f''(x)| \le n \cdot \dfrac{1}{12 n^3} = \dfrac{1}{12 n^2}.
\end{equation}
Therefore $\ln a_n - \ln L = \dfrac{\ln 2}{2n} + \mathcal{O}\!\left(\dfrac{1}{n^2}\right)$, and exponentiating yields
\begin{equation}
a_n = L\exp\!\left(\dfrac{\ln 2}{2n} + \mathcal{O}\!\left(\dfrac{1}{n^2}\right)\right) = L\left(1 + \dfrac{\ln 2}{2n} + \mathcal{O}\!\left(\dfrac{1}{n^2}\right)\right).
\end{equation}
Rearranging and taking $n \to \infty$ gives
\begin{equation}
\lim_{n \to \infty} n\,(a_n - L) = L \cdot \dfrac{\ln 2}{2} = \dfrac{4}{e}\cdot \dfrac{\ln 2}{2} = \dfrac{2\ln 2}{e}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Riemann Sums', 'Asymptotics'],
    status: 'published',
    createdAt: '2027-01-21T03:00:00.000Z',
    updatedAt: '2027-01-21T03:00:00.000Z',
  },
  {
    id: 'ps-062-putnam-integral-power-inequality',
    setCode: 'PS-062',
    title: r`Differentiating Variable-Endpoint Functionals & Sharp Integral Power Inequalities`,
    date: '2027-01-22',
    discipline: 'Advanced Mathematics',
    difficulty: 'Olympiad',
    sourceNote: 'Putnam Competition Calculus · Integral Inequalities',
    summary: r`Proving the sharp inequality $\left(\int_0^1 f(x)\,dx\right)^2 \ge \int_0^1 f(x)^3\,dx$ for $C^1$ functions with $f(0) = 0$ and $0 < f'(x) \le 1$ by introducing a two-stage variable-upper-limit functional.`,
    bodyTex: r`\section{Variable-Endpoint Differentiation & Sharp Integral Inequalities}

\begin{problem}[Sharp Cubic-to-Quadratic Integral Bound]
Let $f : [0, 1] \to \mathbb{R}$ be continuously differentiable with $f(0) = 0$ and $0 < f'(x) \le 1$ for all $x \in [0, 1]$.
\begin{enumerate}
\item Prove that
\begin{equation}
\left(\int_0^1 f(x)\,dx\right)^2 \ge \int_0^1 f(x)^3\,dx.
\end{equation}
\item Determine all functions $f \in C^1([0, 1])$ satisfying the hypotheses for which equality holds.
\end{enumerate}
\end{problem}

\begin{hint}
Replace the upper limit $1$ by a variable $t \in [0, 1]$ and define $G(t) = \left(\int_0^t f(x)\,dx\right)^2 - \int_0^t f(x)^3\,dx$. Factor $f(t)$ out of $G'(t)$ and differentiate the remaining bracket a second time.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Because $f(0) = 0$ and $f'(x) > 0$ on $[0, 1]$, the function $f$ is strictly increasing, so $f(t) > 0$ for every $t \in (0, 1]$. Define the auxiliary function $G : [0, 1] \to \mathbb{R}$ by
\begin{equation}
G(t) = \left(\int_0^t f(x)\,dx\right)^2 - \int_0^t f(x)^3\,dx.
\end{equation}
Clearly $G(0) = 0$. By the Fundamental Theorem of Calculus and the chain rule,
\begin{equation}
G'(t) = 2f(t)\int_0^t f(x)\,dx - f(t)^3 = f(t)\left(2\int_0^t f(x)\,dx - f(t)^2\right).
\end{equation}
Set $H(t) = 2\int_0^t f(x)\,dx - f(t)^2$ for $t \in [0, 1]$. Then $H(0) = 0$, and differentiating gives
\begin{equation}
H'(t) = 2f(t) - 2f(t)f'(t) = 2f(t)\bigl(1 - f'(t)\bigr).
\end{equation}
Since $f(t) \ge 0$ and $f'(t) \le 1$ on $[0, 1]$, we have $H'(t) \ge 0$ everywhere on $[0, 1]$. Therefore $H(t) \ge H(0) = 0$ for all $t \in [0, 1]$, which implies
\begin{equation}
G'(t) = f(t)H(t) \ge 0 \qquad \forall t \in [0, 1].
\end{equation}
Integrating from $0$ to $1$ yields $G(1) \ge G(0) = 0$, proving
\begin{equation}
\left(\int_0^1 f(x)\,dx\right)^2 \ge \int_0^1 f(x)^3\,dx.
\end{equation}

\item Equality holds if and only if $G(1) = 0$. Since $G(0) = 0$ and $G'(t) \ge 0$ is continuous on $[0, 1]$, we must have $G'(t) = 0$ for all $t \in [0, 1]$. Because $f(t) > 0$ for all $t \in (0, 1]$, this forces $H(t) = 0$ on $(0, 1]$, and hence
\begin{equation}
H'(t) = 2f(t)\bigl(1 - f'(t)\bigr) = 0 \qquad \forall t \in (0, 1].
\end{equation}
Dividing by $2f(t) > 0$ gives $f'(t) = 1$ on $(0, 1]$, and by continuity $f'(x) = 1$ for all $x \in [0, 1]$. Combined with $f(0) = 0$, the unique extremal function is $f(x) = x$ (for which both sides equal $\dfrac{1}{4}$).
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Integral Inequalities', 'Putnam'],
    status: 'published',
    createdAt: '2027-01-22T03:00:00.000Z',
    updatedAt: '2027-01-22T03:00:00.000Z',
  },
  {
    id: 'ps-063-feynman-parametric-arctan-log-sine',
    setCode: 'PS-063',
    title: r`Differentiation Under the Integral Sign: Parametric $\arctan$ & Euler's Log-Sine Integral`,
    date: '2027-01-23',
    discipline: 'Advanced Mathematics',
    difficulty: 'Intermediate',
    sourceNote: 'Advanced Calculus · Leibniz Integral Rule',
    summary: r`Evaluating $I(a) = \int_0^\infty \dfrac{\arctan(ax)}{x(1+x^2)}\,dx$ via Feynman's parametric differentiation and deducing the exact closed forms of $\int_0^{\pi/2} \theta\cot\theta\,d\theta$ and $\int_0^{\pi/2} \ln(\sin\theta)\,d\theta$.`,
    bodyTex: r`\section{Leibniz Differentiation Under the Integral Sign}

\begin{problem}[Parametric $\arctan$ Integral and Euler's Log-Sine Formula]
For $a \ge 0$, define the improper integral
\begin{equation}
I(a) = \int_0^\infty \dfrac{\arctan(ax)}{x(1 + x^2)}\,dx.
\end{equation}
\begin{enumerate}
\item Justify differentiating under the integral sign with respect to $a > 0$, evaluate $I'(a)$ in closed form, and prove that
\begin{equation}
I(a) = \dfrac{\pi}{2}\ln(1 + a) \qquad (a \ge 0).
\end{equation}
\item By setting $a = 1$ and substituting $x = \tan\theta$, evaluate $\int_0^{\pi/2} \theta\cot\theta\,d\theta$, and then integrate by parts to deduce Euler's classic log-sine integral
\begin{equation}
\int_0^{\pi/2} \ln(\sin\theta)\,d\theta = -\dfrac{\pi}{2}\ln 2.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Differentiating with respect to $a$ removes the $x$ factor in the denominator and leaves a rational integrand $\dfrac{1}{(1+a^2 x^2)(1+x^2)}$ that decomposes cleanly by partial fractions.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Set $g(a, x) = \dfrac{\arctan(ax)}{x(1 + x^2)}$. For every $a \ge 0$ and $x > 0$,
\begin{equation}
\left|\dfrac{\partial g}{\partial a}(a, x)\right| = \dfrac{1}{(1 + a^2 x^2)(1 + x^2)} \le \dfrac{1}{1 + x^2}.
\end{equation}
Since $\int_0^\infty \dfrac{dx}{1 + x^2} = \dfrac{\pi}{2} < \infty$, the Dominated Convergence Theorem justifies differentiating under the integral sign for all $a > 0$:
\begin{equation}
I'(a) = \int_0^\infty \dfrac{dx}{(1 + a^2 x^2)(1 + x^2)}.
\end{equation}
For $a \neq 1$, partial fractions yield
\begin{equation}
\dfrac{1}{(1 + a^2 x^2)(1 + x^2)} = \dfrac{1}{a^2 - 1}\left(\dfrac{a^2}{1 + a^2 x^2} - \dfrac{1}{1 + x^2}\right).
\end{equation}
Integrating over $[0, \infty)$ gives
\begin{align}
I'(a) &= \dfrac{1}{a^2 - 1}\Bigl[a\arctan(ax) - \arctan x\Bigr]_0^\infty \\
&= \dfrac{1}{a^2 - 1}\left(\dfrac{\pi a}{2} - \dfrac{\pi}{2}\right) = \dfrac{\pi}{2(a + 1)}.
\end{align}
By continuity (and direct evaluation at $a = 1$, where $\int_0^\infty \dfrac{dx}{(1+x^2)^2} = \dfrac{\pi}{4}$), this formula holds for all $a \ge 0$. Since $I(0) = 0$, integrating from $0$ to $a$ yields
\begin{equation}
I(a) = \int_0^a \dfrac{\pi}{2(t + 1)}\,dt = \dfrac{\pi}{2}\ln(1 + a).
\end{equation}

\item Setting $a = 1$ gives $I(1) = \dfrac{\pi}{2}\ln 2$. Substituting $x = \tan\theta$ ($dx = \sec^2\theta\,d\theta = (1 + x^2)\,d\theta$, $\theta \in [0, \pi/2)$) converts $I(1)$ into
\begin{equation}
\int_0^{\pi/2} \dfrac{\theta}{\tan\theta}\,d\theta = \int_0^{\pi/2} \theta\cot\theta\,d\theta = \dfrac{\pi}{2}\ln 2.
\end{equation}
Integrating by parts on $[\varepsilon, \pi/2]$ with $u = \theta$ and $dv = \cot\theta\,d\theta$ ($v = \ln(\sin\theta)$):
\begin{equation}
\int_\varepsilon^{\pi/2} \theta\cot\theta\,d\theta = \Bigl[\theta\ln(\sin\theta)\Bigr]_\varepsilon^{\pi/2} - \int_\varepsilon^{\pi/2} \ln(\sin\theta)\,d\theta.
\end{equation}
At $\theta = \pi/2$, $\ln(\sin(\pi/2)) = 0$; as $\varepsilon \to 0^+$, $\varepsilon\ln(\sin\varepsilon) \sim \varepsilon\ln\varepsilon \to 0$. Taking $\varepsilon \to 0^+$ therefore yields
\begin{equation}
\int_0^{\pi/2} \ln(\sin\theta)\,d\theta = -\int_0^{\pi/2} \theta\cot\theta\,d\theta = -\dfrac{\pi}{2}\ln 2.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Feynman Integration', 'Improper Integrals'],
    status: 'published',
    createdAt: '2027-01-23T03:00:00.000Z',
    updatedAt: '2027-01-23T03:00:00.000Z',
  },
  {
    id: 'ps-064-kings-property-symmetry-integrals',
    setCode: 'PS-064',
    title: r`Reflection Symmetries (King's Property) in Logarithmic & Trigonometric Integrals`,
    date: '2027-01-24',
    discipline: 'Advanced Mathematics',
    difficulty: 'Intermediate',
    sourceNote: 'Putnam & Olympiad Calculus · Symmetry Substitutions',
    summary: r`Evaluating $\int_0^1 \dfrac{\ln(1+x)}{1+x^2}\,dx$ and $\int_0^\pi \dfrac{x\sin x}{1+\cos^2 x}\,dx$ in closed form by exploiting interval-reversing involutions.`,
    bodyTex: r`\section{Interval-Reversing Substitutions}

\begin{problem}[Logarithmic-Rational and Weighted Trigonometric Integrals via Reflection]
Evaluate the exact closed forms of the following two definite integrals without using contour integration:
\begin{enumerate}
\item $J = \displaystyle\int_0^1 \dfrac{\ln(1 + x)}{1 + x^2}\,dx$,
\item $K = \displaystyle\int_0^\pi \dfrac{x\sin x}{1 + \cos^2 x}\,dx$.
\end{enumerate}
\end{problem}

\begin{hint}
For $J$, substitute $x = \tan\theta$ and then reflect $\theta \mapsto \dfrac{\pi}{4} - \theta$ using the tangent subtraction identity. For $K$, apply the reflection $x \mapsto \pi - x$ to eliminate the linear factor $x$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Substitute $x = \tan\theta$, so $dx = \sec^2\theta\,d\theta = (1 + x^2)\,d\theta$ and $\theta$ runs from $0$ to $\dfrac{\pi}{4}$:
\begin{equation}
J = \int_0^{\pi/4} \ln(1 + \tan\theta)\,d\theta.
\end{equation}
Apply the reflection $\theta = \dfrac{\pi}{4} - u$ ($d\theta = -du$). Using $\tan\!\left(\dfrac{\pi}{4} - u\right) = \dfrac{1 - \tan u}{1 + \tan u}$, we obtain
\begin{equation}
1 + \tan\!\left(\dfrac{\pi}{4} - u\right) = 1 + \dfrac{1 - \tan u}{1 + \tan u} = \dfrac{2}{1 + \tan u}.
\end{equation}
Therefore
\begin{equation}
J = \int_0^{\pi/4} \ln\!\left(\dfrac{2}{1 + \tan u}\right)du = \int_0^{\pi/4} \ln 2\,du - \int_0^{\pi/4} \ln(1 + \tan u)\,du = \dfrac{\pi}{4}\ln 2 - J.
\end{equation}
Solving $2J = \dfrac{\pi}{4}\ln 2$ gives
\begin{equation}
J = \dfrac{\pi}{8}\ln 2.
\end{equation}

\item Apply the interval reflection $x = \pi - u$ ($dx = -du$), noting that $\sin(\pi - u) = \sin u$ and $\cos^2(\pi - u) = (-\cos u)^2 = \cos^2 u$:
\begin{equation}
K = \int_0^\pi \dfrac{(\pi - u)\sin u}{1 + \cos^2 u}\,du = \pi\int_0^\pi \dfrac{\sin u}{1 + \cos^2 u}\,du - K.
\end{equation}
Adding $K$ to both sides yields
\begin{equation}
2K = \pi \int_0^\pi \dfrac{\sin u}{1 + \cos^2 u}\,du.
\end{equation}
Substituting $w = \cos u$ ($dw = -\sin u\,du$, with $w$ running from $1$ to $-1$):
\begin{equation}
2K = \pi \int_{-1}^{1} \dfrac{dw}{1 + w^2} = \pi\Bigl[\arctan w\Bigr]_{-1}^{1} = \pi\left(\dfrac{\pi}{4} - \left(-\dfrac{\pi}{4}\right)\right) = \dfrac{\pi^2}{2}.
\end{equation}
Dividing by $2$ gives
\begin{equation}
K = \dfrac{\pi^2}{4}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Definite Integrals', 'Symmetry'],
    status: 'published',
    createdAt: '2027-01-24T03:00:00.000Z',
    updatedAt: '2027-01-24T03:00:00.000Z',
  },
  {
    id: 'ps-065-euler-beta-gamma-rational-integral',
    setCode: 'PS-065',
    title: r`Euler's Beta-Gamma Identity via Jacobians & Quartic Rational Improper Integrals`,
    date: '2027-01-25',
    discipline: 'Advanced Mathematics',
    difficulty: 'Intermediate',
    sourceNote: 'Multivariable & Special-Function Calculus',
    summary: r`Deriving $B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}$ by a two-dimensional change of variables and applying Euler's reflection formula to evaluate $\int_0^\infty \dfrac{x^2}{(1+x^4)^2}\,dx$.`,
    bodyTex: r`\section{Gamma-Beta Duality & Special-Function Quadrature}

\begin{problem}[Jacobian Proof of the Beta-Gamma Identity and a Quartic Improper Integral]
Recall the Euler Gamma and Beta functions for $p, q > 0$:
\begin{equation}
\Gamma(p) = \int_0^\infty u^{p-1}e^{-u}\,du, \qquad B(p, q) = \int_0^1 t^{p-1}(1 - t)^{q-1}\,dt.
\end{equation}
\begin{enumerate}
\item Using the change of variables $u = st$, $v = s(1 - t)$ on $(0, \infty)^2$, prove that
\begin{equation}
B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)} = \int_0^\infty \dfrac{w^{p-1}}{(1 + w)^{p+q}}\,dw.
\end{equation}
\item Using part (1) and Euler's reflection formula $\Gamma(z)\Gamma(1 - z) = \dfrac{\pi}{\sin(\pi z)}$ ($0 < z < 1$), compute the exact closed form of
\begin{equation}
I = \int_0^\infty \dfrac{x^2}{(1 + x^4)^2}\,dx.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Compute the Jacobian determinant $\dfrac{\partial(u, v)}{\partial(s, t)}$ for $(s, t) \in (0, \infty) \times (0, 1)$, then substitute $w = x^4$ in $I$ and use $\Gamma(5/4) = \dfrac{1}{4}\Gamma(1/4)$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Writing the product $\Gamma(p)\Gamma(q)$ as an absolutely convergent double integral over $(0, \infty)^2$:
\begin{equation}
\Gamma(p)\Gamma(q) = \int_0^\infty \int_0^\infty u^{p-1} v^{q-1} e^{-(u + v)}\,du\,dv.
\end{equation}
Introduce the bijection $(s, t) \in (0, \infty) \times (0, 1) \mapsto (u, v) = (st,\, s(1 - t)) \in (0, \infty)^2$, with inverse $s = u + v$, $t = \dfrac{u}{u + v}$. Its Jacobian determinant is
\begin{equation}
\det\dfrac{\partial(u, v)}{\partial(s, t)} = \det\begin{pmatrix} t & s \\ 1 - t & -s \end{pmatrix} = -st - s(1 - t) = -s,
\end{equation}
so $du\,dv = s\,ds\,dt$. Substituting into the double integral separates the variables completely:
\begin{align}
\Gamma(p)\Gamma(q) &= \int_0^\infty \int_0^1 (st)^{p-1} s^{q-1}(1 - t)^{q-1} e^{-s}\,s\,dt\,ds \\
&= \left(\int_0^\infty s^{p + q - 1} e^{-s}\,ds\right)\left(\int_0^1 t^{p-1}(1 - t)^{q-1}\,dt\right) = \Gamma(p + q)\,B(p, q).
\end{align}
Finally, substituting $t = \dfrac{w}{1 + w}$ ($1 - t = \dfrac{1}{1 + w}$, $dt = \dfrac{dw}{(1 + w)^2}$, $w \in (0, \infty)$) into $B(p, q)$ gives
\begin{equation}
B(p, q) = \int_0^\infty \left(\dfrac{w}{1 + w}\right)^{p-1}\left(\dfrac{1}{1 + w}\right)^{q-1}\dfrac{dw}{(1 + w)^2} = \int_0^\infty \dfrac{w^{p-1}}{(1 + w)^{p+q}}\,dw.
\end{equation}

\item In $I = \int_0^\infty \dfrac{x^2}{(1 + x^4)^2}\,dx$, substitute $w = x^4$, so $x = w^{1/4}$ and $x^2\,dx = \dfrac{1}{4}w^{-1/4}\,dw = \dfrac{1}{4}w^{3/4 - 1}\,dw$:
\begin{equation}
I = \dfrac{1}{4}\int_0^\infty \dfrac{w^{3/4 - 1}}{(1 + w)^2}\,dw = \dfrac{1}{4}\,B\!\left(\dfrac{3}{4},\, \dfrac{5}{4}\right).
\end{equation}
Applying $B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}$, $\Gamma(2) = 1$, $\Gamma\!\left(\dfrac{5}{4}\right) = \dfrac{1}{4}\Gamma\!\left(\dfrac{1}{4}\right)$, and Euler's reflection formula at $z = \dfrac{1}{4}$:
\begin{equation}
I = \dfrac{1}{4}\cdot \dfrac{\Gamma(3/4)\,\Gamma(5/4)}{\Gamma(2)} = \dfrac{1}{16}\,\Gamma\!\left(\dfrac{1}{4}\right)\Gamma\!\left(\dfrac{3}{4}\right) = \dfrac{1}{16}\cdot \dfrac{\pi}{\sin(\pi/4)} = \dfrac{\pi\sqrt{2}}{16}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Beta & Gamma Functions', 'Jacobians'],
    status: 'published',
    createdAt: '2027-01-25T03:00:00.000Z',
    updatedAt: '2027-01-25T03:00:00.000Z',
  },
  {
    id: 'ps-066-uniform-convergence-dilogarithm-basel',
    setCode: 'PS-066',
    title: r`Uniform Convergence, Term-by-Term Integration & Dilogarithm Values at $x = \pm 1$`,
    date: '2027-01-26',
    discipline: 'Advanced Mathematics',
    difficulty: 'Intermediate',
    sourceNote: 'Real Analysis · Function Series & Special Integrals',
    summary: r`Establishing uniform convergence and integral representation of $\mathrm{Li}_2(x) = \sum_{n=1}^\infty \dfrac{x^n}{n^2}$ on $[-1, 1]$ and evaluating $\int_0^1 \dfrac{\ln(1+x)}{x}\,dx$ and $\int_0^1 \dfrac{\ln(1-x)}{x}\,dx$ from $\zeta(2) = \dfrac{\pi^2}{6}$.`,
    bodyTex: r`\section{Uniform Convergence & Termwise Integration}

\begin{problem}[Dilogarithm Integral Representation and Alternating Basel Quadrature]
Define the dilogarithm series $f(x) = \displaystyle\sum_{n=1}^{\infty} \dfrac{x^n}{n^2}$ for $x \in [-1, 1]$, and assume Euler's Basel identity $\zeta(2) = \displaystyle\sum_{n=1}^{\infty} \dfrac{1}{n^2} = \dfrac{\pi^2}{6}$.
\begin{enumerate}
\item Prove that the series converges uniformly on $[-1, 1]$ (hence $f$ is continuous on $[-1, 1]$) and show that for every $x \in (-1, 1)$,
\begin{equation}
f(x) = -\int_0^x \dfrac{\ln(1 - t)}{t}\,dt.
\end{equation}
\item Justify taking the limits $x \to 1^-$ and $x \to (-1)^+$ (or integrating the alternating Maclaurin series term-by-term) to evaluate the exact values of
\begin{equation}
\int_0^1 \dfrac{\ln(1 - t)}{t}\,dt \qquad \text{and} \qquad \int_0^1 \dfrac{\ln(1 + t)}{t}\,dt.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Apply the Weierstrass $M$-test with $M_n = \dfrac{1}{n^2}$. For $x \in (-1, 1)$, differentiate term-by-term on $[-r, r]$ ($r < 1$) to identify $f'(x) = -\dfrac{\ln(1 - x)}{x}$, then relate $f(-1)$ to $f(1)$ by splitting even and odd indices.
\end{hint}

\begin{solution}
\begin{enumerate}
\item For every $x \in [-1, 1]$ and every $n \ge 1$, $\left|\dfrac{x^n}{n^2}\right| \le \dfrac{1}{n^2}$. Since $\sum_{n=1}^\infty \dfrac{1}{n^2} < \infty$, the Weierstrass $M$-test implies that $f(x) = \sum_{n=1}^\infty \dfrac{x^n}{n^2}$ converges uniformly on $[-1, 1]$. Because each partial sum is continuous, $f$ is continuous on the closed interval $[-1, 1]$.

On any compact subinterval $[-r, r] \subset (-1, 1)$, the series of derivatives $\sum_{n=1}^\infty \dfrac{x^{n-1}}{n}$ converges uniformly (dominated by $r^{n-1}$). Hence $f$ is differentiable on $(-1, 1)$ with
\begin{equation}
f'(x) = \sum_{n=1}^{\infty} \dfrac{x^{n-1}}{n} = -\dfrac{\ln(1 - x)}{x} \qquad (x \neq 0),
\end{equation}
and $f'(0) = 1 = \lim_{t \to 0} \left(-\dfrac{\ln(1 - t)}{t}\right)$. Since $f(0) = 0$, the Fundamental Theorem of Calculus gives
\begin{equation}
f(x) = -\int_0^x \dfrac{\ln(1 - t)}{t}\,dt \qquad \forall x \in (-1, 1).
\end{equation}

\item For $t \in (0, 1)$, $-\dfrac{\ln(1 - t)}{t} > 0$, so by the Monotone Convergence Theorem and continuity of $f$ at $x = 1$:
\begin{equation}
-\int_0^1 \dfrac{\ln(1 - t)}{t}\,dt = \lim_{x \to 1^-} f(x) = f(1) = \sum_{n=1}^{\infty} \dfrac{1}{n^2} = \dfrac{\pi^2}{6} \implies \int_0^1 \dfrac{\ln(1 - t)}{t}\,dt = -\dfrac{\pi^2}{6}.
\end{equation}
Next, substituting $t = -u$ in $f(-x) = -\int_0^{-x} \dfrac{\ln(1 - t)}{t}\,dt$ ($0 < x < 1$) gives
\begin{equation}
-f(-x) = \int_0^x \dfrac{\ln(1 + u)}{u}\,du.
\end{equation}
Since $\dfrac{\ln(1 + u)}{u}$ is continuous and bounded on $[0, 1]$ (with removable limit $1$ at $u = 0$), taking $x \to 1^-$ and using continuity of $f$ at $-1$ gives
\begin{equation}
\int_0^1 \dfrac{\ln(1 + u)}{u}\,du = -f(-1) = \sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n^2}.
\end{equation}
Separating the even terms from $\zeta(2)$:
\begin{equation}
\sum_{n=1}^{\infty} \dfrac{(-1)^{n-1}}{n^2} = \sum_{n=1}^{\infty} \dfrac{1}{n^2} - 2\sum_{m=1}^{\infty} \dfrac{1}{(2m)^2} = \left(1 - \dfrac{1}{2}\right)\zeta(2) = \dfrac{1}{2}\cdot\dfrac{\pi^2}{6} = \dfrac{\pi^2}{12}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Calculus', 'Uniform Convergence', 'Power Series'],
    status: 'published',
    createdAt: '2027-01-26T03:00:00.000Z',
    updatedAt: '2027-01-26T03:00:00.000Z',
  },
  {
    id: 'ps-067-lagrange-multipliers-holder-hessian',
    setCode: 'PS-067',
    title: r`Constrained Multivariable Optimization, Hessian Definiteness & Hölder's Inequality`,
    date: '2027-01-27',
    discipline: 'Advanced Mathematics',
    difficulty: 'Olympiad',
    sourceNote: 'Multivariable Calculus · Constrained Extrema',
    summary: r`Maximizing the linear functional $\sum_{i=1}^n a_i x_i$ on the $\ell^p$ unit sphere $\sum_{i=1}^n x_i^p = 1$ via Lagrange multipliers, verifying global optimality with boundary perturbations and negative-definite Hessians, and deducing Hölder's inequality.`,
    bodyTex: r`\section{Lagrange Multipliers & Second-Order Optimality}

\begin{problem}[Constrained Maximization on the $\ell^p$ Sphere and Hölder's Inequality]
Fix $p > 1$, let $q = \dfrac{p}{p - 1}$ be its conjugate exponent ($\dfrac{1}{p} + \dfrac{1}{q} = 1$), and let $a_1, a_2, \dots, a_n > 0$ be fixed positive constants. Consider the maximization of
\begin{equation}
F(x_1, \dots, x_n) = \sum_{i=1}^{n} a_i x_i
\end{equation}
over the compact constraint set $K = \left\{\mathbf{x} \in \mathbb{R}_{\ge 0}^n : \displaystyle\sum_{i=1}^{n} x_i^p = 1\right\}$.
\begin{enumerate}
\item Prove that no boundary point of $K$ (where at least one coordinate vanishes) can maximize $F$.
\item Apply Lagrange multipliers to find the unique interior critical point $\mathbf{x}^*$, verify via the Hessian of the Lagrangian that $\mathbf{x}^*$ is a strict maximum, and deduce Hölder's inequality for all $b_1, \dots, b_n \ge 0$:
\begin{equation}
\sum_{i=1}^{n} a_i b_i \le \left(\sum_{i=1}^{n} a_i^q\right)^{1/q}\left(\sum_{i=1}^{n} b_i^p\right)^{1/p}.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), if $x_k = 0$ and $x_m > 0$, perturb $x_k \mapsto \varepsilon$ and $x_m \mapsto (x_m^p - \varepsilon^p)^{1/p}$ for tiny $\varepsilon > 0$ and expand in powers of $\varepsilon$. Since $p > 1$, the gain $a_k \varepsilon$ dominates the $\mathcal{O}(\varepsilon^p)$ loss.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Suppose $\mathbf{x} \in K$ has $x_k = 0$ for some index $k$. Since $\sum x_i^p = 1$, there exists an index $m \neq k$ with $x_m > 0$. For sufficiently small $\varepsilon > 0$, define $\tilde{\mathbf{x}}(\varepsilon) \in K$ by setting $\tilde{x}_k = \varepsilon$, $\tilde{x}_m = (x_m^p - \varepsilon^p)^{1/p}$, and leaving all other coordinates unchanged. By the binomial expansion as $\varepsilon \to 0^+$,
\begin{equation}
\tilde{x}_m = x_m\left(1 - \dfrac{\varepsilon^p}{x_m^p}\right)^{1/p} = x_m - \dfrac{\varepsilon^p}{p\,x_m^{p-1}} + o(\varepsilon^p).
\end{equation}
Therefore
\begin{equation}
F(\tilde{\mathbf{x}}(\varepsilon)) - F(\mathbf{x}) = a_k \varepsilon - \dfrac{a_m}{p\,x_m^{p-1}}\,\varepsilon^p + o(\varepsilon^p).
\end{equation}
Because $a_k > 0$ and $p > 1$, the positive linear term $a_k \varepsilon$ strictly dominates $\mathcal{O}(\varepsilon^p)$ for small $\varepsilon > 0$, giving $F(\tilde{\mathbf{x}}(\varepsilon)) > F(\mathbf{x})$. Hence no boundary point of $K$ can be a global maximizer.

\item Since $K$ is compact and $F$ is continuous, $F$ attains its global maximum at an interior point $\mathbf{x}^* \in K$ with $x_i^* > 0$ for all $i$. Forming the Lagrangian
\begin{equation}
\mathcal{L}(\mathbf{x}, \lambda) = \sum_{i=1}^{n} a_i x_i - \lambda\left(\sum_{i=1}^{n} x_i^p - 1\right),
\end{equation}
the stationarity condition $\nabla_{\mathbf{x}} \mathcal{L} = \mathbf{0}$ gives $a_i = \lambda p\,(x_i^*)^{p-1}$ for each $i = 1, \dots, n$. Because $a_i, x_i^* > 0$, we must have $\lambda > 0$. Using $\dfrac{1}{p - 1} = q - 1$ and $p(q - 1) = q$:
\begin{equation}
x_i^* = (\lambda p)^{-1/(p-1)} a_i^{q-1} \implies (x_i^*)^p = (\lambda p)^{-q} a_i^q.
\end{equation}
Imposing $\sum_{i=1}^n (x_i^*)^p = 1$ determines $(\lambda p)^q = \sum_{j=1}^n a_j^q$, i.e., $\lambda p = \left(\sum_{j=1}^n a_j^q\right)^{1/q}$, and hence
\begin{equation}
x_i^* = \dfrac{a_i^{q-1}}{\left(\sum_{j=1}^n a_j^q\right)^{1/p}}.
\end{equation}
The Hessian of $\mathcal{L}$ at $(\mathbf{x}^*, \lambda)$ is purely diagonal:
\begin{equation}
\dfrac{\partial^2 \mathcal{L}}{\partial x_i \partial x_j}(\mathbf{x}^*, \lambda) = -\lambda p(p - 1)\,(x_i^*)^{p-2}\,\delta_{ij}.
\end{equation}
Since $\lambda > 0$, $p > 1$, and $x_i^* > 0$, every eigenvalue is strictly negative, so $D^2_{\mathbf{x}} \mathcal{L}(\mathbf{x}^*, \lambda)$ is negative definite on all of $\mathbb{R}^n$ (and in particular on the tangent hyperplane to the constraint surface). Thus $\mathbf{x}^*$ is the unique global maximizer on $K$, with maximum value
\begin{equation}
F(\mathbf{x}^*) = \sum_{i=1}^{n} a_i x_i^* = \dfrac{\sum_{i=1}^n a_i^q}{\left(\sum_{j=1}^n a_j^q\right)^{1/p}} = \left(\sum_{i=1}^{n} a_i^q\right)^{1 - 1/p} = \left(\sum_{i=1}^{n} a_i^q\right)^{1/q}.
\end{equation}
Finally, for any $b_1, \dots, b_n \ge 0$ (not all zero), set $B = \left(\sum_{i=1}^n b_i^p\right)^{1/p} > 0$ and $x_i = b_i / B$. Then $\mathbf{x} \in K$, so $F(\mathbf{x}) \le F(\mathbf{x}^*)$ gives
\begin{equation}
\dfrac{1}{B}\sum_{i=1}^{n} a_i b_i \le \left(\sum_{i=1}^{n} a_i^q\right)^{1/q} \implies \sum_{i=1}^{n} a_i b_i \le \left(\sum_{i=1}^{n} a_i^q\right)^{1/q}\left(\sum_{i=1}^{n} b_i^p\right)^{1/p},
\end{equation}
which also holds trivially when all $b_i = 0$.
\end{enumerate}
\end{solution}`,
    tags: ['Multivariable Calculus', 'Lagrange Multipliers', 'Holder Inequality'],
    status: 'published',
    createdAt: '2027-01-27T03:00:00.000Z',
    updatedAt: '2027-01-27T03:00:00.000Z',
  },
  {
    id: 'ps-068-divergence-theorem-harmonic-mean-value',
    setCode: 'PS-068',
    title: r`Gauss Divergence Theorem, Harmonic Mean-Value Property & Surface Flux Evaluation`,
    date: '2027-01-28',
    discipline: 'Advanced Mathematics',
    difficulty: 'Olympiad',
    sourceNote: 'Vector Calculus & Potential Theory',
    summary: r`Proving both the spherical and solid-ball mean-value theorems for 3D harmonic functions via the Gauss Divergence Theorem and applying them to evaluate a non-elementary surface integral over the sphere of radius $3$.`,
    bodyTex: r`\section{Gauss Divergence Theorem & Harmonic Averages}

\begin{problem}[Spherical Mean-Value Theorem and Exact Surface Integral]
Let $u \in C^2(\Omega)$ be harmonic ($\nabla^2 u = 0$) on an open region $\Omega \subseteq \mathbb{R}^3$ containing the closed ball $\overline{B_R(\mathbf{x}_0)}$ of radius $R > 0$. Define the spherical average
\begin{equation}
\Phi(r) = \dfrac{1}{4\pi r^2}\iint_{\partial B_r(\mathbf{x}_0)} u(\mathbf{x})\,dS = \dfrac{1}{4\pi}\iint_{S^2} u(\mathbf{x}_0 + r\boldsymbol{\omega})\,d\Omega \qquad (0 < r \le R).
\end{equation}
\begin{enumerate}
\item Differentiate $\Phi(r)$ with respect to $r$ and apply the Gauss Divergence Theorem on $B_r(\mathbf{x}_0)$ to prove that $\Phi'(r) = 0$, thereby establishing $u(\mathbf{x}_0) = \Phi(R)$ and the solid-ball average
\begin{equation}
u(\mathbf{x}_0) = \dfrac{3}{4\pi R^3}\iiint_{B_R(\mathbf{x}_0)} u(\mathbf{x})\,dV.
\end{equation}
\item Use part (1) to evaluate the exact surface integral
\begin{equation}
\iint_{x^2 + y^2 + z^2 = 9} \bigl(e^x\cos y + x^3 - 3xy^2 + 4z^2 - 2x^2 - 2y^2 + 5\bigr)\,dS.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Differentiating $u(\mathbf{x}_0 + r\boldsymbol{\omega})$ with respect to $r$ yields the outward directional derivative $\nabla u \cdot \boldsymbol{\omega} = \nabla u \cdot \hat{\mathbf{n}}$ on $\partial B_r(\mathbf{x}_0)$. For part (2), verify that the entire integrand has vanishing Laplacian on $\mathbb{R}^3$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Because $u \in C^2(\overline{B_R(\mathbf{x}_0)})$, differentiating under the integral over the fixed unit sphere $S^2$ is valid and gives
\begin{equation}
\Phi'(r) = \dfrac{1}{4\pi}\iint_{S^2} \nabla u(\mathbf{x}_0 + r\boldsymbol{\omega})\cdot \boldsymbol{\omega}\,d\Omega.
\end{equation}
Since the surface element on $\partial B_r(\mathbf{x}_0)$ is $dS = r^2\,d\Omega$ and $\boldsymbol{\omega} = \hat{\mathbf{n}}$ is the outward unit normal, converting back to $\partial B_r(\mathbf{x}_0)$ and applying the Gauss Divergence Theorem gives
\begin{equation}
\Phi'(r) = \dfrac{1}{4\pi r^2}\iint_{\partial B_r(\mathbf{x}_0)} \nabla u \cdot \hat{\mathbf{n}}\,dS = \dfrac{1}{4\pi r^2}\iiint_{B_r(\mathbf{x}_0)} \nabla \cdot (\nabla u)\,dV = \dfrac{1}{4\pi r^2}\iiint_{B_r(\mathbf{x}_0)} \nabla^2 u\,dV = 0.
\end{equation}
Thus $\Phi(r)$ is constant on $(0, R]$. By continuity of $u$ at $\mathbf{x}_0$, $\lim_{r \to 0^+} \Phi(r) = u(\mathbf{x}_0)$, so
\begin{equation}
u(\mathbf{x}_0) = \Phi(r) = \Phi(R) = \dfrac{1}{4\pi R^2}\iint_{\partial B_R(\mathbf{x}_0)} u(\mathbf{x})\,dS.
\end{equation}
Multiplying $u(\mathbf{x}_0) = \Phi(r)$ by $4\pi r^2$ and integrating $r$ from $0$ to $R$ yields
\begin{equation}
\iiint_{B_R(\mathbf{x}_0)} u(\mathbf{x})\,dV = \int_0^R \left(\iint_{\partial B_r(\mathbf{x}_0)} u\,dS\right)dr = \int_0^R 4\pi r^2 u(\mathbf{x}_0)\,dr = \dfrac{4}{3}\pi R^3 u(\mathbf{x}_0),
\end{equation}
giving the solid-ball mean-value formula.

\item Let $u(x, y, z) = e^x\cos y + x^3 - 3xy^2 + 4z^2 - 2x^2 - 2y^2 + 5$. Computing the Laplacian term by term:
\begin{align}
\nabla^2(e^x\cos y) &= e^x\cos y - e^x\cos y + 0 = 0, \\
\nabla^2(x^3 - 3xy^2) &= 6x - 6x + 0 = 0, \\
\nabla^2(4z^2 - 2x^2 - 2y^2 + 5) &= -4 - 4 + 8 + 0 = 0.
\end{align}
Hence $u$ is globally harmonic on $\mathbb{R}^3$. Applying the spherical mean-value theorem on $\partial B_3(\mathbf{0})$ ($R = 3$, area $4\pi R^2 = 36\pi$) with $u(0, 0, 0) = e^0\cos 0 + 5 = 6$:
\begin{equation}
\iint_{x^2 + y^2 + z^2 = 9} u(x, y, z)\,dS = 4\pi (3^2)\,u(0, 0, 0) = 36\pi \cdot 6 = 216\pi.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Vector Calculus', 'Divergence Theorem', 'Harmonic Functions'],
    status: 'published',
    createdAt: '2027-01-28T03:00:00.000Z',
    updatedAt: '2027-01-28T03:00:00.000Z',
  },
  {
    id: 'ps-069-lyapunov-energy-sturm-oscillation-ode',
    setCode: 'PS-069',
    title: r`Energy Functionals & Sturm Wronskian Comparison for $y'' + (1 + e^{-x})y = 0$`,
    date: '2027-01-29',
    discipline: 'Advanced Mathematics',
    difficulty: 'Olympiad',
    sourceNote: 'Differential Equations & Qualitative Analysis',
    summary: r`Using a decreasing energy functional to establish uniform global bounds on solutions of $y'' + (1 + e^{-x})y = 0$ and proving via Wronskian comparison that consecutive positive zeros satisfy $\dfrac{\pi}{\sqrt{2}} < x_{k+1} - x_k < \pi$ with asymptotic spacing $\pi$.`,
    bodyTex: r`\section{Qualitative Analysis of Second-Order Oscillatory ODEs}

\begin{problem}[Global Energy Bounds and Asymptotic Zero Spacing]
Let $y(x)$ be the unique solution on $[0, \infty)$ to the initial-value problem
\begin{equation}
y''(x) + \bigl(1 + e^{-x}\bigr)y(x) = 0, \qquad y(0) = 0, \quad y'(0) = 1.
\end{equation}
\begin{enumerate}
\item Consider the energy functional $E(x) = \dfrac{1}{2}y'(x)^2 + \dfrac{1}{2}\bigl(1 + e^{-x}\bigr)y(x)^2$. Prove that $E(x)$ is strictly decreasing on $[0, \infty)$, deduce that $|y(x)| < 1$ and $|y'(x)| \le 1$ for all $x \ge 0$, and show that $\lim_{x \to \infty} E(x)$ exists.
\item Using Wronskian comparison against constant-coefficient sine functions, prove that $y(x)$ has infinitely many positive zeros $0 < x_1 < x_2 < \dots$, and that every consecutive spacing satisfies
\begin{equation}
\dfrac{\pi}{\sqrt{2}} < \dfrac{\pi}{\sqrt{1 + e^{-x_k}}} < x_{k+1} - x_k < \pi, \qquad \lim_{k \to \infty} (x_{k+1} - x_k) = \pi.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Differentiate $E(x)$ and substitute $y'' = -(1 + e^{-x})y$. For part (2), integrate the Wronskian derivative $(w y' - w' y)' = w y'' - w'' y$ on an interval between zeros using comparison functions $u(x) = \sin(x - a)$ and $v(x) = \sin\!\left(\sqrt{1 + e^{-a}}(x - a)\right)$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Differentiating $E(x)$ and using the ODE $y'' + (1 + e^{-x})y = 0$:
\begin{equation}
E'(x) = y'(x)\Bigl(y''(x) + (1 + e^{-x})y(x)\Bigr) - \dfrac{1}{2}e^{-x}y(x)^2 = -\dfrac{1}{2}e^{-x}y(x)^2 \le 0.
\end{equation}
By uniqueness of linear IVPs, $y(x)$ cannot vanish identically on any non-empty interval (otherwise $y \equiv 0$, contradicting $y'(0) = 1$). Hence $E(x_2) - E(x_1) = -\dfrac{1}{2}\int_{x_1}^{x_2} e^{-x}y(x)^2\,dx < 0$ whenever $x_2 > x_1 \ge 0$, proving $E$ is strictly decreasing. Evaluating at $x = 0$ gives $E(0) = \dfrac{1}{2}(1)^2 + 0 = \dfrac{1}{2}$. For all $x \ge 0$,
\begin{equation}
\dfrac{1}{2}(1 + e^{-x})y(x)^2 \le E(x) \le \dfrac{1}{2} \implies |y(x)| \le \dfrac{1}{\sqrt{1 + e^{-x}}} < 1,
\end{equation}
and $\dfrac{1}{2}y'(x)^2 \le E(x) \le \dfrac{1}{2} \implies |y'(x)| \le 1$. Because $E(x)$ is bounded below by $0$ and strictly decreasing, $\lim_{x \to \infty} E(x)$ exists.

\item First, on any interval $[a, a + \pi]$ ($a \ge 0$), suppose for contradiction that $y(x)$ has no zero in $(a, a + \pi)$; replacing $y$ by $-y$ if needed, assume $y(x) > 0$ on $(a, a + \pi)$. Let $u(x) = \sin(x - a)$, so $u'' + u = 0$, $u > 0$ on $(a, a + \pi)$, $u(a) = u(a + \pi) = 0$, $u'(a) = 1$, and $u'(a + \pi) = -1$. Integrating $(u y' - u' y)' = u y'' - u'' y = -e^{-x} u y$:
\begin{equation}
\Bigl[u(x)y'(x) - u'(x)y(x)\Bigr]_a^{a+\pi} = -\int_a^{a+\pi} e^{-x} u(x) y(x)\,dx < 0.
\end{equation}
However, the left-hand side equals $y(a + \pi) + y(a) \ge 0$, a contradiction! Thus $y$ vanishes in every open interval of length $\pi$, yielding infinitely many positive zeros $0 < x_1 < x_2 < \dots$ with $x_{k+1} - x_k < \pi$ (taking $a = x_k$, where $y$ keeps constant sign on $(x_k, x_{k+1})$).

Conversely, let $a = x_k$, $b = x_{k+1}$, assume without loss of generality $y > 0$ on $(a, b)$ (so $y'(a) > 0$ and $y'(b) < 0$), and set $\omega_k = \sqrt{1 + e^{-a}}$ and $v(x) = \sin(\omega_k(x - a))$, solving $v'' + \omega_k^2 v = 0$. Suppose for contradiction that $b - a \le \dfrac{\pi}{\omega_k}$. Then $v(x) > 0$ on $(a, b)$, $v(a) = 0$, and $v(b) \ge 0$. Integrating the Wronskian derivative from $a$ to $b$:
\begin{equation}
\Bigl[v(x)y'(x) - v'(x)y(x)\Bigr]_a^b = \int_a^b (v y'' - v'' y)\,dx = \int_a^b \bigl(e^{-a} - e^{-x}\bigr)v(x)y(x)\,dx > 0.
\end{equation}
Yet at the endpoints $y(a) = y(b) = 0$ and $v(a) = 0$, so the left-hand side equals $v(b)y'(b) \le 0$, a contradiction! Therefore
\begin{equation}
\dfrac{\pi}{\sqrt{2}} < \dfrac{\pi}{\sqrt{1 + e^{-x_k}}} < x_{k+1} - x_k < \pi \qquad \forall k \ge 1.
\end{equation}
Since $x_k > \dfrac{k\pi}{\sqrt{2}} \to \infty$, we have $\dfrac{\pi}{\sqrt{1 + e^{-x_k}}} \to \pi$, and the Squeeze Theorem forces $\lim_{k \to \infty}(x_{k+1} - x_k) = \pi$.
\end{enumerate}
\end{solution}`,
    tags: ['Differential Equations', 'Sturm Comparison', 'Real Analysis'],
    status: 'published',
    createdAt: '2027-01-29T03:00:00.000Z',
    updatedAt: '2027-01-29T03:00:00.000Z',
  },
  {
    id: 'ps-070-calculus-of-variations-catenoid-goldschmidt',
    setCode: 'PS-070',
    title: r`Calculus of Variations: Minimal Surface of Revolution, Catenoid Extinction & Goldschmidt Transition`,
    date: '2027-01-30',
    discipline: 'Advanced Mathematics',
    difficulty: 'Research',
    sourceNote: 'Calculus of Variations · Euler-Lagrange & Soap Films',
    summary: r`Solving the minimal surface-of-revolution variational problem via the Beltrami identity to derive the catenoid $y(x) = c\cosh(x/c)$, locating the exact critical aspect ratio $(a/R)_{\max}$ where smooth catenoid solutions disappear, and comparing catenoid area against the two-disk Goldschmidt solution.`,
    bodyTex: r`\section{Euler-Lagrange Equations & Minimal Surfaces of Revolution}

\begin{problem}[The Catenoid Extremal, Critical Span & Goldschmidt Discontinuity]
A soap film spans two coaxial circular rings of radius $R > 0$ placed at $x = -a$ and $x = +a$ ($a > 0$). Its surface area is given by the variational functional
\begin{equation}
A[y] = 2\pi \int_{-a}^{a} y(x)\sqrt{1 + y'(x)^2}\,dx, \qquad y(-a) = y(a) = R, \quad y(x) > 0.
\end{equation}
\begin{enumerate}
\item Using the Beltrami identity $L - y'\dfrac{\partial L}{\partial y'} = c$ for $L(y, y') = y\sqrt{1 + y'^2}$, show that every smooth extremal is a symmetric catenary $y(x) = c\cosh\!\left(\dfrac{x}{c}\right)$ with $c > 0$.
\item Setting $u = \dfrac{a}{c} > 0$, show that the boundary condition becomes $\dfrac{R}{a} = \dfrac{\cosh u}{u}$. Prove that smooth catenoid extremals exist if and only if $\dfrac{a}{R} \le \dfrac{1}{\sinh u_*}$ where $u_* \approx 1.1997$ is the unique positive root of $u\tanh u = 1$.
\item Express the catenoid area $A_{\mathrm{cat}}$ in terms of $R$ and $u$, and show that when $u = u_*$, the catenoid already has strictly larger area than the discontinuous two-disk Goldschmidt solution $A_{\mathrm{disks}} = 2\pi R^2$.
\end{enumerate}
\end{problem}

\begin{hint}
Since $L(y, y')$ has no explicit $x$-dependence, the Euler-Lagrange equation reduces immediately to $\dfrac{y}{\sqrt{1+y'^2}} = c$. For part (3), simplify $A_{\mathrm{cat}} / (2\pi R^2) = \dfrac{u}{\cosh^2 u} + \tanh u$ and substitute $u_*\tanh u_* = 1$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Because $L(y, y') = y\sqrt{1 + y'^2}$ does not depend explicitly on $x$, the Euler-Lagrange equation admits the Beltrami first integral:
\begin{equation}
L - y'\dfrac{\partial L}{\partial y'} = y\sqrt{1 + y'^2} - \dfrac{y\,y'^2}{\sqrt{1 + y'^2}} = \dfrac{y}{\sqrt{1 + y'^2}} = c,
\end{equation}
where $c > 0$ (since $y > 0$). Squaring and solving for $y'$ gives
\begin{equation}
\dfrac{dy}{dx} = \pm \sqrt{\dfrac{y^2}{c^2} - 1} \implies \int \dfrac{dy}{\sqrt{y^2 - c^2}} = \pm \dfrac{x - x_0}{c} \implies y(x) = c\cosh\!\left(\dfrac{x - x_0}{c}\right).
\end{equation}
The symmetric boundary condition $y(-a) = y(a) = R$ requires $\cosh\!\left(\dfrac{a - x_0}{c}\right) = \cosh\!\left(\dfrac{-a - x_0}{c}\right)$, forcing $|a - x_0| = |a + x_0|$ and hence $x_0 = 0$ (since $a > 0$). Thus $y(x) = c\cosh\!\left(\dfrac{x}{c}\right)$.

\item Imposing $y(a) = R$ and setting $u = \dfrac{a}{c} > 0$ (so $c = \dfrac{a}{u}$) gives
\begin{equation}
R = \dfrac{a}{u}\cosh u \iff \dfrac{R}{a} = \dfrac{\cosh u}{u} =: g(u).
\end{equation}
Note that $\lim_{u \to 0^+} g(u) = +\infty$ and $\lim_{u \to \infty} g(u) = +\infty$. Differentiating $g(u)$:
\begin{equation}
g'(u) = \dfrac{u\sinh u - \cosh u}{u^2} = \dfrac{\cosh u\,(u\tanh u - 1)}{u^2}.
\end{equation}
Since $h(u) = u\tanh u$ is strictly increasing on $(0, \infty)$ with $h(0) = 0$ and $\lim_{u \to \infty} h(u) = \infty$, there is a unique critical point $u_* > 0$ satisfying $u_*\tanh u_* = 1$ (numerically $u_* \approx 1.1997$), where $g$ attains its strict global minimum:
\begin{equation}
g(u_*) = \dfrac{\cosh u_*}{u_*} = \sinh u_* \approx 1.5089.
\end{equation}
Consequently, $g(u) = \dfrac{R}{a}$ has solutions (two for strict inequality, one at equality) if and only if
\begin{equation}
\dfrac{R}{a} \ge \sinh u_* \iff \dfrac{a}{R} \le \dfrac{1}{\sinh u_*} \approx 0.6627.
\end{equation}

\item Using $\sqrt{1 + y'(x)^2} = \cosh(x/c)$ and $\cosh^2 t = \dfrac{1 + \cosh(2t)}{2}$, the catenoid area is
\begin{align}
A_{\mathrm{cat}} &= 2\pi c \int_{-a}^{a} \cosh^2\!\left(\dfrac{x}{c}\right)dx = \pi c\left[x + \dfrac{c}{2}\sinh\!\left(\dfrac{2x}{c}\right)\right]_{-a}^{a} \\
&= 2\pi c^2\bigl(u + \sinh u\cosh u\bigr).
\end{align}
Substituting $c = \dfrac{R}{\cosh u}$ yields
\begin{equation}
\dfrac{A_{\mathrm{cat}}}{A_{\mathrm{disks}}} = \dfrac{A_{\mathrm{cat}}}{2\pi R^2} = \dfrac{u}{\cosh^2 u} + \tanh u.
\end{equation}
At the critical point $u = u_*$ where $u_*\tanh u_* = 1$, using $\dfrac{1}{\cosh^2 u_*} = 1 - \tanh^2 u_*$ gives
\begin{equation}
\dfrac{A_{\mathrm{cat}}(u_*)}{2\pi R^2} = u_*(1 - \tanh^2 u_*) + \tanh u_* = u_* - (u_*\tanh u_*)\tanh u_* + \tanh u_* = u_* \approx 1.1997 > 1.
\end{equation}
Thus before the catenoid disappears at $a/R \approx 0.6627$, the two-disk Goldschmidt configuration already becomes the lower-area global minimizer (crossing over at $u_G \approx 0.6392$, $a/R \approx 0.5277$).
\end{enumerate}
\end{solution}`,
    tags: ['Calculus of Variations', 'Euler-Lagrange', 'Minimal Surfaces'],
    status: 'published',
    createdAt: '2027-01-30T03:00:00.000Z',
    updatedAt: '2027-01-30T03:00:00.000Z',
  },
  {
    id: 'ps-071-robertson-schrodinger-coherent-states',
    setCode: 'PS-071',
    title: r`Robertson-Schrödinger Uncertainty Relation & Harmonic Oscillator Coherent States`,
    date: '2027-01-31',
    discipline: 'Advanced Physics',
    difficulty: 'Intermediate',
    sourceNote: 'Quantum Mechanics · Hilbert Space & Coherent States',
    summary: r`Deriving the strengthened Robertson-Schrödinger uncertainty inequality from Cauchy-Schwarz and symmetric/antisymmetric operator decomposition, proving that harmonic oscillator coherent states $\hat{a}|\alpha\rangle = \alpha|\alpha\rangle$ saturate $\Delta x\,\Delta p = \hbar/2$ with zero covariance, and tracking their classical-like time evolution.`,
    bodyTex: r`\section{Uncertainty Principles & Minimum-Uncertainty Wavepackets}

\begin{problem}[Robertson-Schrödinger Inequality & Coherent State Dynamics]
Let $\hat{A}$ and $\hat{B}$ be Hermitian operators on a Hilbert space $\mathcal{H}$, and for any normalized state $|\psi\rangle \in \mathcal{H}$ define the fluctuation operators $\Delta\hat{A} = \hat{A} - \langle\hat{A}\rangle\hat{I}$ and $\Delta\hat{B} = \hat{B} - \langle\hat{B}\rangle\hat{I}$, with variances $(\Delta A)^2 = \langle(\Delta\hat{A})^2\rangle$ and $(\Delta B)^2 = \langle(\Delta\hat{B})^2\rangle$.
\begin{enumerate}
\item Prove the Robertson-Schrödinger uncertainty relation
\begin{equation}
(\Delta A)^2(\Delta B)^2 \ge \left(\dfrac{1}{2}\bigl\langle\{\Delta\hat{A}, \Delta\hat{B}\}\bigr\rangle\right)^2 + \left(\dfrac{1}{2i}\bigl\langle[\hat{A}, \hat{B}]\bigr\rangle\right)^2,
\end{equation}
where $\{\hat{X}, \hat{Y}\} = \hat{X}\hat{Y} + \hat{Y}\hat{X}$ is the anticommutator.
\item For a 1D quantum harmonic oscillator $\hat{H} = \hbar\omega\bigl(\hat{a}^\dagger\hat{a} + \tfrac{1}{2}\bigr)$ with $\hat{a} = \sqrt{\dfrac{m\omega}{2\hbar}}\,\hat{x} + \dfrac{i}{\sqrt{2m\hbar\omega}}\,\hat{p}$, let $|\alpha\rangle$ be a normalized coherent state satisfying $\hat{a}|\alpha\rangle = \alpha|\alpha\rangle$ ($\alpha \in \mathbb{C}$). Compute $\langle\hat{x}\rangle$, $\langle\hat{p}\rangle$, $(\Delta x)^2$, $(\Delta p)^2$, and the covariance $\tfrac{1}{2}\langle\{\Delta\hat{x},\Delta\hat{p}\}\rangle$, showing that $|\alpha\rangle$ saturates the Heisenberg bound $\Delta x\,\Delta p = \hbar/2$ with vanishing covariance.
\item Using the Fock expansion $|\alpha\rangle = e^{-|\alpha|^2/2}\sum_{n=0}^{\infty}\dfrac{\alpha^n}{\sqrt{n!}}|n\rangle$, find the time-evolved state $|\alpha(t)\rangle = e^{-i\hat{H}t/\hbar}|\alpha\rangle$ and show that $\langle\hat{x}\rangle(t)$ and $\langle\hat{p}\rangle(t)$ follow classical harmonic trajectories while maintaining minimum uncertainty at all times.
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), apply the Cauchy-Schwarz inequality to $|u\rangle = \Delta\hat{A}|\psi\rangle$ and $|v\rangle = \Delta\hat{B}|\psi\rangle$, then decompose $\Delta\hat{A}\Delta\hat{B}$ into a Hermitian part $\tfrac{1}{2}\{\Delta\hat{A},\Delta\hat{B}\}$ and an anti-Hermitian part $\tfrac{1}{2}[\Delta\hat{A},\Delta\hat{B}]$. For part (2), invert the definition of $\hat{a}$ and $\hat{a}^\dagger$ to write $\hat{x}$ and $\hat{p}$ in normal-ordered form using $[\hat{a}, \hat{a}^\dagger] = 1$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Set $|u\rangle = \Delta\hat{A}|\psi\rangle$ and $|v\rangle = \Delta\hat{B}|\psi\rangle$. Because $\Delta\hat{A}$ and $\Delta\hat{B}$ are Hermitian, we have $\langle u|u\rangle = (\Delta A)^2$, $\langle v|v\rangle = (\Delta B)^2$, and $\langle u|v\rangle = \langle\psi|\Delta\hat{A}\Delta\hat{B}|\psi\rangle$. The Cauchy-Schwarz inequality $\langle u|u\rangle\langle v|v\rangle \ge |\langle u|v\rangle|^2$ gives
\begin{equation}
(\Delta A)^2(\Delta B)^2 \ge \bigl|\langle\Delta\hat{A}\Delta\hat{B}\rangle\bigr|^2.
\end{equation}
Now decompose the product into symmetric and antisymmetric parts:
\begin{equation}
\Delta\hat{A}\Delta\hat{B} = \dfrac{1}{2}\{\Delta\hat{A},\Delta\hat{B}\} + \dfrac{1}{2}[\Delta\hat{A},\Delta\hat{B}] = \dfrac{1}{2}\{\Delta\hat{A},\Delta\hat{B}\} + \dfrac{i}{2}\left(\dfrac{1}{i}[\hat{A},\hat{B}]\right),
\end{equation}
where we used $[\Delta\hat{A},\Delta\hat{B}] = [\hat{A},\hat{B}]$. Both $\hat{S} = \tfrac{1}{2}\{\Delta\hat{A},\Delta\hat{B}\}$ and $\hat{C} = \tfrac{1}{2i}[\hat{A},\hat{B}]$ are Hermitian, so their expectation values $\langle\hat{S}\rangle$ and $\langle\hat{C}\rangle$ are real numbers. Therefore,
\begin{equation}
\bigl|\langle\Delta\hat{A}\Delta\hat{B}\rangle\bigr|^2 = \bigl|\langle\hat{S}\rangle + i\langle\hat{C}\rangle\bigr|^2 = \langle\hat{S}\rangle^2 + \langle\hat{C}\rangle^2 = \left(\dfrac{1}{2}\bigl\langle\{\Delta\hat{A}, \Delta\hat{B}\}\bigr\rangle\right)^2 + \left(\dfrac{1}{2i}\bigl\langle[\hat{A}, \hat{B}]\bigr\rangle\right)^2.
\end{equation}
\item Let $x_0 = \sqrt{\dfrac{\hbar}{2m\omega}}$. Inverting $\hat{a}$ and $\hat{a}^\dagger$ yields
\begin{equation}
\hat{x} = x_0(\hat{a} + \hat{a}^\dagger), \qquad \hat{p} = \dfrac{\hbar}{2ix_0}(\hat{a} - \hat{a}^\dagger).
\end{equation}
Since $\hat{a}|\alpha\rangle = \alpha|\alpha\rangle$ and $\langle\alpha|\hat{a}^\dagger = \alpha^*\langle\alpha|$, the expectation values are
\begin{equation}
\langle\hat{x}\rangle = x_0(\alpha + \alpha^*) = 2x_0\operatorname{Re}\alpha, \qquad \langle\hat{p}\rangle = \dfrac{\hbar}{2ix_0}(\alpha - \alpha^*) = \dfrac{\hbar}{x_0}\operatorname{Im}\alpha.
\end{equation}
Using $\hat{a}\hat{a}^\dagger = \hat{a}^\dagger\hat{a} + 1$ to normal-order the squares:
\begin{align}
\langle\hat{x}^2\rangle &= x_0^2\bigl\langle\hat{a}^2 + (\hat{a}^\dagger)^2 + 2\hat{a}^\dagger\hat{a} + 1\bigr\rangle = x_0^2\bigl(\alpha^2 + (\alpha^*)^2 + 2|\alpha|^2 + 1\bigr) = \langle\hat{x}\rangle^2 + x_0^2, \\
\langle\hat{p}^2\rangle &= -\dfrac{\hbar^2}{4x_0^2}\bigl\langle\hat{a}^2 + (\hat{a}^\dagger)^2 - 2\hat{a}^\dagger\hat{a} - 1\bigr\rangle = \langle\hat{p}\rangle^2 + \dfrac{\hbar^2}{4x_0^2}.
\end{align}
Hence
\begin{equation}
(\Delta x)^2 = x_0^2 = \dfrac{\hbar}{2m\omega}, \qquad (\Delta p)^2 = \dfrac{\hbar^2}{4x_0^2} = \dfrac{m\hbar\omega}{2} \implies \Delta x\,\Delta p = \dfrac{\hbar}{2}.
\end{equation}
For the covariance term, note that $\{\hat{a}+\hat{a}^\dagger, \hat{a}-\hat{a}^\dagger\} = 2\bigl(\hat{a}^2 - (\hat{a}^\dagger)^2\bigr)$, so
\begin{equation}
\dfrac{1}{2}\langle\{\hat{x},\hat{p}\}\rangle = \dfrac{\hbar}{2i}\bigl\langle\hat{a}^2 - (\hat{a}^\dagger)^2\bigr\rangle = \dfrac{\hbar}{2i}\bigl(\alpha^2 - (\alpha^*)^2\bigr) = \bigl(x_0(\alpha+\alpha^*)\bigr)\!\left(\dfrac{\hbar}{2ix_0}(\alpha-\alpha^*)\right) = \langle\hat{x}\rangle\langle\hat{p}\rangle.
\end{equation}
Consequently, $\tfrac{1}{2}\langle\{\Delta\hat{x},\Delta\hat{p}\}\rangle = \tfrac{1}{2}\langle\{\hat{x},\hat{p}\}\rangle - \langle\hat{x}\rangle\langle\hat{p}\rangle = 0$, confirming exact saturation of both the Heisenberg and Robertson-Schrödinger bounds.
\item Applying $e^{-i\hat{H}t/\hbar}|n\rangle = e^{-i\omega(n+1/2)t}|n\rangle$ term by term gives
\begin{equation}
|\alpha(t)\rangle = e^{-i\omega t/2}\,e^{-|\alpha|^2/2}\sum_{n=0}^{\infty}\dfrac{\bigl(\alpha e^{-i\omega t}\bigr)^n}{\sqrt{n!}}|n\rangle = e^{-i\omega t/2}\,\bigl|\alpha e^{-i\omega t}\bigr\rangle.
\end{equation}
Up to a global phase $e^{-i\omega t/2}$, the state remains a coherent state with complex parameter $\alpha(t) = \alpha e^{-i\omega t} = |\alpha|e^{i(\varphi - \omega t)}$ (writing $\alpha = |\alpha|e^{i\varphi}$). Thus $(\Delta x)(t)(\Delta p)(t) = \hbar/2$ for all $t$, while the mean position and momentum evolve classically:
\begin{equation}
\langle\hat{x}\rangle(t) = 2x_0|\alpha|\cos(\omega t - \varphi), \qquad \langle\hat{p}\rangle(t) = -2m\omega x_0|\alpha|\sin(\omega t - \varphi) = m\dfrac{d}{dt}\langle\hat{x}\rangle(t).
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Uncertainty Principle', 'Coherent States'],
    status: 'published',
    createdAt: '2027-01-31T03:00:00.000Z',
    updatedAt: '2027-01-31T03:00:00.000Z',
  },
  {
    id: 'ps-072-double-delta-transfer-matrix-tunneling',
    setCode: 'PS-072',
    title: r`Double Dirac-Delta Barrier, Transfer Matrices & Fabry-Pérot Resonant Tunneling`,
    date: '2027-02-01',
    discipline: 'Advanced Physics',
    difficulty: 'Intermediate',
    sourceNote: 'Quantum Mechanics · 1D Scattering & Resonant Tunneling',
    summary: r`Constructing the unimodular $2\times 2$ transfer matrix across a repulsive Dirac-delta spike, multiplying transfer matrices to obtain the exact double-barrier transmission probability $T_2(k,a)$, and deriving the Fabry-Pérot resonant tunneling condition $\cot(ka) = -\beta$ where $T_2 = 1$.`,
    bodyTex: r`\section{Transfer Matrices & Quantum Resonant Tunneling}

\begin{problem}[Double Delta-Function Potential & Unit Transmission Resonances]
A particle of mass $m$ and positive energy $E = \dfrac{\hbar^2 k^2}{2m}$ ($k > 0$) scatters from a repulsive double Dirac-delta barrier
\begin{equation}
V(x) = \lambda\bigl[\delta(x) + \delta(x - a)\bigr], \qquad \lambda > 0,\quad a > 0.
\end{equation}
Define the dimensionless barrier strength $\beta = \dfrac{m\lambda}{\hbar^2 k} > 0$. Write the stationary wavefunction as
\begin{equation}
\psi(x) = \begin{cases}
A e^{ikx} + B e^{-ikx}, & x < 0, \\
C e^{ikx} + D e^{-ikx}, & 0 < x < a, \\
F e^{ik(x-a)} + G e^{-ik(x-a)}, & x > a.
\end{cases}
\end{equation}
\begin{enumerate}
\item From the continuity of $\psi$ and the derivative jump condition at $x = 0$, find the $2\times 2$ transfer matrix $M_\delta$ relating $\begin{pmatrix} C \\ D \end{pmatrix} = M_\delta \begin{pmatrix} A \\ B \end{pmatrix}$, verify that $\det M_\delta = 1$, and deduce the single-barrier transmission probability $T_1 = \dfrac{1}{1+\beta^2}$.
\item Compute the total transfer matrix $M = M_\delta P(a) M_\delta$ relating $\begin{pmatrix} F \\ G \end{pmatrix} = M \begin{pmatrix} A \\ B \end{pmatrix}$, where $P(a) = \operatorname{diag}(e^{ika}, e^{-ika})$, and show that the double-barrier transmission probability for a wave incident from the left ($G = 0$) is
\begin{equation}
T_2(k, a) = \dfrac{1}{1 + 4\beta^2\bigl(\cos(ka) + \beta\sin(ka)\bigr)^2}.
\end{equation}
\item Determine the exact resonance condition for perfect transmission $T_2(k, a) = 1$, and explain physically what happens to the resonance wavevectors in the strong-barrier limit $\beta \gg 1$.
\end{enumerate}
\end{problem}

\begin{hint}
Integrate the time-independent Schrödinger equation across $[-\epsilon, +\epsilon]$ to obtain $\psi'(0^+) - \psi'(0^-) = \tfrac{2m\lambda}{\hbar^2}\psi(0) = 2k\beta\psi(0)$. Once you find $M = M_\delta P(a) M_\delta$, use $\det M = 1$ with $G = 0$ to see immediately that $F/A = 1/M_{22}$, so $T_2 = |M_{22}|^{-2}$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Integrating $-\dfrac{\hbar^2}{2m}\psi''(x) + \lambda\delta(x)\psi(x) = E\psi(x)$ over $[-\epsilon, \epsilon]$ and taking $\epsilon \to 0^+$ yields the matching conditions at $x = 0$:
\begin{equation}
\psi(0^+) = \psi(0^-), \qquad \psi'(0^+) - \psi'(0^-) = \dfrac{2m\lambda}{\hbar^2}\psi(0) = 2k\beta\,\psi(0).
\end{equation}
Substituting $\psi_I(0) = A + B$ and $\psi_{II}(0) = C + D$ gives
\begin{equation}
C + D = A + B, \qquad ik(C - D) - ik(A - B) = 2k\beta(A + B) \implies C - D = (A - B) - 2i\beta(A + B).
\end{equation}
Adding and subtracting these two equations yields
\begin{equation}
C = (1 - i\beta)A - i\beta B, \qquad D = i\beta A + (1 + i\beta)B,
\end{equation}
so the single-delta transfer matrix is
\begin{equation}
M_\delta = \begin{pmatrix} 1 - i\beta & -i\beta \\ i\beta & 1 + i\beta \end{pmatrix}.
\end{equation}
Its determinant is $\det M_\delta = (1 - i\beta)(1 + i\beta) - (-i\beta)(i\beta) = (1 + \beta^2) - \beta^2 = 1$. For a single barrier with a wave incident from the left ($D = 0$), we have $0 = i\beta A + (1 + i\beta)B$, so $B = -\dfrac{i\beta}{1+i\beta}A$ and
\begin{equation}
\dfrac{C}{A} = \dfrac{\det M_\delta}{1 + i\beta} = \dfrac{1}{1 + i\beta} \implies T_1 = \left|\dfrac{C}{A}\right|^2 = \dfrac{1}{1 + \beta^2}.
\end{equation}
\item At $x = a^-$, the wavefunction amplitudes are $C e^{ika}$ and $D e^{-ika}$, so matching across the second delta barrier gives $\begin{pmatrix} F \\ G \end{pmatrix} = M_\delta P(a)\begin{pmatrix} C \\ D \end{pmatrix} = M\begin{pmatrix} A \\ B \end{pmatrix}$ with $M = M_\delta P(a) M_\delta$ and $\det M = (\det M_\delta)^2 \det P(a) = 1$. Computing the product explicitly:
\begin{equation}
P(a)M_\delta = \begin{pmatrix} e^{ika}(1 - i\beta) & -i\beta e^{ika} \\ i\beta e^{-ika} & e^{-ika}(1 + i\beta) \end{pmatrix},
\end{equation}
from which the bottom-right entry $M_{22}$ is
\begin{equation}
M_{22} = (i\beta)(-i\beta e^{ika}) + (1 + i\beta)^2 e^{-ika} = \beta^2 e^{ika} + (1 - \beta^2 + 2i\beta)e^{-ika}.
\end{equation}
Separating $M_{22}$ into real and imaginary parts using $e^{\pm ika} = \cos(ka) \pm i\sin(ka)$:
\begin{align}
\operatorname{Re} M_{22} &= \beta^2\cos(ka) + (1 - \beta^2)\cos(ka) + 2\beta\sin(ka) = \cos(ka) + 2\beta\sin(ka), \\
\operatorname{Im} M_{22} &= \beta^2\sin(ka) + 2\beta\cos(ka) - (1 - \beta^2)\sin(ka) = 2\beta\cos(ka) + (2\beta^2 - 1)\sin(ka).
\end{align}
Squaring and summing:
\begin{align}
|M_{22}|^2 &= \bigl(\cos(ka) + 2\beta\sin(ka)\bigr)^2 + \bigl(2\beta\cos(ka) + (2\beta^2 - 1)\sin(ka)\bigr)^2 \\
&= (1 + 4\beta^2)\cos^2(ka) + 8\beta^3\sin(ka)\cos(ka) + (1 + 4\beta^4)\sin^2(ka) \\
&= 1 + 4\beta^2\bigl(\cos(ka) + \beta\sin(ka)\bigr)^2.
\end{align}
With no wave incident from the right ($G = 0$), we have $B = -(M_{21}/M_{22})A$, and therefore $F = \dfrac{M_{11}M_{22} - M_{12}M_{21}}{M_{22}}A = \dfrac{\det M}{M_{22}}A = \dfrac{A}{M_{22}}$, yielding
\begin{equation}
T_2(k, a) = \left|\dfrac{F}{A}\right|^2 = \dfrac{1}{|M_{22}|^2} = \dfrac{1}{1 + 4\beta^2\bigl(\cos(ka) + \beta\sin(ka)\bigr)^2}.
\end{equation}
\item Unit transmission $T_2(k, a) = 1$ occurs precisely when $\cos(ka) + \beta\sin(ka) = 0$, i.e.,
\begin{equation}
\cot(ka) = -\beta = -\dfrac{m\lambda}{\hbar^2 k}.
\end{equation}
Because $\beta > 0$, there is exactly one resonant wavevector $k_n$ in each interval $\bigl((n - \tfrac{1}{2})\pi/a, n\pi/a\bigr)$ for $n = 1, 2, 3, \dots$. In the strong-barrier limit $\beta \gg 1$, we have $\tan(k_n a) = -1/\beta \to 0^-$, so $k_n a \to n\pi$: the resonant tunneling energies converge to the discrete bound-state energies $E_n = \dfrac{n^2\pi^2\hbar^2}{2ma^2}$ of an infinite square well of width $a$. Physically, destructive interference between waves reflected at $x = 0$ and waves multiply reflected inside the quantum cavity $[0, a]$ cancels the total reflection completely.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Transfer Matrix', 'Resonant Tunneling'],
    status: 'published',
    createdAt: '2027-02-01T03:00:00.000Z',
    updatedAt: '2027-02-01T03:00:00.000Z',
  },
  {
    id: 'ps-073-spin-half-rabi-oscillations-resonance',
    setCode: 'PS-073',
    title: r`Spin-1/2 Magnetic Resonance, Rotating-Frame Transformation & Exact Rabi Oscillations`,
    date: '2027-02-02',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Two-Level Systems & NMR',
    summary: r`Eliminating the explicit time dependence of a spin-1/2 particle in a static longitudinal plus rotating transverse magnetic field via a unitary rotating-frame transformation, deriving the exact Rabi transition formula $P_{\uparrow\to\downarrow}(t)$, and computing the resonant $\pi$-pulse duration.`,
    bodyTex: r`\section{Driven Two-Level Systems & Rabi Dynamics}

\begin{problem}[Exact Solution of Spin-1/2 Magnetic Resonance]
A spin-$1/2$ particle with magnetic moment $\hat{\boldsymbol{\mu}} = \gamma\hat{\mathbf{S}} = \dfrac{\gamma\hbar}{2}\boldsymbol{\sigma}$ is placed in a static magnetic field along $\hat{\mathbf{z}}$ plus a circularly polarized transverse driving field rotating at angular frequency $\omega > 0$:
\begin{equation}
\mathbf{B}(t) = B_0\hat{\mathbf{z}} + B_1\bigl(\cos(\omega t)\,\hat{\mathbf{x}} + \sin(\omega t)\,\hat{\mathbf{y}}\bigr).
\end{equation}
Setting $\omega_0 = -\gamma B_0$ and $\omega_1 = -\gamma B_1$, the Hamiltonian is
\begin{equation}
\hat{H}(t) = -\hat{\boldsymbol{\mu}}\cdot\mathbf{B}(t) = \dfrac{\hbar}{2}\Bigl[\omega_0\sigma_z + \omega_1\bigl(\cos(\omega t)\,\sigma_x + \sin(\omega t)\,\sigma_y\bigr)\Bigr].
\end{equation}
At $t = 0$, the spin is prepared in the eigenstate $|\psi(0)\rangle = |\uparrow_z\rangle$ with $\sigma_z|\uparrow_z\rangle = +|\uparrow_z\rangle$.
\begin{enumerate}
\item Verify the Pauli rotation identity $e^{-i\omega t\sigma_z/2}\sigma_x e^{i\omega t\sigma_z/2} = \cos(\omega t)\,\sigma_x + \sin(\omega t)\,\sigma_y$.
\item Define the rotating-frame state $|\tilde{\psi}(t)\rangle = e^{i\omega t\sigma_z/2}|\psi(t)\rangle$. Show that $|\tilde{\psi}(t)\rangle$ obeys a Schrödinger equation with the time-independent effective Hamiltonian
\begin{equation}
\tilde{H} = \dfrac{\hbar}{2}\bigl[(\omega_0 - \omega)\sigma_z + \omega_1\sigma_x\bigr].
\end{equation}
\item Solve for $|\psi(t)\rangle$ exactly and prove Rabi's formula for the spin-flip probability:
\begin{equation}
P_{\uparrow\to\downarrow}(t) = \bigl|\langle\downarrow_z|\psi(t)\rangle\bigr|^2 = \dfrac{\omega_1^2}{(\omega_0 - \omega)^2 + \omega_1^2}\sin^2\!\left(\dfrac{\Omega_R t}{2}\right), \qquad \Omega_R = \sqrt{(\omega_0 - \omega)^2 + \omega_1^2}.
\end{equation}
Find the minimum pulse duration $t_\pi$ needed to invert the spin completely at resonance ($\omega = \omega_0$), and find the maximum spin-flip probability when detuned by $|\omega - \omega_0| = |\omega_1|$.
\end{enumerate}
\end{problem}

\begin{hint}
Because $\sigma_z$ anticommutes with $\sigma_x$, we have $e^{-i\theta\sigma_z/2}\sigma_x = \sigma_x e^{+i\theta\sigma_z/2}$. In the rotating frame, remember to include the extra term $i\hbar\dot{\hat{U}}\hat{U}^\dagger$ when differentiating $|\tilde{\psi}(t)\rangle = \hat{U}(t)|\psi(t)\rangle$, and expand $e^{-i(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})\phi} = \cos\phi\,\hat{I} - i\sin\phi\,(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Since $\sigma_z^2 = I$, we have $e^{\pm i\theta\sigma_z/2} = \cos(\theta/2)\,I \pm i\sin(\theta/2)\,\sigma_z$. Moreover, $\sigma_z\sigma_x = -\sigma_x\sigma_z$ implies $e^{-i\theta\sigma_z/2}\sigma_x = \sigma_x e^{i\theta\sigma_z/2}$, so
\begin{align}
e^{-i\omega t\sigma_z/2}\sigma_x e^{i\omega t\sigma_z/2} &= \sigma_x e^{i\omega t\sigma_z} = \sigma_x\bigl(\cos(\omega t)\,I + i\sin(\omega t)\,\sigma_z\bigr) \\
&= \cos(\omega t)\,\sigma_x + i\sin(\omega t)(-i\sigma_y) = \cos(\omega t)\,\sigma_x + \sin(\omega t)\,\sigma_y,
\end{align}
where we used $\sigma_x\sigma_z = -i\sigma_y$.
\item Let $\hat{U}(t) = e^{i\omega t\sigma_z/2}$. Differentiating $|\tilde{\psi}(t)\rangle = \hat{U}(t)|\psi(t)\rangle$ and using $i\hbar\partial_t|\psi\rangle = \hat{H}(t)|\psi\rangle$:
\begin{equation}
i\hbar\dfrac{d}{dt}|\tilde{\psi}(t)\rangle = \Bigl(i\hbar\dot{\hat{U}}(t)\hat{U}^\dagger(t) + \hat{U}(t)\hat{H}(t)\hat{U}^\dagger(t)\Bigr)|\tilde{\psi}(t)\rangle.
\end{equation}
We compute $i\hbar\dot{\hat{U}}\hat{U}^\dagger = i\hbar\left(\dfrac{i\omega}{2}\sigma_z\right) = -\dfrac{\hbar\omega}{2}\sigma_z$. Meanwhile, from part (1), $\hat{U}(t)\bigl(\cos(\omega t)\sigma_x + \sin(\omega t)\sigma_y\bigr)\hat{U}^\dagger(t) = \sigma_x$, while $\hat{U}(t)\sigma_z\hat{U}^\dagger(t) = \sigma_z$. Combining both pieces gives the time-independent effective Hamiltonian
\begin{equation}
\tilde{H} = \dfrac{\hbar}{2}\bigl[(\omega_0 - \omega)\sigma_z + \omega_1\sigma_x\bigr].
\end{equation}
\item Denote the detuning by $\Delta = \omega_0 - \omega$ and the generalized Rabi frequency by $\Omega_R = \sqrt{\Delta^2 + \omega_1^2}$. Writing the unit vector $\hat{\mathbf{n}} = \left(\dfrac{\omega_1}{\Omega_R}, 0, \dfrac{\Delta}{\Omega_R}\right)$, we have $\tilde{H} = \dfrac{\hbar\Omega_R}{2}(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})$ with $(\hat{\mathbf{n}}\cdot\boldsymbol{\sigma})^2 = I$. Since $|\tilde{\psi}(0)\rangle = |\psi(0)\rangle = |\uparrow_z\rangle$, the exact rotating-frame solution is
\begin{align}
|\tilde{\psi}(t)\rangle &= e^{-i\tilde{H}t/\hbar}|\uparrow_z\rangle = \left[\cos\!\left(\dfrac{\Omega_R t}{2}\right)I - i\sin\!\left(\dfrac{\Omega_R t}{2}\right)\dfrac{\Delta\sigma_z + \omega_1\sigma_x}{\Omega_R}\right]|\uparrow_z\rangle \\
&= \left[\cos\!\left(\dfrac{\Omega_R t}{2}\right) - i\dfrac{\Delta}{\Omega_R}\sin\!\left(\dfrac{\Omega_R t}{2}\right)\right]|\uparrow_z\rangle - i\dfrac{\omega_1}{\Omega_R}\sin\!\left(\dfrac{\Omega_R t}{2}\right)|\downarrow_z\rangle.
\end{align}
Transforming back to the laboratory frame, $|\psi(t)\rangle = e^{-i\omega t\sigma_z/2}|\tilde{\psi}(t)\rangle$, multiplies $|\uparrow_z\rangle$ by $e^{-i\omega t/2}$ and $|\downarrow_z\rangle$ by $e^{+i\omega t/2}$. Taking the inner product with $\langle\downarrow_z|$ yields
\begin{equation}
\langle\downarrow_z|\psi(t)\rangle = -i e^{i\omega t/2}\dfrac{\omega_1}{\Omega_R}\sin\!\left(\dfrac{\Omega_R t}{2}\right) \implies P_{\uparrow\to\downarrow}(t) = \dfrac{\omega_1^2}{(\omega_0 - \omega)^2 + \omega_1^2}\sin^2\!\left(\dfrac{\Omega_R t}{2}\right).
\end{equation}
At exact resonance ($\omega = \omega_0$, $\Delta = 0$), $\Omega_R = |\omega_1|$ and $P_{\uparrow\to\downarrow}(t) = \sin^2(|\omega_1|t/2)$, so complete inversion ($P_{\uparrow\to\downarrow} = 1$) first occurs at the $\pi$-pulse time
\begin{equation}
t_\pi = \dfrac{\pi}{|\omega_1|}.
\end{equation}
When the detuning equals $|\omega - \omega_0| = |\omega_1|$, the Lorentzian peak amplitude drops to
\begin{equation}
P_{\max} = \dfrac{\omega_1^2}{\omega_1^2 + \omega_1^2} = \dfrac{1}{2}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Spin-1/2', 'Rabi Oscillations'],
    status: 'published',
    createdAt: '2027-02-02T03:00:00.000Z',
    updatedAt: '2027-02-02T03:00:00.000Z',
  },
  {
    id: 'ps-074-clebsch-gordan-spin-orbit-hydrogen',
    setCode: 'PS-074',
    title: r`Angular Momentum Coupling, Clebsch-Gordan States & Hydrogen $2p$ Spin-Orbit Splitting`,
    date: '2027-02-03',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Angular Momentum & Fine Structure',
    summary: r`Constructing the coupled $|j, m_j\rangle$ eigenstates of a $p$-orbital electron ($l=1, s=1/2$) via ladder operators, verifying the vanishing trace of $\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}$ across the $2p$ manifold, and computing the exact hydrogen $2p_{3/2}$ to $2p_{1/2}$ spin-orbit energy splitting.`,
    bodyTex: r`\section{Addition of Angular Momentum & Spin-Orbit Coupling}

\begin{problem}[Clebsch-Gordan Construction & the Hydrogen $2p$ Doublet]
Consider an electron in the $2p$ manifold ($n = 2, l = 1, s = 1/2$) of a hydrogen atom, with total angular momentum $\hat{\mathbf{J}} = \hat{\mathbf{L}} + \hat{\mathbf{S}}$. Denote uncoupled product eigenstates by $|m_l, m_s\rangle$ where $m_l \in \{1, 0, -1\}$ and $m_s \in \{+\tfrac{1}{2}, -\tfrac{1}{2}\}$.
\begin{enumerate}
\item Starting from the stretched state $|j = \tfrac{3}{2}, m_j = \tfrac{3}{2}\rangle = |1, \tfrac{1}{2}\rangle$, apply the lowering operator $\hat{J}_- = \hat{L}_- + \hat{S}_-$ and orthogonality (with the Condon-Shortley phase convention) to construct all four coupled states with $m_j = \pm\tfrac{1}{2}$: $|j=\tfrac{3}{2}, \pm\tfrac{1}{2}\rangle$ and $|j=\tfrac{1}{2}, \pm\tfrac{1}{2}\rangle$.
\item Compute the eigenvalues of $\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}$ on the $j = \tfrac{3}{2}$ quartet and $j = \tfrac{1}{2}$ doublet, and verify that the degeneracy-weighted average shift of the $2p$ level vanishes.
\item The spin-orbit interaction in hydrogen is $\hat{H}_{\mathrm{SO}} = \dfrac{e^2}{8\pi\varepsilon_0 m_e^2 c^2 r^3}\,\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}$. Using $\bigl\langle r^{-3}\bigr\rangle_{n,l} = \dfrac{1}{a_0^3\,n^3\,l(l+\tfrac{1}{2})(l+1)}$ together with $\alpha = \dfrac{e^2}{4\pi\varepsilon_0\hbar c}$ and $a_0 = \dfrac{\hbar}{\alpha m_e c}$, derive the exact $2p_{3/2}$ to $2p_{1/2}$ energy splitting $\Delta E_{\mathrm{SO}}$ in terms of $\alpha^4 m_e c^2$ and evaluate it in $\mathrm{eV}$.
\end{enumerate}
\end{problem}

\begin{hint}
Recall $\hat{J}_\pm|j,m\rangle = \hbar\sqrt{j(j+1)-m(m\pm 1)}\,|j,m\pm 1\rangle$. Under the Condon-Shortley convention, choose the coefficient of the highest-$m_l$ component in $|j=\tfrac{1}{2}, m_j = \tfrac{1}{2}\rangle$ to be positive, then verify $\hat{J}_+|j=\tfrac{1}{2}, \tfrac{1}{2}\rangle = 0$. For part (2), rewrite $\hat{\mathbf{L}}\cdot\hat{\mathbf{S}} = \tfrac{1}{2}(\hat{J}^2 - \hat{L}^2 - \hat{S}^2)$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Applying $\hat{J}_- = \hat{L}_- + \hat{S}_-$ to $|j=\tfrac{3}{2}, m_j=\tfrac{3}{2}\rangle = |1, \tfrac{1}{2}\rangle$ gives
\begin{equation}
\hbar\sqrt{\tfrac{3}{2}\cdot\tfrac{5}{2} - \tfrac{3}{2}\cdot\tfrac{1}{2}}\,\bigl|\tfrac{3}{2}, \tfrac{1}{2}\bigr\rangle = \hbar\sqrt{1\cdot 2 - 1\cdot 0}\,\bigl|0, \tfrac{1}{2}\bigr\rangle + \hbar\sqrt{\tfrac{1}{2}\cdot\tfrac{3}{2} - \tfrac{1}{2}(-\tfrac{1}{2})}\,\bigl|1, -\tfrac{1}{2}\bigr\rangle,
\end{equation}
which simplifies to $\sqrt{3}\,\bigl|\tfrac{3}{2}, \tfrac{1}{2}\bigr\rangle = \sqrt{2}\,\bigl|0, \tfrac{1}{2}\bigr\rangle + \bigl|1, -\tfrac{1}{2}\bigr\rangle$, so
\begin{equation}
\bigl|j=\tfrac{3}{2}, m_j=\tfrac{1}{2}\bigr\rangle = \sqrt{\dfrac{2}{3}}\,\bigl|0, \tfrac{1}{2}\bigr\rangle + \sqrt{\dfrac{1}{3}}\,\bigl|1, -\tfrac{1}{2}\bigr\rangle.
\end{equation}
The state $\bigl|j=\tfrac{1}{2}, m_j=\tfrac{1}{2}\bigr\rangle$ lies in the same $m_j = \tfrac{1}{2}$ subspace and must be orthogonal to $\bigl|\tfrac{3}{2}, \tfrac{1}{2}\bigr\rangle$. Choosing a positive coefficient on the highest-$m_l$ basis vector $|1, -\tfrac{1}{2}\rangle$ gives
\begin{equation}
\bigl|j=\tfrac{1}{2}, m_j=\tfrac{1}{2}\bigr\rangle = \sqrt{\dfrac{2}{3}}\,\bigl|1, -\tfrac{1}{2}\bigr\rangle - \sqrt{\dfrac{1}{3}}\,\bigl|0, \tfrac{1}{2}\bigr\rangle.
\end{equation}
As a consistency check, $\hat{J}_+\bigl|\tfrac{1}{2}, \tfrac{1}{2}\bigr\rangle = \hbar\bigl(\sqrt{\tfrac{2}{3}} - \sqrt{\tfrac{1}{3}}\cdot\sqrt{2}\bigr)|1, \tfrac{1}{2}\rangle = 0$.

Now apply $\hat{J}_-$ once more to both $m_j = \tfrac{1}{2}$ states. For $j = \tfrac{3}{2}$, $\hat{J}_-\bigl|\tfrac{3}{2}, \tfrac{1}{2}\bigr\rangle = 2\hbar\bigl|\tfrac{3}{2}, -\tfrac{1}{2}\bigr\rangle$, while on the right-hand side:
\begin{equation}
(\hat{L}_- + \hat{S}_-)\left(\sqrt{\dfrac{2}{3}}\,\bigl|0, \tfrac{1}{2}\bigr\rangle + \sqrt{\dfrac{1}{3}}\,\bigl|1, -\tfrac{1}{2}\bigr\rangle\right) = \hbar\left(\sqrt{\dfrac{4}{3}}\,\bigl|-1, \tfrac{1}{2}\bigr\rangle + \sqrt{\dfrac{2}{3}}\,\bigl|0, -\tfrac{1}{2}\bigr\rangle + \sqrt{\dfrac{2}{3}}\,\bigl|0, -\tfrac{1}{2}\bigr\rangle\right),
\end{equation}
yielding
\begin{equation}
\bigl|j=\tfrac{3}{2}, m_j=-\tfrac{1}{2}\bigr\rangle = \sqrt{\dfrac{1}{3}}\,\bigl|-1, \tfrac{1}{2}\bigr\rangle + \sqrt{\dfrac{2}{3}}\,\bigl|0, -\tfrac{1}{2}\bigr\rangle.
\end{equation}
Similarly, $\hat{J}_-\bigl|\tfrac{1}{2}, \tfrac{1}{2}\bigr\rangle = \hbar\bigl|\tfrac{1}{2}, -\tfrac{1}{2}\bigr\rangle$ gives
\begin{equation}
\bigl|j=\tfrac{1}{2}, m_j=-\tfrac{1}{2}\bigr\rangle = \sqrt{\dfrac{2}{3}}\cdot\sqrt{2}\,\bigl|0, -\tfrac{1}{2}\bigr\rangle - \sqrt{\dfrac{1}{3}}\left(\sqrt{2}\,\bigl|-1, \tfrac{1}{2}\bigr\rangle + \bigl|0, -\tfrac{1}{2}\bigr\rangle\right) = \sqrt{\dfrac{1}{3}}\,\bigl|0, -\tfrac{1}{2}\bigr\rangle - \sqrt{\dfrac{2}{3}}\,\bigl|-1, \tfrac{1}{2}\bigr\rangle.
\end{equation}
\item Using $\hat{\mathbf{L}}\cdot\hat{\mathbf{S}} = \dfrac{1}{2}\bigl(\hat{J}^2 - \hat{L}^2 - \hat{S}^2\bigr)$, the coupled basis diagonalizes $\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}$ with eigenvalues $\dfrac{\hbar^2}{2}\bigl[j(j+1) - l(l+1) - s(s+1)\bigr]$. For $l = 1$ and $s = \tfrac{1}{2}$:
\begin{align}
j = \tfrac{3}{2}: \quad &\langle\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}\rangle_{3/2} = \dfrac{\hbar^2}{2}\left(\dfrac{15}{4} - 2 - \dfrac{3}{4}\right) = +\dfrac{\hbar^2}{2} \quad (\text{degeneracy } 2j+1 = 4), \\
j = \tfrac{1}{2}: \quad &\langle\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}\rangle_{1/2} = \dfrac{\hbar^2}{2}\left(\dfrac{3}{4} - 2 - \dfrac{3}{4}\right) = -\hbar^2 \quad (\text{degeneracy } 2j+1 = 2).
\end{align}
The degeneracy-weighted sum is $4\left(+\dfrac{\hbar^2}{2}\right) + 2(-\hbar^2) = 0$, reflecting $\operatorname{Tr}(\hat{\mathbf{L}}\cdot\hat{\mathbf{S}}) = 0$ so the center of gravity of the $2p$ multiplet is unshifted.
\item For $n = 2$ and $l = 1$,
\begin{equation}
\bigl\langle r^{-3}\bigr\rangle_{2,1} = \dfrac{1}{a_0^3\cdot 8\cdot 1\cdot\tfrac{3}{2}\cdot 2} = \dfrac{1}{24\,a_0^3}.
\end{equation}
Expressing the prefactor via $\dfrac{e^2}{4\pi\varepsilon_0} = \alpha\hbar c$ and $a_0^{-3} = \left(\dfrac{\alpha m_e c}{\hbar}\right)^3$:
\begin{equation}
\dfrac{e^2\hbar^2}{8\pi\varepsilon_0 m_e^2 c^2 a_0^3} = \dfrac{\alpha\hbar^3 c}{2 m_e^2 c^2}\cdot\dfrac{\alpha^3 m_e^3 c^3}{\hbar^3} = \dfrac{1}{2}\alpha^4 m_e c^2.
\end{equation}
Thus the first-order spin-orbit energy shifts are
\begin{equation}
E_{\mathrm{SO}}(2p_{3/2}) = +\dfrac{\alpha^4 m_e c^2}{96}, \qquad E_{\mathrm{SO}}(2p_{1/2}) = -\dfrac{\alpha^4 m_e c^2}{48},
\end{equation}
giving the exact $2p$ fine-structure doublet splitting
\begin{equation}
\Delta E_{\mathrm{SO}} = E_{\mathrm{SO}}(2p_{3/2}) - E_{\mathrm{SO}}(2p_{1/2}) = \dfrac{3}{96}\alpha^4 m_e c^2 = \dfrac{\alpha^4 m_e c^2}{32}.
\end{equation}
Substituting $\alpha \approx 1/137.036$ and $m_e c^2 \approx 5.110 \times 10^5\;\mathrm{eV}$ yields
\begin{equation}
\Delta E_{\mathrm{SO}} \approx \dfrac{(2.836 \times 10^{-9})(5.110 \times 10^5\;\mathrm{eV})}{32} \approx 4.53 \times 10^{-5}\;\mathrm{eV}.
\end{equation}
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Clebsch-Gordan', 'Spin-Orbit Coupling'],
    status: 'published',
    createdAt: '2027-02-03T03:00:00.000Z',
    updatedAt: '2027-02-03T03:00:00.000Z',
  },
  {
    id: 'ps-075-degenerate-perturbation-linear-stark',
    setCode: 'PS-075',
    title: r`Degenerate Perturbation Theory & the Linear Stark Effect in Hydrogen ($n = 2$)`,
    date: '2027-02-04',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Degenerate Perturbation Theory',
    summary: r`Applying $\hat{L}_z$ and parity selection rules to reduce the $4\times 4$ Stark perturbation matrix in the $n=2$ hydrogen subspace, evaluating $\langle 200|z|210\rangle = -3a_0$ explicitly, and finding the linear energy splittings and permanent electric dipole moments of the hybridized eigenstates.`,
    bodyTex: r`\section{Degenerate Perturbation Theory & Atomic Dipole Hybridization}

\begin{problem}[Linear Stark Splitting of the $n = 2$ Hydrogen Manifold]
A spinless hydrogen atom in the four-fold degenerate $n = 2$ energy level (spanned by $|200\rangle, |210\rangle, |211\rangle, |21,-1\rangle$) is placed in a weak uniform electric field $\mathbf{E} = \mathcal{E}\hat{\mathbf{z}}$ ($\mathcal{E} > 0$). Because the electron has charge $-e$, the perturbation Hamiltonian is
\begin{equation}
\hat{H}' = -\hat{\mathbf{d}}\cdot\mathbf{E} = e\mathcal{E}z = e\mathcal{E}r\cos\theta.
\end{equation}
Recall the normalized $n = 2$, $m = 0$ hydrogenic wavefunctions:
\begin{equation}
\psi_{200}(\mathbf{r}) = \dfrac{1}{\sqrt{32\pi a_0^3}}\left(2 - \dfrac{r}{a_0}\right)e^{-r/(2a_0)}, \qquad \psi_{210}(\mathbf{r}) = \dfrac{1}{\sqrt{32\pi a_0^3}}\dfrac{r}{a_0}e^{-r/(2a_0)}\cos\theta.
\end{equation}
\begin{enumerate}
\item Using the commutation relation $[\hat{L}_z, z] = 0$ and the parity operator $\hat{\Pi}$ (where $\hat{\Pi}|nlm\rangle = (-1)^l|nlm\rangle$ and $\hat{\Pi}z\hat{\Pi}^{-1} = -z$), prove that only two entries of the $4\times 4$ matrix $W_{ab} = \langle a|\hat{H}'|b\rangle$ in the $n = 2$ subspace can be nonzero.
\item Evaluate the radial and angular integrals explicitly to show that $\langle 200|z|210\rangle = -3a_0$.
\item Diagonalize $W$ to find all four first-order energy corrections $E^{(1)}$, the corresponding good eigenstates, and the permanent electric dipole moment $\langle\hat{d}_z\rangle = -e\langle z\rangle$ carried by each eigenstate. Explain why the ground state $n = 1$ exhibits no linear Stark effect.
\end{enumerate}
\end{problem}

\begin{hint}
For selection rules, evaluate $\langle 2l'm'|[\hat{L}_z, z]|2lm\rangle = 0$ and $\langle 2l'm'|\hat{\Pi}^\dagger\hat{\Pi} z \hat{\Pi}^\dagger\hat{\Pi}|2lm\rangle = (-1)^{l'+l+1}\langle 2l'm'|z|2lm\rangle$. In the radial integral, substitute $u = r/a_0$ and use $\int_0^\infty u^k e^{-u}\,du = k!$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item First, since $[\hat{L}_z, z] = 0$:
\begin{equation}
0 = \langle 2l'm'|[\hat{L}_z, z]|2lm\rangle = \hbar(m' - m)\langle 2l'm'|z|2lm\rangle,
\end{equation}
so $\langle 2l'm'|z|2lm\rangle = 0$ whenever $m' \ne m$.

Second, inserting $\hat{\Pi}^\dagger\hat{\Pi} = \hat{I}$ and using $\hat{\Pi}z\hat{\Pi} = -z$:
\begin{equation}
\langle 2l'm'|z|2lm\rangle = \langle 2l'm'|\hat{\Pi}(\hat{\Pi}z\hat{\Pi})\hat{\Pi}|2lm\rangle = -(-1)^{l'+l}\langle 2l'm'|z|2lm\rangle.
\end{equation}
Thus the matrix element vanishes unless $l' + l$ is odd. Within $n = 2$, where $l \in \{0, 1\}$, this forbids all diagonal entries ($l' = l$) and couples only $l = 0$ to $l = 1$. Combining both selection rules ($m' = m$ and $l' \ne l$) leaves only $\langle 200|\hat{H}'|210\rangle$ and its complex conjugate $\langle 210|\hat{H}'|200\rangle$ nonzero.
\item Substituting the explicit wavefunctions in spherical coordinates ($d^3r = r^2\sin\theta\,dr\,d\theta\,d\phi$):
\begin{equation}
\langle 200|z|210\rangle = \dfrac{1}{32\pi a_0^3}\int_0^\infty r^2\left(2 - \dfrac{r}{a_0}\right)\dfrac{r^2}{a_0}e^{-r/a_0}\,dr \int_0^\pi \cos^2\theta\sin\theta\,d\theta \int_0^{2\pi} d\phi.
\end{equation}
The angular integral equals $2\pi \cdot \left[-\dfrac{\cos^3\theta}{3}\right]_0^\pi = \dfrac{4\pi}{3}$. Setting $u = r/a_0$ in the radial integral gives
\begin{equation}
a_0^4\int_0^\infty (2u^4 - u^5)e^{-u}\,du = a_0^4\bigl(2\cdot 4! - 5!\bigr) = a_0^4(48 - 120) = -72\,a_0^4.
\end{equation}
Multiplying the factors together:
\begin{equation}
\langle 200|z|210\rangle = \dfrac{1}{32\pi a_0^3}\cdot\dfrac{4\pi}{3}\cdot(-72\,a_0^4) = -3a_0.
\end{equation}
\item In the ordered basis $\bigl\{|200\rangle, |210\rangle, |211\rangle, |21,-1\rangle\bigr\}$, the perturbation matrix is
\begin{equation}
W = \begin{pmatrix}
0 & -3e\mathcal{E}a_0 & 0 & 0 \\
-3e\mathcal{E}a_0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0 \\
0 & 0 & 0 & 0
\end{pmatrix}.
\end{equation}
Diagonalizing the upper-left $2\times 2$ block yields the four first-order energy shifts and hybridized eigenstates:
\begin{align}
E_+^{(1)} &= +3e\mathcal{E}a_0, \qquad |\psi_+\rangle = \dfrac{1}{\sqrt{2}}\bigl(|200\rangle - |210\rangle\bigr), \\
E_-^{(1)} &= -3e\mathcal{E}a_0, \qquad |\psi_-\rangle = \dfrac{1}{\sqrt{2}}\bigl(|200\rangle + |210\rangle\bigr), \\
E_0^{(1)} &= 0, \qquad\qquad\;\; |211\rangle \text{ and } |21,-1\rangle.
\end{align}
For the hybridized states, $\langle\psi_\pm|z|\psi_\pm\rangle = \mp\langle 200|z|210\rangle = \pm 3a_0$, so their permanent electric dipole moments are
\begin{equation}
\langle\hat{d}_z\rangle_{\psi_\pm} = -e\langle\psi_\pm|z|\psi_\pm\rangle = \mp 3ea_0, \qquad \langle\hat{d}_z\rangle_{21,\pm 1} = 0,
\end{equation}
consistent with $E_\pm^{(1)} = -\langle\hat{d}_z\rangle_{\psi_\pm}\mathcal{E}$. The $n = 1$ ground state $|100\rangle$ is nondegenerate and has definite even parity, so $\langle 100|z|100\rangle = 0$ identically; its leading Stark shift is therefore quadratic in $\mathcal{E}$ (polarizability) rather than linear.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Perturbation Theory', 'Stark Effect'],
    status: 'published',
    createdAt: '2027-02-04T03:00:00.000Z',
    updatedAt: '2027-02-04T03:00:00.000Z',
  },
  {
    id: 'ps-076-variational-helium-effective-charge',
    setCode: 'PS-076',
    title: r`Variational Principle for Two-Electron Helium-Like Atoms & Electronic Screening`,
    date: '2027-02-05',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Variational Method & Many-Body Screening',
    summary: r`Applying the Rayleigh-Ritz variational principle to a two-electron atom with an effective-charge product ansatz $\Psi_\zeta(\mathbf{r}_1,\mathbf{r}_2) = \phi_\zeta(r_1)\phi_\zeta(r_2)$, evaluating the six-dimensional electron-electron repulsion integral $J(\zeta) = \frac{5}{8}\zeta$ via electrostatics, and obtaining the screening constant $\sigma = 5/16$.`,
    bodyTex: r`\section{Rayleigh-Ritz Variational Method & Two-Electron Atoms}

\begin{problem}[Helium-Like Ground State & Optimal Nuclear Screening]
In atomic units ($\hbar = m_e = e = 4\pi\varepsilon_0 = 1$, where lengths are in Bohr radii $a_0$ and energies are in Hartrees, $1\;\mathrm{Ha} \approx 27.211\;\mathrm{eV}$), the Hamiltonian of a two-electron atom with nuclear charge $Z$ is
\begin{equation}
\hat{H} = -\dfrac{1}{2}\nabla_1^2 - \dfrac{1}{2}\nabla_2^2 - \dfrac{Z}{r_1} - \dfrac{Z}{r_2} + \dfrac{1}{|\mathbf{r}_1 - \mathbf{r}_2|}.
\end{equation}
Consider the normalized spin-singlet trial spatial wavefunction with variational effective nuclear charge $\zeta > 0$:
\begin{equation}
\Psi_\zeta(\mathbf{r}_1, \mathbf{r}_2) = \phi_\zeta(r_1)\phi_\zeta(r_2), \qquad \phi_\zeta(r) = \sqrt{\dfrac{\zeta^3}{\pi}}\,e^{-\zeta r}.
\end{equation}
\begin{enumerate}
\item Compute the kinetic expectation value $\langle\hat{T}\rangle_\zeta$ and the electron-nucleus attraction $\langle\hat{V}_{en}\rangle_\zeta$ in terms of $\zeta$ and $Z$.
\item Evaluate the electron-electron Coulomb repulsion integral
\begin{equation}
J(\zeta) = \iint \dfrac{|\phi_\zeta(r_1)|^2\,|\phi_\zeta(r_2)|^2}{|\mathbf{r}_1 - \mathbf{r}_2|}\,d^3r_1\,d^3r_2
\end{equation}
by first computing the electrostatic potential $\Phi(r_1)$ created by the spherically symmetric charge density $|\phi_\zeta(r_2)|^2$, and prove that $J(\zeta) = \dfrac{5}{8}\zeta$.
\item Minimize $E(\zeta) = \langle\Psi_\zeta|\hat{H}|\Psi_\zeta\rangle$ to find the optimal effective charge $\zeta^*$ and variational upper bound $E(\zeta^*)$. Evaluate $E(\zeta^*)$ for helium ($Z = 2$) and compare it with the experimental ground-state energy $E_{\mathrm{exp}}(\mathrm{He}) \approx -2.9037\;\mathrm{Ha}$. What does this variational ansatz predict for the hydride ion $\mathrm{H}^-$ ($Z = 1$)?
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), note that $\phi_\zeta$ is the exact $1s$ eigenstate of $-\tfrac{1}{2}\nabla^2 - \zeta/r$ with eigenvalue $-\zeta^2/2$, so you can extract $\langle -\tfrac{1}{2}\nabla^2\rangle$ immediately once you compute $\langle r^{-1}\rangle_\zeta = \zeta$. For part (2), by the shell theorem, the potential at radius $r_1$ from a spherical charge cloud is $\Phi(r_1) = \tfrac{1}{r_1}\int_0^{r_1} 4\pi r_2^2\rho(r_2)\,dr_2 + \int_{r_1}^\infty 4\pi r_2\rho(r_2)\,dr_2$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item For a single normalized orbital $\phi_\zeta(r) = \sqrt{\zeta^3/\pi}\,e^{-\zeta r}$,
\begin{equation}
\langle\phi_\zeta|r^{-1}|\phi_\zeta\rangle = \dfrac{\zeta^3}{\pi}\cdot 4\pi\int_0^\infty r e^{-2\zeta r}\,dr = 4\zeta^3\cdot\dfrac{1}{(2\zeta)^2} = \zeta.
\end{equation}
Because $\phi_\zeta$ satisfies the hydrogenic equation $\left(-\dfrac{1}{2}\nabla^2 - \dfrac{\zeta}{r}\right)\phi_\zeta = -\dfrac{\zeta^2}{2}\phi_\zeta$, taking its expectation value gives
\begin{equation}
\left\langle\phi_\zeta\middle|-\dfrac{1}{2}\nabla^2\middle|\phi_\zeta\right\rangle = -\dfrac{\zeta^2}{2} + \zeta\langle\phi_\zeta|r^{-1}|\phi_\zeta\rangle = +\dfrac{\zeta^2}{2}.
\end{equation}
Summing over both electrons immediately yields
\begin{equation}
\langle\hat{T}\rangle_\zeta = \zeta^2, \qquad \langle\hat{V}_{en}\rangle_\zeta = -2Z\zeta.
\end{equation}
\item The charge density $\rho(r_2) = |\phi_\zeta(r_2)|^2 = \dfrac{\zeta^3}{\pi}e^{-2\zeta r_2}$ is spherically symmetric, so by Gauss's law (equivalently, the $l = 0$ term of the multipole expansion of $|\mathbf{r}_1 - \mathbf{r}_2|^{-1}$), its electrostatic potential at radius $r_1$ is
\begin{equation}
\Phi(r_1) = \dfrac{1}{r_1}\int_0^{r_1} 4\zeta^3 r_2^2 e^{-2\zeta r_2}\,dr_2 + \int_{r_1}^\infty 4\zeta^3 r_2 e^{-2\zeta r_2}\,dr_2.
\end{equation}
Substitute $u = 2\zeta r_2$ and $x = 2\zeta r_1$, using $\int_0^x u^2 e^{-u}\,du = 2 - e^{-x}(x^2 + 2x + 2)$ and $\int_x^\infty u e^{-u}\,du = e^{-x}(x + 1)$:
\begin{align}
\Phi(r_1) &= \dfrac{1}{2r_1}\Bigl[2 - e^{-x}(x^2 + 2x + 2)\Bigr] + \zeta e^{-x}(x + 1) \\
&= \dfrac{1}{r_1} - \dfrac{e^{-x}}{2r_1}(x^2 + 2x + 2) + \dfrac{e^{-x}}{2r_1}(x^2 + x) = \dfrac{1}{r_1} - e^{-2\zeta r_1}\left(\dfrac{1}{r_1} + \zeta\right).
\end{align}
Integrating $\Phi(r_1)$ against the first electron's density $\rho(r_1)$ gives
\begin{align}
J(\zeta) &= \int_0^\infty 4\zeta^3 r_1^2 e^{-2\zeta r_1}\Phi(r_1)\,dr_1 = \zeta - 4\zeta^3\int_0^\infty \bigl(r_1 + \zeta r_1^2\bigr)e^{-4\zeta r_1}\,dr_1 \\
&= \zeta - 4\zeta^3\left(\dfrac{1!}{(4\zeta)^2} + \zeta\dfrac{2!}{(4\zeta)^3}\right) = \zeta - 4\zeta^3\left(\dfrac{1}{16\zeta^2} + \dfrac{1}{32\zeta^2}\right) = \zeta - \dfrac{3}{8}\zeta = \dfrac{5}{8}\zeta.
\end{align}
\item Combining all three terms gives the variational energy functional
\begin{equation}
E(\zeta) = \zeta^2 - 2Z\zeta + \dfrac{5}{8}\zeta = \zeta^2 - 2\left(Z - \dfrac{5}{16}\right)\zeta.
\end{equation}
Setting $\dfrac{dE}{d\zeta} = 2\zeta - 2\left(Z - \dfrac{5}{16}\right) = 0$ yields the optimal effective nuclear charge and ground-state upper bound:
\begin{equation}
\zeta^* = Z - \dfrac{5}{16}, \qquad E(\zeta^*) = -\left(Z - \dfrac{5}{16}\right)^2.
\end{equation}
Each electron screens the nuclear charge by $\sigma = \dfrac{5}{16} = 0.3125$. For helium ($Z = 2$), $\zeta^* = \dfrac{27}{16} = 1.6875$ and
\begin{equation}
E(\zeta^*) = -\dfrac{729}{256}\;\mathrm{Ha} \approx -2.8477\;\mathrm{Ha} \approx -77.49\;\mathrm{eV},
\end{equation}
which lies strictly above the exact experimental ground-state energy $-2.9037\;\mathrm{Ha}$ (as required by the variational theorem) and captures $98.1\%$ of the total binding energy. For $\mathrm{H}^-$ ($Z = 1$), this ansatz yields $E(\zeta^*) = -\left(\dfrac{11}{16}\right)^2 = -\dfrac{121}{256}\;\mathrm{Ha} \approx -0.4727\;\mathrm{Ha}$, which is higher than neutral hydrogen ($-0.5\;\mathrm{Ha}$). Thus an uncorrelated product wavefunction fails to bind $\mathrm{H}^-$; demonstrating stability of $\mathrm{H}^-$ requires including radial or angular electron correlation.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Variational Principle', 'Helium Atom'],
    status: 'published',
    createdAt: '2027-02-05T03:00:00.000Z',
    updatedAt: '2027-02-05T03:00:00.000Z',
  },
  {
    id: 'ps-077-wkb-quantum-bouncer-airy',
    setCode: 'PS-077',
    title: r`WKB Quantization of the Quantum Bouncer & Comparison with Exact Airy Zeros`,
    date: '2027-02-06',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Semiclassical WKB Approximation',
    summary: r`Applying semiclassical WKB connection formulas to a particle bouncing in a linear gravitational field above a hard reflecting wall, deriving the closed-form quantization spectrum $E_n^{\mathrm{WKB}}$ with the $(n - 1/4)$ Maslov index, and benchmarking the ground state against the exact first zero of the Airy function $\mathrm{Ai}$.`,
    bodyTex: r`\section{Semiclassical WKB Theory & Linear Turning Points}

\begin{problem}[The Quantum Bouncer: WKB Spectrum vs. Exact Airy Eigenvalues]
A particle of mass $m$ (such as an ultracold neutron in Earth's gravity) bounces above an impenetrable horizontal mirror at $x = 0$ in the linear potential
\begin{equation}
V(x) = \begin{cases}
+\infty, & x \le 0, \\
mgx, & x > 0,
\end{cases}
\qquad (m, g > 0).
\end{equation}
\begin{enumerate}
\item Using the WKB connection formula at the smooth classical turning point $x_0 = E/(mg)$ together with the Dirichlet boundary condition $\psi(0) = 0$ at the hard wall, derive the quantization condition
\begin{equation}
\int_0^{x_0} p(x)\,dx = \left(n - \dfrac{1}{4}\right)\pi\hbar, \qquad n = 1, 2, 3, \dots,
\end{equation}
where $p(x) = \sqrt{2m(E - mgx)}$.
\item Evaluate the action integral explicitly to obtain the closed-form WKB energy levels $E_n^{\mathrm{WKB}}$ in terms of the natural gravitational energy scale $E_g = \left(\dfrac{mg^2\hbar^2}{2}\right)^{1/3}$.
\item Transform the exact Schrödinger equation into Airy's differential equation $\psi''(\xi) - \xi\psi(\xi) = 0$, show that the exact eigenvalues are $E_n = |a_n|\,E_g$ where $a_n < 0$ is the $n$-th zero of $\mathrm{Ai}$, and compute the percentage error of $E_1^{\mathrm{WKB}}$ compared to the exact ground-state zero $|a_1| \approx 2.3381$.
\end{enumerate}
\end{problem}

\begin{hint}
From the Airy connection formula across a right-hand linear turning point $x_0$, the oscillatory WKB wavefunction in the classically allowed region $0 < x < x_0$ takes the form $\psi_{\mathrm{WKB}}(x) = \dfrac{C}{\sqrt{p(x)}}\sin\!\left(\dfrac{1}{\hbar}\int_x^{x_0} p(x')\,dx' + \dfrac{\pi}{4}\right)$. Impose $\psi_{\mathrm{WKB}}(0) = 0$ directly.
\end{hint}

\begin{solution}
\begin{enumerate}
\item For $x > x_0$, the decaying WKB solution is $\psi(x) \propto \dfrac{1}{\sqrt{|p(x)|}}\exp\!\left(-\dfrac{1}{\hbar}\int_{x_0}^x |p(x')|\,dx'\right)$. Matching this across the linear turning point $x_0$ via the Airy connection formula yields the oscillatory WKB wavefunction for $0 < x < x_0$:
\begin{equation}
\psi_{\mathrm{WKB}}(x) = \dfrac{C}{\sqrt{p(x)}}\sin\!\left(\dfrac{1}{\hbar}\int_x^{x_0} p(x')\,dx' + \dfrac{\pi}{4}\right).
\end{equation}
Because $V(x) = +\infty$ for $x \le 0$, the wavefunction must vanish at the hard wall: $\psi_{\mathrm{WKB}}(0) = 0$. Therefore the argument of the sine at $x = 0$ must be an integer multiple of $\pi$:
\begin{equation}
\dfrac{1}{\hbar}\int_0^{x_0} p(x)\,dx + \dfrac{\pi}{4} = n\pi \implies \int_0^{x_0} p(x)\,dx = \left(n - \dfrac{1}{4}\right)\pi\hbar, \qquad n = 1, 2, 3, \dots
\end{equation}
(Notice the Maslov shift: a hard wall contributes phase $\pi$ while a linear turning point contributes $\pi/2$, giving a total boundary reflection phase of $\tfrac{3\pi}{2}$ per round trip, i.e., $n - \tfrac{1}{4}$ instead of the $n - \tfrac{1}{2}$ of a smooth two-turning-point well.)
\item Substituting $x_0 = E/(mg)$ into the classical action integral:
\begin{align}
\int_0^{x_0} \sqrt{2m(E - mgx)}\,dx &= \sqrt{2m^2 g}\int_0^{x_0} \sqrt{x_0 - x}\,dx = \sqrt{2m^2 g}\cdot\dfrac{2}{3}x_0^{3/2} \\
&= \dfrac{2\sqrt{2}}{3}\sqrt{m^2 g}\left(\dfrac{E}{mg}\right)^{3/2} = \dfrac{2\sqrt{2}}{3g\sqrt{m}}\,E^{3/2}.
\end{align}
Setting this equal to $\left(n - \dfrac{1}{4}\right)\pi\hbar$ and solving for $E$:
\begin{equation}
E^{3/2} = \dfrac{3\pi\hbar g\sqrt{m}}{2\sqrt{2}}\left(n - \dfrac{1}{4}\right) \implies E_n^{\mathrm{WKB}} = \left(\dfrac{mg^2\hbar^2}{2}\right)^{1/3}\left[\dfrac{3\pi}{2}\left(n - \dfrac{1}{4}\right)\right]^{2/3} = E_g\left[\dfrac{3\pi}{2}\left(n - \dfrac{1}{4}\right)\right]^{2/3}.
\end{equation}
\item For $x > 0$, the exact Schrödinger equation is $-\dfrac{\hbar^2}{2m}\psi''(x) + (mgx - E)\psi(x) = 0$. Define the gravitational length scale $l_g = \left(\dfrac{\hbar^2}{2m^2 g}\right)^{1/3}$ so that $E_g = mgl_g = \left(\dfrac{mg^2\hbar^2}{2}\right)^{1/3}$, and introduce the dimensionless variable
\begin{equation}
\xi = \dfrac{x}{l_g} - \dfrac{E}{E_g}.
\end{equation}
Since $\dfrac{d^2}{dx^2} = l_g^{-2}\dfrac{d^2}{d\xi^2}$ and $\dfrac{2m}{\hbar^2}(mgx - E) = l_g^{-2}\xi$, the Schrödinger equation reduces exactly to Airy's equation
\begin{equation}
\dfrac{d^2\psi}{d\xi^2} - \xi\psi(\xi) = 0.
\end{equation}
Because $\mathrm{Bi}(\xi)$ diverges as $\xi \to +\infty$, normalizability selects $\psi(x) = A\,\mathrm{Ai}\!\left(\dfrac{x}{l_g} - \dfrac{E}{E_g}\right)$. Enforcing $\psi(0) = 0$ requires $\mathrm{Ai}(-E_n/E_g) = 0$, so
\begin{equation}
E_n = |a_n|\,E_g, \qquad \mathrm{Ai}(a_n) = 0 \quad (a_n < 0).
\end{equation}
For the ground state $n = 1$, the WKB formula predicts
\begin{equation}
\dfrac{E_1^{\mathrm{WKB}}}{E_g} = \left(\dfrac{9\pi}{8}\right)^{2/3} \approx (3.5343)^{2/3} \approx 2.3203.
\end{equation}
Compared with the exact value $|a_1| \approx 2.3381$, the relative error is
\begin{equation}
\dfrac{|2.3203 - 2.3381|}{2.3381} \approx 0.76\%,
\end{equation}
demonstrating remarkable WKB accuracy even for $n = 1$, and exact asymptotic agreement as $n \to \infty$ since $\mathrm{Ai}(-z) \sim \dfrac{1}{\sqrt{\pi}z^{1/4}}\sin\!\left(\tfrac{2}{3}z^{3/2} + \tfrac{\pi}{4}\right)$.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'WKB Approximation', 'Airy Functions'],
    status: 'published',
    createdAt: '2027-02-06T03:00:00.000Z',
    updatedAt: '2027-02-06T03:00:00.000Z',
  },
  {
    id: 'ps-078-time-dependent-perturbation-fermi-golden-rule',
    setCode: 'PS-078',
    title: r`Time-Dependent Perturbation Theory & Derivation of Fermi's Golden Rule`,
    date: '2027-02-07',
    discipline: 'Advanced Physics',
    difficulty: 'Olympiad',
    sourceNote: 'Quantum Mechanics · Time-Dependent Perturbation Theory',
    summary: r`Solving the interaction-picture Dyson series to first order for a harmonic perturbation $\hat{V}(t) = \hat{W}e^{-i\omega t} + \hat{W}^\dagger e^{i\omega t}$, integrating the resonant sinc-squared probability kernel over a continuum of final states to derive Fermi's Golden Rule $\Gamma = \frac{2\pi}{\hbar}|W_{fi}|^2\rho(E_i+\hbar\omega)$, and establishing its physical time-window of validity.`,
    bodyTex: r`\section{Harmonic Perturbations & Continuum Transition Rates}

\begin{problem}[From First-Order Transition Amplitudes to Fermi's Golden Rule]
A quantum system with unperturbed Hamiltonian $\hat{H}_0$ ($\hat{H}_0|n\rangle = E_n|n\rangle$) is initially in eigenstate $|i\rangle$ at $t = 0$, when a weak harmonic perturbation is switched on:
\begin{equation}
\hat{V}(t) = \hat{W}e^{-i\omega t} + \hat{W}^\dagger e^{i\omega t}, \qquad t \ge 0, \quad \omega > 0.
\end{equation}
Write the Bohr transition frequency as $\omega_{fi} = (E_f - E_i)/\hbar$ and matrix elements as $W_{fi} = \langle f|\hat{W}|i\rangle$.
\begin{enumerate}
\item Working in the interaction picture $|\psi_I(t)\rangle = e^{i\hat{H}_0 t/\hbar}|\psi(t)\rangle = \sum_n c_n(t)|n\rangle$, compute the first-order transition amplitude $c_f^{(1)}(t)$ for $f \ne i$, and show that near absorption resonance ($\omega \approx \omega_{fi} > 0$, neglecting the anti-resonant term) the transition probability is
\begin{equation}
P_{i\to f}(t) = \dfrac{4|W_{fi}|^2}{\hbar^2}\dfrac{\sin^2\bigl((\omega_{fi} - \omega)t/2\bigr)}{(\omega_{fi} - \omega)^2}.
\end{equation}
\item Suppose the final states $|f\rangle$ form a dense continuum with density of states $\rho(E_f)$ around $E_f = E_i + \hbar\omega$, and that $|W_{fi}|^2\rho(E_f)$ varies smoothly across the central width $\Delta E \sim 2\pi\hbar/t$ of the kernel. Using $\int_{-\infty}^{\infty}\dfrac{\sin^2(u/2)}{u^2}\,du = \dfrac{\pi}{2}$, integrate $P_{i\to f}(t)$ over final energies to derive Fermi's Golden Rule:
\begin{equation}
\Gamma_{i\to f} = \dfrac{d}{dt}\sum_{f} P_{i\to f}(t) = \dfrac{2\pi}{\hbar}\,|W_{fi}|^2\,\rho(E_i + \hbar\omega).
\end{equation}
\item State and justify both the lower and upper bounds on the time window $t$ for which this constant-rate approximation is valid.
\end{enumerate}
\end{problem}

\begin{hint}
In the interaction picture, $i\hbar\dot{c}_f(t) = \sum_n V_{fn}(t)e^{i\omega_{fn}t}c_n(t)$. Setting $c_n^{(0)} = \delta_{ni}$ gives $c_f^{(1)}(t)$ by a direct exponential integral. For part (2), change variables to $u = (E_f - E_i - \hbar\omega)t/\hbar$ so the $t$-dependence factors out cleanly in front of the integral.
\end{hint}

\begin{solution}
\begin{enumerate}
\item In the interaction picture, $\hat{V}_I(t) = e^{i\hat{H}_0 t/\hbar}\hat{V}(t)e^{-i\hat{H}_0 t/\hbar}$, so the Schrödinger equation $i\hbar\partial_t|\psi_I(t)\rangle = \hat{V}_I(t)|\psi_I(t)\rangle$ gives the coupled equations
\begin{equation}
i\hbar\dot{c}_f(t) = \sum_n \langle f|\hat{V}(t)|n\rangle e^{i\omega_{fn}t}c_n(t).
\end{equation}
Substituting the zeroth-order amplitudes $c_n^{(0)}(t) = \delta_{ni}$ and integrating from $0$ to $t$ (with $c_f(0) = 0$ for $f \ne i$):
\begin{align}
c_f^{(1)}(t) &= \dfrac{1}{i\hbar}\int_0^t \Bigl(W_{fi}e^{i(\omega_{fi}-\omega)t'} + W^\dagger_{fi}e^{i(\omega_{fi}+\omega)t'}\Bigr)\,dt' \\
&= -\dfrac{W_{fi}}{\hbar}\dfrac{e^{i(\omega_{fi}-\omega)t} - 1}{\omega_{fi} - \omega} - \dfrac{W^\dagger_{fi}}{\hbar}\dfrac{e^{i(\omega_{fi}+\omega)t} - 1}{\omega_{fi} + \omega}.
\end{align}
Near absorption resonance ($\omega_{fi} \approx \omega > 0$), the first denominator $\Delta\omega = \omega_{fi} - \omega$ is small while the second denominator $\omega_{fi} + \omega \approx 2\omega$ is large, so the first term dominates. Factoring out $e^{i\Delta\omega\,t/2}$:
\begin{equation}
\bigl|e^{i\Delta\omega\,t} - 1\bigr|^2 = \bigl|2i\sin(\Delta\omega\,t/2)\bigr|^2 = 4\sin^2\!\left(\dfrac{\Delta\omega\,t}{2}\right),
\end{equation}
which gives the resonant transition probability
\begin{equation}
P_{i\to f}(t) = \bigl|c_f^{(1)}(t)\bigr|^2 = \dfrac{4|W_{fi}|^2}{\hbar^2}\dfrac{\sin^2\bigl((\omega_{fi} - \omega)t/2\bigr)}{(\omega_{fi} - \omega)^2}.
\end{equation}
\item Replacing the sum over final states by an integral weighted by the density of states $\rho(E_f)$:
\begin{equation}
P_{\mathrm{tot}}(t) = \int dE_f\,\rho(E_f)\,\dfrac{4|W_{fi}|^2}{\hbar^2}\dfrac{\sin^2\bigl((E_f - E_i - \hbar\omega)t/(2\hbar)\bigr)}{\bigl((E_f - E_i - \hbar\omega)/\hbar\bigr)^2}.
\end{equation}
Introduce the dimensionless variable $u = \dfrac{(E_f - E_i - \hbar\omega)t}{\hbar}$, so that $dE_f = \dfrac{\hbar}{t}\,du$ and $\dfrac{E_f - E_i - \hbar\omega}{\hbar} = \dfrac{u}{t}$. Since the kernel is sharply peaked around $u = 0$ (width $\Delta E_f \sim 2\pi\hbar/t$), we evaluate the slowly varying factor $|W_{fi}|^2\rho(E_f)$ at $E_f = E_i + \hbar\omega$ and extend the integration limits to $\pm\infty$:
\begin{equation}
P_{\mathrm{tot}}(t) \approx \dfrac{4}{\hbar^2}\,|W_{fi}|^2\,\rho(E_i + \hbar\omega)\cdot\dfrac{\hbar}{t}\cdot t^2 \int_{-\infty}^{\infty}\dfrac{\sin^2(u/2)}{u^2}\,du = \dfrac{4t}{\hbar}\,|W_{fi}|^2\,\rho(E_i + \hbar\omega)\cdot\dfrac{\pi}{2}.
\end{equation}
(Indeed, substituting $v = u/2$ and integrating by parts gives $\int_{-\infty}^\infty \frac{\sin^2(u/2)}{u^2}\,du = \frac{1}{2}\int_{-\infty}^\infty \frac{\sin^2 v}{v^2}\,dv = \frac{1}{2}\int_{-\infty}^\infty \frac{\sin(2v)}{v}\,dv = \frac{\pi}{2}$.) Thus $P_{\mathrm{tot}}(t)$ grows linearly with $t$, yielding Fermi's Golden Rule:
\begin{equation}
\Gamma_{i\to f} = \dfrac{dP_{\mathrm{tot}}}{dt} = \dfrac{2\pi}{\hbar}\,|W_{fi}|^2\,\rho(E_i + \hbar\omega).
\end{equation}
\item The Golden Rule holds in the intermediate asymptotic time window
\begin{equation}
\max\!\left(\omega^{-1},\;\dfrac{\hbar}{\Delta E_{\mathrm{band}}}\right) \ll t \ll \Gamma_{i\to f}^{-1}.
\end{equation}
The lower bound ensures two things: $t \gg \hbar/\Delta E_{\mathrm{band}}$ makes the sinc peak narrow enough that $|W_{fi}|^2\rho(E_f)$ is nearly constant over the energy window $\sim 2\pi\hbar/t$ and extending the integral to $\pm\infty$ is accurate, while $t \gg \omega^{-1}$ ensures the rotating-wave approximation (dropping the anti-resonant $\omega_{fi}+\omega$ term) is valid. The upper bound $t \ll \Gamma_{i\to f}^{-1}$ is required by first-order perturbation theory so that $P_{\mathrm{tot}}(t) \approx \Gamma_{i\to f} t \ll 1$ and depletion of the initial state $|i\rangle$ has not yet occurred.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Fermi Golden Rule', 'Perturbation Theory'],
    status: 'published',
    createdAt: '2027-02-07T03:00:00.000Z',
    updatedAt: '2027-02-07T03:00:00.000Z',
  },
  {
    id: 'ps-079-aharonov-bohm-ring-persistent-current',
    setCode: 'PS-079',
    title: r`Aharonov-Bohm Ring, Flux Periodicity, Persistent Currents & Topological Phase`,
    date: '2027-02-08',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Quantum Mechanics · Gauge Theory & Geometric Phases',
    summary: r`Solving the minimal-coupling Schrödinger equation for a charged particle on a mesoscopic ring threaded by magnetic flux $\Phi$ in a field-free region, proving $\Phi_0 = h/q$ spectral periodicity and equilibrium persistent currents $I_n = -\partial E_n/\partial\Phi$, and connecting the flux shift to a singular gauge transformation with Aharonov-Bohm phase $\gamma_{\mathrm{AB}} = q\Phi/\hbar$.`,
    bodyTex: r`\section{Gauge Invariance, Aharonov-Bohm Effect & Persistent Currents}

\begin{problem}[Quantum Ring Threaded by a Solenoid Flux]
A particle of mass $m$ and charge $q > 0$ is confined to a frictionless 1D circular ring of radius $R$ in the $xy$-plane. An infinitely long, thin solenoid of radius $a < R$ runs along the $z$-axis and carries magnetic flux $\Phi$, so $\mathbf{B} = \mathbf{0}$ everywhere on the ring ($r = R$), while the vector potential in the Coulomb gauge is $\mathbf{A}(R, \phi) = \dfrac{\Phi}{2\pi R}\,\hat{\boldsymbol{\phi}}$.
\begin{enumerate}
\item Using minimal coupling $\hat{\mathbf{p}} \to \hat{\mathbf{p}} - q\mathbf{A}$, write the Hamiltonian $\hat{H}$ on the ring in terms of the azimuthal angle $\phi \in [0, 2\pi)$ and solve for the exact single-valued eigenstates $\psi_n(\phi)$ and energy eigenvalues $E_n(\Phi)$ ($n \in \mathbb{Z}$). Show that the energy spectrum is periodic in $\Phi$ with period equal to the flux quantum $\Phi_0 = \dfrac{h}{q}$.
\item Derive the equilibrium electric current $I_n(\Phi) = \dfrac{q}{2\pi R}\langle\psi_n|\hat{v}_\phi|\psi_n\rangle$ carried by eigenstate $n$ using the kinetic velocity operator $\hat{v}_\phi = \dfrac{1}{m}(\hat{p}_\phi - qA_\phi)$, and verify the thermodynamic identity $I_n(\Phi) = -\dfrac{\partial E_n}{\partial\Phi}$. Describe the ground-state persistent current as a function of $\Phi/\Phi_0$.
\item Apply the gauge transformation $\tilde{\psi}(\phi) = \exp\!\left(-\dfrac{iq}{\hbar}\int_0^\phi \mathbf{A}\cdot d\mathbf{l}\right)\psi(\phi)$ to eliminate $\mathbf{A}$ locally from the Schrödinger equation. Explain why this transformation does not remove the physical effect of $\Phi$, and extract the resulting twisted boundary condition and Aharonov-Bohm phase $\gamma_{\mathrm{AB}}$.
\end{enumerate}
\end{problem}

\begin{hint}
Along the ring, $\hat{p}_\phi = -\dfrac{i\hbar}{R}\dfrac{\partial}{\partial\phi}$ and $qA_\phi = \dfrac{q\Phi}{2\pi R} = \dfrac{\hbar}{R}\dfrac{\Phi}{\Phi_0}$. In part (3), the gauge function $\chi(\phi) = \dfrac{\Phi}{2\pi}\phi$ is multi-valued around the non-simply-connected ring, so $\tilde{\psi}$ acquires a nontrivial phase factor after $\phi \to \phi + 2\pi$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Substituting $\hat{p}_\phi = -\dfrac{i\hbar}{R}\dfrac{\partial}{\partial\phi}$ and $A_\phi = \dfrac{\Phi}{2\pi R}$ into $\hat{H} = \dfrac{1}{2m}(\hat{p}_\phi - qA_\phi)^2$ yields
\begin{equation}
\hat{H} = \dfrac{1}{2mR^2}\left(-i\hbar\dfrac{\partial}{\partial\phi} - \dfrac{q\Phi}{2\pi}\right)^2.
\end{equation}
Because $\hat{H}$ commutes with $-i\hbar\partial_\phi$, the normalized single-valued eigenfunctions ($\psi_n(\phi + 2\pi) = \psi_n(\phi)$) are plane waves on the circle:
\begin{equation}
\psi_n(\phi) = \dfrac{1}{\sqrt{2\pi}}\,e^{in\phi}, \qquad n \in \mathbb{Z}.
\end{equation}
Acting with $\hat{H}$ gives the exact energy levels
\begin{equation}
E_n(\Phi) = \dfrac{\hbar^2}{2mR^2}\left(n - \dfrac{q\Phi}{2\pi\hbar}\right)^2 = \dfrac{\hbar^2}{2mR^2}\left(n - \dfrac{\Phi}{\Phi_0}\right)^2, \qquad \Phi_0 = \dfrac{2\pi\hbar}{q} = \dfrac{h}{q}.
\end{equation}
Shifting the enclosed flux by one flux quantum maps $E_n(\Phi + \Phi_0) = E_{n-1}(\Phi)$, simply relabeling $n \to n - 1$. Hence the full set of energy eigenvalues $\{E_n(\Phi)\}_{n\in\mathbb{Z}}$ is strictly periodic with period $\Phi_0 = h/q$, even though $\mathbf{B} = \mathbf{0}$ everywhere the particle moves.
\item The gauge-invariant kinetic velocity operator along the ring is $\hat{v}_\phi = \dfrac{1}{m}\left(-\dfrac{i\hbar}{R}\dfrac{\partial}{\partial\phi} - \dfrac{q\Phi}{2\pi R}\right)$, whose expectation value in $\psi_n$ is
\begin{equation}
\langle\psi_n|\hat{v}_\phi|\psi_n\rangle = \dfrac{\hbar}{mR}\left(n - \dfrac{\Phi}{\Phi_0}\right).
\end{equation}
The resulting electric current around the ring of circumference $2\pi R$ is
\begin{equation}
I_n(\Phi) = \dfrac{q}{2\pi R}\langle\psi_n|\hat{v}_\phi|\psi_n\rangle = \dfrac{q\hbar}{2\pi mR^2}\left(n - \dfrac{\Phi}{\Phi_0}\right).
\end{equation}
Differentiating $E_n(\Phi)$ with respect to $\Phi$ confirms
\begin{equation}
-\dfrac{\partial E_n}{\partial\Phi} = -\dfrac{\hbar^2}{2mR^2}\cdot 2\left(n - \dfrac{\Phi}{\Phi_0}\right)\left(-\dfrac{1}{\Phi_0}\right) = \dfrac{q\hbar}{2\pi mR^2}\left(n - \dfrac{\Phi}{\Phi_0}\right) = I_n(\Phi).
\end{equation}
In the ground state, $n$ takes the integer closest to $\Phi/\Phi_0$. For $0 < \Phi/\Phi_0 < \tfrac{1}{2}$, the ground state is $n = 0$, which carries a nonzero diamagnetic equilibrium persistent current $I_0(\Phi) = -\dfrac{q\hbar}{2\pi mR^2}\dfrac{\Phi}{\Phi_0}$; at the half-flux quantum $\Phi = \Phi_0/2$, the states $n = 0$ and $n = 1$ cross degenerately and the ground-state current jumps discontinuously, forming a periodic sawtooth wave in $\Phi$.
\item Defining $\tilde{\psi}(\phi) = e^{-i(\Phi/\Phi_0)\phi}\psi(\phi)$, the covariant derivative transforms as
\begin{equation}
\left(-i\hbar\dfrac{\partial}{\partial\phi} - \dfrac{q\Phi}{2\pi}\right)\psi(\phi) = e^{i(\Phi/\Phi_0)\phi}\left(-i\hbar\dfrac{\partial}{\partial\phi}\right)\tilde{\psi}(\phi),
\end{equation}
so $\tilde{\psi}(\phi)$ obeys the completely free-particle differential equation $-\dfrac{\hbar^2}{2mR^2}\dfrac{d^2\tilde{\psi}}{d\phi^2} = E\tilde{\psi}$. However, because the ring is not simply connected, the gauge factor $e^{-i(\Phi/\Phi_0)\phi}$ is not single-valued unless $\Phi/\Phi_0 \in \mathbb{Z}$. Single-valuedness of the physical wavefunction $\psi(\phi + 2\pi) = \psi(\phi)$ therefore imposes the twisted boundary condition
\begin{equation}
\tilde{\psi}(\phi + 2\pi) = e^{-i\gamma_{\mathrm{AB}}}\,\tilde{\psi}(\phi), \qquad \gamma_{\mathrm{AB}} = \dfrac{q}{\hbar}\oint_{\mathrm{ring}} \mathbf{A}\cdot d\mathbf{l} = \dfrac{q\Phi}{\hbar} = 2\pi\dfrac{\Phi}{\Phi_0}.
\end{equation}
Solving $\tilde{\psi}(\phi) \propto e^{ik\phi}$ with $e^{2\pi i k} = e^{-i\gamma_{\mathrm{AB}}}$ forces $k = n - \Phi/\Phi_0$ ($n \in \mathbb{Z}$), recovering the exact flux-dependent spectrum $E_n(\Phi)$ and demonstrating that the holonomy $\gamma_{\mathrm{AB}} \bmod 2\pi$ is a gauge-invariant topological observable.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Aharonov-Bohm Effect', 'Gauge Theory'],
    status: 'published',
    createdAt: '2027-02-08T03:00:00.000Z',
    updatedAt: '2027-02-08T03:00:00.000Z',
  },
  {
    id: 'ps-080-born-scattering-yukawa-optical-theorem',
    setCode: 'PS-080',
    title: r`First Born Scattering for the Yukawa Potential, Rutherford Limit & the Optical Theorem`,
    date: '2027-02-09',
    discipline: 'Advanced Physics',
    difficulty: 'Research',
    sourceNote: 'Quantum Mechanics · Quantum Scattering Theory',
    summary: r`Evaluating the first Born scattering amplitude and differential cross section for the screened Yukawa potential $V(r) = V_0 e^{-\mu r}/r$, recovering the exact Rutherford formula as $\mu \to 0^+$, integrating to obtain the total Born cross section, proving the Optical Theorem via partial waves, and resolving why first Born alone appears to violate unitarity.`,
    bodyTex: r`\section{Born Approximation, Partial Waves & Unitarity}

\begin{problem}[Yukawa Scattering & the Optical Theorem Paradox]
A nonrelativistic particle of mass $m$ and wavevector $\mathbf{k}_i$ ($|\mathbf{k}_i| = k$, energy $E = \dfrac{\hbar^2 k^2}{2m}$) scatters elastically to wavevector $\mathbf{k}_f$ ($|\mathbf{k}_f| = k$, scattering angle $\theta$) from a Yukawa potential
\begin{equation}
V(r) = V_0\,\dfrac{e^{-\mu r}}{r}, \qquad \mu > 0.
\end{equation}
\begin{enumerate}
\item Using the first Born approximation $f_B(\theta) = -\dfrac{m}{2\pi\hbar^2}\int e^{-i\mathbf{q}\cdot\mathbf{r}} V(r)\,d^3r$ where $\mathbf{q} = \mathbf{k}_f - \mathbf{k}_i$ ($q = 2k\sin(\theta/2)$), compute $f_B(\theta)$ and the differential cross section $\dfrac{d\sigma_B}{d\Omega}$. Show that taking $\mu \to 0^+$ reproduces the exact Rutherford cross section $\dfrac{d\sigma}{d\Omega} = \left(\dfrac{V_0}{4E}\right)^2\dfrac{1}{\sin^4(\theta/2)}$.
\item Integrate $\dfrac{d\sigma_B}{d\Omega}$ over all solid angles to derive the closed-form total Born cross section
\begin{equation}
\sigma_{\mathrm{tot}}^{\mathrm{B}} = \dfrac{16\pi m^2 V_0^2}{\hbar^4 \mu^2 (4k^2 + \mu^2)}.
\end{equation}
\item From the exact partial-wave expansion $f(\theta) = \dfrac{1}{k}\sum_{l=0}^{\infty}(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(\cos\theta)$ for elastic scattering (real phase shifts $\delta_l$), prove the Optical Theorem:
\begin{equation}
\sigma_{\mathrm{tot}} = \dfrac{4\pi}{k}\operatorname{Im} f(0).
\end{equation}
Finally, explain the apparent paradox that $\operatorname{Im} f_B(0) = 0$ while $\sigma_{\mathrm{tot}}^{\mathrm{B}} > 0$, and describe how unitarity is restored order by order in the Born series.
\end{enumerate}
\end{problem}

\begin{hint}
Align the polar axis of $\mathbf{r}$ along $\mathbf{q}$ so $\mathbf{q}\cdot\mathbf{r} = qr\cos\vartheta$; integrating over $\cos\vartheta \in [-1, 1]$ gives $\frac{2\sin(qr)}{qr}$. For part (2), substitute $u = 4k^2\sin^2(\theta/2) = 2k^2(1-\cos\theta)$. For part (3), use Legendre orthogonality $\int_{-1}^1 P_l(x)P_{l'}(x)\,dx = \frac{2}{2l+1}\delta_{ll'}$ and $P_l(1) = 1$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Aligning spherical coordinates with the polar axis along $\mathbf{q}$:
\begin{align}
f_B(\theta) &= -\dfrac{m V_0}{2\pi\hbar^2}\int_0^{2\pi} d\varphi \int_0^\infty r^2\,dr\,\dfrac{e^{-\mu r}}{r}\int_{-1}^{1} e^{-iqr x}\,dx \\
&= -\dfrac{m V_0}{\hbar^2}\int_0^\infty r e^{-\mu r}\cdot\dfrac{2\sin(qr)}{qr}\,dr = -\dfrac{2mV_0}{\hbar^2 q}\operatorname{Im}\int_0^\infty e^{-(\mu - iq)r}\,dr \\
&= -\dfrac{2mV_0}{\hbar^2 q}\operatorname{Im}\!\left(\dfrac{1}{\mu - iq}\right) = -\dfrac{2mV_0}{\hbar^2(q^2 + \mu^2)}.
\end{align}
Substituting $q = 2k\sin(\theta/2)$ yields the differential cross section
\begin{equation}
\dfrac{d\sigma_B}{d\Omega} = |f_B(\theta)|^2 = \left(\dfrac{2mV_0}{\hbar^2}\right)^2\dfrac{1}{\bigl(4k^2\sin^2(\theta/2) + \mu^2\bigr)^2}.
\end{equation}
In the unscreened Coulomb limit $\mu \to 0^+$ (for $\theta \ne 0$), using $E = \dfrac{\hbar^2 k^2}{2m}$ gives $\dfrac{2mV_0}{4\hbar^2 k^2} = \dfrac{V_0}{4E}$, so
\begin{equation}
\lim_{\mu \to 0^+}\dfrac{d\sigma_B}{d\Omega} = \left(\dfrac{V_0}{4E}\right)^2\dfrac{1}{\sin^4(\theta/2)},
\end{equation}
which matches both the classical and exact quantum Rutherford cross sections.
\item Integrating over $d\Omega = \sin\theta\,d\theta\,d\phi$ and substituting $u = 4k^2\sin^2(\theta/2) = 2k^2(1 - \cos\theta)$ (so $du = 2k^2\sin\theta\,d\theta$ with $u \in [0, 4k^2]$):
\begin{align}
\sigma_{\mathrm{tot}}^{\mathrm{B}} &= 2\pi\left(\dfrac{2mV_0}{\hbar^2}\right)^2 \dfrac{1}{2k^2}\int_0^{4k^2}\dfrac{du}{(u + \mu^2)^2} \\
&= \dfrac{4\pi m^2 V_0^2}{\hbar^4 k^2}\left[-\dfrac{1}{u + \mu^2}\right]_0^{4k^2} = \dfrac{4\pi m^2 V_0^2}{\hbar^4 k^2}\left(\dfrac{1}{\mu^2} - \dfrac{1}{4k^2 + \mu^2}\right) \\
&= \dfrac{16\pi m^2 V_0^2}{\hbar^4 \mu^2(4k^2 + \mu^2)}.
\end{align}
\item Integrating $|f(\theta)|^2$ over solid angle and using $\int_{-1}^1 P_l(x)P_{l'}(x)\,dx = \dfrac{2}{2l+1}\delta_{ll'}$ gives
\begin{align}
\sigma_{\mathrm{tot}} &= 2\pi\int_{-1}^{1}\left|\dfrac{1}{k}\sum_{l=0}^{\infty}(2l+1)e^{i\delta_l}\sin\delta_l\,P_l(x)\right|^2 dx \\
&= \dfrac{2\pi}{k^2}\sum_{l=0}^{\infty}(2l+1)^2\sin^2\delta_l\cdot\dfrac{2}{2l+1} = \dfrac{4\pi}{k^2}\sum_{l=0}^{\infty}(2l+1)\sin^2\delta_l.
\end{align}
Meanwhile, in the forward direction ($\theta = 0$, where $P_l(1) = 1$):
\begin{equation}
\operatorname{Im} f(0) = \operatorname{Im}\left[\dfrac{1}{k}\sum_{l=0}^{\infty}(2l+1)(\cos\delta_l + i\sin\delta_l)\sin\delta_l\right] = \dfrac{1}{k}\sum_{l=0}^{\infty}(2l+1)\sin^2\delta_l.
\end{equation}
Comparing the two expressions establishes the Optical Theorem $\sigma_{\mathrm{tot}} = \dfrac{4\pi}{k}\operatorname{Im} f(0)$.

For any real central potential, $f_B(\theta)$ is purely real, so $\operatorname{Im} f_B(0) = 0$ even though $\sigma_{\mathrm{tot}}^{\mathrm{B}} > 0$. This is not a contradiction: expanding $f = f^{(1)} + f^{(2)} + \cdots$ in powers of the potential strength $V_0$, we have $f^{(1)} = f_B = O(V_0)$ and $\sigma_{\mathrm{tot}} = \int |f^{(1)}|^2\,d\Omega + O(V_0^3) = O(V_0^2)$. Thus the Optical Theorem at $O(V_0^2)$ does not connect $\sigma_{\mathrm{tot}}^{\mathrm{B}}$ to $\operatorname{Im} f^{(1)}(0)$, but instead equates it to the imaginary part of the second-order Born amplitude:
\begin{equation}
\sigma_{\mathrm{tot}}^{\mathrm{B}} = \int |f^{(1)}(\Omega)|^2\,d\Omega = \dfrac{4\pi}{k}\operatorname{Im} f^{(2)}(0).
\end{equation}
Unitarity is therefore satisfied consistently order by order once the second Born term is retained.
\end{enumerate}
\end{solution}`,
    tags: ['Quantum Mechanics', 'Born Approximation', 'Optical Theorem'],
    status: 'published',
    createdAt: '2027-02-09T03:00:00.000Z',
    updatedAt: '2027-02-09T03:00:00.000Z',
  },
  {
    id: 'ps-081-winkler-dissolved-oxygen-iodometry',
    setCode: 'PS-081',
    title: r`Winkler Dissolved Oxygen Determination, Iodometric Redox Stoichiometry & Azide Modification`,
    date: '2027-02-10',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Analytical Chemistry · Redox Titrimetry & Interferences',
    summary: r`Balancing the three-stage Winkler fixation and iodometric titration cascade for dissolved $\ce{O2}$, quantifying dissolved oxygen concentration from thiosulfate back-titration data, and analyzing catalytic nitrite interference and its elimination by the Alsterberg sodium azide modification.`,
    bodyTex: r`\section{Redox Fixation & Analytical Iodometry}

\begin{problem}[The Winkler Method & Nitrite Interference Analysis]
Dissolved molecular oxygen in natural water is quantified by the classic Winkler titration. A $250.0\;\mathrm{mL}$ water sample is treated sequentially with excess $\ce{MnSO4}$ and an alkaline $\ce{KI/NaOH}$ reagent, precipitating brown manganese(IV) oxyhydroxide $\ce{MnO(OH)2(s)}$. After acidification with excess $\ce{H2SO4}$, the precipitate dissolves and oxidizes iodide to iodine ($\ce{I2}$), which is immediately titrated to a starch endpoint using $18.40\;\mathrm{mL}$ of standardized $0.01250\;\mathrm{mol\,L^{-1}}$ $\ce{Na2S2O3}$. (Take $M(\ce{O2}) = 32.00\;\mathrm{g\,mol^{-1}}$.)
\begin{enumerate}
\item Write balanced net ionic equations for all three sequential steps (alkaline fixation of $\ce{O2}$ by $\ce{Mn^{2+}}$, acidic oxidation of $\ce{I-}$ by $\ce{MnO(OH)2}$, and thiosulfate titration of $\ce{I2}$), and show that $1\;\mathrm{mol}\;\ce{O2}$ corresponds stoichiometrically to exactly $4\;\mathrm{mol}\;\ce{S2O3^{2-}}$.
\item Calculate the dissolved oxygen concentration in the water sample in both $\mathrm{mol\,L^{-1}}$ and $\mathrm{mg\;\ce{O2}\,L^{-1}}$.
\item Nitrite ions ($\ce{NO2-}$) interfere positively with the Winkler determination because nitrous acid oxidizes $\ce{I-}$ to $\ce{I2}$ and $\ce{NO(g)}$ upon acidification, and $\ce{NO}$ can even be re-oxidized by atmospheric $\ce{O2}$ to regenerate $\ce{NO2}$ catalytically.
\begin{enumerate}
\item Write balanced equations for the single-pass acidic reaction between $\ce{HNO2}$ and $\ce{I-}$, and for the Alsterberg azide modification in which $\ce{NaN3}$ (as $\ce{HN3}$ in acid) destroys $\ce{HNO2}$ to yield $\ce{N2(g)}$, $\ce{N2O(g)}$, and $\ce{H2O}$.
\item Suppose an untreated sample contains $[\ce{NO2-}] = 4.00 \times 10^{-5}\;\mathrm{mol\,L^{-1}}$ and reacts stoichiometrically once with $\ce{I-}$ (without atmospheric cycling). Compute the resulting positive error in the apparent dissolved oxygen concentration in $\mathrm{mg\;\ce{O2}\,L^{-1}}$.
\end{enumerate}
\end{enumerate}
\end{problem}

\begin{hint}
Track oxidation numbers carefully: $\ce{O2}$ ($0 \to -2$, $4e^-$ per $\ce{O2}$) oxidizes two $\ce{Mn^{2+}}$ ions ($+2 \to +4$, $2e^-$ each). Each $\ce{Mn(IV)}$ then liberates $1\;\ce{I2}$ ($2e^-$), and each $\ce{I2}$ consumes $2\;\ce{S2O3^{2-}}$ ($+2 \to +2.5$ average sulfur oxidation state in $\ce{S4O6^{2-}}$).
\end{hint}

\begin{solution}
\begin{enumerate}
\item The three balanced net ionic reactions are:
\begin{align}
\text{Fixation (alkaline):}\quad &\ce{2 Mn^{2+}(aq) + O2(aq) + 4 OH-(aq) -> 2 MnO(OH)2(s)} \\
\text{Acidification:}\quad &\ce{MnO(OH)2(s) + 2 I-(aq) + 4 H+(aq) -> Mn^{2+}(aq) + I2(aq) + 3 H2O(l)} \\
\text{Titration:}\quad &\ce{I2(aq) + 2 S2O3^{2-}(aq) -> 2 I-(aq) + S4O6^{2-}(aq)}
\end{align}
Combining the stoichiometric ratios across the three steps:
\begin{equation}
1\;\ce{O2} \longrightarrow 2\;\ce{MnO(OH)2} \longrightarrow 2\;\ce{I2} \longrightarrow 4\;\ce{S2O3^{2-}},
\end{equation}
which matches electron conservation directly because reducing $1\;\mathrm{mol}\;\ce{O2}$ to $2\;\mathrm{mol}\;\ce{O^{2-}}$ transfers $4\;\mathrm{mol}\;e^-$, while oxidizing $1\;\mathrm{mol}\;\ce{S2O3^{2-}}$ to $\tfrac{1}{2}\;\mathrm{mol}\;\ce{S4O6^{2-}}$ transfers $1\;\mathrm{mol}\;e^-$.
\item The moles of thiosulfate consumed are
\begin{equation}
n(\ce{S2O3^{2-}}) = (0.01250\;\mathrm{mol\,L^{-1}})(0.01840\;\mathrm{L}) = 2.300 \times 10^{-4}\;\mathrm{mol}.
\end{equation}
Hence the moles of dissolved $\ce{O2}$ in the $0.2500\;\mathrm{L}$ sample are
\begin{equation}
n(\ce{O2}) = \dfrac{1}{4}\,n(\ce{S2O3^{2-}}) = 5.750 \times 10^{-5}\;\mathrm{mol}.
\end{equation}
Dividing by $V = 0.2500\;\mathrm{L}$ gives the molar and mass concentrations:
\begin{align}
[\ce{O2}] &= \dfrac{5.750 \times 10^{-5}\;\mathrm{mol}}{0.2500\;\mathrm{L}} = 2.300 \times 10^{-4}\;\mathrm{mol\,L^{-1}}, \\
\rho(\ce{O2}) &= (2.300 \times 10^{-4}\;\mathrm{mol\,L^{-1}})(32.00\;\mathrm{g\,mol^{-1}})(1000\;\mathrm{mg\,g^{-1}}) = 7.360\;\mathrm{mg\;\ce{O2}\,L^{-1}}.
\end{align}
\item
\begin{enumerate}
\item In acidic solution, $\ce{HNO2}$ ($\mathrm{N}: +3 \to +2$ in $\ce{NO}$) oxidizes $\ce{I-}$ according to
\begin{equation}
\ce{2 HNO2(aq) + 2 I-(aq) + 2 H+(aq) -> 2 NO(g) + I2(aq) + 2 H2O(l)}.
\end{equation}
Adding sodium azide ($\ce{NaN3}$) to the alkaline iodide reagent ensures that upon acidification, $\ce{HN3}$ quantitatively destroys $\ce{HNO2}$ before it can oxidize $\ce{I-}$:
\begin{equation}
\ce{HN3(aq) + HNO2(aq) -> N2(g) + N2O(g) + H2O(l)}.
\end{equation}
\item From the single-pass reaction, $2\;\mathrm{mol}\;\ce{NO2-}$ generates $1\;\mathrm{mol}\;\ce{I2}$, which consumes $2\;\mathrm{mol}\;\ce{S2O3^{2-}}$, equivalent to $\tfrac{1}{2}\;\mathrm{mol}$ of apparent $\ce{O2}$. Thus $1\;\mathrm{mol}\;\ce{NO2-} \equiv \tfrac{1}{4}\;\mathrm{mol}\;\ce{O2}$, and the apparent dissolved oxygen error is
\begin{align}
\Delta[\ce{O2}]_{\mathrm{app}} &= \dfrac{1}{4}(4.00 \times 10^{-5}\;\mathrm{mol\,L^{-1}}) = 1.00 \times 10^{-5}\;\mathrm{mol\,L^{-1}}, \\
\Delta\rho(\ce{O2})_{\mathrm{app}} &= (1.00 \times 10^{-5}\;\mathrm{mol\,L^{-1}})(32.00\;\mathrm{g\,mol^{-1}})(1000\;\mathrm{mg\,g^{-1}}) = +0.320\;\mathrm{mg\;\ce{O2}\,L^{-1}}.
\end{align}
\end{enumerate}
\end{enumerate}
\end{solution}`,
    tags: ['Analytical Chemistry', 'Iodometry', 'IChO'],
    status: 'published',
    createdAt: '2027-02-10T03:00:00.000Z',
    updatedAt: '2027-02-10T03:00:00.000Z',
  },
  {
    id: 'ps-082-haber-bosch-thermodynamics-equilibrium-yield',
    setCode: 'PS-082',
    title: r`Haber-Bosch Ammonia Synthesis: Thermodynamic Crossover, Optimal Feed Ratio & High-Pressure Yield`,
    date: '2027-02-11',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Physical Chemistry · Chemical Equilibrium & Thermodynamics',
    summary: r`Evaluating $\Delta_r H^\circ$, $\Delta_r S^\circ$, and $K_p(T)$ for $\ce{N2 + 3 H2 <=> 2 NH3}$, proving that a $1:3$ stoichiometric feed maximizes the equilibrium ammonia mole fraction at fixed $(T,P)$, and solving the exact quartic-reduced quadratic yield equation at $700\;\mathrm{K}$ and $200\;\mathrm{bar}$.`,
    bodyTex: r`\section{Industrial Chemical Equilibria & Yield Optimization}

\begin{problem}[Exact Equilibrium Yield & Feed Optimization in the Haber-Bosch Process]
Consider the gas-phase ammonia synthesis reaction (standard pressure $P^\circ = 1\;\mathrm{bar}$, ideal-gas behavior):
\begin{equation}
\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}.
\end{equation}
Standard thermodynamic data at $T_1 = 298.15\;\mathrm{K}$ are $\Delta_f H^\circ(\ce{NH3, g}) = -45.90\;\mathrm{kJ\,mol^{-1}}$, $S^\circ(\ce{N2, g}) = 191.61\;\mathrm{J\,mol^{-1}\,K^{-1}}$, $S^\circ(\ce{H2, g}) = 130.68\;\mathrm{J\,mol^{-1}\,K^{-1}}$, and $S^\circ(\ce{NH3, g}) = 192.77\;\mathrm{J\,mol^{-1}\,K^{-1}}$.
\begin{enumerate}
\item Compute $\Delta_r H^\circ$, $\Delta_r S^\circ$, $\Delta_r G^\circ$, and $K_p$ at $298.15\;\mathrm{K}$. Assuming $\Delta_r H^\circ$ and $\Delta_r S^\circ$ are approximately temperature-independent, determine the inversion temperature $T^*$ at which $K_p(T^*) = 1$, and evaluate $K_p$ at an industrial reactor temperature of $T_2 = 700\;\mathrm{K}$.
\item For an arbitrary reactant mixture at equilibrium with total pressure $P$ and ammonia mole fraction $y = x_{\ce{NH3}}$ (so $x_{\ce{N2}} + x_{\ce{H2}} = 1 - y$), prove that $y$ is maximized at fixed $T$ and $P$ when the feed maintains the stoichiometric ratio $x_{\ce{H2}} / x_{\ce{N2}} = 3$.
\item For the optimal $1:3$ stoichiometric feed, show that the equilibrium constant satisfies
\begin{equation}
K_p = \dfrac{256}{27}\,\dfrac{y^2}{(1 - y)^4\,(P/P^\circ)^2},
\end{equation}
and solve for the exact equilibrium mole fraction $y$ of $\ce{NH3}$ at $T_2 = 700\;\mathrm{K}$ and $P = 200\;\mathrm{bar}$.
\end{enumerate}
\end{problem}

\begin{hint}
For part (2), rewrite $K_p (P/P^\circ)^2 = \dfrac{y^2}{x_{\ce{N2}} x_{\ce{H2}}^3}$: maximizing $y$ at fixed $K_p(P/P^\circ)^2$ is equivalent to maximizing the product $x_{\ce{N2}} x_{\ce{H2}}^3$ subject to $x_{\ce{N2}} + x_{\ce{H2}} = 1 - y$. For part (3), take the square root first to reduce the quartic to a simple quadratic in $y$ via $u = \dfrac{y}{(1-y)^2}$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item At $T_1 = 298.15\;\mathrm{K}$:
\begin{align}
\Delta_r H^\circ &= 2(-45.90\;\mathrm{kJ\,mol^{-1}}) = -91.80\;\mathrm{kJ\,mol^{-1}}, \\
\Delta_r S^\circ &= 2(192.77) - 191.61 - 3(130.68) = -198.11\;\mathrm{J\,mol^{-1}\,K^{-1}}, \\
\Delta_r G^\circ(298.15\;\mathrm{K}) &= -91.80 - (298.15)(-0.19811) = -32.73\;\mathrm{kJ\,mol^{-1}}.
\end{align}
Using $R = 8.31446\;\mathrm{J\,mol^{-1}\,K^{-1}}$:
\begin{equation}
K_p(298.15\;\mathrm{K}) = \exp\!\left(-\dfrac{\Delta_r G^\circ}{R T_1}\right) = \exp\!\left(\dfrac{32734}{8.31446 \times 298.15}\right) = e^{13.205} \approx 5.43 \times 10^5.
\end{equation}
With constant $\Delta_r H^\circ$ and $\Delta_r S^\circ$, $K_p(T^*) = 1$ occurs when $\Delta_r G^\circ(T^*) = 0$:
\begin{equation}
T^* = \dfrac{\Delta_r H^\circ}{\Delta_r S^\circ} = \dfrac{-91800\;\mathrm{J\,mol^{-1}}}{-198.11\;\mathrm{J\,mol^{-1}\,K^{-1}}} \approx 463.4\;\mathrm{K} \quad (190.2^\circ\mathrm{C}).
\end{equation}
At $T_2 = 700\;\mathrm{K}$:
\begin{align}
\Delta_r G^\circ(700\;\mathrm{K}) &= -91.80 - 700(-0.19811) = +46.88\;\mathrm{kJ\,mol^{-1}}, \\
K_p(700\;\mathrm{K}) &= \exp\!\left(-\dfrac{46877}{8.31446 \times 700}\right) = e^{-8.0543} \approx 3.177 \times 10^{-4}.
\end{align}
\item From $K_p = \dfrac{y^2}{x_{\ce{N2}} x_{\ce{H2}}^3 (P/P^\circ)^2}$, let $x_{\ce{N2}} = \alpha(1 - y)$ and $x_{\ce{H2}} = (1 - \alpha)(1 - y)$ with $0 < \alpha < 1$. Then
\begin{equation}
\dfrac{y^2}{(1 - y)^4} = K_p\left(\dfrac{P}{P^\circ}\right)^2 \alpha(1 - \alpha)^3.
\end{equation}
Because $g(y) = \dfrac{y^2}{(1 - y)^4}$ is strictly increasing on $y \in (0, 1)$, maximizing $y$ is equivalent to maximizing $f(\alpha) = \alpha(1 - \alpha)^3$. Setting
\begin{equation}
f'(\alpha) = (1 - \alpha)^3 - 3\alpha(1 - \alpha)^2 = (1 - \alpha)^2(1 - 4\alpha) = 0
\end{equation}
gives the unique interior maximum at $\alpha = \dfrac{1}{4}$, where $1 - \alpha = \dfrac{3}{4}$ and $x_{\ce{H2}}/x_{\ce{N2}} = 3$.
\item Substituting $x_{\ce{N2}} = \dfrac{1 - y}{4}$ and $x_{\ce{H2}} = \dfrac{3(1 - y)}{4}$ into $K_p$ yields
\begin{equation}
K_p = \dfrac{y^2}{\left(\dfrac{1-y}{4}\right)\left(\dfrac{3(1-y)}{4}\right)^3 (P/P^\circ)^2} = \dfrac{256}{27}\,\dfrac{y^2}{(1 - y)^4 (P/P^\circ)^2}.
\end{equation}
Define $u = \dfrac{y}{(1 - y)^2} = \sqrt{\dfrac{27}{256}\,K_p}\cdot\dfrac{P}{P^\circ}$. At $T_2 = 700\;\mathrm{K}$ and $P = 200\;\mathrm{bar}$:
\begin{equation}
u = \sqrt{\dfrac{27}{256}(3.177 \times 10^{-4})} \times 200 = (5.789 \times 10^{-3}) \times 200 = 1.158.
\end{equation}
Rearranging $u(1 - y)^2 = y$ into the quadratic $u y^2 - (2u + 1)y + u = 0$ and selecting the physical root $y \in (0, 1)$:
\begin{equation}
y = \dfrac{2u + 1 - \sqrt{4u + 1}}{2u} = 1 + \dfrac{1 - \sqrt{4(1.158) + 1}}{2(1.158)} = 1 - \dfrac{1.373}{2.316} \approx 0.407.
\end{equation}
Thus at $700\;\mathrm{K}$ and $200\;\mathrm{bar}$, the equilibrium gas mixture contains $40.7\;\mathrm{mol\%}$ $\ce{NH3}$, illustrating how high pressure compensates for the unfavorable high-temperature $K_p$ necessitated by kinetic activation barriers.
\end{enumerate}
\end{solution}`,
    tags: ['Physical Chemistry', 'Chemical Equilibrium', 'IChO'],
    status: 'published',
    createdAt: '2027-02-11T03:00:00.000Z',
    updatedAt: '2027-02-11T03:00:00.000Z',
  },
  {
    id: 'ps-083-coordination-substitution-trans-effect-eigen-wilkins',
    setCode: 'PS-083',
    title: r`Square-Planar $\ce{Pt(II)}$ Trans Effect & Eigen-Wilkins Octahedral Interchange Kinetics`,
    date: '2027-02-12',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Inorganic Chemistry · Coordination Kinetics & Stereoselectivity',
    summary: r`Interpreting the two-term associative rate law in square-planar $\ce{Pt(II)}$ substitution, designing stereoselective routes to cis-platin and trans-platin using the kinetic trans effect, and extracting $K_{\mathrm{os}}$ and $k_i$ from the Eigen-Wilkins dissociative interchange ($I_d$) rate law.`,
    bodyTex: r`\section{Inorganic Reaction Mechanisms & Substitution Kinetics}

\begin{problem}[Trans-Effect Synthesis of $\ce{Pt(II)}$ Isomers & Octahedral Eigen-Wilkins Kinetics]
\begin{enumerate}
\item Ligand substitution in square-planar $d^8$ $\ce{Pt(II)}$ complexes, $\ce{[PtL3X] + Y -> [PtL3Y] + X}$, obeys the experimental pseudo-first-order rate law $k_{\mathrm{obs}} = k_1 + k_2[\ce{Y}]$ with negative activation entropy ($\Delta S^\ddagger < 0$) and negative activation volume ($\Delta V^\ddagger < 0$). Explain the mechanistic origin of both terms ($k_1$ and $k_2$) and the signs of $\Delta S^\ddagger$ and $\Delta V^\ddagger$.
\item Starting from $\ce{[PtCl4]^{2-}}$ (using $\ce{NH3}$) and from $\ce{[Pt(NH3)4]^{2+}}$ (using $\ce{Cl-}$), devise stereoselective two-step syntheses of \emph{cis}-$\ce{[Pt(NH3)2Cl2]}$ (cisplatin) and \emph{trans}-$\ce{[Pt(NH3)2Cl2]}$ (transplatin). Account for the trans-effect ordering $\ce{Cl-} > \ce{NH3}$ and explain why $\pi$-acceptor ligands such as $\ce{CO}$ and $\ce{C2H4}$ stand at the top of the kinetic trans-effect series.
\item Octahedral anation of $\ce{[Ni(H2O)6]^{2+}}$ by an anionic ligand $\ce{L-}$ proceeds via the Eigen-Wilkins dissociative interchange ($I_d$) mechanism:
\begin{equation}
\ce{[Ni(H2O)6]^{2+} + L- <=>[\;K_{\mathrm{os}}\;] \{[Ni(H2O)6]^{2+}\cdots L-\} ->[\;k_i\;] [Ni(H2O)5L]+ + H2O},
\end{equation}
where outer-sphere ion-pair formation is rapid compared to interchange. Derive the exact expression for the pseudo-first-order rate constant $k_{\mathrm{obs}}$ under excess $[\ce{L-}]$. Given $k_{\mathrm{obs}} = 2.00 \times 10^3\;\mathrm{s^{-1}}$ at $[\ce{L-}] = 0.010\;\mathrm{mol\,L^{-1}}$ and $k_{\mathrm{obs}} = 6.00 \times 10^3\;\mathrm{s^{-1}}$ at $[\ce{L-}] = 0.050\;\mathrm{mol\,L^{-1}}$, determine $K_{\mathrm{os}}$ and $k_i$, and compare $k_i$ against the water-exchange rate constant $k_{\mathrm{ex}} \approx 3.2 \times 10^4\;\mathrm{s^{-1}}$ of $\ce{[Ni(H2O)6]^{2+}}$.
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), remember the solvent $\ce{S}$ is always present in constant excess and can itself act as an entering nucleophile before rapid displacement by $\ce{Y}$. For part (3), write the total nickel(II) reactant balance $[\ce{Ni}]_{\mathrm{tot}} = [\ce{Ni(H2O)6^{2+}}] + [\text{ion pair}]$, express the rate as $k_i[\text{ion pair}] = k_{\mathrm{obs}}[\ce{Ni}]_{\mathrm{tot}}$, and invert to form a linear plot of $1/k_{\mathrm{obs}}$ vs $1/[\ce{L-}]$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Square-planar $16$-electron $\ce{Pt(II)}$ complexes react predominantly via an associative ($A$ or $I_a$) mechanism passing through a $5$-coordinate, $18$-electron trigonal bipyramidal (TBP) intermediate/transition state in which the entering ligand ($\ce{Y}$), leaving ligand ($\ce{X}$), and trans-directing ligand ($\ce{T}$) occupy the three equatorial positions. The two terms in the rate law arise from parallel associative pathways:
\begin{itemize}
\item The $k_2[\ce{Y}]$ pathway corresponds to direct associative attack of $\ce{Y}$ on $\ce{[PtL3X]}$.
\item The $[\ce{Y}]$-independent $k_1$ pathway corresponds to rate-determining associative attack of a coordinating solvent molecule $\ce{S}$ to form $\ce{[PtL3S]}$ (displacing $\ce{X}$), followed by rapid displacement of $\ce{S}$ by $\ce{Y}$. Because $[\ce{S}]$ is constant, $k_1 = k_S[\ce{S}]$.
\end{itemize}
Because two separate species combine into a more compact, ordered $5$-coordinate TBP transition state, both the entropy and molar volume decrease along the reaction coordinate, giving $\Delta S^\ddagger < 0$ and $\Delta V^\ddagger < 0$.
\item Because $\ce{Cl-}$ exerts a stronger kinetic trans effect than $\ce{NH3}$, the ligand positioned \emph{trans} to $\ce{Cl-}$ is labilized selectively:
\begin{itemize}
\item \textbf{Synthesis of cisplatin} (from $\ce{[PtCl4]^{2-}}$): First substitution of any $\ce{Cl-}$ by $\ce{NH3}$ gives $\ce{[Pt(NH3)Cl3]-}$. In this intermediate, two $\ce{Cl-}$ ligands are \emph{trans} to each other while one $\ce{Cl-}$ is \emph{trans} to $\ce{NH3}$. Because $\ce{Cl-} > \ce{NH3}$ in trans-directing power, the second $\ce{NH3}$ displaces one of the mutually \emph{trans} $\ce{Cl-}$ ligands, affording \emph{cis}-$\ce{[Pt(NH3)2Cl2]}$ selectively.
\item \textbf{Synthesis of transplatin} (from $\ce{[Pt(NH3)4]^{2+}}$): First substitution by $\ce{Cl-}$ gives $\ce{[Pt(NH3)3Cl]+}$. The $\ce{NH3}$ ligand \emph{trans} to $\ce{Cl-}$ is now strongly labilized relative to the two \emph{cis} $\ce{NH3}$ ligands, so the second $\ce{Cl-}$ enters \emph{trans} to the first, yielding \emph{trans}-$\ce{[Pt(NH3)2Cl2]}$.
\end{itemize}
The kinetic trans effect has two distinct origins: (i) the \textbf{ground-state trans influence}, where strong $\sigma$-donors ($\ce{H-}, \ce{CH3-}, \ce{PR3}$) share the same metal $p_x$ / $d_{x^2-y^2}$ orbital as the \emph{trans} leaving group $\ce{X}$, weakening the $\ce{Pt-X}$ bond; and (ii) \textbf{transition-state stabilization}, where strong $\pi$-acceptors ($\ce{CO}, \ce{C2H4}, \ce{CN-}$) sit in the equatorial plane of the electron-rich $5$-coordinate TBP transition state and withdraw excess electron density via $d_\pi \to \pi^*$ backbonding, dramatically lowering $\Delta G^\ddagger$.
\item Let $C_0 = [\ce{Ni(H2O)6^{2+}}] + [\text{OS}]$ be the total unreacted $\ce{Ni(II)}$ concentration, where $[\text{OS}] = K_{\mathrm{os}}[\ce{Ni(H2O)6^{2+}}][\ce{L-}]$. Solving for $[\text{OS}]$ gives
\begin{equation}
[\text{OS}] = \dfrac{K_{\mathrm{os}}[\ce{L-}]}{1 + K_{\mathrm{os}}[\ce{L-}]}\,C_0.
\end{equation}
Since the product formation rate is $\text{Rate} = k_i[\text{OS}] = k_{\mathrm{obs}} C_0$, the exact Eigen-Wilkins rate law is
\begin{equation}
k_{\mathrm{obs}} = \dfrac{k_i K_{\mathrm{os}}[\ce{L-}]}{1 + K_{\mathrm{os}}[\ce{L-}]} \implies \dfrac{1}{k_{\mathrm{obs}}} = \dfrac{1}{k_i} + \dfrac{1}{k_i K_{\mathrm{os}}}\dfrac{1}{[\ce{L-}]}.
\end{equation}
Substituting the two data points into the reciprocal equation:
\begin{align}
\dfrac{1}{2.00 \times 10^3} &= 5.00 \times 10^{-4}\;\mathrm{s} = \dfrac{1}{k_i} + \dfrac{100}{k_i K_{\mathrm{os}}}, \\
\dfrac{1}{6.00 \times 10^3} &= 1.667 \times 10^{-4}\;\mathrm{s} = \dfrac{1}{k_i} + \dfrac{20}{k_i K_{\mathrm{os}}}.
\end{align}
Subtracting the second equation from the first yields
\begin{equation}
3.333 \times 10^{-4}\;\mathrm{s} = \dfrac{80}{k_i K_{\mathrm{os}}} \implies k_i K_{\mathrm{os}} = 2.40 \times 10^5\;\mathrm{L\,mol^{-1}\,s^{-1}}.
\end{equation}
Substituting back into the second equation:
\begin{equation}
\dfrac{1}{k_i} = 1.667 \times 10^{-4} - \dfrac{20}{2.40 \times 10^5} = 1.667 \times 10^{-4} - 0.833 \times 10^{-4} = 8.333 \times 10^{-5}\;\mathrm{s},
\end{equation}
which gives
\begin{equation}
k_i = 1.20 \times 10^4\;\mathrm{s^{-1}}, \qquad K_{\mathrm{os}} = \dfrac{2.40 \times 10^5}{1.20 \times 10^4} = 20.0\;\mathrm{L\,mol^{-1}}.
\end{equation}
Because $k_i = 1.20 \times 10^4\;\mathrm{s^{-1}}$ is slightly smaller than (and of the same order as) $k_{\mathrm{ex}} \approx 3.2 \times 10^4\;\mathrm{s^{-1}}$ (roughly reflecting the statistical probability that $\ce{L-}$ rather than an adjacent solvent $\ce{H2O}$ enters the vacated coordination site), the rate is governed primarily by $\ce{Ni-OH2}$ bond breaking, confirming a dissociative interchange ($I_d$) mechanism.
\end{enumerate}
\end{solution}`,
    tags: ['Inorganic Chemistry', 'Coordination Kinetics', 'IChO'],
    status: 'published',
    createdAt: '2027-02-12T03:00:00.000Z',
    updatedAt: '2027-02-12T03:00:00.000Z',
  },
  {
    id: 'ps-084-robinson-annulation-wieland-miescher-stork-reduction',
    setCode: 'PS-084',
    title: r`Robinson Annulation to the Wieland-Miescher Ketone, Baldwin's Rules & Stork-Birch Trans-Decalin Control`,
    date: '2027-02-13',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Chemistry · Total Synthesis & Stereoelectronic Control',
    summary: r`Analyzing the regioselective Michael/aldol Robinson annulation of 2-methylcyclohexane-1,3-dione with methyl vinyl ketone via Baldwin's rules, explaining chemoselective ketalization of the Wieland-Miescher ketone, and rationalizing the exclusive formation of trans-decalones under dissolving-metal $\ce{Li/NH3}$ reduction.`,
    bodyTex: r`\section{Bicyclic Terpene Synthesis & Stereoelectronic Control}

\begin{problem}[Wieland-Miescher Ketone Synthesis & Dissolving-Metal Stereochemistry]
A classic route to the \emph{trans}-decalin AB-ring core of steroids and terpenoids begins with $2$-methylcyclohexane-$1,3$-dione ($\mathbf{A}$) and methyl vinyl ketone (MVK):

\chemdiagram{ps084-robinson-scheme}

\begin{enumerate}
\item Draw and identify the structures of triketone $\mathbf{B}$ and the bicyclic enone $\mathbf{C}$ (the Wieland-Miescher ketone, $8\mathrm{a}$-methyl-$3,4,8,8\mathrm{a}$-tetrahydronaphthalene-$1,6(2\mathrm{H},7\mathrm{H})$-dione). In Step (2), the side-chain methyl ketone of $\mathbf{B}$ can form two distinct enolates (internal $\ce{-CH2-}$ vs terminal $\ce{-CH3}$). Classify both possible intramolecular aldol closures under Baldwin's rules and explain why only $\mathbf{C}$ forms.
\item In Step (3), $\mathbf{C}$ contains two carbonyl groups (a saturated C1 ketone and an $\alpha,\beta$-unsaturated C6 enone). Explain why $1\;\mathrm{equiv}$ of ethylene glycol reacts chemoselectively at the C1 saturated ketone to give monoketal $\mathbf{D}$.
\item Step (4) reduces the $\alpha,\beta$-unsaturated ketone of $\mathbf{D}$ with $\ce{Li/NH3(l)}$ to furnish exclusively the \emph{trans}-fused decalone $\mathbf{E}$. Write the stepwise single-electron transfer mechanism and explain, using the Stork-Darling stereoelectronic principle, why protonation at the $\beta$-ring-junction carbon delivers the \emph{trans} ring fusion rather than the \emph{cis} isomer.
\item Explain how replacing the achiral base in Steps (1)--(2) with catalytic $(S)$-proline (the Hajos-Parrish-Eder-Sauer-Wiechert reaction) breaks the enantiotopic symmetry of the two carbonyl groups in prochiral triketone $\mathbf{B}$ to deliver enantioenriched $\mathbf{C}$.
\end{enumerate}
\end{problem}

\begin{hint}
Count the ring size formed when each side-chain enolate attacks one of the ring carbonyls of $\mathbf{B}$: the internal $\ce{-CH2-}$ gives a strained $4$-membered ring ($4$-exo-trig), whereas the terminal $\ce{-CH3}$ gives an unstrained $6$-membered ring ($6$-exo-trig). For Step (4), consider the geometry of the resonance-stabilized $\beta$-carbanion / radical anion: the $p$-orbital at the $\beta$-carbon must remain parallel to the enolate $\pi$-system during protonation.
\end{hint}

\begin{solution}
\chemdiagram{ps084-robinson-solution}

\begin{enumerate}
\item Deprotonation of the doubly activated C2 methine ($\mathrm{p}K_a \approx 5$) of $2$-methylcyclohexane-$1,3$-dione ($\mathbf{A}$) followed by conjugate (Michael) addition to MVK produces the symmetrical triketone $\mathbf{B}$: $2$-methyl-$2$-($3$-oxobutyl)cyclohexane-$1,3$-dione.

In Step (2), intramolecular aldol attack on one of the two ring carbonyls can proceed from two side-chain enolates:
\begin{itemize}
\item The internal $\ce{-CH2-}$ enolate would close via a \textbf{$4$-exo-trig} cyclization (technically allowed by Baldwin's rules for trigonal centers, yet severely disfavored thermodynamically and kinetically by cyclobutane angle and eclipsing strain, especially in reversible aldol equilibria).
\item The terminal $\ce{-CH3}$ enolate closes via an unstrained, highly favorable \textbf{$6$-exo-trig} cyclization onto one of the ring carbonyls to give a $\beta$-hydroxy ketone, which undergoes rapid $E1\mathrm{cb}$ dehydration to the conjugated bicyclic enone $\mathbf{C}$ (Wieland-Miescher ketone).
\end{itemize}
\item In $\mathbf{C}$, the C6 carbonyl is conjugated with the $\mathrm{C4a{=}C5}$ double bond: resonance donation $\ce{C=C-C=O <-> +C-C=C-O-}$ lowers the electrophilicity of the C6 carbonyl carbon and stabilizes the starting enone relative to its tetrahedral ketal (which breaks conjugation). By contrast, the saturated C1 ketone has no stabilizing conjugation, is more electrophilic, and relieves steric compression cleanly upon reversible acetalization, so $1\;\mathrm{equiv}$ of ethylene glycol selectively protects C1 to form monoketal $\mathbf{D}$.
\item Dissolving-metal reduction of the $\alpha,\beta$-unsaturated ketone in $\mathbf{D}$ proceeds by two sequential one-electron transfers from solvated electrons in $\ce{Li/NH3(l)}$:
\begin{align}
&\text{1. } \ce{C=C-C=O} + e^- \longrightarrow \text{radical anion } \bigl[\ce{^{\bullet}C-C=C-O^{-}}\bigr], \\
&\text{2. Protonation at }\beta\text{-C (by }t\text{-BuOH}/\ce{NH3}\text{) or second }e^-\text{ transfer to form the dianion }\bigl[\ce{^{-}C-C=C-O^{-}}\bigr], \\
&\text{3. Stereoselective }\beta\text{-protonation to give the }\Delta^{5,6}\text{-enolate, then }\alpha\text{-protonation upon }\ce{NH4Cl}\text{ quench.}
\end{align}
By the \textbf{Stork-Darling stereoelectronic rule}, the $\beta$-carbanion (or radical anion) must maintain continuous orbital overlap between its lone pair / singly occupied orbital and the adjacent enolate $\pi$-system in the transition state for protonation. Consequently, protonation occurs strictly \textbf{axially} with respect to the half-chair cyclohexenone ring. Two half-chair conformations exist: the \emph{trans}-like conformer (giving the chair-chair \emph{trans}-decalin upon axial protonation, with the angular C8a methyl group axial to both rings and minimal steric clashes) is lower in energy than the \emph{cis}-like conformer (which suffers severe $1,3$-diaxial and flagpole interactions in the transition state). Axial protonation of the lower-energy \emph{trans}-like conformer therefore yields the \emph{trans}-decalone $\mathbf{E}$ exclusively.
\item Triketone $\mathbf{B}$ possesses an internal mirror plane bisecting C2 and C5, making its two ring carbonyl carbons \textbf{enantiotopic}. Catalytic $(S)$-proline reacts with the side-chain methyl ketone to form a chiral enamine, while its carboxylic acid group forms a rigid intramolecular hydrogen bond to one specific enantiotopic ring carbonyl in a compact, chair-like Zimmerman-Traxler/Houk-List transition state. The two diastereomeric transition states (attacking the \emph{pro-R} vs \emph{pro-S} ring carbonyl) differ substantially in energy due to steric clash between the angular methyl group and the pyrrolidine ring, producing enantioenriched $(S)$-Wieland-Miescher ketone in high enantiomeric excess ($\mathrm{ee}$) via desymmetrization.
\end{enumerate}
\end{solution}`,
    tags: ['Organic Synthesis', 'Robinson Annulation', 'IChO'],
    status: 'published',
    createdAt: '2027-02-13T03:00:00.000Z',
    updatedAt: '2027-02-13T03:00:00.000Z',
  },
  {
    id: 'ps-085-integrated-spectroscopy-ms-ir-nmr-elucidation',
    setCode: 'PS-085',
    title: r`Integrated Spectroscopic Elucidation: Isotopic MS Patterns, IR Conjugation & NMR Deduction`,
    date: '2027-02-14',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'IChO Organic Spectroscopy · MS, IR & NMR Deduction',
    summary: r`Deducing the molecular formula and exact structure of an unknown brominated aromatic ester from $[M+1]^+$ and $[M+2]^+$ isotopic abundance ratios, characteristic acylium MS fragmentation, IR carbonyl shift, and $^1\mathrm{H}/^{13}\mathrm{C}$ NMR symmetry, followed by chemoselective Grignard and Suzuki-Miyaura transformations.`,
    bodyTex: r`\section{Integrated Organic Structure Determination}

\begin{problem}[Multi-Technique Elucidation & Chemoselective Reactivity of Compound $\mathbf{X}$]
An unknown organic liquid $\mathbf{X}$ gives the following analytical and spectroscopic data:
\begin{itemize}
\item \textbf{EI-MS}: Molecular ion cluster shows two equal-intensity peaks at $m/z = 228$ ($100\%$ of $M^+$) and $m/z = 230$ ($98\%$ of $M^+$), with an $[M+1]^+$ peak at $m/z = 229$ having intensity $9.9\%$ relative to $m/z = 228$. Major fragment doublets (each $\approx 1:1$) appear at $m/z = 200/202$, $m/z = 183/185$ (base peak), and $m/z = 155/157$.
\item \textbf{IR (neat)}: Strong sharp band at $1722\;\mathrm{cm^{-1}}$; strong bands at $1274$ and $1105\;\mathrm{cm^{-1}}$; aromatic ring band at $1590\;\mathrm{cm^{-1}}$; strong out-of-plane $\ce{C-H}$ bending band at $848\;\mathrm{cm^{-1}}$; no broad absorption above $3100\;\mathrm{cm^{-1}}$.
\item \textbf{$^1\mathrm{H}$ NMR ($400\;\mathrm{MHz}$, $\ce{CDCl3}$)}: $\delta\;7.90$ ($2\mathrm{H}$, apparent d, $J = 8.6\;\mathrm{Hz}$), $\delta\;7.58$ ($2\mathrm{H}$, apparent d, $J = 8.6\;\mathrm{Hz}$), $\delta\;4.37$ ($2\mathrm{H}$, q, $J = 7.1\;\mathrm{Hz}$), $\delta\;1.39$ ($3\mathrm{H}$, t, $J = 7.1\;\mathrm{Hz}$).
\item \textbf{$^{13}\mathrm{C}\{^1\mathrm{H}\}$ NMR ($\ce{CDCl3}$)}: $7$ signals at $\delta\;165.9, 131.7, 131.1, 129.4, 128.0, 61.3, 14.3\;\mathrm{ppm}$.
\end{itemize}
\begin{enumerate}
\item Deduce the molecular formula of $\mathbf{X}$ (using $^{13}\mathrm{C}$ natural abundance $1.1\%$ and halogen isotope signatures), compute its degree of unsaturation (IHD), and identify the exact structure of $\mathbf{X}$.
\item Assign every major MS fragmentation doublet ($200/202$, $183/185$, $155/157$) and explain why the aromatic $^1\mathrm{H}$ signals at $\delta\;7.90$ and $7.58$ are described as \emph{apparent} doublets (an $\mathrm{AA'BB'}$ spin system) rather than true first-order $\mathrm{AX}$ doublets, as well as which signal lies further downfield and why.
\item Predict the major organic product obtained when $\mathbf{X}$ is treated separately with: (i) $2.5\;\mathrm{equiv}$ $\ce{PhMgBr}$ in dry $\ce{THF}$ followed by $\ce{H3O+}$ workup; and (ii) $\ce{PhB(OH)2}$, catalytic $\ce{Pd(PPh3)4}$, and aqueous $\ce{K2CO3}$ in refluxing $\ce{THF}$ (Suzuki-Miyaura coupling).
\end{enumerate}
\end{problem}

\begin{hint}
A $1:1$ doublet separated by $2\;\mathrm{Da}$ is the unmistakable signature of a single bromine atom ($^{79}\mathrm{Br}\;50.7\%$, $^{81}\mathrm{Br}\;49.3\%$). Divide the $[M+1]^+/[M]^+$ percentage by $1.1\%$ to estimate the carbon count, then match the remaining mass to $\ce{H}$ and $\ce{O}$ using the $^1\mathrm{H}$ NMR integration ($9\;\mathrm{H}$ total).
\end{hint}

\begin{solution}
\chemdiagram{ps085-elucidation-solution}

\begin{enumerate}
\item \textbf{Molecular formula & IHD}:
\begin{itemize}
\item The $1:1$ doublet at $m/z = 228/230$ proves the presence of exactly \textbf{one bromine atom} ($^{79}\mathrm{Br} = 79$, $^{81}\mathrm{Br} = 81$).
\item From $[M+1]^+/[M]^+ = 9.9\%$, the number of carbon atoms is $n_{\mathrm{C}} \approx 9.9 / 1.1 = 9$.
\item Total $^1\mathrm{H}$ NMR integration gives $2 + 2 + 2 + 3 = 9$ hydrogen atoms.
\item The remaining nominal mass is $228 - (9 \times 12 + 9 \times 1 + 79) = 228 - 196 = 32\;\mathrm{Da}$, corresponding to \textbf{two oxygen atoms} (confirmed by the ester $\ce{C=O}$ at $1722\;\mathrm{cm^{-1}}$ and $\ce{C-O}$ stretches at $1274, 1105\;\mathrm{cm^{-1}}$, and $^{13}\mathrm{C}$ resonance at $165.9\;\mathrm{ppm}$).
\end{itemize}
Hence the molecular formula is $\ce{C9H9BrO2}$, with index of hydrogen deficiency
\begin{equation}
\mathrm{IHD} = 9 - \dfrac{9 + 1}{2} + 1 = 5
\end{equation}
($4$ from a benzene ring plus $1$ from the ester carbonyl).

\textbf{Structure}: The quartet at $\delta\;4.37$ ($2\mathrm{H}$, $J = 7.1\;\mathrm{Hz}$) coupled to the triplet at $\delta\;1.39$ ($3\mathrm{H}$, $J = 7.1\;\mathrm{Hz}$) identifies an ethoxy group ($\ce{-OCH2CH3}$ attached to $\ce{-C(=O)-}$). The $7$ $^{13}\mathrm{C}$ signals ($4$ aromatic, $1$ carbonyl, $2$ ethyl), the two $2\mathrm{H}$ aromatic signals with \emph{ortho} coupling $J = 8.6\;\mathrm{Hz}$, and the IR band at $848\;\mathrm{cm^{-1}}$ uniquely establish a $1,4$-disubstituted benzene ring. Thus $\mathbf{X}$ is \textbf{ethyl $4$-bromobenzoate} ($\ce{4-BrC6H4CO2CH2CH3}$).
\item \textbf{MS fragmentation assignments} (all retaining $^{79}\mathrm{Br}/^{81}\mathrm{Br}$ as $1:1$ doublets):
\begin{itemize}
\item $m/z = 200/202$ ($\Delta m = -28$): McLafferty-type elimination of neutral ethylene ($\ce{C2H4}$) from the ethyl ester to form the $4$-bromobenzoic acid radical cation $\ce{[BrC6H4CO2H]^{+\bullet}}$.
\item $m/z = 183/185$ ($\Delta m = -45$, base peak): $\alpha$-cleavage losing the ethoxy radical ($\ce{C2H5O^{\bullet}}$) to form the resonance-stabilized $4$-bromobenzoyl acylium cation $\ce{[BrC6H4-C#O]+}$.
\item $m/z = 155/157$ ($\Delta m = -28$ from $183/185$): decarbonylation ($-\ce{CO}$) of the acylium ion to give the $4$-bromophenyl cation $\ce{[BrC6H4]+}$.
\end{itemize}
\textbf{NMR spin system & chemical shift}: Although the two protons \emph{ortho} to $\ce{-CO2Et}$ are chemically equivalent (and the two \emph{ortho} to $\ce{-Br}$ are chemically equivalent), they are \emph{magnetically inequivalent} because a given proton $\mathrm{H}_A$ has different coupling constants to $\mathrm{H}_B$ (\emph{ortho}, $\sim 8.6\;\mathrm{Hz}$) and $\mathrm{H}_{B'}$ (\emph{para}, $\sim 0.4\;\mathrm{Hz}$). Thus it is a second-order $\mathrm{AA'BB'}$ spin system showing symmetrical inner-leaning “roofing” and weak fine satellites around the apparent doublets. The signal at $\delta\;7.90$ belongs to the two protons \textbf{\emph{ortho} to the $\ce{-CO2Et}$ group}, which are strongly deshielded by both the $-\mathrm{M}$ resonance electron withdrawal and the magnetic anisotropy of the conjugated ester carbonyl; the protons \emph{ortho} to $\ce{-Br}$ appear further upfield at $\delta\;7.58$ due to weaker net deshielding ($-\mathrm{I}$ partially offset by $+\mathrm{M}$ lone-pair donation).
\item \textbf{Chemoselective reactions}:
\begin{enumerate}
\item Excess $\ce{PhMgBr}$ undergoes two sequential nucleophilic acyl additions to the ester carbonyl (without affecting the unactivated aryl bromide) to yield, after acidic workup, the tertiary alcohol \textbf{($4$-bromophenyl)diphenylmethanol}, $\ce{4-BrC6H4-C(OH)Ph2}$.
\item Under Suzuki-Miyaura conditions, $\ce{Pd(0)}$ undergoes selective oxidative addition into the $\ce{C(sp^2)-Br}$ bond, followed by base-assisted transmetalation with $\ce{PhB(OH)2}$ and reductive elimination, leaving the ester intact to furnish \textbf{ethyl [$1,1'$-biphenyl]-$4$-carboxylate}, $\ce{4-PhC6H4CO2CH2CH3}$.
\end{enumerate}
\end{enumerate}
\end{solution}`,
    tags: ['Organic Spectroscopy', 'NMR & Mass Spectrometry', 'IChO'],
    status: 'published',
    createdAt: '2027-02-14T03:00:00.000Z',
    updatedAt: '2027-02-14T03:00:00.000Z',
  },
  {
    id: 'ps-086-cdft-fukui-maxwell-orbital-relaxation',
    setCode: 'PS-086',
    title: r`Conceptual DFT: Parr-Yang Fukui Maxwell Identity, Frozen-Core Frontier Limit & Negative Fukui Functions`,
    date: '2027-02-15',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'Conceptual DFT · Frontier Orbitals & Orbital Relaxation',
    summary: r`Proving the Parr-Yang Maxwell relation $f(\mathbf{r}) = (\partial\rho/\partial N)_v = (\delta\mu/\delta v(\mathbf{r}))_N$, separating the exact Fukui function into frozen-core frontier orbital density plus orbital relaxation, deriving Yang-Mortier condensed Fukui equations, and explaining how strong orbital relaxation generates negative Fukui values.`,
    bodyTex: r`\section{Fukui Functions, Maxwell Identities & Orbital Relaxation}

\begin{problem}[Exact Fukui Decomposition & the Origin of Negative Fukui Values]
In Conceptual Density Functional Theory, the electronic energy $E[N, v]$ is a state function of the electron number $N$ and external potential $v(\mathbf{r})$. The electronic chemical potential is $\mu = \left(\dfrac{\partial E}{\partial N}\right)_v$, and the electron density satisfies the Hellmann-Feynman functional derivative $\rho(\mathbf{r}) = \left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N$.
\begin{enumerate}
\item Assuming smoothness of $E[N, v]$ on each one-sided interval $(N_0 - 1, N_0)$ and $(N_0, N_0 + 1)$, prove the Parr-Yang Maxwell identity for the nucleophilic ($f^+$) and electrophilic ($f^-$) Fukui functions:
\begin{equation}
f^\pm(\mathbf{r}) \equiv \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_v^\pm = \left(\dfrac{\delta \mu}{\delta v(\mathbf{r})}\right)_N^\pm,
\end{equation}
and prove the exact global normalization condition $\int f^\pm(\mathbf{r})\,d^3r = 1$.
\item Write the Kohn-Sham electron density of an $N$-electron closed-shell system as $\rho(\mathbf{r}) = \sum_{i} n_i |\phi_i(\mathbf{r})|^2$. Differentiating with respect to $N$ at fixed $v(\mathbf{r})$, decompose $f^+(\mathbf{r})$ and $f^-(\mathbf{r})$ into a frozen-orbital (frontier MO) contribution and an orbital-relaxation term. Show how the frozen-core approximation recovers Fukui's frontier molecular orbital (FMO) densities $|\phi_{\mathrm{LUMO}}(\mathbf{r})|^2$ and $|\phi_{\mathrm{HOMO}}(\mathbf{r})|^2$.
\item Using atomic electron populations $N_k = Z_k - q_k$ (where $q_k$ is the net atomic charge on atom $k$), derive the Yang-Mortier finite-difference condensed Fukui formulas $f_k^+$ and $f_k^-$ in terms of $q_k(N-1)$, $q_k(N)$, and $q_k(N+1)$. Explain physically why exact (relaxed) Fukui functions $f^\pm(\mathbf{r})$ and condensed indices $f_k^\pm$ can take \emph{negative} values at certain atoms even though $\sum_k f_k^\pm = 1$, whereas the frozen-core approximation is strictly non-negative everywhere.
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), equate the mixed partial/functional derivatives $\frac{\partial}{\partial N}\frac{\delta E}{\delta v(\mathbf{r})} = \frac{\delta}{\delta v(\mathbf{r})}\frac{\partial E}{\partial N}$ on each side of integer $N_0$, and differentiate the identity $\int \rho(\mathbf{r})\,d^3r = N$. For part (3), remember that adding an electron increases electron-electron repulsion in the occupied orbitals, which can push inner valence density away from a spectator or nodal site faster than the incoming LUMO populates it.
\end{hint}

\begin{solution}
\begin{enumerate}
\item On either side of an integer electron number $N_0$ (where the zero-temperature exact energy $E(N)$ is linear and differentiable with respect to $N$ and smooth with respect to $v(\mathbf{r})$), the mixed second derivative of $E[N, v]$ is symmetric:
\begin{equation}
\left(\dfrac{\partial}{\partial N}\left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N\right)_v^\pm = \left(\dfrac{\delta}{\delta v(\mathbf{r})}\left(\dfrac{\partial E}{\partial N}\right)_v^\pm\right)_N.
\end{equation}
Substituting $\left(\dfrac{\delta E}{\delta v(\mathbf{r})}\right)_N = \rho(\mathbf{r})$ on the left and $\left(\dfrac{\partial E}{\partial N}\right)_v^\pm = \mu^\pm$ on the right establishes the Parr-Yang Maxwell identity:
\begin{equation}
f^\pm(\mathbf{r}) = \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_v^\pm = \left(\dfrac{\delta \mu^\pm}{\delta v(\mathbf{r})}\right)_N.
\end{equation}
Physically, the same function $f^\pm(\mathbf{r})$ simultaneously measures the local change in electron density upon adding/removing an electron and the sensitivity of the global chemical potential to a local external-potential perturbation at $\mathbf{r}$.

Differentiating the electron-count constraint $\int \rho(\mathbf{r})\,d^3r = N$ with respect to $N$ at fixed $v(\mathbf{r})$ gives the exact normalization:
\begin{equation}
\int f^\pm(\mathbf{r})\,d^3r = \left(\dfrac{\partial}{\partial N}\int \rho(\mathbf{r})\,d^3r\right)_v^\pm = \dfrac{\partial N}{\partial N} = 1.
\end{equation}
\item Differentiating $\rho(\mathbf{r}) = \sum_i n_i|\phi_i(\mathbf{r})|^2$ with respect to $N$ at fixed $v(\mathbf{r})$ yields
\begin{equation}
f^\pm(\mathbf{r}) = \sum_i \left(\dfrac{\partial n_i}{\partial N}\right)^\pm |\phi_i(\mathbf{r})|^2 + \sum_i n_i\left(\dfrac{\partial |\phi_i(\mathbf{r})|^2}{\partial N}\right)_v^\pm.
\end{equation}
By the aufbau principle (Janak's occupation rules), adding an infinitesimal fraction of an electron populates exclusively the LUMO ($\partial n_{\mathrm{LUMO}}/\partial N^+ = 1$, all other $\partial n_i/\partial N^+ = 0$), while removing an infinitesimal electron depletes exclusively the HOMO ($\partial n_{\mathrm{HOMO}}/\partial N^- = 1$). Therefore,
\begin{align}
f^+(\mathbf{r}) &= \bigl|\phi_{\mathrm{LUMO}}(\mathbf{r})\bigr|^2 + \sum_{i \in \mathrm{occ}} n_i\left(\dfrac{\partial |\phi_i(\mathbf{r})|^2}{\partial N}\right)_v^+, \\
f^-(\mathbf{r}) &= \bigl|\phi_{\mathrm{HOMO}}(\mathbf{r})\bigr|^2 + \sum_{i \in \mathrm{occ}} n_i\left(\dfrac{\partial |\phi_i(\mathbf{r})|^2}{\partial N}\right)_v^-.
\end{align}
Setting the orbital-relaxation sums to zero (the frozen-core approximation, $\partial|\phi_i|^2/\partial N \approx 0$) recovers Fukui's frontier molecular orbital densities directly:
\begin{equation}
f^+_{\mathrm{FMO}}(\mathbf{r}) = \bigl|\phi_{\mathrm{LUMO}}(\mathbf{r})\bigr|^2, \qquad f^-_{\mathrm{FMO}}(\mathbf{r}) = \bigl|\phi_{\mathrm{HOMO}}(\mathbf{r})\bigr|^2.
\end{equation}
\item Integrating $f^\pm(\mathbf{r})$ over an atomic basin $\Omega_k$ and approximating the one-sided derivatives by integer finite differences at fixed nuclear geometry gives the Yang-Mortier condensed Fukui functions:
\begin{align}
f_k^+ &= N_k(N + 1) - N_k(N) = \bigl(Z_k - q_k(N + 1)\bigr) - \bigl(Z_k - q_k(N)\bigr) = q_k(N) - q_k(N + 1), \\
f_k^- &= N_k(N) - N_k(N - 1) = \bigl(Z_k - q_k(N)\bigr) - \bigl(Z_k - q_k(N - 1)\bigr) = q_k(N - 1) - q_k(N).
\end{align}
Summing over all atoms confirms $\sum_k f_k^\pm = (N + 1) - N = 1$.

In the frozen-core approximation, $f^\pm_{\mathrm{FMO}}(\mathbf{r}) = |\phi_{\mathrm{FMO}}(\mathbf{r})|^2 \ge 0$ everywhere. However, in the exact relaxed density, adding an electron increases interelectronic repulsion and screens nuclear attraction, causing occupied orbitals to expand and polarize away from high-density or nodal regions of the LUMO. At an atom $k$ where the LUMO amplitude $|\phi_{\mathrm{LUMO}}|^2$ is small or zero by symmetry, the negative orbital-relaxation contribution $\sum_i n_i(\partial|\phi_i|^2/\partial N)_v^+$ can outweigh $|\phi_{\mathrm{LUMO}}|^2$, producing a net \emph{loss} of local electron density upon global electron addition ($f^+(\mathbf{r}) < 0$ or $f_k^+ < 0$). Because $\int (\partial|\phi_i|^2/\partial N)\,d^3r = \partial(1)/\partial N = 0$ for every normalized orbital, any negative relaxation region is always compensated by positive density accumulation elsewhere, preserving $\int f^\pm(\mathbf{r})\,d^3r = 1$.
\end{enumerate}
\end{solution}`,
    tags: ['Conceptual DFT', 'Fukui Function', 'Orbital Relaxation'],
    status: 'published',
    createdAt: '2027-02-15T03:00:00.000Z',
    updatedAt: '2027-02-15T03:00:00.000Z',
  },
  {
    id: 'ps-087-cdft-hyperhardness-cubic-electrophilicity',
    setCode: 'PS-087',
    title: r`Conceptual DFT: Hyperhardness $\gamma$, Cubic Energy Expansion & Third-Order Electrophilicity`,
    date: '2027-02-16',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Higher-Order Response & Hyperhardness',
    summary: r`Extending the Parr-Pearson quadratic $E(N)$ model to third order via the hyperhardness $\gamma = (\partial^3 E/\partial N^3)_v$, deriving the exact four-point finite-difference identity $\gamma = 2I_1 - I_2 - A_1 = \eta(N) - \eta(N-1)$, proving the third-order electrophilicity enhancement $\omega^{(3)}$, and evaluating $\gamma$ and $\omega^{(3)}$ for atomic carbon.`,
    bodyTex: r`\section{Higher-Order Conceptual DFT & Hyperhardness}

\begin{problem}[Hyperhardness $\gamma$ & Cubic Corrections to Electrophilicity]
Going beyond the Parr-Pearson quadratic approximation, the electronic energy change at fixed external potential $v(\mathbf{r})$ is expanded to third order in $\Delta N$:
\begin{equation}
\Delta E(\Delta N) = E(N + \Delta N) - E(N) = \mu\,\Delta N + \dfrac{1}{2}\eta\,(\Delta N)^2 + \dfrac{1}{6}\gamma\,(\Delta N)^3,
\end{equation}
where $\eta = \left(\dfrac{\partial^2 E}{\partial N^2}\right)_v$ is the chemical hardness and $\gamma = \left(\dfrac{\partial^3 E}{\partial N^3}\right)_v = \left(\dfrac{\partial \eta}{\partial N}\right)_v$ is the \textbf{hyperhardness}.
\begin{enumerate}
\item Fit this cubic model exactly through the four integer-electron states $N + 1$, $N$, $N - 1$, and $N - 2$, whose energy differences are defined by the first electron affinity $A_1 = E(N) - E(N+1)$, first ionization energy $I_1 = E(N-1) - E(N)$, and second ionization energy $I_2 = E(N-2) - E(N-1)$. Prove that
\begin{equation}
\eta = I_1 - A_1, \qquad \gamma = 2I_1 - I_2 - A_1 = \eta(N) - \eta(N - 1),
\end{equation}
and explain physically why $\gamma < 0$ for typical neutral atoms and molecules.
\item Immerse the system in a zero-chemical-potential electron bath and locate the optimal electron uptake $\Delta N_{\max}$ satisfying $\dfrac{\partial \Delta E}{\partial (\Delta N)} = 0$. Expanding for small dimensionless cubic parameter $\delta = \dfrac{\gamma\mu}{\eta^2}$ ($|\delta| \ll 1$), show that
\begin{equation}
\Delta N_{\max} = -\dfrac{\mu}{\eta}\left(1 + \dfrac{\gamma\mu}{2\eta^2} + O(\delta^2)\right), \qquad \omega^{(3)} = -\Delta E(\Delta N_{\max}) = \dfrac{\mu^2}{2\eta}\left(1 + \dfrac{\gamma\mu}{3\eta^2} + O(\delta^2)\right).
\end{equation}
Explain the physical sign of the correction when $\mu < 0$ and $\gamma < 0$, and identify the critical condition $2\gamma\mu > \eta^2$ where the cubic model loses its real minimum.
\item For neutral atomic carbon ($I_1 = 11.26\;\mathrm{eV}$, $I_2 = 24.38\;\mathrm{eV}$, $A_1 = 1.26\;\mathrm{eV}$), compute $\eta$, $\gamma$, the Parr-Szentpály-Liu quadratic electrophilicity $\omega^{(2)} = \dfrac{\mu_0^2}{2\eta}$ (with $\mu_0 = -\dfrac{I_1+A_1}{2}$), and the third-order corrected electrophilicity $\omega^{(3)}$.
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), evaluate $\Delta E(+1) = -A_1$, $\Delta E(-1) = I_1$, and $\Delta E(-2) = I_1 + I_2$, then add and subtract the $\pm 1$ equations first. For part (2), note that $\Delta N_0 = -\mu/\eta$ already minimizes the quadratic part, so by the envelope theorem the leading $O(\gamma)$ change in $-\Delta E(\Delta N_{\max})$ equals $-\tfrac{1}{6}\gamma(\Delta N_0)^3$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item Evaluating the cubic polynomial at $\Delta N = +1, -1, -2$ yields three linear equations:
\begin{align}
\mu + \dfrac{1}{2}\eta + \dfrac{1}{6}\gamma &= -A_1, \qquad \text{(1)} \\
-\mu + \dfrac{1}{2}\eta - \dfrac{1}{6}\gamma &= I_1, \qquad \text{(2)} \\
-2\mu + 2\eta - \dfrac{4}{3}\gamma &= I_1 + I_2. \qquad \text{(3)}
\end{align}
Adding (1) and (2) immediately recovers $\eta = I_1 - A_1$. Subtracting (2) from (1) gives $2\mu + \dfrac{1}{3}\gamma = -(I_1 + A_1)$, i.e., $-2\mu = I_1 + A_1 + \dfrac{1}{3}\gamma$. Substituting $-2\mu$ and $\eta = I_1 - A_1$ into (3):
\begin{equation}
\left(I_1 + A_1 + \dfrac{1}{3}\gamma\right) + 2(I_1 - A_1) - \dfrac{4}{3}\gamma = I_1 + I_2 \implies 3I_1 - A_1 - \gamma = I_1 + I_2.
\end{equation}
Solving for $\gamma$:
\begin{equation}
\gamma = 2I_1 - I_2 - A_1 = (I_1 - A_1) - (I_2 - I_1) = \eta(N) - \eta(N - 1),
\end{equation}
since the cation $(N-1)$ has ionization potential $I(N-1) = I_2$ and electron affinity $A(N-1) = I_1$. Physically, removing an electron produces a tighter, more positively charged cation with a larger energy gap ($\eta(N-1) > \eta(N)$), so hardness decreases as $N$ increases and $\gamma = (\partial\eta/\partial N)_v < 0$.
\item Setting the chemical potential to zero gives the quadratic stationarity condition:
\begin{equation}
\dfrac{\partial \Delta E}{\partial (\Delta N)} = \mu + \eta\,\Delta N + \dfrac{1}{2}\gamma\,(\Delta N)^2 = 0.
\end{equation}
The physical branch reducing to $\Delta N_0 = -\mu/\eta$ as $\gamma \to 0$ is
\begin{equation}
\Delta N_{\max} = \dfrac{-\eta + \sqrt{\eta^2 - 2\gamma\mu}}{\gamma}.
\end{equation}
Defining $\delta = \dfrac{\gamma\mu}{\eta^2}$ and expanding $\sqrt{1 - 2\delta} = 1 - \delta - \dfrac{1}{2}\delta^2 + O(\delta^3)$:
\begin{equation}
\Delta N_{\max} = \dfrac{\eta}{\gamma}\left(-\delta - \dfrac{1}{2}\delta^2 + O(\delta^3)\right) = -\dfrac{\mu}{\eta}\left(1 + \dfrac{\gamma\mu}{2\eta^2} + O(\delta^2)\right).
\end{equation}
Substituting $\Delta N_{\max} = \Delta N_0(1 + \tfrac{1}{2}\delta) + O(\delta^2)$ into $\Delta E(\Delta N)$ (or directly applying the envelope theorem since $\Delta N_0$ makes the quadratic part stationary):
\begin{align}
\Delta E(\Delta N_{\max}) &= \left(\mu\Delta N_0 + \dfrac{1}{2}\eta\Delta N_0^2\right) + \dfrac{1}{6}\gamma\Delta N_0^3 + O(\delta^2) \\
&= -\dfrac{\mu^2}{2\eta} - \dfrac{\gamma\mu^3}{6\eta^3} + O(\delta^2) = -\dfrac{\mu^2}{2\eta}\left(1 + \dfrac{\gamma\mu}{3\eta^2} + O(\delta^2)\right).
\end{align}
Hence the third-order electrophilicity index is
\begin{equation}
\omega^{(3)} = -\Delta E(\Delta N_{\max}) = \dfrac{\mu^2}{2\eta}\left(1 + \dfrac{\gamma\mu}{3\eta^2} + O(\delta^2)\right).
\end{equation}
Because $\mu < 0$ and $\gamma < 0$, we have $\delta = \gamma\mu/\eta^2 > 0$: as the system absorbs electrons, it becomes softer ($\eta(N+\Delta N) \approx \eta + \gamma\Delta N < \eta$), lowering the resistance to additional electron uptake and therefore increasing both $\Delta N_{\max}$ and $\omega^{(3)}$. If $2\gamma\mu > \eta^2$ ($\delta > 1/2$), the discriminant $\eta^2 - 2\gamma\mu$ turns negative and the cubic polynomial no longer has a local minimum, demonstrating that truncated cubic models break down when extrapolated too far from the reference $N$.
\item For neutral atomic carbon ($I_1 = 11.26\;\mathrm{eV}$, $I_2 = 24.38\;\mathrm{eV}$, $A_1 = 1.26\;\mathrm{eV}$):
\begin{align}
\mu_0 &= -\dfrac{I_1 + A_1}{2} = -\dfrac{11.26 + 1.26}{2} = -6.26\;\mathrm{eV}, \\
\eta &= I_1 - A_1 = 11.26 - 1.26 = 10.00\;\mathrm{eV}, \\
\gamma &= 2(11.26) - 24.38 - 1.26 = -3.12\;\mathrm{eV}.
\end{align}
The quadratic electrophilicity is
\begin{equation}
\omega^{(2)} = \dfrac{(-6.26)^2}{2(10.00)} = 1.959\;\mathrm{eV}.
\end{equation}
The dimensionless cubic parameter is $\delta = \dfrac{\gamma\mu_0}{\eta^2} = \dfrac{(-3.12)(-6.26)}{10.00^2} = 0.1953$, giving the third-order electrophilicity
\begin{equation}
\omega^{(3)} = 1.959\left(1 + \dfrac{0.1953}{3}\right) = 1.959(1.0651) \approx 2.087\;\mathrm{eV},
\end{equation}
a $+6.5\%$ enhancement reflecting electronic softening upon electron addition.
\end{enumerate}
\end{solution}`,
    tags: ['Conceptual DFT', 'Hyperhardness', 'Electrophilicity'],
    status: 'published',
    createdAt: '2027-02-16T03:00:00.000Z',
    updatedAt: '2027-02-16T03:00:00.000Z',
  },
  {
    id: 'ps-088-cdft-temperature-dependent-grand-canonical',
    setCode: 'PS-088',
    title: r`Conceptual DFT: Temperature-Dependent Grand Canonical Ensembles, Fluctuation Softness & Thermal Fukui Bridge`,
    date: '2027-02-17',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Finite-Temperature Grand Canonical CDFT',
    summary: r`Formulating three-state finite-temperature Conceptual DFT around an integer electron number $N_0$, deriving the exact fluctuation-dissipation softness $S(T,\mu) = \beta\mathrm{Var}(N)$, proving that neutrality holds at $\mu_0 = -(I+A)/2$ for all $T > 0$, and showing that the thermal Fukui function smoothly bridges $f^+$ and $f^-$ via $f_T(\mathbf{r})|_{\mu_0} = f^0(\mathbf{r})$.`,
    bodyTex: r`\section{Finite-Temperature Conceptual DFT & Derivative Smoothing}

\begin{problem}[Grand Canonical Three-State Ensemble & Resolution of the Zero-Temperature Derivative Discontinuity]
At $T = 0\;\mathrm{K}$, the Perdew-Parr-Levy-Balduz piecewise-linear energy $E(N)$ has a derivative discontinuity at integer $N_0$, making $\mu$ and $f(\mathbf{r})$ non-unique at $N = N_0$. To smooth this discontinuity, consider the finite-temperature grand canonical three-state ensemble $\{N_0 - 1, N_0, N_0 + 1\}$ with energies $E(N_0 - 1) = E_0 + I$, $E(N_0) = E_0$, and $E(N_0 + 1) = E_0 - A$ (where $I > A$, $\eta = I - A > 0$), at bath chemical potential $\mu$ and inverse temperature $\beta = (k_B T)^{-1}$.
\begin{enumerate}
\item Write the normalized state probabilities $p_-$ (for $N_0 - 1$), $p_0$ (for $N_0$), and $p_+$ (for $N_0 + 1$) in terms of $\beta$, $\mu$, $I$, and $A$. Express the average electron number $\langle N\rangle(\mu, T)$ and prove the finite-temperature global softness fluctuation-dissipation identity:
\begin{equation}
S(T, \mu) \equiv \left(\dfrac{\partial \langle N\rangle}{\partial \mu}\right)_{T, v} = \beta\bigl(\langle N^2\rangle - \langle N\rangle^2\bigr) = \beta\bigl[(p_+ + p_-) - (p_+ - p_-)^2\bigr].
\end{equation}
\item Find the exact bath chemical potential $\mu_0$ at which the ensemble is electrically neutral ($\langle N\rangle = N_0$), evaluate $S(T, \mu_0)$ in closed form, and determine the $T \to 0^+$ ($\beta \to \infty$) limits of $S(T, \mu)$ both at $\mu = \mu_0$ and at the step boundary $\mu = -I$.
\item Define the temperature-dependent Fukui function by $f_T(\mathbf{r}) = \left(\dfrac{\partial \langle\rho(\mathbf{r})\rangle}{\partial \langle N\rangle}\right)_{T, v} = \dfrac{1}{S(T, \mu)}\left(\dfrac{\partial \langle\rho(\mathbf{r})\rangle}{\partial \mu}\right)_{T, v}$. Express $f_T(\mathbf{r})$ as an exact convex combination of $f^+(\mathbf{r}) = \rho_{N_0+1}(\mathbf{r}) - \rho_{N_0}(\mathbf{r})$ and $f^-(\mathbf{r}) = \rho_{N_0}(\mathbf{r}) - \rho_{N_0-1}(\mathbf{r})$, and prove that at exact neutrality ($\mu = \mu_0$),
\begin{equation}
f_T(\mathbf{r})\Big|_{\mu = \mu_0} = \dfrac{1}{2}\bigl(f^+(\mathbf{r}) + f^-(\mathbf{r})\bigr) = f^0(\mathbf{r}) \qquad \text{for all } T > 0.
\end{equation}
\end{enumerate}
\end{problem}

\begin{hint}
Factor $e^{-\beta(E_0 - \mu N_0)}$ out of the grand partition function $\Xi$ to obtain the reduced partition function $\tilde{\Xi} = 1 + e^{-\beta(I+\mu)} + e^{\beta(A+\mu)}$. Use $\partial_\mu \ln\tilde{\Xi} = \beta(p_+ - p_-)$ to differentiate $p_+$ and $p_-$ cleanly without messy quotient rules.
\end{hint}

\begin{solution}
\begin{enumerate}
\item The grand partition function is $\Xi(\mu, T) = e^{-\beta(E_0 - \mu N_0)}\tilde{\Xi}$ where
\begin{equation}
\tilde{\Xi} = 1 + e^{-\beta(I + \mu)} + e^{\beta(A + \mu)}.
\end{equation}
The normalized occupation probabilities of the three charge states are
\begin{equation}
p_- = \dfrac{e^{-\beta(I + \mu)}}{\tilde{\Xi}}, \qquad p_0 = \dfrac{1}{\tilde{\Xi}}, \qquad p_+ = \dfrac{e^{\beta(A + \mu)}}{\tilde{\Xi}},
\end{equation}
satisfying $p_- + p_0 + p_+ = 1$ and $\langle N\rangle = N_0 + p_+ - p_-$. Because $\dfrac{\partial \ln\tilde{\Xi}}{\partial\mu} = \beta(p_+ - p_-)$, differentiating $p_+$ and $p_-$ directly yields
\begin{equation}
\dfrac{\partial p_+}{\partial \mu} = \beta p_+\bigl(1 - (p_+ - p_-)\bigr), \qquad \dfrac{\partial p_-}{\partial \mu} = -\beta p_-\bigl(1 + (p_+ - p_-)\bigr).
\end{equation}
Therefore, the global softness is
\begin{align}
S(T, \mu) &= \dfrac{\partial(p_+ - p_-)}{\partial\mu} = \beta\Bigl[p_+\bigl(1 - (p_+ - p_-)\bigr) + p_-\bigl(1 + (p_+ - p_-)\bigr)\Bigr] \\
&= \beta\bigl[(p_+ + p_-) - (p_+ - p_-)^2\bigr].
\end{align}
Since $\langle (N - N_0)^2\rangle = (+1)^2 p_+ + (-1)^2 p_- = p_+ + p_-$ and $\langle N - N_0\rangle = p_+ - p_-$, we recognize $\mathrm{Var}(N) = \langle N^2\rangle - \langle N\rangle^2 = (p_+ + p_-) - (p_+ - p_-)^2$, establishing $S(T, \mu) = \beta\bigl(\langle N^2\rangle - \langle N\rangle^2\bigr) > 0$.
\item Exact neutrality $\langle N\rangle = N_0$ requires $p_+ = p_-$, which holds if and only if
\begin{equation}
e^{\beta(A + \mu_0)} = e^{-\beta(I + \mu_0)} \iff A + \mu_0 = -(I + \mu_0) \iff \mu_0 = -\dfrac{I + A}{2}.
\end{equation}
Remarkably, the Mulliken chemical potential $\mu_0 = -(I + A)/2$ emerges identically at every temperature $T > 0$! At $\mu = \mu_0$, we have $A + \mu_0 = -(I + \mu_0) = -\dfrac{I - A}{2} = -\dfrac{\eta}{2}$, so $p_+ = p_- = \dfrac{e^{-\beta\eta/2}}{1 + 2e^{-\beta\eta/2}}$ and $p_+ - p_- = 0$. The neutral-point global softness is therefore
\begin{equation}
S(T, \mu_0) = \beta(p_+ + p_-) = \dfrac{2\beta e^{-\beta\eta/2}}{1 + 2e^{-\beta\eta/2}} = \dfrac{2\beta}{e^{\beta\eta/2} + 2}.
\end{equation}
Taking the zero-temperature limit ($\beta \to \infty$):
\begin{itemize}
\item At $\mu = \mu_0$ (inside the plateau $-I < \mu < -A$), $S(T, \mu_0) \sim 2\beta e^{-\beta\eta/2} \to 0$, reflecting the flat zero-slope step of $\langle N\rangle(\mu)$ at $T = 0$.
\item At $\mu = -I$, $e^{-\beta(I+\mu)} = 1$ while $e^{\beta(A+\mu)} = e^{-\beta\eta} \to 0$, so $p_- \to \tfrac{1}{2}$, $p_0 \to \tfrac{1}{2}$, $p_+ \to 0$, giving $S(T, -I) \to \beta\bigl(\tfrac{1}{2} - \tfrac{1}{4}\bigr) = \dfrac{\beta}{4} \to +\infty$, sharpening into a Dirac delta distribution $\delta(\mu + I)$ of unit weight at the charge-transfer transition.
\end{itemize}
\item Using $p_0 = 1 - p_+ - p_-$, the ensemble-averaged electron density is
\begin{equation}
\langle\rho(\mathbf{r})\rangle = p_-\rho_{N_0-1}(\mathbf{r}) + (1 - p_+ - p_-)\rho_{N_0}(\mathbf{r}) + p_+\rho_{N_0+1}(\mathbf{r}) = \rho_{N_0}(\mathbf{r}) + p_+ f^+(\mathbf{r}) - p_- f^-(\mathbf{r}).
\end{equation}
Differentiating with respect to $\mu$ and dividing by $S(T, \mu)$ yields the exact thermal Fukui function:
\begin{equation}
f_T(\mathbf{r}) = \dfrac{(\partial_\mu p_+)f^+(\mathbf{r}) - (\partial_\mu p_-)f^-(\mathbf{r})}{S(T, \mu)} = \dfrac{p_+\bigl(1 - p_+ + p_-\bigr)\,f^+(\mathbf{r}) + p_-\bigl(1 + p_+ - p_-\bigr)\,f^-(\mathbf{r})}{(p_+ + p_-) - (p_+ - p_-)^2}.
\end{equation}
Notice that both coefficients are strictly positive and sum identically to $1$: for $\mu$ near $-A$ ($p_+ \gg p_-$), $f_T(\mathbf{r}) \to f^+(\mathbf{r})$, while for $\mu$ near $-I$ ($p_- \gg p_+$), $f_T(\mathbf{r}) \to f^-(\mathbf{r})$. At exact neutrality $\mu = \mu_0$ where $p_+ = p_- = p$, both weights equal $p/(2p) = \tfrac{1}{2}$, yielding
\begin{equation}
f_T(\mathbf{r})\Big|_{\mu = \mu_0} = \dfrac{1}{2}\bigl(f^+(\mathbf{r}) + f^-(\mathbf{r})\bigr) = f^0(\mathbf{r})
\end{equation}
at every positive temperature $T > 0$.
\end{enumerate}
\end{solution}`,
    tags: ['Conceptual DFT', 'Grand Canonical Ensemble', 'Thermal CDFT'],
    status: 'published',
    createdAt: '2027-02-17T03:00:00.000Z',
    updatedAt: '2027-02-17T03:00:00.000Z',
  },
  {
    id: 'ps-089-cdft-klopman-salem-philicity-acrolein',
    setCode: 'PS-089',
    title: r`Conceptual DFT: Perturbative Energy Expansion, Local Philicity $\omega^+(\mathbf{r})$ & Ambident Acrolein Regioselectivity`,
    date: '2027-02-18',
    discipline: 'Advanced Chemistry',
    difficulty: 'Olympiad',
    sourceNote: 'Conceptual DFT · Local Philicity & Ambident Reactivity',
    summary: r`Connecting the second-order CDFT energy functional $\Delta E[\Delta N, \Delta v]$ to electrostatic vs. covalent Klopman-Salem control, proving the Chattaraj local philicity sum rule $\int \omega^+(\mathbf{r})\,d^3r = \omega$, and quantitatively rationalizing 1,2- vs. 1,4-addition of hard and soft nucleophiles to acrolein.`,
    bodyTex: r`\section{Local Electrophilicity & Ambident Nucleophilic Addition}

\begin{problem}[Klopman-Salem Decomposition & Hard/Soft Addition to Acrolein]
When a molecule $A$ experiences a small electron transfer $\Delta N$ and an external potential perturbation $\Delta v(\mathbf{r})$ from an approaching reagent $B$, its second-order Conceptual DFT energy change is
\begin{equation}
\Delta E_A = \mu_A\,\Delta N + \dfrac{1}{2}\eta_A\,(\Delta N)^2 + \int \rho_A(\mathbf{r})\,\Delta v(\mathbf{r})\,d^3r + \Delta N\int f_A(\mathbf{r})\,\Delta v(\mathbf{r})\,d^3r + \dfrac{1}{2}\iint \chi_A(\mathbf{r}, \mathbf{r}')\,\Delta v(\mathbf{r})\,\Delta v(\mathbf{r}')\,d^3r\,d^3r'.
\end{equation}
\begin{enumerate}
\item Identify the physical role of each of the five terms in $\Delta E_A$, and explain how the competition between the third term ($\int \rho_A\Delta v\,d^3r$) and the charge-transfer/Fukui terms mirrors the Klopman-Salem distinction between \emph{charge-controlled} (hard-hard) and \emph{frontier-orbital-controlled} (soft-soft) reactions.
\item Chattaraj defined the local philicity indices $\omega^\alpha(\mathbf{r}) = \omega\,f^\alpha(\mathbf{r})$ ($\alpha = +, -, 0$) and condensed atomic philicities $\omega_k^\alpha = \omega\,f_k^\alpha$, where $\omega = \dfrac{\mu^2}{2\eta}$. Verify the global resolution sum rule $\int \omega^\alpha(\mathbf{r})\,d^3r = \omega$, and explain why comparing reactivity \emph{between two different electrophiles} $A$ and $B$ requires $\omega_k^+$ rather than $f_k^+$ alone.
\item For the ambident $\alpha,\beta$-unsaturated aldehyde \textbf{acrolein} ($\ce{CH2=CH-CH=O}$), experimental/computed descriptors are $I = 10.11\;\mathrm{eV}$ and $A = 0.15\;\mathrm{eV}$, with atomic charges and condensed electrophilic Fukui values at the two electrophilic carbon centers:
\begin{equation}
\mathrm{C}_{\mathrm{carb}}:\; q = +0.42\,e,\; f^+ = 0.22; \qquad \mathrm{C}_\beta:\; q = -0.18\,e,\; f^+ = 0.36.
\end{equation}
Compute $\mu$, $\eta$, global softness $S = 1/\eta$, global electrophilicity $\omega$, local softness $s_k^+ = S f_k^+$, and local electrophilicity $\omega_k^+ = \omega f_k^+$ at both $\mathrm{C}_{\mathrm{carb}}$ and $\mathrm{C}_\beta$. Use these descriptors to explain why $\ce{CH3Li}$ reacts predominantly by $1,2$-addition at $\mathrm{C}_{\mathrm{carb}}$ whereas $\ce{(CH3)2CuLi}$ (or $\ce{PhS-}$) reacts predominantly by $1,4$-Michael addition at $\mathrm{C}_\beta$.
\end{enumerate}
\end{problem}

\begin{hint}
For part (2), recall $\sum_k f_k^+ = 1$ regardless of how strongly electrophilic a molecule is, so a poor electrophile can still have a large $f_k^+$ concentrated on one atom! Multiplying by $\omega$ weights each site's fractional share $f_k^+$ by the molecule's overall electrophilic power $\omega$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item The five terms of $\Delta E_A$ decompose chemical interaction into distinct physical channels:
\begin{enumerate}
\item $\mu_A\,\Delta N$: first-order global \textbf{charge-transfer driving force} governed by the electronic chemical potential $\mu_A$.
\item $\tfrac{1}{2}\eta_A\,(\Delta N)^2$: second-order global \textbf{electronic hardness resistance} opposing charge accumulation or depletion.
\item $\int \rho_A(\mathbf{r})\,\Delta v(\mathbf{r})\,d^3r$: first-order classical \textbf{electrostatic} interaction between the unperturbed charge distribution of $A$ and the electrostatic potential of $B$.
\item $\Delta N\int f_A(\mathbf{r})\,\Delta v(\mathbf{r})\,d^3r$: \textbf{charge-transfer / external-potential coupling}, favoring attack where the Fukui function $f_A(\mathbf{r})$ overlaps maximally with $\Delta v(\mathbf{r})$.
\item $\tfrac{1}{2}\iint \chi_A(\mathbf{r},\mathbf{r}')\,\Delta v(\mathbf{r})\,\Delta v(\mathbf{r}')\,d^3r\,d^3r'$: second-order \textbf{induction and polarization} at constant $N$.
\end{enumerate}
When both partners are \textbf{hard} (large $\eta_A + \eta_B$, small $\Delta N$), charge transfer is suppressed and $\Delta E_A$ is governed by the electrostatic term $\int \rho_A\Delta v\,d^3r$ (Klopman-Salem charge control, preferring the site with largest opposite partial charge $q_k$). When both partners are \textbf{soft} (small $\eta_A + \eta_B$, large $\Delta N$), charge transfer and covalent frontier-orbital overlap dominate, steering attack toward the site with largest $f_k^+$ and local softness $s_k^+$ (Klopman-Salem orbital control).
\item Because $\omega$ is a global scalar constant independent of $\mathbf{r}$ and $\int f^\alpha(\mathbf{r})\,d^3r = 1$,
\begin{equation}
\int \omega^\alpha(\mathbf{r})\,d^3r = \omega\int f^\alpha(\mathbf{r})\,d^3r = \omega, \qquad \sum_k \omega_k^\alpha = \omega\sum_k f_k^\alpha = \omega.
\end{equation}
Because $f_k^+$ is normalized to unity for \emph{every} molecule, it only describes \textbf{intramolecular} selectivity (which atom within a given molecule receives the largest fraction of incoming charge). A very weak electrophile (small $\omega$) with only one acceptor site can easily have $f_k^+ \approx 0.9$, exceeding $f_l^+ \approx 0.35$ in a far stronger electrophile (large $\omega$). Multiplying by $\omega$ resolves this intermolecular comparison: $\omega_k^+ = \omega\,f_k^+$ carries units of energy and ranks both intramolecular regioselectivity and intermolecular reactivity on a single scale.
\item For acrolein ($I = 10.11\;\mathrm{eV}$, $A = 0.15\;\mathrm{eV}$):
\begin{align}
\mu &= -\dfrac{I + A}{2} = -\dfrac{10.11 + 0.15}{2} = -5.13\;\mathrm{eV}, \\
\eta &= I - A = 10.11 - 0.15 = 9.96\;\mathrm{eV}, \\
S &= \dfrac{1}{\eta} = \dfrac{1}{9.96\;\mathrm{eV}} = 0.1004\;\mathrm{eV^{-1}}, \\
\omega &= \dfrac{\mu^2}{2\eta} = \dfrac{(-5.13)^2}{2(9.96)} = \dfrac{26.317}{19.92} = 1.321\;\mathrm{eV}.
\end{align}
Evaluating the local softness $s_k^+ = S f_k^+$ and local electrophilicity $\omega_k^+ = \omega f_k^+$ at both reactive carbons:
\begin{align}
\mathrm{C}_{\mathrm{carb}}: &\quad s^+(\mathrm{C}_{\mathrm{carb}}) = 0.1004 \times 0.22 = 0.0221\;\mathrm{eV^{-1}}, \qquad \omega^+(\mathrm{C}_{\mathrm{carb}}) = 1.321 \times 0.22 = 0.291\;\mathrm{eV}, \\
\mathrm{C}_\beta: &\quad s^+(\mathrm{C}_\beta) = 0.1004 \times 0.36 = 0.0361\;\mathrm{eV^{-1}}, \qquad \omega^+(\mathrm{C}_\beta) = 1.321 \times 0.36 = 0.476\;\mathrm{eV}.
\end{align}
The two centers display opposing descriptor rankings:
\begin{itemize}
\item $\mathrm{C}_{\mathrm{carb}}$ carries a strong positive partial charge ($q = +0.42\,e$) but lower local softness ($0.0221\;\mathrm{eV^{-1}}$) and lower $\omega^+$ ($0.291\;\mathrm{eV}$). A hard, charge-localized nucleophile such as $\ce{CH3Li}$ interacts primarily through the electrostatic term $\int \rho\Delta v\,d^3r$, attacking $\mathrm{C}_{\mathrm{carb}}$ selectively ($1,2$-addition).
\item $\mathrm{C}_\beta$ is slightly negatively charged ($q = -0.18\,e$) yet has by far the larger LUMO/Fukui coefficient, local softness ($0.0361\;\mathrm{eV^{-1}}$), and local electrophilicity ($0.476\;\mathrm{eV}$). A soft, polarizable nucleophile such as $\ce{(CH3)2CuLi}$ or $\ce{PhS-}$ reacts under frontier-orbital/softness control, attacking $\mathrm{C}_\beta$ selectively ($1,4$-conjugate addition).
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Conceptual DFT', 'Local Electrophilicity', 'Ambident Reactivity'],
    status: 'published',
    createdAt: '2027-02-18T03:00:00.000Z',
    updatedAt: '2027-02-18T03:00:00.000Z',
  },
  {
    id: 'ps-090-cdft-nuclear-fukui-berlin-binding',
    setCode: 'PS-090',
    title: r`Conceptual DFT: The Nuclear Fukui Function $\boldsymbol{\Phi}_\alpha$, Translational Sum Rule & Berlin Binding Regions`,
    date: '2027-02-19',
    discipline: 'Advanced Chemistry',
    difficulty: 'Research',
    sourceNote: 'Conceptual DFT · Nuclear Reactivity & Vibronic Coupling',
    summary: r`Deriving the Cohen-Ganduglia-Pirovano-Kudrnovský nuclear Fukui function $\boldsymbol{\Phi}_\alpha = (\partial\mathbf{F}_\alpha/\partial N)_{\{\mathbf{R}\}} = -\nabla_{\mathbf{R}_\alpha}\mu$ from the Hellmann-Feynman theorem, proving its translational sum rule $\sum_\alpha \boldsymbol{\Phi}_\alpha = \mathbf{0}$, and applying Berlin's binding function to predict bond-length changes in $\ce{O2} \to \ce{O2^\pm}$.`,
    bodyTex: r`\section{Nuclear Fukui Functions & Electron-Nuclear Coupling}

\begin{problem}[Nuclear Fukui Function $\boldsymbol{\Phi}_\alpha$ & Bond Relaxation upon Redox]
In Conceptual DFT, the coupling between electron transfer and molecular geometry relaxation is governed by the \textbf{nuclear Fukui function} (NFF) on nucleus $\alpha$ (atomic number $Z_\alpha$, position $\mathbf{R}_\alpha$):
\begin{equation}
\boldsymbol{\Phi}_\alpha^\pm \equiv \left(\dfrac{\partial \mathbf{F}_\alpha}{\partial N}\right)_{\{\mathbf{R}\}}^\pm,
\end{equation}
where $\mathbf{F}_\alpha = -\nabla_{\mathbf{R}_\alpha} E$ is the Hellmann-Feynman force acting on nucleus $\alpha$:
\begin{equation}
\mathbf{F}_\alpha = Z_\alpha\int \rho(\mathbf{r})\,\dfrac{\mathbf{r} - \mathbf{R}_\alpha}{|\mathbf{r} - \mathbf{R}_\alpha|^3}\,d^3r - Z_\alpha\sum_{\beta \ne \alpha} Z_\beta\,\dfrac{\mathbf{R}_\beta - \mathbf{R}_\alpha}{|\mathbf{R}_\beta - \mathbf{R}_\alpha|^3}.
\end{equation}
\begin{enumerate}
\item Differentiate $\mathbf{F}_\alpha$ with respect to $N$ at fixed nuclear geometry (and use mixed derivative symmetry of $E(N, \{\mathbf{R}\})$) to prove the dual representation
\begin{equation}
\boldsymbol{\Phi}_\alpha^\pm = Z_\alpha\int f^\pm(\mathbf{r})\,\dfrac{\mathbf{r} - \mathbf{R}_\alpha}{|\mathbf{r} - \mathbf{R}_\alpha|^3}\,d^3r = -\nabla_{\mathbf{R}_\alpha}\mu^\pm.
\end{equation}
\item Prove the exact translational sum rule $\sum_\alpha \boldsymbol{\Phi}_\alpha^\pm = \mathbf{0}$ from translational invariance of the chemical potential.
\item Consider a homonuclear diatomic molecule $\ce{A2}$ with nuclei of charge $Z$ at $\mathbf{R}_1 = (0, 0, -R/2)$ and $\mathbf{R}_2 = (0, 0, +R/2)$. Define the bond-stretching force $F_R = -\dfrac{\partial E}{\partial R} = \dfrac{1}{2}(F_{2z} - F_{1z})$ and Berlin's binding function
\begin{equation}
b(\mathbf{r}) = \dfrac{\cos\theta_1}{r_1^2} + \dfrac{\cos\theta_2}{r_2^2} = \dfrac{z + R/2}{r_1^3} - \dfrac{z - R/2}{r_2^3},
\end{equation}
where $r_\alpha = |\mathbf{r} - \mathbf{R}_\alpha|$ and $b(\mathbf{r}) > 0$ defines the binding region between the nuclei while $b(\mathbf{r}) < 0$ defines the antibinding region. Show that the stretching NFF is
\begin{equation}
\Phi_R^\pm = \left(\dfrac{\partial F_R}{\partial N}\right)_R^\pm = -\dfrac{\partial \mu^\pm}{\partial R} = -\dfrac{Z}{2}\int f^\pm(\mathbf{r})\,b(\mathbf{r})\,d^3r,
\end{equation}
and use a harmonic balance around equilibrium ($\Delta R \approx \dfrac{\Phi_R}{k}\,\Delta N$ with force constant $k > 0$) to explain why both oxidation ($\ce{O2 -> O2+}$, $R: 121 \to 112\;\mathrm{pm}$) and reduction ($\ce{O2 -> O2-}$, $R: 121 \to 135\;\mathrm{pm}$) follow directly from the sign of $\int f^\pm(\mathbf{r})\,b(\mathbf{r})\,d^3r$ for the $\pi_g^*$ frontier orbital.
\end{enumerate}
\end{problem}

\begin{hint}
For part (1), note that the nuclear-nuclear repulsion term depends only on $\{\mathbf{R}_\beta\}$ and has zero derivative with respect to $N$. For part (2), differentiate $\mu^\pm(\{\mathbf{R}_\beta + \mathbf{a}\}) = \mu^\pm(\{\mathbf{R}_\beta\})$ with respect to the uniform displacement vector $\mathbf{a}$ at $\mathbf{a} = \mathbf{0}$.
\end{hint}

\begin{solution}
\begin{enumerate}
\item In the Hellmann-Feynman expression for $\mathbf{F}_\alpha$, the internuclear repulsion term is independent of the electron number $N$. Differentiating at fixed nuclear positions $\{\mathbf{R}\}$ therefore acts solely on $\rho(\mathbf{r})$:
\begin{equation}
\boldsymbol{\Phi}_\alpha^\pm = \left(\dfrac{\partial \mathbf{F}_\alpha}{\partial N}\right)_{\{\mathbf{R}\}}^\pm = Z_\alpha\int \left(\dfrac{\partial \rho(\mathbf{r})}{\partial N}\right)_v^\pm \dfrac{\mathbf{r} - \mathbf{R}_\alpha}{|\mathbf{r} - \mathbf{R}_\alpha|^3}\,d^3r = Z_\alpha\int f^\pm(\mathbf{r})\,\dfrac{\mathbf{r} - \mathbf{R}_\alpha}{|\mathbf{r} - \mathbf{R}_\alpha|^3}\,d^3r.
\end{equation}
Simultaneously, since $\mathbf{F}_\alpha = -\nabla_{\mathbf{R}_\alpha} E$ and $\mu^\pm = (\partial E/\partial N)_{\{\mathbf{R}\}}^\pm$, symmetry of mixed partial derivatives gives
\begin{equation}
\boldsymbol{\Phi}_\alpha^\pm = \dfrac{\partial}{\partial N}\bigl(-\nabla_{\mathbf{R}_\alpha} E\bigr)^\pm = -\nabla_{\mathbf{R}_\alpha}\left(\dfrac{\partial E}{\partial N}\right)_{\{\mathbf{R}\}}^\pm = -\nabla_{\mathbf{R}_\alpha}\mu^\pm.
\end{equation}
Thus $\boldsymbol{\Phi}_\alpha^\pm$ equals both the electric field exerted on nucleus $\alpha$ by the Fukui density $f^\pm(\mathbf{r})$ and the negative nuclear gradient of the chemical potential.
\item Because an isolated molecule's chemical potential $\mu^\pm$ is invariant under any rigid translation of all nuclei by a constant vector $\mathbf{a}$,
\begin{equation}
\mu^\pm\bigl(\mathbf{R}_1 + \mathbf{a}, \dots, \mathbf{R}_M + \mathbf{a}\bigr) = \mu^\pm\bigl(\mathbf{R}_1, \dots, \mathbf{R}_M\bigr).
\end{equation}
Differentiating with respect to $\mathbf{a}$ at $\mathbf{a} = \mathbf{0}$ via the chain rule yields
\begin{equation}
\mathbf{0} = \sum_{\alpha=1}^{M}\nabla_{\mathbf{R}_\alpha}\mu^\pm = -\sum_{\alpha=1}^{M}\boldsymbol{\Phi}_\alpha^\pm \implies \sum_{\alpha=1}^{M}\boldsymbol{\Phi}_\alpha^\pm = \mathbf{0},
\end{equation}
showing that electron transfer exerts no net translational force on the molecular center of mass (consistent with Newton's third law).
\item Writing $z_1 = -R/2$ and $z_2 = +R/2$, the electronic part of the stretching force $F_R = \dfrac{1}{2}(F_{2z} - F_{1z})$ is
\begin{align}
F_R^{\mathrm{el}} &= \dfrac{Z}{2}\int \rho(\mathbf{r})\left(\dfrac{z - R/2}{r_2^3} - \dfrac{z + R/2}{r_1^3}\right)d^3r = -\dfrac{Z}{2}\int \rho(\mathbf{r})\,b(\mathbf{r})\,d^3r,
\end{align}
where $b(\mathbf{r}) > 0$ pulls the nuclei together ($F_R^{\mathrm{el}} < 0$, binding) and $b(\mathbf{r}) < 0$ pulls them apart ($F_R^{\mathrm{el}} > 0$, antibinding). Differentiating $F_R = -\dfrac{\partial E}{\partial R}$ with respect to $N$ at fixed $R$ gives
\begin{equation}
\Phi_R^\pm = \left(\dfrac{\partial F_R}{\partial N}\right)_R^\pm = -\dfrac{\partial \mu^\pm}{\partial R} = -\dfrac{Z}{2}\int f^\pm(\mathbf{r})\,b(\mathbf{r})\,d^3r.
\end{equation}
Around the equilibrium bond length $R_e$ (where $F_R(R_e, N) = 0$ and $\partial F_R/\partial R = -k < 0$), expanding the new equilibrium condition $F_R(R_e + \Delta R, N + \Delta N) = 0$ to first order yields
\begin{equation}
-k\,\Delta R + \Phi_R\,\Delta N \approx 0 \implies \Delta R \approx \dfrac{\Phi_R}{k}\,\Delta N.
\end{equation}
In ground-state triplet $\ce{O2}$, both the highest occupied (SOMO) and lowest unoccupied spin-orbitals are the antibonding $\pi_g^*$ orbitals, whose nodal plane bisects the $\ce{O-O}$ bond. Consequently, both $f^+(\mathbf{r})$ and $f^-(\mathbf{r})$ concentrate electron density outside the internuclear region where $b(\mathbf{r}) < 0$, making $\int f^\pm(\mathbf{r})\,b(\mathbf{r})\,d^3r < 0$ and therefore $\Phi_R^\pm > 0$:
\begin{itemize}
\item Upon \textbf{reduction} ($\ce{O2 -> O2-}$, $\Delta N = +1$), $\Delta R \approx +\Phi_R^+/k > 0$: the bond stretches ($121 \to 135\;\mathrm{pm}$).
\item Upon \textbf{oxidation} ($\ce{O2 -> O2+}$, $\Delta N = -1$), $\Delta R \approx -\Phi_R^-/k < 0$: the bond contracts ($121 \to 112\;\mathrm{pm}$).
\end{itemize}
\end{enumerate}
\end{solution}`,
    tags: ['Conceptual DFT', 'Nuclear Fukui Function', 'Berlin Binding'],
    status: 'published',
    createdAt: '2027-02-19T03:00:00.000Z',
    updatedAt: '2027-02-19T03:00:00.000Z',
  },
];


