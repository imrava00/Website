import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 1,
  title: 'Matter: Its Properties and Measurement',
  subtitle: 'The scientific method, physical/chemical and intensive/extensive properties, classification and separation of matter, SI base units and dimensional analysis, density, percent composition, temperature scales, significant figures, and error propagation.',
  sections: [
    {
      id: 'chem-1-1',
      chapterNumber: 1,
      sectionCode: '1.1',
      title: 'The Scientific Method and Quantitative Chemical Inquiry',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: [],
      learningObjectives: [
        String.raw`Distinguish qualitative observations from quantitative measurements ($\text{number} \times \text{unit}$) and identify independent, dependent, and controlled experimental variables.`,
        String.raw`Contrast an empirical **scientific law** (summarizing reproducible patterns) from a **hypothesis** (testable tentative explanation) and a **scientific theory** (unifying mechanistic model).`,
        String.raw`Apply falsifiability and reproducibility criteria to evaluate competing chemical models (e.g., phlogiston vs. Lavoisier's oxygen conservation theory).`,
      ],
      overviewTex: String.raw`Chemistry investigates the composition, structure, properties, and transformations of matter through disciplined empirical inquiry. Unlike everyday speculation, the **scientific method** binds quantitative observation to mathematical laws and falsifiable microscopic models: any single reproducible experimental contradiction forces revision of even the most established theory.`,
      lectureBlocks: [
        {
          id: 'chem-1-1-observations-laws',
          heading: '1. Observations, Controlled Variables, and Scientific Laws',
          bodyTex: String.raw`Scientific inquiry begins with systematic **observations**, either qualitative (color shifts, precipitate appearance, gas evolution) or **quantitative measurements** that pair a numerical magnitude with an explicit physical unit ($Q = \{Q\}\,[Q]$, such as $m = 12.011\;\mathrm{g}$).

To isolate cause and effect, chemists run **controlled experiments** holding all extraneous factors constant ($T$, $P$, catalyst loading, stirring rate) while varying a single **independent variable** $x$ and recording the **dependent response** $y = f(x)$.

\begin{definition}[Scientific Law]
A **scientific law** is a concise verbal or mathematical statement summarizing a reproducible empirical relationship observed without known exception under stated conditions (for example, Lavoisier's conservation of mass: $m_{\mathrm{total,products}} = m_{\mathrm{total,reactants}}$). A law states *what* happens consistently; it does not explain *why* at the atomic level.
\end{definition}`,
        },
        {
          id: 'chem-1-1-hypothesis-theory',
          heading: '2. Hypotheses, Theories (Models), and Empirical Falsification',
          bodyTex: String.raw`To explain an empirical pattern, a chemist formulates a **hypothesis**: a tentative, testable mechanistic statement yielding sharp quantitative predictions. Repeated validation across diverse systems elevates an interconnected explanatory framework into a **scientific theory** (or physical **model**), such as Dalton's atomic theory or the kinetic-molecular theory of gases.

\begin{remark}[Laws vs. Theories: Not a Hierarchy of Certainty]
A common misconception holds that a hypothesis "graduates" into a theory and then becomes a law. In reality, **laws** and **theories** perform fundamentally different epistemic roles: laws describe *empirical regularities* (often written as equations connecting observables), whereas theories supply the *underlying microscopic mechanism* explaining why those laws hold and predicting new phenomena beyond the original data set.
\end{remark}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-1-1',
          number: 'Example 1.1.1',
          title: 'Laws vs. Theories in Lavoisier’s Combustion Experiments',
          promptTex: String.raw`Eighteenth-century chemists observed that heating shiny tin ($\ce{Sn}$) in a sealed, air-filled glass retort produced a white solid calx ($\ce{SnO2}$) while leaving the total sealed-flask mass $m_{\mathrm{total}}$ completely unchanged. However, opening the flask revealed that the solid residue weighed *more* than the original tin, whereas the remaining air volume had shrunk by $\sim 20\%$. Classify each statement below as an **observation**, **scientific law**, **hypothesis**, or **theory**:
\begin{enumerate}
\item Total mass inside the sealed retort remained $184.20\;\mathrm{g}$ before and after heating.
\item Across all closed-vessel chemical reactions, total system mass remains conserved ($m_{\mathrm{final}} = m_{\mathrm{initial}}$).
\item If tin gains mass by combining chemically with a reactive fraction of air, then repeating the experiment in pure oxygen should produce complete conversion with zero residual inert gas.
\item Combustion is the chemical union of metal atoms with discrete $\ce{O2}$ molecules from air, rather than the loss of an imponderable "phlogiston" fluid.
\end{enumerate}`,
          stepsNote: String.raw`Check whether each statement reports a single data point, summarizes a universal empirical rule, proposes a testable prediction, or provides a microscopic mechanistic framework.`,
          solutionTex: String.raw`\textbf{Step 1: Statement (1) (Quantitative Observation).}
The measured value $m_{\mathrm{total}} = 184.20\;\mathrm{g}$ before and after heating records one specific empirical trial with explicit units.

\textbf{Step 2: Statement (2) (Scientific Law).}
Stating $m_{\mathrm{final}} = m_{\mathrm{initial}}$ universally across closed reactions generalizes thousands of observations into the **Law of Conservation of Mass** without invoking atoms.

\textbf{Step 3: Statement (3) (Hypothesis).}
Framing a specific "if ... then ..." falsifiable prediction for pure oxygen testing directly probes whether air contains an active gas component.

\textbf{Step 4: Statement (4) (Scientific Theory).}
Explaining combustion via rearrangement of discrete $\ce{Sn}$ atoms and $\ce{O2}$ molecules supplies the **atomic/molecular theory** that accounts for both mass conservation and the mass gain of the open solid calx.`,
        },
        {
          id: 'chem-ex-1-1-2',
          number: 'Example 1.1.2',
          title: 'Isolating Variables in a Catalytic Yield Study',
          promptTex: String.raw`A chemist studies the reaction yield $Y$ ($\%$) of ammonia synthesis as a function of pressure ($P$), temperature ($T$), and catalyst particle size ($d$). Three trials yield:
\begin{itemize}
\item Trial A: $P = 150\;\mathrm{bar}$, $T = 700\;\mathrm{K}$, $d = 2.0\;\mathrm{mm} \implies Y = 18\%$.
\item Trial B: $P = 300\;\mathrm{bar}$, $T = 600\;\mathrm{K}$, $d = 2.0\;\mathrm{mm} \implies Y = 52\%$.
\item Trial C: $P = 300\;\mathrm{bar}$, $T = 700\;\mathrm{K}$, $d = 2.0\;\mathrm{mm} \implies Y = 31\%$.
\end{itemize}
Explain why comparing Trial A and Trial B is scientifically invalid for isolating the pressure effect, and identify the valid pairwise comparisons.`,
          stepsNote: String.raw`A valid controlled comparison may vary *only one* independent variable at a time.`,
          solutionTex: String.raw`\textbf{Step 1: Audit Trials A vs. B.}
Between Trial A and Trial B, **two** independent variables changed simultaneously ($P$ doubled from $150\;\mathrm{bar}$ to $300\;\mathrm{bar}$ and $T$ dropped from $700\;\mathrm{K}$ to $600\;\mathrm{K}$). One cannot attribute the jump from $18\%$ to $52\%$ to pressure alone.

\textbf{Step 2: Isolate single-variable pairs.}
\begin{itemize}
\item **Trial A vs. Trial C:** Both hold $T = 700\;\mathrm{K}$ and $d = 2.0\;\mathrm{mm}$ constant while doubling $P$ ($150 \to 300\;\mathrm{bar}$), isolating the pure pressure gain ($18\% \to 31\%$).
\item **Trial B vs. Trial C:** Both hold $P = 300\;\mathrm{bar}$ and $d = 2.0\;\mathrm{mm}$ constant while lowering $T$ ($700 \to 600\;\mathrm{K}$), isolating the pure temperature boost ($31\% \to 52\%$).
\end{itemize}`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-1-1',
          number: '1.1',
          title: 'Falsifiability of Competing Theories',
          difficulty: 'Foundational',
          promptTex: String.raw`Before Lavoisier, defenders of the phlogiston theory claimed that charcoal lost "phlogiston" on burning, yet modified the claim to say phlogiston had "negative weight" when metals gained mass upon forming calxes. Why does invoking untestable ad hoc exceptions weaken a scientific theory?`,
          hintTex: String.raw`Ask what experiment could possibly disprove a substance whose mass can arbitrarily be positive or negative.`,
          solutionTex: String.raw`A valid **scientific theory** must make falsifiable quantitative predictions before measurement. Assigning ad hoc "negative weight" only after observing a metal mass gain destroys predictive power and prevents controlled mass balance, whereas Lavoisier's oxygen-combination theory predicted quantitative gas consumption ($m_{\ce{metal}} + m_{\ce{O2}} = m_{\ce{oxide}}$) independently testable by manometry.`,
        },
        {
          id: 'chem-pp-1-1-2',
          number: '1.2',
          title: 'Quantitative vs. Qualitative Descriptors',
          difficulty: 'Foundational',
          promptTex: String.raw`Identify which observations of an aqueous copper(II) sulfate sample are **qualitative** and which are **quantitative**: (a) the solution is sky-blue, (b) the molarity is $c = 0.250\;\mathrm{mol\cdot L^{-1}}$, (c) adding aqueous ammonia deepens the color to royal violet-blue, and (d) the solution boils at $T_b = 100.26^\circ\mathrm{C}$ at $P = 1.00\;\mathrm{atm}$.`,
          hintTex: String.raw`Quantitative observations always contain measured numerical values paired with physical units.`,
          solutionTex: String.raw`(a) and (c) describe color appearances without numeric measurement (**qualitative**); (b) and (d) report numerical magnitudes with explicit units ($0.250\;\mathrm{mol\cdot L^{-1}}$ and $100.26^\circ\mathrm{C}$ at $1.00\;\mathrm{atm}$, **quantitative**).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Structure of a Physical Measurement',
          formulaTex: String.raw`Q = \{Q\}\,[Q]`,
          conditionNote: String.raw`Every physical quantity equals a dimensionless numerical value $\{Q\}$ multiplied by an explicit unit $[Q]$.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating a scientific theory as a "mere guess" or claiming theories turn into laws once proven; laws summarize *what* happens, while theories explain *why*.`,
        String.raw`Changing two experimental variables simultaneously and attributing the entire outcome change to only one factor.`,
      ],
    },
    {
      id: 'chem-1-2',
      chapterNumber: 1,
      sectionCode: '1.2',
      title: 'States of Matter and Physical, Chemical, Intensive, and Extensive Properties',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-1-1'],
      learningObjectives: [
        String.raw`Contrast the microscopic particle spacing, intermolecular freedom, and macroscopic compressibility of **solids**, **liquids**, and **gases**.`,
        String.raw`Distinguish **physical properties/changes** (identity of substance conserved) from **chemical properties/changes** (new chemical species formed via bond reorganization).`,
        String.raw`Classify **extensive** ($X \propto n$) vs. **intensive** ($Y$ invariant under scaling) properties, and prove mathematically why any ratio of extensive quantities is intensive.`,
      ],
      overviewTex: String.raw`Every sample of matter exhibits a suite of observable attributes. Sorting those properties along two orthogonal axes, **physical vs. chemical** (whether molecular identity changes during measurement) and **intensive vs. extensive** (whether the property scales with system size), lays the foundation for both analytical characterization and classical thermodynamics.`,
      lectureBlocks: [
        {
          id: 'chem-1-2-states',
          heading: '1. Microscopic Structure of Solids, Liquids, and Gases',
          bodyTex: String.raw`Macroscopic phases reflect the competition between intermolecular potential energy and thermal kinetic energy ($\sim k_B T$):
\begin{itemize}
\item **Solid:** Constituent atoms, ions, or molecules sit tightly packed in fixed equilibrium positions (either periodic long-range **crystalline** lattices or disordered **amorphous** solids), undergoing small thermal vibrations; rigid **shape** and nearly constant **volume**.
\item **Liquid:** Particles remain closely packed (hence nearly **incompressible**, $\rho_{\mathrm{liq}} \sim \rho_{\mathrm{solid}}$) yet possess enough kinetic energy to slide past neighbors; fixed **volume** conforming to container **shape**.
\item **Gas:** Particles are separated by distances vastly larger than molecular diameters ($\rho_{\mathrm{gas}} \approx 10^{-3}\rho_{\mathrm{liq}}$ at $1\;\mathrm{bar}$), moving freely in straight lines between elastic collisions; expands to fill both **volume** and **shape** of any vessel.
\end{itemize}`,
        },
        {
          id: 'chem-1-2-phys-chem',
          heading: '2. Physical vs. Chemical Properties and Transformations',
          bodyTex: String.raw`A **physical property** can be observed or measured without altering the chemical identity of the sample, such as color, melting point ($T_{\mathrm{mp}}$), boiling point ($T_{\mathrm{bp}}$), electrical conductivity ($\sigma$), refractive index ($n_D$), hardness, and density ($\rho$). A **physical change** (melting, vaporization, sublimation, pulverizing a crystal, dissolving sugar in water) alters phase or macroscopic form while preserving every covalent or ionic formula unit.

A **chemical property** describes the propensity of a substance to transform into new substances with distinct compositions and properties (flammability in $\ce{O2}$, corrosion/oxidation in moist air, thermal decomposition, reaction with acids or bases). A **chemical change** (**chemical reaction**) breaks and forms chemical bonds to yield new products.`,
        },
        {
          id: 'chem-1-2-intensive-extensive',
          heading: '3. Scaling Law for Extensive and Intensive Properties',
          bodyTex: String.raw`Consider replicating an equilibrium sample by a dimensionless positive scale factor $\lambda > 0$ (for example, combining two identical blocks doubles system size, $\lambda = 2$, at constant $T$ and $P$):

\begin{definition}[Extensive vs. Intensive Homogeneity]
\begin{itemize}
\item An **extensive property** $X$ is homogeneous of degree $1$ in system size:
\begin{equation}
X(\lambda n) = \lambda\, X(n) \qquad (\text{e.g., } m, V, n, E, H, S, C_p).
\end{equation}
\item An **intensive property** $Y$ is homogeneous of degree $0$ (strictly independent of sample size):
\begin{equation}
Y(\lambda n) = Y(n) \qquad (\text{e.g., } T, P, \rho, T_{\mathrm{bp}}, w\%, \mu_i).
\end{equation}
\end{itemize}
\end{definition}

Consequently, dividing **any two extensive properties** $X_1$ and $X_2$ cancels $\lambda$ identically, guaranteeing an **intensive** ratio:
\begin{equation}
Y = \dfrac{X_1(\lambda n)}{X_2(\lambda n)} = \dfrac{\lambda X_1(n)}{\lambda X_2(n)} = \dfrac{X_1(n)}{X_2(n)} \implies \rho = \dfrac{m}{V}, \quad V_m = \dfrac{V}{n}, \quad c = \dfrac{n}{V}, \quad C_{p,m} = \dfrac{C_p}{n}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-2-1',
          number: 'Example 1.2.1',
          title: 'Classifying Properties and Changes of Metallic Sodium',
          promptTex: String.raw`Examine the following laboratory observations on pure metallic sodium ($\ce{Na}$):
\begin{enumerate}
\item Sodium is a soft, silvery solid that melts at $T_{\mathrm{mp}} = 97.79^\circ\mathrm{C}$ and has density $\rho = 0.968\;\mathrm{g\cdot cm^{-3}}$ at $20^\circ\mathrm{C}$.
\item A freshly cut $2.30\;\mathrm{g}$ cube occupies $2.38\;\mathrm{cm^3}$ and tarnishes rapidly in humid air to form white $\ce{NaOH}/\ce{Na2CO3}$.
\item Dropping sodium into liquid water evolves $\ce{H2(g)}$ vigorously and liberates $q = 18.4\;\mathrm{kJ}$ of heat for the $2.30\;\mathrm{g}$ piece.
\end{enumerate}
Classify each cited property or process as (i) physical vs. chemical and (ii) intensive vs. extensive (where applicable).`,
          stepsNote: String.raw`Check whether molecular formula $\ce{Na}$ survives and whether doubling the sodium sample ($2.30\;\mathrm{g} \to 4.60\;\mathrm{g}$) doubles each number.`,
          solutionTex: String.raw`\textbf{Step 1: Observation (1).}
\begin{itemize}
\item Softness, silvery luster, melting point ($T_{\mathrm{mp}} = 97.79^\circ\mathrm{C}$), and density ($\rho = 0.968\;\mathrm{g\cdot cm^{-3}}$) are **physical properties** (measuring them leaves $\ce{Na}$ unchanged) and **intensive** (identical for a $1\;\mathrm{g}$ grain or a $10\;\mathrm{kg}$ ingot).
\end{itemize}

\textbf{Step 2: Observation (2).}
\begin{itemize}
\item Mass ($m = 2.30\;\mathrm{g}$) and volume ($V = 2.38\;\mathrm{cm^3}$) are **extensive physical properties** (doubling the cube gives $4.60\;\mathrm{g}$ and $4.76\;\mathrm{cm^3}$).
\item Tarnishing in humid air converts $\ce{Na(s)}$ into new compounds ($\ce{NaOH}$, $\ce{Na2CO3}$): a **chemical change**.
\end{itemize}

\textbf{Step 3: Observation (3).}
\begin{itemize}
\item Reactivity with water ($\ce{2 Na + 2 H2O -> 2 NaOH + H2}$) is a **chemical property/change**.
\item The total heat liberated ($q = 18.4\;\mathrm{kJ}$) scales linearly with sample mass, so $q$ is **extensive**, whereas the molar enthalpy $\Delta_{\mathrm{r}} H = -\dfrac{18.4\;\mathrm{kJ}}{0.100\;\mathrm{mol}} = -184\;\mathrm{kJ\cdot mol^{-1}}$ is **intensive**.
\end{itemize}`,
        },
        {
          id: 'chem-ex-1-2-2',
          number: 'Example 1.2.2',
          title: 'Scaling Test on Electrical Resistance vs. Resistivity',
          promptTex: String.raw`A uniform cylindrical copper wire of length $L = 2.00\;\mathrm{m}$ and cross-sectional area $A = 1.00\times 10^{-6}\;\mathrm{m^2}$ has electrical resistance $R = \rho_e \dfrac{L}{A} = 3.36\times 10^{-2}\;\Omega$, where copper's resistivity is $\rho_e = 1.68\times 10^{-8}\;\Omega\cdot\mathrm{m}$. Show how $R$ and $\rho_e$ behave if (a) two identical wires are joined end-to-end in series and (b) two identical wires are bundled side-by-side in parallel.`,
          stepsNote: String.raw`Joining in series doubles $L$; joining in parallel doubles $A$.`,
          solutionTex: String.raw`\textbf{Step 1: Series connection ($L \to 2L$, $A$ fixed).}
$$R_{\mathrm{series}} = \rho_e \dfrac{2L}{A} = 2R = 6.72\times 10^{-2}\;\Omega.$$
\textbf{Step 2: Parallel bundle ($L$ fixed, $A \to 2A$).}
$$R_{\mathrm{parallel}} = \rho_e \dfrac{L}{2A} = \dfrac{1}{2}R = 1.68\times 10^{-2}\;\Omega.$$
\textbf{Conclusion:} Because $R$ depends on sample geometry ($L$ and $A$), resistance $R$ is **extensive / geometry-dependent**, whereas the intrinsic material constant $\rho_e = R\dfrac{A}{L} = 1.68\times 10^{-8}\;\Omega\cdot\mathrm{m}$ remains strictly **intensive**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-2-1',
          number: '1.3',
          title: 'Intensive vs. Extensive Property Audit',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each quantity as **intensive** or **extensive**: (a) normal boiling point of ethanol ($T_b = 78.37^\circ\mathrm{C}$), (b) enthalpy of a liquid sample ($H$), (c) molar volume ($V_m = \dfrac{V}{n}$), (d) refractive index ($n_D = 1.3611$), and (e) heat capacity ($C_p$) vs. specific heat capacity ($c_p = \dfrac{C_p}{m}$).`,
          hintTex: String.raw`Check whether dividing two extensive properties cancels sample mass/moles.`,
          solutionTex: String.raw`(a) $T_b$: **intensive**; (b) $H$: **extensive**; (c) $V_m = \dfrac{V}{n}$: **intensive**; (d) $n_D$: **intensive**; (e) heat capacity $C_p$ ($\mathrm{J\cdot K^{-1}}$) is **extensive**, while specific heat capacity $c_p = \dfrac{C_p}{m}$ ($\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) is **intensive**.`,
        },
        {
          id: 'chem-pp-1-2-2',
          number: '1.4',
          title: 'Physical vs. Chemical Changes in Everyday Lab Operations',
          difficulty: 'Foundational',
          promptTex: String.raw`Identify each change as **physical** or **chemical**: (a) dry ice ($\ce{CO2(s)}$) subliming to vapor, (b) dissolving table salt ($\ce{NaCl}$) in water and recovering solid $\ce{NaCl}$ by evaporation, (c) fermenting glucose ($\ce{C6H12O6}$) into ethanol and $\ce{CO2}$, and (d) magnetizing an iron bar.`,
          hintTex: String.raw`Ask whether the original pure chemical substance can be recovered without breaking/forming covalent or ionic bonds.`,
          solutionTex: String.raw`(a) Sublimation is a **physical** phase change; (b) reversible dissolution/evaporation is **physical**; (c) fermentation alters molecular formulas ($\ce{C6H12O6 -> 2 C2H5OH + 2 CO2}$), hence **chemical**; (d) aligning magnetic domains leaves $\ce{Fe}$ chemically intact (**physical**).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Intensive Quotient Principle',
          formulaTex: String.raw`Y = \dfrac{X_1}{X_2} \implies Y(\lambda n) = \dfrac{\lambda X_1(n)}{\lambda X_2(n)} = Y(n)`,
          conditionNote: String.raw`Any ratio of two extensive properties ($m/V$, $V/n$, $C_p/m$, $H/n$) is strictly intensive.`,
        },
      ],
      commonMistakes: [
        String.raw`Thinking "dissolving salt in water" or "boiling water" is a chemical change; both are reversible physical changes unless a new compound forms.`,
        String.raw`Confusing heat capacity $C_p$ (extensive, depends on object mass) with specific heat $c_p$ or molar heat capacity $C_{p,m}$ (intensive).`,
      ],
    },
    {
      id: 'chem-1-3',
      chapterNumber: 1,
      sectionCode: '1.3',
      title: 'Classification of Matter and Physical Separation of Mixtures',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-1-2'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional & Vacuum Distillation',
          context: 'Separate miscible liquid mixtures by exploiting boiling-point and vapor-pressure contrasts.',
        },
        {
          pageId: 'chromatography-lab',
          label: 'Column Chromatography & $R_f$ Separation',
          context: 'Separate components via differential partitioning between stationary and mobile phases.',
        },
      ],
      learningObjectives: [
        String.raw`Classify any sample along the hierarchy: **pure substances** (**elements** vs. **compounds**) vs. **mixtures** (**homogeneous solutions** vs. **heterogeneous mixtures**).`,
        String.raw`Distinguish allotropes of an element (e.g., $\ce{O2}$ vs. $\ce{O3}$, graphite vs. diamond) from compounds containing multiple elements.`,
        String.raw`Design multi-step physical separation schemes (**filtration**, **distillation**, **recrystallization**, **extraction**, **chromatography**) using quantitative phase and property differences.`,
      ],
      overviewTex: String.raw`Chemists organize all macroscopic matter into **pure substances**, characterized by invariant composition and sharp phase-transition temperatures, and **mixtures**, whose component proportions can be varied continuously. Separating a mixture back into pure components relies exclusively on physical differences in particle size, solubility, volatility, magnetism, or interfacial partitioning.`,
      lectureBlocks: [
        {
          id: 'chem-1-3-hierarchy',
          heading: '1. Pure Substances (Elements & Compounds) vs. Mixtures',
          bodyTex: String.raw`Every sample falls cleanly into one of four classes:
\begin{enumerate}
\item **Element:** Pure substance composed of a single atomic number $Z$ that cannot be decomposed chemically into simpler substances. Elements may exist as isolated atoms ($\ce{He, Ne}$), discrete homonuclear molecules ($\ce{H2, O2, P4, S8}$), or extended networks, including distinct structural **allotropes** such as graphite vs. diamond ($\ce{C}$) or dioxygen ($\ce{O2}$) vs. ozone ($\ce{O3}$).
\item **Compound:** Pure substance containing two or more distinct elements chemically combined in fixed, constant mass and integer atomic proportions (e.g., $\ce{H2O}$, $\ce{NaCl}$, $\ce{C12H22O11}$). Compounds melt/boil at sharp fixed temperatures and can be decomposed into elements *only* by chemical reactions.
\item **Homogeneous Mixture (Solution):** Uniform single-phase blend down to the molecular scale; it may be gaseous (dry air: $\ce{N2, O2, Ar, CO2}$), liquid (aqueous $\ce{NaCl}$), or solid (metallic alloys such as $70\%\;\ce{Cu}/30\%\;\ce{Zn}$ brass). Intensive properties are identical throughout, though boiling occurs over a *range* rather than a single sharp point.
\item **Heterogeneous Mixture:** Contains two or more physically distinct regions (**phases**) separated by visible or microscopic interfaces with different local compositions (granite, oil floating on water, sand in brine, fog).
\end{enumerate}`,
        },
        {
          id: 'chem-1-3-separation',
          heading: '2. Physical Separation Methods & Partition Metrics',
          bodyTex: String.raw`Because mixture components retain their intrinsic physical properties, chemists separate them without chemical reactions:
\begin{itemize}
\item **Filtration:** Separates insoluble solid particulates from liquids/gases by size exclusion through a porous barrier.
\item **Distillation:** Separates miscible liquids (or dissolved non-volatile salts from volatile solvent) using differences in **vapor pressure / boiling point** ($T_{\mathrm{bp}}$).
\item **Recrystallization & Extraction:** Exploits differential **solubility** ($s(T)$) or immiscible liquid-liquid **partition coefficients**:
\begin{equation}
K_D = \dfrac{[\ce{A}]_{\mathrm{organic}}}{[\ce{A}]_{\mathrm{aqueous}}}.
\end{equation}
\item **Chromatography:** Separates dissolved species by differential affinity between a stationary adsorbent (e.g. silica) and a flowing mobile phase, quantified in thin-layer chromatography (TLC) by the **retention factor**:
\begin{equation}
R_f = \dfrac{d_{\text{solute spot}}}{d_{\text{solvent front}}} \in [0, 1].
\end{equation}
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-3-1',
          number: 'Example 1.3.1',
          title: 'Designing a Quantitative Separation Flowsheet for a 4-Component Mixture',
          promptTex: String.raw`A solid heterogeneous mixture weighs $20.00\;\mathrm{g}$ and contains iron filings ($\ce{Fe}$), solid iodine ($\ce{I2}$), table salt ($\ce{NaCl}$), and quartz sand ($\ce{SiO2}$). Devise a purely physical four-step separation protocol that recovers every component cleanly, and verify mass recovery if $m_{\ce{Fe}} = 3.10\;\mathrm{g}$, $m_{\ce{I2}} = 1.45\;\mathrm{g}$, $m_{\ce{SiO2}} = 9.85\;\mathrm{g}$, and recovered dry $\ce{NaCl}$ weighs $5.52\;\mathrm{g}$.`,
          stepsNote: String.raw`Exploit magnetism ($\ce{Fe}$), low-temperature sublimation ($\ce{I2}$), aqueous solubility ($\ce{NaCl}$ vs. insoluble $\ce{SiO2}$), and solvent evaporation.`,
          solutionTex: String.raw`\textbf{Step 1: Magnetic Separation ($\ce{Fe}$).}
Pass a wrapped magnet over the dry spread mixture to lift ferromagnetic $\ce{Fe(s)}$ filings cleanly ($m_{\ce{Fe}} = 3.10\;\mathrm{g}$).

\textbf{Step 2: Gentle Sublimation ($\ce{I2}$).}
Warm the remaining $\ce{I2 + NaCl + SiO2}$ gently under an ice-cooled watch glass at $\sim 80^\circ\mathrm{C}$: volatile $\ce{I2(s)}$ sublimes directly and recrystallizes as violet needles on the cold underside ($m_{\ce{I2}} = 1.45\;\mathrm{g}$).

\textbf{Step 3: Dissolution & Vacuum Filtration ($\ce{SiO2}$).}
Stir the remaining $\ce{NaCl + SiO2}$ in distilled water ($\ce{NaCl}$ dissolves; $\ce{SiO2}$ is insoluble), then filter through pre-weighed filter paper, rinse, and oven-dry quartz sand ($m_{\ce{SiO2}} = 9.85\;\mathrm{g}$).

\textbf{Step 4: Evaporation / Crystallization ($\ce{NaCl}$) & Percent Recovery.}
Evaporate water from the clear aqueous filtrate to isolate pure $\ce{NaCl(s)}$ ($m_{\ce{NaCl}} = 5.52\;\mathrm{g}$).
$$\text{Total recovered mass} = 3.10 + 1.45 + 9.85 + 5.52 = 19.92\;\mathrm{g}, \qquad \%\;\text{Recovery} = \dfrac{19.92\;\mathrm{g}}{20.00\;\mathrm{g}}\times 100\% = 99.60\%.$$`,
        },
        {
          id: 'chem-ex-1-3-2',
          number: 'Example 1.3.2',
          title: 'TLC Retention Factor and Single-Stage Extraction Partitioning',
          promptTex: String.raw`(a) On a TLC silica plate, the solvent front travels $d_{\mathrm{solv}} = 8.40\;\mathrm{cm}$ while two dye components migrate $d_A = 2.10\;\mathrm{cm}$ and $d_B = 6.30\;\mathrm{cm}$. Compute $R_f(A)$ and $R_f(B)$ and identify which dye binds more strongly to the polar silica stationary phase. (b) An aqueous solution ($V_{\mathrm{aq}} = 50.0\;\mathrm{mL}$) containing $0.400\;\mathrm{g}$ of solute $X$ is shaken with $V_{\mathrm{org}} = 50.0\;\mathrm{mL}$ of ether ($K_D = \dfrac{C_{\mathrm{org}}}{C_{\mathrm{aq}}} = 4.00$). How many grams of $X$ transfer into the ether layer?`,
          stepsNote: String.raw`In (b), equate $m_{\mathrm{org}} + m_{\mathrm{aq}} = 0.400\;\mathrm{g}$ inside the partition ratio $K_D$.`,
          solutionTex: String.raw`\textbf{Step 1: TLC Retention Factors.}
$$R_f(A) = \dfrac{2.10\;\mathrm{cm}}{8.40\;\mathrm{cm}} = 0.250, \qquad R_f(B) = \dfrac{6.30\;\mathrm{cm}}{8.40\;\mathrm{cm}} = 0.750.$$
Because dye $A$ advances much more slowly ($R_f(A) < R_f(B)$), dye $A$ adsorbs **more strongly** to the polar silica stationary phase.

\textbf{Step 2: Liquid-Liquid Extraction Balance.}
With equal phase volumes ($V_{\mathrm{org}} = V_{\mathrm{aq}} = 50.0\;\mathrm{mL}$), concentration ratio equals mass ratio:
$$K_D = \dfrac{m_{\mathrm{org}} / V_{\mathrm{org}}}{m_{\mathrm{aq}} / V_{\mathrm{aq}}} = \dfrac{m_{\mathrm{org}}}{0.400 - m_{\mathrm{org}}} = 4.00 \implies m_{\mathrm{org}} = 1.600 - 4.00\,m_{\mathrm{org}} \implies 5.00\,m_{\mathrm{org}} = 1.600.$$
Thus $m_{\mathrm{org}} = \dfrac{1.600}{5.00} = 0.320\;\mathrm{g}$ ($80.0\%$ extracted in a single pass).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-3-1',
          number: '1.5',
          title: 'Matter Classification Drill',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each sample as an **element**, **compound**, **homogeneous mixture**, or **heterogeneous mixture**: (a) filtered seawater, (b) solid sulfur crystals ($\ce{S8}$), (c) carbonated water containing rising $\ce{CO2}$ bubbles, (d) pure sucrose ($\ce{C12H22O11}$), and (e) sterling silver ($92.5\%\;\ce{Ag}$, $7.5\%\;\ce{Cu}$ solid alloy).`,
          hintTex: String.raw`Check whether one element, fixed-ratio compound, uniform single phase, or $\ge 2$ visible phases are present.`,
          solutionTex: String.raw`(a) **Homogeneous mixture** (aqueous ionic solution); (b) **element** (pure molecular sulfur); (c) **heterogeneous mixture** (liquid + separate gas-bubble phase); (d) **compound**; (e) **homogeneous mixture** (substitutional solid solution/alloy).`,
        },
        {
          id: 'chem-pp-1-3-2',
          number: '1.6',
          title: 'Multiple-Pass Extraction Efficiency',
          difficulty: 'Standard',
          promptTex: String.raw`Using $K_D = 4.00$ from Example 1.3.2 on $50.0\;\mathrm{mL}$ aqueous $X$ ($0.400\;\mathrm{g}$), show why extracting **twice** with $25.0\;\mathrm{mL}$ fresh ether portions recovers *more* solute than one $50.0\;\mathrm{mL}$ extraction.`,
          hintTex: String.raw`Remaining aqueous fraction after one extraction is $f_{\mathrm{rem}} = \dfrac{V_{\mathrm{aq}}}{V_{\mathrm{aq}} + K_D V_{\mathrm{org}}}$; square it for two passes.`,
          solutionTex: String.raw`After each $25.0\;\mathrm{mL}$ pass, the unextracted aqueous fraction is:
$$f_1 = \dfrac{50.0}{50.0 + 4.00(25.0)} = \dfrac{50.0}{150.0} = \dfrac{1}{3}.$$
After two sequential $25.0\;\mathrm{mL}$ passes, only $\left(\dfrac{1}{3}\right)^2 = \dfrac{1}{9}$ remains in water, so $\dfrac{8}{9}\times 0.400 = 0.356\;\mathrm{g}$ ($88.9\%$) is extracted, beating the $80.0\%$ single $50.0\;\mathrm{mL}$ pass.`,
        },
      ],
      formulaSheet: [
        {
          name: 'TLC Retention Factor',
          formulaTex: String.raw`R_f = \dfrac{d_{\text{solute}}}{d_{\text{solvent front}}}`,
          conditionNote: String.raw`Always lies strictly in $[0, 1]$; smaller $R_f$ means stronger stationary-phase adsorption.`,
        },
        {
          name: 'N-Pass Liquid Extraction Remaining Fraction',
          formulaTex: String.raw`f_{\mathrm{rem},N} = \left(\dfrac{V_{\mathrm{aq}}}{V_{\mathrm{aq}} + K_D V_{\mathrm{org}}}\right)^N`,
          conditionNote: String.raw`Splitting solvent into $N$ smaller aliquots always outperforms one large extraction of volume $N V_{\mathrm{org}}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Calling a multi-atom homonuclear molecule like $\ce{O3}$ or $\ce{S8}$ a "compound"; it contains only one element, so it is a pure element (allotrope).`,
        String.raw`Thinking a clear solution like saltwater is a "pure compound" because it looks uniform; its composition can vary continuously, making it a homogeneous mixture.`,
      ],
    },
    {
      id: 'chem-1-4',
      chapterNumber: 1,
      sectionCode: '1.4',
      title: 'Measurement of Matter: The SI System, Derived Units, and Dimensional Analysis',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-1-3'],
      learningObjectives: [
        String.raw`List the seven **SI base units** and convert fluently across metric prefixes spanning femto ($10^{-15}$) to tera ($10^{12}$).`,
        String.raw`Construct derived chemical units for **volume** ($\mathrm{m^3, L, mL}$), **force** ($\mathrm{N}$), **pressure** ($\mathrm{Pa, bar, atm, mmHg}$), and **energy** ($\mathrm{J, kJ, cal, eV}$).`,
        String.raw`Execute multi-step **dimensional analysis (factor-label conversions)**, including squared/cubed geometric powers and equation dimensional checks.`,
      ],
      overviewTex: String.raw`Quantitative chemistry relies on the **International System of Units (SI)**, revised in $2019$ so every base unit is anchored directly to an exact invariant constant of nature ($c, h, e, k_B, N_A$). Pairing SI units with systematic **dimensional analysis** guarantees that every conversion factor cancels units algebraically and prevents subtle errors across squared areas and cubed volumes.`,
      lectureBlocks: [
        {
          id: 'chem-1-4-si-base',
          heading: '1. The Seven SI Base Units and Metric Prefixes',
          bodyTex: String.raw`Every physical quantity reduces algebraically to combinations of the seven **SI base units**:
$$\begin{array}{lll}
\textbf{Physical Quantity} & \textbf{SI Base Unit (Symbol)} & \textbf{Exact Defining Constant} \\
\hline
\text{Length } (l) & \text{meter } (\mathrm{m}) & c = 2.99792458 \times 10^8\;\mathrm{m\cdot s^{-1}} \\
\text{Mass } (m) & \text{kilogram } (\mathrm{kg}) & h = 6.62607015 \times 10^{-34}\;\mathrm{J\cdot s} \\
\text{Time } (t) & \text{second } (\mathrm{s}) & \Delta\nu_{\ce{Cs}} = 9.192631770 \times 10^9\;\mathrm{Hz} \\
\text{Temperature } (T) & \text{kelvin } (\mathrm{K}) & k_B = 1.380649 \times 10^{-23}\;\mathrm{J\cdot K^{-1}} \\
\text{Amount } (n) & \text{mole } (\mathrm{mol}) & N_A = 6.02214076 \times 10^{23}\;\mathrm{mol^{-1}} \\
\text{Electric current } (I) & \text{ampere } (\mathrm{A}) & e = 1.602176634 \times 10^{-19}\;\mathrm{C} \\
\text{Luminous intensity } (I_v) & \text{candela } (\mathrm{cd}) & K_{\mathrm{cd}} = 683\;\mathrm{lm\cdot W^{-1}}
\end{array}$$

Notice that **kilogram ($\mathrm{kg}$)**, not gram ($\mathrm{g}$), is the SI base unit of mass ($1\;\mathrm{kg} = 10^3\;\mathrm{g}$). Exponential decimal **SI prefixes** scale any unit uniformly:
$$\begin{array}{llllll}
\text{tera }(\mathrm{T}): 10^{12} & \text{giga }(\mathrm{G}): 10^{9} & \text{mega }(\mathrm{M}): 10^{6} & \text{kilo }(\mathrm{k}): 10^{3} & \text{deci }(\mathrm{d}): 10^{-1} & \text{centi }(\mathrm{c}): 10^{-2} \\
\text{milli }(\mathrm{m}): 10^{-3} & \text{micro }(\mu): 10^{-6} & \text{nano }(\mathrm{n}): 10^{-9} & \text{pico }(\mathrm{p}): 10^{-12} & \text{femto }(\mathrm{f}): 10^{-15} &
\end{array}$$`,
        },
        {
          id: 'chem-1-4-derived',
          heading: '2. Derived Units, Non-SI Equivalents, and Dimensional Analysis',
          bodyTex: String.raw`Combining base units produces essential chemical **derived units**:
\begin{itemize}
\item **Volume:** $1\;\mathrm{L} \equiv 1\;\mathrm{dm^3} = (10^{-1}\;\mathrm{m})^3 = 10^{-3}\;\mathrm{m^3}$, and $1\;\mathrm{mL} \equiv 1\;\mathrm{cm^3} = 10^{-6}\;\mathrm{m^3}$.
\item **Force & Energy:** $1\;\mathrm{N} = 1\;\mathrm{kg\cdot m\cdot s^{-2}}$, and $1\;\mathrm{J} = 1\;\mathrm{N\cdot m} = 1\;\mathrm{kg\cdot m^2\cdot s^{-2}}$ ($1\;\mathrm{cal} \equiv 4.184\;\mathrm{J}$ exactly).
\item **Pressure:** $1\;\mathrm{Pa} = 1\;\mathrm{N\cdot m^{-2}} = 1\;\mathrm{kg\cdot m^{-1}\cdot s^{-2}}$; $1\;\mathrm{bar} \equiv 10^5\;\mathrm{Pa}$; $1\;\mathrm{atm} \equiv 101325\;\mathrm{Pa} \equiv 760\;\mathrm{mmHg}$ (Torr).
\item **Atomic length:** $1\;\text{\AA} \equiv 10^{-10}\;\mathrm{m} = 0.1\;\mathrm{nm} = 100\;\mathrm{pm}$.
\end{itemize}

In the **factor-label method** (**dimensional analysis**), multiply the given quantity by unit fractions equal to unity so unwanted units cancel algebraically, raising the *entire* conversion factor to power $p$ whenever converting areas ($p=2$) or volumes ($p=3$):
\begin{equation}
\left(\dfrac{1\;\mathrm{m}}{10^2\;\mathrm{cm}}\right)^3 = \dfrac{1\;\mathrm{m^3}}{10^6\;\mathrm{cm^3}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-4-1',
          number: 'Example 1.4.1',
          title: 'Multi-Step Cubic Unit Conversion for Crystal Unit-Cell Volume',
          promptTex: String.raw`A silicon diamond-cubic unit cell has edge length $a = 5.431\;\text{\AA}$ ($V_{\mathrm{cell}} = a^3 = 160.2\;\text{\AA}^3$). Convert $V_{\mathrm{cell}}$ into cubic nanometers ($\mathrm{nm^3}$), cubic centimeters ($\mathrm{cm^3}$), and liters ($\mathrm{L}$).`,
          stepsNote: String.raw`Cube each linear conversion factor: $1\;\mathrm{nm} = 10\;\text{\AA}$ and $1\;\mathrm{cm} = 10^8\;\text{\AA}$.`,
          solutionTex: String.raw`\textbf{Step 1: Convert $\text{\AA}^3 \to \mathrm{nm^3}$.}
$$V_{\mathrm{cell}} = 160.2\;\text{\AA}^3 \times \left(\dfrac{1\;\mathrm{nm}}{10\;\text{\AA}}\right)^3 = 160.2 \times 10^{-3}\;\mathrm{nm^3} = 0.1602\;\mathrm{nm^3}.$$

\textbf{Step 2: Convert $\text{\AA}^3 \to \mathrm{cm^3}$.}
$$V_{\mathrm{cell}} = 160.2\;\text{\AA}^3 \times \left(\dfrac{10^{-8}\;\mathrm{cm}}{1\;\text{\AA}}\right)^3 = 160.2 \times 10^{-24}\;\mathrm{cm^3} = 1.602 \times 10^{-22}\;\mathrm{cm^3}.$$

\textbf{Step 3: Convert $\mathrm{cm^3} \to \mathrm{L}$.}
Since $1\;\mathrm{L} = 10^3\;\mathrm{cm^3}$:
$$V_{\mathrm{cell}} = 1.602 \times 10^{-22}\;\mathrm{cm^3} \times \dfrac{1\;\mathrm{L}}{10^3\;\mathrm{cm^3}} = 1.602 \times 10^{-25}\;\mathrm{L}.$$`,
        },
        {
          id: 'chem-ex-1-4-2',
          number: 'Example 1.4.2',
          title: 'Dimensional Analysis of Surface Adsorption Coverage & Pressure Units',
          promptTex: String.raw`(a) A catalytic platinum surface binds $2.40 \times 10^{15}\;\mathrm{molecules\cdot cm^{-2}}$ of carbon monoxide. Express this surface density in $\mathrm{mol\cdot m^{-2}}$ ($N_A = 6.022 \times 10^{23}\;\mathrm{mol^{-1}}$). (b) Convert a laboratory vacuum reading of $P = 2.50\;\mathrm{bar}$ into $\mathrm{atm}$ and $\mathrm{mmHg}$.`,
          stepsNote: String.raw`In (a), use $(10^2\;\mathrm{cm})^2 = 10^4\;\mathrm{cm^2}$ per $1\;\mathrm{m^2}$.`,
          solutionTex: String.raw`\textbf{Step 1: Part (a) Surface molar density.}
$$\Gamma_{\ce{CO}} = 2.40 \times 10^{15}\;\dfrac{\mathrm{molecules}}{\mathrm{cm^2}} \times \left(\dfrac{10^2\;\mathrm{cm}}{1\;\mathrm{m}}\right)^2 \times \dfrac{1\;\mathrm{mol}}{6.022 \times 10^{23}\;\mathrm{molecules}} = 3.99 \times 10^{-5}\;\mathrm{mol\cdot m^{-2}}.$$

\textbf{Step 2: Part (b) Pressure conversions.}
Since $1\;\mathrm{bar} = 10^5\;\mathrm{Pa}$ and $1\;\mathrm{atm} = 1.01325\times 10^5\;\mathrm{Pa} = 760\;\mathrm{mmHg}$:
$$P = 2.50\;\mathrm{bar} \times \dfrac{10^5\;\mathrm{Pa}}{1\;\mathrm{bar}} \times \dfrac{1\;\mathrm{atm}}{1.01325 \times 10^5\;\mathrm{Pa}} = 2.47\;\mathrm{atm},$$
$$P = 2.467\;\mathrm{atm} \times \dfrac{760\;\mathrm{mmHg}}{1\;\mathrm{atm}} = 1.88 \times 10^3\;\mathrm{mmHg}.$$`,
        },
        {
          id: 'chem-ex-1-4-3',
          number: 'Example 1.4.3',
          title: 'Checking Dimensional Homogeneity of Gas-Law Constants',
          promptTex: String.raw`Show that the universal gas constant $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ equals $0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$ by converting $\mathrm{J}$ into $\mathrm{L\cdot atm}$.`,
          stepsNote: String.raw`Verify $1\;\mathrm{L\cdot atm} = (10^{-3}\;\mathrm{m^3})(101325\;\mathrm{N\cdot m^{-2}}) = 101.325\;\mathrm{J}$.`,
          solutionTex: String.raw`\textbf{Step 1: Compute the $\mathrm{L\cdot atm}$ equivalent in joules.}
$$1\;\mathrm{L\cdot atm} = \left(10^{-3}\;\mathrm{m^3}\right)\left(1.01325 \times 10^5\;\dfrac{\mathrm{N}}{\mathrm{m^2}}\right) = 101.325\;\mathrm{N\cdot m} = 101.325\;\mathrm{J}.$$
\textbf{Step 2: Divide $R$ in SI units by $101.325\;\mathrm{J/(L\cdot atm)}$.}
$$R = 8.31446\;\dfrac{\mathrm{J}}{\mathrm{mol\cdot K}} \times \dfrac{1\;\mathrm{L\cdot atm}}{101.325\;\mathrm{J}} = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-4-1',
          number: '1.7',
          title: 'Metric Prefix & Speed Scaling',
          difficulty: 'Foundational',
          promptTex: String.raw`Express the average speed of an $\ce{N2}$ molecule at $25^\circ\mathrm{C}$, $v_{\mathrm{avg}} = 475\;\mathrm{m\cdot s^{-1}}$, in (a) $\mathrm{km\cdot h^{-1}}$ and (b) $\mathrm{pm\cdot fs^{-1}}$ ($1\;\mathrm{pm} = 10^{-12}\;\mathrm{m}$, $1\;\mathrm{fs} = 10^{-15}\;\mathrm{s}$).`,
          hintTex: String.raw`Note $1\;\mathrm{m\cdot s^{-1}} = 3.6\;\mathrm{km\cdot h^{-1}}$ and $\dfrac{10^{12}\;\mathrm{pm}}{10^{15}\;\mathrm{fs}} = 10^{-3}\;\mathrm{pm\cdot fs^{-1}}$.`,
          solutionTex: String.raw`(a) $475\;\dfrac{\mathrm{m}}{\mathrm{s}} \times \dfrac{1\;\mathrm{km}}{10^3\;\mathrm{m}} \times \dfrac{3600\;\mathrm{s}}{1\;\mathrm{h}} = 1.71 \times 10^3\;\mathrm{km\cdot h^{-1}}$.
(b) $475\;\dfrac{\mathrm{m}}{\mathrm{s}} \times \dfrac{10^{12}\;\mathrm{pm}}{1\;\mathrm{m}} \times \dfrac{1\;\mathrm{s}}{10^{15}\;\mathrm{fs}} = 0.475\;\mathrm{pm\cdot fs^{-1}}$.`,
        },
        {
          id: 'chem-pp-1-4-2',
          number: '1.8',
          title: 'Rainfall Volume & Watershed Mass',
          difficulty: 'Standard',
          promptTex: String.raw`A storm drops $2.54\;\mathrm{cm}$ ($1.00\;\mathrm{in}$) of rain uniformly across a circular watershed of radius $r = 1.50\;\mathrm{km}$. Calculate the total volume of rainwater in $\mathrm{m^3}$ and liters ($\mathrm{L}$).`,
          hintTex: String.raw`Convert both $r$ ($1500\;\mathrm{m}$) and depth $h$ ($0.0254\;\mathrm{m}$) to meters before computing $V = \pi r^2 h$.`,
          solutionTex: String.raw`$$V = \pi (1500\;\mathrm{m})^2 (0.0254\;\mathrm{m}) = 1.795 \times 10^5\;\mathrm{m^3} \times \dfrac{10^3\;\mathrm{L}}{1\;\mathrm{m^3}} = 1.80 \times 10^8\;\mathrm{L}.$$`,
        },
        {
          id: 'chem-pp-1-4-3',
          number: '1.9',
          title: 'Dimensional Deduction of Diffusion Constant Units',
          difficulty: 'Derivation',
          promptTex: String.raw`Fick's second law governs solute spreading via $\dfrac{\partial c}{\partial t} = D\,\dfrac{\partial^2 c}{\partial x^2}$, where $c$ is concentration ($\mathrm{mol\cdot m^{-3}}$), $t$ is time ($\mathrm{s}$), and $x$ is position ($\mathrm{m}$). Deduce the exact SI units of the diffusion coefficient $D$.`,
          hintTex: String.raw`Cancel $[c]$ from both sides and solve $[D] = \dfrac{[x]^2}{[t]}$.`,
          solutionTex: String.raw`Equating dimensions on both sides gives $\dfrac{[c]}{\mathrm{s}} = [D]\,\dfrac{[c]}{\mathrm{m^2}} \implies [D] = \mathrm{m^2\cdot s^{-1}}$ (commonly reported in $\mathrm{cm^2\cdot s^{-1}}$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Exact Volume Equivalences',
          formulaTex: String.raw`1\;\mathrm{L} = 1\;\mathrm{dm^3} = 10^{-3}\;\mathrm{m^3} = 10^3\;\mathrm{cm^3} = 10^3\;\mathrm{mL}`,
          conditionNote: String.raw`$1\;\mathrm{mL} \equiv 1\;\mathrm{cm^3}$ exactly.`,
        },
        {
          name: 'Pressure & Energy Benchmarks',
          formulaTex: String.raw`1\;\mathrm{atm} = 101325\;\mathrm{Pa} = 1.01325\;\mathrm{bar} = 760\;\mathrm{mmHg}, \qquad 1\;\mathrm{cal} = 4.184\;\mathrm{J}`,
          conditionNote: String.raw`Standard IUPAC pressure reference is $1\;\mathrm{bar} = 10^5\;\mathrm{Pa}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to cube linear conversion factors when converting volumes (e.g., using $10^2$ instead of $10^6$ for $\mathrm{m^3 \to cm^3}$).`,
        String.raw`Writing $10^{-3}\;\mathrm{kg} = 1\;\mathrm{mg}$ instead of $1\;\mathrm{g}$ (remember $\mathrm{kilo}$ already holds $10^3\;\mathrm{g}$, so $1\;\mathrm{mg} = 10^{-6}\;\mathrm{kg}$).`,
      ],
    },
    {
      id: 'chem-1-5',
      chapterNumber: 1,
      sectionCode: '1.5',
      title: 'Density, Solution Mass Percent Composition, and Temperature Scales',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-1-4'],
      learningObjectives: [
        String.raw`Apply density $\rho = \dfrac{m}{V}$ as an intensive identifier and algebraic conversion factor for pure solids, liquids, and irregular displaced volumes.`,
        String.raw`Combine solution density $\rho_{\mathrm{sol}}$ with mass percent $w\%$ to compute pure solute mass or required solution volume, and analyze two-component alloy/mixture densities.`,
        String.raw`Convert temperatures and temperature intervals seamlessly across Kelvin ($T_{\mathrm{K}}$), Celsius ($t_{^\circ\mathrm{C}}$), and Fahrenheit ($t_{^\circ\mathrm{F}}$).`,
      ],
      overviewTex: String.raw`Density ($\rho = \dfrac{m}{V}$) provides an immediate bridge between the mass weighed on an analytical balance and the volume dispensed from a volumetric pipette or burette. Coupled with **mass percent composition** ($w\%$) for aqueous reagents and **Kelvin/Celsius/Fahrenheit** conversions for thermal conditions, density calculations form the backbone of quantitative laboratory stoichiometry.`,
      lectureBlocks: [
        {
          id: 'chem-1-5-density',
          heading: '1. Density, Buoyancy, and Thermal Expansion',
          bodyTex: String.raw`Density is the intensive mass-to-volume ratio:
\begin{equation}
\rho = \dfrac{m}{V} \implies m = \rho V, \qquad V = \dfrac{m}{\rho}.
\end{equation}
An object immersed in a fluid of density $\rho_{\mathrm{fluid}}$ sinks if $\rho_{\mathrm{obj}} > \rho_{\mathrm{fluid}}$ and floats if $\rho_{\mathrm{obj}} < \rho_{\mathrm{fluid}}$. For an irregular insoluble solid placed in a graduated cylinder or pycnometer, its volume equals the displaced liquid volume $V_{\mathrm{solid}} = V_{\mathrm{final}} - V_{\mathrm{initial}}$.

Because heating increases thermal vibration amplitude, most substances expand upon warming ($\Delta V > 0$), causing $\rho(T)$ to decrease slightly with temperature. Water displays a notable anomaly: hydrogen-bonded open tetrahedral clustering makes liquid water reach maximum density $\rho_{\max} = 0.99997\;\mathrm{g\cdot cm^{-3}}$ at $3.98^\circ\mathrm{C}$, while hexagonal ice ($\rho = 0.917\;\mathrm{g\cdot cm^{-3}}$ at $0^\circ\mathrm{C}$) floats on liquid water.`,
        },
        {
          id: 'chem-1-5-percent-comp',
          heading: '2. Mass Percent Composition and Mixture Density Algebra',
          bodyTex: String.raw`Commercial aqueous acids, bases, and metal alloys are specified by **mass percent** $w_A\% = \dfrac{m_A}{m_{\mathrm{total}}} \times 100\%$. Pairing $w_A\%$ with **solution density** $\rho_{\mathrm{sol}} = \dfrac{m_{\mathrm{sol}}}{V_{\mathrm{sol}}}$ gives the mass concentration of solute $A$ in a single chain:
\begin{equation}
m_A = \left(\dfrac{w_A\%}{100\%}\right) m_{\mathrm{sol}} = \left(\dfrac{w_A\%}{100\%}\right) \rho_{\mathrm{sol}} V_{\mathrm{sol}}.
\end{equation}
Conversely, for an ideal binary mixture of components $1$ and $2$ with negligible excess volume of mixing ($V_{\mathrm{mix}} \approx V_1 + V_2 = \dfrac{m_1}{\rho_1} + \dfrac{m_2}{\rho_2}$), the inverse mixture density is the mass-fraction weighted harmonic mean:
\begin{equation}
\dfrac{1}{\rho_{\mathrm{mix}}} = \dfrac{w_1}{\rho_1} + \dfrac{w_2}{\rho_2} \qquad (w_1 + w_2 = 1).
\end{equation}`,
        },
        {
          id: 'chem-1-5-temperature',
          heading: '3. Absolute Kelvin, Celsius, and Fahrenheit Scales (Points vs. Intervals)',
          bodyTex: String.raw`Temperature measures the average translational kinetic energy of microscopic degrees of freedom and sets the direction of spontaneous heat flow. While Celsius ($t_{^\circ\mathrm{C}}$) and Fahrenheit ($t_{^\circ\mathrm{F}}$) anchor against water's $1\;\mathrm{atm}$ freezing ($0^\circ\mathrm{C} \equiv 32^\circ\mathrm{F}$) and boiling ($100^\circ\mathrm{C} \equiv 212^\circ\mathrm{F}$) points, **Kelvin ($T_{\mathrm{K}}$)** is the absolute thermodynamic scale starting at $0\;\mathrm{K} \equiv -273.15^\circ\mathrm{C}$:
\begin{equation}
T_{\mathrm{K}} = t_{^\circ\mathrm{C}} + 273.15, \qquad t_{^\circ\mathrm{F}} = \dfrac{9}{5}\,t_{^\circ\mathrm{C}} + 32, \qquad t_{^\circ\mathrm{C}} = \dfrac{5}{9}\left(t_{^\circ\mathrm{F}} - 32\right).
\end{equation}
Crucially, when converting a **temperature interval** $\Delta t = t_2 - t_1$, the additive offsets $+273.15$ and $+32$ cancel identically:
\begin{equation}
\Delta T_{\mathrm{K}} = \Delta t_{^\circ\mathrm{C}}, \qquad \Delta t_{^\circ\mathrm{F}} = \dfrac{9}{5}\,\Delta t_{^\circ\mathrm{C}}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-5-1',
          number: 'Example 1.5.1',
          title: 'Pycnometer Density & Gold-Silver Alloy Composition',
          promptTex: String.raw`(a) An empty $25.00\;\mathrm{mL}$ pycnometer weighs $28.450\;\mathrm{g}$. Filled with pure ethanol ($\rho_{\mathrm{EtOH}} = 0.7893\;\mathrm{g\cdot mL^{-1}}$ at $20^\circ\mathrm{C}$), it weighs $48.183\;\mathrm{g}$. Adding $36.240\;\mathrm{g}$ of a metal alloy sample, refilling to the $25.00\;\mathrm{mL}$ mark with ethanol, and reweighing gives $82.578\;\mathrm{g}$. Determine the alloy's density. (b) Assuming the alloy is an ideal gold ($\rho_{\ce{Au}} = 19.32\;\mathrm{g\cdot cm^{-3}}$) and silver ($\rho_{\ce{Ag}} = 10.49\;\mathrm{g\cdot cm^{-3}}$) solid solution, find its mass percent gold.`,
          stepsNote: String.raw`In (a), compute exact pycnometer volume from ethanol mass, then subtract remaining ethanol volume from $V_{\mathrm{pyc}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Exact pycnometer volume.}
$$m_{\mathrm{EtOH,full}} = 48.183 - 28.450 = 19.733\;\mathrm{g} \implies V_{\mathrm{pyc}} = \dfrac{19.733\;\mathrm{g}}{0.7893\;\mathrm{g\cdot mL^{-1}}} = 25.001\;\mathrm{mL}.$$

\textbf{Step 2: Volume and density of the alloy sample.}
Mass of ethanol remaining alongside the $36.240\;\mathrm{g}$ alloy:
$$m_{\mathrm{EtOH,rem}} = 82.578 - 28.450 - 36.240 = 17.888\;\mathrm{g} \implies V_{\mathrm{EtOH,rem}} = \dfrac{17.888\;\mathrm{g}}{0.7893\;\mathrm{g\cdot mL^{-1}}} = 22.663\;\mathrm{mL}.$$
Thus the displaced alloy volume and density are:
$$V_{\mathrm{alloy}} = 25.001 - 22.663 = 2.338\;\mathrm{mL} = 2.338\;\mathrm{cm^3}, \qquad \rho_{\mathrm{alloy}} = \dfrac{36.240\;\mathrm{g}}{2.338\;\mathrm{cm^3}} = 15.50\;\mathrm{g\cdot cm^{-3}}.$$

\textbf{Step 3: Mass percent gold in the ideal $\ce{Au/Ag}$ alloy.}
Applying $\dfrac{1}{\rho_{\mathrm{alloy}}} = \dfrac{w_{\ce{Au}}}{\rho_{\ce{Au}}} + \dfrac{1 - w_{\ce{Au}}}{\rho_{\ce{Ag}}}$ with $w_{\ce{Ag}} = 1 - w_{\ce{Au}}$:
$$\dfrac{1}{15.50} = \dfrac{w_{\ce{Au}}}{19.32} + \dfrac{1 - w_{\ce{Au}}}{10.49} \implies 0.064516 = 0.095329 - 0.043569\,w_{\ce{Au}} \implies w_{\ce{Au}} = 0.707\;(70.7\%\;\ce{Au}).$$`,
        },
        {
          id: 'chem-ex-1-5-2',
          number: 'Example 1.5.2',
          title: String.raw`Dispensing Pure $\ce{H2SO4}$ from Concentrated Aqueous Reagent`,
          promptTex: String.raw`Concentrated aqueous sulfuric acid is $96.0\%\;\ce{H2SO4}$ by mass with density $\rho_{\mathrm{sol}} = 1.84\;\mathrm{g\cdot mL^{-1}}$. (a) How many grams of pure $\ce{H2SO4}$ reside in $1.00\;\mathrm{L}$ of this reagent? (b) What volume of concentrated acid supplies $125.0\;\mathrm{g}$ of pure $\ce{H2SO4}$?`,
          stepsNote: String.raw`Multiply total solution mass by $\dfrac{96.0}{100.0}$ for (a), and divide pure solute mass by $0.960\,\rho_{\mathrm{sol}}$ for (b).`,
          solutionTex: String.raw`\textbf{Step 1: Pure $\ce{H2SO4}$ per liter.}
$$m_{\ce{H2SO4}} = 1000\;\mathrm{mL\;sol} \times \dfrac{1.84\;\mathrm{g\;sol}}{1\;\mathrm{mL\;sol}} \times \dfrac{96.0\;\mathrm{g\;\ce{H2SO4}}}{100.0\;\mathrm{g\;sol}} = 1766\;\mathrm{g} = 1.77\;\mathrm{kg\;\ce{H2SO4}}.$$

\textbf{Step 2: Volume supplying $125.0\;\mathrm{g}$ of $\ce{H2SO4}$.}
$$V_{\mathrm{sol}} = 125.0\;\mathrm{g\;\ce{H2SO4}} \times \dfrac{100.0\;\mathrm{g\;sol}}{96.0\;\mathrm{g\;\ce{H2SO4}}} \times \dfrac{1\;\mathrm{mL\;sol}}{1.84\;\mathrm{g\;sol}} = 70.8\;\mathrm{mL}.$$`,
        },
        {
          id: 'chem-ex-1-5-3',
          number: 'Example 1.5.3',
          title: String.raw`Temperature Points vs. Temperature Intervals Across $\mathrm{K}$, $^\circ\mathrm{C}$, and $^\circ\mathrm{F}$`,
          promptTex: String.raw`(a) Liquid nitrogen boils at $T_b = 77.36\;\mathrm{K}$ at $1\;\mathrm{atm}$. Express this boiling point in $^\circ\mathrm{C}$ and $^\circ\mathrm{F}$. (b) A calorimeter water bath warms from $21.40^\circ\mathrm{C}$ to $28.90^\circ\mathrm{C}$. Express the temperature rise $\Delta t$ in $\mathrm{K}$, $^\circ\mathrm{C}$, and $^\circ\mathrm{F}$.`,
          stepsNote: String.raw`In (b), do *not* add $32$ or $273.15$ to a *temperature difference* $\Delta t$.`,
          solutionTex: String.raw`\textbf{Step 1: Part (a) Boiling point conversion.}
$$t_{^\circ\mathrm{C}} = 77.36 - 273.15 = -195.79^\circ\mathrm{C}, \qquad t_{^\circ\mathrm{F}} = \dfrac{9}{5}(-195.79) + 32 = -320.42^\circ\mathrm{F}.$$

\textbf{Step 2: Part (b) Temperature rise $\Delta t$.}
$$\Delta t_{^\circ\mathrm{C}} = 28.90^\circ\mathrm{C} - 21.40^\circ\mathrm{C} = +7.50^\circ\mathrm{C} = +7.50\;\mathrm{K},$$
$$\Delta t_{^\circ\mathrm{F}} = \dfrac{9}{5}(7.50^\circ\mathrm{C}) = +13.50^\circ\mathrm{F}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-5-1',
          number: '1.10',
          title: 'Cross-Over Temperature of Celsius and Fahrenheit',
          difficulty: 'Foundational',
          promptTex: String.raw`Find the unique temperature at which the Celsius and Fahrenheit thermometers display the exact same numerical value ($t_{^\circ\mathrm{C}} = t_{^\circ\mathrm{F}}$), and convert that temperature to Kelvin.`,
          hintTex: String.raw`Substitute $x = t_{^\circ\mathrm{C}} = t_{^\circ\mathrm{F}}$ into $x = \dfrac{9}{5}x + 32$.`,
          solutionTex: String.raw`$$x - \dfrac{9}{5}x = 32 \implies -\dfrac{4}{5}x = 32 \implies x = -40.0^\circ\mathrm{C} = -40.0^\circ\mathrm{F}, \qquad T_{\mathrm{K}} = -40.0 + 273.15 = 233.15\;\mathrm{K}.$$`,
        },
        {
          id: 'chem-pp-1-5-2',
          number: '1.11',
          title: 'Acetic Acid Mass Percent & Density Problem',
          difficulty: 'Standard',
          promptTex: String.raw`Commercial vinegar is an aqueous solution containing $5.00\%$ acetic acid ($\ce{CH3COOH}$) by mass with $\rho_{\mathrm{sol}} = 1.005\;\mathrm{g\cdot mL^{-1}}$. How many milliliters of vinegar contain $15.0\;\mathrm{g}$ of pure acetic acid?`,
          hintTex: String.raw`Convert solute mass $\to$ vinegar mass $\to$ vinegar volume.`,
          solutionTex: String.raw`$$V_{\mathrm{vinegar}} = 15.0\;\mathrm{g\;\ce{CH3COOH}} \times \dfrac{100.0\;\mathrm{g\;vinegar}}{5.00\;\mathrm{g\;\ce{CH3COOH}}} \times \dfrac{1\;\mathrm{mL}}{1.005\;\mathrm{g}} = 299\;\mathrm{mL}.$$`,
        },
        {
          id: 'chem-pp-1-5-3',
          number: '1.12',
          title: 'Volume Thermal Expansion & Density Drop',
          difficulty: 'Derivation',
          promptTex: String.raw`A liquid's volume expands linearly with small temperature rises via $V(T) = V_0\left[1 + \beta\,(T - T_0)\right]$, where $\beta$ is the volumetric thermal expansion coefficient ($\mathrm{K^{-1}}$). Derive an expression for the density $\rho(T)$ in terms of $\rho_0 = \rho(T_0)$ and show its first-order approximation for $\beta \Delta T \ll 1$.`,
          hintTex: String.raw`Mass $m$ is conserved upon heating, so $\rho(T) = \dfrac{m}{V(T)}$, and use $\dfrac{1}{1+u} \approx 1 - u$.`,
          solutionTex: String.raw`$$\rho(T) = \dfrac{m}{V_0\left[1 + \beta\Delta T\right]} = \dfrac{\rho_0}{1 + \beta\Delta T} \approx \rho_0\left(1 - \beta\Delta T\right).$$
For ethanol ($\beta = 1.12\times 10^{-3}\;\mathrm{K^{-1}}$), warming by $+20\;\mathrm{K}$ decreases density by approximately $2.2\%$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Solution Solute Mass from Density & w%',
          formulaTex: String.raw`m_A = \left(\dfrac{w_A\%}{100\%}\right) \rho_{\mathrm{sol}} V_{\mathrm{sol}}`,
          conditionNote: String.raw`Ensure matching volume units between $\rho_{\mathrm{sol}}$ and $V_{\mathrm{sol}}$.`,
        },
        {
          name: 'Ideal Additive-Volume Mixture Density',
          formulaTex: String.raw`\dfrac{1}{\rho_{\mathrm{mix}}} = \dfrac{w_1}{\rho_1} + \dfrac{w_2}{\rho_2}`,
          conditionNote: String.raw`Valid when excess volume of mixing $\Delta_{\mathrm{mix}} V \approx 0$ (e.g. ideal alloys).`,
        },
        {
          name: 'Temperature Scale Conversions',
          formulaTex: String.raw`T_{\mathrm{K}} = t_{^\circ\mathrm{C}} + 273.15, \qquad t_{^\circ\mathrm{F}} = \dfrac{9}{5}t_{^\circ\mathrm{C}} + 32, \qquad \Delta t_{^\circ\mathrm{F}} = \dfrac{9}{5}\Delta t_{^\circ\mathrm{C}}`,
          conditionNote: String.raw`Never add $273.15$ or $32$ when converting a temperature *difference* $\Delta T$.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating the density of an aqueous acid solution (e.g., $1.84\;\mathrm{g\cdot mL^{-1}}$ for $96\%\;\ce{H2SO4}$) as grams of pure solute per $\mathrm{mL}$ instead of grams of *solution* per $\mathrm{mL}$.`,
        String.raw`Using $+32$ when converting a temperature interval $\Delta t_{^\circ\mathrm{C}} \to \Delta t_{^\circ\mathrm{F}}$.`,
      ],
    },
    {
      id: 'chem-1-6',
      chapterNumber: 1,
      sectionCode: '1.6',
      title: 'Uncertainties in Measurement, Significant Figures, and Error Propagation',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-1-5'],
      mathConnections: [
        {
          sectionId: '16-4',
          sectionCode: '16.4',
          label: 'Error Propagation & Least Squares',
          context: 'Quadrature propagation of random instrument errors via partial derivatives.',
        },
        {
          sectionId: '16-2',
          sectionCode: '16.2',
          label: 'Sample Moments & Standard Deviation',
          context: 'Define sample mean and standard deviation across replicate measurements.',
        },
      ],
      learningObjectives: [
        String.raw`Separate **random error** (precision, measured by standard deviation $s$) from **systematic error** (accuracy bias against a certified reference $\mu_{\mathrm{true}}$).`,
        String.raw`Count significant figures unambiguously (exact numbers, leading/captive/trailing zeros, scientific notation) and propagate them through addition/subtraction, multiplication/division, multi-step guard digits, and $\log_{10}$/antilogarithms.`,
        String.raw`Compute exact **quadrature uncertainty propagation** $\sigma_f = \sqrt{\sum_i \left(\dfrac{\partial f}{\partial x_i}\sigma_{x_i}\right)^2}$ for sums, products, powers, and densities.`,
      ],
      overviewTex: String.raw`No physical measurement is infinitely sharp: every balance, burette, and spectrometer reading reflects finite scale resolution and stochastic noise. **Significant figures** provide rapid pencil-and-paper rounding discipline (including the crucial mantissa rule for logarithmic scales like $\mathrm{pH}$), while **Gaussian quadrature error propagation** gives rigorous confidence intervals across multi-variable laboratory calculations.`,
      lectureBlocks: [
        {
          id: 'chem-1-6-accuracy-precision',
          heading: '1. Systematic vs. Random Errors, Precision, and Accuracy',
          bodyTex: String.raw`Given $N$ replicate measurements $\{x_1, x_2, \dots, x_N\}$, their **sample mean** $\bar{x}$ and **sample standard deviation** $s$ quantify central tendency and random scatter:
\begin{equation}
\bar{x} = \dfrac{1}{N}\sum_{i=1}^{N} x_i, \qquad s = \sqrt{\dfrac{1}{N - 1}\sum_{i=1}^{N}(x_i - \bar{x})^2}.
\end{equation}
\begin{itemize}
\item **Precision** measures reproducibility among replicates (small $s$; governed by **random error**, reduced as $\dfrac{s}{\sqrt{N}}$ by averaging more trials).
\item **Accuracy** measures closeness of $\bar{x}$ to the true value $\mu_{\mathrm{true}}$ (small bias $|\bar{x} - \mu_{\mathrm{true}}|$; degraded by **systematic errors** such as an uncalibrated tare or misread meniscus, which averaging replicates *never* eliminates).
\end{itemize}`,
        },
        {
          id: 'chem-1-6-sigfigs',
          heading: '2. Significant Figures and Logarithmic Rounding Rules',
          bodyTex: String.raw`**Counting Significant Figures:**
\begin{itemize}
\item All nonzero digits ($1\text{ to }9$) and **captive zeros** between nonzero digits ($1004 \implies 4\;\text{SF}$) are significant.
\item **Leading zeros** ($0.00420 \implies 3\;\text{SF}$) merely locate the decimal point and are *never* significant.
\item **Trailing zeros** are significant *only* if a decimal point is explicitly present ($12.00 \implies 4\;\text{SF}$; $1.20\times 10^3 \implies 3\;\text{SF}$; ambiguous "$1200$" should be written in scientific notation).
\item **Exact numbers** (counted objects: $12$ atoms; defined constants: $1\;\mathrm{in} \equiv 2.54\;\mathrm{cm}$, $1000\;\mathrm{mL} \equiv 1\;\mathrm{L}$, stoichiometric integers) have $\infty$ sig figs and never limit rounding.
\end{itemize}

**Arithmetic & Logarithm Rules:**
\begin{enumerate}
\item **Addition / Subtraction:** Retain the **fewest decimal places** (align decimal columns, e.g. $14.28 - 14.01 = 0.27$).
\item **Multiplication / Division:** Retain the **fewest total significant figures**.
\item **Logarithms ($\log_{10} x$) & Antilogarithms ($10^y$):** The number of significant figures in $x$ equals the number of **decimal places (mantissa digits)** in $y = \log_{10} x$ (the integer characteristic sets the power of $10$, not precision).
\item **Multi-Step Guard Digits:** Retain $1\text{ to }2$ extra guard digits through all intermediate steps and round **only once** at the end.
\end{enumerate}`,
        },
        {
          id: 'chem-1-6-propagation',
          heading: '3. Rigorous Quadrature Error Propagation',
          bodyTex: String.raw`For any smooth differentiable function $f(x_1, x_2, \dots, x_k)$ of independent uncertain measurements $x_i \pm \sigma_{x_i}$:
\begin{equation}
\sigma_f = \sqrt{\sum_{i=1}^{k}\left(\dfrac{\partial f}{\partial x_i}\,\sigma_{x_i}\right)^2}.
\end{equation}
Specializing to the core algebraic forms used throughout general chemistry yields:
\begin{itemize}
\item **Sums & Differences ($f = a x \pm b y$):** $\sigma_f = \sqrt{(a\sigma_x)^2 + (b\sigma_y)^2}$.
\item **Products, Quotients & Powers ($f = c\, x^p y^q$):**
\begin{equation}
\dfrac{\sigma_f}{|f|} = \sqrt{\left(p\,\dfrac{\sigma_x}{x}\right)^2 + \left(q\,\dfrac{\sigma_y}{y}\right)^2}.
\end{equation}
\item **Base-$10$ Logarithm ($y = \log_{10} x$):** $\sigma_y = \dfrac{1}{\ln 10}\dfrac{\sigma_x}{x} \approx 0.43429\,\dfrac{\sigma_x}{x}$.
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-1-6-1',
          number: 'Example 1.6.1',
          title: 'Statistical Mean, Standard Deviation, Accuracy, and Precision',
          promptTex: String.raw`Two analysts titrate a certified standard sodium carbonate sample whose true mass percent purity is $\mu_{\mathrm{true}} = 99.50\%$:
\begin{itemize}
\item Analyst 1 trials: $99.48\%,\;99.52\%,\;99.47\%,\;99.53\%$.
\item Analyst 2 trials: $97.12\%,\;97.10\%,\;97.14\%,\;97.12\%$.
\end{itemize}
Compute $\bar{x}$ and $s$ for each analyst and diagnose accuracy vs. precision.`,
          stepsNote: String.raw`Use $\bar{x} = \dfrac{1}{4}\sum x_i$ and $s = \sqrt{\dfrac{1}{3}\sum (x_i - \bar{x})^2}$ (note $N-1 = 3$).`,
          solutionTex: String.raw`\textbf{Step 1: Analyst 1 statistics.}
$$\bar{x}_1 = \dfrac{99.48 + 99.52 + 99.47 + 99.53}{4} = 99.500\%,$$
$$s_1 = \sqrt{\dfrac{(-0.02)^2 + (0.02)^2 + (-0.03)^2 + (0.03)^2}{3}} = \sqrt{\dfrac{0.0026}{3}} = 0.029\%.$$
Analyst 1 has **high accuracy** ($\bar{x}_1 = \mu_{\mathrm{true}}$) and **good precision**.

\textbf{Step 2: Analyst 2 statistics.}
$$\bar{x}_2 = 97.120\%, \qquad s_2 = \sqrt{\dfrac{0 + (-0.02)^2 + (0.02)^2 + 0}{3}} = 0.016\%.$$
Analyst 2 actually achieves **higher precision** ($s_2 < s_1$) yet suffers poor **accuracy** ($-2.38\%$ systematic bias, likely an unstandardized titrant or leaky burette).`,
        },
        {
          id: 'chem-ex-1-6-2',
          number: 'Example 1.6.2',
          title: 'Mixed Arithmetic, Logarithms, and Guard Digits',
          promptTex: String.raw`Evaluate each expression to the strictly correct number of significant figures:
\begin{enumerate}
\item $y_1 = \dfrac{(14.28 - 14.01)\;\mathrm{g}}{2.456\;\mathrm{mL}}$
\item $\mathrm{pH} = -\log_{10}\left(4.18 \times 10^{-3}\right)$
\item $[\ce{H^+}] = 10^{-\mathrm{pH}}$ when a calibrated meter reads $\mathrm{pH} = 5.42$.
\end{enumerate}`,
          stepsNote: String.raw`Track decimal places across subtraction in (1), mantissa digits in (2), and inverse mantissa digits in (3).`,
          solutionTex: String.raw`\textbf{Step 1: Mixed subtraction/division ($y_1$).}
Subtraction first: $14.28 - 14.01 = 0.27\;\mathrm{g}$ (two decimal places $\implies$ only **$2$ significant figures** remain). Dividing:
$$y_1 = \dfrac{0.27\;\mathrm{g}}{2.456\;\mathrm{mL}} = 0.10993\;\mathrm{g\cdot mL^{-1}} \longrightarrow 0.11\;\mathrm{g\cdot mL^{-1}}\quad (2\;\text{SF}).$$

\textbf{Step 2: Base-$10$ logarithm ($\mathrm{pH}$).}
$4.18 \times 10^{-3}$ carries **$3$ significant figures**, so $\mathrm{pH}$ keeps **$3$ decimal places**:
$$\mathrm{pH} = -\log_{10}(4.18 \times 10^{-3}) = 2.3788 \longrightarrow 2.379.$$

\textbf{Step 3: Antilogarithm ($[\ce{H^+}]$).}
$\mathrm{pH} = 5.42$ has **$2$ decimal places** after the decimal point (the "$5$" is purely the exponent characteristic), so $[\ce{H^+}]$ carries **$2$ significant figures**:
$$[\ce{H^+}] = 10^{-5.42} = 3.802 \times 10^{-6}\;\mathrm{M} \longrightarrow 3.8 \times 10^{-6}\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-ex-1-6-3',
          number: 'Example 1.6.3',
          title: 'Cylinder Density & Propagated Uncertainty (Squaring Variable Errors)',
          promptTex: String.raw`A solid brass cylinder has mass $m = 52.34 \pm 0.01\;\mathrm{g}$, diameter $d = 1.600 \pm 0.005\;\mathrm{cm}$, and height $h = 3.05 \pm 0.01\;\mathrm{cm}$. Using $\rho = \dfrac{m}{\pi (d/2)^2 h} = \dfrac{4m}{\pi d^2 h}$, calculate $\rho$ and its propagated uncertainty $\sigma_\rho$.`,
          stepsNote: String.raw`Because $\rho \propto d^{-2}$, the relative diameter error $\dfrac{\sigma_d}{d}$ gets multiplied by **$2$** inside the quadrature sum.`,
          solutionTex: String.raw`\textbf{Step 1: Nominal density.}
$$\rho = \dfrac{4(52.34\;\mathrm{g})}{\pi (1.600\;\mathrm{cm})^2 (3.05\;\mathrm{cm})} = \dfrac{209.36}{24.5296} = 8.535\;\mathrm{g\cdot cm^{-3}}.$$

\textbf{Step 2: Relative quadrature error.}
$$\dfrac{\sigma_\rho}{\rho} = \sqrt{\left(\dfrac{\sigma_m}{m}\right)^2 + \left(2\,\dfrac{\sigma_d}{d}\right)^2 + \left(\dfrac{\sigma_h}{h}\right)^2}$$
$$= \sqrt{\left(\dfrac{0.01}{52.34}\right)^2 + \left(2\cdot\dfrac{0.005}{1.600}\right)^2 + \left(\dfrac{0.01}{3.05}\right)^2} = \sqrt{(1.91\times 10^{-4})^2 + (6.25\times 10^{-3})^2 + (3.28\times 10^{-3})^2}$$
$$= \sqrt{3.65\times 10^{-8} + 3.91\times 10^{-5} + 1.08\times 10^{-5}} = 7.06 \times 10^{-3}\;(0.71\%).$$

\textbf{Step 3: Absolute uncertainty.}
$$\sigma_\rho = (8.535)(7.06\times 10^{-3}) = 0.060\;\mathrm{g\cdot cm^{-3}} \implies \rho = 8.54 \pm 0.06\;\mathrm{g\cdot cm^{-3}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-1-6-1',
          number: '1.13',
          title: 'Significant Figures Across Multi-Step Arithmetic',
          difficulty: 'Foundational',
          promptTex: String.raw`Round the final answer to the proper number of significant figures without rounding intermediate values:
$$Z = \dfrac{(102.45 + 1.2)\;\mathrm{g}}{24.60\;\mathrm{mL} - 19.35\;\mathrm{mL}}.$$`,
          hintTex: String.raw`Numerator keeps $1$ decimal place ($4$ SF); denominator keeps $2$ decimal places ($3$ SF).`,
          solutionTex: String.raw`Numerator: $102.45 + 1.2 = 103.65 \to 103.7$ ($1$ decimal place $\implies 4$ SF; keep $103.65$ as guard). Denominator: $24.60 - 19.35 = 5.25$ ($2$ decimal places $\implies 3$ SF). Dividing with guard digit: $Z = \dfrac{103.65}{5.25} = 19.743 \longrightarrow \mathbf{19.7\;\mathrm{g\cdot mL^{-1}}}$ ($3$ SF).`,
        },
        {
          id: 'chem-pp-1-6-2',
          number: '1.14',
          title: String.raw`Hydrogen Ion Uncertainty from a $\mathrm{pH}$ Meter`,
          difficulty: 'Standard',
          promptTex: String.raw`A glass $\mathrm{pH}$ electrode has uncertainty $\sigma_{\mathrm{pH}} = \pm 0.02$ at $\mathrm{pH} = 4.50$. Using error propagation on $[\ce{H^+}] = 10^{-\mathrm{pH}}$, compute $[\ce{H^+}]$ and its uncertainty $\sigma_{[\ce{H^+}]}$.`,
          hintTex: String.raw`Invert $\sigma_{\mathrm{pH}} = \dfrac{1}{\ln 10}\dfrac{\sigma_{[\ce{H^+}]}}{[\ce{H^+}]}$ to solve for $\dfrac{\sigma_{[\ce{H^+}]}}{[\ce{H^+}]}$.`,
          solutionTex: String.raw`Nominal $[\ce{H^+}] = 10^{-4.50} = 3.162\times 10^{-5}\;\mathrm{M}$. Propagating error:
$$\dfrac{\sigma_{[\ce{H^+}]}}{[\ce{H^+}]} = (\ln 10)\,\sigma_{\mathrm{pH}} = (2.3026)(0.02) = 0.0461\;(4.6\%).$$
Thus $\sigma_{[\ce{H^+}]} = (3.162\times 10^{-5})(0.0461) = 0.15\times 10^{-5}\;\mathrm{M}$, giving $[\ce{H^+}] = (3.2 \pm 0.1)\times 10^{-5}\;\mathrm{M}$.`,
        },
        {
          id: 'chem-pp-1-6-3',
          number: '1.15',
          title: 'Why Diameter Precision Dominates Cylindrical Volume Uncertainty',
          difficulty: 'Derivation',
          promptTex: String.raw`For a cylinder of volume $V = \dfrac{\pi}{4} d^2 h$ measured with equal fractional tolerances $\dfrac{\sigma_d}{d} = \dfrac{\sigma_h}{h} = \epsilon$, prove what fraction of the total squared relative variance $\left(\dfrac{\sigma_V}{V}\right)^2$ comes from diameter vs. height.`,
          hintTex: String.raw`Substitute $\dfrac{\sigma_d}{d} = \dfrac{\sigma_h}{h} = \epsilon$ into $\left(2\dfrac{\sigma_d}{d}\right)^2 + \left(\dfrac{\sigma_h}{h}\right)^2$.`,
          solutionTex: String.raw`$$\left(\dfrac{\sigma_V}{V}\right)^2 = (2\epsilon)^2 + \epsilon^2 = 4\epsilon^2 + \epsilon^2 = 5\epsilon^2.$$
Thus **$\dfrac{4}{5} = 80\%$** of the variance comes from the squared diameter $d^2$, while only **$\dfrac{1}{5} = 20\%$** comes from height $h$, justifying micrometer calipers for $d$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Sample Mean & Standard Deviation',
          formulaTex: String.raw`\bar{x} = \dfrac{1}{N}\sum_{i=1}^{N} x_i, \qquad s = \sqrt{\dfrac{1}{N-1}\sum_{i=1}^{N}(x_i - \bar{x})^2}`,
          conditionNote: String.raw`Uses Bessel's correction $(N-1)$ for unbiased sample variance.`,
        },
        {
          name: 'General Quadrature Propagation',
          formulaTex: String.raw`\sigma_f = \sqrt{\sum_i \left(\dfrac{\partial f}{\partial x_i}\,\sigma_{x_i}\right)^2}`,
          conditionNote: String.raw`Reduces to $\sqrt{\sigma_x^2 + \sigma_y^2}$ for $x \pm y$, and $\dfrac{\sigma_f}{|f|} = \sqrt{\sum \left(p_i\dfrac{\sigma_{x_i}}{x_i}\right)^2}$ for $\prod x_i^{p_i}$.`,
        },
        {
          name: 'Logarithmic / pH Uncertainty',
          formulaTex: String.raw`\sigma_{\log_{10} x} = \dfrac{1}{\ln 10}\dfrac{\sigma_x}{x} \approx 0.43429\,\dfrac{\sigma_x}{x}`,
          conditionNote: String.raw`Significant figures of $x$ match decimal places of $\log_{10} x$.`,
        },
      ],
      commonMistakes: [
        String.raw`Rounding intermediate numbers before the final calculation; always carry $1\text{ to }2$ guard digits and round once at the end.`,
        String.raw`Forgetting the exponent factor $p=2$ on $\dfrac{\sigma_d}{d}$ when propagating error through $d^2$ or $r^2$.`,
        String.raw`Counting the integer before the decimal point in $\mathrm{pH}$ (e.g., the $4$ in $\mathrm{pH} = 4.50$) as a significant figure.`,
      ],
    },
  ],
};

export default chapter;
