import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 7,
  title: 'Thermochemistry',
  subtitle: 'First law of thermodynamics, P–V expansion work, heat capacities, coffee-cup and bomb calorimetry, Hess’s law, and standard enthalpies of formation.',
  sections: [
    {
      id: 'chem-7-1',
      chapterNumber: 7,
      sectionCode: '7.1',
      title: 'Heat, Expansion Work, Heat Capacity, and the First Law of Thermodynamics',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-6-1'],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Exact Differentials',
          context: 'Contrasting state function dU against path-dependent inexact differentials δq and δw.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast **state functions** ($U, H, P, V, T$) from path-dependent energy transfers ($q$ heat and $w$ work).`,
        String.raw`Compute irreversible constant-pressure expansion work $w = -P_{\mathrm{ext}}\Delta V$ and reversible isothermal gas work $w_{\mathrm{rev}} = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right)$.`,
        String.raw`Apply the First Law ($\Delta U = q + w$) with strict IUPAC sign convention (positive into system).`,
      ],
      overviewTex: String.raw`The **First Law of Thermodynamics** asserts that total energy is conserved: any change in internal energy $\Delta U$ equals heat absorbed by the system ($q$) plus work done on the system ($w$). Whereas $q$ and $w$ individually depend on how a process is executed, their sum $\Delta U = q + w$ is an exact **state function** completely determined by initial and final states.`,
      lectureBlocks: [
        {
          id: 'chem-7-1-firstlaw',
          heading: '1. Internal Energy Conservation & Mechanical P–V Work',
          bodyTex: String.raw`In the IUPAC sign convention ($q > 0$ heat enters system; $w > 0$ surroundings compress system):
\begin{equation}
\Delta U = q + w, \qquad w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV.
\end{equation}
Two benchmark processes highlight path dependence:
- **Isobaric irreversible step ($P_{\mathrm{ext}} = \text{const}$):** $w = -P_{\mathrm{ext}}(V_2 - V_1)$ (remember $1\;\mathrm{L\cdot atm} = 101.325\;\mathrm{J}$ and $1\;\mathrm{L\cdot bar} = 100\;\mathrm{J}$).
- **Isothermal reversible ideal gas ($P_{\mathrm{ext}} = \dfrac{nRT}{V}$):**
\begin{equation}
w_{\mathrm{rev}} = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right) = -nRT\ln\!\left(\dfrac{P_1}{P_2}\right), \qquad \Delta U_{\text{ideal}} = 0 \implies q_{\mathrm{rev}} = -w_{\mathrm{rev}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-7-1-1',
          number: 'Example 7.1.1',
          title: 'Irreversible vs. Reversible Isothermal Expansion Work & ΔU',
          promptTex: String.raw`Compare $w$ and $q$ (in $\mathrm{kJ}$) when $2.00\;\mathrm{mol}$ of ideal gas expands isothermally at $300.0\;\mathrm{K}$ from $10.0\;\mathrm{L}$ to $30.0\;\mathrm{L}$: (a) irreversibly against a constant external pressure of $1.50\;\mathrm{bar}$, and (b) reversibly.`,
          stepsNote: String.raw`For any ideal gas at constant $T$, $\Delta U = 0$ regardless of whether the path is reversible!`,
          solutionTex: String.raw`(a) Irreversible expansion ($1\;\mathrm{L\cdot bar} = 100\;\mathrm{J}$):
$$w = -P_{\mathrm{ext}}\Delta V = -(1.50\;\mathrm{bar})(20.0\;\mathrm{L}) = -30.0\;\mathrm{L\cdot bar} = -3.00\;\mathrm{kJ}.$$
Since $\Delta U = 0$, $q = -w = +3.00\;\mathrm{kJ}$.
(b) Reversible expansion extracts maximum work:
$$w_{\mathrm{rev}} = -(2.00)(8.3145)(300.0)\ln\!\left(\dfrac{30.0}{10.0}\right) = -4988.7\,\ln 3 = -5.48\;\mathrm{kJ}, \qquad q_{\mathrm{rev}} = +5.48\;\mathrm{kJ}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-7-1-1',
          number: '7.1',
          title: 'First Law Balance with Heat Release and Compression',
          difficulty: 'Foundational',
          promptTex: String.raw`A gas releases $420\;\mathrm{J}$ of heat to the surroundings while being compressed from $5.00\;\mathrm{L}$ to $2.00\;\mathrm{L}$ under a constant pressure of $2.50\;\mathrm{atm}$. Compute $w$ and $\Delta U$ in $\mathrm{J}$.`,
          hintTex: String.raw`Heat released gives $q = -420\;\mathrm{J}$; $\Delta V < 0$ makes $w > 0$.`,
          solutionTex: String.raw`$$w = -(2.50\;\mathrm{atm})(-3.00\;\mathrm{L})(101.325\;\mathrm{J\cdot L^{-1}\cdot atm^{-1}}) = +760\;\mathrm{J}, \qquad \Delta U = -420 + 760 = +340\;\mathrm{J}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'First Law of Thermodynamics',
          formulaTex: String.raw`\Delta U = q + w`,
          conditionNote: 'IUPAC convention: heat in and work on system are positive.',
        },
        {
          name: 'Constant-Pressure & Reversible Work',
          formulaTex: String.raw`w_{\mathrm{const}\;P} = -P_{\mathrm{ext}}\Delta V, \qquad w_{\mathrm{rev,iso}} = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right)`,
          conditionNote: 'Convert L·atm → J via × 101.325; L·bar → J via × 100.',
        },
      ],
      commonMistakes: [
        'Forgetting to multiply L·atm by 101.325 J/(L·atm) before adding w to q in joules.',
        'Reversing the sign of w during expansion (expansion pushes back surroundings, losing energy: w < 0).',
      ],
    },
    {
      id: 'chem-7-2',
      chapterNumber: 7,
      sectionCode: '7.2',
      title: 'Enthalpy, Heat Capacities, and Bomb vs. Coffee-Cup Calorimetry',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-7-1'],
      toolConnections: [
        {
          pageId: 'calorimetry',
          label: 'Calorimetry & Enthalpy Workbench',
          context: 'Measure temperature rises in insulated calorimeters and extract molar ΔH_rxn.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-3',
          sectionCode: '5.3',
          label: 'Thermodynamic Derivatives',
          context: 'Connecting constant-volume C_V and constant-pressure C_p heat capacities.',
        },
      ],
      learningObjectives: [
        String.raw`Define enthalpy $H \equiv U + PV$ and prove $q_P = \Delta H$ at constant pressure (vs. $q_V = \Delta U$ in a bomb calorimeter).`,
        String.raw`Relate $\Delta H$ and $\Delta U$ for gas reactions via $\Delta H = \Delta U + \Delta n_{\mathrm{gas}} R T$.`,
        String.raw`Solve **bomb calorimeter** (calibration constant $C_{\mathrm{cal}}$) and **coffee-cup calorimeter** thermal balances cleanly.`,
      ],
      overviewTex: String.raw`Most bench reactions occur open to constant atmospheric pressure, where expansion work occurs automatically against the room. Defining **enthalpy** $H \equiv U + PV$ absorbs that $P\Delta V$ work directly so heat measured at constant pressure equals $\Delta H$! Conversely, sealed steel **bomb calorimeters** enforce constant volume ($w = 0$), measuring $\Delta U = q_V$.`,
      lectureBlocks: [
        {
          id: 'chem-7-2-calorimetry',
          heading: '1. Coffee-Cup (q_P = ΔH) vs. Bomb (q_V = ΔU) & Heat Capacity',
          bodyTex: String.raw`By energy conservation inside an adiabatic calorimeter, $q_{\mathrm{rxn}} + q_{\mathrm{cal}} = 0$:
- **Bomb calorimeter ($V = \text{const}$):** $q_{\mathrm{rxn}} = \Delta U_{\mathrm{rxn}} = -C_{\mathrm{cal}}\Delta T$.
- **Coffee-cup calorimeter ($P = \text{const}$):** $q_{\mathrm{rxn}} = \Delta H_{\mathrm{rxn}} = -\left(m_{\mathrm{sol}} c_s + C_{\mathrm{cal}}\right)\Delta T$.

To convert between bomb ($\Delta U$) and open-air ($\Delta H$) values for reactions changing gas moles by $\Delta n_{\mathrm{gas}} = n_{\mathrm{gas, prod}} - n_{\mathrm{gas, react}}$:
\begin{equation}
\Delta H = \Delta U + \Delta(PV) \approx \Delta U + \Delta n_{\mathrm{gas}}\,R T, \qquad C_{p,m} - C_{V,m} = R\;\text{(ideal gas)}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-7-2-1',
          number: 'Example 7.2.1',
          title: 'Extracting Molar Δ_c U and Δ_c H of Naphthalene from Bomb Calorimetry',
          promptTex: String.raw`Burning $0.641\;\mathrm{g}$ of naphthalene (\ce{C10H8}, $128.17\;\mathrm{g\cdot mol^{-1}}$) in a bomb calorimeter with $C_{\mathrm{cal}} = 10.17\;\mathrm{kJ\cdot K^{-1}}$ raises temperature by $+2.53^\circ\mathrm{C}$ at $298.15\;\mathrm{K}$. Compute $\Delta_c U$ and $\Delta_c H$ per mole of \ce{C10H8}.`,
          stepsNote: String.raw`Balance $\ce{C10H8(s) + 12 O2(g) -> 10 CO2(g) + 4 H2O(l)}$ carefully to find $\Delta n_{\mathrm{gas}} = 10 - 12 = -2$!`,
          solutionTex: String.raw`Heat released at constant volume for $n = \dfrac{0.641}{128.17} = 5.001 \times 10^{-3}\;\mathrm{mol}$:
$$q_V = -C_{\mathrm{cal}}\Delta T = -(10.17)(2.53) = -25.73\;\mathrm{kJ} \implies \Delta_c U = \dfrac{-25.73\;\mathrm{kJ}}{5.001\times 10^{-3}\;\mathrm{mol}} = -5145\;\mathrm{kJ\cdot mol^{-1}}.$$
Correcting to constant pressure ($\Delta n_{\mathrm{gas}} = 10 - 12 = -2$):
$$\Delta_c H = \Delta_c U + \Delta n_{\mathrm{gas}}RT = -5145 + \dfrac{(-2)(8.3145)(298.15)}{1000} = -5150\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-7-2-1',
          number: '7.2',
          title: 'Final Equilibrium Temperature in Metal–Water Mixing',
          difficulty: 'Foundational',
          promptTex: String.raw`A $50.0\;\mathrm{g}$ block of copper ($c_{\ce{Cu}} = 0.385\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) at $95.0^\circ\mathrm{C}$ is dropped into $100.0\;\mathrm{g}$ of water ($c_{\ce{H2O}} = 4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) at $20.0^\circ\mathrm{C}$. Find the final equilibrium temperature $T_f$.`,
          hintTex: String.raw`Set $m_{\ce{Cu}} c_{\ce{Cu}} (T_f - 95.0) + m_{\ce{H2O}} c_{\ce{H2O}} (T_f - 20.0) = 0$.`,
          solutionTex: String.raw`$$(19.25)(T_f - 95.0) + (418.4)(T_f - 20.0) = 0 \implies 437.65\,T_f = 1828.75 + 8368 = 10196.75 \implies T_f = 23.3^\circ\mathrm{C}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Bomb Calorimetry (Constant V)',
          formulaTex: String.raw`\Delta U_{\mathrm{rxn}} = q_V = -C_{\mathrm{cal}}\Delta T`,
          conditionNote: 'Divide by moles reacted to obtain molar ΔU.',
        },
        {
          name: 'Enthalpy–Internal Energy Link',
          formulaTex: String.raw`\Delta H = \Delta U + \Delta n_{\mathrm{gas}}RT`,
          conditionNote: 'Count ONLY gaseous stoichiometry in Δn_gas.',
        },
      ],
      commonMistakes: [
        'Using the heat capacity of liquid water alone inside a bomb calorimeter (must use total calibrated C_cal in kJ/K).',
        'Counting liquid water H2O(l) moles inside Δn_gas when correcting bomb combustion data at 298 K.',
      ],
    },
    {
      id: 'chem-7-3',
      chapterNumber: 7,
      sectionCode: '7.3',
      title: 'Hess’s Law, Standard Enthalpies of Formation, and Kirchhoff’s Equation',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-7-2'],
      learningObjectives: [
        String.raw`Combine known thermochemical steps via **Hess's law** (reversing flips sign; scaling multiplies $\Delta H$).`,
        String.raw`Evaluate standard reaction enthalpies $\Delta_{\mathrm{r}} H^\circ = \sum \nu_P \Delta_f H^\circ(\text{prod}) - \sum \nu_R \Delta_f H^\circ(\text{react})$ recognizing $\Delta_f H^\circ(\text{reference element}) \equiv 0$.`,
        String.raw`Adjust reaction enthalpies to non-standard temperatures via Kirchhoff's law $\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_{\mathrm{r}} C_p^\circ\,dT$.`,
      ],
      overviewTex: String.raw`Because enthalpy $H$ is a state function, the enthalpy change between reactants and products depends exclusively on the endpoints, never the synthetic pathway taken. **Hess's law** turns tabulated **standard enthalpies of formation** ($\Delta_f H^\circ$, forming $1\;\mathrm{mol}$ of compound from elements in their $1\;\mathrm{bar}$ reference states) into an algebraic lookup engine for virtually any chemical reaction.`,
      lectureBlocks: [
        {
          id: 'chem-7-3-hess-kirchhoff',
          heading: '1. Standard Enthalpies of Formation & Kirchhoff Temperature Dependence',
          bodyTex: String.raw`Any balanced reaction can be decomposed conceptually into breaking reactants into standard reference elements ($-\sum \nu_R \Delta_f H^\circ$) and assembling products from those elements ($+\sum \nu_P \Delta_f H^\circ$):
\begin{equation}
\Delta_{\mathrm{r}} H^\circ = \sum_{\text{prod}} \nu_P \Delta_f H^\circ - \sum_{\text{react}} \nu_R \Delta_f H^\circ.
\end{equation}
Note that $\Delta_f H^\circ = 0$ ONLY for each element's most stable allotrope at $1\;\mathrm{bar}$ and specified $T$ (e.g., $\ce{C(graphite)}$, $\ce{O2(g)}$, $\ce{Br2(l)}$, $\ce{I2(s)}$). Across temperatures where heat capacities vary little:
\begin{equation}
\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \Delta_{\mathrm{r}} C_p^\circ\,(T_2 - T_1), \qquad \Delta_{\mathrm{r}} C_p^\circ = \sum \nu_P C_{p,m}^\circ - \sum \nu_R C_{p,m}^\circ.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-7-3-1',
          number: 'Example 7.3.1',
          title: 'Indirect Determination of Enthalpy of Formation of Methane via Hess’s Law',
          promptTex: String.raw`Given combustion enthalpies $\Delta_c H^\circ(\ce{C(gr)}) = -393.5\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta_c H^\circ(\ce{H2(g)}) = -285.8\;\mathrm{kJ\cdot mol^{-1}}$, and $\Delta_c H^\circ(\ce{CH4(g)}) = -890.3\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta_f H^\circ(\ce{CH4(g)})$.`,
          stepsNote: String.raw`Target equation is $\ce{C(gr) + 2 H2(g) -> CH4(g)}$. Reverse the methane combustion equation!`,
          solutionTex: String.raw`Summing $\ce{C(gr) + O2 -> CO2}$ ($-393.5$), $2\times[\ce{H2 + 1/2 O2 -> H2O(l)}]$ ($2\times(-285.8)=-571.6$), and reversed $\ce{CO2 + 2 H2O(l) -> CH4 + 2 O2}$ ($+890.3$):
$$\Delta_f H^\circ(\ce{CH4(g)}) = -393.5 - 571.6 + 890.3 = -74.8\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-7-3-1',
          number: '7.3',
          title: 'Thermite Enthalpy via Formation Values',
          difficulty: 'Foundational',
          promptTex: String.raw`Using $\Delta_f H^\circ(\ce{Fe2O3(s)}) = -824.2\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f H^\circ(\ce{Al2O3(s)}) = -1675.7\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_{\mathrm{r}} H^\circ$ for $\ce{Fe2O3(s) + 2 Al(s) -> 2 Fe(s) + Al2O3(s)}$.`,
          hintTex: String.raw`Both $\ce{Al(s)}$ and $\ce{Fe(s)}$ are standard reference elements ($\Delta_f H^\circ = 0$).`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} H^\circ = \big[-1675.7 + 2(0)\big] - \big[-824.2 + 2(0)\big] = -851.5\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Standard Enthalpy of Reaction',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ = \sum \nu_P \Delta_f H^\circ(\text{prod}) - \sum \nu_R \Delta_f H^\circ(\text{react})`,
          conditionNote: 'Elements in standard 1 bar reference state have Δ_f H° = 0.',
        },
        {
          name: 'Kirchhoff’s Equation',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_{\mathrm{r}} C_p^\circ\,dT`,
          conditionNote: 'Valid provided no phase change occurs between T1 and T2.',
        },
      ],
      commonMistakes: [
        'Subtracting products minus reactants in the wrong order (always Products MINUS Reactants for Δ_f H°; Reactants MINUS Products ONLY when using bond dissociation energies!).',
        'Assuming Br2(g), C(diamond), or H2O(g) have zero standard enthalpy of formation.',
      ],
    },
  ],
};

export default chapter;
