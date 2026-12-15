import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 15,
    title: 'Functions of a Complex Variable',
    subtitle: 'Cauchy–Riemann analyticity, conformal mapping, Cauchy integral theorems, Laurent series, residue calculus, and Kramers–Kronig dispersion.',
    sections: [
      {
        id: '15-1',
        chapterNumber: 15,
        sectionCode: '15.1',
        title: 'Analytic Functions, Cauchy–Riemann Equations, and Conformal Mapping',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['2-1', '2-2', '2-3', '5-1', '7-4'],
        chemistryConnections: [
          {
            pageId: 'cyclic-voltammetry',
            label: 'Microelectrode & Conformal Diffusion Maps',
            context: 'Solving 2D steady-state Laplace diffusion fields near stepped or band electrodes via conformal mapping.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Harmonic & Analytic Wavefunctions',
            context: 'Connecting 2D Laplace harmonic potentials and orthogonal level curves in planar conjugated systems.',
          },
        ],
        learningObjectives: [
          String.raw`Determine where a complex function $f(z) = u(x,y) + i v(x,y)$ is complex differentiable and analytic using Cartesian and polar Cauchy–Riemann equations.`,
          String.raw`Prove that the real and imaginary parts of an analytic function are harmonic ($\nabla^2 u = \nabla^2 v = 0$) with mutually orthogonal level curves.`,
          String.raw`Construct harmonic conjugates $v(x, y)$ and analytic complex potentials $f(z) = u + i v$ from a given harmonic real part $u(x, y)$.`,
          String.raw`Interpret $w = f(z)$ geometrically as a conformal (angle-preserving) map whenever $f'(z) \neq 0$, including Cayley upper-half-plane to disk transformations.`,
        ],
        overviewTex: String.raw`Differentiating a function $f(z) = u(x, y) + i v(x, y)$ of a complex variable $z = x + i y$ is far stricter than differentiating a vector map $(u, v) : \mathbb{R}^2 \to \mathbb{R}^2$. Because $\Delta z \to 0$ may approach $0$ along *any* ray or spiral in the complex plane, requiring the single limit $f'(z_0) = \lim_{\Delta z \to 0}\dfrac{f(z_0 + \Delta z) - f(z_0)}{\Delta z}$ to be direction-independent couples the partial derivatives of $u$ and $v$ through the **Cauchy–Riemann equations**.

That rigid coupling unlocks extraordinary structure: analytic functions are automatically infinitely differentiable, their real and imaginary parts satisfy the 2D **Laplace equation** ($\nabla^2 u = \nabla^2 v = 0$) with orthogonal equipotential and streamline families, and their maps $w = f(z)$ preserve angles locally (**conformal mapping**), enabling exact 2D electrostatic and Fickian steady-state solutions in intricate geometries.`,
        lectureBlocks: [
          {
            id: '15-1-cauchy-riemann',
            heading: 'Complex Differentiability and the Cauchy–Riemann Equations',
            bodyTex: String.raw`Write $f(z) = u(x, y) + i v(x, y)$ with real-valued $u, v$. Approaching $z_0 = x_0 + i y_0$ horizontally ($\Delta z = \Delta x \in \mathbb{R}$) gives $f'(z_0) = u_x + i v_x$, whereas approaching vertically ($\Delta z = i\Delta y$) gives $f'(z_0) = \dfrac{u_y + i v_y}{i} = v_y - i u_y$. Equating real and imaginary parts yields the fundamental criterion.

\begin{theorem}[Cauchy–Riemann Equations (Cartesian & Polar)]
Let $u(x, y)$ and $v(x, y)$ have continuous first partial derivatives in an open neighborhood of $z_0$. Then $f(z) = u + i v$ is complex differentiable at $z_0$ if and only if
$$\dfrac{\partial u}{\partial x} = \dfrac{\partial v}{\partial y}, \qquad \dfrac{\partial u}{\partial y} = -\dfrac{\partial v}{\partial x},$$
in which case $f'(z_0) = u_x + i v_x = v_y - i u_y$. In polar coordinates ($z = r e^{i\theta}$, $r > 0$), these conditions become
$$\dfrac{\partial u}{\partial r} = \dfrac{1}{r}\dfrac{\partial v}{\partial \theta}, \qquad \dfrac{\partial v}{\partial r} = -\dfrac{1}{r}\dfrac{\partial u}{\partial \theta}, \qquad f'(z) = e^{-i\theta}(u_r + i v_r).$$
\end{theorem}

Crucially, **analyticity** (holomorphicity) at $z_0$ requires complex differentiability throughout an *entire open disk* $|z - z_0| < \varepsilon$, not merely at an isolated point. For instance, $f(z) = |z|^2 = x^2 + y^2$ satisfies Cauchy–Riemann ($2x = 0, 2y = 0$) exclusively at $z = 0$, so it is differentiable at $0$ yet analytic **nowhere**. Expressed in Wirtinger coordinates ($x = \dfrac{z + z^*}{2}$, $y = \dfrac{z - z^*}{2i}$), the Cauchy–Riemann system reads cleanly as $\dfrac{\partial f}{\partial z^*} = \dfrac{1}{2}\left(\dfrac{\partial f}{\partial x} + i\dfrac{\partial f}{\partial y}\right) = 0$: analytic functions depend solely on $z$, never on $z^*$.`,
          },
          {
            id: '15-1-harmonic-conjugates',
            heading: 'Harmonic Conjugates and 2D Physical Potentials',
            bodyTex: String.raw`Differentiating the Cauchy–Riemann equations once more (assuming $C^2$ regularity, which Cauchy's integral theory later guarantees automatically) eliminates $v$ or $u$:
$$\dfrac{\partial^2 u}{\partial x^2} + \dfrac{\partial^2 u}{\partial y^2} = \dfrac{\partial}{\partial x}\left(\dfrac{\partial v}{\partial y}\right) + \dfrac{\partial}{\partial y}\left(-\dfrac{\partial v}{\partial x}\right) = 0, \qquad \nabla^2 v = 0.$$
Thus the real and imaginary parts of every analytic function are **harmonic functions**. Conversely, given any harmonic function $u(x, y)$ on a simply connected domain, one recovers its **harmonic conjugate** $v(x, y)$ (unique up to an additive real constant) by integrating the exact differential $dv = -u_y\,dx + u_x\,dy$.

Moreover, their gradients satisfy
$$\nabla u \cdot \nabla v = u_x v_x + u_y v_y = u_x(-u_y) + u_y(u_x) = 0.$$
Hence curves of constant $u$ (equipotentials) and curves of constant $v$ (electric field lines or streamlines) always intersect **orthogonally** wherever $f'(z) \neq 0$. In 2D electrostatics and steady ideal fluid flow, $\Omega(z) = \Phi(x,y) + i\Psi(x,y)$ defines the **complex potential**, with complex electric field or conjugate velocity given directly by $-\Omega'(z) = E_x - i E_y$.`,
          },
          {
            id: '15-1-conformal-mapping',
            heading: 'Conformal Mapping and Mobius Transformations',
            bodyTex: String.raw`Write $f'(z_0) = R e^{i\alpha}$ with $R = |f'(z_0)| > 0$ and $\alpha = \arg f'(z_0)$. Near $z_0$, the tangent step $\Delta z$ maps to $\Delta w \approx f'(z_0)\,\Delta z$, scaling lengths isotropically by $|f'(z_0)|$ and rotating *every* ray through $z_0$ by the same angle $\alpha$.

\begin{definition}[Conformal Map]
An analytic map $w = f(z)$ on a domain $D$ is **conformal** at every point where $f'(z) \neq 0$: it preserves both the magnitude and the sense (orientation) of angles between any two smooth curves intersecting at $z_0$. At a critical point where $f'(z_0) = \dots = f^{(m-1)}(z_0) = 0$ and $f^{(m)}(z_0) \neq 0$, angles are multiplied by $m$ (for example, $w = z^2$ doubles corner angles at $z = 0$).
\end{definition}

Because harmonicity is preserved under conformal pullbacks ($\nabla_{x,y}^2 (U \circ f) = |f'(z)|^2 \nabla_{u,v}^2 U = 0$), complicated 2D Laplace boundary-value problems (such as diffusion between wedge electrodes or flow around cylinders) can be solved by mapping the physical domain onto a half-plane, strip, or unit disk via elementary conformal maps:
1. **Linear & Power Maps**: $w = z^\alpha$ maps wedges of angle $\pi/\alpha$ onto the upper half-plane $\operatorname{Im}(w) > 0$.
2. **Exponential & Logarithm**: $w = e^z$ maps horizontal strips $0 < y < \pi$ onto the upper half-plane, turning parallel-plate capacitors into wedge sectors.
3. **Mobius (Bilinear) Maps**: $w = \dfrac{a z + b}{c z + d}$ ($ad - bc \neq 0$) map generalized circles (circles and straight lines) to generalized circles; notably, the **Cayley transform** $w = \dfrac{z - i}{z + i}$ maps $\operatorname{Im}(z) > 0$ conformally onto the open unit disk $|w| < 1$.`,
          },
        ],
        visualId: 'complex-analytic-conformal',
        workedExamples: [
          {
            id: 'ex-15-1-1',
            number: 'Example 15.1.1',
            title: String.raw`Harmonic Check and Reconstructing an Analytic Function from $u(x, y)$`,
            promptTex: String.raw`Verify that $u(x, y) = x^3 - 3x y^2 + 2y$ is harmonic on $\mathbb{R}^2$, find its harmonic conjugate $v(x, y)$, and express $f(z) = u + i v$ purely as a function of $z = x + i y$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify Laplace's equation $\nabla^2 u = 0$.}
Computing second partial derivatives:
$$u_x = 3x^2 - 3y^2, \quad u_{xx} = 6x; \qquad u_y = -6xy + 2, \quad u_{yy} = -6x.$$
Thus $u_{xx} + u_{yy} = 6x - 6x = 0$, confirming $u$ is harmonic everywhere.

\textbf{Step 2: Integrate the Cauchy–Riemann equations to find $v(x, y)$.}
Require $v_y = u_x = 3x^2 - 3y^2$ and $v_x = -u_y = 6xy - 2$. Integrating the first relation with respect to $y$ yields
$$v(x, y) = 3x^2 y - y^3 + g(x).$$
Differentiating with respect to $x$ and matching $v_x$:
$$6xy + g'(x) = 6xy - 2 \implies g'(x) = -2 \implies g(x) = -2x + C \quad (C \in \mathbb{R}).$$
Hence $v(x, y) = 3x^2 y - y^3 - 2x + C$.

\textbf{Step 3: Express $f(z)$ in terms of $z$.}
Grouping terms (or setting $x = z, y = 0$ via the Milne–Thomson identity $f(z) = u(z, 0) + i v(z, 0)$):
$$f(z) = (x^3 - 3xy^2 + 2y) + i(3x^2 y - y^3 - 2x + C) = z^3 - 2i z + i C.$$`,
          },
          {
            id: 'ex-15-1-2',
            number: 'Example 15.1.2',
            title: String.raw`Polar Cauchy–Riemann Check on the Principal Logarithm $\operatorname{Log} z$`,
            promptTex: String.raw`Verify using the polar Cauchy–Riemann equations that the principal logarithm $f(z) = \operatorname{Log}(z) = \ln r + i\theta$ is analytic on the cut plane $r > 0$, $-\pi < \theta < \pi$, and compute $f'(z)$.`,
            solutionTex: String.raw`\textbf{Step 1: Identify $u(r, \theta)$ and $v(r, \theta)$ and their partial derivatives.}
Here $u(r, \theta) = \ln r$ and $v(r, \theta) = \theta$, which are $C^1$ on the open cut plane $\mathbb{C} \setminus (-\infty, 0]$:
$$u_r = \dfrac{1}{r}, \qquad u_\theta = 0, \qquad v_r = 0, \qquad v_\theta = 1.$$

\textbf{Step 2: Verify the polar Cauchy–Riemann conditions.}
Check both equations:
$$u_r = \dfrac{1}{r} = \dfrac{1}{r}(1) = \dfrac{1}{r}v_\theta, \qquad v_r = 0 = -\dfrac{1}{r}(0) = -\dfrac{1}{r}u_\theta.$$
Both hold identically for all $r > 0$ and $-\pi < \theta < \pi$.

\textbf{Step 3: Compute the derivative.}
$$f'(z) = e^{-i\theta}(u_r + i v_r) = e^{-i\theta}\left(\dfrac{1}{r} + 0\right) = \dfrac{1}{r e^{i\theta}} = \dfrac{1}{z}.$$`,
          },
          {
            id: 'ex-15-1-3',
            number: 'Example 15.1.3',
            title: String.raw`Conformal Cayley Map and 2D Electrostatic Potential in the Upper Half-Plane`,
            promptTex: String.raw`(a) Show that the Cayley transform $w = \dfrac{z - i}{z + i}$ maps the upper half-plane $\operatorname{Im}(z) > 0$ conformally onto the open unit disk $|w| < 1$. (b) Find the bounded harmonic potential $\Phi(x, y)$ in $y > 0$ if $\Phi(x, 0) = 1$ for $|x| < 1$ and $\Phi(x, 0) = 0$ for $|x| > 1$.`,
            solutionTex: String.raw`\textbf{Step 1: Check image of $y > 0$ and conformality.}
First, $w'(z) = \dfrac{(z+i) - (z-i)}{(z+i)^2} = \dfrac{2i}{(z+i)^2} \neq 0$ throughout $y > 0$, so the map is conformal everywhere on the upper half-plane. Writing $z = x + i y$:
$$|w|^2 = \dfrac{|x + i(y - 1)|^2}{|x + i(y + 1)|^2} = \dfrac{x^2 + (y - 1)^2}{x^2 + (y + 1)^2}.$$
Thus $|w| < 1 \iff (y - 1)^2 < (y + 1)^2 \iff -2y < +2y \iff y > 0$, while $y = 0$ maps onto $|w| = 1$.

\textbf{Step 2: Solve the wedge/arc potential by taking $\arg$ of a ratio.}
Consider $\operatorname{Log}\!\left(\dfrac{z - 1}{z + 1}\right) = \ln\left|\dfrac{z - 1}{z + 1}\right| + i(\theta_1 - \theta_2)$, where $\theta_1 = \arg(z - 1)$ and $\theta_2 = \arg(z + 1)$ lie in $(0, \pi)$ for $y > 0$. By elementary geometry, $\psi(x, y) = \theta_1 - \theta_2$ equals $\pi$ when $z$ lies on the segment $(-1, 1)$ of the real axis and $0$ when $z$ lies on $(-\infty, -1) \cup (1, \infty)$.

\textbf{Step 3: Scale to match the boundary jump.}
Since $\psi = \operatorname{Im}\operatorname{Log}\!\left(\dfrac{z - 1}{z + 1}\right)$ is harmonic and bounded ($0 < \psi < \pi$) in $y > 0$:
$$\Phi(x, y) = \dfrac{1}{\pi}\arg\!\left(\dfrac{z - 1}{z + 1}\right) = \dfrac{1}{\pi}\left[\operatorname{atan2}(y, x - 1) - \operatorname{atan2}(y, x + 1)\right] = \dfrac{1}{\pi}\operatorname{arccot}\!\left(\dfrac{x^2 + y^2 - 1}{2y}\right).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-15-1-1',
            number: '15.1',
            title: String.raw`Testing Analyticity via Cauchy–Riemann`,
            difficulty: 'Foundational',
            promptTex: String.raw`For each function, determine where it is complex differentiable and where it is analytic: (a) $f_1(z) = e^x(\cos y + i\sin y)$, (b) $f_2(z) = x^2 - y^2 - 2i x y$, (c) $f_3(z) = z \operatorname{Re}(z)$.`,
            hintTex: String.raw`Write $f(z) = u + i v$ in each case and compare $u_x$ with $v_y$ and $u_y$ with $-v_x$.`,
            solutionTex: String.raw`(a) $u = e^x\cos y, v = e^x\sin y$: $u_x = e^x\cos y = v_y$ and $u_y = -e^x\sin y = -v_x$ everywhere. Hence $f_1(z) = e^z$ is entire (analytic on all of $\mathbb{C}$).

(b) $u = x^2 - y^2, v = -2xy$: $u_x = 2x$ while $v_y = -2x$. Setting $2x = -2x$ forces $x = 0$, and $u_y = -2y = -v_x = 2y$ forces $y = 0$. Differentiable only at $z = 0$ (since $f_2(z) = (z^*)^2$), analytic **nowhere**.

(c) $f_3(z) = (x+iy)x = x^2 + ixy$: $u_x = 2x, v_y = x \implies x = 0$; $u_y = 0, -v_x = -y \implies y = 0$. Differentiable only at $z = 0$, analytic **nowhere**.`,
          },
          {
            id: 'prob-15-1-2',
            number: '15.2',
            title: String.raw`Harmonic Conjugate & 2D Complex Potential`,
            difficulty: 'Standard',
            promptTex: String.raw`Find a harmonic conjugate $v(x, y)$ for $u(x, y) = \sinh x \cos y$, express $f(z) = u + i v$ in terms of $z$, and verify directly that $\nabla u \cdot \nabla v = 0$.`,
            hintTex: String.raw`Use $v_y = u_x = \cosh x \cos y$, then match $v_x = -u_y = \sinh x \sin y$.`,
            solutionTex: String.raw`First verify $u_{xx} + u_{yy} = \sinh x\cos y - \sinh x\cos y = 0$. From $v_y = \cosh x\cos y$, integrating over $y$ gives $v(x, y) = \cosh x \sin y + g(x)$. Requiring $v_x = \sinh x\sin y + g'(x) = -u_y = \sinh x\sin y$ gives $g'(x) = 0$, so $v(x, y) = \cosh x\sin y + C$.

Taking $C = 0$, $f(z) = \sinh x\cos y + i\cosh x\sin y = \sinh(x + i y) = \sinh z$.
Finally, $\nabla u \cdot \nabla v = (\cosh x\cos y)(\sinh x\sin y) + (-\sinh x\sin y)(\cosh x\cos y) = 0$.`,
          },
          {
            id: 'prob-15-1-3',
            number: '15.3',
            title: String.raw`Ideal Flow Around a Corner ($w = z^2$)`,
            difficulty: 'Standard',
            promptTex: String.raw`Consider the complex potential $\Omega(z) = A z^2$ ($A > 0$) inside the first quadrant $x > 0, y > 0$. Find the velocity potential $\Phi(x, y)$, stream function $\Psi(x, y)$, and fluid velocity vector $\mathbf{V} = (V_x, V_y) = \nabla\Phi$. Show that the boundary walls $x = 0$ and $y = 0$ are streamlines ($\Psi = 0$).`,
            hintTex: String.raw`Expand $A(x + i y)^2$ into $\Phi + i\Psi$ and use $V_x - i V_y = \Omega'(z)$.`,
            solutionTex: String.raw`Expanding $\Omega(z) = A(x^2 - y^2) + i(2A x y)$ gives $\Phi(x, y) = A(x^2 - y^2)$ and $\Psi(x, y) = 2A x y$. Both walls $x = 0$ and $y = 0$ satisfy $\Psi = 0$, forming an impermeable $90^\circ$ corner streamline; interior streamlines are rectangular hyperbolas $xy = \text{const}$.

Using $\Omega'(z) = 2A z = 2A x + i(2A y) = V_x - i V_y$, the velocity field is $\mathbf{V}(x, y) = (2Ax, -2Ay)$ (stagnation point at the origin where $\Omega'(0) = 0$).`,
          },
          {
            id: 'prob-15-1-4',
            number: '15.4',
            title: String.raw`Deriving Polar Cauchy–Riemann Equations and Local Conformal Scaling`,
            difficulty: 'Derivation',
            promptTex: String.raw`Using $z = r e^{i\theta}$ and the chain rule $\partial_r = \cos\theta\,\partial_x + \sin\theta\,\partial_y$, $\partial_\theta = -r\sin\theta\,\partial_x + r\cos\theta\,\partial_y$, derive the polar Cauchy–Riemann equations from the Cartesian ones and show that the 2D real Jacobian determinant of $(x, y) \mapsto (u, v)$ equals $|f'(z)|^2$.`,
            hintTex: String.raw`Equate $\partial_r f$ with $e^{i\theta}\left(-\dfrac{i}{r}\partial_\theta f\right)$ (or substitute Cartesian CR relations into $\partial_r u$ and $\partial_r v$), and compute $\det\begin{pmatrix}u_x & u_y \\ v_x & v_y\end{pmatrix}$.`,
            solutionTex: String.raw`By the chain rule,
$$u_r = u_x\cos\theta + u_y\sin\theta = v_y\cos\theta - v_x\sin\theta = \dfrac{1}{r}(-r\sin\theta\,v_x + r\cos\theta\,v_y) = \dfrac{1}{r}v_\theta,$$
$$v_r = v_x\cos\theta + v_y\sin\theta = -u_y\cos\theta + u_x\sin\theta = -\dfrac{1}{r}(-r\sin\theta\,u_x + r\cos\theta\,u_y) = -\dfrac{1}{r}u_\theta.$$
For the area Jacobian, applying $v_y = u_x$ and $v_x = -u_y$:
$$\det\dfrac{\partial(u, v)}{\partial(x, y)} = u_x v_y - u_y v_x = u_x^2 + u_y^2 = |u_x - i u_y|^2 = |f'(z)|^2 \ge 0.$$
Thus any conformal map ($f'(z) \neq 0$) preserves orientation ($\det J > 0$) and scales local area by $|f'(z)|^2$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Cauchy–Riemann Equations',
            formulaTex: String.raw`u_x = v_y,\; u_y = -v_x \qquad\Longleftrightarrow\qquad u_r = \dfrac{1}{r}v_\theta,\; v_r = -\dfrac{1}{r}u_\theta`,
            conditionNote: String.raw`Necessary and sufficient for $C^1$ complex differentiability`,
          },
          {
            name: 'Wirtinger Analyticity & Orthogonality',
            formulaTex: String.raw`\dfrac{\partial f}{\partial z^*} = \dfrac{1}{2}\left(\dfrac{\partial f}{\partial x} + i\dfrac{\partial f}{\partial y}\right) = 0, \qquad \nabla u \cdot \nabla v = 0`,
            conditionNote: String.raw`Harmonic real and imaginary parts ($\nabla^2 u = \nabla^2 v = 0$)`,
          },
          {
            name: 'Cayley Half-Plane to Disk Map',
            formulaTex: String.raw`w(z) = \dfrac{z - i}{z + i} \quad (\operatorname{Im} z > 0 \mapsto |w| < 1), \qquad z(w) = i\dfrac{1 + w}{1 - w}`,
            conditionNote: String.raw`Conformal everywhere away from $z = -i$`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming Cauchy–Riemann at a single isolated point implies analyticity: $|z|^2$ satisfies $u_x = v_y, u_y = -v_x$ at $z = 0$ yet is nowhere analytic because CR fails on every neighborhood around $0$.`,
          String.raw`Flipping the sign in the second Cauchy–Riemann equation ($u_y = -v_x$, NOT $+v_x$); check against $z^2 = (x^2 - y^2) + i(2xy)$ whenever unsure.`,
          String.raw`Writing $u_r = v_\theta$ without the factor of $\dfrac{1}{r}$ in polar coordinates (the arc-length scale factor $h_\theta = r$ is essential for dimensional consistency!).`,
        ],
      },
      {
        id: '15-2',
        chapterNumber: 15,
        sectionCode: '15.2',
        title: "Complex Contour Integration, Cauchy's Theorem, and Cauchy's Integral Formulas",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['7-3', '7-4', '15-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Path Independence & Exact Differentials',
            context: 'Connecting Cauchy path independence on analytic domains to cyclic path integrals of thermodynamic state functions.',
          },
          {
            pageId: 'huckel-mo',
            label: 'Resolvent Contour Integrals & DOS',
            context: 'Extracting orbital bond orders and electron counts by integrating matrix resolvents around occupied eigenvalue poles.',
          },
        ],
        learningObjectives: [
          String.raw`Evaluate contour integrals $\int_\gamma f(z)\,dz$ by parametrization and bound their magnitudes via the ML-inequality.`,
          String.raw`Apply the Cauchy–Goursat Theorem and the Deformation Principle on multiply connected domains to reduce integrals to small circles around singularities.`,
          String.raw`Use Cauchy's Integral Formula and its $n$-th derivative generalization to compute closed-loop integrals in one step.`,
          String.raw`Deduce Liouville's Theorem and the Fundamental Theorem of Algebra from Cauchy's integral estimates.`,
        ],
        overviewTex: String.raw`Whereas line integrals of general vector fields depend on the path unless $\nabla \times \mathbf{F} = \mathbf{0}$, complex integration of analytic functions exhibits path independence by default. Combining Green's Theorem with the Cauchy–Riemann equations proves **Cauchy's Theorem**: the closed loop integral $\oint_\gamma f(z)\,dz$ vanishes identically whenever $f$ is analytic inside and on $\gamma$.

Even more remarkably, **Cauchy's Integral Formula** reveals that the values of an analytic function on the boundary $\partial D$ completely determine *both* $f(z_0)$ and *every* higher derivative $f^{(n)}(z_0)$ at every interior point $z_0 \in D$. Complex differentiability once on an open set therefore forces infinite differentiability ($C^\infty$) and analytic power-series rigidity.`,
        lectureBlocks: [
          {
            id: '15-2-contour-def',
            heading: 'Contour Integrals, Antiderivatives, and the ML Bound',
            bodyTex: String.raw`For a piecewise smooth oriented curve $\gamma$ parametrized by $z(t) = x(t) + i y(t)$, $a \le t \le b$, the complex contour integral is defined by
$$\int_\gamma f(z)\,dz = \int_a^b f\bigl(z(t)\bigr)\,z'(t)\,dt = \int_\gamma (u\,dx - v\,dy) + i\int_\gamma (v\,dx + u\,dy).$$
If $f(z)$ admits an analytic antiderivative $F(z)$ ($F'(z) = f(z)$) on an open region containing $\gamma$, then $\int_\gamma f(z)\,dz = F(z(b)) - F(z(a))$, depending only on the endpoints. When bounding error arcs ($R \to \infty$ or $\varepsilon \to 0$), one uses the **ML-inequality**: if $|f(z)| \le M$ everywhere on $\gamma$ and $\gamma$ has arc length $L = \int_a^b |z'(t)|\,dt$, then
$$\left|\int_\gamma f(z)\,dz\right| \le \int_a^b |f(z(t))|\,|z'(t)|\,dt \le M L.$$`,
          },
          {
            id: '15-2-cauchy-goursat',
            heading: "Cauchy–Goursat Theorem and Contour Deformation",
            bodyTex: String.raw`\begin{theorem}[Cauchy–Goursat Theorem & Deformation Principle]
If $f(z)$ is analytic throughout a simply connected open domain $D$, then for every simple closed contour $\gamma \subset D$,
$$\oint_\gamma f(z)\,dz = 0.$$
More generally, if $f(z)$ is analytic in an annulus or multiply connected domain $D$ bounded by an outer counterclockwise curve $\Gamma$ and inner counterclockwise holes $C_1, \dots, C_k$, then
$$\oint_\Gamma f(z)\,dz = \sum_{j=1}^{k} \oint_{C_j} f(z)\,dz.$$
\end{theorem}

\begin{proof}
Assuming $f \in C^1$, write $\oint_\gamma f\,dz = \oint_\gamma (u\,dx - v\,dy) + i\oint_\gamma (v\,dx + u\,dy)$ and apply Green's Theorem (§ 7.4) over the interior $R$:
$$\oint_\gamma f(z)\,dz = \iint_R (-v_x - u_y)\,dx\,dy + i\iint_R (u_x - v_y)\,dx\,dy = 0 + i(0) = 0$$
by the Cauchy–Riemann equations! (Goursat later removed the extra assumption that $f'$ be continuous a priori.) Cutting narrow bridges between $\Gamma$ and each $C_j$ proves the deformation identity by cancellation along opposing bridge traverses.
\end{proof}

A pivotal prototype is $\oint_{|z - z_0| = R} (z - z_0)^n\,dz$: parametrizing $z = z_0 + R e^{i\theta}$ ($dz = i R e^{i\theta}\,d\theta$) gives
$$\oint_{|z - z_0| = R} (z - z_0)^n\,dz = i R^{n+1}\int_0^{2\pi} e^{i(n+1)\theta}\,d\theta = \begin{cases} 2\pi i, & n = -1, \\ 0, & n \in \mathbb{Z} \setminus \{-1\}. \end{cases}$$`,
          },
          {
            id: '15-2-integral-formula',
            heading: "Cauchy's Integral Formula, Higher Derivatives, and Liouville's Theorem",
            bodyTex: String.raw`Replacing $f(z)$ by $\dfrac{f(z)}{z - z_0}$ inside a loop enclosing $z_0$ and shrinking the deformed contour to a tiny circle $|z - z_0| = \varepsilon \to 0$ isolates $f(z_0)$ cleanly.

\begin{theorem}[Cauchy's Integral Formula & Generalized Derivative Formula]
Let $f(z)$ be analytic inside and on a positively oriented (counterclockwise) simple closed contour $\gamma$. Then for every interior point $z_0$ and every integer $n \ge 0$:
$$f(z_0) = \dfrac{1}{2\pi i}\oint_\gamma \dfrac{f(z)}{z - z_0}\,dz, \qquad f^{(n)}(z_0) = \dfrac{n!}{2\pi i}\oint_\gamma \dfrac{f(z)}{(z - z_0)^{n+1}}\,dz.$$
\end{theorem}

Three far-reaching theorems follow almost immediately:
1. **Infinite Smoothness & Morera's Converse**: Because $\dfrac{1}{(z - z_0)^{n+1}}$ can be differentiated under the integral sign endlessly, every analytic function has derivatives of all orders, each itself analytic. Conversely (**Morera's Theorem**), if $f$ is continuous on $D$ and $\oint_\Delta f\,dz = 0$ around every closed triangle $\Delta \subset D$, then $f$ is analytic on $D$.
2. **Cauchy's Estimates**: If $|f(z)| \le M$ on the circle $|z - z_0| = R$, then $|f^{(n)}(z_0)| \le \dfrac{n!\,M}{R^n}$.
3. **Liouville's Theorem & Fundamental Theorem of Algebra**: If $f$ is **entire** (analytic on all of $\mathbb{C}$) and bounded ($|f(z)| \le M$ everywhere), setting $n = 1$ and letting $R \to \infty$ gives $|f'(z_0)| \le \dfrac{M}{R} \to 0$, so $f(z)$ must be **constant**. Applying Liouville to $1/P(z)$ proves every non-constant complex polynomial $P(z)$ has at least one root in $\mathbb{C}$.`,
          },
        ],
        visualId: 'complex-cauchy-contours',
        workedExamples: [
          {
            id: 'ex-15-2-1',
            number: 'Example 15.2.1',
            title: String.raw`Path Dependence of Non-Analytic $z^*$ vs Cauchy Vanishing`,
            promptTex: String.raw`Evaluate $\oint_C f(z)\,dz$ counterclockwise around the circle $C : |z| = R$ for (a) $f(z) = z^3 + \cos z$ and (b) $f(z) = z^*$. Explain the contrast.`,
            solutionTex: String.raw`\textbf{Step 1: Apply Cauchy–Goursat to the entire function.}
For (a), $f(z) = z^3 + \cos z$ is entire (analytic on all of $\mathbb{C}$, hence inside and on $|z| = R$). By Cauchy–Goursat:
$$\oint_{|z|=R} (z^3 + \cos z)\,dz = 0.$$

\textbf{Step 2: Parametrize the non-analytic conjugate $z^*$.}
For (b), write $z(\theta) = R e^{i\theta}$, so $z^* = R e^{-i\theta}$ and $dz = i R e^{i\theta}\,d\theta$ for $0 \le \theta \le 2\pi$:
$$\oint_{|z|=R} z^*\,dz = \int_0^{2\pi} \left(R e^{-i\theta}\right)\left(i R e^{i\theta}\,d\theta\right) = i R^2 \int_0^{2\pi} d\theta = 2\pi i R^2 \neq 0.$$
Notice $f(z) = z^*$ has $\partial f / \partial z^* = 1 \neq 0$ and fails Cauchy–Riemann everywhere, which is why Cauchy's theorem does not apply (indeed Green's theorem gives $2i \times \text{Area} = 2\pi i R^2$).`,
          },
          {
            id: 'ex-15-2-2',
            number: 'Example 15.2.2',
            title: String.raw`Evaluating Loop Integrals with Cauchy's Generalized Derivative Formula`,
            promptTex: String.raw`Compute the counterclockwise contour integral $I = \oint_{|z| = 3} \dfrac{e^{2z}}{(z - 1)^3}\,dz$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify analyticity of the numerator and locate the pole.}
Let $f(z) = e^{2z}$, which is entire (analytic inside and on $|z| = 3$). The denominator $(z - 1)^3$ has a triple zero at $z_0 = 1$, which lies strictly inside $|z| = 3$ since $|1| < 3$.

\textbf{Step 2: Match against Cauchy's $n$-th derivative formula.}
Comparing with $\oint_\gamma \dfrac{f(z)}{(z - z_0)^{n+1}}\,dz = \dfrac{2\pi i}{n!}f^{(n)}(z_0)$ gives $n + 1 = 3 \implies n = 2$:
$$I = \dfrac{2\pi i}{2!}\left.\dfrac{d^2}{dz^2}\left(e^{2z}\right)\right|_{z=1}.$$

\textbf{Step 3: Differentiate and evaluate.}
Since $\dfrac{d^2}{dz^2}(e^{2z}) = 4e^{2z}$, at $z_0 = 1$ we obtain:
$$I = \pi i \left(4e^2\right) = 4\pi i e^2.$$`,
          },
          {
            id: 'ex-15-2-3',
            number: 'Example 15.2.3',
            title: String.raw`Contour Deformation & Partial Fractions Around Two Poles`,
            promptTex: String.raw`Evaluate $I = \oint_{\Gamma} \dfrac{z + 2}{z(z - 2)}\,dz$ counterclockwise around (a) $|z| = 1$, (b) $|z - 2| = 1$, and (c) $|z| = 4$.`,
            solutionTex: String.raw`\textbf{Step 1: Decompose into partial fractions.}
$$\dfrac{z + 2}{z(z - 2)} = \dfrac{A}{z} + \dfrac{B}{z - 2} \implies A = \dfrac{0 + 2}{-2} = -1, \qquad B = \dfrac{2 + 2}{2} = +2.$$
So the integrand is $-\dfrac{1}{z} + \dfrac{2}{z - 2}$.

\textbf{Step 2: Apply Cauchy's Integral Formula according to which poles lie inside $\Gamma$.}
(a) Inside $|z| = 1$: only $z = 0$ is enclosed ($\dfrac{2}{z-2}$ is analytic inside $|z| \le 1$):
$$I_{(a)} = -\oint_{|z|=1}\dfrac{dz}{z} + 0 = -2\pi i.$$
(b) Inside $|z - 2| = 1$: only $z = 2$ is enclosed ($-\dfrac{1}{z}$ is analytic inside $|z-2| \le 1$):
$$I_{(b)} = 0 + 2\oint_{|z-2|=1}\dfrac{dz}{z-2} = 4\pi i.$$
(c) Inside $|z| = 4$: *both* poles $z = 0$ and $z = 2$ are enclosed; by contour deformation around two small circles:
$$I_{(c)} = -2\pi i + 4\pi i = 2\pi i.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-15-2-1',
            number: '15.5',
            title: String.raw`Cauchy's Integral Formula with Multiple Contours`,
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $\oint_C \dfrac{\cos(\pi z)}{z^2 - 1}\,dz$ counterclockwise if (a) $C : |z - 1| = 1$, (b) $C : |z + 1| = 1$, and (c) $C : |z| = 2$.`,
            hintTex: String.raw`Factor $z^2 - 1 = (z - 1)(z + 1)$ and treat the factor whose zero lies outside $C$ as part of the analytic numerator $f(z)$.`,
            solutionTex: String.raw`(a) Inside $|z - 1| = 1$, write $\dfrac{\cos(\pi z)/(z + 1)}{z - 1}$: $f(z) = \dfrac{\cos(\pi z)}{z + 1}$ is analytic on $|z - 1| \le 1$. Thus
$$I_{(a)} = 2\pi i\,f(1) = 2\pi i\,\dfrac{\cos\pi}{2} = -\pi i.$$
(b) Inside $|z + 1| = 1$, write $\dfrac{\cos(\pi z)/(z - 1)}{z + 1}$:
$$I_{(b)} = 2\pi i\,\dfrac{\cos(-\pi)}{-2} = +\pi i.$$
(c) On $|z| = 2$, both $z = 1$ and $z = -1$ lie inside, so deforming $|z| = 2$ into $|z - 1| = 1$ plus $|z + 1| = 1$ gives $I_{(c)} = -\pi i + \pi i = 0$.`,
          },
          {
            id: 'prob-15-2-2',
            number: '15.6',
            title: String.raw`Higher-Derivative Formula for a Fourth-Order Pole`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\oint_{|z| = 2} \dfrac{\sin z}{z^4}\,dz$ counterclockwise.`,
            hintTex: String.raw`Apply Cauchy's derivative formula with $z_0 = 0$, $n = 3$, and $f(z) = \sin z$.`,
            solutionTex: String.raw`Since $f(z) = \sin z$ is entire and $z_0 = 0$ lies inside $|z| = 2$:
$$\oint_{|z|=2}\dfrac{\sin z}{z^4}\,dz = \dfrac{2\pi i}{3!}\,f'''(0).$$
Because $f'(z) = \cos z$, $f''(z) = -\sin z$, and $f'''(z) = -\cos z$, we have $f'''(0) = -1$. Thus the integral equals $\dfrac{2\pi i}{6}(-1) = -\dfrac{\pi i}{3}$.`,
          },
          {
            id: 'prob-15-2-3',
            number: '15.7',
            title: String.raw`ML-Inequality Bound on a Growing Semicircle`,
            difficulty: 'Standard',
            promptTex: String.raw`Let $\Gamma_R$ be the upper semicircular arc $z = R e^{i\theta}$ ($0 \le \theta \le \pi$, $R > 2$). Prove using the ML-inequality that $\lim_{R \to \infty} \int_{\Gamma_R} \dfrac{z + 1}{z^3 + 4}\,dz = 0$.`,
            hintTex: String.raw`Use the reverse triangle inequality $|z^3 + 4| \ge R^3 - 4$ and arc length $L = \pi R$.`,
            solutionTex: String.raw`Along $\Gamma_R$, $|z| = R > 2$, so $|z + 1| \le R + 1$ and $|z^3 + 4| \ge |z|^3 - 4 = R^3 - 4 > 0$. Thus
$$\left|\dfrac{z + 1}{z^3 + 4}\right| \le \dfrac{R + 1}{R^3 - 4} = M(R).$$
The arc length of $\Gamma_R$ is $L = \pi R$. By the ML-inequality:
$$\left|\int_{\Gamma_R} \dfrac{z + 1}{z^3 + 4}\,dz\right| \le \dfrac{\pi R(R + 1)}{R^3 - 4} \sim \dfrac{\pi}{R} \xrightarrow[R\to\infty]{} 0.$$`,
          },
          {
            id: 'prob-15-2-4',
            number: '15.8',
            title: String.raw`Deriving Cauchy's Estimate and Proving the Fundamental Theorem of Algebra`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Use Cauchy's $n$-th derivative formula on the circle $C_R : |z - z_0| = R$ to prove **Cauchy's estimate**: if $|f(z)| \le M$ on $C_R$, then $|f^{(n)}(z_0)| \le \dfrac{n!\,M}{R^n}$. (b) Deduce **Liouville's Theorem**, and use it on $g(z) = \dfrac{1}{P(z)}$ to prove every non-constant polynomial $P(z)$ has a complex root.`,
            hintTex: String.raw`Bound the integral of $\dfrac{f(z)}{(z - z_0)^{n+1}}$ via the ML-inequality with arc length $2\pi R$. If $P(z) \neq 0$ everywhere, show $|P(z)| \to \infty$ as $|z| \to \infty$, making $1/P(z)$ bounded and entire.`,
            solutionTex: String.raw`(a) On $C_R$, $|z - z_0|^{n+1} = R^{n+1}$ and $|f(z)| \le M$, while $L(C_R) = 2\pi R$. Applying the ML bound to Cauchy's formula:
$$\left|f^{(n)}(z_0)\right| = \dfrac{n!}{2\pi}\left|\oint_{C_R}\dfrac{f(z)}{(z - z_0)^{n+1}}\,dz\right| \le \dfrac{n!}{2\pi}\cdot \dfrac{M}{R^{n+1}}\cdot 2\pi R = \dfrac{n!\,M}{R^n}.$$

(b) For a bounded entire function ($|f(z)| \le M$ for all $z \in \mathbb{C}$), taking $n = 1$ and $R \to \infty$ yields $|f'(z_0)| \le \dfrac{M}{R} \to 0$ for every $z_0 \in \mathbb{C}$, so $f$ is constant (**Liouville's Theorem**).
Now suppose $P(z) = a_n z^n + \dots + a_0$ ($n \ge 1, a_n \neq 0$) had no roots in $\mathbb{C}$. Then $g(z) = 1/P(z)$ would be entire. Because $\lim_{|z|\to\infty}|P(z)| = \infty$, $g(z) \to 0$ outside some large disk $|z| > R_0$, and being continuous on the compact disk $|z| \le R_0$, $|g(z)|$ is bounded everywhere on $\mathbb{C}$. By Liouville's theorem, $1/P(z)$ (and hence $P(z)$) would be constant, contradicting $n \ge 1$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Cauchy–Goursat & Deformation',
            formulaTex: String.raw`\oint_\gamma f(z)\,dz = 0 \quad \text{(simply connected analytic)}, \qquad \oint_{|z-z_0|=R} (z-z_0)^n\,dz = 2\pi i\,\delta_{n,-1}`,
            conditionNote: String.raw`Anticlockwise closed contour around $z_0$`,
          },
          {
            name: "Cauchy's Integral & Derivative Formula",
            formulaTex: String.raw`f^{(n)}(z_0) = \dfrac{n!}{2\pi i}\oint_\gamma \dfrac{f(z)}{(z - z_0)^{n+1}}\,dz \qquad (n = 0, 1, 2, \dots)`,
            conditionNote: String.raw`$f$ analytic inside and on positively oriented $\gamma$, $z_0$ interior`,
          },
          {
            name: 'ML-Inequality & Cauchy Estimate',
            formulaTex: String.raw`\left|\int_\gamma f(z)\,dz\right| \le M L, \qquad |f^{(n)}(z_0)| \le \dfrac{n!\,M}{R^n}`,
            conditionNote: String.raw`Where $M = \sup_{\gamma}|f|$ and $L$ is contour arc length`,
          },
        ],
        commonMistakes: [
          String.raw`Forgetting orientation: traversing $\gamma$ clockwise flips the sign of Cauchy's integral formula to $-2\pi i$ instead of $+2\pi i$.`,
          String.raw`Evaluating $f^{(n)}(z_0)$ when $z_0$ lies *outside* the contour $\gamma$ (if no singularities of the integrand lie inside $\gamma$, the integral is simply $0$!).`,
          String.raw`Applying Cauchy's formula to a function containing $z^*$ or $|z|$ (non-analytic functions violate Cauchy–Goursat!).`,
        ],
      },
      {
        id: '15-3',
        chapterNumber: 15,
        sectionCode: '15.3',
        title: 'Taylor & Laurent Series, Isolated Singularities, and the Residue Theorem',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['1-4', '15-2'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Spectral Resolvent Poles & Bound States',
            context: 'Representing discrete bound-state energies as simple poles and continuum branch cuts of the quantum resolvent operator.',
          },
          {
            pageId: 'rydberg-spectroscopy',
            label: 'Lorentzian Resonance Poles & Linewidths',
            context: 'Connecting complex frequency poles omega_0 - i*gamma/2 directly to spectral absorption linewidths and exponential decay.',
          },
        ],
        learningObjectives: [
          String.raw`Determine exact radii of convergence for complex Taylor series from the distance to the nearest singularity.`,
          String.raw`Construct Laurent series expansions across distinct concentric annuli $r_1 < |z - z_0| < r_2$ by combining positive and negative geometric series.`,
          String.raw`Classify isolated singularities as removable, poles of order $m$, or essential singularities using the principal part of the Laurent series.`,
          String.raw`Compute residues at simple and higher-order poles and apply Cauchy's Residue Theorem to evaluate closed contour integrals.`,
        ],
        overviewTex: String.raw`In real calculus, an infinitely smooth function ($e^{-1/x^2}$) can still fail to equal its Taylor series. In complex analysis, differentiability on an open disk $|z - z_0| < R$ guarantees convergence of the Taylor series throughout that entire disk, stopping only when it encounters the **nearest singularity** in $\mathbb{C}$ (explaining why $\dfrac{1}{1 + x^2}$ on $\mathbb{R}$ fails to converge beyond $|x| = 1$: its complex poles sit at $z = \pm i$!).

When a function is analytic inside a **punctured disk or annulus** $r_1 < |z - z_0| < r_2$ centered on a singularity, Taylor series generalize to **Laurent series** containing negative powers $(z - z_0)^{-n}$. The single coefficient $c_{-1}$ of $(z - z_0)^{-1}$, called the **residue**, is the sole term that survives closed-loop integration, elevating Cauchy's formula into the universal **Residue Theorem**.`,
        lectureBlocks: [
          {
            id: '15-3-taylor-laurent',
            heading: 'Taylor Convergence Radius and Laurent Series in Annuli',
            bodyTex: String.raw`Expanding $\dfrac{1}{w - z} = \dfrac{1}{(w - z_0) - (z - z_0)}$ inside Cauchy's Integral Formula proves both the Taylor and Laurent theorems cleanly.

\begin{theorem}[Laurent Series Expansion]
If $f(z)$ is analytic throughout the open annulus $r_1 < |z - z_0| < r_2$, then $f(z)$ has a unique convergent two-sided expansion:
$$f(z) = \sum_{n=-\infty}^{\infty} c_n (z - z_0)^n = \underbrace{\sum_{n=1}^{\infty} \dfrac{c_{-n}}{(z - z_0)^n}}_{\text{principal part}} + \underbrace{\sum_{n=0}^{\infty} c_n (z - z_0)^n}_{\text{analytic part}},$$
where for any simple closed positively oriented contour $C$ inside the annulus enclosing $|z - z_0| = r_1$,
$$c_n = \dfrac{1}{2\pi i}\oint_C \dfrac{f(w)}{(w - z_0)^{n+1}}\,dw \qquad (n \in \mathbb{Z}).$$
\end{theorem}

For $r_1 = 0$ and $f$ analytic at $z_0$, all negative coefficients $c_{-n}$ vanish and $c_n = f^{(n)}(z_0)/n!$ recovers the **Taylor series**, whose radius of convergence $R$ equals the distance from $z_0$ to the *closest singularity* of $f$ in $\mathbb{C}$. Across distinct concentric annuli separated by circles of singularities, the **same** function $f(z)$ possesses *different* Laurent expansions obtained by expanding each partial-fraction term using $\dfrac{1}{1 - q} = \sum_{k=0}^\infty q^k$ with $|q| < 1$.`,
          },
          {
            id: '15-3-singularities',
            heading: 'Classification of Singularities (Isolated vs Branch Points)',
            bodyTex: String.raw`Suppose $f(z)$ is analytic on a punctured disk $0 < |z - z_0| < R$. The structure of its principal part $\sum_{n=1}^\infty c_{-n}(z - z_0)^{-n}$ classifies the isolated singularity at $z_0$ into three mutually exclusive types:
1. **Removable Singularity** ($c_{-n} = 0$ for all $n \ge 1$): $\lim_{z\to z_0} f(z)$ is finite; redefining $f(z_0) = c_0$ makes $f$ analytic at $z_0$ (example: $\dfrac{\sin z}{z} = 1 - \dfrac{z^2}{6} + \cdots$).
2. **Pole of Order $m \ge 1$** ($c_{-m} \neq 0$ and $c_{-n} = 0$ for all $n > m$): $|f(z)| \to \infty$ as $z \to z_0$, and $(z - z_0)^m f(z)$ has a removable singularity with nonzero limit $c_{-m}$. A pole of order $m = 1$ is a **simple pole**.
3. **Essential Singularity** (infinitely many $c_{-n} \neq 0$): $e^{1/z} = \sum_{n=0}^\infty \dfrac{1}{n!\,z^n}$ has an essential singularity at $z = 0$. By the **Casorati–Weierstrass Theorem** (and **Picard's Great Theorem**), inside every punctured neighborhood of an essential singularity $f(z)$ assumes every complex value (with at most one exception) infinitely often!

In contrast, **branch points** such as $\sqrt{z - z_0}$ or $\operatorname{Log}(z - z_0)$ are **non-isolated** singularities (multi-valued around loops, requiring a **branch cut**).`,
          },
          {
            id: '15-3-residue-theorem',
            heading: "Cauchy's Residue Theorem and Pole Residue Formulas",
            bodyTex: String.raw`Integrating the Laurent series term-by-term around a loop enclosing $z_0$ annihilates every power $(z - z_0)^n$ *except* $n = -1$, yielding $\oint_C f(z)\,dz = 2\pi i\,c_{-1}$. Defining the **residue** $\operatorname{Res}(f, z_0) = c_{-1}$, contour deformation over finitely many enclosed singularities yields the centerpiece of complex integration.

\begin{theorem}[Cauchy's Residue Theorem]
Let $f(z)$ be analytic inside and on a positively oriented simple closed contour $\gamma$, except at finitely many isolated singularities $z_1, z_2, \dots, z_k$ strictly inside $\gamma$. Then
$$\oint_\gamma f(z)\,dz = 2\pi i \sum_{j=1}^{k} \operatorname{Res}(f, z_j).$$
\end{theorem}

Three practical formulas compute residues swiftly without expanding the full Laurent series:
1. **Simple Pole Limit**: $\operatorname{Res}(f, z_0) = \lim_{z \to z_0} (z - z_0)\,f(z)$.
2. **Quotient Rule for Simple Poles**: If $f(z) = \dfrac{p(z)}{q(z)}$ with $p(z_0) \neq 0$, $q(z_0) = 0$, and $q'(z_0) \neq 0$, then
$$\operatorname{Res}(f, z_0) = \dfrac{p(z_0)}{q'(z_0)}.$$
3. **Pole of Order $m$**:
$$\operatorname{Res}(f, z_0) = \dfrac{1}{(m - 1)!}\lim_{z \to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\!\left[(z - z_0)^m f(z)\right].$$`,
          },
        ],
        visualId: 'complex-laurent-residues',
        workedExamples: [
          {
            id: 'ex-15-3-1',
            number: 'Example 15.3.1',
            title: String.raw`Expanding $f(z) = \dfrac{1}{(z - 1)(z - 3)}$ Across Three Concentric Annuli`,
            promptTex: String.raw`Find the Taylor or Laurent series of $f(z) = \dfrac{1}{(z - 1)(z - 3)}$ centered at $z_0 = 0$ valid in each region: (a) $|z| < 1$, (b) $1 < |z| < 3$, and (c) $|z| > 3$.`,
            solutionTex: String.raw`\textbf{Step 1: Partial-fraction decomposition.}
$$f(z) = \dfrac{1}{2}\left(\dfrac{1}{z - 3} - \dfrac{1}{z - 1}\right).$$

\textbf{Step 2: Expand in (a) the inner disk $|z| < 1$.}
Both $|z| < 1$ and $|z/3| < 1/3 < 1$ hold, so both terms yield Taylor series:
$$\dfrac{1}{z - 1} = -\sum_{n=0}^{\infty} z^n, \qquad \dfrac{1}{z - 3} = -\dfrac{1}{3}\dfrac{1}{1 - z/3} = -\sum_{n=0}^{\infty}\dfrac{z^n}{3^{n+1}},$$
giving
$$f(z) = \dfrac{1}{2}\sum_{n=0}^{\infty}\left(1 - \dfrac{1}{3^{n+1}}\right)z^n \qquad (|z| < 1).$$

\textbf{Step 3: Expand in (b) the intermediate annulus $1 < |z| < 3$.}
Now $|1/z| < 1$ while $|z/3| < 1$. Expand $\dfrac{1}{z - 1} = \dfrac{1}{z(1 - 1/z)} = \sum_{k=0}^\infty \dfrac{1}{z^{k+1}} = \sum_{n=1}^\infty z^{-n}$ while keeping the Taylor series for $\dfrac{1}{z - 3}$:
$$f(z) = -\dfrac{1}{2}\sum_{n=1}^{\infty} z^{-n} - \dfrac{1}{2}\sum_{n=0}^{\infty} \dfrac{z^n}{3^{n+1}} \qquad (1 < |z| < 3).$$

\textbf{Step 4: Expand in (c) the outer annulus $|z| > 3$.}
Factor $z$ from both denominators ($|1/z| < 1$ and $|3/z| < 1$):
$$f(z) = \dfrac{1}{2}\sum_{n=1}^{\infty} \left(3^{n-1} - 1\right) z^{-n} \qquad (|z| > 3).$$`,
          },
          {
            id: 'ex-15-3-2',
            number: 'Example 15.3.2',
            title: String.raw`Classifying Singularities and Computing Residues via Series and Rules`,
            promptTex: String.raw`Identify the type and order of every finite singularity and compute all residues of: (a) $f(z) = \dfrac{\cos z}{z^2(z - \pi)}$, and (b) $g(z) = \dfrac{e^z - 1 - z}{z^4}$.`,
            solutionTex: String.raw`\textbf{Step 1: Analyze $f(z) = \dfrac{\cos z}{z^2(z - \pi)}$.}
At $z = \pi$: $\cos\pi = -1 \neq 0$ and $(z - \pi)$ has a simple zero, so $z = \pi$ is a **simple pole**:
$$\operatorname{Res}(f, \pi) = \lim_{z \to \pi}(z - \pi)f(z) = \dfrac{\cos\pi}{\pi^2} = -\dfrac{1}{\pi^2}.$$
At $z = 0$: $\cos 0 = 1 \neq 0$ and $z^2$ gives a **pole of order $2$**:
$$\operatorname{Res}(f, 0) = \lim_{z \to 0}\dfrac{d}{dz}\left(\dfrac{\cos z}{z - \pi}\right) = \left.\dfrac{-\sin z\,(z - \pi) - \cos z}{(z - \pi)^2}\right|_{z=0} = \dfrac{0 - 1}{\pi^2} = -\dfrac{1}{\pi^2}.$$

\textbf{Step 2: Analyze $g(z) = \dfrac{e^z - 1 - z}{z^4}$ via its Laurent series at $z = 0$.}
Expanding $e^z = 1 + z + \dfrac{z^2}{2!} + \dfrac{z^3}{3!} + \dfrac{z^4}{4!} + \cdots$:
$$g(z) = \dfrac{1}{z^4}\left(\dfrac{z^2}{2} + \dfrac{z^3}{6} + \dfrac{z^4}{24} + \cdots\right) = \dfrac{1}{2z^2} + \dfrac{1}{6z} + \dfrac{1}{24} + \cdots.$$
Hence $z = 0$ is a **pole of order $2$** (NOT order $4$!) with $\operatorname{Res}(g, 0) = \dfrac{1}{6}$.`,
          },
          {
            id: 'ex-15-3-3',
            number: 'Example 15.3.3',
            title: String.raw`Residue Theorem Around Simple and Double Interior Poles`,
            promptTex: String.raw`Evaluate $I = \oint_{|z| = 2} \dfrac{z^2 + 1}{z(z - 1)^2(z + 3)}\,dz$ counterclockwise.`,
            solutionTex: String.raw`\textbf{Step 1: Locate poles inside $|z| = 2$.}
The integrand has singularities at $z = 0$ (simple pole), $z = 1$ (order $2$), and $z = -3$ (simple pole). Only $z = 0$ and $z = 1$ lie inside $|z| = 2$ ($|-3| = 3 > 2$ is outside).

\textbf{Step 2: Compute residues at $z = 0$ and $z = 1$.}
At $z = 0$:
$$\operatorname{Res}(f, 0) = \lim_{z \to 0} z f(z) = \dfrac{0 + 1}{(0 - 1)^2(0 + 3)} = \dfrac{1}{3}.$$
At $z = 1$ (order $2$): set $h(z) = (z - 1)^2 f(z) = \dfrac{z^2 + 1}{z(z + 3)} = \dfrac{z^2 + 1}{z^2 + 3z}$:
$$\operatorname{Res}(f, 1) = h'(1) = \left.\dfrac{2z(z^2 + 3z) - (z^2 + 1)(2z + 3)}{(z^2 + 3z)^2}\right|_{z=1} = \dfrac{2(4) - 2(5)}{4^2} = -\dfrac{2}{16} = -\dfrac{1}{8}.$$

\textbf{Step 3: Sum residues inside the contour.}
$$I = 2\pi i\left(\dfrac{1}{3} - \dfrac{1}{8}\right) = 2\pi i\left(\dfrac{5}{24}\right) = \dfrac{5\pi i}{12}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-15-3-1',
            number: '15.9',
            title: String.raw`Radius of Convergence & Laurent Series of $e^{1/z^2}$`,
            difficulty: 'Foundational',
            promptTex: String.raw`(a) Without computing any coefficients, find the Taylor radius of convergence of $f(z) = \dfrac{z + 1}{z^2 - 4z + 13}$ centered at $z_0 = 1$. (b) Write the Laurent series of $g(z) = z^3 e^{-2/z}$ centered at $z = 0$ and find $\operatorname{Res}(g, 0)$.`,
            hintTex: String.raw`For (a), find the roots of $z^2 - 4z + 13 = 0$ and their distance to $z_0 = 1$. For (b), expand $e^w = \sum_{n=0}^\infty \dfrac{w^n}{n!}$ with $w = -2/z$.`,
            solutionTex: String.raw`(a) The denominator vanishes at $z = 2 \pm 3i$. The distance from $z_0 = 1$ to both poles is $|(2 \pm 3i) - 1| = |1 \pm 3i| = \sqrt{1^2 + 3^2} = \sqrt{10}$. Thus $R = \sqrt{10}$.

(b) $g(z) = z^3 \sum_{n=0}^{\infty} \dfrac{(-2)^n}{n!\,z^n} = \sum_{n=0}^{\infty} \dfrac{(-2)^n}{n!}\,z^{3 - n} = z^3 - 2z^2 + 2z - \dfrac{4}{3} + \dfrac{2}{3z} - \dots$ (essential singularity at $z = 0$). Reading the $z^{-1}$ term ($n = 4$):
$$\operatorname{Res}(g, 0) = \dfrac{(-2)^4}{4!} = \dfrac{16}{24} = \dfrac{2}{3}.$$`,
          },
          {
            id: 'prob-15-3-2',
            number: '15.10',
            title: String.raw`Quotient Rule for Infinite Trigonometric Poles`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $I = \oint_{|z| = 4} \dfrac{e^z}{\sinh z}\,dz$ counterclockwise.`,
            hintTex: String.raw`Find all zeros of $\sinh z = 0$ inside $|z| = 4$ (remember $\sinh(i k \pi) = i\sin(k\pi) = 0$!) and use $\operatorname{Res}(p/q, z_k) = p(z_k)/q'(z_k)$.`,
            solutionTex: String.raw`Zeros of $\sinh z = 0$ occur at $z_k = i k \pi$ ($k \in \mathbb{Z}$), all simple because $\dfrac{d}{dz}\sinh z = \cosh(i k\pi) = (-1)^k \neq 0$. Since $\pi \approx 3.1416 < 4 < 2\pi \approx 6.283$, exactly three poles lie inside $|z| = 4$: $z = 0, +i\pi, -i\pi$.

Using $p(z_k)/q'(z_k) = e^{z_k}/\cosh(z_k)$:
$$\operatorname{Res}(0) = \dfrac{1}{1} = 1, \quad \operatorname{Res}(+i\pi) = \dfrac{e^{i\pi}}{\cosh(i\pi)} = \dfrac{-1}{-1} = 1, \quad \operatorname{Res}(-i\pi) = \dfrac{e^{-i\pi}}{\cosh(-i\pi)} = \dfrac{-1}{-1} = 1.$$
By the Residue Theorem, $I = 2\pi i(1 + 1 + 1) = 6\pi i$.`,
          },
          {
            id: 'prob-15-3-3',
            number: '15.11',
            title: String.raw`Third-Order Pole Residue & Contour Evaluation`,
            difficulty: 'Standard',
            promptTex: String.raw`Compute $I = \oint_{|z - 1| = 3} \dfrac{z^2}{(z - 2)^3(z + 5)}\,dz$ counterclockwise.`,
            hintTex: String.raw`Check whether $z = 2$ and $z = -5$ lie inside $|z - 1| = 3$. Then compute the order-$3$ pole residue at $z = 2$.`,
            solutionTex: String.raw`Check distances from $z = 1$: $|2 - 1| = 1 < 3$ (inside) while $|-5 - 1| = 6 > 3$ (outside). Let $h(z) = \dfrac{z^2}{z + 5}$. Using the order-$3$ pole formula:
$$\operatorname{Res}(f, 2) = \dfrac{1}{2!} h''(2).$$
Compute $h'(z) = \dfrac{2z(z + 5) - z^2}{(z + 5)^2} = \dfrac{z^2 + 10z}{(z + 5)^2} = 1 - \dfrac{25}{(z + 5)^2}$ (writing $h(z) = z - 5 + \dfrac{25}{z + 5}$ makes differentiation effortless!).
Thus $h''(z) = \dfrac{50}{(z + 5)^3}$, so at $z = 2$:
$$\operatorname{Res}(f, 2) = \dfrac{1}{2}\cdot\dfrac{50}{7^3} = \dfrac{25}{343} \implies I = 2\pi i\left(\dfrac{25}{343}\right) = \dfrac{50\pi i}{343}.$$`,
          },
          {
            id: 'prob-15-3-4',
            number: '15.12',
            title: String.raw`Residue at Infinity and Evaluating Outside-Poles Sums`,
            difficulty: 'Derivation',
            promptTex: String.raw`For a function $f(z)$ analytic for $|z| > R_0$, define the **residue at infinity** via $\operatorname{Res}(f, \infty) = -\dfrac{1}{2\pi i}\oint_{|z|=R} f(z)\,dz$ ($R > R_0$, oriented positively). Substituting $z = 1/w$ ($dz = -dw/w^2$), prove that
$$\operatorname{Res}(f, \infty) = \operatorname{Res}_{w=0}\!\left[-\dfrac{1}{w^2}f\!\left(\dfrac{1}{w}\right)\right],$$
and verify for any rational function $f(z) = \dfrac{P(z)}{Q(z)}$ with finitely many poles that $\sum_{z_k \in \mathbb{C}} \operatorname{Res}(f, z_k) + \operatorname{Res}(f, \infty) = 0$. Use this to evaluate $\oint_{|z| = 5} \dfrac{z^{10}}{(z^2 + 1)(z^9 - 1)}\,dz$ in two lines.`,
            hintTex: String.raw`Check orientation reversal under $z = 1/w$: counterclockwise $|z| = R$ becomes clockwise $|w| = 1/R$. For large $z$, $\dfrac{z^{10}}{(z^2+1)(z^9-1)} = \dfrac{1}{z}\left(1 - \dfrac{1}{z^2} + \cdots\right)$.`,
            solutionTex: String.raw`As $z = R e^{i\theta}$ moves counterclockwise ($\theta : 0 \to 2\pi$), $w = 1/z = (1/R)e^{-i\theta}$ traverses $|w| = 1/R$ **clockwise** (adding a minus sign to switch to counterclockwise $+C_w$), while $dz = -\dfrac{dw}{w^2}$ adds another minus sign:
$$\operatorname{Res}(f, \infty) = -\dfrac{1}{2\pi i}\left(-\oint_{C_w} f(1/w)\left(-\dfrac{dw}{w^2}\right)\right) = \dfrac{1}{2\pi i}\oint_{C_w}\left[-\dfrac{1}{w^2}f\!\left(\dfrac{1}{w}\right)\right]dw = \operatorname{Res}_{w=0}\!\left[-\dfrac{1}{w^2}f\!\left(\dfrac{1}{w}\right)\right].$$
For a circle $|z| = R$ enclosing *all* finite poles $z_k$, the Residue Theorem equates $\dfrac{1}{2\pi i}\oint_{|z|=R} f\,dz$ with $\sum_k \operatorname{Res}(f, z_k) = -\operatorname{Res}(f, \infty)$, proving the zero-sum theorem.

For $f(z) = \dfrac{z^{10}}{(z^2+1)(z^9-1)}$, all $11$ poles lie inside $|z| = 5$ ($|z|=1 < 5$). Expanding at large $z$:
$$f(z) = \dfrac{1}{z}\dfrac{1}{(1 + z^{-2})(1 - z^{-9})} = \dfrac{1}{z} - \dfrac{1}{z^3} + \cdots \implies c_{-1} = 1 \implies \operatorname{Res}(f, \infty) = -1.$$
Hence $\sum \operatorname{Res}(f, z_k) = -\operatorname{Res}(f, \infty) = +1$, so the integral equals $2\pi i$ immediately!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Laurent Coefficient Formula',
            formulaTex: String.raw`f(z) = \sum_{n=-\infty}^{\infty} c_n(z - z_0)^n, \qquad c_n = \dfrac{1}{2\pi i}\oint_C \dfrac{f(w)}{(w - z_0)^{n+1}}\,dw`,
            conditionNote: String.raw`Valid throughout open annulus $r_1 < |z - z_0| < r_2$`,
          },
          {
            name: "Cauchy's Residue Theorem",
            formulaTex: String.raw`\oint_\gamma f(z)\,dz = 2\pi i \sum_{j=1}^{k}\operatorname{Res}(f, z_j), \qquad \operatorname{Res}(f, z_j) = c_{-1}`,
            conditionNote: String.raw`Positively oriented $\gamma$ enclosing isolated poles $z_1, \dots, z_k$`,
          },
          {
            name: 'Simple & Order-$m$ Pole Formulas',
            formulaTex: String.raw`\operatorname{Res}\!\left(\dfrac{p}{q}, z_0\right) = \dfrac{p(z_0)}{q'(z_0)}, \qquad \operatorname{Res}(f, z_0) = \dfrac{1}{(m-1)!}\lim_{z\to z_0}\dfrac{d^{m-1}}{dz^{m-1}}\!\left[(z-z_0)^m f(z)\right]`,
            conditionNote: String.raw`Simple pole $q(z_0)=0\neq q'(z_0)$ vs pole of order $m$`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $c_{-1}$ from the *wrong* annulus expansion (the residue at $z_0$ must come from the Laurent series valid in $0 < |z - z_0| < \varepsilon$, NOT an outer $|z| > R$ expansion!).`,
          String.raw`Misidentifying the order $m$ of a pole when the numerator also vanishes at $z_0$: check the *net* power $(z - z_0)^{-m}$ (zeros cancel poles!).`,
          String.raw`Forgetting the factor $\dfrac{1}{(m - 1)!}$ or missing an interior pole when computing higher-order pole residues.`,
        ],
      },
      {
        id: '15-4',
        chapterNumber: 15,
        sectionCode: '15.4',
        title: "Real Integrals by Contour Methods, Branch Cuts, Jordan's Lemma, and Kramers–Kronig",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['4-3', '8-4', '9-4', '15-3'],
        chemistryConnections: [
          {
            pageId: 'spectrophotometry',
            label: 'Kramers–Kronig Optical Dispersion',
            context: 'Relating refractive index dispersion and absorption spectra via causal upper-half-plane analyticity.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Bromwich Laplace Inversion',
            context: 'Inverting complex s-plane kinetic and diffusive transfer functions back to real-time concentrations.',
          },
        ],
        learningObjectives: [
          String.raw`Evaluate trigonometric unit-circle integrals $\int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta$ by substituting $z = e^{i\theta}$.`,
          String.raw`Apply upper/lower semicircular closure and Jordan's Lemma to compute improper rational and Fourier integrals $\int_{-\infty}^\infty f(x)e^{iax}\,dx$.`,
          String.raw`Use semicircular indentations and the half-residue rule to compute Cauchy Principal Value integrals with simple poles on the real axis.`,
          String.raw`Apply keyhole branch-cut contours, Bromwich Laplace inversion, and causal upper-half-plane analyticity to derive Kramers–Kronig spectroscopy relations.`,
        ],
        overviewTex: String.raw`Complex contour integration turns difficult real definite and improper integrals into algebraic residue sums. By embedding real axes or $[0, 2\pi]$ circles inside closed complex loops whose auxiliary arcs vanish as $R \to \infty$ (via the ML bound or **Jordan's Lemma**) or contribute predictable fractional residues as $\varepsilon \to 0$, integrals from statistical mechanics, scattering theory, Fourier transforms, and inverse Laplace transforms yield closed-form exact answers.

In spectroscopy and linear response physics, the **causality principle** (no response precedes the electric field perturbation) forces the complex susceptibility $\chi(\omega) = \chi'(\omega) + i\chi''(\omega)$ to be analytic throughout the upper half-plane. Applying Cauchy's theorem immediately produces the **Kramers–Kronig relations**, connecting measurable absorption spectra $\chi''(\omega)$ directly to refractive dispersion $\chi'(\omega)$.`,
        lectureBlocks: [
          {
            id: '15-4-trig-and-rational',
            heading: "Unit-Circle Trigonometric Integrals & Jordan's Lemma",
            bodyTex: String.raw`1. **Trigonometric Integrals**: On the unit circle $z = e^{i\theta}$ ($0 \le \theta \le 2\pi$), substituting
$$\cos\theta = \dfrac{z + z^{-1}}{2}, \qquad \sin\theta = \dfrac{z - z^{-1}}{2i}, \qquad d\theta = \dfrac{dz}{i z}$$
turns any rational integral $\int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta$ directly into $\oint_{|z|=1} \tilde{R}(z)\,dz$, solved by summing residues inside $|z| < 1$.

2. **Improper Integrals & Jordan's Lemma**: For $\int_{-\infty}^\infty \dfrac{P(x)}{Q(x)}\,dx$ with $Q(x) \neq 0$ on $\mathbb{R}$ and $\deg Q \ge \deg P + 2$, the ML bound kills the upper semicircle $\Gamma_R$ ($|f| \sim R^{-2}$, length $\pi R$), giving $\int_{-\infty}^\infty f(x)\,dx = 2\pi i \sum_{\operatorname{Im} z_k > 0}\operatorname{Res}(f, z_k)$.

When $f(z)e^{i a z}$ decays only as $|f(z)| \to 0$ (even at $O(R^{-1})$!), the exponential oscillation creates rapid decay away from the real axis:

\begin{lemma}[Jordan's Lemma]
If $f(z) \to 0$ uniformly on the upper semicircle $\Gamma_R^+ : z = R e^{i\theta}$ ($0 \le \theta \le \pi$) as $R \to \infty$ and $a > 0$, then
$$\lim_{R\to\infty}\int_{\Gamma_R^+} f(z)\,e^{i a z}\,dz = 0.$$
Because $\sin\theta \ge \dfrac{2}{\pi}\theta$ on $[0, \pi/2]$ gives $|e^{ia R(\cos\theta + i\sin\theta)}| = e^{-a R\sin\theta} \le e^{-2a R\theta/\pi}$, integrating over $\theta$ cancels the $R$ in $dz = i R e^{i\theta}\,d\theta$. For $a < 0$, close in the **lower** half-plane $\Gamma_R^-$ instead (giving $-2\pi i \sum_{\operatorname{Im} z_k < 0}\operatorname{Res}$).
\end{lemma}`,
          },
          {
            id: '15-4-indented-keyhole',
            heading: 'Indented Contours, Keyhole Branch Cuts, and Bromwich Inversion',
            bodyTex: String.raw`When a simple pole $x_0$ lies directly on the real axis, the improper integral exists in the **Cauchy Principal Value** sense:
$$\operatorname{PV}\int_{-\infty}^{\infty} f(x)\,dx = \lim_{\varepsilon \to 0^+}\left(\int_{-\infty}^{x_0 - \varepsilon} f(x)\,dx + \int_{x_0 + \varepsilon}^{\infty} f(x)\,dx\right).$$
Indenting around $x_0$ by a small upper semicircle $C_\varepsilon^+$ ($z = x_0 + \varepsilon e^{i\theta}$, traversed *clockwise* from $\pi$ to $0$) contributes $-\pi i\,\operatorname{Res}(f, x_0)$ (a **half-residue**!). Indenting below contributes $+\pi i\,\operatorname{Res}(f, x_0)$.

For multi-valued integrands like $x^{\alpha - 1}$ ($0 < \alpha < 1$) integrated over $(0, \infty)$, place the branch cut along $[0, \infty)$ so $z = r e^{i\theta}$ has $\theta = 0$ on the top edge ($z^{\alpha-1} = r^{\alpha-1}$) and $\theta = 2\pi$ on the bottom edge ($z^{\alpha-1} = r^{\alpha-1}e^{2\pi i(\alpha-1)}$), closing a **keyhole contour**.

Similarly, inverting a Laplace transform $F(s)$ (§ 9.4) uses the **Bromwich integral**:
$$f(t) = \dfrac{1}{2\pi i}\int_{\gamma - i\infty}^{\gamma + i\infty} e^{s t} F(s)\,ds = \sum_{\text{all } s_k} \operatorname{Res}\!\left(e^{s t}F(s), s_k\right) \qquad (t > 0),$$
closing to the *left* ($\operatorname{Re} s < \gamma$) where $\operatorname{Re}(st) < 0$ makes $e^{st}$ decay by Jordan's Lemma!`,
          },
          {
            id: '15-4-kramers-kronig',
            heading: 'Causality and the Kramers–Kronig Relations',
            bodyTex: String.raw`A physical linear susceptibility $\chi(\omega) = \int_0^\infty G(t)e^{i\omega t}\,dt$ integrates only causal times $t \ge 0$ ($G(t) = 0$ for $t < 0$). Extending $\omega$ into the complex upper half-plane $\operatorname{Im}(\omega) > 0$ inserts the exponential damping factor $e^{-\operatorname{Im}(\omega)\,t}$, making $\chi(\omega)$ **analytic in the entire upper half-plane** (assuming $|\chi(\omega)| \to 0$ as $|\omega| \to \infty$).

Closing a semicircle in the upper half-plane and indenting *above* $\omega' = \omega \in \mathbb{R}$ gives $\operatorname{PV}\int_{-\infty}^\infty \dfrac{\chi(\omega')}{\omega' - \omega}\,d\omega' = +i\pi\chi(\omega)$ (since the pole at $\omega' = \omega$ is bypassed above, leaving zero poles inside: $\operatorname{PV} - i\pi\chi(\omega) = 0$!). Writing $\chi = \chi' + i\chi''$, separating real and imaginary parts, and folding negative frequencies using reality symmetry $\chi(-\omega) = \chi^*(\omega)$ ($\chi'(-\omega) = \chi'(\omega)$, $\chi''(-\omega) = -\chi''(\omega)$) produces the celebrated **Kramers–Kronig dispersion relations**:

\begin{theorem}[Kramers–Kronig Relations]
For any causal linear response function $\chi(\omega) = \chi'(\omega) + i\chi''(\omega)$ analytic in $\operatorname{Im}(\omega) > 0$ with $|\chi(\omega)| \to 0$ as $|\omega| \to \infty$:
$$\chi'(\omega) = \dfrac{2}{\pi}\operatorname{PV}\int_{0}^{\infty} \dfrac{\omega'\,\chi''(\omega')}{\omega'^2 - \omega^2}\,d\omega', \qquad \chi''(\omega) = -\dfrac{2\omega}{\pi}\operatorname{PV}\int_{0}^{\infty} \dfrac{\chi'(\omega')}{\omega'^2 - \omega^2}\,d\omega'.$$
\end{theorem}`,
          },
        ],
        visualId: 'complex-contour-applications',
        workedExamples: [
          {
            id: 'ex-15-4-1',
            number: 'Example 15.4.1',
            title: String.raw`Fourier Transform of a Lorentzian via Jordan's Lemma`,
            promptTex: String.raw`Evaluate $I(a) = \int_{-\infty}^{\infty} \dfrac{\cos(a x)}{x^2 + \gamma^2}\,dx$ for real $a \in \mathbb{R}$ and $\gamma > 0$.`,
            solutionTex: String.raw`\textbf{Step 1: Replace $\cos(ax)$ by $\operatorname{Re}(e^{i a x})$ and select the half-plane.}
Write $I(a) = \operatorname{Re}\int_{-\infty}^{\infty} \dfrac{e^{i |a| x}}{x^2 + \gamma^2}\,dx$ (using parity $\cos(ax) = \cos(|a|x)$ so $|a| \ge 0$). Since $|a| \ge 0$ and $\left|\dfrac{1}{z^2 + \gamma^2}\right| \sim R^{-2} \to 0$, close in the **upper half-plane** $\Gamma_R^+$, where the arc integral vanishes by Jordan's Lemma (and ML bound).

\textbf{Step 2: Identify interior poles and compute the residue.}
Factor $z^2 + \gamma^2 = (z - i\gamma)(z + i\gamma)$. Only $z = +i\gamma$ lies in $\operatorname{Im} z > 0$:
$$\operatorname{Res}\!\left(\dfrac{e^{i|a|z}}{z^2 + \gamma^2},\,i\gamma\right) = \dfrac{e^{i|a|(i\gamma)}}{2(i\gamma)} = \dfrac{e^{-|a|\gamma}}{2i\gamma}.$$

\textbf{Step 3: Apply the Residue Theorem.}
$$I(a) = \operatorname{Re}\!\left[2\pi i\cdot \dfrac{e^{-|a|\gamma}}{2i\gamma}\right] = \dfrac{\pi}{\gamma}e^{-|a|\gamma}.$$`,
          },
          {
            id: 'ex-15-4-2',
            number: 'Example 15.4.2',
            title: String.raw`Indented Contour for the Dirichlet Sine Integral`,
            promptTex: String.raw`Prove that $\int_0^\infty \dfrac{\sin x}{x}\,dx = \dfrac{\pi}{2}$ using an indented upper-half-plane contour.`,
            solutionTex: String.raw`\textbf{Step 1: Embed in $\dfrac{e^{iz}}{z}$ and bypass the pole at $z = 0$.}
Notice $\dfrac{\sin x}{x} = \operatorname{Im}\left(\dfrac{e^{ix}}{x}\right)$ on $x \neq 0$. Consider $\oint_\gamma \dfrac{e^{iz}}{z}\,dz$ around the contour consisting of $[-R, -\varepsilon]$, an upper clockwise small semicircle $C_\varepsilon^+$, $[\varepsilon, R]$, and an upper counterclockwise large semicircle $\Gamma_R^+$.

\textbf{Step 2: Apply Cauchy's theorem and take limits $R \to \infty$, $\varepsilon \to 0^+$.}
Because $e^{iz}/z$ is analytic everywhere inside $\gamma$ (the origin $z = 0$ is excluded outside!), the closed loop integral is $0$.
1. By Jordan's Lemma, $\int_{\Gamma_R^+} \dfrac{e^{iz}}{z}\,dz \to 0$ as $R \to \infty$ (since $|1/z| = 1/R \to 0$).
2. On the clockwise indentation $C_\varepsilon^+$ ($z = \varepsilon e^{i\theta}$, $\theta : \pi \to 0$), $e^{iz} = 1 + O(\varepsilon)$, so
$$\int_{C_\varepsilon^+}\dfrac{e^{iz}}{z}\,dz \xrightarrow[\varepsilon \to 0^+]{} -\pi i\,\operatorname{Res}\!\left(\dfrac{e^{iz}}{z}, 0\right) = -\pi i(1) = -\pi i.$$

\textbf{Step 3: Take imaginary parts.}
$$\operatorname{PV}\int_{-\infty}^{\infty} \dfrac{e^{ix}}{x}\,dx - \pi i = 0 \implies \int_{-\infty}^{\infty}\dfrac{\sin x}{x}\,dx = \operatorname{Im}(\pi i) = \pi.$$
By even symmetry of $\dfrac{\sin x}{x}$, $\int_0^\infty \dfrac{\sin x}{x}\,dx = \dfrac{\pi}{2}$.`,
          },
          {
            id: 'ex-15-4-3',
            number: 'Example 15.4.3',
            title: String.raw`Keyhole Branch-Cut Integral $\int_0^\infty \dfrac{x^{\alpha-1}}{1 + x}\,dx$ ($0 < \alpha < 1$)`,
            promptTex: String.raw`Using a keyhole contour around the branch cut $[0, \infty)$, prove Euler's reflection integral:
$$\int_0^\infty \dfrac{x^{\alpha - 1}}{1 + x}\,dx = \dfrac{\pi}{\sin(\pi\alpha)} \qquad (0 < \alpha < 1).$$`,
            solutionTex: String.raw`\textbf{Step 1: Define the branch and keyhole contour.}
Choose the branch $0 < \arg(z) < 2\pi$ cut along the positive real axis, so $z^{\alpha - 1} = r^{\alpha - 1}e^{i(\alpha - 1)\theta}$. Integrate $\dfrac{z^{\alpha-1}}{1+z}$ along the top edge ($r : \varepsilon \to R, \theta = 0$), large circle $|z| = R$, bottom return edge ($r : R \to \varepsilon, \theta = 2\pi$), and small circle $|z| = \varepsilon$ clockwise.

\textbf{Step 2: Show both circular arc integrals vanish.}
On $|z| = R$: $\left|\int_{|z|=R}\right| \le \dfrac{R^{\alpha-1}}{R - 1}\cdot 2\pi R \sim R^{\alpha - 1} \to 0$ (since $\alpha < 1$).
On $|z| = \varepsilon$: $\left|\int_{|z|=\varepsilon}\right| \le \dfrac{\varepsilon^{\alpha-1}}{1 - \varepsilon}\cdot 2\pi \varepsilon \sim \varepsilon^{\alpha} \to 0$ (since $\alpha > 0$).

\textbf{Step 3: Combine the branch edges with the pole at $z = -1 = e^{i\pi}$.}
The top edge gives $I$, while the bottom edge returns with $e^{2\pi i(\alpha-1)} = e^{2\pi i\alpha}$, yielding $(1 - e^{2\pi i\alpha})I$. Inside the keyhole sits one simple pole at $z = -1 = e^{i\pi}$:
$$(1 - e^{2\pi i\alpha})\,I = 2\pi i\,\operatorname{Res}\!\left(\dfrac{z^{\alpha-1}}{1+z}, e^{i\pi}\right) = 2\pi i\,e^{i\pi(\alpha - 1)} = -2\pi i\,e^{i\pi\alpha}.$$
Dividing by $1 - e^{2\pi i\alpha} = -2i e^{i\pi\alpha}\sin(\pi\alpha)$ gives
$$I = \dfrac{-2\pi i e^{i\pi\alpha}}{-2i e^{i\pi\alpha}\sin(\pi\alpha)} = \dfrac{\pi}{\sin(\pi\alpha)}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-15-4-1',
            number: '15.13',
            title: String.raw`Unit-Circle Trigonometric Integral`,
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $I = \int_0^{2\pi} \dfrac{d\theta}{a + b\cos\theta}$ for real constants $a > |b| > 0$.`,
            hintTex: String.raw`Substitute $z = e^{i\theta}$, $\cos\theta = \dfrac{z + z^{-1}}{2}$, $d\theta = \dfrac{dz}{iz}$, and locate which quadratic root lies inside $|z| < 1$.`,
            solutionTex: String.raw`Substituting $z = e^{i\theta}$ converts the integral to
$$I = \oint_{|z|=1} \dfrac{dz/(iz)}{a + \dfrac{b}{2}(z + z^{-1})} = \dfrac{2}{i b}\oint_{|z|=1}\dfrac{dz}{z^2 + \dfrac{2a}{b}z + 1}.$$
The roots are $z_{\pm} = -\dfrac{a}{b} \pm \sqrt{\dfrac{a^2}{b^2} - 1}$, satisfying $z_+ z_- = 1$. Since $a > |b|$, the root strictly inside $|z| < 1$ is $z_1 = -\dfrac{a}{b} + \operatorname{sgn}(b)\sqrt{\dfrac{a^2}{b^2} - 1}$ (having smaller magnitude than the other root!). The derivative at $z_1$ is $2z_1 + \dfrac{2a}{b} = 2\operatorname{sgn}(b)\sqrt{\dfrac{a^2}{b^2} - 1} = \dfrac{2}{b}\sqrt{a^2 - b^2}$ (since $b \operatorname{sgn}(b) = |b|$). Hence
$$I = 2\pi i \cdot \dfrac{2}{i b}\cdot\dfrac{b}{2\sqrt{a^2 - b^2}} = \dfrac{2\pi}{\sqrt{a^2 - b^2}}.$$`,
          },
          {
            id: 'prob-15-4-2',
            number: '15.14',
            title: String.raw`Improper Rational Integral with Fourth-Order Poles`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $I = \int_{-\infty}^{\infty} \dfrac{dx}{(x^2 + 1)(x^2 + 4)}$.`,
            hintTex: String.raw`Close in the upper half-plane, where only $z = i$ and $z = 2i$ reside.`,
            solutionTex: String.raw`Since $\left|\dfrac{1}{(z^2+1)(z^2+4)}\right| \sim R^{-4}$, the upper semicircle vanishes as $R \to \infty$. The poles in $\operatorname{Im} z > 0$ are simple poles at $z = i$ and $z = 2i$:
$$\operatorname{Res}(f, i) = \dfrac{1}{(2i)(-1 + 4)} = \dfrac{1}{6i}, \qquad \operatorname{Res}(f, 2i) = \dfrac{1}{(-4 + 1)(4i)} = -\dfrac{1}{12i}.$$
Thus $I = 2\pi i\left(\dfrac{1}{6i} - \dfrac{1}{12i}\right) = 2\pi\left(\dfrac{1}{12}\right) = \dfrac{\pi}{6}$.`,
          },
          {
            id: 'prob-15-4-3',
            number: '15.15',
            title: String.raw`Bromwich Inversion of a Damped Oscillator Transform`,
            difficulty: 'Standard',
            promptTex: String.raw`Use the Bromwich contour residue sum $f(t) = \sum \operatorname{Res}\bigl(e^{st} F(s), s_k\bigr)$ ($t > 0$) to invert $F(s) = \dfrac{1}{(s + a)(s^2 + \omega^2)}$ ($a > 0, \omega > 0$).`,
            hintTex: String.raw`Sum residues at the three simple poles $s = -a$ and $s = \pm i\omega$, then simplify complex conjugates into $\cos(\omega t)$ and $\sin(\omega t)$.`,
            solutionTex: String.raw`The simple poles lie at $s = -a$, $s = +i\omega$, and $s = -i\omega$:
$$\operatorname{Res}(-a) = \dfrac{e^{-at}}{a^2 + \omega^2}, \qquad \operatorname{Res}(i\omega) = \dfrac{e^{i\omega t}}{(a + i\omega)(2i\omega)} = \dfrac{(a - i\omega)e^{i\omega t}}{2i\omega(a^2 + \omega^2)}.$$
Because $\operatorname{Res}(-i\omega) = \bigl[\operatorname{Res}(+i\omega)\bigr]^*$, their sum equals $2\operatorname{Re}[\operatorname{Res}(+i\omega)]$:
$$2\operatorname{Re}\!\left[\dfrac{(a - i\omega)(\cos\omega t + i\sin\omega t)}{2i\omega(a^2 + \omega^2)}\right] = \dfrac{a\sin\omega t - \omega\cos\omega t}{\omega(a^2 + \omega^2)}.$$
Adding the exponential pole gives:
$$f(t) = \dfrac{1}{a^2 + \omega^2}\left(e^{-at} - \cos\omega t + \dfrac{a}{\omega}\sin\omega t\right) \qquad (t \ge 0).$$`,
          },
          {
            id: 'prob-15-4-4',
            number: '15.16',
            title: String.raw`Kramers–Kronig Check on a Lorentzian Oscillator Susceptibility`,
            difficulty: 'Derivation',
            promptTex: String.raw`Consider the damped Lorentzian optical susceptibility $\chi(\omega) = \dfrac{\omega_p^2}{\omega_0^2 - \omega^2 - i\gamma\omega}$ ($\omega_p, \omega_0, \gamma > 0$). (a) Find the exact poles of $\chi(\omega)$ in the complex $\omega$-plane and show both lie strictly in the **lower half-plane** $\operatorname{Im}(\omega) < 0$ (causality!). (b) Separate $\chi = \chi' + i\chi''$ on real $\omega$ and show $\int_{-\infty}^\infty \chi(\omega)\,d\omega = 0$ by closing in the upper half-plane, explaining why $\int_{-\infty}^\infty \chi'(\omega)\,d\omega = 0$!`,
            hintTex: String.raw`Solve $\omega^2 + i\gamma\omega - \omega_0^2 = 0$ via the quadratic formula (for both underdamped $\gamma < 2\omega_0$ and overdamped $\gamma \ge 2\omega_0$ cases).`,
            solutionTex: String.raw`(a) Solving $\omega^2 + i\gamma\omega - \omega_0^2 = 0$ gives:
$$\omega_{\pm} = -\dfrac{i\gamma}{2} \pm \sqrt{\omega_0^2 - \dfrac{\gamma^2}{4}}.$$
If $\gamma < 2\omega_0$, the square root is real, so $\operatorname{Im}(\omega_{\pm}) = -\dfrac{\gamma}{2} < 0$. If $\gamma \ge 2\omega_0$, $\sqrt{\dfrac{\gamma^2}{4} - \omega_0^2} < \dfrac{\gamma}{2}$, so $\operatorname{Im}(\omega_{\pm}) = -\dfrac{\gamma}{2} \pm \sqrt{\dfrac{\gamma^2}{4} - \omega_0^2} < 0$ still! Both poles always reside strictly in the lower half-plane, guaranteeing causal $t \ge 0$ response.

(b) Multiplying top and bottom by $(\omega_0^2 - \omega^2) + i\gamma\omega$ gives
$$\chi'(\omega) = \dfrac{\omega_p^2(\omega_0^2 - \omega^2)}{(\omega_0^2 - \omega^2)^2 + \gamma^2\omega^2}, \qquad \chi''(\omega) = \dfrac{\omega_p^2 \gamma\omega}{(\omega_0^2 - \omega^2)^2 + \gamma^2\omega^2}.$$
Because $|\chi(\omega)| \sim \omega_p^2 / |\omega|^2$ decays as $R^{-2}$ and has **no poles** in $\operatorname{Im}(\omega) > 0$, closing a semicircle in the upper half-plane yields $\int_{-\infty}^\infty \chi(\omega)\,d\omega = 0$ (its real part implies the dispersive sum rule $\int_{-\infty}^\infty \chi'(\omega)\,d\omega = 0$!).`,
          },
        ],
        formulaSheet: [
          {
            name: "Jordan's Lemma & Residue Integrals",
            formulaTex: String.raw`\int_{-\infty}^{\infty} f(x)e^{i a x}\,dx = \begin{cases} 2\pi i\sum_{\operatorname{Im} z_k > 0}\operatorname{Res}(f(z)e^{iaz}, z_k), & a > 0, \\[6pt] -2\pi i\sum_{\operatorname{Im} z_k < 0}\operatorname{Res}(f(z)e^{iaz}, z_k), & a < 0 \end{cases}`,
            conditionNote: String.raw`Requires $|f(z)| \to 0$ uniformly as $|z| \to \infty$ in the chosen half-plane`,
          },
          {
            name: 'Indented Half-Residue & Bromwich Inversion',
            formulaTex: String.raw`\int_{C_\varepsilon^{\pm}} f(z)\,dz \to \mp \pi i\,\operatorname{Res}(f, x_0), \qquad \mathcal{L}^{-1}\{F(s)\} = \sum_{s_k}\operatorname{Res}\!\left(e^{st}F(s), s_k\right)`,
            conditionNote: String.raw`Upper indentation ($C_\varepsilon^+$ clockwise) gives $-\pi i\,\operatorname{Res}$`,
          },
          {
            name: 'Kramers–Kronig Dispersion Relations',
            formulaTex: String.raw`\chi'(\omega) = \dfrac{2}{\pi}\operatorname{PV}\int_0^\infty \dfrac{\omega'\,\chi''(\omega')}{\omega'^2 - \omega^2}\,d\omega', \qquad \chi''(\omega) = -\dfrac{2\omega}{\pi}\operatorname{PV}\int_0^\infty \dfrac{\chi'(\omega')}{\omega'^2 - \omega^2}\,d\omega'`,
            conditionNote: String.raw`Causal response $\chi$ analytic in $\operatorname{Im}(\omega) > 0$`,
          },
        ],
        commonMistakes: [
          String.raw`Closing $e^{i a z}$ in the **upper** half-plane when $a < 0$ (for $a < 0$, $e^{i a (x + i y)} = e^{-a y} e^{iax}$ explodes exponentially for $y > 0$; you *must* close in the lower half-plane and include $-2\pi i$!).`,
          String.raw`Forgetting the factor of $\dfrac{1}{i z}$ when converting $d\theta = \dfrac{dz}{i z}$ in unit-circle trigonometric integrals $\int_0^{2\pi} R(\cos\theta, \sin\theta)\,d\theta$.`,
          String.raw`Counting a full $2\pi i\,\operatorname{Res}$ instead of $\pi i\,\operatorname{Res}$ (or including real-axis poles inside an unindented contour!) when a simple pole sits directly on the real integration axis.`,
        ],
      },
    ],
  };

export default chapter;
