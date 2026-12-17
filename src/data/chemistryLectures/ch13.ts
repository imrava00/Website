import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 13,
  title: 'Spontaneous Change: Entropy and Gibbs Energy',
  subtitle: 'Spontaneity and Boltzmann statistical entropy S = k_B ln W, Second and Third Laws of Thermodynamics, Gibbs energy ΔG = ΔH − TΔS, and standard reaction equilibrium Δ_r G° = −RT ln K.',
  sections: [
    {
      id: 'chem-13-1',
      chapterNumber: 13,
      sectionCode: '13.1',
      title: 'Spontaneity, Boltzmann Entropy, and the Second and Third Laws',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-2', 'chem-7-5', 'chem-12-3'],
      mathConnections: [
        {
          sectionId: '12-4',
          sectionCode: '12.4',
          label: 'Stirling Asymptotics & Microstates',
          context: 'Apply ln N. ≈ N ln N − N to connect Boltzmann multiplicity W to molar entropy.',
        },
        {
          sectionId: '16-3',
          sectionCode: '16.3',
          label: 'Maximum-Entropy Distributions',
          context: 'Derive the canonical Boltzmann probability distribution and statistical entropy.',
        },
      ],
      learningObjectives: [
        String.raw`Connect thermodynamic entropy to microscopic multiplicity via **Boltzmann's formula** $S = k_B \ln W$ and reversible heat transfer $dS = \dfrac{\delta q_{\mathrm{rev}}}{T}$.`,
        String.raw`Compute isothermal expansion entropy $\Delta S = nR\ln\!\left(\dfrac{V_2}{V_1}\right)$ and phase-change entropy $\Delta_{\mathrm{trs}} S = \dfrac{\Delta_{\mathrm{trs}} H}{T_{\mathrm{trs}}}$.`,
        String.raw`Apply the **Second Law** ($\Delta S_{\mathrm{univ}} = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{surr}} \ge 0$) and **Third Law** ($S^\circ \to 0$ for a pure perfect crystal at $0\;\mathrm{K}$) to calculate $\Delta_{\mathrm{r}} S^\circ$.`,
      ],
      overviewTex: String.raw`Exothermic enthalpy alone cannot explain why ice melts above $0^\circ\mathrm{C}$ or why two ideal gases mix spontaneously with $\Delta H = 0$. Spontaneous change proceeds in the direction that maximizes total probability, measured quantitatively by **entropy** $S = k_B\ln W$. Every real irreversible process increases the total entropy of the universe ($\Delta S_{\mathrm{univ}} > 0$).`,
      lectureBlocks: [
        {
          id: 'chem-13-1-entropy',
          heading: '1. Statistical Microstates, Clausius Heat Integral & Third-Law Entropies',
          bodyTex: String.raw`Ludwig Boltzmann identified macroscopic entropy as the logarithm of accessible microstates $W$:
\begin{equation}
S = k_B\ln W, \qquad \Delta S_{\mathrm{sys}} = \int_{\mathrm{rev}} \dfrac{\delta q_{\mathrm{rev}}}{T}.
\end{equation}
For an ideal gas expanding isothermally ($V_1 \to V_2$), $W \propto V^N$, giving $\Delta S = N k_B \ln\!\left(\dfrac{V_2}{V_1}\right) = nR\ln\!\left(\dfrac{V_2}{V_1}\right)$.

At constant temperature and pressure in the surroundings ($\Delta S_{\mathrm{surr}} = -\dfrac{\Delta H_{\mathrm{sys}}}{T}$), the Second Law requires:
\begin{equation}
\Delta S_{\mathrm{univ}} = \Delta S_{\mathrm{sys}} - \dfrac{\Delta H_{\mathrm{sys}}}{T} > 0.
\end{equation}
Because the **Third Law** assigns absolute entropy $S^\circ(0\;\mathrm{K}) = 0$ to perfect crystals, every substance at $298.15\;\mathrm{K}$ possesses a strictly positive tabulated **standard molar entropy** $S^\circ$ (including elements).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-13-1-1',
          number: 'Example 13.1.1',
          title: 'Universe Entropy Check for Freezing Supercooled Water',
          promptTex: String.raw`At $T = 263.15\;\mathrm{K}$ ($-10^\circ\mathrm{C}$), supercooled liquid water freezes spontaneously to ice: $\ce{H2O(l) -> H2O(s)}$, with $\Delta H_{\mathrm{sys}} = -5.62\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta S_{\mathrm{sys}} = -20.5\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Show why freezing is spontaneous despite $\Delta S_{\mathrm{sys}} < 0$.`,
          stepsNote: String.raw`Evaluate $\Delta S_{\mathrm{surr}} = -\dfrac{\Delta H_{\mathrm{sys}}}{T}$ carefully in $\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`Heat flows into the $-10^\circ\mathrm{C}$ surroundings, raising their entropy:
$$\Delta S_{\mathrm{surr}} = -\dfrac{-5620\;\mathrm{J\cdot mol^{-1}}}{263.15\;\mathrm{K}} = +21.36\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}.$$
Summing system and surroundings:
$$\Delta S_{\mathrm{univ}} = -20.5 + 21.36 = +0.86\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} > 0.$$
Although ordering water into crystal ice reduces $\Delta S_{\mathrm{sys}}$, exothermic heat dispersal increases the surroundings' entropy by more, making freezing spontaneous at $-10^\circ\mathrm{C}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-13-1-1',
          number: '13.1',
          title: 'Entropy of Mixing Ideal Gases',
          difficulty: 'Standard',
          promptTex: String.raw`A rigid partition separates $1.00\;\mathrm{mol}\;\ce{N2}$ in $10.0\;\mathrm{L}$ from $1.00\;\mathrm{mol}\;\ce{O2}$ in $10.0\;\mathrm{L}$ at $298\;\mathrm{K}$. When the partition is removed, calculate $\Delta S_{\mathrm{mix}}$.`,
          hintTex: String.raw`Each gas independently expands isothermally from $10.0\;\mathrm{L}$ to $20.0\;\mathrm{L}$.`,
          solutionTex: String.raw`$$\Delta S_{\mathrm{mix}} = (1.00)R\ln 2 + (1.00)R\ln 2 = 2R\ln 2 = +11.53\;\mathrm{J\cdot K^{-1}}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Boltzmann Entropy',
          formulaTex: String.raw`S = k_B \ln W`,
          conditionNote: 'k_B = R / N_A = 1.3806 × 10^-23 J/K.',
        },
        {
          name: 'Reaction Standard Entropy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} S^\circ = \sum \nu_p S^\circ(\text{prod}) - \sum \nu_r S^\circ(\text{react})`,
          conditionNote: 'Standard molar entropies of pure elements at 298 K are non-zero (unlike Δ_f H°).',
        },
      ],
      commonMistakes: [
        'Assuming S° of pure elements in standard states is zero (only Δ_f H° and Δ_f G° are zero for reference elements).',
        'Evaluating ΔS_sys alone to test spontaneity without adding ΔS_surr = −ΔH_sys/T.',
      ],
    },
    {
      id: 'chem-13-2',
      chapterNumber: 13,
      sectionCode: '13.2',
      title: 'Gibbs Energy, Criteria for Spontaneous Change, and Temperature Crossovers',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-13-1'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy & Equilibrium Well',
          context: 'Visualize G(ξ) reaction-extent curves and temperature-driven ΔG°(T) spontaneity crossovers.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Exact Differentials & Maxwell Relations',
          context: 'Use dG = −SdT + VdP to link Gibbs energy directly to temperature and pressure.',
        },
      ],
      learningObjectives: [
        String.raw`Define **Gibbs energy** $G = H - TS$ so that $-T\Delta S_{\mathrm{univ}} = \Delta G_{T,P}$ turns the universe Second-Law criterion into a pure system criterion ($\Delta G < 0$).`,
        String.raw`Equate $-\Delta G$ to maximum non-expansion (**electrical or chemical**) work $w_{\max,\text{non-}PV}$ obtainable at constant $T$ and $P$.`,
        String.raw`Classify the four $(\Delta H, \Delta S)$ sign quadrants and compute crossover temperature $T_{\mathrm{cross}} = \dfrac{\Delta H^\circ}{\Delta S^\circ}$.`,
      ],
      overviewTex: String.raw`By defining the system-only state function **Gibbs energy** $G = H - TS$, multiplying $\Delta S_{\mathrm{univ}} > 0$ by $-T$ yields $\Delta G = \Delta H - T\Delta S < 0$ at constant temperature and pressure. Gibbs energy balances the drive toward lower enthalpy ($\Delta H < 0$) against the drive toward higher entropy ($\Delta S > 0$) and equals the exact ceiling on useful non-$PV$ work.`,
      lectureBlocks: [
        {
          id: 'chem-13-2-gibbs-quadrants',
          heading: '1. Four Sign Quadrants & Ellingham Crossover Temperature',
          bodyTex: String.raw`At constant $T$ and $P$:
\begin{equation}
\Delta G = \Delta H - T\Delta S < 0 \iff \text{spontaneous forward reaction}.
\end{equation}
$$\begin{array}{ccl}
\Delta H & \Delta S & \textbf{Behavior of } \Delta G = \Delta H - T\Delta S \\
\hline
- & + & \text{Spontaneous } (\Delta G < 0) \text{ at all } T \\
+ & - & \text{Nonspontaneous } (\Delta G > 0) \text{ at all } T \\
- & - & \text{Spontaneous below } T_{\mathrm{cross}} = \dfrac{\Delta H}{\Delta S} \text{ (enthalpy-driven)} \\
+ & + & \text{Spontaneous above } T_{\mathrm{cross}} = \dfrac{\Delta H}{\Delta S} \text{ (entropy-driven)}
\end{array}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-13-2-1',
          number: 'Example 13.2.1',
          title: 'Decomposition Temperature of Limestone (CaCO3)',
          promptTex: String.raw`For $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +178.3\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = +160.4\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Find $\Delta_{\mathrm{r}} G^\circ$ at $298.15\;\mathrm{K}$ and estimate the minimum temperature ($^\circ\mathrm{C}$) at which $P_{\ce{CO2}}$ reaches $1\;\mathrm{bar}$ ($\Delta_{\mathrm{r}} G^\circ = 0$).`,
          stepsNote: String.raw`Convert $\Delta_{\mathrm{r}} S^\circ$ to $0.1604\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$ before combining with $\Delta_{\mathrm{r}} H^\circ$.`,
          solutionTex: String.raw`At $298.15\;\mathrm{K}$:
$$\Delta_{\mathrm{r}} G^\circ(298\;\mathrm{K}) = 178.3 - (298.15)(0.1604) = +130.5\;\mathrm{kJ\cdot mol^{-1}} > 0\;\text{(nonspontaneous)}.$$
Setting $\Delta_{\mathrm{r}} G^\circ(T) \approx \Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ = 0$:
$$T_{\mathrm{decomp}} \approx \dfrac{178.3\;\mathrm{kJ\cdot mol^{-1}}}{0.1604\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}} = 1112\;\mathrm{K} = 839^\circ\mathrm{C}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-13-2-1',
          number: '13.2',
          title: 'Gibbs Formation Energy of Combustion',
          difficulty: 'Foundational',
          promptTex: String.raw`Compute $\Delta_{\mathrm{r}} G^\circ$ at $298\;\mathrm{K}$ for $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)}$ given $\Delta_f G^\circ(\mathrm{kJ/mol})$: $\ce{CH4(g)} = -50.8$, $\ce{CO2(g)} = -394.4$, $\ce{H2O(l)} = -237.1$.`,
          hintTex: String.raw`Remember $\Delta_f G^\circ(\ce{O2(g)}) = 0$ and multiply $\ce{H2O(l)}$ by $2$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} G^\circ = [-394.4 + 2(-237.1)] - [-50.8 + 0] = -868.6 + 50.8 = -817.8\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Gibbs Energy Definition',
          formulaTex: String.raw`\Delta G = \Delta H - T\Delta S`,
          conditionNote: 'Constant T and P; ΔG < 0 indicates forward spontaneity.',
        },
      ],
      commonMistakes: [
        'Forgetting the factor of 1000 between ΔH (kJ/mol) and ΔS (J/mol·K).',
      ],
    },
    {
      id: 'chem-13-3',
      chapterNumber: 13,
      sectionCode: '13.3',
      title: 'Coupling ΔG to Chemical Equilibrium: ΔrG = ΔrG° + RT ln Q and ΔrG° = −RT ln K',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-13-2'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy & Equilibrium Well',
          context: 'Locate the exact minimum of G(ξ) where Δ_r G = 0 and Q = K_eq.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Gibbs–Helmholtz Derivative',
          context: 'Differentiate ΔG°/T with respect to 1/T to obtain the van’t Hoff equilibrium slope.',
        },
      ],
      learningObjectives: [
        String.raw`Connect non-standard reaction Gibbs energy to the reaction quotient via $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$.`,
        String.raw`Derive the fundamental thermodynamic bridge to equilibrium: $\Delta_{\mathrm{r}} G^\circ = -RT\ln K_{\mathrm{eq}}$.`,
        String.raw`Interpret how strongly exergonic reactions ($\Delta_{\mathrm{r}} G^\circ \ll 0$) drive coupled biochemical or industrial pathways ($K_1 K_2 \iff \Delta G^\circ_1 + \Delta G^\circ_2$).`,
      ],
      overviewTex: String.raw`A chemical mixture never sits at pure standard states ($Q = 1$) throughout reaction; as reactants convert into products, $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ evolves until it vanishes at the bottom of the Gibbs well ($\Delta_{\mathrm{r}} G = 0$, $Q = K$). This single equation unifies all chemical, acid–base, solubility, and electrochemical equilibria under $\Delta_{\mathrm{r}} G^\circ = -RT\ln K$.`,
      lectureBlocks: [
        {
          id: 'chem-13-3-rtlnk',
          heading: '1. Chemical Potential, Activity Quotient Q & Equilibrium K',
          bodyTex: String.raw`Using $\mu_i = \mu_i^\circ + RT\ln a_i$ (where $a_i = \dfrac{P_i}{1\;\mathrm{bar}}$ for ideal gases, $\dfrac{[\ce{X}_i]}{1\;\mathrm{M}}$ for dilute solutes, and $1$ for pure solids/liquids):
\begin{equation}
\Delta_{\mathrm{r}} G = \sum_i \nu_i \mu_i = \Delta_{\mathrm{r}} G^\circ + RT\ln Q.
\end{equation}
At thermodynamic equilibrium, $\Delta_{\mathrm{r}} G = 0$ and $Q = K$:
\begin{equation}
\Delta_{\mathrm{r}} G^\circ = -RT\ln K \iff K = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT}\right).
\end{equation}
Every $-5.71\;\mathrm{kJ\cdot mol^{-1}}$ drop in $\Delta_{\mathrm{r}} G^\circ$ at $298.15\;\mathrm{K}$ multiplies $K$ by a factor of $10$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-13-3-1',
          number: 'Example 13.3.1',
          title: 'Equilibrium Constant & Off-Equilibrium Direction in Haber Synthesis',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, $\Delta_{\mathrm{r}} G^\circ = -32.90\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$. (a) Compute $K_p$. (b) If $P_{\ce{N2}} = 1.0\;\mathrm{bar}$, $P_{\ce{H2}} = 2.0\;\mathrm{bar}$, and $P_{\ce{NH3}} = 100\;\mathrm{bar}$, compute $\Delta_{\mathrm{r}} G$ and predict reaction direction.`,
          stepsNote: String.raw`Use $RT = (8.3145)(298.15) = 2479\;\mathrm{J\cdot mol^{-1}} = 2.479\;\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`(a) Thermodynamic equilibrium constant:
$$\ln K_p = -\dfrac{-32900}{2479} = +13.271 \implies K_p = e^{13.271} = 5.80\times 10^5.$$
(b) Reaction quotient at the given pressures:
$$Q_p = \dfrac{(100)^2}{(1.0)(2.0)^3} = 1250 < K_p.$$
Computing $\Delta_{\mathrm{r}} G$:
$$\Delta_{\mathrm{r}} G = -32.90 + 2.479\ln(1250) = -32.90 + 17.68 = -15.22\;\mathrm{kJ\cdot mol^{-1}} < 0.$$
Since $\Delta_{\mathrm{r}} G < 0$ ($Q_p < K_p$), the reaction still proceeds **forward** toward $\ce{NH3}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-13-3-1',
          number: '13.3',
          title: 'Coupling Endergonic Synthesis to ATP Hydrolysis',
          difficulty: 'Foundational',
          promptTex: String.raw`If Glucose + $\ce{P_i -> Glucose-6-phosphate + H2O}$ has $\Delta_{\mathrm{r}} G^{\circ\prime} = +13.8\;\mathrm{kJ\cdot mol^{-1}}$ and $\ce{ATP + H2O -> ADP + P_i}$ has $\Delta_{\mathrm{r}} G^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta_{\mathrm{r}} G^{\circ\prime}$ and $K'$ at $310\;\mathrm{K}$ for the coupled reaction.`,
          hintTex: String.raw`Add the two reactions directly: overall $\Delta G^{\circ\prime} = \Delta G_1^{\circ\prime} + \Delta G_2^{\circ\prime}$.`,
          solutionTex: String.raw`$\Delta_{\mathrm{r}} G^{\circ\prime}_{\mathrm{net}} = +13.8 - 30.5 = -16.7\;\mathrm{kJ\cdot mol^{-1}}$; $K' = \exp\!\left(\dfrac{16700}{8.3145 \times 310}\right) = e^{6.479} = 651$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Reaction Gibbs Energy & Equilibrium',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q, \qquad \Delta_{\mathrm{r}} G^\circ = -RT\ln K`,
          conditionNote: 'Uses dimensionless activities relative to 1 bar / 1 M standard states.',
        },
      ],
      commonMistakes: [
        'Confusing Δ_r G° (fixed property of standard-state reference at T, determines K) with Δ_r G (depends on current composition Q, determines reaction direction).',
      ],
    },
  ],
};

export default chapter;
