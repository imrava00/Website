import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 5,
  title: 'Introduction to Reactions in Aqueous Solutions',
  subtitle: 'Strong/weak electrolytes, net ionic equations, precipitation rules, acid–base neutralization & titration stoichiometry, and redox balancing.',
  sections: [
    {
      id: 'chem-5-1',
      chapterNumber: 5,
      sectionCode: '5.1',
      title: 'Aqueous Electrolytes, Net Ionic Equations, and Precipitation Reactions',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-4-2'],
      learningObjectives: [
        String.raw`Classify strong electrolytes (soluble salts, strong acids/bases), weak electrolytes (partially ionized \ce{CH3COOH}, \ce{NH3}), and nonelectrolytes.`,
        String.raw`Apply standard solubility guidelines to predict aqueous precipitation (\ce{AgCl}, \ce{BaSO4}, \ce{PbI2}, \ce{CaCO3}).`,
        String.raw`Convert molecular equations into **complete ionic** and spectator-free **net ionic** equations.`,
      ],
      overviewTex: String.raw`Water's high polarity ($\varepsilon_r \approx 78.4$) and hydrogen-bonding solvation shell enable ionic crystals and polar acids to dissociate into mobile hydrated ions (**electrolytes**). Writing **net ionic equations** strips away non-participating spectator ions to reveal the true chemical transformation: precipitation of an insoluble lattice, proton transfer, or electron exchange.`,
      lectureBlocks: [
        {
          id: 'chem-5-1-electrolytes',
          heading: '1. Electrolyte Strength & Writing Valid Net Ionic Equations',
          bodyTex: String.raw`Only **soluble strong electrolytes** (almost all \ce{Na^+, K^+, NH4^+}, \ce{NO3^-}, \ce{ClO4^-} salts; six strong mineral acids \ce{HCl, HBr, HI, HNO3, HClO4, H2SO4} [first proton]; Group 1 & heavy Group 2 hydroxides) are written as separated aqueous ions in complete ionic equations. Weak electrolytes (\ce{HF}, \ce{CH3COOH}, \ce{NH3}), insoluble solids, gases, and liquid \ce{H2O(l)} stay intact!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-1-1',
          number: 'Example 5.1.1',
          title: 'Net Ionic Equation & Gravimetric Precipitate Mass for BaSO4',
          promptTex: String.raw`Mixing $40.0\;\mathrm{mL}$ of $0.150\;\mathrm{M}\;\ce{Ba(NO3)2(aq)}$ with $60.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{Na2SO4(aq)}$ forms insoluble \ce{BaSO4(s)} ($M = 233.39\;\mathrm{g\cdot mol^{-1}}$). Write the net ionic equation and calculate the mass of \ce{BaSO4} formed plus remaining spectator molarities.`,
          stepsNote: String.raw`Cancel \ce{Na^+} and \ce{NO3^-} spectators cleanly, then find limiting ion moles.`,
          solutionTex: String.raw`Net ionic equation:
$$\ce{Ba^{2+}(aq) + SO4^{2-}(aq) -> BaSO4(s)}.$$
Initial ion moles:
$$n_{\ce{Ba^{2+}}} = (0.150)(0.0400) = 6.00 \times 10^{-3}\;\mathrm{mol}, \qquad n_{\ce{SO4^{2-}}} = (0.200)(0.0600) = 1.20 \times 10^{-2}\;\mathrm{mol}.$$
Since \ce{Ba^{2+}} is limiting ($6.00\;\mathrm{mmol}$):
$$m_{\ce{BaSO4}} = (6.00 \times 10^{-3}\;\mathrm{mol})(233.39\;\mathrm{g\cdot mol^{-1}}) = 1.40\;\mathrm{g}.$$
Spectators in $V_{\text{tot}} = 0.1000\;\mathrm{L}$: $[\ce{NO3^-}] = \dfrac{12.0\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 0.120\;\mathrm{M}$, $[\ce{Na^+}] = \dfrac{24.0\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 0.240\;\mathrm{M}$, excess $[\ce{SO4^{2-}}] = 0.0600\;\mathrm{M}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-1-1',
          number: '5.1',
          title: 'Weak Acid vs. Strong Acid Net Ionic Contrast',
          difficulty: 'Foundational',
          promptTex: String.raw`Write the balanced net ionic equation for (a) $\ce{HCl(aq) + NaOH(aq)}$ and (b) $\ce{HF(aq) + KOH(aq)}$.`,
          hintTex: String.raw`Hydrofluoric acid \ce{HF} is a weak acid and must NOT be split into separated ions on the reactant side.`,
          solutionTex: String.raw`(a) $\ce{H^+(aq) + OH^-(aq) -> H2O(l)}$.
(b) $\ce{HF(aq) + OH^-(aq) -> F^-(aq) + H2O(l)}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Always-Soluble Counterions',
          formulaTex: String.raw`\ce{Li^+, Na^+, K^+, NH4^+, NO3^-, ClO4^-, CH3COO^-}`,
          conditionNote: 'Form soluble aqueous salts with essentially no common exceptions.',
        },
      ],
      commonMistakes: [
        'Splitting weak acids (CH3COOH, HF) or insoluble solids (AgCl, CaCO3) into free ions in ionic equations.',
        'Forgetting to balance total net charge across both sides of a net ionic equation.',
      ],
    },
    {
      id: 'chem-5-2',
      chapterNumber: 5,
      sectionCode: '5.2',
      title: 'Acid–Base Neutralization, Equivalence Points, and Titration Stoichiometry',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-5-1'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools & Burette Workbench',
          context: 'Dispense titrant with live equivalence indicators and volumetric stoichiometry.',
        },
      ],
      learningObjectives: [
        String.raw`Identify Arrhenius vs. Brønsted–Lowry proton-transfer acid–base reactions and gas-forming neutralizations (\ce{CO3^{2-}/SO3^{2-}}).`,
        String.raw`Distinguish the stoichiometric **equivalence point** from the visual indicator **endpoint**.`,
        String.raw`Perform direct and **back-titration** standardization calculations fluently.`,
      ],
      overviewTex: String.raw`Volumetric **titration** determines unknown analyte concentration with high precision ($<0.2\%$) by adding a standardized titrant from a burette until the exact stoichiometric equivalence ratio $\dfrac{n_{\text{acid}}}{\nu_{\text{acid}}} = \dfrac{n_{\text{base}}}{\nu_{\text{base}}}$ is reached.`,
      lectureBlocks: [
        {
          id: 'chem-5-2-titration',
          heading: '1. Stoichiometric Equivalence & Back-Titration Accounting',
          bodyTex: String.raw`For acid $\ce{H_a A}$ neutralized by base $\ce{M(OH)_b}$, stoichiometric equivalence requires:
\begin{equation}
a\,M_{\text{acid}} V_{\text{acid}} = b\,M_{\text{base}} V_{\text{base}}.
\end{equation}
In a **back-titration** of an insoluble base (such as $\ce{CaCO3}$ in antacids or eggshells) dissolved in a known excess of standardized strong acid $n_{\ce{H^+},\text{total}}$, titrating unreacted acid with standardized $\ce{NaOH}$ gives sample base equivalents directly:
\begin{equation}
n_{\ce{H^+},\text{sample}} = n_{\ce{H^+},\text{total}} - n_{\ce{OH^-},\text{back}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-2-1',
          number: 'Example 5.2.1',
          title: 'Standardizing Ba(OH)2 Against Primary-Standard KHP and Back-Titration',
          promptTex: String.raw`A $0.4500\;\mathrm{g}$ antacid tablet containing \ce{CaCO3} ($100.09\;\mathrm{g\cdot mol^{-1}}$) is dissolved in $40.00\;\mathrm{mL}$ of $0.2500\;\mathrm{M}\;\ce{HCl}$. Excess acid requires $18.40\;\mathrm{mL}$ of $0.1200\;\mathrm{M}\;\ce{NaOH}$ to reach the phenolphthalein endpoint. Find the mass percentage of \ce{CaCO3} in the tablet.`,
          stepsNote: String.raw`Remember each mole of \ce{CaCO3} consumes **two** moles of $\ce{H^+}$.`,
          solutionTex: String.raw`Total $\ce{H^+}$ added and unreacted $\ce{H^+}$ titrated:
$$n_{\ce{H^+},\text{total}} = (0.2500)(0.04000) = 1.000 \times 10^{-2}\;\mathrm{mol}, \qquad n_{\ce{OH^-},\text{back}} = (0.1200)(0.01840) = 2.208 \times 10^{-3}\;\mathrm{mol}.$$
Hence $\ce{H^+}$ consumed by $\ce{CaCO3}$ is $1.000 \times 10^{-2} - 2.208 \times 10^{-3} = 7.792 \times 10^{-3}\;\mathrm{mol}$, giving:
$$n_{\ce{CaCO3}} = \dfrac{7.792 \times 10^{-3}}{2} = 3.896 \times 10^{-3}\;\mathrm{mol} \implies m_{\ce{CaCO3}} = (3.896 \times 10^{-3})(100.09) = 0.3900\;\mathrm{g}.$$
Mass percentage $= \dfrac{0.3900}{0.4500} \times 100\% = 86.66\%$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-2-1',
          number: '5.2',
          title: 'Diprotic vs. Triprotic Titration Volume',
          difficulty: 'Foundational',
          promptTex: String.raw`What volume of $0.180\;\mathrm{M}\;\ce{KOH}$ is required to completely neutralize $25.0\;\mathrm{mL}$ of $0.120\;\mathrm{M}\;\ce{H3PO4(aq)}$ to \ce{PO4^{3-}}?`,
          hintTex: String.raw`Complete neutralization removes $3$ protons per \ce{H3PO4}.`,
          solutionTex: String.raw`$$n_{\ce{H^+}} = 3(0.120)(25.0) = 9.00\;\mathrm{mmol} \implies V_{\ce{KOH}} = \dfrac{9.00\;\mathrm{mmol}}{0.180\;\mathrm{M}} = 50.0\;\mathrm{mL}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Equivalence Stoichiometry',
          formulaTex: String.raw`\dfrac{M_{\text{acid}} V_{\text{acid}}}{\nu_{\text{acid}}} = \dfrac{M_{\text{base}} V_{\text{base}}}{\nu_{\text{base}}}`,
          conditionNote: 'Holds at the exact stoichiometric equivalence point.',
        },
      ],
      commonMistakes: [
        'Blindly applying M1 V1 = M2 V2 to diprotic/triprotic acid–base titrations without multiplying by the stoichiometric H+/OH− ratio!',
      ],
    },
    {
      id: 'chem-5-3',
      chapterNumber: 5,
      sectionCode: '5.3',
      title: 'Oxidation–Reduction Reactions and Half-Reaction Balancing',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-5', 'chem-5-1'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Redox Explorer',
          context: 'Separate oxidation and reduction half-cells to watch electron flow across an external wire.',
        },
      ],
      learningObjectives: [
        String.raw`Identify the **oxidized** species (reducing agent) and **reduced** species (oxidizing agent), plus **disproportionation** reactions.`,
        String.raw`Balance aqueous redox reactions in **acidic** and **basic** media using the systematic half-reaction method.`,
        String.raw`Use balanced redox titrations (permanganate, dichromate, iodometry) to determine unknown analyte concentrations.`,
      ],
      overviewTex: String.raw`Electron transfer drives combustion, corrosion, respiration, and batteries. Because charge and atom counts must balance simultaneously, splitting an aqueous redox process into isolated **oxidation** and **reduction half-reactions** guarantees exact electron conservation across both acidic ($\ce{H^+/H2O}$) and basic ($\ce{OH^-/H2O}$) solutions.`,
      lectureBlocks: [
        {
          id: 'chem-5-3-half-rxn',
          heading: '1. The Half-Reaction Method (Acidic & Basic Media)',
          bodyTex: String.raw`For each separated skeleton half-reaction:
1. Balance all atoms **other than $\ce{O}$ and $\ce{H}$**.
2. Balance **oxygen** by adding $\ce{H2O}$.
3. Balance **hydrogen** by adding $\ce{H^+}$.
4. Balance **net electric charge** by adding electrons $\ce{e^-}$.
5. Scale half-reactions so lost electrons equal gained electrons ($n_{e^-,\text{ox}} = n_{e^-,\text{red}}$) and sum.
6. *Basic solution conversion:* Add $\ce{OH^-}$ equal to every remaining $\ce{H^+}$ on **both sides**, combining $\ce{H^+ + OH^- -> H2O}$ and canceling net water molecules!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-3-1',
          number: 'Example 5.3.1',
          title: 'Permanganate Disproportionation & Cyanide Oxidation in Basic Media',
          promptTex: String.raw`Balance the redox reaction in basic aqueous solution: $\ce{MnO4^-(aq) + CN^-(aq) -> MnO2(s) + OCN^-(aq)}$.`,
          stepsNote: String.raw`Balance in acidic medium first, then neutralize all $\ce{H^+}$ with $\ce{OH^-}$ on both sides.`,
          solutionTex: String.raw`Reduction half-reaction ($3\;\mathrm{e^-}$):
$$\ce{MnO4^- + 4 H^+ + 3 e^- -> MnO2(s) + 2 H2O}.$$
Oxidation half-reaction ($2\;\mathrm{e^-}$):
$$\ce{CN^- + H2O -> OCN^- + 2 H^+ + 2 e^-}.$$
Multiplying reduction by $2$ and oxidation by $3$ ($6\;\mathrm{e^-}$ total) and adding gives acidic form:
$$\ce{2 MnO4^- + 3 CN^- + 2 H^+ -> 2 MnO2(s) + 3 OCN^- + H2O}.$$
Adding $2\;\ce{OH^-}$ to both sides turns $2\,\ce{H^+}$ into $2\,\ce{H2O}$ on the left; canceling $1\,\ce{H2O}$ yields the clean basic equation:
$$\ce{2 MnO4^-(aq) + 3 CN^-(aq) + H2O(l) -> 2 MnO2(s) + 3 OCN^-(aq) + 2 OH^-(aq)}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-3-1',
          number: '5.3',
          title: 'Permanganate Titration of Iron(II) Ore',
          difficulty: 'Standard',
          promptTex: String.raw`In acidic medium, $\ce{MnO4^-}$ oxidizes $\ce{Fe^{2+}}$ cleanly to $\ce{Fe^{3+}}$ while reducing to $\ce{Mn^{2+}}$. If $24.50\;\mathrm{mL}$ of $0.0200\;\mathrm{M}\;\ce{KMnO4}$ reaches the pale-pink endpoint with an iron ore digest, how many grams of $\ce{Fe}$ ($55.845\;\mathrm{g\cdot mol^{-1}}$) were present?`,
          hintTex: String.raw`Balance $\ce{MnO4^- + 5 Fe^{2+} + 8 H^+ -> Mn^{2+} + 5 Fe^{3+} + 4 H2O}$ ($5:1$ ratio!).`,
          solutionTex: String.raw`$$n_{\ce{MnO4^-}} = (0.0200)(0.02450) = 4.90 \times 10^{-4}\;\mathrm{mol} \implies n_{\ce{Fe^{2+}}} = 5(4.90 \times 10^{-4}) = 2.45 \times 10^{-3}\;\mathrm{mol}.$$
$$m_{\ce{Fe}} = (2.45 \times 10^{-3})(55.845) = 0.137\;\mathrm{g}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Permanganate Acidic Half-Reaction',
          formulaTex: String.raw`\ce{MnO4^- + 8 H^+ + 5 e^- -> Mn^{2+} + 4 H2O}`,
          conditionNote: 'Self-indicating purple-to-colorless titration couple in H2SO4.',
        },
        {
          name: 'Dichromate Acidic Half-Reaction',
          formulaTex: String.raw`\ce{Cr2O7^{2-} + 14 H^+ + 6 e^- -> 2 Cr^{3+} + 7 H2O}`,
          conditionNote: 'Requires 6 electrons per Cr2O7²⁻ unit.',
        },
      ],
      commonMistakes: [
        'Forgetting to add electrons when balancing a half-reaction, or canceling H+ improperly when switching to basic solution.',
        'Using HCl to acidify a permanganate titration (Cl− gets oxidized to Cl2 by MnO4−; always acidify with H2SO4!).',
      ],
    },
  ],
};

export default chapter;
