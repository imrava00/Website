import type { PageId } from '../App';

export type BoasPartId =
  | 'all'
  | 'part-1-analysis'
  | 'part-2-linear-vector'
  | 'part-3-fourier-ode'
  | 'part-4-special-pde'
  | 'part-5-probability';

export type BoasVisualKind =
  | 'series'
  | 'complex'
  | 'matrix'
  | 'thermo-diff'
  | 'multiple-int'
  | 'vector'
  | 'fourier'
  | 'ode'
  | 'variational'
  | 'tensor'
  | 'gamma'
  | 'special-fn'
  | 'pde'
  | 'residue'
  | 'probability';

export interface BoasFormulaEntry {
  label: string;
  tex: string;
}

export interface BoasToolLink {
  label: string;
  pageId: PageId;
}

export interface BoasChapter {
  id: string;
  chapterNumber: number;
  partId: Exclude<BoasPartId, 'all'>;
  partLabel: string;
  title: string;
  boasSections: string;
  physicalContext: string;
  summary: string;
  visualKind: BoasVisualKind;
  chemistryLinks: BoasToolLink[];
  keyFormulas: BoasFormulaEntry[];
  bodyTex: string;
}

export const BOAS_PARTS: Array<{ id: BoasPartId; label: string }> = [
  { id: 'all', label: 'All Chapters (1–15)' },
  { id: 'part-1-analysis', label: 'Ch. 1–2 · Series & Complex Numbers' },
  { id: 'part-2-linear-vector', label: 'Ch. 3–6 · Linear Algebra & Vector Calculus' },
  { id: 'part-3-fourier-ode', label: 'Ch. 7–9 · Fourier, ODEs & Variations' },
  { id: 'part-4-special-pde', label: 'Ch. 10–14 · Tensors, Special Functions & PDEs' },
  { id: 'part-5-probability', label: 'Ch. 15 · Probability & Statistics' },
];

export const BOAS_CHAPTERS: BoasChapter[] = [
  {
    id: 'ch01',
    chapterNumber: 1,
    partId: 'part-1-analysis',
    partLabel: 'Series & Complex Numbers',
    title: 'Infinite Series & Power Series',
    boasSections: 'Boas 3rd ed., Ch. 1 · §§ 1.1–1.15',
    physicalContext: 'Virial expansions, partition functions, anharmonic potentials',
    summary:
      'Convergence criteria for infinite series, interval of convergence, and Taylor/Maclaurin polynomial approximations used throughout thermodynamics and quantum perturbation theory.',
    visualKind: 'series',
    chemistryLinks: [
      { label: 'Morse Oscillator', pageId: 'morse-oscillator' },
      { label: 'Thermodynamics & Phases', pageId: 'thermodynamics-phase' },
    ],
    keyFormulas: [
      {
        label: 'Geometric Series (|r| < 1)',
        tex: '\\sum_{n=0}^{\\infty} a r^n = \\dfrac{a}{1 - r}',
      },
      {
        label: "d'Alembert Ratio Test",
        tex: '\\rho = \\lim_{n\\to\\infty} \\left|\\dfrac{a_{n+1}}{a_n}\\right| < 1',
      },
      {
        label: 'Taylor Series around a',
        tex: 'f(x) = \\sum_{n=0}^{\\infty} \\dfrac{f^{(n)}(a)}{n!}(x - a)^n',
      },
      {
        label: 'Binomial Expansion (|x| < 1)',
        tex: '(1 + x)^p = 1 + p x + \\dfrac{p(p-1)}{2!}x^2 + \\cdots',
      },
    ],
    bodyTex: String.raw`\section*{Convergence & Power Series Expansions}

\begin{definition}[Partial Sums & Convergence]
Given an infinite series $\sum_{n=1}^{\infty} a_n$, define the $N$-th partial sum $S_N = \sum_{n=1}^{N} a_n$. The series converges to $S$ if $\lim_{N\to\infty} S_N = S$ exists and is finite.
\end{definition}

\begin{theorem}[Ratio Test & Interval of Convergence]
For a power series $\sum_{n=0}^{\infty} c_n (x - a)^n$, evaluate
\begin{equation}
\rho(x) = \lim_{n\to\infty} \left|\dfrac{c_{n+1}}{c_n}\right| |x - a|.
\end{equation}
The series converges absolutely for $\rho(x) < 1$ and diverges for $\rho(x) > 1$. Endpoints ($\rho(x) = 1$) must be tested individually via the alternating-series or integral test.
\end{theorem}

\begin{example}[Vibrational Partition Function & Anharmonic Expansion]
In statistical mechanics, a harmonic oscillator of frequency $\nu$ has discrete levels $\varepsilon_n = n h\nu$ above the zero-point energy. Evaluate its vibrational partition function $q_{\mathrm{vib}}$ and expand the Morse potential $V(x) = D_e\left(1 - \mathrm{e}^{-\alpha x}\right)^2$ to third order in displacement $x$.
\begin{solution}
Setting $\beta = \dfrac{1}{k_B T}$ and $r = \mathrm{e}^{-\beta h \nu} < 1$, the partition function is an exact geometric series:
\begin{equation}
q_{\mathrm{vib}} = \sum_{n=0}^{\infty} \mathrm{e}^{-n \beta h\nu} = \dfrac{1}{1 - \mathrm{e}^{-h\nu / (k_B T)}}.
\end{equation}
For the Morse potential near $x = 0$, expand $\mathrm{e}^{-\alpha x} = 1 - \alpha x + \dfrac{\alpha^2 x^2}{2} - \cdots$:
\begin{align*}
1 - \mathrm{e}^{-\alpha x} &= \alpha x - \dfrac{\alpha^2 x^2}{2} + \cdots, \\
V(x) &= D_e \left(\alpha^2 x^2 - \alpha^3 x^3 + \cdots\right).
\end{align*}
The quadratic term $\dfrac{1}{2}k x^2$ identifies the force constant $k = 2 D_e \alpha^2$, while the cubic term introduces anharmonicity.
\end{solution}
\end{example}`,
  },
  {
    id: 'ch02',
    chapterNumber: 2,
    partId: 'part-1-analysis',
    partLabel: 'Series & Complex Numbers',
    title: 'Complex Numbers & Euler Algebra',
    boasSections: 'Boas 3rd ed., Ch. 2 · §§ 2.1–2.17',
    physicalContext: 'Cyclic Hückel MOs, impedance, wavefunctions & phase factors',
    summary:
      "Polar and exponential forms in the Argand plane, Euler's formula, De Moivre's theorem, roots of unity (Frost diagrams), and hyperbolic–trigonometric identities.",
    visualKind: 'complex',
    chemistryLinks: [
      { label: 'Hückel MO Theory', pageId: 'huckel-mo' },
      { label: 'Particle in a Box', pageId: 'particle-box' },
    ],
    keyFormulas: [
      {
        label: "Euler's Formula",
        tex: '\\mathrm{e}^{i\\theta} = \\cos\\theta + i\\sin\\theta',
      },
      {
        label: "De Moivre's Theorem",
        tex: '\\left(r\\mathrm{e}^{i\\theta}\\right)^n = r^n(\\cos n\\theta + i\\sin n\\theta)',
      },
      {
        label: 'n-th Roots of Complex z',
        tex: 'z_k = r^{1/n}\\exp\\!\\left(i\\dfrac{\\theta + 2\\pi k}{n}\\right),\\quad k = 0,\\dots,n-1',
      },
      {
        label: 'Hyperbolic Bridge',
        tex: '\\cos(ix) = \\cosh x,\\qquad \\sin(ix) = i\\sinh x',
      },
    ],
    bodyTex: String.raw`\section*{Polar Form, Roots & Hyperbolic Functions}

\begin{definition}[Modulus, Argument & Conjugate]
For $z = x + i y$ with $x, y \in \mathbb{R}$, the complex conjugate is $z^* = x - i y$, the modulus is $|z| = \sqrt{z^* z} = \sqrt{x^2 + y^2}$, and the polar representation is $z = r\,\mathrm{e}^{i\theta}$ where $r = |z|$ and $\theta = \arg z$.
\end{definition}

\begin{theorem}[Roots of Unity & Cyclic Symmetry]
The $n$ solutions of $z^n = 1$ lie equally spaced on the unit circle at angles $\theta_k = \dfrac{2\pi k}{n}$ for $k = 0, 1, \dots, n-1$:
\begin{equation}
\omega_k = \exp\!\left(\dfrac{2\pi i k}{n}\right), \qquad \sum_{k=0}^{n-1} \omega_k = 0 \quad (n \ge 2).
\end{equation}
\end{theorem}

\begin{example}[Hückel Ring Eigenvalues via Roots of Unity]
Using $z^n = 1$, find the $\pi$-orbital energies $E_k$ of a cyclic conjugated $n$-annulene in Hückel theory where $c_{m+n} = c_m$.
\begin{solution}
The Hückel secular recurrence reads $\alpha c_m + \beta (c_{m-1} + c_{m+1}) = E c_m$. Trying the Bloch ansatz $c_m = \mathrm{e}^{i m \theta}$ forces $\mathrm{e}^{i n \theta} = 1$, so $\theta_k = \dfrac{2\pi k}{n}$ ($k = 0, 1, \dots, n-1$). Substituting back yields
\begin{equation}
E_k = \alpha + \beta\!\left(\mathrm{e}^{-i\theta_k} + \mathrm{e}^{i\theta_k}\right) = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{n}\right),
\end{equation}
which geometrically projects the vertices of an inscribed regular $n$-gon onto the real energy axis (Frost's circle).
\end{solution}
\end{example}`,
  },
  {
    id: 'ch03',
    chapterNumber: 3,
    partId: 'part-2-linear-vector',
    partLabel: 'Linear Algebra & Vector Calculus',
    title: 'Linear Algebra, Matrices & Eigenvalues',
    boasSections: 'Boas 3rd ed., Ch. 3 · §§ 3.1–3.14',
    physicalContext: 'Secular determinants, normal modes, quantum diagonalization',
    summary:
      'Row reduction, determinants, matrix inverses, linear vector spaces, orthogonal/Hermitian matrices, and eigenvalue–eigenvector diagonalization.',
    visualKind: 'matrix',
    chemistryLinks: [
      { label: 'Hückel MO Theory', pageId: 'huckel-mo' },
      { label: 'Molecular Orbitals', pageId: 'molecular-orbitals' },
      { label: 'VSEPR Geometry', pageId: 'molecular-geometry' },
    ],
    keyFormulas: [
      {
        label: 'Characteristic Secular Equation',
        tex: '\\det(\\mathbf{A} - \\lambda\\mathbf{I}) = 0',
      },
      {
        label: 'Orthogonal Similarity',
        tex: '\\mathbf{C}^{\\mathsf{T}}\\mathbf{A}\\mathbf{C} = \\operatorname{diag}(\\lambda_1,\\dots,\\lambda_n)',
      },
      {
        label: 'Trace & Determinant Invariants',
        tex: '\\operatorname{Tr}(\\mathbf{A}) = \\sum_i \\lambda_i,\\qquad \\det(\\mathbf{A}) = \\prod_i \\lambda_i',
      },
      {
        label: 'Hermitian Inner Product',
        tex: '\\langle \\mathbf{u}, \\mathbf{v}\\rangle = \\sum_i u_i^* v_i',
      },
    ],
    bodyTex: String.raw`\section*{Matrices, Linear Independence & Spectral Theorem}

\begin{theorem}[Spectral Theorem for Hermitian / Symmetric Matrices]
If $\mathbf{H} = \mathbf{H}^{\dagger}$ (or real symmetric $\mathbf{A} = \mathbf{A}^{\mathsf{T}}$), then:
\begin{enumerate}
\item All eigenvalues $\lambda_i$ are strictly real.
\item Eigenvectors corresponding to distinct eigenvalues are mutually orthogonal: $\mathbf{v}_i^{\dagger}\mathbf{v}_j = 0$ for $\lambda_i \ne \lambda_j$.
\item $\mathbf{H}$ can be unitarily diagonalized as $\mathbf{U}^{\dagger}\mathbf{H}\mathbf{U} = \mathbf{\Lambda}$.
\end{enumerate}
\end{theorem}

\begin{example}[2-Level Orbital Mixing Secular Determinant]
Find the eigenvalues and normalized eigenvectors of a coupled two-orbital Hamiltonian
\begin{equation}
\mathbf{H} = \begin{pmatrix} \alpha & \beta \\ \beta & \alpha \end{pmatrix}, \qquad \beta < 0.
\end{equation}
\begin{solution}
Set $\det(\mathbf{H} - E\mathbf{I}) = (\alpha - E)^2 - \beta^2 = 0$, giving $E_{\pm} = \alpha \pm |\beta|$ (bonding $E_+ = \alpha + \beta$, antibonding $E_- = \alpha - \beta$). Substituting $E = \alpha + \beta$ into $(\mathbf{H} - E\mathbf{I})\mathbf{c} = \mathbf{0}$ gives $-c_1 + c_2 = 0$, so the normalized eigenstates are
\begin{equation}
\mathbf{c}_+ = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ 1 \end{pmatrix}, \qquad
\mathbf{c}_- = \dfrac{1}{\sqrt{2}}\begin{pmatrix} 1 \\ -1 \end{pmatrix}.
\end{equation}
Notice $\mathbf{c}_+^{\mathsf{T}}\mathbf{c}_- = 0$, confirming orthogonality.
\end{solution}
\end{example}`,
  },
  {
    id: 'ch04',
    chapterNumber: 4,
    partId: 'part-2-linear-vector',
    partLabel: 'Linear Algebra & Vector Calculus',
    title: 'Partial Differentiation & Lagrange Multipliers',
    boasSections: 'Boas 3rd ed., Ch. 4 · §§ 4.1–4.13',
    physicalContext: 'Thermodynamic state functions, Maxwell relations, Boltzmann weights',
    summary:
      'Total differentials, multivariable chain rule, exactness criteria, Legendre transforms, implicit differentiation via Jacobians, and constrained optimization.',
    visualKind: 'thermo-diff',
    chemistryLinks: [
      { label: 'Thermodynamics & Phases', pageId: 'thermodynamics-phase' },
      { label: 'Speciation & Equilibria', pageId: 'speciation-equilibria' },
    ],
    keyFormulas: [
      {
        label: 'Total Differential',
        tex: '\\mathrm{d}f = \\left(\\dfrac{\\partial f}{\\partial x}\\right)_y \\mathrm{d}x + \\left(\\dfrac{\\partial f}{\\partial y}\\right)_x \\mathrm{d}y',
      },
      {
        label: 'Euler Reciprocity (Exactness)',
        tex: '\\dfrac{\\partial^2 f}{\\partial x\\partial y} = \\dfrac{\\partial^2 f}{\\partial y\\partial x}',
      },
      {
        label: 'Cyclic Triple-Product Rule',
        tex: '\\left(\\dfrac{\\partial x}{\\partial y}\\right)_z \\left(\\dfrac{\\partial y}{\\partial z}\\right)_x \\left(\\dfrac{\\partial z}{\\partial x}\\right)_y = -1',
      },
      {
        label: 'Lagrange Multiplier Condition',
        tex: '\\nabla f + \\lambda \\nabla g = \\mathbf{0}',
      },
    ],
    bodyTex: String.raw`\section*{Exact Differentials, Maxwell Relations & Constrained Extrema}

\begin{theorem}[Maxwell Relations via Mixed Partials]
For the Helmholtz free energy $A(T, V) = U - TS$, the fundamental differential is $\mathrm{d}A = -S\,\mathrm{d}T - P\,\mathrm{d}V$. Equality of mixed second derivatives immediately yields
\begin{equation}
\left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V.
\end{equation}
\end{theorem}

\begin{example}[Deriving the Boltzmann Distribution via Lagrange Multipliers]
Maximize the configurational entropy $S(\{p_i\}) = -k_B \sum_i p_i \ln p_i$ subject to fixed total probability $\sum_i p_i = 1$ and fixed mean energy $\sum_i p_i E_i = \langle E \rangle$.
\begin{solution}
Form the Lagrangian functional $\mathcal{L} = -\sum_i p_i \ln p_i - \alpha\!\left(\sum_i p_i - 1\right) - \beta\!\left(\sum_i p_i E_i - \langle E \rangle\right)$. Setting $\dfrac{\partial \mathcal{L}}{\partial p_i} = 0$ gives
\begin{equation}
-\ln p_i - 1 - \alpha - \beta E_i = 0 \implies p_i = \dfrac{\mathrm{e}^{-\beta E_i}}{Z}, \qquad Z = \sum_j \mathrm{e}^{-\beta E_j}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch05',
    chapterNumber: 5,
    partId: 'part-2-linear-vector',
    partLabel: 'Linear Algebra & Vector Calculus',
    title: 'Multiple Integrals & Coordinate Jacobians',
    boasSections: 'Boas 3rd ed., Ch. 5 · §§ 5.1–5.6',
    physicalContext: 'Atomic orbital normalization, radial distribution functions, moments of inertia',
    summary:
      'Iterated integrals over regions, surface/volume elements, change of variables using the Jacobian determinant, and spherical/cylindrical integration.',
    visualKind: 'multiple-int',
    chemistryLinks: [
      { label: 'Atomic Orbitals', pageId: 'atomic-orbitals' },
      { label: 'Gas Laws & Maxwell Speeds', pageId: 'gas-laws' },
    ],
    keyFormulas: [
      {
        label: '2D Jacobian Determinant',
        tex: '\\mathrm{d}x\\,\\mathrm{d}y = \\left|\\dfrac{\\partial(x,y)}{\\partial(u,v)}\\right|\\mathrm{d}u\\,\\mathrm{d}v',
      },
      {
        label: 'Polar Area Element',
        tex: '\\mathrm{d}A = r\\,\\mathrm{d}r\\,\\mathrm{d}\\theta',
      },
      {
        label: 'Spherical Volume Element',
        tex: '\\mathrm{d}V = r^2 \\sin\\theta\\,\\mathrm{d}r\\,\\mathrm{d}\\theta\\,\\mathrm{d}\\phi',
      },
      {
        label: 'Gaussian Integral Identity',
        tex: '\\int_{-\\infty}^{\\infty} \\mathrm{e}^{-a x^2}\\,\\mathrm{d}x = \\sqrt{\\dfrac{\\pi}{a}}',
      },
    ],
    bodyTex: String.raw`\section*{Change of Variables & Spherical Volume Integrals}

\begin{theorem}[Jacobian Transformation]
Under a smooth bijection $(x, y, z) = \mathbf{T}(u, v, w)$, a volume integral transforms via the absolute Jacobian determinant:
\begin{equation}
\iiint_R f(x, y, z)\,\mathrm{d}x\,\mathrm{d}y\,\mathrm{d}z = \iiint_{R'} f(\mathbf{T}(u, v, w))\left|\det \dfrac{\partial(x, y, z)}{\partial(u, v, w)}\right|\mathrm{d}u\,\mathrm{d}v\,\mathrm{d}w.
\end{equation}
\end{theorem}

\begin{example}[Normalizing the Hydrogen 1s Orbital & Gaussian Integral]
Normalize $\psi_{1s}(r) = N\,\mathrm{e}^{-r/a_0}$ over all $\mathbb{R}^3$, and prove $\int_{-\infty}^\infty \mathrm{e}^{-x^2}\,\mathrm{d}x = \sqrt{\pi}$ via polar coordinates.
\begin{solution}
Using spherical coordinates ($\mathrm{d}V = r^2\sin\theta\,\mathrm{d}r\,\mathrm{d}\theta\,\mathrm{d}\phi$):
\begin{equation}
1 = N^2 \int_0^{2\pi}\mathrm{d}\phi \int_0^\pi \sin\theta\,\mathrm{d}\theta \int_0^\infty r^2 \mathrm{e}^{-2r/a_0}\,\mathrm{d}r = 4\pi N^2 \cdot \dfrac{2!}{(2/a_0)^3} = \pi a_0^3 N^2,
\end{equation}
so $N = \dfrac{1}{\sqrt{\pi a_0^3}}$. For the Gaussian integral $I = \int_{-\infty}^\infty \mathrm{e}^{-x^2}\,\mathrm{d}x$, squaring gives
\begin{equation}
I^2 = \iint_{\mathbb{R}^2} \mathrm{e}^{-(x^2+y^2)}\,\mathrm{d}x\,\mathrm{d}y = \int_0^{2\pi}\mathrm{d}\theta \int_0^\infty \mathrm{e}^{-r^2} r\,\mathrm{d}r = 2\pi \cdot \dfrac{1}{2} = \pi \implies I = \sqrt{\pi}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch06',
    chapterNumber: 6,
    partId: 'part-2-linear-vector',
    partLabel: 'Linear Algebra & Vector Calculus',
    title: 'Vector Analysis & Integral Theorems',
    boasSections: 'Boas 3rd ed., Ch. 6 · §§ 6.1–6.11',
    physicalContext: 'Potential energy surfaces, dipole/electrostatic fields, electron density topology',
    summary:
      'Directional derivatives, gradient, divergence, curl, scalar/vector potentials, line and surface integrals, Gauss Divergence Theorem, and Stokes’ Theorem.',
    visualKind: 'vector',
    chemistryLinks: [
      { label: 'Galvanic Cell', pageId: 'galvanic-cell' },
      { label: 'Molecular Orbitals', pageId: 'molecular-orbitals' },
    ],
    keyFormulas: [
      {
        label: 'Gradient & Directional Derivative',
        tex: '\\dfrac{\\mathrm{d}\\phi}{\\mathrm{d}s} = \\nabla\\phi \\cdot \\hat{\\mathbf{u}}',
      },
      {
        label: 'Conservative Field Criterion',
        tex: '\\mathbf{F} = -\\nabla V \\iff \\nabla \\times \\mathbf{F} = \\mathbf{0}',
      },
      {
        label: "Gauss's Divergence Theorem",
        tex: '\\iiint_V (\\nabla \\cdot \\mathbf{F})\\,\\mathrm{d}V = \\oiint_{\\partial V} \\mathbf{F} \\cdot \\mathrm{d}\\mathbf{S}',
      },
      {
        label: "Stokes's Theorem",
        tex: '\\iint_S (\\nabla \\times \\mathbf{F}) \\cdot \\mathrm{d}\\mathbf{S} = \\oint_{\\partial S} \\mathbf{F} \\cdot \\mathrm{d}\\mathbf{r}',
      },
    ],
    bodyTex: String.raw`\section*{Differential Operators & Integral Identities}

\begin{theorem}[Fundamental Vector Identities]
For any twice-differentiable scalar field $\phi$ and vector field $\mathbf{A}$, the curl of a gradient and divergence of a curl vanish identically:
\begin{equation}
\nabla \times (\nabla \phi) = \mathbf{0}, \qquad \nabla \cdot (\nabla \times \mathbf{A}) = 0.
\end{equation}
\end{theorem}

\begin{example}[Conservative Potential Energy Surfaces & Hellmann–Feynman Force]
Verify whether $\mathbf{F}(x,y,z) = (2xy + z^2)\hat{\mathbf{i}} + x^2\hat{\mathbf{j}} + 2xz\hat{\mathbf{k}}$ is conservative, and if so, compute its scalar potential $V(\mathbf{r})$ such that $\mathbf{F} = -\nabla V$ with $V(\mathbf{0}) = 0$.
\begin{solution}
Computing the curl gives
\begin{equation}
\nabla \times \mathbf{F} = (0 - 0)\hat{\mathbf{i}} + (2z - 2z)\hat{\mathbf{j}} + (2x - 2x)\hat{\mathbf{k}} = \mathbf{0}.
\end{equation}
Since $\mathbb{R}^3$ is simply connected, a potential exists. Integrating $-\dfrac{\partial V}{\partial x} = 2xy + z^2$, $-\dfrac{\partial V}{\partial y} = x^2$, and $-\dfrac{\partial V}{\partial z} = 2xz$ yields
\begin{equation}
V(x, y, z) = -(x^2 y + x z^2).
\end{equation}
Thus the line integral $\int_A^B \mathbf{F}\cdot\mathrm{d}\mathbf{r} = V(A) - V(B)$ depends solely on endpoints.
\end{solution}
\end{example}`,
  },
  {
    id: 'ch07',
    chapterNumber: 7,
    partId: 'part-3-fourier-ode',
    partLabel: 'Fourier, ODEs & Variations',
    title: 'Fourier Series & Integral Transforms',
    boasSections: 'Boas 3rd ed., Ch. 7 · §§ 7.1–7.12',
    physicalContext: 'NMR/IR interferograms, diffraction, particle-in-a-box completeness',
    summary:
      'Orthogonal trigonometric expansions, Dirichlet convergence & Gibbs phenomenon, complex Fourier series, Parseval energy identity, and Fourier transforms.',
    visualKind: 'fourier',
    chemistryLinks: [
      { label: 'Particle in a Box', pageId: 'particle-box' },
      { label: 'Rydberg Spectroscopy', pageId: 'rydberg-spectroscopy' },
    ],
    keyFormulas: [
      {
        label: 'Fourier Series on (-L, L)',
        tex: 'f(x) = \\dfrac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left[a_n\\cos\\dfrac{n\\pi x}{L} + b_n\\sin\\dfrac{n\\pi x}{L}\\right]',
      },
      {
        label: 'Euler–Fourier Coefficients',
        tex: 'a_n = \\dfrac{1}{L}\\int_{-L}^L f(x)\\cos\\dfrac{n\\pi x}{L}\\,\\mathrm{d}x',
      },
      {
        label: "Parseval's Theorem",
        tex: '\\dfrac{1}{L}\\int_{-L}^L |f(x)|^2\\,\\mathrm{d}x = \\dfrac{a_0^2}{2} + \\sum_{n=1}^{\\infty}(a_n^2 + b_n^2)',
      },
      {
        label: 'Fourier Transform Pair',
        tex: '\\hat{g}(\\omega) = \\dfrac{1}{\\sqrt{2\\pi}}\\int_{-\\infty}^{\\infty} g(t)\\mathrm{e}^{-i\\omega t}\\,\\mathrm{d}t',
      },
    ],
    bodyTex: String.raw`\section*{Orthogonal Expansions & Parseval's Identity}

\begin{theorem}[Dirichlet Convergence Conditions]
If a $2L$-periodic function $f(x)$ is piecewise smooth on $[-L, L]$, its Fourier series converges at every continuity point to $f(x)$ and at any jump discontinuity $x_0$ to the midpoint $\dfrac{1}{2}\!\left[f(x_0^-) + f(x_0^+)\right]$. Near a jump, partial sums exhibit an $\approx 8.95\%$ overshoot (the Gibbs phenomenon).
\end{theorem}

\begin{example}[Square Wave Expansion & Basel Identity $\zeta(2)$]
Expand the odd $2\pi$-periodic square wave $f(x) = +1$ for $0 < x < \pi$ and $-1$ for $-\pi < x < 0$, then deduce $\sum_{k=0}^\infty \dfrac{1}{(2k+1)^2} = \dfrac{\pi^2}{8}$.
\begin{solution}
Because $f(-x) = -f(x)$ is odd, all cosine terms vanish ($a_n = 0$). Computing $b_n$:
\begin{equation}
b_n = \dfrac{2}{\pi}\int_0^\pi (1)\sin(nx)\,\mathrm{d}x = \dfrac{2}{n\pi}\left[1 - (-1)^n\right] = \begin{cases} \dfrac{4}{n\pi}, & n \text{ odd}, \\[6pt] 0, & n \text{ even}. \end{cases}
\end{equation}
Thus $f(x) = \dfrac{4}{\pi}\sum_{k=0}^{\infty} \dfrac{\sin((2k+1)x)}{2k+1}$. Applying Parseval's theorem on $(-\pi, \pi)$:
\begin{equation}
\dfrac{1}{\pi}\int_{-\pi}^{\pi} 1\,\mathrm{d}x = 2 = \sum_{k=0}^{\infty}\left(\dfrac{4}{(2k+1)\pi}\right)^2 \implies \sum_{k=0}^{\infty}\dfrac{1}{(2k+1)^2} = \dfrac{\pi^2}{8}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch08',
    chapterNumber: 8,
    partId: 'part-3-fourier-ode',
    partLabel: 'Fourier, ODEs & Variations',
    title: 'Ordinary Differential Equations & Laplace Transforms',
    boasSections: 'Boas 3rd ed., Ch. 8 · §§ 8.1–8.12',
    physicalContext: 'Chemical kinetics, consecutive reactions, damped molecular vibrations',
    summary:
      'Separable and integrating-factor 1st-order equations, homogeneous and forced 2nd-order linear ODEs, resonance, Laplace transforms, and Green/impulse responses.',
    visualKind: 'ode',
    chemistryLinks: [
      { label: 'Kinetics & Temperature', pageId: 'kinetics-lab' },
      { label: 'Cyclic Voltammetry', pageId: 'cyclic-voltammetry' },
    ],
    keyFormulas: [
      {
        label: 'Integrating Factor (Linear 1st Order)',
        tex: '\\mu(x) = \\exp\\!\\left(\\int P(x)\\,\\mathrm{d}x\\right)',
      },
      {
        label: 'Damped Oscillator ODE',
        tex: '\\ddot{x} + 2\\gamma\\dot{x} + \\omega_0^2 x = 0',
      },
      {
        label: 'Laplace Derivative Property',
        tex: '\\mathcal{L}\\{y\'(t)\\} = s\\,Y(s) - y(0)',
      },
      {
        label: 'Consecutive Kinetics Intermediate',
        tex: '[\\mathrm{B}](t) = [\\mathrm{A}]_0\\dfrac{k_1}{k_2 - k_1}\\left(\\mathrm{e}^{-k_1 t} - \\mathrm{e}^{-k_2 t}\\right)',
      },
    ],
    bodyTex: String.raw`\section*{First- & Second-Order Linear Differential Equations}

\begin{theorem}[Characteristic Roots of $\ddot{x} + 2\gamma\dot{x} + \omega_0^2 x = 0$]
With ansatz $x(t) = \mathrm{e}^{rt}$, the auxiliary equation is $r^2 + 2\gamma r + \omega_0^2 = 0$, giving $r_{\pm} = -\gamma \pm \sqrt{\gamma^2 - \omega_0^2}$:
\begin{itemize}
\item \textbf{Underdamped ($\gamma < \omega_0$):} $x(t) = \mathrm{e}^{-\gamma t}\left(A\cos\omega_d t + B\sin\omega_d t\right)$, where $\omega_d = \sqrt{\omega_0^2 - \gamma^2}$.
\item \textbf{Critically damped ($\gamma = \omega_0$):} $x(t) = (A + B t)\mathrm{e}^{-\gamma t}$.
\item \textbf{Overdamped ($\gamma > \omega_0$):} $x(t) = C_1\mathrm{e}^{r_+ t} + C_2\mathrm{e}^{r_- t}$.
\end{itemize}
\end{theorem}

\begin{example}[Consecutive First-Order Reaction $\mathrm{A} \xrightarrow{k_1} \mathrm{B} \xrightarrow{k_2} \mathrm{C}$]
Solve $\dfrac{\mathrm{d}[\mathrm{B}]}{\mathrm{d}t} + k_2 [\mathrm{B}] = k_1 [\mathrm{A}]_0 \mathrm{e}^{-k_1 t}$ with $[\mathrm{B}](0) = 0$ and $k_1 \ne k_2$.
\begin{solution}
Multiply by the integrating factor $\mu(t) = \mathrm{e}^{k_2 t}$:
\begin{equation}
\dfrac{\mathrm{d}}{\mathrm{d}t}\!\left(\mathrm{e}^{k_2 t}[\mathrm{B}]\right) = k_1 [\mathrm{A}]_0 \mathrm{e}^{(k_2 - k_1)t}.
\end{equation}
Integrating from $0$ to $t$ with $[\mathrm{B}](0) = 0$ gives
\begin{equation}
[\mathrm{B}](t) = \dfrac{k_1 [\mathrm{A}]_0}{k_2 - k_1}\left(\mathrm{e}^{-k_1 t} - \mathrm{e}^{-k_2 t}\right), \qquad t_{\max} = \dfrac{\ln(k_2 / k_1)}{k_2 - k_1}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch09',
    chapterNumber: 9,
    partId: 'part-3-fourier-ode',
    partLabel: 'Fourier, ODEs & Variations',
    title: 'Calculus of Variations',
    boasSections: 'Boas 3rd ed., Ch. 9 · §§ 9.1–9.8',
    physicalContext: 'Rayleigh–Ritz variational principle, Hartree–Fock, Lagrangian mechanics',
    summary:
      'Stationary functionals, the Euler–Lagrange equation, Beltrami identity, isoperimetric constraints via Lagrange multipliers, and quantum variational bounds.',
    visualKind: 'variational',
    chemistryLinks: [
      { label: 'Atomic Orbitals', pageId: 'atomic-orbitals' },
      { label: 'Slater Shielding', pageId: 'slater-shielding' },
    ],
    keyFormulas: [
      {
        label: 'Euler–Lagrange Equation',
        tex: '\\dfrac{\\mathrm{d}}{\\mathrm{d}x}\\!\\left(\\dfrac{\\partial F}{\\partial y\'}\\right) - \\dfrac{\\partial F}{\\partial y} = 0',
      },
      {
        label: 'Beltrami Identity (F independent of x)',
        tex: 'F - y\'\\dfrac{\\partial F}{\\partial y\'} = C',
      },
      {
        label: 'Variational Energy Bound',
        tex: 'E[\\psi] = \\dfrac{\\langle\\psi|\\hat{H}|\\psi\\rangle}{\\langle\\psi|\\psi\\rangle} \\ge E_0',
      },
      {
        label: 'Constrained Functional',
        tex: '\\delta \\int (F + \\lambda G)\\,\\mathrm{d}x = 0',
      },
    ],
    bodyTex: String.raw`\section*{Stationary Functionals & Variational Quantum Principle}

\begin{theorem}[Euler–Lagrange Equation]
A curve $y(x)$ with fixed endpoints $y(x_1) = y_1$, $y(x_2) = y_2$ renders the functional $I[y] = \int_{x_1}^{x_2} F(x, y, y')\,\mathrm{d}x$ stationary if and only if
\begin{equation}
\dfrac{\mathrm{d}}{\mathrm{d}x}\!\left(\dfrac{\partial F}{\partial y'}\right) - \dfrac{\partial F}{\partial y} = 0.
\end{equation}
\end{theorem}

\begin{example}[Rayleigh–Ritz Upper Bound for the Ground-State Oscillator]
Minimize the trial energy $E(\alpha) = \dfrac{\langle\psi_\alpha|\hat{H}|\psi_\alpha\rangle}{\langle\psi_\alpha|\psi_\alpha\rangle}$ for $\hat{H} = -\dfrac{\hbar^2}{2m}\dfrac{\mathrm{d}^2}{\mathrm{d}x^2} + \dfrac{1}{2}m\omega^2 x^2$ using the trial Gaussian $\psi_\alpha(x) = \mathrm{e}^{-\alpha x^2}$.
\begin{solution}
Evaluating kinetic and potential expectation values using Gaussian integrals gives
\begin{equation}
\langle T \rangle = \dfrac{\hbar^2 \alpha}{2m}, \qquad \langle V \rangle = \dfrac{m\omega^2}{8\alpha} \implies E(\alpha) = \dfrac{\hbar^2 \alpha}{2m} + \dfrac{m\omega^2}{8\alpha}.
\end{equation}
Setting $\dfrac{\mathrm{d}E}{\mathrm{d}\alpha} = 0$ yields $\alpha_{\mathrm{opt}} = \dfrac{m\omega}{2\hbar}$ and exact ground-state energy $E(\alpha_{\mathrm{opt}}) = \dfrac{1}{2}\hbar\omega$.
\end{solution}
\end{example}`,
  },
  {
    id: 'ch10',
    chapterNumber: 10,
    partId: 'part-4-special-pde',
    partLabel: 'Tensors, Special Functions & PDEs',
    title: 'Tensor Analysis & Index Notation',
    boasSections: 'Boas 3rd ed., Ch. 10 · §§ 10.1–10.10',
    physicalContext: 'Moments of inertia, polarizability tensors, anisotropic NMR shielding',
    summary:
      'Einstein summation convention, Cartesian orthogonal transformations, Kronecker delta and Levi-Civita symbol, inertia/stress tensors, and curvilinear scale factors.',
    visualKind: 'tensor',
    chemistryLinks: [
      { label: 'VSEPR Geometry', pageId: 'molecular-geometry' },
      { label: 'Crystal Field Theory', pageId: 'crystal-field' },
    ],
    keyFormulas: [
      {
        label: 'Rank-2 Tensor Transformation',
        tex: "T'_{ij} = R_{ik} R_{jl} T_{kl}",
      },
      {
        label: 'Epsilon–Delta Contraction',
        tex: '\\varepsilon_{ijk}\\varepsilon_{imn} = \\delta_{jm}\\delta_{kn} - \\delta_{jn}\\delta_{km}',
      },
      {
        label: 'Moment of Inertia Tensor',
        tex: 'I_{ij} = \\sum_\\alpha m_\\alpha\\left(r_\\alpha^2\\delta_{ij} - x_{\\alpha,i}x_{\\alpha,j}\\right)',
      },
      {
        label: 'Gradient in Orthogonal Curvilinear Coords',
        tex: '\\nabla\\phi = \\sum_i \\dfrac{1}{h_i}\\dfrac{\\partial\\phi}{\\partial q_i}\\hat{\\mathbf{e}}_i',
      },
    ],
    bodyTex: String.raw`\section*{Cartesian Tensors & Rotational Principal Axes}

\begin{definition}[Cartesian Tensor of Rank 2]
A $3\times 3$ array $T_{ij}$ is a Cartesian rank-2 tensor if under any orthogonal rotation $x'_i = R_{ij} x_j$ ($\mathbf{R}^{\mathsf{T}}\mathbf{R} = \mathbf{I}$) it transforms linearly in both indices: $T'_{ij} = R_{ik} R_{jl} T_{kl}$.
\end{definition}

\begin{example}[BAC–CAB Vector Triple Product via $\varepsilon_{ijk}$]
Prove $\mathbf{A}\times(\mathbf{B}\times\mathbf{C}) = \mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})$ using Levi-Civita index contraction.
\begin{solution}
Write the $i$-th component using Einstein summation:
\begin{align*}
[\mathbf{A}\times(\mathbf{B}\times\mathbf{C})]_i &= \varepsilon_{ijk} A_j (\mathbf{B}\times\mathbf{C})_k = \varepsilon_{kij} \varepsilon_{klm} A_j B_l C_m \\
&= (\delta_{il}\delta_{jm} - \delta_{im}\delta_{jl}) A_j B_l C_m \\
&= B_i (A_j C_j) - C_i (A_j B_j) = [\mathbf{B}(\mathbf{A}\cdot\mathbf{C}) - \mathbf{C}(\mathbf{A}\cdot\mathbf{B})]_i.
\end{align*}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch11',
    chapterNumber: 11,
    partId: 'part-4-special-pde',
    partLabel: 'Tensors, Special Functions & PDEs',
    title: 'Special Functions: Gamma, Beta & Error Functions',
    boasSections: 'Boas 3rd ed., Ch. 11 · §§ 11.1–11.12',
    physicalContext: 'Stirling approximation in entropy, Slater-type integrals, diffusion',
    summary:
      "Euler Gamma and Beta functions, half-integer values, reflection identity, Stirling's asymptotic formula for large $N!$, and the Gaussian error function $\\operatorname{erf}(x)$.",
    visualKind: 'gamma',
    chemistryLinks: [
      { label: 'Gas Laws & Speeds', pageId: 'gas-laws' },
      { label: 'Slater Shielding', pageId: 'slater-shielding' },
    ],
    keyFormulas: [
      {
        label: 'Euler Gamma Definition (p > 0)',
        tex: '\\Gamma(p) = \\int_0^\\infty x^{p-1}\\mathrm{e}^{-x}\\,\\mathrm{d}x,\\qquad \\Gamma(n+1) = n!',
      },
      {
        label: 'Beta–Gamma Identity',
        tex: 'B(p,q) = \\int_0^1 x^{p-1}(1-x)^{q-1}\\,\\mathrm{d}x = \\dfrac{\\Gamma(p)\\Gamma(q)}{\\Gamma(p+q)}',
      },
      {
        label: "Stirling's Formula",
        tex: 'n! \\sim \\sqrt{2\\pi n}\\left(\\dfrac{n}{\\mathrm{e}}\\right)^n',
      },
      {
        label: 'Error Function',
        tex: '\\operatorname{erf}(x) = \\dfrac{2}{\\sqrt{\\pi}}\\int_0^x \\mathrm{e}^{-t^2}\\,\\mathrm{d}t',
      },
    ],
    bodyTex: String.raw`\section*{Gamma, Beta & Asymptotic Approximations}

\begin{theorem}[Recursion & Half-Integer Gamma Values]
Integration by parts yields $\Gamma(p+1) = p\,\Gamma(p)$. Combined with $\Gamma(1) = 1$ and $\Gamma\!\left(\dfrac{1}{2}\right) = \sqrt{\pi}$, one obtains
\begin{equation}
\Gamma\!\left(n + \dfrac{1}{2}\right) = \dfrac{(2n)!}{4^n n!}\sqrt{\pi}, \qquad \Gamma(p)\Gamma(1-p) = \dfrac{\pi}{\sin(\pi p)}.
\end{equation}
\end{theorem}

\begin{example}[Evaluating Slater Expectation Values $\langle r^k \rangle$ and $\langle v^2 \rangle$]
Compute the integral $I_k(\zeta) = \int_0^\infty r^k \mathrm{e}^{-\zeta r}\,\mathrm{d}r$ for $k > -1$ and verify the root-mean-square speed in Maxwell–Boltzmann gas kinetics.
\begin{solution}
Substitute $u = \zeta r$ ($\mathrm{d}r = \mathrm{d}u / \zeta$):
\begin{equation}
I_k(\zeta) = \dfrac{1}{\zeta^{k+1}} \int_0^\infty u^k \mathrm{e}^{-u}\,\mathrm{d}u = \dfrac{\Gamma(k+1)}{\zeta^{k+1}}.
\end{equation}
In kinetic theory, with $a = \dfrac{m}{2 k_B T}$ and normalized distribution $f(v) = 4\pi \left(\dfrac{a}{\pi}\right)^{3/2} v^2 \mathrm{e}^{-a v^2}$, setting $u = a v^2$ gives
\begin{equation}
\langle v^2 \rangle = \dfrac{2}{\sqrt{\pi}\,a}\,\Gamma\!\left(\dfrac{5}{2}\right) = \dfrac{2}{\sqrt{\pi}\,a}\cdot\dfrac{3\sqrt{\pi}}{4} = \dfrac{3}{2a} = \dfrac{3 k_B T}{m}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch12',
    chapterNumber: 12,
    partId: 'part-4-special-pde',
    partLabel: 'Tensors, Special Functions & PDEs',
    title: 'Legendre, Bessel, Hermite & Laguerre Functions',
    boasSections: 'Boas 3rd ed., Ch. 12 · §§ 12.1–12.23',
    physicalContext: 'Spherical harmonics, quantum harmonic oscillator, hydrogen radial states',
    summary:
      'Frobenius series solutions, Sturm–Liouville orthogonality, Rodrigues formulas, Legendre $P_\\ell(x)$, Hermite $H_n(x)$, associated Laguerre $L_n^k(x)$, and Bessel $J_p(x)$.',
    visualKind: 'special-fn',
    chemistryLinks: [
      { label: 'Atomic Orbitals', pageId: 'atomic-orbitals' },
      { label: 'Morse Oscillator', pageId: 'morse-oscillator' },
    ],
    keyFormulas: [
      {
        label: 'Legendre Rodrigues Formula',
        tex: 'P_\\ell(x) = \\dfrac{1}{2^\\ell \\ell!}\\dfrac{\\mathrm{d}^\\ell}{\\mathrm{d}x^\\ell}(x^2 - 1)^\\ell',
      },
      {
        label: 'Hermite Rodrigues Formula',
        tex: 'H_n(x) = (-1)^n \\mathrm{e}^{x^2}\\dfrac{\\mathrm{d}^n}{\\mathrm{d}x^n}\\mathrm{e}^{-x^2}',
      },
      {
        label: 'Legendre Orthogonality',
        tex: '\\int_{-1}^{1} P_\\ell(x)P_{\\ell\'}(x)\\,\\mathrm{d}x = \\dfrac{2}{2\\ell+1}\\delta_{\\ell\\ell\'}',
      },
      {
        label: "Bessel's Differential Equation",
        tex: 'x^2 y\'\' + x y\' + (x^2 - p^2)y = 0',
      },
    ],
    bodyTex: String.raw`\section*{Series Solutions & Orthogonal Polynomial Families}

\begin{theorem}[Sturm–Liouville Self-Adjoint Orthogonality]
A second-order equation $\dfrac{\mathrm{d}}{\mathrm{d}x}\!\left[p(x)y'\right] + \left[q(x) + \lambda w(x)\right]y = 0$ with regular boundary conditions generates eigenfunctions $y_n(x)$ that are automatically orthogonal with respect to weight $w(x)$:
\begin{equation}
\int_a^b y_m(x) y_n(x) w(x)\,\mathrm{d}x = 0 \qquad (\lambda_m \ne \lambda_n).
\end{equation}
\end{theorem}

\begin{example}[Quantum Harmonic Oscillator Eigenfunctions via Hermite Polynomials]
Construct $\psi_0, \psi_1, \psi_2$ from $H_n(\xi) = (-1)^n \mathrm{e}^{\xi^2}\dfrac{\mathrm{d}^n}{\mathrm{d}\xi^n}\mathrm{e}^{-\xi^2}$ and verify orthogonality of $\psi_0$ and $\psi_2$.
\begin{solution}
Computing the first three Hermite polynomials gives $H_0(\xi) = 1$, $H_1(\xi) = 2\xi$, and $H_2(\xi) = 4\xi^2 - 2$. Including the Gaussian weight $\mathrm{e}^{-\xi^2/2}$:
\begin{equation}
\int_{-\infty}^\infty H_0(\xi) H_2(\xi) \mathrm{e}^{-\xi^2}\,\mathrm{d}\xi = \int_{-\infty}^\infty (4\xi^2 - 2)\mathrm{e}^{-\xi^2}\,\mathrm{d}\xi = 4\left(\dfrac{\sqrt{\pi}}{2}\right) - 2\sqrt{\pi} = 0.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch13',
    chapterNumber: 13,
    partId: 'part-4-special-pde',
    partLabel: 'Tensors, Special Functions & PDEs',
    title: 'Partial Differential Equations',
    boasSections: 'Boas 3rd ed., Ch. 13 · §§ 13.1–13.10',
    physicalContext: 'Schrödinger equation, Fickian diffusion, Laplace electrostatics',
    summary:
      "Separation of variables for Laplace's equation, the heat/diffusion equation, and the wave/Helmholtz equation across Cartesian, cylindrical, and spherical domains.",
    visualKind: 'pde',
    chemistryLinks: [
      { label: 'Particle in a Box', pageId: 'particle-box' },
      { label: 'Atomic Orbitals', pageId: 'atomic-orbitals' },
      { label: 'Cyclic Voltammetry', pageId: 'cyclic-voltammetry' },
    ],
    keyFormulas: [
      {
        label: "Laplace's Equation",
        tex: '\\nabla^2 u = 0',
      },
      {
        label: 'Heat / Fick Diffusion Equation',
        tex: '\\dfrac{\\partial C}{\\partial t} = D\\,\\nabla^2 C',
      },
      {
        label: 'Helmholtz Eigenvalue Equation',
        tex: '\\nabla^2 \\psi + k^2 \\psi = 0',
      },
      {
        label: '2D Square Eigenmodes',
        tex: '\\psi_{n_x,n_y}(x,y) = \\dfrac{2}{L}\\sin\\!\\left(\\dfrac{n_x\\pi x}{L}\\right)\\sin\\!\\left(\\dfrac{n_y\\pi y}{L}\\right)',
      },
    ],
    bodyTex: String.raw`\section*{Separation of Variables & Boundary-Value Problems}

\begin{theorem}[Superposition Principle for Linear Homogeneous PDEs]
If $u_1, u_2, \dots$ each satisfy a linear homogeneous PDE $\mathcal{L}[u] = 0$ together with homogeneous boundary conditions on $\partial\Omega$, then any convergent linear combination $\sum_n c_n u_n$ satisfies the PDE and boundary conditions, while the coefficients $c_n$ match the initial or non-homogeneous boundary data.
\end{theorem}

\begin{example}[1D Diffusion Decay from an Arbitrary Concentration Profile]
Solve Fick's second law $\dfrac{\partial C}{\partial t} = D\dfrac{\partial^2 C}{\partial x^2}$ on $0 < x < L$ with absorbing boundaries $C(0,t) = C(L,t) = 0$ and initial profile $C(x,0) = C_0 \sin\!\left(\dfrac{\pi x}{L}\right)$.
\begin{solution}
Separating $C(x,t) = X(x)T(t)$ gives $\dfrac{T'}{D T} = \dfrac{X''}{X} = -k^2$. Boundary conditions $X(0) = X(L) = 0$ quantize $k_n = \dfrac{n\pi}{L}$ ($n = 1, 2, \dots$), giving $T_n(t) = \mathrm{e}^{-D k_n^2 t}$. Matching $C(x,0)$ selects only $n = 1$:
\begin{equation}
C(x, t) = C_0 \sin\!\left(\dfrac{\pi x}{L}\right)\exp\!\left(-\dfrac{\pi^2 D t}{L^2}\right).
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch14',
    chapterNumber: 14,
    partId: 'part-4-special-pde',
    partLabel: 'Tensors, Special Functions & PDEs',
    title: 'Complex Variables & Residue Calculus',
    boasSections: 'Boas 3rd ed., Ch. 14 · §§ 14.1–14.11',
    physicalContext: 'Kramers–Kronig spectroscopy, Green functions, definite integrals',
    summary:
      'Analytic functions, Cauchy–Riemann equations, harmonic conjugates, Cauchy integral formula, Laurent expansions, classification of singularities, and the Residue Theorem.',
    visualKind: 'residue',
    chemistryLinks: [
      { label: 'Spectrophotometry', pageId: 'spectrophotometry' },
      { label: 'Morse Oscillator', pageId: 'morse-oscillator' },
    ],
    keyFormulas: [
      {
        label: 'Cauchy–Riemann Equations',
        tex: '\\dfrac{\\partial u}{\\partial x} = \\dfrac{\\partial v}{\\partial y},\\qquad \\dfrac{\\partial u}{\\partial y} = -\\dfrac{\\partial v}{\\partial x}',
      },
      {
        label: 'Cauchy Residue Theorem',
        tex: '\\oint_C f(z)\\,\\mathrm{d}z = 2\\pi i \\sum_{z_k \\in \\operatorname{int}(C)} \\operatorname{Res}(f; z_k)',
      },
      {
        label: 'Simple Pole Residue',
        tex: '\\operatorname{Res}(f; z_0) = \\lim_{z\\to z_0} (z - z_0)f(z)',
      },
      {
        label: 'Cauchy Integral Formula',
        tex: 'f(z_0) = \\dfrac{1}{2\\pi i}\\oint_C \\dfrac{f(z)}{z - z_0}\\,\\mathrm{d}z',
      },
    ],
    bodyTex: String.raw`\section*{Analyticity, Laurent Series & Contour Integration}

\begin{theorem}[Cauchy's Residue Theorem]
Let $f(z)$ be analytic inside and on a positively oriented simple closed contour $C$, except at finitely many isolated singularities $z_1, \dots, z_m$ inside $C$. Then
\begin{equation}
\oint_C f(z)\,\mathrm{d}z = 2\pi i \sum_{k=1}^{m} \operatorname{Res}(f; z_k).
\end{equation}
\end{theorem}

\begin{example}[Lorentzian Spectral Integral via Upper-Half Semicircle]
Evaluate the real improper integral $I = \int_{-\infty}^{\infty} \dfrac{\mathrm{d}x}{x^2 + a^2}$ for $a > 0$ using contour integration.
\begin{solution}
Consider $f(z) = \dfrac{1}{z^2 + a^2} = \dfrac{1}{(z - ia)(z + ia)}$ around a closed contour $C_R$ consisting of $[-R, R]$ on the real axis and the upper semicircular arc $\Gamma_R$ ($R > a$). Only the simple pole $z_1 = ia$ lies inside $C_R$, with residue
\begin{equation}
\operatorname{Res}(f; ia) = \lim_{z \to ia} \dfrac{1}{z + ia} = \dfrac{1}{2ia}.
\end{equation}
Because $|f(z)| \le \dfrac{1}{R^2 - a^2}$ on $\Gamma_R$ of length $\pi R$, the arc integral vanishes as $R \to \infty$, leaving
\begin{equation}
\int_{-\infty}^{\infty} \dfrac{\mathrm{d}x}{x^2 + a^2} = 2\pi i \cdot \dfrac{1}{2ia} = \dfrac{\pi}{a}.
\end{equation}
\end{solution}
\end{example}`,
  },
  {
    id: 'ch15',
    chapterNumber: 15,
    partId: 'part-5-probability',
    partLabel: 'Probability & Statistics',
    title: 'Probability, Distributions & Error Analysis',
    boasSections: 'Boas 3rd ed., Ch. 15 · §§ 15.1–15.10',
    physicalContext: 'Microstate counting, single-molecule counts, analytical uncertainty',
    summary:
      'Sample spaces, conditional probability & Bayes theorem, random variables, Binomial, Poisson, and Gaussian distributions, central limit theorem, and error propagation.',
    visualKind: 'probability',
    chemistryLinks: [
      { label: 'Gas Laws & Speeds', pageId: 'gas-laws' },
      { label: 'Calorimetry', pageId: 'calorimetry' },
      { label: 'Titration', pageId: 'titration' },
    ],
    keyFormulas: [
      {
        label: 'Binomial Distribution',
        tex: 'P(k; n, p) = \\binom{n}{k} p^k (1-p)^{n-k}',
      },
      {
        label: 'Poisson Distribution ($\\lambda = np$)',
        tex: 'P(k; \\lambda) = \\dfrac{\\lambda^k \\mathrm{e}^{-\\lambda}}{k!}',
      },
      {
        label: 'Gaussian Distribution',
        tex: 'f(x) = \\dfrac{1}{\\sigma\\sqrt{2\\pi}}\\exp\\!\\left(-\\dfrac{(x-\\mu)^2}{2\\sigma^2}\\right)',
      },
      {
        label: 'Propagation of Uncorrelated Errors',
        tex: '\\sigma_f = \\sqrt{\\sum_i \\left(\\dfrac{\\partial f}{\\partial x_i}\\,\\sigma_{x_i}\\right)^2}',
      },
    ],
    bodyTex: String.raw`\section*{Discrete & Continuous Distributions and Error Propagation}

\begin{theorem}[Poisson Limit of the Binomial Distribution]
If $n \to \infty$ and $p \to 0$ with mean $\lambda = n p$ held fixed, the Binomial probability converges to the Poisson distribution:
\begin{equation}
\lim_{n\to\infty} \binom{n}{k} \left(\dfrac{\lambda}{n}\right)^k \left(1 - \dfrac{\lambda}{n}\right)^{n-k} = \dfrac{\lambda^k \mathrm{e}^{-\lambda}}{k!},
\end{equation}
whose mean and variance both equal $\lambda$.
\end{theorem}

\begin{example}[Propagation of Uncertainty in Spectrophotometric Absorbance]
Using Beer–Lambert's law $c = \dfrac{A}{\varepsilon b}$, determine the relative standard error $\dfrac{\sigma_c}{c}$ from independent absorbance ($\sigma_A$) and pathlength ($\sigma_b$) uncertainties.
\begin{solution}
Taking partial derivatives of $c(A, b) = \dfrac{A}{\varepsilon b}$ gives $\dfrac{\partial c}{\partial A} = \dfrac{1}{\varepsilon b} = \dfrac{c}{A}$ and $\dfrac{\partial c}{\partial b} = -\dfrac{A}{\varepsilon b^2} = -\dfrac{c}{b}$. Summing variances in quadrature yields
\begin{equation}
\sigma_c^2 = \left(\dfrac{c}{A}\sigma_A\right)^2 + \left(\dfrac{c}{b}\sigma_b\right)^2 \implies \dfrac{\sigma_c}{c} = \sqrt{\left(\dfrac{\sigma_A}{A}\right)^2 + \left(\dfrac{\sigma_b}{b}\right)^2}.
\end{equation}
\end{solution}
\end{example}`,
  },
];
