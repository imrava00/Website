import type { PageId } from '../App';

export type LectureSectionStatus = 'published' | 'planned';

export type SectionVisualId =
  | 'partial-sums-convergence'
  | 'convergence-tests-comparison'
  | 'alternating-series-bounds'
  | 'taylor-series-approximation'
  | 'argand-conjugate-geometry'
  | 'euler-roots-unity'
  | 'complex-log-hyperbolic'
  | 'matrix-algebra-transforms'
  | 'linear-systems-rref'
  | 'determinants-inner-products'
  | 'eigenvalues-diagonalization'
  | 'calculus-tangent-extrema'
  | 'calculus-riemann-ftc'
  | 'calculus-improper-gaussian'
  | 'calculus-polar-cylindrical'
  | 'partial-total-exactness'
  | 'chain-rule-cyclic-implicit'
  | 'jacobian-area-thermo'
  | 'hessian-lagrange-optimization'
  | 'double-integral-fubini'
  | 'triple-centroid-inertia'
  | 'curvilinear-multiple-integrals'
  | 'parametric-surface-area'
  | 'vector-triple-frenet'
  | 'grad-div-curl-fields'
  | 'line-integrals-potentials'
  | 'greens-gauss-stokes'
  | 'curvilinear-del-operators'
  | 'fourier-partial-sums'
  | 'fourier-symmetry-gibbs'
  | 'fourier-complex-parseval'
  | 'fourier-transform-pairs'
  | 'fourier-convolution-uncertainty'
  | 'ode-slope-integrating'
  | 'ode-damping-phase'
  | 'ode-driven-resonance'
  | 'ode-laplace-poles'
  | 'ode-systems-phase-plane'
  | 'ode-runge-kutta'
  | 'var-euler-lagrange'
  | 'var-isoperimetric'
  | 'var-hamilton-lagrange'
  | 'var-rayleigh-ritz'
  | 'tensor-index-notation'
  | 'tensor-cartesian-transform'
  | 'tensor-general-metric'
  | 'tensor-covariant-derivative'
  | 'spec-gamma-factorial'
  | 'spec-beta-elliptic'
  | 'spec-erf-incomplete'
  | 'spec-stirling-laplace'
  | 'series-frobenius-hermite'
  | 'series-frobenius-indicial'
  | 'series-legendre-harmonics'
  | 'series-laguerre-bessel'
  | 'series-sturm-liouville'
  | 'pde-characteristics-wave'
  | 'pde-diffusion-cartesian'
  | 'pde-cylindrical-spherical'
  | 'pde-greens-transforms'
  | 'complex-analytic-conformal'
  | 'complex-cauchy-contours'
  | 'complex-laurent-residues'
  | 'complex-contour-applications'
  | 'prob-combinatorics-bayes'
  | 'prob-distributions-moments'
  | 'prob-clt-boltzmann'
  | 'prob-regression-errors';

export interface WorkedExampleItem {
  id: string;
  number: string;
  title: string;
  promptTex: string;
  stepsNote?: string;
  solutionTex: string;
}

export interface PracticeProblemItem {
  id: string;
  number: string;
  title: string;
  difficulty: 'Foundational' | 'Standard' | 'Derivation';
  promptTex: string;
  hintTex?: string;
  solutionTex: string;
}

export interface FormulaReferenceItem {
  name: string;
  formulaTex: string;
  conditionNote: string;
}

export interface LectureSubsectionBlock {
  id: string;
  heading: string;
  bodyTex: string;
}

export interface MathSectionEntry {
  id: string;
  chapterNumber: number;
  sectionCode: string; // e.g. "1.1"
  title: string;
  status: LectureSectionStatus;
  estimatedMinutes: number;
  prerequisites: string[]; // section IDs
  chemistryConnections?: Array<{ pageId: PageId; label: string; context: string }>;
  learningObjectives: string[];
  /** Present when status === 'published' */
  overviewTex?: string;
  lectureBlocks?: LectureSubsectionBlock[];
  visualId?: SectionVisualId;
  workedExamples?: WorkedExampleItem[];
  practiceProblems?: PracticeProblemItem[];
  formulaSheet?: FormulaReferenceItem[];
  commonMistakes?: string[];
}

export interface MathChapterGroup {
  number: number;
  title: string;
  subtitle: string;
  sections: MathSectionEntry[];
}


export interface MathSectionSummary {
  id: string;
  chapterNumber: number;
  sectionCode: string;
  title: string;
  status: LectureSectionStatus;
  estimatedMinutes: number;
  prerequisites: string[];
  chemistryConnections?: Array<{ pageId: PageId; label: string; context: string }>;
  visualId?: SectionVisualId;
  searchTerms: string[];
}

export interface MathChapterSummary {
  number: number;
  title: string;
  subtitle: string;
  sections: MathSectionSummary[];
}

export const MATH_CHAPTER_INDEX: MathChapterSummary[] = [
  {
    "number": 1,
    "title": "Infinite Series, Power Series",
    "subtitle": "Sequences, partial sums, convergence tests, Taylor expansions, and perturbation approximations.",
    "sections": [
      {
        "id": "1-1",
        "chapterNumber": 1,
        "sectionCode": "1.1",
        "title": "Infinite Sequences, Partial Sums, and Geometric Series",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Successive radioactive decay generations and geometric half-life progressions."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Oscillator",
            "context": "Anharmonic vibrational ladder sums and partition-function expansions."
          }
        ],
        "visualId": "partial-sums-convergence",
        "searchTerms": [
          "Distinguish carefully between the limit of individual terms a_n and the limit of partial sums S_N.",
          "Derive the exact closed form for a finite geometric partial sum S_N without memorizing by inspection.",
          "Apply the divergence test correctly and recognize why a_n → 0 is necessary but never sufficient for convergence.",
          "1. Partial Sums and the Definition of Convergence",
          "2. Derivation of the Geometric Series",
          "3. The Preliminary (Divergence) Test",
          "Partial Sum Definition",
          "Finite Geometric Sum",
          "Infinite Geometric Sum",
          "Divergence Test",
          "Shifted Indexing & Rewriting into Standard Geometric Form",
          "Telescoping Partial Sums (When Terms Cancel Algebraically)",
          "Physical Application: Quantum Partition Function of a Harmonic Ladder"
        ]
      },
      {
        "id": "1-2",
        "chapterNumber": 1,
        "sectionCode": "1.2",
        "title": "Convergence Tests: Comparison, Integral, and Ratio Tests",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "1-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "slater-shielding",
            "label": "Slater Screening & Radial Tail",
            "context": "Comparing factorial vs. exponential decay in radial orbital normalization."
          }
        ],
        "visualId": "convergence-tests-comparison",
        "searchTerms": [
          "Use the Integral Test to establish the p-series benchmark threshold p > 1.",
          "Apply Direct and Limit Comparison Tests cleanly by matching asymptotic power-law behavior.",
          "Compute the D'Alembert Ratio Test limit ρ and interpret ρ < 1, ρ > 1, and ρ = 1.",
          "1. The Integral Test and the p-Series Benchmark",
          "2. Direct Comparison vs. Limit Comparison",
          "3. The Ratio Test (Workhorse for Factorials & Powers)",
          "p-Series Criterion",
          "Limit Comparison Test",
          "Ratio Test",
          "Limit Comparison with Dominant Asymptotics",
          "Ratio Test on Factorials and Exponential Powers"
        ]
      },
      {
        "id": "1-3",
        "chapterNumber": 1,
        "sectionCode": "1.3",
        "title": "Alternating Series, Absolute Convergence, and Conditional Sums",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "1-1",
          "1-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "crystal-field",
            "label": "Crystal Field & Lattice Splitting",
            "context": "Alternating electrostatic shell sums and Madelung potential convergence in ionic crystals."
          },
          {
            "pageId": "particle-box",
            "label": "Quantum Particle in a Box",
            "context": "Alternating Fourier series expansions of localized wavefunctions across nodal symmetries."
          }
        ],
        "visualId": "alternating-series-bounds",
        "searchTerms": [
          "Apply the Leibniz Alternating Series Test cleanly by checking both monotonic decrease (b_n+1 ≤ b_n) and lim_n→∞ b_n = 0.",
          "Bound truncation errors using the Leibniz remainder inequality |S - S_N| ≤ |a_N+1| to determine how many terms guarantee a target precision.",
          "Distinguish absolute convergence (sum |a_n| converges) from conditional convergence (sum a_n converges while sum |a_n| diverges) and apply the Generalized Ratio Test.",
          "Explain why conditionally convergent series change values under term rearrangement (Riemann Rearrangement Theorem).",
          "1. Alternating Series and the Leibniz Test",
          "2. Absolute vs. Conditional Convergence",
          "3. Conditional Fragility and Riemann Rearrangement",
          "Leibniz Alternating Series Test",
          "Leibniz Remainder Bound",
          "Absolute Convergence",
          "Generalized Ratio Test",
          "Classifying Absolute vs. Conditional Convergence",
          "Leibniz Error Bound and Minimum Term Count",
          "Explicit Riemann Rearrangement of the Alternating Harmonic Series"
        ]
      },
      {
        "id": "1-4",
        "chapterNumber": 1,
        "sectionCode": "1.4",
        "title": "Power Series, Taylor Expansions, and Physical Approximations",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "1-1",
          "1-2",
          "1-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Morse Oscillator",
            "context": "Taylor expansion of anharmonic bond potentials around equilibrium bond length r_e."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Virial compressibility expansions and small-perturbation thermodynamic laws."
          }
        ],
        "visualId": "taylor-series-approximation",
        "searchTerms": [
          "Determine the radius of convergence R and full interval of convergence (including endpoint testing) for any power series centered at x_0.",
          "Derive Maclaurin and Taylor expansions from f^(n)(x_0) and use the benchmark series for e^x, sin x, cos x, ln(1+x), and (1+x)^p.",
          "Construct new expansions rapidly via substitution, term-by-term differentiation, and integration inside the interval of convergence.",
          "Bound truncation error using Taylor's Lagrange Remainder Theorem and linearize physical laws in limiting regimes.",
          "1. Power Series and the Interval of Convergence",
          "2. Taylor Expansions, Standard Series, and Remainder Error",
          "3. Series Manipulation and Physical Approximations",
          "Radius of Convergence",
          "Taylor Series",
          "Lagrange Remainder Bound",
          "Exponential Series",
          "Sine Series",
          "Cosine Series",
          "Geometric Maclaurin Series",
          "Logarithmic Series",
          "Binomial Series",
          "Radius and Full Interval of Convergence with Endpoint Testing",
          "Building a Maclaurin Series via Integration & Substitution",
          "Physical Application: Anharmonic Expansion of the Morse Potential"
        ]
      }
    ]
  },
  {
    "number": 2,
    "title": "Complex Numbers",
    "subtitle": "Argand geometry, Euler identity, roots of unity, and complex oscillatory representations.",
    "sections": [
      {
        "id": "2-1",
        "chapterNumber": 2,
        "sectionCode": "2.1",
        "title": "The Complex Plane, Modulus, and Conjugate Algebra",
        "status": "published",
        "estimatedMinutes": 25,
        "prerequisites": [
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Quantum Particle in a Box",
            "context": "Complex time-evolution phase factors and probability densities |psi|^2 = psi* psi."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Complex spherical harmonics Y_l^m vs. real p_x and p_y linear combinations."
          }
        ],
        "visualId": "argand-conjugate-geometry",
        "searchTerms": [
          "Operate fluently in rectangular form z = x + iy and interpret complex addition as vector addition in the Argand plane.",
          "Compute complex conjugates z^* and moduli |z| = √(z z^*), and rationalize complex quotients cleanly.",
          "Convert between rectangular (x, y) and polar (r, θ) coordinates while tracking the quadrant of arg z.",
          "Apply conjugate algebra and the triangle inequality to quantum superposition intensities |Ψ|².",
          "1. Rectangular Algebra and the Argand Plane",
          "2. Complex Conjugation, Modulus, and Division",
          "3. Polar Coordinates and the Principal Argument",
          "Real & Imaginary Parts",
          "Modulus & Reciprocal",
          "Multiplicativity of Modulus",
          "Triangle Inequality",
          "Polar Representation",
          "Rationalizing a Complex Quotient and Cycling Powers of i",
          "Quadrant-Safe Conversion from Rectangular to Polar Form",
          "Physical Application: Complex Wavefunction Normalization & Interference"
        ]
      },
      {
        "id": "2-2",
        "chapterNumber": 2,
        "sectionCode": "2.2",
        "title": "Euler's Formula, De Moivre's Theorem, and Roots of Unity",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "2-1",
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel MO Solver",
            "context": "Frost circles and cyclic polyene energy levels derived from n-th roots of unity."
          },
          {
            "pageId": "particle-box",
            "label": "Quantum Particle in a Box",
            "context": "Traveling exponential waves exp(+-ikx) vs. standing-wave sine/cosine eigenfunctions."
          }
        ],
        "visualId": "euler-roots-unity",
        "searchTerms": [
          "Prove Euler's formula e^iθ = cosθ + isinθ directly from Maclaurin power series.",
          "Multiply, divide, and exponentiate complex numbers using z = r e^iθ and De Moivre's Theorem.",
          "Use Euler's inverse formulas for cosθ and sinθ to derive trigonometric and power-reduction identities.",
          "Compute all n distinct complex n-th roots and relate the n-th roots of unity to cyclic Hückel π-systems.",
          "1. Maclaurin Derivation of Euler's Formula",
          "2. Exponential Arithmetic and De Moivre's Theorem",
          "3. n-th Roots of Unity and Hückel Frost Circles",
          "Euler's Formula",
          "Exponential Cosine & Sine",
          "De Moivre's Theorem",
          "Complex n-th Roots",
          "Roots of Unity Sum",
          "High Powers and Quotients via Exponential Form",
          "Linearizing Trigonometric Powers with Euler Inverse Formulas",
          "Finding All Cube Roots of -8i and Plotting Hückel Benzene MOs"
        ]
      },
      {
        "id": "2-3",
        "chapterNumber": 2,
        "sectionCode": "2.3",
        "title": "Complex Logarithms, Hyperbolic Functions, and Phase",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "2-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Quantum Particle in a Box",
            "context": "Oscillatory wavevectors k vs. imaginary tunneling wavevectors i kappa inside barriers."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Oscillator",
            "context": "Hyperbolic identities for vibrational partition functions Z = 1 / [2 sinh(beta hbar omega / 2)]."
          }
        ],
        "visualId": "complex-log-hyperbolic",
        "searchTerms": [
          "Define the multi-valued complex logarithm ln z and its principal branch Ln z = ln|z| + iArg z.",
          "Evaluate general complex powers z^w = exp(wln z) and recognize when z^w is single-valued, finitely multi-valued, or infinitely multi-valued.",
          "Convert freely between circular and hyperbolic functions using cos(i z) = cosh z and sin(i z) = isinh z.",
          "Solve complex trigonometric equations outside [-1, 1] and map oscillatory wavefunctions to evanescent tunneling states.",
          "1. The Multi-Valued Complex Logarithm & Branch Cuts",
          "2. General Complex Powers",
          "3. Hyperbolic Functions as Imaginary-Angle Trigonometry",
          "Complex Logarithm",
          "General Complex Power",
          "Hyperbolic Definitions",
          "Circular-Hyperbolic Bridge",
          "Complex Trig Decomposition",
          "Principal & Multi-Valued Complex Logarithms and Powers",
          "Solving a Complex Trigonometric Equation Beyond [-1, 1]",
          "Modulus Squared of Complex Cosine and Barrier Decay"
        ]
      }
    ]
  },
  {
    "number": 3,
    "title": "Linear Algebra",
    "subtitle": "Matrix algebra, linear systems, determinants, vector spaces, and Hermitian diagonalization.",
    "sections": [
      {
        "id": "3-1",
        "chapterNumber": 3,
        "sectionCode": "3.1",
        "title": "Matrix Algebra, Operations, and Special Matrices",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [],
        "chemistryConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel MO Solver",
            "context": "Symmetric Hamiltonian and topological adjacency matrices encoding pi-bond connectivity."
          },
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & VSEPR",
            "context": "Orthogonal rotation and reflection matrices acting on molecular coordinates."
          }
        ],
        "visualId": "matrix-algebra-transforms",
        "searchTerms": [
          "Perform matrix addition, scalar multiplication, and non-commutative matrix multiplication AB using index notation.",
          "Compute transposes A^T, Hermitian conjugates A^dagger, and traces Tr(A), applying reversal rules cleanly.",
          "Identify diagonal, symmetric, skew-symmetric, Hermitian, orthogonal, and unitary matrices.",
          "Invert nonsingular matrices via the 2× 2 explicit formula and Gauss-Jordan elimination [A mid I] longrightarrow [I mid A^-1].",
          "1. Matrix Dimensions, Index Notation & Matrix Multiplication",
          "2. Transpose, Hermitian Adjoint & Special Matrix Families",
          "3. Matrix Inverses & Gauss-Jordan Inversion",
          "Matrix Product Entry",
          "Trace & Cyclic Property",
          "Transpose & Adjoint Reversal",
          "2× 2 Matrix Inverse",
          "Hermitian & Unitary Criteria",
          "Non-Commutativity, Commutator & Trace Cyclic Property",
          "Gauss-Jordan Inversion of a 3× 3 Matrix",
          "Hermitian and Unitary Properties of a Pauli Spin Matrix"
        ]
      },
      {
        "id": "3-2",
        "chapterNumber": 3,
        "sectionCode": "3.2",
        "title": "Linear Systems, Row Reduction, and Rank",
        "status": "published",
        "estimatedMinutes": 30,
        "prerequisites": [
          "3-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "equation-balancer",
            "label": "Stoichiometric Equation Balancer",
            "context": "Null-space kernel vectors of elemental composition matrices."
          }
        ],
        "visualId": "linear-systems-rref",
        "searchTerms": [
          "Encode linear systems as augmented matrices and reduce them systematically to row echelon form (REF) and reduced row echelon form (RREF).",
          "Classify consistent (unique vs. infinitely many solutions) and inconsistent systems using pivot positions and matrix rank.",
          "Write general solution sets in parametric vector form separating a particular solution from the null space (kernel).",
          "Apply the Rank-Nullity Theorem to solve chemical stoichiometry conservation equations.",
          "1. Augmented Matrices, Row Operations & RREF",
          "2. Rank, Nullity & Solution Classification",
          "3. Parametric Vector Form & Stoichiometric Conservation",
          "Augmented Matrix Form",
          "Rouché-Capelli Consistency",
          "Rank-Nullity Theorem",
          "General Affine Solution",
          "Stoichiometric Null Space",
          "Reducing a 3× 4 System to RREF & Parametric Vector Form",
          "Classifying Solutions with a Parameter k",
          "Stoichiometric Balancing via the Elemental Kernel"
        ]
      },
      {
        "id": "3-3",
        "chapterNumber": 3,
        "sectionCode": "3.3",
        "title": "Determinants, Vector Spaces, and Inner Products",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "3-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Orthogonal radial and spherical-harmonic basis sets over weighted inner products."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbitals",
            "context": "LCAO overlap integrals S_{ij} = <phi_i | phi_j> and Gram-Schmidt orthogonalization."
          }
        ],
        "visualId": "determinants-inner-products",
        "searchTerms": [
          "Compute determinants det(A) via cofactor expansion and elementary row operations, and apply det(AB) = det(A)det(B).",
          "Interpret |det A| geometrically as signed area/volume scaling and solve systems via Cramer's rule.",
          "Verify linear independence, span, basis, and dimension in mathbbR^n, mathbbC^n, and function spaces using the Wronskian determinant W(f_1, dots, f_n)(x).",
          "Evaluate real and complex inner products ⟨ umidv⟩, verify Cauchy-Schwarz, and construct orthonormal bases via Gram-Schmidt.",
          "1. Determinants, Row Operations & Geometric Volume",
          "2. Vector Spaces, Linear Independence & Basis",
          "3. Inner Products, Cauchy-Schwarz & Gram-Schmidt",
          "Laplace Cofactor Expansion",
          "Determinant Product & Inverse",
          "Wronskian Determinant",
          "Hermitian Inner Product",
          "Cauchy-Schwarz Inequality",
          "Gram-Schmidt Projection Step",
          "Evaluating a 4× 4 Determinant via Triangular Row Reduction",
          "Gram-Schmidt Orthonormalization in mathbbR³",
          "Function Inner Product & Orthogonal Polynomials on [-1, 1]",
          "Wronskian Tests for Exponential, Trigonometric, and Degenerate Modes"
        ]
      },
      {
        "id": "3-4",
        "chapterNumber": 3,
        "sectionCode": "3.4",
        "title": "Eigenvalues, Eigenvectors, and Similarity Diagonalization",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "3-3",
          "2-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "huckel-mo",
            "label": "Hückel MO Solver",
            "context": "Secular determinants det(H - E S) = 0 and LCAO coefficient eigenvectors."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbitals",
            "context": "Energy-ordered orthogonal molecular orbitals from diagonalizing Hamiltonian matrices."
          }
        ],
        "visualId": "eigenvalues-diagonalization",
        "searchTerms": [
          "Solve the characteristic secular equation det(A - λ I) = 0 to find eigenvalues and eigenspaces, and verify trace and determinant invariants.",
          "Distinguish algebraic multiplicity from geometric multiplicity to test whether a square matrix is diagonalizable.",
          "Construct similarity diagonalizations A = C D C^-1 to compute matrix powers A^k and matrix exponentials e^At in coupled chemical kinetics.",
          "Apply the Spectral Theorem to orthogonally/unitarily diagonalize real symmetric and Hermitian matrices (Q^T A Q = D, U^dagger H U = D).",
          "1. Characteristic Polynomial, Eigenvalues & Eigenspaces",
          "2. Similarity Transformations & Matrix Diagonalization",
          "3. Spectral Theorem for Symmetric & Hermitian Matrices",
          "Characteristic Secular Equation",
          "Trace & Determinant Spectral Invariants",
          "Similarity Diagonalization",
          "Matrix Powers & Matrix Exponential",
          "Spectral Theorem (Hermitian / Symmetric)",
          "Eigenvalues, Eigenvectors & Matrix Powers via Diagonalization",
          "Orthogonal Diagonalization of a Symmetric 3× 3 Matrix",
          "Hückel Molecular Orbitals of the Allyl pi-System"
        ]
      }
    ]
  },
  {
    "number": 4,
    "title": "Basic Calculus",
    "subtitle": "Limits, derivatives and extrema, Fundamental Theorem integration techniques, improper Gaussian integrals, and polar/cylindrical integration.",
    "sections": [
      {
        "id": "4-1",
        "chapterNumber": 4,
        "sectionCode": "4.1",
        "title": "Limits, Continuity, and Differentiation Rules",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Instantaneous reaction rates d[A]/dt and consecutive-intermediate extrema."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Lennard-Jones equilibrium bond distance, force constant, and inflection points."
          }
        ],
        "visualId": "calculus-tangent-extrema",
        "searchTerms": [
          "Evaluate indeterminate limits (0/0, ∞/∞, 1^∞) using L'Hôpital's rule and Taylor expansions from § 1.4.",
          "Apply the product, quotient, chain, implicit, and logarithmic differentiation rules cleanly to composite physical functions.",
          "Classify stationary points (f'(x_0) = 0) and inflection points (f''(x_0) = 0) to locate energy minima and activation maxima.",
          "Limits, Continuity, and L'Hôpital's Rule",
          "The Derivative & Exact Differentiation Rules",
          "Critical Points, Curvature, and Potential Energy Surfaces",
          "Derivative & Tangent Definition",
          "Product, Quotient & Chain Rules",
          "Logarithmic & Implicit Differentiation",
          "L'Hôpital's Rule",
          "Second Derivative & Inflection Tests",
          "Higher-Order Indeterminate Limit via L'Hôpital and Taylor Check",
          "Logarithmic Differentiation of a Variable-Exponent Function",
          "Lennard-Jones Potential Equilibrium, Harmonic Constant, and Inflection Point"
        ]
      },
      {
        "id": "4-2",
        "chapterNumber": 4,
        "sectionCode": "4.2",
        "title": "Definite Integrals, the Fundamental Theorem, and Integration Techniques",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "4-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Reversible PV expansion work, heat-capacity enthalpy integrals, and Clausius entropy."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Integrating mixed second-order rate laws via partial fraction decomposition."
          }
        ],
        "visualId": "calculus-riemann-ftc",
        "searchTerms": [
          "Connect Riemann sums to antiderivatives using both parts of the Fundamental Theorem of Calculus and Leibniz's rule for variable limits.",
          "Evaluate integrals systematically using u-substitution, integration by parts (including tabular/cyclic integrals), trigonometric identities, and partial fractions.",
          "Exploit even/odd symmetry and change-of-limits invariance to eliminate unnecessary algebra in symmetric physics integrals.",
          "Riemann Sums, Fundamental Theorem of Calculus, and Leibniz Rule",
          "Core Integration Toolkit: Substitution, IBP, Trig & Partial Fractions",
          "Parity Symmetry on [-a, a] & Mean Value Intuition",
          "Fundamental Theorem of Calculus",
          "Leibniz Variable-Limit Differentiation",
          "Integration by Parts",
          "Half-Angle & Trigonometric Substitutions",
          "Parity Symmetry on [-a, a]",
          "Particle-in-a-Box Position Variance Integral",
          "Mixed Second-Order Chemical Kinetics via Partial Fractions",
          "Differentiating an Integral with Variable Limits (Leibniz Rule)"
        ]
      },
      {
        "id": "4-3",
        "chapterNumber": 4,
        "sectionCode": "4.3",
        "title": "Improper Integrals, Numerical Quadrature, and Physical Applications",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "4-2",
          "1-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Normalizing radial hydrogenic wavefunctions over [0, infinity) and computing <r>."
          },
          {
            "pageId": "particle-box",
            "label": "Particle in a Box",
            "context": "Comparing continuous normalization and discrete numerical quadrature."
          }
        ],
        "visualId": "calculus-improper-gaussian",
        "searchTerms": [
          "Define and test Type I (infinite interval) and Type II (unbounded integrand) improper integrals using limit definitions, p-integrals, and comparison tests.",
          "Evaluate Gaussian moments int_-∞^∞ x^2ne^-α x² dx and radial Gamma integrals int_0^∞ r^n e^-cr dr via differentiation with respect to a parameter.",
          "Approximate non-elementary definite integrals using the Trapezoidal and Simpson's 1/3 quadrature rules and compute physical arc lengths and average values.",
          "Type I & Type II Improper Integrals and p-Integral Benchmarks",
          "The Gaussian Integral, Radial Gamma Formula & Parameter Differentiation",
          "Numerical Quadrature, Arc Length, and Physical Averages",
          "p-Integral Convergence Thresholds",
          "Gaussian Integrals & Even Moments",
          "Radial Exponential / Gamma Integral",
          "Trapezoidal & Simpson's 1/3 Rules",
          "Curve Arc Length & Average Value",
          "Hydrogen 1s Orbital Normalization and Mean Radius",
          "Type II Improper Integrals: Direct Limit vs. Comparison Test",
          "Maxwell–Boltzmann Mean Squared Molecular Speed"
        ]
      },
      {
        "id": "4-4",
        "chapterNumber": 4,
        "sectionCode": "4.4",
        "title": "Polar Integration, Cylindrical Shells, and Coordinate Volume Elements",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "4-2",
          "4-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Polar, cylindrical, and spherical volume elements used in orbital densities and dipole symmetries."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Cylindrical & spherical integration for moments of inertia and equipartition phase spaces."
          }
        ],
        "visualId": "calculus-polar-cylindrical",
        "searchTerms": [
          "Compute area and arc length of parametric and polar curves via A = 1/2int_theta_1^theta_2 r(θ)² dθ and ds = √(r² + (dr/dθ)²) dθ.",
          "Calculate volumes and surface areas of revolution using the disk/washer and cylindrical shell methods (V = 2πint_a^b x h(x) dx).",
          "Set up and evaluate integrals using polar (dA = r dr dθ), cylindrical (dV = r dr dθ dz), and spherical (dV = r^2sinθ dr dθ dφ) elements for physical masses and moments of inertia.",
          "Parametric Calculus and Polar Integration (dA = 1/2r² dθ)",
          "Volumes of Revolution: Disks, Washers, and Cylindrical Shells",
          "Polar, Cylindrical, and Spherical Coordinate Integration Elements",
          "Polar Area & Arc Length",
          "Parametric Slope & Arc Length",
          "Cylindrical Shell & Disk/Washer Volumes",
          "Polar & Cylindrical Coordinate Elements",
          "Spherical Coordinate Volume Element",
          "Cardioid Polar Area and Full Perimeter Arc Length",
          "Cylindrical Integration for Volume and Axial Moment of Inertia",
          "Paraboloid Volume via Cylindrical Shells vs. Cylindrical Coordinates"
        ]
      }
    ]
  },
  {
    "number": 5,
    "title": "Partial Differentiation",
    "subtitle": "Total differentials, exactness and Maxwell relations, multivariable chain rules, Jacobians, and Lagrange multipliers.",
    "sections": [
      {
        "id": "5-1",
        "chapterNumber": 5,
        "sectionCode": "5.1",
        "title": "Partial Derivatives, Total Differentials, Exactness, and Maxwell Relations",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "4-1",
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "State functions (U, H, A, G), Euler reciprocity, and Maxwell relations."
          },
          {
            "pageId": "gas-laws",
            "label": "Gas Laws & Kinetic Theory",
            "context": "Ideal and van der Waals equations of state and internal pressure derivatives."
          }
        ],
        "visualId": "partial-total-exactness",
        "searchTerms": [
          "Compute first-order and mixed higher-order partial derivatives while explicitly tracking held-constant variables such as (∂ U/∂ T)_V versus (∂ U/∂ T)_P.",
          "Construct the total differential df and linear tangent-plane approximation for experimental error propagation in physical laws.",
          "Distinguish exact state differentials (dU, dH, dA, dG) from path-dependent inexact differentials (δ q, δ w) using Clairaut's equality of mixed partials (Euler reciprocity) and integrating factors.",
          "Derive all four thermodynamic Maxwell relations directly from the fundamental thermodynamic differential identities.",
          "Partial Derivatives, Subscripts, and the Total Differential",
          "Exact vs. Inexact Differentials and Integrating Factors",
          "Thermodynamic State Potentials and Maxwell Relations",
          "Total Differential & Tangent Plane",
          "Relative Error Propagation",
          "Euler Exactness Criterion",
          "Integrating Factor for Entropy",
          "The Four Maxwell Relations",
          "Total Differential & Error Propagation for Gas Density",
          "Testing Exactness, Finding Potentials, and Integrating Factors",
          "Internal Pressure (∂ U/∂ V)_T of a van der Waals Gas"
        ]
      },
      {
        "id": "5-2",
        "chapterNumber": 5,
        "sectionCode": "5.2",
        "title": "Multivariable Chain Rule, Implicit Differentiation, and Cyclic Identities",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "5-1",
          "4-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Thermodynamic cyclic rule (dP/dT)_V (dT/dV)_P (dV/dP)_T = -1 and Legendre transforms."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Oscillator",
            "context": "Transforming two-body kinetic energy into center-of-mass and reduced-mass bond coordinates."
          }
        ],
        "visualId": "chain-rule-cyclic-implicit",
        "searchTerms": [
          "Apply the first- and second-order multivariable chain rules along parameterized trajectories and under orthogonal coordinate transformations such as the 2D polar Laplacian.",
          "Compute partial derivatives of implicitly defined surfaces F(x, y, z) = 0 directly without solving explicitly for z(x, y).",
          "Derive and apply the reciprocal and triple-product cyclic identities (∂ x/∂ y)_z (∂ y/∂ z)_x (∂ z/∂ x)_y = -1 to real equations of state.",
          "Construct Legendre transformations systematically to switch natural independent variables between U, H, A, and G.",
          "Multivariable Chain Rule and Second-Order Coordinate Transformations",
          "Implicit Differentiation and the Cyclic Triple-Product Rule",
          "Legendre Transformations: Swapping Natural Variables",
          "Multivariable Chain Rule",
          "Implicit Surface Differentiation",
          "Thermodynamic Cyclic Triple Product",
          "Legendre Transform Recipe",
          "2D Polar Laplacian Operator",
          "Transforming the 2D Laplacian ∇² f to Polar Coordinates",
          "Cyclic Triple-Product Identity for the van der Waals Equation",
          "Center-of-Mass & Reduced-Mass Transformation in Diatomic Quantum Mechanics"
        ]
      },
      {
        "id": "5-3",
        "chapterNumber": 5,
        "sectionCode": "5.3",
        "title": "Jacobians, Coordinate Transformations, and Thermodynamic Derivatives",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "5-2",
          "3-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "calorimetry",
            "label": "Calorimetry & Heat Capacity",
            "context": "Exact Jacobian derivation of C_P - C_V = T V alpha^2 / kappa_T and kappa_T / kappa_S = gamma."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Systematic transformation of arbitrary thermodynamic partial derivatives via Maxwell Jacobians."
          }
        ],
        "visualId": "jacobian-area-thermo",
        "searchTerms": [
          "Compute 2 × 2 and 3 × 3 Jacobian determinants ∂(u, v)/∂(x, y) and interpret |det J| geometrically as local area or volume magnification.",
          "Apply the Jacobian chain rule, inverse identity, and antisymmetry rules to invert coupled nonlinear coordinate mappings without solving explicitly.",
          "Derive curvilinear area and volume factors (r in polar/cylindrical, r^2sinθ in spherical coordinates) from determinant algebra.",
          "Reduce thermodynamic heat-capacity and compressibility relations (including C_P - C_V and kappa_T/kappa_S = C_P/C_V) systematically using Jacobian identities.",
          "Jacobian Determinants, Local Area Scaling, and Algebraic Rules",
          "Curvilinear Coordinate Jacobians: Polar, Cylindrical, and Spherical",
          "Thermodynamic Jacobian Method for State Derivatives",
          "2D & 3D Jacobian Determinant",
          "Jacobian Chain & Inverse Identities",
          "Curvilinear Jacobians",
          "Partial Derivative as Jacobian Ratio",
          "Heat Capacity Difference Identity",
          "Deriving the Spherical Volume Jacobian ∂(x,y,z)/∂(r,θ,φ)",
          "Inverting Coupled Nonlinear Coordinates via Jacobians",
          "Exact Thermodynamic Derivation of C_P - C_V = T V α²/kappa_T"
        ]
      },
      {
        "id": "5-4",
        "chapterNumber": 5,
        "sectionCode": "5.4",
        "title": "Multivariable Extrema, Lagrange Multipliers, and Leibniz Integral Rule",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "5-1",
          "5-3",
          "4-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "speciation-equilibria",
            "label": "Speciation & Chemical Equilibria",
            "context": "Minimizing Gibbs free energy subject to elemental mass conservation to derive chemical equilibrium."
          },
          {
            "pageId": "gas-laws",
            "label": "Gas Laws & Kinetic Theory",
            "context": "Maximizing entropy subject to fixed particle count and average energy to derive the Boltzmann distribution."
          }
        ],
        "visualId": "hessian-lagrange-optimization",
        "searchTerms": [
          "Locate stationary points (∇ f = 0) and classify them as local minima, local maxima, or saddle points (reaction transition states) using the Hessian determinant D = f_xxf_yy - f_xy².",
          "Solve constrained optimization problems on curves and surfaces using Lagrange multipliers (∇ f = λ ∇ g) and interpret λ physically.",
          "Derive fundamental physical laws, including the canonical Boltzmann distribution and chemical equilibrium sum_i nu_i mu_i = 0, via constrained Lagrangian optimization.",
          "Differentiate parameterized integrals with variable limits and interior parameters using Leibniz's rule (Feynman's integration trick).",
          "Stationary Points, the Hessian Matrix, and Potential Energy Surfaces",
          "Constrained Optimization via Lagrange Multipliers",
          "Differentiation Under the Integral Sign (Leibniz Integral Rule)",
          "2D Hessian Determinant Test",
          "Lagrange Multiplier Condition",
          "Leibniz Integral Rule",
          "Canonical Boltzmann Probability",
          "Chemical Equilibrium Mass-Action Criterion",
          "Minima and Transition-State Saddle on a Coupled 2D Potential Energy Surface",
          "Deriving the Canonical Boltzmann Distribution via Lagrange Multipliers",
          "Evaluating int_0^∞ dfrace^-x - e^-α xx dx via Leibniz's Rule"
        ]
      }
    ]
  },
  {
    "number": 6,
    "title": "Multiple Integrals",
    "subtitle": "Iterated Fubini double integrals, 3D mass and inertia tensors, polar/cylindrical/spherical Jacobians, orbital normalization, and surface integrals.",
    "sections": [
      {
        "id": "6-1",
        "chapterNumber": 6,
        "sectionCode": "6.1",
        "title": "Double Integrals, Fubini's Theorem, and Order Reversal",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "4-2",
          "4-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a Box",
            "context": "2D rectangular box normalization and separable expectation values over [0, L_x] x [0, L_y]."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Two-dimensional state integrals and area-bounded thermodynamic cycle regions."
          }
        ],
        "visualId": "double-integral-fubini",
        "searchTerms": [
          "Interpret iint_D f(x, y) dA geometrically as signed volume and physically as total mass, charge, or probability over a 2D domain D.",
          "Set up iterated Cartesian integrals over Type I (dy dx) and Type II (dx dy) regions and apply separability over rectangles.",
          "Reverse the order of integration via Fubini's theorem by sketching D and reslicing to evaluate integrals with non-elementary inner antiderivatives.",
          "Normalize 2D quantum particle-in-a-box wavefunctions and joint probability densities over rectangular and triangular domains.",
          "Riemann Double Integrals, Fubini's Theorem, and Iterated Limits",
          "Reversing Integration Order and Parity Symmetry",
          "Chemistry Link: 2D Quantum Wells and Joint Probability Distributions",
          "Fubini Type I & Type II Reduction",
          "Separable Rectangular Integral",
          "2D Average Value & Density Integral",
          "Evaluating iint_D (x + 2y) dA in Both Fubini Orders",
          "Reversing Order to Evaluate int_0^1 int_y^1 e^-x² dx dy",
          "2D Particle-in-a-Box Normalization and Coupled Phase-Space Average"
        ]
      },
      {
        "id": "6-2",
        "chapterNumber": 6,
        "sectionCode": "6.2",
        "title": "Triple Integrals, Mass, Centroids, and Moments of Inertia",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "6-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & VSEPR",
            "context": "Center of mass and principal moments of inertia (I_a, I_b, I_c) that classify rotational spectra."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Three-dimensional integration of electron density rho(x,y,z) and charge moments."
          }
        ],
        "visualId": "triple-centroid-inertia",
        "searchTerms": [
          "Set up 3D Cartesian triple integrals iiint_V f(x, y, z) dz dy dx by projecting a solid V onto a 2D shadow domain D_xy.",
          "Compute total mass, total charge, geometric centroids, and centers of mass r = 1/Miiint_V r\\,ρ dV for inhomogeneous bodies.",
          "Evaluate moments of inertia I_z = iiint_V (x² + y²)ρ dV, and apply Steiner's parallel-axis theorem and the perpendicular-axis theorem.",
          "Connect moments of inertia and reduced mass directly to molecular rotational constants B = h/8π² c I and rigid-rotor energy levels.",
          "Setting Up 3D Triple Integrals by Shadow Projection",
          "Total Mass, Charge Density, and Centers of Mass",
          "Moments of Inertia, Parallel-Axis Theorem, and Rotational Spectroscopy",
          "Cartesian Mass & Center of Mass",
          "Moments of Inertia (Cartesian)",
          "Steiner's Parallel-Axis Theorem",
          "Perpendicular-Axis Theorem",
          "Rigid-Rotor Spectroscopic Constant",
          "Mass and Center of Mass of an Inhomogeneous Tetrahedron",
          "Moments of Inertia of a Solid Cylinder and Parallel/Perpendicular-Axis Shortcuts",
          "Connecting Steiner's Theorem to Diatomic Reduced Mass (I_cm = μ r_e²)"
        ]
      },
      {
        "id": "6-3",
        "chapterNumber": 6,
        "sectionCode": "6.3",
        "title": "Change of Variables: Polar, Cylindrical, and Spherical Integrals",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "6-2",
          "5-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Spherical volume element r^2 sin(theta) dr dtheta dphi for 1s, 2s, 2p orbital normalization and <r>."
          },
          {
            "pageId": "gas-laws",
            "label": "Kinetic Theory & Gas Laws",
            "context": "3D Maxwell-Boltzmann velocity distribution normalized via spherical velocity-space shells."
          },
          {
            "pageId": "slater-shielding",
            "label": "Slater Rules & Radial Shielding",
            "context": "Radial exponential Slater integrals evaluated in spherical coordinates."
          }
        ],
        "visualId": "curvilinear-multiple-integrals",
        "searchTerms": [
          "Transform double and triple integrals under general curvilinear mappings using the Jacobian determinant factor |det J|.",
          "Evaluate Gaussian integrals int_-∞^∞ e^-α x² dx = √(π/α) and disk/annular integrals via polar coordinates (dA = r dr dθ).",
          "Set up cylindrical (dV = r dr dθ dz) and spherical (dV = r^2sinθ dr dθ dφ) integrals cleanly using physics conventions.",
          "Normalize 3D hydrogenic atomic orbitals and the Maxwell-Boltzmann speed distribution via spherical shell integration.",
          "General Jacobian Change of Variables in 2D and 3D",
          "Polar Coordinates, Cylindrical Coordinates, and the Gaussian Integral",
          "Spherical Coordinates, Solid Angle, and Atomic Orbitals",
          "General 2D & 3D Jacobian Substitution",
          "Polar & Cylindrical Volume Elements",
          "Spherical Volume Element (Physics Convention)",
          "Gaussian Integral & Gamma Exponential Identity",
          "Radial Probability Density",
          "Normalizing the 3D Maxwell-Boltzmann Speed Distribution & Mean Speed ⟨ v ⟩",
          "Moment of Inertia of a Uniform Solid Sphere via Spherical Coordinates",
          "Hydrogen 2p_z Orbital Normalization and Average Electron Radius ⟨ r ⟩"
        ]
      },
      {
        "id": "6-4",
        "chapterNumber": 6,
        "sectionCode": "6.4",
        "title": "Parametric Surfaces and Surface Integrals",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "6-3",
          "5-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Solvent Surfaces",
            "context": "Curved surface area elements for van der Waals and solvent-accessible molecular cavities."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Interfacial Energy",
            "context": "Curved droplet interfacial energy gamma d sigma and Gauss-flux boundaries."
          }
        ],
        "visualId": "parametric-surface-area",
        "searchTerms": [
          "Parameterize surfaces r(u, v) and compute the fundamental cross-product normal N = r_u × r_v and scalar surface element dσ = \\|r_u × r_v\\| du dv.",
          "Derive and apply the explicit graph surface element dσ = √(1 + f_x² + f_y²) dx dy = secγ dx dy and its implicit counterpart F(x, y, z) = c.",
          "Evaluate surface areas, curved shell masses/centroids, and scalar surface integrals iint_S g(x, y, z) dσ.",
          "Connect scalar surface elements dσ directly to oriented vector flux iint_S Fcdotn dσ for Chapter 7.",
          "Parametric Surfaces and the Fundamental Cross-Product Element",
          "Explicit Surfaces z = f(x, y) and the Secant Tilt Factor",
          "Scalar Surface Integrals, Molecular Surfaces, and Bridge to Vector Flux",
          "Parametric Surface Area Element",
          "Explicit Graph Surface Element",
          "Implicit Level Surface Element",
          "Spherical Shell Surface Element",
          "Surface Area of a Paraboloid Cut by a Horizontal Plane",
          "Parametric Sphere Area Element and Hollow Shell Moment of Inertia",
          "Scalar Surface Integral Over a Slanted Plane Inside a Cylinder"
        ]
      }
    ]
  },
  {
    "number": 7,
    "title": "Vector Analysis",
    "subtitle": "Triple products, space-curve kinematics, del operators, conservative potentials, integral theorems, and orthogonal curvilinear coordinates.",
    "sections": [
      {
        "id": "7-1",
        "chapterNumber": 7,
        "sectionCode": "7.1",
        "title": "Triple Products, Space Curves, and Frenet–Serret Kinematics",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "3-3",
          "4-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & VSEPR",
            "context": "Crystal unit-cell volumes via scalar triple products, reciprocal lattice vectors, and molecular dihedral chirality."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Intrinsic reaction coordinate (IRC) curvature and centripetal kinetic-energy coupling during barrier crossing."
          }
        ],
        "visualId": "vector-triple-frenet",
        "searchTerms": [
          "Compute scalar triple products A·(BtimesC) to determine signed parallelepiped volumes, coplanarity, and crystal unit-cell / reciprocal lattice vectors.",
          "Apply the vector triple product identity (BAC-CAB rule) A×(BtimesC) = B(AcdotC) - C(AcdotB) and Lagrange's identity to vector algebra.",
          "Differentiate vector-valued curves r(t) to obtain velocity, arc length ds = \\|r'(t)\\| dt, and the orthonormal Frenet–Serret triad (T, N, B).",
          "Decompose acceleration into tangential and normal curvature components a = vT + κ v^2N along curved molecular trajectories.",
          "Scalar & Vector Triple Products and Reciprocal Lattice Geometry",
          "Differentiating Vector Curves, Arc Length, and Constant-Magnitude Orthogonality",
          "Frenet–Serret Frame (T, N, B), Curvature, and Trajectory Acceleration",
          "Scalar Triple Product & Volume",
          "BAC-CAB Vector Triple Product",
          "Lagrange Cross-Dot Identity",
          "Curvature, Torsion & Acceleration",
          "Frenet–Serret Equations",
          "Proving Reciprocal Lattice Biorthogonality and Volume via Triple Products",
          "Frenet–Serret Frame, Curvature, and Torsion of a Circular Helix",
          "Tangential and Normal Acceleration Decomposition"
        ]
      },
      {
        "id": "7-2",
        "chapterNumber": 7,
        "sectionCode": "7.2",
        "title": "Gradient, Divergence, Curl, and Differential Del Identities",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "5-1",
          "7-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Vibrations",
            "context": "Restoring forces F = -grad V and steepest-descent optimization on potential energy surfaces."
          },
          {
            "pageId": "gas-laws",
            "label": "Gas Laws & Transport Phenomena",
            "context": "Fick's First Law J = -D grad c and the local mass continuity equation dc/dt + div J = 0."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Kinetic energy Laplacian operator -(hbar^2 / 2m) laplacian psi and quantum probability flux."
          }
        ],
        "visualId": "grad-div-curl-fields",
        "searchTerms": [
          "Compute directional derivatives D_uφ = ∇φcdotu, normals to level surfaces, and tangent planes using the gradient vector ∇φ.",
          "Evaluate divergence ∇cdotF and curl ∇timesF in Cartesian coordinates and interpret them physically as flux-source density and local vorticity.",
          "Derive transport equations such as ∂ρ/∂ t + ∇cdotJ = 0 and Fick's diffusion law ∂ c/∂ t = D∇² c.",
          "Prove and apply second-order del identities, including ∇×(∇φ) = 0, ∇·(∇timesF) = 0, and ∇×(∇timesF) = ∇(∇cdotF) - ∇^2F.",
          "Scalar Fields, Directional Derivatives, and Geometry of the Gradient",
          "Divergence, Curl, and Chemical Transport Conservation",
          "Product Rules, the Laplacian, and Fundamental Del Identities",
          "Gradient & Directional Derivative",
          "Divergence & Continuity Equation",
          "Curl Determinant",
          "Second-Order Del Identities",
          "Product Rule for Div of Cross Product",
          "Directional Derivative, Maximum Ascent, and Tangent Plane",
          "Radial Power-Law Fields r/r^n: Divergence, Curl, and Electrostatics",
          "Deriving the Electromagnetic Wave Equation via Curl of Curl"
        ]
      },
      {
        "id": "7-3",
        "chapterNumber": 7,
        "sectionCode": "7.3",
        "title": "Line Integrals, Conservative Fields, and Scalar & Vector Potentials",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "7-2",
          "4-2",
          "5-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Exact state differentials dU, dH, dG (closed-cycle integral zero) versus path-dependent heat and work."
          },
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cells & Electrochemistry",
            "context": "Electrostatic potential work Delta V = -integral E . dr along ionic transport paths."
          }
        ],
        "visualId": "line-integrals-potentials",
        "searchTerms": [
          "Parameterize smooth and piecewise curves to evaluate scalar line integrals int_C f ds and vector work integrals int_C F· dr.",
          "Apply the Fundamental Theorem for Line Integrals int_A^B ∇φ· dr = φ(B) - φ(A) to evaluate conservative work in one step.",
          "Test vector fields on simply connected domains via ∇timesF = 0, recognize punctured-domain exceptions, and construct scalar potentials φ(x,y,z).",
          "Construct vector potentials A satisfying B = ∇timesA for divergence-free fields (∇cdotB = 0) and understand gauge invariance A → A + ∇χ.",
          "Scalar Arc-Length Integrals and Vector Work / Circulation Integrals",
          "Conservative Fields, Potential Reconstruction, and Topological Holes",
          "Reconstructing Scalar Potentials & Magnetic Vector Potentials",
          "Scalar & Vector Line Integrals",
          "Fundamental Theorem for Line Integrals",
          "Conservative Curl Criterion",
          "Vector Potential & Gauge Freedom",
          "Path Dependence vs. Conservative Potential Reconstruction",
          "The Punctured Vortex Trap (∇timesF = 0 Yet Circulation = 2π)",
          "Constructing a Magnetic Vector Potential and Verifying Gauge Freedom"
        ]
      },
      {
        "id": "7-4",
        "chapterNumber": 7,
        "sectionCode": "7.4",
        "title": "Green's, Divergence (Gauss'), and Stokes' Integral Theorems",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "7-3",
          "6-1",
          "6-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "galvanic-cell",
            "label": "Galvanic Cells & Electrochemistry",
            "context": "Gauss's law div E = rho/eps_0 and Poisson–Boltzmann electrostatic screening in electrolyte double layers."
          },
          {
            "pageId": "pourbaix-diagram",
            "label": "Pourbaix & Corrosion Diagrams",
            "context": "Interfacial potential-flux balances and steady-state Laplace/Poisson boundary problems."
          },
          {
            "pageId": "cyclic-voltammetry",
            "label": "Cyclic Voltammetry",
            "context": "Deriving Fick's Second Law dc/dt = D laplacian c from Gauss's Divergence Theorem on electrode control volumes."
          }
        ],
        "visualId": "greens-gauss-stokes",
        "searchTerms": [
          "Apply both circulation and outward-flux forms of Green's Theorem in the plane, including area computation via 1/2oint (x dy - y dx) and multiply connected domains.",
          "Evaluate oriented surface flux integrals iint_S Fcdotn dσ = iint_D_uv F·(r_u × r_v) du dv.",
          "Convert closed-surface flux integrals into volume divergence integrals via Gauss's Divergence Theorem and derive integral/differential forms of Gauss's Law and diffusion conservation.",
          "Convert closed-loop circulation integrals into curl-flux surface integrals via Stokes' Theorem and exploit surface-cap invariance.",
          "Green's Theorem in the Plane: Circulation Form, Flux Form, and Area",
          "Oriented Surface Flux and Gauss's Divergence Theorem",
          "Stokes' Theorem, Cap Invariance, and Unification",
          "Green's Theorem (Circulation & Flux)",
          "Oriented Surface Flux Integral",
          "Gauss's Divergence Theorem",
          "Stokes' Theorem",
          "Green's First Identity",
          "Green's Theorem on a Multiply Connected Annulus",
          "Gauss's Divergence Theorem Across a Hemisphere + Disk vs. Closed Sphere",
          "Stokes' Theorem and Surface-Cap Replacement on a Paraboloid"
        ]
      },
      {
        "id": "7-5",
        "chapterNumber": 7,
        "sectionCode": "7.5",
        "title": "Orthogonal Curvilinear Coordinates: Scale Factors and Laplacian",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "7-2",
          "6-3",
          "5-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Spherical Laplacian separating radial wavefunctions R_{nl}(r) from angular spherical harmonics Y_l^m."
          },
          {
            "pageId": "particle-box",
            "label": "Particle in a Box",
            "context": "Cylindrical and spherical symmetry reduction of the quantum kinetic energy operator."
          }
        ],
        "visualId": "curvilinear-del-operators",
        "searchTerms": [
          "Compute Lamé scale factors h_i = \\|dfracpartialr∂ q_i\\| and moving orthonormal basis vectors e_i for any orthogonal curvilinear coordinate system.",
          "Write arc lengths ds² = sum h_i² dq_i², area elements, and volume elements dV = h_1 h_2 h_3 dq_1 dq_2 dq_3 directly from scale factors.",
          "Apply the unified curvilinear formulas for ∇ψ, ∇cdotF, ∇timesF, and ∇²ψ in cylindrical and spherical coordinates.",
          "Connect the spherical Laplacian ∇²ψ directly to the radial-angular separation of the hydrogen atom Schrödinger equation.",
          "Orthogonal Coordinate Geometry and Lamé Scale Factors",
          "Unified Formulas for Gradient, Divergence, Curl, and Laplacian",
          "Spherical & Cylindrical Operators in Quantum Chemistry",
          "Lamé Scale Factors & Volume Element",
          "Curvilinear Gradient & Divergence",
          "Curvilinear Curl Determinant",
          "Spherical Laplacian",
          "Cylindrical Laplacian",
          "Deriving Spherical Scale Factors and Basis Orthogonality",
          "Verifying Hydrogen 2p_z and 3d_z² Angular Eigenvalues in Spherical Coordinates",
          "Divergence and Curl of an Azimuthal Vortex in Cylindrical Coordinates"
        ]
      }
    ]
  },
  {
    "number": 8,
    "title": "Fourier Series and Transforms",
    "subtitle": "Trigonometric orthogonality, symmetry & Gibbs phenomenon, complex spectra, Parseval identity, continuous Fourier transforms, convolution, and uncertainty.",
    "sections": [
      {
        "id": "8-1",
        "chapterNumber": 8,
        "sectionCode": "8.1",
        "title": "Periodic Functions, Orthogonal Trigonometric Basis, and Real Fourier Series",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "2-2",
          "4-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a 1D/2D Box",
            "context": "Orthogonal standing-wave eigenmodes sin(n pi x / L) forming a complete basis for confined quantum wavefunctions."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Vibrations",
            "context": "Decomposing periodic anharmonic bond oscillations into fundamental and overtone harmonics."
          }
        ],
        "visualId": "fourier-partial-sums",
        "searchTerms": [
          "Use inner-product orthogonality of \\1, cos(nπ x/L), sin(nπ x/L)\\ on [-L, L] to derive Euler–Fourier coefficients a_0, a_n, b_n.",
          "Compute real Fourier series on [-π, π] and arbitrary periodic intervals [-L, L] (or [0, 2L]).",
          "Evaluate exact infinite numerical series (such as π/4 and π²/6) by evaluating convergent Fourier expansions at strategic points.",
          "Distinguish when Fourier series may be integrated term by term versus when term-by-term differentiation fails at discontinuities.",
          "Periodicity and Orthogonality of the Trigonometric Basis",
          "Euler–Fourier Coefficient Formulas",
          "Term-by-Term Integration vs. Differentiation",
          "Real Fourier Series (2L-Periodic)",
          "Euler–Fourier Coefficient Integrals",
          "Trigonometric Orthogonality on [-L, L]",
          "Fourier Series of a Square Wave and Leibniz's π/4 Series",
          "Full-Wave Rectified Sine |sin x| on [-π, π]",
          "Arbitrary-Period [-L, L] Sawtooth Wave"
        ]
      },
      {
        "id": "8-2",
        "chapterNumber": 8,
        "sectionCode": "8.2",
        "title": "Symmetry, Half-Range Expansions, Convergence, and Gibbs Phenomenon",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "8-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a 1D/2D Box",
            "context": "Dirichlet zero boundary conditions psi(0) = psi(L) = 0 select a pure half-range sine basis."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Insulated (Neumann zero-flux) vs. fixed-temperature (Dirichlet) boundary extensions in 1D diffusion."
          }
        ],
        "visualId": "fourier-symmetry-gibbs",
        "searchTerms": [
          "Exploit even and odd parity to eliminate half the Fourier coefficients immediately and halve the integration interval to [0, L].",
          "Construct both half-range sine (odd extension, Dirichlet boundaries) and half-range cosine (even extension, Neumann boundaries) series for a function defined only on [0, L].",
          "State Dirichlet's pointwise convergence theorem at continuous points and jump discontinuities, and predict coefficient decay (1/n vs. 1/n² vs. 1/n^k) from boundary regularity.",
          "Explain the Gibbs phenomenon (~8.95% overshoot of the jump height) near step discontinuities.",
          "Even/Odd Parity and Half-Range Sine & Cosine Extensions",
          "Dirichlet Convergence Theorem and Smoothness-Decay Law",
          "The Gibbs Phenomenon Near Jump Discontinuities",
          "Half-Range Sine Series (Odd Extension)",
          "Half-Range Cosine Series (Even Extension)",
          "Dirichlet Midpoint Convergence & Gibbs Limit",
          "Contrasting Half-Range Sine and Cosine Expansions of f(x) = L - x",
          "Half-Range Sine Expansion of a Triangular Quantum Wavepacket",
          "Dirichlet Convergence Points and Regularity Diagnosis"
        ]
      },
      {
        "id": "8-3",
        "chapterNumber": 8,
        "sectionCode": "8.3",
        "title": "Complex Exponential Fourier Series and Parseval's Identity",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "8-1",
          "2-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a 1D/2D Box",
            "context": "Parseval normalization sum |c_n|^2 = 1 and modal energy distribution <E> = sum |c_n|^2 E_n."
          },
          {
            "pageId": "spectrophotometry",
            "label": "Spectrophotometry & Beer–Lambert",
            "context": "Decomposing signal intensity into harmonic spectral power lines |c_n|^2."
          }
        ],
        "visualId": "fourier-complex-parseval",
        "searchTerms": [
          "Convert between real trigonometric coefficients (a_n, b_n) and complex exponential coefficients c_n via Euler's formula.",
          "Evaluate two-sided complex Fourier series f(x) = sum_n=-∞^∞ c_n e^i nπ x/L and apply conjugate symmetry c_-n = overlinec_n for real signals.",
          "Use spatial shifting f(x - x_0) ↔ c_n e^-i nπ x_0/L to see why amplitude spectra |c_n| are shift-invariant.",
          "Apply Parseval's identity to compute mean-square power, quantum probability normalization, and higher zeta sums (sum n^-4, sum (a² + n²)^-1).",
          "Complex Exponential Basis and Euler Conversion",
          "Shift Invariance and Derivative Multiplier Rules",
          "Parseval's Identity and Quantum State Normalization",
          "Complex Exponential Fourier Series",
          "Real ↔ Complex Bridge",
          "Parseval's Energy Identity",
          "Complex Series of e^ax and Exact Evaluation of sum (a² + n²)^-1",
          "Using Parseval on x² to Prove sum_n=1^∞ n^-4 = π^4/90",
          "Particle-in-a-Box Modal Probabilities & Parseval Check"
        ]
      },
      {
        "id": "8-4",
        "chapterNumber": 8,
        "sectionCode": "8.4",
        "title": "Continuous Fourier Transforms, Inverse Pairs, and the Dirac Delta",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "8-3",
          "4-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "Spectrophotometry & Beer–Lambert",
            "context": "FT-IR interferograms and NMR free-induction decay (FID) transforming exponential decay into Lorentzian peaks."
          },
          {
            "pageId": "rydberg-spectroscopy",
            "label": "Rydberg Spectroscopy & Line Spectra",
            "context": "Transforming time-domain dipole oscillations into frequency-domain emission/absorption lineshapes."
          }
        ],
        "visualId": "fourier-transform-pairs",
        "searchTerms": [
          "Pass from discrete complex Fourier series on [-L, L] to the continuous Fourier integral as L → ∞ (Δω = π/L → dω).",
          "Apply core Fourier transform operational properties: linearity, time/frequency shift, scaling, and differentiation F\\f'(t)\\ = iomegaf(ω).",
          "Evaluate hallmark transform pairs: Gaussian ↔ Gaussian, boxcar ↔ sinc, and damped cosine FID ↔ Lorentzian NMR lineshape.",
          "Use Fourier sine/cosine transforms on [0, ∞) and the integral representation of the Dirac delta δ(x - x_0).",
          "From Fourier Series (L → ∞) to the Continuous Fourier Transform",
          "Operational Rules: Shift, Scaling, and Algebraic Differentiation",
          "Fourier Representation of the Dirac Delta Distribution",
          "Continuous Fourier Transform Pair",
          "Shift, Scaling & Differentiation",
          "Gaussian, Boxcar, and Exponential Pairs",
          "Dirac Delta Integral Identity",
          "Fourier Transform of a Gaussian (Completing the Square)",
          "FT-NMR Free-Induction Decay and Lorentzian Lineshapes",
          "Solving a 1D Screened Potential ODE via Fourier Transform"
        ]
      },
      {
        "id": "8-5",
        "chapterNumber": 8,
        "sectionCode": "8.5",
        "title": "Convolution Theorem, Plancherel's Theorem, and Heisenberg Uncertainty",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "8-4",
          "4-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "Spectrophotometry & Beer–Lambert",
            "context": "Instrumental slit-function convolution, Voigt (Gaussian * Lorentzian) profiles, and apodization windowing."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D",
            "context": "Position–momentum Fourier duality psi(x) <-> phi(p) and the Heisenberg uncertainty bound Delta x Delta p >= hbar/2."
          }
        ],
        "visualId": "fourier-convolution-uncertainty",
        "searchTerms": [
          "Compute convolutions (f * g)(t) = int_-∞^∞ f(τ)g(t - τ) dτ directly and verify commutativity, associativity, and broadening of support.",
          "Apply the Convolution Theorem F\\f * g\\ = f(ω)g(ω) and its dual windowing theorem F\\f· g\\ = 1/2π(f * g) to spectroscopy and apodization.",
          "Use Plancherel's inner-product identity to evaluate difficult squared-magnitude integrals in one line.",
          "Derive the Heisenberg–Gabor bandwidth uncertainty relation Δ x\\,Δ p ≥ ħ/2 (and Δν\\,Δ t ≥ 1/4π) and show Gaussians uniquely achieve equality.",
          "Convolution Integral and the Dual Convolution Theorems",
          "Plancherel's Theorem and Spectral Power",
          "Fourier Duality and the Heisenberg Uncertainty Principle",
          "Convolution & Fourier Convolution Theorem",
          "Plancherel's Theorem",
          "Broadening Addition Laws",
          "Heisenberg / Bandwidth Uncertainty",
          "Self-Convolution of a Boxcar Slit Function (Π * Π → Triangle)",
          "Gaussian Convolution Broadening (Variances Add!)",
          "Evaluating Tough Improper Integrals via Plancherel's Theorem"
        ]
      }
    ]
  },
  {
    "number": 9,
    "title": "Ordinary Differential Equations",
    "subtitle": "First-order integrating factors, Wronskians, harmonic oscillators, driven resonance, Laplace transforms, coupled linear systems, and Runge–Kutta numerical methods.",
    "sections": [
      {
        "id": "9-1",
        "chapterNumber": 9,
        "sectionCode": "9.1",
        "title": "First-Order Separable, Exact, and Linear Integrating-Factor ODEs",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "4-2",
          "5-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "First-order, second-order, logistic autocatalytic, and consecutive A -> B -> C rate equations."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Separating and integrating the Clausius-Clapeyron differential equation dP/dT = Delta H_vap / (R T^2) * P."
          }
        ],
        "visualId": "ode-slope-integrating",
        "searchTerms": [
          "Interpret first-order initial-value problems y' = f(t, y) geometrically via direction fields and state the Picard–Lindelöf local existence/uniqueness conditions.",
          "Solve separable, homogeneous (y/x), and Bernoulli (y' + p(x)y = q(x)y^n) differential equations cleanly.",
          "Compute the linear integrating factor μ(t) = exp\\!(int p(t) dt) to solve y' + p(t)y = q(t) for arbitrary rate forcing.",
          "Test for exactness ∂ M/∂ y = ∂ N/∂ x and construct integrating factors μ(x) or μ(y) when an equation is inexact.",
          "Direction Fields, Uniqueness, and Separable Equations",
          "Linear First-Order ODEs and the Integrating Factor",
          "Exact Equations, Integrating Multipliers, and Bernoulli Substitutions",
          "Linear First-Order Integrating Factor",
          "Exactness Criterion & Potential",
          "Bernoulli & Homogeneous Substitutions",
          "Consecutive First-Order Reaction A xrightarrowk_1 B xrightarrowk_2 C",
          "Logistic Autocatalysis via Partial Fractions (and Bernoulli Check)",
          "Making an Inexact Differential Equation Exact"
        ]
      },
      {
        "id": "9-2",
        "chapterNumber": 9,
        "sectionCode": "9.2",
        "title": "Second-Order Linear Homogeneous ODEs, Wronskian, Damping, and Cauchy–Euler Equations",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "9-1",
          "2-2",
          "3-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Vibrations",
            "context": "Harmonic approximation V(x) ~ k x^2 / 2 yielding natural frequency omega_0 = sqrt(k/mu) and damped bond relaxation."
          },
          {
            "pageId": "particle-box",
            "label": "Particle in a 1D/2D Box",
            "context": "Solving the 1D time-independent Schrödinger ODE psi'' + k^2 psi = 0 and quantum tunneling evanescence psi'' - kappa^2 psi = 0."
          }
        ],
        "visualId": "ode-damping-phase",
        "searchTerms": [
          "Apply superposition and test whether \\y_1, y_2\\ forms a fundamental solution set using the Wronskian W(y_1, y_2) and Abel's identity.",
          "Find a second linearly independent solution y_2(x) = u(x)y_1(x) via Reduction of Order (critical for repeated roots and Frobenius ODEs).",
          "Solve constant-coefficient homogeneous ODEs ay'' + by' + cy = 0 and classify Undamped, Underdamped, Critically Damped, and Overdamped oscillator dynamics.",
          "Solve Cauchy–Euler (equidimensional) equations x² y'' + α x y' + β y = 0 using trial powers y = x^r and logarithmic transforms.",
          "Fundamental Solution Sets, Wronskian, and Abel's Identity",
          "Reduction of Order (Building a Second Solution)",
          "Constant Coefficients, Damping Regimes, and Cauchy–Euler ODEs",
          "Wronskian & Abel's Identity",
          "Reduction of Order Formula",
          "Damping Regimes (y'' + 2zetaomega_0 y' + omega_0² y = 0)",
          "Cauchy–Euler Indicial Equation",
          "Critical vs. Underdamped Vibrational Relaxation",
          "Reduction of Order on a Bessel-Type / Variable-Coefficient ODE",
          "Cauchy–Euler Radial Equation for a Spherical Potential"
        ]
      },
      {
        "id": "9-3",
        "chapterNumber": 9,
        "sectionCode": "9.3",
        "title": "Nonhomogeneous Equations: Undetermined Coefficients, Variation of Parameters, and Driven Resonance",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "9-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "Spectrophotometry & Beer–Lambert",
            "context": "Lorentz oscillator model of bound molecular electrons driven by monochromatic electromagnetic radiation."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Vibrations",
            "context": "Infrared vibrational excitation driven at the bond frequency omega_0 and resonance linewidth / Q-factor."
          }
        ],
        "visualId": "ode-driven-resonance",
        "searchTerms": [
          "Solve y'' + p(x)y' + q(x)y = g(x) via superposition y = y_h + y_p, separating the transient homogeneous decay from the particular driven response.",
          "Construct trial particular solutions y_p via Undetermined Coefficients, including the resonance multiplicity factor x^s when forcing overlaps y_h.",
          "Apply Variation of Parameters using the Wronskian (u_1' = -y_2 g/W, u_2' = y_1 g/W) to solve arbitrary forcing functions and variable-coefficient ODEs.",
          "Analyze driven harmonic resonance y'' + 2ζomega_0 y' + omega_0² y = (F_0/m)cos(ω t): amplitude magnification M(ω/omega_0), phase lag δ, quality factor Q, and beats.",
          "Superposition and the Method of Undetermined Coefficients",
          "Variation of Parameters (General Forcing via the Wronskian)",
          "Driven Damped Oscillations, Beats, and Spectral Resonance",
          "Variation of Parameters",
          "Driven Damped Steady Response",
          "Resonance Modification Rule",
          "Undetermined Coefficients with Multiplicity Resonance",
          "Variation of Parameters on y'' + y = sec x",
          "Beats and Pure Resonance in an Undamped Bond Oscillator"
        ]
      },
      {
        "id": "9-4",
        "chapterNumber": 9,
        "sectionCode": "9.4",
        "title": "Laplace Transforms, Step and Impulse Forcing, and Transfer Functions",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "9-2",
          "9-3",
          "4-3",
          "8-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Solving multi-step reaction networks A -> B -> C algebraically in Laplace s-space without guessing particular forms."
          },
          {
            "pageId": "spectrophotometry",
            "label": "Spectrophotometry & Beer–Lambert",
            "context": "Instrument impulse-response transfer functions H(s) and exponential relaxation time constants."
          }
        ],
        "visualId": "ode-laplace-poles",
        "searchTerms": [
          "Compute Laplace transforms L\\f\\(s) = int_0^∞ f(t)e^-st dt and invert rational functions via partial fractions and completing the square.",
          "Apply the derivative laws L\\y'\\ = sY(s) - y(0) and L\\y''\\ = s² Y(s) - sy(0) - y'(0) to turn initial-value ODEs directly into algebra.",
          "Use the s-shifting theorem (e^atf(t)), time-shifting Heaviside step theorem (u_c(t)f(t-c)), and Dirac delta transform L\\δ(t - c)\\ = e^-cs for piecewise and pulsed forcing.",
          "Apply the Laplace Convolution Theorem L\\f * g\\ = F(s)G(s) to interpret transfer functions H(s) = Y(s)/G(s) and s-plane pole stability.",
          "Definition, Core Pairs, and Derivative Initial-Value Rules",
          "Shifting Theorems, Heaviside Steps, and Dirac Delta Impulses",
          "Causal Convolution, Transfer Functions, and Pole Stability",
          "Laplace Derivative Rules",
          "First & Second Shifting Theorems",
          "Dirac Impulse & Causal Convolution",
          "Solving a Damped IVP with Completing the Square",
          "Piecewise Step & Impulse Forcing in a Relaxing Oscillator",
          "Solving Consecutive Kinetics A → B → C Algebraically in s-Space"
        ]
      },
      {
        "id": "9-5",
        "chapterNumber": 9,
        "sectionCode": "9.5",
        "title": "Linear ODE Systems, Matrix Exponentials, and Phase-Plane Stability",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "9-2",
          "3-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Coupled reversible reactions A <-> B <-> C diagonalized into chemical relaxation eigenmodes with lifetimes tau_k = -1/lambda_k."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Phase Diagrams",
            "context": "Jacobian linearization around chemical/thermal steady states to diagnose stable sinks vs. oscillatory instabilities."
          }
        ],
        "visualId": "ode-systems-phase-plane",
        "searchTerms": [
          "Convert higher-order linear ODEs and coupled chemical rate networks into first-order matrix systems x'(t) = Ax(t) + g(t).",
          "Solve x' = Ax across distinct real eigenvalues, complex conjugate pairs (α ± iβ), and repeated defective eigenvalues using generalized eigenvectors.",
          "Construct the fundamental matrix Φ(t) and matrix exponential e^At = Φ(t)Φ^-1(0) to solve both IVPs and nonhomogeneous systems via variation of parameters.",
          "Classify 2D equilibrium stability (nodes, saddles, spirals, centers) via the trace–determinant (τ–Δ) diagram and linearize nonlinear systems at fixed points via the Jacobian matrix.",
          "Eigenvalue–Eigenvector Solutions and Generalized Eigenvectors",
          "Fundamental Matrix, Matrix Exponential e^At, and Forced Systems",
          "Trace–Determinant Phase Plane and Nonlinear Jacobian Linearization",
          "Matrix Exponential & Fundamental Matrix",
          "Defective Repeated Eigenvalue Solution",
          "2D Trace–Determinant Classification",
          "Temperature-Jump Relaxation in Reversible Isomerization A rightleftharpoons B",
          "Complex Spiral System and Defective Generalized Eigenvector",
          "Jacobian Linearization of Nonlinear Competition / Autocatalysis"
        ]
      },
      {
        "id": "9-6",
        "chapterNumber": 9,
        "sectionCode": "9.6",
        "title": "Numerical ODE Integrators: Euler, Taylor, and Runge–Kutta Methods",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "9-1",
          "9-5",
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Chemical Kinetics Lab",
            "context": "Time-marching nonlinear Michaelis–Menten, autocatalytic, and stiff radical-chain rate laws with RK4 and adaptive step control."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Morse Potential & Anharmonic Vibrations",
            "context": "Numerical integration of anharmonic bond trajectories where closed-form elementary solutions do not exist."
          }
        ],
        "visualId": "ode-runge-kutta",
        "searchTerms": [
          "Distinguish local truncation error (LTE) from global truncation error (GTE) and explain why Forward Euler is O(h) globally despite O(h²) local Taylor error.",
          "Derive second-order Runge–Kutta schemes (Heun's method and Midpoint method) by matching Taylor expansions without computing analytical partial derivatives of f(t,y).",
          "Execute the Classical Fourth-Order Runge–Kutta (RK4) four-stage algorithm on both scalar ODEs and coupled vector systems y' = f(t,y).",
          "Evaluate numerical stability regions on y' = λ y (z = hλ), recognize chemical stiffness, and understand adaptive embedded RK45 error control.",
          "Euler's Method, Taylor Series, and Local vs. Global Truncation Error",
          "Second-Order RK2 (Heun & Midpoint) and Classical RK4",
          "Vector RK4 for Systems, Adaptive Step Control, and Chemical Stiffness",
          "Classical Fourth-Order Runge–Kutta (RK4)",
          "Second-Order RK2 (Heun & Midpoint)",
          "Linear Stability Thresholds (z = hlambda)",
          "Comparing Euler, Heun (RK2), and Classical RK4 on a Linear IVP",
          "Vector RK4 Step on a Harmonic Oscillator y'' + y = 0",
          "Deriving the RK2 Parameter Family & Stiff Stability Step Limit"
        ]
      }
    ]
  },
  {
    "number": 10,
    "title": "Calculus of Variations",
    "subtitle": "Functionals, Euler–Lagrange equations, constraints, Lagrangian mechanics, and Rayleigh–Ritz quantum bounds.",
    "sections": [
      {
        "id": "10-1",
        "chapterNumber": 10,
        "sectionCode": "10.1",
        "title": "Functionals, First Variation, and the Euler–Lagrange Equation",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "5-4",
          "9-2"
        ],
        "visualId": "var-euler-lagrange",
        "searchTerms": [
          "Distinguish functions of points from functionals of paths J[y] = int_x_1^x_2 F(x, y, y') dx and compute the first variation δ J.",
          "Derive the Euler–Lagrange equation from δ J = 0 using integration by parts and the Fundamental Lemma of the Calculus of Variations.",
          "Use the y-absent first integral and the Beltrami identity (x-absent first integral) to solve classical variational problems such as the catenoid, brachistochrone, and Fermat optical rays.",
          "Functionals, First Variation, and the Euler–Lagrange Equation",
          "Total vs. Partial Derivatives and Natural Boundary Conditions",
          "Cyclic Variables and the Beltrami Identity",
          "Euler–Lagrange Equation",
          "Cyclic Dependent Variable Integral",
          "Beltrami Identity",
          "Minimum Surface of Revolution (The Catenoid)",
          "The Brachistochrone Problem (Curve of Fastest Descent)",
          "Fermat Optical Refraction and Free-Endpoint Natural Conditions"
        ]
      },
      {
        "id": "10-2",
        "chapterNumber": 10,
        "sectionCode": "10.2",
        "title": "Constrained Variations, Isoperimetric Problems, Higher Derivatives, and Transversality",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "10-1",
          "5-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamics & Statistical Equilibrium",
            "context": "Constrained maximization of statistical entropy yields the canonical Boltzmann distribution."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Anharmonic Potential & Vibrations",
            "context": "Curvature-dependent bending energy functionals govern polymer persistence length."
          }
        ],
        "visualId": "var-isoperimetric",
        "searchTerms": [
          "Solve isoperimetric variational problems subject to fixed integral constraints via Lagrange multipliers F^* = F + λ G.",
          "Derive and apply the Euler–Poisson equation for functionals containing second derivatives F(x, y, y', y''), such as elastic beams and semi-flexible polymers.",
          "Handle moving-boundary variational problems using the transversality condition [F + (φ' - y')F_y']_x_2 = 0.",
          "Isoperimetric Problems and Pointwise vs. Integral Constraints",
          "Higher-Order Derivatives: The Euler–Poisson Equation",
          "Variable Endpoints and the Transversality Condition",
          "Isoperimetric Euler–Lagrange Rule",
          "Euler–Poisson Equation (Order 2)",
          "Variable-Endpoint Transversality",
          "Dido's Isoperimetric Area Problem",
          "Maximum-Entropy Derivation of the Boltzmann Distribution",
          "Euler–Poisson Cantilever Beam & Orthogonal Transversality"
        ]
      },
      {
        "id": "10-3",
        "chapterNumber": 10,
        "sectionCode": "10.3",
        "title": "Lagrangian Mechanics, Generalized Coordinates, and Hamilton's Principle",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "10-1",
          "9-5"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Molecular Potential Energy Curves",
            "context": "Vibrational normal modes and effective centrifugal potentials govern diatomic spectroscopy."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Spherical Coordinates & Angular Momentum",
            "context": "Legendre-transformed spherical Hamiltonians match the exact form of atomic quantum operators."
          }
        ],
        "visualId": "var-hamilton-lagrange",
        "searchTerms": [
          "Formulate Newton's equations in arbitrary generalized coordinates q_i via Hamilton's Principle δ S = δ int_t_1^t_2 (T - V) dt = 0.",
          "Identify cyclic coordinates and derive conserved conjugate momenta p_i = ∂ L/partialq_i and the Jacobi energy integral.",
          "Perform the Legendre transformation from the Lagrangian L(q, q, t) to the Hamiltonian H(q, p, t) and write Hamilton's canonical equations.",
          "Generalized Coordinates and Hamilton's Principle",
          "Conjugate Momenta, Cyclic Coordinates, and Energy Conservation",
          "The Legendre Transform and Hamilton's Canonical Equations",
          "Hamilton's Principle & Lagrange Equations",
          "Legendre Transform to Hamiltonian",
          "Hamilton's Canonical Equations",
          "Planar Central-Force Motion and the Centrifugal Barrier",
          "Normal Modes of Coupled Molecular Oscillators",
          "Spherical Polar Legendre Transformation"
        ]
      },
      {
        "id": "10-4",
        "chapterNumber": 10,
        "sectionCode": "10.4",
        "title": "Rayleigh–Ritz Variational Method and Quantum Ground-State Bounds",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "10-1",
          "3-4",
          "4-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Particle in a 1D Box",
            "context": "Comparing simple polynomial trial wavefunctions against exact standing-wave eigenstates."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals & Screening",
            "context": "Variational optimization of effective nuclear charge Z_eff in multi-electron atoms."
          },
          {
            "pageId": "huckel-mo",
            "label": "Hückel Molecular Orbitals",
            "context": "Linear LCAO basis expansions yield the generalized secular matrix problem Hc = ESc."
          }
        ],
        "visualId": "var-rayleigh-ritz",
        "searchTerms": [
          "Prove the Variational Theorem E[ψ] ≥ E_0 and show that first-order errors δ in a wavefunction produce only O(δ²) errors in energy.",
          "Minimize nonlinear Rayleigh quotients E(α) = ⟨ psi_α | H | psi_α ⟩ / ⟨ psi_α | psi_α ⟩ to extract optimal physical parameters such as Helium nuclear screening.",
          "Derive and solve the generalized linear Rayleigh–Ritz matrix eigenvalue equation Hc = ESc for molecular orbital expansions.",
          "The Variational Theorem and Second-Order Energy Stationarity",
          "Schrödinger Equation as an Isoperimetric Variational Problem",
          "Nonlinear Trial Optimization vs. Linear Rayleigh–Ritz Secular Equations",
          "Variational Theorem (Rayleigh Quotient)",
          "Linear Rayleigh–Ritz Secular Equation",
          "Kinetic Integration-by-Parts Identity",
          "1D Particle in a Box via a Polynomial Trial Function",
          "Variational Nuclear Screening in the Helium Atom",
          "2× 2 Linear Rayleigh–Ritz Secular Equation for H_2^+"
        ]
      }
    ]
  },
  {
    "number": 11,
    "title": "Tensor Analysis",
    "subtitle": "Index notation, Cartesian transformations, general metrics, covariant derivatives, and curved-space tensors.",
    "sections": [
      {
        "id": "11-1",
        "chapterNumber": 11,
        "sectionCode": "11.1",
        "title": "Index Notation, Einstein Summation, Kronecker Delta, and Levi-Civita Symbol",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "3-4",
          "7-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals & Angular Momentum",
            "context": "Compact derivation of spherical-harmonic angular momentum commutators [L_i, L_j] = i*hbar*epsilon_{ijk} L_k."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "Molecular Orbitals & Symmetry",
            "context": "Orthogonal projections, antisymmetric fermion determinants, and spin-orbit cross-product couplings."
          }
        ],
        "visualId": "tensor-index-notation",
        "searchTerms": [
          "Distinguish free indices from summed dummy indices and enforce index balance across tensor equations.",
          "Decompose any rank-2 array into orthogonal symmetric and antisymmetric parts and prove S_ijA_ij = 0.",
          "Express dot products, cross products, and 3× 3 determinants using delta_ij and varepsilon_ijk.",
          "Apply the ε-δ contraction identity to prove multi-cross vector and operator identities rapidly.",
          "Einstein Summation Convention, Index Discipline, and Kronecker Delta",
          "The Levi-Civita Symbol, Cross Products, and Determinants",
          "Contracted Epsilon–Delta Identities and Operator Proofs",
          "Kronecker Delta Properties",
          "Symmetric–Antisymmetric Decomposition",
          "Contracted Epsilon–Delta Identities",
          "Deriving the BAC-CAB and Jacobi Vector Identities via Index Contraction",
          "Velocity-Gradient Decomposition into Strain Rate and Vorticity",
          "Curl-of-Curl Identity and Quantum Angular Momentum Commutator"
        ]
      },
      {
        "id": "11-2",
        "chapterNumber": 11,
        "sectionCode": "11.2",
        "title": "Cartesian Tensors, Coordinate Rotations, and Physical Tensor Fields",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "11-1",
          "3-2",
          "3-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Molecular Geometry & Quadrupoles",
            "context": "Moment-of-inertia principal axes for rotational spectroscopy and traceless electric quadrupole tensors."
          },
          {
            "pageId": "crystal-field",
            "label": "Crystal Field & Anisotropy",
            "context": "Rotating anisotropic polarizability, g-tensors, and crystal susceptibility tensors to principal frames."
          }
        ],
        "visualId": "tensor-cartesian-transform",
        "searchTerms": [
          "Write the orthogonal rotation matrix R and the rank-r Cartesian tensor transformation law.",
          "Use the Quotient Theorem to establish whether an empirical constitutive matrix is genuinely a Cartesian tensor.",
          "Distinguish proper tensors from pseudotensors under improper reflections (det R = -1) and classify isotropic tensors up to rank 4.",
          "Construct and diagonalize molecular polarizability, moment-of-inertia, and traceless quadrupole tensors.",
          "Orthogonal Coordinate Rotations and Rank-r Transformation Laws",
          "Quotient Theorem, Pseudotensors, and Isotropic Tensors",
          "Physical Rank-2 Tensors in Chemistry and Principal-Axis Diagonalization",
          "Rank-r Cartesian Tensor Transformation",
          "Proper vs. Improper Levi-Civita Rule",
          "Isotropic Rank-4 Tensor & Molecular Quadrupole",
          "Inertia Tensor of a Planar Bent Triatomic Molecule and Rotation",
          "Diagonalizing an Anisotropic Molecular Polarizability Tensor",
          "Quotient Theorem Proof and Pseudotensor Behavior Under Inversion"
        ]
      },
      {
        "id": "11-3",
        "chapterNumber": 11,
        "sectionCode": "11.3",
        "title": "General Coordinates, Metric Tensor, Covariant and Contravariant Components",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "11-2",
          "7-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "crystal-field",
            "label": "Crystal Lattices & Reciprocal Space",
            "context": "Direct vs. reciprocal lattice bases in monoclinic/triclinic unit cells and X-ray Bragg plane d-spacings."
          },
          {
            "pageId": "molecular-geometry",
            "label": "Internal Coordinates & Vibrations",
            "context": "Non-orthogonal bond-stretch and valence-angle coordinates in Wilson G-matrix vibrational analysis."
          }
        ],
        "visualId": "tensor-general-metric",
        "searchTerms": [
          "Construct the tangent covariant basis e_i = partialr/∂ q^i and dual reciprocal contravariant basis e^i = ∇ q^i.",
          "Distinguish contravariant (v^i) from covariant (omega_i) transformation laws under general invertible coordinate maps.",
          "Compute the metric tensor g_ij = e_icdote_j, its inverse g^ij, and the volume factor √(g).",
          "Raise and lower indices with g^ij and g_ij, and calculate real-space distances and Bragg d_hkl spacings in skewed crystal lattices.",
          "Covariant Tangent Basis, Reciprocal Dual Basis, and General Transformations",
          "The Metric Tensor, Raising and Lowering Indices, and Volume Elements",
          "Non-Orthogonal Crystal Unit Cells and Reciprocal Bragg Spacing",
          "Dual Bases & Biorthogonality",
          "General Contravariant & Covariant Transformations",
          "Metric Tensor, Index Raising/Lowering, and Volume",
          "Monoclinic Crystal Metric Tensor and Bragg d-Spacing",
          "Spherical Coordinates: Metric, Volume Element, and Coordinate vs. Physical Components",
          "Index Lowering and Raising in a Skewed 2D Basis"
        ]
      },
      {
        "id": "11-4",
        "chapterNumber": 11,
        "sectionCode": "11.4",
        "title": "Christoffel Symbols, Covariant Differentiation, and Curved-Space Tensors",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "11-3",
          "7-4",
          "10-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Spherical Laplacian & Orbitals",
            "context": "Deriving the spherical Laplace-Beltrami operator and angular momentum eigenvalue equation cleanly via Voss-Weyl."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Thermodynamic Geometry & Curvature",
            "context": "Curved state-space metrics (Ruppeiner geometry) where intrinsic curvature measures intermolecular interactions."
          }
        ],
        "visualId": "tensor-covariant-derivative",
        "searchTerms": [
          "Derive the Christoffel symbols Γ^k_ij both from metric partial derivatives and as an Euler–Lagrange shortcut from L = 1/2g_ijq^iq^j.",
          "Compute covariant derivatives nabla_j v^i and nabla_j omega_i and verify Ricci's metric-compatibility theorem nabla_k g_ij = 0.",
          "Apply the Voss–Weyl contracted identity to write coordinate-free divergence and Laplace–Beltrami operators in any coordinate system.",
          "Distinguish flat-space curvilinear coordinates (R^l_ ijk = 0) from intrinsically curved manifolds (S², K = 1/R²) via covariant commutators and parallel-transport holonomy.",
          "Basis Derivatives, Christoffel Symbols, and the Geodesic Equation",
          "Covariant Differentiation, Metric Compatibility, and Acceleration",
          "Voss–Weyl Divergence, Laplace–Beltrami Operator, and Intrinsic Curvature",
          "Christoffel Symbols from Metric",
          "Covariant Derivatives & Ricci Theorem",
          "Voss–Weyl Divergence & Laplace–Beltrami",
          "Riemann Curvature Tensor",
          "Polar Christoffel Symbols, Acceleration, and Exact Covariant Cancellation",
          "Spherical Laplace–Beltrami Operator via the Voss–Weyl Identity",
          "Christoffel Symbols, Geodesics, and Gaussian Curvature of a Sphere"
        ]
      }
    ]
  },
  {
    "number": 12,
    "title": "Special Functions",
    "subtitle": "Gamma, Beta, Elliptic, Error, Incomplete Gamma functions, Stirling asymptotics, and Planck polylogarithms.",
    "sections": [
      {
        "id": "12-1",
        "chapterNumber": 12,
        "sectionCode": "12.1",
        "title": "The Gamma Function, Factorial Extension, and Reflection Identities",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "4-3",
          "6-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals & Radial Expectation Values",
            "context": "Closed-form evaluation of Slater-type and hydrogenic radial overlap and expectation integrals <r^k>."
          },
          {
            "pageId": "slater-shielding",
            "label": "Slater Shielding & Effective Nuclear Charge",
            "context": "Normalizing nodeless Slater radial orbitals r^{n*-1} exp(-zeta r) across principal shells."
          }
        ],
        "visualId": "spec-gamma-factorial",
        "searchTerms": [
          "Define Γ(p) via Euler's integral for Re p > 0 and prove the shift recursion Γ(p+1) = pΓ(p).",
          "Extend Γ(p) analytically to negative non-integer values and locate its simple poles at 0, -1, -2, dots.",
          "Evaluate Gaussian and half-integer integrals using Γ\\!(1/2) = √(π) and Γ\\!(n + 1/2).",
          "Apply Euler's reflection formula, Legendre's duplication formula, and the digamma function ψ(z).",
          "Euler's Integral, Factorial Shift, and Analytic Continuation",
          "Half-Integer Values via the Gaussian Integral",
          "Euler Reflection, Legendre Duplication, and the Digamma Function",
          "Euler Gamma Integral & Factorial Recursion",
          "Half-Integer Values & Reflection",
          "Duplication & Digamma Function",
          "Half-Integer Gamma Evaluations and Generalized Gaussian Moments",
          "Slater 3s Radial Normalization and Expectation Values ⟨ r^k ⟩",
          "Reflection Values and Pole Residues of Γ(z)"
        ]
      },
      {
        "id": "12-2",
        "chapterNumber": 12,
        "sectionCode": "12.2",
        "title": "The Beta Function, Euler Integrals, and Elliptic Integrals",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "12-1",
          "4-3",
          "6-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "molecular-geometry",
            "label": "Large-Amplitude Vibrations & Ring Perimeters",
            "context": "Exact nonlinear oscillation periods for hindered internal rotors and eccentric orbital/ring geometries via K(k) and E(k)."
          },
          {
            "pageId": "thermodynamics-phase",
            "label": "Statistical Partition & Phase-Space Integrals",
            "context": "Evaluating algebraic polynomial-root and trigonometric phase-space normalization integrals via B(p, q)."
          }
        ],
        "visualId": "spec-beta-elliptic",
        "searchTerms": [
          "Convert finite [0,1], trigonometric [0,π/2], and rational [0,∞) integrals into Euler's Beta function B(p,q).",
          "Derive and apply the fundamental identity B(p,q) = Γ(p)Γ(q)/Γ(p+q) and Wallis trigonometric formulas.",
          "Evaluate complete elliptic integrals of the first and second kind, K(k) and E(k), via hypergeometric series and AGM iteration.",
          "Compute exact large-amplitude nonlinear pendulum periods and ellipse arc lengths using K(k) and E(k).",
          "Euler Beta Integral, Equivalent Forms, and Connection to Gamma",
          "Complete Elliptic Integrals K(k) and E(k)",
          "Euler Beta Function & Equivalent Forms",
          "Beta–Gamma Identity",
          "Complete Elliptic Integrals",
          "Deriving B(p, q) = Γ(p)Γ(q)/Γ(p + q) via Polar Coordinates",
          "Trigonometric and Rational Integrals via the Beta Function",
          "Exact Large-Amplitude Period of a Planar Pendulum"
        ]
      },
      {
        "id": "12-3",
        "chapterNumber": 12,
        "sectionCode": "12.3",
        "title": "Error Function, Incomplete Gamma Functions, and Exponential Integrals",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "12-1",
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "kinetics-lab",
            "label": "Fickian Diffusion & Electrochemical Transients",
            "context": "Solving 1D semi-infinite diffusion c(x,t) = c_0 erfc(x / sqrt(4Dt)) in Cottrell electrochemistry and catalysis."
          },
          {
            "pageId": "gas-laws",
            "label": "Maxwell–Boltzmann Speed & Energy Distributions",
            "context": "Calculating the exact fraction of gas molecules exceeding activation threshold E_a via incomplete Gamma / erfc."
          }
        ],
        "visualId": "spec-erf-incomplete",
        "searchTerms": [
          "Define erf(x) and erfc(x) and evaluate Gaussian probability and semi-infinite diffusion profiles.",
          "Contrast the everywhere-convergent Maclaurin series of erf(x) against the divergent-yet-accurate large-x asymptotic expansion of erfc(x).",
          "Decompose Γ(s) into lower γ(s,x) and upper Γ(s,x) incomplete Gamma functions and relate integer cases to Poisson tails.",
          "Use exponential integrals E_1(x) and E_n(x) for radiative attenuation and molecular Coulomb overlap integrals.",
          "Error Function, Complementary Error Function, and Power vs. Asymptotic Series",
          "Lower and Upper Incomplete Gamma Functions and Poisson Tails",
          "Exponential Integrals E_1(x) and E_n(x)",
          "Error Function & Complementary Form",
          "Incomplete Gamma Split & Poisson Link",
          "Exponential Integrals",
          "Small-x Series vs. Large-x Asymptotic Integration by Parts for erf and erfc",
          "Semi-Infinite Fickian Diffusion Profile via Similarity Variable",
          "Maxwell–Boltzmann Fraction Above Activation Energy E_a"
        ]
      },
      {
        "id": "12-4",
        "chapterNumber": 12,
        "sectionCode": "12.4",
        "title": "Stirling's Asymptotic Formula, Laplace's Method, and Polylogarithms",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "12-1",
          "4-3",
          "1-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Boltzmann Entropy, Mixing & Sackur–Tetrode",
            "context": "Deriving Gibbs mixing entropy and ideal-gas statistical thermodynamics from microstate multiplicity ln(N!)."
          },
          {
            "pageId": "calorimetry",
            "label": "Debye Heat Capacity & Blackbody Radiation",
            "context": "Evaluating Bose–Einstein and Fermi–Dirac lattice heat capacity integrals via Gamma(s)*zeta(s)."
          }
        ],
        "visualId": "spec-stirling-laplace",
        "searchTerms": [
          "Explain the difference between convergent series and asymptotic expansions (sim) with optimal truncation.",
          "Apply Laplace's method to evaluate sharply peaked integrals int g(t)e^N f(t) dt around a stationary interior or boundary maximum.",
          "Derive Stirling's asymptotic formula N! sim √(2π N)(N/e)^N and its statistical mechanics approximation ln N! ≈ Nln N - N.",
          "Evaluate Bose–Einstein and Fermi–Dirac thermodynamic integrals using polylogarithms Li_s(z) and Riemann zeta values.",
          "Asymptotic Series and Laplace's Saddle Approximation",
          "Deriving Stirling's Formula and Statistical Entropy",
          "Polylogarithms, Riemann Zeta, and Quantum Statistical Integrals",
          "Laplace's Interior Saddle Formula",
          "Stirling's Asymptotic Formula",
          "Bose–Einstein & Fermi–Dirac Polylogarithms",
          "Applying Laplace's Method to a Peaked Integral",
          "Boltzmann Microstates and Entropy of Ideal Mixing via Stirling",
          "Evaluating Blackbody Bose and Degenerate Fermi Integrals"
        ]
      }
    ]
  },
  {
    "number": 13,
    "title": "Series Solutions of Differential Equations",
    "subtitle": "Ordinary points, Frobenius expansions, Hermite, Legendre, Laguerre & Bessel eigenfunctions, and Sturm–Liouville theory.",
    "sections": [
      {
        "id": "13-1",
        "chapterNumber": 13,
        "sectionCode": "13.1",
        "title": "Ordinary Points, Power Series Solutions, and Hermite Polynomials",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "1-4",
          "9-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Molecular Vibrations & Harmonic Limit",
            "context": "Harmonic-oscillator Hermite eigenfunctions, zero-point energy, and vibrational dipole selection rules."
          },
          {
            "pageId": "particle-box",
            "label": "Quantum Wavefunctions & Nodes",
            "context": "Comparing Hermite–Gaussian bound states and zero-point confinement with square-well modes."
          }
        ],
        "visualId": "series-frobenius-hermite",
        "searchTerms": [
          "Classify ordinary points versus singular points for second-order linear ODEs and predict the guaranteed radius of convergence R via Fuchs' theorem.",
          "Construct power series solutions around an ordinary point x_0 by shifting summation indices and solving the resulting recurrence relation.",
          "Derive Hermite's equation y'' - 2x y' + 2ν y = 0 from the quantum harmonic oscillator and show why normalizability forces ν = n in mathbbZ_≥ 0.",
          "Compute H_n(x), ladder identities, and expectation values ⟨ x² rangle_n using Rodrigues' formula, the generating function, and weighted orthogonality.",
          "Ordinary Points and Fuchs' Convergence Theorem",
          "From the Quantum Harmonic Oscillator to Hermite’s Equation",
          "Hermite Polynomials, Rodrigues' Formula, and Generating Function",
          "Hermite's ODE & QHO Energies",
          "Rodrigues' Formula & Generating Function",
          "Hermite Ladder Identities & Orthogonality",
          "Power Series Solution of Airy's Equation y'' - x y = 0",
          "Hermite Orthogonality and Ladder Identities via g(x, t) = e^2xt - t²",
          "Selection Rule Δ n = ± 1 and the Quantum Virial Theorem"
        ]
      },
      {
        "id": "13-2",
        "chapterNumber": 13,
        "sectionCode": "13.2",
        "title": "Regular Singular Points and the Method of Frobenius",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "13-1",
          "9-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals near the Nucleus",
            "context": "Centrifugal barrier indicial roots r = l and r = -l-1 governing s, p, d, f orbital behavior at r -> 0."
          },
          {
            "pageId": "rydberg-spectroscopy",
            "label": "Hydrogenic Bound States",
            "context": "Radial wavefunction regularity at the Coulomb singularity r = 0."
          }
        ],
        "visualId": "series-frobenius-indicial",
        "searchTerms": [
          "Distinguish regular singular points from irregular singular points (including at x = ∞ via t = 1/x).",
          "Derive and solve the indicial equation F(r) = r(r-1) + p_0 r + q_0 = 0 for a Frobenius ansatz y = x^r sum a_k x^k.",
          "Classify the second linearly independent solution across all three Frobenius cases (r_1 - r_2 notin mathbbZ, r_1 = r_2, and r_1 - r_2 in mathbbZ_>0).",
          "Compute the logarithmic second solution using .∂ y(x, r)/∂ r|_r = r_1 and apply Frobenius analysis to the 3D centrifugal barrier.",
          "Regular vs. Irregular Singular Points and the Indicial Equation",
          "Frobenius' Theorem: Three Cases for the Second Solution",
          "Physical Application: The 3D Centrifugal Barrier at r = 0",
          "Indicial Equation at x_0 = 0",
          "Frobenius Three Cases (r_1 ge r_2)",
          "3D Centrifugal Barrier Roots",
          "Case I Frobenius Solution of 2x y'' + (1 + x)y' - y = 0",
          "Case II Double Root (r_1 = r_2 = 0): Bessel J_0(x) and Logarithmic y_2(x)",
          "Case III (r_1 - r_2 = 1): Why Half-Integer Bessel ν = 1/2 Is Log-Free"
        ]
      },
      {
        "id": "13-3",
        "chapterNumber": 13,
        "sectionCode": "13.3",
        "title": "Legendre's Equation, Rodrigues' Formula, and Spherical Harmonics",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "13-1",
          "13-2",
          "7-5"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Atomic Orbitals 3D ($s, p, d, f$)",
            "context": "Angular eigenfunctions Y_l^m(theta, phi) shaping orbital lobes and nodal cones/planes."
          },
          {
            "pageId": "molecular-geometry",
            "label": "Multipole Electrostatics & Symmetry",
            "context": "Dipole, quadrupole, and octupole expansion of intermolecular potentials via P_l(cos gamma)."
          }
        ],
        "visualId": "series-legendre-harmonics",
        "searchTerms": [
          "Show how regularity at the poles x = cosθ = ± 1 truncates Legendre's series to P_l(x) and quantizes L² = ħ² l(l + 1).",
          "Derive P_l(x), Bonnet's recursion, and orthogonality int_-1^1 P_l P_l' dx = 2/2l+1delta_ll' from Rodrigues' formula and the generating function.",
          "Expand electrostatic potentials and smooth angular distributions into Legendre multipole series.",
          "Construct Associated Legendre functions P_l^|m|(x) and orthonormal spherical harmonics Y_l^m(θ,φ) (and real p, d orbitals).",
          "Legendre's Equation and Pole-Regularity Quantization",
          "Rodrigues' Formula, Generating Function, and Multipole Expansion",
          "Associated Legendre Functions and Spherical Harmonics Y_l^m(θ,φ)",
          "Legendre ODE & Rodrigues' Formula",
          "Generating Function & Multipole Expansion",
          "Spherical Harmonics (Condon–Shortley)",
          "Computing P_3(x) and Its Norm via Rodrigues' Formula",
          "Quadrupole Potential of CO_2-like Linear Charge Array",
          "Constructing Y_2^0, Y_2^± 1, and the Magic-Angle Nodal Cone"
        ]
      },
      {
        "id": "13-4",
        "chapterNumber": 13,
        "sectionCode": "13.4",
        "title": "Laguerre Polynomials, Hydrogen Radial States, and Bessel Functions",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "13-2",
          "12-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "Hydrogenic Radial Orbitals $R_{n\\ell}(r)$",
            "context": "Laguerre radial polynomials, n - l - 1 radial nodes, and 2s vs 2p core penetration."
          },
          {
            "pageId": "rydberg-spectroscopy",
            "label": "Rydberg Spectrum & Bohr Energy",
            "context": "Quantization of principal quantum number n = q + l + 1 from Laguerre series truncation."
          },
          {
            "pageId": "slater-shielding",
            "label": "Slater Screening & Radial Densities",
            "context": "Radial probability density r^2 |R_{nl}(r)|^2 and effective nuclear charge scaling."
          }
        ],
        "visualId": "series-laguerre-bessel",
        "searchTerms": [
          "Reduce the hydrogenic radial Schrödinger equation to the Associated Laguerre ODE by peeling off both r^l (ρ → 0) and e^-ρ/2 (ρ → ∞).",
          "Show how normalizability truncates the Laguerre series to q = n - l - 1 ≥ 0, deriving the Rydberg energy levels E_n ∝ -Z²/n².",
          "Construct L_q^k(ρ) and normalized radial orbitals R_nl(r), locate radial nodes, and evaluate ⟨ r^k ⟩ expectation values.",
          "Solve Bessel's ODE in cylindrical symmetry, express J_ν(x), Y_ν(x) via Frobenius series, and apply Bessel zeros to 2D circular confinement.",
          "The Hydrogenic Radial Equation and Associated Laguerre Polynomials",
          "Normalized Hydrogenic Orbitals and Radial Probabilities",
          "Bessel's Equation, J_ν(x), Y_ν(x), and Cylindrical Modes",
          "Associated Laguerre & Hydrogenic R_nell(r)",
          "Hydrogenic Expectation Values",
          "Bessel Series, Generating Function & Orthogonality",
          "Explicit 2s (R_20) and 3p (R_31) Orbitals and Radial Nodes",
          "Evaluating ⟨ r^-1 rangle_nl and Comparing 2s vs. 2p Core Penetration",
          "Quantum Disk / Circular Membrane Eigenmodes via J_m(alpha_mn r/R)"
        ]
      },
      {
        "id": "13-5",
        "chapterNumber": 13,
        "sectionCode": "13.5",
        "title": "Sturm–Liouville Theory, Self-Adjoint Operators, and Orthogonal Expansions",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "13-1",
          "13-3",
          "13-4",
          "8-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Self-Adjoint Quantum Hamiltonians",
            "context": "Guaranteeing real energy eigenvalues and orthogonal eigenfunctions in any bounded potential."
          },
          {
            "pageId": "atomic-orbitals",
            "label": "Complete Orbital Eigenbases",
            "context": "Hermite, Legendre, and Laguerre polynomials as singular Sturm-Liouville bases."
          },
          {
            "pageId": "huckel-mo",
            "label": "Generalized Basis Expansions",
            "context": "Expanding arbitrary states in orthogonal basis sets via Rayleigh-Ritz and Parseval completeness."
          }
        ],
        "visualId": "series-sturm-liouville",
        "searchTerms": [
          "Convert any second-order linear ODE a_2(x)y'' + a_1(x)y' + [a_0(x) + lambdaw(x)]y = 0 into self-adjoint Sturm–Liouville form via its integrating factor μ(x).",
          "Prove real eigenvalues and weighted orthogonality int_a^b w(x) y_n^*(x) y_m(x) dx = 0 directly from Lagrange's identity and boundary conditions.",
          "Expand arbitrary piecewise-smooth functions in generalized Fourier–Legendre or Fourier–Hermite series and evaluate convergence via Parseval's identity.",
          "Connect Sturm–Liouville operators to the variational Rayleigh quotient from Chapter 10.",
          "Self-Adjoint Form and the Integrating Factor",
          "Lagrange's Identity and the Three Sturm–Liouville Theorems",
          "Master Classification of Physical-Chemistry Eigenbases & Rayleigh Quotient",
          "Integrating Factor to Sturm–Liouville Form",
          "Weighted Orthogonality & Generalized Expansion",
          "Sturm–Liouville Rayleigh Quotient",
          "Finding the Weight Function of Chebyshev's Equation via μ(x)",
          "Generalized Fourier–Legendre Series & Parseval Check for sgn(x)",
          "Estimating the Ground Eigenvalue via the Sturm–Liouville Rayleigh Quotient"
        ]
      }
    ]
  },
  {
    "number": 14,
    "title": "Partial Differential Equations",
    "subtitle": "Characteristics, separation of variables in Cartesian, cylindrical & spherical geometries, integral transforms, and Green’s functions.",
    "sections": [
      {
        "id": "14-1",
        "chapterNumber": 14,
        "sectionCode": "14.1",
        "title": "Classification of PDEs, Characteristics, and D'Alembert's Wave Solution",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "5-2",
          "8-1",
          "9-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "Standing & Traveling Quantum Waves",
            "context": "Comparing free traveling wave propagation with reflected boundary standing waves."
          },
          {
            "pageId": "morse-oscillator",
            "label": "Acoustic & Bond Lattice Waves",
            "context": "Wave propagation speed, characteristic cones, and boundary reflection phases."
          }
        ],
        "visualId": "pde-characteristics-wave",
        "searchTerms": [
          "Classify second-order linear PDEs A u_xx + 2B u_xy + C u_yy + cdots = 0 as hyperbolic, parabolic, or elliptic via the discriminant Δ = B² - AC.",
          "Transform hyperbolic and parabolic PDEs into canonical coordinates along characteristic curves.",
          "Apply D'Alembert's formula u(x,t) = 1/2bigl[f(x-ct) + f(x+ct)bigr] + 1/2cint_x-ct^x+ct g(s) ds and interpret domains of dependence.",
          "Solve semi-infinite wave reflections at fixed (Dirichlet, odd extension) and free (Neumann, even extension) boundaries.",
          "Classification of Second-Order Linear PDEs",
          "Method of Characteristics and D'Alembert's Formula",
          "Semi-Infinite Domain Reflections: Fixed vs. Free Ends",
          "Second-Order PDE Discriminant",
          "D'Alembert's Solution (u_tt = c² u_xx)",
          "Half-Line Reflections (x ge 0)",
          "Canonical Reduction of a Parabolic PDE u_xx + 4u_xy + 4u_yy = 0",
          "Exact D'Alembert Wave Packet with Nonzero Initial Velocity",
          "Inverted Reflection of a Triangular Pluck on a Fixed Half-String"
        ]
      },
      {
        "id": "14-2",
        "chapterNumber": 14,
        "sectionCode": "14.2",
        "title": "Diffusion, Heat Conduction, and Separation of Variables in Cartesian Geometry",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "14-1",
          "8-1",
          "8-2",
          "13-5"
        ],
        "chemistryConnections": [
          {
            "pageId": "particle-box",
            "label": "1D/2D/3D Particle in a Box",
            "context": "Separating spatial coordinates into Dirichlet standing waves and time-dependent phase evolution."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Reaction-Diffusion Relaxation",
            "context": "Exponential damping of higher spatial Fourier harmonics over characteristic diffusion time L^2/D."
          }
        ],
        "visualId": "pde-diffusion-cartesian",
        "searchTerms": [
          "Separate Fick's second law C_t = D C_xx and the Schrödinger equation iħPsi_t = HΨ into spatial Sturm–Liouville ODEs and first-order time ODEs.",
          "Handle inhomogeneous Dirichlet boundary conditions u(0,t)=T_1, u(L,t)=T_2 by subtracting the linear steady-state solution u_ss(x).",
          "Solve the 2D Laplace equation ∇² u = 0 on a rectangle [0,a]×[0,b] using trigonometric modes in one direction and hyperbolic sinh/cosh in the other.",
          "Prove uniqueness and stability of solutions to the heat/diffusion equation via the L² energy integral.",
          "Separation of Variables for Diffusion and Schrödinger Equations",
          "Inhomogeneous Boundaries via Steady-State Subtraction",
          "2D Laplace Equation on a Rectangle: Trigonometric + Hyperbolic Modes",
          "1D Diffusion Fourier Series (Dirichlet)",
          "1D Heat Equation with Insulated Ends (Neumann)",
          "2D Rectangular Laplace Basis",
          "1D Fick Diffusion with Unequal Reservoir Concentrations C_1, C_2",
          "2D Electrostatic Potential Inside a Rectangular Channel",
          "Quantum Wavepacket Oscillation in a 1D Box via TDSE Separation"
        ]
      },
      {
        "id": "14-3",
        "chapterNumber": 14,
        "sectionCode": "14.3",
        "title": "Cylindrical and Spherical PDEs: Laplace, Helmholtz, and Quantum Eigenmodes",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "13-3",
          "13-4",
          "14-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "atomic-orbitals",
            "label": "3D Central-Field Wavefunctions",
            "context": "Separating spherical Schrödinger PDEs into radial R_{nl}(r) and angular Y_l^m(theta, phi)."
          },
          {
            "pageId": "molecular-geometry",
            "label": "Dielectric Cavity & Onsager Solvation",
            "context": "Solving spherical Laplace boundary matching for a polarizable molecule inside a uniform field."
          }
        ],
        "visualId": "pde-cylindrical-spherical",
        "searchTerms": [
          "Solve Laplace's equation ∇² u = 0 inside and outside a 2D circular disk using polar harmonics r^± me^imφ and Poisson's integral formula.",
          "Solve cylindrical diffusion and Helmholtz vibration PDEs in terms of Bessel eigenmodes J_m(alpha_mn r/R)e^imφ.",
          "Solve 3D spherical Laplace boundary-value problems using r^l (interior) and r^-(l+1) (exterior) paired with P_l(cosθ) or Y_l^m(θ,φ).",
          "Connect spherical Helmholtz separation to spherical Bessel states j_l(kr) in 3D quantum confinement.",
          "2D Polar Laplace Equation on a Disk and Exterior Domains",
          "Cylindrical Diffusion and Helmholtz Modes via Bessel Functions",
          "3D Spherical Laplace and Helmholtz Separation",
          "2D Polar Laplace Harmonics",
          "3D Spherical Laplace Harmonics",
          "Cylindrical & Spherical Bessel Modes",
          "Interior Disk Harmonic Solution for u(R, φ) = cos²φ",
          "Dielectric Sphere in a Uniform Electric Field E_0z",
          "Transient Radial Diffusion in a Cylindrical Catalyst Wire"
        ]
      },
      {
        "id": "14-4",
        "chapterNumber": 14,
        "sectionCode": "14.4",
        "title": "Integral Transforms and Green's Functions for Unbounded & Driven PDEs",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "8-4",
          "8-5",
          "9-4",
          "12-3",
          "14-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "cyclic-voltammetry",
            "label": "Cottrell Diffusion & Electrochemistry",
            "context": "Laplace transform derivation of erfc concentration profiles and J ~ t^(-1/2) planar electrode current."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Random Walk & Gaussian Green Kernels",
            "context": "Connecting Fickian spatial diffusion kernels to Einstein mean-square displacement <x^2> = 2Dt."
          }
        ],
        "visualId": "pde-greens-transforms",
        "searchTerms": [
          "Solve unbounded 1D and 3D diffusion/wave initial-value problems using spatial Fourier transforms to derive Gaussian Green's kernels.",
          "Use temporal Laplace transforms to solve semi-infinite (x > 0) diffusion with step boundary conditions, deriving Cottrell's erf/erfc profile and t^-1/2 flux.",
          "Construct 1D Sturm–Liouville boundary-value Green's functions G(x, ξ) using continuity at x = ξ and the derivative jump Δ G'(ξ) = -1/p(ξ).",
          "Apply the 3D Poisson Green's function dfrac14π|r-r'| and the Method of Images to grounded planes and conducting spheres.",
          "Fourier Transform Solution of Unbounded Diffusion & the Heat Kernel",
          "Laplace Transform on Half-Lines: Semi-Infinite Diffusion",
          "Green's Functions for BVPs, Poisson's Equation, and Method of Images",
          "d-Dimensional Gaussian Diffusion Kernel",
          "Laplace Transform Half-Line Diffusion Pair",
          "1D Sturm–Liouville & 3D Poisson Green's Functions",
          "Deriving the 1D Gaussian Diffusion Kernel via Fourier Transform",
          "Cottrell Planar Electrode Current via Time Laplace Transform",
          "Constructing the 1D Dirichlet Green's Function for -y'' = f(x)"
        ]
      }
    ]
  },
  {
    "number": 15,
    "title": "Functions of a Complex Variable",
    "subtitle": "Cauchy–Riemann analyticity, conformal mapping, Cauchy integral theorems, Laurent series, residue calculus, and Kramers–Kronig dispersion.",
    "sections": [
      {
        "id": "15-1",
        "chapterNumber": 15,
        "sectionCode": "15.1",
        "title": "Analytic Functions, Cauchy–Riemann Equations, and Conformal Mapping",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "2-1",
          "2-2",
          "2-3",
          "5-1",
          "7-4"
        ],
        "chemistryConnections": [
          {
            "pageId": "cyclic-voltammetry",
            "label": "Microelectrode & Conformal Diffusion Maps",
            "context": "Solving 2D steady-state Laplace diffusion fields near stepped or band electrodes via conformal mapping."
          },
          {
            "pageId": "molecular-orbitals",
            "label": "Harmonic & Analytic Wavefunctions",
            "context": "Connecting 2D Laplace harmonic potentials and orthogonal level curves in planar conjugated systems."
          }
        ],
        "visualId": "complex-analytic-conformal",
        "searchTerms": [
          "Determine where a complex function f(z) = u(x,y) + i v(x,y) is complex differentiable and analytic using Cartesian and polar Cauchy–Riemann equations.",
          "Prove that the real and imaginary parts of an analytic function are harmonic (∇² u = ∇² v = 0) with mutually orthogonal level curves.",
          "Construct harmonic conjugates v(x, y) and analytic complex potentials f(z) = u + i v from a given harmonic real part u(x, y).",
          "Interpret w = f(z) geometrically as a conformal (angle-preserving) map whenever f'(z) ≠ 0, including Cayley upper-half-plane to disk transformations.",
          "Complex Differentiability and the Cauchy–Riemann Equations",
          "Harmonic Conjugates and 2D Physical Potentials",
          "Conformal Mapping and Mobius Transformations",
          "Cauchy–Riemann Equations",
          "Wirtinger Analyticity & Orthogonality",
          "Cayley Half-Plane to Disk Map",
          "Harmonic Check and Reconstructing an Analytic Function from u(x, y)",
          "Polar Cauchy–Riemann Check on the Principal Logarithm Log z",
          "Conformal Cayley Map and 2D Electrostatic Potential in the Upper Half-Plane"
        ]
      },
      {
        "id": "15-2",
        "chapterNumber": 15,
        "sectionCode": "15.2",
        "title": "Complex Contour Integration, Cauchy's Theorem, and Cauchy's Integral Formulas",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "7-3",
          "7-4",
          "15-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Path Independence & Exact Differentials",
            "context": "Connecting Cauchy path independence on analytic domains to cyclic path integrals of thermodynamic state functions."
          },
          {
            "pageId": "huckel-mo",
            "label": "Resolvent Contour Integrals & DOS",
            "context": "Extracting orbital bond orders and electron counts by integrating matrix resolvents around occupied eigenvalue poles."
          }
        ],
        "visualId": "complex-cauchy-contours",
        "searchTerms": [
          "Evaluate contour integrals int_γ f(z) dz by parametrization and bound their magnitudes via the ML-inequality.",
          "Apply the Cauchy–Goursat Theorem and the Deformation Principle on multiply connected domains to reduce integrals to small circles around singularities.",
          "Use Cauchy's Integral Formula and its n-th derivative generalization to compute closed-loop integrals in one step.",
          "Deduce Liouville's Theorem and the Fundamental Theorem of Algebra from Cauchy's integral estimates.",
          "Contour Integrals, Antiderivatives, and the ML Bound",
          "Cauchy–Goursat Theorem and Contour Deformation",
          "Cauchy's Integral Formula, Higher Derivatives, and Liouville's Theorem",
          "Cauchy–Goursat & Deformation",
          "Cauchy's Integral & Derivative Formula",
          "ML-Inequality & Cauchy Estimate",
          "Path Dependence of Non-Analytic z^* vs Cauchy Vanishing",
          "Evaluating Loop Integrals with Cauchy's Generalized Derivative Formula",
          "Contour Deformation & Partial Fractions Around Two Poles"
        ]
      },
      {
        "id": "15-3",
        "chapterNumber": 15,
        "sectionCode": "15.3",
        "title": "Taylor & Laurent Series, Isolated Singularities, and the Residue Theorem",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "1-4",
          "15-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "morse-oscillator",
            "label": "Spectral Resolvent Poles & Bound States",
            "context": "Representing discrete bound-state energies as simple poles and continuum branch cuts of the quantum resolvent operator."
          },
          {
            "pageId": "rydberg-spectroscopy",
            "label": "Lorentzian Resonance Poles & Linewidths",
            "context": "Connecting complex frequency poles omega_0 - i*gamma/2 directly to spectral absorption linewidths and exponential decay."
          }
        ],
        "visualId": "complex-laurent-residues",
        "searchTerms": [
          "Determine exact radii of convergence for complex Taylor series from the distance to the nearest singularity.",
          "Construct Laurent series expansions across distinct concentric annuli r_1 < |z - z_0| < r_2 by combining positive and negative geometric series.",
          "Classify isolated singularities as removable, poles of order m, or essential singularities using the principal part of the Laurent series.",
          "Compute residues at simple and higher-order poles and apply Cauchy's Residue Theorem to evaluate closed contour integrals.",
          "Taylor Convergence Radius and Laurent Series in Annuli",
          "Classification of Singularities (Isolated vs Branch Points)",
          "Cauchy's Residue Theorem and Pole Residue Formulas",
          "Laurent Coefficient Formula",
          "Cauchy's Residue Theorem",
          "Simple & Order-m Pole Formulas",
          "Expanding f(z) = 1/(z - 1)(z - 3) Across Three Concentric Annuli",
          "Classifying Singularities and Computing Residues via Series and Rules",
          "Residue Theorem Around Simple and Double Interior Poles"
        ]
      },
      {
        "id": "15-4",
        "chapterNumber": 15,
        "sectionCode": "15.4",
        "title": "Real Integrals by Contour Methods, Branch Cuts, Jordan's Lemma, and Kramers–Kronig",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "4-3",
          "8-4",
          "9-4",
          "15-3"
        ],
        "chemistryConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "Kramers–Kronig Optical Dispersion",
            "context": "Relating refractive index dispersion and absorption spectra via causal upper-half-plane analyticity."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Bromwich Laplace Inversion",
            "context": "Inverting complex s-plane kinetic and diffusive transfer functions back to real-time concentrations."
          }
        ],
        "visualId": "complex-contour-applications",
        "searchTerms": [
          "Evaluate trigonometric unit-circle integrals int_0²π R(cosθ, sinθ) dθ by substituting z = e^iθ.",
          "Apply upper/lower semicircular closure and Jordan's Lemma to compute improper rational and Fourier integrals int_-∞^∞ f(x)e^iax dx.",
          "Use semicircular indentations and the half-residue rule to compute Cauchy Principal Value integrals with simple poles on the real axis.",
          "Apply keyhole branch-cut contours, Bromwich Laplace inversion, and causal upper-half-plane analyticity to derive Kramers–Kronig spectroscopy relations.",
          "Unit-Circle Trigonometric Integrals & Jordan's Lemma",
          "Indented Contours, Keyhole Branch Cuts, and Bromwich Inversion",
          "Causality and the Kramers–Kronig Relations",
          "Jordan's Lemma & Residue Integrals",
          "Indented Half-Residue & Bromwich Inversion",
          "Kramers–Kronig Dispersion Relations",
          "Fourier Transform of a Lorentzian via Jordan's Lemma",
          "Indented Contour for the Dirichlet Sine Integral",
          "Keyhole Branch-Cut Integral int_0^∞ dfracx^α-11 + x dx (0 < α < 1)"
        ]
      }
    ]
  },
  {
    "number": 16,
    "title": "Probability, Statistical Mechanics, and Error Analysis",
    "subtitle": "Combinatorics, Bayes inference, discrete and continuous distributions, limit theorems, Boltzmann entropy, error propagation, and least-squares fitting.",
    "sections": [
      {
        "id": "16-1",
        "chapterNumber": 16,
        "sectionCode": "16.1",
        "title": "Combinatorics, Probability Axioms, Conditional Probability, and Bayes' Theorem",
        "status": "published",
        "estimatedMinutes": 35,
        "prerequisites": [
          "1-1",
          "12-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Boltzmann Microstates & Mixing Entropy",
            "context": "Connecting multinomial lattice and conformational counts directly to configurational entropy S = k_B ln(Omega)."
          },
          {
            "pageId": "speciation-equilibria",
            "label": "Bayesian Diagnostic & Spectral Inference",
            "context": "Updating chemical species or impurity hypotheses from spectroscopic assay likelihoods via Bayes rule."
          }
        ],
        "visualId": "prob-combinatorics-bayes",
        "searchTerms": [
          "Count distinguishable and indistinguishable particle arrangements using permutations, combinations, and multinomial microstate weights Ω(\\n_i\\).",
          "Apply Kolmogorov's axioms, inclusion–exclusion, and complement rules to compute compound event probabilities cleanly.",
          "Compute conditional probabilities, test statistical independence, and decompose events via the Law of Total Probability.",
          "Update prior beliefs against noisy measurements using Bayes' Theorem and interpret base-rate effects accurately.",
          "Permutations, Combinations, and Multinomial Microstate Weights",
          "Kolmogorov Axioms, Inclusion–Exclusion, and Conditional Probability",
          "Law of Total Probability and Bayes' Theorem",
          "Multinomial Microstate Weight",
          "Conditional Probability & Independence",
          "Bayes' Theorem & Odds Form",
          "Multinomial Microstate Weight of a 10-Segment Polymer Chain",
          "Bayes' Theorem in Trace Impurity Screening",
          "Three-Event Inclusion–Exclusion in Multi-Sensor Fault Detection"
        ]
      },
      {
        "id": "16-2",
        "chapterNumber": 16,
        "sectionCode": "16.2",
        "title": "Discrete & Continuous Distributions, Moments, and Characteristic Functions",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "1-4",
          "4-3",
          "8-4",
          "12-1",
          "16-1"
        ],
        "chemistryConnections": [
          {
            "pageId": "gas-laws",
            "label": "Maxwell–Boltzmann Molecular Speeds",
            "context": "Deriving v_mp, mean speed, and v_rms from the 3D Gaussian molecular velocity density."
          },
          {
            "pageId": "kinetics-lab",
            "label": "Poisson Photon Counting & Exponential Dwell Times",
            "context": "Modeling stochastic reaction waiting times and single-molecule fluorescence counts."
          }
        ],
        "visualId": "prob-distributions-moments",
        "searchTerms": [
          "Compute expectations ⟨ X ⟩, variances σ² = ⟨ X² ⟩ - ⟨ X ⟩², and covariances Cov(X, Y) for discrete and continuous random variables.",
          "Apply Binomial, Poisson, Exponential, Gaussian, and Maxwell–Boltzmann distributions to physical and chemical counting/velocity problems.",
          "Show how the Poisson distribution arises as the rare-event limit (N → ∞, p → 0, Np = λ) of the Binomial distribution.",
          "Extract moments and prove additivity of independent sums using Moment Generating Functions, Cumulant Generating Functions, and Characteristic Functions.",
          "Random Variables, Expectation, Variance, and Covariance",
          "Binomial, Poisson, Exponential, Gaussian, and Maxwell–Boltzmann Distributions",
          "Moment Generating, Cumulant, and Characteristic Functions",
          "Expectation, Variance & Covariance",
          "Core Counting & Speed Distributions",
          "Moment, Cumulant & Characteristic Functions",
          "Maxwell–Boltzmann Characteristic Speeds (v_mp, ⟨ v ⟩, v_rms)",
          "Poisson Rare-Event Limit of the Binomial Distribution & Shot Noise",
          "Cumulants and Sum Closure of Independent Poisson & Gaussian Variables"
        ]
      },
      {
        "id": "16-3",
        "chapterNumber": 16,
        "sectionCode": "16.3",
        "title": "Limit Theorems, Fluctuations, and Maximum-Entropy Statistical Mechanics",
        "status": "published",
        "estimatedMinutes": 40,
        "prerequisites": [
          "12-4",
          "16-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "thermodynamics-phase",
            "label": "Canonical Partition Function & Fluctuations",
            "context": "Deriving the Boltzmann distribution via Lagrange MaxEnt and proving <dE^2> = k_B T^2 C_V."
          },
          {
            "pageId": "gas-laws",
            "label": "Thermodynamic Limit & 1/sqrt(N) Fluctuations",
            "context": "Explaining why macroscopic pressure, energy, and densities exhibit negligible relative noise for Avogadro-scale N."
          }
        ],
        "visualId": "prob-clt-boltzmann",
        "searchTerms": [
          "Bound tail probabilities without assuming a distribution shape using Markov's and Chebyshev's inequalities, and prove the Weak Law of Large Numbers.",
          "Derive the Central Limit Theorem via characteristic-function Taylor expansion and explain universal 1/√(N) scaling of relative thermodynamic fluctuations.",
          "Maximize Gibbs–Shannon entropy S = -k_B sum_i p_i ln p_i under mean-energy normalization to derive the Boltzmann canonical distribution.",
          "Compute ensemble energy averages, variances, and heat capacities directly as derivatives of ln Z(β).",
          "Markov's Inequality, Chebyshev's Inequality, and the Law of Large Numbers",
          "The Central Limit Theorem via Characteristic Functions",
          "Gibbs–Shannon Entropy, MaxEnt Principle, and Energy Fluctuations",
          "Chebyshev Inequality & Weak LLN",
          "Central Limit Theorem",
          "Canonical Boltzmann & Fluctuations",
          "CLT Sample-Size Design for Photon-Counting Precision",
          "Deriving the Canonical Boltzmann Distribution via MaxEnt",
          "Two-Level Spin-1/2 Paramagnet: Energy Fluctuations & Schottky Heat Capacity"
        ]
      },
      {
        "id": "16-4",
        "chapterNumber": 16,
        "sectionCode": "16.4",
        "title": "Experimental Error Propagation, Maximum Likelihood, and Least-Squares Regression",
        "status": "published",
        "estimatedMinutes": 45,
        "prerequisites": [
          "3-2",
          "3-3",
          "5-1",
          "16-2"
        ],
        "chemistryConnections": [
          {
            "pageId": "spectrophotometry",
            "label": "Beer–Lambert Linear Regression & Uncertainty",
            "context": "Extracting molar absorptivity slope, intercept, and parameter standard errors from calibration data."
          },
          {
            "pageId": "calorimetry",
            "label": "Error Propagation in Calorimetry & Constants",
            "context": "Combining mass, temperature, and electrical uncertainties into reliable reported confidence intervals."
          }
        ],
        "visualId": "prob-regression-errors",
        "searchTerms": [
          "Compute unbiased sample variance s² (with Bessel's N-1 correction) and standard error of the mean sigma_x = s/√(N).",
          "Propagate random uncertainties through arbitrary multivariable formulas f(x_1, dots, x_m) using partial derivatives and covariances.",
          "Derive Maximum Likelihood Estimators (MLEs) and connect Gaussian likelihood maximization directly to weighted χ² minimization.",
          "Perform Ordinary and Weighted Least-Squares linear regression (y = mx + b) and compute exact slope/intercept standard errors sigma_m, sigma_b and reduced chi_ν².",
          "Bessel's Correction, Standard Error, and Multivariate Error Propagation",
          "Maximum Likelihood Estimation (MLE) and Weighted chi²",
          "Ordinary & Weighted Least-Squares Linear Regression (y = mx + b)",
          "Unbiased Sample Variance & Standard Error",
          "Multivariate Error Propagation",
          "OLS Regression & Parameter Errors",
          "Multivariate Error Propagation in Ideal-Gas Pressure",
          "Maximum Likelihood Estimators for Gaussian Mean & Variance",
          "Beer–Lambert OLS Calibration Line and Slope Uncertainty"
        ]
      }
    ]
  }
];

export const ALL_MATH_SECTION_SUMMARIES: MathSectionSummary[] = MATH_CHAPTER_INDEX.flatMap(
  (chapter) => chapter.sections
);

export function getMathSectionSummaryById(id: string): MathSectionSummary | undefined {
  return ALL_MATH_SECTION_SUMMARIES.find((sec) => sec.id === id);
}

export function getChapterSummary(chapterNumber: number): MathChapterSummary | undefined {
  return MATH_CHAPTER_INDEX.find((ch) => ch.number === chapterNumber);
}

const chapterCache = new Map<number, MathChapterGroup>();
const inflightLoads = new Map<number, Promise<MathChapterGroup>>();

async function importChapterModule(chapterNumber: number): Promise<MathChapterGroup> {
  switch (chapterNumber) {
    case 1:
      return (await import('./mathFoundation/ch01')).default;
    case 2:
      return (await import('./mathFoundation/ch02')).default;
    case 3:
      return (await import('./mathFoundation/ch03')).default;
    case 4:
      return (await import('./mathFoundation/ch04')).default;
    case 5:
      return (await import('./mathFoundation/ch05')).default;
    case 6:
      return (await import('./mathFoundation/ch06')).default;
    case 7:
      return (await import('./mathFoundation/ch07')).default;
    case 8:
      return (await import('./mathFoundation/ch08')).default;
    case 9:
      return (await import('./mathFoundation/ch09')).default;
    case 10:
      return (await import('./mathFoundation/ch10')).default;
    case 11:
      return (await import('./mathFoundation/ch11')).default;
    case 12:
      return (await import('./mathFoundation/ch12')).default;
    case 13:
      return (await import('./mathFoundation/ch13')).default;
    case 14:
      return (await import('./mathFoundation/ch14')).default;
    case 15:
      return (await import('./mathFoundation/ch15')).default;
    case 16:
      return (await import('./mathFoundation/ch16')).default;
    default:
      throw new Error(`Unknown math chapter: ${chapterNumber}`);
  }
}

export function getCachedMathChapter(chapterNumber: number): MathChapterGroup | undefined {
  return chapterCache.get(chapterNumber);
}

export async function loadMathChapter(chapterNumber: number): Promise<MathChapterGroup> {
  const cached = chapterCache.get(chapterNumber);
  if (cached) return cached;

  const existing = inflightLoads.get(chapterNumber);
  if (existing) return existing;

  const promise = importChapterModule(chapterNumber)
    .then((chapter) => {
      chapterCache.set(chapterNumber, chapter);
      inflightLoads.delete(chapterNumber);
      return chapter;
    })
    .catch((err) => {
      inflightLoads.delete(chapterNumber);
      throw err;
    });

  inflightLoads.set(chapterNumber, promise);
  return promise;
}

export async function loadAllMathChapters(): Promise<MathChapterGroup[]> {
  return Promise.all(MATH_CHAPTER_INDEX.map((ch) => loadMathChapter(ch.number)));
}
