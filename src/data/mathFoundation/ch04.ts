import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 4,
    title: 'Basic Calculus',
    subtitle:
      'Limits, derivatives and extrema, Fundamental Theorem integration techniques, improper Gaussian integrals, and polar/cylindrical integration.',
    sections: [
      {
        id: '4-1',
        chapterNumber: 4,
        sectionCode: '4.1',
        title: 'Limits, Continuity, and Differentiation Rules',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['1-4'],
        chemistryConnections: [
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Instantaneous reaction rates d[A]/dt and consecutive-intermediate extrema.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Lennard-Jones equilibrium bond distance, force constant, and inflection points.',
          },
        ],
        learningObjectives: [
          String.raw`Evaluate indeterminate limits ($0/0$, $\infty/\infty$, $1^\infty$) using L'Hôpital's rule and Taylor expansions from § 1.4.`,
          String.raw`Apply the product, quotient, chain, implicit, and logarithmic differentiation rules cleanly to composite physical functions.`,
          String.raw`Classify stationary points ($f'(x_0) = 0$) and inflection points ($f''(x_0) = 0$) to locate energy minima and activation maxima.`,
        ],
        overviewTex: String.raw`Differential calculus measures how a physical observable $f(x)$ responds to an infinitesimal change in a control coordinate, whether that is concentration evolving in time $d[\mathrm{A}]/dt$, intermolecular potential energy $V(r)$ varying with bond length, or molar free energy shifting with temperature. The derivative $f'(x)$ is the slope of the tangent line to the curve $y = f(x)$ at a point $x$, and the second derivative $f''(x)$ measures local curvature. The Fundamental Theorem of Calculus connects derivatives to integrals, allowing us to compute areas under curves and solve differential equations.`,
        lectureBlocks: [
          {
            id: '4-1-limits',
            heading: "Limits, Continuity, and L'Hôpital's Rule",
            bodyTex: String.raw`The limit $\lim_{x \to a} f(x) = L$ describes the value $f(x)$ approaches as $x$ gets arbitrarily close to $a$ (without requiring $f(a)$ to be defined). A function is continuous at $a$ when $\lim_{x \to a} f(x) = f(a)$. When direct substitution yields an indeterminate form $0/0$ or $\infty/\infty$, **L'Hôpital's Rule** relates the limit to the ratio of derivatives (provided $f, g$ are differentiable near $a$, $g'(x) \neq 0$, and the right-hand limit exists):
$$\lim_{x \to a} \dfrac{f(x)}{g(x)} = \lim_{x \to a} \dfrac{f'(x)}{g'(x)}.$$
Other indeterminate forms ($0 \cdot \infty$, $\infty - \infty$, $0^0$, $1^\infty$, $\infty^0$) are first converted into $0/0$ or $\infty/\infty$ algebraically or by taking logarithms ($\ln y$). In practice, Taylor series from § 1.4 often resolve higher-order $0/0$ limits faster and with less algebra than repeated differentiation.`,
          },
          {
            id: '4-1-rules',
            heading: 'The Derivative & Exact Differentiation Rules',
            bodyTex: String.raw`The derivative $f'(x) = \dfrac{df}{dx}$ is defined as the limit of the difference quotient (secant slope shrinking to the tangent slope):
$$f'(x) = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x) - f(x)}{\Delta x}.$$
For differentiable functions $u(x)$ and $v(x)$, linearity plus four core structural rules govern every derivative:
\begin{align*}
\text{Product Rule:} \qquad (uv)' &= u'v + uv', \\
\text{Quotient Rule:} \qquad \left(\dfrac{u}{v}\right)' &= \dfrac{u'v - uv'}{v^2} \quad (v \neq 0), \\
\text{Chain Rule:} \qquad \dfrac{d}{dx} f\bigl(g(x)\bigr) &= f'\bigl(g(x)\bigr)\,g'(x), \\
\text{Implicit / Inverse Rule:} \qquad \dfrac{dy}{dx} &= -\dfrac{F_x}{F_y} \quad \text{along } F(x, y) = c, \qquad \dfrac{d}{dx}\bigl[f^{-1}(x)\bigr] = \dfrac{1}{f'\bigl(f^{-1}(x)\bigr)}.
\end{align*}
For products, powers, or variable exponents $y = u(x)^{v(x)}$ ($u > 0$), **logarithmic differentiation** converts products and exponents into sums before differentiating:
$$\ln y = v(x)\ln u(x) \implies \dfrac{y'}{y} = v'(x)\ln u(x) + v(x)\dfrac{u'(x)}{u(x)}.$$`,
          },
          {
            id: '4-1-extrema',
            heading: 'Critical Points, Curvature, and Potential Energy Surfaces',
            bodyTex: String.raw`By Fermat's Theorem, any interior local extremum of a differentiable function satisfies $f'(x_0) = 0$ (a **critical point**; endpoints and non-differentiable corners must be checked separately). The **Second Derivative Test** classifies a smooth critical point $x_0$ via local curvature:
\begin{itemize}
  \item $f''(x_0) > 0$: strictly concave up, so $x_0$ is a **local minimum** (stable mechanical equilibrium with restoring force constant $k = V''(x_0)$);
  \item $f''(x_0) < 0$: strictly concave down, so $x_0$ is a **local maximum** (activation barrier or unstable saddle along a reaction coordinate);
  \item $f''(x_0) = 0$: inconclusive; check whether $f'(x)$ changes sign, or inspect the first nonzero higher derivative $f^{(n)}(x_0)$. Points where $f''$ changes sign are **inflection points** (e.g., where the attractive restoring force of a bond reaches maximum magnitude before bond dissociation).
\end{itemize}`,
          },
        ],
        visualId: 'calculus-tangent-extrema',
        workedExamples: [
          {
            id: 'ex-4-1-1',
            number: 'Example 4.1.1',
            title: "Higher-Order Indeterminate Limit via L'Hôpital and Taylor Check",
            promptTex: String.raw`Evaluate the limit
$$L = \lim_{x \to 0} \dfrac{e^x - 1 - x - \dfrac{1}{2}x^2}{x - \sin x}$$
using L'Hôpital's rule, and verify the answer with Maclaurin series.`,
            stepsNote: String.raw`Confirm $0/0$ before each application of L'Hôpital's rule.`,
            solutionTex: String.raw`\textbf{Method 1: Repeated L'Hôpital's Rule.}
At $x = 0$, both numerator and denominator vanish ($0/0$). Differentiating top and bottom sequentially:
\begin{align*}
L &= \lim_{x \to 0} \dfrac{e^x - 1 - x}{1 - \cos x} && \left[\dfrac{0}{0}\right] \\
  &= \lim_{x \to 0} \dfrac{e^x - 1}{\sin x} && \left[\dfrac{0}{0}\right] \\
  &= \lim_{x \to 0} \dfrac{e^x}{\cos x} = \dfrac{e^0}{\cos 0} = 1.
\end{align*}

\textbf{Method 2: Maclaurin Series Cross-Check (§ 1.4).}
Substitute $e^x = 1 + x + \dfrac{x^2}{2!} + \dfrac{x^3}{3!} + O(x^4)$ and $\sin x = x - \dfrac{x^3}{3!} + O(x^5)$:
$$L = \lim_{x \to 0} \dfrac{\dfrac{x^3}{6} + O(x^4)}{\dfrac{x^3}{6} + O(x^5)} = \lim_{x \to 0} \dfrac{\dfrac{1}{6} + O(x)}{\dfrac{1}{6} + O(x^2)} = 1.$$`,
          },
          {
            id: 'ex-4-1-2',
            number: 'Example 4.1.2',
            title: 'Logarithmic Differentiation of a Variable-Exponent Function',
            promptTex: String.raw`Find $\dfrac{dy}{dx}$ for $y = x^{\sin x}$ ($x > 0$) and determine the slope of the tangent line at $x = \dfrac{\pi}{2}$.`,
            solutionTex: String.raw`\textbf{Step 1: Take the natural logarithm of both sides.}
Because both the base and exponent depend on $x$, apply $\ln$:
$$\ln y = \ln\bigl(x^{\sin x}\bigr) = \sin x \ln x.$$

\textbf{Step 2: Differentiate implicitly with respect to $x$.}
Using the chain rule on the left and the product rule on the right:
$$\dfrac{1}{y}\dfrac{dy}{dx} = (\cos x)\ln x + (\sin x)\dfrac{1}{x}.$$

\textbf{Step 3: Multiply by $y = x^{\sin x}$ and evaluate at $x = \dfrac{\pi}{2}$.}
$$\dfrac{dy}{dx} = x^{\sin x}\left(\cos x \ln x + \dfrac{\sin x}{x}\right).$$
At $x = \dfrac{\pi}{2}$, $\sin\left(\dfrac{\pi}{2}\right) = 1$ and $\cos\left(\dfrac{\pi}{2}\right) = 0$, giving:
$$\left.\dfrac{dy}{dx}\right|_{x = \pi/2} = \left(\dfrac{\pi}{2}\right)^1 \left(0 + \dfrac{1}{\pi/2}\right) = 1.$$`,
          },
          {
            id: 'ex-4-1-3',
            number: 'Example 4.1.3',
            title: 'Lennard-Jones Potential Equilibrium, Harmonic Constant, and Inflection Point',
            promptTex: String.raw`Two neutral atoms interact via the Lennard-Jones $12\text{--}6$ potential
$$V(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right] \qquad (r > 0, \;\varepsilon, \sigma > 0).$$
Find the equilibrium separation $r_{\min}$, the well depth $V(r_{\min})$, the harmonic force constant $k_{\mathrm{eff}} = V''(r_{\min})$, and the inflection point $r_{\mathrm{inf}}$ where the attractive restoring force $-V'(r)$ is maximal.`,
            solutionTex: String.raw`\textbf{Step 1: Locate the stationary point $V'(r) = 0$.}
Write $V(r) = 4\varepsilon(\sigma^{12} r^{-12} - \sigma^6 r^{-6})$ and differentiate:
$$V'(r) = 4\varepsilon\left(-12\,\sigma^{12} r^{-13} + 6\,\sigma^6 r^{-7}\right) = \dfrac{24\varepsilon}{r}\left(\dfrac{\sigma}{r}\right)^6\left[1 - 2\left(\dfrac{\sigma}{r}\right)^6\right].$$
Setting $V'(r) = 0$ yields $\left(\dfrac{\sigma}{r_{\min}}\right)^6 = \dfrac{1}{2}$, so:
$$r_{\min} = 2^{1/6}\sigma \approx 1.1225\,\sigma.$$
At this minimum, the potential energy is:
$$V(r_{\min}) = 4\varepsilon\left(\dfrac{1}{4} - \dfrac{1}{2}\right) = -\varepsilon.$$

\textbf{Step 2: Compute $V''(r)$ to verify stability and extract $k_{\mathrm{eff}}$.}
$$V''(r) = 4\varepsilon\left(156\,\sigma^{12} r^{-14} - 42\,\sigma^6 r^{-8}\right) = \dfrac{24\varepsilon}{r^2}\left(\dfrac{\sigma}{r}\right)^6\left[26\left(\dfrac{\sigma}{r}\right)^6 - 7\right].$$
Evaluating at $\left(\dfrac{\sigma}{r_{\min}}\right)^6 = \dfrac{1}{2}$ and $r_{\min}^2 = 2^{1/3}\sigma^2$:
$$k_{\mathrm{eff}} = V''(r_{\min}) = \dfrac{24\varepsilon}{2^{1/3}\sigma^2}\left(\dfrac{1}{2}\right)\left[26\left(\dfrac{1}{2}\right) - 7\right] = \dfrac{72\varepsilon}{2^{1/3}\sigma^2} = \dfrac{36 \cdot 2^{2/3}\varepsilon}{\sigma^2} > 0.$$

\textbf{Step 3: Find the inflection point $V''(r_{\mathrm{inf}}) = 0$.}
Setting the bracket to zero gives $26\left(\dfrac{\sigma}{r_{\mathrm{inf}}}\right)^6 = 7$, hence:
$$r_{\mathrm{inf}} = \left(\dfrac{26}{7}\right)^{1/6}\sigma \approx 1.2445\,\sigma,$$
beyond which $V''(r) < 0$ and the attractive force $-V'(r)$ softens toward dissociation.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-1-1',
            number: '4.1.1',
            title: 'Product, Chain, and Logarithmic Simplification Derivatives',
            difficulty: 'Foundational',
            promptTex: String.raw`Differentiate each function with respect to the indicated variable and simplify cleanly:
(a) $f(t) = t^2 e^{-kt}$ ($k$ constant);
(b) $g(x) = \ln\sqrt{\dfrac{1+x}{1-x}}$ ($|x| < 1$).`,
            hintTex: String.raw`For (b), rewrite $\ln\sqrt{(1+x)/(1-x)} = \dfrac{1}{2}[\ln(1+x) - \ln(1-x)]$ before differentiating.`,
            solutionTex: String.raw`\textbf{Part (a):} Apply the product and chain rules:
$$f'(t) = 2t\,e^{-kt} + t^2(-k e^{-kt}) = t(2 - kt)e^{-kt}.$$

\textbf{Part (b):} Expanding the logarithm first avoids nested quotient and square-root chain rules:
$$g(x) = \dfrac{1}{2}\bigl[\ln(1+x) - \ln(1-x)\bigr] \implies g'(x) = \dfrac{1}{2}\left(\dfrac{1}{1+x} - \dfrac{-1}{1-x}\right) = \dfrac{1}{2}\cdot\dfrac{(1-x) + (1+x)}{1 - x^2} = \dfrac{1}{1 - x^2}.$$`,
          },
          {
            id: 'prob-4-1-2',
            number: '4.1.2',
            title: 'Einstein Solid High-Temperature Heat Capacity Limit',
            difficulty: 'Standard',
            promptTex: String.raw`In the Einstein model of a crystalline solid, the molar heat capacity at constant volume is $C_V = 3R\,\dfrac{x^2 e^x}{(e^x - 1)^2}$, where $x = \dfrac{\Theta_E}{T}$. Compute
$$\lim_{x \to 0^+} \dfrac{x^2 e^x}{(e^x - 1)^2}$$
to prove recovery of the classical Dulong–Petit law $C_V \to 3R$ as $T \to \infty$.`,
            hintTex: String.raw`Factor the ratio as $e^x \left(\dfrac{x}{e^x - 1}\right)^2$ and apply L'Hôpital's rule once inside the parentheses.`,
            solutionTex: String.raw`Using continuity of squaring and products:
$$\lim_{x \to 0^+} \dfrac{x^2 e^x}{(e^x - 1)^2} = \left(\lim_{x \to 0^+} e^x\right)\left(\lim_{x \to 0^+} \dfrac{x}{e^x - 1}\right)^2.$$
Since $\lim_{x \to 0^+} e^x = 1$ and L'Hôpital's rule on the $0/0$ inner factor gives $\lim_{x \to 0^+} \dfrac{x}{e^x - 1} = \lim_{x \to 0^+} \dfrac{1}{e^x} = 1$, the limit equals $1 \cdot 1^2 = 1$, so $C_V \to 3R$.`,
          },
          {
            id: 'prob-4-1-3',
            number: '4.1.3',
            title: 'Implicit Differentiation and Second Derivative Curvature',
            difficulty: 'Standard',
            promptTex: String.raw`Given the Folium of Descartes $x^3 + y^3 = 6xy$, compute the slope $\dfrac{dy}{dx}$ and the second derivative $\dfrac{d^2y}{dx^2}$ at the point $(3, 3)$.`,
            hintTex: String.raw`Differentiate once to find $y'(3,3) = -1$, then differentiate the implicit relation a second time before plugging in $x = 3, y = 3, y' = -1$.`,
            solutionTex: String.raw`Verify $(3,3)$ lies on the curve: $27 + 27 = 54 = 6(3)(3)$.
Differentiate $x^3 + y^3 = 6xy$ with respect to $x$ and divide by $3$:
$$x^2 + y^2 y' = 2y + 2x y' \implies y' = \dfrac{2y - x^2}{y^2 - 2x}.$$
At $(3, 3)$, $y'(3) = \dfrac{6 - 9}{9 - 6} = -1$.

Differentiate $x^2 + y^2 y' = 2y + 2x y'$ a second time using the product rule:
$$2x + 2y(y')^2 + y^2 y'' = 2y' + 2y' + 2x y''.$$
Substitute $x = 3$, $y = 3$, and $y' = -1$:
$$6 + 6(1) + 9y'' = -4 + 6y'' \implies 3y'' = -16 \implies \left.\dfrac{d^2y}{dx^2}\right|_{(3,3)} = -\dfrac{16}{3}.$$`,
          },
          {
            id: 'prob-4-1-4',
            number: '4.1.4',
            title: 'Maximum Intermediate Concentration in Consecutive Kinetics',
            difficulty: 'Derivation',
            promptTex: String.raw`For the consecutive first-order reaction $\mathrm{A} \xrightarrow{k_1} \mathrm{B} \xrightarrow{k_2} \mathrm{C}$ ($k_1 \neq k_2$) starting from $[\mathrm{A}](0) = [\mathrm{A}]_0$ and $[\mathrm{B}](0) = 0$, the intermediate concentration is
$$[\mathrm{B}](t) = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(e^{-k_1 t} - e^{-k_2 t}\right) \qquad (t \ge 0).$$
Find the time $t_{\max}$ at which $[\mathrm{B}](t)$ peaks, verify via the second derivative that it is a maximum, and show that $[\mathrm{B}]_{\max} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{k_2/(k_2 - k_1)}$.`,
            solutionTex: String.raw`Differentiate $[\mathrm{B}](t)$ with respect to $t$:
$$\dfrac{d[\mathrm{B}]}{dt} = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(-k_1 e^{-k_1 t} + k_2 e^{-k_2 t}\right) = 0 \implies k_2 e^{-k_2 t_{\max}} = k_1 e^{-k_1 t_{\max}}.$$
Rearranging gives $e^{(k_2 - k_1)t_{\max}} = \dfrac{k_2}{k_1}$, so:
$$t_{\max} = \dfrac{\ln(k_2 / k_1)}{k_2 - k_1} > 0 \qquad (\text{positive whether } k_2 > k_1 \text{ or } k_2 < k_1).$$
At $t_{\max}$, $k_2 e^{-k_2 t_{\max}} = k_1 e^{-k_1 t_{\max}}$, so the second derivative simplifies to:
$$\left.\dfrac{d^2[\mathrm{B}]}{dt^2}\right|_{t_{\max}} = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\left(k_1^2 e^{-k_1 t_{\max}} - k_2^2 e^{-k_2 t_{\max}}\right) = \dfrac{k_1[\mathrm{A}]_0}{k_2 - k_1}\,k_1 e^{-k_1 t_{\max}}(k_1 - k_2) = -k_1^2[\mathrm{A}]_0 e^{-k_1 t_{\max}} < 0,$$
confirming a strict maximum. Finally, using $e^{-k_1 t_{\max}} = \left(\dfrac{k_1}{k_2}\right)^{k_1/(k_2-k_1)}$ and $e^{-k_2 t_{\max}} = \dfrac{k_1}{k_2}e^{-k_1 t_{\max}}$:
$$[\mathrm{B}]_{\max} = [\mathrm{A}]_0 \dfrac{k_1}{k_2 - k_1}\left(1 - \dfrac{k_1}{k_2}\right)\left(\dfrac{k_1}{k_2}\right)^{\dfrac{k_1}{k_2 - k_1}} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{1 + \dfrac{k_1}{k_2 - k_1}} = [\mathrm{A}]_0 \left(\dfrac{k_1}{k_2}\right)^{\dfrac{k_2}{k_2 - k_1}}.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Derivative & Tangent Definition',
            formulaTex: String.raw`\displaystyle f'(x) = \lim_{\Delta x \to 0} \dfrac{f(x + \Delta x) - f(x)}{\Delta x}`,
            conditionNote: String.raw`Differentiability at $x$ implies continuity at $x$, though the converse can fail`,
          },
          {
            name: 'Product, Quotient & Chain Rules',
            formulaTex: String.raw`\displaystyle \begin{aligned} (uv)' &= u'v + uv' \\ \left(\dfrac{u}{v}\right)' &= \dfrac{u'v - uv'}{v^2} \\ \bigl[f(g(x))\bigr]' &= f'(g(x))\,g'(x) \end{aligned}`,
            conditionNote: String.raw`Core algebraic rules for all elementary and physical composite functions`,
          },
          {
            name: 'Logarithmic & Implicit Differentiation',
            formulaTex: String.raw`\displaystyle \bigl(u^v\bigr)' = u^v\left(v'\ln u + v\dfrac{u'}{u}\right), \qquad \dfrac{dy}{dx} = -\dfrac{F_x}{F_y}`,
            conditionNote: String.raw`Requires $u(x) > 0$ for $u^v$, and $F_y \neq 0$ along level curves $F(x,y) = c$`,
          },
          {
            name: "L'Hôpital's Rule",
            formulaTex: String.raw`\displaystyle \lim_{x \to a}\dfrac{f(x)}{g(x)} = \lim_{x \to a}\dfrac{f'(x)}{g'(x)}`,
            conditionNote: String.raw`Valid only for $0/0$ or $\infty/\infty$ forms when the right-hand limit exists`,
          },
          {
            name: 'Second Derivative & Inflection Tests',
            formulaTex: String.raw`\displaystyle f'(x_0) = 0 \;\text{and}\; \begin{cases} f''(x_0) > 0 \implies \text{local min} \\ f''(x_0) < 0 \implies \text{local max} \end{cases}`,
            conditionNote: String.raw`Inflection points occur where $f''$ changes sign ($f'' = 0$ is necessary when $f''$ is continuous)`,
          },
        ],
        commonMistakes: [
          String.raw`Applying L'Hôpital's rule blindly when the ratio is not $0/0$ or $\infty/\infty$, or differentiating top and bottom together via the quotient rule instead of separately ($f'/g'$).`,
          String.raw`Applying the power rule $\dfrac{d}{dx}(x^n) = nx^{n-1}$ to $x^x$ or $a^x$: variable exponents require rewriting as $e^{v \ln u}$ or logarithmic differentiation.`,
          String.raw`Forgetting the inner factor $g'(x)$ in the chain rule, especially in implicit differentiation where $\dfrac{d}{dx}(y^3) = 3y^2 \dfrac{dy}{dx}$, not $3y^2$.`,
          String.raw`Assuming every point with $f''(x_0) = 0$ is an inflection point: $f(x) = x^4$ has $f''(0) = 0$ yet has a local minimum with no concavity change.`,
        ],
      },
      {
        id: '4-2',
        chapterNumber: 4,
        sectionCode: '4.2',
        title: 'Definite Integrals, the Fundamental Theorem, and Integration Techniques',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Reversible PV expansion work, heat-capacity enthalpy integrals, and Clausius entropy.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Integrating mixed second-order rate laws via partial fraction decomposition.',
          },
        ],
        learningObjectives: [
          String.raw`Connect Riemann sums to antiderivatives using both parts of the Fundamental Theorem of Calculus and Leibniz's rule for variable limits.`,
          String.raw`Evaluate integrals systematically using $u$-substitution, integration by parts (including tabular/cyclic integrals), trigonometric identities, and partial fractions.`,
          String.raw`Exploit even/odd symmetry and change-of-limits invariance to eliminate unnecessary algebra in symmetric physics integrals.`,
        ],
        overviewTex: String.raw`While differentiation extracts local rates of change, integration reconstructs cumulative physical totals, including reversible work $w = -\int P\,dV$, integrated kinetic rate laws, quantum expectation values $\langle x^2 \rangle$, and Fourier coefficients. The **Fundamental Theorem of Calculus (FTC)** connects these two operations, allowing us to compute definite integrals via antiderivatives. Systematic techniques such as $u$-substitution, integration by parts, trigonometric reduction, and partial fraction decomposition cover nearly all closed-form integrals encountered in physical chemistry.`,
        lectureBlocks: [
          {
            id: '4-2-ftc',
            heading: 'Riemann Sums, Fundamental Theorem of Calculus, and Leibniz Rule',
            bodyTex: String.raw`On a partition $a = x_0 < x_1 < \dots < x_N = b$ with $\Delta x_k = x_k - x_{k-1}$ and sample points $x_k^* \in [x_{k-1}, x_k]$, the definite integral is the limit of Riemann sums:
$$\int_a^b f(x)\,dx = \lim_{\max \Delta x_k \to 0} \sum_{k=1}^{N} f(x_k^*)\,\Delta x_k.$$
The **Fundamental Theorem of Calculus (FTC)** binds differentiation and integration as inverse operations for continuous $f$:
\begin{align*}
\text{FTC I (Accumulation):} \qquad \dfrac{d}{dx}\int_a^x f(t)\,dt &= f(x), \\
\text{FTC II (Evaluation):} \qquad \int_a^b f(x)\,dx &= F(b) - F(a) \qquad \text{whenever } F'(x) = f(x).
\end{align*}
Combining FTC I with the chain rule produces **Leibniz's Rule for variable limits** (for smooth $u(x), v(x)$ and continuous $f$):
$$\dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x).$$`,
          },
          {
            id: '4-2-techniques',
            heading: 'Core Integration Toolkit: Substitution, IBP, Trig & Partial Fractions',
            bodyTex: String.raw`Four systematic methods cover nearly all closed-form integrals in physical science:
\begin{enumerate}
  \item \textbf{$u$-Substitution (Reverse Chain Rule):} Setting $u = g(x)$ gives $du = g'(x)\,dx$, and for definite integrals the limits transform cleanly via $\int_a^b f(g(x))g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du$.
  \item \textbf{Integration by Parts (Reverse Product Rule):} $\int u\,dv = uv - \int v\,du$ (or $[uv]_a^b - \int_a^b v\,du$). Repeated IBP handles $x^n e^{ax}$, $x^n \sin(ax)$, and cyclic $e^{ax}\cos(bx)$ forms.
  \item \textbf{Trigonometric Reduction & Substitutions:} Even powers like $\sin^2\theta = \dfrac{1 - \cos 2\theta}{2}$ and $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$ collapse via half-angle identities; radicals $\sqrt{a^2 - x^2}$, $\sqrt{a^2 + x^2}$, and $\sqrt{x^2 - a^2}$ rationalize via $x = a\sin\theta$, $a\tan\theta$, and $a\sec\theta$, respectively.
  \item \textbf{Partial Fractions:} Every proper rational function $P(x)/Q(x)$ ($\deg P < \deg Q$) splits into linear $\dfrac{A}{(x-r)^k}$ and irreducible quadratic $\dfrac{Bx + C}{(x^2 + px + q)^m}$ terms, turning rate-law and propagator integrals into logarithms and $\arctan$.
\end{enumerate}`,
          },
          {
            id: '4-2-symmetry',
            heading: 'Parity Symmetry on $[-a, a]$ & Mean Value Intuition',
            bodyTex: String.raw`Before computing an integral on a symmetric domain $[-a, a]$, inspect parity:
$$\int_{-a}^{a} f(x)\,dx = \begin{cases} 0 & \text{if } f(-x) = -f(x) \text{ (odd)}, \\ 2\displaystyle\int_0^a f(x)\,dx & \text{if } f(-x) = f(x) \text{ (even)}. \end{cases}$$
In quantum mechanics, parity immediately forces expectation values such as $\langle x \rangle = \int_{-a}^a x |\psi(x)|^2\,dx = 0$ for symmetric wavefunctions, and zeroes half of all transition dipole matrix elements by selection rules without computing a single antiderivative.`,
          },
        ],
        visualId: 'calculus-riemann-ftc',
        workedExamples: [
          {
            id: 'ex-4-2-1',
            number: 'Example 4.2.1',
            title: 'Particle-in-a-Box Position Variance Integral',
            promptTex: String.raw`For the ground state $\psi_1(x) = \sqrt{\dfrac{2}{L}}\sin\left(\dfrac{\pi x}{L}\right)$ of a particle in a 1D box $[0, L]$, evaluate
$$\langle x^2 \rangle = \dfrac{2}{L}\int_0^L x^2 \sin^2\left(\dfrac{\pi x}{L}\right)\,dx$$
using the half-angle identity and integration by parts.`,
            stepsNote: String.raw`Lower $\sin^2(\pi x/L)$ first, then apply IBP twice to $x^2 \cos(2\pi x/L)$.`,
            solutionTex: String.raw`\textbf{Step 1: Apply $\sin^2\theta = \dfrac{1}{2}(1 - \cos 2\theta)$.}
$$\langle x^2 \rangle = \dfrac{1}{L}\int_0^L x^2\left[1 - \cos\left(\dfrac{2\pi x}{L}\right)\right]dx = \dfrac{1}{L}\left(\dfrac{L^3}{3} - \int_0^L x^2\cos\left(\dfrac{2\pi x}{L}\right)dx\right).$$

\textbf{Step 2: Integrate $I = \int_0^L x^2\cos\left(\dfrac{2\pi x}{L}\right)dx$ by parts twice.}
First IBP ($u = x^2$, $dv = \cos\left(\dfrac{2\pi x}{L}\right)dx$):
$$I = \left[x^2 \dfrac{L}{2\pi}\sin\left(\dfrac{2\pi x}{L}\right)\right]_0^L - \dfrac{L}{\pi}\int_0^L x\sin\left(\dfrac{2\pi x}{L}\right)dx = 0 - \dfrac{L}{\pi}\int_0^L x\sin\left(\dfrac{2\pi x}{L}\right)dx.$$
Second IBP ($u = x$, $dv = \sin\left(\dfrac{2\pi x}{L}\right)dx$):
\begin{align*}
I &= -\dfrac{L}{\pi}\left(\left[-x\dfrac{L}{2\pi}\cos\left(\dfrac{2\pi x}{L}\right)\right]_0^L + \dfrac{L}{2\pi}\int_0^L \cos\left(\dfrac{2\pi x}{L}\right)dx\right) \\
  &= -\dfrac{L}{\pi}\left(-\dfrac{L^2}{2\pi} + 0\right) = \dfrac{L^3}{2\pi^2}.
\end{align*}

\textbf{Step 3: Combine results.}
$$\langle x^2 \rangle = \dfrac{1}{L}\left(\dfrac{L^3}{3} - \dfrac{L^3}{2\pi^2}\right) = L^2\left(\dfrac{1}{3} - \dfrac{1}{2\pi^2}\right).$$`,
          },
          {
            id: 'ex-4-2-2',
            number: 'Example 4.2.2',
            title: 'Mixed Second-Order Chemical Kinetics via Partial Fractions',
            promptTex: String.raw`For the bimolecular reaction $\mathrm{A} + \mathrm{B} \to \mathrm{Products}$ with initial concentrations $a = [\mathrm{A}]_0 \neq b = [\mathrm{B}]_0$, the reacted extent $x(t)$ satisfies
$$\int_0^x \dfrac{d\xi}{(a - \xi)(b - \xi)} = k t \qquad \bigl(0 \le x < \min(a, b)\bigr).$$
Evaluate the integral using partial fractions to obtain the integrated second-order rate law.`,
            solutionTex: String.raw`\textbf{Step 1: Decompose the integrand into partial fractions.}
Write
$$\dfrac{1}{(a - \xi)(b - \xi)} = \dfrac{A}{a - \xi} + \dfrac{B}{b - \xi}.$$
Clearing denominators gives $1 = A(b - \xi) + B(a - \xi)$. Setting $\xi = a$ yields $A = \dfrac{1}{b - a}$; setting $\xi = b$ yields $B = \dfrac{1}{a - b} = -\dfrac{1}{b - a}$.

\textbf{Step 2: Integrate from $0$ to $x$.}
\begin{align*}
k t &= \dfrac{1}{b - a}\int_0^x \left(\dfrac{1}{a - \xi} - \dfrac{1}{b - \xi}\right)d\xi \\
    &= \dfrac{1}{b - a}\Bigl[-\ln(a - \xi) + \ln(b - \xi)\Bigr]_0^x \\
    &= \dfrac{1}{b - a}\left[\ln\left(\dfrac{b - x}{a - x}\right) - \ln\left(\dfrac{b}{a}\right)\right] \\
    &= \dfrac{1}{b - a}\ln\left(\dfrac{a(b - x)}{b(a - x)}\right) = \dfrac{1}{[\mathrm{B}]_0 - [\mathrm{A}]_0}\ln\left(\dfrac{[\mathrm{A}]_0 [\mathrm{B}](t)}{[\mathrm{B}]_0 [\mathrm{A}](t)}\right).
\end{align*}`,
          },
          {
            id: 'ex-4-2-3',
            number: 'Example 4.2.3',
            title: 'Differentiating an Integral with Variable Limits (Leibniz Rule)',
            promptTex: String.raw`Let $G(x) = \displaystyle\int_x^{x^2} \dfrac{\sin t}{t}\,dt$ for $x > 0$ (where the integrand extends continuously to $1$ at $t = 0$). Compute $G'(x)$ without finding an elementary antiderivative for $\dfrac{\sin t}{t}$.`,
            solutionTex: String.raw`Identify $f(t) = \dfrac{\sin t}{t}$, lower limit $u(x) = x$ ($u'(x) = 1$), and upper limit $v(x) = x^2$ ($v'(x) = 2x$). By Leibniz's variable-limit formula:
\begin{align*}
G'(x) &= f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x) \\
      &= \dfrac{\sin(x^2)}{x^2}\cdot(2x) - \dfrac{\sin x}{x}\cdot(1) \\
      &= \dfrac{2\sin(x^2) - \sin x}{x}.
\end{align*}
Notice that even though $\operatorname{Si}(x) = \int_0^x \dfrac{\sin t}{t}\,dt$ is non-elementary, its derivative is completely elementary.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-2-1',
            number: '4.2.1',
            title: 'Trigonometric Powers & Parity Symmetry Shortcut',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate both definite integrals:
(a) $\displaystyle\int_0^{\pi/2} \sin^3\theta \cos^2\theta\,d\theta$;
(b) $\displaystyle\int_{-a}^{a} x^3 \cos(x^2)\,dx$ ($a > 0$).`,
            hintTex: String.raw`In (a), peel off one $\sin\theta\,d\theta$ and set $u = \cos\theta$. In (b), check whether the integrand is even or odd.`,
            solutionTex: String.raw`\textbf{Part (a):} Rewrite $\sin^2\theta = 1 - \cos^2\theta$ and substitute $u = \cos\theta$, $du = -\sin\theta\,d\theta$ (mapping $\theta = 0 \mapsto u = 1$ and $\theta = \pi/2 \mapsto u = 0$):
$$\int_0^{\pi/2} (1 - \cos^2\theta)\cos^2\theta\sin\theta\,d\theta = \int_1^0 (1 - u^2)u^2(-du) = \int_0^1 (u^2 - u^4)\,du = \dfrac{1}{3} - \dfrac{1}{5} = \dfrac{2}{15}.$$

\textbf{Part (b):} Let $f(x) = x^3 \cos(x^2)$. Since $f(-x) = (-x)^3\cos((-x)^2) = -x^3\cos(x^2) = -f(x)$, $f$ is continuous and odd on $[-a, a]$, so:
$$\int_{-a}^{a} x^3\cos(x^2)\,dx = 0.$$`,
          },
          {
            id: 'prob-4-2-2',
            number: '4.2.2',
            title: 'Trigonometric Substitution for Coulomb / Biot–Savart Radicals',
            difficulty: 'Standard',
            promptTex: String.raw`For $a > 0$, evaluate
$$I = \int_0^{a/2} \dfrac{dx}{(a^2 - x^2)^{3/2}}.$$`,
            hintTex: String.raw`Use $x = a\sin\theta$, transforming the limits from $x \in [0, a/2]$ to $\theta \in [0, \pi/6]$.`,
            solutionTex: String.raw`Set $x = a\sin\theta$, so $dx = a\cos\theta\,d\theta$ and $(a^2 - x^2)^{3/2} = (a^2\cos^2\theta)^{3/2} = a^3\cos^3\theta$ on $[0, \pi/6]$ (where $\cos\theta > 0$):
$$I = \int_0^{\pi/6} \dfrac{a\cos\theta\,d\theta}{a^3\cos^3\theta} = \dfrac{1}{a^2}\int_0^{\pi/6} \sec^2\theta\,d\theta = \dfrac{1}{a^2}\Bigl[\tan\theta\Bigr]_0^{\pi/6} = \dfrac{1}{a^2\sqrt{3}}.$$`,
          },
          {
            id: 'prob-4-2-3',
            number: '4.2.3',
            title: 'Cyclic Integration by Parts (Damped Cosine / Laplace Kernel)',
            difficulty: 'Standard',
            promptTex: String.raw`For constants $\alpha > 0$ and $\omega \neq 0$, find the antiderivative
$$I(x) = \int e^{-\alpha x}\cos(\omega x)\,dx,$$
and use it to compute $\displaystyle\int_0^L e^{-\alpha x}\cos(\omega x)\,dx$ and its $L \to \infty$ limit.`,
            hintTex: String.raw`Integrate by parts twice with $u = \cos(\omega x)$ then $u = \sin(\omega x)$ until $I(x)$ reappears on the right-hand side.`,
            solutionTex: String.raw`First IBP ($u = \cos(\omega x)$, $dv = e^{-\alpha x}dx \implies v = -\dfrac{1}{\alpha}e^{-\alpha x}$):
$$I(x) = -\dfrac{1}{\alpha}e^{-\alpha x}\cos(\omega x) - \dfrac{\omega}{\alpha}\int e^{-\alpha x}\sin(\omega x)\,dx.$$
Second IBP on the remaining integral ($u = \sin(\omega x)$, $dv = e^{-\alpha x}dx$):
\begin{align*}
I(x) &= -\dfrac{1}{\alpha}e^{-\alpha x}\cos(\omega x) - \dfrac{\omega}{\alpha}\left(-\dfrac{1}{\alpha}e^{-\alpha x}\sin(\omega x) + \dfrac{\omega}{\alpha}\int e^{-\alpha x}\cos(\omega x)\,dx\right) \\
     &= \dfrac{e^{-\alpha x}}{\alpha^2}\bigl(\omega\sin(\omega x) - \alpha\cos(\omega x)\bigr) - \dfrac{\omega^2}{\alpha^2}I(x).
\end{align*}
Solving for $I(x)$ gives $\left(1 + \dfrac{\omega^2}{\alpha^2}\right)I(x)$, hence:
$$I(x) = \dfrac{e^{-\alpha x}\bigl(\omega\sin(\omega x) - \alpha\cos(\omega x)\bigr)}{\alpha^2 + \omega^2} + C.$$
Evaluating from $0$ to $L$ gives:
$$\int_0^L e^{-\alpha x}\cos(\omega x)\,dx = \dfrac{\alpha}{\alpha^2 + \omega^2} + \dfrac{e^{-\alpha L}\bigl(\omega\sin(\omega L) - \alpha\cos(\omega L)\bigr)}{\alpha^2 + \omega^2} \xrightarrow{L \to \infty} \dfrac{\alpha}{\alpha^2 + \omega^2}.$$`,
          },
          {
            id: 'prob-4-2-4',
            number: '4.2.4',
            title: 'Isothermal Reversible Work of a van der Waals Gas',
            difficulty: 'Derivation',
            promptTex: String.raw`A van der Waals gas satisfies $P(V) = \dfrac{nRT}{V - nb} - \dfrac{a n^2}{V^2}$ at constant temperature $T$. Compute the reversible expansion work $w_{\mathrm{rev}} = -\displaystyle\int_{V_1}^{V_2} P(V)\,dV$ from volume $V_1 > nb$ to $V_2 > nb$, and verify that $a = b = 0$ reproduces the ideal-gas work formula.`,
            solutionTex: String.raw`Integrate term-by-term with respect to $V$:
\begin{align*}
w_{\mathrm{rev}} &= -\int_{V_1}^{V_2} \left(\dfrac{nRT}{V - nb} - \dfrac{a n^2}{V^2}\right)dV \\
                 &= -nRT\Bigl[\ln(V - nb)\Bigr]_{V_1}^{V_2} + a n^2\left[-\dfrac{1}{V}\right]_{V_1}^{V_2} \\
                 &= -nRT\ln\left(\dfrac{V_2 - nb}{V_1 - nb}\right) + a n^2\left(\dfrac{1}{V_1} - \dfrac{1}{V_2}\right).
\end{align*}
Setting $a = 0$ and $b = 0$ leaves $w_{\mathrm{rev}}^{\mathrm{ideal}} = -nRT\ln(V_2/V_1)$, confirming the ideal-gas limit.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Fundamental Theorem of Calculus',
            formulaTex: String.raw`\displaystyle \dfrac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \int_a^b f(x)\,dx = F(b) - F(a)`,
            conditionNote: String.raw`Holds for continuous $f$ on $[a, b]$ with $F' = f$`,
          },
          {
            name: 'Leibniz Variable-Limit Differentiation',
            formulaTex: String.raw`\displaystyle \dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x)`,
            conditionNote: String.raw`Essential for parametric and Green's-function derivatives`,
          },
          {
            name: 'Integration by Parts',
            formulaTex: String.raw`\displaystyle \int_a^b u\,dv = \Bigl[uv\Bigr]_a^b - \int_a^b v\,du`,
            conditionNote: String.raw`Also underpins variational Euler–Lagrange and Sturm–Liouville adjoints`,
          },
          {
            name: 'Half-Angle & Trigonometric Substitutions',
            formulaTex: String.raw`\displaystyle \sin^2\theta = \dfrac{1 - \cos 2\theta}{2}, \qquad \cos^2\theta = \dfrac{1 + \cos 2\theta}{2}`,
            conditionNote: String.raw`Pair with $x = a\sin\theta$, $a\tan\theta$, $a\sec\theta$ for quadratic radicals`,
          },
          {
            name: String.raw`Parity Symmetry on $[-a, a]$`,
            formulaTex: String.raw`\displaystyle \int_{-a}^{a} f_{\mathrm{odd}}(x)\,dx = 0, \qquad \int_{-a}^{a} f_{\mathrm{even}}(x)\,dx = 2\int_0^a f_{\mathrm{even}}(x)\,dx`,
            conditionNote: String.raw`Applies only when limits are strictly symmetric about $0$ and $f$ is integrable`,
          },
        ],
        commonMistakes: [
          String.raw`Changing variables $u = g(x)$ while leaving the old $x$-limits on the integral, or forgetting to convert $dx$ via $du = g'(x)\,dx$.`,
          String.raw`Integrating $\int (1/x)\,dx = \ln x$ without absolute value $\ln|x|$ when $x < 0$, or forgetting $+C$ on indefinite integrals inside ODEs.`,
          String.raw`Dropping the boundary term $[uv]_a^b$ in definite integration by parts, or misapplying even/odd parity on asymmetric intervals such as $[0, L]$.`,
          String.raw`Attempting partial fractions before performing polynomial long division when $\deg P \ge \deg Q$.`,
        ],
      },
      {
        id: '4-3',
        chapterNumber: 4,
        sectionCode: '4.3',
        title: 'Improper Integrals, Numerical Quadrature, and Physical Applications',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '1-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Normalizing radial hydrogenic wavefunctions over [0, infinity) and computing <r>.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: 'Comparing continuous normalization and discrete numerical quadrature.',
          },
        ],
        learningObjectives: [
          String.raw`Define and test Type I (infinite interval) and Type II (unbounded integrand) improper integrals using limit definitions, $p$-integrals, and comparison tests.`,
          String.raw`Evaluate Gaussian moments $\int_{-\infty}^\infty x^{2n}e^{-\alpha x^2}\,dx$ and radial Gamma integrals $\int_0^\infty r^n e^{-cr}\,dr$ via differentiation with respect to a parameter.`,
          String.raw`Approximate non-elementary definite integrals using the Trapezoidal and Simpson's $1/3$ quadrature rules and compute physical arc lengths and average values.`,
        ],
        overviewTex: String.raw`Quantum orbitals extend to $r \to \infty$, Maxwell–Boltzmann speeds range over $[0, \infty)$, and real spectra require integrating experimental data or non-elementary functions such as $e^{-x^2}$. Section 4.3 bridges exact calculus with physical normalization and numerical computation: classifying improper integrals by rigorous limits, evaluating Gaussian and radial integrals via parameter differentiation, and approximating definite integrals with Newton–Cotes quadrature rules for arc lengths and physical averages.`,
        lectureBlocks: [
          {
            id: '4-3-improper',
            heading: 'Type I & Type II Improper Integrals and $p$-Integral Benchmarks',
            bodyTex: String.raw`An integral is **improper** if either an integration limit is infinite (**Type I**) or the integrand blows up at a point $c \in [a, b]$ (**Type II**). Both must be evaluated as limits of proper definite integrals:
$$\int_a^\infty f(x)\,dx = \lim_{B \to \infty}\int_a^B f(x)\,dx, \qquad \int_a^b f(x)\,dx = \lim_{t \to b^-}\int_a^t f(x)\,dx \quad (\text{singularity at } b).$$
For doubly infinite integrals $\int_{-\infty}^\infty f(x)\,dx$ or interior singularities at $c \in (a, b)$, split the integral into two pieces; **both** one-sided limits must converge independently for the integral to converge.
The fundamental $p$-integral benchmarks (mirroring the $p$-series in § 1.2) are:
$$\int_1^\infty \dfrac{dx}{x^p}\;\text{converges} \iff p > 1, \qquad\qquad \int_0^1 \dfrac{dx}{x^p}\;\text{converges} \iff p < 1.$$
Note the opposite thresholds: large-$x$ tails need fast decay ($p > 1$), whereas near-$0$ singularities allow integrable spikes ($p < 1$). By the **Comparison Test**, if $0 \le f(x) \le g(x)$ and $\int g$ converges, then $\int f$ converges; if $\int f$ diverges, then $\int g$ diverges.`,
          },
          {
            id: '4-3-gaussian',
            heading: 'The Gaussian Integral, Radial Gamma Formula & Parameter Differentiation',
            bodyTex: String.raw`Although $e^{-\alpha x^2}$ ($\alpha > 0$) has no elementary antiderivative, its improper integral over $(-\infty, \infty)$ evaluates exactly by squaring and switching to polar coordinates ($x^2 + y^2 = r^2$, $dx\,dy = r\,dr\,d\theta$):
$$I_0(\alpha)^2 = \left(\int_{-\infty}^\infty e^{-\alpha x^2}\,dx\right)^2 = \int_0^{2\pi}\int_0^\infty e^{-\alpha r^2}\,r\,dr\,d\theta = 2\pi\left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha} \implies \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}.$$
Notice how **differentiating with respect to $\alpha$** generates all even Gaussian moments effortlessly ($\dfrac{d}{d\alpha}e^{-\alpha x^2} = -x^2 e^{-\alpha x^2}$):
$$\int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx = -\dfrac{d}{d\alpha}\left(\sqrt{\dfrac{\pi}{\alpha}}\right) = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}}, \qquad \int_{-\infty}^\infty x^4 e^{-\alpha x^2}\,dx = \dfrac{3}{4}\sqrt{\dfrac{\pi}{\alpha^5}}.$$
Similarly, applying repeated IBP (or differentiating $\int_0^\infty e^{-cr}\,dr = \dfrac{1}{c}$ with respect to $c > 0$) gives the radial Slater/hydrogenic integral for integer $n \ge 0$:
$$\int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}.$$`,
          },
          {
            id: '4-3-quadrature',
            heading: 'Numerical Quadrature, Arc Length, and Physical Averages',
            bodyTex: String.raw`When $f(x)$ lacks a closed antiderivative or comes from discrete spectroscopy data on $[a, b]$ with $N$ uniform steps of width $h = \dfrac{b - a}{N}$ at nodes $x_k = a + kh$, two classical Newton–Cotes rules apply:
\begin{align*}
\text{Trapezoidal Rule } \bigl(O(h^2)\bigr): \qquad T_N &= \dfrac{h}{2}\Bigl[f(x_0) + 2f(x_1) + 2f(x_2) + \dots + 2f(x_{N-1}) + f(x_N)\Bigr], \\
\text{Simpson's } \dfrac{1}{3} \text{ Rule } \bigl(O(h^4),\; N \text{ even}\bigr): \qquad S_N &= \dfrac{h}{3}\Bigl[f(x_0) + 4f(x_1) + 2f(x_2) + 4f(x_3) + \dots + 4f(x_{N-1}) + f(x_N)\Bigr].
\end{align*}
Finally, two continuous geometric applications of $\int_a^b$ appear throughout mechanics and statistical data analysis: the **average value** $\bar{f} = \dfrac{1}{b-a}\int_a^b f(x)\,dx$, and the **arc length** of a smooth curve $y = f(x)$:
$$s = \int_a^b \sqrt{1 + \bigl[f'(x)\bigr]^2}\,dx.$$`,
          },
        ],
        visualId: 'calculus-improper-gaussian',
        workedExamples: [
          {
            id: 'ex-4-3-1',
            number: 'Example 4.3.1',
            title: String.raw`Hydrogen $1s$ Orbital Normalization and Mean Radius`,
            promptTex: String.raw`The trial ground-state hydrogen wavefunction has radial dependence $\psi_{1s}(r) = N e^{-r/a_0}$ ($a_0 > 0$). Using the spherical shell volume element $4\pi r^2\,dr$, find the normalization constant $N > 0$ from $\displaystyle\int_0^\infty 4\pi r^2 |\psi_{1s}(r)|^2\,dr = 1$, and compute the expectation value $\langle r \rangle = \displaystyle\int_0^\infty 4\pi r^3 |\psi_{1s}(r)|^2\,dr$.`,
            stepsNote: String.raw`Apply the radial integral identity $\int_0^\infty r^n e^{-cr}\,dr = n!/c^{n+1}$ with $c = 2/a_0$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize the wavefunction.}
With $c = \dfrac{2}{a_0}$ and $n = 2$:
$$1 = 4\pi N^2 \int_0^\infty r^2 e^{-2r/a_0}\,dr = 4\pi N^2 \cdot \dfrac{2!}{(2/a_0)^3} = 4\pi N^2 \cdot \dfrac{2 a_0^3}{8} = \pi a_0^3 N^2.$$
Taking the positive root gives:
$$N = \dfrac{1}{\sqrt{\pi a_0^3}} \implies \psi_{1s}(r) = \dfrac{1}{\sqrt{\pi a_0^3}}\,e^{-r/a_0}.$$

\textbf{Step 2: Compute $\langle r \rangle$ ($n = 3$).}
$$\langle r \rangle = 4\pi N^2 \int_0^\infty r^3 e^{-2r/a_0}\,dr = \dfrac{4}{a_0^3}\cdot\dfrac{3!}{(2/a_0)^4} = \dfrac{4}{a_0^3}\cdot\dfrac{6 a_0^4}{16} = \dfrac{3}{2}a_0.$$
Because the radial density peaks at $r_{\mathrm{mp}} = a_0$ yet has an asymmetric exponential tail, the mean radius $\dfrac{3}{2}a_0$ exceeds the Bohr radius.`,
          },
          {
            id: 'ex-4-3-2',
            number: 'Example 4.3.2',
            title: 'Type II Improper Integrals: Direct Limit vs. Comparison Test',
            promptTex: String.raw`Determine whether each improper integral converges or diverges, and evaluate if convergent:
(a) $\displaystyle\int_0^1 \dfrac{dx}{\sqrt{x}}$;
(b) $\displaystyle\int_0^1 \dfrac{dx}{x(1 + x)}$.`,
            solutionTex: String.raw`\textbf{Part (a): Convergent Type II integral ($p = 1/2 < 1$).}
The integrand diverges at $x = 0$, so replace $0$ by $t \to 0^+$:
$$\int_0^1 x^{-1/2}\,dx = \lim_{t \to 0^+} \Bigl[2x^{1/2}\Bigr]_t^1 = \lim_{t \to 0^+}\left(2 - 2\sqrt{t}\right) = 2.$$

\textbf{Part (b): Divergent Type II integral via Comparison Test.}
On $(0, 1]$, we have $1 + x \le 2$, so
$$\dfrac{1}{x(1 + x)} \ge \dfrac{1}{2x} > 0.$$
Since $\displaystyle\int_0^1 \dfrac{dx}{2x} = \lim_{t \to 0^+}\dfrac{1}{2}(-\ln t) = +\infty$, by the Comparison Test $\displaystyle\int_0^1 \dfrac{dx}{x(1+x)}$ **diverges** to $+\infty$.`,
          },
          {
            id: 'ex-4-3-3',
            number: 'Example 4.3.3',
            title: 'Maxwell–Boltzmann Mean Squared Molecular Speed',
            promptTex: String.raw`The 3D Maxwell–Boltzmann speed distribution for molecules of mass $m$ at temperature $T$ is
$$f(v) = 4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-\alpha v^2}, \qquad \alpha = \dfrac{m}{2k_B T}.$$
Using parametric Gaussian differentiation, verify $\displaystyle\int_0^\infty f(v)\,dv = 1$ and compute $\langle v^2 \rangle = \displaystyle\int_0^\infty v^2 f(v)\,dv$ and $v_{\mathrm{rms}} = \sqrt{\langle v^2 \rangle}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the even half-line Gaussian integrals.}
Because $v^{2k}e^{-\alpha v^2}$ is even, half-line integrals equal half of the full-line values:
\begin{align*}
J_2(\alpha) &= \int_0^\infty v^2 e^{-\alpha v^2}\,dv = \dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}}, \\
J_4(\alpha) &= -\dfrac{dJ_2}{d\alpha} = \dfrac{3}{8}\sqrt{\dfrac{\pi}{\alpha^5}}.
\end{align*}

\textbf{Step 2: Verify normalization.}
Notice $4\pi\left(\dfrac{m}{2\pi k_B T}\right)^{3/2} = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2} = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}$, so:
$$\int_0^\infty f(v)\,dv = \dfrac{4\alpha^{3/2}}{\sqrt{\pi}}\cdot \dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}} = 1.$$

\textbf{Step 3: Compute $\langle v^2 \rangle$ and $v_{\mathrm{rms}}$.}
$$\langle v^2 \rangle = \dfrac{J_4(\alpha)}{J_2(\alpha)} = \dfrac{\dfrac{3}{8}\sqrt{\dfrac{\pi}{\alpha^5}}}{\dfrac{1}{4}\sqrt{\dfrac{\pi}{\alpha^3}}} = \dfrac{3}{2\alpha} = \dfrac{3 k_B T}{m}.$$
Hence $v_{\mathrm{rms}} = \sqrt{\dfrac{3 k_B T}{m}}$ and the mean translational kinetic energy is $\langle E_{\mathrm{kin}} \rangle = \dfrac{1}{2}m\langle v^2 \rangle = \dfrac{3}{2}k_B T$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-3-1',
            number: '4.3.1',
            title: 'Type I & Type II Convergence Classification',
            difficulty: 'Foundational',
            promptTex: String.raw`Determine whether each improper integral converges or diverges, and find its exact value if convergent:
(a) $\displaystyle\int_1^\infty x^{-3/2}\,dx$;
(b) $\displaystyle\int_0^4 (4 - x)^{-2/3}\,dx$;
(c) $\displaystyle\int_2^\infty \dfrac{dx}{x\ln x}$.`,
            hintTex: String.raw`In (b), take the limit at the upper endpoint $x \to 4^-$. In (c), substitute $u = \ln x$.`,
            solutionTex: String.raw`\textbf{Part (a):} Converges ($p = 3/2 > 1$):
$$\lim_{B \to \infty}\int_1^B x^{-3/2}\,dx = \lim_{B \to \infty}\Bigl[-2x^{-1/2}\Bigr]_1^B = 0 - (-2) = 2.$$

\textbf{Part (b):} Singularity at $x = 4$ ($p = 2/3 < 1$):
$$\lim_{t \to 4^-}\int_0^t (4 - x)^{-2/3}\,dx = \lim_{t \to 4^-}\Bigl[-3(4 - x)^{1/3}\Bigr]_0^t = 0 - (-3 \cdot 4^{1/3}) = 3\cdot 4^{1/3}.$$

\textbf{Part (c):} Set $u = \ln x$, $du = \dfrac{dx}{x}$:
$$\lim_{B \to \infty}\int_2^B \dfrac{dx}{x\ln x} = \lim_{B \to \infty}\Bigl[\ln(\ln B) - \ln(\ln 2)\Bigr] = +\infty \qquad (\text{diverges}).$$`,
          },
          {
            id: 'prob-4-3-2',
            number: '4.3.2',
            title: 'Quantum Harmonic Oscillator Ground-State Normalization & Variance',
            difficulty: 'Standard',
            promptTex: String.raw`The ground-state wavefunction of a 1D quantum harmonic oscillator is $\psi_0(x) = A e^{-\alpha x^2/2}$ ($\alpha = m\omega/\hbar > 0$). Find the normalization constant $A > 0$ from $\displaystyle\int_{-\infty}^\infty |\psi_0(x)|^2\,dx = 1$, and compute the position variance $\langle x^2 \rangle = \displaystyle\int_{-\infty}^\infty x^2|\psi_0(x)|^2\,dx$.`,
            hintTex: String.raw`Note that $|\psi_0(x)|^2 = A^2 e^{-\alpha x^2}$ has exponent $-\alpha x^2$ (not $-\alpha x^2/2$).`,
            solutionTex: String.raw`Integrating $|\psi_0(x)|^2 = A^2 e^{-\alpha x^2}$ over $(-\infty, \infty)$:
$$1 = A^2 \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = A^2 \sqrt{\dfrac{\pi}{\alpha}} \implies A = \left(\dfrac{\alpha}{\pi}\right)^{1/4}.$$
Using the Gaussian second-moment formula:
$$\langle x^2 \rangle = A^2 \int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\alpha}{\pi}}\cdot\dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}} = \dfrac{1}{2\alpha} = \dfrac{\hbar}{2m\omega}.$$`,
          },
          {
            id: 'prob-4-3-3',
            number: '4.3.3',
            title: String.raw`Numerical Gaussian Integral via Simpson's $\dfrac{1}{3}$ Rule`,
            difficulty: 'Standard',
            promptTex: String.raw`Use Simpson's $1/3$ rule with $N = 4$ subintervals ($h = 0.5$) to approximate the non-elementary error-function integral
$$I = \int_0^2 e^{-x^2}\,dx,$$
rounding intermediate evaluations to five decimal places (compare with the true value $\approx 0.88208$).`,
            hintTex: String.raw`Evaluate $f(x) = e^{-x^2}$ at $x \in \{0, 0.5, 1.0, 1.5, 2.0\}$ and apply weights $1, 4, 2, 4, 1$.`,
            solutionTex: String.raw`The node values are:
\begin{align*}
f(0) &= 1, & f(0.5) &= e^{-0.25} \approx 0.77880, & f(1) &= e^{-1} \approx 0.36788, \\
f(1.5) &= e^{-2.25} \approx 0.10540, & f(2) &= e^{-4} \approx 0.01832.
\end{align*}
Applying $S_4 = \dfrac{h}{3}[f_0 + 4f_1 + 2f_2 + 4f_3 + f_4]$ with $h = 0.5$:
\begin{align*}
S_4 &= \dfrac{0.5}{3}\Bigl[1 + 4(0.77880) + 2(0.36788) + 4(0.10540) + 0.01832\Bigr] \\
    &= \dfrac{1}{6}(5.29088) \approx 0.88181,
\end{align*}
within $2.7 \times 10^{-4}$ of the exact value using only $5$ function evaluations.`,
          },
          {
            id: 'prob-4-3-4',
            number: '4.3.4',
            title: String.raw`Divergence vs. Cauchy Principal Value on $(-\infty, +\infty)$`,
            difficulty: 'Derivation',
            promptTex: String.raw`Explain carefully why $\displaystyle\int_{-\infty}^\infty \dfrac{x}{1 + x^2}\,dx$ **diverges**, even though the symmetric limit $\lim_{B \to \infty}\displaystyle\int_{-B}^B \dfrac{x}{1 + x^2}\,dx$ equals $0$.`,
            solutionTex: String.raw`By definition, an improper integral over $(-\infty, \infty)$ converges if and only if **both** half-line integrals $\int_{-\infty}^0$ and $\int_0^\infty$ converge independently. Splitting at $0$:
$$\int_0^\infty \dfrac{x}{1+x^2}\,dx = \lim_{B \to \infty}\left[\dfrac{1}{2}\ln(1 + x^2)\right]_0^B = \lim_{B \to \infty}\dfrac{1}{2}\ln(1 + B^2) = +\infty,$$
and similarly $\int_{-\infty}^0 \dfrac{x}{1+x^2}\,dx = -\infty$. Because neither tail converges to a finite number, the integral **diverges** ($\infty - \infty$ is indeterminate). The symmetric limit $\lim_{B \to \infty}\int_{-B}^B f(x)\,dx = 0$ is only the **Cauchy Principal Value**, which relies on cancelling opposite infinite tails.`,
          },
        ],
        formulaSheet: [
          {
            name: String.raw`$p$-Integral Convergence Thresholds`,
            formulaTex: String.raw`\displaystyle \int_1^\infty x^{-p}\,dx < \infty \iff p > 1, \qquad \int_0^1 x^{-p}\,dx < \infty \iff p < 1`,
            conditionNote: String.raw`Borderline $p = 1$ ($1/x$) diverges logarithmically at both $0$ and $\infty$`,
          },
          {
            name: 'Gaussian Integrals & Even Moments',
            formulaTex: String.raw`\displaystyle \begin{aligned} \int_{-\infty}^\infty e^{-\alpha x^2}\,dx &= \sqrt{\dfrac{\pi}{\alpha}} \\ \int_{-\infty}^\infty x^2 e^{-\alpha x^2}\,dx &= \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha^3}} \end{aligned}`,
            conditionNote: String.raw`Valid for $\operatorname{Re}(\alpha) > 0$; half-line integrals $[0, \infty)$ carry an extra factor $1/2$`,
          },
          {
            name: 'Radial Exponential / Gamma Integral',
            formulaTex: String.raw`\displaystyle \int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}`,
            conditionNote: String.raw`Valid for integer $n \ge 0$ and $c > 0$; generalizes to $\Gamma(n+1)/c^{n+1}$`,
          },
          {
            name: String.raw`Trapezoidal & Simpson's $\dfrac{1}{3}$ Rules`,
            formulaTex: String.raw`\displaystyle S_N = \dfrac{h}{3}\bigl(f_0 + 4f_1 + 2f_2 + \dots + 4f_{N-1} + f_N\bigr)`,
            conditionNote: String.raw`Simpson requires even $N$, has $O(h^4)$ error, and integrates cubics exactly`,
          },
          {
            name: 'Curve Arc Length & Average Value',
            formulaTex: String.raw`\displaystyle s = \int_a^b \sqrt{1 + [f'(x)]^2}\,dx, \qquad \bar{f} = \dfrac{1}{b - a}\int_a^b f(x)\,dx`,
            conditionNote: String.raw`Requires $f'$ continuous on $[a, b]$ for smooth arc length`,
          },
        ],
        commonMistakes: [
          String.raw`Cancelling infinite tails via $\lim_{B \to \infty}\int_{-B}^B f(x)\,dx$ and declaring convergence when $\int_0^\infty f(x)\,dx$ and $\int_{-\infty}^0 f(x)\,dx$ diverge individually.`,
          String.raw`Evaluating an integral across an interior singularity (such as $\int_{-1}^1 x^{-2}\,dx = [-x^{-1}]_{-1}^1 = -2$) without noticing the positive integrand blows up at $x = 0$.`,
          String.raw`Reversing the $p$-integral rule: $\int_0^1 x^{-1/2}\,dx$ converges ($p = 1/2 < 1$), whereas $\int_1^\infty x^{-1/2}\,dx$ diverges.`,
          String.raw`Applying Simpson's $1/3$ rule with an odd number of subintervals $N$ or swapping the $4, 2, 4$ weight pattern.`,
        ],
      },
      {
        id: '4-4',
        chapterNumber: 4,
        sectionCode: '4.4',
        title: 'Polar Integration, Cylindrical Shells, and Coordinate Volume Elements',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['4-2', '4-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Polar, cylindrical, and spherical volume elements used in orbital densities and dipole symmetries.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Cylindrical & spherical integration for moments of inertia and equipartition phase spaces.',
          },
        ],
        learningObjectives: [
          String.raw`Compute area and arc length of parametric and polar curves via $A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta$ and $ds = \sqrt{r^2 + (dr/d\theta)^2}\,d\theta$.`,
          String.raw`Calculate volumes and surface areas of revolution using the disk/washer and cylindrical shell methods ($V = 2\pi\int_a^b x\,h(x)\,dx$).`,
          String.raw`Set up and evaluate integrals using polar ($dA = r\,dr\,d\theta$), cylindrical ($dV = r\,dr\,d\theta\,dz$), and spherical ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$) elements for physical masses and moments of inertia.`,
        ],
        overviewTex: String.raw`Physical systems rarely align with Cartesian boxes: diatomic rotors spin around cylindrical axes, atomic wavefunctions depend on spherical radius $r$, and spectroscopy phase plots live in polar angle $\theta$. Section 4.4 completes single-variable calculus by developing parametric and polar integration ($dA = \dfrac{1}{2}r^2\,d\theta$), disk and cylindrical-shell solids of revolution ($dV = 2\pi r h(r)\,dr$), and the coordinate area and volume elements (polar $r\,dr\,d\theta$, cylindrical $r\,dr\,d\theta\,dz$, and spherical $r^2\sin\theta\,dr\,d\theta\,d\phi$) that anchor Chapter 6 multiple integrals.`,
        lectureBlocks: [
          {
            id: '4-4-polar',
            heading: 'Parametric Calculus and Polar Integration ($dA = \\dfrac{1}{2}r^2\\,d\\theta$)',
            bodyTex: String.raw`For a smooth parametric curve $x = x(t)$, $y = y(t)$ ($t \in [t_1, t_2]$), the chain rule gives the tangent slope and parametric arc length:
$$\dfrac{dy}{dx} = \dfrac{dy/dt}{dx/dt} \quad \bigl(x'(t) \neq 0\bigr), \qquad s = \int_{t_1}^{t_2} \sqrt{\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2}\,dt.$$
Converting to **polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$) for a curve $r = r(\theta)$ traced over $[\theta_1, \theta_2]$, a thin circular sector of radius $r$ and central angle $d\theta$ has area $\dfrac{1}{2}r^2\,d\theta$ and arc length $ds = \sqrt{dr^2 + (r\,d\theta)^2}$:
$$A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} \bigl[r(\theta)\bigr]^2\,d\theta, \qquad s = \int_{\theta_1}^{\theta_2} \sqrt{\bigl[r(\theta)\bigr]^2 + \left(\dfrac{dr}{d\theta}\right)^2}\,d\theta.$$
Notice that when $r(\theta)$ sweeps between two bounding curves $r_{\mathrm{in}}(\theta) \le r \le r_{\mathrm{out}}(\theta)$, the net sector area is $A = \dfrac{1}{2}\displaystyle\int_{\theta_1}^{\theta_2}\bigl(r_{\mathrm{out}}(\theta)^2 - r_{\mathrm{in}}(\theta)^2\bigr)\,d\theta$.`,
          },
          {
            id: '4-4-shells',
            heading: 'Volumes of Revolution: Disks, Washers, and Cylindrical Shells',
            bodyTex: String.raw`When a plane region revolves around an axis, slicing along the coordinate axis gives two complementary single-variable integration formulas:
\begin{align*}
\text{Disk / Washer (perpendicular to axis } x\text{):} \qquad V &= \pi\int_a^b \Bigl(\bigl[R(x)\bigr]^2 - \bigl[r(x)\bigr]^2\Bigr)\,dx, \\
\text{Cylindrical Shells (parallel to axis } y\text{):} \qquad V &= 2\pi\int_a^b r\,h(r)\,dr \qquad (0 \le a \le r \le b), \\
\text{Surface Area of Revolution (about } x\text{-axis):} \qquad S &= 2\pi\int_a^b y(x)\sqrt{1 + \bigl[y'(x)\bigr]^2}\,dx.
\end{align*}
Each cylindrical shell at radius $r$ has circumference $2\pi r$, height $h(r)$, and radial wall thickness $dr$, yielding $dV = 2\pi r\,h(r)\,dr$. Choosing cylindrical shells over washers avoids inverting complicated height functions $z = h(r)$ into $r = h^{-1}(z)$.`,
          },
          {
            id: '4-4-elements',
            heading: 'Polar, Cylindrical, and Spherical Coordinate Integration Elements',
            bodyTex: String.raw`Cylindrical shells bridge directly to two- and three-dimensional integration in curvilinear coordinates (expanded fully in Chapter 6):
\begin{align*}
\text{Polar Area Element:} \qquad dA &= r\,dr\,d\theta, \\
\text{Cylindrical Volume Element:} \qquad dV &= r\,dr\,d\theta\,dz \qquad (x = r\cos\theta,\; y = r\sin\theta,\; z = z), \\
\text{Spherical Volume Element:} \qquad dV &= r^2\sin\theta\,dr\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi).
\end{align*}
Because an axial solid has radial height $0 \le z \le h(r)$ and full azimuth $0 \le \theta < 2\pi$, integrating $dV = r\,dr\,d\theta\,dz$ over $\theta$ and $z$ immediately recovers the cylindrical shell element $2\pi r\,h(r)\,dr$. In rotational mechanics and molecular spectroscopy, integrating $r^2\,dm = \rho\,r^2\,dV$ in cylindrical coordinates gives axial moments of inertia $I_z = \int r^2\rho\,dV$, while spherical integration over $\theta$ and $\phi$ produces the $4\pi r^2\,dr$ radial shell element used in hydrogenic orbitals.`,
          },
        ],
        visualId: 'calculus-polar-cylindrical',
        workedExamples: [
          {
            id: 'ex-4-4-1',
            number: 'Example 4.4.1',
            title: String.raw`Cardioid Polar Area and Full Perimeter Arc Length`,
            promptTex: String.raw`Consider the cardioid $r(\theta) = a(1 + \cos\theta)$ for $0 \le \theta \le 2\pi$ ($a > 0$). Compute both:
(a) the enclosed polar area $A = \dfrac{1}{2}\displaystyle\int_0^{2\pi} r(\theta)^2\,d\theta$;
(b) the total perimeter arc length $s$.`,
            stepsNote: String.raw`Use $\cos^2\theta = \dfrac{1}{2}(1 + \cos 2\theta)$ for the area, and $1 + \cos\theta = 2\cos^2(\theta/2)$ for the arc length radical.`,
            solutionTex: String.raw`\textbf{Part (a): Enclosed polar area.}
Expand $r(\theta)^2 = a^2(1 + 2\cos\theta + \cos^2\theta)$ and integrate over $[0, 2\pi]$:
\begin{align*}
A &= \dfrac{a^2}{2}\int_0^{2\pi} \left(1 + 2\cos\theta + \dfrac{1 + \cos 2\theta}{2}\right)d\theta \\
  &= \dfrac{a^2}{2}\left[\dfrac{3}{2}\theta + 2\sin\theta + \dfrac{1}{4}\sin 2\theta\right]_0^{2\pi} = \dfrac{a^2}{2}(3\pi) = \dfrac{3}{2}\pi a^2.
\end{align*}

\textbf{Part (b): Total arc length.}
With $r'(\theta) = -a\sin\theta$, the polar integrand simplifies via $\cos^2\theta + \sin^2\theta = 1$:
$$r^2 + (r')^2 = a^2(1 + 2\cos\theta + \cos^2\theta + \sin^2\theta) = 2a^2(1 + \cos\theta) = 4a^2\cos^2\!\left(\dfrac{\theta}{2}\right).$$
By symmetry across the polar axis and because $\cos(\theta/2) \ge 0$ on $[0, \pi]$:
$$s = 2\int_0^\pi 2a\cos\!\left(\dfrac{\theta}{2}\right)d\theta = 4a\Bigl[2\sin\!\left(\dfrac{\theta}{2}\right)\Bigr]_0^\pi = 8a.$$`,
          },
          {
            id: 'ex-4-4-2',
            number: 'Example 4.4.2',
            title: String.raw`Cylindrical Integration for Volume and Axial Moment of Inertia`,
            promptTex: String.raw`A solid right circular cylinder of radius $R$, height $H$, and uniform mass density $\rho$ (total mass $M = \rho\pi R^2 H$) lies along the $z$-axis ($0 \le z \le H$). Using cylindrical coordinates $dV = r\,dr\,d\theta\,dz$, compute its volume $V$ and its moment of inertia $I_z = \displaystyle\int r^2\rho\,dV$ about the symmetry axis.`,
            solutionTex: String.raw`\textbf{Step 1: Volume via cylindrical coordinates.}
Because the bounds $0 \le r \le R$, $0 \le \theta \le 2\pi$, and $0 \le z \le H$ are independent, the triple integral factors cleanly:
$$V = \int_0^{2\pi} d\theta \int_0^H dz \int_0^R r\,dr = (2\pi)(H)\left[\dfrac{r^2}{2}\right]_0^R = \pi R^2 H.$$

\textbf{Step 2: Axial moment of inertia $I_z$.}
Notice the distance squared from the $z$-axis is $x^2 + y^2 = r^2$, so multiplying $dV = r\,dr\,d\theta\,dz$ by $\rho r^2$ gives:
\begin{align*}
I_z &= \rho \int_0^{2\pi} d\theta \int_0^H dz \int_0^R r^3\,dr \\
    &= 2\pi H \rho \left[\dfrac{r^4}{4}\right]_0^R = \dfrac{1}{2}(\rho\pi R^2 H)R^2 = \dfrac{1}{2}M R^2.
\end{align*}`,
          },
          {
            id: 'ex-4-4-3',
            number: 'Example 4.4.3',
            title: String.raw`Paraboloid Volume via Cylindrical Shells vs. Cylindrical Coordinates`,
            promptTex: String.raw`Find the volume of the solid dome bounded below by $z = 0$ and above by the paraboloid $z = H\!\left(1 - \dfrac{r^2}{R^2}\right)$ ($0 \le r \le R$, $H > 0$), first by the single-variable cylindrical shell method and then directly in cylindrical coordinates.`,
            solutionTex: String.raw`\textbf{Method 1: Single-variable cylindrical shells.}
Each thin shell at radius $r$ has circumference $2\pi r$, height $h(r) = H(1 - r^2/R^2)$, and thickness $dr$:
$$V = 2\pi\int_0^R r\cdot H\!\left(1 - \dfrac{r^2}{R^2}\right)dr = 2\pi H\left[\dfrac{r^2}{2} - \dfrac{r^4}{4R^2}\right]_0^R = 2\pi H\left(\dfrac{R^2}{4}\right) = \dfrac{1}{2}\pi R^2 H.$$

\textbf{Method 2: Iterated cylindrical volume integral.}
Integrating $dV = r\,dz\,dr\,d\theta$ from $z = 0$ up to $z = H(1 - r^2/R^2)$ reproduces the shell integrand automatically:
$$V = \int_0^{2\pi}d\theta \int_0^R r\left(\int_0^{H(1 - r^2/R^2)} dz\right)dr = 2\pi\int_0^R r H\!\left(1 - \dfrac{r^2}{R^2}\right)dr = \dfrac{1}{2}\pi R^2 H,$$
exactly half the volume $\pi R^2 H$ of the circumscribing cylinder.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-4-4-1',
            number: '4.4.1',
            title: String.raw`Area of a Four-Leaf Polar Rose`,
            difficulty: 'Foundational',
            promptTex: String.raw`Consider the four-leaf polar rose $r(\theta) = a\cos(2\theta)$ ($a > 0$). Find the area enclosed by a single petal ($\theta \in [-\pi/4, \pi/4]$) and deduce the total area enclosed by all four petals.`,
            hintTex: String.raw`Use symmetry on $[0, \pi/4]$ and the half-angle identity $\cos^2(2\theta) = \dfrac{1}{2}(1 + \cos 4\theta)$.`,
            solutionTex: String.raw`One full petal is traced as $\theta$ runs from $-\pi/4$ (where $r = 0$) to $+\pi/4$. By even symmetry:
\begin{align*}
A_{\mathrm{petal}} &= \dfrac{1}{2}\int_{-\pi/4}^{\pi/4} a^2\cos^2(2\theta)\,d\theta = a^2\int_0^{\pi/4}\dfrac{1 + \cos(4\theta)}{2}\,d\theta \\
                   &= \dfrac{a^2}{2}\left[\theta + \dfrac{\sin(4\theta)}{4}\right]_0^{\pi/4} = \dfrac{a^2}{2}\left(\dfrac{\pi}{4} + 0\right) = \dfrac{\pi a^2}{8}.
\end{align*}
Multiplying by the $4$ symmetric petals gives total area $A_{\mathrm{total}} = 4\cdot\dfrac{\pi a^2}{8} = \dfrac{\pi a^2}{2}$ (half the circumscribing disk $\pi a^2$).`,
          },
          {
            id: 'prob-4-4-2',
            number: '4.4.2',
            title: String.raw`Parametric Cycloid Slope and Arch Arc Length`,
            difficulty: 'Standard',
            promptTex: String.raw`A cycloid traced by a rolling circle of radius $a > 0$ has parameterization $x(t) = a(t - \sin t)$, $y(t) = a(1 - \cos t)$ for $0 \le t \le 2\pi$. Compute the tangent slope $\dfrac{dy}{dx}$ at $t = \dfrac{\pi}{2}$ and the total arc length $s$ of one full arch.`,
            hintTex: String.raw`Use $1 - \cos t = 2\sin^2(t/2)$ inside the arc-length square root.`,
            solutionTex: String.raw`Differentiating $x(t)$ and $y(t)$ gives $x'(t) = a(1 - \cos t)$ and $y'(t) = a\sin t$. At $t = \dfrac{\pi}{2}$:
$$\left.\dfrac{dy}{dx}\right|_{t = \pi/2} = \dfrac{a\sin(\pi/2)}{a(1 - \cos(\pi/2))} = \dfrac{1}{1 - 0} = 1.$$
For the arc length, compute the speed squared:
$$\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2 = a^2\bigl(1 - 2\cos t + \cos^2 t + \sin^2 t\bigr) = 2a^2(1 - \cos t) = 4a^2\sin^2\!\left(\dfrac{t}{2}\right).$$
Because $\sin(t/2) \ge 0$ for $t \in [0, 2\pi]$:
$$s = \int_0^{2\pi} 2a\sin\!\left(\dfrac{t}{2}\right)dt = 2a\Bigl[-2\cos\!\left(\dfrac{t}{2}\right)\Bigr]_0^{2\pi} = 4a\bigl(1 - (-1)\bigr) = 8a.$$`,
          },
          {
            id: 'prob-4-4-3',
            number: '4.4.3',
            title: String.raw`Hollow Cylindrical Rotor Volume and Moment of Inertia`,
            difficulty: 'Standard',
            promptTex: String.raw`A uniform annular cylinder (hollow rotor) of mass $M$ and uniform density $\rho$ spans inner radius $R_1$, outer radius $R_2$ ($0 < R_1 < R_2$), and height $H$. Using cylindrical integration $dV = r\,dr\,d\theta\,dz$, compute its volume $V$ and prove that $I_z = \dfrac{1}{2}M(R_1^2 + R_2^2)$.`,
            hintTex: String.raw`Factor $R_2^4 - R_1^4 = (R_2^2 - R_1^2)(R_2^2 + R_1^2)$ and substitute $M = \rho V$.`,
            solutionTex: String.raw`Integrating $dV = r\,dr\,d\theta\,dz$ over $r \in [R_1, R_2]$, $\theta \in [0, 2\pi]$, $z \in [0, H]$:
$$V = \int_0^{2\pi} d\theta \int_0^H dz \int_{R_1}^{R_2} r\,dr = 2\pi H\left[\dfrac{r^2}{2}\right]_{R_1}^{R_2} = \pi H\bigl(R_2^2 - R_1^2\bigr).$$
Next integrate $I_z = \displaystyle\int r^2\rho\,dV$:
\begin{align*}
I_z &= \rho\int_0^{2\pi} d\theta \int_0^H dz \int_{R_1}^{R_2} r^3\,dr = 2\pi H\rho\left[\dfrac{r^4}{4}\right]_{R_1}^{R_2} \\
    &= \dfrac{1}{2}\rho\pi H\bigl(R_2^2 - R_1^2\bigr)\bigl(R_2^2 + R_1^2\bigr) = \dfrac{1}{2}M\bigl(R_1^2 + R_2^2\bigr).
\end{align*}
Setting $R_1 \to 0$ recovers the solid cylinder $\dfrac{1}{2}MR_2^2$, while $R_1 \to R_2$ recovers the thin hoop $MR_2^2$.`,
          },
          {
            id: 'prob-4-4-4',
            number: '4.4.4',
            title: String.raw`Polar Disk Gaussian Integral & Spherical Volume Recovery`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Using polar coordinates $dA = r\,dr\,d\theta$, evaluate $\displaystyle\iint_{x^2+y^2 \le R^2} e^{-\alpha(x^2+y^2)}\,dx\,dy$ ($\alpha > 0$) on a finite disk of radius $R$ and take the limit $R \to \infty$.
(b) Using the spherical volume element $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, integrate over $0 \le r \le R$, $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$ to recover $V_{\mathrm{sphere}} = \dfrac{4}{3}\pi R^3$.`,
            solutionTex: String.raw`\textbf{Part (a): Polar Gaussian disk integral.}
With $x^2 + y^2 = r^2$ and $dx\,dy = r\,dr\,d\theta$:
$$\int_0^{2\pi} d\theta \int_0^R e^{-\alpha r^2} r\,dr = 2\pi\left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^R = \dfrac{\pi}{\alpha}\bigl(1 - e^{-\alpha R^2}\bigr) \xrightarrow{R \to \infty} \dfrac{\pi}{\alpha}.$$

\textbf{Part (b): Spherical volume element check.}
Integrating $1$ over all $r, \theta, \phi$ separates into three 1D integrals:
$$V_{\mathrm{sphere}} = \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \sin\theta\,d\theta\right)\left(\int_0^R r^2\,dr\right) = (2\pi)\Bigl[-\cos\theta\Bigr]_0^\pi\left(\dfrac{R^3}{3}\right) = (2\pi)(2)\left(\dfrac{R^3}{3}\right) = \dfrac{4}{3}\pi R^3.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Polar Area & Arc Length',
            formulaTex: String.raw`\displaystyle A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta, \qquad s = \int_{\theta_1}^{\theta_2} \sqrt{r^2 + \left(\dfrac{dr}{d\theta}\right)^2}\,d\theta`,
            conditionNote: String.raw`Requires non-overlapping sweep $\theta_1 \le \theta \le \theta_2$; check $r(\theta) = 0$ petals separately`,
          },
          {
            name: 'Parametric Slope & Arc Length',
            formulaTex: String.raw`\displaystyle \dfrac{dy}{dx} = \dfrac{y'(t)}{x'(t)}, \qquad s = \int_{t_1}^{t_2} \sqrt{\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2}\,dt`,
            conditionNote: String.raw`Valid along smooth regular curves with $x'(t) \neq 0$ for slope`,
          },
          {
            name: 'Cylindrical Shell & Disk/Washer Volumes',
            formulaTex: String.raw`\displaystyle V_{\mathrm{shell}} = 2\pi\int_a^b r\,h(r)\,dr, \qquad V_{\mathrm{washer}} = \pi\int_a^b \bigl(R^2 - r^2\bigr)\,dx`,
            conditionNote: String.raw`Shell integrates parallel to the axis of symmetry ($0 \le a \le r \le b$); washer integrates perpendicular`,
          },
          {
            name: 'Polar & Cylindrical Coordinate Elements',
            formulaTex: String.raw`\displaystyle dA = r\,dr\,d\theta, \qquad dV_{\mathrm{cyl}} = r\,dr\,d\theta\,dz`,
            conditionNote: String.raw`Factor $r$ is the Jacobian $|\partial(x,y)/\partial(r,\theta)|$ accounting for widening arcs`,
          },
          {
            name: 'Spherical Coordinate Volume Element',
            formulaTex: String.raw`\displaystyle dV_{\mathrm{sph}} = r^2\sin\theta\,dr\,d\theta\,d\phi`,
            conditionNote: String.raw`Polar angle $\theta \in [0, \pi]$, azimuth $\phi \in [0, 2\pi)$; angular integral gives $4\pi$`,
          },
        ],
        commonMistakes: [
          String.raw`Integrating $\int_{\theta_1}^{\theta_2} r(\theta)\,d\theta$ or dropping the factor $\dfrac{1}{2}$ in the polar sector area formula $A = \dfrac{1}{2}\int r^2\,d\theta$.`,
          String.raw`Integrating over $0 \le \theta \le 2\pi$ blindly when a polar curve such as $r = 2\sin\theta$ or $r = \cos(3\theta)$ traces the entire curve twice on $[0, 2\pi]$.`,
          String.raw`Forgetting the Jacobian radius factor $r$ in $dA = r\,dr\,d\theta$ and $dV = r\,dr\,d\theta\,dz$ (or $r^2\sin\theta$ in spherical coordinates).`,
          String.raw`Confusing shell radius $r$ with shell height $h(r)$, or using $2\pi\int r h\,dr$ with washers' $\pi\int R^2\,dx$ limits simultaneously.`,
        ],
      },
    ],
  };

export default chapter;
