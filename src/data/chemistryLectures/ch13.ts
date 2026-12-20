import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 13,
  title: 'Spontaneous Change: Entropy and Gibbs Energy',
  subtitle:
    'Statistical and thermodynamic entropy, the Second and Third Laws, Helmholtz and Gibbs energies, chemical potential and reaction equilibrium, Maxwell and Gibbs-Helmholtz relations, fugacity, and statistical partition functions.',
  sections: [
    {
      id: 'chem-13-1',
      chapterNumber: 13,
      sectionCode: '13.1',
      title: 'Spontaneity, Boltzmann Entropy, and the Second Law of Thermodynamics',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-7-2', 'chem-7-5', 'chem-12-3'],
      mathConnections: [
        {
          sectionId: '12-4',
          sectionCode: '12.4',
          label: 'Stirling Asymptotics and Microstates',
          context: 'Apply ln N! ≈ N ln N − N to connect Boltzmann multiplicity W to molar entropy of mixing.',
        },
        {
          sectionId: '16-3',
          sectionCode: '16.3',
          label: 'Maximum-Entropy Distributions',
          context: 'Connect microscopic state multiplicity to macroscopic thermodynamic probability and equilibrium.',
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **spontaneous** processes from **exothermic** processes and relate microscopic multiplicity $W$ to entropy via **Boltzmann's equation** $S = k_B \ln W$.`,
        String.raw`Derive the **Clausius definition** $dS = \dfrac{\delta q_{\mathrm{rev}}}{T}$, Carnot engine efficiency $\eta = 1 - \dfrac{T_c}{T_h}$, and the **Clausius inequality** $dS \ge \dfrac{\delta q}{T}$.`,
        String.raw`Evaluate exact entropy changes $\Delta S_{\mathrm{sys}}$, $\Delta S_{\mathrm{surr}}$, and $\Delta S_{\mathrm{univ}}$ for ideal-gas heating, expansion, mixing, and phase transitions.`,
        String.raw`Apply **Trouton's rule** and identify molecular causes (hydrogen bonding and vapor-phase association) of systematic deviations.`,
      ],
      overviewTex: String.raw`The First Law of Thermodynamics conserves total energy ($\Delta U_{\mathrm{univ}} = 0$), yet it places no restriction on the direction of change. Exothermic enthalpy ($\Delta H < 0$) cannot by itself predict spontaneity: ice melts spontaneously at $25^\circ\mathrm{C}$ ($\Delta H > 0$), ammonium nitrate dissolves endothermically in cold packs ($\Delta H > 0$), and two ideal gases mix spontaneously even when $\Delta H = 0$. The unifying physical principle governing directionality is the dispersal of energy and matter across accessible microscopic states, quantified by the state function **entropy** ($S$).`,
      lectureBlocks: [
        {
          id: 'chem-13-1-b1',
          heading: '1. Spontaneous Change and Boltzmann Statistical Entropy',
          bodyTex: String.raw`A **spontaneous process** proceeds naturally in a specified direction without continuous external work once initiated. Spontaneity is strictly a thermodynamic property (governing direction and equilibrium), not a kinetic property (rate): diamond conversion to graphite at $298\;\mathrm{K}$ and $1\;\mathrm{bar}$ is thermodynamically spontaneous yet immeasurably slow due to a high activation barrier.

At the molecular level, a macroscopic thermodynamic state (**macrostate**, specified by $N, V, U$) corresponds to a vast number $W$ of distinct quantum arrangements (**microstates**, specified by molecular positions and quantized energy levels). Under the fundamental postulate of statistical mechanics, every accessible microstate of an isolated system has equal probability. Equilibrium corresponds to the overwhelmingly most probable macrostate (maximum $W$).

Ludwig Boltzmann connected thermodynamic entropy to multiplicity through:
$$S = k_B \ln W, \qquad k_B = \dfrac{R}{N_A} = 1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$$
The logarithm ensures **extensivity** (additivity): two independent subsystems with multiplicities $W_1$ and $W_2$ have combined multiplicity $W_{\mathrm{tot}} = W_1 W_2$, so:
$$S_{\mathrm{tot}} = k_B \ln(W_1 W_2) = k_B \ln W_1 + k_B \ln W_2 = S_1 + S_2$$

Two fundamental consequences follow immediately:
1. **Isothermal Expansion of an Ideal Gas:** Each non-interacting molecule explores volume $V$, so the spatial multiplicity of $N$ molecules scales as $W \propto V^N$. Expanding from $V_1$ to $V_2$ at constant $T$ gives:
$$\Delta S = k_B \ln\!\left(\dfrac{W_2}{W_1}\right) = k_B \ln\!\left(\dfrac{V_2}{V_1}\right)^N = N k_B \ln\!\left(\dfrac{V_2}{V_1}\right) = n R \ln\!\left(\dfrac{V_2}{V_1}\right)$$
2. **Configurational Entropy of Ideal Mixing:** Distributing $N_1$ molecules of species $1$ and $N_2$ molecules of species $2$ across $N = N_1 + N_2$ equivalent lattice or volume cells yields $W_{\mathrm{mix}} = \dfrac{N!}{N_1!\,N_2!}$. Applying **Stirling's approximation** ($\ln N! \approx N\ln N - N$ for $N \gg 1$) gives:
$$\Delta_{\mathrm{mix}} S = k_B \ln\!\left(\dfrac{N!}{N_1!\,N_2!}\right) \approx -k_B \left(N_1 \ln\dfrac{N_1}{N} + N_2 \ln\dfrac{N_2}{N}\right) = -n R \sum_i x_i \ln x_i$$
Because $0 < x_i < 1$, every $\ln x_i$ term is negative and $\Delta_{\mathrm{mix}} S > 0$ for any ideal mixture.

\chemdiagram{entropy-low-high-diagram}`,
        },
        {
          id: 'chem-13-1-b2',
          heading: '2. Thermodynamic Entropy, Carnot Efficiency, and the Clausius Inequality',
          bodyTex: String.raw`Macroscopically, Rudolf Clausius defined the infinitesimal change in entropy from the heat $\delta q_{\mathrm{rev}}$ transferred along a **reversible** path at absolute temperature $T$:
$$dS = \dfrac{\delta q_{\mathrm{rev}}}{T}, \qquad \Delta S = \int_{\mathrm{A}}^{\mathrm{B}} \dfrac{\delta q_{\mathrm{rev}}}{T}$$
Although $\delta q$ is path-dependent, multiplying by the integrating factor $\dfrac{1}{T}$ along a reversible path converts it into the **exact differential** $dS$ of a state function.

For a reversible **Carnot heat engine** operating between a hot thermal reservoir at $T_h$ and a cold reservoir at $T_c$ (two isothermal steps and two reversible adiabatic steps), the ideal-gas volume ratios satisfy $\dfrac{V_2}{V_1} = \dfrac{V_3}{V_4}$, which forces:
$$\dfrac{q_h}{T_h} + \dfrac{q_c}{T_c} = 0 \implies \oint \dfrac{\delta q_{\mathrm{rev}}}{T} = 0$$
The maximum thermodynamic efficiency of any heat engine converting heat into mechanical work is therefore bounded strictly by the Carnot limit:
$$\eta_{\mathrm{Carnot}} = \dfrac{|w_{\mathrm{net}}|}{q_h} = \dfrac{q_h + q_c}{q_h} = 1 - \dfrac{T_c}{T_h}$$
No real engine operating between $T_h$ and $T_c$ can exceed $\eta_{\mathrm{Carnot}}$; irreversible friction or finite-temperature heat flow reduces work output ($|w_{\mathrm{irrev}}| < |w_{\mathrm{rev}}|$) and leaves $\delta q_{\mathrm{irrev}} < \delta q_{\mathrm{rev}}$ for the same state change $dU$. Dividing by $T$ produces the **Clausius inequality**:
$$dS \ge \dfrac{\delta q}{T}$$
where equality holds strictly for reversible processes and strict inequality holds for spontaneous (irreversible) processes. For an isolated system ($\delta q = 0$), this yields the **Second Law of Thermodynamics**:
$$\Delta S_{\mathrm{univ}} = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{surr}} \ge 0$$
- $\Delta S_{\mathrm{univ}} > 0$: spontaneous (irreversible) process in the forward direction.
- $\Delta S_{\mathrm{univ}} = 0$: reversible process at thermodynamic equilibrium.
- $\Delta S_{\mathrm{univ}} < 0$: nonspontaneous in the forward direction (spontaneous in reverse).`,
        },
        {
          id: 'chem-13-1-b3',
          heading: '3. Calculating $\\Delta S$ for Heating, Expansion, Surroundings, and Phase Transitions',
          bodyTex: String.raw`Because $S$ is a state function, $\Delta S_{\mathrm{sys}}$ for any irreversible transition can be computed by devising a **reversible path** connecting the exact same initial and final states.

$$\begin{array}{lll}
\hline
\textbf{Process} & \textbf{Exact Entropy Formula} & \textbf{Conditions} \\
\hline
\text{Constant-}V\text{ heating} & \Delta S = \displaystyle\int_{T_1}^{T_2} \dfrac{n C_{V,m}(T)}{T}\,dT = n C_{V,m}\ln\!\left(\dfrac{T_2}{T_1}\right) & \text{Constant } C_{V,m}\text{, no phase change} \\
\text{Constant-}P\text{ heating} & \Delta S = \displaystyle\int_{T_1}^{T_2} \dfrac{n C_{P,m}(T)}{T}\,dT = n C_{P,m}\ln\!\left(\dfrac{T_2}{T_1}\right) & \text{Constant } C_{P,m}\text{, no phase change} \\
\text{Ideal gas } (T_1,V_1)\to(T_2,V_2) & \Delta S = n C_{V,m}\ln\!\left(\dfrac{T_2}{T_1}\right) + n R\ln\!\left(\dfrac{V_2}{V_1}\right) & \text{Ideal gas, constant } C_{V,m} \\
\text{Ideal gas } (T_1,P_1)\to(T_2,P_2) & \Delta S = n C_{P,m}\ln\!\left(\dfrac{T_2}{T_1}\right) - n R\ln\!\left(\dfrac{P_2}{P_1}\right) & \text{Ideal gas, constant } C_{P,m} \\
\text{Reversible phase change} & \Delta_{\mathrm{trs}} S = \dfrac{\Delta_{\mathrm{trs}} H}{T_{\mathrm{trs}}} & \text{Equilibrium at } T_{\mathrm{trs}}, P_{\mathrm{trs}} \\
\text{Surroundings at constant } T,P & \Delta S_{\mathrm{surr}} = \dfrac{q_{\mathrm{surr}}}{T_{\mathrm{surr}}} = -\dfrac{\Delta H_{\mathrm{sys}}}{T_{\mathrm{surr}}} & \text{Large thermal bath at } T_{\mathrm{surr}} \\
\hline
\end{array}$$

For equilibrium boiling at $1\;\mathrm{atm}$, most non-associated liquids obey **Trouton's rule**:
$$\Delta_{\mathrm{vap}} S^\circ = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T_b} \approx 85\text{ to }88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Because liquids share comparable free volume and gases occupy similar molar volumes at $T_b$, the jump in translational microstates upon vaporization is nearly universal. **Positive deviations** ($\Delta_{\mathrm{vap}} S^\circ > 95\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, such as $\ce{H2O}$ at $109.0\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) arise when liquid-phase hydrogen bonding lowers $S(\mathrm{l})$ before vaporization; **negative deviations** (such as acetic acid at $61\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) arise when hydrogen-bonded dimers persist in the vapor phase, lowering $S(\mathrm{g})$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-1-ex1',
          number: '13.1.1',
          title: String.raw`Universe Entropy of Freezing Supercooled Water at $-10^\circ\mathrm{C}$ via a Reversible Path`,
          promptTex: String.raw`One mole of supercooled liquid water freezes irreversibly to ice at $T_1 = 263.15\;\mathrm{K}$ ($-10^\circ\mathrm{C}$) and $1\;\mathrm{bar}$: $\ce{H2O(l) -> H2O(s)}$. Given $\Delta_{\mathrm{fus}} H^\circ = +6008\;\mathrm{J\cdot mol^{-1}}$ at $T_f = 273.15\;\mathrm{K}$, $C_{P,m}(\mathrm{l}) = 75.3\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, and $C_{P,m}(\mathrm{s}) = 37.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, calculate $\Delta H_{\mathrm{sys}}$, $\Delta S_{\mathrm{sys}}$, $\Delta S_{\mathrm{surr}}$, and $\Delta S_{\mathrm{univ}}$ to prove freezing is spontaneous.`,
          stepsNote: String.raw`Construct a three-step reversible path: warm liquid from $263.15\;\mathrm{K}$ to $273.15\;\mathrm{K}$, freeze reversibly at $273.15\;\mathrm{K}$, and cool ice back to $263.15\;\mathrm{K}$.`,
          solutionTex: String.raw`Because $H$ and $S$ are state functions, $\Delta H_{\mathrm{sys}}$ and $\Delta S_{\mathrm{sys}}$ equal the sum over the three reversible steps:

**Step 1 (Warm liquid from $263.15\;\mathrm{K}$ to $273.15\;\mathrm{K}$):**
$$\Delta H_1 = (75.3\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(10.00\;\mathrm{K}) = +753.0\;\mathrm{J\cdot mol^{-1}}$$
$$\Delta S_1 = 75.3 \ln\!\left(\dfrac{273.15}{263.15}\right) = +2.811\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**Step 2 (Freeze reversibly at $273.15\;\mathrm{K}$):**
$$\Delta H_2 = -\Delta_{\mathrm{fus}} H^\circ = -6008.0\;\mathrm{J\cdot mol^{-1}}$$
$$\Delta S_2 = \dfrac{-6008.0\;\mathrm{J\cdot mol^{-1}}}{273.15\;\mathrm{K}} = -21.995\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**Step 3 (Cool solid ice from $273.15\;\mathrm{K}$ to $263.15\;\mathrm{K}$):**
$$\Delta H_3 = (37.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(-10.00\;\mathrm{K}) = -377.0\;\mathrm{J\cdot mol^{-1}}$$
$$\Delta S_3 = 37.7 \ln\!\left(\dfrac{263.15}{273.15}\right) = -1.408\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**Total System and Universe Changes:**
$$\Delta H_{\mathrm{sys}} = 753.0 - 6008.0 - 377.0 = -5632.0\;\mathrm{J\cdot mol^{-1}}$$
$$\Delta S_{\mathrm{sys}} = 2.811 - 21.995 - 1.408 = -20.59\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
The surroundings absorb $+5632.0\;\mathrm{J\cdot mol^{-1}}$ at $T_{\mathrm{surr}} = 263.15\;\mathrm{K}$:
$$\Delta S_{\mathrm{surr}} = -\dfrac{\Delta H_{\mathrm{sys}}}{T_1} = -\dfrac{-5632.0\;\mathrm{J\cdot mol^{-1}}}{263.15\;\mathrm{K}} = +21.40\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta S_{\mathrm{univ}} = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{surr}} = -20.59 + 21.40 = +0.81\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} > 0$$
Although ordering liquid water into crystalline ice decreases $\Delta S_{\mathrm{sys}}$, exothermic heat dispersal raises the surroundings' entropy by a larger amount, making freezing spontaneous at $-10^\circ\mathrm{C}$.`,
        },
        {
          id: 'chem-13-1-ex2',
          number: '13.1.2',
          title: String.raw`Simultaneous Heating and Compression of an Ideal Diatomic Gas ($\ce{N2}$)`,
          promptTex: String.raw`A $2.00\;\mathrm{mol}$ sample of ideal $\ce{N2(g)}$ ($C_{P,m} = \dfrac{7}{2}R$, $C_{V,m} = \dfrac{5}{2}R$) is heated and compressed from $T_1 = 300\;\mathrm{K}, P_1 = 1.00\;\mathrm{bar}$ to $T_2 = 600\;\mathrm{K}, P_2 = 4.00\;\mathrm{bar}$. Calculate $\Delta S$ using both the $(T, P)$ formula and the $(T, V)$ formula to verify path independence.`,
          stepsNote: String.raw`Use $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ and compute $\dfrac{V_2}{V_1} = \left(\dfrac{T_2}{T_1}\right)\left(\dfrac{P_1}{P_2}\right)$ for the second path.`,
          solutionTex: String.raw`**Method 1: $(T, P)$ Path:**
$$C_{P,m} = \dfrac{7}{2}(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) = 29.101\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta S = n C_{P,m}\ln\!\left(\dfrac{T_2}{T_1}\right) - n R\ln\!\left(\dfrac{P_2}{P_1}\right)$$
$$\Delta S = (2.00)(29.101)\ln(2) - (2.00)(8.3145)\ln(4) = 40.342 - 23.053 = +17.29\;\mathrm{J\cdot K^{-1}}$$

**Method 2: $(T, V)$ Path Verification:**
From the ideal-gas law, $\dfrac{V_2}{V_1} = \left(\dfrac{T_2}{T_1}\right)\left(\dfrac{P_1}{P_2}\right) = (2)\!\left(\dfrac{1}{4}\right) = \dfrac{1}{2}$, and $C_{V,m} = \dfrac{5}{2}R = 20.786\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$:
$$\Delta S = (2.00)(20.786)\ln(2) + (2.00)(8.3145)\ln\!\left(\dfrac{1}{2}\right) = 28.816 - 11.526 = +17.29\;\mathrm{J\cdot K^{-1}}$$
Both paths give the identical state-function change $+17.29\;\mathrm{J\cdot K^{-1}}$. Heating increases thermal energy-level dispersal more than fourfold compression reduces spatial volume, so net $\Delta S > 0$.`,
        },
        {
          id: 'chem-13-1-ex3',
          number: '13.1.3',
          title: String.raw`Statistical Entropy of Mixing Ideal Gases via Stirling's Approximation`,
          promptTex: String.raw`A $1.50\;\mathrm{mol}$ sample of $\ce{N2(g)}$ and a $0.50\;\mathrm{mol}$ sample of $\ce{O2(g)}$, initially at identical temperature and pressure in adjacent chambers, mix isothermally and isobarically when the partition is removed. Calculate $\Delta_{\mathrm{mix}} S$ and verify that $\Delta_{\mathrm{mix}} S > 0$ even though $\Delta_{\mathrm{mix}} H = 0$.`,
          stepsNote: String.raw`Determine the mole fractions $x_{\ce{N2}}$ and $x_{\ce{O2}}$ and substitute into $\Delta_{\mathrm{mix}} S = -n_{\mathrm{tot}} R (x_1 \ln x_1 + x_2 \ln x_2)$.`,
          solutionTex: String.raw`The total amount of gas is $n_{\mathrm{tot}} = 1.50 + 0.50 = 2.00\;\mathrm{mol}$, giving mole fractions:
$$x_{\ce{N2}} = \dfrac{1.50}{2.00} = 0.75, \qquad x_{\ce{O2}} = \dfrac{0.50}{2.00} = 0.25$$
Applying the ideal-mixing entropy formula derived from Boltzmann multiplicity and Stirling's approximation:
$$\Delta_{\mathrm{mix}} S = -n_{\mathrm{tot}} R \left(x_{\ce{N2}} \ln x_{\ce{N2}} + x_{\ce{O2}} \ln x_{\ce{O2}}\right)$$
$$\Delta_{\mathrm{mix}} S = -(2.00)(8.3145)\left[0.75 \ln(0.75) + 0.25 \ln(0.25)\right]$$
$$\Delta_{\mathrm{mix}} S = -16.629\,(-0.21576 - 0.34657) = +9.35\;\mathrm{J\cdot K^{-1}}$$
Because ideal gases have no intermolecular interactions, $\Delta_{\mathrm{mix}} H = 0$ and $\Delta S_{\mathrm{surr}} = 0$, so $\Delta S_{\mathrm{univ}} = +9.35\;\mathrm{J\cdot K^{-1}} > 0$. Mixing is driven purely by the increase in configurational microstates.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-1-pp1',
          number: '13.1.1',
          title: String.raw`Isothermal Mixing of Ideal Gases from Unequal Initial Volumes`,
          difficulty: 'Foundational',
          promptTex: String.raw`A rigid partition separates $1.00\;\mathrm{mol}$ of $\ce{N2(g)}$ in $10.0\;\mathrm{L}$ from $1.00\;\mathrm{mol}$ of $\ce{O2(g)}$ in $30.0\;\mathrm{L}$ at constant $T = 298\;\mathrm{K}$. When the partition is removed, calculate the total entropy change $\Delta S$.`,
          hintTex: String.raw`Because the initial pressures are unequal, compute each gas's independent isothermal expansion into the final volume $V_f = 40.0\;\mathrm{L}$.`,
          solutionTex: String.raw`Each ideal gas expands independently to $V_f = 10.0 + 30.0 = 40.0\;\mathrm{L}$:
$$\Delta S_{\ce{N2}} = (1.00)(8.3145)\ln\!\left(\dfrac{40.0}{10.0}\right) = (8.3145)\ln(4) = +11.53\;\mathrm{J\cdot K^{-1}}$$
$$\Delta S_{\ce{O2}} = (1.00)(8.3145)\ln\!\left(\dfrac{40.0}{30.0}\right) = (8.3145)\ln\!\left(\dfrac{4}{3}\right) = +2.39\;\mathrm{J\cdot K^{-1}}$$
$$\Delta S_{\mathrm{tot}} = 11.53 + 2.39 = +13.92\;\mathrm{J\cdot K^{-1}}$$
Note that $\Delta S_{\mathrm{tot}}$ exceeds the equal-pressure mixing value ($2R\ln 2 = 11.53\;\mathrm{J\cdot K^{-1}}$) because pressure equilibration occurs simultaneously with mixing.`,
        },
        {
          id: 'chem-13-1-pp2',
          number: '13.1.2',
          title: String.raw`Reversible Isothermal Expansion vs. Irreversible Free Expansion into Vacuum`,
          difficulty: 'Standard',
          promptTex: String.raw`One mole of an ideal gas expands isothermally at $300\;\mathrm{K}$ from $5.00\;\mathrm{L}$ to $25.0\;\mathrm{L}$ via two different pathways: (a) reversibly against a matching external pressure, and (b) irreversibly into an evacuated chamber ($P_{\mathrm{ext}} = 0$, $q = 0$, $w = 0$). Compute $\Delta S_{\mathrm{sys}}$, $\Delta S_{\mathrm{surr}}$, and $\Delta S_{\mathrm{univ}}$ for both pathways.`,
          hintTex: String.raw`Remember that $\Delta S_{\mathrm{sys}}$ depends only on the initial and final states, whereas $\Delta S_{\mathrm{surr}} = -\dfrac{q_{\mathrm{sys}}}{T}$ depends on the actual heat exchanged.`,
          solutionTex: String.raw`For both pathways, the initial and final states are identical, so:
$$\Delta S_{\mathrm{sys}} = n R \ln\!\left(\dfrac{V_2}{V_1}\right) = (1.00)(8.3145)\ln\!\left(\dfrac{25.0}{5.00}\right) = (8.3145)\ln(5) = +13.38\;\mathrm{J\cdot K^{-1}}$$

**(a) Reversible Isothermal Path:**
Since $\Delta U = 0$, $q_{\mathrm{rev}} = -w_{\mathrm{rev}} = nRT\ln(5)$, giving:
$$\Delta S_{\mathrm{surr}} = -\dfrac{q_{\mathrm{rev}}}{T} = -n R\ln(5) = -13.38\;\mathrm{J\cdot K^{-1}}$$
$$\Delta S_{\mathrm{univ}} = +13.38 - 13.38 = 0\;\mathrm{J\cdot K^{-1}}\quad\text{(reversible)}$$

**(b) Irreversible Free Expansion ($q = 0$):**
No heat is exchanged with the surroundings, so $\Delta S_{\mathrm{surr}} = 0$, giving:
$$\Delta S_{\mathrm{univ}} = +13.38 + 0 = +13.38\;\mathrm{J\cdot K^{-1}} > 0\quad\text{(spontaneous and irreversible)}$$`,
        },
        {
          id: 'chem-13-1-pp3',
          number: '13.1.3',
          title: String.raw`Thermal Equilibration of Two Copper Blocks and the AM-GM Positivity Proof`,
          difficulty: 'Derivation',
          promptTex: String.raw`Two identical isolated copper blocks, each with constant heat capacity $C = 385\;\mathrm{J\cdot K^{-1}}$, start at $T_1 = 300\;\mathrm{K}$ and $T_2 = 500\;\mathrm{K}$ and are placed in thermal contact until they reach a common final temperature $T_f$. (a) Derive the general expression for $\Delta S_{\mathrm{univ}}$ in terms of $C$, $T_1$, and $T_2$, and prove algebraically that $\Delta S_{\mathrm{univ}} > 0$ whenever $T_1 \ne T_2$. (b) Compute $\Delta S_{\mathrm{univ}}$ numerically.`,
          hintTex: String.raw`Conservation of energy gives $T_f = \dfrac{T_1 + T_2}{2}$. Combine the two logarithms and compare the arithmetic mean $\dfrac{T_1 + T_2}{2}$ with the geometric mean $\sqrt{T_1 T_2}$.`,
          solutionTex: String.raw`**(a) Analytical Proof:**
Because the composite system is isolated, $C(T_f - T_1) + C(T_f - T_2) = 0 \implies T_f = \dfrac{T_1 + T_2}{2}$.
Computing the entropy change of each block:
$$\Delta S_{\mathrm{univ}} = C \ln\!\left(\dfrac{T_f}{T_1}\right) + C \ln\!\left(\dfrac{T_f}{T_2}\right) = C \ln\!\left(\dfrac{T_f^2}{T_1 T_2}\right) = C \ln\!\left(\dfrac{(T_1 + T_2)^2}{4 T_1 T_2}\right)$$
Since $(T_1 - T_2)^2 > 0$ for all $T_1 \ne T_2$:
$$(T_1 + T_2)^2 - 4 T_1 T_2 = (T_1 - T_2)^2 > 0 \implies \dfrac{(T_1 + T_2)^2}{4 T_1 T_2} > 1$$
Therefore $\ln\!\left(\dfrac{(T_1 + T_2)^2}{4 T_1 T_2}\right) > 0$, proving $\Delta S_{\mathrm{univ}} > 0$ universally for spontaneous heat transfer.

**(b) Numerical Value:**
With $T_f = 400\;\mathrm{K}$:
$$\Delta S_{\mathrm{univ}} = (385\;\mathrm{J\cdot K^{-1}})\ln\!\left(\dfrac{400^2}{(300)(500)}\right) = (385)\ln\!\left(\dfrac{16}{15}\right) = +24.85\;\mathrm{J\cdot K^{-1}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Boltzmann Statistical Entropy',
          formulaTex: String.raw`S = k_B \ln W`,
          conditionNote: String.raw`$k_B = \dfrac{R}{N_A} = 1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$; $W$ is the number of accessible microstates.`,
        },
        {
          name: 'Clausius Definition and Inequality',
          formulaTex: String.raw`dS = \dfrac{\delta q_{\mathrm{rev}}}{T}, \qquad dS \ge \dfrac{\delta q}{T}`,
          conditionNote: String.raw`Equality holds for reversible paths; strict inequality holds for spontaneous paths.`,
        },
        {
          name: 'Ideal-Gas Entropy Change',
          formulaTex: String.raw`\Delta S = n C_{V,m}\ln\!\left(\dfrac{T_2}{T_1}\right) + n R\ln\!\left(\dfrac{V_2}{V_1}\right) = n C_{P,m}\ln\!\left(\dfrac{T_2}{T_1}\right) - n R\ln\!\left(\dfrac{P_2}{P_1}\right)`,
          conditionNote: String.raw`Valid for an ideal gas with constant heat capacities ($C_{P,m} - C_{V,m} = R$).`,
        },
        {
          name: 'Ideal Entropy of Mixing',
          formulaTex: String.raw`\Delta_{\mathrm{mix}} S = -n_{\mathrm{tot}} R \sum_i x_i \ln x_i`,
          conditionNote: String.raw`Applies to mixing ideal gases or ideal liquid solutions at constant $T$ and $P$.`,
        },
        {
          name: 'Second Law at Constant $T, P$',
          formulaTex: String.raw`\Delta S_{\mathrm{univ}} = \Delta S_{\mathrm{sys}} + \Delta S_{\mathrm{surr}} = \Delta S_{\mathrm{sys}} - \dfrac{\Delta H_{\mathrm{sys}}}{T} \ge 0`,
          conditionNote: String.raw`Surroundings act as a constant-temperature thermal reservoir at $T$.`,
        },
      ],
      commonMistakes: [
        String.raw`Testing spontaneity using $\Delta S_{\mathrm{sys}} > 0$ alone without adding $\Delta S_{\mathrm{surr}} = -\dfrac{\Delta H_{\mathrm{sys}}}{T}$.`,
        String.raw`Substituting irreversible heat $q_{\mathrm{irrev}}$ (such as $q = 0$ in free expansion) into $\Delta S_{\mathrm{sys}} = \int \dfrac{\delta q_{\mathrm{rev}}}{T}$ instead of constructing a reversible path between the same states.`,
        String.raw`Using degrees Celsius instead of absolute Kelvin ($T/\mathrm{K}$) inside $\dfrac{T_2}{T_1}$ or $\dfrac{\Delta H}{T}$.`,
      ],
    },
    {
      id: 'chem-13-2',
      chapterNumber: 13,
      sectionCode: '13.2',
      title: 'Gibbs and Helmholtz Energies, Maximum Work, and Spontaneity Crossovers',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-1'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy and Equilibrium Well',
          context: 'Visualize G(ξ) reaction-extent curves and temperature-driven ΔG°(T) spontaneity crossovers.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Partial Derivatives, Total Differentials, and Maxwell Relations',
          context: 'Relate thermodynamic potentials U, H, A, and G via Legendre transforms and exact differentials.',
        },
      ],
      learningObjectives: [
        String.raw`Transform the Second Law into pure system potentials: **Helmholtz energy** $A = U - TS$ at constant $(T, V)$ and **Gibbs energy** $G = H - TS$ at constant $(T, P)$.`,
        String.raw`Prove that $-\Delta A_{T,V} = w_{\max,\mathrm{tot}}$ and $-\Delta G_{T,P} = w_{\max,\text{non-}PV}$ (maximum electrical, chemical, or osmotic work).`,
        String.raw`Classify the four $(\Delta H, \Delta S)$ sign quadrants and calculate spontaneity crossover temperatures $T_{\mathrm{cross}} = \dfrac{\Delta H^\circ}{\Delta S^\circ}$.`,
        String.raw`Compute standard reaction Gibbs energies $\Delta_{\mathrm{r}} G^\circ$ from both $\Delta_f G^\circ$ tables and $\Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ$, including biochemical $\Delta_{\mathrm{r}} G^{\circ\prime}$ conventions.`,
      ],
      overviewTex: String.raw`Evaluating $\Delta S_{\mathrm{univ}}$ directly requires tracking heat flow into the surroundings for every chemical process. By introducing two composite system state functions, the **Helmholtz energy** $A = U - TS$ (for constant $T, V$) and the **Gibbs energy** $G = H - TS$ (for constant $T, P$), the Second Law reduces to a local criterion involving only properties of the chemical system itself: $\Delta G_{T,P} \le 0$. Beyond predicting direction, $-\Delta G_{T,P}$ sets the exact thermodynamic ceiling on useful non-expansion work extractable from fuel cells, batteries, and biological metabolism.`,
      lectureBlocks: [
        {
          id: 'chem-13-2-b1',
          heading: '1. Helmholtz ($A$) and Gibbs ($G$) Energies and Maximum Useful Work',
          bodyTex: String.raw`Combining the First Law ($dU = \delta q + \delta w$) with the Clausius inequality ($\delta q \le T\,dS$) gives the master inequality for any process in a closed system:
$$dU - T\,dS \le \delta w$$
We specialize this inequality to the two standard laboratory constraints:

1. **Constant $T$ and $V$ (Helmholtz Energy $A \equiv U - TS$):** At constant $T$, $dA = dU - T\,dS \le \delta w$. Since no $P$-$V$ expansion work occurs at constant $V$, if no non-$PV$ work is done ($\delta w = 0$), spontaneity requires:
$$\Delta A_{T,V} \le 0$$
When reversible work is extracted, $\Delta A_{T,V} = w_{\mathrm{rev}}$, so the maximum total work obtainable at constant $T$ and $V$ is $w_{\max,\mathrm{tot}} = -\Delta A_{T,V}$.

2. **Constant $T$ and $P$ (Gibbs Energy $G \equiv H - TS = U + PV - TS$):** Splitting total work into mechanical expansion work ($\delta w_{PV} = -P\,dV$) and **non-expansion work** ($\delta w_{\text{non-}PV}$, such as electrical or shaft work):
$$dU + P\,dV - T\,dS \le \delta w_{\text{non-}PV} \implies dG_{T,P} \le \delta w_{\text{non-}PV}$$
When only $P$-$V$ work is permitted ($\delta w_{\text{non-}PV} = 0$), dividing by $-T$ confirms $\Delta G_{T,P} = -T\Delta S_{\mathrm{univ}}$, establishing the central chemical spontaneity criterion:
$$\Delta G_{T,P} = \Delta H - T\Delta S \begin{cases} < 0 & \text{spontaneous (exergonic)} \\ = 0 & \text{thermodynamic equilibrium} \\ > 0 & \text{nonspontaneous (endergonic)} \end{cases}$$
When reversible electrical or chemical work is extracted at constant $T$ and $P$, the maximum useful non-expansion work equals:
$$|w_{\max,\text{non-}PV}| = -\Delta G_{T,P}$$
Consequently, an electrochemical fuel cell is not restricted by Carnot heat-engine efficiency $\left(1 - \dfrac{T_c}{T_h}\right)$; its ideal thermodynamic efficiency relative to combustion enthalpy is $\eta_{\mathrm{rev}} = \dfrac{\Delta_{\mathrm{r}} G^\circ}{\Delta_{\mathrm{r}} H^\circ}$.`,
        },
        {
          id: 'chem-13-2-b2',
          heading: '2. Four $(\\Delta H, \\Delta S)$ Sign Quadrants and Spontaneity Crossover Temperatures',
          bodyTex: String.raw`In $\Delta G = \Delta H - T\Delta S$, the enthalpic term $\Delta H$ favors exothermic bond strengthening ($\Delta H < 0$), while the entropic term $-T\Delta S$ favors molecular dispersal ($\Delta S > 0$) with a weight that grows linearly with absolute temperature $T$.

$$\begin{array}{ccll}
\hline
\Delta H & \Delta S & \textbf{Spontaneity of } \Delta G = \Delta H - T\Delta S & \textbf{Representative Process} \\
\hline
- & + & \text{Spontaneous } (\Delta G < 0) \text{ at all } T & 2\ce{H2O2(l) -> 2H2O(l) + O2(g)} \\
+ & - & \text{Nonspontaneous } (\Delta G > 0) \text{ at all } T & 3\ce{O2(g) -> 2O3(g)} \\
- & - & \text{Spontaneous below } T_{\mathrm{cross}} = \dfrac{\Delta H}{\Delta S} \text{ (enthalpy-driven)} & \ce{N2(g) + 3H2(g) -> 2NH3(g)} \\
+ & + & \text{Spontaneous above } T_{\mathrm{cross}} = \dfrac{\Delta H}{\Delta S} \text{ (entropy-driven)} & \ce{CaCO3(s) -> CaO(s) + CO2(g)} \\
\hline
\end{array}$$

Whenever $\Delta H$ and $\Delta S$ share the same sign, spontaneity switches direction at the **crossover temperature** where $\Delta G(T_{\mathrm{cross}}) = 0$. In the **Ellingham approximation** (assuming $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$ remain nearly constant over the temperature interval because $\Delta_{\mathrm{r}} C_P^\circ$ is small):
$$T_{\mathrm{cross}} \approx \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ}$$
In extractive metallurgy, plotting $\Delta_{\mathrm{r}} G^\circ(T)$ vs. $T$ for metal-oxide formation yields an **Ellingham diagram**: straight lines with slope $-\Delta_{\mathrm{r}} S^\circ > 0$ (since gas $\ce{O2}$ is consumed). Because $\ce{2C(s) + O2(g) -> 2CO(g)}$ produces a net mole of gas ($\Delta_{\mathrm{r}} S^\circ > 0$), its line slopes **downward**, intersecting and undercutting virtually every metal-oxide line above a critical smelting temperature and enabling carbon reduction of ores such as $\ce{Fe2O3}$.`,
        },
        {
          id: 'chem-13-2-b3',
          heading: '3. Standard Gibbs Energies of Formation ($\\Delta_f G^\\circ$) and Biochemical Standard States',
          bodyTex: String.raw`The **standard Gibbs energy of formation** $\Delta_f G^\circ$ is the reaction Gibbs energy for forming $1\;\mathrm{mol}$ of a compound from its constituent elements in their thermodynamic reference states at $P^\circ = 1\;\mathrm{bar}$ and specified $T$ (usually $298.15\;\mathrm{K}$). By definition, $\Delta_f G^\circ = 0$ for every element in its reference state (such as $\ce{O2(g)}$, $\ce{N2(g)}$, $\ce{C(graphite)}$, and $\ce{Br2(l)}$).

Because $G$ is a state function, $\Delta_{\mathrm{r}} G^\circ$ can be calculated by two independent, mutually consistent routes:
$$\Delta_{\mathrm{r}} G^\circ = \sum_p \nu_p \Delta_f G^\circ(\text{prod}) - \sum_r \nu_r \Delta_f G^\circ(\text{react}) = \Delta_{\mathrm{r}} H^\circ - T \Delta_{\mathrm{r}} S^\circ$$
The first route applies directly at the tabulated temperature ($298.15\;\mathrm{K}$), whereas the second route also allows estimating $\Delta_{\mathrm{r}} G^\circ(T)$ at elevated or reduced temperatures.

In **biochemistry**, the chemical standard state $[\ce{H+}] = 1\;\mathrm{M}$ ($\mathrm{pH} = 0$) is unphysiological. Biochemists define the **transformed standard state** $\Delta_{\mathrm{r}} G^{\circ\prime}$ at $\mathrm{pH} = 7.0$ ($[\ce{H+}] = 10^{-7}\;\mathrm{M}$) and $a_{\ce{H2O}} = 1$. For a reaction producing $\nu_{\ce{H+}}$ moles of protons at $298.15\;\mathrm{K}$:
$$\Delta_{\mathrm{r}} G^{\circ\prime} = \Delta_{\mathrm{r}} G^\circ + \nu_{\ce{H+}} R T \ln(10^{-7}) = \Delta_{\mathrm{r}} G^\circ - (39.96\;\mathrm{kJ\cdot mol^{-1}})\,\nu_{\ce{H+}}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-2-ex1',
          number: '13.2.1',
          title: String.raw`Decomposition Temperature of Limestone ($\ce{CaCO3}$)`,
          promptTex: String.raw`For industrial lime calcination, $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +178.3\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = +160.4\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. (a) Compute $\Delta_{\mathrm{r}} G^\circ$ at $298.15\;\mathrm{K}$. (b) Estimate the minimum kiln temperature (in $\mathrm{K}$ and $^\circ\mathrm{C}$) at which the equilibrium $\ce{CO2}$ pressure reaches $1\;\mathrm{bar}$ ($\Delta_{\mathrm{r}} G^\circ = 0$).`,
          stepsNote: String.raw`Convert $\Delta_{\mathrm{r}} S^\circ$ into $\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$ before multiplying by $T$ or dividing $\Delta_{\mathrm{r}} H^\circ$.`,
          solutionTex: String.raw`**(a) Standard Gibbs Energy at $298.15\;\mathrm{K}$:**
Converting $\Delta_{\mathrm{r}} S^\circ = +0.1604\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$:
$$\Delta_{\mathrm{r}} G^\circ(298.15\;\mathrm{K}) = 178.3 - (298.15)(0.1604) = 178.3 - 47.82 = +130.5\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\Delta_{\mathrm{r}} G^\circ > 0$, limestone is stable against decomposition at room temperature.

**(b) Crossover Decomposition Temperature:**
Both $\Delta_{\mathrm{r}} H^\circ > 0$ and $\Delta_{\mathrm{r}} S^\circ > 0$, so the reaction becomes spontaneous above $T_{\mathrm{decomp}}$:
$$T_{\mathrm{decomp}} \approx \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ} = \dfrac{178.3\;\mathrm{kJ\cdot mol^{-1}}}{0.1604\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}} = 1112\;\mathrm{K} = 838^\circ\mathrm{C}$$
Industrial lime kilns operate around $900\text{ to }1000^\circ\mathrm{C}$ to maintain $P_{\ce{CO2}} > 1\;\mathrm{bar}$ and drive rapid decomposition.`,
        },
        {
          id: 'chem-13-2-ex2',
          number: '13.2.2',
          title: String.raw`Maximum Electrical Work and Efficiency of a Hydrogen-Oxygen Fuel Cell`,
          promptTex: String.raw`A polymer-electrolyte fuel cell oxidizes hydrogen to liquid water at $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$: $\ce{H2(g) + \dfrac{1}{2} O2(g) -> H2O(l)}$. Given $\Delta_f H^\circ(\ce{H2O(l)}) = -285.83\;\mathrm{kJ\cdot mol^{-1}}$ and standard molar entropies $S^\circ(\ce{H2O(l)}) = 69.91$, $S^\circ(\ce{H2(g)}) = 130.68$, and $S^\circ(\ce{O2(g)}) = 205.14\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$: (a) find $\Delta_{\mathrm{r}} G^\circ$ and the maximum electrical work per mole of $\ce{H2}$; (b) calculate the ideal fuel-cell efficiency $\eta_{\mathrm{rev}}$ and standard cell voltage $E^\circ$ ($n_e = 2$, $F = 96485\;\mathrm{C\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Use $\Delta_{\mathrm{r}} G^\circ = \Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ$ and equate $-\Delta_{\mathrm{r}} G^\circ = n_e F E^\circ$.`,
          solutionTex: String.raw`**(a) Reaction Entropy, Gibbs Energy, and Maximum Electrical Work:**
$$\Delta_{\mathrm{r}} S^\circ = 69.91 - \left[130.68 + \dfrac{1}{2}(205.14)\right] = 69.91 - 233.25 = -163.34\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta_{\mathrm{r}} G^\circ = -285.83\;\mathrm{kJ\cdot mol^{-1}} - (298.15\;\mathrm{K})(-0.16334\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}) = -285.83 + 48.70 = -237.13\;\mathrm{kJ\cdot mol^{-1}}$$
The maximum non-expansion (electrical) work extractable per mole of $\ce{H2}$ is $w_{\max,\mathrm{elec}} = -\Delta_{\mathrm{r}} G^\circ = 237.13\;\mathrm{kJ\cdot mol^{-1}}$. The remaining $48.70\;\mathrm{kJ\cdot mol^{-1}}$ ($-T\Delta_{\mathrm{r}} S^\circ$) must be rejected as reversible heat to compensate for the entropy drop of converting $1.5\;\mathrm{mol}$ of gas into liquid water.

**(b) Thermodynamic Efficiency and Standard Voltage:**
$$\eta_{\mathrm{rev}} = \dfrac{\Delta_{\mathrm{r}} G^\circ}{\Delta_{\mathrm{r}} H^\circ} \times 100\% = \dfrac{-237.13}{-285.83} \times 100\% = 82.96\%$$
$$E^\circ = \dfrac{-\Delta_{\mathrm{r}} G^\circ}{n_e F} = \dfrac{237130\;\mathrm{J\cdot mol^{-1}}}{(2)(96485\;\mathrm{C\cdot mol^{-1}})} = 1.229\;\mathrm{V}$$`,
        },
        {
          id: 'chem-13-2-ex3',
          number: '13.2.3',
          title: String.raw`Cross-Checking $\Delta_{\mathrm{r}} G^\circ$ for Methane Combustion by Two Routes`,
          promptTex: String.raw`For $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)}$ at $298.15\;\mathrm{K}$, use the tabulated data below to compute $\Delta_{\mathrm{r}} G^\circ$ both from $\Delta_f G^\circ$ directly and from $\Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ$:
$$\begin{array}{lccc}
\hline
\textbf{Species} & \Delta_f H^\circ\;(\mathrm{kJ\cdot mol^{-1}}) & \Delta_f G^\circ\;(\mathrm{kJ\cdot mol^{-1}}) & S^\circ\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) \\
\hline
\ce{CH4(g)} & -74.81 & -50.72 & 186.26 \\
\ce{O2(g)} & 0 & 0 & 205.14 \\
\ce{CO2(g)} & -393.51 & -394.36 & 213.74 \\
\ce{H2O(l)} & -285.83 & -237.13 & 69.91 \\
\hline
\end{array}$$`,
          stepsNote: String.raw`Remember that $S^\circ(\ce{O2(g)}) \ne 0$ even though $\Delta_f H^\circ(\ce{O2(g)}) = \Delta_f G^\circ(\ce{O2(g)}) = 0$.`,
          solutionTex: String.raw`**Route 1 (Direct from $\Delta_f G^\circ$):**
$$\Delta_{\mathrm{r}} G^\circ = \left[-394.36 + 2(-237.13)\right] - \left[-50.72 + 2(0)\right] = -868.62 + 50.72 = -817.90\;\mathrm{kJ\cdot mol^{-1}}$$

**Route 2 (Via $\Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ$):**
$$\Delta_{\mathrm{r}} H^\circ = \left[-393.51 + 2(-285.83)\right] - \left[-74.81 + 0\right] = -965.17 + 74.81 = -890.36\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} S^\circ = \left[213.74 + 2(69.91)\right] - \left[186.26 + 2(205.14)\right] = 353.56 - 596.54 = -242.98\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta_{\mathrm{r}} G^\circ = -890.36 - (298.15)(-0.24298) = -890.36 + 72.44 = -817.92\;\mathrm{kJ\cdot mol^{-1}}$$
Both routes agree to within $0.02\;\mathrm{kJ\cdot mol^{-1}}$ (experimental rounding precision of the reference tables).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-2-pp1',
          number: '13.2.1',
          title: String.raw`Sign Quadrant and Crossover Temperature of Ammonia Synthesis`,
          difficulty: 'Foundational',
          promptTex: String.raw`For the Haber synthesis $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, $\Delta_{\mathrm{r}} H^\circ = -92.22\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = -198.75\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. (a) Identify the $(\Delta H, \Delta S)$ quadrant and compute $\Delta_{\mathrm{r}} G^\circ$ at $298.15\;\mathrm{K}$. (b) Estimate the crossover temperature $T_{\mathrm{cross}}$ above which $\Delta_{\mathrm{r}} G^\circ > 0$.`,
          hintTex: String.raw`Convert $\Delta_{\mathrm{r}} S^\circ$ to $-0.19875\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$ and solve $\Delta_{\mathrm{r}} H^\circ - T_{\mathrm{cross}}\Delta_{\mathrm{r}} S^\circ = 0$.`,
          solutionTex: String.raw`**(a) Quadrant and $\Delta_{\mathrm{r}} G^\circ(298.15\;\mathrm{K})$:**
Both $\Delta_{\mathrm{r}} H^\circ < 0$ and $\Delta_{\mathrm{r}} S^\circ < 0$ (enthalpy-driven, spontaneous at low $T$):
$$\Delta_{\mathrm{r}} G^\circ(298.15\;\mathrm{K}) = -92.22 - (298.15)(-0.19875) = -92.22 + 59.26 = -32.96\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Crossover Temperature:**
$$T_{\mathrm{cross}} \approx \dfrac{-92.22\;\mathrm{kJ\cdot mol^{-1}}}{-0.19875\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}} = 464.0\;\mathrm{K} = 190.8^\circ\mathrm{C}$$
Above $464\;\mathrm{K}$, standard-state ammonia synthesis is nonspontaneous; industrial reactors compensate for the high temperatures needed for catalyst kinetics ($\sim 700\;\mathrm{K}$) by operating at $150\text{ to }300\;\mathrm{bar}$.`,
        },
        {
          id: 'chem-13-2-pp2',
          number: '13.2.2',
          title: String.raw`Relating $\Delta_{\mathrm{r}} G^\circ$ and $\Delta_{\mathrm{r}} A^\circ$ for Gas-Phase Reactions`,
          difficulty: 'Standard',
          promptTex: String.raw`Starting from $G = H - TS$ and $A = U - TS$, prove that for an isothermal reaction involving ideal gases, $\Delta_{\mathrm{r}} G^\circ - \Delta_{\mathrm{r}} A^\circ = \Delta\nu_{\mathrm{gas}} R T$. Then compute $\Delta_{\mathrm{r}} A^\circ$ at $298.15\;\mathrm{K}$ for $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, given $\Delta_{\mathrm{r}} G^\circ = -32.96\;\mathrm{kJ\cdot mol^{-1}}$.`,
          hintTex: String.raw`Subtract the definitions of $G$ and $A$ to express $G - A$ in terms of $PV$, then apply $PV = n_{\mathrm{gas}} RT$.`,
          solutionTex: String.raw`Subtracting $A = U - TS$ from $G = U + PV - TS$ yields $G - A = PV$. For an isothermal chemical reaction in which ideal-gas volumes dominate over condensed-phase volumes:
$$\Delta_{\mathrm{r}} G^\circ - \Delta_{\mathrm{r}} A^\circ = \Delta(PV) = \Delta\nu_{\mathrm{gas}} R T$$
For $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, $\Delta\nu_{\mathrm{gas}} = 2 - (1 + 3) = -2$:
$$\Delta\nu_{\mathrm{gas}} R T = (-2)(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K}) = -4.958\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} A^\circ = \Delta_{\mathrm{r}} G^\circ - \Delta\nu_{\mathrm{gas}} R T = -32.96 - (-4.96) = -28.00\;\mathrm{kJ\cdot mol^{-1}}$$
Here $-\Delta_{\mathrm{r}} G^\circ > -\Delta_{\mathrm{r}} A^\circ$ because the atmosphere does $+4.96\;\mathrm{kJ\cdot mol^{-1}}$ of compression work on the contracting gas volume, supplementing the maximum non-$PV$ work.`,
        },
        {
          id: 'chem-13-2-pp3',
          number: '13.2.3',
          title: String.raw`Deriving the Maximum Non-Expansion Work Theorem from the First and Second Laws`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a closed chemical system held at constant temperature $T$ and constant external pressure $P$ that performs both $P$-$V$ work ($w_{PV} = -P\Delta V$) and useful electrical work ($w_{\mathrm{elec}}$). Starting from $\Delta U = q + w_{PV} + w_{\mathrm{elec}}$ and the Clausius inequality $q \le T\Delta S$, prove that $-w_{\mathrm{elec}} \le -\Delta G_{T,P}$ and state the condition under which equality is achieved.`,
          hintTex: String.raw`Isolate $w_{\mathrm{elec}}$ from the First Law, substitute $q \le T\Delta S$, and identify $\Delta U + P\Delta V - T\Delta S$.`,
          solutionTex: String.raw`From the First Law at constant $P$:
$$q = \Delta U - w_{PV} - w_{\mathrm{elec}} = \Delta U + P\Delta V - w_{\mathrm{elec}} = \Delta H - w_{\mathrm{elec}}$$
Substituting this expression into the Clausius inequality $q \le T\Delta S$ at constant $T$:
$$\Delta H - w_{\mathrm{elec}} \le T\Delta S \implies \Delta H - T\Delta S \le w_{\mathrm{elec}}$$
Since $\Delta G_{T,P} = \Delta H - T\Delta S$, we obtain:
$$\Delta G_{T,P} \le w_{\mathrm{elec}} \iff -w_{\mathrm{elec}} \le -\Delta G_{T,P}$$
Because $-w_{\mathrm{elec}}$ is the electrical work output delivered by the system to the external circuit, the output never exceeds $-\Delta G_{T,P}$. Equality ($-w_{\mathrm{elec},\max} = -\Delta G_{T,P}$) holds if and only if the process is operated **reversibly** (for an electrochemical cell, at infinitesimally small current near open-circuit potential).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Helmholtz and Gibbs Energies',
          formulaTex: String.raw`A = U - TS, \qquad G = H - TS`,
          conditionNote: String.raw`$\Delta A_{T,V} \le 0$ and $\Delta G_{T,P} \le 0$ for spontaneous change without non-$PV$ work.`,
        },
        {
          name: 'Maximum Useful Work',
          formulaTex: String.raw`|w_{\max,\mathrm{tot}}| = -\Delta A_{T,V}, \qquad |w_{\max,\text{non-}PV}| = -\Delta G_{T,P}`,
          conditionNote: String.raw`Achieved along reversible constant-$(T,V)$ or constant-$(T,P)$ pathways.`,
        },
        {
          name: 'Crossover Temperature',
          formulaTex: String.raw`T_{\mathrm{cross}} \approx \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ}`,
          conditionNote: String.raw`Applies when $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$ have the same sign (constant-$\Delta H^\circ, \Delta S^\circ$ approximation).`,
        },
        {
          name: 'Standard Reaction Gibbs Energy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G^\circ = \sum_p \nu_p \Delta_f G^\circ(\text{prod}) - \sum_r \nu_r \Delta_f G^\circ(\text{react}) = \Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ`,
          conditionNote: String.raw`$\Delta_f G^\circ = 0$ for elements in their reference states at $1\;\mathrm{bar}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting the $10^3$ unit conversion between $\Delta H$ ($\mathrm{kJ\cdot mol^{-1}}$) and $\Delta S$ ($\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) when evaluating $\Delta G = \Delta H - T\Delta S$ or $T_{\mathrm{cross}} = \dfrac{\Delta H}{\Delta S}$.`,
        String.raw`Assuming $\Delta G < 0$ implies a fast reaction; Gibbs energy determines thermodynamic spontaneity and equilibrium position, whereas kinetics is governed by activation barrier $\Delta^\ddagger G^\circ$.`,
        String.raw`Computing $T_{\mathrm{cross}} = \dfrac{\Delta H^\circ}{\Delta S^\circ}$ when $\Delta H^\circ$ and $\Delta S^\circ$ have opposite signs (which yields an unphysical negative Kelvin temperature because no crossover exists).`,
      ],
    },
    {
      id: 'chem-13-3',
      chapterNumber: 13,
      sectionCode: '13.3',
      title: 'Chemical Potential, Reaction Extent $\\xi$, and the Equilibrium Bridge $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K$',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-2'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy and Equilibrium Well',
          context: 'Locate the exact minimum of G(ξ) where Δ_r G = 0 and Q = K_eq.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Multivariable Chain Rule and Implicit Differentiation',
          context: 'Differentiate total Gibbs energy G(T, P, n_1, ..., n_k) with respect to reaction extent ξ.',
        },
      ],
      learningObjectives: [
        String.raw`Define **chemical potential** $\mu_i = \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\ne i}}$ and assign dimensionless **activities** $a_i$ for ideal gases, dilute solutes, and pure condensed phases.`,
        String.raw`Derive $\Delta_{\mathrm{r}} G \equiv \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ and explain why entropy of mixing places the minimum of $G(\xi)$ strictly between pure reactants and pure products.`,
        String.raw`Apply $\Delta_{\mathrm{r}} G^\circ = -RT\ln K$ to interconvert standard Gibbs energies and thermodynamic equilibrium constants $K$.`,
        String.raw`Couple endergonic and exergonic reactions quantitatively via $\Delta_{\mathrm{r}} G^\circ_{\mathrm{net}} = \Delta_{\mathrm{r}} G^\circ_1 + \Delta_{\mathrm{r}} G^\circ_2 \iff K_{\mathrm{net}} = K_1 K_2$.`,
      ],
      overviewTex: String.raw`A real chemical reaction rarely begins or remains at standard-state unit activities ($Q = 1$). As reactants convert into products, the composition-dependent **chemical potentials** $\mu_i$ shift continuously, causing the slope of the total Gibbs energy curve $G(\xi)$ to decrease until it flattens to zero at equilibrium ($\Delta_{\mathrm{r}} G = 0$, $Q = K$). The resulting relation $\Delta_{\mathrm{r}} G^\circ = -RT\ln K$ unifies gas-phase, acid-base, solubility, coordination, and electrochemical equilibria under one thermodynamic law.`,
      lectureBlocks: [
        {
          id: 'chem-13-3-b1',
          heading: '1. Chemical Potential $\\mu_i$ and Standard-State Activity Definitions',
          bodyTex: String.raw`In an open or reacting multicomponent mixture at constant $T$ and $P$, the **chemical potential** $\mu_i$ of species $i$ is its partial molar Gibbs energy:
$$\mu_i \equiv \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\ne i}}, \qquad dG_{T,P} = \sum_i \mu_i\,dn_i$$
For an ideal gas at partial pressure $P_i$, integrating $\left(\dfrac{\partial \mu_i}{\partial P_i}\right)_T = V_{m,i} = \dfrac{RT}{P_i}$ from the standard pressure $P^\circ = 1\;\mathrm{bar}$ gives:
$$\mu_i(T, P_i) = \mu_i^\circ(T) + R T \ln\!\left(\dfrac{P_i}{P^\circ}\right)$$
Generalizing this logarithmic form to all phases introduces the dimensionless **activity** $a_i$:
$$\mu_i = \mu_i^\circ(T) + R T \ln a_i$$

$$\begin{array}{lll}
\hline
\textbf{Phase / Species} & \textbf{Standard State } (a_i = 1) & \textbf{Activity Expression } a_i \\
\hline
\text{Ideal gas} & P^\circ = 1\;\mathrm{bar} & a_i = \dfrac{P_i}{P^\circ} \\
\text{Real gas} & \text{Hypothetical ideal gas at } 1\;\mathrm{bar} & a_i = \dfrac{f_i}{P^\circ} = \dfrac{\phi_i P_i}{P^\circ} \\
\text{Dilute solute} & c^\circ = 1\;\mathrm{mol\cdot L^{-1}}\;\text{(or } m^\circ = 1\;\mathrm{mol\cdot kg^{-1}}\text{)} & a_i \approx \dfrac{[\ce{X}_i]}{c^\circ}\;\text{(exact: }\gamma_i \dfrac{m_i}{m^\circ}\text{)} \\
\text{Pure solid or liquid} & \text{Pure phase at } 1\;\mathrm{bar} & a_i = 1\;\text{(at moderate } P\text{)} \\
\hline
\end{array}$$
Because every activity $a_i$ is strictly dimensionless, the argument of $\ln Q$ and $\ln K$ is always unitless.`,
        },
        {
          id: 'chem-13-3-b2',
          heading: '2. Reaction Extent $\\xi$, the Gibbs Energy Well $G(\\xi)$, and $\\Delta_{\\mathrm{r}} G^\\circ = -RT\\ln K$',
          bodyTex: String.raw`For a balanced reaction $0 = \sum_i \nu_i \ce{X}_i$ (with stoichiometric numbers $\nu_i > 0$ for products and $\nu_i < 0$ for reactants), define the **extent of reaction** $\xi$ (in $\mathrm{mol}$) such that $dn_i = \nu_i\,d\xi$. The **reaction Gibbs energy** $\Delta_{\mathrm{r}} G$ is the instantaneous slope of total Gibbs energy with respect to extent $\xi$:
$$\Delta_{\mathrm{r}} G \equiv \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \sum_i \nu_i \mu_i = \sum_i \nu_i \mu_i^\circ + R T \sum_i \nu_i \ln a_i = \Delta_{\mathrm{r}} G^\circ + R T \ln Q$$
where $Q = \prod_i a_i^{\nu_i}$ is the dimensionless **reaction quotient**.

- When $\Delta_{\mathrm{r}} G < 0$ ($Q < K$), $G(\xi)$ slopes downward to the right and the reaction proceeds **forward**.
- When $\Delta_{\mathrm{r}} G > 0$ ($Q > K$), $G(\xi)$ slopes upward to the right and the reaction proceeds **in reverse**.
- As $\xi \to 0^+$ (pure reactants), $Q \to 0^+$ and $\ln Q \to -\infty$; as $\xi \to \xi_{\max}^-$ (pure products), $Q \to +\infty$ and $\ln Q \to +\infty$. Thus **mixing entropy always pulls the minimum of $G(\xi)$ strictly inside the interval $0 < \xi_{\mathrm{eq}} < \xi_{\max}$**: no homogeneous reaction proceeds to exactly $100\%$ completion.

At the bottom of the Gibbs well, $\Delta_{\mathrm{r}} G = 0$ and $Q = K$, yielding the fundamental thermodynamic-equilibrium bridge:
$$\Delta_{\mathrm{r}} G^\circ = -R T \ln K \iff K = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T}\right)$$
At $298.15\;\mathrm{K}$, $RT\ln(10) = (2.4790\;\mathrm{kJ\cdot mol^{-1}})(2.3026) = 5.708\;\mathrm{kJ\cdot mol^{-1}}$, so every $5.71\;\mathrm{kJ\cdot mol^{-1}}$ drop in $\Delta_{\mathrm{r}} G^\circ$ multiplies $K$ by a factor of $10$. Furthermore, combining the two equations gives the compact off-equilibrium relation:
$$\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q}{K}\right)$$`,
        },
        {
          id: 'chem-13-3-b3',
          heading: '3. Reaction Coupling and Standard-State Conversion Between $K_p$ and $K_c$',
          bodyTex: String.raw`When two chemical reactions share a common intermediate (such as $\ce{P_i}$ in cellular metabolism or $\ce{CO}$ in metallurgical smelting), adding the chemical equations adds their standard Gibbs energies and **multiplies** their equilibrium constants:
$$\Delta_{\mathrm{r}} G^\circ_{\mathrm{net}} = \Delta_{\mathrm{r}} G^\circ_1 + \Delta_{\mathrm{r}} G^\circ_2 \iff K_{\mathrm{net}} = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ_1 + \Delta_{\mathrm{r}} G^\circ_2}{RT}\right) = K_1 K_2$$
This explains how living cells drive thermodynamically uphill biosyntheses ($\Delta_{\mathrm{r}} G^{\circ\prime}_1 > 0$) by enzymatically coupling them to exergonic $\ce{ATP}$ hydrolysis ($\Delta_{\mathrm{r}} G^{\circ\prime}_2 = -30.5\;\mathrm{kJ\cdot mol^{-1}}$).

For gas-phase equilibria, the thermodynamic constant $K_p^\circ = \prod_i \left(\dfrac{P_i}{P^\circ}\right)^{\nu_i}$ (using $P^\circ = 1\;\mathrm{bar}$) is related to the molar-concentration constant $K_c^\circ = \prod_i \left(\dfrac{c_i}{c^\circ}\right)^{\nu_i}$ ($c^\circ = 1\;\mathrm{mol\cdot L^{-1}}$) via $P_i = c_i R T$:
$$K_p^\circ = K_c^\circ \left(\dfrac{c^\circ R T}{P^\circ}\right)^{\Delta\nu_{\mathrm{gas}}}$$
where $R = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$ when $P^\circ = 1\;\mathrm{bar}$. Always verify that $K$ matches the same standard state ($1\;\mathrm{bar}$ vs. $1\;\mathrm{atm}$) used to tabulate $\Delta_{\mathrm{r}} G^\circ$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-3-ex1',
          number: '13.3.1',
          title: String.raw`Equilibrium Constant and Off-Equilibrium Direction in Haber Synthesis`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, $\Delta_{\mathrm{r}} G^\circ = -32.90\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$. (a) Compute the thermodynamic equilibrium constant $K_p$. (b) If a vessel initially contains $P_{\ce{N2}} = 1.0\;\mathrm{bar}$, $P_{\ce{H2}} = 2.0\;\mathrm{bar}$, and $P_{\ce{NH3}} = 100\;\mathrm{bar}$ at $298.15\;\mathrm{K}$, calculate $\Delta_{\mathrm{r}} G$ and determine the spontaneous direction.`,
          stepsNote: String.raw`Evaluate $RT = (8.3145)(298.15) = 2479.0\;\mathrm{J\cdot mol^{-1}} = 2.4790\;\mathrm{kJ\cdot mol^{-1}}$ and use dimensionless pressure ratios $P_i / (1\;\mathrm{bar})$.`,
          solutionTex: String.raw`**(a) Equilibrium Constant $K_p$:**
$$\ln K_p = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT} = -\dfrac{-32.90\;\mathrm{kJ\cdot mol^{-1}}}{2.4790\;\mathrm{kJ\cdot mol^{-1}}} = +13.272$$
$$K_p = e^{13.272} = 5.81 \times 10^5$$

**(b) Reaction Quotient $Q_p$ and Off-Equilibrium $\Delta_{\mathrm{r}} G$:**
$$Q_p = \dfrac{(100)^2}{(1.0)(2.0)^3} = \dfrac{10000}{8.0} = 1250$$
Since $Q_p = 1250 < K_p = 5.81 \times 10^5$, we compute:
$$\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q_p = -32.90 + (2.4790)\ln(1250) = -32.90 + 17.68 = -15.22\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\Delta_{\mathrm{r}} G < 0$, the reaction proceeds spontaneously **forward** toward additional $\ce{NH3}$, even with $100\;\mathrm{bar}$ of ammonia already present.`,
        },
        {
          id: 'chem-13-3-ex2',
          number: '13.3.2',
          title: String.raw`Locating the Exact Minimum of the Gibbs Curve $G(\xi)$ for Gas Isomerization`,
          promptTex: String.raw`Consider $1.00\;\mathrm{mol}$ of ideal gas $\ce{A(g)}$ isomerizing to $\ce{B(g)}$ at constant $T = 298.15\;\mathrm{K}$ and total pressure $P = 1.00\;\mathrm{bar}$: $\ce{A(g) <=> B(g)}$, with $\Delta_{\mathrm{r}} G^\circ = -3.00\;\mathrm{kJ\cdot mol^{-1}}$. Write the total Gibbs energy $G(\xi) - G(0)$ as a function of extent $\xi \in (0, 1)$, differentiate to find the exact equilibrium extent $\xi_{\mathrm{eq}}$, and evaluate $G(\xi_{\mathrm{eq}}) - G(0)$.`,
          stepsNote: String.raw`At extent $\xi$, $n_{\ce{A}} = 1 - \xi$ and $n_{\ce{B}} = \xi$, so mole fractions are $x_{\ce{A}} = 1 - \xi$ and $x_{\ce{B}} = \xi$.`,
          solutionTex: String.raw`Since $P = P^\circ = 1.00\;\mathrm{bar}$, $P_{\ce{A}} = (1 - \xi)P^\circ$ and $P_{\ce{B}} = \xi P^\circ$. Summing $G(\xi) = (1 - \xi)\mu_{\ce{A}} + \xi\mu_{\ce{B}}$ and subtracting $G(0) = \mu_{\ce{A}}^\circ$:
$$G(\xi) - G(0) = \xi\,\Delta_{\mathrm{r}} G^\circ + RT\big[(1 - \xi)\ln(1 - \xi) + \xi\ln\xi\big]$$
Differentiating with respect to $\xi$ and setting the slope to zero:
$$\dfrac{dG}{d\xi} = \Delta_{\mathrm{r}} G^\circ + RT\ln\!\left(\dfrac{\xi}{1 - \xi}\right) = 0 \implies \dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}} = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT}\right) = K$$
Solving for $\xi_{\mathrm{eq}}$:
$$K = \exp\!\left(\dfrac{3.00}{2.4790}\right) = e^{1.2102} = 3.354 \implies \xi_{\mathrm{eq}} = \dfrac{K}{1 + K} = \dfrac{3.354}{4.354} = 0.7703\;\mathrm{mol}$$
Evaluating the Gibbs well depth at $\xi_{\mathrm{eq}} = 0.7703$:
$$G(\xi_{\mathrm{eq}}) - G(0) = (0.7703)(-3.00) + (2.4790)\big[0.2297\ln(0.2297) + 0.7703\ln(0.7703)\big] = -2.311 - 1.336 = -3.65\;\mathrm{kJ}$$
Notice that $G(\xi_{\mathrm{eq}}) - G(0) = -3.65\;\mathrm{kJ}$ lies $0.65\;\mathrm{kJ}$ **lower** than pure product $\ce{B}$ ($-3.00\;\mathrm{kJ}$) solely because of the Gibbs energy of mixing.`,
        },
        {
          id: 'chem-13-3-ex3',
          number: '13.3.3',
          title: String.raw`Biochemical Coupling of Glucose Phosphorylation to $\ce{ATP}$ Hydrolysis`,
          promptTex: String.raw`At physiological temperature $310.15\;\mathrm{K}$ ($37^\circ\mathrm{C}$) and $\mathrm{pH} = 7.0$, direct glucose phosphorylation ($\ce{Glucose + P_i <=> Glucose\text{-}6\text{-}P + H2O}$) has $\Delta_{\mathrm{r}} G^{\circ\prime}_1 = +13.8\;\mathrm{kJ\cdot mol^{-1}}$, while $\ce{ATP}$ hydrolysis ($\ce{ATP + H2O <=> ADP + P_i}$) has $\Delta_{\mathrm{r}} G^{\circ\prime}_2 = -30.5\;\mathrm{kJ\cdot mol^{-1}}$. Calculate $K'_1$, $K'_2$, $\Delta_{\mathrm{r}} G^{\circ\prime}_{\mathrm{net}}$, and $K'_{\mathrm{net}}$ for the hexokinase-coupled reaction.`,
          stepsNote: String.raw`At $310.15\;\mathrm{K}$, $RT = (8.3145)(310.15) = 2578.7\;\mathrm{J\cdot mol^{-1}} = 2.5787\;\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**Individual Equilibrium Constants:**
$$K'_1 = \exp\!\left(-\dfrac{+13.8}{2.5787}\right) = e^{-5.3515} = 4.74 \times 10^{-3}$$
$$K'_2 = \exp\!\left(-\dfrac{-30.5}{2.5787}\right) = e^{+11.828} = 1.37 \times 10^5$$

**Coupled Reaction ($\ce{Glucose + ATP <=> Glucose\text{-}6\text{-}P + ADP}$):**
Adding the reactions cancels $\ce{P_i}$ and $\ce{H2O}$:
$$\Delta_{\mathrm{r}} G^{\circ\prime}_{\mathrm{net}} = +13.8 + (-30.5) = -16.7\;\mathrm{kJ\cdot mol^{-1}}$$
$$K'_{\mathrm{net}} = \exp\!\left(-\dfrac{-16.7}{2.5787}\right) = e^{6.4761} = 649$$
Verification via multiplication: $K'_1 K'_2 = (4.741 \times 10^{-3})(1.370 \times 10^5) = 649$. Coupling increases the equilibrium product ratio by five orders of magnitude.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-3-pp1',
          number: '13.3.1',
          title: String.raw`Equilibrium Constant of Dinitrogen Tetroxide Dissociation`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, $\Delta_f G^\circ(\ce{NO2(g)}) = +51.31\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f G^\circ(\ce{N2O4(g)}) = +97.89\;\mathrm{kJ\cdot mol^{-1}}$. Calculate $\Delta_{\mathrm{r}} G^\circ$ and $K_p$ for $\ce{N2O4(g) <=> 2 NO2(g)}$.`,
          hintTex: String.raw`Remember the stoichiometric coefficient $2$ on $\ce{NO2(g)}$ and divide by $RT = 2.4790\;\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} G^\circ = 2(+51.31) - (+97.89) = +4.73\;\mathrm{kJ\cdot mol^{-1}}$$
$$K_p = \exp\!\left(-\dfrac{4.73}{2.4790}\right) = e^{-1.908} = 0.148$$`,
        },
        {
          id: 'chem-13-3-pp2',
          number: '13.3.2',
          title: String.raw`Off-Equilibrium $\Delta_{\mathrm{r}} G$ and Equilibrium Pressures of $\ce{PCl5}$ Dissociation`,
          difficulty: 'Standard',
          promptTex: String.raw`At $500\;\mathrm{K}$, $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$ has $K_p = 1.80$. A rigid flask at $500\;\mathrm{K}$ initially holds $P_{\ce{PCl5}} = 2.00\;\mathrm{bar}$, $P_{\ce{PCl3}} = 1.00\;\mathrm{bar}$, and $P_{\ce{Cl2}} = 1.00\;\mathrm{bar}$. Calculate (a) $\Delta_{\mathrm{r}} G^\circ$ and initial $\Delta_{\mathrm{r}} G$, and (b) the equilibrium partial pressures.`,
          hintTex: String.raw`At $500\;\mathrm{K}$, $RT = 4.157\;\mathrm{kJ\cdot mol^{-1}}$. Set up a pressure shift $x$ to solve $\dfrac{(1.00+x)^2}{2.00-x} = 1.80$.`,
          solutionTex: String.raw`**(a) Standard and Initial Reaction Gibbs Energies:**
$$\Delta_{\mathrm{r}} G^\circ = -(4.1572\;\mathrm{kJ\cdot mol^{-1}})\ln(1.80) = -2.44\;\mathrm{kJ\cdot mol^{-1}}$$
With $Q_p = \dfrac{(1.00)(1.00)}{2.00} = 0.500$:
$$\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q_p}{K_p}\right) = (4.1572)\ln\!\left(\dfrac{0.500}{1.80}\right) = -5.33\;\mathrm{kJ\cdot mol^{-1}} < 0$$
The reaction proceeds forward.

**(b) Equilibrium Partial Pressures:**
Let $x$ be the pressure drop of $\ce{PCl5}$:
$$\dfrac{(1.00 + x)^2}{2.00 - x} = 1.80 \implies x^2 + 3.80x - 2.60 = 0$$
Taking the positive root:
$$x = \dfrac{-3.80 + \sqrt{(3.80)^2 + 4(2.60)}}{2} = \dfrac{-3.80 + 4.984}{2} = 0.592\;\mathrm{bar}$$
Hence $P_{\ce{PCl5}} = 1.41\;\mathrm{bar}$ and $P_{\ce{PCl3}} = P_{\ce{Cl2}} = 1.59\;\mathrm{bar}$.`,
        },
        {
          id: 'chem-13-3-pp3',
          number: '13.3.3',
          title: String.raw`Proof That Homogeneous Reactions Never Reach $100\%$ Completion`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a general homogeneous ideal-gas reaction $\sum_i \nu_i \ce{X}_i = 0$ at constant $T$ and $P$ starting from pure reactants ($\xi = 0$), use $\left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + RT\ln Q(\xi)$ to prove mathematically that for any finite $\Delta_{\mathrm{r}} G^\circ$ (no matter how negative), the equilibrium extent satisfies $0 < \xi_{\mathrm{eq}} < \xi_{\max}$.`,
          hintTex: String.raw`Evaluate the one-sided limits of $\left(\dfrac{\partial G}{\partial \xi}\right)_{T,P}$ as $\xi \to 0^+$ and $\xi \to \xi_{\max}^-$, and apply the Intermediate Value Theorem.`,
          solutionTex: String.raw`Because $Q(\xi) = \prod_{p} a_p^{\nu_p} \Big/ \prod_{r} a_r^{|\nu_r|}$ is a continuous, strictly increasing function on $(0, \xi_{\max})$:
1. As $\xi \to 0^+$, every product activity $a_p \to 0^+$ while every reactant activity stays finite and positive, so $Q(\xi) \to 0^+$ and:
$$\lim_{\xi \to 0^+} \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + R T \lim_{Q \to 0^+} \ln Q = -\infty$$
2. As $\xi \to \xi_{\max}^-$, at least one limiting reactant activity $a_r \to 0^+$ while product activities stay positive, so $Q(\xi) \to +\infty$ and:
$$\lim_{\xi \to \xi_{\max}^-} \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + R T \lim_{Q \to +\infty} \ln Q = +\infty$$
By continuity and the Intermediate Value Theorem, there exists a unique interior point $\xi_{\mathrm{eq}} \in (0, \xi_{\max})$ where $\left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = 0$. Therefore neither pure reactants nor pure products can ever be the global minimum of $G(\xi)$ for any finite $\Delta_{\mathrm{r}} G^\circ$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Chemical Potential and Activity',
          formulaTex: String.raw`\mu_i = \left(\dfrac{\partial G}{\partial n_i}\right)_{T,P,n_{j\ne i}} = \mu_i^\circ(T) + R T \ln a_i`,
          conditionNote: String.raw`Activities $a_i$ are dimensionless ($P_i/P^\circ$ for ideal gases, $[\ce{X}_i]/c^\circ$ for dilute solutes, $1$ for pure solids/liquids).`,
        },
        {
          name: 'Non-Standard Reaction Gibbs Energy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G = \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + R T \ln Q = R T \ln\!\left(\dfrac{Q}{K}\right)`,
          conditionNote: String.raw`Governs instantaneous reaction direction at any composition $Q$.`,
        },
        {
          name: 'Thermodynamic Equilibrium Constant',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G^\circ = -R T \ln K \iff K = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T}\right)`,
          conditionNote: String.raw`At $298.15\;\mathrm{K}$, each $-5.708\;\mathrm{kJ\cdot mol^{-1}}$ shift in $\Delta_{\mathrm{r}} G^\circ$ multiplies $K$ by $10$.`,
        },
        {
          name: 'Coupled Reactions',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G^\circ_{\mathrm{net}} = \Delta_{\mathrm{r}} G^\circ_1 + \Delta_{\mathrm{r}} G^\circ_2 \iff K_{\mathrm{net}} = K_1 K_2`,
          conditionNote: String.raw`Applies whenever two reactions are summed algebraically at the same temperature.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing $\Delta_{\mathrm{r}} G^\circ$ (fixed constant at a given $T$ that determines $K$) with $\Delta_{\mathrm{r}} G$ (composition-dependent slope that determines spontaneous direction at the current $Q$).`,
        String.raw`Forgetting to convert $\Delta_{\mathrm{r}} G^\circ$ from $\mathrm{kJ\cdot mol^{-1}}$ to $\mathrm{J\cdot mol^{-1}}$ when dividing by $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ inside $e^{-\Delta_{\mathrm{r}} G^\circ / RT}$.`,
        String.raw`Including pure solids or pure liquids in $Q$ or $K$, or mixing $1\;\mathrm{atm}$ and $1\;\mathrm{bar}$ standard states when comparing $K_p$ with tabulated $\Delta_{\mathrm{r}} G^\circ$.`,
      ],
    },
    {
      id: 'chem-13-4',
      chapterNumber: 13,
      sectionCode: '13.4',
      title: 'The Third Law of Thermodynamics, Absolute Entropies, and Residual Entropy',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-13-1'],
      mathConnections: [
        {
          sectionId: '12-4',
          sectionCode: '12.4',
          label: 'Stirling Asymptotics and Microstates',
          context: 'Quantify frozen orientational multiplicity W_0 in crystals to evaluate residual entropy S_0 = k_B ln W_0.',
        },
      ],
      learningObjectives: [
        String.raw`State the **Third Law of Thermodynamics** and calculate absolute **Third-Law molar entropies** $S^\circ(T)$ by summing Debye $T^3$, calorimetric $\int \dfrac{C_{P,m}}{T}\,dT$, and phase-transition integrals.`,
        String.raw`Predict and explain molecular trends in $S^\circ$ across phase, molar mass, vibrational complexity, allotropic rigidity, and aqueous ionic **electrostriction**.`,
        String.raw`Compute **residual entropy** $S_{\mathrm{res}} = R\ln\Omega$ for orientationally disordered crystals ($\ce{CO}$, $\ce{N2O}$, $\ce{CH3D}$) and derive **Pauling's residual entropy of hexagonal ice $I_h$** ($R\ln\dfrac{3}{2}$).`,
      ],
      overviewTex: String.raw`Unlike internal energy $U$ and enthalpy $H$, which possess only arbitrary reference zeros, entropy possesses a natural absolute zero established by the **Third Law of Thermodynamics**: a pure, perfectly ordered crystal occupies a single quantum ground state ($W = 1$) as $T \to 0\;\mathrm{K}$, so $S(0\;\mathrm{K}) = k_B \ln 1 = 0$. Integrating experimental heat capacities from $0\;\mathrm{K}$ yields absolute standard molar entropies $S^\circ(T)$ for every substance, while small discrepancies between calorimetric and spectroscopic entropies reveal frozen microscopic disorder (**residual entropy**) inside real crystals.`,
      lectureBlocks: [
        {
          id: 'chem-13-4-b1',
          heading: '1. The Third Law, Calorimetric Integration, and the Debye $T^3$ Extrapolation',
          bodyTex: String.raw`The **Nernst-Planck statement of the Third Law** asserts that the entropy of every pure, perfectly crystalline substance approaches zero as temperature approaches absolute zero:
$$\lim_{T \to 0} S^\circ(T) = 0 \qquad \text{(perfect crystal, } W = 1\text{)}$$
A direct physical corollary is the **unattainability of absolute zero**: no finite sequence of thermodynamic operations can cool any system to $T = 0\;\mathrm{K}$, because the entropy difference $\Delta S$ between isothermally convertible states shrinks to zero as $T \to 0$.

Anchoring $S^\circ(0\;\mathrm{K}) = 0$ allows determining the **absolute standard molar entropy** $S^\circ(T)$ of any gas, liquid, or solid from constant-pressure calorimetry ($P^\circ = 1\;\mathrm{bar}$):
$$S^\circ(T) = \int_0^{T_0} \dfrac{C_{P,m}(\mathrm{s})}{T}\,dT + \int_{T_0}^{T_{\mathrm{fus}}} \dfrac{C_{P,m}(\mathrm{s})}{T}\,dT + \dfrac{\Delta_{\mathrm{fus}} H^\circ}{T_{\mathrm{fus}}} + \int_{T_{\mathrm{fus}}}^{T_{\mathrm{vap}}} \dfrac{C_{P,m}(\mathrm{l})}{T}\,dT + \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T_{\mathrm{vap}}} + \int_{T_{\mathrm{vap}}}^{T} \dfrac{C_{P,m}(\mathrm{g})}{T}\,dT$$
(plus any solid-solid allotropic transitions $\dfrac{\Delta_{\mathrm{trs}} H^\circ}{T_{\mathrm{trs}}}$).

Because calorimetric heat-capacity measurements become impractical below $T_0 \approx 10\text{ to }15\;\mathrm{K}$, the lowest-temperature segment is integrated analytically using the **Debye $T^3$ law** for lattice acoustic phonons in non-metallic crystals, $C_{P,m}(T) \approx C_{V,m}(T) = a T^3$:
$$S^\circ(T_0) = \int_0^{T_0} \dfrac{a T^3}{T}\,dT = \left[\dfrac{a T^3}{3}\right]_0^{T_0} = \dfrac{1}{3}\,C_{P,m}(T_0)$$
For metals, conduction electrons contribute an additional linear term $C_{V,m} = \gamma T + a T^3$ at very low $T$, giving $S^\circ(T_0) = \gamma T_0 + \dfrac{1}{3}a T_0^3$.`,
        },
        {
          id: 'chem-13-4-b2',
          heading: '2. Molecular Trends in Standard Molar Entropy $S^\\circ$ and Reaction Entropy $\\Delta_{\\mathrm{r}} S^\\circ$',
          bodyTex: String.raw`Because $S^\circ(0\;\mathrm{K}) = 0$ and $C_{P,m} > 0$, every pure substance at $298.15\;\mathrm{K}$ has a strictly positive standard molar entropy $S^\circ > 0$ (including reference elements). Five physical factors govern the magnitude of $S^\circ$:

1. **Physical State (Phase):** $S^\circ(\mathrm{g}) \gg S^\circ(\mathrm{l}) > S^\circ(\mathrm{s})$. For water at $298.15\;\mathrm{K}$, $S^\circ(\ce{H2O(l)}) = 69.91$ vs. $S^\circ(\ce{H2O(g)}) = 188.83\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ because gas molecules explore vastly greater translational volume.
2. **Molar Mass:** Heavier atoms possess more closely spaced translational quantum levels ($\Delta E \propto \dfrac{1}{m}$), raising $S^\circ$: $\ce{He}\;(126.2) < \ce{Ne}\;(146.3) < \ce{Ar}\;(154.8) < \ce{Kr}\;(164.1) < \ce{Xe}\;(169.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})$.
3. **Molecular Complexity (Rotational and Vibrational Modes):** Polyatomic molecules store thermal energy across rotational and $3N - 6$ ($3N - 5$ linear) vibrational modes: $\ce{CH4}\;(186.3) < \ce{C2H6}\;(229.6) < \ce{C3H8}\;(270.3\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})$.
4. **Lattice Stiffness in Solids:** Stiff covalent networks have high vibrational frequencies that remain unpopulated at $298\;\mathrm{K}$, yielding exceptionally small entropies: $\ce{C(diamond)}\;(2.38)$ vs. softer layered $\ce{C(graphite)}\;(5.74\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})$.
5. **Aqueous Ion Electrostriction:** Tabulated conventional ionic entropies are anchored by setting $S^\circ(\ce{H+(aq)}) \equiv 0$. Small, highly charged cations lock surrounding water molecules into rigid hydration shells (**electrostriction**), producing **negative conventional entropies**: $S^\circ(\ce{Na+(aq)}) = +59.0$, $S^\circ(\ce{Mg^{2+}(aq)}) = -138.1$, and $S^\circ(\ce{Al^{3+}(aq)}) = -321.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.

For any chemical reaction, standard reaction entropy is:
$$\Delta_{\mathrm{r}} S^\circ = \sum_p \nu_p S^\circ(\text{prod}) - \sum_r \nu_r S^\circ(\text{react})$$
Whenever $\Delta\nu_{\mathrm{gas}} \ne 0$, the sign of $\Delta_{\mathrm{r}} S^\circ$ almost always matches the sign of $\Delta\nu_{\mathrm{gas}}$, typically shifting by roughly $120\text{ to }180\;\mathrm{J\cdot K^{-1}}$ per mole of gas formed or consumed.`,
        },
        {
          id: 'chem-13-4-b3',
          heading: '3. Residual Entropy at $0\\;\\mathrm{K}$: Orientational Disorder in $\\ce{CO}$, $\\ce{N2O}$, and Ice $I_h$',
          bodyTex: String.raw`For many gases, the Third-Law calorimetric entropy $S_{\mathrm{cal}}^\circ$ agrees with the absolute statistical entropy $S_{\mathrm{spec}}^\circ$ computed from molecular spectroscopy (Section 13.6) to within experimental uncertainty. However, when a crystal freezes into a kinetically trapped state with $\Omega > 1$ nearly degenerate molecular orientations per molecule, the solid retains **residual entropy** at $0\;\mathrm{K}$:
$$S_{\mathrm{res}} = S_{\mathrm{spec}}^\circ - S_{\mathrm{cal}}^\circ = k_B \ln\!\left(\Omega^{N_A}\right) = R \ln \Omega$$

$$\begin{array}{lcccl}
\hline
\textbf{Crystal} & \Omega & R\ln\Omega\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) & S_{\mathrm{res,exp}}\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) & \textbf{Origin of Disorder} \\
\hline
\ce{CO} & 2 & 5.76 & 4.6 & \text{Head-tail }\ce{CO}\text{ vs. }\ce{OC}\text{ (small dipole } 0.11\;\mathrm{D}\text{)} \\
\ce{N2O} & 2 & 5.76 & 4.8 & \text{Linear }\ce{NNO}\text{ vs. }\ce{ONN}\text{ orientations} \\
\ce{H2O}\text{ (ice }I_h\text{)} & \dfrac{3}{2} & 3.37 & 3.4 & \text{Proton positions obeying Bernal-Fowler rules} \\
\ce{CH3D} & 4 & 11.53 & 11.6 & 4\text{ equivalent tetrahedral }\ce{C-D}\text{ directions} \\
\hline
\end{array}$$
Residual entropy does not violate the Third Law: the disordered crystal is in a metastable, kinetically frozen glass-like state rather than true thermodynamic equilibrium at $0\;\mathrm{K}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-4-ex1',
          number: '13.4.1',
          title: String.raw`Third-Law Calorimetric Entropy of Argon at Its Normal Boiling Point ($87.30\;\mathrm{K}$)`,
          promptTex: String.raw`Compute the Third-Law molar entropy of gaseous argon at its normal boiling point $T_b = 87.30\;\mathrm{K}$ ($1\;\mathrm{atm}$) from the following calorimetric measurements: (1) below $T_0 = 10.0\;\mathrm{K}$, solid $\ce{Ar}$ obeys the Debye $T^3$ law with $C_{P,m}(10.0\;\mathrm{K}) = 3.00\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$; (2) $\int_{10.0}^{83.80} \dfrac{C_{P,m}(\mathrm{s})}{T}\,dT = 37.45\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$; (3) melting at $T_{\mathrm{fus}} = 83.80\;\mathrm{K}$ has $\Delta_{\mathrm{fus}} H^\circ = 1188\;\mathrm{J\cdot mol^{-1}}$; (4) liquid $\ce{Ar}$ has average $C_{P,m}(\mathrm{l}) = 44.1\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ between $83.80\;\mathrm{K}$ and $87.30\;\mathrm{K}$; and (5) vaporization at $87.30\;\mathrm{K}$ has $\Delta_{\mathrm{vap}} H^\circ = 6506\;\mathrm{J\cdot mol^{-1}}$.`,
          stepsNote: String.raw`Sum all five contributions: Debye $T^3$ extrapolation, solid heating, fusion, liquid heating, and vaporization.`,
          solutionTex: String.raw`Evaluating each segment sequentially:
1. **Debye $T^3$ segment ($0 \to 10.0\;\mathrm{K}$):**
$$S_1 = \dfrac{1}{3}\,C_{P,m}(10.0\;\mathrm{K}) = \dfrac{3.00}{3} = 1.00\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
2. **Solid heating ($10.0 \to 83.80\;\mathrm{K}$):** $S_2 = 37.45\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.
3. **Fusion at $83.80\;\mathrm{K}$:**
$$S_3 = \dfrac{\Delta_{\mathrm{fus}} H^\circ}{T_{\mathrm{fus}}} = \dfrac{1188\;\mathrm{J\cdot mol^{-1}}}{83.80\;\mathrm{K}} = 14.18\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
4. **Liquid heating ($83.80 \to 87.30\;\mathrm{K}$):**
$$S_4 = C_{P,m}(\mathrm{l})\ln\!\left(\dfrac{87.30}{83.80}\right) = (44.1)(0.04092) = 1.80\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
5. **Vaporization at $87.30\;\mathrm{K}$:**
$$S_5 = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T_b} = \dfrac{6506\;\mathrm{J\cdot mol^{-1}}}{87.30\;\mathrm{K}} = 74.52\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**Total Third-Law Entropy of $\ce{Ar(g)}$ at $87.30\;\mathrm{K}$:**
$$S_{\mathrm{cal}}^\circ(87.30\;\mathrm{K}) = 1.00 + 37.45 + 14.18 + 1.80 + 74.52 = 128.95\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
(After a minor $0.26\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ correction for vapor non-ideality, this matches the statistical ideal-gas value $129.21\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ with zero residual entropy, confirming that solid argon is perfectly ordered.)`,
        },
        {
          id: 'chem-13-4-ex2',
          number: '13.4.2',
          title: String.raw`Pauling's Statistical Derivation of the Residual Entropy of Hexagonal Ice $I_h$`,
          promptTex: String.raw`In hexagonal ice $I_h$, every oxygen atom is tetrahedrally coordinated to four neighboring oxygen atoms via four hydrogen bonds. According to the **Bernal-Fowler ice rules**: (i) exactly one proton lies on each $\ce{O\cdots O}$ bond in one of two asymmetric positions (near either oxygen), and (ii) every oxygen atom retains exactly two covalently bonded ("close") protons and two hydrogen-bonded ("far") protons. Derive Linus Pauling's $1935$ estimate for the molar residual entropy $S_{\mathrm{res}}$ of ice $I_h$.`,
          stepsNote: String.raw`Count the total proton assignments along $2N_A$ bonds, then multiply by the fraction of valid $2$-close/$2$-far configurations at each of the $N_A$ oxygen sites.`,
          solutionTex: String.raw`Consider $1\;\mathrm{mol}$ ($N_A$) of $\ce{H2O}$ molecules in the ice $I_h$ lattice:
1. **Total Bond-Proton Assignments:** Each oxygen participates in $4$ hydrogen bonds shared between $2$ oxygens, so the crystal contains $\dfrac{4 N_A}{2} = 2 N_A$ hydrogen bonds. Placing $1$ proton in either of $2$ asymmetric wells on each bond gives $2^{2 N_A} = 4^{N_A}$ unconstrained configurations.
2. **Enforcing the $2$-Close/$2$-Far Rule at Each Oxygen:** Around any single oxygen atom, the $4$ adjacent protons can adopt $2^4 = 16$ local arrangements:
   - $1$ arrangement with $4$ close protons ($\ce{H4O^{2+}}$), forbidden;
   - $4$ arrangements with $3$ close protons ($\ce{H3O+}$), forbidden;
   - $\binom{4}{2} = 6$ arrangements with $2$ close protons (neutral $\ce{H2O}$), **allowed**;
   - $4$ arrangements with $1$ close proton ($\ce{OH-}$), forbidden;
   - $1$ arrangement with $0$ close protons ($\ce{O^{2-}}$), forbidden.
   Thus the fraction of allowed local configurations per oxygen atom is $\dfrac{6}{16} = \dfrac{3}{8}$.
3. **Total Multiplicity and Residual Entropy:** Treating the oxygen constraints as approximately independent yields:
$$W_0 \approx 2^{2 N_A} \left(\dfrac{3}{8}\right)^{N_A} = \left(4 \times \dfrac{3}{8}\right)^{N_A} = \left(\dfrac{3}{2}\right)^{N_A}$$
$$S_{\mathrm{res}} = k_B \ln W_0 = N_A k_B \ln\!\left(\dfrac{3}{2}\right) = R \ln\!\left(\dfrac{3}{2}\right) = (8.3145)(0.40547) = 3.37\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
This agrees closely with the experimental calorimetric deficit $S_{\mathrm{res,exp}} = 3.4\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
        },
        {
          id: 'chem-13-4-ex3',
          number: '13.4.3',
          title: String.raw`Computing $\Delta_{\mathrm{r}} S^\circ$ for Haber Synthesis and Ionic Hydration`,
          promptTex: String.raw`(a) Using $S^\circ(\ce{N2(g)}) = 191.61$, $S^\circ(\ce{H2(g)}) = 130.68$, and $S^\circ(\ce{NH3(g)}) = 192.45\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, compute $\Delta_{\mathrm{r}} S^\circ$ for $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$. (b) Calculate $\Delta_{\mathrm{soln}} S^\circ$ for $\ce{MgCl2(s) -> Mg^{2+}(aq) + 2 Cl-(aq)}$ given $S^\circ(\ce{MgCl2(s)}) = 89.6$, $S^\circ(\ce{Mg^{2+}(aq)}) = -138.1$, and $S^\circ(\ce{Cl-(aq)}) = +56.5\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, and explain why dissolving a crystalline solid produces $\Delta_{\mathrm{soln}} S^\circ < 0$.`,
          stepsNote: String.raw`Apply $\Delta_{\mathrm{r}} S^\circ = \sum \nu_p S^\circ(\text{prod}) - \sum \nu_r S^\circ(\text{react})$ carefully with signs.`,
          solutionTex: String.raw`**(a) Haber Ammonia Synthesis:**
$$\Delta_{\mathrm{r}} S^\circ = 2(192.45) - \left[191.61 + 3(130.68)\right] = 384.90 - 583.65 = -198.75\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
The large negative value reflects the net loss of $2\;\mathrm{mol}$ of gas ($\Delta\nu_{\mathrm{gas}} = -2$).

**(b) Dissolution of $\ce{MgCl2(s)}$:**
$$\Delta_{\mathrm{soln}} S^\circ = \left[-138.1 + 2(56.5)\right] - 89.6 = -25.1 - 89.6 = -114.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Although dismantling the $\ce{MgCl2}$ crystal lattice increases the positional entropy of the ions, the small, doubly charged $\ce{Mg^{2+}}$ ion ($r = 72\;\mathrm{pm}$) binds a tightly ordered hydration shell of water molecules (**electrostriction**), reducing solvent entropy by more than the lattice disruption gains.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-4-pp1',
          number: '13.4.1',
          title: String.raw`Ranking Standard Molar Entropies Across Phase, Mass, and Bonding`,
          difficulty: 'Foundational',
          promptTex: String.raw`Without consulting tables, rank each set in order of **increasing** standard molar entropy $S^\circ$ at $298.15\;\mathrm{K}$ and state the governing physical reason: (a) $\ce{C(diamond)}$, $\ce{C(graphite)}$, $\ce{CO2(g)}$; (b) $\ce{F2(g)}$, $\ce{Cl2(g)}$, $\ce{Br2(l)}$, $\ce{I2(s)}$; (c) $\ce{CH4(g)}$, $\ce{CH3CH3(g)}$, $\ce{CH3CH2CH3(g)}$.`,
          hintTex: String.raw`Check phase first ($\mathrm{s} < \mathrm{l} \ll \mathrm{g}$), then lattice stiffness, molar mass, and number of vibrational degrees of freedom.`,
          solutionTex: String.raw`**(a)** $\ce{C(diamond)} < \ce{C(graphite)} \ll \ce{CO2(g)}$: diamond's rigid 3D tetrahedral covalent network restricts atomic vibrations more strongly than layered graphite, while gaseous $\ce{CO2}$ has far higher translational and rotational freedom.

**(b)** $\ce{I2(s)} < \ce{Br2(l)} < \ce{F2(g)} < \ce{Cl2(g)}$: phase dominates first ($\mathrm{s} < \mathrm{l} < \mathrm{g}$); between the two gases, $\ce{Cl2}$ has greater molar mass and a lower vibrational frequency than $\ce{F2}$, giving more populated quantum states.

**(c)** $\ce{CH4(g)} < \ce{CH3CH3(g)} < \ce{CH3CH2CH3(g)}$: increasing molar mass and the addition of rotational/vibrational modes ($3N - 6$ rises from $9$ to $18$ to $27$) steadily increase $S^\circ$.`,
        },
        {
          id: 'chem-13-4-pp2',
          number: '13.4.2',
          title: String.raw`Residual Entropy of $\ce{CH3D}$ and $\ce{FClO3}$ Crystals`,
          difficulty: 'Standard',
          promptTex: String.raw`Estimate the theoretical molar residual entropy $S_{\mathrm{res}}$ at $0\;\mathrm{K}$ for: (a) monodeuteromethane ($\ce{CH3D}$), in which each tetrahedral molecule can orient its $\ce{C-D}$ bond along any of $4$ equivalent lattice directions; and (b) a mixed crystal containing $0.50\;\mathrm{mol}$ of $\ce{A}$ and $0.50\;\mathrm{mol}$ of $\ce{B}$ randomly distributed on $1.00\;\mathrm{mol}$ of equivalent lattice sites.`,
          hintTex: String.raw`Use $S_{\mathrm{res}} = R\ln\Omega$ for part (a) and the configurational mixing formula $\Delta_{\mathrm{mix}} S = -n_{\mathrm{tot}} R \sum x_i \ln x_i$ for part (b).`,
          solutionTex: String.raw`**(a) $\ce{CH3D}$ Crystal:**
With $\Omega = 4$ equally probable orientations per molecule:
$$S_{\mathrm{res}} = R\ln(4) = (8.3145)(1.3863) = 11.53\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**(b) Equimolar Disordered Solid Solution:**
With $n_{\mathrm{tot}} = 1.00\;\mathrm{mol}$ and $x_A = x_B = 0.50$:
$$S_{\mathrm{res}} = -(1.00)(8.3145)\big[0.50\ln(0.50) + 0.50\ln(0.50)\big] = R\ln(2) = 5.76\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$`,
        },
        {
          id: 'chem-13-4-pp3',
          number: '13.4.3',
          title: String.raw`Debye $T^3$ Integration and Low-Temperature Third-Law Entropy of Solid Platinum`,
          difficulty: 'Derivation',
          promptTex: String.raw`At $15.0\;\mathrm{K}$, the lattice heat capacity of solid platinum obeys the Debye $T^3$ law ($C_{P,m} = a T^3$) with $C_{P,m}(15.0\;\mathrm{K}) = 0.618\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ (neglecting the small electronic term). (a) Determine the Debye coefficient $a$ in $\mathrm{J\cdot mol^{-1}\cdot K^{-4}}$ and prove by direct integration that $S^\circ(T_0) = \dfrac{1}{3}C_{P,m}(T_0)$. (b) Calculate $S^\circ(15.0\;\mathrm{K})$ for platinum.`,
          hintTex: String.raw`Solve $a = \dfrac{C_{P,m}(T_0)}{T_0^3}$ and integrate $\int_0^{T_0} \dfrac{a T^3}{T}\,dT$.`,
          solutionTex: String.raw`**(a) Debye Coefficient and Analytical Proof:**
$$a = \dfrac{C_{P,m}(15.0\;\mathrm{K})}{(15.0\;\mathrm{K})^3} = \dfrac{0.618}{3375} = 1.831 \times 10^{-4}\;\mathrm{J\cdot mol^{-1}\cdot K^{-4}}$$
Integrating from $T = 0$ (where $S^\circ(0) = 0$ by the Third Law) to $T_0$:
$$S^\circ(T_0) = \int_0^{T_0} \dfrac{a T^3}{T}\,dT = a \int_0^{T_0} T^2\,dT = \dfrac{1}{3}a T_0^3 = \dfrac{1}{3} C_{P,m}(T_0)$$

**(b) Third-Law Entropy at $15.0\;\mathrm{K}$:**
$$S^\circ(15.0\;\mathrm{K}) = \dfrac{0.618\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}}{3} = 0.206\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Third Law and Debye Extrapolation',
          formulaTex: String.raw`S^\circ(0\;\mathrm{K}) = 0, \qquad S^\circ(T_0) = \int_0^{T_0} \dfrac{a T^3}{T}\,dT = \dfrac{1}{3}C_{P,m}(T_0)`,
          conditionNote: String.raw`Holds for pure, perfectly ordered non-metallic crystals at $T_0 \lesssim 15\;\mathrm{K}$.`,
        },
        {
          name: 'Reaction Standard Entropy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} S^\circ = \sum_p \nu_p S^\circ(\text{prod}) - \sum_r \nu_r S^\circ(\text{react})`,
          conditionNote: String.raw`Elements have $S^\circ > 0$ at $298.15\;\mathrm{K}$; never set element entropies to zero.`,
        },
        {
          name: 'Residual Entropy',
          formulaTex: String.raw`S_{\mathrm{res}} = S_{\mathrm{spec}}^\circ - S_{\mathrm{cal}}^\circ = R \ln \Omega`,
          conditionNote: String.raw`$\Omega$ is the effective number of frozen degenerate orientations per molecule ($\Omega = \dfrac{3}{2}$ for ice $I_h$).`,
        },
      ],
      commonMistakes: [
        String.raw`Setting $S^\circ = 0$ for elements in their standard states at $298.15\;\mathrm{K}$ (only $\Delta_f H^\circ$ and $\Delta_f G^\circ$ are zero for reference elements).`,
        String.raw`Interpreting negative aqueous ionic entropies (such as $S^\circ(\ce{Mg^{2+}(aq)}) = -138.1\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) as violations of the Third Law; they are relative values anchored to $S^\circ(\ce{H+(aq)}) \equiv 0$ and reflect solvent ordering.`,
        String.raw`Claiming residual entropy violates the Third Law rather than recognizing it as kinetically arrested non-equilibrium orientational disorder.`,
      ],
    },
    {
      id: 'chem-13-5',
      chapterNumber: 13,
      sectionCode: '13.5',
      title: 'Fundamental Thermodynamic Equations, Maxwell Relations, and the Gibbs-Helmholtz Equation',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-2', 'chem-13-3'],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Partial Derivatives, Total Differentials, and Maxwell Relations',
          context: 'Apply Clairaut mixed-partial symmetry to dU, dH, dA, and dG to generate the four Maxwell relations.',
        },
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Multivariable Chain Rule and Implicit Differentiation',
          context: 'Differentiate Δ_r G°/T with respect to T to derive the Gibbs-Helmholtz and van ’t Hoff equations.',
        },
      ],
      learningObjectives: [
        String.raw`Derive the four **fundamental thermodynamic equations** ($dU, dH, dA, dG$) and extract first-derivative identities such as $\left(\dfrac{\partial G}{\partial T}\right)_P = -S$ and $\left(\dfrac{\partial G}{\partial P}\right)_T = V$.`,
        String.raw`Construct all four **Maxwell relations** from exactness of $U, H, A, G$ and derive the thermodynamic equation of state $\pi_T = \left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P$.`,
        String.raw`Integrate $dG_m = V_m\,dP$ for incompressible condensed phases vs. ideal gases to determine high-pressure phase transitions (such as graphite to diamond).`,
        String.raw`Derive and apply the **Gibbs-Helmholtz equation** and the **van 't Hoff equation** to compute $\Delta_{\mathrm{r}} G^\circ(T)$ and $K(T)$ across temperature changes.`,
      ],
      overviewTex: String.raw`Combining the First and Second Laws in differential form yields a compact mathematical architecture governing all equilibrium properties of matter. From four exact differentials ($dU, dH, dA, dG$), multivariable calculus immediately produces the **Maxwell relations** (which express unmeasurable entropy derivatives in terms of measurable $P, V, T$ data), the pressure dependence of phase stability, and the **Gibbs-Helmholtz equation**, which provides the rigorous thermodynamic foundation of the **van 't Hoff equation** for $K(T)$.`,
      lectureBlocks: [
        {
          id: 'chem-13-5-b1',
          heading: '1. The Four Fundamental Equations and Natural Variables',
          bodyTex: String.raw`For a closed system of fixed composition undergoing a reversible process with only $P$-$V$ work ($\delta q_{\mathrm{rev}} = T\,dS$, $\delta w_{\mathrm{rev}} = -P\,dV$), the combined First and Second Laws give the **fundamental equation** for internal energy:
$$dU = T\,dS - P\,dV$$
Because $U, S, V, T, P$ are state functions, this differential identity holds for **any** infinitesimal change between equilibrium states (even if the actual path is irreversible), provided composition is fixed and no non-$PV$ work occurs.

Applying Legendre transforms to $H = U + PV$, $A = U - TS$, and $G = H - TS$ generates all four fundamental differentials:
$$\begin{array}{llll}
\hline
\textbf{Potential} & \textbf{Natural Variables} & \textbf{Fundamental Differential} & \textbf{Maxwell Relation} \\
\hline
U(S, V) & S, V & dU = T\,dS - P\,dV & \left(\dfrac{\partial T}{\partial V}\right)_S = -\left(\dfrac{\partial P}{\partial S}\right)_V \\
H(S, P) & S, P & dH = T\,dS + V\,dP & \left(\dfrac{\partial T}{\partial P}\right)_S = \left(\dfrac{\partial V}{\partial S}\right)_P \\
A(T, V) & T, V & dA = -S\,dT - P\,dV & \left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V \\
G(T, P) & T, P & dG = -S\,dT + V\,dP & \left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P \\
\hline
\end{array}$$
Because each potential is a smooth state function, Clairaut's theorem (equality of mixed second partial derivatives) directly generates the four **Maxwell relations** shown in the final column. For chemical thermodynamics at controlled $(T, P)$, the two first derivatives of $G$ are central:
$$\left(\dfrac{\partial G}{\partial T}\right)_P = -S < 0, \qquad \left(\dfrac{\partial G}{\partial P}\right)_T = V > 0$$
Thus $G_m(T)$ always slopes downward with increasing $T$ (steepest for gases because $S_m(\mathrm{g}) \gg S_m(\mathrm{l}) > S_m(\mathrm{s})$), and $G_m(P)$ always slopes upward with increasing $P$.`,
        },
        {
          id: 'chem-13-5-b2',
          heading: '2. Pressure Dependence of Gibbs Energy in Condensed Phases vs. Gases',
          bodyTex: String.raw`Integrating $dG_m = V_m\,dP$ isothermally from $P_1$ to $P_2$ gives:
$$G_m(T, P_2) - G_m(T, P_1) = \int_{P_1}^{P_2} V_m(T, P)\,dP$$
Two limiting regimes govern all of chemistry:
1. **Incompressible Condensed Phases (Solids and Liquids):** $V_m$ is small ($\sim 5\text{ to }100\;\mathrm{cm^3\cdot mol^{-1}}$) and nearly independent of pressure, so:
$$\Delta G_m \approx V_m (P_2 - P_1)$$
For a solid-solid transition $\alpha \to \beta$ (such as graphite $\to$ diamond), $\Delta_{\mathrm{r}} G(P) \approx \Delta_{\mathrm{r}} G^\circ + \Delta_{\mathrm{r}} V_m (P - P^\circ)$. Raising pressure stabilizes the **denser phase** ($\Delta_{\mathrm{r}} V_m < 0$). Because $V_m$ is small, modest pressure changes ($1\text{ to }10\;\mathrm{bar}$) barely shift $G_m$ of solids and liquids, whereas gigapascal pressures ($10^4\;\mathrm{bar}$) invert phase stability.
2. **Ideal Gases:** Substituting $V_m = \dfrac{RT}{P}$ yields the logarithmic pressure dependence:
$$G_m(T, P_2) - G_m(T, P_1) = R T \ln\!\left(\dfrac{P_2}{P_1}\right)$$
Because gases have molar volumes roughly $10^3$ times larger than liquids, pressure strongly modulates gaseous chemical potentials.`,
        },
        {
          id: 'chem-13-5-b3',
          heading: '3. The Gibbs-Helmholtz Equation and Thermodynamic Derivation of van ’t Hoff',
          bodyTex: String.raw`Because $\left(\dfrac{\partial G}{\partial T}\right)_P = -S$, differentiating the ratio $\dfrac{G}{T}$ with respect to $T$ at constant $P$ eliminates entropy cleanly:
$$\left[\dfrac{\partial (G/T)}{\partial T}\right]_P = \dfrac{1}{T}\left(\dfrac{\partial G}{\partial T}\right)_P - \dfrac{G}{T^2} = \dfrac{-TS - (H - TS)}{T^2} = -\dfrac{H}{T^2}$$
Applying this identity to products minus reactants in standard states yields the **Gibbs-Helmholtz equation**:
$$\left[\dfrac{\partial (\Delta_{\mathrm{r}} G^\circ / T)}{\partial T}\right]_P = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{T^2} \iff \left[\dfrac{\partial (\Delta_{\mathrm{r}} G^\circ / T)}{\partial (1/T)}\right]_P = \Delta_{\mathrm{r}} H^\circ$$
Assuming $\Delta_{\mathrm{r}} H^\circ$ is constant over $[T_1, T_2]$, direct integration gives the exact temperature scaling of $\Delta_{\mathrm{r}} G^\circ$:
$$\dfrac{\Delta_{\mathrm{r}} G^\circ(T_2)}{T_2} - \dfrac{\Delta_{\mathrm{r}} G^\circ(T_1)}{T_1} = \Delta_{\mathrm{r}} H^\circ \left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
Finally, substituting $\dfrac{\Delta_{\mathrm{r}} G^\circ}{T} = -R \ln K$ directly into the Gibbs-Helmholtz equation yields the differential and integrated **van 't Hoff equation**:
$$\dfrac{d\ln K}{dT} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{R T^2}, \qquad \ln\!\left(\dfrac{K(T_2)}{K(T_1)}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
This proves Le Chatelier's temperature rule rigorously: heating raises $K$ for endothermic reactions ($\Delta_{\mathrm{r}} H^\circ > 0$) and lowers $K$ for exothermic reactions ($\Delta_{\mathrm{r}} H^\circ < 0$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-5-ex1',
          number: '13.5.1',
          title: String.raw`Minimum Pressure for Converting Graphite into Diamond at $298.15\;\mathrm{K}$`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$, the conversion $\ce{C(graphite) -> C(diamond)}$ has $\Delta_{\mathrm{r}} G^\circ = +2.90\;\mathrm{kJ\cdot mol^{-1}}$. Given $M(\ce{C}) = 12.011\;\mathrm{g\cdot mol^{-1}}$, $\rho(\text{graphite}) = 2.26\;\mathrm{g\cdot cm^{-3}}$, and $\rho(\text{diamond}) = 3.51\;\mathrm{g\cdot cm^{-3}}$, calculate the minimum pressure (in $\mathrm{GPa}$) at which diamond becomes thermodynamically more stable than graphite at $298.15\;\mathrm{K}$ (assuming constant molar volumes).`,
          stepsNote: String.raw`Compute $V_m = \dfrac{M}{\rho}$ in $\mathrm{m^3\cdot mol^{-1}}$ for both allotropes, then set $\Delta_{\mathrm{r}} G(P) = \Delta_{\mathrm{r}} G^\circ + \Delta_{\mathrm{r}} V_m (P - P^\circ) = 0$.`,
          solutionTex: String.raw`**Step 1 (Molar Volumes and Volume Change):**
$$V_m(\text{graphite}) = \dfrac{12.011\;\mathrm{g\cdot mol^{-1}}}{2.26\;\mathrm{g\cdot cm^{-3}}} = 5.315\;\mathrm{cm^3\cdot mol^{-1}}$$
$$V_m(\text{diamond}) = \dfrac{12.011\;\mathrm{g\cdot mol^{-1}}}{3.51\;\mathrm{g\cdot cm^{-3}}} = 3.422\;\mathrm{cm^3\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} V_m = 3.422 - 5.315 = -1.893\;\mathrm{cm^3\cdot mol^{-1}} = -1.893 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}$$

**Step 2 (Threshold Equilibrium Pressure):**
Setting $\Delta_{\mathrm{r}} G(P) = 0$:
$$P - P^\circ = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{\Delta_{\mathrm{r}} V_m} = -\dfrac{+2900\;\mathrm{J\cdot mol^{-1}}}{-1.893 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}} = 1.532 \times 10^9\;\mathrm{Pa} = 1.53\;\mathrm{GPa}$$
Since $P^\circ = 10^5\;\mathrm{Pa} = 0.0001\;\mathrm{GPa}$ is negligible compared to $1.53\;\mathrm{GPa}$, $P_{\min} = 1.53\;\mathrm{GPa}$ ($15.3\;\mathrm{kbar}$). (Commercial high-pressure, high-temperature diamond synthesis uses $5\text{ to }6\;\mathrm{GPa}$ and $\sim 1600\;\mathrm{K}$ with molten metal catalysts to overcome the large kinetic barrier.)`,
        },
        {
          id: 'chem-13-5-ex2',
          number: '13.5.2',
          title: String.raw`Temperature Scaling of the Water-Gas Shift Reaction via Gibbs-Helmholtz`,
          promptTex: String.raw`For the industrial water-gas shift reaction $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$ at $298.15\;\mathrm{K}$, $\Delta_{\mathrm{r}} H^\circ = -41.16\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} G^\circ = -28.62\;\mathrm{kJ\cdot mol^{-1}}$. Using the integrated Gibbs-Helmholtz equation (assuming constant $\Delta_{\mathrm{r}} H^\circ$), compute $\Delta_{\mathrm{r}} G^\circ$ and $K_p$ at $800\;\mathrm{K}$, and compare with $K_p(298.15\;\mathrm{K})$.`,
          stepsNote: String.raw`Solve $\dfrac{\Delta_{\mathrm{r}} G^\circ(T_2)}{T_2} = \dfrac{\Delta_{\mathrm{r}} G^\circ(T_1)}{T_1} + \Delta_{\mathrm{r}} H^\circ \left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ carefully in $\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`**At $298.15\;\mathrm{K}$:**
$$K_p(298.15\;\mathrm{K}) = \exp\!\left(-\dfrac{-28.62}{2.4790}\right) = e^{11.545} = 1.03 \times 10^5$$

**Scaling to $800\;\mathrm{K}$ via Gibbs-Helmholtz:**
$$\dfrac{\Delta_{\mathrm{r}} G^\circ(800)}{800} = \dfrac{-28.62}{298.15} + (-41.16)\left(\dfrac{1}{800} - \dfrac{1}{298.15}\right)$$
$$\dfrac{\Delta_{\mathrm{r}} G^\circ(800)}{800} = -0.095992 + (-41.16)(-0.0021040) = -0.095992 + 0.086601 = -0.009391\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta_{\mathrm{r}} G^\circ(800\;\mathrm{K}) = (800)(-0.009391) = -7.51\;\mathrm{kJ\cdot mol^{-1}}$$
Evaluating $K_p(800\;\mathrm{K})$ with $RT = (8.3145)(800) = 6.6516\;\mathrm{kJ\cdot mol^{-1}}$:
$$K_p(800\;\mathrm{K}) = \exp\!\left(-\dfrac{-7.51}{6.6516}\right) = e^{1.129} = 3.09$$
Because the reaction is exothermic, heating from $298\;\mathrm{K}$ to $800\;\mathrm{K}$ drops $K_p$ by four orders of magnitude, motivating two-stage industrial reactors (fast high-temperature shift followed by thermodynamically favorable low-temperature shift).`,
        },
        {
          id: 'chem-13-5-ex3',
          number: '13.5.3',
          title: String.raw`Deriving the Internal Pressure $\pi_T = \left(\dfrac{\partial U}{\partial V}\right)_T$ from a Maxwell Relation`,
          promptTex: String.raw`(a) Starting from $dU = T\,dS - P\,dV$ and the Helmholtz Maxwell relation $\left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V$, derive the **thermodynamic equation of state** for the internal pressure $\pi_T \equiv \left(\dfrac{\partial U}{\partial V}\right)_T$. (b) Evaluate $\pi_T$ for an ideal gas and for a van der Waals gas, $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$.`,
          stepsNote: String.raw`Divide $dU = T\,dS - P\,dV$ by $dV$ at constant $T$ and substitute the Maxwell relation.`,
          solutionTex: String.raw`**(a) Thermodynamic Equation of State:**
Dividing $dU = T\,dS - P\,dV$ by $dV$ at constant temperature $T$:
$$\pi_T = \left(\dfrac{\partial U}{\partial V}\right)_T = T\left(\dfrac{\partial S}{\partial V}\right)_T - P$$
Substituting the Helmholtz Maxwell relation $\left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V$:
$$\pi_T = T\left(\dfrac{\partial P}{\partial T}\right)_V - P$$

**(b) Ideal Gas vs. van der Waals Gas:**
- **Ideal gas** ($P = \dfrac{nRT}{V}$): $\left(\dfrac{\partial P}{\partial T}\right)_V = \dfrac{nR}{V} = \dfrac{P}{T}$, so:
$$\pi_T = T\left(\dfrac{P}{T}\right) - P = 0$$
This proves rigorously that internal energy $U$ of an ideal gas depends **only on temperature** (Joule's law).
- **van der Waals gas** ($P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$): $\left(\dfrac{\partial P}{\partial T}\right)_{V_m} = \dfrac{R}{V_m - b}$, so:
$$\pi_T = T\left(\dfrac{R}{V_m - b}\right) - \left(\dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}\right) = +\dfrac{a}{V_m^2}$$
The internal pressure depends solely on the attractive van der Waals parameter $a$ (pulling molecules apart against intermolecular attractions increases internal energy).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-5-pp1',
          number: '13.5.1',
          title: String.raw`Isothermal Compression of Liquid Water vs. Ideal Nitrogen Gas`,
          difficulty: 'Foundational',
          promptTex: String.raw`Compute the change in molar Gibbs energy $\Delta G_m$ when pressure increases isothermally at $298.15\;\mathrm{K}$ from $1.00\;\mathrm{bar}$ to $100.0\;\mathrm{bar}$ for (a) incompressible liquid water ($V_m = 18.07\;\mathrm{cm^3\cdot mol^{-1}}$), and (b) ideal $\ce{N2(g)}$.`,
          hintTex: String.raw`Use $\Delta G_m = V_m \Delta P$ (with $1\;\mathrm{bar} = 10^5\;\mathrm{Pa}$ and $1\;\mathrm{cm^3} = 10^{-6}\;\mathrm{m^3}$) for water and $\Delta G_m = RT\ln(P_2/P_1)$ for $\ce{N2}$.`,
          solutionTex: String.raw`**(a) Liquid Water:**
$$\Delta G_m = (18.07 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}})(99.0 \times 10^5\;\mathrm{Pa}) = +178.9\;\mathrm{J\cdot mol^{-1}} = +0.179\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Ideal $\ce{N2(g)}$:**
$$\Delta G_m = (8.3145)(298.15)\ln\!\left(\dfrac{100.0}{1.00}\right) = (2.4790\;\mathrm{kJ\cdot mol^{-1}})(4.6052) = +11.42\;\mathrm{kJ\cdot mol^{-1}}$$
The gas-phase chemical potential responds $64$ times more strongly to the same hundredfold pressure jump than liquid water.`,
        },
        {
          id: 'chem-13-5-pp2',
          number: '13.5.2',
          title: String.raw`Gibbs-Helmholtz Calculation of Haber Synthesis at Reactor Temperature ($700\;\mathrm{K}$)`,
          difficulty: 'Standard',
          promptTex: String.raw`For $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$, $\Delta_{\mathrm{r}} G^\circ(298.15\;\mathrm{K}) = -32.90\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} H^\circ = -92.22\;\mathrm{kJ\cdot mol^{-1}}$. Assuming constant $\Delta_{\mathrm{r}} H^\circ$, calculate $\Delta_{\mathrm{r}} G^\circ$ and $K_p$ at a typical industrial reactor temperature of $700\;\mathrm{K}$.`,
          hintTex: String.raw`Apply the integrated Gibbs-Helmholtz equation from $T_1 = 298.15\;\mathrm{K}$ to $T_2 = 700\;\mathrm{K}$.`,
          solutionTex: String.raw`$$\dfrac{\Delta_{\mathrm{r}} G^\circ(700)}{700} = \dfrac{-32.90}{298.15} + (-92.22)\left(\dfrac{1}{700} - \dfrac{1}{298.15}\right)$$
$$\dfrac{\Delta_{\mathrm{r}} G^\circ(700)}{700} = -0.11035 + (-92.22)(-0.0019254) = -0.11035 + 0.17756 = +0.06721\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta_{\mathrm{r}} G^\circ(700\;\mathrm{K}) = (700)(+0.06721) = +47.05\;\mathrm{kJ\cdot mol^{-1}}$$
With $RT = (8.3145)(700) = 5.8202\;\mathrm{kJ\cdot mol^{-1}}$:
$$K_p(700\;\mathrm{K}) = \exp\!\left(-\dfrac{+47.05}{5.8202}\right) = e^{-8.084} = 3.08 \times 10^{-4}$$`,
        },
        {
          id: 'chem-13-5-pp3',
          number: '13.5.3',
          title: String.raw`Kirchhoff-Corrected Gibbs-Helmholtz Equation for Constant $\Delta_{\mathrm{r}} C_P^\circ \ne 0$`,
          difficulty: 'Derivation',
          promptTex: String.raw`When a reaction spans a wide temperature range, $\Delta_{\mathrm{r}} H^\circ(T)$ varies according to Kirchhoff's law: $\Delta_{\mathrm{r}} H^\circ(T) = \Delta_{\mathrm{r}} H^\circ(T_1) + \Delta_{\mathrm{r}} C_P^\circ (T - T_1)$ for constant $\Delta_{\mathrm{r}} C_P^\circ$. Integrate the differential Gibbs-Helmholtz equation from $T_1$ to $T$ to obtain the exact closed-form expression for $\Delta_{\mathrm{r}} G^\circ(T)$.`,
          hintTex: String.raw`Write $\Delta_{\mathrm{r}} H^\circ(T) = \Delta H_0 + \Delta_{\mathrm{r}} C_P^\circ T$ where $\Delta H_0 \equiv \Delta_{\mathrm{r}} H^\circ(T_1) - \Delta_{\mathrm{r}} C_P^\circ T_1$, divide by $-T^2$, and integrate term by term.`,
          solutionTex: String.raw`Define the constant $\Delta H_0 = \Delta_{\mathrm{r}} H^\circ(T_1) - \Delta_{\mathrm{r}} C_P^\circ T_1$, so that $\Delta_{\mathrm{r}} H^\circ(T) = \Delta H_0 + \Delta_{\mathrm{r}} C_P^\circ T$. Substituting into the Gibbs-Helmholtz equation:
$$\dfrac{d(\Delta_{\mathrm{r}} G^\circ / T)}{dT} = -\dfrac{\Delta H_0}{T^2} - \dfrac{\Delta_{\mathrm{r}} C_P^\circ}{T}$$
Integrating from $T_1$ to $T$:
$$\dfrac{\Delta_{\mathrm{r}} G^\circ(T)}{T} - \dfrac{\Delta_{\mathrm{r}} G^\circ(T_1)}{T_1} = \Delta H_0 \left(\dfrac{1}{T} - \dfrac{1}{T_1}\right) - \Delta_{\mathrm{r}} C_P^\circ \ln\!\left(\dfrac{T}{T_1}\right)$$
Multiplying through by $T$ and expanding $\Delta H_0 = \Delta_{\mathrm{r}} H^\circ(T_1) - \Delta_{\mathrm{r}} C_P^\circ T_1$:
$$\Delta_{\mathrm{r}} G^\circ(T) = \dfrac{T}{T_1}\Delta_{\mathrm{r}} G^\circ(T_1) + \Delta_{\mathrm{r}} H^\circ(T_1)\left(1 - \dfrac{T}{T_1}\right) + \Delta_{\mathrm{r}} C_P^\circ \left[T - T_1 - T\ln\!\left(\dfrac{T}{T_1}\right)\right]$$
Setting $\Delta_{\mathrm{r}} C_P^\circ = 0$ recovers the constant-enthalpy Gibbs-Helmholtz formula immediately.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Fundamental Differential of $G$',
          formulaTex: String.raw`dG = -S\,dT + V\,dP, \qquad \left(\dfrac{\partial G}{\partial T}\right)_P = -S, \qquad \left(\dfrac{\partial G}{\partial P}\right)_T = V`,
          conditionNote: String.raw`Closed system of fixed composition with $P$-$V$ work only.`,
        },
        {
          name: 'Gibbs and Helmholtz Maxwell Relations',
          formulaTex: String.raw`\left(\dfrac{\partial S}{\partial P}\right)_T = -\left(\dfrac{\partial V}{\partial T}\right)_P, \qquad \left(\dfrac{\partial S}{\partial V}\right)_T = \left(\dfrac{\partial P}{\partial T}\right)_V`,
          conditionNote: String.raw`Derived from mixed second derivatives of $G(T,P)$ and $A(T,V)$.`,
        },
        {
          name: 'Gibbs-Helmholtz Equation',
          formulaTex: String.raw`\left[\dfrac{\partial (\Delta_{\mathrm{r}} G^\circ / T)}{\partial T}\right]_P = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{T^2}, \qquad \dfrac{\Delta_{\mathrm{r}} G^\circ(T_2)}{T_2} - \dfrac{\Delta_{\mathrm{r}} G^\circ(T_1)}{T_1} = \Delta_{\mathrm{r}} H^\circ\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: String.raw`Integrated form assumes constant $\Delta_{\mathrm{r}} H^\circ$ over $[T_1, T_2]$.`,
        },
        {
          name: 'van ’t Hoff Equation',
          formulaTex: String.raw`\dfrac{d\ln K}{dT} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{R T^2}, \qquad \ln\!\left(\dfrac{K_2}{K_1}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: String.raw`Follows directly from substituting $\Delta_{\mathrm{r}} G^\circ / T = -R\ln K$ into Gibbs-Helmholtz.`,
        },
      ],
      commonMistakes: [
        String.raw`Differentiating $\Delta_{\mathrm{r}} G^\circ(T)$ instead of $\dfrac{\Delta_{\mathrm{r}} G^\circ(T)}{T}$ in the Gibbs-Helmholtz equation (remember $\dfrac{d\Delta_{\mathrm{r}} G^\circ}{dT} = -\Delta_{\mathrm{r}} S^\circ$, not $-\dfrac{\Delta_{\mathrm{r}} H^\circ}{T^2}$).`,
        String.raw`Forgetting to convert $\mathrm{cm^3\cdot mol^{-1}}$ to $\mathrm{m^3\cdot mol^{-1}}$ ($10^{-6}$) and $\mathrm{bar}$ to $\mathrm{Pa}$ ($10^5$) when evaluating $\Delta G_m = V_m \Delta P$ in $\mathrm{J\cdot mol^{-1}}$.`,
        String.raw`Reversing the sign of $\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ in the integrated Gibbs-Helmholtz or van 't Hoff equation.`,
      ],
    },
    {
      id: 'chem-13-6',
      chapterNumber: 13,
      sectionCode: '13.6',
      title: 'Real Gases, Fugacity, and Statistical Thermodynamics of Partition Functions',
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-13-1', 'chem-13-3', 'chem-13-5'],
      mathConnections: [
        {
          sectionId: '12-4',
          sectionCode: '12.4',
          label: 'Stirling Asymptotics and Microstates',
          context: 'Apply Stirling’s formula to N! in Q = q^N / N! to derive the Sackur-Tetrode ideal-gas entropy.',
        },
        {
          sectionId: '16-3',
          sectionCode: '16.3',
          label: 'Maximum-Entropy Distributions',
          context: 'Derive the canonical Boltzmann distribution p_i = g_i e^(-β ε_i) / q and canonical partition function.',
        },
      ],
      learningObjectives: [
        String.raw`Define **fugacity** $f = \phi P$ for real gases and evaluate the **fugacity coefficient** $\phi$ from compressibility-factor integration $\ln\phi = \int_0^P \dfrac{Z - 1}{P'}\,dP'$ and the virial approximation $\ln\phi \approx \dfrac{B(T)P}{RT}$.`,
        String.raw`Define the **molecular canonical partition function** $q = \sum_i g_i e^{-\beta \varepsilon_i}$ and derive macroscopic $U$, $A$, and $S$ from $Q = \dfrac{q^N}{N!}$.`,
        String.raw`Factorize $q = q_{\mathrm{trans}} q_{\mathrm{rot}} q_{\mathrm{vib}} q_{\mathrm{elec}}$ and calculate exact absolute entropies of monatomic ideal gases using the **Sackur-Tetrode equation**.`,
        String.raw`Express the equilibrium constant $K(T)$ in terms of molecular partition functions and zero-point energy separation $\Delta E_0$.`,
      ],
      overviewTex: String.raw`This capstone section extends chemical thermodynamics in two essential directions. First, at high industrial pressures (such as $200\;\mathrm{bar}$ ammonia reactors), intermolecular forces cause real gases to deviate from $\mu = \mu^\circ + RT\ln(P/P^\circ)$; replacing pressure with **fugacity** $f = \phi P$ preserves exact thermodynamic equations. Second, **statistical thermodynamics** bridges the microscopic quantum energy levels of Chapters 8 to 11 directly to macroscopic $U, S, A, G$, and $K$ through a single generating function: the **canonical partition function** $q$.`,
      lectureBlocks: [
        {
          id: 'chem-13-6-b1',
          heading: '1. Real Gases, Fugacity ($f = \\phi P$), and the Compressibility Integral',
          bodyTex: String.raw`For a real gas, $V_m \ne \dfrac{RT}{P}$, so integrating $d\mu = V_m\,dP$ no longer produces $RT\ln(P/P^\circ)$. To retain the clean ideal-gas structure while remaining exact at all pressures, G. N. Lewis defined the effective thermodynamic pressure, **fugacity** $f$:
$$\mu(T, P) = \mu^\circ(T) + R T \ln\!\left(\dfrac{f}{P^\circ}\right), \qquad \lim_{P \to 0} \dfrac{f}{P} = 1$$
The dimensionless **fugacity coefficient** $\phi \equiv \dfrac{f}{P}$ measures non-ideality. Subtracting $d\mu_{\mathrm{ideal}} = \dfrac{RT}{P}\,dP$ from $d\mu_{\mathrm{real}} = V_m\,dP$ and integrating from $P' = 0$ (where $\phi = 1$) to $P$ yields the exact compressibility-factor formula ($Z = \dfrac{P V_m}{RT}$):
$$\ln\phi = \int_0^P \dfrac{V_m - V_{m,\mathrm{ideal}}}{RT}\,dP' = \int_0^P \dfrac{Z(T, P') - 1}{P'}\,dP'$$
At low to moderate pressures where the truncated virial equation $Z \approx 1 + \dfrac{B(T)P}{RT}$ applies, this integral evaluates immediately to:
$$\ln\phi \approx \dfrac{B(T) P}{R T} \iff \phi \approx \exp\!\left(\dfrac{B(T) P}{R T}\right)$$
- **$\phi < 1$ ($B < 0$, $Z < 1$):** Attractive intermolecular forces dominate, lowering $\mu$ below the ideal-gas value ($f < P$).
- **$\phi > 1$ ($B > 0$, $Z > 1$):** Short-range repulsive excluded volume dominates at very high pressure, raising $\mu$ above the ideal-gas value ($f > P$).

In real gas-phase equilibria, the exact thermodynamic equilibrium constant is $K = K_\phi K_p$, where $K_\phi = \prod_i \phi_i^{\nu_i}$.`,
        },
        {
          id: 'chem-13-6-b2',
          heading: '2. Canonical Partition Function $q$, Boltzmann Distribution, and Macroscopic Bridges',
          bodyTex: String.raw`For a molecule with discrete quantum energy levels $\varepsilon_i$ (measured relative to its ground state $\varepsilon_0 = 0$) and degeneracies $g_i$ in thermal equilibrium at temperature $T$ ($\beta \equiv \dfrac{1}{k_B T}$), the **molecular canonical partition function** is the Boltzmann-weighted sum over all states:
$$q(T, V) = \sum_i g_i e^{-\beta \varepsilon_i}$$
The fraction of molecules occupying level $i$ is the **Boltzmann distribution**:
$$p_i = \dfrac{N_i}{N} = \dfrac{g_i e^{-\beta \varepsilon_i}}{q}$$
Physically, $q$ counts the effective number of quantum states thermally accessible to a single molecule at temperature $T$ ($q \to g_0$ as $T \to 0$, and $q$ grows rapidly as $k_B T$ exceeds level spacings).

For a macroscopic gas of $N$ **indistinguishable**, non-interacting molecules, the system canonical partition function is $Q(N, V, T) = \dfrac{q^N}{N!}$ (the $\dfrac{1}{N!}$ factor eliminates overcounting permutations of identical particles and prevents the Gibbs mixing paradox). Every equilibrium thermodynamic function follows directly by differentiating $\ln Q$:
$$U - U_0 = -\left(\dfrac{\partial \ln Q}{\partial \beta}\right)_{N,V} = N k_B T^2 \left(\dfrac{\partial \ln q}{\partial T}\right)_V$$
$$A - U_0 = -k_B T \ln Q, \qquad S = \dfrac{U - A}{T} = \dfrac{U - U_0}{T} + k_B \ln Q$$`,
        },
        {
          id: 'chem-13-6-b3',
          heading: '3. Mode Factorization, Sackur-Tetrode Entropy, and Statistical Equilibrium Constants',
          bodyTex: String.raw`To a high approximation (Born-Oppenheimer and rigid-rotor/harmonic-oscillator separation), a molecule's total energy is additive ($\varepsilon = \varepsilon_{\mathrm{trans}} + \varepsilon_{\mathrm{rot}} + \varepsilon_{\mathrm{vib}} + \varepsilon_{\mathrm{elec}}$), so the molecular partition function **factorizes** cleanly:
$$q = q_{\mathrm{trans}}\,q_{\mathrm{rot}}\,q_{\mathrm{vib}}\,q_{\mathrm{elec}}$$

$$\begin{array}{lll}
\hline
\textbf{Degree of Freedom} & \textbf{Partition Function Expression} & \textbf{Parameters} \\
\hline
\text{Translation (3D)} & q_{\mathrm{trans}} = \dfrac{V}{\Lambda^3}, \quad \Lambda = \dfrac{h}{\sqrt{2\pi m k_B T}} & \Lambda\text{: thermal de Broglie wavelength} \\
\text{Rotation (linear, } T \gg \Theta_{\mathrm{rot}}\text{)} & q_{\mathrm{rot}} = \dfrac{T}{\sigma \Theta_{\mathrm{rot}}}, \quad \Theta_{\mathrm{rot}} = \dfrac{h^2}{8\pi^2 I k_B} & \sigma = 1\text{ (hetero), } 2\text{ (homo)} \\
\text{Vibration (per mode, }\varepsilon_0 = 0\text{)} & q_{\mathrm{vib}} = \dfrac{1}{1 - e^{-\Theta_{\mathrm{vib}}/T}}, \quad \Theta_{\mathrm{vib}} = \dfrac{h\nu}{k_B} & \text{Relative to zero-point energy} \\
\text{Electronic} & q_{\mathrm{elec}} \approx g_0 & g_0\text{: ground-state degeneracy} \\
\hline
\end{array}$$

For $1\;\mathrm{mol}$ of a monatomic ideal gas ($g_0 = 1$, $U - U_0 = \dfrac{3}{2}RT$), substituting $Q = \dfrac{(V/\Lambda^3)^{N_A}}{N_A!}$ and Stirling's formula ($\ln N_A! \approx N_A\ln N_A - N_A$) into $S = \dfrac{U - U_0}{T} + k_B \ln Q$ produces the **Sackur-Tetrode equation**:
$$S_m(T, P) = R \left[\ln\!\left(\dfrac{k_B T}{P \Lambda^3}\right) + \dfrac{5}{2}\right]$$
Evaluating this equation at $P^\circ = 1\;\mathrm{bar}$ reproduces experimental Third-Law calorimetric entropies of noble gases from fundamental constants ($h, k_B, m$) alone.

Finally, setting the chemical potentials $\mu_i = -k_B T \ln(q_i / N_i) + \varepsilon_{0,i}$ equal across a chemical reaction $\ce{A <=> B}$ (where $\Delta E_0 = N_A(\varepsilon_{0,\ce{B}} - \varepsilon_{0,\ce{A}})$ is the molar zero-point energy difference) yields the **statistical equilibrium constant**:
$$K(T) = \dfrac{q_{\ce{B}}/V}{q_{\ce{A}}/V}\,\exp\!\left(-\dfrac{\Delta E_0}{R T}\right)$$
More generally, $K_c(T) = \left[\prod_i \left(\dfrac{q_i}{N_A V}\right)^{\nu_i}\right] e^{-\Delta E_0 / (RT)}$. Equilibrium reflects a competition between two microscopic factors: the Boltzmann factor $e^{-\Delta E_0 / RT}$ favors the lower-energy species, whereas the partition-function ratio favors the species with the higher density of thermally accessible quantum states (higher entropy).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-13-6-ex1',
          number: '13.6.1',
          title: String.raw`Fugacity and Non-Ideal Chemical Potential of Ammonia at $200\;\mathrm{bar}$`,
          promptTex: String.raw`At $T = 500\;\mathrm{K}$, the second virial coefficient of gaseous ammonia is $B = -67.0\;\mathrm{cm^3\cdot mol^{-1}}$. Using the virial approximation $\ln\phi \approx \dfrac{BP}{RT}$, calculate (a) the fugacity coefficient $\phi$ and fugacity $f$ of $\ce{NH3(g)}$ at $P = 200\;\mathrm{bar}$, and (b) the non-ideal shift $\mu_{\mathrm{real}} - \mu_{\mathrm{ideal}} = RT\ln\phi$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
          stepsNote: String.raw`Use coherent SI units: $B = -67.0 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}$ and $P = 200 \times 10^5\;\mathrm{Pa} = 2.00 \times 10^7\;\mathrm{Pa}$.`,
          solutionTex: String.raw`**(a) Fugacity Coefficient and Fugacity:**
$$\ln\phi \approx \dfrac{B P}{R T} = \dfrac{(-67.0 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}})(2.00 \times 10^7\;\mathrm{Pa})}{(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(500\;\mathrm{K})} = \dfrac{-1340}{4157.2} = -0.3223$$
$$\phi = e^{-0.3223} = 0.7245$$
$$f = \phi P = (0.7245)(200\;\mathrm{bar}) = 144.9\;\mathrm{bar}$$
Because $\ce{NH3}$ molecules experience strong dipole-dipole and hydrogen-bonding attractions ($B < 0$), ammonia behaves thermodynamically at $200\;\mathrm{bar}$ like an ideal gas at only $144.9\;\mathrm{bar}$.

**(b) Non-Ideal Chemical Potential Shift:**
$$\mu_{\mathrm{real}} - \mu_{\mathrm{ideal}} = R T \ln\phi = (4.1572\;\mathrm{kJ\cdot mol^{-1}})(-0.3223) = -1.34\;\mathrm{kJ\cdot mol^{-1}}$$
Because attractive stabilization lowers $\mu(\ce{NH3})$ more strongly than $\mu(\ce{N2})$ or $\mu(\ce{H2})$, real-gas non-ideality actually **increases** equilibrium ammonia yield in high-pressure Haber reactors relative to ideal-gas predictions.`,
        },
        {
          id: 'chem-13-6-ex2',
          number: '13.6.2',
          title: String.raw`Sackur-Tetrode Prediction of the Standard Molar Entropy of Argon Gas`,
          promptTex: String.raw`Calculate the standard molar entropy $S^\circ$ of gaseous argon ($M = 39.948\;\mathrm{g\cdot mol^{-1}}$, electronic ground state $^1S_0$ with $g_0 = 1$) at $T = 298.15\;\mathrm{K}$ and $P^\circ = 1.000\;\mathrm{bar} = 1.000 \times 10^5\;\mathrm{Pa}$ directly from the Sackur-Tetrode equation, and compare with the experimental calorimetric value $154.84\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
          stepsNote: String.raw`Compute the single-atom mass $m = \dfrac{M}{N_A}$ in $\mathrm{kg}$, find $\Lambda = \dfrac{h}{\sqrt{2\pi m k_B T}}$ in $\mathrm{m}$, and substitute into $S^\circ = R\left[\ln\!\left(\dfrac{k_B T}{P^\circ \Lambda^3}\right) + \dfrac{5}{2}\right]$.`,
          solutionTex: String.raw`**Step 1 (Atomic Mass and Thermal de Broglie Wavelength $\Lambda$):**
$$m = \dfrac{39.948 \times 10^{-3}\;\mathrm{kg\cdot mol^{-1}}}{6.02214 \times 10^{23}\;\mathrm{mol^{-1}}} = 6.6335 \times 10^{-26}\;\mathrm{kg}$$
$$\Lambda = \dfrac{6.62607 \times 10^{-34}\;\mathrm{J\cdot s}}{\sqrt{2\pi (6.6335 \times 10^{-26}\;\mathrm{kg})(1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}})(298.15\;\mathrm{K})}} = 1.5997 \times 10^{-11}\;\mathrm{m} = 16.00\;\mathrm{pm}$$

**Step 2 (Translational Ratio and Sackur-Tetrode Entropy):**
$$\dfrac{k_B T}{P^\circ \Lambda^3} = \dfrac{(1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}})(298.15\;\mathrm{K})}{(1.000 \times 10^5\;\mathrm{Pa})(1.5997 \times 10^{-11}\;\mathrm{m})^3} = \dfrac{4.1164 \times 10^{-21}}{4.0937 \times 10^{-28}} = 1.0056 \times 10^7$$
$$\ln\!\left(1.0056 \times 10^7\right) = 16.1237$$
$$S^\circ(298.15\;\mathrm{K}) = (8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})\left(16.1237 + 2.5000\right) = 154.85\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
The first-principles statistical calculation ($154.85\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) matches experimental Third-Law calorimetry ($154.84\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) to four significant figures.`,
        },
        {
          id: 'chem-13-6-ex3',
          number: '13.6.3',
          title: String.raw`Statistical Equilibrium Constant of an Isomerization Driven by Partition-Function Entropy`,
          promptTex: String.raw`Consider the gas-phase conformational isomerization $\ce{A(g) <=> B(g)}$ at $T = 300\;\mathrm{K}$. Isomer $\ce{B}$ lies $\Delta E_0 = +4.00\;\mathrm{kJ\cdot mol^{-1}}$ **higher** in zero-point energy than $\ce{A}$, but its softer low-frequency torsional modes give a molecular partition-function ratio $\dfrac{q_{\ce{B}}}{q_{\ce{A}}} = 6.00$ at $300\;\mathrm{K}$. Calculate $K$, $\Delta_{\mathrm{r}} G^\circ$, and the entropic contribution $R\ln(q_{\ce{B}}/q_{\ce{A}})$, and explain why the higher-energy isomer dominates at equilibrium.`,
          stepsNote: String.raw`Use $K = \left(\dfrac{q_{\ce{B}}}{q_{\ce{A}}}\right)e^{-\Delta E_0 / RT}$ with $RT = (8.3145)(300) = 2.4943\;\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**Step 1 (Boltzmann Factor and Equilibrium Constant):**
$$\exp\!\left(-\dfrac{\Delta E_0}{RT}\right) = \exp\!\left(-\dfrac{4.00}{2.4943}\right) = e^{-1.6036} = 0.2012$$
$$K = (6.00)(0.2012) = 1.207$$

**Step 2 (Gibbs Energy and Entropy Decomposition):**
$$\Delta_{\mathrm{r}} G^\circ = -RT\ln K = -(2.4943)\ln(1.207) = -0.469\;\mathrm{kJ\cdot mol^{-1}}$$
The statistical entropy advantage of isomer $\ce{B}$ is:
$$\Delta_{\mathrm{r}} S^\circ_{\mathrm{stat}} = R\ln\!\left(\dfrac{q_{\ce{B}}}{q_{\ce{A}}}\right) = (8.3145)\ln(6.00) = +14.90\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Check: $\Delta E_0 - T\Delta_{\mathrm{r}} S^\circ_{\mathrm{stat}} = 4.00 - (300)(0.01490) = 4.00 - 4.47 = -0.47\;\mathrm{kJ\cdot mol^{-1}}$. Although isomer $\ce{B}$ is energetically uphill by $4.00\;\mathrm{kJ\cdot mol^{-1}}$, its sixfold denser manifold of thermally accessible quantum states makes $K > 1$ and $\Delta_{\mathrm{r}} G^\circ < 0$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-13-6-pp1',
          number: '13.6.1',
          title: String.raw`Thermal de Broglie Wavelength and Sackur-Tetrode Entropy of Helium`,
          difficulty: 'Foundational',
          promptTex: String.raw`For helium gas ($M = 4.0026\;\mathrm{g\cdot mol^{-1}}$, $g_0 = 1$) at $298.15\;\mathrm{K}$ and $1.000\;\mathrm{bar}$, compute (a) the thermal de Broglie wavelength $\Lambda$ in $\mathrm{pm}$, (b) the dimensionless translational ratio $\dfrac{k_B T}{P^\circ \Lambda^3}$, and (c) the standard molar entropy $S^\circ$.`,
          hintTex: String.raw`Because $\Lambda \propto m^{-1/2}$, helium has a noticeably longer thermal wavelength than argon, yielding a smaller translational entropy.`,
          solutionTex: String.raw`**(a) Thermal de Broglie Wavelength:**
$$m = \dfrac{4.0026 \times 10^{-3}}{6.02214 \times 10^{23}} = 6.6465 \times 10^{-27}\;\mathrm{kg}$$
$$\Lambda = \dfrac{6.62607 \times 10^{-34}}{\sqrt{2\pi (6.6465 \times 10^{-27})(1.38065 \times 10^{-23})(298.15)}} = 5.054 \times 10^{-11}\;\mathrm{m} = 50.54\;\mathrm{pm}$$

**(b) Translational Ratio:**
$$\dfrac{k_B T}{P^\circ \Lambda^3} = \dfrac{4.1164 \times 10^{-21}}{(1.000 \times 10^5)(5.054 \times 10^{-11})^3} = 3.189 \times 10^5$$

**(c) Standard Molar Entropy:**
$$S^\circ = (8.3145)\left[\ln(3.189 \times 10^5) + 2.500\right] = (8.3145)(12.673 + 2.500) = 126.15\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
This matches the NIST tabulated experimental value ($126.15\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) identically.`,
        },
        {
          id: 'chem-13-6-pp2',
          number: '13.6.2',
          title: String.raw`Fugacity of High-Pressure Natural Gas (Methane) at $100\;\mathrm{bar}$`,
          difficulty: 'Standard',
          promptTex: String.raw`At $300\;\mathrm{K}$, the second virial coefficient of methane ($\ce{CH4}$) is $B = -42.8\;\mathrm{cm^3\cdot mol^{-1}}$. Using the virial approximation, calculate the fugacity coefficient $\phi$ and fugacity $f$ of methane at $100\;\mathrm{bar}$, and state whether attractive or repulsive forces dominate.`,
          hintTex: String.raw`Substitute $B = -42.8 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}}$ and $P = 1.00 \times 10^7\;\mathrm{Pa}$ into $\ln\phi \approx \dfrac{BP}{RT}$.`,
          solutionTex: String.raw`$$\ln\phi \approx \dfrac{(-42.8 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}})(1.00 \times 10^7\;\mathrm{Pa})}{(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(300\;\mathrm{K})} = \dfrac{-428}{2494.3} = -0.1716$$
$$\phi = e^{-0.1716} = 0.8423, \qquad f = \phi P = (0.8423)(100\;\mathrm{bar}) = 84.2\;\mathrm{bar}$$
Because $\phi < 1$ ($B < 0$), London dispersion attractions dominate over excluded-volume repulsion at $300\;\mathrm{K}$ and $100\;\mathrm{bar}$.`,
        },
        {
          id: 'chem-13-6-pp3',
          number: '13.6.3',
          title: String.raw`Deriving the Sackur-Tetrode Equation from $Q = \dfrac{q_{\mathrm{trans}}^N}{N!}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from $Q = \dfrac{1}{N!}\left(\dfrac{V}{\Lambda^3}\right)^N$ with $\Lambda = \dfrac{h}{\sqrt{2\pi m k_B T}}$, apply Stirling's approximation ($\ln N! \approx N\ln N - N$), evaluate $U = k_B T^2 \left(\dfrac{\partial \ln Q}{\partial T}\right)_{N,V}$, and derive the molar Sackur-Tetrode equation $S_m = R\left[\ln\!\left(\dfrac{k_B T}{P \Lambda^3}\right) + \dfrac{5}{2}\right]$.`,
          hintTex: String.raw`Note that $\Lambda \propto T^{-1/2}$, so $\ln(V/\Lambda^3) = \ln V + \dfrac{3}{2}\ln T + \text{const}$ when differentiating with respect to $T$.`,
          solutionTex: String.raw`Taking the logarithm of $Q$ and applying Stirling's formula:
$$\ln Q = N\ln\!\left(\dfrac{V}{\Lambda^3}\right) - (N\ln N - N) = N\left[\ln\!\left(\dfrac{V}{N\Lambda^3}\right) + 1\right]$$
Since $\Lambda^{-3} \propto T^{3/2}$, differentiating $\ln Q$ with respect to $T$ at fixed $N, V$ gives:
$$\left(\dfrac{\partial \ln Q}{\partial T}\right)_{N,V} = \dfrac{3 N}{2 T} \implies U = k_B T^2\left(\dfrac{3 N}{2 T}\right) = \dfrac{3}{2} N k_B T$$
Substituting $U$ and $\ln Q$ into $S = \dfrac{U}{T} + k_B \ln Q$:
$$S = \dfrac{3}{2} N k_B + N k_B \left[\ln\!\left(\dfrac{V}{N \Lambda^3}\right) + 1\right] = N k_B \left[\ln\!\left(\dfrac{V}{N \Lambda^3}\right) + \dfrac{5}{2}\right]$$
For $1\;\mathrm{mol}$ ($N = N_A$, $N_A k_B = R$), substituting the ideal-gas relation $\dfrac{V}{N} = \dfrac{k_B T}{P}$ yields the Sackur-Tetrode equation:
$$S_m(T, P) = R\left[\ln\!\left(\dfrac{k_B T}{P \Lambda^3}\right) + \dfrac{5}{2}\right]$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Fugacity and Compressibility Integral',
          formulaTex: String.raw`\mu = \mu^\circ + R T \ln\!\left(\dfrac{f}{P^\circ}\right), \qquad \ln\phi = \ln\!\left(\dfrac{f}{P}\right) = \int_0^P \dfrac{Z - 1}{P'}\,dP' \approx \dfrac{B(T)P}{RT}`,
          conditionNote: String.raw`Virial form valid at low to moderate pressures; $\phi < 1$ reflects dominant attractions.`,
        },
        {
          name: 'Canonical Partition Function and Thermodynamics',
          formulaTex: String.raw`q = \sum_i g_i e^{-\beta \varepsilon_i}, \qquad Q = \dfrac{q^N}{N!}, \qquad A - U_0 = -k_B T \ln Q, \qquad S = \dfrac{U - U_0}{T} + k_B \ln Q`,
          conditionNote: String.raw`Valid for $N$ indistinguishable, non-interacting gas molecules; $\beta = \dfrac{1}{k_B T}$.`,
        },
        {
          name: 'Sackur-Tetrode Equation',
          formulaTex: String.raw`S_m(T, P) = R\left[\ln\!\left(\dfrac{k_B T}{P \Lambda^3}\right) + \dfrac{5}{2}\right], \qquad \Lambda = \dfrac{h}{\sqrt{2\pi m k_B T}}`,
          conditionNote: String.raw`Exact molar entropy of a monatomic ideal gas with non-degenerate electronic ground state ($g_0 = 1$).`,
        },
        {
          name: 'Statistical Equilibrium Constant',
          formulaTex: String.raw`K(T) = \dfrac{q_{\ce{B}}/V}{q_{\ce{A}}/V}\,\exp\!\left(-\dfrac{\Delta E_0}{R T}\right)`,
          conditionNote: String.raw`Shown for $\ce{A(g) <=> B(g)}$; combines energetic bias ($\Delta E_0$) and entropic state density ($q_{\ce{B}}/q_{\ce{A}}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Omitting $\dfrac{1}{N!}$ in $Q = \dfrac{q^N}{N!}$ for indistinguishable gas molecules, which makes entropy non-extensive and produces the Gibbs mixing paradox.`,
        String.raw`Using $P$ in $\mathrm{bar}$ instead of $\mathrm{Pa}$ ($1\;\mathrm{bar} = 10^5\;\mathrm{Pa}$) inside $\dfrac{k_B T}{P\Lambda^3}$ or $\dfrac{BP}{RT}$.`,
        String.raw`Evaluating molecular partition functions $q_{\ce{A}}$ and $q_{\ce{B}}$ on different energy zeros without separating out the zero-point energy factor $e^{-\Delta E_0 / RT}$.`,
      ],
    },
  ],
};

export default chapter;
