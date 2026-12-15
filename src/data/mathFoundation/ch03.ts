import type { MathChapterGroup } from '../mathFoundationSyllabus';

const chapter: MathChapterGroup = {
    number: 3,
    title: 'Linear Algebra',
    subtitle: 'Matrix algebra, linear systems, determinants, vector spaces, and Hermitian diagonalization.',
    sections: [
      {
        id: '3-1',
        chapterNumber: 3,
        sectionCode: '3.1',
        title: 'Matrix Algebra, Operations, and Special Matrices',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: [],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Symmetric Hamiltonian and topological adjacency matrices encoding pi-bond connectivity.',
          },
          {
            pageId: 'molecular-geometry',
            label: 'Molecular Geometry & VSEPR',
            context: 'Orthogonal rotation and reflection matrices acting on molecular coordinates.',
          },
        ],
        learningObjectives: [
          String.raw`Perform matrix addition, scalar multiplication, and non-commutative matrix multiplication $AB$ using index notation.`,
          String.raw`Compute transposes $A^T$, Hermitian conjugates $A^\dagger$, and traces $\operatorname{Tr}(A)$, applying reversal rules cleanly.`,
          String.raw`Identify diagonal, symmetric, skew-symmetric, Hermitian, orthogonal, and unitary matrices.`,
          String.raw`Invert nonsingular matrices via the $2\times 2$ explicit formula and Gauss-Jordan elimination $[A \mid I] \longrightarrow [I \mid A^{-1}]$.`,
        ],
        overviewTex: String.raw`Before solving linear systems or computing eigenvalues, we need the grammar of matrices themselves. A matrix is far more than a rectangular grid of numbers: it is an operator that stretches, shears, reflects, or rotates vectors, and multiplying two matrices corresponds to applying one linear transformation after another.

Because composition of geometric actions depends on order, matrix multiplication is fundamentally \textbf{non-commutative} ($AB \neq BA$). Special matrix families ($A^T = A$, $A^\dagger = A$, $Q^T Q = I$, $U^\dagger U = I$) preserve symmetry, real energy eigenvalues, or geometric lengths, making them the algebraic backbone of quantum chemistry and molecular symmetry.`,
        lectureBlocks: [
          {
            id: 'sec-3-1-operations',
            heading: '1. Matrix Dimensions, Index Notation & Matrix Multiplication',
            bodyTex: String.raw`An $m \times n$ matrix $A = [a_{ij}]$ has $m$ rows and $n$ columns, where $a_{ij}$ sits in row $i$ ($1 \le i \le m$) and column $j$ ($1 \le j \le n$). Matrices of identical dimensions add and scale entrywise: $(cA + B)_{ij} = c\,a_{ij} + b_{ij}$. Multiplication, however, pairs rows of the left factor with columns of the right factor.

\begin{definition}[Matrix Product & Trace]
Let $A$ be an $m \times p$ matrix and $B$ be a $p \times n$ matrix (inner dimensions match). Their product $C = AB$ is the $m \times n$ matrix whose $(i, j)$ entry is:
\begin{equation}
(AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}.
\end{equation}
For a square $n \times n$ matrix $A$, the \textbf{trace} is the sum of its main diagonal entries:
\begin{equation}
\operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii}.
\end{equation}
\end{definition}

While matrix multiplication is associative ($(AB)C = A(BC)$) and distributive ($A(B + C) = AB + AC$), two everyday scalar rules \textbf{fail}:
\begin{itemize}
  \item \textbf{Non-commutativity:} Even when $AB$ and $BA$ are both defined, generally $AB \neq BA$. The difference $[A, B] = AB - BA$ is the \textbf{commutator}, which measures whether two quantum observables can be known simultaneously.
  \item \textbf{Zero divisors & cancellation:} $AB = 0$ does \emph{not} imply $A = 0$ or $B = 0$.
\end{itemize}
Even though $AB \neq BA$, the trace always obeys the \textbf{cyclic property} $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$ whenever both products are square.`,
          },
          {
            id: 'sec-3-1-special',
            heading: '2. Transpose, Hermitian Adjoint & Special Matrix Families',
            bodyTex: String.raw`Flipping rows and columns defines the \textbf{transpose} $(A^T)_{ij} = a_{ji}$. When entries are complex numbers, combining transposition with complex conjugation yields the \textbf{Hermitian conjugate} (or adjoint):
$$A^\dagger = (A^*)^T, \qquad (A^\dagger)_{ij} = a_{ji}^*.$$
Notice both operations reverse the order of multiplication:
$$(AB)^T = B^T A^T, \qquad (AB)^\dagger = B^\dagger A^\dagger.$$

\begin{definition}[Fundamental Square Matrix Classes]
Let $I_n = [\delta_{ij}]$ denote the $n \times n$ identity matrix ($\delta_{ij} = 1$ if $i = j$, else $0$):
\begin{itemize}
  \item \textbf{Diagonal & Triangular:} $D$ is diagonal if $d_{ij} = 0$ for $i \neq j$; upper (lower) triangular matrices vanish below (above) the main diagonal.
  \item \textbf{Symmetric & Skew-Symmetric:} $A^T = A$ (symmetric) vs. $A^T = -A$ (skew-symmetric, forcing diagonal entries $a_{ii} = 0$).
  \item \textbf{Hermitian:} $A^\dagger = A$, forcing every diagonal entry $a_{ii} = a_{ii}^*$ to be real and $a_{ji} = a_{ij}^*$.
  \item \textbf{Orthogonal & Unitary:} A real matrix $Q$ is \textbf{orthogonal} if $Q^T Q = Q Q^T = I_n$; a complex matrix $U$ is \textbf{unitary} if $U^\dagger U = U U^\dagger = I_n$.
\end{itemize}
\end{definition}

Every square matrix splits uniquely into a symmetric plus skew-symmetric part:
$$A = \dfrac{1}{2}(A + A^T) + \dfrac{1}{2}(A - A^T).$$`,
          },
          {
            id: 'sec-3-1-inverses',
            heading: '3. Matrix Inverses & Gauss-Jordan Inversion',
            bodyTex: String.raw`A square $n \times n$ matrix $A$ is \textbf{invertible} (or \textbf{nonsingular}) if there exists an $n \times n$ matrix $A^{-1}$ such that
$$A A^{-1} = A^{-1} A = I_n.$$
When an inverse exists, it is unique. A matrix with no inverse is called \textbf{singular}. Just like transposes, inverses reverse product order:
\begin{equation}
(AB)^{-1} = B^{-1} A^{-1}.
\end{equation}

For any $2 \times 2$ matrix with $ad - bc \neq 0$, the inverse has a direct closed-form formula:
\begin{equation}
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix} \implies A^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}.
\end{equation}
For $3 \times 3$ and larger matrices, we compute $A^{-1}$ systematically via \textbf{Gauss-Jordan inversion}: form the $n \times 2n$ block matrix $[A \mid I_n]$ and apply elementary row operations until the left half reaches $I_n$; the right half automatically transforms into $A^{-1}$:
$$[A \mid I_n] \xrightarrow{\text{RREF}} [I_n \mid A^{-1}].$$
If the left block produces a row of zeros before reaching $I_n$, then $A$ is singular and $A^{-1}$ does not exist.

\begin{remark}[Rotations & Adjacency Matrices in Chemistry]
The 2D molecular rotation matrix $R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ is orthogonal ($R(\theta)^T R(\theta) = I_2$), so undoing a rotation requires no elimination: $R(\theta)^{-1} = R(\theta)^T = R(-\theta)$. In Hückel theory, the $\pi$-connectivity of a conjugated molecule is stored in a real symmetric adjacency matrix ($A^T = A$).
\end{remark}`,
          },
        ],
        visualId: 'matrix-algebra-transforms',
        workedExamples: [
          {
            id: 'ex-3-1-1',
            number: 'Example 3.1.1',
            title: 'Non-Commutativity, Commutator & Trace Cyclic Property',
            promptTex: String.raw`Given $A = \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}$, compute $AB$, $BA$, the commutator $[A, B] = AB - BA$, and verify that $\operatorname{Tr}(AB) = \operatorname{Tr}(BA)$.`,
            stepsNote: String.raw`Entry $(i, j)$ of a product equals the dot product of row $i$ of the left matrix with column $j$ of the right matrix.`,
            solutionTex: String.raw`\textbf{Step 1: Compute $AB$ and $BA$.}
\begin{align*}
AB &= \begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}\begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}
= \begin{bmatrix} 1(2) + 2(3) & 1(-1) + 2(4) \\ 0(2) - 1(3) & 0(-1) - 1(4) \end{bmatrix}
= \begin{bmatrix} 8 & 7 \\ -3 & -4 \end{bmatrix}, \\
BA &= \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 0 & -1 \end{bmatrix}
= \begin{bmatrix} 2(1) - 1(0) & 2(2) - 1(-1) \\ 3(1) + 4(0) & 3(2) + 4(-1) \end{bmatrix}
= \begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix}.
\end{align*}

\textbf{Step 2: Evaluate the commutator $[A, B] = AB - BA$.}
$$[A, B] = \begin{bmatrix} 8 & 7 \\ -3 & -4 \end{bmatrix} - \begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix} = \begin{bmatrix} 6 & 2 \\ -6 & -6 \end{bmatrix} \neq 0,$$
confirming that $A$ and $B$ do not commute.

\textbf{Step 3: Verify cyclic trace invariance.}
$$\operatorname{Tr}(AB) = 8 + (-4) = 4, \qquad \operatorname{Tr}(BA) = 2 + 2 = 4.$$`,
          },
          {
            id: 'ex-3-1-2',
            number: 'Example 3.1.2',
            title: 'Gauss-Jordan Inversion of a $3\\times 3$ Matrix',
            promptTex: String.raw`Use Gauss-Jordan elimination on $[A \mid I_3]$ to find $A^{-1}$ for
$$A = \begin{bmatrix} 1 & 2 & 1 \\ 2 & 5 & 3 \\ 1 & 3 & 3 \end{bmatrix}.$$`,
            solutionTex: String.raw`\textbf{Step 1: Augment $A$ with $I_3$ and clear column 1.}
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
2 & 5 & 3 & 0 & 1 & 0 \\
1 & 3 & 3 & 0 & 0 & 1
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
0 & 1 & 1 & -2 & 1 & 0 \\
0 & 1 & 2 & -1 & 0 & 1
\end{array}\right].
\end{align*}

\textbf{Step 2: Clear below the second pivot, then back-eliminate upward.}
Apply $R_3 \rightarrow R_3 - R_2$, followed by $R_2 \rightarrow R_2 - R_3$ and $R_1 \rightarrow R_1 - R_3$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 2 & 1 & 1 & 0 & 0 \\
0 & 1 & 1 & -2 & 1 & 0 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - R_3 \\ R_1 \rightarrow R_1 - R_3}}
\left[\begin{array}{ccc|ccc}
1 & 2 & 0 & 0 & 1 & -1 \\
0 & 1 & 0 & -3 & 2 & -1 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right].
\end{align*}
Finally clear column 2 above row 2 with $R_1 \rightarrow R_1 - 2R_2$:
$$\left[\begin{array}{ccc|ccc}
1 & 0 & 0 & 6 & -3 & 1 \\
0 & 1 & 0 & -3 & 2 & -1 \\
0 & 0 & 1 & 1 & -1 & 1
\end{array}\right] \implies A^{-1} = \begin{bmatrix} 6 & -3 & 1 \\ -3 & 2 & -1 \\ 1 & -1 & 1 \end{bmatrix}.$$
Multiplying $A A^{-1}$ confirms every entry matches $I_3$.`,
          },
          {
            id: 'ex-3-1-3',
            number: 'Example 3.1.3',
            title: 'Hermitian and Unitary Properties of a Pauli Spin Matrix',
            promptTex: String.raw`Show that the Pauli spin matrix $\sigma_y = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}$ is both \textbf{Hermitian} ($\sigma_y^\dagger = \sigma_y$) and \textbf{unitary} ($\sigma_y^\dagger \sigma_y = I_2$), and determine $\sigma_y^{-1}$.`,
            solutionTex: String.raw`\textbf{Step 1: Compute the Hermitian adjoint $\sigma_y^\dagger = (\sigma_y^*)^T$.}
Take the complex conjugate of every entry, then transpose rows and columns:
$$\sigma_y^* = \begin{bmatrix} 0 & i \\ -i & 0 \end{bmatrix} \implies \sigma_y^\dagger = (\sigma_y^*)^T = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix} = \sigma_y.$$
Hence $\sigma_y$ is Hermitian.

\textbf{Step 2: Test unitarity $\sigma_y^\dagger \sigma_y = I_2$.}
Using $\sigma_y^\dagger = \sigma_y$ and $i^2 = -1$:
$$\sigma_y^\dagger \sigma_y = \sigma_y^2 = \begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix}\begin{bmatrix} 0 & -i \\ i & 0 \end{bmatrix} = \begin{bmatrix} -i^2 & 0 \\ 0 & -i^2 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2.$$
Thus $\sigma_y$ is unitary, and $\sigma_y^2 = I_2$ implies $\sigma_y^{-1} = \sigma_y^\dagger = \sigma_y$.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-1-1',
            number: '3.1.1',
            title: 'Matrix Dimensions, Products & Transpose Reversal',
            difficulty: 'Foundational',
            promptTex: String.raw`Let $A = \begin{bmatrix} 1 & -2 & 3 \\ 0 & 4 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} 2 & 1 \\ -1 & 0 \\ 3 & 2 \end{bmatrix}$. State which of $A + B$, $AB$, and $BA$ are defined, evaluate $AB$, and verify directly that $(AB)^T = B^T A^T$.`,
            hintTex: String.raw`$A$ is $2 \times 3$ and $B$ is $3 \times 2$; check inner dimensions before multiplying.`,
            solutionTex: String.raw`Because $A$ is $2 \times 3$ and $B$ is $3 \times 2$, $A + B$ is \textbf{undefined} (mismatched shapes), while $AB$ ($2 \times 2$) and $BA$ ($3 \times 3$) are both defined. Computing $AB$:
$$AB = \begin{bmatrix} 1(2) + (-2)(-1) + 3(3) & 1(1) + (-2)(0) + 3(2) \\ 0(2) + 4(-1) + (-1)(3) & 0(1) + 4(0) + (-1)(2) \end{bmatrix} = \begin{bmatrix} 13 & 7 \\ -7 & -2 \end{bmatrix}.$$
Taking the transpose gives $(AB)^T = \begin{bmatrix} 13 & -7 \\ 7 & -2 \end{bmatrix}$. Computing $B^T A^T$ directly:
$$B^T A^T = \begin{bmatrix} 2 & -1 & 3 \\ 1 & 0 & 2 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ -2 & 4 \\ 3 & -1 \end{bmatrix} = \begin{bmatrix} 13 & -7 \\ 7 & -2 \end{bmatrix} = (AB)^T.$$`,
          },
          {
            id: 'prob-3-1-2',
            number: '3.1.2',
            title: 'Symmetric-Skew Decomposition & $2\\times 2$ Inversion',
            difficulty: 'Standard',
            promptTex: String.raw`For $M = \begin{bmatrix} 4 & 5 \\ 1 & 2 \end{bmatrix}$, decompose $M = S + K$ into symmetric ($S^T = S$) and skew-symmetric ($K^T = -K$) parts, then compute $M^{-1}$ using the explicit $2 \times 2$ inverse formula.`,
            hintTex: String.raw`Use $S = \dfrac{1}{2}(M + M^T)$ and $K = \dfrac{1}{2}(M - M^T)$.`,
            solutionTex: String.raw`With $M^T = \begin{bmatrix} 4 & 1 \\ 5 & 2 \end{bmatrix}$:
$$S = \dfrac{1}{2}(M + M^T) = \begin{bmatrix} 4 & 3 \\ 3 & 2 \end{bmatrix}, \qquad K = \dfrac{1}{2}(M - M^T) = \begin{bmatrix} 0 & 2 \\ -2 & 0 \end{bmatrix}.$$
Check: $S^T = S$, $K^T = -K$, and $S + K = \begin{bmatrix} 4 & 5 \\ 1 & 2 \end{bmatrix} = M$. For the inverse, $ad - bc = 4(2) - 5(1) = 3 \neq 0$, so:
$$M^{-1} = \dfrac{1}{3}\begin{bmatrix} 2 & -5 \\ -1 & 4 \end{bmatrix} = \begin{bmatrix} \dfrac{2}{3} & -\dfrac{5}{3} \\ -\dfrac{1}{3} & \dfrac{4}{3} \end{bmatrix}.$$`,
          },
          {
            id: 'prob-3-1-3',
            number: '3.1.3',
            title: '$3\\times 3$ Gauss-Jordan Matrix Inversion',
            difficulty: 'Standard',
            promptTex: String.raw`Find the inverse matrix $A^{-1}$ using Gauss-Jordan elimination on $[A \mid I_3]$ for
$$A = \begin{bmatrix} 1 & 0 & 2 \\ 2 & -1 & 3 \\ 4 & 1 & 8 \end{bmatrix}.$$`,
            solutionTex: String.raw`Clear column 1 using $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 - 4R_1$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
2 & -1 & 3 & 0 & 1 & 0 \\
4 & 1 & 8 & 0 & 0 & 1
\end{array}\right]
&\longrightarrow
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & -1 & -1 & -2 & 1 & 0 \\
0 & 1 & 0 & -4 & 0 & 1
\end{array}\right].
\end{align*}
Swap $R_2 \leftrightarrow R_3$, then eliminate row 3 via $R_3 \rightarrow R_3 + R_2$ and $R_3 \rightarrow -R_3$:
\begin{align*}
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & -1 & -1 & -2 & 1 & 0
\end{array}\right]
&\longrightarrow
\left[\begin{array}{ccc|ccc}
1 & 0 & 2 & 1 & 0 & 0 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & 0 & 1 & 6 & -1 & -1
\end{array}\right].
\end{align*}
Finally apply $R_1 \rightarrow R_1 - 2R_3$:
$$\left[\begin{array}{ccc|ccc}
1 & 0 & 0 & -11 & 2 & 2 \\
0 & 1 & 0 & -4 & 0 & 1 \\
0 & 0 & 1 & 6 & -1 & -1
\end{array}\right] \implies A^{-1} = \begin{bmatrix} -11 & 2 & 2 \\ -4 & 0 & 1 \\ 6 & -1 & -1 \end{bmatrix}.$$`,
          },
          {
            id: 'prob-3-1-4',
            number: '3.1.4',
            title: 'Orthogonal 2D Rotation Group & Product Inverse',
            difficulty: 'Derivation',
            promptTex: String.raw`For the 2D counterclockwise rotation matrix $R(\theta) = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$:
(a) prove that $R(\theta)^T R(\theta) = I_2$ so $R(\theta)^{-1} = R(-\theta)$;
(b) compute $R(\alpha)R(\beta)$ explicitly to prove $R(\alpha)R(\beta) = R(\alpha + \beta)$.`,
            solutionTex: String.raw`\textbf{Part (a): Verify orthogonality.}
\begin{align*}
R(\theta)^T R(\theta) &= \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix} \\
&= \begin{bmatrix} \cos^2\theta + \sin^2\theta & 0 \\ 0 & \sin^2\theta + \cos^2\theta \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix} = I_2.
\end{align*}
Because $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$, we have $R(\theta)^{-1} = R(\theta)^T = R(-\theta)$.

\textbf{Part (b): Composition of rotations.}
\begin{align*}
R(\alpha)R(\beta) &= \begin{bmatrix} \cos\alpha\cos\beta - \sin\alpha\sin\beta & -(\cos\alpha\sin\beta + \sin\alpha\cos\beta) \\ \sin\alpha\cos\beta + \cos\alpha\sin\beta & \cos\alpha\cos\beta - \sin\alpha\sin\beta \end{bmatrix} \\
&= \begin{bmatrix} \cos(\alpha+\beta) & -\sin(\alpha+\beta) \\ \sin(\alpha+\beta) & \cos(\alpha+\beta) \end{bmatrix} = R(\alpha+\beta).
\end{align*}`,
          },
        ],
        formulaSheet: [
          {
            name: 'Matrix Product Entry',
            formulaTex: String.raw`\displaystyle (AB)_{ij} = \sum_{k=1}^{p} a_{ik} b_{kj}`,
            conditionNote: String.raw`Defined when $A$ is $m \times p$ and $B$ is $p \times n$; generally $AB \neq BA$`,
          },
          {
            name: 'Trace & Cyclic Property',
            formulaTex: String.raw`\displaystyle \operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii}, \qquad \operatorname{Tr}(AB) = \operatorname{Tr}(BA)`,
            conditionNote: String.raw`Linear and invariant under cyclic permutations`,
          },
          {
            name: 'Transpose & Adjoint Reversal',
            formulaTex: String.raw`\displaystyle (AB)^T = B^T A^T, \qquad (AB)^\dagger = B^\dagger A^\dagger`,
            conditionNote: String.raw`Where $A^\dagger = (A^*)^T$ is the conjugate transpose`,
          },
          {
            name: '$2\\times 2$ Matrix Inverse',
            formulaTex: String.raw`\displaystyle \begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}`,
            conditionNote: String.raw`Exists if and only if $ad - bc \neq 0$; also $(AB)^{-1} = B^{-1}A^{-1}$`,
          },
          {
            name: 'Hermitian & Unitary Criteria',
            formulaTex: String.raw`\displaystyle A^\dagger = A \;\text{(Hermitian)}, \qquad U^\dagger U = I \;\text{(Unitary)}`,
            conditionNote: String.raw`Real special cases: symmetric ($A^T = A$) and orthogonal ($Q^T Q = I$)`,
          },
        ],
        commonMistakes: [
          String.raw`Assuming $AB = BA$: matrix multiplication is generally non-commutative, and even dimension compatibility can fail for $BA$ when $AB$ exists.`,
          String.raw`Forgetting to reverse factor order in $(AB)^T = B^T A^T$, $(AB)^\dagger = B^\dagger A^\dagger$, and $(AB)^{-1} = B^{-1} A^{-1}$.`,
          String.raw`Taking the transpose $A^T$ instead of the conjugate transpose $A^\dagger = (A^*)^T$ when testing whether a complex matrix is Hermitian or unitary.`,
          String.raw`Swapping the wrong signs or forgetting to divide by $ad - bc$ when applying the explicit $2 \times 2$ inverse formula.`,
        ],
      },
      {
        id: '3-2',
        chapterNumber: 3,
        sectionCode: '3.2',
        title: 'Linear Systems, Row Reduction, and Rank',
        status: 'published',
        estimatedMinutes: 30,
        prerequisites: ['3-1'],
        chemistryConnections: [
          {
            pageId: 'equation-balancer',
            label: 'Stoichiometric Equation Balancer',
            context: 'Null-space kernel vectors of elemental composition matrices.',
          },
        ],
        learningObjectives: [
          'Encode linear systems as augmented matrices and reduce them systematically to row echelon form (REF) and reduced row echelon form (RREF).',
          'Classify consistent (unique vs. infinitely many solutions) and inconsistent systems using pivot positions and matrix rank.',
          'Write general solution sets in parametric vector form separating a particular solution from the null space (kernel).',
          'Apply the Rank-Nullity Theorem to solve chemical stoichiometry conservation equations.',
        ],
        overviewTex: String.raw`Systems of simultaneous linear equations appear across physical chemistry whenever conservation laws, multicomponent spectroscopic Beer-Lambert mixtures, or steady-state kinetic rate networks are coupled together. Rather than solving equations ad hoc by substitution, matrix elimination turns every linear system $A\mathbf{x} = \mathbf{b}$ into an invariant canonical structure.

By counting pivots in the reduced matrix, we extract the \textbf{rank} and \textbf{nullity} of $A$, determine immediately whether a solution exists and whether it is unique, and characterize all degrees of freedom as vectors in the null space $\ker(A)$.`,
        lectureBlocks: [
          {
            id: 'sec-3-2-rref',
            heading: '1. Augmented Matrices, Row Operations & RREF',
            bodyTex: String.raw`A system of $m$ linear equations in $n$ unknowns $x_1, x_2, \dots, x_n$ is written in compact matrix form as $A\mathbf{x} = \mathbf{b}$ and stored as an $m \times (n + 1)$ \textbf{augmented matrix} $[A \mid \mathbf{b}]$. Three \textbf{elementary row operations} transform $[A \mid \mathbf{b}]$ without changing its solution set:
\begin{enumerate}
  \item \textbf{Row swap} ($R_i \leftrightarrow R_j$): interchange two rows.
  \item \textbf{Row scaling} ($R_i \rightarrow c R_i$, $c \neq 0$): multiply a row by a nonzero scalar.
  \item \textbf{Row replacement} ($R_i \rightarrow R_i + c R_j$, $i \neq j$): add a multiple of one row to another.
\end{enumerate}
Because every elementary row operation is invertible, any matrix obtained by these steps represents an equivalent linear system with the exact same solutions.

\begin{definition}[Row Echelon Form (REF) & Reduced Row Echelon Form (RREF)]
A matrix is in \textbf{row echelon form (REF)} if:
\begin{enumerate}
  \item All zero rows sit at the bottom of the matrix.
  \item Each leading nonzero entry (\textbf{pivot}) of a nonzero row lies strictly to the right of the pivot in the row above it.
\end{enumerate}
It is in \textbf{reduced row echelon form (RREF)} if, additionally:
\begin{enumerate}
  \item Every pivot equals $1$ (a leading $1$).
  \item Every pivot is the \emph{only} nonzero entry in its column (entries above and below each pivot are $0$).
\end{enumerate}
\end{definition}

While a matrix can have many different row echelon forms depending on scaling choices, the \textbf{reduced row echelon form} $\operatorname{rref}(A)$ is \textbf{mathematically unique}. Columns containing pivots correspond to \textbf{pivot (basic) variables}, while columns without pivots correspond to \textbf{free variables}.`,
          },
          {
            id: 'sec-3-2-rank-classification',
            heading: '2. Rank, Nullity & Solution Classification',
            bodyTex: String.raw`Reducing an augmented matrix $[A \mid \mathbf{b}]$ exposes two fundamental integers that govern existence and uniqueness.

\begin{definition}[Rank and Nullity]
Let $A$ be an $m \times n$ matrix.
\begin{itemize}
  \item The \textbf{rank} of $A$, denoted $\operatorname{rank}(A)$ or $r$, is the number of pivot positions in any row echelon form of $A$.
  \item The \textbf{null space} (or \textbf{kernel}) of $A$ is the solution set of the homogeneous system:
  $$\ker(A) = \{ \mathbf{x} \in \mathbb{R}^n : A\mathbf{x} = \mathbf{0} \}.$$
  Its dimension, equal to the number of free variables $n - r$, is the \textbf{nullity} $\operatorname{nullity}(A) = \dim\ker(A)$.
\end{itemize}
\end{definition}

\begin{theorem}[Rouché-Capelli Classification & Rank-Nullity]
Consider an $m \times n$ linear system $A\mathbf{x} = \mathbf{b}$ with $r = \operatorname{rank}(A)$:
\begin{enumerate}
  \item \textbf{Consistency:} The system is consistent (has at least one solution) if and only if no pivot lies in the augmented column $\mathbf{b}$, equivalently:
  $$\operatorname{rank}[A \mid \mathbf{b}] = \operatorname{rank}(A).$$
  A row of the form $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$ yields $\operatorname{rank}[A\mid\mathbf{b}] = r + 1$ and signals \textbf{inconsistency}.
  \item \textbf{Uniqueness vs. Freedom:} If consistent, the system has a \textbf{unique solution} when $r = n$ (zero free variables) and \textbf{infinitely many solutions} when $r < n$.
  \item \textbf{Rank-Nullity Identity:} For every $m \times n$ matrix $A$:
  $$\operatorname{rank}(A) + \operatorname{nullity}(A) = n.$$
\end{enumerate}
\end{theorem}

\begin{remark}[Geometric Meaning in $\mathbb{R}^2$ and $\mathbb{R}^3$]
In $\mathbb{R}^2$, two lines $a_1 x + b_1 y = c_1$ and $a_2 x + b_2 y = c_2$ intersect at one point ($\operatorname{rank}(A) = 2$), coincide along the same line ($\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 1$, nullity $= 1$), or run parallel without meeting ($\operatorname{rank}(A) = 1 < \operatorname{rank}[A\mid\mathbf{b}] = 2$).
\end{remark}`,
          },
          {
            id: 'sec-3-2-nullspace-stoich',
            heading: '3. Parametric Vector Form & Stoichiometric Conservation',
            bodyTex: String.raw`When a consistent system has free variables ($n - r > 0$), solving each pivot equation from the RREF in terms of the free variables expresses the solution set geometrically as a translated copy of $\ker(A)$.

\begin{theorem}[Structure of the General Solution]
Suppose $\mathbf{x}_p$ is any one particular solution satisfying $A\mathbf{x}_p = \mathbf{b}$. Then every solution $\mathbf{x}$ to $A\mathbf{x} = \mathbf{b}$ has the form
\begin{equation}
\mathbf{x} = \mathbf{x}_p + \mathbf{x}_h, \qquad \mathbf{x}_h \in \ker(A).
\end{equation}
Equivalently, in parametric vector form with free parameters $t_1, \dots, t_{n-r} \in \mathbb{R}$ and kernel basis vectors $\mathbf{v}_1, \dots, \mathbf{v}_{n-r}$,
\begin{equation}
\mathbf{x} = \mathbf{x}_p + t_1 \mathbf{v}_1 + t_2 \mathbf{v}_2 + \dots + t_{n-r} \mathbf{v}_{n-r}.
\end{equation}
\end{theorem}

\begin{remark}[Chemical Stoichiometry as a Null-Space Problem]
Every chemical reaction with $n$ molecular species and $m$ conserved elements (or net charge) imposes homogeneous linear conservation constraints $M\mathbf{\nu} = \mathbf{0}$, where entries $M_{ij}$ record the signed atom count of element $i$ in species $j$ (positive on reactants, negative on products, or vice versa) and $\mathbf{\nu} = (\nu_1, \dots, \nu_n)^T$ lists the stoichiometric coefficients. Balancing a chemical reaction is precisely finding a strictly positive integer vector inside $\ker(M)$! When $\operatorname{nullity}(M) = 1$, the reaction has a unique minimal balanced equation up to scaling; when $\operatorname{nullity}(M) \ge 2$, the species can react in two or more independent reaction pathways simultaneously.
\end{remark}`,
          },
        ],
        visualId: 'linear-systems-rref',
        workedExamples: [
          {
            id: 'ex-3-2-1',
            number: 'Example 3.2.1',
            title: String.raw`Reducing a $3\times 4$ System to RREF & Parametric Vector Form`,
            promptTex: String.raw`Use Gauss-Jordan elimination to solve the linear system
$$\begin{aligned}
x_1 + 2x_2 - x_3 + 3x_4 &= 5, \\
2x_1 + 4x_2 + x_3 &= 4, \\
-x_1 - 2x_2 + 2x_3 - 5x_4 &= -7,
\end{aligned}$$
and write the general solution in parametric vector form $\mathbf{x} = \mathbf{x}_p + s\mathbf{v}_1 + t\mathbf{v}_2$.`,
            stepsNote: String.raw`Track pivot columns carefully and express pivot variables ($x_1, x_3$) in terms of free variables ($x_2, x_4$).`,
            solutionTex: String.raw`\textbf{Step 1: Form the augmented matrix and clear column 1.}
\begin{align*}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
2 & 4 & 1 & 0 & 4 \\
-1 & -2 & 2 & -5 & -7
\end{array}\right]
&\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 + R_1}}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
0 & 0 & 3 & -6 & -6 \\
0 & 0 & 1 & -2 & -2
\end{array}\right].
\end{align*}

\textbf{Step 2: Scale the second pivot row and eliminate above and below.}
Apply $R_2 \rightarrow \dfrac{1}{3}R_2$, then $R_3 \rightarrow R_3 - R_2$ and $R_1 \rightarrow R_1 + R_2$:
\begin{align*}
\left[\begin{array}{cccc|c}
1 & 2 & -1 & 3 & 5 \\
0 & 0 & 1 & -2 & -2 \\
0 & 0 & 1 & -2 & -2
\end{array}\right]
&\xrightarrow{\substack{R_3 \rightarrow R_3 - R_2 \\ R_1 \rightarrow R_1 + R_2}}
\left[\begin{array}{cccc|c}
1 & 2 & 0 & 1 & 3 \\
0 & 0 & 1 & -2 & -2 \\
0 & 0 & 0 & 0 & 0
\end{array}\right].
\end{align*}

\textbf{Step 3: Read off pivots, rank, and parametric form.}
Pivots sit in columns $1$ and $3$, so $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2$ (consistent) and $\operatorname{nullity}(A) = 4 - 2 = 2$. Setting the free variables $x_2 = s$ and $x_4 = t$ gives:
$$x_1 = 3 - 2s - t, \qquad x_3 = -2 + 2t.$$
Grouping constants and parameters yields the affine parametric vector form:
\begin{align*}
\mathbf{x} &= \begin{bmatrix} 3 \\ 0 \\ -2 \\ 0 \end{bmatrix} + s\begin{bmatrix} -2 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -1 \\ 0 \\ 2 \\ 1 \end{bmatrix}, \qquad s, t \in \mathbb{R}.
\end{align*}`,
          },
          {
            id: 'ex-3-2-2',
            number: 'Example 3.2.2',
            title: 'Classifying Solutions with a Parameter k',
            promptTex: String.raw`Determine all values of the real parameter $k \in \mathbb{R}$ for which the linear system
$$\begin{aligned}
x + y + z &= 2, \\
2x + 3y + 2z &= 5, \\
x + y + (k^2 - 3)z &= k
\end{aligned}$$
has (a) no solution, (b) infinitely many solutions, or (c) a unique solution.`,
            solutionTex: String.raw`\textbf{Step 1: Row-reduce the augmented matrix to echelon form.}
$$\left[\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
2 & 3 & 2 & 5 \\
1 & 1 & k^2 - 3 & k
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|c}
1 & 1 & 1 & 2 \\
0 & 1 & 0 & 1 \\
0 & 0 & k^2 - 4 & k - 2
\end{array}\right].$$

\textbf{Step 2: Analyze the bottom row $[0 \ \ 0 \ \ (k-2)(k+2) \mid k - 2]$.}
\begin{itemize}
  \item \textbf{Case $k = -2$:} Row 3 becomes $[0 \ \ 0 \ \ 0 \mid -4]$. Here $\operatorname{rank}(A) = 2 < \operatorname{rank}[A\mid\mathbf{b}] = 3$, so the system has \textbf{no solution} (inconsistent).
  \item \textbf{Case $k = 2$:} Row 3 becomes $[0 \ \ 0 \ \ 0 \mid 0]$. Here $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2 < 3$, leaving $1$ free variable ($z = t$, $y = 1$, $x = 1 - t$), so there are \textbf{infinitely many solutions}.
  \item \textbf{Case $k \neq \pm 2$:} Since $k^2 - 4 \neq 0$, row 3 has a third pivot, giving $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 3$ and a \textbf{unique solution}.
\end{itemize}`,
          },
          {
            id: 'ex-3-2-3',
            number: 'Example 3.2.3',
            title: 'Stoichiometric Balancing via the Elemental Kernel',
            promptTex: String.raw`Balance the combustion of propane
$$\nu_1\,\mathrm{C_3H_8} + \nu_2\,\mathrm{O_2} \longrightarrow \nu_3\,\mathrm{CO_2} + \nu_4\,\mathrm{H_2O}$$
by finding a minimal positive integer vector $\mathbf{\nu} = (\nu_1, \nu_2, \nu_3, \nu_4)^T$ in $\ker(M)$.`,
            solutionTex: String.raw`\textbf{Step 1: Construct the elemental balance matrix $M\mathbf{\nu} = \mathbf{0}$.}
Using positive counts for reactants and negative counts for products across elements C, H, and O:
$$\begin{aligned}
\text{C:} &\quad 3\nu_1 - \nu_3 = 0, \\
\text{H:} &\quad 8\nu_1 - 2\nu_4 = 0, \\
\text{O:} &\quad 2\nu_2 - 2\nu_3 - \nu_4 = 0,
\end{aligned}$$
$$M = \begin{bmatrix}
3 & 0 & -1 & 0 \\
8 & 0 & 0 & -2 \\
0 & 2 & -2 & -1
\end{bmatrix}.$$

\textbf{Step 2: Reduce $M$ to RREF.}
Scale $R_1 \rightarrow \dfrac{1}{3}R_1$, eliminate below via $R_2 \rightarrow R_2 - 8R_1$, then scale $R_2 \rightarrow \dfrac{3}{8}R_2$ and $R_3 \rightarrow \dfrac{1}{2}R_3$:
\begin{align*}
M &\longrightarrow \begin{bmatrix}
1 & 0 & -\dfrac{1}{3} & 0 \\
0 & 0 & 1 & -\dfrac{3}{4} \\
0 & 1 & -1 & -\dfrac{1}{2}
\end{bmatrix} \\
&\xrightarrow{R_2 \leftrightarrow R_3}
\begin{bmatrix}
1 & 0 & -\dfrac{1}{3} & 0 \\
0 & 1 & -1 & -\dfrac{1}{2} \\
0 & 0 & 1 & -\dfrac{3}{4}
\end{bmatrix}.
\end{align*}
Finally clear column 3 above the third pivot ($R_1 \rightarrow R_1 + \dfrac{1}{3}R_3$, $R_2 \rightarrow R_2 + R_3$):
$$\operatorname{rref}(M) = \begin{bmatrix}
1 & 0 & 0 & -\dfrac{1}{4} \\
0 & 1 & 0 & -\dfrac{5}{4} \\
0 & 0 & 1 & -\dfrac{3}{4}
\end{bmatrix}.$$

\textbf{Step 3: Extract the 1D kernel and scale to smallest positive integers.}
With $\operatorname{rank}(M) = 3$ and $n = 4$, Rank-Nullity gives $\operatorname{nullity}(M) = 1$. Setting free variable $\nu_4 = t$ gives $\mathbf{\nu} = t\left(\dfrac{1}{4}, \dfrac{5}{4}, \dfrac{3}{4}, 1\right)^T$. Choosing $t = 4$ clears denominators and yields $\mathbf{\nu} = (1, 5, 3, 4)^T$:
$$\mathrm{C_3H_8} + 5\,\mathrm{O_2} \longrightarrow 3\,\mathrm{CO_2} + 4\,\mathrm{H_2O}.$$`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-2-1',
            number: '3.2.1',
            title: 'RREF Reduction & Rank Classification',
            difficulty: 'Foundational',
            promptTex: String.raw`Reduce the augmented matrix
$$\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
2 & -3 & -1 & 5 \\
-1 & 3 & -4 & -7
\end{array}\right]$$
to RREF. State $\operatorname{rank}(A)$, $\operatorname{rank}[A\mid\mathbf{b}]$, $\operatorname{nullity}(A)$, and find all solutions.`,
            hintTex: String.raw`Eliminate below the first pivot using $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$, then compare the resulting second and third rows.`,
            solutionTex: String.raw`Perform forward elimination:
$$\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
2 & -3 & -1 & 5 \\
-1 & 3 & -4 & -7
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 + R_1}}
\left[\begin{array}{ccc|c}
1 & -2 & 1 & 4 \\
0 & 1 & -3 & -3 \\
0 & 1 & -3 & -3
\end{array}\right].$$
Now eliminate row 3 ($R_3 \rightarrow R_3 - R_2$) and clear above the second pivot ($R_1 \rightarrow R_1 + 2R_2$):
$$\operatorname{rref}[A\mid\mathbf{b}] = \left[\begin{array}{ccc|c}
1 & 0 & -5 & -2 \\
0 & 1 & -3 & -3 \\
0 & 0 & 0 & 0
\end{array}\right].$$
Therefore $\operatorname{rank}(A) = \operatorname{rank}[A\mid\mathbf{b}] = 2$ and $\operatorname{nullity}(A) = 3 - 2 = 1$. Setting $x_3 = t \in \mathbb{R}$ gives the infinite family of solutions:
$$\mathbf{x} = \begin{bmatrix} -2 \\ -3 \\ 0 \end{bmatrix} + t\begin{bmatrix} 5 \\ 3 \\ 1 \end{bmatrix}, \qquad t \in \mathbb{R}.$$`,
          },
          {
            id: 'prob-3-2-2',
            number: '3.2.2',
            title: 'Null Space Basis & Rank-Nullity Check',
            difficulty: 'Standard',
            promptTex: String.raw`Find $\operatorname{rref}(A)$, compute $\operatorname{rank}(A)$ and $\operatorname{nullity}(A)$, and find a basis for $\ker(A)$ for the matrix
$$A = \begin{bmatrix}
1 & 3 & -2 & 0 \\
2 & 6 & -3 & 2 \\
-1 & -3 & 0 & -4
\end{bmatrix}.$$`,
            hintTex: String.raw`Columns 2 and 4 are non-pivot columns; set $x_2 = s$ and $x_4 = t$ after reaching RREF.`,
            solutionTex: String.raw`Eliminate column 1 via $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$:
$$A \longrightarrow \begin{bmatrix}
1 & 3 & -2 & 0 \\
0 & 0 & 1 & 2 \\
0 & 0 & -2 & -4
\end{bmatrix}
\xrightarrow{\substack{R_3 \rightarrow R_3 + 2R_2 \\ R_1 \rightarrow R_1 + 2R_2}}
\begin{bmatrix}
1 & 3 & 0 & 4 \\
0 & 0 & 1 & 2 \\
0 & 0 & 0 & 0
\end{bmatrix} = \operatorname{rref}(A).$$
Pivots are in columns $1$ and $3$, so $\operatorname{rank}(A) = 2$ and $\operatorname{nullity}(A) = 4 - 2 = 2$ (verifying $2 + 2 = 4$). Solving $A\mathbf{x} = \mathbf{0}$ with $x_2 = s, x_4 = t$ gives $x_1 = -3s - 4t$ and $x_3 = -2t$:
$$\mathbf{x} = s\begin{bmatrix} -3 \\ 1 \\ 0 \\ 0 \end{bmatrix} + t\begin{bmatrix} -4 \\ 0 \\ -2 \\ 1 \end{bmatrix}.$$
Thus a basis for $\ker(A)$ is $\left\{ (-3, 1, 0, 0)^T,\ (-4, 0, -2, 1)^T \right\}$.`,
          },
          {
            id: 'prob-3-2-3',
            number: '3.2.3',
            title: 'Consistency Condition on the Right-Hand Side',
            difficulty: 'Standard',
            promptTex: String.raw`Find the exact algebraic condition on $(b_1, b_2, b_3)$ under which the linear system
$$\begin{aligned}
x_1 + 2x_2 - x_3 &= b_1, \\
2x_1 + x_2 + x_3 &= b_2, \\
x_1 - x_2 + 2x_3 &= b_3
\end{aligned}$$
is consistent, and state $\operatorname{rank}(A)$.`,
            solutionTex: String.raw`Row-reduce the symbolic augmented matrix $[A\mid\mathbf{b}]$:
$$\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
2 & 1 & 1 & b_2 \\
1 & -1 & 2 & b_3
\end{array}\right]
\xrightarrow{\substack{R_2 \rightarrow R_2 - 2R_1 \\ R_3 \rightarrow R_3 - R_1}}
\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
0 & -3 & 3 & b_2 - 2b_1 \\
0 & -3 & 3 & b_3 - b_1
\end{array}\right].$$
Subtracting row 2 from row 3 ($R_3 \rightarrow R_3 - R_2$) gives:
$$\left[\begin{array}{ccc|c}
1 & 2 & -1 & b_1 \\
0 & -3 & 3 & b_2 - 2b_1 \\
0 & 0 & 0 & b_1 - b_2 + b_3
\end{array}\right].$$
Here $\operatorname{rank}(A) = 2$. By the Rouché-Capelli condition $\operatorname{rank}[A\mid\mathbf{b}] = \operatorname{rank}(A)$, the system is consistent if and only if the augmented entry in the zero row vanishes:
$$b_1 - b_2 + b_3 = 0.$$`,
          },
          {
            id: 'prob-3-2-4',
            number: '3.2.4',
            title: 'Ostwald Ammonia Oxidation via the Null Space',
            difficulty: 'Derivation',
            promptTex: String.raw`Formulate the elemental balance matrix $M\mathbf{\nu} = \mathbf{0}$ for the catalytic oxidation of ammonia
$$\nu_1\,\mathrm{NH_3} + \nu_2\,\mathrm{O_2} \longrightarrow \nu_3\,\mathrm{NO} + \nu_4\,\mathrm{H_2O},$$
reduce $M$ to RREF to find the minimal positive integer coefficients, and explain via Rank-Nullity why the stoichiometric ratio is unique up to an overall scale factor.`,
            solutionTex: String.raw`Balancing N, H, and O atoms gives $M\mathbf{\nu} = \mathbf{0}$ with
$$M = \begin{bmatrix}
1 & 0 & -1 & 0 \\
3 & 0 & 0 & -2 \\
0 & 2 & -1 & -1
\end{bmatrix}.$$
Perform $R_2 \rightarrow R_2 - 3R_1$, scale $R_2 \rightarrow \dfrac{1}{3}R_2$ and $R_3 \rightarrow \dfrac{1}{2}R_3$, then swap $R_2 \leftrightarrow R_3$:
\begin{align*}
M &\longrightarrow \begin{bmatrix}
1 & 0 & -1 & 0 \\
0 & 1 & -\dfrac{1}{2} & -\dfrac{1}{2} \\
0 & 0 & 1 & -\dfrac{2}{3}
\end{bmatrix} \\
&\xrightarrow{\substack{R_1 \rightarrow R_1 + R_3 \\ R_2 \rightarrow R_2 + \dfrac{1}{2}R_3}}
\begin{bmatrix}
1 & 0 & 0 & -\dfrac{2}{3} \\
0 & 1 & 0 & -\dfrac{5}{6} \\
0 & 0 & 1 & -\dfrac{2}{3}
\end{bmatrix}.
\end{align*}
Setting the single free variable $\nu_4 = t$ gives $\mathbf{\nu} = t\left(\dfrac{2}{3}, \dfrac{5}{6}, \dfrac{2}{3}, 1\right)^T$. Clearing fractions with $t = 6$ produces $\mathbf{\nu} = (4, 5, 4, 6)^T$:
$$4\,\mathrm{NH_3} + 5\,\mathrm{O_2} \longrightarrow 4\,\mathrm{NO} + 6\,\mathrm{H_2O}.$$
Because $\operatorname{rank}(M) = 3$ and there are $n = 4$ species, $\operatorname{nullity}(M) = 4 - 3 = 1$: the kernel is a 1D line through the origin, proving the relative stoichiometric proportions are uniquely determined.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Augmented Matrix Form',
            formulaTex: String.raw`\displaystyle A\mathbf{x} = \mathbf{b} \iff [A \mid \mathbf{b}]`,
            conditionNote: String.raw`Elementary row operations preserve the exact solution set`,
          },
          {
            name: 'Rouché-Capelli Consistency',
            formulaTex: String.raw`\displaystyle \text{Consistent} \iff \operatorname{rank}(A) = \operatorname{rank}[A \mid \mathbf{b}]`,
            conditionNote: String.raw`Equivalently, no row reduces to $[0\ \cdots\ 0 \mid c]$ with $c \neq 0$`,
          },
          {
            name: 'Rank-Nullity Theorem',
            formulaTex: String.raw`\displaystyle \operatorname{rank}(A) + \operatorname{nullity}(A) = n`,
            conditionNote: String.raw`For any $m \times n$ matrix ($n$ total columns / variables)`,
          },
          {
            name: 'General Affine Solution',
            formulaTex: String.raw`\displaystyle \mathbf{x} = \mathbf{x}_p + \sum_{j=1}^{n-r} t_j \mathbf{v}_j`,
            conditionNote: String.raw`Particular solution $\mathbf{x}_p$ plus linear combination of $\ker(A)$ basis`,
          },
          {
            name: 'Stoichiometric Null Space',
            formulaTex: String.raw`\displaystyle M\mathbf{\nu} = \mathbf{0}, \qquad \mathbf{\nu} \in \ker(M)`,
            conditionNote: String.raw`Minimal positive integer kernel vector gives balanced coefficients`,
          },
        ],
        commonMistakes: [
          String.raw`Applying row operations only to the coefficient block $A$ and forgetting to update the right-hand side column $\mathbf{b}$ in $[A \mid \mathbf{b}]$.`,
          String.raw`Confusing a zero row $[0\ 0\ 0 \mid 0]$ (consistent, creates a free variable) with a contradictory row $[0\ 0\ 0 \mid c]$ for $c \neq 0$ (inconsistent, zero solutions).`,
          String.raw`Dropping minus signs when moving free variables to the right-hand side of pivot equations (for example, $x_1 + 3x_2 = 0$ yields $x_1 = -3x_2$, not $+3x_2$).`,
          String.raw`Counting nonzero rows of an \emph{unreduced} matrix instead of finding $\operatorname{rank}(A)$ after reducing completely to row echelon form.`,
        ],
      },
      {
        id: '3-3',
        chapterNumber: 3,
        sectionCode: '3.3',
        title: 'Determinants, Vector Spaces, and Inner Products',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-2'],
        chemistryConnections: [
          {
            pageId: 'atomic-orbitals',
            label: 'Atomic Orbitals 3D',
            context: 'Orthogonal radial and spherical-harmonic basis sets over weighted inner products.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals',
            context: 'LCAO overlap integrals S_{ij} = <phi_i | phi_j> and Gram-Schmidt orthogonalization.',
          },
        ],
        learningObjectives: [
          String.raw`Compute determinants $\det(A)$ via cofactor expansion and elementary row operations, and apply $\det(AB) = \det(A)\det(B)$.`,
          String.raw`Interpret $|\det A|$ geometrically as signed area/volume scaling and solve systems via Cramer's rule.`,
          String.raw`Verify linear independence, span, basis, and dimension in $\mathbb{R}^n$, $\mathbb{C}^n$, and function spaces using the Wronskian determinant $W(f_1, \dots, f_n)(x)$.`,
          String.raw`Evaluate real and complex inner products $\langle \mathbf{u}\mid\mathbf{v}\rangle$, verify Cauchy-Schwarz, and construct orthonormal bases via Gram-Schmidt.`,
        ],
        overviewTex: String.raw`In Sections 3.1 and 3.2 we manipulated matrices algebraically and tracked their pivots. Now we attach geometric measurement to linear algebra. First, the \textbf{determinant} distills any square matrix down to a single scalar measuring signed area or volume distortion, giving an immediate test for invertibility and linear independence, both for coordinate vectors in $\mathbb{R}^n$ and, via the \textbf{Wronskian determinant}, for differentiable functions and quantum wavefunctions.

Second, an \textbf{inner product} equips abstract vector spaces and quantum wavefunction spaces with lengths, angles, Cauchy-Schwarz bounds, and orthogonality. Using the \textbf{Gram-Schmidt process}, any linearly independent orbital or polynomial basis can be converted systematically into an orthonormal basis.`,
        lectureBlocks: [
          {
            id: 'sec-3-3-determinants',
            heading: '1. Determinants, Row Operations & Geometric Volume',
            bodyTex: String.raw`For a $2 \times 2$ matrix $A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$, $\det(A) = ad - bc$. For any $n \times n$ matrix $A$, the determinant is defined recursively by \textbf{Laplace cofactor expansion} along any fixed row $i$:
\begin{equation}
\det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij} \det(M_{ij}),
\end{equation}
where $M_{ij}$ is the $(n-1) \times (n-1)$ submatrix formed by deleting row $i$ and column $j$. Choosing a row or column rich in zeros minimizes computation, while for $n \ge 4$ \textbf{row reduction to triangular form} is far faster once we track how each elementary row operation scales $\det(A)$:
\begin{itemize}
  \item \textbf{Row swap} ($R_i \leftrightarrow R_j$): flips sign, $\det \mapsto -\det$.
  \item \textbf{Row scaling} ($R_i \rightarrow c R_i$): scales by $c$, $\det \mapsto c\det$.
  \item \textbf{Row replacement} ($R_i \rightarrow R_i + c R_j$, $i \neq j$): leaves $\det(A)$ \textbf{completely unchanged}.
\end{itemize}

\begin{theorem}[Determinant Laws, Invertibility & Signed Volume]
For any square $n \times n$ matrices $A, B$ and scalar $c \in \mathbb{C}$:
\begin{enumerate}
  \item $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, and $\det(cA) = c^n \det(A)$.
  \item $A$ is invertible if and only if $\det(A) \neq 0$, in which case $\det(A^{-1}) = \dfrac{1}{\det(A)}$.
  \item For any triangular or diagonal matrix $T$, $\det(T) = \prod_{i=1}^{n} t_{ii}$.
  \item Geometrically, $|\det(A)|$ equals the $n$-dimensional volume (area in $\mathbb{R}^2$) of the parallelepiped spanned by the columns of $A$, and the sign of $\det(A)$ records orientation.
\end{enumerate}
\end{theorem}

When $\det(A) \neq 0$, \textbf{Cramer's Rule} gives each unknown $x_j$ of $A\mathbf{x} = \mathbf{b}$ explicitly as $x_j = \dfrac{\det(A_j(\mathbf{b}))}{\det(A)}$, where $A_j(\mathbf{b})$ replaces column $j$ of $A$ with $\mathbf{b}$.`,
          },
          {
            id: 'sec-3-3-vectorspaces',
            heading: '2. Vector Spaces, Linear Independence & Basis',
            bodyTex: String.raw`A \textbf{vector space} $V$ over $\mathbb{R}$ or $\mathbb{C}$ is any set closed under vector addition and scalar multiplication. Beyond coordinate tuples $\mathbb{R}^n$ and $\mathbb{C}^n$, physical chemistry relies heavily on \textbf{function vector spaces}, such as polynomials $\mathcal{P}_n$ and the Hilbert space $L^2(\mathbb{R})$ of square-integrable quantum wavefunctions $\psi(x)$.

\begin{definition}[Span, Linear Independence & Basis]
Let $S = \{\mathbf{v}_1, \dots, \mathbf{v}_k\} \subset V$:
\begin{itemize}
  \item The \textbf{span} $\operatorname{span}(S)$ is the set of all linear combinations $c_1\mathbf{v}_1 + \dots + c_k\mathbf{v}_k$.
  \item $S$ is \textbf{linearly independent} if the homogeneous equation
  $$c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + \dots + c_k\mathbf{v}_k = \mathbf{0}$$
  has only the trivial solution $c_1 = c_2 = \dots = c_k = 0$.
  \item A linearly independent set that spans $V$ is a \textbf{basis} of $V$; every basis of $V$ contains the same number of elements, called the \textbf{dimension} $\dim(V)$.
\end{itemize}
\end{definition}

For $n$ column vectors $\mathbf{v}_1, \dots, \mathbf{v}_n \in \mathbb{R}^n$, stacking them into an $n \times n$ matrix $A = [\mathbf{v}_1\ \cdots\ \mathbf{v}_n]$ provides an instant basis criterion: they are linearly independent (and hence form a basis of $\mathbb{R}^n$) \textbf{if and only if} $\det(A) \neq 0$.

For $n$ smooth functions $f_1(x), \dots, f_n(x)$ on an interval $I$, we cannot evaluate at just one point $x$ to form an $n \times n$ matrix; instead, we differentiate $n - 1$ times to build the \textbf{Wronskian determinant}:
\begin{equation}
W(f_1, \dots, f_n)(x) = \det\begin{bmatrix}
f_1(x) & f_2(x) & \cdots & f_n(x) \\
f_1'(x) & f_2'(x) & \cdots & f_n'(x) \\
\vdots & \vdots & \ddots & \vdots \\
f_1^{(n-1)}(x) & f_2^{(n-1)}(x) & \cdots & f_n^{(n-1)}(x)
\end{bmatrix}.
\end{equation}
If $c_1 f_1(x) + \dots + c_n f_n(x) = 0$ identically on $I$ with some $c_j \neq 0$, differentiating $(n - 1)$ times shows that $\mathbf{c} = (c_1, \dots, c_n)^T$ is a nontrivial null vector of the Wronskian matrix at every $x \in I$, forcing $W(x) \equiv 0$. Taking the contrapositive yields the fundamental function-space independence test:

\begin{theorem}[Wronskian Linear Independence Criterion]
Let $f_1, \dots, f_n$ be $(n - 1)$-times differentiable on an open interval $I$:
\begin{enumerate}
  \item \textbf{Sufficient Test:} If $W(f_1, \dots, f_n)(x_0) \neq 0$ at \emph{even a single point} $x_0 \in I$, then $\{f_1, \dots, f_n\}$ are \textbf{linearly independent} on $I$.
  \item \textbf{Converse Caveat:} For arbitrary $C^{n-1}$ functions, $W(x) \equiv 0$ does \emph{not} automatically guarantee dependence (e.g., $x^2$ and $x|x|$ on $\mathbb{R}$). However, if $f_1, \dots, f_n$ are real-analytic or solve the \emph{same} homogeneous linear ODE $y^{(n)} + p_{n-1}(x)y^{(n-1)} + \dots + p_0(x)y = 0$ with continuous coefficients (Section 9.2), then $W(x) \equiv 0$ holds \textbf{if and only if} $\{f_1, \dots, f_n\}$ are linearly dependent.
\end{enumerate}
\end{theorem}
In quantum mechanics, the Wronskian verifies that counter-propagating states $\{e^{ikx}, e^{-ikx}\}$ form a complete basis for scattering solutions, determines probability flux $j \propto \operatorname{Im} W(\psi^*, \psi)$, and explains why 1D bound eigenstates cannot be degenerate.`,
          },
          {
            id: 'sec-3-3-innerproducts',
            heading: '3. Inner Products, Cauchy-Schwarz & Gram-Schmidt',
            bodyTex: String.raw`To measure lengths, angles, and projections, we equip a complex or real vector space $V$ with an \textbf{inner product} $\langle \mathbf{u} \mid \mathbf{v} \rangle$ (physicist/quantum convention: conjugate-linear in the left slot, linear in the right slot):
\begin{align*}
\langle \mathbf{u} \mid \mathbf{v} \rangle &= \sum_{i=1}^{n} u_i^* v_i \qquad \text{on } \mathbb{C}^n, \\
\langle f \mid g \rangle &= \int_a^b f^*(x) g(x)\,dx \qquad \text{on } L^2[a,b].
\end{align*}
The induced norm (length) is $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v} \mid \mathbf{v} \rangle} \ge 0$, and two vectors are \textbf{orthogonal} when $\langle \mathbf{u} \mid \mathbf{v} \rangle = 0$. Every inner product obeys the \textbf{Cauchy-Schwarz inequality}:
\begin{equation}
|\langle \mathbf{u} \mid \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|,
\end{equation}
with equality if and only if $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent (parallel).

\begin{definition}[Gram-Schmidt Orthonormalization Process]
Starting from any linearly independent set $\{\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_k\}$, subtract each vector's projections onto all previously constructed orthogonal directions:
\begin{align}
\mathbf{u}_1 &= \mathbf{v}_1, \\
\mathbf{u}_j &= \mathbf{v}_j - \sum_{i=1}^{j-1} \dfrac{\langle \mathbf{u}_i \mid \mathbf{v}_j \rangle}{\langle \mathbf{u}_i \mid \mathbf{u}_i \rangle}\,\mathbf{u}_i \quad (j = 2, \dots, k).
\end{align}
Dividing each orthogonal vector by its norm gives an \textbf{orthonormal basis} $\{\mathbf{e}_1, \dots, \mathbf{e}_k\}$ with $\mathbf{e}_j = \dfrac{\mathbf{u}_j}{\|\mathbf{u}_j\|}$ and $\langle \mathbf{e}_i \mid \mathbf{e}_j \rangle = \delta_{ij}$.
\end{definition}

\begin{remark}[Orbital Overlap & Orthogonalization in Quantum Chemistry]
Atomic orbitals centered on neighboring nuclei are \emph{not} orthogonal: their overlap integral $S_{AB} = \langle \phi_A \mid \phi_B \rangle \neq 0$. Before constructing molecular orbital matrices or Slater determinants, Gram-Schmidt (or symmetric Löwdin orthogonalization via $S^{-1/2}$) converts the raw atomic orbital basis into orthonormal basis functions.
\end{remark}`,
          },
        ],
        visualId: 'determinants-inner-products',
        workedExamples: [
          {
            id: 'ex-3-3-1',
            number: 'Example 3.3.1',
            title: String.raw`Evaluating a $4\times 4$ Determinant via Triangular Row Reduction`,
            promptTex: String.raw`Compute $\det(A)$ by combining elementary row replacements with the triangular product rule for
$$A = \begin{bmatrix}
1 & 2 & -1 & 0 \\
2 & 5 & -1 & 3 \\
0 & 2 & 3 & 4 \\
-1 & -2 & 4 & 2
\end{bmatrix}.$$`,
            stepsNote: String.raw`Row replacements ($R_i \rightarrow R_i + c R_j$) never alter the determinant, letting you build zeros without tracking extra factors.`,
            solutionTex: String.raw`\textbf{Step 1: Clear column 1 below row 1 using row replacements.}
Apply $R_2 \rightarrow R_2 - 2R_1$ and $R_4 \rightarrow R_4 + R_1$:
$$\det(A) = \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 2 & 3 & 4 \\
0 & 0 & 3 & 2
\end{bmatrix}.$$

\textbf{Step 2: Clear columns 2 and 3 below the diagonal.}
Apply $R_3 \rightarrow R_3 - 2R_2$, then $R_4 \rightarrow R_4 - 3R_3$:
\begin{align*}
\det(A) &= \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 3 & 2
\end{bmatrix} \\
&= \det\begin{bmatrix}
1 & 2 & -1 & 0 \\
0 & 1 & 1 & 3 \\
0 & 0 & 1 & -2 \\
0 & 0 & 0 & 8
\end{bmatrix}.
\end{align*}

\textbf{Step 3: Multiply the diagonal entries of the upper-triangular matrix.}
Because no row swaps or row scalings were used:
$$\det(A) = 1 \cdot 1 \cdot 1 \cdot 8 = 8.$$`,
          },
          {
            id: 'ex-3-3-2',
            number: 'Example 3.3.2',
            title: String.raw`Gram-Schmidt Orthonormalization in $\mathbb{R}^3$`,
            promptTex: String.raw`Apply the Gram-Schmidt process to convert the linearly independent vectors
$$\mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, \qquad \mathbf{v}_2 = \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix}, \qquad \mathbf{v}_3 = \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix}$$
into an orthonormal basis $\{\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3\}$ of $\mathbb{R}^3$.`,
            solutionTex: String.raw`\textbf{Step 1: Set $\mathbf{u}_1 = \mathbf{v}_1$ and construct $\mathbf{u}_2$.}
With $\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle = 1^2 + 1^2 + 0^2 = 2$ and $\langle \mathbf{u}_1 \mid \mathbf{v}_2 \rangle = 1$:
\begin{align*}
\mathbf{u}_2 &= \mathbf{v}_2 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{v}_2 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 \\
&= \begin{bmatrix} 1 \\ 0 \\ 1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{2} \\ -\dfrac{1}{2} \\ 1 \end{bmatrix}.
\end{align*}
Notice $\langle \mathbf{u}_2 \mid \mathbf{u}_2 \rangle = \dfrac{1}{4} + \dfrac{1}{4} + 1 = \dfrac{3}{2}$.

\textbf{Step 2: Subtract projections onto $\mathbf{u}_1$ and $\mathbf{u}_2$ from $\mathbf{v}_3$.}
Compute $\langle \mathbf{u}_1 \mid \mathbf{v}_3 \rangle = 1$ and $\langle \mathbf{u}_2 \mid \mathbf{v}_3 \rangle = 0 - \dfrac{1}{2} + 1 = \dfrac{1}{2}$:
\begin{align*}
\mathbf{u}_3 &= \mathbf{v}_3 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{v}_3 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 - \dfrac{\langle \mathbf{u}_2 \mid \mathbf{v}_3 \rangle}{\langle \mathbf{u}_2 \mid \mathbf{u}_2 \rangle}\mathbf{u}_2 \\
&= \begin{bmatrix} 0 \\ 1 \\ 1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix} - \dfrac{1}{3}\begin{bmatrix} 1/2 \\ -1/2 \\ 1 \end{bmatrix} = \begin{bmatrix} -\dfrac{2}{3} \\ \dfrac{2}{3} \\ \dfrac{2}{3} \end{bmatrix}.
\end{align*}

\textbf{Step 3: Normalize each orthogonal vector.}
\begin{align*}
\mathbf{e}_1 &= \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ 1 \\ 0 \end{bmatrix}, &
\mathbf{e}_2 &= \dfrac{1}{\sqrt{6}}\begin{bmatrix} 1 \\ -1 \\ 2 \end{bmatrix}, \\
\mathbf{e}_3 &= \dfrac{1}{\sqrt{3}}\begin{bmatrix} -1 \\ 1 \\ 1 \end{bmatrix}. &&
\end{align*}`,
          },
          {
            id: 'ex-3-3-3',
            number: 'Example 3.3.3',
            title: 'Function Inner Product & Orthogonal Polynomials on [-1, 1]',
            promptTex: String.raw`Equip the polynomial space $\mathcal{P}_2$ with the integral inner product $\displaystyle \langle f \mid g \rangle = \int_{-1}^{1} f(x) g(x)\,dx$. Orthogonalize the monomial basis $\{1, x, x^2\}$ via Gram-Schmidt to obtain the first three Legendre polynomials.`,
            solutionTex: String.raw`\textbf{Step 1: Start with $u_0(x) = 1$ and check $u_1(x)$.}
Since $\langle 1 \mid x \rangle = \displaystyle \int_{-1}^{1} x\,dx = 0$ by odd symmetry, $x$ is already orthogonal to $1$, so $u_1(x) = x$.

\textbf{Step 2: Orthogonalize $v_2(x) = x^2$ against $1$ and $x$.}
Compute the needed integrals over $[-1, 1]$:
\begin{align*}
\langle 1 \mid 1 \rangle &= \int_{-1}^{1} 1\,dx = 2, \\
\langle 1 \mid x^2 \rangle &= \int_{-1}^{1} x^2\,dx = \dfrac{2}{3}, \\
\langle x \mid x^2 \rangle &= \int_{-1}^{1} x^3\,dx = 0.
\end{align*}
Subtract the projections:
$$u_2(x) = x^2 - \dfrac{2/3}{2}(1) - 0 = x^2 - \dfrac{1}{3}.$$
Scaling so $P_n(1) = 1$ yields the Legendre polynomials $P_0(x) = 1$, $P_1(x) = x$, and $P_2(x) = \dfrac{1}{2}(3x^2 - 1)$ (the angular factor of a $d_{z^2}$ atomic orbital with $x = \cos\theta$).`,
          },
          {
            id: 'ex-3-3-4',
            number: 'Example 3.3.4',
            title: String.raw`Wronskian Tests for Exponential, Trigonometric, and Degenerate Modes`,
            promptTex: String.raw`Compute the Wronskian determinant to test linear independence on $\mathbb{R}$ for each set of functions:
(a) $\{e^{r_1 x}, e^{r_2 x}, e^{r_3 x}\}$ with distinct constants $r_1, r_2, r_3$;
(b) $\{1, \cos^2 x, \sin^2 x\}$;
(c) $\{e^{-\alpha x}, x e^{-\alpha x}\}$ ($\alpha \in \mathbb{R}$), arising in critically damped kinetics and hydrogenic radial equations.`,
            stepsNote: String.raw`Factor common exponentials out of columns before taking determinants, and check whether a single point gives $W \neq 0$.`,
            solutionTex: String.raw`\textbf{Part (a): Distinct exponentials via the Vandermonde determinant.}
Differentiating $e^{r_j x}$ twice and factoring $e^{r_j x}$ out of each column gives:
\begin{align*}
W(e^{r_1 x}, e^{r_2 x}, e^{r_3 x}) &= \det\begin{bmatrix}
e^{r_1 x} & e^{r_2 x} & e^{r_3 x} \\
r_1 e^{r_1 x} & r_2 e^{r_2 x} & r_3 e^{r_3 x} \\
r_1^2 e^{r_1 x} & r_2^2 e^{r_2 x} & r_3^2 e^{r_3 x}
\end{bmatrix} \\
&= e^{(r_1 + r_2 + r_3)x}\det\begin{bmatrix} 1 & 1 & 1 \\ r_1 & r_2 & r_3 \\ r_1^2 & r_2^2 & r_3^2 \end{bmatrix} \\
&= e^{(r_1 + r_2 + r_3)x}(r_2 - r_1)(r_3 - r_1)(r_3 - r_2).
\end{align*}
Since $r_1, r_2, r_3$ are distinct, $W(x) \neq 0$ everywhere on $\mathbb{R}$, proving linear independence.

\textbf{Part (b): Trigonometric identity detected by $W \equiv 0$.}
Expanding along the first column gives:
$$W(1, \cos^2 x, \sin^2 x) = \det\begin{bmatrix}
1 & \cos^2 x & \sin^2 x \\
0 & -\sin 2x & \sin 2x \\
0 & -2\cos 2x & 2\cos 2x
\end{bmatrix} = (-2\sin 2x\cos 2x) - (-2\sin 2x\cos 2x) = 0$$
identically on $\mathbb{R}$, consistent with the linear relation $\cos^2 x + \sin^2 x - 1 = 0$.

\textbf{Part (c): Repeated-root / radial-factor pair $\{e^{-\alpha x}, x e^{-\alpha x}\}$.}
\begin{align*}
W(e^{-\alpha x}, x e^{-\alpha x}) &= \det\begin{bmatrix}
e^{-\alpha x} & x e^{-\alpha x} \\
-\alpha e^{-\alpha x} & (1 - \alpha x)e^{-\alpha x}
\end{bmatrix} \\
&= e^{-2\alpha x}\bigl[(1 - \alpha x) - (-\alpha x)\bigr] = e^{-2\alpha x} > 0,
\end{align*}
proving that multiplying by $x$ produces a genuinely independent second solution.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-3-1',
            number: '3.3.1',
            title: 'Determinant Evaluation & Multiplicative Rules',
            difficulty: 'Foundational',
            promptTex: String.raw`Compute $\det(A)$ for
$$A = \begin{bmatrix}
2 & 1 & -1 \\
4 & 5 & 1 \\
-2 & 2 & 6
\end{bmatrix}.$$
Then, if $B$ is a $3 \times 3$ matrix with $\det(B) = -3$, evaluate $\det(A^T B^2 A^{-1})$ and $\det(2A)$.`,
            hintTex: String.raw`Use $R_2 \rightarrow R_2 - 2R_1$ and $R_3 \rightarrow R_3 + R_1$, and remember $\det(cA) = c^n \det(A)$ for an $n \times n$ matrix.`,
            solutionTex: String.raw`Perform row replacements (leaving $\det$ unchanged):
\begin{align*}
\det(A) &= \det\begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 3 \\ 0 & 3 & 5 \end{bmatrix} \\
&= \det\begin{bmatrix} 2 & 1 & -1 \\ 0 & 3 & 3 \\ 0 & 0 & 2 \end{bmatrix} = 2 \cdot 3 \cdot 2 = 12.
\end{align*}
Using $\det(AB) = \det(A)\det(B)$, $\det(A^T) = \det(A)$, and $\det(A^{-1}) = \dfrac{1}{\det(A)}$:
$$\det(A^T B^2 A^{-1}) = \det(A)\,[\det(B)]^2\,\dfrac{1}{\det(A)} = (-3)^2 = 9.$$
For $3 \times 3$ scalar multiplication ($n = 3$), multiplying all three rows by $2$ gives:
$$\det(2A) = 2^3 \det(A) = 8(12) = 96.$$`,
          },
          {
            id: 'prob-3-3-2',
            number: '3.3.2',
            title: 'Determinant Basis Test & Cramer’s Rule',
            difficulty: 'Standard',
            promptTex: String.raw`(a) Find all $k \in \mathbb{R}$ for which $\mathbf{v}_1 = (1, 2, -1)^T$, $\mathbf{v}_2 = (2, k, 1)^T$, and $\mathbf{v}_3 = (0, 1, 2)^T$ form a basis of $\mathbb{R}^3$.
(b) Solve the $2 \times 2$ system $2x - y = 5$, $3x + 4y = 2$ using Cramer’s Rule.`,
            hintTex: String.raw`Three vectors in $\mathbb{R}^3$ form a basis if and only if $\det[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3] \neq 0$.`,
            solutionTex: String.raw`\textbf{Part (a):} Expand $\det[\mathbf{v}_1\ \mathbf{v}_2\ \mathbf{v}_3]$ along row 1:
\begin{align*}
\det\begin{bmatrix} 1 & 2 & 0 \\ 2 & k & 1 \\ -1 & 1 & 2 \end{bmatrix}
&= 1(2k - 1) - 2\bigl(2(2) - 1(-1)\bigr) + 0 \\
&= 2k - 1 - 10 = 2k - 11.
\end{align*}
Thus the vectors form a basis of $\mathbb{R}^3$ if and only if $2k - 11 \neq 0$, i.e. $k \neq \dfrac{11}{2}$.

\textbf{Part (b):} For $A = \begin{bmatrix} 2 & -1 \\ 3 & 4 \end{bmatrix}$, $\det(A) = 8 - (-3) = 11$, so Cramer's Rule gives:
\begin{align*}
x &= \dfrac{\det\begin{bmatrix} 5 & -1 \\ 2 & 4 \end{bmatrix}}{11} = \dfrac{22}{11} = 2, \\
y &= \dfrac{\det\begin{bmatrix} 2 & 5 \\ 3 & 2 \end{bmatrix}}{11} = \dfrac{-11}{11} = -1.
\end{align*}`,
          },
          {
            id: 'prob-3-3-3',
            number: '3.3.3',
            title: String.raw`Complex Inner Product, Cauchy-Schwarz & Gram-Schmidt in $\mathbb{C}^2$`,
            difficulty: 'Standard',
            promptTex: String.raw`Using the Hermitian inner product $\langle \mathbf{u} \mid \mathbf{v} \rangle = u_1^* v_1 + u_2^* v_2$ on $\mathbb{C}^2$, apply Gram-Schmidt to $\mathbf{v}_1 = \begin{bmatrix} 1 \\ i \end{bmatrix}$ and $\mathbf{v}_2 = \begin{bmatrix} 2 \\ 1 - i \end{bmatrix}$, and verify the Cauchy-Schwarz inequality for $\mathbf{v}_1, \mathbf{v}_2$.`,
            solutionTex: String.raw`\textbf{Step 1: Normalize $\mathbf{v}_1$.}
Since $\langle \mathbf{v}_1 \mid \mathbf{v}_1 \rangle = 1^2 + |i|^2 = 2$, we obtain $\mathbf{e}_1 = \dfrac{1}{\sqrt{2}}\begin{bmatrix} 1 \\ i \end{bmatrix}$.

\textbf{Step 2: Compute $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle$ and subtract the projection.}
Remember to conjugate the left vector $\mathbf{v}_1$:
$$\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = (1)^*(2) + (i)^*(1 - i) = 2 - i(1 - i) = 2 - i - 1 = 1 - i.$$
Subtract the projection:
\begin{align*}
\mathbf{u}_2 &= \mathbf{v}_2 - \dfrac{\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle}{\langle \mathbf{v}_1 \mid \mathbf{v}_1 \rangle}\mathbf{v}_1 \\
&= \begin{bmatrix} 2 \\ 1 - i \end{bmatrix} - \dfrac{1 - i}{2}\begin{bmatrix} 1 \\ i \end{bmatrix} = \dfrac{1}{2}\begin{bmatrix} 3 + i \\ 1 - 3i \end{bmatrix}.
\end{align*}
Notice $\|\mathbf{u}_2\|^2 = \dfrac{1}{4}(10 + 10) = 5$, giving $\mathbf{e}_2 = \dfrac{1}{2\sqrt{5}}\begin{bmatrix} 3 + i \\ 1 - 3i \end{bmatrix}$ with $\langle \mathbf{e}_1 \mid \mathbf{e}_2 \rangle = 0$.

\textbf{Step 3: Check Cauchy-Schwarz.}
$|\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle|^2 = |1 - i|^2 = 2$, while $\|\mathbf{v}_1\|^2 \|\mathbf{v}_2\|^2 = 2 \cdot (4 + |1 - i|^2) = 12$, confirming $2 \le 12$.`,
          },
          {
            id: 'prob-3-3-4',
            number: '3.3.4',
            title: 'Orthonormalizing Overlapping Atomic Orbitals',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $\phi_1$ and $\phi_2$ be two real, normalized atomic orbitals ($\langle \phi_1 \mid \phi_1 \rangle = \langle \phi_2 \mid \phi_2 \rangle = 1$) with overlap integral $S = \langle \phi_1 \mid \phi_2 \rangle$ satisfying $|S| < 1$. Use Gram-Schmidt with $\psi_1 = \phi_1$ to derive the normalized orthogonal orbital $\psi_2$ in terms of $\phi_1, \phi_2$, and $S$.`,
            solutionTex: String.raw`Subtract the projection of $\phi_2$ onto $\psi_1 = \phi_1$:
$$u_2 = \phi_2 - \dfrac{\langle \phi_1 \mid \phi_2 \rangle}{\langle \phi_1 \mid \phi_1 \rangle}\phi_1 = \phi_2 - S\phi_1.$$
Compute the squared norm of $u_2$ by expanding the inner product bilinearly:
\begin{align*}
\|u_2\|^2 &= \langle \phi_2 - S\phi_1 \mid \phi_2 - S\phi_1 \rangle \\
&= \langle \phi_2 \mid \phi_2 \rangle - 2S\langle \phi_1 \mid \phi_2 \rangle + S^2\langle \phi_1 \mid \phi_1 \rangle \\
&= 1 - 2S^2 + S^2 = 1 - S^2 > 0.
\end{align*}
Dividing $u_2$ by $\|u_2\| = \sqrt{1 - S^2}$ yields the orthonormal molecular basis orbital:
$$\psi_2 = \dfrac{\phi_2 - S\phi_1}{\sqrt{1 - S^2}}.$$`,
          },
          {
            id: 'prob-3-3-5',
            number: '3.3.5',
            title: String.raw`Wronskian for Quantum Plane Waves and Peano's Counterexample`,
            difficulty: 'Standard',
            promptTex: String.raw`(a) Compute the Wronskian $W(e^{ikx}, e^{-ikx})$ ($k > 0$) for 1D free-particle wavefunctions, show that $W$ is constant on $\mathbb{R}$, and relate $W(\psi^*, \psi)$ for $\psi(x) = e^{ikx}$ to the quantum probability current $j = \dfrac{\hbar}{2mi}\bigl(\psi^*\psi' - \psi\psi^{*\prime}\bigr)$.
(b) For $f_1(x) = x^2$ and $f_2(x) = x|x|$, compute $W(f_1, f_2)(x)$ for $x > 0$, $x < 0$, and $x = 0$, and prove directly from $c_1 f_1 + c_2 f_2 = 0$ that $\{f_1, f_2\}$ are nonetheless linearly independent on $[-1, 1]$.`,
            hintTex: String.raw`In part (b), evaluate $c_1 x^2 + c_2 x|x| = 0$ at $x = 1$ and $x = -1$ separately.`,
            solutionTex: String.raw`\textbf{Part (a): Free-particle plane waves and probability current.}
$$W(e^{ikx}, e^{-ikx}) = \det\begin{bmatrix}
e^{ikx} & e^{-ikx} \\
ik e^{ikx} & -ik e^{-ikx}
\end{bmatrix} = -ik - ik = -2ik \neq 0.$$
Because $e^{ikx}$ and $e^{-ikx}$ are independent everywhere, they span the 2D solution space of $\psi'' + k^2\psi = 0$. Moreover, for $\psi = e^{ikx}$ ($\psi^* = e^{-ikx}$), $W(\psi^*, \psi) = \psi^*\psi' - \psi(\psi^*)' = 2ik$, giving a uniform probability current
$$j = \dfrac{\hbar}{2mi} W(\psi^*, \psi) = \dfrac{\hbar k}{m} = \dfrac{p}{m} = v.$$

\textbf{Part (b): Peano's non-analytic counterexample.}
Notice $f_2(x) = x^2$ for $x \ge 0$ and $f_2(x) = -x^2$ for $x < 0$, so $f_2'(x) = 2|x|$ is continuous at $x = 0$:
- For $x > 0$: $W(x^2, x^2) = x^2(2x) - x^2(2x) = 0$.
- For $x < 0$: $W(x^2, -x^2) = x^2(-2x) - (-x^2)(2x) = 0$.
- At $x = 0$: $f_1(0) = f_2(0) = f_1'(0) = f_2'(0) = 0 \implies W(0) = 0$.

Thus $W(x) \equiv 0$ everywhere on $[-1, 1]$. Yet setting $c_1 x^2 + c_2 x|x| = 0$ at $x = 1$ and $x = -1$ gives $c_1 + c_2 = 0$ and $c_1 - c_2 = 0$, forcing $c_1 = c_2 = 0$: $\{x^2, x|x|\}$ is linearly independent on $[-1, 1]$ (which poses no contradiction because $f_2$ is not real-analytic at $0$).`,
          },
        ],
        formulaSheet: [
          {
            name: 'Laplace Cofactor Expansion',
            formulaTex: String.raw`\displaystyle \det(A) = \sum_{j=1}^{n} (-1)^{i+j} a_{ij}\det(M_{ij})`,
            conditionNote: String.raw`Row replacement $R_i \rightarrow R_i + cR_j$ preserves $\det(A)$; row swap flips sign`,
          },
          {
            name: 'Determinant Product & Inverse',
            formulaTex: String.raw`\displaystyle \det(AB) = \det(A)\det(B), \qquad \det(A^{-1}) = \dfrac{1}{\det(A)}`,
            conditionNote: String.raw`Also $\det(cA) = c^n \det(A)$ and $\det(A^T) = \det(A)$`,
          },
          {
            name: 'Wronskian Determinant',
            formulaTex: String.raw`\displaystyle W(f_1, \dots, f_n)(x) = \det\bigl[f_j^{(i-1)}(x)\bigr]_{i,j=1}^n`,
            conditionNote: String.raw`$W(x_0) \neq 0$ at any point proves linear independence; if ODE solutions, $W \equiv 0 \iff$ dependent`,
          },
          {
            name: 'Hermitian Inner Product',
            formulaTex: String.raw`\displaystyle \begin{aligned} \langle \mathbf{u} \mid \mathbf{v} \rangle &= \sum_{i=1}^{n} u_i^* v_i \\ \langle f \mid g \rangle &= \int_a^b f^*(x) g(x)\,dx \end{aligned}`,
            conditionNote: String.raw`Conjugate-linear in left slot; induces norm $\|\mathbf{v}\| = \sqrt{\langle \mathbf{v}\mid\mathbf{v}\rangle}$`,
          },
          {
            name: 'Cauchy-Schwarz Inequality',
            formulaTex: String.raw`\displaystyle |\langle \mathbf{u} \mid \mathbf{v} \rangle| \le \|\mathbf{u}\|\,\|\mathbf{v}\|`,
            conditionNote: String.raw`Equality holds if and only if $\mathbf{u}$ and $\mathbf{v}$ are linearly dependent`,
          },
          {
            name: 'Gram-Schmidt Projection Step',
            formulaTex: String.raw`\displaystyle \mathbf{u}_j = \mathbf{v}_j - \sum_{i=1}^{j-1} \dfrac{\langle \mathbf{u}_i \mid \mathbf{v}_j \rangle}{\langle \mathbf{u}_i \mid \mathbf{u}_i \rangle}\,\mathbf{u}_i`,
            conditionNote: String.raw`Normalize via $\mathbf{e}_j = \dfrac{\mathbf{u}_j}{\|\mathbf{u}_j\|}$ to obtain $\langle \mathbf{e}_i \mid \mathbf{e}_j \rangle = \delta_{ij}$`,
          },
        ],
        commonMistakes: [
          String.raw`Writing $\det(cA) = c\det(A)$ instead of $c^n\det(A)$ for an $n \times n$ matrix, or assuming $\det(A + B) = \det(A) + \det(B)$.`,
          String.raw`Forgetting the alternating $(-1)^{i+j}$ checkerboard signs during Laplace cofactor expansion.`,
          String.raw`Concluding that $W(f_1, f_2)(x) \equiv 0$ proves linear dependence for arbitrary $C^1$ functions; that converse requires real-analytic functions or solutions to the same homogeneous linear ODE.`,
          String.raw`Forgetting to conjugate the left vector $\mathbf{u}^*$ inside $\langle \mathbf{u} \mid \mathbf{v} \rangle$ over $\mathbb{C}^n$ or $L^2$.`,
          String.raw`Projecting $\mathbf{v}_j$ onto the original raw vectors $\mathbf{v}_i$ instead of the already orthogonalized vectors $\mathbf{u}_i$ during Gram-Schmidt.`,
        ],
      },
      {
        id: '3-4',
        chapterNumber: 3,
        sectionCode: '3.4',
        title: 'Eigenvalues, Eigenvectors, and Similarity Diagonalization',
        status: 'published',
        estimatedMinutes: 35,
        prerequisites: ['3-3', '2-2'],
        chemistryConnections: [
          {
            pageId: 'huckel-mo',
            label: 'Hückel MO Solver',
            context: 'Secular determinants det(H - E S) = 0 and LCAO coefficient eigenvectors.',
          },
          {
            pageId: 'molecular-orbitals',
            label: 'Molecular Orbitals',
            context: 'Energy-ordered orthogonal molecular orbitals from diagonalizing Hamiltonian matrices.',
          },
        ],
        learningObjectives: [
          String.raw`Solve the characteristic secular equation $\det(A - \lambda I) = 0$ to find eigenvalues and eigenspaces, and verify trace and determinant invariants.`,
          String.raw`Distinguish algebraic multiplicity from geometric multiplicity to test whether a square matrix is diagonalizable.`,
          String.raw`Construct similarity diagonalizations $A = C D C^{-1}$ to compute matrix powers $A^k$ and matrix exponentials $e^{At}$ in coupled chemical kinetics.`,
          String.raw`Apply the Spectral Theorem to orthogonally/unitarily diagonalize real symmetric and Hermitian matrices ($Q^T A Q = D$, $U^\dagger H U = D$).`,
        ],
        overviewTex: String.raw`A general linear transformation $A\mathbf{x}$ rotates and stretches vectors into entirely new directions, coupling all coordinates together. Yet almost every square matrix possesses special invariant directions along which its action reduces to pure scalar stretching: $A\mathbf{v} = \lambda\mathbf{v}$.

Finding these \textbf{eigenvalues} $\lambda$ and \textbf{eigenvectors} $\mathbf{v}$ decouples multidimensional problems into independent scalar modes. Across physical chemistry and quantum mechanics, diagonalizing matrices reveals normal vibrational frequencies, coupled reaction relaxation rates, and quantized molecular orbital energies from the Hückel secular equation.`,
        lectureBlocks: [
          {
            id: 'sec-3-4-characteristic',
            heading: '1. Characteristic Polynomial, Eigenvalues & Eigenspaces',
            bodyTex: String.raw`Given an $n \times n$ matrix $A$, a nonzero vector $\mathbf{v} \in \mathbb{C}^n$ ($\mathbf{v} \neq \mathbf{0}$) is an \textbf{eigenvector} with \textbf{eigenvalue} $\lambda \in \mathbb{C}$ if
\begin{equation}
A\mathbf{v} = \lambda \mathbf{v} \iff (A - \lambda I)\mathbf{v} = \mathbf{0}.
\end{equation}
By the invertibility theorem (Section 3.3), $(A - \lambda I)\mathbf{v} = \mathbf{0}$ admits a nontrivial solution $\mathbf{v} \neq \mathbf{0}$ if and only if $A - \lambda I$ is singular:
\begin{equation}
p(\lambda) = \det(A - \lambda I) = 0.
\end{equation}
This degree-$n$ polynomial $p(\lambda)$ is the \textbf{characteristic polynomial} (or \textbf{secular equation}). For each root $\lambda$, the subspace $E_\lambda = \ker(A - \lambda I)$ is the corresponding \textbf{eigenspace}.

\begin{theorem}[Trace, Determinant & Multiplicity Bounds]
Let $\lambda_1, \dots, \lambda_n \in \mathbb{C}$ be the roots of $\det(A - \lambda I) = 0$ counted with multiplicity:
\begin{enumerate}
  \item \textbf{Trace and Determinant Invariants:}
  $$\operatorname{Tr}(A) = \sum_{i=1}^{n} a_{ii} = \sum_{i=1}^{n} \lambda_i, \qquad \det(A) = \prod_{i=1}^{n} \lambda_i.$$
  \item \textbf{Multiplicity Inequality:} For each distinct eigenvalue $\lambda$, its \textbf{geometric multiplicity} $m_g(\lambda) = \dim E_\lambda = n - \operatorname{rank}(A - \lambda I)$ satisfies
  $$1 \le m_g(\lambda) \le m_a(\lambda),$$
  where $m_a(\lambda)$ is its \textbf{algebraic multiplicity} in $p(\lambda)$.
\end{enumerate}
\end{theorem}`,
          },
          {
            id: 'sec-3-4-diagonalization',
            heading: '2. Similarity Transformations & Matrix Diagonalization',
            bodyTex: String.raw`Two $n \times n$ matrices $A$ and $B$ are \textbf{similar} if there exists an invertible change-of-basis matrix $C$ such that $B = C^{-1} A C$. Similarity transformations leave the characteristic polynomial unchanged:
$$\det(C^{-1}AC - \lambda I) = \det\bigl(C^{-1}(A - \lambda I)C\bigr) = \det(A - \lambda I),$$
so similar matrices always share identical eigenvalues, trace, and determinant.

\begin{theorem}[Diagonalizability Criterion]
An $n \times n$ matrix $A$ is \textbf{diagonalizable} (meaning $A = C D C^{-1}$ or $C^{-1} A C = D$ for a diagonal matrix $D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)$) \textbf{if and only if} $A$ possesses $n$ linearly independent eigenvectors, equivalently:
$$\sum_{\text{distinct }\lambda} m_g(\lambda) = n \quad \Longleftrightarrow \quad m_g(\lambda) = m_a(\lambda) \text{ for every eigenvalue }\lambda.$$
In that basis, $C = [\mathbf{v}_1 \ \mathbf{v}_2 \ \cdots \ \mathbf{v}_n]$ contains the eigenvectors as columns. Having $n$ distinct eigenvalues is sufficient (though not necessary) for diagonalizability. If any eigenvalue has $m_g(\lambda) < m_a(\lambda)$, $A$ is \textbf{defective} and cannot be diagonalized.
\end{theorem}

Once $A = C D C^{-1}$ is established, powers and analytic functions of $A$ collapse to scalar operations on the diagonal entries:
\begin{align}
A^k &= C D^k C^{-1} = C \operatorname{diag}(\lambda_1^k, \dots, \lambda_n^k) C^{-1}, \\
e^{At} &= C e^{Dt} C^{-1} = C \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t}) C^{-1}.
\end{align}
In coupled first-order chemical kinetics $\mathbf{c}'(t) = K\mathbf{c}(t)$, the exact trajectory is immediately $\mathbf{c}(t) = e^{Kt}\mathbf{c}(0)$.`,
          },
          {
            id: 'sec-3-4-spectral',
            heading: '3. Spectral Theorem for Symmetric & Hermitian Matrices',
            bodyTex: String.raw`In physics and quantum chemistry, observable operators (Hamiltonians, dipole matrices, kinetic Hessian matrices) are represented by \textbf{Hermitian} matrices ($H^\dagger = H$) or, when real, \textbf{symmetric} matrices ($A^T = A$). These matrices enjoy the strongest possible diagonalization guarantee.

\begin{theorem}[Spectral Theorem]
Let $H \in \mathbb{C}^{n \times n}$ satisfy $H^\dagger = H$ (or $A \in \mathbb{R}^{n \times n}$ satisfy $A^T = A$):
\begin{enumerate}
  \item Every eigenvalue $\lambda$ of $H$ is \textbf{strictly real} ($\lambda \in \mathbb{R}$).
  \item Eigenvectors belonging to distinct eigenvalues ($\lambda_1 \neq \lambda_2$) are \textbf{automatically orthogonal}: $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$.
  \item $H$ is \textbf{always unitarily diagonalizable} (no defective eigenvalues ever occur): applying Gram-Schmidt within any degenerate eigenspace yields an orthonormal eigenbasis $U = [\mathbf{e}_1 \ \cdots \ \mathbf{e}_n]$ ($U^\dagger U = I_n$) satisfying
  \begin{align*}
  U^\dagger H U &= D && (H^\dagger = H), \\
  Q^T A Q &= D && (A^T = A,\; Q^T Q = I_n).
  \end{align*}
\end{enumerate}
\end{theorem}

\begin{remark}[Generalized Eigenvalue Problem & Hückel Theory]
When an LCAO molecular orbital basis $\{\phi_i\}$ is non-orthogonal with overlap matrix $S_{ij} = \langle \phi_i \mid \phi_j \rangle$, the variational principle yields the \textbf{generalized eigenvalue problem} $H\mathbf{c} = E S\mathbf{c}$, whose allowed energy levels are the roots of the \textbf{secular determinant} $\det(H - E S) = 0$. In standard Hückel $\pi$-electron theory ($S = I$), this reduces directly to $H\mathbf{c} = E\mathbf{c}$.
\end{remark}`,
          },
        ],
        visualId: 'eigenvalues-diagonalization',
        workedExamples: [
          {
            id: 'ex-3-4-1',
            number: 'Example 3.4.1',
            title: 'Eigenvalues, Eigenvectors & Matrix Powers via Diagonalization',
            promptTex: String.raw`Find the eigenvalues and eigenvectors of $A = \begin{bmatrix} 4 & 2 \\ 1 & 3 \end{bmatrix}$, construct $C$ and $D$ such that $A = C D C^{-1}$, and derive a closed-form formula for $A^k$ ($k \ge 0$).`,
            stepsNote: String.raw`Always verify your eigenvalues using $\lambda_1 + \lambda_2 = \operatorname{Tr}(A)$ and $\lambda_1 \lambda_2 = \det(A)$, and check $A\mathbf{v}_i = \lambda_i\mathbf{v}_i$ directly.`,
            solutionTex: String.raw`\textbf{Step 1: Solve the characteristic equation $\det(A - \lambda I) = 0$.}
\begin{align*}
\det\begin{bmatrix} 4 - \lambda & 2 \\ 1 & 3 - \lambda \end{bmatrix}
&= (4 - \lambda)(3 - \lambda) - 2 \\
&= \lambda^2 - 7\lambda + 10 = (\lambda - 5)(\lambda - 2) = 0.
\end{align*}
Thus $\lambda_1 = 5$ and $\lambda_2 = 2$. Check invariants: $5 + 2 = 7 = \operatorname{Tr}(A)$ and $5 \cdot 2 = 10 = 12 - 2 = \det(A)$.

\textbf{Step 2: Find a basis vector for each eigenspace $\ker(A - \lambda_i I)$.}
For $\lambda_1 = 5$:
\begin{align*}
(A - 5I)\mathbf{v}_1 &= \begin{bmatrix} -1 & 2 \\ 1 & -2 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \\
&\implies x_1 = 2x_2 \implies \mathbf{v}_1 = \begin{bmatrix} 2 \\ 1 \end{bmatrix}.
\end{align*}
For $\lambda_2 = 2$:
\begin{align*}
(A - 2I)\mathbf{v}_2 &= \begin{bmatrix} 2 & 2 \\ 1 & 1 \end{bmatrix}\begin{bmatrix} x_1 \\ x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix} \\
&\implies x_1 = -x_2 \implies \mathbf{v}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}.
\end{align*}

\textbf{Step 3: Assemble $C, D, C^{-1}$ and evaluate $A^k = C D^k C^{-1}$.}
Set $C = \begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 5 & 0 \\ 0 & 2 \end{bmatrix}$. Since $\det(C) = -2 - 1 = -3$, we have $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix}$, and therefore:
\begin{align*}
A^k &= C D^k C^{-1} \\
&= \dfrac{1}{3}\begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 5^k & 0 \\ 0 & 2^k \end{bmatrix}\begin{bmatrix} 1 & 1 \\ 1 & -2 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 2\cdot 5^k + 2^k & 2\cdot 5^k - 2\cdot 2^k \\ 5^k - 2^k & 5^k + 2\cdot 2^k \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'ex-3-4-2',
            number: 'Example 3.4.2',
            title: 'Orthogonal Diagonalization of a Symmetric $3\\times 3$ Matrix',
            promptTex: String.raw`Orthogonally diagonalize the real symmetric matrix
$$A = \begin{bmatrix} 2 & 1 & 1 \\ 1 & 2 & 1 \\ 1 & 1 & 2 \end{bmatrix}$$
by finding an orthogonal matrix $Q$ ($Q^T Q = I_3$) and diagonal matrix $D$ satisfying $Q^T A Q = D$.`,
            solutionTex: String.raw`\textbf{Step 1: Find the eigenvalues and note the degenerate eigenspace.}
Observe that subtracting $1$ along the diagonal gives
$$A - I_3 = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix},$$
which has rank $1$. Hence $\lambda_1 = \lambda_2 = 1$ has geometric multiplicity $m_g(1) = 3 - 1 = 2$. Using the trace invariant:
$$\operatorname{Tr}(A) = 2 + 2 + 2 = 6 = 1 + 1 + \lambda_3 \implies \lambda_3 = 4.$$

\textbf{Step 2: Build an orthonormal basis for $E_1 = \ker(A - I_3)$ and $E_4$.}
Vectors in $E_1$ satisfy $x_1 + x_2 + x_3 = 0$, spanned by $\mathbf{u}_1 = (1, -1, 0)^T$ and $\mathbf{u}_2 = (1, 0, -1)^T$. Apply Gram-Schmidt to orthogonalize $\mathbf{u}_2$ against $\mathbf{u}_1$:
$$\mathbf{w}_2 = \mathbf{u}_2 - \dfrac{\langle \mathbf{u}_1 \mid \mathbf{u}_2 \rangle}{\langle \mathbf{u}_1 \mid \mathbf{u}_1 \rangle}\mathbf{u}_1 = \begin{bmatrix} 1 \\ 0 \\ -1 \end{bmatrix} - \dfrac{1}{2}\begin{bmatrix} 1 \\ -1 \\ 0 \end{bmatrix} = \begin{bmatrix} \dfrac{1}{2} \\ \dfrac{1}{2} \\ -1 \end{bmatrix}.$$
Normalizing $\mathbf{u}_1$ and $\mathbf{w}_2$ gives $\mathbf{q}_1 = \dfrac{1}{\sqrt{2}}(1, -1, 0)^T$ and $\mathbf{q}_2 = \dfrac{1}{\sqrt{6}}(1, 1, -2)^T$.
For $\lambda_3 = 4$, $A(1,1,1)^T = (4,4,4)^T$, so normalizing gives $\mathbf{q}_3 = \dfrac{1}{\sqrt{3}}(1, 1, 1)^T$, which is automatically orthogonal to both $\mathbf{q}_1$ and $\mathbf{q}_2$.

\textbf{Step 3: Assemble $Q$ and $D$.}
\begin{align*}
Q &= \begin{bmatrix}
\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\
-\dfrac{1}{\sqrt{2}} & \dfrac{1}{\sqrt{6}} & \dfrac{1}{\sqrt{3}} \\
0 & -\dfrac{2}{\sqrt{6}} & \dfrac{1}{\sqrt{3}}
\end{bmatrix}, \\
D &= \begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 4 \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'ex-3-4-3',
            number: 'Example 3.4.3',
            title: 'Hückel Molecular Orbitals of the Allyl pi-System',
            promptTex: String.raw`In the Hückel $\pi$-electron model of the allyl system ($\mathrm{C_3H_5}$), the Hamiltonian matrix in the orthonormal $2p_z$ basis is
$$H = \begin{bmatrix} \alpha & \beta & 0 \\ \beta & \alpha & \beta \\ 0 & \beta & \alpha \end{bmatrix} \qquad (\beta < 0).$$
Solve the secular equation $\det(H - E I_3) = 0$ for the molecular orbital energies $E_1 < E_2 < E_3$ and find the normalized LCAO coefficient vectors $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$.`,
            solutionTex: String.raw`\textbf{Step 1: Factor out $\beta$ using the Hückel substitution $x = \dfrac{\alpha - E}{\beta}$.}
Since $E = \alpha - x\beta$, the secular determinant becomes $\beta^3 \det(A_x) = 0$:
\begin{align*}
\det\begin{bmatrix} x & 1 & 0 \\ 1 & x & 1 \\ 0 & 1 & x \end{bmatrix}
&= x(x^2 - 1) - 1(x) \\
&= x(x^2 - 2) = 0.
\end{align*}
The roots are $x \in \{-\sqrt{2}, 0, +\sqrt{2}\}$. Because $\beta < 0$, the ordered orbital energies are:
\begin{align*}
E_1 &= \alpha + \sqrt{2}\beta \qquad \text{(bonding)}, \\
E_2 &= \alpha \qquad\qquad\;\;\text{(nonbonding)}, \\
E_3 &= \alpha - \sqrt{2}\beta \qquad \text{(antibonding)}.
\end{align*}

\textbf{Step 2: Solve $x c_1 + c_2 = 0$ and $c_1 + x c_2 + c_3 = 0$, then normalize.}
\begin{itemize}
  \item For $x = -\sqrt{2}$ ($E_1$): $c_2 = \sqrt{2}c_1$ and $c_3 = c_1$, so normalizing $c_1^2 + 2c_1^2 + c_1^2 = 1$ gives $\mathbf{c}_1 = \dfrac{1}{2}(1, \sqrt{2}, 1)^T$.
  \item For $x = 0$ ($E_2$): $c_2 = 0$ and $c_3 = -c_1$, so normalizing gives $\mathbf{c}_2 = \dfrac{1}{\sqrt{2}}(1, 0, -1)^T$ (a node at the central carbon).
  \item For $x = +\sqrt{2}$ ($E_3$): $c_2 = -\sqrt{2}c_1$ and $c_3 = c_1$, giving $\mathbf{c}_3 = \dfrac{1}{2}(1, -\sqrt{2}, 1)^T$.
\end{itemize}
Because $H$ is symmetric, $\mathbf{c}_1, \mathbf{c}_2, \mathbf{c}_3$ automatically form an orthonormal eigenbasis.`,
          },
        ],
        practiceProblems: [
          {
            id: 'prob-3-4-1',
            number: '3.4.1',
            title: 'Characteristic Roots, Diagonalization & Matrix Power',
            difficulty: 'Foundational',
            promptTex: String.raw`Diagonalize $A = \begin{bmatrix} 1 & 4 \\ 2 & 3 \end{bmatrix}$ in the form $A = C D C^{-1}$, and use the diagonalization to evaluate $A^4$ explicitly.`,
            hintTex: String.raw`Solve $\lambda^2 - \operatorname{Tr}(A)\lambda + \det(A) = 0$, then use $A^4 = C D^4 C^{-1}$.`,
            solutionTex: String.raw`Here $\operatorname{Tr}(A) = 4$ and $\det(A) = 3 - 8 = -5$, giving the characteristic polynomial:
$$\lambda^2 - 4\lambda - 5 = (\lambda - 5)(\lambda + 1) = 0 \implies \lambda_1 = 5, \quad \lambda_2 = -1.$$
Finding eigenvectors:
\begin{itemize}
  \item For $\lambda_1 = 5$: $A - 5I = \begin{bmatrix} -4 & 4 \\ 2 & -2 \end{bmatrix} \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 1 \end{bmatrix}$.
  \item For $\lambda_2 = -1$: $A + I = \begin{bmatrix} 2 & 4 \\ 2 & 4 \end{bmatrix} \implies \mathbf{v}_2 = \begin{bmatrix} 2 \\ -1 \end{bmatrix}$.
\end{itemize}
Form $C = \begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}$ ($\det C = -3$), so $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}$ and $D = \begin{bmatrix} 5 & 0 \\ 0 & -1 \end{bmatrix}$. Then:
\begin{align*}
A^4 &= C \begin{bmatrix} 5^4 & 0 \\ 0 & (-1)^4 \end{bmatrix} C^{-1} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix}\begin{bmatrix} 625 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 2 \\ 1 & -1 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 627 & 1248 \\ 624 & 1251 \end{bmatrix} = \begin{bmatrix} 209 & 416 \\ 208 & 417 \end{bmatrix}.
\end{align*}`,
          },
          {
            id: 'prob-3-4-2',
            number: '3.4.2',
            title: 'Algebraic vs. Geometric Multiplicity (Defective Matrix Test)',
            difficulty: 'Standard',
            promptTex: String.raw`Compute the eigenvalues, algebraic multiplicities $m_a(\lambda)$, and geometric multiplicities $m_g(\lambda)$ of
$$M = \begin{bmatrix} 2 & 1 & 0 \\ 0 & 2 & 0 \\ 0 & 0 & 5 \end{bmatrix},$$
and determine whether $M$ is diagonalizable.`,
            hintTex: String.raw`$M$ is upper-triangular; compute $\dim\ker(M - \lambda I) = 3 - \operatorname{rank}(M - \lambda I)$ for each eigenvalue.`,
            solutionTex: String.raw`Because $M$ is upper-triangular, $\det(M - \lambda I) = (2 - \lambda)^2 (5 - \lambda) = 0$, giving eigenvalues $\lambda = 2$ ($m_a(2) = 2$) and $\lambda = 5$ ($m_a(5) = 1$).
\begin{itemize}
  \item For $\lambda = 5$: $M - 5I = \begin{bmatrix} -3 & 1 & 0 \\ 0 & -3 & 0 \\ 0 & 0 & 0 \end{bmatrix}$ has rank $2$, so $m_g(5) = 3 - 2 = 1$ with $E_5 = \operatorname{span}\{(0, 0, 1)^T\}$.
  \item For $\lambda = 2$: $M - 2I = \begin{bmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 3 \end{bmatrix}$ also has rank $2$, so $m_g(2) = 3 - 2 = 1 < m_a(2) = 2$ with $E_2 = \operatorname{span}\{(1, 0, 0)^T\}$.
\end{itemize}
Because $m_g(2) + m_g(5) = 1 + 1 = 2 < 3$, $M$ lacks a full basis of $3$ linearly independent eigenvectors and is \textbf{not diagonalizable} (defective).`,
          },
          {
            id: 'prob-3-4-3',
            number: '3.4.3',
            title: 'Reversible Chemical Kinetics via Matrix Exponential',
            difficulty: 'Standard',
            promptTex: String.raw`Consider the reversible first-order isomerization $\mathrm{A} \rightleftharpoons \mathrm{B}$ with forward rate $k_1 = 2\,\mathrm{s}^{-1}$ and reverse rate $k_{-1} = 1\,\mathrm{s}^{-1}$:
$$\dfrac{d}{dt}\begin{bmatrix} [\mathrm{A}] \\ [\mathrm{B}] \end{bmatrix} = \begin{bmatrix} -2 & 1 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} [\mathrm{A}] \\ [\mathrm{B}] \end{bmatrix}, \qquad \begin{bmatrix} [\mathrm{A}](0) \\ [\mathrm{B}](0) \end{bmatrix} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}.$$
Diagonalize the rate matrix $K$ to compute $\mathbf{c}(t) = e^{Kt}\mathbf{c}(0)$ and verify the equilibrium limit as $t \to \infty$.`,
            solutionTex: String.raw`For $K = \begin{bmatrix} -2 & 1 \\ 2 & -1 \end{bmatrix}$, $\operatorname{Tr}(K) = -3$ and $\det(K) = 0$, so $\lambda^2 + 3\lambda = 0$ yields $\lambda_1 = 0$ and $\lambda_2 = -3$.
\begin{itemize}
  \item For $\lambda_1 = 0$: $K\mathbf{v}_1 = \mathbf{0} \implies \mathbf{v}_1 = \begin{bmatrix} 1 \\ 2 \end{bmatrix}$ (equilibrium mode).
  \item For $\lambda_2 = -3$: $(K + 3I)\mathbf{v}_2 = \begin{bmatrix} 1 & 1 \\ 2 & 2 \end{bmatrix}\mathbf{v}_2 = \mathbf{0} \implies \mathbf{v}_2 = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$ (relaxation mode).
\end{itemize}
With $C = \begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}$ and $C^{-1} = \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}$:
\begin{align*}
\begin{bmatrix} [\mathrm{A}](t) \\ [\mathrm{B}](t) \end{bmatrix}
&= C \begin{bmatrix} e^{0\cdot t} & 0 \\ 0 & e^{-3t} \end{bmatrix} C^{-1}\begin{bmatrix} 1 \\ 0 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 & 1 \\ 2 & -1 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & e^{-3t} \end{bmatrix}\begin{bmatrix} 1 \\ 2 \end{bmatrix} \\
&= \dfrac{1}{3}\begin{bmatrix} 1 + 2e^{-3t} \\ 2 - 2e^{-3t} \end{bmatrix}.
\end{align*}
At $t = 0$, $\mathbf{c}(0) = (1, 0)^T$; as $t \to \infty$, $\mathbf{c}(t) \to \left(\dfrac{1}{3}, \dfrac{2}{3}\right)^T$, matching $\dfrac{[\mathrm{B}]_{\mathrm{eq}}}{[\mathrm{A}]_{\mathrm{eq}}} = \dfrac{k_1}{k_{-1}} = 2$ and mass conservation $[\mathrm{A}] + [\mathrm{B}] = 1$.`,
          },
          {
            id: 'prob-3-4-4',
            number: '3.4.4',
            title: 'Proof of the Hermitian Spectral Properties',
            difficulty: 'Derivation',
            promptTex: String.raw`Let $H \in \mathbb{C}^{n \times n}$ be Hermitian ($H^\dagger = H$) with eigenpairs $H\mathbf{v}_1 = \lambda_1\mathbf{v}_1$ ($\mathbf{v}_1 \neq \mathbf{0}$) and $H\mathbf{v}_2 = \lambda_2\mathbf{v}_2$. Using the inner product property $\langle \mathbf{u} \mid H\mathbf{w} \rangle = \langle H^\dagger\mathbf{u} \mid \mathbf{w} \rangle$, prove that:
(a) $\lambda_1$ is strictly real ($\lambda_1 \in \mathbb{R}$);
(b) if $\lambda_1 \neq \lambda_2$, then $\mathbf{v}_1$ and $\mathbf{v}_2$ are orthogonal ($\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$).`,
            solutionTex: String.raw`\textbf{Part (a): Reality of eigenvalues.}
Evaluate $\langle \mathbf{v}_1 \mid H\mathbf{v}_1 \rangle$ directly and via $H^\dagger = H$ (remembering conjugate-linearity in the left slot):
$$\lambda_1 \|\mathbf{v}_1\|^2 = \langle \mathbf{v}_1 \mid H\mathbf{v}_1 \rangle = \langle H^\dagger \mathbf{v}_1 \mid \mathbf{v}_1 \rangle = \langle H\mathbf{v}_1 \mid \mathbf{v}_1 \rangle = \lambda_1^* \|\mathbf{v}_1\|^2.$$
Subtracting gives $(\lambda_1 - \lambda_1^*)\|\mathbf{v}_1\|^2 = 0$. Since $\mathbf{v}_1 \neq \mathbf{0}$, $\|\mathbf{v}_1\|^2 > 0$, forcing $\lambda_1 = \lambda_1^*$ and hence $\lambda_1 \in \mathbb{R}$.

\textbf{Part (b): Orthogonality of distinct eigenspaces.}
Apply the same adjoint symmetry to $\langle \mathbf{v}_1 \mid H\mathbf{v}_2 \rangle$, using $\lambda_1^* = \lambda_1$ from Part (a):
$$\lambda_2 \langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = \langle \mathbf{v}_1 \mid H\mathbf{v}_2 \rangle = \langle H\mathbf{v}_1 \mid \mathbf{v}_2 \rangle = \lambda_1 \langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle.$$
Rearranging yields $(\lambda_2 - \lambda_1)\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$. Because $\lambda_1 \neq \lambda_2$, we conclude $\langle \mathbf{v}_1 \mid \mathbf{v}_2 \rangle = 0$.`,
          },
        ],
        formulaSheet: [
          {
            name: 'Characteristic Secular Equation',
            formulaTex: String.raw`\displaystyle \det(A - \lambda I) = 0, \qquad E_\lambda = \ker(A - \lambda I)`,
            conditionNote: String.raw`Eigenvectors satisfy $\mathbf{v} \neq \mathbf{0}$ and $1 \le \dim E_\lambda \le m_a(\lambda)$`,
          },
          {
            name: 'Trace & Determinant Spectral Invariants',
            formulaTex: String.raw`\displaystyle \operatorname{Tr}(A) = \sum_{i=1}^{n} \lambda_i, \qquad \det(A) = \prod_{i=1}^{n} \lambda_i`,
            conditionNote: String.raw`Eigenvalues $\lambda_i$ counted with algebraic multiplicity`,
          },
          {
            name: 'Similarity Diagonalization',
            formulaTex: String.raw`\displaystyle A = C D C^{-1}, \qquad C^{-1} A C = \operatorname{diag}(\lambda_1, \dots, \lambda_n)`,
            conditionNote: String.raw`Valid if and only if columns of $C$ form $n$ linearly independent eigenvectors`,
          },
          {
            name: 'Matrix Powers & Matrix Exponential',
            formulaTex: String.raw`\displaystyle \begin{aligned} A^k &= C D^k C^{-1} \\ e^{At} &= C \operatorname{diag}(e^{\lambda_1 t}, \dots, e^{\lambda_n t}) C^{-1} \end{aligned}`,
            conditionNote: String.raw`Solves coupled linear ODEs $\mathbf{c}'(t) = A\mathbf{c}(t)$ via $\mathbf{c}(t) = e^{At}\mathbf{c}(0)$`,
          },
          {
            name: 'Spectral Theorem (Hermitian / Symmetric)',
            formulaTex: String.raw`\displaystyle \begin{aligned} U^\dagger H U &= D \quad (H^\dagger = H) \\ Q^T A Q &= D \quad (A^T = A) \end{aligned}`,
            conditionNote: String.raw`Guarantees real eigenvalues and orthonormal eigenvectors ($U^\dagger U = I$, $Q^T Q = I$)`,
          },
        ],
        commonMistakes: [
          String.raw`Evaluating $\det(A + \lambda I) = 0$ instead of $\det(A - \lambda I) = 0$, which flips the sign of every eigenvalue.`,
          String.raw`Accepting $\mathbf{v} = \mathbf{0}$ as an eigenvector: eigenvectors must be nonzero, and if $A - \lambda I$ reduces to full rank then $\lambda$ was not an eigenvalue.`,
          String.raw`Assuming every $n \times n$ matrix is diagonalizable: repeated eigenvalues with $m_g(\lambda) < m_a(\lambda)$ create defective matrices with too few eigenvectors.`,
          String.raw`Using $Q^{-1} \neq Q^T$ or forgetting to normalize eigenvectors when constructing an orthogonal diagonalization $Q^T A Q = D$.`,
        ],
      },
    ],
  };

export default chapter;
