import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 6,
    title: 'Multiple Integrals',
    subtitle:
      'Iterated Fubini double integrals, 3D mass and inertia tensors, polar/cylindrical/spherical Jacobians, orbital normalization, and surface integrals.',
    sections: [
      {
        id: '6-1',
        chapterNumber: 6,
        sectionCode: '6.1',
        title: "Double Integrals, Fubini's Theorem, and Order Reversal",
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['4-2', '4-4'],
        chemistryConnections: [
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: '2D rectangular box normalization and separable expectation values over [0, L_x] x [0, L_y].',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Two-dimensional state integrals and area-bounded thermodynamic cycle regions.',
          },
        ],
        learningObjectives: [
          String.raw`Interpret $\iint_D f(x, y)\,dA$ geometrically as signed volume and physically as total mass, charge, or probability over a 2D domain $D$.`,
          String.raw`Set up iterated Cartesian integrals over Type I ($dy\,dx$) and Type II ($dx\,dy$) regions and apply separability over rectangles.`,
          String.raw`Reverse the order of integration via Fubini's theorem by sketching $D$ and reslicing to evaluate integrals with non-elementary inner antiderivatives.`,
          String.raw`Normalize 2D quantum particle-in-a-box wavefunctions and joint probability densities over rectangular and triangular domains.`,
        ],
        overviewTex: String.raw`Single integrals accumulate a quantity along one line segment $[a, b]$. In physical chemistry and applied mathematics, we constantly accumulate densities across two-dimensional planes and surfaces: electron probability $|\psi(x, y)|^2$ inside a quantum well, surface catalyst loading $\sigma(x, y)$ on an electrode, or joint molecular velocity probability $P(v_x, v_y)$ in a planar gas.

Section 6.1 formulates double integrals $\iint_D f(x, y)\,dA$ via 2D Riemann sums and applies Fubini's Theorem to evaluate them as iterated integrals. Sketching the region $D$ and reversing integration order between $dy\,dx$ and $dx\,dy$ turns integrals like $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$ into quick, direct computations.`,
        lectureBlocks: [
          {
            id: '6-1-fubini-iterated',
            heading: "Riemann Double Integrals, Fubini's Theorem, and Iterated Limits",
            bodyTex: String.raw`Partition a bounded region $D \subset \mathbb{R}^2$ into small rectangles of area $\Delta A_{ij} = \Delta x_i\,\Delta y_j$. Summing $f(x_i^*, y_j^*)\,\Delta A_{ij}$ over all cells inside $D$ and refining the mesh defines the **double integral**:
$$\iint_D f(x, y)\,dA = \lim_{\Delta x, \Delta y \to 0} \sum_{i, j} f(x_i^*, y_j^*)\,\Delta x_i\,\Delta y_j.$$
When $f(x, y) \ge 0$, $\iint_D f\,dA$ equals the volume under the surface $z = f(x, y)$ above $D$; when $f(x, y) \equiv 1$, $\iint_D 1\,dA = \operatorname{Area}(D)$.

\begin{theorem}[Fubini's Theorem for Rectangular & Bounded Domains]
If $f(x, y)$ is continuous on a region $D$:
\begin{enumerate}
  \item \textbf{Type I ($y$-simple, vertical slices):} If $D = \{(x, y) : a \le x \le b,\; g_1(x) \le y \le g_2(x)\}$, then
  $$\iint_D f(x, y)\,dA = \int_a^b \left[\int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\right] dx.$$
  \item \textbf{Type II ($x$-simple, horizontal slices):} If $D = \{(x, y) : c \le y \le d,\; h_1(y) \le x \le h_2(y)\}$, then
  $$\iint_D f(x, y)\,dA = \int_c^d \left[\int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\right] dy.$$
  \item \textbf{Separable Rectangles:} On $R = [a, b] \times [c, d]$, if $f(x, y) = p(x)\,q(y)$, the double integral factors immediately:
  $$\int_a^b \int_c^d p(x)q(y)\,dy\,dx = \left(\int_a^b p(x)\,dx\right)\left(\int_c^d q(y)\,dy\right).$$
\end{enumerate}
\end{theorem}`,
          },
          {
            id: '6-1-reversal-symmetry',
            heading: 'Reversing Integration Order and Parity Symmetry',
            bodyTex: String.raw`In any iterated integral, the **outer limits must be constants**, while the **inner limits depend only on the outer variable**. When an inner integral has no elementary antiderivative (such as $\int e^{-x^2}\,dx$, $\int \dfrac{\sin y}{y}\,dy$, or $\int \cos(x^2)\,dx$) or splits into multiple awkward pieces, **reverse the order of integration** using a three-step geometric protocol:
\begin{enumerate}
  \item \textbf{Extract inequalities:} Read off the outer constant range and inner curve bounds directly from the given iterated integral.
  \item \textbf{Sketch the region $D$:} Plot every boundary curve, compute their intersection points, and shade the interior $D$.
  \item \textbf{Reslice orthogonally:} Draw a strip parallel to the new inner variable (horizontal for $dx\,dy$, vertical for $dy\,dx$) to read off its entry curve, exit curve, and the new outer constant span.
\end{enumerate}
Always check **symmetry** before integrating: if $D$ is symmetric across the $y$-axis ($(-x, y) \in D$ whenever $(x, y) \in D$), then $\iint_D f(x, y)\,dA = 0$ whenever $f(-x, y) = -f(x, y)$ (odd in $x$), and $\iint_D f\,dA = 2\iint_{D_+} f\,dA$ whenever $f(-x, y) = f(x, y)$ (even in $x$).`,
          },
          {
            id: '6-1-quantum-joint-density',
            heading: 'Chemistry Link: 2D Quantum Wells and Joint Probability Distributions',
            bodyTex: String.raw`For a particle of mass $m$ confined to a two-dimensional rectangular quantum corral or conjugated graphene nano-island $[0, L_x] \times [0, L_y]$, the stationary eigenstates separate as $\psi_{n_x, n_y}(x, y) = \psi_{n_x}(x)\,\psi_{n_y}(y) = A \sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$. Because the domain is rectangular and $|\psi|^2$ factors, **normalization** reduces to a product of two 1D integrals:
$$\int_0^{L_x}\int_0^{L_y} |\psi_{n_x, n_y}(x, y)|^2\,dy\,dx = |A|^2 \left(\int_0^{L_x} \sin^2\!\dfrac{n_x\pi x}{L_x}\,dx\right)\left(\int_0^{L_y} \sin^2\!\dfrac{n_y\pi y}{L_y}\,dy\right) = 1.$$
By contrast, when two coordinates are coupled through a triangular or circular constraint (such as mole fractions $x_1 + x_2 \le 1$ with $x_1, x_2 \ge 0$, or kinetic energies $E_1 + E_2 \le E_{\mathrm{tot}}$ in Rice–Ramsperger–Kassel–Marcus unimolecular rate theory), the integration limits become coupled and Fubini slicing over non-rectangular regions is mandatory.`,
          },
        ],
        visualId: 'double-integral-fubini',
        workedExamples: [
          {
            id: 'ex-6-1-1',
            number: 'Example 6.1.1',
            title: String.raw`Evaluating $\iint_D (x + 2y)\,dA$ in Both Fubini Orders`,
            promptTex: String.raw`Evaluate $I = \displaystyle\iint_D (x + 2y)\,dA$ over the region $D$ bounded by $y = x^2$ and $y = x$ in both orders ($dy\,dx$ and $dx\,dy$) to verify Fubini's theorem.`,
            stepsNote: String.raw`Find the intersection points of $y = x^2$ and $y = x$ first so both vertical and horizontal bounds are exact.`,
            solutionTex: String.raw`\textbf{Step 1: Locate intersections.}
Setting $x^2 = x$ gives $x(x - 1) = 0$, so the curves intersect at $(0, 0)$ and $(1, 1)$. On $[0, 1]$, $x^2 \le x$, so $y = x$ forms the upper boundary and $y = x^2$ forms the lower boundary.

\textbf{Step 2: Type I order ($dy\,dx$).}
\begin{align*}
I &= \int_0^1 \int_{x^2}^x (x + 2y)\,dy\,dx \\
&= \int_0^1 \Bigl[xy + y^2\Bigr]_{y=x^2}^{y=x}\,dx \\
&= \int_0^1 \bigl[(x^2 + x^2) - (x^3 + x^4)\bigr]\,dx \\
&= \int_0^1 (2x^2 - x^3 - x^4)\,dx = \left[\dfrac{2}{3}x^3 - \dfrac{1}{4}x^4 - \dfrac{1}{5}x^5\right]_0^1 = \dfrac{40 - 15 - 12}{60} = \dfrac{13}{60}.
\end{align*}

\textbf{Step 3: Type II order ($dx\,dy$).}
Solving for $x$ gives $y \le x \le \sqrt{y}$ for $0 \le y \le 1$:
\begin{align*}
I &= \int_0^1 \int_y^{\sqrt{y}} (x + 2y)\,dx\,dy \\
&= \int_0^1 \left[\dfrac{1}{2}x^2 + 2xy\right]_{x=y}^{x=\sqrt{y}}\,dy \\
&= \int_0^1 \left(\dfrac{1}{2}y + 2y^{3/2} - \dfrac{5}{2}y^2\right)dy = \left[\dfrac{1}{4}y^2 + \dfrac{4}{5}y^{5/2} - \dfrac{5}{6}y^3\right]_0^1 = \dfrac{15 + 48 - 50}{60} = \dfrac{13}{60}.
\end{align*}`,
          },
          {
            id: 'ex-6-1-2',
            number: 'Example 6.1.2',
            title: String.raw`Reversing Order to Evaluate $\int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$`,
            promptTex: String.raw`Evaluate the iterated integral $\displaystyle I = \int_0^1 \int_y^1 e^{-x^2}\,dx\,dy$ by sketching the domain and reversing the order of integration.`,
            stepsNote: String.raw`Although $\int e^{-x^2}\,dx$ cannot be written in elementary functions, integrating first with respect to $y$ produces a factor of $x$ that enables $u = x^2$.`,
            solutionTex: String.raw`\textbf{Step 1: Read the inequalities and sketch $D$.}
The given limits describe $0 \le y \le 1$ and $y \le x \le 1$, which is the lower-right triangle bounded by $x = y$, $y = 0$, and $x = 1$.

\textbf{Step 2: Reslice vertically ($dy\,dx$).}
For fixed $x \in [0, 1]$, a vertical slice rises from $y = 0$ up to $y = x$:
$$I = \int_0^1 \int_0^x e^{-x^2}\,dy\,dx.$$

\textbf{Step 3: Integrate.}
Since $e^{-x^2}$ is constant during the inner $y$-integration:
$$I = \int_0^1 x\,e^{-x^2}\,dx = \left[-\dfrac{1}{2}e^{-x^2}\right]_0^1 = \dfrac{1}{2}\left(1 - e^{-1}\right) \approx 0.3161.$$`,
          },
          {
            id: 'ex-6-1-3',
            number: 'Example 6.1.3',
            title: String.raw`2D Particle-in-a-Box Normalization and Coupled Phase-Space Average`,
            promptTex: String.raw`(a) Find the positive normalization constant $A$ for the 2D box eigenstate $\psi_{n_x, n_y}(x, y) = A \sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$ on $R = [0, L_x] \times [0, L_y]$.
(b) In a simplified microcanonical two-mode reaction model, two dimensionless mode energies $(x, y)$ lie uniformly over the simplex $T = \{(x, y) : x \ge 0,\; y \ge 0,\; x + y \le E\}$. Compute the average product $\langle xy \rangle = \dfrac{\iint_T xy\,dA}{\iint_T 1\,dA}$.`,
            solutionTex: String.raw`\textbf{Part (a): Rectangular separability.}
Using $\displaystyle\int_0^L \sin^2\!\left(\dfrac{n\pi u}{L}\right)du = \dfrac{L}{2}$ for any positive integer $n$:
$$1 = \int_0^{L_x}\int_0^{L_y} A^2 \sin^2\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin^2\!\left(\dfrac{n_y\pi y}{L_y}\right)dy\,dx = A^2 \left(\dfrac{L_x}{2}\right)\left(\dfrac{L_y}{2}\right),$$
so $A = \dfrac{2}{\sqrt{L_x L_y}}$.

\textbf{Part (b): Simplex integration.}
The area of the triangle $0 \le y \le E - x$, $0 \le x \le E$ is $\operatorname{Area}(T) = \dfrac{1}{2}E^2$. Now evaluate the numerator:
\begin{align*}
\iint_T xy\,dA &= \int_0^E x \left[\int_0^{E-x} y\,dy\right]dx = \dfrac{1}{2}\int_0^E x(E - x)^2\,dx \\
&= \dfrac{1}{2}\int_0^E (E^2 x - 2E x^2 + x^3)\,dx = \dfrac{1}{2}\left[\dfrac{E^4}{2} - \dfrac{2E^4}{3} + \dfrac{E^4}{4}\right] = \dfrac{E^4}{24}.
\end{align*}
Dividing by $\operatorname{Area}(T) = \dfrac{E^2}{2}$ gives $\langle xy \rangle = \dfrac{E^4/24}{E^2/2} = \dfrac{E^2}{12}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-1-1',
            number: '6.1.1',
            title: String.raw`Order Reversal with $\cos(x^2)$`,
            difficulty: 'Foundational',
            promptTex: String.raw`Sketch the domain of integration and evaluate $\displaystyle \int_0^2 \int_{y^2}^4 y\cos(x^2)\,dx\,dy$ by reversing the order of integration.`,
            hintTex: String.raw`Notice $x = y^2$ with $y \ge 0$ means $0 \le y \le \sqrt{x}$ for $0 \le x \le 4$.`,
            solutionTex: String.raw`The region is $0 \le x \le 4$ and $0 \le y \le \sqrt{x}$. Reversing the order gives:
\begin{align*}
\int_0^4 \int_0^{\sqrt{x}} y\cos(x^2)\,dy\,dx &= \int_0^4 \cos(x^2)\left[\dfrac{y^2}{2}\right]_0^{\sqrt{x}}dx \\
&= \dfrac{1}{2}\int_0^4 x\cos(x^2)\,dx = \dfrac{1}{4}\Bigl[\sin(x^2)\Bigr]_0^4 = \dfrac{1}{4}\sin(16).
\end{align*}`,
          },
          {
            id: 'prob-6-1-2',
            number: '6.1.2',
            title: String.raw`Sine-Ratio Order Reversal`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the iterated integral $\displaystyle I = \int_0^{\pi/2} \int_x^{\pi/2} \dfrac{\sin y}{y}\,dy\,dx$.`,
            hintTex: String.raw`In the $xy$-plane, $0 \le x \le \pi/2$ and $x \le y \le \pi/2$ describes the triangle $0 \le x \le y \le \pi/2$.`,
            solutionTex: String.raw`Rewriting $0 \le x \le y \le \pi/2$ with $y$ as the outer variable gives $0 \le y \le \pi/2$ and $0 \le x \le y$:
$$I = \int_0^{\pi/2} \int_0^y \dfrac{\sin y}{y}\,dx\,dy = \int_0^{\pi/2} \dfrac{\sin y}{y}\cdot y\,dy = \int_0^{\pi/2} \sin y\,dy = \Bigl[-\cos y\Bigr]_0^{\pi/2} = 1.$$`,
          },
          {
            id: 'prob-6-1-3',
            number: '6.1.3',
            title: String.raw`Choosing the Optimal Slicing Direction Over a Triangle`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle \iint_D x\,dA$, where $D$ is the triangle bounded by $y = 0$, $y = 2x$, and $x + y = 3$.`,
            hintTex: String.raw`Integrate $dx\,dy$ so the triangle requires only a single iterated integral from $x = y/2$ to $x = 3 - y$.`,
            solutionTex: String.raw`The lines $y = 2x$ and $x + y = 3$ intersect at $(1, 2)$, while $y = 0$ meets them at $(0, 0)$ and $(3, 0)$. Using horizontal slices ($0 \le y \le 2$, $\dfrac{y}{2} \le x \le 3 - y$):
\begin{align*}
\iint_D x\,dA &= \int_0^2 \int_{y/2}^{3-y} x\,dx\,dy = \dfrac{1}{2}\int_0^2 \left[(3 - y)^2 - \dfrac{y^2}{4}\right]dy \\
&= \dfrac{1}{2}\int_0^2 \left(9 - 6y + \dfrac{3}{4}y^2\right)dy = \dfrac{1}{2}\left[9y - 3y^2 + \dfrac{1}{4}y^3\right]_0^2 = \dfrac{1}{2}(18 - 12 + 2) = 4.
\end{align*}`,
          },
          {
            id: 'prob-6-1-4',
            number: '6.1.4',
            title: String.raw`2D Quantum Corral Quadrant Probability and Orthogonality`,
            difficulty: 'Derivation',
            promptTex: String.raw`For the normalized 2D particle-in-a-box states $\psi_{n_x, n_y}(x, y) = \dfrac{2}{\sqrt{L_x L_y}}\sin\!\left(\dfrac{n_x\pi x}{L_x}\right)\sin\!\left(\dfrac{n_y\pi y}{L_y}\right)$:
(a) Compute the probability of finding the $(1, 1)$ ground-state particle inside the lower-left quadrant $[0, L_x/2] \times [0, L_y/2]$.
(b) Prove orthogonality $\displaystyle \iint_R \psi_{1, 1}(x, y)\,\psi_{1, 2}(x, y)\,dA = 0$ over $R = [0, L_x] \times [0, L_y]$.`,
            solutionTex: String.raw`\textbf{Part (a): Quadrant probability.}
By separability over $[0, L_x/2] \times [0, L_y/2]$:
$$P = \left(\dfrac{2}{L_x}\int_0^{L_x/2} \sin^2\!\dfrac{\pi x}{L_x}\,dx\right)\left(\dfrac{2}{L_y}\int_0^{L_y/2} \sin^2\!\dfrac{\pi y}{L_y}\,dy\right).$$
Since $\sin^2(\pi u/L) = \dfrac{1}{2}\bigl(1 - \cos(2\pi u/L)\bigr)$ integrates over $[0, L/2]$ to $\dfrac{L}{4}$, each parenthetical factor equals $\dfrac{2}{L}\cdot\dfrac{L}{4} = \dfrac{1}{2}$, giving $P = \dfrac{1}{2}\cdot\dfrac{1}{2} = \dfrac{1}{4}$ (matching fourfold box symmetry).

\textbf{Part (b): Orthogonality.}
Factoring the rectangular integral separates the $x$ and $y$ integrals:
$$\iint_R \psi_{1,1}\psi_{1,2}\,dA = \left(\dfrac{2}{L_x}\int_0^{L_x}\sin^2\!\dfrac{\pi x}{L_x}\,dx\right)\left(\dfrac{2}{L_y}\int_0^{L_y}\sin\!\dfrac{\pi y}{L_y}\sin\!\dfrac{2\pi y}{L_y}\,dy\right) = 1 \cdot 0 = 0,$$
because $\sin u \sin 2u = \dfrac{1}{2}(\cos u - \cos 3u)$ vanishes identically when integrated over $[0, \pi]$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Fubini Type I & Type II Reduction',
            formulaTex: String.raw`\displaystyle \int_a^b \int_{g_1(x)}^{g_2(x)} f(x, y)\,dy\,dx = \int_c^d \int_{h_1(y)}^{h_2(y)} f(x, y)\,dx\,dy`,
            conditionNote: String.raw`Valid when $f$ is continuous on the bounded region $D$; always sketch $D$ before swapping limits`,
          },
          {
            name: 'Separable Rectangular Integral',
            formulaTex: String.raw`\displaystyle \int_a^b \int_c^d p(x)q(y)\,dy\,dx = \left(\int_a^b p(x)\,dx\right)\left(\int_c^d q(y)\,dy\right)`,
            conditionNote: String.raw`Requires constant limits AND a multiplicatively factored integrand`,
          },
          {
            name: '2D Average Value & Density Integral',
            formulaTex: String.raw`\displaystyle f_{\mathrm{avg}} = \dfrac{1}{\operatorname{Area}(D)}\iint_D f(x, y)\,dA, \qquad M = \iint_D \sigma(x, y)\,dA`,
            conditionNote: String.raw`Gives mean value over $D$ or total mass/charge from areal density $\sigma(x, y)$`,
          },
        ],
        commonMistakes: [
          String.raw`Blindly swapping $\int_a^b \int_{g_1(x)}^{g_2(x)}$ to $\int_{g_1(x)}^{g_2(x)} \int_a^b$ without solving for the inverse boundaries on a sketch (outer limits must always be constants!).`,
          String.raw`Applying rectangular separability $\iint p(x)q(y)\,dA = (\int p\,dx)(\int q\,dy)$ over a non-rectangular triangle or disk where limits depend on $x$ or $y$.`,
          String.raw`Claiming $\iint_D f\,dA = 0$ by odd parity when the domain $D$ itself is not symmetric across the reflection axis.`,
        ],
      },
      {
        id: '6-2',
        chapterNumber: 6,
        sectionCode: '6.2',
        title: 'Triple Integrals, Mass, Centroids, and Moments of Inertia',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['6-1'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Center of mass and principal moments of inertia (I_a, I_b, I_c) that classify rotational spectra.',
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Three-dimensional integration of electron density rho(x,y,z) and charge moments.',
          },
        ],
        learningObjectives: [
          String.raw`Set up 3D Cartesian triple integrals $\iiint_V f(x, y, z)\,dz\,dy\,dx$ by projecting a solid $V$ onto a 2D shadow domain $D_{xy}$.`,
          String.raw`Compute total mass, total charge, geometric centroids, and centers of mass $\bar{\mathbf{r}} = \dfrac{1}{M}\iiint_V \mathbf{r}\,\rho\,dV$ for inhomogeneous bodies.`,
          String.raw`Evaluate moments of inertia $I_z = \iiint_V (x^2 + y^2)\rho\,dV$, and apply Steiner's parallel-axis theorem and the perpendicular-axis theorem.`,
          String.raw`Connect moments of inertia and reduced mass directly to molecular rotational constants $B = \dfrac{h}{8\pi^2 c I}$ and rigid-rotor energy levels.`,
        ],
        overviewTex: String.raw`Moving from two dimensions to three dimensions replaces area elements $dA = dx\,dy$ with the Cartesian volume element $dV = dx\,dy\,dz$. Extending iterated integration into three dimensions, triple integrals evaluate 3D volumes, total mass or electron charge from variable density $\rho(x, y, z)$, centers of mass, and **moments of inertia**.

In physical chemistry and spectroscopy, rotational energy spacings $E_J = \dfrac{\hbar^2}{2I}J(J+1)$ and microwave rotational constants $B = \dfrac{h}{8\pi^2 c I}$ depend inversely on the principal moments of inertia $I_a, I_b, I_c$. Using moment-of-inertia integrals together with the **parallel-axis theorem** and **perpendicular-axis theorem** provides a clean way to find rotational inertia parameters for both continuous rigid bodies and discrete polyatomic molecules.`,
        lectureBlocks: [
          {
            id: '6-2-triple-projection',
            heading: 'Setting Up 3D Triple Integrals by Shadow Projection',
            bodyTex: String.raw`For a 3D region $V$ bounded below by a surface $z = z_1(x, y)$ and above by $z = z_2(x, y)$, first project every vertical line through $V$ onto its 2D **shadow** $D_{xy}$ in the $xy$-plane:
$$\iiint_V f(x, y, z)\,dV = \iint_{D_{xy}} \left[\int_{z_1(x, y)}^{z_2(x, y)} f(x, y, z)\,dz\right] dA_{xy}.$$
More generally, any of the $3! = 6$ integration orders ($dz\,dy\,dx$, $dx\,dz\,dy$, etc.) may be chosen depending on which coordinate yields the cleanest boundary surfaces and shadow $D$. Once the inner $z$-integral is completed, the remaining double integral over $D_{xy}$ is handled by Section 6.1.`,
          },
          {
            id: '6-2-mass-centroid',
            heading: 'Total Mass, Charge Density, and Centers of Mass',
            bodyTex: String.raw`Given a mass density $\rho(x, y, z)$ (or electron probability density $|\psi(x, y, z)|^2$), the total mass $M$ and **center of mass** coordinates $(\bar{x}, \bar{y}, \bar{z})$ are ratios of first moments to total mass:
$$M = \iiint_V \rho(x, y, z)\,dV, \qquad \bar{x} = \dfrac{1}{M}\iiint_V x\,\rho\,dV, \qquad \bar{y} = \dfrac{1}{M}\iiint_V y\,\rho\,dV, \qquad \bar{z} = \dfrac{1}{M}\iiint_V z\,\rho\,dV.$$
When $\rho$ is constant, $\rho$ cancels between numerator and denominator, reducing $(\bar{x}, \bar{y}, \bar{z})$ to the purely geometric **centroid** $\bar{\mathbf{r}} = \dfrac{1}{\operatorname{Vol}(V)}\iiint_V \mathbf{r}\,dV$. Similarly, in quantum chemistry, the electric dipole expectation value $\langle \boldsymbol{\mu} \rangle = -e\iiint \mathbf{r}\,|\psi|^2\,dV$ is simply the charge-weighted centroid of the electron cloud.`,
          },
          {
            id: '6-2-inertia-theorems',
            heading: 'Moments of Inertia, Parallel-Axis Theorem, and Rotational Spectroscopy',
            bodyTex: String.raw`The **moment of inertia** about any axis measures resistance to angular acceleration and equals the integral of mass times squared perpendicular distance $r_\perp^2$ from that axis:
$$I_x = \iiint_V (y^2 + z^2)\rho\,dV, \qquad I_y = \iiint_V (x^2 + z^2)\rho\,dV, \qquad I_z = \iiint_V (x^2 + y^2)\rho\,dV.$$
Two powerful structural theorems eliminate redundant integrations:

\begin{theorem}[Parallel-Axis (Steiner) &amp; Perpendicular-Axis Theorems]
\begin{enumerate}
  \item \textbf{Parallel-Axis Theorem (any 3D body):} If $I_{\mathrm{cm}}$ is the moment of inertia about an axis passing through the center of mass, then the moment of inertia about a parallel axis displaced by distance $d$ is
  $$I = I_{\mathrm{cm}} + M d^2.$$
  Consequently, $I$ is always strictly minimized when the axis passes through the center of mass ($d = 0$).
  \item \textbf{Perpendicular-Axis Theorem (planar 2D bodies only):} For any flat lamina lying in the $xy$-plane ($z = 0$), the out-of-plane moment satisfies
  $$I_z = I_x + I_y.$$
\end{enumerate}
\end{theorem}
In microwave rotational spectroscopy, a molecule's principal moments $(I_a \le I_b \le I_c)$ determine its rotational constants $B_k = \dfrac{h}{8\pi^2 c I_k}$ (in $\mathrm{cm}^{-1}$). For any planar molecule such as $\mathrm{BF}_3$ or benzene, the perpendicular-axis theorem requires $I_c = I_a + I_b$ (up to small zero-point vibrational inertial defects), immediately distinguishing planar geometries from non-planar ones.`,
          },
        ],
        visualId: 'triple-centroid-inertia',
        workedExamples: [
          {
            id: 'ex-6-2-1',
            number: 'Example 6.2.1',
            title: String.raw`Mass and Center of Mass of an Inhomogeneous Tetrahedron`,
            promptTex: String.raw`Find the total mass $M$ and center of mass $(\bar{x}, \bar{y}, \bar{z})$ of the tetrahedron $T = \{(x, y, z) : x \ge 0,\; y \ge 0,\; z \ge 0,\; x + y + z \le a\}$ with variable density $\rho(x, y, z) = \rho_0 z$.`,
            stepsNote: String.raw`Project $T$ onto the $xy$-plane triangle $x \ge 0, y \ge 0, x + y \le a$, with $0 \le z \le a - x - y$. Notice the symmetry between $x$ and $y$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute total mass $M$.}
\begin{align*}
M &= \rho_0 \int_0^a \int_0^{a-x} \int_0^{a-x-y} z\,dz\,dy\,dx = \dfrac{\rho_0}{2}\int_0^a \int_0^{a-x} (a - x - y)^2\,dy\,dx \\
&= \dfrac{\rho_0}{6}\int_0^a (a - x)^3\,dx = \dfrac{\rho_0 a^4}{24}.
\end{align*}

\textbf{Step 2: Compute $\bar{z}$.}
\begin{align*}
\iiint_T z\,\rho\,dV &= \rho_0 \int_0^a \int_0^{a-x} \int_0^{a-x-y} z^2\,dz\,dy\,dx = \dfrac{\rho_0}{3}\int_0^a \int_0^{a-x} (a - x - y)^3\,dy\,dx \\
&= \dfrac{\rho_0}{12}\int_0^a (a - x)^4\,dx = \dfrac{\rho_0 a^5}{60}.
\end{align*}
Hence $\bar{z} = \dfrac{\rho_0 a^5 / 60}{\rho_0 a^4 / 24} = \dfrac{2}{5}a$ (shifted upward relative to the uniform-density centroid $a/4$ because $\rho$ increases with $z$).

\textbf{Step 3: Compute $\bar{x}$ and $\bar{y}$ by symmetry.}
Since both $T$ and $\rho(x,y,z) = \rho_0 z$ are invariant under swapping $x \leftrightarrow y$, we have $\bar{x} = \bar{y}$:
$$\iiint_T x\,\rho\,dV = \rho_0 \int_0^a x \left[\dfrac{(a - x)^3}{6}\right] dx = \dfrac{\rho_0}{6}\int_0^a (a - u)^3 u\,du = \dfrac{\rho_0 a^5}{120},$$
so $\bar{x} = \bar{y} = \dfrac{\rho_0 a^5 / 120}{\rho_0 a^4 / 24} = \dfrac{a}{5}$. Thus $(\bar{x}, \bar{y}, \bar{z}) = \left(\dfrac{a}{5}, \dfrac{a}{5}, \dfrac{2a}{5}\right)$.`,
          },
          {
            id: 'ex-6-2-2',
            number: 'Example 6.2.2',
            title: String.raw`Moments of Inertia of a Solid Cylinder and Parallel/Perpendicular-Axis Shortcuts`,
            promptTex: String.raw`For a uniform solid cylinder of mass $M$, radius $R$, and height $H$ centered at the origin along the $z$-axis ($x^2 + y^2 \le R^2$, $-H/2 \le z \le H/2$):
(a) Derive $I_z$ and $I_x$ using $dA_{xy} = r\,dr\,d\theta$ and $dz$.
(b) Deduce the thin-disk limit ($H \to 0$) and the moment $I_{\mathrm{edge}}$ about an axis tangent to the cylinder's outer wall parallel to $z$.`,
            solutionTex: String.raw`\textbf{Part (a): Axial moment $I_z$ and transverse moment $I_x$.}
With uniform density $\rho = \dfrac{M}{\pi R^2 H}$:
$$I_z = \rho \int_{-H/2}^{H/2} \int_0^{2\pi} \int_0^R r^2 \cdot r\,dr\,d\theta\,dz = \rho H (2\pi)\dfrac{R^4}{4} = \dfrac{1}{2}(\rho \pi R^2 H)R^2 = \dfrac{1}{2}M R^2.$$
For the transverse $x$-axis ($r_\perp^2 = y^2 + z^2 = r^2\sin^2\theta + z^2$), use $\int_0^{2\pi}\sin^2\theta\,d\theta = \pi$:
\begin{align*}
I_x &= \rho \int_{-H/2}^{H/2} \int_0^{2\pi} \int_0^R (r^2\sin^2\theta + z^2)\,r\,dr\,d\theta\,dz \\
&= \rho \left[ H\cdot \pi\cdot \dfrac{R^4}{4} + 2\pi\cdot \dfrac{R^2}{2}\cdot \dfrac{2(H/2)^3}{3} \right] = M\left(\dfrac{1}{4}R^2 + \dfrac{1}{12}H^2\right).
\end{align*}

\textbf{Part (b): Thin-disk perpendicular-axis check and parallel-axis shift.}
Setting $H \to 0$ gives a flat circular disk with $I_x = I_y = \dfrac{1}{4}MR^2$ and $I_z = \dfrac{1}{2}MR^2$, verifying $I_z = I_x + I_y$. Shifting the $z$-axis to a parallel line on the cylinder rim ($d = R$) by Steiner's theorem gives:
$$I_{\mathrm{edge}} = I_z + M R^2 = \dfrac{1}{2}MR^2 + MR^2 = \dfrac{3}{2}M R^2.$$`,
          },
          {
            id: 'ex-6-2-3',
            number: 'Example 6.2.3',
            title: String.raw`Connecting Steiner's Theorem to Diatomic Reduced Mass ($I_{\mathrm{cm}} = \mu r_e^2$)`,
            promptTex: String.raw`Model a heteronuclear diatomic molecule (such as $\mathrm{H}^{35}\mathrm{Cl}$) as two masses $m_1, m_2$ separated by bond length $r_e$ along the $x$-axis, with $m_1$ at $x = 0$ and $m_2$ at $x = r_e$. Compute $x_{\mathrm{cm}}$ and apply the parallel-axis theorem to prove that the rotational inertia about the center of mass equals $I_{\mathrm{cm}} = \mu r_e^2$, where $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$ is the reduced mass.`,
            solutionTex: String.raw`\textbf{Step 1: Locate the center of mass.}
For total mass $M = m_1 + m_2$:
$$x_{\mathrm{cm}} = \dfrac{m_1(0) + m_2(r_e)}{m_1 + m_2} = \dfrac{m_2}{M}r_e.$$

\textbf{Step 2: Apply the parallel-axis theorem from $x = 0$.}
The moment of inertia about an axis perpendicular to the bond passing through $m_1$ at $x = 0$ is simply $I_0 = m_1(0)^2 + m_2 r_e^2 = m_2 r_e^2$. By Steiner's theorem $I_0 = I_{\mathrm{cm}} + M x_{\mathrm{cm}}^2$:
\begin{align*}
I_{\mathrm{cm}} &= I_0 - M x_{\mathrm{cm}}^2 = m_2 r_e^2 - M\left(\dfrac{m_2}{M}r_e\right)^2 \\
&= m_2 r_e^2 \left(1 - \dfrac{m_2}{m_1 + m_2}\right) = \dfrac{m_1 m_2}{m_1 + m_2} r_e^2 = \mu r_e^2.
\end{align*}
Thus isotopic substitution ($\mathrm{DCl}$ vs $\mathrm{HCl}$) alters $\mu$, directly shifting the microwave line spacing $2B = \dfrac{h}{4\pi^2 c I_{\mathrm{cm}}}$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-2-1',
            number: '6.2.1',
            title: String.raw`Volume and Centroid of a Uniform Square Pyramid`,
            difficulty: 'Foundational',
            promptTex: String.raw`A uniform square pyramid of height $H$ and base side $a$ occupies $0 \le z \le H$ with $|x| \le \dfrac{a}{2}\left(1 - \dfrac{z}{H}\right)$ and $|y| \le \dfrac{a}{2}\left(1 - \dfrac{z}{H}\right)$. Compute its volume $V$ and vertical centroid $\bar{z}$ using triple integration.`,
            hintTex: String.raw`Integrate $dx\,dy$ first at fixed $z$ to obtain the horizontal cross-sectional area $A(z) = a^2(1 - z/H)^2$, then integrate over $z \in [0, H]$.`,
            solutionTex: String.raw`At fixed height $z$, the square slice has side $a(1 - z/H)$ and area $a^2(1 - z/H)^2$:
$$V = \int_0^H a^2\left(1 - \dfrac{z}{H}\right)^2 dz = a^2 \left[-\dfrac{H}{3}\left(1 - \dfrac{z}{H}\right)^3\right]_0^H = \dfrac{1}{3}a^2 H.$$
With $u = 1 - z/H$ ($z = H(1 - u)$, $dz = -H\,du$):
$$\iiint_V z\,dV = \int_0^H z\,a^2\left(1 - \dfrac{z}{H}\right)^2 dz = a^2 H^2 \int_0^1 (1 - u)u^2\,du = a^2 H^2 \left(\dfrac{1}{3} - \dfrac{1}{4}\right) = \dfrac{a^2 H^2}{12}.$$
Dividing by $V = \dfrac{1}{3}a^2 H$ yields $\bar{z} = \dfrac{a^2 H^2 / 12}{a^2 H / 3} = \dfrac{H}{4}$.`,
          },
          {
            id: 'prob-6-2-2',
            number: '6.2.2',
            title: String.raw`Inhomogeneous Rectangular Plate Mass, Centroid & Inertia`,
            difficulty: 'Standard',
            promptTex: String.raw`A flat rectangular lamina $[0, a] \times [0, b]$ has variable areal density $\sigma(x, y) = \sigma_0 x y$. Compute its total mass $M$, center of mass $(\bar{x}, \bar{y})$, and out-of-plane moment of inertia $I_z$ about the origin.`,
            solutionTex: String.raw`Because $[0, a] \times [0, b]$ is rectangular and $\sigma$ is separable:
$$M = \sigma_0 \left(\int_0^a x\,dx\right)\left(\int_0^b y\,dy\right) = \dfrac{1}{4}\sigma_0 a^2 b^2.$$
For the center of mass:
$$\bar{x} = \dfrac{\sigma_0 \left(\int_0^a x^2\,dx\right)\left(\int_0^b y\,dy\right)}{M} = \dfrac{\sigma_0 (a^3/3)(b^2/2)}{\sigma_0 a^2 b^2 / 4} = \dfrac{2}{3}a, \qquad \bar{y} = \dfrac{2}{3}b.$$
Using $I_z = I_x + I_y = \iint (x^2 + y^2)\sigma_0 x y\,dx\,dy$:
$$I_z = \sigma_0\left[\left(\int_0^a x^3\,dx\right)\left(\int_0^b y\,dy\right) + \left(\int_0^a x\,dx\right)\left(\int_0^b y^3\,dy\right)\right] = \sigma_0\left(\dfrac{a^4 b^2}{8} + \dfrac{a^2 b^4}{8}\right) = \dfrac{1}{2}M(a^2 + b^2).$$`,
          },
          {
            id: 'prob-6-2-3',
            number: '6.2.3',
            title: String.raw`Proof of Steiner's Parallel-Axis Theorem`,
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\mathbf{r}_\perp = (x, y)$ denote position perpendicular to the $z$-axis and $\mathbf{r}_{\mathrm{cm}, \perp} = (\bar{x}, \bar{y})$ denote the center of mass in that plane. Derive $I_z = I_{\mathrm{cm}} + M d^2$ for an arbitrary parallel axis displaced to $\mathbf{a} = (a_x, a_y)$ at distance $d = \|\mathbf{r}_{\mathrm{cm}, \perp} - \mathbf{a}\|$ from the center of mass.`,
            solutionTex: String.raw`Write $\mathbf{r}_\perp - \mathbf{a} = (\mathbf{r}_\perp - \mathbf{r}_{\mathrm{cm},\perp}) + (\mathbf{r}_{\mathrm{cm},\perp} - \mathbf{a}) = \mathbf{u} + \mathbf{D}$, where $\|\mathbf{D}\| = d$ is constant. Expanding $\|\mathbf{u} + \mathbf{D}\|^2 = \|\mathbf{u}\|^2 + 2\mathbf{D}\cdot\mathbf{u} + d^2$ inside the mass integral:
$$I_{\mathbf{a}} = \iiint_V \|\mathbf{u}\|^2 \rho\,dV + 2\mathbf{D}\cdot \iiint_V (\mathbf{r}_\perp - \mathbf{r}_{\mathrm{cm},\perp})\rho\,dV + d^2\iiint_V \rho\,dV.$$
By definition of $\mathbf{r}_{\mathrm{cm},\perp}$, $\iiint_V \mathbf{r}_\perp \rho\,dV = M\mathbf{r}_{\mathrm{cm},\perp}$, so the middle cross-term vanishes identically:
$$I_{\mathbf{a}} = I_{\mathrm{cm}} + M d^2.$$`,
          },
          {
            id: 'prob-6-2-4',
            number: '6.2.4',
            title: String.raw`Planar Ring Rotor and Benzene Symmetry Top Identity`,
            difficulty: 'Standard',
            promptTex: String.raw`A planar symmetric molecule (such as benzene, $\mathrm{C}_6\mathrm{H}_6$, approximated by a thin circular ring of mass $M$ and radius $R$ in the $xy$-plane) rotates freely in 3D. Compute $I_z$, use the perpendicular-axis theorem and planar symmetry to find $I_x$ and $I_y$, and deduce the ratio of principal rotational constants $C / B$ (where $C \propto 1/I_z$ and $B \propto 1/I_x$).`,
            solutionTex: String.raw`Every mass element on the ring lies at fixed radius $R$ from the $z$-axis, so:
$$I_z = \int r_\perp^2\,dm = M R^2.$$
Because the ring lies entirely in the $xy$-plane and is rotationally invariant between the $x$- and $y$-axes ($I_x = I_y$), the perpendicular-axis theorem $I_z = I_x + I_y$ gives:
$$2 I_x = M R^2 \implies I_x = I_y = \dfrac{1}{2}M R^2.$$
Since rotational constants satisfy $B \propto \dfrac{1}{I_x}$ and $C \propto \dfrac{1}{I_z}$, we obtain $\dfrac{C}{B} = \dfrac{I_x}{I_z} = \dfrac{1}{2}$, which is the hallmark experimental signature of a planar oblate symmetric top.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Cartesian Mass & Center of Mass',
            formulaTex: String.raw`\displaystyle M = \iiint_V \rho\,dV, \qquad \bar{\mathbf{r}} = \dfrac{1}{M}\iiint_V \mathbf{r}\,\rho\,dV`,
            conditionNote: String.raw`Reduces to geometric centroid when $\rho$ is constant`,
          },
          {
            name: 'Moments of Inertia (Cartesian)',
            formulaTex: String.raw`\displaystyle I_z = \iiint_V (x^2 + y^2)\rho\,dV, \qquad I_x = \iiint_V (y^2 + z^2)\rho\,dV`,
            conditionNote: String.raw`Integrates perpendicular squared distance $r_\perp^2$ weighted by mass density $\rho$`,
          },
          {
            name: "Steiner's Parallel-Axis Theorem",
            formulaTex: String.raw`\displaystyle I = I_{\mathrm{cm}} + M d^2`,
            conditionNote: String.raw`Valid for any 3D body; $d$ is distance between the parallel axis and the center of mass`,
          },
          {
            name: 'Perpendicular-Axis Theorem',
            formulaTex: String.raw`\displaystyle I_z = I_x + I_y \qquad (\text{planar bodies in } z = 0)`,
            conditionNote: String.raw`Applies strictly to 2D flat laminas or planar molecules; fails for 3D solids with $z$-thickness`,
          },
          {
            name: 'Rigid-Rotor Spectroscopic Constant',
            formulaTex: String.raw`\displaystyle E_J = \dfrac{\hbar^2}{2I}J(J + 1), \qquad B = \dfrac{h}{8\pi^2 c I}`,
            conditionNote: String.raw`For diatomic rotors, $I_{\mathrm{cm}} = \mu r_e^2$ with $\mu = \dfrac{m_1 m_2}{m_1 + m_2}$`,
          },
        ],
        commonMistakes: [
          String.raw`Applying the perpendicular-axis theorem $I_z = I_x + I_y$ to a 3D solid (like a cylinder or sphere) instead of only planar ($z = 0$) bodies.`,
          String.raw`Shifting between two non-centroid axes using $I_2 = I_1 + Md^2$ instead of always stepping through the center of mass ($I_1 - Md_1^2 = I_{\mathrm{cm}} = I_2 - Md_2^2$).`,
          String.raw`Forgetting to divide by total mass $M$ when reporting $(\bar{x}, \bar{y}, \bar{z})$ (the numerator alone has units of mass times length).`,
          String.raw`Evaluating $\iiint r_\perp^2\,dV$ without multiplying by density $\rho$, leaving volume units instead of mass $\cdot$ length$^2$.`,
        ],
      },
      {
        id: '6-3',
        chapterNumber: 6,
        sectionCode: '6.3',
        title: 'Change of Variables: Polar, Cylindrical, and Spherical Integrals',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['6-2', '5-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Spherical volume element r^2 sin(theta) dr dtheta dphi for 1s, 2s, 2p orbital normalization and <r>.',
          },
          {
            pageId: 'gas-laws',
            label: 'Kinetic Theory & Gas Laws',
            context: '3D Maxwell-Boltzmann velocity distribution normalized via spherical velocity-space shells.',
          },
          {
            pageId: 'slater-shielding',
            label: 'Slater Rules & Radial Shielding',
            context: 'Radial exponential Slater integrals evaluated in spherical coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Transform double and triple integrals under general curvilinear mappings using the Jacobian determinant factor $|\det J|$.`,
          String.raw`Evaluate Gaussian integrals $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\pi/\alpha}$ and disk/annular integrals via polar coordinates ($dA = r\,dr\,d\theta$).`,
          String.raw`Set up cylindrical ($dV = r\,dr\,d\theta\,dz$) and spherical ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$) integrals cleanly using physics conventions.`,
          String.raw`Normalize 3D hydrogenic atomic orbitals and the Maxwell-Boltzmann speed distribution via spherical shell integration.`,
        ],
        overviewTex: String.raw`Cartesian boxes rarely match atomic, molecular, or statistical geometry. Changing coordinates transforms curved boundaries into simple rectangles or boxes while introducing the local **Jacobian stretching factor** $|\det J|$ inside the integrand.

This section covers the three indispensable curvilinear coordinate systems of chemistry and physics: **polar** ($dA = r\,dr\,d\theta$, which unlocks the Gaussian integral trick), **cylindrical** ($dV = r\,dr\,d\theta\,dz$), and **spherical** ($dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, which separates radial wavefunctions $R_{nl}(r)$ from spherical harmonics $Y_l^m(\theta, \phi)$ and converts 3D Maxwell-Boltzmann velocity vectors into molecular speeds).`,
        lectureBlocks: [
          {
            id: '6-3-jacobian-transformation',
            heading: 'General Jacobian Change of Variables in 2D and 3D',
            bodyTex: String.raw`As derived in Section 5.3, an invertible smooth mapping $(x, y) = \bigl(x(u, v), y(u, v)\bigr)$ maps an infinitesimal rectangle of area $du\,dv$ in parameter space to a parallelogram of area $\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv$ in physical space:
$$\iint_R f(x, y)\,dx\,dy = \iint_{R^*} f\bigl(x(u, v), y(u, v)\bigr)\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| du\,dv.$$
In three dimensions, $\iiint_V f(x, y, z)\,dx\,dy\,dz = \iiint_{V^*} f(\mathbf{r}(u,v,w))\left|\dfrac{\partial(x, y, z)}{\partial(u, v, w)}\right| du\,dv\,dw$. Whenever you define a linear substitution $u = ax + by$, $v = cx + dy$, remember that the reciprocal identity gives $\left|\dfrac{\partial(x, y)}{\partial(u, v)}\right| = \left|\dfrac{\partial(u, v)}{\partial(x, y)}\right|^{-1}$, saving you from solving for $x, y$ explicitly just to differentiate.`,
          },
          {
            id: '6-3-polar-cylindrical-gauss',
            heading: 'Polar Coordinates, Cylindrical Coordinates, and the Gaussian Integral',
            bodyTex: String.raw`For **2D polar coordinates** ($x = r\cos\theta$, $y = r\sin\theta$) and **3D cylindrical coordinates** ($x = r\cos\theta$, $y = r\sin\theta$, $z = z$), the Jacobian determinant is $r \ge 0$, yielding:
$$dA = r\,dr\,d\theta, \qquad dV = r\,dr\,d\theta\,dz \qquad \bigl(r^2 = x^2 + y^2\bigr).$$
A canonical application of polar coordinate substitution is evaluating the **Gaussian integral** $I = \int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx$ ($\alpha > 0$) by squaring it into a separable 2D integral over $\mathbb{R}^2$ and switching to polar coordinates:
$$I^2 = \left(\int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx\right)\left(\int_{-\infty}^{\infty} e^{-\alpha y^2}\,dy\right) = \int_0^{2\pi} \int_0^\infty e^{-\alpha r^2}\,r\,dr\,d\theta = 2\pi \left[-\dfrac{e^{-\alpha r^2}}{2\alpha}\right]_0^\infty = \dfrac{\pi}{\alpha},$$
which yields $\int_{-\infty}^\infty e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}$ immediately, even though $e^{-\alpha x^2}$ has no elementary antiderivative in 1D!`,
          },
          {
            id: '6-3-spherical-orbitals',
            heading: 'Spherical Coordinates, Solid Angle, and Atomic Orbitals',
            bodyTex: String.raw`In physics/chemistry convention, **spherical coordinates** $(r, \theta, \phi)$ measure radial distance $r \ge 0$, polar colatitude $\theta \in [0, \pi]$ from the $+z$ axis, and azimuthal angle $\phi \in [0, 2\pi)$ around the $z$-axis:
$$x = r\sin\theta\cos\phi, \qquad y = r\sin\theta\sin\phi, \qquad z = r\cos\theta, \qquad dV = r^2\sin\theta\,dr\,d\theta\,d\phi.$$
Note carefully that $\sin\theta \ge 0$ over $[0, \pi]$ and the angular integral over a full sphere gives the solid angle $\int_0^{2\pi} \int_0^\pi \sin\theta\,d\theta\,d\phi = 4\pi$.

In quantum chemistry, hydrogenic wavefunctions factor as $\psi_{nlm}(r, \theta, \phi) = R_{nl}(r)\,Y_l^m(\theta, \phi)$ with normalized spherical harmonics $\int_0^{2\pi}\int_0^\pi |Y_l^m|^2\sin\theta\,d\theta\,d\phi = 1$, leaving the 1D **radial probability density** $P_{nl}(r) = r^2 |R_{nl}(r)|^2$ (or $4\pi r^2 |\psi_{ns}(r)|^2$ for spherically symmetric $s$ orbitals). Similarly, in statistical thermodynamics, integrating the 3D Maxwell-Boltzmann velocity density over spherical shells $4\pi v^2\,dv$ converts Cartesian components $(v_x, v_y, v_z)$ into the 1D speed distribution $f(v)\,dv$.`,
          },
        ],
        visualId: 'curvilinear-multiple-integrals',
        workedExamples: [
          {
            id: 'ex-6-3-1',
            number: 'Example 6.3.1',
            title: String.raw`Normalizing the 3D Maxwell-Boltzmann Speed Distribution & Mean Speed $\langle v \rangle$`,
            promptTex: String.raw`In kinetic molecular theory, the 3D velocity vector $\mathbf{v} = (v_x, v_y, v_z)$ of a gas molecule of mass $m$ at temperature $T$ has unnormalized density $e^{-m(v_x^2 + v_y^2 + v_z^2)/(2k_B T)}$. Using spherical coordinates in velocity space, find the normalized speed distribution $f(v)$ and compute the mean molecular speed $\langle v \rangle$.`,
            stepsNote: String.raw`Write $v = \|\mathbf{v}\|$, let $\beta = m/(2k_B T)$, and integrate over spherical shells $d^3\mathbf{v} = v^2\sin\theta\,dv\,d\theta\,d\phi$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize over $\mathbb{R}^3$ velocity space.}
Let $\alpha = \dfrac{m}{2k_B T}$. Since the integrand depends only on speed $v = \sqrt{v_x^2 + v_y^2 + v_z^2}$, integrating over all angles gives $4\pi$:
$$\iiint_{\mathbb{R}^3} e^{-\alpha v^2}\,d^3\mathbf{v} = 4\pi \int_0^\infty v^2 e^{-\alpha v^2}\,dv.$$
Using integration by parts ($u = v$, $dv' = v e^{-\alpha v^2}\,dv$) and the Gaussian result $\int_0^\infty e^{-\alpha v^2}\,dv = \dfrac{1}{2}\sqrt{\dfrac{\pi}{\alpha}}$:
$$\int_0^\infty v^2 e^{-\alpha v^2}\,dv = \left[-\dfrac{v}{2\alpha}e^{-\alpha v^2}\right]_0^\infty + \dfrac{1}{2\alpha}\int_0^\infty e^{-\alpha v^2}\,dv = \dfrac{1}{4\alpha}\sqrt{\dfrac{\pi}{\alpha}}.$$
Multiplying by $4\pi$ gives $\left(\dfrac{\pi}{\alpha}\right)^{3/2} = \left(\dfrac{2\pi k_B T}{m}\right)^{3/2}$, so the normalized 1D speed distribution is:
$$f(v) = 4\pi \left(\dfrac{m}{2\pi k_B T}\right)^{3/2} v^2 e^{-m v^2/(2k_B T)} \qquad (v \ge 0).$$

\textbf{Step 2: Evaluate mean speed $\langle v \rangle$.}
\begin{align*}
\langle v \rangle &= \int_0^\infty v\,f(v)\,dv = 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2}\int_0^\infty v^3 e^{-\alpha v^2}\,dv \\
&= 4\pi\left(\dfrac{\alpha}{\pi}\right)^{3/2} \left(\dfrac{1}{2\alpha^2}\right) \qquad \left(\text{via } u = \alpha v^2,\; \int_0^\infty u e^{-u}\,du = 1\right) \\
&= \dfrac{2}{\sqrt{\pi\alpha}} = \sqrt{\dfrac{8 k_B T}{\pi m}}.
\end{align*}`,
          },
          {
            id: 'ex-6-3-2',
            number: 'Example 6.3.2',
            title: String.raw`Moment of Inertia of a Uniform Solid Sphere via Spherical Coordinates`,
            promptTex: String.raw`Using spherical coordinates $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$, derive the moment of inertia $I_z = \dfrac{2}{5}M R^2$ of a uniform solid sphere of radius $R$ and total mass $M = \dfrac{4}{3}\pi R^3 \rho$.`,
            solutionTex: String.raw`\textbf{Step 1: Express $r_\perp^2 = x^2 + y^2$ in spherical coordinates.}
Since $x = r\sin\theta\cos\phi$ and $y = r\sin\theta\sin\phi$, the squared perpendicular distance to the $z$-axis is $x^2 + y^2 = r^2\sin^2\theta$.

\textbf{Step 2: Separate the spherical triple integral.}
Because the limits ($0 \le r \le R$, $0 \le \theta \le \pi$, $0 \le \phi \le 2\pi$) are all constants and the integrand factors:
$$I_z = \rho \int_0^{2\pi} \int_0^\pi \int_0^R (r^2\sin^2\theta)\,r^2\sin\theta\,dr\,d\theta\,d\phi = \rho \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \sin^3\theta\,d\theta\right)\left(\int_0^R r^4\,dr\right).$$

\textbf{Step 3: Evaluate each 1D factor.}
With $\int_0^\pi \sin^3\theta\,d\theta = \int_{-1}^1 (1 - u^2)\,du = \dfrac{4}{3}$ ($u = \cos\theta$):
$$I_z = \rho (2\pi)\left(\dfrac{4}{3}\right)\left(\dfrac{R^5}{5}\right) = \dfrac{8\pi}{15}\rho R^5 = \dfrac{2}{5}\left(\dfrac{4}{3}\pi R^3\rho\right)R^2 = \dfrac{2}{5}M R^2.$$`,
          },
          {
            id: 'ex-6-3-3',
            number: 'Example 6.3.3',
            title: String.raw`Hydrogen $2p_z$ Orbital Normalization and Average Electron Radius $\langle r \rangle$`,
            promptTex: String.raw`The unnormalized hydrogen $2p_z$ wavefunction is $\psi_{2p_z}(r, \theta, \phi) = C\,r\,e^{-r/(2a_0)}\cos\theta$ ($C > 0$). Determine $C$ so that $\iiint_{\mathbb{R}^3} |\psi_{2p_z}|^2\,dV = 1$, and compute the expectation value $\langle r \rangle$.`,
            stepsNote: String.raw`Use the standard gamma factorial identity $\int_0^\infty r^n e^{-r/a_0}\,dr = n!\,a_0^{n+1}$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize in spherical coordinates.}
\begin{align*}
1 &= C^2 \left(\int_0^{2\pi} d\phi\right)\left(\int_0^\pi \cos^2\theta \sin\theta\,d\theta\right)\left(\int_0^\infty r^4 e^{-r/a_0}\,dr\right) \\
&= C^2 (2\pi)\left[-\dfrac{\cos^3\theta}{3}\right]_0^\pi (4!\,a_0^5) = C^2 (2\pi)\left(\dfrac{2}{3}\right)(24\,a_0^5) = 32\pi a_0^5 C^2.
\end{align*}
Solving for $C > 0$ gives $C = \dfrac{1}{4\sqrt{2\pi}\,a_0^{5/2}}$.

\textbf{Step 2: Compute $\langle r \rangle$.}
The angular factors cancel identically against normalization:
$$\langle r \rangle = C^2 (2\pi)\left(\dfrac{2}{3}\right)\int_0^\infty r^5 e^{-r/a_0}\,dr = \dfrac{1}{32\pi a_0^5}\cdot \dfrac{4\pi}{3}\cdot (5!\,a_0^6) = \dfrac{5!}{4!}\,a_0 = 5 a_0.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-3-1',
            number: '6.3.1',
            title: String.raw`Linear Jacobian Transformation Over a Skewed Parallelogram`,
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate $\displaystyle \iint_R (x - y)\,dx\,dy$ over the parallelogram $R$ bounded by $x - y = 0$, $x - y = 2$, $x + 2y = 0$, and $x + 2y = 3$.`,
            hintTex: String.raw`Let $u = x - y$ and $v = x + 2y$, compute $\partial(u, v)/\partial(x, y)$, and invert to find $|\partial(x, y)/\partial(u, v)|$.`,
            solutionTex: String.raw`Setting $u = x - y \in [0, 2]$ and $v = x + 2y \in [0, 3]$, the forward Jacobian is:
$$\dfrac{\partial(u, v)}{\partial(x, y)} = \det\begin{bmatrix} 1 & -1 \\ 1 & 2 \end{bmatrix} = 3 \implies dx\,dy = \left|\dfrac{\partial(x, y)}{\partial(u, v)}\right|du\,dv = \dfrac{1}{3}\,du\,dv.$$
Integrating over the mapped rectangle $[0, 2] \times [0, 3]$ gives:
$$\iint_R (x - y)\,dx\,dy = \dfrac{1}{3}\int_0^3 \int_0^2 u\,du\,dv = \dfrac{1}{3}\left(\dfrac{2^2}{2}\right)(3) = 2.$$`,
          },
          {
            id: 'prob-6-3-2',
            number: '6.3.2',
            title: String.raw`Polar Integral Over an Off-Center Disk`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle \iint_D \sqrt{x^2 + y^2}\,dA$, where $D$ is the disk $x^2 + y^2 \le 2ax$ ($a > 0$).`,
            hintTex: String.raw`In polar coordinates, $x^2 + y^2 \le 2ax$ becomes $r \le 2a\cos\theta$ for $-\pi/2 \le \theta \le \pi/2$.`,
            solutionTex: String.raw`Converting to polar coordinates ($r \le 2a\cos\theta$, $\theta \in [-\pi/2, \pi/2]$) with $dA = r\,dr\,d\theta$:
\begin{align*}
\iint_D r\,dA &= \int_{-\pi/2}^{\pi/2} \int_0^{2a\cos\theta} r^2\,dr\,d\theta = \dfrac{8a^3}{3}\int_{-\pi/2}^{\pi/2} \cos^3\theta\,d\theta \\
&= \dfrac{16a^3}{3}\int_0^{\pi/2} (1 - \sin^2\theta)\cos\theta\,d\theta = \dfrac{16a^3}{3}\left(1 - \dfrac{1}{3}\right) = \dfrac{32a^3}{9}.
\end{align*}`,
          },
          {
            id: 'prob-6-3-3',
            number: '6.3.3',
            title: String.raw`Cylindrical Volume of a Sphere Pierced by a Cylinder`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the volume inside the sphere $x^2 + y^2 + z^2 = 4$ and outside the cylinder $x^2 + y^2 = 1$ using cylindrical coordinates.`,
            solutionTex: String.raw`In cylindrical coordinates, the solid occupies $1 \le r \le 2$, $0 \le \theta \le 2\pi$, and $-\sqrt{4 - r^2} \le z \le \sqrt{4 - r^2}$:
\begin{align*}
V &= \int_0^{2\pi} \int_1^2 \int_{-\sqrt{4-r^2}}^{\sqrt{4-r^2}} r\,dz\,dr\,d\theta = 4\pi \int_1^2 r\sqrt{4 - r^2}\,dr \\
&= 4\pi \left[-\dfrac{1}{3}(4 - r^2)^{3/2}\right]_1^2 = 4\pi\left(0 + \dfrac{3^{3/2}}{3}\right) = 4\sqrt{3}\,\pi.
\end{align*}`,
          },
          {
            id: 'prob-6-3-4',
            number: '6.3.4',
            title: String.raw`Hydrogen $2s$ Radial Node Probability Check`,
            difficulty: 'Derivation',
            promptTex: String.raw`For the normalized hydrogen $2s$ orbital $\psi_{2s}(r) = \dfrac{1}{4\sqrt{2\pi}\,a_0^{3/2}}\left(2 - \dfrac{r}{a_0}\right)e^{-r/(2a_0)}$:
(a) Verify that $\displaystyle\int_0^\infty 4\pi r^2 |\psi_{2s}(r)|^2\,dr = 1$.
(b) Compute the exact probability $P(r \le 2a_0)$ of finding the electron inside the radial node at $r = 2a_0$.`,
            solutionTex: String.raw`\textbf{Part (a): Normalization.}
Set the dimensionless variable $x = r/a_0$ ($dr = a_0\,dx$). Then:
$$\int_0^\infty 4\pi r^2 |\psi_{2s}|^2\,dr = \dfrac{4\pi}{32\pi}\int_0^\infty x^2(2 - x)^2 e^{-x}\,dx = \dfrac{1}{8}\int_0^\infty (4x^2 - 4x^3 + x^4)e^{-x}\,dx.$$
Using $\int_0^\infty x^n e^{-x}\,dx = n!$, this equals $\dfrac{1}{8}\bigl(4(2!) - 4(3!) + 4!\bigr) = \dfrac{1}{8}(8 - 24 + 24) = 1$.

\textbf{Part (b): Inner-node probability.}
Verify by differentiating that $\dfrac{d}{dx}\bigl[-(x^4 + 4x^2 + 8x + 8)e^{-x}\bigr] = (x^4 - 4x^3 + 4x^2)e^{-x}$. Evaluating between $x = 0$ and $x = 2$:
$$P(r \le 2a_0) = \dfrac{1}{8}\Bigl[-(x^4 + 4x^2 + 8x + 8)e^{-x}\Bigr]_0^2 = \dfrac{1}{8}\left(8 - 56e^{-2}\right) = 1 - \dfrac{7}{e^2} \approx 0.0527,$$
showing that nearly $95\%$ of the $2s$ electron density resides beyond the radial node $r = 2a_0$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'General 2D & 3D Jacobian Substitution',
            formulaTex: String.raw`\displaystyle dx\,dy = \left|\dfrac{\partial(x,y)}{\partial(u,v)}\right|du\,dv, \qquad dx\,dy\,dz = \left|\dfrac{\partial(x,y,z)}{\partial(u,v,w)}\right|du\,dv\,dw`,
            conditionNote: String.raw`Remember absolute value $|\det J|$; inverse Jacobian satisfies $\partial(x,y)/\partial(u,v) = [\partial(u,v)/\partial(x,y)]^{-1}$`,
          },
          {
            name: 'Polar & Cylindrical Volume Elements',
            formulaTex: String.raw`\displaystyle dA = r\,dr\,d\theta, \qquad dV = r\,dr\,d\theta\,dz \qquad (x = r\cos\theta,\; y = r\sin\theta)`,
            conditionNote: String.raw`Include $r \ge 0$ in every integrand before integrating over $r$`,
          },
          {
            name: 'Spherical Volume Element (Physics Convention)',
            formulaTex: String.raw`\displaystyle dV = r^2\sin\theta\,dr\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi)`,
            conditionNote: String.raw`Full-sphere angular integral gives $\int_0^{2\pi}\int_0^\pi \sin\theta\,d\theta\,d\phi = 4\pi$`,
          },
          {
            name: 'Gaussian Integral & Gamma Exponential Identity',
            formulaTex: String.raw`\displaystyle \int_{-\infty}^{\infty} e^{-\alpha x^2}\,dx = \sqrt{\dfrac{\pi}{\alpha}}, \qquad \int_0^\infty r^n e^{-r/a_0}\,dr = n!\,a_0^{n+1}`,
            conditionNote: String.raw`First proved via polar $I^2$; second evaluates Slater & hydrogenic radial expectations`,
          },
          {
            name: 'Radial Probability Density',
            formulaTex: String.raw`\displaystyle P_{nl}(r)\,dr = r^2 |R_{nl}(r)|^2\,dr = 4\pi r^2 |\psi_{ns}(r)|^2\,dr`,
            conditionNote: String.raw`Peaks at most probable radius $r_{\mathrm{mp}}$ ($= a_0$ for H $1s$)`,
          },
        ],
        commonMistakes: [
          String.raw`Dropping the Jacobian stretching factor $r$ in polar/cylindrical coordinates or $r^2\sin\theta$ in spherical coordinates.`,
          String.raw`Confusing the physics colatitude angle $\theta \in [0, \pi]$ (measured from $+z$) with the azimuthal angle $\phi \in [0, 2\pi)$ (measured in the $xy$-plane).`,
          String.raw`Evaluating $\theta$ from $0$ to $2\pi$ when integrating over a full sphere, which doubles the negative hemisphere ($\sin\theta < 0$ on $(\pi, 2\pi)$) or cancels integrals erroneously.`,
          String.raw`Using $1s$ angular $4\pi$ symmetry for non-$s$ orbitals ($p, d, f$) without integrating the angular factor $|Y_l^m(\theta, \phi)|^2$ properly.`,
        ],
      },
      {
        id: '6-4',
        chapterNumber: 6,
        sectionCode: '6.4',
        title: 'Parametric Surfaces and Surface Integrals',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['6-3', '5-3'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & Solvent Surfaces',
            context: 'Curved surface area elements for van der Waals and solvent-accessible molecular cavities.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Interfacial Energy',
            context: 'Curved droplet interfacial energy gamma d sigma and Gauss-flux boundaries.',
          },
        ],
        learningObjectives: [
          String.raw`Parameterize surfaces $\mathbf{r}(u, v)$ and compute the fundamental cross-product normal $\mathbf{N} = \mathbf{r}_u \times \mathbf{r}_v$ and scalar surface element $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$.`,
          String.raw`Derive and apply the explicit graph surface element $d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sec\gamma\,dx\,dy$ and its implicit counterpart $F(x, y, z) = c$.`,
          String.raw`Evaluate surface areas, curved shell masses/centroids, and scalar surface integrals $\iint_S g(x, y, z)\,d\sigma$.`,
          String.raw`Connect scalar surface elements $d\sigma$ directly to oriented vector flux $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ for Chapter 7.`,
        ],
        overviewTex: String.raw`In single-variable calculus, arc length $ds = \sqrt{1 + (y')^2}\,dx$ stretches a horizontal increment $dx$ along a slanted tangent line. Surface integrals generalize arc length to curved two-dimensional surfaces $S \subset \mathbb{R}^3$: a flat coordinate cell $du\,dv$ maps onto a tilted tangent parallelogram of area $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$.

Understanding how $d\sigma$ stretches a shadow area $dx\,dy$ by $\sec\gamma = \sqrt{1 + z_x^2 + z_y^2}$ lets us integrate surface charge densities, interfacial free energies on curved droplets, and spherical shell moments of inertia, while building the exact geometric foundation for flux, Gauss's theorem, and Stokes' theorem in Chapter 7.`,
        lectureBlocks: [
          {
            id: '6-4-parametric-element',
            heading: 'Parametric Surfaces and the Fundamental Cross-Product Element',
            bodyTex: String.raw`Represent a smooth surface $S$ by a vector-valued parameterization $\mathbf{r}(u, v) = \bigl(x(u, v), y(u, v), z(u, v)\bigr)$ over a parameter region $D_{uv}$. Varying $u$ and $v$ independently generates two tangent vectors $\mathbf{r}_u = \dfrac{\partial \mathbf{r}}{\partial u}$ and $\mathbf{r}_v = \dfrac{\partial \mathbf{r}}{\partial v}$ spanning the local tangent plane. The infinitesimal parallelogram spanned by $\mathbf{r}_u\,du$ and $\mathbf{r}_v\,dv$ has area equal to the magnitude of their cross product:
$$d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv, \qquad \text{Area}(S) = \iint_{D_{uv}} \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv.$$
Whenever $\mathbf{r}_u \times \mathbf{r}_v \neq \mathbf{0}$, the surface is smooth and $\hat{\mathbf{n}} = \dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ defines a unit normal vector perpendicular to $S$.`,
          },
          {
            id: '6-4-explicit-secant',
            heading: 'Explicit Surfaces $z = f(x, y)$ and the Secant Tilt Factor',
            bodyTex: String.raw`When $S$ is given explicitly as a graph $z = f(x, y)$ above a shadow region $D_{xy}$, choosing parameters $u = x$ and $v = y$ gives $\mathbf{r}(x, y) = \bigl(x, y, f(x, y)\bigr)$, with tangents $\mathbf{r}_x = (1, 0, f_x)$ and $\mathbf{r}_y = (0, 1, f_y)$. Their cross product is the upward normal $\mathbf{N} = \mathbf{r}_x \times \mathbf{r}_y = (-f_x, -f_y, 1)$, so:
$$d\sigma = \sqrt{1 + \left(\dfrac{\partial f}{\partial x}\right)^2 + \left(\dfrac{\partial f}{\partial y}\right)^2}\,dx\,dy = \sec\gamma\,dx\,dy,$$
where $\gamma$ is the angle between the local surface normal $\mathbf{N}$ and the vertical unit vector $\hat{\mathbf{k}}$, satisfying $\cos\gamma = \dfrac{|\mathbf{N}\cdot\hat{\mathbf{k}}|}{\|\mathbf{N}\|} = \dfrac{1}{\sqrt{1 + f_x^2 + f_y^2}}$. More generally, for an implicit level surface $F(x, y, z) = c$ projecting onto $D_{xy}$, the gradient $\nabla F$ points along the normal, giving the universal projection formula:
$$d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy \qquad \text{(provided } F_z \neq 0\text{)}.$$`,
          },
          {
            id: '6-4-scalar-flux-bridge',
            heading: 'Scalar Surface Integrals, Molecular Surfaces, and Bridge to Vector Flux',
            bodyTex: String.raw`Integrating a scalar field $g(x, y, z)$ (such as surface mass density $\sigma$, electrostatic surface charge density, or solvent-accessible free-energy density $\gamma$) over $S$ simply weights each area patch by $d\sigma$:
$$\iint_S g(x, y, z)\,d\sigma = \iint_{D_{uv}} g\bigl(\mathbf{r}(u, v)\bigr)\,\|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv.$$
Notice the algebraic shortcut coming in Chapter 7: when computing the **oriented flux** of a vector field $\mathbf{F}$ across $S$, the normal vector $\hat{\mathbf{n}} = \dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ cancels the norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ in $d\sigma$, leaving $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$. By contrast, **scalar surface integrals** always retain the full radical factor $\|\mathbf{r}_u \times \mathbf{r}_v\|$ or $\sec\gamma$.`,
          },
        ],
        visualId: 'parametric-surface-area',
        workedExamples: [
          {
            id: 'ex-6-4-1',
            number: 'Example 6.4.1',
            title: String.raw`Surface Area of a Paraboloid Cut by a Horizontal Plane`,
            promptTex: String.raw`Find the surface area of the paraboloid $z = x^2 + y^2$ lying below the plane $z = a^2$ ($a > 0$).`,
            stepsNote: String.raw`Compute $d\sigma$ in Cartesian $(x, y)$ first, then convert the shadow integral over $x^2 + y^2 \le a^2$ to polar coordinates.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the explicit secant factor.}
With $f(x, y) = x^2 + y^2$, the partial derivatives are $f_x = 2x$ and $f_y = 2y$, so:
$$d\sigma = \sqrt{1 + 4x^2 + 4y^2}\,dx\,dy = \sqrt{1 + 4r^2}\,r\,dr\,d\theta.$$

\textbf{Step 2: Integrate over the polar shadow $0 \le r \le a$, $0 \le \theta \le 2\pi$.}
Using $u = 1 + 4r^2$ ($du = 8r\,dr \implies r\,dr = \dfrac{du}{8}$):
\begin{align*}
S &= \int_0^{2\pi} \int_0^a \sqrt{1 + 4r^2}\,r\,dr\,d\theta = 2\pi \cdot \dfrac{1}{8}\int_1^{1+4a^2} u^{1/2}\,du \\
&= \dfrac{\pi}{4}\left[\dfrac{2}{3}u^{3/2}\right]_1^{1+4a^2} = \dfrac{\pi}{6}\Bigl[(1 + 4a^2)^{3/2} - 1\Bigr].
\end{align*}`,
          },
          {
            id: 'ex-6-4-2',
            number: 'Example 6.4.2',
            title: String.raw`Parametric Sphere Area Element and Hollow Shell Moment of Inertia`,
            promptTex: String.raw`Parameterize the sphere of radius $R$ by $\mathbf{r}(\theta, \phi) = R(\sin\theta\cos\phi,\; \sin\theta\sin\phi,\; \cos\theta)$ for $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$. Derive $d\sigma = R^2\sin\theta\,d\theta\,d\phi$ from $\mathbf{r}_\theta \times \mathbf{r}_\phi$, verify $S = 4\pi R^2$, and compute the moment of inertia $I_z = \dfrac{2}{3}M R^2$ of a uniform thin spherical shell.`,
            solutionTex: String.raw`\textbf{Step 1: Tangent vectors and cross product.}
Differentiating $\mathbf{r}(\theta, \phi)$ gives:
$$\mathbf{r}_\theta = R(\cos\theta\cos\phi,\; \cos\theta\sin\phi,\; -\sin\theta), \qquad \mathbf{r}_\phi = R(-\sin\theta\sin\phi,\; \sin\theta\cos\phi,\; 0).$$
Taking the cross product yields:
$$\mathbf{r}_\theta \times \mathbf{r}_\phi = R^2\bigl(\sin^2\theta\cos\phi,\; \sin^2\theta\sin\phi,\; \sin\theta\cos\theta\bigr) = R\sin\theta\,\mathbf{r}(\theta, \phi).$$
Since $\|\mathbf{r}\| = R$ and $\sin\theta \ge 0$ on $[0, \pi]$:
$$d\sigma = \|\mathbf{r}_\theta \times \mathbf{r}_\phi\|\,d\theta\,d\phi = R^2\sin\theta\,d\theta\,d\phi.$$

\textbf{Step 2: Surface area and shell moment of inertia.}
Integrating $1$ over $0 \le \theta \le \pi$, $0 \le \phi < 2\pi$ gives $S = R^2(2\pi)(2) = 4\pi R^2$. With uniform areal density $\sigma_0 = \dfrac{M}{4\pi R^2}$ and perpendicular distance squared $x^2 + y^2 = R^2\sin^2\theta$:
$$I_z = \sigma_0 \int_0^{2\pi} \int_0^\pi (R^2\sin^2\theta)\,R^2\sin\theta\,d\theta\,d\phi = \sigma_0 R^4 (2\pi)\left(\dfrac{4}{3}\right) = \dfrac{2}{3}(4\pi R^2\sigma_0)R^2 = \dfrac{2}{3}M R^2.$$`,
          },
          {
            id: 'ex-6-4-3',
            number: 'Example 6.4.3',
            title: String.raw`Scalar Surface Integral Over a Slanted Plane Inside a Cylinder`,
            promptTex: String.raw`Evaluate the scalar surface integral $\displaystyle \iint_S (x^2 + y^2 + z)\,d\sigma$, where $S$ is the portion of the plane $z = 2 - x - 2y$ lying inside the cylinder $x^2 + y^2 \le 1$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $d\sigma$ on the plane.}
With $z_x = -1$ and $z_y = -2$, the secant factor is constant:
$$d\sigma = \sqrt{1 + (-1)^2 + (-2)^2}\,dx\,dy = \sqrt{6}\,dx\,dy.$$

\textbf{Step 2: Substitute $z = 2 - x - 2y$ into the integrand.}
$$\iint_S (x^2 + y^2 + z)\,d\sigma = \sqrt{6}\iint_{x^2+y^2 \le 1} (x^2 + y^2 + 2 - x - 2y)\,dx\,dy.$$

\textbf{Step 3: Use disk symmetry and polar coordinates.}
Because $x^2 + y^2 \le 1$ is symmetric across both axes, the odd terms $-x$ and $-2y$ integrate to zero. Converting the remaining radially symmetric terms to polar coordinates gives:
$$\sqrt{6}\int_0^{2\pi}\int_0^1 (r^2 + 2)\,r\,dr\,d\theta = 2\pi\sqrt{6}\left[\dfrac{r^4}{4} + r^2\right]_0^1 = 2\pi\sqrt{6}\left(\dfrac{5}{4}\right) = \dfrac{5\sqrt{6}\,\pi}{2}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-6-4-1',
            number: '6.4.1',
            title: String.raw`Surface Area of a Tilted Plane Above a Rectangle`,
            difficulty: 'Foundational',
            promptTex: String.raw`Compute the surface area of the portion of the plane $2x + 3y + 6z = 12$ lying directly above the rectangle $[0, 1] \times [0, 2]$ in the $xy$-plane.`,
            hintTex: String.raw`Solve for $z(x, y)$ or use $d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy$ with $F(x, y, z) = 2x + 3y + 6z$.`,
            solutionTex: String.raw`With $F(x, y, z) = 2x + 3y + 6z$, $\nabla F = (2, 3, 6)$ has magnitude $\|\nabla F\| = \sqrt{4 + 9 + 36} = 7$ and vertical component $|\nabla F \cdot \hat{\mathbf{k}}| = 6$. Hence $\sec\gamma = \dfrac{7}{6}$, and:
$$\operatorname{Area}(S) = \int_0^2 \int_0^1 \dfrac{7}{6}\,dx\,dy = \dfrac{7}{6}(1\cdot 2) = \dfrac{7}{3}.$$`,
          },
          {
            id: 'prob-6-4-2',
            number: '6.4.2',
            title: String.raw`Lateral Surface Area of a Circular Cone`,
            difficulty: 'Standard',
            promptTex: String.raw`Use surface integration to prove that the lateral area of the cone $z = c\sqrt{x^2 + y^2}$ ($c > 0$) inside $x^2 + y^2 \le R^2$ equals $\pi R \ell$, where $\ell = \sqrt{R^2 + (cR)^2}$ is the slant height.`,
            solutionTex: String.raw`For $z = c\sqrt{x^2 + y^2} = c r$ ($r > 0$), $z_x = \dfrac{cx}{r}$ and $z_y = \dfrac{cy}{r}$, so $z_x^2 + z_y^2 = c^2\dfrac{x^2 + y^2}{r^2} = c^2$. The stretching factor is therefore constant:
$$d\sigma = \sqrt{1 + c^2}\,dx\,dy.$$
Integrating over the base disk of area $\pi R^2$:
$$S = \sqrt{1 + c^2}\,\pi R^2 = \pi R \sqrt{R^2 + c^2 R^2} = \pi R \ell.$$`,
          },
          {
            id: 'prob-6-4-3',
            number: '6.4.3',
            title: String.raw`Centroid of a Thin Hemispherical Shell`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the vertical center-of-mass height $\bar{z}$ of a uniform thin hemispherical shell $x^2 + y^2 + z^2 = R^2$, $z \ge 0$.`,
            solutionTex: String.raw`The shell has surface area $S = 2\pi R^2$ and parameterization $z = R\cos\theta$, $d\sigma = R^2\sin\theta\,d\theta\,d\phi$ for $0 \le \theta \le \pi/2$, $0 \le \phi < 2\pi$:
$$\bar{z} = \dfrac{1}{2\pi R^2}\int_0^{2\pi}\int_0^{\pi/2} (R\cos\theta)\,R^2\sin\theta\,d\theta\,d\phi = R\int_0^{\pi/2} \cos\theta\sin\theta\,d\theta = R\left[\dfrac{\sin^2\theta}{2}\right]_0^{\pi/2} = \dfrac{R}{2}.$$`,
          },
          {
            id: 'prob-6-4-4',
            number: '6.4.4',
            title: String.raw`Quadrupole Moment Integral Over a Spherical Surface`,
            difficulty: 'Derivation',
            promptTex: String.raw`Evaluate $\displaystyle\iint_S z^2\,d\sigma$ over the full sphere $S: x^2 + y^2 + z^2 = R^2$ both by spherical surface integration and by rotational symmetry.`,
            solutionTex: String.raw`\textbf{Method 1: Explicit spherical surface integration.}
With $z = R\cos\theta$ and $d\sigma = R^2\sin\theta\,d\theta\,d\phi$:
$$\iint_S z^2\,d\sigma = \int_0^{2\pi}\int_0^\pi R^2\cos^2\theta \cdot R^2\sin\theta\,d\theta\,d\phi = 2\pi R^4 \left[-\dfrac{\cos^3\theta}{3}\right]_0^\pi = \dfrac{4}{3}\pi R^4.$$

\textbf{Method 2: Spherical symmetry shortcut.}
By permutation symmetry of $x, y, z$ on the sphere, $\iint_S x^2\,d\sigma = \iint_S y^2\,d\sigma = \iint_S z^2\,d\sigma$. Summing all three gives:
$$3\iint_S z^2\,d\sigma = \iint_S (x^2 + y^2 + z^2)\,d\sigma = R^2\iint_S d\sigma = R^2(4\pi R^2) = 4\pi R^4,$$
yielding $\iint_S z^2\,d\sigma = \dfrac{4}{3}\pi R^4$ immediately.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Parametric Surface Area Element',
            formulaTex: String.raw`\displaystyle d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv, \qquad \operatorname{Area}(S) = \iint_{D_{uv}} d\sigma`,
            conditionNote: String.raw`Most general surface area formula for any smooth parameterization $\mathbf{r}(u, v)$`,
          },
          {
            name: 'Explicit Graph Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy = \sec\gamma\,dx\,dy`,
            conditionNote: String.raw`For $z = f(x, y)$ projected onto $D_{xy}$; $\gamma$ is angle between normal and $\hat{\mathbf{k}}$`,
          },
          {
            name: 'Implicit Level Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = \dfrac{\|\nabla F\|}{|\nabla F \cdot \hat{\mathbf{k}}|}\,dx\,dy \qquad (F(x, y, z) = c)`,
            conditionNote: String.raw`Replace $\hat{\mathbf{k}}$ by $\hat{\mathbf{i}}$ or $\hat{\mathbf{j}}$ when projecting onto $yz$- or $xz$-planes`,
          },
          {
            name: 'Spherical Shell Surface Element',
            formulaTex: String.raw`\displaystyle d\sigma = R^2\sin\theta\,d\theta\,d\phi \qquad (0 \le \theta \le \pi,\; 0 \le \phi < 2\pi)`,
            conditionNote: String.raw`Constant-radius slice of spherical $dV = dr \cdot d\sigma$`,
          },
        ],
        commonMistakes: [
          String.raw`Replacing $d\sigma$ by the flat shadow $dx\,dy$ and omitting the secant stretching factor $\sqrt{1 + f_x^2 + f_y^2}$.`,
          String.raw`Evaluating the integrand $g(x, y, z)$ over $D_{xy}$ while leaving $z$ un-substituted instead of plugging in $z = f(x, y)$ on the surface.`,
          String.raw`Applying $d\sigma = \sqrt{1 + f_x^2 + f_y^2}\,dx\,dy$ to a vertical cylinder $x^2 + y^2 = R^2$ where $F_z = 0$ (use cylindrical parameters $(\theta, z)$ with $d\sigma = R\,d\theta\,dz$ instead!).`,
          String.raw`Including $\|\mathbf{r}_u \times \mathbf{r}_v\|$ a second time when later computing vector flux $\mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$.`,
        ],
      },
    ],
  };

export default chapter;
