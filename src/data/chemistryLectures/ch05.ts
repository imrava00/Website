import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 5,
  title: 'Introduction to Reactions in Aqueous Solutions',
  subtitle:
    'Aqueous electrolytes, ionic strength, solubility rules, and net ionic equations; acid-base neutralization, gas-forming metathesis, back-titration, and double-indicator titrations; oxidation numbers and half-reaction balancing; metal and halogen activity series with oxidizing acids; and quantitative redox titrations including iodometry.',
  sections: [
    {
      id: 'chem-5-1',
      chapterNumber: 5,
      sectionCode: '5.1',
      title: 'Aqueous Electrolytes, Ionic Strength, Solubility Rules, and Net Ionic Equations',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-4-2', 'chem-4-5'],
      learningObjectives: [
        String.raw`Distinguish strong electrolytes, weak electrolytes (quantified by degree of ionization $\alpha$), and nonelectrolytes from hydration thermodynamics and total dissolved ion concentration.`,
        String.raw`Compute individual ion molarities, total particle molarity $c_{\text{part}}$, and solution ionic strength $I = \dfrac{1}{2}\sum_i c_i z_i^2$ for mixed aqueous electrolytes.`,
        String.raw`Apply standard aqueous solubility rules and key exceptions to predict precipitation in double-displacement (metathesis) reactions.`,
        String.raw`Transform molecular equations into valid complete ionic and spectator-free net ionic equations obeying both mass and net electric charge conservation, and perform post-precipitation residual ion censuses.`,
      ],
      overviewTex: String.raw`Water possesses a large permanent dipole moment ($\mu = 1.85\;\mathrm{D}$) and an unusually high relative permittivity ($\varepsilon_r = 78.4$ at $298\;\mathrm{K}$), which attenuates Coulombic attraction between dissolved cations and anions by nearly two orders of magnitude relative to vacuum. When an ionic crystal or polar covalent acid dissolves in water, stabilizing ion-dipole **hydration shells** compensate for lattice or bond dissociation energies, releasing mobile charge carriers (**electrolytes**).

To represent reactions occurring inside this aqueous medium faithfully, chemists replace full molecular formulas with **complete ionic** and **net ionic equations** that distinguish true chemical changes (precipitation of an insoluble crystal lattice, formation of a weak electrolyte or water, or gas evolution) from passive **spectator ions**.`,
      lectureBlocks: [
        {
          id: 'chem-5-1-electrolytes',
          heading: '1. Solvation, Electrolyte Classes, Degree of Ionization, and Ionic Strength',
          bodyTex: String.raw`Aqueous solutes fall into three operational classes based on electrical conductance and extent of dissociation into mobile ions:
\begin{itemize}
\item **Strong electrolytes ($\alpha \to 1$):** Dissociate essentially $100\%$ into hydrated ions upon dissolution. This class comprises: (1) all soluble ionic salts; (2) the common strong mineral acids ($\ce{HCl}$, $\ce{HBr}$, $\ce{HI}$, $\ce{HNO3}$, $\ce{HClO4}$, $\ce{HClO3}$, and the first proton of $\ce{H2SO4}$); and (3) Group $1$ hydroxides ($\ce{LiOH}$, $\ce{NaOH}$, $\ce{KOH}$, $\ce{RbOH}$, $\ce{CsOH}$) plus the heavier Group $2$ hydroxides ($\ce{Ca(OH)2}$ [sparingly soluble, completely ionized where dissolved], $\ce{Sr(OH)2}$, $\ce{Ba(OH)2}$).
\item **Weak electrolytes ($0 < \alpha \ll 1$):** Remain predominantly as intact neutral molecules in dynamic equilibrium with a small fraction $\alpha$ of dissociated ions. Common weak acids include $\ce{HF}$, $\ce{CH3COOH}$, $\ce{H2CO3}$, $\ce{H3PO4}$, $\ce{HNO2}$, $\ce{H2SO3}$, $\ce{HCN}$, and the second proton $\ce{HSO4^-}$; the canonical weak molecular base is aqueous ammonia, $\ce{NH3(aq)}$.
\item **Nonelectrolytes ($\alpha = 0$):** Dissolve as intact solvated molecules without forming ions, such as sucrose ($\ce{C12H22O11}$), methanol ($\ce{CH3OH}$), ethanol ($\ce{C2H5OH}$), and urea ($\ce{CO(NH2)2}$).
\end{itemize}

For a binary weak electrolyte $\ce{HA}$ of analytical molarity $c$ and **degree of ionization** $\alpha \in [0, 1]$, the equilibrium concentrations of species are:
\begin{equation}
[\ce{HA}] = (1 - \alpha)c, \qquad [\ce{H^+}] = [\ce{A^-}] = \alpha c, \qquad c_{\text{part}} = (1 + \alpha)c.
\end{equation}
Because electrostatic shielding in real electrolyte solutions scales with the square of ion charge $z_i$, physical and analytical chemistry quantify the total electrostatic environment via **ionic strength** $I$:
\begin{equation}
I = \dfrac{1}{2}\sum_{i} c_i z_i^2,
\end{equation}
where $c_i$ is the molarity of each distinct ion $i$ and $z_i$ is its integer charge. Notice that a $1:1$ salt such as $\ce{NaCl}$ has $I = c$, whereas a $2:1$ salt such as $\ce{MgCl2}$ ($[\ce{Mg^{2+}}] = c$, $[\ce{Cl^-}] = 2c$) has $I = \dfrac{1}{2}\bigl[c(+2)^2 + (2c)(-1)^2\bigr] = 3c$, and a $2:2$ salt such as $\ce{MgSO4}$ has $I = 4c$.`,
        },
        {
          id: 'chem-5-1-solubility',
          heading: '2. Aqueous Solubility Matrix and Precipitation Prediction',
          bodyTex: String.raw`When two aqueous electrolyte solutions are mixed, cation-anion pairs exchange partners (**double displacement** or **metathesis**). Precipitation occurs whenever a newly paired cation and anion form a crystal lattice whose lattice stability outweighs aqueous hydration. Standard qualitative solubility guidelines govern macroscopic precipitation ($\gtrsim 0.01\;\mathrm{M}$):

$$\begin{array}{lll}
\textbf{Ion Group} & \textbf{General Solubility} & \textbf{Key Insoluble / Soluble Exceptions} \\
\hline
\ce{Li^+, Na^+, K^+, Rb^+, Cs^+, NH4^+} & \text{Soluble} & \text{Virtually no common exceptions} \\
\ce{NO3^-, ClO4^-, ClO3^-, CH3COO^-} & \text{Soluble} & \ce{AgCH3COO} \text{ is only sparingly soluble} \\
\ce{Cl^-, Br^-, I^-} & \text{Soluble} & \text{Insoluble with } \ce{Ag^+, Pb^{2+}, Hg2^{2+}} \text{ (note } \ce{PbCl2} \text{ dissolves in hot water)} \\
\ce{SO4^{2-}} & \text{Soluble} & \text{Insoluble with } \ce{Ba^{2+}, Sr^{2+}, Pb^{2+}}; \text{ sparingly soluble with } \ce{Ca^{2+}, Ag^+, Hg2^{2+}} \\
\ce{OH^-, O^{2-}} & \text{Insoluble} & \text{Soluble with Group } 1, \ce{Ba^{2+}, Sr^{2+}}; \text{ slightly soluble } \ce{Ca(OH)2} \\
\ce{S^{2-}} & \text{Insoluble} & \text{Soluble with Group } 1, \ce{NH4^+}, \text{ and Group } 2 \text{ (via hydrolysis)} \\
\ce{CO3^{2-}, PO4^{3-}, SO3^{2-}, CrO4^{2-}} & \text{Insoluble} & \text{Soluble with Group } 1 \text{ and } \ce{NH4^+} \text{ only}
\end{array}$$

Notice the important practical distinction between **mercury(I)** ($\ce{Hg2^{2+}}$, a covalently bonded diatomic dication that precipitates with halides as $\ce{Hg2Cl2(s)}$) and **mercury(II)** ($\ce{Hg^{2+}}$, whose chloride $\ce{HgCl2(aq)}$ is soluble and weakly ionized). In contrast, $\ce{HgI2(s)}$ is an intensely red insoluble precipitate.`,
        },
        {
          id: 'chem-5-1-net-ionic',
          heading: '3. Three-Tier Ionic Equations and Post-Precipitation Ion Census',
          bodyTex: String.raw`Converting a balanced molecular equation into a chemically rigorous **net ionic equation** follows three non-negotiable formatting rules:
\begin{enumerate}
\item **Write the balanced molecular equation** with explicit phase labels $\text{(s)}$, $\text{(l)}$, $\text{(g)}$, $\text{(aq)}$.
\item **Expand only soluble strong electrolytes** into separated hydrated ions to form the **complete ionic equation**. Weak electrolytes (such as $\ce{CH3COOH}$, $\ce{HF}$, $\ce{NH3}$), insoluble solids ($\ce{AgCl(s)}$, $\ce{BaSO4(s)}$), pure liquids ($\ce{H2O(l)}$), and gases ($\ce{CO2(g)}$, $\ce{H2S(g)}$) *must* remain unsplit in molecular or solid-formula form.
\item **Cancel identical spectator ions** appearing with equal stoichiometric coefficients and states on both sides to obtain the **net ionic equation**. Verify that both **atom counts** and **total net electric charge** match across the reaction arrow.
\end{enumerate}

If every ion remains soluble on both sides (for example, mixing $\ce{KCl(aq)}$ and $\ce{NaNO3(aq)}$), all ions cancel identically and **no reaction (NR)** occurs. When precipitation does proceed to quantitative completion, post-reaction concentrations in the combined volume $V_{\text{tot}} = V_1 + V_2$ are tracked cleanly in millimoles ($\mathrm{mmol}$): spectator ion molarities dilute strictly by $V_1 / V_{\text{tot}}$ or $V_2 / V_{\text{tot}}$, the limiting reacting ion drops to trace equilibrium solubility ($\approx 0$), and the excess reacting ion remains at $(n_{\text{excess},0} - n_{\text{consumed}}) / V_{\text{tot}}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-1-1',
          number: 'Example 5.1.1',
          title: 'Mixed-Electrolyte Ion Molarities, Particle Count, and Ionic Strength',
          promptTex: String.raw`A solution is prepared by mixing $100.0\;\mathrm{mL}$ of $0.150\;\mathrm{M}\;\ce{Na2SO4(aq)}$ with $150.0\;\mathrm{mL}$ of $0.100\;\mathrm{M}\;\ce{MgCl2(aq)}$. Assuming complete dissociation of both strong electrolytes and volume additivity, calculate the molarity of each ion, the total dissolved particle molarity $c_{\text{part}}$, and the ionic strength $I$ of the mixture.`,
          stepsNote: String.raw`Compute the millimoles of each ion in the combined volume $V_{\text{tot}} = 250.0\;\mathrm{mL}$, then evaluate $I = \dfrac{1}{2}\sum_i c_i z_i^2$.`,
          solutionTex: String.raw`\textbf{Step 1: Determine individual ion molarities in $V_{\text{tot}} = 100.0 + 150.0 = 250.0\;\mathrm{mL}$.}
Since both salts are completely dissociated strong electrolytes ($\ce{Na2SO4 -> 2 Na^+ + SO4^{2-}}$ and $\ce{MgCl2 -> Mg^{2+} + 2 Cl^-}$) and no precipitate forms ($\ce{MgSO4}$ and $\ce{NaCl}$ are both soluble):
\begin{align*}
[\ce{Na^+}] &= \dfrac{2(0.150\;\mathrm{M})(100.0\;\mathrm{mL})}{250.0\;\mathrm{mL}} = 0.120\;\mathrm{M}, &
[\ce{SO4^{2-}}] &= \dfrac{(0.150\;\mathrm{M})(100.0\;\mathrm{mL})}{250.0\;\mathrm{mL}} = 0.0600\;\mathrm{M}, \\
[\ce{Mg^{2+}}] &= \dfrac{(0.100\;\mathrm{M})(150.0\;\mathrm{mL})}{250.0\;\mathrm{mL}} = 0.0600\;\mathrm{M}, &
[\ce{Cl^-}] &= \dfrac{2(0.100\;\mathrm{M})(150.0\;\mathrm{mL})}{250.0\;\mathrm{mL}} = 0.120\;\mathrm{M}.
\end{align*}

\textbf{Step 2: Sum total dissolved ion molarity and check electroneutrality.}
$$c_{\text{part}} = 0.120 + 0.0600 + 0.0600 + 0.120 = 0.360\;\mathrm{M}.$$
Positive charge density $= (1)(0.120) + (2)(0.0600) = 0.240\;\mathrm{M}$; negative charge density $= (2)(0.0600) + (1)(0.120) = 0.240\;\mathrm{M}$, confirming exact electroneutrality.

\textbf{Step 3: Calculate ionic strength $I$.}
$$I = \dfrac{1}{2}\Bigl[(0.120)(+1)^2 + (0.0600)(-2)^2 + (0.0600)(+2)^2 + (0.120)(-1)^2\Bigr] = \dfrac{1}{2}(0.120 + 0.240 + 0.240 + 0.120) = 0.360\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-ex-5-1-2',
          number: 'Example 5.1.2',
          title: 'Complete Ionic and Net Ionic Equations Across Contrasting Cases',
          promptTex: String.raw`Write balanced molecular, complete ionic, and net ionic equations for each reaction:
(a) $\ce{Pb(NO3)2(aq) + KI(aq)}$;
(b) $\ce{Ba(OH)2(aq) + H2SO4(aq)}$;
(c) $\ce{FeS(s) + HCl(aq)}$.`,
          stepsNote: String.raw`Split only soluble strong electrolytes into ions. Keep insoluble solids ($\ce{PbI2}$, $\ce{BaSO4}$, $\ce{FeS}$), liquid water, and evolved gas ($\ce{H2S}$) intact.`,
          solutionTex: String.raw`\textbf{(a) Lead(II) nitrate with potassium iodide:}
\begin{align*}
\text{Molecular:} \quad & \ce{Pb(NO3)2(aq) + 2 KI(aq) -> PbI2(s) + 2 KNO3(aq)} \\
\text{Complete ionic:} \quad & \ce{Pb^{2+}(aq) + 2 NO3^-(aq) + 2 K^+(aq) + 2 I^-(aq) -> PbI2(s) + 2 K^+(aq) + 2 NO3^-(aq)} \\
\text{Net ionic:} \quad & \ce{Pb^{2+}(aq) + 2 I^-(aq) -> PbI2(s)}
\end{align*}

\textbf{(b) Barium hydroxide with sulfuric acid (simultaneous precipitation and neutralization):}
Every species on the product side is either insoluble ($\ce{BaSO4(s)}$) or a molecular liquid ($\ce{H2O(l)}$), so there are zero spectator ions. Taking $\ce{H2SO4}$ as completely ionized for the first proton and driven to full neutralization by excess strong base (stoichiometric $1:1$ molar ratio):
\begin{align*}
\text{Molecular:} \quad & \ce{Ba(OH)2(aq) + H2SO4(aq) -> BaSO4(s) + 2 H2O(l)} \\
\text{Net ionic:} \quad & \ce{Ba^{2+}(aq) + 2 OH^-(aq) + 2 H^+(aq) + SO4^{2-}(aq) -> BaSO4(s) + 2 H2O(l)}
\end{align*}

\textbf{(c) Iron(II) sulfide with hydrochloric acid:}
$\ce{FeS(s)}$ is an insoluble solid and $\ce{H2S(g)}$ is a molecular gas; only $\ce{HCl(aq)}$ and $\ce{FeCl2(aq)}$ split:
\begin{align*}
\text{Molecular:} \quad & \ce{FeS(s) + 2 HCl(aq) -> FeCl2(aq) + H2S(g)} \\
\text{Complete ionic:} \quad & \ce{FeS(s) + 2 H^+(aq) + 2 Cl^-(aq) -> Fe^{2+}(aq) + 2 Cl^-(aq) + H2S(g)} \\
\text{Net ionic:} \quad & \ce{FeS(s) + 2 H^+(aq) -> Fe^{2+}(aq) + H2S(g)}
\end{align*}`,
        },
        {
          id: 'chem-ex-5-1-3',
          number: 'Example 5.1.3',
          title: 'Gravimetric Precipitate Mass and Residual Ion Census for Barium Sulfate',
          promptTex: String.raw`Mixing $40.0\;\mathrm{mL}$ of $0.150\;\mathrm{M}\;\ce{Ba(NO3)2(aq)}$ with $60.0\;\mathrm{mL}$ of $0.200\;\mathrm{M}\;\ce{Na2SO4(aq)}$ precipitates $\ce{BaSO4(s)}$ ($M = 233.39\;\mathrm{g\cdot mol^{-1}}$). Write the net ionic equation, find the mass of $\ce{BaSO4}$ formed, and calculate the molarities of all remaining dissolved ions.`,
          stepsNote: String.raw`Track initial millimoles of every ion, identify the limiting precipitating ion, and divide remaining ion millimoles by $V_{\text{tot}} = 100.0\;\mathrm{mL}$.`,
          solutionTex: String.raw`\textbf{Step 1: Net ionic equation and initial ion amounts.}
$$\ce{Ba^{2+}(aq) + SO4^{2-}(aq) -> BaSO4(s)}.$$
\begin{align*}
n_{\ce{Ba^{2+}}, 0} &= (0.150\;\mathrm{M})(40.0\;\mathrm{mL}) = 6.00\;\mathrm{mmol}, &
n_{\ce{NO3^-}, 0} &= 2(6.00) = 12.0\;\mathrm{mmol}, \\
n_{\ce{SO4^{2-}}, 0} &= (0.200\;\mathrm{M})(60.0\;\mathrm{mL}) = 12.0\;\mathrm{mmol}, &
n_{\ce{Na^+}, 0} &= 2(12.0) = 24.0\;\mathrm{mmol}.
\end{align*}

\textbf{Step 2: Limiting reactant and precipitate mass.}
Since $n_{\ce{Ba^{2+}}, 0} = 6.00\;\mathrm{mmol} < n_{\ce{SO4^{2-}}, 0} = 12.0\;\mathrm{mmol}$ in a $1:1$ stoichiometry, $\ce{Ba^{2+}}$ is limiting with $\xi_{\max} = 6.00\;\mathrm{mmol}$:
$$m_{\ce{BaSO4}} = (6.00 \times 10^{-3}\;\mathrm{mol})(233.39\;\mathrm{g\cdot mol^{-1}}) = 1.40\;\mathrm{g}.$$

\textbf{Step 3: Residual dissolved ion concentrations in $V_{\text{tot}} = 100.0\;\mathrm{mL}$.}
$$[\ce{NO3^-}] = \dfrac{12.0\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 0.120\;\mathrm{M}, \qquad [\ce{Na^+}] = \dfrac{24.0\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 0.240\;\mathrm{M},$$
$$[\ce{SO4^{2-}}] = \dfrac{12.0 - 6.00}{100.0\;\mathrm{mL}} = 0.0600\;\mathrm{M}, \qquad [\ce{Ba^{2+}}] \approx 0\;\mathrm{M}.$$
Electroneutrality check: $+1(0.240) = 0.240\;\mathrm{M}$ positive vs. $-1(0.120) - 2(0.0600) = -0.240\;\mathrm{M}$ negative.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-1-1',
          number: '5.1',
          title: 'Strong vs. Weak Acid Neutralization Net Ionic Contrast',
          difficulty: 'Foundational',
          promptTex: String.raw`Write balanced complete ionic and net ionic equations for:
(a) $\ce{HCl(aq) + KOH(aq)}$;
(b) $\ce{HF(aq) + KOH(aq)}$;
(c) $\ce{AgNO3(aq) + Na2CO3(aq)}$.`,
          hintTex: String.raw`Hydrofluoric acid ($\ce{HF}$) is a weak acid and must not be separated into free ions on the reactant side.`,
          solutionTex: String.raw`\textbf{(a)} Complete ionic: $\ce{H^+(aq) + Cl^-(aq) + K^+(aq) + OH^-(aq) -> K^+(aq) + Cl^-(aq) + H2O(l)}$.
Net ionic: $\ce{H^+(aq) + OH^-(aq) -> H2O(l)}$.

\textbf{(b)} Complete ionic: $\ce{HF(aq) + K^+(aq) + OH^-(aq) -> K^+(aq) + F^-(aq) + H2O(l)}$.
Net ionic: $\ce{HF(aq) + OH^-(aq) -> F^-(aq) + H2O(l)}$.

\textbf{(c)} Molecular: $\ce{2 AgNO3(aq) + Na2CO3(aq) -> Ag2CO3(s) + 2 NaNO3(aq)}$.
Net ionic: $\ce{2 Ag^+(aq) + CO3^{2-}(aq) -> Ag2CO3(s)}$.`,
        },
        {
          id: 'chem-pp-5-1-2',
          number: '5.2',
          title: 'Lead(II) Iodide Precipitation and Post-Reaction Ion Census',
          difficulty: 'Standard',
          promptTex: String.raw`Suppose $50.0\;\mathrm{mL}$ of $0.240\;\mathrm{M}\;\ce{Pb(NO3)2(aq)}$ is mixed with $75.0\;\mathrm{mL}$ of $0.300\;\mathrm{M}\;\ce{KI(aq)}$, precipitating yellow $\ce{PbI2(s)}$ ($M = 461.01\;\mathrm{g\cdot mol^{-1}}$). Calculate the mass of $\ce{PbI2(s)}$ formed and the final molarities of $\ce{Pb^{2+}}$, $\ce{I^-}$, $\ce{K^+}$, and $\ce{NO3^-}$.`,
          hintTex: String.raw`The net ionic stoichiometry is $1:2$ ($\ce{Pb^{2+} + 2 I^- -> PbI2(s)}$), so compare $n_{\ce{Pb^{2+}}}$ with $\dfrac{n_{\ce{I^-}}}{2}$.`,
          solutionTex: String.raw`Initial amounts: $n_{\ce{Pb^{2+}},0} = (0.240)(50.0) = 12.0\;\mathrm{mmol}$, $n_{\ce{NO3^-},0} = 24.0\;\mathrm{mmol}$, $n_{\ce{I^-},0} = (0.300)(75.0) = 22.5\;\mathrm{mmol}$, $n_{\ce{K^+},0} = 22.5\;\mathrm{mmol}$.
Maximum extent:
$$\xi_{\max} = \min\left(\dfrac{12.0}{1}, \dfrac{22.5}{2}\right) = 11.25\;\mathrm{mmol}\quad (\ce{I^-} \text{ is limiting}).$$
Precipitate mass:
$$m_{\ce{PbI2}} = (11.25 \times 10^{-3}\;\mathrm{mol})(461.01\;\mathrm{g\cdot mol^{-1}}) = 5.19\;\mathrm{g}.$$
In $V_{\text{tot}} = 50.0 + 75.0 = 125.0\;\mathrm{mL}$:
$$[\ce{Pb^{2+}}] = \dfrac{12.0 - 11.25}{125.0} = 6.00 \times 10^{-3}\;\mathrm{M}, \quad [\ce{I^-}] \approx 0\;\mathrm{M}, \quad [\ce{NO3^-}] = \dfrac{24.0}{125.0} = 0.192\;\mathrm{M}, \quad [\ce{K^+}] = \dfrac{22.5}{125.0} = 0.180\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-pp-5-1-3',
          number: '5.3',
          title: 'Iron(III) Hydroxide Precipitation with Excess Strong Electrolyte',
          difficulty: 'Standard',
          promptTex: String.raw`Mixing $45.0\;\mathrm{mL}$ of $0.220\;\mathrm{M}\;\ce{FeCl3(aq)}$ with $55.0\;\mathrm{mL}$ of $0.300\;\mathrm{M}\;\ce{NaOH(aq)}$ precipitates rust-brown $\ce{Fe(OH)3(s)}$ ($M = 106.87\;\mathrm{g\cdot mol^{-1}}$). Write the net ionic equation, determine the mass of $\ce{Fe(OH)3(s)}$, and compute the remaining molarities of all dissolved ions.`,
          hintTex: String.raw`Each mole of $\ce{Fe^{3+}}$ requires $3$ moles of $\ce{OH^-}$ to precipitate $\ce{Fe(OH)3(s)}$.`,
          solutionTex: String.raw`Net ionic equation: $\ce{Fe^{3+}(aq) + 3 OH^-(aq) -> Fe(OH)3(s)}$.
Initial amounts: $n_{\ce{Fe^{3+}},0} = (0.220)(45.0) = 9.90\;\mathrm{mmol}$, $n_{\ce{Cl^-},0} = 29.7\;\mathrm{mmol}$, $n_{\ce{OH^-},0} = n_{\ce{Na^+},0} = (0.300)(55.0) = 16.5\;\mathrm{mmol}$.
$$\xi_{\max} = \min\left(\dfrac{9.90}{1}, \dfrac{16.5}{3}\right) = 5.50\;\mathrm{mmol}\quad (\ce{OH^-} \text{ is limiting}).$$
Precipitate mass:
$$m_{\ce{Fe(OH)3}} = (5.50 \times 10^{-3}\;\mathrm{mol})(106.87\;\mathrm{g\cdot mol^{-1}}) = 0.588\;\mathrm{g}.$$
In $V_{\text{tot}} = 100.0\;\mathrm{mL}$:
$$[\ce{Fe^{3+}}] = \dfrac{9.90 - 5.50}{100.0} = 0.0440\;\mathrm{M}, \quad [\ce{OH^-}] \approx 0\;\mathrm{M}, \quad [\ce{Cl^-}] = \dfrac{29.7}{100.0} = 0.297\;\mathrm{M}, \quad [\ce{Na^+}] = \dfrac{16.5}{100.0} = 0.165\;\mathrm{M}.$$
Check charge balance: $+3(0.0440) + 1(0.165) = 0.132 + 0.165 = 0.297\;\mathrm{M} = [\ce{Cl^-}]$.`,
        },
        {
          id: 'chem-pp-5-1-4',
          number: '5.4',
          title: 'Degree of Ionization and Ionic Strength of a Weak Acid Plus Inert Salt',
          difficulty: 'Derivation',
          promptTex: String.raw`Derive exact algebraic expressions for (a) total dissolved solute particle molarity $c_{\text{part}}$ and (b) ionic strength $I$ of a solution containing weak monoprotic acid $\ce{HA}$ at analytical concentration $c_a$ (with degree of ionization $\alpha$) together with strong $1:1$ salt $\ce{NaCl}$ at concentration $c_s$. Evaluate numerically for $c_a = 0.100\;\mathrm{M}$, $\alpha = 0.0420$, and $c_s = 0.0500\;\mathrm{M}$.`,
          hintTex: String.raw`Neutral undissociated molecules $\ce{HA}$ carry charge $z = 0$ and contribute to $c_{\text{part}}$ but contribute zero to $I$.`,
          solutionTex: String.raw`\textbf{(a) Total dissolved particle molarity:}
From $\ce{HA}$, $[\ce{HA}] = (1 - \alpha)c_a$, $[\ce{H^+}] = \alpha c_a$, $[\ce{A^-}] = \alpha c_a$, summing to $(1 + \alpha)c_a$. Adding $[\ce{Na^+}] = [\ce{Cl^-}] = c_s$ gives:
$$c_{\text{part}} = (1 + \alpha)c_a + 2c_s.$$

\textbf{(b) Ionic strength:}
Because uncharged $\ce{HA}$ has $z = 0$, only the four univalent ions contribute:
$$I = \dfrac{1}{2}\Bigl[\alpha c_a (+1)^2 + \alpha c_a (-1)^2 + c_s (+1)^2 + c_s (-1)^2\Bigr] = \alpha c_a + c_s.$$

\textbf{Numerical evaluation:}
$$c_{\text{part}} = (1.0420)(0.100) + 2(0.0500) = 0.204\;\mathrm{M}, \qquad I = (0.0420)(0.100) + 0.0500 = 0.0542\;\mathrm{M}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Weak Acid Speciation',
          formulaTex: String.raw`[\ce{H^+}] = [\ce{A^-}] = \alpha c, \qquad [\ce{HA}] = (1 - \alpha)c, \qquad c_{\text{part}} = (1 + \alpha)c`,
          conditionNote: String.raw`Valid for a monoprotic weak acid $\ce{HA}$ of analytical concentration $c$ and degree of ionization $\alpha$.`,
        },
        {
          name: 'Solution Ionic Strength',
          formulaTex: String.raw`I = \dfrac{1}{2}\sum_i c_i z_i^2`,
          conditionNote: String.raw`Sum runs over all dissolved ionic species; uncharged nonelectrolytes and intact weak acids have $z = 0$.`,
        },
        {
          name: 'Diluted Spectator Ion Molarity',
          formulaTex: String.raw`[\text{Ion}]_{\text{final}} = \dfrac{\nu_{\text{ion}}\,M_1 V_1}{V_1 + V_2}`,
          conditionNote: String.raw`Assumes additive volumes and non-participation of the ion in precipitation or gas evolution.`,
        },
        {
          name: 'Always-Soluble Aqueous Ions',
          formulaTex: String.raw`\ce{Li^+, Na^+, K^+, Rb^+, Cs^+, NH4^+, NO3^-, ClO4^-, ClO3^-, CH3COO^-}`,
          conditionNote: String.raw`Form soluble aqueous salts with essentially no common exceptions (except sparingly soluble $\ce{AgCH3COO}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Splitting weak electrolytes ($\ce{CH3COOH}$, $\ce{HF}$, $\ce{NH3}$) or insoluble solids ($\ce{AgCl(s)}$, $\ce{CaCO3(s)}$) into free ions when writing complete or net ionic equations.`,
        String.raw`Confusing mercury(I) ($\ce{Hg2^{2+}}$, which forms insoluble $\ce{Hg2Cl2(s)}$) with mercury(II) ($\ce{Hg^{2+}}$, whose chloride $\ce{HgCl2}$ is soluble) or forgetting $\ce{Pb^{2+}}$ and $\ce{Ag^+}$ halide exceptions.`,
        String.raw`Computing ionic strength $I$ using formal salt molarity instead of multiplying polyvalent ion molarities by $z_i^2$ (e.g., $I(\ce{MgCl2}) = 3c$ and $I(\ce{MgSO4}) = 4c$, not $c$).`,
        String.raw`Canceling spectator ions without verifying that total net electric charge matches on both sides of the resulting net ionic equation.`,
      ],
    },
    {
      id: 'chem-5-2',
      chapterNumber: 5,
      sectionCode: '5.2',
      title: 'Acid-Base Neutralization, Gas-Forming Metathesis, and Volumetric Titration Stoichiometry',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-5-1'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools & Burette Workbench',
          context: 'Dispense titrant with live equivalence indicators and volumetric stoichiometry.',
        },
      ],
      learningObjectives: [
        String.raw`Compare Arrhenius and Brønsted-Lowry proton-transfer descriptions of acids, bases, amphiprotic anions, and acidic/basic oxide anhydrides.`,
        String.raw`Write balanced net ionic equations for neutralizations and gas-forming metathesis reactions liberating $\ce{CO2(g)}$, $\ce{SO2(g)}$, $\ce{H2S(g)}$, or $\ce{NH3(g)}$.`,
        String.raw`Distinguish primary standards, equivalence points, and visual endpoints in direct standardization and polyprotic volumetric titrations.`,
        String.raw`Solve back-titration, Kjeldahl nitrogen assay, and Warder double-indicator ($\ce{NaOH}/\ce{Na2CO3}$) mixture titrations algebraically.`,
      ],
      overviewTex: String.raw`Proton transfer is one of the fastest and most quantitative reaction classes in aqueous chemistry. Whether neutralizing an Arrhenius hydroxide, driving off carbon dioxide from a carbonate rock, or titrating an unknown analyte from a calibrated burette, acid-base stoichiometry hinges on equating moles of transferred protons ($\ce{H^+}$) rather than blindly matching bulk molecular volumes.

Beyond simple monoprotic direct titrations, analytical chemistry relies on **back-titrations** for slowly dissolving solids or volatile analytes and **double-indicator titrations** to deconvolute multi-base mixtures such as hydroxide/carbonate blends in a single titration run.`,
      lectureBlocks: [
        {
          id: 'chem-5-2-proton-gas',
          heading: '1. Brønsted-Lowry Proton Transfer, Anhydrides, and Gas-Forming Metathesis',
          bodyTex: String.raw`Under the **Arrhenius** model, acids release $\ce{H^+(aq)}$ (hydrated as hydronium, $\ce{H3O^+(aq)}$) and bases release $\ce{OH^-(aq)}$. Under the broader **Brønsted-Lowry** framework, an acid is a proton donor and a base is a proton acceptor, creating **conjugate acid-base pairs** differing by one $\ce{H^+}$:
\begin{equation}
\ce{HA(aq) + H2O(l) <=> H3O^+(aq) + A^-(aq)}, \qquad \ce{NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)}.
\end{equation}
Species that can both donate and accept a proton, such as $\ce{H2O}$, $\ce{HCO3^-}$, $\ce{HSO3^-}$, and $\ce{H2PO4^-}$, are **amphiprotic**. Likewise, nonmetal oxides (such as $\ce{CO2}$, $\ce{SO2}$, $\ce{SO3}$, $\ce{N2O5}$, $\ce{P4O10}$) act as **acidic anhydrides** reacting with water or base, whereas ionic metal oxides ($\ce{Na2O}$, $\ce{CaO}$, $\ce{BaO}$) act as **basic anhydrides** whose oxide ion $\ce{O^{2-}}$ quantitatively protonates in water ($\ce{O^{2-} + H2O -> 2 OH^-}$).

A major subset of aqueous acid-base reactions proceeds irreversibly by **gas-forming metathesis**, either directly or through rapid decomposition of an unstable molecular intermediate:
$$\begin{array}{lll}
\textbf{Reactant Family} & \textbf{Unstable Intermediate} & \textbf{Net Ionic Gas-Forming Reaction} \\
\hline
\text{Carbonates / Bicarbonates} & \ce{H2CO3(aq) -> H2O(l) + CO2(g)} & \ce{CO3^{2-}(aq) + 2 H^+(aq) -> H2O(l) + CO2(g)} \\
\text{Sulfites / Bisulfites} & \ce{H2SO3(aq) -> H2O(l) + SO2(g)} & \ce{SO3^{2-}(aq) + 2 H^+(aq) -> H2O(l) + SO2(g)} \\
\text{Sulfides (soluble or solid)} & \text{Direct molecular gas} & \ce{S^{2-}(aq) + 2 H^+(aq) -> H2S(g)} \\
\text{Ammonium salts + strong base} & \text{“}\ce{NH4OH}\text{”} \ce{-> NH3(g) + H2O(l)} & \ce{NH4^+(aq) + OH^-(aq) -> NH3(g) + H2O(l)} \text{ (warm)}
\end{array}$$`,
        },
        {
          id: 'chem-5-2-titration',
          heading: '2. Primary Standards, Equivalence vs. Endpoint, and Polyprotic Accounting',
          bodyTex: String.raw`In **volumetric titration**, a titrant of known molarity is dispensed from a burette into an analyte flask until complete reaction occurs. Two distinct points must never be conflated:
\begin{itemize}
\item **Equivalence point:** The theoretical volume at which exact stoichiometric moles of titrant have been added to react completely with the analyte.
\item **Endpoint:** The experimental volume at which a physical signal (such as the colorless-to-pink transition of phenolphthalein at $\mathrm{pH} \approx 8.2\text{--}10.0$) signals completion. The small discrepancy $V_{\text{end}} - V_{\text{eq}}$ is the **titration error**, kept below $0.1\%$ by matching indicator transition $\mathrm{pH}$ to the equivalence point.
\end{itemize}

Because commercial $\ce{NaOH}$ pellets absorb atmospheric moisture ($\ce{H2O}$) and $\ce{CO2}$, $\ce{NaOH}$ is a **secondary standard** whose exact molarity must be calibrated against a pure, non-hygroscopic, high-molar-mass **primary standard** such as potassium hydrogen phthalate ($\mathrm{KHP} = \ce{KHC8H4O4}$, $M = 204.22\;\mathrm{g\cdot mol^{-1}}$, $1\;\mathrm{H^+}$ per formula unit) or oxalic acid dihydrate ($\ce{H2C2O4\cdot 2H2O}$, $M = 126.07\;\mathrm{g\cdot mol^{-1}}$, $2\;\mathrm{H^+}$). Strong acids are routinely standardized against anhydrous primary-standard $\ce{Na2CO3}$ ($M = 105.99\;\mathrm{g\cdot mol^{-1}}$, $2\;\mathrm{H^+}$).

For complete neutralization of an $a$-protic acid $\ce{H_a A}$ with a $b$-basic hydroxide $\ce{M(OH)_b}$, proton balance $\ce{H^+ + OH^- -> H2O}$ enforces:
\begin{equation}
a\,n_{\text{acid}} = b\,n_{\text{base}} \implies a\,M_{\text{acid}} V_{\text{acid}} = b\,M_{\text{base}} V_{\text{base}}.
\end{equation}
For polyprotic acids such as $\ce{H3PO4}$, partial titration to the first ($\ce{H2PO4^-}$), second ($\ce{HPO4^{2-}}$), or third ($\ce{PO4^{3-}}$) stoichiometric plateau replaces $a$ by the exact integer $k \in \{1, 2, 3\}$ of protons transferred.`,
        },
        {
          id: 'chem-5-2-back-warder',
          heading: '3. Back-Titrations, Kjeldahl Assay, and Warder Double-Indicator Mixtures',
          bodyTex: String.raw`Two multi-stage volumetric strategies resolve samples that cannot be titrated cleanly in one direct step:
\begin{enumerate}
\item **Back-titration:** Used when an analyte is an insoluble solid (such as antacid $\ce{CaCO3}$ or $\ce{Mg(OH)2}$), reacts too slowly near equivalence, or is a volatile gas ($\ce{NH3}$ captured in the **Kjeldahl** nitrogen determination). The sample reacts completely with a known **excess** of standardized strong acid $n_{\ce{H^+},\text{total}}$, and the remaining acid is back-titrated with standardized $\ce{NaOH}$ ($n_{\ce{OH^-},\text{back}}$):
\begin{equation}
n_{\ce{H^+},\text{consumed by sample}} = n_{\ce{H^+},\text{total}} - n_{\ce{OH^-},\text{back}}.
\end{equation}
\item **Warder double-indicator titration:** An aqueous mixture of $\ce{NaOH}$ and $\ce{Na2CO3}$ (or $\ce{Na2CO3}$ and $\ce{NaHCO3}$) can be resolved in a single continuous burette run with standardized $\ce{HCl}$. First, phenolphthalein transitions cleanly from pink to colorless ($V_1$) after neutralizing all $\ce{OH^-}$ and converting $\ce{CO3^{2-}}$ halfway to $\ce{HCO3^-}$:
\begin{equation}
n_{\ce{H^+}, 1} = M_{\ce{HCl}} V_1 = n_{\ce{OH^-}} + n_{\ce{CO3^{2-}}}.
\end{equation}
Next, methyl orange is added to the same flask and titration resumes through an additional volume $V_2$ until all $\ce{HCO3^-}$ (original plus formed from $\ce{CO3^{2-}}$) converts to $\ce{H2CO3}$:
\begin{equation}
n_{\ce{H^+}, 2} = M_{\ce{HCl}} V_2 = n_{\ce{CO3^{2-}}} + n_{\ce{HCO3^-},0}.
\end{equation}
Because $\ce{OH^-}$ and $\ce{HCO3^-}$ cannot coexist at high concentration ($\ce{OH^- + HCO3^- -> CO3^{2-} + H2O}$), comparing $V_1$ and $V_2$ uniquely identifies the mixture composition: $V_1 > V_2$ signals an $\ce{NaOH}/\ce{Na2CO3}$ mixture ($n_{\ce{HCO3^-},0} = 0$), whereas $V_1 < V_2$ signals an $\ce{Na2CO3}/\ce{NaHCO3}$ mixture ($n_{\ce{OH^-}} = 0$).
\end{enumerate}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-2-1',
          number: 'Example 5.2.1',
          title: 'Gas-Forming and Weak-Acid Net Ionic Neutralizations',
          promptTex: String.raw`Write balanced molecular and net ionic equations for:
(a) aqueous acetic acid poured onto solid calcium carbonate;
(b) aqueous sodium sulfite mixed with nitric acid;
(c) solid ammonium sulfate warmed with excess aqueous potassium hydroxide.`,
          stepsNote: String.raw`Remember that weak acids ($\ce{CH3COOH}$) and insoluble solids ($\ce{CaCO3}$, $\ce{(NH4)2SO4}$ if solid) stay intact, while $\ce{H2CO3}$, $\ce{H2SO3}$, and aqueous $\ce{NH4OH}$ decompose to liberate gases.`,
          solutionTex: String.raw`\textbf{(a) Acetic acid with solid calcium carbonate:}
\begin{align*}
\text{Molecular:} \quad & \ce{2 CH3COOH(aq) + CaCO3(s) -> Ca(CH3COO)2(aq) + H2O(l) + CO2(g)} \\
\text{Net ionic:} \quad & \ce{2 CH3COOH(aq) + CaCO3(s) -> Ca^{2+}(aq) + 2 CH3COO^-(aq) + H2O(l) + CO2(g)}
\end{align*}
Notice $\ce{CH3COOH}$ is a weak acid and $\ce{CaCO3}$ is insoluble, so neither separates into ions on the left.

\textbf{(b) Sodium sulfite with nitric acid:}
\begin{align*}
\text{Molecular:} \quad & \ce{Na2SO3(aq) + 2 HNO3(aq) -> 2 NaNO3(aq) + H2O(l) + SO2(g)} \\
\text{Net ionic:} \quad & \ce{SO3^{2-}(aq) + 2 H^+(aq) -> H2O(l) + SO2(g)}
\end{align*}

\textbf{(c) Solid ammonium sulfate warmed with potassium hydroxide:}
\begin{align*}
\text{Molecular:} \quad & \ce{(NH4)2SO4(s) + 2 KOH(aq) ->[\Delta] K2SO4(aq) + 2 NH3(g) + 2 H2O(l)} \\
\text{Net ionic:} \quad & \ce{(NH4)2SO4(s) + 2 OH^-(aq) ->[\Delta] SO4^{2-}(aq) + 2 NH3(g) + 2 H2O(l)}
\end{align*}`,
        },
        {
          id: 'chem-ex-5-2-2',
          number: 'Example 5.2.2',
          title: 'Standardizing Barium Hydroxide Against KHP and Titrating Phosphoric Acid',
          promptTex: String.raw`Exactly $0.8169\;\mathrm{g}$ of dry primary-standard $\mathrm{KHP}$ ($\ce{KHC8H4O4}$, $M = 204.22\;\mathrm{g\cdot mol^{-1}}$) requires $25.00\;\mathrm{mL}$ of a $\ce{Ba(OH)2(aq)}$ solution to reach the phenolphthalein endpoint. Next, $20.00\;\mathrm{mL}$ of an unknown $\ce{H3PO4(aq)}$ solution requires $30.00\;\mathrm{mL}$ of this standardized $\ce{Ba(OH)2}$ solution to reach the second equivalence point ($\ce{HPO4^{2-}}$). Find the molarities of $\ce{Ba(OH)2}$ and $\ce{H3PO4}$.`,
          stepsNote: String.raw`Watch both stoichiometric factors: $1\;\mathrm{mol}\;\ce{Ba(OH)2}$ delivers $2\;\mathrm{mol}\;\ce{OH^-}$, while titrating $\ce{H3PO4}$ to the second equivalence point transfers $2\;\mathrm{H^+}$ per acid molecule.`,
          solutionTex: String.raw`\textbf{Step 1: Standardize $\ce{Ba(OH)2}$ using $\mathrm{KHP}$.}
The standardization reaction is $\ce{2 KHC8H4O4(aq) + Ba(OH)2(aq) -> BaK2(C8H4O4)2(aq) + 2 H2O(l)}$, so $n_{\ce{Ba(OH)2}} = \dfrac{1}{2} n_{\mathrm{KHP}}$:
$$n_{\mathrm{KHP}} = \dfrac{0.8169\;\mathrm{g}}{204.22\;\mathrm{g\cdot mol^{-1}}} = 4.000 \times 10^{-3}\;\mathrm{mol} = 4.000\;\mathrm{mmol}.$$
$$n_{\ce{Ba(OH)2}} = \dfrac{4.000\;\mathrm{mmol}}{2} = 2.000\;\mathrm{mmol} \implies M_{\ce{Ba(OH)2}} = \dfrac{2.000\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.08000\;\mathrm{M}.$$

\textbf{Step 2: Determine $\ce{H3PO4}$ molarity at the second equivalence point.}
Converting $\ce{H3PO4}$ to $\ce{HPO4^{2-}}$ consumes $2\;\mathrm{mol}\;\ce{OH^-}$ per $\mathrm{mol}\;\ce{H3PO4}$ ($\ce{H3PO4 + 2 OH^- -> HPO4^{2-} + 2 H2O}$):
$$n_{\ce{OH^-}} = 2\,M_{\ce{Ba(OH)2}} V_{\ce{Ba(OH)2}} = 2(0.08000\;\mathrm{M})(30.00\;\mathrm{mL}) = 4.800\;\mathrm{mmol},$$
$$n_{\ce{H3PO4}} = \dfrac{4.800\;\mathrm{mmol}}{2} = 2.400\;\mathrm{mmol} \implies M_{\ce{H3PO4}} = \dfrac{2.400\;\mathrm{mmol}}{20.00\;\mathrm{mL}} = 0.1200\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-ex-5-2-3',
          number: 'Example 5.2.3',
          title: 'Back-Titration Assay of Calcium Carbonate in an Antacid Tablet',
          promptTex: String.raw`A $0.4500\;\mathrm{g}$ antacid tablet containing $\ce{CaCO3}$ ($M = 100.09\;\mathrm{g\cdot mol^{-1}}$) and inert binder is dissolved completely in $40.00\;\mathrm{mL}$ of $0.2500\;\mathrm{M}\;\ce{HCl}$ and boiled gently to expel $\ce{CO2(g)}$. The unreacted excess acid requires $18.40\;\mathrm{mL}$ of $0.1200\;\mathrm{M}\;\ce{NaOH}$ to reach the phenolphthalein endpoint. Determine the mass percentage of $\ce{CaCO3}$ in the tablet.`,
          stepsNote: String.raw`Boiling eliminates dissolved $\ce{H2CO3}/\ce{CO2}$ before back-titrating, ensuring $\ce{NaOH}$ reacts solely with leftover strong acid $\ce{H^+}$.`,
          solutionTex: String.raw`\textbf{Step 1: Compute total added acid and back-titrated excess acid.}
$$n_{\ce{H^+},\text{total}} = (0.2500\;\mathrm{M})(40.00\;\mathrm{mL}) = 10.00\;\mathrm{mmol},$$
$$n_{\ce{OH^-},\text{back}} = (0.1200\;\mathrm{M})(18.40\;\mathrm{mL}) = 2.208\;\mathrm{mmol}.$$

\textbf{Step 2: Find acid consumed by $\ce{CaCO3}$.}
Since $\ce{CaCO3(s) + 2 H^+(aq) -> Ca^{2+}(aq) + H2O(l) + CO2(g)}$ consumes $2\;\mathrm{mol}\;\ce{H^+}$ per $\mathrm{mol}\;\ce{CaCO3}$:
$$n_{\ce{H^+},\text{sample}} = 10.00 - 2.208 = 7.792\;\mathrm{mmol} \implies n_{\ce{CaCO3}} = \dfrac{7.792\;\mathrm{mmol}}{2} = 3.896\;\mathrm{mmol}.$$

\textbf{Step 3: Mass and mass percentage of $\ce{CaCO3}$.}
$$m_{\ce{CaCO3}} = (3.896 \times 10^{-3}\;\mathrm{mol})(100.09\;\mathrm{g\cdot mol^{-1}}) = 0.3900\;\mathrm{g},$$
$$w_{\ce{CaCO3}} = \dfrac{0.3900\;\mathrm{g}}{0.4500\;\mathrm{g}} \times 100\% = 86.66\%.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-2-1',
          number: '5.5',
          title: 'Complete Neutralization of Triprotic Phosphoric Acid',
          difficulty: 'Foundational',
          promptTex: String.raw`What volume of $0.180\;\mathrm{M}\;\ce{KOH(aq)}$ is needed to neutralize $25.0\;\mathrm{mL}$ of $0.120\;\mathrm{M}\;\ce{H3PO4(aq)}$ completely to $\ce{PO4^{3-}}$? Write the balanced net ionic equation.`,
          hintTex: String.raw`Complete neutralization removes all $3$ acidic protons from $\ce{H3PO4}$, giving a $1:3$ acid-to-base ratio.`,
          solutionTex: String.raw`Net ionic equation (treating weak $\ce{H3PO4}$ intact):
$$\ce{H3PO4(aq) + 3 OH^-(aq) -> PO4^{3-}(aq) + 3 H2O(l)}.$$
Millimoles of transferable protons: $n_{\ce{H^+}} = 3(0.120\;\mathrm{M})(25.0\;\mathrm{mL}) = 9.00\;\mathrm{mmol}$.
$$V_{\ce{KOH}} = \dfrac{9.00\;\mathrm{mmol}}{0.180\;\mathrm{M}} = 50.0\;\mathrm{mL}.$$`,
        },
        {
          id: 'chem-pp-5-2-2',
          number: '5.6',
          title: 'Kjeldahl Nitrogen Back-Titration in Fertilizer',
          difficulty: 'Standard',
          promptTex: String.raw`All organic and ammonium nitrogen in a $1.250\;\mathrm{g}$ fertilizer sample is converted into $\ce{NH3(g)}$ and distilled into $50.00\;\mathrm{mL}$ of $0.2000\;\mathrm{M}\;\ce{HCl(aq)}$, forming $\ce{NH4^+(aq)}$. Back-titrating the unreacted $\ce{HCl}$ requires $18.50\;\mathrm{mL}$ of $0.1500\;\mathrm{M}\;\ce{NaOH(aq)}$. Calculate the mass percentage of nitrogen ($M_{\ce{N}} = 14.007\;\mathrm{g\cdot mol^{-1}}$) in the fertilizer.`,
          hintTex: String.raw`Each $\ce{NH3}$ molecule traps $1\;\ce{H^+}$ ($\ce{NH3 + H^+ -> NH4^+}$), so $n_{\ce{N}} = n_{\ce{NH3}} = n_{\ce{H^+},\text{total}} - n_{\ce{OH^-},\text{back}}$.`,
          solutionTex: String.raw`$$n_{\ce{H^+},\text{total}} = (0.2000\;\mathrm{M})(50.00\;\mathrm{mL}) = 10.00\;\mathrm{mmol}, \qquad n_{\ce{OH^-},\text{back}} = (0.1500\;\mathrm{M})(18.50\;\mathrm{mL}) = 2.775\;\mathrm{mmol}.$$
$$n_{\ce{N}} = n_{\ce{NH3}} = 10.00 - 2.775 = 7.225\;\mathrm{mmol}.$$
$$m_{\ce{N}} = (7.225 \times 10^{-3}\;\mathrm{mol})(14.007\;\mathrm{g\cdot mol^{-1}}) = 0.1012\;\mathrm{g} \implies w_{\ce{N}} = \dfrac{0.1012}{1.250} \times 100\% = 8.10\%.$$`,
        },
        {
          id: 'chem-pp-5-2-3',
          number: '5.7',
          title: 'Warder Double-Indicator Titration of an Alkaline Mixture',
          difficulty: 'Standard',
          promptTex: String.raw`A $25.00\;\mathrm{mL}$ aliquot of an alkaline industrial wash solution is titrated with $0.1000\;\mathrm{M}\;\ce{HCl}$. The phenolphthalein endpoint occurs at $V_1 = 28.40\;\mathrm{mL}$. Methyl orange is then added, requiring an additional $V_2 = 11.60\;\mathrm{mL}$ of the same $\ce{HCl}$ titrant to turn orange-red. Identify the two bases present and calculate their individual molarities in the aliquot.`,
          hintTex: String.raw`Since $V_1 = 28.40\;\mathrm{mL} > V_2 = 11.60\;\mathrm{mL}$, the sample contains $\ce{NaOH}$ and $\ce{Na2CO3}$ (no $\ce{NaHCO3}$).`,
          solutionTex: String.raw`\textbf{Step 1: Identify components.}
Because $V_1 > V_2$, the solution contains $\ce{NaOH}$ and $\ce{Na2CO3}$.

\textbf{Step 2: Quantify $\ce{CO3^{2-}}$ and $\ce{OH^-}$.}
During $V_2$, only $\ce{HCO3^-}$ produced from $\ce{CO3^{2-}}$ during $V_1$ is protonated to $\ce{H2CO3}$:
$$n_{\ce{CO3^{2-}}} = M_{\ce{HCl}} V_2 = (0.1000\;\mathrm{M})(11.60\;\mathrm{mL}) = 1.160\;\mathrm{mmol}.$$
During $V_1$, both $\ce{OH^-}$ and one proton per $\ce{CO3^{2-}}$ react:
$$n_{\ce{OH^-}} = M_{\ce{HCl}}(V_1 - V_2) = (0.1000\;\mathrm{M})(28.40 - 11.60)\;\mathrm{mL} = 1.680\;\mathrm{mmol}.$$
Dividing by $V_{\text{aliq}} = 25.00\;\mathrm{mL}$:
$$[\ce{NaOH}] = \dfrac{1.680\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.06720\;\mathrm{M}, \qquad [\ce{Na2CO3}] = \dfrac{1.160\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.04640\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-pp-5-2-4',
          number: '5.8',
          title: 'Algebraic Diagnostic Formulas for Warder Titration Regimes',
          difficulty: 'Derivation',
          promptTex: String.raw`In a Warder double-indicator titration of a $V_a$ sample using $\ce{HCl}$ of molarity $M$, phenolphthalein consumes volume $V_1$ and subsequent methyl orange consumes additional volume $V_2$.
(a) Prove that $V_1 < V_2$ uniquely identifies a $\ce{CO3^{2-}}/\ce{HCO3^-}$ mixture and derive $[ \ce{CO3^{2-}} ]$ and $[ \ce{HCO3^-} ]_0$ in terms of $M, V_1, V_2, V_a$.
(b) State the exact volume ratios $V_1 : V_2$ expected for pure $\ce{NaOH}$, pure $\ce{Na2CO3}$, and pure $\ce{NaHCO3}$.`,
          hintTex: String.raw`In a $\ce{CO3^{2-}}/\ce{HCO3^-}$ mixture, $n_{\ce{OH^-}} = 0$, so $M V_1 = n_{\ce{CO3^{2-}}}$ and $M V_2 = n_{\ce{CO3^{2-}}} + n_{\ce{HCO3^-},0}$.`,
          solutionTex: String.raw`\textbf{(a) $\ce{CO3^{2-}}/\ce{HCO3^-}$ regime:}
For any general carbonate mixture, phenolphthalein titrates $\ce{OH^-}$ plus $\ce{CO3^{2-} -> HCO3^-}$, giving $M V_1 = n_{\ce{OH^-}} + n_{\ce{CO3^{2-}}}$, whereas methyl orange titrates all $\ce{HCO3^-}$ present after $V_1$, giving $M V_2 = n_{\ce{CO3^{2-}}} + n_{\ce{HCO3^-},0}$. Subtracting yields:
$$M(V_1 - V_2) = n_{\ce{OH^-}} - n_{\ce{HCO3^-},0}.$$
Since $\ce{OH^-}$ and $\ce{HCO3^-}$ neutralize each other mutually, at least one vanishes. Thus $V_1 < V_2 \implies n_{\ce{OH^-}} = 0$ and $n_{\ce{HCO3^-},0} > 0$, giving:
$$[\ce{CO3^{2-}}] = \dfrac{M V_1}{V_a}, \qquad [\ce{HCO3^-}]_0 = \dfrac{M(V_2 - V_1)}{V_a}.$$

\textbf{(b) Pure single-component signatures:}
\begin{itemize}
\item Pure $\ce{NaOH}$: $V_1 > 0,\; V_2 = 0$.
\item Pure $\ce{Na2CO3}$: $V_1 = V_2 > 0$ ($1:1$).
\item Pure $\ce{NaHCO3}$: $V_1 = 0,\; V_2 > 0$.
\end{itemize}`,
        },
      ],
      formulaSheet: [
        {
          name: 'Generalized Equivalence Stoichiometry',
          formulaTex: String.raw`a\,M_{\text{acid}} V_{\text{acid}} = b\,M_{\text{base}} V_{\text{base}}`,
          conditionNote: String.raw`Valid when each acid formula delivers $a$ protons and each base formula accepts $b$ protons.`,
        },
        {
          name: 'Back-Titration Proton Balance',
          formulaTex: String.raw`n_{\ce{H^+},\text{sample}} = n_{\ce{H^+},\text{total}} - n_{\ce{OH^-},\text{back}}`,
          conditionNote: String.raw`Gives equivalents of basic analyte reacted with excess strong acid.`,
        },
        {
          name: 'Warder Hydroxide/Carbonate Mixture',
          formulaTex: String.raw`n_{\ce{CO3^{2-}}} = M_{\ce{HCl}} V_2, \qquad n_{\ce{OH^-}} = M_{\ce{HCl}}(V_1 - V_2) \quad (V_1 > V_2)`,
          conditionNote: String.raw`$V_1$ is phenolphthalein volume; $V_2$ is additional methyl orange volume.`,
        },
        {
          name: 'Warder Carbonate/Bicarbonate Mixture',
          formulaTex: String.raw`n_{\ce{CO3^{2-}}} = M_{\ce{HCl}} V_1, \qquad n_{\ce{HCO3^-},0} = M_{\ce{HCl}}(V_2 - V_1) \quad (V_1 < V_2)`,
          conditionNote: String.raw`Applies when phenolphthalein volume $V_1$ is smaller than additional methyl orange volume $V_2$.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying $M_1 V_1 = M_2 V_2$ blindly to polyprotic acids ($\ce{H2SO4}$, $\ce{H3PO4}$) or dibasic hydroxides ($\ce{Ba(OH)2}$) without inserting the stoichiometric proton ratio $a/b$.`,
        String.raw`Failing to boil off $\ce{CO2}$ before back-titrating an acid digest of $\ce{CaCO3}$ with $\ce{NaOH}$, since dissolved $\ce{H2CO3}$ consumes extra $\ce{OH^-}$.`,
        String.raw`Forgetting in Warder titrations that $V_2$ is the **additional** volume after the phenolphthalein endpoint, not the cumulative burette reading from $0.00\;\mathrm{mL}$.`,
        String.raw`Writing $\ce{H2CO3(aq)}$ or $\ce{NH4OH(aq)}$ as final products instead of $\ce{H2O(l) + CO2(g)}$ and $\ce{NH3(g) + H2O(l)}$ in gas-forming neutralizations.`,
      ],
    },
    {
      id: 'chem-5-3',
      chapterNumber: 5,
      sectionCode: '5.3',
      title: 'Oxidation-Reduction Reactions, Oxidation Numbers, and Half-Reaction Balancing',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-3-5', 'chem-5-1'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Redox Explorer',
          context: 'Separate oxidation and reduction half-cells to watch electron flow across an external wire.',
        },
      ],
      learningObjectives: [
        String.raw`Assign rigorous oxidation numbers across ionic solids, oxyanions, peroxides, metal hydrides, fractional mixed-valence compounds, and organic molecules.`,
        String.raw`Distinguish the oxidized species (reducing agent) from the reduced species (oxidizing agent), and recognize disproportionation and comproportionation topologies.`,
        String.raw`Balance aqueous redox reactions systematically in both acidic ($\ce{H^+/H2O}$) and basic ($\ce{OH^-/H2O}$) media using the ion-electron half-reaction method.`,
        String.raw`Balance complex multi-atom oxidation reactions (e.g., $\ce{As2S3}$, $\ce{FeS2}$) and organic redox couples accurately.`,
      ],
      overviewTex: String.raw`Whereas acid-base reactions transfer protons without changing formal electron ownership, **oxidation-reduction (redox)** reactions redistribute electrons between chemical species. Redox chemistry powers cellular respiration, industrial smelting, corrosion, and electrochemical batteries.

Because free electrons never accumulate in bulk solution, every electron lost in **oxidation** must be absorbed identically in **reduction**. Separating an aqueous reaction into its oxidation and reduction **half-reactions** provides an infallible bookkeeping algorithm that guarantees simultaneous conservation of all atoms and net electric charge in both acidic and basic solutions.`,
      lectureBlocks: [
        {
          id: 'chem-5-3-ox-numbers',
          heading: '1. Electron Transfer Definitions and the IUPAC Oxidation Number Hierarchy',
          bodyTex: String.raw`**Oxidation** is an algebraic increase in oxidation number (loss of electron density), whereas **reduction** is an algebraic decrease in oxidation number (gain of electron density). Always match the agent to its opposite process: the species being oxidized supplies electrons and is the **reducing agent (reductant)**; the species being reduced accepts electrons and is the **oxidizing agent (oxidant)**.

An **oxidation number (oxidation state)** is the hypothetical charge an atom would bear if all heteronuclear bonds were treated as $100\%$ ionic toward the more electronegative atom. Apply the strict priority hierarchy below in order (higher rules override lower ones):
\begin{enumerate}
\item **Free elements:** Every atom in an uncombined element ($\ce{Na}$, $\ce{O2}$, $\ce{P4}$, $\ce{S8}$) has oxidation number $0$.
\item **Monatomic ions:** Oxidation number equals the ionic charge ($\ce{Fe^{3+}} \to +3$, $\ce{S^{2-}} \to -2$).
\item **Charge sum invariant:** The sum of oxidation numbers equals $0$ in a neutral molecule/formula unit and equals $z$ in a polyatomic ion of net charge $z$.
\item **Fixed-valence metals and fluorine:** Group $1$ metals are always $+1$; Group $2$ metals are always $+2$; aluminum is $+3$; fluorine in all compounds is always $-1$.
\item **Hydrogen:** $+1$ when bonded to nonmetals, $-1$ in binary metal hydrides ($\ce{NaH}$, $\ce{CaH2}$, $\ce{LiAlH4}$).
\item **Oxygen:** $-2$ in most compounds, except $+2$ in $\ce{OF2}$, $+1$ in $\ce{O2F2}$, $-1$ in **peroxides** ($\ce{H2O2}$, $\ce{Na2O2}$, $\ce{BaO2}$), and $-\dfrac{1}{2}$ in **superoxides** ($\ce{KO2}$).
\end{enumerate}

When a single element occupies chemically inequivalent sites, the formal average oxidation state may be fractional (e.g., $\ce{Fe}$ in $\ce{Fe3O4}$ averages $+\dfrac{8}{3}$ from one $\ce{Fe^{2+}}$ and two $\ce{Fe^{3+}}$; central vs. terminal sulfur in tetrathionate $\ce{S4O6^{2-}}$ averages $+\dfrac{5}{2}$ from two sulfurs at $+5$ and two bridging sulfurs at $0$). For organic reactions, assigning average carbon oxidation states via the formula rule ($x_{\ce{C}} = -\dfrac{n_{\ce{H}} - 2n_{\ce{O}} - z}{n_{\ce{C}}}$) or drawing bond-electronegativity partitions ($\ce{C-C} = 0$, $\ce{C-H} \to -1$ on $\ce{C}$, $\ce{C-O} \to +1$ per bond on $\ce{C}$) immediately tracks electron counts.`,
        },
        {
          id: 'chem-5-3-half-rxn',
          heading: '2. The Ion-Electron Half-Reaction Algorithm (Acidic & Basic Media)',
          bodyTex: String.raw`Split the skeletal ionic equation into one oxidation half-reaction and one reduction half-reaction, then execute these six steps on each half-reaction independently:
\begin{enumerate}
\item **Balance all atoms other than $\ce{O}$ and $\ce{H}$** (for instance $\ce{Cr}$ in $\ce{Cr2O7^{2-} -> 2 Cr^{3+}}$ or $\ce{C}$ in $\ce{C2O4^{2-} -> 2 CO2}$).
\item **Balance oxygen atoms** by adding $\ce{H2O}$ to the oxygen-deficient side.
\item **Balance hydrogen atoms** by adding $\ce{H^+}$ to the hydrogen-deficient side.
\item **Balance total electric charge** by adding electrons ($\ce{e^-}$) to the more positive side. Verify that the number of electrons added equals $\Delta(\text{oxidation number}) \times (\text{number of oxidized/reduced atoms})$.
\item **Equalize electron transfer** by multiplying each half-reaction by integers so $n_{e^-,\text{lost}} = n_{e^-,\text{gained}} = \mathrm{lcm}(n_{e^-,\text{ox}}, n_{e^-,\text{red}})$, add the two half-reactions, and cancel electrons plus any common $\ce{H2O}$ or $\ce{H^+}$ across both sides.
\item **Convert to basic medium (if required):** For every remaining $\ce{H^+}$ (say $k\;\ce{H^+}$), add $k\;\ce{OH^-}$ to **both sides**. Combine $\ce{H^+ + OH^- -> H2O}$ on the acidic side, then cancel net $\ce{H2O}$ molecules across the equation. (Equivalently, directly balance excess $\ce{O}$ atoms in Step $2/3$ by adding $2\;\ce{OH^-}$ for each needed $\ce{O}$ and $1\;\ce{H2O}$ to the opposite side, though neutralizing acidic form is far less error-prone.)
\end{enumerate}`,
        },
        {
          id: 'chem-5-3-special-topologies',
          heading: '3. Disproportionation, Comproportionation, and Multi-Atom Oxidation',
          bodyTex: String.raw`Three redox patterns frequently trip up mechanical balancing unless handled deliberately via half-reactions:
\begin{itemize}
\item **Disproportionation (auto-oxidation-reduction):** One reactant species at an intermediate oxidation state simultaneously acts as both oxidizing and reducing agent, splitting into one higher and one lower oxidation state:
$$\ce{Cl2(g) + 2 OH^-(aq) -> Cl^-(aq) + ClO^-(aq) + H2O(l)} \qquad (0 \to -1 \text{ and } +1).$$
Simply place the same starting species ($\ce{Cl2}$) on the reactant side of **both** half-reactions.
\item **Comproportionation:** The exact reverse of disproportionation, where two oxidation states of the same element converge to one intermediate oxidation state:
$$\ce{IO3^-(aq) + 5 I^-(aq) + 6 H^+(aq) -> 3 I2(s) + 3 H2O(l)} \qquad (+5 \text{ and } -1 \to 0).$$
\item **Multi-atom oxidation in a single formula unit:** In sulfide minerals such as $\ce{As2S3}$, $\ce{FeS2}$, or $\ce{Cu2S}$, **multiple elements** inside the same reactant formula oxidize together (e.g., $\ce{As(III) -> As(V)}$ and $\ce{S(-II) -> S(VI)}$). Keep the entire formula unit $\ce{As2S3}$ intact inside the single oxidation half-reaction, balance both $\ce{As}$ and $\ce{S}$ atoms first, then let $\ce{H2O}$, $\ce{H^+}$, and $\ce{e^-}$ balance automatically without ever breaking $\ce{As2S3}$ apart.
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-3-1',
          number: 'Example 5.3.1',
          title: 'Non-Standard Oxidation States: Peroxo Complexes, Ferrate, and Ethanol Oxidation',
          promptTex: String.raw`Assign the oxidation number of every atom in:
(a) chromium(VI) peroxide $\ce{CrO5}$ (which contains two peroxo $\ce{O2^{2-}}$ ligands and one oxo $\ce{O^{2-}}$ ligand);
(b) potassium ferrate $\ce{K2FeO4}$;
(c) the average carbon oxidation state change in $\ce{CH3CH2OH -> CH3COOH}$.`,
          stepsNote: String.raw`Blindly setting $\ce{O} = -2$ in $\ce{CrO5}$ would yield an impossible $+10$ state for chromium, exceeding its $6$ valence electrons. Always check structural peroxo linkages.`,
          solutionTex: String.raw`\textbf{(a) Chromium(VI) peroxide $\ce{CrO5}$:}
Because chromium only possesses $6$ valence electrons, $+10$ is chemically impossible. $\ce{CrO5}$ has a butterfly structure containing two peroxo bridges ($\ce{-O-O-}$, four oxygens at $-1$) and one terminal oxo ($\ce{=O}$ at $-2$):
$$x_{\ce{Cr}} + 4(-1) + 1(-2) = 0 \implies x_{\ce{Cr}} = +6.$$

\textbf{(b) Potassium ferrate $\ce{K2FeO4}$:}
Group $1$ potassium is fixed at $+1$ and normal oxo ligands are $-2$:
$$2(+1) + x_{\ce{Fe}} + 4(-2) = 0 \implies x_{\ce{Fe}} = +6.$$

\textbf{(c) Oxidation of ethanol to acetic acid:}
Using $x_{\ce{C,avg}} = -\dfrac{n_{\ce{H}} - 2n_{\ce{O}}}{n_{\ce{C}}}$:
$$\text{Ethanol } (\ce{C2H6O}): \quad x_{\ce{C,avg}} = -\dfrac{6 - 2(1)}{2} = -2; \qquad \text{Acetic acid } (\ce{C2H4O2}): \quad x_{\ce{C,avg}} = -\dfrac{4 - 2(2)}{2} = 0.$$
Each of the $2$ carbons increases in oxidation state by $+2$ on average, corresponding to a $4\;\mathrm{e^-}$ oxidation per ethanol molecule ($\ce{C2H5OH + H2O -> CH3COOH + 4 H^+ + 4 e^-}$).`,
        },
        {
          id: 'chem-ex-5-3-2',
          number: 'Example 5.3.2',
          title: 'Dichromate-Ethanol Acidic Redox and Permanganate-Cyanide Basic Redox',
          promptTex: String.raw`Balance both aqueous redox reactions using the half-reaction method:
(a) Acidic breathalyzer oxidation: $\ce{Cr2O7^{2-}(aq) + C2H5OH(aq) -> Cr^{3+}(aq) + CH3COOH(aq)}$;
(b) Basic cyanide detoxification: $\ce{MnO4^-(aq) + CN^-(aq) -> MnO2(s) + OCN^-(aq)}$.`,
          stepsNote: String.raw`For (b), balance completely in acidic medium first, then neutralize every remaining $\ce{H^+}$ by adding equal $\ce{OH^-}$ to both sides.`,
          solutionTex: String.raw`\textbf{(a) Dichromate + ethanol in acidic solution:}
Reduction half-reaction ($\ce{Cr}$ goes $+6 \to +3$, $2 \times 3 = 6\;\mathrm{e^-}$):
$$\ce{Cr2O7^{2-} + 14 H^+ + 6 e^- -> 2 Cr^{3+} + 7 H2O}.$$
Oxidation half-reaction ($\ce{C}$ averages $-2 \to 0$, $2 \times 2 = 4\;\mathrm{e^-}$):
$$\ce{C2H5OH + H2O -> CH3COOH + 4 H^+ + 4 e^-}.$$
Using $\mathrm{lcm}(6, 4) = 12\;\mathrm{e^-}$, multiply reduction by $2$ and oxidation by $3$ and sum:
$$\ce{2 Cr2O7^{2-} + 28 H^+ + 3 C2H5OH + 3 H2O -> 4 Cr^{3+} + 14 H2O + 3 CH3COOH + 12 H^+}.$$
Cancel $12\,\ce{H^+}$ and $3\,\ce{H2O}$ across sides:
$$\ce{2 Cr2O7^{2-}(aq) + 3 C2H5OH(aq) + 16 H^+(aq) -> 4 Cr^{3+}(aq) + 3 CH3COOH(aq) + 11 H2O(l)}.$$
Check atoms: $4\,\ce{Cr}$, $6\,\ce{C}$, $34\,\ce{H}$, $17\,\ce{O}$ on both sides. Net charge: $2(-2) + 16(+1) = +12$ left; $4(+3) = +12$ right.

\textbf{(b) Permanganate + cyanide in basic solution:}
Reduction half-reaction ($3\;\mathrm{e^-}$): $\ce{MnO4^- + 4 H^+ + 3 e^- -> MnO2(s) + 2 H2O}$.
Oxidation half-reaction ($2\;\mathrm{e^-}$): $\ce{CN^- + H2O -> OCN^- + 2 H^+ + 2 e^-}$.
Multiply reduction by $2$ and oxidation by $3$ ($6\;\mathrm{e^-}$ total) and sum to acidic form:
$$\ce{2 MnO4^- + 3 CN^- + 2 H^+ -> 2 MnO2(s) + 3 OCN^- + H2O}.$$
Add $2\,\ce{OH^-}$ to both sides, combining $2\,\ce{H^+} + 2\,\ce{OH^-} \to 2\,\ce{H2O}$ on the left, then cancel $1\,\ce{H2O}$:
$$\ce{2 MnO4^-(aq) + 3 CN^-(aq) + H2O(l) -> 2 MnO2(s) + 3 OCN^-(aq) + 2 OH^-(aq)}.$$
Check atoms: $2\,\ce{Mn}$, $3\,\ce{C}$, $3\,\ce{N}$, $2\,\ce{H}$, $9\,\ce{O}$ on both sides. Net charge: $-2 - 3 = -5$ left; $-3 - 2 = -5$ right.`,
        },
        {
          id: 'chem-ex-5-3-3',
          number: 'Example 5.3.3',
          title: 'Multi-Atom Oxidation of Arsenic(III) Sulfide and Phosphorus Disproportionation',
          promptTex: String.raw`Balance:
(a) $\ce{As2S3(s) + NO3^-(aq) -> H3AsO4(aq) + SO4^{2-}(aq) + NO(g)}$ in acidic solution;
(b) $\ce{P4(s) + OH^-(aq) + H2O(l) -> PH3(g) + H2PO2^-(aq)}$ (disproportionation in basic solution).`,
          stepsNote: String.raw`In (a), keep $\ce{As2S3}$ whole inside one oxidation half-reaction because both $\ce{As}$ and $\ce{S}$ are oxidized. In (b), write $\ce{P4}$ on the left of both half-reactions.`,
          solutionTex: String.raw`\textbf{(a) Multi-atom oxidation of $\ce{As2S3}$ in acidic solution:}
In the oxidation half-reaction, $2\,\ce{As(+3) -> As(+5)}$ ($+4\;\mathrm{e^-}$) and $3\,\ce{S(-2) -> S(+6)}$ ($+24\;\mathrm{e^-}$), for $28\;\mathrm{e^-}$ total:
$$\ce{As2S3(s) + 20 H2O -> 2 H3AsO4 + 3 SO4^{2-} + 34 H^+ + 28 e^-}.$$
Reduction half-reaction ($3\;\mathrm{e^-}$):
$$\ce{NO3^- + 4 H^+ + 3 e^- -> NO(g) + 2 H2O}.$$
With $\mathrm{lcm}(28, 3) = 84\;\mathrm{e^-}$, multiply oxidation by $3$ and reduction by $28$:
$$\ce{3 As2S3 + 60 H2O + 28 NO3^- + 112 H^+ -> 6 H3AsO4 + 9 SO4^{2-} + 102 H^+ + 28 NO + 56 H2O}.$$
Cancel $56\,\ce{H2O}$ and $102\,\ce{H^+}$:
$$\ce{3 As2S3(s) + 28 NO3^-(aq) + 10 H^+(aq) + 4 H2O(l) -> 6 H3AsO4(aq) + 9 SO4^{2-}(aq) + 28 NO(g)}.$$
Check atoms: $6\,\ce{As}$, $9\,\ce{S}$, $28\,\ce{N}$, $18\,\ce{H}$, $88\,\ce{O}$ on both sides. Net charge: $-28 + 10 = -18$ left; $9(-2) = -18$ right.

\textbf{(b) Disproportionation of white phosphorus $\ce{P4}$ in basic solution:}
Reduction ($\ce{P4 -> 4 PH3}$, $0 \to -3$, $12\;\mathrm{e^-}$):
$$\ce{P4(s) + 12 H^+ + 12 e^- -> 4 PH3(g)}.$$
Oxidation ($\ce{P4 -> 4 H2PO2^-}$, $0 \to +1$, $4\;\mathrm{e^-}$):
$$\ce{P4(s) + 8 H2O -> 4 H2PO2^- + 8 H^+ + 4 e^-}.$$
Multiply oxidation by $3$ ($12\;\mathrm{e^-}$ total) and sum:
$$\ce{4 P4(s) + 24 H2O -> 4 PH3(g) + 12 H2PO2^- + 12 H^+}.$$
Add $12\,\ce{OH^-}$ to both sides ($12\,\ce{H^+} + 12\,\ce{OH^-} = 12\,\ce{H2O}$ on the right), cancel $12\,\ce{H2O}$, and divide all coefficients by $\gcd = 4$:
$$\ce{P4(s) + 3 OH^-(aq) + 3 H2O(l) -> PH3(g) + 3 H2PO2^-(aq)}.$$
Check atoms: $4\,\ce{P}$, $9\,\ce{H}$, $6\,\ce{O}$ on both sides. Net charge: $-3$ on both sides.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-3-1',
          number: '5.9',
          title: 'Permanganate Oxidation of Hydrogen Peroxide in Acidic Medium',
          difficulty: 'Foundational',
          promptTex: String.raw`Balance the redox reaction between permanganate and hydrogen peroxide in dilute $\ce{H2SO4}$:
$$\ce{MnO4^-(aq) + H2O2(aq) -> Mn^{2+}(aq) + O2(g)},$$
and identify the oxidizing agent and reducing agent.`,
          hintTex: String.raw`In $\ce{H2O2}$, oxygen has oxidation state $-1$ and is oxidized to $\ce{O2}$ ($0$).`,
          solutionTex: String.raw`Reduction ($5\;\mathrm{e^-}$): $\ce{MnO4^- + 8 H^+ + 5 e^- -> Mn^{2+} + 4 H2O}$.
Oxidation ($2\;\mathrm{e^-}$): $\ce{H2O2 -> O2 + 2 H^+ + 2 e^-}$.
Multiply reduction by $2$ and oxidation by $5$ ($10\;\mathrm{e^-}$ total) and cancel $10\,\ce{H^+}$:
$$\ce{2 MnO4^-(aq) + 5 H2O2(aq) + 6 H^+(aq) -> 2 Mn^{2+}(aq) + 5 O2(g) + 8 H2O(l)}.$$
Oxidizing agent: $\ce{MnO4^-}$ ($\ce{Mn}: +7 \to +2$); reducing agent: $\ce{H2O2}$ ($\ce{O}: -1 \to 0$).`,
        },
        {
          id: 'chem-pp-5-3-2',
          number: '5.10',
          title: 'Hot Alkaline Disproportionation of Chlorine to Chloride and Chlorate',
          difficulty: 'Standard',
          promptTex: String.raw`In hot concentrated aqueous base, chlorine gas disproportionates into chloride and chlorate ions:
$$\ce{Cl2(g) + OH^-(aq) ->[\Delta] Cl^-(aq) + ClO3^-(aq) + H2O(l)}.$$
Balance this equation via half-reactions.`,
          hintTex: String.raw`Compare $\ce{Cl2 + 2 e^- -> 2 Cl^-}$ with $\ce{Cl2 + 6 H2O -> 2 ClO3^- + 12 H^+ + 10 e^-}$, then convert to basic medium.`,
          solutionTex: String.raw`Reduction ($2\;\mathrm{e^-}$): $\ce{Cl2 + 2 e^- -> 2 Cl^-}$.
Oxidation ($10\;\mathrm{e^-}$): $\ce{Cl2 + 6 H2O -> 2 ClO3^- + 12 H^+ + 10 e^-}$.
Multiply reduction by $5$, add oxidation, and add $12\,\ce{OH^-}$ to both sides:
$$\ce{6 Cl2 + 12 OH^- -> 10 Cl^- + 2 ClO3^- + 6 H2O}.$$
Dividing by $\gcd = 2$:
$$\ce{3 Cl2(g) + 6 OH^-(aq) ->[\Delta] 5 Cl^-(aq) + ClO3^-(aq) + 3 H2O(l)}.$$`,
        },
        {
          id: 'chem-pp-5-3-3',
          number: '5.11',
          title: 'Alkaline Aluminum Dissolution by Nitrate Ion',
          difficulty: 'Standard',
          promptTex: String.raw`Balance the redox equation in basic aqueous solution in which metallic aluminum reduces nitrate ion to ammonia gas:
$$\ce{Al(s) + NO3^-(aq) -> [Al(OH)4]^-(aq) + NH3(g)}.$$`,
          hintTex: String.raw`Balance each half-reaction in acidic medium first ($\ce{Al + 4 H2O -> [Al(OH)4]^- + 4 H^+ + 3 e^-}$ and $\ce{NO3^- + 9 H^+ + 8 e^- -> NH3 + 3 H2O}$), then convert to basic medium.`,
          solutionTex: String.raw`Oxidation ($3\;\mathrm{e^-}$): $\ce{Al + 4 H2O -> [Al(OH)4]^- + 4 H^+ + 3 e^-}$.
Reduction ($8\;\mathrm{e^-}$): $\ce{NO3^- + 9 H^+ + 8 e^- -> NH3 + 3 H2O}$.
With $\mathrm{lcm}(3, 8) = 24\;\mathrm{e^-}$, multiply oxidation by $8$ and reduction by $3$:
$$\ce{8 Al + 32 H2O + 3 NO3^- + 27 H^+ -> 8 [Al(OH)4]^- + 32 H^+ + 3 NH3 + 9 H2O}.$$
Cancel $9\,\ce{H2O}$ and $27\,\ce{H^+}$ to get $5\,\ce{H^+}$ on the right, then add $5\,\ce{OH^-}$ to both sides and cancel $5\,\ce{H2O}$:
$$\ce{8 Al(s) + 3 NO3^-(aq) + 5 OH^-(aq) + 18 H2O(l) -> 8 [Al(OH)4]^-(aq) + 3 NH3(g)}.$$
Check atoms: $8\,\ce{Al}$, $3\,\ce{N}$, $41\,\ce{H}$, $32\,\ce{O}$ on both sides. Net charge: $-8$ on both sides.`,
        },
        {
          id: 'chem-pp-5-3-4',
          number: '5.12',
          title: 'General Disproportionation Ratio of Elemental Chalcogens in Alkali',
          difficulty: 'Derivation',
          promptTex: String.raw`In hot concentrated alkali, sulfur ($n = 8$, $\ce{S8}$) disproportionates into sulfide $\ce{S^{2-}}$ and thiosulfate $\ce{S2O3^{2-}}$, whereas chlorine ($n = 2$, $\ce{Cl2}$) can yield $\ce{Cl^-}$ and any oxohalide $\ce{ClO_k^-}$ ($k \in \{1, 2, 3, 4\}$).
(a) Derive the general balanced basic equation for $\ce{Cl2 + OH^- -> Cl^- + ClO_k^- + H2O}$ in terms of $k$.
(b) Balance $\ce{S8(s) + OH^-(aq) -> S^{2-}(aq) + S2O3^{2-}(aq) + H2O(l)}$ using half-reactions.`,
          hintTex: String.raw`In $\ce{ClO_k^-}$, chlorine has oxidation number $2k - 1$, so oxidizing $\ce{Cl2}$ to $2\,\ce{ClO_k^-}$ transfers $2(2k - 1)$ electrons.`,
          solutionTex: String.raw`\textbf{(a) General chlorine disproportionation:}
Reduction: $\ce{Cl2 + 2 e^- -> 2 Cl^-}$ ($2\;\mathrm{e^-}$).
Oxidation: $\ce{Cl2 + 2k H2O -> 2 ClO_k^- + 4k H^+ + 2(2k - 1) e^-}$.
Multiply reduction by $(2k - 1)$ and add oxidation:
$$2k\,\ce{Cl2} + 2k\,\ce{H2O} \to 2(2k - 1)\,\ce{Cl^-} + 2\,\ce{ClO_k^-} + 4k\,\ce{H^+}.$$
Adding $4k\,\ce{OH^-}$ to both sides ($4k\,\ce{H2O}$ formed on the right, cancel $2k\,\ce{H2O}$) and dividing by $2$:
$$k\,\ce{Cl2(g)} + 2k\,\ce{OH^-(aq)} \to (2k - 1)\,\ce{Cl^-(aq)} + \ce{ClO_k^-(aq)} + k\,\ce{H2O(l)}.$$
Check $k = 1$: $\ce{Cl2 + 2 OH^- -> Cl^- + ClO^- + H2O}$; check $k = 3$: $\ce{3 Cl2 + 6 OH^- -> 5 Cl^- + ClO3^- + 3 H2O}$.

\textbf{(b) Sulfur disproportionation:}
Reduction ($16\;\mathrm{e^-}$): $\ce{S8 + 16 e^- -> 8 S^{2-}}$.
Oxidation ($16\;\mathrm{e^-}$, since $\ce{S}: 0 \to +2$): $\ce{S8 + 12 H2O -> 4 S2O3^{2-} + 24 H^+ + 16 e^-}$.
Adding both directly (electron counts already match at $16\;\mathrm{e^-}$), adding $24\,\ce{OH^-}$ to both sides, canceling $12\,\ce{H2O}$, and dividing by $\gcd = 2$:
$$\ce{S8(s) + 12 OH^-(aq) -> 4 S^{2-}(aq) + 2 S2O3^{2-}(aq) + 6 H2O(l)}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Acidic Permanganate Couple',
          formulaTex: String.raw`\ce{MnO4^-(aq) + 8 H^+(aq) + 5 e^- -> Mn^{2+}(aq) + 4 H2O(l)}`,
          conditionNote: String.raw`Standard $5$-electron reduction of deep-purple $\mathrm{Mn(VII)}$ to pale-pink or colorless $\mathrm{Mn(II)}$.`,
        },
        {
          name: 'Acidic Dichromate Couple',
          formulaTex: String.raw`\ce{Cr2O7^{2-}(aq) + 14 H^+(aq) + 6 e^- -> 2 Cr^{3+}(aq) + 7 H2O(l)}`,
          conditionNote: String.raw`Standard $6$-electron reduction per formula unit of orange $\ce{Cr2O7^{2-}}$ to green $\ce{Cr^{3+}}$.`,
        },
        {
          name: 'Oxalate Oxidation Couple',
          formulaTex: String.raw`\ce{C2O4^{2-}(aq) -> 2 CO2(g) + 2 e^-}`,
          conditionNote: String.raw`Used both for primary-standard standardization and quantitative redox analysis.`,
        },
        {
          name: 'Organic Average Carbon Oxidation State',
          formulaTex: String.raw`x_{\ce{C,avg}} = -\dfrac{n_{\ce{H}} - 2n_{\ce{O}} - z}{n_{\ce{C}}}`,
          conditionNote: String.raw`Valid for ions or molecules of formula $\ce{C}_{n_{\ce{C}}}\ce{H}_{n_{\ce{H}}}\ce{O}_{n_{\ce{O}}}^z$ containing $\ce{C}$, $\ce{H}$, and $\ce{O}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Blindly assuming oxygen is $-2$ in peroxides ($\ce{H2O2}$, $\ce{Na2O2}$, $\ce{CrO5}$) or $\ce{OF2}$, or setting hydrogen to $+1$ in metal hydrides ($\ce{NaH}$, $\ce{CaH2}$, $\ce{LiAlH4}$).`,
        String.raw`Omitting $\ce{e^-}$ when balancing half-reactions or forgetting to scale both half-reactions so electrons cancel identically.`,
        String.raw`Breaking a multi-atom oxidized solid such as $\ce{As2S3}$ or $\ce{FeS2}$ into separate disconnected ion pieces instead of keeping the formula unit intact inside one oxidation half-reaction.`,
        String.raw`Forgetting to add $\ce{OH^-}$ to **both** sides when neutralizing $\ce{H^+}$ to switch from acidic to basic medium, which breaks atom and charge balance.`,
      ],
    },
    {
      id: 'chem-5-4',
      chapterNumber: 5,
      sectionCode: '5.4',
      title: 'Metal and Halogen Activity Series, Single-Displacement, and Oxidizing Acids',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-5-1', 'chem-5-2', 'chem-5-3'],
      learningObjectives: [
        String.raw`Predict spontaneity of aqueous metal-cation and halogen-halide single-displacement reactions using the empirical activity series.`,
        String.raw`Classify metal reactivity with cold water, steam, non-oxidizing mineral acids ($\ce{HCl}$, dilute $\ce{H2SO4}$), and strong alkaline solutions (amphoteric metals $\ce{Al}$, $\ce{Zn}$, $\ce{Be}$).`,
        String.raw`Contrast non-oxidizing acid dissolution against oxidizing acids (dilute and concentrated $\ce{HNO3}$, hot concentrated $\ce{H2SO4}$, and aqua regia) for coinage metals below $\ce{H2}$ and passivated metals.`,
        String.raw`Solve cementation mass-change ($\Delta m$) problems on immersed metal strips and dual-metal alloy dissolution problems.`,
      ],
      overviewTex: String.raw`In a **single-displacement redox reaction**, a free element displaces another element from its aqueous compound: either a more reactive metal reduces a less reactive metal cation ($\ce{M_1(s) + M_2^{n+}(aq) -> M_1^{m+}(aq) + M_2(s)}$), or a stronger halogen oxidant oxidizes a heavier halide ($\ce{X_2 + 2 Y^- -> 2 X^- + Y_2}$).

While non-oxidizing acids such as $\ce{HCl}$ dissolve only metals lying **above hydrogen** in the activity series by reducing $\ce{H^+}$ to $\ce{H2(g)}$, **oxidizing acids** ($\ce{HNO3}$ and hot concentrated $\ce{H2SO4}$) bypass hydrogen evolution entirely by reducing nitrate or sulfate, enabling them to dissolve coinage metals ($\ce{Cu}$, $\ce{Ag}$, $\ce{Hg}$) that are immune to $\ce{HCl}$.`,
      lectureBlocks: [
        {
          id: 'chem-5-4-activity-series',
          heading: '1. The Metal and Halogen Activity Series and Water/Acid Regimes',
          bodyTex: String.raw`Ordering metals by their standard tendency to undergo aqueous oxidation defines the **metal activity series** (most strongly reducing on the left, noblest on the right):
$$\ce{Li > K > Ba > Sr > Ca > Na > Mg > Al > Mn > Zn > Cr > Fe > Cd > Co > Ni > Sn > Pb > (H2) > Cu > Ag > Hg > Pt > Au}.$$
Any metal $M_1$ lying to the **left** of (above) species $M_2^{n+}$ spontaneously reduces $M_2^{n+}$ to elemental $M_2$ while oxidizing itself to $M_1^{m+}$. The placement of $\ce{(H2)}$ partitions metals cleanly into four experimental reactivity zones:

$$\begin{array}{lll}
\textbf{Metal Tier} & \textbf{Reagent Threshold} & \textbf{Representative Net Ionic Reaction} \\
\hline
\ce{Li, K, Ba, Sr, Ca, Na} & \text{Cold liquid } \ce{H2O} & \ce{2 Na(s) + 2 H2O(l) -> 2 Na^+(aq) + 2 OH^-(aq) + H2(g)} \\
\ce{Mg, Al, Zn, Fe} & \text{Hot steam } \ce{H2O(g)} & \ce{Mg(s) + H2O(g) -> MgO(s) + H2(g)}, \quad \ce{3 Fe + 4 H2O(g) -> Fe3O4 + 4 H2} \\
\ce{Mg} \text{ down through } \ce{Pb} & \text{Non-oxidizing acids } (\ce{HCl}, \text{ dil. } \ce{H2SO4}) & \ce{Fe(s) + 2 H^+(aq) -> Fe^{2+}(aq) + H2(g)} \\
\ce{Cu, Ag, Hg, Pt, Au} & \text{No reaction with } \ce{H^+} \text{ (non-oxidizing)} & \text{No } \ce{H2} \text{ evolution; require oxidizing acids or complexation}
\end{array}$$

Note two vital details for problem solving: (1) iron dissolving in non-oxidizing $\ce{HCl}$ stops at **iron(II)** ($\ce{Fe^{2+}}$), because $\ce{H^+}$ cannot oxidize $\ce{Fe^{2+}}$ to $\ce{Fe^{3+}}$; and (2) **amphoteric metals** ($\ce{Al}$, $\ce{Zn}$, $\ce{Be}$) also dissolve vigorously in strong aqueous base ($\ce{NaOH}$), evolving $\ce{H2(g)}$ while forming soluble hydroxo-complexes:
\begin{equation}
\ce{2 Al(s) + 2 OH^-(aq) + 6 H2O(l) -> 2 [Al(OH)4]^-(aq) + 3 H2(g)}, \qquad \ce{Zn(s) + 2 OH^-(aq) + 2 H2O(l) -> [Zn(OH)4]^{2-}(aq) + H2(g)}.
\end{equation}

Among nonmetals, the **halogen oxidizing series** decreases monotonically down Group $17$:
$$\ce{F2 > Cl2 > Br2 > I2}.$$
Thus aqueous $\ce{Cl2}$ displaces $\ce{Br2}$ from $\ce{Br^-}$ and $\ce{I2}$ from $\ce{I^-}$ ($\ce{Cl2(aq) + 2 Br^-(aq) -> 2 Cl^-(aq) + Br2(aq)}$), whereas $\ce{I2}$ cannot oxidize $\ce{Br^-}$ or $\ce{Cl^-}$ (and $\ce{F2}$ reacts violently with water itself to liberate $\ce{O2}$).`,
        },
        {
          id: 'chem-5-4-oxidizing-acids',
          heading: String.raw`2. Oxidizing Acids ($\ce{HNO3}$, Hot $\ce{H2SO4}$), Passivation, and Aqua Regia`,
          bodyTex: String.raw`Because $\ce{NO3^-}$ in acidic solution is a much stronger oxidizing agent than $\ce{H^+(aq)}$, nitric acid readily dissolves $\ce{Cu}$, $\ce{Ag}$, and $\ce{Hg}$ even though they lie below $\ce{H2}$. Instead of $\ce{H2(g)}$, nitrogen is reduced to nitrogen oxides whose identity depends on acid concentration:
\begin{itemize}
\item **Concentrated $\ce{HNO3}$ ($16\;\mathrm{M}$)** favors brown nitrogen dioxide ($\ce{NO2}$, $+4$):
\begin{equation}
\ce{Cu(s) + 4 H^+(aq) + 2 NO3^-(aq) -> Cu^{2+}(aq) + 2 NO2(g) + 2 H2O(l)},
\end{equation}
\begin{equation}
\ce{Ag(s) + 2 H^+(aq) + NO3^-(aq) -> Ag^+(aq) + NO2(g) + H2O(l)}.
\end{equation}
\item **Dilute $\ce{HNO3}$ ($3\text{--}6\;\mathrm{M}$)** favors colorless nitric oxide ($\ce{NO}$, $+2$), which turns brown upon touching air:
\begin{equation}
\ce{3 Cu(s) + 8 H^+(aq) + 2 NO3^-(aq) -> 3 Cu^{2+}(aq) + 2 NO(g) + 4 H2O(l)}.
\end{equation}
\item **Hot concentrated $\ce{H2SO4}$** acts as an oxidizing acid toward copper and silver, releasing sulfur dioxide ($\ce{SO2(g)}$):
\begin{equation}
\ce{Cu(s) + 2 H2SO4(conc) ->[\Delta] CuSO4(aq) + SO2(g) + 2 H2O(l)}.
\end{equation}
\end{itemize}

Conversely, **passivation** occurs when cold concentrated $\ce{HNO3}$ rapidly coats active metals such as $\ce{Al}$, $\ce{Cr}$, or $\ce{Fe}$ with an ultra-thin, dense oxide film ($\ce{Al2O3}$, $\ce{Cr2O3}$) that halts further dissolution. Meanwhile, the noble metals $\ce{Au}$ and $\ce{Pt}$ resist even hot concentrated $\ce{HNO3}$ alone, yet dissolve in **aqua regia** (a $3:1$ volume mixture of concentrated $\ce{HCl}$ and concentrated $\ce{HNO3}$): nitrate oxidizes gold while high $\ce{Cl^-}$ concentration traps $\ce{Au^{3+}}$ in the very stable square-planar tetrachloroaurate(III) complex:
\begin{equation}
\ce{Au(s) + 3 NO3^-(aq) + 6 H^+(aq) + 4 Cl^-(aq) -> [AuCl4]^-(aq) + 3 NO2(g) + 3 H2O(l)}.
\end{equation}`,
        },
        {
          id: 'chem-5-4-cementation',
          heading: '3. Quantitative Cementation Mass Change on Immersed Metal Strips',
          bodyTex: String.raw`When a strip of metal $A$ (molar mass $M_A$, oxidized valence $+a$) is dipped into an aqueous solution of cation $B^{b+}$ (molar mass $M_B$), the balanced single-displacement reaction is:
\begin{equation}
b\,A(\mathrm{s}) + a\,B^{b+}(\mathrm{aq}) \longrightarrow b\,A^{a+}(\mathrm{aq}) + a\,B(\mathrm{s}).
\end{equation}
Letting $\xi$ be the molar extent of this balanced equation, $b\,\xi$ moles of $A$ dissolve off the strip while $a\,\xi$ moles of $B$ plate onto it. Assuming quantitative adherence of the plated deposit, the measurable change in dry strip mass $\Delta m = m_{\text{final}} - m_{\text{initial}}$ is directly proportional to $\xi$:
\begin{equation}
\Delta m = (a\,M_B - b\,M_A)\,\xi.
\end{equation}
Measuring $\Delta m$ on an analytical balance therefore determines $\xi$, the exact mass of deposited $B$ ($m_B = a\,\xi\,M_B$), and the moles of $B^{b+}$ removed from solution without any titration. Note that $\Delta m$ can be positive (e.g., $\ce{Zn}$ plating heavy $\ce{Ag}$) or negative (e.g., $\ce{Cu}$ losing mass while plating lighter $\ce{Ni}$ if spontaneous, or $\ce{Zn}$ plating lighter $\ce{Cu}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-4-1',
          number: 'Example 5.4.1',
          title: 'Predicting Single-Displacement Spontaneity Across Metals and Halogens',
          promptTex: String.raw`Predict whether a reaction occurs for each pair. If spontaneous, write the balanced net ionic equation; if not, write **NR** and state why:
(a) $\ce{Ni(s) + CuSO4(aq)}$;
(b) $\ce{Ag(s) + HCl(aq)}$;
(c) $\ce{Br2(aq) + NaI(aq)}$;
(d) $\ce{I2(aq) + KCl(aq)}$.`,
          stepsNote: String.raw`Compare metal position in the activity series ($\ce{Ni} > \ce{H2} > \ce{Cu} > \ce{Ag}$) and halogen oxidizing strength ($\ce{Cl2 > Br2 > I2}$).`,
          solutionTex: String.raw`\textbf{(a)} Nickel lies above copper in the activity series ($\ce{Ni > Cu}$), so $\ce{Ni}$ reduces $\ce{Cu^{2+}}$:
$$\ce{Ni(s) + Cu^{2+}(aq) -> Ni^{2+}(aq) + Cu(s)}.$$

\textbf{(b)} Silver lies below hydrogen ($\ce{Ag < H2}$), so non-oxidizing $\ce{H^+}$ cannot oxidize silver: **NR**.

\textbf{(c)} Bromine is a stronger oxidant than iodine ($\ce{Br2 > I2}$):
$$\ce{Br2(aq) + 2 I^-(aq) -> 2 Br^-(aq) + I2(aq)}.$$

\textbf{(d)} Iodine is weaker than chlorine ($\ce{I2 < Cl2}$) and cannot oxidize $\ce{Cl^-}$: **NR**.`,
        },
        {
          id: 'chem-ex-5-4-2',
          number: 'Example 5.4.2',
          title: 'Cementation Mass Gain on a Zinc Strip in Aqueous Silver Nitrate',
          promptTex: String.raw`A clean zinc strip ($M_{\ce{Zn}} = 65.38\;\mathrm{g\cdot mol^{-1}}$) with initial mass $12.400\;\mathrm{g}$ is immersed in $100.0\;\mathrm{mL}$ of $\ce{AgNO3(aq)}$ ($M_{\ce{Ag}} = 107.87\;\mathrm{g\cdot mol^{-1}}$) until all $\ce{Ag^+}$ is displaced onto the strip. After gentle rinsing and drying, the strip weighs $14.655\;\mathrm{g}$. Write the net ionic equation, find the mass of plated silver, and calculate the original molarity of $\ce{AgNO3}$.`,
          stepsNote: String.raw`Each mole of $\ce{Zn}$ dissolving deposits $2\;\mathrm{mol}\;\ce{Ag}$, producing a large mass increase per mole of reaction extent.`,
          solutionTex: String.raw`\textbf{Step 1: Net ionic equation and molar mass difference.}
$$\ce{Zn(s) + 2 Ag^+(aq) -> Zn^{2+}(aq) + 2 Ag(s)}.$$
Per $\xi = 1\;\mathrm{mol}$ of reaction:
$$\Delta M = 2 M_{\ce{Ag}} - M_{\ce{Zn}} = 2(107.87) - 65.38 = 150.36\;\mathrm{g\cdot mol^{-1}}.$$

\textbf{Step 2: Reaction extent $\xi$ from measured mass gain $\Delta m$.}
$$\Delta m = 14.655 - 12.400 = +2.255\;\mathrm{g} \implies \xi = \dfrac{2.255\;\mathrm{g}}{150.36\;\mathrm{g\cdot mol^{-1}}} = 0.01500\;\mathrm{mol}.$$

\textbf{Step 3: Mass of plated silver and initial $\ce{AgNO3}$ molarity.}
$$n_{\ce{Ag^+},0} = 2\xi = 0.03000\;\mathrm{mol} \implies m_{\ce{Ag}} = (0.03000\;\mathrm{mol})(107.87\;\mathrm{g\cdot mol^{-1}}) = 3.236\;\mathrm{g},$$
$$[\ce{AgNO3}]_0 = \dfrac{0.03000\;\mathrm{mol}}{0.1000\;\mathrm{L}} = 0.3000\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-ex-5-4-3',
          number: 'Example 5.4.3',
          title: 'Selective Separation and Assay of an Aluminum-Copper Alloy',
          promptTex: String.raw`A $1.800\;\mathrm{g}$ aluminum-copper alloy sample is treated with excess aqueous $\ce{NaOH}$, liberating $0.0600\;\mathrm{mol}$ of $\ce{H2(g)}$. The insoluble solid residue is filtered, washed, and subsequently dissolved completely in dilute $\ce{HNO3}$.
(a) Write net ionic equations for both steps.
(b) Calculate the mass percentage of aluminum ($M_{\ce{Al}} = 26.982\;\mathrm{g\cdot mol^{-1}}$) and copper ($M_{\ce{Cu}} = 63.546\;\mathrm{g\cdot mol^{-1}}$) in the alloy, and find the moles of $\ce{NO(g)}$ evolved in the second step.`,
          stepsNote: String.raw`Copper does not react with $\ce{NaOH(aq)}$, leaving pure $\ce{Cu(s)}$ for the dilute $\ce{HNO3}$ oxidation step.`,
          solutionTex: String.raw`\textbf{(a) Net ionic equations:}
Step $1$ (amphoteric $\ce{Al}$ in $\ce{NaOH}$; $\ce{Cu}$ does not react):
$$\ce{2 Al(s) + 2 OH^-(aq) + 6 H2O(l) -> 2 [Al(OH)4]^-(aq) + 3 H2(g)}.$$
Step $2$ (remaining $\ce{Cu}$ in dilute $\ce{HNO3}$):
$$\ce{3 Cu(s) + 8 H^+(aq) + 2 NO3^-(aq) -> 3 Cu^{2+}(aq) + 2 NO(g) + 4 H2O(l)}.$$

\textbf{(b) Alloy composition and $\ce{NO(g)}$ moles:}
From Step $1$, $n_{\ce{Al}} = \dfrac{2}{3}\,n_{\ce{H2}} = \dfrac{2}{3}(0.0600\;\mathrm{mol}) = 0.0400\;\mathrm{mol}$:
$$m_{\ce{Al}} = (0.0400\;\mathrm{mol})(26.982\;\mathrm{g\cdot mol^{-1}}) = 1.079\;\mathrm{g}, \qquad w_{\ce{Al}} = \dfrac{1.079}{1.800} \times 100\% = 59.96\%.$$
Remaining copper mass:
$$m_{\ce{Cu}} = 1.800 - 1.079 = 0.721\;\mathrm{g}, \qquad w_{\ce{Cu}} = 40.04\%, \qquad n_{\ce{Cu}} = \dfrac{0.721\;\mathrm{g}}{63.546\;\mathrm{g\cdot mol^{-1}}} = 0.01134\;\mathrm{mol}.$$
In Step $2$, $3\;\mathrm{mol}\;\ce{Cu}$ yields $2\;\mathrm{mol}\;\ce{NO}$:
$$n_{\ce{NO}} = \dfrac{2}{3}(0.01134\;\mathrm{mol}) = 7.56 \times 10^{-3}\;\mathrm{mol}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-4-1',
          number: '5.13',
          title: 'Reactivity Matrix with Cold Water, Acid, and Halides',
          difficulty: 'Foundational',
          promptTex: String.raw`Predict the outcome (**NR** or balanced net ionic equation) for:
(a) $\ce{Ca(s) + H2O(l)}$ (cold);
(b) $\ce{Cu(s) + HCl(aq)}$;
(c) $\ce{Cl2(aq) + KI(aq)}$;
(d) $\ce{Zn(s) + NaOH(aq)}$.`,
          hintTex: String.raw`Recall that $\ce{Ca}$ reacts briskly with cold water, $\ce{Cu}$ lies below $\ce{H2}$, and $\ce{Zn}$ is amphoteric in strong base.`,
          solutionTex: String.raw`\textbf{(a)} $\ce{Ca(s) + 2 H2O(l) -> Ca^{2+}(aq) + 2 OH^-(aq) + H2(g)}$ (or $\ce{Ca(OH)2}$ if saturated).
\textbf{(b)} **NR** ($\ce{Cu}$ is below $\ce{H2}$ and $\ce{HCl}$ is non-oxidizing).
\textbf{(c)} $\ce{Cl2(aq) + 2 I^-(aq) -> 2 Cl^-(aq) + I2(aq)}$.
\textbf{(d)} $\ce{Zn(s) + 2 OH^-(aq) + 2 H2O(l) -> [Zn(OH)4]^{2-}(aq) + H2(g)}$.`,
        },
        {
          id: 'chem-pp-5-4-2',
          number: '5.14',
          title: 'Iron Nail Mass Change in Copper(II) Sulfate Solution',
          difficulty: 'Standard',
          promptTex: String.raw`An iron nail ($M_{\ce{Fe}} = 55.845\;\mathrm{g\cdot mol^{-1}}$) of initial mass $8.500\;\mathrm{g}$ is placed in aqueous $\ce{CuSO4}$ ($M_{\ce{Cu}} = 63.546\;\mathrm{g\cdot mol^{-1}}$). After copper plates onto the nail, its rinsed dry mass is $8.885\;\mathrm{g}$. Assuming iron oxidizes to $\ce{Fe^{2+}}$, calculate the mass of copper deposited.`,
          hintTex: String.raw`Here stoichiometry is $1:1$ ($\ce{Fe + Cu^{2+} -> Fe^{2+} + Cu}$), so each mole of reaction changes mass by $M_{\ce{Cu}} - M_{\ce{Fe}}$.`,
          solutionTex: String.raw`$$\ce{Fe(s) + Cu^{2+}(aq) -> Fe^{2+}(aq) + Cu(s)}.$$
Per mole of reaction extent $\xi$, $\Delta M = 63.546 - 55.845 = 7.701\;\mathrm{g\cdot mol^{-1}}$.
$$\Delta m = 8.885 - 8.500 = 0.385\;\mathrm{g} \implies \xi = \dfrac{0.385\;\mathrm{g}}{7.701\;\mathrm{g\cdot mol^{-1}}} = 0.0500\;\mathrm{mol}.$$
$$m_{\ce{Cu}} = (0.0500\;\mathrm{mol})(63.546\;\mathrm{g\cdot mol^{-1}}) = 3.18\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-pp-5-4-3',
          number: '5.15',
          title: 'Copper-Silver Alloy Dissolution in Concentrated Nitric Acid',
          difficulty: 'Standard',
          promptTex: String.raw`A $2.350\;\mathrm{g}$ copper-silver alloy ($M_{\ce{Cu}} = 63.546\;\mathrm{g\cdot mol^{-1}}$, $M_{\ce{Ag}} = 107.868\;\mathrm{g\cdot mol^{-1}}$) dissolves completely in excess concentrated $\ce{HNO3}$, liberating $0.0500\;\mathrm{mol}$ of $\ce{NO2(g)}$. Set up a $2 \times 2$ system to determine the mass percentage of $\ce{Cu}$ in the alloy.`,
          hintTex: String.raw`Concentrated $\ce{HNO3}$ produces $2\;\mathrm{mol}\;\ce{NO2}$ per $\mathrm{mol}\;\ce{Cu}$ and $1\;\mathrm{mol}\;\ce{NO2}$ per $\mathrm{mol}\;\ce{Ag}$.`,
          solutionTex: String.raw`Let $n_{\ce{Cu}}$ and $n_{\ce{Ag}}$ be moles of each metal. From $\ce{Cu + 4 HNO3 -> Cu(NO3)2 + 2 NO2 + 2 H2O}$ and $\ce{Ag + 2 HNO3 -> AgNO3 + NO2 + H2O}$:
$$63.546\,n_{\ce{Cu}} + 107.868\,n_{\ce{Ag}} = 2.350, \qquad 2\,n_{\ce{Cu}} + n_{\ce{Ag}} = 0.0500.$$
Substitute $n_{\ce{Ag}} = 0.0500 - 2\,n_{\ce{Cu}}$ into the mass equation:
$$63.546\,n_{\ce{Cu}} + 107.868(0.0500 - 2\,n_{\ce{Cu}}) = 2.350 \implies -152.190\,n_{\ce{Cu}} = 2.350 - 5.3934 = -3.0434,$$
$$n_{\ce{Cu}} = 0.0200\;\mathrm{mol} \implies m_{\ce{Cu}} = (0.0200)(63.546) = 1.271\;\mathrm{g}, \qquad w_{\ce{Cu}} = \dfrac{1.271}{2.350} \times 100\% = 54.1\%.$$`,
        },
        {
          id: 'chem-pp-5-4-4',
          number: '5.16',
          title: 'General Cementation Mass-Change Criterion',
          difficulty: 'Derivation',
          promptTex: String.raw`Consider immersing metal $A$ (valence $+a$, molar mass $M_A$) into a solution of cation $B^{b+}$ (molar mass $M_B$), assuming $A$ lies above $B$ in the activity series.
(a) Derive the general formula for the mass $m_B$ of plated metal in terms of $\Delta m$, $a$, $b$, $M_A$, and $M_B$.
(b) State the exact inequality between equivalent masses $M_B / b$ and $M_A / a$ that guarantees the strip **gains** mass ($\Delta m > 0$).`,
          hintTex: String.raw`Using $b A + a B^{b+} -> b A^{a+} + a B$, eliminate reaction extent $\xi$ between $\Delta m = (a M_B - b M_A)\xi$ and $m_B = a M_B \xi$.`,
          solutionTex: String.raw`\textbf{(a) Plated metal mass:}
From $\Delta m = (a M_B - b M_A)\xi$, solving for $\xi$ and substituting into $m_B = a M_B \xi$ gives:
$$m_B = \dfrac{a\,M_B}{a\,M_B - b\,M_A}\,\Delta m = \dfrac{M_B / b}{(M_B / b) - (M_A / a)}\,\Delta m.$$

\textbf{(b) Mass-gain condition:}
Dividing $\Delta m = ab\,\xi\left(\dfrac{M_B}{b} - \dfrac{M_A}{a}\right)$ shows $\Delta m > 0$ holds if and only if the equivalent mass of the plated metal exceeds the equivalent mass of the dissolving metal:
$$\dfrac{M_B}{b} > \dfrac{M_A}{a}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Metal Activity Ordering',
          formulaTex: String.raw`\ce{Li > K > Ba > Ca > Na > Mg > Al > Zn > Fe > Ni > Sn > Pb > (H2) > Cu > Ag > Hg > Au}`,
          conditionNote: String.raw`Metals above $\ce{(H2)}$ liberate $\ce{H2(g)}$ from non-oxidizing acids; $\ce{Li}$ through $\ce{Na}$ react with cold water.`,
        },
        {
          name: 'Halogen Oxidizing Series',
          formulaTex: String.raw`\ce{F2 > Cl2 > Br2 > I2}`,
          conditionNote: String.raw`Each halogen oxidizes the halide anions of all heavier halogens below it.`,
        },
        {
          name: 'Cementation Strip Mass Shift',
          formulaTex: String.raw`\Delta m = (a\,M_B - b\,M_A)\,\xi, \qquad m_B = a\,M_B\,\xi`,
          conditionNote: String.raw`Valid for $\ce{b A(s) + a B^{b+}(aq) -> b A^{a+}(aq) + a B(s)}$ with complete adhesion.`,
        },
        {
          name: String.raw`Dilute vs. Concentrated $\ce{HNO3}$ with Copper`,
          formulaTex: String.raw`\ce{3 Cu + 8 HNO3(dil) -> 3 Cu(NO3)2 + 2 NO + 4 H2O}, \qquad \ce{Cu + 4 HNO3(conc) -> Cu(NO3)2 + 2 NO2 + 2 H2O}`,
          conditionNote: String.raw`Oxidizing acids oxidize coinage metals below $\ce{H2}$ by reducing nitrogen instead of $\ce{H^+}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Predicting $\ce{H2(g)}$ evolution when copper, silver, or mercury dissolves in $\ce{HNO3}$ or hot concentrated $\ce{H2SO4}$ (oxidizing acids evolve $\ce{NO}$, $\ce{NO2}$, or $\ce{SO2}$, never $\ce{H2}$).`,
        String.raw`Assuming iron oxidizes directly to $\ce{Fe^{3+}}$ in dilute $\ce{HCl}$ ($\ce{H^+}$ oxidizes $\ce{Fe}$ only to $\ce{Fe^{2+}}$).`,
        String.raw`Forgetting that cold concentrated $\ce{HNO3}$ **passivates** $\ce{Al}$, $\ce{Fe}$, and $\ce{Cr}$ via a protective oxide layer, or forgetting that $\ce{Al}$ and $\ce{Zn}$ dissolve in aqueous $\ce{NaOH}$ to yield $\ce{H2(g)}$.`,
        String.raw`Equating the mass of plated metal directly to the strip's mass change $\Delta m$ instead of recognizing $\Delta m = m_{\text{plated}} - m_{\text{dissolved}}$.`,
      ],
    },
    {
      id: 'chem-5-5',
      chapterNumber: 5,
      sectionCode: '5.5',
      title: 'Quantitative Redox Titrations, Iodometry, and Multi-Component Solution Analysis',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-5-2', 'chem-5-3'],
      learningObjectives: [
        String.raw`Apply electron-equivalent conservation $n_{e^-,\text{ox}} = n_{e^-,\text{red}}$ across permanganate, dichromate, and cerium(IV) volumetric titrations, including appropriate acid choice.`,
        String.raw`Distinguish direct **iodimetry** from indirect **iodometry**, deriving exact stoichiometric factors for thiosulfate ($\ce{S2O3^{2-}}$) titrations using the starch-triiodide endpoint.`,
        String.raw`Perform environmental and analytical iodometric assays including copper(II) ore analysis, hypochlorite bleach titration, and the Winkler dissolved oxygen method.`,
        String.raw`Resolve binary redox/acid-base mixtures (such as $\ce{H2C2O4}/\ce{KHC2O4}$ or $\ce{Fe^{2+}}/\ce{C2O4^{2-}}$) by pairing orthogonal proton-transfer and electron-transfer titrations.`,
      ],
      overviewTex: String.raw`Just as acid-base titrations track proton equivalents between burette and flask, **redox titrations** track exact electron equivalents. Because standard oxidizing titrants such as permanganate ($\ce{MnO4^-}$) and dichromate ($\ce{Cr2O7^{2-}}$) undergo vivid electronic transitions, they either act as their own endpoint indicators or pair cleanly with redox indicators.

Among all quantitative redox methodologies, **iodometry** stands out for its versatility: any oxidizing analyte strong enough to convert excess iodide ($\ce{I^-}$) into iodine/triiodide ($\ce{I2}/\ce{I3^-}$) can be quantified precisely with standardized sodium thiosulfate ($\ce{Na2S2O3}$) using the distinct deep-blue starch-triiodide complex.`,
      lectureBlocks: [
        {
          id: 'chem-5-5-redox-titrants',
          heading: '1. Permanganometry, Dichromatometry, Cerimetry, and Acid Selection',
          bodyTex: String.raw`At the equivalence point of any redox titration between an oxidizing titrant $\text{Ox}$ accepting $z_{\text{ox}}$ electrons and a reducing analyte $\text{Red}$ donating $z_{\text{red}}$ electrons, electron conservation dictates:
\begin{equation}
z_{\text{ox}}\,M_{\text{ox}} V_{\text{ox}} = z_{\text{red}}\,M_{\text{red}} V_{\text{red}}.
\end{equation}
Three classical oxidizing titrants dominate quantitative aqueous analysis:
$$\begin{array}{llll}
\textbf{Method} & \textbf{Half-Reaction} & \textbf{Electrons} & \textbf{Operational Notes} \\
\hline
\text{Permanganometry} & \ce{MnO4^- + 8 H^+ + 5 e^- -> Mn^{2+} + 4 H2O} & 5\;\mathrm{e^-} & \text{Self-indicating (faint pink); acidify with } \ce{H2SO4} \text{, not } \ce{HCl} \\
\text{Dichromatometry} & \ce{Cr2O7^{2-} + 14 H^+ + 6 e^- -> 2 Cr^{3+} + 7 H2O} & 6\;\mathrm{e^-} & \text{Primary standard } \ce{K2Cr2O7}\text{; tolerates } \ce{HCl} \text{ without } \ce{Cl2} \text{ loss} \\
\text{Cerimetry} & \ce{Ce^{4+} + e^- -> Ce^{3+}} & 1\;\mathrm{e^-} & \text{Clean single-step reduction in } \ce{H2SO4}\text{; no side intermediates}
\end{array}$$

Notice why acid choice is critical in permanganometry: $\ce{MnO4^-}$ is strong enough to oxidize $\ce{Cl^-}$ slowly to $\ce{Cl2(g)}$, causing systematic over-consumption of titrant if acidified with $\ce{HCl}$, whereas $\ce{HNO3}$ would compete as an oxidant; therefore $\ce{H2SO4}$ is mandatory (unless special Zimmermann-Reinhardt preventative solution is added). Furthermore, $\ce{KMnO4}$ solutions slowly decompose in light or trace organics to $\ce{MnO2(s)}$, making $\ce{KMnO4}$ a secondary standard calibrated periodically against primary-standard sodium oxalate ($\ce{Na2C2O4}$, $M = 134.00\;\mathrm{g\cdot mol^{-1}}$) at $70\text{--}80\,^\circ\mathrm{C}$.`,
        },
        {
          id: 'chem-5-5-iodometry',
          heading: '2. Direct Iodimetry vs. Indirect Iodometry and the Starch Endpoint',
          bodyTex: String.raw`Because elemental iodine has low solubility in pure water, analytical iodine solutions always contain excess $\ce{I^-}$ to sequester $\ce{I2}$ cleanly as the soluble **triiodide ion**, $\ce{I3^-}$:
\begin{equation}
\ce{I2(aq) + I^-(aq) <=> I3^-(aq)}.
\end{equation}
Chemists distinguish two complementary iodine-based titration architectures:
\begin{itemize}
\item **Iodimetry (direct):** A standardized $\ce{I3^-}$ solution directly oxidizes a strong reducing analyte such as ascorbic acid (vitamin C), sulfite ($\ce{SO3^{2-}}$), or arsenite ($\ce{H3AsO3}$), turning blue at the first drop of excess $\ce{I3^-}$ in the presence of starch.
\item **Iodometry (indirect):** An oxidizing analyte ($\ce{OCl^-}$, $\ce{Cu^{2+}}$, $\ce{IO3^-}$, $\ce{Cr2O7^{2-}}$, $\ce{MnO4^-}$, or $\ce{O2}$ via $\ce{Mn(OH)2}$ in the **Winkler** method) reacts with a large **excess** of $\ce{KI}$ in buffered/acidic solution to liberate a stoichiometric quantity of $\ce{I2}/\ce{I3^-}$. The liberated $\ce{I3^-}$ is immediately titrated with standardized sodium thiosulfate ($\ce{Na2S2O3}$) to tetrathionate:
\begin{equation}
\ce{I3^-(aq) + 2 S2O3^{2-}(aq) -> 3 I^-(aq) + S4O6^{2-}(aq)} \qquad (1\;\mathrm{mol}\;\ce{I2} \equiv 2\;\mathrm{mol}\;\ce{S2O3^{2-}}).
\end{equation}
\end{itemize}
In indirect iodometry, starch indicator is added **only just before the endpoint**, once the brown $\ce{I3^-}$ color has faded to pale straw-yellow; adding starch too early traps iodine tightly inside amylose helices and blurs the transition from deep blue back to colorless. Notice also that $\ce{S2O3^{2-}}$ is oxidized uniquely to $\ce{S4O6^{2-}}$ by $\ce{I2}/\ce{I3^-}$, whereas strong oxidants like $\ce{MnO4^-}$ or $\ce{OCl^-}$ would over-oxidize thiosulfate all the way to $\ce{SO4^{2-}}$ if titrated directly without excess $\ce{I^-}$.`,
        },
        {
          id: 'chem-5-5-orthogonal',
          heading: '3. Multi-Component Solution Analysis via Orthogonal Titrations',
          bodyTex: String.raw`When an aqueous mixture contains two chemically related species that share one titrant response (such as oxalic acid $\ce{H2C2O4}$ + potassium hydrogen oxalate $\ce{KHC2O4}$, or $\ce{Fe^{2+}}$ + $\ce{C2O4^{2-}}$), a single titration only establishes one linear constraint. Pairing **two orthogonal titrations** on identical aliquots yields a full-rank $2 \times 2$ linear system:
\begin{itemize}
\item **Acid-base + Redox ($\ce{H2C2O4} / \ce{KHC2O4}$):** Titrating one aliquot with $\ce{NaOH}$ counts **transferable protons** ($2x + y = n_{\ce{H^+}}$), while titrating an identical aliquot with acidic $\ce{KMnO4}$ counts **total oxalate groups** ($x + y = \dfrac{5}{2} n_{\ce{MnO4^-}}$). Subtracting solves $(x, y)$ instantaneously.
\item **Sequential Redox ($\ce{Fe^{2+}} / \ce{H2C2O4}$):** Cold acidic $\ce{MnO4^-}$ or $\ce{Ce^{4+}}$ oxidizes total reductant equivalents ($x + 2y = 5\,n_{\ce{MnO4^-}}$), while an orthogonal zinc-amalgam (Jones reductor) or selective precipitation/acid-base step provides the independent second constraint.
\end{itemize}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-5-5-1',
          number: 'Example 5.5.1',
          title: String.raw`Permanganate Standardization Against Sodium Oxalate and $\ce{H2O2}$ Assay`,
          promptTex: String.raw`A $0.2680\;\mathrm{g}$ sample of primary-standard $\ce{Na2C2O4}$ ($M = 134.00\;\mathrm{g\cdot mol^{-1}}$) dissolved in warm dilute $\ce{H2SO4}$ requires $32.00\;\mathrm{mL}$ of $\ce{KMnO4(aq)}$ to reach a persistent pale-pink endpoint. Next, $5.00\;\mathrm{mL}$ of commercial antiseptic $\ce{H2O2}$ ($M = 34.015\;\mathrm{g\cdot mol^{-1}}$) is diluted to $100.0\;\mathrm{mL}$, and a $25.00\;\mathrm{mL}$ aliquot requires $28.00\;\mathrm{mL}$ of this standardized $\ce{KMnO4}$ solution. Calculate the molarity of $\ce{KMnO4}$, the molarity of the original $\ce{H2O2}$, and its mass/volume percentage ($\%\;\mathrm{w/v}$).`,
          stepsNote: String.raw`Both $\ce{C2O4^{2-}}$ and $\ce{H2O2}$ are $2$-electron reductants, so both react with $\ce{MnO4^-}$ in a $5:2$ stoichiometric ratio.`,
          solutionTex: String.raw`\textbf{Step 1: Standardize $\ce{KMnO4}$ using $\ce{Na2C2O4}$.}
Balanced equation: $\ce{2 MnO4^- + 5 C2O4^{2-} + 16 H^+ -> 2 Mn^{2+} + 10 CO2 + 8 H2O}$.
$$n_{\ce{C2O4^{2-}}} = \dfrac{0.2680\;\mathrm{g}}{134.00\;\mathrm{g\cdot mol^{-1}}} = 2.000 \times 10^{-3}\;\mathrm{mol} = 2.000\;\mathrm{mmol},$$
$$n_{\ce{MnO4^-}} = \dfrac{2}{5}(2.000\;\mathrm{mmol}) = 0.8000\;\mathrm{mmol} \implies M_{\ce{KMnO4}} = \dfrac{0.8000\;\mathrm{mmol}}{32.00\;\mathrm{mL}} = 0.02500\;\mathrm{M}.$$

\textbf{Step 2: Assay the diluted $\ce{H2O2}$ aliquot and scale back to original bottle.}
Balanced equation: $\ce{2 MnO4^- + 5 H2O2 + 6 H^+ -> 2 Mn^{2+} + 5 O2 + 8 H2O}$.
$$n_{\ce{MnO4^-},\text{aliq}} = (0.02500\;\mathrm{M})(28.00\;\mathrm{mL}) = 0.7000\;\mathrm{mmol},$$
$$n_{\ce{H2O2},\text{aliq}} = \dfrac{5}{2}(0.7000\;\mathrm{mmol}) = 1.750\;\mathrm{mmol}.$$
Scaling from $25.00\;\mathrm{mL}$ to the $100.0\;\mathrm{mL}$ volumetric flask (which holds the $5.00\;\mathrm{mL}$ original sample):
$$n_{\ce{H2O2},\text{orig}} = 1.750\;\mathrm{mmol} \times \dfrac{100.0\;\mathrm{mL}}{25.00\;\mathrm{mL}} = 7.000\;\mathrm{mmol} \implies [\ce{H2O2}]_0 = \dfrac{7.000\;\mathrm{mmol}}{5.00\;\mathrm{mL}} = 1.40\;\mathrm{M}.$$
Mass per $5.00\;\mathrm{mL}$: $m_{\ce{H2O2}} = (7.000 \times 10^{-3}\;\mathrm{mol})(34.015\;\mathrm{g\cdot mol^{-1}}) = 0.2381\;\mathrm{g} \implies \%\;\mathrm{w/v} = \dfrac{0.2381\;\mathrm{g}}{5.00\;\mathrm{mL}} \times 100\% = 4.76\%\;\mathrm{w/v}$.`,
        },
        {
          id: 'chem-ex-5-5-2',
          number: 'Example 5.5.2',
          title: 'Indirect Iodometric Determination of Copper in an Ore',
          promptTex: String.raw`A $0.8000\;\mathrm{g}$ copper ore sample is dissolved in acid, buffered, and treated with excess $\ce{KI(aq)}$, precipitating white copper(I) iodide while liberating iodine:
$$\ce{2 Cu^{2+}(aq) + 4 I^-(aq) -> 2 CuI(s) + I2(aq)}.$$
The liberated $\ce{I2}$ requires $24.50\;\mathrm{mL}$ of $0.1200\;\mathrm{M}\;\ce{Na2S2O3}$ to reach the starch endpoint. Find the mass percentage of copper ($M_{\ce{Cu}} = 63.546\;\mathrm{g\cdot mol^{-1}}$) in the ore.`,
          stepsNote: String.raw`Chain the stoichiometry: $2\;\mathrm{mol}\;\ce{Cu^{2+}} \equiv 1\;\mathrm{mol}\;\ce{I2} \equiv 2\;\mathrm{mol}\;\ce{S2O3^{2-}}$, giving an exact $1:1$ ratio between $\ce{Cu^{2+}}$ and $\ce{S2O3^{2-}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Relate thiosulfate moles to copper(II) moles.}
From $\ce{2 Cu^{2+} -> 1 I2}$ and $\ce{1 I2 + 2 S2O3^{2-} -> 2 I^- + S4O6^{2-}}$, we obtain $n_{\ce{Cu^{2+}}} = n_{\ce{S2O3^{2-}}}$:
$$n_{\ce{Cu^{2+}}} = n_{\ce{S2O3^{2-}}} = (0.1200\;\mathrm{M})(24.50\;\mathrm{mL}) = 2.940\;\mathrm{mmol}.$$

\textbf{Step 2: Calculate mass and mass percentage of copper.}
$$m_{\ce{Cu}} = (2.940 \times 10^{-3}\;\mathrm{mol})(63.546\;\mathrm{g\cdot mol^{-1}}) = 0.1868\;\mathrm{g},$$
$$w_{\ce{Cu}} = \dfrac{0.1868\;\mathrm{g}}{0.8000\;\mathrm{g}} \times 100\% = 23.35\%.$$`,
        },
        {
          id: 'chem-ex-5-5-3',
          number: 'Example 5.5.3',
          title: 'Dual Acid-Base and Permanganate Titration of an Oxalic Acid / Biooxalate Mixture',
          promptTex: String.raw`An aqueous solution contains both oxalic acid ($\ce{H2C2O4}$) and potassium hydrogen oxalate ($\ce{KHC2O4}$). A $25.00\;\mathrm{mL}$ aliquot requires $32.00\;\mathrm{mL}$ of $0.1000\;\mathrm{M}\;\ce{NaOH}$ to reach the phenolphthalein endpoint. An identical $25.00\;\mathrm{mL}$ aliquot acidified with $\ce{H2SO4}$ requires $20.00\;\mathrm{mL}$ of $0.04000\;\mathrm{M}\;\ce{KMnO4}$. Calculate the molarities of $\ce{H2C2O4}$ and $\ce{KHC2O4}$ in the solution.`,
          stepsNote: String.raw`$\ce{H2C2O4}$ has $2$ acidic protons whereas $\ce{KHC2O4}$ has $1$, while both provide $1\;\ce{C2O4^{2-}}$ unit to $\ce{KMnO4}$.`,
          solutionTex: String.raw`\textbf{Step 1: Let $x = n_{\ce{H2C2O4}}$ and $y = n_{\ce{KHC2O4}}$ (in $\mathrm{mmol}$) in a $25.00\;\mathrm{mL}$ aliquot.}
From the $\ce{NaOH}$ titration ($\ce{H2C2O4 + 2 OH^-}$ and $\ce{HC2O4^- + OH^-}$):
$$2x + y = (0.1000\;\mathrm{M})(32.00\;\mathrm{mL}) = 3.200\;\mathrm{mmol}.$$
From the $\ce{KMnO4}$ titration ($5\;\ce{C2O4^{2-}} \equiv 2\;\ce{MnO4^-}$):
$$n_{\ce{MnO4^-}} = (0.04000\;\mathrm{M})(20.00\;\mathrm{mL}) = 0.8000\;\mathrm{mmol} \implies x + y = \dfrac{5}{2}(0.8000) = 2.000\;\mathrm{mmol}.$$

\textbf{Step 2: Solve the $2 \times 2$ system.}
Subtracting $x + y = 2.000$ from $2x + y = 3.200$ yields:
$$x = 1.200\;\mathrm{mmol}\;\ce{H2C2O4}, \qquad y = 2.000 - 1.200 = 0.800\;\mathrm{mmol}\;\ce{KHC2O4}.$$

\textbf{Step 3: Convert to solution molarities.}
$$[\ce{H2C2O4}] = \dfrac{1.200\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.04800\;\mathrm{M}, \qquad [\ce{KHC2O4}] = \dfrac{0.800\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.03200\;\mathrm{M}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-5-5-1',
          number: '5.17',
          title: 'Dichromate Titration of Iron(II) in Hydrochloric Acid Digest',
          difficulty: 'Foundational',
          promptTex: String.raw`In acidic $\ce{HCl}$ digest, $\ce{Cr2O7^{2-}}$ oxidizes $\ce{Fe^{2+}}$ cleanly to $\ce{Fe^{3+}}$ without attacking $\ce{Cl^-}$:
$$\ce{Cr2O7^{2-}(aq) + 6 Fe^{2+}(aq) + 14 H^+(aq) -> 2 Cr^{3+}(aq) + 6 Fe^{3+}(aq) + 7 H2O(l)}.$$
If $25.00\;\mathrm{mL}$ of an $\ce{FeCl2}$ solution requires $18.00\;\mathrm{mL}$ of $0.02500\;\mathrm{M}\;\ce{K2Cr2O7}$ to reach the diphenylamine sulfonate endpoint, what is $[\ce{Fe^{2+}}]$?`,
          hintTex: String.raw`Each $\ce{Cr2O7^{2-}}$ accepts $6\;\mathrm{e^-}$ and oxidizes $6\,\ce{Fe^{2+}}$ ions.`,
          solutionTex: String.raw`$$n_{\ce{Cr2O7^{2-}}} = (0.02500\;\mathrm{M})(18.00\;\mathrm{mL}) = 0.4500\;\mathrm{mmol} \implies n_{\ce{Fe^{2+}}} = 6(0.4500) = 2.700\;\mathrm{mmol}.$$
$$[\ce{Fe^{2+}}] = \dfrac{2.700\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.1080\;\mathrm{M}.$$`,
        },
        {
          id: 'chem-pp-5-5-2',
          number: '5.18',
          title: 'Winkler Iodometric Determination of Dissolved Oxygen in River Water',
          difficulty: 'Standard',
          promptTex: String.raw`In the Winkler dissolved oxygen assay, $\ce{O2(aq)}$ in a $200.0\;\mathrm{mL}$ water sample oxidizes alkaline $\ce{Mn(OH)2}$ to $\ce{MnO(OH)2}$, which upon acidification with excess $\ce{KI}$ yields $\ce{I2}$ with net stoichiometry $\ce{O2(aq) + 4 H^+(aq) + 4 I^-(aq) -> 2 I2(aq) + 2 H2O(l)}$. Titrating the liberated $\ce{I2}$ requires $8.40\;\mathrm{mL}$ of $0.01250\;\mathrm{M}\;\ce{Na2S2O3}$. Calculate the dissolved oxygen concentration in $\mathrm{mg\cdot L^{-1}}$ ($M_{\ce{O2}} = 31.998\;\mathrm{g\cdot mol^{-1}}$).`,
          hintTex: String.raw`One $\ce{O2}$ produces $2\;\ce{I2}$, which consumes $4\;\ce{S2O3^{2-}}$ ($n_{\ce{O2}} = \dfrac{1}{4}\,n_{\ce{S2O3^{2-}}}$).`,
          solutionTex: String.raw`$$n_{\ce{S2O3^{2-}}} = (0.01250\;\mathrm{M})(8.40\;\mathrm{mL}) = 0.1050\;\mathrm{mmol} \implies n_{\ce{O2}} = \dfrac{0.1050}{4} = 0.02625\;\mathrm{mmol}.$$
$$m_{\ce{O2}} = (0.02625\;\mathrm{mmol})(31.998\;\mathrm{mg\cdot mmol^{-1}}) = 0.8399\;\mathrm{mg}.$$
$$[\ce{O2}] = \dfrac{0.8399\;\mathrm{mg}}{0.2000\;\mathrm{L}} = 4.20\;\mathrm{mg\cdot L^{-1}}.$$`,
        },
        {
          id: 'chem-pp-5-5-3',
          number: '5.19',
          title: 'Indirect Iodometric Assay of Sodium Hypochlorite Bleach',
          difficulty: 'Standard',
          promptTex: String.raw`A $10.00\;\mathrm{mL}$ portion of liquid household bleach (density $1.08\;\mathrm{g\cdot mL^{-1}}$) is diluted to $250.0\;\mathrm{mL}$. A $25.00\;\mathrm{mL}$ aliquot is acidified and treated with excess $\ce{KI}$ ($\ce{OCl^- + 2 I^- + 2 H^+ -> Cl^- + I2 + H2O}$), requiring $26.40\;\mathrm{mL}$ of $0.1000\;\mathrm{M}\;\ce{Na2S2O3}$ to reach the starch endpoint. Find the mass percentage of $\ce{NaOCl}$ ($M = 74.44\;\mathrm{g\cdot mol^{-1}}$) in the bleach.`,
          hintTex: String.raw`Here $1\;\ce{OCl^-} \equiv 1\;\ce{I2} \equiv 2\;\ce{S2O3^{2-}}$. Remember to scale from the $25.00\;\mathrm{mL}$ aliquot back to $250.0\;\mathrm{mL}$.`,
          solutionTex: String.raw`In the $25.00\;\mathrm{mL}$ aliquot:
$$n_{\ce{S2O3^{2-}}} = (0.1000\;\mathrm{M})(26.40\;\mathrm{mL}) = 2.640\;\mathrm{mmol} \implies n_{\ce{OCl^-},\text{aliq}} = \dfrac{2.640}{2} = 1.320\;\mathrm{mmol}.$$
Scaling to $250.0\;\mathrm{mL}$: $n_{\ce{NaOCl},\text{tot}} = 10 \times 1.320 = 13.20\;\mathrm{mmol}$, giving:
$$m_{\ce{NaOCl}} = (13.20 \times 10^{-3}\;\mathrm{mol})(74.44\;\mathrm{g\cdot mol^{-1}}) = 0.9826\;\mathrm{g}.$$
Since $m_{\text{bleach}} = (10.00\;\mathrm{mL})(1.08\;\mathrm{g\cdot mL^{-1}}) = 10.80\;\mathrm{g}$:
$$w_{\ce{NaOCl}} = \dfrac{0.9826}{10.80} \times 100\% = 9.10\%.$$`,
        },
        {
          id: 'chem-pp-5-5-4',
          number: '5.20',
          title: 'Orthogonal Dual-Titration System for Iron(II) / Iron(III) Oxalate Mixtures',
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a solid mixture containing $x\;\mathrm{mol}$ of $\ce{FeC2O4}$ ($+2$ iron, $1$ oxalate) and $y\;\mathrm{mol}$ of $\ce{Fe2(C2O4)3}$ ($+3$ iron, $3$ oxalates). Suppose the mixture dissolves in dilute $\ce{H2SO4}$ and is split into two equal halves:
\begin{itemize}
\item Half $1$ is titrated directly with acidic $\ce{KMnO4}$, consuming $n_1\;\mathrm{mol}$ of $\ce{MnO4^-}$ (which oxidizes both $\ce{Fe^{2+} -> Fe^{3+}}$ and $\ce{C2O4^{2-} -> 2 CO2}$).
\item Half $2$ is first passed through a Jones zinc-amalgam reductor (reducing all $\ce{Fe^{3+}}$ quantitatively to $\ce{Fe^{2+}}$ while leaving $\ce{C2O4^{2-}}$ untouched) and then titrated with acidic $\ce{KMnO4}$, consuming $n_2\;\mathrm{mol}$ of $\ce{MnO4^-}$.
\end{itemize}
Derive closed-form expressions for $x$ and $y$ in terms of $n_1$ and $n_2$, and verify that $n_2 \ge n_1$.`,
          hintTex: String.raw`Count total electron equivalents delivered to $\ce{MnO4^-}$ ($5\;\mathrm{e^-}$ per $\ce{MnO4^-}$) in each half: remember the mixture was split into equal halves ($x/2$ and $y/2$).`,
          solutionTex: String.raw`\textbf{Step 1: Write electron-equivalent balances for Half $1$ and Half $2$.}
Each $\ce{FeC2O4}$ formula unit carries $1\;\ce{Fe^{2+}}$ ($1\;\mathrm{e^-}$) and $1\;\ce{C2O4^{2-}}$ ($2\;\mathrm{e^-}$), totaling $3\;\mathrm{e^-}$ in Half $1$. Each $\ce{Fe2(C2O4)3}$ carries $2\;\ce{Fe^{3+}}$ ($0\;\mathrm{e^-}$ until reduced) and $3\;\ce{C2O4^{2-}}$ ($6\;\mathrm{e^-}$), totaling $6\;\mathrm{e^-}$ in Half $1$:
$$3\left(\dfrac{x}{2}\right) + 6\left(\dfrac{y}{2}\right) = 5\,n_1 \implies 3x + 6y = 10\,n_1.$$
In Half $2$, the Jones reductor converts $2\,\ce{Fe^{3+}}$ per $\ce{Fe2(C2O4)3}$ into $2\,\ce{Fe^{2+}}$, adding $2\;\mathrm{e^-}$ per molecule of $\ce{Fe2(C2O4)3}$ (so $8\;\mathrm{e^-}$ total):
$$3\left(\dfrac{x}{2}\right) + 8\left(\dfrac{y}{2}\right) = 5\,n_2 \implies 3x + 8y = 10\,n_2.$$

\textbf{Step 2: Solve for $y$ and $x$.}
Subtracting the first equation from the second immediately isolates $y$:
$$2y = 10(n_2 - n_1) \implies y = 5(n_2 - n_1).$$
Substituting $y$ into $3x = 10n_1 - 6y$:
$$3x = 10n_1 - 30(n_2 - n_1) = 40n_1 - 30n_2 \implies x = \dfrac{40n_1 - 30n_2}{3}.$$
Since $y \ge 0$, $n_2 - n_1 = \dfrac{y}{5} \ge 0 \implies n_2 \ge n_1$ always holds.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Redox Titration Electron Balance',
          formulaTex: String.raw`z_{\text{ox}}\,M_{\text{ox}} V_{\text{ox}} = z_{\text{red}}\,M_{\text{red}} V_{\text{red}}`,
          conditionNote: String.raw`Equates total moles of electrons accepted by titrant to electrons donated by analyte.`,
        },
        {
          name: 'Iodometric Thiosulfate Couple',
          formulaTex: String.raw`\ce{I3^-(aq) + 2 S2O3^{2-}(aq) -> 3 I^-(aq) + S4O6^{2-}(aq)}`,
          conditionNote: String.raw`$1\;\mathrm{mol}$ liberated $\ce{I2}$ consumes exactly $2\;\mathrm{mol}\;\ce{S2O3^{2-}}$; add starch only near the pale-yellow endpoint.`,
        },
        {
          name: 'Winkler Dissolved Oxygen Ratio',
          formulaTex: String.raw`n_{\ce{O2}} = \dfrac{1}{4}\,n_{\ce{S2O3^{2-}}}`,
          conditionNote: String.raw`One $\ce{O2}$ molecule generates $2\;\ce{I2}$ molecules, consuming $4\;\ce{S2O3^{2-}}$ ions.`,
        },
        {
          name: 'Hypochlorite & Copper(II) Iodometry',
          formulaTex: String.raw`n_{\ce{OCl^-}} = \dfrac{1}{2}\,n_{\ce{S2O3^{2-}}}, \qquad n_{\ce{Cu^{2+}}} = n_{\ce{S2O3^{2-}}}`,
          conditionNote: String.raw`Because $2\;\ce{Cu^{2+}}$ yields $1\;\ce{I2} + 2\;\ce{CuI(s)}$, copper(II) has a $1:1$ ratio with thiosulfate.`,
        },
      ],
      commonMistakes: [
        String.raw`Acidifying a $\ce{KMnO4}$ titration with $\ce{HCl}$ instead of $\ce{H2SO4}$ ($\ce{MnO4^-}$ oxidizes $\ce{Cl^-}$ to $\ce{Cl2}$, inflating the apparent analyte reading).`,
        String.raw`Adding starch indicator at the very start of an indirect iodometric titration instead of waiting until the brown $\ce{I3^-}$ fades to pale yellow, which traps iodine inside starch and drags out the endpoint.`,
        String.raw`Confusing **iodimetry** (direct titration with standard $\ce{I3^-}$) with **iodometry** (oxidizing analyte generates $\ce{I2}/\ce{I3^-}$ from excess $\ce{KI}$, titrated with $\ce{S2O3^{2-}}$).`,
        String.raw`Forgetting volumetric dilution / aliquot scaling factors ($V_{\text{flask}} / V_{\text{aliquot}}$) when computing the original stock concentration or sample mass percentage.`,
      ],
    },
  ],
};

export default chapter;
