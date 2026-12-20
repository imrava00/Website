import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 3,
  title: 'Chemical Compounds',
  subtitle:
    'Molecular vs. ionic formulas, structural motifs and isomers, the mole within compounds, mass percent composition, empirical and molecular formulas, combustion analysis, oxidation states, and systematic inorganic and organic nomenclature.',
  sections: [
    {
      id: 'chem-3-1',
      chapterNumber: 3,
      sectionCode: '3.1',
      title: 'Types of Chemical Compounds and Their Formulas',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-2-5', 'chem-2-6', 'chem-2-7'],
      learningObjectives: [
        String.raw`Contrast discrete covalent **molecules** (true molecular formulas) against extended 3D **ionic crystal lattices** (empirical formula units).`,
        String.raw`Interpret **empirical**, **molecular**, **structural**, **condensed structural**, and **skeletal line-angle** chemical formulas accurately.`,
        String.raw`Recognize **constitutional isomers** and basic organic functional groups ($-\ce{OH}$, $-\ce{COOH}$, $-\ce{NH2}$) from structural formulas.`,
      ],
      overviewTex: String.raw`Chemical formulas encode elemental composition and stoichiometric connectivity. Discrete molecular compounds such as hydrogen peroxide ($\ce{H2O2}$) or benzene ($\ce{C6H6}$) form electrically neutral, bounded molecules described by exact **molecular formulas**, whereas extended ionic solids like sodium chloride ($\ce{NaCl}$) or calcium phosphate ($\ce{Ca3(PO4)2}$) pack into continuous three-dimensional electrostatic lattices represented by lowest-integer **formula units**.`,
      lectureBlocks: [
        {
          id: 'chem-3-1-molecular-ionic',
          heading: '1. Molecular Compounds, Ionic Lattices, and Formula Hierarchy',
          bodyTex: String.raw`Depending on bonding character, chemical substances fall into two primary structural categories:
\begin{itemize}
\item **Molecular (covalent) compounds:** Usually formed from nonmetals sharing electron pairs into discrete molecules of fixed atom count. Because molecules exist as distinct units, $\ce{C2H4}$ (ethene) and $\ce{C4H8}$ (butene) are wholly different substances despite sharing the same simplest ratio $\ce{CH2}$.
\item **Ionic compounds:** Usually formed between metals (cations, $+q$) and nonmetals or polyatomic groups (anions, $-q$) arranged in infinite alternating crystal arrays. No isolated "molecule" exists; the formula unit simply records the smallest whole-number ratio preserving bulk **electroneutrality**:
\begin{equation}
\sum_k \nu_k\,z_k = 0 \qquad (\nu_{\text{cat}} z_+ + \nu_{\text{an}} z_- = 0).
\end{equation}
\end{itemize}

Three progressive levels of chemical formula carry increasing structural information:
$$\begin{array}{llll}
\textbf{Formula Level} & \textbf{Acetic Acid} & \textbf{Hydrogen Peroxide} & \textbf{Information Retained} \\
\hline
\text{Empirical} & \ce{CH2O} & \ce{HO} & \text{Lowest integer atom ratio only} \\
\text{Molecular} & \ce{C2H4O2} & \ce{H2O2} & \text{Exact atom counts per molecule} \\
\text{Condensed Structural} & \ce{CH3COOH} & \ce{HOOH} & \text{Atom connectivity and functional groups}
\end{array}$$`,
        },
        {
          id: 'chem-3-1-organic-isomers',
          heading: '2. Constitutional Isomers, Skeletal Formulas, and Hydrates',
          bodyTex: String.raw`Two molecular formulas are **constitutional isomers** when they contain the exact same numbers of each atom (identical molecular formula) yet differ in covalent atom-to-atom connectivity. For example, $\ce{C2H6O}$ represents both liquid **ethanol** ($\ce{CH3CH2OH}$, boiling point $78.4^\circ\mathrm{C}$) and gaseous **dimethyl ether** ($\ce{CH3OCH3}$, boiling point $-24.0^\circ\mathrm{C}$).

In **skeletal (line-angle) formulas**, carbon chains appear as zig-zag vertices and endpoints where each carbon automatically carries enough implicit hydrogens to satisfy four bonds ($v_{\ce{C}} = 4$), while heteroatoms ($\ce{O}, \ce{N}, \ce{S}, \ce{Cl}$) and their attached hydrogens are written explicitly. Many crystalline ionic solids also trap stoichiometric water molecules inside the crystal lattice as **hydrates**, denoted with a raised dot such as $\ce{CuSO4\cdot 5H2O}$ or $\ce{KAl(SO4)2\cdot 12H2O}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-1-1',
          number: 'Example 3.1.1',
          title: 'Subscript Accounting in Complex Salts, Hydrates, and Empirical Reductions',
          promptTex: String.raw`(a) Count the total number of each element and total atoms in one formula unit of potassium alum, $\ce{KAl(SO4)2\cdot 12H2O}$, and ammonium iron(II) sulfate hexahydrate, $\ce{(NH4)2Fe(SO4)2\cdot 6H2O}$. (b) Write the empirical formula corresponding to the molecular formulas $\ce{C6H12O6}$ (glucose), $\ce{P4O10}$, and $\ce{C8H10N4O2}$ (caffeine).`,
          stepsNote: String.raw`Multiply any outer parenthetical subscript across every enclosed atom, and multiply any hydrate coefficient across both $\ce{H2}$ and $\ce{O}$.`,
          solutionTex: String.raw`\textbf{Step 1: Atom inventory in hydrate formula units.}
For $\ce{KAl(SO4)2\cdot 12H2O}$:
$$N_{\ce{K}} = 1, \quad N_{\ce{Al}} = 1, \quad N_{\ce{S}} = 2, \quad N_{\ce{O}} = 2(4) + 12(1) = 20, \quad N_{\ce{H}} = 12(2) = 24.$$
Total atoms per formula unit $= 1 + 1 + 2 + 20 + 24 = 48$.

For $\ce{(NH4)2Fe(SO4)2\cdot 6H2O}$:
$$N_{\ce{N}} = 2, \quad N_{\ce{H}} = 2(4) + 6(2) = 20, \quad N_{\ce{Fe}} = 1, \quad N_{\ce{S}} = 2, \quad N_{\ce{O}} = 2(4) + 6(1) = 14.$$
Total atoms per formula unit $= 2 + 20 + 1 + 2 + 14 = 39$.

\textbf{Step 2: Divide molecular subscripts by their greatest common divisor ($\gcd$).}
\begin{itemize}
\item $\ce{C6H12O6}$ ($\gcd = 6$) $\implies$ **$\ce{CH2O}$**.
\item $\ce{P4O10}$ ($\gcd = 2$) $\implies$ **$\ce{P2O5}$**.
\item $\ce{C8H10N4O2}$ ($\gcd = 2$) $\implies$ **$\ce{C4H5N2O}$**.
\end{itemize}`,
        },
        {
          id: 'chem-ex-3-1-2',
          number: 'Example 3.1.2',
          title: 'Translating Condensed Formulas, Skeletal Structures, and Isomers',
          promptTex: String.raw`Classify the following pairs as identical molecules, constitutional isomers, or unrelated compounds, and state the molecular and empirical formulas of each:
(a) $\ce{CH3CH2COOH}$ (propanoic acid) vs. $\ce{CH3COOCH3}$ (methyl acetate);
(b) $\ce{CH3CH2CH2OH}$ vs. $\ce{HOCH2CH2CH3}$;
(c) $\ce{CH3CH(CH3)CH2CH3}$ vs. $\ce{CH3(CH2)3CH3}$.`,
          stepsNote: String.raw`Count total $\ce{C}$, $\ce{H}$, and $\ce{O}$ atoms first, then compare longest chain branching or functional group connectivity.`,
          solutionTex: String.raw`\textbf{Step 1: Pair (a).}
$\ce{CH3CH2COOH}$ has formula $\ce{C3H6O2}$ (carboxylic acid group $-\ce{COOH}$). $\ce{CH3COOCH3}$ also has formula $\ce{C3H6O2}$ (ester group $-\ce{COO}-$). Because their molecular formulas match ($\ce{C3H6O2}$, empirical $\ce{C3H6O2}$) while their bond connectivities differ, they are **constitutional isomers**.

\textbf{Step 2: Pair (b).}
Reading $\ce{CH3CH2CH2OH}$ left-to-right and $\ce{HOCH2CH2CH3}$ right-to-left gives the exact same unbranched $3$-carbon alcohol ($1$-propanol, $\ce{C3H8O}$, empirical $\ce{C3H8O}$). They are **identical molecules** drawn in opposite orientations.

\textbf{Step 3: Pair (c).}
$\ce{CH3CH(CH3)CH2CH3}$ is a branched $5$-carbon alkane ($2$-methylbutane, $\ce{C5H12}$), whereas $\ce{CH3(CH2)3CH3}$ is a straight $5$-carbon alkane (pentane, $\ce{C5H12}$). Same molecular formula ($\ce{C5H12}$, empirical $\ce{C5H12}$), different carbon skeletons: **constitutional isomers**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-1-1',
          number: '3.1',
          title: 'Parenthetical and Hydrate Atom Counting',
          difficulty: 'Foundational',
          promptTex: String.raw`Determine the exact number of atoms of each element in one formula unit of $\ce{Ca3(PO4)2}$ and one formula unit of $\ce{Na2B4O7\cdot 10H2O}$ (borax).`,
          hintTex: String.raw`Distribute subscript $2$ across $\ce{PO4}$ and coefficient $10$ across $\ce{H2O}$.`,
          solutionTex: String.raw`For $\ce{Ca3(PO4)2}$: $3\;\ce{Ca}$, $2\;\ce{P}$, and $2(4) = 8\;\ce{O}$ ($13$ atoms total).
For $\ce{Na2B4O7\cdot 10H2O}$: $2\;\ce{Na}$, $4\;\ce{B}$, $7 + 10(1) = 17\;\ce{O}$, and $10(2) = 20\;\ce{H}$ ($43$ atoms total).`,
        },
        {
          id: 'chem-pp-3-1-2',
          number: '3.2',
          title: 'Molecular vs. Empirical Formula Identification',
          difficulty: 'Foundational',
          promptTex: String.raw`Identify whether each formula can represent a stable ionic formula unit or a molecular/empirical pair: (a) $\ce{N2O4}$, (b) $\ce{Mg3N2}$, (c) $\ce{C6H6}$, and (d) $\ce{BaO2}$. Give the empirical formula for each.`,
          hintTex: String.raw`Note the polyatomic peroxide ion $\ce{O2^{2-}}$ in barium peroxide ($\ce{Ba^{2+}}$ + $\ce{O2^{2-}}$).`,
          solutionTex: String.raw`(a) $\ce{N2O4}$ is molecular (empirical $\ce{NO2}$).
(b) $\ce{Mg3N2}$ is an ionic formula unit ($\ce{3 Mg^{2+}}$ and $\ce{2 N^{3-}}$, already empirical $\ce{Mg3N2}$).
(c) $\ce{C6H6}$ is molecular (empirical $\ce{CH}$).
(d) $\ce{BaO2}$ is ionic containing discrete peroxide ions $\ce{O2^{2-}}$ paired with $\ce{Ba^{2+}}$ (its formula unit cannot be reduced to $\ce{BaO}$ without destroying the $\ce{O-O}$ bond identity, though the elemental empirical ratio is $\ce{BaO2}$ anyway).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Bulk Electroneutrality Condition',
          formulaTex: String.raw`\sum_k \nu_k\,z_k = 0 \qquad (\nu_+ z_+ + \nu_- z_- = 0)`,
          conditionNote: String.raw`Fixes lowest-integer subscripts of every neutral ionic formula unit.`,
        },
      ],
      commonMistakes: [
        String.raw`Reducing polyatomic ionic formulas improperly (for example, simplifying sodium peroxide $\ce{Na2O2}$ to $\ce{NaO}$ or mercury(I) chloride $\ce{Hg2Cl2}$ to $\ce{HgCl}$, which erases the covalent $\ce{O2^{2-}}$ or $\ce{Hg2^{2+}}$ dimer ion).`,
        String.raw`Forgetting to distribute outer subscripts over every atom inside parentheses or failing to count oxygen atoms inside hydrate water ($\cdot x\ce{H2O}$).`,
      ],
    },
    {
      id: 'chem-3-2',
      chapterNumber: 3,
      sectionCode: '3.2',
      title: 'The Mole Concept and Chemical Compounds',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-2-7', 'chem-3-1'],
      learningObjectives: [
        String.raw`Calculate **molecular mass** (discrete covalent molecules) and **formula mass** (ionic lattices) in $\mathrm{u}$ and **molar mass** $M$ in $\mathrm{g\cdot mol^{-1}}$.`,
        String.raw`Convert seamlessly among compound mass ($m$), compound moles ($n$), number of formula units ($N$), and moles or counts of constituent atoms and ions.`,
        String.raw`Compute the mass of a single molecule or formula unit using $m_1 = \dfrac{M}{N_A}$.`,
      ],
      overviewTex: String.raw`Just as one mole of any element contains $N_A = 6.02214076 \times 10^{23}$ atoms, one mole of a chemical compound contains $N_A$ **molecules** (for molecular species) or $N_A$ **formula units** (for ionic solids). Summing constituent atomic masses according to formula subscripts gives the compound's molar mass $M$, linking laboratory gram weights directly to internal atom and ion populations.`,
      lectureBlocks: [
        {
          id: 'chem-3-2-molar-mass',
          heading: '1. Formula Mass, Molecular Mass, and Molar Mass',
          bodyTex: String.raw`For any compound $\ce{A_x B_y C_z}$, the **formula mass** (or **molecular mass** when discrete molecules exist) equals the weighted sum of constituent atomic masses in $\mathrm{u}$, which numerically equals the **molar mass** $M$ in $\mathrm{g\cdot mol^{-1}}$:
\begin{equation}
M(\ce{A_x B_y C_z}) = x M_A + y M_B + z M_C.
\end{equation}
For hydrated salts $\ce{Salt\cdot k H2O}$, the water mass $k\,M(\ce{H2O}) = k(18.015\;\mathrm{g\cdot mol^{-1}})$ *must* be added into the formula molar mass.`,
        },
        {
          id: 'chem-3-2-internal-stoich',
          heading: '2. Internal Stoichiometry: From Compound Moles to Atom & Ion Moles',
          bodyTex: String.raw`A chemical formula acts as an exact internal mole-conversion factor: $1\;\mathrm{mol}$ of $\ce{A_x B_y C_z}$ contains $x\;\mathrm{mol}$ of $A$, $y\;\mathrm{mol}$ of $B$, and $z\;\mathrm{mol}$ of $C$. Specifically, converting a sample mass $m$ into constituent entity counts follows the chain:
\begin{equation}
n_{\text{compound}} = \dfrac{m}{M}, \qquad n_E = \nu_E\,n_{\text{compound}}, \qquad N_E = \nu_E\,n_{\text{compound}}\,N_A.
\end{equation}
For ionic compounds such as $\ce{(NH4)3PO4}$, dissolving or counting lattice ions yields $3\;\mathrm{mol}\;\ce{NH4^+}$ and $1\;\mathrm{mol}\;\ce{PO4^{3-}}$ ($4\;\mathrm{mol}$ of ions total) per mole of formula units, whereas the total atom count is $3(1+4) + 1 + 4 = 20\;\mathrm{mol}$ of atoms.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-2-1',
          number: 'Example 3.2.1',
          title: 'Counting Ions and Oxygen Atoms in Aluminum Sulfate',
          promptTex: String.raw`An analytical sample contains $0.250\;\mathrm{mol}$ of anhydrous aluminum sulfate, $\ce{Al2(SO4)3}$ ($M_{\ce{Al}} = 26.982$, $M_{\ce{S}} = 32.06$, $M_{\ce{O}} = 15.999\;\mathrm{g\cdot mol^{-1}}$). Calculate (a) the sample mass in grams, (b) total moles of ions present, and (c) the number of oxygen atoms.`,
          stepsNote: String.raw`Count $2\;\ce{Al^{3+}} + 3\;\ce{SO4^{2-}} = 5$ ions and $3 \times 4 = 12$ oxygen atoms per formula unit.`,
          solutionTex: String.raw`\textbf{Step 1: Molar mass and sample mass.}
$$M(\ce{Al2(SO4)3}) = 2(26.982) + 3(32.06) + 12(15.999) = 342.13\;\mathrm{g\cdot mol^{-1}},$$
$$m = (0.250\;\mathrm{mol})(342.13\;\mathrm{g\cdot mol^{-1}}) = 85.5\;\mathrm{g}.$$

\textbf{Step 2: Total moles of ions.}
Each formula unit releases $2\;\ce{Al^{3+}}$ and $3\;\ce{SO4^{2-}}$ ions ($5$ ions total):
$$n_{\text{ions}} = 5(0.250\;\mathrm{mol}) = 1.25\;\mathrm{mol\;\text{ions}}.$$

\textbf{Step 3: Number of oxygen atoms.}
$$n_{\ce{O}} = 12(0.250\;\mathrm{mol}) = 3.00\;\mathrm{mol}\;\ce{O},$$
$$N_{\ce{O}} = (3.00\;\mathrm{mol})(6.02214 \times 10^{23}\;\mathrm{mol^{-1}}) = 1.81 \times 10^{24}\;\text{O atoms}.$$`,
        },
        {
          id: 'chem-ex-3-2-2',
          number: 'Example 3.2.2',
          title: 'Molecular Mass, Nitrogen Atom Count, and Single-Molecule Mass of Caffeine',
          promptTex: String.raw`One cup of brewed espresso contains $125\;\mathrm{mg}$ of caffeine, $\ce{C8H10N4O2}$ ($M_{\ce{C}} = 12.011$, $M_{\ce{H}} = 1.008$, $M_{\ce{N}} = 14.007$, $M_{\ce{O}} = 15.999\;\mathrm{g\cdot mol^{-1}}$). Compute (a) the molar mass of caffeine, (b) the number of caffeine molecules and nitrogen atoms ingested, and (c) the mass in grams of a single caffeine molecule.`,
          stepsNote: String.raw`Convert $125\;\mathrm{mg} = 0.125\;\mathrm{g}$ before dividing by $M$.`,
          solutionTex: String.raw`\textbf{Step 1: Molar mass of $\ce{C8H10N4O2}$.}
$$M = 8(12.011) + 10(1.008) + 4(14.007) + 2(15.999) = 194.19\;\mathrm{g\cdot mol^{-1}}.$$

\textbf{Step 2: Molecules and nitrogen atoms.}
$$n_{\text{caffeine}} = \dfrac{0.125\;\mathrm{g}}{194.194\;\mathrm{g\cdot mol^{-1}}} = 6.437 \times 10^{-4}\;\mathrm{mol},$$
$$N_{\text{molecules}} = (6.437 \times 10^{-4})(6.02214 \times 10^{23}) = 3.88 \times 10^{20}\;\text{molecules},$$
$$N_{\ce{N}} = 4 \times (3.876 \times 10^{20}) = 1.55 \times 10^{21}\;\text{N atoms}.$$

\textbf{Step 3: Mass of one caffeine molecule.}
$$m_1 = \dfrac{194.194\;\mathrm{g\cdot mol^{-1}}}{6.02214 \times 10^{23}\;\mathrm{mol^{-1}}} = 3.225 \times 10^{-22}\;\mathrm{g}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-2-1',
          number: '3.3',
          title: 'Fluorine Mass Inside Freon-12 Gas',
          difficulty: 'Foundational',
          promptTex: String.raw`How many grams of fluorine are contained in $45.0\;\mathrm{g}$ of dichlorodifluoromethane, $\ce{CCl2F2}$ ($M = 120.91\;\mathrm{g\cdot mol^{-1}}$, $M_{\ce{F}} = 18.998\;\mathrm{g\cdot mol^{-1}}$)?`,
          hintTex: String.raw`Use $n_{\ce{F}} = 2\,n_{\ce{CCl2F2}}$.`,
          solutionTex: String.raw`$$n_{\ce{CCl2F2}} = \dfrac{45.0}{120.91} = 0.3722\;\mathrm{mol} \implies m_{\ce{F}} = 2(0.3722)(18.998) = 14.1\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-pp-3-2-2',
          number: '3.4',
          title: 'Ionic vs. Atomic Population in Ammonium Phosphate',
          difficulty: 'Standard',
          promptTex: String.raw`A sample of ammonium phosphate, $\ce{(NH4)3PO4}$ ($M = 149.09\;\mathrm{g\cdot mol^{-1}}$), has mass $15.0\;\mathrm{g}$. Compute (a) the total number of discrete ions ($\ce{NH4^+}$ plus $\ce{PO4^{3-}}$) and (b) the total number of hydrogen atoms present.`,
          hintTex: String.raw`Each formula unit holds $3 + 1 = 4$ ions and $3 \times 4 = 12$ hydrogen atoms.`,
          solutionTex: String.raw`$$n = \dfrac{15.0\;\mathrm{g}}{149.09\;\mathrm{g\cdot mol^{-1}}} = 0.1006\;\mathrm{mol}.$$
(a) $N_{\text{ions}} = 4(0.1006)(6.02214 \times 10^{23}) = 2.42 \times 10^{23}\;\text{ions}$.
(b) $N_{\ce{H}} = 12(0.1006)(6.02214 \times 10^{23}) = 7.27 \times 10^{23}\;\text{H atoms}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Molar Formula Mass',
          formulaTex: String.raw`M(\ce{A_x B_y C_z}) = x M_A + y M_B + z M_C`,
          conditionNote: String.raw`Numerically identical to formula mass (ionic) or molecular mass (covalent) in $\mathrm{u}$.`,
        },
        {
          name: 'Internal Mole & Entity Conversion',
          formulaTex: String.raw`n_E = \nu_E\,\dfrac{m}{M}, \qquad N_E = \nu_E\,\dfrac{m}{M}\,N_A`,
          conditionNote: String.raw`$\nu_E$ is the total stoichiometric subscript count of atom or ion $E$ per formula unit.`,
        },
      ],
      commonMistakes: [
        String.raw`Omitting hydration water mass ($k \times 18.015\;\mathrm{g\cdot mol^{-1}}$) when weighing out hydrated laboratory salts such as $\ce{CuSO4\cdot 5H2O}$.`,
        String.raw`Confusing the number of discrete polyatomic ions ($4$ ions in $\ce{(NH4)3PO4}$) with the total number of individual atoms ($20$ atoms).`,
      ],
    },
    {
      id: 'chem-3-3',
      chapterNumber: 3,
      sectionCode: '3.3',
      title: 'Composition of Chemical Compounds',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-2'],
      learningObjectives: [
        String.raw`Calculate elemental **mass percent composition** directly from any chemical formula and use gravimetric factors to convert between compound mass and element mass.`,
        String.raw`Convert experimental mass-percent composition data into the simplest whole-number **empirical formula**.`,
        String.raw`Determine the true **molecular formula** by pairing an empirical formula with an independently measured molar mass.`,
      ],
      overviewTex: String.raw`Because every pure compound obeys Proust's Law of Constant Composition, its formula uniquely determines the exact **mass percentage** of each constituent element. Conversely, inverting laboratory mass-percent data through molar masses converts weight proportions into molar atom ratios, revealing the **empirical formula**, which scales up to the **molecular formula** once molecular molar mass is known.`,
      lectureBlocks: [
        {
          id: 'chem-3-3-mass-percent',
          heading: '1. Elemental Mass Percent and Gravimetric Mass Factors',
          bodyTex: String.raw`For one mole of compound $\ce{A_x B_y \cdots}$ with molar mass $M_{\text{compound}}$, the **mass percent** of element $E$ appearing $\nu_E$ times per formula unit is:
\begin{equation}
\%_m(E) = \dfrac{\nu_E M_E}{M_{\text{compound}}} \times 100\%, \qquad \sum_E \%_m(E) = 100\%.
\end{equation}
The dimensionless ratio $w_E = \dfrac{\nu_E M_E}{M_{\text{compound}}}$ serves directly as a **gravimetric conversion factor**: any compound mass $m_{\text{compound}}$ contains $m_E = w_E\,m_{\text{compound}}$, and conversely supplying a target mass $m_E$ of element $E$ requires $m_{\text{compound}} = \dfrac{m_E}{w_E}$.`,
        },
        {
          id: 'chem-3-3-emp-mol',
          heading: '2. Inverting Mass Percentages to Empirical and Molecular Formulas',
          bodyTex: String.raw`To reconstruct a chemical formula from mass-percent composition:
\begin{enumerate}
\item Choose an exact **$100.00\;\mathrm{g}$ sample basis**, turning each mass percentage directly into grams $m_E$.
\item Divide each elemental mass by its atomic molar mass: $n_E = \dfrac{m_E}{M_E}$.
\item Divide all $n_E$ values by the smallest molar value $n_{\min}$ to form preliminary ratios $r_E = \dfrac{n_E}{n_{\min}}$.
\item If any $r_E$ is non-integer (e.g., $\dots.50 \to \times 2$; $\dots.33$ or $\dots.67 \to \times 3$; $\dots.25$ or $\dots.75 \to \times 4$; $\dots.20, .40, .60, .80 \to \times 5$), multiply *all* preliminary ratios by that smallest integer $k$ to obtain the **empirical formula**.
\end{enumerate}
Finally, dividing the experimentally measured molar mass $M_{\text{mol}}$ (from mass spectrometry or gas density) by the empirical formula mass $M_{\text{emp}}$ yields the exact integer multiplier $n$:
\begin{equation}
n = \dfrac{M_{\text{mol}}}{M_{\text{emp}}} \in \mathbb{Z}^+, \qquad \text{Molecular Formula} = (\text{Empirical Formula})_n.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-3-1',
          number: 'Example 3.3.1',
          title: 'Mass Percent Composition and Gravimetric Supply of Potassium Dichromate',
          promptTex: String.raw`(a) Compute the mass percent composition of potassium dichromate, $\ce{K2Cr2O7}$ ($M_{\ce{K}} = 39.098$, $M_{\ce{Cr}} = 51.996$, $M_{\ce{O}} = 15.999\;\mathrm{g\cdot mol^{-1}}$). (b) What mass of pure $\ce{K2Cr2O7}$ must be weighed out to supply $10.00\;\mathrm{g}$ of chromium?`,
          stepsNote: String.raw`Sum elemental contributions to $M_{\text{compound}}$, confirm percentages total $100.00\%$, then invert $w_{\ce{Cr}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Molar mass and mass percentages.}
$$M(\ce{K2Cr2O7}) = 2(39.098) + 2(51.996) + 7(15.999) = 78.196 + 103.992 + 111.993 = 294.181\;\mathrm{g\cdot mol^{-1}}.$$
$$\%_m(\ce{K}) = \dfrac{78.196}{294.181} \times 100\% = 26.58\%,$$
$$\%_m(\ce{Cr}) = \dfrac{103.992}{294.181} \times 100\% = 35.35\%,$$
$$\%_m(\ce{O}) = \dfrac{111.993}{294.181} \times 100\% = 38.07\%.$$
Check sum: $26.58\% + 35.35\% + 38.07\% = 100.00\%$.

\textbf{Step 2: Mass of $\ce{K2Cr2O7}$ containing $10.00\;\mathrm{g}\;\ce{Cr}$.}
$$m_{\ce{K2Cr2O7}} = \dfrac{10.00\;\mathrm{g}\;\ce{Cr}}{0.35350} = 28.29\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-ex-3-3-2',
          number: 'Example 3.3.2',
          title: 'Empirical and Molecular Formula of Adipic Acid (Nylon Precursor)',
          promptTex: String.raw`Adipic acid, a key industrial monomer for nylon-$6,6$, analyzes as $49.31\%\;\ce{C}$, $6.90\%\;\ce{H}$, and $43.79\%\;\ce{O}$ by mass, with a molecular molar mass of $146.14\;\mathrm{g\cdot mol^{-1}}$. Determine both its empirical formula and molecular formula.`,
          stepsNote: String.raw`Take $100.00\;\mathrm{g}$, divide by $n_{\min}$, and recognize the $.50$ decimal ratio requiring multiplication by $2$.`,
          solutionTex: String.raw`\textbf{Step 1: Moles in $100.00\;\mathrm{g}$ sample.}
$$n_{\ce{C}} = \dfrac{49.31\;\mathrm{g}}{12.011\;\mathrm{g\cdot mol^{-1}}} = 4.105\;\mathrm{mol},$$
$$n_{\ce{H}} = \dfrac{6.90\;\mathrm{g}}{1.008\;\mathrm{g\cdot mol^{-1}}} = 6.845\;\mathrm{mol},$$
$$n_{\ce{O}} = \dfrac{43.79\;\mathrm{g}}{15.999\;\mathrm{g\cdot mol^{-1}}} = 2.737\;\mathrm{mol}.$$

\textbf{Step 2: Normalize by $n_{\min} = 2.737\;\mathrm{mol}$ and clear halves.}
$$\ce{C}:\dfrac{4.105}{2.737} = 1.500, \qquad \ce{H}:\dfrac{6.845}{2.737} = 2.501, \qquad \ce{O}:\dfrac{2.737}{2.737} = 1.000.$$
Multiplying all ratios by $2$ yields the empirical formula **$\ce{C3H5O2}$**.

\textbf{Step 3: Scale to molecular formula.}
$$M_{\mathrm{emp}} = 3(12.011) + 5(1.008) + 2(15.999) = 73.071\;\mathrm{g\cdot mol^{-1}},$$
$$n = \dfrac{146.14}{73.071} = 2.000 \implies \text{Molecular formula: }\mathbf{\ce{C6H10O4}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-3-1',
          number: '3.5',
          title: 'Empirical Formula of Magnetite Iron Ore',
          difficulty: 'Foundational',
          promptTex: String.raw`A black magnetic iron oxide mineral contains $72.36\%\;\ce{Fe}$ and $27.64\%\;\ce{O}$ by mass ($M_{\ce{Fe}} = 55.845$, $M_{\ce{O}} = 15.999\;\mathrm{g\cdot mol^{-1}}$). Find its empirical formula.`,
          hintTex: String.raw`Watch for a $1 : 1.333$ ratio ($4/3$) requiring multiplication by $3$.`,
          solutionTex: String.raw`In $100.00\;\mathrm{g}$: $n_{\ce{Fe}} = \dfrac{72.36}{55.845} = 1.2957\;\mathrm{mol}$ and $n_{\ce{O}} = \dfrac{27.64}{15.999} = 1.7276\;\mathrm{mol}$.
Dividing by $1.2957$ gives $\ce{Fe} : \ce{O} = 1.000 : 1.333$. Multiplying by $3$ yields **$\ce{Fe3O4}$**.`,
        },
        {
          id: 'chem-pp-3-3-2',
          number: '3.6',
          title: 'Phosphate Rock Ore Mass Requirement',
          difficulty: 'Standard',
          promptTex: String.raw`Calculate the mass percent of phosphorus in pure calcium phosphate, $\ce{Ca3(PO4)2}$ ($M = 310.17\;\mathrm{g\cdot mol^{-1}}$, $M_{\ce{P}} = 30.974\;\mathrm{g\cdot mol^{-1}}$), and determine how many kilograms of $\ce{Ca3(PO4)2}$ are needed to supply $5.00\;\mathrm{kg}$ of elemental phosphorus.`,
          hintTex: String.raw`Remember there are $2$ phosphorus atoms per $\ce{Ca3(PO4)2}$ unit.`,
          solutionTex: String.raw`$$\%_m(\ce{P}) = \dfrac{2(30.974)}{310.174} \times 100\% = 19.97\%,$$
$$m_{\ce{Ca3(PO4)2}} = \dfrac{5.00\;\mathrm{kg}}{0.19972} = 25.0\;\mathrm{kg}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Mass Percent Composition',
          formulaTex: String.raw`\%_m(E) = \dfrac{\nu_E M_E}{M_{\text{compound}}} \times 100\%`,
          conditionNote: String.raw`Constant for any pure sample; all element mass percents sum to $100\%$.`,
        },
        {
          name: 'Empirical-to-Molecular Integer Scaling',
          formulaTex: String.raw`n = \dfrac{M_{\text{molecular}}}{M_{\text{empirical}}} \in \mathbb{Z}^+`,
          conditionNote: String.raw`Multiply every subscript in the empirical formula by $n$.`,
        },
      ],
      commonMistakes: [
        String.raw`Rounding intermediate mole ratios like $1.33$ or $1.50$ aggressively down or up to $1$ or $2$ instead of multiplying the entire ratio tuple by $3$ or $2$.`,
        String.raw`Dividing percentages directly by one another instead of dividing each mass percent by its element's molar mass first.`,
      ],
    },
    {
      id: 'chem-3-4',
      chapterNumber: 3,
      sectionCode: '3.4',
      title: 'Combustion Analysis, Hydrates, and Degree of Unsaturation',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-3'],
      learningObjectives: [
        String.raw`Convert $\ce{CO2}$ and $\ce{H2O}$ masses captured in a combustion train into carbon and hydrogen masses and determine sample oxygen **by difference**.`,
        String.raw`Combine combustion data with independent heteroatom assays (e.g., $\ce{N}$ via Kjeldahl/Dumas or halogens via $\ce{AgX}$) to solve quaternary $\ce{C_x H_y N_z O_w}$ formulas.`,
        String.raw`Determine hydration stoichiometry $x$ in $\ce{Salt\cdot x H2O}$ and verify molecular formula validity using the **Index of Hydrogen Deficiency ($\mathrm{IHD}$)**.`,
      ],
      overviewTex: String.raw`In classical and modern elemental analyzers, burning a weighed organic sample in pure flowing oxygen quantitatively converts all carbon into $\ce{CO2}$ and all hydrogen into $\ce{H2O}$, trapped separately by chemical absorbers. Pairing those carbon and hydrogen recoveries with sample mass difference for oxygen (and separate assays for nitrogen or sulfur) determines empirical formulas to high precision, while dehydration heating establishes water stoichiometry in crystalline hydrates.`,
      lectureBlocks: [
        {
          id: 'chem-3-4-combustion',
          heading: '1. Combustion-Train Conservation for Carbon, Hydrogen, and Oxygen',
          bodyTex: String.raw`When a sample containing $\ce{C, H, O}$ (and optionally heteroatoms $\ce{N, S, X}$) undergoes complete combustion in excess $\ce{O2}$:
\begin{equation}
n_{\ce{C}} = n_{\ce{CO2}} = \dfrac{m_{\ce{CO2}}}{44.010\;\mathrm{g\cdot mol^{-1}}}, \qquad n_{\ce{H}} = 2\,n_{\ce{H2O}} = \dfrac{2\,m_{\ce{H2O}}}{18.015\;\mathrm{g\cdot mol^{-1}}}.
\end{equation}
Notice two crucial details: (1) each mole of $\ce{H2O}$ contains **two** moles of $\ce{H}$ atoms, and (2) incoming combustion $\ce{O2}$ gas adds oxygen to both $\ce{CO2}$ and $\ce{H2O}$. Therefore, oxygen inside the original unknown sample *must always* be obtained **by mass difference** after summing $m_{\ce{C}} = 12.011\,n_{\ce{C}}$, $m_{\ce{H}} = 1.008\,n_{\ce{H}}$, and any separately assayed heteroatom mass $m_{\text{hetero}}$:
\begin{equation}
m_{\ce{O}} = m_{\text{sample}} - \left(m_{\ce{C}} + m_{\ce{H}} + m_{\text{hetero}}\right), \qquad n_{\ce{O}} = \dfrac{m_{\ce{O}}}{15.999\;\mathrm{g\cdot mol^{-1}}}.
\end{equation}`,
        },
        {
          id: 'chem-3-4-hydrate-ihd',
          heading: '2. Hydrate Gravimetry and the Index of Hydrogen Deficiency',
          bodyTex: String.raw`Heating a hydrated salt $\ce{Salt\cdot x H2O}$ until constant anhydrous mass isolates $m_{\ce{H2O}} = m_{\text{hydrate}} - m_{\text{anhydrous}}$, directly fixing the hydration number:
\begin{equation}
x = \dfrac{n_{\ce{H2O}}}{n_{\text{anhydrous salt}}} = \dfrac{m_{\ce{H2O}} / 18.015}{m_{\text{anhydrous}} / M_{\text{anhydrous}}}.
\end{equation}
For neutral covalent organic molecules $\ce{C_c H_h N_n O_o X_x}$ (where $\ce{X} = \ce{F, Cl, Br, I}$), a quick structural sanity check is the **Index of Hydrogen Deficiency ($\mathrm{IHD}$, or degrees of unsaturation)**, equal to the sum of rings plus $\pi$-bonds:
\begin{equation}
\mathrm{IHD} = c + 1 - \dfrac{h + x - n}{2} \in \mathbb{Z}_{\ge 0}.
\end{equation}
Any valid neutral closed-shell covalent formula yields a **non-negative integer** $\mathrm{IHD}$ (e.g., benzene $\ce{C6H6}$ has $\mathrm{IHD} = 4$: $1$ ring + $3$ double bonds).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-4-1',
          number: 'Example 3.4.1',
          title: 'Empirical and Molecular Formula of Ascorbic Acid via Combustion',
          promptTex: String.raw`Complete combustion of $0.5000\;\mathrm{g}$ of pure vitamin C (containing only $\ce{C, H, O}$) produces $0.7495\;\mathrm{g}$ of $\ce{CO2}$ and $0.2046\;\mathrm{g}$ of $\ce{H2O}$. Mass spectrometry gives molecular molar mass $176.1\;\mathrm{g\cdot mol^{-1}}$. Determine the empirical and molecular formulas and check the molecule's $\mathrm{IHD}$.`,
          stepsNote: String.raw`Recover $n_{\ce{C}}$ and $n_{\ce{H}}$ from products, find $m_{\ce{O}}$ by difference, then compute $\mathrm{IHD}$ on the final formula.`,
          solutionTex: String.raw`\textbf{Step 1: Carbon and hydrogen moles and masses.}
$$n_{\ce{C}} = \dfrac{0.7495}{44.010} = 0.01703\;\mathrm{mol} \implies m_{\ce{C}} = (0.01703)(12.011) = 0.2045\;\mathrm{g},$$
$$n_{\ce{H}} = 2\left(\dfrac{0.2046}{18.015}\right) = 0.02271\;\mathrm{mol} \implies m_{\ce{H}} = (0.02271)(1.008) = 0.02289\;\mathrm{g}.$$

\textbf{Step 2: Oxygen by mass difference.}
$$m_{\ce{O}} = 0.5000 - 0.2045 - 0.02289 = 0.2726\;\mathrm{g} \implies n_{\ce{O}} = \dfrac{0.2726}{15.999} = 0.01704\;\mathrm{mol}.$$

\textbf{Step 3: Empirical, molecular formulas, and $\mathrm{IHD}$.}
Dividing by $0.01703$ gives $\ce{C} : \ce{H} : \ce{O} = 1.000 : 1.334 : 1.001$. Multiplying by $3$ gives empirical formula **$\ce{C3H4O3}$** ($M_{\mathrm{emp}} = 88.06\;\mathrm{g\cdot mol^{-1}}$). Since $\dfrac{176.1}{88.06} = 2.000$, the molecular formula is **$\ce{C6H8O6}$**.
Check $\mathrm{IHD} = 6 + 1 - \dfrac{8}{2} = 3$ (matching vitamin C's $5$-membered lactone ring, one $\ce{C=O}$, and one $\ce{C=C}$ bond).`,
        },
        {
          id: 'chem-ex-3-4-2',
          number: 'Example 3.4.2',
          title: 'Quaternary CHNO Analysis of Acetaminophen Using Two Analytical Runs',
          promptTex: String.raw`Acetaminophen contains $\ce{C, H, N, O}$ and has $M = 151.17\;\mathrm{g\cdot mol^{-1}}$.
(a) Burning a $0.4000\;\mathrm{g}$ sample yields $0.9316\;\mathrm{g}\;\ce{CO2}$ and $0.2145\;\mathrm{g}\;\ce{H2O}$.
(b) A separate $0.3000\;\mathrm{g}$ sample undergoes Kjeldahl digestion, converting all nitrogen into $0.03380\;\mathrm{g}$ of $\ce{NH3}$ ($M = 17.031\;\mathrm{g\cdot mol^{-1}}$). Determine the molecular formula of acetaminophen.`,
          stepsNote: String.raw`Because Runs (a) and (b) use different sample masses ($0.4000\;\mathrm{g}$ vs. $0.3000\;\mathrm{g}$), convert all elements to **mass percents** first before combining.`,
          solutionTex: String.raw`\textbf{Step 1: Carbon and hydrogen mass percents from Run (a) ($0.4000\;\mathrm{g}$).}
$$n_{\ce{C}} = \dfrac{0.9316}{44.010} = 0.021168\;\mathrm{mol} \implies m_{\ce{C}} = 0.25425\;\mathrm{g} \implies \%_m(\ce{C}) = \dfrac{0.25425}{0.4000} \times 100\% = 63.56\%,$$
$$n_{\ce{H}} = 2\left(\dfrac{0.2145}{18.015}\right) = 0.023813\;\mathrm{mol} \implies m_{\ce{H}} = 0.02400\;\mathrm{g} \implies \%_m(\ce{H}) = \dfrac{0.02400}{0.4000} \times 100\% = 6.00\%.$$

\textbf{Step 2: Nitrogen mass percent from Run (b) ($0.3000\;\mathrm{g}$), then oxygen by difference.}
$$n_{\ce{N}} = \dfrac{0.03380}{17.031} = 0.0019846\;\mathrm{mol} \implies m_{\ce{N}} = (0.0019846)(14.007) = 0.02780\;\mathrm{g} \implies \%_m(\ce{N}) = \dfrac{0.02780}{0.3000} \times 100\% = 9.27\%.$$
$$\%_m(\ce{O}) = 100.00\% - (63.56\% + 6.00\% + 9.27\%) = 21.17\%.$$

\textbf{Step 3: Moles in $100.00\;\mathrm{g}$ and molecular formula.}
$$n_{\ce{C}} = \dfrac{63.56}{12.011} = 5.292, \quad n_{\ce{H}} = \dfrac{6.00}{1.008} = 5.952, \quad n_{\ce{N}} = \dfrac{9.27}{14.007} = 0.6618, \quad n_{\ce{O}} = \dfrac{21.17}{15.999} = 1.323.$$
Dividing by $0.6618$ yields $\ce{C} : \ce{H} : \ce{N} : \ce{O} = 8.00 : 8.99 : 1.00 : 2.00 \implies \mathbf{\ce{C8H9NO2}}$ ($M = 151.17\;\mathrm{g\cdot mol^{-1}}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-4-1',
          number: '3.7',
          title: 'Empirical Formula of Copper(II) Sulfate Hydrate',
          difficulty: 'Foundational',
          promptTex: String.raw`Heating $4.99\;\mathrm{g}$ of blue copper(II) sulfate hydrate, $\ce{CuSO4\cdot x H2O}$, drives off all hydration water to leave $3.19\;\mathrm{g}$ of white anhydrous $\ce{CuSO4}$ ($M = 159.61\;\mathrm{g\cdot mol^{-1}}$). Determine $x$.`,
          hintTex: String.raw`Compute $m_{\ce{H2O}} = 4.99 - 3.19$ and take the mole ratio $\dfrac{n_{\ce{H2O}}}{n_{\ce{CuSO4}}}$.`,
          solutionTex: String.raw`$$n_{\ce{CuSO4}} = \dfrac{3.19}{159.61} = 0.01999\;\mathrm{mol}, \qquad n_{\ce{H2O}} = \dfrac{4.99 - 3.19}{18.015} = 0.09992\;\mathrm{mol},$$
$$x = \dfrac{0.09992}{0.01999} = 5.00 \implies \ce{CuSO4\cdot 5H2O}.$$`,
        },
        {
          id: 'chem-pp-3-4-2',
          number: '3.8',
          title: 'Degree of Unsaturation Diagnostic for Candidate Formulas',
          difficulty: 'Standard',
          promptTex: String.raw`Compute the Index of Hydrogen Deficiency ($\mathrm{IHD}$) for (a) ibuprofen ($\ce{C13H18O2}$), (b) pyridine ($\ce{C5H5N}$), and (c) chloramphenicol ($\ce{C11H12Cl2N2O5}$). Which proposed molecular formula $\ce{C4H7NO}$ vs. $\ce{C4H8NO}$ is chemically impossible as a neutral closed-shell molecule?`,
          hintTex: String.raw`Evaluate $\mathrm{IHD} = c + 1 - \dfrac{h + x - n}{2}$; a valid neutral closed-shell species requires an integer $\mathrm{IHD}$.`,
          solutionTex: String.raw`(a) $\mathrm{IHD}(\ce{C13H18O2}) = 13 + 1 - \dfrac{18}{2} = 5$.
(b) $\mathrm{IHD}(\ce{C5H5N}) = 5 + 1 - \dfrac{5 - 1}{2} = 4$.
(c) $\mathrm{IHD}(\ce{C11H12Cl2N2O5}) = 11 + 1 - \dfrac{12 + 2 - 2}{2} = 6$.
For $\ce{C4H7NO}$, $\mathrm{IHD} = 4 + 1 - \dfrac{7-1}{2} = 2$ (valid integer); for $\ce{C4H8NO}$, $\mathrm{IHD} = 4 + 1 - \dfrac{8-1}{2} = 1.5$ (half-integer, **impossible** as a closed-shell molecule, violating the Nitrogen Rule).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Combustion Analysis Atom Recovery',
          formulaTex: String.raw`n_{\ce{C}} = \dfrac{m_{\ce{CO2}}}{44.010}, \qquad n_{\ce{H}} = \dfrac{2\,m_{\ce{H2O}}}{18.015}, \qquad m_{\ce{O}} = m_{\text{sample}} - m_{\ce{C}} - m_{\ce{H}} - m_{\text{hetero}}`,
          conditionNote: String.raw`Never compute sample oxygen from $\ce{CO2}$ or $\ce{H2O}$ directly; incoming $\ce{O2}$ contributes oxygen.`,
        },
        {
          name: 'Index of Hydrogen Deficiency (IHD)',
          formulaTex: String.raw`\mathrm{IHD} = c + 1 - \dfrac{h + x - n}{2}`,
          conditionNote: String.raw`Equals rings plus $\pi$-bonds for neutral $\ce{C_c H_h N_n O_o X_x}$ molecules ($x = \text{halogens}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to convert separate experimental sample runs to **mass percentages** before summing or subtracting when sample masses differ ($0.4000\;\mathrm{g}$ vs. $0.3000\;\mathrm{g}$).`,
        String.raw`Omitting the factor of $2$ on $n_{\ce{H}} = 2\,n_{\ce{H2O}}$, or subtracting $m_{\ce{CO2}}$ and $m_{\ce{H2O}}$ instead of $m_{\ce{C}}$ and $m_{\ce{H}}$ when solving for $m_{\ce{O}}$.`,
      ],
    },
    {
      id: 'chem-3-5',
      chapterNumber: 3,
      sectionCode: '3.5',
      title: 'Oxidation States: Electronic Bookkeeping in Compounds and Ions',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-2-6', 'chem-3-1'],
      learningObjectives: [
        String.raw`Apply the hierarchical **oxidation-state rules** consistently across neutral molecules, polyatomic ions, metal hydrides, peroxides, and superoxides.`,
        String.raw`Distinguish **formal average oxidation states** from inequivalent **structural oxidation states** inside mixed-valence or catenated ions ($\ce{S2O3^{2-}}, \ce{S4O6^{2-}}, \ce{NH4NO3}, \ce{Fe3O4}$).`,
        String.raw`Recognize why oxidation states reflect covalent bond polarity bookkeeping rather than literal full ionic charges.`,
      ],
      overviewTex: String.raw`An **oxidation state (oxidation number)** is the hypothetical charge an atom would carry if every covalent bond around it were broken heterolytically and both bonding electrons went to the more electronegative partner. Although formal rather than literal in covalent molecules, oxidation states track electron transfer in redox reactions and dictate systematic Stock nomenclature.`,
      lectureBlocks: [
        {
          id: 'chem-3-5-rules',
          heading: '1. Charge Conservation and the IUPAC Assignment Priority Rules',
          bodyTex: String.raw`For any chemical species (neutral molecule or polyatomic ion) with net charge $q$, stoichiometric oxidation states satisfy exact charge conservation:
\begin{equation}
\sum_{i} \nu_i\,\mathrm{OS}_i = q.
\end{equation}
Assign elements sequentially using the strict priority order below (higher-ranked rules *always* override lower-ranked rules):
$$\begin{array}{lll}
\textbf{Priority} & \textbf{Chemical Scope} & \textbf{Assigned } \mathrm{OS} \\
\hline
1 & \text{Free uncombined element (e.g., }\ce{Fe, O2, P4, S8}\text{)} & 0 \\
2 & \text{Monatomic ion (e.g., }\ce{Mg^{2+}, Fe^{3+}, Cl^-}\text{)} & q\;\text{(exact ion charge)} \\
3 & \text{Combined fluorine (}\ce{F}\text{)} & -1\;\text{(always)} \\
4 & \text{Combined Group } 1\;(\ce{Li}\text{ to }\ce{Cs}), \text{Group } 2\;(\ce{Be}\text{ to }\ce{Ba}), \ce{Al} & +1,\;+2,\;+3 \\
5 & \text{Combined hydrogen (}\ce{H}\text{)} & +1\;\text{(with nonmetals)};\;-1\;\text{(metal hydrides)} \\
6 & \text{Combined oxygen (}\ce{O}\text{)} & -2\;\text{(excl. }\ce{OF2}\;+2,\;\text{peroxides}\;-1,\;\text{superoxides}\;-\dfrac{1}{2}\text{)} \\
7 & \text{Combined Group } 17\;(\ce{Cl, Br, I})\text{ in binaries without }\ce{O}/\ce{F} & -1
\end{array}$$`,
        },
        {
          id: 'chem-3-5-structural',
          heading: '2. Average vs. Site-Specific Structural Oxidation States',
          bodyTex: String.raw`Algebraic rule application on $\sum_i \nu_i\,\mathrm{OS}_i = q$ gives an **average** oxidation state whenever chemically distinct atoms of the same element coexist in one formula. Consider three classic cases:
\begin{itemize}
\item **Ammonium nitrate ($\ce{NH4NO3}$):** Treating both nitrogens together gives $+1$ average, yet $\ce{NH4^+}$ holds $\mathrm{OS}(\ce{N}) = -3$ while $\ce{NO3^-}$ holds $\mathrm{OS}(\ce{N}) = +5$.
\item **Peroxymonosulfuric acid ($\ce{H2SO5}$, Caro's acid):** Blindly setting all $5$ oxygens to $-2$ would yield an impossible $\mathrm{OS}(\ce{S}) = +8$ (sulfur only has $6$ valence electrons). Because $\ce{H2SO5}$ contains one peroxo $\ce{-O-O-}$ bridge ($\mathrm{OS} = -1$ each) and three regular oxygens ($\mathrm{OS} = -2$), sulfur sits at $+6$.
\item **Tetrathionate ($\ce{S4O6^{2-}}$) and Magnetite ($\ce{Fe3O4}$):** Algebraic averaging yields fractional oxidation numbers ($+\dfrac{5}{2}$ for $\ce{S}$ in $\ce{S4O6^{2-}}$ from two terminal $+5$ sulfurs and two central $0$-valent $\ce{S-S}$ atoms; $+\dfrac{8}{3}$ for $\ce{Fe}$ in $\ce{Fe^{II}Fe^{III}_2O4}$).
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-5-1',
          number: 'Example 3.5.1',
          title: 'Assigning Oxidation States Across Ions, Superoxides, and Hydrides',
          promptTex: String.raw`Determine the oxidation state of each element in: (a) $\ce{Cr2O7^{2-}}$, (b) $\ce{KO2}$ (potassium superoxide), (c) $\ce{OF2}$, (d) $\ce{NaBH4}$ (sodium borohydride), and (e) $\ce{S4O6^{2-}}$.`,
          stepsNote: String.raw`Follow Priority $1 \to 7$ strictly: fluorine and Group $1$ metals override oxygen, and $\ce{H}$ with boron/metals takes $-1$ when $\ce{B}$ is less electronegative than $\ce{H}$.`,
          solutionTex: String.raw`(a) **$\ce{Cr2O7^{2-}}$:** $\mathrm{OS}(\ce{O}) = -2$, so $2x + 7(-2) = -2 \implies 2x = +12 \implies \mathrm{OS}(\ce{Cr}) = +6$.
(b) **$\ce{KO2}$:** Priority 4 sets $\mathrm{OS}(\ce{K}) = +1$. Thus $+1 + 2x = 0 \implies \mathrm{OS}(\ce{O}) = -\dfrac{1}{2}$ (superoxide ion $\ce{O2^-}$).
(c) **$\ce{OF2}$:** Priority 3 sets $\mathrm{OS}(\ce{F}) = -1$. Thus $x + 2(-1) = 0 \implies \mathrm{OS}(\ce{O}) = +2$.
(d) **$\ce{NaBH4}$:** $\mathrm{OS}(\ce{Na}) = +1$; because $\ce{H}$ ($\chi = 2.20$) is more electronegative than $\ce{B}$ ($\chi = 2.04$), $\mathrm{OS}(\ce{H}) = -1$. Thus $+1 + x + 4(-1) = 0 \implies \mathrm{OS}(\ce{B}) = +3$.
(e) **$\ce{S4O6^{2-}}$:** $4x + 6(-2) = -2 \implies 4x = +10 \implies \overline{\mathrm{OS}}(\ce{S}) = +\dfrac{5}{2} = +2.5$.`,
        },
        {
          id: 'chem-ex-3-5-2',
          number: 'Example 3.5.2',
          title: 'Resolving Structural Oxidation States in Peroxides and Mixed-Valence Species',
          promptTex: String.raw`Explain why blind algebraic averaging appears to fail or mislead in (a) $\ce{CrO5}$ (chromium(VI) oxide peroxide, $\ce{Cr(O)(O2)2}$), (b) $\ce{Na2S2O3}$ (thiosulfate), and (c) $\ce{Fe3O4}$ (magnetite), and assign the true site-specific oxidation states.`,
          stepsNote: String.raw`Remember maximum oxidation state cannot exceed an atom's valence electron count ($\ce{Cr}$ max $+6$, $\ce{S}$ max $+6$).`,
          solutionTex: String.raw`\textbf{Step 1: $\ce{CrO5}$ (two peroxo ligands + one oxo ligand).}
Setting all five $\ce{O} = -2$ would yield an impossible $\mathrm{OS}(\ce{Cr}) = +10$. Structurally $\ce{CrO5}$ has one $\ce{O^{2-}}$ ($-2$) and two $\ce{O2^{2-}}$ rings ($4$ oxygens at $-1$):
$$x + 1(-2) + 4(-1) = 0 \implies \mathrm{OS}(\ce{Cr}) = +6.$$

\textbf{Step 2: $\ce{S2O3^{2-}}$ (thiosulfate, structural analog of $\ce{SO4^{2-}}$).}
Algebraically $2x + 3(-2) = -2 \implies \overline{\mathrm{OS}}(\ce{S}) = +2$. Structurally one terminal $\ce{O}$ of sulfate ($\ce{SO4^{2-}}$) is replaced by a terminal $\ce{S}$ atom; under standard heterolytic bond-assignment rules (splitting the homonuclear $\ce{S-S}$ bond evenly with zero electron transfer while assigning all $\ce{S-O}$ bonding pairs to oxygen), the central sulfur carries **$\mathrm{OS}(\ce{S}_{\mathrm{central}}) = +5$** and the terminal sulfur carries **$\mathrm{OS}(\ce{S}_{\mathrm{terminal}}) = -1$**, whose mean is $\dfrac{+5 + (-1)}{2} = +2$.

\textbf{Step 3: $\ce{Fe3O4}$ (spinel mixed-valence oxide).}
Overall average $\overline{\mathrm{OS}}(\ce{Fe}) = +\dfrac{8}{3}$ resolves cleanly into one $\ce{Fe^{2+}}$ ($+2$) and two $\ce{Fe^{3+}}$ ($+3$) cations per four $\ce{O^{2-}}$ anions: $(+2) + 2(+3) + 4(-2) = 0$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-5-1',
          number: '3.9',
          title: 'Systematic Oxidation State Drill',
          difficulty: 'Foundational',
          promptTex: String.raw`Find the oxidation state of the highlighted element in: (a) $\ce{MnO4^-}$ ($\ce{Mn}$), (b) $\ce{K2O2}$ ($\ce{O}$), (c) $\ce{CaH2}$ ($\ce{H}$), (d) $\ce{ClF3}$ ($\ce{Cl}$), and (e) $\ce{P4O10}$ ($\ce{P}$).`,
          hintTex: String.raw`Group $1$ and $2$ cations fix $+1$ and $+2$; $\ce{F}$ is strictly $-1$.`,
          solutionTex: String.raw`(a) $\ce{Mn} = +7$; (b) $\ce{O} = -1$ (peroxide); (c) $\ce{H} = -1$ (calcium hydride); (d) $\ce{Cl} = +3$; (e) $\ce{P} = +5$.`,
        },
        {
          id: 'chem-pp-3-5-2',
          number: '3.10',
          title: 'Resolving Peroxydisulfate and Nitrate/Ammonium Pairs',
          difficulty: 'Standard',
          promptTex: String.raw`Determine the oxidation state of sulfur in peroxydisulfate $\ce{S2O8^{2-}}$ (which contains one central $\ce{-O-O-}$ peroxide bridge) and the oxidation states of both nitrogen atoms in ammonium nitrite, $\ce{NH4NO2}$.`,
          hintTex: String.raw`In $\ce{S2O8^{2-}}$, $2$ bridging oxygens are $-1$ and $6$ terminal oxygens are $-2$; split $\ce{NH4NO2}$ into $\ce{NH4^+}$ and $\ce{NO2^-}$.`,
          solutionTex: String.raw`For $\ce{S2O8^{2-}}$: $2x + 2(-1) + 6(-2) = -2 \implies 2x = +12 \implies \mathrm{OS}(\ce{S}) = +6$.
For $\ce{NH4NO2}$: in $\ce{NH4^+}$, $x + 4(+1) = +1 \implies \mathrm{OS}(\ce{N}) = -3$; in $\ce{NO2^-}$, $y + 2(-2) = -1 \implies \mathrm{OS}(\ce{N}) = +3$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Oxidation State Sum Rule',
          formulaTex: String.raw`\sum_{i} \nu_i\,\mathrm{OS}_i = q`,
          conditionNote: String.raw`Applies universally; $q = 0$ for neutral compounds, $q = \text{ion charge}$ for ions.`,
        },
      ],
      commonMistakes: [
        String.raw`Writing ionic charges backwards or confusing formal oxidation state ($+6$, sign first) with physical ion charge ($2-$, magnitude before sign).`,
        String.raw`Forcing $\mathrm{OS}(\ce{O}) = -2$ inside peroxides ($\ce{H2O2}, \ce{S2O8^{2-}}$), producing impossible valence numbers above $+6$ or $+7$.`,
      ],
    },
    {
      id: 'chem-3-6',
      chapterNumber: 3,
      sectionCode: '3.6',
      title: 'Naming Inorganic Compounds: Ionic Salts, Molecular Binaries, and Hydrates',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-5'],
      learningObjectives: [
        String.raw`Name binary and polyatomic **ionic compounds** using Stock Roman numerals *only* when the cation exhibits multiple oxidation states.`,
        String.raw`Master names, formulas, and charges of core **polyatomic ions** ($\ce{NH4^+, OH^-, CN^-, CO3^{2-}, NO3^-, SO4^{2-}, PO4^{3-}, MnO4^-, Cr2O7^{2-}}$).`,
        String.raw`Name **binary molecular compounds** with Greek numerical prefixes and **hydrates** with fractional/integer water prefixes.`,
      ],
      overviewTex: String.raw`Systematic IUPAC nomenclature translates between chemical formulas and unambiguous verbal names. The cardinal rule separates **ionic compounds** (which encode charge ratios automatically, requiring Stock Roman numerals only for variable-charge metals and *never* Greek prefixes) from **binary molecular compounds** (which require explicit Greek multipliers *mono-* through *deca-* because covalent nonmetals combine in multiple stoichiometries).`,
      lectureBlocks: [
        {
          id: 'chem-3-6-ionic-polyatomic',
          heading: '1. Ionic Nomenclature, Fixed vs. Variable Cations, and Polyatomic Ions',
          bodyTex: String.raw`Every ionic salt name follows **Cation Name + Anion Name**:
\begin{itemize}
\item **Fixed-charge cations (no Roman numeral):** Group $1$ ($+1$), Group $2$ ($+2$), plus $\ce{Al^{3+}}$, $\ce{Zn^{2+}}$, $\ce{Cd^{2+}}$, $\ce{Ag^+}$, and $\ce{NH4^+}$. Write *calcium chloride* ($\ce{CaCl2}$), never *calcium(II) chloride* or *calcium dichloride*.
\item **Variable-charge cations (Stock Roman numeral required):** Transition, post-transition ($\ce{Sn, Pb, Bi}$), and lanthanide/actinide metals. Specify cation charge/oxidation state in parentheses without spaces: $\ce{FeCl3}$ is *iron(III) chloride*, $\ce{Cu2O}$ is *copper(I) oxide*, $\ce{PbO2}$ is *lead(IV) oxide*.
\end{itemize}

Essential polyatomic ions to memorize:
$$\begin{array}{llll}
\textbf{Formula} & \textbf{Name} & \textbf{Formula} & \textbf{Name} \\
\hline
\ce{NH4^+} & \text{ammonium} & \ce{CO3^{2-}} & \text{carbonate} \\
\ce{OH^-} & \text{hydroxide} & \ce{NO3^-} / \ce{NO2^-} & \text{nitrate / nitrite} \\
\ce{CN^-} & \text{cyanide} & \ce{SO4^{2-}} / \ce{SO3^{2-}} & \text{sulfate / sulfite} \\
\ce{C2H3O2^-} & \text{acetate} & \ce{PO4^{3-}} & \text{phosphate} \\
\ce{MnO4^-} & \text{permanganate} & \ce{CrO4^{2-}} / \ce{Cr2O7^{2-}} & \text{chromate / dichromate}
\end{array}$$`,
        },
        {
          id: 'chem-3-6-molecular-hydrates',
          heading: '2. Binary Molecular Compounds and Crystalline Hydrates',
          bodyTex: String.raw`In binary covalent compounds between two nonmetals (e.g., $\ce{N2O5}, \ce{SF6}, \ce{PCl3}$), write the less electronegative element first (generally farther left or lower on the periodic table) and give the second element the **-ide** suffix. Prepend Greek numerical prefixes (*mono-$1$, di-$2$, tri-$3$, tetra-$4$, penta-$5$, hexa-$6$, hepta-$7$, octa-$8$, nona-$9$, deca-$10$*), **omitting *mono-* on the first element** and dropping the trailing *a* or *o* before *oxide* (e.g., *carbon monoxide* $\ce{CO}$, *dinitrogen pentoxide* $\ce{N2O5}$).

For **hydrates**, name the anhydrous ionic salt followed by *(Greek prefix)hydrate* (using *hemi-* for $\dfrac{1}{2}$ and *sesqui-* for $\dfrac{3}{2}$, e.g. $\ce{CaSO4\cdot \dfrac{1}{2}H2O}$ is *calcium sulfate hemihydrate* and $\ce{MgSO4\cdot 7H2O}$ is *magnesium sulfate heptahydrate*).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-6-1',
          number: 'Example 3.6.1',
          title: 'Distinguishing Ionic Stock Naming vs. Binary Molecular Naming',
          promptTex: String.raw`Provide the systematic IUPAC name for each substance: (a) $\ce{Cr(NO3)3}$, (b) $\ce{P4O10}$, (c) $\ce{Na2S2O3}$, (d) $\ce{Ba(OH)2\cdot 8H2O}$, and (e) $\ce{N2O}$.`,
          stepsNote: String.raw`Identify metal + nonmetal/polyatomic ion (ionic) vs. two nonmetals (molecular) before choosing Stock numerals or Greek prefixes.`,
          solutionTex: String.raw`(a) $\ce{Cr(NO3)3}$: Ionic with three $\ce{NO3^-}$ ($-1$), forcing $\ce{Cr^{3+}}$ $\implies$ **chromium(III) nitrate**.
(b) $\ce{P4O10}$: Binary molecular $\implies$ **tetraphosphorus decoxide**.
(c) $\ce{Na2S2O3}$: Fixed Group $1$ cation $\ce{Na^+}$ + thiosulfate $\ce{S2O3^{2-}}$ $\implies$ **sodium thiosulfate**.
(d) $\ce{Ba(OH)2\cdot 8H2O}$: Hydrated Group $2$ hydroxide $\implies$ **barium hydroxide octahydrate**.
(e) $\ce{N2O}$: Binary molecular $\implies$ **dinitrogen monoxide** (common name: nitrous oxide).`,
        },
        {
          id: 'chem-ex-3-6-2',
          number: 'Example 3.6.2',
          title: 'Writing Neutral Chemical Formulas from Systematic Names',
          promptTex: String.raw`Write the exact chemical formula for: (a) ammonium dichromate, (b) tin(IV) sulfide, (c) cobalt(II) chloride hexahydrate, (d) iodine heptafluoride, and (e) copper(I) cyanide.`,
          stepsNote: String.raw`Balance cation and anion charges via lowest common multiple for ionic entries; read prefixes directly for molecular entries.`,
          solutionTex: String.raw`(a) $\ce{NH4^+}$ ($+1$) and $\ce{Cr2O7^{2-}}$ ($-2$) $\implies$ **$\ce{(NH4)2Cr2O7}$**.
(b) $\ce{Sn^{4+}}$ ($+4$) and $\ce{S^{2-}}$ ($-2$) $\implies$ **$\ce{SnS2}$**.
(c) $\ce{Co^{2+}}$ ($+2$), $\ce{Cl^-}$ ($-1$), and $6\;\ce{H2O}$ $\implies$ **$\ce{CoCl2\cdot 6H2O}$**.
(d) Covalent prefixes *mono-* ($1\;\ce{I}$) and *hepta-* ($7\;\ce{F}$) $\implies$ **$\ce{IF7}$**.
(e) $\ce{Cu^+}$ ($+1$) and $\ce{CN^-}$ ($-1$) $\implies$ **$\ce{CuCN}$**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-6-1',
          number: '3.11',
          title: 'Inorganic Name-to-Formula & Formula-to-Name Check',
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Name $\ce{Fe2(SO4)3}$, $\ce{Cl2O7}$, and $\ce{Mg3N2}$. (b) Write formulas for manganese(IV) oxide, potassium permanganate, and silicon tetrachloride.`,
          hintTex: String.raw`Check whether $\ce{Mg}$ (Group $2$) needs a Roman numeral (it does *not*).`,
          solutionTex: String.raw`(a) Iron(III) sulfate; dichlorine heptoxide; magnesium nitride.
(b) $\ce{MnO2}$, $\ce{KMnO4}$, and $\ce{SiCl4}$.`,
        },
        {
          id: 'chem-pp-3-6-2',
          number: '3.12',
          title: 'Spotting Nomenclature Errors',
          difficulty: 'Standard',
          promptTex: String.raw`Identify the error in each incorrect name and write the correct IUPAC name: (a) $\ce{CaCl2}$ as *calcium dichloride*, (b) $\ce{CuO}$ as *copper(I) oxide*, and (c) $\ce{Al2S3}$ as *dialuminum trisulfide*.`,
          hintTex: String.raw`Check ionic vs. covalent classification and solve the true metal oxidation state from $\ce{O^{2-}}$.`,
          solutionTex: String.raw`(a) $\ce{CaCl2}$ is ionic with fixed Group $2$ $\ce{Ca^{2+}}$: **calcium chloride**.
(b) With $\ce{O^{2-}}$, copper in $\ce{CuO}$ is $+2$, not $+1$: **copper(II) oxide**.
(c) $\ce{Al2S3}$ is ionic with fixed $\ce{Al^{3+}}$ (no Greek prefixes): **aluminum sulfide**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Binary Ionic vs. Binary Molecular Naming Rule',
          formulaTex: String.raw`\text{Ionic: }\text{Cation(Roman)} + \text{Anion}, \qquad \text{Molecular: }\text{Prefix}_1\text{Elem}_1 + \text{Prefix}_2\text{Elem}_2\text{-ide}`,
          conditionNote: String.raw`Never mix Greek prefixes into ionic salt names (except inside hydrate prefixes).`,
        },
      ],
      commonMistakes: [
        String.raw`Using Greek prefixes (*di-, tri-*) on ionic compounds (write *iron(III) chloride*, *not* *iron trichloride*).`,
        String.raw`Reading a Stock Roman numeral as a formula subscript instead of cation charge (e.g., *iron(III) oxide* is $\ce{Fe2O3}$, *not* $\ce{Fe3O}$).`,
      ],
    },
    {
      id: 'chem-3-7',
      chapterNumber: 3,
      sectionCode: '3.7',
      title: 'Acids, Bases, Oxoacids, Acid Salts, and Introductory Organic Nomenclature',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-6'],
      learningObjectives: [
        String.raw`Name **binary acids** (*hydro-...-ic acid*), **oxoacids** and **oxoanions** across four-member oxidation ladders (*per-/-ate*, *-ate*, *-ite*, *hypo-/-ite*), and **acid salts** (*hydrogen...* / *dihydrogen...*).`,
        String.raw`Identify and name basic **bases** (hydroxide salts and ammonia/amines).`,
        String.raw`Apply introductory IUPAC **organic nomenclature** to straight-chain and simply branched alkanes ($\mathrm{C_1\text{ to }C_{10}}$), primary alcohols (*-ol*), and carboxylic acids (*-oic acid*).`,
      ],
      overviewTex: String.raw`Acids generate $\ce{H^+(aq)}$ in water and derive systematic names directly from their conjugate anions: **-ide** anions become *hydro-...-ic acids*, **-ate** oxoanions become *-ic acids*, and **-ite** oxoanions become *-ous acids*. Alongside inorganic polyprotic acid salts, learning the first ten carbon-chain stems and core functional-group suffixes bridges inorganic chemistry into organic structure naming.`,
      lectureBlocks: [
        {
          id: 'chem-3-7-acids-bases',
          heading: '1. Binary Acids, Oxoacid Ladders, and Acid Salts',
          bodyTex: String.raw`Anhydrous molecular gases such as $\ce{HCl(g)}$ (*hydrogen chloride*) become **binary acids** when dissolved in water ($\ce{HCl(aq)}$, *hydrochloric acid*). In general:
$$\begin{array}{llll}
\textbf{Anion Ending} & \textbf{Acid Pattern} & \textbf{Example Anion} & \textbf{Corresponding Acid} \\
\hline
\text{-ide} & \text{hydro-(root)-ic acid} & \ce{S^{2-}}\;(\text{sulfide}) & \ce{H2S(aq)}\;(\text{hydrosulfuric acid}) \\
\text{per-(root)-ate} & \text{per-(root)-ic acid} & \ce{ClO4^-}\;(\text{perchlorate}) & \ce{HClO4}\;(\text{perchloric acid}) \\
\text{-ate} & \text{(root)-ic acid} & \ce{SO4^{2-}}\;(\text{sulfate}) & \ce{H2SO4}\;(\text{sulfuric acid}) \\
\text{-ite} & \text{(root)-ous acid} & \ce{NO2^-}\;(\text{nitrite}) & \ce{HNO2}\;(\text{nitrous acid}) \\
\text{hypo-(root)-ite} & \text{hypo-(root)-ous acid} & \ce{ClO^-}\;(\text{hypochlorite}) & \ce{HClO}\;(\text{hypochlorous acid})
\end{array}$$

Partially neutralized polyprotic acids form **acid salts** named with explicit *hydrogen* or *dihydrogen* prefixes: $\ce{NaHCO3}$ is *sodium hydrogen carbonate* (sodium bicarbonate), while $\ce{KH2PO4}$ and $\ce{K2HPO4}$ are *potassium dihydrogen phosphate* and *potassium hydrogen phosphate*. Common strong **bases** are ionic metal hydroxides such as $\ce{NaOH}$ (*sodium hydroxide*) and $\ce{Ba(OH)2}$ (*barium hydroxide*).`,
        },
        {
          id: 'chem-3-7-organic-intro',
          heading: '2. Introductory Organic Stems and Functional-Group Suffixes',
          bodyTex: String.raw`Organic IUPAC names combine a **carbon-chain stem** counting the longest continuous carbon backbone with a **functional-group suffix**:
\begin{itemize}
\item **$\mathrm{C_1\text{ to }C_{10}}$ Alkane stems ($\ce{C_n H_{2n+2}}$):** *meth-* ($1$), *eth-* ($2$), *prop-* ($3$), *but-* ($4$), *pent-* ($5$), *hex-* ($6$), *hept-* ($7$), *oct-* ($8$), *non-* ($9$), *dec-* ($10$), ending in **-ane**.
\item **Haloalkanes and alkyl branches:** Prefix *fluoro-, chloro-, bromo-, iodo-* or *methyl-, ethyl-* numbered from the chain end giving the lowest locant set (e.g., $\ce{CH3CH(Cl)CH2CH3}$ is $2$-chlorobutane).
\item **Alcohols ($-\ce{OH}$) and Carboxylic acids ($-\ce{COOH}$):** Replace final *-e* with **-ol** (numbered at the lowest $-\ce{OH}$ carbon, e.g., $\ce{CH3CH2CH2OH}$ is propan-$1$-ol) or **-oic acid** (carbonyl carbon fixed at $\mathrm{C1}$, e.g., $\ce{CH3CH2COOH}$ is propanoic acid).
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-3-7-1',
          number: 'Example 3.7.1',
          title: 'Navigating Oxoacid Ladders and Polyprotic Acid Salts',
          promptTex: String.raw`(a) Name the acids $\ce{HBr(aq)}$, $\ce{HBrO}$, $\ce{HBrO3}$, and $\ce{H3PO4}$, and state the name of each conjugate anion ($\ce{Br^-, BrO^-, BrO3^-, PO4^{3-}}$). (b) Write formulas for *ammonium hydrogen sulfate*, *calcium dihydrogen phosphate*, and *periodic acid*.`,
          stepsNote: String.raw`Match $\ce{Cl}$ oxoacid oxidation states directly across $\ce{Br}$ and $\ce{I}$: $+1$ (*hypo-/-ous*), $+3$ (*-ous*), $+5$ (*-ic*), $+7$ (*per-/-ic*).`,
          solutionTex: String.raw`\textbf{Step 1: Acid and conjugate anion names.}
\begin{itemize}
\item $\ce{HBr(aq)}$: **hydrobromic acid** ($\ce{Br^-}$, *bromide*).
\item $\ce{HBrO}$ ($\ce{Br}=+1$): **hypobromous acid** ($\ce{BrO^-}$, *hypobromite*).
\item $\ce{HBrO3}$ ($\ce{Br}=+5$): **bromic acid** ($\ce{BrO3^-}$, *bromate*).
\item $\ce{H3PO4}$ ($\ce{P}=+5$): **phosphoric acid** ($\ce{PO4^{3-}}$, *phosphate*).
\end{itemize}

\textbf{Step 2: Formulas from names.}
\begin{itemize}
\item Ammonium hydrogen sulfate ($\ce{NH4^+}$ + $\ce{HSO4^-}$): **$\ce{NH4HSO4}$**.
\item Calcium dihydrogen phosphate ($\ce{Ca^{2+}}$ + $2\;\ce{H2PO4^-}$): **$\ce{Ca(H2PO4)2}$**.
\item Periodic acid ($\ce{I}=+7$, analogous to $\ce{HClO4}$): **$\ce{HIO4}$**.
\end{itemize}`,
        },
        {
          id: 'chem-ex-3-7-2',
          number: 'Example 3.7.2',
          title: 'Introductory IUPAC Naming of Organic Molecules',
          promptTex: String.raw`(a) Give the systematic IUPAC name for $\ce{CH3CH2CH(CH3)CH2CH3}$, $\ce{CH3CH(OH)CH2CH3}$, and $\ce{CH3(CH2)3COOH}$. (b) Write condensed structural formulas for $2,2$-dimethylpropane and $3$-bromohexan-$1$-ol.`,
          stepsNote: String.raw`Always trace the longest continuous carbon chain first and number from the end nearest the principal functional group ($-\ce{COOH} > -\ce{OH} > \text{alkyl/halo}$).`,
          solutionTex: String.raw`\textbf{Step 1: Systematic names.}
\begin{itemize}
\item $\ce{CH3CH2CH(CH3)CH2CH3}$: Longest chain is $5$ carbons (*pentane*), methyl branch at $\mathrm{C3}$ $\implies$ **$3$-methylpentane**.
\item $\ce{CH3CH(OH)CH2CH3}$: $4$-carbon alcohol numbered from right or left to give lowest locant on $-\ce{OH}$ ($\mathrm{C2}$) $\implies$ **butan-$2$-ol** ($2$-butanol).
\item $\ce{CH3(CH2)3COOH}$: $5$ carbons total including the $-\ce{COOH}$ carbon $\implies$ **pentanoic acid**.
\end{itemize}

\textbf{Step 2: Condensed structural formulas.}
\begin{itemize}
\item $2,2$-dimethylpropane: **$\ce{(CH3)4C}$** (or $\ce{CH3C(CH3)2CH3}$).
\item $3$-bromohexan-$1$-ol: **$\ce{HOCH2CH2CH(Br)CH2CH2CH3}$**.
\end{itemize}`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-3-7-1',
          number: '3.13',
          title: 'Acid, Oxoanion, and Acid Salt Mastery',
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Name $\ce{H2SO3(aq)}$, $\ce{HCN(aq)}$, and $\ce{NaH2PO4}$. (b) Write chemical formulas for nitrous acid, potassium hydrogen sulfite, and perbromic acid.`,
          hintTex: String.raw`Remember *hydro-* is used *only* for oxygen-free binary/pseudobinary acids such as $\ce{HCl}$ and $\ce{HCN}$.`,
          solutionTex: String.raw`(a) Sulfurous acid; hydrocyanic acid; sodium dihydrogen phosphate.
(b) $\ce{HNO2}$, $\ce{KHSO3}$, and $\ce{HBrO4}$.`,
        },
        {
          id: 'chem-pp-3-7-2',
          number: '3.14',
          title: 'Organic Functional Group and Longest-Chain Drill',
          difficulty: 'Standard',
          promptTex: String.raw`Give IUPAC names for $\ce{CH3CH2CH2CH2COOH}$, $\ce{BrCH2CH2CH3}$, and $\ce{CH3CH(CH3)CH2OH}$ (number from the $-\ce{OH}$ end).`,
          hintTex: String.raw`Count the carbonyl carbon in $-\ce{COOH}$ as $\mathrm{C1}$, and assign $\mathrm{C1}$ to the $-\ce{OH}$-bearing carbon in alcohols.`,
          solutionTex: String.raw`$\ce{CH3CH2CH2CH2COOH}$ ($5\;\ce{C}$): **pentanoic acid**.
$\ce{BrCH2CH2CH3}$ ($3\;\ce{C}$, $\ce{Br}$ on $\mathrm{C1}$): **$1$-bromopropane**.
$\ce{CH3CH(CH3)CH2OH}$ ($3\;\ce{C}$ chain with $-\ce{OH}$ at $\mathrm{C1}$ and $-\ce{CH3}$ at $\mathrm{C2}$): **$2$-methylpropan-$1$-ol**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Oxoacid-Oxoanion Suffix Correspondence',
          formulaTex: String.raw`\text{per-}\cdots\text{-ate} \leftrightarrow \text{per-}\cdots\text{-ic}, \quad \text{-ate} \leftrightarrow \text{-ic}, \quad \text{-ite} \leftrightarrow \text{-ous}, \quad \text{hypo-}\cdots\text{-ite} \leftrightarrow \text{hypo-}\cdots\text{-ous}`,
          conditionNote: String.raw`Binary oxygen-free acids use $\text{hydro-}\cdots\text{-ic acid}$ instead.`,
        },
      ],
      commonMistakes: [
        String.raw`Adding *hydro-* to oxoacids (writing *hydrochloric acid* for $\ce{HClO3}$ instead of *chloric acid*, or *hydrosulfuric* for $\ce{H2SO4}$).`,
        String.raw`Forgetting to count the carbonyl carbon inside $-\ce{COOH}$ as $\mathrm{C1}$ of the parent chain (naming $\ce{CH3COOH}$ *methanoic* instead of *ethanoic acid*).`,
      ],
    },
  ],
};

export default chapter;
