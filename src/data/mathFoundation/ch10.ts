import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 10,
    title: 'Calculus of Variations',
    subtitle: 'Functionals, Euler–Lagrange equations, constraints, Lagrangian mechanics, and Rayleigh–Ritz quantum bounds.',
    sections: [
      {
        id: '10-1',
        chapterNumber: 10,
        sectionCode: '10.1',
        title: 'Functionals, First Variation, and the Euler–Lagrange Equation',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-4', '9-2'],
        visualId: 'var-euler-lagrange',
        learningObjectives: [
          String.raw`Distinguish functions of points from functionals of paths $J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx$ and compute the first variation $\delta J$.`,
          String.raw`Derive the Euler–Lagrange equation from $\delta J = 0$ using integration by parts and the Fundamental Lemma of the Calculus of Variations.`,
          String.raw`Use the $y$-absent first integral and the Beltrami identity ($x$-absent first integral) to solve classical variational problems such as the catenoid, brachistochrone, and Fermat optical rays.`,
        ],
        overviewTex: String.raw`In ordinary differential calculus, a function $f(x)$ maps a point $x \in \mathbb{R}$ to a number, and extrema satisfy $f'(x) = 0$. In physics and quantum chemistry, optimal quantities (path length, descent time, surface area, classical action, or quantum energy expectation values) depend on the entire shape of a curve $y(x)$ or wavefunction $\psi(\mathbf{r})$ rather than a single coordinate. A rule $J[y]$ that assigns a scalar to a function $y$ is called a \textbf{functional}.

Setting the first variation $\delta J = 0$ over smooth endpoint-preserving perturbations yields the second-order \textbf{Euler–Lagrange equation}, while two built-in symmetries (cyclic dependent variables and the \textbf{Beltrami identity}) immediately lower classical variational problems such as the catenoid, brachistochrone, and optical ray refraction to first-order differential equations.`,
        lectureBlocks: [
          {
            id: '10-1-first-variation',
            heading: 'Functionals, First Variation, and the Euler–Lagrange Equation',
            bodyTex: String.raw`Consider the standard single-variable functional on a fixed interval $[x_1, x_2]$ with prescribed boundary values $y(x_1) = y_1$ and $y(x_2) = y_2$:
$$J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx.$$
To test whether $y(x)$ makes $J$ stationary, introduce an arbitrary $C^2$ variation function $\eta(x)$ satisfying $\eta(x_1) = \eta(x_2) = 0$, and form the perturbed path $Y(x; \varepsilon) = y(x) + \varepsilon\eta(x)$. Differentiating under the integral sign at $\varepsilon = 0$ gives the \textbf{first variation}:
$$\delta J \equiv \left.\dfrac{d}{d\varepsilon}\int_{x_1}^{x_2} F(x, y + \varepsilon\eta, y' + \varepsilon\eta')\,dx\right|_{\varepsilon = 0} = \int_{x_1}^{x_2} \left(\dfrac{\partial F}{\partial y}\eta + \dfrac{\partial F}{\partial y'}\eta'\right)dx.$$
Assuming $F_{y'}$ is continuously differentiable, integrate the $\eta'$ term by parts:
$$\int_{x_1}^{x_2} \dfrac{\partial F}{\partial y'}\eta'(x)\,dx = \left[\dfrac{\partial F}{\partial y'}\eta(x)\right]_{x_1}^{x_2} - \int_{x_1}^{x_2} \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)\eta(x)\,dx.$$
The boundary bracket vanishes when $\eta(x_1) = \eta(x_2) = 0$. By the \textbf{Fundamental Lemma of the Calculus of Variations} (if a continuous function $g(x)$ satisfies $\int_{x_1}^{x_2} g(x)\eta(x)\,dx = 0$ for every smooth $\eta$ vanishing at the endpoints, then $g(x) \equiv 0$), every smooth extremal must satisfy the \textbf{Euler–Lagrange equation}:
$$\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) = 0.$$`,
          },
          {
            id: '10-1-total-natural-bcs',
            heading: 'Total vs. Partial Derivatives and Natural Boundary Conditions',
            bodyTex: String.raw`A critical algebraic distinction occurs inside $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)$: $F_{y'}(x, y(x), y'(x))$ depends on $x$ explicitly as well as implicitly through $y(x)$ and $y'(x)$, so expanding the total derivative yields
$$\dfrac{\partial F}{\partial y} - \dfrac{\partial^2 F}{\partial x\partial y'} - \dfrac{\partial^2 F}{\partial y\partial y'}y' - \dfrac{\partial^2 F}{\partial (y')^2}y'' = 0.$$
If an endpoint is \textbf{free} rather than clamped, say $y(x_2)$ is unspecified, then $\eta(x_2)$ is arbitrary. Requiring $\delta J = 0$ forces both the interior Euler–Lagrange ODE and the boundary term to vanish separately, yielding the \textbf{natural boundary condition} $\left.\dfrac{\partial F}{\partial y'}\right|_{x = x_2} = 0$.`,
          },
          {
            id: '10-1-cyclic-beltrami',
            heading: 'Cyclic Variables and the Beltrami Identity',
            bodyTex: String.raw`Before expanding second derivatives, always check whether $F$ omits $y$ or $x$:
\begin{itemize}
\item \textbf{Case I ($y$ absent, $F = F(x, y')$):} Since $\partial F / \partial y = 0$, the Euler–Lagrange equation reduces immediately to $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) = 0$, so
$$\dfrac{\partial F}{\partial y'} = C \quad (\text{constant along the extremal}).$$
\item \textbf{Case II ($x$ absent, $F = F(y, y')$):} Compute the total $x$-derivative of $F - y' F_{y'}$:
$$\dfrac{d}{dx}\left(F - y'\dfrac{\partial F}{\partial y'}\right) = \dfrac{\partial F}{\partial x} + y'\left[\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)\right].$$
Along any solution of the Euler–Lagrange equation, the bracket vanishes. When $\partial F/\partial x = 0$, the quantity $F - y' F_{y'}$ is conserved (\textbf{Beltrami identity}):
$$F - y'\dfrac{\partial F}{\partial y'} = C.$$
\end{itemize}
For several dependent functions $y_1(x), \dots, y_n(x)$, varying each independently produces a coupled system $\dfrac{\partial F}{\partial y_k} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y_k'}\right) = 0$ for $k = 1, \dots, n$.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-1-1',
            number: '10.1a',
            title: 'Minimum Surface of Revolution (The Catenoid)',
            promptTex: String.raw`A soap film spans two coaxial circular rings of radius $\cosh(1)$ located at $x = -1$ and $x = 1$, minimizing its surface area $A[y] = 2\pi \int_{-1}^{1} y\sqrt{1 + (y')^2}\,dx$. Find the stationary radial profile $y(x)$.`,
            stepsNote: 'Notice that $x$ does not appear explicitly in the integrand, so apply the Beltrami identity before taking derivatives.',
            solutionTex: String.raw`Drop the constant factor $2\pi$ and work with $F(y, y') = y\sqrt{1 + (y')^2}$. Since $\partial F/\partial x = 0$, the Beltrami identity applies:
$$F - y'\dfrac{\partial F}{\partial y'} = y\sqrt{1 + (y')^2} - \dfrac{y(y')^2}{\sqrt{1 + (y')^2}} = \dfrac{y}{\sqrt{1 + (y')^2}} = a,$$
where $a > 0$ is a constant. Squaring both sides and solving for $y'$ yields
$$(y')^2 = \dfrac{y^2}{a^2} - 1 \implies \dfrac{dy}{dx} = \pm\sqrt{\left(\dfrac{y}{a}\right)^2 - 1}.$$
Separating variables with $y = a\cosh u$ ($dy = a\sinh u\,du$) integrates cleanly:
$$\int \dfrac{dy}{\sqrt{(y/a)^2 - 1}} = \int du \implies u = \dfrac{x - b}{a} \implies y(x) = a\cosh\left(\dfrac{x - b}{a}\right).$$
By symmetry of the boundary values $y(-1) = y(1) = \cosh(1)$, the midpoint shift is $b = 0$, and $a\cosh(1/a) = \cosh(1)$ has the principal root $a = 1$. Hence the minimal soap-film profile is the catenary of revolution $y(x) = \cosh x$.`,
          },
          {
            id: 'ex-10-1-2',
            number: '10.1b',
            title: 'The Brachistochrone Problem (Curve of Fastest Descent)',
            promptTex: String.raw`A bead slides without friction from rest at $(0, 0)$ to $(1, 1)$ under uniform gravity $g$, with $y$ measured downward so speed is $v = \sqrt{2gy}$. Minimize the descent time $T[y] = \dfrac{1}{\sqrt{2g}}\int_0^1 \sqrt{\dfrac{1 + (y')^2}{y}}\,dx$ and show the optimal curve is a cycloid.`,
            stepsNote: String.raw`Use the Beltrami identity on $F(y, y')$ and parametrize the resulting slope equation with a half-angle substitution.`,
            solutionTex: String.raw`Take $F(y, y') = y^{-1/2}(1 + (y')^2)^{1/2}$. Because $x$ is absent, the Beltrami identity gives
$$F - y'\dfrac{\partial F}{\partial y'} = \dfrac{1}{\sqrt{y}\sqrt{1 + (y')^2}} = \text{const} = \dfrac{1}{\sqrt{2R}},$$
for a positive diameter constant $2R$. Rearranging gives $y\left(1 + (y')^2\right) = 2R$, or
$$\dfrac{dx}{dy} = \sqrt{\dfrac{y}{2R - y}}.$$
Introduce the parametric angle $\theta \in [0, 2\pi)$ via $y(\theta) = R(1 - \cos\theta) = 2R\sin^2(\theta/2)$, so $dy = R\sin\theta\,d\theta$. Substituting into the square root:
$$\sqrt{\dfrac{y}{2R - y}} = \sqrt{\dfrac{2R\sin^2(\theta/2)}{2R\cos^2(\theta/2)}} = \tan\!\left(\dfrac{\theta}{2}\right),$$
so
$$dx = \tan\!\left(\dfrac{\theta}{2}\right) R\sin\theta\,d\theta = 2R\sin^2\!\left(\dfrac{\theta}{2}\right) d\theta = R(1 - \cos\theta)\,d\theta.$$
Integrating from $\theta = 0$ at $(0,0)$ yields the inverted cycloid equations:
$$x(\theta) = R(\theta - \sin\theta), \qquad y(\theta) = R(1 - \cos\theta).$$
Matching $(1, 1)$ requires $\dfrac{\theta_1 - \sin\theta_1}{1 - \cos\theta_1} = 1$, whose numerical root is $\theta_1 \approx 2.4120\text{ rad}$ ($138.2^\circ$) with $R = \dfrac{1}{1 - \cos\theta_1} \approx 0.5729$.`,
          },
          {
            id: 'ex-10-1-3',
            number: '10.1c',
            title: 'Fermat Optical Refraction and Free-Endpoint Natural Conditions',
            promptTex: String.raw`(a) A light ray travels in a medium with depth-dependent refractive index $n(y)$, minimizing optical path $T[y] = \dfrac{1}{c}\int n(y)\sqrt{1 + (y')^2}\,dx$. Derive Snell's law $n(y)\sin\theta = \text{const}$, where $\theta$ is the angle to the vertical interface normal. (b) Minimize $J[y] = \int_0^1 \left[\dfrac{1}{2}(y')^2 + y\right]dx$ given $y(0) = 0$ with $y(1)$ completely free.`,
            solutionTex: String.raw`\textbf{(a) Fermat's Principle and Snell's Law:} With $F(y, y') = n(y)\sqrt{1 + (y')^2}$ independent of $x$, the Beltrami identity yields
$$F - y' F_{y'} = n(y)\sqrt{1 + (y')^2} - \dfrac{n(y)(y')^2}{\sqrt{1 + (y')^2}} = \dfrac{n(y)}{\sqrt{1 + (y')^2}} = C.$$
Because the interfaces of constant $n(y)$ are horizontal, their normal vector points along $\hat{\mathbf{j}}$. Along the ray tangent $(1, y')$, the sine of the angle $\theta$ measured from the vertical normal $\hat{\mathbf{j}}$ is $\sin\theta = \dfrac{|(1, y') \times \hat{\mathbf{j}}|}{\|(1, y')\|} = \dfrac{1}{\sqrt{1 + (y')^2}}$. Therefore $n(y)\sin\theta = C$ throughout the medium.

\textbf{(b) Natural Boundary Condition:} Here $F = \dfrac{1}{2}(y')^2 + y$, so Euler–Lagrange gives
$$F_y - \dfrac{d}{dx}F_{y'} = 1 - y'' = 0 \implies y(x) = \dfrac{1}{2}x^2 + c_1 x + c_2.$$
The fixed condition $y(0) = 0$ sets $c_2 = 0$. At the free endpoint $x = 1$, the natural boundary condition requires
$$\left.\dfrac{\partial F}{\partial y'}\right|_{x = 1} = y'(1) = 0 \implies 1 + c_1 = 0 \implies c_1 = -1.$$
The unique minimizing curve is $y(x) = \dfrac{1}{2}x^2 - x$, hitting $y(1) = -\dfrac{1}{2}$ horizontally.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-1-1',
            number: '10.1',
            title: 'Planar Geodesic via Both Symmetries',
            difficulty: 'Foundational',
            promptTex: String.raw`Prove that the shortest smooth plane curve $y(x)$ connecting $(x_1, y_1)$ to $(x_2, y_2)$ with $x_1 < x_2$ is a straight line using $L[y] = \int_{x_1}^{x_2}\sqrt{1 + (y')^2}\,dx$.`,
            hintTex: String.raw`Apply the cyclic $y$-absent rule $\partial F / \partial y' = C$ directly.`,
            solutionTex: String.raw`Since $F(x, y, y') = \sqrt{1 + (y')^2}$ has no explicit $y$ dependence, Euler–Lagrange simplifies to $\dfrac{d}{dx}\left(\dfrac{y'}{\sqrt{1 + (y')^2}}\right) = 0$, so
$$\dfrac{y'}{\sqrt{1 + (y')^2}} = C \implies (y')^2 = \dfrac{C^2}{1 - C^2} = m^2 \quad (|C| < 1).$$
Thus $y'(x) = m$ is constant and $y(x) = mx + b$, the straight line segment passing through $(x_1, y_1)$ and $(x_2, y_2)$.`,
          },
          {
            id: 'prob-10-1-2',
            number: '10.2',
            title: 'Quadratic Extremal on a Quarter-Period',
            difficulty: 'Standard',
            promptTex: String.raw`Find the stationary curve $y(x)$ and stationary value of $J[y] = \int_0^{\pi/2} \left[(y')^2 - y^2\right]dx$ subject to $y(0) = 0$ and $y(\pi/2) = 1$.`,
            hintTex: String.raw`Be careful with signs in $F_y = -2y$ and $\dfrac{d}{dx}F_{y'} = 2y''$.`,
            solutionTex: String.raw`With $F = (y')^2 - y^2$, we have $F_y = -2y$ and $F_{y'} = 2y'$. The Euler–Lagrange equation is
$$-2y - \dfrac{d}{dx}(2y') = 0 \implies y'' + y = 0.$$
Its general solution is $y(x) = A\cos x + B\sin x$. Imposing $y(0) = 0$ yields $A = 0$, and $y(\pi/2) = 1$ gives $B = 1$, so $y_*(x) = \sin x$. Evaluating the functional gives
$$J[\sin x] = \int_0^{\pi/2} (\cos^2 x - \sin^2 x)\,dx = \int_0^{\pi/2} \cos(2x)\,dx = \left[\dfrac{1}{2}\sin(2x)\right]_0^{\pi/2} = 0.$$`,
          },
          {
            id: 'prob-10-1-3',
            number: '10.3',
            title: 'Helical Geodesics on a Circular Cylinder',
            difficulty: 'Standard',
            promptTex: String.raw`Find the shortest paths on the circular cylinder of radius $R$ ($x = R\cos\theta$, $y = R\sin\theta$) by writing arc length in terms of $\theta(z)$: $L[\theta] = \int_{z_1}^{z_2} \sqrt{1 + R^2(\theta')^2}\,dz$.`,
            hintTex: String.raw`Here $\theta$ is the dependent variable and $\theta$ does not appear explicitly in the integrand.`,
            solutionTex: String.raw`Because $F(z, \theta, \theta') = \sqrt{1 + R^2(\theta')^2}$ is independent of $\theta$, Euler–Lagrange reduces to
$$\dfrac{\partial F}{\partial \theta'} = \dfrac{R^2 \theta'}{\sqrt{1 + R^2(\theta')^2}} = C.$$
Solving algebraically for $\theta'$ shows that $\theta'(z) = \alpha$ is constant, so $\theta(z) = \alpha z + \beta$. On the cylinder $(R\cos(\alpha z + \beta), R\sin(\alpha z + \beta), z)$, these curves are circular helices (straight lines when the cylinder is unrolled onto a flat sheet).`,
          },
          {
            id: 'prob-10-1-4',
            number: '10.4',
            title: 'Non-Euclidean Circular Geodesic',
            difficulty: 'Derivation',
            promptTex: String.raw`Find the curve $y(x)$ connecting $(1, \sqrt{3})$ to $(\sqrt{3}, 1)$ that minimizes $J[y] = \int_1^{\sqrt{3}} \dfrac{\sqrt{1 + (y')^2}}{x}\,dx$, and compute the minimal value of $J$.`,
            hintTex: String.raw`Notice $y$ is absent, so integrate $F_{y'} = c$ to get a circle centered on the $y$-axis.`,
            solutionTex: String.raw`Since $F(x, y, y') = \dfrac{\sqrt{1 + (y')^2}}{x}$ omits $y$, the cyclic integral gives
$$\dfrac{y'}{x\sqrt{1 + (y')^2}} = c \implies (y')^2 = \dfrac{c^2 x^2}{1 - c^2 x^2} \implies \dfrac{dy}{dx} = \pm\dfrac{cx}{\sqrt{1 - c^2 x^2}}.$$
Integrating gives $(y - y_0)^2 + x^2 = \dfrac{1}{c^2}$, a circle centered on the $y$-axis. Both endpoints $(1, \sqrt{3})$ and $(\sqrt{3}, 1)$ satisfy $x^2 + y^2 = 4$, giving $y_0 = 0$, radius $1/c = 2$, and $y(x) = \sqrt{4 - x^2}$. On this arc, $\sqrt{1 + (y')^2} = \dfrac{2}{\sqrt{4 - x^2}}$, so
$$J_{\min} = \int_1^{\sqrt{3}} \dfrac{2}{x\sqrt{4 - x^2}}\,dx = \left[\ln\!\left(\dfrac{x}{2 + \sqrt{4 - x^2}}\right)\right]_1^{\sqrt{3}} = \ln\!\left(\dfrac{2 + \sqrt{3}}{\sqrt{3}}\right) \approx 0.7677.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Euler–Lagrange Equation',
            formulaTex: String.raw`\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) = 0`,
            conditionNote: String.raw`Necessary condition for $J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx$; with free endpoint $y(x_2)$, also enforce $F_{y'}(x_2) = 0$`,
          },
          {
            name: 'Cyclic Dependent Variable Integral',
            formulaTex: String.raw`\dfrac{\partial F}{\partial y'} = C \quad (\text{when } \partial F/\partial y = 0)`,
            conditionNote: String.raw`Valid whenever $y$ does not appear explicitly in $F(x, y')$`,
          },
          {
            name: 'Beltrami Identity',
            formulaTex: String.raw`F - y'\dfrac{\partial F}{\partial y'} = C \quad (\text{when } \partial F/\partial x = 0)`,
            conditionNote: String.raw`When $x$ is absent from $F(y, y')$, reduces the second-order Euler–Lagrange ODE directly to first order`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right)$ as a partial $\partial/\partial x$ while forgetting chain-rule terms through $y(x)$ and $y'(x)$.`,
          String.raw`Applying the Beltrami identity $F - y' F_{y'} = C$ to integrands that still contain $x$ explicitly (always verify $\partial F/\partial x = 0$ first!).`,
          String.raw`Assuming every Euler–Lagrange solution is automatically a global minimum without checking endpoint feasibility, constraints, or the second variation sign.`,
        ],
      },
      {
        id: '10-2',
        chapterNumber: 10,
        sectionCode: '10.2',
        title: 'Constrained Variations, Isoperimetric Problems, Higher Derivatives, and Transversality',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['10-1', '5-4'],
        visualId: 'var-isoperimetric',
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Statistical Equilibrium',
            context: 'Constrained maximization of statistical entropy yields the canonical Boltzmann distribution.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Anharmonic Potential & Vibrations',
            context: 'Curvature-dependent bending energy functionals govern polymer persistence length.',
          },
        ],
        learningObjectives: [
          String.raw`Solve isoperimetric variational problems subject to fixed integral constraints via Lagrange multipliers $F^* = F + \lambda G$.`,
          String.raw`Derive and apply the Euler–Poisson equation for functionals containing second derivatives $F(x, y, y', y'')$, such as elastic beams and semi-flexible polymers.`,
          String.raw`Handle moving-boundary variational problems using the transversality condition $\left[F + (\phi' - y')F_{y'}\right]_{x_2} = 0$.`,
        ],
        overviewTex: String.raw`Real physical and statistical variational problems rarely leave curves unconstrained: a hanging chain has fixed arc length, a thermodynamic equilibrium distribution has fixed total probability and mean energy, a semi-flexible biopolymer bends with curvature $y''$, and an optimal optical ray hits a curved detector boundary rather than a pinned point.

This section extends the first variation to **isoperimetric integral constraints** via functional Lagrange multipliers $F^* = F + \lambda G$, **higher-order curvature functionals** via the fourth-order **Euler–Poisson equation**, and **variable-endpoint boundaries** via the **transversality condition**.`,
        lectureBlocks: [
          {
            id: '10-2-isoperimetric-lagrange',
            heading: 'Isoperimetric Problems and Pointwise vs. Integral Constraints',
            bodyTex: String.raw`Suppose we wish to extremize
$$J[y] = \int_{x_1}^{x_2} F(x, y, y')\,dx \qquad \text{subject to} \qquad K[y] = \int_{x_1}^{x_2} G(x, y, y')\,dx = C_0,$$
with fixed endpoints $y(x_1) = y_1$ and $y(x_2) = y_2$. Arbitrary single variations $\eta(x)$ violate $K[y] = C_0$; forming a two-parameter family $Y = y + \varepsilon_1 \eta_1 + \varepsilon_2 \eta_2$ shows that whenever $y$ is not an extremal of $K$ alone, there exists a constant multiplier $\lambda \in \mathbb{R}$ such that $y$ satisfies the unconstrained Euler–Lagrange equation for the augmented integrand $F^* = F + \lambda G$:
$$\dfrac{\partial F^*}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F^*}{\partial y'}\right) = 0.$$
The two integration constants plus $\lambda$ are then fixed uniquely by $y(x_1) = y_1$, $y(x_2) = y_2$, and $K[y] = C_0$.

By contrast, if a pointwise geometric constraint $g(x, y, z) = 0$ holds at every $x$, then $\lambda(x)$ varies with $x$; and if a functional $J[p] = \int F(x, p)\,dx$ contains \emph{no derivative} $p'(x)$ (as in Gibbs–Shannon entropy maximization), Euler–Lagrange collapses to the algebraic condition $\partial F^*/\partial p = 0$.`,
          },
          {
            id: '10-2-euler-poisson',
            heading: 'Higher-Order Derivatives: The Euler–Poisson Equation',
            bodyTex: String.raw`Elastic rods, worm-like biopolymer chains, and beam deflection store energy proportional to squared curvature, leading to functionals containing $y''$:
$$J[y] = \int_{x_1}^{x_2} F(x, y, y', y'')\,dx.$$
Integrating $\int F_{y'}\eta'\,dx$ by parts once and $\int F_{y''}\eta''\,dx$ by parts twice yields
$$\delta J = \left[\left(F_{y'} - \dfrac{d}{dx}F_{y''}\right)\eta + F_{y''}\eta'\right]_{x_1}^{x_2} + \int_{x_1}^{x_2} \left[\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) + \dfrac{d^2}{dx^2}\left(\dfrac{\partial F}{\partial y''}\right)\right]\eta\,dx = 0.$$
Smooth extremals obey the fourth-order \textbf{Euler–Poisson equation}:
$$\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) + \dfrac{d^2}{dx^2}\left(\dfrac{\partial F}{\partial y''}\right) = 0,$$
with natural boundary conditions $F_{y''} = 0$ (zero bending moment) when $y'$ is free and $F_{y'} - \dfrac{d}{dx}F_{y''} = 0$ (zero shear force) when $y$ is free.`,
          },
          {
            id: '10-2-transversality',
            heading: 'Variable Endpoints and the Transversality Condition',
            bodyTex: String.raw`Suppose $y(x_1) = y_1$ is pinned, while the right endpoint $(x_2, y(x_2))$ slides freely along a smooth target curve $y = \phi(x)$. Shifting $x_2 \mapsto x_2 + \delta x_2$ alters the endpoint ordinate by $\delta y_2 = \phi'(x_2)\,\delta x_2 = \delta y(x_2) + y'(x_2)\,\delta x_2$, so $\delta y(x_2) = [\phi'(x_2) - y'(x_2)]\,\delta x_2$, while differentiating the upper integral limit adds $F|_{x_2}\,\delta x_2$. Requiring the total boundary variation to vanish gives the \textbf{transversality condition}:
$$\left[F + (\phi' - y')\dfrac{\partial F}{\partial y'}\right]_{x = x_2} = 0.$$
For isotropic arc-length metrics $F = g(x, y)\sqrt{1 + (y')^2}$, substituting $F_{y'} = g y'/\sqrt{1+(y')^2}$ reduces transversality directly to the orthogonality condition $1 + \phi'(x_2)y'(x_2) = 0$.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-2-1',
            number: '10.2a',
            title: "Dido's Isoperimetric Area Problem",
            promptTex: String.raw`Find the curve $y(x) \ge 0$ connecting $(-a, 0)$ to $(a, 0)$ of fixed length $L > 2a$ that encloses the maximum area $A[y] = \int_{-a}^{a} y\,dx$.`,
            stepsNote: String.raw`Form $F^* = y + \lambda\sqrt{1 + (y')^2}$ and use Beltrami since $x$ is absent.`,
            solutionTex: String.raw`Maximize $A[y] = \int_{-a}^{a} y\,dx$ subject to $L[y] = \int_{-a}^{a} \sqrt{1 + (y')^2}\,dx = L$. Define the augmented integrand
$$F^*(y, y') = y + \lambda\sqrt{1 + (y')^2}.$$
Since $x$ does not appear explicitly, the Beltrami identity gives
$$F^* - y'\dfrac{\partial F^*}{\partial y'} = y + \lambda\sqrt{1 + (y')^2} - \dfrac{\lambda (y')^2}{\sqrt{1 + (y')^2}} = y + \dfrac{\lambda}{\sqrt{1 + (y')^2}} = c_1.$$
Isolating $y'$ yields $\dfrac{y - c_1}{-\lambda} = \dfrac{1}{\sqrt{1 + (y')^2}}$, so
$$y' = \pm\dfrac{\sqrt{\lambda^2 - (y - c_1)^2}}{y - c_1} \implies (x - c_2)^2 + (y - c_1)^2 = \lambda^2.$$
Thus the optimal shape is an arc of a circle. By symmetry $y(-a) = y(a) = 0$, $c_2 = 0$; in the special case $L = \pi a$, $c_1 = 0$ and $\lambda = -a$, producing the exact semicircle $y(x) = \sqrt{a^2 - x^2}$ with area $\dfrac{1}{2}\pi a^2$.`,
          },
          {
            id: 'ex-10-2-2',
            number: '10.2b',
            title: 'Maximum-Entropy Derivation of the Boltzmann Distribution',
            promptTex: String.raw`In statistical mechanics, maximize the Gibbs–Shannon entropy $S[p] = -k_B \int_0^\infty p(E)\ln p(E)\,dE$ over continuous probability densities $p(E) \ge 0$ subject to normalization $\int_0^\infty p(E)\,dE = 1$ and fixed mean energy $\int_0^\infty E\,p(E)\,dE = \langle E \rangle$.`,
            stepsNote: String.raw`Notice that no derivative $p'(E)$ appears in $S$, so the constrained Euler–Lagrange equation reduces to $\dfrac{\partial F^*}{\partial p} = 0$.`,
            solutionTex: String.raw`Form the augmented integrand with Lagrange multipliers $\alpha$ and $\gamma$:
$$F^*(E, p) = -k_B p(E)\ln p(E) - \alpha p(E) - \gamma E\,p(E).$$
Because $p'(E)$ is absent, $\dfrac{d}{dE}\left(\dfrac{\partial F^*}{\partial p'}\right) = 0$, and the Euler–Lagrange condition is simply $\dfrac{\partial F^*}{\partial p} = 0$:
$$-k_B\left(\ln p(E) + 1\right) - \alpha - \gamma E = 0 \implies \ln p(E) = -1 - \dfrac{\alpha}{k_B} - \dfrac{\gamma}{k_B}E.$$
Exponentiating and defining $\beta = \gamma/k_B = 1/(k_B T)$ alongside the normalization factor $Z = e^{1 + \alpha/k_B} = \int_0^\infty e^{-\beta E}\,dE$ yields the canonical \textbf{Boltzmann distribution}:
$$p(E) = \dfrac{1}{Z} e^{-\beta E}.$$
Notice also that $\dfrac{\partial^2 F^*}{\partial p^2} = -\dfrac{k_B}{p} < 0$, confirming that the stationary distribution is a strict concave global maximum of entropy.`,
          },
          {
            id: 'ex-10-2-3',
            number: '10.2c',
            title: 'Euler–Poisson Cantilever Beam & Orthogonal Transversality',
            promptTex: String.raw`(a) A uniform cantilever beam of bending rigidity $EI$ is clamped horizontally at $x = 0$ ($y(0) = y'(0) = 0$) and free at $x = L$ under constant load $w_0$, minimizing $U[y] = \int_0^L \left[\dfrac{1}{2}EI(y'')^2 - w_0 y\right]dx$. Find its deflection $y(x)$. (b) Find the shortest path from $(0,0)$ to the line $\phi(x) = 4 - x$ using the transversality condition.`,
            solutionTex: String.raw`\textbf{(a) Euler–Poisson Beam:} Here $F = \dfrac{1}{2}EI(y'')^2 - w_0 y$, so $F_y = -w_0$, $F_{y'} = 0$, and $F_{y''} = EI y''$. The Euler–Poisson equation gives
$$-w_0 + \dfrac{d^2}{dx^2}(EI y'') = 0 \implies y^{(4)}(x) = \dfrac{w_0}{EI}.$$
At the free end $x = L$, the two natural boundary conditions are $F_{y''}(L) = EI y''(L) = 0$ and $\left(F_{y'} - \dfrac{d}{dx}F_{y''}\right)_{x=L} = -EI y'''(L) = 0$. Integrating four times backward from $x = L$ gives $y'''(x) = \dfrac{w_0}{EI}(x - L)$, $y''(x) = \dfrac{w_0}{2EI}(x - L)^2$, and matching $y'(0) = y(0) = 0$ yields
$$y(x) = \dfrac{w_0}{24 EI}x^2\left(x^2 - 4Lx + 6L^2\right).$$

\textbf{(b) Line Transversality:} For $L[y] = \int_0^{x_2} \sqrt{1 + (y')^2}\,dx$, the interior Euler–Lagrange equation gives straight rays $y(x) = mx$ starting at $(0,0)$. On $\phi(x) = 4 - x$, $\phi'(x) = -1$. Applying transversality at $x_2$:
$$\left[\sqrt{1 + (y')^2} + (\phi' - y')\dfrac{y'}{\sqrt{1 + (y')^2}}\right]_{x_2} = \dfrac{1 + \phi'(x_2)y'(x_2)}{\sqrt{1 + m^2}} = \dfrac{1 - m}{\sqrt{1 + m^2}} = 0 \implies m = 1.$$
Thus $y(x) = x$, intersecting $\phi(x) = 4 - x$ orthogonally at $(2, 2)$ with shortest distance $2\sqrt{2}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-2-1',
            number: '10.5',
            title: 'The Heavy Hanging Catenary',
            difficulty: 'Standard',
            promptTex: String.raw`A uniform flexible chain of fixed length $L$ hangs between $(-1, 1)$ and $(1, 1)$ in gravity, minimizing gravitational potential energy $U[y] = \rho g \int_{-1}^1 y\sqrt{1 + (y')^2}\,dx$. Derive the hanging catenary equation $y(x) = a\cosh(x/a) + c_0$.`,
            hintTex: String.raw`Combine U and length L via $F^* = (y + \lambda)\sqrt{1+(y')^2}$ and apply Beltrami.`,
            solutionTex: String.raw`Dividing out $\rho g$ and adding the arc-length constraint gives $F^*(y, y') = (y + \lambda)\sqrt{1 + (y')^2}$. Since $x$ is absent, Beltrami yields
$$\dfrac{y + \lambda}{\sqrt{1 + (y')^2}} = a \implies \dfrac{dy}{dx} = \pm\sqrt{\left(\dfrac{y + \lambda}{a}\right)^2 - 1}.$$
Integrating gives $y(x) + \lambda = a\cosh\left(\dfrac{x - b}{a}\right)$. Symmetry $y(-1) = y(1)$ sets $b = 0$, and setting $c_0 = -\lambda$ produces $y(x) = a\cosh(x/a) + c_0$, where $a$ is fixed by $\dfrac{2}{a}\sinh(a) = L$ and $c_0 = 1 - a\cosh(1/a)$.`,
          },
          {
            id: 'prob-10-2-2',
            number: '10.6',
            title: 'Quadratic Slope Functional Under Fixed Area',
            difficulty: 'Foundational',
            promptTex: String.raw`Minimize $J[y] = \int_0^1 (y')^2\,dx$ subject to $y(0) = 0$, $y(1) = 0$, and the area constraint $\int_0^1 y\,dx = 1$.`,
            hintTex: String.raw`Set $F^* = (y')^2 + \lambda y$ and enforce the integral area constraint to solve for $\lambda$.`,
            solutionTex: String.raw`The Euler–Lagrange equation for $F^* = (y')^2 + \lambda y$ is $\lambda - 2y'' = 0$, so $y'' = \lambda/2$ and $y(x) = \dfrac{\lambda}{4}x^2 + c_1 x + c_2$. Using $y(0) = y(1) = 0$ gives $c_2 = 0$ and $c_1 = -\lambda/4$, hence $y(x) = \dfrac{\lambda}{4}x(x - 1)$. Enforcing $\int_0^1 y\,dx = 1$:
$$\dfrac{\lambda}{4}\int_0^1 (x^2 - x)\,dx = \dfrac{\lambda}{4}\left(-\dfrac{1}{6}\right) = 1 \implies \lambda = -24.$$
Therefore $y(x) = 6x(1 - x)$, giving minimum value $J = \int_0^1 36(1 - 2x)^2\,dx = 12$.`,
          },
          {
            id: 'prob-10-2-3',
            number: '10.7',
            title: 'Great Circles on a Sphere via Surface Coordinates',
            difficulty: 'Derivation',
            promptTex: String.raw`On a sphere of radius $R$ with coordinates $(\theta, \phi)$, minimize arc length $L[\phi] = R\int_{\theta_1}^{\theta_2} \sqrt{1 + \sin^2\theta\,(\phi')^2}\,d\theta$ and prove that the extremal curves lie in planes passing through the sphere's center (great circles).`,
            hintTex: String.raw`$\phi$ is cyclic; integrate $d\phi/d\theta$ using the substitution $u = \cot\theta$.`,
            solutionTex: String.raw`Because $\phi$ does not appear in $F = \sqrt{1 + \sin^2\theta\,(\phi')^2}$, the cyclic integral gives
$$\dfrac{\sin^2\theta\,\phi'}{\sqrt{1 + \sin^2\theta\,(\phi')^2}} = C \implies \dfrac{d\phi}{d\theta} = \dfrac{C\csc^2\theta}{\sqrt{1 - C^2\csc^2\theta}} = \dfrac{C\csc^2\theta}{\sqrt{1 - C^2 - C^2\cot^2\theta}}.$$
Let $u = \cot\theta$ ($du = -\csc^2\theta\,d\theta$) and $k = C/\sqrt{1 - C^2}$:
$$\phi - \phi_0 = \arcsin\!\left(k\cot\theta\right) \implies \sin(\phi - \phi_0) = k\cot\theta.$$
Expanding $\sin\phi\cos\phi_0 - \cos\phi\sin\phi_0 = k\dfrac{\cos\theta}{\sin\theta}$ and multiplying by $R\sin\theta$ gives
$$(R\sin\theta\sin\phi)\cos\phi_0 - (R\sin\theta\cos\phi)\sin\phi_0 = k(R\cos\theta) \implies (\cos\phi_0)\,y - (\sin\phi_0)\,x - k\,z = 0,$$
which is the equation of a plane through the origin.`,
          },
          {
            id: 'prob-10-2-4',
            number: '10.8',
            title: 'Variable-Endpoint Geodesic to a Parabola',
            difficulty: 'Standard',
            promptTex: String.raw`Use the Euler–Lagrange and transversality equations to find the shortest straight path from $(0,0)$ to the parabola $\phi(x) = 2 - x^2$ in the first quadrant ($x > 0$), along with the exact terminal point $(x_2, y_2)$ and minimal distance.`,
            hintTex: String.raw`Combine $y_2 = mx_2 = 2 - x_2^2$ with the orthogonal transversality relation $1 + \phi'(x_2) m = 0$.`,
            solutionTex: String.raw`Interior extremals for $L = \int_0^{x_2}\sqrt{1 + (y')^2}\,dx$ through $(0,0)$ are $y(x) = mx$. With $\phi(x) = 2 - x^2$, $\phi'(x) = -2x$, and transversality requires
$$1 + \phi'(x_2)y'(x_2) = 1 - 2x_2 m = 0 \implies m = \dfrac{1}{2x_2}.$$
Because $(x_2, y_2)$ lies on both curves, $m x_2 = 2 - x_2^2$, so
$$\dfrac{1}{2} = 2 - x_2^2 \implies x_2^2 = \dfrac{3}{2} \implies x_2 = \sqrt{\dfrac{3}{2}}, \quad y_2 = \dfrac{1}{2}.$$
The shortest distance is $L_{\min} = \sqrt{x_2^2 + y_2^2} = \sqrt{\dfrac{3}{2} + \dfrac{1}{4}} = \dfrac{\sqrt{7}}{2} \approx 1.3229$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Isoperimetric Euler–Lagrange Rule',
            formulaTex: String.raw`\dfrac{\partial F^*}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F^*}{\partial y'}\right) = 0, \qquad F^* = F + \lambda G`,
            conditionNote: String.raw`Extremizing $\int F\,dx$ subject to $\int G\,dx = C_0$; constant $\lambda$ is fixed at the end by $K[y] = C_0$`,
          },
          {
            name: 'Euler–Poisson Equation (Order 2)',
            formulaTex: String.raw`\dfrac{\partial F}{\partial y} - \dfrac{d}{dx}\left(\dfrac{\partial F}{\partial y'}\right) + \dfrac{d^2}{dx^2}\left(\dfrac{\partial F}{\partial y''}\right) = 0`,
            conditionNote: String.raw`Integrands depending on second derivatives $y''$ (elastic beams, bending curvature)`,
          },
          {
            name: 'Variable-Endpoint Transversality',
            formulaTex: String.raw`\left[F + (\phi' - y')\dfrac{\partial F}{\partial y'}\right]_{x = x_2} = 0`,
            conditionNote: String.raw`Endpoint $(x_2, y_2)$ slides along $y = \phi(x)$; reduces to $1 + \phi'(x_2)y'(x_2) = 0$ for isotropic arc-length metrics`,
          },
        ],
        commonMistakes: [
          String.raw`Treating $\lambda$ in an integral isoperimetric problem as a function $\lambda(x)$ (integral constraints use a constant $\lambda$; only pointwise algebraic constraints $g(x, y, z) = 0$ use $\lambda(x)$).`,
          String.raw`Dropping the sign alternation $(-1)^2 = +1$ on the third term $+\dfrac{d^2}{dx^2}F_{y''}$ in the Euler–Poisson equation.`,
          String.raw`Applying $F_{y'}(x_2) = 0$ when the endpoint slides along a curve $y = \phi(x)$ instead of the full transversality condition $\left[F + (\phi' - y')F_{y'}\right]_{x_2} = 0$.`,
        ],
      },
      {
        id: '10-3',
        chapterNumber: 10,
        sectionCode: '10.3',
        title: "Lagrangian Mechanics, Generalized Coordinates, and Hamilton's Principle",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['10-1', '9-5'],
        visualId: 'var-hamilton-lagrange',
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Molecular Potential Energy Curves',
            context: 'Vibrational normal modes and effective centrifugal potentials govern diatomic spectroscopy.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Spherical Coordinates & Angular Momentum',
            context: 'Legendre-transformed spherical Hamiltonians match the exact form of atomic quantum operators.',
          },
        ],
        learningObjectives: [
          String.raw`Formulate Newton's equations in arbitrary generalized coordinates $q_i$ via Hamilton's Principle $\delta S = \delta \int_{t_1}^{t_2} (T - V)\,dt = 0$.`,
          String.raw`Identify cyclic coordinates and derive conserved conjugate momenta $p_i = \partial L/\partial\dot{q}_i$ and the Jacobi energy integral.`,
          String.raw`Perform the Legendre transformation from the Lagrangian $L(q, \dot{q}, t)$ to the Hamiltonian $H(q, p, t)$ and write Hamilton's canonical equations.`,
        ],
        overviewTex: String.raw`\textbf{Hamilton's Principle} rewrites all of classical mechanics (and internal molecular vibrational-rotational dynamics) as a single coordinate-free variational law: among all virtual paths joining fixed configurations $q(t_1)$ and $q(t_2)$, the physical trajectory makes the **action functional** $S[q] = \int_{t_1}^{t_2} (T - V)\,dt$ stationary ($\delta S = 0$).

Working with the scalar Lagrangian $L = T - V$ eliminates holonomic constraint forces automatically, exposes conservation laws directly through cyclic coordinates, and passes via the Legendre transform to **Hamilton's canonical equations** on phase space, the exact bridge to statistical mechanics and quantum operators.`,
        lectureBlocks: [
          {
            id: '10-3-hamilton-principle',
            heading: "Generalized Coordinates and Hamilton's Principle",
            bodyTex: String.raw`Describing constrained motion in Cartesian coordinates $(x_1, y_1, z_1, \dots)$ introduces unknown reaction forces (pendulum rod tension, rigid bond lengths, wire normal forces). If $N$ particles obey $k$ independent holonomic constraints, their configuration uses $n = 3N - k$ unconstrained \textbf{generalized coordinates} $q = (q_1, \dots, q_n)$ and velocities $\dot{q} = (\dot{q}_1, \dots, \dot{q}_n)$.

Defining the \textbf{Lagrangian} $L(q, \dot{q}, t) = T - V$ and the \textbf{action functional}
$$S[q] = \int_{t_1}^{t_2} L(q_1, \dots, q_n, \dot{q}_1, \dots, \dot{q}_n, t)\,dt,$$
\textbf{Hamilton's Principle} ($\delta S = 0$ with endpoints $q(t_1), q(t_2)$ fixed) produces \textbf{Lagrange's equations of motion}:
$$\dfrac{d}{dt}\left(\dfrac{\partial L}{\partial \dot{q}_i}\right) - \dfrac{\partial L}{\partial q_i} = 0, \qquad i = 1, \dots, n.$$`,
          },
          {
            id: '10-3-cyclic-noether',
            heading: 'Conjugate Momenta, Cyclic Coordinates, and Energy Conservation',
            bodyTex: String.raw`The derivative $p_i \equiv \dfrac{\partial L}{\partial \dot{q}_i}$ is the \textbf{generalized (conjugate) momentum} paired with $q_i$, while $\dfrac{\partial L}{\partial q_i}$ plays the role of the generalized force:
\begin{itemize}
\item \textbf{Cyclic (Ignorable) Coordinates:} If $q_k$ does not appear explicitly in $L$ ($\partial L/\partial q_k = 0$), then $\dot{p}_k = 0$, so $p_k = \text{const}$. Spatial translation invariance conserves linear momentum; rotational invariance ($\theta$ or $\phi$ absent) conserves angular momentum.
\item \textbf{Time-Translation Invariance:} Applying the multi-variable Beltrami identity to $L$ yields the energy function $h \equiv \sum_{i=1}^n \dot{q}_i \dfrac{\partial L}{\partial \dot{q}_i} - L$, satisfying $\dfrac{dh}{dt} = -\dfrac{\partial L}{\partial t}$. Whenever $\partial L/\partial t = 0$, $h$ is conserved; if constraints are time-independent and $V = V(q)$, Euler's homogeneous function theorem guarantees $h = 2T - (T - V) = T + V$.
\end{itemize}`,
          },
          {
            id: '10-3-legendre-hamilton',
            heading: "The Legendre Transform and Hamilton's Canonical Equations",
            bodyTex: String.raw`To pass from $n$ second-order Lagrange ODEs on $(q, \dot{q})$ to $2n$ first-order ODEs on \textbf{phase space} $(q, p)$, eliminate $\dot{q}_i$ in favor of $p_i = \partial L/\partial\dot{q}_i$ via the \textbf{Legendre transformation}:
$$H(q_1, \dots, q_n, p_1, \dots, p_n, t) = \sum_{i=1}^n p_i \dot{q}_i - L(q, \dot{q}(q, p, t), t).$$
Computing $dH$ cancels the $d\dot{q}_i$ terms identically ($p_i - \partial L/\partial\dot{q}_i = 0$), leaving
$$dH = \sum_{i=1}^n \left(\dot{q}_i\,dp_i - \dot{p}_i\,dq_i\right) - \dfrac{\partial L}{\partial t}dt \implies \dot{q}_i = \dfrac{\partial H}{\partial p_i}, \quad \dot{p}_i = -\dfrac{\partial H}{\partial q_i}, \quad \dfrac{dH}{dt} = \dfrac{\partial H}{\partial t} = -\dfrac{\partial L}{\partial t}.$$`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-3-1',
            number: '10.3a',
            title: 'Planar Central-Force Motion and the Centrifugal Barrier',
            promptTex: String.raw`A reduced-mass particle $\mu$ moves in a radial potential $V(r)$ in planar polar coordinates $(r, \theta)$. Construct $L(r, \theta, \dot{r}, \dot{\theta})$, identify the cyclic conservation law, and derive the effective radial potential $V_{\text{eff}}(r)$.`,
            stepsNote: String.raw`Write $T$ in polar coordinates first, then extract the conserved angular momentum $p_\theta$.`,
            solutionTex: String.raw`In polar coordinates, $v^2 = \dot{r}^2 + r^2\dot{\theta}^2$, so the Lagrangian is
$$L(r, \theta, \dot{r}, \dot{\theta}) = \dfrac{1}{2}\mu\left(\dot{r}^2 + r^2\dot{\theta}^2\right) - V(r).$$
Because $\theta$ does not appear explicitly in $L$, it is cyclic, conserving its conjugate angular momentum:
$$p_\theta = \dfrac{\partial L}{\partial \dot{\theta}} = \mu r^2\dot{\theta} = \ell \quad (\text{constant}).$$
Next, compute Lagrange's equation for $r$:
$$\dfrac{d}{dt}\left(\dfrac{\partial L}{\partial \dot{r}}\right) - \dfrac{\partial L}{\partial r} = \mu\ddot{r} - \mu r\dot{\theta}^2 + V'(r) = 0.$$
Substituting $\dot{\theta} = \ell/(\mu r^2)$ eliminates $\theta$ completely:
$$\mu\ddot{r} = \dfrac{\ell^2}{\mu r^3} - V'(r) = -\dfrac{d}{dr}\left[V(r) + \dfrac{\ell^2}{2\mu r^2}\right] = -\dfrac{d V_{\text{eff}}}{dr}.$$
The added repulsive term $\dfrac{\ell^2}{2\mu r^2}$ is the \textbf{centrifugal barrier} responsible for rotational-vibrational coupling in diatomic spectroscopy.`,
          },
          {
            id: 'ex-10-3-2',
            number: '10.3b',
            title: 'Normal Modes of Coupled Molecular Oscillators',
            promptTex: String.raw`Two equal masses $m$ have displacements $x_1, x_2$, tethered to rigid walls by springs $k$ and coupled to each other by spring $\kappa$. Write $L$, transform to symmetric/antisymmetric coordinates $Q_\pm = (x_1 \pm x_2)/\sqrt{2}$, and find both vibrational frequencies.`,
            solutionTex: String.raw`The coupled Lagrangian is
$$L = \dfrac{1}{2}m\left(\dot{x}_1^2 + \dot{x}_2^2\right) - \dfrac{1}{2}k\left(x_1^2 + x_2^2\right) - \dfrac{1}{2}\kappa(x_1 - x_2)^2.$$
Express $x_1 = (Q_+ + Q_-)/\sqrt{2}$ and $x_2 = (Q_+ - Q_-)/\sqrt{2}$. This orthogonal rotation preserves sums of squares ($x_1^2 + x_2^2 = Q_+^2 + Q_-^2$ and $\dot{x}_1^2 + \dot{x}_2^2 = \dot{Q}_+^2 + \dot{Q}_-^2$), while $(x_1 - x_2)^2 = 2Q_-^2$. Thus $L$ separates completely:
$$L(Q_+, Q_-, \dot{Q}_+, \dot{Q}_-) = \left[\dfrac{1}{2}m\dot{Q}_+^2 - \dfrac{1}{2}k Q_+^2\right] + \left[\dfrac{1}{2}m\dot{Q}_-^2 - \dfrac{1}{2}(k + 2\kappa)Q_-^2\right].$$
Lagrange's equations yield two uncoupled harmonic oscillators:
$$\ddot{Q}_+ + \dfrac{k}{m}Q_+ = 0 \implies \omega_+ = \sqrt{\dfrac{k}{m}}, \qquad \ddot{Q}_- + \dfrac{k + 2\kappa}{m}Q_- = 0 \implies \omega_- = \sqrt{\dfrac{k + 2\kappa}{m}}.$$`,
          },
          {
            id: 'ex-10-3-3',
            number: '10.3c',
            title: 'Spherical Polar Legendre Transformation',
            promptTex: String.raw`Given a particle of mass $m$ in spherical coordinates $(r, \theta, \phi)$ with potential $V(r, \theta, \phi)$, compute the conjugate momenta $(p_r, p_\theta, p_\phi)$ and construct the classical Hamiltonian $H(r, \theta, \phi, p_r, p_\theta, p_\phi)$.`,
            solutionTex: String.raw`The spherical Lagrangian is
$$L = \dfrac{1}{2}m\left(\dot{r}^2 + r^2\dot{\theta}^2 + r^2\sin^2\theta\,\dot{\phi}^2\right) - V(r, \theta, \phi).$$
Differentiating with respect to each generalized velocity gives
$$p_r = m\dot{r}, \qquad p_\theta = mr^2\dot{\theta}, \qquad p_\phi = mr^2\sin^2\theta\,\dot{\phi}.$$
Inverting for the velocities: $\dot{r} = \dfrac{p_r}{m}$, $\dot{\theta} = \dfrac{p_\theta}{mr^2}$, and $\dot{\phi} = \dfrac{p_\phi}{mr^2\sin^2\theta}$. Applying $H = p_r\dot{r} + p_\theta\dot{\theta} + p_\phi\dot{\phi} - L$:
$$H = \dfrac{p_r^2}{2m} + \dfrac{p_\theta^2}{2mr^2} + \dfrac{p_\phi^2}{2mr^2\sin^2\theta} + V(r, \theta, \phi).$$
Notice that $p_\theta^2 + \dfrac{p_\phi^2}{\sin^2\theta} = L^2$, reproducing $H = \dfrac{p_r^2}{2m} + \dfrac{L^2}{2mr^2} + V$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-3-1',
            number: '10.9',
            title: 'The Atwood Machine via One Generalized Coordinate',
            difficulty: 'Foundational',
            promptTex: String.raw`Two masses $m_1$ and $m_2$ hang over a massless, frictionless pulley connected by an inextensible cord of length $\ell$. Use a single coordinate $x$ (depth of $m_1$ below the pulley axle) to find the acceleration $\ddot{x}$ via Lagrange's equation.`,
            hintTex: String.raw`Mass $m_2$ lies at depth $\ell - \pi R - x$, so $\dot{x}_2 = -\dot{x}$.`,
            solutionTex: String.raw`Taking $y_1 = -x$ and $y_2 = -(\ell_{\text{eff}} - x)$ relative to the axle height, both masses move at speed $|\dot{x}|$:
$$T = \dfrac{1}{2}(m_1 + m_2)\dot{x}^2, \qquad V = -m_1 g x - m_2 g(\ell_{\text{eff}} - x).$$
Lagrange's equation for $L = T - V$ gives
$$\dfrac{d}{dt}\left[(m_1 + m_2)\dot{x}\right] - (m_1 - m_2)g = 0 \implies \ddot{x} = \dfrac{m_1 - m_2}{m_1 + m_2}g.$$`,
          },
          {
            id: 'prob-10-3-2',
            number: '10.10',
            title: 'Bead on a Rotating Parabolic Wire',
            difficulty: 'Standard',
            promptTex: String.raw`A bead of mass $m$ slides without friction along a parabolic wire $z = c r^2$ ($c > 0$) spinning around the vertical $z$-axis at constant angular speed $\omega$. Write $L(r, \dot{r})$, derive the radial equation of motion, and find the critical spin speed $\omega_c$ at which every radius $r$ becomes an equilibrium.`,
            hintTex: String.raw`With $\phi = \omega t$ prescribed, cylindrical speed squared is $\dot{r}^2 + r^2\omega^2 + \dot{z}^2$ with $\dot{z} = 2cr\dot{r}$.`,
            solutionTex: String.raw`Because $\dot{z} = 2cr\dot{r}$ and $\dot{\phi} = \omega$, the kinetic and potential energies are
$$T = \dfrac{1}{2}m\left[\dot{r}^2(1 + 4c^2r^2) + r^2\omega^2\right], \qquad V = mgcr^2.$$
Thus $L = \dfrac{1}{2}m\dot{r}^2(1 + 4c^2r^2) - \dfrac{1}{2}m(2gc - \omega^2)r^2$. Lagrange's equation reads
$$m(1 + 4c^2r^2)\ddot{r} + 4mc^2 r\dot{r}^2 + m(2gc - \omega^2)r = 0.$$
Equilibria ($\dot{r} = \ddot{r} = 0$) require $(2gc - \omega^2)r = 0$. At the critical spin speed $\omega_c = \sqrt{2gc}$, the effective potential vanishes identically and the bead can rest in neutral equilibrium at any radius $r \ge 0$.`,
          },
          {
            id: 'prob-10-3-3',
            number: '10.11',
            title: 'Spherical Pendulum Conical Orbit Condition',
            difficulty: 'Standard',
            promptTex: String.raw`A bob of mass $m$ swings on a rigid massless rod of length $\ell$ parametrized by polar angle $\theta$ (measured from the downward vertical) and azimuth $\phi$. Write $L(\theta, \dot{\theta}, \dot{\phi})$ and show that steady horizontal circular motion at constant angle $\theta_0 \in (0, \pi/2)$ requires $\dot{\phi}^2 = \dfrac{g}{\ell\cos\theta_0}$.`,
            hintTex: String.raw`Write $z = -\ell\cos\theta$, compute Lagrange's equation for $\theta$, and set $\ddot{\theta} = 0$.`,
            solutionTex: String.raw`On the sphere of radius $\ell$, $L = \dfrac{1}{2}m\ell^2(\dot{\theta}^2 + \sin^2\theta\,\dot{\phi}^2) + mg\ell\cos\theta$. Lagrange's $\theta$-equation is
$$m\ell^2\ddot{\theta} - m\ell^2\sin\theta\cos\theta\,\dot{\phi}^2 + mg\ell\sin\theta = 0.$$
For a steady conical orbit $\theta(t) \equiv \theta_0 \in (0, \pi/2)$, $\ddot{\theta} = 0$ and $\sin\theta_0 \ne 0$, leaving
$$\ell\cos\theta_0\,\dot{\phi}^2 = g \implies \dot{\phi}^2 = \dfrac{g}{\ell\cos\theta_0}.$$
Notice that a non-vertical conical orbit exists only when $\dot{\phi} > \sqrt{g/\ell}$.`,
          },
          {
            id: 'prob-10-3-4',
            number: '10.12',
            title: 'Time-Dependent Caldirola–Kanai Damped Oscillator',
            difficulty: 'Derivation',
            promptTex: String.raw`Consider the explicitly time-dependent Lagrangian $L(q, \dot{q}, t) = e^{\gamma t}\left(\dfrac{1}{2}m\dot{q}^2 - \dfrac{1}{2}kq^2\right)$ with $\gamma > 0$. Show that Lagrange's equation reproduces the damped harmonic oscillator equation, and construct the Hamiltonian $H(q, p, t)$.`,
            hintTex: String.raw`Compute $p = \partial L/\partial \dot{q}$ cleanly; notice $e^{\gamma t}$ cancels out of the ODE after differentiating.`,
            solutionTex: String.raw`Here $\dfrac{\partial L}{\partial \dot{q}} = m e^{\gamma t}\dot{q}$ and $\dfrac{\partial L}{\partial q} = -k e^{\gamma t}q$. Lagrange's equation gives
$$\dfrac{d}{dt}\left(m e^{\gamma t}\dot{q}\right) + k e^{\gamma t}q = e^{\gamma t}\left(m\ddot{q} + m\gamma\dot{q} + kq\right) = 0.$$
Dividing by $e^{\gamma t} > 0$ yields $m\ddot{q} + m\gamma\dot{q} + kq = 0$. For the Legendre transform, $p = m e^{\gamma t}\dot{q} \implies \dot{q} = \dfrac{p}{m}e^{-\gamma t}$, so
$$H(q, p, t) = p\dot{q} - L = \dfrac{p^2}{2m}e^{-\gamma t} + \dfrac{1}{2}kq^2 e^{\gamma t}.$$
Because $\partial L/\partial t \ne 0$, $H$ is not conserved ($\dot{H} = -\gamma L$).`,
          },
        ],
        formulaSheet: [
          {
            name: "Hamilton's Principle & Lagrange Equations",
            formulaTex: String.raw`\delta \int_{t_1}^{t_2} L(q, \dot{q}, t)\,dt = 0 \iff \dfrac{d}{dt}\left(\dfrac{\partial L}{\partial \dot{q}_i}\right) - \dfrac{\partial L}{\partial q_i} = 0`,
            conditionNote: String.raw`Derives equations of motion in arbitrary generalized coordinates $q_i$ with $L = T - V$`,
          },
          {
            name: 'Legendre Transform to Hamiltonian',
            formulaTex: String.raw`H(q, p, t) = \sum_i p_i\dot{q}_i - L(q, \dot{q}, t), \qquad p_i = \dfrac{\partial L}{\partial \dot{q}_i}`,
            conditionNote: String.raw`Equals $T + V$ when constraints are time-independent and $V = V(q)$`,
          },
          {
            name: "Hamilton's Canonical Equations",
            formulaTex: String.raw`\dot{q}_i = \dfrac{\partial H}{\partial p_i}, \qquad \dot{p}_i = -\dfrac{\partial H}{\partial q_i}, \qquad \dfrac{dH}{dt} = \dfrac{\partial H}{\partial t}`,
            conditionNote: String.raw`First-order phase-space dynamics and canonical quantization`,
          },
        ],
        commonMistakes: [
          String.raw`Setting $L = T + V$ instead of $L = T - V$ (adding $V$ reverses the sign of the force!).`,
          String.raw`Forgetting to substitute $\dot{q} = \dot{q}(q, p)$ when writing the Hamiltonian $H(q, p, t)$ (leaving $\dot{q}$ inside $H$ invalidates $\partial H/\partial q_i$).`,
          String.raw`Substituting conserved constants such as $\dot{\theta} = \ell/(\mu r^2)$ into $L$ before taking the radial derivative $\partial L/\partial r$ (always substitute conserved momenta \emph{after} computing Lagrange's equations, because $\partial(r^2\dot{\theta}^2)/\partial r = +2r\dot{\theta}^2$ flips sign relative to $\ell^2/(\mu^2 r^2)$!).`,
        ],
      },
      {
        id: '10-4',
        chapterNumber: 10,
        sectionCode: '10.4',
        title: 'Rayleigh–Ritz Variational Method and Quantum Ground-State Bounds',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['10-1', '3-4', '4-3'],
        visualId: 'var-rayleigh-ritz',
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D Box',
            context: 'Comparing simple polynomial trial wavefunctions against exact standing-wave eigenstates.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals & Screening',
            context: 'Variational optimization of effective nuclear charge Z_eff in multi-electron atoms.',
          },
          {
            pageId: 'huckel-mo',
            label: 'Hückel Molecular Orbitals',
            context: 'Linear LCAO basis expansions yield the generalized secular matrix problem Hc = ESc.',
          },
        ],
        learningObjectives: [
          String.raw`Prove the Variational Theorem $E[\psi] \ge E_0$ and show that first-order errors $\delta$ in a wavefunction produce only $O(\delta^2)$ errors in energy.`,
          String.raw`Minimize nonlinear Rayleigh quotients $E(\alpha) = \langle \psi_\alpha | \hat{H} | \psi_\alpha \rangle / \langle \psi_\alpha | \psi_\alpha \rangle$ to extract optimal physical parameters such as Helium nuclear screening.`,
          String.raw`Derive and solve the generalized linear Rayleigh–Ritz matrix eigenvalue equation $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$ for molecular orbital expansions.`,
        ],
        overviewTex: String.raw`Aside from idealized models such as the hydrogen atom or harmonic oscillator, the multi-electron Schrödinger equation cannot be solved analytically. The **Variational Theorem** and the **Rayleigh–Ritz method** turn quantum mechanics into variational calculus: minimizing the energy functional $E[\psi] = \langle \psi | \hat{H} | \psi \rangle / \langle \psi | \psi \rangle$ yields guaranteed upper bounds to true ground and excited state energies, forming the mathematical foundation of Hartree–Fock theory, LCAO molecular orbitals, and modern basis-set quantum chemistry.`,
        lectureBlocks: [
          {
            id: '10-4-variational-theorem',
            heading: 'The Variational Theorem and Second-Order Energy Stationarity',
            bodyTex: String.raw`Let $\hat{H}$ be a Hermitian Hamiltonian with exact orthonormal eigenstates $\{\psi_n\}$ and ordered eigenvalues $E_0 \le E_1 \le E_2 \le \cdots$. For any normalizable trial wavefunction $\psi$ obeying the domain boundary conditions, define the \textbf{Rayleigh quotient}:
$$E[\psi] = \dfrac{\langle \psi | \hat{H} | \psi \rangle}{\langle \psi | \psi \rangle}.$$
Expanding $\psi = \sum_n c_n \psi_n$ and subtracting $E_0$:
$$E[\psi] - E_0 = \dfrac{\sum_n |c_n|^2 (E_n - E_0)}{\sum_n |c_n|^2} \ge 0 \implies E[\psi] \ge E_0.$$
Equality holds if and only if $\psi$ is an exact ground-state eigenfunction. Moreover, if $\psi = \psi_0 + \delta\,\eta$ differs from $\psi_0$ by a small normalized error $\delta$, then because $|c_n|^2 = O(\delta^2)$ for $n \ge 1$, the energy error vanishes to first order: $E[\psi_0 + \delta\,\eta] = E_0 + O(\delta^2)$.`,
          },
          {
            id: '10-4-schrodinger-euler',
            heading: 'Schrödinger Equation as an Isoperimetric Variational Problem',
            bodyTex: String.raw`Minimizing $J[\psi] = \int \psi^* \hat{H} \psi\,dx$ subject to unit normalization $K[\psi] = \int \psi^* \psi\,dx = 1$ introduces a Lagrange multiplier $E$:
$$\mathcal{L}[\psi] = \langle \psi | \hat{H} | \psi \rangle - E\left(\langle \psi | \psi \rangle - 1\right).$$
Varying $\psi^* \mapsto \psi^* + \delta\psi^*$ and integrating kinetic derivatives by parts gives
$$\delta \mathcal{L} = \int \delta\psi^*\left(\hat{H}\psi - E\psi\right)dx + \text{c.c.} = 0 \implies \hat{H}\psi = E\psi.$$
Every quantized energy eigenvalue $E$ is therefore the Lagrange multiplier enforcing probability normalization.`,
          },
          {
            id: '10-4-rayleigh-ritz-secular',
            heading: 'Nonlinear Trial Optimization vs. Linear Rayleigh–Ritz Secular Equations',
            bodyTex: String.raw`Two complementary variational strategies dominate computational chemistry:
\begin{enumerate}
\item \textbf{Nonlinear Trial Parameters:} Choose a physical ansatz $\psi(\mathbf{r}; \alpha_1, \dots, \alpha_p)$ carrying tunable exponents or screening widths, evaluate $E(\boldsymbol{\alpha}) = \langle\psi|\hat{H}|\psi\rangle/\langle\psi|\psi\rangle$, and minimize $\partial E/\partial\alpha_k = 0$.
\item \textbf{Linear Rayleigh–Ritz Expansion:} Expand $\psi = \sum_{j=1}^M c_j \phi_j$ in a fixed (generally non-orthogonal) basis $\{\phi_j\}_{j=1}^M$, defining $H_{ij} = \langle \phi_i | \hat{H} | \phi_j \rangle$ and $S_{ij} = \langle \phi_i | \phi_j \rangle$:
$$E(\mathbf{c}) = \dfrac{\mathbf{c}^\dagger \mathbf{H} \mathbf{c}}{\mathbf{c}^\dagger \mathbf{S} \mathbf{c}}.$$
Setting $\partial/\partial c_i^*$ of $\mathbf{c}^\dagger \mathbf{H} \mathbf{c} - E\,\mathbf{c}^\dagger \mathbf{S} \mathbf{c}$ to zero gives the \textbf{generalized secular equation} $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$, $\det(\mathbf{H} - E\mathbf{S}) = 0$.
\end{enumerate}
By the \textbf{Hylleraas–Undheim–MacDonald theorem}, the sorted roots $\tilde{E}_0 \le \tilde{E}_1 \le \cdots \le \tilde{E}_{M-1}$ satisfy $\tilde{E}_k \ge E_k$ for excited states as well, and adding basis functions lowers every bound monotonically.`,
          },
        ],
        workedExamples: [
          {
            id: 'ex-10-4-1',
            number: '10.4a',
            title: '1D Particle in a Box via a Polynomial Trial Function',
            promptTex: String.raw`Estimate the ground-state energy of a particle of mass $m$ in a 1D infinite well $x \in [0, L]$ using the simplest polynomial vanishing at both walls, $\psi(x) = x(L - x)$, without invoking trigonometry.`,
            stepsNote: String.raw`Compute $\langle \psi \mid \psi \rangle$ and integrate $\langle \psi \mid -\dfrac{d^2}{dx^2} \mid \psi \rangle$ by parts.`,
            solutionTex: String.raw`The trial function satisfies $\psi(0) = \psi(L) = 0$. First compute its squared norm:
$$\langle \psi | \psi \rangle = \int_0^L x^2(L - x)^2\,dx = \int_0^L (L^2 x^2 - 2Lx^3 + x^4)\,dx = L^5\left(\dfrac{1}{3} - \dfrac{1}{2} + \dfrac{1}{5}\right) = \dfrac{L^5}{30}.$$
Next evaluate the kinetic expectation value using $\psi'(x) = L - 2x$:
$$\langle \psi | \hat{T} | \psi \rangle = \dfrac{\hbar^2}{2m}\int_0^L |\psi'(x)|^2\,dx = \dfrac{\hbar^2}{2m}\int_0^L (L - 2x)^2\,dx = \dfrac{\hbar^2 L^3}{6m}.$$
Forming the Rayleigh quotient gives
$$E[\psi] = \dfrac{\hbar^2 L^3 / (6m)}{L^5 / 30} = \dfrac{5\hbar^2}{m L^2}.$$
Comparing against the exact eigenvalue $E_1 = \dfrac{\pi^2\hbar^2}{2mL^2} \approx 4.9348\,\dfrac{\hbar^2}{mL^2}$, this single quadratic ansatz satisfies $E[\psi] > E_1$ and comes within $+1.32\%$ of the exact ground-state energy!`,
          },
          {
            id: 'ex-10-4-2',
            number: '10.4b',
            title: 'Variational Nuclear Screening in the Helium Atom',
            promptTex: String.raw`For a two-electron atom with nuclear charge $Z = 2$ (Helium) in atomic units ($\hat{H} = -\dfrac{1}{2}\nabla_1^2 - \dfrac{1}{2}\nabla_2^2 - \dfrac{Z}{r_1} - \dfrac{Z}{r_2} + \dfrac{1}{r_{12}}$), minimize $E(\alpha)$ for the product $1s^2$ trial wavefunction $\psi(\mathbf{r}_1, \mathbf{r}_2) = \dfrac{\alpha^3}{\pi}e^{-\alpha(r_1 + r_2)}$.`,
            stepsNote: String.raw`Use the known hydrogenic integrals $\langle T \rangle_1 = \dfrac{\alpha^2}{2}$, $\langle -\dfrac{Z}{r} \rangle_1 = -Z\alpha$, and $\langle \dfrac{1}{r_{12}} \rangle = \dfrac{5}{8}\alpha$.`,
            solutionTex: String.raw`For each $1s$-like orbital $\phi_\alpha(\mathbf{r}) = \sqrt{\alpha^3/\pi}\,e^{-\alpha r}$, kinetic energy scales quadratically as $\langle \hat{T}_i \rangle = \dfrac{1}{2}\alpha^2$ while nuclear attraction scales linearly as $\langle -Z/r_i \rangle = -Z\alpha$. Multipole integration over $\mathbf{r}_1, \mathbf{r}_2$ yields the mean electron–electron repulsion $\langle 1/r_{12} \rangle = \dfrac{5}{8}\alpha$. Summing all contributions:
$$E(\alpha) = 2\left(\dfrac{1}{2}\alpha^2\right) - 2Z\alpha + \dfrac{5}{8}\alpha = \alpha^2 - \left(2Z - \dfrac{5}{8}\right)\alpha.$$
For Helium ($Z = 2$), $E(\alpha) = \alpha^2 - \dfrac{27}{8}\alpha$. Setting $\dfrac{dE}{d\alpha} = 0$ gives
$$2\alpha_* - \dfrac{27}{8} = 0 \implies \alpha_* = Z - \dfrac{5}{16} = \dfrac{27}{16} = 1.6875.$$
The optimal variational energy is
$$E_{\min} = -\left(\dfrac{27}{16}\right)^2 = -\dfrac{729}{256} \approx -2.8477\text{ Ha}.$$
Physically, each electron screens the nucleus by $\sigma = 5/16 \approx 0.3125$, reducing the effective nuclear charge from $2$ to $1.6875$ and bringing the estimate within $1.9\%$ of the exact non-relativistic Helium energy $-2.9037\text{ Ha}$ (compared to $-2.75\text{ Ha}$ at unscreened $\alpha = 2$).`,
          },
          {
            id: 'ex-10-4-3',
            number: '10.4c',
            title: String.raw`$2\times 2$ Linear Rayleigh–Ritz Secular Equation for $\mathrm{H}_2^+$`,
            promptTex: String.raw`Construct a bonding/antibonding LCAO wavefunction $\psi = c_A\phi_A + c_B\phi_B$ from two normalized $1s$ atomic orbitals with $H_{AA} = H_{BB} = \alpha$, resonance integral $H_{AB} = \beta < 0$, and overlap $S_{AB} = s \in (0, 1)$. Solve $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$ for both eigenvalues.`,
            solutionTex: String.raw`The secular matrix system is
$$\begin{pmatrix} \alpha - E & \beta - Es \\ \beta - Es & \alpha - E \end{pmatrix} \begin{pmatrix} c_A \\ c_B \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}.$$
Setting the determinant to zero gives $(\alpha - E)^2 - (\beta - Es)^2 = 0$, which factors directly into $\alpha - E = \pm(\beta - Es)$:
$$E_+ = \dfrac{\alpha + \beta}{1 + s} \quad (c_A = c_B), \qquad E_- = \dfrac{\alpha - \beta}{1 - s} \quad (c_A = -c_B).$$
Because $\beta < 0$ (and $\beta - \alpha s < 0$ for attraction), $E_+ < \alpha < E_-$. Notice the crucial chemical asymmetry caused by overlap $s > 0$: dividing by $1 - s < 1$ lifts the antibonding energy $E_- - \alpha = \dfrac{-\beta + \alpha s}{1 - s}$ strictly more than dividing by $1 + s > 1$ lowers the bonding energy $\alpha - E_+ = \dfrac{-\beta + \alpha s}{1 + s}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-10-4-1',
            number: '10.13',
            title: 'Variational Theorem and Second-Order Energy Error',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\psi = \psi_0 + \delta\,\eta$ where $\psi_0$ is the normalized ground eigenstate ($\hat{H}\psi_0 = E_0\psi_0$) and $\eta$ is normalized and orthogonal to $\psi_0$ ($\langle \psi_0 | \eta \rangle = 0$). Expand $E[\psi]$ to prove $E[\psi] \ge E_0$ and show that the linear $O(\delta)$ term vanishes identically.`,
            hintTex: String.raw`Use $\langle \psi_0 | \hat{H} | \eta \rangle = E_0 \langle \psi_0 | \eta \rangle = 0$ by Hermiticity of $\hat{H}$.`,
            solutionTex: String.raw`Because $\langle \psi_0 | \eta \rangle = 0$ and $\hat{H}$ is Hermitian, $\langle \psi_0 | \hat{H} | \eta \rangle = E_0\langle \psi_0 | \eta \rangle = 0$. Therefore:
$$\langle \psi | \psi \rangle = 1 + \delta^2, \qquad \langle \psi | \hat{H} | \psi \rangle = E_0 + \delta^2 \langle \eta | \hat{H} | \eta \rangle.$$
Dividing and expanding $(1 + \delta^2)^{-1} = 1 - \delta^2 + O(\delta^4)$ gives
$$E[\psi] = \dfrac{E_0 + \delta^2\langle \eta | \hat{H} | \eta \rangle}{1 + \delta^2} = E_0 + \dfrac{\delta^2}{1 + \delta^2}\left(\langle \eta | \hat{H} | \eta \rangle - E_0\right).$$
Since $\langle \eta | \hat{H} | \eta \rangle \ge E_0$, we have $E[\psi] \ge E_0$, and the leading correction is strictly $O(\delta^2)$.`,
          },
          {
            id: 'prob-10-4-2',
            number: '10.14',
            title: 'Gaussian Trial for the 1D Quantum Harmonic Oscillator',
            difficulty: 'Foundational',
            promptTex: String.raw`In units $\hbar = m = \omega = 1$, $\hat{H} = -\dfrac{1}{2}\dfrac{d^2}{dx^2} + \dfrac{1}{2}x^2$. Minimize the Rayleigh quotient $E(\alpha)$ for the Gaussian trial family $\psi(x) = e^{-\alpha x^2}$ ($\alpha > 0$).`,
            hintTex: String.raw`Use $\int_{-\infty}^{\infty} x^2 e^{-2\alpha x^2}\,dx = \dfrac{1}{4\alpha}\sqrt{\dfrac{\pi}{2\alpha}}$.`,
            solutionTex: String.raw`The normalization integral is $\langle \psi | \psi \rangle = \int_{-\infty}^{\infty} e^{-2\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{2\alpha}}$. Using Gaussian moments:
$$\langle x^2 \rangle = \dfrac{1}{4\alpha}, \qquad \langle \psi | \hat{T} | \psi \rangle = \dfrac{1}{2}\int_{-\infty}^{\infty} (2\alpha x)^2 e^{-2\alpha x^2}\,dx \Big/ \langle \psi | \psi \rangle = \dfrac{1}{2}(4\alpha^2)\dfrac{1}{4\alpha} = \dfrac{\alpha}{2}.$$
Hence
$$E(\alpha) = \dfrac{\alpha}{2} + \dfrac{1}{8\alpha}.$$
Setting $E'(\alpha) = \dfrac{1}{2} - \dfrac{1}{8\alpha^2} = 0$ yields $\alpha_* = \dfrac{1}{2}$ and $E_{\min} = \dfrac{1}{2}$, recovering the exact harmonic oscillator ground state $\psi_0(x) \propto e^{-x^2/2}$.`,
          },
          {
            id: 'prob-10-4-3',
            number: '10.15',
            title: 'Hydrogen Atom Ground State via Exponential Ansatz',
            difficulty: 'Standard',
            promptTex: String.raw`In atomic units, the $s$-wave Hydrogen Hamiltonian is $\hat{H} = -\dfrac{1}{2}\nabla^2 - \dfrac{1}{r}$. Using $\psi(r) = e^{-\alpha r}$ ($\alpha > 0$) and volume element $4\pi r^2\,dr$, compute $E(\alpha)$ and find the optimal $\alpha_*$ and $E_{\min}$.`,
            hintTex: String.raw`Recall $\int_0^\infty r^n e^{-2\alpha r}\,dr = n! / (2\alpha)^{n+1}$ and integrate $\langle -\nabla^2 \rangle = \langle |\nabla\psi|^2 \rangle$ by parts.`,
            solutionTex: String.raw`Computing radial integrals via $\int_0^\infty r^n e^{-2\alpha r}\,dr = n!/(2\alpha)^{n+1}$:
$$\langle \psi | \psi \rangle = 4\pi \int_0^\infty r^2 e^{-2\alpha r}\,dr = \dfrac{\pi}{\alpha^3}, \qquad \langle \psi | \dfrac{1}{r} | \psi \rangle = 4\pi \int_0^\infty r e^{-2\alpha r}\,dr = \dfrac{\pi}{\alpha^2}.$$
For the kinetic term, $|\nabla\psi|^2 = (\psi'(r))^2 = \alpha^2 e^{-2\alpha r}$, so $\langle \hat{T} \rangle = \dfrac{1}{2}\alpha^2$. Dividing by $\langle \psi|\psi \rangle$ yields
$$E(\alpha) = \dfrac{1}{2}\alpha^2 - \alpha.$$
Setting $E'(\alpha) = \alpha - 1 = 0$ gives $\alpha_* = 1\text{ a.u.}$ and $E_{\min} = -\dfrac{1}{2}\text{ Ha}$, matching the exact $1s$ orbital.`,
          },
          {
            id: 'prob-10-4-4',
            number: '10.16',
            title: 'Anharmonic Quartic Quantum Oscillator',
            difficulty: 'Standard',
            promptTex: String.raw`The 1D quartic anharmonic oscillator $\hat{H} = -\dfrac{1}{2}\dfrac{d^2}{dx^2} + \dfrac{1}{2}x^4$ has no closed-form analytical solution. Apply the Gaussian trial $\psi(x) = e^{-\alpha x^2}$ to derive an upper bound $E_{\min}$ on its ground-state energy.`,
            hintTex: String.raw`Evaluate the fourth Gaussian moment $\langle x^4 \rangle = \dfrac{3}{16\alpha^2}$ and minimize $E(\alpha)$.`,
            solutionTex: String.raw`From the Gaussian kinetic expectation value $\langle \hat{T} \rangle = \dfrac{1}{2}\alpha$ and the fourth moment $\langle x^4 \rangle = \dfrac{\int_{-\infty}^{\infty} x^4 e^{-2\alpha x^2}\,dx}{\int_{-\infty}^{\infty} e^{-2\alpha x^2}\,dx} = \dfrac{3}{16\alpha^2}$, the Rayleigh quotient is
$$E(\alpha) = \dfrac{1}{2}\alpha + \dfrac{1}{2}\left(\dfrac{3}{16\alpha^2}\right) = \dfrac{1}{2}\alpha + \dfrac{3}{32\alpha^2}.$$
Differentiating and setting $E'(\alpha) = 0$:
$$\dfrac{1}{2} - \dfrac{3}{16\alpha^3} = 0 \implies \alpha_* = \left(\dfrac{3}{8}\right)^{1/3} \approx 0.7211.$$
Evaluating $E(\alpha_*)$ gives the variational upper bound
$$E_{\min} = \dfrac{3}{4}\left(\dfrac{3}{8}\right)^{1/3} \approx 0.5408\text{ a.u.},$$
only $2.0\%$ above the exact numerical eigenvalue $E_0 \approx 0.5302\text{ a.u.}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Variational Theorem (Rayleigh Quotient)',
            formulaTex: String.raw`E[\psi] = \dfrac{\langle \psi | \hat{H} | \psi \rangle}{\langle \psi | \psi \rangle} \ge E_0`,
            conditionNote: String.raw`Upper bound to exact ground-state energy; first-order error $\delta\psi$ produces only $O(\delta^2)$ error in $E[\psi]$`,
          },
          {
            name: 'Linear Rayleigh–Ritz Secular Equation',
            formulaTex: String.raw`\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}, \qquad H_{ij} = \langle \phi_i | \hat{H} | \phi_j \rangle, \quad S_{ij} = \langle \phi_i | \phi_j \rangle`,
            conditionNote: String.raw`Sorted roots of $\det(\mathbf{H} - E\mathbf{S}) = 0$ satisfy $\tilde{E}_k \ge E_k$ for ground and excited states`,
          },
          {
            name: 'Kinetic Integration-by-Parts Identity',
            formulaTex: String.raw`\left\langle \psi \middle| -\dfrac{\hbar^2}{2m}\nabla^2 \middle| \psi \right\rangle = \dfrac{\hbar^2}{2m}\int |\nabla\psi|^2\,d\tau`,
            conditionNote: String.raw`Computes trial kinetic integrals cleanly when $\psi$ vanishes at walls or infinity`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to divide by $\langle \psi | \psi \rangle$ when the trial wavefunction $\psi(\mathbf{r}; \alpha)$ is unnormalized.`,
          String.raw`Evaluating $-\nabla^2\psi$ pointwise on functions with slope discontinuities or boundary cusps instead of using the symmetric gradient integral $\int |\nabla\psi|^2\,d\tau$ (or verifying boundary vanishing).`,
          String.raw`Assuming the Variational Theorem bounds excited states for arbitrary single trial functions (excited-state upper bounds hold only when $\psi$ is strictly orthogonal to all lower exact eigenstates or obtained via the full linear Rayleigh–Ritz matrix $\mathbf{H}\mathbf{c} = E\mathbf{S}\mathbf{c}$).`,
        ],
      },
    ],
  };

export default chapter;
