import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 20,
  title: 'Chemical Kinetics',
  subtitle: 'Reaction rates and Beer–Lambert tracking, differential rate laws via initial rates, integrated 0th/1st/2nd-order kinetics and half-lives, steady-state & consecutive mechanisms, Michaelis–Menten catalysis, and Arrhenius/Eyring temperature laws.',
  sections: [
    {
      id: 'chem-20-1',
      chapterNumber: 20,
      sectionCode: '20.1',
      title: 'Reaction Rates, Differential Rate Laws, and the Method of Initial Rates',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-4-1', 'chem-15-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: 'Measure clock-reaction initial rates and extract reaction orders.',
        },
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry',
          context: 'Monitor reactant/product concentration optically via Beer–Lambert A = εbc.',
        },
      ],
      learningObjectives: [
        String.raw`Define the unique stoichiometric **rate of reaction** $r = -\dfrac{1}{a}\dfrac{d[\ce{A}]}{dt} = +\dfrac{1}{c}\dfrac{d[\ce{C}]}{dt}$ and monitor rates optically via **Beer–Lambert** ($A = \varepsilon b c$).`,
        String.raw`Extract empirical reaction orders ($m, n$) and rate constant $k$ (with proper units $\mathrm{M^{1-\text{order}}\cdot s^{-1}}$) using the **method of initial rates**.`,
        String.raw`Recognize why empirical rate orders need NOT match overall balanced stoichiometric coefficients.`,
      ],
      overviewTex: String.raw`Thermodynamics tells us *whether* a reaction can proceed ($\Delta G < 0$), whereas **chemical kinetics** governs *how fast* it happens, from explosive combustion to diamond persisting indefinitely at $1\;\mathrm{bar}$. Dividing consumption and appearance derivatives by stoichiometric coefficients defines a unique rate $r$, while varying starting concentrations systematically reveals the **rate law** $r = k[\ce{A}]^m[\ce{B}]^n$.`,
      lectureBlocks: [
        {
          id: 'chem-20-1-rate-laws',
          heading: '1. Stoichiometric Rate Normalization & Initial-Rates Ratio',
          bodyTex: String.raw`For $a\ce{A} + b\ce{B} \to c\ce{C} + d\ce{D}$:
\begin{equation}
r = -\dfrac{1}{a}\dfrac{d[\ce{A}]}{dt} = -\dfrac{1}{b}\dfrac{d[\ce{B}]}{dt} = +\dfrac{1}{c}\dfrac{d[\ce{C}]}{dt} = k[\ce{A}]^m[\ce{B}]^n.
\end{equation}
Comparing two initial-rate trials where ONLY $[\ce{A}]_0$ varies isolates exponent $m$ directly:
\begin{equation}
\dfrac{r_2}{r_1} = \left(\dfrac{[\ce{A}]_2}{[\ce{A}]_1}\right)^m \implies m = \dfrac{\ln(r_2/r_1)}{\ln([\ce{A}]_2/[\ce{A}]_1)}.
\end{equation}
Overall reaction order $p = m + n$ dictates the units of $k$: $\mathrm{M^{1-p}\cdot s^{-1}}$ ($\mathrm{M\cdot s^{-1}}$ for $p=0$; $\mathrm{s^{-1}}$ for $p=1$; $\mathrm{M^{-1}\cdot s^{-1}}$ for $p=2$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-20-1-1',
          number: 'Example 20.1.1',
          title: 'Extracting Rate Orders & k from Initial-Rates Data',
          promptTex: String.raw`For $\ce{2 NO(g) + Br2(g) -> 2 NOBr(g)}$ at $273\;\mathrm{K}$, initial rates ($r = -\dfrac{d[\ce{Br2}]}{dt}$) are measured:
- Trial 1: $[\ce{NO}]_0 = 0.10\;\mathrm{M},\;[\ce{Br2}]_0 = 0.10\;\mathrm{M} \implies r_1 = 12\;\mathrm{M\cdot s^{-1}}$.
- Trial 2: $[\ce{NO}]_0 = 0.10\;\mathrm{M},\;[\ce{Br2}]_0 = 0.20\;\mathrm{M} \implies r_2 = 24\;\mathrm{M\cdot s^{-1}}$.
- Trial 3: $[\ce{NO}]_0 = 0.30\;\mathrm{M},\;[\ce{Br2}]_0 = 0.10\;\mathrm{M} \implies r_3 = 108\;\mathrm{M\cdot s^{-1}}$.

Determine the rate law and the numerical value of $k$ with units.`,
          stepsNote: String.raw`Compare Trial 2/Trial 1 (constant $[\ce{NO}]$) for $\ce{Br2}$ order, then Trial 3/Trial 1 (constant $[\ce{Br2}]$) for $\ce{NO}$ order.`,
          solutionTex: String.raw`- Order in $\ce{Br2}$ (Trials 2 vs. 1): $\dfrac{24}{12} = 2 = \left(\dfrac{0.20}{0.10}\right)^n \implies n = 1$.
- Order in $\ce{NO}$ (Trials 3 vs. 1): $\dfrac{108}{12} = 9 = \left(\dfrac{0.30}{0.10}\right)^m \implies m = 2$.
Thus $r = k[\ce{NO}]^2[\ce{Br2}]$ (overall $3\mathrm{rd}$ order). Solving for $k$ from Trial 1:
$$k = \dfrac{12\;\mathrm{M\cdot s^{-1}}}{(0.10\;\mathrm{M})^2(0.10\;\mathrm{M})} = 1.2\times 10^4\;\mathrm{M^{-2}\cdot s^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-20-1-1',
          number: '20.1',
          title: 'Relating Appearance & Disappearance Rates',
          difficulty: 'Foundational',
          promptTex: String.raw`In the Haber reaction $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, if $\ce{H2}$ is consumed at $0.060\;\mathrm{M\cdot s^{-1}}$, find the reaction rate $r$ and the rate of appearance of $\ce{NH3}$.`,
          hintTex: String.raw`Use $r = -\dfrac{1}{3}\dfrac{d[\ce{H2}]}{dt} = +\dfrac{1}{2}\dfrac{d[\ce{NH3}]}{dt}$.`,
          solutionTex: String.raw`$r = \dfrac{0.060}{3} = 0.020\;\mathrm{M\cdot s^{-1}}$; $\dfrac{d[\ce{NH3}]}{dt} = 2r = +0.040\;\mathrm{M\cdot s^{-1}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Beer–Lambert Absorbance',
          formulaTex: String.raw`A = \varepsilon b c`,
          conditionNote: 'Since A is proportional to concentration c, first-order ln(A_t/A_0) = -kt holds directly.',
        },
      ],
      commonMistakes: [
        'Assuming the exponents m and n in the rate law can be read directly from the balanced overall equation.',
      ],
    },
    {
      id: 'chem-20-2',
      chapterNumber: 20,
      sectionCode: '20.2',
      title: 'Integrated Rate Laws (Zero, First, and Second Order) and Half-Lives',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-20-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: 'Fit concentration-vs-time trajectories to 0th-, 1st-, and 2nd-order linear plots.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'Separable Differential Equations',
          context: 'Integrate d[A]/dt = -k[A]^p directly to obtain linear 0th, 1st, and 2nd-order laws.',
        },
      ],
      learningObjectives: [
        String.raw`Integrate $-\dfrac{d[\ce{A}]}{dt} = k[\ce{A}]^p$ for $p = 0, 1, 2$ to obtain linearized plots ($[\ce{A}]$ vs. $t$, $\ln[\ce{A}]$ vs. $t$, $\dfrac{1}{[\ce{A}]}$ vs. $t$).`,
        String.raw`Contrast **half-life** dependence on initial concentration: $t_{1/2}^{(0)} = \dfrac{[\ce{A}]_0}{2k}$, $t_{1/2}^{(1)} = \dfrac{\ln 2}{k}$ (constant!), and $t_{1/2}^{(2)} = \dfrac{1}{k[\ce{A}]_0}$ (doubles each half-life!).`,
        String.raw`Analyze **pseudo-first-order** isolation ($[\ce{B}]_0 \gg [\ce{A}]_0$) in hydrolysis and solvolysis experiments.`,
      ],
      overviewTex: String.raw`Integrating differential rate laws turns instantaneous concentration measurements into exact functions of time $t$ and linear graphical diagnostics. Notably, **first-order kinetics** exhibits a constant concentration-independent half-life $t_{1/2} = \dfrac{\ln 2}{k}$, whereas **second-order** half-lives lengthen at lower concentration and **zero-order** reactions proceed linearly to depletion.`,
      lectureBlocks: [
        {
          id: 'chem-20-2-integrated',
          heading: '1. Summary of 0th, 1st, and 2nd Order Integrated Laws',
          bodyTex: String.raw`For consumption of a single reactant ($-\dfrac{d[\ce{A}]}{dt} = k[\ce{A}]^p$):

$$\begin{array}{clll}
\textbf{Order} & \textbf{Integrated Law} & \textbf{Linear Plot (Slope)} & \textbf{Half-Life } t_{1/2} \\
\hline
0 & [\ce{A}]_t = [\ce{A}]_0 - kt & [\ce{A}]_t\;\text{vs.}\;t\;(-k) & \dfrac{[\ce{A}]_0}{2k} \\
1 & \ln[\ce{A}]_t = \ln[\ce{A}]_0 - kt & \ln[\ce{A}]_t\;\text{vs.}\;t\;(-k) & \dfrac{\ln 2}{k} \approx \dfrac{0.6931}{k} \\
2 & \dfrac{1}{[\ce{A}]_t} = \dfrac{1}{[\ce{A}]_0} + kt & \dfrac{1}{[\ce{A}]_t}\;\text{vs.}\;t\;(+k) & \dfrac{1}{k[\ce{A}]_0}
\end{array}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-20-2-1',
          number: 'Example 20.2.1',
          title: 'Diagnosing Order via Successive Half-Lives & Second-Order Decay',
          promptTex: String.raw`Decomposition of $\ce{NO2(g)}$ at $300^\circ\mathrm{C}$ starts at $[\ce{NO2}]_0 = 0.0100\;\mathrm{M}$. It drops to $0.00500\;\mathrm{M}$ in $185\;\mathrm{s}$ and then to $0.00250\;\mathrm{M}$ after an **additional** $370\;\mathrm{s}$ (total $t = 555\;\mathrm{s}$). Identify the reaction order, determine $k$, and find $[\ce{NO2}]$ at $t = 1000\;\mathrm{s}$.`,
          stepsNote: String.raw`Check how the second half-life ($370\;\mathrm{s}$) compares to the first ($185\;\mathrm{s}$).`,
          solutionTex: String.raw`When $[\ce{NO2}]$ halved from $0.0100$ to $0.00500\;\mathrm{M}$, the next half-life **doubled** ($185\;\mathrm{s} \to 370\;\mathrm{s}$), the unique signature of **second-order** kinetics ($t_{1/2} = \dfrac{1}{k[\ce{A}]_0}$)!
Solving for $k$ from the first half-life:
$$k = \dfrac{1}{(185\;\mathrm{s})(0.0100\;\mathrm{M})} = 0.541\;\mathrm{M^{-1}\cdot s^{-1}}.$$
At $t = 1000\;\mathrm{s}$:
$$\dfrac{1}{[\ce{NO2}]_{1000}} = \dfrac{1}{0.0100} + (0.541)(1000) = 100 + 541 = 641\;\mathrm{M^{-1}} \implies [\ce{NO2}]_{1000} = 1.56\times 10^{-3}\;\mathrm{M}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-20-2-1',
          number: '20.2',
          title: 'First-Order Half-Life & Remaining Fraction',
          difficulty: 'Foundational',
          promptTex: String.raw`A first-order drug hydrolysis has $t_{1/2} = 3.5\;\mathrm{h}$ at $25^\circ\mathrm{C}$. How long does it take for $90.0\%$ of the initial dose to decompose ($10.0\%$ remaining)?`,
          hintTex: String.raw`Find $k = \dfrac{\ln 2}{t_{1/2}}$, then evaluate $t = \dfrac{\ln(1/0.100)}{k}$.`,
          solutionTex: String.raw`$k = \dfrac{0.6931}{3.5} = 0.1980\;\mathrm{h^{-1}} \implies t = \dfrac{\ln(10)}{0.1980} = 11.6\;\mathrm{h}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'First-Order Decay & Half-Life',
          formulaTex: String.raw`[\ce{A}]_t = [\ce{A}]_0 e^{-kt}, \qquad t_{1/2} = \dfrac{\ln 2}{k}`,
          conditionNote: 'Also governs all radioactive decay kinetics (Chapter 25).',
        },
      ],
      commonMistakes: [
        'Plotting 1/[A] vs. t and taking −k as the slope; the second-order slope is +k!',
        'Assuming half-life is constant for zero-order or second-order reactions.',
      ],
    },
    {
      id: 'chem-20-3',
      chapterNumber: 20,
      sectionCode: '20.3',
      title: 'Reaction Mechanisms, Steady-State & Enzyme Catalysis, and Arrhenius/Eyring Theory',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-13-2', 'chem-20-2'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: 'Extract Arrhenius activation energy Ea and pre-exponential factor A from ln k vs. 1/T.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-5',
          sectionCode: '9.5',
          label: 'Coupled Linear ODE Systems',
          context: 'Solve consecutive A -> B -> C exponential networks and validate steady-state regimes.',
        },
      ],
      learningObjectives: [
        String.raw`Connect elementary **molecularity** (unimolecular, bimolecular) to step rate laws and derive overall rate laws using **pre-equilibrium** and the **Steady-State Approximation (SSA)**. Also analyze consecutive $\ce{A -> B -> C}$ networks.`,
        String.raw`Derive **Michaelis–Menten enzyme saturation kinetics** $v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}$ via SSA.`,
        String.raw`Relate temperature dependence of $k(T)$ to activation barrier $E_a$ via the **Arrhenius equation** $\ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ and **Eyring transition-state theory**, plus explain how **catalysts** lower $E_a$.`,
      ],
      overviewTex: String.raw`Overall balanced equations rarely occur in a single collision; instead, reactions proceed through sequences of **elementary steps** involving reactive intermediates. Eliminating trace intermediates via the **Steady-State Approximation** ($\dfrac{d[\ce{I}]}{dt} \approx 0$) derives both Lindemann gas kinetics and **Michaelis–Menten** enzyme saturation, while **Arrhenius** and **Eyring** theories quantify how temperature and catalysts accelerate barrier crossing.`,
      lectureBlocks: [
        {
          id: 'chem-20-3-ssa-arrhenius',
          heading: '1. Steady-State Approximation, Michaelis–Menten & Arrhenius/Eyring',
          bodyTex: String.raw`For enzyme binding $\ce{E + S <=>[k_1][k_{-1}] ES ->[k_2] E + P}$, applying the **Steady-State Approximation** $\dfrac{d[\ce{ES}]}{dt} \approx 0$ with $[\ce{E}]_{\mathrm{tot}} = [\ce{E}] + [\ce{ES}]$ yields the hyperbolic **Michaelis–Menten law**:
\begin{equation}
v_0 = \dfrac{k_{\mathrm{cat}}[\ce{E}]_{\mathrm{tot}}[\ce{S}]}{K_M + [\ce{S}]}, \qquad K_M = \dfrac{k_{-1} + k_2}{k_1}, \qquad V_{\max} = k_{\mathrm{cat}}[\ce{E}]_{\mathrm{tot}}.
\end{equation}
Temperature accelerates rate constants exponentially via **Arrhenius' equation**:
\begin{equation}
k = A e^{-E_a / RT} \implies \ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right).
\end{equation}
In **Eyring Transition-State Theory**, $k = \dfrac{k_B T}{h} \exp\!\left(-\dfrac{\Delta^\ddagger G^\circ}{RT}\right)$ splits the barrier into activation enthalpy $\Delta^\ddagger H^\circ$ and activation entropy $\Delta^\ddagger S^\circ$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-20-3-1',
          number: 'Example 20.3.1',
          title: 'Pre-Equilibrium/SSA Rate Law & Arrhenius Activation Barrier',
          promptTex: String.raw`(a) For $\ce{2 NO(g) + O2(g) -> 2 NO2(g)}$, consider the mechanism: (1) $\ce{NO + NO <=>[k_1][k_{-1}] N2O2}$ (fast), (2) $\ce{N2O2 + O2 ->[k_2] 2 NO2}$ (slow). Derive the predicted rate law using SSA on $[\ce{N2O2}]$, and show its limit when $k_{-1} \gg k_2[\ce{O2}]$. (b) A reaction's rate constant triples from $298\;\mathrm{K}$ to $313\;\mathrm{K}$. Compute $E_a$ ($\mathrm{kJ\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Set $\dfrac{d[\ce{N2O2}]}{dt} = k_1[\ce{NO}]^2 - k_{-1}[\ce{N2O2}] - k_2[\ce{N2O2}][\ce{O2}] \approx 0$.`,
          solutionTex: String.raw`(a) Solving the SSA equation for $[\ce{N2O2}]$:
$$[\ce{N2O2}] = \dfrac{k_1[\ce{NO}]^2}{k_{-1} + k_2[\ce{O2}]} \implies r = \dfrac{1}{2}\dfrac{d[\ce{NO2}]}{dt} = k_2[\ce{N2O2}][\ce{O2}] = \dfrac{k_1 k_2[\ce{NO}]^2[\ce{O2}]}{k_{-1} + k_2[\ce{O2}]}.$$
When $k_{-1} \gg k_2[\ce{O2}]$ (pre-equilibrium limit):
$$r \approx \left(\dfrac{k_1 k_2}{k_{-1}}\right)[\ce{NO}]^2[\ce{O2}],$$
matching the observed third-order rate law without requiring a three-body collision!

(b) Two-point Arrhenius equation:
$$\ln(3.00) = 1.0986 = -\dfrac{E_a}{8.3145}\!\left(\dfrac{1}{313} - \dfrac{1}{298}\right) = \dfrac{E_a}{8.3145}(1.608\times 10^{-4})$$
$$E_a = \dfrac{(1.0986)(8.3145)}{1.608\times 10^{-4}} = 5.68\times 10^4\;\mathrm{J\cdot mol^{-1}} = 56.8\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-20-3-1',
          number: '20.3',
          title: 'Catalytic Rate Enhancement at Constant Temperature',
          difficulty: 'Foundational',
          promptTex: String.raw`A heterogeneous catalyst lowers a reaction's activation energy from $85.0\;\mathrm{kJ\cdot mol^{-1}}$ to $55.0\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$ while keeping the pre-exponential factor $A$ unchanged. By what factor does $k$ increase?`,
          hintTex: String.raw`Take the ratio $\dfrac{k_{\mathrm{cat}}}{k_{\mathrm{uncat}}} = \exp\!\left(\dfrac{E_{a,\mathrm{uncat}} - E_{a,\mathrm{cat}}}{RT}\right)$.`,
          solutionTex: String.raw`$$\dfrac{k_{\mathrm{cat}}}{k_{\mathrm{uncat}}} = \exp\!\left(\dfrac{30000}{8.3145 \times 298.15}\right) = e^{12.10} = 1.8\times 10^5.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Arrhenius Equation',
          formulaTex: String.raw`k = A e^{-E_a/(RT)}, \qquad \ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: 'Always convert Ea to J/mol to match R = 8.3145 J/(mol·K).',
        },
        {
          name: 'Michaelis–Menten Kinetics',
          formulaTex: String.raw`v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}`,
          conditionNote: 'First-order in [S] when [S] << K_M; zero-order (saturated at V_max) when [S] >> K_M.',
        },
      ],
      commonMistakes: [
        'Leaving a reactive intermediate (like N2O2 or ES) in the final derived rate law.',
        'Confusing reaction Δ_r H with activation barrier E_a; catalysts lower E_a (both forward and reverse equally!) and NEVER change Δ_r H, Δ_r G, or K_eq.',
      ],
    },
  ],
};

export default chapter;
