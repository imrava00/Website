import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 13,
    title: 'Series Solutions of Differential Equations',
    subtitle: 'Ordinary points, Frobenius expansions, Hermite, Legendre, Laguerre & Bessel eigenfunctions, and Sturm–Liouville theory.',
    sections: [
      {
        id: '13-1',
        chapterNumber: 13,
        sectionCode: '13.1',
        title: 'Ordinary Points, Power Series Solutions, and Hermite Polynomials',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['1-4', '9-2'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Molecular Vibrations & Harmonic Limit',
            context: 'Harmonic-oscillator Hermite eigenfunctions, zero-point energy, and vibrational dipole selection rules.',
          },
          {
            pageId: 'particle-box',
            label: 'Quantum Wavefunctions & Nodes',
            context: 'Comparing Hermite–Gaussian bound states and zero-point confinement with square-well modes.',
          },
        ],
        learningObjectives: [
          String.raw`Classify ordinary points versus singular points for second-order linear ODEs and predict the guaranteed radius of convergence $R$ via Fuchs' theorem.`,
          String.raw`Construct power series solutions around an ordinary point $x_0$ by shifting summation indices and solving the resulting recurrence relation.`,
          String.raw`Derive Hermite's equation $y'' - 2x y' + 2\nu y = 0$ from the quantum harmonic oscillator and show why normalizability forces $\nu = n \in \mathbb{Z}_{\ge 0}$.`,
          String.raw`Compute $H_n(x)$, ladder identities, and expectation values $\langle x^2 \rangle_n$ using Rodrigues' formula, the generating function, and weighted orthogonality.`,
        ],
        overviewTex: String.raw`Most physically important second-order linear ODEs (including the Airy equation, the quantum harmonic oscillator, and Legendre's equation away from the poles) cannot be solved in terms of elementary functions. Yet whenever the coefficient functions are analytic near $x_0$, **Fuchs' theorem** guarantees that the general solution is a convergent Taylor series whose coefficients satisfy a clean algebraic recurrence.

In quantum mechanics, the **quantum harmonic oscillator** showcases the deepest consequence of series methods: after factoring out the Gaussian tail $e^{-x^2/2}$, any non-terminating power series grows like $e^{+x^2}$ and destroys square-integrability. Forcing the series to terminate at a polynomial **quantizes the vibrational energy** $E_n = \hbar\omega\left(n + \dfrac{1}{2}\right)$ and yields the **Hermite polynomials** $H_n(x)$.`,
        lectureBlocks: [
          {
            id: '13-1-ordinary-fuchs',
            heading: "Ordinary Points and Fuchs' Convergence Theorem",
            bodyTex: String.raw`Write a homogeneous second-order linear ODE in normalized standard form:
$$y'' + P(x)y' + Q(x)y = 0.$$
A point $x_0$ is an **ordinary point** if both $P(x)$ and $Q(x)$ are analytic at $x_0$ (meaning each equals its Taylor series on some disk $|x - x_0| < r$). Otherwise $x_0$ is a **singular point**.

\begin{theorem}[Fuchs' Theorem for Ordinary Points]
If $x_0$ is an ordinary point of $y'' + P(x)y' + Q(x)y = 0$, then every solution is analytic in a neighborhood of $x_0$ and admits a unique power series representation
$$y(x) = \sum_{k=0}^{\infty} a_k (x - x_0)^k$$
whose radius of convergence $R$ is at least the distance in the complex plane $\mathbb{C}$ from $x_0$ to the nearest singularity of $P(x)$ or $Q(x)$.
\end{theorem}

Always inspect singularities in $\mathbb{C}$, not just on $\mathbb{R}$! For example, $(1 + x^2)y'' + y' - y = 0$ has $P(x) = \dfrac{1}{1 + x^2}$ and $Q(x) = -\dfrac{1}{1 + x^2}$, which are smooth everywhere on $\mathbb{R}$ yet have poles at $x = \pm i$. Around $x_0 = 0$, the distance to $\pm i$ is $1$, so Fuchs' theorem guarantees $R \ge 1$ (and around $x_0 = 2$, $R \ge |2 - i| = \sqrt{5}$).`,
          },
          {
            id: '13-1-qho-hermite',
            heading: 'From the Quantum Harmonic Oscillator to Hermite’s Equation',
            bodyTex: String.raw`The 1D stationary Schrödinger equation for a diatomic bond vibration of reduced mass $\mu$ and force constant $k = \mu\omega^2$ is
$$-\dfrac{\hbar^2}{2\mu}\dfrac{d^2\psi}{dq^2} + \dfrac{1}{2}\mu\omega^2 q^2 \psi = E\psi.$$
Introducing the dimensionless coordinate $x = \sqrt{\dfrac{\mu\omega}{\hbar}}\,q$ and dimensionless energy $\varepsilon = \dfrac{2E}{\hbar\omega}$ simplifies this to
$$\dfrac{d^2\psi}{dx^2} + (\varepsilon - x^2)\psi = 0.$$
At large $|x|$, $\psi'' \approx x^2\psi$, so asymptotic solutions scale as $e^{\pm x^2/2}$. Square-integrability ($\int_{-\infty}^{\infty} |\psi|^2\,dx < \infty$) rejects $e^{+x^2/2}$. Peeling off the Gaussian asymptotic factor via $\psi(x) = H(x)e^{-x^2/2}$ gives $\psi' = (H' - xH)e^{-x^2/2}$ and $\psi'' = \bigl[H'' - 2x H' + (x^2 - 1)H\bigr]e^{-x^2/2}$. Substituting back cancels $x^2 H$ cleanly and yields **Hermite's differential equation** ($2\nu = \varepsilon - 1$):
$$H''(x) - 2x H'(x) + 2\nu H(x) = 0.$$

Because $P(x) = -2x$ and $Q(x) = 2\nu$ are entire, $x_0 = 0$ is ordinary with $R = \infty$. Substituting $H(x) = \sum_{k=0}^\infty a_k x^k$ gives:
$$\sum_{k=2}^{\infty} k(k-1)a_k x^{k-2} - 2\sum_{k=1}^{\infty} k a_k x^k + 2\nu\sum_{k=0}^{\infty} a_k x^k = 0.$$
Shifting $k \to k + 2$ in the first sum yields the **two-step Hermite recurrence**:
$$a_{k+2} = \dfrac{2(k - \nu)}{(k+2)(k+1)}\,a_k \qquad (k \ge 0).$$
If the series does not terminate, then for large $k$ the ratio behaves like $\dfrac{a_{k+2}}{a_k} \sim \dfrac{2}{k}$, matching the Taylor coefficients of $e^{x^2} = \sum_{m=0}^\infty \dfrac{x^{2m}}{m!}$ (where $\dfrac{c_{2m+2}}{c_{2m}} = \dfrac{1}{m+1} = \dfrac{2}{2m+2}$). Consequently $\psi(x) = H(x)e^{-x^2/2} \sim C e^{+x^2/2} \to \infty$! Normalizability therefore forces the series to **truncate** at some degree $\nu = n \in \mathbb{Z}_{\ge 0}$, giving $\varepsilon_n = 2n + 1$ and the quantized energy spectrum
$$E_n = \hbar\omega\left(n + \dfrac{1}{2}\right) \qquad (n = 0, 1, 2, \dots).$$`,
          },
          {
            id: '13-1-rodrigues-generating',
            heading: "Hermite Polynomials, Rodrigues' Formula, and Generating Function",
            bodyTex: String.raw`Because the even ($a_0$) and odd ($a_1$) chains decouple, truncating at $\nu = n$ leaves one polynomial solution $H_n(x)$ of definite parity $(-1)^n$ (while the other parity chain must be killed by setting its seed to $0$). By physicist's convention, the leading term of $H_n(x)$ is $2^n x^n$:
$$H_0(x) = 1, \quad H_1(x) = 2x, \quad H_2(x) = 4x^2 - 2, \quad H_3(x) = 8x^3 - 12x, \quad H_4(x) = 16x^4 - 48x^2 + 12.$$
Two compact analytical tools generate every property of $H_n(x)$ without solving recurrences:

\begin{definition}[Rodrigues' Formula & Generating Function for $H_n$]
$$H_n(x) = (-1)^n e^{x^2}\dfrac{d^n}{dx^n}\!\left(e^{-x^2}\right), \qquad g(x, t) = e^{2xt - t^2} = \sum_{n=0}^{\infty} H_n(x)\,\dfrac{t^n}{n!}.$$
\end{definition}

Differentiating $g(x, t) = e^{x^2}e^{-(t-x)^2}$ directly links the two expressions: since $\partial_t\bigl[e^{-(t-x)^2}\bigr] = -\partial_x\bigl[e^{-(t-x)^2}\bigr]$, evaluating $\left.\dfrac{\partial^n g}{\partial t^n}\right|_{t=0}$ reproduces Rodrigues' formula identically. Moreover, integrating $g(x,s)g(x,t)e^{-x^2}$ over $(-\infty, \infty)$ establishes both **weighted orthogonality** and the **normalized QHO wavefunctions**:
$$\int_{-\infty}^{\infty} H_m(x)H_n(x)e^{-x^2}\,dx = \sqrt{\pi}\,2^n n!\,\delta_{mn}, \qquad \psi_n(q) = \left(\dfrac{\mu\omega}{\pi\hbar}\right)^{1/4}\dfrac{1}{\sqrt{2^n n!}}\,H_n(x)\,e^{-x^2/2}.$$`,
          },
        ],
        visualId: 'series-frobenius-hermite',
        workedExamples: [
          {
            id: 'ex-13-1-1',
            number: 'Example 13.1.1',
            title: String.raw`Power Series Solution of Airy's Equation $y'' - x y = 0$`,
            promptTex: String.raw`Find two linearly independent power series solutions of Airy's equation $y'' - x y = 0$ about $x_0 = 0$, state their radius of convergence, and write the first three nonzero terms of each.`,
            stepsNote: String.raw`Airy's equation models a quantum particle in a linear triangular potential $V(x) = F x$ near a classical turning point.`,
            solutionTex: String.raw`\textbf{Step 1: Check singular points and substitute $y = \sum_{k=0}^\infty a_k x^k$.}
Here $P(x) = 0$ and $Q(x) = -x$ are entire functions, so $x_0 = 0$ is an ordinary point and Fuchs' theorem guarantees $R = \infty$. Differentiating term-by-term:
$$\sum_{k=2}^{\infty} k(k-1)a_k x^{k-2} - \sum_{k=0}^{\infty} a_k x^{k+1} = 0.$$

\textbf{Step 2: Isolate the lowest power and align indices.}
Set $m = k - 2$ in the first sum and $m = k + 1$ in the second:
$$2a_2 + \sum_{m=1}^{\infty} \bigl[(m+2)(m+1)a_{m+2} - a_{m-1}\bigr]x^m = 0.$$
Thus $a_2 = 0$, and for $k = m - 1 \ge 0$ we obtain the **three-step recurrence**:
$$a_{k+3} = \dfrac{a_k}{(k+3)(k+2)} \qquad (k \ge 0).$$

\textbf{Step 3: Construct the two independent solutions.}
Because $a_2 = 0$, every $a_{3m+2} = 0$. Setting $(a_0, a_1) = (1, 0)$ and $(0, 1)$ gives:
\begin{align*}
y_1(x) &= 1 + \dfrac{x^3}{3\cdot 2} + \dfrac{x^6}{6\cdot 5\cdot 3\cdot 2} + \cdots = 1 + \dfrac{x^3}{6} + \dfrac{x^6}{180} + \cdots, \\
y_2(x) &= x + \dfrac{x^4}{4\cdot 3} + \dfrac{x^7}{7\cdot 6\cdot 4\cdot 3} + \cdots = x + \dfrac{x^4}{12} + \dfrac{x^7}{504} + \cdots.
\end{align*}`,
          },
          {
            id: 'ex-13-1-2',
            number: 'Example 13.1.2',
            title: String.raw`Hermite Orthogonality and Ladder Identities via $g(x, t) = e^{2xt - t^2}$`,
            promptTex: String.raw`Use the generating function $g(x, t) = e^{2xt - t^2} = \sum_{n=0}^{\infty} H_n(x)\dfrac{t^n}{n!}$ to prove: (a) $H_n'(x) = 2n H_{n-1}(x)$, (b) $H_{n+1}(x) = 2x H_n(x) - 2n H_{n-1}(x)$, and (c) $\int_{-\infty}^{\infty} H_m(x)H_n(x)e^{-x^2}\,dx = \sqrt{\pi}\,2^n n!\,\delta_{mn}$.`,
            solutionTex: String.raw`\textbf{Part (a): Differentiate with respect to $x$.}
Since $\dfrac{\partial g}{\partial x} = 2t\,g(x, t)$:
$$\sum_{n=1}^{\infty} H_n'(x)\,\dfrac{t^n}{n!} = 2t\sum_{m=0}^{\infty} H_m(x)\,\dfrac{t^m}{m!} = \sum_{n=1}^{\infty} 2n H_{n-1}(x)\,\dfrac{t^n}{n!}.$$
Equating coefficients of $t^n / n!$ yields $H_n'(x) = 2n H_{n-1}(x)$.

\textbf{Part (b): Differentiate with respect to $t$.}
Since $\dfrac{\partial g}{\partial t} = (2x - 2t)g(x, t)$:
$$\sum_{n=0}^{\infty} H_{n+1}(x)\,\dfrac{t^n}{n!} = 2x\sum_{n=0}^{\infty} H_n(x)\,\dfrac{t^n}{n!} - 2\sum_{n=1}^{\infty} n H_{n-1}(x)\,\dfrac{t^n}{n!}.$$
Matching coefficients of $t^n / n!$ gives $H_{n+1}(x) = 2x H_n(x) - 2n H_{n-1}(x)$ (with $H_{-1} \equiv 0$).

\textbf{Part (c): Gaussian overlap of $g(x, s)g(x, t)$.}
Complete the square inside the exponent:
\begin{align*}
\int_{-\infty}^{\infty} g(x, s)g(x, t)e^{-x^2}\,dx &= \int_{-\infty}^{\infty} e^{-x^2 + 2(s+t)x - s^2 - t^2}\,dx \\
&= e^{2st}\int_{-\infty}^{\infty} e^{-(x - s - t)^2}\,dx = \sqrt{\pi}\,e^{2st} = \sqrt{\pi}\sum_{n=0}^{\infty} \dfrac{2^n s^n t^n}{n!}.
\end{align*}
Expanding the left-hand side as $\sum_{m,n=0}^\infty \left[\int_{-\infty}^{\infty} H_m H_n e^{-x^2}\,dx\right]\dfrac{s^m t^n}{m!\,n!}$ and matching $s^m t^n$ proves orthogonality ($m \neq n$) and $\int_{-\infty}^{\infty} [H_n(x)]^2 e^{-x^2}\,dx = \sqrt{\pi}\,2^n n!$.`,
          },
          {
            id: 'ex-13-1-3',
            number: 'Example 13.1.3',
            title: String.raw`Selection Rule $\Delta n = \pm 1$ and the Quantum Virial Theorem`,
            promptTex: String.raw`Using $x H_n(x) = \dfrac{1}{2}H_{n+1}(x) + n H_{n-1}(x)$ and normalized states $\psi_n(x) = (\pi 2^{2n}(n!)^2)^{-1/4} H_n(x)e^{-x^2/2}$, compute the dipole transition matrix element $\langle \psi_m | x | \psi_n \rangle$ and the mean potential energy $\langle V \rangle_n = \dfrac{1}{2}\hbar\omega\langle \psi_n | x^2 | \psi_n \rangle$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\langle \psi_m | x | \psi_n \rangle$.}
Substituting $x H_n = \dfrac{1}{2}H_{n+1} + n H_{n-1}$ and using Hermite orthogonality:
\begin{align*}
\langle \psi_m | x | \psi_n \rangle &= \dfrac{1}{\sqrt{\pi\,2^{m+n}\,m!\,n!}}\int_{-\infty}^{\infty} H_m(x)\!\left[\dfrac{1}{2}H_{n+1}(x) + n H_{n-1}(x)\right]e^{-x^2}\,dx \\
&= \sqrt{\dfrac{n+1}{2}}\,\delta_{m,n+1} + \sqrt{\dfrac{n}{2}}\,\delta_{m,n-1}.
\end{align*}
Thus electric-dipole transitions ($q = \sqrt{\hbar/(\mu\omega)}\,x$) are strictly allowed only for $\Delta n = \pm 1$!

\textbf{Step 2: Compute $\langle \psi_n | x^2 | \psi_n \rangle$ and $\langle V \rangle_n$.}
Integrating $|x\psi_n|^2$ via Parseval's orthogonality of $\dfrac{1}{2}H_{n+1} + n H_{n-1}$:
\begin{align*}
\langle \psi_n | x^2 | \psi_n \rangle &= \dfrac{1}{\sqrt{\pi}\,2^n n!}\left[\dfrac{1}{4}\sqrt{\pi}\,2^{n+1}(n+1)! + n^2 \sqrt{\pi}\,2^{n-1}(n-1)!\right] \\
&= \dfrac{n+1}{2} + \dfrac{n}{2} = n + \dfrac{1}{2}.
\end{align*}
Hence $\langle V \rangle_n = \dfrac{1}{2}\hbar\omega\left(n + \dfrac{1}{2}\right) = \dfrac{1}{2}E_n$, confirming the **quantum virial theorem** $\langle T \rangle_n = \langle V \rangle_n = \dfrac{1}{2}E_n$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-13-1-1',
            number: '13.1',
            title: String.raw`Complex Singularities and Exact Polynomial Solutions`,
            difficulty: 'Foundational',
            promptTex: String.raw`Consider $(1 + x^2)y'' - 4x y' + 6y = 0$. (a) Find the minimum guaranteed radius of convergence $R$ of power series solutions about $x_0 = 0$ and about $x_0 = 2$ without solving the ODE. (b) Solve the recurrence at $x_0 = 0$ and show that both linearly independent solutions actually terminate as polynomials with $R = \infty$!`,
            hintTex: String.raw`Divide by $1 + x^2$ to locate poles at $x = \pm i$ in $\mathbb{C}$. For part (b), show $(k^2 - 5k + 6)a_k = (k-2)(k-3)a_k$ controls the numerator of $a_{k+2}$.`,
            solutionTex: String.raw`(a) Dividing by $1 + x^2$ gives $P(x) = -\dfrac{4x}{1+x^2}$ and $Q(x) = \dfrac{6}{1+x^2}$, whose singularities lie at $x = \pm i$. By Fuchs' theorem, at $x_0 = 0$ we get $R \ge |0 - i| = 1$, and at $x_0 = 2$ we get $R \ge |2 - i| = \sqrt{5}$.

(b) Substituting $y = \sum_{k=0}^\infty a_k x^k$ into $(1 + x^2)y'' - 4x y' + 6y = 0$ gives
$$\sum_{k=0}^\infty \bigl[(k+2)(k+1)a_{k+2} + (k(k-1) - 4k + 6)a_k\bigr]x^k = 0.$$
Factoring $k^2 - 5k + 6 = (k-2)(k-3)$ gives:
$$a_{k+2} = -\dfrac{(k-2)(k-3)}{(k+2)(k+1)}a_k.$$
For $k = 0$: $a_2 = -\dfrac{6}{2}a_0 = -3a_0$; for $k = 2$: $a_4 = 0$, giving $y_1(x) = 1 - 3x^2$. For $k = 1$: $a_3 = -\dfrac{2}{6}a_1 = -\dfrac{1}{3}a_1$; for $k = 3$: $a_5 = 0$, giving $y_2(x) = x - \dfrac{1}{3}x^3$. Both polynomials converge for all $x \in \mathbb{C}$ ($R = \infty$), showing Fuchs' bound is a safe *lower* bound.`,
          },
          {
            id: 'prob-13-1-2',
            number: '13.2',
            title: String.raw`Solving $y'' + 2x y' + 2y = 0$ by Power Series`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve $y'' + 2x y' + 2y = 0$ around $x_0 = 0$ by power series. Express the even solution $y_1(x)$ ($y_1(0)=1, y_1'(0)=0$) in exact closed elementary form, and write the first three nonzero terms of the odd solution $y_2(x)$ ($y_2(0)=0, y_2'(0)=1$).`,
            hintTex: String.raw`Show that $(k+2)(k+1)a_{k+2} + 2(k+1)a_k = 0$ simplifies immediately by canceling $k + 1$.`,
            solutionTex: String.raw`Substituting $y = \sum_{k=0}^\infty a_k x^k$ gives:
$$\sum_{k=0}^\infty \bigl[(k+2)(k+1)a_{k+2} + 2(k+1)a_k\bigr]x^k = 0 \implies a_{k+2} = -\dfrac{2}{k+2}a_k.$$
For the even chain ($a_0 = 1, a_1 = 0$), $a_{2m} = \dfrac{(-1)^m}{m!}$, so
$$y_1(x) = \sum_{m=0}^{\infty} \dfrac{(-x^2)^m}{m!} = e^{-x^2}.$$
For the odd chain ($a_0 = 0, a_1 = 1$), $a_3 = -\dfrac{2}{3}$, $a_5 = -\dfrac{2}{5}a_3 = \dfrac{4}{15}$, so
$$y_2(x) = x - \dfrac{2}{3}x^3 + \dfrac{4}{15}x^5 - \cdots = e^{-x^2}\int_0^x e^{t^2}\,dt.$$`,
          },
          {
            id: 'prob-13-1-3',
            number: '13.3',
            title: String.raw`Evaluating $H_4(x)$, $H_5(x)$, and $\psi_2(x)$ Normalization`,
            difficulty: 'Standard',
            promptTex: String.raw`Using Rodrigues' formula or the ladder relation $H_{n+1} = 2x H_n - 2n H_{n-1}$, find $H_5(x)$ explicitly from $H_3(x) = 8x^3 - 12x$ and $H_4(x) = 16x^4 - 48x^2 + 12$. Then verify directly by Gaussian integration that $\psi_2(x) = \left(\dfrac{1}{8\sqrt{\pi}}\right)^{1/2}(4x^2 - 2)e^{-x^2/2}$ is normalized.`,
            hintTex: String.raw`Recall $\int_{-\infty}^\infty x^{2k} e^{-x^2}\,dx = \Gamma\!\left(k + \dfrac{1}{2}\right)$: specifically $\int e^{-x^2} = \sqrt{\pi}$, $\int x^2 e^{-x^2} = \dfrac{\sqrt{\pi}}{2}$, and $\int x^4 e^{-x^2} = \dfrac{3\sqrt{\pi}}{4}$.`,
            solutionTex: String.raw`Applying $H_5(x) = 2x H_4(x) - 8 H_3(x)$:
$$H_5(x) = 2x(16x^4 - 48x^2 + 12) - 8(8x^3 - 12x) = 32x^5 - 160x^3 + 120x.$$
To verify $\int_{-\infty}^{\infty} |\psi_2(x)|^2\,dx = 1$:
\begin{align*}
\dfrac{1}{8\sqrt{\pi}}\int_{-\infty}^{\infty} (16x^4 - 16x^2 + 4)e^{-x^2}\,dx &= \dfrac{1}{8\sqrt{\pi}}\left[16\left(\dfrac{3\sqrt{\pi}}{4}\right) - 16\left(\dfrac{\sqrt{\pi}}{2}\right) + 4\sqrt{\pi}\right] \\
&= \dfrac{12 - 8 + 4}{8} = 1.
\end{align*}`,
          },
          {
            id: 'prob-13-1-4',
            number: '13.4',
            title: String.raw`Proving Hermite's ODE Directly from Rodrigues' Formula`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $u(x) = e^{-x^2}$, which satisfies $u'(x) + 2x u(x) = 0$. Differentiate this first-order identity $n + 1$ times using Leibniz's rule $\dfrac{d^m}{dx^m}(f g) = \sum_{j=0}^m \binom{m}{j} f^{(j)} g^{(m-j)}$ to prove that $H_n(x) = (-1)^n e^{x^2} u^{(n)}(x)$ satisfies $H_n'' - 2x H_n' + 2n H_n = 0$.`,
            hintTex: String.raw`With $f = 2x$, all derivatives $f^{(j)}$ vanish for $j \ge 2$, leaving only $j = 0$ and $j = 1$ in Leibniz's sum!`,
            solutionTex: String.raw`Applying $\dfrac{d^{n+1}}{dx^{n+1}}$ to $u' + 2x u = 0$ with $f(x) = 2x$ ($f' = 2$, $f'' = 0$):
$$u^{(n+2)} + 2x u^{(n+1)} + 2(n+1)u^{(n)} = 0.$$
Now substitute $u^{(n)} = (-1)^n e^{-x^2} H_n$:
\begin{align*}
u^{(n+1)} &= (-1)^n e^{-x^2}(H_n' - 2x H_n), \\
u^{(n+2)} &= (-1)^n e^{-x^2}\bigl[H_n'' - 4x H_n' + (4x^2 - 2)H_n\bigr].
\end{align*}
Dividing the $u^{(n+2)} + 2x u^{(n+1)} + 2(n+1)u^{(n)} = 0$ relation by $(-1)^n e^{-x^2}$ gives:
$$\bigl[H_n'' - 4x H_n' + (4x^2 - 2)H_n\bigr] + 2x(H_n' - 2x H_n) + 2(n+1)H_n = H_n'' - 2x H_n' + 2n H_n = 0.$$`,
          },
        ],
        formulaSheet: [
          {
            name: "Hermite's ODE & QHO Energies",
            formulaTex: String.raw`H_n'' - 2x H_n' + 2n H_n = 0, \qquad E_n = \hbar\omega\left(n + \dfrac{1}{2}\right) \quad (n \in \mathbb{Z}_{\ge 0})`,
            conditionNote: String.raw`Dimensionless $x = \sqrt{\dfrac{\mu\omega}{\hbar}}\,q$, $\psi_n(x) \propto H_n(x)e^{-x^2/2}$`,
          },
          {
            name: "Rodrigues' Formula & Generating Function",
            formulaTex: String.raw`H_n(x) = (-1)^n e^{x^2}\dfrac{d^n}{dx^n}\!\left(e^{-x^2}\right), \qquad e^{2xt - t^2} = \sum_{n=0}^{\infty} H_n(x)\dfrac{t^n}{n!}`,
            conditionNote: String.raw`Physicist's convention: leading term $2^n x^n$, parity $H_n(-x) = (-1)^n H_n(x)$`,
          },
          {
            name: 'Hermite Ladder Identities & Orthogonality',
            formulaTex: String.raw`H_n' = 2n H_{n-1}, \quad H_{n+1} = 2x H_n - 2n H_{n-1}, \quad \int_{-\infty}^{\infty} H_m H_n e^{-x^2}\,dx = \sqrt{\pi}\,2^n n!\,\delta_{mn}`,
            conditionNote: String.raw`Weight function $w(x) = e^{-x^2}$ on $(-\infty, \infty)$`,
          },
        ],
        commonMistakes: [
          String.raw`Checking only real denominators when applying Fuchs' theorem: $(1 + x^2)$ never vanishes on $\mathbb{R}$, yet its complex roots $\pm i$ restrict the guaranteed Taylor radius about $x_0 = 0$ to $R \ge 1$.`,
          String.raw`Confusing the **physicist's Hermite polynomials** $H_n(x) = (-1)^n e^{x^2}D^n(e^{-x^2})$ (used in quantum mechanics) with the **probabilist's** $He_n(x) = (-1)^n e^{x^2/2}D^n(e^{-x^2/2}) = 2^{-n/2}H_n(x/\sqrt{2})$.`,
          String.raw`Forgetting to set the non-terminating parity seed to zero when $\nu = n$: for $n = 2$, $a_0$ truncates to $H_2(x)$, while $a_1 \neq 0$ produces an infinite odd series diverging as $e^{x^2}$!`,
        ],
      },
      {
        id: '13-2',
        chapterNumber: 13,
        sectionCode: '13.2',
        title: 'Regular Singular Points and the Method of Frobenius',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['13-1', '9-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals near the Nucleus',
            context: 'Centrifugal barrier indicial roots r = l and r = -l-1 governing s, p, d, f orbital behavior at r -> 0.',
          },
          {
            pageId: 'rydberg-spectroscopy',
            label: 'Hydrogenic Bound States',
            context: 'Radial wavefunction regularity at the Coulomb singularity r = 0.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish regular singular points from irregular singular points (including at $x = \infty$ via $t = 1/x$).`,
          String.raw`Derive and solve the indicial equation $F(r) = r(r-1) + p_0 r + q_0 = 0$ for a Frobenius ansatz $y = x^r \sum a_k x^k$.`,
          String.raw`Classify the second linearly independent solution across all three Frobenius cases ($r_1 - r_2 \notin \mathbb{Z}$, $r_1 = r_2$, and $r_1 - r_2 \in \mathbb{Z}_{>0}$).`,
          String.raw`Compute the logarithmic second solution using $\left.\dfrac{\partial y(x, r)}{\partial r}\right|_{r = r_1}$ and apply Frobenius analysis to the 3D centrifugal barrier.`,
        ],
        overviewTex: String.raw`In three-dimensional physics and chemistry, nearly every important differential equation (Bessel's equation, Legendre's equation at the poles, and the hydrogen radial Schrödinger equation at the Coulomb core) has a singularity at the origin $x_0 = 0$. Ordinary Taylor series fail there because solutions can behave like $x^{1/2}$, $x^{-\ell-1}$, or $\ln x$.

When the singularity is mild enough to be a **regular singular point**, the **Method of Frobenius** extends power series by pulling out a leading fractional or negative power $x^r$. The **indicial equation** determines the allowed exponents $r_1, r_2$, explaining both why atomic radial orbitals scale as $r^\ell$ near the nucleus and when logarithmic singularities ($\ln x$) appear.`,
        lectureBlocks: [
          {
            id: '13-2-regular-singular',
            heading: 'Regular vs. Irregular Singular Points and the Indicial Equation',
            bodyTex: String.raw`Consider $y'' + P(x)y' + Q(x)y = 0$ at a singular point $x_0$ (taken as $x_0 = 0$ by shifting $x \mapsto x - x_0$).
\begin{definition}[Regular Singular Point]
$x_0 = 0$ is a **regular singular point** if at least one of $P(x), Q(x)$ is singular at $0$, yet **both** $p(x) = x P(x)$ and $q(x) = x^2 Q(x)$ are analytic at $x = 0$:
$$x^2 y'' + x\,p(x)\,y' + q(x)\,y = 0, \qquad p(x) = \sum_{n=0}^{\infty} p_n x^n, \quad q(x) = \sum_{n=0}^{\infty} q_n x^n.$$
Otherwise $x_0 = 0$ is an **irregular singular point** (for example $x^3 y'' + y = 0$, where $x^2 Q(x) = 1/x$ diverges). To classify $x = \infty$, substitute $x = 1/t$ ($\dfrac{d}{dx} = -t^2\dfrac{d}{dt}$) and test $t = 0$.
\end{definition}

For a regular singular point at $x = 0$ (focusing on $x > 0$; replace $x$ by $|x|$ for $x < 0$), insert the **Frobenius ansatz** $y(x, r) = \sum_{k=0}^\infty a_k x^{k+r}$ with $a_0 \neq 0$:
$$\mathcal{L}[y(x, r)] = \sum_{k=0}^{\infty}\Biggl\{F(r + k)a_k + \sum_{j=0}^{k-1}\bigl[(r+j)p_{k-j} + q_{k-j}\bigr]a_j\Biggr\}x^{k+r} = 0,$$
where the **$k = 0$ coefficient** gives the **indicial polynomial**:
$$F(r) = r(r - 1) + p_0 r + q_0 = 0.$$
Ordering real roots as $r_1 \ge r_2$ (or $\operatorname{Re} r_1 \ge \operatorname{Re} r_2$), notice that $F(r_1 + k) = k(k + r_1 - r_2)$ can **never vanish** for $k \ge 1$. Therefore, **the larger root $r_1$ always generates a genuine log-free Frobenius series** $y_1(x) = x^{r_1}\sum_{k=0}^\infty a_k x^k$!`,
          },
          {
            id: '13-2-three-cases',
            heading: "Frobenius' Theorem: Three Cases for the Second Solution",
            bodyTex: String.raw`Whether the smaller root $r_2$ produces a second pure Frobenius series depends entirely on whether $F(r_2 + k) = k(k - (r_1 - r_2))$ hits zero for some integer $k \ge 1$:

\begin{theorem}[Method of Frobenius: Three Cases]
Let $r_1 \ge r_2$ be real roots of $F(r) = 0$ at a regular singular point $x_0 = 0$. One solution is always $y_1(x) = x^{r_1}\sum_{k=0}^\infty a_k x^k$ ($a_0 = 1$). A linearly independent second solution $y_2(x)$ takes the form:
1. **Case I ($r_1 - r_2 \notin \mathbb{Z}$):** $F(r_2 + k) \neq 0$ for all $k \ge 1$, so $y_2(x) = x^{r_2}\sum_{k=0}^\infty b_k x^k$ ($b_0 = 1$) is also a pure Frobenius series.
2. **Case II ($r_1 = r_2$):** Double root; $y_2$ **always** contains a logarithm:
$$y_2(x) = y_1(x)\ln x + x^{r_1}\sum_{k=1}^{\infty} b_k x^k = \left.\dfrac{\partial y(x, r)}{\partial r}\right|_{r = r_1}.$$
3. **Case III ($r_1 - r_2 = N \in \mathbb{Z}_{>0}$):** At step $k = N$, $F(r_2 + N) = F(r_1) = 0$, giving $0 \cdot b_N = \text{RHS}_N$:
$$y_2(x) = C\,y_1(x)\ln x + x^{r_2}\sum_{k=0}^{\infty} b_k x^k \qquad (b_0 = 1).$$
If $\text{RHS}_N \neq 0$, then $C \neq 0$ is mandatory (logarithmic breakdown). If $\text{RHS}_N = 0$ accidentally, then $C = 0$ and $b_N$ is arbitrary, yielding a **log-free** second Frobenius series!
\end{theorem}`,
          },
          {
            id: '13-2-centrifugal-barrier',
            heading: 'Physical Application: The 3D Centrifugal Barrier at $r = 0$',
            bodyTex: String.raw`In spherical coordinates, any central-potential radial Schrödinger equation has the local form near $r \to 0^+$:
$$\dfrac{d^2 R}{dr^2} + \dfrac{2}{r}\dfrac{dR}{dr} + \left[\dfrac{2\mu}{\hbar^2}\bigl(E - V(r)\bigr) - \dfrac{\ell(\ell+1)}{r^2}\right]R = 0.$$
Multiplying by $r^2$ gives $r^2 R'' + 2r R' + \bigl[k_{\text{eff}}^2 r^2 - \ell(\ell+1)\bigr]R = 0$ whenever $r^2 V(r) \to 0$ (true for the Coulomb potential $V(r) \propto -1/r$, harmonic well, or spherical box!). Thus $p_0 = 2$ and $q_0 = -\ell(\ell+1)$, giving the indicial equation
$$r(r - 1) + 2r - \ell(\ell + 1) = r^2 + r - \ell(\ell + 1) = (r - \ell)(r + \ell + 1) = 0.$$
The roots are $r_1 = \ell$ and $r_2 = -\ell - 1$ (notice $r_1 - r_2 = 2\ell + 1 \in \mathbb{Z}_{>0}$, Frobenius Case III!). Near $r = 0$, the irregular branch $R_2 \sim r^{-\ell - 1}$ violates normalizability for $\ell \ge 1$ ($\int_0^\epsilon r^2 |r^{-\ell-1}|^2\,dr = \int_0^\epsilon r^{-2\ell}\,dr = \infty$) and for $\ell = 0$ produces a spurious point-source delta function $\nabla^2(1/r) = -4\pi\delta(\mathbf{r})$ absent from the physical potential. Boundary regularity at the nucleus therefore selects the regular root $r_1 = \ell$:
$$R_{n\ell}(r) \propto r^\ell \quad \text{as } r \to 0^+ \implies \text{only } s\text{-orbitals ($\ell=0$) have nonzero density at the nucleus!}$$`,
          },
        ],
        visualId: 'series-frobenius-indicial',
        workedExamples: [
          {
            id: 'ex-13-2-1',
            number: 'Example 13.2.1',
            title: String.raw`Case I Frobenius Solution of $2x y'' + (1 + x)y' - y = 0$`,
            promptTex: String.raw`Find two linearly independent Frobenius series solutions around $x = 0$ ($x > 0$) for $2x y'' + (1 + x)y' - y = 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Put into standard Frobenius form and find indicial roots.}
Dividing by $2/x$ gives $x^2 y'' + x\left(\dfrac{1+x}{2}\right)y' - \dfrac{x}{2}y = 0$, so $p_0 = \dfrac{1}{2}$ and $q_0 = 0$. The indicial equation is
$$F(r) = r(r - 1) + \dfrac{1}{2}r = r\left(r - \dfrac{1}{2}\right) = 0 \implies r_1 = \dfrac{1}{2}, \quad r_2 = 0.$$
Since $r_1 - r_2 = \dfrac{1}{2} \notin \mathbb{Z}$, this is **Frobenius Case I** (both solutions are log-free series).

\textbf{Step 2: Derive the recurrence relation.}
Substituting $y = \sum_{k=0}^\infty a_k x^{k+r}$ into $2x y'' + (1+x)y' - y = 0$:
$$\sum_{k=0}^{\infty} (k+r)\bigl[2(k+r) - 1\bigr]a_k x^{k+r-1} + \sum_{k=0}^{\infty} (k + r - 1)a_k x^{k+r} = 0.$$
Shifting $k \to k - 1$ in the second sum yields for all $k \ge 1$:
$$(k + r)\bigl[2(k + r) - 1\bigr]a_k + (k + r - 2)a_{k-1} = 0 \implies a_k = -\dfrac{k + r - 2}{(k + r)(2k + 2r - 1)}\,a_{k-1}.$$

\textbf{Step 3: Evaluate both branches.}
For $r_1 = \dfrac{1}{2}$: $a_k = -\dfrac{2k - 3}{2k(2k + 1)}a_{k-1}$, giving $a_1 = \dfrac{1}{6}a_0$, $a_2 = -\dfrac{1}{120}a_0$, so
$$y_1(x) = x^{1/2}\left(1 + \dfrac{1}{6}x - \dfrac{1}{120}x^2 + \cdots\right).$$
For $r_2 = 0$: $b_k = -\dfrac{k - 2}{k(2k - 1)}b_{k-1}$, so $b_1 = +b_0$ and $b_2 = 0 \implies b_3 = b_4 = \cdots = 0$, terminating at the exact linear polynomial $y_2(x) = 1 + x$!`,
          },
          {
            id: 'ex-13-2-2',
            number: 'Example 13.2.2',
            title: String.raw`Case II Double Root ($r_1 = r_2 = 0$): Bessel $J_0(x)$ and Logarithmic $y_2(x)$`,
            promptTex: String.raw`Solve Bessel's order-$0$ equation $x y'' + y' + x y = 0$ ($x > 0$) by the Frobenius parameter-differentiation method $\left.\dfrac{\partial y(x,r)}{\partial r}\right|_{r=0}$.`,
            stepsNote: String.raw`Notice how differentiating the coefficient formula $\ln a_{2m}(r)$ with respect to $r$ produces harmonic numbers $H_m = 1 + \dfrac{1}{2} + \cdots + \dfrac{1}{m}$ automatically!`,
            solutionTex: String.raw`\textbf{Step 1: Keep $r$ symbolic in the recurrence.}
Write $\mathcal{L}[y] = x^2 y'' + x y' + x^2 y$. With $p_0 = 1, q_0 = 0$, the indicial equation is $F(r) = r^2 = 0$ ($r_1 = r_2 = 0$). Applying $\mathcal{L}$ to $y(x, r) = x^r \sum_{k=0}^\infty a_k(r) x^k$ ($a_0 = 1$) while enforcing only the $k \ge 1$ recurrences gives:
$$(r+1)^2 a_1 = 0 \implies a_1 = 0, \qquad (k+r)^2 a_k + a_{k-2} = 0 \quad (k \ge 2).$$
All odd coefficients vanish, and for $k = 2m$:
$$a_{2m}(r) = \dfrac{(-1)^m}{\prod_{j=1}^{m} (r + 2j)^2}, \qquad \mathcal{L}[y(x, r)] = r^2 x^r.$$

\textbf{Step 2: Set $r = 0$ for $y_1(x) = J_0(x)$.}
At $r = 0$, $a_{2m}(0) = \dfrac{(-1)^m}{2^{2m}(m!)^2}$, yielding the Bessel function of order $0$:
$$y_1(x) = J_0(x) = \sum_{m=0}^{\infty} \dfrac{(-1)^m}{(m!)^2}\left(\dfrac{x}{2}\right)^{2m}.$$

\textbf{Step 3: Differentiate with respect to $r$ at $r = 0$ for $y_2(x)$.}
Since $\mathcal{L}[\partial_r y(x, r)] = \partial_r(r^2 x^r) = (2r + r^2\ln x)x^r$, setting $r = 0$ yields $\mathcal{L}[\partial_r y|_{r=0}] = 0$! Differentiating term-by-term:
$$\left.\dfrac{\partial y(x, r)}{\partial r}\right|_{r=0} = J_0(x)\ln x + \sum_{m=1}^{\infty} a_{2m}'(0)\,x^{2m}.$$
Logarithmically differentiating $a_{2m}(r)$ gives $\dfrac{a_{2m}'(0)}{a_{2m}(0)} = -2\sum_{j=1}^m \dfrac{1}{2j} = -H_m$, where $H_m = \sum_{j=1}^m \dfrac{1}{j}$. Thus:
$$y_2(x) = J_0(x)\ln x - \sum_{m=1}^{\infty} \dfrac{(-1)^m H_m}{(m!)^2}\left(\dfrac{x}{2}\right)^{2m}.$$`,
          },
          {
            id: 'ex-13-2-3',
            number: 'Example 13.2.3',
            title: String.raw`Case III ($r_1 - r_2 = 1$): Why Half-Integer Bessel $\nu = \dfrac{1}{2}$ Is Log-Free`,
            promptTex: String.raw`Apply Frobenius' method to $x^2 y'' + x y' + \left(x^2 - \dfrac{1}{4}\right)y = 0$ ($x > 0$). Explain why $r_1 - r_2 = 1$ avoids any logarithmic term and identify both solutions in elementary form.`,
            solutionTex: String.raw`\textbf{Step 1: Indicial roots and recurrence.}
Here $p_0 = 1$ and $q_0 = -\dfrac{1}{4}$, so
$$F(r) = r(r - 1) + r - \dfrac{1}{4} = r^2 - \dfrac{1}{4} = 0 \implies r_1 = \dfrac{1}{2}, \quad r_2 = -\dfrac{1}{2}, \quad N = r_1 - r_2 = 1.$$
Substituting $y = \sum_{k=0}^\infty a_k x^{k+r}$ yields:
$$F(r)\,a_0 x^r + F(r+1)\,a_1 x^{r+1} + \sum_{k=2}^{\infty}\bigl[F(r+k)\,a_k + a_{k-2}\bigr]x^{k+r} = 0.$$

\textbf{Step 2: Test the smaller root $r_2 = -\dfrac{1}{2}$ at $k = N = 1$.}
At $k = 1$, there is **no** $a_{k-2}$ forcing term on the right-hand side:
$$F\!\left(-\dfrac{1}{2} + 1\right)b_1 = F\!\left(\dfrac{1}{2}\right)b_1 = 0 \cdot b_1 = 0.$$
Because $\text{RHS}_1 = 0$, $b_1$ is completely free (not forced into contradiction)! Setting $b_0 = 1$ and choosing $b_1 = 0$ yields the even recurrence $b_{2m} = \dfrac{(-1)^m}{(2m)!}$:
$$y_2(x) = x^{-1/2}\sum_{m=0}^{\infty} \dfrac{(-1)^m x^{2m}}{(2m)!} = \dfrac{\cos x}{\sqrt{x}}, \qquad y_1(x) = x^{1/2}\sum_{m=0}^{\infty} \dfrac{(-1)^m x^{2m}}{(2m+1)!} = \dfrac{\sin x}{\sqrt{x}}.$$
(Choosing $b_1 \neq 0$ simply adds $b_1 y_1(x)$ to $y_2(x)$.)`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-13-2-1',
            number: '13.5',
            title: String.raw`Singularities and Indicial Roots of Legendre's Equation at $x = 1$`,
            difficulty: 'Foundational',
            promptTex: String.raw`For Legendre's equation $(1 - x^2)y'' - 2x y' + \ell(\ell+1)y = 0$, classify the points $x = 0$, $x = 1$, $x = -1$, and $x = \infty$. Then shift $u = 1 - x$ to compute the indicial roots at $x = 1$ and explain why a generic solution blows up like $\ln(1 - x)$ at the north pole $\theta = 0$.`,
            hintTex: String.raw`At $x = 1$, write $1 - x^2 = u(2 - u)$ and $\dfrac{d}{dx} = -\dfrac{d}{du}$. For $x = \infty$, set $x = 1/t$.`,
            solutionTex: String.raw`Dividing by $1 - x^2$: $P(x) = -\dfrac{2x}{1 - x^2}$ and $Q(x) = \dfrac{\ell(\ell+1)}{1 - x^2}$. Thus $x = 0$ is ordinary; at $x = \pm 1$, $(x \mp 1)P(x)$ and $(x \mp 1)^2 Q(x)$ are analytic, so $x = \pm 1$ are **regular singular points**. Substituting $x = 1/t$ yields $t^2(t^2 - 1)\ddot{y} + 2t^3\dot{y} + \ell(\ell+1)y = 0$, where $p(0) = 0$ and $q(0) = -\ell(\ell+1)$, so $x = \infty$ is also a **regular singular point**.

Setting $u = 1 - x$ gives $u(2 - u)\dfrac{d^2y}{du^2} + 2(1 - u)\dfrac{dy}{du} + \ell(\ell+1)y = 0$, or
$$u^2\dfrac{d^2y}{du^2} + u\dfrac{2(1 - u)}{2 - u}\dfrac{dy}{du} + \dfrac{u\,\ell(\ell+1)}{2 - u}y = 0.$$
Thus $p_0 = 1$ and $q_0 = 0$, giving $F(r) = r^2 = 0 \implies r_1 = r_2 = 0$ (Frobenius Case II). Hence one solution is analytic at $x = 1$ ($P_\ell(x)$ when $\ell \in \mathbb{Z}_{\ge 0}$) while the independent solution carries $\ln u = \ln(1 - x)$.`,
          },
          {
            id: 'prob-13-2-2',
            number: '13.6',
            title: String.raw`Case I Frobenius Solution of $3x y'' + y' - y = 0$`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the indicial roots and the general Frobenius series solution (write the closed-form $k$-th term for both $y_1$ and $y_2$) of $3x y'' + y' - y = 0$ for $x > 0$.`,
            hintTex: String.raw`Write $x^2 y'' + \dfrac{1}{3}x y' - \dfrac{1}{3}x y = 0$, find $r_1 = \dfrac{2}{3}, r_2 = 0$, and express the product denominator cleanly.`,
            solutionTex: String.raw`Dividing by $3/x$ gives $x^2 y'' + \dfrac{1}{3}x y' - \dfrac{1}{3}x y = 0$, so $p_0 = \dfrac{1}{3}, q_0 = 0$:
$$F(r) = r(r - 1) + \dfrac{1}{3}r = r\left(r - \dfrac{2}{3}\right) = 0 \implies r_1 = \dfrac{2}{3}, \quad r_2 = 0 \quad \text{(Case I)}.$$
Substituting $y = \sum_{k=0}^\infty a_k x^{k+r}$ yields $(k+r)(3k + 3r - 2)a_k = a_{k-1}$ for $k \ge 1$.
For $r_1 = \dfrac{2}{3}$: $a_k = \dfrac{a_{k-1}}{k(3k + 2)}$, giving
$$y_1(x) = x^{2/3}\left[1 + \sum_{k=1}^{\infty} \dfrac{x^k}{k!\,5\cdot 8\cdots(3k+2)}\right].$$
For $r_2 = 0$: $b_k = \dfrac{b_{k-1}}{k(3k - 2)}$, giving
$$y_2(x) = 1 + \sum_{k=1}^{\infty} \dfrac{x^k}{k!\,1\cdot 4\cdots(3k-2)}.$$`,
          },
          {
            id: 'prob-13-2-3',
            number: '13.7',
            title: String.raw`Classifying Singularities of the Hydrogenic Radial Equation`,
            difficulty: 'Standard',
            promptTex: String.raw`Consider the dimensionless hydrogenic radial equation $R'' + \dfrac{2}{\rho}R' + \left[\dfrac{\lambda}{\rho} - \dfrac{1}{4} - \dfrac{\ell(\ell+1)}{\rho^2}\right]R = 0$. (a) Classify $\rho = 0$ and $\rho = \infty$ (regular vs. irregular singular point). (b) Compute the indicial roots at $\rho = 0$ and determine how $\rho = \infty$ behaves despite being irregular.`,
            hintTex: String.raw`Substitute $\rho = 1/t$ ($\dfrac{d}{d\rho} = -t^2\dfrac{d}{dt}$, $\dfrac{d^2}{d\rho^2} = t^4\dfrac{d^2}{dt^2} + 2t^3\dfrac{d}{dt}$) to inspect $t = 0$.`,
            solutionTex: String.raw`(a) At $\rho = 0$: $p(\rho) = 2$ and $q(\rho) = \lambda\rho - \dfrac{1}{4}\rho^2 - \ell(\ell+1)$ are analytic, so $\rho = 0$ is a **regular singular point**. Under $\rho = 1/t$:
$$t^4 R''(t) + \left[t\lambda - \dfrac{1}{4} - t^2\ell(\ell+1)\right]R(t) = 0 \implies R''(t) + \left[\dfrac{\lambda}{t^3} - \dfrac{1}{4t^4} - \dfrac{\ell(\ell+1)}{t^2}\right]R(t) = 0.$$
Since $t^2 Q(t) \sim -\dfrac{1}{4t^2}$ diverges as $t \to 0$, $\rho = \infty$ is an **irregular singular point**!

(b) At $\rho = 0$, $F(r) = r(r-1) + 2r - \ell(\ell+1) = (r - \ell)(r + \ell + 1) = 0 \implies r_1 = \ell, r_2 = -\ell - 1$. Because $\rho = \infty$ is irregular, Frobenius does not apply there; instead dominant balance $R'' \sim \dfrac{1}{4}R$ yields the essential exponential factor $e^{-\rho/2}$ that must be factored out *before* expanding at $\rho = 0$.`,
          },
          {
            id: 'prob-13-2-4',
            number: '13.8',
            title: String.raw`Case III Logarithmic Breakdown for Order-1 Bessel ($Y_1$ Structure)`,
            difficulty: 'Derivation',
            promptTex: String.raw`For $x^2 y'' + x y' + (x^2 - 1)y = 0$: (a) Find $r_1, r_2$ and prove that $r_2 = -1$ leads to a contradiction at $k = 2$. (b) Substitute $y_2(x) = C\,J_1(x)\ln x + x^{-1}\sum_{k=0}^\infty b_k x^k$ (with $J_1(x) = \dfrac{x}{2} - \dfrac{x^3}{16} + \cdots$ and $b_0 = 1$) to determine the exact constant $C$ and $b_1, b_2$.`,
            hintTex: String.raw`Use $\mathcal{L}[J_1 \ln x] = 2x J_1'(x)$ (since $\mathcal{L}[J_1] = 0$) and match powers of $x^0, x^1$.`,
            solutionTex: String.raw`(a) $F(r) = r^2 - 1 = 0 \implies r_1 = 1, r_2 = -1$ ($N = 2$). The recurrence for $r_2 = -1$ is $\bigl[(k-1)^2 - 1\bigr]b_k + b_{k-2} = 0$. For $k = 2$: $0 \cdot b_2 + b_0 = 0 \implies b_0 = 0$, contradicting $b_0 \neq 0$!

(b) Since $\mathcal{L}[J_1] = 0$:
$$\mathcal{L}[J_1\ln x] = x^2\bigl(2J_1'\cdot\dfrac{1}{x} - J_1\cdot\dfrac{1}{x^2}\bigr) + x\bigl(J_1\cdot\dfrac{1}{x}\bigr) = 2x J_1'(x) = x - \dfrac{3}{8}x^3 + \cdots.$$
Applying $\mathcal{L}$ to $u = \sum_{k=0}^\infty b_k x^{k-1}$ gives:
$$\mathcal{L}[u] = -b_1 x^0 + (0\cdot b_2 + b_0)x^1 + (3b_3 + b_1)x^2 + \cdots.$$
Requiring $C\,\mathcal{L}[J_1\ln x] + \mathcal{L}[u] = 0$ at each power gives $-b_1 = 0 \implies b_1 = 0$, and $C + b_0 = 0 \implies C = -1$ (for $b_0 = 1$, while $b_2$ remains free because changing $b_2$ merely adds $b_2 J_1(x)$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Indicial Equation at $x_0 = 0$',
            formulaTex: String.raw`x^2 y'' + x p(x)y' + q(x)y = 0 \implies F(r) = r(r - 1) + p_0 r + q_0 = 0`,
            conditionNote: String.raw`Requires $p(x) = x P(x)$ and $q(x) = x^2 Q(x)$ analytic at $x = 0$`,
          },
          {
            name: String.raw`Frobenius Three Cases ($r_1 \ge r_2$)`,
            formulaTex: String.raw`y_1 = x^{r_1}\sum_{k=0}^{\infty} a_k x^k, \qquad y_2 = C\,y_1\ln x + x^{r_2}\sum_{k=0}^{\infty} b_k x^k`,
            conditionNote: String.raw`Case I ($r_1 - r_2 \notin \mathbb{Z}$): $C = 0$; Case II ($r_1 = r_2$): $C = 1$, $y_2 = \partial_r y|_{r_1}$; Case III ($N \in \mathbb{Z}_{>0}$): $C = 0$ only if step $k=N$ stays consistent`,
          },
          {
            name: '3D Centrifugal Barrier Roots',
            formulaTex: String.raw`r^2 R'' + 2r R' + \bigl[k^2 r^2 - \ell(\ell+1)\bigr]R = 0 \implies r_1 = \ell, \quad r_2 = -\ell - 1`,
            conditionNote: String.raw`Physical regularity at $r = 0$ forces $R(r) \sim r^\ell$`,
          },
        ],
        commonMistakes: [
          String.raw`Always normalize the ODE to $y'' + P(x)y' + Q(x)y = 0$ (or $x^2 y'' + x p(x)y' + q(x)y = 0$) before reading off $p_0$ and $q_0$; dropping a leading coefficient like $2$ in $2x y'' + y' = 0$ gives the wrong $p_0$!`,
          String.raw`Assuming $r_1 - r_2 \in \mathbb{Z}_{>0}$ (Case III) *always* forces a $\ln x$ term: half-integer Bessel functions ($\nu = \dfrac{1}{2}, \dfrac{3}{2}, \dots$) have $r_1 - r_2 = 2\nu \in \mathbb{Z}_{>0}$ yet are completely log-free because the $k = N$ recurrence holds identically.`,
          String.raw`Attempting Frobenius directly at an irregular singular point (such as $r = \infty$ in the hydrogen atom or harmonic oscillator): always extract the dominant exponential factor ($e^{-r/a_0}$ or $e^{-x^2/2}$) first.`,
        ],
      },
      {
        id: '13-3',
        chapterNumber: 13,
        sectionCode: '13.3',
        title: "Legendre's Equation, Rodrigues' Formula, and Spherical Harmonics",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['13-1', '13-2', '7-5'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D ($s, p, d, f$)',
            context: 'Angular eigenfunctions Y_l^m(theta, phi) shaping orbital lobes and nodal cones/planes.',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Multipole Electrostatics & Symmetry',
            context: 'Dipole, quadrupole, and octupole expansion of intermolecular potentials via P_l(cos gamma).',
          },
        ],
        learningObjectives: [
          String.raw`Show how regularity at the poles $x = \cos\theta = \pm 1$ truncates Legendre's series to $P_\ell(x)$ and quantizes $\hat{L}^2 = \hbar^2 \ell(\ell + 1)$.`,
          String.raw`Derive $P_\ell(x)$, Bonnet's recursion, and orthogonality $\int_{-1}^1 P_\ell P_{\ell'}\,dx = \dfrac{2}{2\ell+1}\delta_{\ell\ell'}$ from Rodrigues' formula and the generating function.`,
          String.raw`Expand electrostatic potentials and smooth angular distributions into Legendre multipole series.`,
          String.raw`Construct Associated Legendre functions $P_\ell^{|m|}(x)$ and orthonormal spherical harmonics $Y_\ell^m(\theta,\phi)$ (and real $p, d$ orbitals).`,
        ],
        overviewTex: String.raw`Whenever a physical problem has spherical or axial symmetry (from central-force quantum mechanics and rigid-rotor rotational spectroscopy to molecular multipole electrostatics), separating Laplace's or Schrödinger's equation in spherical angles $(\theta, \phi)$ isolates the polar coordinate $x = \cos\theta \in [-1, 1]$ into **Legendre's differential equation**.

Although $x = 0$ (the equator) is an ordinary point, the poles $x = \pm 1$ ($\theta = 0, \pi$) are regular singular points with double indicial root $r = 0$. Any infinite Legendre series diverges logarithmically at $x = \pm 1$; demanding finite wavefunctions or potentials at the poles forces the series to truncate into **Legendre polynomials** $P_\ell(x)$ and directly quantizes orbital angular momentum $L^2 = \hbar^2\ell(\ell+1)$.`,
        lectureBlocks: [
          {
            id: '13-3-legendre-truncation',
            heading: "Legendre's Equation and Pole-Regularity Quantization",
            bodyTex: String.raw`In spherical coordinates ($x = \cos\theta$), the azimuthally symmetric ($m = 0$) angular eigenvalue equation $\hat{L}^2\Theta = \hbar^2\lambda\Theta$ is **Legendre's differential equation**:
$$(1 - x^2)y'' - 2x y' + \lambda y = 0 \quad \Longleftrightarrow \quad \dfrac{d}{dx}\!\left[(1 - x^2)\dfrac{dy}{dx}\right] + \lambda y = 0.$$
Expanding $y(x) = \sum_{k=0}^\infty a_k x^k$ around the ordinary point $x_0 = 0$ gives:
$$a_{k+2} = \dfrac{k(k+1) - \lambda}{(k+2)(k+1)}\,a_k.$$
For any non-terminating chain, $\dfrac{a_{k+2}}{a_k} \to 1$ as $k \to \infty$, matching the Taylor series of $\ln\!\left(\dfrac{1+x}{1-x}\right)$ and diverging logarithmically at $x = \pm 1$ (corresponding to the singular Legendre functions of the second kind $Q_\ell(x)$).

Requiring regularity on all of $[-1, 1]$ (finite probability at the north and south poles $\theta = 0, \pi$) forces termination at some $k = \ell \in \mathbb{Z}_{\ge 0}$, quantizing $\lambda = \ell(\ell + 1)$ and leaving the **Legendre polynomial** $P_\ell(x)$ normalized by $P_\ell(1) = 1$:
$$P_0(x) = 1, \quad P_1(x) = x, \quad P_2(x) = \dfrac{1}{2}(3x^2 - 1), \quad P_3(x) = \dfrac{1}{2}(5x^3 - 3x), \quad P_4(x) = \dfrac{1}{8}(35x^4 - 30x^2 + 3).$$`,
          },
          {
            id: '13-3-rodrigues-multipole',
            heading: "Rodrigues' Formula, Generating Function, and Multipole Expansion",
            bodyTex: String.raw`\begin{theorem}[Rodrigues' Formula, Generating Function & Orthogonality]
For all integers $\ell \ge 0$, $x \in [-1, 1]$, and $|t| < 1$:
$$P_\ell(x) = \dfrac{1}{2^\ell\,\ell!}\dfrac{d^\ell}{dx^\ell}(x^2 - 1)^\ell, \qquad \Phi(x, t) = \dfrac{1}{\sqrt{1 - 2xt + t^2}} = \sum_{\ell=0}^{\infty} P_\ell(x)\,t^\ell.$$
Legendre polynomials satisfy **Bonnet's recurrence** and **weighted orthogonality** ($w(x) = 1$):
$$(\ell + 1)P_{\ell+1}(x) = (2\ell + 1)x P_\ell(x) - \ell P_{\ell-1}(x), \qquad \int_{-1}^{1} P_\ell(x)P_{\ell'}(x)\,dx = \dfrac{2}{2\ell + 1}\delta_{\ell\ell'}.$$
\end{theorem}

Setting $t = r_</r_>$ and $x = \cos\gamma$ (where $\gamma$ is the angle between $\mathbf{r}$ and $\mathbf{r}'$, $r_< = \min(r, r')$, $r_> = \max(r, r')$) in the generating function immediately yields the **electrostatic multipole expansion** of the Coulomb kernel:
$$\dfrac{1}{|\mathbf{r} - \mathbf{r}'|} = \dfrac{1}{r_>\sqrt{1 - 2(r_</r_>)\cos\gamma + (r_</r_>)^2}} = \sum_{\ell=0}^{\infty} \dfrac{r_<^\ell}{r_>^{\ell+1}}\,P_\ell(\cos\gamma).$$
Here $\ell = 0, 1, 2, 3$ govern monopole ($1/r$), dipole ($1/r^2$), quadrupole ($1/r^3$), and octupole ($1/r^4$) intermolecular interactions.`,
          },
          {
            id: '13-3-spherical-harmonics',
            heading: String.raw`Associated Legendre Functions and Spherical Harmonics $Y_\ell^m(\theta,\phi)$`,
            bodyTex: String.raw`When the wavefunction depends on azimuth $\phi$ as $e^{im\phi}$ (single-valuedness $\Phi(\phi + 2\pi) = \Phi(\phi)$ forces $m \in \mathbb{Z}$), the polar equation becomes the **Associated Legendre ODE**:
$$(1 - x^2)y'' - 2x y' + \left[\ell(\ell + 1) - \dfrac{m^2}{1 - x^2}\right]y = 0.$$
Differentiating Legendre's ODE $|m|$ times shows that regular solutions exist if and only if $|m| \le \ell$:
$$P_\ell^{|m|}(x) = (1 - x^2)^{|m|/2}\dfrac{d^{|m|}}{dx^{|m|}}P_\ell(x) \qquad (|m| \le \ell),$$
where we adopt Ferrers' positive convention in $P_\ell^{|m|}$ and place the **Condon–Shortley phase** $(-1)^m$ (for $m \ge 0$) directly into the orthonormal **spherical harmonics**:
$$Y_\ell^m(\theta, \phi) = (-1)^{(m + |m|)/2}\sqrt{\dfrac{2\ell + 1}{4\pi}\dfrac{(\ell - |m|)!}{(\ell + |m|)!}}\,P_\ell^{|m|}(\cos\theta)\,e^{im\phi}.$$
Notice $(-1)^{(m+|m|)/2} = (-1)^m$ for $m \ge 0$ and $+1$ for $m < 0$, so $Y_\ell^{-m} = (-1)^m(Y_\ell^m)^*$. On the unit sphere $S^2$ ($d\Omega = \sin\theta\,d\theta\,d\phi$), they satisfy simultaneous angular momentum eigenvalue equations and complete orthonormality:
$$\hat{L}^2 Y_\ell^m = \hbar^2\ell(\ell+1)Y_\ell^m, \qquad \hat{L}_z Y_\ell^m = m\hbar Y_\ell^m, \qquad \int_0^{2\pi}\!\!\int_0^\pi (Y_\ell^m)^* Y_{\ell'}^{m'} \sin\theta\,d\theta\,d\phi = \delta_{\ell\ell'}\delta_{mm'}.$$`,
          },
        ],
        visualId: 'series-legendre-harmonics',
        workedExamples: [
          {
            id: 'ex-13-3-1',
            number: 'Example 13.3.1',
            title: String.raw`Computing $P_3(x)$ and Its Norm via Rodrigues' Formula`,
            promptTex: String.raw`Derive $P_3(x)$ from Rodrigues' formula $P_\ell(x) = \dfrac{1}{2^\ell \ell!}\dfrac{d^\ell}{dx^\ell}(x^2 - 1)^\ell$, verify $P_3(1) = 1$, and confirm $\int_{-1}^1 [P_3(x)]^2\,dx = \dfrac{2}{7}$.`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate $(x^2 - 1)^3$ three times.}
Expand $(x^2 - 1)^3 = x^6 - 3x^4 + 3x^2 - 1$:
\begin{align*}
\dfrac{d}{dx}(x^6 - 3x^4 + 3x^2 - 1) &= 6x^5 - 12x^3 + 6x, \\
\dfrac{d^2}{dx^2}(x^2 - 1)^3 &= 30x^4 - 36x^2 + 6, \\
\dfrac{d^3}{dx^3}(x^2 - 1)^3 &= 120x^3 - 72x.
\end{align*}
Dividing by $2^3 \cdot 3! = 48$ gives:
$$P_3(x) = \dfrac{120x^3 - 72x}{48} = \dfrac{1}{2}(5x^3 - 3x), \qquad P_3(1) = \dfrac{5 - 3}{2} = 1.$$

\textbf{Step 2: Verify the $L^2$ norm on $[-1, 1]$.}
Since $[P_3(x)]^2 = \dfrac{1}{4}(25x^6 - 30x^4 + 9x^2)$ is even:
$$\int_{-1}^{1} [P_3(x)]^2\,dx = \dfrac{2}{4}\left(\dfrac{25}{7} - \dfrac{30}{5} + \dfrac{9}{3}\right) = \dfrac{1}{2}\left(\dfrac{25}{7} - 6 + 3\right) = \dfrac{1}{2}\left(\dfrac{25 - 21}{7}\right) = \dfrac{2}{7}.$$`,
          },
          {
            id: 'ex-13-3-2',
            number: 'Example 13.3.2',
            title: String.raw`Quadrupole Potential of $\mathrm{CO}_2$-like Linear Charge Array`,
            promptTex: String.raw`Model a linear symmetric quadrupole (such as $\mathrm{O}^{\delta-}\text{–}\mathrm{C}^{2\delta+}\text{–}\mathrm{O}^{\delta-}$) by placing $+q$ at $(0, 0, +a)$, $+q$ at $(0, 0, -a)$, and $-2q$ at the origin. Using the Legendre generating function, expand $V(r, \theta)$ in powers of $a/r$ for $r > a$ and find the leading nonzero term.`,
            solutionTex: String.raw`\textbf{Step 1: Superpose the three Coulomb potentials.}
At spherical radius $r > a$ and polar angle $\theta$, the distances to $(0, 0, \pm a)$ are $\sqrt{r^2 \mp 2ar\cos\theta + a^2}$, so with $t = a/r < 1$ and $x = \cos\theta$:
$$V(r, \theta) = \dfrac{q}{4\pi\varepsilon_0 r}\left[\dfrac{1}{\sqrt{1 - 2xt + t^2}} + \dfrac{1}{\sqrt{1 + 2xt + t^2}} - 2\right].$$

\textbf{Step 2: Expand via the Legendre generating function.}
Using $\Phi(x, -t) = \sum_{\ell=0}^\infty (-1)^\ell P_\ell(x)t^\ell$:
$$V(r, \theta) = \dfrac{q}{4\pi\varepsilon_0 r}\left[\sum_{\ell=0}^{\infty}\bigl(1 + (-1)^\ell\bigr)P_\ell(\cos\theta)\left(\dfrac{a}{r}\right)^\ell - 2\right].$$
All odd $\ell$ cancel by inversion symmetry ($1 + (-1)^\ell = 0$), and the $\ell = 0$ monopole cancels ($2 - 2 = 0$ because net charge is zero). Thus the leading term is $\ell = 2$ (pure electric quadrupole):
$$V(r, \theta) = \dfrac{2q a^2}{4\pi\varepsilon_0 r^3}P_2(\cos\theta) + O(r^{-5}) = \dfrac{q a^2}{4\pi\varepsilon_0 r^3}(3\cos^2\theta - 1) + O(r^{-5}).$$`,
          },
          {
            id: 'ex-13-3-3',
            number: 'Example 13.3.3',
            title: String.raw`Constructing $Y_2^0$, $Y_2^{\pm 1}$, and the Magic-Angle Nodal Cone`,
            promptTex: String.raw`Derive $Y_2^0(\theta,\phi)$ and $Y_2^{\pm 1}(\theta,\phi)$ explicitly from $P_2(x) = \dfrac{1}{2}(3x^2 - 1)$. Find the polar nodal angle of $Y_2^0$ ($d_{z^2}$ orbital) and verify normalization $\int_{S^2} |Y_2^1|^2\,d\Omega = 1$.`,
            solutionTex: String.raw`\textbf{Step 1: Construct $Y_2^0$ ($m = 0$) and find its nodal cone.}
With $P_2^0(\cos\theta) = \dfrac{1}{2}(3\cos^2\theta - 1)$:
$$Y_2^0(\theta, \phi) = \sqrt{\dfrac{5}{4\pi}\dfrac{2!}{2!}}\,\dfrac{1}{2}(3\cos^2\theta - 1) = \sqrt{\dfrac{5}{16\pi}}(3\cos^2\theta - 1).$$
Setting $3\cos^2\theta - 1 = 0$ gives the **magic-angle nodal cones** at $\cos\theta = \pm\dfrac{1}{\sqrt{3}}$, i.e., $\theta \approx 54.74^\circ$ and $125.26^\circ$ (where dipolar couplings vanish in solid-state NMR!).

\textbf{Step 2: Construct $Y_2^{\pm 1}$ and verify normalization.}
Since $P_2^1(x) = (1 - x^2)^{1/2}\dfrac{d}{dx}\!\left[\dfrac{1}{2}(3x^2 - 1)\right] = 3x\sqrt{1 - x^2} = 3\sin\theta\cos\theta$:
$$Y_2^1(\theta, \phi) = -\sqrt{\dfrac{5}{4\pi}\dfrac{1!}{3!}}\,(3\sin\theta\cos\theta)\,e^{i\phi} = -\sqrt{\dfrac{15}{8\pi}}\sin\theta\cos\theta\,e^{i\phi}, \qquad Y_2^{-1} = +\sqrt{\dfrac{15}{8\pi}}\sin\theta\cos\theta\,e^{-i\phi}.$$
Integrating over $S^2$ ($x = \cos\theta$):
$$\int_0^{2\pi}\!\!\int_0^\pi |Y_2^1|^2 \sin\theta\,d\theta\,d\phi = \dfrac{15}{8\pi}\cdot 2\pi\int_{-1}^{1} x^2(1 - x^2)\,dx = \dfrac{15}{4}\cdot 2\left(\dfrac{1}{3} - \dfrac{1}{5}\right) = \dfrac{15}{2}\cdot\dfrac{2}{15} = 1.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-13-3-1',
            number: '13.9',
            title: String.raw`Generating $P_4(x)$ via Bonnet's Recursion`,
            difficulty: 'Foundational',
            promptTex: String.raw`Starting from $P_2(x) = \dfrac{1}{2}(3x^2 - 1)$ and $P_3(x) = \dfrac{1}{2}(5x^3 - 3x)$, use Bonnet's recurrence $(\ell + 1)P_{\ell+1}(x) = (2\ell + 1)x P_\ell(x) - \ell P_{\ell-1}(x)$ to compute $P_4(x)$, and verify $P_4(1) = 1$, $P_4(-1) = 1$, and $P_4(0) = \dfrac{3}{8}$.`,
            hintTex: String.raw`Set $\ell = 3$ so $4 P_4(x) = 7x P_3(x) - 3 P_2(x)$.`,
            solutionTex: String.raw`Setting $\ell = 3$ in Bonnet's recurrence:
$$P_4(x) = \dfrac{7x P_3(x) - 3 P_2(x)}{4} = \dfrac{1}{8}\bigl[7x(5x^3 - 3x) - 3(3x^2 - 1)\bigr] = \dfrac{1}{8}(35x^4 - 30x^2 + 3).$$
Evaluating at endpoints and the origin: $P_4(\pm 1) = \dfrac{35 - 30 + 3}{8} = 1$, and $P_4(0) = \dfrac{3}{8}$.`,
          },
          {
            id: 'prob-13-3-2',
            number: '13.10',
            title: String.raw`Legendre Polynomial Expansion of $f(x) = |x|$ on $[-1, 1]$`,
            difficulty: 'Standard',
            promptTex: String.raw`Expand $f(x) = |x|$ on $[-1, 1]$ as a Legendre series $f(x) = \sum_{\ell=0}^\infty c_\ell P_\ell(x)$ up through $\ell = 4$ using $c_\ell = \dfrac{2\ell+1}{2}\int_{-1}^1 f(x)P_\ell(x)\,dx$.`,
            hintTex: String.raw`Since $f(x) = |x|$ is even, all odd coefficients $c_{2k+1}$ vanish identically.`,
            solutionTex: String.raw`Parity kills all odd terms ($c_1 = c_3 = 0$). On $[0, 1]$, $|x| = x$, so doubling the $[0, 1]$ integral gives:
\begin{align*}
c_0 &= \dfrac{1}{2}\cdot 2\int_0^1 x\,dx = \dfrac{1}{2}, \\
c_2 &= \dfrac{5}{2}\cdot 2\int_0^1 x\cdot\dfrac{3x^2 - 1}{2}\,dx = \dfrac{5}{2}\int_0^1 (3x^3 - x)\,dx = \dfrac{5}{2}\left(\dfrac{3}{4} - \dfrac{1}{2}\right) = \dfrac{5}{8}, \\
c_4 &= \dfrac{9}{2}\cdot 2\int_0^1 x\cdot\dfrac{35x^4 - 30x^2 + 3}{8}\,dx = \dfrac{9}{8}\left(\dfrac{35}{6} - \dfrac{30}{4} + \dfrac{3}{2}\right) = \dfrac{9}{8}\left(-\dfrac{1}{6}\right) = -\dfrac{3}{16}.
\end{align*}
Thus $|x| = \dfrac{1}{2}P_0(x) + \dfrac{5}{8}P_2(x) - \dfrac{3}{16}P_4(x) + \cdots$.`,
          },
          {
            id: 'prob-13-3-3',
            number: '13.11',
            title: String.raw`Real $p_x, p_y$ Atomic Orbitals from $Y_1^{\pm 1}$`,
            difficulty: 'Standard',
            promptTex: String.raw`Write $Y_1^1(\theta,\phi)$ and $Y_1^{-1}(\theta,\phi)$ explicitly, form the normalized real orbitals $p_x = \dfrac{1}{\sqrt{2}}(Y_1^{-1} - Y_1^1)$ and $p_y = \dfrac{i}{\sqrt{2}}(Y_1^{-1} + Y_1^1)$, and express them in Cartesian coordinates $(x/r, y/r)$.`,
            hintTex: String.raw`Use $P_1^1(\cos\theta) = \sin\theta$, $\sin\theta\cos\phi = x/r$, and $\sin\theta\sin\phi = y/r$.`,
            solutionTex: String.raw`From the spherical harmonic definition with $\ell = 1, |m| = 1$ ($P_1^1(\cos\theta) = \sin\theta$):
$$Y_1^1 = -\sqrt{\dfrac{3}{8\pi}}\sin\theta\,e^{i\phi}, \qquad Y_1^{-1} = +\sqrt{\dfrac{3}{8\pi}}\sin\theta\,e^{-i\phi}.$$
Taking real unitary linear combinations cancels the $1/\sqrt{2}$ and gives $2\cos\phi$ and $-2i\sin\phi$:
\begin{align*}
p_x(\theta,\phi) &= \dfrac{1}{\sqrt{2}}(Y_1^{-1} - Y_1^1) = \sqrt{\dfrac{3}{4\pi}}\sin\theta\cos\phi = \sqrt{\dfrac{3}{4\pi}}\,\dfrac{x}{r}, \\
p_y(\theta,\phi) &= \dfrac{i}{\sqrt{2}}(Y_1^{-1} + Y_1^1) = \sqrt{\dfrac{3}{4\pi}}\sin\theta\sin\phi = \sqrt{\dfrac{3}{4\pi}}\,\dfrac{y}{r}.
\end{align*}
Because $Y_1^{\pm 1}$ are orthonormal, $\langle p_x | p_x \rangle = \langle p_y | p_y \rangle = 1$ and $\langle p_x | p_y \rangle = 0$ immediately.`,
          },
          {
            id: 'prob-13-3-4',
            number: '13.12',
            title: String.raw`Proving Legendre Orthogonality and Norm from Rodrigues' Formula`,
            difficulty: 'Derivation',
            promptTex: String.raw`Using $P_\ell(x) = \dfrac{1}{2^\ell \ell!}\dfrac{d^\ell}{dx^\ell}(x^2 - 1)^\ell$ and repeated integration by parts, prove $\int_{-1}^1 P_\ell(x)P_{\ell'}(x)\,dx = 0$ for $\ell' < \ell$, and evaluate $\int_{-1}^1 [P_\ell(x)]^2\,dx = \dfrac{2}{2\ell+1}$.`,
            hintTex: String.raw`For $u(x) = (x^2 - 1)^\ell$, every derivative $u^{(k)}(\pm 1) = 0$ for $0 \le k \le \ell - 1$. In the $\ell' = \ell$ case, substitute $x = \cos\theta$ or integrate $(1 - x^2)^\ell$ by parts to relate it to $(2\ell)!!/(2\ell+1)!!$.`,
            solutionTex: String.raw`Let $u(x) = (x^2 - 1)^\ell$. Because $u(x)$ has roots of multiplicity $\ell$ at $x = \pm 1$, $u^{(k)}(\pm 1) = 0$ for all $0 \le k \le \ell - 1$. Integrating $\int_{-1}^1 P_{\ell'}(x) u^{(\ell)}(x)\,dx$ by parts $\ell$ times drops all boundary terms:
$$\int_{-1}^{1} P_{\ell'}(x)\,u^{(\ell)}(x)\,dx = (-1)^\ell\int_{-1}^{1} \left[\dfrac{d^\ell}{dx^\ell}P_{\ell'}(x)\right](x^2 - 1)^\ell\,dx.$$
If $\ell' < \ell$, then $\dfrac{d^\ell}{dx^\ell}P_{\ell'}(x) = 0$ identically, proving orthogonality! If $\ell' = \ell$, then $\dfrac{d^\ell}{dx^\ell}P_\ell(x) = \dfrac{(2\ell)!}{2^\ell \ell!}$ (the leading coefficient of $P_\ell$), so:
$$\int_{-1}^{1} [P_\ell(x)]^2\,dx = \dfrac{(2\ell)!}{(2^\ell \ell!)^2}\int_{-1}^{1} (1 - x^2)^\ell\,dx.$$
Substituting $x = 2t - 1$ reduces the integral to a Beta function: $\int_{-1}^1 (1-x^2)^\ell dx = 2^{2\ell+1} B(\ell+1, \ell+1) = \dfrac{2^{2\ell+1}(\ell!)^2}{(2\ell+1)!}$. Multiplying gives $\dfrac{(2\ell)!}{2^{2\ell}(\ell!)^2}\cdot\dfrac{2^{2\ell+1}(\ell!)^2}{(2\ell+1)!} = \dfrac{2}{2\ell + 1}$.`,
          },
        ],
        formulaSheet: [
          {
            name: "Legendre ODE & Rodrigues' Formula",
            formulaTex: String.raw`\bigl[(1-x^2)P_\ell'\bigr]' + \ell(\ell+1)P_\ell = 0, \qquad P_\ell(x) = \dfrac{1}{2^\ell\,\ell!}\dfrac{d^\ell}{dx^\ell}(x^2 - 1)^\ell`,
            conditionNote: String.raw`Normalized by $P_\ell(1) = 1$, $P_\ell(-1) = (-1)^\ell$`,
          },
          {
            name: 'Generating Function & Multipole Expansion',
            formulaTex: String.raw`\dfrac{1}{\sqrt{1 - 2xt + t^2}} = \sum_{\ell=0}^{\infty} P_\ell(x)t^\ell, \qquad \int_{-1}^{1} P_\ell(x)P_{\ell'}(x)\,dx = \dfrac{2}{2\ell+1}\delta_{\ell\ell'}`,
            conditionNote: String.raw`Multipole expansion sets $t = r_</r_>$ and $x = \cos\gamma$`,
          },
          {
            name: 'Spherical Harmonics (Condon–Shortley)',
            formulaTex: String.raw`Y_\ell^m(\theta,\phi) = (-1)^{(m+|m|)/2}\sqrt{\dfrac{2\ell+1}{4\pi}\dfrac{(\ell-|m|)!}{(\ell+|m|)!}}\,P_\ell^{|m|}(\cos\theta)\,e^{im\phi}`,
            conditionNote: String.raw`$P_\ell^{|m|}(x) = (1 - x^2)^{|m|/2} \dfrac{d^{|m|}}{dx^{|m|}}P_\ell(x)$; orthonormal on $S^2$`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the Condon–Shortley phase $(-1)^m$ for $m > 0$ (or misapplying it to $m < 0$): remember $Y_\ell^{-m} = (-1)^m (Y_\ell^m)^*$ so raising/lowering operators $\hat{L}_\pm$ act with consistent positive matrix elements.`,
          String.raw`Forgetting the $2\ell + 1$ denominator in Legendre expansion coefficients: $c_\ell = \dfrac{2\ell+1}{2}\int_{-1}^1 f(x)P_\ell(x)\,dx$, not $\dfrac{1}{2}$!`,
          String.raw`Applying $P_\ell(\cos\gamma)$ multipole expansion with $r/a$ instead of $r_</r_>$ when $r < a$ (inside a charge shell, $r_< = r$ and $r_> = a$ so potential scales as $r^\ell$, not $r^{-\ell-1}$).`,
        ],
      },
      {
        id: '13-4',
        chapterNumber: 13,
        sectionCode: '13.4',
        title: 'Laguerre Polynomials, Hydrogen Radial States, and Bessel Functions',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['13-2', '12-1'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Hydrogenic Radial Orbitals $R_{n\\ell}(r)$',
            context: 'Laguerre radial polynomials, n - l - 1 radial nodes, and 2s vs 2p core penetration.',
          },
          {
            pageId: 'rydberg-spectroscopy',
            label: 'Rydberg Spectrum & Bohr Energy',
            context: 'Quantization of principal quantum number n = q + l + 1 from Laguerre series truncation.',
          },
          {
            pageId: 'slater-shielding',
            label: 'Slater Screening & Radial Densities',
            context: 'Radial probability density r^2 |R_{nl}(r)|^2 and effective nuclear charge scaling.',
          },
        ],
        learningObjectives: [
          String.raw`Reduce the hydrogenic radial Schrödinger equation to the Associated Laguerre ODE by peeling off both $r^\ell$ ($\rho \to 0$) and $e^{-\rho/2}$ ($\rho \to \infty$).`,
          String.raw`Show how normalizability truncates the Laguerre series to $q = n - \ell - 1 \ge 0$, deriving the Rydberg energy levels $E_n \propto -Z^2/n^2$.`,
          String.raw`Construct $L_q^k(\rho)$ and normalized radial orbitals $R_{n\ell}(r)$, locate radial nodes, and evaluate $\langle r^k \rangle$ expectation values.`,
          String.raw`Solve Bessel's ODE in cylindrical symmetry, express $J_\nu(x), Y_\nu(x)$ via Frobenius series, and apply Bessel zeros to 2D circular confinement.`,
        ],
        overviewTex: String.raw`Separating the hydrogen atom Schrödinger equation in spherical coordinates splits off the angular spherical harmonics $Y_\ell^m(\theta, \phi)$ (§ 13.3) and leaves a radial equation containing both the regular singular point $r = 0$ (centrifugal barrier) and the irregular singular point $r = \infty$ (exponential Coulomb decay). Stripping away both asymptotic envelopes transforms the radial equation into **Associated Laguerre's equation**, whose polynomial truncation simultaneously yields the **Bohr–Rydberg energy spectrum** and the exact **radial node count** $n - \ell - 1$.

When geometry is cylindrical rather than spherical (such as circular quantum dots, optical fibers, vibrating graphene drumheads, or NMR pulse envelopes), separation produces **Bessel's differential equation**, whose oscillatory Frobenius solutions $J_\nu(x)$ and $Y_\nu(x)$ play the exact role in cylindrical symmetry that sines and cosines play in Cartesian boxes.`,
        lectureBlocks: [
          {
            id: '13-4-hydrogen-laguerre',
            heading: 'The Hydrogenic Radial Equation and Associated Laguerre Polynomials',
            bodyTex: String.raw`For a bound electron ($E < 0$) orbiting a nucleus of charge $+Ze$ with reduced mass $\mu$ and reduced Bohr radius $a_\mu = \dfrac{4\pi\varepsilon_0\hbar^2}{\mu e^2}$, define $\kappa = \sqrt{\dfrac{-2\mu E}{\hbar^2}}$, $\rho = 2\kappa r$, and $\lambda = \dfrac{Z}{\kappa a_\mu}$. The radial Schrödinger equation becomes
$$\dfrac{d^2 R}{d\rho^2} + \dfrac{2}{\rho}\dfrac{dR}{d\rho} + \left[\dfrac{\lambda}{\rho} - \dfrac{1}{4} - \dfrac{\ell(\ell + 1)}{\rho^2}\right]R = 0.$$
Peeling off both the regular Frobenius factor $\rho^\ell$ at $\rho \to 0^+$ and the decaying asymptotic tail $e^{-\rho/2}$ at $\rho \to \infty$ via $R(\rho) = \rho^\ell e^{-\rho/2} u(\rho)$ reduces the ODE to the **Associated Laguerre equation**:
$$\rho u'' + (2\ell + 2 - \rho)u' + (\lambda - \ell - 1)u = 0.$$
Substituting $u(\rho) = \sum_{j=0}^\infty c_j \rho^j$ gives $c_{j+1} = \dfrac{j + \ell + 1 - \lambda}{(j+1)(j + 2\ell + 2)}\,c_j$. Any infinite series scales as $c_{j+1}/c_j \sim \dfrac{1}{j}$, meaning $u(\rho) \sim e^{+\rho}$ and $R(\rho) \sim e^{+\rho/2} \to \infty$! Normalizability therefore requires termination at some radial node count $q = \lambda - \ell - 1 \in \mathbb{Z}_{\ge 0}$, defining the **principal quantum number** $n = \lambda = q + \ell + 1 \ge \ell + 1$ and quantizing the energy:
$$E_n = -\dfrac{\hbar^2 \kappa^2}{2\mu} = -\dfrac{Z^2 \mu e^4}{2(4\pi\varepsilon_0)^2\hbar^2 n^2}, \qquad \rho = \dfrac{2Zr}{n a_\mu}.$$

\begin{definition}[Laguerre & Associated Laguerre Polynomials]
Using the mathematical/Arfken convention (where subscript $q = n - \ell - 1$ equals polynomial degree and $k = 2\ell + 1$):
$$L_q(x) = \dfrac{e^x}{q!}\dfrac{d^q}{dx^q}(x^q e^{-x}), \qquad L_q^k(x) = (-1)^k\dfrac{d^k}{dx^k}L_{q+k}(x) = \sum_{m=0}^{q} (-1)^m\binom{q + k}{q - m}\dfrac{x^m}{m!}.$$
(Note: Some chemistry textbooks index the same polynomial as $L_{n+\ell}^{2\ell+1}(x)$ up to a constant factorial factor; always verify the polynomial degree equals $n - \ell - 1$!)
\end{definition}`,
          },
          {
            id: '13-4-radial-orbitals',
            heading: 'Normalized Hydrogenic Orbitals and Radial Probabilities',
            bodyTex: String.raw`Associated Laguerre polynomials satisfy the Sturm–Liouville orthogonality $\int_0^\infty x^k e^{-x} L_q^k(x)L_{q'}^k(x)\,dx = \dfrac{(q+k)!}{q!}\delta_{qq'}$. Because the spherical volume element $r^2\,dr \propto \rho^2\,d\rho = \rho^{2\ell+1}\cdot\rho\,d\rho$ carries one extra factor of $\rho$, inserting $\rho = 2q + k + 1 - \cdots = 2n$ yields the normalized hydrogenic radial wavefunctions (with positive sign at $r \to 0^+$):
$$R_{n\ell}(r) = \sqrt{\left(\dfrac{2Z}{n a_\mu}\right)^3 \dfrac{(n - \ell - 1)!}{2n\,(n + \ell)!}}\,\rho^\ell e^{-\rho/2} L_{n-\ell-1}^{2\ell+1}(\rho), \qquad \int_0^\infty r^2 |R_{n\ell}(r)|^2\,dr = 1.$$
The **radial probability density** is $P_{n\ell}(r) = r^2 |R_{n\ell}(r)|^2$ (not $|R_{n\ell}|^2$ alone!), which peaks at $r = a_\mu / Z$ for the $1s$ state and possesses exactly $n - \ell - 1$ finite radial nodes ($r > 0$).`,
          },
          {
            id: '13-4-bessel',
            heading: String.raw`Bessel's Equation, $J_\nu(x)$, $Y_\nu(x)$, and Cylindrical Modes`,
            bodyTex: String.raw`Separating the Helmholtz equation $(\nabla^2 + k^2)\Psi = 0$ in cylindrical coordinates $(r, \phi, z)$ gives **Bessel's differential equation** of order $\nu \ge 0$ (rescaling $x = k r$):
$$x^2 y'' + x y' + (x^2 - \nu^2)y = 0.$$
The indicial equation at $x = 0$ is $F(r) = r^2 - \nu^2 = 0$ ($r_1 = \nu, r_2 = -\nu$). For any $\nu \notin \mathbb{Z}_{<0}$, the regular Frobenius series defines the **Bessel function of the first kind**:
$$J_\nu(x) = \sum_{m=0}^{\infty} \dfrac{(-1)^m}{m!\,\Gamma(m + \nu + 1)}\left(\dfrac{x}{2}\right)^{2m + \nu}, \qquad e^{\dfrac{x}{2}(t - 1/t)} = \sum_{n=-\infty}^{\infty} J_n(x)\,t^n.$$
When $\nu \notin \mathbb{Z}$, $J_\nu(x)$ and $J_{-\nu}(x)$ are linearly independent. When $\nu = n \in \mathbb{Z}$, $J_{-n}(x) = (-1)^n J_n(x)$ is linearly dependent, so the independent singular solution is the **Neumann (Weber) function** $Y_\nu(x) = \lim_{\mu \to \nu}\dfrac{J_\mu(x)\cos(\mu\pi) - J_{-\mu}(x)}{\sin(\mu\pi)}$, which diverges at $x \to 0^+$ as $\dfrac{2}{\pi}\ln x$ ($n = 0$) or $-\dfrac{(n-1)!}{\pi}(2/x)^n$ ($n \ge 1$). Replacing $x \to i x$ yields **modified Bessel functions** $I_\nu(x) = i^{-\nu}J_\nu(ix)$ and $K_\nu(x)$ governing screened Yukawa/Debye–Hückel cylindrical electrostatics.`,
          },
        ],
        visualId: 'series-laguerre-bessel',
        workedExamples: [
          {
            id: 'ex-13-4-1',
            number: 'Example 13.4.1',
            title: String.raw`Explicit $2s$ ($R_{20}$) and $3p$ ($R_{31}$) Orbitals and Radial Nodes`,
            promptTex: String.raw`Compute $L_1^1(\rho)$ and $L_1^3(\rho)$ from the explicit sum $L_q^k(\rho) = \sum_{m=0}^q (-1)^m \binom{q+k}{q-m}\dfrac{\rho^m}{m!}$, write out the normalized radial functions $R_{20}(r)$ and $R_{31}(r)$ for $Z = 1$, and locate their radial nodes.`,
            solutionTex: String.raw`\textbf{Step 1: $2s$ orbital ($n = 2, \ell = 0 \implies q = 1, k = 1, \rho = r/a_\mu$).}
$$L_1^1(\rho) = \binom{2}{1} - \binom{2}{0}\rho = 2 - \rho.$$
Inserting into the normalization formula:
$$R_{20}(r) = \sqrt{\dfrac{1}{a_\mu^3}\cdot\dfrac{0!}{4\cdot 2!}}\,e^{-\rho/2}(2 - \rho) = \dfrac{1}{2\sqrt{2}\,a_\mu^{3/2}}\left(2 - \dfrac{r}{a_\mu}\right)e^{-r/(2a_\mu)}.$$
Setting $2 - \rho = 0$ locates the single radial node ($n - \ell - 1 = 1$) at $r = 2a_\mu$.

\textbf{Step 2: $3p$ orbital ($n = 3, \ell = 1 \implies q = 1, k = 3, \rho = \dfrac{2r}{3a_\mu}$).}
$$L_1^3(\rho) = \binom{4}{1} - \binom{4}{0}\rho = 4 - \rho.$$
Normalization prefactor with $\dfrac{2}{3a_\mu}$:
$$R_{31}(r) = \sqrt{\left(\dfrac{2}{3a_\mu}\right)^3 \dfrac{0!}{6\cdot 4!}}\,\rho\,e^{-\rho/2}(4 - \rho) = \dfrac{8}{27\sqrt{6}\,a_\mu^{3/2}}\,\dfrac{r}{a_\mu}\left(4 - \dfrac{2r}{3a_\mu}\right)e^{-r/(3a_\mu)}.$$
Setting $4 - \dfrac{2r}{3a_\mu} = 0$ locates its single radial node at $r = 6a_\mu$.`,
          },
          {
            id: 'ex-13-4-2',
            number: 'Example 13.4.2',
            title: String.raw`Evaluating $\langle r^{-1} \rangle_{n\ell}$ and Comparing $2s$ vs. $2p$ Core Penetration`,
            promptTex: String.raw`Use the Hellmann–Feynman theorem $\dfrac{\partial E_n}{\partial Z} = \left\langle \dfrac{\partial \hat{H}}{\partial Z} \right\rangle$ to derive $\langle r^{-1} \rangle_{n\ell}$ for any hydrogenic state, and compute the exact mean radii $\langle r \rangle_{20}$ and $\langle r \rangle_{21}$ ($Z=1$) to quantify $2s$ vs. $2p$ shielding.`,
            solutionTex: String.raw`\textbf{Step 1: Derive $\langle r^{-1} \rangle_{n\ell}$ via Hellmann–Feynman.}
Since $\hat{H}(Z) = \hat{T} - \dfrac{Z e^2}{4\pi\varepsilon_0 r}$ and $E_n(Z) = -\dfrac{Z^2 e^2}{8\pi\varepsilon_0 a_\mu n^2}$:
$$\left\langle \dfrac{\partial\hat{H}}{\partial Z} \right\rangle = -\dfrac{e^2}{4\pi\varepsilon_0}\left\langle \dfrac{1}{r} \right\rangle = \dfrac{\partial E_n}{\partial Z} = -\dfrac{Z e^2}{4\pi\varepsilon_0 a_\mu n^2} \implies \left\langle \dfrac{1}{r} \right\rangle_{n\ell} = \dfrac{Z}{n^2 a_\mu},$$
remarkably independent of $\ell$!

\textbf{Step 2: Integrate $\langle r \rangle$ for $2s$ and $2p$ ($Z = 1, \rho = r/a_\mu$).}
For $2s$, $R_{20}^2 r^3 dr = \dfrac{a_\mu}{8}(2-\rho)^2 \rho^3 e^{-\rho}\,d\rho$:
$$\langle r \rangle_{20} = \dfrac{a_\mu}{8}\int_0^\infty (4\rho^3 - 4\rho^4 + \rho^5)e^{-\rho}\,d\rho = \dfrac{a_\mu}{8}(4\cdot 6 - 4\cdot 24 + 120) = \dfrac{48}{8}a_\mu = 6a_\mu.$$
For $2p$, $R_{21}(r) = \dfrac{1}{2\sqrt{6}\,a_\mu^{3/2}}\rho e^{-\rho/2}$, so:
$$\langle r \rangle_{21} = \dfrac{a_\mu}{24}\int_0^\infty \rho^5 e^{-\rho}\,d\rho = \dfrac{120}{24}a_\mu = 5a_\mu.$$
Notice that even though $\langle r \rangle_{2s} = 6a_\mu > \langle r \rangle_{2p} = 5a_\mu$, the $2s$ orbital has a secondary inner lobe peaking near $r \approx 0.76 a_\mu$ (core penetration!) that breaks $2s$–$2p$ degeneracy in multi-electron atoms.`,
          },
          {
            id: 'ex-13-4-3',
            number: 'Example 13.4.3',
            title: String.raw`Quantum Disk / Circular Membrane Eigenmodes via $J_m(\alpha_{mn} r/R)$`,
            promptTex: String.raw`A particle of mass $m_e$ is confined inside a circular 2D graphene quantum corral of radius $R$ ($V = 0$ for $r < R$, $\Psi(R, \phi) = 0$). Solve the radial Bessel equation, state the quantized energies in terms of Bessel zeros $\alpha_{mn}$ ($J_m(\alpha_{mn}) = 0$), and find the first three energy ratios relative to the ground state ($\alpha_{01} \approx 2.4048$, $\alpha_{11} \approx 3.8317$, $\alpha_{21} \approx 5.1356$, $\alpha_{02} \approx 5.5201$).`,
            solutionTex: String.raw`\textbf{Step 1: Separate in polar coordinates $(r, \phi)$.}
Writing $\Psi(r,\phi) = R(r)e^{im\phi}$ ($m \in \mathbb{Z}$ for single-valuedness) in $-\dfrac{\hbar^2}{2m_e}\nabla^2\Psi = E\Psi$ ($k^2 = 2m_e E/\hbar^2$) yields:
$$r^2 R'' + r R' + (k^2 r^2 - m^2)R = 0 \implies R(r) = A\,J_{|m|}(k r) + B\,Y_{|m|}(k r).$$
Regularity at the disk center $r = 0$ kills the logarithmic/singular Neumann branch ($B = 0$).

\textbf{Step 2: Apply the boundary condition $R(R) = 0$.}
Thus $k R = \alpha_{|m|, n}$ must be the $n$-th positive root of $J_{|m|}(x) = 0$, giving energies:
$$E_{mn} = \dfrac{\hbar^2 \alpha_{|m|, n}^2}{2 m_e R^2} \qquad (m \in \mathbb{Z},\; n = 1, 2, \dots).$$
Notice $E_{-m, n} = E_{+m, n}$ (twofold rotational degeneracy for $|m| \ge 1$). Computing energy ratios $E_{mn}/E_{01} = (\alpha_{|m|,n}/\alpha_{01})^2$:
- Ground state $(m=0, n=1)$: $1.000$ (non-degenerate)
- First excited $(|m|=1, n=1)$: $(3.8317 / 2.4048)^2 \approx 2.539$ (doubly degenerate)
- Second excited $(|m|=2, n=1)$: $(5.1356 / 2.4048)^2 \approx 4.560$ (doubly degenerate)
- Next radial mode $(m=0, n=2)$: $(5.5201 / 2.4048)^2 \approx 5.269$ (one radial node).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-13-4-1',
            number: '13.13',
            title: String.raw`Evaluating Associated Laguerre Polynomials and Checking the ODE`,
            difficulty: 'Foundational',
            promptTex: String.raw`Compute $L_0^1(\rho)$, $L_1^1(\rho)$, and $L_2^1(\rho)$ explicitly, and verify by direct differentiation that $L_2^1(\rho)$ solves the Associated Laguerre ODE $\rho u'' + (2 - \rho)u' + 2u = 0$.`,
            hintTex: String.raw`Use $L_q^1(\rho) = \sum_{m=0}^q (-1)^m \binom{q+1}{q-m}\dfrac{\rho^m}{m!}$.`,
            solutionTex: String.raw`Evaluating the sum for $k = 1$:
$$L_0^1(\rho) = 1, \qquad L_1^1(\rho) = 2 - \rho, \qquad L_2^1(\rho) = \binom{3}{2} - \binom{3}{1}\rho + \binom{3}{0}\dfrac{\rho^2}{2} = 3 - 3\rho + \dfrac{1}{2}\rho^2.$$
Differentiating $u = L_2^1(\rho)$ gives $u' = -3 + \rho$ and $u'' = 1$, so:
$$\rho u'' + (2 - \rho)u' + 2u = \rho(1) + (2 - \rho)(-3 + \rho) + 2\left(3 - 3\rho + \dfrac{1}{2}\rho^2\right) = (\rho - 6 + 5\rho - \rho^2 + 6 - 6\rho + \rho^2) = 0.$$`,
          },
          {
            id: 'prob-13-4-2',
            number: '13.14',
            title: String.raw`Radial Nodes of the $3s$ Orbital and $1s$–$2s$ Orthogonality`,
            difficulty: 'Standard',
            promptTex: String.raw`(a) Find the exact radial node radii (in units of $a_\mu/Z$) of the $3s$ hydrogenic orbital ($n=3, \ell=0$). (b) Verify directly by integration that $R_{10}(r) = 2(Z/a_\mu)^{3/2}e^{-Zr/a_\mu}$ and $R_{20}(r) = \dfrac{1}{2\sqrt{2}}(Z/a_\mu)^{3/2}(2 - Zr/a_\mu)e^{-Zr/(2a_\mu)}$ are orthogonal under the radial weight $r^2\,dr$.`,
            hintTex: String.raw`For $3s$, use $L_2^1(\rho) = 3 - 3\rho + \dfrac{1}{2}\rho^2 = 0$ with $\rho = \dfrac{2Zr}{3a_\mu}$. For (b), set $u = \dfrac{3Zr}{2a_\mu}$ inside $\int_0^\infty r^2 R_{10} R_{20}\,dr$.`,
            solutionTex: String.raw`(a) For $3s$, $q = 3 - 0 - 1 = 2$, $k = 1$, and $\rho = \dfrac{2Zr}{3a_\mu}$. Setting $L_2^1(\rho) = 3 - 3\rho + \dfrac{1}{2}\rho^2 = 0$ gives $\rho^2 - 6\rho + 6 = 0 \implies \rho = 3 \pm \sqrt{3}$. Hence the two radial nodes occur at
$$r_\pm = \dfrac{3a_\mu}{2Z}(3 \pm \sqrt{3}) \approx 1.902\,\dfrac{a_\mu}{Z} \text{ and } 7.098\,\dfrac{a_\mu}{Z}.$$
(b) Let $x = Zr/a_\mu$ ($dx = (Z/a_\mu)dr$):
\begin{align*}
\int_0^\infty r^2 R_{10}(r) R_{20}(r)\,dr &= \dfrac{1}{\sqrt{2}}\int_0^\infty x^2(2 - x)e^{-3x/2}\,dx \\
&= \dfrac{1}{\sqrt{2}}\left[2\dfrac{2!}{(3/2)^3} - \dfrac{3!}{(3/2)^4}\right] = \dfrac{1}{\sqrt{2}}\left[\dfrac{32}{27} - \dfrac{32}{27}\right] = 0.
\end{align*}`,
          },
          {
            id: 'prob-13-4-3',
            number: '13.15',
            title: String.raw`Closed-Form Spherical Bessel Functions $J_{\pm 1/2}(x)$`,
            difficulty: 'Standard',
            promptTex: String.raw`Starting from $J_\nu(x) = \sum_{m=0}^\infty \dfrac{(-1)^m}{m!\,\Gamma(m + \nu + 1)}\left(\dfrac{x}{2}\right)^{2m+\nu}$ and $\Gamma\!\left(m + \dfrac{3}{2}\right) = \dfrac{(2m+1)!\sqrt{\pi}}{2^{2m+1} m!}$, prove that $J_{1/2}(x) = \sqrt{\dfrac{2}{\pi x}}\sin x$ and $J_{-1/2}(x) = \sqrt{\dfrac{2}{\pi x}}\cos x$.`,
            hintTex: String.raw`Also use $\Gamma\!\left(m + \dfrac{1}{2}\right) = \dfrac{(2m)!\sqrt{\pi}}{2^{2m} m!}$ for $\nu = -\dfrac{1}{2}$.`,
            solutionTex: String.raw`For $\nu = \dfrac{1}{2}$, substitute $\Gamma\!\left(m + \dfrac{3}{2}\right) = \dfrac{(2m+1)!\sqrt{\pi}}{2^{2m+1} m!}$:
\begin{align*}
J_{1/2}(x) &= \sum_{m=0}^{\infty} \dfrac{(-1)^m}{m!} \dfrac{2^{2m+1} m!}{(2m+1)!\sqrt{\pi}} \dfrac{x^{2m+1/2}}{2^{2m+1/2}} \\
&= \sqrt{\dfrac{2}{\pi x}}\sum_{m=0}^{\infty} \dfrac{(-1)^m x^{2m+1}}{(2m+1)!} = \sqrt{\dfrac{2}{\pi x}}\sin x.
\end{align*}
Similarly, for $\nu = -\dfrac{1}{2}$ with $\Gamma\!\left(m + \dfrac{1}{2}\right) = \dfrac{(2m)!\sqrt{\pi}}{2^{2m} m!}$:
$$J_{-1/2}(x) = \sum_{m=0}^{\infty} \dfrac{(-1)^m}{m!}\dfrac{2^{2m} m!}{(2m)!\sqrt{\pi}}\dfrac{x^{2m-1/2}}{2^{2m-1/2}} = \sqrt{\dfrac{2}{\pi x}}\sum_{m=0}^{\infty} \dfrac{(-1)^m x^{2m}}{(2m)!} = \sqrt{\dfrac{2}{\pi x}}\cos x.$$`,
          },
          {
            id: 'prob-13-4-4',
            number: '13.16',
            title: String.raw`Proving Cylindrical Bessel Orthogonality Directly from the ODE`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $u_1(r) = J_\nu(k_1 r)$ and $u_2(r) = J_\nu(k_2 r)$ satisfy $(r u_i')' + \left(k_i^2 r - \dfrac{\nu^2}{r}\right)u_i = 0$ on $[0, R]$ with $u_1(R) = u_2(R) = 0$ and $k_1 \neq k_2$ ($\nu \ge 0$). Multiply the first equation by $u_2$, subtract the swapped equation, and integrate over $[0, R]$ to prove $\int_0^R r\,J_\nu(k_1 r)J_\nu(k_2 r)\,dr = 0$.`,
            hintTex: String.raw`Recognize $u_2(r u_1')' - u_1(r u_2')' = \dfrac{d}{dr}\bigl[r(u_2 u_1' - u_1 u_2')\bigr]$.`,
            solutionTex: String.raw`Subtracting $u_1\bigl[(r u_2')' + (k_2^2 r - \nu^2/r)u_2\bigr] = 0$ from $u_2\bigl[(r u_1')' + (k_1^2 r - \nu^2/r)u_1\bigr] = 0$ cancels the $\nu^2/r$ centrifugal term cleanly:
$$\dfrac{d}{dr}\bigl[r(u_2 u_1' - u_1 u_2')\bigr] + (k_1^2 - k_2^2)r\,u_1(r)u_2(r) = 0.$$
Integrating from $r = 0$ to $r = R$:
$$(k_1^2 - k_2^2)\int_0^R r\,J_\nu(k_1 r)J_\nu(k_2 r)\,dr = -\bigl[r(u_2 u_1' - u_1 u_2')\bigr]_0^R.$$
At $r = R$, $u_1(R) = u_2(R) = 0$. At $r = 0$, $u_i \sim r^\nu$ and $r u_i' \sim r^\nu$, so $r(u_2 u_1' - u_1 u_2') \sim r^{2\nu} \to 0$ (and vanishes even at $\nu = 0$ since $J_0'(0) = 0$). Since $k_1^2 \neq k_2^2$, $\int_0^R r\,J_\nu(k_1 r)J_\nu(k_2 r)\,dr = 0$.`,
          },
        ],
        formulaSheet: [
          {
            name: String.raw`Associated Laguerre & Hydrogenic $R_{n\ell}(r)$`,
            formulaTex: String.raw`L_q^k(\rho) = \sum_{m=0}^{q} (-1)^m \binom{q+k}{q-m}\dfrac{\rho^m}{m!}, \qquad R_{n\ell}(r) = \sqrt{\left(\dfrac{2Z}{n a_\mu}\right)^3 \dfrac{(n-\ell-1)!}{2n\,(n+\ell)!}}\,\rho^\ell e^{-\rho/2} L_{n-\ell-1}^{2\ell+1}(\rho)`,
            conditionNote: String.raw`$q = n - \ell - 1$ radial nodes, $k = 2\ell + 1$, $\rho = \dfrac{2Zr}{n a_\mu}$`,
          },
          {
            name: 'Hydrogenic Expectation Values',
            formulaTex: String.raw`\left\langle \dfrac{1}{r} \right\rangle_{n\ell} = \dfrac{Z}{n^2 a_\mu}, \qquad \langle r \rangle_{n\ell} = \dfrac{a_\mu}{2Z}\bigl[3n^2 - \ell(\ell+1)\bigr]`,
            conditionNote: String.raw`For $1s$: $\langle r \rangle_{1s} = \dfrac{3a_\mu}{2Z}$ whereas most probable radius is $r_{\text{mp}} = \dfrac{a_\mu}{Z}$`,
          },
          {
            name: 'Bessel Series, Generating Function & Orthogonality',
            formulaTex: String.raw`J_\nu(x) = \sum_{m=0}^{\infty} \dfrac{(-1)^m}{m!\,\Gamma(m+\nu+1)}\left(\dfrac{x}{2}\right)^{2m+\nu}, \qquad \int_0^R r\,J_\nu\!\left(\dfrac{\alpha_{\nu n} r}{R}\right)J_\nu\!\left(\dfrac{\alpha_{\nu n'} r}{R}\right)dr = \dfrac{R^2}{2}\bigl[J_{\nu+1}(\alpha_{\nu n})\bigr]^2\delta_{nn'}`,
            conditionNote: String.raw`$\alpha_{\nu n}$ denotes the $n$-th positive zero of $J_\nu(x)$`,
          },
        ],
        commonMistakes: [
          String.raw`Confusing the two Laguerre indexing conventions: in Arfken/mathematics $L_q^k$ has degree $q = n - \ell - 1$, whereas in Griffiths/Pauling $L_{n+\ell}^{2\ell+1}$ is normalized by $(n+\ell)!$ differently; always check $1s, 2s, 2p$ normalization by integrating $\int_0^\infty r^2 |R_{n\ell}|^2\,dr = 1$.`,
          String.raw`Plotting $|R_{n\ell}(r)|^2$ instead of the **radial probability density** $P_{n\ell}(r) = r^2 |R_{n\ell}(r)|^2$: $|R_{10}(0)|^2$ is maximal at the nucleus, whereas $P_{10}(0) = 0$ and peaks at $r = a_\mu/Z$.`,
          String.raw`Forgetting the radial weight $w(r) = r$ in cylindrical Bessel expansions $\int_0^R r\,J_\nu(\alpha_{\nu n} r/R)J_\nu(\alpha_{\nu n'} r/R)\,dr = 0$: without the factor $r$, Bessel functions are *not* orthogonal!`,
        ],
      },
      {
        id: '13-5',
        chapterNumber: 13,
        sectionCode: '13.5',
        title: 'Sturm–Liouville Theory, Self-Adjoint Operators, and Orthogonal Expansions',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['13-1', '13-3', '13-4', '8-1'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Self-Adjoint Quantum Hamiltonians',
            context: 'Guaranteeing real energy eigenvalues and orthogonal eigenfunctions in any bounded potential.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Complete Orbital Eigenbases',
            context: 'Hermite, Legendre, and Laguerre polynomials as singular Sturm-Liouville bases.',
          },
          {
            pageId: 'huckel-mo',
            label: 'Generalized Basis Expansions',
            context: 'Expanding arbitrary states in orthogonal basis sets via Rayleigh-Ritz and Parseval completeness.',
          },
        ],
        learningObjectives: [
          String.raw`Convert any second-order linear ODE $a_2(x)y'' + a_1(x)y' + [a_0(x) + \lambda\tilde{w}(x)]y = 0$ into self-adjoint Sturm–Liouville form via its integrating factor $\mu(x)$.`,
          String.raw`Prove real eigenvalues and weighted orthogonality $\int_a^b w(x) y_n^*(x) y_m(x)\,dx = 0$ directly from Lagrange's identity and boundary conditions.`,
          String.raw`Expand arbitrary piecewise-smooth functions in generalized Fourier–Legendre or Fourier–Hermite series and evaluate convergence via Parseval's identity.`,
          String.raw`Connect Sturm–Liouville operators to the variational Rayleigh quotient from Chapter 10.`,
        ],
        overviewTex: String.raw`In §§ 13.1–13.4 we derived four seemingly unrelated orthogonal families (Fourier modes, Hermite polynomials, Legendre polynomials, and Associated Laguerre/Bessel functions), each with its own mysterious weight function ($1$, $e^{-x^2}$, $x^k e^{-x}$, or $r$). **Sturm–Liouville theory** reveals that all of them are special cases of a single theorem.

Whenever a second-order ODE is cast into **self-adjoint Sturm–Liouville form** with appropriate boundary or singular-regularity conditions, the differential operator acts like a Hermitian matrix on an infinite-dimensional Hilbert space: its eigenvalues $\lambda_n$ are guaranteed **real**, its eigenfunctions are automatically **orthogonal with respect to a unique weight $w(x)$**, and the eigenbasis is **complete** for expanding arbitrary states.`,
        lectureBlocks: [
          {
            id: '13-5-self-adjoint-conversion',
            heading: 'Self-Adjoint Form and the Integrating Factor',
            bodyTex: String.raw`A **Sturm–Liouville eigenvalue problem** on $[a, b]$ takes the divergence (self-adjoint) form
$$\mathcal{L}[y] = \dfrac{d}{dx}\!\left[p(x)\dfrac{dy}{dx}\right] + q(x)y = -\lambda\,w(x)y,$$
where $p(x) > 0$ and the **weight function** $w(x) > 0$ on $(a, b)$. Any general second-order linear ODE $a_2(x)y'' + a_1(x)y' + \bigl[a_0(x) + \lambda\tilde{w}(x)\bigr]y = 0$ becomes Sturm–Liouville upon multiplying through by the **integrating factor**:
$$\mu(x) = \dfrac{1}{a_2(x)}\exp\!\left(\int \dfrac{a_1(x)}{a_2(x)}\,dx\right),$$
which sets $p(x) = \mu(x)a_2(x) = \exp\!\left(\int\dfrac{a_1}{a_2}\,dx\right)$, $q(x) = \mu(x)a_0(x)$, and **automatically reveals the orthogonality weight** $w(x) = \mu(x)\tilde{w}(x)$!

For example, Hermite's equation ($a_2 = 1, a_1 = -2x, \tilde{w} = 1$) gives $\mu(x) = e^{-x^2}$, yielding $\bigl(e^{-x^2}y'\bigr)' + 2n e^{-x^2}y = 0$ with $w(x) = e^{-x^2}$; Associated Laguerre's equation ($a_2 = x, a_1 = k + 1 - x$) gives $\mu(x) = x^k e^{-x} = w(x)$ immediately!`,
          },
          {
            id: '13-5-lagrange-theorems',
            heading: "Lagrange's Identity and the Three Sturm–Liouville Theorems",
            bodyTex: String.raw`For any two twice-differentiable functions $u, v$, integrating by parts yields **Lagrange's identity** and **Green's boundary formula**:
$$u^*\mathcal{L}[v] - v\bigl(\mathcal{L}[u]\bigr)^* = \dfrac{d}{dx}\Bigl[p(x)\bigl(u^* v' - v (u^*)'\bigr)\Bigr], \qquad \int_a^b \Bigl(u^*\mathcal{L}[v] - v(\mathcal{L}[u])^*\Bigr)\,dx = \Bigl[p(x)\bigl(u^* v' - v(u^*)'\bigr)\Bigr]_a^b.$$
The right-hand boundary term vanishes under **regular separated BCs** ($\alpha_1 y(a) + \alpha_2 y'(a) = 0$, $\beta_1 y(b) + \beta_2 y'(b) = 0$), **periodic BCs** ($p(a)=p(b)$, $y(a)=y(b)$, $y'(a)=y'(b)$), or **singular BCs** where $p(a) = p(b) = 0$ and $y, y'$ stay bounded (as at $x = \pm 1$ in Legendre's equation or $x \to \pm\infty$ with $e^{-x^2}$ in Hermite's!).

\begin{theorem}[Fundamental Sturm–Liouville Theorems]
Under any self-adjoint boundary conditions making $[p(u^*v' - v(u^*)')]_a^b = 0$:
1. **Real Eigenvalues:** Every eigenvalue $\lambda_n$ is real (proof: set $u = v = y_n$ in Green's formula to get $(\lambda_n - \lambda_n^*)\int_a^b w|y_n|^2 dx = 0$).
2. **Weighted Orthogonality:** Eigenfunctions of distinct eigenvalues ($\lambda_n \neq \lambda_m$) satisfy $\int_a^b w(x)\,y_n^*(x)y_m(x)\,dx = 0$.
3. **Completeness & Generalized Fourier Series:** Every piecewise-smooth $f \in L^2_w([a,b])$ expands as
$$f(x) = \sum_{n=0}^{\infty} c_n y_n(x), \qquad c_n = \dfrac{\int_a^b w(x)\,y_n^*(x)f(x)\,dx}{\int_a^b w(x)\,|y_n(x)|^2\,dx}, \qquad \int_a^b w(x)|f(x)|^2\,dx = \sum_{n=0}^{\infty} |c_n|^2 \int_a^b w(x)|y_n(x)|^2\,dx.$$
\end{theorem}`,
          },
          {
            id: '13-5-unified-table',
            heading: 'Master Classification of Physical-Chemistry Eigenbases & Rayleigh Quotient',
            bodyTex: String.raw`Every classical eigenfunction family from Chapters 8, 10, and 13 sits inside this unified Sturm–Liouville architecture:
\begin{align*}
\text{Particle in a Box (Fourier):} \quad & p(x) = 1, \;\; q = 0, \;\; w(x) = 1 \quad \text{on } [0, L], \\
\text{Legendre / Spherical } (\theta): \quad & p(x) = 1 - x^2, \;\; q = -\dfrac{m^2}{1 - x^2}, \;\; w(x) = 1 \quad \text{on } [-1, 1], \\
\text{Hermite (Harmonic Oscillator):} \quad & p(x) = e^{-x^2}, \;\; q = 0, \;\; w(x) = e^{-x^2} \quad \text{on } (-\infty, \infty), \\
\text{Associated Laguerre (Hydrogen):} \quad & p(x) = x^{k+1}e^{-x}, \;\; q = 0, \;\; w(x) = x^k e^{-x} \quad \text{on } [0, \infty), \\
\text{Bessel (Cylindrical Modes):} \quad & p(r) = r, \;\; q = -\dfrac{\nu^2}{r}, \;\; w(r) = r \quad \text{on } [0, R].
\end{align*}
Connecting directly to Chapter 10's variational calculus, integrating $-\int_a^b u\,\mathcal{L}[u]\,dx$ by parts turns any trial function $u$ satisfying the boundary conditions into an exact **Sturm–Liouville Rayleigh quotient** bounding the ground eigenvalue from above:
$$\lambda_0 \le \mathcal{R}[u] = \dfrac{\int_a^b \bigl[p(x)(u'(x))^2 - q(x)u(x)^2\bigr]\,dx}{\int_a^b w(x)\,u(x)^2\,dx}.$$`,
          },
        ],
        visualId: 'series-sturm-liouville',
        workedExamples: [
          {
            id: 'ex-13-5-1',
            number: 'Example 13.5.1',
            title: String.raw`Finding the Weight Function of Chebyshev's Equation via $\mu(x)$`,
            promptTex: String.raw`Cast Chebyshev's differential equation $(1 - x^2)y'' - x y' + n^2 y = 0$ on $(-1, 1)$ into Sturm–Liouville form to deduce $p(x)$ and the exact orthogonality weight $w(x)$ without solving the ODE.`,
            solutionTex: String.raw`\textbf{Step 1: Identify $a_2(x), a_1(x), \tilde{w}(x)$ and integrate.}
Here $a_2(x) = 1 - x^2$, $a_1(x) = -x$, $a_0(x) = 0$, $\tilde{w}(x) = 1$, and $\lambda = n^2$:
$$\int \dfrac{a_1(x)}{a_2(x)}\,dx = \int \dfrac{-x}{1 - x^2}\,dx = \dfrac{1}{2}\ln(1 - x^2) \implies \exp\!\left(\int \dfrac{a_1}{a_2}\,dx\right) = (1 - x^2)^{1/2}.$$

\textbf{Step 2: Multiply by $\mu(x) = \dfrac{(1-x^2)^{1/2}}{1 - x^2} = (1 - x^2)^{-1/2}$.}
$$\dfrac{d}{dx}\!\left[\sqrt{1 - x^2}\,\dfrac{dy}{dx}\right] + \dfrac{n^2}{\sqrt{1 - x^2}}\,y = 0.$$
Thus $p(x) = \sqrt{1 - x^2}$ (which vanishes at $x = \pm 1$, ensuring automatic singular self-adjointness for bounded Chebyshev polynomials $T_n(x) = \cos(n\arccos x)$!) and the orthogonality weight is $w(x) = \dfrac{1}{\sqrt{1 - x^2}}$ on $[-1, 1]$.`,
          },
          {
            id: 'ex-13-5-2',
            number: 'Example 13.5.2',
            title: String.raw`Generalized Fourier–Legendre Series & Parseval Check for $\operatorname{sgn}(x)$`,
            promptTex: String.raw`Expand the step potential $f(x) = \operatorname{sgn}(x)$ ($+1$ for $0 < x < 1$, $-1$ for $-1 < x < 0$) in Legendre polynomials $P_\ell(x)$ up through $\ell = 3$, and verify how much of $\int_{-1}^1 [f(x)]^2\,dx = 2$ is captured via Parseval's identity.`,
            solutionTex: String.raw`\textbf{Step 1: Exploit odd parity and compute $c_1, c_3$.}
Because $f(-x) = -f(x)$ and $P_\ell(-x) = (-1)^\ell P_\ell(x)$, all even coefficients vanish ($c_0 = c_2 = 0$). Using $c_\ell = \dfrac{2\ell+1}{2}\int_{-1}^1 f(x)P_\ell(x)\,dx = (2\ell+1)\int_0^1 P_\ell(x)\,dx$:
\begin{align*}
c_1 &= 3\int_0^1 x\,dx = \dfrac{3}{2}, \\
c_3 &= 7\int_0^1 \dfrac{5x^3 - 3x}{2}\,dx = \dfrac{7}{2}\left(\dfrac{5}{4} - \dfrac{3}{2}\right) = -\dfrac{7}{8}.
\end{align*}
Thus $\operatorname{sgn}(x) \approx \dfrac{3}{2}P_1(x) - \dfrac{7}{8}P_3(x) + \cdots$.

\textbf{Step 2: Check Parseval's identity.}
With $\|P_\ell\|_2^2 = \dfrac{2}{2\ell+1}$, the two-term energy fraction is:
$$\sum_{\ell \in \{1, 3\}} c_\ell^2 \|P_\ell\|_2^2 = \left(\dfrac{3}{2}\right)^2\left(\dfrac{2}{3}\right) + \left(-\dfrac{7}{8}\right)^2\left(\dfrac{2}{7}\right) = \dfrac{3}{2} + \dfrac{7}{32} = \dfrac{55}{32} = 1.71875,$$
already capturing $\dfrac{55}{64} \approx 85.9\%$ of $\int_{-1}^1 1\,dx = 2$ with just two polynomials!`,
          },
          {
            id: 'ex-13-5-3',
            number: 'Example 13.5.3',
            title: String.raw`Estimating the Ground Eigenvalue via the Sturm–Liouville Rayleigh Quotient`,
            promptTex: String.raw`For the regular Sturm–Liouville problem $y'' + \lambda y = 0$ on $[0, 1]$ with $y(0) = y(1) = 0$, compute the Rayleigh quotient $\mathcal{R}[u]$ using the polynomial trial function $u(x) = x(1 - x)$ and compare with the exact ground eigenvalue $\lambda_0 = \pi^2$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify boundary conditions and evaluate the Rayleigh integrals.}
Notice $u(0) = u(1) = 0$, $p(x) = 1, q(x) = 0, w(x) = 1$, and $u'(x) = 1 - 2x$:
\begin{align*}
\int_0^1 p(x)\bigl[u'(x)\bigr]^2\,dx &= \int_0^1 (1 - 2x)^2\,dx = \int_0^1 (1 - 4x + 4x^2)\,dx = 1 - 2 + \dfrac{4}{3} = \dfrac{1}{3}, \\
\int_0^1 w(x)\bigl[u(x)\bigr]^2\,dx &= \int_0^1 x^2(1 - x)^2\,dx = \int_0^1 (x^2 - 2x^3 + x^4)\,dx = \dfrac{1}{3} - \dfrac{1}{2} + \dfrac{1}{5} = \dfrac{1}{30}.
\end{align*}

\textbf{Step 2: Form $\mathcal{R}[u]$ and compare.}
$$\lambda_0 \le \mathcal{R}[u] = \dfrac{1/3}{1/30} = 10.$$
Compared with $\lambda_0 = \pi^2 \approx 9.8696$, a simple parabola already achieves an upper bound within $1.32\%$ of the exact eigenvalue!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-13-5-1',
            number: '13.17',
            title: String.raw`Self-Adjoint Form and Boundary Term Vanishing for Hermite & Laguerre`,
            difficulty: 'Foundational',
            promptTex: String.raw`Convert both Hermite's ODE ($y'' - 2x y' + 2n y = 0$ on $(-\infty, \infty)$) and Associated Laguerre's ODE ($x y'' + (k + 1 - x)y' + q y = 0$ on $[0, \infty)$, $k \ge 0$) into Sturm–Liouville form $\bigl(p(x)y'\bigr)' + \lambda w(x)y = 0$, and explain why Green's boundary term $\bigl[p(x)(u v' - v u')\bigr]_a^b$ vanishes automatically for all polynomial solutions $u, v$.`,
            hintTex: String.raw`Compute $\mu(x)$ for each ODE and inspect $p(x) = \mu(x)a_2(x)$ at the endpoints $\pm\infty$, $0$, and $+\infty$.`,
            solutionTex: String.raw`For Hermite: $a_2 = 1, a_1 = -2x \implies \mu(x) = e^{-x^2}$, giving $\bigl(e^{-x^2}y'\bigr)' + 2n e^{-x^2}y = 0$ ($p(x) = w(x) = e^{-x^2}$). For any polynomials $u, v$, $e^{-x^2}(u v' - v u') \to 0$ exponentially as $x \to \pm\infty$, so the boundary term vanishes without imposing endpoint constraints.

For Associated Laguerre: $a_2 = x, a_1 = k + 1 - x \implies \mu(x) = \dfrac{1}{x}e^{(k+1)\ln x - x} = x^k e^{-x}$, giving $\bigl(x^{k+1}e^{-x}y'\bigr)' + q x^k e^{-x}y = 0$ ($p(x) = x^{k+1}e^{-x}, w(x) = x^k e^{-x}$). Because $k + 1 \ge 1$, $p(0) = 0$ kills the lower boundary term for bounded polynomials, and $e^{-x} \to 0$ kills the upper boundary term as $x \to \infty$.`,
          },
          {
            id: 'prob-13-5-2',
            number: '13.18',
            title: String.raw`Robin Boundary Conditions and Orthogonality of Non-Harmonic Modes`,
            difficulty: 'Standard',
            promptTex: String.raw`Consider $y'' + \lambda y = 0$ on $[0, 1]$ with $y(0) = 0$ and the convective/Robin boundary condition $y'(1) + h y(1) = 0$ ($h > 0$). (a) Derive the transcendental equation for positive eigenvalues $\lambda_n = \alpha_n^2$. (b) Prove directly from Green's boundary formula that $\int_0^1 \sin(\alpha_m x)\sin(\alpha_n x)\,dx = 0$ for $m \neq n$ even though $\alpha_n$ are *not* integer multiples of $\pi$!`,
            hintTex: String.raw`Substitute $y(x) = \sin(\alpha x)$ into $y'(1) + h y(1) = 0$, and verify $\bigl[u v' - v u'\bigr]_0^1 = 0$ using $v'(1) = -h v(1)$ and $u'(1) = -h u(1)$.`,
            solutionTex: String.raw`(a) With $y(0) = 0$, $y(x) = \sin(\alpha x)$ ($\alpha = \sqrt{\lambda} > 0$). Enforcing $y'(1) + h y(1) = 0$ gives $\alpha\cos\alpha + h\sin\alpha = 0$, or $\tan\alpha = -\dfrac{\alpha}{h}$.

(b) Here $p(x) = 1, q = 0, w(x) = 1$. For any two eigenfunctions $u = y_m$ and $v = y_n$:
$$(\lambda_m - \lambda_n)\int_0^1 u(x)v(x)\,dx = \bigl[u v' - v u'\bigr]_0^1.$$
At $x = 0$, $u(0) = v(0) = 0$. At $x = 1$, $u'(1) = -h u(1)$ and $v'(1) = -h v(1)$, so:
$$u(1)v'(1) - v(1)u'(1) = u(1)(-h v(1)) - v(1)(-h u(1)) = 0!$$
Hence $\int_0^1 \sin(\alpha_m x)\sin(\alpha_n x)\,dx = 0$ whenever $\alpha_m \neq \alpha_n$.`,
          },
          {
            id: 'prob-13-5-3',
            number: '13.19',
            title: String.raw`Exact Hermite Basis Expansion and Parseval Check for $f(x) = x^2$`,
            difficulty: 'Standard',
            promptTex: String.raw`Using $c_n = \dfrac{1}{\sqrt{\pi}\,2^n n!}\int_{-\infty}^\infty x^2 H_n(x)e^{-x^2}\,dx$ (or algebraic matching with $H_0 = 1, H_2 = 4x^2 - 2$), expand $f(x) = x^2$ in Hermite polynomials and verify Parseval's identity $\int_{-\infty}^\infty x^4 e^{-x^2}\,dx = \sum_{n=0}^\infty |c_n|^2 \sqrt{\pi}\,2^n n!$.`,
            hintTex: String.raw`Notice $x^2$ is even of degree $2$, so only $n = 0$ and $n = 2$ are nonzero!`,
            solutionTex: String.raw`Since $H_2(x) = 4x^2 - 2 \implies x^2 = \dfrac{1}{4}H_2(x) + \dfrac{1}{2}H_0(x)$, uniqueness of the orthogonal expansion gives $c_0 = \dfrac{1}{2}$, $c_2 = \dfrac{1}{4}$, and $c_n = 0$ for all other $n$ (which matches direct integration: $c_0 = \dfrac{1}{\sqrt{\pi}}\cdot\dfrac{\sqrt{\pi}}{2} = \dfrac{1}{2}$).

Checking Parseval's sum:
$$\sum_{n=0}^{\infty} |c_n|^2 \sqrt{\pi}\,2^n n! = \left(\dfrac{1}{2}\right)^2\sqrt{\pi}\,(1) + \left(\dfrac{1}{4}\right)^2\sqrt{\pi}\,(2^2 \cdot 2!) = \sqrt{\pi}\left(\dfrac{1}{4} + \dfrac{8}{16}\right) = \dfrac{3\sqrt{\pi}}{4},$$
matching $\int_{-\infty}^\infty x^4 e^{-x^2}\,dx = \Gamma\!\left(\dfrac{5}{2}\right) = \dfrac{3}{4}\sqrt{\pi}$ identically!`,
          },
          {
            id: 'prob-13-5-4',
            number: '13.20',
            title: String.raw`Proof of Real Eigenvalues and Orthogonality for Periodic Sturm–Liouville BCs`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\mathcal{L}[y] = (p y')' + q y = -\lambda w y$ on $[a, b]$ with real $p(x) > 0$, real $q(x)$, real $w(x) > 0$, and **periodic boundary conditions** $p(a) = p(b)$, $y(a) = y(b)$, $y'(a) = y'(b)$ (such as azimuthal $\Phi(\phi + 2\pi) = \Phi(\phi)$ or Bloch waves in a crystal ring). Prove directly from Green's formula that (a) every eigenvalue $\lambda_n$ is real, and (b) eigenfunctions with $\lambda_n \neq \lambda_m$ are orthogonal in $L^2_w([a,b])$.`,
            hintTex: String.raw`Write Green's formula for $u, v$ and show $p(b)(u^*(b)v'(b) - v(b)(u^*)'(b)) - p(a)(u^*(a)v'(a) - v(a)(u^*)'(a)) = 0$.`,
            solutionTex: String.raw`First check the boundary bracket for any two periodic functions $u, v$: since $p(a) = p(b)$, $u(a) = u(b)$, $v(a) = v(b)$, $u'(a) = u'(b)$, and $v'(a) = v'(b)$:
$$\Bigl[p(x)\bigl(u^* v' - v (u^*)'\bigr)\Bigr]_a^b = p(b)\bigl(u^*(b)v'(b) - v(b)(u^*)'(b)\bigr) - p(a)\bigl(u^*(a)v'(a) - v(a)(u^*)'(a)\bigr) = 0.$$
Substituting $\mathcal{L}[v] = -\lambda_m w v$ and $(\mathcal{L}[u])^* = -\lambda_n^* w u^*$ (using real $p, q, w$) into Green's formula gives:
$$(\lambda_n^* - \lambda_m)\int_a^b w(x)\,u^*(x)v(x)\,dx = 0.$$
(a) Choosing $u = v = y_n$ gives $(\lambda_n^* - \lambda_n)\int_a^b w|y_n|^2\,dx = 0$. Since $w > 0$ and $y_n \not\equiv 0$, $\int_a^b w|y_n|^2\,dx > 0$, forcing $\lambda_n^* = \lambda_n \in \mathbb{R}$.
(b) With $\lambda_n \in \mathbb{R}$ and $\lambda_n \neq \lambda_m$, setting $u = y_n, v = y_m$ forces $\int_a^b w(x)\,y_n^*(x)y_m(x)\,dx = 0$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Integrating Factor to Sturm–Liouville Form',
            formulaTex: String.raw`\mu(x) = \dfrac{1}{a_2(x)}\exp\!\left(\int\dfrac{a_1(x)}{a_2(x)}\,dx\right) \implies \bigl(p y'\bigr)' + q y = -\lambda w y \quad (p = \mu a_2,\; w = \mu\tilde{w})`,
            conditionNote: String.raw`Converts $a_2 y'' + a_1 y' + (a_0 + \lambda\tilde{w})y = 0$ and identifies $w(x)$ automatically`,
          },
          {
            name: 'Weighted Orthogonality & Generalized Expansion',
            formulaTex: String.raw`c_n = \dfrac{\int_a^b w(x)\,y_n^*(x)f(x)\,dx}{\int_a^b w(x)\,|y_n(x)|^2\,dx}, \qquad \int_a^b w(x)|f(x)|^2\,dx = \sum_n |c_n|^2 \int_a^b w(x)|y_n(x)|^2\,dx`,
            conditionNote: String.raw`Valid whenever $\bigl[p(u^* v' - v(u^*)')\bigr]_a^b = 0$`,
          },
          {
            name: 'Sturm–Liouville Rayleigh Quotient',
            formulaTex: String.raw`\lambda_0 \le \mathcal{R}[u] = \dfrac{\int_a^b \bigl[p(x)(u')^2 - q(x)u^2\bigr]\,dx}{\int_a^b w(x)\,u^2\,dx}`,
            conditionNote: String.raw`Requires trial $u$ to satisfy the homogeneous boundary conditions`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to divide by $a_2(x)$ inside $\mu(x) = \dfrac{1}{a_2(x)}\exp\!\left(\int\dfrac{a_1}{a_2}\,dx\right)$: the $p(x)$ inside $(p y')'$ equals $\mu a_2 = \exp(\int a_1/a_2\,dx)$, while the weight $w(x)$ picks up the $\dfrac{1}{a_2(x)}$ factor via $\mu \tilde{w}$!`,
          String.raw`Omitting the weight function $w(x)$ inside generalized Fourier inner products $\langle y_n | f \rangle_w = \int_a^b w(x) y_n^*(x) f(x)\,dx$ or inside Parseval's identity.`,
          String.raw`Testing non-admissible trial functions (violating $u(a)=0$ or boundary conditions) in the Rayleigh quotient $\mathcal{R}[u]$: an inadmissible trial can falsely dip below $\lambda_0$ or miss boundary contributions.`,
        ],
      },
    ],
  };

export default chapter;
