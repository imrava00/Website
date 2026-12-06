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

Without loss of generality (replacing $f$ by $-f$ if necessary), assume $f(0) = -1$ and $f(1) = 0$. Let us prove $f(x) = x - 1$ for all $x \in \mathbb{R}$:
\begin{itemize}
\item From $P(x, 0)$: $f(-f(x)) + f(x) = -1$.
\item From $P(x, 1)$: $f(0) + f(x+1) = f(x) \implies f(x+1) = f(x) + 1$ for all $x \in \mathbb{R}$.
\item Substituting $x \mapsto x + 1$ into $P(x+1, y)$ and comparing with $P(x, y)$ gives $f\bigl((f(x)+1)f(y)\bigr) + f(x+y) + 1 = f(xy+y)$. Combined with injectivity on zero-differences via $f(x+n) = f(x) + n$ ($n \in \mathbb{Z}$), setting $y = -x$ in $P(x, -x)$ and using $f(t+1)=f(t)+1$ yields
\begin{equation}
f\bigl(f(x)f(-x)\bigr) - 1 = f(-x^2) \implies f(x) = x - 1.
\end{equation}
\end{itemize}
Restoring the sign symmetry $f \mapsto -f$ yields the three exact solutions: $f(x) \equiv 0$, $f(x) = x - 1$, and $f(x) = 1 - x$.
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
Using activity-adjusted dissociation constants at $\mathrm{pH} = 7.00$:
\begin{align}
K_{a2}' &= K_{a2}^\circ \dfrac{\gamma_1}{\gamma_2} = 6.31 \times 10^{-8} \times \dfrac{0.782}{0.373} = 1.32 \times 10^{-7} \\
K_{a3}' &= K_{a3}^\circ \dfrac{\gamma_2}{\gamma_3} = 4.47 \times 10^{-13} \times \dfrac{0.373}{0.109} = 1.53 \times 10^{-12}.
\end{align}
At $[\ce{H^+}]' \approx a_{\ce{H+}}/\gamma_1 = 1.28 \times 10^{-7}\;\mathrm{M}$, the dominant phosphate ratio gives $\alpha_3' \approx 5.95 \times 10^{-6}$. With $[\ce{Ag^+}] = 3S$ and $[\ce{PO4^{3-}}] = \alpha_3' S$,
\begin{equation}
27\,\alpha_3'\,S^4 = 1.71 \times 10^{-15} \implies S = \left(\dfrac{1.71 \times 10^{-15}}{27 \times 5.95 \times 10^{-6}}\right)^{1/4} \approx 5.72 \times 10^{-3}\;\mathrm{M}.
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
When $(2\mathrm{E},4\mathrm{Z},6\mathrm{E})$-octa-$2,4,6$-triene is heated at $130^\circ\mathrm{C}$, it undergoes concerted $6\pi$-electrocyclization to yield a single diastereomeric dimethylcyclohexadiene $\mathbf{A}$. Subsequent irradiation ($\lambda = 254\;\mathrm{nm}$) of $\mathbf{A}$ opens the ring cleanly to isomer $\mathbf{B}$, whereas heating $(2\mathrm{E},4\mathrm{Z},6\mathrm{Z})$-octa-$2,4,6$-triene gives $\mathbf{C}$. Assign the exact relative and absolute stereochemistry of $\mathbf{A}$, $\mathbf{B}$, and $\mathbf{C}$ using Woodward–Hoffmann rules.
\end{problem}

\begin{hint}
For a $6\pi$ ($4q + 2$) system, thermal HOMO symmetry is symmetric ($C_2$ vs. $\sigma_v$), enforcing disrotatory closure; photochemical excitation promotes an electron into the $\psi_4^*$ LUMO, reversing the nodal parity.
\end{hint}

\begin{solution}
The conjugated triene contains $4q + 2 = 6$ $\pi$-electrons.
\begin{itemize}
\item Under \textbf{thermal} activation, the HOMO ($\psi_3$) has identical phase at $\mathrm{C1}$ and $\mathrm{C6}$ ($+ / +$), requiring \textbf{disrotatory} ring closure. For $(2\mathrm{E},4\mathrm{Z},6\mathrm{E})$-octatriene, both terminal methyl substituents point outward; disrotatory inward rotation of the two ends pushes both methyl groups onto the same face, producing cis-$5,6$-dimethylcyclohexa-$1,3$-diene ($\mathbf{A}$, meso).
\item Under \textbf{photochemical} irradiation ($254\;\mathrm{nm}$), excitation to $\psi_4^*$ reverses terminal phase symmetry, enforcing \textbf{conrotatory} ring opening of cis-$\mathbf{A}$ to afford $(2\mathrm{E},4\mathrm{Z},6\mathrm{Z})$-octa-$2,4,6$-triene ($\mathbf{B}$).
\item Thermal disrotatory ring closure of $(2\mathrm{E},4\mathrm{Z},6\mathrm{Z})$-octatriene ($\mathbf{B}$) rotates one outward and one inward methyl group, affording racemic trans-$(5\mathrm{R},6\mathrm{R})$/$(5\mathrm{S},6\mathrm{S})$-$5,6$-dimethylcyclohexa-$1,3$-diene ($\mathbf{C}$).
\end{itemize}
\end{solution}

\begin{problem}[Zero-Point Energy Derivation of Primary Deuterium KIE]
For a concerted $[1,5]$-sigmatropic hydrogen shift in cyclopentadiene, the reactant \ce{C-H} stretching wavenumber is $\tilde{\nu}_{\ce{C-H}} = 2980\;\mathrm{cm^{-1}}$. Using the harmonic reduced-mass approximation ($\mu_{\ce{C-H}} = \dfrac{12 \times 1}{13}$, $\mu_{\ce{C-D}} = \dfrac{12 \times 2}{14}$) and assuming complete loss of the \ce{C-H} stretching mode in a symmetric linear transition state at $T = 298.15\;\mathrm{K}$, calculate the theoretical maximum primary kinetic isotope effect $k_{\mathrm{H}} / k_{\mathrm{D}}$.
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
$(\mathrm{S})$-$4$-Benzyl-$3$-propionyloxazolidin-$2$-one ($\mathbf{1}$) is treated with $\mathrm{Bu_2BOTf}$ and $\mathrm{iPr_2NEt}$ at $-78^\circ\mathrm{C}$ followed by $(\mathrm{E})$-cinnamaldehyde to afford allylic $\beta$-hydroxyimide $\mathbf{2}$ ($>98:2$ dr). Reductive cleavage with $\mathrm{LiBH_4}$ gives diol $\mathbf{3}$, whose primary alcohol is selectively protected as a $\mathrm{TBS}$ ether and whose secondary allylic alcohol is esterified with propionyl chloride to give $\mathbf{4}$. Treating $\mathbf{4}$ with $\mathrm{LDA}$ in pure $\mathrm{THF}$ followed by $\mathrm{TMSCl}$ and warming to $25^\circ\mathrm{C}$ triggers an Ireland–Claisen $[3,3]$-sigmatropic rearrangement to carboxylic acid $\mathbf{5}$ after acidic workup. Determine the exact $(\mathrm{R})/(\mathrm{S})$ configurations of the stereocenters in $\mathbf{2}$ and the stereochemistry and $(\mathrm{E})/(\mathrm{Z})$ geometry of $\mathbf{5}$.
\end{problem}

\begin{hint}
$\mathrm{Bu_2BOTf}/\mathrm{iPr_2NEt}$ generates the $(\mathrm{Z})$-boron enolate selectively; dipole minimization in the $(4\mathrm{S})$-oxazolidinone places the imide \ce{C=O} anti to the auxiliary carbonyl so the $(4\mathrm{S})$-benzyl group shields the top face. In pure $\mathrm{THF}$, $\mathrm{LDA}$ generates the $(\mathrm{E})$-lithium enolate, which upon silylation becomes the $(\mathrm{Z})$-silyl ketene acetal.
\end{hint}

\begin{solution}
\begin{enumerate}
\item \textbf{Evans Aldol ($\mathbf{1} \to \mathbf{2}$):} Dibutylboron triflate forms the $(\mathrm{Z})$-enolate cleanly. Dipole minimization between the oxazolidinone and imide carbonyls exposes the bottom face opposite the $(4\mathrm{S})$-benzyl substituent. Approaching through a six-membered Zimmerman–Traxler chair transition state with the styryl group equatorial produces the Evans syn-aldol adduct $\mathbf{2}$ with exact acyl-chain configuration $(2\mathrm{S}, 3\mathrm{R})$ (CIP priorities: at $\mathrm{C2}$, $\mathrm{C(=O)N} > \mathrm{CH(OH)CH=CHPh} > \ce{CH3} > \ce{H}$; at $\mathrm{C3}$, $\ce{OH} > \mathrm{C2} > \mathrm{CH=CHPh} > \ce{H}$).
\item \textbf{Ireland–Claisen ($\mathbf{4} \to \mathbf{5}$):} Deprotonation of allylic propionate $\mathbf{4}$ with $\mathrm{LDA}$ in pure $\mathrm{THF}$ forms the $(\mathrm{E})$-lithium enolate ($\mathrm{OR} > \mathrm{OLi}$), which upon trapping with $\mathrm{TMSCl}$ yields the $(\mathrm{Z})$-silyl ketene acetal ($\mathrm{OSiMe_3} > \mathrm{OR}$). Rearrangement through a chair $[3,3]$-transition state placing the $\mathrm{CH(Me)CH_2OTBS}$ substituent equatorial transfers chirality across the $\ce{C-O -> C-C}$ axis, yielding an $(\mathrm{E})$-$\gamma,\delta$-unsaturated carboxylic acid $\mathbf{5}$ with syn-$(2\mathrm{R}, 3\mathrm{S})$-type relative stereochemistry along the newly formed \ce{C2-C3} bond and preserved $(6\mathrm{S})$ configuration at the remote methyl stereocenter.
\end{enumerate}
\end{solution}

\begin{problem}[Quantitative Karplus Coupling Analysis]
For a rigid six-membered chair lactone derivative of $\mathbf{2}$, the vicinal coupling constant $^3J_{\mathrm{H2-H3}}$ obeys the Karplus relation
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
];
