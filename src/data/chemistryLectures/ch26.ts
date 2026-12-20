import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 26,
  title: 'Structure of Organic Compounds',
  subtitle: 'Alkanes, IUPAC nomenclature, ring strain, and Newman/chair conformational & anomeric stereoelectronics; chirality, CIP (R)/(S) and (E)/(Z) configurations, meso symmetry, and optical purity; alkenes, alkynes, degree of unsaturation, and functional groups; conjugation, Huckel aromaticity, and electronic effects; organic acids, bases, and ARIO pKa trends; and MS, IR, and 1H/13C NMR structure elucidation.',
  sections: [
    {
      id: 'chem-26-1',
      chapterNumber: 26,
      sectionCode: '26.1',
      title: String.raw`Alkanes, IUPAC Nomenclature, Ring Strain, and Conformational / Anomeric Analysis`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-10-5', 'chem-11-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & 3D Structure Explorer',
          context: String.raw`Visualize tetrahedral $sp^3$ bond angles ($109.5^\circ$) and steric crowding in organic frameworks.`,
        },
      ],
      visualId: 'chem-alkane-conformations',
      learningObjectives: [
        String.raw`Apply systematic **IUPAC nomenclature** to branched alkanes, cycloalkanes, and haloalkanes, and classify carbons as $1^\circ$, $2^\circ$, $3^\circ$, or $4^\circ$.`,
        String.raw`Quantify torsional, steric, and angle strain across **Newman projections** (ethane, butane anti vs. gauche vs. eclipsed) and cycloalkane rings ($\mathrm{C_3}$ through $\mathrm{C_6}$).`,
        String.raw`Predict **chair cyclohexane** conformational equilibria from **$1,3$-diaxial $A$-values** ($\Delta G^\circ_{\mathrm{ax}\to\mathrm{eq}} = -A$) and explain the stereoelectronic **anomeric effect** ($n_{\mathrm{O}} \to \sigma^*_{\mathrm{C-X}}$ hyperconjugation) in pyranose heterocycles.`,
      ],
      overviewTex: String.raw`Carbon's ability to form four strong covalent bonds in branched chains and rings generates millions of **organic structures**. Single $\sigma$ bonds rotate continuously through staggered and eclipsed **conformations**, while six-membered rings adopt strain-free **chair conformations** where bulky substituents strongly prefer **equatorial** sites unless antiperiplanar $n_{\mathrm{O}} \to \sigma^*_{\mathrm{C-X}}$ hyperconjugation triggers the **anomeric effect**.

\chemdiagram{ps055-anomeric-scheme}`,
      lectureBlocks: [
        {
          id: 'chem-26-1-b1',
          heading: String.raw`1. Saturated Hydrocarbons, Carbon Degree, and Systematic IUPAC Nomenclature`,
          bodyTex: String.raw`Acyclic **alkanes** ($\ce{C_nH_{2n+2}}$) consist exclusively of tetrahedral $sp^3$ carbons ($109.5^\circ$ bond angles, $\ce{C-C} \approx 154\;\mathrm{pm}$, $\ce{C-H} \approx 109\;\mathrm{pm}$), whereas monocyclic **cycloalkanes** ($\ce{C_nH_{2n}}$) lose two hydrogens upon ring closure. Each saturated carbon is classified by how many other carbons it bonds to directly: **primary ($1^\circ$)**, **secondary ($2^\circ$)**, **tertiary ($3^\circ$)**, or **quaternary ($4^\circ$)**.

**Systematic IUPAC Alkane & Haloalkane Rules (in exact priority order):**
1. **Longest continuous chain:** Identify the parent chain with the maximum carbon count (tie-breaker: choose the chain with **more** substituents). For cycloalkanes, the ring is the parent unless an attached open chain has more carbons.
2. **Lowest locant set:** Number the parent chain from the end giving the **lowest number at the first point of difference** (e.g., $2,2,4$ beats $2,4,4$). If numbering from either end gives the exact same locant set, assign the lower number to the substituent that comes **first alphabetically**.
3. **Alphabetical assembly:** List all alkyl and halo prefixes (**fluoro, chloro, bromo, iodo**) in alphabetical order, ignoring multiplying prefixes (**di-, tri-, tetra-**) and hyphenated prefixes (**$\mathit{sec}$-, $\mathit{tert}$-**), while **including** unhyphenated **iso**, **neo**, and **cyclo** (e.g., **ethyl** before **isobutyl** before **methyl**).

**Physical Property Trend:** Because alkanes interact strictly through **London dispersion forces**, boiling point rises smoothly with molar mass ($\approx +20\text{ to }30\;^\circ\mathrm{C}$ per $\ce{-CH2-}$ unit) and **decreases with branching** (compact spherical isomers like neopentane, $\mathrm{bp} = 9.5\;^\circ\mathrm{C}$, have smaller contact surface area than linear $n$-pentane, $\mathrm{bp} = 36.1\;^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-26-1-b2',
          heading: String.raw`2. Acyclic Newman Conformations and Cycloalkane Ring Strain`,
          bodyTex: String.raw`Sighting directly down a $\ce{C-C}$ $\sigma$ bond in a **Newman projection** reveals the dihedral (torsional) angle $\theta$ governing rotational potential energy:
- **Ethane ($\ce{CH3-CH3}$):** Staggered ($\theta = 60^\circ$) is $12.0\;\mathrm{kJ\cdot mol^{-1}}$ lower in energy than eclipsed ($\theta = 0^\circ$), giving $4.0\;\mathrm{kJ\cdot mol^{-1}}$ per $\ce{H/H}$ eclipsing interaction (driven primarily by stabilizing staggered $\sigma_{\ce{C-H}} \to \sigma^*_{\ce{C-H}}$ hyperconjugation plus Pauli bond-pair repulsion).
- **Butane ($\ce{C2-C3}$ rotation):**
  - **Anti ($\theta = 180^\circ$):** Global minimum ($0\;\mathrm{kJ\cdot mol^{-1}}$).
  - **Gauche ($\theta = \pm 60^\circ$, doubly degenerate):** $+3.8\;\mathrm{kJ\cdot mol^{-1}}$ steric repulsion between adjacent $\ce{CH3}$ groups.
  - **Eclipsed ($\ce{H/CH3}$, $\theta = \pm 120^\circ$):** $+16\;\mathrm{kJ\cdot mol^{-1}}$ ($2 \times 6.0 + 4.0$).
  - **Syn-periplanar ($\ce{CH3/CH3}$ eclipsed, $\theta = 0^\circ$):** $+19\;\mathrm{kJ\cdot mol^{-1}}$ ($11.0 + 2 \times 4.0$).

**Ring Strain in Cycloalkanes:** Total ring strain combines **Baeyer angle strain** (deviation from $109.5^\circ$), **Pitzer torsional strain** (eclipsed $\ce{C-H}$ bonds), and **transannular strain** (across medium rings):

$$\begin{array}{llll}
\hline
\textbf{Cycloalkane} & \textbf{Total Strain (}\mathrm{kJ\cdot mol^{-1}}\textbf{)} & \textbf{Strain per }\ce{CH2}\;(\mathrm{kJ\cdot mol^{-1}}) & \textbf{Dominant Geometry} \\
\hline
\text{Cyclopropane (}\ce{C3H6}\text{)} & 115 & 38.3 & \text{Planar (}60^\circ\text{ bent "banana" bonds, all eclipsed)} \\
\text{Cyclobutane (}\ce{C4H8}\text{)} & 110 & 27.5 & \text{Puckered (}88^\circ\text{, trades angle for less eclipsing)} \\
\text{Cyclopentane (}\ce{C5H10}\text{)} & 26 & 5.2 & \text{Envelope (pseudorotating, minimal strain)} \\
\text{Cyclohexane (}\ce{C6H12}\text{)} & 0 & 0.0 & \text{Chair (all }109.5^\circ\text{, all perfectly staggered)} \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-26-1-b3',
          heading: String.raw`3. Chair Cyclohexane Equilibria, $A$-Values, and the Anomeric Effect`,
          bodyTex: String.raw`In **chair cyclohexane**, six bonds point straight up/down (**axial**) and six radiate outward around the equator (**equatorial**). At room temperature, rapid **ring flipping** ($\Delta G^\ddagger \approx 45\;\mathrm{kJ\cdot mol^{-1}}$, passing through the high-energy half-chair and twist-boat intermediates at $+23\;\mathrm{kJ\cdot mol^{-1}}$) converts **every axial bond into an equatorial bond** (and vice versa) while keeping **up/down ($\mathit{cis}/\mathit{trans}$) face stereochemistry strictly invariant**.

An axial substituent suffers two gauche-like **$1,3$-diaxial steric clashes** with the two axial hydrogens on the same face. The resulting free-energy preference for the equatorial conformer defines the substituent's **$A$-value** ($\Delta G^\circ_{\mathrm{ax}\to\mathrm{eq}} = -A$):
$$\dfrac{[\text{equatorial}]}{[\text{axial}]} = K = \exp\!\left(\dfrac{A}{RT}\right)$$
Benchmark $A$-values at $298\;\mathrm{K}$: $\ce{-F}\;(0.6)$, $\ce{-CN}\;(0.8)$, $\ce{-Cl}\;(2.1)$, $\ce{-OCH3}\;(2.5)$, $\ce{-OH}\;(3.8)$, $\ce{-CH3}\;(7.3)$, $\ce{-CH2CH3}\;(7.5)$, $\ce{-CH(CH3)2}\;(9.2)$, $\ce{-C6H5}\;(12.1)$, and $\ce{-C(CH3)3}\;(21.0\;\mathrm{kJ\cdot mol^{-1}}$, acting as a conformational anchor locking $t$-butyl equatorial).

**The Stereoelectronic Anomeric Effect:** In tetrahydropyrans and pyranose carbohydrates (such as $\mathrm{D}$-glucose glycosides), an electronegative substituent $\ce{X}$ ($\ce{-OR}$, $\ce{-Cl}$, $\ce{-OAc}$) at $\mathrm{C1}$ unexpectedly **prefers the axial ($\alpha$) position** over the sterically less crowded equatorial ($\beta$) position. Only in the **axial** conformer is the low-lying $\sigma^*_{\ce{C-X}}$ antibonding orbital aligned **antiperiplanar ($180^\circ$)** to a nonbonding lone pair $n_{\mathrm{O}}$ on the ring oxygen, enabling strong **$n_{\mathrm{O}} \to \sigma^*_{\ce{C-X}}$ hyperconjugative delocalization** (and simultaneously minimizing opposing $\ce{C-O}$ / $\ce{C-X}$ dipole repulsion).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-1-ex1',
          number: '26.1.1',
          title: String.raw`Systematic IUPAC Naming of Branched Alkanes and Haloalkanes`,
          promptTex: String.raw`Write the systematic IUPAC name for: (a) $\ce{(CH3)2CH-CH2-CH(CH2CH3)-CH(CH3)2}$, and (b) a cyclohexane ring carrying a bromo group at $\mathrm{C1}$, a methyl group at $\mathrm{C2}$, and an ethyl group at $\mathrm{C4}$ (give the lowest-locant numbering and full name).`,
          stepsNote: String.raw`Always search every possible path for the longest carbon chain (never assume it is written horizontally), then break locant ties alphabetically.`,
          solutionTex: String.raw`(a) Tracing the longest continuous chain yields **$6$ carbons (hexane)** starting from either isopropyl end:
- Chain: $\ce{CH3-CH(CH3)-CH(CH2CH3)-CH2-CH(CH3)-CH3}$.
- Numbering left-to-right gives substituents at $2, 3, 5$ ($3$-ethyl-$2,5$-dimethylhexane).
- Numbering right-to-left gives substituents at $2, 4, 5$. Since $3 < 4$ at the first point of difference, left-to-right numbering is selected.
- **IUPAC name:** **$3$-ethyl-$2,5$-dimethylhexane** (**ethyl** precedes **methyl** alphabetically, ignoring **di-**).

(b) Numbering around the cyclohexane ring to minimize the locant set $\{1, 2, 4\}$:
- Putting $\ce{-Br}$ at $1$, $\ce{-CH3}$ at $2$, and $\ce{-CH2CH3}$ at $4$ gives $\{1, 2, 4\}$ (reversing from $\ce{-CH3}$ gives $1$-methyl-$2$-bromo-$5$-ethyl $= \{1, 2, 5\}$, worse; starting from ethyl gives $\{1, 3, 4\}$, worse).
- **IUPAC name:** **$1$-bromo-$4$-ethyl-$2$-methylcyclohexane** (alphabetical order: bromo, ethyl, methyl).`,
        },
        {
          id: 'chem-26-1-ex2',
          number: '26.1.2',
          title: String.raw`Chair Equilibrium of $\mathit{cis}$- vs. $\mathit{trans}$-$1$-$\mathit{tert}$-Butyl-$4$-methylcyclohexane`,
          promptTex: String.raw`Using $A(\ce{CH3}) = 7.3\;\mathrm{kJ\cdot mol^{-1}}$ and $A(t\text{-Bu}) = 21.0\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$ ($RT = 2.479\;\mathrm{kJ\cdot mol^{-1}}$), determine the major chair conformer, $\Delta G^\circ$, and exact equilibrium ratio $K$ for (a) $\mathit{trans}$- and (b) $\mathit{cis}$-$1$-$\mathit{tert}$-butyl-$4$-methylcyclohexane.`,
          stepsNote: String.raw`In a $1,4$-disubstituted cyclohexane, $\mathit{trans}$ is either $(\mathrm{eq, eq})$ or $(\mathrm{ax, ax})$, whereas $\mathit{cis}$ is always $(\mathrm{eq, ax})$ or $(\mathrm{ax, eq})$.`,
          solutionTex: String.raw`(a) **$\mathit{trans}$-$1,4$:** One chair places **both** substituents equatorial ($\mathrm{eq, eq}$, strain $= 0$) while the flipped chair forces both axial ($\mathrm{ax, ax}$, strain $= 21.0 + 7.3 = 28.3\;\mathrm{kJ\cdot mol^{-1}}$):
$$\Delta G^\circ_{\mathrm{ax,ax}\to\mathrm{eq,eq}} = -28.3\;\mathrm{kJ\cdot mol^{-1}}, \qquad K = \exp\!\left(\dfrac{28.3}{2.479}\right) = 9.08 \times 10^4 \quad (> 99.99\%\;\mathrm{eq, eq})$$

(b) **$\mathit{cis}$-$1,4$:** One group must be axial in each chair. Placing $t$-Bu equatorial and $\ce{CH3}$ axial costs $7.3\;\mathrm{kJ\cdot mol^{-1}}$, whereas flipping puts $t$-Bu axial ($21.0\;\mathrm{kJ\cdot mol^{-1}}$):
$$\Delta G^\circ = 7.3 - 21.0 = -13.7\;\mathrm{kJ\cdot mol^{-1}}, \qquad K = \exp\!\left(\dfrac{13.7}{2.479}\right) = 251 : 1$$
Thus **$99.6\%$** of $\mathit{cis}$-$1$-$\mathit{tert}$-butyl-$4$-methylcyclohexane sits in the $t$-Bu(eq)/$\ce{CH3}$(ax) chair.`,
        },
        {
          id: 'chem-26-1-ex3',
          number: '26.1.3',
          title: String.raw`Quantifying the Anomeric Effect in $2$-Methoxytetrahydropyran`,
          promptTex: String.raw`In nonpolar $\ce{CCl4}$ at $298.15\;\mathrm{K}$, $2$-methoxytetrahydropyran experiences a steric $1,3$-diaxial penalty of $A(\ce{-OCH3}) = +2.5\;\mathrm{kJ\cdot mol^{-1}}$ in the axial conformer, but gains $-5.9\;\mathrm{kJ\cdot mol^{-1}}$ of stereoelectronic $n_{\mathrm{O}} \to \sigma^*_{\ce{C-O}}$ **anomeric stabilization** when axial. Compute the net $\Delta G^\circ_{\mathrm{eq}\to\mathrm{ax}}$, equilibrium constant $K_{\mathrm{ax}/\mathrm{eq}}$, and percentage of axial conformer.`,
          stepsNote: String.raw`Sum the steric penalty ($+$) and stereoelectronic anomeric stabilization ($-$) to find net $\Delta G^\circ_{\mathrm{eq}\to\mathrm{ax}}$.`,
          solutionTex: String.raw`Net free-energy change going from equatorial to axial:
$$\Delta G^\circ_{\mathrm{eq}\to\mathrm{ax}} = +2.5 - 5.9 = -3.4\;\mathrm{kJ\cdot mol^{-1}}$$
Equilibrium constant favoring the axial conformer at $298.15\;\mathrm{K}$ ($RT = 2.479\;\mathrm{kJ\cdot mol^{-1}}$):
$$K_{\mathrm{ax}/\mathrm{eq}} = \exp\!\left(\dfrac{-\Delta G^\circ}{RT}\right) = \exp\!\left(\dfrac{3.4}{2.479}\right) = 3.94$$
Percentage in the axial conformer:
$$\%\;\text{axial} = \dfrac{K}{1 + K} \times 100\% = \dfrac{3.94}{4.94} \times 100\% = 79.8\% \quad (\text{vs. } 20.2\%\;\text{equatorial})$$
Even though steric factors favor the equatorial conformer, the $n_{\mathrm{O}} \to \sigma^*_{\ce{C-O}}$ anomeric effect shifts the equilibrium nearly $4:1$ toward the axial anomer.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-1-pp1',
          number: '26.1.1',
          title: String.raw`Classifying Disubstituted Cyclohexanes as $(\mathrm{eq, eq})$ vs. $(\mathrm{eq, ax})$`,
          difficulty: 'Foundational',
          promptTex: String.raw`For each disubstituted cyclohexane, determine whether a chair conformer exists in which **both** substituents sit equatorial simultaneously: (a) $\mathit{cis}$-$1,2$-dimethylcyclohexane, (b) $\mathit{trans}$-$1,2$-dimethylcyclohexane, (c) $\mathit{cis}$-$1,3$-dimethylcyclohexane, and (d) $\mathit{trans}$-$1,3$-dimethylcyclohexane.`,
          hintTex: String.raw`Alternate "up" positions around the chair: $\mathrm{C1}$(up = ax), $\mathrm{C2}$(up = eq), $\mathrm{C3}$(up = ax), $\mathrm{C4}$(up = eq).`,
          solutionTex: String.raw`- (a) $\mathit{cis}$-$1,2$: always $(\mathrm{ax, eq})$ (cannot be di-equatorial).
- (b) $\mathit{trans}$-$1,2$: **can be $(\mathrm{eq, eq})$** (lowest energy).
- (c) $\mathit{cis}$-$1,3$: **can be $(\mathrm{eq, eq})$** (lowest energy).
- (d) $\mathit{trans}$-$1,3$: always $(\mathrm{ax, eq})$ (cannot be di-equatorial).`,
        },
        {
          id: 'chem-26-1-pp2',
          number: '26.1.2',
          title: String.raw`Why Cyclopropane Reacts with $\ce{Br2}$ Like an Alkene While Cyclohexane Does Not`,
          difficulty: 'Standard',
          promptTex: String.raw`Cyclopropane ($\ce{C3H6}$, total ring strain $115\;\mathrm{kJ\cdot mol^{-1}}$) undergoes ring-opening bromination ($\ce{C3H6 + Br2 -> BrCH2CH2CH2Br}$) under mild conditions, whereas cyclohexane is completely inert. Explain this reactivity gap using orbital hybridization and strain release.`,
          hintTex: String.raw`Consider the $60^\circ$ internuclear angle in cyclopropane, which forces poor off-axis overlap ("banana bonds" with elevated $p$-character) and releases $115\;\mathrm{kJ\cdot mol^{-1}}$ upon ring opening.`,
          solutionTex: String.raw`Forced into a $60^\circ$ equilateral triangle, cyclopropane's $\ce{C-C}$ bonds adopt high $p$-character ($\sim sp^5$ bent "banana" orbitals) with weak off-axis overlap reminiscent of a $\pi$ bond. Opening the ring releases $115\;\mathrm{kJ\cdot mol^{-1}}$ of angle and torsional strain, providing a substantial thermodynamic driving force absent in strain-free chair cyclohexane ($0\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-26-1-pp3',
          number: '26.1.3',
          title: String.raw`Boltzmann Population Derivation of Anti vs. Doubly-Degenerate Gauche Butane`,
          difficulty: 'Derivation',
          promptTex: String.raw`In $n$-butane, the anti conformer sits at $E_{\mathrm{anti}} = 0$ (degeneracy $g_{\mathrm{anti}} = 1$) while two mirror-image gauche conformers sit at $E_{\mathrm{gauche}} = +\Delta E = +3.8\;\mathrm{kJ\cdot mol^{-1}}$ (degeneracy $g_{\mathrm{gauche}} = 2$). Using the Boltzmann partition function $Z = \sum_i g_i e^{-E_i / RT}$, derive expressions for the mole fractions $x_{\mathrm{anti}}$ and $x_{\mathrm{gauche}}$, and evaluate both at $298.15\;\mathrm{K}$ ($RT = 2.479\;\mathrm{kJ\cdot mol^{-1}}$).`,
          hintTex: String.raw`Write $Z = 1 + 2 e^{-\Delta E / RT}$ and divide each state's statistical weight by $Z$.`,
          solutionTex: String.raw`The conformational partition function across the three staggered minima is:
$$Z = 1 + 2 e^{-\Delta E / RT} \implies x_{\mathrm{anti}} = \dfrac{1}{1 + 2 e^{-\Delta E / RT}}, \qquad x_{\mathrm{gauche}} = \dfrac{2 e^{-\Delta E / RT}}{1 + 2 e^{-\Delta E / RT}}$$
Evaluating $e^{-3.8 / 2.479} = e^{-1.533} = 0.2159$ at $298.15\;\mathrm{K}$:
$$Z = 1 + 2(0.2159) = 1.4318$$
$$x_{\mathrm{anti}} = \dfrac{1}{1.4318} = 0.698\;(69.8\%), \qquad x_{\mathrm{gauche}} = \dfrac{0.4318}{1.4318} = 0.302\;(30.2\%,\;15.1\%\text{ each})$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Chair Cyclohexane Conformational Equilibrium',
          formulaTex: String.raw`\Delta G^\circ_{\mathrm{ax}\to\mathrm{eq}} = -A, \qquad K = \dfrac{[\text{equatorial}]}{[\text{axial}]} = \exp\!\left(\dfrac{A}{RT}\right)`,
          conditionNote: String.raw`For disubstituted rings, sum the $A$-values of all axial groups in each chair and take $\Delta G^\circ = \sum A_{\mathrm{chair\,2}} - \sum A_{\mathrm{chair\,1}}$.`,
        },
        {
          name: 'Boltzmann Conformational Fraction',
          formulaTex: String.raw`x_i = \dfrac{g_i e^{-E_i / RT}}{\sum_j g_j e^{-E_j / RT}}`,
          conditionNote: String.raw`Include statistical degeneracy $g_i$ (e.g., $g = 2$ for the two equivalent $\pm 60^\circ$ gauche conformers of butane).`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing **$\mathit{cis}/\mathit{trans}$** (same/opposite face of the ring, strictly invariant during ring flipping) with **axial/equatorial** (which invert completely on every chair flip).`,
        String.raw`Assuming $\mathit{trans}$ disubstituted cyclohexanes can always be di-equatorial; $\mathit{trans}$-$1,2$ and $\mathit{trans}$-$1,4$ can be $(\mathrm{eq, eq})$, whereas for $1,3$ substitution it is **$\mathit{cis}$-$1,3$** that achieves $(\mathrm{eq, eq})$.`,
        String.raw`Forgetting the $g = 2$ statistical degeneracy of the two enantiomeric gauche wells ($+60^\circ$ and $-60^\circ$) when computing butane's equilibrium population.`,
      ],
    },
    {
      id: 'chem-26-2',
      chapterNumber: 26,
      sectionCode: '26.2',
      title: String.raw`Stereochemistry: Chirality, CIP $(R)/(S)$ & $(E)/(Z)$ Configurations, Meso Compounds, and Optical Purity`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-10-5', 'chem-26-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Symmetry Explorer',
          context: String.raw`Inspect tetrahedral chirality and test $3\mathrm{D}$ molecules for mirror planes $\sigma$ and inversion centers $i$.`,
        },
      ],
      visualId: 'chem-organic-stereochemistry',
      learningObjectives: [
        String.raw`Diagnose molecular **chirality** by testing for improper rotation axes ($S_n$, including $\sigma$ and $i$), and distinguish **enantiomers**, **diastereomers**, **meso compounds**, and **atropisomers**.`,
        String.raw`Assign exact **Cahn-Ingold-Prelog (CIP) $(R)/(S)$** absolute configurations at chiral centers (including Fischer projections and multiple-bond phantom-atom rules) and **$(E)/(Z)$** descriptors across alkenes.`,
        String.raw`Calculate **specific rotation** ($[\alpha]_\lambda^T = \dfrac{\alpha_{\mathrm{obs}}}{c\,\ell}$), **enantiomeric excess ($\mathrm{ee}$)**, and **enantiomeric ratio ($\mathrm{er}$)** from polarimetry data.`,
      ],
      overviewTex: String.raw`Identical molecular connectivity can produce distinct three-dimensional **stereoisomers** whose biological effects diverge dramatically: $(R)$-carvone smells of spearmint while $(S)$-carvone smells of caraway, and chiral drugs bind stereoselectively to chiral enzyme active sites. Applying symmetry tests, **Cahn-Ingold-Prelog (CIP)** $(R)/(S)$ and $(E)/(Z)$ priority rules, and polarimetric **enantiomeric excess** analysis gives an exact language for $3\mathrm{D}$ organic structure.`,
      lectureBlocks: [
        {
          id: 'chem-26-2-b1',
          heading: String.raw`1. Chirality, Stereoisomer Taxonomy, Meso Symmetry, and Axial Chirality`,
          bodyTex: String.raw`A molecule is **chiral** (non-superimposable on its mirror image) if and only if it lacks **every improper rotation axis $S_n$**, most commonly an internal **mirror plane ($\sigma \equiv S_1$)** or **inversion center ($i \equiv S_2$)**.
- **Enantiomers:** Non-superimposable mirror images (every stereocenter inverted: $(2R, 3R)$ vs. $(2S, 3S)$). They share identical boiling points, melting points, solubilities, and NMR/IR spectra in achiral media, differing only in **opposite optical rotation signs ($+$ vs. $-$)** and interactions with other chiral environments.
- **Diastereomers:** Stereoisomers that are **not** mirror images (e.g., $(2R, 3R)$ vs. $(2R, 3S)$, or $\mathit{cis}/\mathit{trans}$ alkenes). They have **different physical properties** and are readily separated by crystallization or chromatography.
- **Meso Compounds:** Molecules containing **two or more stereocenters** that are nonetheless **achiral** (optically inactive, $[\alpha] = 0^\circ$) because an internal mirror plane $\sigma$ or inversion center $i$ maps one half onto the other (classic example: $(2R, 3S)$-tartaric acid, reducing the $2^2 = 4$ maximum stereoisomers down to $3$).
- **Axial Chirality (Atropisomers & Allenes):** Chirality does not strictly require a tetrahedral stereocenter. Substituted allenes ($\ce{R^1R^2C=C=CR^1R^2}$) and sterically locked biaryls like **$\mathrm{BINAP}$** (hindered rotation about the aryl-aryl bond) lack any $S_n$ axis and resolve into stable chiral enantiomers.`,
        },
        {
          id: 'chem-26-2-b2',
          heading: String.raw`2. Cahn-Ingold-Prelog (CIP) Priority Rules, $(R)/(S)$, Fischer Projections, and $(E)/(Z)$`,
          bodyTex: String.raw`**CIP Priority Ranking ($1 = \text{highest}$ to $4 = \text{lowest}$):**
1. Compare the **atomic number $Z$** of the atoms directly bonded to the stereocenter ($\ce{I} > \ce{Br} > \ce{Cl} > \ce{S} > \ce{P} > \ce{F} > \ce{O} > \ce{N} > \ce{C} > \ce{H} > \text{lone pair}$). For isotopes of the same element, higher **mass number $A$** wins ($\ce{^3H} > \ce{^2H} > \ce{^1H}$).
2. **Tie-breaker:** Move outward one bond at a time, comparing the lists of attached atoms in decreasing-$Z$ order at the **first point of difference** (e.g., $\ce{-CH2OH} = (\mathrm{O, H, H})$ takes priority over $\ce{-CH(CH3)2} = (\mathrm{C, C, H})$ because $\mathrm{O} > \mathrm{C}$ at the first atom).
3. **Multiple-bond phantom atoms:** Treat $\ce{C=O}$ as carbon bonded to **two** oxygens $(\mathrm{O, O})$, and $\ce{C#N}$ as carbon bonded to **three** nitrogens $(\mathrm{N, N, N})$, where duplicate "phantom" atoms carry zero further substituents.

**Reading $(R)/(S)$ and $(E)/(Z)$:**
- **Tetrahedral $(R)/(S)$:** Place lowest priority ($4$) pointing **away (dashed)** and trace $1 \to 2 \to 3$: **clockwise $= (R)$** (*rectus*), **counterclockwise $= (S)$** (*sinister*). If group $4$ is **wedged (forward)**, simply reverse the reading.
- **Fischer Projections:** Horizontal arms project **toward you (wedges)** and vertical arms project **away from you (dashes)**. Rotating a Fischer projection by **$180^\circ$** in the plane preserves configuration; rotating by **$90^\circ$** or swapping any single pair of groups **inverts** $(R) \leftrightarrow (S)$.
- **Alkene $(E)/(Z)$:** Rank the two substituents on each $\ce{C=C}$ carbon independently by CIP priority. If the two priority-$1$ groups lie on the **same side**, assign **$(Z)$** (*zusammen*); if on **opposite sides**, assign **$(E)$** (*entgegen*).`,
        },
        {
          id: 'chem-26-2-b3',
          heading: String.raw`3. Polarimetry, Specific Rotation, Enantiomeric Excess, and Chiral Resolution`,
          bodyTex: String.raw`A pure chiral sample rotates plane-polarized light by an observed angle $\alpha_{\mathrm{obs}}$ governed by **Biot's law**:
$$[\alpha]_\lambda^T = \dfrac{\alpha_{\mathrm{obs}}}{c\,\ell}$$
where $[\alpha]_\lambda^T$ is the **specific rotation** (at temperature $T$ and wavelength $\lambda$, typically the sodium $\mathrm{D}$-line at $589\;\mathrm{nm}$), $c$ is concentration in **$\mathrm{g\cdot mL^{-1}}$**, and $\ell$ is polarimeter cell path length in **decimeters ($\mathrm{dm} = 10\;\mathrm{cm}$)**. Crucially, **$(R)/(S)$ configuration has no universal correlation with $(+)$ (dextrorotatory) or $(-)$ (levorotatory)** sign.

A $50:50$ **racemic mixture (racemate)** exhibits $[\alpha]_{\mathrm{obs}} = 0^\circ$ because equal-and-opposite rotations cancel completely. For a scalemic (enantiomerically enriched) mixture, **enantiomeric excess ($\mathrm{ee}$)** equals **optical purity**:
$$\%\;\mathrm{ee} = \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|} \times 100\% = |\%R - \%S|, \qquad \%_{\mathrm{major}} = \dfrac{100 + \%\;\mathrm{ee}}{2}, \qquad \%_{\mathrm{minor}} = \dfrac{100 - \%\;\mathrm{ee}}{2}$$
**Chiral Resolution:** Separating a racemic carboxylic acid $(\pm)\text{-}\ce{RCOOH}$ uses a single enantiomer of a chiral base (e.g., $(-)$-brucine) to form **two diastereomeric salts** ($[(+),\;(-)]$ and $[(-),\;(-)]$) that have different solubilities and separate cleanly by fractional crystallization before acidifying back to pure enantiomers.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-2-ex1',
          number: '26.2.1',
          title: String.raw`CIP $(R)/(S)$ Assignment of Lactic Acid and Meso Symmetry of Tartaric Acid`,
          promptTex: String.raw`(a) Assign $(R)/(S)$ to lactic acid, $\ce{CH3-CH(OH)-COOH}$, drawn with $\ce{-OH}$ wedged (right), $\ce{-H}$ dashed (back), $\ce{-COOH}$ up, and $\ce{-CH3}$ down-left. (b) Sketch the three stereoisomers of tartaric acid, $\ce{HOOC-CH(OH)-CH(OH)-COOH}$, and prove why $(2R, 3S)$-tartaric acid is optically inactive.`,
          stepsNote: String.raw`Expand $\ce{-COOH}$ as $\mathrm{C(O, O, O)}$ vs. $\ce{-CH3}$ as $\mathrm{C(H, H, H)}$.`,
          solutionTex: String.raw`(a) CIP priorities around the chiral carbon:
1. $\ce{-OH}$ ($\mathrm{O},\;Z = 8$) $\implies$ priority **$1$**
2. $\ce{-COOH}$ ($\mathrm{C}$ bonded to $(\mathrm{O, O, O})$) $\implies$ priority **$2$**
3. $\ce{-CH3}$ ($\mathrm{C}$ bonded to $(\mathrm{H, H, H})$) $\implies$ priority **$3$**
4. $\ce{-H}$ ($Z = 1$, already dashed away) $\implies$ priority **$4$**

Tracing $1\;(\text{right}) \to 2\;(\text{up}) \to 3\;(\text{down-left})$ moves **counterclockwise $\implies (S)$-lactic acid** (experimentally $(+)$-lactic acid in muscle tissue).

(b) Tartaric acid has $n = 2$ identically substituted stereocenters:
- $(2R, 3R)$-tartaric acid ($[\alpha]_D = +12.0^\circ$) and $(2S, 3S)$-tartaric acid ($[\alpha]_D = -12.0^\circ$): chiral **enantiomeric pair**.
- $(2R, 3S)$-tartaric acid (identical to $(2S, 3R)$ by a $180^\circ$ rotation): possesses an internal mirror plane $\sigma$ bisecting the $\ce{C2-C3}$ bond in the eclipsed conformation (and an inversion center $i$ in the *anti* conformation) $\implies$ **achiral *meso* compound** ($[\alpha]_D = 0^\circ$).`,
        },
        {
          id: 'chem-26-2-ex2',
          number: '26.2.2',
          title: String.raw`Polarimetry (Biot's Law) and Enantiomeric Excess of Carvone`,
          promptTex: String.raw`Pure $(R)$-carvone has $[\alpha]_D^{20} = -62.0^\circ$. (a) What observed rotation $\alpha_{\mathrm{obs}}$ is measured for a pure $(R)$-carvone solution of $c = 0.150\;\mathrm{g\cdot mL^{-1}}$ in a $20.0\;\mathrm{cm}$ polarimeter tube? (b) A synthetic carvone batch gives $[\alpha]_{\mathrm{obs}} = -49.6^\circ$. Compute the $\%\;\mathrm{ee}$ and the exact percentages of $(R)$- and $(S)$-carvone.`,
          stepsNote: String.raw`Convert path length $20.0\;\mathrm{cm}$ to **decimeters** ($\ell = 2.00\;\mathrm{dm}$) before applying Biot's law.`,
          solutionTex: String.raw`(a) With $\ell = 20.0\;\mathrm{cm} = 2.00\;\mathrm{dm}$:
$$\alpha_{\mathrm{obs}} = [\alpha]_D^{20}\,c\,\ell = (-62.0^\circ)(0.150)(2.00) = -18.6^\circ$$

(b) Since the sign matches $(-)$, $(R)$-carvone is the major enantiomer:
$$\%\;\mathrm{ee} = \dfrac{|-49.6^\circ|}{|-62.0^\circ|} \times 100\% = 80.0\%$$
Computing exact enantiomer percentages:
$$\%(R) = \dfrac{100 + 80.0}{2} = 90.0\%, \qquad \%(S) = \dfrac{100 - 80.0}{2} = 10.0\% \quad (\mathrm{er} = 90 : 10)$$`,
        },
        {
          id: 'chem-26-2-ex3',
          number: '26.2.3',
          title: String.raw`CIP $(E)/(Z)$ Assignment Using Multiple-Bond Phantom-Atom Rules`,
          promptTex: String.raw`Assign $(E)$ or $(Z)$ to the alkene bearing $\ce{-CHO}$ and $\ce{-CH2OH}$ on $\mathrm{C1}$, and $\ce{-CH=CH2}$ and $\ce{-CH(CH3)2}$ on $\mathrm{C2}$, where $\ce{-CHO}$ and $\ce{-CH(CH3)2}$ lie on the **same side** of the $\ce{C=C}$ double bond.`,
          stepsNote: String.raw`Expand $\ce{-CHO}$ as $\mathrm{C(O, O, H)}$ vs. $\ce{-CH2OH}$ as $\mathrm{C(O, H, H)}$, and $\ce{-CH=CH2}$ as $\mathrm{C(C, C, H)}$ vs. $\ce{-CH(CH3)2}$ as $\mathrm{C(C, C, H)}$ (requiring evaluation of the second sphere).`,
          solutionTex: String.raw`1. **On $\mathrm{C1}$ ($\ce{-CHO}$ vs. $\ce{-CH2OH}$):**
   - $\ce{-CHO}$: $\mathrm{C}$ bonded to $(\mathrm{O, O, H})$
   - $\ce{-CH2OH}$: $\mathrm{C}$ bonded to $(\mathrm{O, H, H})$
   - At the second atom, $\mathrm{O} > \mathrm{H} \implies$ **$\ce{-CHO}$ is priority $1$**.

2. **On $\mathrm{C2}$ ($\ce{-CH=CH2}$ vs. $\ce{-CH(CH3)2}$):**
   - First-shell lists tie: both $\ce{-CH=CH2}$ and $\ce{-CH(CH3)2}$ bond their first carbon to $(\mathrm{C, C, H})$.
   - Step to the second shell: in $\ce{-CH=CH2}$, the real terminal $\ce{=CH2}$ carbon bonds to $(\mathrm{C_{\text{phantom}}, H, H})$, whereas in $\ce{-CH(CH3)2}$ each methyl carbon bonds only to $(\mathrm{H, H, H})$.
   - Comparing $(\mathrm{C, H, H})$ vs. $(\mathrm{H, H, H})$, $\mathrm{C} > \mathrm{H} \implies$ **$\ce{-CH=CH2}$ is priority $1$**.

3. **Conclusion:** Because priority-$1$ $\ce{-CHO}$ lies on the same side as priority-$2$ $\ce{-CH(CH3)2}$, the two priority-$1$ groups ($\ce{-CHO}$ and $\ce{-CH=CH2}$) lie on **opposite sides** $\implies$ **$(E)$ configuration**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-2-pp1',
          number: '26.2.1',
          title: String.raw`Identifying $(E)/(Z)$ and Isotopic CIP Priority`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Assign $(E)$ or $(Z)$ to $1$-bromo-$1$-chloro-$2$-methylbut-$1$-ene when $\ce{-Br}$ and $\ce{-CH2CH3}$ sit on the same side of the double bond. (b) Rank the four substituents around chiral $\ce{CH(D)(CH3)(CH2CH3)}$ by CIP priority ($\mathrm{D} = \ce{^2H}$).`,
          hintTex: String.raw`Compare $Z$ first ($\ce{Br} > \ce{Cl}$), then chain carbon substitution ($\ce{-CH2CH3}$ vs. $\ce{-CH3}$), and mass number $A$ for isotopes ($\ce{D} > \ce{H}$).`,
          solutionTex: String.raw`- (a) Priority $1$ on $\mathrm{C1}$ is $\ce{-Br}$ ($Z = 35 > 17$); priority $1$ on $\mathrm{C2}$ is $\ce{-CH2CH3}$ ($\mathrm{C(C, H, H)} > \mathrm{C(H, H, H)}$). Both priority-$1$ groups are on the same side $\implies$ **$(Z)$**.
- (b) $1 = \ce{-CH2CH3} > 2 = \ce{-CH3} > 3 = \ce{-D} > 4 = \ce{-H}$.`,
        },
        {
          id: 'chem-26-2-pp2',
          number: '26.2.2',
          title: String.raw`Counting Stereoisomers of $2,3$-Dibromobutane vs. $2,3$-Dibromopentane`,
          difficulty: 'Standard',
          promptTex: String.raw`Explain why $2,3$-dibromopentane has **$4$** stereoisomers (two pairs of enantiomers) whereas $2,3$-dibromobutane has only **$3$** stereoisomers (one pair of enantiomers plus one meso compound).`,
          hintTex: String.raw`Test whether an internal mirror plane can map $\mathrm{C2}$ onto $\mathrm{C3}$ in each molecule.`,
          solutionTex: String.raw`In $2,3$-dibromobutane, $\mathrm{C2}$ and $\mathrm{C3}$ carry identical substituent sets ($\ce{-H, -Br, -CH3}$), so $(2R, 3S)$ and $(2S, 3R)$ are identical superimposable **meso** isomers possessing an internal mirror plane $\sigma$, leaving $3$ stereoisomers total. In $2,3$-dibromopentane, $\mathrm{C2}$ carries $\ce{-CH3}$ while $\mathrm{C3}$ carries $\ce{-CH2CH3}$, destroying any internal mirror plane and yielding all $2^2 = 4$ distinct chiral stereoisomers.`,
        },
        {
          id: 'chem-26-2-pp3',
          number: '26.2.3',
          title: String.raw`Deriving Exact Enantiomer Percentages from Polarimetric $\%\;\mathrm{ee}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`A chiral mixture of $(R)$ and $(S)$ enantiomers has mole fractions $x_R + x_S = 1$ (with $x_R \ge x_S$) and specific rotations $+[\alpha]_{\mathrm{pure}}$ and $-[\alpha]_{\mathrm{pure}}$. Starting from linear additivity $[\alpha]_{\mathrm{obs}} = x_R (+[\alpha]_{\mathrm{pure}}) + x_S (-[\alpha]_{\mathrm{pure}})$, prove that $\%\;\mathrm{ee} = \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|} \times 100\% = \%R - \%S$, and derive $\%R = \dfrac{100 + \%\;\mathrm{ee}}{2}$ and $\%S = \dfrac{100 - \%\;\mathrm{ee}}{2}$.`,
          hintTex: String.raw`Factor out $[\alpha]_{\mathrm{pure}}$, then solve the $2 \times 2$ linear system $\%R + \%S = 100$ and $\%R - \%S = \%\;\mathrm{ee}$.`,
          solutionTex: String.raw`From linear optical additivity:
$$[\alpha]_{\mathrm{obs}} = (x_R - x_S)\,[\alpha]_{\mathrm{pure}} \implies \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|} = x_R - x_S$$
Multiplying by $100\%$ defines enantiomeric excess:
$$\%\;\mathrm{ee} = \%R - \%S$$
Adding and subtracting $\%R + \%S = 100$ and $\%R - \%S = \%\;\mathrm{ee}$ yields:
$$2\,\%R = 100 + \%\;\mathrm{ee} \implies \%R = \dfrac{100 + \%\;\mathrm{ee}}{2}, \qquad \%S = \dfrac{100 - \%\;\mathrm{ee}}{2}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Biot Polarimetry Law',
          formulaTex: String.raw`[\alpha]_\lambda^T = \dfrac{\alpha_{\mathrm{obs}}}{c\,\ell}`,
          conditionNote: String.raw`Concentration $c$ must be in $\mathrm{g\cdot mL^{-1}}$ and path length $\ell$ in decimeters ($\mathrm{dm} = 10\;\mathrm{cm}$).`,
        },
        {
          name: 'Enantiomeric Excess & Composition',
          formulaTex: String.raw`\%\;\mathrm{ee} = \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|} \times 100\% = |\%R - \%S|, \qquad \%_{\mathrm{major}} = \dfrac{100 + \%\;\mathrm{ee}}{2}`,
          conditionNote: String.raw`An $80\%\;\mathrm{ee}$ sample is a $90 : 10$ enantiomeric mixture (not $80 : 20$).`,
        },
      ],
      commonMistakes: [
        String.raw`Interpreting $80\%\;\mathrm{ee}$ as an $80 : 20$ mixture; $80\% - 20\% = 60\%\;\mathrm{ee}$, whereas $80\%\;\mathrm{ee}$ is $90 : 10$.`,
        String.raw`Assuming $(R)$ always means $(+)$ rotation or $(S)$ always means $(-)$ rotation; $(R)/(S)$ is a structural CIP label whereas $(+)/(-)$ is an experimental polarimeter sign.`,
        String.raw`Forgetting to convert polarimeter tube length from $\mathrm{cm}$ to $\mathrm{dm}$ ($\ell = 10\;\mathrm{cm} = 1.0\;\mathrm{dm}$) in Biot's law, producing a $10$-fold error in $[\alpha]$.`,
      ],
    },
    {
      id: 'chem-26-3',
      chapterNumber: 26,
      sectionCode: '26.3',
      title: String.raw`Alkenes, Alkynes, Degree of Unsaturation, and Organic Functional Groups`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-11-2', 'chem-26-1', 'chem-26-2'],
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Molecular Orbital & Hybridization Explorer',
          context: String.raw`Compare $\sigma$ and $\pi$ bonding frameworks across $sp^3$, $sp^2$, and $sp$ carbon skeletons.`,
        },
      ],
      learningObjectives: [
        String.raw`Compute the **Degree of Unsaturation ($\mathrm{DoU}$ / $\mathrm{IHD}$)** $= C + 1 - \dfrac{H + X - N}{2}$ to deduce total rings plus $\pi$ bonds directly from any organic molecular formula.`,
        String.raw`Quantify alkene stability from **heats of hydrogenation** ($\Delta_{\mathrm{hyd}} H^\circ$), explaining Zaitsev substitution hyperconjugation, $\mathit{trans}/\mathit{cis}$ steric relief, conjugation, and Bredt's rule.`,
        String.raw`Classify all major **organic functional groups** (alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, acyl chlorides, anhydrides, amides, amines, nitriles, arenes) and apply the IUPAC senior-group nomenclature hierarchy.`,
      ],
      overviewTex: String.raw`Replacing carbon-carbon single $\sigma$ bonds with double bonds ($\ce{C=C}$, trigonal planar $sp^2$, $120^\circ$) or triple bonds ($\ce{C#C}$, linear $sp$, $180^\circ$) introduces $\pi$ electron density and locks local geometry. Directly from a molecular formula, the **Degree of Unsaturation** ($\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}$) counts the exact sum of rings and $\pi$ bonds before any Lewis structure is drawn. Pairing $\mathrm{DoU}$ accounting with alkene thermodynamics (**heats of hydrogenation**, $\Delta_{\mathrm{hyd}}H^\circ$) and the systematic **functional-group seniority hierarchy** allows chemists to classify, name, and predict the physical behavior of unsaturated hydrocarbons and polyfunctional organic molecules.`,
      lectureBlocks: [
        {
          id: 'chem-26-3-b1',
          heading: String.raw`1. Degree of Unsaturation ($\mathrm{DoU}$) and Carbon Hybridization Benchmarks`,
          bodyTex: String.raw`A saturated acyclic alkane of $C$ carbons holds $2C + 2$ hydrogens. Every **ring** or **$\pi$ bond** removes exactly $2$ hydrogens, defining the **Degree of Unsaturation ($\mathrm{DoU}$, or Index of Hydrogen Deficiency $\mathrm{IHD}$)**:
$$\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}$$
where $X = \ce{F + Cl + Br + I}$ (monovalent halogens replace $\ce{H}$ $1:1$), divalent $\ce{O}$ and $\ce{S}$ are omitted (they insert into bonds without altering hydrogen count), and trivalent $\ce{N}$ or $\ce{P}$ adds $+1$ hydrogen to a saturated molecule (hence $-N$ inside the subtracted numerator, i.e., $+\dfrac{N}{2}$).
- **Quick structural benchmarks:** alkene $\ce{C=C}$ or carbonyl $\ce{C=O}$ $= 1$; alkyne $\ce{C#C}$ or nitrile $\ce{C#N}$ $= 2$; benzene ring $= 4$ ($1\text{ ring} + 3\;\pi$); naphthalene $= 7$ ($2\text{ rings} + 5\;\pi$).

**Hybridization vs. Geometry & Bond Metrics:** Increasing $s$-character pulls bonding electrons closer to carbon, shortening and strengthening bonds:
- **$sp^3$ ($25\%\;s$, tetrahedral $109.5^\circ$):** $\ce{C-C} = 154\;\mathrm{pm}$ ($347\;\mathrm{kJ\cdot mol^{-1}}$), $\ce{C-H} = 109\;\mathrm{pm}$.
- **$sp^2$ ($33\%\;s$, trigonal planar $120^\circ$):** $\ce{C=C} = 134\;\mathrm{pm}$ ($614\;\mathrm{kJ\cdot mol^{-1}}$), $\ce{C-H} = 108\;\mathrm{pm}$; $\pi$-bond rotation barrier $\approx 260\;\mathrm{kJ\cdot mol^{-1}}$ (restricting rotation and preserving $(E)/(Z)$ stereochemistry).
- **$sp$ ($50\%\;s$, linear $180^\circ$):** $\ce{C#C} = 120\;\mathrm{pm}$ ($839\;\mathrm{kJ\cdot mol^{-1}}$), $\ce{C-H} = 106\;\mathrm{pm}$.`,
        },
        {
          id: 'chem-26-3-b2',
          heading: String.raw`2. Alkene Thermodynamics: Heats of Hydrogenation, Hyperconjugation, and Bredt's Rule`,
          bodyTex: String.raw`Hydrogenating different isomeric alkenes to the **same** alkane product measures their relative thermodynamic stability directly: a **less exothermic** heat of hydrogenation ($\Delta_{\mathrm{hyd}} H^\circ$) signals a **more stable** starting alkene.

$$\begin{array}{lll}
\hline
\textbf{Alkene Isomer (}\ce{C4H8}\textbf{)} & \textbf{Substitution Class} & \Delta_{\mathrm{hyd}} H^\circ\;(\mathrm{kJ\cdot mol^{-1}}) \\
\hline
\text{1-Butene (}\ce{CH2=CHCH2CH3}\text{)} & \text{Monosubstituted} & -126.8 \\
\mathit{cis}\text{-2-Butene} & \text{Disubstituted (}\mathit{cis}\text{)} & -119.7 \\
\mathit{trans}\text{-2-Butene} & \text{Disubstituted (}\mathit{trans}\text{)} & -115.5 \\
\text{2-Methylpropene (isobutylene)} & \text{Gem-disubstituted} & -118.8 \\
\hline
\end{array}$$

**Four Governing Stability Rules:**
1. **Substitution (Zaitsev trend):** $\text{Tetrasubstituted} > \text{tri-} > \text{di-} > \text{mono-} > \text{unsubstituted}$ ($\sim 7\text{ to }10\;\mathrm{kJ\cdot mol^{-1}}$ gained per alkyl group), driven by **hyperconjugation** (delocalization of adjacent $\sigma_{\ce{C-H}}$ bonding electrons into the empty $\pi^*_{\ce{C=C}}$ orbital) plus stronger $sp^2\text{-}sp^3$ $\sigma$ bonds.
2. **Sterics:** **$\mathit{trans}$-alkenes** beat $\mathit{cis}$-alkenes by $\approx 4.2\;\mathrm{kJ\cdot mol^{-1}}$ (for methyl) up to $> 40\;\mathrm{kJ\cdot mol^{-1}}$ (for bulky $t$-butyl).
3. **Conjugation:** Conjugated dienes ($\ce{C=C-C=C}$, e.g., $1,3$-butadiene) gain $\approx 15\;\mathrm{kJ\cdot mol^{-1}}$ over isolated dienes, whereas cumulated allenes ($\ce{C=C=C}$) are less stable.
4. **Bredt's Rule:** A bridgehead carbon in a small bridged bicyclic ring ($< 8$ atoms in the largest bridge-containing ring, e.g., norbornane) cannot host a $\ce{C=C}$ double bond because rigid geometry prevents parallel $p$-orbital overlap.`,
        },
        {
          id: 'chem-26-3-b3',
          heading: String.raw`3. Taxonomy of Organic Functional Groups and IUPAC Seniority Hierarchy`,
          bodyTex: String.raw`Reactivity in organic chemistry is localized at **functional groups**. When a molecule contains multiple functional groups, IUPAC selects the single highest-priority (**senior**) group for the parent suffix and names all lower-priority groups as prefixes:

$$\begin{array}{llll}
\hline
\textbf{Priority / Family} & \textbf{Structure} & \textbf{Suffix (Senior)} & \textbf{Prefix (Junior)} \\
\hline
1.\;\text{Carboxylic acid} & \ce{R-COOH} & \text{-oic acid} & \text{carboxy-} \\
2.\;\text{Ester} & \ce{R-COOR'} & \text{-oate} & \text{alkoxycarbonyl-} \\
3.\;\text{Acyl chloride} & \ce{R-COCl} & \text{-oyl chloride} & \text{chlorocarbonyl-} \\
4.\;\text{Amide} & \ce{R-CONR'2} & \text{-amide} & \text{carbamoyl-} \\
5.\;\text{Nitrile} & \ce{R-C#N} & \text{-nitrile} & \text{cyano-} \\
6.\;\text{Aldehyde} & \ce{R-CHO} & \text{-al} & \text{formyl- / oxo-} \\
7.\;\text{Ketone} & \ce{R-CO-R'} & \text{-one} & \text{oxo-} \\
8.\;\text{Alcohol / Phenol} & \ce{R-OH} & \text{-ol} & \text{hydroxy-} \\
9.\;\text{Thiol} & \ce{R-SH} & \text{-thiol} & \text{sulfanyl- / mercapto-} \\
10.\;\text{Amine} & \ce{R-NH2} & \text{-amine} & \text{amino-} \\
11.\;\text{Alkene / Alkyne} & \ce{C=C}\;/\;\ce{C#C} & \text{-ene / -yne} & \text{alkenyl- / alkynyl-} \\
12.\;\text{Ether / Halide / Nitro} & \ce{-OR},\;\ce{-X},\;\ce{-NO2} & \text{(always prefix)} & \text{alkoxy-, halo-, nitro-} \\
\hline
\end{array}$$

Notice the clear physical-property pattern: **carboxylic acids** form tight H-bonded cyclic dimers (highest boiling points for a given molar mass), followed by **amides** and **alcohols** (H-bond donors + acceptors), then polar **aldehydes/ketones/esters/nitriles** (dipole-dipole), and finally nonpolar **ethers/alkanes**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-3-ex1',
          number: '26.3.1',
          title: String.raw`Degree of Unsaturation and Structural Accounting in Acetaminophen and Caffeine`,
          promptTex: String.raw`Compute the Degree of Unsaturation ($\mathrm{DoU}$) and account for every ring and $\pi$ bond in (a) **acetaminophen** ($\ce{C8H9NO2}$, $N$-$(4$-hydroxyphenyl)acetamide), and (b) **caffeine** ($\ce{C8H10N4O2}$).`,
          stepsNote: String.raw`Apply $\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}$, paying careful attention to the negative sign on $N$ inside the subtracted numerator.`,
          solutionTex: String.raw`(a) **Acetaminophen ($\ce{C8H9NO2}$):**
$$\mathrm{DoU} = 8 + 1 - \dfrac{9 + 0 - 1}{2} = 9 - 4 = 5$$
- Structural accounting: $1$ benzene ring ($\mathrm{DoU} = 4$: $1\text{ ring} + 3\;\pi$) $+$ $1$ amide $\ce{C=O}$ ($\mathrm{DoU} = 1$) $= 5$.

(b) **Caffeine ($\ce{C8H10N4O2}$):**
$$\mathrm{DoU} = 8 + 1 - \dfrac{10 + 0 - 4}{2} = 9 - 3 = 6$$
- Structural accounting: purine bicyclic core ($2$ fused rings) $+$ $2$ amide/urea $\ce{C=O}$ bonds $+$ $1\;\ce{C=C}$ $+$ $1\;\ce{C=N}$ $= 2 + 4 = 6$.`,
        },
        {
          id: 'chem-26-3-ex2',
          number: '26.3.2',
          title: String.raw`Quantifying Substitution, Steric, and Conjugation Stabilization from Heats of Hydrogenation`,
          promptTex: String.raw`Given $\Delta_{\mathrm{hyd}} H^\circ$ values: $1$-butene ($-126.8\;\mathrm{kJ\cdot mol^{-1}}$), $\mathit{cis}$-$2$-butene ($-119.7\;\mathrm{kJ\cdot mol^{-1}}$), $\mathit{trans}$-$2$-butene ($-115.5\;\mathrm{kJ\cdot mol^{-1}}$), and $1,3$-butadiene ($-238.5\;\mathrm{kJ\cdot mol^{-1}}$), calculate (a) the extra stabilization of $\mathit{trans}$-$2$-butene over $\mathit{cis}$-$2$-butene and over $1$-butene, and (b) the **conjugation stabilization energy** of $1,3$-butadiene relative to two isolated monosubstituted $\ce{C=C}$ bonds.`,
          stepsNote: String.raw`All four compounds hydrogenate to $n$-butane, so less negative $\Delta_{\mathrm{hyd}} H^\circ$ means lower ground-state energy (higher stability).`,
          solutionTex: String.raw`(a) Comparing the $\ce{C4H8}$ isomers:
- **$\mathit{trans}$ vs. $\mathit{cis}$-$2$-butene (steric relief):** $119.7 - 115.5 = 4.2\;\mathrm{kJ\cdot mol^{-1}}$ more stable.
- **$\mathit{trans}$-$2$-butene vs. $1$-butene (hyperconjugation + steric relief):** $126.8 - 115.5 = 11.3\;\mathrm{kJ\cdot mol^{-1}}$ more stable.

(b) Two non-interacting monosubstituted double bonds (like $2 \times 1$-butene) would release:
$$\Delta_{\mathrm{hyd}} H^\circ_{\mathrm{isolated}} = 2(-126.8) = -253.6\;\mathrm{kJ\cdot mol^{-1}}$$
Observed $1,3$-butadiene releases only $-238.5\;\mathrm{kJ\cdot mol^{-1}}$, revealing a **conjugation stabilization energy** of:
$$\Delta H_{\mathrm{conj}} = 253.6 - 238.5 = 15.1\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-26-3-ex3',
          number: '26.3.3',
          title: String.raw`Polyfunctional IUPAC Naming Using the Seniority Table`,
          promptTex: String.raw`Assign the systematic IUPAC name to each polyfunctional molecule: (a) $\ce{HO-CH2-CH2-CO-CH3}$, and (b) $\ce{CH3-CH(NH2)-CH2-COOH}$.`,
          stepsNote: String.raw`Identify the single senior functional group from the priority table to set the suffix and numbering end, then convert every junior group into a prefix.`,
          solutionTex: String.raw`(a) **$\ce{HO-CH2-CH2-CO-CH3}$:**
- Functional groups: ketone ($\ce{-CO-}$) and alcohol ($\ce{-OH}$). Ketone takes higher priority than alcohol.
- Number from the end closer to the ketone: $\mathrm{C1} = \ce{CH3}$, $\mathrm{C2} = \ce{C=O}$, $\mathrm{C4} = \ce{CH2OH}$.
- **IUPAC name:** **$4$-hydroxybutan-$2$-one**.

(b) **$\ce{CH3-CH(NH2)-CH2-COOH}$:**
- Functional groups: carboxylic acid ($\ce{-COOH}$) and amine ($\ce{-NH2}$). Carboxylic acid is top priority ($\mathrm{C1}$)!
- The amino group sits at $\mathrm{C3}$ of the $4$-carbon butanoic acid chain.
- **IUPAC name:** **$3$-aminobutanoic acid** (a $\beta$-amino acid).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-3-pp1',
          number: '26.3.1',
          title: String.raw`Degree of Unsaturation of Pharmaceuticals`,
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the Degree of Unsaturation ($\mathrm{DoU}$) for (a) **aspirin** ($\ce{C9H8O4}$), (b) **chloroquine** ($\ce{C18H26ClN3}$), and (c) **cholesterol** ($\ce{C27H46O}$).`,
          hintTex: String.raw`Include $\ce{Cl}$ inside $X$, omit $\ce{O}$, and subtract $N$ inside the fraction.`,
          solutionTex: String.raw`- (a) Aspirin: $\mathrm{DoU} = 9 + 1 - \dfrac{8}{2} = 6$ ($1$ benzene ring $= 4$, plus $2$ carbonyls $= 2$).
- (b) Chloroquine: $\mathrm{DoU} = 18 + 1 - \dfrac{26 + 1 - 3}{2} = 19 - 12 = 7$ (quinoline bicyclic aromatic ring: $2\text{ rings} + 5\;\pi$).
- (c) Cholesterol: $\mathrm{DoU} = 27 + 1 - \dfrac{46}{2} = 5$ ($4$ fused steroid rings $+ 1\;\ce{C=C}$ double bond).`,
        },
        {
          id: 'chem-26-3-pp2',
          number: '26.3.2',
          title: String.raw`Boiling-Point Ranking Across Constitutional Isomers of $\ce{C3H6O}$ and $\ce{C3H8O}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Rank the following three-carbon compounds in order of increasing boiling point, justifying each step by intermolecular forces: methoxyethane ($\ce{CH3OCH2CH3}$), propanal ($\ce{CH3CH2CHO}$), propan-$1$-ol ($\ce{CH3CH2CH2OH}$), and propanoic acid ($\ce{CH3CH2COOH}$).`,
          hintTex: String.raw`Compare weak ether dipole, stronger carbonyl dipole, single H-bond donor/acceptor alcohol, and cyclic H-bonded carboxylic acid dimers.`,
          solutionTex: String.raw`$$\ce{CH3OCH2CH3}\;(7.4\;^\circ\mathrm{C}) < \ce{CH3CH2CHO}\;(49\;^\circ\mathrm{C}) < \ce{CH3CH2CH2OH}\;(97\;^\circ\mathrm{C}) < \ce{CH3CH2COOH}\;(141\;^\circ\mathrm{C})$$
Methoxyethane lacks H-bond donors and has a weak dipole; propanal has a much larger $\ce{C=O}$ dipole; propan-$1$-ol forms intermolecular $\ce{O-H\cdots O}$ H-bonds; propanoic acid forms strong doubly H-bonded dimers.`,
        },
        {
          id: 'chem-26-3-pp3',
          number: '26.3.3',
          title: String.raw`Graph-Theoretic Derivation of $\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a neutral connected organic molecule containing $C$ tetravalent carbons, $N$ trivalent nitrogens, $O$ divalent oxygens, and $H + X$ monovalent hydrogens/halogens. Using the total number of valence-bond edges $E = \dfrac{4C + 3N + 2O + H + X}{2}$, total vertices $V = C + N + O + H + X$, and Euler's tree theorem (a connected acyclic single-bond tree has $E_{\mathrm{tree}} = V - 1$, while every ring or $\pi$ bond adds $+1$ extra edge above $V - 1$), derive the exact formula $\mathrm{DoU} = E - (V - 1) = C + 1 - \dfrac{H + X - N}{2}$.`,
          hintTex: String.raw`Substitute $E$ and $V$ directly into $\mathrm{DoU} = E - V + 1$ and simplify the coefficients of $C, N, O, H, X$.`,
          solutionTex: String.raw`By Euler's graph identity, the excess number of bond edges (rings plus $\pi$ bonds) beyond a minimal spanning tree is:
$$\mathrm{DoU} = E - (V - 1) = \dfrac{4C + 3N + 2O + H + X}{2} - (C + N + O + H + X) + 1$$
Combining like terms:
$$\mathrm{DoU} = \left(2 - 1\right)C + \left(\dfrac{3}{2} - 1\right)N + \left(1 - 1\right)O + \left(\dfrac{1}{2} - 1\right)(H + X) + 1 = C + 1 - \dfrac{H + X - N}{2}$$
Notice how divalent oxygen ($1 - 1 = 0$) cancels out automatically from graph topology.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Degree of Unsaturation ($\mathrm{DoU}$ / $\mathrm{IHD}$)`,
          formulaTex: String.raw`\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}`,
          conditionNote: String.raw`Equals $\text{rings} + \pi\text{ bonds}$; $X = \ce{F + Cl + Br + I}$; divalent $\ce{O, S}$ are omitted.`,
        },
        {
          name: 'Conjugation Stabilization from Hydrogenation',
          formulaTex: String.raw`\Delta H_{\mathrm{conj}} = \Delta_{\mathrm{hyd}} H^\circ(\text{conjugated}) - \sum \Delta_{\mathrm{hyd}} H^\circ(\text{isolated})`,
          conditionNote: String.raw`Positive value (less negative $\Delta_{\mathrm{hyd}} H^\circ$) quantifies thermodynamic $\pi$-delocalization stabilization.`,
        },
      ],
      commonMistakes: [
        String.raw`Subtracting $N$ instead of adding $\dfrac{N}{2}$ in $\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}$; remember trivalent $\ce{N}$ raises the saturated hydrogen count (e.g., $\ce{CH3NH2}$ has $\mathrm{DoU} = 1 + 1 - \dfrac{5 - 1}{2} = 0$).`,
        String.raw`Thinking a more negative heat of hydrogenation means a more stable alkene; more negative $\Delta_{\mathrm{hyd}} H^\circ$ means a **higher-energy, less stable** starting alkene releasing extra stored strain/energy.`,
        String.raw`Numbering a polyfunctional chain from the end closer to a double bond instead of the senior functional group (e.g., $\ce{CH2=CH-CH2-OH}$ is prop-$2$-en-$1$-ol, giving $\ce{-OH}$ locant $1$).`,
      ],
    },
    {
      id: 'chem-26-4',
      chapterNumber: 26,
      sectionCode: '26.4',
      title: String.raw`Conjugation, Resonance, Huckel Aromaticity, and Electronic Effects`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-2', 'chem-11-6', 'chem-26-3'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Huckel Molecular Orbital Explorer',
          context: String.raw`Inspect Frost-Musulin $\pi$ MO energy ladders and delocalization energies for benzene, cyclobutadiene, and heterocycles.`,
        },
      ],
      learningObjectives: [
        String.raw`Evaluate resonance contributor weights across conjugated $\pi$ systems (allylic, dienes, amides), explaining the planar partial double-bond geometry of the peptide $\ce{C-N}$ bond.`,
        String.raw`Apply **Huckel's $(4n + 2)\;\pi$-electron rule** and **Frost-Musulin inscribed polygons** to distinguish **aromatic**, **antiaromatic** ($4n\;\pi$), and **nonaromatic** carbocycles, charged rings ($\ce{C5H5-}$, $\ce{C7H7+}$), and heterocycles (pyridine vs. pyrrole).`,
        String.raw`Contrast **inductive ($\sigma$)** vs. **mesomeric/resonance ($\pi$)** electron-donating and electron-withdrawing substituents, and connect conjugation length to UV-Vis HOMO-LUMO gap red-shifts.`,
      ],
      overviewTex: String.raw`When parallel $p$ orbitals overlap across three or more contiguous atoms, $\pi$ electrons delocalize across the entire molecular framework, lowering total electronic energy and equalizing bond lengths. When that conjugated loop closes into a planar ring carrying **$(4n + 2)\;\pi$ electrons**, closed-shell **Huckel aromaticity** confers extraordinary stability ($\sim 150\;\mathrm{kJ\cdot mol^{-1}}$ in benzene) that dictates the chemistry of heterocycles, DNA bases, and pharmaceuticals.`,
      lectureBlocks: [
        {
          id: 'chem-26-4-b1',
          heading: String.raw`1. Conjugation, Resonance Weighting, and Amide Planarity`,
          bodyTex: String.raw`In a **conjugated** system ($\ce{C=C-C=C}$, $\ce{C=C-C=O}$, or lone pair adjacent to a $\pi$ bond), overlapping $p$ orbitals create delocalized molecular orbitals spanning the entire fragment:
- **Resonance Contributor Weighting Rules (in priority order):**
  1. Contributors giving **complete octets** to every second-row atom dominate (even if they carry formal charge, e.g., $\ce{R2C=O^+R}$ beats carbocation $\ce{R2C^+-OR}$).
  2. Fewer formal charges (minimal charge separation).
  3. Negative formal charge on the **more electronegative** atom ($\ce{O} > \ce{N} > \ce{C}$).
- **Peptide / Amide Planarity:** In an amide ($\ce{R-CO-NR'2}$), the nitrogen lone pair delocalizes strongly into the carbonyl $\pi^*_{\ce{C=O}}$ orbital ($\ce{R-C(=O)-NR'2 <-> R-C(O^-)=N^+R'2}$). This imparts $\approx 40\%$ double-bond character to the $\ce{C-N}$ bond, shortening it from $147\;\mathrm{pm}$ to $133\;\mathrm{pm}$, forcing nitrogen into $sp^2$ trigonal planarity, and creating a **$75\text{ to }85\;\mathrm{kJ\cdot mol^{-1}}$ rotational barrier** that maintains rigid planarity in protein peptide backbones.
- **UV-Vis Conjugation Red-Shift:** Extending a conjugated polyene by additional $\ce{C=C}$ units narrows the $\pi_{\mathrm{HOMO}} \to \pi^*_{\mathrm{LUMO}}$ gap ($\Delta E = \dfrac{hc}{\lambda_{\max}}$), shifting absorption from the UV ($1,3$-butadiene, $217\;\mathrm{nm}$) into visible blue light ($\beta$-carotene with $11$ conjugated double bonds absorbs at $450\;\mathrm{nm}$, appearing bright orange).`,
        },
        {
          id: 'chem-26-4-b2',
          heading: String.raw`2. Huckel's $(4n + 2)$ Rule, Frost-Musulin Circles, and Heterocyclic Aromaticity`,
          bodyTex: String.raw`A monocyclic ring is **aromatic** if and only if it satisfies **all four Huckel criteria**: (1) **cyclic**, (2) **planar**, (3) **completely conjugated** (uninterrupted $p$ orbital on every ring atom), and (4) contains **$4n + 2\;\pi$ electrons** ($n = 0, 1, 2, \dots \implies 2, 6, 10, 14, \dots$).

**Frost-Musulin Inscribed-Polygon Mnemonic:** Inscribe a regular $N$-gon inside a circle of radius $2|\beta|$ centered at nonbonding energy $\alpha$ with **one vertex pointing straight down**. Every vertex marks a Huckel $\pi$ MO energy level:
$$E_k = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{N}\right) \qquad (k = 0, 1, \dots, N - 1;\quad \beta < 0)$$
- **Aromatic ($4n + 2\;\pi$):** Every bonding MO is completely filled with paired spins (closed-shell stabilization): **benzene** ($6\;\pi$, $\mathrm{RSE} \approx 150\;\mathrm{kJ\cdot mol^{-1}}$), **cyclopropenyl cation** $\ce{C3H3+}$ ($2\;\pi$), **cyclopentadienyl anion** $\ce{C5H5-}$ ($6\;\pi$, making cyclopentadiene unusually acidic at $\mathrm{p}K_a = 16$), and **tropylium cation** $\ce{C7H7+}$ ($6\;\pi$).
- **Antiaromatic ($4n\;\pi$, planar & cyclic):** Places two unpaired electrons into degenerate nonbonding MOs (diradical destabilization): **cyclobutadiene** $\ce{C4H4}$ ($4\;\pi$, rectangular distortion, dimerizes rapidly) and **cyclopentadienyl cation** $\ce{C5H5+}$ ($4\;\pi$).
- **Nonaromatic:** Violates planarity or continuous conjugation: **cyclooctatetraene** ($\ce{C8H8}$, $8\;\pi$) avoids antiaromaticity by puckering into a nonplanar **tub** conformation ($D_{2d}$), behaving like four isolated alkenes.

**Heterocyclic Aromatics (Lone-Pair Accounting):**
- **Pyridine ($\ce{C5H5N}$, $6\;\pi$):** The ring already supplies $6\;\pi$ electrons from its three double bonds; nitrogen's lone pair sits in an **in-plane $sp^2$ orbital orthogonal to the $\pi$ ring** (not part of the aromatic sextet $\implies$ available for protonation as a base).
- **Pyrrole ($\ce{C4H5N}$, $6\;\pi$):** The two $\ce{C=C}$ bonds supply only $4\;\pi$ electrons, so nitrogen rehybridizes to $sp^2$ and **donates its lone pair in a $p$ orbital into the aromatic sextet** (rendering pyrrole virtually non-basic).
- **Furan ($\ce{C4H4O}$) and Thiophene ($\ce{C4H4S}$):** One lone pair enters the $p$-orbital aromatic sextet ($6\;\pi$) while the second lone pair remains outside in an $sp^2$ orbital.`,
        },
        {
          id: 'chem-26-4-b3',
          heading: String.raw`3. Inductive ($\sigma$) vs. Mesomeric / Resonance ($\pi$) Electronic Effects`,
          bodyTex: String.raw`Substituents attached to conjugated or aromatic frameworks perturb electron density through two orthogonal channels:
- **Inductive Effect ($I$):** Through-bond $\sigma$ polarization driven by electronegativity, decaying rapidly with bond distance ($1 > 2 > 3$ bonds). Electron-withdrawing ($-I$): $\ce{-NR3+}$, $\ce{-NO2}$, $\ce{-CF3}$, $\ce{-CN}$, $\ce{-F}, \ce{-Cl}, \ce{-OR}$. Electron-donating ($+I$): alkyl groups ($\ce{-CH3}$, $\ce{-C(CH3)3}$).
- **Mesomeric / Resonance Effect ($M$ or $R$):** Through-$\pi$-system orbital delocalization extending selectively to **\textit{ortho}** and **\textit{para}** positions (not *meta*):
  - **$\pi$-Donors ($+M$):** Groups with a lone pair directly on the attached atom ($\ce{-O-}$, $\ce{-NR2}$, $\ce{-OH}$, $\ce{-OR}$, $\ce{-NHCOR}$, $\ce{-X}$) donate electron density into *ortho*/*para* carbons. Note that for $\ce{-OH}$ and $\ce{-NH2}$, $+M$ donation outweighs $-I$ electronegativity (net strong activators), whereas for halogens ($\ce{-F, -Cl, -Br}$), $-I$ outweighs weak $+M$ (net deactivators yet still *ortho*/*para* directors).
  - **$\pi$-Acceptors ($-M$):** Groups with an electronegative $\pi$ bond directly on the attached atom ($\ce{-NO2}$, $\ce{-CN}$, $\ce{-CHO}$, $\ce{-COR}$, $\ce{-COOH}$, $\ce{-SO3H}$) withdraw $\pi$ electron density from *ortho*/*para* carbons (both $-I$ and $-M$ strongly deactivate the ring).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-4-ex1',
          number: '26.4.1',
          title: String.raw`Quantifying Benzene's Aromatic Resonance Stabilization Energy`,
          promptTex: String.raw`Hydrogenating cyclohexene ($\ce{C6H10 + H2 -> C6H12}$) releases $\Delta_{\mathrm{hyd}} H^\circ = -119.6\;\mathrm{kJ\cdot mol^{-1}}$, whereas hydrogenating benzene ($\ce{C6H6 + 3 H2 -> C6H12}$) releases only $-208.4\;\mathrm{kJ\cdot mol^{-1}}$. Calculate benzene's empirical **resonance stabilization energy ($\mathrm{RSE}$)** and compare it with $1,3$-butadiene's $15.1\;\mathrm{kJ\cdot mol^{-1}}$ acyclic conjugation energy.`,
          stepsNote: String.raw`Multiply cyclohexene's hydrogenation enthalpy by $3$ to represent hypothetical localized "$1,3,5$-cyclohexatriene", then subtract benzene's actual hydrogenation enthalpy.`,
          solutionTex: String.raw`Hypothetical localized "$1,3,5$-cyclohexatriene" ($3$ isolated cyclohexene double bonds) would release:
$$\Delta_{\mathrm{hyd}} H^\circ_{\mathrm{localized}} = 3(-119.6\;\mathrm{kJ\cdot mol^{-1}}) = -358.8\;\mathrm{kJ\cdot mol^{-1}}$$
Comparing with experimental benzene ($-208.4\;\mathrm{kJ\cdot mol^{-1}}$):
$$\mathrm{RSE}(\text{benzene}) = 358.8 - 208.4 = 150.4\;\mathrm{kJ\cdot mol^{-1}}$$
Benzene's closed-shell cyclic aromatic stabilization is **ten times larger** than acyclic diene conjugation, explaining why benzene undergoes substitution (retaining the aromatic ring) rather than alkene-like addition.`,
        },
        {
          id: 'chem-26-4-ex2',
          number: '26.4.2',
          title: String.raw`Classifying Aromatic, Antiaromatic, and Nonaromatic Species`,
          promptTex: String.raw`Classify each species as **aromatic**, **antiaromatic**, or **nonaromatic**, stating its $\pi$-electron count and geometry: (a) cyclopentadienyl anion ($\ce{C5H5-}$), (b) tropylium cation ($\ce{C7H7+}$), (c) cyclooctatetraene ($\ce{C8H8}$), (d) imidazole ($\ce{C3H4N2}$, a $5$-membered ring with one $\ce{-NH-}$ and one $\ce{=N-}$), and (e) $1,3$-cyclopentadiene ($\ce{C5H6}$).`,
          stepsNote: String.raw`Check all four Huckel rules: cyclic, planar, continuous $p$ orbitals on every ring atom, and $4n + 2$ vs. $4n$ $\pi$ electrons.`,
          solutionTex: String.raw`- (a) **$\ce{C5H5-}$:** Cyclic, planar, continuous $p$ ring, $4\;(\text{from }2\;\ce{C=C}) + 2\;(\text{carbanion lone pair}) = 6\;\pi$ ($n = 1$) $\implies$ **Aromatic**.
- (b) **$\ce{C7H7+}$:** Cyclic, planar, empty $p$ orbital on carbocation completes the ring, $6\;\pi$ ($n = 1$) $\implies$ **Aromatic**.
- (c) **$\ce{C8H8}$:** $8\;\pi$ ($4n$), avoids antiaromaticity by puckering into a nonplanar tub $\implies$ **Nonaromatic** (though reducing it to $\ce{C8H8^{2-}}$ gives $10\;\pi$, flattening it into a planar **aromatic** dianion).
- (d) **Imidazole ($\ce{C3H4N2}$):** Two $\ce{C=C}/\ce{C=N}$ $\pi$ bonds ($4\;\pi$) plus the pyrrole-like $\ce{-NH-}$ lone pair ($2\;\pi$) $= 6\;\pi$; the pyridine-like $\ce{=N-}$ lone pair stays in an external $sp^2$ orbital $\implies$ **Aromatic** (and basic at $\ce{=N-}$).
- (e) **$1,3$-Cyclopentadiene ($\ce{C5H6}$):** Contains an $sp^3$ $\ce{-CH2-}$ carbon breaking the $p$-orbital loop $\implies$ **Nonaromatic**.`,
        },
        {
          id: 'chem-26-4-ex3',
          number: '26.4.3',
          title: String.raw`Frost-Musulin Huckel Energy Analysis of $\ce{C3H3+}$ vs. $\ce{C4H4}$`,
          promptTex: String.raw`Using $E_k = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{N}\right)$ ($\beta < 0$), compute all $\pi$ MO energies and total $\pi$ delocalization energy (relative to isolated ethylene bonds at $E = \alpha + \beta$) for (a) the $2\;\pi$ cyclopropenyl cation $\ce{C3H3+}$ ($N = 3$) and (b) planar $4\;\pi$ cyclobutadiene $\ce{C4H4}$ ($N = 4$).`,
          stepsNote: String.raw`Remember $\beta < 0$, so positive multiples of $\beta$ (like $\alpha + 2\beta$) are **lower** (more bonding) in energy.`,
          solutionTex: String.raw`(a) **Cyclopropenyl cation $\ce{C3H3+}$ ($N = 3$, $2\;\pi$ electrons):**
- $k = 0$: $E_0 = \alpha + 2\beta \cos(0) = \alpha + 2\beta$ (strongly bonding)
- $k = 1, 2$: $E_{1,2} = \alpha + 2\beta \cos(120^\circ) = \alpha - \beta$ (doubly degenerate antibonding)
- Placing $2\;\pi$ electrons into $E_0$: $E_{\pi} = 2(\alpha + 2\beta) = 2\alpha + 4\beta$.
- Relative to one isolated $\ce{C=C}$ bond ($2\alpha + 2\beta$), the delocalization energy is **$+2\beta$** (strongly **aromatic**).

(b) **Planar cyclobutadiene $\ce{C4H4}$ ($N = 4$, $4\;\pi$ electrons):**
- $k = 0$: $E_0 = \alpha + 2\beta$
- $k = 1, 3$: $E_{1,3} = \alpha + 2\beta \cos(90^\circ) = \alpha$ (doubly degenerate **nonbonding**)
- $k = 2$: $E_2 = \alpha - 2\beta$
- Filling $4\;\pi$ electrons puts $2$ in $E_0$ and $1$ unpaired spin in each nonbonding MO: $E_\pi = 2(\alpha + 2\beta) + 2\alpha = 4\alpha + 4\beta$.
- Relative to two isolated $\ce{C=C}$ bonds ($4\alpha + 4\beta$), delocalization energy is **$0\beta$** with an unstable open-shell triplet diradical (**antiaromatic**).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-4-pp1',
          number: '26.4.1',
          title: String.raw`Ranking Substituents by $+M$ vs. $-M$ Electronic Effects`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each aromatic substituent as a **$\pi$-donor ($+M$)** or **$\pi$-acceptor ($-M$)** and identify whether it makes the benzene ring more electron-rich or more electron-poor overall: (a) $\ce{-OCH3}$, (b) $\ce{-NO2}$, (c) $\ce{-CN}$, (d) $\ce{-NHCOCH3}$, and (e) $\ce{-Cl}$.`,
          hintTex: String.raw`Check whether the atom directly bonded to the ring carries a lone pair ($+M$) or a multiple bond to a more electronegative atom ($-M$).`,
          solutionTex: String.raw`- (a) $\ce{-OCH3}$: $+M$ (strong net electron donor / activator).
- (b) $\ce{-NO2}$: $-M$ and $-I$ (strong net electron withdrawer / deactivator).
- (c) $\ce{-CN}$: $-M$ and $-I$ (strong net electron withdrawer / deactivator).
- (d) $\ce{-NHCOCH3}$: $+M$ via nitrogen lone pair (moderate net electron donor / activator).
- (e) $\ce{-Cl}$: $+M$ via lone pair, yet strong $-I$ electronegativity wins overall (net electron-withdrawing deactivator, still ortho/para directing).`,
        },
        {
          id: 'chem-26-4-pp2',
          number: '26.4.2',
          title: String.raw`Why Cycloheptatrienyl Bromide ($\ce{C7H7Br}$) Is an Ionic Salt While Cyclopentadienyl Bromide Is Not`,
          difficulty: 'Standard',
          promptTex: String.raw`Unlike ordinary covalent alkyl bromides, $7$-bromocycloheptatriene ($\ce{C7H7Br}$) exists spontaneously as a high-melting, water-soluble ionic crystal $\ce{[C7H7]+Br-}$, whereas $5$-bromocyclopentadiene ($\ce{C5H5Br}$) resists ionization completely. Explain using Huckel's rule.`,
          hintTex: String.raw`Count the $\pi$ electrons in the resulting carbocations $\ce{C7H7+}$ vs. $\ce{C5H5+}$.`,
          solutionTex: String.raw`Ionizing $\ce{C7H7Br}$ removes $\ce{Br-}$ to form the planar, cyclic **$6\;\pi$ aromatic tropylium cation ($\ce{C7H7+}$)**, whose substantial aromatic stabilization drives spontaneous ionization. By contrast, ionizing $\ce{C5H5Br}$ would generate the **$4\;\pi$ antiaromatic cyclopentadienyl cation ($\ce{C5H5+}$)**, which is severely destabilized.`,
        },
        {
          id: 'chem-26-4-pp3',
          number: '26.4.3',
          title: String.raw`Computing Benzene's Huckel $\pi$ Orbital Spectrum and $2\beta$ Delocalization Energy`,
          difficulty: 'Derivation',
          promptTex: String.raw`Evaluate $E_k = \alpha + 2\beta \cos\!\left(\dfrac{2\pi k}{6}\right)$ for $k = 0, 1, 2, 3, 4, 5$ in benzene ($N = 6$, $6\;\pi$ electrons). Fill the lowest three bonding MOs with $6$ paired electrons to obtain total $E_\pi$, and subtract $3$ isolated ethylene bonds ($3 \times (2\alpha + 2\beta)$) to derive benzene's exact Huckel delocalization energy.`,
          hintTex: String.raw`Use $\cos(0^\circ) = 1$, $\cos(60^\circ) = \dfrac{1}{2}$, $\cos(120^\circ) = -\dfrac{1}{2}$, and $\cos(180^\circ) = -1$.`,
          solutionTex: String.raw`Evaluating all six Huckel MO energies for $N = 6$:
- $k = 0$: $E_0 = \alpha + 2\beta$
- $k = 1, 5$: $E_{1,5} = \alpha + 2\beta\!\left(\dfrac{1}{2}\right) = \alpha + \beta$ (doubly degenerate bonding)
- $k = 2, 4$: $E_{2,4} = \alpha + 2\beta\!\left(-\dfrac{1}{2}\right) = \alpha - \beta$ (doubly degenerate antibonding)
- $k = 3$: $E_3 = \alpha - 2\beta$

Placing $6\;\pi$ electrons into $E_0, E_1, E_5$:
$$E_\pi(\text{benzene}) = 2(\alpha + 2\beta) + 4(\alpha + \beta) = 6\alpha + 8\beta$$
Subtracting three isolated $\ce{C=C}$ bonds ($6\alpha + 6\beta$):
$$\mathrm{DE}_\pi = (6\alpha + 8\beta) - (6\alpha + 6\beta) = 2\beta \approx -150\;\mathrm{kJ\cdot mol^{-1}} \quad (\text{since } \beta \approx -75\;\mathrm{kJ\cdot mol^{-1}})$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Huckel Aromaticity & Frost-Musulin Energy Formula',
          formulaTex: String.raw`N_\pi = 4n + 2\;(n = 0, 1, 2, \dots), \qquad E_k = \alpha + 2\beta\cos\!\left(\dfrac{2\pi k}{N}\right)`,
          conditionNote: String.raw`Applies to cyclic, planar, fully conjugated monocyclic $N$-atom rings ($\beta < 0$); $4n\;\pi$ planar rings are antiaromatic.`,
        },
      ],
      commonMistakes: [
        String.raw`Counting pyridine's nitrogen lone pair inside the aromatic sextet (wrongly calling pyridine $8\;\pi$); pyridine's lone pair sits in an external $sp^2$ orbital orthogonal to the $6\;\pi$ ring.`,
        String.raw`Classifying cyclooctatetraene ($\ce{C8H8}$, $8\;\pi$) as antiaromatic; because it bends out of planarity into a tub shape, it is **nonaromatic**.`,
        String.raw`Assuming every atom in a resonance structure can move; resonance shifts **only $\pi$ and nonbonding electrons** while all nuclear positions remain strictly fixed.`,
      ],
    },
    {
      id: 'chem-26-5',
      chapterNumber: 26,
      sectionCode: '26.5',
      title: String.raw`Organic Acids, Bases, and Quantitative Structure-Reactivity Principles ($\mathrm{p}K_a$ & ARIO)`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-1', 'chem-16-2', 'chem-26-4'],
      learningObjectives: [
        String.raw`Predict the direction and exact equilibrium constant $K_{\mathrm{eq}} = 10^{\mathrm{p}K_a(\mathrm{BH}^+) - \mathrm{p}K_a(\mathrm{HA})}$ of any organic Bronsted-Lowry acid-base reaction using benchmark $\mathrm{p}K_a$ values.`,
        String.raw`Rank organic acidities quantitatively by evaluating conjugate-base ($\ce{A-}$) stability via the **ARIO** framework: **Atom** (electronegativity & size), **Resonance**, **Induction**, and **Orbital $s$-character**.`,
        String.raw`Explain nitrogen basicity across aliphatic amines, pyridine, aniline, pyrrole, amides, and guanidine, and quantify aromatic substituent acidity shifts via the **Hammett equation** ($\log\!\left(\dfrac{K_a}{K_{a,0}}\right) = \rho\sigma$).`,
      ],
      overviewTex: String.raw`Nearly every organic mechanism begins with proton transfer or relies on how stably a molecule accommodates negative or positive charge. Spanning more than $60$ orders of magnitude in acidity from sulfonic acids ($\mathrm{p}K_a \approx -7$) to alkanes ($\mathrm{p}K_a \approx 50$), organic $\mathrm{p}K_a$ values are governed systematically by conjugate-base stabilization (**ARIO**: Atom, Resonance, Induction, Orbital) and provide the foundation for selective extractions, enolate synthesis, and drug ionization.`,
      lectureBlocks: [
        {
          id: 'chem-26-5-b1',
          heading: String.raw`1. Organic Acid-Base Equilibria and the Benchmark $\mathrm{p}K_a$ Ladder`,
          bodyTex: String.raw`For any proton-transfer equilibrium $\ce{HA + B^- <=> A^- + HB}$, the reaction favors the **weaker acid** (higher $\mathrm{p}K_a$) and **weaker, more stable conjugate base** with exact equilibrium constant:
$$\mathrm{p}K_{\mathrm{eq}} = \mathrm{p}K_a(\ce{HA}) - \mathrm{p}K_a(\ce{HB}) \implies K_{\mathrm{eq}} = 10^{\mathrm{p}K_a(\ce{HB}) - \mathrm{p}K_a(\ce{HA})}, \qquad \Delta G^\circ = 2.3026\,RT\,\left[\mathrm{p}K_a(\ce{HA}) - \mathrm{p}K_a(\ce{HB})\right]$$
Every $1\;\mathrm{p}K_a$ unit equals $5.71\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$.

$$\begin{array}{lll|lll}
\hline
\textbf{Acid Family} & \textbf{Example} & \mathrm{p}K_a & \textbf{Acid Family} & \textbf{Example} & \mathrm{p}K_a \\
\hline
\text{Sulfonic acid} & \ce{CH3SO3H} & -2 & \text{Water / Alcohol} & \ce{H2O}\;/\;\ce{CH3CH2OH} & 15.7\;/\;16.0 \\
\text{Carboxylic acid} & \ce{CH3COOH} & 4.76 & \text{Ketone (}\alpha\text{-H)} & \ce{CH3COCH3} & 19.2 \\
\text{Carbonic acid} & \ce{H2CO3} & 6.35 & \text{Terminal alkyne} & \ce{HC#CH} & 25 \\
\text{Thiol / }\beta\text{-Diketone} & \ce{RSH}\;/\;\ce{acacH} & 9\text{ to }10.5 & \text{Amine} & \ce{NH3}\;/\;\ce{R2NH} & 36\text{ to }38 \\
\text{Phenol / }\ce{RNH3+} & \ce{C6H5OH}\;/\;\ce{Et3NH+} & 10.0\;/\;10.7 & \text{Alkene / Alkane} & \ce{C2H4}\;/\;\ce{C2H6} & 44\;/\;50 \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-26-5-b2',
          heading: String.raw`2. Conjugate-Base Stabilization via the ARIO Framework`,
          bodyTex: String.raw`Stronger acids form **more stable conjugate bases ($\ce{A-}$)**. Compare four factors (usually in **A-R-I-O** order, noting key quantitative exceptions like terminal alkynes vs. amines):
1. **Atom (bearing the negative charge in $\ce{A-}$):**
   - *Across a period:* Higher **electronegativity** stabilizes $\ce{A-}$ ($\ce{CH4}\;[50] < \ce{NH3}\;[38] < \ce{H2O}\;[15.7] < \ce{HF}\;[3.2]$).
   - *Down a group:* Larger **atomic radius and polarizability** spread negative charge over greater volume and weaken the $\ce{H-A}$ bond ($\ce{HF}\;[3.2] < \ce{HCl}\;[-7] < \ce{HBr}\;[-9] < \ce{HI}\;[-10]$; likewise thiols $\ce{RSH}\;[10.5]$ are $10^5\times$ more acidic than alcohols $\ce{ROH}\;[16]$).
2. **Resonance (delocalizing negative charge):**
   - Acetic acid ($\mathrm{p}K_a = 4.76$) is $> 10^{11}\times$ more acidic than ethanol ($\mathrm{p}K_a = 16.0$) because acetate splits its negative charge equally across **two electronegative oxygens** ($\ce{CH3C(=O)O^- <-> CH3C(O^-)=O}$).
   - Phenol ($\mathrm{p}K_a = 10.0$) is $10^6\times$ more acidic than cyclohexanol ($16.0$) because phenoxide delocalizes charge onto *ortho*/*para* ring carbons; $\beta$-diketones ($\mathrm{p}K_a \approx 9$) delocalize enolate charge over **two** carbonyl oxygens.
3. **Induction ($\sigma$-bond electron withdrawal):** Electronegative groups pull electron density away from $\ce{A-}$, with steep **distance dependence** and **cumulative additivity**:
   $$\ce{CH3COOH}\;(4.76) < \ce{ClCH2COOH}\;(2.87) < \ce{Cl2CHCOOH}\;(1.35) < \ce{Cl3CCOOH}\;(0.66) < \ce{F3CCOOH}\;(0.23)$$
4. **Orbital ($s$-character of the lone-pair orbital in $\ce{A-}$):** Higher $s$-character holds the conjugate-base lone pair closer to the positively charged carbon nucleus, dramatically boosting hydrocarbon acidity:
   $$\ce{CH3CH3}\;(sp^3,\;25\%\;s,\;\mathrm{p}K_a = 50) \ll \ce{CH2=CH2}\;(sp^2,\;33\%\;s,\;\mathrm{p}K_a = 44) \ll \ce{HC#CH}\;(sp,\;50\%\;s,\;\mathrm{p}K_a = 25)$$
   (Note that $50\%\;s$-character makes terminal alkynes $\mathrm{p}K_a = 25$ **stronger acids** than amines $\mathrm{p}K_a = 38$, allowing $\ce{NaNH2}$ to deprotonate alkynes quantitatively.)`,
        },
        {
          id: 'chem-26-5-b3',
          heading: String.raw`3. Nitrogen Basicity Trends and the Quantitative Hammett Equation`,
          bodyTex: String.raw`Basicity of a neutral nitrogen compound $\mathrm{B}$ is measured by the $\mathrm{p}K_a$ of its **conjugate acid** ($\mathrm{p}K_{a\mathrm{H}} = \mathrm{p}K_a(\ce{BH+})$): **higher $\mathrm{p}K_{a\mathrm{H}}$ corresponds to a stronger base**.
- **Guanidine ($\mathrm{p}K_{a\mathrm{H}} = 13.6$):** Exceptionally strong neutral organic base because protonation yields a symmetrically tri-resonance-stabilized guanidinium cation.
- **Aliphatic amines (piperidine $11.1$, $\ce{Et3N}$ $10.7$, $\ce{EtNH2}$ $10.6$):** Localized $sp^3$ lone pair readily binds $\ce{H+}$. In the gas phase basicity rises cleanly ($3^\circ > 2^\circ > 1^\circ > \ce{NH3}$ by $+I$ alkyl polarizability), whereas in water **solvation of $\ce{N-H+}$** favors $2^\circ > 1^\circ \approx 3^\circ > \ce{NH3}$.
- **Pyridine ($\mathrm{p}K_{a\mathrm{H}} = 5.2$):** External lone pair sits in a more electronegative **$sp^2$** orbital ($33\%\;s$), lowering basicity by $\sim 10^6$ vs. piperidine.
- **Aniline ($\mathrm{p}K_{a\mathrm{H}} = 4.6$):** Lone pair delocalizes into the benzene ring in the neutral base, resonance that is **lost upon protonation**.
- **Amides ($\mathrm{p}K_{a\mathrm{H}} \approx -0.5$):** Strong $\ce{N -> C=O}$ resonance makes amides essentially neutral (and protonation occurs on the **carbonyl oxygen**, not nitrogen).
- **Pyrrole ($\mathrm{p}K_{a\mathrm{H}} = -3.8$):** Protonating nitrogen **destroys $6\;\pi$ aromaticity**, making pyrrole $10^{15}\times$ weaker a base than piperidine.

**Hammett Linear Free-Energy Relationship (LFER):** Defined using substituted benzoic acids ($\rho = +1.00$ by definition), each meta/para substituent has an electronic constant $\sigma$ ($\sigma > 0$ for withdrawers like $p\text{-}\ce{NO2}$ $+0.78$; $\sigma < 0$ for donors like $p\text{-}\ce{OCH3}$ $-0.27$):
$$\log\!\left(\dfrac{K_a}{K_{a,0}}\right) = \mathrm{p}K_{a,0} - \mathrm{p}K_a = \rho\,\sigma$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-5-ex1',
          number: '26.5.1',
          title: String.raw`Predicting Acid-Base Equilibria and Designing a Selective Liquid-Liquid Extraction`,
          promptTex: String.raw`Using $\mathrm{p}K_a$ values: benzoic acid ($4.20$), acetic acid ($4.76$), carbonic acid $\ce{H2CO3}$ ($6.35$), phenol ($10.0$), water ($15.7$), acetylene ($25$), and $\ce{NH3}$ ($38$), calculate $K_{\mathrm{eq}}$ for: (a) $\ce{CH3COOH + HCO3- <=> CH3COO- + H2CO3}$, (b) $\ce{C6H5OH + HCO3- <=> C6H5O- + H2CO3}$ vs. $\ce{C6H5OH + OH- <=> C6H5O- + H2O}$, and (c) $\ce{HC#CH + NH2- <=> HC#C- + NH3}$. Explain how (a) and (b) separate a mixture of benzoic acid and phenol in ether.`,
          stepsNote: String.raw`Use $K_{\mathrm{eq}} = 10^{\mathrm{p}K_a(\text{product acid}) - \mathrm{p}K_a(\text{reactant acid})}$.`,
          solutionTex: String.raw`(a) **Acetic acid + bicarbonate:**
$$K_{\mathrm{eq}} = 10^{6.35 - 4.76} = 10^{+1.59} = 38.9 \quad (\text{strongly favors products, liberating }\ce{CO2}\text{ gas})$$

(b) **Phenol with $\ce{NaHCO3}$ vs. $\ce{NaOH}$:**
- With $\ce{HCO3-}$: $K_{\mathrm{eq}} = 10^{6.35 - 10.0} = 10^{-3.65} = 2.24 \times 10^{-4} \ll 1$ (negligible deprotonation).
- With $\ce{OH-}$: $K_{\mathrm{eq}} = 10^{15.7 - 10.0} = 10^{+5.7} = 5.0 \times 10^5 \gg 1$ (quantitative deprotonation).
- **Extraction design:** Shaking an ether solution of benzoic acid and phenol with aqueous **$\ce{NaHCO3}$** selectively extracts only benzoic acid into water as $\ce{C6H5COO-Na+}$ while leaving neutral phenol in the ether; a second wash with aqueous **$\ce{NaOH}$** then extracts phenol cleanly as $\ce{C6H5O-Na+}$.

(c) **Acetylene + sodium amide ($\ce{NaNH2}$):**
$$K_{\mathrm{eq}} = 10^{38 - 25} = 10^{13} \quad (\text{quantitative acetylide formation})$$`,
        },
        {
          id: 'chem-26-5-ex2',
          number: '26.5.2',
          title: String.raw`Ranking Acidity with ARIO and Predicting Substituted Benzoic Acid $\mathrm{p}K_a$ via Hammett`,
          promptTex: String.raw`(a) Rank in order of **increasing acidity** (lowest to highest $K_a$) using ARIO: ethane ($\ce{CH3CH3}$), acetylene ($\ce{HC#CH}$), ethanol ($\ce{CH3CH2OH}$), phenol ($\ce{C6H5OH}$), acetic acid ($\ce{CH3COOH}$), and trifluoroacetic acid ($\ce{CF3COOH}$). (b) Given benzoic acid $\mathrm{p}K_{a,0} = 4.20$ ($\rho = +1.00$), predict the $\mathrm{p}K_a$ of $p$-nitrobenzoic acid ($\sigma_p(\ce{NO2}) = +0.78$) and $p$-methoxybenzoic acid ($\sigma_p(\ce{OCH3}) = -0.27$).`,
          stepsNote: String.raw`Apply $\mathrm{p}K_a = \mathrm{p}K_{a,0} - \rho\sigma$ in part (b).`,
          solutionTex: String.raw`(a) **Increasing acidity (decreasing $\mathrm{p}K_a$):**
$$\ce{CH3CH3}\;(50) < \ce{HC#CH}\;(25) < \ce{CH3CH2OH}\;(16.0) < \ce{C6H5OH}\;(10.0) < \ce{CH3COOH}\;(4.76) < \ce{CF3COOH}\;(0.23)$$
- $\ce{CH3CH3} \to \ce{HC#CH}$: **Orbital** ($25\% \to 50\%\;s$-character).
- $\ce{HC#CH} \to \ce{CH3CH2OH}$: **Atom** ($\ce{O}$ more electronegative than $sp$ $\ce{C}$).
- $\ce{CH3CH2OH} \to \ce{C6H5OH} \to \ce{CH3COOH}$: **Resonance** (localized $\ce{O-}$ vs. ring-delocalized $\ce{C6H5O-}$ vs. two equivalent $\ce{O}$ atoms in $\ce{CH3COO-}$).
- $\ce{CH3COOH} \to \ce{CF3COOH}$: **Induction** (three strongly $-I$ fluorine atoms).

(b) **Hammett $\mathrm{p}K_a$ predictions:**
- **$p$-Nitrobenzoic acid ($\sigma = +0.78$):** $\mathrm{p}K_a = 4.20 - (1.00)(+0.78) = 3.42$ (experimental: $3.44$).
- **$p$-Methoxybenzoic acid ($\sigma = -0.27$):** $\mathrm{p}K_a = 4.20 - (1.00)(-0.27) = 4.47$ (experimental: $4.47$).`,
        },
        {
          id: 'chem-26-5-ex3',
          number: '26.5.3',
          title: String.raw`Diagnosing Nitrogen Basicity Across Piperidine, Pyridine, Aniline, and Pyrrole`,
          promptTex: String.raw`Rank **piperidine** ($\ce{C5H11N}$), **pyridine** ($\ce{C5H5N}$), **aniline** ($\ce{C6H5NH2}$), and **pyrrole** ($\ce{C4H5N}$) from weakest to strongest base, explaining the orbital hybridization and aromaticity origin of each step.`,
          stepsNote: String.raw`Inspect where the nitrogen lone pair resides ($sp^3$, $sp^2$, resonance-delocalized, or part of a $6\;\pi$ aromatic sextet).`,
          solutionTex: String.raw`$$\text{Pyrrole}\;(\mathrm{p}K_{a\mathrm{H}} = -3.8) \ll \text{Aniline}\;(4.6) < \text{Pyridine}\;(5.2) \ll \text{Piperidine}\;(11.1)$$
- **Pyrrole:** Nitrogen's lone pair is **essential to the $6\;\pi$ aromatic sextet**; protonation destroys aromaticity (virtually non-basic).
- **Aniline:** Nitrogen's lone pair delocalizes into the benzene ring, stabilizing neutral aniline; protonation sacrifices that resonance energy.
- **Pyridine:** The lone pair is localized outside the $6\;\pi$ ring (aromaticity is preserved upon protonation), yet sits in an electronegative **$sp^2$** orbital ($33\%\;s$), binding it more tightly than in $sp^3$ amines.
- **Piperidine:** Localized lone pair in a high-energy **$sp^3$** orbital ($25\%\;s$) with electron-donating alkyl carbons $\implies$ strongest base by $10^6$-fold over pyridine.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-5-pp1',
          number: '26.5.1',
          title: String.raw`Selecting the Right Base for Deprotonation`,
          difficulty: 'Foundational',
          promptTex: String.raw`Which of the following bases can deprotonate a terminal alkyne ($\mathrm{p}K_a = 25$) quantitatively ($K_{\mathrm{eq}} > 10^5$): (a) $\ce{NaOH}$ ($\mathrm{p}K_a(\ce{H2O}) = 15.7$), (b) $\ce{NaOCH2CH3}$ ($\mathrm{p}K_a(\ce{EtOH}) = 16.0$), (c) $\ce{NaNH2}$ ($\mathrm{p}K_a(\ce{NH3}) = 38$), or (d) $n$-butyllithium ($\mathrm{p}K_a(\text{butane}) = 50$)?`,
          hintTex: String.raw`You need a base whose conjugate acid has $\mathrm{p}K_a \ge 30$.`,
          solutionTex: String.raw`Only **(c) $\ce{NaNH2}$** ($K_{\mathrm{eq}} = 10^{13}$) and **(d) $n$-$\ce{BuLi}$** ($K_{\mathrm{eq}} = 10^{25}$) deprotonate terminal alkynes quantitatively; $\ce{NaOH}$ ($K_{\mathrm{eq}} = 10^{-9.3}$) and $\ce{NaOEt}$ ($K_{\mathrm{eq}} = 10^{-9.0}$) fail completely.`,
        },
        {
          id: 'chem-26-5-pp2',
          number: '26.5.2',
          title: String.raw`Distance Attenuation of the Inductive Effect in Chlorobutanoic Acids`,
          difficulty: 'Standard',
          promptTex: String.raw`Explain the sharp trend in aqueous $\mathrm{p}K_a$ across the chlorobutanoic acid series: $2$-chlorobutanoic acid ($2.86$), $3$-chlorobutanoic acid ($4.05$), $4$-chlorobutanoic acid ($4.52$), and unsubstituted butanoic acid ($4.82$).`,
          hintTex: String.raw`Compare the number of $\sigma$ bonds separating the $-I$ chlorine dipole from the carboxylate $\ce{-COO-}$ group.`,
          solutionTex: String.raw`Inductive polarization propagates through $\sigma$ bonds and decays steeply with distance: at $\mathrm{C2}$ ($\alpha$-position, $2$ bonds from $\ce{C=O}$), $\ce{-Cl}$ slashes $\mathrm{p}K_a$ by nearly $2.0$ units ($100\times$ stronger acid); moving $\ce{-Cl}$ to $\mathrm{C3}$ drops the shift to $0.77$ units; by $\mathrm{C4}$, the shift is only $0.30$ units, nearly vanishing beyond four $\sigma$ bonds.`,
        },
        {
          id: 'chem-26-5-pp3',
          number: '26.5.3',
          title: String.raw`Free-Energy Quantification of Carboxylate Resonance Stabilization`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from $\Delta G^\circ = -RT\ln K_a = 2.3026\,RT\,\mathrm{p}K_a$, derive the free-energy stabilization difference $\Delta\Delta G^\circ = 2.3026\,RT\,(\mathrm{p}K_{a,2} - \mathrm{p}K_{a,1})$ between two conjugate bases, and compute how many $\mathrm{kJ\cdot mol^{-1}}$ more stable acetate ($\ce{CH3COO-}$, $\mathrm{p}K_a = 4.76$) is than ethoxide ($\ce{CH3CH2O-}$, $\mathrm{p}K_a = 16.0$) at $298.15\;\mathrm{K}$.`,
          hintTex: String.raw`Use $2.3026\,RT = 5.708\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$.`,
          solutionTex: String.raw`Subtracting $\Delta G^\circ_1 = 2.3026\,RT\,\mathrm{p}K_{a,1}$ from $\Delta G^\circ_2 = 2.3026\,RT\,\mathrm{p}K_{a,2}$ gives:
$$\Delta\Delta G^\circ = 2.3026\,RT\,(\mathrm{p}K_{a,2} - \mathrm{p}K_{a,1})$$
For acetic acid ($4.76$) vs. ethanol ($16.0$):
$$\Delta\Delta G^\circ = (5.708\;\mathrm{kJ\cdot mol^{-1}})(16.0 - 4.76) = (5.708)(11.24) = 64.2\;\mathrm{kJ\cdot mol^{-1}}$$
Carboxylate resonance + carbonyl induction stabilize acetate by $64.2\;\mathrm{kJ\cdot mol^{-1}}$ over localized ethoxide.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Organic Acid-Base Equilibrium Constant',
          formulaTex: String.raw`K_{\mathrm{eq}} = 10^{\mathrm{p}K_a(\mathrm{HB}) - \mathrm{p}K_a(\mathrm{HA})}, \qquad \Delta\Delta G^\circ = 2.3026\,RT\,\Delta\mathrm{p}K_a`,
          conditionNote: String.raw`At $298.15\;\mathrm{K}$, $2.3026\,RT = 5.708\;\mathrm{kJ\cdot mol^{-1}}$ per $\mathrm{p}K_a$ unit.`,
        },
        {
          name: 'Hammett Linear Free-Energy Equation',
          formulaTex: String.raw`\log\!\left(\dfrac{K_a}{K_{a,0}}\right) = \mathrm{p}K_{a,0} - \mathrm{p}K_a = \rho\,\sigma`,
          conditionNote: String.raw`$\rho = +1.00$ for benzoic acids in water; $\sigma > 0$ for electron withdrawers (stronger acid), $\sigma < 0$ for electron donors.`,
        },
      ],
      commonMistakes: [
        String.raw`Thinking a **higher $\mathrm{p}K_{a\mathrm{H}}$** means a weaker base; $\mathrm{p}K_{a\mathrm{H}}$ measures the acidity of the **conjugate acid $\ce{BH+}$**, so a weaker conjugate acid (higher $\mathrm{p}K_{a\mathrm{H}}$) corresponds to a **stronger base $\mathrm{B}$**.`,
        String.raw`Using electronegativity instead of atomic size when comparing acids down a periodic column ($\ce{HF}$ vs. $\ce{HI}$, or $\ce{ROH}$ vs. $\ce{RSH}$); down a group, **size/polarizability** dominates over electronegativity.`,
        String.raw`Predicting that amides protonate on nitrogen; protonating the **carbonyl oxygen** preserves full $\ce{O-C=N^+}$ resonance and is strongly favored over nitrogen protonation.`,
      ],
    },
    {
      id: 'chem-26-6',
      chapterNumber: 26,
      sectionCode: '26.6',
      title: String.raw`Modern Organic Structure Elucidation: Mass Spectrometry, IR, and $^{1}\mathrm{H}$ / $^{13}\mathrm{C}$ NMR Spectroscopy`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-8-2', 'chem-26-3', 'chem-26-4'],
      toolConnections: [
        {
          pageId: 'morse-oscillator',
          label: 'Morse Potential & Molecular Vibrations Explorer',
          context: String.raw`Connect bond force constants $k$ and reduced masses $\mu$ directly to diagnostic functional-group IR stretches.`,
        },
      ],
      learningObjectives: [
        String.raw`Deduce molecular formula and halogen/nitrogen presence from **Mass Spectrometry ($\mathrm{MS}$)** using exact mass, the **nitrogen rule**, and $\mathrm{M} + 2$ isotopic ratios ($\ce{Cl}\;3:1$, $\ce{Br}\;1:1$).`,
        String.raw`Identify organic functional groups via **Infrared ($\mathrm{IR}$) spectroscopy** using Hooke's law ($\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}$) and the carbonyl stretching frequency ladder ($1650\text{ to }1810\;\mathrm{cm^{-1}}$).`,
        String.raw`Determine complete carbon-hydrogen connectivity using **$^{1}\mathrm{H}$ NMR** (chemical shift $\delta$, integration, $n + 1$ Pascal splitting, coupling constants $J$ in $\mathrm{Hz}$) and **$^{13}\mathrm{C}$ / DEPT NMR**.`,
      ],
      overviewTex: String.raw`Modern organic chemists identify unknown structures in minutes without destructive chemical degradation by combining four complementary spectroscopic lenses: **Mass Spectrometry** weighs the molecule and reveals halogens and nitrogen, **IR spectroscopy** fingerprints functional-group bond vibrations, **$^{13}\mathrm{C}$ NMR** counts symmetry-distinct carbons, and **$^{1}\mathrm{H}$ NMR** maps the exact neighbor-by-neighbor connectivity of every proton.`,
      lectureBlocks: [
        {
          id: 'chem-26-6-b1',
          heading: String.raw`1. Mass Spectrometry ($\mathrm{MS}$) and Infrared ($\mathrm{IR}$) Functional-Group Fingerprinting`,
          bodyTex: String.raw`**Mass Spectrometry ($\mathrm{MS}$):** Electron-impact ionization ($\ce{M + e^- -> M^{+\bullet} + 2 e^-}$) measures mass-to-charge ratio $m/z$ of the **molecular ion ($\mathrm{M}^{+\bullet}$)** and diagnostic fragments:
- **Nitrogen Rule:** A neutral organic molecule ($\mathrm{C, H, O, N, X, S}$) has an **odd** nominal molecular mass if and only if it contains an **odd number of nitrogen atoms**.
- **Halogen $\mathrm{M} + 2$ Signatures:** One $\ce{Cl}$ ($75.8\%\;\ce{^{35}Cl}$, $24.2\%\;\ce{^{37}Cl}$) gives a characteristic **$3 : 1$** $\mathrm{M} : (\mathrm{M} + 2)$ doublet; one $\ce{Br}$ ($50.7\%\;\ce{^{79}Br}$, $49.3\%\;\ce{^{81}Br}$) gives a **$1 : 1$** $\mathrm{M} : (\mathrm{M} + 2)$ doublet.
- **High-Resolution MS ($\mathrm{HRMS}$):** Measures mass to $4$ decimal places ($\pm 0.0005\;\mathrm{u}$), unambiguously distinguishing isobaric formulas like $\ce{C5H10O}$ ($86.0732\;\mathrm{u}$) vs. $\ce{C6H14}$ ($86.1096\;\mathrm{u}$).

**Infrared ($\mathrm{IR}$) Spectroscopy:** Bond stretching wavenumbers obey Hooke's law:
$$\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}, \qquad \mu = \dfrac{m_1 m_2}{m_1 + m_2}$$
Stiffer bonds (higher $k$: triple $>$ double $>$ single) and lighter atoms (small $\mu_{\ce{X-H}} \approx 1$) absorb at higher wavenumbers:
- **$\ce{O-H}$ (alcohol, H-bonded):** very broad, strong, $3200\text{ to }3600\;\mathrm{cm^{-1}}$ (carboxylic acid $\ce{O-H}$: ultra-broad $2500\text{ to }3300\;\mathrm{cm^{-1}}$).
- **$\ce{N-H}$:** $3300\text{ to }3500\;\mathrm{cm^{-1}}$ ($2$ spikes for $1^\circ\;\ce{RNH2}$, $1$ spike for $2^\circ\;\ce{R2NH}$).
- **$\ce{C-H}$ hybridization markers:** $sp\;\ce{C-H}$ ($\approx 3300$), $sp^2\;\ce{C-H}$ ($3010\text{ to }3100$), $sp^3\;\ce{C-H}$ ($2850\text{ to }2980\;\mathrm{cm^{-1}}$).
- **Triple bonds ($\ce{C#N}$, $\ce{C#C}$):** $2100\text{ to }2260\;\mathrm{cm^{-1}}$.
- **Carbonyl ($\ce{C=O}$) resonance-stiffness ladder:** acyl chloride ($1800$) $>$ anhydride ($1810, 1760$) $>$ ester ($1735$) $>$ aldehyde ($1725$) $>$ ketone ($1715$) $>$ carboxylic acid ($1710$) $>$ conjugated $\ce{C=O}$ ($1685$) $>$ amide ($1650\;\mathrm{cm^{-1}}$, lowered because $\ce{N -> C=O}$ resonance reduces $\ce{C=O}$ double-bond order).`,
        },
        {
          id: 'chem-26-6-b2',
          heading: String.raw`2. Proton ($^{1}\mathrm{H}$) NMR: Chemical Shift $\delta$, Integration, and $n + 1$ Spin-Spin Splitting`,
          bodyTex: String.raw`In an external magnetic field $B_0$, spin-$1/2$ $^{1}\mathrm{H}$ nuclei precess at the **Larmor frequency** $\nu_0 = \dfrac{\gamma B_0}{2\pi}$. To make spectra independent of magnet strength ($300\text{ vs. }600\;\mathrm{MHz}$), peak positions are reported as dimensionless **chemical shifts $\delta$ (in $\mathrm{ppm}$)** relative to tetramethylsilane ($\mathrm{TMS}$, $\ce{Si(CH3)4}$, $\delta = 0\;\mathrm{ppm}$):
$$\delta\;(\mathrm{ppm}) = \dfrac{\nu_{\mathrm{sample}} - \nu_{\mathrm{TMS}}}{\nu_0\;(\mathrm{MHz})}$$
(where numerator is in $\mathrm{Hz}$ and spectrometer frequency $\nu_0$ is in $\mathrm{MHz}$).

**Four Pieces of Structural Information in $^{1}\mathrm{H}$ NMR:**
1. **Number of signals:** Counts **symmetry-inequivalent** proton sets (homotopic and enantiotopic protons give one signal; diastereotopic protons adjacent to a chiral center give separate signals).
2. **Chemical shift ($\delta$, downfield = deshielded by electronegativity or magnetic ring-current anisotropy):**
   - Alkyl $\ce{R-CH3 / R2CH2}$: $0.8\text{ to }1.8\;\mathrm{ppm}$
   - Allylic / $\alpha$ to carbonyl ($\ce{CH-C=O}$): $2.0\text{ to }2.6\;\mathrm{ppm}$
   - Adjacent to electronegative atom ($\ce{O-CH}$, $\ce{Cl-CH}$): $3.2\text{ to }4.6\;\mathrm{ppm}$
   - Vinylic ($\ce{C=CH}$): $4.6\text{ to }6.5\;\mathrm{ppm}$
   - Aromatic ($\ce{Ar-H}$, strong diamagnetic ring-current deshielding): $6.5\text{ to }8.5\;\mathrm{ppm}$
   - Aldehyde ($\ce{R-CHO}$): $9.5\text{ to }10.2\;\mathrm{ppm}$; Carboxylic acid ($\ce{R-COOH}$): $10.5\text{ to }13.0\;\mathrm{ppm}$.
3. **Peak integration area:** Strictly proportional to the **relative number of protons** in each signal.
4. **Spin-spin splitting ($n + 1$ rule) & coupling constant $J$ ($\mathrm{Hz}$, field-independent):** A proton with $n$ equivalent vicinal ($3$-bond) neighbors splits into **$n + 1$ lines** with Pascal-triangle intensities ($1:1$ doublet, $1:2:1$ triplet, $1:3:3:1$ quartet). Classic signature: an **ethyl group** ($\ce{-CH2CH3}$) gives a $3\mathrm{H}$ triplet and $2\mathrm{H}$ quartet sharing the same $J \approx 7\;\mathrm{Hz}$. For alkenes, $J_{\mathit{trans}} \approx 12\text{ to }18\;\mathrm{Hz}$ clearly distinguishes $(E)$ from $J_{\mathit{cis}} \approx 6\text{ to }12\;\mathrm{Hz}$ $(Z)$.`,
        },
        {
          id: 'chem-26-6-b3',
          heading: String.raw`3. $^{13}\mathrm{C}$ Broadband-Decoupled NMR, DEPT, and Integrated Spectral Solving`,
          bodyTex: String.raw`Natural carbon contains $1.1\%$ spin-$1/2$ $^{13}\mathrm{C}$. Broadband proton decoupling collapses every $^{13}\mathrm{C}\text{-}^{1}\mathrm{H}$ coupling so **each symmetry-unique carbon appears as a single sharp singlet** across a wide $0\text{ to }220\;\mathrm{ppm}$ window (virtually eliminating peak overlap):
- $sp^3$ alkane $\ce{C}$: $5\text{ to }50\;\mathrm{ppm}$ ($50\text{ to }80\;\mathrm{ppm}$ when bonded to $\ce{O/N/X}$).
- Alkynes ($\ce{C#C}$) & nitriles ($\ce{C#N}$): $65\text{ to }120\;\mathrm{ppm}$.
- Alkenes & aromatics ($\ce{C=C}$): $110\text{ to }160\;\mathrm{ppm}$ (note an unsymmetrical $p$-disubstituted benzene ($\ce{X \neq Y}$) exhibits **$4$** aromatic $^{13}\mathrm{C}$ signals due to symmetry, vs. **$6$** for an unsymmetrical $o$- or $m$-disubstituted ring).
- Carbonyls ($\ce{C=O}$): **esters/amides/acids** ($165\text{ to }185\;\mathrm{ppm}$) vs. **aldehydes/ketones** ($190\text{ to }220\;\mathrm{ppm}$).

**DEPT-$135$ Editing:** Directly classifies carbon multiplicity: $\ce{CH3}$ and $\ce{CH}$ point **upward**, $\ce{CH2}$ points **downward**, and **quaternary carbons ($\ce{C}$ with zero attached H) are absent**.

**4-Step Integrated Structure-Solving Workflow:**
1. Compute **$\mathrm{DoU}$** from the formula (or MS $\mathrm{M}^{+\bullet}$ + $\mathrm{M}+2$).
2. Read **IR** to lock in $\ce{O-H}$, $\ce{N-H}$, $\ce{C=O}$, or $\ce{C#N}$ functional groups.
3. Count symmetry-distinct carbons and carbonyl type in **$^{13}\mathrm{C}$ / DEPT**.
4. Assemble spin-coupled fragments from **$^{1}\mathrm{H}$ NMR** ($n + 1$ splitting, integration, $\delta$, and $J$) and verify that every signal is accounted for.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-26-6-ex1',
          number: '26.6.1',
          title: String.raw`Mass Spec Halogen Identification and Hooke's Law IR Deuterium Shift`,
          promptTex: String.raw`(a) An unknown organic compound displays a molecular-ion cluster at $m/z = 122$ ($100\%$) and $m/z = 124$ ($98\%$). Identify the halogen present, apply the nitrogen rule, and deduce the molecular formula assuming a saturated bromoalkane $\ce{C_nH_{2n+1}Br}$. (b) A sharp free alcohol $\ce{O-H}$ stretch appears at $3350\;\mathrm{cm^{-1}}$. Using Hooke's law ($\tilde{\nu} \propto \mu^{-1/2}$ with $m_{\ce{O}} = 16.00\;\mathrm{u}$, $m_{\ce{H}} = 1.0078\;\mathrm{u}$, $m_{\ce{D}} = 2.0141\;\mathrm{u}$), predict the exact wavenumber of the deuterated $\ce{O-D}$ stretch.`,
          stepsNote: String.raw`A $1:1$ $\mathrm{M}:(\mathrm{M}+2)$ doublet is the signature of one $\ce{Br}$ atom ($79$ and $81\;\mathrm{u}$); in (b), keep force constant $k$ unchanged under isotopic substitution.`,
          solutionTex: String.raw`(a) **Mass Spec analysis:**
- The nearly $1:1$ doublet at $m/z = 122$ and $124$ proves **one bromine atom** ($\ce{^{79}Br}$ and $\ce{^{81}Br}$).
- Even nominal mass ($122$) means **zero** (or an even number of) nitrogens.
- Subtracting $\ce{^{79}Br}$ ($79$) leaves $122 - 79 = 43\;\mathrm{u} = \ce{C3H7}$ ($3 \times 12 + 7 = 43$) $\implies$ **bromopropane ($\ce{C3H7Br}$)**.

(b) **IR isotopic shift ($\ce{O-H} \to \ce{O-D}$):**
$$\mu_{\ce{O-H}} = \dfrac{(16.00)(1.0078)}{16.00 + 1.0078} = 0.9481\;\mathrm{u}, \qquad \mu_{\ce{O-D}} = \dfrac{(16.00)(2.0141)}{16.00 + 2.0141} = 1.7889\;\mathrm{u}$$
$$\tilde{\nu}_{\ce{O-D}} = \tilde{\nu}_{\ce{O-H}}\sqrt{\dfrac{\mu_{\ce{O-H}}}{\mu_{\ce{O-D}}}} = (3350\;\mathrm{cm^{-1}})\sqrt{\dfrac{0.9481}{1.7889}} = (3350)(0.7280) = 2439\;\mathrm{cm^{-1}}$$`,
        },
        {
          id: 'chem-26-6-ex2',
          number: '26.6.2',
          title: String.raw`Converting $^{1}\mathrm{H}$ NMR Chemical Shift and Coupling Constant $J$ at $400\;\mathrm{MHz}$`,
          promptTex: String.raw`On a $400.0\;\mathrm{MHz}$ NMR spectrometer, an ethyl ester $\ce{-OCH2CH3}$ methylene quartet is centered at $\delta = 4.37\;\mathrm{ppm}$ with adjacent quartet lines separated by $J = 7.1\;\mathrm{Hz}$. (a) Calculate the quartet's center frequency downfield from $\mathrm{TMS}$ in $\mathrm{Hz}$, and the spacing between adjacent lines in $\mathrm{ppm}$. (b) If the same sample is re-recorded on a $600.0\;\mathrm{MHz}$ spectrometer, what happens to $\delta$ (in $\mathrm{ppm}$), center frequency (in $\mathrm{Hz}$), and $J$ (in $\mathrm{Hz}$)?`,
          stepsNote: String.raw`Remember $\delta\;(\mathrm{ppm})$ and $J\;(\mathrm{Hz})$ are strictly **field-independent**, whereas $\Delta\nu\;(\mathrm{Hz}) = \delta \cdot \nu_0$ scales linearly with $B_0$.`,
          solutionTex: String.raw`(a) At $\nu_0 = 400.0\;\mathrm{MHz}$:
$$\nu_{\mathrm{center}} - \nu_{\mathrm{TMS}} = (4.37\;\mathrm{ppm})(400.0\;\mathrm{Hz\cdot ppm^{-1}}) = 1748\;\mathrm{Hz}$$
$$\Delta\delta_{\mathrm{line}} = \dfrac{7.1\;\mathrm{Hz}}{400.0\;\mathrm{Hz\cdot ppm^{-1}}} = 0.0178\;\mathrm{ppm}$$

(b) At $\nu_0 = 600.0\;\mathrm{MHz}$:
- **Chemical shift $\delta$:** Unchanged at **$4.37\;\mathrm{ppm}$**.
- **Center frequency from $\mathrm{TMS}$:** Scales by $1.5\times$ to $(4.37)(600.0) = \mathbf{2622\;\mathrm{Hz}}$.
- **Coupling constant $J$:** Strictly unchanged at **$7.1\;\mathrm{Hz}$** (so the multiplet appears $1.5\times$ narrower on the $\mathrm{ppm}$ scale, significantly improving spectral resolution).`,
        },
        {
          id: 'chem-26-6-ex3',
          number: '26.6.3',
          title: String.raw`Integrated Structure Elucidation of $\ce{C9H10O2}$ from MS, IR, $^{1}\mathrm{H}$, and $^{13}\mathrm{C}$ NMR`,
          promptTex: String.raw`An aromatic ester of formula $\ce{C9H10O2}$ shows:
- **IR:** strong $\ce{C=O}$ at $1720\;\mathrm{cm^{-1}}$, no $\ce{O-H}$ stretch.
- **$^{1}\mathrm{H}$ NMR:** $\delta\;8.05\;(2\mathrm{H},\;\text{d})$, $7.55\;(1\mathrm{H},\;\text{t})$, $7.44\;(2\mathrm{H},\;\text{t})$, $4.37\;(2\mathrm{H},\;\text{q},\;J = 7.1\;\mathrm{Hz})$, $1.39\;(3\mathrm{H},\;\text{t},\;J = 7.1\;\mathrm{Hz})$.
- **$^{13}\mathrm{C}$ NMR:** $7$ signals total, including $166.7\;\mathrm{ppm}$ (ester $\ce{C=O}$).

Deduce the exact structure and explain how the $^{1}\mathrm{H}$ NMR cleanly distinguishes it from its constitutional isomer **benzyl acetate** ($\ce{C6H5CH2OCOCH3}$).`,
          stepsNote: String.raw`Compute $\mathrm{DoU}$ first, identify the monosubstituted phenyl ring ($5\mathrm{H}$) and spin-coupled ethyl group ($2\mathrm{H}$ q + $3\mathrm{H}$ t), and check the downfield shift of the $\ce{CH2}$ quartet.`,
          solutionTex: String.raw`1. **$\mathrm{DoU}$:** $9 + 1 - \dfrac{10}{2} = 5$ ($1$ benzene ring $= 4$ $+$ $1$ ester $\ce{C=O} = 1$).
2. **Aromatic region ($5\mathrm{H}$ total: $2\mathrm{H} + 1\mathrm{H} + 2\mathrm{H}$):** Classic monosubstituted phenyl ring ($\ce{C6H5-}$) whose two *ortho* protons are deshielded to $8.05\;\mathrm{ppm}$ by an attached **carbonyl** group ($\ce{C6H5-C=O}$).
3. **Aliphatic region:** A $2\mathrm{H}$ quartet at $4.37\;\mathrm{ppm}$ coupled ($J = 7.1\;\mathrm{Hz}$) to a $3\mathrm{H}$ triplet at $1.39\;\mathrm{ppm}$ is an unmistakable **ethoxy group ($\ce{-OCH2CH3}$)** directly bonded to the ester oxygen (explaining $\delta = 4.37\;\mathrm{ppm}$).
4. **Structure:** **Ethyl benzoate ($\ce{C6H5COOCH2CH3}$)**, matching all $7$ $^{13}\mathrm{C}$ signals ($4$ aromatic $+$ $1\;\ce{C=O}$ $+$ $2$ ethyl) and conjugated ester IR ($1720\;\mathrm{cm^{-1}}$).
5. **Contrast with benzyl acetate ($\ce{C6H5CH2OCOCH3}$):** Benzyl acetate would show **two unsplit singlets** ($2\mathrm{H}$ benzylic $\ce{CH2}$ at $5.1\;\mathrm{ppm}$ and $3\mathrm{H}$ acetyl $\ce{CH3}$ at $2.1\;\mathrm{ppm}$), with zero quartet/triplet splitting.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-26-6-pp1',
          number: '26.6.1',
          title: String.raw`Counting Symmetry-Distinct $^{13}\mathrm{C}$ NMR Signals in Dichlorobenzene Isomers`,
          difficulty: 'Foundational',
          promptTex: String.raw`How many $^{13}\mathrm{C}$ NMR signals appear for each constitutional isomer of dichlorobenzene ($\ce{C6H4Cl2}$): (a) $o$-dichlorobenzene ($1,2$), (b) $m$-dichlorobenzene ($1,3$), and (c) $p$-dichlorobenzene ($1,4$)?`,
          hintTex: String.raw`Identify mirror planes and $C_2$ axes mapping chemically equivalent ring carbons onto each other.`,
          solutionTex: String.raw`- (a) **$o$-Dichlorobenzene ($1,2$):** **$3$** signals ($\mathrm{C1/C2}$, $\mathrm{C3/C6}$, $\mathrm{C4/C5}$).
- (b) **$m$-Dichlorobenzene ($1,3$):** **$4$** signals ($\mathrm{C1/C3}$, $\mathrm{C2}$, $\mathrm{C4/C6}$, $\mathrm{C5}$).
- (c) **$p$-Dichlorobenzene ($1,4$):** **$2$** signals ($\mathrm{C1/C4}$, and all four $\mathrm{C2/C3/C5/C6}$ equivalent).
$^{13}\mathrm{C}$ signal counting distinguishes all three isomers unambiguously.`,
        },
        {
          id: 'chem-26-6-pp2',
          number: '26.6.2',
          title: String.raw`Distinguishing Butan-$2$-one from Butanal and Methyl Propanoate via IR & NMR`,
          difficulty: 'Standard',
          promptTex: String.raw`An unknown compound of formula $\ce{C4H8O}$ shows a strong IR peak at $1715\;\mathrm{cm^{-1}}$, zero IR peaks above $3000\;\mathrm{cm^{-1}}$, and $^{1}\mathrm{H}$ NMR signals at $\delta\;2.45\;(2\mathrm{H},\;\text{q})$, $2.14\;(3\mathrm{H},\;\text{s})$, and $1.06\;(3\mathrm{H},\;\text{t})$. Identify the exact structure and explain why butanal ($\ce{CH3CH2CH2CHO}$) is ruled out.`,
          hintTex: String.raw`Look for the spin-coupled ethyl group ($\ce{-CH2CH3}$) plus an isolated methyl singlet adjacent to a carbonyl ($\ce{CH3-C=O}$).`,
          solutionTex: String.raw`$\mathrm{DoU} = 4 + 1 - \dfrac{8}{2} = 1$ (one $\ce{C=O}$ at $1715\;\mathrm{cm^{-1}}$). The $2\mathrm{H}$ quartet ($2.45\;\mathrm{ppm}$) $+$ $3\mathrm{H}$ triplet ($1.06\;\mathrm{ppm}$) is $\ce{CH3CH2-C=O}$, and the $3\mathrm{H}$ singlet ($2.14\;\mathrm{ppm}$) is $\ce{CH3-C=O}$, unambiguously identifying **butan-$2$-one ($\ce{CH3COCH2CH3}$)**. Butanal is ruled out immediately because it lacks a $3\mathrm{H}$ singlet and would show a diagnostic $1\mathrm{H}$ aldehyde peak near $9.8\;\mathrm{ppm}$.`,
        },
        {
          id: 'chem-26-6-pp3',
          number: '26.6.3',
          title: String.raw`Deriving the Hooke's Law Reduced-Mass Ratio for Isotopic IR Shifts`,
          difficulty: 'Derivation',
          promptTex: String.raw`Within the Born-Oppenheimer approximation, replacing $\ce{^1H}$ by $\ce{^2D}$ leaves the electronic potential curve (and harmonic force constant $k$) unchanged. Starting from $\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}$ with $\mu = \dfrac{m_X m_H}{m_X + m_H}$, derive the exact ratio $\dfrac{\tilde{\nu}_{\ce{X-D}}}{\tilde{\nu}_{\ce{X-H}}}$ in terms of $m_X$, $m_H$, and $m_D$, and evaluate its limiting value as $m_X \to \infty$.`,
          hintTex: String.raw`Divide $\tilde{\nu}_{\ce{X-D}}$ by $\tilde{\nu}_{\ce{X-H}}$ so $2\pi c$ and $k$ cancel, then take $m_X \to \infty$.`,
          solutionTex: String.raw`Dividing the two harmonic frequencies cancels $\dfrac{1}{2\pi c}$ and $\sqrt{k}$ identically:
$$\dfrac{\tilde{\nu}_{\ce{X-D}}}{\tilde{\nu}_{\ce{X-H}}} = \sqrt{\dfrac{\mu_{\ce{X-H}}}{\mu_{\ce{X-D}}}} = \sqrt{\dfrac{m_H(m_X + m_D)}{m_D(m_X + m_H)}}$$
As the heavy partner mass $m_X \to \infty$, $\dfrac{m_X + m_D}{m_X + m_H} \to 1$, giving the classic isotopic shift limit:
$$\lim_{m_X \to \infty} \dfrac{\tilde{\nu}_{\ce{X-D}}}{\tilde{\nu}_{\ce{X-H}}} = \sqrt{\dfrac{m_H}{m_D}} \approx \sqrt{\dfrac{1}{2}} = 0.707$$
(For $\ce{O-H}$ with finite $m_{\ce{O}} = 16$, the exact factor is slightly higher at $0.728$.)`,
        },
      ],
      formulaSheet: [
        {
          name: 'Hooke IR Vibrational Wavenumber',
          formulaTex: String.raw`\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}, \qquad \mu = \dfrac{m_1 m_2}{m_1 + m_2}`,
          conditionNote: String.raw`Higher bond order ($k$) and lighter atoms ($\mu$) shift IR absorptions to higher $\mathrm{cm^{-1}}$.`,
        },
        {
          name: 'NMR Chemical Shift & Larmor Frequency',
          formulaTex: String.raw`\nu_0 = \dfrac{\gamma B_0}{2\pi}, \qquad \delta\;(\mathrm{ppm}) = \dfrac{\nu_{\mathrm{sample}} - \nu_{\mathrm{TMS}}}{\nu_0\;(\mathrm{MHz})}`,
          conditionNote: String.raw`Both $\delta$ ($\mathrm{ppm}$) and coupling constant $J$ ($\mathrm{Hz}$) are independent of magnet strength $B_0$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming the peak multiplicity ($n + 1$) counts the protons *giving* the signal rather than the **neighboring** protons; a $3\mathrm{H}$ triplet means $3$ equivalent protons sitting next to **$2$** neighbors ($\ce{CH3-CH2-}$).`,
        String.raw`Thinking coupling constant $J$ (in $\mathrm{Hz}$) doubles when moving from a $300\;\mathrm{MHz}$ to a $600\;\mathrm{MHz}$ NMR magnet; $J$ is an intrinsic through-bond nuclear spin interaction that remains strictly constant in $\mathrm{Hz}$.`,
        String.raw`Forgetting that $^{13}\mathrm{C}$ NMR peak heights are not reliably proportional to carbon counts (especially weak quaternary carbons), unlike $^{1}\mathrm{H}$ NMR integrations.`,
      ],
    },
  ],
};

export default chapter;
