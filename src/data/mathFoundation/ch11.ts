import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 11,
    title: 'Tensor Analysis',
    subtitle: 'Index notation, Cartesian transformations, general metrics, covariant derivatives, and curved-space tensors.',
    sections: [
      {
        id: '11-1',
        chapterNumber: 11,
        sectionCode: '11.1',
        title: 'Index Notation, Einstein Summation, Kronecker Delta, and Levi-Civita Symbol',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-4', '7-1'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals & Angular Momentum',
            context: 'Compact derivation of spherical-harmonic angular momentum commutators [L_i, L_j] = i*hbar*epsilon_{ijk} L_k.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals & Symmetry',
            context: 'Orthogonal projections, antisymmetric fermion determinants, and spin-orbit cross-product couplings.',
          },
        ],
        learningObjectives: [
          String.raw`Distinguish free indices from summed dummy indices and enforce index balance across tensor equations.`,
          String.raw`Decompose any rank-2 array into orthogonal symmetric and antisymmetric parts and prove $S_{ij}A_{ij} = 0$.`,
          String.raw`Express dot products, cross products, and $3\times 3$ determinants using $\delta_{ij}$ and $\varepsilon_{ijk}$.`,
          String.raw`Apply the $\varepsilon$-$\delta$ contraction identity to prove multi-cross vector and operator identities rapidly.`,
        ],
        overviewTex: String.raw`Vector and matrix notation works smoothly up to two indices, but physics and physical chemistry routinely require rank-3 and rank-4 objects (such as piezoelectricity, hyperpolarizability, elastic stiffness, and angular momentum commutators) plus arbitrary curvilinear coordinates. **Index notation** replaces coordinate-dependent arrow pictures with unambiguous scalar component equations governed by two universal symbols: the **Kronecker delta** $\delta_{ij}$ and the **Levi-Civita permutation symbol** $\varepsilon_{ijk}$.

Once you master index bookkeeping and the fundamental $\varepsilon$-$\delta$ contraction identity, vector calculus proofs (such as $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$ or $\nabla\times(\nabla\times\mathbf{A})$) reduce from pages of component algebra to three clean lines.`,
        lectureBlocks: [
          {
            id: '11-1-einstein-delta',
            heading: 'Einstein Summation Convention, Index Discipline, and Kronecker Delta',
            bodyTex: String.raw`In **Einstein summation convention**, any index appearing **twice** in a single product term (a **dummy index**) is automatically summed over $\{1, 2, 3\}$ (or $1 \dots n$):
$$v_i w_i \equiv \sum_{i=1}^3 v_i w_i = \mathbf{v}\cdot\mathbf{w}, \qquad A_{ij}v_j \equiv \sum_{j=1}^3 A_{ij}v_j = (A\mathbf{v})_i.$$
Three strict bookkeeping rules prevent almost every index error:
\begin{enumerate}
  \item \textbf{Free indices} appear \emph{once} in every additive term and must match identically on both sides of an equality (for example, $C_{ik} = A_{ij}B_{jk}$ has free indices $i, k$).
  \item \textbf{Dummy indices} appear \emph{exactly twice} in a term and may be renamed freely ($A_{ij}v_j = A_{ik}v_k$), provided the new name does not collide with another index in that term.
  \item \textbf{Never triple an index} in one term (expressions like $A_{ii}v_i$ are illegal unless an explicit $\sum$ is restored).
\end{enumerate}

The **Kronecker delta** represents the identity matrix in index form:
$$\delta_{ij} = \begin{cases} 1, & i = j, \\ 0, & i \neq j. \end{cases}$$
Its two workhorse properties are **trace** ($\delta_{ii} = 1 + 1 + 1 = 3$ in $\mathbb{R}^3$) and **index substitution (sifting)**:
$$\delta_{ij}v_j = v_i, \qquad \delta_{ij}T_{jk} = T_{ik}, \qquad \delta_{ij}\delta_{jk} = \delta_{ik}.$$

Any rank-2 array $T_{ij}$ splits uniquely into a **symmetric part** $S_{ij}$ and an **antisymmetric (skew) part** $A_{ij}$:
$$T_{ij} = \underbrace{\dfrac{1}{2}(T_{ij} + T_{ji})}_{S_{ij} = S_{ji}} + \underbrace{\dfrac{1}{2}(T_{ij} - T_{ji})}_{A_{ij} = -A_{ji}}.$$
Because swapping dummy indices leaves a full double sum unchanged, any full contraction between a symmetric tensor and an antisymmetric tensor vanishes identically:
$$S_{ij}A_{ij} = S_{ji}A_{ji} = S_{ij}(-A_{ij}) = -S_{ij}A_{ij} \implies S_{ij}A_{ij} = 0.$$`,
          },
          {
            id: '11-1-levi-civita',
            heading: 'The Levi-Civita Symbol, Cross Products, and Determinants',
            bodyTex: String.raw`In right-handed 3D space, the totally antisymmetric **Levi-Civita symbol** $\varepsilon_{ijk}$ encodes cyclic orientation:
$$\varepsilon_{ijk} = \begin{cases} +1, & (i,j,k) \text{ is an even permutation of } (1,2,3): (123),(231),(312), \\ -1, & (i,j,k) \text{ is an odd permutation of } (1,2,3): (321),(213),(132), \\ 0, & \text{any two indices are equal}. \end{cases}$$
Rotating indices cyclically preserves sign ($\varepsilon_{ijk} = \varepsilon_{jki} = \varepsilon_{kij}$), while swapping any two adjacent indices flips sign ($\varepsilon_{ijk} = -\varepsilon_{ikj}$).

With orthonormal basis vectors $\hat{\mathbf{e}}_1, \hat{\mathbf{e}}_2, \hat{\mathbf{e}}_3$ ($\hat{\mathbf{e}}_j \times \hat{\mathbf{e}}_k = \varepsilon_{ijk}\hat{\mathbf{e}}_i$), every 3D cross product, scalar triple product, and determinant becomes algebraic:
$$(\mathbf{a}\times\mathbf{b})_i = \varepsilon_{ijk}a_j b_k, \qquad \mathbf{a}\cdot(\mathbf{b}\times\mathbf{c}) = \varepsilon_{ijk}a_i b_j c_k,$$
$$\det M = \varepsilon_{ijk}M_{1i}M_{2j}M_{3k} = \varepsilon_{ijk}M_{i1}M_{j2}M_{k3}, \qquad (\nabla\times\mathbf{F})_i = \varepsilon_{ijk}\partial_j F_k.$$`,
          },
          {
            id: '11-1-contractions',
            heading: 'Contracted Epsilon–Delta Identities and Operator Proofs',
            bodyTex: String.raw`Whenever two Levi-Civita symbols share one or more summed indices, the **contracted $\varepsilon$-$\delta$ identity** converts them directly into Kronecker deltas:
$$\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}.$$
One quick mnemonic is **"first-first times second-second minus outer-inner"** once the shared index $i$ is cycled to the front of both $\varepsilon$ factors. Contracting further pairs yields two immediate corollaries in $\mathbb{R}^3$:
\begin{itemize}
  \item \textbf{Two summed indices:} $\varepsilon_{ijk}\varepsilon_{ijn} = \delta_{jj}\delta_{kn} - \delta_{jn}\delta_{kj} = 3\delta_{kn} - \delta_{kn} = 2\delta_{kn}$.
  \item \textbf{All three summed indices:} $\varepsilon_{ijk}\varepsilon_{ijk} = 2\delta_{kk} = 2(3) = 6$ (the number of non-zero permutations of $(1,2,3)$).
\end{itemize}
For uncontracted products, $\varepsilon_{ijk}\varepsilon_{pqr} = \det\begin{pmatrix} \delta_{ip} & \delta_{iq} & \delta_{ir} \\ \delta_{jp} & \delta_{jq} & \delta_{jr} \\ \delta_{kp} & \delta_{kq} & \delta_{kr} \end{pmatrix}$. Notice that differentiating products with $\partial_j = \dfrac{\partial}{\partial x_j}$ obeys the exact same product rule inside index notation, making vector-calculus identities like $\nabla\times(\nabla\times\mathbf{A})$ effortless.`,
          },
        ],
        visualId: 'tensor-index-notation',
        workedExamples: [
          {
            id: 'ex-11-1-1',
            number: 'Example 11.1.1',
            title: String.raw`Deriving the BAC-CAB and Jacobi Vector Identities via Index Contraction`,
            promptTex: String.raw`Use $\varepsilon$-$\delta$ identities to prove (a) $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}$, and (b) the Jacobi identity $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) + \mathbf{b}\times(\mathbf{c}\times\mathbf{a}) + \mathbf{c}\times(\mathbf{a}\times\mathbf{b}) = \mathbf{0}$.`,
            stepsNote: String.raw`Write the outer cross product first, cycle the shared index to the first slot of each $\varepsilon$, and sift with $\delta$.`,
            solutionTex: String.raw`\textbf{(a)} Write the $i$-th component of $\mathbf{a}\times(\mathbf{b}\times\mathbf{c})$:
$$\bigl[\mathbf{a}\times(\mathbf{b}\times\mathbf{c})\bigr]_i = \varepsilon_{ijk}a_j(\mathbf{b}\times\mathbf{c})_k = \varepsilon_{ijk}a_j\varepsilon_{klm}b_l c_m.$$
Cycle $k$ to the front of the first symbol ($\varepsilon_{ijk} = \varepsilon_{kij}$):
$$\varepsilon_{kij}\varepsilon_{klm}a_j b_l c_m = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})a_j b_l c_m = a_m b_i c_m - a_l b_l c_i = (\mathbf{a}\cdot\mathbf{c})b_i - (\mathbf{a}\cdot\mathbf{b})c_i.$$
Since this holds for every $i \in \{1, 2, 3\}$, $\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c}$.

\textbf{(b)} Cyclic permutation of $(\mathbf{a}, \mathbf{b}, \mathbf{c})$ gives:
$$\mathbf{a}\times(\mathbf{b}\times\mathbf{c}) = (\mathbf{a}\cdot\mathbf{c})\mathbf{b} - (\mathbf{a}\cdot\mathbf{b})\mathbf{c},$$
$$\mathbf{b}\times(\mathbf{c}\times\mathbf{a}) = (\mathbf{b}\cdot\mathbf{a})\mathbf{c} - (\mathbf{b}\cdot\mathbf{c})\mathbf{a},$$
$$\mathbf{c}\times(\mathbf{a}\times\mathbf{b}) = (\mathbf{c}\cdot\mathbf{b})\mathbf{a} - (\mathbf{c}\cdot\mathbf{a})\mathbf{b}.$$
Adding the three equations cancels every term pairwise by dot-product symmetry, yielding $\mathbf{0}$.`,
          },
          {
            id: 'ex-11-1-2',
            number: 'Example 11.1.2',
            title: String.raw`Velocity-Gradient Decomposition into Strain Rate and Vorticity`,
            promptTex: String.raw`In fluid mechanics and polymer rheology, the velocity-gradient tensor is $L_{ij} = \partial_j v_i$. Decompose $L_{ij}$ into symmetric rate-of-strain $D_{ij}$ and antisymmetric spin $W_{ij}$, show $D_{ij}W_{ij} = 0$, and express $W_{ij}$ in terms of the vorticity vector $\boldsymbol{\omega} = \nabla\times\mathbf{v}$.`,
            solutionTex: String.raw`Split $L_{ij}$ into symmetric and antisymmetric parts:
$$D_{ij} = \dfrac{1}{2}(\partial_j v_i + \partial_i v_j), \qquad W_{ij} = \dfrac{1}{2}(\partial_j v_i - \partial_i v_j).$$
Because $D_{ij} = D_{ji}$ and $W_{ij} = -W_{ji}$, relabeling dummy indices $(i \leftrightarrow j)$ gives
$$D_{ij}W_{ij} = D_{ji}W_{ji} = -D_{ij}W_{ij} \implies D_{ij}W_{ij} = 0.$$
Thus pure rigid rotation contributes zero dissipative viscous heating $2\eta D_{ij}D_{ij}$.

To link $W_{ij}$ with $\omega_k = (\nabla\times\mathbf{v})_k = \varepsilon_{klm}\partial_l v_m$, evaluate $-\dfrac{1}{2}\varepsilon_{ijk}\omega_k$:
$$-\dfrac{1}{2}\varepsilon_{ijk}\omega_k = -\dfrac{1}{2}\varepsilon_{kij}\varepsilon_{klm}\partial_l v_m = -\dfrac{1}{2}(\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\partial_l v_m = \dfrac{1}{2}(\partial_j v_i - \partial_i v_j) = W_{ij}.$$
Consequently, the spin action on any vector $\mathbf{u}$ is $(W\mathbf{u})_i = W_{ij}u_j = -\dfrac{1}{2}\varepsilon_{ijk}\omega_k u_j = \dfrac{1}{2}\varepsilon_{ikj}\omega_k u_j = \dfrac{1}{2}(\boldsymbol{\omega}\times\mathbf{u})_i$.`,
          },
          {
            id: 'ex-11-1-3',
            number: 'Example 11.1.3',
            title: String.raw`Curl-of-Curl Identity and Quantum Angular Momentum Commutator`,
            promptTex: String.raw`Using index notation, (a) prove $\nabla\times(\nabla\times\mathbf{A}) = \nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}$, and (b) verify $[\hat{L}_i, \hat{L}_j] = i\hbar\varepsilon_{ijk}\hat{L}_k$ from $\hat{L}_i = \varepsilon_{ijk}\hat{x}_j\hat{p}_k$ and $[\hat{x}_a, \hat{p}_b] = i\hbar\delta_{ab}$.`,
            solutionTex: String.raw`\textbf{(a)} Assuming smooth $\mathbf{A}$ so partial derivatives commute ($\partial_j\partial_l = \partial_l\partial_j$):
$$\bigl[\nabla\times(\nabla\times\mathbf{A})\bigr]_i = \varepsilon_{ijk}\partial_j(\varepsilon_{klm}\partial_l A_m) = \varepsilon_{kij}\varepsilon_{klm}\partial_j\partial_l A_m = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\partial_j\partial_l A_m = \partial_i(\partial_j A_j) - \partial_j\partial_j A_i,$$
which is precisely $\bigl[\nabla(\nabla\cdot\mathbf{A}) - \nabla^2\mathbf{A}\bigr]_i$.

\textbf{(b)} Using the commutator identity $[AB, CD] = A[B,C]D + C[A,D]B$ when $[A,C] = [B,D] = 0$:
$$[\hat{L}_i, \hat{L}_j] = \varepsilon_{iab}\varepsilon_{jcd}[\hat{x}_a\hat{p}_b, \hat{x}_c\hat{p}_d] = \varepsilon_{iab}\varepsilon_{jcd}\bigl(-i\hbar\delta_{bc}\hat{x}_a\hat{p}_d + i\hbar\delta_{ad}\hat{x}_c\hat{p}_b\bigr).$$
Contracting $\delta_{bc}$ and $\delta_{ad}$ separately:
$$\text{Term 1} = i\hbar\varepsilon_{bia}\varepsilon_{bjd}\hat{x}_a\hat{p}_d = i\hbar(\delta_{ij}\delta_{ad} - \delta_{id}\delta_{aj})\hat{x}_a\hat{p}_d = i\hbar\bigl(\delta_{ij}\hat{x}_a\hat{p}_a - \hat{x}_j\hat{p}_i\bigr),$$
$$\text{Term 2} = -i\hbar\varepsilon_{aib}\varepsilon_{ajc}\hat{x}_c\hat{p}_b = -i\hbar(\delta_{ij}\delta_{bc} - \delta_{ic}\delta_{bj})\hat{x}_c\hat{p}_b = -i\hbar\bigl(\delta_{ij}\hat{x}_b\hat{p}_b - \hat{x}_i\hat{p}_j\bigr).$$
The $\delta_{ij}\hat{x}_a\hat{p}_a$ pieces cancel, leaving
$$[\hat{L}_i, \hat{L}_j] = i\hbar(\hat{x}_i\hat{p}_j - \hat{x}_j\hat{p}_i) = i\hbar(\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\hat{x}_l\hat{p}_m = i\hbar\varepsilon_{kij}\varepsilon_{klm}\hat{x}_l\hat{p}_m = i\hbar\varepsilon_{ijk}\hat{L}_k.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-1-1',
            number: '11.1',
            title: 'Basic Index Contractions in 3D',
            difficulty: 'Foundational',
            promptTex: String.raw`Evaluate and simplify each expression in $\mathbb{R}^3$: (a) $\delta_{ij}\delta_{jk}\delta_{ki}$, (b) $\varepsilon_{ijk}\delta_{jk}$, (c) $\varepsilon_{ijk}\varepsilon_{pjk}v_i w_p$, and (d) $(T_{ij} - T_{ji})\delta_{ij}$.`,
            hintTex: String.raw`Use symmetry of $\delta_{jk}$ against antisymmetry of $\varepsilon_{ijk}$, and cycle $i$ or $(j,k)$ in (c).`,
            solutionTex: String.raw`\begin{itemize}
  \item \textbf{(a)} $\delta_{ij}\delta_{jk}\delta_{ki} = \delta_{ik}\delta_{ki} = \delta_{ii} = 3$.
  \item \textbf{(b)} $\varepsilon_{ijk}$ is antisymmetric in $(j,k)$ while $\delta_{jk}$ is symmetric, so $\varepsilon_{ijk}\delta_{jk} = \varepsilon_{ijj} = 0$.
  \item \textbf{(c)} $\varepsilon_{ijk}\varepsilon_{pjk} = \varepsilon_{jki}\varepsilon_{jkp} = 2\delta_{ip}$, so $\varepsilon_{ijk}\varepsilon_{pjk}v_i w_p = 2\delta_{ip}v_i w_p = 2\mathbf{v}\cdot\mathbf{w}$.
  \item \textbf{(d)} $(T_{ij} - T_{ji})\delta_{ij} = T_{ii} - T_{ii} = 0$.
\end{itemize}`,
          },
          {
            id: 'prob-11-1-2',
            number: '11.2',
            title: 'Permutation Formula for the $3\\times 3$ Determinant',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $A$ be any $3\times 3$ matrix. Define $D_{pqr} = \varepsilon_{ijk}A_{pi}A_{qj}A_{rk}$. Prove that $D_{pqr} = (\det A)\,\varepsilon_{pqr}$.`,
            hintTex: String.raw`Check what happens to $D_{pqr}$ when any two indices among $(p,q,r)$ are swapped, then evaluate $D_{123}$.`,
            solutionTex: String.raw`Swapping $p \leftrightarrow q$ and relabeling dummy indices $i \leftrightarrow j$:
$$D_{qpr} = \varepsilon_{ijk}A_{qi}A_{pj}A_{rk} = \varepsilon_{jik}A_{qj}A_{pi}A_{rk} = -\varepsilon_{ijk}A_{pi}A_{qj}A_{rk} = -D_{pqr}.$$
The same sign reversal holds for swapping $(q,r)$ or $(p,r)$, so $D_{pqr}$ is totally antisymmetric in $(p,q,r)$. In 3 dimensions, every totally antisymmetric array of three indices is a scalar multiple of $\varepsilon_{pqr}$: $D_{pqr} = c\,\varepsilon_{pqr}$. Setting $(p,q,r) = (1,2,3)$ gives $c = D_{123} = \varepsilon_{ijk}A_{1i}A_{2j}A_{3k} = \det A$, proving $\varepsilon_{ijk}A_{pi}A_{qj}A_{rk} = (\det A)\varepsilon_{pqr}$.`,
          },
          {
            id: 'prob-11-1-3',
            number: '11.3',
            title: 'Inverting the Dual Axial Vector of an Antisymmetric Matrix',
            difficulty: 'Standard',
            promptTex: String.raw`Suppose $A_{ij} = -\varepsilon_{ijk}\omega_k$ in $\mathbb{R}^3$. Invert this relation to express $\omega_k$ directly in terms of $A_{ij}$, and verify that $(A\mathbf{u})_i = (\boldsymbol{\omega}\times\mathbf{u})_i$ for any vector $\mathbf{u}$.`,
            hintTex: String.raw`Multiply both sides by $\varepsilon_{ijm}$ and apply the double-contraction identity $\varepsilon_{ijm}\varepsilon_{ijk} = 2\delta_{mk}$.`,
            solutionTex: String.raw`Contracting with $\varepsilon_{ijm}$:
$$\varepsilon_{ijm}A_{ij} = -\varepsilon_{ijm}\varepsilon_{ijk}\omega_k = -2\delta_{mk}\omega_k = -2\omega_m \implies \omega_m = -\dfrac{1}{2}\varepsilon_{ijm}A_{ij}.$$
For any vector $\mathbf{u}$,
$$(A\mathbf{u})_i = A_{ij}u_j = -\varepsilon_{ijk}\omega_k u_j = \varepsilon_{ikj}\omega_k u_j = (\boldsymbol{\omega}\times\mathbf{u})_i.$$
For example, if $A = \begin{pmatrix} 0 & -3 & 2 \\ 3 & 0 & -1 \\ -2 & 1 & 0 \end{pmatrix}$, then $\omega_1 = -\dfrac{1}{2}(A_{23} - A_{32}) = 1$, $\omega_2 = 2$, $\omega_3 = 3$.`,
          },
          {
            id: 'prob-11-1-4',
            number: '11.4',
            title: 'Divergence and Curl of a Cross Product',
            difficulty: 'Standard',
            promptTex: String.raw`Using index notation and the product rule, prove both identities for smooth 3D vector fields $\mathbf{u}, \mathbf{v}$:
$$\nabla\cdot(\mathbf{u}\times\mathbf{v}) = \mathbf{v}\cdot(\nabla\times\mathbf{u}) - \mathbf{u}\cdot(\nabla\times\mathbf{v}),$$
$$\nabla\times(\mathbf{u}\times\mathbf{v}) = \mathbf{u}(\nabla\cdot\mathbf{v}) - \mathbf{v}(\nabla\cdot\mathbf{u}) + (\mathbf{v}\cdot\nabla)\mathbf{u} - (\mathbf{u}\cdot\nabla)\mathbf{v}.$$`,
            hintTex: String.raw`Apply $\partial_i$ to $\varepsilon_{ijk}u_j v_k$ for the divergence, and expand $\varepsilon_{ijk}\partial_j(\varepsilon_{klm}u_l v_m)$ for the curl.`,
            solutionTex: String.raw`\textbf{Divergence:}
$$\nabla\cdot(\mathbf{u}\times\mathbf{v}) = \partial_i(\varepsilon_{ijk}u_j v_k) = v_k(\varepsilon_{kij}\partial_i u_j) - u_j(\varepsilon_{jik}\partial_i v_k) = \mathbf{v}\cdot(\nabla\times\mathbf{u}) - \mathbf{u}\cdot(\nabla\times\mathbf{v}).$$
\textbf{Curl:} Cycling $k$ to the front ($\varepsilon_{ijk} = \varepsilon_{kij}$):
$$\bigl[\nabla\times(\mathbf{u}\times\mathbf{v})\bigr]_i = \varepsilon_{kij}\varepsilon_{klm}\partial_j(u_l v_m) = (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl})\bigl[(\partial_j u_l)v_m + u_l(\partial_j v_m)\bigr].$$
Expanding the four product-rule terms gives
$$(\partial_j u_i)v_j + u_i(\partial_j v_j) - (\partial_j u_j)v_i - u_j(\partial_j v_i) = \bigl[(\mathbf{v}\cdot\nabla)\mathbf{u} + \mathbf{u}(\nabla\cdot\mathbf{v}) - \mathbf{v}(\nabla\cdot\mathbf{u}) - (\mathbf{u}\cdot\nabla)\mathbf{v}\bigr]_i.$$`,
          },
        ],
        formulaSheet: [
          {
            name: 'Kronecker Delta Properties',
            formulaTex: String.raw`\delta_{ii} = n, \qquad \delta_{ij}v_j = v_i, \qquad \delta_{ij}\delta_{jk} = \delta_{ik}`,
            conditionNote: String.raw`In $\mathbb{R}^3$, $n = 3$; index sifting replaces $j$ by $i$`,
          },
          {
            name: 'Symmetric–Antisymmetric Decomposition',
            formulaTex: String.raw`T_{ij} = \dfrac{1}{2}(T_{ij} + T_{ji}) + \dfrac{1}{2}(T_{ij} - T_{ji}), \qquad S_{ij}A_{ij} = 0`,
            conditionNote: String.raw`Any symmetric tensor contracts to zero with any antisymmetric tensor`,
          },
          {
            name: 'Contracted Epsilon–Delta Identities',
            formulaTex: String.raw`\varepsilon_{ijk}\varepsilon_{imn} = \delta_{jm}\delta_{kn} - \delta_{jn}\delta_{km}, \qquad \varepsilon_{ijk}\varepsilon_{ijn} = 2\delta_{kn}, \qquad \varepsilon_{ijk}\varepsilon_{ijk} = 6`,
            conditionNote: String.raw`Valid in 3D right-handed Cartesian coordinates`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\delta_{ii} = 1$ instead of $3$ in $\mathbb{R}^3$ (forgetting that repeated indices imply summation over all spatial dimensions).`,
          String.raw`Using the same dummy index letter twice in one factor or letting a single index appear three times in a product term (e.g., $\varepsilon_{ijk}a_j\varepsilon_{klm}b_j c_m$).`,
          String.raw`Applying $\varepsilon_{ijk}\varepsilon_{imn}$ before cycling the shared index into matching positions ($\varepsilon_{jik} = -\varepsilon_{ijk}$, whereas $\varepsilon_{kij} = +\varepsilon_{ijk}$).`,
        ],
      },
      {
        id: '11-2',
        chapterNumber: 11,
        sectionCode: '11.2',
        title: 'Cartesian Tensors, Coordinate Rotations, and Physical Tensor Fields',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['11-1', '3-2', '3-4'],
        chemistryConnections: [
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & Quadrupoles',
            context: 'Moment-of-inertia principal axes for rotational spectroscopy and traceless electric quadrupole tensors.',
          },
          {
            pageId: 'crystal-field',
            label: 'Crystal Field & Anisotropy',
            context: 'Rotating anisotropic polarizability, g-tensors, and crystal susceptibility tensors to principal frames.',
          },
        ],
        learningObjectives: [
          String.raw`Write the orthogonal rotation matrix $R$ and the rank-$r$ Cartesian tensor transformation law.`,
          String.raw`Use the Quotient Theorem to establish whether an empirical constitutive matrix is genuinely a Cartesian tensor.`,
          String.raw`Distinguish proper tensors from pseudotensors under improper reflections ($\det R = -1$) and classify isotropic tensors up to rank 4.`,
          String.raw`Construct and diagonalize molecular polarizability, moment-of-inertia, and traceless quadrupole tensors.`,
        ],
        overviewTex: String.raw`A $3\times 3$ table of numbers is **not** automatically a tensor: a genuine physical tensor is defined by how its components transform when the observer rotates the Cartesian axes so that the underlying physical law (like $\boldsymbol{\mu} = \boldsymbol{\alpha}\mathbf{E}$ or $\mathbf{L} = \mathbf{I}\boldsymbol{\omega}$) remains unchanged in space.

In chemistry and materials physics, rotating from a laboratory frame to a molecule-fixed principal-axis frame turns dense rank-2 property arrays into clean diagonal eigenvalues (principal polarizabilities, principal moments of inertia $I_a \le I_b \le I_c$, and quadrupole coupling constants) while leaving **tensor invariants** untouched.`,
        lectureBlocks: [
          {
            id: '11-2-rotations-rank',
            heading: 'Orthogonal Coordinate Rotations and Rank-r Transformation Laws',
            bodyTex: String.raw`Consider two orthonormal Cartesian coordinate frames $Oxyz$ and $Ox'y'z'$ related by an **orthogonal transformation** $R$ ($R^T R = R R^T = I$, equivalently $R_{ki}R_{kj} = \delta_{ij}$ and $R_{ik}R_{jk} = \delta_{ij}$):
$$x'_i = R_{ij}x_j \qquad \Longleftrightarrow \qquad x_j = R_{ij}x'_i, \qquad \text{where } R_{ij} = \hat{\mathbf{e}}'_i \cdot \hat{\mathbf{e}}_j = \dfrac{\partial x'_i}{\partial x_j}.$$
For a passive counter-clockwise rotation of the $(x,y)$ axes by angle $\theta$ around $z$,
$$R(\theta) = \begin{pmatrix} \cos\theta & \sin\theta & 0 \\ -\sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}, \qquad \det R(\theta) = +1.$$
A **Cartesian tensor of rank $r$** is an array of $3^r$ components that transforms with one $R$ factor per index:
\begin{itemize}
  \item \textbf{Rank 0 (Scalar):} $\phi' = \phi$ (e.g., temperature, charge, $\mathbf{u}\cdot\mathbf{v}$).
  \item \textbf{Rank 1 (Vector):} $v'_i = R_{ij}v_j$.
  \item \textbf{Rank 2:} $T'_{ij} = R_{ik}R_{jl}T_{kl}$, which in matrix form is $T' = R T R^T$ ($= R T R^{-1}$ because $R$ is orthogonal!).
  \item \textbf{Rank $r$:} $T'_{i_1\dots i_r} = R_{i_1 j_1}\cdots R_{i_r j_r}T_{j_1\dots j_r}$.
\end{itemize}
Because $R^T R = I$, contractions across indices eliminate transformation matrices pairwise. For a rank-2 tensor $T$, the trace $T'_{ii} = R_{ik}R_{il}T_{kl} = \delta_{kl}T_{kl} = T_{kk}$, the Frobenius norm squared $T'_{ij}T'_{ij} = T_{kl}T_{kl}$, the determinant $\det T' = \det T$, and all eigenvalues are coordinate invariants.`,
          },
          {
            id: '11-2-quotient-isotropic',
            heading: 'Quotient Theorem, Pseudotensors, and Isotropic Tensors',
            bodyTex: String.raw`Suppose a physical relation links two known tensors via an unknown coefficient array $A_{ij\dots k}$. The **Quotient Theorem** states that if $B_{i} = A_{ij}v_j$ (or $S = A_{ij}u_i v_j$) produces a genuine tensor (here vector $B_i$ or scalar $S$) for **every arbitrary** choice of test vector(s) $\mathbf{v}$, then $A_{ij}$ itself is guaranteed to transform as a Cartesian tensor.

Orthogonal matrices split into **proper rotations** ($\det R = +1$) and **improper transformations** ($\det R = -1$, such as inversion $R = -I$ or mirror reflections). Using the determinant permutation identity from Section 11.1,
$$R_{ia}R_{jb}R_{kc}\varepsilon_{abc} = (\det R)\,\varepsilon_{ijk}.$$
Consequently, $\varepsilon_{ijk}$ (and cross products $\mathbf{a}\times\mathbf{b}$, angular momentum $\mathbf{L}$, magnetic field $\mathbf{B}$) transforms as a **pseudotensor (or axial tensor)**: under inversion ($R = -I$), a true polar vector reverses sign ($\mathbf{r}' = -\mathbf{r}$), whereas an axial vector $\mathbf{L} = \mathbf{r}\times\mathbf{p}$ does not ($\mathbf{L}' = +\mathbf{L}$).

A tensor whose components are identical in \emph{every} rotated frame ($T'_{i_1\dots i_r} = T_{i_1\dots i_r}$) is **isotropic**:
\begin{itemize}
  \item \textbf{Rank 1:} Only the zero vector $\mathbf{0}$ is isotropic.
  \item \textbf{Rank 2:} Only scalar multiples of the Kronecker delta, $c\,\delta_{ij}$.
  \item \textbf{Rank 3 (proper rotations):} Only scalar multiples of $\varepsilon_{ijk}$ (pseudotensor).
  \item \textbf{Rank 4:} General linear combination of the three delta pairings:
  $$C_{ijkl} = \lambda\,\delta_{ij}\delta_{kl} + \mu\,(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu\,(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}).$$
\end{itemize}`,
          },
          {
            id: '11-2-chemistry-tensors',
            heading: 'Physical Rank-2 Tensors in Chemistry and Principal-Axis Diagonalization',
            bodyTex: String.raw`Linear anisotropic material and molecular responses are naturally rank-2 symmetric tensors:
\begin{itemize}
  \item \textbf{Molecular Polarizability $\alpha_{ij}$:} Induced electric dipole $\mu_i = \alpha_{ij}E_j$, where the energy $U = -\dfrac{1}{2}E_i \alpha_{ij}E_j$ requires $\alpha_{ij} = \alpha_{ji}$ by mixed second partials $\alpha_{ij} = -\partial^2 U / \partial E_i \partial E_j$.
  \item \textbf{Moment of Inertia $I_{ij}$:} For point masses $m_\alpha$ at $\mathbf{r}_\alpha$,
  $$I_{ij} = \sum_\alpha m_\alpha\bigl(r_\alpha^2 \delta_{ij} - x_{\alpha i}x_{\alpha j}\bigr), \qquad L_i = I_{ij}\omega_j, \qquad T_{\text{rot}} = \dfrac{1}{2}\omega_i I_{ij}\omega_j.$$
  \item \textbf{Traceless Electric Quadrupole $Q_{ij}$:} For charges $q_\alpha$ (or continuous density $\rho$),
  $$Q_{ij} = \sum_\alpha q_\alpha\bigl(3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij}\bigr) \qquad (Q_{ii} = 0, \text{ traceless by definition}).$$
  \item \textbf{Anisotropic Diffusion $D_{ij}$ / Stress $\sigma_{ij}$:} Fick's flux $J_i = -D_{ij}\partial_j c$ in layered crystals or porous membranes.
\end{itemize}
By the spectral theorem, every real symmetric rank-2 tensor $T_{ij} = T_{ji}$ has three orthogonal **principal axes** where $T' = R T R^T = \operatorname{diag}(\lambda_1, \lambda_2, \lambda_3)$ and all off-diagonal products vanish. Visually, the **representation quadric** $u_i T_{ij} u_j = 1$ forms an ellipsoid (for positive-definite $T$) fixed in space whose semiaxes $1/\sqrt{\lambda_k}$ point along those principal directions.`,
          },
        ],
        visualId: 'tensor-cartesian-transform',
        workedExamples: [
          {
            id: 'ex-11-2-1',
            number: 'Example 11.2.1',
            title: String.raw`Inertia Tensor of a Planar Bent Triatomic Molecule and Rotation`,
            promptTex: String.raw`A model bent triatomic molecule in the $xy$-plane has central mass $M = 2$ at $(0, -1, 0)$ and two identical outer atoms $m = 1$ at $(\pm 1, +1, 0)$ (so the center of mass lies at $(0, 0, 0)$). Compute its inertia tensor $I_{ij}$, verify the planar identity $I_{zz} = I_{xx} + I_{yy}$, and evaluate $I'$ after rotating the $(x,y)$ axes by $\theta = 30^\circ$ about $z$.`,
            solutionTex: String.raw`From $I_{ij} = \sum_\alpha m_\alpha (r_\alpha^2 \delta_{ij} - x_{\alpha i}x_{\alpha j})$ with $z_\alpha = 0$ for all three atoms:
$$I_{xx} = \sum_\alpha m_\alpha y_\alpha^2 = 2(-1)^2 + 1(1)^2 + 1(1)^2 = 4,$$
$$I_{yy} = \sum_\alpha m_\alpha x_\alpha^2 = 2(0)^2 + 1(1)^2 + 1(-1)^2 = 2,$$
$$I_{zz} = \sum_\alpha m_\alpha (x_\alpha^2 + y_\alpha^2) = 2(1) + 1(2) + 1(2) = 6.$$
Notice $I_{zz} = 4 + 2 = I_{xx} + I_{yy}$ (perpendicular-axis theorem), and by $x \to -x$ symmetry, $I_{xy} = -\sum m_\alpha x_\alpha y_\alpha = 0$, $I_{xz} = I_{yz} = 0$. Thus the body axes are already principal axes: $I = \operatorname{diag}(4, 2, 6)$.

Rotating $(x,y)$ by $\theta = 30^\circ$ ($c = \dfrac{\sqrt{3}}{2}$, $s = \dfrac{1}{2}$) via $I' = R I R^T$:
$$I'_{11} = c^2 I_{xx} + s^2 I_{yy} = \dfrac{3}{4}(4) + \dfrac{1}{4}(2) = 3.5,$$
$$I'_{22} = s^2 I_{xx} + c^2 I_{yy} = \dfrac{1}{4}(4) + \dfrac{3}{4}(2) = 2.5,$$
$$I'_{12} = (I_{yy} - I_{xx})cs = (2 - 4)\dfrac{\sqrt{3}}{4} = -\dfrac{\sqrt{3}}{2} \approx -0.8660,$$
while $I'_{33} = 6$ stays fixed. Both $\operatorname{Tr}(I') = 3.5 + 2.5 + 6 = 12$ and $\det(I') = (3.5\cdot 2.5 - 0.75)\cdot 6 = 48$ match the unrotated frame.`,
          },
          {
            id: 'ex-11-2-2',
            number: 'Example 11.2.2',
            title: String.raw`Diagonalizing an Anisotropic Molecular Polarizability Tensor`,
            promptTex: String.raw`In an arbitrary lab frame, the planar polarizability tensor (in $\text{\AA}^3$) of a molecule is $\alpha = \begin{pmatrix} 2.2 & 0.6 \\ 0.6 & 1.0 \end{pmatrix}$. Find the rotation angle $\theta_p$ that aligns the axes with the principal directions ($\alpha'_{12} = 0$), compute the principal polarizabilities $\alpha_1, \alpha_2$, and check the invariant isotropic mean $\bar{\alpha}$.`,
            solutionTex: String.raw`Under axis rotation $x' = R(\theta)x$, the off-diagonal component transforms as
$$\alpha'_{12}(\theta) = (\alpha_{22} - \alpha_{11})\sin\theta\cos\theta + (\cos^2\theta - \sin^2\theta)\alpha_{12} = -\dfrac{\alpha_{11} - \alpha_{22}}{2}\sin(2\theta) + \alpha_{12}\cos(2\theta).$$
Setting $\alpha'_{12}(\theta_p) = 0$ gives
$$\tan(2\theta_p) = \dfrac{2\alpha_{12}}{\alpha_{11} - \alpha_{22}} = \dfrac{2(0.6)}{2.2 - 1.0} = 1.0 \implies 2\theta_p = 45^\circ \implies \theta_p = 22.5^\circ.$$
Evaluating the eigenvalues directly (or plugging $\cos 45^\circ = \sin 45^\circ = \dfrac{1}{\sqrt{2}}$ into $\alpha'_{11}, \alpha'_{22}$):
$$\alpha_{1,2} = \dfrac{\alpha_{11} + \alpha_{22}}{2} \pm \sqrt{\left(\dfrac{\alpha_{11} - \alpha_{22}}{2}\right)^2 + \alpha_{12}^2} = 1.6 \pm \sqrt{0.6^2 + 0.6^2} = 1.6 \pm 0.6\sqrt{2}.$$
Hence $\alpha_1 \approx 2.4485\,\text{\AA}^3$ and $\alpha_2 \approx 0.7515\,\text{\AA}^3$, with invariant mean polarizability $\bar{\alpha} = \dfrac{1}{2}(\alpha_1 + \alpha_2) = 1.6\,\text{\AA}^3$ and determinant $2.2(1.0) - 0.6^2 = 1.84\,\text{\AA}^6$.`,
          },
          {
            id: 'ex-11-2-3',
            number: 'Example 11.2.3',
            title: String.raw`Quotient Theorem Proof and Pseudotensor Behavior Under Inversion`,
            promptTex: String.raw`(a) Suppose current density $\mathbf{J}$ and electric field $\mathbf{E}$ are genuine rank-1 vectors related by $J_i = \sigma_{ij}E_j$ in every Cartesian frame. Prove by the Quotient Theorem that $\sigma_{ij}$ is a rank-2 tensor. (b) Show how the magnetic field $\mathbf{B} = \nabla\times\mathbf{A}$ (from polar vector potential $\mathbf{A}$) behaves under spatial inversion $R = -I$.`,
            solutionTex: String.raw`\textbf{(a)} In the primed frame, $J'_i = \sigma'_{ij}E'_j$. Since $J_k$ and $E_l$ are vectors, $J'_i = R_{ik}J_k = R_{ik}\sigma_{kl}E_l$ and $E_l = R_{jl}E'_j$ (using $R^{-1} = R^T$). Substituting $E_l$ gives
$$\sigma'_{ij}E'_j = R_{ik}R_{jl}\sigma_{kl}E'_j \implies \bigl(\sigma'_{ij} - R_{ik}R_{jl}\sigma_{kl}\bigr)E'_j = 0.$$
Because $\mathbf{E}'$ can be chosen arbitrarily along each basis vector $\hat{\mathbf{e}}'_m$ ($E'_j = \delta_{jm}$), the parenthesized factor must vanish for every $(i,j)$:
$$\sigma'_{ij} = R_{ik}R_{jl}\sigma_{kl}.$$
Thus $\sigma_{ij}$ is a true rank-2 Cartesian tensor.

\textbf{(b)} Under spatial inversion $x'_i = -x_i$ ($R_{ij} = -\delta_{ij}$, $\det R = -1$), $\partial'_j = -\partial_j$ and $A'_k = -A_k$, whereas $\varepsilon_{ijk}$ is fixed numerically as $+1/-1$. Therefore
$$B'_i = \varepsilon_{ijk}\partial'_j A'_k = \varepsilon_{ijk}(-\partial_j)(-A_k) = +B_i.$$
If $B$ had been a polar vector, inversion would have produced $B'_i = -B_i$. The extra minus sign difference equals $\det R = -1$, confirming $\mathbf{B}$ is an **axial vector (pseudovector)**.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-2-1',
            number: '11.5',
            title: '45-Degree Tensor Rotation and Invariants',
            difficulty: 'Foundational',
            promptTex: String.raw`Given the rank-2 Cartesian tensor $T = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}$, compute $T'$ in coordinates rotated counter-clockwise by $\theta = 45^\circ$ ($x' = R x$). Verify explicitly that $\operatorname{Tr}(T') = \operatorname{Tr}(T)$ and $\det(T') = \det(T)$.`,
            hintTex: String.raw`Use $R(45^\circ) = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}$ and $T' = R T R^T$.`,
            solutionTex: String.raw`With $c = s = \dfrac{1}{\sqrt{2}}$:
$$R T = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix} = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 7 & 3 \\ -3 & -1 \end{pmatrix}.$$
Multiplying on the right by $R^T = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 & -1 \\ 1 & 1 \end{pmatrix}$:
$$T' = \dfrac{1}{2}\begin{pmatrix} 7+3 & -7+3 \\ -3-1 & 3-1 \end{pmatrix} = \begin{pmatrix} 5 & -2 \\ -2 & 1 \end{pmatrix}.$$
Trace: $\operatorname{Tr}(T') = 5 + 1 = 6 = \operatorname{Tr}(T)$. Determinant: $\det(T') = 5(1) - (-2)^2 = 1 = \det(T)$.`,
          },
          {
            id: 'prob-11-2-2',
            number: '11.6',
            title: String.raw`Traceless Electric Quadrupole Tensor of Linear $\mathrm{CO}_2$`,
            difficulty: 'Standard',
            promptTex: String.raw`Model a linear $\text{CO}_2$-like molecule along the $z$-axis with point charges $+q$ at $(0, 0, \pm d)$ and $-2q$ at $(0, 0, 0)$. Compute all components of the traceless quadrupole tensor $Q_{ij} = \sum_\alpha q_\alpha (3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij})$ and verify $Q_{ii} = 0$.`,
            hintTex: String.raw`Only the two outer charges have $r_\alpha \neq 0$, with $x = y = 0$ and $z = \pm d$.`,
            solutionTex: String.raw`The central charge at the origin contributes $0$. For the two $+q$ charges at $(0, 0, \pm d)$, $r_\alpha^2 = d^2$ and $z_\alpha^2 = d^2$:
$$Q_{zz} = (+q)(3d^2 - d^2) + (+q)(3d^2 - d^2) = 4qd^2,$$
$$Q_{xx} = Q_{yy} = (+q)(0 - d^2) + (+q)(0 - d^2) = -2qd^2.$$
All off-diagonal components vanish since $x_\alpha = y_\alpha = 0$. Thus $Q = \operatorname{diag}(-2qd^2, -2qd^2, 4qd^2)$, and $\operatorname{Tr}(Q) = (-2 - 2 + 4)qd^2 = 0$.`,
          },
          {
            id: 'prob-11-2-3',
            number: '11.7',
            title: 'Bilinear Form Quotient Theorem',
            difficulty: 'Derivation',
            promptTex: String.raw`Suppose $S = A_{ij}u_i v_j$ yields a frame-invariant scalar ($S' = S$) for **every** pair of Cartesian vectors $\mathbf{u}, \mathbf{v}$. Prove that $A_{ij}$ must transform as a rank-2 Cartesian tensor.`,
            hintTex: String.raw`Express $u_k = R_{ik}u'_i$ and $v_l = R_{jl}v'_j$ inside $A'_{ij}u'_i v'_j = A_{kl}u_k v_l$.`,
            solutionTex: String.raw`By invariance of the scalar, $A'_{ij}u'_i v'_j = A_{kl}u_k v_l$. Substituting the inverse orthogonal relations $u_k = R_{ik}u'_i$ and $v_l = R_{jl}v'_j$:
$$A'_{ij}u'_i v'_j = A_{kl}R_{ik}R_{jl}u'_i v'_j \implies \bigl(A'_{ij} - R_{ik}R_{jl}A_{kl}\bigr)u'_i v'_j = 0.$$
Since $\mathbf{u}'$ and $\mathbf{v}'$ are completely arbitrary (set $u'_i = \delta_{ia}$, $v'_j = \delta_{jb}$ for any chosen $a, b \in \{1, 2, 3\}$), every component vanishes: $A'_{ab} = R_{ak}R_{bl}A_{kl}$. Hence $A_{ij}$ is a rank-2 Cartesian tensor.`,
          },
          {
            id: 'prob-11-2-4',
            number: '11.8',
            title: 'Isotropic Hooke Elasticity Tensor and Bulk Modulus',
            difficulty: 'Standard',
            promptTex: String.raw`An isotropic elastic solid relates symmetric stress $\sigma_{ij}$ to symmetric strain $\epsilon_{kl}$ via $\sigma_{ij} = C_{ijkl}\epsilon_{kl}$, where $C_{ijkl}$ is the general rank-4 isotropic tensor. Show that $\sigma_{ij} = \lambda\,\epsilon_{kk}\delta_{ij} + 2\mu\,\epsilon_{ij}$, and for isotropic compression $\epsilon_{ij} = \dfrac{1}{3}\dfrac{\Delta V}{V}\delta_{ij}$ with pressure $p = -\dfrac{1}{3}\sigma_{ii}$, deduce the bulk modulus $K = -p/(\Delta V/V)$.`,
            hintTex: String.raw`Use symmetry $\epsilon_{kl} = \epsilon_{lk}$ to simplify the $\mu$ and $\nu$ terms in $C_{ijkl}$.`,
            solutionTex: String.raw`Contracting $C_{ijkl} = \lambda\delta_{ij}\delta_{kl} + \mu(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk})$ with symmetric $\epsilon_{kl} = \epsilon_{lk}$:
- The $\lambda$ term gives $\lambda\delta_{ij}\epsilon_{kk}$.
- The $\mu$ term gives $\mu(\epsilon_{ij} + \epsilon_{ji}) = 2\mu\epsilon_{ij}$.
- The $\nu$ term gives $\nu(\epsilon_{ij} - \epsilon_{ji}) = 0$.
Thus $\sigma_{ij} = \lambda\epsilon_{kk}\delta_{ij} + 2\mu\epsilon_{ij}$.

For isotropic compression $\epsilon_{ij} = \dfrac{\theta}{3}\delta_{ij}$ ($\theta = \Delta V/V$, so $\epsilon_{kk} = \theta$):
$$\sigma_{ij} = \left(\lambda + \dfrac{2}{3}\mu\right)\theta\,\delta_{ij} \implies p = -\dfrac{1}{3}\sigma_{ii} = -\left(\lambda + \dfrac{2}{3}\mu\right)\dfrac{\Delta V}{V},$$
giving the bulk modulus $K = \lambda + \dfrac{2}{3}\mu$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Rank-r Cartesian Tensor Transformation',
            formulaTex: String.raw`T'_{i_1\dots i_r} = R_{i_1 j_1}\cdots R_{i_r j_r} T_{j_1\dots j_r}, \qquad T' = R T R^T \text{ (rank 2)}`,
            conditionNote: String.raw`Valid for orthogonal transformations $R^T R = I$ ($x'_i = R_{ij}x_j$)`,
          },
          {
            name: 'Proper vs. Improper Levi-Civita Rule',
            formulaTex: String.raw`R_{ia}R_{jb}R_{kc}\varepsilon_{abc} = (\det R)\,\varepsilon_{ijk}`,
            conditionNote: String.raw`$\det R = +1$ for pure rotations; $\det R = -1$ reveals pseudotensors`,
          },
          {
            name: 'Isotropic Rank-4 Tensor & Molecular Quadrupole',
            formulaTex: String.raw`C_{ijkl} = \lambda\delta_{ij}\delta_{kl} + \mu(\delta_{ik}\delta_{jl} + \delta_{il}\delta_{jk}) + \nu(\delta_{ik}\delta_{jl} - \delta_{il}\delta_{jk}), \quad Q_{ij} = \sum_\alpha q_\alpha(3x_{\alpha i}x_{\alpha j} - r_\alpha^2\delta_{ij})`,
            conditionNote: String.raw`For symmetric strain $\epsilon_{kl}$, the $\nu$ antisymmetric piece vanishes identically`,
          },
        ],
        commonMistakes: [
          String.raw`Transforming a rank-2 tensor with $R^T T R$ when $x' = Rx$ calls for $T' = R T R^T$ (swapping active/passive signs flips the off-diagonal sign of $T'_{12}$).`,
          String.raw`Using $T'_{ij} = R_{ik}R_{jl}T_{kl}$ under **non-orthogonal** or nonlinear coordinate changes (like skewed crystal axes or polar coordinates), where $R^T \neq R^{-1}$ and general Jacobians are required.`,
          String.raw`Treating axial vectors (torque, angular momentum, magnetic field) as ordinary polar vectors under mirror reflections or spatial inversion.`,
        ],
      },
      {
        id: '11-3',
        chapterNumber: 11,
        sectionCode: '11.3',
        title: 'General Coordinates, Metric Tensor, Covariant and Contravariant Components',
        status: 'published',
        estimatedMinutes: 40,
        prerequisites: ['11-2', '7-4'],
        chemistryConnections: [
          {
            pageId: 'crystal-field',
            label: 'Crystal Lattices & Reciprocal Space',
            context: 'Direct vs. reciprocal lattice bases in monoclinic/triclinic unit cells and X-ray Bragg plane d-spacings.',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Internal Coordinates & Vibrations',
            context: 'Non-orthogonal bond-stretch and valence-angle coordinates in Wilson G-matrix vibrational analysis.',
          },
        ],
        learningObjectives: [
          String.raw`Construct the tangent covariant basis $\mathbf{e}_i = \partial\mathbf{r}/\partial q^i$ and dual reciprocal contravariant basis $\mathbf{e}^i = \nabla q^i$.`,
          String.raw`Distinguish contravariant ($v^i$) from covariant ($\omega_i$) transformation laws under general invertible coordinate maps.`,
          String.raw`Compute the metric tensor $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$, its inverse $g^{ij}$, and the volume factor $\sqrt{g}$.`,
          String.raw`Raise and lower indices with $g^{ij}$ and $g_{ij}$, and calculate real-space distances and Bragg $d_{hkl}$ spacings in skewed crystal lattices.`,
        ],
        overviewTex: String.raw`In Cartesian coordinates, coordinate axes are perpendicular unit vectors, so there is no difference between superscripts and subscripts. The moment we step onto curved coordinates $(r,\theta,\phi)$ or skewed triclinic/monoclinic crystal unit cells $(\mathbf{a}, \mathbf{b}, \mathbf{c})$, two distinct dual bases emerge: **covariant tangent vectors** $\mathbf{e}_i$ parallel to the coordinate curves, and **contravariant reciprocal vectors** $\mathbf{e}^i$ perpendicular to coordinate surfaces.

Bridging these two representations is the symmetric **metric tensor** $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$, which stores all local lengths and angles and generalizes the dot product, volume element, and reciprocal-lattice crystallography in one unified framework.`,
        lectureBlocks: [
          {
            id: '11-3-bases-jacobians',
            heading: 'Covariant Tangent Basis, Reciprocal Dual Basis, and General Transformations',
            bodyTex: String.raw`Let $\mathbf{r}(q^1, q^2, q^3)$ parametrize 3D space in general invertible coordinates $q^i$ (by convention, curvilinear coordinates $q^i$ wear **superscripts**). The total differential $d\mathbf{r} = \dfrac{\partial\mathbf{r}}{\partial q^i}\,dq^i$ defines the **covariant (tangent) basis** $\mathbf{e}_i$:
$$\mathbf{e}_i = \dfrac{\partial\mathbf{r}}{\partial q^i}, \qquad \mathbf{e}^i = \nabla q^i.$$
By the multivariable chain rule $\dfrac{\partial q^i}{\partial x^a}\dfrac{\partial x^a}{\partial q^j} = \delta^i_j$, these two sets form a **biorthogonal dual pair**:
$$\mathbf{e}^i \cdot \mathbf{e}_j = \delta^i_j.$$
Geometrically, $\mathbf{e}_1$ points along the $q^1$-curve, whereas the reciprocal vector $\mathbf{e}^1$ stands **perpendicular** to both $\mathbf{e}_2$ and $\mathbf{e}_3$ ($\mathbf{e}^1 \propto \mathbf{e}_2 \times \mathbf{e}_3$).

Any physical vector $\mathbf{v}$ can be expanded in either basis:
$$\mathbf{v} = v^i\mathbf{e}_i = v_i\mathbf{e}^i, \qquad \text{with } v^i = \mathbf{v}\cdot\mathbf{e}^i \text{ (contravariant)}, \quad v_i = \mathbf{v}\cdot\mathbf{e}_i \text{ (covariant)}.$$
Under a smooth change of coordinates $q^j \mapsto q'^i(q)$, basis vectors and components transform by the Jacobian matrix $J^i_j = \dfrac{\partial q'^i}{\partial q^j}$ and its inverse $\bar{J}^j_i = \dfrac{\partial q^j}{\partial q'^i}$:
$$\mathbf{e}'_i = \dfrac{\partial q^j}{\partial q'^i}\mathbf{e}_j, \qquad v'^i = \dfrac{\partial q'^i}{\partial q^j}v^j \quad (\text{contravariant}),$$
$$\mathbf{e}'^i = \dfrac{\partial q'^i}{\partial q^j}\mathbf{e}^j, \qquad \omega'_i = \dfrac{\partial q^j}{\partial q'^i}\omega_j \quad (\text{covariant}).$$
In short: **co-variant** objects transform with the same partial matrix $\dfrac{\partial q^j}{\partial q'^i}$ as the basis $\mathbf{e}_i$, while **contra-variant** components transform inversely (like $dq'^i = \dfrac{\partial q'^i}{\partial q^j}dq^j$) so that $\mathbf{v} = v^i\mathbf{e}_i$ stays invariant!`,
          },
          {
            id: '11-3-metric-raising',
            heading: 'The Metric Tensor, Raising and Lowering Indices, and Volume Elements',
            bodyTex: String.raw`The **covariant metric tensor** $g_{ij}$ and **contravariant (inverse) metric tensor** $g^{ij}$ record the inner products of the bases:
$$g_{ij} = \mathbf{e}_i \cdot \mathbf{e}_j = g_{ji}, \qquad g^{ij} = \mathbf{e}^i \cdot \mathbf{e}^j = g^{ji}, \qquad g^{ik}g_{kj} = \delta^i_j.$$
Inserting $d\mathbf{r} = \mathbf{e}_i\,dq^i$ yields the **arc-length squared (first fundamental form)**:
$$ds^2 = d\mathbf{r}\cdot d\mathbf{r} = g_{ij}\,dq^i\,dq^j.$$
For **orthogonal coordinates**, $g_{ij} = \operatorname{diag}(h_1^2, h_2^2, h_3^2)$ where $h_i = |\mathbf{e}_i|$ are the scale factors of Chapter 7, and $g^{ij} = \operatorname{diag}(h_1^{-2}, h_2^{-2}, h_3^{-2})$.

The metric converts seamlessly between contravariant and covariant components (**raising and lowering indices**):
$$v_i = \mathbf{v}\cdot\mathbf{e}_i = (v^j\mathbf{e}_j)\cdot\mathbf{e}_i = g_{ij}v^j, \qquad v^i = g^{ij}v_j.$$
Dot products and squared lengths become completely coordinate-independent contractions:
$$\mathbf{u}\cdot\mathbf{v} = u_i v^i = u^i g_{ij} v^j = u_i g^{ij} v_j, \qquad \|\mathbf{v}\|^2 = v_i v^i.$$
Finally, because the Jacobian $J$ of Cartesian $(x,y,z)$ with respect to $(q^1, q^2, q^3)$ satisfies $g_{ij} = (J^T J)_{ij}$, taking determinants yields $g \equiv \det[g_{ij}] = (\det J)^2$, giving the invariant **volume element**:
$$d\tau = \sqrt{g}\,dq^1\,dq^2\,dq^3.$$`,
          },
          {
            id: '11-3-crystallography',
            heading: 'Non-Orthogonal Crystal Unit Cells and Reciprocal Bragg Spacing',
            bodyTex: String.raw`A general triclinic crystal cell has basis vectors $\mathbf{e}_1 = \mathbf{a}, \mathbf{e}_2 = \mathbf{b}, \mathbf{e}_3 = \mathbf{c}$ of lengths $a, b, c$ and interaxial angles $\alpha = \angle(\mathbf{b},\mathbf{c})$, $\beta = \angle(\mathbf{a},\mathbf{c})$, $\gamma = \angle(\mathbf{a},\mathbf{b})$. Its direct-space **metric tensor** is immediately
$$g_{ij} = \begin{pmatrix} a^2 & ab\cos\gamma & ac\cos\beta \\ ab\cos\gamma & b^2 & bc\cos\alpha \\ ac\cos\beta & bc\cos\alpha & c^2 \end{pmatrix},$$
with cell volume $V_{\text{cell}} = \sqrt{\det g}$. A displacement $\mathbf{r} = u^1\mathbf{a} + u^2\mathbf{b} + u^3\mathbf{c}$ in fractional coordinates $(u^1, u^2, u^3)$ has exact bond distance $d = \sqrt{u^i g_{ij} u^j}$.

In X-ray diffraction (crystallographic convention $\mathbf{a}^{*i}\cdot\mathbf{a}_j = \delta^i_j$, noting that physicists' wavevector convention adds a $2\pi$ factor), the reciprocal basis vectors are precisely the **contravariant dual basis** $\mathbf{e}^i = \mathbf{a}^{*i}$! Consequently, the reciprocal vector $\mathbf{G}_{hkl} = h\mathbf{e}^1 + k\mathbf{e}^2 + l\mathbf{e}^3$ normal to the $(hkl)$ Miller planes has squared magnitude equal to $d_{hkl}^{-2}$:
$$\dfrac{1}{d_{hkl}^2} = \|\mathbf{G}_{hkl}\|^2 = h_i g^{ij} h_j, \qquad (h_1, h_2, h_3) = (h, k, l).$$
Similarly, in vibrational spectroscopy, the Wilson $\mathbf{G}$ matrix of internal coordinates is formed directly from the contravariant metric $g^{ij}$ weighted by reciprocal atomic masses.`,
          },
        ],
        visualId: 'tensor-general-metric',
        workedExamples: [
          {
            id: 'ex-11-3-1',
            number: 'Example 11.3.1',
            title: String.raw`Monoclinic Crystal Metric Tensor and Bragg d-Spacing`,
            promptTex: String.raw`A monoclinic crystal lattice has cell parameters $a, b, c$ with $\alpha = \gamma = 90^\circ$ and $\beta \neq 90^\circ$. Compute the metric tensor $g_{ij}$, the unit-cell volume $\sqrt{g}$, the inverse metric $g^{ij}$, and the exact $(hkl)$ Bragg spacing formula $d_{hkl}^{-2}$.`,
            solutionTex: String.raw`Since $\cos\alpha = \cos\gamma = 0$, the direct metric tensor is
$$g_{ij} = \begin{pmatrix} a^2 & 0 & ac\cos\beta \\ 0 & b^2 & 0 \\ ac\cos\beta & 0 & c^2 \end{pmatrix}.$$
Expanding the determinant along the second row gives
$$g = b^2\bigl(a^2 c^2 - a^2 c^2\cos^2\beta\bigr) = a^2 b^2 c^2 \sin^2\beta \implies V_{\text{cell}} = \sqrt{g} = abc\sin\beta.$$
Inverting the $(1,3)$ $2\times 2$ block yields the reciprocal metric tensor:
$$g^{ij} = \begin{pmatrix} \dfrac{1}{a^2\sin^2\beta} & 0 & -\dfrac{\cos\beta}{ac\sin^2\beta} \\[6pt] 0 & \dfrac{1}{b^2} & 0 \\[6pt] -\dfrac{\cos\beta}{ac\sin^2\beta} & 0 & \dfrac{1}{c^2\sin^2\beta} \end{pmatrix}.$$
Evaluating $d_{hkl}^{-2} = h_i g^{ij} h_j$ for $(h_1, h_2, h_3) = (h, k, l)$ gives the standard monoclinic Bragg formula:
$$\dfrac{1}{d_{hkl}^2} = \dfrac{h^2}{a^2\sin^2\beta} + \dfrac{k^2}{b^2} + \dfrac{l^2}{c^2\sin^2\beta} - \dfrac{2hl\cos\beta}{ac\sin^2\beta}.$$`,
          },
          {
            id: 'ex-11-3-2',
            number: 'Example 11.3.2',
            title: String.raw`Spherical Coordinates: Metric, Volume Element, and Coordinate vs. Physical Components`,
            promptTex: String.raw`For spherical coordinates $(q^1, q^2, q^3) = (r, \theta, \phi)$ with $\mathbf{r} = (r\sin\theta\cos\phi, r\sin\theta\sin\phi, r\cos\theta)$, find $\mathbf{e}_i$, $g_{ij}$, $g^{ij}$, $\sqrt{g}$, and relate coordinate contravariant velocity components $(\dot{r}, \dot{\theta}, \dot{\phi})$ to physical speed components $(v^{\hat{r}}, v^{\hat{\theta}}, v^{\hat{\phi}})$.`,
            solutionTex: String.raw`Computing $\mathbf{e}_i = \partial\mathbf{r}/\partial q^i$:
$$\mathbf{e}_r = \hat{\mathbf{e}}_r, \qquad \mathbf{e}_\theta = r\hat{\mathbf{e}}_\theta, \qquad \mathbf{e}_\phi = r\sin\theta\,\hat{\mathbf{e}}_\phi.$$
Because the unit vectors $(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta, \hat{\mathbf{e}}_\phi)$ are mutually orthonormal,
$$g_{ij} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & r^2 & 0 \\ 0 & 0 & r^2\sin^2\theta \end{pmatrix}, \qquad g^{ij} = \begin{pmatrix} 1 & 0 & 0 \\ 0 & r^{-2} & 0 \\ 0 & 0 & (r\sin\theta)^{-2} \end{pmatrix}, \qquad \sqrt{g} = r^2\sin\theta.$$
Thus $d\tau = \sqrt{g}\,dr\,d\theta\,d\phi = r^2\sin\theta\,dr\,d\theta\,d\phi$.

For velocity $\mathbf{v} = \dot{r}\mathbf{e}_r + \dot{\theta}\mathbf{e}_\theta + \dot{\phi}\mathbf{e}_\phi$, the coordinate contravariant components are $(v^r, v^\theta, v^\phi) = (\dot{r}, \dot{\theta}, \dot{\phi})$, while the **covariant** components are $(v_r, v_\theta, v_\phi) = (\dot{r}, r^2\dot{\theta}, r^2\sin^2\theta\,\dot{\phi})$ (note $v_\phi$ is angular momentum per unit mass!). Expanding in the unit orthonormal basis $\hat{\mathbf{e}}_i = \mathbf{e}_i / \sqrt{g_{ii}}$ gives the physical components
$$v^{\hat{r}} = \dot{r}, \qquad v^{\hat{\theta}} = r\dot{\theta}, \qquad v^{\hat{\phi}} = r\sin\theta\,\dot{\phi},$$
with invariant speed squared $\|\mathbf{v}\|^2 = v_i v^i = \dot{r}^2 + r^2\dot{\theta}^2 + r^2\sin^2\theta\,\dot{\phi}^2$.`,
          },
          {
            id: 'ex-11-3-3',
            number: 'Example 11.3.3',
            title: String.raw`Index Lowering and Raising in a Skewed 2D Basis`,
            promptTex: String.raw`In the $xy$-plane, let $\mathbf{e}_1 = (1, 0)$ and $\mathbf{e}_2 = (2\cos 60^\circ, 2\sin 60^\circ) = (1, \sqrt{3})$. Find $g_{ij}$, $g^{ij}$, the dual basis $(\mathbf{e}^1, \mathbf{e}^2)$, and compute both $v_i$ and $\|\mathbf{v}\|^2$ for $\mathbf{v} = 3\mathbf{e}_1 + \mathbf{e}_2$.`,
            solutionTex: String.raw`Computing $g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j$:
$$g_{11} = 1, \qquad g_{12} = g_{21} = 1, \qquad g_{22} = 1^2 + (\sqrt{3})^2 = 4 \implies g_{ij} = \begin{pmatrix} 1 & 1 \\ 1 & 4 \end{pmatrix}.$$
With $\det g = 4 - 1 = 3$, the inverse metric is
$$g^{ij} = \dfrac{1}{3}\begin{pmatrix} 4 & -1 \\ -1 & 1 \end{pmatrix}.$$
Using $\mathbf{e}^i = g^{ij}\mathbf{e}_j$:
$$\mathbf{e}^1 = \dfrac{4}{3}\mathbf{e}_1 - \dfrac{1}{3}\mathbf{e}_2 = \left(1, -\dfrac{1}{\sqrt{3}}\right), \qquad \mathbf{e}^2 = -\dfrac{1}{3}\mathbf{e}_1 + \dfrac{1}{3}\mathbf{e}_2 = \left(0, \dfrac{1}{\sqrt{3}}\right).$$
Check biorthogonality: $\mathbf{e}^1\cdot\mathbf{e}_2 = 1(1) - \dfrac{1}{\sqrt{3}}(\sqrt{3}) = 0$ and $\mathbf{e}^1\cdot\mathbf{e}_1 = 1$.

Here $\mathbf{v} = 3\mathbf{e}_1 + 1\mathbf{e}_2$ has contravariant components $(v^1, v^2) = (3, 1)$. Lowering the index with $v_i = g_{ij}v^j$:
$$v_1 = 1(3) + 1(1) = 4, \qquad v_2 = 1(3) + 4(1) = 7.$$
Then $\|\mathbf{v}\|^2 = v_i v^i = 4(3) + 7(1) = 19$, which matches the Cartesian vector $\mathbf{v} = (4, \sqrt{3})$ ($4^2 + 3 = 19$).`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-3-1',
            number: '11.9',
            title: '2D Hexagonal Lattice Metric and Dual Basis',
            difficulty: 'Foundational',
            promptTex: String.raw`A 2D hexagonal (graphene-like) lattice has primitive vectors $|\mathbf{e}_1| = |\mathbf{e}_2| = a$ separated by $\gamma = 60^\circ$. Compute $g_{ij}$, $g^{ij}$, the dual vectors $\mathbf{e}^1, \mathbf{e}^2$ in terms of $\mathbf{e}_1, \mathbf{e}_2$, and the squared length of the vector with contravariant indices $(v^1, v^2) = (1, 2)$.`,
            hintTex: String.raw`Here $g_{12} = a^2\cos 60^\circ = \dfrac{1}{2}a^2$ and $\det g = \dfrac{3}{4}a^4$.`,
            solutionTex: String.raw`The metric and inverse metric are
$$g_{ij} = a^2\begin{pmatrix} 1 & 1/2 \\ 1/2 & 1 \end{pmatrix}, \qquad g^{ij} = \dfrac{1}{a^2}\begin{pmatrix} 4/3 & -2/3 \\ -2/3 & 4/3 \end{pmatrix}.$$
Thus $\mathbf{e}^1 = \dfrac{2}{3a^2}(2\mathbf{e}_1 - \mathbf{e}_2)$ and $\mathbf{e}^2 = \dfrac{2}{3a^2}(-\mathbf{e}_1 + 2\mathbf{e}_2)$. For $(v^1, v^2) = (1, 2)$, lowering gives $v_1 = a^2(1 + 1) = 2a^2$ and $v_2 = a^2(\dfrac{1}{2} + 2) = \dfrac{5}{2}a^2$, so $\|\mathbf{v}\|^2 = v_i v^i = 2a^2(1) + \dfrac{5}{2}a^2(2) = 7a^2$.`,
          },
          {
            id: 'prob-11-3-2',
            number: '11.10',
            title: 'Cylindrical Metric and Converting Force Components',
            difficulty: 'Standard',
            promptTex: String.raw`In cylindrical coordinates $(q^1, q^2, q^3) = (\rho, \phi, z)$ ($x = \rho\cos\phi$, $y = \rho\sin\phi$, $z = z$), compute $g_{ij}$, $g^{ij}$, and $\sqrt{g}$. Given a uniform force $\mathbf{F} = F_0\hat{\mathbf{i}}$, determine both its covariant components $(F_\rho, F_\phi, F_z)$ and contravariant components $(F^\rho, F^\phi, F^z)$.`,
            hintTex: String.raw`Use $F_i = \mathbf{F}\cdot\mathbf{e}_i$ and raise indices via $F^i = g^{ij}F_j$.`,
            solutionTex: String.raw`Computing $\mathbf{e}_\rho = (\cos\phi, \sin\phi, 0)$, $\mathbf{e}_\phi = (-\rho\sin\phi, \rho\cos\phi, 0)$, $\mathbf{e}_z = (0, 0, 1)$:
$$g_{ij} = \operatorname{diag}(1, \rho^2, 1), \qquad g^{ij} = \operatorname{diag}(1, \rho^{-2}, 1), \qquad \sqrt{g} = \rho.$$
Dotting $\mathbf{F} = (F_0, 0, 0)$ with $\mathbf{e}_i$ gives the **covariant** generalized forces
$$F_\rho = F_0\cos\phi, \qquad F_\phi = -F_0\rho\sin\phi, \qquad F_z = 0.$$
Notice $F_\phi$ has dimensions of torque ($\mathbf{r}\times\mathbf{F}$)! Raising with $g^{ij}$ gives the **contravariant** components
$$F^\rho = F_0\cos\phi, \qquad F^\phi = -\dfrac{F_0\sin\phi}{\rho}, \qquad F^z = 0.$$`,
          },
          {
            id: 'prob-11-3-3',
            number: '11.11',
            title: 'Invariance of Contraction Under Nonlinear Coordinate Change',
            difficulty: 'Derivation',
            promptTex: String.raw`Using only the covariant and contravariant Jacobian transformation laws, prove that $A_i B^i$ is a true scalar invariant ($A'_k B'^k = A_i B^i$) under any smooth invertible change of coordinates $q^i \mapsto q'^k(q)$.`,
            hintTex: String.raw`Invoke the multivariable chain rule $\dfrac{\partial q^i}{\partial q'^k}\dfrac{\partial q'^k}{\partial q^j} = \delta^i_j$.`,
            solutionTex: String.raw`Applying the general transformation laws $A'_k = \dfrac{\partial q^i}{\partial q'^k}A_i$ and $B'^k = \dfrac{\partial q'^k}{\partial q^j}B^j$:
$$A'_k B'^k = \left(\dfrac{\partial q^i}{\partial q'^k}\dfrac{\partial q'^k}{\partial q^j}\right)A_i B^j.$$
By the chain rule applied to the identity map $q^i(q'(q)) = q^i$, the summed Jacobian product equals $\dfrac{\partial q^i}{\partial q^j} = \delta^i_j$. Sifting with $\delta^i_j$ yields
$$A'_k B'^k = \delta^i_j A_i B^j = A_i B^i.$$`,
          },
          {
            id: 'prob-11-3-4',
            number: '11.12',
            title: 'Parabolic Coordinate Metric and Orthogonality',
            difficulty: 'Standard',
            promptTex: String.raw`Two-dimensional parabolic coordinates $(u, v)$ are defined by $x = \dfrac{1}{2}(u^2 - v^2)$ and $y = uv$ ($u \ge 0$). Compute $\mathbf{e}_u$ and $\mathbf{e}_v$, prove that the coordinate grid is orthogonal, and find $g_{ij}$, $ds^2$, and the area element $dA = \sqrt{g}\,du\,dv$.`,
            hintTex: String.raw`Verify $\mathbf{e}_u \cdot \mathbf{e}_v = 0$ and factor $u^2 + v^2$.`,
            solutionTex: String.raw`Differentiating $\mathbf{r} = \bigl(\dfrac{1}{2}(u^2 - v^2),\, uv\bigr)$:
$$\mathbf{e}_u = (u, v), \qquad \mathbf{e}_v = (-v, u).$$
Their dot product is $\mathbf{e}_u\cdot\mathbf{e}_v = -uv + vu = 0$ everywhere, proving orthogonality! Furthermore,
$$g_{uu} = u^2 + v^2, \qquad g_{vv} = v^2 + u^2, \qquad g_{uv} = 0.$$
Thus $g_{ij} = (u^2 + v^2)\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$, giving $ds^2 = (u^2 + v^2)(du^2 + dv^2)$ and area element $dA = \sqrt{(u^2 + v^2)^2}\,du\,dv = (u^2 + v^2)\,du\,dv$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Dual Bases & Biorthogonality',
            formulaTex: String.raw`\mathbf{e}_i = \dfrac{\partial\mathbf{r}}{\partial q^i}, \qquad \mathbf{e}^i = \nabla q^i, \qquad \mathbf{e}^i\cdot\mathbf{e}_j = \delta^i_j`,
            conditionNote: String.raw`Covariant tangent vectors vs. reciprocal dual normals`,
          },
          {
            name: 'General Contravariant & Covariant Transformations',
            formulaTex: String.raw`v'^i = \dfrac{\partial q'^i}{\partial q^j}v^j, \qquad \omega'_i = \dfrac{\partial q^j}{\partial q'^i}\omega_j`,
            conditionNote: String.raw`Valid for any smooth invertible coordinate transformation $q \mapsto q'$`,
          },
          {
            name: 'Metric Tensor, Index Raising/Lowering, and Volume',
            formulaTex: String.raw`g_{ij} = \mathbf{e}_i\cdot\mathbf{e}_j, \quad v_i = g_{ij}v^j, \quad v^i = g^{ij}v_j, \quad d\tau = \sqrt{\det g}\,dq^1\,dq^2\,dq^3`,
            conditionNote: String.raw`In crystallography, Bragg spacing satisfies $d_{hkl}^{-2} = h_i g^{ij} h_j$`,
          },
        ],
        commonMistakes: [
          String.raw`Confusing **coordinate contravariant** components ($\dot{\theta}, \dot{\phi}$) with **physical orthonormal** components ($r\dot{\theta}, r\sin\theta\,\dot{\phi}$), which carry scale factors $\sqrt{g_{ii}}$.`,
          String.raw`Evaluating $v^i$ by taking $\mathbf{v}\cdot\mathbf{e}_i$ instead of $\mathbf{v}\cdot\mathbf{e}^i$ (in a skewed basis, $\mathbf{v}\cdot\mathbf{e}_i$ gives covariant $v_i$, whereas parallelogram coefficients along $\mathbf{e}_i$ give $v^i$).`,
          String.raw`Omitting the $2$ in off-diagonal terms of $ds^2 = g_{ij}\,dq^i\,dq^j$ or $d_{hkl}^{-2} = h_i g^{ij} h_j$ (symmetric off-diagonal $g^{13}$ contributes $2h_1 g^{13} h_3$).`,
        ],
      },
      {
        id: '11-4',
        chapterNumber: 11,
        sectionCode: '11.4',
        title: 'Christoffel Symbols, Covariant Differentiation, and Curved-Space Tensors',
        status: 'published',
        estimatedMinutes: 45,
        prerequisites: ['11-3', '7-4', '10-3'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Spherical Laplacian & Orbitals',
            context: 'Deriving the spherical Laplace-Beltrami operator and angular momentum eigenvalue equation cleanly via Voss-Weyl.',
          },
          {
            pageId: 'thermodynamics-phase',
            label: 'Thermodynamic Geometry & Curvature',
            context: 'Curved state-space metrics (Ruppeiner geometry) where intrinsic curvature measures intermolecular interactions.',
          },
        ],
        learningObjectives: [
          String.raw`Derive the Christoffel symbols $\Gamma^k_{ij}$ both from metric partial derivatives and as an Euler–Lagrange shortcut from $L = \dfrac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$.`,
          String.raw`Compute covariant derivatives $\nabla_j v^i$ and $\nabla_j \omega_i$ and verify Ricci's metric-compatibility theorem $\nabla_k g_{ij} = 0$.`,
          String.raw`Apply the Voss–Weyl contracted identity to write coordinate-free divergence and Laplace–Beltrami operators in any coordinate system.`,
          String.raw`Distinguish flat-space curvilinear coordinates ($R^l_{\;ijk} = 0$) from intrinsically curved manifolds ($S^2$, $K = 1/R^2$) via covariant commutators and parallel-transport holonomy.`,
        ],
        overviewTex: String.raw`In curved or polar coordinates, the basis vectors $\mathbf{e}_i(q)$ vary from point to point! Consequently, ordinary partial derivatives $\partial_j v^i$ fail to transform as tensors: even a spatially constant horizontal wind has non-zero $\partial_\theta v^r$ in polar coordinates purely because $(\hat{\mathbf{e}}_r, \hat{\mathbf{e}}_\theta)$ rotates with $\theta$.

**Christoffel symbols** $\Gamma^k_{ij}$ measure the exact turning rate of the basis vectors, restoring true tensorial invariance via the **covariant derivative** $\nabla_j v^i$. From this single idea flow Newton's centripetal and Coriolis accelerations, geodesics on curved surfaces, the coordinate-free **Voss–Weyl Laplacian** for quantum mechanics, and the **Riemann curvature tensor** that separates flat coordinates from genuinely curved spaces.`,
        lectureBlocks: [
          {
            id: '11-4-christoffel',
            heading: 'Basis Derivatives, Christoffel Symbols, and the Geodesic Equation',
            bodyTex: String.raw`Expanding $\mathbf{v} = v^i\mathbf{e}_i$ and differentiating with respect to $q^j$ invokes the product rule:
$$\dfrac{\partial\mathbf{v}}{\partial q^j} = \left(\dfrac{\partial v^i}{\partial q^j}\right)\mathbf{e}_i + v^i\left(\dfrac{\partial\mathbf{e}_i}{\partial q^j}\right).$$
The **Christoffel symbols of the second kind** $\Gamma^k_{ij}$ are the expansion coefficients of $\partial_j\mathbf{e}_i$ in the local tangent basis:
$$\dfrac{\partial\mathbf{e}_i}{\partial q^j} = \Gamma^k_{ij}\mathbf{e}_k \qquad \Longleftrightarrow \qquad \Gamma^k_{ij} = \mathbf{e}^k \cdot \dfrac{\partial\mathbf{e}_i}{\partial q^j}.$$
Because $\partial_j\mathbf{e}_i = \dfrac{\partial^2\mathbf{r}}{\partial q^j \partial q^i} = \partial_i\mathbf{e}_j$, coordinate Christoffel symbols are **symmetric in their lower indices**: $\Gamma^k_{ij} = \Gamma^k_{ji}$. Differentiating $g_{mi} = \mathbf{e}_m\cdot\mathbf{e}_i$ and permuting indices cyclically eliminates $\mathbf{r}$ completely, yielding the fundamental **metric Christoffel formula**:
$$\Gamma^k_{ij} = \dfrac{1}{2}g^{km}\left(\dfrac{\partial g_{mi}}{\partial q^j} + \dfrac{\partial g_{mj}}{\partial q^i} - \dfrac{\partial g_{ij}}{\partial q^m}\right).$$

**Crucial Warning:** Although $\Gamma^k_{ij}$ carries three indices, it is **not a tensor**! Under a coordinate change, its inhomogeneous second-derivative term cancels the non-tensorial part of $\partial_j v^i$ (for instance, $\Gamma = 0$ in Cartesian coordinates yet $\Gamma \neq 0$ in polar coordinates).

**Fast Euler–Lagrange Shortcut:** From Section 10.3, extremizing arc length or kinetic energy $L = \dfrac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$ gives the **geodesic equation**:
$$\ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j = 0.$$
Therefore, writing Euler–Lagrange $\dfrac{d}{dt}(\partial_{\dot{q}^m}L) - \partial_{q^m}L = 0$ and reading off coefficients of $-\dot{q}^i\dot{q}^j$ yields all $\Gamma^k_{ij}$ in one pass without computing redundant zeros!`,
          },
          {
            id: '11-4-covariant-deriv',
            heading: 'Covariant Differentiation, Metric Compatibility, and Acceleration',
            bodyTex: String.raw`Grouping the $\mathbf{e}_k$ terms inside $\partial_j\mathbf{v} = (\nabla_j v^k)\mathbf{e}_k$ defines the **covariant derivative** of contravariant vectors, covariant vectors (recall $\partial_j\mathbf{e}^k = -\Gamma^k_{ij}\mathbf{e}^i$), and higher-rank tensors:
$$\nabla_j v^i = \partial_j v^i + \Gamma^i_{jk}v^k, \qquad \nabla_j \omega_i = \partial_j \omega_i - \Gamma^k_{ij}\omega_k,$$
$$\nabla_k T^{ij} = \partial_k T^{ij} + \Gamma^i_{km}T^{mj} + \Gamma^j_{km}T^{im}, \qquad \nabla_k T_{ij} = \partial_k T_{ij} - \Gamma^m_{ki}T_{mj} - \Gamma^m_{kj}T_{im}.$$
Every $\nabla_j$ adds $+\Gamma$ for each upper index and $-\Gamma$ for each lower index, and the result is guaranteed to transform as a true tensor of one higher covariant rank! In particular:
\begin{itemize}
  \item \textbf{Metric Compatibility (Ricci's Theorem):} $\nabla_k g_{ij} = \partial_k g_{ij} - \Gamma^m_{ki}g_{mj} - \Gamma^m_{kj}g_{im} = 0$ identically, so metric tensors commute freely inside covariant derivatives and inner products stay constant along parallel transport.
  \item \textbf{True Acceleration Vector:} The directional covariant derivative along velocity $\dot{q}^j$ gives $a^k = \dot{q}^j\nabla_j\dot{q}^k = \ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j$, explaining centripetal and Coriolis forces geometrically.
  \item \textbf{Parallel Transport:} A vector field $\mathbf{v}(t)$ moves without twisting relative to the geometry along $q^j(t)$ when $\dfrac{Dv^i}{dt} \equiv \dot{q}^j\nabla_j v^i = \dot{v}^i + \Gamma^i_{jk}v^k\dot{q}^j = 0$.
\end{itemize}`,
          },
          {
            id: '11-4-divergence-curvature',
            heading: 'Voss–Weyl Divergence, Laplace–Beltrami Operator, and Intrinsic Curvature',
            bodyTex: String.raw`Contracting the upper index with one lower index in $\Gamma^i_{ij}$ cancels the antisymmetric terms in the metric formula, leaving $\Gamma^i_{ij} = \dfrac{1}{2}g^{im}\partial_j g_{im}$. Using Jacobi's determinant derivative $\partial_j g = g\,g^{im}\partial_j g_{im}$, we obtain the **Voss–Weyl identity**:
$$\Gamma^i_{ij} = \dfrac{1}{2g}\dfrac{\partial g}{\partial q^j} = \dfrac{1}{\sqrt{g}}\dfrac{\partial\sqrt{g}}{\partial q^j}.$$
Substituting this into $\nabla_i v^i = \partial_i v^i + \Gamma^i_{ij}v^j$ yields the universal **covariant divergence** and **Laplace–Beltrami operator** for any orthogonal or skewed metric:
$$\nabla\cdot\mathbf{v} = \nabla_i v^i = \dfrac{1}{\sqrt{g}}\dfrac{\partial}{\partial q^i}\bigl(\sqrt{g}\,v^i\bigr), \qquad \nabla^2\Phi = \nabla_i(g^{ij}\partial_j\Phi) = \dfrac{1}{\sqrt{g}}\dfrac{\partial}{\partial q^i}\!\left(\sqrt{g}\,g^{ij}\dfrac{\partial\Phi}{\partial q^j}\right).$$

Finally, unlike partial derivatives ($\partial_j\partial_k = \partial_k\partial_j$), **covariant derivatives do not commute in curved space**. Computing the commutator defines the rank-4 **Riemann curvature tensor**:
$$[\nabla_j, \nabla_k]v^l = R^l_{\;ijk}v^i, \qquad R^l_{\;ijk} = \partial_j\Gamma^l_{ik} - \partial_k\Gamma^l_{ij} + \Gamma^l_{jm}\Gamma^m_{ik} - \Gamma^l_{km}\Gamma^m_{ij}.$$
If a space is **flat** (such as $\mathbb{R}^3$ written in polar, cylindrical, or spherical coordinates), then $R^l_{\;ijk} = 0$ identically everywhere even though $\Gamma^k_{ij} \neq 0$, and parallel transport around a closed loop brings every vector back unchanged. On an **intrinsically curved manifold** (like a sphere $S^2$ of radius $R$ with Gaussian curvature $K = R_{\theta\phi\theta\phi}/\det g = 1/R^2$), $R^l_{\;ijk} \neq 0$ and closed-loop parallel transport rotates tangent vectors by a path-dependent **holonomy angle** $\Delta\alpha = \iint K\,dA$.`,
          },
        ],
        visualId: 'tensor-covariant-derivative',
        workedExamples: [
          {
            id: 'ex-11-4-1',
            number: 'Example 11.4.1',
            title: String.raw`Polar Christoffel Symbols, Acceleration, and Exact Covariant Cancellation`,
            promptTex: String.raw`In plane polar coordinates $(q^1, q^2) = (r, \theta)$ with $ds^2 = dr^2 + r^2\,d\theta^2$, (a) find all $\Gamma^k_{ij}$ using the Euler–Lagrange geodesic shortcut, (b) recover the polar acceleration $(a^r, a^\theta)$, and (c) verify $\nabla_\theta v^r = 0$ for the spatially constant Cartesian vector $\mathbf{v} = \hat{\mathbf{i}}$.`,
            solutionTex: String.raw`\textbf{(a)} With $L = \dfrac{1}{2}(\dot{r}^2 + r^2\dot{\theta}^2)$, the Euler–Lagrange equations are
$$\dfrac{d}{dt}(\dot{r}) - r\dot{\theta}^2 = 0 \implies \ddot{r} - r\dot{\theta}^2 = 0,$$
$$\dfrac{d}{dt}(r^2\dot{\theta}) = 0 \implies r^2\ddot{\theta} + 2r\dot{r}\dot{\theta} = 0 \implies \ddot{\theta} + \dfrac{2}{r}\dot{r}\dot{\theta} = 0.$$
Comparing with $\ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j = 0$ (noting $2\Gamma^\theta_{r\theta}\dot{r}\dot{\theta}$ combines the two equal mixed terms):
$$\Gamma^r_{\theta\theta} = -r, \qquad \Gamma^\theta_{r\theta} = \Gamma^\theta_{\theta r} = \dfrac{1}{r}, \qquad \text{all other } \Gamma^k_{ij} = 0.$$

\textbf{(b)} Substituting into $a^k = \ddot{q}^k + \Gamma^k_{ij}\dot{q}^i\dot{q}^j$ gives the contravariant acceleration components $a^r = \ddot{r} - r\dot{\theta}^2$ (centripetal term) and $a^\theta = \ddot{\theta} + \dfrac{2}{r}\dot{r}\dot{\theta}$ (Euler + Coriolis terms, with physical tangential component $r a^\theta = r\ddot{\theta} + 2\dot{r}\dot{\theta}$).

\textbf{(c)} Expanding $\hat{\mathbf{i}} = \cos\theta\,\hat{\mathbf{e}}_r - \sin\theta\,\hat{\mathbf{e}}_\theta = \cos\theta\,\mathbf{e}_r - \dfrac{\sin\theta}{r}\mathbf{e}_\theta$ gives $v^r = \cos\theta$ and $v^\theta = -\dfrac{\sin\theta}{r}$. Thus
$$\nabla_\theta v^r = \partial_\theta v^r + \Gamma^r_{\theta r}v^r + \Gamma^r_{\theta\theta}v^\theta = (-\sin\theta) + 0 + (-r)\left(-\dfrac{\sin\theta}{r}\right) = -\sin\theta + \sin\theta = 0!$$`,
          },
          {
            id: 'ex-11-4-2',
            number: 'Example 11.4.2',
            title: String.raw`Spherical Laplace–Beltrami Operator via the Voss–Weyl Identity`,
            promptTex: String.raw`Use $g_{ij} = \operatorname{diag}(1, r^2, r^2\sin^2\theta)$, $g^{ij} = \operatorname{diag}(1, r^{-2}, r^{-2}\sin^{-2}\theta)$, and $\sqrt{g} = r^2\sin\theta$ in the Voss–Weyl Laplacian formula to derive $\nabla^2\psi$ in spherical coordinates.`,
            solutionTex: String.raw`Applying $\nabla^2\psi = \dfrac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,g^{ij}\partial_j\psi)$ across $i = r, \theta, \phi$ (all cross terms vanish because $g^{ij}$ is diagonal):
\begin{align*}
\nabla^2\psi &= \dfrac{1}{r^2\sin\theta}\left[\dfrac{\partial}{\partial r}\!\left(r^2\sin\theta \cdot 1 \cdot \dfrac{\partial\psi}{\partial r}\right) + \dfrac{\partial}{\partial\theta}\!\left(r^2\sin\theta \cdot \dfrac{1}{r^2}\dfrac{\partial\psi}{\partial\theta}\right) + \dfrac{\partial}{\partial\phi}\!\left(r^2\sin\theta \cdot \dfrac{1}{r^2\sin^2\theta}\dfrac{\partial\psi}{\partial\phi}\right)\right] \\
&= \dfrac{1}{r^2}\dfrac{\partial}{\partial r}\!\left(r^2\dfrac{\partial\psi}{\partial r}\right) + \dfrac{1}{r^2\sin\theta}\dfrac{\partial}{\partial\theta}\!\left(\sin\theta\dfrac{\partial\psi}{\partial\theta}\right) + \dfrac{1}{r^2\sin^2\theta}\dfrac{\partial^2\psi}{\partial\phi^2}.
\end{align*}
This recovers the exact radial and angular ($\hat{L}^2 / \hbar^2$) kinetic energy decomposition of the Hydrogen atom Schrödinger equation in two lines.`,
          },
          {
            id: 'ex-11-4-3',
            number: 'Example 11.4.3',
            title: String.raw`Christoffel Symbols, Geodesics, and Gaussian Curvature of a Sphere`,
            promptTex: String.raw`A 2-sphere $S^2$ of fixed radius $R$ has coordinates $(\theta, \phi)$ and metric $ds^2 = R^2(d\theta^2 + \sin^2\theta\,d\phi^2)$. Compute its Christoffel symbols, verify that the equator $\theta = \pi/2$ is a geodesic, and compute the Riemann component $R^\theta_{\;\phi\theta\phi}$ and Gaussian curvature $K = R_{\theta\phi\theta\phi}/\det g$.`,
            solutionTex: String.raw`From $L = \dfrac{1}{2}R^2(\dot{\theta}^2 + \sin^2\theta\,\dot{\phi}^2)$, Euler–Lagrange gives
$$\ddot{\theta} - \sin\theta\cos\theta\,\dot{\phi}^2 = 0, \qquad \dfrac{d}{dt}(\sin^2\theta\,\dot{\phi}) = 0 \implies \ddot{\phi} + 2\cot\theta\,\dot{\theta}\dot{\phi} = 0.$$
Reading off the non-zero Christoffel symbols:
$$\Gamma^\theta_{\phi\phi} = -\sin\theta\cos\theta, \qquad \Gamma^\phi_{\theta\phi} = \Gamma^\phi_{\phi\theta} = \cot\theta.$$
On the equator $\theta(t) = \pi/2$ ($\dot{\theta} = \ddot{\theta} = 0$), $\cos(\pi/2) = 0$ and $\cot(\pi/2) = 0$, so both geodesic equations reduce to $0 = 0$ and $\ddot{\phi} = 0$ (constant-speed great circle!).

Now compute $R^\theta_{\;\phi\theta\phi} = \partial_\theta\Gamma^\theta_{\phi\phi} - \partial_\phi\Gamma^\theta_{\phi\theta} + \Gamma^\theta_{\theta m}\Gamma^m_{\phi\phi} - \Gamma^\theta_{\phi m}\Gamma^m_{\phi\theta}$:
- $\partial_\theta(-\sin\theta\cos\theta) = \sin^2\theta - \cos^2\theta$,
- $\Gamma^\theta_{\phi\theta} = 0$ and $\Gamma^\theta_{\theta m} = 0$ for $m \in \{\theta, \phi\}$,
- $-\Gamma^\theta_{\phi\phi}\Gamma^\phi_{\phi\theta} = -(-\sin\theta\cos\theta)(\cot\theta) = +\cos^2\theta$.

Adding gives $R^\theta_{\;\phi\theta\phi} = (\sin^2\theta - \cos^2\theta) + \cos^2\theta = \sin^2\theta$. Lowering the first index with $g_{\theta\theta} = R^2$ gives $R_{\theta\phi\theta\phi} = R^2\sin^2\theta$, and since $\det g = R^4\sin^2\theta$,
$$K = \dfrac{R_{\theta\phi\theta\phi}}{\det g} = \dfrac{R^2\sin^2\theta}{R^4\sin^2\theta} = \dfrac{1}{R^2} > 0,$$
independent of $(\theta, \phi)$ and strictly positive.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-11-4-1',
            number: '11.13',
            title: 'Cylindrical Christoffel Symbols and Geodesics',
            difficulty: 'Foundational',
            promptTex: String.raw`For cylindrical coordinates $(\rho, \phi, z)$ with $ds^2 = d\rho^2 + \rho^2\,d\phi^2 + dz^2$, find all non-zero $\Gamma^k_{ij}$ and write the three geodesic equations. Verify that constant-speed straight lines parallel to the $x$-axis satisfy them.`,
            hintTex: String.raw`Use $L = \dfrac{1}{2}(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2)$ and test $\rho\cos\phi = x_0 + v_0 t$, $\rho\sin\phi = y_0$.`,
            solutionTex: String.raw`Euler–Lagrange on $L = \dfrac{1}{2}(\dot{\rho}^2 + \rho^2\dot{\phi}^2 + \dot{z}^2)$ gives $\ddot{\rho} - \rho\dot{\phi}^2 = 0$, $\ddot{\phi} + \dfrac{2}{\rho}\dot{\rho}\dot{\phi} = 0$, and $\ddot{z} = 0$. Hence
$$\Gamma^\rho_{\phi\phi} = -\rho, \qquad \Gamma^\phi_{\rho\phi} = \Gamma^\phi_{\phi\rho} = \dfrac{1}{\rho},$$
and all others vanish. For a line $x(t) = v_0 t, y(t) = y_0, z(t) = z_0$, we have $\rho^2\dot{\phi} = x\dot{y} - y\dot{x} = -y_0 v_0$ (constant angular momentum!), which implies $\dfrac{d}{dt}(\rho^2\dot{\phi}) = 0$, while $\ddot{\rho} - \rho\dot{\phi}^2 = a^\rho = \ddot{x}\cos\phi + \ddot{y}\sin\phi = 0$.`,
          },
          {
            id: 'prob-11-4-2',
            number: '11.14',
            title: 'Complete Covariant Vanishing of a Constant Planar Field',
            difficulty: 'Standard',
            promptTex: String.raw`Let $\mathbf{v} = v_x\hat{\mathbf{i}} + v_y\hat{\mathbf{j}}$ be a spatially constant vector field in the plane. Express its polar contravariant components $(v^r, v^\theta)$, and compute **all four** covariant derivatives $\nabla_r v^r$, $\nabla_\theta v^r$, $\nabla_r v^\theta$, and $\nabla_\theta v^\theta$, confirming every one is identically zero.`,
            hintTex: String.raw`Write $\hat{\mathbf{i}} = \cos\theta\,\mathbf{e}_r - \dfrac{\sin\theta}{r}\mathbf{e}_\theta$ and $\hat{\mathbf{j}} = \sin\theta\,\mathbf{e}_r + \dfrac{\cos\theta}{r}\mathbf{e}_\theta$.`,
            solutionTex: String.raw`In the polar coordinate basis, $v^r = v_x\cos\theta + v_y\sin\theta$ and $v^\theta = \dfrac{-v_x\sin\theta + v_y\cos\theta}{r}$.
\begin{itemize}
  \item $\nabla_r v^r = \partial_r v^r + 0 = 0$.
  \item $\nabla_\theta v^r = (-v_x\sin\theta + v_y\cos\theta) + (-r)\left(\dfrac{-v_x\sin\theta + v_y\cos\theta}{r}\right) = 0$.
  \item $\nabla_r v^\theta = \partial_r v^\theta + \Gamma^\theta_{r\theta}v^\theta = -\dfrac{v^\theta}{r} + \dfrac{1}{r}v^\theta = 0$.
  \item $\nabla_\theta v^\theta = \dfrac{-v_x\cos\theta - v_y\sin\theta}{r} + \Gamma^\theta_{\theta r}v^r = -\dfrac{v^r}{r} + \dfrac{v^r}{r} = 0$.
\end{itemize}`,
          },
          {
            id: 'prob-11-4-3',
            number: '11.15',
            title: 'Voss–Weyl Divergence and Laplacian in Parabolic Coordinates',
            difficulty: 'Standard',
            promptTex: String.raw`From Problem 11.12, 2D parabolic coordinates $(u, v)$ have $g_{ij} = (u^2 + v^2)I_2$. Use the Voss–Weyl formulas to write both the divergence $\nabla\cdot\mathbf{F}$ (in terms of $F^u, F^v$) and the 2D Laplacian $\nabla^2\Phi$.`,
            hintTex: String.raw`Notice $\sqrt{g} = u^2 + v^2$ cancels against $g^{uu} = g^{vv} = (u^2 + v^2)^{-1}$ inside the Laplacian!`,
            solutionTex: String.raw`Here $\sqrt{g} = u^2 + v^2$ and $g^{uu} = g^{vv} = \dfrac{1}{u^2 + v^2}$. By Voss–Weyl:
$$\nabla\cdot\mathbf{F} = \dfrac{1}{u^2 + v^2}\left[\dfrac{\partial}{\partial u}\bigl((u^2 + v^2)F^u\bigr) + \dfrac{\partial}{\partial v}\bigl((u^2 + v^2)F^v\bigr)\right].$$
For the Laplacian, $\sqrt{g}\,g^{uu} = 1$ and $\sqrt{g}\,g^{vv} = 1$, giving the conformal result
$$\nabla^2\Phi = \dfrac{1}{u^2 + v^2}\left(\dfrac{\partial^2\Phi}{\partial u^2} + \dfrac{\partial^2\Phi}{\partial v^2}\right).$$`,
          },
          {
            id: 'prob-11-4-4',
            number: '11.16',
            title: 'Parallel-Transport Holonomy Around a Latitude Circle on $S^2$',
            difficulty: 'Derivation',
            promptTex: String.raw`On a unit sphere $S^2$ ($R = 1$), parallel-transport a tangent vector $(v^\theta, v^\phi)$ eastward around the circle of constant colatitude $\theta = \theta_0$ from $\phi = 0$ to $\phi = 2\pi$, starting at $(v^\theta(0), v^\phi(0)) = (1, 0)$. Solve the parallel transport ODEs $\dot{v}^k + \Gamma^k_{ij}v^i\dot{q}^j = 0$ (with $t = \phi$) and show that the returned vector is rotated by the holonomy angle $\Delta\alpha = 2\pi(1 - \cos\theta_0) = K\cdot\text{Area}(\text{cap})$.`,
            hintTex: String.raw`Introduce physical components $u = v^\theta$ and $w = \sin\theta_0\,v^\phi$ to decouple into harmonic oscillation in $\phi$.`,
            solutionTex: String.raw`Along $\theta = \theta_0$ ($\dot{\theta} = 0$, $\dot{\phi} = 1$), the parallel-transport equations reduce to
$$\dfrac{dv^\theta}{d\phi} + \Gamma^\theta_{\phi\phi}v^\phi = 0 \implies \dfrac{dv^\theta}{d\phi} = \sin\theta_0\cos\theta_0\,v^\phi,$$
$$\dfrac{dv^\phi}{d\phi} + \Gamma^\phi_{\phi\theta}v^\theta = 0 \implies \dfrac{dv^\phi}{d\phi} = -\cot\theta_0\,v^\theta.$$
Rewriting in terms of unit-frame components $u = v^\theta$ and $w = \sin\theta_0\,v^\phi$:
$$\dfrac{du}{d\phi} = (\cos\theta_0)\,w, \qquad \dfrac{dw}{d\phi} = -(\cos\theta_0)\,u.$$
With $(u(0), w(0)) = (1, 0)$, the unique solution is
$$u(\phi) = \cos(\phi\cos\theta_0), \qquad w(\phi) = -\sin(\phi\cos\theta_0).$$
At $\phi = 2\pi$, the vector sits at angle $-2\pi\cos\theta_0$ relative to the starting meridian $\hat{\mathbf{e}}_\theta$, differing from a full $2\pi$ turn by $\Delta\alpha = 2\pi(1 - \cos\theta_0)$. Since the enclosed polar cap has area $\int_0^{2\pi}\!\!\int_0^{\theta_0}\sin\theta\,d\theta\,d\phi = 2\pi(1 - \cos\theta_0)$ and $K = 1$, $\Delta\alpha = K\cdot\text{Area}(\text{cap})$ exactly (Gauss–Bonnet theorem).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Christoffel Symbols from Metric',
            formulaTex: String.raw`\Gamma^k_{ij} = \dfrac{1}{2}g^{km}\bigl(\partial_j g_{mi} + \partial_i g_{mj} - \partial_m g_{ij}\bigr) = \Gamma^k_{ji}`,
            conditionNote: String.raw`Computed fastest via Euler–Lagrange on $L = \dfrac{1}{2}g_{ij}\dot{q}^i\dot{q}^j$`,
          },
          {
            name: 'Covariant Derivatives & Ricci Theorem',
            formulaTex: String.raw`\nabla_j v^i = \partial_j v^i + \Gamma^i_{jk}v^k, \qquad \nabla_j \omega_i = \partial_j \omega_i - \Gamma^k_{ij}\omega_k, \qquad \nabla_k g_{ij} = 0`,
            conditionNote: String.raw`Adds $+\Gamma$ for upper indices and $-\Gamma$ for lower indices`,
          },
          {
            name: 'Voss–Weyl Divergence & Laplace–Beltrami',
            formulaTex: String.raw`\nabla\cdot\mathbf{v} = \dfrac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,v^i), \qquad \nabla^2\Phi = \dfrac{1}{\sqrt{g}}\partial_i(\sqrt{g}\,g^{ij}\partial_j\Phi)`,
            conditionNote: String.raw`Exact in both orthogonal and skewed curvilinear coordinates`,
          },
          {
            name: 'Riemann Curvature Tensor',
            formulaTex: String.raw`[\nabla_j, \nabla_k]v^l = R^l_{\;ijk}v^i, \qquad R^l_{\;ijk} = \partial_j\Gamma^l_{ik} - \partial_k\Gamma^l_{ij} + \Gamma^l_{jm}\Gamma^m_{ik} - \Gamma^l_{km}\Gamma^m_{ij}`,
            conditionNote: String.raw`Vanishes identically in flat space; determines Gaussian curvature $K = R_{1212}/\det g$ in 2D`,
          },
        ],
        commonMistakes: [
          String.raw`Treating $\Gamma^k_{ij}$ as a rank-3 tensor (a flat coordinate grid has $\Gamma = 0$, whereas polar coordinates have $\Gamma^r_{\theta\theta} = -r \neq 0$).`,
          String.raw`Forgetting to double-count symmetric mixed terms in Euler–Lagrange ($\ddot{q}^k + \Gamma^k_{12}\dot{q}^1\dot{q}^2 + \Gamma^k_{21}\dot{q}^2\dot{q}^1 = \ddot{q}^k + 2\Gamma^k_{12}\dot{q}^1\dot{q}^2$, so the coefficient of $\dot{q}^1\dot{q}^2$ must be divided by $2$).`,
          String.raw`Assuming non-zero Christoffel symbols imply curved space (polar, cylindrical, and spherical coordinates in $\mathbb{R}^3$ have $\Gamma \neq 0$ but Riemann curvature $R^l_{\;ijk} = 0$ identically).`,
        ],
      },
    ],
  };

export default chapter;
