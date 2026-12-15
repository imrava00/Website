import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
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
          String.raw`Evaluate Gaussian and half-integer integrals using $\Gamma\!\left(\dfrac{1}{2}\right) = \sqrt{\pi}$ and $\Gamma\!\left(n + \dfrac{1}{2}\right)$.`,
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
$$\Gamma(p) = \dfrac{\Gamma(p+1)}{p} = \dfrac{\Gamma(p+k)}{p(p+1)\cdots(p+k-1)}$$
extends $\Gamma(p)$ meromorphically across the entire left half-plane! Notice that $\Gamma(p)$ has **simple poles** at every non-positive integer $p = 0, -1, -2, \dots$, alternating in sign across consecutive intervals $(-1, 0)$, $(-2, -1)$, $(-3, -2)$, and never vanishes anywhere ($\dfrac{1}{\Gamma(z)}$ is entire).`,
          },
          {
            id: '12-1-half-integers',
            heading: 'Half-Integer Values via the Gaussian Integral',
            bodyTex: String.raw`Setting $p = \dfrac{1}{2}$ and substituting $t = u^2$ ($dt = 2u\,du$) links $\Gamma$ directly to the Gaussian integral:
$$\Gamma\!\left(\dfrac{1}{2}\right) = \int_0^\infty t^{-1/2} e^{-t}\,dt = 2\int_0^\infty e^{-u^2}\,du = \sqrt{\pi}.$$
Iterating $\Gamma(p+1) = p\Gamma(p)$ generates every half-integer value in terms of the **double factorial** $(2n-1)!! = 1\cdot 3\cdot 5\cdots(2n-1)$:
$$\Gamma\!\left(\dfrac{3}{2}\right) = \dfrac{1}{2}\sqrt{\pi}, \qquad \Gamma\!\left(\dfrac{5}{2}\right) = \dfrac{3}{4}\sqrt{\pi}, \qquad \Gamma\!\left(n + \dfrac{1}{2}\right) = \dfrac{(2n-1)!!}{2^n}\sqrt{\pi} = \dfrac{(2n)!}{4^n n!}\sqrt{\pi}.$$
Working downward gives negative half-integers as well: $\Gamma(-1/2) = \dfrac{\Gamma(1/2)}{-1/2} = -2\sqrt{\pi}$ and $\Gamma(-3/2) = \dfrac{4}{3}\sqrt{\pi}$. More generally, substituting $t = a x^b$ collapses any stretched-exponential power integral in one stroke:
$$\int_0^\infty x^m e^{-a x^b}\,dx = \dfrac{1}{b\,a^{(m+1)/b}}\,\Gamma\!\left(\dfrac{m+1}{b}\right) \qquad (a, b > 0, \; m > -1).$$`,
          },
          {
            id: '12-1-reflection-digamma',
            heading: 'Euler Reflection, Legendre Duplication, and the Digamma Function',
            bodyTex: String.raw`Three classic functional identities govern $\Gamma(z)$:
\begin{itemize}
  \item \textbf{Euler's Reflection Formula:} For all non-integer $z \in \mathbb{C}\setminus\mathbb{Z}$,
  $$\Gamma(z)\,\Gamma(1-z) = \dfrac{\pi}{\sin(\pi z)}.$$
  \item \textbf{Legendre's Duplication Formula:} Linking arguments $z$ and $z + \dfrac{1}{2}$ to $2z$,
  $$\Gamma(z)\,\Gamma\!\left(z + \dfrac{1}{2}\right) = 2^{1 - 2z}\sqrt{\pi}\,\Gamma(2z).$$
  \item \textbf{Digamma Function $\psi(z)$:} Defined as the logarithmic derivative $\psi(z) = \dfrac{d}{dz}\ln\Gamma(z) = \dfrac{\Gamma'(z)}{\Gamma(z)}$, it shifts additively:
  $$\psi(z+1) = \psi(z) + \dfrac{1}{z}, \qquad \psi(1) = -\gamma \approx -0.57721566, \qquad \psi(n+1) = -\gamma + \sum_{k=1}^n \dfrac{1}{k},$$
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
            promptTex: String.raw`Compute (a) $\Gamma\!\left(-\dfrac{1}{2}\right)$, (b) $\Gamma\!\left(\dfrac{7}{2}\right)$, and (c) the improper integral $I = \int_0^\infty x^4 e^{-2x^2}\,dx$.`,
            solutionTex: String.raw`\textbf{(a)} Using $\Gamma(p) = \dfrac{\Gamma(p+1)}{p}$ at $p = -\dfrac{1}{2}$:
$$\Gamma\!\left(-\dfrac{1}{2}\right) = \dfrac{\Gamma(1/2)}{-1/2} = -2\sqrt{\pi}.$$

\textbf{(b)} Applying $\Gamma(p+1) = p\Gamma(p)$ three times from $\dfrac{1}{2}$:
$$\Gamma\!\left(\dfrac{7}{2}\right) = \dfrac{5}{2}\cdot\dfrac{3}{2}\cdot\dfrac{1}{2}\Gamma\!\left(\dfrac{1}{2}\right) = \dfrac{15}{8}\sqrt{\pi}.$$

\textbf{(c)} Substitute $t = 2x^2$, so $x = \left(\dfrac{t}{2}\right)^{1/2}$ and $dx = \dfrac{1}{2\sqrt{2}}\,t^{-1/2}\,dt$:
$$I = \int_0^\infty \left(\dfrac{t}{2}\right)^2 e^{-t}\,\dfrac{t^{-1/2}}{2\sqrt{2}}\,dt = \dfrac{1}{8\sqrt{2}}\int_0^\infty t^{3/2} e^{-t}\,dt = \dfrac{1}{8\sqrt{2}}\,\Gamma\!\left(\dfrac{5}{2}\right).$$
Since $\Gamma\!\left(\dfrac{5}{2}\right) = \dfrac{3}{4}\sqrt{\pi}$, we obtain
$$I = \dfrac{1}{8\sqrt{2}}\cdot\dfrac{3}{4}\sqrt{\pi} = \dfrac{3\sqrt{\pi}}{32\sqrt{2}} = \dfrac{3\sqrt{2\pi}}{64}.$$`,
          },
          {
            id: 'ex-12-1-2',
            number: 'Example 12.1.2',
            title: String.raw`Slater $3s$ Radial Normalization and Expectation Values $\langle r^k \rangle$`,
            promptTex: String.raw`A nodeless $3s$ Slater-type orbital has radial form $R(r) = C\,r^2 e^{-\zeta r}$ ($\zeta > 0$). Find the normalization constant $C$ satisfying $\int_0^\infty |R(r)|^2 r^2\,dr = 1$, and compute the radial moments $\langle r \rangle$, $\langle r^2 \rangle$, and $\langle r^{-1} \rangle$.`,
            solutionTex: String.raw`Using $\int_0^\infty r^m e^{-2\zeta r}\,dr = \dfrac{\Gamma(m+1)}{(2\zeta)^{m+1}} = \dfrac{m!}{(2\zeta)^{m+1}}$, the normalization integral (with spherical radial volume weight $r^2\,dr$, noting the $Y_{00}$ angular factor $(4\pi)^{-1/2}$ integrates to $1$) is:
$$\int_0^\infty C^2 r^4 e^{-2\zeta r}\,r^2\,dr = C^2 \int_0^\infty r^6 e^{-2\zeta r}\,dr = C^2\,\dfrac{6!}{(2\zeta)^7} = C^2\,\dfrac{720}{128\zeta^7} = C^2\,\dfrac{45}{8\zeta^7} = 1.$$
Hence $C = \sqrt{\dfrac{8\zeta^7}{45}} = \dfrac{2\sqrt{2}\,\zeta^{7/2}}{3\sqrt{5}}$ (so the full 3D orbital $\psi = (4\pi)^{-1/2} R(r)$ satisfies $\int |\psi|^2\,d\tau = \int_0^\infty R^2 r^2\,dr = 1$).

For any integer $k \ge -6$, the moment ratio cancels $C^2$ and $(2\zeta)^7$:
$$\langle r^k \rangle = \dfrac{\int_0^\infty r^{6+k} e^{-2\zeta r}\,dr}{\int_0^\infty r^6 e^{-2\zeta r}\,dr} = \dfrac{\Gamma(7+k)}{\Gamma(7)\,(2\zeta)^k}.$$
Evaluating for $k = 1, 2, -1$:
$$\langle r \rangle = \dfrac{7}{2\zeta}, \qquad \langle r^2 \rangle = \dfrac{7\cdot 8}{4\zeta^2} = \dfrac{14}{\zeta^2}, \qquad \langle r^{-1} \rangle = \dfrac{\Gamma(6)}{\Gamma(7)\,(2\zeta)^{-1}} = \dfrac{2\zeta}{6} = \dfrac{\zeta}{3}.$$`,
          },
          {
            id: 'ex-12-1-3',
            number: 'Example 12.1.3',
            title: String.raw`Reflection Values and Pole Residues of $\Gamma(z)$`,
            promptTex: String.raw`Use Euler's reflection formula to find exact closed forms for (a) $\Gamma\!\left(\dfrac{1}{3}\right)\Gamma\!\left(\dfrac{2}{3}\right)$ and $\Gamma\!\left(\dfrac{1}{4}\right)\Gamma\!\left(\dfrac{3}{4}\right)$, and (b) find the residue of $\Gamma(z)$ at every simple pole $z = -n$ ($n = 0, 1, 2, \dots$).`,
            solutionTex: String.raw`\textbf{(a)} Plugging $z = \dfrac{1}{3}$ and $z = \dfrac{1}{4}$ into $\Gamma(z)\Gamma(1-z) = \dfrac{\pi}{\sin(\pi z)}$:
$$\Gamma\!\left(\dfrac{1}{3}\right)\Gamma\!\left(\dfrac{2}{3}\right) = \dfrac{\pi}{\sin(\pi/3)} = \dfrac{2\pi}{\sqrt{3}}, \qquad \Gamma\!\left(\dfrac{1}{4}\right)\Gamma\!\left(\dfrac{3}{4}\right) = \dfrac{\pi}{\sin(\pi/4)} = \pi\sqrt{2}.$$

\textbf{(b)} Iterating $\Gamma(z) = \dfrac{\Gamma(z+n+1)}{z(z+1)\cdots(z+n)}$ isolates the factor $(z+n)$ in the denominator while $\Gamma(z+n+1) \to \Gamma(1) = 1$ stays analytic and non-zero as $z \to -n$:
$$\operatorname{Res}_{z = -n}\Gamma(z) = \lim_{z \to -n}(z+n)\Gamma(z) = \dfrac{\Gamma(1)}{(-n)(-n+1)\cdots(-1)} = \dfrac{1}{(-1)^n n!} = \dfrac{(-1)^n}{n!}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-1-1',
            number: '12.1',
            title: 'Negative Half-Integers and Logarithmic / Exponential Substitutions',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate in terms of $\sqrt{\pi}$: (a) $\Gamma\!\left(-\dfrac{5}{2}\right)$, (b) $\int_0^\infty \sqrt{x}\,e^{-x^3}\,dx$, and (c) $\int_0^1 \sqrt{-\ln x}\,dx$.`,
            hintTex: String.raw`Use $t = x^3$ in (b) and $t = -\ln x$ ($x = e^{-t}$) in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $\Gamma(-5/2) = \dfrac{\Gamma(1/2)}{(-5/2)(-3/2)(-1/2)} = -\dfrac{8}{15}\sqrt{\pi}$.
  \item \textbf{(b)} Setting $t = x^3$ ($x = t^{1/3}$, $dx = \dfrac{1}{3}t^{-2/3}\,dt$): $\dfrac{1}{3}\int_0^\infty t^{1/6 - 2/3}e^{-t}\,dt = \dfrac{1}{3}\int_0^\infty t^{-1/2}e^{-t}\,dt = \dfrac{1}{3}\Gamma\!\left(\dfrac{1}{2}\right) = \dfrac{\sqrt{\pi}}{3}$.
  \item \textbf{(c)} Setting $t = -\ln x$ ($x = e^{-t}$, $dx = -e^{-t}\,dt$): $\int_0^\infty t^{1/2}e^{-t}\,dt = \Gamma\!\left(\dfrac{3}{2}\right) = \dfrac{\sqrt{\pi}}{2}$.
\end{itemize}`,
          },
          {
            id: 'prob-12-1-2',
            number: '12.2',
            title: 'Volume and Surface Area of an $n$-Dimensional Hypersphere',
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $I_n = \int_{\mathbb{R}^n} e^{-(x_1^2 + \dots + x_n^2)}\,d^n x$ in two ways: first as a Cartesian product $(\sqrt{\pi})^n$, and second in $n$-dimensional spherical coordinates $S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}\,dr$, where $S_{n-1}$ is the unit $(n-1)$-sphere surface area. Deduce $S_{n-1}$ and the $n$-ball volume $V_n(R) = \dfrac{S_{n-1}}{n}R^n$, and verify $n = 3$ and $n = 4$.`,
            hintTex: String.raw`Substitute $t = r^2$ into the radial integral to express it as $\dfrac{1}{2}\Gamma(n/2)$.`,
            solutionTex: String.raw`Factoring in Cartesian coordinates gives $I_n = \left(\int_{-\infty}^\infty e^{-x^2}\,dx\right)^n = \pi^{n/2}$. In spherical coordinates with $t = r^2$ ($dr = \dfrac{dt}{2\sqrt{t}}$):
$$I_n = S_{n-1}\int_0^\infty r^{n-1}e^{-r^2}\,dr = \dfrac{S_{n-1}}{2}\int_0^\infty t^{\dfrac{n}{2}-1}e^{-t}\,dt = \dfrac{S_{n-1}}{2}\,\Gamma\!\left(\dfrac{n}{2}\right).$$
Equating both expressions gives
$$S_{n-1} = \dfrac{2\pi^{n/2}}{\Gamma(n/2)}, \qquad V_n(R) = \dfrac{S_{n-1}}{n}R^n = \dfrac{\pi^{n/2}}{\dfrac{n}{2}\Gamma(n/2)}R^n = \dfrac{\pi^{n/2}}{\Gamma\!\left(\dfrac{n}{2} + 1\right)}R^n.$$
Checking $n = 3$: $V_3(R) = \dfrac{\pi^{3/2}}{\Gamma(5/2)}R^3 = \dfrac{\pi^{3/2}}{\dfrac{3}{4}\sqrt{\pi}}R^3 = \dfrac{4}{3}\pi R^3$. Checking $n = 4$: $V_4(R) = \dfrac{\pi^2}{\Gamma(3)}R^4 = \dfrac{1}{2}\pi^2 R^4$.`,
          },
          {
            id: 'prob-12-1-3',
            number: '12.3',
            title: 'Proof of Legendre Duplication at Integer Plus Half Arguments',
            difficulty: 'Derivation',
            promptTex: String.raw`Verify Legendre's duplication formula $\Gamma(z)\Gamma\!\left(z + \dfrac{1}{2}\right) = 2^{1 - 2z}\sqrt{\pi}\,\Gamma(2z)$ explicitly for every positive integer $z = n \in \mathbb{Z}_{>0}$ using $\Gamma\!\left(n + \dfrac{1}{2}\right) = \dfrac{(2n)!}{4^n n!}\sqrt{\pi}$.`,
            hintTex: String.raw`Multiply $\Gamma(n) = (n-1)!$ by $\Gamma(n + 1/2)$ and simplify factors of $2$ and $n$.`,
            solutionTex: String.raw`At $z = n$:
$$\Gamma(n)\,\Gamma\!\left(n + \dfrac{1}{2}\right) = (n-1)!\cdot\dfrac{(2n)!}{4^n n!}\sqrt{\pi} = \dfrac{(2n)!}{n\,2^{2n}}\sqrt{\pi} = \dfrac{2n\,(2n-1)!}{n\,2^{2n}}\sqrt{\pi} = 2^{1 - 2n}\sqrt{\pi}\,(2n-1)! = 2^{1 - 2n}\sqrt{\pi}\,\Gamma(2n).$$`,
          },
          {
            id: 'prob-12-1-4',
            number: '12.4',
            title: 'Digamma Recursion and Euler–Mascheroni Integral',
            difficulty: 'Standard',
            promptTex: String.raw`From $\psi(z) = \dfrac{d}{dz}\ln\Gamma(z)$, prove $\psi(z+1) = \psi(z) + \dfrac{1}{z}$. Given $\psi(1) = \int_0^\infty e^{-t}\ln t\,dt = -\gamma$, evaluate $\Gamma'(3)$ and $\int_0^\infty t^2 e^{-t}\ln t\,dt$ in exact terms of $\gamma$.`,
            hintTex: String.raw`Differentiate $\Gamma(z+1) = z\Gamma(z)$ logarithmically, then compute $\Gamma'(3) = \Gamma(3)\psi(3)$.`,
            solutionTex: String.raw`Taking $\dfrac{d}{dz}\ln$ of $\Gamma(z+1) = z\Gamma(z)$ gives $\psi(z+1) = \ln z$'s derivative $+ \psi(z) = \psi(z) + \dfrac{1}{z}$. Iterating from $\psi(1) = -\gamma$:
$$\psi(2) = -\gamma + 1, \qquad \psi(3) = -\gamma + 1 + \dfrac{1}{2} = \dfrac{3}{2} - \gamma.$$
Since $\int_0^\infty t^2 e^{-t}\ln t\,dt = \Gamma'(3) = \Gamma(3)\psi(3) = 2!\left(\dfrac{3}{2} - \gamma\right) = 3 - 2\gamma$.`,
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
            formulaTex: String.raw`\Gamma\!\left(n + \dfrac{1}{2}\right) = \dfrac{(2n-1)!!}{2^n}\sqrt{\pi}, \qquad \Gamma(z)\Gamma(1-z) = \dfrac{\pi}{\sin(\pi z)}`,
            conditionNote: String.raw`Base anchor $\Gamma(1/2) = \sqrt{\pi}$; reflection holds for $z \notin \mathbb{Z}$`,
          },
          {
            name: 'Duplication & Digamma Function',
            formulaTex: String.raw`\Gamma(z)\Gamma\!\left(z+\dfrac{1}{2}\right) = 2^{1-2z}\sqrt{\pi}\,\Gamma(2z), \qquad \psi(n+1) = \dfrac{\Gamma'(n+1)}{\Gamma(n+1)} = -\gamma + \sum_{k=1}^n \dfrac{1}{k}`,
            conditionNote: String.raw`Euler–Mascheroni constant $\gamma \approx 0.577216$`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\Gamma(n)$ as $n!$ instead of $(n-1)!$ (remember $\Gamma(1) = 0! = 1$, $\Gamma(4) = 3! = 6$).`,
          String.raw`Applying Euler's integral $\int_0^\infty t^{p-1}e^{-t}\,dt$ directly when $p \le 0$ (the integral diverges at $t=0$! Always use $\Gamma(p) = \Gamma(p+1)/p$ for $p \le 0$).`,
          String.raw`Forgetting the Jacobian factor when substituting $t = a x^b$ (especially $t^{-1/2}$ in $dx = \dfrac{dt}{2\sqrt{at}}$ when mapping Gaussians to $\Gamma$).`,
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
  $$B(p, q) = 2\int_0^{\pi/2} (\sin\theta)^{2p-1}(\cos\theta)^{2q-1}\,d\theta \quad \Longleftrightarrow \quad \int_0^{\pi/2} \sin^m\theta\cos^n\theta\,d\theta = \dfrac{1}{2}B\!\left(\dfrac{m+1}{2}, \dfrac{n+1}{2}\right).$$
  \item \textbf{Rational Improper Form ($x = \dfrac{u}{1+u}$, $1 - x = \dfrac{1}{1+u}$, $dx = \dfrac{du}{(1+u)^2}$):}
  $$B(p, q) = \int_0^\infty \dfrac{u^{p-1}}{(1+u)^{p+q}}\,du.$$
\end{enumerate}

Every Beta value collapses into three Gamma values via the **fundamental Beta–Gamma identity**:
$$B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p+q)}.$$
Consequently, for positive integers $m, n \ge 1$, $B(m, n) = \dfrac{(m-1)!(n-1)!}{(m+n-1)!}$, and for probability theory, $f(x) = \dfrac{x^{p-1}(1-x)^{q-1}}{B(p,q)}$ defines the normalized **Beta distribution** on $[0, 1]$ with mean $\mu = \dfrac{p}{p+q}$.`,
          },
          {
            id: '12-2-elliptic',
            heading: 'Complete Elliptic Integrals $K(k)$ and $E(k)$',
            bodyTex: String.raw`No finite combination of elementary functions can integrate $\sqrt{1 - k^2\sin^2\phi}$ when $0 < k < 1$ (the **modulus** $k$, with complementary modulus $k' = \sqrt{1 - k^2}$). Instead, Legendre defined the **complete elliptic integrals of the first and second kind**:
$$K(k) = \int_0^{\pi/2} \dfrac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}, \qquad E(k) = \int_0^{\pi/2} \sqrt{1 - k^2\sin^2\phi}\,d\phi.$$
Expanding $(1 - k^2\sin^2\phi)^{\mp 1/2}$ via the binomial series and integrating term-by-term with Wallis's Beta formula gives rapidly convergent power series for $0 \le k < 1$:
$$K(k) = \dfrac{\pi}{2}\sum_{n=0}^\infty \left[\dfrac{(2n-1)!!}{(2n)!!}\right]^2 k^{2n} = \dfrac{\pi}{2}\left(1 + \dfrac{1}{4}k^2 + \dfrac{9}{64}k^4 + \dfrac{25}{256}k^6 + \cdots\right),$$
$$E(k) = \dfrac{\pi}{2}\left(1 - \sum_{n=1}^\infty \left[\dfrac{(2n-1)!!}{(2n)!!}\right]^2 \dfrac{k^{2n}}{2n - 1}\right) = \dfrac{\pi}{2}\left(1 - \dfrac{1}{4}k^2 - \dfrac{3}{64}k^4 - \dfrac{5}{256}k^6 - \cdots\right).$$
Near $k \to 1^-$, $E(1) = 1$, whereas $K(k)$ diverges logarithmically as $K(k) \sim \ln\!\left(\dfrac{4}{\sqrt{1-k^2}}\right)$ (corresponding physically to a pendulum balanced indefinitely at the top $\theta_0 \to 180^\circ$!). Numerically, Gauss's **Arithmetic–Geometric Mean (AGM)** computes $K(k) = \dfrac{\pi}{2\,\operatorname{AGM}(1, \sqrt{1-k^2})}$ to 15 decimal digits in 5 iterations!`,
          },
        ],
        visualId: 'spec-beta-elliptic',
        workedExamples: [
          {
            id: 'ex-12-2-1',
            number: 'Example 12.2.1',
            title: String.raw`Deriving $B(p, q) = \dfrac{\Gamma(p)\Gamma(q)}{\Gamma(p + q)}$ via Polar Coordinates`,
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
            solutionTex: String.raw`\textbf{(a)} Matching $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta = \dfrac{1}{2}B\!\left(\dfrac{m+1}{2}, \dfrac{n+1}{2}\right)$ with $m = 6, n = 4$:
$$\dfrac{1}{2}B\!\left(\dfrac{7}{2}, \dfrac{5}{2}\right) = \dfrac{\Gamma(7/2)\,\Gamma(5/2)}{2\,\Gamma(6)} = \dfrac{\left(\dfrac{15}{8}\sqrt{\pi}\right)\left(\dfrac{3}{4}\sqrt{\pi}\right)}{2\cdot 120} = \dfrac{45\pi}{7680} = \dfrac{3\pi}{512}.$$

\textbf{(b)} Matching $\int_0^\infty \dfrac{u^{p-1}}{(1+u)^{p+q}}\,du = B(p, q)$ with $p - 1 = \dfrac{1}{2} \implies p = \dfrac{3}{2}$ and $p + q = 2 \implies q = \dfrac{1}{2}$:
$$\int_0^\infty \dfrac{\sqrt{x}}{(1+x)^2}\,dx = B\!\left(\dfrac{3}{2}, \dfrac{1}{2}\right) = \dfrac{\Gamma(3/2)\,\Gamma(1/2)}{\Gamma(2)} = \dfrac{\left(\dfrac{1}{2}\sqrt{\pi}\right)\sqrt{\pi}}{1} = \dfrac{\pi}{2}.$$`,
          },
          {
            id: 'ex-12-2-3',
            number: 'Example 12.2.3',
            title: String.raw`Exact Large-Amplitude Period of a Planar Pendulum`,
            promptTex: String.raw`A rigid pendulum (or large-amplitude molecular bending rotor) swings between $\pm\theta_0$ under conservation of energy $\dfrac{1}{2}\dot{\theta}^2 + \dfrac{g}{\ell}(1 - \cos\theta) = \dfrac{g}{\ell}(1 - \cos\theta_0)$. Express its exact period $T(\theta_0)$ via $K(k)$, and evaluate the fractional period increase $T/T_0$ at $\theta_0 = 90^\circ$ ($T_0 = 2\pi\sqrt{\ell/g}$).`,
            solutionTex: String.raw`Using $1 - \cos\theta = 2\sin^2(\theta/2)$ and $k \equiv \sin(\theta_0/2)$, a quarter-period from $\theta = 0$ to $\theta_0$ takes time
$$\dfrac{T}{4} = \sqrt{\dfrac{\ell}{4g}}\int_0^{\theta_0} \dfrac{d\theta}{\sqrt{k^2 - \sin^2(\theta/2)}}.$$
Substitute $\sin(\theta/2) = k\sin\phi$ ($\dfrac{1}{2}\cos(\theta/2)\,d\theta = k\cos\phi\,d\phi$, with $\cos(\theta/2) = \sqrt{1 - k^2\sin^2\phi}$):
$$T(\theta_0) = 4\sqrt{\dfrac{\ell}{g}}\int_0^{\pi/2}\dfrac{d\phi}{\sqrt{1 - k^2\sin^2\phi}} = 4\sqrt{\dfrac{\ell}{g}}\,K\!\left(\sin\dfrac{\theta_0}{2}\right) = T_0\,\dfrac{2}{\pi}K(k).$$
At $\theta_0 = 90^\circ$, $k = \sin 45^\circ = \dfrac{1}{\sqrt{2}}$ ($k^2 = \dfrac{1}{2}$). Three series terms give
$$\dfrac{T}{T_0} \approx 1 + \dfrac{1}{4}\left(\dfrac{1}{2}\right) + \dfrac{9}{64}\left(\dfrac{1}{4}\right) + \dfrac{25}{256}\left(\dfrac{1}{8}\right) = 1 + 0.125 + 0.03516 + 0.01221 \approx 1.1724,$$
approaching the exact elliptic value $\dfrac{2}{\pi}K(1/\sqrt{2}) = \dfrac{\Gamma(1/4)^2}{4\pi^{3/2}} \approx 1.1803$ ($18.0\%$ slower than the small-angle linear approximation!).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-2-1',
            number: '12.5',
            title: 'Beta Transformations and Reflection Evaluations',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate using Beta and Gamma identities: (a) $\int_0^1 x^3(1-x)^4\,dx$, (b) $\int_0^a x^2\sqrt{a^2 - x^2}\,dx$ ($a > 0$), and (c) $\int_0^{\pi/2}\dfrac{d\theta}{\sqrt{\sin\theta}}$.`,
            hintTex: String.raw`Substitute $x = a\sqrt{t}$ in (b), and rewrite $\Gamma(3/4)$ in terms of $\Gamma(1/4)$ via Euler's reflection formula in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $B(4, 5) = \dfrac{3!\,4!}{8!} = \dfrac{6\cdot 24}{40320} = \dfrac{1}{280}$.
  \item \textbf{(b)} Let $x = a\sin\theta$: $a^4\int_0^{\pi/2}\sin^2\theta\cos^2\theta\,d\theta = \dfrac{a^4}{2}B\!\left(\dfrac{3}{2}, \dfrac{3}{2}\right) = \dfrac{a^4\,\Gamma(3/2)^2}{2\,\Gamma(3)} = \dfrac{a^4(\pi/4)}{4} = \dfrac{\pi a^4}{16}$.
  \item \textbf{(c)} With $2p-1 = -\dfrac{1}{2}$ ($p = \dfrac{1}{4}$) and $2q-1 = 0$ ($q = \dfrac{1}{2}$): $\dfrac{1}{2}B\!\left(\dfrac{1}{4}, \dfrac{1}{2}\right) = \dfrac{\Gamma(1/4)\sqrt{\pi}}{2\,\Gamma(3/4)} = \dfrac{\Gamma(1/4)^2\sqrt{\pi}}{2\pi\sqrt{2}} = \dfrac{\Gamma(1/4)^2}{2\sqrt{2\pi}} \approx 2.6221$.
\end{itemize}`,
          },
          {
            id: 'prob-12-2-2',
            number: '12.6',
            title: "Wallis's Trigonometric Formulas from the Beta Function",
            difficulty: 'Standard',
            promptTex: String.raw`Using $B(p, q)$ and $\Gamma(n + 1/2)$, derive Wallis's even and odd power formulas for any integer $n \ge 1$:
$$\int_0^{\pi/2}\sin^{2n}\theta\,d\theta = \dfrac{(2n-1)!!}{(2n)!!}\dfrac{\pi}{2}, \qquad \int_0^{\pi/2}\sin^{2n+1}\theta\,d\theta = \dfrac{(2n)!!}{(2n+1)!!}.$$`,
            hintTex: String.raw`Match $\int_0^{\pi/2}\sin^m\theta\,d\theta = \dfrac{1}{2}B\!\left(\dfrac{m+1}{2}, \dfrac{1}{2}\right)$ for $m = 2n$ and $m = 2n+1$.`,
            solutionTex: String.raw`For even exponent $m = 2n$:
$$\int_0^{\pi/2}\sin^{2n}\theta\,d\theta = \dfrac{1}{2}B\!\left(n+\dfrac{1}{2}, \dfrac{1}{2}\right) = \dfrac{\Gamma(n+1/2)\Gamma(1/2)}{2\,\Gamma(n+1)} = \dfrac{\dfrac{(2n-1)!!}{2^n}\sqrt{\pi}\cdot\sqrt{\pi}}{2\,n!} = \dfrac{(2n-1)!!}{2^n n!}\dfrac{\pi}{2} = \dfrac{(2n-1)!!}{(2n)!!}\dfrac{\pi}{2}.$$
For odd exponent $m = 2n+1$:
$$\int_0^{\pi/2}\sin^{2n+1}\theta\,d\theta = \dfrac{1}{2}B\!\left(n+1, \dfrac{1}{2}\right) = \dfrac{\Gamma(n+1)\Gamma(1/2)}{2\,\Gamma(n + 3/2)} = \dfrac{n!\sqrt{\pi}}{2\,\dfrac{(2n+1)!!}{2^{n+1}}\sqrt{\pi}} = \dfrac{2^n n!}{(2n+1)!!} = \dfrac{(2n)!!}{(2n+1)!!}.$$`,
          },
          {
            id: 'prob-12-2-3',
            number: '12.7',
            title: 'Area Enclosed by a Generalized Lamé Superellipse',
            difficulty: 'Derivation',
            promptTex: String.raw`For any exponent $p > 0$, find the area $A_p$ enclosed by the unit $p$-norm curve $|x|^p + |y|^p = 1$ in terms of Gamma functions, and verify that it reproduces $2$ for the diamond ($p=1$) and $\pi$ for the circle ($p=2$).`,
            hintTex: String.raw`Write $A_p = 4\int_0^1 (1 - x^p)^{1/p}\,dx$ and substitute $t = x^p$.`,
            solutionTex: String.raw`By fourfold symmetry and substituting $t = x^p$ ($x = t^{1/p}$, $dx = \dfrac{1}{p}t^{\dfrac{1}{p}-1}\,dt$):
$$A_p = 4\int_0^1 (1 - x^p)^{1/p}\,dx = \dfrac{4}{p}\int_0^1 t^{\dfrac{1}{p}-1}(1 - t)^{\dfrac{1}{p}}\,dt = \dfrac{4}{p}\,B\!\left(\dfrac{1}{p},\, \dfrac{1}{p} + 1\right).$$
Simplifying with $\Gamma(z+1) = z\Gamma(z)$:
$$A_p = \dfrac{4}{p}\,\dfrac{\Gamma(1/p)\cdot\dfrac{1}{p}\Gamma(1/p)}{\dfrac{2}{p}\Gamma(2/p)} = \dfrac{2\bigl[\Gamma(1/p)\bigr]^2}{p\,\Gamma(2/p)}.$$
Checks: at $p = 1$, $A_1 = \dfrac{2\,\Gamma(1)^2}{1\cdot\Gamma(2)} = 2$; at $p = 2$, $A_2 = \dfrac{2(\sqrt{\pi})^2}{2\,\Gamma(1)} = \pi$.`,
          },
          {
            id: 'prob-12-2-4',
            number: '12.8',
            title: 'Arc Length of an Ellipse via $E(k)$',
            difficulty: 'Standard',
            promptTex: String.raw`Parametrize an ellipse with semiaxes $a > b > 0$ as $x = a\sin\phi$, $y = b\cos\phi$ ($\phi \in [0, 2\pi]$). Show that its total perimeter is $P = 4a\,E(e)$, where $e = \sqrt{1 - b^2/a^2}$ is the eccentricity, and compute the first two correction terms in powers of $e^2$.`,
            hintTex: String.raw`Simplify $ds = \sqrt{(dx)^2 + (dy)^2} = \sqrt{a^2\cos^2\phi + b^2\sin^2\phi}\,d\phi = a\sqrt{1 - e^2\sin^2\phi}\,d\phi$.`,
            solutionTex: String.raw`Using $x' = a\cos\phi$ and $y' = -b\sin\phi$:
$$ds = \sqrt{a^2\cos^2\phi + b^2\sin^2\phi}\,d\phi = \sqrt{a^2 - (a^2 - b^2)\sin^2\phi}\,d\phi = a\sqrt{1 - e^2\sin^2\phi}\,d\phi.$$
Integrating across four identical quadrants gives
$$P = 4a\int_0^{\pi/2}\sqrt{1 - e^2\sin^2\phi}\,d\phi = 4a\,E(e) = 2\pi a\left(1 - \dfrac{1}{4}e^2 - \dfrac{3}{64}e^4 - \cdots\right).$$
At $e = 0$ ($b = a$), $P = 2\pi a$ (circle); as $e \to 1^-$ ($b \to 0$), $E(1) = 1 \implies P \to 4a$ (back-and-forth line segment of length $2a$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Euler Beta Function & Equivalent Forms',
            formulaTex: String.raw`B(p, q) = \int_0^1 x^{p-1}(1-x)^{q-1}\,dx = 2\int_0^{\pi/2}(\sin\theta)^{2p-1}(\cos\theta)^{2q-1}\,d\theta = \int_0^\infty \dfrac{u^{p-1}}{(1+u)^{p+q}}\,du`,
            conditionNote: String.raw`Converges for $\operatorname{Re} p > 0$, $\operatorname{Re} q > 0$; symmetric $B(p,q) = B(q,p)$`,
          },
          {
            name: 'Beta–Gamma Identity',
            formulaTex: String.raw`B(p, q) = \dfrac{\Gamma(p)\,\Gamma(q)}{\Gamma(p+q)}`,
            conditionNote: String.raw`Converts polynomial, trigonometric, and rational Beta integrals into factorials and $\sqrt{\pi}$`,
          },
          {
            name: 'Complete Elliptic Integrals',
            formulaTex: String.raw`K(k) = \int_0^{\pi/2}\dfrac{d\phi}{\sqrt{1 - k^2\sin^2\phi}}, \qquad E(k) = \int_0^{\pi/2}\sqrt{1 - k^2\sin^2\phi}\,d\phi`,
            conditionNote: String.raw`Modulus $0 \le k < 1$; pendulum period $T = 4\sqrt{\ell/g}\,K(\sin\dfrac{\theta_0}{2})$ and ellipse perimeter $4a\,E(e)$`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting the factor of $\dfrac{1}{2}$ when converting $\int_0^{\pi/2}\sin^m\theta\cos^n\theta\,d\theta = \dfrac{1}{2}B\!\left(\dfrac{m+1}{2}, \dfrac{n+1}{2}\right)$ (since the trigonometric definition of $B$ carries an explicit prefactor of $2$).`,
          String.raw`Writing the rational form $\int_0^\infty \dfrac{u^{p-1}}{(1+u)^{p+q}}\,du$ with denominator power $q$ instead of $p+q$ (the difference of denominator minus numerator exponent gives $q$).`,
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
$$\operatorname{erf}(x) = \dfrac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt, \qquad \operatorname{erfc}(x) = 1 - \operatorname{erf}(x) = \dfrac{2}{\sqrt{\pi}}\int_x^\infty e^{-t^2}\,dt.$$
Notice $\operatorname{erf}(-x) = -\operatorname{erf}(x)$ (odd), $\operatorname{erf}(0) = 0$, and for a standard normal variable $Z \sim \mathcal{N}(0, \sigma^2)$, $P(|Z| \le z) = \operatorname{erf}\!\left(\dfrac{z}{\sigma\sqrt{2}}\right)$.

**Small-$x$ Convergent Maclaurin Series:** Integrating $e^{-t^2} = \sum_{n=0}^\infty \dfrac{(-1)^n t^{2n}}{n!}$ term by term yields an everywhere-convergent series:
$$\operatorname{erf}(x) = \dfrac{2}{\sqrt{\pi}}\sum_{n=0}^\infty \dfrac{(-1)^n x^{2n+1}}{n!(2n+1)} = \dfrac{2}{\sqrt{\pi}}\left(x - \dfrac{x^3}{3} + \dfrac{x^5}{10} - \dfrac{x^7}{42} + \cdots\right).$$
However, for $x \ge 4$, catastrophic cancellation plagues this Maclaurin series! Instead, integrating $\int_x^\infty e^{-t^2}\,dt = \int_x^\infty \dfrac{-1}{2t}\,d(e^{-t^2})$ repeatedly by parts produces a **large-$x$ asymptotic series**:
$$\operatorname{erfc}(x) \sim \dfrac{e^{-x^2}}{x\sqrt{\pi}}\left[1 - \dfrac{1}{2x^2} + \dfrac{1\cdot 3}{(2x^2)^2} - \dfrac{1\cdot 3\cdot 5}{(2x^2)^3} + \cdots\right] \qquad (x \gg 1).$$
Although the infinite series diverges for any fixed $x$ because $(2n-1)!!$ eventually outgrows $(2x^2)^n$, truncating before the smallest term gives extraordinary accuracy (and the exact remainder has the same sign as, and smaller magnitude than, the first omitted term!). Related integrals define $\operatorname{erfi}(x) = -i\operatorname{erf}(ix) = \dfrac{2}{\sqrt{\pi}}\int_0^x e^{t^2}\,dt$ and Dawson's integral $D_+(x) = e^{-x^2}\int_0^x e^{t^2}\,dt$.`,
          },
          {
            id: '12-3-incomplete-gamma',
            heading: 'Lower and Upper Incomplete Gamma Functions and Poisson Tails',
            bodyTex: String.raw`Splitting Euler's Gamma integral at a finite threshold $x \ge 0$ defines the **lower** $\gamma(s,x)$ and **upper** $\Gamma(s,x)$ **incomplete Gamma functions**:
$$\gamma(s, x) = \int_0^x t^{s-1}e^{-t}\,dt, \qquad \Gamma(s, x) = \int_x^\infty t^{s-1}e^{-t}\,dt, \qquad \gamma(s, x) + \Gamma(s, x) = \Gamma(s).$$
Setting $s = \dfrac{1}{2}$ and $t = u^2$ connects directly to $\operatorname{erf}$:
$$\operatorname{erf}(x) = \dfrac{1}{\sqrt{\pi}}\gamma\!\left(\dfrac{1}{2}, x^2\right), \qquad \operatorname{erfc}(x) = \dfrac{1}{\sqrt{\pi}}\Gamma\!\left(\dfrac{1}{2}, x^2\right).$$
For any positive integer $s = n \in \mathbb{Z}_{>0}$, repeated integration by parts evaluates $\Gamma(n, x)$ in closed polynomial-exponential form:
$$\Gamma(n, x) = (n-1)!\,e^{-x}\sum_{k=0}^{n-1}\dfrac{x^k}{k!} \qquad \Longrightarrow \qquad \dfrac{\Gamma(n, x)}{\Gamma(n)} = \sum_{k=0}^{n-1} \dfrac{x^k e^{-x}}{k!},$$
equating the continuous waiting-time integral for $n$ Poisson arrivals directly to the cumulative Poisson probability of fewer than $n$ events!`,
          },
          {
            id: '12-3-exponential-integral',
            heading: 'Exponential Integrals $E_1(x)$ and $E_n(x)$',
            bodyTex: String.raw`At $s = 0$, $\Gamma(0)$ diverges at $t=0$, yet the upper incomplete Gamma $\Gamma(0, x)$ remains perfectly finite for all $x > 0$, defining the **exponential integral** $E_1(x)$ and its higher-order family $E_n(x)$:
$$E_1(x) = \Gamma(0, x) = \int_x^\infty \dfrac{e^{-t}}{t}\,dt = \int_1^\infty \dfrac{e^{-xu}}{u}\,du, \qquad E_n(x) = \int_1^\infty \dfrac{e^{-xu}}{u^n}\,du \quad (x > 0).$$
Two properties make $E_n(x)$ indispensable in Beer–Lambert radiative transfer through planetary atmospheres and two-center Slater quantum integrals:
\begin{itemize}
  \item \textbf{Differentiation & Recursion:} $E'_n(x) = -E_{n-1}(x)$ ($n \ge 1$, with $E_0(x) = \dfrac{e^{-x}}{x}$), and $n E_{n+1}(x) = e^{-x} - x E_n(x)$.
  \item \textbf{Small-$x$ Logarithmic Expansion:} $E_1(x) = -\gamma - \ln x - \sum_{k=1}^\infty \dfrac{(-x)^k}{k\,k!}$ ($x > 0$), while $E_1(x) \sim \dfrac{e^{-x}}{x}\left(1 - \dfrac{1}{x} + \dfrac{2!}{x^2} - \cdots\right)$ as $x \to \infty$.
\end{itemize}`,
          },
        ],
        visualId: 'spec-erf-incomplete',
        workedExamples: [
          {
            id: 'ex-12-3-1',
            number: 'Example 12.3.1',
            title: String.raw`Small-$x$ Series vs. Large-$x$ Asymptotic Integration by Parts for $\operatorname{erf}$ and $\operatorname{erfc}$`,
            promptTex: String.raw`(a) Use four terms of the Maclaurin series to approximate $\operatorname{erf}(0.5)$ and bound the truncation error. (b) Derive the first three terms of the large-$x$ asymptotic series for $\operatorname{erfc}(x)$ by integrating $\int_x^\infty e^{-t^2}\,dt$ by parts.`,
            solutionTex: String.raw`\textbf{(a)} Evaluating the alternating Maclaurin series at $x = 0.5$:
$$\operatorname{erf}(0.5) \approx \dfrac{2}{\sqrt{\pi}}\left(0.5 - \dfrac{0.5^3}{3} + \dfrac{0.5^5}{10} - \dfrac{0.5^7}{42}\right) \approx 1.128379\,(0.5 - 0.041667 + 0.003125 - 0.000186) \approx 0.52049.$$
By Leibniz's alternating-series test, the truncation error is smaller than $\dfrac{2}{\sqrt{\pi}}\dfrac{0.5^9}{216} \approx 1.0 \times 10^{-5}$ (exact $\operatorname{erf}(0.5) \approx 0.52050$).

\textbf{(b)} Rewrite $e^{-t^2}\,dt = \left(-\dfrac{1}{2t}\right)\left(-2t e^{-t^2}\,dt\right) = \left(-\dfrac{1}{2t}\right)d(e^{-t^2})$ and integrate by parts twice:
$$\int_x^\infty e^{-t^2}\,dt = \left[-\dfrac{e^{-t^2}}{2t}\right]_x^\infty - \dfrac{1}{2}\int_x^\infty \dfrac{e^{-t^2}}{t^2}\,dt = \dfrac{e^{-x^2}}{2x} - \dfrac{1}{2}\left(\dfrac{e^{-x^2}}{2x^3} - \dfrac{3}{2}\int_x^\infty \dfrac{e^{-t^2}}{t^4}\,dt\right).$$
Multiplying by $\dfrac{2}{\sqrt{\pi}}$ gives
$$\operatorname{erfc}(x) = \dfrac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \dfrac{1}{2x^2} + \dfrac{3}{4x^4}\right) - \dfrac{15}{4\sqrt{\pi}}\int_x^\infty \dfrac{e^{-t^2}}{t^6}\,dt.$$`,
          },
          {
            id: 'ex-12-3-2',
            number: 'Example 12.3.2',
            title: String.raw`Semi-Infinite Fickian Diffusion Profile via Similarity Variable`,
            promptTex: String.raw`Solute concentration $c(x, t)$ ($x > 0, t > 0$) obeys Fick's diffusion PDE $\dfrac{\partial c}{\partial t} = D\dfrac{\partial^2 c}{\partial x^2}$ with boundary concentration $c(0, t) = c_0$ and initial condition $c(x, 0) = 0$. Using the similarity variable $\eta = \dfrac{x}{2\sqrt{Dt}}$, derive $c(x,t) = c_0\operatorname{erfc}(\eta)$ and find the penetration depth $x_{1/2}(t)$ where $c = 0.5\,c_0$.`,
            solutionTex: String.raw`Assume $c(x,t) = f(\eta)$ with $\eta = \dfrac{x}{2\sqrt{Dt}}$. By the chain rule,
$$\dfrac{\partial \eta}{\partial t} = -\dfrac{\eta}{2t}, \qquad \dfrac{\partial \eta}{\partial x} = \dfrac{1}{2\sqrt{Dt}},$$
so Fick's PDE becomes $-\dfrac{\eta}{2t}f'(\eta) = D\cdot\dfrac{1}{4Dt}f''(\eta)$, or cleanly
$$f''(\eta) + 2\eta\,f'(\eta) = 0.$$
Multiplying by the integrating factor $e^{\eta^2}$ gives $(e^{\eta^2}f'(\eta))' = 0 \implies f'(\eta) = A e^{-\eta^2}$. Integrating from $0$ to $\eta$ and enforcing $f(0) = c_0$, $\lim_{\eta\to\infty}f(\eta) = 0$:
$$c(x, t) = c_0\left(1 - \dfrac{2}{\sqrt{\pi}}\int_0^\eta e^{-u^2}\,du\right) = c_0\operatorname{erfc}\!\left(\dfrac{x}{2\sqrt{Dt}}\right).$$
Since $\operatorname{erfc}(0.4769) \approx 0.500$, the half-concentration front advances as $x_{1/2}(t) \approx 0.9539\sqrt{Dt}$ (classic $\sqrt{t}$ diffusive scaling!).`,
          },
          {
            id: 'ex-12-3-3',
            number: 'Example 12.3.3',
            title: String.raw`Maxwell–Boltzmann Fraction Above Activation Energy $E_a$`,
            promptTex: String.raw`The 3D Maxwell–Boltzmann distribution of molecular kinetic energy $E$ at temperature $T$ is $P(E)\,dE = \dfrac{2}{\sqrt{\pi}}(k_B T)^{-3/2}\sqrt{E}\,e^{-E/(k_B T)}\,dE$. Express the fraction of molecules with $E \ge E_a$ (writing $u = E_a/(k_B T)$) in terms of $\Gamma(3/2, u)$ and simplify it using $\operatorname{erfc}(\sqrt{u})$.`,
            solutionTex: String.raw`Setting $t = E/(k_B T)$, the upper-tail fraction is
$$f(E \ge E_a) = \dfrac{2}{\sqrt{\pi}}\int_u^\infty t^{1/2}e^{-t}\,dt = \dfrac{\Gamma(3/2, u)}{\Gamma(3/2)}.$$
Integrating once by parts ($U = t^{1/2}$, $dV = e^{-t}\,dt$):
$$\dfrac{2}{\sqrt{\pi}}\left(\Bigl[-t^{1/2}e^{-t}\Bigr]_u^\infty + \dfrac{1}{2}\int_u^\infty t^{-1/2}e^{-t}\,dt\right) = 2\sqrt{\dfrac{u}{\pi}}\,e^{-u} + \dfrac{1}{\sqrt{\pi}}\Gamma\!\left(\dfrac{1}{2}, u\right).$$
Since $\dfrac{1}{\sqrt{\pi}}\Gamma(1/2, u) = \operatorname{erfc}(\sqrt{u})$, we obtain the exact Arrhenius-precursor fraction:
$$f(E \ge E_a) = 2\sqrt{\dfrac{E_a}{\pi k_B T}}\,e^{-E_a/(k_B T)} + \operatorname{erfc}\!\left(\sqrt{\dfrac{E_a}{k_B T}}\right).$$`,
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
  $$\left[-\dfrac{e^{-ax}}{a}\operatorname{erf}(x)\right]_0^\infty + \dfrac{2}{a\sqrt{\pi}}\int_0^\infty e^{-(x^2 + ax)}\,dx = \dfrac{2e^{a^2/4}}{a\sqrt{\pi}}\int_{a/2}^\infty e^{-v^2}\,dv = \dfrac{1}{a}e^{a^2/4}\operatorname{erfc}\!\left(\dfrac{a}{2}\right).$$
  \item \textbf{(c)} With $u = \operatorname{erf}(x)$, $du = \dfrac{2}{\sqrt{\pi}}e^{-x^2}\,dx$, so $\dfrac{\sqrt{\pi}}{2}\int_0^1 u^2\,du = \dfrac{\sqrt{\pi}}{6}$.
\end{itemize}`,
          },
          {
            id: 'prob-12-3-2',
            number: '12.10',
            title: 'Recursion and Derivative Identities for Exponential Integrals',
            difficulty: 'Derivation',
            promptTex: String.raw`From $E_n(x) = \int_1^\infty \dfrac{e^{-xt}}{t^n}\,dt$ ($x > 0, n \ge 1$), prove that $E'_n(x) = -E_{n-1}(x)$ and derive the recurrence $n E_{n+1}(x) = e^{-x} - x E_n(x)$. Use this to express $E_2(x)$ in terms of $e^{-x}$ and $E_1(x)$.`,
            hintTex: String.raw`Differentiate under the integral sign with respect to $x$, and integrate $E_n(x)$ by parts with $dV = t^{-(n+1)}\,dt$ (for $E_{n+1}$).`,
            solutionTex: String.raw`Differentiating under the integral sign:
$$E'_n(x) = -\int_1^\infty t\dfrac{e^{-xt}}{t^n}\,dt = -\int_1^\infty \dfrac{e^{-xt}}{t^{n-1}}\,dt = -E_{n-1}(x).$$
Integrating $E_{n+1}(x) = \int_1^\infty e^{-xt}\cdot t^{-(n+1)}\,dt$ by parts ($U = e^{-xt}$, $V = -\dfrac{t^{-n}}{n}$):
$$E_{n+1}(x) = \left[-\dfrac{e^{-xt}}{n t^n}\right]_1^\infty - \dfrac{x}{n}\int_1^\infty \dfrac{e^{-xt}}{t^n}\,dt = \dfrac{e^{-x}}{n} - \dfrac{x}{n}E_n(x) \implies n E_{n+1}(x) = e^{-x} - x E_n(x).$$
Setting $n = 1$ gives $E_2(x) = e^{-x} - x E_1(x)$.`,
          },
          {
            id: 'prob-12-3-3',
            number: '12.11',
            title: 'Incomplete Gamma and Cumulative Poisson Identity',
            difficulty: 'Standard',
            promptTex: String.raw`Prove by induction (or repeated integration by parts) that for every integer $n \ge 1$ and $x \ge 0$,
$$\dfrac{\Gamma(n, x)}{\Gamma(n)} = e^{-x}\sum_{k=0}^{n-1}\dfrac{x^k}{k!}.$$
Verify the formula at $n = 3$ by computing $\int_x^\infty t^2 e^{-t}\,dt$ directly.`,
            hintTex: String.raw`Use $\Gamma(n+1, x) = x^n e^{-x} + n\Gamma(n, x)$.`,
            solutionTex: String.raw`For $n = 1$, $\Gamma(1, x) = \int_x^\infty e^{-t}\,dt = e^{-x}$, matching $0!\,e^{-x}\cdot 1$. Integration by parts on $\Gamma(n+1, x) = \int_x^\infty t^n e^{-t}\,dt$ gives $\Gamma(n+1, x) = x^n e^{-x} + n\Gamma(n, x)$. Dividing both sides by $n!$:
$$\dfrac{\Gamma(n+1, x)}{n!} = \dfrac{x^n e^{-x}}{n!} + \dfrac{\Gamma(n, x)}{(n-1)!}.$$
By induction, the identity holds for all $n \ge 1$. Direct check at $n = 3$: $\int_x^\infty t^2 e^{-t}\,dt = \bigl[-e^{-t}(t^2 + 2t + 2)\bigr]_x^\infty = 2!\,e^{-x}(1 + x + \dfrac{x^2}{2})$.`,
          },
          {
            id: 'prob-12-3-4',
            number: '12.12',
            title: String.raw`Asymptotic Tail Approximation of $\operatorname{erfc}(3)$`,
            difficulty: 'Foundational',
            promptTex: String.raw`Use the 2-term asymptotic formula $\operatorname{erfc}(x) \approx \dfrac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \dfrac{1}{2x^2}\right)$ to estimate $\operatorname{erfc}(3)$ (given $e^{-9} \approx 1.23410 \times 10^{-4}$ and $\sqrt{\pi} \approx 1.77245$), and bound the error using the next omitted term $+\dfrac{3}{4x^4}$.`,
            hintTex: String.raw`Because the asymptotic remainder has the same sign as the first omitted term and smaller magnitude, exact $\operatorname{erfc}(3)$ lies between the 2-term and 3-term approximations!`,
            solutionTex: String.raw`Leading prefactor: $\dfrac{e^{-9}}{3\sqrt{\pi}} \approx \dfrac{1.23410 \times 10^{-4}}{5.31736} \approx 2.32089 \times 10^{-5}$.
- **2-term estimate:** $2.32089\times 10^{-5}\left(1 - \dfrac{1}{18}\right) = 2.32089\times 10^{-5}(0.94444) \approx 2.1920 \times 10^{-5}$.
- **3rd term magnitude:** $\dfrac{3}{4(81)} = \dfrac{1}{108} \approx 0.00926$, adding $+2.15 \times 10^{-7}$ to give $2.213 \times 10^{-5}$.
Thus $2.192 \times 10^{-5} < \operatorname{erfc}(3) < 2.213 \times 10^{-5}$ (exact value $2.209 \times 10^{-5}$!).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Error Function & Complementary Form',
            formulaTex: String.raw`\operatorname{erf}(x) = \dfrac{2}{\sqrt{\pi}}\int_0^x e^{-t^2}\,dt, \qquad \operatorname{erfc}(x) = 1 - \operatorname{erf}(x) \sim \dfrac{e^{-x^2}}{x\sqrt{\pi}}\left(1 - \dfrac{1}{2x^2} + \dfrac{3}{4x^4} - \cdots\right)`,
            conditionNote: String.raw`Maclaurin series converges everywhere; asymptotic expansion excels for $x \gtrsim 2.5$`,
          },
          {
            name: 'Incomplete Gamma Split & Poisson Link',
            formulaTex: String.raw`\gamma(s, x) + \Gamma(s, x) = \Gamma(s), \qquad \dfrac{\Gamma(n, x)}{\Gamma(n)} = e^{-x}\sum_{k=0}^{n-1}\dfrac{x^k}{k!}`,
            conditionNote: String.raw`Lower $\gamma(1/2, x^2) = \sqrt{\pi}\operatorname{erf}(x)$; integer identity holds for $n \in \mathbb{Z}_{>0}$`,
          },
          {
            name: 'Exponential Integrals',
            formulaTex: String.raw`E_1(x) = \int_x^\infty \dfrac{e^{-t}}{t}\,dt = \Gamma(0, x), \qquad n E_{n+1}(x) = e^{-x} - x E_n(x)`,
            conditionNote: String.raw`Valid for $x > 0$; $E_1(x) \sim -\gamma - \ln x$ as $x \to 0^+$`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the normalization factor $\dfrac{2}{\sqrt{\pi}}$ in $\operatorname{erf}(x)$ (without it, $\int_0^\infty e^{-t^2}\,dt = \dfrac{\sqrt{\pi}}{2} \neq 1$).`,
          String.raw`Evaluating the Maclaurin series of $\operatorname{erf}(x)$ numerically at $x \ge 5$ (alternating huge terms like $5^{25}/12!$ cancel completely in floating-point arithmetic; use the asymptotic series for $\operatorname{erfc}(x)$ instead).`,
          String.raw`Confusing the diffusion similarity variable $\eta = \dfrac{x}{2\sqrt{Dt}}$ with $\dfrac{x}{\sqrt{Dt}}$ (missing the $2$ breaks $f'' + 2\eta f' = 0$).`,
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

To approximate integrals dominated by a sharp interior maximum $t_0 \in (a, b)$ of $f(t)$ ($f'(t_0) = 0$, $f''(t_0) < 0$), **Laplace's method** Taylor-expands $f(t) = f(t_0) - \dfrac{1}{2}|f''(t_0)|(t - t_0)^2 + \cdots$ and extends the Gaussian tails to $\pm\infty$:
$$\int_a^b g(t)\,e^{N f(t)}\,dt \sim g(t_0)\,e^{N f(t_0)}\int_{-\infty}^\infty e^{-\dfrac{1}{2}N|f''(t_0)|(t-t_0)^2}\,dt = g(t_0)\,e^{N f(t_0)}\sqrt{\dfrac{2\pi}{N|f''(t_0)|}} \qquad (N \to \infty).$$
If the maximum sits at an endpoint $t_0 = a$ with $f'(a) < 0$, expanding $f(a + u) \approx f(a) + f'(a)u$ instead gives $\int_0^\infty g(a)e^{N f(a) + N f'(a) u}\,du = \dfrac{g(a)e^{N f(a)}}{N|f'(a)|}$; if $f'(a) = 0, f''(a) < 0$, only half the Gaussian peak sits inside $[a, b]$, halving the interior prefactor!`,
          },
          {
            id: '12-4-stirling',
            heading: "Deriving Stirling's Formula and Statistical Entropy",
            bodyTex: String.raw`Write $N! = \Gamma(N+1) = \int_0^\infty e^{-t + N\ln t}\,dt$ and rescale $t = N(1 + u)$ ($dt = N\,du$, $u \in [-1, \infty)$):
$$N! = N^{N+1}e^{-N}\int_{-1}^\infty e^{N[\ln(1+u) - u]}\,du.$$
Expanding $\ln(1+u) - u = -\dfrac{u^2}{2} + \dfrac{u^3}{3} - \dfrac{u^4}{4} + \cdots$ places the peak at $u = 0$ with $f''(0) = -1$. Applying Laplace's Gaussian integral $\int_{-\infty}^\infty e^{-N u^2/2}\,du = \sqrt{\dfrac{2\pi}{N}}$ yields **Stirling's asymptotic series**:
$$N! \sim \sqrt{2\pi N}\left(\dfrac{N}{e}\right)^N \left(1 + \dfrac{1}{12N} + \dfrac{1}{288 N^2} - \dfrac{139}{51840 N^3} - \cdots\right).$$
Notice how accurate even the leading term is: at $N = 10$, $\sqrt{20\pi}(10/e)^{10}$ is within $0.83\%$ of $10!$, and including $1 + \dfrac{1}{12N}$ reduces error to $0.002\%$. Taking logarithms for statistical thermodynamics ($N \sim 10^{23}$):
$$\ln N! = N\ln N - N + \dfrac{1}{2}\ln(2\pi N) + O(N^{-1}) \approx N\ln N - N,$$
because $\dfrac{\ln N}{N} \sim 10^{-22}$ is utterly negligible compared with $N$!`,
          },
          {
            id: '12-4-polylogs',
            heading: 'Polylogarithms, Riemann Zeta, and Quantum Statistical Integrals',
            bodyTex: String.raw`In quantum statistical mechanics, thermodynamic averages of massless bosons (photons, Debye phonons) and ideal Fermi gases introduce the **polylogarithm** $\operatorname{Li}_s(z)$ and **Riemann zeta function** $\zeta(s) = \operatorname{Li}_s(1)$:
$$\operatorname{Li}_s(z) = \sum_{k=1}^\infty \dfrac{z^k}{k^s} \quad (|z| \le 1, \; \operatorname{Re} s > 1), \qquad \zeta(s) = \sum_{k=1}^\infty \dfrac{1}{k^s}.$$
Expanding $\dfrac{1}{z^{-1}e^x - 1} = \sum_{k=1}^\infty z^k e^{-kx}$ inside the **Bose–Einstein integral** yields Gamma–polylogarithm products directly:
$$\int_0^\infty \dfrac{x^{s-1}}{z^{-1}e^x - 1}\,dx = \sum_{k=1}^\infty z^k \int_0^\infty x^{s-1}e^{-kx}\,dx = \Gamma(s)\sum_{k=1}^\infty \dfrac{z^k}{k^s} = \Gamma(s)\operatorname{Li}_s(z).$$
Flipping the sign for the **Fermi–Dirac integral** gives $-\Gamma(s)\operatorname{Li}_s(-z)$. At fugacity $z = 1$, separating even and odd terms gives $\operatorname{Li}_s(-1) = -(1 - 2^{1-s})\zeta(s)$, pairing exact zeta constants:
$$\zeta(2) = \dfrac{\pi^2}{6}, \qquad \zeta(4) = \dfrac{\pi^4}{90}, \qquad \int_0^\infty \dfrac{x^3}{e^x - 1}\,dx = \Gamma(4)\zeta(4) = 6\cdot\dfrac{\pi^4}{90} = \dfrac{\pi^4}{15}.$$`,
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
$$I(N) \sim g(1)\,e^{N f(1)}\sqrt{\dfrac{2\pi}{N|f''(1)|}} = 2\,e^N\sqrt{\dfrac{2\pi}{2N}} = 2\,e^N\sqrt{\dfrac{\pi}{N}}.$$
(Note: completing the square directly gives $e^N\int_0^\infty (1+t^2)e^{-N(t-1)^2}\,dt$, confirming $2e^N\sqrt{\pi/N}$ identically!)`,
          },
          {
            id: 'ex-12-4-2',
            number: 'Example 12.4.2',
            title: String.raw`Boltzmann Microstates and Entropy of Ideal Mixing via Stirling`,
            promptTex: String.raw`Mixing $N_1$ molecules of gas A and $N_2$ molecules of gas B ($N = N_1 + N_2$, mole fractions $x_i = N_i/N$) on $N$ lattice sites gives $\Omega = \dfrac{N!}{N_1!\,N_2!}$ distinguishable configurations. Apply Stirling's approximation $\ln M! \approx M\ln M - M$ to derive Boltzmann's mixing entropy $\Delta S_{\text{mix}} = k_B\ln\Omega$.`,
            solutionTex: String.raw`Taking the logarithm and expanding with $\ln M! \approx M\ln M - M$:
$$\ln\Omega = \ln N! - \ln N_1! - \ln N_2! \approx (N\ln N - N) - (N_1\ln N_1 - N_1) - (N_2\ln N_2 - N_2).$$
Because $N - N_1 - N_2 = 0$, the linear $-M$ terms cancel completely! Writing $N = N_1 + N_2$ inside $N\ln N$:
$$\ln\Omega \approx N_1(\ln N - \ln N_1) + N_2(\ln N - \ln N_2) = -N\left(\dfrac{N_1}{N}\ln\dfrac{N_1}{N} + \dfrac{N_2}{N}\ln\dfrac{N_2}{N}\right).$$
Multiplying by $k_B$ yields the exact **Gibbs / Shannon mixing entropy**:
$$\Delta S_{\text{mix}} = -N k_B\bigl(x_1\ln x_1 + x_2\ln x_2\bigr) > 0.$$`,
          },
          {
            id: 'ex-12-4-3',
            number: 'Example 12.4.3',
            title: String.raw`Evaluating Blackbody Bose and Degenerate Fermi Integrals`,
            promptTex: String.raw`Derive exact closed-form values for the Stefan–Boltzmann photon integral $I_{\text{B}} = \int_0^\infty \dfrac{x^3}{e^x - 1}\,dx$ and its Fermi–Dirac counterpart $I_{\text{F}} = \int_0^\infty \dfrac{x^3}{e^x + 1}\,dx$ using geometric series and $\zeta(4) = \dfrac{\pi^4}{90}$.`,
            solutionTex: String.raw`Factoring $e^{-x}$ out of both denominators for $x > 0$:
$$\dfrac{1}{e^x - 1} = \sum_{k=1}^\infty e^{-kx}, \qquad \dfrac{1}{e^x + 1} = \sum_{k=1}^\infty (-1)^{k-1}e^{-kx}.$$
Integrating term-by-term with $\int_0^\infty x^3 e^{-kx}\,dx = \dfrac{\Gamma(4)}{k^4} = \dfrac{6}{k^4}$:
$$I_{\text{B}} = 6\sum_{k=1}^\infty \dfrac{1}{k^4} = 6\,\zeta(4) = 6\left(\dfrac{\pi^4}{90}\right) = \dfrac{\pi^4}{15}.$$
For the alternating Fermi sum, separate even terms ($k = 2m$):
$$\sum_{k=1}^\infty \dfrac{(-1)^{k-1}}{k^4} = \sum_{k=1}^\infty \dfrac{1}{k^4} - 2\sum_{m=1}^\infty \dfrac{1}{(2m)^4} = \left(1 - \dfrac{2}{16}\right)\zeta(4) = \dfrac{7}{8}\zeta(4),$$
giving $I_{\text{F}} = \dfrac{7}{8}I_{\text{B}} = \dfrac{7\pi^4}{120}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-12-4-1',
            number: '12.13',
            title: 'Half-Peak Laplace Asymptotics for Modified Bessel $I_0(x)$',
            difficulty: 'Standard',
            promptTex: String.raw`The modified Bessel function has the integral representation $I_0(x) = \dfrac{1}{\pi}\int_0^\pi e^{x\cos\theta}\,d\theta$. Apply Laplace's method near the endpoint maximum $\theta = 0$ to prove that $I_0(x) \sim \dfrac{e^x}{\sqrt{2\pi x}}$ as $x \to \infty$.`,
            hintTex: String.raw`Expand $\cos\theta \approx 1 - \dfrac{\theta^2}{2}$ near $\theta = 0$, noting the integration interval $[0, \pi]$ captures only the positive half of the Gaussian peak!`,
            solutionTex: String.raw`Near $\theta = 0$ (where $f(\theta) = \cos\theta$ attains its maximum $1$ with $f'(0) = 0$ and $f''(0) = -1$), substitute $\cos\theta \approx 1 - \dfrac{1}{2}\theta^2$ and extend the upper limit $\pi \to \infty$:
$$I_0(x) \sim \dfrac{e^x}{\pi}\int_0^\infty e^{-x\theta^2/2}\,d\theta.$$
Because $\int_0^\infty e^{-a\theta^2}\,d\theta = \dfrac{1}{2}\sqrt{\dfrac{\pi}{a}}$ with $a = \dfrac{x}{2}$, we obtain
$$I_0(x) \sim \dfrac{e^x}{\pi}\cdot\dfrac{1}{2}\sqrt{\dfrac{2\pi}{x}} = \dfrac{e^x}{\sqrt{2\pi x}}.$$`,
          },
          {
            id: 'prob-12-4-2',
            number: '12.14',
            title: 'Central Binomial Asymptotics and 1D Random Walk Return',
            difficulty: 'Foundational',
            promptTex: String.raw`Apply Stirling's leading formula $n! \sim \sqrt{2\pi n}(n/e)^n$ to prove $\binom{2n}{n} \sim \dfrac{4^n}{\sqrt{\pi n}}$ for $n \gg 1$, and deduce the probability $P_{2n} = 2^{-2n}\binom{2n}{n}$ that a symmetric 1D random walk returns to the origin after $2n$ steps.`,
            hintTex: String.raw`Substitute Stirling's formula into $\dfrac{(2n)!}{(n!)^2}$ and cancel $(n/e)^{2n}$.`,
            solutionTex: String.raw`Substituting into $\binom{2n}{n} = \dfrac{(2n)!}{(n!)^2}$:
$$\binom{2n}{n} \sim \dfrac{\sqrt{4\pi n}\,(2n/e)^{2n}}{\bigl[\sqrt{2\pi n}\,(n/e)^n\bigr]^2} = \dfrac{2\sqrt{\pi n}\,2^{2n}(n/e)^{2n}}{2\pi n\,(n/e)^{2n}} = \dfrac{4^n}{\sqrt{\pi n}}.$$
Therefore, the random-walk return probability decays as $P_{2n} = 2^{-2n}\binom{2n}{n} \sim \dfrac{1}{\sqrt{\pi n}}$.`,
          },
          {
            id: 'prob-12-4-3',
            number: '12.15',
            title: 'Polylogarithm Representation of Fermi–Dirac Integrals',
            difficulty: 'Standard',
            promptTex: String.raw`From $\operatorname{Li}_s(z) = \sum_{k=1}^\infty \dfrac{z^k}{k^s}$ ($|z| < 1$), prove that $\int_0^\infty \dfrac{x^{s-1}}{z^{-1}e^x + 1}\,dx = -\Gamma(s)\operatorname{Li}_s(-z)$ for $s > 0$, and evaluate $\int_0^\infty \dfrac{x}{e^x + 1}\,dx$ at $z = 1$ using $\zeta(2) = \dfrac{\pi^2}{6}$.`,
            hintTex: String.raw`Expand $\dfrac{1}{z^{-1}e^x + 1} = \dfrac{z e^{-x}}{1 + z e^{-x}} = -\sum_{k=1}^\infty (-z)^k e^{-kx}$.`,
            solutionTex: String.raw`For $|z| \le 1$ and $x > 0$, $|z e^{-x}| < 1$, so the geometric series converges uniformly on compact subintervals of $(0, \infty)$:
$$\dfrac{1}{z^{-1}e^x + 1} = \dfrac{z e^{-x}}{1 - (-z e^{-x})} = -\sum_{k=1}^\infty (-z)^k e^{-kx}.$$
Integrating term-by-term with $\int_0^\infty x^{s-1}e^{-kx}\,dx = \dfrac{\Gamma(s)}{k^s}$ yields
$$\int_0^\infty \dfrac{x^{s-1}}{z^{-1}e^x + 1}\,dx = -\Gamma(s)\sum_{k=1}^\infty \dfrac{(-z)^k}{k^s} = -\Gamma(s)\operatorname{Li}_s(-z).$$
At $s = 2$ and $z = 1$, $\operatorname{Li}_2(-1) = -(1 - 2^{-1})\zeta(2) = -\dfrac{\pi^2}{12}$, so $\int_0^\infty \dfrac{x}{e^x+1}\,dx = -\Gamma(2)\left(-\dfrac{\pi^2}{12}\right) = \dfrac{\pi^2}{12}$.`,
          },
          {
            id: 'prob-12-4-4',
            number: '12.16',
            title: String.raw`Deriving the $\dfrac{1}{12N}$ Correction in Stirling’s Series`,
            difficulty: 'Derivation',
            promptTex: String.raw`Inside $N! = N^{N+1}e^{-N}\int_{-1}^\infty e^{-N u^2/2}\exp\!\bigl(N(\dfrac{u^3}{3} - \dfrac{u^4}{4} + \cdots)\bigr)\,du$, expand the non-Gaussian exponential to order $N^{-1}$ (keeping $u^3$, $u^4$, and $(u^3)^2$ terms) and compute Gaussian moments $\langle u^4 \rangle = 3/N^2$, $\langle u^6 \rangle = 15/N^3$ to derive the $+\dfrac{1}{12N}$ Stirling correction.`,
            hintTex: String.raw`Notice the odd $u^3$ term integrates to $0$ by symmetry, while $\dfrac{1}{2}\left(\dfrac{N u^3}{3}\right)^2 = \dfrac{N^2 u^6}{18}$ stays at order $O(N^{-1})$!`,
            solutionTex: String.raw`Rescaling $w = \sqrt{N}\,u$ ($u = w/\sqrt{N}$) makes all powers of $N$ transparent:
$$N\left(\dfrac{u^3}{3} - \dfrac{u^4}{4} + \cdots\right) = \dfrac{w^3}{3\sqrt{N}} - \dfrac{w^4}{4N} + O(N^{-3/2}).$$
Expanding $\exp\!\left(\dfrac{w^3}{3\sqrt{N}} - \dfrac{w^4}{4N}\right) = 1 + \dfrac{w^3}{3\sqrt{N}} + \left(\dfrac{w^6}{18N} - \dfrac{w^4}{4N}\right) + O(N^{-3/2})$ and averaging against the unit normal density $\dfrac{1}{\sqrt{2\pi}}e^{-w^2/2}$ (where $\langle w^3 \rangle = 0$, $\langle w^4 \rangle = 3$, $\langle w^6 \rangle = 15$):
$$\dfrac{\langle w^6 \rangle}{18 N} - \dfrac{\langle w^4 \rangle}{4 N} = \dfrac{15}{18 N} - \dfrac{3}{4 N} = \dfrac{10 - 9}{12 N} = +\dfrac{1}{12 N}.$$
Thus $N! = \sqrt{2\pi N}\left(\dfrac{N}{e}\right)^N\left(1 + \dfrac{1}{12N} + O(N^{-2})\right)$.`,
          },
        ],
        formulaSheet: [
          {
            name: "Laplace's Interior Saddle Formula",
            formulaTex: String.raw`\int_a^b g(t)e^{N f(t)}\,dt \sim g(t_0)e^{N f(t_0)}\sqrt{\dfrac{2\pi}{N|f''(t_0)|}} \qquad \bigl(f'(t_0) = 0, \; f''(t_0) < 0\bigr)`,
            conditionNote: String.raw`Halve the prefactor when the stationary maximum $t_0$ lies on an endpoint $a$ or $b$`,
          },
          {
            name: "Stirling's Asymptotic Formula",
            formulaTex: String.raw`N! \sim \sqrt{2\pi N}\left(\dfrac{N}{e}\right)^N\left(1 + \dfrac{1}{12N} + \cdots\right), \qquad \ln N! \approx N\ln N - N + \dfrac{1}{2}\ln(2\pi N)`,
            conditionNote: String.raw`Valid for $N \gg 1$; thermodynamic limit drops $\dfrac{1}{2}\ln(2\pi N)$ relative to $N$`,
          },
          {
            name: 'Bose–Einstein & Fermi–Dirac Polylogarithms',
            formulaTex: String.raw`\int_0^\infty \dfrac{x^{s-1}}{z^{-1}e^x \mp 1}\,dx = \pm\Gamma(s)\operatorname{Li}_s(\pm z), \qquad \zeta(2) = \dfrac{\pi^2}{6}, \quad \zeta(4) = \dfrac{\pi^4}{90}`,
            conditionNote: String.raw`Upper sign ($-$ denominator) gives Bose $+\Gamma\operatorname{Li}_s(z)$; lower sign ($+$) gives Fermi $-\Gamma\operatorname{Li}_s(-z)$`,
          },
        ],
        commonMistakes: [
          String.raw`Missing the factor of $\dfrac{1}{2}$ in Laplace's method when the maximum $t_0$ occurs at an interval endpoint ($a$ or $b$) with $f'(t_0) = 0$ (as in $I_0(x)$).`,
          String.raw`Dropping the $\dfrac{N^2 u^6}{18}$ term when computing the $O(N^{-1})$ Stirling correction (the odd $u^3$ term vanishes, yet its \emph{square} scales as $N^2 \cdot N^{-3} = N^{-1}$, contributing $+\dfrac{15}{18N}$!).`,
          String.raw`Confusing $\ln N! \approx N\ln N - N$ (valid in large-$N$ entropy differences where errors $O(\ln N)$ cancel or are tiny) with $N! \approx (N/e)^N$, which misses the essential $\sqrt{2\pi N}$ prefactor when computing actual factorials or binomial ratios.`,
        ],
      },
    ],
  };

export default chapter;
