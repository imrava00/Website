import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 14,
    title: 'Partial Differential Equations',
    subtitle: 'Characteristics, separation of variables in Cartesian, cylindrical & spherical geometries, integral transforms, and Green’s functions.',
    sections: [
      {
        id: '14-1',
        chapterNumber: 14,
        sectionCode: '14.1',
        title: "Classification of PDEs, Characteristics, and D'Alembert's Wave Solution",
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['5-2', '8-1', '9-2'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Standing & Traveling Quantum Waves',
            context: 'Comparing free traveling wave propagation with reflected boundary standing waves.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Acoustic & Bond Lattice Waves',
            context: 'Wave propagation speed, characteristic cones, and boundary reflection phases.',
          },
        ],
        learningObjectives: [
          String.raw`Classify second-order linear PDEs $A u_{xx} + 2B u_{xy} + C u_{yy} + \cdots = 0$ as hyperbolic, parabolic, or elliptic via the discriminant $\Delta = B^2 - AC$.`,
          String.raw`Transform hyperbolic and parabolic PDEs into canonical coordinates along characteristic curves.`,
          String.raw`Apply D'Alembert's formula $u(x,t) = \dfrac{1}{2}\bigl[f(x-ct) + f(x+ct)\bigr] + \dfrac{1}{2c}\int_{x-ct}^{x+ct} g(s)\,ds$ and interpret domains of dependence.`,
          String.raw`Solve semi-infinite wave reflections at fixed (Dirichlet, odd extension) and free (Neumann, even extension) boundaries.`,
        ],
        overviewTex: String.raw`Partial differential equations (PDEs) govern fields that vary simultaneously across multiple spatial coordinates or across space and time. Just as conic sections split into hyperbolas, parabolas, and ellipses, second-order linear PDEs divide into three sharply distinct physical regimes: **hyperbolic** wave equations that propagate signals at finite speed $c$, **parabolic** diffusion equations that smooth sharp gradients instantaneously, and **elliptic** steady-state equations (Laplace and Poisson) whose solutions depend smoothly on the entire closed boundary.

For the 1D wave equation $u_{tt} = c^2 u_{xx}$, changing to moving **characteristic coordinates** $\xi = x - ct$ and $\eta = x + ct$ factors the PDE directly into $u_{\xi\eta} = 0$, yielding **D'Alembert's exact solution** without infinite series.`,
        lectureBlocks: [
          {
            id: '14-1-classification',
            heading: 'Classification of Second-Order Linear PDEs',
            bodyTex: String.raw`Consider a general second-order linear PDE in two independent variables $(x, y)$ (or $(x, t)$):
$$A u_{xx} + 2B u_{xy} + C u_{yy} + D u_x + E u_y + F u = G(x, y),$$
where $A, B, C$ may depend on $(x, y)$. Under any smooth invertible coordinate change $(\xi, \eta)$, the sign of the **discriminant** $\Delta = B^2 - AC$ is invariant and classifies the PDE into three canonical families:

\begin{definition}[Hyperbolic, Parabolic, and Elliptic PDEs]
1. **Hyperbolic ($\Delta = B^2 - AC > 0$):** Two distinct real families of characteristic curves solving $\dfrac{dy}{dx} = \dfrac{B \pm \sqrt{B^2 - AC}}{A}$. Canonical example: the **wave equation** $u_{tt} - c^2 u_{xx} = 0$ ($A = -c^2, B = 0, C = 1 \implies \Delta = c^2 > 0$).
2. **Parabolic ($\Delta = B^2 - AC = 0$):** One repeated family of characteristics. Canonical examples: **Fick's diffusion / heat equation** $u_t = D u_{xx}$ ($A = D, B = C = 0 \implies \Delta = 0$) and the **time-dependent Schrödinger equation** $i\hbar\psi_t = -\dfrac{\hbar^2}{2m}\psi_{xx}$.
3. **Elliptic ($\Delta = B^2 - AC < 0$):** No real characteristic curves (solutions are real-analytic everywhere inside the domain). Canonical example: **Laplace's / Poisson's equation** $u_{xx} + u_{yy} = -\rho/\varepsilon_0$ ($A = C = 1, B = 0 \implies \Delta = -1 < 0$).
\end{definition}`,
          },
          {
            id: '14-1-dalembert',
            heading: "Method of Characteristics and D'Alembert's Formula",
            bodyTex: String.raw`For the 1D wave equation $u_{tt} - c^2 u_{xx} = 0$ on $(-\infty, \infty)$ with initial displacement $u(x, 0) = f(x)$ and initial velocity $u_t(x, 0) = g(x)$, introduce **light-cone characteristic coordinates** $\xi = x - ct$ and $\eta = x + ct$. By the chain rule, $\partial_x = \partial_\xi + \partial_\eta$ and $\partial_t = -c\,\partial_\xi + c\,\partial_\eta$, so:
$$\partial_t^2 - c^2\partial_x^2 = (\partial_t - c\partial_x)(\partial_t + c\partial_x) = (-2c\,\partial_\xi)(2c\,\partial_\eta) = -4c^2\dfrac{\partial^2}{\partial\xi\partial\eta}.$$
Integrating $u_{\xi\eta} = 0$ twice shows every solution is a superposition of a right-traveling wave $F(x - ct)$ and a left-traveling wave $G(x + ct)$. Enforcing $F(x) + G(x) = f(x)$ and $-c F'(x) + c G'(x) = g(x)$ gives **D'Alembert's formula**:
$$u(x, t) = \dfrac{1}{2}\bigl[f(x - ct) + f(x + ct)\bigr] + \dfrac{1}{2c}\int_{x - ct}^{x + ct} g(s)\,ds.$$
This formula reveals **finite propagation speed** $c$: the value $u(x_0, t_0)$ depends only on initial data inside the closed **domain of dependence** $[x_0 - ct_0, x_0 + ct_0]$, while an initial disturbance localized at $x = a$ affects only the forward **characteristic cone** $|x - a| \le ct$.`,
          },
          {
            id: '14-1-reflections',
            heading: 'Semi-Infinite Domain Reflections: Fixed vs. Free Ends',
            bodyTex: String.raw`On a half-line $x > 0$ with a boundary at $x = 0$, the backward characteristic $x - ct$ hits the boundary whenever $ct > x$. To satisfy the boundary condition automatically for all $t > 0$, extend the initial data $f(x), g(x)$ to $x < 0$ by symmetry:
- **Fixed End (Dirichlet $u(0, t) = 0$):** Use the **odd extension** $f_{\text{odd}}(-s) = -f(s)$, $g_{\text{odd}}(-s) = -g(s)$. For $ct > x$, D'Alembert gives
$$u(x, t) = \dfrac{1}{2}\bigl[f(x + ct) - f(ct - x)\bigr] + \dfrac{1}{2c}\int_{ct - x}^{x + ct} g(s)\,ds,$$
producing an **inverted ($\pi$-phase-shifted) reflected wave** $-f(ct - x)/2$!
- **Free End (Neumann $u_x(0, t) = 0$):** Use the **even extension** $f_{\text{even}}(-s) = +f(s)$, $g_{\text{even}}(-s) = +g(s)$, producing an **upright (in-phase) reflection** $+f(ct - x)/2$.`,
          },
        ],
        visualId: 'pde-characteristics-wave',
        workedExamples: [
          {
            id: 'ex-14-1-1',
            number: 'Example 14.1.1',
            title: String.raw`Canonical Reduction of a Parabolic PDE $u_{xx} + 4u_{xy} + 4u_{yy} = 0$`,
            promptTex: String.raw`Classify $u_{xx} + 4u_{xy} + 4u_{yy} = 0$, find its characteristic coordinates, reduce it to canonical form, and write the general solution.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the discriminant.}
Matching $A u_{xx} + 2B u_{xy} + C u_{yy} = 0$ gives $A = 1$, $B = 2$, $C = 4$, so:
$$\Delta = B^2 - AC = 2^2 - (1)(4) = 0 \implies \text{Parabolic PDE}.$$

\textbf{Step 2: Find the repeated characteristic curve and change coordinates.}
The characteristic slope solves $\dfrac{dy}{dx} = \dfrac{B}{A} = 2 \implies y - 2x = \text{const}$. Choose $\xi = y - 2x$ and an independent transverse coordinate $\eta = x$. Applying the chain rule ($\partial_x = -2\partial_\xi + \partial_\eta$, $\partial_y = \partial_\xi$):
$$u_{xx} + 4u_{xy} + 4u_{yy} = (\partial_x + 2\partial_y)^2 u = \bigl[(-2\partial_\xi + \partial_\eta) + 2\partial_\xi\bigr]^2 u = u_{\eta\eta} = 0.$$

\textbf{Step 3: Integrate twice.}
Integrating $u_{\eta\eta} = 0$ with respect to $\eta$ gives $u(\xi, \eta) = f(\xi) + \eta g(\xi)$, so in $(x, y)$:
$$u(x, y) = f(y - 2x) + x\,g(y - 2x),$$
where $f$ and $g$ are arbitrary $C^2$ functions.`,
          },
          {
            id: 'ex-14-1-2',
            number: 'Example 14.1.2',
            title: String.raw`Exact D'Alembert Wave Packet with Nonzero Initial Velocity`,
            promptTex: String.raw`Solve the 1D wave equation $u_{tt} = c^2 u_{xx}$ on $(-\infty, \infty)$ subject to $u(x, 0) = \dfrac{1}{1 + x^2}$ and $u_t(x, 0) = 2x e^{-x^2}$, and evaluate $u(0, t)$.`,
            solutionTex: String.raw`\textbf{Step 1: Substitute into D'Alembert's formula.}
Integrating the initial velocity $g(s) = 2s e^{-s^2}$ explicitly gives $\int 2s e^{-s^2}\,ds = -e^{-s^2}$:
\begin{align*}
u(x, t) &= \dfrac{1}{2}\left[\dfrac{1}{1 + (x - ct)^2} + \dfrac{1}{1 + (x + ct)^2}\right] + \dfrac{1}{2c}\int_{x - ct}^{x + ct} 2s e^{-s^2}\,ds \\
&= \dfrac{1}{2}\left[\dfrac{1}{1 + (x - ct)^2} + \dfrac{1}{1 + (x + ct)^2}\right] + \dfrac{1}{2c}\left[e^{-(x - ct)^2} - e^{-(x + ct)^2}\right].
\end{align*}

\textbf{Step 2: Check initial data and evaluate at $x = 0$.}
At $t = 0$, $u(x, 0) = \dfrac{1}{1 + x^2}$ and $\partial_t u|_{t=0} = 2x e^{-x^2}$. Setting $x = 0$:
$$u(0, t) = \dfrac{1}{1 + c^2 t^2} + \dfrac{1}{2c}\bigl(e^{-c^2 t^2} - e^{-c^2 t^2}\bigr) = \dfrac{1}{1 + c^2 t^2},$$
because the odd initial velocity contributes zero displacement at the symmetry origin $x = 0$.`,
          },
          {
            id: 'ex-14-1-3',
            number: 'Example 14.1.3',
            title: String.raw`Inverted Reflection of a Triangular Pluck on a Fixed Half-String`,
            promptTex: String.raw`A semi-infinite string ($x \ge 0$, fixed at $x = 0$ so $u(0, t) = 0$) is released from rest ($g = 0$) with a localized triangular pulse $f(x) = 1 - |x - 3|$ on $[2, 4]$ ($0$ elsewhere) and speed $c = 1$. Sketch/evaluate $u(x, t)$ at $t = 1$ and $t = 3.5$.`,
            solutionTex: String.raw`\textbf{Step 1: Odd extension of $f(x)$.}
Define $f_{\text{odd}}(x) = f(x)$ for $x > 0$ and $f_{\text{odd}}(x) = -f(-x)$ for $x < 0$, placing an inverted pulse $-f(-x)$ on $[-4, -2]$.

\textbf{Step 2: Evaluate at $t = 1$ (before collision) and $t = 3.5$ (during reflection).}
At $t = 1$, $u(x, 1) = \dfrac{1}{2}\bigl[f_{\text{odd}}(x - 1) + f_{\text{odd}}(x + 1)\bigr]$. For $x > 0$, the right-going pulse sits at $[3, 5]$ and the left-going pulse sits at $[1, 3]$ (both upright with height $1/2$).

At $t = 3.5$, the right-going positive pulse has reached $[5.5, 7.5]$. Meanwhile the original left-going pulse $f(x + 3.5)/2$ has passed $x = 0$ (now at $[-1.5, 0.5]$), while the inverted image wave $-f(3.5 - x)/2$ enters $x > 0$ on $[0, 1.5]$:
$$u(x, 3.5) = \dfrac{1}{2}f(x + 3.5) - \dfrac{1}{2}f(3.5 - x) + \dfrac{1}{2}f(x - 3.5) \qquad (x \ge 0),$$
vanishing identically at $x = 0$ and emerging inverted on $x > 0$ for $t > 4$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-14-1-1',
            number: '14.1',
            title: String.raw`Classifying Second-Order Linear PDEs`,
            difficulty: 'Foundational',
            promptTex: String.raw`Classify each PDE as hyperbolic, parabolic, or elliptic: (a) $3u_{xx} - 10u_{xy} + 3u_{yy} + u_x = 0$, (b) $u_{xx} + 2u_{xy} + 5u_{yy} = 0$, and (c) Tricomi's equation $y\,u_{xx} + u_{yy} = 0$ across the upper half-plane $y > 0$, line $y = 0$, and lower half-plane $y < 0$.`,
            hintTex: String.raw`Compute $\Delta = B^2 - AC$ carefully, remembering the mixed derivative coefficient is $2B$.`,
            solutionTex: String.raw`(a) $A = 3, 2B = -10 \implies B = -5, C = 3$: $\Delta = (-5)^2 - (3)(3) = 16 > 0$ (**hyperbolic**).

(b) $A = 1, B = 1, C = 5$: $\Delta = 1^2 - (1)(5) = -4 < 0$ (**elliptic**).

(c) $A = y, B = 0, C = 1$: $\Delta = -y$. Thus Tricomi's equation is **elliptic** for $y > 0$, **parabolic** along $y = 0$, and **hyperbolic** for $y < 0$ (modeling transonic gas flow across the sonic speed barrier).`,
          },
          {
            id: 'prob-14-1-2',
            number: '14.2',
            title: String.raw`Domain of Dependence for a Box-Car Velocity Impulse`,
            difficulty: 'Standard',
            promptTex: String.raw`A string governed by $u_{tt} = 9u_{xx}$ starts from rest position $f(x) = 0$ with a unit velocity kick $u_t(x, 0) = g(x) = 1$ for $|x| \le 1$ and $0$ for $|x| > 1$. Evaluate $u(0, 1)$, $u(1, 1/2)$, and $u(4, 1/2)$ using D'Alembert's formula.`,
            hintTex: String.raw`Here wave speed is $c = 3$, so the integration interval is $[x - 3t, x + 3t]$.`,
            solutionTex: String.raw`With $c = 3$ and $f = 0$, $u(x, t) = \dfrac{1}{6}\int_{x - 3t}^{x + 3t} g(s)\,ds = \dfrac{1}{6}\operatorname{length}\bigl([x - 3t, x + 3t] \cap [-1, 1]\bigr)$:
- At $(0, 1)$: interval is $[-3, 3]$, overlapping all of $[-1, 1]$ (length $2$), so $u(0, 1) = \dfrac{2}{6} = \dfrac{1}{3}$.
- At $(1, 1/2)$: interval is $[-0.5, 2.5]$, overlapping $[-0.5, 1]$ (length $1.5$), so $u(1, 1/2) = \dfrac{1.5}{6} = \dfrac{1}{4}$.
- At $(4, 1/2)$: interval is $[2.5, 5.5]$, disjoint from $[-1, 1]$, so $u(4, 1/2) = 0$ (outside the forward characteristic cone!).`,
          },
          {
            id: 'prob-14-1-3',
            number: '14.3',
            title: String.raw`Energy Conservation for the 1D Wave Equation`,
            difficulty: 'Standard',
            promptTex: String.raw`For a localized smooth solution of $u_{tt} = c^2 u_{xx}$ on $\mathbb{R}$ ($u, u_t, u_x \to 0$ as $|x| \to \infty$), define total mechanical energy $E(t) = \dfrac{1}{2}\int_{-\infty}^\infty (u_t^2 + c^2 u_x^2)\,dx$. Prove $\dfrac{dE}{dt} = 0$ by differentiating under the integral sign.`,
            hintTex: String.raw`Integrate $u_x u_{xt}$ by parts to convert $u_{xt}$ into $u_{xx}$.`,
            solutionTex: String.raw`Differentiating under the integral sign:
$$\dfrac{dE}{dt} = \int_{-\infty}^{\infty} \bigl(u_t u_{tt} + c^2 u_x u_{xt}\bigr)\,dx.$$
Integrating the second term by parts in $x$ (boundary terms vanish as $|x| \to \infty$):
$$\int_{-\infty}^{\infty} c^2 u_x u_{xt}\,dx = \Bigl[c^2 u_x u_t\Bigr]_{-\infty}^{\infty} - \int_{-\infty}^{\infty} c^2 u_{xx} u_t\,dx = -\int_{-\infty}^{\infty} c^2 u_{xx} u_t\,dx.$$
Combining terms gives $\dfrac{dE}{dt} = \int_{-\infty}^{\infty} u_t\bigl(u_{tt} - c^2 u_{xx}\bigr)\,dx = 0$.`,
          },
          {
            id: 'prob-14-1-4',
            number: '14.4',
            title: String.raw`Deriving D'Alembert's Formula from Characteristic Coordinates`,
            difficulty: 'Derivation',
            promptTex: String.raw`Starting from $u(x, t) = F(x - ct) + G(x + ct)$ (general solution of $u_{\xi\eta} = 0$), enforce $u(x, 0) = f(x)$ and $u_t(x, 0) = g(x)$ to derive D'Alembert's formula explicitly.`,
            hintTex: String.raw`Differentiate $F(x) + G(x) = f(x)$ with respect to $x$, combine with $-F'(x) + G'(x) = \dfrac{1}{c}g(x)$, and integrate from an arbitrary basepoint $x_0$.`,
            solutionTex: String.raw`At $t = 0$, $F(x) + G(x) = f(x)$ and $-c F'(x) + c G'(x) = g(x)$. Differentiating the first equation gives $F'(x) + G'(x) = f'(x)$, and dividing the second by $c$ gives $-F'(x) + G'(x) = \dfrac{g(x)}{c}$. Adding and subtracting yields:
$$G'(s) = \dfrac{1}{2}f'(s) + \dfrac{1}{2c}g(s), \qquad F'(s) = \dfrac{1}{2}f'(s) - \dfrac{1}{2c}g(s).$$
Integrating from $0$ to $s$ (with $F(0) + G(0) = f(0)$):
$$F(\xi) = \dfrac{1}{2}f(\xi) - \dfrac{1}{2c}\int_0^\xi g(s)\,ds + C_0, \qquad G(\eta) = \dfrac{1}{2}f(\eta) + \dfrac{1}{2c}\int_0^\eta g(s)\,ds - C_0.$$
Summing $F(x - ct) + G(x + ct)$ merges the two integrals into $\int_{x-ct}^{x+ct} g(s)\,ds$:
$$u(x, t) = \dfrac{1}{2}\bigl[f(x - ct) + f(x + ct)\bigr] + \dfrac{1}{2c}\int_{x - ct}^{x + ct} g(s)\,ds.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Second-Order PDE Discriminant',
            formulaTex: String.raw`\Delta = B^2 - AC \quad \begin{cases} > 0: & \text{Hyperbolic (Wave)} \\ = 0: & \text{Parabolic (Diffusion / TDSE)} \\ < 0: & \text{Elliptic (Laplace / Poisson)} \end{cases}`,
            conditionNote: String.raw`For $A u_{xx} + 2B u_{xy} + C u_{yy} + \cdots = 0$`,
          },
          {
            name: "D'Alembert's Solution ($u_{tt} = c^2 u_{xx}$)",
            formulaTex: String.raw`u(x, t) = \dfrac{1}{2}\bigl[f(x - ct) + f(x + ct)\bigr] + \dfrac{1}{2c}\int_{x - ct}^{x + ct} g(s)\,ds`,
            conditionNote: String.raw`Infinite line with $u(x,0) = f(x)$, $u_t(x,0) = g(x)$`,
          },
          {
            name: String.raw`Half-Line Reflections ($x \ge 0$)`,
            formulaTex: String.raw`u(0, t) = 0 \implies f_{\text{odd}}(-s) = -f(s); \qquad u_x(0, t) = 0 \implies f_{\text{even}}(-s) = +f(s)`,
            conditionNote: String.raw`Fixed end inverts the reflected wave; free end preserves sign`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting the factor of $2$ in $2B u_{xy}$ when computing $\Delta = B^2 - AC$ (for $u_{xx} + 4u_{xy} + 4u_{yy} = 0$, $B = 2$, not $4$!).`,
          String.raw`Applying D'Alembert's formula directly on a finite/semi-infinite interval for $ct > x$ without reflecting initial data across $x = 0$ (odd extension for fixed end, even extension for free end).`,
          String.raw`Confusing characteristic curves $x \mp ct = \text{const}$ (along which wave profiles travel) with spatial boundaries.`,
        ],
      },
      {
        id: '14-2',
        chapterNumber: 14,
        sectionCode: '14.2',
        title: 'Diffusion, Heat Conduction, and Separation of Variables in Cartesian Geometry',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['14-1', '8-1', '8-2', '13-5'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: '1D/2D/3D Particle in a Box',
            context: 'Separating spatial coordinates into Dirichlet standing waves and time-dependent phase evolution.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Reaction-Diffusion Relaxation',
            context: 'Exponential damping of higher spatial Fourier harmonics over characteristic diffusion time L^2/D.',
          },
        ],
        learningObjectives: [
          String.raw`Separate Fick's second law $C_t = D C_{xx}$ and the Schrödinger equation $i\hbar\Psi_t = \hat{H}\Psi$ into spatial Sturm–Liouville ODEs and first-order time ODEs.`,
          String.raw`Handle inhomogeneous Dirichlet boundary conditions $u(0,t)=T_1, u(L,t)=T_2$ by subtracting the linear steady-state solution $u_{\text{ss}}(x)$.`,
          String.raw`Solve the 2D Laplace equation $\nabla^2 u = 0$ on a rectangle $[0,a]\times[0,b]$ using trigonometric modes in one direction and hyperbolic $\sinh/\cosh$ in the other.`,
          String.raw`Prove uniqueness and stability of solutions to the heat/diffusion equation via the $L^2$ energy integral.`,
        ],
        overviewTex: String.raw`Bounded geometries with fixed walls, insulated barriers, or clamped box potentials forbid infinite-line wave propagation and select discrete standing eigenmodes instead. **Separation of variables** turns linear PDEs like the diffusion equation $C_t = D\nabla^2 C$, the heat equation $u_t = \alpha\nabla^2 u$, Laplace's equation $\nabla^2 u = 0$, and the time-dependent Schrödinger equation $i\hbar\Psi_t = \hat{H}\Psi$ into coupled ordinary differential equations linked by separation constants.

Because homogeneous spatial boundary conditions always define a self-adjoint Sturm–Liouville problem (§ 13.5), the resulting spatial eigenfunctions form a complete orthogonal basis on which initial data are projected by Fourier integration.`,
        lectureBlocks: [
          {
            id: '14-2-diffusion-separation',
            heading: 'Separation of Variables for Diffusion and Schrödinger Equations',
            bodyTex: String.raw`Consider 1D diffusion $C_t = D C_{xx}$ on $[0, L]$ with homogeneous absorbing walls $C(0, t) = C(L, t) = 0$. Substituting the product ansatz $C(x, t) = X(x)T(t)$ and dividing by $D X(x)T(t)$ separates variables that depend strictly on $t$ or $x$:
$$\dfrac{T'(t)}{D\,T(t)} = \dfrac{X''(x)}{X(x)} = -\lambda \qquad (\text{constant}).$$
Requiring nontrivial solutions of $X'' + \lambda X = 0$ with $X(0) = X(L) = 0$ selects $\lambda_n = \left(\dfrac{n\pi}{L}\right)^2$ and $X_n(x) = \sin\!\left(\dfrac{n\pi x}{L}\right)$ ($n = 1, 2, \dots$), while $T_n(t) = e^{-D\lambda_n t}$. By linearity and Fourier completeness:
$$C(x, t) = \sum_{n=1}^{\infty} B_n \sin\!\left(\dfrac{n\pi x}{L}\right) e^{-D(n\pi/L)^2 t}, \qquad B_n = \dfrac{2}{L}\int_0^L C(x, 0)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
Notice two physical hallmarks: higher-frequency ripples ($n \ge 2$) decay $n^2$ times faster than the fundamental mode, and changing $D \to \dfrac{i\hbar}{2m}$ turns the decaying exponential $e^{-D\lambda_n t}$ into unitary quantum phase evolution $e^{-iE_n t/\hbar}$ ($E_n = \dfrac{n^2\pi^2\hbar^2}{2mL^2}$) without changing the spatial modes!`,
          },
          {
            id: '14-2-steady-state-bc',
            heading: 'Inhomogeneous Boundaries via Steady-State Subtraction',
            bodyTex: String.raw`Fourier superposition requires **homogeneous** boundary conditions ($u(0,t)=0$ or $u_x(0,t)=0$): a sum of solutions satisfying $u(0,t)=T_1 \neq 0$ would yield $2T_1, 3T_1, \dots$! Whenever boundary values are time-independent constants $u(0, t) = T_1$ and $u(L, t) = T_2$, split the solution into a **steady-state** ($u_t = 0$) profile plus a **homogeneous transient**:
$$u(x, t) = u_{\text{ss}}(x) + v(x, t), \qquad u_{\text{ss}}''(x) = 0 \implies u_{\text{ss}}(x) = T_1 + \dfrac{T_2 - T_1}{L}\,x.$$
Then $v(x, t) = u(x, t) - u_{\text{ss}}(x)$ satisfies $v_t = \alpha v_{xx}$ with **homogeneous** BCs $v(0, t) = v(L, t) = 0$ and shifted initial condition $v(x, 0) = u(x, 0) - u_{\text{ss}}(x)$!

For **insulated (Neumann)** ends $u_x(0, t) = u_x(L, t) = 0$, separation yields $\lambda_0 = 0$ ($X_0 = 1$) alongside cosine modes $X_n(x) = \cos\!\left(\dfrac{n\pi x}{L}\right)$, so $\lim_{t\to\infty} u(x, t) = a_0 = \dfrac{1}{L}\int_0^L u(x, 0)\,dx$ (conservation of total thermal energy or solute mass!).`,
          },
          {
            id: '14-2-laplace-2d',
            heading: '2D Laplace Equation on a Rectangle: Trigonometric + Hyperbolic Modes',
            bodyTex: String.raw`For steady-state potential or concentration $\nabla^2 u = u_{xx} + u_{yy} = 0$ on $[0, a] \times [0, b]$ with $u(0, y) = u(a, y) = 0$:
$$\dfrac{X''(x)}{X(x)} = -\dfrac{Y''(y)}{Y(y)} = -\lambda.$$
Homogeneous Dirichlet walls in $x$ force the negative separation constant $-\lambda_n = -(n\pi/a)^2$ with oscillatory $X_n(x) = \sin\!\left(\dfrac{n\pi x}{a}\right)$, which automatically makes $Y'' - (n\pi/a)^2 Y = 0$ **hyperbolic**:
$$Y_n(y) = A_n\cosh\!\left(\dfrac{n\pi y}{a}\right) + B_n\sinh\!\left(\dfrac{n\pi y}{a}\right) \quad \text{or} \quad \tilde{B}_n\sinh\!\left(\dfrac{n\pi(b-y)}{a}\right).$$
If all four boundaries of $[0, a] \times [0, b]$ are nonzero, split $u = u_1 + u_2 + u_3 + u_4$ into four linear subproblems, each keeping one nonzero side and three zero sides!`,
          },
        ],
        visualId: 'pde-diffusion-cartesian',
        workedExamples: [
          {
            id: 'ex-14-2-1',
            number: 'Example 14.2.1',
            title: String.raw`1D Fick Diffusion with Unequal Reservoir Concentrations $C_1, C_2$`,
            promptTex: String.raw`A membrane slab of thickness $L$ initially contains zero solute ($C(x, 0) = 0$). At $t = 0$, the left face is clamped at $C(0, t) = C_1$ and the right face at $C(L, t) = C_2$. Solve $C_t = D C_{xx}$ for $t > 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Subtract the linear steady state.}
Solving $C_{\text{ss}}''(x) = 0$ with $C_{\text{ss}}(0) = C_1$ and $C_{\text{ss}}(L) = C_2$ gives $C_{\text{ss}}(x) = C_1 + \dfrac{C_2 - C_1}{L}x$. Writing $C(x, t) = C_{\text{ss}}(x) + v(x, t)$ yields $v_t = D v_{xx}$, $v(0, t) = v(L, t) = 0$, and $v(x, 0) = -C_{\text{ss}}(x)$.

\textbf{Step 2: Project $-C_{\text{ss}}(x)$ onto $\sin\!\left(\dfrac{n\pi x}{L}\right)$.}
$$B_n = -\dfrac{2}{L}\int_0^L \left(C_1 + \dfrac{C_2 - C_1}{L}x\right)\sin\!\left(\dfrac{n\pi x}{L}\right)dx.$$
Using $\int_0^L \sin\!\left(\dfrac{n\pi x}{L}\right)dx = \dfrac{L}{n\pi}\bigl[1 - (-1)^n\bigr]$ and integrating $x\sin\!\left(\dfrac{n\pi x}{L}\right)$ by parts to $-\dfrac{L^2}{n\pi}(-1)^n$:
$$B_n = -\dfrac{2}{n\pi}\Bigl[C_1\bigl(1 - (-1)^n\bigr) - (C_2 - C_1)(-1)^n\Bigr] = \dfrac{2}{n\pi}\bigl[(-1)^n C_2 - C_1\bigr].$$

\textbf{Step 3: Assemble the full time-dependent concentration.}
$$C(x, t) = C_1 + \dfrac{C_2 - C_1}{L}\,x + \sum_{n=1}^{\infty} \dfrac{2\bigl[(-1)^n C_2 - C_1\bigr]}{n\pi}\sin\!\left(\dfrac{n\pi x}{L}\right) e^{-D(n\pi/L)^2 t}.$$`,
          },
          {
            id: 'ex-14-2-2',
            number: 'Example 14.2.2',
            title: String.raw`2D Electrostatic Potential Inside a Rectangular Channel`,
            promptTex: String.raw`Solve $\nabla^2 u = u_{xx} + u_{yy} = 0$ on the rectangle $[0, a]\times[0, b]$ with grounded walls $u(0, y) = u(a, y) = u(x, 0) = 0$ and top-wall voltage $u(x, b) = V_0\sin\!\left(\dfrac{\pi x}{a}\right) + \dfrac{V_0}{3}\sin\!\left(\dfrac{3\pi x}{a}\right)$.`,
            solutionTex: String.raw`\textbf{Step 1: Enforce the three homogeneous sides.}
Since $u(0, y) = u(a, y) = 0$, separated modes take the form $X_n(x) = \sin\!\left(\dfrac{n\pi x}{a}\right)$. Enforcing $Y_n(0) = 0$ discards $\cosh\!\left(\dfrac{n\pi y}{a}\right)$, leaving:
$$u(x, y) = \sum_{n=1}^{\infty} B_n \sin\!\left(\dfrac{n\pi x}{a}\right)\sinh\!\left(\dfrac{n\pi y}{a}\right).$$

\textbf{Step 2: Match the top-wall potential $y = b$.}
At $y = b$, only $n = 1$ and $n = 3$ appear in the boundary data, so by orthogonality $B_1\sinh\!\left(\dfrac{\pi b}{a}\right) = V_0$ and $B_3\sinh\!\left(\dfrac{3\pi b}{a}\right) = \dfrac{V_0}{3}$ (all other $B_n = 0$):
$$u(x, y) = V_0\,\dfrac{\sinh(\pi y/a)}{\sinh(\pi b/a)}\sin\!\left(\dfrac{\pi x}{a}\right) + \dfrac{V_0}{3}\,\dfrac{\sinh(3\pi y/a)}{\sinh(3\pi b/a)}\sin\!\left(\dfrac{3\pi x}{a}\right).$$`,
          },
          {
            id: 'ex-14-2-3',
            number: 'Example 14.2.3',
            title: String.raw`Quantum Wavepacket Oscillation in a 1D Box via TDSE Separation`,
            promptTex: String.raw`A particle of mass $m$ in a 1D box $[0, L]$ starts at $t = 0$ in the equal superposition $\Psi(x, 0) = \dfrac{1}{\sqrt{2}}\bigl[\psi_1(x) + \psi_2(x)\bigr]$, where $\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right)$ and $E_n = \dfrac{n^2\pi^2\hbar^2}{2mL^2}$. Find $\Psi(x, t)$, compute $|\Psi(x, t)|^2$, and determine the oscillation frequency of the probability density.`,
            solutionTex: String.raw`\textbf{Step 1: Evolve each separated eigenstate in time.}
Separating $i\hbar\Psi_t = -\dfrac{\hbar^2}{2m}\Psi_{xx}$ gives $T_n(t) = e^{-iE_n t/\hbar}$:
$$\Psi(x, t) = \dfrac{1}{\sqrt{2}}\psi_1(x)e^{-iE_1 t/\hbar} + \dfrac{1}{\sqrt{2}}\psi_2(x)e^{-iE_2 t/\hbar}.$$

\textbf{Step 2: Compute the interference probability density $|\Psi(x, t)|^2$.}
Define the Bohr transition frequency $\omega_{21} = \dfrac{E_2 - E_1}{\hbar} = \dfrac{3\pi^2\hbar}{2mL^2}$:
$$|\Psi(x, t)|^2 = \dfrac{1}{2}\psi_1(x)^2 + \dfrac{1}{2}\psi_2(x)^2 + \psi_1(x)\psi_2(x)\cos(\omega_{21} t).$$
Because $\psi_1(x)\psi_2(x)$ is odd about $x = L/2$, the probability density sloshes left and right across the well at the dipole oscillation frequency $\omega_{21} = \dfrac{3\pi^2\hbar}{2mL^2}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-14-2-1',
            number: '14.5',
            title: String.raw`Insulated Rod Heat Conduction with Neumann Boundaries`,
            difficulty: 'Foundational',
            promptTex: String.raw`Solve the heat equation $u_t = \alpha u_{xx}$ on $[0, L]$ with insulated ends $u_x(0, t) = u_x(L, t) = 0$ and initial temperature $u(x, 0) = T_0 + \Delta T\cos\!\left(\dfrac{\pi x}{L}\right) - \dfrac{\Delta T}{2}\cos\!\left(\dfrac{2\pi x}{L}\right)$. State $\lim_{t\to\infty} u(x, t)$.`,
            hintTex: String.raw`Cosine modes $\cos\!\left(\dfrac{n\pi x}{L}\right)$ satisfy $X'(0) = X'(L) = 0$, including the constant mode $n = 0$ ($\lambda_0 = 0$).`,
            solutionTex: String.raw`Separating $u(x, t) = X(x)T(t)$ with $X'(0) = X'(L) = 0$ yields $X_n(x) = \cos\!\left(\dfrac{n\pi x}{L}\right)$ and $T_n(t) = e^{-\alpha(n\pi/L)^2 t}$ for $n = 0, 1, 2, \dots$. Matching the initial condition directly gives:
$$u(x, t) = T_0 + \Delta T\cos\!\left(\dfrac{\pi x}{L}\right)e^{-\alpha(\pi/L)^2 t} - \dfrac{\Delta T}{2}\cos\!\left(\dfrac{2\pi x}{L}\right)e^{-4\alpha(\pi/L)^2 t}.$$
As $t \to \infty$, all $n \ge 1$ modes decay to $0$, leaving the uniform spatial average $\lim_{t\to\infty} u(x, t) = T_0$.`,
          },
          {
            id: 'prob-14-2-2',
            number: '14.6',
            title: String.raw`2D Rectangular Membrane Vibrations and Square Symmetry Degeneracy`,
            difficulty: 'Standard',
            promptTex: String.raw`Separate the 2D wave equation $u_{tt} = c^2(u_{xx} + u_{yy})$ on $[0, a]\times[0, b]$ with clamped edges $u|_{\partial\Omega} = 0$ to find the normal-mode frequencies $\omega_{mn}$. When $a = b$ (square membrane), list the two degenerate modes sharing the second-lowest frequency and sketch their nodal lines.`,
            hintTex: String.raw`Use $u(x,y,t) = X(x)Y(y)T(t)$ with $\dfrac{X''}{X} + \dfrac{Y''}{Y} = -\dfrac{\omega^2}{c^2}$.`,
            solutionTex: String.raw`Setting $u(x,y,t) = \sin\!\left(\dfrac{m\pi x}{a}\right)\sin\!\left(\dfrac{n\pi y}{b}\right)\cos(\omega_{mn} t + \phi_{mn})$ satisfies all four clamped boundaries and gives:
$$\omega_{mn} = c\pi\sqrt{\dfrac{m^2}{a^2} + \dfrac{n^2}{b^2}} \qquad (m, n \in \mathbb{Z}_{>0}).$$
When $a = b = L$, $\omega_{mn} = \dfrac{c\pi}{L}\sqrt{m^2 + n^2}$. Above the non-degenerate ground mode $(1, 1)$ ($\sqrt{2}$), the second frequency $\omega = \dfrac{c\pi\sqrt{5}}{L}$ is doubly degenerate between $(m,n) = (1, 2)$ (horizontal nodal line $y = L/2$) and $(2, 1)$ (vertical nodal line $x = L/2$).`,
          },
          {
            id: 'prob-14-2-3',
            number: '14.7',
            title: String.raw`Symmetric 2D Laplace Plate with Two Opposite Nonzero Sides`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve $\nabla^2 u = 0$ on $[0, L]\times[0, L]$ with $u(0, y) = u(L, y) = 0$ and symmetric top/bottom potentials $u(x, 0) = u(x, L) = V_0$. (Hint: shift $y$ or combine $\sinh$ and $\cosh$ symmetrically around $y = L/2$!)`,
            hintTex: String.raw`Use $\cosh\!\left[\dfrac{n\pi}{L}\!\left(y - \dfrac{L}{2}\right)\right]$ to satisfy the symmetry $u(x, y) = u(x, L - y)$ automatically!`,
            solutionTex: String.raw`Because $u(x, y) = u(x, L - y)$ by symmetry about $y = L/2$, write the $Y_n(y)$ factor using $\cosh$ centered at $y = L/2$:
$$u(x, y) = \sum_{n=1}^{\infty} A_n \sin\!\left(\dfrac{n\pi x}{L}\right)\dfrac{\cosh\!\left[\dfrac{n\pi}{L}(y - L/2)\right]}{\cosh\!\left(\dfrac{n\pi}{2}\right)}.$$
At $y = 0$ and $y = L$, the hyperbolic ratio equals $1$, so $A_n$ are the Fourier sine coefficients of $V_0$ on $[0, L]$: $A_n = \dfrac{4V_0}{n\pi}$ for odd $n = 2k + 1$ and $0$ for even $n$. Thus:
$$u(x, y) = \dfrac{4V_0}{\pi}\sum_{k=0}^{\infty} \dfrac{1}{2k+1}\sin\!\left(\dfrac{(2k+1)\pi x}{L}\right)\dfrac{\cosh\!\left[\dfrac{(2k+1)\pi}{L}(y - L/2)\right]}{\cosh\!\left(\dfrac{(2k+1)\pi}{2}\right)}.$$`,
          },
          {
            id: 'prob-14-2-4',
            number: '14.8',
            title: String.raw`Uniqueness of the Heat Equation via $L^2$ Energy Dissipation`,
            difficulty: 'Derivation',
            promptTex: String.raw`Suppose $u_1(x, t)$ and $u_2(x, t)$ are both smooth solutions of $u_t = \alpha u_{xx} + Q(x, t)$ ($\alpha > 0$) on $[0, L]\times[0, \infty)$ satisfying identical initial data $u_1(x, 0) = u_2(x, 0)$ and identical boundary conditions (either Dirichlet or Neumann) at $x = 0, L$. Prove $u_1 \equiv u_2$ by analyzing $E(t) = \dfrac{1}{2}\int_0^L [u_1(x,t) - u_2(x,t)]^2\,dx$.`,
            hintTex: String.raw`Let $w = u_1 - u_2$, compute $E'(t) = \alpha\int_0^L w\,w_{xx}\,dx$, and integrate by parts.`,
            solutionTex: String.raw`Set $w(x, t) = u_1(x, t) - u_2(x, t)$. By linearity, $w_t = \alpha w_{xx}$, $w(x, 0) = 0$, and at $x = 0, L$ either $w = 0$ (Dirichlet) or $w_x = 0$ (Neumann). Differentiating $E(t) = \dfrac{1}{2}\int_0^L w^2\,dx$ and integrating by parts:
$$\dfrac{dE}{dt} = \int_0^L w\,w_t\,dx = \alpha\int_0^L w\,w_{xx}\,dx = \alpha\bigl[w\,w_x\bigr]_0^L - \alpha\int_0^L (w_x)^2\,dx = -\alpha\int_0^L (w_x)^2\,dx \le 0.$$
Since $E(0) = 0$, $E(t) \ge 0$, and $E'(t) \le 0$, we must have $E(t) = 0$ for all $t \ge 0$. By continuity of $w^2 \ge 0$, $w(x, t) = 0$ everywhere, proving $u_1 \equiv u_2$.`,
          },
        ],
        formulaSheet: [
          {
            name: '1D Diffusion Fourier Series (Dirichlet)',
            formulaTex: String.raw`C(x, t) = \sum_{n=1}^{\infty} B_n \sin\!\left(\dfrac{n\pi x}{L}\right)e^{-D(n\pi/L)^2 t}, \qquad B_n = \dfrac{2}{L}\int_0^L C(x, 0)\sin\!\left(\dfrac{n\pi x}{L}\right)dx`,
            conditionNote: String.raw`Valid for $C(0,t) = C(L,t) = 0$; subtract linear steady state if $C(0,t)=C_1, C(L,t)=C_2$`,
          },
          {
            name: '1D Heat Equation with Insulated Ends (Neumann)',
            formulaTex: String.raw`u(x, t) = a_0 + \sum_{n=1}^{\infty} a_n \cos\!\left(\dfrac{n\pi x}{L}\right)e^{-\alpha(n\pi/L)^2 t}, \qquad a_0 = \dfrac{1}{L}\int_0^L u(x, 0)\,dx`,
            conditionNote: String.raw`Valid for $u_x(0,t) = u_x(L,t) = 0$; $\lim_{t\to\infty} u = a_0$`,
          },
          {
            name: '2D Rectangular Laplace Basis',
            formulaTex: String.raw`u_n(x, y) = \sin\!\left(\dfrac{n\pi x}{a}\right)\Bigl[A_n\cosh\!\left(\dfrac{n\pi y}{a}\right) + B_n\sinh\!\left(\dfrac{n\pi y}{a}\right)\Bigr]`,
            conditionNote: String.raw`Valid for $\nabla^2 u = 0$ with $u(0,y) = u(a,y) = 0$`,
          },
        ],
        commonMistakes: [
          String.raw`Expanding inhomogeneous boundary data directly in Fourier sine series *without* subtracting the steady state $u_{\text{ss}}(x)$ first: Fourier sine series always vanish at $x = 0, L$, producing Gibbs errors and wrong behavior near the endpoints.`,
          String.raw`Dropping the constant zero-eigenvalue mode $a_0$ ($n = 0$) in Neumann (insulated) boundary problems, which incorrectly forces the final temperature to $0$ instead of the conserved spatial average.`,
          String.raw`Using $\sin\!\left(\dfrac{n\pi y}{b}\right)$ in *both* $x$ and $y$ when solving Laplace's equation $\nabla^2 u = 0$: if $X$ oscillates ($\lambda > 0$), $Y$ *must* be hyperbolic ($\sinh, \cosh$)!`,
        ],
      },
      {
        id: '14-3',
        chapterNumber: 14,
        sectionCode: '14.3',
        title: 'Cylindrical and Spherical PDEs: Laplace, Helmholtz, and Quantum Eigenmodes',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['13-3', '13-4', '14-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: '3D Central-Field Wavefunctions',
            context: 'Separating spherical Schrödinger PDEs into radial R_{nl}(r) and angular Y_l^m(theta, phi).',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Dielectric Cavity & Onsager Solvation',
            context: 'Solving spherical Laplace boundary matching for a polarizable molecule inside a uniform field.',
          },
        ],
        learningObjectives: [
          String.raw`Solve Laplace's equation $\nabla^2 u = 0$ inside and outside a 2D circular disk using polar harmonics $r^{\pm m}e^{im\phi}$ and Poisson's integral formula.`,
          String.raw`Solve cylindrical diffusion and Helmholtz vibration PDEs in terms of Bessel eigenmodes $J_m(\alpha_{mn} r/R)e^{im\phi}$.`,
          String.raw`Solve 3D spherical Laplace boundary-value problems using $r^\ell$ (interior) and $r^{-(\ell+1)}$ (exterior) paired with $P_\ell(\cos\theta)$ or $Y_\ell^m(\theta,\phi)$.`,
          String.raw`Connect spherical Helmholtz separation to spherical Bessel states $j_\ell(kr)$ in 3D quantum confinement.`,
        ],
        overviewTex: String.raw`Cartesian boxes fail to describe circular membranes, cylindrical catalytic pellets, solvation cavities, and atoms. Separating PDEs in **polar/cylindrical** $(r, \phi, z)$ and **spherical** $(r, \theta, \phi)$ coordinates brings together the full special-function toolkit from Chapter 13: single-valuedness in the azimuth $\phi$ quantizes integer angular modes $e^{im\phi}$, while regularity at $r = 0$ or boundedness as $r \to \infty$ selects radial powers $r^{\pm m}, r^\ell, r^{-(\ell+1)}$, Bessel functions $J_m(kr)$, or spherical Bessel functions $j_\ell(kr)$.

In physical chemistry, spherical Laplace matching directly yields the **Onsager reaction-field model** of dielectric solvation, while spherical Helmholtz and Coulomb separation yields atomic orbitals and 3D quantum-dot confinement.`,
        lectureBlocks: [
          {
            id: '14-3-polar-disk',
            heading: '2D Polar Laplace Equation on a Disk and Exterior Domains',
            bodyTex: String.raw`In polar coordinates $(r, \phi)$, Laplace's equation reads:
$$\nabla^2 u = \dfrac{\partial^2 u}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial u}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 u}{\partial\phi^2} = 0.$$
Separating $u(r, \phi) = R(r)\Phi(\phi)$ with $2\pi$-periodicity $\Phi(\phi + 2\pi) = \Phi(\phi)$ forces $\Phi'' + m^2\Phi = 0$ for integers $m \in \mathbb{Z}_{\ge 0}$, leaving a radial **Cauchy–Euler equation** $r^2 R'' + r R' - m^2 R = 0$.
- For $m = 0$: $R_0(r) = A_0 + B_0\ln r$.
- For $m \ge 1$: $R_m(r) = A_m r^m + B_m r^{-m}$.

On an **interior disk** ($r < R$), regularity at the origin $r = 0$ discards $\ln r$ and $r^{-m}$ ($B_m = 0$); on an **exterior domain** ($r > R$), boundedness as $r \to \infty$ discards $\ln r$ and $r^{+m}$ ($A_m = 0$). Matching boundary data $u(R, \phi) = f(\phi)$ yields a radial-damped Fourier series:
$$u_{\text{int}}(r, \phi) = \dfrac{a_0}{2} + \sum_{m=1}^{\infty} \left(\dfrac{r}{R}\right)^m \bigl(a_m\cos m\phi + b_m\sin m\phi\bigr).$$`,
          },
          {
            id: '14-3-cylindrical-bessel',
            heading: 'Cylindrical Diffusion and Helmholtz Modes via Bessel Functions',
            bodyTex: String.raw`When the PDE retains a nonzero spatial eigenvalue (such as cylindrical diffusion $C_t = D\nabla^2 C$ or vibrating drumhead $u_{tt} = c^2\nabla^2 u$), separating $u(r, \phi, t) = R(r)\Phi(\phi)T(t)$ with spatial separation constant $-k^2$ yields:
$$\Phi(\phi) \in \{\cos m\phi, \sin m\phi\}, \qquad r^2 R'' + r R' + (k^2 r^2 - m^2)R = 0.$$
Requiring boundedness at $r = 0$ eliminates the Neumann function $Y_m(kr)$, leaving $R(r) = J_m(k r)$. A grounded or clamped boundary $u(R, \phi, t) = 0$ quantizes $k_{mn} = \dfrac{\alpha_{mn}}{R}$, where $\alpha_{mn}$ is the $n$-th positive root of $J_m(x) = 0$, and initial data expand via the Bessel weight $r\,dr$ (§ 13.4).`,
          },
          {
            id: '14-3-spherical-laplace',
            heading: '3D Spherical Laplace and Helmholtz Separation',
            bodyTex: String.raw`In spherical coordinates $(r, \theta, \phi)$, separating $\nabla^2 V = 0$ as $V = R(r)Y_\ell^m(\theta, \phi)$ turns the angular part into $\hat{L}^2 Y_\ell^m = \hbar^2 \ell(\ell+1)Y_\ell^m$ (§ 13.3) and leaves the 3D radial Cauchy–Euler ODE:
$$r^2 R'' + 2r R' - \ell(\ell + 1)R = 0 \implies R_\ell(r) = A_\ell r^\ell + B_\ell r^{-(\ell+1)}.$$
Notice that inside a charge-free sphere ($r < a$) $B_\ell = 0$, outside a localized source ($r > a$) $A_\ell = 0$, and inside a hollow shell ($a < r < b$) **both** $r^\ell$ and $r^{-(\ell+1)}$ are retained!

For the **3D Helmholtz equation** $(\nabla^2 + k^2)\Psi = 0$ (such as a particle in a spherical quantum dot), the radial ODE $r^2 R'' + 2r R' + \bigl[k^2 r^2 - \ell(\ell+1)\bigr]R = 0$ is solved by **spherical Bessel functions** $j_\ell(kr) = \sqrt{\dfrac{\pi}{2kr}}J_{\ell+1/2}(kr)$ (regular at $r = 0$, e.g. $j_0(x) = \dfrac{\sin x}{x}$, $j_1(x) = \dfrac{\sin x}{x^2} - \dfrac{\cos x}{x}$).`,
          },
        ],
        visualId: 'pde-cylindrical-spherical',
        workedExamples: [
          {
            id: 'ex-14-3-1',
            number: 'Example 14.3.1',
            title: String.raw`Interior Disk Harmonic Solution for $u(R, \phi) = \cos^2\phi$`,
            promptTex: String.raw`Solve $\nabla^2 u = 0$ inside the circular disk $r < R$ subject to the boundary temperature $u(R, \phi) = \cos^2\phi$, and find the temperature at the center $r = 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Convert boundary data into pure angular harmonics.}
Using the double-angle identity $\cos^2\phi = \dfrac{1}{2} + \dfrac{1}{2}\cos(2\phi)$, we read off $a_0 = 1$ ($a_0/2 = 1/2$), $a_2 = \dfrac{1}{2}$, and all other Fourier coefficients zero.

\textbf{Step 2: Attach the regular interior radial powers $(r/R)^m$.}
$$u(r, \phi) = \dfrac{1}{2} + \dfrac{1}{2}\left(\dfrac{r}{R}\right)^2\cos(2\phi).$$
At the center $r = 0$, $u(0, \phi) = \dfrac{1}{2} = \dfrac{1}{2\pi}\int_0^{2\pi} \cos^2\phi\,d\phi$, illustrating Gauss's **mean value property** of harmonic functions!`,
          },
          {
            id: 'ex-14-3-2',
            number: 'Example 14.3.2',
            title: String.raw`Dielectric Sphere in a Uniform Electric Field $E_0\hat{z}$`,
            promptTex: String.raw`A neutral linear dielectric sphere of radius $a$ and relative permittivity $\varepsilon_r = \varepsilon/\varepsilon_0$ is placed in a uniform external electric field $\mathbf{E}_0 = E_0\hat{z}$ ($V_{\text{ext}} \to -E_0 r\cos\theta$ as $r \to \infty$). Solve $\nabla^2 V = 0$ inside ($r < a$) and outside ($r > a$) to find the internal electric field and induced dipole moment.`,
            solutionTex: String.raw`\textbf{Step 1: Expand by azimuthal symmetry in $P_\ell(\cos\theta)$.}
Because the asymptotic boundary condition $-E_0 r\cos\theta = -E_0 r P_1(\cos\theta)$ excites only $\ell = 1$, regularity at $r = 0$ and the far-field asymptotics fix the two radial expansions:
$$V_{\text{in}}(r, \theta) = A\,r\cos\theta \quad (r < a), \qquad V_{\text{out}}(r, \theta) = -E_0 r\cos\theta + \dfrac{B}{r^2}\cos\theta \quad (r > a).$$

\textbf{Step 2: Enforce potential and normal-displacement continuity at $r = a$.}
Continuity of $V$ and $\varepsilon\,\partial_r V$ across $r = a$ gives two linear equations:
$$V_{\text{in}}(a) = V_{\text{out}}(a) \implies A a = -E_0 a + \dfrac{B}{a^2}, \qquad \varepsilon_r A = -E_0 - \dfrac{2B}{a^3}.$$
Multiplying the first by $2/a$ ($2A = -2E_0 + 2B/a^3$) and adding to the second eliminates $B$:
$$(\varepsilon_r + 2)A = -3E_0 \implies A = -\dfrac{3}{\varepsilon_r + 2}E_0, \qquad B = a^3(A + E_0) = \dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}a^3 E_0.$$

\textbf{Step 3: Extract physical fields.}
Inside the sphere, $\mathbf{E}_{\text{in}} = -\nabla(A z) = \dfrac{3}{\varepsilon_r + 2}E_0\hat{z}$ is **strictly uniform** (and reduced by dielectric depolarization)! Outside, $V_{\text{out}}$ equals the external field plus a pure dipole with $p = 4\pi\varepsilon_0 a^3 \dfrac{\varepsilon_r - 1}{\varepsilon_r + 2}E_0$.`,
          },
          {
            id: 'ex-14-3-3',
            number: 'Example 14.3.3',
            title: String.raw`Transient Radial Diffusion in a Cylindrical Catalyst Wire`,
            promptTex: String.raw`A long cylindrical rod of radius $R$ starts at uniform solute concentration $C(r, 0) = C_0$. For $t > 0$, the surface is kept at $C(R, t) = 0$. Solve $C_t = D\left(C_{rr} + \dfrac{1}{r}C_r\right)$ using Bessel orthogonality and $\int_0^x u J_0(u)\,du = x J_1(x)$.`,
            solutionTex: String.raw`\textbf{Step 1: Separate axisymmetric radial modes ($m = 0$).}
With no $\phi$ or $z$ dependence, boundedness at $r = 0$ and $C(R, t) = 0$ select $R_n(r) = J_0\!\left(\dfrac{\alpha_{0n} r}{R}\right)$, where $J_0(\alpha_{0n}) = 0$:
$$C(r, t) = \sum_{n=1}^{\infty} A_n\,J_0\!\left(\dfrac{\alpha_{0n} r}{R}\right)e^{-D(\alpha_{0n}/R)^2 t}.$$

\textbf{Step 2: Project $C_0$ using Bessel orthogonality weight $r\,dr$.}
Using $\int_0^R r\bigl[J_0(\alpha_{0n} r/R)\bigr]^2 dr = \dfrac{R^2}{2}\bigl[J_1(\alpha_{0n})\bigr]^2$ and substituting $u = \alpha_{0n} r / R$ in the numerator:
$$A_n = \dfrac{2 C_0}{R^2 [J_1(\alpha_{0n})]^2}\int_0^R r\,J_0\!\left(\dfrac{\alpha_{0n} r}{R}\right)dr = \dfrac{2 C_0}{R^2 [J_1(\alpha_{0n})]^2}\left(\dfrac{R^2}{\alpha_{0n}^2}\alpha_{0n}J_1(\alpha_{0n})\right) = \dfrac{2 C_0}{\alpha_{0n} J_1(\alpha_{0n})}.$$
Thus:
$$C(r, t) = 2 C_0\sum_{n=1}^{\infty} \dfrac{J_0(\alpha_{0n} r / R)}{\alpha_{0n} J_1(\alpha_{0n})}\,e^{-D(\alpha_{0n}/R)^2 t}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-14-3-1',
            number: '14.9',
            title: String.raw`Exterior 2D Harmonic Potential Around a Cylinder`,
            difficulty: 'Foundational',
            promptTex: String.raw`Solve $\nabla^2 u = 0$ in the exterior region $r > R$ if $u(R, \phi) = 3\sin\phi - 2\cos(3\phi)$ and $u(r, \phi)$ remains bounded as $r \to \infty$.`,
            hintTex: String.raw`Discard $r^{+m}$ and $\ln r$, keeping only decaying modes $(R/r)^m$.`,
            solutionTex: String.raw`Boundedness as $r \to \infty$ forces $u(r, \phi) = a_0 + \sum_{m=1}^\infty (R/r)^m (a_m\cos m\phi + b_m\sin m\phi)$. Matching $r = R$ gives $b_1 = 3$, $a_3 = -2$, and all others zero:
$$u(r, \phi) = 3\left(\dfrac{R}{r}\right)\sin\phi - 2\left(\dfrac{R}{r}\right)^3\cos(3\phi).$$`,
          },
          {
            id: 'prob-14-3-2',
            number: '14.10',
            title: String.raw`Potential Inside a Hollow Spherical Shell ($a < r < b$)`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve $\nabla^2 V = 0$ inside the hollow spherical shell $a < r < b$ if the inner wall is grounded ($V(a, \theta) = 0$) and the outer wall has $V(b, \theta) = V_0\cos\theta$.`,
            hintTex: String.raw`Because $r = 0$ and $r = \infty$ are both outside $(a, b)$, keep **both** $r^1$ and $r^{-2}$ in the $\ell = 1$ radial factor!`,
            solutionTex: String.raw`With azimuthal symmetry and $\ell = 1$ boundary data $V_0 P_1(\cos\theta)$:
$$V(r, \theta) = \left(A_1 r + \dfrac{B_1}{r^2}\right)\cos\theta.$$
Enforcing $V(a, \theta) = 0$ gives $B_1 = -a^3 A_1$. Enforcing $V(b, \theta) = V_0\cos\theta$ gives:
$$A_1\left(b - \dfrac{a^3}{b^2}\right) = V_0 \implies A_1 = \dfrac{V_0 b^2}{b^3 - a^3} \implies V(r, \theta) = V_0\,\dfrac{b^2}{b^3 - a^3}\left(r - \dfrac{a^3}{r^2}\right)\cos\theta.$$`,
          },
          {
            id: 'prob-14-3-3',
            number: '14.11',
            title: String.raw`Energy Levels of a 3D Spherical Quantum Well ($s$ and $p$ States)`,
            difficulty: 'Standard',
            promptTex: String.raw`For a particle of mass $m$ confined in a 3D spherical box ($V = 0$ for $r < R$, $V = \infty$ for $r \ge R$), radial states satisfy $j_\ell(k R) = 0$ with $E = \dfrac{\hbar^2 k^2}{2m}$. Using $j_0(x) = \dfrac{\sin x}{x}$ and $j_1(x) = \dfrac{\sin x}{x^2} - \dfrac{\cos x}{x}$, find exact $s$-state ($\ell = 0$) energies and the transcendental condition for $p$-states ($\ell = 1$, smallest root $x_{1,1} \approx 4.4934$).`,
            hintTex: String.raw`Set $j_1(x) = 0$ and divide by $\cos x / x^2$.`,
            solutionTex: String.raw`For $\ell = 0$: $j_0(kR) = \dfrac{\sin(kR)}{kR} = 0 \implies k R = n\pi$ ($n = 1, 2, \dots$), giving $E_{n0} = \dfrac{n^2 \pi^2 \hbar^2}{2mR^2}$ ($1s$ ground state has $kR = \pi$).

For $\ell = 1$: $\dfrac{\sin(kR)}{(kR)^2} - \dfrac{\cos(kR)}{kR} = 0 \implies \tan(kR) = kR$. Its smallest positive root is $x_{1,1} \approx 4.4934$, giving the threefold degenerate $1p$ state $E_{11} \approx \dfrac{(4.4934)^2\hbar^2}{2mR^2} \approx 2.046\,E_{10}$ (sitting between $1s$ and $2s$!).`,
          },
          {
            id: 'prob-14-3-4',
            number: '14.12',
            title: String.raw`Deriving Poisson's Integral Formula on the 2D Disk`,
            difficulty: 'Derivation',
            promptTex: String.raw`Insert $a_m = \dfrac{1}{\pi}\int_{-\pi}^{\pi} f(\phi')\cos(m\phi')\,d\phi'$ and $b_m = \dfrac{1}{\pi}\int_{-\pi}^{\pi} f(\phi')\sin(m\phi')\,d\phi'$ into the interior disk Fourier series, rewrite $\cos m(\phi - \phi') = \operatorname{Re}\bigl(e^{im(\phi - \phi')}\bigr)$, and sum the complex geometric series to derive Poisson's integral formula:
$$u(r, \phi) = \dfrac{1}{2\pi}\int_{-\pi}^{\pi} \dfrac{R^2 - r^2}{R^2 - 2Rr\cos(\phi - \phi') + r^2}\,f(\phi')\,d\phi'.$$`,
            hintTex: String.raw`With $z = \dfrac{r}{R}e^{i(\phi - \phi')}$ ($|z| < 1$), simplify $\operatorname{Re}\!\left(\dfrac{1}{2} + \sum_{m=1}^\infty z^m\right) = \dfrac{1}{2}\operatorname{Re}\!\left(\dfrac{1 + z}{1 - z}\right)$.`,
            solutionTex: String.raw`Combining $a_m\cos m\phi + b_m\sin m\phi = \dfrac{1}{\pi}\int_{-\pi}^\pi f(\phi')\cos\bigl[m(\phi - \phi')\bigr]\,d\phi'$ and interchanging sum and integral for $r < R$:
$$u(r, \phi) = \dfrac{1}{\pi}\int_{-\pi}^{\pi} f(\phi')\,\operatorname{Re}\!\left[\dfrac{1}{2} + \sum_{m=1}^{\infty} \left(\dfrac{r}{R}e^{i(\phi-\phi')}\right)^m\right]d\phi'.$$
Writing $z = \dfrac{r}{R}e^{i(\phi - \phi')}$ ($|z| < 1$):
$$\dfrac{1}{2} + \dfrac{z}{1 - z} = \dfrac{1 + z}{2(1 - z)} = \dfrac{(1 + z)(1 - z^*)}{2|1 - z|^2} \implies \operatorname{Re}\!\left(\dfrac{1 + z}{2(1 - z)}\right) = \dfrac{1 - |z|^2}{2|1 - z|^2}.$$
Substituting $|z|^2 = r^2/R^2$ and $|1 - z|^2 = 1 - 2\dfrac{r}{R}\cos(\phi - \phi') + \dfrac{r^2}{R^2}$ and multiplying top and bottom by $R^2$ produces Poisson's integral kernel immediately!`,
          },
        ],
        formulaSheet: [
          {
            name: '2D Polar Laplace Harmonics',
            formulaTex: String.raw`u_{\text{int}}(r, \phi) = \dfrac{a_0}{2} + \sum_{m=1}^{\infty} \left(\dfrac{r}{R}\right)^m(a_m\cos m\phi + b_m\sin m\phi)`,
            conditionNote: String.raw`Replace $(r/R)^m$ by $(R/r)^m$ for bounded exterior domains $r > R$`,
          },
          {
            name: '3D Spherical Laplace Harmonics',
            formulaTex: String.raw`V(r, \theta, \phi) = \sum_{\ell=0}^{\infty}\sum_{m=-\ell}^{\ell} \left(A_{\ell m} r^\ell + B_{\ell m} r^{-(\ell+1)}\right)Y_\ell^m(\theta, \phi)`,
            conditionNote: String.raw`Keep $r^\ell$ inside ($r=0$), $r^{-(\ell+1)}$ outside ($r\to\infty$), or both in hollow shells`,
          },
          {
            name: 'Cylindrical & Spherical Bessel Modes',
            formulaTex: String.raw`u_{\text{cyl}} \sim J_m\!\left(\dfrac{\alpha_{mn} r}{R}\right)e^{im\phi}, \qquad \psi_{\text{sph}} \sim j_\ell(k r)Y_\ell^m(\theta, \phi)`,
            conditionNote: String.raw`Regularity at $r = 0$ discards $Y_m$ and $y_\ell$`,
          },
        ],
        commonMistakes: [
          String.raw`Using spherical powers $r^\ell, r^{-(\ell+1)}$ in 2D polar coordinates (where radial solutions are $r^m, r^{-m}$ and $\ln r$!), or vice versa.`,
          String.raw`Dropping $B_\ell r^{-(\ell+1)}$ inside a hollow spherical shell $a < r < b$ (since neither $r = 0$ nor $r = \infty$ lies in the shell, *both* radial branches are required).`,
          String.raw`Forgetting the $r$ factor in the cylindrical Bessel orthogonality integral $\int_0^R r\,J_m(\alpha_{mn} r/R)J_m(\alpha_{mn'} r/R)\,dr = 0$.`,
        ],
      },
      {
        id: '14-4',
        chapterNumber: 14,
        sectionCode: '14.4',
        title: "Integral Transforms and Green's Functions for Unbounded & Driven PDEs",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['8-4', '8-5', '9-4', '12-3', '14-2'],
        chemistryConnections: [
          {
            pageId: 'cyclic-voltammetry',
            label: 'Cottrell Diffusion & Electrochemistry',
            context: 'Laplace transform derivation of erfc concentration profiles and J ~ t^(-1/2) planar electrode current.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Random Walk & Gaussian Green Kernels',
            context: 'Connecting Fickian spatial diffusion kernels to Einstein mean-square displacement <x^2> = 2Dt.',
          },
        ],
        learningObjectives: [
          String.raw`Solve unbounded 1D and 3D diffusion/wave initial-value problems using spatial Fourier transforms to derive Gaussian Green's kernels.`,
          String.raw`Use temporal Laplace transforms to solve semi-infinite ($x > 0$) diffusion with step boundary conditions, deriving Cottrell's $\operatorname{erf}/\operatorname{erfc}$ profile and $t^{-1/2}$ flux.`,
          String.raw`Construct 1D Sturm–Liouville boundary-value Green's functions $G(x, \xi)$ using continuity at $x = \xi$ and the derivative jump $\Delta G'(\xi) = -1/p(\xi)$.`,
          String.raw`Apply the 3D Poisson Green's function $\dfrac{1}{4\pi|\mathbf{r}-\mathbf{r}'|}$ and the Method of Images to grounded planes and conducting spheres.`,
        ],
        overviewTex: String.raw`When a domain extends to infinity or when a PDE contains an inhomogeneous source term (such as a point charge $\rho(\mathbf{r})$, an electrode step potential, or a chemical point injection), discrete standing-wave Fourier series are replaced by continuous **integral transforms** and **Green's functions**.

Taking a spatial Fourier transform turns $C_t = D C_{xx}$ into a first-order ODE in $t$ whose inversion yields the **Gaussian heat kernel** and Einstein's random-walk law $\langle x^2 \rangle = 2Dt$. On half-lines $x > 0$, a temporal **Laplace transform** yields the exact complementary error function profile of planar electrochemistry. Finally, **Green's functions** solve any linear boundary-value problem $\mathcal{L} u = -f$ by superposing the exact response $G(\mathbf{r}, \mathbf{r}')$ to a unit point impulse.`,
        lectureBlocks: [
          {
            id: '14-4-fourier-heat-kernel',
            heading: "Fourier Transform Solution of Unbounded Diffusion & the Heat Kernel",
            bodyTex: String.raw`Consider 1D Fickian diffusion $C_t = D C_{xx}$ on $(-\infty, \infty)$ with initial concentration $C(x, 0) = f(x)$ decaying as $|x| \to \infty$. Taking the spatial Fourier transform $\hat{C}(k, t) = \int_{-\infty}^\infty C(x, t)e^{-ikx}\,dx$ converts $\partial_x^2 \to -k^2$:
$$\dfrac{\partial \hat{C}}{\partial t} = -D k^2 \hat{C}(k, t) \implies \hat{C}(k, t) = \hat{f}(k)\,e^{-D k^2 t}.$$
By the Fourier convolution theorem (§ 8.5), multiplying in $k$-space corresponds to convolving $f(x)$ in real space with the inverse Fourier transform of the Gaussian $e^{-D k^2 t}$:
$$G(x, t) = \dfrac{1}{2\pi}\int_{-\infty}^{\infty} e^{-D k^2 t} e^{ikx}\,dk = \dfrac{1}{\sqrt{4\pi D t}}\exp\!\left(-\dfrac{x^2}{4Dt}\right), \qquad C(x, t) = \int_{-\infty}^{\infty} G(x - x', t)f(x')\,dx'.$$
Thus a Dirac point injection $f(x) = N_0\delta(x)$ spreads immediately across all $x$ with conserved total mass $\int_{-\infty}^\infty G\,dx = 1$ and variance $\langle x^2 \rangle = 2Dt$ (in $d$ dimensions, $G(\mathbf{r}, t) = (4\pi D t)^{-d/2}e^{-r^2/(4Dt)}$ and $\langle r^2 \rangle = 2d D t$).`,
          },
          {
            id: '14-4-laplace-semi-infinite',
            heading: 'Laplace Transform on Half-Lines: Semi-Infinite Diffusion',
            bodyTex: String.raw`For a semi-infinite spatial domain $x > 0$ starting at uniform state $C(x, 0) = C_{\text{bulk}}$ with a time-stepped boundary $C(0, t) = C_{\text{surf}}$ ($t > 0$), apply the **time Laplace transform** $\tilde{C}(x, s) = \int_0^\infty C(x, t)e^{-st}\,dt$:
$$s\tilde{C}(x, s) - C_{\text{bulk}} = D\dfrac{d^2\tilde{C}}{dx^2} \implies \dfrac{d^2\tilde{C}}{dx^2} - \dfrac{s}{D}\tilde{C} = -\dfrac{C_{\text{bulk}}}{D}.$$
Requiring boundedness as $x \to \infty$ discards $e^{+x\sqrt{s/D}}$, leaving $\tilde{C}(x, s) = \dfrac{C_{\text{bulk}}}{s} + A(s)e^{-x\sqrt{s/D}}$. Matching $\tilde{C}(0, s) = \dfrac{C_{\text{surf}}}{s}$ gives $A(s) = \dfrac{C_{\text{surf}} - C_{\text{bulk}}}{s}$, and inverting $\mathcal{L}^{-1}\!\left\{\dfrac{1}{s}e^{-a\sqrt{s}}\right\} = \operatorname{erfc}\!\left(\dfrac{a}{2\sqrt{t}}\right)$ yields:
$$C(x, t) = C_{\text{bulk}} + (C_{\text{surf}} - C_{\text{bulk}})\operatorname{erfc}\!\left(\dfrac{x}{2\sqrt{Dt}}\right).$$`,
          },
          {
            id: '14-4-greens-functions',
            heading: "Green's Functions for BVPs, Poisson's Equation, and Method of Images",
            bodyTex: String.raw`For a self-adjoint 1D Sturm–Liouville operator $\mathcal{L}[y] = (p y')' + q y = -f(x)$ on $[a, b]$ with homogeneous boundary conditions, the **Green's function** $G(x, \xi)$ solves $-\mathcal{L}_x G(x, \xi) = \delta(x - \xi)$, giving the exact integral solution $y(x) = \int_a^b G(x, \xi)f(\xi)\,d\xi$.

\begin{theorem}[1D Green's Function Jump Formula]
Let $y_1(x)$ satisfy the homogeneous ODE and left BC at $x = a$, and $y_2(x)$ satisfy the homogeneous ODE and right BC at $x = b$. Requiring continuity $G(\xi^+, \xi) = G(\xi^-, \xi)$ and integrating $-\bigl(p G_x\bigr)_x - q G = \delta(x - \xi)$ across $(\xi - \epsilon, \xi + \epsilon)$ gives the **derivative jump condition**:
$$\left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^+} - \left.\dfrac{\partial G}{\partial x}\right|_{x=\xi^-} = -\dfrac{1}{p(\xi)}, \qquad G(x, \xi) = \dfrac{y_1(x_<)\,y_2(x_>)}{-p(\xi)\,W(y_1, y_2)(\xi)},$$
where $x_< = \min(x, \xi)$, $x_> = \max(x, \xi)$, and $W = y_1 y_2' - y_2 y_1'$ is the Wronskian.
\end{theorem}

In 3D, the free-space Poisson equation $-\nabla^2 G(\mathbf{r}, \mathbf{r}') = \delta^{(3)}(\mathbf{r} - \mathbf{r}')$ has fundamental solution $G_0(\mathbf{r}, \mathbf{r}') = \dfrac{1}{4\pi|\mathbf{r} - \mathbf{r}'|}$. When a boundary is grounded ($V = 0$), the **Method of Images** adds auxiliary **image charges** placed *outside* the physical domain so that $G = G_0 + G_{\text{image}}$ still satisfies $-\nabla^2 G = \delta^{(3)}(\mathbf{r} - \mathbf{r}')$ inside the domain while vanishing on the boundary.`,
          },
        ],
        visualId: 'pde-greens-transforms',
        workedExamples: [
          {
            id: 'ex-14-4-1',
            number: 'Example 14.4.1',
            title: String.raw`Deriving the 1D Gaussian Diffusion Kernel via Fourier Transform`,
            promptTex: String.raw`Solve $C_t = D C_{xx}$ on $(-\infty, \infty)$ with initial condition $C(x, 0) = N_0\delta(x)$ via spatial Fourier transform, and compute the mean-square displacement $\langle x^2(t) \rangle = \dfrac{1}{N_0}\int_{-\infty}^\infty x^2 C(x, t)\,dx$.`,
            solutionTex: String.raw`\textbf{Step 1: Transform to Fourier space and evolve in $t$.}
Since $\mathcal{F}\{N_0\delta(x)\} = \int_{-\infty}^\infty N_0\delta(x)e^{-ikx}\,dx = N_0$:
$$\dfrac{d\hat{C}}{dt} = -D k^2 \hat{C}(k, t), \quad \hat{C}(k, 0) = N_0 \implies \hat{C}(k, t) = N_0 e^{-D k^2 t}.$$

\textbf{Step 2: Invert the Gaussian Fourier transform.}
Completing the square inside $-D t k^2 + i x k = -Dt\left(k - \dfrac{ix}{2Dt}\right)^2 - \dfrac{x^2}{4Dt}$:
$$C(x, t) = \dfrac{N_0}{2\pi}\int_{-\infty}^{\infty} e^{-D k^2 t + i k x}\,dk = \dfrac{N_0}{2\pi}\sqrt{\dfrac{\pi}{D t}}\,e^{-x^2/(4Dt)} = \dfrac{N_0}{\sqrt{4\pi D t}}\exp\!\left(-\dfrac{x^2}{4Dt}\right).$$

\textbf{Step 3: Compute Einstein's spread $\langle x^2(t) \rangle$.}
Recognizing the normal variance $\sigma^2$ in $\exp\!\left(-\dfrac{x^2}{2\sigma^2}\right)$ gives $2\sigma^2 = 4Dt \implies \langle x^2(t) \rangle = \sigma^2 = 2Dt$, so RMS displacement grows as $\sqrt{2Dt}$.`,
          },
          {
            id: 'ex-14-4-2',
            number: 'Example 14.4.2',
            title: String.raw`Cottrell Planar Electrode Current via Time Laplace Transform`,
            promptTex: String.raw`In chronoamperometry, a semi-infinite solution ($x > 0$) starts at uniform redox concentration $C(x, 0) = C_{\text{bulk}}$. At $t = 0$, the electrode at $x = 0$ steps to diffusion-limited consumption $C(0, t) = 0$. Use the Laplace transform to find $C(x, t)$ and prove Cottrell's flux law $J(0, t) = D\left.\dfrac{\partial C}{\partial x}\right|_{x=0} = C_{\text{bulk}}\sqrt{\dfrac{D}{\pi t}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Solve the transformed ODE in $x > 0$.}
Transforming $C_t = D C_{xx}$ gives $D\tilde{C}_{xx} - s\tilde{C} = -C_{\text{bulk}}$. Adding the particular solution $\dfrac{C_{\text{bulk}}}{s}$ to the bounded homogeneous mode $A(s)e^{-x\sqrt{s/D}}$ and imposing $\tilde{C}(0, s) = 0$:
$$\tilde{C}(x, s) = \dfrac{C_{\text{bulk}}}{s}\left(1 - e^{-x\sqrt{s/D}}\right).$$

\textbf{Step 2: Invert and differentiate at $x = 0$.}
Using $\mathcal{L}^{-1}\{1/s\} = 1$ and $\mathcal{L}^{-1}\{s^{-1}e^{-a\sqrt{s}}\} = \operatorname{erfc}\!\left(\dfrac{a}{2\sqrt{t}}\right)$ ($a = x/\sqrt{D}$):
$$C(x, t) = C_{\text{bulk}}\left[1 - \operatorname{erfc}\!\left(\dfrac{x}{2\sqrt{Dt}}\right)\right] = C_{\text{bulk}}\operatorname{erf}\!\left(\dfrac{x}{2\sqrt{Dt}}\right).$$
Differentiating with $\dfrac{d}{du}\operatorname{erf}(u) = \dfrac{2}{\sqrt{\pi}}e^{-u^2}$ at $x = 0$:
$$J(0, t) = D\left.\dfrac{\partial C}{\partial x}\right|_{x=0} = D C_{\text{bulk}}\dfrac{2}{\sqrt{\pi}}\dfrac{1}{2\sqrt{Dt}} = C_{\text{bulk}}\sqrt{\dfrac{D}{\pi t}}.$$`,
          },
          {
            id: 'ex-14-4-3',
            number: 'Example 14.4.3',
            title: String.raw`Constructing the 1D Dirichlet Green's Function for $-y'' = f(x)$`,
            promptTex: String.raw`Construct the Green's function $G(x, \xi)$ for $-y''(x) = f(x)$ on $[0, L]$ with $y(0) = y(L) = 0$, and use it to solve $-y''(x) = 1$.`,
            solutionTex: String.raw`\textbf{Step 1: Choose homogeneous basis solutions matching each endpoint.}
Solutions of $y'' = 0$ satisfying $y_1(0) = 0$ and $y_2(L) = 0$ are $y_1(x) = x$ and $y_2(x) = L - x$. Here $p(x) = 1$, and their Wronskian is
$$W(y_1, y_2) = x(-1) - (L - x)(1) = -L.$$

\textbf{Step 2: Apply the Green's function jump formula.}
Since $-p(\xi)W(\xi) = -(1)(-L) = +L$:
$$G(x, \xi) = \dfrac{x_<(L - x_>)}{L} = \begin{cases} \dfrac{x(L - \xi)}{L}, & 0 \le x \le \xi, \\[6pt] \dfrac{\xi(L - x)}{L}, & \xi \le x \le L. \end{cases}$$
Check jump at $x = \xi$: $G_x(\xi^+, \xi) - G_x(\xi^-, \xi) = -\dfrac{\xi}{L} - \dfrac{L - \xi}{L} = -1$.

\textbf{Step 3: Solve $-y'' = 1$ by integrating against $f(\xi) = 1$.}
$$y(x) = \int_0^x \dfrac{\xi(L - x)}{L}\,d\xi + \int_x^L \dfrac{x(L - \xi)}{L}\,d\xi = \dfrac{L - x}{L}\dfrac{x^2}{2} + \dfrac{x}{L}\dfrac{(L - x)^2}{2} = \dfrac{1}{2}x(L - x).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-14-4-1',
            number: '14.13',
            title: String.raw`Verifying the 3D Isotropic Heat Kernel`,
            difficulty: 'Foundational',
            promptTex: String.raw`Verify directly by differentiation that $G(\mathbf{r}, t) = (4\pi D t)^{-3/2} e^{-r^2/(4Dt)}$ ($r^2 = x^2 + y^2 + z^2$, $t > 0$) satisfies $\dfrac{\partial G}{\partial t} = D\nabla^2 G$ and $\int_{\mathbb{R}^3} G(\mathbf{r}, t)\,d^3r = 1$.`,
            hintTex: String.raw`Factor $G(\mathbf{r}, t)$ into a product of three 1D Gaussian kernels $G_{1\text{D}}(x, t)G_{1\text{D}}(y, t)G_{1\text{D}}(z, t)$!`,
            solutionTex: String.raw`Writing $G(\mathbf{r}, t) = g(x, t)g(y, t)g(z, t)$ with $g(u, t) = (4\pi D t)^{-1/2}e^{-u^2/(4Dt)}$:
$$\int_{\mathbb{R}^3} G\,d^3r = \left(\int_{-\infty}^\infty g(u, t)\,du\right)^3 = 1^3 = 1.$$
By the product rule, since $g_t = D g_{uu}$ for each 1D factor:
$$G_t = g_t(x)g(y)g(z) + g(x)g_t(y)g(z) + g(x)g(y)g_t(z) = D(g_{xx}g(y)g(z) + g(x)g_{yy}g(z) + g(x)g(y)g_{zz}) = D\nabla^2 G.$$`,
          },
          {
            id: 'prob-14-4-2',
            number: '14.14',
            title: String.raw`1D Advection–Diffusion Equation via Fourier Transform`,
            difficulty: 'Standard',
            promptTex: String.raw`Chromatographic band broadening follows the 1D advection–diffusion PDE $C_t + v C_x = D C_{xx}$ on $(-\infty, \infty)$ with $C(x, 0) = N_0\delta(x)$ (constant flow velocity $v$). Solve by spatial Fourier transform and show the Gaussian peak drifts at speed $v$ while broadening as $\sqrt{2Dt}$.`,
            hintTex: String.raw`Transform $\partial_x \to i k$ to get $\hat{C}_t = -(D k^2 + i k v)\hat{C}$, and recognize $e^{-ikvt}$ as a spatial shift $x \mapsto x - vt$!`,
            solutionTex: String.raw`Taking the spatial Fourier transform turns $C_t + v C_x = D C_{xx}$ into:
$$\dfrac{d\hat{C}}{dt} = -(D k^2 + i k v)\hat{C}(k, t) \implies \hat{C}(k, t) = N_0 e^{-D k^2 t} e^{-i k v t}.$$
Multiplying by $e^{-ikvt}$ inside the inverse integral replaces $x$ by $x - vt$:
$$C(x, t) = \dfrac{N_0}{2\pi}\int_{-\infty}^{\infty} e^{-D k^2 t} e^{i k (x - vt)}\,dk = \dfrac{N_0}{\sqrt{4\pi D t}}\exp\!\left[-\dfrac{(x - vt)^2}{4Dt}\right].$$
Thus the peak center moves linearly as $x_{\text{max}}(t) = vt$ while its variance grows as $\sigma^2 = 2Dt$.`,
          },
          {
            id: 'prob-14-4-3',
            number: '14.15',
            title: String.raw`Method of Images for a Grounded Plane and a Grounded Sphere`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the 3D Poisson kernel $\dfrac{1}{4\pi\varepsilon_0|\mathbf{r} - \mathbf{r}'|}$: (a) Find the potential $V(x,y,z)$ for $z > 0$ of a point charge $+q$ at $(0, 0, d)$ above an infinite grounded conducting plane $z = 0$. (b) Find the image charge $q'$ and image radius $r'$ for a point charge $+q$ placed at $r = a > R$ outside a grounded conducting sphere of radius $R$ ($V|_{r=R} = 0$).`,
            hintTex: String.raw`For the sphere, solve $\dfrac{q}{|\mathbf{r} - a\hat{z}|} + \dfrac{q'}{|\mathbf{r} - r'\hat{z}|} = 0$ on $|\mathbf{r}| = R$ by squaring the law of cosines $\cos\theta$ coefficients.`,
            solutionTex: String.raw`(a) Place an image charge $-q$ at $(0, 0, -d)$ (outside $z > 0$):
$$V(x, y, z) = \dfrac{q}{4\pi\varepsilon_0}\left[\dfrac{1}{\sqrt{x^2 + y^2 + (z - d)^2}} - \dfrac{1}{\sqrt{x^2 + y^2 + (z + d)^2}}\right] \qquad (z \ge 0),$$
which vanishes identically on $z = 0$.

(b) Place $q'$ inside the sphere at $(0, 0, r')$ ($0 < r' < R$). On $|\mathbf{r}| = R$:
$$\dfrac{q}{\sqrt{R^2 + a^2 - 2Ra\cos\theta}} + \dfrac{q'}{\sqrt{R^2 + (r')^2 - 2R r'\cos\theta}} = 0 \quad \forall\theta.$$
Factoring $a$ from the first denominator and $R$ from the second requires $\dfrac{q}{a} = -\dfrac{q'}{R}$ and matching the $\cos\theta$ ratio $\dfrac{R}{a} = \dfrac{r'}{R}$, giving:
$$q' = -\dfrac{R}{a}q, \qquad r' = \dfrac{R^2}{a}.$$`,
          },
          {
            id: 'prob-14-4-4',
            number: '14.16',
            title: String.raw`Deriving the Sturm–Liouville Green's Function & Abel's Symmetry`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $y_1(x), y_2(x)$ be homogeneous solutions of $(p y')' + q y = 0$ on $[a, b]$ satisfying the left BC at $a$ and right BC at $b$ respectively. (a) Prove Abel's identity: $p(x)\,W(y_1, y_2)(x) = C_0$ (a constant independent of $x$). (b) Use continuity at $x = \xi$ and the jump condition obtained by integrating $-(p G_x)_x - q G = \delta(x - \xi)$ over $[\xi - \epsilon, \xi + \epsilon]$ to prove $G(x, \xi) = \dfrac{y_1(x_<)y_2(x_>)}{-C_0} = G(\xi, x)$.`,
            hintTex: String.raw`Differentiate $p(y_1 y_2' - y_2 y_1') = y_1(p y_2') - y_2(p y_1')$ directly with respect to $x$.`,
            solutionTex: String.raw`(a) Differentiating $p W = y_1(p y_2') - y_2(p y_1')$:
$$\dfrac{d}{dx}\bigl[p W\bigr] = y_1' p y_2' + y_1(p y_2')' - y_2' p y_1' - y_2(p y_1')' = y_1(-q y_2) - y_2(-q y_1) = 0,$$
so $p(x)W(y_1, y_2)(x) = C_0$ is constant!

(b) Because $G(x, \xi)$ solves the homogeneous ODE for $x \neq \xi$ and satisfies both BCs, set $G(x, \xi) = A(\xi)y_1(x)$ for $x \le \xi$ and $B(\xi)y_2(x)$ for $x \ge \xi$. Continuity at $x = \xi$ gives $A y_1(\xi) = B y_2(\xi)$, so $A(\xi) = c(\xi)y_2(\xi)$ and $B(\xi) = c(\xi)y_1(\xi)$. Integrating $-(p G_x)_x - q G = \delta(x - \xi)$ across $(\xi - \epsilon, \xi + \epsilon)$ (where $\int q G\,dx \to 0$) yields $-p(\xi)\bigl[G_x(\xi^+, \xi) - G_x(\xi^-, \xi)\bigr] = 1$:
$$-p(\xi)\,c(\xi)\bigl[y_1(\xi)y_2'(\xi) - y_2(\xi)y_1'(\xi)\bigr] = 1 \implies c(\xi) = \dfrac{1}{-p(\xi)W(\xi)} = \dfrac{1}{-C_0}.$$
Hence $G(x, \xi) = -\dfrac{1}{C_0}y_1(x_<)y_2(x_>)$, manifestly symmetric in $(x, \xi)$!`,
          },
        ],
        formulaSheet: [
          {
            name: '$d$-Dimensional Gaussian Diffusion Kernel',
            formulaTex: String.raw`G(\mathbf{r}, t) = \dfrac{1}{(4\pi D t)^{d/2}}\exp\!\left(-\dfrac{|\mathbf{r}|^2}{4Dt}\right), \qquad \langle |\mathbf{r}|^2 \rangle = 2d D t`,
            conditionNote: String.raw`Solves $C_t = D\nabla^2 C$ on $\mathbb{R}^d$ with initial impulse $\delta^{(d)}(\mathbf{r})$`,
          },
          {
            name: 'Laplace Transform Half-Line Diffusion Pair',
            formulaTex: String.raw`\mathcal{L}^{-1}\!\left\{\dfrac{1}{s}e^{-x\sqrt{s/D}}\right\} = \operatorname{erfc}\!\left(\dfrac{x}{2\sqrt{Dt}}\right), \qquad J_{\text{Cottrell}}(0, t) = C_{\text{bulk}}\sqrt{\dfrac{D}{\pi t}}`,
            conditionNote: String.raw`Semi-infinite $x > 0$ diffusion with step boundary concentration`,
          },
          {
            name: "1D Sturm–Liouville & 3D Poisson Green's Functions",
            formulaTex: String.raw`G_{\text{1D}}(x, \xi) = \dfrac{y_1(x_<)y_2(x_>)}{-p(\xi)W(y_1, y_2)(\xi)}, \qquad G_{\text{3D}}(\mathbf{r}, \mathbf{r}') = \dfrac{1}{4\pi|\mathbf{r} - \mathbf{r}'|}`,
            conditionNote: String.raw`Add image sources outside the domain to enforce grounded $V|_{\partial\Omega} = 0$`,
          },
        ],
        commonMistakes: [
          String.raw`Missing the $2$ in the denominator of $\eta = \dfrac{x}{2\sqrt{Dt}}$ inside $\operatorname{erf}/\operatorname{erfc}$ diffusion solutions (which breaks the scaling $C_t = D C_{xx}$ by a factor of $4$).`,
          String.raw`Reversing the derivative jump sign in 1D Green's functions: for $-\bigl(p G_x\bigr)_x - q G = +\delta(x - \xi)$, $G_x(\xi^+, \xi) - G_x(\xi^-, \xi) = -\dfrac{1}{p(\xi)}$ (concave-down peak, positive $G$ for $-y'' = \delta$!).`,
          String.raw`Placing an image charge *inside* the physical PDE domain (which adds an unphysical extra $\delta$-source to $-\nabla^2 V = \rho/\varepsilon_0$ rather than preserving the true charge distribution).`,
        ],
      },
    ],
  };

export default chapter;
