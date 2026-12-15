import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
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
Notice the factor of $\dfrac{1}{2}$ in $\dfrac{a_0}{2}$: it ensures the **same** formula $a_n$ with $\dfrac{1}{L}$ works uniformly for $n = 0$ (since $\cos 0 = 1$), while $\dfrac{a_0}{2} = \dfrac{1}{2L}\int_{-L}^L f(x)\,dx$ equals the exact **DC average value** of $f$ over one period! On $[-\pi, \pi]$, set $L = \pi$ so $\dfrac{n\pi x}{L} = nx$ and $\dfrac{1}{L} = \dfrac{1}{\pi}$.`,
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
            hintTex: String.raw`Here $L = 2$. Notice $f(x) - \dfrac{3}{2}$ is odd, so $a_n = 0$ for all $n \ge 1$!`,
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

Near a jump of height $\Delta$ at $x_0$ with midpoint $m_0 = \dfrac{1}{2}[f(x_0^+) + f(x_0^-)]$, the partial sum behaves locally like $S_N(x_0 + \delta) \approx m_0 + \dfrac{\Delta}{\pi}\int_0^{N\delta} \dfrac{\sin t}{t}\,dt$. Its first extremum sits at $N\delta \approx \pi$, reaching $\dfrac{\operatorname{Si}(\pi)}{\pi}\Delta \approx 0.58949\,\Delta$ above the midpoint, an overshoot of:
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
            hintTex: String.raw`Check the product parities: $(\text{odd})\times(\text{even}) = \text{odd}$, $(\text{odd})\times(\text{odd}) = \text{even}$.`,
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
$a_0 = 2\int_0^1 (x - x^2)\,dx = \dfrac{1}{3}$ ($\dfrac{a_0}{2} = \dfrac{1}{6}$), and:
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
            promptTex: String.raw`For the unit-step square wave $f(x) = \operatorname{sgn}(x)$ ($-\pi < x < \pi$, jump $\Delta = 2$), approximate the partial sum $S_{2M-1}(x) = \dfrac{4}{\pi}\sum_{k=0}^{M-1}\dfrac{\sin\bigl((2k+1)x\bigr)}{2k+1}$ near $x = 0^+$ as a Riemann integral by letting $u_k = \dfrac{(2k+1)\pi}{2M}$ when $x = \dfrac{\pi}{2M}$. Express the limiting overshoot height using $\operatorname{Si}(\pi) = \int_0^\pi \dfrac{\sin t}{t}\,dt \approx 1.851937$.`,
            solutionTex: String.raw`Setting $x_M = \dfrac{\pi}{2M}$:
$$S_{2M-1}\!\left(\dfrac{\pi}{2M}\right) = \dfrac{2}{\pi}\sum_{k=0}^{M-1} \dfrac{\sin\!\bigl(\dfrac{(2k+1)\pi}{2M}\bigr)}{\dfrac{(2k+1)\pi}{2M}}\cdot\dfrac{\pi}{M}.$$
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
Substituting $\cos\theta = \dfrac{1}{2}(e^{i\theta} + e^{-i\theta})$ and $\sin\theta = \dfrac{1}{2i}(e^{i\theta} - e^{-i\theta})$ links $c_n$ directly to $(a_n, b_n)$:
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
In quantum mechanics, expanding a normalized wavefunction on $[0, L]$ as $\psi(x) = \sum_{n=1}^\infty c_n \sqrt{\dfrac{2}{L}}\sin(\dfrac{n\pi x}{L})$ yields $\int_0^L |\psi(x)|^2\,dx = \sum_{n=1}^\infty |c_n|^2 = 1$: each $|c_n|^2$ is the exact probability of measuring the $n$-th quantized energy eigenvalue $E_n$.`,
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
            hintTex: String.raw`Use $\cos\theta = \dfrac{1}{2}(e^{i\theta} + e^{-i\theta})$ and $\sin\theta = \dfrac{1}{2i}(e^{i\theta} - e^{-i\theta})$.`,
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
As $\alpha \to 0$ with $1/(2\alpha)$-scaled Dirac delta strength, the discrete envelope $\dfrac{\sin(n\alpha)}{n\alpha}$ broadens into a flat spectrum, foreshadowing the continuous Fourier transform!`,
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
            name: String.raw`Real $\leftrightarrow$ Complex Bridge`,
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
            bodyTex: String.raw`Write $\omega_n = \dfrac{n\pi}{L}$ with spacing $\Delta\omega = \dfrac{\pi}{L}$ (so $\dfrac{1}{2L} = \dfrac{\Delta\omega}{2\pi}$) and define $\hat{f}(\omega_n) = 2L\,c_n = \int_{-L}^L f(t)e^{-i\omega_n t}\,dt$. Substituting into $f(t) = \sum c_n e^{i\omega_n t}$ and letting $L \to \infty$ turns the Riemann sum into an integral:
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
Thus the Fourier transform of a Gaussian of variance $\sigma_t^2 = \dfrac{1}{2a}$ is **another Gaussian** of inverse variance $\sigma_\omega^2 = 2a$!`,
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

\textbf{Step 2: Apply frequency modulation $\cos(\omega_0 t) = \dfrac{1}{2}(e^{i\omega_0 t} + e^{-i\omega_0 t})$.}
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
          String.raw`Confusing the one-sided causal decay $u(t)e^{-at}$ (complex transform $\dfrac{1}{a+i\omega}$, absorption + dispersion) with the two-sided symmetric decay $e^{-a|t|}$ (purely real Lorentzian $\dfrac{2a}{a^2+\omega^2}$).`,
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
          String.raw`Apply the Convolution Theorem $\mathcal{F}\{f * g\} = \hat{f}(\omega)\hat{g}(\omega)$ and its dual windowing theorem $\mathcal{F}\{f\cdot g\} = \dfrac{1}{2\pi}(\hat{f} * \hat{g})$ to spectroscopy and apodization.`,
          String.raw`Use Plancherel's inner-product identity to evaluate difficult squared-magnitude integrals in one line.`,
          String.raw`Derive the Heisenberg–Gabor bandwidth uncertainty relation $\Delta x\,\Delta p \ge \hbar/2$ (and $\Delta\nu\,\Delta t \ge \dfrac{1}{4\pi}$) and show Gaussians uniquely achieve equality.`,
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
In quantum mechanics, using the symmetric momentum-space transform $\tilde{\psi}(p) = \dfrac{1}{\sqrt{2\pi\hbar}}\int_{-\infty}^\infty \psi(x)e^{-i p x/\hbar}\,dx$, the $\dfrac{1}{2\pi}$ factor is absorbed symmetrically so $\int_{-\infty}^\infty |\psi(x)|^2\,dx = \int_{-\infty}^\infty |\tilde{\psi}(p)|^2\,dp = 1$ (total probability is preserved identically between position and momentum representations!).`,
          },
          {
            id: '8-5-uncertainty',
            heading: 'Fourier Duality and the Heisenberg Uncertainty Principle',
            bodyTex: String.raw`For any normalized wavefunction $\psi(x)$ centered at $\langle x \rangle = 0$ and $\langle p \rangle = 0$, the position and momentum standard deviations are $\Delta x = \sqrt{\int x^2 |\psi(x)|^2\,dx}$ and $\Delta p = \sqrt{\int p^2 |\tilde{\psi}(p)|^2\,dp}$. Because multiplication by $p$ in momentum space corresponds to the operator $-i\hbar\dfrac{d}{dx}$ in position space:
$$\Delta p^2 = \int_{-\infty}^{\infty} |p\,\tilde{\psi}(p)|^2\,dp = \hbar^2 \int_{-\infty}^{\infty} |\psi'(x)|^2\,dx \qquad (\text{by Plancherel}).$$
Applying the **Cauchy–Schwarz inequality** to $x\psi$ and $\psi'$ gives the celebrated **Heisenberg–Weyl Uncertainty Inequality**:
$$\Delta x\,\Delta p = \hbar\sqrt{\int |x\psi|^2\,dx \int |\psi'|^2\,dx} \ge \hbar\left|\operatorname{Re}\int_{-\infty}^{\infty} x\overline{\psi(x)}\psi'(x)\,dx\right| = \dfrac{\hbar}{2}\left|\int_{-\infty}^{\infty} x\dfrac{d}{dx}|\psi(x)|^2\,dx\right| = \dfrac{\hbar}{2}.$$
Equality holds if and only if $\psi'(x) = -c x\psi(x)$ ($c > 0$), i.e., **uniquely for Gaussian wavepackets**! Analogously, in ultrafast laser spectroscopy and FT-NMR, time duration $\Delta t$ and frequency bandwidth $\Delta\omega$ obey $\Delta\omega\,\Delta t \ge \dfrac{1}{2}$ ($\Delta\nu\,\Delta t \ge \dfrac{1}{4\pi}$): shorter femtosecond pulses necessarily span a broader spectrum of colors.`,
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
            solutionTex: String.raw`From Example 8.4.1 with $a = \dfrac{1}{2\sigma_k^2}$ (noting $\dfrac{1}{\sqrt{2\pi}\sigma_k}\sqrt{\dfrac{\pi}{1/(2\sigma_k^2)}} = 1$):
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
- Its Fourier transform $\hat{E}(\omega) \propto e^{-\sigma_t^2 \omega^2}$ gives intensity spectrum $|\hat{E}(\omega)|^2 \propto e^{-2\sigma_t^2\omega^2} = e^{-\omega^2/(2\sigma_\omega^2)}$ with $\sigma_\omega = \dfrac{1}{2\sigma_t}$ (saturating $\sigma_t\,\sigma_\omega = \dfrac{1}{2}$).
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
            conditionNote: String.raw`Windowing dual: $\mathcal{F}\{f\cdot g\} = \dfrac{1}{2\pi}(\hat{f} * \hat{g})$`,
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
          String.raw`Using $\Delta\nu\,\Delta t \ge 1$ instead of $\Delta\nu\,\Delta t \ge \dfrac{1}{4\pi}$ (or $\Delta\omega\,\Delta t \ge \dfrac{1}{2}$) when $\Delta t$ and $\Delta\omega$ are RMS standard deviations.`,
        ],
      },
    ],
  };

export default chapter;
