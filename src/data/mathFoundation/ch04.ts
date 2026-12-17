import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
  number: 4,
  title: 'Basic Calculus',
  subtitle:
    'Rigorous limits, differentiation rules and extrema, Fundamental Theorem integration, improper Gaussian integrals, polar/coordinate volume elements, and Mean Value Theorems with convexity.',
  sections: [
    {
      id: '4-1',
      chapterNumber: 4,
      sectionCode: '4.1',
      title: 'Limits, Continuity, Differentiation Rules, and Extrema',
      status: 'published',
      estimatedMinutes: 45,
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
          context: 'Lennard-Jones and Morse equilibrium bond distances, force constants, and inflection points.',
        },
      ],
      learningObjectives: [
        String.raw`Apply the rigorous $\varepsilon$-$\delta$ limit definition, the Squeeze Theorem, the Intermediate Value Theorem, and the Extreme Value Theorem.`,
        String.raw`Evaluate all seven indeterminate forms ($\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $0\cdot\infty$, $\infty - \infty$, $0^0$, $1^\infty$, $\infty^0$) using L'Hôpital's rule and Taylor expansions from § 1.4.`,
        String.raw`Derive and apply the difference quotient, product, quotient, chain, inverse, implicit, logarithmic, and general Leibniz differentiation rules.`,
        String.raw`Classify critical points ($f'(c) = 0$ or undefined) and inflection points ($f''(c) = 0$) via Fermat's theorem, the second-derivative test, and higher-order derivative tests on chemical potential surfaces.`,
      ],
      overviewTex: String.raw`Differential calculus quantifies how an observable $f(x)$ responds to an infinitesimal shift in a control coordinate: reaction concentration evolving in time $\dfrac{d[\mathrm{A}]}{dt}$, interatomic potential energy $V(r)$ varying with internuclear separation, or chemical potential shifting with pressure. The local slope $f'(x)$ governs instantaneous rates and stationary equilibria, while the second derivative $f''(x)$ governs harmonic restoring force constants, stability, and inflection instabilities.

Starting from the formal $\varepsilon$-$\delta$ foundation of limits and continuity, this section develops the complete toolkit of exact differentiation rules, higher-order Leibniz expansions, coupled rates, and extremum classification on physical energy landscapes.`,
      lectureBlocks: [
        {
          id: '4-1-epsilon-delta',
          heading: 'Rigorous Limits, Continuity, Squeeze Theorem, IVT, and EVT',
          bodyTex: String.raw`A limit captures the local target value of $f(x)$ near $a$ independently of whether $f(a)$ is defined.

\begin{definition}[$\varepsilon$-$\delta$ Definition of a Limit and Continuity]
Let $f$ be defined on a punctured neighborhood of $a$. We write $\lim_{x \to a} f(x) = L$ if for every $\varepsilon > 0$ there exists $\delta > 0$ such that
$$0 < |x - a| < \delta \implies |f(x) - L| < \varepsilon.$$
The function $f$ is **continuous at $a$** if $f(a)$ is defined, $\lim_{x \to a} f(x)$ exists, and $\lim_{x \to a} f(x) = f(a)$. Equivalently, both one-sided limits satisfy $\lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = f(a)$.
\end{definition}

Three foundational theorems link local limits to global behavior:
\begin{theorem}[Squeeze, Intermediate Value, and Extreme Value Theorems]
1. **Squeeze Theorem:** If $g(x) \le f(x) \le h(x)$ on a punctured neighborhood of $a$ and $\lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L$, then $\lim_{x \to a} f(x) = L$.
2. **Intermediate Value Theorem (IVT):** If $f$ is continuous on $[a, b]$ and $y_0$ lies strictly between $f(a)$ and $f(b)$, then there exists $c \in (a, b)$ with $f(c) = y_0$. In particular, $f(a)f(b) < 0$ guarantees at least one root in $(a, b)$.
3. **Extreme Value Theorem (EVT):** If $f$ is continuous on a closed bounded interval $[a, b]$, then $f$ attains both a global maximum and a global minimum on $[a, b]$.
\end{theorem}

For example, comparing triangle and circular sector areas for $0 < \theta < \dfrac{\pi}{2}$ gives $\sin\theta < \theta < \tan\theta$, or $\cos\theta < \dfrac{\sin\theta}{\theta} < 1$ (which also holds for $-\dfrac{\pi}{2} < \theta < 0$ by evenness). Since $\lim_{\theta \to 0} \cos\theta = 1$, the Squeeze Theorem proves
$$\lim_{\theta \to 0} \dfrac{\sin\theta}{\theta} = 1, \qquad \lim_{\theta \to 0} \dfrac{1 - \cos\theta}{\theta^2} = \lim_{\theta \to 0} \dfrac{2\sin^2(\theta/2)}{\theta^2} = \dfrac{1}{2}.$$`,
        },
        {
          id: '4-1-lhopital-forms',
          heading: "L'Hôpital's Rule, Seven Indeterminate Forms, and Taylor Cross-Check",
          bodyTex: String.raw`Direct substitution can produce seven indeterminate expressions: $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $0 \cdot \infty$, $\infty - \infty$, $0^0$, $1^\infty$, and $\infty^0$. Note that forms such as $\dfrac{1}{0}$, $0^\infty = 0$, or $\infty + \infty = \infty$ are **not** indeterminate.

\begin{theorem}[L'Hôpital's Rule]
Suppose $f$ and $g$ are differentiable on a punctured neighborhood of $a$ (with $g'(x) \neq 0$ there), and $\lim_{x \to a} \dfrac{f(x)}{g(x)}$ gives the form $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$. If $\lim_{x \to a} \dfrac{f'(x)}{g'(x)} = L$ (finite or $\pm\infty$), then
$$\lim_{x \to a} \dfrac{f(x)}{g(x)} = \lim_{x \to a} \dfrac{f'(x)}{g'(x)} = L.$$
The same rule holds for one-sided limits $x \to a^{\pm}$ and limits at infinity $x \to \pm\infty$.
\end{theorem}

The remaining five indeterminate forms reduce systematically to $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$:
1. **Product $0 \cdot \infty$:** Rewrite $f \cdot g$ as $\dfrac{f}{1/g}$ or $\dfrac{g}{1/f}$, choosing the denominator whose derivative simplifies rather than complicates the quotient.
2. **Difference $\infty - \infty$:** Combine over a common denominator, factor out the dominant term, or rationalize radicals.
3. **Exponential $0^0$, $1^\infty$, $\infty^0$:** For $y(x) = u(x)^{v(x)}$ with $u(x) > 0$, evaluate $L = \lim_{x \to a} \ln y(x) = \lim_{x \to a} v(x)\ln u(x)$ (a $0 \cdot \infty$ form), then conclude $\lim_{x \to a} y(x) = e^L$.

Always verify hypotheses before differentiating: L'Hôpital's rule cannot be applied when direct substitution is not $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$. For high-order cancellations near $a = 0$, substituting the Maclaurin expansions from § 1.4 often resolves the limit in one algebraic step and serves as a built-in sanity check on repeated differentiation.`,
        },
        {
          id: '4-1-diff-rules',
          heading: 'Difference Quotient, Exact Differentiation, Implicit & Logarithmic Rules',
          bodyTex: String.raw`The derivative $f'(x) = \dfrac{df}{dx}$ measures the instantaneous rate of change of $f$ at $x$:
$$f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}.$$
Whenever $f'(a)$ exists, $|f(x) - f(a)| = \left|\dfrac{f(x)-f(a)}{x-a}\right||x - a| \to |f'(a)|\cdot 0 = 0$, proving that **differentiability implies continuity** (though continuity does not imply differentiability, as shown by the corner of $f(x) = |x|$ at $x = 0$).

Adding and subtracting $u(x+h)v(x)$ in the numerator of $\dfrac{u(x+h)v(x+h) - u(x)v(x)}{h}$ proves the Product Rule, and similar limit arguments yield the complete algebraic differentiation toolkit:
\begin{align*}
\text{Product Rule:} \qquad (uv)' &= u'v + uv', \\
\text{Quotient Rule:} \qquad \left(\dfrac{u}{v}\right)' &= \dfrac{u'v - uv'}{v^2} \qquad (v \neq 0), \\
\text{Chain Rule:} \qquad \dfrac{d}{dx} f\bigl(g(x)\bigr) &= f'\bigl(g(x)\bigr)\,g'(x), \\
\text{Inverse Function Rule:} \qquad \bigl(f^{-1}\bigr)'(x) &= \dfrac{1}{f'\bigl(f^{-1}(x)\bigr)} \qquad \bigl(f'\bigl(f^{-1}(x)\bigr) \neq 0\bigr).
\end{align*}

Two structural techniques handle non-explicit formulas cleanly:
- **Implicit Differentiation:** Along an equation of state or curve $F(x, y) = c$ defining $y = y(x)$ locally, differentiate both sides with respect to $x$ via the Chain Rule and solve for $\dfrac{dy}{dx}$:
$$F_x + F_y\dfrac{dy}{dx} = 0 \implies \dfrac{dy}{dx} = -\dfrac{F_x}{F_y} \qquad (F_y \neq 0).$$
- **Logarithmic Differentiation:** For products of many factors or variable-exponent functions $y = u(x)^{v(x)}$ ($u(x) > 0$), take natural logarithms first to convert exponents and products into sums:
$$\ln y = v(x)\ln u(x) \implies \dfrac{y'}{y} = v'(x)\ln u(x) + v(x)\dfrac{u'(x)}{u(x)}.$$
(Never treat $x^{g(x)}$ as a simple power rule $g(x)x^{g(x)-1}$ or as a constant-base exponential $x^{g(x)}\ln x$; both terms in the product rule for $\ln y$ appear simultaneously.)`,
        },
        {
          id: '4-1-higher-leibniz',
          heading: 'Higher-Order Derivatives, General Leibniz Rule, and Kinetic Extrema',
          bodyTex: String.raw`Iterating differentiation yields higher-order derivatives $f''(x) = \dfrac{d^2 f}{dx^2}$, $f'''(x)$, and generally $f^{(n)}(x) = \dfrac{d^n f}{dx^n}$. For products of two $n$-times differentiable functions $u$ and $v$, repeated application of the product rule obeys the exact binomial pattern of Pascal's triangle.

\begin{proposition}[General Leibniz Product Rule]
If $u$ and $v$ are $n$-times differentiable, then the $n$-th derivative of their product is
$$(uv)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(k)} v^{(n-k)}, \qquad \binom{n}{k} = \dfrac{n!}{k!(n-k)!}.$$
\end{proposition}

\begin{proof}
The base case $n = 1$ is $(uv)' = u^{(0)}v^{(1)} + u^{(1)}v^{(0)}$. Assuming the formula for $n$, differentiating once more yields
$$(uv)^{(n+1)} = \sum_{k=0}^{n} \binom{n}{k}\bigl(u^{(k+1)}v^{(n-k)} + u^{(k)}v^{(n+1-k)}\bigr) = \sum_{k=0}^{n+1}\left[\binom{n}{k-1} + \binom{n}{k}\right]u^{(k)}v^{(n+1-k)},$$
and Pascal's identity $\binom{n}{k-1} + \binom{n}{k} = \binom{n+1}{k}$ completes the induction.
\end{proof}

When differentiating $x^2 e^{ax}$, $u(x) = x^2$ vanishes for $k \ge 3$, leaving only three terms:
$$\bigl(x^2 e^{ax}\bigr)^{(n)} = x^2 a^n e^{ax} + 2nx a^{n-1} e^{ax} + n(n-1)a^{n-2}e^{ax}.$$

In chemical kinetics, a consecutive first-order mechanism $\mathrm{A} \xrightarrow{k_1} \mathrm{B} \xrightarrow{k_2} \mathrm{C}$ ($k_1 \neq k_2$, $[\mathrm{B}](0) = 0$) produces the transient intermediate profile
$$[\mathrm{B}](t) = \dfrac{k_1 [\mathrm{A}]_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr).$$
Setting $\dfrac{d[\mathrm{B}]}{dt} = 0$ gives $k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$, locating the peak time $t_{\max} = \dfrac{\ln(k_2/k_1)}{k_2 - k_1}$ and peak concentration $[\mathrm{B}]_{\max} = [\mathrm{A}]_0\left(\dfrac{k_1}{k_2}\right)^{k_2/(k_2 - k_1)}$. At $t_{\max}$, $\dfrac{d^2[\mathrm{B}]}{dt^2} = -k_1 k_2 [\mathrm{B}](t_{\max}) < 0$, confirming a strict maximum.`,
        },
        {
          id: '4-1-extrema',
          heading: 'Fermat’s Theorem, Curvature Tests, Inflection Points, and Potential Surfaces',
          bodyTex: String.raw`Optimization on a potential energy curve $V(x)$ or thermodynamic function relies on identifying where the tangent becomes horizontal or non-differentiable.

\begin{theorem}[Fermat's Interior Extremum Theorem]
If $f$ attains a local maximum or local minimum at an interior point $c \in (a, b)$ and $f$ is differentiable at $c$, then $f'(c) = 0$.
\end{theorem}

\begin{proof}
Suppose $c$ is a local maximum, so $f(c + h) - f(c) \le 0$ for sufficiently small $|h|$. For $h > 0$, $\dfrac{f(c+h)-f(c)}{h} \le 0$, giving $f'(c) \le 0$; for $h < 0$, $\dfrac{f(c+h)-f(c)}{h} \ge 0$, giving $f'(c) \ge 0$. Hence $f'(c) = 0$.
\end{proof}

A **critical point** of $f$ is an interior point $c$ where $f'(c) = 0$ (a stationary point) or $f'(c)$ does not exist. Stationary points are classified systematically:
- **First Derivative Test:** If $f'$ changes sign from $+$ to $-$ at $c$, then $c$ is a local maximum; if $f'$ changes from $-$ to $+$, then $c$ is a local minimum; if $f'$ does not change sign, $c$ is neither.
- **Second Derivative Test:** At a stationary point $f'(c) = 0$, $f''(c) > 0$ implies local minimum (concave up, harmonic restoring force $k = V''(r_{\mathrm{eq}}) > 0$), while $f''(c) < 0$ implies local maximum (concave down, transition-state barrier).
- **Higher-Order Derivative Test:** If $f'(c) = f''(c) = \dots = f^{(m-1)}(c) = 0$ and the first nonzero derivative at $c$ is $f^{(m)}(c) \neq 0$ (for continuous $f^{(m)}$), Taylor's theorem gives $f(c+h) - f(c) \approx \dfrac{f^{(m)}(c)}{m!}h^m$. Thus:
  - If $m$ is **even**, $c$ is a local minimum for $f^{(m)}(c) > 0$ and a local maximum for $f^{(m)}(c) < 0$.
  - If $m$ is **odd**, $f(c+h) - f(c)$ changes sign with $h$, so $c$ is a horizontal **inflection point** (such as $f(x) = x^3$ at $x = 0$).

An **inflection point** is a point where $f$ is continuous and its concavity changes sign (from concave up to concave down, or vice versa). Setting $f''(c) = 0$ only produces *candidates*; one must verify that $f''$ actually changes sign across $c$ (note that $f(x) = x^4$ satisfies $f''(0) = 0$ yet has a minimum, not an inflection point). On a diatomic potential $V(r)$, the inflection point $V''(r_{\mathrm{inf}}) = 0$ locates the maximum attractive restoring force $|F| = |V'(r)|$ where the bond becomes mechanically unstable against stretching.`,
        },
      ],
      visualId: 'calculus-tangent-extrema',
      workedExamples: [
        {
          id: 'ex-4-1-1',
          number: 'Example 4.1.1',
          title: String.raw`Higher-Order Indeterminate Limits via L'Hôpital and Taylor Cross-Check`,
          promptTex: String.raw`Evaluate the indeterminate limits (a) $\displaystyle \lim_{x \to 0} \dfrac{e^x - 1 - x - \dfrac{1}{2}x^2}{x - \sin x}$ and (b) $\displaystyle \lim_{x \to 0} \dfrac{\tan x - \sin x}{x^3}$, verifying each result with Maclaurin series from § 1.4.`,
          stepsNote: String.raw`Stop differentiating the instant direct substitution is no longer $\dfrac{0}{0}$; Taylor series verify the leading power in one line.`,
          solutionTex: String.raw`\textbf{Part (a): L'Hôpital's rule compared with Maclaurin series.}
Direct substitution gives $\dfrac{0}{0}$. Because both numerator and denominator remain smooth near $x = 0$, apply L'Hôpital's rule three times until the denominator becomes nonzero:
\begin{align*}
\lim_{x \to 0} \dfrac{e^x - 1 - x - \dfrac{1}{2}x^2}{x - \sin x}
&\stackrel{\text{L'H}}{=} \lim_{x \to 0} \dfrac{e^x - 1 - x}{1 - \cos x} \qquad \left(\dfrac{0}{0}\right) \\
&\stackrel{\text{L'H}}{=} \lim_{x \to 0} \dfrac{e^x - 1}{\sin x} \qquad \left(\dfrac{0}{0}\right) \\
&\stackrel{\text{L'H}}{=} \lim_{x \to 0} \dfrac{e^x}{\cos x} = \dfrac{1}{1} = 1.
\end{align*}
\textit{Taylor check:} Using $e^x = 1 + x + \dfrac{x^2}{2} + \dfrac{x^3}{6} + \mathcal{O}(x^4)$ and $\sin x = x - \dfrac{x^3}{6} + \mathcal{O}(x^5)$:
$$\dfrac{e^x - 1 - x - \dfrac{1}{2}x^2}{x - \sin x} = \dfrac{\dfrac{1}{6}x^3 + \mathcal{O}(x^4)}{\dfrac{1}{6}x^3 + \mathcal{O}(x^5)} = \dfrac{\dfrac{1}{6} + \mathcal{O}(x)}{\dfrac{1}{6} + \mathcal{O}(x^2)} \xrightarrow{x \to 0} 1.$$

\textbf{Part (b): Factoring before L'Hôpital vs. Taylor expansion.}
Factor $\tan x - \sin x = \tan x(1 - \cos x)$ or expand directly:
$$\tan x = x + \dfrac{x^3}{3} + \mathcal{O}(x^5), \qquad \sin x = x - \dfrac{x^3}{6} + \mathcal{O}(x^5).$$
Subtracting gives $\tan x - \sin x = \left(\dfrac{1}{3} + \dfrac{1}{6}\right)x^3 + \mathcal{O}(x^5) = \dfrac{1}{2}x^3 + \mathcal{O}(x^5)$, so
$$\lim_{x \to 0} \dfrac{\tan x - \sin x}{x^3} = \lim_{x \to 0} \left(\dfrac{\sin x}{x}\right)\left(\dfrac{1 - \cos x}{x^2}\right)\dfrac{1}{\cos x} = (1)\left(\dfrac{1}{2}\right)(1) = \dfrac{1}{2}.$$`,
        },
        {
          id: 'ex-4-1-2',
          number: 'Example 4.1.2',
          title: String.raw`Logarithmic Differentiation and Exponential $1^\infty$ Limits`,
          promptTex: String.raw`(a) Compute $\dfrac{dy}{dx}$ for $y(x) = x^{\sin x}$ ($x > 0$).
(b) Evaluate $\displaystyle \lim_{x \to \infty} \left(1 + \dfrac{a}{x} + \dfrac{b}{x^2}\right)^x$ for real constants $a, b$.`,
          solutionTex: String.raw`\textbf{Part (a): Logarithmic differentiation of $y = x^{\sin x}$.}
Taking natural logarithms on $x > 0$:
$$\ln y = (\sin x)\ln x.$$
Differentiating both sides with respect to $x$ via the chain and product rules:
$$\dfrac{1}{y}\dfrac{dy}{dx} = (\cos x)\ln x + (\sin x)\dfrac{1}{x}.$$
Multiplying through by $y = x^{\sin x}$ gives
$$\dfrac{dy}{dx} = x^{\sin x}\left(\cos x\ln x + \dfrac{\sin x}{x}\right).$$

\textbf{Part (b): Resolving the $1^\infty$ limit via logarithm and substitution.}
Let $y(x) = \left(1 + \dfrac{a}{x} + \dfrac{b}{x^2}\right)^x$, which has form $1^\infty$ as $x \to \infty$. Taking logarithms and substituting $u = \dfrac{1}{x} \to 0^+$ yields a $\dfrac{0}{0}$ limit:
$$\lim_{x \to \infty} \ln y(x) = \lim_{x \to \infty} x\ln\!\left(1 + \dfrac{a}{x} + \dfrac{b}{x^2}\right) = \lim_{u \to 0^+} \dfrac{\ln(1 + au + bu^2)}{u}.$$
Applying L'Hôpital's rule with respect to $u$:
$$\lim_{u \to 0^+} \dfrac{\ln(1 + au + bu^2)}{u} = \lim_{u \to 0^+} \dfrac{\dfrac{a + 2bu}{1 + au + bu^2}}{1} = a.$$
Exponentiating gives $\displaystyle \lim_{x \to \infty} \left(1 + \dfrac{a}{x} + \dfrac{b}{x^2}\right)^x = e^a$.`,
        },
        {
          id: 'ex-4-1-3',
          number: 'Example 4.1.3',
          title: String.raw`Lennard-Jones Potential Equilibrium, Harmonic Constant, and Inflection Point`,
          promptTex: String.raw`For the Lennard-Jones $12\text{-}6$ potential $V(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right]$ ($r > 0$, $\varepsilon, \sigma > 0$), find: (a) the equilibrium bond distance $r_{\mathrm{eq}}$ and well depth $V(r_{\mathrm{eq}})$, (b) the harmonic force constant $k = V''(r_{\mathrm{eq}})$, and (c) the inflection point $r_{\mathrm{inf}}$ and $V(r_{\mathrm{inf}})$.`,
          solutionTex: String.raw`\textbf{Part (a): Equilibrium radius $r_{\mathrm{eq}}$ and well depth.}
Write $V(r) = 4\varepsilon\bigl(\sigma^{12}r^{-12} - \sigma^6 r^{-6}\bigr)$ and differentiate:
$$V'(r) = 4\varepsilon\left(-12\sigma^{12}r^{-13} + 6\sigma^6 r^{-7}\right) = \dfrac{24\varepsilon\sigma^6}{r^{13}}\left(r^6 - 2\sigma^6\right).$$
Setting $V'(r_{\mathrm{eq}}) = 0$ on $r > 0$ gives $r_{\mathrm{eq}}^6 = 2\sigma^6$, so $r_{\mathrm{eq}} = 2^{1/6}\sigma \approx 1.1225\,\sigma$. Evaluating $V$ at $\left(\dfrac{\sigma}{r_{\mathrm{eq}}}\right)^6 = \dfrac{1}{2}$ gives
$$V(r_{\mathrm{eq}}) = 4\varepsilon\left(\dfrac{1}{4} - \dfrac{1}{2}\right) = -\varepsilon.$$

\textbf{Part (b): Harmonic force constant $k = V''(r_{\mathrm{eq}})$.}
Differentiating $V'(r)$ gives
$$V''(r) = 4\varepsilon\left(156\sigma^{12}r^{-14} - 42\sigma^6 r^{-8}\right).$$
At $r = r_{\mathrm{eq}} = 2^{1/6}\sigma$, we have $r_{\mathrm{eq}}^{-8} = 2^{-4/3}\sigma^{-8} = \dfrac{1}{2\cdot 2^{1/3}\sigma^8}$ and $r_{\mathrm{eq}}^{-14} = 2^{-7/3}\sigma^{-14} = \dfrac{1}{4\cdot 2^{1/3}\sigma^{14}}$:
$$k = V''(r_{\mathrm{eq}}) = 4\varepsilon\left(\dfrac{156}{4} - \dfrac{42}{2}\right)\dfrac{1}{2^{1/3}\sigma^2} = 4\varepsilon(39 - 21)\dfrac{1}{2^{1/3}\sigma^2} = \dfrac{72\varepsilon}{2^{1/3}\sigma^2} > 0.$$
Because $V''(r_{\mathrm{eq}}) > 0$, $r_{\mathrm{eq}}$ is a strict potential minimum.

\textbf{Part (c): Inflection point $r_{\mathrm{inf}}$.}
Solving $V''(r_{\mathrm{inf}}) = 0$ yields
$$156\sigma^{12}r_{\mathrm{inf}}^{-14} = 42\sigma^6 r_{\mathrm{inf}}^{-8} \implies r_{\mathrm{inf}}^6 = \dfrac{156}{42}\sigma^6 = \dfrac{26}{7}\sigma^6 \implies r_{\mathrm{inf}} = \left(\dfrac{26}{7}\right)^{1/6}\sigma \approx 1.2445\,\sigma.$$
Since $V''(r) < 0$ for $r > r_{\mathrm{inf}}$ and $V''(r) > 0$ for $r < r_{\mathrm{inf}}$, concavity reverses at $r_{\mathrm{inf}}$, with potential value
$$V(r_{\mathrm{inf}}) = 4\varepsilon\left[\left(\dfrac{7}{26}\right)^2 - \dfrac{7}{26}\right] = 4\varepsilon\left(\dfrac{49 - 182}{676}\right) = -\dfrac{133}{169}\varepsilon.$$`,
        },
        {
          id: 'ex-4-1-4',
          number: 'Example 4.1.4',
          title: String.raw`Morse Potential Equilibrium, Harmonic Constant, and Dissociation Inflection`,
          promptTex: String.raw`The Morse potential for a vibrating diatomic bond is $V(r) = D_e\bigl(1 - e^{-a(r - r_e)}\bigr)^2$ ($D_e, a, r_e > 0$). Find $V'(r)$ and $V''(r)$, prove that $r = r_e$ is the unique minimum with harmonic constant $k = 2D_e a^2$, and locate the inflection point $r_{\mathrm{inf}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Compute $V'(r)$ and verify the stationary minimum.}
Let $u(r) = e^{-a(r - r_e)}$, so $u'(r) = -a u(r)$ and $V(r) = D_e(1 - u)^2$. By the Chain Rule:
$$V'(r) = 2D_e(1 - u)(-u') = 2D_e a\,u(1 - u) = 2D_e a\,e^{-a(r - r_e)}\bigl(1 - e^{-a(r - r_e)}\bigr).$$
Because $e^{-a(r - r_e)} > 0$ everywhere, $V'(r) = 0$ holds if and only if $e^{-a(r - r_e)} = 1$, i.e., $r = r_e$, where $V(r_e) = 0$.

\textbf{Step 2: Compute $V''(r)$ and the harmonic force constant.}
Writing $V'(r) = 2D_e a(u - u^2)$ and differentiating again gives
$$V''(r) = 2D_e a(1 - 2u)(-au) = 2D_e a^2 u(2u - 1) = 2D_e a^2 e^{-a(r - r_e)}\bigl(2e^{-a(r - r_e)} - 1\bigr).$$
At $r = r_e$ ($u = 1$), $k = V''(r_e) = 2D_e a^2(2 - 1) = 2D_e a^2 > 0$, confirming a strict minimum.

\textbf{Step 3: Locate the inflection point $r_{\mathrm{inf}}$.}
Setting $V''(r_{\mathrm{inf}}) = 0$ requires $2e^{-a(r_{\mathrm{inf}} - r_e)} - 1 = 0$, or
$$e^{-a(r_{\mathrm{inf}} - r_e)} = \dfrac{1}{2} \implies r_{\mathrm{inf}} = r_e + \dfrac{\ln 2}{a}.$$
The sign of $2u - 1$ shifts from $+$ (concave up) for $r < r_{\mathrm{inf}}$ to $-$ (concave down) for $r > r_{\mathrm{inf}}$, with energy $V(r_{\mathrm{inf}}) = D_e\left(1 - \dfrac{1}{2}\right)^2 = \dfrac{1}{4}D_e$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'prob-4-1-1',
          number: '4.1.1',
          title: String.raw`Squeeze Limit, Indeterminate Limits, and Taylor Verification`,
          difficulty: 'Foundational',
          promptTex: String.raw`Evaluate the following limits:
(a) $\displaystyle \lim_{x \to 0} x^2 \cos\!\left(\dfrac{\pi}{x}\right)$,
(b) $\displaystyle \lim_{x \to 0} \dfrac{\sin(3x) - 3x}{x^3}$,
(c) $\displaystyle \lim_{x \to \infty} \left(\sqrt{x^2 + 6x} - x\right)$.`,
          hintTex: String.raw`Use $-x^2 \le x^2\cos(\pi/x) \le x^2$ for (a), L'Hôpital or $\sin(3x) = 3x - \dfrac{27}{6}x^3 + \cdots$ for (b), and conjugate rationalization for (c).`,
          solutionTex: String.raw`(a) Since $-1 \le \cos(\pi/x) \le 1$ for $x \neq 0$, we have $-x^2 \le x^2\cos(\pi/x) \le x^2$. Both bounds tend to $0$ as $x \to 0$, so by the Squeeze Theorem the limit is $0$.
(b) Expanding $\sin(3x) = 3x - \dfrac{(3x)^3}{6} + \mathcal{O}(x^5) = 3x - \dfrac{9}{2}x^3 + \mathcal{O}(x^5)$ (or applying L'Hôpital's rule three times: $\dfrac{3\cos(3x)-3}{3x^2} \to \dfrac{-9\sin(3x)}{6x} \to \dfrac{-27\cos(3x)}{6}$) yields $-\dfrac{9}{2}$.
(c) Multiply by the conjugate $\dfrac{\sqrt{x^2+6x}+x}{\sqrt{x^2+6x}+x}$:
$$\lim_{x \to \infty} \dfrac{6x}{\sqrt{x^2 + 6x} + x} = \lim_{x \to \infty} \dfrac{6}{\sqrt{1 + \dfrac{6}{x}} + 1} = \dfrac{6}{2} = 3.$$`,
        },
        {
          id: 'prob-4-1-2',
          number: '4.1.2',
          title: String.raw`Implicit Differentiation of the van der Waals Curve and Variable-Exponent Derivative`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) For $y = (\ln x)^x$ ($x > 1$), find $\dfrac{dy}{dx}$ by logarithmic differentiation.
(b) At fixed pressure $P$ and molar volume $V$, a van der Waals gas satisfies $\left(P + \dfrac{a}{V^2}\right)(V - b) = RT$. Treating $P$ as a function of $V$ at constant $T$, compute $\left(\dfrac{\partial P}{\partial V}\right)_T$ and find the critical point where $\left(\dfrac{\partial P}{\partial V}\right)_T = \left(\dfrac{\partial^2 P}{\partial V^2}\right)_T = 0$.`,
          hintTex: String.raw`In (b), solve explicitly for $P(V, T) = \dfrac{RT}{V - b} - \dfrac{a}{V^2}$ before differentiating with respect to $V$.`,
          solutionTex: String.raw`(a) Taking logarithms gives $\ln y = x\ln(\ln x)$. Differentiating:
$$\dfrac{y'}{y} = \ln(\ln x) + x\cdot\dfrac{1/x}{\ln x} = \ln(\ln x) + \dfrac{1}{\ln x} \implies \dfrac{dy}{dx} = (\ln x)^x\left(\ln(\ln x) + \dfrac{1}{\ln x}\right).$$
(b) Isolating $P$ at constant $T$ gives $P(V) = \dfrac{RT}{V - b} - \dfrac{a}{V^2}$. Differentiating twice with respect to $V$:
$$\left(\dfrac{\partial P}{\partial V}\right)_T = -\dfrac{RT}{(V - b)^2} + \dfrac{2a}{V^3}, \qquad \left(\dfrac{\partial^2 P}{\partial V^2}\right)_T = \dfrac{2RT}{(V - b)^3} - \dfrac{6a}{V^4}.$$
Setting both derivatives equal to $0$ yields $\dfrac{RT}{(V_c - b)^2} = \dfrac{2a}{V_c^3}$ and $\dfrac{2RT}{(V_c - b)^3} = \dfrac{6a}{V_c^4}$. Dividing the second equation by the first gives
$$\dfrac{2}{V_c - b} = \dfrac{3}{V_c} \implies 2V_c = 3V_c - 3b \implies V_c = 3b.$$
Substituting $V_c = 3b$ back gives $RT_c = \dfrac{2a(2b)^2}{(3b)^3} = \dfrac{8a}{27b}$, so $T_c = \dfrac{8a}{27Rb}$ and $P_c = \dfrac{a}{27b^2}$.`,
        },
        {
          id: 'prob-4-1-3',
          number: '4.1.3',
          title: String.raw`Higher-Order Leibniz Derivative and Consecutive Reaction Peak`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) Use the general Leibniz product rule to find the $n$-th derivative $\dfrac{d^n}{dx^n}\bigl[(x^2 + 1)e^{-2x}\bigr]$ ($n \ge 2$).
(b) For the consecutive reaction $\mathrm{A} \xrightarrow{k_1} \mathrm{B} \xrightarrow{k_2} \mathrm{C}$ with $[\mathrm{B}](t) = \dfrac{k_1 [\mathrm{A}]_0}{k_2 - k_1}\bigl(e^{-k_1 t} - e^{-k_2 t}\bigr)$ ($k_1 = 0.20\text{ s}^{-1}$, $k_2 = 0.80\text{ s}^{-1}$), compute the exact time $t_{\max}$ at which $[\mathrm{B}]$ peaks and the ratio $[\mathrm{B}]_{\max} / [\mathrm{A}]_0$.`,
          solutionTex: String.raw`(a) Let $u(x) = x^2 + 1$ and $v(x) = e^{-2x}$. Since $u'(x) = 2x$, $u''(x) = 2$, and $u^{(k)}(x) = 0$ for $k \ge 3$, while $v^{(m)}(x) = (-2)^m e^{-2x}$, the Leibniz sum truncates at $k = 2$:
\begin{align*}
\dfrac{d^n}{dx^n}\bigl[(x^2+1)e^{-2x}\bigr]
&= \binom{n}{0}(x^2+1)(-2)^n e^{-2x} + \binom{n}{1}(2x)(-2)^{n-1}e^{-2x} + \binom{n}{2}(2)(-2)^{n-2}e^{-2x} \\
&= (-2)^{n-2} e^{-2x}\Bigl[4(x^2 + 1) - 4nx + n(n-1)\Bigr].
\end{align*}
(b) Setting $\dfrac{d[\mathrm{B}]}{dt} = 0$ gives $k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$, so
$$t_{\max} = \dfrac{\ln(k_2 / k_1)}{k_2 - k_1} = \dfrac{\ln(0.80/0.20)}{0.80 - 0.20} = \dfrac{\ln 4}{0.60} = \dfrac{5\ln 4}{3}\text{ s} \approx 2.3105\text{ s}.$$
Evaluating at $t_{\max}$ using $e^{-k_1 t_{\max}} = (k_1/k_2)^{k_1/(k_2-k_1)} = (1/4)^{1/3}$ and $e^{-k_2 t_{\max}} = (1/4)^{4/3}$:
$$\dfrac{[\mathrm{B}]_{\max}}{[\mathrm{A}]_0} = \left(\dfrac{k_1}{k_2}\right)^{k_2/(k_2 - k_1)} = \left(\dfrac{1}{4}\right)^{4/3} = \dfrac{1}{4\cdot 2^{2/3}} \approx 0.1575.$$`,
        },
        {
          id: 'prob-4-1-4',
          number: '4.1.4',
          title: String.raw`Higher-Order Extremum Classification and $pK_a$-Style Optimization`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider $f(x) = x^4 - 4x^3 + 10$ on $\mathbb{R}$. Find all critical points and all inflection points, classifying each stationary point using the second-derivative or higher-order derivative test.`,
          solutionTex: String.raw`Compute the first three derivatives:
$$f'(x) = 4x^3 - 12x^2 = 4x^2(x - 3), \qquad f''(x) = 12x^2 - 24x = 12x(x - 2), \qquad f'''(x) = 24x - 24.$$
\textbf{Critical points:} $f'(x) = 0 \implies x = 0$ and $x = 3$.
- At $x = 3$: $f''(3) = 12(3)(1) = 36 > 0$, so $x = 3$ is a **strict local minimum** (in fact global minimum, with $f(3) = 81 - 108 + 10 = -17$).
- At $x = 0$: $f''(0) = 0$, so the second-derivative test is inconclusive. Evaluating the next derivative gives $f'''(0) = -24 \neq 0$ (odd order $m = 3$), so $x = 0$ is a **horizontal inflection point** (not an extremum).

\textbf{Inflection points:} $f''(x) = 12x(x - 2)$ vanishes at $x = 0$ and $x = 2$, and changes sign across both ($f'' > 0$ on $(-\infty, 0)$, $f'' < 0$ on $(0, 2)$, $f'' > 0$ on $(2, \infty)$). Thus $(0, 10)$ and $(2, -6)$ are both inflection points.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Derivative & Tangent Definition',
          formulaTex: String.raw`f'(x) = \lim_{h \to 0} \dfrac{f(x + h) - f(x)}{h}`,
          conditionNote: String.raw`Differentiability at $x$ implies continuity at $x$; geometric slope of the tangent line`,
        },
        {
          name: 'Product, Quotient, Chain & Inverse Rules',
          formulaTex: String.raw`(uv)' = u'v + uv', \quad \left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}, \quad \bigl(f(g)\bigr)' = f'(g)g', \quad (f^{-1})'(x) = \dfrac{1}{f'(f^{-1}(x))}`,
          conditionNote: String.raw`Requires $v \neq 0$ for quotient rule and $f'(f^{-1}(x)) \neq 0$ for inverse derivative`,
        },
        {
          name: 'General Leibniz Product Rule',
          formulaTex: String.raw`(uv)^{(n)} = \sum_{k=0}^{n} \binom{n}{k} u^{(k)} v^{(n-k)}`,
          conditionNote: String.raw`Valid when both $u$ and $v$ are $n$-times differentiable; polynomial factors truncate the sum`,
        },
        {
          name: 'Implicit & Logarithmic Differentiation',
          formulaTex: String.raw`\dfrac{dy}{dx} = -\dfrac{F_x}{F_y} \quad (F(x,y) = c), \qquad \dfrac{d}{dx}\bigl(u^v\bigr) = u^v\left(v'\ln u + v\dfrac{u'}{u}\right)`,
          conditionNote: String.raw`Implicit rule requires $F_y \neq 0$; logarithmic rule requires $u(x) > 0$`,
        },
        {
          name: "L'Hôpital's Rule",
          formulaTex: String.raw`\lim_{x \to a} \dfrac{f(x)}{g(x)} = \lim_{x \to a} \dfrac{f'(x)}{g'(x)}`,
          conditionNote: String.raw`Only for $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$ forms when the right-hand limit exists (or is $\pm\infty$)`,
        },
        {
          name: 'Higher-Order Extremum & Inflection Tests',
          formulaTex: String.raw`f'(c) = \dots = f^{(m-1)}(c) = 0,\; f^{(m)}(c) \neq 0 \implies \begin{cases} m \text{ even, } f^{(m)}(c) > 0: & \text{local min} \\ m \text{ even, } f^{(m)}(c) < 0: & \text{local max} \\ m \text{ odd}: & \text{inflection} \end{cases}`,
          conditionNote: String.raw`Generalizes the second-derivative test ($m = 2$); check sign change of $f''$ for non-stationary inflections`,
        },
      ],
      commonMistakes: [
        String.raw`Applying L'Hôpital's rule blindly when direct substitution is not $\dfrac{0}{0}$ or $\dfrac{\infty}{\infty}$ (for example, $\lim_{x \to 0} \dfrac{1 + x}{1 - x} = 1$, not $\dfrac{1}{-1} = -1$).`,
        String.raw`Differentiating a variable-exponent function $x^{g(x)}$ as a pure power rule $g(x)x^{g(x)-1}$ or pure exponential $x^{g(x)}\ln x$, dropping one of the two product terms from $\ln y = g(x)\ln x$.`,
        String.raw`Concluding that $f''(c) = 0$ automatically gives an inflection point without checking that $f''$ actually changes sign across $c$ (counterexample: $f(x) = x^4$ has a minimum at $x = 0$).`,
        String.raw`Assuming every continuous function is differentiable everywhere, overlooking corners ($|x|$), cusps ($x^{2/3}$), or vertical tangents ($x^{1/3}$) at $x = 0$.`,
      ],
    },
    {
      id: '4-2',
      chapterNumber: 4,
      sectionCode: '4.2',
      title: 'Definite Integrals, the Fundamental Theorem, and Integration Techniques',
      status: 'published',
      estimatedMinutes: 45,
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
        String.raw`Define definite integrals as limits of Riemann and Darboux sums and apply linearity, additivity, monotonicity, and the Integral Mean Value Theorem.`,
        String.raw`Prove both parts of the Fundamental Theorem of Calculus and differentiate parameter-dependent integrals via Leibniz's variable-limit rule.`,
        String.raw`Evaluate definite and indefinite integrals systematically using $u$-substitution, tabular and cyclic integration by parts, reduction formulas, trigonometric substitutions, Weierstrass $t = \tan(\theta/2)$, and partial fractions.`,
        String.raw`Exploit even/odd parity, periodicity, and King's reflection identity $\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx$ in symmetric quantum and thermodynamic integrals.`,
      ],
      overviewTex: String.raw`Integration reverses differentiation and sums infinitesimal physical contributions: pressure-volume work $-\int_{V_1}^{V_2} P\,dV$, heat-capacity enthalpy increments $\int_{T_1}^{T_2} C_P(T)\,dT$, quantum expectation values $\int_0^L x^2|\psi_n(x)|^2\,dx$, and integrated chemical rate laws.

Here we formalize definite integrals via Riemann and Darboux sums, prove the Fundamental Theorem of Calculus and Leibniz's rule, build the complete analytical integration toolkit, and show how symmetry eliminates algebraic effort.`,
      lectureBlocks: [
        {
          id: '4-2-riemann',
          heading: 'Riemann & Darboux Sums, Order Properties, and Integral MVT',
          bodyTex: String.raw`Let $f$ be bounded on $[a, b]$ and choose a partition $P: a = x_0 < x_1 < \dots < x_n = b$ with widths $\Delta x_i = x_i - x_{i-1}$ and norm $\|P\| = \max_i \Delta x_i$.

\begin{definition}[Riemann & Darboux Integrability]
Choosing sample points $x_i^* \in [x_{i-1}, x_i]$ forms the **Riemann sum** $S(f, P, \{x_i^*\}) = \sum_{i=1}^n f(x_i^*)\,\Delta x_i$. Setting $m_i = \inf_{[x_{i-1}, x_i]} f$ and $M_i = \sup_{[x_{i-1}, x_i]} f$ defines the **lower and upper Darboux sums** $L(f, P) = \sum_{i=1}^n m_i\Delta x_i$ and $U(f, P) = \sum_{i=1}^n M_i\Delta x_i$. The function $f$ is integrable on $[a, b]$ if for every $\varepsilon > 0$ there exists a partition $P$ with $U(f, P) - L(f, P) < \varepsilon$, in which case the common limit as $\|P\| \to 0$ is $\int_a^b f(x)\,dx$.
\end{definition}

Every continuous (and every bounded piecewise continuous) function on $[a, b]$ is Riemann integrable and obeys linearity, interval additivity ($\int_a^b f = \int_a^c f + \int_c^b f$), positivity ($f \ge g \implies \int_a^b f \ge \int_a^b g$), and the triangle bound $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.

\begin{theorem}[Mean Value Theorem for Integrals]
If $f$ is continuous on $[a, b]$, there exists $c \in (a, b)$ such that
$$\int_a^b f(x)\,dx = f(c)(b - a), \qquad \text{or equivalently} \qquad f(c) = \dfrac{1}{b - a}\int_a^b f(x)\,dx.$$
\end{theorem}

\begin{proof}
By the EVT, $f$ attains its minimum $m$ and maximum $M$ on $[a, b]$. Monotonicity yields $m(b-a) \le \int_a^b f(x)\,dx \le M(b-a)$, so the average $\bar{f} = \dfrac{1}{b-a}\int_a^b f(x)\,dx$ lies between $m$ and $M$. By the IVT, there is $c \in [a, b]$ with $f(c) = \bar{f}$ (and if $f$ is non-constant, $c$ may be chosen strictly in $(a, b)$).
\end{proof}`,
        },
        {
          id: '4-2-ftc-leibniz',
          heading: 'Proof of the Fundamental Theorem of Calculus and Leibniz Rule',
          bodyTex: String.raw`The Fundamental Theorem bridges area accumulation and antidifferentiation.

\begin{theorem}[Fundamental Theorem of Calculus, Parts I & II]
Suppose $f$ is continuous on $[a, b]$.
1. **(FTC I):** The area function $F(x) = \int_a^x f(t)\,dt$ is differentiable on $(a, b)$ and satisfies $F'(x) = f(x)$.
2. **(FTC II):** If $G$ is any antiderivative of $f$ on $[a, b]$ ($G'(x) = f(x)$), then
$$\int_a^b f(x)\,dx = G(b) - G(a) = \Bigl[G(x)\Bigr]_a^b.$$
\end{theorem}

\begin{proof}
For FTC I, let $h \neq 0$ be small enough that $x + h \in [a, b]$. Then
$$\dfrac{F(x + h) - F(x)}{h} = \dfrac{1}{h}\int_x^{x+h} f(t)\,dt = f(c_h)$$
for some $c_h$ between $x$ and $x + h$ by the Integral MVT. As $h \to 0$, $c_h \to x$, and continuity of $f$ gives $F'(x) = \lim_{h \to 0} f(c_h) = f(x)$. For FTC II, $F'(x) = G'(x) = f(x)$ implies $(G - F)' = 0$ on $[a, b]$, so $G(x) - F(x) = C$ (constant). Since $F(a) = 0$, $C = G(a)$ and $F(b) = G(b) - G(a)$.
\end{proof}

Combining FTC I with the Chain Rule yields differentiation through variable integration limits:
\begin{proposition}[Leibniz Variable-Limit Differentiation Rule]
If $f$ is continuous and $u(x), v(x)$ are differentiable, then
$$\dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)\,v'(x) - f\bigl(u(x)\bigr)\,u'(x).$$
\end{proposition}`,
        },
        {
          id: '4-2-sub-ibp',
          heading: 'u-Substitution, Tabular/Cyclic IBP, and Reduction Formulas',
          bodyTex: String.raw`Four core algebraic transformations unlock exact antiderivatives:
1. **$u$-Substitution (Reverse Chain Rule):** With $u = g(x)$ and $du = g'(x)\,dx$, always transform definite limits cleanly ($x \in [a, b] \mapsto u \in [g(a), g(b)]$) so you never need to back-substitute:
$$\int_a^b f\bigl(g(x)\bigr)g'(x)\,dx = \int_{g(a)}^{g(b)} f(u)\,du.$$
2. **Integration by Parts (Reverse Product Rule):** Integrating $(uv)' = u'v + uv'$ gives
$$\int_a^b u\,dv = \Bigl[uv\Bigr]_a^b - \int_a^b v\,du.$$
Choose $u$ via the **LIATE** priority (Logarithmic, Inverse trig, Algebraic/Polynomial, Trigonometric, Exponential) so $du$ simplifies while $dv$ remains easy to integrate.
3. **Tabular & Cyclic IBP:** For $p(x)e^{ax}$ or $p(x)\sin(bx)$ where $p$ is a polynomial of degree $m$, repeatedly differentiate $u = p(x)$ and integrate $dv$ with alternating signs $(+, -, +, \dots)$ until $u^{(m+1)} = 0$. For products such as $e^{ax}\cos(bx)$ or $e^{ax}\sin(bx)$, apply IBP twice to recover a multiple of the original integral $I$ on the right-hand side and solve algebraically for $I$.
4. **Reduction Formulas:** Applying IBP to powers $I_n = \int \sin^n x\,dx$ ($n \ge 2$) with $u = \sin^{n-1}x$, $dv = \sin x\,dx$ yields
$$I_n = -\dfrac{1}{n}\sin^{n-1}x\cos x + \dfrac{n-1}{n}I_{n-2}, \qquad \int_0^{\pi/2} \sin^n x\,dx = \dfrac{n-1}{n}\int_0^{\pi/2}\sin^{n-2}x\,dx,$$
known as **Wallis's reduction formula** (yielding $\dfrac{(n-1)!!}{n!!}\cdot\dfrac{\pi}{2}$ for even $n$ and $\dfrac{(n-1)!!}{n!!}$ for odd $n$).`,
        },
        {
          id: '4-2-trig-rational',
          heading: 'Trigonometric Substitutions, Weierstrass Tangent Half-Angle, and Partial Fractions',
          bodyTex: String.raw`Radicals of quadratic expressions and rational functions of $\sin\theta, \cos\theta$, or $x$ are systematically transformed into elementary integrals:
- **Trigonometric & Hyperbolic Substitutions:**
  - $\sqrt{a^2 - x^2}$: set $x = a\sin\theta$, $dx = a\cos\theta\,d\theta$ ($\theta \in [-\pi/2, \pi/2]$), giving $\sqrt{a^2 - x^2} = a\cos\theta$.
  - $\sqrt{a^2 + x^2}$: set $x = a\tan\theta$, $dx = a\sec^2\theta\,d\theta$ (or $x = a\sinh u$).
  - $\sqrt{x^2 - a^2}$: set $x = a\sec\theta$, $dx = a\sec\theta\tan\theta\,d\theta$ (or $x = a\cosh u$ for $x \ge a$).
- **Weierstrass Universal Substitution:** Any rational function of $\sin\theta$ and $\cos\theta$ becomes a rational function of $t = \tan(\theta/2)$ ($\theta \in (-\pi, \pi)$) via
$$\sin\theta = \dfrac{2t}{1 + t^2}, \qquad \cos\theta = \dfrac{1 - t^2}{1 + t^2}, \qquad d\theta = \dfrac{2\,dt}{1 + t^2}.$$
- **Partial Fraction Decomposition:** For a rational integrand $\dfrac{P(x)}{Q(x)}$:
  1. If $\deg P \ge \deg Q$, perform **polynomial long division** first to write $\dfrac{P(x)}{Q(x)} = S(x) + \dfrac{R(x)}{Q(x)}$ with $\deg R < \deg Q$.
  2. Factor $Q(x)$ over $\mathbb{R}$ into powers of linear factors $(x - r)^m$ (contributing $\sum_{k=1}^m \dfrac{A_k}{(x-r)^k}$) and irreducible quadratic factors $(ax^2 + bx + c)^m$ with $b^2 - 4ac < 0$ (contributing $\sum_{k=1}^m \dfrac{B_k x + C_k}{(ax^2 + bx + c)^k}$). Complete the square in irreducible quadratics to obtain $\ln$ and $\arctan$ terms.`,
        },
        {
          id: '4-2-symmetry-thermo',
          heading: "Parity, Periodicity, King's Reflection Symmetry, and Thermodynamic Work",
          bodyTex: String.raw`Before integrating any symmetric or periodic integrand, check for structural cancellations:
- **Even / Odd Parity on $[-a, a]$:**
  $$\int_{-a}^{a} f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx & \text{if } f(-x) = f(x) \text{ (even)}, \\ 0 & \text{if } f(-x) = -f(x) \text{ (odd)}. \end{cases}$$
- **Periodicity:** If $f(x + T) = f(x)$, then $\int_a^{a+T} f(x)\,dx = \int_0^T f(x)\,dx$ for every $a \in \mathbb{R}$.

\begin{proposition}[King's Reflection Symmetry]
For any integrable function $f$ on $[a, b]$, substituting $u = a + b - x$ yields
$$\int_a^b f(x)\,dx = \int_a^b f(a + b - x)\,dx.$$
\end{proposition}

\begin{proof}
Set $u = a + b - x$, so $du = -dx$, $x = a \implies u = b$, and $x = b \implies u = a$. Reversing limits removes the minus sign: $\int_a^b f(x)\,dx = \int_b^a f(a + b - u)(-du) = \int_a^b f(a + b - u)\,du$.
\end{proof}

In chemical thermodynamics, reversible expansion work of $n$ moles from $V_1$ to $V_2$ at constant temperature $T$ is $w_{\mathrm{rev}} = -\int_{V_1}^{V_2} P(V)\,dV$. For an ideal gas $P = \dfrac{nRT}{V}$, this gives $w_{\mathrm{rev}} = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right)$; for a van der Waals gas $P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2}$, direct integration gives
$$w_{\mathrm{rev}} = -nRT\ln\!\left(\dfrac{V_2 - nb}{V_1 - nb}\right) + an^2\left(\dfrac{1}{V_1} - \dfrac{1}{V_2}\right).$$`,
        },
      ],
      visualId: 'calculus-riemann-ftc',
      workedExamples: [
        {
          id: 'ex-4-2-1',
          number: 'Example 4.2.1',
          title: String.raw`Particle-in-a-Box Position Expectation $\langle x^2 \rangle$ and Variance`,
          promptTex: String.raw`For the normalized quantum particle-in-a-box wavefunction $\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right)$ on $[0, L]$ ($n \in \mathbb{Z}_{\ge 1}$), compute $\langle x \rangle$, $\langle x^2 \rangle$, and the position uncertainty $\Delta x = \sqrt{\langle x^2 \rangle - \langle x \rangle^2}$.`,
          solutionTex: String.raw`\textbf{Step 1: Compute $\langle x \rangle$ by reflection symmetry.}
Notice $|\psi_n(L - x)|^2 = \dfrac{2}{L}\sin^2\!\left(n\pi - \dfrac{n\pi x}{L}\right) = |\psi_n(x)|^2$. By King's reflection symmetry on $[0, L]$:
$$\langle x \rangle = \int_0^L x|\psi_n(x)|^2\,dx = \int_0^L (L - x)|\psi_n(x)|^2\,dx \implies 2\langle x \rangle = L\int_0^L |\psi_n(x)|^2\,dx = L \implies \langle x \rangle = \dfrac{L}{2}.$$

\textbf{Step 2: Compute $\langle x^2 \rangle$ using power reduction and tabular IBP.}
Using $\sin^2\theta = \dfrac{1 - \cos(2\theta)}{2}$ and substituting $u = \dfrac{2n\pi x}{L}$ ($x = \dfrac{Lu}{2n\pi}$, $dx = \dfrac{L}{2n\pi}du$, limits $0 \to 2n\pi$):
$$\langle x^2 \rangle = \dfrac{2}{L}\int_0^L x^2\sin^2\!\left(\dfrac{n\pi x}{L}\right)dx = \dfrac{1}{L}\int_0^L x^2\,dx - \dfrac{L^2}{(2n\pi)^3}\int_0^{2n\pi} u^2\cos u\,du.$$
Tabular integration by parts on $\int u^2\cos u\,du$ gives $\bigl[u^2\sin u + 2u\cos u - 2\sin u\bigr]_0^{2n\pi} = 2(2n\pi)(1) - 0 = 4n\pi$:
$$\langle x^2 \rangle = \dfrac{L^2}{3} - \dfrac{4n\pi L^2}{8n^3\pi^3} = L^2\left(\dfrac{1}{3} - \dfrac{1}{2n^2\pi^2}\right).$$

\textbf{Step 3: Position uncertainty $\Delta x$.}
$$\Delta x = \sqrt{L^2\left(\dfrac{1}{3} - \dfrac{1}{2n^2\pi^2} - \dfrac{1}{4}\right)} = L\sqrt{\dfrac{1}{12} - \dfrac{1}{2n^2\pi^2}},$$
which approaches the classical uniform variance $\dfrac{L}{\sqrt{12}}$ as $n \to \infty$ (correspondence principle).`,
        },
        {
          id: 'ex-4-2-2',
          number: 'Example 4.2.2',
          title: String.raw`Mixed Second-Order Chemical Kinetics via Partial Fractions`,
          promptTex: String.raw`The irreversible bimolecular reaction $\mathrm{A} + \mathrm{B} \xrightarrow{k} \mathrm{P}$ with distinct initial concentrations $a = [\mathrm{A}]_0 \neq b = [\mathrm{B}]_0$ satisfies $\dfrac{dx}{dt} = k(a - x)(b - x)$ with $x(0) = 0$. Derive the integrated rate law by partial fraction decomposition.`,
          solutionTex: String.raw`\textbf{Step 1: Separate variables and decompose into partial fractions.}
Separating variables from $t = 0$ ($u = 0$) to $t$ ($u = x$):
$$\int_0^x \dfrac{du}{(a - u)(b - u)} = \int_0^t k\,d\tau = kt.$$
Set $\dfrac{1}{(a - u)(b - u)} = \dfrac{A}{a - u} + \dfrac{B}{b - u}$, so $1 = A(b - u) + B(a - u)$. Evaluating at $u = a$ gives $A = \dfrac{1}{b - a}$; evaluating at $u = b$ gives $B = \dfrac{1}{a - b} = -\dfrac{1}{b - a}$.

\textbf{Step 2: Integrate and apply initial conditions.}
$$\dfrac{1}{b - a}\int_0^x \left(\dfrac{1}{a - u} - \dfrac{1}{b - u}\right)du = \dfrac{1}{b - a}\Bigl[-\ln(a - u) + \ln(b - u)\Bigr]_0^x = \dfrac{1}{b - a}\ln\!\left(\dfrac{a(b - x)}{b(a - x)}\right) = kt.$$
Writing $a - x = [\mathrm{A}]_t$ and $b - x = [\mathrm{B}]_t$, we recover the classic linear plot
$$\dfrac{1}{[\mathrm{B}]_0 - [\mathrm{A}]_0}\ln\!\left(\dfrac{[\mathrm{A}]_0[\mathrm{B}]_t}{[\mathrm{B}]_0[\mathrm{A}]_t}\right) = kt.$$`,
        },
        {
          id: 'ex-4-2-3',
          number: 'Example 4.2.3',
          title: String.raw`Leibniz Variable-Limit Differentiation and King's Reflection Integral`,
          promptTex: String.raw`(a) Compute $\dfrac{d}{dx}\int_{x^2}^{e^x} \dfrac{\sin t}{t}\,dt$ for $x \neq 0$.
(b) Evaluate $I = \displaystyle \int_0^{\pi/2} \dfrac{\sqrt{\sin x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx$ without finding an antiderivative.`,
          solutionTex: String.raw`\textbf{Part (a): Leibniz rule with $u(x) = x^2$ and $v(x) = e^x$.}
Since $f(t) = \dfrac{\sin t}{t}$ extends continuously to $t = 0$ with $f(0) = 1$, Leibniz's rule gives
$$\dfrac{d}{dx}\int_{x^2}^{e^x} \dfrac{\sin t}{t}\,dt = \dfrac{\sin(e^x)}{e^x}\cdot\dfrac{d}{dx}(e^x) - \dfrac{\sin(x^2)}{x^2}\cdot\dfrac{d}{dx}(x^2) = \sin(e^x) - \dfrac{2\sin(x^2)}{x}.$$

\textbf{Part (b): King's reflection property on $[0, \pi/2]$.}
Replace $x$ with $\dfrac{\pi}{2} - x$ inside the integrand using $\sin\!\left(\dfrac{\pi}{2} - x\right) = \cos x$ and $\cos\!\left(\dfrac{\pi}{2} - x\right) = \sin x$:
$$I = \int_0^{\pi/2} \dfrac{\sqrt{\cos x}}{\sqrt{\cos x} + \sqrt{\sin x}}\,dx.$$
Adding this reflected expression to the original integral gives a constant integrand $1$:
$$2I = \int_0^{\pi/2} \dfrac{\sqrt{\sin x} + \sqrt{\cos x}}{\sqrt{\sin x} + \sqrt{\cos x}}\,dx = \int_0^{\pi/2} 1\,dx = \dfrac{\pi}{2} \implies I = \dfrac{\pi}{4}.$$`,
        },
        {
          id: 'ex-4-2-4',
          number: 'Example 4.2.4',
          title: String.raw`Weierstrass Half-Angle Substitution on a Trigonometric Rational Integral`,
          promptTex: String.raw`Evaluate $\displaystyle \int_0^{\pi/2} \dfrac{d\theta}{2 + \cos\theta}$ using the Weierstrass substitution $t = \tan\!\left(\dfrac{\theta}{2}\right)$.`,
          solutionTex: String.raw`\textbf{Step 1: Transform the integrand and limits.}
With $t = \tan(\theta/2)$, $\theta = 0 \implies t = 0$ and $\theta = \dfrac{\pi}{2} \implies t = 1$. Substituting $\cos\theta = \dfrac{1 - t^2}{1 + t^2}$ and $d\theta = \dfrac{2\,dt}{1 + t^2}$ gives
$$\int_0^{\pi/2} \dfrac{d\theta}{2 + \cos\theta} = \int_0^1 \dfrac{\dfrac{2\,dt}{1 + t^2}}{2 + \dfrac{1 - t^2}{1 + t^2}} = \int_0^1 \dfrac{2\,dt}{2(1 + t^2) + (1 - t^2)} = \int_0^1 \dfrac{2\,dt}{3 + t^2}.$$

\textbf{Step 2: Integrate via inverse tangent.}
$$\int_0^1 \dfrac{2\,dt}{3 + t^2} = \dfrac{2}{\sqrt{3}}\left[\arctan\!\left(\dfrac{t}{\sqrt{3}}\right)\right]_0^1 = \dfrac{2}{\sqrt{3}}\left(\dfrac{\pi}{6} - 0\right) = \dfrac{\pi}{3\sqrt{3}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'prob-4-2-1',
          number: '4.2.1',
          title: String.raw`Cyclic Integration by Parts`,
          difficulty: 'Foundational',
          promptTex: String.raw`Evaluate the definite integral $I = \displaystyle \int_0^{\pi} e^{-2x}\cos(3x)\,dx$.`,
          hintTex: String.raw`Integrate by parts twice with $u = e^{-2x}$ (or $u = \cos(3x)$ consistently), then solve the resulting algebraic equation for $I$.`,
          solutionTex: String.raw`Apply IBP with $u = \cos(3x)$, $dv = e^{-2x}\,dx$ ($v = -\dfrac{1}{2}e^{-2x}$, $du = -3\sin(3x)\,dx$):
$$I = \left[-\dfrac{1}{2}e^{-2x}\cos(3x)\right]_0^{\pi} - \dfrac{3}{2}\int_0^{\pi} e^{-2x}\sin(3x)\,dx = \dfrac{1 + e^{-2\pi}}{2} - \dfrac{3}{2}J.$$
Apply IBP to $J$ with $u = \sin(3x)$, $dv = e^{-2x}\,dx$:
$$J = \left[-\dfrac{1}{2}e^{-2x}\sin(3x)\right]_0^{\pi} + \dfrac{3}{2}\int_0^{\pi} e^{-2x}\cos(3x)\,dx = \dfrac{3}{2}I.$$
Therefore $I = \dfrac{1 + e^{-2\pi}}{2} - \dfrac{9}{4}I \implies \dfrac{13}{4}I = \dfrac{1 + e^{-2\pi}}{2} \implies I = \dfrac{2(1 + e^{-2\pi})}{13}$.`,
        },
        {
          id: 'prob-4-2-2',
          number: '4.2.2',
          title: String.raw`Trigonometric Substitution and Parity Symmetry`,
          difficulty: 'Standard',
          promptTex: String.raw`Evaluate (a) $\displaystyle \int_0^a \sqrt{a^2 - x^2}\,dx$ ($a > 0$) and (b) $\displaystyle \int_{-2}^2 \dfrac{x^5\cos x + 3x^2}{x^2 + 4}\,dx$.`,
          solutionTex: String.raw`(a) Set $x = a\sin\theta$, $dx = a\cos\theta\,d\theta$ with $\theta \in [0, \pi/2]$:
$$\int_0^a \sqrt{a^2 - x^2}\,dx = a^2\int_0^{\pi/2} \cos^2\theta\,d\theta = a^2\int_0^{\pi/2} \dfrac{1 + \cos(2\theta)}{2}\,d\theta = \dfrac{\pi a^2}{4}.$$
(b) Split the integrand on $[-2, 2]$ into odd and even parts: $\dfrac{x^5\cos x}{x^2 + 4}$ is odd so its integral vanishes, while $\dfrac{3x^2}{x^2 + 4} = 3 - \dfrac{12}{x^2 + 4}$ is even:
$$\int_{-2}^2 \dfrac{3x^2}{x^2 + 4}\,dx = 2\int_0^2 \left(3 - \dfrac{12}{x^2 + 4}\right)dx = 2\left[3x - 6\arctan\!\left(\dfrac{x}{2}\right)\right]_0^2 = 2\left(6 - \dfrac{3\pi}{2}\right) = 12 - 3\pi.$$`,
        },
        {
          id: 'prob-4-2-3',
          number: '4.2.3',
          title: String.raw`Polynomial Division & Repeated/Quadratic Partial Fractions`,
          difficulty: 'Standard',
          promptTex: String.raw`Evaluate $\displaystyle \int_1^2 \dfrac{x^3 + 2}{x^3 + x}\,dx$.`,
          solutionTex: String.raw`Long division gives $\dfrac{x^3 + 2}{x^3 + x} = 1 + \dfrac{2 - x}{x(x^2 + 1)}$. Decomposing $\dfrac{2 - x}{x(x^2 + 1)} = \dfrac{A}{x} + \dfrac{Bx + C}{x^2 + 1}$ gives $2 - x = A(x^2 + 1) + (Bx + C)x \implies A = 2$, $B = -2$, $C = -1$:
$$\int_1^2 \left(1 + \dfrac{2}{x} - \dfrac{2x}{x^2 + 1} - \dfrac{1}{x^2 + 1}\right)dx = \Bigl[x + 2\ln x - \ln(x^2 + 1) - \arctan x\Bigr]_1^2.$$
Evaluating at $x = 2$ and $x = 1$:
$$\left(2 + 2\ln 2 - \ln 5 - \arctan 2\right) - \left(1 + 0 - \ln 2 - \dfrac{\pi}{4}\right) = 1 + \ln\!\left(\dfrac{8}{5}\right) + \dfrac{\pi}{4} - \arctan 2.$$`,
        },
        {
          id: 'prob-4-2-4',
          number: '4.2.4',
          title: String.raw`Wallis Reduction Formula & van der Waals Reversible Work`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Using IBP on $I_n = \int_0^{\pi/2} \sin^n x\,dx$ ($n \ge 2$), derive $I_n = \dfrac{n-1}{n}I_{n-2}$ and evaluate $I_6$.
(b) Derive the reversible isothermal expansion work $w_{\mathrm{rev}} = -\int_{V_1}^{V_2} P\,dV$ of $n$ moles of a van der Waals gas from $V_1$ to $V_2$ at temperature $T$.`,
          solutionTex: String.raw`(a) Set $u = \sin^{n-1}x$, $dv = \sin x\,dx$ ($du = (n-1)\sin^{n-2}x\cos x\,dx$, $v = -\cos x$):
$$I_n = \Bigl[-\sin^{n-1}x\cos x\Bigr]_0^{\pi/2} + (n-1)\int_0^{\pi/2}\sin^{n-2}x\cos^2 x\,dx = (n-1)\int_0^{\pi/2}\sin^{n-2}x(1 - \sin^2 x)\,dx = (n-1)(I_{n-2} - I_n).$$
Solving for $I_n$ yields $n I_n = (n-1)I_{n-2} \implies I_n = \dfrac{n-1}{n}I_{n-2}$. With $I_0 = \dfrac{\pi}{2}$:
$$I_6 = \dfrac{5}{6}\cdot\dfrac{3}{4}\cdot\dfrac{1}{2}\cdot\dfrac{\pi}{2} = \dfrac{5\pi}{32}.$$
(b) Substituting $P = \dfrac{nRT}{V - nb} - \dfrac{an^2}{V^2}$ into $w_{\mathrm{rev}} = -\int_{V_1}^{V_2} P\,dV$:
$$w_{\mathrm{rev}} = -\left[nRT\ln(V - nb) + \dfrac{an^2}{V}\right]_{V_1}^{V_2} = -nRT\ln\!\left(\dfrac{V_2 - nb}{V_1 - nb}\right) + an^2\left(\dfrac{1}{V_1} - \dfrac{1}{V_2}\right).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Fundamental Theorem of Calculus',
          formulaTex: String.raw`\dfrac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \int_a^b f(x)\,dx = G(b) - G(a)`,
          conditionNote: String.raw`Holds for continuous $f$ on $[a, b]$ with any antiderivative $G' = f$`,
        },
        {
          name: 'Leibniz Variable-Limit Differentiation',
          formulaTex: String.raw`\dfrac{d}{dx}\int_{u(x)}^{v(x)} f(t)\,dt = f\bigl(v(x)\bigr)v'(x) - f\bigl(u(x)\bigr)u'(x)`,
          conditionNote: String.raw`Requires continuous $f$ and differentiable limit functions $u(x), v(x)$`,
        },
        {
          name: 'Integration by Parts & Wallis Reduction',
          formulaTex: String.raw`\int_a^b u\,dv = \Bigl[uv\Bigr]_a^b - \int_a^b v\,du, \qquad \int_0^{\pi/2}\sin^n x\,dx = \dfrac{n-1}{n}\int_0^{\pi/2}\sin^{n-2} x\,dx`,
          conditionNote: String.raw`LIATE order guides $u$; Wallis reduction requires integer $n \ge 2$`,
        },
        {
          name: 'Weierstrass Tangent Half-Angle Substitution',
          formulaTex: String.raw`t = \tan\!\left(\dfrac{\theta}{2}\right) \implies \sin\theta = \dfrac{2t}{1+t^2}, \quad \cos\theta = \dfrac{1-t^2}{1+t^2}, \quad d\theta = \dfrac{2\,dt}{1+t^2}`,
          conditionNote: String.raw`Converts any rational function of $\sin\theta$ and $\cos\theta$ on $(-\pi, \pi)$ to a rational function of $t$`,
        },
        {
          name: 'Parity Symmetry & King Reflection',
          formulaTex: String.raw`\int_{-a}^a f(x)\,dx = \begin{cases} 2\int_0^a f(x)\,dx & (f \text{ even}) \\ 0 & (f \text{ odd}) \end{cases}, \qquad \int_a^b f(x)\,dx = \int_a^b f(a+b-x)\,dx`,
          conditionNote: String.raw`Requires symmetric bounds $[-a, a]$ for parity; King's rule holds for any integrable $f$ on $[a, b]$`,
        },
        {
          name: 'Integral Mean Value Theorem',
          formulaTex: String.raw`\int_a^b f(x)\,dx = f(c)(b - a) \quad \text{for some } c \in (a, b)`,
          conditionNote: String.raw`Requires $f$ continuous on $[a, b]$; defines the unweighted mean $\bar{f}$`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to update definite integration limits when making a $u$-substitution (or mixing $x$-limits with a $u$-antiderivative).`,
        String.raw`Applying partial fraction decomposition before checking whether $\deg P \ge \deg Q$, omitting polynomial long division.`,
        String.raw`Dropping the constant or sign in integration by parts: $\int u\,dv = uv - \int v\,du$ (especially missing the minus sign when integrating twice for cyclic integrals).`,
        String.raw`Assuming $\int_{-a}^a f(x)\,dx = 0$ when only part of the integrand is odd, or using even/odd rules on a non-symmetric interval such as $[0, a]$.`,
      ],
    },
    {
      id: '4-3',
      chapterNumber: 4,
      sectionCode: '4.3',
      title: 'Improper Integrals, Convergence Tests, and Numerical Quadrature',
      status: 'published',
      estimatedMinutes: 45,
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
        String.raw`Evaluate Type I (infinite interval) and Type II (unbounded integrand) improper integrals via one-sided limits, splitting interior singularities and doubly infinite domains correctly.`,
        String.raw`Determine convergence of improper integrals using $p$-integral benchmarks, Direct Comparison, Limit Comparison, Absolute Convergence, and integration by parts for conditional convergence.`,
        String.raw`Derive the Gaussian integral $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}$, even moments via parameter differentiation, and radial Gamma integrals $\int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}$.`,
        String.raw`Apply Midpoint, Trapezoidal, and Simpson's $\dfrac{1}{3}$ quadrature formulas with error bounds, and compute curve arc lengths, mean values, and root-mean-square physical averages.`,
      ],
      overviewTex: String.raw`Quantum mechanical wavefunctions live on unbounded domains $(-\infty, \infty)$ or $[0, \infty)$, and molecular speed distributions extend over $v \in [0, \infty)$. Normalization integrals, radial expectation values $\langle r^k \rangle$, partition functions, and radial potentials with $1/r$ singularities are all **improper integrals** whose values depend on exact limit definitions and convergence guarantees.

When closed-form antiderivatives do not exist (such as the Gaussian error function $\operatorname{erf}(x)$ or anharmonic phase integrals), numerical quadrature rules approximate definite integrals with sharp error bounds.`,
      lectureBlocks: [
        {
          id: '4-3-type1-type2',
          heading: 'Type I & Type II Improper Integrals, Interior Singularities, and Principal Value',
          bodyTex: String.raw`An integral is improper if the domain is unbounded (**Type I**) or the integrand becomes unbounded near an endpoint or interior point (**Type II**).

\begin{definition}[Type I and Type II Improper Integrals]
1. **Type I (Infinite Domain):** $\displaystyle \int_a^\infty f(x)\,dx := \lim_{R \to \infty} \int_a^R f(x)\,dx$ (similarly at $-\infty$). For the doubly infinite line, split at any finite point $c$:
$$\int_{-\infty}^{\infty} f(x)\,dx := \lim_{R_1 \to -\infty} \int_{R_1}^c f(x)\,dx + \lim_{R_2 \to \infty} \int_c^{R_2} f(x)\,dx,$$
which converges **only if both limits exist independently** as finite numbers.
2. **Type II (Vertical Asymptote):** If $f$ is continuous on $(a, b]$ and unbounded near $a^+$, then $\displaystyle \int_a^b f(x)\,dx := \lim_{\varepsilon \to 0^+} \int_{a+\varepsilon}^b f(x)\,dx$. If a singularity lies at an interior point $c \in (a, b)$, split into $\int_a^c f + \int_c^b f$ and require **both** limits to converge independently.
\end{definition}

Never skip an interior singularity! For example, $\int_{-1}^1 \dfrac{dx}{x^2}$ **diverges** because $\lim_{\varepsilon \to 0^+} \int_\varepsilon^1 x^{-2}\,dx = \lim_{\varepsilon \to 0^+} \left(\dfrac{1}{\varepsilon} - 1\right) = +\infty$, whereas naive evaluation of $\left[-x^{-1}\right]_{-1}^1 = -2$ is completely wrong. Likewise, the symmetric **Cauchy Principal Value**
$$\mathrm{P.V.}\int_{-\infty}^{\infty} x\,dx = \lim_{R \to \infty} \int_{-R}^R x\,dx = 0$$
exists even though the improper integral $\int_{-\infty}^\infty x\,dx$ diverges ($\int_0^\infty x\,dx = +\infty$).`,
        },
        {
          id: '4-3-tests',
          heading: 'p-Integrals, Direct/Limit Comparison, and Absolute vs. Conditional Convergence',
          bodyTex: String.raw`Benchmark $p$-integrals classify power-law tails and singularities immediately:
$$\int_1^\infty \dfrac{dx}{x^p} \text{ converges} \iff p > 1, \qquad \int_0^1 \dfrac{dx}{x^p} \text{ converges} \iff p < 1.$$
Notice the opposite threshold: infinite tails require $p > 1$ (decay faster than $1/x$), whereas singularities at $x = 0$ require $p < 1$ (blowup slower than $1/x$). Notice $p = 1$ diverges in both regimes ($\ln x \to \pm\infty$).

\begin{theorem}[Comparison and Absolute Convergence Tests]
Let $f, g$ be continuous on $[a, \infty)$ (or $(a, b]$ with singularity at $a$).
1. **Direct Comparison:** If $0 \le f(x) \le g(x)$, then $\int g$ converges $\implies \int f$ converges, and $\int f$ diverges $\implies \int g$ diverges.
2. **Limit Comparison:** If $f(x), g(x) > 0$ and $\lim \dfrac{f(x)}{g(x)} = L \in (0, \infty)$ (at the improper endpoint), then $\int f$ and $\int g$ either **both converge** or **both diverge**.
3. **Absolute Convergence:** If $\int |f(x)|\,dx$ converges, then $\int f(x)\,dx$ converges and satisfies $\left|\int f(x)\,dx\right| \le \int |f(x)|\,dx$.
\end{theorem}

An integral $\int_a^\infty f(x)\,dx$ that converges while $\int_a^\infty |f(x)|\,dx$ diverges is **conditionally convergent**. The classic physical example (Dirichlet's integral) is $\int_1^\infty \dfrac{\sin x}{x}\,dx$: integrating by parts once produces a decaying $1/x^2$ integral, proving convergence, even though $\int_1^\infty \dfrac{|\sin x|}{x}\,dx = \infty$.`,
        },
        {
          id: '4-3-gaussian-gamma',
          heading: 'Gaussian Integral, Parameter Differentiation, and Radial Gamma Integrals',
          bodyTex: String.raw`Because $e^{-\alpha x^2}$ ($\alpha > 0$) has no elementary antiderivative, its improper integral $I_0(\alpha) = \int_{-\infty}^\infty e^{-\alpha x^2}\,dx$ is evaluated by squaring and converting to polar coordinates:
$$I_0(\alpha)^2 = \left(\int_{-\infty}^\infty e^{-\alpha x^2}\,dx\right)\left(\int_{-\infty}^\infty e^{-\alpha y^2}\,dy\right) = \int_0^{2\pi} d\theta \int_0^\infty e^{-\alpha r^2} r\,dr = 2\pi\left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha}.$$
Since $e^{-\alpha x^2} > 0$, taking the positive square root yields
$$I_0(\alpha) = \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}, \qquad \int_0^\infty e^{-\alpha x^2}\,dx = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha}}.$$

Differentiating under the integral sign with respect to the parameter $\alpha$ (Feynman's trick, justified by uniform exponential decay for $\alpha \ge \alpha_0 > 0$) produces every **even Gaussian moment** $I_{2n}(\alpha) = \int_{-\infty}^\infty x^{2n} e^{-\alpha x^2}\,dx = \left(-\dfrac{d}{d\alpha}\right)^n I_0(\alpha)$:
$$I_2(\alpha) = \dfrac{\sqrt{\pi}}{2\alpha^{3/2}}, \qquad I_4(\alpha) = \dfrac{3\sqrt{\pi}}{4\alpha^{5/2}}, \qquad I_{2n}(\alpha) = \dfrac{(2n - 1)!!}{2^n \alpha^{n + 1/2}}\sqrt{\pi}.$$
All odd moments $\int_{-\infty}^\infty x^{2n+1}e^{-\alpha x^2}\,dx$ equal $0$ by odd parity.

For hydrogenic radial wavefunctions on $[0, \infty)$, repeated IBP or parameter differentiation of $\int_0^\infty e^{-cr}\,dr = \dfrac{1}{c}$ ($c > 0$) gives the **radial Gamma integral**:
$$\int_0^\infty r^n e^{-cr}\,dr = \left(-\dfrac{d}{dc}\right)^n \left(\dfrac{1}{c}\right) = \dfrac{n!}{c^{n+1}} \qquad (n \in \mathbb{Z}_{\ge 0},\; c > 0),$$
which generalizes for non-integer exponents $s > -1$ to the Gamma function $\Gamma(s + 1) = \int_0^\infty t^s e^{-t}\,dt$, giving $\int_0^\infty r^s e^{-cr}\,dr = \dfrac{\Gamma(s + 1)}{c^{s + 1}}$.`,
        },
        {
          id: '4-3-quadrature',
          heading: "Midpoint, Trapezoidal, and Simpson's 1/3 Quadrature Rules with Error Bounds",
          bodyTex: String.raw`Partition $[a, b]$ into $n$ uniform panels of width $h = \dfrac{b - a}{n}$ with grid nodes $x_i = a + i h$ ($i = 0, 1, \dots, n$) and function values $y_i = f(x_i)$. Three standard composite rules approximate $I = \int_a^b f(x)\,dx$:
\begin{align*}
M_n &= h\sum_{i=1}^n f\!\left(\dfrac{x_{i-1} + x_i}{2}\right) && \text{(Midpoint Rule)}, \\
T_n &= \dfrac{h}{2}\Bigl(y_0 + 2y_1 + 2y_2 + \dots + 2y_{n-1} + y_n\Bigr) && \text{(Trapezoidal Rule)}, \\
S_n &= \dfrac{h}{3}\Bigl(y_0 + 4y_1 + 2y_2 + 4y_3 + \dots + 4y_{n-1} + y_n\Bigr) && \text{(Simpson's } \dfrac{1}{3} \text{ Rule, } n \text{ even)}.
\end{align*}

Notice that Simpson's rule equals the weighted average $S_{2m} = \dfrac{2M_m + T_m}{3}$, canceling the leading $\mathcal{O}(h^2)$ error of both rules! Explicitly, if $f$ has continuous derivatives on $[a, b]$ with bounds $K_2 = \max_{[a, b]} |f''(x)|$ and $K_4 = \max_{[a, b]} |f^{(4)}(x)|$, the quadrature remainders satisfy:
$$|I - M_n| \le \dfrac{(b - a)^3 K_2}{24 n^2}, \qquad |I - T_n| \le \dfrac{(b - a)^3 K_2}{12 n^2}, \qquad |I - S_n| \le \dfrac{(b - a)^5 K_4}{180 n^4}.$$
Thus $M_n$ and $T_n$ are exact for all linear functions and converge as $\mathcal{O}(h^2)$, while Simpson's rule is exact for all cubics ($K_4 = 0$) and converges at fourth order $\mathcal{O}(h^4)$.`,
        },
        {
          id: '4-3-arclength-rms',
          heading: 'Curve Arc Length, Mean Value, and Root-Mean-Square Physical Averages',
          bodyTex: String.raw`For a continuously differentiable curve $y = f(x)$ on $[a, b]$, summing Pythagorean chord lengths $\Delta s_i = \sqrt{(\Delta x)^2 + (\Delta y_i)^2} \approx \sqrt{1 + [f'(x_i^*)]^2}\,\Delta x$ gives the exact **arc length**:
$$s = \int_a^b \sqrt{1 + \bigl[f'(x)\bigr]^2}\,dx.$$
More generally, over an interval $[a, b]$ or normalized probability density $P(x)$ ($\int P(x)\,dx = 1$), the unweighted **mean**, **expectation value**, and **root-mean-square (RMS)** average of an observable $A(x)$ are:
$$\bar{f} = \dfrac{1}{b - a}\int_a^b f(x)\,dx, \qquad \langle A \rangle = \int A(x) P(x)\,dx, \qquad A_{\mathrm{rms}} = \sqrt{\langle A^2 \rangle}.$$
In thermodynamics and kinetics, $v_{\mathrm{rms}} = \sqrt{\langle v^2 \rangle}$ exceeds the mean speed $\langle v \rangle$ because the quadratic weight emphasizes the high-energy tail of the Maxwell-Boltzmann distribution.`,
        },
      ],
      visualId: 'calculus-improper-gaussian',
      workedExamples: [
        {
          id: 'ex-4-3-1',
          number: 'Example 4.3.1',
          title: String.raw`Hydrogen $1s$ Orbital Normalization, Mean Radius $\langle r \rangle$, and Variance`,
          promptTex: String.raw`The hydrogen $1s$ radial wavefunction is $R_{10}(r) = N e^{-r/a_0}$ ($r \in [0, \infty)$, Bohr radius $a_0 > 0$). Using the radial probability density $P_{1s}(r) = r^2 |R_{10}(r)|^2$, determine the normalization constant $N > 0$, $\langle r \rangle$, and $\Delta r = \sqrt{\langle r^2 \rangle - \langle r \rangle^2}$.`,
          solutionTex: String.raw`\textbf{Step 1: Normalize $\int_0^\infty r^2 |R_{10}(r)|^2\,dr = 1$.}
Using the radial Gamma formula $\int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}}$ with $n = 2$ and $c = \dfrac{2}{a_0}$:
$$1 = N^2 \int_0^\infty r^2 e^{-2r/a_0}\,dr = N^2 \dfrac{2!}{(2/a_0)^3} = N^2 \dfrac{a_0^3}{4} \implies N = \dfrac{2}{a_0^{3/2}}.$$

\textbf{Step 2: Compute $\langle r \rangle$ and $\langle r^2 \rangle$.}
With $P_{1s}(r) = \dfrac{4}{a_0^3} r^2 e^{-2r/a_0}$:
\begin{align*}
\langle r \rangle &= \dfrac{4}{a_0^3}\int_0^\infty r^3 e^{-2r/a_0}\,dr = \dfrac{4}{a_0^3}\cdot\dfrac{3!}{(2/a_0)^4} = \dfrac{4\cdot 6}{16}\,a_0 = \dfrac{3}{2}a_0, \\
\langle r^2 \rangle &= \dfrac{4}{a_0^3}\int_0^\infty r^4 e^{-2r/a_0}\,dr = \dfrac{4}{a_0^3}\cdot\dfrac{4!}{(2/a_0)^5} = \dfrac{4\cdot 24}{32}\,a_0^2 = 3a_0^2.
\end{align*}

\textbf{Step 3: Radial spread $\Delta r$.}
$$\Delta r = \sqrt{3a_0^2 - \dfrac{9}{4}a_0^2} = \dfrac{\sqrt{3}}{2}a_0 \approx 0.866\,a_0.$$`,
        },
        {
          id: 'ex-4-3-2',
          number: 'Example 4.3.2',
          title: String.raw`Type II Improper Integrals: Direct Limit vs. Limit Comparison Test`,
          promptTex: String.raw`Determine convergence and evaluate when convergent: (a) $\displaystyle \int_0^1 \dfrac{dx}{\sqrt{1 - x^2}}$ and (b) $\displaystyle \int_0^1 \dfrac{dx}{\sqrt{x} + x^2}$.`,
          solutionTex: String.raw`\textbf{Part (a): Type II singularity at $x = 1^-$.}
$$\int_0^1 \dfrac{dx}{\sqrt{1 - x^2}} = \lim_{b \to 1^-} \int_0^b \dfrac{dx}{\sqrt{1 - x^2}} = \lim_{b \to 1^-} \arcsin b = \dfrac{\pi}{2}.$$

\textbf{Part (b): Convergence by Limit Comparison near $x = 0^+$.}
Near $x = 0^+$, $x^2 \ll \sqrt{x}$, so compare $f(x) = \dfrac{1}{\sqrt{x} + x^2} > 0$ with $g(x) = \dfrac{1}{\sqrt{x}} = x^{-1/2}$:
$$\lim_{x \to 0^+} \dfrac{f(x)}{g(x)} = \lim_{x \to 0^+} \dfrac{\sqrt{x}}{\sqrt{x} + x^2} = \lim_{x \to 0^+} \dfrac{1}{1 + x^{3/2}} = 1 \in (0, \infty).$$
Because $\int_0^1 x^{-1/2}\,dx$ is a Type II $p$-integral with $p = \dfrac{1}{2} < 1$, it converges, and by the Limit Comparison Test $\int_0^1 \dfrac{dx}{\sqrt{x} + x^2}$ converges as well. (Explicitly, substituting $u = \sqrt{x}$ gives $\int_0^1 \dfrac{2\,du}{1 + u^3} < \infty$.)`,
        },
        {
          id: 'ex-4-3-3',
          number: 'Example 4.3.3',
          title: String.raw`Maxwell-Boltzmann Mean Speed $\langle v \rangle$ and RMS Speed $v_{\mathrm{rms}}$`,
          promptTex: String.raw`The 3D Maxwell-Boltzmann speed probability density is $f(v) = 4\pi\left(\dfrac{M}{2\pi RT}\right)^{3/2} v^2 e^{-Mv^2/(2RT)}$ on $[0, \infty)$. Verify $\int_0^\infty f(v)\,dv = 1$, and compute both $\langle v \rangle$ and $v_{\mathrm{rms}} = \sqrt{\langle v^2 \rangle}$.`,
          solutionTex: String.raw`\textbf{Step 1: Normalization check.}
Let $\alpha = \dfrac{M}{2RT} > 0$, so $f(v) = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2} v^2 e^{-\alpha v^2}$. Because $v^2 e^{-\alpha v^2}$ is even,
$$\int_0^\infty v^2 e^{-\alpha v^2}\,dv = \dfrac{1}{2}I_2(\alpha) = \dfrac{\sqrt{\pi}}{4\alpha^{3/2}}.$$
Multiplying by the prefactor gives $4\pi \left(\dfrac{\alpha}{\pi}\right)^{3/2}\cdot\dfrac{\sqrt{\pi}}{4\alpha^{3/2}} = 1$.

\textbf{Step 2: Mean speed $\langle v \rangle$.}
Substitute $u = \alpha v^2$ ($du = 2\alpha v\,dv$) in the odd-power integral:
$$\int_0^\infty v^3 e^{-\alpha v^2}\,dv = \dfrac{1}{2\alpha^2}\int_0^\infty u e^{-u}\,du = \dfrac{1}{2\alpha^2}.$$
Hence
$$\langle v \rangle = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2}\cdot\dfrac{1}{2\alpha^2} = \dfrac{2}{\sqrt{\pi\alpha}} = \sqrt{\dfrac{8RT}{\pi M}}.$$

\textbf{Step 3: Mean squared speed $\langle v^2 \rangle$ and $v_{\mathrm{rms}}$.}
Using $\int_0^\infty v^4 e^{-\alpha v^2}\,dv = \dfrac{1}{2}I_4(\alpha) = \dfrac{3\sqrt{\pi}}{8\alpha^{5/2}}$:
$$\langle v^2 \rangle = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2}\cdot\dfrac{3\sqrt{\pi}}{8\alpha^{5/2}} = \dfrac{3}{2\alpha} = \dfrac{3RT}{M} \implies v_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}.$$`,
        },
        {
          id: 'ex-4-3-4',
          number: 'Example 4.3.4',
          title: String.raw`Proving Conditional Convergence of the Dirichlet Tail $\int_1^\infty \dfrac{\sin x}{x}\,dx$`,
          promptTex: String.raw`Prove that $\displaystyle \int_1^\infty \dfrac{\sin x}{x}\,dx$ converges, whereas $\displaystyle \int_1^\infty \dfrac{|\sin x|}{x}\,dx$ diverges.`,
          solutionTex: String.raw`\textbf{Step 1: Convergence via integration by parts.}
For $R > 1$, take $u = \dfrac{1}{x}$ and $dv = \sin x\,dx$ ($du = -\dfrac{dx}{x^2}$, $v = -\cos x$):
$$\int_1^R \dfrac{\sin x}{x}\,dx = \left[-\dfrac{\cos x}{x}\right]_1^R - \int_1^R \dfrac{\cos x}{x^2}\,dx = \cos 1 - \dfrac{\cos R}{R} - \int_1^R \dfrac{\cos x}{x^2}\,dx.$$
As $R \to \infty$, $\left|\dfrac{\cos R}{R}\right| \le \dfrac{1}{R} \to 0$. Moreover, $\left|\dfrac{\cos x}{x^2}\right| \le \dfrac{1}{x^2}$, and $\int_1^\infty \dfrac{dx}{x^2} = 1 < \infty$ converges ($p = 2 > 1$), so by Direct Comparison and Absolute Convergence, $\int_1^\infty \dfrac{\cos x}{x^2}\,dx$ converges. Thus $\int_1^\infty \dfrac{\sin x}{x}\,dx$ converges.

\textbf{Step 2: Divergence of absolute integral.}
Because $0 \le |\sin x| \le 1$, we have $|\sin x| \ge \sin^2 x = \dfrac{1 - \cos(2x)}{2}$, so for any $R > 1$:
$$\int_1^R \dfrac{|\sin x|}{x}\,dx \ge \dfrac{1}{2}\int_1^R \dfrac{dx}{x} - \dfrac{1}{2}\int_1^R \dfrac{\cos(2x)}{x}\,dx = \dfrac{1}{2}\ln R - \dfrac{1}{2}\int_1^R \dfrac{\cos(2x)}{x}\,dx.$$
By the same IBP argument as Step 1, $\int_1^\infty \dfrac{\cos(2x)}{x}\,dx$ converges to a finite constant while $\dfrac{1}{2}\ln R \to \infty$, so $\int_1^\infty \dfrac{|\sin x|}{x}\,dx = +\infty$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'prob-4-3-1',
          number: '4.3.1',
          title: String.raw`Evaluating Doubly Infinite and Interior-Singularity Integrals`,
          difficulty: 'Foundational',
          promptTex: String.raw`Determine whether each improper integral converges or diverges, and evaluate if convergent:
(a) $\displaystyle \int_{-\infty}^{\infty} \dfrac{dx}{x^2 + 4x + 13}$,
(b) $\displaystyle \int_0^3 \dfrac{dx}{(x - 1)^{2/3}}$.`,
          hintTex: String.raw`Complete the square $x^2 + 4x + 13 = (x + 2)^2 + 9$ in (a); split at the interior singularity $x = 1$ in (b).`,
          solutionTex: String.raw`(a) Write $x^2 + 4x + 13 = (x + 2)^2 + 3^2$. Splitting at $c = -2$:
$$\int_{-\infty}^{\infty} \dfrac{dx}{(x+2)^2 + 9} = \lim_{R_1 \to -\infty} \left[\dfrac{1}{3}\arctan\!\left(\dfrac{x+2}{3}\right)\right]_{R_1}^{-2} + \lim_{R_2 \to \infty} \left[\dfrac{1}{3}\arctan\!\left(\dfrac{x+2}{3}\right)\right]_{-2}^{R_2} = \dfrac{1}{3}\left(\dfrac{\pi}{2} + \dfrac{\pi}{2}\right) = \dfrac{\pi}{3}.$$
(b) Split at $x = 1$:
$$\int_0^1 (x - 1)^{-2/3}\,dx + \int_1^3 (x - 1)^{-2/3}\,dx = \lim_{b \to 1^-} \Bigl[3(x - 1)^{1/3}\Bigr]_0^b + \lim_{a \to 1^+} \Bigl[3(x - 1)^{1/3}\Bigr]_a^3 = 3 + 3\cdot 2^{1/3},$$
so the integral converges to $3\bigl(1 + 2^{1/3}\bigr)$.`,
        },
        {
          id: 'prob-4-3-2',
          number: '4.3.2',
          title: String.raw`Gaussian Moments via Parameter Differentiation`,
          difficulty: 'Standard',
          promptTex: String.raw`Using $I_0(\alpha) = \displaystyle \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}$, differentiate with respect to $\alpha$ to evaluate $\displaystyle \int_{-\infty}^\infty (2x^4 + x^2) e^{-3x^2}\,dx$.`,
          solutionTex: String.raw`Differentiating $I_0(\alpha) = \pi^{1/2}\alpha^{-1/2}$ once and twice gives:
$$I_2(\alpha) = -\dfrac{d I_0}{d\alpha} = \dfrac{\sqrt{\pi}}{2}\alpha^{-3/2}, \qquad I_4(\alpha) = -\dfrac{d I_2}{d\alpha} = \dfrac{3\sqrt{\pi}}{4}\alpha^{-5/2}.$$
Evaluating at $\alpha = 3$:
$$\int_{-\infty}^\infty (2x^4 + x^2)e^{-3x^2}\,dx = 2 I_4(3) + I_2(3) = 2\left(\dfrac{3\sqrt{\pi}}{4\cdot 9\sqrt{3}}\right) + \dfrac{\sqrt{\pi}}{2\cdot 3\sqrt{3}} = \dfrac{\sqrt{\pi}}{6\sqrt{3}} + \dfrac{\sqrt{\pi}}{6\sqrt{3}} = \dfrac{\sqrt{\pi}}{3\sqrt{3}}.$$`,
        },
        {
          id: 'prob-4-3-3',
          number: '4.3.3',
          title: String.raw`Simpson's Quadrature vs. Trapezoidal Error Bounds`,
          difficulty: 'Standard',
          promptTex: String.raw`Approximate $I = \displaystyle \int_0^2 e^{-x^2}\,dx$ with $n = 4$ ($h = 0.5$) using both the Trapezoidal rule $T_4$ and Simpson's $\dfrac{1}{3}$ rule $S_4$ (keep at least $4$ decimal places), and determine the minimum even $n$ needed so the Simpson's rule error on $[0, 2]$ satisfies $|I - S_n| \le 10^{-4}$ given $\max_{[0, 2]} \left|\dfrac{d^4}{dx^4}e^{-x^2}\right| = 12$.`,
          solutionTex: String.raw`With $h = 0.5$, the nodes are $x_0 = 0, x_1 = 0.5, x_2 = 1.0, x_3 = 1.5, x_4 = 2.0$, giving
$$y_0 = 1, \quad y_1 = e^{-0.25} \approx 0.778801, \quad y_2 = e^{-1} \approx 0.367879, \quad y_3 = e^{-2.25} \approx 0.105399, \quad y_4 = e^{-4} \approx 0.018316.$$
Thus:
\begin{align*}
T_4 &= \dfrac{0.5}{2}\bigl[1 + 2(0.778801) + 2(0.367879) + 2(0.105399) + 0.018316\bigr] = 0.25(3.522474) \approx 0.8806, \\
S_4 &= \dfrac{0.5}{3}\bigl[1 + 4(0.778801) + 2(0.367879) + 4(0.105399) + 0.018316\bigr] = \dfrac{1}{6}(5.290878) \approx 0.8818.
\end{align*}
(The exact value is $\dfrac{\sqrt{\pi}}{2}\operatorname{erf}(2) \approx 0.88208$.) For the error bound with $K_4 = 12$ and $b - a = 2$:
$$|I - S_n| \le \dfrac{2^5 \cdot 12}{180 n^4} = \dfrac{384}{180 n^4} = \dfrac{32}{15 n^4} \le 10^{-4} \implies n^4 \ge \dfrac{320000}{15} \approx 21333.3 \implies n \ge 12.09.$$
Since $n$ must be even, $n = 14$ guarantees $|I - S_n| \le 10^{-4}$.`,
        },
        {
          id: 'prob-4-3-4',
          number: '4.3.4',
          title: String.raw`Catenary Arc Length and Comparison Thresholds`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Compute the exact arc length of the catenary $y = a\cosh\!\left(\dfrac{x}{a}\right)$ ($a > 0$) over $[-a, a]$.
(b) Prove that $\displaystyle \int_2^\infty \dfrac{dx}{x(\ln x)^p}$ converges if and only if $p > 1$.`,
          solutionTex: String.raw`(a) Here $y'(x) = \sinh(x/a)$, so $1 + [y'(x)]^2 = 1 + \sinh^2(x/a) = \cosh^2(x/a)$. Because $\cosh(x/a) > 0$,
$$s = \int_{-a}^{a} \cosh\!\left(\dfrac{x}{a}\right)dx = 2a\left[\sinh\!\left(\dfrac{x}{a}\right)\right]_0^a = 2a\sinh(1) = a\left(e - e^{-1}\right).$$
(b) Substitute $u = \ln x$, $du = \dfrac{dx}{x}$ ($x = 2 \implies u = \ln 2 > 0$, $x \to \infty \implies u \to \infty$):
$$\int_2^\infty \dfrac{dx}{x(\ln x)^p} = \int_{\ln 2}^\infty \dfrac{du}{u^p},$$
which is a shifted Type I $p$-integral converging if and only if $p > 1$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'p-Integral Convergence Thresholds',
          formulaTex: String.raw`\int_1^\infty \dfrac{dx}{x^p} \text{ converges} \iff p > 1, \qquad \int_0^1 \dfrac{dx}{x^p} \text{ converges} \iff p < 1`,
          conditionNote: String.raw`Opposite criteria for infinite tails vs. endpoint singularities; $p = 1$ diverges in both`,
        },
        {
          name: 'Gaussian Integral & Even Moments',
          formulaTex: String.raw`I_0(\alpha) = \int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}, \qquad I_{2n}(\alpha) = \left(-\dfrac{d}{d\alpha}\right)^n I_0(\alpha) = \dfrac{(2n-1)!!}{2^n \alpha^{n+1/2}}\sqrt{\pi}`,
          conditionNote: String.raw`Requires $\alpha > 0$; odd moments vanish by antisymmetry on $(-\infty, \infty)$`,
        },
        {
          name: 'Radial Exponential / Gamma Integral',
          formulaTex: String.raw`\int_0^\infty r^n e^{-cr}\,dr = \dfrac{n!}{c^{n+1}} \qquad \left(\text{generally } \dfrac{\Gamma(s+1)}{c^{s+1}}\right)`,
          conditionNote: String.raw`Valid for $c > 0$ and $n \in \mathbb{Z}_{\ge 0}$ (or real $s > -1$); central to radial orbitals`,
        },
        {
          name: 'Trapezoidal & Simpson Quadrature Rules',
          formulaTex: String.raw`T_n = \dfrac{h}{2}\!\left(y_0 + 2\sum_{i=1}^{n-1} y_i + y_n\right), \qquad S_n = \dfrac{h}{3}\!\left(y_0 + 4y_1 + 2y_2 + \dots + 4y_{n-1} + y_n\right)`,
          conditionNote: String.raw`Panel width $h = \dfrac{b-a}{n}$; Simpson's $\dfrac{1}{3}$ requires even $n$ and achieves $\mathcal{O}(h^4)$ accuracy`,
        },
        {
          name: 'Quadrature Error Bounds',
          formulaTex: String.raw`|I - T_n| \le \dfrac{(b-a)^3 K_2}{12n^2}, \qquad |I - S_n| \le \dfrac{(b-a)^5 K_4}{180n^4}`,
          conditionNote: String.raw`$K_2 = \max_{[a,b]} |f''(x)|$ and $K_4 = \max_{[a,b]} |f^{(4)}(x)|$`,
        },
        {
          name: 'Curve Arc Length & RMS Average',
          formulaTex: String.raw`s = \int_a^b \sqrt{1 + \bigl[f'(x)\bigr]^2}\,dx, \qquad A_{\mathrm{rms}} = \sqrt{\langle A^2 \rangle}`,
          conditionNote: String.raw`Valid for $C^1$ curves; RMS weight emphasizes high-magnitude tails`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the Fundamental Theorem directly across an interior vertical asymptote (such as $\int_{-1}^1 x^{-2}\,dx = -2$ instead of splitting at $x = 0$ and recognizing divergence).`,
        String.raw`Equating $\int_{-\infty}^\infty f(x)\,dx$ with the symmetric Cauchy Principal Value $\lim_{R\to\infty}\int_{-R}^R f(x)\,dx$; genuine convergence requires independent left and right limits.`,
        String.raw`Applying the $p$-integral test backward by assuming $\int_0^1 x^{-2}\,dx$ converges or $\int_1^\infty x^{-1/2}\,dx$ converges.`,
        String.raw`Using Simpson's $\dfrac{1}{3}$ rule with an odd number of subintervals $n$, or confusing the number of panels $n$ with the number of nodes $n + 1$.`,
      ],
    },
    {
      id: '4-4',
      chapterNumber: 4,
      sectionCode: '4.4',
      title: 'Parametric Curves, Polar Integration, Shells, and Coordinate Elements',
      status: 'published',
      estimatedMinutes: 45,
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
          context: 'Cylindrical and spherical integration for moments of inertia and equipartition phase spaces.',
        },
      ],
      learningObjectives: [
        String.raw`Compute tangent slopes, second derivatives, curvature $\kappa$, arc length, and enclosed area for parametric curves $\bigl(x(t), y(t)\bigr)$.`,
        String.raw`Evaluate polar areas $A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta$, radial tangent angles, rose-petal symmetries, and polar arc lengths without double-counting loops.`,
        String.raw`Compute volumes and surface areas of revolution using disks/washers, cylindrical shells, plane centroids, and Pappus's Theorems.`,
        String.raw`Set up and integrate physical masses and moments of inertia using polar ($dA = r\,dr\,d\theta$), cylindrical ($dV = r\,dr\,d\theta\,dz$), and spherical ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$) elements.`,
      ],
      overviewTex: String.raw`Physical geometries rarely align with Cartesian axes alone. Cycloids, reaction-path trajectories, polar atomic orbital lobes $Y_{\ell m}(\theta, \phi)$, axisymmetric rotors, and spherical shells are most naturally described in parametric, polar, cylindrical, and spherical coordinates.

This section derives differential geometry along parametric and polar curves, contrasts perpendicular disk/washer slicing with parallel cylindrical shells and Pappus's centroid theorems, and establishes the polar, cylindrical, and spherical integration elements that carry directly into multivariable calculus and quantum chemistry.`,
      lectureBlocks: [
        {
          id: '4-4-parametric',
          heading: 'Parametric Calculus, Curvature, Arc Length, and Green’s Area Formula',
          bodyTex: String.raw`A plane curve traced by smooth functions $x = x(t)$, $y = y(t)$ ($t \in [t_1, t_2]$) has tangent slope and concavity given by the Chain Rule:
$$\dfrac{dy}{dx} = \dfrac{y'(t)}{x'(t)} \qquad \bigl(x'(t) \neq 0\bigr), \qquad \dfrac{d^2 y}{dx^2} = \dfrac{\dfrac{d}{dt}\!\left(\dfrac{dy}{dx}\right)}{x'(t)} = \dfrac{x'(t)y''(t) - y'(t)x''(t)}{\bigl[x'(t)\bigr]^3}.$$
Notice carefully that $\dfrac{d^2 y}{dx^2}$ is **not** $\dfrac{y''(t)}{x''(t)}$. Vertical tangents occur where $x'(t) = 0$ and $y'(t) \neq 0$; horizontal tangents occur where $y'(t) = 0$ and $x'(t) \neq 0$.

The **parametric arc length** element is $ds = \sqrt{[x'(t)]^2 + [y'(t)]^2}\,dt$, and the **curvature** $\kappa = \left|\dfrac{d\phi}{ds}\right|$ measuring how rapidly the unit tangent turns per unit arc length is
$$s = \int_{t_1}^{t_2} \sqrt{\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2}\,dt, \qquad \kappa(t) = \dfrac{|x'(t)y''(t) - y'(t)x''(t)|}{\Bigl(\bigl[x'(t)\bigr]^2 + \bigl[y'(t)\bigr]^2\Bigr)^{3/2}}.$$
For a positively (counterclockwise) oriented simple closed parametric loop, Green's area formula computes the enclosed area without solving for $y(x)$:
$$A = \dfrac{1}{2}\int_{t_1}^{t_2} \bigl(x(t)y'(t) - y(t)x'(t)\bigr)\,dt.$$`,
        },
        {
          id: '4-4-polar',
          heading: 'Polar Coordinates, Radial Tangent Angle, Sector Area, and Rose Curves',
          bodyTex: String.raw`Polar coordinates $(r, \theta)$ relate to Cartesian coordinates via $x(\theta) = r(\theta)\cos\theta$ and $y(\theta) = r(\theta)\sin\theta$. Differentiating with respect to $\theta$ gives the Cartesian slope
$$\dfrac{dy}{dx} = \dfrac{r'(\theta)\sin\theta + r(\theta)\cos\theta}{r'(\theta)\cos\theta - r(\theta)\sin\theta}.$$
More transparently, let $\psi$ be the angle between the position vector $\mathbf{r}$ and the curve tangent. Comparing $dr$ along the radial direction with $r\,d\theta$ perpendicular to $\mathbf{r}$ gives the **radial tangent formula**:
$$\tan\psi = \dfrac{r(\theta)}{dr/d\theta}.$$

Partitioning an angular sweep $[\theta_1, \theta_2]$ into thin circular wedges of radius $r(\theta)$ and central angle $d\theta$ yields sectors of area $dA = \dfrac{1}{2}r^2\,d\theta$ and hypotenuse $ds = \sqrt{(dr)^2 + (r\,d\theta)^2}$:
$$A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta, \qquad s = \int_{\theta_1}^{\theta_2} \sqrt{r(\theta)^2 + \bigl[r'(\theta)\bigr]^2}\,d\theta.$$
Always check the **fundamental period and sign changes** of $r(\theta)$ before choosing $[\theta_1, \theta_2]$:
- $r = 2a\cos\theta$ traces a circle of radius $a$ once on $[0, \pi]$ (area $\pi a^2$), not $[0, 2\pi]$.
- Rose curves $r = a\cos(n\theta)$ have $n$ petals when $n$ is **odd** (traced once on $[0, \pi]$) and $2n$ petals when $n$ is **even** (traced once on $[0, 2\pi]$). Solving $r(\theta) = 0$ isolates a single petal cleanly.`,
        },
        {
          id: '4-4-revolution',
          heading: 'Volumes & Surface Areas of Revolution: Disks, Washers, and Cylindrical Shells',
          bodyTex: String.raw`Revolving a planar region around an axis generates solids whose volumes can be sliced either **perpendicularly** or **coaxially**:
1. **Disk / Washer Method (Slices perpendicular to the axis):** Revolving the region between outer radius $R(x)$ and inner radius $r(x) \ge 0$ about the $x$-axis over $[a, b]$ yields cross-sectional area $\pi\bigl(R(x)^2 - r(x)^2\bigr)$:
$$V = \pi\int_a^b \Bigl(\bigl[R(x)\bigr]^2 - \bigl[r(x)\bigr]^2\Bigr)\,dx.$$
2. **Cylindrical Shell Method (Shells parallel to the axis):** Revolving the vertical strip of height $h(r)$ and thickness $dr$ at distance $r \ge 0$ around the $y$-axis generates a thin hollow cylinder of circumference $2\pi r$, height $h(r)$, and volume $dV = 2\pi r\,h(r)\,dr$:
$$V = 2\pi\int_a^b r\,h(r)\,dr \qquad (0 \le a \le r \le b).$$
Shells are especially valuable when solving $y = f(x)$ for $x(y)$ is awkward or multivalued.
3. **Surface Area of Revolution:** Revolving an arc element $ds$ at radius $y \ge 0$ around the $x$-axis sweeps out a frustum band of circumference $2\pi y$ and slant width $ds$, giving
$$S = 2\pi\int y\,ds = 2\pi\int_a^b f(x)\sqrt{1 + \bigl[f'(x)\bigr]^2}\,dx.$$`,
        },
        {
          id: '4-4-pappus',
          heading: 'Plane Centroids and the Theorems of Pappus-Guldinus',
          bodyTex: String.raw`For a uniform lamina of area $A$ bounded between $y_{\mathrm{low}}(x)$ and $y_{\mathrm{high}}(x)$ on $[a, b]$, the geometric **centroid** $(\bar{x}, \bar{y})$ averages the coordinates over the region:
$$\bar{x} = \dfrac{1}{A}\int_a^b x\bigl(y_{\mathrm{high}}(x) - y_{\mathrm{low}}(x)\bigr)\,dx, \qquad \bar{y} = \dfrac{1}{A}\int_a^b \dfrac{1}{2}\bigl(y_{\mathrm{high}}(x)^2 - y_{\mathrm{low}}(x)^2\bigr)\,dx.$$
Similarly, a wire of total length $L$ has centroid coordinate $\bar{y}_L = \dfrac{1}{L}\int y\,ds$.

\begin{theorem}[Theorems of Pappus-Guldinus]
Let a plane curve of length $L$ (or a plane region of area $A$) lie entirely on one side of a coplanar axis in its plane.
1. **Surface Area:** Revolving the curve completely around the axis sweeps out surface area $S = 2\pi\,\bar{y}_L\,L$, where $\bar{y}_L$ is the distance from the curve's centroid to the axis.
2. **Volume:** Revolving the region completely around the axis sweeps out volume $V = 2\pi\,\bar{y}_A\,A$, where $\bar{y}_A$ is the distance from the region's centroid to the axis.
\end{theorem}

\begin{proof}
Align the axis of revolution with the $x$-axis so the curve or region lies in $y \ge 0$. Comparing $S = 2\pi\int y\,ds$ directly with $\bar{y}_L L = \int y\,ds$ proves $S = 2\pi \bar{y}_L L$. Likewise, comparing the washer volume $V = \pi\int_a^b (y_{\mathrm{high}}^2 - y_{\mathrm{low}}^2)\,dx$ with $2\pi \bar{y}_A A = 2\pi\int_a^b \dfrac{1}{2}(y_{\mathrm{high}}^2 - y_{\mathrm{low}}^2)\,dx$ proves $V = 2\pi \bar{y}_A A$.
\end{proof}

Pappus's theorems work in both directions: knowing the centroid gives torus volumes and areas in one line, while knowing the sphere's volume or surface area immediately yields the centroid of a semicircular disk ($\bar{y} = \dfrac{4a}{3\pi}$) and semicircular arc ($\bar{y} = \dfrac{2a}{\pi}$).`,
        },
        {
          id: '4-4-elements',
          heading: 'Polar, Cylindrical, and Spherical Coordinate Elements and Moments of Inertia',
          bodyTex: String.raw`In two and three dimensions, curved coordinate cells widen with radius, introducing exact Jacobian scale factors:
\begin{align*}
\text{Polar Area:} \qquad dA &= r\,dr\,d\theta && (r \ge 0,\; 0 \le \theta < 2\pi), \\
\text{Cylindrical Volume:} \qquad dV_{\mathrm{cyl}} &= r\,dr\,d\theta\,dz && (r \ge 0,\; 0 \le \theta < 2\pi,\; z \in \mathbb{R}), \\
\text{Spherical Volume:} \qquad dV_{\mathrm{sph}} &= r^2\sin\theta\,dr\,d\theta\,d\phi && (r \ge 0,\; 0 \le \theta \le \pi,\; 0 \le \phi < 2\pi).
\end{align*}
Here $\theta$ is the polar colatitude measured from the $+z$-axis ($\int_0^\pi \sin\theta\,d\theta = 2$) and $\phi$ is the azimuth in the $xy$-plane ($\int_0^{2\pi} d\phi = 2\pi$), so integrating over all angles gives the total solid angle $\Omega = 4\pi$ steradians and radial shell volume $4\pi r^2\,dr$.

For any rigid molecule or body of density $\rho(\mathbf{r})$, total mass and **axial moment of inertia** about an axis at perpendicular distance $r_\perp$ are
$$M = \int \rho\,dV, \qquad I_{\mathrm{axis}} = \int r_\perp^2\,\rho\,dV,$$
where $r_\perp = r$ about the cylindrical $z$-axis and $r_\perp = r\sin\theta$ about the $z$-axis in spherical coordinates.`,
        },
      ],
      visualId: 'calculus-polar-cylindrical',
      workedExamples: [
        {
          id: 'ex-4-4-1',
          number: 'Example 4.4.1',
          title: String.raw`Cardioid Polar Area, Full Perimeter, and Vertical/Horizontal Tangents`,
          promptTex: String.raw`For the cardioid $r(\theta) = a(1 + \cos\theta)$ ($a > 0$, $0 \le \theta \le 2\pi$), compute: (a) the enclosed area $A$, (b) the full perimeter arc length $s$, and (c) all angles $\theta \in [0, 2\pi)$ where the tangent is horizontal or vertical.`,
          solutionTex: String.raw`\textbf{Part (a): Enclosed area.}
The cardioid traces its boundary once on $[0, 2\pi]$ without self-overlap:
$$A = \dfrac{1}{2}\int_0^{2\pi} a^2(1 + \cos\theta)^2\,d\theta = \dfrac{a^2}{2}\int_0^{2\pi} \left(1 + 2\cos\theta + \dfrac{1 + \cos 2\theta}{2}\right)d\theta.$$
All pure cosine integrals over $[0, 2\pi]$ vanish, leaving $A = \dfrac{a^2}{2}\left(\dfrac{3}{2}\cdot 2\pi\right) = \dfrac{3}{2}\pi a^2$.

\textbf{Part (b): Full perimeter arc length.}
With $r'(\theta) = -a\sin\theta$:
$$r^2 + (r')^2 = a^2\bigl(1 + 2\cos\theta + \cos^2\theta + \sin^2\theta\bigr) = 2a^2(1 + \cos\theta) = 4a^2\cos^2\!\left(\dfrac{\theta}{2}\right).$$
By symmetry over $[0, \pi]$ (where $\cos(\theta/2) \ge 0$), double the half-perimeter:
$$s = 2\int_0^\pi 2a\cos\!\left(\dfrac{\theta}{2}\right)d\theta = 4a\left[2\sin\!\left(\dfrac{\theta}{2}\right)\right]_0^\pi = 8a.$$

\textbf{Part (c): Horizontal and vertical tangents.}
From $y = a(1 + \cos\theta)\sin\theta$ and $x = a(1 + \cos\theta)\cos\theta$:
\begin{align*}
\dfrac{dy}{d\theta} &= a\bigl(\cos\theta + \cos 2\theta\bigr) = a(2\cos\theta - 1)(\cos\theta + 1), \\
\dfrac{dx}{d\theta} &= -a\bigl(\sin\theta + \sin 2\theta\bigr) = -a\sin\theta(1 + 2\cos\theta).
\end{align*}
- **Horizontal tangents** ($\dfrac{dy}{d\theta} = 0$, $\dfrac{dx}{d\theta} \neq 0$): $\cos\theta = \dfrac{1}{2} \implies \theta = \dfrac{\pi}{3}, \dfrac{5\pi}{3}$ (at $\theta = \pi$, both derivatives vanish at the cusp).
- **Vertical tangents** ($\dfrac{dx}{d\theta} = 0$, $\dfrac{dy}{d\theta} \neq 0$): $\sin\theta = 0$ ($\theta = 0$) and $\cos\theta = -\dfrac{1}{2}$ ($\theta = \dfrac{2\pi}{3}, \dfrac{4\pi}{3}$).`,
        },
        {
          id: 'ex-4-4-2',
          number: 'Example 4.4.2',
          title: String.raw`Cylindrical Integration for Volume and Moment of Inertia`,
          promptTex: String.raw`A solid homogeneous right circular cylinder of uniform density $\rho$, radius $R$, and height $H$ has total mass $M$. Using $dV = r\,dr\,d\theta\,dz$, compute $V$ and prove $I_z = \dfrac{1}{2}MR^2$.`,
          solutionTex: String.raw`\textbf{Step 1: Volume $V$ and mass $M$.}
Integrating $dV = r\,dr\,d\theta\,dz$ over $r \in [0, R]$, $\theta \in [0, 2\pi]$, $z \in [0, H]$:
$$V = \left(\int_0^{2\pi} d\theta\right)\left(\int_0^H dz\right)\left(\int_0^R r\,dr\right) = (2\pi)(H)\left(\dfrac{R^2}{2}\right) = \pi R^2 H, \qquad M = \rho\pi R^2 H.$$

\textbf{Step 2: Axial moment of inertia $I_z$.}
Because $r_\perp = r$ everywhere from the $z$-axis:
$$I_z = \int r^2 \rho\,dV = \rho(2\pi)(H)\int_0^R r^3\,dr = 2\pi\rho H\left(\dfrac{R^4}{4}\right) = \dfrac{1}{2}(\rho\pi R^2 H)R^2 = \dfrac{1}{2}MR^2.$$`,
        },
        {
          id: 'ex-4-4-3',
          number: 'Example 4.4.3',
          title: String.raw`Paraboloid Volume via Cylindrical Shells vs. Cylindrical Coordinates`,
          promptTex: String.raw`Find the volume $V$ of the paraboloid enclosed between $z = H\left(1 - \dfrac{r^2}{R^2}\right)$ and the plane $z = 0$ ($R, H > 0$) by both (a) cylindrical shells and (b) 3D cylindrical integration.`,
          solutionTex: String.raw`\textbf{Method (a): Cylindrical shells.}
At radial distance $r \in [0, R]$, the vertical shell height is $h(r) = H\left(1 - \dfrac{r^2}{R^2}\right)$:
$$V = 2\pi\int_0^R r\,H\left(1 - \dfrac{r^2}{R^2}\right)dr = 2\pi H\left[\dfrac{r^2}{2} - \dfrac{r^4}{4R^2}\right]_0^R = 2\pi H\left(\dfrac{R^2}{2} - \dfrac{R^2}{4}\right) = \dfrac{1}{2}\pi R^2 H.$$

\textbf{Method (b): Cylindrical coordinate element $dV = r\,dr\,d\theta\,dz$.}
$$V = \int_0^{2\pi} d\theta \int_0^R \left(\int_0^{H(1 - r^2/R^2)} dz\right) r\,dr = 2\pi\int_0^R H\left(1 - \dfrac{r^2}{R^2}\right)r\,dr = \dfrac{1}{2}\pi R^2 H.$$
The paraboloid fills exactly half the volume of the circumscribing cylinder.`,
        },
        {
          id: 'ex-4-4-4',
          number: 'Example 4.4.4',
          title: String.raw`Torus Volume and Area via Pappus and Spherical Moment of Inertia`,
          promptTex: String.raw`(a) A circle of radius $a$ centered at $(R, 0)$ ($0 < a < R$) is revolved around the $y$-axis to form a torus. Use Pappus's theorems to compute its surface area $S$ and volume $V$.
(b) Using spherical coordinates $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, prove that a uniform solid sphere of mass $M$ and radius $R$ has moment of inertia $I_z = \dfrac{2}{5}MR^2$.`,
          solutionTex: String.raw`\textbf{Part (a): Torus via Pappus-Guldinus.}
The circle has perimeter $L = 2\pi a$ and disk area $A = \pi a^2$. By symmetry, the centroid of both the circle and the disk lies at the center $(R, 0)$, at distance $\bar{x} = R$ from the $y$-axis. Therefore:
$$S = 2\pi \bar{x} L = 2\pi R(2\pi a) = 4\pi^2 R a, \qquad V = 2\pi \bar{x} A = 2\pi R(\pi a^2) = 2\pi^2 R a^2.$$

\textbf{Part (b): Spherical moment of inertia.}
Here $M = \dfrac{4}{3}\pi\rho R^3$ and the perpendicular distance to the $z$-axis is $r_\perp = r\sin\theta$, so $r_\perp^2 = r^2\sin^2\theta$:
$$I_z = \rho \int_0^{2\pi} d\phi \int_0^\pi \sin^3\theta\,d\theta \int_0^R r^4\,dr.$$
Substituting $u = \cos\theta$ gives $\int_0^\pi (1 - \cos^2\theta)\sin\theta\,d\theta = \int_{-1}^1 (1 - u^2)\,du = \dfrac{4}{3}$. Hence:
$$I_z = \rho(2\pi)\left(\dfrac{4}{3}\right)\left(\dfrac{R^5}{5}\right) = \dfrac{8}{15}\pi\rho R^5 = \dfrac{2}{5}\left(\dfrac{4}{3}\pi\rho R^3\right)R^2 = \dfrac{2}{5}MR^2.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'prob-4-4-1',
          number: '4.4.1',
          title: String.raw`Cycloid Slope, Concavity, and Enclosed Area`,
          difficulty: 'Foundational',
          promptTex: String.raw`One arch of a cycloid is given by $x(t) = a(t - \sin t)$, $y(t) = a(1 - \cos t)$ for $t \in [0, 2\pi]$ ($a > 0$). Compute $\dfrac{dy}{dx}$, $\dfrac{d^2y}{dx^2}$ at $t = \dfrac{\pi}{2}$, the arc length $s$, and the area under one arch.`,
          solutionTex: String.raw`Differentiating gives $x'(t) = a(1 - \cos t)$ and $y'(t) = a\sin t$. Thus
$$\dfrac{dy}{dx} = \dfrac{\sin t}{1 - \cos t} = \cot\!\left(\dfrac{t}{2}\right), \qquad \dfrac{d^2 y}{dx^2} = \dfrac{\dfrac{d}{dt}\bigl[\cot(t/2)\bigr]}{a(1 - \cos t)} = \dfrac{-\dfrac{1}{2}\csc^2(t/2)}{2a\sin^2(t/2)} = -\dfrac{1}{4a\sin^4(t/2)}.$$
At $t = \dfrac{\pi}{2}$, $\dfrac{dy}{dx} = 1$ and $\dfrac{d^2y}{dx^2} = -\dfrac{1}{4a(1/\sqrt{2})^4} = -\dfrac{1}{a}$.
For arc length, $[x'(t)]^2 + [y'(t)]^2 = 2a^2(1 - \cos t) = 4a^2\sin^2(t/2)$, so
$$s = \int_0^{2\pi} 2a\sin\!\left(\dfrac{t}{2}\right)dt = 2a\left[-2\cos\!\left(\dfrac{t}{2}\right)\right]_0^{2\pi} = 8a.$$
For area under one arch ($y \ge 0$):
$$A = \int_0^{2\pi} y(t)x'(t)\,dt = a^2\int_0^{2\pi} (1 - \cos t)^2\,dt = a^2\int_0^{2\pi}\left(1 - 2\cos t + \dfrac{1 + \cos 2t}{2}\right)dt = 3\pi a^2.$$`,
        },
        {
          id: 'prob-4-4-2',
          number: '4.4.2',
          title: String.raw`Four-Leaf Rose Area and Intersection Region`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) Compute the total area enclosed by all four petals of the rose $r = a\cos(2\theta)$ ($a > 0$).
(b) Compute the area inside $r = 3\sin\theta$ and outside $r = 1 + \sin\theta$.`,
          hintTex: String.raw`For (a), one petal lies on $-\dfrac{\pi}{4} \le \theta \le \dfrac{\pi}{4}$. For (b), solve $3\sin\theta = 1 + \sin\theta$ for intersection angles.`,
          solutionTex: String.raw`(a) Since $\cos(2\theta) = 0$ at $\theta = \pm\dfrac{\pi}{4}$, one petal spans $\left[-\dfrac{\pi}{4}, \dfrac{\pi}{4}\right]$ and all four petals have equal area:
$$A = 4\cdot\dfrac{1}{2}\int_{-\pi/4}^{\pi/4} a^2\cos^2(2\theta)\,d\theta = 2a^2\int_{-\pi/4}^{\pi/4}\dfrac{1 + \cos(4\theta)}{2}\,d\theta = a^2\left[\theta + \dfrac{\sin(4\theta)}{4}\right]_{-\pi/4}^{\pi/4} = \dfrac{\pi a^2}{2}.$$
(b) Setting $3\sin\theta = 1 + \sin\theta$ gives $\sin\theta = \dfrac{1}{2} \implies \theta = \dfrac{\pi}{6}, \dfrac{5\pi}{6}$. On $\left[\dfrac{\pi}{6}, \dfrac{5\pi}{6}\right]$, $3\sin\theta \ge 1 + \sin\theta$:
\begin{align*}
A &= \dfrac{1}{2}\int_{\pi/6}^{5\pi/6} \Bigl(9\sin^2\theta - (1 + 2\sin\theta + \sin^2\theta)\Bigr)\,d\theta = \int_{\pi/6}^{\pi/2} \bigl(8\sin^2\theta - 2\sin\theta - 1\bigr)\,d\theta \\
  &= \int_{\pi/6}^{\pi/2} \bigl(3 - 4\cos(2\theta) - 2\sin\theta\bigr)\,d\theta = \Bigl[3\theta - 2\sin(2\theta) + 2\cos\theta\Bigr]_{\pi/6}^{\pi/2} \\
  &= \dfrac{3\pi}{2} - \left(\dfrac{\pi}{2} - \sqrt{3} + \sqrt{3}\right) = \pi.
\end{align*}`,
        },
        {
          id: 'prob-4-4-3',
          number: '4.4.3',
          title: String.raw`Shells, Surface Area of Revolution, and Centroid of a Semicircle`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) Compute the volume generated by revolving the region under $y = x - x^2$ on $[0, 1]$ around the $y$-axis using cylindrical shells.
(b) Use Pappus's volume theorem and $V_{\mathrm{sphere}} = \dfrac{4}{3}\pi R^3$ to derive the centroid $\bar{y}$ of a semicircular disk of radius $R$ resting on the $x$-axis.`,
          solutionTex: String.raw`(a) For $x \in [0, 1]$, a shell at radius $r = x$ has height $h(x) = x - x^2$:
$$V = 2\pi\int_0^1 x(x - x^2)\,dx = 2\pi\left[\dfrac{x^3}{3} - \dfrac{x^4}{4}\right]_0^1 = 2\pi\left(\dfrac{1}{3} - \dfrac{1}{4}\right) = \dfrac{\pi}{6}.$$
(b) Revolving the upper semicircular disk of area $A = \dfrac{1}{2}\pi R^2$ around the $x$-axis produces the full sphere of volume $V = \dfrac{4}{3}\pi R^3$. By Pappus's theorem $V = 2\pi \bar{y} A$:
$$\dfrac{4}{3}\pi R^3 = 2\pi \bar{y}\left(\dfrac{1}{2}\pi R^2\right) = \pi^2 R^2 \bar{y} \implies \bar{y} = \dfrac{4R}{3\pi}.$$`,
        },
        {
          id: 'prob-4-4-4',
          number: '4.4.4',
          title: String.raw`Hollow Rotor Inertia and Polar Gaussian Limit`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) A uniform annular cylinder (hollow rotor) of mass $M$, density $\rho$, inner radius $R_1$, outer radius $R_2$ ($0 < R_1 < R_2$), and height $H$ is integrated with $dV = r\,dr\,d\theta\,dz$. Prove $I_z = \dfrac{1}{2}M(R_1^2 + R_2^2)$.
(b) Using polar coordinates, evaluate $\displaystyle \iint_{x^2+y^2 \le R^2} (x^2 + y^2)e^{-\alpha(x^2+y^2)}\,dx\,dy$ ($\alpha > 0$) and find its limit as $R \to \infty$.`,
          solutionTex: String.raw`(a) The volume is $V = \int_0^{2\pi}d\theta\int_0^H dz\int_{R_1}^{R_2} r\,dr = \pi H(R_2^2 - R_1^2)$, so $M = \rho\pi H(R_2^2 - R_1^2)$. Then
$$I_z = \rho(2\pi H)\int_{R_1}^{R_2} r^3\,dr = \dfrac{1}{2}\rho\pi H(R_2^4 - R_1^4) = \dfrac{1}{2}\rho\pi H(R_2^2 - R_1^2)(R_2^2 + R_1^2) = \dfrac{1}{2}M(R_1^2 + R_2^2).$$
(b) Setting $x^2 + y^2 = r^2$ and $dx\,dy = r\,dr\,d\theta$:
$$\int_0^{2\pi} d\theta \int_0^R r^3 e^{-\alpha r^2}\,dr.$$
Let $u = \alpha r^2$ ($r^2\,dr \cdot r\,dr$: $r^3\,dr = \dfrac{u}{2\alpha^2}du$, limits $0$ to $\alpha R^2$), and integrate by parts:
$$2\pi\cdot\dfrac{1}{2\alpha^2}\int_0^{\alpha R^2} u e^{-u}\,du = \dfrac{\pi}{\alpha^2}\Bigl[-(u+1)e^{-u}\Bigr]_0^{\alpha R^2} = \dfrac{\pi}{\alpha^2}\Bigl[1 - (\alpha R^2 + 1)e^{-\alpha R^2}\Bigr] \xrightarrow{R \to \infty} \dfrac{\pi}{\alpha^2}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Parametric Slope, Concavity, Curvature & Arc Length',
          formulaTex: String.raw`\dfrac{dy}{dx} = \dfrac{y'}{x'}, \quad \dfrac{d^2y}{dx^2} = \dfrac{x'y'' - y'x''}{(x')^3}, \quad \kappa = \dfrac{|x'y'' - y'x''|}{\bigl[(x')^2 + (y')^2\bigr]^{3/2}}, \quad ds = \sqrt{(x')^2 + (y')^2}\,dt`,
          conditionNote: String.raw`Requires $x'(t) \neq 0$ for Cartesian derivatives; valid along regular smooth curves`,
        },
        {
          name: 'Polar Area, Radial Angle & Arc Length',
          formulaTex: String.raw`A = \dfrac{1}{2}\int_{\theta_1}^{\theta_2} r(\theta)^2\,d\theta, \quad \tan\psi = \dfrac{r}{dr/d\theta}, \quad s = \int_{\theta_1}^{\theta_2}\sqrt{r^2 + (r')^2}\,d\theta`,
          conditionNote: String.raw`Check curve periodicity and $r(\theta) = 0$ roots so loops are not double-counted`,
        },
        {
          name: 'Disk/Washer, Cylindrical Shells & Surface Area',
          formulaTex: String.raw`V_{\mathrm{washer}} = \pi\int_a^b (R^2 - r^2)\,dx, \quad V_{\mathrm{shell}} = 2\pi\int_a^b r\,h(r)\,dr, \quad S = 2\pi\int y\,ds`,
          conditionNote: String.raw`Washer slices perpendicular to axis; shell slices parallel ($0 \le a \le r \le b$)`,
        },
        {
          name: 'Theorems of Pappus-Guldinus',
          formulaTex: String.raw`S = 2\pi \bar{y}_L L, \qquad V = 2\pi \bar{y}_A A`,
          conditionNote: String.raw`Curve or region must lie entirely on one side of the coplanar axis at centroid distance $\bar{y}$`,
        },
        {
          name: 'Polar & Cylindrical Coordinate Elements',
          formulaTex: String.raw`dA = r\,dr\,d\theta, \qquad dV_{\mathrm{cyl}} = r\,dr\,d\theta\,dz`,
          conditionNote: String.raw`Jacobian factor $r$ accounts for circumferential arc widening`,
        },
        {
          name: 'Spherical Element & Axial Moment of Inertia',
          formulaTex: String.raw`dV_{\mathrm{sph}} = r^2\sin\theta\,dr\,d\theta\,d\phi, \qquad I = \int r_\perp^2\,\rho\,dV`,
          conditionNote: String.raw`Colatitude $\theta \in [0, \pi]$, azimuth $\phi \in [0, 2\pi)$; full angular solid angle equals $4\pi$`,
        },
      ],
      commonMistakes: [
        String.raw`Computing parametric second derivative $\dfrac{d^2y}{dx^2}$ as $\dfrac{y''(t)}{x''(t)}$ instead of dividing $\dfrac{d}{dt}\bigl(y'/x'\bigr)$ by $x'(t)$.`,
        String.raw`Dropping the factor $\dfrac{1}{2}$ in $A = \dfrac{1}{2}\int r^2\,d\theta$ or integrating over $[0, 2\pi]$ blindly when a polar curve traces twice.`,
        String.raw`Omitting the Jacobian radius factor $r$ in $dA = r\,dr\,d\theta$ / $dV_{\mathrm{cyl}}$ or $r^2\sin\theta$ in $dV_{\mathrm{sph}}$.`,
        String.raw`Applying Pappus's theorems when the generating curve or lamina crosses the axis of revolution (which cancels signed volume contributions).`,
      ],
    },
    {
      id: '4-5',
      chapterNumber: 4,
      sectionCode: '4.5',
      title: 'Mean Value Theorems, Convexity, Related Rates, and Linearization',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['4-1'],
      chemistryConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Thermodynamics & Phase Diagrams',
          context: 'Thermodynamic stability, concavity of entropy, and convexity of Gibbs mixing free energy.',
        },
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics Lab',
          context: 'Differential error propagation in Arrhenius rates and Newton-Raphson equilibrium roots.',
        },
      ],
      learningObjectives: [
        String.raw`State and prove Rolle's Theorem, Lagrange's Mean Value Theorem, and Cauchy's Extended Mean Value Theorem, using them to prove monotonicity, Lipschitz bounds, and L'Hôpital's Rule.`,
        String.raw`Characterize convex and concave functions via chords, $f'' \ge 0$, supporting tangent lines, and Jensen's inequality, connecting them to Gibbs thermodynamic stability.`,
        String.raw`Estimate functional values and laboratory measurement uncertainties via tangent linearization $L(x)$, the quadratic Taylor remainder bound, and differential propagation $dy = f'(x)\,dx$.`,
        String.raw`Solve coupled physical related-rates problems and locate nonlinear roots rapidly using Newton-Raphson iteration with quadratic convergence.`,
      ],
      overviewTex: String.raw`The Mean Value Theorems connect global changes over a finite interval $[a, b]$ to instantaneous local derivatives inside $(a, b)$. That single bridge justifies almost every foundational inequality in analysis: why $f' = 0$ forces $f$ to be constant, why $f' > 0$ guarantees strict monotonicity, why L'Hôpital's rule works, and why $f'' \ge 0$ guarantees global convexity and Jensen's inequality.

In physical chemistry, convexity governs stability against phase separation ($\Delta^2 G > 0$) and the non-negativity of entropy of mixing, while tangent linearizations drive error propagation and Newton-Raphson equilibrium solvers.`,
      lectureBlocks: [
        {
          id: '4-5-rolle-mvt',
          heading: "Rolle's Theorem, Lagrange's Mean Value Theorem, and Monotonicity Proofs",
          bodyTex: String.raw`Global differences $f(b) - f(a)$ obey rigid constraints whenever $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$.

\begin{theorem}[Rolle's Theorem & Lagrange's Mean Value Theorem]
1. **Rolle's Theorem:** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then there exists $c \in (a, b)$ such that $f'(c) = 0$.
2. **Lagrange's Mean Value Theorem (MVT):** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, then there exists $c \in (a, b)$ such that
$$f'(c) = \dfrac{f(b) - f(a)}{b - a}, \qquad \text{or} \qquad f(b) - f(a) = f'(c)(b - a).$$
\end{theorem}

\begin{proof}
For Rolle's theorem, the EVT yields a maximum $M$ and minimum $m$ on $[a, b]$. If $M = m$, $f$ is constant and $f'(c) = 0$ everywhere. Otherwise at least one extremum occurs at an interior point $c \in (a, b)$, where Fermat's theorem gives $f'(c) = 0$.

For Lagrange's MVT, define the vertical gap between $f(x)$ and the secant chord:
$$\Phi(x) = f(x) - \left[f(a) + \dfrac{f(b) - f(a)}{b - a}(x - a)\right].$$
Since $\Phi$ is continuous on $[a, b]$, differentiable on $(a, b)$, and satisfies $\Phi(a) = \Phi(b) = 0$, Rolle's theorem guarantees $c \in (a, b)$ with $\Phi'(c) = f'(c) - \dfrac{f(b)-f(a)}{b-a} = 0$.
\end{proof}

Three immediate corollaries follow by writing $f(x_2) - f(x_1) = f'(c)(x_2 - x_1)$ on any subinterval $[x_1, x_2]$:
- **Zero-Derivative Criterion:** $f'(x) = 0$ on an interval $\implies f$ is constant on that interval.
- **Monotonicity:** $f'(x) \ge 0$ ($\le 0$) on $(a, b) \implies f$ is non-decreasing (non-increasing); strict inequality $f'(x) > 0$ implies strictly increasing.
- **Lipschitz Bound:** If $|f'(x)| \le M$ on $[a, b]$, then $|f(b) - f(a)| \le M|b - a|$.`,
        },
        {
          id: '4-5-cauchy-lhopital',
          heading: "Cauchy's Extended MVT and Proof of L'Hôpital's Rule",
          bodyTex: String.raw`Comparing two functions $f$ and $g$ simultaneously replaces $x$ in Lagrange's MVT with $g(x)$, yielding the geometric ratio of velocities along a parametric curve $\bigl(g(t), f(t)\bigr)$.

\begin{theorem}[Cauchy's Mean Value Theorem]
If $f$ and $g$ are continuous on $[a, b]$, differentiable on $(a, b)$, and $g'(x) \neq 0$ on $(a, b)$, then $g(b) \neq g(a)$ and there exists $c \in (a, b)$ such that
$$\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)}.$$
\end{theorem}

\begin{proof}
By Rolle's theorem, $g'(x) \neq 0$ prevents $g(b) = g(a)$. Apply Rolle's theorem to $\Psi(x) = [f(b) - f(a)]g(x) - [g(b) - g(a)]f(x)$: since $\Psi(a) = f(b)g(a) - g(b)f(a) = \Psi(b)$, there exists $c \in (a, b)$ with $\Psi'(c) = 0$, giving $[f(b) - f(a)]g'(c) = [g(b) - g(a)]f'(c)$.
\end{proof}

**Proof of L'Hôpital's Rule ($\dfrac{0}{0}$ case):** Suppose $\lim_{x \to a^+} f(x) = \lim_{x \to a^+} g(x) = 0$ and $\lim_{x \to a^+} \dfrac{f'(x)}{g'(x)} = L$. Extending $f(a) = g(a) = 0$ makes $f$ and $g$ continuous on $[a, x]$. By Cauchy's MVT on $[a, x]$, there exists $c_x \in (a, x)$ such that
$$\dfrac{f(x)}{g(x)} = \dfrac{f(x) - f(a)}{g(x) - g(a)} = \dfrac{f'(c_x)}{g'(c_x)}.$$
As $x \to a^+$, $a < c_x < x$ squeezes $c_x \to a^+$, so $\lim_{x \to a^+} \dfrac{f(x)}{g(x)} = \lim_{c_x \to a^+} \dfrac{f'(c_x)}{g'(c_x)} = L$.`,
        },
        {
          id: '4-5-convexity-jensen',
          heading: "Convexity, Second-Derivative Criterion, and Jensen's Inequality",
          bodyTex: String.raw`A function is geometrically **convex** on an interval $I$ if every secant chord lies on or above its graph.

\begin{definition}[Convex & Concave Functions]
A function $f: I \to \mathbb{R}$ is **convex** on $I$ if for all $x_1, x_2 \in I$ and $\lambda \in [0, 1]$,
$$f\bigl(\lambda x_1 + (1 - \lambda)x_2\bigr) \le \lambda f(x_1) + (1 - \lambda)f(x_2).$$
It is **strictly convex** if strict inequality holds for $x_1 \neq x_2$ and $\lambda \in (0, 1)$, and **(strictly) concave** if $-f$ is (strictly) convex.
\end{definition}

For twice-differentiable functions, $f$ is convex on $I \iff f''(x) \ge 0$ on $I$ (and strictly convex if $f''(x) > 0$). Moreover, writing Taylor's remainder or MVT between $x_0$ and $x$ yields the **supporting tangent inequality**:
$$f(x) - f(x_0) - f'(x_0)(x - x_0) = \dfrac{1}{2}f''(\xi)(x - x_0)^2 \ge 0 \implies f(x) \ge f(x_0) + f'(x_0)(x - x_0),$$
meaning a convex graph never dips below any of its tangent lines. Iterating the two-point chord inequality by induction (or applying the supporting tangent line at $\bar{x} = \sum \lambda_i x_i$) proves the multi-point bound:

\begin{theorem}[Jensen's Inequality]
If $f$ is convex on $I$, $x_1, \dots, x_n \in I$, and weights $\lambda_i \ge 0$ satisfy $\sum_{i=1}^n \lambda_i = 1$, then
$$f\!\left(\sum_{i=1}^n \lambda_i x_i\right) \le \sum_{i=1}^n \lambda_i f(x_i) \qquad \text{(or } f(\langle X \rangle) \le \langle f(X) \rangle \text{)}.$$
The inequality reverses ($f(\langle X \rangle) \ge \langle f(X) \rangle$) when $f$ is concave.
\end{theorem}

Because $g(x) = x\ln x$ satisfies $g''(x) = \dfrac{1}{x} > 0$ on $(0, \infty)$, it is strictly convex, making molar mixing Gibbs energy $\Delta_{\mathrm{mix}}G = RT\sum_i x_i\ln x_i < 0$ negative and driving spontaneous mixing, while thermodynamic entropy $S(E, V)$ must be concave ($S'' \le 0$) to maintain positive heat capacity $C_V > 0$.`,
        },
        {
          id: '4-5-linearization-error',
          heading: 'Linearization, Taylor Remainder Bound, and Differential Error Propagation',
          bodyTex: String.raw`Near a base point $x_0$, the tangent line provides the best first-order linear approximation $L(x) = f(x_0) + f'(x_0)(x - x_0)$. When $f$ is twice continuously differentiable on an interval $I$ containing $x_0$ and $x$, integrating or applying Cauchy's MVT twice gives the **quadratic linearization error bound**:
$$|f(x) - L(x)| \le \dfrac{K_2}{2}|x - x_0|^2, \qquad K_2 = \max_{t \in [x_0, x]} |f''(t)|.$$

In experimental science, writing $dx = \Delta x$ as a small input uncertainty gives the **differential approximation** $\Delta y \approx dy = f'(x_0)\,dx$, and for multiplicative power laws $y = C x^p$:
$$\ln y = \ln C + p\ln x \implies \dfrac{dy}{y} = p\,\dfrac{dx}{x},$$
showing directly that the relative uncertainty scales linearly with the exponent $|p|$. For example, a $1\%$ error in radius $r$ produces a $3\%$ error in spherical volume $V = \dfrac{4}{3}\pi r^3$.`,
        },
        {
          id: '4-5-related-newton',
          heading: 'Related Rates and Newton-Raphson Quadratic Root Finding',
          bodyTex: String.raw`Two fundamental dynamical and numerical methods rely directly on local linearizations:
- **Coupled Related Rates:** When physical quantities $x(t), y(t)$ are linked by an exact relation $F\bigl(x(t), y(t)\bigr) = c$ (such as ideal-gas adiabatic $P(t)V(t)^\gamma = c$ or droplet volume $V = \dfrac{4}{3}\pi r^3$), differentiate the constraint with respect to time $t$ via the Chain Rule before plugging in instantaneous values:
  $$P'(t) V^\gamma + \gamma P V^{\gamma - 1} V'(t) = 0 \implies \dfrac{1}{P}\dfrac{dP}{dt} = -\gamma\dfrac{1}{V}\dfrac{dV}{dt}.$$
- **Newton-Raphson Iteration:** To solve $f(x) = 0$ numerically from an initial guess $x_0$, replace $f(x)$ by its tangent line $L_n(x) = f(x_n) + f'(x_n)(x - x_n)$ and solve $L_n(x_{n+1}) = 0$:
  $$x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)} \qquad \bigl(f'(x_n) \neq 0\bigr).$$
  Expanding $0 = f(r) = f(x_n) + f'(x_n)(r - x_n) + \dfrac{1}{2}f''(\xi_n)(r - x_n)^2$ around a simple root $r$ ($f'(r) \neq 0$) gives the **quadratic error law** for $e_n = x_n - r$:
  $$e_{n+1} = x_{n+1} - r = \dfrac{f''(\xi_n)}{2f'(x_n)}\,e_n^2 \approx \dfrac{f''(r)}{2f'(r)}\,e_n^2.$$
  Each step roughly doubles the number of accurate decimal digits once $x_n$ enters the basin of attraction.`,
        },
      ],
      visualId: 'calculus-mvt-convexity',
      workedExamples: [
        {
          id: 'ex-4-5-1',
          number: 'Example 4.5.1',
          title: String.raw`Proving Classical Inequalities via Lagrange's Mean Value Theorem`,
          promptTex: String.raw`Use Lagrange's MVT to prove: (a) $|\sin b - \sin a| \le |b - a|$ for all $a, b \in \mathbb{R}$, and (b) $\dfrac{x}{1 + x} < \ln(1 + x) < x$ for all $x > 0$.`,
          solutionTex: String.raw`\textbf{Part (a): Lipschitz bound for $\sin x$.}
If $a = b$, both sides equal $0$. Otherwise apply Lagrange's MVT to $f(t) = \sin t$ between $a$ and $b$: there exists $c$ strictly between $a$ and $b$ such that
$$\sin b - \sin a = f'(c)(b - a) = (\cos c)(b - a).$$
Since $|\cos c| \le 1$ everywhere, taking absolute values yields $|\sin b - \sin a| = |\cos c||b - a| \le |b - a|$.

\textbf{Part (b): Two-sided logarithmic inequality on $[0, x]$ ($x > 0$).}
Apply Lagrange's MVT to $g(t) = \ln(1 + t)$ on $[0, x]$: there exists $c \in (0, x)$ such that
$$\dfrac{\ln(1 + x) - \ln 1}{x - 0} = g'(c) = \dfrac{1}{1 + c} \implies \ln(1 + x) = \dfrac{x}{1 + c}.$$
Because $0 < c < x$, we have $1 < 1 + c < 1 + x$, so inverting gives
$$\dfrac{1}{1 + x} < \dfrac{1}{1 + c} < 1.$$
Multiplying through by $x > 0$ completes the proof: $\dfrac{x}{1 + x} < \ln(1 + x) < x$.`,
        },
        {
          id: 'ex-4-5-2',
          number: 'Example 4.5.2',
          title: String.raw`Jensen's Inequality and Gibbs' Non-Negativity Theorem for Relative Entropy`,
          promptTex: String.raw`Let $\{p_i\}_{i=1}^k$ and $\{q_i\}_{i=1}^k$ be strictly positive discrete probability distributions ($\sum_{i=1}^k p_i = \sum_{i=1}^k q_i = 1$). Using convexity and Jensen's inequality, prove **Gibbs' inequality** (the Kullback-Leibler divergence bound):
$$D_{\mathrm{KL}}(p \| q) := \sum_{i=1}^k p_i \ln\!\left(\dfrac{p_i}{q_i}\right) \ge 0,$$
with equality if and only if $p_i = q_i$ for every $i$.`,
          solutionTex: String.raw`\textbf{Step 1: Identify the concave function and probability weights.}
On $(0, \infty)$, $f(t) = \ln t$ satisfies $f''(t) = -\dfrac{1}{t^2} < 0$, so $f$ is **strictly concave**. Treat $p_i > 0$ as weights summing to $1$ and $x_i = \dfrac{q_i}{p_i} > 0$ as the points.

\textbf{Step 2: Apply Jensen's inequality for strictly concave functions.}
$$-\sum_{i=1}^k p_i\ln\!\left(\dfrac{p_i}{q_i}\right) = \sum_{i=1}^k p_i\ln\!\left(\dfrac{q_i}{p_i}\right) \le \ln\!\left(\sum_{i=1}^k p_i \cdot \dfrac{q_i}{p_i}\right) = \ln\!\left(\sum_{i=1}^k q_i\right) = \ln 1 = 0.$$
Multiplying by $-1$ reverses the inequality:
$$\sum_{i=1}^k p_i\ln\!\left(\dfrac{p_i}{q_i}\right) \ge 0.$$
Because $\ln t$ is strictly concave, equality holds if and only if all $x_i = \dfrac{q_i}{p_i}$ are equal to a common constant $\gamma$; summing $\sum q_i = \gamma \sum p_i$ gives $\gamma = 1$, i.e., $p_i = q_i$ for all $i$.`,
        },
        {
          id: 'ex-4-5-3',
          number: 'Example 4.5.3',
          title: String.raw`Arrhenius Differential Error Propagation and Newton-Raphson Iteration`,
          promptTex: String.raw`(a) Using $k(T) = A e^{-E_a/(RT)}$ with $E_a = 49.884\text{ kJ mol}^{-1}$ ($\dfrac{E_a}{R} = 6000\text{ K}$) and $T = 300\text{ K}$, estimate the relative percentage change in rate constant $\dfrac{dk}{k}$ caused by a temperature uncertainty $\Delta T = +0.5\text{ K}$.
(b) Compute two Newton-Raphson iterations $x_1, x_2$ for $f(x) = x^3 - 2x - 5 = 0$ starting from $x_0 = 2$.`,
          solutionTex: String.raw`\textbf{Part (a): Logarithmic differential propagation.}
Taking logarithms gives $\ln k = \ln A - \dfrac{E_a}{RT}$. Differentiating with respect to $T$ at constant $A, E_a$:
$$\dfrac{dk}{k} = \dfrac{E_a}{RT^2}\,dT.$$
Substituting $\dfrac{E_a}{R} = 6000\text{ K}$, $T = 300\text{ K}$, and $dT = +0.5\text{ K}$:
$$\dfrac{dk}{k} \approx \dfrac{6000}{(300)^2}(0.5) = \dfrac{6000}{90000}(0.5) = \dfrac{1}{30} \approx +3.33\%.$$

\textbf{Part (b): Newton-Raphson steps.}
Here $f'(x) = 3x^2 - 2$, so $x_{n+1} = x_n - \dfrac{x_n^3 - 2x_n - 5}{3x_n^2 - 2}$. Starting at $x_0 = 2$:
- **$n = 0$:** $f(2) = 8 - 4 - 5 = -1$, $f'(2) = 12 - 2 = 10$, giving
$$x_1 = 2 - \dfrac{-1}{10} = 2.1.$$
- **$n = 1$:** $f(2.1) = 9.261 - 4.2 - 5 = 0.061$, $f'(2.1) = 3(4.41) - 2 = 11.23$, giving
$$x_2 = 2.1 - \dfrac{0.061}{11.23} \approx 2.094568,$$
already matching the exact real root ($r \approx 2.0945515$) to four decimal places in just two steps.`,
        },
      ],
      practiceProblems: [
        {
          id: 'prob-4-5-1',
          number: '4.5.1',
          title: String.raw`Proving Uniqueness of Roots via IVT and Rolle's Theorem`,
          difficulty: 'Foundational',
          promptTex: String.raw`Prove that the equation $x^5 + 5x + 1 = 0$ has **exactly one** real root, and locate an interval of length $1$ containing it.`,
          hintTex: String.raw`Use IVT to show at least one root exists, then use Rolle's theorem (contradiction on $f'(x)$) to show two distinct roots are impossible.`,
          solutionTex: String.raw`Let $f(x) = x^5 + 5x + 1$.
\textbf{Existence (IVT):} $f$ is continuous everywhere, with $f(-1) = -1 - 5 + 1 = -5 < 0$ and $f(0) = 1 > 0$. By the Intermediate Value Theorem, there is at least one root $r \in (-1, 0)$.
\textbf{Uniqueness (Rolle):} Suppose $f$ had two distinct roots $r_1 < r_2$. Since $f$ is differentiable everywhere and $f(r_1) = f(r_2) = 0$, Rolle's theorem guarantees $c \in (r_1, r_2)$ with $f'(c) = 0$. However,
$$f'(x) = 5x^4 + 5 \ge 5 > 0 \quad \text{for all } x \in \mathbb{R},$$
a contradiction. Thus the root $r \in (-1, 0)$ is unique.`,
        },
        {
          id: 'prob-4-5-2',
          number: '4.5.2',
          title: String.raw`Linearization Error Bound and Differential Estimate`,
          difficulty: 'Standard',
          promptTex: String.raw`Find the tangent linearization $L(x)$ of $f(x) = \sqrt{x}$ at $x_0 = 4$, approximate $\sqrt{4.2}$, and use the quadratic Taylor remainder bound $|f(x) - L(x)| \le \dfrac{K_2}{2}|x - x_0|^2$ on $[4, 4.2]$ to bound the maximum possible error.`,
          solutionTex: String.raw`Compute $f(4) = 2$, $f'(x) = \dfrac{1}{2\sqrt{x}}$ ($f'(4) = \dfrac{1}{4}$), and $f''(x) = -\dfrac{1}{4x^{3/2}}$.
The tangent linearization at $x_0 = 4$ is
$$L(x) = 2 + \dfrac{1}{4}(x - 4) \implies \sqrt{4.2} \approx L(4.2) = 2 + \dfrac{0.2}{4} = 2.05.$$
On $[4, 4.2]$, $|f''(t)| = \dfrac{1}{4t^{3/2}}$ is maximized at the left endpoint $t = 4$, giving $K_2 = \dfrac{1}{4(4)^{3/2}} = \dfrac{1}{32}$. Therefore,
$$|\sqrt{4.2} - 2.05| \le \dfrac{1}{2}\cdot\dfrac{1}{32}\cdot(0.2)^2 = \dfrac{0.04}{64} = 0.000625.$$
(Indeed, $\sqrt{4.2} \approx 2.04939$, with actual error $0.00061 < 0.000625$.)`,
        },
        {
          id: 'prob-4-5-3',
          number: '4.5.3',
          title: String.raw`Coupled Related Rates: Adiabatic Gas Expansion`,
          difficulty: 'Standard',
          promptTex: String.raw`An ideal diatomic gas undergoes a reversible adiabatic expansion obeying $P V^{7/5} = C$ (constant). At the instant when $P = 2.0\text{ bar}$ and $V = 10.0\text{ L}$, the volume is expanding at $\dfrac{dV}{dt} = +0.50\text{ L s}^{-1}$. Find the instantaneous rate of pressure change $\dfrac{dP}{dt}$ and temperature change $\dfrac{dT}{dt}$ given $T = 300\text{ K}$.`,
          solutionTex: String.raw`Differentiating $P V^{7/5} = C$ with respect to $t$:
$$\dfrac{dP}{dt}V^{7/5} + \dfrac{7}{5} P V^{2/5}\dfrac{dV}{dt} = 0 \implies \dfrac{dP}{dt} = -\dfrac{7}{5}\dfrac{P}{V}\dfrac{dV}{dt}.$$
Plugging in $P = 2.0\text{ bar}$, $V = 10.0\text{ L}$, and $\dfrac{dV}{dt} = 0.50\text{ L s}^{-1}$:
$$\dfrac{dP}{dt} = -\dfrac{7}{5}\left(\dfrac{2.0}{10.0}\right)(0.50) = -0.14\text{ bar s}^{-1}.$$
For temperature, $T \propto PV$ gives $\dfrac{1}{T}\dfrac{dT}{dt} = \dfrac{1}{P}\dfrac{dP}{dt} + \dfrac{1}{V}\dfrac{dV}{dt} = \left(-\dfrac{7}{5} + 1\right)\dfrac{1}{V}\dfrac{dV}{dt} = -\dfrac{2}{5}\left(\dfrac{0.50}{10.0}\right) = -0.02\text{ s}^{-1}$, so $\dfrac{dT}{dt} = -0.02(300) = -6.0\text{ K s}^{-1}$.`,
        },
        {
          id: 'prob-4-5-4',
          number: '4.5.4',
          title: String.raw`Deriving the AM-GM Inequality via Convexity & Jensen's Inequality`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Using the concavity of $\ln x$ on $(0, \infty)$ and Jensen's inequality with equal weights $\lambda_i = \dfrac{1}{n}$, prove the Arithmetic-Geometric Mean (AM-GM) inequality for positive numbers $a_1, \dots, a_n > 0$:
$$\left(\prod_{i=1}^n a_i\right)^{1/n} \le \dfrac{1}{n}\sum_{i=1}^n a_i.$$
(b) Find the quadratic Newton-Raphson update $x_1$ for $f(x) = x^2 - A = 0$ ($A > 0$) and relate it to the AM-GM bound.`,
          solutionTex: String.raw`(a) Since $\dfrac{d^2}{dx^2}(\ln x) = -\dfrac{1}{x^2} < 0$, $\ln x$ is strictly concave on $(0, \infty)$. Applying Jensen's inequality with $\lambda_i = \dfrac{1}{n}$:
$$\dfrac{1}{n}\sum_{i=1}^n \ln a_i \le \ln\!\left(\dfrac{1}{n}\sum_{i=1}^n a_i\right).$$
The left side equals $\ln\!\left[\left(\prod_{i=1}^n a_i\right)^{1/n}\right]$. Since $e^t$ is strictly increasing, exponentiating both sides proves
$$\left(\prod_{i=1}^n a_i\right)^{1/n} \le \dfrac{1}{n}\sum_{i=1}^n a_i,$$
with equality if and only if $a_1 = \dots = a_n$.
(b) For $f(x) = x^2 - A$, $f'(x) = 2x$, so Newton-Raphson produces the Babylonian update
$$x_{n+1} = x_n - \dfrac{x_n^2 - A}{2x_n} = \dfrac{1}{2}\left(x_n + \dfrac{A}{x_n}\right),$$
which is the arithmetic mean of $x_n$ and $A/x_n$; by AM-GM, $x_{n+1} \ge \sqrt{x_n(A/x_n)} = \sqrt{A}$ for every $x_n > 0$.`,
        },
      ],
      formulaSheet: [
        {
          name: "Rolle's & Lagrange's Mean Value Theorems",
          formulaTex: String.raw`f(b) - f(a) = f'(c)(b - a) \quad \text{for some } c \in (a, b)`,
          conditionNote: String.raw`Requires $f$ continuous on $[a, b]$ and differentiable on $(a, b)$; yields $f(a)=f(b) \implies f'(c)=0$`,
        },
        {
          name: "Cauchy's Extended Mean Value Theorem",
          formulaTex: String.raw`\dfrac{f(b) - f(a)}{g(b) - g(a)} = \dfrac{f'(c)}{g'(c)} \quad \text{for some } c \in (a, b)`,
          conditionNote: String.raw`Requires $g'(x) \neq 0$ on $(a, b)$; directly proves L'Hôpital's rule`,
        },
        {
          name: "Convexity & Jensen's Inequality",
          formulaTex: String.raw`f''(x) \ge 0 \iff f\!\left(\sum_{i=1}^n \lambda_i x_i\right) \le \sum_{i=1}^n \lambda_i f(x_i) \quad \left(\lambda_i \ge 0,\; \sum \lambda_i = 1\right)`,
          conditionNote: String.raw`Supporting tangent $f(x) \ge f(x_0) + f'(x_0)(x - x_0)$; inequality reverses for concave $f$`,
        },
        {
          name: 'Linearization & Quadratic Remainder Bound',
          formulaTex: String.raw`L(x) = f(x_0) + f'(x_0)(x - x_0), \qquad |f(x) - L(x)| \le \dfrac{K_2}{2}|x - x_0|^2`,
          conditionNote: String.raw`$K_2 = \max_{[x_0, x]} |f''(t)|$; relative error propagation obeys $\dfrac{dy}{y} = \dfrac{f'(x)}{f(x)}dx$`,
        },
        {
          name: 'Newton-Raphson Iteration & Convergence',
          formulaTex: String.raw`x_{n+1} = x_n - \dfrac{f(x_n)}{f'(x_n)}, \qquad e_{n+1} \approx \dfrac{f''(r)}{2f'(r)} e_n^2`,
          conditionNote: String.raw`Quadratic convergence near simple roots $f(r) = 0, f'(r) \neq 0$; fails if $f'(x_n) = 0$`,
        },
      ],
      commonMistakes: [
        String.raw`Applying Rolle's or Lagrange's MVT across a point where $f$ is discontinuous or non-differentiable (for example, $f(x) = |x|$ on $[-1, 1]$ has $f(-1) = f(1) = 1$ yet $f'(c) \neq 0$ everywhere).`,
        String.raw`Confusing the direction of Jensen's inequality between convex ($f(\langle X \rangle) \le \langle f(X) \rangle$, e.g., $x^2$, $e^x$, $x\ln x$) and concave ($f(\langle X \rangle) \ge \langle f(X) \rangle$, e.g., $\ln x$, $\sqrt{x}$) functions.`,
        String.raw`Plugging numerical snapshot values into a related-rates constraint *before* differentiating with respect to $t$, which falsely turns changing variables into constants.`,
        String.raw`Starting Newton-Raphson near a stationary point $f'(x_n) \approx 0$, causing the tangent step to shoot far away from the root or cycle indefinitely.`,
      ],
    },
  ],
};

export default chapter;
