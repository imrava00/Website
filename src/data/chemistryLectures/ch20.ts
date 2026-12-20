import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 20,
  title: 'Chemical Kinetics',
  subtitle: String.raw`Reaction rates, Beer-Lambert optical monitoring, differential rate laws, and the method of initial rates; integrated zero-, first-, second-, and $p$-th order laws, half-lives, and coupled reversible, parallel, and consecutive networks; elementary mechanisms, pre-equilibrium, steady-state approximation, Lindemann-Hinshelwood unimolecular falloff, and radical chains; Arrhenius, collision, and Eyring transition-state theories; Michaelis-Menten enzyme kinetics, inhibition, and Hill cooperativity; and homogeneous, heterogeneous Langmuir-Hinshelwood, and photochemical kinetics.`,
  sections: [
    {
      id: 'chem-20-1',
      chapterNumber: 20,
      sectionCode: '20.1',
      title: String.raw`Reaction Rates, Experimental Monitoring, Differential Rate Laws, and the Method of Initial Rates`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-4-1', 'chem-15-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Measure clock-reaction initial rates and extract empirical reaction orders ($m, n$) and rate constant $k$.`,
        },
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry',
          context: String.raw`Monitor reactant and product concentration optically via the Beer-Lambert law $A = \varepsilon b c$.`,
        },
      ],
      learningObjectives: [
        String.raw`Distinguish thermodynamic spontaneity ($\Delta_{\mathrm{r}} G < 0$) from kinetic speed, define the unique stoichiometric **rate of reaction** $r = -\dfrac{1}{a}\dfrac{d[\ce{A}]}{dt} = +\dfrac{1}{c}\dfrac{d[\ce{C}]}{dt}$, and track concentration experimentally via **Beer-Lambert spectrophotometry** ($A = \varepsilon b c$) and gas-phase **total pressure** ($P_{\mathrm{tot}}$).`,
        String.raw`Extract empirical partial orders ($m, n$), overall order ($p = m + n$), and rate constant $k$ with exact SI/molar units ($\mathrm{M^{1-p}\cdot s^{-1}}$) using the **method of initial rates** and log-log differential plots.`,
        String.raw`Apply **Ostwald's isolation method** (pseudo-order reduction when $[\ce{B}]_0 \gg [\ce{A}]_0$) and **clock reactions** to isolate individual reactant dependencies cleanly.`,
      ],
      overviewTex: String.raw`Thermodynamics predicts **whether** a chemical transformation can proceed ($\Delta_{\mathrm{r}} G < 0$), whereas **chemical kinetics** governs **how fast** it actually occurs, spanning femtosecond bond cleavages to the geological persistence of diamond at $1\;\mathrm{bar}$. Normalizing concentration derivatives by stoichiometric coefficients defines a single unambiguous reaction rate $r$, while optical, manometric, and initial-rate experiments reveal the empirical **differential rate law** $r = k[\ce{A}]^m[\ce{B}]^n$ that serves as the primary fingerprint of the underlying molecular mechanism.`,
      lectureBlocks: [
        {
          id: 'chem-20-1-b1',
          heading: String.raw`1. Stoichiometric Rate Normalization and Experimental Monitoring`,
          bodyTex: String.raw`For a general closed-system reaction at constant volume, $a\ce{A} + b\ce{B} \to c\ce{C} + d\ce{D}$, individual species disappear or appear at rates proportional to their stoichiometric coefficients. Dividing each time derivative by its signed stoichiometric number ($\nu_i < 0$ for reactants, $\nu_i > 0$ for products) defines the unique, always-positive **instantaneous rate of reaction** $r$:
$$r \equiv -\dfrac{1}{a}\dfrac{d[\ce{A}]}{dt} = -\dfrac{1}{b}\dfrac{d[\ce{B}]}{dt} = +\dfrac{1}{c}\dfrac{d[\ce{C}]}{dt} = +\dfrac{1}{d}\dfrac{d[\ce{D}]}{dt}$$
where $t$ is time and $[\ce{X}]$ is the molar concentration of species $\ce{X}$ (in $\mathrm{M} = \mathrm{mol\cdot L^{-1}}$). Over a finite interval $\Delta t = t_2 - t_1$, the **average rate** is $\bar{r} = -\dfrac{1}{a}\dfrac{\Delta[\ce{A}]}{\Delta t}$, which approaches the instantaneous tangent slope $r(t)$ as $\Delta t \to 0$.

Because direct chemical sampling (quenching and titrating aliquots) is slow and invasive, modern kinetics relies on continuous physical probes:
- **UV-Vis Spectrophotometry (Beer-Lambert Law):** When one species absorbs light at wavelength $\lambda$ with molar absorptivity $\varepsilon$ ($\mathrm{M^{-1}\cdot cm^{-1}}$) inside a cuvette of path length $b$ ($\mathrm{cm}$), absorbance $A(t) = \varepsilon b c(t)$ is strictly linear in concentration $c(t)$, so $\dfrac{dc}{dt} = \dfrac{1}{\varepsilon b}\dfrac{dA}{dt}$.
- **Gas-Phase Manometry ($P_{\mathrm{tot}}$):** Whenever total gas moles change ($\Delta \nu_{\mathrm{gas}} \neq 0$) at constant $V$ and $T$, ideal-gas partial pressures ($P_i = [\ce{X}_i]RT$) allow tracking extent via a single total pressure transducer. For $\ce{A(g) -> \nu B(g)}$ starting from pure $\ce{A}$ at initial pressure $P_0$, reacting partial pressure $x$ gives $P_A(t) = P_0 - x$ and $P_{\mathrm{tot}}(t) = P_0 + (\nu - 1)x$, so $P_A(t) = P_0 - \dfrac{P_{\mathrm{tot}}(t) - P_0}{\nu - 1}$.
- **Fast-Reaction Techniques:** Millisecond liquid reactions use **stopped-flow** rapid mixing; microsecond-to-nanosecond relaxation uses **temperature-jump ($T$-jump)** perturbations; picosecond-to-femtosecond bond dynamics use **pulsed laser flash photolysis**.`,
        },
        {
          id: 'chem-20-1-b2',
          heading: String.raw`2. Empirical Differential Rate Laws, Units of $k$, and the Method of Initial Rates`,
          bodyTex: String.raw`For most homogeneous reactions, the rate depends on reactant (and occasionally product or catalyst) concentrations through a power-law **differential rate law**:
$$r = k[\ce{A}]^m[\ce{B}]^n$$
Here $k$ is the **rate constant** (independent of concentration, strongly dependent on temperature $T$ and catalyst presence), $m$ and $n$ are the **partial reaction orders** with respect to $\ce{A}$ and $\ce{B}$, and $p = m + n$ is the **overall reaction order**. Crucially:
- **Empirical Determination Only:** Partial orders $m$ and $n$ **cannot** be read from the overall balanced stoichiometric coefficients $a$ and $b$ (they match only for single-step elementary reactions). Partial orders can be positive integers, zero (surface or enzyme saturation), half-integers (radical chains such as $\ce{H2 + Br2}$), or even negative (product inhibition such as $\ce{O2}$ slowing $\ce{O3}$ decay).
- **Dimensional Units of $k$:** Since $r$ has units $\mathrm{M\cdot s^{-1}}$ and $[\ce{A}]^m[\ce{B}]^n$ has units $\mathrm{M}^p$, the units of $k$ encode the overall order $p$ directly:
$$[k] = \mathrm{M^{1-p}\cdot s^{-1}} \quad \Longrightarrow \quad \begin{cases} p = 0: & \mathrm{M\cdot s^{-1}} \\ p = 1: & \mathrm{s^{-1}} \\ p = 2: & \mathrm{M^{-1}\cdot s^{-1}} \\ p = 3: & \mathrm{M^{-2}\cdot s^{-1}} \end{cases}$$

In the **method of initial rates**, the reaction rate $r_0$ is measured during the first $1\text{ to }5\%$ of conversion (before products accumulate or reverse reactions compete). Comparing two trials that hold $[\ce{B}]_0$ strictly constant while changing $[\ce{A}]_0$ isolates $m$ algebraically:
$$\dfrac{r_2}{r_1} = \left(\dfrac{[\ce{A}]_2}{[\ce{A}]_1}\right)^m \implies m = \dfrac{\ln\!\left(\dfrac{r_2}{r_1}\right)}{\ln\!\left(\dfrac{[\ce{A}]_2}{[\ce{A}]_1}\right)}$$
Alternatively, plotting $\ln r_0$ versus $\ln[\ce{A}]_0$ at fixed $[\ce{B}]_0$ yields a straight line of slope $m$, averaging out experimental noise across many trials.`,
        },
        {
          id: 'chem-20-1-b3',
          heading: String.raw`3. Ostwald Isolation (Pseudo-Order Kinetics) and Clock Reactions`,
          bodyTex: String.raw`When a rate law involves multiple reactants, $r = k[\ce{A}]^m[\ce{B}]^n$, holding $[\ce{B}]_0$ in vast stoichiometric excess ($[\ce{B}]_0 \ge 20\,[\ce{A}]_0$, or when $\ce{B}$ is the solvent such as $\ce{H2O}$ in ester hydrolysis) ensures that $[\ce{B}](t) \approx [\ce{B}]_0$ stays virtually constant throughout the entire run. The rate law collapses into a **pseudo-$m$-th order** form:
$$r = k_{\mathrm{obs}}[\ce{A}]^m, \qquad k_{\mathrm{obs}} = k[\ce{B}]_0^n$$
Measuring the apparent rate constant $k_{\mathrm{obs}}$ across several excess values of $[\ce{B}]_0$ then reveals both $n$ (from the slope of $\ln k_{\mathrm{obs}}$ vs. $\ln[\ce{B}]_0$) and the true rate constant $k = \dfrac{k_{\mathrm{obs}}}{[\ce{B}]_0^n}$.

**Clock reactions** (classic **iodine clock**: $\ce{S2O8^{2-} + 2 I- -> 2 SO4^{2-} + I2}$ paired with a small, fixed sacrificial dose of thiosulfate $\ce{2 S2O3^{2-} + I2 -> S4O6^{2-} + 2 I-}$) provide a rapid visual initial-rate measurement. While $\ce{S2O3^{2-}}$ remains, every $\ce{I2}$ molecule generated is instantly reduced back to colorless $\ce{I-}$. The instant the fixed moles of $\ce{S2O3^{2-}}$ run out at elapsed time $\Delta t$, free $\ce{I2}$ binds starch to form an intense blue-black complex, yielding the initial rate directly as:
$$r_0 \approx \dfrac{\Delta[\ce{I2}]}{\Delta t} = \dfrac{[\ce{S2O3^{2-}}]_0}{2\,\Delta t}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-1-ex1',
          number: '20.1.1',
          title: String.raw`Extracting Reaction Orders and $k$ from Initial-Rates Data`,
          promptTex: String.raw`For the gas-phase synthesis $\ce{2 NO(g) + Br2(g) -> 2 NOBr(g)}$ at $273\;\mathrm{K}$, initial rates ($r_0 = -\dfrac{d[\ce{Br2}]}{dt}$) are measured across three trials:
- **Trial 1:** $[\ce{NO}]_0 = 0.10\;\mathrm{M}$, $[\ce{Br2}]_0 = 0.10\;\mathrm{M} \implies r_1 = 12\;\mathrm{M\cdot s^{-1}}$.
- **Trial 2:** $[\ce{NO}]_0 = 0.10\;\mathrm{M}$, $[\ce{Br2}]_0 = 0.20\;\mathrm{M} \implies r_2 = 24\;\mathrm{M\cdot s^{-1}}$.
- **Trial 3:** $[\ce{NO}]_0 = 0.30\;\mathrm{M}$, $[\ce{Br2}]_0 = 0.10\;\mathrm{M} \implies r_3 = 108\;\mathrm{M\cdot s^{-1}}$.

Determine the differential rate law, the overall order, and the numerical value of $k$ with exact units.`,
          stepsNote: String.raw`Compare Trial 2 to Trial 1 (fixed $[\ce{NO}]_0$) for the $\ce{Br2}$ order $n$, then Trial 3 to Trial 1 (fixed $[\ce{Br2}]_0$) for the $\ce{NO}$ order $m$.`,
          solutionTex: String.raw`**Order in $\ce{Br2}$ (Trial 2 vs. Trial 1, $[\ce{NO}]_0$ constant):**
$$\dfrac{r_2}{r_1} = \dfrac{24}{12} = 2.00 = \left(\dfrac{0.20}{0.10}\right)^n = 2^n \implies n = 1$$

**Order in $\ce{NO}$ (Trial 3 vs. Trial 1, $[\ce{Br2}]_0$ constant):**
$$\dfrac{r_3}{r_1} = \dfrac{108}{12} = 9.00 = \left(\dfrac{0.30}{0.10}\right)^m = 3^m \implies m = 2$$

The rate law is $r = k[\ce{NO}]^2[\ce{Br2}]$, which is **overall third order** ($p = 2 + 1 = 3$). Substituting Trial 1 to obtain $k$:
$$k = \dfrac{r_1}{[\ce{NO}]_1^2[\ce{Br2}]_1} = \dfrac{12\;\mathrm{M\cdot s^{-1}}}{(0.10\;\mathrm{M})^2(0.10\;\mathrm{M})} = 1.2 \times 10^4\;\mathrm{M^{-2}\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-20-1-ex2',
          number: '20.1.2',
          title: String.raw`Optical Rate Monitoring of Crystal Violet Fading via Beer-Lambert`,
          promptTex: String.raw`Crystal violet ($\ce{CV+}$, $\varepsilon = 8.70 \times 10^4\;\mathrm{M^{-1}\cdot cm^{-1}}$ at $590\;\mathrm{nm}$) reacts with excess $\ce{OH-}$ ($[\ce{OH-}]_0 = 0.0500\;\mathrm{M}$) in a $b = 1.00\;\mathrm{cm}$ cuvette: $\ce{CV+ + OH- -> CVOH}$ (colorless). The absorbance drops from $A_0 = 0.870$ at $t = 0\;\mathrm{s}$ to $A = 0.696$ at $t = 20.0\;\mathrm{s}$. (a) Compute $[\ce{CV+}]_0$, $[\ce{CV+}]_{20}$, and the average reaction rate over the first $20.0\;\mathrm{s}$. (b) Assuming pseudo-first-order decay, estimate $k_{\mathrm{obs}}$ and the true second-order constant $k$ (given first-order dependence on $\ce{OH-}$).`,
          stepsNote: String.raw`Use $c = \dfrac{A}{\varepsilon b}$ for part (a) and $k_{\mathrm{obs}} = \dfrac{1}{t}\ln\!\left(\dfrac{A_0}{A_t}\right)$ for part (b).`,
          solutionTex: String.raw`**(a) Concentrations and Average Rate:**
$$[\ce{CV+}]_0 = \dfrac{0.870}{(8.70 \times 10^4)(1.00)} = 1.00 \times 10^{-5}\;\mathrm{M}, \qquad [\ce{CV+}]_{20} = \dfrac{0.696}{(8.70 \times 10^4)(1.00)} = 8.00 \times 10^{-6}\;\mathrm{M}$$
$$\bar{r} = -\dfrac{\Delta[\ce{CV+}]}{\Delta t} = -\dfrac{8.00 \times 10^{-6} - 1.00 \times 10^{-5}}{20.0\;\mathrm{s}} = 1.00 \times 10^{-7}\;\mathrm{M\cdot s^{-1}}$$

**(b) Pseudo-First-Order $k_{\mathrm{obs}}$ and True Bimolecular $k$:**
Because $A \propto [\ce{CV+}]$, $\varepsilon b$ cancels in the ratio:
$$k_{\mathrm{obs}} = \dfrac{1}{20.0\;\mathrm{s}}\ln\!\left(\dfrac{0.870}{0.696}\right) = \dfrac{0.2231}{20.0\;\mathrm{s}} = 1.12 \times 10^{-2}\;\mathrm{s^{-1}}$$
Since $[\ce{OH-}]_0 = 0.0500\;\mathrm{M}$ is in $5000$-fold excess over $[\ce{CV+}]_0$:
$$k = \dfrac{k_{\mathrm{obs}}}{[\ce{OH-}]_0} = \dfrac{1.12 \times 10^{-2}\;\mathrm{s^{-1}}}{0.0500\;\mathrm{M}} = 0.223\;\mathrm{M^{-1}\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-20-1-ex3',
          number: '20.1.3',
          title: String.raw`Tracking Gas-Phase $\ce{N2O5}$ Decomposition via Total Pressure`,
          promptTex: String.raw`Pure dinitrogen pentoxide decomposes in a constant-volume, constant-temperature vessel according to $\ce{2 N2O5(g) -> 4 NO2(g) + O2(g)}$. Starting from $P_0 = P_{\ce{N2O5}}(0) = 0.500\;\mathrm{bar}$, the total pressure rises to $P_{\mathrm{tot}} = 0.650\;\mathrm{bar}$ at $t = 200\;\mathrm{s}$. Find the partial pressures of all three gases at $t = 200\;\mathrm{s}$ and the average reaction rate $\bar{r}$ in $\mathrm{bar\cdot s^{-1}}$.`,
          stepsNote: String.raw`Let $x$ be the pressure drop of $\ce{N2O5}$; then $P_{\ce{N2O5}} = P_0 - x$, $P_{\ce{NO2}} = 2x$, and $P_{\ce{O2}} = \dfrac{1}{2}x$.`,
          solutionTex: String.raw`Summing the three partial pressures expresses $P_{\mathrm{tot}}$ in terms of the pressure drop $x$ of $\ce{N2O5}$:
$$P_{\mathrm{tot}} = (P_0 - x) + 2x + \dfrac{1}{2}x = P_0 + \dfrac{3}{2}x \implies x = \dfrac{2}{3}(P_{\mathrm{tot}} - P_0)$$
Substituting $P_0 = 0.500\;\mathrm{bar}$ and $P_{\mathrm{tot}} = 0.650\;\mathrm{bar}$:
$$x = \dfrac{2}{3}(0.650 - 0.500) = 0.100\;\mathrm{bar}$$
Therefore, at $t = 200\;\mathrm{s}$:
$$P_{\ce{N2O5}} = 0.400\;\mathrm{bar}, \qquad P_{\ce{NO2}} = 0.200\;\mathrm{bar}, \qquad P_{\ce{O2}} = 0.0500\;\mathrm{bar}$$
Because the stoichiometric coefficient of $\ce{N2O5}$ is $2$, the normalized average reaction rate is:
$$\bar{r} = -\dfrac{1}{2}\dfrac{\Delta P_{\ce{N2O5}}}{\Delta t} = \dfrac{0.100\;\mathrm{bar}}{2(200\;\mathrm{s})} = 2.50 \times 10^{-4}\;\mathrm{bar\cdot s^{-1}}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-1-pp1',
          number: '20.1.1',
          title: String.raw`Stoichiometric Rate Conversions in Haber Ammonia Synthesis`,
          difficulty: 'Foundational',
          promptTex: String.raw`In the Haber process $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, if hydrogen is consumed at $-\dfrac{d[\ce{H2}]}{dt} = 0.060\;\mathrm{M\cdot s^{-1}}$, calculate the unique reaction rate $r$, the rate of consumption of $\ce{N2}$, and the rate of appearance of $\ce{NH3}$.`,
          hintTex: String.raw`Use $r = -\dfrac{d[\ce{N2}]}{dt} = -\dfrac{1}{3}\dfrac{d[\ce{H2}]}{dt} = +\dfrac{1}{2}\dfrac{d[\ce{NH3}]}{dt}$.`,
          solutionTex: String.raw`$$r = \dfrac{0.060}{3} = 0.020\;\mathrm{M\cdot s^{-1}}$$
$$-\dfrac{d[\ce{N2}]}{dt} = r = 0.020\;\mathrm{M\cdot s^{-1}}, \qquad +\dfrac{d[\ce{NH3}]}{dt} = 2r = 0.040\;\mathrm{M\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-20-1-pp2',
          number: '20.1.2',
          title: String.raw`Three-Reactant Initial-Rates Table with a Zero-Order Species`,
          difficulty: 'Standard',
          promptTex: String.raw`For $\ce{A + 2 B + C -> P}$, four initial-rate trials yield:
- Trial 1: $[\ce{A}] = 0.10\;\mathrm{M}$, $[\ce{B}] = 0.10\;\mathrm{M}$, $[\ce{C}] = 0.10\;\mathrm{M} \implies r_0 = 2.0 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}$.
- Trial 2: $[\ce{A}] = 0.20\;\mathrm{M}$, $[\ce{B}] = 0.10\;\mathrm{M}$, $[\ce{C}] = 0.10\;\mathrm{M} \implies r_0 = 8.0 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}$.
- Trial 3: $[\ce{A}] = 0.10\;\mathrm{M}$, $[\ce{B}] = 0.30\;\mathrm{M}$, $[\ce{C}] = 0.10\;\mathrm{M} \implies r_0 = 2.0 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}$.
- Trial 4: $[\ce{A}] = 0.10\;\mathrm{M}$, $[\ce{B}] = 0.10\;\mathrm{M}$, $[\ce{C}] = 0.25\;\mathrm{M} \implies r_0 = 5.0 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}$.

Find the rate law, overall order, and rate constant $k$ with units.`,
          hintTex: String.raw`Compare Trials 2, 3, and 4 individually against Trial 1.`,
          solutionTex: String.raw`- Trial 2 vs. 1: $\dfrac{8.0}{2.0} = 4 = 2^m \implies m = 2$ (second order in $\ce{A}$).
- Trial 3 vs. 1: $\dfrac{2.0}{2.0} = 1 = 3^n \implies n = 0$ (zero order in $\ce{B}$; $\ce{B}$ enters only after the rate-determining step).
- Trial 4 vs. 1: $\dfrac{5.0}{2.0} = 2.5 = (2.5)^q \implies q = 1$ (first order in $\ce{C}$).

Thus $r = k[\ce{A}]^2[\ce{C}]$ (overall order $p = 3$), and from Trial 1:
$$k = \dfrac{2.0 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}}{(0.10\;\mathrm{M})^2(0.10\;\mathrm{M})} = 0.20\;\mathrm{M^{-2}\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-20-1-pp3',
          number: '20.1.3',
          title: String.raw`Deriving Total-Pressure Kinetics for $\ce{A(g) -> \nu B(g)}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`A pure gas $\ce{A}$ at initial pressure $P_0$ decomposes at constant $V$ and $T$ via $\ce{A(g) -> \nu B(g)}$ ($\nu > 1$) to final pressure $P_\infty$ at complete reaction. Prove that at any intermediate time $t$, the remaining partial pressure $P_A(t)$ and the normalized remaining fraction satisfy $\dfrac{P_A(t)}{P_0} = \dfrac{P_\infty - P_{\mathrm{tot}}(t)}{P_\infty - P_0}$, independent of $\nu$.`,
          hintTex: String.raw`Write both $P_{\mathrm{tot}}(t) = P_0 + (\nu - 1)x$ and $P_\infty = \nu P_0$, then eliminate $\nu$.`,
          solutionTex: String.raw`At complete reaction ($x = P_0$), $P_\infty = \nu P_0$, so $P_\infty - P_0 = (\nu - 1)P_0$. At time $t$, $P_{\mathrm{tot}}(t) = P_0 + (\nu - 1)x$ where $x = P_0 - P_A(t)$. Subtracting $P_{\mathrm{tot}}(t)$ from $P_\infty$:
$$P_\infty - P_{\mathrm{tot}}(t) = (\nu - 1)P_0 - (\nu - 1)(P_0 - P_A(t)) = (\nu - 1)P_A(t)$$
Dividing by $P_\infty - P_0 = (\nu - 1)P_0$ cancels $(\nu - 1)$ identically:
$$\dfrac{P_\infty - P_{\mathrm{tot}}(t)}{P_\infty - P_0} = \dfrac{P_A(t)}{P_0}$$
This general identity applies to any linear physical observable (pressure, absorbance, conductivity) tracking a single-step conversion.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Unique Reaction Rate and Rate Law',
          formulaTex: String.raw`r = -\dfrac{1}{a}\dfrac{d[\ce{A}]}{dt} = +\dfrac{1}{c}\dfrac{d[\ce{C}]}{dt} = k[\ce{A}]^m[\ce{B}]^n`,
          conditionNote: String.raw`Units of $k$ are $\mathrm{M^{1-(m+n)}\cdot s^{-1}}$; orders $m, n$ are strictly empirical.`,
        },
        {
          name: 'Method of Initial Rates Order Formula',
          formulaTex: String.raw`m = \dfrac{\ln\!\left(\dfrac{r_2}{r_1}\right)}{\ln\!\left(\dfrac{[\ce{A}]_2}{[\ce{A}]_1}\right)}`,
          conditionNote: String.raw`Requires all other initial concentrations and temperature $T$ held strictly constant.`,
        },
        {
          name: 'Beer-Lambert Optical Tracking',
          formulaTex: String.raw`A(t) = \varepsilon b c(t), \qquad \dfrac{dc}{dt} = \dfrac{1}{\varepsilon b}\dfrac{dA}{dt}`,
          conditionNote: String.raw`Valid in dilute solutions ($A \lesssim 1.5$) with monochromatic light at $\lambda_{\max}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Copying stoichiometric coefficients from the overall balanced equation as exponents $m$ and $n$ in the rate law; stoichiometry only dictates orders for single elementary steps.`,
        String.raw`Forgetting to divide $-\dfrac{d[\ce{A}]}{dt}$ by the stoichiometric coefficient $a$ when comparing rates of different reactants and products.`,
        String.raw`Using incorrect units for $k$ or failing to recognize that a zero-order species still participates in the balanced stoichiometry after the slow step.`,
      ],
    },
    {
      id: 'chem-20-2',
      chapterNumber: 20,
      sectionCode: '20.2',
      title: String.raw`Integrated Rate Laws (Zero, First, Second, and $p$-th Order), Half-Lives, and Coupled First-Order Networks`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-20-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Fit concentration-vs-time trajectories to 0th-, 1st-, and 2nd-order linear plots and verify half-life scaling.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'Separable Differential Equations',
          context: String.raw`Integrate $-\dfrac{d[\ce{A}]}{dt} = k[\ce{A}]^p$ directly to derive linear 0th-, 1st-, 2nd-, and $p$-th order laws.`,
        },
        {
          sectionId: '9-5',
          sectionCode: '9.5',
          label: 'Coupled Linear ODE Systems',
          context: String.raw`Solve reversible ($\ce{A <=> B}$), parallel, and consecutive ($\ce{A -> B -> C}$) first-order kinetic networks.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive and apply **integrated rate laws** for zero-, first-, second-order (both single-reactant $2\ce{A -> P}$ and mixed $\ce{A + B -> P}$), and general $p$-th order reactions, selecting the unique linear diagnostic plot for each.`,
        String.raw`Use **half-life scaling** ($t_{1/2} \propto [\ce{A}]_0^{1-p}$) and the **fractional-life ratio** ($\dfrac{t_{3/4}}{t_{1/2}} = 1.5, 2.0, 3.0$ for $p = 0, 1, 2$) to diagnose reaction order directly from concentration-time data.`,
        String.raw`Solve coupled first-order networks: **reversible relaxation** ($k_{\mathrm{obs}} = k_1 + k_{-1}$), **parallel branching** ($\dfrac{[\ce{B}]}{[\ce{C}]} = \dfrac{k_1}{k_2}$), and **consecutive $\ce{A -> B -> C}$** kinetics including peak intermediate time $t_{\max}$.`,
      ],
      overviewTex: String.raw`Integrating differential rate laws converts instantaneous slope equations into explicit functions $[\ce{A}](t)$ that predict concentrations at any future time and linearize experimental time-series data. Beyond isolated single-reactant decays, most real chemical, pharmacological, and atmospheric systems consist of **coupled first-order networks** (reversible, parallel, and consecutive pathways) whose analytical solutions distinguish kinetic control from thermodynamic control.`,
      lectureBlocks: [
        {
          id: 'chem-20-2-b1',
          heading: String.raw`1. Integrated Rate Laws for Zero-, First-, Second-, and $p$-th Order Kinetics`,
          bodyTex: String.raw`Separating variables in $-\dfrac{d[\ce{A}]}{dt} = k[\ce{A}]^p$ (taking the rate constant $k$ to absorb any stoichiometric factor of $\ce{A}$) and integrating from $[\ce{A}]_0$ at $t = 0$ to $[\ce{A}]_t$ at time $t$ produces exact closed-form trajectories:

$$\begin{array}{cllll}
\hline
\textbf{Order } p & \textbf{Integrated Law} & \textbf{Linear Plot} & \textbf{Slope} & \textbf{Half-Life } t_{1/2} \\
\hline
0 & [\ce{A}]_t = [\ce{A}]_0 - k t & [\ce{A}]_t\text{ vs. }t & -k & \dfrac{[\ce{A}]_0}{2k} \\[8pt]
1 & \ln[\ce{A}]_t = \ln[\ce{A}]_0 - k t & \ln[\ce{A}]_t\text{ vs. }t & -k & \dfrac{\ln 2}{k} \\[8pt]
2 & \dfrac{1}{[\ce{A}]_t} = \dfrac{1}{[\ce{A}]_0} + k t & \dfrac{1}{[\ce{A}]_t}\text{ vs. }t & +k & \dfrac{1}{k[\ce{A}]_0} \\[8pt]
p \neq 1 & \dfrac{1}{[\ce{A}]_t^{p-1}} = \dfrac{1}{[\ce{A}]_0^{p-1}} + (p-1)k t & \dfrac{1}{[\ce{A}]_t^{p-1}}\text{ vs. }t & +(p-1)k & \dfrac{2^{p-1} - 1}{(p-1)k[\ce{A}]_0^{p-1}} \\
\hline
\end{array}$$

Two additional integrated forms are indispensable in laboratory kinetics:
- **First-Order Mean Lifetime ($\tau$):** Rewriting $[\ce{A}]_t = [\ce{A}]_0 e^{-kt} = [\ce{A}]_0\exp\!\left(-\dfrac{t}{\tau}\right)$ defines the $\dfrac{1}{e}$ **lifetime** $\tau \equiv \dfrac{1}{k} = \dfrac{t_{1/2}}{\ln 2}$ (the average time a molecule survives before reacting; after $n$ half-lives, $[\ce{A}] = 2^{-n}[\ce{A}]_0$).
- **Mixed Second-Order ($\ce{A + B -> P}$, $r = k[\ce{A}][\ce{B}]$ with $[\ce{A}]_0 \neq [\ce{B}]_0$):** Partial-fraction integration yields:
$$\dfrac{1}{[\ce{B}]_0 - [\ce{A}]_0}\ln\!\left(\dfrac{[\ce{A}]_0[\ce{B}]_t}{[\ce{B}]_0[\ce{A}]_t}\right) = k t$$
When $[\ce{A}]_0 = [\ce{B}]_0$, this reduces smoothly to the standard single-reactant second-order law $\dfrac{1}{[\ce{A}]_t} - \dfrac{1}{[\ce{A}]_0} = k t$.`,
        },
        {
          id: 'chem-20-2-b2',
          heading: String.raw`2. Half-Life Scaling, Fractional-Life Ratios, and Linearizing Observables`,
          bodyTex: String.raw`Successive half-lives provide an instant, plot-free diagnostic of reaction order without requiring regression software:
- **Zero Order ($p = 0$):** $t_{1/2} = \dfrac{[\ce{A}]_0}{2k}$ **halves** with each successive $50\%$ drop; the reactant hits exactly zero at finite depletion time $t_{\mathrm{end}} = \dfrac{[\ce{A}]_0}{k} = 2\,t_{1/2}$.
- **First Order ($p = 1$):** $t_{1/2} = \dfrac{\ln 2}{k} \approx \dfrac{0.6931}{k}$ is **strictly independent of $[\ce{A}]_0$**. Every $50\%$ drop takes the exact same time, governing radioactive decay, drug clearance, and unimolecular isomerizations.
- **Second Order ($p = 2$):** $t_{1/2} = \dfrac{1}{k[\ce{A}]_0}$ **doubles** with each successive $50\%$ drop, creating a long, slow concentration tail at late times.

More generally, comparing the time for $75\%$ completion ($t_{3/4}$) to the first half-life ($t_{1/2}$) eliminates $k$ and $[\ce{A}]_0$ completely:
$$\dfrac{t_{3/4}}{t_{1/2}} = \begin{cases} 1.50 & (p = 0) \\ 2.00 & (p = 1) \\ 3.00 & (p = 2) \end{cases}$$
When a first-order reaction is monitored by an observable $Y(t)$ (absorbance $A$, conductivity, or pressure) that starts at $Y_0$ and approaches a nonzero endpoint $Y_\infty$, subtracting the endpoint recovers an exact first-order exponential:
$$\ln|Y_t - Y_\infty| = \ln|Y_0 - Y_\infty| - k t$$`,
        },
        {
          id: 'chem-20-2-b3',
          heading: String.raw`3. Coupled First-Order Networks: Reversible, Parallel, and Consecutive Kinetics`,
          bodyTex: String.raw`Real reaction networks rarely terminate in a single irreversible step. Three fundamental linear ODE motifs appear across chemistry and biology:

- **Reversible First-Order Relaxation ($\ce{A <=>[k_1][k_{-1}] B}$):** Starting from $[\ce{A}]_0$ and $[\ce{B}]_0 = 0$, $\dfrac{d[\ce{A}]}{dt} = -k_1[\ce{A}] + k_{-1}([\ce{A}]_0 - [\ce{A}])$. At equilibrium, $\dfrac{[\ce{B}]_{\mathrm{eq}}}{[\ce{A}]_{\mathrm{eq}}} = K = \dfrac{k_1}{k_{-1}}$ (**detailed balance**). Integrating shows that the displacement from equilibrium decays exponentially with the **sum** of forward and reverse rate constants:
$$[\ce{A}]_t - [\ce{A}]_{\mathrm{eq}} = ([\ce{A}]_0 - [\ce{A}]_{\mathrm{eq}})\exp\!\left[-(k_1 + k_{-1})t\right], \qquad k_{\mathrm{obs}} = k_1 + k_{-1}, \qquad \tau_{\mathrm{relax}} = \dfrac{1}{k_1 + k_{-1}}$$
Combining $k_{\mathrm{obs}} = k_1 + k_{-1}$ with $K = \dfrac{k_1}{k_{-1}}$ uniquely determines both $k_1$ and $k_{-1}$.

- **Parallel (Competing) Pathways ($\ce{A ->[k_1] B}$ and $\ce{A ->[k_2] C}$):** Reactant $\ce{A}$ decays at the summed rate $k_{\mathrm{eff}} = k_1 + k_2$:
$$[\ce{A}]_t = [\ce{A}]_0 e^{-(k_1 + k_2)t}, \qquad [\ce{B}]_t = \dfrac{k_1}{k_1 + k_2}[\ce{A}]_0\!\left(1 - e^{-(k_1 + k_2)t}\right), \qquad \dfrac{[\ce{B}]_t}{[\ce{C}]_t} = \dfrac{k_1}{k_2}$$
Under **kinetic control** (irreversible steps), the product ratio is fixed strictly by the rate-constant ratio $\dfrac{k_1}{k_2}$ at all times (favoring the pathway with the lower activation barrier, even if the other product is thermodynamically more stable).

- **Consecutive Reactions ($\ce{A ->[k_1] B ->[k_2] C}$, $k_1 \neq k_2$):** Solving $\dfrac{d[\ce{B}]}{dt} = k_1[\ce{A}] - k_2[\ce{B}]$ with $[\ce{B}]_0 = [\ce{C}]_0 = 0$ yields the exact **Bateman profile**:
$$[\ce{A}]_t = [\ce{A}]_0 e^{-k_1 t}, \qquad [\ce{B}]_t = [\ce{A}]_0\dfrac{k_1}{k_2 - k_1}\!\left(e^{-k_1 t} - e^{-k_2 t}\right), \qquad [\ce{C}]_t = [\ce{A}]_0 - [\ce{A}]_t - [\ce{B}]_t$$
Intermediate $\ce{B}$ rises from zero, reaches a peak concentration at $t_{\max}$ (where $\dfrac{d[\ce{B}]}{dt} = 0$), and decays back to zero:
$$t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2}, \qquad [\ce{B}]_{\max} = [\ce{A}]_0\left(\dfrac{k_2}{k_1}\right)^{\dfrac{k_2}{k_1 - k_2}}$$
When $k_2 \gg k_1$, $[\ce{B}]_{\max} \ll [\ce{A}]_0$ remains negligible and $[\ce{B}]_t \approx \dfrac{k_1}{k_2}[\ce{A}]_t$, mathematically justifying the **steady-state approximation** (Section 20.3).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-2-ex1',
          number: '20.2.1',
          title: String.raw`Diagnosing Reaction Order via Successive Half-Lives and Second-Order Decay`,
          promptTex: String.raw`Thermal decomposition of $\ce{NO2(g)}$ at $300^\circ\mathrm{C}$ starts at $[\ce{NO2}]_0 = 0.0100\;\mathrm{M}$. The concentration falls to $0.00500\;\mathrm{M}$ in $185\;\mathrm{s}$, and then to $0.00250\;\mathrm{M}$ after an **additional** $370\;\mathrm{s}$ (total $t = 555\;\mathrm{s}$). Identify the reaction order, calculate $k$ with units, and compute $[\ce{NO2}]$ at $t = 1000\;\mathrm{s}$.`,
          stepsNote: String.raw`Compare the second half-life ($370\;\mathrm{s}$) to the first half-life ($185\;\mathrm{s}$), and confirm $\dfrac{t_{3/4}}{t_{1/2}}$.`,
          solutionTex: String.raw`Halving $[\ce{NO2}]$ from $0.0100\;\mathrm{M}$ to $0.00500\;\mathrm{M}$ **doubled** the subsequent half-life ($185\;\mathrm{s} \to 370\;\mathrm{s}$), and $\dfrac{t_{3/4}}{t_{1/2}} = \dfrac{555}{185} = 3.00$. This is the unique signature of **second-order** kinetics ($t_{1/2} = \dfrac{1}{k[\ce{A}]_0}$).

Solving for $k$ from the first half-life:
$$k = \dfrac{1}{t_{1/2}[\ce{NO2}]_0} = \dfrac{1}{(185\;\mathrm{s})(0.0100\;\mathrm{M})} = 0.541\;\mathrm{M^{-1}\cdot s^{-1}}$$

Applying the integrated second-order law at $t = 1000\;\mathrm{s}$:
$$\dfrac{1}{[\ce{NO2}]_{1000}} = \dfrac{1}{0.0100\;\mathrm{M}} + (0.5405\;\mathrm{M^{-1}\cdot s^{-1}})(1000\;\mathrm{s}) = 100 + 540.5 = 640.5\;\mathrm{M^{-1}}$$
$$[\ce{NO2}]_{1000} = \dfrac{1}{640.5\;\mathrm{M^{-1}}} = 1.56 \times 10^{-3}\;\mathrm{M}$$`,
        },
        {
          id: 'chem-20-2-ex2',
          number: '20.2.2',
          title: String.raw`Extracting Forward and Reverse Rate Constants from Reversible Relaxation`,
          promptTex: String.raw`A reversible isomerization $\ce{A <=>[k_1][k_{-1}] B}$ begins with pure $\ce{A}$ at $[\ce{A}]_0 = 0.400\;\mathrm{M}$ and $[\ce{B}]_0 = 0$. At equilibrium ($t \to \infty$), $[\ce{A}]_{\mathrm{eq}} = 0.100\;\mathrm{M}$. At $t = 25.0\;\mathrm{s}$, $[\ce{A}]_{25} = 0.250\;\mathrm{M}$. Determine the equilibrium constant $K$, the relaxation rate constant $k_{\mathrm{obs}}$, and the individual constants $k_1$ and $k_{-1}$.`,
          stepsNote: String.raw`Find $K = \dfrac{[\ce{B}]_{\mathrm{eq}}}{[\ce{A}]_{\mathrm{eq}}}$, extract $k_{\mathrm{obs}} = k_1 + k_{-1}$ from the relaxation ratio $\dfrac{[\ce{A}]_t - [\ce{A}]_{\mathrm{eq}}}{[\ce{A}]_0 - [\ce{A}]_{\mathrm{eq}}}$, then solve simultaneously.`,
          solutionTex: String.raw`By mass balance, $[\ce{B}]_{\mathrm{eq}} = [\ce{A}]_0 - [\ce{A}]_{\mathrm{eq}} = 0.400 - 0.100 = 0.300\;\mathrm{M}$, so:
$$K = \dfrac{k_1}{k_{-1}} = \dfrac{[\ce{B}]_{\mathrm{eq}}}{[\ce{A}]_{\mathrm{eq}}} = \dfrac{0.300}{0.100} = 3.00 \implies k_1 = 3.00\,k_{-1}$$

From the reversible relaxation law at $t = 25.0\;\mathrm{s}$:
$$\dfrac{[\ce{A}]_{25} - [\ce{A}]_{\mathrm{eq}}}{[\ce{A}]_0 - [\ce{A}]_{\mathrm{eq}}} = \dfrac{0.250 - 0.100}{0.400 - 0.100} = \dfrac{0.150}{0.300} = 0.500 = e^{-k_{\mathrm{obs}}(25.0\;\mathrm{s})}$$
$$k_{\mathrm{obs}} = k_1 + k_{-1} = \dfrac{\ln 2}{25.0\;\mathrm{s}} = 2.77 \times 10^{-2}\;\mathrm{s^{-1}}$$

Substituting $k_1 = 3.00\,k_{-1}$ into $k_1 + k_{-1} = 4.00\,k_{-1} = 2.773 \times 10^{-2}\;\mathrm{s^{-1}}$:
$$k_{-1} = 6.93 \times 10^{-3}\;\mathrm{s^{-1}}, \qquad k_1 = 2.08 \times 10^{-2}\;\mathrm{s^{-1}}$$`,
        },
        {
          id: 'chem-20-2-ex3',
          number: '20.2.3',
          title: String.raw`Peak Intermediate Yield in a Consecutive $\ce{A -> B -> C}$ Synthesis`,
          promptTex: String.raw`A pharmaceutical intermediate $\ce{B}$ forms from precursor $\ce{A}$ and slowly degrades to inactive byproduct $\ce{C}$ via consecutive first-order steps $\ce{A ->[k_1] B ->[k_2] C}$, with $k_1 = 0.200\;\mathrm{min^{-1}}$ and $k_2 = 0.0500\;\mathrm{min^{-1}}$. Starting from $[\ce{A}]_0 = 1.00\;\mathrm{M}$ ($[\ce{B}]_0 = [\ce{C}]_0 = 0$), compute the optimal quench time $t_{\max}$ that maximizes $[\ce{B}]$ and the maximum achievable concentration $[\ce{B}]_{\max}$.`,
          stepsNote: String.raw`Use $t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2}$ and substitute into the Bateman profile for $[\ce{B}](t)$.`,
          solutionTex: String.raw`**Optimal Time for Peak Intermediate ($t_{\max}$):**
$$t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2} = \dfrac{\ln\!\left(\dfrac{0.200}{0.0500}\right)}{0.200 - 0.0500} = \dfrac{\ln 4}{0.150\;\mathrm{min^{-1}}} = \dfrac{1.3863}{0.150} = 9.24\;\mathrm{min}$$

**Maximum Intermediate Concentration ($[\ce{B}]_{\max}$):**
$$[\ce{B}]_{\max} = [\ce{A}]_0\left(\dfrac{k_2}{k_1}\right)^{\dfrac{k_2}{k_1 - k_2}} = (1.00\;\mathrm{M})(0.250)^{\dfrac{0.0500}{0.150}} = (0.250)^{1/3} = 0.630\;\mathrm{M}$$
Checking directly via the Bateman equation at $t = 9.242\;\mathrm{min}$: $e^{-k_1 t_{\max}} = 0.1575$, $e^{-k_2 t_{\max}} = 0.6300$, giving $[\ce{B}]_{\max} = \dfrac{0.200}{-0.150}(0.1575 - 0.6300) = 0.630\;\mathrm{M}$ ($63.0\%$ yield).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-2-pp1',
          number: '20.2.1',
          title: String.raw`First-Order Drug Hydrolysis and $90\%$ Decomposition Time`,
          difficulty: 'Foundational',
          promptTex: String.raw`An antibiotic undergoes first-order aqueous hydrolysis with half-life $t_{1/2} = 3.50\;\mathrm{h}$ at $25^\circ\mathrm{C}$. Calculate the rate constant $k$ and the time required for $90.0\%$ of the initial dose to decompose ($10.0\%$ remaining).`,
          hintTex: String.raw`Compute $k = \dfrac{\ln 2}{t_{1/2}}$, then solve $t = \dfrac{1}{k}\ln\!\left(\dfrac{[\ce{A}]_0}{[\ce{A}]_t}\right)$ with $\dfrac{[\ce{A}]_0}{[\ce{A}]_t} = 10.0$.`,
          solutionTex: String.raw`$$k = \dfrac{\ln 2}{3.50\;\mathrm{h}} = 0.1980\;\mathrm{h^{-1}}$$
$$t_{90\%} = \dfrac{\ln(10.0)}{0.1980\;\mathrm{h^{-1}}} = \dfrac{2.3026}{0.1980} = 11.6\;\mathrm{h}$$
Note that $t_{90\%} = \dfrac{\ln 10}{\ln 2}\,t_{1/2} = 3.322\,t_{1/2}$ for any first-order decay.`,
        },
        {
          id: 'chem-20-2-pp2',
          number: '20.2.2',
          title: String.raw`Parallel Competing Pathways: Effective Half-Life and Product Selectivity`,
          difficulty: 'Standard',
          promptTex: String.raw`An alkyl bromide $\ce{A}$ reacts simultaneously by substitution ($\ce{A ->[k_1] B}$, $k_1 = 3.20 \times 10^{-4}\;\mathrm{s^{-1}}$) and elimination ($\ce{A ->[k_2] C}$, $k_2 = 1.80 \times 10^{-4}\;\mathrm{s^{-1}}$). Compute the effective decay rate constant $k_{\mathrm{eff}}$ of $\ce{A}$, the half-life of $\ce{A}$, and the percentage yields of $\ce{B}$ and $\ce{C}$ at complete reaction.`,
          hintTex: String.raw`Use $k_{\mathrm{eff}} = k_1 + k_2$, $t_{1/2} = \dfrac{\ln 2}{k_{\mathrm{eff}}}$, and branching fraction $\dfrac{k_i}{k_1 + k_2}$.`,
          solutionTex: String.raw`$$k_{\mathrm{eff}} = k_1 + k_2 = (3.20 + 1.80) \times 10^{-4} = 5.00 \times 10^{-4}\;\mathrm{s^{-1}}$$
$$t_{1/2} = \dfrac{0.6931}{5.00 \times 10^{-4}\;\mathrm{s^{-1}}} = 1.39 \times 10^3\;\mathrm{s}\;\;(23.1\;\mathrm{min})$$
$$\%\,\ce{B} = \dfrac{3.20}{5.00} \times 100\% = 64.0\%, \qquad \%\,\ce{C} = \dfrac{1.80}{5.00} \times 100\% = 36.0\%$$`,
        },
        {
          id: 'chem-20-2-pp3',
          number: '20.2.3',
          title: String.raw`Deriving $t_{\max}$ for Consecutive $\ce{A -> B -> C}$ and the $\dfrac{t_{3/4}}{t_{1/2}}$ Order Ratios`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Starting from the Bateman equation $[\ce{B}]_t = [\ce{A}]_0\dfrac{k_1}{k_2 - k_1}\!\left(e^{-k_1 t} - e^{-k_2 t}\right)$, differentiate with respect to $t$ to derive $t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2}$. (b) Prove from the general $p$-th order integrated law ($p \neq 1$) that $\dfrac{t_{3/4}}{t_{1/2}} = 1 + 2^{p-1}$, recovering $1.50$ ($p = 0$) and $3.00$ ($p = 2$).`,
          hintTex: String.raw`For (a), set $\dfrac{d[\ce{B}]}{dt} = 0$ and solve $k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$; for (b), evaluate at $[\ce{A}] = \dfrac{1}{4}[\ce{A}]_0$ and $\dfrac{1}{2}[\ce{A}]_0$.`,
          solutionTex: String.raw`**(a) Peak Intermediate Time ($t_{\max}$):**
$$\dfrac{d[\ce{B}]}{dt} = [\ce{A}]_0\dfrac{k_1}{k_2 - k_1}\!\left(-k_1 e^{-k_1 t} + k_2 e^{-k_2 t}\right) = 0 \implies k_1 e^{-k_1 t_{\max}} = k_2 e^{-k_2 t_{\max}}$$
Dividing by $k_2 e^{-k_1 t_{\max}}$ yields $\dfrac{k_1}{k_2} = e^{(k_1 - k_2)t_{\max}}$, so taking natural logarithms gives:
$$t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2}$$

**(b) Fractional-Life Ratio $\dfrac{t_{3/4}}{t_{1/2}}$ for $p \neq 1$:**
From $(p - 1)k t = \dfrac{1}{[\ce{A}]_t^{p-1}} - \dfrac{1}{[\ce{A}]_0^{p-1}}$, substituting $[\ce{A}] = \dfrac{1}{2}[\ce{A}]_0$ and $\dfrac{1}{4}[\ce{A}]_0$ gives:
$$\dfrac{t_{3/4}}{t_{1/2}} = \dfrac{4^{p-1} - 1}{2^{p-1} - 1} = \dfrac{(2^{p-1} - 1)(2^{p-1} + 1)}{2^{p-1} - 1} = 1 + 2^{p-1}$$
Plugging in $p = 0$ gives $1 + 2^{-1} = 1.50$; $p = 2$ gives $1 + 2^{1} = 3.00$; and in the limit $p \to 1$, $1 + 2^{0} = 2.00$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'First-Order Decay, Lifetime, and Half-Life',
          formulaTex: String.raw`[\ce{A}]_t = [\ce{A}]_0 e^{-k t}, \qquad t_{1/2} = \dfrac{\ln 2}{k}, \qquad \tau = \dfrac{1}{k}`,
          conditionNote: String.raw`Half-life is independent of $[\ce{A}]_0$; also governs radioactive decay (Chapter 25).`,
        },
        {
          name: 'Reversible and Parallel First-Order Relaxation',
          formulaTex: String.raw`k_{\mathrm{obs}} = k_1 + k_{-1}\;(\text{reversible}), \qquad k_{\mathrm{eff}} = k_1 + k_2,\;\dfrac{[\ce{B}]}{[\ce{C}]} = \dfrac{k_1}{k_2}\;(\text{parallel})`,
          conditionNote: String.raw`For reversible steps, equilibrium satisfies detailed balance $K = \dfrac{k_1}{k_{-1}}$.`,
        },
        {
          name: 'Consecutive $\\ce{A -> B -> C}$ Peak Intermediate Time',
          formulaTex: String.raw`t_{\max} = \dfrac{\ln\!\left(\dfrac{k_1}{k_2}\right)}{k_1 - k_2}, \qquad [\ce{B}]_{\max} = [\ce{A}]_0\left(\dfrac{k_2}{k_1}\right)^{\dfrac{k_2}{k_1 - k_2}}`,
          conditionNote: String.raw`Valid for $k_1 \neq k_2$ starting from $[\ce{B}]_0 = 0$; as $k_1 \to k_2$, $t_{\max} \to \dfrac{1}{k_1}$ and $[\ce{B}]_{\max} \to \dfrac{[\ce{A}]_0}{e}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Taking the slope of $\dfrac{1}{[\ce{A}]}$ vs. $t$ as $-k$; for second-order decay, $\dfrac{1}{[\ce{A}]}$ increases linearly with slope $+k$.`,
        String.raw`Assuming $t_{1/2}$ is constant for zero-order or second-order reactions; only first-order kinetics has concentration-independent half-life.`,
        String.raw`Forgetting that a reversible reaction $\ce{A <=>[k_1][k_{-1}] B}$ approaches equilibrium at the **sum** $k_1 + k_{-1}$, not at $k_1$ alone.`,
      ],
    },
    {
      id: 'chem-20-3',
      chapterNumber: 20,
      sectionCode: '20.3',
      title: String.raw`Elementary Mechanisms, Pre-Equilibrium, Steady-State Approximation, Unimolecular Falloff, and Chain Reactions`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-13-2', 'chem-20-2'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Compare experimental rate laws against multi-step pre-equilibrium and steady-state mechanistic predictions.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '9-5',
          sectionCode: '9.5',
          label: 'Coupled Linear ODE Systems',
          context: String.raw`Justify setting $\dfrac{d[\ce{I}]}{dt} \approx 0$ for short-lived intermediates in multi-step ODE networks.`,
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **elementary steps** (and their **molecularity**: unimolecular, bimolecular, rare termolecular) from overall balanced equations, and eliminate reactive intermediates using the **Rate-Determining Step (RDS)** and **Pre-Equilibrium Approximation**.`,
        String.raw`Apply the **Steady-State Approximation ($\mathrm{SSA}$)** ($\dfrac{d[\ce{I}]}{dt} \approx 0$) to derive complete rate laws for multi-step mechanisms and verify its pre-equilibrium and slow-formation limits.`,
        String.raw`Derive **Lindemann-Hinshelwood unimolecular falloff kinetics** (transitioning from second-order low-pressure to first-order high-pressure regimes) and **free-radical chain rate laws** ($\ce{H2 + Br2 -> 2 HBr}$).`,
      ],
      overviewTex: String.raw`An overall chemical equation reveals only reactants and final products, hiding the microscopic sequence of bond-breaking and bond-forming events called the **reaction mechanism**. Because short-lived reactive intermediates ($\ce{N2O2}$, $\ce{NO3}$, $\ce{Br^.}$, excited $\ce{A^*}$) cannot appear in a measurable rate law, chemists eliminate them via the **pre-equilibrium** and **steady-state approximations** to explain third-order gas rates, pressure-dependent unimolecular decay, fractional orders, and chain explosions.`,
      lectureBlocks: [
        {
          id: 'chem-20-3-b1',
          heading: String.raw`1. Elementary Molecularity, Rate-Determining Steps, and Pre-Equilibrium`,
          bodyTex: String.raw`An **elementary step** represents a single concerted molecular event passing over one transition state. **Only for an elementary step** do the reaction orders equal the stoichiometric coefficients, defining its **molecularity**:
- **Unimolecular ($\ce{A -> P}$):** $r = k[\ce{A}]$ (isomerization or dissociation of one energized molecule).
- **Bimolecular ($\ce{A + B -> P}$ or $\ce{2 A -> P}$):** $r = k[\ce{A}][\ce{B}]$ or $k[\ce{A}]^2$ (the overwhelming majority of elementary steps).
- **Termolecular ($\ce{A + B + C -> P}$):** $r = k[\ce{A}][\ce{B}][\ce{C}]$ (exceedingly rare because simultaneous three-body collisions occur roughly $10^3\text{ to }10^4$ times less frequently than two-body encounters at $1\;\mathrm{bar}$).

A valid mechanism must (1) sum algebraically to the overall balanced equation, with **intermediates** (produced then consumed) and **catalysts** (consumed then regenerated) canceling out, and (2) predict a rate law matching experiment (a mechanism can be **disproved**, never uniquely proved).

When an early reversible step equilibrates rapidly before a slow **rate-determining step (RDS)**:
$$\text{Step 1 (fast):}\quad \ce{A + B <=>[k_1][k_{-1}] I}, \qquad \text{Step 2 (slow):}\quad \ce{I + C ->[k_2] P}$$
Setting forward and reverse rates of Step 1 equal ($k_1[\ce{A}][\ce{B}] \approx k_{-1}[\ce{I}]$) yields the **pre-equilibrium approximation** $[\ce{I}] \approx K_1[\ce{A}][\ce{B}]$ (where $K_1 = \dfrac{k_1}{k_{-1}}$) and:
$$r = k_2[\ce{I}][\ce{C}] = k_2 K_1[\ce{A}][\ce{B}][\ce{C}] = k_{\mathrm{eff}}[\ce{A}][\ce{B}][\ce{C}]$$
Note a remarkable thermodynamic consequence: because $k_{\mathrm{eff}} = \dfrac{k_1 k_2}{k_{-1}}$, its effective activation energy is $E_{a,\mathrm{eff}} = E_{a,1} - E_{a,-1} + E_{a,2} = \Delta H_1^\circ + E_{a,2}$. If Step 1 is strongly exothermic ($\Delta H_1^\circ < -E_{a,2}$, as in $\ce{2 NO + O2 -> 2 NO2}$), $E_{a,\mathrm{eff}}$ becomes **negative**, so the reaction actually slows down when heated.`,
        },
        {
          id: 'chem-20-3-b2',
          heading: String.raw`2. The Steady-State Approximation ($\mathrm{SSA}$) and Lindemann-Hinshelwood Falloff`,
          bodyTex: String.raw`The pre-equilibrium approximation fails whenever Step 2 consumes intermediate $\ce{I}$ at a rate comparable to Step $-1$. The more general **Steady-State Approximation ($\mathrm{SSA}$)** assumes only that a reactive, low-concentration intermediate reaches a quasi-constant concentration rapidly so its net rate of change is negligible:
$$\dfrac{d[\ce{I}]}{dt} \approx 0 \implies \text{rate of formation of }\ce{I} = \text{rate of consumption of }\ce{I}$$
For the mechanism above, $\dfrac{d[\ce{I}]}{dt} = k_1[\ce{A}][\ce{B}] - k_{-1}[\ce{I}] - k_2[\ce{I}][\ce{C}] \approx 0$ yields the exact steady-state rate law:
$$r = \dfrac{k_1 k_2[\ce{A}][\ce{B}][\ce{C}]}{k_{-1} + k_2[\ce{C}]}$$
which automatically recovers **pre-equilibrium** ($r \approx \dfrac{k_1 k_2}{k_{-1}}[\ce{A}][\ce{B}][\ce{C}]$) when $k_{-1} \gg k_2[\ce{C}]$, and **slow Step 1** ($r \approx k_1[\ce{A}][\ce{B}]$) when $k_2[\ce{C}] \gg k_{-1}$.

**Lindemann-Hinshelwood Mechanism of Unimolecular Reactions:** How can a gas-phase unimolecular reaction ($\ce{A -> P}$) gain activation energy through bimolecular collisions yet still obey first-order kinetics at ordinary pressure? Collisional activation with any bath gas molecule $\ce{M}$ creates an energized intermediate $\ce{A^*}$:
$$\ce{A + M <=>[k_1][k_{-1}] A^* + M}, \qquad \ce{A^* ->[k_2] P}$$
Applying $\mathrm{SSA}$ to $[\ce{A^*}]$ gives $k_1[\ce{A}][\ce{M}] = (k_{-1}[\ce{M}] + k_2)[\ce{A^*}]$, yielding the **falloff rate law**:
$$r = k_2[\ce{A^*}] = \dfrac{k_1 k_2[\ce{M}]}{k_{-1}[\ce{M}] + k_2}[\ce{A}] \equiv k_{\mathrm{uni}}[\ce{A}], \qquad \dfrac{1}{k_{\mathrm{uni}}} = \dfrac{1}{k_\infty} + \dfrac{1}{k_1[\ce{M}]}$$
where $k_\infty = \dfrac{k_1 k_2}{k_{-1}}$ is the **high-pressure first-order limit** ($k_{-1}[\ce{M}] \gg k_2$: collisional deactivation dominates, so $r = k_\infty[\ce{A}]$), while at **low pressure** ($k_{-1}[\ce{M}] \ll k_2$: collisional activation is rate-limiting), the reaction falls off into **second-order** kinetics ($r = k_1[\ce{A}][\ce{M}]$). The transition occurs at the half-pressure concentration $[\ce{M}]_{1/2} = \dfrac{k_2}{k_{-1}} = \dfrac{k_\infty}{k_1}$ where $k_{\mathrm{uni}} = \dfrac{1}{2}k_\infty$.`,
        },
        {
          id: 'chem-20-3-b3',
          heading: String.raw`3. Free-Radical Chain Reactions and Branched-Chain Explosions`,
          bodyTex: String.raw`Gas-phase halogenations, hydrocarbon cracking, polymerizations, and atmospheric ozone cycles proceed via **chain reactions** carried by reactive open-shell radicals (**chain carriers**). Every linear chain mechanism contains four classes of elementary steps:
- **Initiation:** Homolytic cleavage generates radicals from closed-shell molecules (e.g., $\ce{Br2 + M ->[k_i] 2 Br^. + M}$).
- **Propagation:** A radical reacts with a closed-shell reactant to yield product plus a new radical, preserving radical count (e.g., $\ce{Br^. + H2 ->[k_{p1}] HBr + H^.}$ and $\ce{H^. + Br2 ->[k_{p2}] HBr + Br^.}$).
- **Inhibition (Retardation):** Product intercepts a chain carrier to reverse propagation (e.g., $\ce{H^. + HBr ->[k_{\mathrm{inh}}] H2 + Br^.}$).
- **Termination:** Two radicals recombine to destroy chain carriers ($\ce{2 Br^. + M ->[k_t] Br2 + M}$).

Applying $\mathrm{SSA}$ to both $[\ce{H^.}]$ and $[\ce{Br^.}]$ produces the celebrated **Bodenstein-Lind rate law** for $\ce{H2 + Br2 -> 2 HBr}$:
$$\dfrac{d[\ce{HBr}]}{dt} = \dfrac{k_a[\ce{H2}][\ce{Br2}]^{1/2}}{1 + k_b\dfrac{[\ce{HBr}]}{[\ce{Br2}]}}, \qquad k_a = 2 k_{p1}\left(\dfrac{k_i}{k_t}\right)^{1/2}, \qquad k_b = \dfrac{k_{\mathrm{inh}}}{k_{p2}}$$
Notice the characteristic $\dfrac{1}{2}$-order dependence on $[\ce{Br2}]$ (from square-root initiation/termination balance) and product inhibition by $[\ce{HBr}]$ in the denominator.

In **branched-chain reactions** (such as $\ce{H2 + O2}$ combustion: $\ce{H^. + O2 -> OH^. + O^.}$ and $\ce{O^. + H2 -> OH^. + H^.}$), a single radical generates **two** new radicals. Whenever the branching rate exceeds wall and gas-phase termination ($\phi_{\mathrm{branch}} > \phi_{\mathrm{term}}$), the radical population grows exponentially ($[\ce{R^.}] \propto e^{(\phi_{\mathrm{branch}} - \phi_{\mathrm{term}})t}$), triggering an isothermal **explosion peninsula** bounded by three distinct pressure explosion limits.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-3-ex1',
          number: '20.3.1',
          title: String.raw`Steady-State and Pre-Equilibrium Analysis of $\ce{2 NO(g) + O2(g) -> 2 NO2(g)}$`,
          promptTex: String.raw`For $\ce{2 NO(g) + O2(g) -> 2 NO2(g)}$, propose the two-step mechanism: (1) $\ce{NO + NO <=>[k_1][k_{-1}] N2O2}$ (fast), (2) $\ce{N2O2 + O2 ->[k_2] 2 NO2}$ (slow). (a) Derive the exact steady-state rate law for $r = \dfrac{1}{2}\dfrac{d[\ce{NO2}]}{dt}$. (b) Show both the low-$[\ce{O2}]$ pre-equilibrium limit and the high-$[\ce{O2}]$ saturation limit.`,
          stepsNote: String.raw`Write $\dfrac{d[\ce{N2O2}]}{dt} = k_1[\ce{NO}]^2 - k_{-1}[\ce{N2O2}] - k_2[\ce{N2O2}][\ce{O2}] \approx 0$ and solve for $[\ce{N2O2}]$.`,
          solutionTex: String.raw`**(a) Steady-State Derivation:**
Setting $\dfrac{d[\ce{N2O2}]}{dt} \approx 0$:
$$[\ce{N2O2}]_{\mathrm{ss}} = \dfrac{k_1[\ce{NO}]^2}{k_{-1} + k_2[\ce{O2}]}$$
Since Step 2 produces $2\;\mathrm{mol}\;\ce{NO2}$ per reaction event, $\dfrac{d[\ce{NO2}]}{dt} = 2 k_2[\ce{N2O2}][\ce{O2}]$, so:
$$r = \dfrac{1}{2}\dfrac{d[\ce{NO2}]}{dt} = k_2[\ce{N2O2}]_{\mathrm{ss}}[\ce{O2}] = \dfrac{k_1 k_2[\ce{NO}]^2[\ce{O2}]}{k_{-1} + k_2[\ce{O2}]}$$

**(b) Limiting Regimes:**
- **Pre-Equilibrium Limit ($k_{-1} \gg k_2[\ce{O2}]$):** $r \approx \left(\dfrac{k_1 k_2}{k_{-1}}\right)[\ce{NO}]^2[\ce{O2}]$, reproducing the experimental overall third-order law without invoking a rare three-body collision.
- **High-$[\ce{O2}]$ Limit ($k_2[\ce{O2}] \gg k_{-1}$):** $r \approx k_1[\ce{NO}]^2$ (dimerization of $\ce{NO}$ becomes rate-limiting, zero order in $\ce{O2}$).`,
        },
        {
          id: 'chem-20-3-ex2',
          number: '20.3.2',
          title: String.raw`Lindemann-Hinshelwood Unimolecular Falloff and Half-Pressure Concentration`,
          promptTex: String.raw`A gas-phase isomerization obeys the Lindemann-Hinshelwood mechanism with high-pressure first-order limit $k_\infty = 2.40 \times 10^{-4}\;\mathrm{s^{-1}}$. When the bath-gas concentration is lowered to $[\ce{M}] = 4.00 \times 10^{-3}\;\mathrm{M}$, the observed unimolecular rate constant drops to exactly half its limiting value ($k_{\mathrm{uni}} = 1.20 \times 10^{-4}\;\mathrm{s^{-1}}$). Compute the activation rate constant $k_1$, the ratio $\dfrac{k_2}{k_{-1}}$, and $k_{\mathrm{uni}}$ at $[\ce{M}] = 1.00 \times 10^{-3}\;\mathrm{M}$.`,
          stepsNote: String.raw`Recognize that $k_{\mathrm{uni}} = \dfrac{1}{2}k_\infty$ occurs at $[\ce{M}]_{1/2} = \dfrac{k_2}{k_{-1}} = \dfrac{k_\infty}{k_1}$.`,
          solutionTex: String.raw`Rewriting the Lindemann-Hinshelwood rate constant in terms of $k_\infty = \dfrac{k_1 k_2}{k_{-1}}$ and $[\ce{M}]_{1/2} = \dfrac{k_2}{k_{-1}}$:
$$k_{\mathrm{uni}} = \dfrac{k_\infty[\ce{M}]}{[\ce{M}]_{1/2} + [\ce{M}]}$$
Since $k_{\mathrm{uni}} = \dfrac{1}{2}k_\infty$ at $[\ce{M}] = 4.00 \times 10^{-3}\;\mathrm{M}$, we read directly:
$$\dfrac{k_2}{k_{-1}} = [\ce{M}]_{1/2} = 4.00 \times 10^{-3}\;\mathrm{M}$$
Therefore the bimolecular activation rate constant is:
$$k_1 = \dfrac{k_\infty}{[\ce{M}]_{1/2}} = \dfrac{2.40 \times 10^{-4}\;\mathrm{s^{-1}}}{4.00 \times 10^{-3}\;\mathrm{M}} = 6.00 \times 10^{-2}\;\mathrm{M^{-1}\cdot s^{-1}}$$
At $[\ce{M}] = 1.00 \times 10^{-3}\;\mathrm{M}$:
$$k_{\mathrm{uni}} = \dfrac{(2.40 \times 10^{-4})(1.00 \times 10^{-3})}{4.00 \times 10^{-3} + 1.00 \times 10^{-3}} = \dfrac{2.40 \times 10^{-4}}{5.00} = 4.80 \times 10^{-5}\;\mathrm{s^{-1}}$$`,
        },
        {
          id: 'chem-20-3-ex3',
          number: '20.3.3',
          title: String.raw`Deriving the Bodenstein-Lind $\ce{H2 + Br2 -> 2 HBr}$ Radical-Chain Rate Law`,
          promptTex: String.raw`Using the five elementary steps of the $\ce{H2 + Br2}$ chain mechanism:
- (1) $\ce{Br2 ->[k_1] 2 Br^.}$ (initiation)
- (2) $\ce{Br^. + H2 ->[k_2] HBr + H^.}$ (propagation 1)
- (3) $\ce{H^. + Br2 ->[k_3] HBr + Br^.}$ (propagation 2)
- (4) $\ce{H^. + HBr ->[k_4] H2 + Br^.}$ (inhibition)
- (5) $\ce{2 Br^. ->[k_5] Br2}$ (termination)

Apply the steady-state approximation to both $[\ce{H^.}]$ and $[\ce{Br^.}]$ to derive the exact rate law for $\dfrac{d[\ce{HBr}]}{dt}$.`,
          stepsNote: String.raw`Add the two steady-state equations $\dfrac{d[\ce{H^.}]}{dt} + \dfrac{d[\ce{Br^.}]}{dt} = 0$ first: all propagation and inhibition terms cancel identically, isolating $[\ce{Br^.}]$ immediately.`,
          solutionTex: String.raw`Write the exact rate expressions for both radical intermediates:
$$\dfrac{d[\ce{H^.}]}{dt} = k_2[\ce{Br^.}][\ce{H2}] - k_3[\ce{H^.}][\ce{Br2}] - k_4[\ce{H^.}][\ce{HBr}] = 0$$
$$\dfrac{d[\ce{Br^.}]}{dt} = 2 k_1[\ce{Br2}] - k_2[\ce{Br^.}][\ce{H2}] + k_3[\ce{H^.}][\ce{Br2}] + k_4[\ce{H^.}][\ce{HBr}] - 2 k_5[\ce{Br^.}]^2 = 0$$

Adding both equations cancels steps (2), (3), and (4) completely, leaving the initiation-termination balance:
$$2 k_1[\ce{Br2}] - 2 k_5[\ce{Br^.}]^2 = 0 \implies [\ce{Br^.}] = \left(\dfrac{k_1}{k_5}\right)^{1/2}[\ce{Br2}]^{1/2}$$
Solving the $[\ce{H^.}]$ equation for $[\ce{H^.}]$:
$$[\ce{H^.}] = \dfrac{k_2[\ce{Br^.}][\ce{H2}]}{k_3[\ce{Br2}] + k_4[\ce{HBr}]}$$
Finally, the rate of $\ce{HBr}$ production is $\dfrac{d[\ce{HBr}]}{dt} = k_2[\ce{Br^.}][\ce{H2}] + k_3[\ce{H^.}][\ce{Br2}] - k_4[\ce{H^.}][\ce{HBr}]$. Using $k_2[\ce{Br^.}][\ce{H2}] - k_4[\ce{H^.}][\ce{HBr}] = k_3[\ce{H^.}][\ce{Br2}]$ from the first SSA equation gives $\dfrac{d[\ce{HBr}]}{dt} = 2 k_3[\ce{H^.}][\ce{Br2}]$:
$$\dfrac{d[\ce{HBr}]}{dt} = \dfrac{2 k_2 k_3 \left(\dfrac{k_1}{k_5}\right)^{1/2}[\ce{H2}][\ce{Br2}]^{3/2}}{k_3[\ce{Br2}] + k_4[\ce{HBr}]} = \dfrac{2 k_2 \left(\dfrac{k_1}{k_5}\right)^{1/2}[\ce{H2}][\ce{Br2}]^{1/2}}{1 + \dfrac{k_4[\ce{HBr}]}{k_3[\ce{Br2}]}}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-3-pp1',
          number: '20.3.1',
          title: String.raw`Identifying Intermediates, Catalysts, and RDS Rate Laws`,
          difficulty: 'Foundational',
          promptTex: String.raw`Consider the proposed two-step mechanism for hydrogen peroxide decomposition in aqueous iodide:
- Step 1 (slow): $\ce{H2O2(aq) + I-(aq) ->[k_1] H2O(l) + IO-(aq)}$
- Step 2 (fast): $\ce{H2O2(aq) + IO-(aq) ->[k_2] H2O(l) + O2(g) + I-(aq)}$

Write the overall balanced equation, identify the catalyst and the reactive intermediate, and write the predicted differential rate law.`,
          hintTex: String.raw`A catalyst enters Step 1 and returns unchanged in Step 2; an intermediate is produced in Step 1 and consumed in Step 2.`,
          solutionTex: String.raw`- **Overall equation:** $\ce{2 H2O2(aq) -> 2 H2O(l) + O2(g)}$.
- **Catalyst:** $\ce{I-(aq)}$ (consumed in Step 1, regenerated in Step 2).
- **Reactive intermediate:** $\ce{IO-(aq)}$ (formed in Step 1, consumed in Step 2).
- **Predicted rate law (from slow Step 1):** $r = k_1[\ce{H2O2}][\ce{I-}]$ (first order in both substrate and catalyst).`,
        },
        {
          id: 'chem-20-3-pp2',
          number: '20.3.2',
          title: String.raw`Extracting $k_1$ and $k_\infty$ from a Double-Reciprocal Lindemann Plot`,
          difficulty: 'Standard',
          promptTex: String.raw`For a unimolecular gas decomposition obeying Lindemann-Hinshelwood kinetics, $k_{\mathrm{uni}} = 1.00 \times 10^{-4}\;\mathrm{s^{-1}}$ at $[\ce{M}] = 2.00 \times 10^{-3}\;\mathrm{M}$, and $k_{\mathrm{uni}} = 2.00 \times 10^{-4}\;\mathrm{s^{-1}}$ at $[\ce{M}] = 8.00 \times 10^{-3}\;\mathrm{M}$. Use the linearized equation $\dfrac{1}{k_{\mathrm{uni}}} = \dfrac{1}{k_\infty} + \dfrac{1}{k_1[\ce{M}]}$ to determine $k_1$ and $k_\infty$.`,
          hintTex: String.raw`Compute the slope $\dfrac{\Delta\!\left(\dfrac{1}{k_{\mathrm{uni}}}\right)}{\Delta\!\left(\dfrac{1}{[\ce{M}]}\right)} = \dfrac{1}{k_1}$ and intercept $\dfrac{1}{k_\infty}$.`,
          solutionTex: String.raw`At the two bath-gas densities:
- Point 1: $\dfrac{1}{[\ce{M}]_1} = 500\;\mathrm{M^{-1}}$, $\dfrac{1}{k_{\mathrm{uni},1}} = 1.00 \times 10^4\;\mathrm{s}$.
- Point 2: $\dfrac{1}{[\ce{M}]_2} = 125\;\mathrm{M^{-1}}$, $\dfrac{1}{k_{\mathrm{uni},2}} = 5.00 \times 10^3\;\mathrm{s}$.

Slope and intercept:
$$\dfrac{1}{k_1} = \dfrac{10{,}000 - 5{,}000}{500 - 125} = \dfrac{5{,}000}{375} = 13.33\;\mathrm{M\cdot s} \implies k_1 = 7.50 \times 10^{-2}\;\mathrm{M^{-1}\cdot s^{-1}}$$
$$\dfrac{1}{k_\infty} = 5{,}000 - (13.333)(125) = 3{,}333\;\mathrm{s} \implies k_\infty = 3.00 \times 10^{-4}\;\mathrm{s^{-1}}$$`,
        },
        {
          id: 'chem-20-3-pp3',
          number: '20.3.3',
          title: String.raw`Negative-Order Oxygen Inhibition in Stratospheric Ozone Decomposition`,
          difficulty: 'Derivation',
          promptTex: String.raw`Thermal decomposition of ozone ($\ce{2 O3(g) -> 3 O2(g)}$) follows the two-step mechanism: (1) $\ce{O3 <=>[k_1][k_{-1}] O2 + O}$, (2) $\ce{O + O3 ->[k_2] 2 O2}$. Apply the steady-state approximation to atomic oxygen $[\ce{O}]$ to derive the rate law for $r = -\dfrac{1}{2}\dfrac{d[\ce{O3}]}{dt}$, and show that when $k_{-1}[\ce{O2}] \gg k_2[\ce{O3}]$, the reaction is second order in $\ce{O3}$ and order $-1$ in $\ce{O2}$.`,
          hintTex: String.raw`Be careful: $\ce{O3}$ is consumed in Step 1, regenerated in Step $-1$, and consumed again in Step 2, so $-\dfrac{d[\ce{O3}]}{dt} = k_1[\ce{O3}] - k_{-1}[\ce{O2}][\ce{O}] + k_2[\ce{O}][\ce{O3}] = 2 k_2[\ce{O}][\ce{O3}]$.`,
          solutionTex: String.raw`Steady-state balance on $[\ce{O}]$:
$$\dfrac{d[\ce{O}]}{dt} = k_1[\ce{O3}] - k_{-1}[\ce{O2}][\ce{O}] - k_2[\ce{O}][\ce{O3}] = 0 \implies [\ce{O}]_{\mathrm{ss}} = \dfrac{k_1[\ce{O3}]}{k_{-1}[\ce{O2}] + k_2[\ce{O3}]}$$
Using $k_1[\ce{O3}] - k_{-1}[\ce{O2}][\ce{O}] = k_2[\ce{O}][\ce{O3}]$ inside $-\dfrac{d[\ce{O3}]}{dt}$ gives:
$$-\dfrac{d[\ce{O3}]}{dt} = 2 k_2[\ce{O}]_{\mathrm{ss}}[\ce{O3}] \implies r = -\dfrac{1}{2}\dfrac{d[\ce{O3}]}{dt} = \dfrac{k_1 k_2[\ce{O3}]^2}{k_{-1}[\ce{O2}] + k_2[\ce{O3}]}$$
When $k_{-1}[\ce{O2}] \gg k_2[\ce{O3}]$:
$$r \approx \left(\dfrac{k_1 k_2}{k_{-1}}\right)\dfrac{[\ce{O3}]^2}{[\ce{O2}]} = k_{\mathrm{eff}}[\ce{O3}]^2[\ce{O2}]^{-1}$$
Adding $\ce{O2}$ drives Step 1 backward by Le Chatelier's principle, depleting $[\ce{O}]$ and slowing ozone decay.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Steady-State Approximation (SSA)',
          formulaTex: String.raw`\dfrac{d[\ce{I}]}{dt} = R_{\mathrm{form}}(\ce{I}) - R_{\mathrm{cons}}(\ce{I}) \approx 0`,
          conditionNote: String.raw`Valid after a brief induction period whenever reactive intermediate $\ce{I}$ remains at trace concentration.`,
        },
        {
          name: 'Lindemann-Hinshelwood Unimolecular Falloff',
          formulaTex: String.raw`k_{\mathrm{uni}} = \dfrac{k_1 k_2[\ce{M}]}{k_{-1}[\ce{M}] + k_2}, \qquad \dfrac{1}{k_{\mathrm{uni}}} = \dfrac{1}{k_\infty} + \dfrac{1}{k_1[\ce{M}]}`,
          conditionNote: String.raw`First order ($k_\infty = \dfrac{k_1 k_2}{k_{-1}}$) at high $P$; second order ($k_1[\ce{M}]$) at low $P$.`,
        },
        {
          name: 'Bodenstein-Lind Radical-Chain Rate Law',
          formulaTex: String.raw`\dfrac{d[\ce{HBr}]}{dt} = \dfrac{k_a[\ce{H2}][\ce{Br2}]^{1/2}}{1 + k_b\dfrac{[\ce{HBr}]}{[\ce{Br2}]}}`,
          conditionNote: String.raw`Fractional $\dfrac{1}{2}$ order arises from initiation-termination balance; denominator shows product inhibition.`,
        },
      ],
      commonMistakes: [
        String.raw`Leaving a reactive intermediate (such as $[\ce{N2O2}]$, $[\ce{O}]$, or $[\ce{Br^.}]$) inside the final rate law instead of eliminating it via pre-equilibrium or SSA.`,
        String.raw`Claiming that a mechanism matching the experimental rate law is "proven"; multiple distinct mechanisms can yield identical rate laws until tested by isotope labeling or intermediate trapping.`,
        String.raw`Forgetting the stoichiometric factor of $2$ in $-\dfrac{d[\ce{O3}]}{dt} = 2 k_2[\ce{O}][\ce{O3}]$ when an intermediate is both generated from and reacts with the same starting material.`,
      ],
    },
    {
      id: 'chem-20-4',
      chapterNumber: 20,
      sectionCode: '20.4',
      title: String.raw`Temperature Dependence, Collision Theory, Arrhenius Equation, and Eyring Transition-State Theory`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-6-5', 'chem-13-2', 'chem-20-2'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Extract Arrhenius activation energy $E_a$ and pre-exponential factor $A$ from $\ln k$ versus $\dfrac{1}{T}$ plots.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Gibbs-Nernst Differentials',
          context: String.raw`Link activation free energy $\Delta^\ddagger G^\circ = \Delta^\ddagger H^\circ - T\Delta^\ddagger S^\circ$ to Eyring linear plots.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply the **Arrhenius equation** ($k = A\exp\!\left(-\dfrac{E_a}{RT}\right)$) in both linearized ($\ln k$ vs. $\dfrac{1}{T}$) and two-point ratio forms, relating forward and reverse barriers via $\Delta_{\mathrm{r}} H \approx E_{a,f} - E_{a,r}$.`,
        String.raw`Interpret rate constants microscopically via **hard-sphere collision theory** ($k = P Z_{AB}\exp\!\left(-\dfrac{E_a}{RT}\right)$) and calculate liquid-phase **diffusion-controlled limits** ($k_d = \dfrac{8RT}{3\eta}$).`,
        String.raw`Apply **Eyring Transition-State Theory ($\mathrm{TST}$)** to extract $\Delta^\ddagger H^\circ$ and $\Delta^\ddagger S^\circ$ from $\ln\!\left(\dfrac{k}{T}\right)$ vs. $\dfrac{1}{T}$, diagnose associative versus dissociative transition states from the sign of $\Delta^\ddagger S^\circ$, and estimate **primary kinetic isotope effects ($\mathrm{KIE}$)** from zero-point energy differences.`,
      ],
      overviewTex: String.raw`Raising temperature by just $10\;\mathrm{K}$ near room temperature typically doubles or triples a chemical reaction rate, not because molecules collide much faster ($\bar{c} \propto T^{1/2}$ increases by only $\sim 1.7\%$), but because the Maxwell-Boltzmann tail of molecules exceeding the **activation barrier** $E_a$ grows exponentially. While the empirical **Arrhenius equation** quantifies this sensitivity, **Collision Theory** and **Eyring Transition-State Theory** reveal the molecular geometry, activation entropy $\Delta^\ddagger S^\circ$, solvent viscosity limit, and quantum zero-point energy effects hidden inside the barrier.`,
      lectureBlocks: [
        {
          id: 'chem-20-4-b1',
          heading: String.raw`1. The Arrhenius Equation, Reaction Coordinate Diagrams, and Microscopic Reversibility`,
          bodyTex: String.raw`Svante Arrhenius formulated the exponential temperature law obeyed across most elementary reactions:
$$k(T) = A\exp\!\left(-\dfrac{E_a}{RT}\right) \implies \ln k = \ln A - \dfrac{E_a}{R}\left(\dfrac{1}{T}\right)$$
where $A$ is the **pre-exponential (frequency) factor** (carrying the exact same units as $k$), $E_a$ is the **activation energy** (in $\mathrm{J\cdot mol^{-1}}$ to match $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$), and $T$ is absolute temperature in $\mathrm{K}$. Plotting $\ln k$ versus $\dfrac{1}{T}$ yields a straight line with slope $-\dfrac{E_a}{R}$ and $y$-intercept $\ln A$. Comparing two temperatures eliminates $A$:
$$\ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) = \dfrac{E_a}{R}\left(\dfrac{T_2 - T_1}{T_1 T_2}\right)$$
For an elementary reversible reaction $\ce{A <=>[k_f][k_r] B}$, microscopic reversibility requires $K = \dfrac{k_f}{k_r}$. Taking $\dfrac{d\ln K}{dT}$ and matching the van 't Hoff equation ($\dfrac{d\ln K}{dT} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{RT^2}$) with $E_a \equiv RT^2\dfrac{d\ln k}{dT}$ connects kinetics and thermodynamics directly:
$$\Delta_{\mathrm{r}} H^\circ = E_{a,f} - E_{a,r}$$
Thus an exothermic reaction ($\Delta_{\mathrm{r}} H^\circ < 0$) has a larger reverse barrier ($E_{a,r} > E_{a,f}$), whereas an endothermic reaction always has $E_{a,f} \ge \Delta_{\mathrm{r}} H^\circ$.`,
        },
        {
          id: 'chem-20-4-b2',
          heading: String.raw`2. Hard-Sphere Collision Theory and Liquid-Phase Diffusion Control`,
          bodyTex: String.raw`In gas-phase **hard-sphere collision theory**, a bimolecular encounter between $\ce{A}$ and $\ce{B}$ succeeds only if the molecules (1) collide, (2) carry kinetic energy along the line of centers exceeding threshold $E_a$, and (3) meet in a productive orientation quantified by the dimensionless **steric factor** $P \le 1$:
$$k = P\,Z_{AB}\exp\!\left(-\dfrac{E_a}{RT}\right), \qquad Z_{AB} = N_A \sigma_{AB}\sqrt{\dfrac{8 k_B T}{\pi \mu}}$$
where $\sigma_{AB} = \pi d_{AB}^2$ is the collision cross-section ($d_{AB} = r_A + r_B$), $\mu = \dfrac{m_A m_B}{m_A + m_B}$ is the reduced molecular mass, and $N_A$ is Avogadro's constant. For small molecules, $Z_{AB} \approx 10^{11}\;\mathrm{M^{-1}\cdot s^{-1}}$, while steric constraints push $P$ from $\sim 1$ (atom transfers) down to $10^{-5}$ (bulky organic additions). Note that in **harpoon reactions** ($\ce{K + Br2 -> KBr + Br}$), long-range electron jump increases the effective cross-section far beyond hard spheres, yielding $P > 1$.

In **liquid solution**, solvent molecules trap colliding pairs inside a **solvent cage**, so reactants undergo dozens of repeated encounters before diffusing apart. When the intrinsic chemical barrier is negligible ($E_a \approx 0$), the bimolecular rate reaches an upper physical ceiling dictated purely by viscous diffusion through a solvent of dynamic viscosity $\eta$ (**Smoluchowski-Stokes-Einstein limit**):
$$k_d = \dfrac{8 R T}{3 \eta}$$
In water at $298.15\;\mathrm{K}$ ($\eta = 8.90 \times 10^{-4}\;\mathrm{Pa\cdot s}$), $k_d \approx 7.4 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}}$ (converting $\mathrm{m^3\cdot mol^{-1}\cdot s^{-1}}$ to $\mathrm{M^{-1}\cdot s^{-1}}$ by multiplying by $10^3$), setting the speed limit for proton transfers, fluorescence quenching, and "catalytically perfect" enzymes.`,
        },
        {
          id: 'chem-20-4-b3',
          heading: String.raw`3. Eyring Transition-State Theory ($\mathrm{TST}$) and Primary Kinetic Isotope Effects`,
          bodyTex: String.raw`**Eyring Transition-State Theory** replaces hard spheres with a multidimensional **potential energy surface** where reactants pass over a first-order saddle point called the **activated complex** ($\ce{AB^\ddagger}$), assumed in quasi-equilibrium ($K^\ddagger$) with reactants. Evaluating the universal barrier-crossing frequency $\nu^\ddagger = \dfrac{k_B T}{h}$ ($6.21 \times 10^{12}\;\mathrm{s^{-1}}$ at $298.15\;\mathrm{K}$) yields the **Eyring-Polanyi equation**:
$$k = \kappa\,\dfrac{k_B T}{h}\,(c^\circ)^{1-m}\exp\!\left(-\dfrac{\Delta^\ddagger G^\circ}{RT}\right) = \kappa\,\dfrac{k_B T}{h}\,(c^\circ)^{1-m}\exp\!\left(\dfrac{\Delta^\ddagger S^\circ}{R}\right)\exp\!\left(-\dfrac{\Delta^\ddagger H^\circ}{RT}\right)$$
where $\kappa$ is the transmission coefficient (typically $\kappa \approx 1$), $k_B = 1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$, $h = 6.62607 \times 10^{-34}\;\mathrm{J\cdot s}$, $c^\circ = 1\;\mathrm{M}$, and $m$ is the molecularity ($m = 1$ unimolecular, $m = 2$ bimolecular). Linearizing gives the **Eyring plot**:
$$\ln\!\left(\dfrac{k}{T}\right) = \ln\!\left(\dfrac{\kappa k_B}{h}\right) + \dfrac{\Delta^\ddagger S^\circ}{R} - \dfrac{\Delta^\ddagger H^\circ}{R}\left(\dfrac{1}{T}\right)$$
The sign of **activation entropy** $\Delta^\ddagger S^\circ$ provides a razor-sharp mechanistic probe:
- **$\Delta^\ddagger S^\circ < 0$ (negative, e.g., $-50\text{ to }-150\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$):** Two independent species lose translational freedom to form a tight, ordered **associative** transition state ($\mathrm{S_N2}$, Diels-Alder cycloaddition, ligand association).
- **$\Delta^\ddagger S^\circ > 0$ (positive):** A single molecule stretches and loosens bonds toward fragmentation in a **dissociative** transition state ($\mathrm{S_N1}$ ionization, unimolecular bond cleavage).

Differentiating $\ln k$ with respect to $T$ relates Arrhenius $E_a$ directly to Eyring $\Delta^\ddagger H^\circ$:
$$E_a = \Delta^\ddagger H^\circ + RT \quad (\text{in solution or unimolecular gas}), \qquad E_a = \Delta^\ddagger H^\circ + (1 - \Delta^\ddagger n_{\mathrm{gas}})RT \quad (\text{ideal gas})$$
where $\Delta^\ddagger n_{\mathrm{gas}} = 1 - m$ is the change in moles of gas upon forming the activated complex (for example, $\Delta^\ddagger n_{\mathrm{gas}} = -1$ for a bimolecular gas reaction, giving $E_a = \Delta^\ddagger H^\circ + 2RT$).

**Primary Kinetic Isotope Effects ($\mathrm{KIE}$):** Replacing a $\ce{C-H}$ bond cleaved in the rate-determining step with heavier deuterium ($\ce{C-D}$) leaves the electronic potential curve unchanged (Born-Oppenheimer) but lowers the reactant **zero-point vibrational energy** ($\mathrm{ZPE} = \dfrac{1}{2}h\nu \propto \mu^{-1/2}$) because the stretching wavenumber scales as $\tilde{\nu}_{\ce{C-D}} \approx \dfrac{\tilde{\nu}_{\ce{C-H}}}{\sqrt{2}}$. Since the stretching mode disappears along the reaction coordinate at the transition state, $\ce{C-D}$ faces a larger barrier by $\Delta\mathrm{ZPE} = \dfrac{1}{2}N_A h c(\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}})$ (where $c$ is the speed of light and $\tilde{\nu}$ is in $\mathrm{m^{-1}}$):
$$\mathrm{KIE} = \dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx \exp\!\left(\dfrac{\Delta\mathrm{ZPE}}{RT}\right) \approx 6\text{ to }8 \quad (298\;\mathrm{K}\text{ for }\ce{C-H}\text{ cleavage})$$
Observing $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} \ge 2$ proves directly that the $\ce{C-H}$ bond breaks during the rate-determining step (values $> 10$ signal quantum mechanical hydrogen **tunneling** through the barrier).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-4-ex1',
          number: '20.4.1',
          title: String.raw`Two-Point Arrhenius $E_a$, Pre-Exponential Factor $A$, and Extrapolation`,
          promptTex: String.raw`A first-order thermal rearrangement has $k_1 = 1.50 \times 10^{-4}\;\mathrm{s^{-1}}$ at $T_1 = 298.15\;\mathrm{K}$ and triples in rate ($k_2 = 4.50 \times 10^{-4}\;\mathrm{s^{-1}}$) at $T_2 = 313.15\;\mathrm{K}$. Compute (a) the activation energy $E_a$ in $\mathrm{kJ\cdot mol^{-1}}$, (b) the pre-exponential factor $A$, and (c) the predicted rate constant at $350.0\;\mathrm{K}$.`,
          stepsNote: String.raw`Solve $\ln\!\left(\dfrac{k_2}{k_1}\right) = \dfrac{E_a}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)$ carefully in Kelvin and $\mathrm{J\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**(a) Activation Energy ($E_a$):**
$$\dfrac{1}{T_1} - \dfrac{1}{T_2} = \dfrac{1}{298.15} - \dfrac{1}{313.15} = 1.6065 \times 10^{-4}\;\mathrm{K^{-1}}$$
$$E_a = \dfrac{R\ln(3.00)}{1.6065 \times 10^{-4}\;\mathrm{K^{-1}}} = \dfrac{(8.3145)(1.0986)}{1.6065 \times 10^{-4}} = 5.686 \times 10^4\;\mathrm{J\cdot mol^{-1}} = 56.9\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Pre-Exponential Factor ($A$):**
$$A = k_1\exp\!\left(\dfrac{E_a}{RT_1}\right) = (1.50 \times 10^{-4})\exp\!\left(\dfrac{56{,}860}{(8.3145)(298.15)}\right) = (1.50 \times 10^{-4})e^{22.937} = 1.37 \times 10^6\;\mathrm{s^{-1}}$$

**(c) Extrapolation to $T_3 = 350.0\;\mathrm{K}$:**
$$k(350.0\;\mathrm{K}) = (1.370 \times 10^6)\exp\!\left(-\dfrac{56{,}860}{(8.3145)(350.0)}\right) = (1.370 \times 10^6)e^{-19.539} = 4.48 \times 10^{-3}\;\mathrm{s^{-1}}$$`,
        },
        {
          id: 'chem-20-4-ex2',
          number: '20.4.2',
          title: String.raw`Eyring Transition-State Parameters ($\Delta^\ddagger H^\circ$, $\Delta^\ddagger S^\circ$) and Mechanism Diagnosis`,
          promptTex: String.raw`A bimolecular substitution reaction in solution exhibits $k = 2.50 \times 10^{-3}\;\mathrm{M^{-1}\cdot s^{-1}}$ at $298.15\;\mathrm{K}$ and $k = 4.80 \times 10^{-2}\;\mathrm{M^{-1}\cdot s^{-1}}$ at $328.15\;\mathrm{K}$ (assume $\kappa = 1$). Calculate $\Delta^\ddagger H^\circ$, $\Delta^\ddagger G^\circ(298.15\;\mathrm{K})$, and $\Delta^\ddagger S^\circ$, and state whether the transition state is associative or dissociative.`,
          stepsNote: String.raw`Use the Eyring ratio $\ln\!\left(\dfrac{k_2 T_1}{k_1 T_2}\right) = \dfrac{\Delta^\ddagger H^\circ}{R}\left(\dfrac{1}{T_1} - \dfrac{1}{T_2}\right)$ to find $\Delta^\ddagger H^\circ$ first.`,
          solutionTex: String.raw`**Enthalpy of Activation ($\Delta^\ddagger H^\circ$):**
$$\dfrac{k_2 T_1}{k_1 T_2} = \dfrac{(4.80 \times 10^{-2})(298.15)}{(2.50 \times 10^{-3})(328.15)} = 17.445, \qquad \dfrac{1}{298.15} - \dfrac{1}{328.15} = 3.0662 \times 10^{-4}\;\mathrm{K^{-1}}$$
$$\Delta^\ddagger H^\circ = \dfrac{(8.3145)\ln(17.445)}{3.0662 \times 10^{-4}} = \dfrac{(8.3145)(2.8591)}{3.0662 \times 10^{-4}} = 77.5\;\mathrm{kJ\cdot mol^{-1}}$$

**Gibbs Energy and Entropy of Activation at $298.15\;\mathrm{K}$:**
With $\dfrac{k_B T}{h} = \dfrac{(1.38065 \times 10^{-23})(298.15)}{6.62607 \times 10^{-34}} = 6.212 \times 10^{12}\;\mathrm{s^{-1}}$:
$$\Delta^\ddagger G^\circ = -RT\ln\!\left(\dfrac{k h}{k_B T}\right) = -(8.3145)(298.15)\ln\!\left(\dfrac{2.50 \times 10^{-3}}{6.212 \times 10^{12}}\right) = +87.9\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta^\ddagger S^\circ = \dfrac{\Delta^\ddagger H^\circ - \Delta^\ddagger G^\circ}{T} = \dfrac{77{,}520 - 87{,}880}{298.15} = -34.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
The negative activation entropy ($\Delta^\ddagger S^\circ < 0$) confirms an **associative** transition state in which two reactants come together with loss of translational and rotational freedom.`,
        },
        {
          id: 'chem-20-4-ex3',
          number: '20.4.3',
          title: String.raw`Aqueous Diffusion Speed Limit and Primary $\ce{C-H}/\ce{C-D}$ Kinetic Isotope Effect`,
          promptTex: String.raw`(a) Estimate the Smoluchowski diffusion-controlled bimolecular rate constant $k_d$ (in $\mathrm{M^{-1}\cdot s^{-1}}$) for neutral reactants in water at $298.15\;\mathrm{K}$ ($\eta = 8.90 \times 10^{-4}\;\mathrm{Pa\cdot s}$). (b) Estimate the maximum semiclassical primary kinetic isotope effect $\dfrac{k_{\ce{H}}}{k_{\ce{D}}}$ at $298.15\;\mathrm{K}$ for cleavage of an aliphatic $\ce{C-H}$ bond ($\tilde{\nu}_{\ce{C-H}} = 3000\;\mathrm{cm^{-1}}$ vs. $\tilde{\nu}_{\ce{C-D}} = 2121\;\mathrm{cm^{-1}}$).`,
          stepsNote: String.raw`In (a), remember $1\;\mathrm{m^3\cdot mol^{-1}\cdot s^{-1}} = 10^3\;\mathrm{M^{-1}\cdot s^{-1}}$; in (b), convert $\mathrm{cm^{-1}}$ to $\mathrm{m^{-1}}$ by multiplying by $100$.`,
          solutionTex: String.raw`**(a) Diffusion-Controlled Rate Limit in Water:**
$$k_d = \dfrac{8 R T}{3 \eta} = \dfrac{8(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})}{3(8.90 \times 10^{-4}\;\mathrm{Pa\cdot s})} = 7.43 \times 10^6\;\mathrm{m^3\cdot mol^{-1}\cdot s^{-1}}$$
Multiplying by $10^3\;\mathrm{L\cdot m^{-3}}$ converts to molar units:
$$k_d = 7.43 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}}$$

**(b) Semiclassical Primary Kinetic Isotope Effect:**
$$\Delta\mathrm{ZPE} = \dfrac{1}{2}N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}}) = \dfrac{1}{2}(6.0221 \times 10^{23})(6.6261 \times 10^{-34})(2.9979 \times 10^8)(879 \times 10^2) = 5.26\;\mathrm{kJ\cdot mol^{-1}}$$
$$\dfrac{k_{\ce{H}}}{k_{\ce{D}}} = \exp\!\left(\dfrac{\Delta\mathrm{ZPE}}{RT}\right) = \exp\!\left(\dfrac{5{,}260}{(8.3145)(298.15)}\right) = e^{2.122} = 8.3$$
Thus breaking a $\ce{C-H}$ bond in the slow step proceeds up to $\sim 8$ times faster than breaking the corresponding $\ce{C-D}$ bond at room temperature.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-4-pp1',
          number: '20.4.1',
          title: String.raw`Exponential Rate Enhancement from Lowering $E_a$`,
          difficulty: 'Foundational',
          promptTex: String.raw`A catalyst lowers a reaction's activation energy from $85.0\;\mathrm{kJ\cdot mol^{-1}}$ to $55.0\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$ while leaving the pre-exponential factor $A$ unchanged. By what factor does $k$ increase?`,
          hintTex: String.raw`Evaluate $\dfrac{k_{\mathrm{cat}}}{k_{\mathrm{uncat}}} = \exp\!\left(\dfrac{E_{a,\mathrm{uncat}} - E_{a,\mathrm{cat}}}{RT}\right)$ with $\Delta E_a$ in $\mathrm{J\cdot mol^{-1}}$.`,
          solutionTex: String.raw`$$\dfrac{k_{\mathrm{cat}}}{k_{\mathrm{uncat}}} = \exp\!\left(\dfrac{30{,}000\;\mathrm{J\cdot mol^{-1}}}{(8.3145)(298.15)}\right) = e^{12.102} = 1.80 \times 10^5$$
Every $5.7\;\mathrm{kJ\cdot mol^{-1}}$ drop in barrier accelerates a reaction by roughly one order of magnitude ($10\times$) at $25^\circ\mathrm{C}$.`,
        },
        {
          id: 'chem-20-4-pp2',
          number: '20.4.2',
          title: String.raw`Computing $\Delta^\ddagger G^\circ$, $\Delta^\ddagger S^\circ$, and $E_a$ at $300.0\;\mathrm{K}$`,
          difficulty: 'Standard',
          promptTex: String.raw`A unimolecular rearrangement in solution has $k = 1.20 \times 10^{-2}\;\mathrm{s^{-1}}$ and $\Delta^\ddagger H^\circ = 72.0\;\mathrm{kJ\cdot mol^{-1}}$ at $T = 300.0\;\mathrm{K}$ ($\kappa = 1$). Calculate $\Delta^\ddagger G^\circ$, $\Delta^\ddagger S^\circ$, and the Arrhenius activation energy $E_a$.`,
          hintTex: String.raw`Use $k = \dfrac{k_B T}{h}\exp\!\left(-\dfrac{\Delta^\ddagger G^\circ}{RT}\right)$ and $E_a = \Delta^\ddagger H^\circ + RT$.`,
          solutionTex: String.raw`At $300.0\;\mathrm{K}$, $\dfrac{k_B T}{h} = 6.251 \times 10^{12}\;\mathrm{s^{-1}}$:
$$\Delta^\ddagger G^\circ = -(8.3145)(300.0)\ln\!\left(\dfrac{1.20 \times 10^{-2}}{6.251 \times 10^{12}}\right) = +84.5\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta^\ddagger S^\circ = \dfrac{72{,}000 - 84{,}530}{300.0} = -41.8\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$E_a = \Delta^\ddagger H^\circ + RT = 72.0 + \dfrac{(8.3145)(300.0)}{1000} = 74.5\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-20-4-pp3',
          number: '20.4.3',
          title: String.raw`Deriving $E_a = \Delta^\ddagger H^\circ + RT$ from the Eyring Equation`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using the formal definition $E_a \equiv RT^2\dfrac{d\ln k}{dT}$ and the solution-phase Eyring equation $k = \kappa\dfrac{k_B T}{h}\exp\!\left(\dfrac{\Delta^\ddagger S^\circ}{R}\right)\exp\!\left(-\dfrac{\Delta^\ddagger H^\circ}{RT}\right)$ (with temperature-independent $\Delta^\ddagger H^\circ$ and $\Delta^\ddagger S^\circ$), prove that $E_a = \Delta^\ddagger H^\circ + RT$ and express the Arrhenius pre-exponential factor $A$ in terms of $\Delta^\ddagger S^\circ$.`,
          hintTex: String.raw`Take $\ln k$ first, differentiate term-by-term with respect to $T$, and match $k = A\exp\!\left(-\dfrac{E_a}{RT}\right)$.`,
          solutionTex: String.raw`Taking the natural logarithm of the Eyring equation:
$$\ln k = \ln\!\left(\dfrac{\kappa k_B}{h}\right) + \ln T + \dfrac{\Delta^\ddagger S^\circ}{R} - \dfrac{\Delta^\ddagger H^\circ}{RT}$$
Differentiating with respect to $T$:
$$\dfrac{d\ln k}{dT} = \dfrac{1}{T} + \dfrac{\Delta^\ddagger H^\circ}{RT^2} \implies E_a = RT^2\dfrac{d\ln k}{dT} = \Delta^\ddagger H^\circ + RT$$
Substituting $\Delta^\ddagger H^\circ = E_a - RT$ back into the Eyring equation pulls out a factor of $e^{+1}$:
$$k = \left[e\,\kappa\dfrac{k_B T}{h}\exp\!\left(\dfrac{\Delta^\ddagger S^\circ}{R}\right)\right]\exp\!\left(-\dfrac{E_a}{RT}\right) \implies A = e\,\kappa\dfrac{k_B T}{h}\exp\!\left(\dfrac{\Delta^\ddagger S^\circ}{R}\right)$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Arrhenius Equation (Exponential and Two-Point)',
          formulaTex: String.raw`k = A\exp\!\left(-\dfrac{E_a}{RT}\right), \qquad \ln\!\left(\dfrac{k_2}{k_1}\right) = -\dfrac{E_a}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: String.raw`Always express $E_a$ in $\mathrm{J\cdot mol^{-1}}$ and $T$ in $\mathrm{K}$ to match $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
        },
        {
          name: 'Eyring-Polanyi Transition-State Equation',
          formulaTex: String.raw`k = \kappa\dfrac{k_B T}{h}\,(c^\circ)^{1-m}\exp\!\left(\dfrac{\Delta^\ddagger S^\circ}{R}\right)\exp\!\left(-\dfrac{\Delta^\ddagger H^\circ}{RT}\right)`,
          conditionNote: String.raw`In solution, $E_a = \Delta^\ddagger H^\circ + RT$; $\Delta^\ddagger S^\circ < 0$ signals an associative transition state.`,
        },
        {
          name: 'Smoluchowski Diffusion Limit and Primary KIE',
          formulaTex: String.raw`k_d = \dfrac{8 R T}{3 \eta}, \qquad \dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx \exp\!\left(\dfrac{\Delta\mathrm{ZPE}}{RT}\right)`,
          conditionNote: String.raw`In water at $298.15\;\mathrm{K}$, $k_d \approx 7.4 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}}$; $\mathrm{KIE} \ge 2$ confirms bond cleavage in the RDS.`,
        },
      ],
      commonMistakes: [
        String.raw`Plugging $E_a$ in $\mathrm{kJ\cdot mol^{-1}}$ directly into $\dfrac{E_a}{RT}$ with $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, creating a $1000$-fold error in the exponent.`,
        String.raw`Substituting Celsius temperatures into $\dfrac{1}{T_2} - \dfrac{1}{T_1}$ instead of Kelvin temperatures.`,
        String.raw`Confusing the activation energy $E_a$ with the reaction enthalpy $\Delta_{\mathrm{r}} H^\circ$; $E_a$ is the barrier height to the transition state, whereas $\Delta_{\mathrm{r}} H^\circ = E_{a,f} - E_{a,r}$ is the net thermodynamic energy change.`,
      ],
    },
    {
      id: 'chem-20-5',
      chapterNumber: 20,
      sectionCode: '20.5',
      title: String.raw`Enzyme Kinetics, Michaelis-Menten Saturation, Reversible Inhibition, and Allosteric Cooperativity`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-20-3', 'chem-20-4'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Inspect hyperbolic saturation kinetics transitioning from first-order at low $[\ce{S}]$ to zero-order $V_{\max}$ at high $[\ce{S}]$.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive the **Michaelis-Menten equation** $v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}$ via the Briggs-Haldane steady-state approximation and interpret **turnover number** ($k_{\mathrm{cat}}$) and **catalytic efficiency** ($\dfrac{k_{\mathrm{cat}}}{K_M}$).`,
        String.raw`Distinguish **competitive**, **uncompetitive**, and **mixed/noncompetitive** reversible inhibition using **Lineweaver-Burk** double-reciprocal plots and quantify inhibitor potency via $K_I$ and $\mathrm{IC}_{50}$.`,
        String.raw`Analyze **sigmoidal allosteric cooperativity** using the **Hill equation** and Hill coefficient $n_H$, contrasting switch-like cooperative response ($n_H > 1$) with hyperbolic Michaelis-Menten behavior ($n_H = 1$).`,
      ],
      overviewTex: String.raw`Enzymes are biological protein (or RNA) catalysts that accelerate biochemical reactions by factors of $10^6$ to $10^{17}$ with exquisite substrate specificity under mild physiological conditions. Because active sites are finite in number, enzymatic initial velocities saturate hyperbolically at high substrate concentration (**Michaelis-Menten kinetics**), respond selectively to small-molecule **inhibitors** (the basis of most clinical pharmaceuticals), and achieve ultrasensitive metabolic switching through **allosteric cooperativity**.`,
      lectureBlocks: [
        {
          id: 'chem-20-5-b1',
          heading: String.raw`1. Briggs-Haldane Derivation of Michaelis-Menten Kinetics and Catalytic Perfection`,
          bodyTex: String.raw`In the minimal single-substrate enzymatic mechanism, free enzyme $\ce{E}$ binds substrate $\ce{S}$ reversibly to form the Michaelis complex $\ce{ES}$, which then undergoes chemical turnover to product $\ce{P}$:
$$\ce{E + S <=>[k_1][k_{-1}] ES ->[k_{\mathrm{cat}}] E + P}$$
During initial-rate measurements ($[\ce{P}] \approx 0$ and $[\ce{S}] \gg [\ce{E}]_{\mathrm{tot}}$), applying the **Briggs-Haldane steady-state approximation** to $[\ce{ES}]$ gives $k_1[\ce{E}][\ce{S}] = (k_{-1} + k_{\mathrm{cat}})[\ce{ES}]$. Substituting enzyme conservation $[\ce{E}] = [\ce{E}]_{\mathrm{tot}} - [\ce{ES}]$ and defining the **Michaelis constant** $K_M \equiv \dfrac{k_{-1} + k_{\mathrm{cat}}}{k_1}$ yields $[\ce{ES}] = \dfrac{[\ce{E}]_{\mathrm{tot}}[\ce{S}]}{K_M + [\ce{S}]}$, and therefore the **Michaelis-Menten rate law**:
$$v_0 = k_{\mathrm{cat}}[\ce{ES}] = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}, \qquad V_{\max} = k_{\mathrm{cat}}[\ce{E}]_{\mathrm{tot}}$$
Three physical regimes and two fundamental constants characterize every enzyme:
- **First-Order Regime ($[\ce{S}] \ll K_M$):** $v_0 \approx \left(\dfrac{k_{\mathrm{cat}}}{K_M}\right)[\ce{E}]_{\mathrm{tot}}[\ce{S}]$, where the ratio $\dfrac{k_{\mathrm{cat}}}{K_M}$ (in $\mathrm{M^{-1}\cdot s^{-1}}$) is the **specificity constant (catalytic efficiency)**. Because $\dfrac{k_{\mathrm{cat}}}{K_M} = \dfrac{k_1 k_{\mathrm{cat}}}{k_{-1} + k_{\mathrm{cat}}} \le k_1$, no enzyme can surpass the aqueous diffusion limit $k_d \approx 10^8\text{ to }10^9\;\mathrm{M^{-1}\cdot s^{-1}}$. Enzymes operating near this ceiling (carbonic anhydrase, acetylcholinesterase, triosephosphate isomerase) are called **catalytically perfect**.
- **Half-Saturation ($[\ce{S}] = K_M$):** $v_0 = \dfrac{1}{2}V_{\max}$ identically (note $K_M$ equals the true dissociation constant $K_d = \dfrac{k_{-1}}{k_1}$ only when $k_{-1} \gg k_{\mathrm{cat}}$).
- **Zero-Order Saturation ($[\ce{S}] \gg K_M$):** Every active site is occupied ($[\ce{ES}] \approx [\ce{E}]_{\mathrm{tot}}$), so $v_0 \to V_{\max}$ and the **turnover number** $k_{\mathrm{cat}} = \dfrac{V_{\max}}{[\ce{E}]_{\mathrm{tot}}}$ ($\mathrm{s^{-1}}$) equals the maximum substrate molecules converted per active site per second.`,
        },
        {
          id: 'chem-20-5-b2',
          heading: String.raw`2. Lineweaver-Burk Linearization and Reversible Enzyme Inhibition`,
          bodyTex: String.raw`Taking the reciprocal of the Michaelis-Menten equation produces the **Lineweaver-Burk (double-reciprocal) plot**:
$$\dfrac{1}{v_0} = \left(\dfrac{K_M}{V_{\max}}\right)\dfrac{1}{[\ce{S}]} + \dfrac{1}{V_{\max}}$$
which is linear in $\dfrac{1}{[\ce{S}]}$ with slope $\dfrac{K_M}{V_{\max}}$, $y$-intercept $\dfrac{1}{V_{\max}}$, and $x$-intercept $-\dfrac{1}{K_M}$ (while nonlinear regression is preferred for precision parameter fitting because reciprocal plots overweight noisy low-$[\ce{S}]$ points, Lineweaver-Burk plots remain the classic visual fingerprint for inhibition mechanisms).

A reversible inhibitor $\ce{I}$ can bind free enzyme $\ce{E}$ (dissociation constant $K_I = \dfrac{[\ce{E}][\ce{I}]}{[\ce{EI}]}$, factor $\alpha = 1 + \dfrac{[\ce{I}]}{K_I}$), the enzyme-substrate complex $\ce{ES}$ (dissociation constant $K_I' = \dfrac{[\ce{ES}][\ce{I}]}{[\ce{ESI}]}$, factor $\alpha' = 1 + \dfrac{[\ce{I}]}{K_I'}$), or both, yielding the unified inhibition law:
$$v_0 = \dfrac{V_{\max}[\ce{S}]}{\alpha K_M + \alpha'[\ce{S}]} = \dfrac{\left(\dfrac{V_{\max}}{\alpha'}\right)[\ce{S}]}{\left(\dfrac{\alpha}{\alpha'}K_M\right) + [\ce{S}]}$$

$$\begin{array}{lllll}
\hline
\textbf{Inhibition Type} & \textbf{Binds To} & K_{M,\mathrm{app}} & V_{\max,\mathrm{app}} & \textbf{Lineweaver-Burk Signature} \\
\hline
\text{Competitive} & \ce{E}\text{ only} & \alpha K_M\;\text{(increases)} & V_{\max}\;\text{(unchanged)} & \text{Intersect on }y\text{-axis} \\[6pt]
\text{Uncompetitive} & \ce{ES}\text{ only} & \dfrac{K_M}{\alpha'}\;\text{(decreases)} & \dfrac{V_{\max}}{\alpha'}\;\text{(decreases)} & \text{Parallel lines} \\[8pt]
\text{Pure Noncompetitive} & \ce{E}\text{ and }\ce{ES}\;(\alpha = \alpha') & K_M\;\text{(unchanged)} & \dfrac{V_{\max}}{\alpha}\;\text{(decreases)} & \text{Intersect on }x\text{-axis} \\[8pt]
\text{Mixed} & \ce{E}\text{ and }\ce{ES}\;(\alpha \neq \alpha') & \dfrac{\alpha}{\alpha'}K_M & \dfrac{V_{\max}}{\alpha'} & \text{Intersect left of }y\text{-axis} \\
\hline
\end{array}$$

Notice that **competitive inhibition** can always be overcome by flooding the active site with excess substrate ($[\ce{S}] \to \infty \implies v_0 \to V_{\max}$), whereas **uncompetitive** and **noncompetitive** inhibition permanently depress $V_{\max,\mathrm{app}}$ because inhibitor still binds $\ce{ES}$.`,
        },
        {
          id: 'chem-20-5-b3',
          heading: String.raw`3. Allosteric Cooperativity and the Hill Equation`,
          bodyTex: String.raw`Multi-subunit regulatory enzymes (such as aspartate transcarbamoylase and phosphofructokinase) and cooperative binding proteins (such as hemoglobin) exhibit **sigmoidal** rather than hyperbolic $v_0$-versus-$[\ce{S}]$ curves because substrate binding at one subunit induces a conformational shift from a low-affinity **tense ($T$)** state to a high-affinity **relaxed ($R$)** state in neighboring subunits. Cooperative kinetics is modeled empirically by the **Hill equation**:
$$\dfrac{v_0}{V_{\max}} = \dfrac{[\ce{S}]^{n_H}}{K_{0.5}^{n_H} + [\ce{S}]^{n_H}} \implies \log_{10}\!\left(\dfrac{v_0}{V_{\max} - v_0}\right) = n_H\log_{10}[\ce{S}] - n_H\log_{10} K_{0.5}$$
where $K_{0.5}$ is the substrate concentration at half-maximal velocity ($v_0 = \dfrac{1}{2}V_{\max}$) and $n_H$ is the **Hill coefficient**:
- **$n_H = 1$:** Non-cooperative hyperbolic Michaelis-Menten kinetics ($K_{0.5} = K_M$). Driving velocity from $10\%$ to $90\%$ of $V_{\max}$ requires an $81$-fold jump in substrate ($\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = 81$).
- **$n_H > 1$ (Positive Cooperativity):** Sigmoidal switch-like behavior. The $10\%$-to-$90\%$ transition window compresses markedly to $\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = 81^{1/n_H}$ (only $3.0$-fold for $n_H = 4$), allowing cells to regulate metabolic pathways sharply with small concentration fluctuations.
- **$n_H < 1$ (Negative Cooperativity):** Binding the first substrate weakens affinity for subsequent molecules, widening the dynamic response range beyond $81$-fold.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-5-ex1',
          number: '20.5.1',
          title: String.raw`Determining $k_{\mathrm{cat}}$, Catalytic Efficiency $\dfrac{k_{\mathrm{cat}}}{K_M}$, and Substrate Velocities`,
          promptTex: String.raw`An enzyme assayed at $[\ce{E}]_{\mathrm{tot}} = 2.00 \times 10^{-8}\;\mathrm{M}$ obeys Michaelis-Menten kinetics with $V_{\max} = 1.60 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}$ and $K_M = 4.00 \times 10^{-5}\;\mathrm{M}$. (a) Calculate the turnover number $k_{\mathrm{cat}}$ and catalytic efficiency $\dfrac{k_{\mathrm{cat}}}{K_M}$. (b) Compute the initial velocity $v_0$ at $[\ce{S}] = 1.00 \times 10^{-5}\;\mathrm{M}$ and at $[\ce{S}] = 4.00 \times 10^{-4}\;\mathrm{M}$.`,
          stepsNote: String.raw`Use $k_{\mathrm{cat}} = \dfrac{V_{\max}}{[\ce{E}]_{\mathrm{tot}}}$ and substitute into $v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}$.`,
          solutionTex: String.raw`**(a) Turnover Number and Catalytic Efficiency:**
$$k_{\mathrm{cat}} = \dfrac{V_{\max}}{[\ce{E}]_{\mathrm{tot}}} = \dfrac{1.60 \times 10^{-4}\;\mathrm{M\cdot s^{-1}}}{2.00 \times 10^{-8}\;\mathrm{M}} = 8.00 \times 10^3\;\mathrm{s^{-1}}$$
$$\dfrac{k_{\mathrm{cat}}}{K_M} = \dfrac{8.00 \times 10^3\;\mathrm{s^{-1}}}{4.00 \times 10^{-5}\;\mathrm{M}} = 2.00 \times 10^8\;\mathrm{M^{-1}\cdot s^{-1}}$$
This enzyme approaches the aqueous diffusion limit ($10^8\text{ to }10^9\;\mathrm{M^{-1}\cdot s^{-1}}$), placing it near catalytic perfection.

**(b) Initial Velocities:**
- At $[\ce{S}] = 1.00 \times 10^{-5}\;\mathrm{M}$ ($0.25\,K_M$):
$$v_0 = \dfrac{(1.60 \times 10^{-4})(1.00 \times 10^{-5})}{4.00 \times 10^{-5} + 1.00 \times 10^{-5}} = 3.20 \times 10^{-5}\;\mathrm{M\cdot s^{-1}} \;\;(20.0\%\text{ of }V_{\max})$$
- At $[\ce{S}] = 4.00 \times 10^{-4}\;\mathrm{M}$ ($10\,K_M$):
$$v_0 = \dfrac{(1.60 \times 10^{-4})(4.00 \times 10^{-4})}{4.00 \times 10^{-5} + 4.00 \times 10^{-4}} = 1.45 \times 10^{-4}\;\mathrm{M\cdot s^{-1}} \;\;(90.9\%\text{ of }V_{\max})$$`,
        },
        {
          id: 'chem-20-5-ex2',
          number: '20.5.2',
          title: String.raw`Diagnosing Competitive Inhibition and Computing $K_I$`,
          promptTex: String.raw`In the absence of inhibitor, an enzyme displays $K_M = 2.00\;\mathrm{mM}$ and $V_{\max} = 120\;\mathrm{\mu M\cdot s^{-1}}$. Upon adding $[\ce{I}] = 5.00\;\mathrm{\mu M}$ of a drug candidate, the apparent parameters become $K_{M,\mathrm{app}} = 6.00\;\mathrm{mM}$ and $V_{\max,\mathrm{app}} = 120\;\mathrm{\mu M\cdot s^{-1}}$. (a) Identify the inhibition type and calculate $K_I$. (b) Compare the uninhibited and inhibited rates at $[\ce{S}] = 2.00\;\mathrm{mM}$.`,
          stepsNote: String.raw`Because $V_{\max}$ is unchanged while $K_{M,\mathrm{app}}$ triples, use $\alpha = \dfrac{K_{M,\mathrm{app}}}{K_M} = 1 + \dfrac{[\ce{I}]}{K_I}$.`,
          solutionTex: String.raw`**(a) Inhibition Mode and $K_I$:**
Unchanged $V_{\max}$ paired with increased $K_{M,\mathrm{app}}$ uniquely diagnoses **competitive inhibition**:
$$\alpha = \dfrac{K_{M,\mathrm{app}}}{K_M} = \dfrac{6.00\;\mathrm{mM}}{2.00\;\mathrm{mM}} = 3.00 = 1 + \dfrac{[\ce{I}]}{K_I}$$
$$K_I = \dfrac{[\ce{I}]}{\alpha - 1} = \dfrac{5.00\;\mathrm{\mu M}}{3.00 - 1} = 2.50\;\mathrm{\mu M}$$

**(b) Rate Comparison at $[\ce{S}] = 2.00\;\mathrm{mM}$:**
- Uninhibited ($[\ce{S}] = K_M$): $v_0 = \dfrac{(120)(2.00)}{2.00 + 2.00} = 60.0\;\mathrm{\mu M\cdot s^{-1}}$.
- Inhibited: $v_{0,\mathrm{inh}} = \dfrac{(120)(2.00)}{6.00 + 2.00} = 30.0\;\mathrm{\mu M\cdot s^{-1}}$ (a $50.0\%$ rate reduction).`,
        },
        {
          id: 'chem-20-5-ex3',
          number: '20.5.3',
          title: String.raw`Hill Equation Cooperativity and Switch Sensitivity`,
          promptTex: String.raw`A tetrameric allosteric enzyme obeys the Hill equation with $K_{0.5} = 4.00\;\mathrm{mM}$ and Hill coefficient $n_H = 3.0$. (a) Compute the fractional velocity $\dfrac{v_0}{V_{\max}}$ at $[\ce{S}] = 2.00\;\mathrm{mM}$ and $[\ce{S}] = 8.00\;\mathrm{mM}$. (b) Calculate the substrate ratio $\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}}$ needed to switch the enzyme from $10\%$ to $90\%$ of $V_{\max}$ and compare with a non-cooperative enzyme ($n_H = 1$).`,
          stepsNote: String.raw`Evaluate $Y = \dfrac{[\ce{S}]^{n_H}}{K_{0.5}^{n_H} + [\ce{S}]^{n_H}}$ and note that $\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = 81^{1/n_H}$.`,
          solutionTex: String.raw`**(a) Fractional Velocities:**
- At $[\ce{S}] = 2.00\;\mathrm{mM}$:
$$\dfrac{v_0}{V_{\max}} = \dfrac{(2.00)^3}{(4.00)^3 + (2.00)^3} = \dfrac{8.00}{64.0 + 8.00} = 0.111\;\;(11.1\%)$$
- At $[\ce{S}] = 8.00\;\mathrm{mM}$:
$$\dfrac{v_0}{V_{\max}} = \dfrac{(8.00)^3}{(4.00)^3 + (8.00)^3} = \dfrac{512}{64.0 + 512} = 0.889\;\;(88.9\%)$$
Just a $4$-fold substrate increase drives the enzyme from $11.1\%$ to $88.9\%$ of full activity.

**(b) $10\%$-to-$90\%$ Switching Ratio:**
Setting $\dfrac{v_0}{V_{\max}} = 0.90$ gives $\dfrac{[\ce{S}]_{0.90}^{n_H}}{K_{0.5}^{n_H}} = 9$, while $0.10$ gives $\dfrac{1}{9}$, so:
$$\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = (81)^{1/3} = 4.33$$
This is nearly $19$ times sharper than the $81$-fold swing required by a non-cooperative Michaelis-Menten enzyme ($n_H = 1$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-5-pp1',
          number: '20.5.1',
          title: String.raw`Proving the $81$-Fold Substrate Window of Hyperbolic Kinetics`,
          difficulty: 'Foundational',
          promptTex: String.raw`For any non-cooperative Michaelis-Menten enzyme ($v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}$), express $[\ce{S}]_{0.10}$ (where $v_0 = 0.10\,V_{\max}$) and $[\ce{S}]_{0.90}$ (where $v_0 = 0.90\,V_{\max}$) in terms of $K_M$, and show that $\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = 81$.`,
          hintTex: String.raw`Solve $\dfrac{[\ce{S}]}{K_M + [\ce{S}]} = f$ to obtain $[\ce{S}] = \dfrac{f}{1 - f}K_M$.`,
          solutionTex: String.raw`Inverting $\dfrac{[\ce{S}]}{K_M + [\ce{S}]} = f$ gives $[\ce{S}]_f = \dfrac{f}{1 - f}K_M$:
$$[\ce{S}]_{0.10} = \dfrac{0.10}{0.90}K_M = \dfrac{1}{9}K_M, \qquad [\ce{S}]_{0.90} = \dfrac{0.90}{0.10}K_M = 9 K_M$$
$$\dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = \dfrac{9 K_M}{\dfrac{1}{9}K_M} = 81$$`,
        },
        {
          id: 'chem-20-5-pp2',
          number: '20.5.2',
          title: String.raw`Computing $\mathrm{IC}_{50}$ for a Competitive Drug Inhibitor (Cheng-Prusoff Relation)`,
          difficulty: 'Standard',
          promptTex: String.raw`A competitive inhibitor has $K_I = 10.0\;\mathrm{\mu M}$ against an enzyme with $K_M = 50.0\;\mathrm{\mu M}$. If the assay is run at $[\ce{S}] = 100.0\;\mathrm{\mu M}$, calculate the inhibitor concentration $\mathrm{IC}_{50}$ required to reduce the initial velocity $v_0$ to exactly $50\%$ of its uninhibited value.`,
          hintTex: String.raw`Set $\dfrac{v_{0,\mathrm{inh}}}{v_{0,\mathrm{uninh}}} = \dfrac{K_M + [\ce{S}]}{\alpha K_M + [\ce{S}]} = \dfrac{1}{2}$ and solve for $[\ce{I}] = \mathrm{IC}_{50}$.`,
          solutionTex: String.raw`Setting $\dfrac{K_M + [\ce{S}]}{\alpha K_M + [\ce{S}]} = \dfrac{1}{2}$ gives $\alpha K_M + [\ce{S}] = 2 K_M + 2[\ce{S}]$, so $(\alpha - 1)K_M = K_M + [\ce{S}]$. Since $\alpha - 1 = \dfrac{\mathrm{IC}_{50}}{K_I}$, we recover the **Cheng-Prusoff equation**:
$$\mathrm{IC}_{50} = K_I\left(1 + \dfrac{[\ce{S}]}{K_M}\right) = (10.0\;\mathrm{\mu M})\left(1 + \dfrac{100.0}{50.0}\right) = 30.0\;\mathrm{\mu M}$$`,
        },
        {
          id: 'chem-20-5-pp3',
          number: '20.5.3',
          title: String.raw`Deriving the Competitive Inhibition Rate Law from Enzyme Mass Balance`,
          difficulty: 'Derivation',
          promptTex: String.raw`For competitive inhibition ($\ce{E + S <=>[k_1][k_{-1}] ES ->[k_{\mathrm{cat}}] E + P}$ coupled with dead-end binding $\ce{E + I <=> EI}$, $K_I = \dfrac{[\ce{E}][\ce{I}]}{[\ce{EI}]}$), combine the steady-state condition for $[\ce{ES}]$ with total enzyme conservation $[\ce{E}]_{\mathrm{tot}} = [\ce{E}] + [\ce{ES}] + [\ce{EI}]$ to prove $v_0 = \dfrac{V_{\max}[\ce{S}]}{\alpha K_M + [\ce{S}]}$ where $\alpha = 1 + \dfrac{[\ce{I}]}{K_I}$.`,
          hintTex: String.raw`Express both $[\ce{E}] = \dfrac{K_M[\ce{ES}]}{[\ce{S}]}$ and $[\ce{EI}] = \dfrac{[\ce{I}]}{K_I}[\ce{E}]$ in terms of $[\ce{ES}]$.`,
          solutionTex: String.raw`From SSA on $[\ce{ES}]$, $[\ce{E}] = \dfrac{K_M}{[\ce{S}]}[\ce{ES}]$. From inhibitor equilibrium, $[\ce{EI}] = \dfrac{[\ce{I}]}{K_I}[\ce{E}]$. Substituting both into enzyme mass balance:
$$[\ce{E}]_{\mathrm{tot}} = [\ce{E}]\left(1 + \dfrac{[\ce{I}]}{K_I}\right) + [\ce{ES}] = \left(\dfrac{\alpha K_M}{[\ce{S}]} + 1\right)[\ce{ES}] = \dfrac{\alpha K_M + [\ce{S}]}{[\ce{S}]}[\ce{ES}]$$
Solving for $[\ce{ES}]$ and multiplying by $k_{\mathrm{cat}}$ (with $V_{\max} = k_{\mathrm{cat}}[\ce{E}]_{\mathrm{tot}}$) yields:
$$v_0 = k_{\mathrm{cat}}[\ce{ES}] = \dfrac{V_{\max}[\ce{S}]}{\alpha K_M + [\ce{S}]}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Michaelis-Menten Equation and Catalytic Efficiency',
          formulaTex: String.raw`v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}, \qquad V_{\max} = k_{\mathrm{cat}}[\ce{E}]_{\mathrm{tot}}, \qquad K_M = \dfrac{k_{-1} + k_{\mathrm{cat}}}{k_1}`,
          conditionNote: String.raw`Catalytic efficiency $\dfrac{k_{\mathrm{cat}}}{K_M}$ is bounded above by the aqueous diffusion limit $\sim 10^8\text{ to }10^9\;\mathrm{M^{-1}\cdot s^{-1}}$.`,
        },
        {
          name: 'Unified Reversible Enzyme Inhibition',
          formulaTex: String.raw`v_0 = \dfrac{V_{\max}[\ce{S}]}{\alpha K_M + \alpha'[\ce{S}]}, \qquad \alpha = 1 + \dfrac{[\ce{I}]}{K_I}, \qquad \alpha' = 1 + \dfrac{[\ce{I}]}{K_I'}`,
          conditionNote: String.raw`Competitive: $\alpha' = 1$; uncompetitive: $\alpha = 1$; pure noncompetitive: $\alpha = \alpha'$.`,
        },
        {
          name: 'Hill Equation for Allosteric Cooperativity',
          formulaTex: String.raw`\dfrac{v_0}{V_{\max}} = \dfrac{[\ce{S}]^{n_H}}{K_{0.5}^{n_H} + [\ce{S}]^{n_H}}, \qquad \dfrac{[\ce{S}]_{0.90}}{[\ce{S}]_{0.10}} = 81^{1/n_H}`,
          conditionNote: String.raw`$n_H > 1$: positive cooperativity; $n_H = 1$: Michaelis-Menten; $n_H < 1$: negative cooperativity.`,
        },
      ],
      commonMistakes: [
        String.raw`Equating $K_M$ automatically with the equilibrium dissociation constant $K_d = \dfrac{k_{-1}}{k_1}$; this holds only in the rapid-equilibrium limit $k_{-1} \gg k_{\mathrm{cat}}$.`,
        String.raw`Assuming $\mathrm{IC}_{50} = K_I$ for a competitive inhibitor; $\mathrm{IC}_{50} = K_I\!\left(1 + \dfrac{[\ce{S}]}{K_M}\right)$ depends linearly on substrate concentration.`,
        String.raw`Interpreting the Hill coefficient $n_H$ as the exact number of binding sites on a protein; $n_H$ is an interaction index bounded above by the true subunit count $N$ ($n_H \le N$).`,
      ],
    },
    {
      id: 'chem-20-6',
      chapterNumber: 20,
      sectionCode: '20.6',
      title: String.raw`Homogeneous and Heterogeneous Catalysis, Langmuir-Hinshelwood Surface Kinetics, and Photochemistry`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-8-1', 'chem-20-3', 'chem-20-4'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: String.raw`Compare catalyzed versus uncatalyzed activation barriers and track saturation transitions in catalytic kinetics.`,
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **homogeneous** (acid-base, organometallic) from **heterogeneous** catalysis, quantify catalyst performance via **turnover frequency ($\mathrm{TOF}$)** and **turnover number ($\mathrm{TON}$)**, and explain the **Sabatier principle** (volcano plots).`,
        String.raw`Derive the **Langmuir adsorption isotherm** ($\theta = \dfrac{K P}{1 + K P}$ and dissociative $\theta = \dfrac{(K P)^{1/2}}{1 + (K P)^{1/2}}$) and apply **Langmuir-Hinshelwood** and **Eley-Rideal** surface rate laws.`,
        String.raw`Compute photochemical **quantum yields** ($\Phi$) using the **Stark-Einstein law** and extract bimolecular quenching rate constants $k_q$ via the **Stern-Volmer equation** ($\dfrac{\Phi_0}{\Phi} = \dfrac{\tau_0}{\tau} = 1 + k_q\tau_0[\ce{Q}]$).`,
      ],
      overviewTex: String.raw`Over $85\%$ of industrial chemical products, from Haber-Bosch ammonia to automotive catalytic converters and pharmaceutical asymmetric hydrogenations, rely on **catalysts** that open lower-barrier mechanistic pathways without altering equilibrium positions. Solid-surface catalysis obeys **Langmuir adsorption** and **Langmuir-Hinshelwood** kinetics (explaining zero-order saturation and volcano-plot optimal binding), while **photochemistry** bypasses thermal barriers altogether by injecting quantized photon energy $h\nu$ directly into excited electronic states.`,
      lectureBlocks: [
        {
          id: 'chem-20-6-b1',
          heading: String.raw`1. Principles of Catalysis, $\mathrm{TON}$/$\mathrm{TOF}$, and Homogeneous Catalysis`,
          bodyTex: String.raw`A **catalyst** participates directly in the reaction mechanism, forming transient covalent or coordination intermediates that open an alternative pathway with a lower Gibbs barrier ($\Delta^\ddagger G^\circ_{\mathrm{cat}} < \Delta^\ddagger G^\circ_{\mathrm{uncat}}$), and is regenerated unchanged at the end of every cycle. Three thermodynamic laws are inviolable:
- A catalyst lowers the forward and reverse activation barriers by the **exact same amount**, accelerating $k_f$ and $k_r$ identically while leaving $\Delta_{\mathrm{r}} H^\circ$, $\Delta_{\mathrm{r}} G^\circ$, and $K = \dfrac{k_f}{k_r}$ strictly unchanged.
- Catalysts cannot make a thermodynamically nonspontaneous reaction ($\Delta_{\mathrm{r}} G > 0$) spontaneous, though they can steer **kinetic selectivity** toward one desired product over competing pathways.
- Catalyst activity and longevity are measured by **Turnover Number ($\mathrm{TON}$)** and **Turnover Frequency ($\mathrm{TOF}$)**:
$$\mathrm{TON} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}}, \qquad \mathrm{TOF} = \dfrac{d(\mathrm{TON})}{dt} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}\,t}\;\;(\mathrm{s^{-1}})$$

In **homogeneous catalysis**, catalyst and reactants share a single phase (typically liquid solution), offering uniform active sites and high enantioselectivity (e.g., Brønsted acid-base catalysis of ester hydrolysis; Wilkinson's $\ce{RhCl(PPh3)3}$ alkene hydrogenation; Monsanto rhodium-catalyzed methanol carbonylation to acetic acid), though product separation from the catalyst is more demanding than in heterogeneous beds.`,
        },
        {
          id: 'chem-20-6-b2',
          heading: String.raw`2. Heterogeneous Surface Catalysis: Langmuir Isotherms, Langmuir-Hinshelwood, and Sabatier Volcanoes`,
          bodyTex: String.raw`In **heterogeneous catalysis** (gas or liquid reactants over a solid catalyst such as $\ce{Fe}$ for Haber $\ce{NH3}$, $\ce{Pt/Rh/Pd}$ in three-way catalytic converters, or zeolites in fluid catalytic cracking), reactants first bind to active surface sites $\ce{S^*}$. Weak van der Waals **physisorption** ($\Delta H_{\mathrm{ads}} \approx -10\text{ to }-40\;\mathrm{kJ\cdot mol^{-1}}$) leaves bonds intact, whereas covalent **chemisorption** ($\Delta H_{\mathrm{ads}} \approx -80\text{ to }-400\;\mathrm{kJ\cdot mol^{-1}}$) weakens internal bonds and activates the substrate.

Balancing adsorption ($k_a P (1 - \theta)$) against desorption ($k_d \theta$) on a uniform monolayer of independent sites yields the **Langmuir adsorption isotherm** for fractional surface coverage $\theta$ (with adsorption equilibrium constant $K = \dfrac{k_a}{k_d}$):
$$\theta = \dfrac{K P}{1 + K P} \quad (\text{non-dissociative}), \qquad \theta = \dfrac{(K P)^{1/2}}{1 + (K P)^{1/2}} \quad (\text{dissociative }\ce{A2 + 2 S^* <=> 2 A-S^*})$$
Three fundamental heterogeneous kinetic laws follow immediately (with intrinsic surface reaction rate constant $k_s$):
- **Unimolecular Surface Decomposition ($r = k_s \theta = \dfrac{k_s K P}{1 + K P}$):** First order ($r \approx k_s K P$) at low pressure ($K P \ll 1$), saturating to **zero order** ($r \approx k_s$) at high pressure ($K P \gg 1$, e.g., $\ce{NH3}$ decomposition on hot tungsten or $\ce{N2O}$ on gold).
- **Langmuir-Hinshelwood (LH) Mechanism:** Both reactants $\ce{A}$ and $\ce{B}$ must adsorb onto adjacent sites before reacting on the surface, competing for the same sites ($\theta_A = \dfrac{K_A P_A}{1 + K_A P_A + K_B P_B}$):
$$r_{\mathrm{LH}} = k_s \theta_A \theta_B = \dfrac{k_s K_A K_B P_A P_B}{(1 + K_A P_A + K_B P_B)^2}$$
Because excess $\ce{A}$ crowds $\ce{B}$ off the surface, $r_{\mathrm{LH}}$ rises to a maximum and then **decreases** at very high $P_A$ (**self-poisoning**, classic in $\ce{CO}$ oxidation on $\ce{Pt}$).
- **Eley-Rideal (ER) Mechanism:** Gas-phase $\ce{B}$ collides directly with pre-adsorbed $\ce{A-S^*}$ without adsorbing itself, giving $r_{\mathrm{ER}} = k_s \theta_A P_B = \dfrac{k_s K_A P_A P_B}{1 + K_A P_A}$ (monotonic increase with $P_B$, no self-poisoning).

**The Sabatier Principle (Volcano Plot):** Plotting catalytic activity ($\log\mathrm{TOF}$) against metal-adsorbate bond strength yields a peak-shaped **volcano curve**: metals that bind reactants too weakly (e.g., $\ce{Au}$) fail to activate bonds ($\theta \to 0$), whereas metals that bind too strongly (e.g., $\ce{W}$, $\ce{Ti}$) become permanently **poisoned** by immobile intermediates that refuse to desorb. Optimal catalysts (e.g., $\ce{Pt}$ for hydrogen evolution, $\ce{Ru}$/$\ce{Fe}$ for ammonia synthesis) sit right at the volcano apex with intermediate binding energy.`,
        },
        {
          id: 'chem-20-6-b3',
          heading: String.raw`3. Photochemical Kinetics, Quantum Yield ($\Phi$), and Stern-Volmer Quenching`,
          bodyTex: String.raw`In **photochemistry**, absorption of a single photon ($E = h\nu = \dfrac{hc}{\lambda}$, or $1\;\mathrm{einstein} = N_A h\nu$ per mole of photons) promotes a molecule directly to an electronically excited state $\ce{A^*}$ (**Stark-Einstein law of photochemical equivalence**). The **quantum yield** $\Phi$ compares moles of chemical or radiative events to moles of photons absorbed:
$$\Phi = \dfrac{\text{moles of reactant consumed (or product formed)}}{\text{moles of photons absorbed (einsteins)}} = \dfrac{\text{rate of process}}{I_{\mathrm{abs}}}$$
where $I_{\mathrm{abs}}$ is the absorbed photon flux (in $\mathrm{einstein\cdot L^{-1}\cdot s^{-1}}$). For a purely primary unimolecular step, $\Phi \le 1$; for secondary steps following cleavage (such as $\ce{HI}$ photolysis), $\Phi = 2$; and for photoinitiated chain reactions (such as $\ce{H2 + Cl2 ->[h\nu] 2 HCl}$), a single photon triggers $10^4\text{ to }10^6$ propagation cycles ($\Phi \sim 10^6$).

Once formed, excited singlet $\ce{A^*}$ decays via competing first-order pathways (**Jablonski competition**): fluorescence ($k_f$), internal conversion ($k_{\mathrm{ic}}$), intersystem crossing ($k_{\mathrm{isc}}$), and bimolecular collisional **quenching** by quencher $\ce{Q}$ ($k_q[\ce{Q}]$). Defining the unquenched fluorescence lifetime $\tau_0 = \dfrac{1}{k_f + k_{\mathrm{ic}} + k_{\mathrm{isc}}}$ and quenched lifetime $\tau = \dfrac{1}{\tau_0^{-1} + k_q[\ce{Q}]}$, taking the ratio yields the linear **Stern-Volmer equation**:
$$\dfrac{\Phi_0}{\Phi} = \dfrac{I_0}{I} = \dfrac{\tau_0}{\tau} = 1 + K_{\mathrm{SV}}[\ce{Q}], \qquad K_{\mathrm{SV}} = k_q \tau_0$$
where $\Phi_0$ and $\Phi$ are the unquenched and quenched fluorescence quantum yields, $I_0$ and $I$ are the corresponding fluorescence intensities, and $K_{\mathrm{SV}}$ is the Stern-Volmer quenching constant. Plotting $\dfrac{I_0}{I}$ (or $\dfrac{\tau_0}{\tau}$) against $[\ce{Q}]$ yields slope $K_{\mathrm{SV}}$ directly, enabling precision optical oxygen sensors (since triplet $\ce{O2}$ quenches luminescent ruthenium complexes near the diffusion limit).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-20-6-ex1',
          number: '20.6.1',
          title: String.raw`Langmuir Surface Kinetics for Ammonia Decomposition on Tungsten`,
          promptTex: String.raw`The heterogeneous decomposition of $\ce{NH3}$ on a heated tungsten surface follows unimolecular Langmuir kinetics $r = \dfrac{k_s K P}{1 + K P}$. At $P_1 = 0.0200\;\mathrm{bar}$, the rate is $r_1 = 1.20 \times 10^{-5}\;\mathrm{mol\cdot m^{-2}\cdot s^{-1}}$; at $P_2 = 0.100\;\mathrm{bar}$, the rate rises to $r_2 = 2.00 \times 10^{-5}\;\mathrm{mol\cdot m^{-2}\cdot s^{-1}}$. Determine the saturation surface rate constant $k_s$ and the adsorption equilibrium constant $K$.`,
          stepsNote: String.raw`Linearize via $\dfrac{1}{r} = \dfrac{1}{k_s} + \dfrac{1}{k_s K}\left(\dfrac{1}{P}\right)$, matching the exact algebraic form of Lineweaver-Burk and Lindemann plots.`,
          solutionTex: String.raw`Computing reciprocals at the two pressures:
- Point 1: $\dfrac{1}{P_1} = 50.0\;\mathrm{bar^{-1}}$, $\dfrac{1}{r_1} = 8.333 \times 10^4\;\mathrm{m^2\cdot s\cdot mol^{-1}}$.
- Point 2: $\dfrac{1}{P_2} = 10.0\;\mathrm{bar^{-1}}$, $\dfrac{1}{r_2} = 5.000 \times 10^4\;\mathrm{m^2\cdot s\cdot mol^{-1}}$.

Slope and intercept of $\dfrac{1}{r}$ vs. $\dfrac{1}{P}$:
$$\dfrac{1}{k_s K} = \dfrac{8.333 \times 10^4 - 5.000 \times 10^4}{50.0 - 10.0} = 833.3\;\mathrm{bar\cdot m^2\cdot s\cdot mol^{-1}} \implies k_s K = 1.20 \times 10^{-3}\;\mathrm{mol\cdot m^{-2}\cdot s^{-1}\cdot bar^{-1}}$$
$$\dfrac{1}{k_s} = 5.000 \times 10^4 - (833.3)(10.0) = 4.167 \times 10^4\;\mathrm{m^2\cdot s\cdot mol^{-1}} \implies k_s = 2.40 \times 10^{-5}\;\mathrm{mol\cdot m^{-2}\cdot s^{-1}}$$
$$K = \dfrac{k_s K}{k_s} = \dfrac{1.20 \times 10^{-3}}{2.40 \times 10^{-5}} = 50.0\;\mathrm{bar^{-1}}$$
Check: at $P = 0.0200\;\mathrm{bar}$, $K P = 1.00$, so $\theta = 0.500$ and $r = \dfrac{1}{2}k_s = 1.20 \times 10^{-5}\;\mathrm{mol\cdot m^{-2}\cdot s^{-1}}$.`,
        },
        {
          id: 'chem-20-6-ex2',
          number: '20.6.2',
          title: String.raw`Photochemical Quantum Yield for $\ce{HI}$ Photolysis at $253.7\;\mathrm{nm}$`,
          promptTex: String.raw`Gaseous $\ce{HI}$ absorbs $0.0500\;\mathrm{W}$ ($\mathrm{J\cdot s^{-1}}$) of monochromatic mercury-lamp UV radiation at $\lambda = 253.7\;\mathrm{nm}$ for $t = 600\;\mathrm{s}$, decomposing $1.272 \times 10^{-4}\;\mathrm{mol}$ of $\ce{HI}$ into $\ce{H2}$ and $\ce{I2}$. Calculate the quantum yield $\Phi_{\ce{HI}}$ and explain its integer value mechanistically.`,
          stepsNote: String.raw`Compute the energy per mole of photons ($1\;\mathrm{einstein} = \dfrac{N_A h c}{\lambda}$) and divide total absorbed energy $P_{\mathrm{abs}} t$ by $1\;\mathrm{einstein}$.`,
          solutionTex: String.raw`Energy per mole of $253.7\;\mathrm{nm}$ photons:
$$E_{\mathrm{einstein}} = \dfrac{N_A h c}{\lambda} = \dfrac{(6.0221 \times 10^{23})(6.6261 \times 10^{-34})(2.9979 \times 10^8)}{253.7 \times 10^{-9}\;\mathrm{m}} = 4.715 \times 10^5\;\mathrm{J\cdot mol^{-1}}$$
Total moles of photons absorbed over $600\;\mathrm{s}$ ($E_{\mathrm{tot}} = 0.0500 \times 600 = 30.0\;\mathrm{J}$):
$$n_{\mathrm{photons}} = \dfrac{30.0\;\mathrm{J}}{4.715 \times 10^5\;\mathrm{J\cdot mol^{-1}}} = 6.362 \times 10^{-5}\;\mathrm{mol}$$
Quantum yield of $\ce{HI}$ disappearance:
$$\Phi_{\ce{HI}} = \dfrac{1.272 \times 10^{-4}\;\mathrm{mol}}{6.362 \times 10^{-5}\;\mathrm{mol}} = 2.00$$
**Mechanistic Origin:** Primary photolysis $\ce{HI + h\nu -> H^. + I^.}$ destroys one $\ce{HI}$; the hot $\ce{H^.}$ atom immediately abstracts a second $\ce{H}$ via $\ce{H^. + HI -> H2 + I^.}$, followed by $\ce{2 I^. + M -> I2 + M}$, decomposing exactly $2\;\ce{HI}$ molecules per absorbed photon.`,
        },
        {
          id: 'chem-20-6-ex3',
          number: '20.6.3',
          title: String.raw`Extracting Quenching Rate Constant $k_q$ via Stern-Volmer Lifetime Analysis`,
          promptTex: String.raw`An organic fluorophore in deoxygenated ethanol has an unquenched fluorescence lifetime $\tau_0 = 10.0\;\mathrm{ns}$. Adding $0.0250\;\mathrm{M}$ of an iodide quencher shortens the measured lifetime to $\tau = 4.00\;\mathrm{ns}$. Calculate the Stern-Volmer constant $K_{\mathrm{SV}}$ and the bimolecular quenching rate constant $k_q$.`,
          stepsNote: String.raw`Use $\dfrac{\tau_0}{\tau} = 1 + K_{\mathrm{SV}}[\ce{Q}]$ and $k_q = \dfrac{K_{\mathrm{SV}}}{\tau_0}$ (converting $\tau_0$ to seconds).`,
          solutionTex: String.raw`$$\dfrac{\tau_0}{\tau} = \dfrac{10.0\;\mathrm{ns}}{4.00\;\mathrm{ns}} = 2.50 = 1 + K_{\mathrm{SV}}(0.0250\;\mathrm{M})$$
$$K_{\mathrm{SV}} = \dfrac{2.50 - 1}{0.0250\;\mathrm{M}} = 60.0\;\mathrm{M^{-1}}$$
$$k_q = \dfrac{K_{\mathrm{SV}}}{\tau_0} = \dfrac{60.0\;\mathrm{M^{-1}}}{1.00 \times 10^{-8}\;\mathrm{s}} = 6.00 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}}$$
Because $k_q$ lies right at the liquid diffusion limit, nearly every diffusive encounter between the excited fluorophore and $\ce{I-}$ successfully quenches fluorescence.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-20-6-pp1',
          number: '20.6.1',
          title: String.raw`Comparing Non-Dissociative vs. Dissociative Langmuir Surface Coverage`,
          difficulty: 'Foundational',
          promptTex: String.raw`A gas adsorbs onto a metal catalyst with $K = 2.50\;\mathrm{bar^{-1}}$ at $P = 0.600\;\mathrm{bar}$. Compute the fractional surface coverage $\theta$ assuming (a) non-dissociative molecular adsorption and (b) dissociative diatomic adsorption ($\ce{A2 + 2 S^* <=> 2 A-S^*}$).`,
          hintTex: String.raw`Evaluate $K P = 1.50$ and substitute into $\theta = \dfrac{K P}{1 + K P}$ vs. $\theta = \dfrac{(K P)^{1/2}}{1 + (K P)^{1/2}}$.`,
          solutionTex: String.raw`With $K P = (2.50)(0.600) = 1.50$:
- **(a) Non-dissociative:** $\theta = \dfrac{1.50}{1 + 1.50} = 0.600$ ($60.0\%$ coverage).
- **(b) Dissociative:** $\theta = \dfrac{\sqrt{1.50}}{1 + \sqrt{1.50}} = \dfrac{1.2247}{2.2247} = 0.551$ ($55.1\%$ coverage).`,
        },
        {
          id: 'chem-20-6-pp2',
          number: '20.6.2',
          title: String.raw`Optical Dissolved-Oxygen Sensing via $\ce{[Ru(bpy)3]^{2+}}$ Quenching`,
          difficulty: 'Standard',
          promptTex: String.raw`In nitrogen-purged water, $\ce{[Ru(bpy)3]^{2+}}$ exhibits a luminescence lifetime $\tau_0 = 600\;\mathrm{ns}$. Dissolved molecular oxygen quenches this excited state with $k_q = 3.30 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}}$. Predict the Stern-Volmer constant $K_{\mathrm{SV}}$ and the quenched lifetime $\tau$ in air-saturated water where $[\ce{O2}] = 2.50 \times 10^{-4}\;\mathrm{M}$.`,
          hintTex: String.raw`Compute $K_{\mathrm{SV}} = k_q \tau_0$ with $\tau_0 = 6.00 \times 10^{-7}\;\mathrm{s}$, then solve $\tau = \dfrac{\tau_0}{1 + K_{\mathrm{SV}}[\ce{O2}]}$.`,
          solutionTex: String.raw`$$K_{\mathrm{SV}} = (3.30 \times 10^9\;\mathrm{M^{-1}\cdot s^{-1}})(6.00 \times 10^{-7}\;\mathrm{s}) = 1.98 \times 10^3\;\mathrm{M^{-1}}$$
$$\dfrac{\tau_0}{\tau} = 1 + (1.98 \times 10^3)(2.50 \times 10^{-4}) = 1 + 0.495 = 1.495$$
$$\tau = \dfrac{600\;\mathrm{ns}}{1.495} = 401\;\mathrm{ns}$$`,
        },
        {
          id: 'chem-20-6-pp3',
          number: '20.6.3',
          title: String.raw`Proving Self-Poisoning and Optimal Reactant Pressure in Langmuir-Hinshelwood Kinetics`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a bimolecular Langmuir-Hinshelwood surface reaction $r = \dfrac{k_s K_A K_B P_A P_B}{(1 + K_A P_A + K_B P_B)^2}$ at fixed $P_B$, differentiate $r$ with respect to $P_A$ to prove that the rate reaches a maximum at $P_{A,\mathrm{opt}} = \dfrac{1 + K_B P_B}{K_A}$ (and declines for $P_A > P_{A,\mathrm{opt}}$ due to self-poisoning).`,
          hintTex: String.raw`Apply the quotient rule to $f(P_A) = \dfrac{P_A}{(c + K_A P_A)^2}$ where $c = 1 + K_B P_B$, and set $f'(P_A) = 0$.`,
          solutionTex: String.raw`Let $c = 1 + K_B P_B$. Differentiating $r(P_A) = k_s K_A K_B P_B\,\dfrac{P_A}{(c + K_A P_A)^2}$ with respect to $P_A$:
$$\dfrac{\partial r}{\partial P_A} = k_s K_A K_B P_B\,\dfrac{(c + K_A P_A)^2 - 2 K_A P_A (c + K_A P_A)}{(c + K_A P_A)^4} = k_s K_A K_B P_B\,\dfrac{c - K_A P_A}{(c + K_A P_A)^3}$$
Setting $\dfrac{\partial r}{\partial P_A} = 0$ gives $K_A P_{A,\mathrm{opt}} = c$, or:
$$P_{A,\mathrm{opt}} = \dfrac{1 + K_B P_B}{K_A}$$
For $P_A < P_{A,\mathrm{opt}}$, $\dfrac{\partial r}{\partial P_A} > 0$; for $P_A > P_{A,\mathrm{opt}}$, $\dfrac{\partial r}{\partial P_A} < 0$ because excess $\ce{A}$ displaces $\ce{B}$ from active sites (maximum rate occurs when $\theta_A = \dfrac{1}{2}$, leaving half the surface available for $\ce{B}$ and vacant sites).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Langmuir Adsorption and Surface Catalysis',
          formulaTex: String.raw`\theta = \dfrac{K P}{1 + K P}, \qquad r_{\mathrm{LH}} = \dfrac{k_s K_A K_B P_A P_B}{(1 + K_A P_A + K_B P_B)^2}`,
          conditionNote: String.raw`Unimolecular surface catalysis transitions from 1st-order (low $P$) to 0th-order saturation (high $P$).`,
        },
        {
          name: 'Photochemical Quantum Yield',
          formulaTex: String.raw`\Phi = \dfrac{n_{\mathrm{reacted}}}{n_{\mathrm{photons,\;abs}}}, \qquad E_{\mathrm{einstein}} = \dfrac{N_A h c}{\lambda}`,
          conditionNote: String.raw`$\Phi \le 1$ for primary processes; $\Phi \gg 1$ diagnoses photoinitiated radical chain reactions.`,
        },
        {
          name: 'Stern-Volmer Luminescence Quenching',
          formulaTex: String.raw`\dfrac{\Phi_0}{\Phi} = \dfrac{I_0}{I} = \dfrac{\tau_0}{\tau} = 1 + k_q \tau_0[\ce{Q}]`,
          conditionNote: String.raw`Linear slope $K_{\mathrm{SV}} = k_q \tau_0$ applies to dynamic (collisional) quenching.`,
        },
      ],
      commonMistakes: [
        String.raw`Claiming a catalyst shifts equilibrium toward products; a catalyst accelerates forward and reverse reactions identically and never alters $\Delta_{\mathrm{r}} G^\circ$ or $K_{\mathrm{eq}}$.`,
        String.raw`Assuming a photochemical quantum yield $\Phi$ can never exceed $1$; secondary reactions ($\ce{HI}$, $\Phi = 2$) and photoinitiated chains ($\ce{H2 + Cl2}$, $\Phi \sim 10^6$) routinely exceed $1$.`,
        String.raw`Forgetting to convert fluorescence lifetime $\tau_0$ from nanoseconds ($10^{-9}\;\mathrm{s}$) to seconds when computing $k_q = \dfrac{K_{\mathrm{SV}}}{\tau_0}$ in $\mathrm{M^{-1}\cdot s^{-1}}$.`,
      ],
    },
  ],
};

export default chapter;
