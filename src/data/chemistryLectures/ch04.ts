import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 4,
  title: 'Chemical Reactions',
  subtitle: 'Balancing chemical equations via linear algebra, reaction stoichiometry, solution molarity & dilutions, limiting reactants, and percent/sequential yield.',
  sections: [
    {
      id: 'chem-4-1',
      chapterNumber: 4,
      sectionCode: '4.1',
      title: 'Chemical Equations, Atom Conservation, and Null-Space Matrix Balancing',
      status: 'published',
      estimatedMinutes: 25,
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
        String.raw`Balance molecular equations while strictly preserving chemical formulas (modifying stoichiometric coefficients $\nu_i$ only, never subscripts).`,
        String.raw`Formulate complex reaction balancing as a homogeneous matrix equation $\mathbf{A}\vec{c} = \vec{0}$ over atom and net-charge rows.`,
        String.raw`Scale fractional rational null-space solutions to smallest coprime positive integers.`,
      ],
      overviewTex: String.raw`A balanced chemical equation encodes Dalton's atomic conservation law: every element and net electric charge must balance identically across reactants and products. While simple reactions yield quickly to inspection, complex multi-species redox equations reduce cleanly to finding the null space of the elemental composition matrix.`,
      lectureBlocks: [
        {
          id: 'chem-4-1-matrix',
          heading: '1. Stoichiometric Conservation Matrix A c = 0',
          bodyTex: String.raw`Assign positive coefficients $c_j > 0$ to products and negative coefficients to reactants ($\sum_{j=1}^{k} a_{ij} c_j = 0$ for each element $i$ and net charge). By the rank–nullity theorem, any standard single-reaction system has a one-dimensional null space ($\dim \ker \mathbf{A} = 1$), yielding a unique set of smallest positive integers after clearing denominators!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-1-1',
          number: 'Example 4.1.1',
          title: 'Balancing Ammonia Catalytic Oxidation by Inspection and Algebra',
          promptTex: String.raw`Balance the Ostwald process combustion step: $\ce{a NH3(g) + b O2(g) -> c NO(g) + d H2O(g)}$.`,
          stepsNote: String.raw`Set $a = 1$ temporarily to solve $c, d, b$ algebraically, then clear denominators.`,
          solutionTex: String.raw`Letting $a = 1$: N balance gives $c = 1$; H balance gives $3(1) = 2d \implies d = \dfrac{3}{2}$; O balance gives $2b = c + d = 1 + \dfrac{3}{2} = \dfrac{5}{2} \implies b = \dfrac{5}{4}$.
Multiplying $(1, \dfrac{5}{4}, 1, \dfrac{3}{2})$ by $4$ clears all fractions:
$$\ce{4 NH3(g) + 5 O2(g) -> 4 NO(g) + 6 H2O(g)}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-1-1',
          number: '4.1',
          title: 'Balancing Combustion of Nitroglycerin',
          difficulty: 'Standard',
          promptTex: String.raw`Find smallest whole-number coefficients for $\ce{C3H5N3O9(l) -> CO2(g) + H2O(g) + N2(g) + O2(g)}$.`,
          hintTex: String.raw`Start with $4$ moles of \ce{C3H5N3O9} or set reactant $= 1$ and clear quarters.`,
          solutionTex: String.raw`With $1\;\ce{C3H5N3O9}$: $3\,\ce{CO2}$, $\dfrac{5}{2}\,\ce{H2O}$, $\dfrac{3}{2}\,\ce{N2}$, leaving $9 - 6 - \dfrac{5}{2} = \dfrac{1}{2}\;\ce{O} = \dfrac{1}{4}\;\ce{O2}$. Multiplying by $4$:
$$\ce{4 C3H5N3O9(l) -> 12 CO2(g) + 10 H2O(g) + 6 N2(g) + O2(g)}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Null-Space Conservation',
          formulaTex: String.raw`\mathbf{A}\vec{c} = \vec{0} \quad (\text{atoms \& charge conserved})`,
          conditionNote: 'Unique up to overall integer scaling when nullity = 1.',
        },
      ],
      commonMistakes: [
        'Changing chemical formula subscripts (e.g., turning H2O into H2O2) to force oxygen atoms to match.',
      ],
    },
    {
      id: 'chem-4-2',
      chapterNumber: 4,
      sectionCode: '4.2',
      title: 'Reaction Stoichiometry, Molarity, and Quantitative Dilutions',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-4-1'],
      learningObjectives: [
        String.raw`Convert reactant mass or solution volume into product yields using balanced mole ratios $\dfrac{\nu_B}{\nu_A}$.`,
        String.raw`Calculate molar concentration $c = \dfrac{n_{\text{solute}}}{V_{\text{solution}}}$ and design serial dilutions via solute conservation $M_1 V_1 = M_2 V_2$.`,
        String.raw`Compute individual ion molarities in dissociated strong-electrolyte mixtures.`,
      ],
      overviewTex: String.raw`In chemical reactions, **molar stoichiometry**, not raw grams, governs reactant consumption and product formation. In solution-phase chemistry, molarity ($M = \mathrm{mol\cdot L^{-1}}$) directly connects volumetric pipette/burette readings to reacting mole counts, while dilution adds pure solvent without altering solute moles.`,
      lectureBlocks: [
        {
          id: 'chem-4-2-molarity',
          heading: '1. Extent of Reaction & Solution Molarity Equations',
          bodyTex: String.raw`For any balanced reaction $\nu_A A + \nu_B B \to \nu_P P$, reacting moles lock together through the invariant **extent** $\xi$:
\begin{equation}
\xi = \dfrac{|\Delta n_A|}{\nu_A} = \dfrac{|\Delta n_B|}{\nu_B} = \dfrac{\Delta n_P}{\nu_P}.
\end{equation}
When preparing solutions of molarity $M_2$ by diluting a stock solution $M_1$ with pure solvent, solute moles remain conserved:
\begin{equation}
n_{\text{solute}} = M_1 V_1 = M_2 V_2, \qquad M_{\text{mix}} = \dfrac{\sum_k M_k V_k}{V_{\text{total}}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-2-1',
          number: 'Example 4.2.1',
          title: 'Mixed Ion Molarity Upon Combining Aqueous Electrolytes',
          promptTex: String.raw`If $25.0\;\mathrm{mL}$ of $0.400\;\mathrm{M}\;\ce{Na2SO4(aq)}$ is mixed with $75.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{NaCl(aq)}$ (assuming additive volumes, $V_{\text{tot}} = 100.0\;\mathrm{mL}$), find the final molarities $[\ce{Na^+}]$, $[\ce{SO4^{2-}}]$, and $[\ce{Cl^-}]$.`,
          stepsNote: String.raw`Remember each formula unit of $\ce{Na2SO4}$ releases **two** $\ce{Na^+}$ ions!`,
          solutionTex: String.raw`Total millimoles ($\mathrm{mmol} = M \cdot V_{\mathrm{mL}}$):
$$n_{\ce{SO4^{2-}}} = (0.400)(25.0) = 10.0\;\mathrm{mmol}, \qquad n_{\ce{Cl^-}} = (0.200)(75.0) = 15.0\;\mathrm{mmol},$$
$$n_{\ce{Na^+}} = 2(10.0) + 1(15.0) = 35.0\;\mathrm{mmol}.$$
Dividing by $V_{\text{tot}} = 100.0\;\mathrm{mL}$ gives $[\ce{Na^+}] = 0.350\;\mathrm{M}$, $[\ce{SO4^{2-}}] = 0.100\;\mathrm{M}$, and $[\ce{Cl^-}] = 0.150\;\mathrm{M}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-2-1',
          number: '4.2',
          title: 'Preparing Standard Acid by Volumetric Dilution',
          difficulty: 'Foundational',
          promptTex: String.raw`What volume of $12.1\;\mathrm{M}$ stock \ce{HCl} is needed to prepare $500.0\;\mathrm{mL}$ of $0.250\;\mathrm{M}\;\ce{HCl(aq)}$?`,
          hintTex: String.raw`Solve $V_1 = \dfrac{M_2 V_2}{M_1}$.`,
          solutionTex: String.raw`$$V_1 = \dfrac{(0.250\;\mathrm{M})(500.0\;\mathrm{mL})}{12.1\;\mathrm{M}} = 10.3\;\mathrm{mL}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Molarity & Dilution Law',
          formulaTex: String.raw`M = \dfrac{n_{\text{solute}}}{V_{\text{sol}}},\qquad M_1 V_1 = M_2 V_2`,
          conditionNote: 'Valid for all non-reacting dilutions.',
        },
      ],
      commonMistakes: [
        'Setting V2 equal to the volume of WATER ADDED rather than the FINAL TOTAL solution volume.',
        'Neglecting stoichiometric ion multiplicity (such as 2 Na+ per Na2SO4) when computing ion concentrations.',
      ],
    },
    {
      id: 'chem-4-3',
      chapterNumber: 4,
      sectionCode: '4.3',
      title: 'Limiting Reactants, Theoretical/Percent Yield, and Simultaneous Reactions',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-4-2'],
      learningObjectives: [
        String.raw`Identify the **limiting reactant** rigorously by comparing maximum possible reaction extents $\xi_i = \dfrac{n_{i,0}}{\nu_i}$.`,
        String.raw`Compute theoretical yield, excess remaining reactant mass, and percent yield $= \dfrac{m_{\text{actual}}}{m_{\text{theoretical}}} \times 100\%$.`,
        String.raw`Evaluate overall multi-step yields and solve $2\times 2$ mixture composition problems via linear equations.`,
      ],
      overviewTex: String.raw`Industrial and laboratory syntheses rarely mix reactants in exact stoichiometric ratios. The reactant depleted first (**the limiting reactant**) caps the reaction extent $\xi_{\max}$ and determines theoretical yield, while side reactions, incomplete equilibrium conversion, and purification losses reduce actual recovered mass to a measurable **percent yield**.`,
      lectureBlocks: [
        {
          id: 'chem-4-3-limiting',
          heading: '1. Systematic Limiting Reactant Identification & Multi-Step Yields',
          bodyTex: String.raw`Given initial reactant moles $n_{1,0}, n_{2,0}, \dots$ with coefficients $\nu_1, \nu_2, \dots$:
\begin{equation}
\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{\nu_i}\right), \qquad n_{\text{prod, theo}} = \nu_{\text{prod}}\,\xi_{\max}, \qquad \%\,\text{Yield} = \dfrac{\text{actual yield}}{\text{theoretical yield}} \times 100\%.
\end{equation}
Across $k$ consecutive synthesis steps with individual yields $Y_1, Y_2, \dots, Y_k$, overall yield compounds multiplicatively:
\begin{equation}
Y_{\text{overall}} = \prod_{j=1}^k Y_j.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-4-3-1',
          number: 'Example 4.3.1',
          title: 'Thermite Limiting Reactant, Excess Remaining & Percent Yield',
          promptTex: String.raw`In the thermite reaction $\ce{Fe2O3(s) + 2 Al(s) -> 2 Fe(l) + Al2O3(s)}$, $120.0\;\mathrm{g}$ of \ce{Fe2O3} ($159.69\;\mathrm{g\cdot mol^{-1}}$) reacts with $50.0\;\mathrm{g}$ of \ce{Al} ($26.98\;\mathrm{g\cdot mol^{-1}}$). Calculate (a) the limiting reactant, (b) theoretical mass of \ce{Fe} ($55.85\;\mathrm{g\cdot mol^{-1}}$), (c) grams of excess reactant left over, and (d) percent yield if $74.2\;\mathrm{g}$ of iron is recovered.`,
          stepsNote: String.raw`Divide each reactant's moles by its balanced coefficient ($1$ vs. $2$).`,
          solutionTex: String.raw`Initial reactant extents:
$$\xi_{\ce{Fe2O3}} = \dfrac{120.0}{159.69 \times 1} = 0.7515\;\mathrm{mol}, \qquad \xi_{\ce{Al}} = \dfrac{50.0}{26.98 \times 2} = 0.9266\;\mathrm{mol}.$$
Since $\xi_{\ce{Fe2O3}} < \xi_{\ce{Al}}$, (a) **\ce{Fe2O3} is limiting** ($\xi_{\max} = 0.7515\;\mathrm{mol}$).
(b) Theoretical \ce{Fe} yield: $m_{\ce{Fe}} = 2(0.7515)(55.85) = 83.94\;\mathrm{g}$.
(c) \ce{Al} consumed $= 2(0.7515)(26.98) = 40.55\;\mathrm{g} \implies \text{excess }\ce{Al} = 50.0 - 40.55 = 9.45\;\mathrm{g}$.
(d) $\%\,\text{Yield} = \dfrac{74.2}{83.94} \times 100\% = 88.4\%$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-4-3-1',
          number: '4.3',
          title: 'Two-Step Synthesis Overall Yield',
          difficulty: 'Foundational',
          promptTex: String.raw`A pharmaceutical route transforms starting material $A \to B \to C$ ($1:1:1$ molar stoichiometry) with Step 1 yield $82\%$ and Step 2 yield $75\%$. If $1.00\;\mathrm{mol}$ of $A$ starts the sequence, how many moles of $C$ are isolated?`,
          hintTex: String.raw`Multiply the two fractional yields.`,
          solutionTex: String.raw`$$n_C = (1.00)(0.82)(0.75) = 0.615\;\mathrm{mol}\quad (61.5\%\text{ overall yield}).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Maximum Reaction Extent',
          formulaTex: String.raw`\xi_{\max} = \min_i \left(\dfrac{n_{i,0}}{\nu_i}\right)`,
          conditionNote: 'Automatically handles any number of reactants and coefficients.',
        },
        {
          name: 'Percent Yield',
          formulaTex: String.raw`\%\,\text{Yield} = \dfrac{\text{Actual Yield}}{\text{Theoretical Yield}} \times 100\%`,
          conditionNote: 'Can evaluate on either mass or molar basis.',
        },
      ],
      commonMistakes: [
        'Assuming whichever reactant has the smaller mass in grams (or smaller raw moles) is limiting without dividing by the stoichiometric coefficient ν_i!',
      ],
    },
  ],
};

export default chapter;
