import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 26,
  title: 'Structure of Organic Compounds',
  subtitle: 'Alkanes, IUPAC nomenclature, and Newman/chair conformational & anomeric stereoelectronics; chirality, CIP (R)/(S) stereocenters, and (E)/(Z) alkenes; unsaturated hydrocarbons, aromaticity, and organic functional groups.',
  sections: [
    {
      id: 'chem-26-1',
      chapterNumber: 26,
      sectionCode: '26.1',
      title: 'Alkanes, IUPAC Nomenclature, and Conformational / Anomeric Analysis',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-5', 'chem-11-1'],
      learningObjectives: [
        String.raw`Apply systematic **IUPAC nomenclature** to branched alkanes, cycloalkanes, and haloalkanes.`,
        String.raw`Analyze torsional/steric strain in **Newman projections** (staggered anti vs. gauche vs. eclipsed butane) and **chair cyclohexanes** (axial vs. equatorial $1,3$-diaxial $A$-values).`,
        String.raw`Explain the **anomeric effect** ($n_{\mathrm{O}} \to \sigma^*_{\mathrm{C-X}}$ hyperconjugation) stabilizing axial electronegative substituents adjacent to ring oxygen in pyranose sugars.`,
      ],
      overviewTex: String.raw`Carbon's ability to form four strong covalent bonds in chains and rings generates millions of **organic structures**. Single bonds rotate freely through staggered and eclipsed **conformations**, while six-membered rings adopt strain-free **chair conformations** where bulky substituents strongly prefer **equatorial** sites, unless stabilizing $n \to \sigma^*$ hyperconjugation triggers the **anomeric effect**.

\chemdiagram{ps055-anomeric-scheme}`,
      lectureBlocks: [
        {
          id: 'chem-26-1-chairs-anomeric',
          heading: '1. Newman Gauche Strain, Chair Flip & Stereoelectronic Anomeric Effect',
          bodyTex: String.raw`In **chair cyclohexane**, a ring flip converts all six **axial** bonds into **equatorial** bonds (and vice versa) while keeping *up/down* (*cis/trans*) stereochemistry strictly invariant. The equatorial preference energy ($-\Delta G^\circ = A$-value) grows steeply with substituent sterics ($\ce{CH3}$: $7.3\;\mathrm{kJ\cdot mol^{-1}}$; $t$-butyl: $>20\;\mathrm{kJ\cdot mol^{-1}}$, locking the ring.), giving equilibrium ratio:
\begin{equation}
\dfrac{[\text{equatorial}]}{[\text{axial}]} = \exp\!\left(\dfrac{A\text{-value}}{RT}\right).
\end{equation}
In heterocycles like $\alpha$-glucosides, an electronegative axial group $\ce{X}$ places its low-lying $\sigma^*_{\mathrm{C-X}}$ antibonding orbital antiperiplanar ($180^\circ$) to the ring oxygen's lone pair $n_{\mathrm{O}}$, unlocking $n_{\mathrm{O}} \to \sigma^*_{\mathrm{C-X}}$ delocalization (**anomeric effect**) that favors the axial $\alpha$-anomer.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-26-1-1',
          number: 'Example 26.1.1',
          title: 'Chair Conformational Equilibrium of cis- vs. trans-1-tert-Butyl-4-methylcyclohexane',
          promptTex: String.raw`Using $A(\ce{CH3}) = 7.3\;\mathrm{kJ\cdot mol^{-1}}$ and $A(t\text{-Bu}) = 21.0\;\mathrm{kJ\cdot mol^{-1}}$ at $298\;\mathrm{K}$, determine the major chair conformer and equatorial/axial equilibrium ratio for **cis**- vs. **trans**-$1$-tert-butyl-$4$-methylcyclohexane.`,
          stepsNote: String.raw`Sketch $1,4$-relationships: $1,4$-*trans* places both groups equatorial in one chair and both axial in the flipped chair; $1,4$-*cis* forces one axial and one equatorial.`,
          solutionTex: String.raw`- **trans-$1,4$:** One chair puts **both** $t\text{-Bu}$ and $\ce{CH3}$ equatorial ($\Delta G^\circ = -(21.0 + 7.3) = -28.3\;\mathrm{kJ\cdot mol^{-1}}$), giving essentially $100\%$ di-equatorial conformer ($K \approx 9.1\times 10^4$).
- **cis-$1,4$:** One group MUST be axial in each chair. Putting bulky $t\text{-Bu}$ equatorial and smaller $\ce{CH3}$ axial costs only $7.3\;\mathrm{kJ\cdot mol^{-1}}$ (vs. $21.0$ if flipped), favoring $t\text{-Bu}$(eq)/$\ce{CH3}$(ax) by $\Delta\Delta G^\circ = 21.0 - 7.3 = 13.7\;\mathrm{kJ\cdot mol^{-1}}$:
$$K = \exp\!\left(\dfrac{13700}{8.3145\times 298}\right) = 252 : 1.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-26-1-1',
          number: '26.1',
          title: 'Butane Newman Anti vs. Gauche Population',
          difficulty: 'Foundational',
          promptTex: String.raw`Each $\ce{CH3/CH3}$ gauche interaction in butane costs $+3.8\;\mathrm{kJ\cdot mol^{-1}}$ relative to the anti conformer. Calculate the $\text{anti}/\text{gauche}$ equilibrium ratio (remember there are **$2$** equivalent gauche conformers.) at $298\;\mathrm{K}$.`,
          hintTex: String.raw`Evaluate $K_{\mathrm{single}} = e^{-3800/(RT)}$, then double for the $2$ degenerate gauche wells.`,
          solutionTex: String.raw`Each gauche conformer has relative Boltzmann weight $e^{-3800/2478} = 0.216$; with $2$ gauche wells, $\text{anti} : \text{total gauche} = 1 : 0.432$ ($\approx 70\%$ anti, $30\%$ gauche).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Chair Conformational Equilibrium',
          formulaTex: String.raw`\Delta G^\circ_{\mathrm{ax}\to\mathrm{eq}} = -A, \qquad K = \exp\!\left(\dfrac{A}{RT}\right)`,
          conditionNote: 'For 1,4-trans and 1,2-trans or 1,3-cis rings, both substituents can occupy equatorial sites simultaneously.',
        },
      ],
      commonMistakes: [
        'Confusing "cis/trans" (same/opposite face of ring, invariant on flipping) with "axial/equatorial" (which invert during every chair flip).',
      ],
    },
    {
      id: 'chem-26-2',
      chapterNumber: 26,
      sectionCode: '26.2',
      title: 'Stereochemistry: Chirality, CIP (R)/(S) Configurations, Meso Compounds, and (E)/(Z) Alkenes',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-5', 'chem-26-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: 'Verify presence or absence of mirror planes σ and inversion centers i in 3D structures.',
        },
      ],
      learningObjectives: [
        String.raw`Determine molecular **chirality** by testing for improper symmetry planes/inversion ($S_n, \sigma, i$) and distinguish **enantiomers**, **diastereomers**, and **meso** isomers.`,
        String.raw`Assign **Cahn–Ingold–Prelog (CIP) $(R)/(S)$** absolute configurations at chiral tetrahedral centers and **$(E)/(Z)$** across alkenes.`,
        String.raw`Calculate **optical purity / enantiomeric excess ($\mathrm{ee}$)** from specific rotations $[\alpha]$.`,
      ],
      overviewTex: String.raw`Three-dimensional arrangement of identical bonds creates **stereoisomers** whose biological interactions (odor, enzyme binding, pharmacology) differ substantially. Assigning exact **Cahn–Ingold–Prelog $(R)/(S)$** descriptors and recognizing **meso** internal symmetry planes classify chiral molecules unambiguously without relying on arbitrary 2D orientations.`,
      lectureBlocks: [
        {
          id: 'chem-26-2-cip-ee',
          heading: '1. CIP Priority Rules & Enantiomeric Excess',
          bodyTex: String.raw`1. Rank the four atoms attached to the stereocenter by **atomic number $Z$** ($1 = \text{highest}$, $4 = \text{lowest}$); break ties by stepping outward along the highest-$Z$ branch (double bonds count as two single attachments to that atom).
2. With group $4$ pointing **away (dashed)**, trace $1 \to 2 \to 3$: clockwise $= \mathbf{(R)}$, counterclockwise $= \mathbf{(S)}$ (if group $4$ is wedged/forward, reverse the apparent reading.).

For a chiral mixture of specific rotation $[\alpha]_{\mathrm{obs}}$ vs. pure enantiomer $[\alpha]_{\mathrm{pure}}$:
\begin{equation}
\%\;\mathrm{ee} = \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|}\times 100\% = |\%R - \%S|.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-26-2-1',
          number: 'Example 26.2.1',
          title: 'CIP (R)/(S), Tartaric Acid Meso Symmetry & Optical Purity',
          promptTex: String.raw`(a) Assign $(R)/(S)$ to $(+)$-lactic acid, $\ce{CH3-CH(OH)-COOH}$, drawn with $\ce{-OH}$ wedged, $\ce{-H}$ dashed, $\ce{-COOH}$ up, and $\ce{-CH3}$ down-left. (b) Explain why $(2R,3S)$-tartaric acid is optically inactive. (c) Pure $(R)$-carvone has $[\alpha]_D = -62.0^\circ$. A sample shows $[\alpha]_D = -49.6^\circ$; find the percentages of $(R)$ and $(S)$ enantiomers.`,
          stepsNote: String.raw`Check highest-$Z$ priority at the stereocenter: $\ce{-OH}$ ($\mathrm{O}=8$) $>$ $\ce{-COOH}$ ($\mathrm{C(O,O,O)}$) $>$ $\ce{-CH3}$ ($\mathrm{C(H,H,H)}$) $>$ $\ce{-H}$.`,
          solutionTex: String.raw`(a) Priorities: $1 = \ce{-OH}$, $2 = \ce{-COOH}$, $3 = \ce{-CH3}$, $4 = \ce{-H}$ (already dashed away). Tracing $1\;(\text{wedge/right}) \to 2\;(\text{up}) \to 3\;(\text{down-left})$ runs **counterclockwise $\implies (S)$-lactic acid**.
(b) $(2R,3S)$-tartaric acid possesses an internal mirror plane bisecting the $\mathrm{C2\text{–}C3}$ bond, making it an achiral **meso** compound ($0^\circ$ rotation).
(c) $\%\;\mathrm{ee} = \dfrac{49.6}{62.0}\times 100\% = 80.0\%$ excess of $(R)$. Since $\%R + \%S = 100\%$ and $\%R - \%S = 80.0\%$:
$$\%(R) = 90.0\%, \qquad \%(S) = 10.0\%.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-26-2-1',
          number: '26.2',
          title: 'Assigning Alkene (E)/(Z) Configuration',
          difficulty: 'Foundational',
          promptTex: String.raw`Assign $(E)$ or $(Z)$ to $1$-bromo-$1$-chloro-$2$-methylbut-$1$-ene: $\ce{Br(Cl)C=C(CH3)(CH2CH3)}$.`,
          hintTex: String.raw`Compare $\ce{Br}$ ($Z=35$) vs. $\ce{Cl}$ ($Z=17$) on $\mathrm{C1}$, and $\ce{-CH2CH3}$ vs. $\ce{-CH3}$ on $\mathrm{C2}$.`,
          solutionTex: String.raw`If $\ce{Br}$ (priority 1) and $\ce{-CH2CH3}$ (priority 1) sit on the **same side** of $\ce{C=C}$, the isomer is **$(Z)$** (*zusammen*); if on opposite sides, **$(E)$** (*entgegen*).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Enantiomeric Excess (ee)',
          formulaTex: String.raw`\%\;\mathrm{ee} = \dfrac{|[\alpha]_{\mathrm{obs}}|}{|[\alpha]_{\mathrm{pure}}|}\times 100\% = |\%R - \%S|`,
          conditionNote: 'An 80% ee sample is NOT 80:20; it is 90:10.',
        },
      ],
      commonMistakes: [
        'Saying 80% ee means 80% major + 20% minor enantiomer (80% − 20% would only be 60% ee).',
        'Assuming (R)/(S) configuration correlates directly with (+) or (−) optical rotation sign.',
      ],
    },
    {
      id: 'chem-26-3',
      chapterNumber: 26,
      sectionCode: '26.3',
      title: 'Alkenes, Alkynes, Aromatic Hydrocarbons, and Organic Functional Groups',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-11-2', 'chem-11-6', 'chem-26-2'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Hückel Molecular Orbital Explorer',
          context: 'Analyze benzene, naphthalene, and heterocyclic aromatic pi systems.',
        },
        {
          pageId: 'morse-oscillator',
          label: 'Morse Potential & Anharmonic Oscillator',
          context: 'Connect functional-group C=O, O–H, and C–H bond stiffness to diagnostic IR frequencies.',
        },
      ],
      learningObjectives: [
        String.raw`Compute **degree of unsaturation ($\mathrm{DoU}$ / $\mathrm{IHD}$)** $= C + 1 - \dfrac{H + X - N}{2}$ to deduce rings + $\pi$ bonds directly from molecular formula.`,
        String.raw`Identify and name the major **organic functional groups** (alcohols, ethers, aldehydes, ketones, carboxylic acids, esters, amides, amines, nitriles, arenes).`,
        String.raw`Connect functional-group $\mathrm{IR}$ stretching frequencies ($\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}}$) and NMR chemical shifts to structural elucidation.`,
      ],
      overviewTex: String.raw`Before drawing any organic structure from its molecular formula $\mathrm{C_c H_h N_n O_o X_x}$, the **degree of unsaturation** immediately counts the exact sum of rings plus $\pi$ bonds. Combined with recognizing canonical **functional groups** (alcohols, carbonyls, carboxylic acid derivatives, amines, and aromatic arenes), chemists decode structure rapidly via infrared ($\mathrm{IR}$) bond vibrations and hydrogen-bonding trends.`,
      lectureBlocks: [
        {
          id: 'chem-26-3-dou-fg',
          heading: '1. Index of Hydrogen Deficiency (DoU) & Functional-Group IR Benchmarks',
          bodyTex: String.raw`Because each ring or $\pi$ bond removes $2$ hydrogens relative to a saturated alkane $\ce{C_cH_{2c+2}}$ (oxygen is divalent and ignored; halogens count like H; trivalent nitrogen adds $1$ H):
\begin{equation}
\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}.
\end{equation}
A benzene ring contributes $\mathrm{DoU} = 4$ ($1\text{ ring} + 3\;\pi$), an alkyne $\mathrm{DoU} = 2$, and a carbonyl ($\ce{C=O}$) $\mathrm{DoU} = 1$.

Harmonic Hooke scaling $\tilde{\nu} \propto \sqrt{\dfrac{k}{\mu}}$ places diagnostic $\mathrm{IR}$ absorptions cleanly:
- **Broad $\ce{O-H}$ / $\ce{N-H}$:** $3200\text{–}3600\;\mathrm{cm^{-1}}$ (tiny reduced mass $\mu_{\ce{X-H}} \approx 1$).
- **$\ce{C#N}$ / $\ce{C#C}$:** $2100\text{–}2260\;\mathrm{cm^{-1}}$ (high bond stiffness $k$).
- **Strong $\ce{C=O}$:** $1650\text{–}1780\;\mathrm{cm^{-1}}$ (higher in esters/anhydrides, lower in conjugated/amide carbonyls).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-26-3-1',
          number: 'Example 26.3.1',
          title: 'Degree of Unsaturation & Functional Group Identification in Aspirin / Acetaminophen',
          promptTex: String.raw`Acetaminophen (paracetamol) has molecular formula $\ce{C8H9NO2}$ and shows an $\mathrm{IR}$ broad $\ce{O-H}/\ce{N-H}$ band near $3320\;\mathrm{cm^{-1}}$ plus a strong amide carbonyl stretch at $1655\;\mathrm{cm^{-1}}$. Compute its $\mathrm{DoU}$ and account for every ring and $\pi$ bond.`,
          stepsNote: String.raw`Watch the sign of nitrogen ($-N$ inside the subtracted fraction, i.e. $+N/2$.).`,
          solutionTex: String.raw`$$\mathrm{DoU} = 8 + 1 - \dfrac{9 + 0 - 1}{2} = 9 - 4 = 5.$$
Acetaminophen contains a benzene ring ($\mathrm{DoU} = 4$: $1\;\text{ring} + 3\;\pi$) plus one amide $\ce{C=O}$ group ($\mathrm{DoU} = 1$: $1\;\pi$), accounting for all $5$ degrees of unsaturation ($N$-$(4$-hydroxyphenyl)acetamide).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-26-3-1',
          number: '26.3',
          title: 'Identifying Functional Groups & DoU of Caffeine',
          difficulty: 'Foundational',
          promptTex: String.raw`Caffeine has molecular formula $\ce{C8H10N4O2}$. Calculate its Degree of Unsaturation ($\mathrm{DoU}$).`,
          hintTex: String.raw`Plug $C=8$, $H=10$, $N=4$ directly into $\mathrm{DoU} = C + 1 - \dfrac{H - N}{2}$.`,
          solutionTex: String.raw`$$\mathrm{DoU} = 8 + 1 - \dfrac{10 - 4}{2} = 9 - 3 = 6\quad (\text{2 fused rings} + 2\;\ce{C=O} + \ce{C=C} + \ce{C=N}).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Degree of Unsaturation (DoU)',
          formulaTex: String.raw`\mathrm{DoU} = C + 1 - \dfrac{H + X - N}{2}`,
          conditionNote: 'Halogens X = F, Cl, Br, I count like H; divalent O and S are omitted.',
        },
      ],
      commonMistakes: [
        'Subtracting N instead of adding N/2 in the DoU formula (trivalent N requires 1 extra H in saturated amines).',
      ],
    },
  ],
};

export default chapter;
