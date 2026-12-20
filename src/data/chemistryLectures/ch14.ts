import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 14,
  title: 'Solutions and Their Physical Properties',
  subtitle:
    'Composition scales and partial molar quantities, dissolution energetics, Henry’s and Raoult’s vapor-liquid equilibria, colligative properties, non-ideal regular solutions and azeotropes, Debye-Hückel electrolyte activity theory, and colloids and micelles.',
  sections: [
    {
      id: 'chem-14-1',
      chapterNumber: 14,
      sectionCode: '14.1',
      title: 'Solution Composition Scales, Partial Molar Quantities, and Energetics of Dissolution',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-3-2', 'chem-12-1', 'chem-13-2'],
      learningObjectives: [
        String.raw`Convert systematically among **molarity** ($M$), **molality** ($m = \dfrac{n_{\mathrm{solute}}}{m_{\mathrm{solvent}}}$), **mole fraction** ($x_i$), and mass percent using solution density $\rho$.`,
        String.raw`Decompose dissolution enthalpy $\Delta_{\mathrm{soln}} H^\circ$ into lattice dissociation ($U_{\mathrm{lat}} > 0$) and ion hydration ($\Delta_{\mathrm{hyd}} H^\circ < 0$), and explain endothermic dissolution via $\Delta_{\mathrm{soln}} G^\circ = \Delta_{\mathrm{soln}} H^\circ - T\Delta_{\mathrm{soln}} S^\circ$.`,
        String.raw`Define **partial molar volume** $\bar{V}_i = \left(\dfrac{\partial V}{\partial n_i}\right)_{T,P,n_{j\ne i}}$ and compute total mixture volumes via Euler additivity $V = \sum_i n_i \bar{V}_i$.`,
        String.raw`State the exact thermodynamic criteria for an **ideal solution**: $\Delta_{\mathrm{mix}} V = 0$, $\Delta_{\mathrm{mix}} H = 0$, $\Delta_{\mathrm{mix}} S = -n_{\mathrm{tot}} R\sum_i x_i\ln x_i$, and $\Delta_{\mathrm{mix}} G = n_{\mathrm{tot}} R T \sum_i x_i\ln x_i$.`,
      ],
      overviewTex: String.raw`A **solution** is a thermodynamically stable, homogeneous single-phase mixture of two or more chemical species (gas, liquid, or solid). Quantitative solution thermodynamics requires temperature-independent composition scales (molality $m$ and mole fraction $x_i$), careful accounting of cohesive versus solvation enthalpies, and recognition that non-ideal molecular packing alters each component's effective contribution to total volume (**partial molar volume** $\bar{V}_i$).`,
      lectureBlocks: [
        {
          id: 'chem-14-1-b1',
          heading: '1. Concentration Scales and Exact Density Conversions',
          bodyTex: String.raw`Solution composition is expressed on five principal scales depending on whether volume, solvent mass, or total amount is controlled:

$$\begin{array}{lll}
\hline
\textbf{Scale} & \textbf{Definition} & \textbf{Temperature Dependence} \\
\hline
\text{Molarity } (M) & M = \dfrac{n_{\mathrm{solute}}}{V_{\mathrm{soln}}\;(\mathrm{L})} & \text{Depends on } T\text{ (via }\rho(T)\text{)} \\
\text{Molality } (m) & m = \dfrac{n_{\mathrm{solute}}}{m_{\mathrm{solvent}}\;(\mathrm{kg})} & \text{Independent of } T \\
\text{Mole fraction } (x_i) & x_i = \dfrac{n_i}{\sum_j n_j} & \text{Independent of } T \\
\text{Mass percent } (w_i\%) & w_i\% = \dfrac{m_i}{m_{\mathrm{soln}}} \times 100\% & \text{Independent of } T \\
\text{Parts per million } (\mathrm{ppm}) & \mathrm{ppm} = \dfrac{m_{\mathrm{solute}}}{m_{\mathrm{soln}}} \times 10^6 & \text{Independent of } T \\
\hline
\end{array}$$

Because liquids expand upon heating, **molarity** decreases slightly as $T$ rises. Thermodynamic measurements spanning temperature intervals (such as boiling-point elevation and freezing-point depression) therefore use **molality** $m$ or **mole fraction** $x_i$, which depend solely on conserved masses. Converting between volume-based ($M$) and mass-based ($m, x_i, w_i\%$) scales always requires the solution density $\rho = \dfrac{m_{\mathrm{soln}}}{V_{\mathrm{soln}}}$:
$$m = \dfrac{M}{\rho_{\mathrm{kg\cdot L^{-1}}} - M M_B}$$
where $\rho_{\mathrm{kg\cdot L^{-1}}}$ is solution density in $\mathrm{kg\cdot L^{-1}}$ (numerically equal to $\mathrm{g\cdot mL^{-1}}$) and $M_B$ is solute molar mass in $\mathrm{kg\cdot mol^{-1}}$.`,
        },
        {
          id: 'chem-14-1-b2',
          heading: '2. Enthalpy and Gibbs Energy Cycles of Dissolution',
          bodyTex: String.raw`By Hess's law, forming a liquid solution from pure solute ($B$) and pure solvent ($A$) is decomposed into three hypothetical steps:
$$\Delta_{\mathrm{soln}} H^\circ = \Delta H_1\;(\text{separate } B\text{--}B > 0) + \Delta H_2\;(\text{separate } A\text{--}A > 0) + \Delta H_3\;(\text{form } A\text{--}B < 0)$$
When intermolecular forces are closely matched ($|\Delta H_3| \approx \Delta H_1 + \Delta H_2$, the rule of "like dissolves like"), $\Delta_{\mathrm{soln}} H^\circ \approx 0$ and mixing entropy drives miscibility. Conversely, mixing nonpolar alkanes with water forces disruption of strong $\ce{O-H\cdots O}$ hydrogen bonds ($\Delta H_2 \gg 0$) without compensatory solute-water attractions, causing immiscibility.

For an **ionic solid** dissolving in water, $\Delta H_1$ equals the **lattice dissociation enthalpy** $U_{\mathrm{lat}} > 0$ (breaking the crystal into separated gaseous ions), and $\Delta H_2 + \Delta H_3$ combines into the **hydration enthalpy** $\Delta_{\mathrm{hyd}} H^\circ < 0$:
$$\Delta_{\mathrm{soln}} H^\circ = U_{\mathrm{lat}} + \Delta_{\mathrm{hyd}} H^\circ$$
Both $U_{\mathrm{lat}}$ and $|\Delta_{\mathrm{hyd}} H^\circ|$ are large ($\sim 700\text{ to }3000\;\mathrm{kJ\cdot mol^{-1}}$), so their small difference $\Delta_{\mathrm{soln}} H^\circ$ can be either exothermic (e.g., $\ce{LiCl}$, $\ce{CaCl2}$ in hot packs) or endothermic (e.g., $\ce{KCl}$, $\ce{NH4NO3}$ in cold packs). Endothermic salts still dissolve spontaneously whenever $\Delta_{\mathrm{soln}} S^\circ > 0$ makes $\Delta_{\mathrm{soln}} G^\circ = \Delta_{\mathrm{soln}} H^\circ - T\Delta_{\mathrm{soln}} S^\circ < 0$. By Le Chatelier's principle (van 't Hoff), raising temperature increases the solubility of endothermic solids ($\Delta_{\mathrm{soln}} H^\circ > 0$) and decreases the solubility of exothermic solutes (notably all gases in water, $\Delta_{\mathrm{soln}} H^\circ < 0$).`,
        },
        {
          id: 'chem-14-1-b3',
          heading: '3. Partial Molar Volume and Ideal Mixing Thermodynamics',
          bodyTex: String.raw`Volumes of real liquids are generally **not additive** upon mixing: combining $50.0\;\mathrm{mL}$ of pure ethanol with $50.0\;\mathrm{mL}$ of pure water at $25^\circ\mathrm{C}$ yields only $96.4\;\mathrm{mL}$ of solution because smaller water molecules pack into open hydrogen-bonded voids around ethanol. To track each component's exact volume contribution at composition $(n_A, n_B)$, define the **partial molar volume** $\bar{V}_i$:
$$\bar{V}_i \equiv \left(\dfrac{\partial V}{\partial n_i}\right)_{T,P,n_{j\ne i}}, \qquad V = \sum_i n_i \bar{V}_i$$
For a binary solution, $\Delta_{\mathrm{mix}} V = n_A(\bar{V}_A - V_A^*) + n_B(\bar{V}_B - V_B^*)$, where $V_i^*$ is the pure-component molar volume.

By contrast, an **ideal solution** (such as benzene + toluene, where $A\text{--}A$, $B\text{--}B$, and $A\text{--}B$ interactions are energetically identical) satisfies four exact mixing identities at constant $T$ and $P$:
$$\Delta_{\mathrm{mix}} V^{\mathrm{id}} = 0, \qquad \Delta_{\mathrm{mix}} H^{\mathrm{id}} = 0$$
$$\Delta_{\mathrm{mix}} S^{\mathrm{id}} = -n_{\mathrm{tot}} R \sum_i x_i \ln x_i > 0, \qquad \Delta_{\mathrm{mix}} G^{\mathrm{id}} = n_{\mathrm{tot}} R T \sum_i x_i \ln x_i < 0$$
Notice that ideal mixing is spontaneous at every composition and every temperature solely due to configurational entropy.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-1-ex1',
          number: '14.1.1',
          title: String.raw`Converting Mass Percent and Density of Concentrated $\ce{H2SO4}$ to $M$, $m$, and $x_i$`,
          promptTex: String.raw`Concentrated laboratory sulfuric acid is $96.0\%$ $\ce{H2SO4}$ ($M = 98.08\;\mathrm{g\cdot mol^{-1}}$) by mass in water ($M = 18.015\;\mathrm{g\cdot mol^{-1}}$) with density $\rho = 1.84\;\mathrm{g\cdot mL^{-1}}$. Calculate its molarity ($M$), molality ($m$), and mole fraction ($x_{\ce{H2SO4}}$).`,
          stepsNote: String.raw`Select a convenient basis of $100.0\;\mathrm{g}$ total solution containing $96.0\;\mathrm{g}$ $\ce{H2SO4}$ and $4.0\;\mathrm{g}$ $\ce{H2O}$.`,
          solutionTex: String.raw`On a $100.0\;\mathrm{g}$ solution basis:
- **Moles of each species:**
$$n_{\ce{H2SO4}} = \dfrac{96.0\;\mathrm{g}}{98.08\;\mathrm{g\cdot mol^{-1}}} = 0.9788\;\mathrm{mol}, \qquad n_{\ce{H2O}} = \dfrac{4.0\;\mathrm{g}}{18.015\;\mathrm{g\cdot mol^{-1}}} = 0.2220\;\mathrm{mol}$$
- **Total solution volume:**
$$V_{\mathrm{soln}} = \dfrac{100.0\;\mathrm{g}}{1.84\;\mathrm{g\cdot mL^{-1}}} = 54.35\;\mathrm{mL} = 0.05435\;\mathrm{L}$$
- **Molarity, Molality, and Mole Fraction:**
$$M = \dfrac{0.9788\;\mathrm{mol}}{0.05435\;\mathrm{L}} = 18.0\;\mathrm{mol\cdot L^{-1}}$$
$$m = \dfrac{0.9788\;\mathrm{mol}}{0.00400\;\mathrm{kg}\;\ce{H2O}} = 245\;\mathrm{mol\cdot kg^{-1}}$$
$$x_{\ce{H2SO4}} = \dfrac{0.9788}{0.9788 + 0.2220} = 0.815$$
(Strictly speaking, at $x_{\ce{H2SO4}} = 0.815$, sulfuric acid is the majority component, though aqueous tables conventionally report molality per $\mathrm{kg}$ of water.)`,
        },
        {
          id: 'chem-14-1-ex2',
          number: '14.1.2',
          title: String.raw`Born-Haber Dissolution Enthalpy Cycle of $\ce{KCl}$ vs. $\ce{LiCl}$`,
          promptTex: String.raw`Using lattice dissociation enthalpies $U_{\mathrm{lat}}(\ce{KCl}) = +716\;\mathrm{kJ\cdot mol^{-1}}$ and $U_{\mathrm{lat}}(\ce{LiCl}) = +860\;\mathrm{kJ\cdot mol^{-1}}$, together with gaseous ion hydration enthalpies $\Delta_{\mathrm{hyd}} H^\circ(\ce{Li+}) = -520$, $\Delta_{\mathrm{hyd}} H^\circ(\ce{K+}) = -322$, and $\Delta_{\mathrm{hyd}} H^\circ(\ce{Cl-}) = -377\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_{\mathrm{soln}} H^\circ$ for both salts and explain the sign reversal.`,
          stepsNote: String.raw`Sum $\Delta_{\mathrm{soln}} H^\circ = U_{\mathrm{lat}} + \Delta_{\mathrm{hyd}} H^\circ(\text{cation}) + \Delta_{\mathrm{hyd}} H^\circ(\text{anion})$.`,
          solutionTex: String.raw`**For $\ce{KCl(s)}$:**
$$\Delta_{\mathrm{hyd}} H^\circ(\ce{KCl}) = -322 + (-377) = -699\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{soln}} H^\circ(\ce{KCl}) = +716 + (-699) = +17\;\mathrm{kJ\cdot mol^{-1}}\quad\text{(endothermic)}$$

**For $\ce{LiCl(s)}$:**
$$\Delta_{\mathrm{hyd}} H^\circ(\ce{LiCl}) = -520 + (-377) = -897\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{soln}} H^\circ(\ce{LiCl}) = +860 + (-897) = -37\;\mathrm{kJ\cdot mol^{-1}}\quad\text{(exothermic)}$$

Although the smaller $\ce{Li+}$ cation ($76\;\mathrm{pm}$ vs. $138\;\mathrm{pm}$ for $\ce{K+}$) raises $U_{\mathrm{lat}}$ by $+144\;\mathrm{kJ\cdot mol^{-1}}$, its much stronger ion-dipole hydration raises $|\Delta_{\mathrm{hyd}} H^\circ|$ by $+198\;\mathrm{kJ\cdot mol^{-1}}$ (hydration scales as $\dfrac{1}{r_+}$ rather than $\dfrac{1}{r_+ + r_-}$), tipping $\ce{LiCl}$ dissolution strongly exothermic.`,
        },
        {
          id: 'chem-14-1-ex3',
          number: '14.1.3',
          title: String.raw`Partial Molar Volumes and Volume Contraction in an Ethanol-Water Mixture`,
          promptTex: String.raw`At $25^\circ\mathrm{C}$, pure water and pure ethanol have molar volumes $V^*(\ce{H2O}) = 18.07\;\mathrm{cm^3\cdot mol^{-1}}$ and $V^*(\ce{EtOH}) = 58.68\;\mathrm{cm^3\cdot mol^{-1}}$. In an equimolar mixture ($x_{\ce{EtOH}} = 0.500$), their partial molar volumes are $\bar{V}(\ce{H2O}) = 17.00\;\mathrm{cm^3\cdot mol^{-1}}$ and $\bar{V}(\ce{EtOH}) = 57.50\;\mathrm{cm^3\cdot mol^{-1}}$. Calculate the total volume and percent volume contraction when $1.00\;\mathrm{mol}$ of water is mixed with $1.00\;\mathrm{mol}$ of ethanol.`,
          stepsNote: String.raw`Compare $V_{\mathrm{ideal}} = n_A V_A^* + n_B V_B^*$ against $V_{\mathrm{real}} = n_A \bar{V}_A + n_B \bar{V}_B$.`,
          solutionTex: String.raw`**Unmixed (Ideal) Volume:**
$$V_{\mathrm{ideal}} = (1.00)(18.07) + (1.00)(58.68) = 76.75\;\mathrm{cm^3}$$

**Actual Mixture Volume via Euler Additivity:**
$$V_{\mathrm{real}} = n_{\ce{H2O}}\bar{V}(\ce{H2O}) + n_{\ce{EtOH}}\bar{V}(\ce{EtOH}) = (1.00)(17.00) + (1.00)(57.50) = 74.50\;\mathrm{cm^3}$$

**Volume Change of Mixing:**
$$\Delta_{\mathrm{mix}} V = 74.50 - 76.75 = -2.25\;\mathrm{cm^3}, \qquad \%\Delta V = \dfrac{-2.25}{76.75} \times 100\% = -2.93\%$$
Because $\Delta_{\mathrm{mix}} V \ne 0$, ethanol-water is a distinctly non-ideal mixture.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-1-pp1',
          number: '14.1.1',
          title: String.raw`Molality and Mole Fraction from Aqueous $\ce{NaCl}$ Molarity and Density`,
          difficulty: 'Foundational',
          promptTex: String.raw`A $2.00\;\mathrm{M}$ aqueous $\ce{NaCl}$ ($M = 58.44\;\mathrm{g\cdot mol^{-1}}$) solution has density $\rho = 1.079\;\mathrm{g\cdot mL^{-1}}$ at $25^\circ\mathrm{C}$. Calculate its molality $m$ and solute mole fraction $x_{\ce{NaCl}}$ (treating $\ce{NaCl}$ as intact formula units).`,
          hintTex: String.raw`Take $1.000\;\mathrm{L}$ ($1079\;\mathrm{g}$ total), subtract the mass of $2.00\;\mathrm{mol}$ $\ce{NaCl}$, and convert solvent mass to $\mathrm{kg}$ and moles.`,
          solutionTex: String.raw`In $1.000\;\mathrm{L}$ of solution ($1079\;\mathrm{g}$ total):
$$m_{\ce{H2O}} = 1079\;\mathrm{g} - (2.00\;\mathrm{mol})(58.44\;\mathrm{g\cdot mol^{-1}}) = 962.1\;\mathrm{g} = 0.9621\;\mathrm{kg}$$
$$m = \dfrac{2.00\;\mathrm{mol}}{0.9621\;\mathrm{kg}} = 2.08\;\mathrm{mol\cdot kg^{-1}}$$
$$n_{\ce{H2O}} = \dfrac{962.1}{18.015} = 53.41\;\mathrm{mol} \implies x_{\ce{NaCl}} = \dfrac{2.00}{2.00 + 53.41} = 0.0361$$`,
        },
        {
          id: 'chem-14-1-pp2',
          number: '14.1.2',
          title: String.raw`Entropy-Driven Endothermic Dissolution of Ammonium Nitrate`,
          difficulty: 'Standard',
          promptTex: String.raw`For $\ce{NH4NO3(s) -> NH4+(aq) + NO3-(aq)}$, $\Delta_{\mathrm{soln}} H^\circ = +25.7\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{soln}} S^\circ = +108.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Compute $\Delta_{\mathrm{soln}} G^\circ$ at $298.15\;\mathrm{K}$ and estimate the minimum temperature below which standard dissolution would become nonspontaneous.`,
          hintTex: String.raw`Convert $\Delta_{\mathrm{soln}} S^\circ$ to $\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$ before evaluating $\Delta_{\mathrm{soln}} H^\circ - T\Delta_{\mathrm{soln}} S^\circ$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{soln}} G^\circ(298.15\;\mathrm{K}) = 25.7 - (298.15)(0.1087) = 25.7 - 32.41 = -6.71\;\mathrm{kJ\cdot mol^{-1}} < 0$$
$$T_{\min} \approx \dfrac{\Delta_{\mathrm{soln}} H^\circ}{\Delta_{\mathrm{soln}} S^\circ} = \dfrac{25.7}{0.1087} = 236.4\;\mathrm{K} = -36.7^\circ\mathrm{C}$$
Throughout the entire liquid range of water, the positive entropy of releasing $\ce{NH4+}$ and $\ce{NO3-}$ ions from the crystal drives endothermic dissolution, cooling the solution in instant cold packs.`,
        },
        {
          id: 'chem-14-1-pp3',
          number: '14.1.3',
          title: String.raw`Exact Algebraic Conversion Between Molarity $M$ and Molality $m$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a binary solution of solute $B$ (molar mass $M_B$ in $\mathrm{kg\cdot mol^{-1}}$) and solvent $A$ with total density $\rho$ (in $\mathrm{kg\cdot L^{-1}}$). Starting from the definitions of molarity $M$ and molality $m$, derive both $m = \dfrac{M}{\rho - M M_B}$ and the inverse formula expressing $M$ in terms of $m$, $\rho$, and $M_B$.`,
          hintTex: String.raw`Take $1.000\;\mathrm{L}$ of solution (mass $\rho\;\mathrm{kg}$) for the forward derivation, then solve the resulting equation algebraically for $M$.`,
          solutionTex: String.raw`In $1.000\;\mathrm{L}$ of solution, there are $n_B = M$ moles of solute of mass $m_B = M M_B\;\mathrm{kg}$, and total solution mass $m_{\mathrm{soln}} = \rho\;\mathrm{kg}$. The pure solvent mass is therefore:
$$m_A = \rho - M M_B\;\mathrm{kg}$$
Dividing $n_B$ by $m_A$ yields:
$$m = \dfrac{M}{\rho - M M_B}$$
Solving this expression for $M$:
$$m\rho - m M M_B = M \implies M(1 + m M_B) = m\rho \implies M = \dfrac{m\rho}{1 + m M_B}$$
Notice that in very dilute aqueous solutions ($m M_B \ll 1$ and $\rho \approx 1.00\;\mathrm{kg\cdot L^{-1}}$), both formulas reduce to $M \approx m$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Molality, Mole Fraction, and Density Link',
          formulaTex: String.raw`m = \dfrac{n_B}{m_A\;(\mathrm{kg})} = \dfrac{M}{\rho - M M_B}, \qquad x_i = \dfrac{n_i}{\sum_j n_j}`,
          conditionNote: String.raw`Divide by pure solvent mass $m_A$ in molality; use $\rho$ in $\mathrm{kg\cdot L^{-1}}$ and $M_B$ in $\mathrm{kg\cdot mol^{-1}}$.`,
        },
        {
          name: 'Ionic Dissolution Enthalpy Cycle',
          formulaTex: String.raw`\Delta_{\mathrm{soln}} H^\circ = U_{\mathrm{lat}} + \Delta_{\mathrm{hyd}} H^\circ`,
          conditionNote: String.raw`$U_{\mathrm{lat}} > 0$ (lattice dissociation) and $\Delta_{\mathrm{hyd}} H^\circ < 0$ (gaseous ion hydration).`,
        },
        {
          name: 'Partial Molar Volume',
          formulaTex: String.raw`\bar{V}_i = \left(\dfrac{\partial V}{\partial n_i}\right)_{T,P,n_{j\ne i}}, \qquad V = \sum_i n_i \bar{V}_i`,
          conditionNote: String.raw`Exact at any composition $(T, P)$; reduces to $V = \sum_i n_i V_i^*$ for ideal solutions.`,
        },
        {
          name: 'Ideal Solution Mixing Functions',
          formulaTex: String.raw`\Delta_{\mathrm{mix}} V^{\mathrm{id}} = 0, \qquad \Delta_{\mathrm{mix}} H^{\mathrm{id}} = 0, \qquad \Delta_{\mathrm{mix}} G^{\mathrm{id}} = n_{\mathrm{tot}} R T \sum_i x_i \ln x_i`,
          conditionNote: String.raw`Constant $T$ and $P$; $\Delta_{\mathrm{mix}} S^{\mathrm{id}} = -n_{\mathrm{tot}} R \sum_i x_i \ln x_i > 0$.`,
        },
      ],
      commonMistakes: [
        String.raw`Dividing moles of solute by total solution mass instead of pure solvent mass when calculating molality $m$.`,
        String.raw`Mixing $\mathrm{g\cdot mol^{-1}}$ and $\mathrm{kg\cdot mol^{-1}}$ inside $m = \dfrac{M}{\rho - M M_B}$.`,
        String.raw`Assuming liquid volumes are additive ($V = V_A^* + V_B^*$) in polar hydrogen-bonded mixtures such as ethanol-water.`,
      ],
    },
    {
      id: 'chem-14-2',
      chapterNumber: 14,
      sectionCode: '14.2',
      title: 'Gas Solubility (Henry’s Law), Ideal Vapor-Liquid Equilibria (Raoult’s Law), and Partitioning',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-14-1'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional and Vacuum Distillation',
          context: 'Explore ideal Raoult VLE bubble/dew curves, theoretical plates, and non-ideal azeotropes.',
        },
        {
          pageId: 'chromatography-lab',
          label: String.raw`Column Chromatography and $R_f$ Separation`,
          context: 'Connect thermodynamic partition coefficients across phases to column retention.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-3',
          sectionCode: '5.3',
          label: 'Jacobians, Coordinate Transformations, and Thermodynamic Derivatives',
          context: String.raw`Derive tie-line vapor composition $y_A$ and lever-rule phase fractions from Raoult VLE curves.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply **Henry's law** ($C_g = k_H P_g$ and $P_g = K_H x_g$) to gas solubility, hyperbaric diving physiology, and temperature-dependent aquatic oxygenation.`,
        String.raw`Use **Raoult's law** ($P_i = x_i P_i^\circ$) and Dalton's law to compute total vapor pressure $P_{\mathrm{tot}}$, vapor composition $y_i$, relative volatility $\alpha_{AB}$, and dew-point curves.`,
        String.raw`Apply the **lever rule** and theoretical-plate enrichment on binary $P$-$x$-$y$ and $T$-$x$-$y$ diagrams to analyze fractional distillation.`,
        String.raw`Use the **Nernst partition coefficient** $K_D$ to prove why multiple small-volume extractions outperform a single large-volume extraction.`,
      ],
      overviewTex: String.raw`Equilibrium between a condensed solution and an adjacent vapor or immiscible liquid phase is governed by equality of chemical potential ($\mu_i^{\mathrm{phase\;1}} = \mu_i^{\mathrm{phase\;2}}$). For dilute dissolved gases this yields **Henry's law** ($C_g = k_H P_g$), while for ideal mixtures of volatile liquids it yields **Raoult's law** ($P_i = x_i P_i^\circ$). Because the more volatile component concentrates in the vapor ($y_A > x_A$), cascading equilibrium stages in a fractional distillation column separates miscible liquids cleanly.`,
      lectureBlocks: [
        {
          id: 'chem-14-2-b1',
          heading: '1. Gas Solubility and Henry’s Law',
          bodyTex: String.raw`At low to moderate partial pressures $P_g$, the equilibrium solubility of a non-reacting gas in a liquid solvent is strictly proportional to its partial pressure above the solution (**Henry's law**):
$$C_g = k_H P_g \qquad \text{(or in mole-fraction form: } P_g = K_H x_g\text{)}$$
Here $k_H$ (typically $\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$ or $\mathrm{mol\cdot L^{-1}\cdot bar^{-1}}$) increases with solute polarizability and solvent affinity: in water at $25^\circ\mathrm{C}$, $k_H(\ce{He}) = 3.7 \times 10^{-4} < k_H(\ce{N2}) = 6.5 \times 10^{-4} < k_H(\ce{O2}) = 1.3 \times 10^{-3} \ll k_H(\ce{CO2}) = 3.4 \times 10^{-2}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$.

Two key limits govern Henry's law:
1. **Temperature Dependence:** Because dissolving a gas into a liquid releases solvation energy ($\Delta_{\mathrm{soln}} H < 0$), $k_H$ **decreases** as temperature rises (warm industrial discharge depletes dissolved $\ce{O2}$ in rivers; warm soda goes flat faster than cold soda).
2. **Chemical Reaction Deviations:** Gases that ionize or react extensively with water ($\ce{HCl}$, $\ce{NH3}$, $\ce{SO2}$) display apparent solubilities far above simple Henry linearity unless $C_g$ tracks only the unreacted molecular species.`,
        },
        {
          id: 'chem-14-2-b2',
          heading: '2. Ideal Binary Vapor-Liquid Equilibria: Raoult’s Law and Vapor Enrichment',
          bodyTex: String.raw`In an ideal binary mixture of volatile liquids $A$ and $B$ (with $A$ more volatile, $P_A^\circ > P_B^\circ$), each component's equilibrium vapor pressure scales linearly with its liquid mole fraction (**Raoult's law**):
$$P_A = x_A P_A^\circ, \qquad P_B = x_B P_B^\circ = (1 - x_A) P_B^\circ$$
Summing via Dalton's law gives the linear **bubble-point pressure line**:
$$P_{\mathrm{tot}}(x_A) = P_B^\circ + x_A(P_A^\circ - P_B^\circ)$$
The mole fraction of $A$ in the equilibrium vapor is $y_A = \dfrac{P_A}{P_{\mathrm{tot}}}$:
$$y_A = \dfrac{x_A P_A^\circ}{x_A P_A^\circ + (1 - x_A)P_B^\circ}, \qquad \dfrac{y_A}{y_B} = \alpha_{AB}\dfrac{x_A}{x_B} \quad \left(\alpha_{AB} \equiv \dfrac{P_A^\circ}{P_B^\circ} > 1\right)$$
Because $\alpha_{AB} > 1$ (the **relative volatility**), the vapor is always enriched in the more volatile component: $y_A > x_A$ for all $0 < x_A < 1$. Solving $x_A$ in terms of $y_A$ yields the curved **dew-point pressure line**:
$$P_{\mathrm{tot}}(y_A) = \dfrac{P_A^\circ P_B^\circ}{P_A^\circ + (P_B^\circ - P_A^\circ) y_A}$$

Both limiting laws describe the same partial vapor-pressure curve $P_B(x_B)$ at opposite ends of composition: **Henry's law** ($P_B = K_{H,B} x_B$) is the tangent at infinite dilution ($x_B \to 0$, dominated by $A\text{-}B$ solvation), whereas **Raoult's law** ($P_B = x_B P_B^\circ$) is the tangent near the pure component ($x_B \to 1$, dominated by $B\text{-}B$ cohesion). Only in an ideal solution ($K_{H,B} = P_B^\circ$) do the two tangents merge into a single line across all compositions.

\chemdiagram{henry-vs-raoult-diagram}`,
        },
        {
          id: 'chem-14-2-b3',
          heading: '3. Fractional Distillation, the Lever Rule, and Liquid-Liquid Extraction ($K_D$)',
          bodyTex: String.raw`Inside the two-phase liquid-vapor region of a $P$-$x$-$y$ or $T$-$x$-$y$ diagram, a mixture of overall composition $z_A$ splits along a horizontal **tie line** into liquid of composition $x_A$ and vapor of composition $y_A$. Mass balance on $A$ ($n_{\mathrm{liq}} x_A + n_{\mathrm{vap}} y_A = (n_{\mathrm{liq}} + n_{\mathrm{vap}})z_A$) yields the **lever rule**:
$$\dfrac{n_{\mathrm{liq}}}{n_{\mathrm{vap}}} = \dfrac{y_A - z_A}{z_A - x_A}$$
In **fractional distillation**, each vaporization-condensation step acts as one **theoretical plate**, multiplying the ratio $\dfrac{x_A}{x_B}$ by $\alpha_{AB}$. At total reflux, the **Fenske equation** gives the minimum number of theoretical plates $N_{\min}$ required to enrich a pot mixture $(x_{A,W}, x_{B,W})$ to distillate purity $(x_{A,D}, x_{B,D})$:
$$N_{\min} = \dfrac{\ln\!\left[\left(\dfrac{x_{A,D}}{x_{B,D}}\right)\left(\dfrac{x_{B,W}}{x_{A,W}}\right)\right]}{\ln \alpha_{AB}}$$

An analogous thermodynamic equilibrium governs **liquid-liquid extraction** and **chromatography**: a solute $\ce{X}$ partitions between two immiscible phases with constant **Nernst distribution coefficient** $K_D = \dfrac{[\ce{X}]_{\mathrm{org}}}{[\ce{X}]_{\mathrm{aq}}}$. Extracting an aqueous volume $V_{\mathrm{aq}}$ sequentially $n$ times with fresh organic aliquots of volume $V_{\mathrm{org}}$ leaves a residual unextracted fraction:
$$f_{\mathrm{rem}}(n) = \left(\dfrac{V_{\mathrm{aq}}}{V_{\mathrm{aq}} + K_D V_{\mathrm{org}}}\right)^n$$
For any fixed total solvent volume $V_{\mathrm{tot}} = n V_{\mathrm{org}}$, increasing $n$ always lowers $f_{\mathrm{rem}}$ and improves separation efficiency.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-2-ex1',
          number: '14.2.1',
          title: String.raw`Ideal Benzene-Toluene Vapor Enrichment, Second Plate, and Lever Rule`,
          promptTex: String.raw`At $60^\circ\mathrm{C}$, pure benzene has $P_B^\circ = 392\;\mathrm{mmHg}$ and pure toluene has $P_T^\circ = 140\;\mathrm{mmHg}$. (a) For an equimolar liquid mixture ($x_B = 0.500$), calculate $P_{\mathrm{tot}}$ and the vapor mole fraction $y_B$. (b) If this equilibrium vapor is completely condensed and revaporized at $60^\circ\mathrm{C}$ (second theoretical plate), find the new vapor composition $y_{B,2}$. (c) If a closed vessel at $60^\circ\mathrm{C}$ and $266\;\mathrm{mmHg}$ has overall composition $z_B = 0.600$, find the liquid-to-vapor mole ratio $\dfrac{n_{\mathrm{liq}}}{n_{\mathrm{vap}}}$.`,
          stepsNote: String.raw`Apply Raoult's law sequentially for parts (a) and (b), then use the lever rule between $x_B = 0.500$ and $y_B = 0.7368$ for part (c).`,
          solutionTex: String.raw`**(a) First Equilibrium Stage ($x_B = 0.500$):**
$$P_B = (0.500)(392) = 196\;\mathrm{mmHg}, \qquad P_T = (0.500)(140) = 70\;\mathrm{mmHg}$$
$$P_{\mathrm{tot}} = 196 + 70 = 266\;\mathrm{mmHg}, \qquad y_B = \dfrac{196}{266} = 0.7368$$
Relative volatility is $\alpha_{BT} = \dfrac{392}{140} = 2.80$, enriching benzene from $50.0\%$ to $73.7\%$.

**(b) Second Theoretical Plate ($x_{B,2} = y_B = 0.7368$):**
$$P_{B,2} = (0.7368)(392) = 288.8\;\mathrm{mmHg}, \qquad P_{T,2} = (0.2632)(140) = 36.8\;\mathrm{mmHg}$$
$$P_{\mathrm{tot},2} = 325.7\;\mathrm{mmHg}, \qquad y_{B,2} = \dfrac{288.8}{325.7} = 0.887$$

**(c) Lever Rule at $z_B = 0.600$ ($266\;\mathrm{mmHg}$):**
$$\dfrac{n_{\mathrm{liq}}}{n_{\mathrm{vap}}} = \dfrac{y_B - z_B}{z_B - x_B} = \dfrac{0.7368 - 0.600}{0.600 - 0.500} = \dfrac{0.1368}{0.100} = 1.37$$
Roughly $57.8\%$ of the total moles remain in the liquid phase and $42.2\%$ are in the vapor phase.`,
        },
        {
          id: 'chem-14-2-ex2',
          number: '14.2.2',
          title: String.raw`Henry's Law Nitrogen Loading in Scuba Diving (Decompression Sickness)`,
          promptTex: String.raw`At body temperature ($310.15\;\mathrm{K}$), the Henry's law constant for $\ce{N2}$ in blood plasma is approximately $k_H = 6.0 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$, and air contains $x_{\ce{N2}} = 0.781$. A scuba diver breathes compressed air at $30.0\;\mathrm{m}$ depth ($P_{\mathrm{tot}} = 4.00\;\mathrm{atm}$) until equilibrated, then ascends rapidly to the surface ($P_{\mathrm{tot}} = 1.00\;\mathrm{atm}$). Calculate the volume of gaseous $\ce{N2}$ (in $\mathrm{mL}$ at $1.00\;\mathrm{atm}$, $310.15\;\mathrm{K}$) released from $5.0\;\mathrm{L}$ of blood.`,
          stepsNote: String.raw`Compute $[\ce{N2}]$ at $4.00\;\mathrm{atm}$ and $1.00\;\mathrm{atm}$, find $\Delta n_{\ce{N2}}$ in $5.0\;\mathrm{L}$, and convert to gas volume via $V = \dfrac{\Delta n R T}{P}$.`,
          solutionTex: String.raw`**Dissolved $\ce{N2}$ Concentrations:**
At $P_{\mathrm{tot}} = 1.00\;\mathrm{atm}$:
$$[\ce{N2}]_1 = (6.0 \times 10^{-4})(0.781 \times 1.00) = 4.69 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}}$$
At $P_{\mathrm{tot}} = 4.00\;\mathrm{atm}$:
$$[\ce{N2}]_4 = (6.0 \times 10^{-4})(0.781 \times 4.00) = 1.874 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}}$$

**Excess $\ce{N2}$ Released from $5.0\;\mathrm{L}$ of Blood:**
$$\Delta n_{\ce{N2}} = (1.874 \times 10^{-3} - 4.686 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}})(5.0\;\mathrm{L}) = 7.03 \times 10^{-3}\;\mathrm{mol}$$
$$V_{\ce{N2}} = \dfrac{(7.03 \times 10^{-3}\;\mathrm{mol})(0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(310.15\;\mathrm{K})}{1.00\;\mathrm{atm}} = 0.179\;\mathrm{L} = 179\;\mathrm{mL}$$
Releasing $179\;\mathrm{mL}$ of gas bubbles directly in blood vessels causes decompression sickness ("the bends"); slow staged ascent lets excess $\ce{N2}$ diffuse safely out through the lungs.`,
        },
        {
          id: 'chem-14-2-ex3',
          number: '14.2.3',
          title: String.raw`Single-Stage vs. Multi-Stage Liquid-Liquid Extraction via Nernst Partitioning`,
          promptTex: String.raw`An organic compound $\ce{X}$ has a partition coefficient $K_D = \dfrac{[\ce{X}]_{\mathrm{ether}}}{[\ce{X}]_{\mathrm{aq}}} = 4.0$ between diethyl ether and water. Starting with $100.0\;\mathrm{mL}$ of aqueous solution containing $1.00\;\mathrm{g}$ of $\ce{X}$, compare the percent extracted using $100.0\;\mathrm{mL}$ total ether applied as: (a) one $100.0\;\mathrm{mL}$ portion; (b) two $50.0\;\mathrm{mL}$ portions; and (c) four $25.0\;\mathrm{mL}$ portions.`,
          stepsNote: String.raw`Use $f_{\mathrm{rem}}(n) = \left(\dfrac{V_{\mathrm{aq}}}{V_{\mathrm{aq}} + K_D V_{\mathrm{org}}}\right)^n$ and compute $\%\text{ extracted} = (1 - f_{\mathrm{rem}}) \times 100\%$.`,
          solutionTex: String.raw`**(a) One $100.0\;\mathrm{mL}$ Extraction ($n = 1$):**
$$f_{\mathrm{rem}}(1) = \dfrac{100.0}{100.0 + (4.0)(100.0)} = \dfrac{1}{5} = 0.200 \implies 80.0\%\;\text{extracted}$$

**(b) Two $50.0\;\mathrm{mL}$ Extractions ($n = 2$):**
$$f_{\mathrm{rem}}(2) = \left(\dfrac{100.0}{100.0 + (4.0)(50.0)}\right)^2 = \left(\dfrac{1}{3}\right)^2 = \dfrac{1}{9} = 0.111 \implies 88.9\%\;\text{extracted}$$

**(c) Four $25.0\;\mathrm{mL}$ Extractions ($n = 4$):**
$$f_{\mathrm{rem}}(4) = \left(\dfrac{100.0}{100.0 + (4.0)(25.0)}\right)^4 = \left(\dfrac{1}{2}\right)^4 = \dfrac{1}{16} = 0.0625 \implies 93.8\%\;\text{extracted}$$
Splitting the exact same $100\;\mathrm{mL}$ solvent volume into four aliquots cuts unextracted loss by more than a factor of three.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-2-pp1',
          number: '14.2.1',
          title: String.raw`Henry's Law Dissolved Oxygen Concentration in Air-Equilibrated Water`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $25^\circ\mathrm{C}$, $k_H(\ce{O2}) = 1.30 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$. Calculate the dissolved concentration of $\ce{O2}$ ($M = 32.00\;\mathrm{g\cdot mol^{-1}}$) in pure water equilibrated with dry air at $1.00\;\mathrm{atm}$ ($x_{\ce{O2}} = 0.2095$), expressed in both $\mathrm{mol\cdot L^{-1}}$ and $\mathrm{mg\cdot L^{-1}}$.`,
          hintTex: String.raw`Compute $P_{\ce{O2}} = x_{\ce{O2}} P_{\mathrm{tot}}$, multiply by $k_H$, then multiply by $32.00 \times 10^3\;\mathrm{mg\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$[\ce{O2}] = k_H P_{\ce{O2}} = (1.30 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}})(0.2095\;\mathrm{atm}) = 2.72 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}}$$
$$\text{Mass concentration} = (2.723 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}})(32.00\;\mathrm{g\cdot mol^{-1}})(10^3\;\mathrm{mg\cdot g^{-1}}) = 8.72\;\mathrm{mg\cdot L^{-1}}$$`,
        },
        {
          id: 'chem-14-2-pp2',
          number: '14.2.2',
          title: String.raw`Determining Liquid Composition and Total Pressure from Vapor Composition`,
          difficulty: 'Standard',
          promptTex: String.raw`Two liquids $A$ ($P_A^\circ = 120.0\;\mathrm{kPa}$) and $B$ ($P_B^\circ = 40.0\;\mathrm{kPa}$) form an ideal binary solution at constant $T$. The equilibrium vapor above a liquid sample has mole fraction $y_A = 0.600$. Calculate the total vapor pressure $P_{\mathrm{tot}}$ and the liquid mole fraction $x_A$.`,
          hintTex: String.raw`Use the dew-point pressure equation $P_{\mathrm{tot}} = \dfrac{P_A^\circ P_B^\circ}{P_A^\circ + (P_B^\circ - P_A^\circ) y_A}$, then solve $x_A = \dfrac{y_A P_{\mathrm{tot}}}{P_A^\circ}$.`,
          solutionTex: String.raw`$$P_{\mathrm{tot}} = \dfrac{(120.0)(40.0)}{120.0 + (40.0 - 120.0)(0.600)} = \dfrac{4800}{120.0 - 48.0} = \dfrac{4800}{72.0} = 66.67\;\mathrm{kPa}$$
$$x_A = \dfrac{y_A P_{\mathrm{tot}}}{P_A^\circ} = \dfrac{(0.600)(66.67)}{120.0} = \dfrac{40.0}{120.0} = 0.333$$`,
        },
        {
          id: 'chem-14-2-pp3',
          number: '14.2.3',
          title: String.raw`Deriving the Ideal Dew-Point Curve and Proving Vapor Enrichment ($y_A > x_A$)`,
          difficulty: 'Derivation',
          promptTex: String.raw`For an ideal binary solution obeying Raoult's law with $P_A^\circ > P_B^\circ$: (a) eliminate $x_A$ between $P_A = x_A P_A^\circ = y_A P_{\mathrm{tot}}$ and $P_B = (1 - x_A) P_B^\circ = (1 - y_A) P_{\mathrm{tot}}$ to derive $P_{\mathrm{tot}}(y_A)$; (b) prove algebraically that $y_A - x_A > 0$ for every $0 < x_A < 1$.`,
          hintTex: String.raw`Solve each Raoult relation for $x_A$ and $1 - x_A$ and add them to equal $1$. For part (b), factor $y_A - x_A$ over the common denominator $P_{\mathrm{tot}}$.`,
          solutionTex: String.raw`**(a) Dew-Point Pressure Curve:**
From $x_A = \dfrac{y_A P_{\mathrm{tot}}}{P_A^\circ}$ and $1 - x_A = \dfrac{(1 - y_A) P_{\mathrm{tot}}}{P_B^\circ}$, summing gives:
$$1 = P_{\mathrm{tot}}\left(\dfrac{y_A}{P_A^\circ} + \dfrac{1 - y_A}{P_B^\circ}\right) = P_{\mathrm{tot}}\,\dfrac{y_A P_B^\circ + (1 - y_A) P_A^\circ}{P_A^\circ P_B^\circ}$$
Inverting gives:
$$P_{\mathrm{tot}}(y_A) = \dfrac{P_A^\circ P_B^\circ}{P_A^\circ + (P_B^\circ - P_A^\circ) y_A}$$

**(b) Proof of Vapor Enrichment:**
$$y_A - x_A = \dfrac{x_A P_A^\circ}{x_A P_A^\circ + (1 - x_A)P_B^\circ} - x_A = \dfrac{x_A(1 - x_A)(P_A^\circ - P_B^\circ)}{P_{\mathrm{tot}}}$$
Since $x_A > 0$, $1 - x_A > 0$, $P_{\mathrm{tot}} > 0$, and $P_A^\circ - P_B^\circ > 0$, every factor is strictly positive, proving $y_A > x_A$ across the entire composition range.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Henry’s Law',
          formulaTex: String.raw`C_g = k_H P_g, \qquad P_g = K_H x_g`,
          conditionNote: String.raw`Applies to dilute, non-reacting dissolved gases; $k_H$ decreases as $T$ increases.`,
        },
        {
          name: 'Raoult’s Law and Vapor Enrichment',
          formulaTex: String.raw`P_i = x_i P_i^\circ, \qquad y_A = \dfrac{x_A P_A^\circ}{x_A P_A^\circ + (1 - x_A)P_B^\circ}, \qquad P_{\mathrm{tot}}(y_A) = \dfrac{P_A^\circ P_B^\circ}{P_A^\circ + (P_B^\circ - P_A^\circ)y_A}`,
          conditionNote: String.raw`Exact for ideal binary liquid mixtures at constant $T$.`,
        },
        {
          name: 'Lever Rule and Fenske Plates',
          formulaTex: String.raw`\dfrac{n_{\mathrm{liq}}}{n_{\mathrm{vap}}} = \dfrac{y_A - z_A}{z_A - x_A}, \qquad N_{\min} = \dfrac{\ln\!\left[\left(\dfrac{x_{A,D}}{x_{B,D}}\right)\left(\dfrac{x_{B,W}}{x_{A,W}}\right)\right]}{\ln \alpha_{AB}}`,
          conditionNote: String.raw`$\alpha_{AB} = \dfrac{P_A^\circ}{P_B^\circ}$; $N_{\min}$ gives minimum theoretical plates at total reflux.`,
        },
        {
          name: 'Multi-Stage Nernst Extraction',
          formulaTex: String.raw`f_{\mathrm{rem}}(n) = \left(\dfrac{V_{\mathrm{aq}}}{V_{\mathrm{aq}} + K_D V_{\mathrm{org}}}\right)^n`,
          conditionNote: String.raw`$K_D = \dfrac{[\ce{X}]_{\mathrm{org}}}{[\ce{X}]_{\mathrm{aq}}}$; $n$ sequential extractions with volume $V_{\mathrm{org}}$ each.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing liquid mole fraction $x_i$ with vapor mole fraction $y_i$; for the more volatile component ($P_A^\circ > P_B^\circ$), $y_A > x_A$ always.`,
        String.raw`Using $P_{\mathrm{tot}}$ instead of the individual gas partial pressure $P_g = x_g P_{\mathrm{tot}}$ in Henry's law $C_g = k_H P_g$.`,
        String.raw`Inverting the lever-rule segments: the liquid fraction is proportional to the **opposite** tie-line segment $(y_A - z_A)$, not $(z_A - x_A)$.`,
      ],
    },
    {
      id: 'chem-14-3',
      chapterNumber: 14,
      sectionCode: '14.3',
      title: 'Colligative Properties: Vapor-Pressure Lowering, Boiling/Freezing Shifts, and Osmotic Pressure',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-14-2', 'chem-13-3'],
      learningObjectives: [
        String.raw`Explain all four **colligative properties** from one unified principle: dilution lowers the solvent's chemical potential by $R T \ln x_A < 0$.`,
        String.raw`Derive and apply the ebullioscopic and cryoscopic constants $K_b = \dfrac{R(T_b^\circ)^2 M_A}{\Delta_{\mathrm{vap}} H^\circ}$ and $K_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}$ in $\Delta T_b = i K_b m$ and $\Delta T_f = i K_f m$.`,
        String.raw`Derive and apply the **van 't Hoff osmotic pressure equation** $\Pi = i M R T$ for macromolecular molar-mass determination and reverse-osmosis desalination.`,
        String.raw`Quantify why osmometry achieves far greater sensitivity than cryoscopy for high-molar-mass polymers and proteins.`,
      ],
      overviewTex: String.raw`**Colligative properties** (vapor-pressure lowering, boiling-point elevation, freezing-point depression, and osmotic pressure) depend in dilute ideal solutions solely on the **total number of dissolved solute particles**, independent of their chemical structure. All four effects arise from a single thermodynamic shift: mixing solute into a pure liquid lowers the solvent's chemical potential $\mu_A = \mu_A^\circ + RT\ln x_A$, stabilizing the liquid phase relative to pure solid and pure vapor.`,
      lectureBlocks: [
        {
          id: 'chem-14-3-b1',
          heading: '1. Unified Thermodynamic Origin and Vapor-Pressure Lowering',
          bodyTex: String.raw`When a **non-volatile solute** ($B$) dissolves in a pure liquid solvent ($A$) without entering the solid crystal lattice upon freezing:
- The pure solid chemical potential $\mu_A^*(\mathrm{s})$ and pure vapor chemical potential $\mu_A^*(\mathrm{g})$ are **unchanged**.
- The liquid solvent chemical potential drops by:
$$\mu_A(\mathrm{l}) = \mu_A^*(\mathrm{l}) + R T \ln x_A < \mu_A^*(\mathrm{l}) \qquad (0 < x_A < 1)$$
This downward shift of the liquid $\mu_A(T)$ curve simultaneously widens the liquid stability window: the liquid-solid intersection shifts **downward** (freezing-point depression, $T_f < T_f^\circ$) and the liquid-vapor intersection shifts **upward** (boiling-point elevation, $T_b > T_b^\circ$).

Because the solute contributes zero vapor pressure, Raoult's law gives **vapor-pressure lowering** directly:
$$P_A = x_A P_A^\circ = (1 - x_B) P_A^\circ \implies \Delta P \equiv P_A^\circ - P_A = x_B P_A^\circ$$
For a solute that dissociates into $i$ effective particles per formula unit, $x_B = \dfrac{i n_B}{n_A + i n_B}$.`,
        },
        {
          id: 'chem-14-3-b2',
          heading: '2. Boiling-Point Elevation ($\\Delta T_b$) and Freezing-Point Depression ($\\Delta T_f$)',
          bodyTex: String.raw`Equating $\mu_A^*(\mathrm{s}) = \mu_A^*(\mathrm{l}) + R T_f \ln x_A$ at the depressed freezing point $T_f$ and integrating via the Gibbs-Helmholtz equation gives $\ln x_A = -\dfrac{\Delta_{\mathrm{fus}} H^\circ}{R}\left(\dfrac{1}{T_f} - \dfrac{1}{T_f^\circ}\right)$. In dilute solutions ($-\ln x_A = -\ln(1 - x_B) \approx x_B \approx i m M_A$ and $T_f T_f^\circ \approx (T_f^\circ)^2$), this reduces to:
$$\Delta T_f \equiv T_f^\circ - T_f = i K_f m, \qquad K_f = \dfrac{R (T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}$$
An identical derivation at the liquid-vapor boundary yields:
$$\Delta T_b \equiv T_b - T_b^\circ = i K_b m, \qquad K_b = \dfrac{R (T_b^\circ)^2 M_A}{\Delta_{\mathrm{vap}} H^\circ}$$
where $M_A$ is the **solvent** molar mass in $\mathrm{kg\cdot mol^{-1}}$. Because $\Delta_{\mathrm{fus}} H^\circ$ is much smaller than $\Delta_{\mathrm{vap}} H^\circ$ for every solvent, $K_f$ is always substantially larger than $K_b$:

$$\begin{array}{lcccc}
\hline
\textbf{Solvent} & T_f^\circ\;(^\circ\mathrm{C}) & K_f\;(\mathrm{K\cdot kg\cdot mol^{-1}}) & T_b^\circ\;(^\circ\mathrm{C}) & K_b\;(\mathrm{K\cdot kg\cdot mol^{-1}}) \\
\hline
\text{Water } (\ce{H2O}) & 0.00 & 1.86 & 100.00 & 0.512 \\
\text{Benzene } (\ce{C6H6}) & 5.53 & 5.12 & 80.10 & 2.53 \\
\text{Cyclohexane } (\ce{C6H12}) & 6.55 & 20.0 & 80.74 & 2.79 \\
\text{Camphor } (\ce{C10H16O}) & 178.8 & 39.7 & 207.4 & 5.61 \\
\hline
\end{array}$$
Camphor's exceptionally large $K_f = 39.7\;\mathrm{K\cdot kg\cdot mol^{-1}}$ (due to its high $T_f^\circ$, large $M_A$, and small $\Delta_{\mathrm{fus}} H^\circ$) makes it ideal for microscale organic molar-mass determination (Rast method).`,
        },
        {
          id: 'chem-14-3-b3',
          heading: '3. Osmotic Pressure ($\\Pi$), Reverse Osmosis, and Macromolecular Osmometry',
          bodyTex: String.raw`When a solution is separated from pure solvent by a **semipermeable membrane** permeable only to solvent $A$, solvent flows spontaneously into the solution (from higher $\mu_A^*$ to lower $\mu_A$) until the hydrostatic excess pressure $\Pi$ (**osmotic pressure**) applied to the solution restores chemical-potential equality:
$$\mu_A^*(\mathrm{l}, P) = \mu_A(\mathrm{soln}, P + \Pi) = \mu_A^*(\mathrm{l}, P) + \int_P^{P+\Pi} V_{m,A}^\circ\,dP' + R T \ln x_A$$
Assuming incompressible solvent ($V_{m,A}^\circ$ constant), $\Pi V_{m,A}^\circ = -R T \ln x_A$. For dilute solutions ($-\ln x_A \approx \dfrac{i n_B}{n_A}$ and $n_A V_{m,A}^\circ \approx V_{\mathrm{soln}}$), this produces the **van 't Hoff osmotic equation**:
$$\Pi = i \left(\dfrac{n_B}{V_{\mathrm{soln}}}\right) R T = i M R T$$
- **Reverse Osmosis (Desalination):** Applying external hydraulic pressure $P_{\mathrm{app}} > \Pi$ on the saline side reverses solvent flow, forcing pure freshwater out of seawater ($\Pi \approx 25\;\mathrm{bar}$; real plants operate at $55\text{ to }70\;\mathrm{bar}$ to sustain rapid flux).
- **Sensitivity for Macromolecules:** A $1.0 \times 10^{-4}\;\mathrm{M}$ protein solution depresses water's freezing point by only $0.19\;\mathrm{mK}$ (far below routine thermometer resolution) yet generates a cleanly measurable osmotic pressure of $\Pi = 1.86\;\mathrm{mmHg}$ ($25.3\;\mathrm{mm}$ of water column).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-3-ex1',
          number: '14.3.1',
          title: String.raw`Protein Molar Mass by Osmometry vs. Cryoscopy Sensitivity`,
          promptTex: String.raw`Dissolving $25.0\;\mathrm{mg}$ of a globular protein in $10.0\;\mathrm{mL}$ of water at $298.15\;\mathrm{K}$ produces an osmotic pressure of $\Pi = 2.25\;\mathrm{mmHg}$. (a) Calculate the protein's molar mass $M$. (b) Compute the freezing-point depression $\Delta T_f$ of the same solution ($K_f = 1.86\;\mathrm{K\cdot kg\cdot mol^{-1}}$) to demonstrate why osmometry is required.`,
          stepsNote: String.raw`Convert $\Pi$ from $\mathrm{mmHg}$ to $\mathrm{atm}$ ($\div 760$) to match $R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$, and take $i = 1$ for a neutral macromolecule.`,
          solutionTex: String.raw`**(a) Molar Mass from $\Pi = M_{\mathrm{conc}} R T$:**
$$\Pi = \dfrac{2.25\;\mathrm{mmHg}}{760\;\mathrm{mmHg\cdot atm^{-1}}} = 2.961 \times 10^{-3}\;\mathrm{atm}$$
$$M_{\mathrm{conc}} = \dfrac{\Pi}{R T} = \dfrac{2.961 \times 10^{-3}\;\mathrm{atm}}{(0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})} = 1.210 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}}$$
Moles of protein in $0.0100\;\mathrm{L}$: $n = (1.210 \times 10^{-4})(0.0100) = 1.210 \times 10^{-6}\;\mathrm{mol}$.
$$M_{\mathrm{protein}} = \dfrac{0.0250\;\mathrm{g}}{1.210 \times 10^{-6}\;\mathrm{mol}} = 2.07 \times 10^4\;\mathrm{g\cdot mol^{-1}}$$

**(b) Corresponding Freezing-Point Depression:**
Since the solution is extremely dilute ($m \approx M_{\mathrm{conc}} = 1.210 \times 10^{-4}\;\mathrm{mol\cdot kg^{-1}}$):
$$\Delta T_f = (1.86)(1.210 \times 10^{-4}) = 2.25 \times 10^{-4}\;\mathrm{K} = 0.225\;\mathrm{mK}$$
Measuring $0.225\;\mathrm{mK}$ accurately is impractical, whereas $2.25\;\mathrm{mmHg}$ ($30.6\;\mathrm{mm}\;\ce{H2O}$) is easily resolved.`,
        },
        {
          id: 'chem-14-3-ex2',
          number: '14.3.2',
          title: String.raw`Calculating $K_f$ and $K_b$ of Water from First-Principles Thermodynamics`,
          promptTex: String.raw`Pure water ($M_A = 18.015\;\mathrm{g\cdot mol^{-1}}$) melts at $T_f^\circ = 273.15\;\mathrm{K}$ with $\Delta_{\mathrm{fus}} H^\circ = 6008\;\mathrm{J\cdot mol^{-1}}$ and boils at $T_b^\circ = 373.15\;\mathrm{K}$ with $\Delta_{\mathrm{vap}} H^\circ = 40660\;\mathrm{J\cdot mol^{-1}}$. Compute $K_f$ and $K_b$ directly from their thermodynamic formulas and explain why $K_f$ exceeds $K_b$ by a factor of $3.6$.`,
          stepsNote: String.raw`Express solvent molar mass in kilograms per mole: $M_A = 0.018015\;\mathrm{kg\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**Cryoscopic Constant $K_f$:**
$$K_f = \dfrac{R (T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ} = \dfrac{(8.3145)(273.15)^2(0.018015)}{6008} = 1.860\;\mathrm{K\cdot kg\cdot mol^{-1}}$$

**Ebullioscopic Constant $K_b$:**
$$K_b = \dfrac{R (T_b^\circ)^2 M_A}{\Delta_{\mathrm{vap}} H^\circ} = \dfrac{(8.3145)(373.15)^2(0.018015)}{40660} = 0.513\;\mathrm{K\cdot kg\cdot mol^{-1}}$$

Although $\left(\dfrac{T_b^\circ}{T_f^\circ}\right)^2 = 1.866$ favors $K_b$, $\Delta_{\mathrm{vap}} H^\circ$ is $6.77$ times larger than $\Delta_{\mathrm{fus}} H^\circ$ (breaking all hydrogen bonds into vapor costs far more enthalpy than melting into a hydrogen-bonded liquid), making $\dfrac{K_f}{K_b} = \dfrac{6.77}{1.866} = 3.63$.`,
        },
        {
          id: 'chem-14-3-ex3',
          number: '14.3.3',
          title: String.raw`Minimum Reverse-Osmosis Pressure for Desalinating Seawater`,
          promptTex: String.raw`Approximate seawater as $0.550\;\mathrm{M}$ aqueous $\ce{NaCl}$ with an experimental van 't Hoff factor $i = 1.85$ at $298.15\;\mathrm{K}$. Calculate the minimum hydraulic pressure (in $\mathrm{atm}$ and $\mathrm{bar}$) needed to initiate reverse-osmosis desalination.`,
          stepsNote: String.raw`Apply $\Pi = i M R T$ using $R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$ and $R = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`$$\Pi = (1.85)(0.550\;\mathrm{mol\cdot L^{-1}})(0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K}) = 24.9\;\mathrm{atm}$$
In $\mathrm{bar}$:
$$\Pi = (1.85)(0.550)(0.083145)(298.15) = 25.2\;\mathrm{bar}$$
Any applied pressure above $25.2\;\mathrm{bar}$ reverses the chemical-potential gradient across the membrane and drives pure water out of seawater.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-3-pp1',
          number: '14.3.1',
          title: String.raw`Linking Boiling-Point Elevation and Freezing-Point Depression of Coolant`,
          difficulty: 'Foundational',
          promptTex: String.raw`An aqueous ethylene glycol (non-electrolyte, $i = 1$) radiator coolant boils at $101.8^\circ\mathrm{C}$ at $1\;\mathrm{atm}$ ($K_b = 0.512\;\mathrm{K\cdot kg\cdot mol^{-1}}$, $K_f = 1.86\;\mathrm{K\cdot kg\cdot mol^{-1}}$). Estimate its freezing point.`,
          hintTex: String.raw`Find molality from $\Delta T_b = 1.8\;\mathrm{K} = K_b m$, then compute $T_f = 0.00^\circ\mathrm{C} - K_f m$.`,
          solutionTex: String.raw`$$m = \dfrac{\Delta T_b}{K_b} = \dfrac{1.8}{0.512} = 3.516\;\mathrm{mol\cdot kg^{-1}}$$
$$\Delta T_f = (1.86)(3.516) = 6.54^\circ\mathrm{C} \implies T_f = -6.5^\circ\mathrm{C}$$`,
        },
        {
          id: 'chem-14-3-pp2',
          number: '14.3.2',
          title: String.raw`Molar Mass Determination via Rast Camphor Cryoscopy`,
          difficulty: 'Standard',
          promptTex: String.raw`Dissolving $0.240\;\mathrm{g}$ of a non-electrolyte aromatic hydrocarbon in $10.0\;\mathrm{g}$ of pure camphor ($K_f = 39.7\;\mathrm{K\cdot kg\cdot mol^{-1}}$) lowers the freezing point by $\Delta T_f = 7.45\;\mathrm{K}$. Determine the molar mass of the hydrocarbon and identify a plausible molecular formula.`,
          hintTex: String.raw`Solve for $m = \dfrac{\Delta T_f}{K_f}$, compute moles in $0.0100\;\mathrm{kg}$ camphor, and divide mass by moles.`,
          solutionTex: String.raw`$$m = \dfrac{7.45\;\mathrm{K}}{39.7\;\mathrm{K\cdot kg\cdot mol^{-1}}} = 0.1877\;\mathrm{mol\cdot kg^{-1}}$$
$$n = (0.1877\;\mathrm{mol\cdot kg^{-1}})(0.0100\;\mathrm{kg}) = 1.877 \times 10^{-3}\;\mathrm{mol}$$
$$M = \dfrac{0.240\;\mathrm{g}}{1.877 \times 10^{-3}\;\mathrm{mol}} = 128\;\mathrm{g\cdot mol^{-1}}$$
This matches naphthalene ($\ce{C10H8}$, $M = 128.17\;\mathrm{g\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-14-3-pp3',
          number: '14.3.3',
          title: String.raw`Thermodynamic Derivation of $\Delta T_f = K_f m$ from Gibbs-Helmholtz`,
          difficulty: 'Derivation',
          promptTex: String.raw`At the depressed freezing point $T_f$ of an ideal dilute solution of solvent mole fraction $x_A$, pure solid solvent is in equilibrium with liquid solvent: $\mu_A^*(\mathrm{s}, T_f) = \mu_A^*(\mathrm{l}, T_f) + R T_f \ln x_A$. Differentiate with respect to $T_f$ using the Gibbs-Helmholtz equation, integrate from $T_f^\circ$ ($x_A = 1$) to $T_f$ assuming constant $\Delta_{\mathrm{fus}} H^\circ$, and apply the dilute limit to derive $\Delta T_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}\,m$.`,
          hintTex: String.raw`Rearrange to $\ln x_A = -\dfrac{\Delta_{\mathrm{fus}} G^\circ(T_f)}{R T_f}$, differentiate using $\dfrac{d}{dT}\!\left(\dfrac{\Delta G^\circ}{T}\right) = -\dfrac{\Delta H^\circ}{T^2}$, and approximate $-\ln(1 - x_B) \approx x_B \approx m M_A$.`,
          solutionTex: String.raw`Since $\Delta_{\mathrm{fus}} G^\circ(T_f) = \mu_A^*(\mathrm{l}, T_f) - \mu_A^*(\mathrm{s}, T_f)$, the phase-equilibrium condition rearranges to:
$$\ln x_A = -\dfrac{\Delta_{\mathrm{fus}} G^\circ(T_f)}{R T_f}$$
Differentiating with respect to $T_f$ and applying the Gibbs-Helmholtz equation gives:
$$\dfrac{d\ln x_A}{dT_f} = -\dfrac{1}{R}\dfrac{d}{dT_f}\!\left(\dfrac{\Delta_{\mathrm{fus}} G^\circ}{T_f}\right) = +\dfrac{\Delta_{\mathrm{fus}} H^\circ}{R T_f^2}$$
Integrating from $(x_A = 1, T = T_f^\circ)$ to $(x_A, T_f)$ with constant $\Delta_{\mathrm{fus}} H^\circ$:
$$\ln x_A = -\dfrac{\Delta_{\mathrm{fus}} H^\circ}{R}\left(\dfrac{1}{T_f} - \dfrac{1}{T_f^\circ}\right) = -\dfrac{\Delta_{\mathrm{fus}} H^\circ}{R}\dfrac{T_f^\circ - T_f}{T_f T_f^\circ}$$
In the dilute limit ($x_B \ll 1$, $\Delta T_f \ll T_f^\circ$): $\ln x_A = \ln(1 - x_B) \approx -x_B \approx -m M_A$ and $T_f T_f^\circ \approx (T_f^\circ)^2$. Substituting gives:
$$m M_A = \dfrac{\Delta_{\mathrm{fus}} H^\circ}{R (T_f^\circ)^2}\,\Delta T_f \implies \Delta T_f = \left(\dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}\right) m = K_f m$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Vapor-Pressure Lowering',
          formulaTex: String.raw`\Delta P = P_A^\circ - P_A = x_B P_A^\circ`,
          conditionNote: String.raw`Non-volatile solute in an ideal solution.`,
        },
        {
          name: 'Ebullioscopy and Cryoscopy',
          formulaTex: String.raw`\Delta T_b = i K_b m, \quad K_b = \dfrac{R(T_b^\circ)^2 M_A}{\Delta_{\mathrm{vap}} H^\circ}; \qquad \Delta T_f = i K_f m, \quad K_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}`,
          conditionNote: String.raw`Add $\Delta T_b$ to $T_b^\circ$; subtract $\Delta T_f$ from $T_f^\circ$; $M_A$ is solvent molar mass in $\mathrm{kg\cdot mol^{-1}}$.`,
        },
        {
          name: 'van ’t Hoff Osmotic Pressure',
          formulaTex: String.raw`\Pi = i M R T`,
          conditionNote: String.raw`Dilute solutions across a solvent-only semipermeable membrane.`,
        },
      ],
      commonMistakes: [
        String.raw`Reporting $\Delta T_f$ itself as the freezing point instead of $T_f = T_f^\circ - \Delta T_f$ (critical for non-aqueous solvents like benzene where $T_f^\circ = 5.53^\circ\mathrm{C}$).`,
        String.raw`Using solute molar mass instead of **solvent** molar mass $M_A$ inside $K_f = \dfrac{R(T_f^\circ)^2 M_A}{\Delta_{\mathrm{fus}} H^\circ}$.`,
        String.raw`Forgetting to convert $\Pi$ from $\mathrm{mmHg}$ or $\mathrm{kPa}$ into $\mathrm{atm}$ or $\mathrm{bar}$ matching the chosen value of $R$.`,
      ],
    },
    {
      id: 'chem-14-4',
      chapterNumber: 14,
      sectionCode: '14.4',
      title: 'Non-Ideal Solutions, Excess Thermodynamic Functions, and Azeotropes',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-14-2', 'chem-13-5'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional and Vacuum Distillation',
          context: 'Inspect positive/negative Raoult deviations and minimum-/maximum-boiling azeotropes.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Partial Derivatives, Total Differentials, and Maxwell Relations',
          context: 'Apply the Gibbs-Duhem differential constraint and curvature tests for liquid-liquid demixing.',
        },
      ],
      learningObjectives: [
        String.raw`Define liquid **activity** $a_i = \gamma_i x_i$ and extract **activity coefficients** $\gamma_i = \dfrac{P_i}{x_i P_i^\circ}$ from experimental partial vapor pressures.`,
        String.raw`Relate **positive** ($\gamma_i > 1$, $\Delta_{\mathrm{mix}} H > 0$) and **negative** ($\gamma_i < 1$, $\Delta_{\mathrm{mix}} H < 0$) deviations from Raoult's law to intermolecular $A\text{--}B$ versus $A\text{--}A/B\text{--}B$ attractions.`,
        String.raw`Analyze the **regular solution model** ($G^E = \Omega x_A x_B$, $\ln\gamma_A = \dfrac{\Omega}{RT}x_B^2$), verify consistency with the **Gibbs-Duhem equation**, and compute the upper critical solution temperature $T_c = \dfrac{\Omega}{2R}$.`,
        String.raw`Explain why strong non-ideal deviations produce **minimum-boiling** and **maximum-boiling azeotropes** ($y_i = x_i$) and identify strategies for breaking azeotropes.`,
      ],
      overviewTex: String.raw`Real liquid mixtures deviate systematically from Raoult's law whenever $A\text{--}B$ intermolecular forces differ from pure-component $A\text{--}A$ and $B\text{--}B$ interactions. Quantifying these deviations through **activity coefficients** $\gamma_i$ and **excess thermodynamic functions** ($G^E, H^E, S^E$) explains two major phenomena of physical and industrial chemistry: **liquid-liquid phase separation** (immiscibility below $T_c$) and **azeotropes** that limit simple fractional distillation.`,
      lectureBlocks: [
        {
          id: 'chem-14-4-b1',
          heading: '1. Activity Coefficients ($a_i = \\gamma_i x_i$) and Deviations from Raoult’s Law',
          bodyTex: String.raw`For a real liquid mixture, the chemical potential of component $i$ retains its logarithmic form by replacing mole fraction $x_i$ with **activity** $a_i = \gamma_i x_i$:
$$\mu_i = \mu_i^* + R T \ln a_i = \mu_i^* + R T \ln(\gamma_i x_i)$$
In the **Raoult's-law convention** (pure liquid standard state: $\gamma_i \to 1$ as $x_i \to 1$), equating liquid and ideal-vapor chemical potentials yields the modified Raoult's law:
$$P_i = a_i P_i^\circ = \gamma_i x_i P_i^\circ \implies \gamma_i = \dfrac{P_i}{x_i P_i^\circ}$$

$$\begin{array}{lllll}
\hline
\textbf{Deviation} & \gamma_i & \Delta_{\mathrm{mix}} H & \textbf{Molecular Cause} & \textbf{Archetypal System} \\
\hline
\text{Ideal} & \gamma_i = 1 & 0 & A\text{--}B \approx \dfrac{1}{2}(A\text{--}A + B\text{--}B) & \text{Benzene + Toluene} \\
\text{Positive} & \gamma_i > 1 & > 0\text{ (endothermic)} & A\text{--}B\text{ weaker than pure} & \text{Ethanol + Water, Acetone + }\ce{CS2} \\
\text{Negative} & \gamma_i < 1 & < 0\text{ (exothermic)} & A\text{--}B\text{ stronger (H-bonding)} & \text{Chloroform + Acetone, }\ce{HCl}\text{ + Water} \\
\hline
\end{array}$$
Note that even in a non-ideal solution, the solvent approaches Raoult's law ($P_A \to x_A P_A^\circ$) as $x_A \to 1$, while the dilute solute approaches Henry's law ($P_B \to K_{H,B} x_B$) as $x_B \to 0$ (illustrated interactively in Section 14.2).`,
        },
        {
          id: 'chem-14-4-b2',
          heading: '2. Excess Functions, Regular Solutions, Gibbs-Duhem, and Liquid-Liquid Demixing',
          bodyTex: String.raw`An **excess thermodynamic function** $X^E$ measures the difference between a real mixing property and an ideal solution at the same $(T, P, x)$:
$$G^E \equiv \Delta_{\mathrm{mix}} G - \Delta_{\mathrm{mix}} G^{\mathrm{id}} = R T \sum_i x_i \ln\gamma_i, \qquad G^E = H^E - T S^E$$
Because chemical potentials in a binary mixture are linked at constant $T$ and $P$ by the **Gibbs-Duhem equation** ($x_A\,d\mu_A + x_B\,d\mu_B = 0$), the two activity coefficients cannot vary independently:
$$x_A\,d\ln\gamma_A + x_B\,d\ln\gamma_B = 0$$
Consequently, if component $A$ exhibits positive deviation ($\gamma_A > 1$) across the composition range, component $B$ must also exhibit positive deviation.

The simplest thermodynamic model satisfying Gibbs-Duhem is the **regular solution model**, which assumes ideal mixing entropy ($S^E = 0$) and a quadratic interaction enthalpy ($H^E = G^E = \Omega x_A x_B$, where $\Omega$ measures the energetic penalty of forming $A\text{--}B$ contacts):
$$\ln\gamma_A = \dfrac{\Omega}{RT} x_B^2, \qquad \ln\gamma_B = \dfrac{\Omega}{RT} x_A^2$$
When $\Omega > 0$ (unfavorable $A\text{--}B$ mixing), cooling eventually makes $\Delta_{\mathrm{mix}} G(x_A) = \Omega x_A(1 - x_A) + RT[x_A\ln x_A + (1 - x_A)\ln(1 - x_A)]$ develop two minima separated by an unstable barrier ($\dfrac{\partial^2 \Delta_{\mathrm{mix}} G}{\partial x_A^2} < 0$). The mixture splits into two immiscible liquid phases below the **upper critical solution temperature (UCST)**:
$$T_c = \dfrac{\Omega}{2 R}$$`,
        },
        {
          id: 'chem-14-4-b3',
          heading: '3. Minimum-Boiling and Maximum-Boiling Azeotropes',
          bodyTex: String.raw`When non-ideal deviations are sufficiently strong relative to the difference $|P_A^\circ - P_B^\circ|$, the total vapor pressure $P_{\mathrm{tot}}(x_A)$ passes through an extremum (and the boiling-point curve $T_b(x_A)$ passes through the opposite extremum). At that exact composition (**azeotrope**), the **Konowaloff theorem** guarantees that liquid and vapor compositions become identical:
$$y_A = x_A \qquad (\text{at the azeotropic point})$$
- **Minimum-Boiling Azeotrope** (strong positive deviation, $P_{\mathrm{tot}}$ maximum): The mixture boils at a temperature **lower** than either pure component. For example, ethanol ($T_b^\circ = 78.37^\circ\mathrm{C}$) and water ($100.00^\circ\mathrm{C}$) form a minimum-boiling azeotrope at $95.6\;\mathrm{wt}\%$ ethanol ($78.15^\circ\mathrm{C}$), preventing simple atmospheric distillation from producing anhydrous ($100\%$) ethanol.
- **Maximum-Boiling Azeotrope** (strong negative deviation, $P_{\mathrm{tot}}$ minimum): The mixture boils at a temperature **higher** than either pure component. For example, $\ce{HCl}$ and water form a maximum-boiling azeotrope at $20.2\;\mathrm{wt}\%$ $\ce{HCl}$ ($108.6^\circ\mathrm{C}$), which is used to prepare constant-boiling standard acid solutions.

Because vaporization at the azeotrope produces zero composition change, industrial separations **break azeotropes** via (i) **pressure-swing distillation** (shifting $P$ shifts the azeotropic composition), (ii) **azeotropic/extractive distillation** (adding an entrainer such as cyclohexane or ethylene glycol), or (iii) **molecular-sieve adsorption** (zeolite $3\text{ \AA}$ pores selectively trap water from $95.6\%$ ethanol).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-4-ex1',
          number: '14.4.1',
          title: String.raw`Activity Coefficients and Excess Gibbs Energy of Chloroform-Acetone`,
          promptTex: String.raw`At $35.2^\circ\mathrm{C}$ ($308.35\;\mathrm{K}$), pure chloroform ($C$) has $P_C^\circ = 293\;\mathrm{Torr}$ and pure acetone ($A$) has $P_A^\circ = 347\;\mathrm{Torr}$. Above an equimolar liquid mixture ($x_C = x_A = 0.500$), the measured partial vapor pressures are $P_C = 119\;\mathrm{Torr}$ and $P_A = 142\;\mathrm{Torr}$. Compute (a) the ideal vs. actual total vapor pressure, (b) the Raoult activity coefficients $\gamma_C$ and $\gamma_A$, and (c) the molar excess Gibbs energy $G^E$ in $\mathrm{J\cdot mol^{-1}}$.`,
          stepsNote: String.raw`Use $\gamma_i = \dfrac{P_i}{x_i P_i^\circ}$ and $G^E = RT(x_C \ln\gamma_C + x_A \ln\gamma_A)$.`,
          solutionTex: String.raw`**(a) Ideal vs. Actual Total Vapor Pressure:**
$$P_{\mathrm{tot}}^{\mathrm{id}} = (0.500)(293) + (0.500)(347) = 146.5 + 173.5 = 320.0\;\mathrm{Torr}$$
$$P_{\mathrm{tot}}^{\mathrm{real}} = 119 + 142 = 261\;\mathrm{Torr} < 320.0\;\mathrm{Torr}\quad\text{(strong negative deviation)}$$

**(b) Raoult Activity Coefficients:**
$$\gamma_C = \dfrac{119}{(0.500)(293)} = 0.812, \qquad \gamma_A = \dfrac{142}{(0.500)(347)} = 0.818$$

**(c) Excess Molar Gibbs Energy:**
$$G^E = (8.3145)(308.35)\left[0.500\ln(0.8123) + 0.500\ln(0.8184)\right] = (2563.8)(-0.2041) = -523\;\mathrm{J\cdot mol^{-1}}$$
The strong negative deviation ($G^E < 0$, $\gamma_i < 1$) arises from an intermolecular $\ce{Cl3C-H\cdots O=C(CH3)2}$ hydrogen bond that cannot exist in either pure liquid alone.`,
        },
        {
          id: 'chem-14-4-ex2',
          number: '14.4.2',
          title: String.raw`Regular-Solution Activity Coefficients and Critical Demixing Temperature ($T_c$)`,
          promptTex: String.raw`A binary liquid mixture follows the regular solution model with interaction parameter $\Omega = +5.80\;\mathrm{kJ\cdot mol^{-1}}$. (a) Calculate the upper critical solution temperature $T_c$ below which the liquids separate into two immiscible phases. (b) At $T = 300\;\mathrm{K}$ and $x_A = 0.250$, compute $\gamma_A$ and $\gamma_B$ (for the hypothetical single-phase state) and state whether the mixture is stable or phase-separated.`,
          stepsNote: String.raw`Use $T_c = \dfrac{\Omega}{2R}$ and $\gamma_A = \exp\!\left(\dfrac{\Omega}{RT} x_B^2\right)$.`,
          solutionTex: String.raw`**(a) Upper Critical Solution Temperature ($T_c$):**
$$T_c = \dfrac{\Omega}{2 R} = \dfrac{5800\;\mathrm{J\cdot mol^{-1}}}{2(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})} = 348.8\;\mathrm{K} = 75.6^\circ\mathrm{C}$$

**(b) Activity Coefficients at $300\;\mathrm{K}$ ($x_A = 0.250$, $x_B = 0.750$):**
$$\dfrac{\Omega}{R T} = \dfrac{5800}{(8.3145)(300)} = 2.325$$
$$\gamma_A = \exp\!\left[(2.325)(0.750)^2\right] = e^{1.308} = 3.70, \qquad \gamma_B = \exp\!\left[(2.325)(0.250)^2\right] = e^{0.1453} = 1.16$$
Because $T = 300\;\mathrm{K} < T_c = 348.8\;\mathrm{K}$ (equivalently $\dfrac{\Omega}{RT} = 2.325 > 2$), the mixture lies inside the two-phase immiscibility dome and separates spontaneously into an $A$-rich layer and a $B$-rich layer.`,
        },
        {
          id: 'chem-14-4-ex3',
          number: '14.4.3',
          title: String.raw`Verifying Gibbs-Duhem Consistency of Regular-Solution Activity Coefficients`,
          promptTex: String.raw`Show analytically that the symmetric regular-solution activity equations $\ln\gamma_A = \beta x_B^2$ and $\ln\gamma_B = \beta x_A^2$ (where $\beta = \dfrac{\Omega}{RT}$ is constant at fixed $T$) satisfy the binary Gibbs-Duhem equation $x_A\,d\ln\gamma_A + x_B\,d\ln\gamma_B = 0$ identically across all compositions.`,
          stepsNote: String.raw`Differentiate both equations with respect to $x_A$ using $x_B = 1 - x_A$ (so $dx_B = -dx_A$) and sum.`,
          solutionTex: String.raw`Differentiating $\ln\gamma_A = \beta x_B^2$ and $\ln\gamma_B = \beta x_A^2$ at constant $T$ and $P$ using $dx_B = -dx_A$:
$$d\ln\gamma_A = 2\beta x_B\,dx_B = -2\beta x_B\,dx_A$$
$$d\ln\gamma_B = 2\beta x_A\,dx_A$$
Substituting both differentials into the left-hand side of the Gibbs-Duhem equation:
$$x_A\,d\ln\gamma_A + x_B\,d\ln\gamma_B = x_A(-2\beta x_B\,dx_A) + x_B(2\beta x_A\,dx_A) = (-2\beta x_A x_B + 2\beta x_A x_B)\,dx_A = 0$$
The identity holds for every $x_A \in [0, 1]$, proving that the regular-solution activity model is thermodynamically consistent.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-4-pp1',
          number: '14.4.1',
          title: String.raw`Predicting Raoult Deviation Signs and Azeotrope Types`,
          difficulty: 'Foundational',
          promptTex: String.raw`Predict whether each binary liquid pair exhibits near-ideal behavior, positive deviation ($\gamma_i > 1$), or negative deviation ($\gamma_i < 1$), and identify any expected azeotrope type: (a) $n$-hexane + $n$-heptane; (b) ethanol + cyclohexane; (c) nitric acid ($\ce{HNO3}$) + water.`,
          hintTex: String.raw`Compare hydrogen-bonding/polar attractions in the pure liquids against the new $A\text{--}B$ interactions formed upon mixing.`,
          solutionTex: String.raw`**(a) $n$-Hexane + $n$-heptane:** Near-ideal ($\gamma_i \approx 1$, $\Delta_{\mathrm{mix}} H \approx 0$); similar dispersion forces and molecular sizes; no azeotrope.

**(b) Ethanol + cyclohexane:** Strong positive deviation ($\gamma_i > 1$, $\Delta_{\mathrm{mix}} H > 0$); nonpolar cyclohexane breaks ethanol's hydrogen-bonded network without forming new H-bonds; forms a **minimum-boiling azeotrope**.

**(c) $\ce{HNO3}$ + water:** Strong negative deviation ($\gamma_i < 1$, $\Delta_{\mathrm{mix}} H < 0$); strong acid-water hydrogen bonding and proton transfer stabilize the liquid strongly; forms a **maximum-boiling azeotrope** ($68\;\mathrm{wt}\%$ $\ce{HNO3}$, $120.5^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-14-4-pp2',
          number: '14.4.2',
          title: String.raw`Vapor Pressure and Composition of a Non-Ideal Regular Solution`,
          difficulty: 'Standard',
          promptTex: String.raw`A binary mixture obeys the regular solution model with $\beta = \dfrac{\Omega}{RT} = +1.20$. At this temperature, $P_A^\circ = 80.0\;\mathrm{kPa}$ and $P_B^\circ = 50.0\;\mathrm{kPa}$. For a liquid mixture with $x_A = 0.400$, calculate $\gamma_A$, $\gamma_B$, $P_A$, $P_B$, $P_{\mathrm{tot}}$, and $y_A$.`,
          hintTex: String.raw`Compute $\gamma_A = e^{\beta x_B^2}$ and $\gamma_B = e^{\beta x_A^2}$, then multiply by $x_i P_i^\circ$.`,
          solutionTex: String.raw`With $x_A = 0.400$ and $x_B = 0.600$:
$$\gamma_A = \exp\!\left[(1.20)(0.600)^2\right] = e^{0.432} = 1.540, \qquad \gamma_B = \exp\!\left[(1.20)(0.400)^2\right] = e^{0.192} = 1.212$$
$$P_A = (1.540)(0.400)(80.0) = 49.29\;\mathrm{kPa}, \qquad P_B = (1.212)(0.600)(50.0) = 36.35\;\mathrm{kPa}$$
$$P_{\mathrm{tot}} = 49.29 + 36.35 = 85.64\;\mathrm{kPa}, \qquad y_A = \dfrac{49.29}{85.64} = 0.576$$
Notice that $P_{\mathrm{tot}} = 85.64\;\mathrm{kPa}$ exceeds even pure $A$ ($80.0\;\mathrm{kPa}$), confirming the presence of a minimum-boiling azeotrope.`,
        },
        {
          id: 'chem-14-4-pp3',
          number: '14.4.3',
          title: String.raw`Deriving the Critical Demixing Temperature $T_c = \dfrac{\Omega}{2R}$ from Curvature`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a symmetric regular solution, the molar Gibbs energy of mixing is $\Delta_{\mathrm{mix}} G_m(x) = \Omega x(1 - x) + R T [x\ln x + (1 - x)\ln(1 - x)]$, where $x \equiv x_A$. Compute the first and second derivatives with respect to $x$, find the spinodal instability condition $\dfrac{\partial^2 \Delta_{\mathrm{mix}} G_m}{\partial x^2} = 0$, and evaluate it at the symmetric critical composition $x_c = \dfrac{1}{2}$ to prove $T_c = \dfrac{\Omega}{2R}$.`,
          hintTex: String.raw`Recall $\dfrac{d}{dx}[x\ln x + (1-x)\ln(1-x)] = \ln\!\left(\dfrac{x}{1-x}\right)$ and differentiate once more.`,
          solutionTex: String.raw`First derivative:
$$\dfrac{\partial \Delta_{\mathrm{mix}} G_m}{\partial x} = \Omega(1 - 2x) + R T \ln\!\left(\dfrac{x}{1 - x}\right)$$
Second derivative (stability curvature):
$$\dfrac{\partial^2 \Delta_{\mathrm{mix}} G_m}{\partial x^2} = -2\Omega + R T \left(\dfrac{1}{x} + \dfrac{1}{1 - x}\right) = -2\Omega + \dfrac{R T}{x(1 - x)}$$
A single homogeneous phase becomes locally unstable (spinodal decomposition) when curvature turns negative:
$$\dfrac{\partial^2 \Delta_{\mathrm{mix}} G_m}{\partial x^2} < 0 \iff T < \dfrac{2\Omega}{R}\,x(1 - x)$$
The right-hand side reaches its global maximum at $x_c = \dfrac{1}{2}$, where $x_c(1 - x_c) = \dfrac{1}{4}$, yielding the exact upper critical solution temperature:
$$T_c = \dfrac{2\Omega}{R}\left(\dfrac{1}{4}\right) = \dfrac{\Omega}{2 R}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Modified Raoult’s Law and Excess Gibbs Energy',
          formulaTex: String.raw`P_i = \gamma_i x_i P_i^\circ, \qquad G^E = R T \sum_i x_i \ln\gamma_i`,
          conditionNote: String.raw`Raoult's-law convention ($\gamma_i \to 1$ as $x_i \to 1$); $\gamma_i > 1$ positive deviation, $\gamma_i < 1$ negative deviation.`,
        },
        {
          name: 'Gibbs-Duhem Relation',
          formulaTex: String.raw`\sum_i x_i\,d\ln\gamma_i = 0`,
          conditionNote: String.raw`Constant $T$ and $P$; constrains activity coefficients of all components simultaneously.`,
        },
        {
          name: 'Regular Solution Model and UCST',
          formulaTex: String.raw`G^E = \Omega x_A x_B, \qquad \ln\gamma_A = \dfrac{\Omega}{RT}x_B^2, \qquad \ln\gamma_B = \dfrac{\Omega}{RT}x_A^2, \qquad T_c = \dfrac{\Omega}{2R}`,
          conditionNote: String.raw`Assumes $S^E = 0$; demixes into two liquid phases for $T < T_c$ when $\Omega > 0$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming positive Raoult deviation corresponds to exothermic mixing; weaker $A\text{--}B$ interactions make mixing **endothermic** ($\Delta_{\mathrm{mix}} H > 0$) and increase vapor escape ($\gamma_i > 1$).`,
        String.raw`Thinking a minimum-boiling azeotrope has a minimum vapor pressure; boiling point is inversely related to vapor pressure, so a **minimum-boiling** azeotrope has a **maximum** total vapor pressure.`,
        String.raw`Assuming simple distillation can pass beyond an azeotropic composition; at $y_i = x_i$ no further enrichment occurs.`,
      ],
    },
    {
      id: 'chem-14-5',
      chapterNumber: 14,
      sectionCode: '14.5',
      title: 'Electrolyte Solutions, Ionic Strength, and Debye-Hückel Activity Theory',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-14-3', 'chem-13-3'],
      mathConnections: [
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Multivariable Chain Rule and Implicit Differentiation',
          context: String.raw`Relate mean ionic activity coefficients $\gamma_\pm$ and ionic strength $I$ to electrolyte chemical potentials.`,
        },
      ],
      learningObjectives: [
        String.raw`Connect experimental van 't Hoff factors $i$ to stoichiometric ion count $\nu$ and effective dissociation fraction $\alpha$ via $i = 1 + (\nu - 1)\alpha$.`,
        String.raw`Define **mean ionic molality** ($m_\pm$), **mean ionic activity coefficient** ($\gamma_\pm = (\gamma_+^{\nu_+} \gamma_-^{\nu_-})^{1/\nu}$), and **ionic strength** $I = \dfrac{1}{2}\sum_i m_i z_i^2$.`,
        String.raw`Calculate aqueous electrolyte activity coefficients using the **Debye-Hückel Limiting Law** ($\log_{10}\gamma_\pm = -A|z_+ z_-|\sqrt{I}$) and the **Extended Debye-Hückel equation**.`,
        String.raw`Explain physically why electrolyte solutions deviate strongly from ideality even at $10^{-3}\;\mathrm{m}$ and why $\gamma_\pm$ passes through a minimum at high concentration.`,
      ],
      overviewTex: String.raw`Neutral solutes behave nearly ideally up to $\sim 0.1\;\mathrm{m}$ because van der Waals forces decay rapidly as $r^{-6}$. Dissolved electrolytes behave very differently: long-range Coulomb forces ($r^{-1}$) surround every ion with an oppositely charged **ionic atmosphere**, lowering ionic chemical potentials ($\gamma_\pm < 1$) and reducing observed colligative multipliers ($i < \nu$) even in millimolar solutions. **Debye-Hückel theory** quantifies this electrostatic screening rigorously through **ionic strength** $I$.`,
      lectureBlocks: [
        {
          id: 'chem-14-5-b1',
          heading: '1. van ’t Hoff Factor $i$, Weak-Electrolyte Ionization, and Ion Pairing',
          bodyTex: String.raw`When $1\;\mathrm{mol}$ of an electrolyte $\ce{M_{\nu_+}X_{\nu_-}}$ (stoichiometric ion count $\nu = \nu_+ + \nu_-$) dissociates to fractional extent $\alpha$, the total number of solute particles per formula unit is the **van 't Hoff factor** $i$:
$$i = (1 - \alpha) + \nu\alpha = 1 + (\nu - 1)\alpha \iff \alpha = \dfrac{i - 1}{\nu - 1}$$
- **Weak Electrolytes** (e.g., $\ce{CH3COOH}$, $\ce{ClCH2COOH}$): $\alpha$ is the true chemical degree of ionization governed by $K_a = \dfrac{m\alpha^2}{1 - \alpha}$, so cryoscopy directly measures $K_a$.
- **Strong Electrolytes** (e.g., $\ce{NaCl}$, $\ce{CaCl2}$, $\ce{MgSO4}$): Although covalent bonds are fully broken, long-range electrostatic attractions and transient **Bjerrum ion pairs** ($\ce{[Mg^{2+}SO4^{2-}]^0}$) cause observed $i$ to fall below $\nu$ at finite concentration, approaching $\nu$ strictly as $m \to 0$:

$$\begin{array}{lcccc}
\hline
\textbf{Electrolyte} & \nu\text{ (ideal }m\to 0\text{)} & i\;(0.001\;\mathrm{m}) & i\;(0.01\;\mathrm{m}) & i\;(0.10\;\mathrm{m}) \\
\hline
\ce{NaCl}\;(1:1) & 2 & 1.97 & 1.94 & 1.87 \\
\ce{K2SO4}\;(1:2) & 3 & 2.84 & 2.70 & 2.32 \\
\ce{MgSO4}\;(2:2) & 2 & 1.82 & 1.53 & 1.21 \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-14-5-b2',
          heading: '2. Mean Ionic Activity ($\\gamma_\\pm$) and Ionic Strength ($I$)',
          bodyTex: String.raw`Because macroscopic electroneutrality prevents adding isolated cations or anions separately to a solution, single-ion activity coefficients ($\gamma_+$, $\gamma_-$) cannot be measured independently. For $\ce{M_{\nu_+}X_{\nu_-}} \to \nu_+ \ce{M}^{z_+} + \nu_- \ce{X}^{z_-}$ ($\nu = \nu_+ + \nu_-$), we define the experimentally measurable **mean ionic activity coefficient** $\gamma_\pm$ and **mean ionic molality** $m_\pm$:
$$\gamma_\pm \equiv \left(\gamma_+^{\nu_+}\,\gamma_-^{\nu_-}\right)^{1/\nu}, \qquad m_\pm \equiv \left(\nu_+^{\nu_+}\,\nu_-^{\nu_-}\right)^{1/\nu} m, \qquad a_\pm = \gamma_\pm \dfrac{m_\pm}{m^\circ}$$
so that the chemical potential of the dissolved salt is $\mu_{\mathrm{salt}} = \mu_{\mathrm{salt}}^\circ + \nu R T \ln a_\pm$.

Electrostatic interactions depend on the total charge environment of **all** ions in solution, quantified by Lewis and Randall's **ionic strength** $I$:
$$I \equiv \dfrac{1}{2} \sum_i m_i z_i^2$$
Because each ion's charge enters **squared** ($z_i^2$), multivalent electrolytes elevate ionic strength dramatically:
- $1:1$ salt ($\ce{NaCl}$): $I = \dfrac{1}{2}(m\cdot 1^2 + m\cdot 1^2) = m$.
- $2:1$ or $1:2$ salt ($\ce{CaCl2}$, $\ce{Na2SO4}$): $I = \dfrac{1}{2}(m\cdot 2^2 + 2m\cdot 1^2) = 3m$.
- $2:2$ salt ($\ce{MgSO4}$): $I = \dfrac{1}{2}(m\cdot 2^2 + m\cdot 2^2) = 4m$.
- $3:1$ salt ($\ce{AlCl3}$): $I = \dfrac{1}{2}(m\cdot 3^2 + 3m\cdot 1^2) = 6m$.`,
        },
        {
          id: 'chem-14-5-b3',
          heading: '3. The Debye-Hückel Limiting Law and Extended Equation',
          bodyTex: String.raw`In $1923$, Peter Debye and Erich Hückel solved the linearized Poisson-Boltzmann equation around a central point ion surrounded by a diffuse oppositely charged **ionic atmosphere** of characteristic thickness equal to the **Debye screening length** $\kappa^{-1} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{I}}$ (in water at $298.15\;\mathrm{K}$, with $I$ in $\mathrm{mol\cdot kg^{-1}}$). The electrostatic stabilization of the ion by its screening cloud lowers its chemical potential, yielding the **Debye-Hückel Limiting Law (DHLL)**:
$$\log_{10} \gamma_\pm = -A\,|z_+ z_-|\,\sqrt{I}$$
where $A = 0.509\;\mathrm{kg^{1/2}\cdot mol^{-1/2}}$ in water at $298.15\;\mathrm{K}$ (for a single ion $i$, $\log_{10}\gamma_i = -A z_i^2 \sqrt{I}$). The limiting law is quantitatively accurate only in very dilute solutions ($I \lesssim 0.01\;\mathrm{mol\cdot kg^{-1}}$).

Accounting for finite hydrated ion diameter $a_0$ (typically $0.3\text{ to }0.9\;\mathrm{nm}$) yields the **Extended Debye-Hückel equation** (valid up to $I \approx 0.1\;\mathrm{mol\cdot kg^{-1}}$, with $B = 3.29\;\mathrm{nm^{-1}\cdot kg^{1/2}\cdot mol^{-1/2}}$ in water at $298.15\;\mathrm{K}$):
$$\log_{10} \gamma_\pm = -\dfrac{A\,|z_+ z_-|\,\sqrt{I}}{1 + B a_0 \sqrt{I}}$$
At still higher concentrations ($I > 0.5\;\mathrm{mol\cdot kg^{-1}}$), extensive hydration binds a substantial fraction of free water molecules (**salting-out**), reducing free solvent and causing $\gamma_\pm$ to pass through a minimum and eventually rise **above $1$** (modeled empirically by adding a linear $+C I$ term).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-5-ex1',
          number: '14.5.1',
          title: String.raw`Ionic Strength of a Mixed Aqueous Electrolyte Solution`,
          promptTex: String.raw`Calculate the total ionic strength $I$ of an aqueous solution containing $0.020\;\mathrm{mol\cdot kg^{-1}}$ $\ce{Na2SO4}$ and $0.030\;\mathrm{mol\cdot kg^{-1}}$ $\ce{MgCl2}$ (both completely dissociated strong electrolytes).`,
          stepsNote: String.raw`List the molality $m_i$ and charge $z_i$ of all four distinct ions ($\ce{Na+}$, $\ce{SO4^{2-}}$, $\ce{Mg^{2+}}$, $\ce{Cl-}$) before applying $I = \dfrac{1}{2}\sum_i m_i z_i^2$.`,
          solutionTex: String.raw`The individual ionic molalities are:
- $m(\ce{Na+}) = 2(0.020) = 0.040\;\mathrm{m}$ ($z = +1$)
- $m(\ce{SO4^{2-}}) = 0.020\;\mathrm{m}$ ($z = -2$)
- $m(\ce{Mg^{2+}}) = 0.030\;\mathrm{m}$ ($z = +2$)
- $m(\ce{Cl-}) = 2(0.030) = 0.060\;\mathrm{m}$ ($z = -1$)

Evaluating $I$:
$$I = \dfrac{1}{2}\left[(0.040)(1)^2 + (0.020)(-2)^2 + (0.030)(2)^2 + (0.060)(-1)^2\right]$$
$$I = \dfrac{1}{2}(0.040 + 0.080 + 0.120 + 0.060) = \dfrac{0.300}{2} = 0.150\;\mathrm{mol\cdot kg^{-1}}$$
Check via additive salt rules: $I = 3(0.020) + 3(0.030) = 0.060 + 0.090 = 0.150\;\mathrm{mol\cdot kg^{-1}}$.`,
        },
        {
          id: 'chem-14-5-ex2',
          number: '14.5.2',
          title: String.raw`Charge Scaling in the Debye-Hückel Limiting Law ($\ce{NaCl}$, $\ce{CaCl2}$, $\ce{MgSO4}$)`,
          promptTex: String.raw`Using the Debye-Hückel Limiting Law at $298.15\;\mathrm{K}$ ($A = 0.509\;\mathrm{kg^{1/2}\cdot mol^{-1/2}}$), calculate $\gamma_\pm$ for $0.0050\;\mathrm{mol\cdot kg^{-1}}$ aqueous solutions of: (a) $\ce{NaCl}$; (b) $\ce{CaCl2}$; and (c) $\ce{MgSO4}$.`,
          stepsNote: String.raw`Compute $I$ and $|z_+ z_-|$ carefully for each salt before evaluating $\gamma_\pm = 10^{-A|z_+ z_-|\sqrt{I}}$.`,
          solutionTex: String.raw`**(a) $0.0050\;\mathrm{m}$ $\ce{NaCl}$ ($1:1$, $|z_+ z_-| = 1$, $I = m = 0.0050$):**
$$\log_{10}\gamma_\pm = -(0.509)(1)\sqrt{0.0050} = -0.0360 \implies \gamma_\pm = 10^{-0.0360} = 0.920$$

**(b) $0.0050\;\mathrm{m}$ $\ce{CaCl2}$ ($2:1$, $|z_+ z_-| = 2$, $I = 3m = 0.0150$):**
$$\log_{10}\gamma_\pm = -(0.509)(2)\sqrt{0.0150} = -0.1247 \implies \gamma_\pm = 10^{-0.1247} = 0.750$$

**(c) $0.0050\;\mathrm{m}$ $\ce{MgSO4}$ ($2:2$, $|z_+ z_-| = 4$, $I = 4m = 0.0200$):**
$$\log_{10}\gamma_\pm = -(0.509)(4)\sqrt{0.0200} = -0.2879 \implies \gamma_\pm = 10^{-0.2879} = 0.515$$
At identical $5.0\;\mathrm{mmol\cdot kg^{-1}}$ molality, replacing monovalent ions with divalent ions reduces the effective thermodynamic activity by nearly half because both $|z_+ z_-|$ and $\sqrt{I}$ increase sharply.`,
        },
        {
          id: 'chem-14-5-ex3',
          number: '14.5.3',
          title: String.raw`Measuring Weak-Acid Ionization ($K_a$) from Freezing-Point Depression`,
          promptTex: String.raw`A $0.100\;\mathrm{mol\cdot kg^{-1}}$ aqueous solution of chloroacetic acid ($\ce{ClCH2COOH}$, a monoprotic weak acid) freezes at $-0.208^\circ\mathrm{C}$ ($K_f(\ce{H2O}) = 1.86\;\mathrm{K\cdot kg\cdot mol^{-1}}$). Calculate the van 't Hoff factor $i$, the degree of ionization $\alpha$, and the acid dissociation constant $K_a$ (neglecting activity corrections).`,
          stepsNote: String.raw`Find $i = \dfrac{\Delta T_f}{K_f m}$, extract $\alpha = i - 1$ (since $\nu = 2$), and substitute into $K_a = \dfrac{m\alpha^2}{1 - \alpha}$.`,
          solutionTex: String.raw`**van 't Hoff Factor and Degree of Ionization:**
$$i = \dfrac{\Delta T_f}{K_f m} = \dfrac{0.208}{(1.86)(0.100)} = 1.118$$
For a monoprotic acid ($\ce{HA <=> H+ + A-}$, $\nu = 2$):
$$\alpha = \dfrac{i - 1}{2 - 1} = 1.118 - 1 = 0.118\quad(11.8\%\;\text{ionized})$$

**Acid Dissociation Constant:**
$$K_a = \dfrac{m \alpha^2}{1 - \alpha} = \dfrac{(0.100)(0.1183)^2}{1 - 0.1183} = \dfrac{1.400 \times 10^{-3}}{0.8817} = 1.59 \times 10^{-3}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-5-pp1',
          number: '14.5.1',
          title: String.raw`Ionic Strength Multipliers Across Charge Types`,
          difficulty: 'Foundational',
          promptTex: String.raw`Express the ionic strength $I$ as a simple multiple of salt molality $m$ for each fully dissociated strong electrolyte: (a) $\ce{KNO3}$; (b) $\ce{BaCl2}$; (c) $\ce{CuSO4}$; (d) $\ce{FeCl3}$; and (e) $\ce{Al2(SO4)3}$.`,
          hintTex: String.raw`Count $\nu_+$ and $\nu_-$ carefully and apply $I = \dfrac{1}{2}(\nu_+ z_+^2 + \nu_- z_-^2)m$.`,
          solutionTex: String.raw`- **(a) $\ce{KNO3}$ ($1:1$):** $I = \dfrac{1}{2}(1^2 + 1^2)m = m$.
- **(b) $\ce{BaCl2}$ ($2:1$):** $I = \dfrac{1}{2}(2^2 + 2\cdot 1^2)m = 3m$.
- **(c) $\ce{CuSO4}$ ($2:2$):** $I = \dfrac{1}{2}(2^2 + 2^2)m = 4m$.
- **(d) $\ce{FeCl3}$ ($3:1$):** $I = \dfrac{1}{2}(3^2 + 3\cdot 1^2)m = 6m$.
- **(e) $\ce{Al2(SO4)3}$ ($3:2$):** $I = \dfrac{1}{2}(2\cdot 3^2 + 3\cdot 2^2)m = \dfrac{1}{2}(18 + 12)m = 15m$.`,
        },
        {
          id: 'chem-14-5-pp2',
          number: '14.5.2',
          title: String.raw`Limiting Law vs. Extended Debye-Hückel for $0.050\;\mathrm{m}$ $\ce{NaCl}$`,
          difficulty: 'Standard',
          promptTex: String.raw`For $0.050\;\mathrm{mol\cdot kg^{-1}}$ aqueous $\ce{NaCl}$ at $298.15\;\mathrm{K}$ ($A = 0.509\;\mathrm{kg^{1/2}\cdot mol^{-1/2}}$, $B = 3.29\;\mathrm{nm^{-1}\cdot kg^{1/2}\cdot mol^{-1/2}}$, hydrated ion diameter $a_0 = 0.40\;\mathrm{nm}$), calculate $\gamma_\pm$ using both (a) the Debye-Hückel Limiting Law and (b) the Extended Debye-Hückel equation, and compare with the experimental value $\gamma_\pm = 0.821$.`,
          hintTex: String.raw`Here $I = 0.050\;\mathrm{mol\cdot kg^{-1}}$ and $\sqrt{I} = 0.2236$.`,
          solutionTex: String.raw`**(a) Debye-Hückel Limiting Law:**
$$\log_{10}\gamma_\pm = -(0.509)(1)\sqrt{0.050} = -0.1138 \implies \gamma_\pm = 0.770$$

**(b) Extended Debye-Hückel Equation:**
$$\log_{10}\gamma_\pm = -\dfrac{(0.509)(1)(0.2236)}{1 + (3.29)(0.40)(0.2236)} = -\dfrac{0.1138}{1 + 0.2943} = -0.0879 \implies \gamma_\pm = 0.817$$
At $I = 0.050\;\mathrm{m}$, the point-ion limiting law overestimates electrostatic attraction ($0.770$ vs. $0.821$), whereas accounting for finite hydrated ion size ($a_0 = 0.40\;\mathrm{nm}$) brings $\gamma_\pm = 0.817$ within $0.5\%$ of experiment.`,
        },
        {
          id: 'chem-14-5-pp3',
          number: '14.5.3',
          title: String.raw`Deriving Total Electrolyte Activity $a_{\mathrm{salt}} = (\nu_+^{\nu_+}\nu_-^{\nu_-})\left(\dfrac{\gamma_\pm m}{m^\circ}\right)^\nu$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a completely dissociated electrolyte $\ce{M_{\nu_+}X_{\nu_-}}$ at molality $m$ ($\nu = \nu_+ + \nu_-$), start from $\mu_{\mathrm{salt}} = \nu_+ \mu_+ + \nu_- \mu_-$ with $\mu_+ = \mu_+^\circ + RT\ln\!\left(\dfrac{\gamma_+ m_+}{m^\circ}\right)$ and $\mu_- = \mu_-^\circ + RT\ln\!\left(\dfrac{\gamma_- m_-}{m^\circ}\right)$ to prove that $a_{\mathrm{salt}} = a_\pm^\nu = (\nu_+^{\nu_+} \nu_-^{\nu_-})\left(\dfrac{\gamma_\pm m}{m^\circ}\right)^\nu$.`,
          hintTex: String.raw`Substitute $m_+ = \nu_+ m$ and $m_- = \nu_- m$, combine the two logarithms, and identify $\gamma_\pm^\nu = \gamma_+^{\nu_+}\gamma_-^{\nu_-}$.`,
          solutionTex: String.raw`Combining the cationic and anionic chemical potentials:
$$\mu_{\mathrm{salt}} = (\nu_+ \mu_+^\circ + \nu_- \mu_-^\circ) + R T \left[\nu_+ \ln\!\left(\dfrac{\gamma_+ \nu_+ m}{m^\circ}\right) + \nu_- \ln\!\left(\dfrac{\gamma_- \nu_- m}{m^\circ}\right)\right]$$
Setting $\mu_{\mathrm{salt}}^\circ \equiv \nu_+ \mu_+^\circ + \nu_- \mu_-^\circ$ and merging the logarithms:
$$\mu_{\mathrm{salt}} = \mu_{\mathrm{salt}}^\circ + R T \ln\!\left[\left(\gamma_+^{\nu_+}\gamma_-^{\nu_-}\right)\left(\nu_+^{\nu_+}\nu_-^{\nu_-}\right)\left(\dfrac{m}{m^\circ}\right)^{\nu_+ + \nu_-}\right]$$
Substituting $\gamma_+^{\nu_+}\gamma_-^{\nu_-} = \gamma_\pm^\nu$ and $\nu_+ + \nu_- = \nu$ gives $\mu_{\mathrm{salt}} = \mu_{\mathrm{salt}}^\circ + RT\ln a_{\mathrm{salt}}$ with:
$$a_{\mathrm{salt}} = \left(\nu_+^{\nu_+}\nu_-^{\nu_-}\right)\left(\dfrac{\gamma_\pm m}{m^\circ}\right)^\nu = a_\pm^\nu$$
For example, for $\ce{CaCl2}$ ($\nu_+ = 1, \nu_- = 2, \nu = 3$), $a_{\ce{CaCl2}} = 4\left(\dfrac{\gamma_\pm m}{m^\circ}\right)^3$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'van ’t Hoff Dissociation Relation',
          formulaTex: String.raw`i = 1 + (\nu - 1)\alpha`,
          conditionNote: String.raw`$\nu = \nu_+ + \nu_-$ is stoichiometric ion count; $\alpha$ is effective dissociation fraction.`,
        },
        {
          name: 'Ionic Strength and Mean Ionic Activity',
          formulaTex: String.raw`I = \dfrac{1}{2}\sum_i m_i z_i^2, \qquad \gamma_\pm = \left(\gamma_+^{\nu_+}\gamma_-^{\nu_-}\right)^{1/\nu}`,
          conditionNote: String.raw`Sum over every ionic species present in solution.`,
        },
        {
          name: 'Debye-Hückel Limiting and Extended Laws',
          formulaTex: String.raw`\log_{10}\gamma_\pm = -A|z_+ z_-|\sqrt{I} \qquad \text{(Extended: } \log_{10}\gamma_\pm = -\dfrac{A|z_+ z_-|\sqrt{I}}{1 + B a_0 \sqrt{I}}\text{)}`,
          conditionNote: String.raw`In water at $298.15\;\mathrm{K}$: $A = 0.509\;\mathrm{kg^{1/2}\cdot mol^{-1/2}}$, $B = 3.29\;\mathrm{nm^{-1}\cdot kg^{1/2}\cdot mol^{-1/2}}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting the factor of $\dfrac{1}{2}$ or forgetting to square ion charges $z_i^2$ when computing ionic strength $I = \dfrac{1}{2}\sum_i m_i z_i^2$.`,
        String.raw`Using natural logarithm ($\ln$) instead of base-$10$ logarithm ($\log_{10}$) with $A = 0.509$ (with $\ln$, the coefficient is $1.172$).`,
        String.raw`Applying the point-ion Debye-Hückel Limiting Law at high ionic strengths ($I > 0.05\;\mathrm{m}$) where finite ion size and hydration dominate.`,
      ],
    },
    {
      id: 'chem-14-6',
      chapterNumber: 14,
      sectionCode: '14.6',
      title: 'Colloids, Surfactant Micelles, and Interfacial Stability',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-14-1', 'chem-14-5'],
      learningObjectives: [
        String.raw`Distinguish **colloidal dispersions** ($1\text{ to }1000\;\mathrm{nm}$) from true solutions and coarse suspensions using **Tyndall light scattering** and Brownian stability.`,
        String.raw`Explain spontaneous **micellization** above the **critical micelle concentration ($\mathrm{CMC}$)** via the hydrophobic effect and calculate $\Delta_{\mathrm{mic}} G^\circ$.`,
        String.raw`Predict self-assembled surfactant morphologies (spherical micelles, cylinders, bilayers/vesicles) using Israelachvili's **critical packing parameter** $P = \dfrac{v}{a_0 \ell_c}$.`,
        String.raw`Apply **DLVO theory** and the **Schulze-Hardy rule** ($\mathrm{CCC} \propto z^{-6}$) to explain electrical double-layer stabilization and multivalent ion coagulation.`,
      ],
      overviewTex: String.raw`Between molecularly dispersed true solutions ($< 1\;\mathrm{nm}$) and settling suspensions ($> 1000\;\mathrm{nm}$) lies the mesoscopic realm of **colloids** ($1\text{ to }1000\;\mathrm{nm}$): milk, fog, blood proteins, soap micelles, lipid vesicles, and nanoparticle sols. Because colloidal particles possess immense surface-to-volume ratios, their stability and self-assembly are governed by interfacial thermodynamics, the **hydrophobic effect**, and the competition between van der Waals attraction and screened electrostatic repulsion (**DLVO theory**).`,
      lectureBlocks: [
        {
          id: 'chem-14-6-b1',
          heading: '1. Colloidal Dispersions, Classification, and the Tyndall Effect',
          bodyTex: String.raw`A **colloid** consists of a dispersed phase ($1\text{ to }1000\;\mathrm{nm}$ in at least one dimension) suspended in a continuous dispersion medium:

$$\begin{array}{llll}
\hline
\textbf{Colloid Class} & \textbf{Dispersed Phase} & \textbf{Continuous Medium} & \textbf{Examples} \\
\hline
\text{Sol} & \text{Solid} & \text{Liquid} & \text{Gold nanoparticles, paints, clay in river water} \\
\text{Emulsion} & \text{Liquid} & \text{Liquid} & \text{Milk (oil-in-water), mayonnaise, butter (water-in-oil)} \\
\text{Foam} & \text{Gas} & \text{Liquid or Solid} & \text{Whipped cream, soap lather, polyurethane foam} \\
\text{Aerosol} & \text{Liquid or Solid} & \text{Gas} & \text{Fog, clouds, volcanic smoke} \\
\text{Gel} & \text{Liquid} & \text{3D Solid Network} & \text{Gelatin, silica aerogel precursors, agar} \\
\hline
\end{array}$$

Because colloidal dimensions approach visible-light wavelengths ($400\text{ to }700\;\mathrm{nm}$), colloids visibly scatter a collimated light beam (**Tyndall effect**), whereas true molecular solutions appear optically clear. In the small-particle Rayleigh limit ($r \ll \lambda$), scattering intensity scales as $I_{\mathrm{scat}} \propto \dfrac{r^6}{\lambda^4}$: blue light scatters far more strongly than red light, and doubling particle radius multiplies scattering intensity $64$-fold. Colloidal particles do not settle out under gravity because thermal **Brownian collisions** ($k_B T$) continuously randomize their positions faster than gravitational drift.`,
        },
        {
          id: 'chem-14-6-b2',
          heading: '2. Surfactants, Critical Micelle Concentration ($\\mathrm{CMC}$), and Packing Geometry',
          bodyTex: String.raw`**Surfactants** (amphiphiles such as sodium dodecyl sulfate, $\ce{C12H25OSO3- Na+}$, or membrane phospholipids) combine a polar or ionic **hydrophilic head** with a nonpolar hydrocarbon **hydrophobic tail**. At low concentrations they adsorb at the air-water interface (lowering surface tension $\gamma$); once bulk concentration reaches a sharp threshold called the **critical micelle concentration ($\mathrm{CMC}$)**, monomers self-assemble cooperatively into **micelles** (hydrophobic tails shielded inside, polar heads facing water).

Micellization is driven primarily by the **hydrophobic effect**: isolated hydrocarbon tails force surrounding water molecules into low-entropy, ice-like clathrate cages; sequestering the tails inside a micelle core releases those structured water molecules into bulk liquid, producing a large positive $\Delta_{\mathrm{mic}} S^\circ > 0$ that makes $\Delta_{\mathrm{mic}} G^\circ < 0$ even when $\Delta_{\mathrm{mic}} H^\circ \approx 0$. In the phase-separation model (for non-ionic surfactants or at high added salt):
$$\Delta_{\mathrm{mic}} G^\circ = R T \ln x_{\mathrm{CMC}} \qquad \left(\text{or } \Delta_{\mathrm{mic}} G^\circ_c = R T \ln\!\left(\dfrac{\mathrm{CMC}}{c^\circ}\right)\text{ on the } 1\;\mathrm{M}\text{ scale}\right)$$
Each additional $-\ce{CH2}-$ unit in an alkyl tail lowers $\Delta_{\mathrm{mic}} G^\circ$ by roughly $-2.8\text{ to }-3.0\;\mathrm{kJ\cdot mol^{-1}}$, decreasing the $\mathrm{CMC}$ by a factor of $\sim 3$ per methylene group for non-ionic surfactants.

Jacob Israelachvili showed that the geometry of the self-assembled aggregate is controlled by the dimensionless **critical packing parameter** $P$:
$$P = \dfrac{v}{a_0 \ell_c}$$
where $v$ is hydrophobic tail volume, $\ell_c$ is maximum extended tail length, and $a_0$ is optimal headgroup area at the water interface:
- $P < \dfrac{1}{3}$ (cone-shaped single-chain surfactants): **spherical micelles**.
- $\dfrac{1}{3} < P < \dfrac{1}{2}$: **cylindrical (rod-like) micelles**.
- $\dfrac{1}{2} < P < 1$ (cylinder-shaped double-chain phospholipids): **flexible bilayers and vesicles** (biological cell membranes).
- $P > 1$: **inverted micelles** (water-in-oil).`,
        },
        {
          id: 'chem-14-6-b3',
          heading: '3. Electrical Double Layers, DLVO Theory, and the Schulze-Hardy Rule',
          bodyTex: String.raw`Lyophobic colloids (such as gold sols, silver halides, and river clay particles) are thermodynamically unstable against aggregation into bulk solid, yet persist kinetically for years because adsorbed surface ions give every particle the same electrical charge. Each charged particle attracts a diffuse counterion cloud (**electrical double layer**, characterized by surface **zeta potential** $\zeta$ and **Debye screening length** $\kappa^{-1} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{I}}$ in water at $298.15\;\mathrm{K}$).

**DLVO theory** (Derjaguin, Landau, Verwey, Overbeek) models the total interparticle interaction potential $V_{\mathrm{tot}}(h)$ at surface separation $h$ as the sum of short-range attractive London-van der Waals dispersion energy $V_A(h)$ and exponentially screened electrostatic repulsion $V_R(h)$:
$$V_{\mathrm{tot}}(h) = V_A(h) + V_R(h) = -\dfrac{A_H r}{12 h} + B_R e^{-\kappa h}$$
where $A_H$ is the Hamaker constant. When the repulsive barrier $V_{\max} \gg k_B T$, colliding particles bounce apart and the colloid remains stable.

Adding dissolved electrolyte increases ionic strength $I$, compressing the Debye length $\kappa^{-1} \propto I^{-1/2}$ until the barrier collapses and particles coagulate irreversibly (**flocculation**). Because counterion valence $z$ enters both the double-layer screening and surface potential, DLVO theory predicts the **Schulze-Hardy rule** for the **critical coagulation concentration ($\mathrm{CCC}$)**:
$$\mathrm{CCC} \propto \dfrac{1}{z^6}$$
Thus trivalent counterions ($\ce{Al^{3+}}$) coagulate negatively charged colloids at concentrations roughly $3^6 = 729$ times lower than monovalent ions ($\ce{Na+}$), explaining why alum ($\ce{Al2(SO4)3}$) clarifies drinking water and why muddy freshwater rivers deposit extensive clay deltas upon meeting high-ionic-strength seawater.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-14-6-ex1',
          number: '14.6.1',
          title: String.raw`Standard Gibbs Energy of Micellization of Sodium Dodecyl Sulfate ($\mathrm{SDS}$)`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, the critical micelle concentration of sodium dodecyl sulfate ($\mathrm{SDS}$, $\ce{C12H25OSO3- Na+}$) in pure water is $\mathrm{CMC} = 8.2 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}}$. (a) Compute the standard Gibbs energy of micellization using both the molarity scale ($\Delta_{\mathrm{mic}} G^\circ_c = RT\ln\!\left(\dfrac{\mathrm{CMC}}{c^\circ}\right)$) and the mole-fraction scale ($\Delta_{\mathrm{mic}} G^\circ_x = RT\ln x_{\mathrm{CMC}}$, where $x_{\mathrm{CMC}} \approx \dfrac{\mathrm{CMC}}{55.5\;\mathrm{mol\cdot L^{-1}}}$). (b) If lengthening a non-ionic alkyl chain by two $-\ce{CH2}-$ units lowers its $\mathrm{CMC}$ by a factor of $10$ at $298.15\;\mathrm{K}$, find $\Delta G^\circ$ per $-\ce{CH2}-$ group.`,
          stepsNote: String.raw`Use $RT = 2.4790\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$.`,
          solutionTex: String.raw`**(a) Standard Gibbs Energy of Micellization:**
On the $1\;\mathrm{M}$ standard state:
$$\Delta_{\mathrm{mic}} G^\circ_c = (2.4790\;\mathrm{kJ\cdot mol^{-1}})\ln(8.2 \times 10^{-3}) = (2.4790)(-4.804) = -11.9\;\mathrm{kJ\cdot mol^{-1}}$$
On the mole-fraction standard state ($x_{\mathrm{CMC}} = \dfrac{8.2 \times 10^{-3}}{55.5} = 1.48 \times 10^{-4}$):
$$\Delta_{\mathrm{mic}} G^\circ_x = (2.4790)\ln(1.477 \times 10^{-4}) = (2.4790)(-8.820) = -21.9\;\mathrm{kJ\cdot mol^{-1}}$$
(Both values are negative, confirming spontaneous micellization; the $10.0\;\mathrm{kJ\cdot mol^{-1}}$ offset equals $RT\ln(55.5)$ from the change in reference concentration scale.)

**(b) Hydrophobic Contribution per $-\ce{CH2}-$ Group:**
$$\Delta(\Delta_{\mathrm{mic}} G^\circ) = R T \ln\!\left(\dfrac{1}{10}\right) = -(2.4790)(2.3026) = -5.71\;\mathrm{kJ\cdot mol^{-1}}\;\text{for } 2\;\text{methylenes}$$
$$\Delta G^\circ(\text{per }{-}\ce{CH2}{-}) = \dfrac{-5.71}{2} = -2.85\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-14-6-ex2',
          number: '14.6.2',
          title: String.raw`Predicting Surfactant Aggregate Geometry via Israelachvili's Packing Parameter`,
          promptTex: String.raw`Evaluate the critical packing parameter $P = \dfrac{v}{a_0 \ell_c}$ and predict the preferred self-assembled morphology in water for: (a) single-chain sodium dodecyl sulfate ($v = 0.350\;\mathrm{nm^3}$, $\ell_c = 1.67\;\mathrm{nm}$, $a_0 = 0.65\;\mathrm{nm^2}$); and (b) double-chain dipalmitoyl phosphatidylcholine ($v = 0.920\;\mathrm{nm^3}$, $\ell_c = 2.17\;\mathrm{nm}$, $a_0 = 0.60\;\mathrm{nm^2}$).`,
          stepsNote: String.raw`Compare $P$ against the geometric boundaries $\dfrac{1}{3} = 0.333$, $\dfrac{1}{2} = 0.500$, and $1.00$.`,
          solutionTex: String.raw`**(a) Single-Chain $\mathrm{SDS}$:**
$$P_{\mathrm{SDS}} = \dfrac{0.350\;\mathrm{nm^3}}{(0.65\;\mathrm{nm^2})(1.67\;\mathrm{nm})} = 0.322 < \dfrac{1}{3}$$
Because $P < \dfrac{1}{3}$, $\mathrm{SDS}$ has a bulky hydrated anionic head relative to its single tail and packs into **spherical micelles**.

**(b) Double-Chain Phosphatidylcholine:**
$$P_{\mathrm{PC}} = \dfrac{0.920\;\mathrm{nm^3}}{(0.60\;\mathrm{nm^2})(2.17\;\mathrm{nm})} = 0.707 \qquad \left(\dfrac{1}{2} < P < 1\right)$$
Doubling the hydrocarbon tail volume while keeping a comparable headgroup area makes the phospholipid nearly cylindrical, driving spontaneous assembly into **lipid bilayers and vesicles** (cell membranes).`,
        },
        {
          id: 'chem-14-6-ex3',
          number: '14.6.3',
          title: String.raw`Schulze-Hardy Coagulation Ratios and Debye Screening Collapse in Estuaries`,
          promptTex: String.raw`(a) For a negatively charged clay sol stabilized by an electrical double layer, use the Schulze-Hardy rule ($\mathrm{CCC} \propto z^{-6}$) to compute the relative critical coagulation concentrations of $\ce{NaCl}$, $\ce{CaCl2}$, and $\ce{AlCl3}$. (b) Calculate the Debye screening length $\kappa^{-1} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{I}}$ in freshwater ($I = 0.0010\;\mathrm{mol\cdot kg^{-1}}$) versus seawater ($I = 0.70\;\mathrm{mol\cdot kg^{-1}}$) at $298.15\;\mathrm{K}$ to explain river-delta formation.`,
          stepsNote: String.raw`For negatively charged particles, the active coagulating ions are the cations ($\ce{Na+}$, $\ce{Ca^{2+}}$, $\ce{Al^{3+}}$) with valences $z = 1, 2, 3$.`,
          solutionTex: String.raw`**(a) Schulze-Hardy Coagulation Ratio:**
$$\mathrm{CCC}(\ce{Na+}) : \mathrm{CCC}(\ce{Ca^{2+}}) : \mathrm{CCC}(\ce{Al^{3+}}) = 1^{-6} : 2^{-6} : 3^{-6} = 1 : \dfrac{1}{64} : \dfrac{1}{729} = 1 : 0.0156 : 0.00137$$
Thus $\ce{Ca^{2+}}$ is $64$ times more potent than $\ce{Na+}$, and $\ce{Al^{3+}}$ is $729$ times more potent than $\ce{Na+}$ at destabilizing negatively charged colloids.

**(b) Debye Screening Length Collapse:**
In freshwater ($I = 0.0010\;\mathrm{m}$):
$$\kappa^{-1}_{\mathrm{fresh}} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{0.0010}} = 9.61\;\mathrm{nm}$$
In seawater ($I = 0.70\;\mathrm{m}$):
$$\kappa^{-1}_{\mathrm{sea}} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{0.70}} = 0.36\;\mathrm{nm}$$
Compressing the protective repulsive double layer by a factor of $26$ (from $9.6\;\mathrm{nm}$ down to $0.36\;\mathrm{nm}$) allows short-range van der Waals forces to pull clay particles together, flocculating river silt into deltas.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-14-6-pp1',
          number: '14.6.1',
          title: String.raw`Identifying Colloid Classes and Rayleigh Scattering Scaling`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Classify milk, fog, and aqueous $\ce{Au}$ nanoparticles by dispersed phase and continuous medium. (b) In the Rayleigh scattering limit ($I_{\mathrm{scat}} \propto \dfrac{r^6}{\lambda^4}$), by what factor does light scattering increase if colloidal particles coalesce from radius $r = 10\;\mathrm{nm}$ to $r = 20\;\mathrm{nm}$ at fixed wavelength $\lambda$?`,
          hintTex: String.raw`Evaluate the ratio $\left(\dfrac{r_2}{r_1}\right)^6$.`,
          solutionTex: String.raw`**(a)** Milk is a liquid-in-liquid **emulsion**; fog is a liquid-in-gas **aerosol**; aqueous $\ce{Au}$ nanoparticles form a solid-in-liquid **sol**.

**(b)** Doubling particle radius increases scattering intensity by:
$$\dfrac{I_2}{I_1} = \left(\dfrac{20}{10}\right)^6 = 2^6 = 64$$
This $64$-fold jump explains why incipient coagulation makes a transparent sol turn rapidly turbid.`,
        },
        {
          id: 'chem-14-6-pp2',
          number: '14.6.2',
          title: String.raw`Predicting the $\mathrm{CMC}$ Shift Upon Extending a Surfactant Hydrocarbon Chain`,
          difficulty: 'Standard',
          promptTex: String.raw`A non-ionic surfactant with a $\ce{C10}$ alkyl tail has $\mathrm{CMC} = 4.00 \times 10^{-4}\;\mathrm{mol\cdot L^{-1}}$ at $298.15\;\mathrm{K}$. Assuming each additional $-\ce{CH2}-$ group lowers $\Delta_{\mathrm{mic}} G^\circ$ by $-2.90\;\mathrm{kJ\cdot mol^{-1}}$, calculate the expected $\mathrm{CMC}$ of the $\ce{C12}$ homolog at $298.15\;\mathrm{K}$.`,
          hintTex: String.raw`Use $\ln\!\left(\dfrac{\mathrm{CMC}_{12}}{\mathrm{CMC}_{10}}\right) = \dfrac{\Delta(\Delta_{\mathrm{mic}} G^\circ)}{R T}$ with $\Delta(\Delta_{\mathrm{mic}} G^\circ) = 2(-2.90) = -5.80\;\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$\dfrac{\mathrm{CMC}_{12}}{\mathrm{CMC}_{10}} = \exp\!\left(\dfrac{-5.80\;\mathrm{kJ\cdot mol^{-1}}}{2.4790\;\mathrm{kJ\cdot mol^{-1}}}\right) = e^{-2.3397} = 0.0964$$
$$\mathrm{CMC}_{12} = (4.00 \times 10^{-4})(0.0964) = 3.85 \times 10^{-5}\;\mathrm{mol\cdot L^{-1}}$$
Adding two methylene groups drops the $\mathrm{CMC}$ by roughly one order of magnitude.`,
        },
        {
          id: 'chem-14-6-pp3',
          number: '14.6.3',
          title: String.raw`Deriving the Spherical-Micelle Packing Bound $P \le \dfrac{1}{3}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Model a spherical micelle of hydrophobic core radius $R$ containing $N_{\mathrm{agg}}$ surfactant molecules, each contributing tail volume $v$ and interfacial headgroup area $a_0$. Using the volume and surface-area formulas of a sphere and the physical constraint that the core radius cannot exceed the fully extended hydrocarbon tail length ($R \le \ell_c$), prove that spherical micelles can exist only when the packing parameter satisfies $P = \dfrac{v}{a_0 \ell_c} \le \dfrac{1}{3}$.`,
          hintTex: String.raw`Write $N_{\mathrm{agg}} v = \dfrac{4}{3}\pi R^3$ and $N_{\mathrm{agg}} a_0 = 4\pi R^2$, take their ratio to find $\dfrac{v}{a_0}$, and divide both sides by $\ell_c$.`,
          solutionTex: String.raw`Assuming the hydrophobic core is densely packed with $N_{\mathrm{agg}}$ tails of volume $v$ and covered by $N_{\mathrm{agg}}$ headgroups of area $a_0$:
$$N_{\mathrm{agg}} v = \dfrac{4}{3}\pi R^3, \qquad N_{\mathrm{agg}} a_0 = 4\pi R^2$$
Dividing the volume equation by the area equation eliminates $N_{\mathrm{agg}}$:
$$\dfrac{v}{a_0} = \dfrac{\dfrac{4}{3}\pi R^3}{4\pi R^2} = \dfrac{R}{3}$$
To prevent a vacuum hole at the center of the micelle, the radius cannot exceed the maximum stretched chain length ($R \le \ell_c$). Dividing both sides by $\ell_c$ gives:
$$P \equiv \dfrac{v}{a_0 \ell_c} = \dfrac{R}{3 \ell_c} \le \dfrac{1}{3}$$
When $P$ exceeds $\dfrac{1}{3}$, the surfactant must reorganize into lower-curvature cylindrical micelles ($P \le \dfrac{1}{2}$) or planar bilayers ($P \le 1$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Gibbs Energy of Micellization',
          formulaTex: String.raw`\Delta_{\mathrm{mic}} G^\circ_x = R T \ln x_{\mathrm{CMC}}, \qquad \Delta_{\mathrm{mic}} G^\circ_c = R T \ln\!\left(\dfrac{\mathrm{CMC}}{c^\circ}\right)`,
          conditionNote: String.raw`Phase-separation model for non-ionic surfactants (or ionic surfactants in excess salt).`,
        },
        {
          name: 'Israelachvili Critical Packing Parameter',
          formulaTex: String.raw`P = \dfrac{v}{a_0 \ell_c}`,
          conditionNote: String.raw`$P < \dfrac{1}{3}$ spheres; $\dfrac{1}{3} < P < \dfrac{1}{2}$ cylinders; $\dfrac{1}{2} < P < 1$ bilayers/vesicles.`,
        },
        {
          name: 'DLVO Screening Length and Schulze-Hardy Rule',
          formulaTex: String.raw`\kappa^{-1} = \dfrac{0.304\;\mathrm{nm}}{\sqrt{I}}, \qquad \mathrm{CCC} \propto \dfrac{1}{z^6}`,
          conditionNote: String.raw`Water at $298.15\;\mathrm{K}$ ($I$ in $\mathrm{mol\cdot kg^{-1}}$); $z$ is the valence of the counterion opposite in charge to the colloid.`,
        },
      ],
      commonMistakes: [
        String.raw`Attributing the hydrophobic effect solely to repulsion between hydrocarbons and water rather than the large entropy gain ($\Delta_{\mathrm{mic}} S^\circ > 0$) of releasing structured clathrate water shells.`,
        String.raw`Applying the Schulze-Hardy valence $z$ to the **co-ion** (same charge as the colloid) instead of the **counterion** (opposite charge to the colloid).`,
        String.raw`Confusing the mole-fraction standard state ($\Delta_{\mathrm{mic}} G^\circ_x = RT\ln x_{\mathrm{CMC}}$) with the $1\;\mathrm{M}$ standard state ($\Delta_{\mathrm{mic}} G^\circ_c = RT\ln\!\left(\dfrac{\mathrm{CMC}}{c^\circ}\right)$), which differ by $RT\ln(55.5) = 10.0\;\mathrm{kJ\cdot mol^{-1}}$ in water.`,
      ],
    },
  ],
};

export default chapter;
