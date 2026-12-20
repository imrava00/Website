import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 15,
  title: 'Principles of Chemical Equilibrium',
  subtitle: String.raw`Dynamic equilibrium, mass-action $K_c$, $K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}}$, and $K_x$; RICE tables and degree of dissociation $\alpha$; Le Chatelier's principle and van 't Hoff temperature dependence; reaction extent $G(\xi)$ and coupled equilibria; multiphase gas-solid equilibria; and industrial reactor optimization.`,
  sections: [
    {
      id: 'chem-15-1',
      chapterNumber: 15,
      sectionCode: '15.1',
      title: String.raw`Dynamic Equilibrium, Law of Mass Action ($K_c$, $K_p$, $K_x$), and Reaction Quotient ($Q$)`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-6-2', 'chem-6-4', 'chem-13-3'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy and Equilibrium Well',
          context: String.raw`Track reaction quotient $Q$ approaching $K^\circ$ at the minimum of $G(\xi)$.`,
        },
      ],
      learningObjectives: [
        String.raw`Define **dynamic equilibrium** from microscopic reversibility and express the dimensionless thermodynamic equilibrium constant $K^\circ$ using component activities $a_i$.`,
        String.raw`Write mass-action expressions for $K_c$, $K_p$, and $K_x$ directly from balanced equations, omitting pure solids and pure liquids ($a_i = 1$).`,
        String.raw`Convert among $K_p$, $K_c$, and $K_x$ via $K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}} = K_x P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}$, and apply algebraic rules for reversing ($K^{-1}$), scaling ($K^n$), and summing ($K_1 K_2$) reactions.`,
        String.raw`Compare the instantaneous **reaction quotient** $Q$ against $K$ using $\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q}{K}\right)$ to predict reaction direction.`,
      ],
      overviewTex: String.raw`Chemical equilibrium is a **dynamic** state in which forward and reverse reaction rates are identically equal, holding macroscopic concentrations and partial pressures constant in time. Thermodynamically, equilibrium is governed by a dimensionless constant $K^\circ$ constructed from activities $a_i$. Converting cleanly among $K_c$, $K_p$, and $K_x$, applying stoichiometric transformation rules, and testing $Q$ against $K$ establish the quantitative grammar of all chemical equilibria.`,
      lectureBlocks: [
        {
          id: 'chem-15-1-b1',
          heading: '1. Dynamic Equilibrium, Microscopic Reversibility, and Thermodynamic Activities',
          bodyTex: String.raw`In a closed vessel at constant temperature $T$, a reversible reaction does not halt at equilibrium; instead, reactant molecules continue forming products at the exact rate at which product molecules revert to reactants ($r_f = r_r$). For an **elementary** one-step reaction $\ce{a A + b B <=> c C + d D}$ with forward rate law $r_f = k_f[\ce{A}]^a[\ce{B}]^b$ and reverse rate law $r_r = k_r[\ce{C}]^c[\ce{D}]^d$, equating rates yields the concentration equilibrium constant:
$$K_c = \dfrac{k_f}{k_r} = \dfrac{[\ce{C}]_{\mathrm{eq}}^c [\ce{D}]_{\mathrm{eq}}^d}{[\ce{A}]_{\mathrm{eq}}^a [\ce{B}]_{\mathrm{eq}}^b}$$
By the principle of **microscopic reversibility**, every elementary step in a multi-step mechanism must independently satisfy detailed balance at equilibrium, guaranteeing that the overall mass-action expression depends strictly on the balanced net stoichiometry and not on the kinetic pathway.

In rigorous thermodynamics, the equilibrium constant $K^\circ$ is strictly **dimensionless** because every species enters through its dimensionless **activity** $a_i$ referenced to a standard state ($P^\circ = 1\;\mathrm{bar}$ for ideal gases, $c^\circ = 1\;\mathrm{mol\cdot L^{-1}}$ for ideal solutes, and $a_i = 1$ for pure solids and pure liquids):
$$K^\circ = \prod_i a_i^{\nu_i}, \qquad a_i = \begin{cases} \dfrac{P_i}{P^\circ} & \text{(ideal gas)} \\[6pt] \dfrac{[\mathrm{X}_i]}{c^\circ} & \text{(ideal solute)} \\[6pt] 1 & \text{(pure solid or pure liquid)} \end{cases}$$
where stoichiometric numbers satisfy $\nu_i > 0$ for products and $\nu_i < 0$ for reactants.`,
        },
        {
          id: 'chem-15-1-b2',
          heading: String.raw`2. Mass-Action Forms ($K_c$, $K_p$, $K_x$) and Algebraic Manipulation Rules`,
          bodyTex: String.raw`For a gas-phase reaction $a\ce{A(g)} + b\ce{B(g)} \rightleftharpoons c\ce{C(g)} + d\ce{D(g)}$ with net change in gaseous moles $\Delta n_{\mathrm{gas}} = (c + d) - (a + b)$, substituting the ideal-gas relation $P_i = [\mathrm{X}_i] R T$ and Dalton's law $P_i = x_i P_{\mathrm{tot}}$ connects the three common equilibrium constants:
$$K_p = \dfrac{P_{\ce{C}}^c P_{\ce{D}}^d}{P_{\ce{A}}^a P_{\ce{B}}^b} = K_c (R T)^{\Delta n_{\mathrm{gas}}}, \qquad K_p = K_x P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}, \qquad K_x = \dfrac{x_{\ce{C}}^c x_{\ce{D}}^d}{x_{\ce{A}}^a x_{\ce{B}}^b}$$
Notice an essential physical distinction: $K_p$ and $K_c$ depend **only on temperature $T$** (for ideal gases), whereas $K_x = K_p P_{\mathrm{tot}}^{-\Delta n_{\mathrm{gas}}}$ depends on **both $T$ and total pressure $P_{\mathrm{tot}}$** whenever $\Delta n_{\mathrm{gas}} \ne 0$. When converting $K_p$ and $K_c$, match the gas constant to the pressure standard ($R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$ for $\mathrm{atm}$; $R = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$ for $\mathrm{bar}$).

Because $K$ is a multiplicative product of powers of activities, modifying a balanced equation transforms $K$ algebraically:
$$\begin{array}{lll}
\hline
\textbf{Stoichiometric Operation} & \textbf{Transformed Constant} & \textbf{Thermodynamic Basis ($\Delta_{\mathrm{r}} G^\circ = -RT\ln K^\circ$)} \\
\hline
\text{Reverse reaction} & K_{\mathrm{rev}} = \dfrac{1}{K} & \Delta_{\mathrm{r}} G_{\mathrm{rev}}^\circ = -\Delta_{\mathrm{r}} G^\circ \\
\text{Multiply all coefficients by } n & K_{\mathrm{scaled}} = K^n & \Delta_{\mathrm{r}} G_{\mathrm{scaled}}^\circ = n\,\Delta_{\mathrm{r}} G^\circ \\
\text{Add steps } (1) + (2) & K_{\mathrm{net}} = K_1 K_2 & \Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ = \Delta_{\mathrm{r}} G_1^\circ + \Delta_{\mathrm{r}} G_2^\circ \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-15-1-b3',
          heading: String.raw`3. Heterogeneous Equilibria and the Reaction Quotient ($Q$ vs. $K$)`,
          bodyTex: String.raw`In **heterogeneous equilibria** involving multiple phases, pure solids and pure liquids have constant molar density and unit activity ($a = 1$) at moderate pressures, so they do not appear in $K$ or $Q$. For thermal limestone decomposition:
$$\ce{CaCO3(s) <=> CaO(s) + CO2(g)}, \qquad K_p = \dfrac{P_{\ce{CO2}}}{P^\circ}$$
As long as some $\ce{CaCO3(s)}$ and $\ce{CaO(s)}$ are physically present in the reactor, the equilibrium pressure $P_{\ce{CO2}}$ is uniquely fixed by $T$ and completely independent of the solid masses.

For any arbitrary non-equilibrium mixture, the **reaction quotient** $Q$ has the exact algebraic form of $K$ evaluated at instantaneous (non-equilibrium) pressures or concentrations. The thermodynamic driving force is:
$$\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q}{K^\circ}\right)$$
Three mutually exclusive regimes govern spontaneous direction:
1. **$Q < K^\circ$ ($\Delta_{\mathrm{r}} G < 0$):** Reactant excess relative to equilibrium; the reaction proceeds spontaneously in the **forward** direction (left to right) until $Q$ rises to $K^\circ$.
2. **$Q = K^\circ$ ($\Delta_{\mathrm{r}} G = 0$):** System is at **dynamic equilibrium**; no macroscopic net change occurs.
3. **$Q > K^\circ$ ($\Delta_{\mathrm{r}} G > 0$):** Product excess relative to equilibrium; the reaction proceeds spontaneously in the **reverse** direction (right to left) until $Q$ falls to $K^\circ$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-1-ex1',
          number: '15.1.1',
          title: String.raw`Interconverting $K_p$, $K_c$, and $K_x$ for $\ce{SO3}$ Dissociation`,
          promptTex: String.raw`At $1000\;\mathrm{K}$, the gas-phase equilibrium $\ce{2 SO3(g) <=> 2 SO2(g) + O2(g)}$ has $K_p = 3.40 \times 10^{-2}$ (in $\mathrm{atm}$). (a) Calculate $K_c$ at $1000\;\mathrm{K}$. (b) Find $K_p'$ for $\ce{SO2(g) + \dfrac{1}{2} O2(g) <=> SO3(g)}$. (c) Compute the mole-fraction constant $K_x$ for the original equation at a total equilibrium pressure of $P_{\mathrm{tot}} = 2.00\;\mathrm{atm}$.`,
          stepsNote: String.raw`Compute $\Delta n_{\mathrm{gas}} = (2 + 1) - 2 = +1$, use $R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$, and apply $K_p = K_x P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}$.`,
          solutionTex: String.raw`**(a) Concentration Constant $K_c$:**
With $\Delta n_{\mathrm{gas}} = (2 + 1) - 2 = +1$:
$$K_c = \dfrac{K_p}{(R T)^{\Delta n_{\mathrm{gas}}}} = \dfrac{3.40 \times 10^{-2}}{(0.082057)(1000)} = 4.14 \times 10^{-4}$$

**(b) Reversed and Halved Constant $K_p'$:**
Reversing inverts $K_p$ and multiplying by $\dfrac{1}{2}$ raises the result to the $\dfrac{1}{2}$ power:
$$K_p' = \left(\dfrac{1}{K_p}\right)^{1/2} = \dfrac{1}{\sqrt{3.40 \times 10^{-2}}} = 5.42$$

**(c) Mole-Fraction Constant $K_x$ at $P_{\mathrm{tot}} = 2.00\;\mathrm{atm}$:**
$$K_x = \dfrac{K_p}{P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}} = \dfrac{3.40 \times 10^{-2}}{(2.00)^1} = 1.70 \times 10^{-2}$$`,
        },
        {
          id: 'chem-15-1-ex2',
          number: '15.1.2',
          title: String.raw`Combining Multiple Equilibrium Steps to Form Steam-Carbon Gasification`,
          promptTex: String.raw`At $1000\;\mathrm{K}$, the following two equilibria are known:
$$(1)\;\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}, \quad K_{p,1} = 1.56$$
$$(2)\;\ce{C(s) + CO2(g) <=> 2 CO(g)}, \quad K_{p,2} = 1.72$$
Determine $K_p$ at $1000\;\mathrm{K}$ for: (a) $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$; (b) $\ce{2 C(s) + 2 H2O(g) <=> 2 CO(g) + 2 H2(g)}$; and (c) $\ce{CO(g) + H2(g) <=> C(s) + H2O(g)}$.`,
          stepsNote: String.raw`Verify that adding equations (1) and (2) cancels $\ce{CO2(g)}$ and one $\ce{CO(g)}$, then multiply $K_{p,1} K_{p,2}$.`,
          solutionTex: String.raw`**(a) Net Steam-Carbon Gasification:**
Summing equations $(1)$ and $(2)$ cancels $\ce{CO2(g)}$ and one equivalent of $\ce{CO(g)}$, leaving $\ce{C(s) + H2O(g) <=> CO(g) + H2(g)}$:
$$K_{\mathrm{net}} = K_{p,1} K_{p,2} = (1.56)(1.72) = 2.68$$

**(b) Doubled Stoichiometry:**
Multiplying the net equation by $2$ squares its equilibrium constant:
$$K_{\mathrm{doubled}} = K_{\mathrm{net}}^2 = (2.683)^2 = 7.20$$

**(c) Reversed Reaction:**
$$K_{\mathrm{rev}} = \dfrac{1}{K_{\mathrm{net}}} = \dfrac{1}{2.683} = 0.373$$`,
        },
        {
          id: 'chem-15-1-ex3',
          number: '15.1.3',
          title: String.raw`Forecasting Reaction Direction and Driving Force $\Delta_{\mathrm{r}} G$ from $Q_p$`,
          promptTex: String.raw`At $700\;\mathrm{K}$, ammonia synthesis $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$ has $K_p = 9.00 \times 10^{-5}$ (relative to $P^\circ = 1\;\mathrm{bar}$). A reactor contains $P_{\ce{N2}} = 2.00\;\mathrm{bar}$, $P_{\ce{H2}} = 6.00\;\mathrm{bar}$, and $P_{\ce{NH3}} = 0.500\;\mathrm{bar}$. Evaluate $Q_p$, determine the spontaneous shift direction, and calculate $\Delta_{\mathrm{r}} G$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
          stepsNote: String.raw`Compute $Q_p = \dfrac{P_{\ce{NH3}}^2}{P_{\ce{N2}} P_{\ce{H2}}^3}$, compare with $K_p$, and evaluate $\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q_p}{K_p}\right)$.`,
          solutionTex: String.raw`**Reaction Quotient $Q_p$:**
$$Q_p = \dfrac{(0.500)^2}{(2.00)(6.00)^3} = \dfrac{0.250}{432} = 5.79 \times 10^{-4}$$
Because $Q_p = 5.79 \times 10^{-4} > K_p = 9.00 \times 10^{-5}$ (ratio $\dfrac{Q_p}{K_p} = 6.43$), the mixture contains excess $\ce{NH3}$ and shifts spontaneously in the **reverse** direction (decomposing $\ce{NH3}$ into $\ce{N2}$ and $\ce{H2}$).

**Instantaneous Gibbs Driving Force:**
$$\Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q_p}{K_p}\right) = (8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(700\;\mathrm{K}) \ln(6.430) = +10.8\;\mathrm{kJ\cdot mol^{-1}}$$
The positive sign ($\Delta_{\mathrm{r}} G > 0$) confirms non-spontaneity in the forward direction and spontaneity in reverse.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-1-pp1',
          number: '15.1.1',
          title: String.raw`Heterogeneous Boudouard Equilibrium and Reaction Quotient Test`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $700^\circ\mathrm{C}$, $\ce{C(s) + CO2(g) <=> 2 CO(g)}$ has $K_p = 1.60$ (in $\mathrm{atm}$). Over excess solid graphite, a mixture has $P_{\ce{CO2}} = 0.50\;\mathrm{atm}$ and $P_{\ce{CO}} = 0.80\;\mathrm{atm}$. Calculate $Q_p$ and predict the direction of net reaction.`,
          hintTex: String.raw`Omit pure solid $\ce{C(s)}$ ($a = 1$) from $Q_p = \dfrac{P_{\ce{CO}}^2}{P_{\ce{CO2}}}$.`,
          solutionTex: String.raw`$$Q_p = \dfrac{(0.80)^2}{0.50} = \dfrac{0.64}{0.50} = 1.28$$
Since $Q_p = 1.28 < K_p = 1.60$, the reaction proceeds spontaneously **forward**, consuming solid carbon and $\ce{CO2(g)}$ to produce additional $\ce{CO(g)}$.`,
        },
        {
          id: 'chem-15-1-pp2',
          number: '15.1.2',
          title: String.raw`Converting $K_p$ to $K_c$ for Negative $\Delta n_{\mathrm{gas}}$`,
          difficulty: 'Standard',
          promptTex: String.raw`At $573\;\mathrm{K}$, the reaction $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$ has $K_p = 4.34 \times 10^{-3}$ (using $\mathrm{atm}$). Calculate $K_c$ at $573\;\mathrm{K}$.`,
          hintTex: String.raw`Determine $\Delta n_{\mathrm{gas}} = 2 - (1 + 3) = -2$ and invert $K_p = K_c(RT)^{-2}$.`,
          solutionTex: String.raw`With $\Delta n_{\mathrm{gas}} = 2 - 4 = -2$:
$$K_c = K_p (R T)^2 = (4.34 \times 10^{-3})\bigl[(0.082057)(573)\bigr]^2 = (4.34 \times 10^{-3})(47.02)^2 = 9.59$$`,
        },
        {
          id: 'chem-15-1-pp3',
          number: '15.1.3',
          title: String.raw`Deriving $K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}}$ and $K_p = K_x P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the general ideal-gas equilibrium constant $K^\circ = \prod_i \left(\dfrac{P_i}{P^\circ}\right)^{\nu_i}$ for a mixture at constant $T$, derive exact dimensionless relations connecting $K^\circ$ to both $K_c = \prod_i \left(\dfrac{c_i}{c^\circ}\right)^{\nu_i}$ and $K_x = \prod_i x_i^{\nu_i}$.`,
          hintTex: String.raw`Substitute $P_i = c_i R T$ and $P_i = x_i P_{\mathrm{tot}}$ into the product and factor out the stoichiometry-independent multipliers.`,
          solutionTex: String.raw`Using $P_i = c_i R T$ for every gaseous species:
$$K^\circ = \prod_i \left(\dfrac{c_i R T}{P^\circ}\right)^{\nu_i} = \prod_i \left[\left(\dfrac{c_i}{c^\circ}\right)\left(\dfrac{c^\circ R T}{P^\circ}\right)\right]^{\nu_i} = \left(\dfrac{c^\circ R T}{P^\circ}\right)^{\sum_i \nu_i} \prod_i \left(\dfrac{c_i}{c^\circ}\right)^{\nu_i} = K_c \left(\dfrac{c^\circ R T}{P^\circ}\right)^{\Delta n_{\mathrm{gas}}}$$
Since $c^\circ = 1\;\mathrm{mol\cdot L^{-1}}$ and $P^\circ = 1\;\mathrm{bar}$ (or $1\;\mathrm{atm}$), the dimensionless numerical factor reduces to $(RT)^{\Delta n_{\mathrm{gas}}}$ in matching units.

Similarly, substituting Dalton's law $P_i = x_i P_{\mathrm{tot}}$ yields:
$$K^\circ = \prod_i \left(\dfrac{x_i P_{\mathrm{tot}}}{P^\circ}\right)^{\nu_i} = \left(\dfrac{P_{\mathrm{tot}}}{P^\circ}\right)^{\Delta n_{\mathrm{gas}}} \prod_i x_i^{\nu_i} = K_x \left(\dfrac{P_{\mathrm{tot}}}{P^\circ}\right)^{\Delta n_{\mathrm{gas}}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Thermodynamic Activity Equilibrium Constant',
          formulaTex: String.raw`K^\circ = \prod_i a_i^{\nu_i}, \qquad \Delta_{\mathrm{r}} G = R T \ln\!\left(\dfrac{Q}{K^\circ}\right)`,
          conditionNote: String.raw`Strictly dimensionless; pure solids and pure liquids have $a_i = 1$.`,
        },
        {
          name: String.raw`Ideal-Gas Interconversions ($K_p$, $K_c$, $K_x$)`,
          formulaTex: String.raw`K_p = K_c (R T)^{\Delta n_{\mathrm{gas}}} = K_x P_{\mathrm{tot}}^{\Delta n_{\mathrm{gas}}}`,
          conditionNote: String.raw`$\Delta n_{\mathrm{gas}} = \sum \nu_{\mathrm{prod,g}} - \sum \nu_{\mathrm{react,g}}$; match $R$ to $\mathrm{atm}$ ($0.082057$) or $\mathrm{bar}$ ($0.083145$).`,
        },
        {
          name: 'Stoichiometric Scaling Rules',
          formulaTex: String.raw`K_{\mathrm{rev}} = K^{-1}, \qquad K_{\mathrm{scaled}} = K^n, \qquad K_{\mathrm{net}} = K_1 K_2`,
          conditionNote: String.raw`Valid at constant $T$ for any balanced algebraic manipulation.`,
        },
        {
          name: 'Reaction Quotient Directionality',
          formulaTex: String.raw`Q < K \;\text{(forward)}, \qquad Q = K \;\text{(equilibrium)}, \qquad Q > K \;\text{(reverse)}`,
          conditionNote: String.raw`Evaluate $Q$ in the exact same concentration or pressure units as $K$.`,
        },
      ],
      commonMistakes: [
        String.raw`Including pure solids or pure liquid solvents inside $K_c$, $K_p$, or $Q$ expressions.`,
        String.raw`Adding equilibrium constants ($K_1 + K_2$) instead of multiplying them ($K_1 K_2$) when summing two reactions.`,
        String.raw`Assuming $K_x$ is independent of total pressure when $\Delta n_{\mathrm{gas}} \ne 0$; only $K_p$ and $K_c$ are pressure-independent for ideal gases.`,
      ],
    },
    {
      id: 'chem-15-2',
      chapterNumber: 15,
      sectionCode: '15.2',
      title: String.raw`Quantitative Equilibrium Calculations, RICE Tables, and Degree of Dissociation ($\alpha$)`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-15-1'],
      toolConnections: [
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry',
          context: String.raw`Quantify equilibrium product concentrations such as $\ce{FeSCN^{2+}}$ optically via Beer-Lambert.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct **RICE tables** (Reaction, Initial, Change, Equilibrium) in molarity or partial pressure parameterized by extent $x$ or **degree of dissociation** $\alpha$.`,
        String.raw`Connect total pressure ($P_{\mathrm{tot}}$) and average molar mass ($\bar{M}$) directly to $\alpha$ for gas-phase dissociation equilibria.`,
        String.raw`Select and execute the appropriate algebraic method: perfect-square root, quadratic formula, $5\%$ **small-$x$ approximation**, or **large-$K$ reverse-completion restart**.`,
        String.raw`Extract experimental equilibrium constants from manometry and Beer-Lambert optical spectrophotometry ($A = \varepsilon b c$).`,
      ],
      overviewTex: String.raw`Computing equilibrium compositions from arbitrary starting mixtures reduces chemical stoichiometry to solving a single algebraic equation in one extent variable $x$ (or dissociation fraction $\alpha$). Combining systematic **RICE tables** with well-conditioned algebraic strategies (perfect squares, quadratic roots, small-$x$ approximations, and large-$K$ reverse restarts) handles every magnitude of $K$ from $10^{-30}$ to $10^{+30}$ without numerical loss of precision.`,
      lectureBlocks: [
        {
          id: 'chem-15-2-b1',
          heading: String.raw`1. RICE Tables and Degree of Dissociation ($\alpha$) Diagnostics`,
          bodyTex: String.raw`A **RICE table** tracks **R**eaction stoichiometry, **I**nitial molarity (or partial pressure), stoichiometric **C**hange ($\nu_i x$), and **E**quilibrium values. Before defining the sign of $x$, check $Q$ against $K$ whenever both reactants and products are initially present so the shift direction is unambiguous.

For unimolecular gas dissociation $\ce{A(g) <=> 2 B(g)}$ (such as $\ce{N2O4(g) <=> 2 NO2(g)}$) starting from $n_0$ moles of pure $\ce{A}$ at total pressure $P_{\mathrm{tot}}$, the **degree of dissociation** $\alpha \in [0, 1]$ is the fraction of initial $\ce{A}$ decomposed:
$$\begin{array}{lccc}
\hline
\textbf{Row} & \ce{A(g)} & \rightleftharpoons & \ce{2 B(g)} \\
\hline
\text{Initial moles} & n_0 & & 0 \\
\text{Change} & -\alpha n_0 & & +2\alpha n_0 \\
\text{Equilibrium moles} & n_0(1 - \alpha) & & 2\alpha n_0 \\
\text{Mole fraction } x_i & \dfrac{1 - \alpha}{1 + \alpha} & & \dfrac{2\alpha}{1 + \alpha} \\
\hline
\end{array}$$
Because total moles increase from $n_0$ to $n_{\mathrm{tot}} = n_0(1 + \alpha)$, substituting $P_i = x_i P_{\mathrm{tot}}$ into $K_p = \dfrac{P_{\ce{B}}^2}{P_{\ce{A}}}$ yields the exact closed-form relation:
$$K_p = \dfrac{4\alpha^2}{1 - \alpha^2}\,P_{\mathrm{tot}} \implies \alpha = \sqrt{\dfrac{K_p}{K_p + 4 P_{\mathrm{tot}}}}$$
At fixed $T$, $\alpha$ decreases monotonically as $P_{\mathrm{tot}}$ rises. Experimentally, $\alpha$ is obtained directly from the measured vapor density $\rho$ or average molar mass $\bar{M} = \dfrac{\rho R T}{P_{\mathrm{tot}}}$ via mass conservation ($n_0 M_0 = n_{\mathrm{tot}} \bar{M}$):
$$\bar{M} = \dfrac{M_0}{1 + \alpha} \implies \alpha = \dfrac{M_0}{\bar{M}} - 1$$`,
        },
        {
          id: 'chem-15-2-b2',
          heading: String.raw`2. Exact Algebraic Strategies: Perfect Squares, Small-$x$, and Large-$K$ Restart`,
          bodyTex: String.raw`Selecting the right algebraic route prevents rounding disasters and unnecessary cubic or quartic algebra:
1. **Perfect-Square Reduction:** Whenever stoichiometric powers produce a squared ratio such as $\dfrac{(2x)^2}{(C_0 - x)^2} = K_c$, take the positive square root directly to obtain a linear equation in $x$.
2. **Quadratic Formula:** For $a x^2 + b x + c = 0$, compute both roots and select the unique **physically valid root** that keeps every equilibrium concentration strictly non-negative ($0 \le [\mathrm{X}]_{\mathrm{eq}}$).
3. **Small-$x$ Approximation ($K \ll 1$):** When $\dfrac{C_0}{K} > 400$, neglect $-x$ relative to $C_0$ to solve quickly, then confirm the **$5\%$ validity test** ($\dfrac{|x|}{C_0} \times 100\% \le 5\%$); if the error exceeds $5\%$, solve the exact quadratic or perform one **successive approximation** step by substituting $x_1$ back into $(C_0 - x_1)$ to obtain $x_2$.
4. **Large-$K$ Reverse-Completion Restart ($K \gg 1$):** When $K > 10^4$, solving directly from reactants subtracts two nearly equal numbers ($C_0 - x \approx 0$), causing severe cancellation; instead, first drive the limiting reagent $100\%$ forward to products (**Step A**), then run a reverse RICE table backward by a small extent $y$ (**Step B**) where $\dfrac{1}{K} \ll 1$ turns the algebra into a clean small-$y$ approximation.`,
        },
        {
          id: 'chem-15-2-b3',
          heading: String.raw`3. Experimental Measurement of $K$: Manometry and Beer-Lambert Spectrophotometry`,
          bodyTex: String.raw`Measuring $K$ in the laboratory requires determining at least one equilibrium species without disturbing the equilibrium position:
- **Constant-Volume Manometry:** For gas reactions with $\Delta n_{\mathrm{gas}} \ne 0$, tracking total pressure change $\Delta P = P_{\mathrm{eq}} - P_0$ gives reaction extent directly because $\Delta P = (\Delta n_{\mathrm{gas}})\,x_P$.
- **UV-Vis Spectrophotometry (Non-Invasive):** For colored solution complexes such as $\ce{Fe^{3+}(aq) + SCN^-(aq) <=> FeSCN^{2+}(aq)}$ (deep red, $\lambda_{\max} = 447\;\mathrm{nm}$), measuring absorbance $A$ gives the equilibrium complex concentration directly via the **Beer-Lambert law**:
$$A = \varepsilon b [\ce{FeSCN^{2+}}]_{\mathrm{eq}} \implies [\ce{FeSCN^{2+}}]_{\mathrm{eq}} = \dfrac{A}{\varepsilon b}$$
Subtracting $[\ce{FeSCN^{2+}}]_{\mathrm{eq}}$ from the known initial concentrations $[\ce{Fe^{3+}}]_0$ and $[\ce{SCN^-}]_0$ yields $K_c$ immediately without shifting the equilibrium.
- **Verification Principle:** Regardless of algebraic shortcut, always plug the final equilibrium concentrations back into the exact $K$ expression to verify consistency within rounding tolerances.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-2-ex1',
          number: '15.2.1',
          title: String.raw`Quadratic RICE Solution for $\ce{PCl5}$ Dissociation`,
          promptTex: String.raw`At $523\;\mathrm{K}$, $K_c = 0.0420$ for $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$. If $0.500\;\mathrm{mol}$ of $\ce{PCl5}$ is placed in an evacuated $2.00\;\mathrm{L}$ flask, determine all equilibrium molarities and the percent dissociation.`,
          stepsNote: String.raw`Convert moles to initial molarity $[\ce{PCl5}]_0 = 0.250\;\mathrm{M}$; since $\dfrac{C_0}{K_c} = 5.95 < 400$, solve the exact quadratic.`,
          solutionTex: String.raw`**RICE Table (in $\mathrm{mol\cdot L^{-1}}$):**
Initial $[\ce{PCl5}]_0 = \dfrac{0.500\;\mathrm{mol}}{2.00\;\mathrm{L}} = 0.250\;\mathrm{M}$, $[\ce{PCl3}]_0 = [\ce{Cl2}]_0 = 0$.
At equilibrium: $[\ce{PCl5}] = 0.250 - x$, $[\ce{PCl3}] = x$, $[\ce{Cl2}] = x$.

**Quadratic Equation:**
$$\dfrac{x^2}{0.250 - x} = 0.0420 \implies x^2 + 0.0420\,x - 0.01050 = 0$$
Selecting the positive root:
$$x = \dfrac{-0.0420 + \sqrt{(0.0420)^2 + 4(0.01050)}}{2} = \dfrac{-0.0420 + 0.2092}{2} = 0.0836\;\mathrm{M}$$

**Equilibrium Concentrations and Check:**
$$[\ce{PCl3}] = [\ce{Cl2}] = 0.0836\;\mathrm{M}, \qquad [\ce{PCl5}] = 0.250 - 0.0836 = 0.166\;\mathrm{M}$$
$$\text{Percent dissociation} = \dfrac{0.0836}{0.250} \times 100\% = 33.4\%$$
Check: $\dfrac{(0.0836)^2}{0.1664} = 0.0420$, matching $K_c$ exactly.`,
        },
        {
          id: 'chem-15-2-ex2',
          number: '15.2.2',
          title: String.raw`Determining $K_p$ and Pressure Shift of $\ce{N2O4}$ from Average Molar Mass`,
          promptTex: String.raw`At $318\;\mathrm{K}$ and $P_{\mathrm{tot}} = 1.00\;\mathrm{bar}$, an equilibrium mixture of $\ce{N2O4(g) <=> 2 NO2(g)}$ ($M_0(\ce{N2O4}) = 92.011\;\mathrm{g\cdot mol^{-1}}$) has an average molar mass of $\bar{M} = 67.80\;\mathrm{g\cdot mol^{-1}}$. (a) Calculate $\alpha$ and $K_p$ at $318\;\mathrm{K}$. (b) Predict the new degree of dissociation if the mixture is compressed isothermally to $P_{\mathrm{tot}} = 4.00\;\mathrm{bar}$.`,
          stepsNote: String.raw`Use $\alpha = \dfrac{M_0}{\bar{M}} - 1$, then $K_p = \dfrac{4\alpha^2}{1 - \alpha^2} P_{\mathrm{tot}}$, and invert for $P_{\mathrm{tot}} = 4.00\;\mathrm{bar}$.`,
          solutionTex: String.raw`**(a) Degree of Dissociation and $K_p$ at $1.00\;\mathrm{bar}$:**
$$\alpha = \dfrac{M_0}{\bar{M}} - 1 = \dfrac{92.011}{67.80} - 1 = 1.3571 - 1 = 0.3571\;(35.7\%)$$
$$K_p = \dfrac{4\alpha^2}{1 - \alpha^2}\,P_{\mathrm{tot}} = \dfrac{4(0.3571)^2}{1 - (0.3571)^2}\,(1.00) = \dfrac{0.5101}{0.8725} = 0.585$$

**(b) Degree of Dissociation at $P_{\mathrm{tot}} = 4.00\;\mathrm{bar}$:**
Since $K_p = 0.5846$ is constant at fixed $T = 318\;\mathrm{K}$:
$$\alpha(4.00\;\mathrm{bar}) = \sqrt{\dfrac{K_p}{K_p + 4 P_{\mathrm{tot}}}} = \sqrt{\dfrac{0.5846}{0.5846 + 16.00}} = \sqrt{0.03525} = 0.188\;(18.8\%)$$
Quadrupling total pressure cuts dissociation nearly in half by shifting toward the denser dimer $\ce{N2O4}$.`,
        },
        {
          id: 'chem-15-2-ex3',
          number: '15.2.3',
          title: String.raw`Large-$K$ Reverse-Completion Restart for Phosgene Synthesis`,
          promptTex: String.raw`At $400\;\mathrm{K}$, the synthesis $\ce{CO(g) + Cl2(g) <=> COCl2(g)}$ has $K_c = 5.00 \times 10^6$. A reactor is loaded with $[\ce{CO}]_0 = 0.200\;\mathrm{M}$ and $[\ce{Cl2}]_0 = 0.300\;\mathrm{M}$ (with $[\ce{COCl2}]_0 = 0$). Calculate the equilibrium concentration of every species.`,
          stepsNote: String.raw`Because $K_c = 5.00 \times 10^6 \gg 1$, push limiting $\ce{CO}$ $100\%$ forward to $\ce{COCl2}$, then reverse by a small extent $y$.`,
          solutionTex: String.raw`**Step A (Push Limiting $\ce{CO}$ $100\%$ Forward):**
Reacting all $0.200\;\mathrm{M}$ of $\ce{CO}$ consumes $0.200\;\mathrm{M}$ of $\ce{Cl2}$ and produces $0.200\;\mathrm{M}$ of $\ce{COCl2}$, giving the temporary restart state:
$$[\ce{CO}]' = 0, \qquad [\ce{Cl2}]' = 0.100\;\mathrm{M}, \qquad [\ce{COCl2}]' = 0.200\;\mathrm{M}$$

**Step B (Reverse RICE by Small Extent $y$):**
At equilibrium: $[\ce{CO}] = y$, $[\ce{Cl2}] = 0.100 + y$, and $[\ce{COCl2}] = 0.200 - y$. Substituting into $K_c$:
$$K_c = \dfrac{0.200 - y}{y(0.100 + y)} = 5.00 \times 10^6$$
Because $y \ll 0.100\;\mathrm{M}$, drop $y$ inside $(0.200 - y)$ and $(0.100 + y)$:
$$y \approx \dfrac{0.200}{(0.100)(5.00 \times 10^6)} = 4.00 \times 10^{-7}\;\mathrm{M}$$

**Validity Check and Final Concentrations:**
$\dfrac{y}{0.100} = 4.0 \times 10^{-6} \ll 0.05$, so the approximation is exact to five significant figures:
$$[\ce{CO}] = 4.00 \times 10^{-7}\;\mathrm{M}, \qquad [\ce{Cl2}] = 0.100\;\mathrm{M}, \qquad [\ce{COCl2}] = 0.200\;\mathrm{M}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-2-pp1',
          number: '15.2.1',
          title: String.raw`Perfect-Square RICE Equilibrium for $\ce{HI}$ Formation`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $700\;\mathrm{K}$, $\ce{H2(g) + I2(g) <=> 2 HI(g)}$ has $K_c = 54.3$. Starting from $[\ce{H2}]_0 = [\ce{I2}]_0 = 0.400\;\mathrm{M}$ and $[\ce{HI}]_0 = 0$, calculate equilibrium $[\ce{HI}]$, $[\ce{H2}]$, and $[\ce{I2}]$.`,
          hintTex: String.raw`Write $\dfrac{(2x)^2}{(0.400 - x)^2} = 54.3$ and take the positive square root of both sides.`,
          solutionTex: String.raw`$$\dfrac{2x}{0.400 - x} = \sqrt{54.3} = 7.369 \implies 2x = 2.948 - 7.369\,x \implies 9.369\,x = 2.948$$
$$x = 0.3146\;\mathrm{M} \implies [\ce{HI}] = 2x = 0.629\;\mathrm{M}, \qquad [\ce{H2}] = [\ce{I2}] = 0.0854\;\mathrm{M}$$`,
        },
        {
          id: 'chem-15-2-pp2',
          number: '15.2.2',
          title: String.raw`Optical Determination of $K_c$ for $\ce{FeSCN^{2+}}$ Complexation`,
          difficulty: 'Standard',
          promptTex: String.raw`An aqueous solution is prepared with initial $[\ce{Fe^{3+}}]_0 = 2.00 \times 10^{-3}\;\mathrm{M}$ and $[\ce{SCN^-}]_0 = 1.00 \times 10^{-3}\;\mathrm{M}$ for $\ce{Fe^{3+}(aq) + SCN^-(aq) <=> FeSCN^{2+}(aq)}$. At equilibrium, the absorbance at $447\;\mathrm{nm}$ in a $b = 1.00\;\mathrm{cm}$ cuvette is $A = 0.420$ (with $\varepsilon = 4700\;\mathrm{M^{-1}\cdot cm^{-1}}$). Calculate $K_c$.`,
          hintTex: String.raw`Find $[\ce{FeSCN^{2+}}]_{\mathrm{eq}} = \dfrac{A}{\varepsilon b}$, then subtract from $[\ce{Fe^{3+}}]_0$ and $[\ce{SCN^-}]_0$.`,
          solutionTex: String.raw`$$[\ce{FeSCN^{2+}}]_{\mathrm{eq}} = \dfrac{0.420}{(4700\;\mathrm{M^{-1}\cdot cm^{-1}})(1.00\;\mathrm{cm})} = 8.936 \times 10^{-5}\;\mathrm{M}$$
$$[\ce{Fe^{3+}}]_{\mathrm{eq}} = 2.00 \times 10^{-3} - 8.936 \times 10^{-5} = 1.911 \times 10^{-3}\;\mathrm{M}$$
$$[\ce{SCN^-}]_{\mathrm{eq}} = 1.00 \times 10^{-3} - 8.936 \times 10^{-5} = 9.106 \times 10^{-4}\;\mathrm{M}$$
$$K_c = \dfrac{8.936 \times 10^{-5}}{(1.911 \times 10^{-3})(9.106 \times 10^{-4})} = 51.4$$`,
        },
        {
          id: 'chem-15-2-pp3',
          number: '15.2.3',
          title: String.raw`Deriving $K_p(\alpha, P_{\mathrm{tot}})$ for General Dissociation $\ce{A(g) <=> \nu B(g)}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a gas-phase dissociation $\ce{A(g) <=> \nu B(g)}$ ($\nu > 1$) starting from $n_0$ moles of pure $\ce{A}$ at constant $T$ and total pressure $P_{\mathrm{tot}}$, express $K_p$ and the average molar mass $\bar{M}$ strictly in terms of $\alpha$, $\nu$, $M_0$, and $P_{\mathrm{tot}}$. Verify that your formula reduces to $K_p = \dfrac{4\alpha^2}{1 - \alpha^2} P_{\mathrm{tot}}$ when $\nu = 2$.`,
          hintTex: String.raw`Compute total equilibrium moles $n_{\mathrm{tot}} = n_0[1 + (\nu - 1)\alpha]$ and substitute $P_i = x_i P_{\mathrm{tot}}$ into $K_p = \dfrac{P_{\ce{B}}^\nu}{P_{\ce{A}}}$.`,
          solutionTex: String.raw`At degree of dissociation $\alpha$, $n_{\ce{A}} = n_0(1 - \alpha)$ and $n_{\ce{B}} = \nu \alpha n_0$, so:
$$n_{\mathrm{tot}} = n_0\bigl[1 + (\nu - 1)\alpha\bigr], \qquad \bar{M} = \dfrac{n_0 M_0}{n_{\mathrm{tot}}} = \dfrac{M_0}{1 + (\nu - 1)\alpha}$$
The partial pressures are $P_{\ce{A}} = \dfrac{1 - \alpha}{1 + (\nu - 1)\alpha} P_{\mathrm{tot}}$ and $P_{\ce{B}} = \dfrac{\nu\alpha}{1 + (\nu - 1)\alpha} P_{\mathrm{tot}}$. Substituting into $K_p = \dfrac{P_{\ce{B}}^\nu}{P_{\ce{A}}}$:
$$K_p = \dfrac{\nu^\nu \alpha^\nu}{(1 - \alpha)\bigl[1 + (\nu - 1)\alpha\bigr]^{\nu - 1}}\,P_{\mathrm{tot}}^{\nu - 1}$$
Setting $\nu = 2$ gives $K_p = \dfrac{2^2 \alpha^2}{(1 - \alpha)(1 + \alpha)} P_{\mathrm{tot}} = \dfrac{4\alpha^2}{1 - \alpha^2} P_{\mathrm{tot}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Degree of Dissociation ($\ce{A <=> 2 B}$)`,
          formulaTex: String.raw`K_p = \dfrac{4\alpha^2}{1 - \alpha^2}\,P_{\mathrm{tot}}, \qquad \alpha = \sqrt{\dfrac{K_p}{K_p + 4 P_{\mathrm{tot}}}}`,
          conditionNote: String.raw`Starting from pure $\ce{A(g)}$ at constant $T$ and total pressure $P_{\mathrm{tot}}$.`,
        },
        {
          name: 'Vapor-Density / Average Molar Mass Link',
          formulaTex: String.raw`\bar{M} = \dfrac{\rho R T}{P_{\mathrm{tot}}} = \dfrac{M_0}{1 + (\nu - 1)\alpha}`,
          conditionNote: String.raw`For $\nu = 2$ ($\ce{N2O4 <=> 2 NO2}$, $\ce{PCl5 <=> PCl3 + Cl2}$), $\alpha = \dfrac{M_0}{\bar{M}} - 1$.`,
        },
        {
          name: String.raw`Small-$x$ Validity Test`,
          formulaTex: String.raw`\dfrac{|x|}{C_0} \times 100\% \le 5\% \quad \left(\text{rule of thumb: }\dfrac{C_0}{K} > 400\right)`,
          conditionNote: String.raw`If violated, solve the exact quadratic or apply successive iteration.`,
        },
        {
          name: 'Beer-Lambert Optical Concentration',
          formulaTex: String.raw`A = \varepsilon b c \implies c = \dfrac{A}{\varepsilon b}`,
          conditionNote: String.raw`Directly measures colored equilibrium complex concentration without perturbing equilibrium.`,
        },
      ],
      commonMistakes: [
        String.raw`Inserting mole quantities $n$ instead of molarities $[\mathrm{X}] = \dfrac{n}{V}$ into a $K_c$ RICE table when $V \ne 1\;\mathrm{L}$ and $\Delta n \ne 0$.`,
        String.raw`Omitting the stoichiometric coefficient inside the power term (writing $2x^2$ instead of $(2x)^2 = 4x^2$).`,
        String.raw`Attempting a direct small-$x$ approximation when $K \gg 1$ instead of pushing the limiting reagent $100\%$ forward and restarting in reverse.`,
      ],
    },
    {
      id: 'chem-15-3',
      chapterNumber: 15,
      sectionCode: '15.3',
      title: String.raw`Le Chatelier’s Principle, Quantitative Perturbations, and the van ’t Hoff Equation`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-3', 'chem-15-2'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy and Equilibrium Well',
          context: String.raw`Examine van 't Hoff slope $\ln K^\circ$ vs. $\dfrac{1}{T}$ across exothermic and endothermic reactions.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Multivariable Chain Rule, Implicit Differentiation, and Cyclic Identities',
          context: String.raw`Differentiate $\ln K^\circ = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT}$ via Gibbs-Helmholtz to derive the van 't Hoff slope.`,
        },
      ],
      learningObjectives: [
        String.raw`Predict equilibrium responses quantitatively via $Q$ vs. $K$ upon concentration changes, volume compression, inert-gas addition (constant $V$ vs. constant $P$), and catalysis.`,
        String.raw`Identify and explain the **constant-$T, P$ reactant-addition exception** to qualitative Le Chatelier intuition (e.g., adding $\ce{N2}$ when $x_{\ce{N2}} > 0.50$ in ammonia synthesis).`,
        String.raw`Derive and apply both differential and integrated **van 't Hoff equations** to compute $K(T_2)$ or extract $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$ from linear $\ln K^\circ$ vs. $\dfrac{1}{T}$ data.`,
        String.raw`Account for non-constant reaction enthalpy across wide temperature intervals using Kirchhoff's heat-capacity correction $\Delta_{\mathrm{r}} C_P^\circ$.`,
      ],
      overviewTex: String.raw`Perturbing a system at chemical equilibrium temporarily disrupts $Q = K^\circ$, triggering net reaction in the direction that restores equality (**Le Chatelier's principle**). While concentration and pressure changes alter $Q$ at fixed $K^\circ$, **temperature** is the sole variable that alters the numerical value of $K^\circ$ itself, governed quantitatively by the **van 't Hoff equation**.`,
      lectureBlocks: [
        {
          id: 'chem-15-3-b1',
          heading: String.raw`1. Quantitative Perturbation Diagnostics via $Q$ vs. $K$`,
          bodyTex: String.raw`Every mechanical or compositional disturbance at constant temperature leaves $K^\circ(T)$ strictly unchanged and acts exclusively through $Q$:
$$\begin{array}{llll}
\hline
\textbf{Perturbation (Constant } T\textbf{)} & \textbf{Effect on } K^\circ & \textbf{Instantaneous Effect on } Q & \textbf{Equilibrium Shift} \\
\hline
\text{Add reactant (constant } V\text{)} & \text{Unchanged} & Q < K^\circ & \text{Forward (toward products)} \\
\text{Compress volume } V \to \dfrac{V}{f} & \text{Unchanged} & Q_p' = f^{\Delta n_{\mathrm{gas}}} K_p & \text{Toward fewer gas moles if } \Delta n_{\mathrm{gas}} \ne 0 \\
\text{Add inert gas (constant } V\text{)} & \text{Unchanged} & P_i \text{ unchanged} \implies Q_p = K_p & \text{No shift} \\
\text{Add inert gas (constant } P\text{)} & \text{Unchanged} & V \text{ expands} \implies Q_p' < K_p \text{ if } \Delta n_{\mathrm{gas}} > 0 & \text{Toward more gas moles if } \Delta n_{\mathrm{gas}} \ne 0 \\
\text{Add catalyst} & \text{Unchanged} & Q = K^\circ \text{ (lowers } E_a \text{ equally)} & \text{No shift (reaches eq. faster)} \\
\hline
\end{array}$$
Notice the sharp contrast between the two inert-gas conditions: at **constant volume**, adding $\ce{Ar}$ raises $P_{\mathrm{tot}}$ without altering any individual partial pressure $P_i = \dfrac{n_i R T}{V}$, so no shift occurs. At **constant total pressure**, adding $\ce{Ar}$ forces the piston to expand, diluting every reacting gas identically to isothermal volume expansion and shifting toward **more** moles of gas whenever $\Delta n_{\mathrm{gas}} \ne 0$.`,
        },
        {
          id: 'chem-15-3-b2',
          heading: String.raw`2. Subtle Exception to Qualitative Le Chatelier Intuition at Constant $(T, P)$`,
          bodyTex: String.raw`Qualitative statements of Le Chatelier's principle ("adding any reactant always drives the reaction forward") are exact at constant $(T, V)$ but can **fail** at constant $(T, P)$ when $\Delta n_{\mathrm{gas}} \ne 0$ because injecting a gas simultaneously increases its own mole fraction and expands the total volume, diluting all other reactants.

Consider ammonia synthesis $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$ ($\Delta n_{\mathrm{gas}} = -2$) at fixed $(T, P)$. Expressing $Q_x$ in terms of mole counts $n_i$ and $n_{\mathrm{tot}}$:
$$Q_x = \dfrac{x_{\ce{NH3}}^2}{x_{\ce{N2}} x_{\ce{H2}}^3} = \dfrac{n_{\ce{NH3}}^2 n_{\mathrm{tot}}^2}{n_{\ce{N2}} n_{\ce{H2}}^3} \implies \ln Q_x = 2\ln n_{\ce{NH3}} + 2\ln n_{\mathrm{tot}} - \ln n_{\ce{N2}} - 3\ln n_{\ce{H2}}$$
Differentiating with respect to $n_{\ce{N2}}$ at fixed $(T, P)$ and fixed extent before relaxation:
$$\left(\dfrac{\partial \ln Q_x}{\partial n_{\ce{N2}}}\right)_{T,P,\xi} = \dfrac{2}{n_{\mathrm{tot}}} - \dfrac{1}{n_{\ce{N2}}} = \dfrac{2 x_{\ce{N2}} - 1}{n_{\ce{N2}}}$$
- If $x_{\ce{N2}} < 0.50$: $\dfrac{\partial \ln Q_x}{\partial n_{\ce{N2}}} < 0$, so $Q_x$ drops below $K_x$ and adding $\ce{N2}$ shifts **forward** (expected).
- If $x_{\ce{N2}} > 0.50$: $\dfrac{\partial \ln Q_x}{\partial n_{\ce{N2}}} > 0$, so $Q_x$ rises **above** $K_x$ and adding $\ce{N2}$ causes $\ce{NH3}$ to **decompose in reverse** because dilution of $\ce{H2}^3$ outweighs the rise in $x_{\ce{N2}}$.
The exact thermodynamic test ($Q$ vs. $K$) never fails.`,
        },
        {
          id: 'chem-15-3-b3',
          heading: String.raw`3. Temperature Dependence of $K^\circ$: The van ’t Hoff Equation`,
          bodyTex: String.raw`Differentiating $\ln K^\circ = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T}$ with respect to $T$ and applying the Gibbs-Helmholtz identity $\dfrac{d(\Delta_{\mathrm{r}} G^\circ / T)}{dT} = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{T^2}$ yields the exact **differential van 't Hoff equation**:
$$\dfrac{d \ln K^\circ}{d T} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{R T^2}, \qquad \dfrac{d \ln K^\circ}{d(1/T)} = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}$$
Two immediate thermodynamic laws follow:
- **Endothermic ($\Delta_{\mathrm{r}} H^\circ > 0$):** $\dfrac{d \ln K^\circ}{d T} > 0$, so raising $T$ **increases $K^\circ$** (favors products).
- **Exothermic ($\Delta_{\mathrm{r}} H^\circ < 0$):** $\dfrac{d \ln K^\circ}{d T} < 0$, so raising $T$ **decreases $K^\circ$** (favors reactants).

Over a temperature range $[T_1, T_2]$ where $\Delta_{\mathrm{r}} H^\circ$ is approximately constant ($\Delta_{\mathrm{r}} C_P^\circ \approx 0$), direct integration gives the **integrated van 't Hoff equation**:
$$\ln\!\left(\dfrac{K_2^\circ}{K_1^\circ}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
Plotting $\ln K^\circ$ versus $\dfrac{1}{T}$ yields a straight line with slope $-\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}$ and intercept $+\dfrac{\Delta_{\mathrm{r}} S^\circ}{R}$. Across wide temperature intervals (such as combustion or metallurgical furnaces) where $\Delta_{\mathrm{r}} C_P^\circ \ne 0$ is constant, inserting Kirchhoff's law $\Delta_{\mathrm{r}} H^\circ(T) = \Delta_{\mathrm{r}} H^\circ(T_1) + \Delta_{\mathrm{r}} C_P^\circ(T - T_1)$ introduces a logarithmic curvature term:
$$\ln\!\left(\dfrac{K_2^\circ}{K_1^\circ}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ(T_1) - T_1 \Delta_{\mathrm{r}} C_P^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) + \dfrac{\Delta_{\mathrm{r}} C_P^\circ}{R}\ln\!\left(\dfrac{T_2}{T_1}\right)$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-3-ex1',
          number: '15.3.1',
          title: String.raw`van ’t Hoff Extrapolation and Crossover Temperature for $\ce{N2O4}$ Dissociation`,
          promptTex: String.raw`For $\ce{N2O4(g) <=> 2 NO2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +57.2\;\mathrm{kJ\cdot mol^{-1}}$ and $K_p = 0.148$ at $298.15\;\mathrm{K}$. (a) Calculate $K_p$ at $350.0\;\mathrm{K}$. (b) Find the temperature $T^*$ at which $K_p = 1.00$ ($\Delta_{\mathrm{r}} G^\circ = 0$).`,
          stepsNote: String.raw`Convert $\Delta_{\mathrm{r}} H^\circ$ into $\mathrm{J\cdot mol^{-1}}$ to match $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Because dissociation is endothermic, expect $K_p(350\;\mathrm{K}) > 0.148$.`,
          solutionTex: String.raw`**(a) Equilibrium Constant at $350.0\;\mathrm{K}$:**
$$\ln\!\left(\dfrac{K_2}{0.148}\right) = -\dfrac{57200}{8.3145}\left(\dfrac{1}{350.0} - \dfrac{1}{298.15}\right) = -6879.5(-4.9688 \times 10^{-4}) = +3.418$$
$$K_2 = (0.148)\,e^{3.4183} = 4.52$$

**(b) Crossover Temperature where $K_p = 1.00$:**
$$\dfrac{1}{T^*} = \dfrac{1}{298.15} - \dfrac{R}{\Delta_{\mathrm{r}} H^\circ}\ln\!\left(\dfrac{1.00}{0.148}\right) = 3.3540 \times 10^{-3} - \dfrac{8.3145}{57200}(1.9105) = 3.0763 \times 10^{-3}\;\mathrm{K^{-1}}$$
$$T^* = 325.1\;\mathrm{K}\;(51.9^\circ\mathrm{C})$$`,
        },
        {
          id: 'chem-15-3-ex2',
          number: '15.3.2',
          title: String.raw`Comparing Compression vs. Constant-Pressure Inert-Gas Dilution for $\ce{N2O4}$`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, $K_p = 0.148$ for $\ce{N2O4(g) <=> 2 NO2(g)}$. Starting with $1.00\;\mathrm{mol}$ of $\ce{N2O4}$ equilibrated at $P_{\mathrm{tot}} = 1.00\;\mathrm{bar}$: (a) find the initial degree of dissociation $\alpha_1$; (b) find $\alpha_2$ after isothermal compression to $P_{\mathrm{tot}} = 2.00\;\mathrm{bar}$; and (c) find $\alpha_3$ if instead $1.00\;\mathrm{mol}$ of inert $\ce{Ar(g)}$ is injected while holding $P_{\mathrm{tot}} = 1.00\;\mathrm{bar}$ constant.`,
          stepsNote: String.raw`For part (c), total equilibrium moles become $n_{\mathrm{tot}} = (1 - \alpha_3) + 2\alpha_3 + 1 = 2 + \alpha_3$, reducing partial pressures and shifting dissociation forward.`,
          solutionTex: String.raw`**(a) Baseline at $1.00\;\mathrm{bar}$:**
$$\alpha_1 = \sqrt{\dfrac{K_p}{K_p + 4 P_{\mathrm{tot}}}} = \sqrt{\dfrac{0.148}{0.148 + 4.00}} = 0.189\;(18.9\%)$$

**(b) Isothermal Compression to $2.00\;\mathrm{bar}$:**
$$\alpha_2 = \sqrt{\dfrac{0.148}{0.148 + 8.00}} = 0.135\;(13.5\%)$$
Compression suppresses dissociation (shifts toward fewer moles of gas).

**(c) Adding $1.00\;\mathrm{mol}$ $\ce{Ar}$ at Constant $P_{\mathrm{tot}} = 1.00\;\mathrm{bar}$:**
With $n_{\ce{N2O4}} = 1 - \alpha_3$, $n_{\ce{NO2}} = 2\alpha_3$, $n_{\ce{Ar}} = 1$, and $n_{\mathrm{tot}} = 2 + \alpha_3$:
$$K_p = \dfrac{\left(\dfrac{2\alpha_3}{2 + \alpha_3}\right)^2}{\dfrac{1 - \alpha_3}{2 + \alpha_3}}\,(1.00) = \dfrac{4\alpha_3^2}{(1 - \alpha_3)(2 + \alpha_3)} = 0.148$$
$$4.148\,\alpha_3^2 + 0.148\,\alpha_3 - 0.296 = 0 \implies \alpha_3 = \dfrac{-0.148 + \sqrt{(0.148)^2 + 4(4.148)(0.296)}}{2(4.148)} = 0.250\;(25.0\%)$$
Injecting $\ce{Ar}$ at constant $P$ increases dissociation from $18.9\%$ to $25.0\%$.`,
        },
        {
          id: 'chem-15-3-ex3',
          number: '15.3.3',
          title: String.raw`Demonstrating Reverse Shift Upon Adding $\ce{N2}$ at Constant $(T, P)$`,
          promptTex: String.raw`An equilibrium mixture of $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$ at constant $(T, P)$ contains $n_{\ce{N2}} = 6.00\;\mathrm{mol}$, $n_{\ce{H2}} = 3.00\;\mathrm{mol}$, and $n_{\ce{NH3}} = 1.00\;\mathrm{mol}$ ($x_{\ce{N2}} = 0.600 > 0.50$). Compute $K_x$ before perturbation and the instantaneous $Q_x$ immediately after adding $1.00\;\mathrm{mol}$ of $\ce{N2(g)}$ at constant $(T, P)$ to prove the reaction shifts in reverse.`,
          stepsNote: String.raw`Evaluate $Q_x = \dfrac{n_{\ce{NH3}}^2 n_{\mathrm{tot}}^2}{n_{\ce{N2}} n_{\ce{H2}}^3}$ before and immediately after raising $n_{\ce{N2}}$ from $6.00$ to $7.00\;\mathrm{mol}$.`,
          solutionTex: String.raw`**Initial Equilibrium Constant $K_x$ ($n_{\mathrm{tot}} = 10.00\;\mathrm{mol}$):**
$$K_x = \dfrac{(1.00)^2 (10.00)^2}{(6.00)(3.00)^3} = \dfrac{100}{162} = 0.6173$$

**Instantaneous $Q_x$ After Adding $1.00\;\mathrm{mol}$ $\ce{N2}$ at Constant $(T, P)$ ($n_{\mathrm{tot}} = 11.00\;\mathrm{mol}$):**
$$Q_x = \dfrac{(1.00)^2 (11.00)^2}{(7.00)(3.00)^3} = \dfrac{121}{189} = 0.6402$$
Because $Q_x = 0.6402 > K_x = 0.6173$, adding reactant $\ce{N2}$ at constant $(T, P)$ shifts equilibrium **backward** (decomposing $\ce{NH3}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-3-pp1',
          number: '15.3.1',
          title: String.raw`Perturbation Analysis for Industrial Methanol Synthesis`,
          difficulty: 'Foundational',
          promptTex: String.raw`For $\ce{CO(g) + 2 H2(g) <=> CH3OH(g)}$ with $\Delta_{\mathrm{r}} H^\circ = -90.7\;\mathrm{kJ\cdot mol^{-1}}$, predict the effect on both $K_p$ and equilibrium $\ce{CH3OH}$ yield when: (a) total pressure is increased isothermally; (b) temperature is lowered; (c) $\ce{He(g)}$ is added at constant $V$; and (d) a $\ce{Cu/ZnO}$ catalyst is added.`,
          hintTex: String.raw`Check $\Delta n_{\mathrm{gas}} = 1 - 3 = -2$ and $\Delta_{\mathrm{r}} H^\circ < 0$, and remember that only $T$ alters $K_p$.`,
          solutionTex: String.raw`- **(a) Higher pressure:** $K_p$ unchanged; shifts **forward** ($3 \to 1$ gas moles), raising $\ce{CH3OH}$ yield.
- **(b) Lower temperature:** Exothermic ($\Delta_{\mathrm{r}} H^\circ < 0$), so $K_p$ **increases**, shifting **forward** (practically bounded by catalyst activity at low $T$).
- **(c) $\ce{He}$ at constant $V$:** $K_p$ and all partial pressures unchanged; **no shift**.
- **(d) $\ce{Cu/ZnO}$ catalyst:** $K_p$ and equilibrium yield **unchanged**; equilibrium is reached faster.`,
        },
        {
          id: 'chem-15-3-pp2',
          number: '15.3.2',
          title: String.raw`Extracting $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$ from Two-Temperature $K^\circ$ Data`,
          difficulty: 'Standard',
          promptTex: String.raw`A gas-phase reaction has $K^\circ = 2.00 \times 10^{-3}$ at $300.0\;\mathrm{K}$ and $K^\circ = 4.50 \times 10^{-2}$ at $350.0\;\mathrm{K}$. Assuming constant $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$, determine $\Delta_{\mathrm{r}} H^\circ$ (in $\mathrm{kJ\cdot mol^{-1}}$), $\Delta_{\mathrm{r}} G^\circ(300\;\mathrm{K})$, and $\Delta_{\mathrm{r}} S^\circ$ (in $\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$).`,
          hintTex: String.raw`Solve the integrated van 't Hoff equation for $\Delta_{\mathrm{r}} H^\circ$, compute $\Delta_{\mathrm{r}} G^\circ(300) = -RT\ln K_1^\circ$, and use $\Delta_{\mathrm{r}} S^\circ = \dfrac{\Delta_{\mathrm{r}} H^\circ - \Delta_{\mathrm{r}} G^\circ}{T}$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} H^\circ = -\dfrac{R \ln(K_2^\circ / K_1^\circ)}{\dfrac{1}{T_2} - \dfrac{1}{T_1}} = -\dfrac{(8.3145)\ln(22.5)}{\dfrac{1}{350.0} - \dfrac{1}{300.0}} = -\dfrac{25.887}{-4.7619 \times 10^{-4}} = +54.4\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} G^\circ(300.0\;\mathrm{K}) = -(8.3145)(300.0)\ln(2.00 \times 10^{-3}) = +15.5\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} S^\circ = \dfrac{54360 - 15500}{300.0} = +129.5\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$`,
        },
        {
          id: 'chem-15-3-pp3',
          number: '15.3.3',
          title: String.raw`Deriving the General Constant-$(T, P)$ Reactant-Addition Threshold`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a general gas-phase reaction $a\ce{A(g)} + b\ce{B(g)} \rightleftharpoons c\ce{C(g)} + d\ce{D(g)}$ with $\Delta n_{\mathrm{gas}} = c + d - a - b$, differentiate $\ln Q_x$ with respect to $n_{\ce{A}}$ at constant $(T, P, \xi)$ to find the exact mole-fraction condition on $x_{\ce{A}}$ under which adding reactant $\ce{A}$ at constant $(T, P)$ causes a **reverse** shift.`,
          hintTex: String.raw`Write $Q_x = \left(\dfrac{n_{\ce{C}}^c n_{\ce{D}}^d}{n_{\ce{A}}^a n_{\ce{B}}^b}\right) n_{\mathrm{tot}}^{-\Delta n_{\mathrm{gas}}}$ and differentiate $\ln Q_x$ with respect to $n_{\ce{A}}$.`,
          solutionTex: String.raw`Taking the logarithm of $Q_x = n_{\ce{C}}^c n_{\ce{D}}^d n_{\ce{A}}^{-a} n_{\ce{B}}^{-b} n_{\mathrm{tot}}^{-\Delta n_{\mathrm{gas}}}$:
$$\ln Q_x = c\ln n_{\ce{C}} + d\ln n_{\ce{D}} - a\ln n_{\ce{A}} - b\ln n_{\ce{B}} - \Delta n_{\mathrm{gas}} \ln n_{\mathrm{tot}}$$
Differentiating with respect to $n_{\ce{A}}$ (noting $\dfrac{\partial n_{\mathrm{tot}}}{\partial n_{\ce{A}}} = 1$):
$$\left(\dfrac{\partial \ln Q_x}{\partial n_{\ce{A}}}\right)_{T,P,\xi} = -\dfrac{a}{n_{\ce{A}}} - \dfrac{\Delta n_{\mathrm{gas}}}{n_{\mathrm{tot}}} = -\dfrac{a + \Delta n_{\mathrm{gas}}\,x_{\ce{A}}}{n_{\ce{A}}}$$
A reverse shift occurs whenever $\dfrac{\partial \ln Q_x}{\partial n_{\ce{A}}} > 0$, which requires $\Delta n_{\mathrm{gas}} < 0$ and:
$$x_{\ce{A}} > \dfrac{a}{-\Delta n_{\mathrm{gas}}}$$
For $\ce{N2 + 3 H2 <=> 2 NH3}$ ($a = 1$, $\Delta n_{\mathrm{gas}} = -2$), this gives $x_{\ce{N2}} > \dfrac{1}{2}$. Note that if $a \ge -\Delta n_{\mathrm{gas}}$ (as for $\ce{H2}$ where $b = 3 > 2$), the threshold exceeds $1$ and adding that reactant always shifts forward.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Differential van ’t Hoff Equation',
          formulaTex: String.raw`\dfrac{d\ln K^\circ}{dT} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{R T^2}, \qquad \dfrac{d\ln K^\circ}{d(1/T)} = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}`,
          conditionNote: String.raw`Exact at any $T$; slope of $\ln K^\circ$ vs. $\dfrac{1}{T}$ gives $-\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}$.`,
        },
        {
          name: 'Integrated van ’t Hoff Equation',
          formulaTex: String.raw`\ln\!\left(\dfrac{K_2^\circ}{K_1^\circ}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: String.raw`Assumes $\Delta_{\mathrm{r}} H^\circ$ is constant across $[T_1, T_2]$.`,
        },
        {
          name: 'Volume Compression Scaling of $Q_p$',
          formulaTex: String.raw`V \to \dfrac{V}{f} \implies Q_p' = f^{\Delta n_{\mathrm{gas}}}\,K_p`,
          conditionNote: String.raw`Shifts toward fewer gas moles if $f > 1$ and $\Delta n_{\mathrm{gas}} \ne 0$.`,
        },
        {
          name: 'Constant-$(T, P)$ Reactant-Addition Exception',
          formulaTex: String.raw`\text{Reverse shift when } \Delta n_{\mathrm{gas}} < 0 \text{ and } x_{\ce{A}} > \dfrac{a}{-\Delta n_{\mathrm{gas}}}`,
          conditionNote: String.raw`For $\ce{N2 + 3 H2 <=> 2 NH3}$, adding $\ce{N2}$ at constant $(T,P)$ shifts reverse when $x_{\ce{N2}} > 0.50$.`,
        },
      ],
      commonMistakes: [
        String.raw`Claiming that increasing pressure or adding a reactant changes $K_p$; only temperature changes $K^\circ$.`,
        String.raw`Assuming that adding an inert gas at constant volume shifts a gas equilibrium, or assuming inert gas at constant pressure has no effect when $\Delta n_{\mathrm{gas}} \ne 0$.`,
        String.raw`Mixing $\mathrm{kJ\cdot mol^{-1}}$ for $\Delta_{\mathrm{r}} H^\circ$ with $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ inside the van 't Hoff equation (off by $10^3$).`,
      ],
    },
    {
      id: 'chem-15-4',
      chapterNumber: 15,
      sectionCode: '15.4',
      title: String.raw`Thermodynamic Foundation of Equilibrium: Reaction Extent ($\xi$), $G(\xi)$, and Coupled Equilibria`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-3', 'chem-14-4', 'chem-15-1'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy and Equilibrium Well',
          context: String.raw`Visualize the convex curve $G(\xi)$ reaching its interior minimum where $\Delta_{\mathrm{r}} G = 0$.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '4-1',
          sectionCode: '4.1',
          label: 'Limits, Continuity, Differentiation Rules, and Extrema',
          context: String.raw`Locate the unique interior minimum of $G(\xi)$ from $\dfrac{dG}{d\xi} = 0$ and verify $\dfrac{d^2 G}{d\xi^2} > 0$.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive the exact equilibrium criterion $\Delta_{\mathrm{r}} G \equiv \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \sum_i \nu_i \mu_i = 0$ and prove why mixing entropy forces an interior minimum ($0 < \xi_{\mathrm{eq}} < \xi_{\max}$).`,
        String.raw`Apply $\Delta_{\mathrm{r}} G^\circ = -R T \ln K^\circ$ and the $298.15\;\mathrm{K}$ decade benchmark ($5.71\;\mathrm{kJ\cdot mol^{-1}}$ per factor of $10$ in $K^\circ$).`,
        String.raw`Incorporate real-gas fugacity coefficients ($K^\circ = K_p K_\phi$) and solution activity coefficients ($K^\circ = K_c K_\gamma$) into non-ideal equilibrium calculations.`,
        String.raw`Analyze **thermodynamic coupling** in bioenergetics ($\mathrm{ATP}$ hydrolysis) and extractive metallurgy by summing $\Delta_{\mathrm{r}} G^\circ$ and multiplying $K^\circ$.`,
      ],
      overviewTex: String.raw`Chemical equilibrium is the direct macroscopic consequence of the Second Law at constant $(T, P)$: total Gibbs energy $G(\xi)$ falls until its slope $\Delta_{\mathrm{r}} G = \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P}$ vanishes. Because the entropy of mixing has an infinite negative slope at both pure-reactant ($\xi \to 0$) and pure-product ($\xi \to \xi_{\max}$) boundaries, homogeneous reactions never proceed strictly to $0\%$ or $100\%$. Extending this framework with fugacity coefficients and thermodynamic coupling links laboratory $K$ values directly to real high-pressure reactors and living cells.`,
      lectureBlocks: [
        {
          id: 'chem-15-4-b1',
          heading: String.raw`1. Reaction Extent ($\xi$) and the Interior Minimum of $G(\xi)$`,
          bodyTex: String.raw`For any closed reaction with stoichiometric numbers $\nu_i$ (negative for reactants, positive for products), every species mole count evolves linearly with a single scalar coordinate, the **extent of reaction** $\xi$ (in $\mathrm{mol}$):
$$n_i(\xi) = n_{i,0} + \nu_i \xi, \qquad dn_i = \nu_i\,d\xi$$
At constant $T$ and $P$, the fundamental equation $dG = \sum_i \mu_i\,dn_i$ becomes:
$$dG = \left(\sum_i \nu_i \mu_i\right) d\xi \implies \Delta_{\mathrm{r}} G \equiv \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \sum_i \nu_i \mu_i$$
Substituting $\mu_i = \mu_i^\circ + R T \ln a_i$ separates the pure-component standard difference from the composition-dependent reaction quotient $Q = \prod_i a_i^{\nu_i}$:
$$\Delta_{\mathrm{r}} G = \sum_i \nu_i \mu_i^\circ + R T \ln \prod_i a_i^{\nu_i} = \Delta_{\mathrm{r}} G^\circ + R T \ln Q$$
At equilibrium, $G(\xi)$ reaches its unique global minimum ($\Delta_{\mathrm{r}} G = 0$ and $\dfrac{\partial^2 G}{\partial \xi^2} > 0$), yielding the cornerstone identity:
$$\Delta_{\mathrm{r}} G^\circ = -R T \ln K^\circ \iff K^\circ = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T}\right)$$
Consider the simplest ideal gas isomerization $\ce{A(g) <=> B(g)}$ starting from $1\;\mathrm{mol}$ of pure $\ce{A}$ ($n_{\ce{A}} = 1 - \xi$, $n_{\ce{B}} = \xi$):
$$G(\xi) = (1 - \xi)\mu_{\ce{A}}^\circ + \xi \mu_{\ce{B}}^\circ + R T\bigl[(1 - \xi)\ln(1 - \xi) + \xi\ln\xi\bigr]$$
Because $\dfrac{d}{d\xi}[\xi\ln\xi] = \ln\xi + 1 \to -\infty$ as $\xi \to 0^+$ and $+\infty$ as $\xi \to 1^-$, the Gibbs curve **always** dips below both endpoints. Even when $\Delta_{\mathrm{r}} G^\circ = 0$ ($K^\circ = 1$), the minimum sits at $\xi_{\mathrm{eq}} = 0.50$ with $G_{\min}$ lowered by $-R T \ln 2 = -1.72\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$ purely from mixing entropy.`,
        },
        {
          id: 'chem-15-4-b2',
          heading: String.raw`2. Magnitude Benchmarks and Non-Ideal Equilibria ($K_\phi$ and $K_\gamma$)`,
          bodyTex: String.raw`Because $K^\circ$ depends exponentially on $\Delta_{\mathrm{r}} G^\circ$, modest energetic differences produce dramatic equilibrium shifts. At $T = 298.15\;\mathrm{K}$:
$$R T \ln 10 = (8.3145)(298.15)(2.3026) = 5.708\;\mathrm{kJ\cdot mol^{-1}}$$
Every decrease of $5.71\;\mathrm{kJ\cdot mol^{-1}}$ in $\Delta_{\mathrm{r}} G^\circ$ multiplies $K^\circ$ by a factor of $10$:
$$\begin{array}{lccccc}
\hline
\Delta_{\mathrm{r}} G^\circ(298.15\;\mathrm{K})\;(\mathrm{kJ\cdot mol^{-1}}) & +28.5 & +5.71 & 0 & -5.71 & -28.5 \\
\hline
K^\circ & 10^{-5} & 10^{-1} & 1 & 10^{+1} & 10^{+5} \\
\hline
\end{array}$$

At elevated pressures (e.g., $100\text{--}500\;\mathrm{bar}$ industrial reactors) or concentrated ionic solutions, ideal partial pressures and concentrations must be replaced by **fugacities** $f_i = \phi_i P_i$ and **activities** $a_i = \gamma_i (c_i / c^\circ)$:
$$K^\circ = \prod_i \left(\dfrac{\phi_i P_i}{P^\circ}\right)^{\nu_i} = K_\phi K_p, \qquad K^\circ = \prod_i \left(\dfrac{\gamma_i c_i}{c^\circ}\right)^{\nu_i} = K_\gamma K_c$$
While $K^\circ(T)$ remains strictly independent of total pressure, $K_\phi(T, P)$ varies with pressure. In high-pressure ammonia synthesis ($\ce{\dfrac{1}{2} N2 + \dfrac{3}{2} H2 <=> NH3}$ at $300\;\mathrm{bar}$), attractive intermolecular forces give $\phi_{\ce{NH3}} < 1$ while repulsive excluded volume gives $\phi_{\ce{N2}}, \phi_{\ce{H2}} > 1$, making $K_\phi < 1$ and boosting the real partial-pressure ratio $K_p = \dfrac{K^\circ}{K_\phi}$ by over $30\%$ above the ideal-gas prediction.`,
        },
        {
          id: 'chem-15-4-b3',
          heading: '3. Thermodynamic Coupling in Bioenergetics and Metallurgy',
          bodyTex: String.raw`An endergonic reaction ($\Delta_{\mathrm{r}} G_1^\circ > 0$, $K_1^\circ < 1$) cannot achieve high yield alone, yet it proceeds quantitatively when **coupled** through a shared chemical intermediate to a strongly exergonic reaction ($\Delta_{\mathrm{r}} G_2^\circ < 0$, $K_2^\circ \gg 1$) such that:
$$\Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ = \Delta_{\mathrm{r}} G_1^\circ + \Delta_{\mathrm{r}} G_2^\circ < 0 \iff K_{\mathrm{net}}^\circ = K_1^\circ K_2^\circ > 1$$
Crucially, thermodynamic coupling requires a **shared chemical mechanism or intermediate** (such as an enzyme active site transferring a phosphoryl group directly from $\mathrm{ATP}$ to glucose, or gaseous $\ce{S}$/$\ce{O2}$ reacting inside a smelting furnace); merely mixing two uncoupled reactions in the same vessel does not drive the unfavorable step.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-4-ex1',
          number: '15.4.1',
          title: String.raw`Locating the Exact Minimum of $G(\xi)$ for an Isomerization`,
          promptTex: String.raw`For the ideal-gas isomerization $\ce{A(g) <=> B(g)}$ at $298.15\;\mathrm{K}$, $\Delta_{\mathrm{r}} G^\circ = -5.71\;\mathrm{kJ\cdot mol^{-1}}$. Starting from $1.00\;\mathrm{mol}$ of pure $\ce{A}$: (a) find $K^\circ$ and $\xi_{\mathrm{eq}}$; (b) compute the Gibbs energy drop $G(\xi_{\mathrm{eq}}) - G(0)$ relative to pure $\ce{A}$; and (c) verify that $G(\xi_{\mathrm{eq}})$ lies strictly below pure $\ce{B}$ ($G(1)$).`,
          stepsNote: String.raw`Use $K^\circ = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT}\right)$, $\xi_{\mathrm{eq}} = \dfrac{K^\circ}{1 + K^\circ}$, and substitute into $G(\xi) - G(0) = \xi\Delta_{\mathrm{r}} G^\circ + RT[(1-\xi)\ln(1-\xi) + \xi\ln\xi]$.`,
          solutionTex: String.raw`**(a) Equilibrium Constant and Extent:**
$$K^\circ = \exp\!\left(\dfrac{5710}{(8.3145)(298.15)}\right) = e^{2.3034} = 10.01$$
Since $K^\circ = \dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}}$:
$$\xi_{\mathrm{eq}} = \dfrac{K^\circ}{1 + K^\circ} = \dfrac{10.01}{11.01} = 0.9092\;\mathrm{mol}$$

**(b) Gibbs Energy Drop Relative to Pure $\ce{A}$:**
Substituting $\Delta_{\mathrm{r}} G^\circ = -RT\ln\!\left(\dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}}\right)$ simplifies $G(\xi_{\mathrm{eq}}) - G(0)$ to:
$$G(\xi_{\mathrm{eq}}) - G(0) = R T \ln(1 - \xi_{\mathrm{eq}}) = -R T \ln(1 + K^\circ) = -(8.3145)(298.15)\ln(11.01) = -5.95\;\mathrm{kJ\cdot mol^{-1}}$$

**(c) Comparison Against Pure $\ce{B}$:**
Pure $\ce{B}$ sits at $G(1) - G(0) = \Delta_{\mathrm{r}} G^\circ = -5.71\;\mathrm{kJ\cdot mol^{-1}}$, so:
$$G(\xi_{\mathrm{eq}}) - G(1) = -5.946 - (-5.710) = -0.236\;\mathrm{kJ\cdot mol^{-1}} < 0$$
Mixing entropy stabilizes the $90.9\%\;\ce{B} / 9.1\%\;\ce{A}$ equilibrium mixture by $0.236\;\mathrm{kJ\cdot mol^{-1}}$ below pure $\ce{B}$.`,
        },
        {
          id: 'chem-15-4-ex2',
          number: '15.4.2',
          title: String.raw`Bioenergetic Coupling: $\mathrm{ATP}$-Driven Phosphorylation of Glucose`,
          promptTex: String.raw`At physiological temperature ($310.15\;\mathrm{K}$, $\mathrm{pH}\;7$), direct glucose phosphorylation is endergonic:
$$(1)\;\text{Glucose} + \mathrm{P}_i \rightleftharpoons \text{Glucose-6-phosphate} + \ce{H2O}, \qquad \Delta_{\mathrm{r}} G_1^{\circ\prime} = +13.8\;\mathrm{kJ\cdot mol^{-1}}$$
Hexokinase couples this step directly to $\mathrm{ATP}$ hydrolysis:
$$(2)\;\mathrm{ATP} + \ce{H2O} \rightleftharpoons \mathrm{ADP} + \mathrm{P}_i, \qquad \Delta_{\mathrm{r}} G_2^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$$
Calculate $K_1'$, $K_2'$, $\Delta_{\mathrm{r}} G_{\mathrm{net}}^{\circ\prime}$, and $K_{\mathrm{net}}'$ for the coupled enzymatic reaction.`,
          stepsNote: String.raw`Evaluate $K' = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^{\circ\prime}}{RT}\right)$ at $T = 310.15\;\mathrm{K}$ ($RT = 2.5787\;\mathrm{kJ\cdot mol^{-1}}$) and confirm $K_{\mathrm{net}}' = K_1' K_2'$.`,
          solutionTex: String.raw`**Individual Equilibrium Constants at $310.15\;\mathrm{K}$ ($R T = 2.5787\;\mathrm{kJ\cdot mol^{-1}}$):**
$$K_1' = \exp\!\left(-\dfrac{13.8}{2.5787}\right) = e^{-5.3515} = 4.74 \times 10^{-3}$$
$$K_2' = \exp\!\left(+\dfrac{30.5}{2.5787}\right) = e^{+11.828} = 1.37 \times 10^{5}$$

**Coupled Reaction ($\text{Glucose} + \mathrm{ATP} \rightleftharpoons \text{Glucose-6-phosphate} + \mathrm{ADP}$):**
$$\Delta_{\mathrm{r}} G_{\mathrm{net}}^{\circ\prime} = +13.8 + (-30.5) = -16.7\;\mathrm{kJ\cdot mol^{-1}}$$
$$K_{\mathrm{net}}' = K_1' K_2' = (4.741 \times 10^{-3})(1.370 \times 10^{5}) = 6.49 \times 10^2$$
Coupling amplifies the equilibrium constant by more than five orders of magnitude, trapping glucose quantitatively inside cells.`,
        },
        {
          id: 'chem-15-4-ex3',
          number: '15.4.3',
          title: String.raw`Non-Ideal Fugacity Correction in High-Pressure Ammonia Synthesis`,
          promptTex: String.raw`For $\ce{\dfrac{1}{2} N2(g) + \dfrac{3}{2} H2(g) <=> NH3(g)}$ at $723\;\mathrm{K}$, the true thermodynamic constant is $K^\circ = 6.50 \times 10^{-3}$. At $P_{\mathrm{tot}} = 300\;\mathrm{bar}$, the gas fugacity coefficients are $\phi_{\ce{N2}} = 1.14$, $\phi_{\ce{H2}} = 1.09$, and $\phi_{\ce{NH3}} = 0.91$. Compute $K_\phi$, the effective pressure ratio $K_p = \dfrac{K^\circ}{K_\phi}$, and the percentage increase over the ideal-gas $K_p$.`,
          stepsNote: String.raw`Evaluate $K_\phi = \dfrac{\phi_{\ce{NH3}}}{\phi_{\ce{N2}}^{1/2}\phi_{\ce{H2}}^{3/2}}$ and divide $K^\circ$ by $K_\phi$.`,
          solutionTex: String.raw`**Fugacity-Coefficient Ratio $K_\phi$:**
$$K_\phi = \dfrac{\phi_{\ce{NH3}}}{\phi_{\ce{N2}}^{1/2}\,\phi_{\ce{H2}}^{3/2}} = \dfrac{0.91}{(1.14)^{1/2}(1.09)^{3/2}} = \dfrac{0.91}{(1.0677)(1.1380)} = 0.7489$$

**Effective Non-Ideal $K_p$:**
$$K_p = \dfrac{K^\circ}{K_\phi} = \dfrac{6.50 \times 10^{-3}}{0.7489} = 8.68 \times 10^{-3}$$
$$\text{Percentage boost} = \left(\dfrac{8.679 \times 10^{-3}}{6.50 \times 10^{-3}} - 1\right) \times 100\% = +33.5\%$$
Real-gas non-ideality at $300\;\mathrm{bar}$ makes ammonia synthesis noticeably more favorable than ideal-gas thermodynamics predicts.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-4-pp1',
          number: '15.4.1',
          title: String.raw`Applying the $298.15\;\mathrm{K}$ Decade Rule Between $\Delta_{\mathrm{r}} G^\circ$ and $K^\circ$`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, show that $\Delta_{\mathrm{r}} G^\circ = -5.708\;\mathrm{kJ\cdot mol^{-1}} \times \log_{10} K^\circ$, and use this relation to find $K^\circ$ when $\Delta_{\mathrm{r}} G^\circ = -28.54\;\mathrm{kJ\cdot mol^{-1}}$.`,
          hintTex: String.raw`Convert $\ln K^\circ = (\ln 10)\log_{10} K^\circ$ inside $\Delta_{\mathrm{r}} G^\circ = -RT\ln K^\circ$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} G^\circ = -(R T \ln 10)\log_{10} K^\circ = -(8.3145)(298.15)(2.302585)\log_{10} K^\circ = -5.708\;\mathrm{kJ\cdot mol^{-1}} \times \log_{10} K^\circ$$
For $\Delta_{\mathrm{r}} G^\circ = -28.54\;\mathrm{kJ\cdot mol^{-1}}$:
$$\log_{10} K^\circ = \dfrac{-28.54}{-5.708} = 5.000 \implies K^\circ = 1.00 \times 10^{5}$$`,
        },
        {
          id: 'chem-15-4-pp2',
          number: '15.4.2',
          title: String.raw`Metallurgical Coupling in Roasting Copper(I) Sulfide`,
          difficulty: 'Standard',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, direct decomposition $\ce{Cu2S(s) <=> 2 Cu(s) + S(s)}$ is nonspontaneous ($\Delta_{\mathrm{r}} G_1^\circ = +86.2\;\mathrm{kJ\cdot mol^{-1}}$), while sulfur combustion $\ce{S(s) + O2(g) <=> SO2(g)}$ has $\Delta_{\mathrm{r}} G_2^\circ = -300.1\;\mathrm{kJ\cdot mol^{-1}}$. Calculate $\Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ$ and $K_{\mathrm{net}}^\circ$ for coupled roasting $\ce{Cu2S(s) + O2(g) <=> 2 Cu(s) + SO2(g)}$.`,
          hintTex: String.raw`Add the two $\Delta_{\mathrm{r}} G^\circ$ values and convert via $K_{\mathrm{net}}^\circ = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ}{RT}\right)$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ = +86.2 + (-300.1) = -213.9\;\mathrm{kJ\cdot mol^{-1}}$$
$$K_{\mathrm{net}}^\circ = \exp\!\left(+\dfrac{213900}{(8.3145)(298.15)}\right) = e^{86.286} = 2.98 \times 10^{37}$$`,
        },
        {
          id: 'chem-15-4-pp3',
          number: '15.4.3',
          title: String.raw`Proving Strict Convexity of $G(\xi)$ for an Ideal Gas Isomerization`,
          difficulty: 'Derivation',
          promptTex: String.raw`For $1\;\mathrm{mol}$ of ideal-gas mixture undergoing $\ce{A(g) <=> B(g)}$ at constant $(T, P)$, differentiate $G(\xi) = (1-\xi)\mu_{\ce{A}}^\circ + \xi\mu_{\ce{B}}^\circ + R T[(1-\xi)\ln(1-\xi) + \xi\ln\xi]$ twice with respect to $\xi$. Show that: (a) $\dfrac{dG}{d\xi} = 0$ yields $\dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}} = K^\circ$; and (b) $\dfrac{d^2 G}{d\xi^2} = \dfrac{R T}{\xi(1 - \xi)} > 0$ for all $\xi \in (0, 1)$, proving uniqueness and stability of equilibrium.`,
          hintTex: String.raw`Use $\dfrac{d}{d\xi}[x\ln x] = \ln x + 1$ and track the minus sign from the chain rule on $(1 - \xi)$.`,
          solutionTex: String.raw`**(a) First Derivative ($\Delta_{\mathrm{r}} G = 0$):**
$$\dfrac{dG}{d\xi} = (\mu_{\ce{B}}^\circ - \mu_{\ce{A}}^\circ) + R T\bigl[-(\ln(1 - \xi) + 1) + (\ln\xi + 1)\bigr] = \Delta_{\mathrm{r}} G^\circ + R T \ln\!\left(\dfrac{\xi}{1 - \xi}\right)$$
Setting $\dfrac{dG}{d\xi} = 0$ yields $\ln\!\left(\dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}}\right) = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T} = \ln K^\circ$, so $\dfrac{\xi_{\mathrm{eq}}}{1 - \xi_{\mathrm{eq}}} = K^\circ$.

**(b) Second Derivative (Convexity and Stability):**
$$\dfrac{d^2 G}{d\xi^2} = R T\left(\dfrac{1}{\xi} + \dfrac{1}{1 - \xi}\right) = \dfrac{R T}{\xi(1 - \xi)} > 0 \qquad \forall\,\xi \in (0, 1)$$
Because $G(\xi)$ is strictly convex on $(0, 1)$ with slopes tending to $-\infty$ at $\xi \to 0^+$ and $+\infty$ at $\xi \to 1^-$, the equilibrium minimum $\xi_{\mathrm{eq}}$ is strictly interior, unique, and thermodynamically stable.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Gibbs Slope and Equilibrium Criterion',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G \equiv \left(\dfrac{\partial G}{\partial \xi}\right)_{T,P} = \Delta_{\mathrm{r}} G^\circ + R T \ln Q = 0 \implies \Delta_{\mathrm{r}} G^\circ = -R T \ln K^\circ`,
          conditionNote: String.raw`Exact at constant $T$ and $P$ using dimensionless activity quotient $Q$.`,
        },
        {
          name: String.raw`Decade Rule at $298.15\;\mathrm{K}$`,
          formulaTex: String.raw`\Delta_{\mathrm{r}} G^\circ = -(5.708\;\mathrm{kJ\cdot mol^{-1}})\log_{10} K^\circ`,
          conditionNote: String.raw`Each $-5.71\;\mathrm{kJ\cdot mol^{-1}}$ shift multiplies $K^\circ$ by $10$.`,
        },
        {
          name: 'Non-Ideal Real-Gas and Solution Equilibrium',
          formulaTex: String.raw`K^\circ = K_\phi K_p = K_\gamma K_c`,
          conditionNote: String.raw`$K_\phi = \prod \phi_i^{\nu_i}$ (fugacity coefficients); $K_\gamma = \prod \gamma_i^{\nu_i}$ (activity coefficients).`,
        },
        {
          name: 'Thermodynamic Coupling Law',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G_{\mathrm{net}}^\circ = \Delta_{\mathrm{r}} G_1^\circ + \Delta_{\mathrm{r}} G_2^\circ \iff K_{\mathrm{net}}^\circ = K_1^\circ K_2^\circ`,
          conditionNote: String.raw`Requires a shared chemical intermediate or mechanistic pathway.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing $\Delta_{\mathrm{r}} G^\circ$ (a fixed constant for a given $T$ that determines $K^\circ$) with $\Delta_{\mathrm{r}} G$ (the instantaneous slope that equals $0$ at equilibrium).`,
        String.raw`Believing a reaction with $\Delta_{\mathrm{r}} G^\circ < 0$ proceeds strictly to $100\%$ completion ($\xi = \xi_{\max}$); mixing entropy always places $\xi_{\mathrm{eq}}$ strictly inside $(0, \xi_{\max})$.`,
        String.raw`Evaluating $K^\circ = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{RT}\right)$ without converting $\Delta_{\mathrm{r}} G^\circ$ from $\mathrm{kJ\cdot mol^{-1}}$ to $\mathrm{J\cdot mol^{-1}}$.`,
      ],
    },
    {
      id: 'chem-15-5',
      chapterNumber: 15,
      sectionCode: '15.5',
      title: String.raw`Simultaneous, Consecutive, and Gas-Solid Heterogeneous Multiphase Equilibria`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-12-5', 'chem-15-2'],
      mathConnections: [
        {
          sectionId: '3-2',
          sectionCode: '3.2',
          label: 'Linear Systems, Row Reduction, and Rank',
          context: String.raw`Determine the number of independent reactions $R_{\mathrm{ind}}$ and independent components $C$ for the Gibbs phase rule.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply the **Gibbs phase rule** with chemical reactions ($F = C - P + 2$, where $C = N - R_{\mathrm{ind}} - S_{\mathrm{stoich}}$) to determine the degrees of freedom of gas-solid equilibria.`,
        String.raw`Calculate the **minimum solid mass** required to establish a heterogeneous gas-solid equilibrium in a closed vessel of volume $V$ and analyze what happens when solid is exhausted.`,
        String.raw`Solve **simultaneous equilibria** (such as iron-oxide reduction coupled to the Boudouard carbon reaction) using shared-species partial-pressure coupling.`,
        String.raw`Predict **salt-hydrate efflorescence** and **deliquescence** thresholds from water-vapor dissociation pressures and relative humidity.`,
      ],
      overviewTex: String.raw`Real chemical reactors, blast furnaces, atmospheric mineral crusts, and laboratory desiccators rarely contain a single homogeneous reaction. Instead, multiple phases and simultaneous coupled equilibria compete for shared gaseous intermediates. Combining the **Gibbs phase rule**, exact solid-presence thresholds, and shared-pressure algebraic coupling yields complete predictive control over multiphase equilibria.`,
      lectureBlocks: [
        {
          id: 'chem-15-5-b1',
          heading: String.raw`1. Gibbs Phase Rule with Reactions and Solid-Threshold Limits`,
          bodyTex: String.raw`For a reactive multiphase system containing $N$ distinct chemical species, $R_{\mathrm{ind}}$ independent chemical equilibria, and $S_{\mathrm{stoich}}$ additional stoichiometric constraints (such as charge neutrality or equal gas production from a single decomposing solid), the number of independent components is $C = N - R_{\mathrm{ind}} - S_{\mathrm{stoich}}$, and the **Gibbs phase rule** gives the thermodynamic degrees of freedom $F$:
$$F = C - P + 2$$
Consider thermal limestone decomposition $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$:
- Species: $N = 3$ ($\ce{CaCO3}$, $\ce{CaO}$, $\ce{CO2}$); independent reaction: $R_{\mathrm{ind}} = 1$; no extra gas constraint ($S_{\mathrm{stoich}} = 0$), so $C = 3 - 1 = 2$.
- Phases when all three coexist: $P = 3$ (two immiscible solids plus one gas phase).
- Degrees of freedom: $F = 2 - 3 + 2 = 1$.

Because $F = 1$, specifying temperature $T$ **uniquely fixes** the equilibrium decomposition pressure $P_{\ce{CO2}} = K_p(T)$. However, this phase-rule lock holds **only while both solids remain physically present**:
1. **Complete Decomposition (Too Little Solid):** If the initial moles of $\ce{CaCO3}$ satisfy $n_0 < \dfrac{K_p V}{R T}$, every grain of $\ce{CaCO3}$ decomposes before $P_{\ce{CO2}}$ reaches $K_p$. The solid phase disappears ($P$ drops from $3$ to $2$, $F$ rises to $2$), and the final pressure is simply $P_{\ce{CO2}} = \dfrac{n_0 R T}{V} < K_p$.
2. **Complete Recarbonation (Excess External $P_{\ce{CO2}}$):** If external $P_{\ce{CO2}} > K_p(T)$ is enforced, all $\ce{CaO(s)}$ converts into $\ce{CaCO3(s)}$.`,
        },
        {
          id: 'chem-15-5-b2',
          heading: String.raw`2. Multi-Gas Solid Decomposition and Simultaneous Coupled Equilibria`,
          bodyTex: String.raw`When a solid decomposes into two or more gases, such as ammonium hydrosulfide $\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$ ($K_p = P_{\ce{NH3}} P_{\ce{H2S}}$) or ammonium carbamate $\ce{NH4CO2NH2(s) <=> 2 NH3(g) + CO2(g)}$ ($K_p = P_{\ce{NH3}}^2 P_{\ce{CO2}}$), pre-loading one product gas suppresses sublimation of the other through the **common-gas effect** while keeping the activity product equal to $K_p$.

When **two heterogeneous equilibria operate simultaneously** in the same vessel, every shared gas has a single physical partial pressure that must satisfy **both** equilibrium expressions at once. In a blast furnace at $1000\;\mathrm{K}$, wüstite reduction and the Boudouard equilibrium coexist over solid $\ce{FeO}$, $\ce{Fe}$, and coke $\ce{C}$:
$$(1)\;\ce{FeO(s) + CO(g) <=> Fe(s) + CO2(g)}, \qquad K_{p,1} = \dfrac{P_{\ce{CO2}}}{P_{\ce{CO}}}$$
$$(2)\;\ce{C(s) + CO2(g) <=> 2 CO(g)}, \qquad K_{p,2} = \dfrac{P_{\ce{CO}}^2}{P_{\ce{CO2}}}$$
Multiplying the two expressions eliminates $P_{\ce{CO2}}$ immediately:
$$K_{p,1} K_{p,2} = \left(\dfrac{P_{\ce{CO2}}}{P_{\ce{CO}}}\right)\left(\dfrac{P_{\ce{CO}}^2}{P_{\ce{CO2}}}\right) = P_{\ce{CO}}, \qquad P_{\ce{CO2}} = K_{p,1} P_{\ce{CO}} = K_{p,1}^2 K_{p,2}$$
With $N = 5$ species, $R_{\mathrm{ind}} = 2$ reactions ($C = 3$), and $P = 4$ phases ($\ce{FeO}$, $\ce{Fe}$, $\ce{C}$, gas), $F = 3 - 4 + 2 = 1$: temperature alone locks **both** $P_{\ce{CO}}$ and $P_{\ce{CO2}}$ uniquely.`,
        },
        {
          id: 'chem-15-5-b3',
          heading: String.raw`3. Salt-Hydrate Equilibria: Efflorescence and Deliquescence`,
          bodyTex: String.raw`Crystalline salt hydrates exchange water vapor stepwise with ambient air, forming discrete constant-pressure plateaus at fixed $T$. For copper(II) sulfate pentahydrate:
$$\ce{CuSO4\cdot 5 H2O(s) <=> CuSO4\cdot 3 H2O(s) + 2 H2O(g)}, \qquad K_p = \left(\dfrac{P_{\ce{H2O}}}{P^\circ}\right)^2$$
The equilibrium water-vapor pressure is $P_{\ce{H2O,eq}} = P^\circ\sqrt{K_p}$, corresponding to a critical relative humidity $\mathrm{RH}_{\mathrm{crit}} = \dfrac{P_{\ce{H2O,eq}}}{P_{\ce{H2O}}^\circ(T)} \times 100\%$:
- **Efflorescence ($\mathrm{RH}_{\mathrm{air}} < \mathrm{RH}_{\mathrm{crit}}$):** Ambient air is drier than the hydrate's dissociation pressure, so the crystal spontaneously loses water of crystallization and crumbles into a lower hydrate powder.
- **Hydration ($\mathrm{RH}_{\mathrm{air}} > \mathrm{RH}_{\mathrm{crit}}$):** The lower hydrate absorbs atmospheric moisture to regenerate the higher hydrate.
- **Deliquescence ($\mathrm{RH}_{\mathrm{air}} > \mathrm{RH}_{\mathrm{sat\;soln}}$):** When ambient humidity exceeds the vapor pressure of a saturated aqueous solution of the salt (such as $\ce{CaCl2}$ or $\ce{NaOH}$), the solid absorbs water continuously until it dissolves completely into a liquid brine.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-5-ex1',
          number: '15.5.1',
          title: String.raw`Minimum $\ce{CaCO3}$ Mass Threshold to Establish Limestone Equilibrium`,
          promptTex: String.raw`At $1100\;\mathrm{K}$, $\ce{CaCO3(s) <=> CaO(s) + CO2(g)}$ has $K_p = 0.360$ (in $\mathrm{bar}$). (a) Calculate the minimum mass of $\ce{CaCO3(s)}$ ($M = 100.09\;\mathrm{g\cdot mol^{-1}}$) needed in an evacuated $10.0\;\mathrm{L}$ vessel at $1100\;\mathrm{K}$ to establish solid-gas equilibrium. (b) Find the final $P_{\ce{CO2}}$ if only $2.00\;\mathrm{g}$ of $\ce{CaCO3(s)}$ is loaded.`,
          stepsNote: String.raw`Use $n_{\min} = \dfrac{K_p V}{R T}$ with $R = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$. If loaded mass is below $m_{\min}$, all solid decomposes.`,
          solutionTex: String.raw`**(a) Minimum Mass Required for Equilibrium:**
$$n_{\ce{CO2},\min} = \dfrac{P_{\ce{CO2}} V}{R T} = \dfrac{(0.360\;\mathrm{bar})(10.0\;\mathrm{L})}{(0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}})(1100\;\mathrm{K})} = 0.03936\;\mathrm{mol}$$
$$m_{\min}(\ce{CaCO3}) = (0.03936\;\mathrm{mol})(100.09\;\mathrm{g\cdot mol^{-1}}) = 3.94\;\mathrm{g}$$

**(b) Vessel Loaded with Only $2.00\;\mathrm{g}$ $\ce{CaCO3}$:**
Because $2.00\;\mathrm{g} < 3.94\;\mathrm{g}$, all $\ce{CaCO3(s)}$ decomposes completely ($n = \dfrac{2.00}{100.09} = 0.01998\;\mathrm{mol}$), leaving pure $\ce{CaO(s)}$ and unsaturated $\ce{CO2(g)}$:
$$P_{\ce{CO2}} = \dfrac{n R T}{V} = \dfrac{(0.01998)(0.083145)(1100)}{10.0} = 0.183\;\mathrm{bar} < 0.360\;\mathrm{bar}$$`,
        },
        {
          id: 'chem-15-5-ex2',
          number: '15.5.2',
          title: String.raw`Common-Gas Suppression of $\ce{NH4HS(s)}$ Sublimation`,
          promptTex: String.raw`At $298\;\mathrm{K}$, $\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$ has $K_p = 0.110$ (in $\mathrm{bar}^2$). (a) Calculate $P_{\ce{NH3}}$, $P_{\ce{H2S}}$, and $P_{\mathrm{tot}}$ when excess $\ce{NH4HS(s)}$ is placed in an evacuated flask. (b) Repeat if the flask initially contains $0.500\;\mathrm{bar}$ of pure $\ce{NH3(g)}$.`,
          stepsNote: String.raw`In part (a), stoichiometry forces $P_{\ce{NH3}} = P_{\ce{H2S}} = x$; in part (b), solve $(0.500 + x)x = 0.110$.`,
          solutionTex: String.raw`**(a) Evacuated Flask:**
$$P_{\ce{NH3}} = P_{\ce{H2S}} = \sqrt{K_p} = \sqrt{0.110} = 0.332\;\mathrm{bar}, \qquad P_{\mathrm{tot}} = 2(0.3317) = 0.663\;\mathrm{bar}$$

**(b) Pre-Filled with $0.500\;\mathrm{bar}$ $\ce{NH3(g)}$:**
Let $x$ be the partial pressure of $\ce{H2S(g)}$ formed by sublimation. Then $P_{\ce{NH3}} = 0.500 + x$ and $P_{\ce{H2S}} = x$:
$$(0.500 + x)x = 0.110 \implies x^2 + 0.500\,x - 0.110 = 0$$
$$x = \dfrac{-0.500 + \sqrt{(0.500)^2 + 4(0.110)}}{2} = \dfrac{-0.500 + 0.8307}{2} = 0.165\;\mathrm{bar}$$
Thus $P_{\ce{H2S}} = 0.165\;\mathrm{bar}$ and $P_{\ce{NH3}} = 0.665\;\mathrm{bar}$. Pre-loading $\ce{NH3}$ cuts solid sublimation in half.`,
        },
        {
          id: 'chem-15-5-ex3',
          number: '15.5.3',
          title: String.raw`Simultaneous Blast-Furnace Iron Reduction and Boudouard Equilibrium`,
          promptTex: String.raw`At $1000\;\mathrm{K}$, excess solid $\ce{FeO(s)}$, $\ce{Fe(s)}$, and graphite $\ce{C(s)}$ coexist in a sealed furnace governed by:
$$(1)\;\ce{FeO(s) + CO(g) <=> Fe(s) + CO2(g)}, \quad K_{p,1} = 0.403$$
$$(2)\;\ce{C(s) + CO2(g) <=> 2 CO(g)}, \quad K_{p,2} = 1.72\;\mathrm{bar}$$
Calculate the unique equilibrium pressures $P_{\ce{CO}}$, $P_{\ce{CO2}}$, and $P_{\mathrm{tot}}$.`,
          stepsNote: String.raw`Multiply $K_{p,1} = \dfrac{P_{\ce{CO2}}}{P_{\ce{CO}}}$ by $K_{p,2} = \dfrac{P_{\ce{CO}}^2}{P_{\ce{CO2}}}$ to isolate $P_{\ce{CO}}$ directly.`,
          solutionTex: String.raw`**Solving the Coupled Equilibrium System:**
$$P_{\ce{CO}} = K_{p,1} K_{p,2} = (0.403)(1.72\;\mathrm{bar}) = 0.693\;\mathrm{bar}$$
$$P_{\ce{CO2}} = K_{p,1} P_{\ce{CO}} = (0.403)(0.6932\;\mathrm{bar}) = 0.279\;\mathrm{bar}$$
$$P_{\mathrm{tot}} = P_{\ce{CO}} + P_{\ce{CO2}} = 0.6932 + 0.2793 = 0.973\;\mathrm{bar}$$
At $1000\;\mathrm{K}$, maintaining $P_{\mathrm{tot}} < 0.973\;\mathrm{bar}$ keeps the $\ce{CO}/\ce{CO2}$ ratio high enough for carbon to reduce $\ce{FeO}$ completely to metallic iron.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-5-pp1',
          number: '15.5.1',
          title: String.raw`Efflorescence Relative Humidity of $\ce{CuSO4\cdot 5 H2O}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`At $298\;\mathrm{K}$, $\ce{CuSO4\cdot 5 H2O(s) <=> CuSO4\cdot 3 H2O(s) + 2 H2O(g)}$ has $K_p = 1.086 \times 10^{-4}$ (in $\mathrm{atm}^2$), and pure liquid water has vapor pressure $P_{\ce{H2O}}^\circ = 0.0313\;\mathrm{atm}$. Calculate the equilibrium $P_{\ce{H2O}}$ and the critical relative humidity below which blue $\ce{CuSO4\cdot 5 H2O}$ effloresces.`,
          hintTex: String.raw`Solve $P_{\ce{H2O}}^2 = K_p$, then divide by $P_{\ce{H2O}}^\circ = 0.0313\;\mathrm{atm}$.`,
          solutionTex: String.raw`$$P_{\ce{H2O,eq}} = \sqrt{1.086 \times 10^{-4}} = 1.042 \times 10^{-2}\;\mathrm{atm}$$
$$\mathrm{RH}_{\mathrm{crit}} = \dfrac{1.042 \times 10^{-2}}{0.0313} \times 100\% = 33.3\%$$
Whenever laboratory relative humidity falls below $33.3\%$ at $298\;\mathrm{K}$, $\ce{CuSO4\cdot 5 H2O}$ spontaneously dehydrates to the trihydrate.`,
        },
        {
          id: 'chem-15-5-pp2',
          number: '15.5.2',
          title: String.raw`Dissociation Pressure of Solid Ammonium Carbamate`,
          difficulty: 'Standard',
          promptTex: String.raw`At $298\;\mathrm{K}$, solid ammonium carbamate decomposes via $\ce{NH4CO2NH2(s) <=> 2 NH3(g) + CO2(g)}$ with $K_p = 2.90 \times 10^{-5}$ (in $\mathrm{bar}^3$). Calculate $P_{\ce{CO2}}$, $P_{\ce{NH3}}$, and $P_{\mathrm{tot}}$ in an evacuated flask containing excess solid.`,
          hintTex: String.raw`Set $P_{\ce{CO2}} = x$ and $P_{\ce{NH3}} = 2x$, giving $K_p = (2x)^2(x) = 4x^3$.`,
          solutionTex: String.raw`$$4x^3 = 2.90 \times 10^{-5} \implies x = \left(\dfrac{2.90 \times 10^{-5}}{4}\right)^{1/3} = 1.94 \times 10^{-2}\;\mathrm{bar}$$
$$P_{\ce{CO2}} = 0.0194\;\mathrm{bar}, \qquad P_{\ce{NH3}} = 2x = 0.0387\;\mathrm{bar}, \qquad P_{\mathrm{tot}} = 3x = 0.0581\;\mathrm{bar}$$`,
        },
        {
          id: 'chem-15-5-pp3',
          number: '15.5.3',
          title: String.raw`Phase-Rule Degrees of Freedom for $\ce{NH4HS(s)}$ With and Without Excess $\ce{NH3}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Apply the reactive Gibbs phase rule $F = (N - R_{\mathrm{ind}} - S_{\mathrm{stoich}}) - P + 2$ to $\ce{NH4HS(s) <=> NH3(g) + H2S(g)}$ in two cases: (a) pure solid subliming into an evacuated vessel ($P_{\ce{NH3}} = P_{\ce{H2S}}$); and (b) solid subliming into a flask pre-charged with an arbitrary amount of $\ce{NH3(g)}$. Explain physically why $F$ increases by $1$ in case (b).`,
          hintTex: String.raw`Count $N = 3$ species, $R_{\mathrm{ind}} = 1$ reaction, and $P = 2$ phases (one solid, one gas); note that case (a) imposes $S_{\mathrm{stoich}} = 1$ ($x_{\ce{NH3}} = x_{\ce{H2S}}$) whereas case (b) has $S_{\mathrm{stoich}} = 0$.`,
          solutionTex: String.raw`**(a) Pure Solid in Evacuated Vessel:**
$N = 3$ ($\ce{NH4HS}$, $\ce{NH3}$, $\ce{H2S}$), $R_{\mathrm{ind}} = 1$, $S_{\mathrm{stoich}} = 1$ (equal gas stoichiometry forces $P_{\ce{NH3}} = P_{\ce{H2S}}$), giving $C = 3 - 1 - 1 = 1$. With $P = 2$ phases (solid + gas):
$$F = 1 - 2 + 2 = 1$$
Choosing $T$ alone fixes $P_{\ce{NH3}} = P_{\ce{H2S}} = \sqrt{K_p(T)}$ and $P_{\mathrm{tot}} = 2\sqrt{K_p(T)}$ uniquely.

**(b) Arbitrary Pre-Charged $\ce{NH3(g)}$:**
Removing the equal-pressure constraint sets $S_{\mathrm{stoich}} = 0$, so $C = 3 - 1 = 2$ and:
$$F = 2 - 2 + 2 = 2$$
Both $T$ and one independent partial pressure (e.g., $P_{\ce{NH3}}$) can now be varied freely while solid and gas coexist, with $P_{\ce{H2S}} = \dfrac{K_p(T)}{P_{\ce{NH3}}}$ determined afterward.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Reactive Gibbs Phase Rule',
          formulaTex: String.raw`F = C - P + 2, \qquad C = N - R_{\mathrm{ind}} - S_{\mathrm{stoich}}`,
          conditionNote: String.raw`Determines independent intensive variables ($T$, $P$, $x_i$) at multiphase coexistence.`,
        },
        {
          name: 'Minimum Solid Mass for Heterogeneous Equilibrium',
          formulaTex: String.raw`n_{\mathrm{solid},\min} = \dfrac{K_p V}{R T} \quad (\text{for }\ce{A(s) <=> B(s) + C(g)})`,
          conditionNote: String.raw`If $n_0 < n_{\mathrm{solid},\min}$, all solid decomposes and $P_{\ce{C}} = \dfrac{n_0 R T}{V} < K_p$.`,
        },
        {
          name: 'Hydrate Efflorescence Threshold',
          formulaTex: String.raw`\mathrm{RH}_{\mathrm{crit}} = \dfrac{P_{\ce{H2O,eq}}}{P_{\ce{H2O}}^\circ(T)} \times 100\%`,
          conditionNote: String.raw`Efflorescence occurs spontaneously whenever ambient $\mathrm{RH} < \mathrm{RH}_{\mathrm{crit}}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming $P_{\ce{CO2}} = K_p$ automatically without verifying that enough solid $\ce{CaCO3}$ is present to supply $n_{\min} = \dfrac{K_p V}{RT}$.`,
        String.raw`Treating solid mixtures of two pure immiscible crystals ($\ce{CaCO3(s)}$ and $\ce{CaO(s)}$) as a single phase ($P = 1$) instead of two separate solid phases ($P = 2$).`,
        String.raw`Applying $P_{\ce{NH3}} = P_{\ce{H2S}} = \sqrt{K_p}$ even after an external excess of $\ce{NH3}$ has been injected into the flask.`,
      ],
    },
    {
      id: 'chem-15-6',
      chapterNumber: 15,
      sectionCode: '15.6',
      title: String.raw`Industrial Chemical Equilibrium Engineering: Haber-Bosch, Contact Process, and Reforming Optimization`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-15-3', 'chem-15-4'],
      mathConnections: [
        {
          sectionId: '5-4',
          sectionCode: '5.4',
          label: 'Multivariable Extrema, Lagrange Multipliers, and Leibniz Integral Rule',
          context: String.raw`Use Lagrange multipliers to prove that stoichiometric feed ratios maximize equilibrium product mole fraction.`,
        },
      ],
      learningObjectives: [
        String.raw`Solve the exact **Haber-Bosch** equilibrium conversion equation at arbitrary pressure $P_{\mathrm{tot}}$ and explain the thermodynamic-versus-kinetic optimization ($400\text{--}450^\circ\mathrm{C}$, $150\text{--}250\;\mathrm{bar}$, iron catalyst, liquid $\ce{NH3}$ condensation recycle).`,
        String.raw`Prove that a **stoichiometric feed ratio** ($1:3$ for $\ce{N2}:\ce{H2}$) maximizes equilibrium product mole fraction at fixed $(T, P)$.`,
        String.raw`Analyze **interstage cooling** in the exothermic sulfuric-acid Contact Process ($\ce{2 SO2 + O2 <=> 2 SO3}$) and **excess-steam shifting** in steam methane reforming plus water-gas shift.`,
        String.raw`Explain how **membrane reactors** and **reactive distillation** exceed closed-vessel equilibrium conversion ceilings by continuous product removal.`,
      ],
      overviewTex: String.raw`Industrial chemical manufacturing converts equilibrium principles directly into megaton-scale yields under real economic and kinetic constraints. Exothermic syntheses such as **Haber-Bosch ammonia production** and the **sulfuric acid Contact Process** face an inherent thermodynamic-kinetic conflict: low temperatures maximize $K_p$ while high temperatures maximize reaction rate. Engineers overcome this conflict through optimized catalysts, stoichiometric feeds, multi-bed interstage cooling, product condensation recycle loops, and selective membrane removal.`,
      lectureBlocks: [
        {
          id: 'chem-15-6-b1',
          heading: String.raw`1. The Haber-Bosch Ammonia Process: Exact Yield Law and Recycle Engineering`,
          bodyTex: String.raw`Global nitrogen fertilizer production relies on ammonia synthesis:
$$\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}, \qquad \Delta_{\mathrm{r}} H^\circ = -92.2\;\mathrm{kJ\cdot mol^{-1}}, \qquad \Delta n_{\mathrm{gas}} = -2$$
Because $\Delta_{\mathrm{r}} H^\circ < 0$ and $\Delta n_{\mathrm{gas}} = -2 < 0$, equilibrium conversion is maximized at **low $T$** and **high $P$**. Yet breaking the $\ce{N#N}$ triple bond ($945\;\mathrm{kJ\cdot mol^{-1}}$) requires a doubly promoted $\alpha\text{-}\ce{Fe}$ catalyst ($\ce{K2O}/\ce{Al2O3}$) operating at $400\text{--}450^\circ\mathrm{C}$ ($673\text{--}723\;\mathrm{K}$) to attain viable turnover rates, paired with $150\text{--}250\;\mathrm{bar}$ compression.

Starting from a stoichiometric $1:3$ feed ($1\;\mathrm{mol}$ $\ce{N2}$, $3\;\mathrm{mol}$ $\ce{H2}$) with fractional $\ce{N2}$ conversion $f \in (0, 1)$, equilibrium moles are $n_{\ce{N2}} = 1 - f$, $n_{\ce{H2}} = 3(1 - f)$, $n_{\ce{NH3}} = 2f$, and $n_{\mathrm{tot}} = 4 - 2f = 2(2 - f)$. Substituting $P_i = x_i P_{\mathrm{tot}}$ into $K_p = \dfrac{P_{\ce{NH3}}^2}{P_{\ce{N2}} P_{\ce{H2}}^3}$ yields an exact, closed-form quartic that reduces algebraically to a single square root:
$$K_p P_{\mathrm{tot}}^2 = \dfrac{16 f^2 (2 - f)^2}{27 (1 - f)^4} \implies \dfrac{f(2 - f)}{(1 - f)^2} = \dfrac{1}{(1 - f)^2} - 1 = \dfrac{3\sqrt{3}}{4}\,P_{\mathrm{tot}}\sqrt{K_p}$$
Solving explicitly for fractional conversion $f$ and equilibrium ammonia mole fraction $x_{\ce{NH3}} = \dfrac{f}{2 - f}$:
$$f = 1 - \dfrac{1}{\sqrt{1 + \dfrac{3\sqrt{3}}{4}\,P_{\mathrm{tot}}\sqrt{K_p}}}$$
Because single-pass conversion at $723\;\mathrm{K}$ and $200\;\mathrm{bar}$ is roughly $35\text{--}39\%$ (and closer to $15\text{--}25\%$ dynamically before full equilibrium), industrial plants chill the reactor effluent to condense **liquid $\ce{NH3}$** ($T_b = -33^\circ\mathrm{C}$) while recycling unreacted $\ce{N2}$ and $\ce{H2}$ continuously, driving overall feedstock conversion above $98\%$.`,
        },
        {
          id: 'chem-15-6-b2',
          heading: String.raw`2. Contact Process Interstage Cooling and Hydrogen Reforming/Shift`,
          bodyTex: String.raw`Three additional cornerstone industrial processes illustrate complementary equilibrium-engineering strategies:
1. **Sulfuric Acid Contact Process ($\ce{2 SO2(g) + O2(g) <=> 2 SO3(g)}$, $\Delta_{\mathrm{r}} H^\circ = -197.8\;\mathrm{kJ\cdot mol^{-1}}$):** Because the reaction is strongly exothermic, an adiabatic $\ce{V2O5}$ catalyst bed heats up rapidly as $\ce{SO3}$ forms, causing $K_p(T)$ to plunge and stalling conversion around $65\text{--}70\%$. Modern plants use **four adiabatic catalyst beds with interstage heat exchangers** (cooling gas back down toward $420^\circ\mathrm{C}$ between beds) plus **interstage $\ce{SO3}$ absorption** into $\ce{H2SO4}$ after Bed 3 (double-contact, double-absorption), pulling equilibrium forward to achieve $> 99.7\%$ $\ce{SO2}$ conversion.
2. **Steam Methane Reforming ($\ce{CH4(g) + H2O(g) <=> CO(g) + 3 H2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +206.1\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta n_{\mathrm{gas}} = +2$):** Because reforming is endothermic with net gas expansion, plants operate at **high temperature** ($800\text{--}900^\circ\mathrm{C}$) over $\ce{Ni}$ catalyst with **excess steam** ($\dfrac{\ce{H2O}}{\ce{CH4}} \approx 3$) to push equilibrium toward $\ce{H2}$ and suppress solid carbon coking.
3. **Water-Gas Shift ($\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$, $\Delta_{\mathrm{r}} H^\circ = -41.2\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta n_{\mathrm{gas}} = 0$):** Because total pressure has no effect ($\Delta n_{\mathrm{gas}} = 0$), conversion is maximized using two sequential stages fed with excess steam: a **high-temperature shift** ($350^\circ\mathrm{C}$, $\ce{Fe2O3}/\ce{Cr2O3}$, fast kinetics) followed by a **low-temperature shift** ($200^\circ\mathrm{C}$, $\ce{Cu/ZnO}$, large $K_p$).`,
        },
        {
          id: 'chem-15-6-b3',
          heading: String.raw`3. Breaking Equilibrium Ceilings: Membrane Reactors and Reactive Distillation`,
          bodyTex: String.raw`In a closed batch or plug-flow reactor, conversion cannot surpass the thermodynamic equilibrium value fixed by $(T, P)$ and feed composition. **Process-intensification reactors** bypass this static ceiling by continuously removing a product *in situ*, maintaining $Q < K^\circ$ throughout the reaction zone:
- **Hydrogen-Selective Membrane Reactors:** In endothermic alkane or cycloalkane dehydrogenation (e.g., $\ce{C6H12(g) <=> C6H6(g) + 3 H2(g)}$), enclosing the catalyst bed inside a thin palladium-silver ($\ce{Pd/Ag}$) alloy membrane selectively permeates $\ce{H2}$ out of the reaction zone. Lowering $P_{\ce{H2}}$ inside the reactor drastically raises the equilibrium ratio $\dfrac{P_{\ce{C6H6}}}{P_{\ce{C6H12}}} = \dfrac{K_p}{P_{\ce{H2}}^3}$, achieving $> 90\%$ conversion at temperatures $150\;\mathrm{K}$ lower than conventional reactors.
- **Reactive Distillation:** For liquid-phase esterifications ($\ce{RCOOH + R'OH <=> RCOOR' + H2O}$, $K_c \approx 4$), combining an acid-catalyst packing section with a distillation column continuously boils off the more volatile ester or water overhead, driving equilibrium conversion from $\sim 67\%$ in a batch kettle to $> 99\%$ in a single unit.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-15-6-ex1',
          number: '15.6.1',
          title: String.raw`Exact Haber-Bosch Equilibrium Yield Across Reactor Pressures`,
          promptTex: String.raw`At $723\;\mathrm{K}$ ($450^\circ\mathrm{C}$), $\ce{N2(g) + 3 H2(g) <=> 2 NH3(g)}$ has $K_p = 4.23 \times 10^{-5}$ (in $\mathrm{bar}^{-2}$). For a stoichiometric $1:3$ $\ce{N2}:\ce{H2}$ feed, compute the exact equilibrium fractional conversion $f$ of $\ce{N2}$ and the equilibrium mole percent of $\ce{NH3}$ at: (a) $P_{\mathrm{tot}} = 50.0\;\mathrm{bar}$; (b) $200\;\mathrm{bar}$; and (c) $400\;\mathrm{bar}$.`,
          stepsNote: String.raw`Compute the dimensionless group $C = \dfrac{3\sqrt{3}}{4}\,P_{\mathrm{tot}}\sqrt{K_p}$, then evaluate $f = 1 - \dfrac{1}{\sqrt{1 + C}}$ and $x_{\ce{NH3}} = \dfrac{f}{2 - f}$.`,
          solutionTex: String.raw`First evaluate the common factor at $723\;\mathrm{K}$:
$$\dfrac{3\sqrt{3}}{4}\sqrt{K_p} = (1.2990)\sqrt{4.23 \times 10^{-5}} = 8.4487 \times 10^{-3}\;\mathrm{bar}^{-1}$$

**(a) At $P_{\mathrm{tot}} = 50.0\;\mathrm{bar}$:**
$$C = (8.4487 \times 10^{-3})(50.0) = 0.4224 \implies f = 1 - \dfrac{1}{\sqrt{1.4224}} = 0.1615\;(16.2\%)$$
$$x_{\ce{NH3}} = \dfrac{0.1615}{2 - 0.1615} = 0.0879\;(8.79\;\mathrm{mol}\%)$$

**(b) At $P_{\mathrm{tot}} = 200\;\mathrm{bar}$:**
$$C = 1.6897 \implies f = 1 - \dfrac{1}{\sqrt{2.6897}} = 0.3903\;(39.0\%), \qquad x_{\ce{NH3}} = \dfrac{0.3903}{1.6097} = 0.2424\;(24.2\;\mathrm{mol}\%)$$

**(c) At $P_{\mathrm{tot}} = 400\;\mathrm{bar}$:**
$$C = 3.3795 \implies f = 1 - \dfrac{1}{\sqrt{4.3795}} = 0.5222\;(52.2\%), \qquad x_{\ce{NH3}} = \dfrac{0.5222}{1.4778} = 0.3533\;(35.3\;\mathrm{mol}\%)$$
Raising pressure from $50$ to $200\;\mathrm{bar}$ nearly triples $x_{\ce{NH3}}$, whereas doubling again from $200$ to $400\;\mathrm{bar}$ gives diminishing yield gains against sharply higher compressor and vessel wall costs.`,
        },
        {
          id: 'chem-15-6-ex2',
          number: '15.6.2',
          title: String.raw`Thermal Penalty of Adiabatic Heating in the Contact Process`,
          promptTex: String.raw`For $\ce{2 SO2(g) + O2(g) <=> 2 SO3(g)}$, $\Delta_{\mathrm{r}} H^\circ = -197.8\;\mathrm{kJ\cdot mol^{-1}}$ and $K_p(700\;\mathrm{K}) = 2.63 \times 10^5$ (in $\mathrm{bar}^{-1}$). Calculate $K_p$ if adiabatic reaction heat raises the catalyst bed temperature to $900\;\mathrm{K}$, explaining why interstage cooling is essential.`,
          stepsNote: String.raw`Apply the integrated van 't Hoff equation with $\Delta_{\mathrm{r}} H^\circ = -197800\;\mathrm{J\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$\ln\!\left(\dfrac{K_p(900)}{K_p(700)}\right) = -\dfrac{-197800}{8.3145}\left(\dfrac{1}{900} - \dfrac{1}{700}\right) = (+23789.8)(-3.1746 \times 10^{-4}) = -7.552$$
$$K_p(900\;\mathrm{K}) = (2.63 \times 10^5)\,e^{-7.552} = 138$$
A $200\;\mathrm{K}$ temperature rise drops $K_p$ by nearly a factor of $2000$, stalling $\ce{SO2}$ oxidation until interstage heat exchangers cool the gas back toward $700\;\mathrm{K}$.`,
        },
        {
          id: 'chem-15-6-ex3',
          number: '15.6.3',
          title: String.raw`Excess-Steam Shifting in the Water-Gas Shift Reactor`,
          promptTex: String.raw`At $650\;\mathrm{K}$, $\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}$ has $K_p = 5.00$. Starting with $1.00\;\mathrm{mol}$ of $\ce{CO}$, compare the equilibrium percent conversion of $\ce{CO}$ when feeding: (a) stoichiometric steam ($S = 1.00\;\mathrm{mol}\;\ce{H2O}$); and (b) excess steam ($S = 3.00\;\mathrm{mol}\;\ce{H2O}$).`,
          stepsNote: String.raw`Because $\Delta n_{\mathrm{gas}} = 0$, $K_p = K_n = \dfrac{x^2}{(1 - x)(S - x)} = 5.00$.`,
          solutionTex: String.raw`**(a) Stoichiometric Steam ($S = 1.00\;\mathrm{mol}$):**
$$\dfrac{x^2}{(1 - x)^2} = 5.00 \implies \dfrac{x}{1 - x} = \sqrt{5.00} = 2.236 \implies x = \dfrac{2.236}{3.236} = 0.691\;(69.1\%)$$

**(b) Excess Steam ($S = 3.00\;\mathrm{mol}$):**
$$\dfrac{x^2}{(1 - x)(3.00 - x)} = 5.00 \implies 4.00\,x^2 - 20.00\,x + 15.00 = 0$$
Selecting the physical root $x < 1$:
$$x = \dfrac{20.00 - \sqrt{400.0 - 240.0}}{8.00} = \dfrac{20.00 - 12.649}{8.00} = 0.919\;(91.9\%)$$
Tripling the steam-to-$\ce{CO}$ ratio boosts $\ce{CO}$ conversion from $69.1\%$ to $91.9\%$ at fixed temperature.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-15-6-pp1',
          number: '15.6.1',
          title: String.raw`Designing Operating Conditions for Endothermic vs. Exothermic Industrial Syntheses`,
          difficulty: 'Foundational',
          promptTex: String.raw`Compare steam methane reforming ($\ce{CH4 + H2O <=> CO + 3 H2}$, $\Delta_{\mathrm{r}} H^\circ = +206\;\mathrm{kJ\cdot mol^{-1}}$) and ammonia synthesis ($\ce{N2 + 3 H2 <=> 2 NH3}$, $\Delta_{\mathrm{r}} H^\circ = -92.2\;\mathrm{kJ\cdot mol^{-1}}$). State whether equilibrium conversion is favored by high or low $T$ and by high or low $P$ in each case, and explain which process experiences a thermodynamic-kinetic conflict.`,
          hintTex: String.raw`Check signs of $\Delta_{\mathrm{r}} H^\circ$ and $\Delta n_{\mathrm{gas}}$; kinetic rates always increase with higher $T$.`,
          solutionTex: String.raw`- **Steam Methane Reforming ($\Delta_{\mathrm{r}} H^\circ > 0$, $\Delta n_{\mathrm{gas}} = +2$):** Equilibrium is favored by **high $T$** and **low $P$**. Because high $T$ favors both kinetics and thermodynamics, SMR has no temperature conflict.
- **Ammonia Synthesis ($\Delta_{\mathrm{r}} H^\circ < 0$, $\Delta n_{\mathrm{gas}} = -2$):** Equilibrium is favored by **low $T$** and **high $P$**. Because low $T$ slows reaction kinetics severely, ammonia synthesis faces a sharp thermodynamic-kinetic conflict resolved by catalysis at intermediate $T$ ($400\text{--}450^\circ\mathrm{C}$) plus high pressure and product-condensation recycle.`,
        },
        {
          id: 'chem-15-6-pp2',
          number: '15.6.2',
          title: String.raw`Membrane-Reactor Enhancement of Cyclohexane Dehydrogenation`,
          difficulty: 'Standard',
          promptTex: String.raw`At $550\;\mathrm{K}$, $\ce{C6H12(g) <=> C6H6(g) + 3 H2(g)}$ has $K_p = 1.20$ (in $\mathrm{bar}^3$). A $\ce{Pd/Ag}$ membrane reactor continuously removes $\ce{H2}$ so that the steady partial pressure inside the catalyst zone is held at $P_{\ce{H2}} = 0.50\;\mathrm{bar}$. Calculate the equilibrium ratio $\dfrac{P_{\ce{C6H6}}}{P_{\ce{C6H12}}}$ and the corresponding percent conversion of cyclohexane.`,
          hintTex: String.raw`Isolate $\dfrac{P_{\ce{C6H6}}}{P_{\ce{C6H12}}} = \dfrac{K_p}{P_{\ce{H2}}^3}$ and compute $\text{conversion} = \dfrac{r}{1 + r} \times 100\%$.`,
          solutionTex: String.raw`$$\dfrac{P_{\ce{C6H6}}}{P_{\ce{C6H12}}} = \dfrac{K_p}{P_{\ce{H2}}^3} = \dfrac{1.20}{(0.50)^3} = \dfrac{1.20}{0.125} = 9.60$$
$$\text{Conversion} = \dfrac{9.60}{1 + 9.60} \times 100\% = 90.6\%$$
Maintaining low $P_{\ce{H2}}$ shifts dehydrogenation strongly to benzene through the inverse-cubic dependence $P_{\ce{H2}}^{-3}$.`,
        },
        {
          id: 'chem-15-6-pp3',
          number: '15.6.3',
          title: String.raw`Proving the Optimal $1:3$ Stoichiometric Feed Ratio in Haber-Bosch`,
          difficulty: 'Derivation',
          promptTex: String.raw`At constant $T$ and $P_{\mathrm{tot}}$, ammonia synthesis obeys $x_{\ce{NH3}}^2 = (K_p P_{\mathrm{tot}}^2)\,x_{\ce{N2}} x_{\ce{H2}}^3$ subject to $x_{\ce{N2}} + x_{\ce{H2}} + x_{\ce{NH3}} = 1$. Treat $x_{\ce{N2}}$ as an independent variable and differentiate implicitly with respect to $x_{\ce{N2}}$ to prove that $x_{\ce{NH3}}$ attains its maximum precisely when $\dfrac{x_{\ce{H2}}}{x_{\ce{N2}}} = 3$.`,
          hintTex: String.raw`Set $\dfrac{dx_{\ce{NH3}}}{dx_{\ce{N2}}} = 0$ (which implies $\dfrac{dx_{\ce{H2}}}{dx_{\ce{N2}}} = -1$) and differentiate $x_{\ce{N2}} x_{\ce{H2}}^3$.`,
          solutionTex: String.raw`Let $C = K_p P_{\mathrm{tot}}^2$ (constant at fixed $T, P_{\mathrm{tot}}$). Differentiating $x_{\ce{NH3}}^2 = C x_{\ce{N2}} x_{\ce{H2}}^3$ with respect to $x_{\ce{N2}}$:
$$2 x_{\ce{NH3}} \dfrac{dx_{\ce{NH3}}}{dx_{\ce{N2}}} = C\left(x_{\ce{H2}}^3 + 3 x_{\ce{N2}} x_{\ce{H2}}^2 \dfrac{dx_{\ce{H2}}}{dx_{\ce{N2}}}\right)$$
At the maximum of $x_{\ce{NH3}}$, $\dfrac{dx_{\ce{NH3}}}{dx_{\ce{N2}}} = 0$. Differentiating the mole-fraction sum $x_{\ce{N2}} + x_{\ce{H2}} + x_{\ce{NH3}} = 1$ at the extremum gives $1 + \dfrac{dx_{\ce{H2}}}{dx_{\ce{N2}}} + 0 = 0 \implies \dfrac{dx_{\ce{H2}}}{dx_{\ce{N2}}} = -1$. Substituting into the right-hand side:
$$x_{\ce{H2}}^3 - 3 x_{\ce{N2}} x_{\ce{H2}}^2 = x_{\ce{H2}}^2(x_{\ce{H2}} - 3 x_{\ce{N2}}) = 0 \implies \dfrac{x_{\ce{H2}}}{x_{\ce{N2}}} = 3$$
Because reaction stoichiometry consumes $\ce{N2}$ and $\ce{H2}$ in exact $1:3$ proportions, feeding a $1:3$ initial mixture preserves $\dfrac{x_{\ce{H2}}}{x_{\ce{N2}}} = 3$ at equilibrium and maximizes $x_{\ce{NH3}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Closed-Form Haber-Bosch Conversion (1:3 Feed)',
          formulaTex: String.raw`f = 1 - \dfrac{1}{\sqrt{1 + \dfrac{3\sqrt{3}}{4}\,P_{\mathrm{tot}}\sqrt{K_p}}}, \qquad x_{\ce{NH3}} = \dfrac{f}{2 - f}`,
          conditionNote: String.raw`Exact ideal-gas equilibrium conversion for stoichiometric $1:3$ $\ce{N2}:\ce{H2}$ feed.`,
        },
        {
          name: 'Optimal Stoichiometric Feed Principle',
          formulaTex: String.raw`\dfrac{x_{\ce{B}}}{x_{\ce{A}}} = \dfrac{b}{a} \quad \text{maximizes } x_{\mathrm{prod}} \text{ at fixed } (T, P)`,
          conditionNote: String.raw`Applies to $a\ce{A} + b\ce{B} \rightleftharpoons \text{products}$ with no inert diluents.`,
        },
        {
          name: 'Membrane-Reactor Equilibrium Shift',
          formulaTex: String.raw`\dfrac{P_{\ce{C6H6}}}{P_{\ce{C6H12}}} = \dfrac{K_p}{P_{\ce{H2}}^3}`,
          conditionNote: String.raw`Continuous selective $\ce{H2}$ permeation maintains $Q < K_p$ inside the catalyst bed.`,
        },
      ],
      commonMistakes: [
        String.raw`Thinking catalysts improve industrial equilibrium conversion; catalysts only allow the plant to operate at lower $T$ where exothermic $K_p(T)$ is higher.`,
        String.raw`Assuming higher pressure boosts the water-gas shift reaction ($\ce{CO + H2O <=> CO2 + H2}$); since $\Delta n_{\mathrm{gas}} = 0$, pressure does not shift WGS equilibrium.`,
        String.raw`Confusing single-pass conversion ($\sim 20\text{--}39\%$) with overall plant yield ($> 98\%$) in a continuous Haber-Bosch condensation-recycle loop.`,
      ],
    },
  ],
};

export default chapter;
