import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 14,
  title: 'Solutions and Their Physical Properties',
  subtitle: 'Solution concentration scales (molality, mole fraction, molarity) and enthalpy of solution, Henry’s law and Raoult’s law vapor–liquid equilibria, and colligative properties (ΔT_b, ΔT_f, osmotic pressure Π, van ’t Hoff i).',
  sections: [
    {
      id: 'chem-14-1',
      chapterNumber: 14,
      sectionCode: '14.1',
      title: 'Types of Solutions, Concentration Units, and Energetics of Dissolution',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-3-2', 'chem-12-1', 'chem-13-2'],
      learningObjectives: [
        String.raw`Convert fluidly among **molarity** ($M$), **molality** ($m = \dfrac{n_{\mathrm{solute}}}{m_{\mathrm{solvent,kg}}}$), **mole fraction** ($x_i$), and mass percent using solution density $\rho$.`,
        String.raw`Decompose $\Delta_{\mathrm{soln}} H$ into lattice/cohesive separation ($\Delta H_1 + \Delta H_2 > 0$) plus **solvation/hydration** ($\Delta H_3 < 0$).`,
        String.raw`Predict temperature vs. pressure trends in solid and gas solubility via Le Chatelier enthalpy signs.`,
      ],
      overviewTex: String.raw`Solutions form spontaneously when solvent–solute interactions and entropy of mixing overcome pure solute–solute and solvent–solvent attractions. While **molarity** ($M$) varies slightly with thermal expansion, **molality** ($m$) and **mole fraction** ($x_i$) depend solely on mass and remain rigorously temperature-independent across freezing and boiling measurements.`,
      lectureBlocks: [
        {
          id: 'chem-14-1-conc-units',
          heading: '1. Molality, Mole Fraction & Solution Enthalpy Cycle',
          bodyTex: String.raw`Temperature-independent composition measures anchor solution thermodynamics:
\begin{equation}
m = \dfrac{n_{\mathrm{solute}}}{m_{\mathrm{solvent}}\;(\mathrm{kg})}, \qquad x_i = \dfrac{n_i}{\sum_j n_j}, \qquad M = \dfrac{n_{\mathrm{solute}}}{V_{\mathrm{soln}}\;(\mathrm{L})}.
\end{equation}
By Hess's law, dissolving an ionic crystal splits into crystal lattice dissociation ($-U_L > 0$) plus gaseous ion hydration ($\Delta_{\mathrm{hyd}} H^\circ < 0$):
\begin{equation}
\Delta_{\mathrm{soln}} H^\circ = -U_L + \Delta_{\mathrm{hyd}} H^\circ.
\end{equation}
Even endothermic salts ($\ce{NH4NO3}$, $\Delta_{\mathrm{soln}} H^\circ = +25.7\;\mathrm{kJ\cdot mol^{-1}}$) dissolve readily at $298\;\mathrm{K}$ because $\Delta_{\mathrm{soln}} S^\circ > 0$ makes $\Delta_{\mathrm{soln}} G^\circ < 0$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-14-1-1',
          number: 'Example 14.1.1',
          title: 'Converting Mass Percent & Density to Molarity, Molality, and Mole Fraction',
          promptTex: String.raw`Concentrated aqueous sulfuric acid is $96.0\%\;\ce{H2SO4}$ ($M = 98.08\;\mathrm{g\cdot mol^{-1}}$) by mass with density $\rho = 1.84\;\mathrm{g\cdot mL^{-1}}$. Calculate its molarity ($M$), molality ($m$), and mole fraction ($x_{\ce{H2SO4}}$).`,
          stepsNote: String.raw`Choose a $100.0\;\mathrm{g}$ solution basis containing $96.0\;\mathrm{g}\;\ce{H2SO4}$ and $4.0\;\mathrm{g}\;\ce{H2O}$.`,
          solutionTex: String.raw`In $100.0\;\mathrm{g}$ solution:
- Moles: $n_{\ce{H2SO4}} = \dfrac{96.0}{98.08} = 0.9788\;\mathrm{mol}$; $n_{\ce{H2O}} = \dfrac{4.0}{18.015} = 0.2220\;\mathrm{mol}$.
- Volume: $V_{\mathrm{soln}} = \dfrac{100.0\;\mathrm{g}}{1.84\;\mathrm{g\cdot mL^{-1}}} = 54.35\;\mathrm{mL} = 0.05435\;\mathrm{L}$.
- **Molarity:** $M = \dfrac{0.9788}{0.05435} = 18.0\;\mathrm{mol\cdot L^{-1}}$.
- **Molality:** $m = \dfrac{0.9788\;\mathrm{mol}}{0.00400\;\mathrm{kg}\;\ce{H2O}} = 245\;\mathrm{mol\cdot kg^{-1}}$.
- **Mole fraction:** $x_{\ce{H2SO4}} = \dfrac{0.9788}{0.9788 + 0.2220} = 0.815$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-14-1-1',
          number: '14.1',
          title: 'Molality from Aqueous Molarity and Density',
          difficulty: 'Foundational',
          promptTex: String.raw`A $2.00\;\mathrm{M}$ aqueous $\ce{NaCl}$ ($M = 58.44\;\mathrm{g\cdot mol^{-1}}$) solution has density $\rho = 1.079\;\mathrm{g\cdot mL^{-1}}$. Calculate its molality $m$.`,
          hintTex: String.raw`Take $1.000\;\mathrm{L}$ ($1079\;\mathrm{g}$ total), subtract the mass of $2.00\;\mathrm{mol}\;\ce{NaCl}$, and divide by solvent mass in $\mathrm{kg}$.`,
          solutionTex: String.raw`$m_{\ce{H2O}} = 1079 - 2.00(58.44) = 962.1\;\mathrm{g} = 0.9621\;\mathrm{kg} \implies m = \dfrac{2.00}{0.9621} = 2.08\;\mathrm{mol\cdot kg^{-1}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Molality & Mole Fraction',
          formulaTex: String.raw`m = \dfrac{n_{\mathrm{solute}}}{m_{\mathrm{solvent}}\;(\mathrm{kg})}, \qquad x_i = \dfrac{n_i}{n_{\mathrm{total}}}`,
          conditionNote: 'Divide by solvent mass ONLY in molality (not total solution mass!).',
        },
      ],
      commonMistakes: [
        'Dividing moles of solute by total solution mass instead of pure solvent mass when computing molality m.',
      ],
    },
    {
      id: 'chem-14-2',
      chapterNumber: 14,
      sectionCode: '14.2',
      title: 'Gas Solubility (Henry’s Law) and Vapor–Liquid Equilibria (Raoult’s Law)',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-14-1'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional & Vacuum Distillation',
          context: 'Explore ideal Raoult VLE bubble/dew curves, theoretical plates, and non-ideal azeotropes.',
        },
        {
          pageId: 'chromatography-lab',
          label: 'Column Chromatography & R_f Separation',
          context: 'Connect thermodynamic partition coefficients across phases to column retention.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-3',
          sectionCode: '5.3',
          label: 'Vapor–Liquid Thermodynamic Derivatives',
          context: 'Derive tie-line vapor composition y_A from Raoult partial pressures and Antoine curves.',
        },
      ],
      learningObjectives: [
        String.raw`Calculate dissolved gas concentrations as a linear function of partial pressure via **Henry's law** $C_g = k_H P_g$.`,
        String.raw`Apply **Raoult's law** $P_i = x_i P_i^\circ$ to find total vapor pressure $P_{\mathrm{tot}}$ and vapor-phase enrichment $y_i = \dfrac{P_i}{P_{\mathrm{tot}}}$ in ideal liquid mixtures.`,
        String.raw`Predict positive vs. negative deviations from Raoult's law ($\Delta_{\mathrm{mix}} H > 0$ vs. $< 0$) and minimum-/maximum-boiling **azeotropes**.`,
      ],
      overviewTex: String.raw`Dissolved gas concentrations scale linearly with partial pressure (**Henry's law**), whereas an ideal volatile solvent obeys **Raoult's law**: $P_i = x_i P_i^\circ$. Because the vapor phase is systematically enriched in the lower-boiling (higher-$P^\circ$) component ($y_A > x_A$), repeated vaporization–condensation steps in a distillation column achieve clean liquid separation, unless a non-ideal **azeotrope** forms.`,
      lectureBlocks: [
        {
          id: 'chem-14-2-henry-raoult',
          heading: '1. Henry’s Law, Ideal Raoult Mixtures & Vapor Enrichment',
          bodyTex: String.raw`At low gas pressure, dissolved molarity $C$ obeys **Henry's law** $C = k_H P_{\mathrm{gas}}$ (note $k_H$ falls as temperature rises because gas dissolution is exothermic, $\Delta_{\mathrm{soln}} H < 0$).

In an ideal binary mixture of volatile liquids $A$ and $B$, **Raoult's law** plus Dalton's law give:
\begin{equation}
P_{\mathrm{tot}} = x_A P_A^\circ + (1-x_A)P_B^\circ, \qquad y_A = \dfrac{x_A P_A^\circ}{P_{\mathrm{tot}}}.
\end{equation}
Whenever $A\text{–}B$ interactions are weaker than average $A\text{–}A/B\text{–}B$ interactions ($\Delta_{\mathrm{mix}} H > 0$), molecules escape more easily into vapor (**positive deviation**, minimum-boiling azeotrope such as $95.6\%$ ethanol–water); stronger $A\text{–}B$ hydrogen bonding produces **negative deviation**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-14-2-1',
          number: 'Example 14.2.1',
          title: 'Ideal Benzene–Toluene Vapor Composition & First Distillate',
          promptTex: String.raw`At $60^\circ\mathrm{C}$, pure benzene has $P_B^\circ = 392\;\mathrm{mmHg}$ and pure toluene has $P_T^\circ = 140\;\mathrm{mmHg}$. For an equimolar liquid mixture ($x_B = 0.500$, $x_T = 0.500$), calculate $P_{\mathrm{tot}}$ and the benzene mole fraction $y_B$ in the equilibrium vapor.`,
          stepsNote: String.raw`Apply Raoult's law to each component, then divide $P_B$ by $P_{\mathrm{tot}}$.`,
          solutionTex: String.raw`Partial pressures:
$$P_B = (0.500)(392) = 196\;\mathrm{mmHg}, \qquad P_T = (0.500)(140) = 70\;\mathrm{mmHg}.$$
Total vapor pressure and vapor mole fraction:
$$P_{\mathrm{tot}} = 196 + 70 = 266\;\mathrm{mmHg}, \qquad y_B = \dfrac{196}{266} = 0.737.$$
Notice the vapor is strongly enriched in volatile benzene ($y_B = 0.737 > x_B = 0.500$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-14-2-1',
          number: '14.2',
          title: 'Henry’s Law Dissolved Oxygen Concentration',
          difficulty: 'Foundational',
          promptTex: String.raw`At $25^\circ\mathrm{C}$, $k_H(\ce{O2}) = 1.3\times 10^{-3}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$. What is the dissolved molarity of $\ce{O2}$ in water equilibrated with air ($P_{\mathrm{tot}} = 1.00\;\mathrm{atm}$, $x_{\ce{O2}} = 0.2095$)?`,
          hintTex: String.raw`Multiply $P_{\ce{O2}} = 0.2095\;\mathrm{atm}$ by $k_H$.`,
          solutionTex: String.raw`$[\ce{O2}] = (1.3\times 10^{-3})(0.2095) = 2.7\times 10^{-4}\;\mathrm{mol\cdot L^{-1}}$ ($8.7\;\mathrm{mg\cdot L^{-1}}$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Henry & Raoult Laws',
          formulaTex: String.raw`C = k_H P_{\mathrm{gas}}, \qquad P_i = x_i P_i^\circ, \qquad y_i = \dfrac{x_i P_i^\circ}{\sum_j x_j P_j^\circ}`,
          conditionNote: 'Henry applies to dilute gas solutes; Raoult applies across ideal liquid mixtures.',
        },
      ],
      commonMistakes: [
        'Confusing liquid mole fraction x_i with vapor mole fraction y_i; volatile components always have y_i > x_i.',
      ],
    },
    {
      id: 'chem-14-3',
      chapterNumber: 14,
      sectionCode: '14.3',
      title: 'Colligative Properties, Osmotic Pressure, and Strong-Electrolyte van ’t Hoff Factors',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-14-2'],
      learningObjectives: [
        String.raw`Compute vapor-pressure lowering ($\Delta P = x_{\mathrm{solute}} P^\circ$), **boiling-point elevation** ($\Delta T_b = i K_b m$), **freezing-point depression** ($\Delta T_f = i K_f m$), and **osmotic pressure** ($\Pi = i M R T$).`,
        String.raw`Use cryoscopy and osmometry ($\Pi$) to extract molar masses of small organics and high-molar-mass proteins/polymers.`,
        String.raw`Account for incomplete dissociation and **Debye–Hückel ion pairing** via the experimental **van 't Hoff factor** $i \le \nu$.`,
      ],
      overviewTex: String.raw`**Colligative properties** depend solely on the **total number density** of dissolved solute particles, not their chemical identity, because diluting a solvent lowers its chemical potential $\mu_A = \mu_A^\circ + RT\ln x_A$. Freezing-point depression keeps salted roads ice-free, while **osmotic pressure** $\Pi = iMRT$ provides millisecond precision for measuring biomolecular molar masses above $10^4\;\mathrm{g\cdot mol^{-1}}$.`,
      lectureBlocks: [
        {
          id: 'chem-14-3-colligative',
          heading: '1. Colligative Equations & Electrolyte Ion Pairing (van ’t Hoff Factor)',
          bodyTex: String.raw`For a non-volatile solute yielding $i$ dissolved particles per formula unit ($i=1$ for molecular non-electrolytes; $i \to \nu$ at infinite dilution for strong electrolytes):
\begin{equation}
\Delta T_b = i K_b m, \qquad \Delta T_f = i K_f m, \qquad \Pi = i M R T.
\end{equation}
Note that at realistic concentrations ($0.01\text{–}0.1\;\mathrm{m}$), electrostatic attraction causes transient **ion pairs** (Debye–Hückel screening), making $i_{\mathrm{obs}} < \nu_{\mathrm{ideal}}$ (e.g., $i \approx 1.9$ for $0.05\;\mathrm{m}\;\ce{NaCl}$, $i \approx 1.3$ for $0.05\;\mathrm{m}\;\ce{MgSO4}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-14-3-1',
          number: 'Example 14.3.1',
          title: 'Protein Molar Mass by Osmometry & CaCl2 Freezing-Point Depression',
          promptTex: String.raw`(a) Dissolving $25.0\;\mathrm{mg}$ of a globular protein in $10.0\;\mathrm{mL}$ of water at $298.15\;\mathrm{K}$ yields an osmotic pressure of $\Pi = 2.25\;\mathrm{mmHg}$. Find the protein's molar mass $M$. (b) What is the freezing point of $0.200\;\mathrm{m}\;\ce{CaCl2(aq)}$ ($K_f(\ce{H2O}) = 1.86^\circ\mathrm{C\cdot m^{-1}}$) assuming ideal $i = 3$ vs. experimental $i = 2.60$?`,
          stepsNote: String.raw`Convert $\Pi$ from $\mathrm{mmHg}$ to $\mathrm{atm}$ ($\div 760$) to match $R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`(a) Molar concentration from $\Pi = MRT$ ($i=1$):
$$\Pi = \dfrac{2.25}{760} = 2.961\times 10^{-3}\;\mathrm{atm} \implies M_{\mathrm{conc}} = \dfrac{\Pi}{RT} = \dfrac{2.961\times 10^{-3}}{(0.082057)(298.15)} = 1.210\times 10^{-4}\;\mathrm{mol\cdot L^{-1}}.$$
Moles in $0.0100\;\mathrm{L}$: $n = 1.210\times 10^{-6}\;\mathrm{mol}$, giving:
$$M_{\mathrm{protein}} = \dfrac{0.0250\;\mathrm{g}}{1.210\times 10^{-6}\;\mathrm{mol}} = 2.07\times 10^4\;\mathrm{g\cdot mol^{-1}}.$$

(b) Ideal ($i=3$): $\Delta T_f = (3)(1.86)(0.200) = 1.12^\circ\mathrm{C} \implies T_f = -1.12^\circ\mathrm{C}$.
Observed ($i=2.60$): $\Delta T_f = (2.60)(1.86)(0.200) = 0.967^\circ\mathrm{C} \implies T_f = -0.97^\circ\mathrm{C}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-14-3-1',
          number: '14.3',
          title: 'Freezing Point vs. Boiling Point Magnitude Comparison',
          difficulty: 'Foundational',
          promptTex: String.raw`An aqueous ethylene glycol coolant solution boils at $101.8^\circ\mathrm{C}$ at $1\;\mathrm{atm}$ ($K_b = 0.512^\circ\mathrm{C\cdot m^{-1}}$, $K_f = 1.86^\circ\mathrm{C\cdot m^{-1}}$). Estimate its freezing point.`,
          hintTex: String.raw`Use $\Delta T_b = K_b m$ to find $m$, then compute $\Delta T_f = K_f m$.`,
          solutionTex: String.raw`$m = \dfrac{1.8}{0.512} = 3.516\;\mathrm{mol\cdot kg^{-1}} \implies \Delta T_f = (1.86)(3.516) = 6.54^\circ\mathrm{C} \implies T_f = -6.5^\circ\mathrm{C}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Colligative Properties Summary',
          formulaTex: String.raw`\Delta T_b = i K_b m, \qquad \Delta T_f = i K_f m, \qquad \Pi = i M R T`,
          conditionNote: 'Subtract ΔT_f from pure T_f°; add ΔT_b to pure T_b°.',
        },
      ],
      commonMistakes: [
        'Forgetting to multiply by the van ’t Hoff factor i for ionic electrolytes (NaCl, CaCl2, Na3PO4).',
        'Reporting ΔT_f directly as the freezing point instead of T_f = T_f° − ΔT_f.',
      ],
    },
  ],
};

export default chapter;
