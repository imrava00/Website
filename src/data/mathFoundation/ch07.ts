import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 7,
    title: 'Vector Analysis',
    subtitle: 'Triple products, space-curve kinematics, del operators, conservative potentials, integral theorems, and orthogonal curvilinear coordinates.',
    sections: [
      {
        id: '7-1',
        chapterNumber: 7,
        sectionCode: '7.1',
        title: 'Triple Products, Space Curves, and Frenet–Serret Kinematics',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['3-3', '4-1'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Crystal unit-cell volumes via scalar triple products, reciprocal lattice vectors, and molecular dihedral chirality.',
          },
          {
            pageId: 'kinetics-lab',
            label: 'Chemical Kinetics Lab',
            context: 'Intrinsic reaction coordinate (IRC) curvature and centripetal kinetic-energy coupling during barrier crossing.',
          },
        ],
        learningObjectives: [
          String.raw`Compute scalar triple products $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$ to determine signed parallelepiped volumes, coplanarity, and crystal unit-cell / reciprocal lattice vectors.`,
          String.raw`Apply the vector triple product identity (BAC-CAB rule) $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$ and Lagrange's identity to vector algebra.`,
          String.raw`Differentiate vector-valued curves $\mathbf{r}(t)$ to obtain velocity, arc length $ds = \|\mathbf{r}'(t)\|\,dt$, and the orthonormal Frenet–Serret triad $(\mathbf{T}, \mathbf{N}, \mathbf{B})$.`,
          String.raw`Decompose acceleration into tangential and normal curvature components $\mathbf{a} = \dot{v}\mathbf{T} + \kappa v^2\mathbf{N}$ along curved molecular trajectories.`,
        ],
        overviewTex: String.raw`Before differentiating vector fields in space, we must master the three-dimensional algebra of triple vector products and the calculus of curves parameterized by time or arc length. The **scalar triple product** $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C})$ measures signed three-dimensional volume, providing the exact foundation for crystal unit-cell volumes and **reciprocal lattice vectors** in X-ray diffraction, while the **BAC-CAB vector triple product rule** powers both rigid-body angular momentum and the vector Laplacian identities of electromagnetism.

In kinematics and reaction-path theory, a trajectory $\mathbf{r}(t)$ carries its own moving local frame: the **unit tangent** $\mathbf{T}$, **principal normal** $\mathbf{N}$, and **binormal** $\mathbf{B}$, governed by **curvature** $\kappa$ and **torsion** $\tau$. Decomposing acceleration along $\mathbf{T}$ and $\mathbf{N}$ explains both planetary/cyclotron orbits and why tunneling and vibrational energy transfer spike along sharply curved reaction paths.`,
        lectureBlocks: [
          {
            id: '7-1-triple-products',
            heading: 'Scalar & Vector Triple Products and Reciprocal Lattice Geometry',
            bodyTex: String.raw`For any three vectors $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3$, the **scalar triple product** combines a dot product and cross product into a single determinant equal to the **signed volume** of the parallelepiped spanned by the three edges:
$$[\mathbf{A}, \mathbf{B}, \mathbf{C}] = \mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \det\begin{bmatrix} A_x & A_y & A_z \\ B_x & B_y & B_z \\ C_x & C_y & C_z \end{bmatrix}.$$
Cyclic row permutations preserve the determinant, giving $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A}) = \mathbf{C}\cdot(\mathbf{A}\times\mathbf{B})$, whereas swapping two vectors reverses sign. Three vectors are coplanar (linearly dependent) if and only if $\mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = 0$.

When two cross products are nested, the **vector triple product** obeys the indispensable **BAC-CAB identity**:
$$\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B}).$$
Notice immediately that $\mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ lies in the plane spanned by $\mathbf{B}$ and $\mathbf{C}$ (perpendicular to $\mathbf{B}\times\mathbf{C}$), and that the cross product is **non-associative**: $(\mathbf{A}\times\mathbf{B})\times\mathbf{C} \neq \mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ in general. Combining scalar and vector triple products produces **Lagrange's identity**:
$$(\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C}).$$

**Chemistry Link (Crystallography):** For primitive crystal lattice vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ with unit-cell volume $V_{\mathrm{cell}} = |\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3)|$, the **reciprocal lattice vectors** governing Bragg X-ray diffraction peaks are defined via cross and scalar triple products:
$$\mathbf{b}_1 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_2\times\mathbf{a}_3), \qquad \mathbf{b}_2 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_3\times\mathbf{a}_1), \qquad \mathbf{b}_3 = \dfrac{2\pi}{V_{\mathrm{cell}}}(\mathbf{a}_1\times\mathbf{a}_2),$$
automatically guaranteeing the crystallographic biorthogonality relation $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$.`,
          },
          {
            id: '7-1-vector-derivatives',
            heading: 'Differentiating Vector Curves, Arc Length, and Constant-Magnitude Orthogonality',
            bodyTex: String.raw`A smooth space curve $\mathbf{r}(t) = \bigl(x(t), y(t), z(t)\bigr)$ has velocity $\mathbf{v}(t) = \mathbf{r}'(t)$, speed $v(t) = \|\mathbf{v}(t)\| = \dfrac{ds}{dt}$, and acceleration $\mathbf{a}(t) = \mathbf{r}''(t)$. Arc length from $t_0$ to $t$ accumulates as:
$$s(t) = \int_{t_0}^{t} \|\mathbf{r}'(\tau)\|\,d\tau \qquad \Longleftrightarrow \qquad ds = \|\mathbf{r}'(t)\|\,dt.$$
Vector differentiation obeys standard product rules (preserving factor order in cross products):
$$\dfrac{d}{dt}(\mathbf{u}\cdot\mathbf{v}) = \mathbf{u}'\cdot\mathbf{v} + \mathbf{u}\cdot\mathbf{v}', \qquad \dfrac{d}{dt}(\mathbf{u}\times\mathbf{v}) = \mathbf{u}'\times\mathbf{v} + \mathbf{u}\times\mathbf{v}'.$$
A fundamental geometric corollary follows whenever $\|\mathbf{u}(t)\| = c$ is constant (for example, any unit vector or a fixed-length bond rotating in space): differentiating $\mathbf{u}\cdot\mathbf{u} = c^2$ yields $2\mathbf{u}\cdot\mathbf{u}' = 0$, proving that $\mathbf{u}'(t)$ is always **orthogonal** to $\mathbf{u}(t)$.`,
          },
          {
            id: '7-1-frenet-serret',
            heading: 'Frenet–Serret Frame (T, N, B), Curvature, and Trajectory Acceleration',
            bodyTex: String.raw`Reparameterizing a curve by arc length $s$ generates a right-handed moving orthonormal triad at every non-inflection point ($\mathbf{r}' \times \mathbf{r}'' \neq \mathbf{0}$):
\begin{align*}
\text{Unit Tangent:} \qquad \mathbf{T}(t) &= \dfrac{\mathbf{r}'(t)}{\|\mathbf{r}'(t)\|} = \dfrac{d\mathbf{r}}{ds}, \\
\text{Principal Normal:} \qquad \mathbf{N}(t) &= \dfrac{\mathbf{T}'(t)}{\|\mathbf{T}'(t)\|}, \\
\text{Binormal:} \qquad \mathbf{B}(t) &= \mathbf{T}(t)\times\mathbf{N}(t).
\end{align*}
Because $\|\mathbf{T}\| = 1$, $\mathbf{T}'$ is automatically perpendicular to $\mathbf{T}$. The **curvature** $\kappa = \left\|\dfrac{d\mathbf{T}}{ds}\right\| = \dfrac{1}{\rho}$ measures how rapidly the curve bends away from its tangent line ($\rho$ is the radius of the osculating circle), while **torsion** $\tau$ measures how rapidly the osculating plane twists out of 2D planarity:
$$\kappa = \dfrac{\|\mathbf{r}' \times \mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \tau = \dfrac{(\mathbf{r}' \times \mathbf{r}'')\cdot\mathbf{r}'''}{\|\mathbf{r}' \times \mathbf{r}''\|^2}.$$
Their arc-length derivatives form the closed skew-symmetric **Frenet–Serret system**:
$$\dfrac{d\mathbf{T}}{ds} = \kappa\mathbf{N}, \qquad \dfrac{d\mathbf{N}}{ds} = -\kappa\mathbf{T} + \tau\mathbf{B}, \qquad \dfrac{d\mathbf{B}}{ds} = -\tau\mathbf{N}.$$
Differentiating $\mathbf{v} = v\mathbf{T}$ with respect to time $t$ via $\dfrac{d\mathbf{T}}{dt} = \dfrac{d\mathbf{T}}{ds}\dfrac{ds}{dt} = \kappa v \mathbf{N}$ splits acceleration cleanly into speed-change ($a_T$) and centripetal-bending ($a_N$) components:
$$\mathbf{a}(t) = \dfrac{dv}{dt}\,\mathbf{T} + \kappa v^2\,\mathbf{N}, \qquad (\text{zero binormal component!}).$$
In chemical dynamics, large reaction-path curvature $\kappa(s)$ couples translational progress along the intrinsic reaction coordinate to transverse vibrations, causing corner-cutting quantum tunneling across narrow activation barriers.`,
          },
        ],
        visualId: 'vector-triple-frenet',
        workedExamples: [
          {
            id: 'ex-7-1-1',
            number: 'Example 7.1.1',
            title: String.raw`Proving Reciprocal Lattice Biorthogonality and Volume via Triple Products`,
            promptTex: String.raw`Given non-coplanar primitive lattice vectors $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ with $V = \mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3) \neq 0$ and reciprocal basis $\mathbf{b}_1 = \dfrac{2\pi}{V}(\mathbf{a}_2\times\mathbf{a}_3)$, $\mathbf{b}_2 = \dfrac{2\pi}{V}(\mathbf{a}_3\times\mathbf{a}_1)$, $\mathbf{b}_3 = \dfrac{2\pi}{V}(\mathbf{a}_1\times\mathbf{a}_2)$, prove that:
(a) $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$;
(b) the reciprocal unit-cell volume satisfies $V^* = \mathbf{b}_1\cdot(\mathbf{b}_2\times\mathbf{b}_3) = \dfrac{(2\pi)^3}{V}$.`,
            stepsNote: String.raw`In (b), apply the BAC-CAB identity to $(\mathbf{a}_3\times\mathbf{a}_1)\times(\mathbf{a}_1\times\mathbf{a}_2)$ by treating $\mathbf{a}_3\times\mathbf{a}_1$ as the single vector $\mathbf{A}$.`,
            solutionTex: String.raw`\textbf{Part (a): Biorthogonality.}
For $i = j = 1$, $\mathbf{a}_1\cdot\mathbf{b}_1 = \dfrac{2\pi}{V}\,\mathbf{a}_1\cdot(\mathbf{a}_2\times\mathbf{a}_3) = \dfrac{2\pi V}{V} = 2\pi$ (and similarly for $i=j=2,3$ by cyclic permutation). When $i \neq j$, two arguments in the scalar triple product coincide, such as $\mathbf{a}_2\cdot\mathbf{b}_1 = \dfrac{2\pi}{V}\mathbf{a}_2\cdot(\mathbf{a}_2\times\mathbf{a}_3) = 0$. Hence $\mathbf{a}_i\cdot\mathbf{b}_j = 2\pi\delta_{ij}$.

\textbf{Part (b): Reciprocal unit-cell volume.}
Let $\mathbf{A} = \mathbf{a}_3\times\mathbf{a}_1$. By the BAC-CAB rule on $\mathbf{A}\times(\mathbf{a}_1\times\mathbf{a}_2)$:
$$\mathbf{A}\times(\mathbf{a}_1\times\mathbf{a}_2) = \mathbf{a}_1(\mathbf{A}\cdot\mathbf{a}_2) - \mathbf{a}_2(\mathbf{A}\cdot\mathbf{a}_1).$$
Since $\mathbf{A}\cdot\mathbf{a}_1 = (\mathbf{a}_3\times\mathbf{a}_1)\cdot\mathbf{a}_1 = 0$ and $\mathbf{A}\cdot\mathbf{a}_2 = \mathbf{a}_2\cdot(\mathbf{a}_3\times\mathbf{a}_1) = V$, this collapses to $V\mathbf{a}_1$. Therefore:
$$\mathbf{b}_2\times\mathbf{b}_3 = \dfrac{(2\pi)^2}{V^2}(V\mathbf{a}_1) = \dfrac{(2\pi)^2}{V}\mathbf{a}_1,$$
and dotting with $\mathbf{b}_1$ gives:
$$V^* = \mathbf{b}_1\cdot(\mathbf{b}_2\times\mathbf{b}_3) = \dfrac{(2\pi)^2}{V}(\mathbf{b}_1\cdot\mathbf{a}_1) = \dfrac{(2\pi)^3}{V}.$$`,
          },
          {
            id: 'ex-7-1-2',
            number: 'Example 7.1.2',
            title: String.raw`Frenet–Serret Frame, Curvature, and Torsion of a Circular Helix`,
            promptTex: String.raw`For the circular helix $\mathbf{r}(t) = (a\cos t,\, a\sin t,\, b t)$ ($a > 0$, $b \neq 0$, modeling an $\alpha$-helical polypeptide backbone or charged ion cyclotron path), compute the arc length $s(t)$ from $t=0$, the orthonormal frame $(\mathbf{T}, \mathbf{N}, \mathbf{B})$, the curvature $\kappa$, and the torsion $\tau$.`,
            solutionTex: String.raw`\textbf{Step 1: Velocity, speed, and tangent $\mathbf{T}$.}
$$\mathbf{r}'(t) = (-a\sin t,\, a\cos t,\, b), \qquad v = \|\mathbf{r}'(t)\| = \sqrt{a^2 + b^2}.$$
Because speed is constant, arc length is $s(t) = t\sqrt{a^2 + b^2}$, and:
$$\mathbf{T}(t) = \dfrac{1}{\sqrt{a^2 + b^2}}(-a\sin t,\, a\cos t,\, b).$$

\textbf{Step 2: Principal normal $\mathbf{N}$ and curvature $\kappa$.}
Differentiating $\mathbf{T}(t)$ gives $\mathbf{T}'(t) = \dfrac{1}{\sqrt{a^2 + b^2}}(-a\cos t,\, -a\sin t,\, 0)$ with norm $\|\mathbf{T}'\| = \dfrac{a}{\sqrt{a^2 + b^2}}$, so:
$$\mathbf{N}(t) = (-\cos t,\, -\sin t,\, 0) \qquad \text{(pointing radially inward toward the helix axis!)}$$
$$\kappa = \dfrac{\|\mathbf{T}'(t)\|}{v} = \dfrac{a}{a^2 + b^2}.$$

\textbf{Step 3: Binormal $\mathbf{B}$ and torsion $\tau$.}
$$\mathbf{B}(t) = \mathbf{T}\times\mathbf{N} = \dfrac{1}{\sqrt{a^2 + b^2}}\det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ -a\sin t & a\cos t & b \\ -\cos t & -\sin t & 0\end{bmatrix} = \dfrac{(b\sin t,\, -b\cos t,\, a)}{\sqrt{a^2 + b^2}}.$$
With $\mathbf{r}'' = (-a\cos t, -a\sin t, 0)$ and $\mathbf{r}''' = (a\sin t, -a\cos t, 0)$, $\mathbf{r}'\times\mathbf{r}'' = (ab\sin t, -ab\cos t, a^2)$ has squared norm $a^2(a^2 + b^2)$, and $(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}''' = a^2 b(\sin^2 t + \cos^2 t) = a^2 b$, yielding constant torsion:
$$\tau = \dfrac{a^2 b}{a^2(a^2 + b^2)} = \dfrac{b}{a^2 + b^2}.$$`,
          },
          {
            id: 'ex-7-1-3',
            number: 'Example 7.1.3',
            title: String.raw`Tangential and Normal Acceleration Decomposition`,
            promptTex: String.raw`A particle traces $\mathbf{r}(t) = \left(t,\, \dfrac{1}{2}t^2,\, \dfrac{1}{3}t^3\right)$ (a twisted cubic). At $t = 1$, find the velocity $\mathbf{v}$, speed $v$, tangential acceleration $a_T$, normal acceleration $a_N$, and curvature $\kappa$.`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate $\mathbf{r}(t)$ twice and evaluate at $t = 1$.}
$$\mathbf{v}(t) = \mathbf{r}'(t) = (1, t, t^2) \implies \mathbf{v}(1) = (1, 1, 1), \qquad v(1) = \sqrt{1 + 1 + 1} = \sqrt{3}.$$
$$\mathbf{a}(t) = \mathbf{r}''(t) = (0, 1, 2t) \implies \mathbf{a}(1) = (0, 1, 2).$$

\textbf{Step 2: Project $\mathbf{a}$ onto $\mathbf{T} = \mathbf{v}/v$ to isolate $a_T$ and $a_N$.}
$$a_T = \dfrac{\mathbf{v}(1)\cdot\mathbf{a}(1)}{v(1)} = \dfrac{0 + 1 + 2}{\sqrt{3}} = \sqrt{3}.$$
By orthogonality $\mathbf{a} = a_T\mathbf{T} + a_N\mathbf{N}$ with $\|\mathbf{a}(1)\|^2 = 0 + 1 + 4 = 5$:
$$a_N = \sqrt{\|\mathbf{a}(1)\|^2 - a_T^2} = \sqrt{5 - 3} = \sqrt{2}.$$
(Alternatively, $\mathbf{v}(1)\times\mathbf{a}(1) = (1, -2, 1)$ has norm $\sqrt{6}$, giving $a_N = \|\mathbf{v}\times\mathbf{a}\|/v = \sqrt{6}/\sqrt{3} = \sqrt{2}$.)

\textbf{Step 3: Extract curvature $\kappa$.}
Using $a_N = \kappa v^2$:
$$\kappa(1) = \dfrac{a_N}{v(1)^2} = \dfrac{\sqrt{2}}{3}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-1-1',
            number: '7.1.1',
            title: String.raw`Chiral Tetrahedral Volume & Coplanarity Test`,
            difficulty: 'Foundational',
            promptTex: String.raw`Four atoms sit at $\mathbf{P}_0 = (0, 0, 0)$, $\mathbf{P}_1 = (1, 1, 0)$, $\mathbf{P}_2 = (0, 1, 1)$, and $\mathbf{P}_3 = (2, 0, c)$.
(a) Compute the signed parallelepiped volume $\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3)$ and the tetrahedral volume $V_{\mathrm{tet}} = \dfrac{1}{6}|\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3)|$.
(b) Determine the value of $c$ for which all four atoms become coplanar (achiral planar configuration).`,
            hintTex: String.raw`Evaluate the $3\times 3$ determinant with rows $\mathbf{P}_1, \mathbf{P}_2, \mathbf{P}_3$ and set it equal to zero for coplanarity.`,
            solutionTex: String.raw`\textbf{Part (a):}
$$\mathbf{P}_1\cdot(\mathbf{P}_2\times\mathbf{P}_3) = \det\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \\ 2 & 0 & c \end{bmatrix} = 1(c - 0) - 1(0 - 2) + 0 = c + 2.$$
Hence $V_{\mathrm{tet}} = \dfrac{|c + 2|}{6}$.

\textbf{Part (b):} The four points are coplanar when the signed volume vanishes: $c + 2 = 0 \implies c = -2$.`,
          },
          {
            id: 'prob-7-1-2',
            number: '7.1.2',
            title: String.raw`Jacobi Identity via BAC-CAB Expansion`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the BAC-CAB identity $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$, prove the **Jacobi identity** for any three vectors $\mathbf{A}, \mathbf{B}, \mathbf{C} \in \mathbb{R}^3$:
$$\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) + \mathbf{B}\times(\mathbf{C}\times\mathbf{A}) + \mathbf{C}\times(\mathbf{A}\times\mathbf{B}) = \mathbf{0}.$$`,
            hintTex: String.raw`Expand each of the three cyclic triple products with BAC-CAB and sum all six terms.`,
            solutionTex: String.raw`Applying BAC-CAB cyclically to all three terms gives:
\begin{align*}
\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) &= \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B}), \\
\mathbf{B}\times(\mathbf{C}\times\mathbf{A}) &= \mathbf{C}(\mathbf{B}\cdot\mathbf{A}) - \mathbf{A}(\mathbf{B}\cdot\mathbf{C}), \\
\mathbf{C}\times(\mathbf{A}\times\mathbf{B}) &= \mathbf{A}(\mathbf{C}\cdot\mathbf{B}) - \mathbf{B}(\mathbf{C}\cdot\mathbf{A}).
\end{align*}
Since the dot product is symmetric ($\mathbf{A}\cdot\mathbf{B} = \mathbf{B}\cdot\mathbf{A}$), adding the three equations cancels every $\mathbf{A}, \mathbf{B}, \mathbf{C}$ pair identically, leaving $\mathbf{0}$.`,
          },
          {
            id: 'prob-7-1-3',
            number: '7.1.3',
            title: String.raw`Magnetic Cyclotron Orbit and Curvature`,
            difficulty: 'Standard',
            promptTex: String.raw`In mass spectrometry (FT-ICR), an ion of mass $m$ and charge $q > 0$ moves in a uniform magnetic field $\mathbf{B} = B_0\hat{\mathbf{k}}$ obeying $m\dfrac{d\mathbf{v}}{dt} = q(\mathbf{v}\times\mathbf{B})$. Starting from $\mathbf{v}(0) = v_0\hat{\mathbf{i}}$ at the origin:
(a) Prove that speed $\|\mathbf{v}(t)\|$ is conserved ($a_T = 0$).
(b) Equate the Lorentz force magnitude to centripetal $m\kappa v_0^2$ to deduce the cyclotron radius $\rho = 1/\kappa = \dfrac{m v_0}{q B_0}$.`,
            solutionTex: String.raw`\textbf{Part (a):} Take the dot product of the equation of motion with $\mathbf{v}$:
$$\dfrac{1}{2}m\dfrac{d}{dt}(\mathbf{v}\cdot\mathbf{v}) = m\mathbf{v}\cdot\dfrac{d\mathbf{v}}{dt} = q\,\mathbf{v}\cdot(\mathbf{v}\times\mathbf{B}) = 0,$$
because $\mathbf{v}\times\mathbf{B}$ is strictly orthogonal to $\mathbf{v}$. Hence $\|\mathbf{v}(t)\| = v_0$ is constant and $a_T = \dot{v} = 0$.

\textbf{Part (b):} Since $a_T = 0$, the full acceleration is purely normal: $\|\mathbf{a}\| = a_N = \kappa v_0^2$. Because $\mathbf{v}$ lies in the $xy$-plane perpendicular to $\mathbf{B} = B_0\hat{\mathbf{k}}$, the Lorentz acceleration magnitude is $\dfrac{q}{m}v_0 B_0$. Equating $\kappa v_0^2 = \dfrac{q v_0 B_0}{m}$ yields $\kappa = \dfrac{q B_0}{m v_0}$, so the cyclotron radius is $\rho = \dfrac{1}{\kappa} = \dfrac{m v_0}{q B_0}$.`,
          },
          {
            id: 'prob-7-1-4',
            number: '7.1.4',
            title: String.raw`Curvature Peak Along a Hyperbolic Tangent Barrier Path`,
            difficulty: 'Derivation',
            promptTex: String.raw`A simplified 2D reaction path in mass-weighted coordinates follows $y(x) = \tanh x$ ($\mathbf{r}(x) = (x, \tanh x)$). Find an explicit formula for the curvature $\kappa(x)$ and locate the values of $x$ where $\kappa(x)$ attains its maximum magnitude (strongest corner-cutting coupling).`,
            solutionTex: String.raw`For a plane graph $y = f(x)$, $\mathbf{r}' = (1, f')$ and $\mathbf{r}'' = (0, f'')$, giving $\kappa(x) = \dfrac{|f''(x)|}{\bigl[1 + (f'(x))^2\bigr]^{3/2}}$.
Here $f'(x) = \operatorname{sech}^2 x$ and $f''(x) = -2\operatorname{sech}^2 x \tanh x$, so:
$$\kappa(x) = \dfrac{2\operatorname{sech}^2 x |\tanh x|}{\bigl(1 + \operatorname{sech}^4 x\bigr)^{3/2}}.$$
Let $u = \operatorname{sech}^2 x \in (0, 1]$, so $\tanh^2 x = 1 - u$. Maximizing $\kappa^2(u) = \dfrac{4u^2(1 - u)}{(1 + u^2)^3}$ by logarithmic differentiation:
$$\dfrac{d}{du}\ln\kappa^2 = \dfrac{2}{u} - \dfrac{1}{1 - u} - \dfrac{6u}{1 + u^2} = 0 \implies (2 - 3u)(1 + u^2) - 6u^2(1 - u) = 0,$$
which simplifies to the cubic $3u^3 - 4u^2 - 3u + 2 = 0$. Since $p(0) = 2 > 0$ and $p(1) = -2 < 0$, there is a unique critical root in $(0, 1)$ at $u \approx 0.4737$, giving $\operatorname{sech}^2 x \approx 0.4737$ and $|x| = \operatorname{arccosh}(1/\sqrt{u}) \approx 0.919$. Thus curvature vanishes at the barrier saddle ($x = 0$, inflection point) and peaks symmetrically at the entry and exit bends $|x| \approx 0.919$ ($\kappa_{\max} \approx 0.507$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Scalar Triple Product & Volume',
            formulaTex: String.raw`\displaystyle \mathbf{A}\cdot(\mathbf{B}\times\mathbf{C}) = \det[\mathbf{A}\;\mathbf{B}\;\mathbf{C}] = \mathbf{B}\cdot(\mathbf{C}\times\mathbf{A})`,
            conditionNote: String.raw`Absolute value equals parallelepiped volume; zero iff coplanar`,
          },
          {
            name: 'BAC-CAB Vector Triple Product',
            formulaTex: String.raw`\displaystyle \mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})`,
            conditionNote: String.raw`Used in reciprocal lattices, angular momentum, and $\nabla\times(\nabla\times\mathbf{F})$`,
          },
          {
            name: 'Lagrange Cross-Dot Identity',
            formulaTex: String.raw`\displaystyle (\mathbf{A}\times\mathbf{B})\cdot(\mathbf{C}\times\mathbf{D}) = (\mathbf{A}\cdot\mathbf{C})(\mathbf{B}\cdot\mathbf{D}) - (\mathbf{A}\cdot\mathbf{D})(\mathbf{B}\cdot\mathbf{C})`,
            conditionNote: String.raw`Reduces to $\|\mathbf{A}\times\mathbf{B}\|^2 = \|\mathbf{A}\|^2\|\mathbf{B}\|^2 - (\mathbf{A}\cdot\mathbf{B})^2$`,
          },
          {
            name: 'Curvature, Torsion & Acceleration',
            formulaTex: String.raw`\displaystyle \kappa = \dfrac{\|\mathbf{r}'\times\mathbf{r}''\|}{\|\mathbf{r}'\|^3}, \qquad \tau = \dfrac{(\mathbf{r}'\times\mathbf{r}'')\cdot\mathbf{r}'''}{\|\mathbf{r}'\times\mathbf{r}''\|^2}, \qquad \mathbf{a} = \dot{v}\mathbf{T} + \kappa v^2\mathbf{N}`,
            conditionNote: String.raw`$\mathbf{T} = \mathbf{r}'/\|\mathbf{r}'\|$, $\mathbf{N} = \mathbf{T}'/\|\mathbf{T}'\|$, $\mathbf{B} = \mathbf{T}\times\mathbf{N}$`,
          },
          {
            name: 'Frenet–Serret Equations',
            formulaTex: String.raw`\displaystyle \dfrac{d\mathbf{T}}{ds} = \kappa\mathbf{N}, \qquad \dfrac{d\mathbf{N}}{ds} = -\kappa\mathbf{T} + \tau\mathbf{B}, \qquad \dfrac{d\mathbf{B}}{ds} = -\tau\mathbf{N}`,
            conditionNote: String.raw`Skew-symmetric evolution of the orthonormal frame along arc length $s$`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming the cross product is associative and writing $(\mathbf{A}\times\mathbf{B})\times\mathbf{C} = \mathbf{A}\times(\mathbf{B}\times\mathbf{C})$ instead of applying BAC-CAB carefully.`,
          String.raw`Evaluating curvature as $\kappa = \|\mathbf{T}'(t)\|$ without dividing by speed $\|\mathbf{r}'(t)\|$ when the curve is not parameterized by arc length $s$.`,
          String.raw`Forgetting that the binormal component $\mathbf{a}\cdot\mathbf{B}$ of acceleration is always zero: acceleration lies strictly inside the osculating plane spanned by $\mathbf{T}$ and $\mathbf{N}$.`,
        ],
      },
      {
        id: '7-2',
        chapterNumber: 7,
        sectionCode: '7.2',
        title: 'Gradient, Divergence, Curl, and Differential Del Identities',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['5-1', '7-1'],
        chemistryConnections: [
          {
            pageId: 'morse-oscillator',
            label: 'Morse Potential & Anharmonic Vibrations',
            context: 'Restoring forces F = -grad V and steepest-descent optimization on potential energy surfaces.',
          },
          {
            pageId: 'gas-laws',
            label: 'Gas Laws & Transport Phenomena',
            context: "Fick's First Law J = -D grad c and the local mass continuity equation dc/dt + div J = 0.",
          },
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Kinetic energy Laplacian operator -(hbar^2 / 2m) laplacian psi and quantum probability flux.',
          },
        ],
        learningObjectives: [
          String.raw`Compute directional derivatives $D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}$, normals to level surfaces, and tangent planes using the gradient vector $\nabla\phi$.`,
          String.raw`Evaluate divergence $\nabla\cdot\mathbf{F}$ and curl $\nabla\times\mathbf{F}$ in Cartesian coordinates and interpret them physically as flux-source density and local vorticity.`,
          String.raw`Derive transport equations such as $\dfrac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0$ and Fick's diffusion law $\dfrac{\partial c}{\partial t} = D\nabla^2 c$.`,
          String.raw`Prove and apply second-order del identities, including $\nabla\times(\nabla\phi) = \mathbf{0}$, $\nabla\cdot(\nabla\times\mathbf{F}) = 0$, and $\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}$.`,
        ],
        overviewTex: String.raw`Physical laws in chemistry and physics act on **fields**: scalar fields such as electrostatic potential $\phi(\mathbf{r})$, concentration $c(\mathbf{r}, t)$, and electron density $\rho(\mathbf{r})$, paired with vector fields such as force $\mathbf{F}(\mathbf{r}) = -\nabla V$, diffusion flux $\mathbf{J}(\mathbf{r})$, and electromagnetic fields $(\mathbf{E}, \mathbf{B})$.

Three fundamental first-order differential operations built from the vector operator $\nabla = \hat{\mathbf{i}}\dfrac{\partial}{\partial x} + \hat{\mathbf{j}}\dfrac{\partial}{\partial y} + \hat{\mathbf{k}}\dfrac{\partial}{\partial z}$ govern all local field behavior: the **gradient** $\nabla\phi$ (pointing steeply uphill and normal to equipotentials), the **divergence** $\nabla\cdot\mathbf{F}$ (measuring net outflow from a point source), and the **curl** $\nabla\times\mathbf{F}$ (measuring microscopic swirl or vorticity). Combining them yields the **Laplacian** $\nabla^2\phi$ and the exact differential identities behind Maxwell's equations, fluid conservation, and the Schrödinger equation.`,
        lectureBlocks: [
          {
            id: '7-2-grad-directional',
            heading: 'Scalar Fields, Directional Derivatives, and Geometry of the Gradient',
            bodyTex: String.raw`Let $\phi(x, y, z)$ be a differentiable scalar field. Its **gradient** is the vector field $\nabla\phi = \left(\dfrac{\partial\phi}{\partial x},\, \dfrac{\partial\phi}{\partial y},\, \dfrac{\partial\phi}{\partial z}\right)$. Moving along a unit direction $\hat{\mathbf{u}}$ ($\|\hat{\mathbf{u}}\| = 1$) gives the **directional derivative**:
$$D_{\hat{\mathbf{u}}}\phi(\mathbf{r}) = \left.\dfrac{d}{ds}\phi(\mathbf{r} + s\hat{\mathbf{u}})\right|_{s=0} = \nabla\phi(\mathbf{r})\cdot\hat{\mathbf{u}} = \|\nabla\phi(\mathbf{r})\|\cos\theta.$$
Three decisive geometric properties follow immediately:
\begin{enumerate}
  \item \textbf{Steepest Ascent:} $D_{\hat{\mathbf{u}}}\phi$ is maximized when $\theta = 0$ ($\hat{\mathbf{u}} = \nabla\phi/\|\nabla\phi\|$), with maximum rate $\|\nabla\phi\|$, and minimized (steepest descent, $-\nabla V$) along $-\nabla\phi$.
  \item \textbf{Orthogonality to Level Surfaces:} Along any curve $\mathbf{r}(t)$ confined to an equipotential surface $\phi(\mathbf{r}(t)) = c$, differentiating gives $\nabla\phi\cdot\mathbf{r}'(t) = 0$. Hence $\nabla\phi(\mathbf{r}_0)$ is **strictly normal** to the level surface through $\mathbf{r}_0$.
  \item \textbf{Tangent Plane Equation:} Whenever $\nabla\phi(\mathbf{r}_0) \neq \mathbf{0}$, the tangent plane to $\phi(\mathbf{r}) = c$ at $\mathbf{r}_0$ is $\nabla\phi(\mathbf{r}_0)\cdot(\mathbf{r} - \mathbf{r}_0) = 0$.
\end{enumerate}`,
          },
          {
            id: '7-2-div-curl-transport',
            heading: 'Divergence, Curl, and Chemical Transport Conservation',
            bodyTex: String.raw`For a differentiable vector field $\mathbf{F} = (F_x, F_y, F_z)$, the **divergence** (a scalar) and **curl** (a vector) are defined by acting $\nabla$ as a differential vector:
$$\nabla\cdot\mathbf{F} = \dfrac{\partial F_x}{\partial x} + \dfrac{\partial F_y}{\partial y} + \dfrac{\partial F_z}{\partial z}, \qquad \nabla\times\mathbf{F} = \det\begin{bmatrix} \hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ F_x & F_y & F_z \end{bmatrix}.$$
Physically, $\nabla\cdot\mathbf{F}$ measures the net outward flux density per unit volume: $\nabla\cdot\mathbf{F} > 0$ marks a local **source** (positive electric charge in $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$), $\nabla\cdot\mathbf{F} < 0$ marks a **sink**, and $\nabla\cdot\mathbf{F} = 0$ defines a **solenoidal (incompressible)** field (such as $\nabla\cdot\mathbf{B} = 0$). Conservation of chemical species with molar concentration $c(\mathbf{r}, t)$ and molar flux $\mathbf{J}(\mathbf{r}, t)$ obeys the **continuity equation**, which pairs with **Fick's First Law** ($\mathbf{J} = -D\nabla c$) to produce **Fick's Second Law of Diffusion**:
$$\dfrac{\partial c}{\partial t} + \nabla\cdot\mathbf{J} = 0 \qquad \xRightarrow{\mathbf{J} = -D\nabla c} \qquad \dfrac{\partial c}{\partial t} = \nabla\cdot(D\nabla c) = D\nabla^2 c \quad (\text{constant } D).$$
Meanwhile, $\nabla\times\mathbf{F}$ measures local microscopic rotation: for rigid-body rotation $\mathbf{v} = \boldsymbol{\omega}\times\mathbf{r}$, direct evaluation gives $\nabla\times\mathbf{v} = 2\boldsymbol{\omega}$. Fields with $\nabla\times\mathbf{F} = \mathbf{0}$ are called **irrotational**.`,
          },
          {
            id: '7-2-laplacian-identities',
            heading: 'Product Rules, the Laplacian, and Fundamental Del Identities',
            bodyTex: String.raw`Because $\nabla$ is simultaneously a vector and a first-order derivative, it obeys **both** vector algebra and the product rule. Differentiating one factor at a time yields:
\begin{align*}
\nabla(\phi\psi) &= \psi\nabla\phi + \phi\nabla\psi, \\
\nabla\cdot(\phi\mathbf{F}) &= (\nabla\phi)\cdot\mathbf{F} + \phi(\nabla\cdot\mathbf{F}), \\
\nabla\times(\phi\mathbf{F}) &= (\nabla\phi)\times\mathbf{F} + \phi(\nabla\times\mathbf{F}), \\
\nabla\cdot(\mathbf{F}\times\mathbf{G}) &= \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G}).
\end{align*}
Two universal second-order **zero identities** hold for every $C^2$ field by Clairaut's equality of mixed partial derivatives ($\partial_x \partial_y = \partial_y \partial_x$):
$$\nabla\times(\nabla\phi) \equiv \mathbf{0} \quad (\text{curl of a gradient is zero}), \qquad \nabla\cdot(\nabla\times\mathbf{F}) \equiv 0 \quad (\text{div of a curl is zero}).$$
The scalar **Laplacian** $\nabla^2\phi = \nabla\cdot(\nabla\phi) = \dfrac{\partial^2\phi}{\partial x^2} + \dfrac{\partial^2\phi}{\partial y^2} + \dfrac{\partial^2\phi}{\partial z^2}$ governs electrostatic Poisson equations, diffusion, and quantum kinetic energy $-\dfrac{\hbar^2}{2m}\nabla^2\psi$. Applying the BAC-CAB identity carefully to $\nabla\times(\nabla\times\mathbf{F})$ yields the **curl-of-curl identity**:
$$\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F},$$
where in Cartesian coordinates $\nabla^2\mathbf{F} = (\nabla^2 F_x)\hat{\mathbf{i}} + (\nabla^2 F_y)\hat{\mathbf{j}} + (\nabla^2 F_z)\hat{\mathbf{k}}$.`,
          },
        ],
        visualId: 'grad-div-curl-fields',
        workedExamples: [
          {
            id: 'ex-7-2-1',
            number: 'Example 7.2.1',
            title: String.raw`Directional Derivative, Maximum Ascent, and Tangent Plane`,
            promptTex: String.raw`Consider the scalar potential field $\phi(x, y, z) = x^2 y - y z^3$ at the point $P_0 = (1, 2, -1)$.
(a) Find the directional derivative $D_{\hat{\mathbf{u}}}\phi$ at $P_0$ in the direction of $\mathbf{v} = (2, -1, 2)$.
(b) What is the maximum rate of increase of $\phi$ at $P_0$, and in what unit direction does it occur?
(c) Write the equation of the tangent plane to the level surface $\phi(x, y, z) = 4$ at $P_0$.`,
            stepsNote: String.raw`Always normalize $\mathbf{v}$ to a unit vector $\hat{\mathbf{u}} = \mathbf{v}/\|\mathbf{v}\|$ before taking the dot product $\nabla\phi\cdot\hat{\mathbf{u}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\nabla\phi(P_0)$.}
$$\nabla\phi(x, y, z) = (2xy,\, x^2 - z^3,\, -3yz^2) \implies \nabla\phi(1, 2, -1) = (4,\, 1 - (-1),\, -6) = (4, 2, -6).$$
Note $\phi(1, 2, -1) = 1(2) - 2(-1) = 4$, confirming $P_0$ lies on the level surface.

\textbf{Part (a): Directional derivative along $\mathbf{v}$.}
Normalize $\mathbf{v} = (2, -1, 2)$: $\|\mathbf{v}\| = \sqrt{4 + 1 + 4} = 3$, so $\hat{\mathbf{u}} = \left(\dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3}\right)$.
$$D_{\hat{\mathbf{u}}}\phi(P_0) = (4, 2, -6)\cdot\left(\dfrac{2}{3}, -\dfrac{1}{3}, \dfrac{2}{3}\right) = \dfrac{8 - 2 - 12}{3} = -2.$$

\textbf{Part (b): Maximum ascent.}
The maximum rate of increase equals $\|\nabla\phi(P_0)\| = \sqrt{16 + 4 + 36} = \sqrt{56} = 2\sqrt{14}$, occurring in the unit direction $\dfrac{\nabla\phi}{\|\nabla\phi\|} = \dfrac{1}{\sqrt{14}}(2, 1, -3)$.

\textbf{Part (c): Tangent plane.}
Using $\nabla\phi(P_0)\cdot(\mathbf{r} - \mathbf{r}_0) = 0$:
$$4(x - 1) + 2(y - 2) - 6(z + 1) = 0 \implies 2x + y - 3z = 7.$$`,
          },
          {
            id: 'ex-7-2-2',
            number: 'Example 7.2.2',
            title: String.raw`Radial Power-Law Fields $\mathbf{r}/r^n$: Divergence, Curl, and Electrostatics`,
            promptTex: String.raw`Let $\mathbf{r} = (x, y, z)$ with $r = \|\mathbf{r}\| = \sqrt{x^2 + y^2 + z^2} > 0$. Compute $\nabla r$, $\nabla\cdot(r^{-n}\mathbf{r})$, and $\nabla\times(r^{-n}\mathbf{r})$ for any real exponent $n$. Interpret the special exponent $n = 3$ (Coulomb inverse-square electric field).`,
            solutionTex: String.raw`\textbf{Step 1: Compute $\nabla r$.}
$$\dfrac{\partial r}{\partial x} = \dfrac{x}{r} \implies \nabla r = \dfrac{\mathbf{r}}{r} = \hat{\mathbf{r}}, \qquad \nabla(r^{-n}) = -n r^{-n-1}\nabla r = -n r^{-n-2}\mathbf{r}.$$

\textbf{Step 2: Divergence via the product rule $\nabla\cdot(\phi\mathbf{r}) = (\nabla\phi)\cdot\mathbf{r} + \phi(\nabla\cdot\mathbf{r})$.}
Since $\nabla\cdot\mathbf{r} = 1 + 1 + 1 = 3$ and $\mathbf{r}\cdot\mathbf{r} = r^2$:
$$\nabla\cdot(r^{-n}\mathbf{r}) = \bigl(-n r^{-n-2}\mathbf{r}\bigr)\cdot\mathbf{r} + 3r^{-n} = (3 - n)r^{-n}.$$
For the **Coulomb field** ($n = 3$, $\mathbf{E} \propto \mathbf{r}/r^3 = \hat{\mathbf{r}}/r^2$), we get $\nabla\cdot(\mathbf{r}/r^3) = (3 - 3)r^{-3} = 0$ everywhere away from the point charge at $r = 0$!

\textbf{Step 3: Curl via $\nabla\times(\phi\mathbf{r}) = (\nabla\phi)\times\mathbf{r} + \phi(\nabla\times\mathbf{r})$.}
Because $\nabla\phi = -n r^{-n-2}\mathbf{r}$ is parallel to $\mathbf{r}$ ($\mathbf{r}\times\mathbf{r} = \mathbf{0}$) and $\nabla\times\mathbf{r} = \mathbf{0}$:
$$\nabla\times(r^{-n}\mathbf{r}) = \mathbf{0} \qquad \text{for every } n \in \mathbb{R} \quad (r > 0).$$`,
          },
          {
            id: 'ex-7-2-3',
            number: 'Example 7.2.3',
            title: String.raw`Deriving the Electromagnetic Wave Equation via Curl of Curl`,
            promptTex: String.raw`In charge-free, current-free vacuum ($\rho = 0$, $\mathbf{J} = \mathbf{0}$), Maxwell's equations give $\nabla\cdot\mathbf{E} = 0$, $\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$, and $\nabla\times\mathbf{B} = \mu_0\varepsilon_0\dfrac{\partial\mathbf{E}}{\partial t}$. Use the curl-of-curl identity $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E}$ to prove that light satisfies the 3D wave equation $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$.`,
            solutionTex: String.raw`Take the curl of Faraday's law $\nabla\times\mathbf{E} = -\dfrac{\partial\mathbf{B}}{\partial t}$ and commute spatial curl with $\dfrac{\partial}{\partial t}$:
$$\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{\partial}{\partial t}(\nabla\times\mathbf{B}) = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}.$$
Meanwhile, by the vector Laplacian identity and $\nabla\cdot\mathbf{E} = 0$:
$$\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} = -\nabla^2\mathbf{E}.$$
Equating both expressions gives $-\nabla^2\mathbf{E} = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$, hence:
$$\nabla^2\mathbf{E} = \dfrac{1}{c^2}\dfrac{\partial^2\mathbf{E}}{\partial t^2} \qquad \left(c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}}\right).$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-2-1',
            number: '7.2.1',
            title: String.raw`Computing Divergence, Curl, and Laplacian Explicitly`,
            difficulty: 'Foundational',
            promptTex: String.raw`For the vector field $\mathbf{F}(x, y, z) = (x^2 z,\, -2 y^3 z^2,\, x y^2 z)$ and scalar field $\psi(x, y, z) = e^{-x}\cos y + z^2$, compute $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and $\nabla^2\psi$ at $(0, 0, 1)$.`,
            hintTex: String.raw`Evaluate partial derivatives symbolically first, then substitute $(0, 0, 1)$ at the end.`,
            solutionTex: String.raw`\textbf{Divergence:} $\nabla\cdot\mathbf{F} = 2xz - 6y^2 z^2 + xy^2 \implies (\nabla\cdot\mathbf{F})(0, 0, 1) = 0$.

\textbf{Curl:}
$$\nabla\times\mathbf{F} = \Bigl(2xyz - (-4y^3 z),\; x^2 - y^2 z,\; 0 - 0\Bigr) = (2xyz + 4y^3 z,\; x^2 - y^2 z,\; 0),$$
which also evaluates to $(0, 0, 0)$ at $(0, 0, 1)$.

\textbf{Laplacian:} $\psi_{xx} = e^{-x}\cos y$, $\psi_{yy} = -e^{-x}\cos y$, $\psi_{zz} = 2$, so $\nabla^2\psi = 2$ identically everywhere (including $(0, 0, 1)$).`,
          },
          {
            id: 'prob-7-2-2',
            number: '7.2.2',
            title: String.raw`Proving the Divergence of a Cross Product Identity`,
            difficulty: 'Standard',
            promptTex: String.raw`Prove that for any differentiable vector fields $\mathbf{F}, \mathbf{G}$,
$$\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$$
by expanding the $x$-component derivative and grouping terms cleanly.`,
            solutionTex: String.raw`Write $(\mathbf{F}\times\mathbf{G})_x = F_y G_z - F_z G_y$ and apply the product rule:
$$\partial_x(F_y G_z - F_z G_y) = (\partial_x F_y)G_z - (\partial_x F_z)G_y + F_y(\partial_x G_z) - F_z(\partial_x G_y).$$
Writing the cyclic $y$- and $z$-components similarly and summing $\partial_x(\cdot)_x + \partial_y(\cdot)_y + \partial_z(\cdot)_z$:
- Collecting coefficients of $G_x, G_y, G_z$ yields $G_x(\partial_y F_z - \partial_z F_y) + G_y(\partial_z F_x - \partial_x F_z) + G_z(\partial_x F_y - \partial_y F_x) = \mathbf{G}\cdot(\nabla\times\mathbf{F})$.
- Collecting coefficients of $F_x, F_y, F_z$ yields $-\mathbf{F}\cdot(\nabla\times\mathbf{G})$.
Adding them yields $\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$.`,
          },
          {
            id: 'prob-7-2-3',
            number: '7.2.3',
            title: String.raw`Angle Between Two Intersecting Equipotential Surfaces`,
            difficulty: 'Standard',
            promptTex: String.raw`Find the cosine of the acute angle of intersection between the sphere $x^2 + y^2 + z^2 = 14$ and the paraboloid $z = x^2 + y^2 - 2$ at the point $(1, 2, 3)$.`,
            hintTex: String.raw`The angle between two surfaces equals the angle between their normal vectors $\nabla F_1$ and $\nabla F_2$ at the intersection point.`,
            solutionTex: String.raw`Define $F_1 = x^2 + y^2 + z^2$ and $F_2 = x^2 + y^2 - z$:
$$\nabla F_1(1, 2, 3) = (2x, 2y, 2z)\big|_{(1,2,3)} = (2, 4, 6), \qquad \nabla F_2(1, 2, 3) = (2x, 2y, -1)\big|_{(1,2,3)} = (2, 4, -1).$$
Compute dot product and norms:
$$\nabla F_1 \cdot \nabla F_2 = 4 + 16 - 6 = 14, \qquad \|\nabla F_1\| = \sqrt{4 + 16 + 36} = \sqrt{56}, \qquad \|\nabla F_2\| = \sqrt{4 + 16 + 1} = \sqrt{21}.$$
Hence $\cos\theta = \dfrac{14}{\sqrt{56 \cdot 21}} = \dfrac{14}{\sqrt{7^2 \cdot 8 \cdot 3}} = \dfrac{14}{7\sqrt{24}} = \dfrac{1}{\sqrt{6}}$.`,
          },
          {
            id: 'prob-7-2-4',
            number: '7.2.4',
            title: String.raw`Harmonic Radial Potentials ($\nabla^2 r^{-1} = 0$) and Debye–Hückel Screening`,
            difficulty: 'Derivation',
            promptTex: String.raw`For a spherically symmetric function $f(r)$ ($r > 0$), prove by Cartesian differentiation that $\nabla^2 f(r) = f''(r) + \dfrac{2}{r}f'(r)$. Use this to verify that the Coulomb potential $\phi(r) = \dfrac{q}{4\pi\varepsilon_0 r}$ is harmonic ($\nabla^2\phi = 0$ for $r > 0$), whereas the Debye–Hückel ionic-atmosphere potential $\phi_{\mathrm{DH}}(r) = \dfrac{q}{4\pi\varepsilon_0 r}e^{-\kappa_D r}$ satisfies the screened Poisson equation $\nabla^2\phi_{\mathrm{DH}} = \kappa_D^2\phi_{\mathrm{DH}}$.`,
            solutionTex: String.raw`Using $\nabla f(r) = f'(r)\dfrac{\mathbf{r}}{r}$ and Example 7.2.2 ($\nabla\cdot(g(r)\mathbf{r}) = r g'(r) + 3 g(r)$ with $g(r) = f'(r)/r$):
$$\nabla^2 f(r) = \nabla\cdot\left(\dfrac{f'(r)}{r}\mathbf{r}\right) = r\dfrac{r f''(r) - f'(r)}{r^2} + 3\dfrac{f'(r)}{r} = f''(r) + \dfrac{2}{r}f'(r) = \dfrac{1}{r}\dfrac{d^2}{dr^2}\bigl(r f(r)\bigr).$$
Equivalently, using $\dfrac{d^2}{dr^2}(rf) = r f'' + 2f'$, we have the radial Laplacian shortcut $\nabla^2 f(r) = \dfrac{1}{r}(rf)''$:
- For Coulomb $f(r) = C/r$, $rf(r) = C$ is constant, so $(rf)'' = 0 \implies \nabla^2(1/r) = 0$ for $r > 0$.
- For Debye–Hückel $f(r) = C\dfrac{e^{-\kappa_D r}}{r}$, $rf(r) = C e^{-\kappa_D r}$, so $(rf)'' = \kappa_D^2 C e^{-\kappa_D r}$, giving $\nabla^2\phi_{\mathrm{DH}} = \dfrac{\kappa_D^2 C e^{-\kappa_D r}}{r} = \kappa_D^2\phi_{\mathrm{DH}}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Gradient & Directional Derivative',
            formulaTex: String.raw`\displaystyle D_{\hat{\mathbf{u}}}\phi = \nabla\phi\cdot\hat{\mathbf{u}}, \qquad \nabla\phi \perp \{\phi = c\}`,
            conditionNote: String.raw`$\hat{\mathbf{u}}$ must be a unit vector ($\|\hat{\mathbf{u}}\| = 1$); max rate is $\|\nabla\phi\|$`,
          },
          {
            name: 'Divergence & Continuity Equation',
            formulaTex: String.raw`\displaystyle \nabla\cdot\mathbf{F} = \partial_x F_x + \partial_y F_y + \partial_z F_z, \qquad \dfrac{\partial c}{\partial t} + \nabla\cdot\mathbf{J} = 0`,
            conditionNote: String.raw`Pairs with Fick's First Law $\mathbf{J} = -D\nabla c$ to give $\partial_t c = D\nabla^2 c$`,
          },
          {
            name: 'Curl Determinant',
            formulaTex: String.raw`\displaystyle \nabla\times\mathbf{F} = \det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ F_x & F_y & F_z\end{bmatrix}`,
            conditionNote: String.raw`Vanishes everywhere for irrotational fields; equals $2\boldsymbol{\omega}$ for rigid rotation`,
          },
          {
            name: 'Second-Order Del Identities',
            formulaTex: String.raw`\displaystyle \nabla\times(\nabla\phi) = \mathbf{0}, \qquad \nabla\cdot(\nabla\times\mathbf{F}) = 0, \qquad \nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}`,
            conditionNote: String.raw`Requires $C^2$ continuous mixed partial derivatives`,
          },
          {
            name: 'Product Rule for Div of Cross Product',
            formulaTex: String.raw`\displaystyle \nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})`,
            conditionNote: String.raw`Crucial for Poynting electromagnetic energy flux $\mathbf{E}\times\mathbf{B}$`,
          },
        ],
        commonMistakes: [
          String.raw`Computing the directional derivative by dotting $\nabla\phi\cdot\mathbf{v}$ without dividing $\mathbf{v}$ by $\|\mathbf{v}\|$.`,
          String.raw`Evaluating the derivative $\nabla\cdot(\phi\mathbf{F})$ as $\phi(\nabla\cdot\mathbf{F})$ and forgetting the product-rule term $(\nabla\phi)\cdot\mathbf{F}$.`,
          String.raw`Treating $\nabla\cdot\mathbf{F}$ as a vector or $\nabla\times\mathbf{F}$ as a scalar (divergence is scalar; gradient and curl are vectors).`,
          String.raw`Forgetting the minus sign in $\nabla\cdot(\mathbf{F}\times\mathbf{G}) = \mathbf{G}\cdot(\nabla\times\mathbf{F}) - \mathbf{F}\cdot(\nabla\times\mathbf{G})$.`,
        ],
      },
      {
        id: '7-3',
        chapterNumber: 7,
        sectionCode: '7.3',
        title: 'Line Integrals, Conservative Fields, and Scalar & Vector Potentials',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['7-2', '4-2', '5-1'],
        chemistryConnections: [
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamics & Phase Diagrams',
            context: 'Exact state differentials dU, dH, dG (closed-cycle integral zero) versus path-dependent heat and work.',
          },
          {
            pageId: 'galvanic-cell',
            label: 'Galvanic Cells & Electrochemistry',
            context: 'Electrostatic potential work Delta V = -integral E . dr along ionic transport paths.',
          },
        ],
        learningObjectives: [
          String.raw`Parameterize smooth and piecewise curves to evaluate scalar line integrals $\int_C f\,ds$ and vector work integrals $\int_C \mathbf{F}\cdot d\mathbf{r}$.`,
          String.raw`Apply the Fundamental Theorem for Line Integrals $\int_A^B \nabla\phi\cdot d\mathbf{r} = \phi(B) - \phi(A)$ to evaluate conservative work in one step.`,
          String.raw`Test vector fields on simply connected domains via $\nabla\times\mathbf{F} = \mathbf{0}$, recognize punctured-domain exceptions, and construct scalar potentials $\phi(x,y,z)$.`,
          String.raw`Construct vector potentials $\mathbf{A}$ satisfying $\mathbf{B} = \nabla\times\mathbf{A}$ for divergence-free fields ($\nabla\cdot\mathbf{B} = 0$) and understand gauge invariance $\mathbf{A} \to \mathbf{A} + \nabla\chi$.`,
        ],
        overviewTex: String.raw`In thermodynamics and mechanics, some integrals depend intimately on the **path** taken (such as friction or reversible $P\,dV$ work around a Carnot cycle), while others depend **exclusively on the initial and final endpoints** (such as changes in internal energy $\Delta U$, Gibbs free energy $\Delta G$, or electrostatic potential energy $\Delta V$).

Section 7.3 formalizes both **scalar** and **vector line integrals** $\int_C \mathbf{F}\cdot d\mathbf{r}$, establishes the exact equivalence between path independence, vanishing closed-loop circulation, conservative potential gradients $\mathbf{F} = -\nabla U$, and the curl condition $\nabla\times\mathbf{F} = \mathbf{0}$ on simply connected domains, and explores both topological holes (the punctured vortex trap) and **vector potentials** $\mathbf{B} = \nabla\times\mathbf{A}$ used in NMR magnetic shielding.`,
        lectureBlocks: [
          {
            id: '7-3-line-integrals',
            heading: 'Scalar Arc-Length Integrals and Vector Work / Circulation Integrals',
            bodyTex: String.raw`Given a piecewise smooth curve $C$ parameterized by $\mathbf{r}(t) = \bigl(x(t), y(t), z(t)\bigr)$ for $a \le t \le b$, we define two distinct line integrals:
\begin{enumerate}
  \item \textbf{Scalar Line Integral (orientation-independent):} Accumulates a scalar density $f$ (such as mass per unit length) against differential arc length $ds = \|\mathbf{r}'(t)\|\,dt$:
  $$\int_C f(x, y, z)\,ds = \int_a^b f\bigl(\mathbf{r}(t)\bigr)\,\|\mathbf{r}'(t)\|\,dt.$$
  \item \textbf{Vector Work / Circulation Integral (orientation-dependent):} Projects a vector field $\mathbf{F} = (P, Q, R)$ onto the tangent displacement $d\mathbf{r} = \mathbf{T}\,ds = \mathbf{r}'(t)\,dt$:
  $$\int_C \mathbf{F}\cdot d\mathbf{r} = \int_C (P\,dx + Q\,dy + R\,dz) = \int_a^b \mathbf{F}\bigl(\mathbf{r}(t)\bigr)\cdot\mathbf{r}'(t)\,dt.$$
\end{enumerate}
Reversing the direction of traversal along $C$ leaves $\int_C f\,ds$ unchanged, but flips the sign of vector work: $\int_{-C} \mathbf{F}\cdot d\mathbf{r} = -\int_C \mathbf{F}\cdot d\mathbf{r}$. A line integral over a closed loop ($A = B$) is denoted $\oint_C \mathbf{F}\cdot d\mathbf{r}$ and called the **circulation** of $\mathbf{F}$ around $C$.`,
          },
          {
            id: '7-3-conservative-topology',
            heading: 'Conservative Fields, Potential Reconstruction, and Topological Holes',
            bodyTex: String.raw`By the multivariable chain rule, $\dfrac{d}{dt}\phi(\mathbf{r}(t)) = \nabla\phi(\mathbf{r}(t))\cdot\mathbf{r}'(t)$. Integrating from $t = a$ to $t = b$ immediately gives the **Fundamental Theorem for Line Integrals**:
$$\int_C \nabla\phi\cdot d\mathbf{r} = \phi\bigl(\mathbf{r}(b)\bigr) - \phi\bigl(\mathbf{r}(a)\bigr).$$

\begin{theorem}[Characterization of Conservative Fields]
Let $\mathbf{F}$ be a $C^1$ vector field on an open, connected domain $\Omega \subseteq \mathbb{R}^3$. The first three conditions are always equivalent:
\begin{enumerate}
  \item $\mathbf{F} = \nabla\phi$ (or $-\nabla U$) for a scalar potential $\phi$ on $\Omega$;
  \item $\int_C \mathbf{F}\cdot d\mathbf{r}$ is independent of path between any two points in $\Omega$;
  \item $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0$ for every closed loop $C \subset \Omega$.
\end{enumerate}
Moreover, if $\Omega$ is **simply connected** (every closed loop can shrink continuously to a point inside $\Omega$ without snagging a hole), these three conditions are equivalent to the local **curl test**:
$$\nabla\times\mathbf{F} = \mathbf{0} \quad \text{everywhere in } \Omega.$$
\end{theorem}

**Crucial Topology Warning:** On the punctured plane $\Omega = \mathbb{R}^2 \setminus \{(0, 0)\}$ (not simply connected), the vortex field $\mathbf{F} = \dfrac{-y\hat{\mathbf{i}} + x\hat{\mathbf{j}}}{x^2 + y^2}$ satisfies $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere in $\Omega$, yet $\oint_{x^2+y^2=1} \mathbf{F}\cdot d\mathbf{r} = 2\pi \neq 0$ because the loop winds around the excluded singularity at the origin! Always verify domain connectivity alongside $\nabla\times\mathbf{F} = \mathbf{0}$.`,
          },
          {
            id: '7-3-potentials-gauge',
            heading: 'Reconstructing Scalar Potentials & Magnetic Vector Potentials',
            bodyTex: String.raw`Once $\nabla\times\mathbf{F} = \mathbf{0}$ holds on a simply connected region (matching the exact differential criterion $\partial_y P = \partial_x Q$, etc., from Section 5.1), we reconstruct $\phi(x, y, z)$ by integrating sequentially:
$$\phi(x, y, z) = \int P(x, y, z)\,dx + g(y, z),$$
then differentiating $\partial_y \phi = Q$ to pin down $g(y, z)$ up to $h(z)$, and finally differentiating $\partial_z \phi = R$ to determine $h(z)$ up to an additive constant $C$.

Conversely, when a vector field is **solenoidal** ($\nabla\cdot\mathbf{B} = 0$) on a star-shaped domain, it can be written as the curl of a **vector potential** $\mathbf{B} = \nabla\times\mathbf{A}$. Because $\nabla\times(\nabla\chi) \equiv \mathbf{0}$, $\mathbf{A}$ is never unique: replacing $\mathbf{A}' = \mathbf{A} + \nabla\chi$ for any smooth scalar gauge function $\chi$ leaves the physical magnetic field $\mathbf{B}$ strictly unchanged (**gauge invariance**, exploited in quantum chemistry via Gauge-Including Atomic Orbitals for NMR chemical shift calculations).`,
          },
        ],
        visualId: 'line-integrals-potentials',
        workedExamples: [
          {
            id: 'ex-7-3-1',
            number: 'Example 7.3.1',
            title: String.raw`Path Dependence vs. Conservative Potential Reconstruction`,
            promptTex: String.raw`(a) Evaluate $\displaystyle \int_C \bigl(y^2\,dx + 2xy\,dy + 3z^2\,dz\bigr)$ from $A = (1, 0, 0)$ to $B = (2, 1, 2)$ by first testing whether $\mathbf{F} = (y^2, 2xy, 3z^2)$ is conservative and finding $\phi(x, y, z)$.
(b) Contrast this with $\displaystyle \int_C (-y\,dx + x\,dy)$ from $(1, 0)$ to $(0, 1)$ along the straight segment versus the quarter unit circle.`,
            stepsNote: String.raw`Always run $\nabla\times\mathbf{F}$ before parameterizing complicated paths; if $\nabla\times\mathbf{F} = \mathbf{0}$ on $\mathbb{R}^3$, finding $\phi$ saves pages of algebra.`,
            solutionTex: String.raw`\textbf{Part (a): Conservative test and potential recovery.}
Check $\nabla\times\mathbf{F}$:
$$\nabla\times\mathbf{F} = (0 - 0,\; 0 - 0,\; 2y - 2y) = \mathbf{0} \quad \text{on all of } \mathbb{R}^3.$$
Since $\mathbb{R}^3$ is simply connected, $\mathbf{F} = \nabla\phi$. Integrate $\phi_x = y^2$:
$$\phi(x, y, z) = x y^2 + g(y, z).$$
Differentiate in $y$: $\phi_y = 2xy + g_y = 2xy \implies g_y = 0 \implies g = h(z)$. Differentiate in $z$: $\phi_z = h'(z) = 3z^2 \implies h(z) = z^3$. Thus $\phi(x, y, z) = x y^2 + z^3$, and:
$$\int_A^B \mathbf{F}\cdot d\mathbf{r} = \phi(2, 1, 2) - \phi(1, 0, 0) = (2\cdot 1^2 + 2^3) - 0 = 10.$$

\textbf{Part (b): Path-dependent field.}
Here $(\nabla\times\mathbf{F})_z = 1 - (-1) = 2 \neq 0$, so the integral depends on path:
- Straight line $(1-t, t)$, $0 \le t \le 1$: $-t(-dt) + (1-t)dt = dt \implies \int_0^1 1\,dt = 1$.
- Quarter circle $(\cos t, \sin t)$, $0 \le t \le \pi/2$: $(-\sin t)(-\sin t)dt + (\cos t)(\cos t)dt = dt \implies \int_0^{\pi/2} 1\,dt = \dfrac{\pi}{2} \neq 1$.`,
          },
          {
            id: 'ex-7-3-2',
            number: 'Example 7.3.2',
            title: String.raw`The Punctured Vortex Trap ($\nabla\times\mathbf{F} = \mathbf{0}$ Yet Circulation $= 2\pi$)`,
            promptTex: String.raw`Consider $\mathbf{F}(x, y) = \left(-\dfrac{y}{x^2 + y^2},\; \dfrac{x}{x^2 + y^2},\; 0\right)$ on $\Omega = \mathbb{R}^3 \setminus \{x = y = 0\}$. Show that $\nabla\times\mathbf{F} = \mathbf{0}$ everywhere on $\Omega$, yet evaluate $\displaystyle \oint_C \mathbf{F}\cdot d\mathbf{r}$ counter-clockwise around any circle $x^2 + y^2 = a^2$ ($a > 0$) to prove $\mathbf{F}$ has no global single-valued potential on $\Omega$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify $\nabla\times\mathbf{F} = \mathbf{0}$ away from the $z$-axis.}
For $x^2 + y^2 > 0$:
$$\dfrac{\partial Q}{\partial x} = \dfrac{(x^2 + y^2)(1) - x(2x)}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}, \qquad \dfrac{\partial P}{\partial y} = \dfrac{-(x^2 + y^2)(1) + y(2y)}{(x^2 + y^2)^2} = \dfrac{y^2 - x^2}{(x^2 + y^2)^2}.$$
Hence $(\nabla\times\mathbf{F})_z = Q_x - P_y = 0$ identically everywhere in $\Omega$.

\textbf{Step 2: Evaluate the closed-loop integral around $r = a$.}
Parameterize $C$ as $\mathbf{r}(\theta) = (a\cos\theta, a\sin\theta, 0)$ for $0 \le \theta \le 2\pi$, so $\mathbf{r}'(\theta) = (-a\sin\theta, a\cos\theta, 0)$ and $x^2 + y^2 = a^2$:
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} \left(-\dfrac{\sin\theta}{a},\, \dfrac{\cos\theta}{a},\, 0\right)\cdot(-a\sin\theta,\, a\cos\theta,\, 0)\,d\theta = \int_0^{2\pi} (\sin^2\theta + \cos^2\theta)\,d\theta = 2\pi \neq 0.$$
Locally $\mathbf{F} = \nabla\theta$ (polar angle!), which jumps by $2\pi$ upon circling the origin, preventing any continuous single-valued potential on $\Omega$.`,
          },
          {
            id: 'ex-7-3-3',
            number: 'Example 7.3.3',
            title: String.raw`Constructing a Magnetic Vector Potential and Verifying Gauge Freedom`,
            promptTex: String.raw`For a uniform static NMR magnetic field $\mathbf{B} = B_0\hat{\mathbf{k}}$, verify that both the Landau gauge $\mathbf{A}_1 = -B_0 y\hat{\mathbf{i}}$ and the symmetric gauge $\mathbf{A}_2 = \dfrac{1}{2}\mathbf{B}\times\mathbf{r} = \dfrac{B_0}{2}(-y\hat{\mathbf{i}} + x\hat{\mathbf{j}})$ satisfy $\nabla\times\mathbf{A} = \mathbf{B}$, and find the explicit scalar gauge function $\chi(x, y)$ linking $\mathbf{A}_2 = \mathbf{A}_1 + \nabla\chi$.`,
            solutionTex: String.raw`\textbf{Step 1: Verify curls.}
$$\nabla\times\mathbf{A}_1 = \det\begin{bmatrix}\hat{\mathbf{i}} & \hat{\mathbf{j}} & \hat{\mathbf{k}} \\ \partial_x & \partial_y & \partial_z \\ -B_0 y & 0 & 0\end{bmatrix} = \bigl(0 - (-B_0)\bigr)\hat{\mathbf{k}} = B_0\hat{\mathbf{k}}.$$
$$\nabla\times\mathbf{A}_2 = \left(0,\; 0,\; \dfrac{\partial}{\partial x}\left(\dfrac{B_0 x}{2}\right) - \dfrac{\partial}{\partial y}\left(-\dfrac{B_0 y}{2}\right)\right) = \left(\dfrac{B_0}{2} + \dfrac{B_0}{2}\right)\hat{\mathbf{k}} = B_0\hat{\mathbf{k}}.$$

\textbf{Step 2: Find the gauge transformation $\chi$.}
Compute the difference:
$$\mathbf{A}_2 - \mathbf{A}_1 = \left(\dfrac{B_0}{2}y,\, \dfrac{B_0}{2}x,\, 0\right) = \nabla\left(\dfrac{B_0}{2}x y\right).$$
Therefore $\chi(x, y) = \dfrac{B_0}{2}x y$ generates the gauge transformation between the two vector potentials.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-3-1',
            number: '7.3.1',
            title: String.raw`Scalar Arc-Length Integral Over a Helix`,
            difficulty: 'Foundational',
            promptTex: String.raw`A thin polymer filament follows $\mathbf{r}(t) = (\cos t,\, \sin t,\, t)$ for $0 \le t \le 2\pi$ with linear mass density $\lambda(x, y, z) = z$. Compute its total mass $M = \displaystyle\int_C \lambda\,ds$.`,
            hintTex: String.raw`Compute $ds = \|\mathbf{r}'(t)\|\,dt = \sqrt{2}\,dt$ and substitute $z = t$.`,
            solutionTex: String.raw`With $\mathbf{r}'(t) = (-\sin t, \cos t, 1)$, we get $ds = \sqrt{\sin^2 t + \cos^2 t + 1}\,dt = \sqrt{2}\,dt$:
$$M = \int_0^{2\pi} t\sqrt{2}\,dt = \sqrt{2}\left[\dfrac{t^2}{2}\right]_0^{2\pi} = 2\sqrt{2}\,\pi^2.$$`,
          },
          {
            id: 'prob-7-3-2',
            number: '7.3.2',
            title: String.raw`Conservative Potential Recovery with Exponential & Trig Terms`,
            difficulty: 'Standard',
            promptTex: String.raw`Show that $\mathbf{F}(x, y, z) = \bigl(e^x\sin y + y z,\, e^x\cos y + x z,\, x y + 2z\bigr)$ is conservative on $\mathbb{R}^3$, find a scalar potential $\phi$ with $\phi(0, 0, 0) = 0$, and evaluate $\displaystyle \int_{(0,0,0)}^{(1, \pi/2, 3)} \mathbf{F}\cdot d\mathbf{r}$.`,
            solutionTex: String.raw`Checking curl components:
- $R_y - Q_z = x - x = 0$;
- $P_z - R_x = y - y = 0$;
- $Q_x - P_y = e^x\cos y + z - (e^x\cos y + z) = 0$.
Integrating $P = e^x\sin y + yz$ in $x$: $\phi = e^x\sin y + xyz + g(y, z)$.
Since $\phi_y = e^x\cos y + xz + g_y = Q$, $g_y = 0$; since $\phi_z = xy + h'(z) = R = xy + 2z$, $h(z) = z^2$. With $\phi(0,0,0) = 0$:
$$\phi(x, y, z) = e^x\sin y + x y z + z^2 \implies \int_{(0,0,0)}^{(1,\pi/2,3)} \mathbf{F}\cdot d\mathbf{r} = e^1(1) + \dfrac{3\pi}{2} + 9 = e + \dfrac{3\pi}{2} + 9.$$`,
          },
          {
            id: 'prob-7-3-3',
            number: '7.3.3',
            title: String.raw`Exactness Parameter in a 3D Differential Form`,
            difficulty: 'Standard',
            promptTex: String.raw`For what constant values of $a$ and $b$ is the differential form $(2x y + a z^3)\,dx + (x^2 + 3z)\,dy + (b x z^2 + 3y)\,dz$ exact on $\mathbb{R}^3$? Find the potential function $\phi(x, y, z)$ for those parameters.`,
            solutionTex: String.raw`Requiring $\nabla\times\mathbf{F} = \mathbf{0}$:
- $R_y - Q_z = 3 - 3 = 0$ (satisfied automatically);
- $Q_x - P_y = 2x - 2x = 0$ (satisfied automatically);
- $P_z - R_x = 3a z^2 - b z^2 = 0 \implies b = 3a$ (for any real $a$).
With $b = 3a$, integrating gives $\phi(x, y, z) = x^2 y + a x z^3 + 3 y z + C$.`,
          },
          {
            id: 'prob-7-3-4',
            number: '7.3.4',
            title: String.raw`Work Along an Oriented Piecewise Triangle`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate the closed circulation $\displaystyle\oint_C (x y\,dx + x^2\,dy)$ counter-clockwise around the triangle with vertices $(0, 0) \to (1, 0) \to (1, 2) \to (0, 0)$ by direct piecewise parameterization.`,
            solutionTex: String.raw`Split $C$ into three directed segments:
1. $C_1$: $(t, 0)$, $0 \le t \le 1$, $dy = 0 \implies \int_0^1 0\,dt = 0$.
2. $C_2$: $(1, t)$, $0 \le t \le 2$, $dx = 0 \implies \int_0^2 1^2\,dt = 2$.
3. $C_3$: $(1-t, 2-2t)$, $0 \le t \le 1$ ($dx = -dt$, $dy = -2\,dt$):
$$\int_0^1 \Bigl[(1-t)(2-2t)(-1) + (1-t)^2(-2)\Bigr]\,dt = -4\int_0^1 (1 - t)^2\,dt = -\dfrac{4}{3}.$$
Summing the three segments gives $\oint_C \mathbf{F}\cdot d\mathbf{r} = 0 + 2 - \dfrac{4}{3} = \dfrac{2}{3}$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Scalar & Vector Line Integrals',
            formulaTex: String.raw`\displaystyle \int_C f\,ds = \int_a^b f(\mathbf{r}(t))\,\|\mathbf{r}'(t)\|\,dt, \qquad \int_C \mathbf{F}\cdot d\mathbf{r} = \int_a^b \mathbf{F}(\mathbf{r}(t))\cdot\mathbf{r}'(t)\,dt`,
            conditionNote: String.raw`Reversing path $C \to -C$ preserves $\int f\,ds$ but negates $\int \mathbf{F}\cdot d\mathbf{r}$`,
          },
          {
            name: 'Fundamental Theorem for Line Integrals',
            formulaTex: String.raw`\displaystyle \int_A^B \nabla\phi\cdot d\mathbf{r} = \phi(B) - \phi(A), \qquad \oint_C \nabla\phi\cdot d\mathbf{r} = 0`,
            conditionNote: String.raw`Holds for any piecewise smooth curve inside the domain of $\phi$`,
          },
          {
            name: 'Conservative Curl Criterion',
            formulaTex: String.raw`\displaystyle \mathbf{F} = \nabla\phi \iff \nabla\times\mathbf{F} = \mathbf{0} \quad (\text{on simply connected } \Omega)`,
            conditionNote: String.raw`Beware punctured domains where $\nabla\times\mathbf{F}=\mathbf{0}$ yet $\oint \mathbf{F}\cdot d\mathbf{r} \neq 0$`,
          },
          {
            name: 'Vector Potential & Gauge Freedom',
            formulaTex: String.raw`\displaystyle \nabla\cdot\mathbf{B} = 0 \implies \mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{A}' = \mathbf{A} + \nabla\chi`,
            conditionNote: String.raw`Every gradient shift $\nabla\chi$ leaves $\nabla\times\mathbf{A}' = \mathbf{B}$ invariant`,
          },
        ],
        commonMistakes: [
          String.raw`Concluding a field is conservative everywhere just because $\nabla\times\mathbf{F} = \mathbf{0}$ away from a point or line singularity (always check if closed loops enclose holes!).`,
          String.raw`Integrating $P\,dx$, $Q\,dy$, $R\,dz$ separately and blindly summing all three antiderivatives instead of merging shared mixed terms ($x^2 y$, etc.) once.`,
          String.raw`Evaluating $\int_C f\,ds$ by dropping $\|\mathbf{r}'(t)\|$ and integrating $f(\mathbf{r}(t))\,dt$ directly.`,
          String.raw`Forgetting to reverse the sign when parameterizing a return segment from $(1, 2)$ back to $(0, 0)$.`,
        ],
      },
      {
        id: '7-4',
        chapterNumber: 7,
        sectionCode: '7.4',
        title: "Green's, Divergence (Gauss'), and Stokes' Integral Theorems",
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['7-3', '6-1', '6-4'],
        chemistryConnections: [
          {
            pageId: 'galvanic-cell',
            label: 'Galvanic Cells & Electrochemistry',
            context: "Gauss's law div E = rho/eps_0 and Poisson–Boltzmann electrostatic screening in electrolyte double layers.",
          },
          {
            pageId: 'pourbaix-diagram',
            label: 'Pourbaix & Corrosion Diagrams',
            context: 'Interfacial potential-flux balances and steady-state Laplace/Poisson boundary problems.',
          },
          {
            pageId: 'cyclic-voltammetry',
            label: 'Cyclic Voltammetry',
            context: "Deriving Fick's Second Law dc/dt = D laplacian c from Gauss's Divergence Theorem on electrode control volumes.",
          },
        ],
        learningObjectives: [
          String.raw`Apply both circulation and outward-flux forms of Green's Theorem in the plane, including area computation via $\dfrac{1}{2}\oint (x\,dy - y\,dx)$ and multiply connected domains.`,
          String.raw`Evaluate oriented surface flux integrals $\iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv$.`,
          String.raw`Convert closed-surface flux integrals into volume divergence integrals via Gauss's Divergence Theorem and derive integral/differential forms of Gauss's Law and diffusion conservation.`,
          String.raw`Convert closed-loop circulation integrals into curl-flux surface integrals via Stokes' Theorem and exploit surface-cap invariance.`,
        ],
        overviewTex: String.raw`The Fundamental Theorem of Calculus states that integrating a derivative over an interval $[a, b]$ equals evaluating the function at its endpoints $a$ and $b$. Section 7.4 elevates that single principle across two and three dimensions through the three towering integral theorems of vector calculus: **Green's Theorem** (2D regions bounded by loops), **Gauss's Divergence Theorem** (3D volumes bounded by closed surfaces), and **Stokes' Theorem** (curved 3D surface caps bounded by closed space loops).

Far from being pure calculation shortcuts, these theorems convert integral conservation laws (total enclosed electric charge, net mass conservation, magnetic induction around a circuit) directly into the local partial differential equations ($\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$, $\partial_t c = D\nabla^2 c$, Maxwell's equations) that govern physical chemistry, electrochemistry, and spectroscopy.`,
        lectureBlocks: [
          {
            id: '7-4-greens-theorem',
            heading: "Green's Theorem in the Plane: Circulation Form, Flux Form, and Area",
            bodyTex: String.raw`Let $D \subset \mathbb{R}^2$ be a bounded plane region whose piecewise smooth boundary $\partial D$ is oriented **positively** (counter-clockwise on the outer boundary, keeping $D$ on your left).

\begin{theorem}[Green's Theorem (2D Circulation & 2D Flux Forms)]
For any $C^1$ planar field $\mathbf{F} = (P, Q)$ on an open set containing $D$ and $\partial D$:
\begin{enumerate}
  \item \textbf{Circulation / Curl Form:}
  $$\oint_{\partial D} (P\,dx + Q\,dy) = \iint_D \left(\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y}\right) dA = \iint_D (\nabla\times\mathbf{F})\cdot\hat{\mathbf{k}}\,dA.$$
  \item \textbf{Outward Flux / Divergence Form} (with outward unit normal $\hat{\mathbf{n}}\,ds = (dy, -dx)$):
  $$\oint_{\partial D} \mathbf{F}\cdot\hat{\mathbf{n}}\,ds = \oint_{\partial D} (P\,dy - Q\,dx) = \iint_D \left(\dfrac{\partial P}{\partial x} + \dfrac{\partial Q}{\partial y}\right) dA = \iint_D (\nabla\cdot\mathbf{F})\,dA.$$
\end{enumerate}
\end{theorem}

Choosing $P = -\dfrac{1}{2}y$ and $Q = \dfrac{1}{2}x$ gives $Q_x - P_y = 1$, producing the classic **planimeter area formula** (used to integrate $P\text{--}V$ indicator diagrams and hysteresis loops):
$$\operatorname{Area}(D) = \dfrac{1}{2}\oint_{\partial D} (x\,dy - y\,dx) = \oint_{\partial D} x\,dy = -\oint_{\partial D} y\,dx.$$
If $D$ contains an interior hole $D_{\mathrm{in}}$, orient the outer loop CCW and the inner loop **clockwise** so that the interior $D$ remains on the left of every boundary piece: $\oint_{\partial D_{\mathrm{out}}} - \oint_{\partial D_{\mathrm{in}}} = \iint_D (Q_x - P_y)\,dA$.`,
          },
          {
            id: '7-4-surface-flux-gauss',
            heading: "Oriented Surface Flux and Gauss's Divergence Theorem",
            bodyTex: String.raw`For a smooth oriented surface $S$ parameterized by $\mathbf{r}(u, v)$ with unit normal $\hat{\mathbf{n}} = \pm\dfrac{\mathbf{r}_u \times \mathbf{r}_v}{\|\mathbf{r}_u \times \mathbf{r}_v\|}$ and scalar area element $d\sigma = \|\mathbf{r}_u \times \mathbf{r}_v\|\,du\,dv$ (Section 6.4), the **oriented flux** of $\mathbf{F}$ across $S$ simplifies because the norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ cancels:
$$\Phi = \iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \pm\iint_{D_{uv}} \mathbf{F}\bigl(\mathbf{r}(u, v)\bigr)\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv.$$
When $S = \partial V$ is a closed surface enclosing a 3D solid $V$ with outward normal $\hat{\mathbf{n}}$, summing microscopic flux boxes across $V$ cancels all interior faces, leaving **Gauss's Divergence Theorem**:
$$\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV.$$
Applying this to an arbitrary control volume $V$ turns global **charge conservation** $\dfrac{d}{dt}\iiint_V \rho\,dV = -\oiint_{\partial V}\mathbf{J}\cdot\hat{\mathbf{n}}\,d\sigma$ into $\iiint_V \left(\dfrac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J}\right)dV = 0$; since $V$ is arbitrary, the integrand itself must vanish identically ($\partial_t\rho + \nabla\cdot\mathbf{J} = 0$). Likewise, Gauss's electrostatic flux law $\oiint_{\partial V}\mathbf{E}\cdot\hat{\mathbf{n}}\,d\sigma = \dfrac{1}{\varepsilon_0}\iiint_V \rho\,dV$ reduces directly to $\nabla\cdot\mathbf{E} = \dfrac{\rho}{\varepsilon_0}$.`,
          },
          {
            id: '7-4-stokes-theorem',
            heading: "Stokes' Theorem, Cap Invariance, and Unification",
            bodyTex: String.raw`Lifting Green's circulation theorem from a flat $xy$-plane to any curved oriented surface $S \subset \mathbb{R}^3$ bounded by a piecewise smooth closed curve $\partial S$ gives **Stokes' Theorem**:
$$\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma,$$
where the boundary traversal $\partial S$ obeys the **right-hand rule** relative to the chosen unit normal $\hat{\mathbf{n}}$ (curling fingers along $\partial S$ aligns your thumb with $\hat{\mathbf{n}}$).

**Surface-Cap Invariance Corollary:** Notice that the left-hand side $\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r}$ depends **only on the boundary loop** $\partial S$, not on which surface $S$ spans it! Therefore, if $S_1$ and $S_2$ share the same oriented boundary $\partial S$, then $\iint_{S_1}(\nabla\times\mathbf{F})\cdot d\mathbf{S} = \iint_{S_2}(\nabla\times\mathbf{F})\cdot d\mathbf{S}$. Whenever a flux integral asks for $\iint_S (\nabla\times\mathbf{F})\cdot d\mathbf{S}$ over a messy curved dome, you may freely swap $S$ for the flat disk spanning $\partial S$!`,
          },
        ],
        visualId: 'greens-gauss-stokes',
        workedExamples: [
          {
            id: 'ex-7-4-1',
            number: 'Example 7.4.1',
            title: String.raw`Green's Theorem on a Multiply Connected Annulus`,
            promptTex: String.raw`Let $\mathbf{F} = \left(\dfrac{-y}{x^2 + y^2} + 3y,\; \dfrac{x}{x^2 + y^2} + 5x\right)$ and let $C_{\mathrm{out}}$ be the counter-clockwise ellipse $\dfrac{x^2}{9} + \dfrac{y^2}{4} = 1$ enclosing the origin. Evaluate $\displaystyle\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r}$ cleanly by pairing $C_{\mathrm{out}}$ with an inner unit circle $C_{\mathrm{in}}: x^2 + y^2 = 1$ via Green's Theorem.`,
            stepsNote: String.raw`Because $\mathbf{F}$ blows up at $(0, 0)$, you cannot apply Green's theorem to the whole elliptical disk; instead apply it on the annulus $D$ between $C_{\mathrm{out}}$ and $C_{\mathrm{in}}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $(\nabla\times\mathbf{F})_z$ on the annulus $D$.}
In Example 7.3.2, the singular vortex part $(-y/r^2, x/r^2)$ has zero curl on $D$. Thus only $(3y, 5x)$ contributes:
$$\dfrac{\partial Q}{\partial x} - \dfrac{\partial P}{\partial y} = 5 - 3 = 2 \qquad \text{everywhere on } D.$$

\textbf{Step 2: Apply Green's theorem with CCW orientation on both $C_{\mathrm{out}}$ and $C_{\mathrm{in}}$.}
$$\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r} - \oint_{C_{\mathrm{in}}} \mathbf{F}\cdot d\mathbf{r} = \iint_D 2\,dA = 2\bigl(\operatorname{Area}(E_{3,2}) - \operatorname{Area}(B_1)\bigr) = 2(6\pi - \pi) = 10\pi.$$

\textbf{Step 3: Evaluate the easy inner circle integral.}
Around $C_{\mathrm{in}}$ ($r = 1$), the vortex part contributes $2\pi$ and the $(3y, 5x)$ part contributes $2\cdot\operatorname{Area}(B_1) = 2\pi$, so $\oint_{C_{\mathrm{in}}} \mathbf{F}\cdot d\mathbf{r} = 4\pi$. Adding yields:
$$\oint_{C_{\mathrm{out}}} \mathbf{F}\cdot d\mathbf{r} = 10\pi + 4\pi = 14\pi.$$`,
          },
          {
            id: 'ex-7-4-2',
            number: 'Example 7.4.2',
            title: String.raw`Gauss's Divergence Theorem Across a Hemisphere + Disk vs. Closed Sphere`,
            promptTex: String.raw`Let $\mathbf{F}(x, y, z) = (x^3 + y z,\; y^3 - x z,\; z^3 + x y)$. Compute the outward flux $\displaystyle\oiint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ across the full closed sphere $S: x^2 + y^2 + z^2 = R^2$, and also compute the upward flux across ONLY the open upper hemisphere $z = \sqrt{R^2 - x^2 - y^2}$ without parameterizing spherical cross products.`,
            solutionTex: String.raw`\textbf{Step 1: Full closed sphere via Gauss's Divergence Theorem.}
$$\nabla\cdot\mathbf{F} = 3x^2 + 3y^2 + 3z^2 = 3r^2.$$
Integrating over the solid ball $V_R$ in spherical coordinates ($dV = 4\pi r^2\,dr$ for spherically symmetric integrands):
$$\oiint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_{V_R} 3r^2\,dV = \int_0^R 3r^2 (4\pi r^2)\,dr = 12\pi\left[\dfrac{r^5}{5}\right]_0^R = \dfrac{12\pi}{5}R^5.$$

\textbf{Step 2: Open upper hemisphere $S_+$ by closing the bottom with disk $D_0$.}
Close the upper hemisphere $S_+$ with the flat bottom disk $D_0$ ($z = 0$, $x^2 + y^2 \le R^2$, whose outward unit normal from the upper half-ball $V_+$ is $\hat{\mathbf{n}} = -\hat{\mathbf{k}}$):
$$\iint_{D_0} \mathbf{F}\cdot(-\hat{\mathbf{k}})\,dA = \iint_{x^2+y^2\le R^2} -(0 + xy)\,dx\,dy = 0 \quad (\text{by odd parity in } x).$$
Meanwhile, over the upper half-ball $V_+$, $\iiint_{V_+} 3r^2\,dV = \dfrac{1}{2}\iiint_{V_R} 3r^2\,dV = \dfrac{6\pi}{5}R^5$. Thus:
$$\iint_{S_+} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_{V_+} (\nabla\cdot\mathbf{F})\,dV - \iint_{D_0} \mathbf{F}\cdot(-\hat{\mathbf{k}})\,dA = \dfrac{6\pi}{5}R^5.$$`,
          },
          {
            id: 'ex-7-4-3',
            number: 'Example 7.4.3',
            title: String.raw`Stokes' Theorem and Surface-Cap Replacement on a Paraboloid`,
            promptTex: String.raw`Let $S$ be the paraboloid cap $z = 4 - x^2 - y^2$ above $z = 0$ oriented with upward unit normal $\hat{\mathbf{n}}$, and let $\mathbf{F} = (z - y,\; x + z^2,\; x^2 y)$. Compute $\displaystyle\iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma$ using Stokes' Theorem and cap invariance.`,
            solutionTex: String.raw`\textbf{Method 1: Convert directly to the boundary circle $\partial S$ ($z = 0$, $x^2 + y^2 = 4$, CCW).}
Parameterize $\partial S$ by $\mathbf{r}(t) = (2\cos t, 2\sin t, 0)$ for $0 \le t \le 2\pi$, with $dx = -2\sin t\,dt$, $dy = 2\cos t\,dt$, $dz = 0$, and $z = 0$:
$$\oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \int_0^{2\pi} \bigl[(-2\sin t)(-2\sin t) + (2\cos t)(2\cos t)\bigr]\,dt = \int_0^{2\pi} 4\,dt = 8\pi.$$

\textbf{Method 2: Cap-invariance check via the flat disk $D: z = 0, x^2+y^2 \le 4$ ($\hat{\mathbf{n}} = \hat{\mathbf{k}}$).}
Compute only the $z$-component of $\nabla\times\mathbf{F}$:
$$(\nabla\times\mathbf{F})_z = \dfrac{\partial}{\partial x}(x + z^2) - \dfrac{\partial}{\partial y}(z - y) = 1 - (-1) = 2.$$
Replacing the paraboloid $S$ with the flat disk $D$ sharing the same boundary $\partial S$:
$$\iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = \iint_D (\nabla\times\mathbf{F})\cdot\hat{\mathbf{k}}\,dA = \iint_{x^2+y^2 \le 4} 2\,dA = 2(4\pi) = 8\pi.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-4-1',
            number: '7.4.1',
            title: String.raw`Area of an Astroid / Ellipse via Green's Planimeter Formula`,
            difficulty: 'Foundational',
            promptTex: String.raw`Use Green's area formula $A = \dfrac{1}{2}\displaystyle\oint_C (x\,dy - y\,dx)$ to find the area enclosed by the astroid $\mathbf{r}(t) = (a\cos^3 t,\, a\sin^3 t)$ ($0 \le t \le 2\pi$, $a > 0$).`,
            hintTex: String.raw`Compute $x\,dy - y\,dx$ using $dx = -3a\cos^2 t\sin t\,dt$ and $dy = 3a\sin^2 t\cos t\,dt$, then simplify $\sin^2 t\cos^2 t = \dfrac{1}{4}\sin^2(2t)$.`,
            solutionTex: String.raw`Evaluate $x\,dy - y\,dx$:
$$x\,dy - y\,dx = (a\cos^3 t)(3a\sin^2 t\cos t\,dt) - (a\sin^3 t)(-3a\cos^2 t\sin t\,dt) = 3a^2\sin^2 t\cos^2 t(\cos^2 t + \sin^2 t)\,dt = \dfrac{3a^2}{4}\sin^2(2t)\,dt.$$
Since the average of $\sin^2(2t)$ over $[0, 2\pi]$ is $\dfrac{1}{2}$:
$$A = \dfrac{1}{2}\int_0^{2\pi} \dfrac{3a^2}{4}\sin^2(2t)\,dt = \dfrac{3a^2}{8}\cdot\pi = \dfrac{3}{8}\pi a^2.$$`,
          },
          {
            id: 'prob-7-4-2',
            number: '7.4.2',
            title: String.raw`Divergence Theorem on a Closed Cylinder`,
            difficulty: 'Standard',
            promptTex: String.raw`Evaluate $\displaystyle\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma$ for $\mathbf{F}(x, y, z) = (x^2 y,\, x y^2,\, z(x^2 + y^2))$ over the entire closed surface of the cylinder $x^2 + y^2 \le R^2$, $0 \le z \le H$ (including top and bottom disks).`,
            solutionTex: String.raw`Compute $\nabla\cdot\mathbf{F} = 2xy + 2xy + (x^2 + y^2) = 4xy + (x^2 + y^2)$. By Gauss's Divergence Theorem in cylindrical coordinates ($r \in [0, R]$, $\theta \in [0, 2\pi]$, $z \in [0, H]$):
- Notice $4xy = 4r^2\cos\theta\sin\theta$ integrates to $0$ over $[0, 2\pi]$.
- The remaining term gives:
$$\oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \int_0^H \int_0^{2\pi} \int_0^R r^2\cdot r\,dr\,d\theta\,dz = H(2\pi)\dfrac{R^4}{4} = \dfrac{1}{2}\pi H R^4.$$`,
          },
          {
            id: 'prob-7-4-3',
            number: '7.4.3',
            title: String.raw`Stokes' Circulation Around a Plane-Cylinder Intersection Ellipse`,
            difficulty: 'Standard',
            promptTex: String.raw`Use Stokes' Theorem to evaluate $\displaystyle\oint_C \mathbf{F}\cdot d\mathbf{r}$ for $\mathbf{F} = (y^2,\, z^2,\, x^2)$ along the closed curve $C$ where the plane $x + y + z = 1$ cuts the cylinder $x^2 + y^2 = 4$, oriented counter-clockwise when viewed from above.`,
            hintTex: String.raw`Span $C$ with the flat tilted plane disk $S: z = 1 - x - y$ above $x^2 + y^2 \le 4$, where $\mathbf{N}\,dA = (-z_x, -z_y, 1)\,dx\,dy = (1, 1, 1)\,dx\,dy$.`,
            solutionTex: String.raw`Compute $\nabla\times\mathbf{F} = (-2z, -2x, -2y)$.
On the planar cap $z = 1 - x - y$ above $D_{xy}: x^2 + y^2 \le 4$, the upward surface-area normal vector is $\hat{\mathbf{n}}\,d\sigma = (1, 1, 1)\,dx\,dy$. Thus:
$$(\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma = -2(z + x + y)\,dx\,dy = -2(1)\,dx\,dy,$$
since $x + y + z = 1$ everywhere on the plane $S$! Integrating over $D_{xy}$ (radius $2$) gives:
$$\oint_C \mathbf{F}\cdot d\mathbf{r} = \iint_{x^2+y^2\le 4} (-2)\,dx\,dy = -2(4\pi) = -8\pi.$$`,
          },
          {
            id: 'prob-7-4-4',
            number: '7.4.4',
            title: String.raw`Gauss's Law for a Uniformly Charged Sphere and Green's First Identity`,
            difficulty: 'Derivation',
            promptTex: String.raw`(a) Use Gauss's Divergence Theorem to prove **Green's First Identity**: for smooth scalar fields $u, v$ on a solid $V$,
$$\iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u(\nabla v\cdot\hat{\mathbf{n}})\,d\sigma.$$
(b) Setting $u = v$ when $v = 0$ on $\partial V$ and $\nabla^2 v = 0$ in $V$, prove that Laplace's equation has a **unique solution** (crucial for quantum/electrostatic boundary-value uniqueness).`,
            solutionTex: String.raw`\textbf{Part (a):} Apply the divergence product rule to $\mathbf{F} = u\nabla v$:
$$\nabla\cdot(u\nabla v) = \nabla u\cdot\nabla v + u(\nabla\cdot\nabla v) = \nabla u\cdot\nabla v + u\nabla^2 v.$$
Integrating over $V$ and applying Gauss's Divergence Theorem immediately yields:
$$\iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u(\nabla v\cdot\hat{\mathbf{n}})\,d\sigma.$$

\textbf{Part (b):} If two solutions $\phi_1, \phi_2$ satisfy $\nabla^2\phi_i = f$ in $V$ and $\phi_i = g$ on $\partial V$, let $w = \phi_1 - \phi_2$. Then $\nabla^2 w = 0$ in $V$ and $w = 0$ on $\partial V$. Setting $u = v = w$ in Green's First Identity zeroes both $u\nabla^2 v$ and the boundary integral, leaving:
$$\iiint_V \|\nabla w\|^2\,dV = 0 \implies \nabla w = \mathbf{0} \text{ in } V \implies w = \text{const} = 0 \quad (\text{since } w|_{\partial V} = 0).$$
Thus $\phi_1 \equiv \phi_2$ identically!`,
          },
        ],
        formulaSheet: [
          {
            name: "Green's Theorem (Circulation & Flux)",
            formulaTex: String.raw`\displaystyle \oint_{\partial D} (P\,dx + Q\,dy) = \iint_D (Q_x - P_y)\,dA, \qquad \oint_{\partial D}\mathbf{F}\cdot\hat{\mathbf{n}}\,ds = \iint_D (\nabla\cdot\mathbf{F})\,dA`,
            conditionNote: String.raw`Requires positive boundary orientation (interior $D$ on the left)`,
          },
          {
            name: 'Oriented Surface Flux Integral',
            formulaTex: String.raw`\displaystyle \iint_S \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \pm\iint_{D_{uv}} \mathbf{F}\cdot(\mathbf{r}_u \times \mathbf{r}_v)\,du\,dv`,
            conditionNote: String.raw`The norm $\|\mathbf{r}_u \times \mathbf{r}_v\|$ cancels between $\hat{\mathbf{n}}$ and $d\sigma$`,
          },
          {
            name: "Gauss's Divergence Theorem",
            formulaTex: String.raw`\displaystyle \oiint_{\partial V} \mathbf{F}\cdot\hat{\mathbf{n}}\,d\sigma = \iiint_V (\nabla\cdot\mathbf{F})\,dV`,
            conditionNote: String.raw`Closed surface $\partial V$ with outward normal $\hat{\mathbf{n}}$; field must be $C^1$ throughout $V$`,
          },
          {
            name: "Stokes' Theorem",
            formulaTex: String.raw`\displaystyle \oint_{\partial S} \mathbf{F}\cdot d\mathbf{r} = \iint_S (\nabla\times\mathbf{F})\cdot\hat{\mathbf{n}}\,d\sigma`,
            conditionNote: String.raw`Right-hand-rule coupling between $\partial S$ and $\hat{\mathbf{n}}$; invariant across caps sharing $\partial S$`,
          },
          {
            name: "Green's First Identity",
            formulaTex: String.raw`\displaystyle \iiint_V \bigl(u\nabla^2 v + \nabla u\cdot\nabla v\bigr)\,dV = \oiint_{\partial V} u\,\dfrac{\partial v}{\partial n}\,d\sigma`,
            conditionNote: String.raw`3D integration by parts; proves uniqueness of electrostatic and quantum boundary-value problems`,
          },
        ],
        commonMistakes: [
          String.raw`Applying Gauss's Divergence Theorem to an **open** surface (like an uncapped hemisphere) without first closing it with a flat cap and subtracting the cap flux.`,
          String.raw`Applying Green's or Gauss's Theorem across a singularity (such as $1/r^2$ at the origin) where $\nabla\cdot\mathbf{F}$ fails to exist everywhere inside $V$.`,
          String.raw`Confusing the outward flux normal $\mathbf{F}\cdot\hat{\mathbf{n}}\,ds = P\,dy - Q\,dx$ with the tangential circulation form $P\,dx + Q\,dy$ in Green's Theorem.`,
          String.raw`Forgetting to keep $\|\mathbf{r}_u\times\mathbf{r}_v\|$ out of vector flux $\mathbf{F}\cdot(\mathbf{r}_u\times\mathbf{r}_v)\,du\,dv$ (it already cancels against the normal denominator).`,
        ],
      },
      {
        id: '7-5',
        chapterNumber: 7,
        sectionCode: '7.5',
        title: 'Orthogonal Curvilinear Coordinates: Scale Factors and Laplacian',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['7-2', '6-3', '5-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Spherical Laplacian separating radial wavefunctions R_{nl}(r) from angular spherical harmonics Y_l^m.',
          },
          {
            pageId: 'particle-box',
            label: 'Particle in a Box',
            context: 'Cylindrical and spherical symmetry reduction of the quantum kinetic energy operator.',
          },
        ],
        learningObjectives: [
          String.raw`Compute Lamé scale factors $h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|$ and moving orthonormal basis vectors $\hat{\mathbf{e}}_i$ for any orthogonal curvilinear coordinate system.`,
          String.raw`Write arc lengths $ds^2 = \sum h_i^2 dq_i^2$, area elements, and volume elements $dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3$ directly from scale factors.`,
          String.raw`Apply the unified curvilinear formulas for $\nabla\psi$, $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and $\nabla^2\psi$ in cylindrical and spherical coordinates.`,
          String.raw`Connect the spherical Laplacian $\nabla^2\psi$ directly to the radial-angular separation of the hydrogen atom Schrödinger equation.`,
        ],
        overviewTex: String.raw`Real atoms, linear molecules, and cylindrical electrodes do not sit inside Cartesian cubes. Solving Laplace's equation, Fick's diffusion equation, or the quantum mechanical Schrödinger equation $\hat{H}\psi = E\psi$ for a central Coulomb potential $V(r) = -e^2/(4\pi\varepsilon_0 r)$ requires expressing $\nabla\psi$, $\nabla\cdot\mathbf{F}$, $\nabla\times\mathbf{F}$, and especially the **Laplacian** $\nabla^2\psi$ directly in **cylindrical** and **spherical** coordinates.

Rather than memorizing dozens of disconnected coordinate formulas, Section 7.5 derives all four differential operators once and for all from three **Lamé scale factors** $(h_1, h_2, h_3)$ using Gauss's and Stokes' theorems on infinitesimal curvilinear boxes. With $(h_r, h_\theta, h_z) = (1, r, 1)$ and $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$, every curvilinear operator follows immediately.`,
        lectureBlocks: [
          {
            id: '7-5-scale-factors',
            heading: 'Orthogonal Coordinate Geometry and Lamé Scale Factors',
            bodyTex: String.raw`Suppose coordinates $(q_1, q_2, q_3)$ parameterize space via $\mathbf{r}(q_1, q_2, q_3)$ such that the three coordinate tangent vectors $\dfrac{\partial\mathbf{r}}{\partial q_i}$ are mutually perpendicular everywhere. Define the **Lamé scale factors** $h_i > 0$ and the local right-handed orthonormal triad $\hat{\mathbf{e}}_i$:
$$h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|, \qquad \hat{\mathbf{e}}_i = \dfrac{1}{h_i}\dfrac{\partial\mathbf{r}}{\partial q_i}, \qquad \hat{\mathbf{e}}_i\cdot\hat{\mathbf{e}}_j = \delta_{ij}, \qquad \hat{\mathbf{e}}_1\times\hat{\mathbf{e}}_2 = \hat{\mathbf{e}}_3.$$
Because $d\mathbf{r} = h_1 dq_1\,\hat{\mathbf{e}}_1 + h_2 dq_2\,\hat{\mathbf{e}}_2 + h_3 dq_3\,\hat{\mathbf{e}}_3$, an infinitesimal coordinate cell is a rectangular box with side lengths $h_1 dq_1$, $h_2 dq_2$, and $h_3 dq_3$:
$$ds^2 = h_1^2 dq_1^2 + h_2^2 dq_2^2 + h_3^2 dq_3^2, \qquad dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3.$$
For our two flagship chemistry coordinate systems:
\begin{itemize}
  \item \textbf{Cylindrical $(r, \theta, z)$:} $\mathbf{r} = (r\cos\theta,\, r\sin\theta,\, z) \implies (h_r, h_\theta, h_z) = (1,\, r,\, 1)$, $dV = r\,dr\,d\theta\,dz$.
  \item \textbf{Spherical $(r, \theta, \phi)$:} $\mathbf{r} = (r\sin\theta\cos\phi,\, r\sin\theta\sin\phi,\, r\cos\theta) \implies (h_r, h_\theta, h_\phi) = (1,\, r,\, r\sin\theta)$, $dV = r^2\sin\theta\,dr\,d\theta\,d\phi$.
\end{itemize}
Critically, unlike Cartesian $\hat{\mathbf{i}}, \hat{\mathbf{j}}, \hat{\mathbf{k}}$, the unit basis vectors $\hat{\mathbf{e}}_i$ rotate as you move in space ($\partial_\theta \hat{\mathbf{e}}_r = \hat{\mathbf{e}}_\theta$, etc.), which is precisely why extra $r$ and $\sin\theta$ factors appear inside divergence, curl, and Laplacian!`,
          },
          {
            id: '7-5-unified-operators',
            heading: 'Unified Formulas for Gradient, Divergence, Curl, and Laplacian',
            bodyTex: String.raw`Applying directional derivatives ($d\psi = \nabla\psi\cdot d\mathbf{r}$), Gauss's Divergence Theorem to the six faces of an infinitesimal $h_1 dq_1 \times h_2 dq_2 \times h_3 dq_3$ box, and Stokes' Theorem to its edges produces four exact universal formulas for any vector field $\mathbf{F} = F_1\hat{\mathbf{e}}_1 + F_2\hat{\mathbf{e}}_2 + F_3\hat{\mathbf{e}}_3$:

\begin{align*}
\text{Gradient:} \qquad \nabla\psi &= \dfrac{1}{h_1}\dfrac{\partial\psi}{\partial q_1}\hat{\mathbf{e}}_1 + \dfrac{1}{h_2}\dfrac{\partial\psi}{\partial q_2}\hat{\mathbf{e}}_2 + \dfrac{1}{h_3}\dfrac{\partial\psi}{\partial q_3}\hat{\mathbf{e}}_3, \\[6pt]
\text{Divergence:} \qquad \nabla\cdot\mathbf{F} &= \dfrac{1}{h_1 h_2 h_3}\left[\dfrac{\partial}{\partial q_1}(h_2 h_3 F_1) + \dfrac{\partial}{\partial q_2}(h_3 h_1 F_2) + \dfrac{\partial}{\partial q_3}(h_1 h_2 F_3)\right], \\[6pt]
\text{Curl:} \qquad \nabla\times\mathbf{F} &= \dfrac{1}{h_1 h_2 h_3}\det\begin{bmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_{q_1} & \partial_{q_2} & \partial_{q_3} \\ h_1 F_1 & h_2 F_2 & h_3 F_3 \end{bmatrix}, \\[6pt]
\text{Laplacian:} \qquad \nabla^2\psi &= \dfrac{1}{h_1 h_2 h_3}\left[\dfrac{\partial}{\partial q_1}\!\left(\dfrac{h_2 h_3}{h_1}\dfrac{\partial\psi}{\partial q_1}\right) + \dfrac{\partial}{\partial q_2}\!\left(\dfrac{h_3 h_1}{h_2}\dfrac{\partial\psi}{\partial q_2}\right) + \dfrac{\partial}{\partial q_3}\!\left(\dfrac{h_1 h_2}{h_3}\dfrac{\partial\psi}{\partial q_3}\right)\right].
\end{align*}`,
          },
          {
            id: '7-5-spherical-hydrogen',
            heading: 'Spherical & Cylindrical Operators in Quantum Chemistry',
            bodyTex: String.raw`Substituting $(h_r, h_\theta, h_z) = (1, r, 1)$ gives the **cylindrical Laplacian**:
$$\nabla^2\psi = \dfrac{1}{r}\dfrac{\partial}{\partial r}\!\left(r\dfrac{\partial\psi}{\partial r}\right) + \dfrac{1}{r^2}\dfrac{\partial^2\psi}{\partial\theta^2} + \dfrac{\partial^2\psi}{\partial z^2}.$$
Substituting $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$ with $h_1 h_2 h_3 = r^2\sin\theta$ gives the **spherical gradient and Laplacian**:
$$\nabla\psi = \dfrac{\partial\psi}{\partial r}\hat{\mathbf{e}}_r + \dfrac{1}{r}\dfrac{\partial\psi}{\partial\theta}\hat{\mathbf{e}}_\theta + \dfrac{1}{r\sin\theta}\dfrac{\partial\psi}{\partial\phi}\hat{\mathbf{e}}_\phi,$$
$$\nabla^2\psi = \dfrac{1}{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial\psi}{\partial r}\right) + \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial\psi}{\partial\theta}\right) + \dfrac{1}{r^2\sin^2\theta}\dfrac{\partial^2\psi}{\partial\phi^2}.$$
In the **hydrogen atom Schrödinger equation** $-\dfrac{\hbar^2}{2\mu}\nabla^2\psi - \dfrac{e^2}{4\pi\varepsilon_0 r}\psi = E\psi$, the angular portion of $\nabla^2\psi$ equals $-\dfrac{\hat{L}^2}{\hbar^2 r^2}$, where $\hat{L}^2 Y_l^m = \hbar^2 l(l+1) Y_l^m$. That single separation converts the 3D PDE directly into the 1D radial hydrogen orbital equation that quantizes energy levels $E_n$ and generates $s, p, d, f$ atomic orbitals!`,
          },
        ],
        visualId: 'curvilinear-del-operators',
        workedExamples: [
          {
            id: 'ex-7-5-1',
            number: 'Example 7.5.1',
            title: String.raw`Deriving Spherical Scale Factors and Basis Orthogonality`,
            promptTex: String.raw`From $\mathbf{r}(r, \theta, \phi) = (r\sin\theta\cos\phi,\, r\sin\theta\sin\phi,\, r\cos\theta)$, compute $\partial_r\mathbf{r}$, $\partial_\theta\mathbf{r}$, and $\partial_\phi\mathbf{r}$, prove they are mutually orthogonal, extract $(h_r, h_\theta, h_\phi)$, and check $\hat{\mathbf{e}}_r \times \hat{\mathbf{e}}_\theta = \hat{\mathbf{e}}_\phi$.`,
            solutionTex: String.raw`\textbf{Step 1: Differentiate $\mathbf{r}$ with respect to each coordinate.}
\begin{align*}
\dfrac{\partial\mathbf{r}}{\partial r} &= (\sin\theta\cos\phi,\; \sin\theta\sin\phi,\; \cos\theta), \\
\dfrac{\partial\mathbf{r}}{\partial\theta} &= (r\cos\theta\cos\phi,\; r\cos\theta\sin\phi,\; -r\sin\theta), \\
\dfrac{\partial\mathbf{r}}{\partial\phi} &= (-r\sin\theta\sin\phi,\; r\sin\theta\cos\phi,\; 0).
\end{align*}

\textbf{Step 2: Norms (scale factors) and mutual dot products.}
- $h_r = \sqrt{\sin^2\theta(\cos^2\phi + \sin^2\phi) + \cos^2\theta} = 1$;
- $h_\theta = r\sqrt{\cos^2\theta(\cos^2\phi + \sin^2\phi) + \sin^2\theta} = r$;
- $h_\phi = r\sin\theta\sqrt{\sin^2\phi + \cos^2\phi} = r\sin\theta$.
Checking dot products: $\hat{\mathbf{e}}_r\cdot\hat{\mathbf{e}}_\theta = \sin\theta\cos\theta - \sin\theta\cos\theta = 0$, $\hat{\mathbf{e}}_r\cdot\hat{\mathbf{e}}_\phi = 0$, and $\hat{\mathbf{e}}_\theta\cdot\hat{\mathbf{e}}_\phi = 0$.

\textbf{Step 3: Right-handedness check.}
$\hat{\mathbf{e}}_r\times\hat{\mathbf{e}}_\theta$ has $x$-component $-\sin^2\theta\sin\phi - \cos^2\theta\sin\phi = -\sin\phi$, $y$-component $\cos^2\theta\cos\phi + \sin^2\theta\cos\phi = \cos\phi$, and $z$-component $\sin\theta\cos\theta\sin\phi\cos\phi - \sin\theta\cos\theta\sin\phi\cos\phi = 0$, matching $\hat{\mathbf{e}}_\phi = (-\sin\phi, \cos\phi, 0)$.`,
          },
          {
            id: 'ex-7-5-2',
            number: 'Example 7.5.2',
            title: String.raw`Verifying Hydrogen $2p_z$ and $3d_{z^2}$ Angular Eigenvalues in Spherical Coordinates`,
            promptTex: String.raw`Using the spherical angular Laplacian operator
$$\Lambda = \dfrac{1}{\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial}{\partial\theta}\right) + \dfrac{1}{\sin^2\theta}\dfrac{\partial^2}{\partial\phi^2},$$
prove explicitly that $Y_1^0 \propto \cos\theta$ ($p_z$ orbital) and $Y_2^0 \propto (3\cos^2\theta - 1)$ ($d_{z^2}$ orbital) satisfy $\Lambda Y_l^0 = -l(l+1)Y_l^0$ with $l = 1$ and $l = 2$, respectively.`,
            stepsNote: String.raw`Notice that $\partial_\phi Y_l^0 = 0$, so only the $\theta$-derivative term acts here.`,
            solutionTex: String.raw`\textbf{Case 1: $p_z$ angular factor $f_1(\theta) = \cos\theta$.}
$$\dfrac{\partial f_1}{\partial\theta} = -\sin\theta \implies \Lambda(\cos\theta) = \dfrac{1}{\sin\theta}\dfrac{\partial}{\partial\theta}(-\sin^2\theta) = \dfrac{-2\sin\theta\cos\theta}{\sin\theta} = -2\cos\theta = -1(1+1)f_1.$$

\textbf{Case 2: $d_{z^2}$ angular factor $f_2(\theta) = 3\cos^2\theta - 1$.}
First differentiate: $\dfrac{\partial f_2}{\partial\theta} = -6\cos\theta\sin\theta$, so $\sin\theta\dfrac{\partial f_2}{\partial\theta} = -6\cos\theta\sin^2\theta$. Differentiating again using the product rule:
$$\dfrac{\partial}{\partial\theta}\bigl(-6\cos\theta\sin^2\theta\bigr) = 6\sin^3\theta - 12\cos^2\theta\sin\theta = \sin\theta\bigl[6(1 - \cos^2\theta) - 12\cos^2\theta\bigr] = \sin\theta(6 - 18\cos^2\theta).$$
Dividing by $\sin\theta$ gives:
$$\Lambda(3\cos^2\theta - 1) = 6 - 18\cos^2\theta = -6(3\cos^2\theta - 1) = -2(2+1)f_2.$$`,
          },
          {
            id: 'ex-7-5-3',
            number: 'Example 7.5.3',
            title: String.raw`Divergence and Curl of an Azimuthal Vortex in Cylindrical Coordinates`,
            promptTex: String.raw`Consider the infinite-wire magnetic field $\mathbf{B}(r, \theta, z) = \dfrac{\mu_0 I}{2\pi r}\hat{\mathbf{e}}_\theta$ ($r > 0$) in cylindrical coordinates $(r, \theta, z)$ with $(h_r, h_\theta, h_z) = (1, r, 1)$. Compute $\nabla\cdot\mathbf{B}$ and $\nabla\times\mathbf{B}$ directly from the curvilinear scale-factor formulas.`,
            solutionTex: String.raw`Here $B_r = 0$, $B_\theta = \dfrac{\mu_0 I}{2\pi r}$, $B_z = 0$, and $h_1 h_2 h_3 = r$.

\textbf{Divergence:}
$$\nabla\cdot\mathbf{B} = \dfrac{1}{r}\left[\dfrac{\partial}{\partial r}(r\cdot 0) + \dfrac{\partial}{\partial\theta}\left(1\cdot\dfrac{\mu_0 I}{2\pi r}\right) + \dfrac{\partial}{\partial z}(r\cdot 0)\right] = 0.$$

\textbf{Curl:}
$$\nabla\times\mathbf{B} = \dfrac{1}{r}\det\begin{bmatrix} \hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & r\cdot\dfrac{\mu_0 I}{2\pi r} & 0 \end{bmatrix} = \dfrac{1}{r}\det\begin{bmatrix} \hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & \dfrac{\mu_0 I}{2\pi} & 0 \end{bmatrix} = \mathbf{0} \quad (r > 0),$$
because $h_\theta B_\theta = r\cdot\dfrac{\mu_0 I}{2\pi r} = \dfrac{\mu_0 I}{2\pi}$ is constant! This cleanly recovers Example 7.3.2 in cylindrical coordinates.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-7-5-1',
            number: '7.5.1',
            title: String.raw`Scale Factors of Parabolic Cylindrical Coordinates`,
            difficulty: 'Foundational',
            promptTex: String.raw`Parabolic cylindrical coordinates $(u, v, z)$ are defined by $x = \dfrac{1}{2}(u^2 - v^2)$, $y = u v$, $z = z$ ($u > 0$). Prove that the coordinate system is orthogonal, compute the Lamé scale factors $(h_u, h_v, h_z)$, and write the Laplacian $\nabla^2\psi$ in $(u, v, z)$ coordinates.`,
            hintTex: String.raw`Use $h_u = \|\partial_u\mathbf{r}\| = \sqrt{u^2 + v^2}$ and check $\partial_u\mathbf{r}\cdot\partial_v\mathbf{r} = 0$.`,
            solutionTex: String.raw`The tangent vectors are $\partial_u\mathbf{r} = (u, v, 0)$, $\partial_v\mathbf{r} = (-v, u, 0)$, $\partial_z\mathbf{r} = (0, 0, 1)$, which are pairwise orthogonal ($\partial_u\mathbf{r}\cdot\partial_v\mathbf{r} = -uv + uv = 0$). Their norms give:
$$h_u = h_v = \sqrt{u^2 + v^2}, \qquad h_z = 1, \qquad h_u h_v h_z = u^2 + v^2.$$
Substituting into the general curvilinear Laplacian (noting $h_v h_z / h_u = 1$ and $h_u h_z / h_v = 1$):
$$\nabla^2\psi = \dfrac{1}{u^2 + v^2}\left(\dfrac{\partial^2\psi}{\partial u^2} + \dfrac{\partial^2\psi}{\partial v^2}\right) + \dfrac{\partial^2\psi}{\partial z^2}.$$`,
          },
          {
            id: 'prob-7-5-2',
            number: '7.5.2',
            title: String.raw`Radial Divergence and Curl in Spherical Coordinates`,
            difficulty: 'Standard',
            promptTex: String.raw`Given $\mathbf{F} = r^k\hat{\mathbf{e}}_r$ in spherical coordinates $(r, \theta, \phi)$, compute $\nabla\cdot\mathbf{F}$ and $\nabla\times\mathbf{F}$ using $(h_r, h_\theta, h_\phi) = (1, r, r\sin\theta)$, and identify the exponent $k$ for which $\nabla\cdot\mathbf{F} = 0$ ($r > 0$).`,
            solutionTex: String.raw`With $F_r = r^k$, $F_\theta = F_\phi = 0$, $h_1 h_2 h_3 = r^2\sin\theta$, and $h_2 h_3 = r^2\sin\theta$:
$$\nabla\cdot\mathbf{F} = \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial r}\bigl(r^2\sin\theta\cdot r^k\bigr) = \dfrac{1}{r^2}\dfrac{d}{dr}(r^{k+2}) = (k + 2)r^{k-1}.$$
This vanishes for $k = -2$ (the Coulomb inverse-square field $\hat{\mathbf{e}}_r / r^2$!).
In the curl determinant, only row 3 column 1 ($h_r F_r = r^k$) is nonzero, and since $\partial_\theta(r^k) = \partial_\phi(r^k) = 0$, $\nabla\times\mathbf{F} = \mathbf{0}$ identically.`,
          },
          {
            id: 'prob-7-5-3',
            number: '7.5.3',
            title: String.raw`Toroidal / Solenoidal Field Curl in Cylindrical Coordinates`,
            difficulty: 'Standard',
            promptTex: String.raw`For the swirl flow $\mathbf{v} = \omega r\,\hat{\mathbf{e}}_\theta$ (rigid rotation at angular velocity $\omega\hat{\mathbf{k}}$), compute $\nabla\cdot\mathbf{v}$ and $\nabla\times\mathbf{v}$ in cylindrical coordinates $(r, \theta, z)$.`,
            solutionTex: String.raw`Here $v_r = 0$, $v_\theta = \omega r$, $v_z = 0$, and $h_\theta = r$, so $h_\theta v_\theta = \omega r^2$.
- $\nabla\cdot\mathbf{v} = \dfrac{1}{r}\partial_\theta(\omega r) = 0$.
- $\nabla\times\mathbf{v} = \dfrac{1}{r}\det\begin{bmatrix}\hat{\mathbf{e}}_r & r\hat{\mathbf{e}}_\theta & \hat{\mathbf{e}}_z \\ \partial_r & \partial_\theta & \partial_z \\ 0 & \omega r^2 & 0\end{bmatrix} = \dfrac{1}{r}\dfrac{\partial}{\partial r}(\omega r^2)\,\hat{\mathbf{e}}_z = 2\omega\,\hat{\mathbf{e}}_z$.`,
          },
          {
            id: 'prob-7-5-4',
            number: '7.5.4',
            title: String.raw`Ground-State Hydrogen Atom $1s$ Schrödinger Verification`,
            difficulty: 'Derivation',
            promptTex: String.raw`Verify using the spherical Laplacian $\nabla^2\psi = \dfrac{1}{r^2}\dfrac{d}{dr}\!\left(r^2\dfrac{d\psi}{dr}\right)$ (for spherically symmetric states) that the hydrogen $1s$ wavefunction $\psi_{1s}(r) = C\,e^{-r/a_0}$ satisfies
$$-\dfrac{\hbar^2}{2\mu}\nabla^2\psi_{1s} - \dfrac{e^2}{4\pi\varepsilon_0 r}\psi_{1s} = E_1\psi_{1s}$$
for $r > 0$, provided $a_0 = \dfrac{4\pi\varepsilon_0 \hbar^2}{\mu e^2}$ and $E_1 = -\dfrac{\hbar^2}{2\mu a_0^2}$.`,
            solutionTex: String.raw`Compute the radial Laplacian of $\psi_{1s}(r) = C e^{-r/a_0}$:
$$\dfrac{d\psi_{1s}}{dr} = -\dfrac{1}{a_0}\psi_{1s} \implies \dfrac{d}{dr}\left(r^2\dfrac{d\psi_{1s}}{dr}\right) = -\dfrac{1}{a_0}\left(2r - \dfrac{r^2}{a_0}\right)\psi_{1s}.$$
Dividing by $r^2$ gives:
$$\nabla^2\psi_{1s} = \left(\dfrac{1}{a_0^2} - \dfrac{2}{a_0 r}\right)\psi_{1s}.$$
Multiplying by $-\dfrac{\hbar^2}{2\mu}$ and adding the Coulomb potential energy $-\dfrac{e^2}{4\pi\varepsilon_0 r}\psi_{1s}$:
$$\hat{H}\psi_{1s} = \left[-\dfrac{\hbar^2}{2\mu a_0^2} + \left(\dfrac{\hbar^2}{\mu a_0} - \dfrac{e^2}{4\pi\varepsilon_0}\right)\dfrac{1}{r}\right]\psi_{1s}.$$
Substituting $a_0 = \dfrac{4\pi\varepsilon_0\hbar^2}{\mu e^2}$ cancels the $1/r$ singularity coefficient identically to zero, leaving $\hat{H}\psi_{1s} = -\dfrac{\hbar^2}{2\mu a_0^2}\psi_{1s} = E_1\psi_{1s}$!`,
          },
        ],
        formulaSheet: [
          {
            name: 'Lamé Scale Factors & Volume Element',
            formulaTex: String.raw`\displaystyle h_i = \left\|\dfrac{\partial\mathbf{r}}{\partial q_i}\right\|, \qquad ds^2 = \sum_{i=1}^3 h_i^2\,dq_i^2, \qquad dV = h_1 h_2 h_3\,dq_1\,dq_2\,dq_3`,
            conditionNote: String.raw`Cylindrical $(1, r, 1)$; Spherical $(1, r, r\sin\theta)$`,
          },
          {
            name: 'Curvilinear Gradient & Divergence',
            formulaTex: String.raw`\displaystyle \nabla\psi = \sum_{i=1}^3 \dfrac{1}{h_i}\dfrac{\partial\psi}{\partial q_i}\hat{\mathbf{e}}_i, \qquad \nabla\cdot\mathbf{F} = \dfrac{1}{h_1 h_2 h_3}\sum_{\mathrm{cyc}} \dfrac{\partial}{\partial q_1}(h_2 h_3 F_1)`,
            conditionNote: String.raw`Derived directly from $d\psi = \nabla\psi\cdot d\mathbf{r}$ and Gauss's Divergence Theorem`,
          },
          {
            name: 'Curvilinear Curl Determinant',
            formulaTex: String.raw`\displaystyle \nabla\times\mathbf{F} = \dfrac{1}{h_1 h_2 h_3}\det\begin{bmatrix} h_1\hat{\mathbf{e}}_1 & h_2\hat{\mathbf{e}}_2 & h_3\hat{\mathbf{e}}_3 \\ \partial_{q_1} & \partial_{q_2} & \partial_{q_3} \\ h_1 F_1 & h_2 F_2 & h_3 F_3 \end{bmatrix}`,
            conditionNote: String.raw`Be sure $h_i$ multiplies both the top basis row AND the bottom component row`,
          },
          {
            name: 'Spherical Laplacian',
            formulaTex: String.raw`\displaystyle \nabla^2\psi = \dfrac{1}{r^2}\partial_r(r^2\partial_r\psi) + \dfrac{1}{r^2\sin\theta}\partial_\theta(\sin\theta\,\partial_\theta\psi) + \dfrac{1}{r^2\sin^2\theta}\partial_\phi^2\psi`,
            conditionNote: String.raw`Separates radial motion from angular spherical harmonics $Y_l^m(\theta, \phi)$`,
          },
          {
            name: 'Cylindrical Laplacian',
            formulaTex: String.raw`\displaystyle \nabla^2\psi = \dfrac{1}{r}\partial_r(r\partial_r\psi) + \dfrac{1}{r^2}\partial_\theta^2\psi + \partial_z^2\psi`,
            conditionNote: String.raw`Governs Bessel wavefunctions, coaxial fields, and cylindrical diffusion`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating the spherical Laplacian as $\partial_r^2\psi + r^{-2}\partial_\theta^2\psi + (r\sin\theta)^{-2}\partial_\phi^2\psi$ without the curvature metric terms $\dfrac{2}{r}\partial_r\psi$ and $\dfrac{\cot\theta}{r^2}\partial_\theta\psi$.`,
          String.raw`Omitting the scale factors $h_i$ inside the bottom row $(h_1 F_1, h_2 F_2, h_3 F_3)$ when taking the curvilinear curl determinant.`,
          String.raw`Treating $\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta, \hat{\mathbf{e}}_\phi$ as spatially constant unit vectors when differentiating a vector field directly.`,
          String.raw`Forgetting the $1/r$ and $1/(r\sin\theta)$ denominators in the angular components of $\nabla\psi$ (remember $\nabla\psi$ must have units of field per unit length!).`,
        ],
      },
    ],
  };

export default chapter;
