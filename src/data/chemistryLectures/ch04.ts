import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 4,
  title: 'Chemical Reactions',
  subtitle:
    'Balancing chemical equations via linear algebra, reaction stoichiometry, solution molarity and dilutions, limiting reactants and ICE tables, multi-step and parallel yields, atom economy, solution reaction stoichiometry, and simultaneous mixtures.',
  sections: [
    {
      id: 'chem-4-1',
      chapterNumber: 4,
      sectionCode: '4.1',
      title: 'Chemical Equations, Reaction Classification, and Null-Space Matrix Balancing',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-3-2', 'chem-3-6'],
      toolConnections: [
        {
          pageId: 'equation-balancer',
          label: 'Chemical Equation Balancer',
          context: 'Row-reduce atom and charge conservation matrices to exact rational RREF coefficients.',
        },
      ],
      mathConnections: [
        {
          sectionId: '3-2',
          sectionCode: '3.2',
          label: 'Linear Systems & RREF',
          context: 'Solving homogeneous stoichiometric null-space systems A c = 0.',
        },
      ],
      learningObjectives: [
        String.raw`Interpret stoichiometric coefficients $\nu_j$ on both the particulate (molecular) and macroscopic (molar) scales, along with physical state notation $\text{(s)}$, $\text{(l)}$, $\text{(g)}$, and $\text{(aq)}$.`,
        String.raw`Balance chemical equations by inspection and algebraic scaling while strictly preserving chemical subscripts.`,
        String.raw`Formulate complex molecular and ionic reaction balancing as a homogeneous linear system $\mathbf{A}\vec{c} = \vec{0}$ over atom and net-charge rows, distinguishing unique ($\dim \ker \mathbf{A} = 1$) from multi-reaction ($\dim \ker \mathbf{A} \ge 2$) systems.`,
        String.raw`Classify chemical reactions across synthesis, decomposition, combustion, single-displacement, and double-displacement (metathesis) archetypes.`,
      ],
      overviewTex: String.raw`A balanced chemical equation is a quantitative conservation law: during a chemical reaction, atoms rearrange across bonds without being created or destroyed, and total electric charge remains invariant. Balancing an equation fixes the exact stoichiometric coefficients $\nu_j$ linking reactant consumption to product formation while leaving every chemical formula intact.

While elementary equations yield rapidly to inspection heuristics, complex multi-species and ionic reactions reduce cleanly to linear algebra: finding the **null space** ($\ker \mathbf{A}$) of the elemental composition and charge matrix $\mathbf{A}\vec{c} = \vec{0}$ and clearing denominators to smallest coprime integers.`,
      lectureBlocks: [
        {
          id: 'chem-4-1-conventions',
          heading: '1. Microscopic Meaning, Physical States, and Conservation Laws',
          bodyTex: String.raw`In a balanced chemical equation, reactants appear on the left and products appear on the right, separated by an irreversible forward arrow ($\to$) or reversible equilibrium arrow ($\rightleftharpoons$). Reaction conditions such as temperature, pressure, heating ($\Delta$), irradiation ($h\nu$), or catalysts (e.g., $\ce{Pt}$ or $\ce{MnO2}$) are written above or below the arrow because they govern rate or selectivity without net stoichiometric consumption.

Each species carries an explicit **physical state label**: solid $\text{(s)}$, liquid $\text{(l)}$, gas $\text{(g)}$, or aqueous solution $\text{(aq)}$. Stoichiometric coefficients $\nu_j$ operate simultaneously at two scales:
\begin{itemize}
\item **Microscopic scale:** $\ce{2 H2(g) + O2(g) -> 2 H2O(l)}$ states that $2$ molecules of $\ce{H2}$ combine with $1$ molecule of $\ce{O2}$ to yield $2$ molecules of $\ce{H2O}$.
\item **Macroscopic molar scale:** Multiplying by $N_A$, $2\;\mathrm{mol}$ of $\ce{H2}$ reacts with $1\;\mathrm{mol}$ of $\ce{O2}$ to yield $2\;\mathrm{mol}$ of $\ce{H2O}$.
\end{itemize}
Every valid balanced equation obeys two exact invariants for every element $i$ and for net electric charge $q$:
\begin{equation}
\sum_{\text{reactants}} \nu_r\,n_{i, r} = \sum_{\text{products}} \nu_p\,n_{i, p}, \qquad \sum_{\text{reactants}} \nu_r\,z_r = \sum_{\text{products}} \nu_p\,z_p,
\end{equation}
where $n_{i, j}$ is the subscript count of element $i$ in species $j$ and $z_j$ is its net charge. **Never alter chemical subscripts** to force an equation to balance: changing $\ce{H2O}$ to $\ce{H2O2}$ replaces water with hydrogen peroxide, an entirely different compound.`,
        },
        {
          id: 'chem-4-1-matrix',
          heading: String.raw`2. Stoichiometric Conservation Matrix $\mathbf{A}\vec{c} = \vec{0}$ and Rank-Nullity`,
          bodyTex: String.raw`Consider $k$ reacting species ($R_1, \dots, R_m$ as reactants and $P_1, \dots, P_{k-m}$ as products) built from $e$ distinct elements. Construct the $(e + 1) \times k$ **stoichiometric composition matrix** $\mathbf{A}$ whose element rows $i = 1, \dots, e$ contain $a_{ij} = -n_{i, j}$ for reactants and $a_{ij} = +n_{i, j}$ for products, and whose final row records signed charges ($-z_j$ for reactants, $+z_j$ for products). Letting $\vec{c} = (c_1, \dots, c_k)^T > \vec{0}$ be the vector of positive stoichiometric coefficients, conservation is equivalent to the homogeneous linear system
\begin{equation}
\mathbf{A}\vec{c} = \vec{0}.
\end{equation}

By the **Rank-Nullity Theorem** from § 3.2, $\operatorname{rank}(\mathbf{A}) + \dim \ker(\mathbf{A}) = k$:
\begin{itemize}
\item **Unique reaction ($\dim \ker \mathbf{A} = 1$):** Every standard single reaction has a one-dimensional null space spanned by one rational basis vector $\vec{c}_{\mathrm{rat}}$. Multiplying by the least common multiple ($\mathrm{lcm}$) of its denominators and dividing by the greatest common divisor ($\gcd$) gives the unique smallest coprime positive integer coefficients.
\item **Independent competing reactions ($\dim \ker \mathbf{A} \ge 2$):** When too few independent atom constraints exist for the number of species (for instance, incomplete combustion $\ce{C3H8 + O2 -> CO2 + CO + H2O}$), any non-negative linear combination of independent reactions satisfies $\mathbf{A}\vec{c} = \vec{0}$. Fixing one measured product ratio collapses the system back to a unique equation.
\end{itemize}`,
        },
        {
          id: 'chem-4-1-classification',
          heading: '3. Core Chemical Reaction Classes and Balancing Heuristics',
          bodyTex: String.raw`Recognizing the reaction class makes inspection fast and guides systematic product prediction:
$$\begin{array}{lll}
\textbf{Reaction Class} & \textbf{General Pattern} & \textbf{Representative Balanced Example} \\
\hline
\text{Synthesis / Combination} & \ce{A + B -> AB} & \ce{2 Na(s) + Cl2(g) -> 2 NaCl(s)} \\
\text{Decomposition} & \ce{AB -> A + B} & \ce{2 KClO3(s) -> 2 KCl(s) + 3 O2(g)} \\
\text{Combustion} & \ce{C_x H_y O_z + O2 -> CO2 + H2O} & \ce{2 C4H10(g) + 13 O2(g) -> 8 CO2(g) + 10 H2O(g)} \\
\text{Single Displacement} & \ce{A + BC -> AC + B} & \ce{Zn(s) + 2 HCl(aq) -> ZnCl2(aq) + H2(g)} \\
\text{Double Displacement} & \ce{AB + CD -> AD + CB} & \ce{Pb(NO3)2(aq) + 2 KI(aq) -> PbI2(s) + 2 KNO3(aq)}
\end{array}$$

When balancing by inspection without writing a full matrix, apply four reliable heuristics in sequence:
1. Start with elements that appear in **only one reactant and only one product** (typically metals or carbon).
2. Treat **unmodified polyatomic ions** (such as $\ce{SO4^{2-}}$, $\ce{NO3^-}$, or $\ce{PO4^{3-}}$) as single conserved groups rather than splitting into individual $\ce{N}$, $\ce{S}$, or $\ce{O}$ atoms.
3. Balance free uncombined elements (such as $\ce{O2}$ or $\ce{H2}$) **last**, because adjusting their coefficients perturbs no other element.
4. Use temporary half-integer coefficients (such as $\dfrac{13}{2}\;\ce{O2}$) freely, then multiply the entire equation by the denominator to clear fractions.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-1-1',
          number: 'Example 4.1.1',
          title: 'Balancing Ammonia Catalytic Oxidation by Inspection and Algebra',
          promptTex: String.raw`Balance the Ostwald process combustion step: $\ce{a NH3(g) + b O2(g) -> c NO(g) + d H2O(g)}$.`,
          stepsNote: String.raw`Set $a = 1$ temporarily to solve $c$, $d$, and $b$ algebraically, then clear denominators.`,
          solutionTex: String.raw`\textbf{Step 1: Write atom conservation equations.}
Balancing $\ce{N}$, $\ce{H}$, and $\ce{O}$ gives:
$$\ce{N}: a = c, \qquad \ce{H}: 3a = 2d, \qquad \ce{O}: 2b = c + d.$$

\textbf{Step 2: Set $a = 1$ and solve by substitution.}
Setting $a = 1$ gives $c = 1$, $d = \dfrac{3}{2}$, and $2b = 1 + \dfrac{3}{2} = \dfrac{5}{2} \implies b = \dfrac{5}{4}$.

\textbf{Step 3: Scale to smallest whole integers.}
Multiplying $\left(1, \dfrac{5}{4}, 1, \dfrac{3}{2}\right)$ by $\mathrm{lcm}(4, 2) = 4$ yields $(4, 5, 4, 6)$ ($\gcd = 1$):
$$\ce{4 NH3(g) + 5 O2(g) -> 4 NO(g) + 6 H2O(g)}.$$`,
        },
        {
          id: 'chem-ex-4-1-2',
          number: 'Example 4.1.2',
          title: String.raw`Null-Space Matrix Balancing with Charge Conservation ($\ce{Cu} + \ce{HNO3}$)`,
          promptTex: String.raw`Use the stoichiometric matrix $\mathbf{A}\vec{c} = \vec{0}$ (with atom and charge rows) to balance the oxidation of copper in dilute nitric acid:
$$\ce{c_1 Cu(s) + c_2 H^+(aq) + c_3 NO3^-(aq) -> c_4 Cu^{2+}(aq) + c_5 NO(g) + c_6 H2O(l)}.$$`,
          stepsNote: String.raw`Include one row each for $\ce{Cu}$, $\ce{H}$, $\ce{N}$, $\ce{O}$, and total electric charge $q$, treating reactants as negative entries and products as positive entries.`,
          solutionTex: String.raw`\textbf{Step 1: Assemble the $5 \times 6$ conservation matrix $\mathbf{A}$.}
$$\mathbf{A} = \begin{pmatrix}
-1 & 0 & 0 & 1 & 0 & 0 \\
0 & -1 & 0 & 0 & 0 & 2 \\
0 & 0 & -1 & 0 & 1 & 0 \\
0 & 0 & -3 & 0 & 1 & 1 \\
0 & -1 & 1 & 2 & 0 & 0
\end{pmatrix}\begin{matrix} \text{Cu} \\ \text{H} \\ \text{N} \\ \text{O} \\ q \end{matrix}$$

\textbf{Step 2: Solve $\mathbf{A}\vec{c} = \vec{0}$ in terms of one free variable.}
From row $1$: $c_4 = c_1$. From row $3$: $c_5 = c_3$. From row $2$: $c_2 = 2c_6$.
Substitute $c_5 = c_3$ into the $\ce{O}$ row (row $4$):
$$-3c_3 + c_3 + c_6 = 0 \implies c_6 = 2c_3, \qquad c_2 = 2c_6 = 4c_3.$$
Now substitute $c_2 = 4c_3$ and $c_4 = c_1$ into the charge row (row $5$):
$$-4c_3 + c_3 + 2c_1 = 0 \implies 2c_1 = 3c_3 \implies c_1 = \dfrac{3}{2}c_3.$$

\textbf{Step 3: Scale to smallest coprime integers.}
Setting $c_3 = 2$ clears the half-integer, giving $\vec{c} = (3, 8, 2, 3, 2, 4)^T$:
$$\ce{3 Cu(s) + 8 H^+(aq) + 2 NO3^-(aq) -> 3 Cu^{2+}(aq) + 2 NO(g) + 4 H2O(l)}.$$
Check: $\ce{Cu}: 3 = 3$; $\ce{H}: 8 = 8$; $\ce{N}: 2 = 2$; $\ce{O}: 6 = 2 + 4$; charge: $8(+1) + 2(-1) = +6 = 3(+2)$.`,
        },
        {
          id: 'chem-ex-4-1-3',
          number: 'Example 4.1.3',
          title: 'Multi-Dimensional Null Space in Incomplete Propane Combustion',
          promptTex: String.raw`Examine the stoichiometry of incomplete propane combustion $\ce{c_1 C3H8 + c_2 O2 -> c_3 CO2 + c_4 CO + c_5 H2O}$. (a) Find the dimension of $\ker \mathbf{A}$ and express $(c_2, c_3, c_5)$ in terms of $(c_1, c_4)$. (b) Determine the unique balanced equation when $\ce{CO2}$ and $\ce{CO}$ are produced in an equimolar $1:1$ ratio ($c_3 = c_4$).`,
          solutionTex: String.raw`\textbf{Part (a): Rank-nullity analysis ($e = 3$ elements, $k = 5$ species).}
With $3$ element balance equations and $5$ species, $\operatorname{rank}(\mathbf{A}) = 3$ gives $\dim \ker \mathbf{A} = 5 - 3 = 2$:
$$\ce{C}: 3c_1 = c_3 + c_4, \qquad \ce{H}: 8c_1 = 2c_5 \implies c_5 = 4c_1, \qquad \ce{O}: 2c_2 = 2c_3 + c_4 + c_5.$$
Thus $c_3 = 3c_1 - c_4$ and $2c_2 = 2(3c_1 - c_4) + c_4 + 4c_1 = 10c_1 - c_4$, so $c_2 = 5c_1 - \dfrac{1}{2}c_4$. Physically valid solutions require $0 \le c_4 \le 3c_1$ (corresponding to complete combustion at $c_4 = 0$ and pure $\ce{CO}$ formation at $c_4 = 3c_1$).

\textbf{Part (b): Equimolar $c_3 = c_4$ constraint.}
Since $c_3 + c_4 = 3c_1$ and $c_3 = c_4$, we obtain $c_3 = c_4 = \dfrac{3}{2}c_1$. Setting $c_1 = 2$ yields $c_3 = 3$, $c_4 = 3$, $c_5 = 8$, and $c_2 = 5(2) - \dfrac{1}{2}(3) = \dfrac{17}{2}$. Multiplying $\left(2, \dfrac{17}{2}, 3, 3, 8\right)$ by $2$ clears the fraction:
$$\ce{4 C3H8(g) + 17 O2(g) -> 6 CO2(g) + 6 CO(g) + 16 H2O(g)}.$$
Atom check: $\ce{C}: 4(3) = 12 = 6 + 6$; $\ce{H}: 4(8) = 32 = 16(2)$; $\ce{O}: 17(2) = 34 = 6(2) + 6(1) + 16(1)$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-1-1',
          number: '4.1',
          title: 'Balancing Decomposition of Nitroglycerin',
          difficulty: 'Foundational',
          promptTex: String.raw`Find the smallest whole-number coefficients for the detonation of liquid nitroglycerin:
$$\ce{C3H5N3O9(l) -> CO2(g) + H2O(g) + N2(g) + O2(g)}.$$`,
          hintTex: String.raw`Set the reactant coefficient to $1$ temporarily, balance $\ce{C}$, $\ce{H}$, and $\ce{N}$ directly, then find the remaining $\ce{O2}$ fraction and multiply by $4$.`,
          solutionTex: String.raw`With $1\;\ce{C3H5N3O9}$: $\ce{C}$ gives $3\;\ce{CO2}$, $\ce{H}$ gives $\dfrac{5}{2}\;\ce{H2O}$, and $\ce{N}$ gives $\dfrac{3}{2}\;\ce{N2}$. Oxygen atoms already accounted for on the right equal $3(2) + \dfrac{5}{2}(1) = \dfrac{17}{2}$, leaving $9 - \dfrac{17}{2} = \dfrac{1}{2}\;\ce{O} = \dfrac{1}{4}\;\ce{O2}$. Multiplying all coefficients by $4$:
$$\ce{4 C3H5N3O9(l) -> 12 CO2(g) + 10 H2O(g) + 6 N2(g) + O2(g)}.$$`,
        },
        {
          id: 'chem-pp-4-1-2',
          number: '4.2',
          title: 'Polyatomic Block Preservation and Alkane Combustion',
          difficulty: 'Foundational',
          promptTex: String.raw`Balance each reaction and classify its reaction type:
(a) $\ce{Ca3(PO4)2(s) + H2SO4(aq) -> CaSO4(s) + H3PO4(aq)}$,
(b) $\ce{C6H14(l) + O2(g) -> CO2(g) + H2O(g)}$.`,
          hintTex: String.raw`Keep $\ce{PO4^{3-}}$ and $\ce{SO4^{2-}}$ intact as whole units in (a); use $\dfrac{19}{2}\;\ce{O2}$ then double in (b).`,
          solutionTex: String.raw`(a) Double displacement (metathesis). Balancing $3\;\ce{Ca}$ and $2\;\ce{PO4}$ fixes $3\;\ce{CaSO4}$ and $2\;\ce{H3PO4}$, requiring $3\;\ce{H2SO4}$:
$$\ce{Ca3(PO4)2(s) + 3 H2SO4(aq) -> 3 CaSO4(s) + 2 H3PO4(aq)}.$$
(b) Complete combustion. With $1\;\ce{C6H14}$: $6\;\ce{CO2}$ and $7\;\ce{H2O}$ require $6(2) + 7 = 19\;\ce{O}$ atoms, or $\dfrac{19}{2}\;\ce{O2}$. Doubling yields:
$$\ce{2 C6H14(l) + 19 O2(g) -> 12 CO2(g) + 14 H2O(g)}.$$`,
        },
        {
          id: 'chem-pp-4-1-3',
          number: '4.3',
          title: 'Atom and Charge Null-Space Matrix for Dichromate-Oxalate Reaction',
          difficulty: 'Standard',
          promptTex: String.raw`Formulate and solve $\mathbf{A}\vec{c} = \vec{0}$ (including net charge) for the aqueous reaction:
$$\ce{c_1 Cr2O7^{2-}(aq) + c_2 C2O4^{2-}(aq) + c_3 H^+(aq) -> c_4 Cr^{3+}(aq) + c_5 CO2(g) + c_6 H2O(l)}.$$`,
          hintTex: String.raw`Express $c_4, c_5, c_3, c_6$ in terms of $c_1$ and $c_2$ from the four atom rows, then use the charge row to link $c_1$ and $c_2$.`,
          solutionTex: String.raw`From atom balances:
$$\ce{Cr}: c_4 = 2c_1, \qquad \ce{C}: c_5 = 2c_2, \qquad \ce{H}: c_3 = 2c_6, \qquad \ce{O}: 7c_1 + 4c_2 = 2c_5 + c_6 = 4c_2 + c_6 \implies c_6 = 7c_1.$$
Thus $c_3 = 14c_1$. Substitute into charge conservation:
$$-2c_1 - 2c_2 + c_3 = 3c_4 \implies -2c_1 - 2c_2 + 14c_1 = 6c_1 \implies 6c_1 = 2c_2 \implies c_2 = 3c_1.$$
Setting $c_1 = 1$ yields $(c_1, c_2, c_3, c_4, c_5, c_6) = (1, 3, 14, 2, 6, 7)$:
$$\ce{Cr2O7^{2-}(aq) + 3 C2O4^{2-}(aq) + 14 H^+(aq) -> 2 Cr^{3+}(aq) + 6 CO2(g) + 7 H2O(l)}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Null-Space Conservation Matrix',
          formulaTex: String.raw`\mathbf{A}\vec{c} = \vec{0} \qquad (\text{all elements and net charge conserved})`,
          conditionNote: String.raw`Unique up to integer scaling whenever $\dim \ker \mathbf{A} = 1$.`,
        },
        {
          name: 'Rank-Nullity Stoichiometric Freedom',
          formulaTex: String.raw`\dim \ker \mathbf{A} = k - \operatorname{rank}(\mathbf{A})`,
          conditionNote: String.raw`$k$ is the number of chemical species; $\dim \ker \mathbf{A} \ge 2$ signals multiple independent reactions.`,
        },
        {
          name: 'Charge Balance Invariant',
          formulaTex: String.raw`\sum_{\text{reactants}} \nu_r z_r = \sum_{\text{products}} \nu_p z_p`,
          conditionNote: String.raw`Mandatory constraint alongside element conservation for all ionic equations.`,
        },
      ],
      commonMistakes: [
        String.raw`Changing formula subscripts (such as altering $\ce{H2O}$ to $\ce{H2O2}$ or $\ce{O2}$ to $\ce{O3}$) instead of adjusting leading stoichiometric coefficients.`,
        String.raw`Forgetting to verify **net electric charge conservation** in ionic equations (matching atoms alone can still leave unbalanced charge).`,
        String.raw`Leaving non-coprime coefficients (such as $\ce{4 H2 + 2 O2 -> 4 H2O}$) instead of dividing through by $\gcd = 2$.`,
      ],
    },
    {
      id: 'chem-4-2',
      chapterNumber: 4,
      sectionCode: '4.2',
      title: 'Reaction Stoichiometry, Solution Molarity, and Quantitative Dilutions',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-4-1', 'chem-1-5'],
      learningObjectives: [
        String.raw`Track reacting mole changes across any balanced equation using the invariant **extent of reaction** $\xi = \dfrac{\Delta n_i}{\nu_i}$ and mass-mole conversion chains.`,
        String.raw`Convert commercial reagent specifications (mass percent $w\%$ and density $\rho$) directly into **molarity** $M = \dfrac{10\,w\%\,\rho}{M_{\mathrm{solute}}}$.`,
        String.raw`Design single-step and multi-step **serial dilutions** using solute mole conservation $M_1 V_1 = M_2 V_2$.`,
        String.raw`Compute individual ion molarities when dissociated strong-electrolyte solutions are combined.`,
      ],
      overviewTex: String.raw`Balanced coefficients compare **moles**, never grams directly. Whether measuring solid masses on an analytical balance or dispensing aqueous reagents from volumetric pipettes, every stoichiometric calculation maps inputs into moles, steps across the balanced mole ratio $\dfrac{\nu_B}{\nu_A}$, and converts back into target mass or solution volume.

In laboratory chemistry, reagents are standardized by **molarity** ($M = \mathrm{mol\cdot L^{-1}}$), prepared either from concentrated commercial acids specified by mass percent $w\%$ and density $\rho$ or by quantitative volumetric dilution.`,
      lectureBlocks: [
        {
          id: 'chem-4-2-extent',
          heading: '1. Extent of Reaction and Mass-Mole-Entity Conversions',
          bodyTex: String.raw`Adopt the IUPAC signed stoichiometric convention for any balanced equation: reactants carry negative stoichiometric numbers ($\nu_r < 0$) and products carry positive numbers ($\nu_p > 0$). For example, in $\ce{N2 + 3 H2 -> 2 NH3}$, $\nu_{\ce{N2}} = -1$, $\nu_{\ce{H2}} = -3$, and $\nu_{\ce{NH3}} = +2$. Every species change locks proportionally to a single scalar **extent of reaction** $\xi$ (in $\mathrm{mol}$):
\begin{equation}
\xi = \dfrac{\Delta n_i}{\nu_i} \implies \Delta n_i = \nu_i\,\xi \qquad \text{(for every species } i\text{)}.
\end{equation}
Equivalently, comparing unsigned magnitudes $|\Delta n_A| / |\nu_A| = |\Delta n_B| / |\nu_B|$ generates the standard stoichiometric bridge converting between mass $m_A$ and mass $m_B$:
$$m_A \xrightarrow{\div M_A} n_A \xrightarrow{\times \dfrac{|\nu_B|}{|\nu_A|}} n_B \xrightarrow{\times M_B} m_B.$$`,
        },
        {
          id: 'chem-4-2-molarity-conversion',
          heading: '2. Solution Molarity and Commercial Mass-Percent Density Conversions',
          bodyTex: String.raw`**Molarity** ($M$ or $c$) measures moles of dissolved solute per liter of **total solution** (never per liter of pure solvent):
\begin{equation}
M = \dfrac{n_{\text{solute}}}{V_{\text{solution}}\;(\mathrm{L})} = \dfrac{n_{\text{solute}}\;(\mathrm{mmol})}{V_{\text{solution}}\;(\mathrm{mL})}.
\end{equation}
Because $1\;\mathrm{mol\cdot L^{-1}} = 1\;\mathrm{mmol\cdot mL^{-1}}$, working directly in millimoles ($\mathrm{mmol} = M \cdot V_{\mathrm{mL}}$) eliminates repeated powers of $10^{-3}$ in benchwork.

Concentrated laboratory reagents are typically labeled with **mass percent** $w\%$ and **solution density** $\rho$ ($\mathrm{g\cdot mL^{-1}}$). Taking a $1\;\mathrm{L} = 1000\;\mathrm{mL}$ basis gives solution mass $1000\,\rho\;\mathrm{g}$, solute mass $\left(\dfrac{w\%}{100}\right)(1000\,\rho) = 10\,w\%\,\rho\;\mathrm{g}$, and therefore the exact conversion formula:
\begin{equation}
M = \dfrac{10\,w\%\,\rho}{M_{\text{solute}}}.
\end{equation}`,
        },
        {
          id: 'chem-4-2-dilutions-ions',
          heading: '3. Dilution Conservation, Serial Dilutions, and Electrolyte Ion Census',
          bodyTex: String.raw`Adding pure solvent to a stock solution alters total volume without changing the dissolved solute moles $n_{\text{solute}}$. Consequently, before and after dilution (or across combining non-reacting mixtures):
\begin{equation}
n_{\text{solute}} = M_1 V_1 = M_2 V_2, \qquad M_{\text{mix}} = \dfrac{\sum_k M_k V_k}{V_{\text{total}}}.
\end{equation}
In an $s$-step **serial dilution** transferring an aliquot $V_{\mathrm{tr}, j}$ into a total volumetric flask volume $V_{\mathrm{tot}, j}$ at each stage $j = 1, \dots, s$, the dilution factors multiply cleanly:
\begin{equation}
M_s = M_0 \prod_{j=1}^s \dfrac{V_{\mathrm{tr}, j}}{V_{\mathrm{tot}, j}}.
\end{equation}

When strong ionic electrolytes dissolve completely in water, $\ce{M_a X_b(aq) -> a M^{z+}(aq) + b X^{w-}(aq)}$, each mole of formula unit releases $a$ moles of cation and $b$ moles of anion:
$$[\ce{M^{z+}}] = a\,M_{\text{salt}}, \qquad [\ce{X^{w-}}] = b\,M_{\text{salt}}.$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-2-1',
          number: 'Example 4.2.1',
          title: String.raw`Converting Reagent Mass Percent & Density to Molarity and Preparing a Dilution`,
          promptTex: String.raw`Concentrated sulfuric acid ($\ce{H2SO4}$, $M = 98.072\;\mathrm{g\cdot mol^{-1}}$) is supplied at $96.0\%$ by mass with density $\rho = 1.835\;\mathrm{g\cdot mL^{-1}}$. (a) Calculate its stock molarity. (b) What volume $V_1$ of this concentrated acid must be diluted carefully into water to prepare $250.0\;\mathrm{mL}$ of $0.500\;\mathrm{M}\;\ce{H2SO4(aq)}$?`,
          stepsNote: String.raw`Verify units on a $1.000\;\mathrm{L}$ solution basis first, then apply $M_1 V_1 = M_2 V_2$.`,
          solutionTex: String.raw`\textbf{Part (a): Stock molarity from $w\%$ and $\rho$.}
In $1.000\;\mathrm{L} = 1000\;\mathrm{mL}$ of solution:
$$m_{\text{sol}} = (1000\;\mathrm{mL})(1.835\;\mathrm{g\cdot mL^{-1}}) = 1835\;\mathrm{g}, \qquad m_{\ce{H2SO4}} = 0.960(1835\;\mathrm{g}) = 1761.6\;\mathrm{g}.$$
Converting grams to moles (equivalently $M = \dfrac{10(96.0)(1.835)}{98.072}$):
$$M_1 = \dfrac{1761.6\;\mathrm{g}}{98.072\;\mathrm{g\cdot mol^{-1}} \times 1.000\;\mathrm{L}} = 17.96\;\mathrm{M}.$$

\textbf{Part (b): Volumetric dilution calculation.}
Applying solute mole conservation $M_1 V_1 = M_2 V_2$:
$$V_1 = \dfrac{M_2 V_2}{M_1} = \dfrac{(0.500\;\mathrm{M})(250.0\;\mathrm{mL})}{17.96\;\mathrm{M}} = 6.96\;\mathrm{mL}.$$
(Safety note: Always add the concentrated acid slowly to water, never water to concentrated acid.)`,
        },
        {
          id: 'chem-ex-4-2-2',
          number: 'Example 4.2.2',
          title: 'Mixed Ion Molarity Upon Combining Aqueous Electrolytes',
          promptTex: String.raw`If $25.0\;\mathrm{mL}$ of $0.400\;\mathrm{M}\;\ce{Na2SO4(aq)}$ is mixed with $75.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{NaCl(aq)}$ (assuming additive volumes, $V_{\text{tot}} = 100.0\;\mathrm{mL}$), find the final molarities $[\ce{Na^+}]$, $[\ce{SO4^{2-}}]$, and $[\ce{Cl^-}]$.`,
          stepsNote: String.raw`Each formula unit of $\ce{Na2SO4}$ releases two $\ce{Na^+}$ ions upon dissociation.`,
          solutionTex: String.raw`\textbf{Step 1: Compute millimoles of each dissociated ion.}
From $25.0\;\mathrm{mL}$ of $0.400\;\mathrm{M}\;\ce{Na2SO4}$ ($10.0\;\mathrm{mmol}$ salt) and $75.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{NaCl}$ ($15.0\;\mathrm{mmol}$ salt):
$$n_{\ce{SO4^{2-}}} = 10.0\;\mathrm{mmol}, \qquad n_{\ce{Cl^-}} = 15.0\;\mathrm{mmol}, \qquad n_{\ce{Na^+}} = 2(10.0) + 1(15.0) = 35.0\;\mathrm{mmol}.$$

\textbf{Step 2: Divide by total solution volume $V_{\text{tot}} = 100.0\;\mathrm{mL}$.}
$$[\ce{Na^+}] = \dfrac{35.0\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 0.350\;\mathrm{M}, \qquad [\ce{SO4^{2-}}] = 0.100\;\mathrm{M}, \qquad [\ce{Cl^-}] = 0.150\;\mathrm{M}.$$
Electroneutrality check: $+1(0.350) + (-2)(0.100) + (-1)(0.150) = 0$.`,
        },
        {
          id: 'chem-ex-4-2-3',
          number: 'Example 4.2.3',
          title: 'Serial Dilution Chain and Metal-Acid Mass Stoichiometry',
          promptTex: String.raw`(a) Starting from a $0.800\;\mathrm{M}$ stock dye solution, a chemist performs three consecutive $10.00\;\mathrm{mL} \to 100.0\;\mathrm{mL}$ dilutions. What is the final molarity $M_3$?
(b) In the reaction $\ce{2 Al(s) + 6 HCl(aq) -> 2 AlCl3(aq) + 3 H2(g)}$, what mass of $\ce{H2}$ gas ($M = 2.016\;\mathrm{g\cdot mol^{-1}}$) is generated when $4.50\;\mathrm{g}$ of $\ce{Al}$ ($26.982\;\mathrm{g\cdot mol^{-1}}$) dissolves completely in excess $\ce{HCl}$?`,
          solutionTex: String.raw`\textbf{Part (a): Three-step serial dilution.}
Each transfer dilutes by $\dfrac{10.00\;\mathrm{mL}}{100.0\;\mathrm{mL}} = \dfrac{1}{10}$, so
$$M_3 = (0.800\;\mathrm{M})\left(\dfrac{10.00}{100.0}\right)^3 = 8.00 \times 10^{-4}\;\mathrm{M}.$$

\textbf{Part (b): Mass-mole-mass stoichiometry.}
Moles of $\ce{Al}$ reacted: $n_{\ce{Al}} = \dfrac{4.50\;\mathrm{g}}{26.982\;\mathrm{g\cdot mol^{-1}}} = 0.1668\;\mathrm{mol}$. Using the mole ratio $\dfrac{\nu_{\ce{H2}}}{|\nu_{\ce{Al}}|} = \dfrac{3}{2}$:
$$n_{\ce{H2}} = \dfrac{3}{2}(0.1668\;\mathrm{mol}) = 0.2502\;\mathrm{mol} \implies m_{\ce{H2}} = (0.2502\;\mathrm{mol})(2.016\;\mathrm{g\cdot mol^{-1}}) = 0.504\;\mathrm{g}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-2-1',
          number: '4.4',
          title: 'Preparing Standard Acid by Volumetric Dilution',
          difficulty: 'Foundational',
          promptTex: String.raw`What volume of $12.1\;\mathrm{M}$ stock $\ce{HCl}$ is required to prepare $500.0\;\mathrm{mL}$ of $0.250\;\mathrm{M}\;\ce{HCl(aq)}$?`,
          hintTex: String.raw`Solve $V_1 = \dfrac{M_2 V_2}{M_1}$.`,
          solutionTex: String.raw`$$V_1 = \dfrac{(0.250\;\mathrm{M})(500.0\;\mathrm{mL})}{12.1\;\mathrm{M}} = 10.3\;\mathrm{mL}.$$`,
        },
        {
          id: 'chem-pp-4-2-2',
          number: '4.5',
          title: 'Nitric Acid Stock Molarity from Mass Percent and Density',
          difficulty: 'Standard',
          promptTex: String.raw`Commercial concentrated nitric acid ($\ce{HNO3}$, $M = 63.012\;\mathrm{g\cdot mol^{-1}}$) is $70.0\%$ by mass with density $\rho = 1.413\;\mathrm{g\cdot mL^{-1}}$. Find its molarity and the volume needed to make $500.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{HNO3}$.`,
          solutionTex: String.raw`Using $M_1 = \dfrac{10\,w\%\,\rho}{M_{\ce{HNO3}}}$:
$$M_1 = \dfrac{10(70.0)(1.413)}{63.012} = 15.70\;\mathrm{M}.$$
Diluting to $500.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}$ requires
$$V_1 = \dfrac{(0.200\;\mathrm{M})(500.0\;\mathrm{mL})}{15.70\;\mathrm{M}} = 6.37\;\mathrm{mL}.$$`,
        },
        {
          id: 'chem-pp-4-2-3',
          number: '4.6',
          title: 'Chloride Ion Concentration in a Mixed Salt Solution',
          difficulty: 'Standard',
          promptTex: String.raw`A solution is prepared by mixing $50.0\;\mathrm{mL}$ of $0.150\;\mathrm{M}\;\ce{AlCl3(aq)}$ with $150.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{CaCl2(aq)}$ (total volume $200.0\;\mathrm{mL}$). Compute $[\ce{Al^{3+}}]$, $[\ce{Ca^{2+}}]$, and $[\ce{Cl^-}]$.`,
          solutionTex: String.raw`Total millimoles: $n_{\ce{Al^{3+}}} = (0.150)(50.0) = 7.50\;\mathrm{mmol}$, $n_{\ce{Ca^{2+}}} = (0.200)(150.0) = 30.0\;\mathrm{mmol}$, and
$$n_{\ce{Cl^-}} = 3(7.50) + 2(30.0) = 22.5 + 60.0 = 82.5\;\mathrm{mmol}.$$
Dividing by $200.0\;\mathrm{mL}$ gives $[\ce{Al^{3+}}] = 0.0375\;\mathrm{M}$, $[\ce{Ca^{2+}}] = 0.150\;\mathrm{M}$, and $[\ce{Cl^-}] = 0.4125\;\mathrm{M}$ ($0.413\;\mathrm{M}$ to $3$ significant figures).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Extent of Reaction Invariant',
          formulaTex: String.raw`\xi = \dfrac{\Delta n_i}{\nu_i} \qquad (\nu_r < 0,\; \nu_p > 0)`,
          conditionNote: String.raw`Links mole changes of all reactants and products through a single scalar extent.`,
        },
        {
          name: 'Molarity Definition',
          formulaTex: String.raw`M = \dfrac{n_{\text{solute}}}{V_{\text{solution}}} = \dfrac{\mathrm{mmol}}{V_{\mathrm{mL}}}`,
          conditionNote: String.raw`Denominator is total solution volume, not pure solvent volume.`,
        },
        {
          name: 'Mass Percent & Density to Molarity',
          formulaTex: String.raw`M = \dfrac{10\,w\%\,\rho}{M_{\text{solute}}}`,
          conditionNote: String.raw`Requires mass percent $w\%$ (e.g., $96.0$ for $96\%$) and $\rho$ in $\mathrm{g\cdot mL^{-1}}$.`,
        },
        {
          name: 'Dilution & Mixing Conservation',
          formulaTex: String.raw`M_1 V_1 = M_2 V_2, \qquad M_s = M_0 \prod_{j=1}^s \dfrac{V_{\mathrm{tr}, j}}{V_{\mathrm{tot}, j}}`,
          conditionNote: String.raw`Valid for non-reacting solute dilutions and additive or flask-calibrated volumes.`,
        },
      ],
      commonMistakes: [
        String.raw`Setting $V_2$ in $M_1 V_1 = M_2 V_2$ equal to the volume of water added rather than the **final total solution volume** ($V_1 + V_{\text{water}}$).`,
        String.raw`Neglecting stoichiometric ion multiplicity (such as $3\;\ce{Cl^-}$ per $\ce{AlCl3}$ or $2\;\ce{Na^+}$ per $\ce{Na2SO4}$) when computing ion molarities.`,
        String.raw`Using raw gram ratios instead of balanced mole ratios ($\nu_B / \nu_A$) between reactants and products.`,
      ],
    },
    {
      id: 'chem-4-3',
      chapterNumber: 4,
      sectionCode: '4.3',
      title: 'Limiting Reactants, ICE Extent Tables, and Excess Reagent Accounting',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-4-2'],
      learningObjectives: [
        String.raw`Identify the **limiting reactant** rigorously across two, three, or more reagents by minimizing initial extent $\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{|\nu_i|}\right)$.`,
        String.raw`Construct complete stoichiometric **ICE (Initial, Change, Final)** molar accounting tables to track products formed and excess reagents remaining.`,
        String.raw`Audit every limiting-reactant calculation using total mass conservation ($\sum m_{\mathrm{initial}} = \sum m_{\mathrm{final}}$).`,
      ],
      overviewTex: String.raw`Chemical reactions rarely begin with reactants mixed in exact stoichiometric proportions. Whichever reactant runs out first is the **limiting reactant**, capping the maximum possible reaction extent $\xi_{\max}$ and fixing the maximum theoretical yield of every product. All other reactants remain partially unconsumed as **excess reagents**.

Organizing mole accounting into a structured **ICE (Initial, Change, Final)** table turns multi-reactant problems into transparent, self-checking arithmetic backed by conservation of total mass.`,
      lectureBlocks: [
        {
          id: 'chem-4-3-extent-criterion',
          heading: '1. Systematic Limiting Reactant Criterion',
          bodyTex: String.raw`Given initial reactant moles $n_{1,0}, n_{2,0}, \dots$ with unsigned balanced coefficients $|\nu_1|, |\nu_2|, \dots$, each reactant individually could sustain at most an extent $\xi_i = \dfrac{n_{i,0}}{|\nu_i|}$ before hitting zero. Requiring every final reactant mole count $n_{i, f} = n_{i,0} - |\nu_i|\,\xi \ge 0$ forces $\xi \le \xi_i$ for all $i$. Therefore, complete reaction stops at the minimum threshold:
\begin{equation}
\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{|\nu_i|}\right).
\end{equation}
Any reactant achieving $\xi_{\max}$ is **limiting** ($n_{i, f} = 0$); every reactant with $\xi_i > \xi_{\max}$ remains in **excess**. This criterion works identically for $2$, $3$, or $N$ reactants and exposes why comparing raw masses or raw unscaled moles fails whenever coefficients differ.`,
        },
        {
          id: 'chem-4-3-ice-table',
          heading: '2. Stoichiometric ICE Accounting Tables and Mass Audit',
          bodyTex: String.raw`Once $\xi_{\max}$ is identified, track every species in a three-row stoichiometric table (**I**nitial moles, **C**hange $\Delta n_j = \nu_j \xi_{\max}$, **E**nd/Final moles $n_{j, f} = n_{j,0} + \nu_j \xi_{\max}$):
$$\begin{array}{lccc}
\textbf{Row (units: mol)} & \nu_A A & + \;\nu_B B & \longrightarrow \;\nu_P P \\
\hline
\textbf{Initial } (n_0) & n_{A,0} & n_{B,0} & 0 \\
\textbf{Change } (\Delta n = \nu\xi_{\max}) & -|\nu_A|\,\xi_{\max} & -|\nu_B|\,\xi_{\max} & +\nu_P\,\xi_{\max} \\
\textbf{Final } (n_f) & n_{A,0} - |\nu_A|\,\xi_{\max} & n_{B,0} - |\nu_B|\,\xi_{\max} & \nu_P\,\xi_{\max}
\end{array}$$

Because total mass is strictly conserved in closed reactors, multiplying every entry in the **Final** row (including all products and all unreacted excess reactants) by its molar mass *must* equal the total initial reactant mass:
\begin{equation}
\sum_{\text{reactants}} m_{r, 0} = \sum_{\text{products}} m_{p, f} + \sum_{\text{excess}} m_{e, f}.
\end{equation}`,
        },
        {
          id: 'chem-4-3-limiting-solution',
          heading: '3. Limiting Reactants with Mixed Solid, Gas, and Solution Feeds',
          bodyTex: String.raw`To compare reactants entering in different phases:
\begin{itemize}
\item **Pure solids or liquids:** Convert mass to moles via $n_{i,0} = \dfrac{m_{i,0}}{M_i}$ (or volume $\times$ density $\div M_i$).
\item **Aqueous solutions:** Convert directly via $n_{i,0} = M_i V_i$ (in $\mathrm{mol}$ if $V_i$ is in $\mathrm{L}$, or $\mathrm{mmol}$ if $V_i$ is in $\mathrm{mL}$).
\end{itemize}
If an excess aqueous solute remains unconsumed after reaction in total solution volume $V_{\text{tot}}$, its residual post-reaction concentration is simply $c_{\text{excess}} = \dfrac{n_{\text{excess}, f}}{V_{\text{tot}}}$.`,
        },
      ],
      visualId: 'chem-stoichiometry-yield',
      workedExamples: [
        {
          id: 'chem-ex-4-3-1',
          number: 'Example 4.3.1',
          title: 'Thermite Reaction ICE Table, Excess Mass, and Mass-Balance Audit',
          promptTex: String.raw`In the thermite reaction $\ce{Fe2O3(s) + 2 Al(s) -> 2 Fe(l) + Al2O3(s)}$, $120.0\;\mathrm{g}$ of $\ce{Fe2O3}$ ($159.69\;\mathrm{g\cdot mol^{-1}}$) reacts completely with $50.0\;\mathrm{g}$ of $\ce{Al}$ ($26.982\;\mathrm{g\cdot mol^{-1}}$). Construct the full ICE table and calculate (a) the limiting reactant, (b) theoretical masses of $\ce{Fe}$ ($55.845\;\mathrm{g\cdot mol^{-1}}$) and $\ce{Al2O3}$ ($101.96\;\mathrm{g\cdot mol^{-1}}$), (c) grams of excess reactant remaining, and (d) verify total mass conservation.`,
          stepsNote: String.raw`Divide each reactant's moles by its balanced coefficient ($1$ vs. $2$) before subtracting changes.`,
          solutionTex: String.raw`\textbf{Step 1: Initial reactant moles and limiting extent.}
$$n_{\ce{Fe2O3}, 0} = \dfrac{120.0}{159.69} = 0.7515\;\mathrm{mol}, \qquad n_{\ce{Al}, 0} = \dfrac{50.0}{26.982} = 1.8531\;\mathrm{mol}.$$
Compare extents: $\xi_{\ce{Fe2O3}} = \dfrac{0.7515}{1} = 0.7515\;\mathrm{mol} < \xi_{\ce{Al}} = \dfrac{1.8531}{2} = 0.9265\;\mathrm{mol}$.
Thus (a) **$\ce{Fe2O3}$ is the limiting reactant** ($\xi_{\max} = 0.7515\;\mathrm{mol}$).

\textbf{Step 2: Full ICE table ($\mathrm{mol}$).}
$$\begin{array}{lcccc}
\textbf{Stage} & \ce{Fe2O3} & \ce{2 Al} & \ce{2 Fe} & \ce{Al2O3} \\
\hline
\textbf{Initial} & 0.7515 & 1.8531 & 0 & 0 \\
\textbf{Change} & -0.7515 & -1.5030 & +1.5030 & +0.7515 \\
\textbf{Final} & 0 & 0.3501 & 1.5030 & 0.7515
\end{array}$$

\textbf{Step 3: Convert final moles to masses and check total mass.}
- (b) $m_{\ce{Fe}} = (1.5030)(55.845) = 83.93\;\mathrm{g}$; $m_{\ce{Al2O3}} = (0.7515)(101.96) = 76.62\;\mathrm{g}$.
- (c) Unreacted excess $\ce{Al}$: $m_{\ce{Al}, \text{ex}} = (0.3501)(26.982) = 9.45\;\mathrm{g}$ ($40.55\;\mathrm{g}$ consumed).
- (d) Mass check: Initial $= 120.0 + 50.0 = 170.0\;\mathrm{g}$; Final $= 83.93 + 76.62 + 9.45 = 170.00\;\mathrm{g}$.`,
        },
        {
          id: 'chem-ex-4-3-2',
          number: 'Example 4.3.2',
          title: 'Haber-Bosch Ammonia Synthesis with Non-Stoichiometric Gas Feed',
          promptTex: String.raw`A reactor is charged with $56.0\;\mathrm{g}$ of $\ce{N2(g)}$ ($28.014\;\mathrm{g\cdot mol^{-1}}$) and $15.0\;\mathrm{g}$ of $\ce{H2(g)}$ ($2.016\;\mathrm{g\cdot mol^{-1}}$) for $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$ ($M_{\ce{NH3}} = 17.031\;\mathrm{g\cdot mol^{-1}}$). Assuming complete conversion of the limiting reactant, find the mass of $\ce{NH3}$ formed and the mass of excess gas remaining.`,
          solutionTex: String.raw`\textbf{Step 1: Compare scaled reactant extents.}
$$n_{\ce{N2}, 0} = \dfrac{56.0}{28.014} = 1.9990\;\mathrm{mol} \implies \xi_{\ce{N2}} = \dfrac{1.9990}{1} = 1.9990\;\mathrm{mol},$$
$$n_{\ce{H2}, 0} = \dfrac{15.0}{2.016} = 7.4405\;\mathrm{mol} \implies \xi_{\ce{H2}} = \dfrac{7.4405}{3} = 2.4802\;\mathrm{mol}.$$
Since $\xi_{\ce{N2}} < \xi_{\ce{H2}}$, **$\ce{N2}$ is limiting** ($\xi_{\max} = 1.9990\;\mathrm{mol}$).

\textbf{Step 2: Calculate product and excess masses.}
- $\ce{NH3}$ formed: $n_{\ce{NH3}} = 2(1.9990) = 3.9980\;\mathrm{mol} \implies m_{\ce{NH3}} = (3.9980)(17.031) = 68.09\;\mathrm{g}$.
- $\ce{H2}$ remaining: $n_{\ce{H2}, f} = 7.4405 - 3(1.9990) = 1.4435\;\mathrm{mol} \implies m_{\ce{H2}, \text{ex}} = (1.4435)(2.016) = 2.91\;\mathrm{g}$.
(Check: $68.09 + 2.91 = 71.00\;\mathrm{g} = 56.0 + 15.0\;\mathrm{g}$.)`,
        },
        {
          id: 'chem-ex-4-3-3',
          number: 'Example 4.3.3',
          title: 'Three-Reactant Limiting Analysis in the Andrussow HCN Process',
          promptTex: String.raw`Hydrogen cyanide is manufactured industrially via $\ce{2 CH4(g) + 2 NH3(g) + 3 O2(g) -> 2 HCN(g) + 6 H2O(g)}$. If $48.0\;\mathrm{g}$ of $\ce{CH4}$ ($16.043\;\mathrm{g\cdot mol^{-1}}$), $42.5\;\mathrm{g}$ of $\ce{NH3}$ ($17.031\;\mathrm{g\cdot mol^{-1}}$), and $96.0\;\mathrm{g}$ of $\ce{O2}$ ($31.998\;\mathrm{g\cdot mol^{-1}}$) react completely, determine the limiting reactant and the theoretical mass of $\ce{HCN}$ ($27.026\;\mathrm{g\cdot mol^{-1}}$) produced.`,
          solutionTex: String.raw`\textbf{Step 1: Evaluate all three reactant extents $\xi_i = n_{i,0}/|\nu_i|$.}
\begin{align*}
\xi_{\ce{CH4}} &= \dfrac{48.0}{2 \times 16.043} = \dfrac{2.9920}{2} = 1.4960\;\mathrm{mol}, \\
\xi_{\ce{NH3}} &= \dfrac{42.5}{2 \times 17.031} = \dfrac{2.4954}{2} = 1.2477\;\mathrm{mol}, \\
\xi_{\ce{O2}} &= \dfrac{96.0}{3 \times 31.998} = \dfrac{3.0002}{3} = 1.0001\;\mathrm{mol}.
\end{align*}

\textbf{Step 2: Identify minimum extent and calculate $\ce{HCN}$ yield.}
Because $\xi_{\ce{O2}} = 1.0001\;\mathrm{mol}$ is smallest, **$\ce{O2}$ is the limiting reactant**, even though its raw mass ($96.0\;\mathrm{g}$) and raw moles ($3.00\;\mathrm{mol}$) were the largest. Thus:
$$n_{\ce{HCN}} = 2(1.0001) = 2.0002\;\mathrm{mol} \implies m_{\ce{HCN}} = (2.0002)(27.026) = 54.06\;\mathrm{g}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-3-1',
          number: '4.7',
          title: 'Hypergolic Hydrazine Rocket Propellant Limiting Reactant',
          difficulty: 'Foundational',
          promptTex: String.raw`For $\ce{N2H4(l) + 2 H2O2(l) -> N2(g) + 4 H2O(g)}$, $40.0\;\mathrm{g}$ of $\ce{N2H4}$ ($32.045\;\mathrm{g\cdot mol^{-1}}$) mixes with $75.0\;\mathrm{g}$ of $\ce{H2O2}$ ($34.015\;\mathrm{g\cdot mol^{-1}}$). Identify the limiting reactant and compute the mass of $\ce{H2O}$ ($18.015\;\mathrm{g\cdot mol^{-1}}$) produced.`,
          hintTex: String.raw`Remember to divide $n_{\ce{H2O2}, 0}$ by $2$.`,
          solutionTex: String.raw`$\xi_{\ce{N2H4}} = \dfrac{40.0}{32.045 \times 1} = 1.248\;\mathrm{mol}$; $\xi_{\ce{H2O2}} = \dfrac{75.0}{34.015 \times 2} = 1.102\;\mathrm{mol}$. Since $\xi_{\ce{H2O2}} < \xi_{\ce{N2H4}}$, **$\ce{H2O2}$ is limiting** ($\xi_{\max} = 1.102\;\mathrm{mol}$). Water produced: $n_{\ce{H2O}} = 4(1.102) = 4.410\;\mathrm{mol}$, giving $m_{\ce{H2O}} = (4.410)(18.015) = 79.4\;\mathrm{g}$.`,
        },
        {
          id: 'chem-pp-4-3-2',
          number: '4.8',
          title: 'Phosphorus Trichloride Synthesis and Excess Mass',
          difficulty: 'Standard',
          promptTex: String.raw`White phosphorus reacts with chlorine gas according to $\ce{P4(s) + 6 Cl2(g) -> 4 PCl3(l)}$. If $31.0\;\mathrm{g}$ of $\ce{P4}$ ($123.895\;\mathrm{g\cdot mol^{-1}}$) reacts with $85.0\;\mathrm{g}$ of $\ce{Cl2}$ ($70.906\;\mathrm{g\cdot mol^{-1}}$), find the theoretical mass of $\ce{PCl3}$ ($137.33\;\mathrm{g\cdot mol^{-1}}$) and the mass of unreacted excess reactant.`,
          solutionTex: String.raw`Initial extents: $\xi_{\ce{P4}} = \dfrac{31.0}{123.895} = 0.2502\;\mathrm{mol}$, while $\xi_{\ce{Cl2}} = \dfrac{85.0}{6 \times 70.906} = \dfrac{1.1988}{6} = 0.1998\;\mathrm{mol}$.
Hence $\ce{Cl2}$ is limiting ($\xi_{\max} = 0.1998\;\mathrm{mol}$).
- $m_{\ce{PCl3}} = 4(0.1998)(137.33) = 109.75\;\mathrm{g}$.
- Unreacted $\ce{P4} = (0.2502 - 0.1998)(123.895) = 6.24\;\mathrm{g}$ (check: $109.75 + 6.24 = 115.99\;\mathrm{g} \approx 31.0 + 85.0\;\mathrm{g}$).`,
        },
        {
          id: 'chem-pp-4-3-3',
          number: '4.9',
          title: 'Three-Reactant Urea/Carbamate Stoichiometry',
          difficulty: 'Standard',
          promptTex: String.raw`In the reaction $\ce{2 NaOH(aq) + CO2(g) -> Na2CO3(aq) + H2O(l)}$, $200.0\;\mathrm{mL}$ of $1.50\;\mathrm{M}\;\ce{NaOH}$ reacts with $7.92\;\mathrm{g}$ of $\ce{CO2}$ ($44.009\;\mathrm{g\cdot mol^{-1}}$). Identify the limiting reactant and calculate the post-reaction molarity of any excess reactant remaining in $200.0\;\mathrm{mL}$ of solution.`,
          solutionTex: String.raw`Initial moles: $n_{\ce{NaOH}, 0} = (1.50\;\mathrm{M})(0.2000\;\mathrm{L}) = 0.300\;\mathrm{mol} \implies \xi_{\ce{NaOH}} = \dfrac{0.300}{2} = 0.150\;\mathrm{mol}$; $n_{\ce{CO2}, 0} = \dfrac{7.92}{44.009} = 0.180\;\mathrm{mol} \implies \xi_{\ce{CO2}} = 0.180\;\mathrm{mol}$.
Thus **$\ce{NaOH}$ is limiting** ($\xi_{\max} = 0.150\;\mathrm{mol}$), and $0.180 - 0.150 = 0.030\;\mathrm{mol}$ of $\ce{CO2}$ remains unreacted (no excess dissolved $\ce{NaOH}$ remains, so $[\ce{NaOH}]_{\text{excess}} = 0$ and $[\ce{Na2CO3}] = \dfrac{0.150\;\mathrm{mol}}{0.2000\;\mathrm{L}} = 0.750\;\mathrm{M}$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Maximum Reaction Extent',
          formulaTex: String.raw`\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{|\nu_i|}\right)`,
          conditionNote: String.raw`Unambiguously identifies the limiting reactant for any number of reactants.`,
        },
        {
          name: 'ICE Final Mole Count',
          formulaTex: String.raw`n_{j, f} = n_{j,0} + \nu_j\,\xi_{\max}`,
          conditionNote: String.raw`Signed $\nu_j < 0$ for reactants, $\nu_j > 0$ for products; yields $0$ for the limiting reagent.`,
        },
        {
          name: 'Closed-Reactor Mass Audit',
          formulaTex: String.raw`\sum_{\text{reactants}} m_{r,0} = \sum_{\text{products}} m_{p,f} + \sum_{\text{excess}} m_{e,f}`,
          conditionNote: String.raw`Zero discrepancy (within rounding) confirms stoichiometric balance and ICE arithmetic.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming the reactant with the smaller mass in grams (or smaller raw mole count) is limiting without dividing by $|\nu_i|$.`,
        String.raw`Subtracting $\xi_{\max}$ instead of $|\nu_i|\,\xi_{\max}$ from non-unit excess reactants in the ICE table.`,
        String.raw`Using an excess reactant instead of the limiting reactant to compute product theoretical yield.`,
      ],
    },
    {
      id: 'chem-4-4',
      chapterNumber: 4,
      sectionCode: '4.4',
      title: 'Theoretical & Percent Yield, Consecutive/Parallel Reactions, and Atom Economy',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-4-3'],
      learningObjectives: [
        String.raw`Compute **percent yield** from theoretical and actual yields, and scale backwards from a target isolated product mass to required starting materials.`,
        String.raw`Combine **consecutive reactions** into a net overall equation and calculate compounded multi-step yield $Y_{\mathrm{overall}} = \prod_{j=1}^k Y_j$.`,
        String.raw`Quantify **parallel competing pathways** using reactant **conversion** $X$, **selectivity** $S$, and fractional product yield $Y = X \cdot S$.`,
        String.raw`Evaluate synthesis sustainability using **Atom Economy** and the environmental **$E$-factor**.`,
      ],
      overviewTex: String.raw`Real syntheses rarely deliver $100\%$ of the theoretical yield calculated from a limiting reactant. Reversible chemical equilibria, competing side reactions, incomplete mixing, and mechanical losses during filtration or recrystallization leave the isolated **actual yield** strictly below the **theoretical yield**.

Evaluating multi-step industrial processes requires tracking how fractional yields compound sequentially, accounting for branching selectivity in parallel pathways, and measuring green mass efficiency via **atom economy**.`,
      lectureBlocks: [
        {
          id: 'chem-4-4-yields',
          heading: '1. Theoretical, Actual, and Percent Yield (Forward and Backward Design)',
          bodyTex: String.raw`Once the limiting reactant fixes $\xi_{\max}$, the **theoretical yield** is $n_{\text{theo}} = \nu_{\text{prod}}\,\xi_{\max}$ (or $m_{\text{theo}} = n_{\text{theo}}\,M_{\text{prod}}$). Comparing this ceiling with the isolated **actual yield** defines fractional yield $Y \in [0, 1]$ and **percent yield**:
\begin{equation}
\%\,\text{Yield} = \dfrac{\text{actual yield}}{\text{theoretical yield}} \times 100\%, \qquad Y = \dfrac{m_{\text{actual}}}{m_{\text{theo}}} = \dfrac{n_{\text{actual}}}{n_{\text{theo}}}.
\end{equation}
Notice two opposite directions of calculation:
\begin{itemize}
\item **Forward analysis:** $m_{\text{actual}} = Y \cdot m_{\text{theo}}$ (actual product cannot exceed $100\%$ unless the sample contains unremoved solvent or impurity).
\item **Backward synthesis planning:** To isolate a target mass $m_{\text{target}}$ in a step of known fractional yield $Y$, one must scale up the starting theoretical demand:
$$m_{\text{theo, needed}} = \dfrac{m_{\text{target}}}{Y}.$$
\end{itemize}`,
        },
        {
          id: 'chem-4-4-consecutive-parallel',
          heading: '2. Consecutive Multi-Step Syntheses and Parallel Competing Pathways',
          bodyTex: String.raw`In a $k$-step linear sequence $\ce{A ->[Y_1] B ->[Y_2] \dots ->[Y_k] P}$ where every intermediate formed in step $j$ feeds into step $j+1$, yields compound multiplicatively:
\begin{equation}
Y_{\text{overall}} = \prod_{j=1}^k Y_j.
\end{equation}
Even an impressive $85\%$ average yield per step degrades rapidly across long sequences ($0.85^{10} = 19.7\%$ over $10$ steps), making step economy paramount in organic and pharmaceutical synthesis. To obtain the **overall balanced equation**, scale intermediate equations so intermediate species appear with identical coefficients on opposite sides and cancel upon summation.

When a single reactant $A$ partitions across **parallel competing reactions** (for instance, desired partial oxidation $A \to P$ alongside undesired combustion $A \to S$), three distinct metrics characterize reactor performance:
\begin{equation}
X_A = \dfrac{n_{A,0} - n_{A,f}}{n_{A,0}}, \qquad S_{P/A} = \dfrac{(|\nu_A|/\nu_P)\,n_P}{n_{A,0} - n_{A,f}}, \qquad Y_P = \dfrac{(|\nu_A|/\nu_P)\,n_P}{n_{A,0}} = X_A \cdot S_{P/A},
\end{equation}
where $X_A$ is fractional **conversion** of $A$, $S_{P/A}$ is **selectivity** toward $P$ among reacted $A$, and $Y_P$ is overall **yield** of $P$.`,
        },
        {
          id: 'chem-4-4-green-chem',
          heading: String.raw`3. Green Chemistry Metrics: Atom Economy and Environmental $E$-Factor`,
          bodyTex: String.raw`Percent yield ignores reagents lost into stoichiometric byproducts (such as inorganic salts from Wittig or substitution reactions). **Atom economy** measures the intrinsic mass fraction of balanced reactants incorporated into the desired product (assuming $100\%$ yield and stoichiometric feed):
\begin{equation}
\%\,\text{Atom Economy} = \dfrac{\nu_{\text{desired}} M_{\text{desired}}}{\sum_{\text{all reactants}} |\nu_R| M_R} \times 100\%.
\end{equation}
Addition and catalytic rearrangement reactions ($\ce{A + B -> AB}$) automatically achieve $100\%$ atom economy, whereas substitution ($\ce{A-X + B-Y -> A-B + X-Y}$) and elimination reactions discard coproduct mass $\ce{X-Y}$. Complementarily, Sheldon's **$E$-factor** measures actual process waste generated per unit mass of isolated product:
\begin{equation}
E\text{-factor} = \dfrac{m_{\text{total waste}}}{m_{\text{desired product}}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-4-1',
          number: 'Example 4.4.1',
          title: 'Multi-Step Synthesis Overall Yield and Backward Feedstock Scaling',
          promptTex: String.raw`A $3$-step synthesis converts reactant $\ce{A}$ ($M_A = 120.0\;\mathrm{g\cdot mol^{-1}}$) into product $\ce{D}$ ($M_D = 180.0\;\mathrm{g\cdot mol^{-1}}$) with $1:1$ overall molar stoichiometry ($\ce{A -> B -> C -> D}$) and step yields $Y_1 = 85.0\%$, $Y_2 = 78.0\%$, and $Y_3 = 90.0\%$. Calculate (a) the overall percent yield and (b) the starting mass of $\ce{A}$ required to isolate $500.0\;\mathrm{g}$ of pure $\ce{D}$.`,
          solutionTex: String.raw`\textbf{Part (a): Compounded overall yield.}
$$Y_{\text{overall}} = (0.850)(0.780)(0.900) = 0.5967 \quad (59.67\%).$$

\textbf{Part (b): Backward feedstock scaling.}
Target moles of $\ce{D}$: $n_{D, \text{actual}} = \dfrac{500.0\;\mathrm{g}}{180.0\;\mathrm{g\cdot mol^{-1}}} = 2.7778\;\mathrm{mol}$. Dividing by $Y_{\text{overall}}$ gives required starting moles of $\ce{A}$:
$$n_{A, 0} = \dfrac{2.7778\;\mathrm{mol}}{0.5967} = 4.655\;\mathrm{mol} \implies m_{A, 0} = (4.655\;\mathrm{mol})(120.0\;\mathrm{g\cdot mol^{-1}}) = 558.6\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-ex-4-4-2',
          number: 'Example 4.4.2',
          title: 'Parallel Competing Pathways: Ethylene Epoxidation vs. Total Combustion',
          promptTex: String.raw`In the silver-catalyzed partial oxidation of ethylene, two parallel reactions occur simultaneously from $10.0\;\mathrm{mol}$ of $\ce{C2H4}$ fed with excess $\ce{O2}$:
$$\text{(1)}\;\ce{C2H4 + \dfrac{1}{2} O2 -> C2H4O}, \qquad \text{(2)}\;\ce{C2H4 + 3 O2 -> 2 CO2 + 2 H2O}.$$
If conversion of $\ce{C2H4}$ is $X = 60.0\%$ and selectivity toward ethylene oxide ($\ce{C2H4O}$) is $S = 80.0\%$, find the moles of $\ce{C2H4O}$ produced, moles of $\ce{CO2}$ produced, fractional yield $Y_{\ce{C2H4O}}$, and total moles of $\ce{O2}$ consumed.`,
          solutionTex: String.raw`\textbf{Step 1: Partition reacted $\ce{C2H4}$ between pathways (1) and (2).}
Reacted $\ce{C2H4}$: $\Delta n_{\ce{C2H4}} = X \cdot n_0 = (0.600)(10.0) = 6.00\;\mathrm{mol}$ ($4.00\;\mathrm{mol}$ unreacted).
Since $80.0\%$ of reacted ethylene enters pathway (1) and $20.0\%$ enters pathway (2):
$$\xi_1 = (0.800)(6.00) = 4.80\;\mathrm{mol}, \qquad \xi_2 = (0.200)(6.00) = 1.20\;\mathrm{mol}.$$

\textbf{Step 2: Products and $\ce{O2}$ consumption.}
- Ethylene oxide formed: $n_{\ce{C2H4O}} = 4.80\;\mathrm{mol}$, giving yield $Y_{\ce{C2H4O}} = X \cdot S = (0.600)(0.800) = 48.0\%$.
- Carbon dioxide formed: $n_{\ce{CO2}} = 2\,\xi_2 = 2(1.20) = 2.40\;\mathrm{mol}$.
- Total $\ce{O2}$ consumed: $n_{\ce{O2}} = \dfrac{1}{2}(4.80) + 3(1.20) = 2.40 + 3.60 = 6.00\;\mathrm{mol}$.`,
        },
        {
          id: 'chem-ex-4-4-3',
          number: 'Example 4.4.3',
          title: 'Atom Economy Comparison: Catalytic Hydration vs. Nucleophilic Substitution',
          promptTex: String.raw`Compare the percent atom economy of two synthetic routes to ethanol ($\ce{C2H5OH}$, $M = 46.07\;\mathrm{g\cdot mol^{-1}}$):
Route I (catalytic addition): $\ce{C2H4(g) + H2O(g) -> C2H5OH(g)}$,
Route II (substitution): $\ce{C2H5Br(l) + NaOH(aq) -> C2H5OH(aq) + NaBr(aq)}$ ($M_{\ce{C2H5Br}} = 108.97$, $M_{\ce{NaOH}} = 39.997\;\mathrm{g\cdot mol^{-1}}$).`,
          solutionTex: String.raw`\textbf{Route I (Catalytic Addition):}
Every reactant atom is incorporated into the single product $\ce{C2H5OH}$ ($M_{\ce{C2H4}} + M_{\ce{H2O}} = 28.05 + 18.02 = 46.07\;\mathrm{g\cdot mol^{-1}}$):
$$\text{Atom Economy (I)} = \dfrac{46.07}{46.07} \times 100\% = 100.0\%.$$

\textbf{Route II (Substitution generating $\ce{NaBr}$ waste):}
Total balanced reactant mass per mole of ethanol $= 108.97 + 39.997 = 148.96\;\mathrm{g\cdot mol^{-1}}$:
$$\text{Atom Economy (II)} = \dfrac{46.07}{148.96} \times 100\% = 30.93\%.$$
Even at $100\%$ chemical yield, Route II discards $69.07\%$ of its reactant mass as $\ce{NaBr}$ salt waste.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-4-1',
          number: '4.10',
          title: 'Two-Step Synthesis Yield and Backward Mass Scaling',
          difficulty: 'Foundational',
          promptTex: String.raw`A two-step route transforms $A \to B \to C$ ($1:1:1$ molar ratio) with Step $1$ yield $82.0\%$ and Step $2$ yield $75.0\%$. (a) If $1.00\;\mathrm{mol}$ of $A$ enters Step $1$, how many moles of $C$ are isolated? (b) If $M_A = 94.11\;\mathrm{g\cdot mol^{-1}}$ and $M_C = 180.16\;\mathrm{g\cdot mol^{-1}}$, what mass of $A$ is needed to isolate $100.0\;\mathrm{g}$ of $C$?`,
          hintTex: String.raw`Multiply the two yields, then divide the target moles of $C$ by $Y_{\mathrm{overall}}$.`,
          solutionTex: String.raw`(a) $Y_{\text{overall}} = (0.820)(0.750) = 0.615$ ($61.5\%$), so $n_C = 0.615\;\mathrm{mol}$.
(b) $n_{C, \text{target}} = \dfrac{100.0}{180.16} = 0.5551\;\mathrm{mol} \implies n_{A, 0} = \dfrac{0.5551}{0.615} = 0.9025\;\mathrm{mol} \implies m_A = (0.9025)(94.11) = 84.9\;\mathrm{g}$.`,
        },
        {
          id: 'chem-pp-4-4-2',
          number: '4.11',
          title: 'Overall Net Equation & Titanium Metallurgy Multi-Step Yield',
          difficulty: 'Standard',
          promptTex: String.raw`The Kroll process produces titanium metal in two steps:
Step 1 ($88.0\%$ yield): $\ce{TiO2(s) + 2 C(s) + 2 Cl2(g) -> TiCl4(l) + 2 CO(g)}$,
Step 2 ($92.0\%$ yield): $\ce{TiCl4(l) + 2 Mg(l) -> Ti(s) + 2 MgCl2(l)}$.
(a) Write the overall net balanced equation eliminating $\ce{TiCl4}$. (b) What mass of $\ce{Ti}$ ($47.867\;\mathrm{g\cdot mol^{-1}}$) is isolated from $500.0\;\mathrm{g}$ of $\ce{TiO2}$ ($79.866\;\mathrm{g\cdot mol^{-1}}$) with excess $\ce{C, Cl2, Mg}$?`,
          solutionTex: String.raw`(a) Because $\ce{TiCl4}$ already appears with coefficient $1$ as product in Step $1$ and reactant in Step $2$, adding both equations directly cancels $\ce{TiCl4}$:
$$\ce{TiO2(s) + 2 C(s) + 2 Cl2(g) + 2 Mg(l) -> Ti(s) + 2 CO(g) + 2 MgCl2(l)}.$$
(b) $n_{\ce{TiO2}} = \dfrac{500.0}{79.866} = 6.2605\;\mathrm{mol}$; overall yield $Y = (0.880)(0.920) = 0.8096$:
$$m_{\ce{Ti}} = (6.2605)(0.8096)(47.867) = 242.6\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-pp-4-4-3',
          number: '4.12',
          title: 'Atom Economy and E-Factor in Thermal Decomposition',
          difficulty: 'Standard',
          promptTex: String.raw`Quicklime ($\ce{CaO}$, $56.077\;\mathrm{g\cdot mol^{-1}}$) is produced by calcining limestone: $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$ ($M_{\ce{CaCO3}} = 100.087\;\mathrm{g\cdot mol^{-1}}$). Compute the percent atom economy for $\ce{CaO}$ and the $E$-factor if the reaction proceeds to $95.0\%$ yield (treating unreacted $\ce{CaCO3}$ and evolved $\ce{CO2}$ as waste).`,
          solutionTex: String.raw`$$\text{Atom Economy} = \dfrac{56.077}{100.087} \times 100\% = 56.03\%.$$
Per $1.000\;\mathrm{mol}$ ($100.087\;\mathrm{g}$) of $\ce{CaCO3}$ fed at $95.0\%$ yield, isolated $\ce{CaO}$ mass is $0.950(56.077) = 53.273\;\mathrm{g}$, while total remaining mass (waste $\ce{CO2}$ plus $0.050\;\mathrm{mol}$ unreacted $\ce{CaCO3}$) is $100.087 - 53.273 = 46.814\;\mathrm{g}$:
$$E\text{-factor} = \dfrac{46.814}{53.273} = 0.879.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Percent Yield & Target Scaling',
          formulaTex: String.raw`\%\,\text{Yield} = \dfrac{\text{actual}}{\text{theoretical}} \times 100\%, \qquad n_{\text{req}} = \dfrac{n_{\text{target}}}{Y}`,
          conditionNote: String.raw`Applies on either mass or molar basis for a single synthesis step.`,
        },
        {
          name: 'Consecutive Multi-Step Yield',
          formulaTex: String.raw`Y_{\text{overall}} = \prod_{j=1}^k Y_j`,
          conditionNote: String.raw`Assumes each intermediate passes quantitatively into the next step without side additions.`,
        },
        {
          name: 'Parallel Conversion, Selectivity & Yield',
          formulaTex: String.raw`X_A = \dfrac{n_{A,0} - n_{A,f}}{n_{A,0}}, \qquad S_{P/A} = \dfrac{(|\nu_A|/\nu_P)n_P}{n_{A,0} - n_{A,f}}, \qquad Y_P = X_A \cdot S_{P/A}`,
          conditionNote: String.raw`Distinguishes total reactant consumed ($X_A$) from pathway branching ($S_{P/A}$).`,
        },
        {
          name: String.raw`Atom Economy & $E$-Factor`,
          formulaTex: String.raw`\%\,\mathrm{AE} = \dfrac{\nu_{\text{des}} M_{\text{des}}}{\sum |\nu_R| M_R} \times 100\%, \qquad E = \dfrac{m_{\text{waste}}}{m_{\text{product}}}`,
          conditionNote: String.raw`Atom economy is stoichiometric (yield-independent); $E$-factor reflects actual process waste.`,
        },
      ],
      commonMistakes: [
        String.raw`Multiplying target product mass by $Y$ instead of dividing by $Y$ when back-calculating the required starting material.`,
        String.raw`Averaging step percent yields linearly ($\dfrac{Y_1 + Y_2}{2}$) instead of multiplying them ($Y_1 \cdot Y_2$).`,
        String.raw`Confusing **percent yield** (ratio of actual product to limiting theoretical product) with **atom economy** (stoichiometric fraction of reactant mass retained in desired product).`,
      ],
    },
    {
      id: 'chem-4-5',
      chapterNumber: 4,
      sectionCode: '4.5',
      title: 'Solution-Phase Reaction Stoichiometry, Gravimetric Analysis, and Simultaneous Mixtures',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-4-2', 'chem-4-3'],
      mathConnections: [
        {
          sectionId: '3-1',
          sectionCode: '3.1',
          label: 'Gaussian Elimination & Linear Systems',
          context: 'Solving 2 x 2 conservation systems for binary alloy and mixture compositions.',
        },
      ],
      learningObjectives: [
        String.raw`Solve limiting-reactant problems directly in aqueous solutions using millimoles ($\mathrm{mmol} = M \cdot V_{\mathrm{mL}}$) and compute post-reaction molarities of both **spectator** and **excess** ions.`,
        String.raw`Perform **gravimetric precipitation** purity assays using stoichiometric gravimetric factors $GF = \dfrac{\nu_{\mathrm{analyte}} M_{\mathrm{analyte}}}{\nu_{\mathrm{ppt}} M_{\mathrm{ppt}}}$.`,
        String.raw`Set up and solve $2 \times 2$ linear conservation systems to determine the composition of **simultaneous binary mixtures** (alloys, carbonate blends, or gas mixtures).`,
      ],
      overviewTex: String.raw`When reactions take place in aqueous solution, molarity replaces gram weight as the direct probe of reacting mole counts ($n = M V$). Tracking reactive depletion alongside non-reacting **spectator ions** yields the exact ionic composition left in the supernatant after precipitation or neutralization.

Two classic quantitative analytical methods round out reaction stoichiometry: **gravimetric analysis**, which weighs an insoluble precipitate to determine analyte purity, and **simultaneous mixture analysis**, which pairs total sample mass with total evolved gas or precipitate moles as a $2 \times 2$ linear system.`,
      lectureBlocks: [
        {
          id: 'chem-4-5-solution-stoich',
          heading: '1. Solution-Phase Limiting Reactants and Post-Reaction Ion Census',
          bodyTex: String.raw`When two aqueous electrolyte solutions of molarities $M_A, M_B$ and volumes $V_A, V_B$ mix to precipitate an insoluble solid or evolve a gas, track every dissociated **ion** rather than only whole salt formulas:
1. Convert each initial ion into millimoles: $n_{\text{ion}, 0} = (\text{ion multiplicity}) \cdot M_{\text{salt}} \cdot V_{\mathrm{mL}}$.
2. Identify the limiting reacting ion via $\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{|\nu_i|}\right)$ and remove solid precipitate or escaping gas from the aqueous phase.
3. Divide remaining aqueous **excess ions** and inert **spectator ions** by total solution volume $V_{\text{tot}} = V_A + V_B$ (neglecting trace precipitate solubility) to obtain exact final molarities. Verify that net charge in solution remains strictly zero.`,
        },
        {
          id: 'chem-4-5-gravimetric',
          heading: '2. Gravimetric Precipitation Analysis',
          bodyTex: String.raw`In **gravimetric analysis**, an impure solid sample of mass $m_{\text{sample}}$ is dissolved and treated with an excess precipitating reagent so that analyte $A$ converts quantitatively into a pure, insoluble, weighable precipitate $P$. From the balanced stoichiometric ratio $\nu_A : \nu_P$, the analyte mass in the sample is
\begin{equation}
m_A = m_P \left(\dfrac{\nu_A\,M_A}{\nu_P\,M_P}\right) = m_P \cdot GF, \qquad \%\,A = \dfrac{m_A}{m_{\text{sample}}} \times 100\%,
\end{equation}
where $GF = \dfrac{\nu_A\,M_A}{\nu_P\,M_P}$ is the **gravimetric factor**. For example, weighing $1.000\;\mathrm{g}$ of dry $\ce{AgCl}$ ($143.32\;\mathrm{g\cdot mol^{-1}}$) directly determines chloride mass via $GF = \dfrac{35.45}{143.32} = 0.2474$.`,
        },
        {
          id: 'chem-4-5-simultaneous-mixtures',
          heading: String.raw`3. Simultaneous Mixture Stoichiometry ($2 \times 2$ Conservation Systems)`,
          bodyTex: String.raw`Suppose a binary mixture of two chemically similar substances $1$ and $2$ (such as a $\ce{Mg/Al}$ alloy or $\ce{CaCO3/MgCO3}$ carbonate ore) of known total mass $m_{\text{mix}}$ reacts completely with an excess reagent to yield a measured total mole count $n_{\text{prod}}$ of a single common product (e.g., $\ce{H2}$ or $\ce{CO2}$). Letting $n_1, n_2$ denote the initial moles of components $1$ and $2$ produces an invertible $2 \times 2$ linear system:
\begin{equation}
\begin{cases}
M_1 n_1 + M_2 n_2 = m_{\text{mix}}, \\
\alpha_1 n_1 + \alpha_2 n_2 = n_{\text{prod}},
\end{cases}
\end{equation}
where $\alpha_k$ is the molar product ratio generated per mole of component $k$. Provided $M_1\alpha_2 \neq M_2\alpha_1$ (the components produce distinct product moles per gram), solving gives unique $(n_1, n_2)$ and exact mass percentages $\%\,m_k = \dfrac{n_k M_k}{m_{\text{mix}}} \times 100\%$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-5-1',
          number: 'Example 4.5.1',
          title: String.raw`Post-Precipitation Mass and Complete Ion Census ($\ce{PbI2}$)`,
          promptTex: String.raw`Mixing $40.0\;\mathrm{mL}$ of $0.250\;\mathrm{M}\;\ce{Pb(NO3)2(aq)}$ with $60.0\;\mathrm{mL}$ of $0.300\;\mathrm{M}\;\ce{KI(aq)}$ precipitates yellow $\ce{PbI2(s)}$ ($461.01\;\mathrm{g\cdot mol^{-1}}$):
$$\ce{Pb^{2+}(aq) + 2 I^-(aq) -> PbI2(s)}.$$
Compute (a) the theoretical mass of $\ce{PbI2(s)}$ formed and (b) the final molarities of all dissolved ions ($\ce{Pb^{2+}}$, $\ce{I^-}$, $\ce{K^+}$, $\ce{NO3^-}$) in $V_{\text{tot}} = 100.0\;\mathrm{mL}$.`,
          solutionTex: String.raw`\textbf{Step 1: Initial ion millimoles and limiting ion.}
- $n_{\ce{Pb^{2+}}, 0} = (0.250)(40.0) = 10.0\;\mathrm{mmol}$; $n_{\ce{NO3^-}, 0} = 2(10.0) = 20.0\;\mathrm{mmol}$.
- $n_{\ce{I^-}, 0} = (0.300)(60.0) = 18.0\;\mathrm{mmol}$; $n_{\ce{K^+}, 0} = 18.0\;\mathrm{mmol}$.
Comparing extents: $\xi_{\ce{Pb^{2+}}} = \dfrac{10.0}{1} = 10.0\;\mathrm{mmol}$ vs. $\xi_{\ce{I^-}} = \dfrac{18.0}{2} = 9.00\;\mathrm{mmol}$.
Hence **$\ce{I^-}$ is limiting** ($\xi_{\max} = 9.00\;\mathrm{mmol}$).

\textbf{Step 2: Precipitate mass and residual ion molarities.}
- (a) $m_{\ce{PbI2}} = (9.00 \times 10^{-3}\;\mathrm{mol})(461.01\;\mathrm{g\cdot mol^{-1}}) = 4.149\;\mathrm{g}$.
- (b) Excess $\ce{Pb^{2+}}$ remaining $= 10.0 - 9.00 = 1.00\;\mathrm{mmol}$. Dividing all dissolved millimoles by $V_{\text{tot}} = 100.0\;\mathrm{mL}$:
$$[\ce{Pb^{2+}}] = 0.0100\;\mathrm{M}, \qquad [\ce{I^-}] \approx 0\;\mathrm{M}, \qquad [\ce{K^+}] = 0.180\;\mathrm{M}, \qquad [\ce{NO3^-}] = 0.200\;\mathrm{M}.$$
Electroneutrality check: $+2(0.0100) + 1(0.180) - 1(0.200) = 0$.`,
        },
        {
          id: 'chem-ex-4-5-2',
          number: 'Example 4.5.2',
          title: 'Gravimetric Sulfate Purity Assay via Barium Sulfate',
          promptTex: String.raw`A $2.500\;\mathrm{g}$ sample of impure sodium sulfate ($\ce{Na2SO4}$, $142.036\;\mathrm{g\cdot mol^{-1}}$) is dissolved in water and treated with excess $\ce{BaCl2(aq)}$, yielding $2.145\;\mathrm{g}$ of pure, dry $\ce{BaSO4(s)}$ ($233.383\;\mathrm{g\cdot mol^{-1}}$). Calculate the mass percent of $\ce{Na2SO4}$ in the sample.`,
          solutionTex: String.raw`\textbf{Step 1: Relate precipitate moles to analyte moles.}
Because each formula unit of $\ce{BaSO4}$ captures exactly $1\;\ce{SO4^{2-}}$ from $1\;\ce{Na2SO4}$:
$$n_{\ce{Na2SO4}} = n_{\ce{BaSO4}} = \dfrac{2.145\;\mathrm{g}}{233.383\;\mathrm{g\cdot mol^{-1}}} = 0.0091909\;\mathrm{mol}.$$

\textbf{Step 2: Convert to mass and percent purity.}
$$m_{\ce{Na2SO4}} = (0.0091909\;\mathrm{mol})(142.036\;\mathrm{g\cdot mol^{-1}}) = 1.3054\;\mathrm{g},$$
$$\%\,\ce{Na2SO4} = \dfrac{1.3054\;\mathrm{g}}{2.500\;\mathrm{g}} \times 100\% = 52.22\%.$$`,
        },
        {
          id: 'chem-ex-4-5-3',
          number: 'Example 4.5.3',
          title: String.raw`Binary $\ce{Mg}/\ce{Al}$ Alloy Composition via $2 \times 2$ Simultaneous Stoichiometry`,
          promptTex: String.raw`A $1.500\;\mathrm{g}$ sample of a magnesium-aluminum alloy dissolves completely in excess $\ce{HCl(aq)}$ according to:
$$\ce{Mg(s) + 2 HCl(aq) -> MgCl2(aq) + H2(g)}, \qquad \ce{2 Al(s) + 6 HCl(aq) -> 2 AlCl3(aq) + 3 H2(g)},$$
evolving a total of $0.0720\;\mathrm{mol}$ of $\ce{H2(g)}$. Given $M_{\ce{Mg}} = 24.305\;\mathrm{g\cdot mol^{-1}}$ and $M_{\ce{Al}} = 26.982\;\mathrm{g\cdot mol^{-1}}$, determine the mass percent of $\ce{Mg}$ and $\ce{Al}$ in the alloy.`,
          solutionTex: String.raw`\textbf{Step 1: Formulate the $2 \times 2$ linear conservation system.}
Let $x = n_{\ce{Mg}}$ and $y = n_{\ce{Al}}$. Total mass conservation and $\ce{H2}$ stoichiometry ($1\;\ce{H2}/\ce{Mg}$, $\dfrac{3}{2}\;\ce{H2}/\ce{Al}$) give:
$$\begin{cases}
24.305\,x + 26.982\,y = 1.500, \\
x + \dfrac{3}{2}y = 0.0720.
\end{cases}$$

\textbf{Step 2: Solve by elimination ($x = 0.0720 - 1.5y$).}
Substitute into the mass equation:
$$24.305(0.0720 - 1.5y) + 26.982\,y = 1.500 \implies 1.74996 - 36.4575\,y + 26.982\,y = 1.500,$$
$$9.4755\,y = 0.24996 \implies y = n_{\ce{Al}} = 0.02638\;\mathrm{mol}, \qquad x = 0.0720 - 1.5(0.02638) = 0.03243\;\mathrm{mol}.$$

\textbf{Step 3: Compute mass percentages.}
$$m_{\ce{Mg}} = (0.03243)(24.305) = 0.7882\;\mathrm{g} \;(52.55\%), \qquad m_{\ce{Al}} = (0.02638)(26.982) = 0.7118\;\mathrm{g} \;(47.45\%).$$
Check: $0.7882 + 0.7118 = 1.5000\;\mathrm{g}$ and $0.03243 + 1.5(0.02638) = 0.07200\;\mathrm{mol}\;\ce{H2}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-5-1',
          number: '4.13',
          title: 'Barium Sulfate Solution Precipitation and Excess Ion Molarities',
          difficulty: 'Foundational',
          promptTex: String.raw`If $50.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{BaCl2(aq)}$ mixes with $50.0\;\mathrm{mL}$ of $0.120\;\mathrm{M}\;\ce{Na2SO4(aq)}$ ($V_{\text{tot}} = 100.0\;\mathrm{mL}$), compute the mass of $\ce{BaSO4(s)}$ ($233.383\;\mathrm{g\cdot mol^{-1}}$) formed and the final molarities of $\ce{Ba^{2+}}$, $\ce{SO4^{2-}}$, $\ce{Na^+}$, and $\ce{Cl^-}$.`,
          solutionTex: String.raw`Initial millimoles: $n_{\ce{Ba^{2+}}} = 10.0\;\mathrm{mmol}$, $n_{\ce{Cl^-}} = 20.0\;\mathrm{mmol}$, $n_{\ce{SO4^{2-}}} = 6.00\;\mathrm{mmol}$, $n_{\ce{Na^+}} = 12.0\;\mathrm{mmol}$.
$\ce{SO4^{2-}}$ is limiting ($\xi_{\max} = 6.00\;\mathrm{mmol}$), producing $m_{\ce{BaSO4}} = (6.00 \times 10^{-3})(233.383) = 1.400\;\mathrm{g}$.
Remaining in $100.0\;\mathrm{mL}$: $[\ce{Ba^{2+}}] = \dfrac{10.0 - 6.00}{100.0} = 0.0400\;\mathrm{M}$, $[\ce{SO4^{2-}}] \approx 0$, $[\ce{Na^+}] = 0.120\;\mathrm{M}$, $[\ce{Cl^-}] = 0.200\;\mathrm{M}$.`,
        },
        {
          id: 'chem-pp-4-5-2',
          number: '4.14',
          title: 'Gravimetric Determination of Soluble Chloride',
          difficulty: 'Standard',
          promptTex: String.raw`A $1.200\;\mathrm{g}$ sample of impure $\ce{NaCl}$ ($58.443\;\mathrm{g\cdot mol^{-1}}$) is dissolved and treated with excess $\ce{AgNO3(aq)}$, forming $2.350\;\mathrm{g}$ of dried $\ce{AgCl(s)}$ ($143.321\;\mathrm{g\cdot mol^{-1}}$). What is the mass percent of $\ce{NaCl}$ in the sample?`,
          hintTex: String.raw`Use $1\;\mathrm{mol}\;\ce{AgCl} \leftrightarrow 1\;\mathrm{mol}\;\ce{NaCl}$.`,
          solutionTex: String.raw`$$n_{\ce{NaCl}} = n_{\ce{AgCl}} = \dfrac{2.350}{143.321} = 0.016397\;\mathrm{mol} \implies m_{\ce{NaCl}} = (0.016397)(58.443) = 0.9583\;\mathrm{g}.$$
$$\%\,\ce{NaCl} = \dfrac{0.9583}{1.200} \times 100\% = 79.86\%.$$`,
        },
        {
          id: 'chem-pp-4-5-3',
          number: '4.15',
          title: String.raw`Carbonate Mineral Blend Analysis via $2 \times 2$ Linear System`,
          difficulty: 'Standard',
          promptTex: String.raw`A $2.000\;\mathrm{g}$ mixture of $\ce{CaCO3}$ ($100.09\;\mathrm{g\cdot mol^{-1}}$) and $\ce{MgCO3}$ ($84.31\;\mathrm{g\cdot mol^{-1}}$) decomposes completely upon heating ($\ce{MCO3 -> MO + CO2}$), releasing $0.0220\;\mathrm{mol}$ of $\ce{CO2(g)}$. Determine the mass percent of each carbonate in the mixture.`,
          solutionTex: String.raw`Let $x = n_{\ce{CaCO3}}$ and $y = n_{\ce{MgCO3}}$. Both yield $1\;\mathrm{mol}\;\ce{CO2}$ per $\mathrm{mol}$ carbonate:
$$100.09\,x + 84.31\,y = 2.000, \qquad x + y = 0.0220 \implies y = 0.0220 - x.$$
Substituting gives $(100.09 - 84.31)x + 84.31(0.0220) = 2.000 \implies 15.78\,x = 0.14518 \implies x = 0.00920\;\mathrm{mol}$ and $y = 0.01280\;\mathrm{mol}$.
Converting to mass percentages:
$$m_{\ce{CaCO3}} = (0.00920)(100.09) = 0.9208\;\mathrm{g} \;(46.04\%), \qquad m_{\ce{MgCO3}} = (0.01280)(84.31) = 1.0792\;\mathrm{g} \;(53.96\%).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Solution Millimoles & Residual Ion Concentration',
          formulaTex: String.raw`n_0\;(\mathrm{mmol}) = M \cdot V_{\mathrm{mL}}, \qquad [\text{Ion}]_f = \dfrac{n_{\text{ion}, f}\;(\mathrm{mmol})}{V_A + V_B\;(\mathrm{mL})}`,
          conditionNote: String.raw`Requires additive volumes and negligible solubility of any precipitated solid.`,
        },
        {
          name: 'Gravimetric Factor',
          formulaTex: String.raw`m_A = m_P\left(\dfrac{\nu_A\,M_A}{\nu_P\,M_P}\right)`,
          conditionNote: String.raw`Valid when analyte $A$ converts quantitatively ($100\%$ capture) to pure dried precipitate $P$.`,
        },
        {
          name: 'Simultaneous Mixture System',
          formulaTex: String.raw`M_1 n_1 + M_2 n_2 = m_{\text{mix}}, \qquad \alpha_1 n_1 + \alpha_2 n_2 = n_{\text{prod}}`,
          conditionNote: String.raw`Requires unique solution ($M_1\alpha_2 \neq M_2\alpha_1$) and complete conversion of both components.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to sum the two mixed solution volumes ($V_{\text{tot}} = V_A + V_B$) when computing post-reaction ion molarities.`,
        String.raw`Treating a limiting precipitating ion as still present at significant molarity instead of dropping to trace equilibrium levels while only the **excess** ion remains.`,
        String.raw`Confusing mole fraction with mass fraction when reporting the composition of a binary mixture solved in moles $(n_1, n_2)$.`,
      ],
    },
  ],
};

export default chapter;
