import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 9,
    title: 'Ordinary Differential Equations',
    subtitle: 'First-order integrating factors, Wronskians, harmonic oscillators, driven resonance, Laplace transforms, coupled linear systems, and Runge–Kutta numerical methods.',
    sections: [
      {
        id: '9-1',
        chapterNumber: 9,
        sectionCode: '9.1',
        title: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '5-1'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'First-order, second-order, logistic autocatalytic, and consecutive A -> B -> C rate equations.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Separating and integrating the Clausius-Clapeyron differential equation dP/dT = Delta H_vap / (R T^2) * P.',
          },
        ],
        learningObjectives: [
          String.raw`Interpret first-order initial-value problems $y' = f(t, y)$ geometrically via direction fields and state the Picard–Lindelöf local existence/uniqueness conditions.`,
          String.raw`Solve separable, homogeneous ($y/x$), and Bernoulli ($y' + p(x)y = q(x)y^n$) differential equations cleanly.`,
          String.raw`Compute the linear integrating factor $\mu(t) = \exp\!\left(\int p(t)\,dt\right)$ to solve $y' + p(t)y = q(t)$ for arbitrary rate forcing.`,
          String.raw`Test for exactness $\partial M/\partial y = \partial N/\partial x$ and construct integrating factors $\mu(x)$ or $\mu(y)$ when an equation is inexact.`,
        ],
        overviewTex: String.raw`Nearly every dynamic law in chemistry and physics expresses a **rate of change** rather than an algebraic formula: reaction concentrations evolve via $d[A]/dt = -k[A]^n$, vapor pressures respond to temperature via $dP/dT = \Delta H_{\text{vap}} P/(RT^2)$, and radioactive nuclei decay exponentially. Solving these **first-order ordinary differential equations (ODEs)** turns differential rate laws into explicit time or temperature trajectories.

In this section we organize first-order ODEs into five exact solution techniques: **separation of variables**, **linear integrating factors**, **exact differentials**, **inexact-to-exact multipliers**, and **homogeneous/Bernoulli substitutions**.`,
        lectureBlocks: [
          {
            id: '9-1-direction-separable',
            heading: 'Direction Fields, Uniqueness, and Separable Equations',
            bodyTex: String.raw`An explicit first-order IVP takes the form:
$$\dfrac{dy}{dx} = f(x, y), \qquad y(x_0) = y_0.$$
By the **Picard–Lindelöf Theorem**, if both $f$ and $\partial f/\partial y$ are continuous on an open rectangle containing $(x_0, y_0)$, then a **unique** local solution curve exists passing through $(x_0, y_0)$, meaning distinct integral curves never cross! (For example, $y' = 3y^{2/3}$ has $\partial f/\partial y = 2y^{-1/3}$ blowing up at $y = 0$, allowing both $y \equiv 0$ and $y = x^3$ through $(0,0)$.)

When $f(x, y) = g(x)h(y)$ factors into functions of $x$ and $y$ alone, the ODE is **separable**:
$$\int \dfrac{dy}{h(y)} = \int g(x)\,dx + C \qquad \bigl(\text{plus any constant equilibrium roots } h(y_*) = 0\bigr).$$`,
          },
          {
            id: '9-1-integrating-factor',
            heading: 'Linear First-Order ODEs and the Integrating Factor',
            bodyTex: String.raw`Every linear first-order ODE can be written in standard form:
$$\dfrac{dy}{dt} + p(t)\,y = q(t).$$
We look for a positive multiplier $\mu(t)$ such that the left-hand side collapses into a single product-rule derivative $\dfrac{d}{dt}[\mu(t)y] = \mu(t)y' + \mu'(t)y$. Comparing with $\mu(t)y' + \mu(t)p(t)y$ requires $\mu'(t) = p(t)\mu(t)$, yielding the **integrating factor**:
$$\mu(t) = \exp\!\left(\int p(t)\,dt\right) \implies \dfrac{d}{dt}\bigl[\mu(t)\,y(t)\bigr] = \mu(t)\,q(t) \implies y(t) = \dfrac{1}{\mu(t)}\left[\int \mu(t)q(t)\,dt + C\right].$$
Notice that the general solution splits naturally into a **homogeneous decay term** $C/\mu(t)$ (set by initial condition) plus a **particular forced response** driven by $q(t)$.`,
          },
          {
            id: '9-1-exact-bernoulli',
            heading: 'Exact Equations, Integrating Multipliers, and Bernoulli Substitutions',
            bodyTex: String.raw`A differential form $M(x, y)\,dx + N(x, y)\,dy = 0$ is **exact** on a simply connected domain if there exists a potential function $\Phi(x, y)$ with $d\Phi = M\,dx + N\,dy$ (matching Section 5.1 exact thermodynamics state functions!). By Clairaut's theorem on mixed partials, exactness holds if and only if:
$$\dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}, \qquad \text{with implicit solution } \Phi(x, y) = C.$$
If $M_y \neq N_x$, an integrating factor depending purely on $x$ exists when $\dfrac{M_y - N_x}{N} = \psi(x)$ depends solely on $x$ (giving $\mu(x) = e^{\int \psi(x)\,dx}$); analogously, if $\dfrac{N_x - M_y}{M} = \chi(y)$ depends only on $y$, then $\mu(y) = e^{\int \chi(y)\,dy}$.

Finally, two classic substitutions reduce nonlinear ODEs back to linear or separable forms:
\begin{itemize}
  \item \textbf{Homogeneous (Degree-$0$ Scaling):} If $y' = F(y/x)$, substitute $v = y/x$ ($y = vx$, $y' = v + x\,dv/dx$) to get the separable ODE $x\,dv/dx = F(v) - v$.
  \item \textbf{Bernoulli ODE:} $y' + p(x)y = q(x)y^n$ ($n \neq 0, 1$) becomes linear via $u = y^{1-n}$:
  $$\dfrac{du}{dx} + (1 - n)p(x)\,u = (1 - n)q(x).$$
\end{itemize}`,
          },
        ],
        visualId: 'ode-slope-integrating',
        workedExamples: [
          {
            id: 'ex-9-1-1',
            number: 'Example 9.1.1',
            title: String.raw`Consecutive First-Order Reaction $A \xrightarrow{k_1} B \xrightarrow{k_2} C$`,
            promptTex: String.raw`In chemical kinetics, reactant $A$ decays as $[A](t) = A_0 e^{-k_1 t}$ while intermediate $B$ satisfies
$$\dfrac{d[B]}{dt} + k_2 [B] = k_1 A_0 e^{-k_1 t}, \qquad [B](0) = 0 \quad (k_1, k_2 > 0).$$
Solve for $[B](t)$ using an integrating factor (considering both $k_2 \neq k_1$ and $k_2 = k_1$), and find the time $t_{\max}$ at which $[B]$ peaks.`,
            stepsNote: String.raw`Always normalize to standard form $y' + p(t)y = q(t)$ before computing $\mu(t)$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the integrating factor.}
Here $p(t) = k_2$, so $\mu(t) = e^{\int k_2\,dt} = e^{k_2 t}$. Multiplying both sides:
$$\dfrac{d}{dt}\bigl(e^{k_2 t}[B]\bigr) = k_1 A_0 e^{(k_2 - k_1)t}.$$

\textbf{Step 2: Integrate both cases ($k_2 \neq k_1$ vs. $k_2 = k_1$).}
- For $k_2 \neq k_1$:
$$e^{k_2 t}[B](t) = \dfrac{k_1 A_0}{k_2 - k_1}e^{(k_2 - k_1)t} + C.$$
Enforcing $[B](0) = 0$ gives $C = -\dfrac{k_1 A_0}{k_2 - k_1}$, yielding the classic Bateman equation:
$$[B](t) = \dfrac{k_1 A_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr).$$
- For $k_2 = k_1 = k$: $\dfrac{d}{dt}(e^{kt}[B]) = k A_0 \implies [B](t) = k A_0 t\,e^{-kt}$.

\textbf{Step 3: Peak intermediate time $t_{\max}$.}
Setting $\dfrac{d[B]}{dt} = 0$ when $k_2 \neq k_1$ requires $k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$, so:
$$t_{\max} = \dfrac{\ln(k_2/k_1)}{k_2 - k_1} \qquad (\text{and } t_{\max} = 1/k \text{ when } k_2 = k_1).$$`,
          },
          {
            id: 'ex-9-1-2',
            number: 'Example 9.1.2',
            title: String.raw`Logistic Autocatalysis via Partial Fractions (and Bernoulli Check)`,
            promptTex: String.raw`In autocatalytic kinetics ($A + B \xrightarrow{k} 2B$), conservation $[A] + [B] = C_{\text{tot}}$ gives the logistic ODE
$$\dfrac{dy}{dt} = k\,y\,(C_{\text{tot}} - y), \qquad y(0) = y_0 \in (0, C_{\text{tot}}).$$
Solve for $y(t)$ explicitly and locate its inflection point.`,
            solutionTex: String.raw`\textbf{Step 1: Separate variables and decompose by partial fractions.}
$$\dfrac{dy}{y(C_{\text{tot}} - y)} = k\,dt \implies \dfrac{1}{C_{\text{tot}}}\left(\dfrac{1}{y} + \dfrac{1}{C_{\text{tot}} - y}\right)dy = k\,dt.$$

\textbf{Step 2: Integrate and solve for $y(t)$.}
$$\ln\!\left(\dfrac{y}{C_{\text{tot}} - y}\right) = C_{\text{tot}}k t + \ln\!\left(\dfrac{y_0}{C_{\text{tot}} - y_0}\right) \implies \dfrac{y}{C_{\text{tot}} - y} = \dfrac{y_0}{C_{\text{tot}} - y_0}e^{C_{\text{tot}} k t}.$$
Isolating $y(t)$ gives the sigmoidal logistic curve:
$$y(t) = \dfrac{C_{\text{tot}}\,y_0}{y_0 + (C_{\text{tot}} - y_0)e^{-C_{\text{tot}}k t}}.$$
(\emph{Bernoulli alternative:} Rewrite $y' - k C_{\text{tot}} y = -k y^2$ with $u = y^{-1}$, giving the linear ODE $u' + k C_{\text{tot}} u = k$!)

\textbf{Step 3: Inflection point (maximum reaction rate).}
By the chain rule, $y'' = k(C_{\text{tot}} - 2y)y' = 0 \implies y = C_{\text{tot}}/2$, where autocatalytic conversion rate peaks.`,
          },
          {
            id: 'ex-9-1-3',
            number: 'Example 9.1.3',
            title: String.raw`Making an Inexact Differential Equation Exact`,
            promptTex: String.raw`Test whether $(3xy + y^2)\,dx + (x^2 + xy)\,dy = 0$ is exact. If not, find an integrating factor $\mu(x)$ depending only on $x$ and solve the resulting exact equation implicitly.`,
            solutionTex: String.raw`\textbf{Step 1: Test exactness.}
Let $M = 3xy + y^2$ and $N = x^2 + xy$. Then $M_y = 3x + 2y$ while $N_x = 2x + y$. Since $M_y \neq N_x$, the ODE is **inexact**.

\textbf{Step 2: Find $\mu(x)$.}
Compute the ratio:
$$\psi(x) = \dfrac{M_y - N_x}{N} = \dfrac{(3x + 2y) - (2x + y)}{x^2 + xy} = \dfrac{x + y}{x(x + y)} = \dfrac{1}{x},$$
which depends cleanly on $x$ alone! Thus $\mu(x) = \exp\!\left(\int \dfrac{1}{x}\,dx\right) = x$.

\textbf{Step 3: Solve the multiplied exact equation.}
Multiplying by $x$ yields $(3x^2 y + x y^2)\,dx + (x^3 + x^2 y)\,dy = 0$. Checking: $\tilde{M}_y = 3x^2 + 2xy = \tilde{N}_x$. Integrating $\tilde{M}$ with respect to $x$:
$$\Phi(x, y) = \int (3x^2 y + x y^2)\,dx = x^3 y + \dfrac{1}{2}x^2 y^2 + g(y).$$
Matching $\Phi_y = x^3 + x^2 y + g'(y) = \tilde{N} = x^3 + x^2 y$ gives $g'(y) = 0$, so the general implicit solution is:
$$x^3 y + \dfrac{1}{2}x^2 y^2 = C.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-1-1',
            number: '9.1.1',
            title: String.raw`Clausius–Clapeyron Phase Boundary Integration`,
            difficulty: 'Foundational',
            promptTex: String.raw`Integrating the ideal-gas Clausius–Clapeyron ODE $\dfrac{dP}{dT} = \dfrac{\Delta H_{\text{vap}}}{R T^2} P$ (with constant $\Delta H_{\text{vap}}$) from $(T_1, P_1)$ to $(T_2, P_2)$, derive $\ln(P_2/P_1)$ as a function of $T_1, T_2$.`,
            hintTex: String.raw`Separate variables into $dP/P$ and $(\Delta H_{\text{vap}}/R) T^{-2}\,dT$.`,
            solutionTex: String.raw`Separating variables and integrating between definite limits:
$$\int_{P_1}^{P_2} \dfrac{dP}{P} = \dfrac{\Delta H_{\text{vap}}}{R}\int_{T_1}^{T_2} \dfrac{dT}{T^2} \implies \ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta H_{\text{vap}}}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right).$$`,
          },
          {
            id: 'prob-9-1-2',
            number: '9.1.2',
            title: String.raw`Linear Variable-Coefficient Integrating Factor`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve the initial-value problem $x\,y' + 3y = 5x^2$ ($x > 0$), $y(1) = 2$.`,
            hintTex: String.raw`First divide by $x$ to reach standard linear form $y' + (3/x)y = 5x$.`,
            solutionTex: String.raw`Standard form: $y' + \dfrac{3}{x}y = 5x$, giving integrating factor $\mu(x) = e^{\int (3/x)\,dx} = x^3$.
Multiplying through:
$$\dfrac{d}{dx}\bigl(x^3 y\bigr) = 5x^4 \implies x^3 y = x^5 + C \implies y(x) = x^2 + \dfrac{C}{x^3}.$$
Using $y(1) = 1 + C = 2 \implies C = 1$, so $y(x) = x^2 + x^{-3}$.`,
          },
          {
            id: 'prob-9-1-3',
            number: '9.1.3',
            title: String.raw`Homogeneous Scaling Substitution`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve $\dfrac{dy}{dx} = \dfrac{x^2 + y^2}{xy}$ for $x, y > 0$ with $y(1) = 2$.`,
            solutionTex: String.raw`Rewrite as $\dfrac{dy}{dx} = \dfrac{x}{y} + \dfrac{y}{x} = \dfrac{1}{v} + v$, where $v = y/x$ ($y = vx \implies y' = v + x\,dv/dx$).
Substituting:
$$v + x\dfrac{dv}{dx} = \dfrac{1}{v} + v \implies v\,dv = \dfrac{dx}{x}.$$
Integrating gives $\dfrac{1}{2}v^2 = \ln x + C \implies y^2 = 2x^2(\ln x + C)$. Since $y(1) = 2$, $4 = 2(0 + C) \implies C = 2$, so $y(x) = x\sqrt{4 + 2\ln x}$.`,
          },
          {
            id: 'prob-9-1-4',
            number: '9.1.4',
            title: String.raw`Bernoulli Equation with Square-Root Non-Linearity`,
            difficulty: 'Derivation',
            promptTex: String.raw`Solve the Bernoulli IVP $y' + \dfrac{1}{x}y = x\sqrt{y}$ ($x > 0$) subject to $y(1) = 4$.`,
            solutionTex: String.raw`Here $n = 1/2$, so set $u = y^{1 - 1/2} = y^{1/2}$ ($u' = \dfrac{1}{2}y^{-1/2}y'$). Dividing the ODE by $2\sqrt{y}$:
$$u' + \dfrac{1}{2x}u = \dfrac{x}{2}.$$
The integrating factor is $\mu(x) = e^{\int dx/(2x)} = \sqrt{x}$:
$$\dfrac{d}{dx}\bigl(\sqrt{x}\,u\bigr) = \dfrac{1}{2}x^{3/2} \implies \sqrt{x}\,u = \dfrac{1}{5}x^{5/2} + C \implies \sqrt{y} = \dfrac{x^2}{5} + \dfrac{C}{\sqrt{x}}.$$
With $y(1) = 4 \implies 2 = \dfrac{1}{5} + C \implies C = \dfrac{9}{5}$, so $y(x) = \left(\dfrac{x^2}{5} + \dfrac{9}{5\sqrt{x}}\right)^2$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Linear First-Order Integrating Factor',
            formulaTex: String.raw`\displaystyle y' + p(t)y = q(t) \implies \mu(t) = e^{\int p(t)\,dt}, \quad y(t) = \dfrac{1}{\mu(t)}\left[\int \mu(t)q(t)\,dt + C\right]`,
            conditionNote: String.raw`Requires leading coefficient of $y'$ normalized to $1$`,
          },
          {
            name: 'Exactness Criterion & Potential',
            formulaTex: String.raw`\displaystyle M(x,y)\,dx + N(x,y)\,dy = 0 \text{ exact} \iff \dfrac{\partial M}{\partial y} = \dfrac{\partial N}{\partial x}`,
            conditionNote: String.raw`General solution is $\Phi(x,y) = C$ with $\Phi_x = M, \Phi_y = N$`,
          },
          {
            name: 'Bernoulli & Homogeneous Substitutions',
            formulaTex: String.raw`\displaystyle y' + p(x)y = q(x)y^n \xrightarrow{u = y^{1-n}} u' + (1-n)p(x)u = (1-n)q(x)`,
            conditionNote: String.raw`For $y' = F(y/x)$, set $v = y/x$ so $x v' = F(v) - v$`,
          },
        ],
        commonMistakes: [
          String.raw`Computing the integrating factor $\mu(t) = \exp\!\left(\int p(t)\,dt\right)$ BEFORE dividing the ODE by a non-unit coefficient on $y'$ (always normalize $a(t)y' + b(t)y = f(t)$ first!).`,
          String.raw`Dropping equilibrium solutions $h(y_*) = 0$ when dividing by $h(y)$ during separation of variables.`,
          String.raw`Forgetting to integrate the constant $C$ multiplied by $\mu(t)^{-1}$ in linear ODEs (writing $y = \mu^{-1}\int \mu q\,dt + C$ instead of $\mu^{-1}[\int \mu q\,dt + C]$).`,
        ],
      },
      {
        id: '9-2',
        chapterNumber: 9,
        sectionCode: '9.2',
        title: 'Second-Order Linear Homogeneous ODEs, Wronskian, Damping, and Cauchy–Euler Equations',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['9-1', '2-2', '3-3'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Harmonic approximation V(x) ~ k x^2 / 2 yielding natural frequency omega_0 = sqrt(k/mu) and damped bond relaxation.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a 1D/2D Box',
            context: 'Solving the 1D time-independent Schrödinger ODE psi\'\' + k^2 psi = 0 and quantum tunneling evanescence psi\'\' - kappa^2 psi = 0.',
          },
        ],
        learningObjectives: [
          String.raw`Apply superposition and test whether $\{y_1, y_2\}$ forms a fundamental solution set using the Wronskian $W(y_1, y_2)$ and Abel's identity.`,
          String.raw`Find a second linearly independent solution $y_2(x) = u(x)y_1(x)$ via Reduction of Order (critical for repeated roots and Frobenius ODEs).`,
          String.raw`Solve constant-coefficient homogeneous ODEs $ay'' + by' + cy = 0$ and classify Undamped, Underdamped, Critically Damped, and Overdamped oscillator dynamics.`,
          String.raw`Solve Cauchy–Euler (equidimensional) equations $x^2 y'' + \alpha x y' + \beta y = 0$ using trial powers $y = x^r$ and logarithmic transforms.`,
        ],
        overviewTex: String.raw`Second-order linear differential equations form the structural backbone of classical mechanics, chemical bond vibrations, electrical circuits, and the 1D time-independent Schrödinger equation. Unlike nonlinear equations, homogeneous linear equations obey the **Principle of Superposition**: any linear combination $c_1 y_1 + c_2 y_2$ of two solutions is automatically a solution, and finding **two linearly independent** solutions solves the entire 2D solution space!

In this section we bridge linear algebra (Wronskians from Section 3.3) with calculus: **Abel's identity** tracks the Wronskian without knowing $y_1, y_2$, **Reduction of Order** constructs $y_2$ from a single known solution $y_1$, and characteristic polynomials solve both **constant-coefficient oscillators** and **Cauchy–Euler radial equations**.`,
        lectureBlocks: [
          {
            id: '9-2-wronskian-abel',
            heading: "Fundamental Solution Sets, Wronskian, and Abel's Identity",
            bodyTex: String.raw`Consider the normalized homogeneous linear second-order ODE on an interval $I$ where $p, q$ are continuous:
$$y'' + p(x)\,y' + q(x)\,y = 0.$$
Two solutions $y_1, y_2$ span every solution $y = c_1 y_1 + c_2 y_2$ (a **fundamental set**) if and only if their **Wronskian determinant** $W(x) = y_1 y_2' - y_1' y_2$ is nonzero on $I$. Differentiating $W$ directly gives $W' = y_1 y_2'' - y_1'' y_2 = -p(x)(y_1 y_2' - y_1' y_2) = -p(x)W$, yielding **Abel's Identity**:
\begin{theorem}[Abel's Wronskian Identity]
For any two solutions $y_1, y_2$ of $y'' + p(x)y' + q(x)y = 0$, the Wronskian obeys the exact first-order formula:
$$W(x) = W(x_0)\exp\!\left(-\int_{x_0}^{x} p(t)\,dt\right).$$
Consequently, $W(x)$ is either **identically zero** everywhere on $I$ or **never zero** on $I$.
\end{theorem}
In quantum mechanics, the 1D Schrödinger equation $\psi'' + \dfrac{2m}{\hbar^2}(E - V(x))\psi = 0$ has $p(x) \equiv 0$, so $W(\psi_1, \psi_2) = \text{constant}$ everywhere, which directly proves conservation of probability flux across potential barriers!`,
          },
          {
            id: '9-2-reduction-order',
            heading: 'Reduction of Order (Building a Second Solution)',
            bodyTex: String.raw`If one nontrivial solution $y_1(x)$ is already known, substituting $y_2(x) = u(x)\,y_1(x)$ eliminates the $u$ term because $y_1$ solves the homogeneous ODE, reducing the equation to a separable first-order ODE in $v = u'$:
$$y_1 u'' + (2y_1' + p(x)y_1)u' = 0 \implies u'(x) = \dfrac{1}{[y_1(x)]^2}\exp\!\left(-\int p(x)\,dx\right) = \dfrac{W(x)}{[y_1(x)]^2}.$$
Integrating $u'$ yields $y_2(x) = y_1(x)\int \dfrac{e^{-\int p(x)\,dx}}{[y_1(x)]^2}\,dx$, automatically guaranteeing $W(y_1, y_2) \neq 0$!`,
          },
          {
            id: '9-2-constant-coeff-damping',
            heading: 'Constant Coefficients, Damping Regimes, and Cauchy–Euler ODEs',
            bodyTex: String.raw`For $a y'' + b y' + c y = 0$ ($a > 0$), substituting $y = e^{rx}$ yields the **characteristic polynomial** $a r^2 + b r + c = 0$ with roots $r_{1,2} = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$. Defining natural frequency $\omega_0 = \sqrt{c/a}$ and damping ratio $\zeta = \dfrac{b}{2\sqrt{ac}}$ ($y'' + 2\zeta\omega_0 y' + \omega_0^2 y = 0$):
\begin{enumerate}
  \item \textbf{Overdamped ($\zeta > 1$, $b^2 - 4ac > 0$):} Distinct real roots $r_1 \neq r_2 \implies y(t) = c_1 e^{r_1 t} + c_2 e^{r_2 t}$ (sluggish non-oscillatory relaxation).
  \item \textbf{Critically Damped ($\zeta = 1$, $b^2 - 4ac = 0$):} Repeated root $r = -b/(2a) = -\omega_0$. Reduction of order produces the extra $t$ factor:
  $$y(t) = (c_1 + c_2 t)e^{rt} \qquad (\text{fastest return to equilibrium without overshoot}).$$
  \item \textbf{Underdamped / Undamped ($0 \le \zeta < 1$, $b^2 - 4ac < 0$):} Complex conjugate roots $r = \alpha \pm i\omega_d$ ($\alpha = -\zeta\omega_0$, $\omega_d = \omega_0\sqrt{1-\zeta^2}$) combine by Euler's formula into real damped oscillations:
  $$y(t) = e^{\alpha t}\bigl(c_1\cos(\omega_d t) + c_2\sin(\omega_d t)\bigr).$$
\end{enumerate}

**Cauchy–Euler (Equidimensional) ODE:** $x^2 y'' + \alpha x y' + \beta y = 0$ ($x > 0$, invariant under $x \mapsto kx$, ubiquitous in spherical electrostatic and centrifugal barriers!). Substituting $y = x^r$ (equivalently $t = \ln x$) gives the **indicial equation** $r(r - 1) + \alpha r + \beta = 0$:
\begin{itemize}
  \item Distinct real roots $r_1 \neq r_2$: $y = c_1 x^{r_1} + c_2 x^{r_2}$.
  \item Repeated root $r$: $y = (c_1 + c_2\ln x)x^r$ (Reduction of Order gives $\ln x$!).
  \item Complex roots $\lambda \pm i\mu$: $y = x^\lambda\bigl[c_1\cos(\mu\ln x) + c_2\sin(\mu\ln x)\bigr]$.
\end{itemize}`,
          },
        ],
        visualId: 'ode-damping-phase',
        workedExamples: [
          {
            id: 'ex-9-2-1',
            number: 'Example 9.2.1',
            title: String.raw`Critical vs. Underdamped Vibrational Relaxation`,
            promptTex: String.raw`Solve the damped harmonic oscillator $y'' + 4y' + 4y = 0$ with $y(0) = 1$, $y'(0) = 3$, and compare it with $y'' + 4y' + 13y = 0$, $y(0) = 1$, $y'(0) = 3$.`,
            solutionTex: String.raw`\textbf{Case 1: Critically Damped ($y'' + 4y' + 4y = 0$).}
Characteristic equation: $r^2 + 4r + 4 = (r + 2)^2 = 0 \implies r = -2$ (repeated).
General solution: $y(t) = (c_1 + c_2 t)e^{-2t}$, so $y'(t) = (c_2 - 2c_1 - 2c_2 t)e^{-2t}$.
Initial conditions: $y(0) = c_1 = 1$ and $y'(0) = c_2 - 2 = 3 \implies c_2 = 5$:
$$y(t) = (1 + 5t)e^{-2t}.$$

\textbf{Case 2: Underdamped ($y'' + 4y' + 13y = 0$).}
Characteristic equation: $r^2 + 4r + 13 = (r + 2)^2 + 9 = 0 \implies r = -2 \pm 3i$.
General solution: $y(t) = e^{-2t}(c_1\cos 3t + c_2\sin 3t)$.
Enforcing $y(0) = c_1 = 1$ and $y'(0) = -2c_1 + 3c_2 = 3 \implies c_2 = \dfrac{5}{3}$:
$$y(t) = e^{-2t}\left(\cos 3t + \dfrac{5}{3}\sin 3t\right).$$`,
          },
          {
            id: 'ex-9-2-2',
            number: 'Example 9.2.2',
            title: String.raw`Reduction of Order on a Bessel-Type / Variable-Coefficient ODE`,
            promptTex: String.raw`Verify that $y_1(x) = x$ solves $x^2 y'' - x(x + 2)y' + (x + 2)y = 0$ ($x > 0$), then use Reduction of Order (via Abel's Wronskian formula) to construct a second independent solution $y_2(x)$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify $y_1 = x$ and normalize $p(x)$.}
Check: $x^2(0) - x(x+2)(1) + (x+2)(x) = 0$. Dividing by $x^2$ puts the ODE into standard form:
$$y'' - \left(1 + \dfrac{2}{x}\right)y' + \dfrac{x + 2}{x^2}y = 0 \implies p(x) = -1 - \dfrac{2}{x}.$$

\textbf{Step 2: Apply Abel's Wronskian / Reduction of Order formula.}
$$\exp\!\left(-\int p(x)\,dx\right) = \exp\!\left(\int\left(1 + \dfrac{2}{x}\right)dx\right) = x^2 e^x.$$
Therefore:
$$u'(x) = \dfrac{x^2 e^x}{[y_1(x)]^2} = \dfrac{x^2 e^x}{x^2} = e^x \implies u(x) = e^x \implies y_2(x) = x\,e^x.$$
Checking the Wronskian: $W(x, x e^x) = x(e^x + x e^x) - 1(x e^x) = x^2 e^x \neq 0$ for all $x > 0$!`,
          },
          {
            id: 'ex-9-2-3',
            number: 'Example 9.2.3',
            title: String.raw`Cauchy–Euler Radial Equation for a Spherical Potential`,
            promptTex: String.raw`Solve the radial Laplace/centrifugal-type Cauchy–Euler equation
$$r^2 R''(r) + 2 r R'(r) - \ell(\ell + 1) R(r) = 0 \qquad (r > 0, \; \ell \in \mathbb{Z}_{\ge 0}),$$
which governs both the radial dependence of electrostatic multipoles and the zero-potential limit of the 3D Schrödinger equation.`,
            solutionTex: String.raw`Substitute $R(r) = r^\gamma$ ($R' = \gamma r^{\gamma-1}$, $R'' = \gamma(\gamma-1)r^{\gamma-2}$):
$$\bigl[\gamma(\gamma - 1) + 2\gamma - \ell(\ell + 1)\bigr]r^\gamma = 0 \implies \gamma^2 + \gamma - \ell(\ell + 1) = (\gamma - \ell)(\gamma + \ell + 1) = 0.$$
Thus the two roots are $\gamma_1 = \ell$ (regular at $r = 0$) and $\gamma_2 = -(\ell + 1)$ (decaying as $r \to \infty$, governing electric multipole potentials $V_{\ell m} \propto r^{-(\ell+1)}$!):
$$R(r) = c_1 r^{\ell} + \dfrac{c_2}{r^{\ell + 1}}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-2-1',
            number: '9.2.1',
            title: String.raw`Abel's Identity Without Solving the ODE`,
            difficulty: 'Foundational',
            promptTex: String.raw`Let $y_1, y_2$ be solutions of Bessel's equation $x^2 y'' + x y' + (x^2 - \nu^2)y = 0$ ($x > 0$) satisfying $W(y_1, y_2)(2) = 5$. Without solving for $y_1$ or $y_2$, determine $W(y_1, y_2)(x)$ for all $x > 0$.`,
            hintTex: String.raw`Divide by $x^2$ to read off $p(x) = 1/x$, then integrate in Abel's formula.`,
            solutionTex: String.raw`In standard form, $y'' + \dfrac{1}{x}y' + \left(1 - \dfrac{\nu^2}{x^2}\right)y = 0$, so $p(x) = 1/x$. By Abel's identity:
$$W(x) = W(2)\exp\!\left(-\int_2^x \dfrac{dt}{t}\right) = 5\,e^{-\ln(x/2)} = \dfrac{10}{x}.$$`,
          },
          {
            id: 'prob-9-2-2',
            number: '9.2.2',
            title: String.raw`Overdamped vs. Complex Oscillations`,
            difficulty: 'Foundational',
            promptTex: String.raw`Find the general solution of (a) $2y'' - 5y' - 3y = 0$ and (b) $y'' - 6y' + 25y = 0$.`,
            solutionTex: String.raw`\textbf{(a)} Characteristic equation $2r^2 - 5r - 3 = (2r + 1)(r - 3) = 0 \implies r = -\dfrac{1}{2}, 3$, so $y(x) = c_1 e^{-x/2} + c_2 e^{3x}$.
\textbf{(b)} Characteristic equation $r^2 - 6r + 25 = (r - 3)^2 + 16 = 0 \implies r = 3 \pm 4i$, so $y(x) = e^{3x}(c_1\cos 4x + c_2\sin 4x)$.`,
          },
          {
            id: 'prob-9-2-3',
            number: '9.2.3',
            title: String.raw`Cauchy–Euler Repeated Root & Complex Indicial Root`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve (a) $x^2 y'' - 3x y' + 4y = 0$ ($x > 0$) and (b) $x^2 y'' + x y' + 4y = 0$ ($x > 0$).`,
            solutionTex: String.raw`\textbf{(a)} Indicial equation $r(r - 1) - 3r + 4 = r^2 - 4r + 4 = (r - 2)^2 = 0 \implies r = 2$ (repeated). Thus:
$$y(x) = (c_1 + c_2\ln x)x^2.$$
\textbf{(b)} Indicial equation $r(r - 1) + r + 4 = r^2 + 4 = 0 \implies r = \pm 2i$. Thus:
$$y(x) = c_1\cos(2\ln x) + c_2\sin(2\ln x).$$`,
          },
          {
            id: 'prob-9-2-4',
            number: '9.2.4',
            title: String.raw`Reduction of Order for Legendre's $\ell = 0$ Solution`,
            difficulty: 'Derivation',
            promptTex: String.raw`Clearly $y_1(x) = 1$ solves Legendre's $\ell = 0$ equation $(1 - x^2)y'' - 2x y' = 0$ on $(-1, 1)$. Use Reduction of Order to find the second singular Legendre function $Q_0(x) = y_2(x)$.`,
            solutionTex: String.raw`In standard form, $y'' - \dfrac{2x}{1 - x^2}y' = 0$, so $p(x) = -\dfrac{2x}{1 - x^2}$.
Computing $\exp\!\left(-\int p(x)\,dx\right) = \exp\!\left(\int \dfrac{2x}{1-x^2}\,dx\right) = \exp\bigl(-\ln(1 - x^2)\bigr) = \dfrac{1}{1 - x^2}$.
With $y_1(x) = 1$, $u'(x) = \dfrac{1}{1 - x^2}$, integrating via partial fractions yields:
$$Q_0(x) = \int \dfrac{dx}{1 - x^2} = \dfrac{1}{2}\ln\!\left(\dfrac{1 + x}{1 - x}\right) = \operatorname{artanh}(x),$$
which blows up logarithmically at the poles $x = \pm 1$ (explaining why quantum angular wavefunctions must discard $Q_\ell$!).`,
          },
        ],
        formulaSheet: [
          {
            name: "Wronskian & Abel's Identity",
            formulaTex: String.raw`\displaystyle W(y_1, y_2) = y_1 y_2' - y_1' y_2 = W(x_0)\exp\!\left(-\int_{x_0}^{x} p(t)\,dt\right)`,
            conditionNote: String.raw`Applies to normalized $y'' + p(x)y' + q(x)y = 0$`,
          },
          {
            name: 'Reduction of Order Formula',
            formulaTex: String.raw`\displaystyle y_2(x) = y_1(x)\int \dfrac{\exp\!\left(-\int p(x)\,dx\right)}{[y_1(x)]^2}\,dx`,
            conditionNote: String.raw`Constructs a second independent solution from $y_1$`,
          },
          {
            name: String.raw`Damping Regimes ($y'' + 2\zeta\omega_0 y' + \omega_0^2 y = 0$)`,
            formulaTex: String.raw`\displaystyle r = \omega_0\left(-\zeta \pm \sqrt{\zeta^2 - 1}\right), \qquad \zeta < 1 \text{ underdamped}, \;\; \zeta = 1 \text{ critical}, \;\; \zeta > 1 \text{ overdamped}`,
            conditionNote: String.raw`Repeated root multiplies second solution by $t$`,
          },
          {
            name: 'Cauchy–Euler Indicial Equation',
            formulaTex: String.raw`\displaystyle x^2 y'' + \alpha x y' + \beta y = 0 \implies r(r-1) + \alpha r + \beta = 0`,
            conditionNote: String.raw`Repeated root gives $(c_1 + c_2\ln x)x^r$ for $x > 0$`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $r^2 + \alpha r + \beta = 0$ instead of $r(r - 1) + \alpha r + \beta = 0$ for the Cauchy–Euler equation $x^2 y'' + \alpha x y' + \beta y = 0$.`,
          String.raw`Evaluating Abel's identity $W = W_0 e^{-\int p\,dx}$ using the un-normalized coefficient of $y'$ before dividing out the coefficient of $y''$.`,
          String.raw`Using $t\,e^{rt}$ as the second solution for a repeated Cauchy–Euler root (the scaling factor is $\ln x$, NOT $x$!).`,
        ],
      },
      {
        id: '9-3',
        chapterNumber: 9,
        sectionCode: '9.3',
        title: 'Nonhomogeneous Equations: Undetermined Coefficients, Variation of Parameters, and Driven Resonance',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-2'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Lorentz oscillator model of bound molecular electrons driven by monochromatic electromagnetic radiation.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Infrared vibrational excitation driven at the bond frequency omega_0 and resonance linewidth / Q-factor.',
          },
        ],
        learningObjectives: [
          String.raw`Solve $y'' + p(x)y' + q(x)y = g(x)$ via superposition $y = y_h + y_p$, separating the transient homogeneous decay from the particular driven response.`,
          String.raw`Construct trial particular solutions $y_p$ via Undetermined Coefficients, including the resonance multiplicity factor $x^s$ when forcing overlaps $y_h$.`,
          String.raw`Apply Variation of Parameters using the Wronskian ($u_1' = -y_2 g/W$, $u_2' = y_1 g/W$) to solve arbitrary forcing functions and variable-coefficient ODEs.`,
          String.raw`Analyze driven harmonic resonance $y'' + 2\zeta\omega_0 y' + \omega_0^2 y = (F_0/m)\cos(\omega t)$: amplitude magnification $M(\omega/\omega_0)$, phase lag $\delta$, quality factor $Q$, and beats.`,
        ],
        overviewTex: String.raw`Real molecules do not oscillate in isolation: infrared photons push polar chemical bonds at frequency $\omega$, NMR radiofrequency pulses torque nuclear spins, and reactors experience time-varying heat inputs. Mathematically, external forcing adds a nonzero right-hand side $g(t)$ to produce a **nonhomogeneous linear ODE** $L[y] = g(t)$.

Every solution decomposes cleanly into $y(t) = y_h(t) + y_p(t)$, where the **homogeneous transient** $y_h$ carries the two arbitrary constants (and decays away whenever damping is positive) while any **particular solution** $y_p$ locks onto the external drive. When the driving frequency $\omega$ approaches the oscillator's natural frequency $\omega_0$, the system exhibits **resonance**, explaining why molecules absorb light sharply at discrete vibrational and electronic frequencies.`,
        lectureBlocks: [
          {
            id: '9-3-undetermined-coeff',
            heading: 'Superposition and the Method of Undetermined Coefficients',
            bodyTex: String.raw`For a constant-coefficient ODE $ay'' + by' + cy = g(x)$ whose right-hand side consists of polynomials $P_k(x)$, exponentials $e^{\alpha x}$, sines/cosines $\cos(\beta x), \sin(\beta x)$, or finite products thereof, we construct a trial $y_p(x)$ of the **exact same family** and solve for its unknown coefficients algebraically.

**Crucial Modification Rule (Resonance):** If any term in the initial trial already solves the homogeneous equation $ay'' + by' + cy = 0$ (i.e., $\alpha$ or $\alpha + i\beta$ is a root of the characteristic polynomial of multiplicity $s \in \{1, 2\}$), multiply the entire trial block by $x^s$!
\begin{itemize}
  \item Forcing $g(x) = e^{rx}$ with $r$ a simple root ($s = 1$): try $y_p = A x e^{rx}$.
  \item Forcing $g(x) = e^{rx}$ with $r$ a double root ($s = 2$): try $y_p = A x^2 e^{rx}$.
\end{itemize}`,
          },
          {
            id: '9-3-variation-parameters',
            heading: 'Variation of Parameters (General Forcing via the Wronskian)',
            bodyTex: String.raw`Undetermined Coefficients fails for forcing terms like $\sec x$, $\ln x$, or $e^{-x}/x$, and fails completely when coefficients $(p(x), q(x))$ vary with $x$. **Variation of Parameters** solves **any** normalized linear ODE $y'' + p(x)y' + q(x)y = g(x)$ once $\{y_1, y_2\}$ is known!

Assume $y_p(x) = u_1(x)y_1(x) + u_2(x)y_2(x)$ and impose the auxiliary gauge constraint $u_1' y_1 + u_2' y_2 = 0$ so that $y_p'$ stays free of second derivatives $u_k''$. Substituting $y_p''$ into the ODE gives the $2 \times 2$ system:
$$\begin{pmatrix} y_1 & y_2 \\ y_1' & y_2' \end{pmatrix} \begin{pmatrix} u_1' \\ u_2' \end{pmatrix} = \begin{pmatrix} 0 \\ g(x) \end{pmatrix} \implies u_1'(x) = -\dfrac{y_2(x)g(x)}{W(y_1, y_2)}, \qquad u_2'(x) = \dfrac{y_1(x)g(x)}{W(y_1, y_2)}.$$
Integrating gives the **exact particular integral** (which is valid for every continuous $g(x)$!):
$$y_p(x) = -y_1(x)\int \dfrac{y_2(x)g(x)}{W(x)}\,dx + y_2(x)\int \dfrac{y_1(x)g(x)}{W(x)}\,dx.$$`,
          },
          {
            id: '9-3-driven-resonance',
            heading: 'Driven Damped Oscillations, Beats, and Spectral Resonance',
            bodyTex: String.raw`Consider a forced vibrational bond coordinate $x'' + 2\zeta\omega_0 x' + \omega_0^2 x = \dfrac{F_0}{m}\cos(\omega t)$. Using complex phasors $x_p(t) = \operatorname{Re}\!\left[X(\omega)e^{i\omega t}\right]$:
$$\bigl[(\omega_0^2 - \omega^2) + 2i\zeta\omega_0\omega\bigr] X(\omega) = \dfrac{F_0}{m} \implies x_p(t) = A(\omega)\cos\bigl(\omega t - \delta(\omega)\bigr),$$
with **steady-state amplitude** and **phase lag**:
$$A(\omega) = \dfrac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\zeta\omega_0\omega)^2}}, \qquad \tan\delta = \dfrac{2\zeta\omega_0\omega}{\omega_0^2 - \omega^2} \quad (\delta \in (0, \pi)).$$
Notice two pivotal physical limits:
\begin{enumerate}
  \item \textbf{Damped Resonance Peak ($0 < \zeta < 1/\sqrt{2}$):} Peak steady amplitude scales inversely with damping as $A_{\max} \approx \dfrac{F_0}{m\omega_0^2}\cdot Q$, where the **quality factor** is $Q = \dfrac{1}{2\zeta}$, and the phase lags by exactly $\delta = \pi/2$ at $\omega = \omega_0$.
  \item \textbf{Undamped Beats and Pure Resonance ($\zeta = 0$):} Starting from rest ($x(0) = x'(0) = 0$) at $\omega \neq \omega_0$ gives $x(t) = \dfrac{2 F_0/m}{\omega_0^2 - \omega^2}\sin\!\left(\dfrac{\omega_0 - \omega}{2}t\right)\sin\!\left(\dfrac{\omega_0 + \omega}{2}t\right)$ (low-frequency **beats**). As $\omega \to \omega_0$, L'Hôpital's rule yields **unbounded linear amplitude growth**: $x(t) = \dfrac{F_0}{2m\omega_0}t\sin(\omega_0 t)$!
\end{enumerate}`,
          },
        ],
        visualId: 'ode-driven-resonance',
        workedExamples: [
          {
            id: 'ex-9-3-1',
            number: 'Example 9.3.1',
            title: String.raw`Undetermined Coefficients with Multiplicity Resonance`,
            promptTex: String.raw`Solve the initial-value problem $y'' - 4y' + 4y = 6e^{2x} + 4x$ with $y(0) = 0$, $y'(0) = 1$.`,
            stepsNote: String.raw`Split $y_p = y_{p1} + y_{p2}$ by linearity and watch the multiplicity of root $r = 2$!`,
            solutionTex: String.raw`\textbf{Step 1: Homogeneous solution.}
Characteristic polynomial $(r - 2)^2 = 0$ gives double root $r = 2$ ($s = 2$), so $y_h(x) = (c_1 + c_2 x)e^{2x}$.

\textbf{Step 2: Particular solution for $6e^{2x}$ and $4x$.}
- Because $r = 2$ is a **double root** of $r^2 - 4r + 4 = 0$, try $y_{p1} = A x^2 e^{2x}$. Computing $y_{p1}' = (2Ax + 2Ax^2)e^{2x}$ and $y_{p1}'' = (2A + 8Ax + 4Ax^2)e^{2x}$:
$$y_{p1}'' - 4y_{p1}' + 4y_{p1} = 2A e^{2x} = 6e^{2x} \implies A = 3.$$
- For $4x$, try $y_{p2} = B x + C$: $0 - 4B + 4(Bx + C) = 4x \implies B = 1, \; C = 1$.
Thus $y(x) = (c_1 + c_2 x + 3x^2)e^{2x} + x + 1$.

\textbf{Step 3: Apply initial conditions.}
$y(0) = c_1 + 1 = 0 \implies c_1 = -1$. Differentiating, $y'(0) = 2c_1 + c_2 + 1 = 1 \implies c_2 = 2$:
$$y(x) = (-1 + 2x + 3x^2)e^{2x} + x + 1.$$`,
          },
          {
            id: 'ex-9-3-2',
            number: 'Example 9.3.2',
            title: String.raw`Variation of Parameters on $y'' + y = \sec x$`,
            promptTex: String.raw`Find the general solution of $y'' + y = \sec x$ on $(-\pi/2, \pi/2)$ using Variation of Parameters.`,
            solutionTex: String.raw`\textbf{Step 1: Fundamental set and Wronskian.}
Here $y_1 = \cos x$, $y_2 = \sin x$, so $W = \cos^2 x + \sin^2 x = 1$, and $g(x) = \sec x$.

\textbf{Step 2: Compute $u_1$ and $u_2$.}
$$u_1'(x) = -\dfrac{\sin x\sec x}{1} = -\tan x \implies u_1(x) = \ln|\cos x|,$$
$$u_2'(x) = \dfrac{\cos x\sec x}{1} = 1 \implies u_2(x) = x.$$

\textbf{Step 3: Assemble the general solution.}
$$y(x) = c_1\cos x + c_2\sin x + \cos x\,\ln(\cos x) + x\sin x.$$`,
          },
          {
            id: 'ex-9-3-3',
            number: 'Example 9.3.3',
            title: String.raw`Beats and Pure Resonance in an Undamped Bond Oscillator`,
            promptTex: String.raw`Solve $y'' + 9y = 5\cos(\omega t)$ starting from rest ($y(0) = y'(0) = 0$) for (a) $\omega = 2$ (off-resonance) and (b) $\omega = 3$ (exact resonance).`,
            solutionTex: String.raw`\textbf{Part (a): $\omega = 2 \neq 3$.}
$y_h = c_1\cos 3t + c_2\sin 3t$ and $y_p = A\cos 2t \implies (-4 + 9)A = 5 \implies A = 1$.
Enforcing $y(0) = c_1 + 1 = 0$ and $y'(0) = 3c_2 = 0$:
$$y(t) = \cos(2t) - \cos(3t) = 2\sin\!\left(\dfrac{5}{2}t\right)\sin\!\left(\dfrac{1}{2}t\right).$$

\textbf{Part (b): $\omega = 3$ (resonance).}
Try $y_p = t(A\cos 3t + B\sin 3t)$, so $y_p'' + 9y_p = -6A\sin 3t + 6B\cos 3t = 5\cos 3t \implies A = 0, \; B = \dfrac{5}{6}$.
Enforcing $y(0) = c_1 = 0$ and $y'(0) = 3c_2 + 0 = 0$:
$$y(t) = \dfrac{5}{6}t\sin(3t),$$
whose envelope grows linearly without bound!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-3-1',
            number: '9.3.1',
            title: String.raw`Selecting Undetermined Coefficient Trial Forms`,
            difficulty: 'Foundational',
            promptTex: String.raw`Determine the proper trial form $y_p(x)$ (do not solve for constants) for $y'' - 2y' + y = g(x)$ when:
(a) $g(x) = x^2 e^{3x}$;
(b) $g(x) = e^{x}$;
(c) $g(x) = e^x \cos(2x)$.`,
            hintTex: String.raw`Factor the characteristic polynomial first: $r^2 - 2r + 1 = (r - 1)^2 = 0$.`,
            solutionTex: String.raw`Characteristic root is $r = 1$ with multiplicity $2$.
\textbf{(a)} $3$ is not a root: $y_p = (A x^2 + B x + C)e^{3x}$.
\textbf{(b)} $\alpha = 1$ matches the double root ($s = 2$): $y_p = A x^2 e^x$.
\textbf{(c)} $1 + 2i$ is not a root: $y_p = e^x(A\cos 2x + B\sin 2x)$.`,
          },
          {
            id: 'prob-9-3-2',
            number: '9.3.2',
            title: String.raw`Variation of Parameters on a Cauchy–Euler Equation`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $y_1 = x$ and $y_2 = x^2$ solve $x^2 y'' - 2xy' + 2y = 0$, find a particular solution of $x^2 y'' - 2xy' + 2y = x^3 \ln x$ ($x > 0$).`,
            hintTex: String.raw`First divide the nonhomogeneous equation by $x^2$ to obtain $g(x) = x\ln x$!`,
            solutionTex: String.raw`Normalized ODE: $y'' - \dfrac{2}{x}y' + \dfrac{2}{x^2}y = x\ln x$, so $g(x) = x\ln x$.
Wronskian: $W(x, x^2) = x(2x) - 1(x^2) = x^2$.
$$u_1'(x) = -\dfrac{x^2(x\ln x)}{x^2} = -x\ln x \implies u_1 = -\dfrac{x^2}{2}\ln x + \dfrac{x^2}{4},$$
$$u_2'(x) = \dfrac{x(x\ln x)}{x^2} = \ln x \implies u_2 = x\ln x - x.$$
Combining $y_p = x u_1 + x^2 u_2 = \dfrac{x^3}{2}\ln x - \dfrac{3}{4}x^3$.`,
          },
          {
            id: 'prob-9-3-3',
            number: '9.3.3',
            title: String.raw`Steady-State Forced Damped Amplitude`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the steady-state particular solution $y_p(t)$ of $y'' + 2y' + 5y = 10\cos t$ and express it in phase-shifted form $A\cos(t - \delta)$.`,
            solutionTex: String.raw`Using complex ansatz $y_p = \operatorname{Re}(X e^{it})$:
$$(-1 + 2i + 5)X = 10 \implies (4 + 2i)X = 10 \implies X = \dfrac{10(4 - 2i)}{20} = 2 - i.$$
Here $|X| = \sqrt{2^2 + (-1)^2} = \sqrt{5}$ and $\arg(X) = -\arctan(1/2)$, so $\delta = \arctan(1/2) \approx 26.6^\circ$:
$$y_p(t) = 2\cos t + \sin t = \sqrt{5}\cos\bigl(t - \arctan(1/2)\bigr).$$`,
          },
          {
            id: 'prob-9-3-4',
            number: '9.3.4',
            title: String.raw`Lorentz Oscillator Absorption & Dispersion Linewidth`,
            difficulty: 'Derivation',
            promptTex: String.raw`In the Lorentz model of molecular spectroscopy, a bound charge satisfies $x'' + \gamma x' + \omega_0^2 x = \dfrac{q E_0}{m}\cos(\omega t)$. Near resonance ($\omega \approx \omega_0$, with $\gamma \ll \omega_0$), approximate $\omega_0^2 - \omega^2 \approx 2\omega_0(\omega_0 - \omega)$ to show that the **in-phase dispersion** amplitude $\operatorname{Re} X$ and **out-of-phase absorption** power $\propto \omega\operatorname{Im}(-X)$ trace Lorentzian dispersion and absorption profiles with FWHM $= \gamma$.`,
            solutionTex: String.raw`Writing $X(\omega) = \dfrac{q E_0/m}{(\omega_0^2 - \omega^2) + i\gamma\omega} \approx \dfrac{q E_0/(2m\omega_0)}{(\omega_0 - \omega) + i(\gamma/2)}$:
- Real (refractive dispersion) part: $\operatorname{Re} X \approx \dfrac{q E_0}{2m\omega_0}\dfrac{\omega_0 - \omega}{(\omega_0 - \omega)^2 + (\gamma/2)^2}$.
- Negative imaginary (absorptive dissipation) part: $-\operatorname{Im} X \approx \dfrac{q E_0}{2m\omega_0}\dfrac{\gamma/2}{(\omega_0 - \omega)^2 + (\gamma/2)^2}$, peaking at $\omega = \omega_0$ and dropping to half-peak at $|\omega - \omega_0| = \gamma/2$, giving FWHM $= \gamma$ (matching the FT-NMR Lorentzian in Section 8.4!).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Variation of Parameters',
            formulaTex: String.raw`\displaystyle y_p = -y_1\int\dfrac{y_2 g}{W}\,dx + y_2\int\dfrac{y_1 g}{W}\,dx \qquad \bigl(W = y_1 y_2' - y_1' y_2\bigr)`,
            conditionNote: String.raw`Requires $y'' + p(x)y' + q(x)y = g(x)$ normalized (coefficient $1$ on $y''$)`,
          },
          {
            name: 'Driven Damped Steady Response',
            formulaTex: String.raw`\displaystyle A(\omega) = \dfrac{F_0/m}{\sqrt{(\omega_0^2 - \omega^2)^2 + (2\zeta\omega_0\omega)^2}}, \qquad \tan\delta = \dfrac{2\zeta\omega_0\omega}{\omega_0^2 - \omega^2}`,
            conditionNote: String.raw`Resonance peak $Q \approx 1/(2\zeta)$ when damping $\zeta \ll 1$`,
          },
          {
            name: 'Resonance Modification Rule',
            formulaTex: String.raw`\displaystyle y_p^{\text{trial}} \longrightarrow x^s\,y_p^{\text{trial}}`,
            conditionNote: String.raw`$s$ is the multiplicity of the forcing exponent as a characteristic root`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting to normalize the leading coefficient of $y''$ to $1$ before substituting $g(x)$ into Variation of Parameters (missing division by $a(x)$ scales $y_p$ wrong!).`,
          String.raw`Ignoring overlap between $g(x)$ and $y_h(x)$ in Undetermined Coefficients, which collapses the left-hand side to $0 = g(x)$.`,
          String.raw`Evaluating only the particular solution $y_p$ and ignoring $y_h$ when matching initial conditions $y(0), y'(0)$.`,
        ],
      },
      {
        id: '9-4',
        chapterNumber: 9,
        sectionCode: '9.4',
        title: 'Laplace Transforms, Step and Impulse Forcing, and Transfer Functions',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-2', '9-3', '4-3', '8-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Solving multi-step reaction networks A -> B -> C algebraically in Laplace s-space without guessing particular forms.',
          },
          {
            pageId: 'spectrophotometry',
            label: 'Spectrophotometry & Beer–Lambert',
            context: 'Instrument impulse-response transfer functions H(s) and exponential relaxation time constants.',
          },
        ],
        learningObjectives: [
          String.raw`Compute Laplace transforms $\mathcal{L}\{f\}(s) = \int_0^\infty f(t)e^{-st}\,dt$ and invert rational functions via partial fractions and completing the square.`,
          String.raw`Apply the derivative laws $\mathcal{L}\{y'\} = sY(s) - y(0)$ and $\mathcal{L}\{y''\} = s^2 Y(s) - sy(0) - y'(0)$ to turn initial-value ODEs directly into algebra.`,
          String.raw`Use the $s$-shifting theorem ($e^{at}f(t)$), time-shifting Heaviside step theorem ($u_c(t)f(t-c)$), and Dirac delta transform $\mathcal{L}\{\delta(t - c)\} = e^{-cs}$ for piecewise and pulsed forcing.`,
          String.raw`Apply the Laplace Convolution Theorem $\mathcal{L}\{f * g\} = F(s)G(s)$ to interpret transfer functions $H(s) = Y(s)/G(s)$ and $s$-plane pole stability.`,
        ],
        overviewTex: String.raw`In Chapter 8, the Fourier transform converted differentiation on $(-\infty, \infty)$ into multiplication by $i\omega$, yet required signals to decay at infinity. For causal physical processes starting at $t = 0$ with explicit initial values $y(0), y'(0)$ (and even exponentially growing instabilities or discontinuous step/impulse switches), the **Laplace transform** multiplies by $e^{-st}$ on $[0, \infty)$ instead.

Its killer advantage is three-fold: initial conditions bake **automatically** into the algebraic $s$-domain equation, **discontinuous Heaviside steps and Dirac delta kicks** become smooth exponentials $e^{-cs}$, and the **poles** of $Y(s)$ in the complex $s$-plane immediately expose whether a system relaxes smoothly, rings, or blows up.`,
        lectureBlocks: [
          {
            id: '9-4-def-derivatives',
            heading: 'Definition, Core Pairs, and Derivative Initial-Value Rules',
            bodyTex: String.raw`For any piecewise continuous function $f(t)$ of exponential order ($|f(t)| \le M e^{\sigma_0 t}$ for $t \ge 0$), the **Laplace Transform** is defined for $\operatorname{Re} s > \sigma_0$ by:
$$F(s) = \mathcal{L}\{f\}(s) = \int_{0}^{\infty} f(t)\,e^{-st}\,dt.$$
Integrating by parts establishes the hallmark differentiation rules (valid when $f, f'$ are continuous):
\begin{align*}
\mathcal{L}\{y'(t)\} &= s Y(s) - y(0), \\
\mathcal{L}\{y''(t)\} &= s^2 Y(s) - s\,y(0) - y'(0), \\
\mathcal{L}\{y^{(n)}(t)\} &= s^n Y(s) - \sum_{k=0}^{n-1} s^{n-1-k}\,y^{(k)}(0).
\end{align*}
Core transform pairs computed directly from the integral:
$$\mathcal{L}\{t^n\} = \dfrac{n!}{s^{n+1}}, \qquad \mathcal{L}\{e^{at}\} = \dfrac{1}{s - a}, \qquad \mathcal{L}\{\cos(\omega t)\} = \dfrac{s}{s^2 + \omega^2}, \qquad \mathcal{L}\{\sin(\omega t)\} = \dfrac{\omega}{s^2 + \omega^2}.$$`,
          },
          {
            id: '9-4-shifting-step-delta',
            heading: 'Shifting Theorems, Heaviside Steps, and Dirac Delta Impulses',
            bodyTex: String.raw`Two dual shifting theorems handle damped oscillations and delayed switches effortlessly:
\begin{enumerate}
  \item \textbf{First Shifting Theorem ($s$-Shift / Exponential Damping):}
  $$\mathcal{L}\bigl\{e^{at}f(t)\bigr\}(s) = F(s - a) \implies \mathcal{L}\bigl\{e^{at}\cos(\omega t)\bigr\} = \dfrac{s - a}{(s - a)^2 + \omega^2}.$$
  \item \textbf{Second Shifting Theorem (Time Delay with Heaviside Step $u_c(t) = u(t - c)$, $c \ge 0$):}
  $$\mathcal{L}\bigl\{u_c(t)\,f(t - c)\bigr\}(s) = e^{-c s} F(s), \qquad \text{or equivalently } \mathcal{L}\bigl\{u_c(t)\,g(t)\bigr\} = e^{-cs}\mathcal{L}\bigl\{g(t + c)\bigr\}.$$
  \item \textbf{Dirac Delta Impulse ($c \ge 0$):} Using the sifting property at $t = c$:
  $$\mathcal{L}\bigl\{\delta(t - c)\bigr\}(s) = e^{-cs} \qquad (\text{for } c = 0^+, \; \mathcal{L}\{\delta(t)\} = 1).$$
\end{enumerate}
Notice the physical meaning of $\delta(t - c)$ in $y'' + b y' + k y = P_0\delta(t - c)$: integrating across $[c^-, c^+]$ preserves continuity of $y(c)$ while imparting an instantaneous velocity jump $y'(c^+) - y'(c^-) = P_0$!`,
          },
          {
            id: '9-4-convolution-poles',
            heading: 'Causal Convolution, Transfer Functions, and Pole Stability',
            bodyTex: String.raw`For causal functions ($t \ge 0$), the **Laplace convolution** is $(f * g)(t) = \int_0^t f(\tau)g(t - \tau)\,d\tau$, obeying the **Laplace Convolution Theorem**:
$$\mathcal{L}\{f * g\}(s) = F(s)\,G(s), \qquad \text{and } \mathcal{L}\left\{\int_0^t f(\tau)\,d\tau\right\} = \dfrac{F(s)}{s}.$$
For a linear ODE $a y'' + b y' + c y = g(t)$ starting from rest ($y(0)=y'(0)=0$), $Y(s) = H(s)G(s)$, where the **transfer function** $H(s) = \dfrac{1}{a s^2 + b s + c}$ inverts to the **unit-impulse response** $h(t) = \mathcal{L}^{-1}\{H(s)\}$, so the general forced response is simply $y(t) = (h * g)(t)$.
Because every pole $s_k = \sigma_k + i\omega_k$ of $H(s)$ contributes a mode $e^{\sigma_k t}e^{i\omega_k t}$, the system is **asymptotically stable if and only if all poles lie strictly in the left-half plane ($\operatorname{Re} s_k < 0$)**.`,
          },
        ],
        visualId: 'ode-laplace-poles',
        workedExamples: [
          {
            id: 'ex-9-4-1',
            number: 'Example 9.4.1',
            title: String.raw`Solving a Damped IVP with Completing the Square`,
            promptTex: String.raw`Use Laplace transforms to solve $y'' + 4y' + 13y = 13$, $y(0) = 0$, $y'(0) = 6$.`,
            solutionTex: String.raw`\textbf{Step 1: Transform the ODE.}
$$\bigl[s^2 Y(s) - s(0) - 6\bigr] + 4\bigl[s Y(s) - 0\bigr] + 13 Y(s) = \dfrac{13}{s}.$$
Combining terms:
$$(s^2 + 4s + 13)Y(s) = 6 + \dfrac{13}{s} = \dfrac{6s + 13}{s} \implies Y(s) = \dfrac{6s + 13}{s(s^2 + 4s + 13)}.$$

\textbf{Step 2: Partial fractions and completing the square.}
Write $\dfrac{6s + 13}{s(s^2 + 4s + 13)} = \dfrac{A}{s} + \dfrac{Bs + C}{s^2 + 4s + 13}$.
Setting $s = 0$: $A = \dfrac{13}{13} = 1$. Matching numerators: $6s + 13 = (s^2 + 4s + 13) + (Bs + C)s \implies B = -1, \; C = 2$:
$$Y(s) = \dfrac{1}{s} - \dfrac{s - 2}{(s + 2)^2 + 3^2} = \dfrac{1}{s} - \dfrac{s + 2}{(s + 2)^2 + 3^2} + \dfrac{4}{3}\cdot\dfrac{3}{(s + 2)^2 + 3^2}.$$

\textbf{Step 3: Invert term by term using the first shifting theorem.}
$$y(t) = 1 - e^{-2t}\cos(3t) + \dfrac{4}{3}e^{-2t}\sin(3t).$$`,
          },
          {
            id: 'ex-9-4-2',
            number: 'Example 9.4.2',
            title: String.raw`Piecewise Step & Impulse Forcing in a Relaxing Oscillator`,
            promptTex: String.raw`Solve $y'' + y = u_0(t) - u_\pi(t) + 2\delta(t - 2\pi)$ with $y(0) = 0$, $y'(0) = 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Transform the piecewise and delta RHS.}
$$(s^2 + 1)Y(s) = \dfrac{1}{s} - \dfrac{e^{-\pi s}}{s} + 2e^{-2\pi s} \implies Y(s) = \dfrac{1 - e^{-\pi s}}{s(s^2 + 1)} + \dfrac{2e^{-2\pi s}}{s^2 + 1}.$$

\textbf{Step 2: Invert using partial fractions $\dfrac{1}{s(s^2+1)} = \dfrac{1}{s} - \dfrac{s}{s^2+1}$ and the second shifting theorem.}
- $\mathcal{L}^{-1}\!\left\{\dfrac{1}{s(s^2+1)}\right\} = 1 - \cos t$.
- $\mathcal{L}^{-1}\!\left\{\dfrac{e^{-\pi s}}{s(s^2+1)}\right\} = u_\pi(t)\bigl[1 - \cos(t - \pi)\bigr] = u_\pi(t)(1 + \cos t)$.
- $\mathcal{L}^{-1}\!\left\{\dfrac{2e^{-2\pi s}}{s^2+1}\right\} = 2\,u_{2\pi}(t)\sin(t - 2\pi) = 2\,u_{2\pi}(t)\sin t$.

\textbf{Step 3: Write piecewise explicitly.}
$$y(t) = \begin{cases} 1 - \cos t, & 0 \le t < \pi, \\ -2\cos t, & \pi \le t < 2\pi, \\ -2\cos t + 2\sin t, & t \ge 2\pi. \end{cases}$$
Notice at $t = 2\pi$, $y$ stays continuous ($-2$) while the Dirac impulse kicks the velocity $y'$ up by $+2$!`,
          },
          {
            id: 'ex-9-4-3',
            number: 'Example 9.4.3',
            title: String.raw`Solving Consecutive Kinetics $A \to B \to C$ Algebraically in $s$-Space`,
            promptTex: String.raw`Given $[A]'(t) = -k_1[A]$ and $[B]'(t) = k_1[A] - k_2[B]$ with $[A](0) = A_0$ and $[B](0) = 0$ ($k_1 \neq k_2$), find $[B](t)$ directly via Laplace transforms.`,
            solutionTex: String.raw`Transform both first-order equations simultaneously:
$$s\tilde{A}(s) - A_0 = -k_1\tilde{A}(s) \implies \tilde{A}(s) = \dfrac{A_0}{s + k_1},$$
$$s\tilde{B}(s) - 0 = k_1\tilde{A}(s) - k_2\tilde{B}(s) \implies \tilde{B}(s) = \dfrac{k_1 A_0}{(s + k_1)(s + k_2)}.$$
Decomposing into partial fractions (or applying the convolution $(u(t)k_1 A_0 e^{-k_1 t}) * e^{-k_2 t}$):
$$\tilde{B}(s) = \dfrac{k_1 A_0}{k_2 - k_1}\left(\dfrac{1}{s + k_1} - \dfrac{1}{s + k_2}\right) \implies [B](t) = \dfrac{k_1 A_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr),$$
recovering the exact Bateman solution from Section 9.1 in three algebraic lines!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-4-1',
            number: '9.4.1',
            title: String.raw`Direct Integral & Differentiation of Transform`,
            difficulty: 'Foundational',
            promptTex: String.raw`Using $\mathcal{L}\{t f(t)\} = -\dfrac{dF}{ds}$, compute $\mathcal{L}\{t\sin(\omega t)\}$ and $\mathcal{L}\{t^2 e^{-at}\}$.`,
            hintTex: String.raw`Differentiate $\dfrac{\omega}{s^2 + \omega^2}$ once with respect to $s$, and $\dfrac{1}{s+a}$ twice.`,
            solutionTex: String.raw`\textbf{(a)} $\mathcal{L}\{t\sin(\omega t)\} = -\dfrac{d}{ds}\left(\dfrac{\omega}{s^2 + \omega^2}\right) = \dfrac{2\omega s}{(s^2 + \omega^2)^2}$.
\textbf{(b)} $\mathcal{L}\{t^2 e^{-at}\} = (-1)^2\dfrac{d^2}{ds^2}\left(\dfrac{1}{s+a}\right) = \dfrac{2}{(s+a)^3}$ (matching $s$-shifting of $\mathcal{L}\{t^2\} = 2/s^3$).`,
          },
          {
            id: 'prob-9-4-2',
            number: '9.4.2',
            title: String.raw`Inverting a Rational Function via Shifting`,
            difficulty: 'Standard',
            promptTex: String.raw`Find $\mathcal{L}^{-1}\!\left\{\dfrac{2s + 5}{s^2 + 6s + 13} + \dfrac{e^{-3s}}{(s - 1)^3}\right\}$.`,
            solutionTex: String.raw`Complete the square: $s^2 + 6s + 13 = (s + 3)^2 + 2^2$, and write $2s + 5 = 2(s + 3) - 1$:
$$\dfrac{2s + 5}{s^2 + 6s + 13} = 2\dfrac{s + 3}{(s + 3)^2 + 2^2} - \dfrac{1}{2}\cdot\dfrac{2}{(s + 3)^2 + 2^2} \xrightarrow{\mathcal{L}^{-1}} e^{-3t}\left(2\cos 2t - \dfrac{1}{2}\sin 2t\right).$$
For the second term, $\mathcal{L}^{-1}\{(s - 1)^{-3}\} = \dfrac{1}{2}t^2 e^t$, so by the second shifting theorem:
$$f(t) = e^{-3t}\left(2\cos 2t - \dfrac{1}{2}\sin 2t\right) + \dfrac{1}{2}u_3(t)(t - 3)^2 e^{t - 3}.$$`,
          },
          {
            id: 'prob-9-4-3',
            number: '9.4.3',
            title: String.raw`Solving an Integro-Differential Equation via Convolution`,
            difficulty: 'Standard',
            promptTex: String.raw`Solve the causal Volterra integro-differential equation $y'(t) + 4\int_0^t y(\tau)\,d\tau = e^{-2t}$ with $y(0) = 1$.`,
            hintTex: String.raw`Notice $\int_0^t y(\tau)\,d\tau = (1 * y)(t)$ transforms cleanly to $\dfrac{Y(s)}{s}$.`,
            solutionTex: String.raw`Taking the Laplace transform of every term:
$$\bigl[s Y(s) - 1\bigr] + \dfrac{4}{s}Y(s) = \dfrac{1}{s + 2} \implies \dfrac{s^2 + 4}{s}Y(s) = 1 + \dfrac{1}{s+2} = \dfrac{s + 3}{s + 2}.$$
Hence:
$$Y(s) = \dfrac{s(s + 3)}{(s + 2)(s^2 + 4)} = \dfrac{A}{s + 2} + \dfrac{Bs + C}{s^2 + 4}.$$
Setting $s = -2$: $A = \dfrac{-2(1)}{8} = -\dfrac{1}{4}$. Matching $s^2$: $A + B = 1 \implies B = \dfrac{5}{4}$. Matching constant term: $4A + 2C = 0 \implies C = \dfrac{1}{2}$:
$$Y(s) = -\dfrac{1/4}{s + 2} + \dfrac{5}{4}\dfrac{s}{s^2 + 4} + \dfrac{1}{4}\dfrac{2}{s^2 + 4} \implies y(t) = -\dfrac{1}{4}e^{-2t} + \dfrac{5}{4}\cos(2t) + \dfrac{1}{4}\sin(2t).$$`,
          },
          {
            id: 'prob-9-4-4',
            number: '9.4.4',
            title: String.raw`Transfer Function Impulse Response & Inverse`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the Convolution Theorem, invert $Y(s) = \dfrac{1}{s(s^2 + \omega^2)}$ and $G(s) = \dfrac{s}{(s^2 + 1)^2}$ without partial fractions.`,
            solutionTex: String.raw`\textbf{(a)} Factor $Y(s) = \dfrac{1}{s}\cdot\dfrac{1}{s^2 + \omega^2} = \mathcal{L}\{1\}\,\mathcal{L}\!\left\{\dfrac{\sin\omega t}{\omega}\right\}$:
$$y(t) = \int_0^t 1\cdot\dfrac{\sin(\omega\tau)}{\omega}\,d\tau = \dfrac{1 - \cos(\omega t)}{\omega^2}.$$
\textbf{(b)} Factor $G(s) = \dfrac{s}{s^2 + 1}\cdot\dfrac{1}{s^2 + 1} = \mathcal{L}\{\cos t\}\,\mathcal{L}\{\sin t\}$:
$$g(t) = \int_0^t \cos(t - \tau)\sin\tau\,d\tau = \dfrac{1}{2}\int_0^t \bigl[\sin t + \sin(2\tau - t)\bigr]\,d\tau = \dfrac{1}{2}t\sin t.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Laplace Derivative Rules',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2 Y - s\,y(0) - y'(0)`,
            conditionNote: String.raw`Initial conditions at $t = 0$ enter directly in $s$-space`,
          },
          {
            name: 'First & Second Shifting Theorems',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{e^{at}f(t)\} = F(s - a), \qquad \mathcal{L}\{u_c(t)f(t - c)\} = e^{-cs}F(s)`,
            conditionNote: String.raw`Here $c \ge 0$ and $u_c(t) = 1$ for $t \ge c$, $0$ for $t < c$`,
          },
          {
            name: 'Dirac Impulse & Causal Convolution',
            formulaTex: String.raw`\displaystyle \mathcal{L}\{\delta(t - c)\} = e^{-cs}, \qquad \mathcal{L}\!\left\{\int_0^t f(\tau)g(t-\tau)\,d\tau\right\} = F(s)G(s)`,
            conditionNote: String.raw`All poles of $H(s)$ in $\operatorname{Re} s < 0 \iff$ asymptotic stability`,
          },
        ],
        commonMistakes: [
          String.raw`Inverting $e^{-cs}F(s)$ as $u_c(t)f(t)$ instead of shifting $f$ to $u_c(t)\,f(t - c)$!`,
          String.raw`Evaluating $\mathcal{L}\{u_c(t)g(t)\}$ directly as $e^{-cs}G(s)$ when $g(t)$ is not already written in terms of $(t - c)$ (you must write $g(t) = f(t - c)$ by shifting $f(\tau) = g(\tau + c)$!).`,
          String.raw`Forgetting initial conditions $y(0), y'(0)$ inside $\mathcal{L}\{y'\}, \mathcal{L}\{y''\}$, or mis-splitting $\dfrac{s}{s^2 + \omega^2}$ ($\cos\omega t$) versus $\dfrac{\omega}{s^2 + \omega^2}$ ($\sin\omega t$).`,
        ],
      },
      {
        id: '9-5',
        chapterNumber: 9,
        sectionCode: '9.5',
        title: 'Linear ODE Systems, Matrix Exponentials, and Phase-Plane Stability',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['9-2', '3-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Coupled reversible reactions A <-> B <-> C diagonalized into chemical relaxation eigenmodes with lifetimes tau_k = -1/lambda_k.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Jacobian linearization around chemical/thermal steady states to diagnose stable sinks vs. oscillatory instabilities.',
          },
        ],
        learningObjectives: [
          String.raw`Convert higher-order linear ODEs and coupled chemical rate networks into first-order matrix systems $\mathbf{x}'(t) = A\mathbf{x}(t) + \mathbf{g}(t)$.`,
          String.raw`Solve $\mathbf{x}' = A\mathbf{x}$ across distinct real eigenvalues, complex conjugate pairs ($\alpha \pm i\beta$), and repeated defective eigenvalues using generalized eigenvectors.`,
          String.raw`Construct the fundamental matrix $\Phi(t)$ and matrix exponential $e^{At} = \Phi(t)\Phi^{-1}(0)$ to solve both IVPs and nonhomogeneous systems via variation of parameters.`,
          String.raw`Classify 2D equilibrium stability (nodes, saddles, spirals, centers) via the trace–determinant ($\tau$–$\Delta$) diagram and linearize nonlinear systems at fixed points via the Jacobian matrix.`,
        ],
        overviewTex: String.raw`In chemical kinetics, coupled heat exchangers, and normal-mode molecular vibrations, variables rarely evolve alone: the concentration of species $A$ feeds $B$, which equilibrates back to $A$ or proceeds to $C$. Writing coupled equations as a single matrix differential equation $\mathbf{x}' = A\mathbf{x}$ turns linear systems into an **eigenvalue problem** from Section 3.4!

Even better, the $2 \times 2$ **trace–determinant ($\tau$–$\Delta$) classification** and **Jacobian linearization** let us sketch phase portraits and predict equilibrium stability (or sustained chemical oscillations) directly from the eigenvalues of $A$ without solving every trajectory explicitly.`,
        lectureBlocks: [
          {
            id: '9-5-eigen-method',
            heading: 'Eigenvalue–Eigenvector Solutions and Generalized Eigenvectors',
            bodyTex: String.raw`Any $n$-th order scalar ODE $y^{(n)} + a_{n-1}y^{(n-1)} + \cdots + a_0 y = g(t)$ converts immediately into a first-order system by setting $x_1 = y$, $x_2 = y'$, $\dots$, $x_n = y^{(n-1)}$. For a constant-matrix homogeneous system $\mathbf{x}' = A\mathbf{x}$ ($n \times n$):
\begin{enumerate}
  \item \textbf{Distinct Real Eigenvalues ($A\mathbf{v}_k = \lambda_k\mathbf{v}_k$):}
  $$\mathbf{x}(t) = \sum_{k=1}^{n} c_k\,e^{\lambda_k t}\mathbf{v}_k.$$
  \item \textbf{Complex Conjugate Pair ($\lambda = \alpha \pm i\beta$, $\mathbf{v} = \mathbf{a} \pm i\mathbf{b}$):} Taking real and imaginary parts of $e^{(\alpha + i\beta)t}(\mathbf{a} + i\mathbf{b})$ gives two real independent solutions:
  $$\mathbf{x}_1(t) = e^{\alpha t}\bigl(\mathbf{a}\cos\beta t - \mathbf{b}\sin\beta t\bigr), \qquad \mathbf{x}_2(t) = e^{\alpha t}\bigl(\mathbf{a}\sin\beta t + \mathbf{b}\cos\beta t\bigr).$$
  \item \textbf{Defective Repeated Eigenvalue ($\lambda$ of algebraic multiplicity $2$, geometric multiplicity $1$):} Find eigenvector $(A - \lambda I)\mathbf{v} = \mathbf{0}$ and a **generalized eigenvector** $(A - \lambda I)\mathbf{w} = \mathbf{v}$! Then:
  $$\mathbf{x}_1(t) = e^{\lambda t}\mathbf{v}, \qquad \mathbf{x}_2(t) = e^{\lambda t}\bigl(t\mathbf{v} + \mathbf{w}\bigr).$$
\end{enumerate}`,
          },
          {
            id: '9-5-matrix-exponential',
            heading: 'Fundamental Matrix, Matrix Exponential $e^{At}$, and Forced Systems',
            bodyTex: String.raw`Placing $n$ linearly independent solution vectors into the columns of $\Phi(t) = \bigl[\mathbf{x}_1(t) \mid \dots \mid \mathbf{x}_n(t)\bigr]$ forms a **fundamental matrix** satisfying $\Phi'(t) = A\Phi(t)$ and $\det\Phi(t) \neq 0$. The canonical normalized fundamental matrix that equals $I$ at $t = 0$ is the **matrix exponential**:
$$e^{At} \equiv \sum_{k=0}^{\infty}\dfrac{(At)^k}{k!} = \Phi(t)\,\Phi(0)^{-1} \qquad \bigl(\text{solving } \mathbf{x}' = A\mathbf{x}, \; \mathbf{x}(0) = \mathbf{x}_0 \text{ via } \mathbf{x}(t) = e^{At}\mathbf{x}_0\bigr).$$
Moreover, $e^{At}$ solves **nonhomogeneous** systems $\mathbf{x}' = A\mathbf{x} + \mathbf{g}(t)$ by exact Variation of Parameters ($\mathbf{x} = \Phi(t)\mathbf{u}(t)$):
$$\mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_{0}^{t} e^{A(t - \tau)}\,\mathbf{g}(\tau)\,d\tau.$$
Notice how $e^{A(t-\tau)}$ acts as the exact **matrix Green's kernel** (propagator) generalizing $e^{a(t-\tau)}$ from Section 9.1!`,
          },
          {
            id: '9-5-phase-plane-jacobian',
            heading: 'Trace–Determinant Phase Plane and Nonlinear Jacobian Linearization',
            bodyTex: String.raw`For any $2 \times 2$ real matrix $A$ with trace $\tau = \operatorname{tr} A = \lambda_1 + \lambda_2$ and determinant $\Delta = \det A = \lambda_1\lambda_2$, the characteristic polynomial is $\lambda^2 - \tau\lambda + \Delta = 0$, classifying the origin instantaneously:
\begin{itemize}
  \item $\Delta < 0$: **Saddle Point** ($\lambda_1 > 0 > \lambda_2$, always unstable).
  \item $\Delta > 0$ and $\tau^2 - 4\Delta \ge 0$: **Node** ($\tau < 0$ asymptotically stable sink; $\tau > 0$ unstable source).
  \item $\Delta > 0$ and $\tau^2 - 4\Delta < 0$: **Spiral** ($\tau < 0$ stable spiral sink; $\tau > 0$ unstable spiral source), or **Center** if $\tau = 0$.
\end{itemize}
For a **nonlinear** autonomous system $\mathbf{x}' = \mathbf{F}(\mathbf{x})$ (such as enzyme kinetics, Lotka–Volterra oscillators, or Belousov–Zhabotinsky reactions), equilibrium points $\mathbf{x}_*$ satisfy $\mathbf{F}(\mathbf{x}_*) = \mathbf{0}$. Near $\mathbf{x}_*$, $\delta\mathbf{x}' \approx J(\mathbf{x}_*)\delta\mathbf{x}$ is governed by the **Jacobian matrix** $J_{ij} = \partial F_i / \partial x_j$ (Hartman–Grobman Theorem: all hyperbolic fixed points with $\operatorname{Re}\lambda_k \neq 0$ match the phase portrait of their Jacobian locally!).`,
          },
        ],
        visualId: 'ode-systems-phase-plane',
        workedExamples: [
          {
            id: 'ex-9-5-1',
            number: 'Example 9.5.1',
            title: String.raw`Temperature-Jump Relaxation in Reversible Isomerization $A \rightleftharpoons B$`,
            promptTex: String.raw`Reversible reaction $A \underset{k_{-1}}{\overset{k_1}{\rightleftharpoons}} B$ satisfies
$$\dfrac{d}{dt}\begin{pmatrix} [A] \\ [B] \end{pmatrix} = \begin{pmatrix} -k_1 & k_{-1} \\ k_1 & -k_{-1} \end{pmatrix}\begin{pmatrix} [A] \\ [B] \end{pmatrix}.$$
Find the eigenvalues and eigenvectors, compute $e^{At}$, and identify the chemical relaxation time $\tau_{\text{relax}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Trace, Determinant, and Eigenvalues.}
Here $\tau = -(k_1 + k_{-1})$ and $\Delta = k_1 k_{-1} - k_1 k_{-1} = 0$, so the characteristic polynomial is $\lambda^2 + (k_1 + k_{-1})\lambda = 0$:
$$\lambda_1 = 0, \qquad \lambda_2 = -(k_1 + k_{-1}).$$

\textbf{Step 2: Eigenvectors.}
- For $\lambda_1 = 0$: $(-k_1 v_1 + k_{-1} v_2 = 0) \implies \mathbf{v}_1 = \begin{pmatrix} k_{-1} \\ k_1 \end{pmatrix}$ (the **thermodynamic equilibrium** composition $[B]_{\text{eq}}/[A]_{\text{eq}} = k_1/k_{-1}$!).
- For $\lambda_2 = -(k_1 + k_{-1})$: $\bigl(A - \lambda_2 I\bigr) = \begin{pmatrix} k_{-1} & k_{-1} \\ k_1 & k_1 \end{pmatrix} \implies \mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$ (stoichiometric exchange mode conserving $[A] + [B]$!).

\textbf{Step 3: Compute $e^{At} = \Phi(t)\Phi(0)^{-1}$ and relaxation time.}
With $\Phi(t) = \begin{pmatrix} k_{-1} & e^{-(k_1+k_{-1})t} \\ k_1 & -e^{-(k_1+k_{-1})t} \end{pmatrix}$ and $\Phi(0)^{-1} = \dfrac{1}{k_1 + k_{-1}}\begin{pmatrix} 1 & 1 \\ k_1 & -k_{-1} \end{pmatrix}$:
$$e^{At} = \dfrac{1}{k_1 + k_{-1}}\left[\begin{pmatrix} k_{-1} & k_{-1} \\ k_1 & k_1 \end{pmatrix} + e^{-(k_1 + k_{-1})t}\begin{pmatrix} k_1 & -k_{-1} \\ -k_1 & k_{-1} \end{pmatrix}\right].$$
Thus perturbations decay exponentially with characteristic relaxation time $\tau_{\text{relax}} = \dfrac{1}{k_1 + k_{-1}}$!`,
          },
          {
            id: 'ex-9-5-2',
            number: 'Example 9.5.2',
            title: String.raw`Complex Spiral System and Defective Generalized Eigenvector`,
            promptTex: String.raw`Solve $\mathbf{x}' = A\mathbf{x}$ for:
(a) $A = \begin{pmatrix} -1 & 2 \\ -2 & -1 \end{pmatrix}$ (complex eigenvalues);
(b) $B = \begin{pmatrix} 3 & 1 \\ -1 & 1 \end{pmatrix}$ (defective repeated eigenvalue).`,
            solutionTex: String.raw`\textbf{Part (a): Complex spiral sink.}
$\tau = -2$, $\Delta = 1 + 4 = 5$, so $\lambda = -1 \pm 2i$. For $\lambda = -1 + 2i$:
$(A - \lambda I)\mathbf{v} = \begin{pmatrix} -2i & 2 \\ -2 & -2i \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v} = \begin{pmatrix} 1 \\ i \end{pmatrix} = \begin{pmatrix} 1 \\ 0 \end{pmatrix} + i\begin{pmatrix} 0 \\ 1 \end{pmatrix}$.
Taking $\operatorname{Re}$ and $\operatorname{Im}$ of $e^{(-1 + 2i)t}\begin{pmatrix} 1 \\ i \end{pmatrix} = e^{-t}\begin{pmatrix} \cos 2t + i\sin 2t \\ -\sin 2t + i\cos 2t \end{pmatrix}$:
$$\mathbf{x}(t) = c_1 e^{-t}\begin{pmatrix} \cos 2t \\ -\sin 2t \end{pmatrix} + c_2 e^{-t}\begin{pmatrix} \sin 2t \\ \cos 2t \end{pmatrix}.$$

\textbf{Part (b): Defective repeated eigenvalue.}
$\tau = 4$, $\Delta = 4$, so $(\lambda - 2)^2 = 0 \implies \lambda = 2$.
Eigenvector: $(B - 2I)\mathbf{v} = \begin{pmatrix} 1 & 1 \\ -1 & -1 \end{pmatrix}\mathbf{v} = \mathbf{0} \implies \mathbf{v} = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
Generalized eigenvector: $(B - 2I)\mathbf{w} = \mathbf{v} \implies w_1 + w_2 = 1$; choose $\mathbf{w} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$:
$$\mathbf{x}(t) = c_1 e^{2t}\begin{pmatrix} 1 \\ -1 \end{pmatrix} + c_2 e^{2t}\left[t\begin{pmatrix} 1 \\ -1 \end{pmatrix} + \begin{pmatrix} 1 \\ 0 \end{pmatrix}\right].$$`,
          },
          {
            id: 'ex-9-5-3',
            number: 'Example 9.5.3',
            title: String.raw`Jacobian Linearization of Nonlinear Competition / Autocatalysis`,
            promptTex: String.raw`Consider the dimensionless nonlinear reaction-competition system
$$x' = x(3 - x - 2y), \qquad y' = y(2 - x - y) \qquad (x, y \ge 0).$$
Find all equilibria and use the Jacobian $J(x_*, y_*)$ to classify the coexistence steady state.`,
            solutionTex: String.raw`\textbf{Step 1: Find all fixed points ($x' = 0, y' = 0$).}
Boundary equilibria are $(0, 0)$, $(3, 0)$, and $(0, 2)$. For coexistence ($x, y > 0$), solve $x + 2y = 3$ and $x + y = 2 \implies (x_*, y_*) = (1, 1)$.

\textbf{Step 2: Compute Jacobian at $(1, 1)$.}
$$J(x, y) = \begin{pmatrix} 3 - 2x - 2y & -2x \\ -y & 2 - x - 2y \end{pmatrix} \implies J(1, 1) = \begin{pmatrix} -1 & -2 \\ -1 & -1 \end{pmatrix}.$$

\textbf{Step 3: Classify via trace and determinant.}
$\tau = -2 < 0$, $\Delta = (-1)(-1) - (-2)(-1) = 1 - 2 = -1 < 0$.
Because $\Delta < 0$ (eigenvalues $\lambda = -1 \pm \sqrt{2}$ have opposite signs), the coexistence state $(1, 1)$ is an **unstable saddle point**: trajectories bifurcate toward either $(3, 0)$ or $(0, 2)$!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-5-1',
            number: '9.5.1',
            title: String.raw`Distinct Real Eigenvalues and Saddle Trajectories`,
            difficulty: 'Foundational',
            promptTex: String.raw`Solve $\mathbf{x}' = \begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}\mathbf{x}$ with $\mathbf{x}(0) = \begin{pmatrix} 4 \\ 0 \end{pmatrix}$, and identify the equilibrium type at the origin.`,
            hintTex: String.raw`Compute $\tau = 2$ and $\Delta = -3$; find $\mathbf{v}_1, \mathbf{v}_2$ for $\lambda = 3, -1$.`,
            solutionTex: String.raw`Characteristic equation $\lambda^2 - 2\lambda - 3 = (\lambda - 3)(\lambda + 1) = 0$.
Since $\Delta = -3 < 0$, the origin is a **saddle point**.
Eigenvectors: $\mathbf{v}_1 = (1, 1)^T$ ($\lambda = 3$) and $\mathbf{v}_2 = (1, -1)^T$ ($\lambda = -1$).
Matching $\mathbf{x}(0) = c_1(1, 1)^T + c_2(1, -1)^T = (4, 0)^T$ gives $c_1 = c_2 = 2$:
$$\mathbf{x}(t) = 2e^{3t}\begin{pmatrix} 1 \\ 1 \end{pmatrix} + 2e^{-t}\begin{pmatrix} 1 \\ -1 \end{pmatrix}.$$`,
          },
          {
            id: 'prob-9-5-2',
            number: '9.5.2',
            title: String.raw`Matrix Exponential and Nonhomogeneous Variation of Parameters`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $A = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$, compute $e^{At}$ directly from its power series (or eigenvalues), and use $\mathbf{x}(t) = \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau$ to solve $\mathbf{x}' = A\mathbf{x} + \begin{pmatrix} 0 \\ \sec t \end{pmatrix}$ with $\mathbf{x}(0) = \mathbf{0}$ ($-\pi/2 < t < \pi/2$).`,
            solutionTex: String.raw`Notice $A^2 = -I$, $A^3 = -A$, $A^4 = I$, so grouping even and odd powers in $\sum (At)^k/k!$ yields the 2D rotation matrix:
$$e^{At} = \begin{pmatrix} \cos t & \sin t \\ -\sin t & \cos t \end{pmatrix}.$$
Computing $e^{A(t - \tau)}\begin{pmatrix} 0 \\ \sec\tau \end{pmatrix} = \begin{pmatrix} \sin(t - \tau)\sec\tau \\ \cos(t - \tau)\sec\tau \end{pmatrix}$:
- First component $x_1(t) = \int_0^t (\sin t\cos\tau - \cos t\sin\tau)\sec\tau\,d\tau = t\sin t + \cos t\,\ln(\cos t)$, reproducing Example 9.3.2 for $y'' + y = \sec t$!`,
          },
          {
            id: 'prob-9-5-3',
            number: '9.5.3',
            title: String.raw`Diagonalizing Two Coupled Harmonic Oscillators (Normal Modes)`,
            difficulty: 'Standard',
            promptTex: String.raw`Two identical masses coupled by identical springs obey $\mathbf{x}'' = \begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}\mathbf{x}$ (writing $K\mathbf{x} = \mathbf{x}''$). Find the eigenvalues $\lambda = -\omega^2$ and normal-mode eigenvectors of $K$, and state the symmetric and antisymmetric vibrational frequencies.`,
            solutionTex: String.raw`For $K = \begin{pmatrix} -2 & 1 \\ 1 & -2 \end{pmatrix}$: $\tau = -4$, $\Delta = 3$, giving $(\lambda + 1)(\lambda + 3) = 0$.
- **Symmetric (in-phase) mode:** $\lambda_1 = -1 \implies \omega_1 = 1$, eigenvector $\mathbf{v}_1 = \begin{pmatrix} 1 \\ 1 \end{pmatrix}$.
- **Antisymmetric (out-of-phase) mode:** $\lambda_2 = -3 \implies \omega_2 = \sqrt{3}$, eigenvector $\mathbf{v}_2 = \begin{pmatrix} 1 \\ -1 \end{pmatrix}$.
General oscillation: $\mathbf{x}(t) = \mathbf{v}_1(a_1\cos t + b_1\sin t) + \mathbf{v}_2(a_2\cos\sqrt{3}t + b_2\sin\sqrt{3}t)$.`,
          },
          {
            id: 'prob-9-5-4',
            number: '9.5.4',
            title: String.raw`Trace–Determinant Bifurcation Parameter Sweep`,
            difficulty: 'Derivation',
            promptTex: String.raw`Classify the equilibrium at the origin of $\mathbf{x}' = \begin{pmatrix} \alpha & 2 \\ -1 & -1 \end{pmatrix}\mathbf{x}$ across all real values $\alpha \in \mathbb{R}$, pinpointing the exact bifurcation thresholds where stability or oscillatory character changes.`,
            solutionTex: String.raw`Here $\tau = \alpha - 1$, $\Delta = -\alpha + 2 = 2 - \alpha$, and discriminant:
$$\tau^2 - 4\Delta = (\alpha - 1)^2 - 4(2 - \alpha) = \alpha^2 + 2\alpha - 7 = (\alpha + 1)^2 - 8.$$
Key thresholds ($\alpha = -1 \pm 2\sqrt{2} \approx -3.83, 1.83$, plus $\alpha = 1, 2$):
- $\alpha < -1 - 2\sqrt{2}$ ($\approx -3.83$): $\tau < 0, \Delta > 0, \tau^2 - 4\Delta > 0 \implies$ **Stable Node**.
- $-1 - 2\sqrt{2} < \alpha < 1$: $\tau < 0, \tau^2 - 4\Delta < 0 \implies$ **Stable Spiral Sink**.
- $\alpha = 1$: $\tau = 0, \Delta = 1 > 0 \implies$ **Neutrally Stable Center** (Hopf bifurcation point!).
- $1 < \alpha < -1 + 2\sqrt{2}$ ($\approx 1.83$): $\tau > 0, \tau^2 - 4\Delta < 0 \implies$ **Unstable Spiral Source**.
- $1.83 < \alpha < 2$: $\tau > 0, \Delta > 0, \tau^2 - 4\Delta > 0 \implies$ **Unstable Node** (with degenerate nodes at the boundaries $\alpha = -1 \pm 2\sqrt{2}$ where $\tau^2 = 4\Delta$).
- $\alpha = 2$: $\Delta = 0 \implies$ **Non-isolated line of equilibria**; for $\alpha > 2$, $\Delta < 0 \implies$ **Saddle Point**.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Matrix Exponential & Fundamental Matrix',
            formulaTex: String.raw`\displaystyle e^{At} = \Phi(t)\Phi(0)^{-1}, \qquad \mathbf{x}(t) = e^{At}\mathbf{x}_0 + \int_0^t e^{A(t-\tau)}\mathbf{g}(\tau)\,d\tau`,
            conditionNote: String.raw`Valid for any constant $n\times n$ matrix $A$ and continuous drive $\mathbf{g}(t)$`,
          },
          {
            name: 'Defective Repeated Eigenvalue Solution',
            formulaTex: String.raw`\displaystyle \mathbf{x}_1(t) = e^{\lambda t}\mathbf{v}, \quad \mathbf{x}_2(t) = e^{\lambda t}(t\mathbf{v} + \mathbf{w}) \qquad \bigl[(A - \lambda I)\mathbf{w} = \mathbf{v}\bigr]`,
            conditionNote: String.raw`Required when geometric multiplicity $< 2$ for a double eigenvalue $\lambda$`,
          },
          {
            name: '2D Trace–Determinant Classification',
            formulaTex: String.raw`\displaystyle \lambda^2 - \tau\lambda + \Delta = 0 \qquad (\tau = \operatorname{tr} A, \; \Delta = \det A)`,
            conditionNote: String.raw`$\Delta < 0$ saddle; $\Delta > 0$ node/spiral with stability iff $\tau < 0$ ($\tau=0$ center)`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $(A - \lambda I)\mathbf{w} = \mathbf{0}$ instead of $(A - \lambda I)\mathbf{w} = \mathbf{v}$ when solving for a generalized eigenvector (or picking $\mathbf{v}$ arbitrarily before checking compatibility with $\mathbf{w}$).`,
          String.raw`Computing $e^{At}$ simply by exponentiating every matrix entry individually ($e^{a_{ij} t}$ is ONLY valid when $A$ is diagonal!).`,
          String.raw`Forgetting that a nonlinear fixed point with $\tau = 0, \Delta > 0$ (non-hyperbolic center of the linearization $J$) can actually become a weak spiral when nonlinear terms are restored.`,
        ],
      },
      {
        id: '9-6',
        chapterNumber: 9,
        sectionCode: '9.6',
        title: 'Numerical ODE Integrators: Euler, Taylor, and Runge–Kutta Methods',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['9-1', '9-5', '1-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Time-marching nonlinear Michaelis–Menten, autocatalytic, and stiff radical-chain rate laws with RK4 and adaptive step control.',
          },
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Numerical integration of anharmonic bond trajectories where closed-form elementary solutions do not exist.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish local truncation error (LTE) from global truncation error (GTE) and explain why Forward Euler is $O(h)$ globally despite $O(h^2)$ local Taylor error.`,
          String.raw`Derive second-order Runge–Kutta schemes (Heun's method and Midpoint method) by matching Taylor expansions without computing analytical partial derivatives of $f(t,y)$.`,
          String.raw`Execute the Classical Fourth-Order Runge–Kutta (RK4) four-stage algorithm on both scalar ODEs and coupled vector systems $\mathbf{y}' = \mathbf{f}(t,\mathbf{y})$.`,
          String.raw`Evaluate numerical stability regions on $y' = \lambda y$ ($z = h\lambda$), recognize chemical stiffness, and understand adaptive embedded RK45 error control.`,
        ],
        overviewTex: String.raw`Most realistic differential equations in chemistry and physics (such as Michaelis–Menten enzyme saturation, nonlinear oscillators, three-body molecular trajectories, or Belousov–Zhabotinsky chemical clocks) cannot be solved in closed elementary form. Instead, computational solvers march forward from $(t_0, y_0)$ on a discrete time grid $t_n = t_0 + nh$ by approximating the integral $y(t_{n+1}) - y(t_n) = \int_{t_n}^{t_{n+1}} f(t, y(t))\,dt$.

Rather than evaluating analytical total derivatives $y'' = f_t + f_y f$, **Runge–Kutta (RK) methods** probe the slope field at carefully weighted trial points inside each step $[t_n, t_n + h]$. In particular, **Classical RK4** achieves extraordinary **fourth-order global accuracy $O(h^4)$** (halving $h$ cuts the error by a factor of $16$!) using just four slope evaluations per step.`,
        lectureBlocks: [
          {
            id: '9-6-euler-truncation',
            heading: "Euler's Method, Taylor Series, and Local vs. Global Truncation Error",
            bodyTex: String.raw`Expanding the exact solution of $y'(t) = f(t, y(t))$ around $t_n$ with step size $h > 0$:
$$y(t_n + h) = y(t_n) + h\,f(t_n, y(t_n)) + \dfrac{h^2}{2}\,y''(\xi_n) = \underbrace{y_n + h\,f(t_n, y_n)}_{\text{Forward Euler } y_{n+1}} + O(h^2).$$
This defines two crucial error metrics:
\begin{itemize}
  \item \textbf{Local Truncation Error (LTE):} Error incurred in a \emph{single step} starting from exact data, $O(h^{p+1})$ for an order-$p$ method ($O(h^2)$ for Euler).
  \item \textbf{Global Truncation Error (GTE):} Accumulated error at final time $T = t_0 + N h$. Taking $N = (T - t_0)/h$ steps multiplies the per-step error roughly by $N \propto h^{-1}$, yielding **global order $O(h^p)$** ($O(h)$ for Euler).
\end{itemize}
Higher-order Taylor methods match $\dfrac{h^2}{2}(f_t + f_y f) + \cdots$ directly, which quickly becomes algebraically painful for nonlinear systems. Runge–Kutta methods reproduce the exact same Taylor accuracy using only evaluations of $f$ itself!`,
          },
          {
            id: '9-6-rk2-rk4',
            heading: 'Second-Order RK2 (Heun & Midpoint) and Classical RK4',
            bodyTex: String.raw`Evaluating $f$ at two points inside $[t_n, t_n + h]$ achieves **second-order global accuracy $O(h^2)$** (LTE $O(h^3)$):
\begin{itemize}
  \item \textbf{Heun's Method (Improved Euler / Trapezoidal RK2):}
  $$k_1 = f(t_n, y_n), \qquad k_2 = f(t_n + h, \, y_n + h k_1), \qquad y_{n+1} = y_n + \dfrac{h}{2}(k_1 + k_2).$$
  \item \textbf{Explicit Midpoint Method (RK2):}
  $$k_1 = f(t_n, y_n), \qquad k_2 = f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_1\right), \qquad y_{n+1} = y_n + h\,k_2.$$
\end{itemize}
Stepping up to four stages yields the workhorse **Classical Fourth-Order Runge–Kutta (RK4)** method ($O(h^4)$ global accuracy, LTE $O(h^5)$):
\begin{align*}
k_1 &= f(t_n, \, y_n), && \text{(initial slope)} \\
k_2 &= f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_1\right), && \text{(first midpoint slope)} \\
k_3 &= f\!\left(t_n + \dfrac{h}{2}, \, y_n + \dfrac{h}{2}k_2\right), && \text{(refined midpoint slope)} \\
k_4 &= f(t_n + h, \, y_n + h k_3), && \text{(endpoint predicted slope)} \\
y_{n+1} &= y_n + \dfrac{h}{6}\bigl(k_1 + 2k_2 + 2k_3 + k_4\bigr).
\end{align*}
Notice the weights $\left(\dfrac{1}{6}, \dfrac{2}{6}, \dfrac{2}{6}, \dfrac{1}{6}\right)$: whenever $f(t, y) = g(t)$ depends only on $t$, $k_2 = k_3$ and RK4 reduces identically to **Simpson's $1/3$ quadrature rule**!`,
          },
          {
            id: '9-6-systems-stability',
            heading: 'Vector RK4 for Systems, Adaptive Step Control, and Chemical Stiffness',
            bodyTex: String.raw`For any coupled first-order system $\mathbf{y}' = \mathbf{f}(t, \mathbf{y})$ (including second-order equations like $y'' = F(t, y, y')$ converted via $\mathbf{y} = (y, y')^T$), RK4 applies **componentwise as vectors** $\mathbf{k}_1, \mathbf{k}_2, \mathbf{k}_3, \mathbf{k}_4$: every stage vector $\mathbf{k}_j$ must be updated across **all state variables simultaneously** before evaluating $\mathbf{k}_{j+1}$!

Two practical pillars govern scientific ODE solvers:
\begin{enumerate}
  \item \textbf{Adaptive Embedded Pairs (RK45 / Dormand–Prince):} Modern ODE libraries (such as SciPy's Dormand–Prince RK45 solver) evaluate 6 stages (with FSAL reuse) to obtain both a 4th-order and 5th-order estimate, measuring local error $E = \|y^{(5)}_{n+1} - y^{(4)}_{n+1}\|$ and automatically adjusting $h_{\text{new}} = 0.9\,h(\text{tol}/E)^{1/5}$.
  \item \textbf{Absolute Stability & Stiffness:} Applying an explicit integrator to the linear test equation $y' = \lambda y$ ($\operatorname{Re}\lambda < 0$, $z = h\lambda$) yields $y_{n+1} = R(z)\,y_n$. Stability requires $|R(z)| \le 1$:
  \begin{itemize}
    \item Forward Euler: $R(z) = 1 + z \implies$ real negative stability limit $-2 \le h\lambda \le 0$.
    \item Classical RK4: $R(z) = 1 + z + \dfrac{z^2}{2} + \dfrac{z^3}{6} + \dfrac{z^4}{24} \implies$ real negative limit $-2.785 \lesssim h\lambda \le 0$.
  \end{itemize}
  In **stiff chemical kinetics** (where fast radical equilibration $k_{\text{fast}} \sim 10^8\text{ s}^{-1}$ coexists with slow product drift), explicit RK4 is forced to tiny steps $h \lesssim 2.78/k_{\text{fast}}$ long after the fast transient has vanished, motivating **A-stable implicit integrators** (such as Backward Euler $R(z) = (1 - z)^{-1}$ or implicit Runge–Kutta/BDF solvers).
\end{enumerate}`,
          },
        ],
        visualId: 'ode-runge-kutta',
        workedExamples: [
          {
            id: 'ex-9-6-1',
            number: 'Example 9.6.1',
            title: String.raw`Comparing Euler, Heun (RK2), and Classical RK4 on a Linear IVP`,
            promptTex: String.raw`For the initial-value problem $y' = t + y$, $y(0) = 1$, compute one step of size $h = 0.2$ using (a) Forward Euler, (b) Heun's RK2, and (c) Classical RK4, and compare against the exact value $y(0.2) = 2e^{0.2} - 1.2 \approx 1.2428055$.`,
            stepsNote: String.raw`Track how each stage improves the slope estimate across $[0, 0.2]$.`,
            solutionTex: String.raw`\textbf{(a) Forward Euler ($O(h)$):}
$$k_1 = f(0, 1) = 0 + 1 = 1 \implies y_1^{\text{Euler}} = 1 + 0.2(1) = 1.200000 \quad (\text{error } \approx 4.28 \times 10^{-2}).$$

\textbf{(b) Heun's Method (RK2, $O(h^2)$):}
$$k_1 = 1, \qquad k_2 = f(0.2, 1 + 0.2(1)) = 0.2 + 1.2 = 1.4,$$
$$y_1^{\text{Heun}} = 1 + \dfrac{0.2}{2}(1 + 1.4) = 1.240000 \quad (\text{error } \approx 2.81 \times 10^{-3}).$$

\textbf{(c) Classical RK4 ($O(h^4)$):}
\begin{align*}
k_1 &= f(0, \, 1) = 1, \\
k_2 &= f(0.1, \, 1 + 0.1(1)) = 0.1 + 1.1 = 1.2, \\
k_3 &= f(0.1, \, 1 + 0.1(1.2)) = 0.1 + 1.12 = 1.22, \\
k_4 &= f(0.2, \, 1 + 0.2(1.22)) = 0.2 + 1.244 = 1.444.
\end{align*}
Combining with the RK4 weights:
$$y_1^{\text{RK4}} = 1 + \dfrac{0.2}{6}\bigl(1 + 2(1.2) + 2(1.22) + 1.444\bigr) = 1 + \dfrac{0.2}{6}(7.284) = 1.242800.$$
Notice the RK4 error is only $5.5 \times 10^{-6}$, nearly $7800\times$ smaller than Forward Euler at the same step size $h = 0.2$!`,
          },
          {
            id: 'ex-9-6-2',
            number: 'Example 9.6.2',
            title: String.raw`Vector RK4 Step on a Harmonic Oscillator $y'' + y = 0$`,
            promptTex: String.raw`Convert the second-order oscillator $y'' + y = 0$, $y(0) = 1$, $y'(0) = 0$ into a first-order system $\mathbf{u}' = \mathbf{f}(\mathbf{u})$ with $\mathbf{u} = (y, v)^T$ and execute one RK4 step with $h = 0.5$.`,
            solutionTex: String.raw`\textbf{Step 1: Rewrite as a 2D vector system.}
Let $v = y'$, so $\mathbf{f}(y, v) = \begin{pmatrix} v \\ -y \end{pmatrix}$ and $\mathbf{u}_0 = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$.

\textbf{Step 2: Evaluate all four vector stages simultaneously.}
\begin{align*}
\mathbf{k}_1 &= \mathbf{f}(1, 0) = \begin{pmatrix} 0 \\ -1 \end{pmatrix}, \\
\mathbf{k}_2 &= \mathbf{f}\bigl(1 + 0.25(0), \, 0 + 0.25(-1)\bigr) = \mathbf{f}(1, -0.25) = \begin{pmatrix} -0.25 \\ -1 \end{pmatrix}, \\
\mathbf{k}_3 &= \mathbf{f}\bigl(1 + 0.25(-0.25), \, 0 + 0.25(-1)\bigr) = \mathbf{f}(0.9375, -0.25) = \begin{pmatrix} -0.25 \\ -0.9375 \end{pmatrix}, \\
\mathbf{k}_4 &= \mathbf{f}\bigl(1 + 0.5(-0.25), \, 0 + 0.5(-0.9375)\bigr) = \mathbf{f}(0.875, -0.46875) = \begin{pmatrix} -0.46875 \\ -0.875 \end{pmatrix}.
\end{align*}

\textbf{Step 3: Combine stages.}
$$y_1 = 1 + \dfrac{0.5}{6}\bigl(0 + 2(-0.25) + 2(-0.25) - 0.46875\bigr) = 1 - \dfrac{1.46875}{12} \approx 0.877604,$$
$$v_1 = 0 + \dfrac{0.5}{6}\bigl(-1 + 2(-1) + 2(-0.9375) - 0.875\bigr) = -\dfrac{2.875}{6} \approx -0.479167.$$
Compare against exact $\cos(0.5) \approx 0.877583$ and $-\sin(0.5) \approx -0.479426$: even at $h = 0.5$, RK4 reproduces the 4th-degree Taylor polynomials of $\cos(0.5)$ and $-\sin(0.5)$ identically!`,
          },
          {
            id: 'ex-9-6-3',
            number: 'Example 9.6.3',
            title: String.raw`Deriving the RK2 Parameter Family & Stiff Stability Step Limit`,
            promptTex: String.raw`(a) Derive the algebraic conditions on $(w_1, w_2, \alpha, \beta)$ so that the two-stage scheme $y_{n+1} = y_n + h\bigl[w_1 f(t_n, y_n) + w_2 f(t_n + \alpha h, \, y_n + \beta h f(t_n, y_n))\bigr]$ has local truncation error $O(h^3)$.
(b) Find the maximum stable step size $h_{\max}$ for Forward Euler on the fast radical quenching mode $y' = -1000 y$, and compare with Backward Euler.`,
            solutionTex: String.raw`\textbf{Part (a): Taylor matching for RK2.}
Expanding the exact solution via the multivariable chain rule ($y'' = f_t + f_y f$):
$$y(t_n + h) = y_n + h f + \dfrac{h^2}{2}(f_t + f_y f) + O(h^3).$$
Expanding $k_2 = f(t_n + \alpha h, \, y_n + \beta h f) = f + \alpha h f_t + \beta h f f_y + O(h^2)$:
$$y_{n+1} = y_n + h(w_1 + w_2)f + h^2\bigl(w_2\alpha\,f_t + w_2\beta\,f_y f\bigr) + O(h^3).$$
Equating powers of $h$ and $h^2$ gives **three equations in four unknowns**:
$$w_1 + w_2 = 1, \qquad w_2\alpha = \dfrac{1}{2}, \qquad w_2\beta = \dfrac{1}{2} \implies \alpha = \beta, \quad w_2 = \dfrac{1}{2\alpha}, \quad w_1 = 1 - \dfrac{1}{2\alpha}.$$
Choosing $\alpha = 1$ yields Heun's method ($w_1 = w_2 = 1/2$); choosing $\alpha = 1/2$ yields Midpoint ($w_1 = 0, w_2 = 1$); choosing $\alpha = 2/3$ yields Ralston's minimum-error RK2!

\textbf{Part (b): Stiff stability limit.}
Forward Euler yields $y_{n+1} = (1 - 1000h)y_n$. Requiring $|1 - 1000h| \le 1$ forces $h_{\max} = \dfrac{2}{1000} = 0.002$. By contrast, implicit Backward Euler $y_{n+1} = y_n + h(-1000 y_{n+1}) \implies y_{n+1} = \dfrac{y_n}{1 + 1000h}$ satisfies $\left|\dfrac{1}{1 + 1000h}\right| < 1$ for **every** $h > 0$!`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-9-6-1',
            number: '9.6.1',
            title: String.raw`Equal-Cost Comparison: Two Euler Steps vs. One Heun Step`,
            difficulty: 'Foundational',
            promptTex: String.raw`For $y' = 2t y$, $y(0) = 1$, approximate $y(0.4)$ using (a) two steps of Forward Euler with $h = 0.2$ and (b) one step of Heun's RK2 method with $h = 0.4$ (note both require exactly two evaluations of $f$!). Compare both with the exact value $y(0.4) = e^{0.16} \approx 1.173511$.`,
            hintTex: String.raw`Recall $k_1 = f(0, 1) = 0$ vanishes at $t = 0$.`,
            solutionTex: String.raw`\textbf{(a) Forward Euler ($h = 0.2$, 2 steps):}
- Step 1 ($t = 0 \to 0.2$): $y_1 = 1 + 0.2(2\cdot 0\cdot 1) = 1.000$.
- Step 2 ($t = 0.2 \to 0.4$): $y_2 = 1 + 0.2(2\cdot 0.2\cdot 1) = 1.080$ (error $\approx 0.0935$).

\textbf{(b) Heun's RK2 ($h = 0.4$, 1 step):}
$k_1 = 2(0)(1) = 0$, $k_2 = 2(0.4)\bigl(1 + 0.4(0)\bigr) = 0.8$:
$$y_{\text{Heun}}(0.4) = 1 + \dfrac{0.4}{2}(0 + 0.8) = 1.160 \quad (\text{error } \approx 0.0135),$$
roughly $7\times$ more accurate for the exact same computational work!`,
          },
          {
            id: 'prob-9-6-2',
            number: '9.6.2',
            title: String.raw`Classical RK4 on Second-Order Dimerization Kinetics`,
            difficulty: 'Standard',
            promptTex: String.raw`Second-order dimerization $2A \to A_2$ follows $y' = -y^2$, $y(0) = 1$. Compute one step of Classical RK4 with $h = 0.2$ to approximate $y(0.2)$, and find the absolute error against the exact concentration $y(0.2) = \dfrac{1}{1 + 0.2} = \dfrac{5}{6} \approx 0.8333333$.`,
            solutionTex: String.raw`Evaluating the four stages at $t_0 = 0, y_0 = 1, h = 0.2$:
\begin{align*}
k_1 &= -(1)^2 = -1, \\
k_2 &= -\bigl(1 + 0.1(-1)\bigr)^2 = -(0.9)^2 = -0.81, \\
k_3 &= -\bigl(1 + 0.1(-0.81)\bigr)^2 = -(0.919)^2 = -0.844561, \\
k_4 &= -\bigl(1 + 0.2(-0.844561)\bigr)^2 = -(0.8310878)^2 \approx -0.6907069.
\end{align*}
Thus:
$$y_1^{\text{RK4}} = 1 + \dfrac{0.2}{6}\bigl(-1 + 2(-0.81) + 2(-0.844561) - 0.6907069\bigr) = 1 + \dfrac{0.2}{6}(-4.9998289) \approx 0.8333390,$$
differing from $5/6 = 0.8333333$ by only $5.7 \times 10^{-6}$!`,
          },
          {
            id: 'prob-9-6-3',
            number: '9.6.3',
            title: String.raw`Midpoint RK2 Step on a Damped Second-Order System`,
            difficulty: 'Standard',
            promptTex: String.raw`Rewrite $y'' + 2y' + 2y = 0$, $y(0) = 0$, $y'(0) = 1$ as a first-order vector system $\mathbf{u}' = \mathbf{f}(\mathbf{u})$ and perform one step of the Explicit Midpoint method (RK2) with $h = 0.5$ to approximate $y(0.5)$ and $y'(0.5)$.`,
            solutionTex: String.raw`Set $\mathbf{u} = \begin{pmatrix} y \\ v \end{pmatrix}$ with $\mathbf{f}(y, v) = \begin{pmatrix} v \\ -2y - 2v \end{pmatrix}$ and $\mathbf{u}_0 = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$.
- Stage 1: $\mathbf{k}_1 = \mathbf{f}(0, 1) = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$.
- Half-step state: $\mathbf{u}_{1/2} = \begin{pmatrix} 0 \\ 1 \end{pmatrix} + 0.25\begin{pmatrix} 1 \\ -2 \end{pmatrix} = \begin{pmatrix} 0.25 \\ 0.5 \end{pmatrix}$.
- Stage 2: $\mathbf{k}_2 = \mathbf{f}(0.25, 0.5) = \begin{pmatrix} 0.5 \\ -2(0.25) - 2(0.5) \end{pmatrix} = \begin{pmatrix} 0.5 \\ -1.5 \end{pmatrix}$.
- Midpoint update: $\mathbf{u}_1 = \begin{pmatrix} 0 \\ 1 \end{pmatrix} + 0.5\begin{pmatrix} 0.5 \\ -1.5 \end{pmatrix} = \begin{pmatrix} 0.25 \\ 0.25 \end{pmatrix}$.
(Exact solution $y = e^{-t}\sin t$ gives $y(0.5) \approx 0.2908$, $y'(0.5) \approx 0.2415$.)`,
          },
          {
            id: 'prob-9-6-4',
            number: '9.6.4',
            title: String.raw`Simpson Quadrature Reduction & RK4 Amplification Polynomial`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Show that if $f(t, y) = g(t)$ depends only on $t$, Classical RK4 reduces identically to Simpson's $1/3$ quadrature rule on $[t_n, t_n + h]$.
(b) Apply Classical RK4 to $y' = \lambda y$ (with $z = h\lambda$) to derive the stability amplification factor $R(z) = y_{n+1}/y_n$.`,
            solutionTex: String.raw`\textbf{(a) Reduction to Simpson's Rule:}
Since $f(t, y) = g(t)$ ignores its second argument:
$$k_1 = g(t_n), \qquad k_2 = k_3 = g\!\left(t_n + \dfrac{h}{2}\right), \qquad k_4 = g(t_n + h).$$
Therefore:
$$y_{n+1} - y_n = \dfrac{h}{6}\left[g(t_n) + 4\,g\!\left(t_n + \dfrac{h}{2}\right) + g(t_n + h)\right],$$
which is Simpson's $1/3$ rule on $[t_n, t_n + h]$!

\textbf{(b) Amplification polynomial on $y' = \lambda y$ ($z = h\lambda$):}
\begin{align*}
k_1 &= \lambda y_n, \\
k_2 &= \lambda\left(1 + \dfrac{z}{2}\right)y_n, \\
k_3 &= \lambda\left(1 + \dfrac{z}{2} + \dfrac{z^2}{4}\right)y_n, \\
k_4 &= \lambda\left(1 + z + \dfrac{z^2}{2} + \dfrac{z^3}{4}\right)y_n.
\end{align*}
Substituting into $y_{n+1} = y_n + \dfrac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4)$:
$$y_{n+1} = \left[1 + \dfrac{1}{6}\Bigl(z + (2z + z^2) + \left(2z + z^2 + \dfrac{z^3}{2}\right) + \left(z + z^2 + \dfrac{z^3}{2} + \dfrac{z^4}{4}\right)\Bigr)\right]y_n = \left(1 + z + \dfrac{z^2}{2!} + \dfrac{z^3}{3!} + \dfrac{z^4}{4!}\right)y_n,$$
matching the 4th-degree Taylor expansion of $e^z$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Classical Fourth-Order Runge–Kutta (RK4)',
            formulaTex: String.raw`\displaystyle y_{n+1} = y_n + \dfrac{h}{6}(k_1 + 2k_2 + 2k_3 + k_4), \quad \text{GTE } = O(h^4)`,
            conditionNote: String.raw`$k_1 = f(t_n, y_n)$, $k_{2,3} = f(t_n + \dfrac{h}{2}, y_n + \dfrac{h}{2}k_{1,2})$, $k_4 = f(t_n + h, y_n + h k_3)$`,
          },
          {
            name: "Second-Order RK2 (Heun & Midpoint)",
            formulaTex: String.raw`\displaystyle y_{n+1}^{\text{Heun}} = y_n + \dfrac{h}{2}\bigl[f(t_n, y_n) + f(t_n + h, y_n + h k_1)\bigr], \quad \text{GTE } = O(h^2)`,
            conditionNote: String.raw`Explicit Midpoint uses $y_{n+1} = y_n + h\,f(t_n + h/2, \, y_n + \dfrac{h}{2}k_1)$`,
          },
          {
            name: String.raw`Linear Stability Thresholds ($z = h\lambda$)`,
            formulaTex: String.raw`\displaystyle |R(z)| \le 1: \quad \text{Euler } z \in [-2, 0], \qquad \text{RK4 } z \in [-2.785, 0] \text{ (real axis)}`,
            conditionNote: String.raw`Stiff systems ($|\lambda| \gg 1$) require implicit A-stable solvers`,
          },
        ],
        commonMistakes: [
          String.raw`Updating one component of a coupled system $\mathbf{y}' = \mathbf{f}(t, \mathbf{y})$ through all four RK4 stages before updating the second component (every stage vector $\mathbf{k}_j$ must advance all components together!).`,
          String.raw`Confusing local truncation error $O(h^5)$ for RK4 with global truncation error $O(h^4)$ accumulated over $N \propto 1/h$ integration steps.`,
          String.raw`Pushing explicit RK4 onto stiff chemical reaction networks with large time steps $h$ instead of reducing $h$ below the stability limit or switching to an implicit stiff solver.`,
        ],
      },
    ],
  };

export default chapter;
