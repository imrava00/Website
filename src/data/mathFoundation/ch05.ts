import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 5,
    title: 'Partial Differentiation',
    subtitle:
      'Total differentials, exactness and Maxwell relations, multivariable chain rules, Jacobians, and Lagrange multipliers.',
    sections: [
      {
        id: '5-1',
        chapterNumber: 5,
        sectionCode: '5.1',
        title: 'Partial Derivatives, Total Differentials, Exactness, and Maxwell Relations',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['4-1', '1-4'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'State functions (U, H, A, G), Euler reciprocity, and Maxwell relations.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Kinetic Theory',
            context: 'Ideal and van der Waals equations of state and internal pressure derivatives.',
          },
        ],
        learningObjectives: [
          String.raw`Compute first-order and mixed higher-order partial derivatives while explicitly tracking held-constant variables such as $\left(\dfrac{\partial U}{\partial T}\right)_V$ versus $\left(\dfrac{\partial U}{\partial T}\right)_P$.`,
          String.raw`Construct the total differential $df$ and linear tangent-plane approximation for experimental error propagation in physical laws.`,
          String.raw`Distinguish exact state differentials ($dU, dH, dA, dG$) from path-dependent inexact differentials ($\delta q, \delta w$) using Clairaut's equality of mixed partials (Euler reciprocity) and integrating factors.`,
          String.raw`Derive all four thermodynamic Maxwell relations directly from the fundamental thermodynamic differential identities.`,
        ],
        overviewTex: String.raw`Physical quantities almost never depend on a single control variable: pressure $P(V, T, n)$ depends on volume, temperature, and amount of substance; reaction rate $k(A, E_a, T)$ depends on pre-exponential factor, barrier height, and temperature; and potential energy surfaces depend on many nuclear coordinates. **Partial differentiation** extends single-variable calculus to multivariable functions by varying one coordinate at a time while holding all other independent coordinates strictly fixed.

In thermodynamics and physical chemistry, holding different variables constant changes the physical meaning and numerical value of a derivative completely, motivating the mandatory subscript notation $\left(\dfrac{\partial U}{\partial T}\right)_V \neq \left(\dfrac{\partial U}{\partial T}\right)_P$. Even more fundamentally, testing whether a differential form $M\,dx + N\,dy$ satisfies **Euler's reciprocity criterion** $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$ separates path-independent state functions (like $U, H, S, G$) from path-dependent transfers (heat $\delta q$ and work $\delta w$) and yields the thermodynamic **Maxwell relations**.`,
        lectureBlocks: [
          {
            id: '5-1-partials-differential',
            heading: 'Partial Derivatives, Subscripts, and the Total Differential',
            bodyTex: String.raw`For a smooth function $f(x, y)$ on an open domain in $\mathbb{R}^2$, the first-order **partial derivatives** measure directional rates of change along the coordinate axes:
$$\left(\dfrac{\partial f}{\partial x}\right)_y = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x, y) - f(x, y)}{\Delta x}, \qquad \left(\dfrac{\partial f}{\partial y}\right)_x = \lim_{\Delta y \to 0} \dfrac{f(x, y + \Delta y) - f(x, y)}{\Delta y}.$$
Subscripts remind us which variables are held constant, which is crucial whenever multiple equations of state relate variables such as $P, V, T, S$.

When $x$ and $y$ both change simultaneously by small increments $\Delta x = dx$ and $\Delta y = dy$, the tangent-plane linear approximation gives the **total differential**:
$$df = \left(\dfrac{\partial f}{\partial x}\right)_y dx + \left(\dfrac{\partial f}{\partial y}\right)_x dy, \qquad \Delta f = f(x + \Delta x, y + \Delta y) - f(x, y) \approx df.$$
Dividing $df$ by $f$ converts absolute changes into **relative (fractional) uncertainties**: for any product/quotient law $f = C\,x^a y^b$, taking $\ln f$ first gives $\dfrac{df}{f} = a\,\dfrac{dx}{x} + b\,\dfrac{dy}{y}$.

\begin{theorem}[Clairaut–Schwarz Equality of Mixed Partials]
If $f(x, y)$ has continuous second-order partial derivatives $f_{xy}$ and $f_{yx}$ on an open neighborhood of $(x_0, y_0)$, then the order of differentiation commutes:
$$\dfrac{\partial}{\partial y}\!\left(\dfrac{\partial f}{\partial x}\right)_y = \dfrac{\partial}{\partial x}\!\left(\dfrac{\partial f}{\partial y}\right)_x, \qquad \text{or concisely } f_{xy}(x_0, y_0) = f_{yx}(x_0, y_0).$$
\end{theorem}`,
          },
          {
            id: '5-1-exactness-path',
            heading: 'Exact vs. Inexact Differentials and Integrating Factors',
            bodyTex: String.raw`Consider a general first-order differential form (Pfaffian form) in two variables:
$$\delta\omega = M(x, y)\,dx + N(x, y)\,dy.$$
We say $\delta\omega$ is an **exact differential** if there exists a single-valued potential (state function) $\phi(x, y)$ such that $\delta\omega = d\phi = \phi_x\,dx + \phi_y\,dy$. Whenever $\delta\omega = d\phi$ is exact, its line integral between two endpoints $A$ and $B$ depends *only* on the endpoints and vanishes around every closed cycle:
$$\int_A^B d\phi = \phi(B) - \phi(A), \qquad \oint d\phi = 0.$$
By Clairaut's theorem ($\phi_{xy} = \phi_{yx}$), exactness immediately implies the **Euler reciprocity condition** $\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}$. Conversely, on a simply connected domain (no holes), Euler's test is both necessary and sufficient:

\begin{theorem}[Euler Criterion & Potential Reconstruction]
Let $M(x, y)$ and $N(x, y)$ be continuously differentiable on a simply connected open region $D \subseteq \mathbb{R}^2$. Then $M\,dx + N\,dy$ is an exact differential $d\phi$ on $D$ if and only if
$$\left(\dfrac{\partial M}{\partial y}\right)_x = \left(\dfrac{\partial N}{\partial x}\right)_y \quad \text{everywhere on } D.$$
When this test passes, integrate $\phi(x, y) = \displaystyle\int M(x, y)\,dx + g(y)$ and solve $g'(y) = N(x, y) - \dfrac{\partial}{\partial y}\displaystyle\int M(x, y)\,dx$ to recover the state function $\phi(x, y)$.
\end{theorem}

If $\dfrac{\partial M}{\partial y} \neq \dfrac{\partial N}{\partial x}$, the form $\delta\omega$ is **inexact** and path-dependent: $\oint \delta\omega \neq 0$. In thermodynamics, reversible heat $\delta q_{\mathrm{rev}} = dU + P\,dV = C_V\,dT + \dfrac{nRT}{V}\,dV$ is inexact because $\dfrac{\partial C_V}{\partial V} = 0 \neq \dfrac{nR}{V} = \dfrac{\partial}{\partial T}\!\left(\dfrac{nRT}{V}\right)$. Multiplying an inexact two-variable differential by a suitable **integrating factor** $\mu(x, y)$ restores exactness: dividing $\delta q_{\mathrm{rev}}$ by $\mu^{-1} = T$ yields entropy,
$$dS = \dfrac{\delta q_{\mathrm{rev}}}{T} = \dfrac{C_V}{T}\,dT + \dfrac{nR}{V}\,dV, \qquad \dfrac{\partial}{\partial V}\!\left(\dfrac{C_V}{T}\right) = 0 = \dfrac{\partial}{\partial T}\!\left(\dfrac{nR}{V}\right),$$
making $S(T, V)$ a true thermodynamic state function.`,
          },
          {
            id: '5-1-maxwell',
            heading: 'Thermodynamic State Potentials and Maxwell Relations',
            bodyTex: String.raw`Combining the First and Second Laws of thermodynamics for a reversible closed system ($P$-$V$ work only) gives the four exact **fundamental differential equations** corresponding to internal energy $U(S, V)$, enthalpy $H(S, P) = U + PV$, Helmholtz free energy $A(T, V) = U - TS$, and Gibbs free energy $G(T, P) = H - TS$:
\begin{align*}
dU &= T\,dS - P\,dV \quad &\Longrightarrow& \quad T = \left(\dfrac{\partial U}{\partial S}\right)_V, \quad -P = \left(\dfrac{\partial U}{\partial V}\right)_S, \\
dH &= T\,dS + V\,dP \quad &\Longrightarrow& \quad T = \left(\dfrac{\partial H}{\partial S}\right)_P, \quad V = \left(\dfrac{\partial H}{\partial P}\right)_S, \\
dA &= -S\,dT - P\,dV \quad &\Longrightarrow& \quad -S = \left(\dfrac{\partial A}{\partial T}\right)_V, \quad -P = \left(\dfrac{\partial A}{\partial V}\right)_T, \\
dG &= -S\,dT + V\,dP \quad &\Longrightarrow& \quad -S = \left(\dfrac{\partial G}{\partial T}\right)_P, \quad V = \left(\dfrac{\partial G}{\partial P}\right)_T.
\end{align*}
Applying Euler reciprocity ($\phi_{xy} = \phi_{yx}$) to each of these four exact differentials immediately produces the four classical **Maxwell relations**:
\begin{align*}
\text{From } dU:\quad \left(\dfrac{\partial T}{\partial V}\right)_S &= -\left(\dfrac{\partial P}{\partial S}\right)_V, \qquad
&\text{From } dH:\quad \left(\dfrac{\partial T}{\partial P}\right)_S &= \left(\dfrac{\partial V}{\partial S}\right)_P, \\
\text{From } dA:\quad \left(\dfrac{\partial S}{\partial V}\right)_T &= \left(\dfrac{\partial P}{\partial T}\right)_V, \qquad
&\text{From } dG:\quad \left(\dfrac{\partial S}{\partial P}\right)_T &= -\left(\dfrac{\partial V}{\partial T}\right)_P.
\end{align*}
Notice why these identities are indispensable in the laboratory: entropy derivatives like $\left(\dfrac{\partial S}{\partial V}\right)_T$ and $\left(\dfrac{\partial S}{\partial P}\right)_T$ cannot be read off a pressure gauge directly, yet the Maxwell relations convert them into measurable equation-of-state slopes $\left(\dfrac{\partial P}{\partial T}\right)_V$ and $-\left(\dfrac{\partial V}{\partial T}\right)_P$.`,
          },
        ],
        visualId: 'partial-total-exactness',
        workedExamples: [
          {
            id: 'ex-5-1-1',
            number: 'Example 5.1.1',
            title: String.raw`Total Differential & Error Propagation for Gas Density`,
            promptTex: String.raw`An ideal gas of molar mass $M$ obeys $\rho(P, T) = \dfrac{P M}{R T}$.
(a) Derive the exact total differential $d\rho$ and the fractional uncertainty formula $\dfrac{d\rho}{\rho}$.
(b) Estimate the maximum fractional error and linear change in $\rho$ if $P = 1.00 \pm 0.02\ \text{atm}$ and $T = 300 \pm 3\ \text{K}$.`,
            stepsNote: String.raw`Compute $(\partial \rho / \partial P)_T$ and $(\partial \rho / \partial T)_P$ first, then divide by $\rho$ to reveal dimensionless relative errors.`,
            solutionTex: String.raw`\textbf{Part (a): Total differential and fractional change.}
Differentiating $\rho = \dfrac{PM}{RT}$ partially with respect to $P$ and $T$:
$$\left(\dfrac{\partial \rho}{\partial P}\right)_T = \dfrac{M}{R T}, \qquad \left(\dfrac{\partial \rho}{\partial T}\right)_P = -\dfrac{P M}{R T^2}.$$
Hence the total differential is
$$d\rho = \dfrac{M}{R T}\,dP - \dfrac{P M}{R T^2}\,dT.$$
Dividing both sides by $\rho = \dfrac{PM}{RT}$ cancels $M, R, P, T$ cleanly:
$$\dfrac{d\rho}{\rho} = \dfrac{dP}{P} - \dfrac{dT}{T}.$$

\textbf{Part (b): Worst-case linear uncertainty bound.}
Here $\left|\dfrac{\Delta P}{P}\right| = \dfrac{0.02}{1.00} = 0.020$ ($2.0\%$) and $\left|\dfrac{\Delta T}{T}\right| = \dfrac{3}{300} = 0.010$ ($1.0\%$). Because $\Delta P$ and $\Delta T$ can push $\rho$ in the same direction (higher $P$, lower $T$), the worst-case linear error bound adds their magnitudes:
$$\left|\dfrac{\Delta \rho}{\rho}\right|_{\max} \approx \left|\dfrac{\Delta P}{P}\right| + \left|\dfrac{\Delta T}{T}\right| = 0.020 + 0.010 = 0.030 \quad (3.0\%).$$
(If errors in $P$ and $T$ are statistically independent, quadrature gives $\sigma_\rho/\rho = \sqrt{0.020^2 + 0.010^2} \approx 2.24\%$.)`,
          },
          {
            id: 'ex-5-1-2',
            number: 'Example 5.1.2',
            title: String.raw`Testing Exactness, Finding Potentials, and Integrating Factors`,
            promptTex: String.raw`Determine whether each differential form is exact on $\mathbb{R}^2$:
(a) $\omega_1 = (2xy + e^x)\,dx + (x^2 + 3y^2)\,dy$; if exact, find the state function $\phi(x, y)$ such that $\omega_1 = d\phi$.
(b) $\omega_2 = y\,dx - x\,dy$; show it is inexact and verify that $\mu(x) = \dfrac{1}{x^2}$ ($x \neq 0$) converts it into an exact differential.`,
            solutionTex: String.raw`\textbf{Part (a): Euler test and potential reconstruction for $\omega_1$.}
Identify $M = 2xy + e^x$ and $N = x^2 + 3y^2$. Compute the cross partials:
$$\dfrac{\partial M}{\partial y} = 2x, \qquad \dfrac{\partial N}{\partial x} = 2x.$$
Since $M_y = N_x$ everywhere on $\mathbb{R}^2$, $\omega_1$ is **exact**. Integrate $M$ partially with respect to $x$:
$$\phi(x, y) = \int (2xy + e^x)\,dx = x^2 y + e^x + g(y).$$
Differentiate with respect to $y$ and match against $N$:
$$\dfrac{\partial \phi}{\partial y} = x^2 + g'(y) = x^2 + 3y^2 \implies g'(y) = 3y^2 \implies g(y) = y^3 + C.$$
Thus $\phi(x, y) = x^2 y + e^x + y^3 + C$.

\textbf{Part (b): Inexactness of $\omega_2$ and integrating factor.}
For $\omega_2 = y\,dx - x\,dy$, $M_y = 1 \neq -1 = N_x$, so $\omega_2$ is **inexact** (around the unit circle, $\oint (y\,dx - x\,dy) = -2\pi \neq 0$). Multiplying by $\mu(x) = \dfrac{1}{x^2}$ for $x \neq 0$ yields
$$\dfrac{\omega_2}{x^2} = \dfrac{y}{x^2}\,dx - \dfrac{1}{x}\,dy,$$
which now satisfies $\dfrac{\partial}{\partial y}\!\left(\dfrac{y}{x^2}\right) = \dfrac{1}{x^2} = \dfrac{\partial}{\partial x}\!\left(-\dfrac{1}{x}\right)$ and equals $-d\!\left(\dfrac{y}{x}\right)$.`,
          },
          {
            id: 'ex-5-1-3',
            number: 'Example 5.1.3',
            title: String.raw`Internal Pressure $(\partial U/\partial V)_T$ of a van der Waals Gas`,
            promptTex: String.raw`Use $dU = T\,dS - P\,dV$ and an appropriate Maxwell relation to prove the thermodynamic equation of state
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P,$$
and evaluate the molar internal pressure $\left(\dfrac{\partial U_m}{\partial V_m}\right)_T$ for a van der Waals gas $\left(P + \dfrac{a}{V_m^2}\right)(V_m - b) = RT$.`,
            solutionTex: String.raw`\textbf{Step 1: Divide $dU = T\,dS - P\,dV$ along an isotherm ($dT = 0$).}
Treating $U$ and $S$ as functions of $(T, V)$ and dividing by $dV$ while holding $T$ fixed yields:
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial S}{\partial V}\right)_T - P.$$

\textbf{Step 2: Apply the Helmholtz Maxwell relation.}
From $dA = -S\,dT - P\,dV$, equality of mixed partials gives $\left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V$. Substituting this eliminates entropy completely:
$$\left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P.$$

\textbf{Step 3: Evaluate for the van der Waals equation of state.}
Solving for $P$ gives $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$, so at fixed molar volume $V_m$:
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m} = \dfrac{R}{V_m - b}.$$
Substituting back produces the classic result:
$$\left(\dfrac{\partial U_m}{\partial V_m}\right)_T = T\left(\dfrac{R}{V_m - b}\right) - \left(\dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}\right) = \dfrac{a}{V_m^2}.$$
For an ideal gas ($a = 0$), $\left(\dfrac{\partial U_m}{\partial V_m}\right)_T = 0$ (Joule's law); for real attractive forces ($a > 0$), expanding a gas isothermally increases $U_m$ because work must be done against intermolecular attraction.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-1-1',
            number: '5.1.1',
            title: String.raw`Mixed Partial Derivatives and Clairaut Symmetry`,
            difficulty: 'Foundational',
            promptTex: String.raw`For $f(x, y) = e^{-2x}\cos(3y) + x^2 y$, compute $f_x$, $f_y$, $f_{xx}$, $f_{yy}$, and verify directly that $f_{xy} = f_{yx}$.`,
            hintTex: String.raw`Treat $y$ as a constant when differentiating with respect to $x$, and vice versa.`,
            solutionTex: String.raw`First partials:
$$f_x = -2e^{-2x}\cos(3y) + 2xy, \qquad f_y = -3e^{-2x}\sin(3y) + x^2.$$
Pure second partials:
$$f_{xx} = 4e^{-2x}\cos(3y) + 2y, \qquad f_{yy} = -9e^{-2x}\cos(3y).$$
Mixed partials computed in both orders:
\begin{align*}
f_{xy} = \dfrac{\partial}{\partial y}\!\bigl(-2e^{-2x}\cos(3y) + 2xy\bigr) &= 6e^{-2x}\sin(3y) + 2x, \\
f_{yx} = \dfrac{\partial}{\partial x}\!\bigl(-3e^{-2x}\sin(3y) + x^2\bigr) &= 6e^{-2x}\sin(3y) + 2x,
\end{align*}
confirming $f_{xy} = f_{yx}$.`,
          },
          {
            id: 'prob-5-1-2',
            number: '5.1.2',
            title: String.raw`Thermodynamic Sensitivity of the Arrhenius Rate Constant`,
            difficulty: 'Standard',
            promptTex: String.raw`The Arrhenius rate law is $k(A, E_a, T) = A\,e^{-E_a / (RT)}$. Derive the relative differential $\dfrac{dk}{k}$ in terms of $\dfrac{dA}{A}$, $dE_a$, and $\dfrac{dT}{T}$. Then estimate the fractional error $\left|\dfrac{\Delta k}{k}\right|$ induced solely by a temperature uncertainty $\Delta T = \pm 1\ \text{K}$ at $T = 300\ \text{K}$ when $E_a = 50.0\ \text{kJ mol}^{-1}$ ($R = 8.3145\ \text{J mol}^{-1}\text{K}^{-1}$).`,
            hintTex: String.raw`Take $\ln k = \ln A - \dfrac{E_a}{R T}$ before taking the total differential.`,
            solutionTex: String.raw`Taking the natural logarithm simplifies products and exponentials:
$$\ln k = \ln A - \dfrac{E_a}{R T}.$$
Taking the total differential gives:
$$\dfrac{dk}{k} = \dfrac{dA}{A} - \dfrac{dE_a}{RT} + \dfrac{E_a}{RT}\dfrac{dT}{T}.$$
When $A$ and $E_a$ are fixed ($dA = dE_a = 0$), $\dfrac{E_a}{RT} = \dfrac{50{,}000}{8.3145 \times 300} \approx 20.05$, so a $\pm 1\ \text{K}$ uncertainty ($\left|\Delta T/T\right| = 1/300$) amplifies twentyfold:
$$\left|\dfrac{\Delta k}{k}\right| \approx 20.05 \times \dfrac{1}{300} \approx 0.0668 \quad (\pm 6.7\%).$$`,
          },
          {
            id: 'prob-5-1-3',
            number: '5.1.3',
            title: String.raw`Exact Differential Path Integral`,
            difficulty: 'Standard',
            promptTex: String.raw`Verify that $\delta\omega = (3x^2 y - \sin x)\,dx + (x^3 + 2y)\,dy$ is exact on $\mathbb{R}^2$, recover its potential $\phi(x, y)$, and evaluate $\displaystyle\int_{(0,0)}^{(\pi, 2)} \delta\omega$ along any smooth curve connecting $(0, 0)$ to $(\pi, 2)$.`,
            hintTex: String.raw`Check $M_y = N_x$ first; then evaluate $\phi(\pi, 2) - \phi(0, 0)$ without parameterizing a curve.`,
            solutionTex: String.raw`With $M = 3x^2 y - \sin x$ and $N = x^3 + 2y$:
$$\dfrac{\partial M}{\partial y} = 3x^2 = \dfrac{\partial N}{\partial x},$$
so $\delta\omega = d\phi$ is exact. Integrating $M$ with respect to $x$ gives $\phi(x, y) = x^3 y + \cos x + g(y)$, and matching $\phi_y = x^3 + g'(y) = x^3 + 2y$ gives $g'(y) = 2y \implies g(y) = y^2 + C$. Hence $\phi(x, y) = x^3 y + \cos x + y^2$.
By path independence:
$$\int_{(0,0)}^{(\pi, 2)} \delta\omega = \phi(\pi, 2) - \phi(0, 0) = \bigl(2\pi^3 + \cos\pi + 4\bigr) - (0 + \cos 0 + 0) = 2\pi^3 + 2.$$`,
          },
          {
            id: 'prob-5-1-4',
            number: '5.1.4',
            title: String.raw`Isothermal Enthalpy-Pressure Slope (Joule–Thomson Numerator)`,
            difficulty: 'Derivation',
            promptTex: String.raw`Starting from $dH = T\,dS + V\,dP$ and the Gibbs free energy differential $dG = -S\,dT + V\,dP$, prove the thermodynamic identity
$$\left(\dfrac{\partial H}{\partial P}\right)_T = V - T\left(\dfrac{\partial V}{\partial T}\right)_P,$$
and verify that $\left(\dfrac{\partial H}{\partial P}\right)_T = 0$ for an ideal gas ($PV = nRT$).`,
            solutionTex: String.raw`Dividing $dH = T\,dS + V\,dP$ by $dP$ along an isotherm ($dT = 0$) gives:
$$\left(\dfrac{\partial H}{\partial P}\right)_T = T\left(\dfrac{\partial S}{\partial P}\right)_T + V.$$
Applying Clairaut's equality of mixed partials to $dG = -S\,dT + V\,dP$ yields the fourth Maxwell relation:
$$\left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P.$$
Substituting this back into the enthalpy slope gives:
$$\left(\dfrac{\partial H}{\partial P}\right)_T = V - T\left(\dfrac{\partial V}{\partial T}\right)_P.$$
For an ideal gas, $V = \dfrac{nRT}{P} \implies \left(\dfrac{\partial V}{\partial T}\right)_P = \dfrac{nR}{P}$, so $V - T\left(\dfrac{nR}{P}\right) = 0$: ideal-gas enthalpy depends only on temperature and experiences zero Joule–Thomson cooling.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Total Differential & Tangent Plane',
            formulaTex: String.raw`\displaystyle df = \left(\dfrac{\partial f}{\partial x}\right)_y dx + \left(\dfrac{\partial f}{\partial y}\right)_x dy`,
            conditionNote: String.raw`Requires continuous partials; $\Delta f \approx df$ for small increments`,
          },
          {
            name: 'Relative Error Propagation',
            formulaTex: String.raw`\displaystyle f = C\,x^a y^b \implies \dfrac{df}{f} = a\dfrac{dx}{x} + b\dfrac{dy}{y}`,
            conditionNote: String.raw`Sum absolute magnitudes for worst-case linear bound`,
          },
          {
            name: 'Euler Exactness Criterion',
            formulaTex: String.raw`\displaystyle M\,dx + N\,dy = d\phi \iff \left(\dfrac{\partial M}{\partial y}\right)_x = \left(\dfrac{\partial N}{\partial x}\right)_y`,
            conditionNote: String.raw`Holds on simply connected domains with $C^1$ coefficients`,
          },
          {
            name: 'Integrating Factor for Entropy',
            formulaTex: String.raw`\displaystyle dS = \dfrac{\delta q_{\mathrm{rev}}}{T}`,
            conditionNote: String.raw`$1/T$ converts inexact heat $\delta q_{\mathrm{rev}}$ into exact state function $S$`,
          },
          {
            name: 'The Four Maxwell Relations',
            formulaTex: String.raw`\displaystyle \begin{aligned} \left(\dfrac{\partial T}{\partial V}\right)_S &= -\left(\dfrac{\partial P}{\partial S}\right)_V, & \left(\dfrac{\partial T}{\partial P}\right)_S &= \left(\dfrac{\partial V}{\partial S}\right)_P, \\ \left(\dfrac{\partial S}{\partial V}\right)_T &= \left(\dfrac{\partial P}{\partial T}\right)_V, & \left(\dfrac{\partial S}{\partial P}\right)_T &= -\left(\dfrac{\partial V}{\partial T}\right)_P \end{aligned}`,
            conditionNote: String.raw`Derived directly from Clairaut's theorem on $dU, dH, dA, dG$`,
          },
        ],
        commonMistakes: [
          String.raw`Omitting subscripts in thermodynamics and treating $\left(\dfrac{\partial U}{\partial T}\right)_V$ ($= C_V$) as equal to $\left(\dfrac{\partial U}{\partial T}\right)_P$.`,
          String.raw`Reversing the order of derivatives in Euler's test: checking $M_x = N_y$ instead of $M_y = N_x$.`,
          String.raw`Forgetting the arbitrary function $g(y)$ (writing only $+ C$) when integrating $\phi = \int M\,dx$ to reconstruct a potential.`,
          String.raw`Assuming $\oint \delta q_{\mathrm{rev}} = 0$ around a cyclic thermodynamic process; heat and work are path-dependent, and only state functions ($U, H, S, A, G$) have zero cyclic integrals.`,
        ],
      },
      {
        id: '5-2',
        chapterNumber: 5,
        sectionCode: '5.2',
        title: 'Multivariable Chain Rule, Implicit Differentiation, and Cyclic Identities',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-1', '4-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Thermodynamic cyclic rule (dP/dT)_V (dT/dV)_P (dV/dP)_T = -1 and Legendre transforms.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Oscillator',
            context: 'Transforming two-body kinetic energy into center-of-mass and reduced-mass bond coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Apply the first- and second-order multivariable chain rules along parameterized trajectories and under orthogonal coordinate transformations such as the 2D polar Laplacian.`,
          String.raw`Compute partial derivatives of implicitly defined surfaces $F(x, y, z) = 0$ directly without solving explicitly for $z(x, y)$.`,
          String.raw`Derive and apply the reciprocal and triple-product cyclic identities $\left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = -1$ to real equations of state.`,
          String.raw`Construct Legendre transformations systematically to switch natural independent variables between $U, H, A$, and $G$.`,
        ],
        overviewTex: String.raw`In real experiments and quantum calculations, the variables in which a law is simplest are rarely the variables we directly control. Quantum wavefunctions separate cleanly in polar or center-of-mass coordinates rather than raw Cartesian coordinates; thermodynamic laws start naturally in $(S, V)$, whereas benchtop reactors run at controlled $(T, P)$; and equations of state like van der Waals relate $P, V, T$ through an implicit relation $F(P, V, T) = 0$ that cannot be inverted smoothly near a phase transition.

The **multivariable chain rule**, **implicit differentiation**, **cyclic triple-product identity**, and **Legendre transformations** provide the exact algebraic machinery for changing independent variables cleanly without losing track of held-constant constraints.`,
        lectureBlocks: [
          {
            id: '5-2-chain-rule',
            heading: 'Multivariable Chain Rule and Second-Order Coordinate Transformations',
            bodyTex: String.raw`Suppose $f(x, y)$ is differentiable and the arguments $x = x(u, v)$, $y = y(u, v)$ themselves depend smoothly on new coordinates $(u, v)$. Substituting into the total differential $df = f_x\,dx + f_y\,dy$ and expanding $dx = x_u\,du + x_v\,dv$, $dy = y_u\,du + y_v\,dv$ gives the **multivariable chain rule**:
$$\left(\dfrac{\partial f}{\partial u}\right)_v = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial u}\right)_v + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial u}\right)_v, \qquad \left(\dfrac{\partial f}{\partial v}\right)_u = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial v}\right)_u + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial v}\right)_u.$$
Along a single-parameter curve $(x(t), y(t))$, this specializes to the total time derivative $\dfrac{df}{dt} = \dfrac{\partial f}{\partial x}\dfrac{dx}{dt} + \dfrac{\partial f}{\partial y}\dfrac{dy}{dt} = \nabla f \cdot \mathbf{v}(t)$.

Notice an essential operational rule for **differential operators** in physics and quantum chemistry: we write the operator transformation explicitly,
$$\dfrac{\partial}{\partial x} = \left(\dfrac{\partial u}{\partial x}\right)_y \dfrac{\partial}{\partial u} + \left(\dfrac{\partial v}{\partial x}\right)_y \dfrac{\partial}{\partial v},$$
and apply it *twice* with the product rule whenever converting second-order operators such as the kinetic-energy Laplacian $\nabla^2 = \partial_{xx} + \partial_{yy}$ into polar or internal molecular coordinates.`,
          },
          {
            id: '5-2-implicit-cyclic',
            heading: 'Implicit Differentiation and the Cyclic Triple-Product Rule',
            bodyTex: String.raw`Suppose three physical variables $(x, y, z)$ satisfy a single smooth constraint $F(x, y, z) = 0$ (such as an equation of state $F(P, V, T) = 0$), leaving two independent degrees of freedom. Taking the total differential along the surface gives
$$dF = F_x\,dx + F_y\,dy + F_z\,dz = 0.$$
Holding $y$ constant ($dy = 0$) immediately yields the **implicit partial derivative** (valid whenever $F_z \neq 0$):
$$\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z} = -\dfrac{(\partial F/\partial x)_{y,z}}{(\partial F/\partial z)_{x,y}}.$$
Permuting $x \to y \to z \to x$ cyclically produces two immediate consequences:

\begin{theorem}[Reciprocal and Cyclic Triple-Product Identities]
For any smooth surface $F(x, y, z) = 0$ with nonzero first partials $F_x, F_y, F_z \neq 0$:
\begin{enumerate}
  \item \textbf{Reciprocal Rule (same variable held constant):}
  $$\left(\dfrac{\partial x}{\partial y}\right)_z = \dfrac{1}{\left(\dfrac{\partial y}{\partial x}\right)_z}.$$
  \item \textbf{Cyclic Triple-Product Rule (Euler Chain Relation):}
  $$\left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = \left(-\dfrac{F_y}{F_x}\right)\left(-\dfrac{F_z}{F_y}\right)\left(-\dfrac{F_x}{F_z}\right) = -1.$$
\end{enumerate}
\end{theorem}
Notice the **minus sign** in the cyclic rule! Do not blindly cancel differentials as if they were ordinary fractions because each derivative holds a *different* third variable constant. Alternatively, setting $dz = \left(\dfrac{\partial z}{\partial x}\right)_y dx + \left(\dfrac{\partial z}{\partial y}\right)_x dy$ inside $dx = \left(\dfrac{\partial x}{\partial y}\right)_z dy + \left(\dfrac{\partial x}{\partial z}\right)_y dz$ gives $\left(\dfrac{\partial x}{\partial y}\right)_z + \left(\dfrac{\partial x}{\partial z}\right)_y\left(\dfrac{\partial z}{\partial y}\right)_x = 0$, which rearranges immediately to the $-1$ triple product.`,
          },
          {
            id: '5-2-legendre',
            heading: 'Legendre Transformations: Swapping Natural Variables',
            bodyTex: String.raw`In thermodynamics and analytical mechanics (Lagrangian $\leftrightarrow$ Hamiltonian), we frequently want to replace an inconvenient independent variable $x$ by its conjugate slope $p = \left(\dfrac{\partial f}{\partial x}\right)_y$. Simply substituting $x(p)$ loses information unless we subtract the product $p x$ via a **Legendre transform**:
$$g(p, y) = f - p\,x, \qquad p = \left(\dfrac{\partial f}{\partial x}\right)_y.$$
Taking the differential proves why $p$ and $y$ automatically become the new natural independent variables of $g$:
$$dg = df - p\,dx - x\,dp = \bigl(p\,dx + f_y\,dy\bigr) - p\,dx - x\,dp = -x\,dp + f_y\,dy.$$
Applying this systematic recipe to internal energy $dU = T\,dS - P\,dV$ generates the entire thermodynamic potential hierarchy without guessing signs:
\begin{align*}
\text{Swap } V \leftrightarrow -P:\quad H(S, P) &= U - (-P)V = U + PV \implies dH = T\,dS + V\,dP, \\
\text{Swap } S \leftrightarrow T:\quad A(T, V) &= U - T S \implies dA = -S\,dT - P\,dV, \\
\text{Swap both}:\quad G(T, P) &= U - TS + PV \implies dG = -S\,dT + V\,dP.
\end{align*}`,
          },
        ],
        visualId: 'chain-rule-cyclic-implicit',
        workedExamples: [
          {
            id: 'ex-5-2-1',
            number: 'Example 5.2.1',
            title: String.raw`Transforming the 2D Laplacian $\nabla^2 f$ to Polar Coordinates`,
            promptTex: String.raw`Given $x = r\cos\theta$, $y = r\sin\theta$ ($r > 0$), use the multivariable chain rule to express $\dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2}$ in polar coordinates $(r, \theta)$.`,
            stepsNote: String.raw`Invert to $r_x = \cos\theta$, $\theta_x = -\dfrac{\sin\theta}{r}$, $r_y = \sin\theta$, $\theta_y = \dfrac{\cos\theta}{r}$ first, then differentiate the operator $\partial_x$ carefully with the product rule.`,
            solutionTex: String.raw`\textbf{Step 1: First-order inverse partial derivatives.}
From $r^2 = x^2 + y^2$ and $\tan\theta = \dfrac{y}{x}$, differentiating implicitly gives:
$$r_x = \dfrac{x}{r} = \cos\theta, \quad r_y = \dfrac{y}{r} = \sin\theta, \quad \theta_x = -\dfrac{y}{r^2} = -\dfrac{\sin\theta}{r}, \quad \theta_y = \dfrac{x}{r^2} = \dfrac{\cos\theta}{r}.$$
Therefore the first-order differential operators are:
$$\partial_x = \cos\theta\,\partial_r - \dfrac{\sin\theta}{r}\,\partial_\theta, \qquad \partial_y = \sin\theta\,\partial_r + \dfrac{\cos\theta}{r}\,\partial_\theta.$$

\textbf{Step 2: Apply $\partial_x$ to $\partial_x f$ using the product rule.}
\begin{align*}
\dfrac{\partial^2 f}{\partial x^2} &= \left(\cos\theta\,\partial_r - \dfrac{\sin\theta}{r}\,\partial_\theta\right)\!\left(\cos\theta\,f_r - \dfrac{\sin\theta}{r}\,f_\theta\right) \\
&= \cos^2\theta\,f_{rr} - \dfrac{2\sin\theta\cos\theta}{r}\,f_{r\theta} + \dfrac{2\sin\theta\cos\theta}{r^2}\,f_\theta + \dfrac{\sin^2\theta}{r}\,f_r + \dfrac{\sin^2\theta}{r^2}\,f_{\theta\theta}.
\end{align*}
Similarly, replacing $\theta \to \theta - \dfrac{\pi}{2}$ (or applying $\partial_y$ to $\partial_y f$) gives:
$$\dfrac{\partial^2 f}{\partial y^2} = \sin^2\theta\,f_{rr} + \dfrac{2\sin\theta\cos\theta}{r}\,f_{r\theta} - \dfrac{2\sin\theta\cos\theta}{r^2}\,f_\theta + \dfrac{\cos^2\theta}{r}\,f_r + \dfrac{\cos^2\theta}{r^2}\,f_{\theta\theta}.$$

\textbf{Step 3: Sum $\partial_{xx}f + \partial_{yy}f$.}
Using $\cos^2\theta + \sin^2\theta = 1$, all cross terms cancel identically:
$$\nabla^2 f = \dfrac{\partial^2 f}{\partial x^2} + \dfrac{\partial^2 f}{\partial y^2} = \dfrac{\partial^2 f}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial f}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 f}{\partial \theta^2}.$$`,
          },
          {
            id: 'ex-5-2-2',
            number: 'Example 5.2.2',
            title: String.raw`Cyclic Triple-Product Identity for the van der Waals Equation`,
            promptTex: String.raw`Consider $F(P, V_m, T) = \left(P + \dfrac{a}{V_m^2}\right)(V_m - b) - RT = 0$. Compute $\left(\dfrac{\partial P}{\partial T}\right)_{V_m}$, $\left(\dfrac{\partial T}{\partial V_m}\right)_P$, and $\left(\dfrac{\partial V_m}{\partial P}\right)_T$ by implicit differentiation and verify the cyclic identity.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the three partials of $F(P, V_m, T)$.}
\begin{align*}
F_P &= V_m - b, \qquad F_T = -R, \\
F_{V_m} &= \left(P + \dfrac{a}{V_m^2}\right) - \dfrac{2a(V_m - b)}{V_m^3} = \dfrac{RT}{V_m - b} - \dfrac{2a(V_m - b)}{V_m^3}.
\end{align*}

\textbf{Step 2: Evaluate each cyclic slope via $-F_{\text{num}}/F_{\text{den}}$.}
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m} = -\dfrac{F_T}{F_P} = \dfrac{R}{V_m - b}, \qquad \left(\dfrac{\partial T}{\partial V_m}\right)_P = -\dfrac{F_{V_m}}{F_T} = \dfrac{F_{V_m}}{R}, \qquad \left(\dfrac{\partial V_m}{\partial P}\right)_T = -\dfrac{F_P}{F_{V_m}} = -\dfrac{V_m - b}{F_{V_m}}.$$

\textbf{Step 3: Multiply the three slopes.}
$$\left(\dfrac{\partial P}{\partial T}\right)_{V_m}\left(\dfrac{\partial T}{\partial V_m}\right)_P\left(\dfrac{\partial V_m}{\partial P}\right)_T = \left(\dfrac{R}{V_m - b}\right)\left(\dfrac{F_{V_m}}{R}\right)\left(-\dfrac{V_m - b}{F_{V_m}}\right) = -1.$$
Notice that at the gas–liquid critical point, $F_{V_m} = 0$, causing the isothermal compressibility $\kappa_T = -\dfrac{1}{V_m}(\partial V_m/\partial P)_T$ to diverge to $+\infty$.`,
          },
          {
            id: 'ex-5-2-3',
            number: 'Example 5.2.3',
            title: String.raw`Center-of-Mass & Reduced-Mass Transformation in Diatomic Quantum Mechanics`,
            promptTex: String.raw`Two particles of masses $m_1, m_2$ move in 1D with coordinates $x_1, x_2$. Define total mass $M = m_1 + m_2$, center-of-mass coordinate $R = \dfrac{m_1 x_1 + m_2 x_2}{M}$, and relative bond displacement $r = x_2 - x_1$. Prove that
$$\dfrac{1}{m_1}\dfrac{\partial^2 \psi}{\partial x_1^2} + \dfrac{1}{m_2}\dfrac{\partial^2 \psi}{\partial x_2^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \dfrac{1}{\mu}\dfrac{\partial^2 \psi}{\partial r^2}, \qquad \text{where } \dfrac{1}{\mu} = \dfrac{1}{m_1} + \dfrac{1}{m_2}.$$`,
            solutionTex: String.raw`\textbf{Step 1: Chain rule for first derivatives.}
Since $R_{x_1} = \dfrac{m_1}{M}$, $R_{x_2} = \dfrac{m_2}{M}$, $r_{x_1} = -1$, and $r_{x_2} = +1$:
$$\dfrac{\partial}{\partial x_1} = \dfrac{m_1}{M}\dfrac{\partial}{\partial R} - \dfrac{\partial}{\partial r}, \qquad \dfrac{\partial}{\partial x_2} = \dfrac{m_2}{M}\dfrac{\partial}{\partial R} + \dfrac{\partial}{\partial r}.$$

\textbf{Step 2: Square each constant-coefficient operator.}
$$\dfrac{1}{m_1}\dfrac{\partial^2}{\partial x_1^2} = \dfrac{m_1}{M^2}\dfrac{\partial^2}{\partial R^2} - \dfrac{2}{M}\dfrac{\partial^2}{\partial R\,\partial r} + \dfrac{1}{m_1}\dfrac{\partial^2}{\partial r^2},$$
$$\dfrac{1}{m_2}\dfrac{\partial^2}{\partial x_2^2} = \dfrac{m_2}{M^2}\dfrac{\partial^2}{\partial R^2} + \dfrac{2}{M}\dfrac{\partial^2}{\partial R\,\partial r} + \dfrac{1}{m_2}\dfrac{\partial^2}{\partial r^2}.$$

\textbf{Step 3: Add the two terms.}
The mixed derivative $\mp \dfrac{2}{M}\partial_{Rr}^2$ cancels identically, while $\dfrac{m_1 + m_2}{M^2} = \dfrac{1}{M}$:
$$\dfrac{1}{m_1}\dfrac{\partial^2 \psi}{\partial x_1^2} + \dfrac{1}{m_2}\dfrac{\partial^2 \psi}{\partial x_2^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \left(\dfrac{1}{m_1} + \dfrac{1}{m_2}\right)\dfrac{\partial^2 \psi}{\partial r^2} = \dfrac{1}{M}\dfrac{\partial^2 \psi}{\partial R^2} + \dfrac{1}{\mu}\dfrac{\partial^2 \psi}{\partial r^2},$$
separating overall molecular translation ($M$) from internal vibration ($\mu$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-2-1',
            number: '5.2.1',
            title: String.raw`Chain Rule Along a Decaying Spiral Trajectory`,
            difficulty: 'Foundational',
            promptTex: String.raw`Let $z = \ln(x^2 + y^2)$ along the inward spiral $x(t) = e^{-t}\cos t$, $y(t) = e^{-t}\sin t$. Compute $\dfrac{dz}{dt}$ using the multivariable chain rule and verify your answer by substituting $x(t), y(t)$ first.`,
            hintTex: String.raw`Keep $x$ and $y$ symbolic in $z_x$ and $z_y$, then substitute $x^2 + y^2 = e^{-2t}$ at the end.`,
            solutionTex: String.raw`Computing partials: $z_x = \dfrac{2x}{x^2+y^2}$, $z_y = \dfrac{2y}{x^2+y^2}$, and $x'(t) = -e^{-t}(\cos t + \sin t)$, $y'(t) = e^{-t}(\cos t - \sin t)$.
By the chain rule:
\begin{align*}
\dfrac{dz}{dt} &= \dfrac{2x\,x'(t) + 2y\,y'(t)}{x^2 + y^2} \\
&= \dfrac{2e^{-2t}\bigl[-\cos t(\cos t + \sin t) + \sin t(\cos t - \sin t)\bigr]}{e^{-2t}} \\
&= -2(\cos^2 t + \sin^2 t) = -2.
\end{align*}
Direct check: $z(t) = \ln(e^{-2t}) = -2t \implies dz/dt = -2$.`,
          },
          {
            id: 'prob-5-2-2',
            number: '5.2.2',
            title: String.raw`Implicit Tangent Plane Slope on a Cubic Surface`,
            difficulty: 'Standard',
            promptTex: String.raw`The surface $x^3 + y^3 + z^3 - 3xyz = 4$ defines $z(x, y)$ implicitly near $(1, 1, 2)$. Compute $\left(\dfrac{\partial z}{\partial x}\right)_y$ and $\left(\dfrac{\partial z}{\partial y}\right)_x$ in general and evaluate both at $(1, 1, 2)$.`,
            hintTex: String.raw`Apply $\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z}$ to $F(x, y, z) = x^3 + y^3 + z^3 - 3xyz - 4 = 0$.`,
            solutionTex: String.raw`Verify $(1, 1, 2)$ lies on the surface: $1 + 1 + 8 - 6 = 4$. Compute the gradient components of $F$:
$$F_x = 3(x^2 - yz), \qquad F_y = 3(y^2 - xz), \qquad F_z = 3(z^2 - xy).$$
Hence
$$\left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{x^2 - yz}{z^2 - xy}, \qquad \left(\dfrac{\partial z}{\partial y}\right)_x = -\dfrac{y^2 - xz}{z^2 - xy}.$$
At $(1, 1, 2)$, $z^2 - xy = 4 - 1 = 3$ and $x^2 - yz = 1 - 2 = -1 = y^2 - xz$, giving
$$\left.\left(\dfrac{\partial z}{\partial x}\right)_y\right|_{(1,1,2)} = \dfrac{1}{3}, \qquad \left.\left(\dfrac{\partial z}{\partial y}\right)_x\right|_{(1,1,2)} = \dfrac{1}{3}.$$`,
          },
          {
            id: 'prob-5-2-3',
            number: '5.2.3',
            title: String.raw`Isochoric Thermal Pressure Coefficient from $\alpha$ and $\kappa_T$`,
            difficulty: 'Standard',
            promptTex: String.raw`Define the isobaric thermal expansion coefficient $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$ and isothermal compressibility $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$. Use the cyclic rule to prove $\left(\dfrac{\partial P}{\partial T}\right)_V = \dfrac{\alpha}{\kappa_T}$, and compute the pressure rise $\Delta P$ needed to hold liquid water at constant volume if heated by $10\ \text{K}$ near $25^\circ\text{C}$ ($\alpha = 2.57 \times 10^{-4}\ \text{K}^{-1}$, $\kappa_T = 4.52 \times 10^{-5}\ \text{bar}^{-1}$).`,
            hintTex: String.raw`Isolate $\left(\dfrac{\partial P}{\partial T}\right)_V$ in $\left(\dfrac{\partial P}{\partial T}\right)_V \left(\dfrac{\partial T}{\partial V}\right)_P \left(\dfrac{\partial V}{\partial P}\right)_T = -1$.`,
            solutionTex: String.raw`By the cyclic and reciprocal rules:
$$\left(\dfrac{\partial P}{\partial T}\right)_V = -\dfrac{(\partial V/\partial T)_P}{(\partial V/\partial P)_T} = -\dfrac{V\alpha}{-V\kappa_T} = \dfrac{\alpha}{\kappa_T}.$$
For liquid water at $25^\circ\text{C}$:
$$\left(\dfrac{\partial P}{\partial T}\right)_V = \dfrac{2.57 \times 10^{-4}\ \text{K}^{-1}}{4.52 \times 10^{-5}\ \text{bar}^{-1}} \approx 5.69\ \text{bar K}^{-1}.$$
Heating by $\Delta T = 10\ \text{K}$ in a rigid sealed vessel raises pressure by $\Delta P \approx 56.9\ \text{bar}$!`,
          },
          {
            id: 'prob-5-2-4',
            number: '5.2.4',
            title: String.raw`Characteristic Coordinates & d'Alembert Wave Equation`,
            difficulty: 'Derivation',
            promptTex: String.raw`Use characteristic coordinates $\xi = x - ct$, $\eta = x + ct$ ($c > 0$) and the multivariable chain rule to transform the 1D wave equation $\dfrac{\partial^2 u}{\partial t^2} - c^2\dfrac{\partial^2 u}{\partial x^2} = 0$ into $\dfrac{\partial^2 u}{\partial \xi\,\partial \eta} = 0$, and deduce the general solution $u(x, t) = f(x - ct) + g(x + ct)$.`,
            solutionTex: String.raw`The chain rule gives first-order operators:
$$\partial_x = \partial_\xi + \partial_\eta, \qquad \partial_t = -c\,\partial_\xi + c\,\partial_\eta.$$
Applying each twice:
$$\partial_{xx}u = u_{\xi\xi} + 2u_{\xi\eta} + u_{\eta\eta}, \qquad \partial_{tt}u = c^2\bigl(u_{\xi\xi} - 2u_{\xi\eta} + u_{\eta\eta}\bigr).$$
Subtracting $c^2\partial_{xx}u$ from $\partial_{tt}u$ cancels $u_{\xi\xi}$ and $u_{\eta\eta}$:
$$\partial_{tt}u - c^2\partial_{xx}u = -4c^2 u_{\xi\eta} = 0 \implies \dfrac{\partial^2 u}{\partial\xi\,\partial\eta} = 0.$$
Integrating first with respect to $\eta$ gives $\partial_\xi u = \phi(\xi)$, and integrating with respect to $\xi$ gives $u(\xi, \eta) = f(\xi) + g(\eta) = f(x - ct) + g(x + ct)$, representing counter-propagating waves.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Multivariable Chain Rule',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial f}{\partial u}\right)_v = \left(\dfrac{\partial f}{\partial x}\right)_y\left(\dfrac{\partial x}{\partial u}\right)_v + \left(\dfrac{\partial f}{\partial y}\right)_x\left(\dfrac{\partial y}{\partial u}\right)_v`,
            conditionNote: String.raw`Same held variable $v$ must appear on every partial with respect to $u$`,
          },
          {
            name: 'Implicit Surface Differentiation',
            formulaTex: String.raw`\displaystyle F(x, y, z) = 0 \implies \left(\dfrac{\partial z}{\partial x}\right)_y = -\dfrac{F_x}{F_z}`,
            conditionNote: String.raw`Valid wherever $F_z \neq 0$ by the Implicit Function Theorem`,
          },
          {
            name: 'Thermodynamic Cyclic Triple Product',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial x}{\partial y}\right)_z \left(\dfrac{\partial y}{\partial z}\right)_x \left(\dfrac{\partial z}{\partial x}\right)_y = -1`,
            conditionNote: String.raw`Three cyclic derivatives holding distinct third variables fixed multiply to $-1$`,
          },
          {
            name: 'Legendre Transform Recipe',
            formulaTex: String.raw`\displaystyle g(p, y) = f(x, y) - p\,x, \qquad p = \left(\dfrac{\partial f}{\partial x}\right)_y \implies dg = -x\,dp + f_y\,dy`,
            conditionNote: String.raw`Constructs $H = U + PV$, $A = U - TS$, $G = U + PV - TS$`,
          },
          {
            name: '2D Polar Laplacian Operator',
            formulaTex: String.raw`\displaystyle \nabla^2 f = \dfrac{\partial^2 f}{\partial r^2} + \dfrac{1}{r}\dfrac{\partial f}{\partial r} + \dfrac{1}{r^2}\dfrac{\partial^2 f}{\partial \theta^2}`,
            conditionNote: String.raw`Used in 2D rotors, disk membranes, and cylindrical problems ($r > 0$)`,
          },
        ],
        commonMistakes: [
          String.raw`Canceling partial derivatives like ordinary fractions to get $+1$ instead of $-1$ in the cyclic triple product $\left(\dfrac{\partial P}{\partial T}\right)_V\left(\dfrac{\partial T}{\partial V}\right)_P\left(\dfrac{\partial V}{\partial P}\right)_T = -1$.`,
          String.raw`Inverting $\left(\dfrac{\partial x}{\partial y}\right)_z = 1\big/\left(\dfrac{\partial y}{\partial x}\right)_w$ when the held-constant variables $z \neq w$ do not match.`,
          String.raw`Forgetting the product rule on $\cos\theta$, $\sin\theta$, and $1/r$ when computing second derivatives $\partial_{xx}f$ in polar coordinates.`,
          String.raw`Changing variables from $U(S, V)$ to $U(T, P)$ by direct substitution without performing a Legendre transform ($G = U - TS + PV$), which forfeits the simple conjugate relations $\partial G/\partial T = -S$ and $\partial G/\partial P = V$.`,
        ],
      },
      {
        id: '5-3',
        chapterNumber: 5,
        sectionCode: '5.3',
        title: 'Jacobians, Coordinate Transformations, and Thermodynamic Derivatives',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['5-2', '3-3'],
        chemistryConnections: [
          {
            pageId: 'calorimetry',
            label: 'Calorimetry & Heat Capacity',
            context: 'Exact Jacobian derivation of C_P - C_V = T V alpha^2 / kappa_T and kappa_T / kappa_S = gamma.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Systematic transformation of arbitrary thermodynamic partial derivatives via Maxwell Jacobians.',
          },
        ],
        learningObjectives: [
          String.raw`Compute $2 \times 2$ and $3 \times 3$ Jacobian determinants $\dfrac{\partial(u, v)}{\partial(x, y)}$ and interpret $|\det J|$ geometrically as local area or volume magnification.`,
          String.raw`Apply the Jacobian chain rule, inverse identity, and antisymmetry rules to invert coupled nonlinear coordinate mappings without solving explicitly.`,
          String.raw`Derive curvilinear area and volume factors ($r$ in polar/cylindrical, $r^2\sin\theta$ in spherical coordinates) from determinant algebra.`,
          String.raw`Reduce thermodynamic heat-capacity and compressibility relations (including $C_P - C_V$ and $\kappa_T/\kappa_S = C_P/C_V$) systematically using Jacobian identities.`,
        ],
        overviewTex: String.raw`Whenever we map one coordinate grid $(u, v)$ onto another $(x, y)$, a small coordinate rectangle of area $du\,dv$ stretches and shears into a parallelogram in $(x, y)$-space. The local ratio of mapped area to parameter area is governed by a determinant of partial derivatives called the **Jacobian**.

Beyond supplying the $r\,dr\,d\theta$ and $r^2\sin\theta\,dr\,d\theta\,d\phi$ stretching factors required in multiple integrals (Chapter 6), Jacobians serve a second superpower widely used in thermodynamics: **any partial derivative is a ratio of two Jacobians**, turning messy multi-variable thermodynamic proofs (like $C_P - C_V = T V \alpha^2 / \kappa_T$) into clean 3-line determinant algebra.`,
        lectureBlocks: [
          {
            id: '5-3-jacobian-algebra',
            heading: 'Jacobian Determinants, Local Area Scaling, and Algebraic Rules',
            bodyTex: String.raw`Let $u(x, y)$ and $v(x, y)$ be smooth functions of $(x, y)$ (or inversely $x(u, v), y(u, v)$). The **Jacobian determinant** of $(u, v)$ with respect to $(x, y)$ is the determinant of the $2 \times 2$ matrix of first partial derivatives:
$$J = \dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} \dfrac{\partial u}{\partial x} & \dfrac{\partial u}{\partial y} \\[8pt] \dfrac{\partial v}{\partial x} & \dfrac{\partial v}{\partial y} \end{bmatrix} = \dfrac{\partial u}{\partial x}\dfrac{\partial v}{\partial y} - \dfrac{\partial u}{\partial y}\dfrac{\partial v}{\partial x}.$$
Analogously in 3D, $\dfrac{\partial(x, y, z)}{\partial(u, v, w)}$ is the $3 \times 3$ determinant whose columns (or rows) are the tangent vectors $\dfrac{\partial\mathbf{r}}{\partial u}, \dfrac{\partial\mathbf{r}}{\partial v}, \dfrac{\partial\mathbf{r}}{\partial w}$, so $|\det J|$ gives the signed local parallelogram area (2D) or parallelepiped volume (3D) magnification factor:
$$dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv, \qquad dx\,dy\,dz = \left|\dfrac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw.$$

Because the Jacobian is a determinant of derivative matrices, linear algebra (Section 3.3) yields four effortless identities:
\begin{align*}
\text{1. Antisymmetry:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)} = -\dfrac{\partial(v, u)}{\partial(x, y)} = -\dfrac{\partial(u, v)}{\partial(y, x)}, \\
\text{2. Chain Rule:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(s, t)} = \dfrac{\partial(u, v)}{\partial(s, t)}, \\
\text{3. Inverse Identity:} \qquad &\dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(u, v)} = 1 \qquad (\det J \neq 0), \\
\text{4. Partial Derivative Rule:} \qquad &\dfrac{\partial(u, y)}{\partial(x, y)} = \det\begin{bmatrix} \left(\dfrac{\partial u}{\partial x}\right)_y & \left(\dfrac{\partial u}{\partial y}\right)_x \\ 0 & 1 \end{bmatrix} = \left(\dfrac{\partial u}{\partial x}\right)_y.
\end{align*}`,
          },
          {
            id: '5-3-curvilinear-jacobians',
            heading: 'Curvilinear Coordinate Jacobians: Polar, Cylindrical, and Spherical',
            bodyTex: String.raw`Evaluating the Jacobian matrix directly derives every coordinate area and volume element used across physics and quantum chemistry:

- **Polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$):
$$\dfrac{\partial(x, y)}{\partial(r, \theta)} = \det\begin{bmatrix} \cos\theta & -r\sin\theta \\ \sin\theta & r\cos\theta \end{bmatrix} = r(\cos^2\theta + \sin^2\theta) = r \implies dA = r\,dr\,d\theta.$$
- **Cylindrical coordinates** ($x = r\cos\theta$, $y = r\sin\theta$, $z = z$): the $3 \times 3$ matrix is block-diagonal with $\partial z/\partial z = 1$, giving $\dfrac{\partial(x,y,z)}{\partial(r,\theta,z)} = r \implies dV = r\,dr\,d\theta\,dz$.
- **Spherical coordinates** ($x = r\sin\theta\cos\phi$, $y = r\sin\theta\sin\phi$, $z = r\cos\theta$): as derived in Example 5.3.1, $\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} = r^2\sin\theta \implies dV = r^2\sin\theta\,dr\,d\theta\,d\phi$.

Notice what happens where $\det J = 0$: at the origin $r = 0$ in polar/cylindrical coordinates, or along the polar $z$-axis ($\sin\theta = 0$) in spherical coordinates, the coordinate map fails to be one-to-one because distinct angular values collapse onto the same spatial point. Everywhere else ($r > 0$, $0 < \theta < \pi$), the inverse transformation is locally smooth by the Inverse Function Theorem.`,
          },
          {
            id: '5-3-thermo-jacobians',
            heading: 'Thermodynamic Jacobian Method for State Derivatives',
            bodyTex: String.raw`By Property 4 above, **every thermodynamic partial derivative can be rewritten as a Jacobian ratio** with an arbitrary pair of independent state variables $(X, Y)$:
$$\left(\dfrac{\partial u}{\partial x}\right)_y = \dfrac{\partial(u, y)}{\partial(x, y)} = \dfrac{\partial(u, y)/\partial(X, Y)}{\partial(x, y)/\partial(X, Y)}.$$
Even better, the four Maxwell relations collapse into a **single symmetric Jacobian identity**:
$$\dfrac{\partial(T, S)}{\partial(P, V)} = 1.$$
To verify this in one line, expand $\dfrac{\partial(T, S)}{\partial(P, V)}$ in natural variables $(T, P)$:
$$\dfrac{\partial(T, S)}{\partial(P, V)} = \dfrac{\partial(T, S)/\partial(T, P)}{\partial(P, V)/\partial(T, P)} = \dfrac{\left(\partial S/\partial P\right)_T}{-\left(\partial V/\partial T\right)_P} = \dfrac{-\left(\partial V/\partial T\right)_P}{-\left(\partial V/\partial T\right)_P} = 1,$$
by the Gibbs Maxwell relation $\left(\partial S/\partial P\right)_T = -\left(\partial V/\partial T\right)_P$! Multiplying or dividing by $\dfrac{\partial(T, S)}{\partial(P, V)} = 1$ converts any $(S, T)$ determinant into a measurable $(P, V)$ determinant without hunting through memorized formulas.`,
          },
        ],
        visualId: 'jacobian-area-thermo',
        workedExamples: [
          {
            id: 'ex-5-3-1',
            number: 'Example 5.3.1',
            title: String.raw`Deriving the Spherical Volume Jacobian $\partial(x,y,z)/\partial(r,\theta,\phi)$`,
            promptTex: String.raw`Compute the $3 \times 3$ Jacobian determinant $\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)}$ for spherical coordinates
$$x = r\sin\theta\cos\phi, \qquad y = r\sin\theta\sin\phi, \qquad z = r\cos\theta \qquad (r > 0,\; 0 < \theta < \pi).$$`,
            solutionTex: String.raw`Assemble the $3 \times 3$ matrix of partial derivatives and expand along the third row (which has a zero entry $\partial z/\partial \phi = 0$):
\begin{align*}
\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} &= \det\begin{bmatrix}
\sin\theta\cos\phi & r\cos\theta\cos\phi & -r\sin\theta\sin\phi \\
\sin\theta\sin\phi & r\cos\theta\sin\phi & r\sin\theta\cos\phi \\
\cos\theta & -r\sin\theta & 0
\end{bmatrix} \\[8pt]
&= \cos\theta\det\begin{bmatrix} r\cos\theta\cos\phi & -r\sin\theta\sin\phi \\ r\cos\theta\sin\phi & r\sin\theta\cos\phi \end{bmatrix} \\
&\quad - (-r\sin\theta)\det\begin{bmatrix} \sin\theta\cos\phi & -r\sin\theta\sin\phi \\ \sin\theta\sin\phi & r\sin\theta\cos\phi \end{bmatrix}.
\end{align*}
Evaluate each $2 \times 2$ minor using $\cos^2\phi + \sin^2\phi = 1$:
- First minor: $r^2\sin\theta\cos\theta(\cos^2\phi + \sin^2\phi) = r^2\sin\theta\cos\theta$.
- Second minor: $r\sin^2\theta(\cos^2\phi + \sin^2\phi) = r\sin^2\theta$.

Combining both terms gives:
$$\dfrac{\partial(x, y, z)}{\partial(r, \theta, \phi)} = r^2\sin\theta\cos^2\theta + r^2\sin^3\theta = r^2\sin\theta(\cos^2\theta + \sin^2\theta) = r^2\sin\theta.$$`,
          },
          {
            id: 'ex-5-3-2',
            number: 'Example 5.3.2',
            title: String.raw`Inverting Coupled Nonlinear Coordinates via Jacobians`,
            promptTex: String.raw`Suppose $u = x^2 - y^2$ and $v = 2xy$ (for $x^2 + y^2 > 0$). Without solving explicitly for $x(u, v)$ and $y(u, v)$, use Jacobians to evaluate $\left(\dfrac{\partial x}{\partial u}\right)_v$ and $\left(\dfrac{\partial y}{\partial u}\right)_v$ in terms of $(x, y)$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the forward Jacobian $\dfrac{\partial(u, v)}{\partial(x, y)}$.}
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 2x & -2y \\ 2y & 2x \end{bmatrix} = 4(x^2 + y^2).$$

\textbf{Step 2: Write each inverse partial as a ratio of Jacobians.}
Using $\left(\dfrac{\partial x}{\partial u}\right)_v = \dfrac{\partial(x, v)}{\partial(u, v)} = \dfrac{\partial(x, v)/\partial(x, y)}{\partial(u, v)/\partial(x, y)}$:
$$\dfrac{\partial(x, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 0 \\ 2y & 2x \end{bmatrix} = 2x \implies \left(\dfrac{\partial x}{\partial u}\right)_v = \dfrac{2x}{4(x^2 + y^2)} = \dfrac{x}{2(x^2 + y^2)}.$$
Similarly, for $\left(\dfrac{\partial y}{\partial u}\right)_v = \dfrac{\partial(y, v)}{\partial(u, v)}$:
$$\dfrac{\partial(y, v)}{\partial(x, y)} = \det\begin{bmatrix} 0 & 1 \\ 2y & 2x \end{bmatrix} = -2y \implies \left(\dfrac{\partial y}{\partial u}\right)_v = -\dfrac{2y}{4(x^2 + y^2)} = -\dfrac{y}{2(x^2 + y^2)}.$$`,
          },
          {
            id: 'ex-5-3-3',
            number: 'Example 5.3.3',
            title: String.raw`Exact Thermodynamic Derivation of $C_P - C_V = \dfrac{T V \alpha^2}{\kappa_T}$`,
            promptTex: String.raw`Using $C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V$, $C_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$, and Jacobian identities in $(T, P)$ coordinates, prove that
$$C_P - C_V = -T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T} = \dfrac{T V \alpha^2}{\kappa_T}.$$`,
            solutionTex: String.raw`Rewrite $C_V$ as a Jacobian ratio in $(T, P)$ coordinates:
$$C_V = T\left(\dfrac{\partial S}{\partial T}\right)_V = T\dfrac{\partial(S, V)}{\partial(T, V)} = T\dfrac{\partial(S, V)/\partial(T, P)}{\partial(T, V)/\partial(T, P)}.$$
Expand both $2 \times 2$ determinants with respect to $(T, P)$:
\begin{align*}
\dfrac{\partial(S, V)}{\partial(T, P)} &= \left(\dfrac{\partial S}{\partial T}\right)_P \left(\dfrac{\partial V}{\partial P}\right)_T - \left(\dfrac{\partial S}{\partial P}\right)_T \left(\dfrac{\partial V}{\partial T}\right)_P, \\
\dfrac{\partial(T, V)}{\partial(T, P)} &= \det\begin{bmatrix} 1 & 0 \\ (\partial V/\partial T)_P & (\partial V/\partial P)_T \end{bmatrix} = \left(\dfrac{\partial V}{\partial P}\right)_T.
\end{align*}
Substitute $\left(\dfrac{\partial S}{\partial T}\right)_P = \dfrac{C_P}{T}$ and the Maxwell relation $\left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P$:
$$C_V = T\dfrac{\dfrac{C_P}{T}\left(\dfrac{\partial V}{\partial P}\right)_T + \left(\dfrac{\partial V}{\partial T}\right)_P^2}{\left(\partial V/\partial P\right)_T} = C_P + T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T}.$$
Rearranging and substituting $\left(\partial V/\partial T\right)_P = V\alpha$ and $\left(\partial V/\partial P\right)_T = -V\kappa_T$ yields:
$$C_P - C_V = -T\dfrac{(V\alpha)^2}{-V\kappa_T} = \dfrac{T V \alpha^2}{\kappa_T}.$$
Because thermodynamic stability requires $\kappa_T > 0$ and $\alpha^2 \ge 0$, we always have $C_P \ge C_V$ (even for water at $4^\circ\text{C}$, where $\alpha = 0$ makes $C_P = C_V$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-3-1',
            number: '5.3.1',
            title: String.raw`Parabolic Coordinate Jacobian & Orthogonality`,
            difficulty: 'Foundational',
            promptTex: String.raw`Parabolic cylindrical coordinates in the $xy$-plane are $x = \dfrac{1}{2}(u^2 - v^2)$, $y = uv$. Compute the Jacobian $\dfrac{\partial(x, y)}{\partial(u, v)}$ and show that the coordinate tangent vectors $\dfrac{\partial \mathbf{r}}{\partial u}$ and $\dfrac{\partial \mathbf{r}}{\partial v}$ are perpendicular everywhere.`,
            hintTex: String.raw`Form the $2 \times 2$ derivative matrix; its columns are $\partial \mathbf{r}/\partial u$ and $\partial \mathbf{r}/\partial v$.`,
            solutionTex: String.raw`The coordinate tangent vectors are $\dfrac{\partial \mathbf{r}}{\partial u} = \begin{bmatrix} u \\ v \end{bmatrix}$ and $\dfrac{\partial \mathbf{r}}{\partial v} = \begin{bmatrix} -v \\ u \end{bmatrix}$.
Their Jacobian determinant is:
$$\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} u & -v \\ v & u \end{bmatrix} = u^2 + v^2.$$
Their dot product is $\dfrac{\partial \mathbf{r}}{\partial u} \cdot \dfrac{\partial \mathbf{r}}{\partial v} = u(-v) + vu = 0$, proving the parabolic coordinate grid is orthogonal everywhere away from the origin.`,
          },
          {
            id: 'prob-5-3-2',
            number: '5.3.2',
            title: String.raw`Euler Beta Substitution Jacobian & Inverse Check`,
            difficulty: 'Standard',
            promptTex: String.raw`Consider the transformation $x = u(1 - v)$, $y = uv$ ($u > 0$, $0 < v < 1$), used to convert double Gamma integrals into Beta functions. Compute $\dfrac{\partial(x, y)}{\partial(u, v)}$, invert to $u = x + y$, $v = \dfrac{y}{x+y}$, compute $\dfrac{\partial(u, v)}{\partial(x, y)}$, and verify their product equals $1$.`,
            hintTex: String.raw`Compute both $2 \times 2$ determinants separately and multiply them.`,
            solutionTex: String.raw`Forward Jacobian:
$$\dfrac{\partial(x, y)}{\partial(u, v)} = \det\begin{bmatrix} 1 - v & -u \\ v & u \end{bmatrix} = u(1 - v) - (-uv) = u.$$
For the inverse $u = x + y$, $v = \dfrac{y}{x+y}$, we have $v_x = -\dfrac{y}{(x+y)^2}$ and $v_y = \dfrac{x}{(x+y)^2}$:
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & 1 \\ -\dfrac{y}{(x+y)^2} & \dfrac{x}{(x+y)^2} \end{bmatrix} = \dfrac{x + y}{(x+y)^2} = \dfrac{1}{x+y} = \dfrac{1}{u}.$$
Multiplying gives $u \cdot \dfrac{1}{u} = 1$, confirming the inverse Jacobian theorem.`,
          },
          {
            id: 'prob-5-3-3',
            number: '5.3.3',
            title: String.raw`Adiabatic Temperature–Pressure Slope $(\partial T/\partial P)_S$`,
            difficulty: 'Standard',
            promptTex: String.raw`Use Jacobian identities in $(T, P)$ coordinates to prove that the reversible adiabatic compression coefficient is
$$\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{T V \alpha}{C_P},$$
where $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$ and $C_P = T\left(\dfrac{\partial S}{\partial T}\right)_P$.`,
            hintTex: String.raw`Write $\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{\partial(T, S)}{\partial(P, S)}$ and divide numerator and denominator by $\partial(T, P)$.`,
            solutionTex: String.raw`Expressing the adiabatic derivative as a Jacobian ratio in $(T, P)$:
$$\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{\partial(T, S)/\partial(T, P)}{\partial(P, S)/\partial(T, P)}.$$
Evaluating both $2 \times 2$ determinants:
- Numerator: $\dfrac{\partial(T, S)}{\partial(T, P)} = \det\begin{bmatrix} 1 & 0 \\ (\partial S/\partial T)_P & (\partial S/\partial P)_T \end{bmatrix} = \left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P = -V\alpha$.
- Denominator: $\dfrac{\partial(P, S)}{\partial(T, P)} = \det\begin{bmatrix} 0 & 1 \\ (\partial S/\partial T)_P & (\partial S/\partial P)_T \end{bmatrix} = -\left(\dfrac{\partial S}{\partial T}\right)_P = -\dfrac{C_P}{T}$.

Dividing yields $\left(\dfrac{\partial T}{\partial P}\right)_S = \dfrac{-V\alpha}{-C_P/T} = \dfrac{T V \alpha}{C_P}$.`,
          },
          {
            id: 'prob-5-3-4',
            number: '5.3.4',
            title: String.raw`Ratio of Isothermal to Adiabatic Compressibility ($\kappa_T/\kappa_S = C_P/C_V$)`,
            difficulty: 'Derivation',
            promptTex: String.raw`Given $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$ and the adiabatic compressibility $\kappa_S = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_S$, use the Jacobian chain rule to prove
$$\dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} = \gamma.$$`,
            solutionTex: String.raw`Form the ratio $\dfrac{\kappa_S}{\kappa_T}$ and replace both partials with Jacobians:
$$\dfrac{\kappa_S}{\kappa_T} = \dfrac{(\partial V/\partial P)_S}{(\partial V/\partial P)_T} = \dfrac{\partial(V, S)/\partial(P, S)}{\partial(V, T)/\partial(P, T)}.$$
By the Jacobian chain rule, factor the numerator as:
$$\dfrac{\partial(V, S)}{\partial(P, S)} = \dfrac{\partial(V, S)}{\partial(V, T)}\cdot\dfrac{\partial(V, T)}{\partial(P, T)}\cdot\dfrac{\partial(P, T)}{\partial(P, S)}.$$
Dividing by $\dfrac{\partial(V, T)}{\partial(P, T)}$ and applying the inverse Jacobian rule $\dfrac{\partial(P, T)}{\partial(P, S)} = \left[\dfrac{\partial(P, S)}{\partial(P, T)}\right]^{-1}$ gives:
$$\dfrac{\kappa_S}{\kappa_T} = \dfrac{\partial(V, S)/\partial(V, T)}{\partial(P, S)/\partial(P, T)} = \dfrac{(\partial S/\partial T)_V}{(\partial S/\partial T)_P} = \dfrac{C_V/T}{C_P/T} = \dfrac{C_V}{C_P}.$$
Inverting both sides proves $\dfrac{\kappa_T}{\kappa_S} = \dfrac{C_P}{C_V} = \gamma$ (essential for the speed of sound $c_s = \sqrt{\gamma / (\rho\kappa_T)}$).`,
          },
        ],
        formulaSheet: [
          {
            name: '2D & 3D Jacobian Determinant',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} u_x & u_y \\ v_x & v_y \end{bmatrix}, \qquad dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right|du\,dv`,
            conditionNote: String.raw`Measures local oriented area/volume distortion under change of coordinates`,
          },
          {
            name: 'Jacobian Chain & Inverse Identities',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(s, t)} = \dfrac{\partial(u, v)}{\partial(s, t)}, \qquad \dfrac{\partial(u, v)}{\partial(x, y)}\dfrac{\partial(x, y)}{\partial(u, v)} = 1`,
            conditionNote: String.raw`Swapping two top or two bottom variables flips the sign of the determinant`,
          },
          {
            name: 'Curvilinear Jacobians',
            formulaTex: String.raw`\displaystyle \dfrac{\partial(x,y)}{\partial(r,\theta)} = r, \qquad \dfrac{\partial(x,y,z)}{\partial(r,\theta,z)} = r, \qquad \dfrac{\partial(x,y,z)}{\partial(r,\theta,\phi)} = r^2\sin\theta`,
            conditionNote: String.raw`Gives polar $r\,dr\,d\theta$, cylindrical $r\,dr\,d\theta\,dz$, spherical $r^2\sin\theta\,dr\,d\theta\,d\phi$`,
          },
          {
            name: 'Partial Derivative as Jacobian Ratio',
            formulaTex: String.raw`\displaystyle \left(\dfrac{\partial u}{\partial x}\right)_y = \dfrac{\partial(u, y)}{\partial(x, y)} = \dfrac{\partial(u, y)/\partial(X, Y)}{\partial(x, y)/\partial(X, Y)}`,
            conditionNote: String.raw`Converts any state derivative into any chosen independent pair $(X, Y)$`,
          },
          {
            name: 'Heat Capacity Difference Identity',
            formulaTex: String.raw`\displaystyle C_P - C_V = -T\dfrac{(\partial V/\partial T)_P^2}{(\partial V/\partial P)_T} = \dfrac{T V \alpha^2}{\kappa_T}`,
            conditionNote: String.raw`Reduces to $C_P - C_V = nR$ for an ideal gas ($\alpha = 1/T$, $\kappa_T = 1/P$)`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $\dfrac{\partial(u, v)}{\partial(x, y)} = \dfrac{\partial(u, v)}{\partial(y, x)}$ without the mandatory minus sign when two columns or rows are swapped.`,
          String.raw`Confusing the Jacobian $\dfrac{\partial(x, y)}{\partial(u, v)}$ with its reciprocal $\dfrac{\partial(u, v)}{\partial(x, y)}$ when transforming integrals $dx\,dy \to du\,dv$.`,
          String.raw`Dropping absolute-value bars around $\left|\det J\right|$ inside area/volume integrals when an orientation-reversing coordinate order is chosen.`,
          String.raw`Misreading $\dfrac{\partial(S, V)}{\partial(T, P)}$ as a single partial derivative rather than the full $2 \times 2$ determinant $S_T V_P - S_P V_T$.`,
        ],
      },
      {
        id: '5-4',
        chapterNumber: 5,
        sectionCode: '5.4',
        title: 'Multivariable Extrema, Lagrange Multipliers, and Leibniz Integral Rule',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['5-1', '5-3', '4-3'],
        chemistryConnections: [
          {
            pageId: 'speciation-equilibria',
            label: 'Speciation & Chemical Equilibria',
            context: 'Minimizing Gibbs free energy subject to elemental mass conservation to derive chemical equilibrium.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Kinetic Theory',
            context: 'Maximizing entropy subject to fixed particle count and average energy to derive the Boltzmann distribution.',
          },
        ],
        learningObjectives: [
          String.raw`Locate stationary points ($\nabla f = \mathbf{0}$) and classify them as local minima, local maxima, or saddle points (reaction transition states) using the Hessian determinant $D = f_{xx}f_{yy} - f_{xy}^2$.`,
          String.raw`Solve constrained optimization problems on curves and surfaces using Lagrange multipliers ($\nabla f = \lambda \nabla g$) and interpret $\lambda$ physically.`,
          String.raw`Derive fundamental physical laws, including the canonical Boltzmann distribution and chemical equilibrium $\sum_i \nu_i \mu_i = 0$, via constrained Lagrangian optimization.`,
          String.raw`Differentiate parameterized integrals with variable limits and interior parameters using Leibniz's rule (Feynman's integration trick).`,
        ],
        overviewTex: String.raw`In chemical thermodynamics, molecular geometry optimization, and statistical mechanics, nature seeks **extrema**: molecules relax to minima on potential energy surfaces $V(\mathbf{R})$ while crossing first-order saddle points (transition states), canonical ensembles maximize entropy $S$ at fixed mean energy $\langle E\rangle$, and reacting mixtures minimize Gibbs free energy $G$ subject to elemental conservation.

Section 5.4 brings together the three central optimization and calculus tools: unconstrained **Hessian classification** of multivariable extrema, **Lagrange multipliers** for algebraic constraints, and **Leibniz's rule for differentiation under the integral sign**, which turns parameter-dependent integrals and partition functions into algebraic differentiation.`,
        lectureBlocks: [
          {
            id: '5-4-hessian-extrema',
            heading: 'Stationary Points, the Hessian Matrix, and Potential Energy Surfaces',
            bodyTex: String.raw`Expanding a smooth function $f(x, y)$ to second order around a point $\mathbf{x}_0 = (x_0, y_0)$ with displacement $\mathbf{h} = (h_1, h_2)^T$ gives the **multivariable Taylor expansion**:
$$f(\mathbf{x}_0 + \mathbf{h}) = f(\mathbf{x}_0) + \nabla f(\mathbf{x}_0)\cdot \mathbf{h} + \dfrac{1}{2}\mathbf{h}^T H(\mathbf{x}_0)\mathbf{h} + O(\|\mathbf{h}\|^3),$$
where $\nabla f = (f_x, f_y)^T$ is the gradient and $H = \begin{bmatrix} f_{xx} & f_{xy} \\ f_{xy} & f_{yy} \end{bmatrix}$ is the symmetric **Hessian matrix** (symmetric because $f_{xy} = f_{yx}$). At an interior **stationary (critical) point**, $\nabla f(\mathbf{x}_0) = \mathbf{0}$, so local curvature is governed entirely by the eigenvalues $\lambda_1, \lambda_2 \in \mathbb{R}$ of $H$, or equivalently by the Hessian determinant $D = \det H = \lambda_1 \lambda_2 = f_{xx}f_{yy} - f_{xy}^2$ and trace $f_{xx} + f_{yy} = \lambda_1 + \lambda_2$:

\begin{theorem}[Second-Derivative Hessian Classification]
Let $\nabla f(x_0, y_0) = \mathbf{0}$ and $D = f_{xx}(x_0, y_0)f_{yy}(x_0, y_0) - \bigl[f_{xy}(x_0, y_0)\bigr]^2$:
\begin{enumerate}
  \item $D > 0$ and $f_{xx} > 0$ ($\lambda_1, \lambda_2 > 0$): \textbf{Local Minimum} (stable equilibrium geometry / reactant or product well).
  \item $D > 0$ and $f_{xx} < 0$ ($\lambda_1, \lambda_2 < 0$): \textbf{Local Maximum}.
  \item $D < 0$ ($\lambda_1 \lambda_2 < 0$, one positive and one negative eigenvalue): \textbf{Saddle Point} (in computational chemistry, a \textbf{first-order transition state}: a maximum along the reaction coordinate and a minimum in all perpendicular vibrational modes).
  \item $D = 0$: Test is inconclusive; inspect higher-order terms directly.
\end{enumerate}
\end{theorem}`,
          },
          {
            id: '5-4-lagrange',
            heading: 'Constrained Optimization via Lagrange Multipliers',
            bodyTex: String.raw`Often we must extremize an objective $f(\mathbf{x})$ while restricted to a constraint surface $g(\mathbf{x}) = c$ (or $m$ constraints $g_1(\mathbf{x}) = c_1, \dots, g_m(\mathbf{x}) = c_m$). Along any smooth curve $\mathbf{r}(t)$ lying inside the constraint surface, $g(\mathbf{r}(t)) = c \implies \nabla g \cdot \mathbf{r}'(t) = 0$: every allowed displacement $\mathbf{r}'(t)$ is orthogonal to $\nabla g$. At a constrained extremum, the directional derivative of $f$ along every allowed direction must also vanish ($\nabla f \cdot \mathbf{r}'(t) = 0$). Therefore $\nabla f$ must be parallel to $\nabla g$ (or lie in the span of $\{\nabla g_k\}$):

\begin{theorem}[Method of Lagrange Multipliers]
To extremize $f(\mathbf{x})$ subject to smooth independent constraints $g_k(\mathbf{x}) = c_k$ ($k = 1, \dots, m$, with linearly independent gradients $\nabla g_k$), form the **Lagrangian function**
$$\mathcal{L}(\mathbf{x}, \lambda_1, \dots, \lambda_m) = f(\mathbf{x}) - \sum_{k=1}^{m} \lambda_k \bigl(g_k(\mathbf{x}) - c_k\bigr),$$
and solve the coupled stationarity system $\nabla_{\mathbf{x}}\mathcal{L} = \mathbf{0}$ together with $g_k(\mathbf{x}) = c_k$:
$$\nabla f(\mathbf{x}) = \sum_{k=1}^{m} \lambda_k \nabla g_k(\mathbf{x}), \qquad g_k(\mathbf{x}) = c_k.$$
\end{theorem}

Crucially, **Lagrange multipliers carry direct physical meaning**: differentiating the optimal value $f^*$ with respect to $c_k$ gives $\dfrac{\partial f^*}{\partial c_k} = \lambda_k$, so $\lambda$ measures sensitivity to relaxing the constraint (e.g., inverse temperature $\beta = 1/(k_B T)$ in statistical mechanics, or atomic chemical potential in stoichiometry). Remember also to check boundary points if the constraint region has endpoints.`,
          },
          {
            id: '5-4-leibniz',
            heading: 'Differentiation Under the Integral Sign (Leibniz Integral Rule)',
            bodyTex: String.raw`Physical models regularly contain definite integrals that depend on an external parameter $\alpha$ both inside the integrand and in the integration limits:
$$I(\alpha) = \int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx.$$
Combining the Fundamental Theorem of Calculus (Section 4.2) with the multivariable chain rule produces **Leibniz's integral rule**:

\begin{theorem}[Leibniz Rule for Differentiation Under the Integral Sign]
If $f(x, \alpha)$ and $\dfrac{\partial f}{\partial \alpha}(x, \alpha)$ are continuous on $[a, b] \times [\alpha_1, \alpha_2]$ and $u(\alpha), v(\alpha)$ are differentiable with values in $[a, b]$, then
$$\dfrac{d}{d\alpha}\int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx = f\bigl(v(\alpha), \alpha\bigr)\,v'(\alpha) - f\bigl(u(\alpha), \alpha\bigr)\,u'(\alpha) + \int_{u(\alpha)}^{v(\alpha)} \dfrac{\partial f}{\partial \alpha}(x, \alpha)\,dx.$$
When the limits $u, v$ are constant (independent of $\alpha$), the boundary terms drop out and $\dfrac{d}{d\alpha}$ passes cleanly inside the integral as $\dfrac{\partial}{\partial\alpha}$.
\end{theorem}
For improper integrals on $[0, \infty)$ or $(-\infty, \infty)$, passing $\dfrac{d}{d\alpha}$ inside the integral is valid whenever $\int \left|\dfrac{\partial f}{\partial\alpha}\right| dx$ converges uniformly in $\alpha$. In statistical thermodynamics, differentiating the partition function $Z(\beta) = \int e^{-\beta H}\,dq\,dp$ under the integral sign gives mean energy $\langle E\rangle = -\dfrac{\partial \ln Z}{\partial \beta}$ immediately; in pure integration, differentiating with respect to an introduced parameter (**Feynman's trick**) solves many stubborn definite integrals in seconds.`,
          },
        ],
        visualId: 'hessian-lagrange-optimization',
        workedExamples: [
          {
            id: 'ex-5-4-1',
            number: 'Example 5.4.1',
            title: String.raw`Minima and Transition-State Saddle on a Coupled 2D Potential Energy Surface`,
            promptTex: String.raw`Locate and classify all stationary points of the coupled 2D double-well potential energy surface
$$V(x, y) = x^4 - 2x^2 + 2y^2 - 2xy,$$
and compute the activation barrier $\Delta V^\ddagger = V_{\text{saddle}} - V_{\min}$ separating the two equilibrium wells.`,
            stepsNote: String.raw`Set $V_x = 0$ and $V_y = 0$ simultaneously, then evaluate the Hessian matrix $H(x,y)$ and its determinant $D = V_{xx}V_{yy} - V_{xy}^2$ at each point.`,
            solutionTex: String.raw`\textbf{Step 1: Find all stationary points ($\nabla V = \mathbf{0}$).}
$$V_x = 4x^3 - 4x - 2y = 0, \qquad V_y = 4y - 2x = 0 \implies y = \dfrac{x}{2}.$$
Substituting $y = \dfrac{x}{2}$ into $V_x = 0$:
$$4x^3 - 4x - x = x(4x^2 - 5) = 0 \implies x = 0 \quad \text{or} \quad x = \pm\dfrac{\sqrt{5}}{2}.$$
Thus there are three stationary points: $S_0 = (0, 0)$ and $W_{\pm} = \left(\pm\dfrac{\sqrt{5}}{2}, \pm\dfrac{\sqrt{5}}{4}\right)$.

\textbf{Step 2: Evaluate the Hessian matrix and classify each point.}
The second partial derivatives are $V_{xx} = 12x^2 - 4$, $V_{xy} = -2$, $V_{yy} = 4$, giving
$$D(x, y) = V_{xx}V_{yy} - V_{xy}^2 = 4(12x^2 - 4) - (-2)^2 = 48x^2 - 20.$$
- At $S_0 = (0, 0)$: $D = -20 < 0$ (Hessian eigenvalues $\lambda_{\pm} = \pm 2\sqrt{5}$), so $(0, 0)$ is a **first-order transition-state saddle point** with $V(0, 0) = 0$.
- At $W_{\pm}$ ($x^2 = \dfrac{5}{4}$): $V_{xx} = 12\!\left(\dfrac{5}{4}\right) - 4 = 11 > 0$ and $D = 48\!\left(\dfrac{5}{4}\right) - 20 = 40 > 0$, so both $W_{+}$ and $W_{-}$ are **symmetric stable minima** (reactant and product wells).

\textbf{Step 3: Activation barrier.}
Evaluating $V$ at $W_{\pm}$:
$$V_{\min} = \left(\dfrac{5}{4}\right)^2 - 2\left(\dfrac{5}{4}\right) + 2\left(\dfrac{5}{16}\right) - 2\left(\dfrac{5}{8}\right) = \dfrac{25 - 40 + 10 - 20}{16} = -\dfrac{25}{16}.$$
Hence the activation barrier between the wells is $\Delta V^\ddagger = V(0,0) - V_{\min} = \dfrac{25}{16}$.`,
          },
          {
            id: 'ex-5-4-2',
            number: 'Example 5.4.2',
            title: String.raw`Deriving the Canonical Boltzmann Distribution via Lagrange Multipliers`,
            promptTex: String.raw`A physical system occupies discrete microstates $i = 1, 2, \dots, M$ of energies $E_i$ with probabilities $p_i > 0$. Maximize the Gibbs–Shannon entropy $S(\{p_i\}) = -k_B \sum_{i=1}^M p_i \ln p_i$ subject to normalization $\sum_{i=1}^M p_i = 1$ and fixed mean energy $\sum_{i=1}^M p_i E_i = \langle E\rangle$ to derive the Boltzmann distribution.`,
            solutionTex: String.raw`\textbf{Step 1: Construct the Lagrangian with multipliers $\alpha$ and $\beta$.}
Introduce dimensionless multipliers $\alpha$ (normalization) and $\beta$ (mean energy) on $S/k_B$:
$$\mathcal{L}(\{p_i\}, \alpha, \beta) = -\sum_{i=1}^M p_i \ln p_i - \alpha\left(\sum_{i=1}^M p_i - 1\right) - \beta\left(\sum_{i=1}^M p_i E_i - \langle E\rangle\right).$$

\textbf{Step 2: Set partial derivatives $\dfrac{\partial \mathcal{L}}{\partial p_i} = 0$.}
For each state $i$:
$$\dfrac{\partial \mathcal{L}}{\partial p_i} = -(\ln p_i + 1) - \alpha - \beta E_i = 0 \implies \ln p_i = -(1 + \alpha) - \beta E_i,$$
which exponentiates to $p_i = e^{-(1+\alpha)} e^{-\beta E_i}$.

\textbf{Step 3: Enforce $\sum_{i=1}^M p_i = 1$ and check concavity.}
Summing over $i$ yields $e^{1+\alpha} = \sum_{j=1}^M e^{-\beta E_j} \equiv Z$ (the canonical partition function), giving:
$$p_i = \dfrac{e^{-\beta E_i}}{Z}, \qquad \beta = \dfrac{1}{k_B T}.$$
Because $\dfrac{\partial^2 \mathcal{L}}{\partial p_i \partial p_j} = -\dfrac{1}{p_i}\delta_{ij}$ has strictly negative eigenvalues on $p_i > 0$, this stationary distribution is a strict global maximum of entropy.`,
          },
          {
            id: 'ex-5-4-3',
            number: 'Example 5.4.3',
            title: String.raw`Evaluating $\int_0^\infty \dfrac{e^{-x} - e^{-\alpha x}}{x}\,dx$ via Leibniz's Rule`,
            promptTex: String.raw`Use differentiation under the integral sign (Feynman's trick) to evaluate the Frullani-type integral
$$I(\alpha) = \int_0^\infty \dfrac{e^{-x} - e^{-\alpha x}}{x}\,dx \qquad (\alpha > 0).$$`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate with respect to $\alpha$.}
Notice that for $\alpha \ge \alpha_0 > 0$, $\left|\dfrac{\partial}{\partial \alpha}\!\left(\dfrac{e^{-x} - e^{-\alpha x}}{x}\right)\right| = e^{-\alpha x} \le e^{-\alpha_0 x}$, which is integrable on $[0, \infty)$. Differentiating under the integral sign removes the troublesome $\dfrac{1}{x}$ factor:
$$I'(\alpha) = \int_0^\infty \dfrac{\partial}{\partial \alpha}\!\left(\dfrac{e^{-x} - e^{-\alpha x}}{x}\right)dx = \int_0^\infty e^{-\alpha x}\,dx = \left[-\dfrac{e^{-\alpha x}}{\alpha}\right]_0^\infty = \dfrac{1}{\alpha}.$$

\textbf{Step 2: Integrate $I'(\alpha)$ and apply $I(1) = 0$.}
Integrating $I'(\alpha) = \dfrac{1}{\alpha}$ gives $I(\alpha) = \ln\alpha + C$. Setting $\alpha = 1$ directly in the definition gives $I(1) = \displaystyle\int_0^\infty \dfrac{e^{-x} - e^{-x}}{x}\,dx = 0$, so $C = 0$ and therefore:
$$I(\alpha) = \int_0^\infty \dfrac{e^{-x} - e^{-\alpha x}}{x}\,dx = \ln\alpha \qquad (\alpha > 0).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-5-4-1',
            number: '5.4.1',
            title: String.raw`Classifying Stationary Points of a Coupled Cubic`,
            difficulty: 'Foundational',
            promptTex: String.raw`Find all stationary points of $f(x, y) = x^3 + y^3 - 3xy$ and classify each using the Hessian determinant test.`,
            hintTex: String.raw`Solve $f_x = 3x^2 - 3y = 0$ for $y$ in terms of $x$, then substitute into $f_y = 0$.`,
            solutionTex: String.raw`Setting the gradient to zero:
$$f_x = 3(x^2 - y) = 0 \implies y = x^2; \qquad f_y = 3(y^2 - x) = 3(x^4 - x) = 3x(x^3 - 1) = 0.$$
Real stationary points are $(0, 0)$ and $(1, 1)$. Compute the Hessian entries:
$$f_{xx} = 6x, \qquad f_{xy} = -3, \qquad f_{yy} = 6y, \qquad D = 36xy - 9.$$
- At $(0, 0)$: $D = -9 < 0 \implies$ **saddle point**.
- At $(1, 1)$: $f_{xx} = 6 > 0$ and $D = 36 - 9 = 27 > 0 \implies$ **local minimum** with $f(1, 1) = -1$.`,
          },
          {
            id: 'prob-5-4-2',
            number: '5.4.2',
            title: String.raw`Minimum-Area Cylindrical Reactor via Lagrange Multipliers`,
            difficulty: 'Standard',
            promptTex: String.raw`A closed cylindrical batch reactor of radius $r > 0$ and height $h > 0$ must hold a fixed volume $V_0 = \pi r^2 h$. Use Lagrange multipliers to minimize its total outer surface area $S(r, h) = 2\pi r^2 + 2\pi r h$ and find the optimal height-to-radius aspect ratio $h/r$.`,
            hintTex: String.raw`Write $\nabla S = \lambda \nabla(\pi r^2 h)$ and eliminate $\lambda$ between the two component equations.`,
            solutionTex: String.raw`Form $\mathcal{L}(r, h, \lambda) = 2\pi r^2 + 2\pi r h - \lambda(\pi r^2 h - V_0)$:
\begin{align*}
\dfrac{\partial \mathcal{L}}{\partial r} &= 4\pi r + 2\pi h - 2\pi\lambda r h = 0 \implies 2r + h = \lambda r h, \\
\dfrac{\partial \mathcal{L}}{\partial h} &= 2\pi r - \pi\lambda r^2 = 0 \implies \lambda = \dfrac{2}{r}.
\end{align*}
Substituting $\lambda = \dfrac{2}{r}$ into the first equation yields:
$$2r + h = \left(\dfrac{2}{r}\right) r h = 2h \implies h = 2r \quad \left(\dfrac{h}{r} = 2\right).$$
With $V_0 = \pi r^2(2r) = 2\pi r^3$, the unique minimum-area proportions are $r = \left(\dfrac{V_0}{2\pi}\right)^{1/3}$ and $h = 2r$ (diameter equals height).`,
          },
          {
            id: 'prob-5-4-3',
            number: '5.4.3',
            title: String.raw`Parameter Differentiation of a Logarithmic Integral`,
            difficulty: 'Standard',
            promptTex: String.raw`Using Leibniz's rule on $J(\alpha) = \displaystyle\int_0^1 \dfrac{x^\alpha - 1}{\ln x}\,dx$ for $\alpha > -1$, find a closed-form expression for $J(\alpha)$.`,
            hintTex: String.raw`Use $\dfrac{\partial}{\partial\alpha}\left(x^\alpha\right) = x^\alpha \ln x$ to cancel $\ln x$ in the denominator.`,
            solutionTex: String.raw`Differentiating under the integral sign with respect to $\alpha > -1$:
$$J'(\alpha) = \int_0^1 \dfrac{\partial}{\partial \alpha}\!\left(\dfrac{x^\alpha - 1}{\ln x}\right)dx = \int_0^1 \dfrac{x^\alpha \ln x}{\ln x}\,dx = \int_0^1 x^\alpha\,dx = \left[\dfrac{x^{\alpha + 1}}{\alpha + 1}\right]_0^1 = \dfrac{1}{\alpha + 1}.$$
Integrating with respect to $\alpha$ gives $J(\alpha) = \ln(\alpha + 1) + C$. Since $J(0) = \displaystyle\int_0^1 \dfrac{1 - 1}{\ln x}\,dx = 0$, we obtain $C = 0$ and:
$$J(\alpha) = \int_0^1 \dfrac{x^\alpha - 1}{\ln x}\,dx = \ln(\alpha + 1) \qquad (\alpha > -1).$$`,
          },
          {
            id: 'prob-5-4-4',
            number: '5.4.4',
            title: String.raw`Chemical Equilibrium via Constrained Gibbs Energy Minimization`,
            difficulty: 'Derivation',
            promptTex: String.raw`An ideal gas mixture at fixed $(T, P)$ undergoes the dissociation reaction $\mathrm{A}(g) \rightleftharpoons 2\mathrm{B}(g)$, with molar amounts $n_A, n_B > 0$ constrained by atom conservation $g(n_A, n_B) = n_A + \dfrac{1}{2}n_B = n_0$. Given chemical potentials $\mu_i = \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\neq i}} = \mu_i^\circ(T) + RT\ln\!\left(\dfrac{P_i}{P^\circ}\right)$, use Lagrange multipliers to prove the equilibrium condition $\mu_A = 2\mu_B$ and derive the mass-action law $K_P = \dfrac{(P_B/P^\circ)^2}{P_A/P^\circ} = e^{-\Delta_r G^\circ/(RT)}$, where $\Delta_r G^\circ = 2\mu_B^\circ - \mu_A^\circ$.`,
            solutionTex: String.raw`Set up the Lagrangian $\mathcal{L}(n_A, n_B, \lambda) = G(n_A, n_B) - \lambda\left(n_A + \dfrac{1}{2}n_B - n_0\right)$ and enforce stationarity at fixed $(T, P)$:
\begin{align*}
\dfrac{\partial \mathcal{L}}{\partial n_A} &= \left(\dfrac{\partial G}{\partial n_A}\right)_{T,P,n_B} - \lambda = \mu_A - \lambda = 0 \implies \mu_A = \lambda, \\
\dfrac{\partial \mathcal{L}}{\partial n_B} &= \left(\dfrac{\partial G}{\partial n_B}\right)_{T,P,n_A} - \dfrac{1}{2}\lambda = \mu_B - \dfrac{1}{2}\lambda = 0 \implies 2\mu_B = \lambda.
\end{align*}
Eliminating $\lambda$ gives the exact chemical equilibrium criterion $\Delta_r G = 2\mu_B - \mu_A = 0$, or $\mu_A = 2\mu_B$. Substituting $\mu_i = \mu_i^\circ + RT\ln(P_i/P^\circ)$ yields:
$$0 = (2\mu_B^\circ - \mu_A^\circ) + RT\ln\!\left[\dfrac{(P_B/P^\circ)^2}{P_A/P^\circ}\right] = \Delta_r G^\circ + RT\ln K_P,$$
which rearranges directly to $K_P = e^{-\Delta_r G^\circ / (RT)}$.`,
          },
        ],
        formulaSheet: [
          {
            name: '2D Hessian Determinant Test',
            formulaTex: String.raw`\displaystyle D = f_{xx}f_{yy} - f_{xy}^2 \quad \text{at } \nabla f = \mathbf{0}`,
            conditionNote: String.raw`$D > 0, f_{xx} > 0$: min; $D > 0, f_{xx} < 0$: max; $D < 0$: saddle (transition state)`,
          },
          {
            name: 'Lagrange Multiplier Condition',
            formulaTex: String.raw`\displaystyle \nabla f(\mathbf{x}) = \sum_{k=1}^{m} \lambda_k \nabla g_k(\mathbf{x}), \qquad g_k(\mathbf{x}) = c_k`,
            conditionNote: String.raw`Requires linearly independent constraint gradients $\nabla g_k$; check boundaries separately`,
          },
          {
            name: 'Leibniz Integral Rule',
            formulaTex: String.raw`\displaystyle \dfrac{d}{d\alpha}\int_{u(\alpha)}^{v(\alpha)} f(x, \alpha)\,dx = f(v,\alpha)v'(\alpha) - f(u,\alpha)u'(\alpha) + \int_{u(\alpha)}^{v(\alpha)} \dfrac{\partial f}{\partial \alpha}\,dx`,
            conditionNote: String.raw`Boundary terms vanish when limits $u, v$ are independent of $\alpha$`,
          },
          {
            name: 'Canonical Boltzmann Probability',
            formulaTex: String.raw`\displaystyle p_i = \dfrac{e^{-\beta E_i}}{Z}, \qquad Z = \sum_i e^{-\beta E_i}, \qquad \langle E\rangle = -\dfrac{\partial \ln Z}{\partial \beta}`,
            conditionNote: String.raw`Maximizes entropy $S = -k_B \sum p_i\ln p_i$ at fixed $\langle E\rangle$ with $\beta = 1/(k_B T)$`,
          },
          {
            name: 'Chemical Equilibrium Mass-Action Criterion',
            formulaTex: String.raw`\displaystyle \Delta_r G = \sum_i \nu_i \mu_i = 0 \implies K = \exp\!\left(-\dfrac{\Delta_r G^\circ}{R T}\right)`,
            conditionNote: String.raw`Derived by minimizing $G(\{n_i\})$ at constant $(T, P)$ under elemental conservation`,
          },
        ],
        commonMistakes: [
          String.raw`Checking only $f_{xx} > 0$ without checking $D = f_{xx}f_{yy} - f_{xy}^2 > 0$: a steep negative $f_{xy}^2$ can still turn a point into a saddle!`,
          String.raw`Forgetting to solve the constraint equation $g(\mathbf{x}) = c$ alongside $\nabla f = \lambda \nabla g$, or assuming $\lambda$ cannot vanish ($\lambda = 0$ occurs whenever an unconstrained stationary point happens to lie on $g = c$).`,
          String.raw`Dropping the endpoint derivative terms $f(v(\alpha), \alpha)v'(\alpha) - f(u(\alpha), \alpha)u'(\alpha)$ when the integration limits themselves depend on $\alpha$.`,
          String.raw`Differentiating under an improper integral without verifying convergence of $\int |\partial f/\partial \alpha|\,dx$ (e.g., differentiating $\int_0^\infty \sin(\alpha x)\,dx$ blindly without an $e^{-\epsilon x}$ convergence factor).`,
        ],
      },
    ],
  };

export default chapter;
