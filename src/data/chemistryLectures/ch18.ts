import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 18,
  title: 'Solubility and Complex-Ion Equilibria',
  subtitle: String.raw`Solubility product constants ($K_{\mathrm{sp}}$) and Debye-Hückel salt effects, common-ion suppression and selective fractional precipitation, gravimetric crystal growth, stepwise complex-ion equilibria ($K_{f,i}$, $\beta_n$) and coupled dissolution, $\mathrm{pH}$-dependent and amphoteric hydroxide solubility, chelation thermodynamics and EDTA conditional constants ($K_f'$), and argentometric precipitation titrations.`,
  sections: [
    {
      id: 'chem-18-1',
      chapterNumber: 18,
      sectionCode: '18.1',
      title: String.raw`Solubility Product Constant ($K_{\mathrm{sp}}$), Molar Solubility, and Activity/Salt Effects`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-14-5', 'chem-15-1', 'chem-16-1'],
      learningObjectives: [
        String.raw`Write heterogeneous solubility-product expressions for sparingly soluble ionic solids $\ce{M_aX_b(s) <=> a M^{z+}(aq) + b X^{y-}(aq)}$ and convert cleanly between $K_{\mathrm{sp}}$ and molar solubility $s$ via $K_{\mathrm{sp}} = a^a b^b s^{a+b}$.`,
        String.raw`Predict precipitate formation upon mixing aqueous solutions by comparing the diluted **ion product** $Q_{\mathrm{sp}}$ against $K_{\mathrm{sp}}$, and compute post-precipitation residual ion concentrations.`,
        String.raw`Apply the thermodynamic solubility product $K_{\mathrm{sp}}^\circ = a_{\ce{M^{z+}}}^a a_{\ce{X^{y-}}}^b$ and Extended Debye-Hückel activity coefficients to explain the **diverse-ion (salt) effect**, where inert electrolytes increase salt solubility.`,
      ],
      overviewTex: String.raw`Even "insoluble" ionic solids establish a dynamic heterogeneous equilibrium with their dissolved ions governed by the **solubility product constant** $K_{\mathrm{sp}}$. Comparing $K_{\mathrm{sp}}$ across salts requires converting to **molar solubility** $s$ whenever stoichiometries differ, evaluating $Q_{\mathrm{sp}}$ after dilution predicts precipitation quantitatively, and accounting for ionic-strength **activity coefficients** explains why real salts dissolve substantially more in inert electrolyte solutions than in pure water.`,
      lectureBlocks: [
        {
          id: 'chem-18-1-b1',
          heading: String.raw`1. Heterogeneous $K_{\mathrm{sp}}$ Expressions and Stoichiometric Conversion to Molar Solubility ($s$)`,
          bodyTex: String.raw`When a sparingly soluble ionic solid $\ce{M_aX_b(s)}$ reaches saturation in pure water, the pure solid has unit thermodynamic activity ($a_{\mathrm{solid}} = 1$) and is omitted from the equilibrium constant:
$$\ce{M_aX_b(s) <=> a M^{z+}(aq) + b X^{y-}(aq)}, \qquad K_{\mathrm{sp}} = [\ce{M^{z+}}]^a[\ce{X^{y-}}]^b$$
If $s$ moles of formula unit $\ce{M_aX_b}$ dissolve per liter of pure water (neglecting ion hydrolysis and ion pairing), then $[\ce{M^{z+}}] = a s$ and $[\ce{X^{y-}}] = b s$, yielding the universal stoichiometric link:
$$K_{\mathrm{sp}} = (a s)^a (b s)^b = a^a b^b\, s^{a+b} \implies s = \left(\dfrac{K_{\mathrm{sp}}}{a^a b^b}\right)^{\dfrac{1}{a+b}}$$

$$\begin{array}{lccc}
\hline
\textbf{Salt Type} & \textbf{Examples} & K_{\mathrm{sp}}(s) & \textbf{Molar Solubility } s \\
\hline
1:1 & \ce{AgCl},\;\ce{BaSO4},\;\ce{CaCO3} & s^2 & \sqrt{K_{\mathrm{sp}}} \\
1:2\text{ or }2:1 & \ce{CaF2},\;\ce{PbI2},\;\ce{Ag2CrO4} & 4s^3 & \left(\dfrac{K_{\mathrm{sp}}}{4}\right)^{1/3} \\
1:3\text{ or }3:1 & \ce{Fe(OH)3},\;\ce{Al(OH)3} & 27s^4 & \left(\dfrac{K_{\mathrm{sp}}}{27}\right)^{1/4} \\
2:3\text{ or }3:2 & \ce{Ca3(PO4)2},\;\ce{Mg3(PO4)2} & 108s^5 & \left(\dfrac{K_{\mathrm{sp}}}{108}\right)^{1/5} \\
\hline
\end{array}$$

Because the exponent $a + b$ changes the scaling dramatically, you may rank relative solubilities directly from $K_{\mathrm{sp}}$ values **only for salts sharing identical stoichiometry**; whenever $a + b$ differs (such as $\ce{AgCl}$ vs. $\ce{Ag2CrO4}$), you must always compute $s$.`,
        },
        {
          id: 'chem-18-1-b2',
          heading: String.raw`2. Ion Product ($Q_{\mathrm{sp}}$) Criteria and Post-Precipitation Equilibrium Concentrations`,
          bodyTex: String.raw`For any non-equilibrium mixture of dissolved ions, the **ion product** $Q_{\mathrm{sp}} = [\ce{M^{z+}}]_0^a[\ce{X^{y-}}]_0^b$ (evaluated using concentrations **after** accounting for mixing dilution $C_{\mathrm{mix}} = \dfrac{C_0 V_0}{V_{\mathrm{tot}}}$) compares directly against $K_{\mathrm{sp}}$:
- **$Q_{\mathrm{sp}} < K_{\mathrm{sp}}$ (unsaturated):** No precipitate forms; additional solid would dissolve.
- **$Q_{\mathrm{sp}} = K_{\mathrm{sp}}$ (saturated):** Dynamic equilibrium exists at the exact onset of crystallization.
- **$Q_{\mathrm{sp}} > K_{\mathrm{sp}}$ (supersaturated):** Precipitation proceeds until ion concentrations drop to satisfy $Q_{\mathrm{sp}} = K_{\mathrm{sp}}$.

When $Q_{\mathrm{sp}} \gg K_{\mathrm{sp}}$ and one reagent is in stoichiometric excess, compute post-precipitation concentrations via a **two-step stoichiometric protocol**:
1. **Complete Precipitation Step (in moles):** Consume the limiting ion $100\%$ to form solid $\ce{M_aX_b(s)}$ and calculate the leftover molarity of the excess ion in $V_{\mathrm{tot}}$.
2. **Back-Dissolution Step:** Let the solid re-dissolve by trace amount $s'$ into the excess-ion solution, then solve $K_{\mathrm{sp}}$ directly for the minute residual concentration of the limiting ion.`,
        },
        {
          id: 'chem-18-1-b3',
          heading: String.raw`3. Thermodynamic $K_{\mathrm{sp}}^\circ$, Diverse-Ion (Salt) Effect, and Ion-Pair Formation`,
          bodyTex: String.raw`Rigorous thermodynamics defines $K_{\mathrm{sp}}^\circ$ in terms of ionic **activities** ($a_i = \gamma_i c_i$):
$$K_{\mathrm{sp}}^\circ = a_{\ce{M^{z+}}}^a a_{\ce{X^{y-}}}^b = \left(\gamma_{\ce{M^{z+}}}^a \gamma_{\ce{X^{y-}}}^b\right) [\ce{M^{z+}}]^a[\ce{X^{y-}}]^b = \gamma_\pm^{a+b} K_{\mathrm{sp},\mathrm{conc}}$$
Rearranging for concentration solubility product gives $K_{\mathrm{sp},\mathrm{conc}} = \dfrac{K_{\mathrm{sp}}^\circ}{\gamma_\pm^{a+b}}$, so the real molar solubility $s_{\mathrm{real}}$ exceeds the ideal dilute value $s_{\mathrm{ideal}}$ by:
$$\dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}} = \dfrac{1}{\gamma_\pm} > 1$$
Adding an **inert (diverse) electrolyte** such as $\ce{KNO3}$ or $\ce{NaClO4}$ raises ionic strength $I = \dfrac{1}{2}\sum c_i z_i^2$, tightens the Debye-Hückel ionic atmosphere around $\ce{M^{z+}}$ and $\ce{X^{y-}}$, lowers $\gamma_\pm < 1$, and therefore **increases** solubility (the **diverse-ion** or **salt effect**). This effect grows steeply with ion charge ($\log_{10}\gamma_i \propto -z_i^2$): $2:2$ salts like $\ce{BaSO4}$ more than double in solubility in $0.050\;\mathrm{M}$ $\ce{KNO3}$.

A second real-world deviation is **ion-pair formation** ($\ce{Ca^{2+}(aq) + SO4^{2-}(aq) <=> CaSO4^0(aq)}$): neutral dissolved ion pairs do not appear in $K_{\mathrm{sp}}$ yet still contribute to total dissolved calcium, raising measured solubility above even the activity-corrected $K_{\mathrm{sp}}^\circ$ prediction.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-1-ex1',
          number: '18.1.1',
          title: String.raw`Comparing $\ce{AgCl}$ vs. $\ce{Ag2CrO4}$ Solubilities and Mixing $Q_{\mathrm{sp}}$ Check for $\ce{PbI2}$`,
          promptTex: String.raw`(a) Given $K_{\mathrm{sp}}(\ce{AgCl}) = 1.8 \times 10^{-10}$ and $K_{\mathrm{sp}}(\ce{Ag2CrO4}) = 1.1 \times 10^{-12}$ at $25^\circ\mathrm{C}$, which salt has the larger molar solubility in pure water? (b) Will $\ce{PbI2}$ ($K_{\mathrm{sp}} = 9.8 \times 10^{-9}$) precipitate when $50.0\;\mathrm{mL}$ of $2.0 \times 10^{-3}\;\mathrm{M}$ $\ce{Pb(NO3)2}$ is mixed with $50.0\;\mathrm{mL}$ of $6.0 \times 10^{-3}\;\mathrm{M}$ $\ce{KI}$?`,
          stepsNote: String.raw`Solve for $s$ individually in part (a); in part (b), halve both initial concentrations because mixing doubles the volume to $100.0\;\mathrm{mL}$.`,
          solutionTex: String.raw`**(a) Comparing Molar Solubilities Across Different Stoichiometries:**
$$s(\ce{AgCl}) = \sqrt{1.8 \times 10^{-10}} = 1.34 \times 10^{-5}\;\mathrm{M}$$
$$s(\ce{Ag2CrO4}) = \left(\dfrac{1.1 \times 10^{-12}}{4}\right)^{1/3} = 6.50 \times 10^{-5}\;\mathrm{M}$$
Despite having a $K_{\mathrm{sp}}$ over $160\times$ smaller, **$\ce{Ag2CrO4}$ is nearly $4.9\times$ more soluble** in pure water than $\ce{AgCl}$.

**(b) Ion Product Check for $\ce{PbI2}$ ($V_{\mathrm{tot}} = 100.0\;\mathrm{mL}$):**
$$[\ce{Pb^{2+}}]_0 = \dfrac{(2.0 \times 10^{-3})(50.0)}{100.0} = 1.0 \times 10^{-3}\;\mathrm{M}, \qquad [\ce{I-}]_0 = \dfrac{(6.0 \times 10^{-3})(50.0)}{100.0} = 3.0 \times 10^{-3}\;\mathrm{M}$$
$$Q_{\mathrm{sp}} = [\ce{Pb^{2+}}]_0[\ce{I-}]_0^2 = (1.0 \times 10^{-3})(3.0 \times 10^{-3})^2 = 9.0 \times 10^{-9} < K_{\mathrm{sp}}\;(9.8 \times 10^{-9})$$
Because $Q_{\mathrm{sp}} < K_{\mathrm{sp}}$, **no precipitate forms**.`,
        },
        {
          id: 'chem-18-1-ex2',
          number: '18.1.2',
          title: String.raw`Post-Precipitation Equilibrium Concentrations After Mixing $\ce{AgNO3}$ and $\ce{Na2CrO4}$`,
          promptTex: String.raw`$50.0\;\mathrm{mL}$ of $0.0400\;\mathrm{M}$ $\ce{AgNO3}$ is mixed with $50.0\;\mathrm{mL}$ of $0.0150\;\mathrm{M}$ $\ce{Na2CrO4}$ at $25^\circ\mathrm{C}$ ($K_{\mathrm{sp}}(\ce{Ag2CrO4}) = 1.1 \times 10^{-12}$). Confirm that $\ce{Ag2CrO4(s)}$ precipitates and calculate the final equilibrium concentrations of $\ce{Ag+}$ and $\ce{CrO4^{2-}}$.`,
          stepsNote: String.raw`Track stoichiometric millimoles for $2\ce{Ag+} + \ce{CrO4^{2-}} \to \ce{Ag2CrO4(s)}$ first, then solve for residual limiting ion via $K_{\mathrm{sp}}$.`,
          solutionTex: String.raw`**Initial Millimoles in $V_{\mathrm{tot}} = 100.0\;\mathrm{mL}$:**
$$n_{\ce{Ag+}} = (50.0)(0.0400) = 2.00\;\mathrm{mmol}, \qquad n_{\ce{CrO4^{2-}}} = (50.0)(0.0150) = 0.750\;\mathrm{mmol}$$
Diluted $Q_{\mathrm{sp}} = (0.0200)^2(0.00750) = 3.00 \times 10^{-6} \gg K_{\mathrm{sp}}$, so heavy precipitation occurs.

**Step 1 (Complete Stoichiometric Precipitation):**
Each $1\;\mathrm{mmol}$ of $\ce{CrO4^{2-}}$ consumes $2\;\mathrm{mmol}$ of $\ce{Ag+}$. Thus $\ce{CrO4^{2-}}$ is limiting ($0.750\;\mathrm{mmol}$ consumes $1.50\;\mathrm{mmol}$ $\ce{Ag+}$), leaving:
$$n_{\ce{Ag+},\mathrm{ex}} = 2.00 - 1.50 = 0.50\;\mathrm{mmol} \implies [\ce{Ag+}]_{\mathrm{eq}} \approx \dfrac{0.50\;\mathrm{mmol}}{100.0\;\mathrm{mL}} = 5.00 \times 10^{-3}\;\mathrm{M}$$

**Step 2 (Residual Limiting $[\ce{CrO4^{2-}}]$):**
$$[\ce{CrO4^{2-}}]_{\mathrm{eq}} = \dfrac{K_{\mathrm{sp}}}{[\ce{Ag+}]_{\mathrm{eq}}^2} = \dfrac{1.1 \times 10^{-12}}{(5.00 \times 10^{-3})^2} = 4.4 \times 10^{-8}\;\mathrm{M}$$
Check: $2[\ce{CrO4^{2-}}]_{\mathrm{eq}} = 8.8 \times 10^{-8}\;\mathrm{M} \ll 5.00 \times 10^{-3}\;\mathrm{M}$, validating the excess-ion approximation completely.`,
        },
        {
          id: 'chem-18-1-ex3',
          number: '18.1.3',
          title: String.raw`Quantifying the Diverse-Ion (Salt) Effect on $\ce{BaSO4}$ Solubility via Extended Debye-Hückel`,
          promptTex: String.raw`Barium sulfate has thermodynamic solubility product $K_{\mathrm{sp}}^\circ = 1.10 \times 10^{-10}$ at $25^\circ\mathrm{C}$. Calculate its molar solubility (a) ideally in pure water ($\gamma_i = 1$) and (b) in $0.050\;\mathrm{M}$ $\ce{KNO3(aq)}$ using Extended Debye-Hückel ($\log_{10}\gamma_i = -\dfrac{0.509\,z_i^2\sqrt{I}}{1 + 3.29\,a_0\sqrt{I}}$ with $a_0(\ce{Ba^{2+}}) = 0.50\;\mathrm{nm}$ and $a_0(\ce{SO4^{2-}}) = 0.40\;\mathrm{nm}$).`,
          stepsNote: String.raw`Since $\ce{BaSO4}$ contributes negligible ionic strength compared with $0.050\;\mathrm{M}$ $\ce{KNO3}$, set $I = 0.050\;\mathrm{M}$.`,
          solutionTex: String.raw`**(a) Ideal Solubility in Pure Water:**
$$s_{\mathrm{ideal}} = \sqrt{1.10 \times 10^{-10}} = 1.05 \times 10^{-5}\;\mathrm{M}$$

**(b) Activity-Corrected Solubility in $0.050\;\mathrm{M}$ $\ce{KNO3}$ ($I = 0.050\;\mathrm{M}$, $\sqrt{I} = 0.2236$):**
$$\log_{10}\gamma_{\ce{Ba^{2+}}} = -\dfrac{(0.509)(+2)^2(0.2236)}{1 + (3.29)(0.50)(0.2236)} = -\dfrac{0.4552}{1.368} = -0.333 \implies \gamma_{\ce{Ba^{2+}}} = 0.465$$
$$\log_{10}\gamma_{\ce{SO4^{2-}}} = -\dfrac{(0.509)(-2)^2(0.2236)}{1 + (3.29)(0.40)(0.2236)} = -\dfrac{0.4552}{1.294} = -0.352 \implies \gamma_{\ce{SO4^{2-}}} = 0.445$$
Solving $K_{\mathrm{sp}}^\circ = \gamma_{\ce{Ba^{2+}}}\gamma_{\ce{SO4^{2-}}}\,s_{\mathrm{real}}^2$:
$$s_{\mathrm{real}} = \sqrt{\dfrac{1.10 \times 10^{-10}}{(0.465)(0.445)}} = 2.31 \times 10^{-5}\;\mathrm{M}$$
Inert $0.050\;\mathrm{M}$ $\ce{KNO3}$ raises the solubility of $\ce{BaSO4}$ by a factor of **$2.20$** ($+120\%$) purely through electrostatic screening.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-1-pp1',
          number: '18.1.1',
          title: String.raw`Molar Solubility of Calcium Phosphate ($\ce{Ca3(PO4)2}$)`,
          difficulty: 'Foundational',
          promptTex: String.raw`Calcium phosphate ($\ce{Ca3(PO4)2}$, the mineral backbone of bone) has $K_{\mathrm{sp}} = 2.07 \times 10^{-33}$ at $25^\circ\mathrm{C}$. Ignoring phosphate hydrolysis, calculate its ideal molar solubility $s$ and equilibrium $[\ce{Ca^{2+}}]$ in pure water.`,
          hintTex: String.raw`Write $[\ce{Ca^{2+}}] = 3s$ and $[\ce{PO4^{3-}}] = 2s$, giving $K_{\mathrm{sp}} = (3s)^3(2s)^2 = 108s^5$.`,
          solutionTex: String.raw`$$K_{\mathrm{sp}} = 108 s^5 = 2.07 \times 10^{-33} \implies s = \left(\dfrac{2.07 \times 10^{-33}}{108}\right)^{1/5} = 1.14 \times 10^{-7}\;\mathrm{M}$$
$$[\ce{Ca^{2+}}] = 3s = 3.42 \times 10^{-7}\;\mathrm{M}$$`,
        },
        {
          id: 'chem-18-1-pp2',
          number: '18.1.2',
          title: String.raw`Precipitation Check and Residual $[\ce{Ca^{2+}}]$ for $\ce{CaF2}$`,
          difficulty: 'Standard',
          promptTex: String.raw`$50.0\;\mathrm{mL}$ of $0.0200\;\mathrm{M}$ $\ce{Ca(NO3)2}$ is combined with $50.0\;\mathrm{mL}$ of $0.0600\;\mathrm{M}$ $\ce{NaF}$ at $25^\circ\mathrm{C}$ ($K_{\mathrm{sp}}(\ce{CaF2}) = 3.9 \times 10^{-11}$). Calculate $Q_{\mathrm{sp}}$ immediately after mixing and find the equilibrium concentrations of $\ce{F-}$ and $\ce{Ca^{2+}}$ after precipitation finishes.`,
          hintTex: String.raw`Compute millimoles: $1.00\;\mathrm{mmol}$ $\ce{Ca^{2+}}$ vs. $3.00\;\mathrm{mmol}$ $\ce{F-}$ ($\ce{Ca^{2+}}$ is limiting, consuming $2.00\;\mathrm{mmol}$ $\ce{F-}$).`,
          solutionTex: String.raw`Diluted initial molarities in $100.0\;\mathrm{mL}$: $[\ce{Ca^{2+}}]_0 = 0.0100\;\mathrm{M}$, $[\ce{F-}]_0 = 0.0300\;\mathrm{M}$:
$$Q_{\mathrm{sp}} = (0.0100)(0.0300)^2 = 9.0 \times 10^{-6} \gg K_{\mathrm{sp}}\;(3.9 \times 10^{-11})$$
After complete precipitation of $1.00\;\mathrm{mmol}$ $\ce{CaF2}$, $1.00\;\mathrm{mmol}$ of excess $\ce{F-}$ remains in $100.0\;\mathrm{mL}$:
$$[\ce{F-}]_{\mathrm{eq}} = 0.0100\;\mathrm{M}, \qquad [\ce{Ca^{2+}}]_{\mathrm{eq}} = \dfrac{3.9 \times 10^{-11}}{(0.0100)^2} = 3.9 \times 10^{-7}\;\mathrm{M}$$`,
        },
        {
          id: 'chem-18-1-pp3',
          number: '18.1.3',
          title: String.raw`Deriving the Debye-Hückel Scaling Law for the Diverse-Ion Solubility Ratio`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a general sparingly soluble salt $\ce{M_aX_b(s)}$ with ion charges $z_+$ and $z_-$ ($a z_+ + b z_- = 0$), start from $K_{\mathrm{sp}}^\circ = (\gamma_+ a s)^a(\gamma_- b s)^b$ and the Debye-Hückel limiting law $\log_{10}\gamma_\pm = -A|z_+ z_-|\sqrt{I}$ ($A = 0.509\;\mathrm{M}^{-1/2}$ at $25^\circ\mathrm{C}$) to prove that $\log_{10}\!\left(\dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}}\right) = +A|z_+ z_-|\sqrt{I}$, showing why $2:2$ salts exhibit a fourfold larger log-solubility boost than $1:1$ salts at identical ionic strength.`,
          hintTex: String.raw`Use the definition of mean ionic activity coefficient $\gamma_\pm^{a+b} = \gamma_+^a \gamma_-^b$ and express $s_{\mathrm{real}}$ relative to $s_{\mathrm{ideal}} = \left(\dfrac{K_{\mathrm{sp}}^\circ}{a^a b^b}\right)^{1/(a+b)}$.`,
          solutionTex: String.raw`Substituting $\gamma_+^a \gamma_-^b = \gamma_\pm^{a+b}$ into the thermodynamic solubility product:
$$K_{\mathrm{sp}}^\circ = a^a b^b \gamma_\pm^{a+b} s_{\mathrm{real}}^{a+b} = a^a b^b s_{\mathrm{ideal}}^{a+b}$$
Canceling $a^a b^b$ and taking the $(a + b)$-th root yields:
$$\gamma_\pm s_{\mathrm{real}} = s_{\mathrm{ideal}} \implies \dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}} = \dfrac{1}{\gamma_\pm}$$
Taking $\log_{10}$ of both sides and inserting the Debye-Hückel limiting law:
$$\log_{10}\!\left(\dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}}\right) = -\log_{10}\gamma_\pm = +A|z_+ z_-|\sqrt{I} > 0$$
Because $|z_+ z_-| = 4$ for a $2:2$ salt ($\ce{BaSO4}$) versus $|z_+ z_-| = 1$ for a $1:1$ salt ($\ce{AgCl}$), $\log_{10}\!\left(\dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}}\right)$ grows four times faster with $\sqrt{I}$ for divalent electrolytes.`,
        },
      ],
      formulaSheet: [
        {
          name: 'General Stoichiometric Solubility Product',
          formulaTex: String.raw`K_{\mathrm{sp}} = a^a b^b\,s^{a+b}, \qquad s = \left(\dfrac{K_{\mathrm{sp}}}{a^a b^b}\right)^{\dfrac{1}{a+b}}`,
          conditionNote: String.raw`Valid for pure-water dissolution of $\ce{M_aX_b(s)}$ neglecting hydrolysis and activity effects.`,
        },
        {
          name: 'Ion Product Precipitation Criterion',
          formulaTex: String.raw`Q_{\mathrm{sp}} = [\ce{M^{z+}}]_0^a[\ce{X^{y-}}]_0^b \gtrless K_{\mathrm{sp}}`,
          conditionNote: String.raw`Always compute $[\ce{M^{z+}}]_0$ and $[\ce{X^{y-}}]_0$ using total mixed volume $V_{\mathrm{tot}}$.`,
        },
        {
          name: 'Thermodynamic Diverse-Ion Solubility Ratio',
          formulaTex: String.raw`K_{\mathrm{sp}}^\circ = \gamma_\pm^{a+b} K_{\mathrm{sp},\mathrm{conc}} \implies \dfrac{s_{\mathrm{real}}}{s_{\mathrm{ideal}}} = \dfrac{1}{\gamma_\pm}`,
          conditionNote: String.raw`Inert electrolytes lower $\gamma_\pm < 1$ and increase real molar solubility.`,
        },
      ],
      commonMistakes: [
        String.raw`Ranking molar solubilities directly from $K_{\mathrm{sp}}$ across salts of different stoichiometry (e.g., assuming $\ce{AgCl}$ is more soluble than $\ce{Ag2CrO4}$).`,
        String.raw`Evaluating $Q_{\mathrm{sp}}$ with stock molarities instead of diluted molarities in $V_{\mathrm{tot}}$.`,
        String.raw`Confusing the **diverse-ion (salt) effect** (inert salts increase solubility via $\gamma_\pm < 1$) with the **common-ion effect** (shared ions suppress solubility).`,
      ],
    },
    {
      id: 'chem-18-2',
      chapterNumber: 18,
      sectionCode: '18.2',
      title: String.raw`Common-Ion Suppression, Selective Fractional Precipitation, and Gravimetric Analysis`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-17-1', 'chem-18-1'],
      learningObjectives: [
        String.raw`Calculate drastically suppressed molar solubility $s'$ in the presence of a **common ion** ($s' \propto C_X^{-b/a}$) and contrast asymmetric suppression across $1:2$ salts.`,
        String.raw`Design **selective (fractional) precipitation** separations for halide mixtures and controlled-$\mathrm{pH}$ metal sulfide or hydroxide separations achieving $\ge 99.9\%$ quantitative removal.`,
        String.raw`Connect **von Weimarn relative supersaturation** ($RSS = \dfrac{Q - S}{S}$) to gravimetric precipitate purity, nucleation versus particle growth, **Ostwald ripening (digestion)**, and **peptization**.`,
      ],
      overviewTex: String.raw`Adding a salt that shares an ion with a sparingly soluble solid drives dissolution steeply backward (**common-ion effect**), slashing solubility by many orders of magnitude. Analytical chemists harness differences in $K_{\mathrm{sp}}$ through **selective fractional precipitation** to separate mixed metal cations or halide anions quantitatively, while controlling **relative supersaturation** ensures filterable, high-purity crystals in gravimetric analysis.`,
      lectureBlocks: [
        {
          id: 'chem-18-2-b1',
          heading: '1. Common-Ion Suppression and Asymmetric Stoichiometry Effects',
          bodyTex: String.raw`When solid $\ce{M_aX_b(s)}$ equilibrates in a solution already containing $C_X\;\mathrm{M}$ of its common anion $\ce{X^{y-}}$, the equilibrium concentrations are $[\ce{M^{z+}}] = a s'$ and $[\ce{X^{y-}}] = C_X + b s'$. Whenever $C_X \gg b s'$:
$$K_{\mathrm{sp}} = (a s')^a (C_X + b s')^b \approx (a s')^a C_X^b \implies s' \approx \dfrac{1}{a}\left(\dfrac{K_{\mathrm{sp}}}{C_X^b}\right)^{1/a} \propto C_X^{-b/a}$$
Notice the dramatic asymmetry for $1:2$ and $2:1$ salts (such as $\ce{PbI2}$ or $\ce{Ag2CrO4}$):
- Adding $C\;\mathrm{M}$ of the **doubly stoichiometric ion** ($\ce{I-}$ to $\ce{PbI2}$) enters $K_{\mathrm{sp}}$ **squared** ($s' = \dfrac{K_{\mathrm{sp}}}{C^2}$), producing far stronger suppression than adding the same molarity of the singly stoichiometric ion ($\ce{Pb^{2+}}$, where $s' = \sqrt{\dfrac{K_{\mathrm{sp}}}{4C}}$).
- At very high excess common-ion concentrations (e.g., $> 1\;\mathrm{M}$ $\ce{Cl-}$ added to $\ce{AgCl}$), solubility eventually turns **upward** again because excess anion begins forming soluble anionic chloro complexes ($\ce{AgCl(s) + Cl- <=> [AgCl2]-}$).`,
        },
        {
          id: 'chem-18-2-b2',
          heading: String.raw`2. Selective Fractional Precipitation and Controlled-$\mathrm{pH}$ Sulfide Separations`,
          bodyTex: String.raw`When a common precipitating reagent (such as $\ce{Ag+}$, $\ce{OH-}$, or $\ce{S^{2-}}$) is added gradually to a mixture of two ions $\ce{A}$ and $\ce{B}$, the salt requiring the **lower threshold reagent concentration** precipitates first. A quantitative separation normally requires **$\ge 99.9\%$** of the first ion to precipitate ($\le 0.1\%$ remaining) before the second salt reaches saturation.

For **two $1:1$ salts** ($\ce{AX}$ and $\ce{BX}$) at equal initial concentrations ($[\ce{A}]_0 = [\ce{B}]_0$):
$$\dfrac{[\ce{A}]_{\mathrm{rem}}}{[\ce{A}]_0} = \dfrac{K_{\mathrm{sp}}(\ce{AX})}{K_{\mathrm{sp}}(\ce{BX})} \le 10^{-3} \iff \dfrac{K_{\mathrm{sp}}(\ce{BX})}{K_{\mathrm{sp}}(\ce{AX})} \ge 10^3$$
When separating metal cations via **saturated $\ce{H2S(aq)}$** ($[\ce{H2S}] = 0.10\;\mathrm{M}$, overall $K_{a1} K_{a2} = 1.0 \times 10^{-20}$), solution $\mathrm{pH}$ acts as an extraordinarily sensitive throttle on $[\ce{S^{2-}}]$:
$$\ce{H2S(aq) + 2 H2O(l) <=> 2 H3O+(aq) + S^{2-}(aq)}, \qquad [\ce{S^{2-}}] = \dfrac{K_{a1} K_{a2}[\ce{H2S}]}{[\ce{H3O+}]^2} = \dfrac{1.0 \times 10^{-21}}{[\ce{H3O+}]^2}$$
Lowering $\mathrm{pH}$ by just $1$ unit drops $[\ce{S^{2-}}]$ by a factor of $100$, allowing ultra-insoluble acid-group sulfides ($\ce{CuS}, \ce{PbS}, \ce{CdS}, \ce{HgS}$) to precipitate cleanly at $\mathrm{pH} \le 2$ while more soluble sulfides ($\ce{FeS}, \ce{ZnS}, \ce{MnS}$) remain completely dissolved.`,
        },
        {
          id: 'chem-18-2-b3',
          heading: '3. Gravimetric Analysis: von Weimarn Relative Supersaturation, Digestion, and Peptization',
          bodyTex: String.raw`Quantitative gravimetric determination requires large, pure, easily filterable crystals rather than gelatinous colloids that clog filter paper and trap impurities. Peter von Weimarn correlated particle size directly with **relative supersaturation ($RSS$)**:
$$RSS = \dfrac{Q - S}{S}$$
where $Q$ is the instantaneous solute concentration at mixing and $S$ is its equilibrium solubility.
- **High $RSS$ (rapid mixing of concentrated cold solutions):** Spontaneous **nucleation** outpaces crystal growth, forming numerous fine colloidal particles with high specific surface area that adsorb foreign ions (**coprecipitation / occlusion**).
- **Low $RSS$ (hot dilute solutions, slow dropwise addition with stirring, or homogeneous precipitation):** **Particle growth** dominates over nucleation, producing large, clean crystals.
- **Digestion (Ostwald Ripening):** Warming the precipitate gently in its mother liquor allows small high-energy crystallites to dissolve and re-deposit onto larger crystals, expelling trapped impurities and improving filterability.
- **Peptization Prevention:** Washing a coagulated colloid (like $\ce{AgCl}$) with pure water removes its stabilizing counter-ion layer, causing electrostatic repulsion that re-disperses the solid through the filter (**peptization**); gravimetric chemists therefore wash precipitates with a dilute volatile electrolyte (such as $0.01\;\mathrm{M}$ $\ce{HNO3}$ that evaporates cleanly during drying).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-2-ex1',
          number: '18.2.1',
          title: String.raw`Asymmetric Common-Ion Suppression of $\ce{PbI2}$ in $\ce{KI}$ vs. $\ce{Pb(NO3)2}$`,
          promptTex: String.raw`Calculate the molar solubility of $\ce{PbI2}$ ($K_{\mathrm{sp}} = 9.8 \times 10^{-9}$) at $25^\circ\mathrm{C}$ in (a) pure water, (b) $0.10\;\mathrm{M}$ $\ce{KI(aq)}$, and (c) $0.10\;\mathrm{M}$ $\ce{Pb(NO3)2(aq)}$.`,
          stepsNote: String.raw`Watch the square in $[\ce{I-}]^2$: adding $0.10\;\mathrm{M}$ $\ce{I-}$ suppresses $s'$ far more strongly than adding $0.10\;\mathrm{M}$ $\ce{Pb^{2+}}$.`,
          solutionTex: String.raw`**(a) Pure Water:**
$$s = \left(\dfrac{9.8 \times 10^{-9}}{4}\right)^{1/3} = 1.35 \times 10^{-3}\;\mathrm{M}$$

**(b) In $0.10\;\mathrm{M}$ $\ce{KI(aq)}$ ($[\ce{I-}] = 0.10 + 2s' \approx 0.10\;\mathrm{M}$):**
$$s'(0.10)^2 = 9.8 \times 10^{-9} \implies s' = 9.8 \times 10^{-7}\;\mathrm{M}$$
(a **$1380\times$** drop compared with pure water).

**(c) In $0.10\;\mathrm{M}$ $\ce{Pb(NO3)2(aq)}$ ($[\ce{Pb^{2+}}] = 0.10 + s' \approx 0.10\;\mathrm{M}$, $[\ce{I-}] = 2s'$):**
$$(0.10)(2s')^2 = 9.8 \times 10^{-9} \implies s' = \sqrt{\dfrac{9.8 \times 10^{-9}}{0.40}} = 1.57 \times 10^{-4}\;\mathrm{M}$$
(only an **$8.6\times$** drop, confirming $C_{\ce{I-}}^{-2}$ suppression outpaces $C_{\ce{Pb^{2+}}}^{-1/2}$ by $160$-fold at $0.10\;\mathrm{M}$).`,
        },
        {
          id: 'chem-18-2-ex2',
          number: '18.2.2',
          title: String.raw`Fractional Precipitation Feasibility: $\ce{I-}$ vs. $\ce{Cl-}$ and $\ce{Br-}$ vs. $\ce{Cl-}$`,
          promptTex: String.raw`A solution contains $0.050\;\mathrm{M}$ $\ce{Cl-}$ ($K_{\mathrm{sp}}(\ce{AgCl}) = 1.8 \times 10^{-10}$) alongside either (a) $0.050\;\mathrm{M}$ $\ce{I-}$ ($K_{\mathrm{sp}}(\ce{AgI}) = 8.5 \times 10^{-17}$) or (b) $0.050\;\mathrm{M}$ $\ce{Br-}$ ($K_{\mathrm{sp}}(\ce{AgBr}) = 5.4 \times 10^{-13}$). As $\ce{AgNO3}$ is added slowly, compute the percentage of $\ce{I-}$ or $\ce{Br-}$ remaining unprecipitated at the exact moment $\ce{AgCl}$ starts to precipitate, and evaluate whether $99.9\%$ separation is achieved.`,
          stepsNote: String.raw`Compute the $\ce{AgCl}$ onset threshold $[\ce{Ag+}]_{\ce{AgCl}} = \dfrac{K_{\mathrm{sp}}(\ce{AgCl})}{0.050}$, then evaluate residual $[\ce{I-}]$ and $[\ce{Br-}]$.`,
          solutionTex: String.raw`Threshold $[\ce{Ag+}]$ to initiate $\ce{AgCl}$ crystallization:
$$[\ce{Ag+}]_{\ce{AgCl}} = \dfrac{1.8 \times 10^{-10}}{0.050} = 3.6 \times 10^{-9}\;\mathrm{M}$$

**(a) Residual $\ce{I-}$ When $\ce{AgCl}$ Begins:**
$$[\ce{I-}]_{\mathrm{rem}} = \dfrac{8.5 \times 10^{-17}}{3.6 \times 10^{-9}} = 2.36 \times 10^{-8}\;\mathrm{M} \implies \%\;\ce{I-}\;\text{left} = \dfrac{2.36 \times 10^{-8}}{0.050} \times 100\% = 4.7 \times 10^{-5}\%$$
Over $99.99995\%$ of $\ce{I-}$ precipitates cleanly (**quantitative separation achieved**).

**(b) Residual $\ce{Br-}$ When $\ce{AgCl}$ Begins:**
$$[\ce{Br-}]_{\mathrm{rem}} = \dfrac{5.4 \times 10^{-13}}{3.6 \times 10^{-9}} = 1.50 \times 10^{-4}\;\mathrm{M} \implies \%\;\ce{Br-}\;\text{left} = \dfrac{1.50 \times 10^{-4}}{0.050} \times 100\% = 0.30\%$$
Because $\dfrac{K_{\mathrm{sp}}(\ce{AgCl})}{K_{\mathrm{sp}}(\ce{AgBr})} = 333 < 10^3$, only $99.70\%$ of $\ce{Br-}$ is removed before $\ce{AgCl}$ starts co-precipitating (**falls slightly short of the $99.9\%$ criterion**).`,
        },
        {
          id: 'chem-18-2-ex3',
          number: '18.2.3',
          title: String.raw`Controlled-$\mathrm{pH}$ Sulfide Separation of $\ce{Cd^{2+}}$ from $\ce{Fe^{2+}}$ in Saturated $\ce{H2S}$`,
          promptTex: String.raw`An acidic solution contains $0.010\;\mathrm{M}$ $\ce{Cd^{2+}}$ ($K_{\mathrm{sp}}(\ce{CdS}) = 8.0 \times 10^{-28}$) and $0.010\;\mathrm{M}$ $\ce{Fe^{2+}}$ ($K_{\mathrm{sp}}(\ce{FeS}) = 6.0 \times 10^{-19}$), saturated with $\ce{H2S}$ ($[\ce{H3O+}]^2[\ce{S^{2-}}] = 1.0 \times 10^{-21}$). (a) Find the maximum allowable $\mathrm{pH}$ that prevents $\ce{FeS}$ from precipitating. (b) If the solution is buffered at $\mathrm{pH} = 2.00$, compute residual $[\ce{Cd^{2+}}]$ to verify quantitative separation.`,
          stepsNote: String.raw`First find the maximum $[\ce{S^{2-}}]$ before $\ce{FeS}$ reaches saturation, convert that to minimum $[\ce{H3O+}]$, then evaluate $[\ce{S^{2-}}]$ at $\mathrm{pH} = 2.00$.`,
          solutionTex: String.raw`**(a) Maximum Safe $\mathrm{pH}$ to Keep $\ce{Fe^{2+}}$ Dissolved:**
$$[\ce{S^{2-}}]_{\max} = \dfrac{K_{\mathrm{sp}}(\ce{FeS})}{[\ce{Fe^{2+}}]} = \dfrac{6.0 \times 10^{-19}}{0.010} = 6.0 \times 10^{-17}\;\mathrm{M}$$
$$[\ce{H3O+}]_{\min} = \sqrt{\dfrac{1.0 \times 10^{-21}}{6.0 \times 10^{-17}}} = 4.08 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pH}_{\max} = -\log_{10}(4.08 \times 10^{-3}) = 2.39$$

**(b) Residual $[\ce{Cd^{2+}}]$ at Buffered $\mathrm{pH} = 2.00$ ($[\ce{H3O+}] = 1.0 \times 10^{-2}\;\mathrm{M}$):**
$$[\ce{S^{2-}}] = \dfrac{1.0 \times 10^{-21}}{(1.0 \times 10^{-2})^2} = 1.0 \times 10^{-17}\;\mathrm{M} < 6.0 \times 10^{-17}\;\mathrm{M}\quad (\ce{FeS}\text{ stays dissolved})$$
$$[\ce{Cd^{2+}}]_{\mathrm{rem}} = \dfrac{8.0 \times 10^{-28}}{1.0 \times 10^{-17}} = 8.0 \times 10^{-11}\;\mathrm{M}$$
Over $99.999999\%$ of $\ce{Cd^{2+}}$ precipitates as bright yellow $\ce{CdS}$ while $100\%$ of $\ce{Fe^{2+}}$ stays cleanly in solution.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-2-pp1',
          number: '18.2.1',
          title: String.raw`Common-Ion Solubility of $\ce{Ag2CrO4}$ in $\ce{AgNO3}$ vs. $\ce{K2CrO4}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Compare the molar solubility of $\ce{Ag2CrO4}$ ($K_{\mathrm{sp}} = 1.1 \times 10^{-12}$) in (a) $0.10\;\mathrm{M}$ $\ce{AgNO3(aq)}$ and (b) $0.10\;\mathrm{M}$ $\ce{K2CrO4(aq)}$.`,
          hintTex: String.raw`In (a), $[\ce{Ag+}] \approx 0.10\;\mathrm{M}$ and $[\ce{CrO4^{2-}}] = s'$; in (b), $[\ce{Ag+}] = 2s'$ and $[\ce{CrO4^{2-}}] \approx 0.10\;\mathrm{M}$.`,
          solutionTex: String.raw`- **(a) In $0.10\;\mathrm{M}$ $\ce{AgNO3}$:** $(0.10)^2 s' = 1.1 \times 10^{-12} \implies s' = 1.1 \times 10^{-10}\;\mathrm{M}$.
- **(b) In $0.10\;\mathrm{M}$ $\ce{K2CrO4}$:** $(2s')^2(0.10) = 1.1 \times 10^{-12} \implies s' = \sqrt{\dfrac{1.1 \times 10^{-12}}{0.40}} = 1.66 \times 10^{-6}\;\mathrm{M}$.
Adding $\ce{Ag+}$ suppresses solubility $15{,}000\times$ more strongly than equimolar $\ce{CrO4^{2-}}$.`,
        },
        {
          id: 'chem-18-2-pp2',
          number: '18.2.2',
          title: String.raw`Separating $\ce{Fe^{3+}}$ from $\ce{Mg^{2+}}$ via Controlled Hydroxide $\mathrm{pH}$`,
          difficulty: 'Standard',
          promptTex: String.raw`A solution holds $0.010\;\mathrm{M}$ $\ce{Fe^{3+}}$ ($K_{\mathrm{sp}}(\ce{Fe(OH)3}) = 2.8 \times 10^{-39}$) and $0.010\;\mathrm{M}$ $\ce{Mg^{2+}}$ ($K_{\mathrm{sp}}(\ce{Mg(OH)2}) = 5.6 \times 10^{-12}$). Find the onset $\mathrm{pH}$ for each hydroxide and compute residual $[\ce{Fe^{3+}}]$ when $\ce{Mg(OH)2}$ first begins to precipitate.`,
          hintTex: String.raw`Solve $[\ce{OH-}]_{\ce{Fe}} = \left(\dfrac{2.8 \times 10^{-39}}{0.010}\right)^{1/3}$ and $[\ce{OH-}]_{\ce{Mg}} = \sqrt{\dfrac{5.6 \times 10^{-12}}{0.010}}$.`,
          solutionTex: String.raw`- **$\ce{Fe(OH)3}$ onset:** $[\ce{OH-}] = \left(\dfrac{2.8 \times 10^{-39}}{0.010}\right)^{1/3} = 6.54 \times 10^{-13}\;\mathrm{M} \implies \mathrm{pH} = 1.82$.
- **$\ce{Mg(OH)2}$ onset:** $[\ce{OH-}] = \sqrt{\dfrac{5.6 \times 10^{-12}}{0.010}} = 2.37 \times 10^{-5}\;\mathrm{M} \implies \mathrm{pH} = 9.37$.
- **Residual $[\ce{Fe^{3+}}]$ at $\mathrm{pH} = 9.37$:**
$$[\ce{Fe^{3+}}]_{\mathrm{rem}} = \dfrac{2.8 \times 10^{-39}}{(2.37 \times 10^{-5})^3} = 2.1 \times 10^{-25}\;\mathrm{M}$$
Buffering anywhere in $\mathrm{pH}\;4\text{ to }8$ removes $\ce{Fe^{3+}}$ completely while keeping $\ce{Mg^{2+}}$ soluble.`,
        },
        {
          id: 'chem-18-2-pp3',
          number: '18.2.3',
          title: String.raw`Proving the General Fractional-Precipitation Criterion for $1:1$ and $1:2$ Salts`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider two cations $\ce{M_1^{z+}}$ and $\ce{M_2^{z+}}$ at initial concentrations $C_1$ and $C_2$ precipitated by common anion $\ce{X-}$ as $\ce{M_1X_n}$ ($K_{\mathrm{sp},1}$) and $\ce{M_2X_n}$ ($K_{\mathrm{sp},2} > K_{\mathrm{sp},1}$). Prove that the fraction of $\ce{M_1^{z+}}$ remaining unprecipitated when $\ce{M_2X_n}$ just reaches saturation is $\dfrac{[\ce{M_1^{z+}}]_{\mathrm{rem}}}{C_1} = \dfrac{K_{\mathrm{sp},1}}{K_{\mathrm{sp},2}}\cdot\dfrac{C_2}{C_1}$, independent of the stoichiometric integer $n$, and deduce the required $\dfrac{K_{\mathrm{sp},2}}{K_{\mathrm{sp},1}}$ ratio for $99.9\%$ separation when $C_1 = C_2$.`,
          hintTex: String.raw`Solve for $[\ce{X-}]^n$ at the onset of $\ce{M_2X_n}$ precipitation and substitute it directly into $K_{\mathrm{sp},1} = [\ce{M_1^{z+}}]_{\mathrm{rem}}[\ce{X-}]^n$.`,
          solutionTex: String.raw`At the exact onset of $\ce{M_2X_n}$ precipitation, $[\ce{M_2^{z+}}] = C_2$, fixing $[\ce{X-}]^n$ at:
$$[\ce{X-}]^n = \dfrac{K_{\mathrm{sp},2}}{C_2}$$
Since $\ce{M_1X_n(s)}$ is already in equilibrium with the same solution, substituting $[\ce{X-}]^n$ into $K_{\mathrm{sp},1} = [\ce{M_1^{z+}}]_{\mathrm{rem}}[\ce{X-}]^n$ gives:
$$[\ce{M_1^{z+}}]_{\mathrm{rem}} = \dfrac{K_{\mathrm{sp},1}}{[\ce{X-}]^n} = \dfrac{K_{\mathrm{sp},1}}{K_{\mathrm{sp},2}}\,C_2 \implies \dfrac{[\ce{M_1^{z+}}]_{\mathrm{rem}}}{C_1} = \dfrac{K_{\mathrm{sp},1}}{K_{\mathrm{sp},2}}\cdot\dfrac{C_2}{C_1}$$
Notice that $n$ cancels identically whenever both salts share stoichiometry $\ce{MX_n}$. For $99.9\%$ removal ($\dfrac{[\ce{M_1^{z+}}]_{\mathrm{rem}}}{C_1} \le 10^{-3}$) at $C_1 = C_2$, the solubility products must satisfy $\dfrac{K_{\mathrm{sp},2}}{K_{\mathrm{sp},1}} \ge 10^3$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Common-Ion Solubility Approximation',
          formulaTex: String.raw`K_{\mathrm{sp}} \approx (a s')^a C_X^b \implies s' \propto C_X^{-b/a}`,
          conditionNote: String.raw`Valid whenever common-ion concentration $C_X \gg b s'$.`,
        },
        {
          name: 'Saturated $\\ce{H2S}$ Sulfide Throttle',
          formulaTex: String.raw`[\ce{S^{2-}}] = \dfrac{K_{a1} K_{a2}[\ce{H2S}]}{[\ce{H3O+}]^2} = \dfrac{1.0 \times 10^{-21}}{[\ce{H3O+}]^2}`,
          conditionNote: String.raw`At $25^\circ\mathrm{C}$ with saturated $[\ce{H2S}] = 0.10\;\mathrm{M}$; dropping $\mathrm{pH}$ by $1$ cuts $[\ce{S^{2-}}]$ $100$-fold.`,
        },
        {
          name: 'von Weimarn Relative Supersaturation',
          formulaTex: String.raw`RSS = \dfrac{Q - S}{S}`,
          conditionNote: String.raw`Minimize $RSS$ (hot, dilute, slow mixing) to favor crystal growth over colloidal nucleation.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to square $[\ce{X-}]$ in $1:2$ salts when computing common-ion solubility, or doubling $C_X$ instead of leaving $C_X$ as the supplied ion molarity.`,
        String.raw`Evaluating fractional precipitation by comparing raw $K_{\mathrm{sp}}$ values instead of comparing the actual threshold reagent concentrations $[\ce{X-}]_{\mathrm{onset}}$.`,
        String.raw`Washing a coagulated gravimetric precipitate like $\ce{AgCl}$ with pure distilled water, triggering colloidal **peptization** through the filter.`,
      ],
    },
    {
      id: 'chem-18-3',
      chapterNumber: 18,
      sectionCode: '18.3',
      title: String.raw`Stepwise Complex-Ion Equilibria ($K_{f,i}$, $\beta_n$), Coupled Dissolution, and Ligand Speciation`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-6', 'chem-18-2'],
      learningObjectives: [
        String.raw`Distinguish **stepwise formation constants** ($K_{f1}, K_{f2}, \dots, K_{fn}$), **cumulative (overall) formation constants** ($\beta_n = K_f = \prod_{i=1}^n K_{fi}$), and **instability/dissociation constants** ($K_d = \dfrac{1}{\beta_n}$).`,
        String.raw`Compute equilibrium trace free metal $[\ce{M^{z+}}]$ and intermediate complex concentrations in excess ligand via the **complete-formation + backward-dissociation** protocol and $\alpha_{\ce{ML}_j}$ distribution fractions.`,
        String.raw`Quantify **complexation-coupled dissolution** ($K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$) for silver halides in $\ce{NH3}$, $\ce{S2O3^{2-}}$ (photographic fixing), and $\ce{CN-}$, and compute minimum ligand thresholds to prevent precipitation.`,
      ],
      overviewTex: String.raw`Transition-metal cations act as **Lewis acids** in water, exchanging hydration waters sequentially for stronger **Lewis-base ligands** ($\ce{NH3}$, $\ce{CN-}$, $\ce{S2O3^{2-}}$, $\ce{Cl-}$) to form stable soluble **complex ions** with large cumulative formation constants $\beta_n = K_f \gg 1$. Coupling $K_{\mathrm{sp}}$ with $K_f$ ($K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$) markedly dissolves otherwise insoluble salts by drawing free metal cations out of equilibrium, underpinning silver-halide separations, photographic fixing, and hydrometallurgical gold extraction.`,
      lectureBlocks: [
        {
          id: 'chem-18-3-b1',
          heading: String.raw`1. Stepwise ($K_{f,i}$) vs. Cumulative ($\beta_n$) Formation Constants and Dissociation Constant ($K_d$)`,
          bodyTex: String.raw`Ligand substitution on an aqueous metal ion $\ce{M^{z+}}$ proceeds **one ligand at a time**, each step governed by a **stepwise formation constant** $K_{f,i}$ (omitting coordinated $\ce{H2O}$ for brevity):
$$\ce{M + L <=> ML}\;\;(K_{f1}), \qquad \ce{ML + L <=> ML2}\;\;(K_{f2}), \qquad \dots, \qquad \ce{ML_{n-1} + L <=> ML_n}\;\;(K_{fn})$$
Multiplying consecutive steps yields the **cumulative (overall) formation constant** $\beta_n$ (often written $K_f$ for the saturated complex):
$$\ce{M + n L <=> ML_n}, \qquad \beta_n \equiv K_f = \dfrac{[\ce{ML_n}]}{[\ce{M}][\ce{L}]^n} = K_{f1} K_{f2} \cdots K_{fn}$$
The reverse reaction is characterized by the **instability (dissociation) constant** $K_d = \dfrac{1}{\beta_n}$. Typically $K_{f1} > K_{f2} > \dots > K_{fn}$ because statistical binding sites decline and steric/electrostatic repulsion rises as each ligand attaches.

$$\begin{array}{lcc}
\hline
\textbf{Complex Ion} & \textbf{Overall } K_f\;(\beta_n)\text{ at }25^\circ\mathrm{C} & \log_{10} K_f \\
\hline
[\ce{Ag(NH3)2}]^+ & 1.6 \times 10^{7} & 7.20 \\
[\ce{Ag(S2O3)2}]^{3-} & 2.9 \times 10^{13} & 13.46 \\
[\ce{Ag(CN)2}]^- & 1.0 \times 10^{21} & 21.00 \\
[\ce{Cu(NH3)4}]^{2+} & 5.0 \times 10^{12} & 12.70 \\
[\ce{Zn(NH3)4}]^{2+} & 7.8 \times 10^{8} & 8.89 \\
[\ce{Fe(CN)6}]^{3-} & 1.0 \times 10^{42} & 42.00 \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-18-3-b2',
          heading: String.raw`2. Complete-Formation + Backward-Dissociation Algebra and Complex Speciation ($\alpha_j$)`,
          bodyTex: String.raw`Because $K_f$ spans $10^7$ to $10^{42}$, writing a naive forward RICE table starting from $[\ce{M}]_0$ produces catastrophic subtraction errors. Instead, always execute a **two-step reversal**:
1. **Stoichiometric Formation ($100\%$ completion):** Convert all limiting metal $C_M$ into $[\ce{ML_n}] \approx C_M$, reducing free ligand to $[\ce{L}]_{\mathrm{eq}} \approx C_L - n C_M$.
2. **Backward Trace Dissociation:** Compute the minute residual free metal concentration directly from $K_f$:
$$[\ce{M^{z+}}]_{\mathrm{eq}} = \dfrac{[\ce{ML_n}]}{K_f[\ce{L}]_{\mathrm{eq}}^n} \approx \dfrac{C_M}{K_f(C_L - n C_M)^n}$$

When free ligand $[\ce{L}]$ is moderate so multiple intermediate complexes $\ce{ML}, \ce{ML2}, \dots, \ce{ML_n}$ coexist, exact metal mass balance $C_M = [\ce{M}]\left(1 + \sum_{k=1}^n \beta_k [\ce{L}]^k\right)$ defines the **distribution fraction** $\alpha_j$ of every species ($j = 0, 1, \dots, n$, with $\beta_0 \equiv 1$):
$$\alpha_j \equiv \dfrac{[\ce{ML_j}]}{C_M} = \dfrac{\beta_j[\ce{L}]^j}{1 + \sum_{k=1}^n \beta_k[\ce{L}]^k}$$
Specifically, $\alpha_0 = \dfrac{[\ce{M^{z+}}]}{C_M}$ gives the exact fraction of uncomplexed free metal ion at any ligand concentration $[\ce{L}]$.`,
        },
        {
          id: 'chem-18-3-b3',
          heading: String.raw`3. Complexation-Coupled Dissolution ($K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$)`,
          bodyTex: String.raw`Adding a strong coordinating ligand $\ce{L}$ attacks a sparingly soluble precipitate $\ce{MX(s)}$ directly through its **metal cation**:
$$\ce{MX(s) <=> M+(aq) + X-(aq)} \qquad (K_{\mathrm{sp}})$$
$$\ce{M+(aq) + n L(aq) <=> [ML_n]^+(aq)} \qquad (K_f)$$
$$\text{Net:}\quad \ce{MX(s) + n L(aq) <=> [ML_n]^+(aq) + X-(aq)}, \qquad K_{\mathrm{net}} = K_{\mathrm{sp}} \cdot K_f$$
By Hess's law of equilibria, even an ultra-insoluble solid dissolves readily whenever $K_f$ is large enough to make $K_{\mathrm{net}} \gtrsim 10^{-3}$:
- **Qualitative halide separation ($\ce{NH3}$):** $K_f([\ce{Ag(NH3)2}]^+) = 1.6 \times 10^7$ dissolves $\ce{AgCl}$ cleanly ($K_{\mathrm{net}} = 2.9 \times 10^{-3}$) while leaving $\ce{AgI}$ virtually untouched ($K_{\mathrm{net}} = 1.4 \times 10^{-9}$).
- **Photographic fixing ($\ce{S2O3^{2-}}$):** Sodium thiosulfate ($K_f([\ce{Ag(S2O3)2}]^{3-}) = 2.9 \times 10^{13}$) dissolves unexposed $\ce{AgBr}$ from photographic film cleanly ($K_{\mathrm{net}} = 15.7$).
- **Gold cyanidation:** Cyanide ($K_f([\ce{Au(CN)2}]^-) \approx 10^{38}$) stabilizes $\ce{Au+}$ so strongly that dissolved $\ce{O2}$ oxidizes and leaches metallic gold from crushed ore.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-3-ex1',
          number: '18.3.1',
          title: String.raw`Trace Free $[\ce{Cu^{2+}}]$ and Intermediate $[\ce{Cu(NH3)3^{2+}}]$ in Excess Ammonia`,
          promptTex: String.raw`$0.010\;\mathrm{mol}$ of $\ce{Cu(NO3)2}$ is dissolved in $1.00\;\mathrm{L}$ of $1.00\;\mathrm{M}$ $\ce{NH3(aq)}$ at $25^\circ\mathrm{C}$. Given overall $K_f([\ce{Cu(NH3)4}]^{2+}) = 5.0 \times 10^{12}$ and fourth stepwise constant $K_{f4} = 1.3 \times 10^2$, calculate equilibrium $[\ce{Cu^{2+}}]$ and $[\ce{Cu(NH3)3^{2+}}]$.`,
          stepsNote: String.raw`First convert $100\%$ of $\ce{Cu^{2+}}$ into $[\ce{Cu(NH3)4}]^{2+}$ (consuming $4 \times 0.010 = 0.040\;\mathrm{M}$ $\ce{NH3}$), then solve backward.`,
          solutionTex: String.raw`**Step 1 (Complete Formation):**
$$[\ce{Cu(NH3)4^{2+}}] \approx 0.010\;\mathrm{M}, \qquad [\ce{NH3}]_{\mathrm{eq}} \approx 1.00 - 4(0.010) = 0.96\;\mathrm{M}$$

**Step 2 (Trace Free $[\ce{Cu^{2+}}]$ via Overall $K_f$):**
$$[\ce{Cu^{2+}}] = \dfrac{[\ce{Cu(NH3)4^{2+}}]}{K_f[\ce{NH3}]^4} = \dfrac{0.010}{(5.0 \times 10^{12})(0.96)^4} = 2.4 \times 10^{-15}\;\mathrm{M}$$

**Step 3 (Intermediate $[\ce{Cu(NH3)3^{2+}}]$ via $K_{f4}$):**
$$[\ce{Cu(NH3)3^{2+}}] = \dfrac{[\ce{Cu(NH3)4^{2+}}]}{K_{f4}[\ce{NH3}]} = \dfrac{0.010}{(1.3 \times 10^2)(0.96)} = 8.0 \times 10^{-5}\;\mathrm{M}$$
Note that $[\ce{Cu(NH3)3^{2+}}]$ is ten orders of magnitude more abundant than bare $\ce{Cu^{2+}}$, yet still less than $1\%$ of total copper.`,
        },
        {
          id: 'chem-18-3-ex2',
          number: '18.3.2',
          title: String.raw`Dissolving $\ce{AgCl}$ and $\ce{AgI}$ in $\ce{NH3}$ vs. $\ce{AgBr}$ in Photographic Fixer ($\ce{S2O3^{2-}}$)`,
          promptTex: String.raw`Compute the molar solubility of (a) $\ce{AgCl}$ ($K_{\mathrm{sp}} = 1.8 \times 10^{-10}$) and (b) $\ce{AgI}$ ($K_{\mathrm{sp}} = 8.5 \times 10^{-17}$) in $1.00\;\mathrm{M}$ $\ce{NH3(aq)}$ ($K_f([\ce{Ag(NH3)2}]^+) = 1.6 \times 10^7$), and (c) $\ce{AgBr}$ ($K_{\mathrm{sp}} = 5.4 \times 10^{-13}$) in $0.50\;\mathrm{M}$ $\ce{Na2S2O3(aq)}$ ($K_f([\ce{Ag(S2O3)2}]^{3-}) = 2.9 \times 10^{13}$).`,
          stepsNote: String.raw`Each coupled equilibrium has stoichiometry $\ce{AgX(s) + 2 L <=> [AgL2] + X-}$, giving $K_{\mathrm{net}} = \dfrac{s^2}{(C_L - 2s)^2}$, which solves cleanly by taking the square root.`,
          solutionTex: String.raw`**(a) $\ce{AgCl}$ in $1.00\;\mathrm{M}$ $\ce{NH3}$:**
$$K_{\mathrm{net}} = (1.8 \times 10^{-10})(1.6 \times 10^7) = 2.88 \times 10^{-3} = \dfrac{s^2}{(1.00 - 2s)^2}$$
$$\dfrac{s}{1.00 - 2s} = \sqrt{2.88 \times 10^{-3}} = 0.0537 \implies s = \dfrac{0.0537}{1 + 2(0.0537)} = 0.0485\;\mathrm{M}$$
Solubility increases by **$3600$-fold** over pure water.

**(b) $\ce{AgI}$ in $1.00\;\mathrm{M}$ $\ce{NH3}$:**
$$K_{\mathrm{net}} = (8.5 \times 10^{-17})(1.6 \times 10^7) = 1.36 \times 10^{-9} \implies s \approx \sqrt{1.36 \times 10^{-9}} = 3.7 \times 10^{-5}\;\mathrm{M}$$
$\ce{AgI}$ remains practically insoluble in ammonia, enabling selective dissolution of $\ce{AgCl}$ away from $\ce{AgI}$.

**(c) $\ce{AgBr}$ in $0.50\;\mathrm{M}$ $\ce{Na2S2O3}$:**
$$K_{\mathrm{net}} = (5.4 \times 10^{-13})(2.9 \times 10^{13}) = 15.66 \implies \dfrac{s}{0.50 - 2s} = \sqrt{15.66} = 3.957$$
$$s = \dfrac{(0.50)(3.957)}{1 + 2(3.957)} = 0.222\;\mathrm{M}$$
Almost half the stoichiometric maximum ($0.25\;\mathrm{M}$) dissolves, explaining why thiosulfate rapidly clears unexposed $\ce{AgBr}$ film.`,
        },
        {
          id: 'chem-18-3-ex3',
          number: '18.3.3',
          title: String.raw`Minimum Ammonia Concentration Required to Prevent $\ce{AgCl}$ Precipitation`,
          promptTex: String.raw`What minimum initial concentration of $\ce{NH3}$ must be present in $1.00\;\mathrm{L}$ of solution containing $0.010\;\mathrm{M}$ $\ce{AgNO3}$ and $0.10\;\mathrm{M}$ $\ce{NaCl}$ to prevent $\ce{AgCl(s)}$ ($K_{\mathrm{sp}} = 1.8 \times 10^{-10}$, $K_f([\ce{Ag(NH3)2}]^+) = 1.6 \times 10^7$) from precipitating?`,
          stepsNote: String.raw`Find the maximum safe free $[\ce{Ag+}]$ from $K_{\mathrm{sp}}$, solve $K_f$ for equilibrium $[\ce{NH3}]_{\mathrm{eq}}$, and remember to add back the $2(0.010)\;\mathrm{M}$ bound inside $[\ce{Ag(NH3)2}]^+$.`,
          solutionTex: String.raw`**Maximum Free $[\ce{Ag+}]$ Before $\ce{AgCl}$ Precipitates:**
$$[\ce{Ag+}]_{\max} = \dfrac{K_{\mathrm{sp}}(\ce{AgCl})}{[\ce{Cl-}]} = \dfrac{1.8 \times 10^{-10}}{0.10} = 1.8 \times 10^{-9}\;\mathrm{M}$$

**Required Free Equilibrium $[\ce{NH3}]_{\mathrm{eq}}$ (with $[\ce{Ag(NH3)2+}] \approx 0.010\;\mathrm{M}$):**
$$[\ce{NH3}]_{\mathrm{eq}} = \sqrt{\dfrac{[\ce{Ag(NH3)2+}]}{K_f[\ce{Ag+}]_{\max}}} = \sqrt{\dfrac{0.010}{(1.6 \times 10^7)(1.8 \times 10^{-9})}} = \sqrt{0.3472} = 0.589\;\mathrm{M}$$

**Total Initial $[\ce{NH3}]_0$ Needed (Free + Complexed):**
$$[\ce{NH3}]_0 = [\ce{NH3}]_{\mathrm{eq}} + 2[\ce{Ag(NH3)2+}] = 0.589 + 2(0.010) = 0.61\;\mathrm{M}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-3-pp1',
          number: '18.3.1',
          title: String.raw`Overall $\beta_4$ and Dissociation Constant $K_d$ of $[\ce{Cd(NH3)4}]^{2+}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`The four stepwise formation constants for $[\ce{Cd(NH3)4}]^{2+}$ at $25^\circ\mathrm{C}$ are $K_{f1} = 4.0 \times 10^2$, $K_{f2} = 1.3 \times 10^2$, $K_{f3} = 25$, and $K_{f4} = 8.5$. Compute the overall formation constant $\beta_4$ and overall dissociation constant $K_d$.`,
          hintTex: String.raw`Multiply all four stepwise constants for $\beta_4$ and invert for $K_d$.`,
          solutionTex: String.raw`$$\beta_4 = K_{f1} K_{f2} K_{f3} K_{f4} = (4.0 \times 10^2)(1.3 \times 10^2)(25)(8.5) = 1.1 \times 10^7$$
$$K_d = \dfrac{1}{\beta_4} = 9.0 \times 10^{-8}$$`,
        },
        {
          id: 'chem-18-3-pp2',
          number: '18.3.2',
          title: String.raw`Dissolving $\ce{AgI}$ in Aqueous Potassium Cyanide ($\ce{KCN}$)`,
          difficulty: 'Standard',
          promptTex: String.raw`Although $\ce{AgI}$ ($K_{\mathrm{sp}} = 8.5 \times 10^{-17}$) will not dissolve in $\ce{NH3}$, it dissolves cleanly in $\ce{KCN}$ via $[\ce{Ag(CN)2}]^-$ ($K_f = 1.0 \times 10^{21}$). Calculate the molar solubility of $\ce{AgI}$ in $0.100\;\mathrm{M}$ $\ce{KCN(aq)}$.`,
          hintTex: String.raw`Compute $K_{\mathrm{net}} = K_{\mathrm{sp}} K_f = 8.5 \times 10^4$ and solve $\dfrac{s}{0.100 - 2s} = \sqrt{K_{\mathrm{net}}}$.`,
          solutionTex: String.raw`$$K_{\mathrm{net}} = (8.5 \times 10^{-17})(1.0 \times 10^{21}) = 8.5 \times 10^4 \implies \dfrac{s}{0.100 - 2s} = \sqrt{8.5 \times 10^4} = 291.5$$
$$s = \dfrac{(0.100)(291.5)}{1 + 2(291.5)} = 0.0499\;\mathrm{M}$$
Cyanide binds $\ce{Ag+}$ so tightly that dissolution proceeds to $99.8\%$ of the $0.0500\;\mathrm{M}$ stoichiometric limit ($2\;\mathrm{mol}\;\ce{CN-}$ per $\mathrm{mol}\;\ce{AgI}$).`,
        },
        {
          id: 'chem-18-3-pp3',
          number: '18.3.3',
          title: String.raw`Deriving the Complex-Ion Fraction Distribution ($\alpha_j$) and Average Ligand Number ($\bar{n}$)`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a metal ion $\ce{M}$ forming stepwise complexes $\ce{ML}, \ce{ML2}, \dots, \ce{ML_n}$ with cumulative formation constants $\beta_k = \dfrac{[\ce{ML_k}]}{[\ce{M}][\ce{L}]^k}$ ($\beta_0 \equiv 1$), define the binding polynomial $D([\ce{L}]) \equiv \sum_{k=0}^n \beta_k[\ce{L}]^k$. Derive the distribution fraction $\alpha_j = \dfrac{[\ce{ML_j}]}{C_M}$ and prove Bjerrum's formation-function identity for the average number of ligands bound per metal ion, $\bar{n} \equiv \dfrac{\sum_{k=1}^n k[\ce{ML_k}]}{C_M} = \dfrac{d\ln D}{d\ln[\ce{L}]}$.`,
          hintTex: String.raw`Write $C_M = [\ce{M}]D([\ce{L}])$ and apply $\dfrac{d\ln D}{d\ln[\ce{L}]} = \dfrac{[\ce{L}]}{D}\dfrac{dD}{d[\ce{L}]}$.`,
          solutionTex: String.raw`Total metal mass balance reads:
$$C_M = [\ce{M}] + \sum_{k=1}^n [\ce{ML_k}] = [\ce{M}]\sum_{k=0}^n \beta_k[\ce{L}]^k = [\ce{M}]\,D([\ce{L}])$$
Dividing $[\ce{ML_j}] = \beta_j[\ce{M}][\ce{L}]^j$ by $C_M$ yields the exact speciation fraction:
$$\alpha_j = \dfrac{[\ce{ML_j}]}{C_M} = \dfrac{\beta_j[\ce{L}]^j}{D([\ce{L}])} = \dfrac{\beta_j[\ce{L}]^j}{1 + \sum_{k=1}^n \beta_k[\ce{L}]^k}$$
Differentiating $D([\ce{L}])$ with respect to $[\ce{L}]$ gives $\dfrac{dD}{d[\ce{L}]} = \sum_{k=1}^n k \beta_k[\ce{L}]^{k-1}$. Therefore:
$$\dfrac{d\ln D}{d\ln[\ce{L}]} = \dfrac{[\ce{L}]}{D}\dfrac{dD}{d[\ce{L}]} = \dfrac{\sum_{k=1}^n k \beta_k[\ce{L}]^k}{D} = \sum_{k=1}^n k \alpha_k = \dfrac{\sum_{k=1}^n k[\ce{ML_k}]}{C_M} = \bar{n}$$
Bjerrum's identity connects experimental potentiometric $\bar{n}([\ce{L}])$ curves directly to all stepwise stability constants.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Cumulative Formation and Dissociation Constants',
          formulaTex: String.raw`\beta_n \equiv K_f = \prod_{i=1}^n K_{fi} = \dfrac{[\ce{ML_n}]}{[\ce{M}][\ce{L}]^n}, \qquad K_d = \dfrac{1}{\beta_n}`,
          conditionNote: String.raw`Use $K_d$ backward from $100\%$ formed complex whenever $K_f \gg 1$ and ligand is in excess.`,
        },
        {
          name: 'Complexation-Coupled Dissolution Constant',
          formulaTex: String.raw`K_{\mathrm{net}} = K_{\mathrm{sp}} \cdot K_f`,
          conditionNote: String.raw`For $\ce{MX(s) + n L <=> [ML_n] + X-}$; dissolution becomes substantial when $K_{\mathrm{net}} \gtrsim 10^{-3}$.`,
        },
        {
          name: 'Free Metal Speciation Fraction',
          formulaTex: String.raw`\alpha_0 = \dfrac{[\ce{M^{z+}}]}{C_M} = \dfrac{1}{1 + \sum_{k=1}^n \beta_k[\ce{L}]^k}`,
          conditionNote: String.raw`Essential when multiple intermediate complexes coexist or when computing conditional EDTA constants.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to subtract $n C_M$ (ligands bound inside $[\ce{ML_n}]$) from initial $C_L$ when calculating free $[\ce{L}]_{\mathrm{eq}}$.`,
        String.raw`Using $\dfrac{K_{\mathrm{sp}}}{K_f}$ instead of multiplying $K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$ for complex-assisted dissolution.`,
        String.raw`Solving a forward RICE table directly with $K_f = 10^{12}$ instead of pushing formation to $100\%$ first and solving backward.`,
      ],
    },
    {
      id: 'chem-18-4',
      chapterNumber: 18,
      sectionCode: '18.4',
      title: String.raw`$\mathrm{pH}$-Dependent Solubility, Polyprotic Anion Dissolution, and Amphoteric Hydroxides`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-3', 'chem-17-4', 'chem-18-3'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Track how polyprotic anion fractions $\alpha_{\ce{X}}(\mathrm{pH})$ drive steep increases in mineral solubility at low $\mathrm{pH}$.`,
        },
      ],
      learningObjectives: [
        String.raw`Predict quantitatively how solution $\mathrm{pH}$ controls the solubility of weak-acid salts ($\ce{CaF2}$, $\ce{CaCO3}$, $\ce{CaC2O4}$, $\ce{Ca5(PO4)3OH}$) using the coupled **$\alpha$-fraction solubility equation** $s = \left(\dfrac{K_{\mathrm{sp}}}{a^a b^b \alpha_{\ce{X}}^b}\right)^{1/(a+b)}$.`,
        String.raw`Contrast acid-sensitive basic-anion salts against **$\mathrm{pH}$-insensitive** strong-acid conjugate halides ($\ce{AgCl}$, $\ce{AgBr}$, $\ce{AgI}$) and explain why fluorapatite resists dental caries better than hydroxyapatite.`,
        String.raw`Derive and sketch the V-shaped **amphoteric hydroxide** solubility curve ($\log_{10} s$ vs. $\mathrm{pH}$) for $\ce{Al(OH)3}$ and $\ce{Zn(OH)2}$, locating the exact minimum-solubility $\mathrm{pH}_{\min}$.`,
      ],
      overviewTex: String.raw`Whenever a sparingly soluble salt contains an anion that is the conjugate base of a weak acid ($\ce{OH-}$, $\ce{F-}$, $\ce{CO3^{2-}}$, $\ce{C2O4^{2-}}$, $\ce{PO4^{3-}}$, $\ce{S^{2-}}$), lowering $\mathrm{pH}$ protonates the anion and pulls solid dissolution strongly forward via the speciation fraction $\alpha_{\ce{X}}(\mathrm{pH})$. Conversely, **amphoteric hydroxides** ($\ce{Al(OH)3}$, $\ce{Zn(OH)2}$, $\ce{Pb(OH)2}$, $\ce{Cr(OH)3}$) dissolve both in acid as free cations and in strong base as soluble hydroxo complexes, producing a distinctive V-shaped solubility minimum.`,
      lectureBlocks: [
        {
          id: 'chem-18-4-b1',
          heading: String.raw`1. Acid-Assisted Dissolution and the Coupled $\alpha$-Fraction Solubility Formula`,
          bodyTex: String.raw`When $\ce{M_aX_b(s)}$ dissolves in a solution buffered at fixed $\mathrm{pH}$, mass balance ties the total dissolved anion pool $C_X = b s$ to its unprotonated free-anion concentration $[\ce{X^{y-}}] = \alpha_{\ce{X}}(\mathrm{pH})\,C_X = \alpha_{\ce{X}}\,b s$:
$$K_{\mathrm{sp}} = [\ce{M^{z+}}]^a[\ce{X^{y-}}]^b = (a s)^a(\alpha_{\ce{X}}\,b s)^b = a^a b^b \alpha_{\ce{X}}^b\, s^{a+b}$$
Solving for molar solubility $s(\mathrm{pH})$ gives the universal **$\mathrm{pH}$-coupled solubility equation**:
$$s(\mathrm{pH}) = \left(\dfrac{K_{\mathrm{sp}}}{a^a b^b\,\alpha_{\ce{X}}(\mathrm{pH})^b}\right)^{\dfrac{1}{a+b}} = \dfrac{s_{\mathrm{ideal}}}{\alpha_{\ce{X}}(\mathrm{pH})^{\dfrac{b}{a+b}}}$$
- **Monoprotic anion ($\ce{F-}$ in $\ce{CaF2}$):** $\alpha_{\ce{F-}} = \dfrac{K_a}{K_a + [\ce{H3O+}]}$. At $\mathrm{pH} \gg \mathrm{p}K_a$, $\alpha_{\ce{F-}} \to 1$ ($s \to s_{\mathrm{ideal}}$); at $\mathrm{pH} \ll \mathrm{p}K_a$, $\alpha_{\ce{F-}} \approx \dfrac{K_a}{[\ce{H3O+}]}$ and solubility rises steeply.
- **Net strong-acid dissolution constant:** Adding $\ce{CaF2(s) <=> Ca^{2+} + 2 F-}$ and $2\ce{F- + 2 H3O+ <=> 2 HF + 2 H2O}$ yields $K_{\mathrm{net}} = \dfrac{K_{\mathrm{sp}}(\ce{CaF2})}{K_a(\ce{HF})^2}$.
- **Acid-insensitive salts:** Anions of strong acids ($\ce{Cl-}$, $\ce{Br-}$, $\ce{I-}$, $\ce{NO3-}$, $\ce{ClO4-}$) have $\alpha_{\ce{X}} \equiv 1$ across all aqueous $\mathrm{pH}$, so $\ce{AgCl}$, $\ce{AgBr}$, and $\ce{AgI}$ do not dissolve in dilute $\ce{HNO3}$ (for $\ce{BaSO4}$, $\ce{HSO4-}$ has $\mathrm{p}K_{a2} = 1.99$, so solubility rises noticeably only below $\mathrm{pH} \approx 2$).`,
        },
        {
          id: 'chem-18-4-b2',
          heading: '2. Polyprotic Carbonates, Oxalates, Karst Caves, and Dental Enamel Chemistry',
          bodyTex: String.raw`For a $1:1$ salt of a **diprotic acid** ($\ce{CaCO3}$ or $\ce{CaC2O4}$), the free dianion fraction is $\alpha_2(\mathrm{pH}) = \dfrac{K_{a1} K_{a2}}{[\ce{H3O+}]^2 + K_{a1}[\ce{H3O+}] + K_{a1} K_{a2}}$, giving:
$$s(\mathrm{pH}) = \sqrt{\dfrac{K_{\mathrm{sp}}}{\alpha_2(\mathrm{pH})}} = \sqrt{K_{\mathrm{sp}}\left(1 + \dfrac{[\ce{H3O+}]}{K_{a2}} + \dfrac{[\ce{H3O+}]^2}{K_{a1} K_{a2}}\right)}$$
This single relation governs major geochemical and biomedical equilibria:
- **Limestone Caves and Stalactites:** Rainwater equilibrated with soil $\ce{CO2}$ drops to $\mathrm{pH} \approx 5\text{ to }6$, lowering $\alpha_2(\ce{CO3^{2-}})$ below $10^{-5}$ and dissolving solid limestone ($\ce{CaCO3(s) + CO2(aq) + H2O <=> Ca^{2+} + 2 HCO3-}$) to carve vast karst caverns; when groundwater drips into cave air and degasses $\ce{CO2}$, $\mathrm{pH}$ rises and $\ce{CaCO3}$ re-precipitates as stalactites.
- **Tooth Enamel and Fluoride:** Dental enamel is **hydroxyapatite** ($\ce{Ca5(PO4)3OH(s)}$), whose $\ce{OH-}$ and $\ce{PO4^{3-}}$ ions dissolve rapidly in lactic acid ($\mathrm{pH} < 5.5$) produced by oral bacteria. Topical $\ce{F-}$ replaces $\ce{OH-}$ to form **fluorapatite** ($\ce{Ca5(PO4)3F(s)}$), which has both a smaller $K_{\mathrm{sp}}$ and a much weaker conjugate base ($\ce{F-}$, $\mathrm{p}K_b = 10.83$ vs. strong base $\ce{OH-}$), pushing the demineralization threshold down to $\mathrm{pH} \approx 4.5$.`,
        },
        {
          id: 'chem-18-4-b3',
          heading: String.raw`3. Amphoteric Hydroxides and V-Shaped $\log_{10} s$ vs. $\mathrm{pH}$ Solubility Profiles`,
          bodyTex: String.raw`Metal hydroxides of intermediate electronegativity and charge density (**$\ce{Al(OH)3}$, $\ce{Zn(OH)2}$, $\ce{Pb(OH)2}$, $\ce{Cr(OH)3}$, $\ce{Sn(OH)2}$, $\ce{Be(OH)2}$**) are **amphoteric**: they dissolve at low $\mathrm{pH}$ as aquated cations and re-dissolve at high $\mathrm{pH}$ by coordinating extra $\ce{OH-}$ ligands to form soluble hydroxo anions:
$$\text{Acid branch:}\quad \ce{Zn(OH)2(s) + 2 H3O+(aq) <=> Zn^{2+}(aq) + 4 H2O(l)}, \qquad [\ce{Zn^{2+}}] = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^2}$$
$$\text{Base branch:}\quad \ce{Zn(OH)2(s) + 2 OH-(aq) <=> [Zn(OH)4]^{2-}(aq)}, \qquad [\ce{Zn(OH)4^{2-}}] = K_{\mathrm{sp}} K_f[\ce{OH-}]^2$$
Summing all dissolved metal species produces a steep **V-shaped** $\log_{10} s$ versus $\mathrm{pH}$ curve (slope $-2$ on the acidic branch, slope $+2$ on the alkaline branch for $\ce{Zn(OH)2}$, or $-3$ and $+1$ for $\ce{Al(OH)3} \to [\ce{Al(OH)4}]^-$):
$$s([\ce{OH-}]) \approx [\ce{Zn^{2+}}] + [\ce{Zn(OH)4^{2-}}] = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^2} + K_{\mathrm{sp}} K_f[\ce{OH-}]^2$$
By contrast, purely basic hydroxides ($\ce{Fe(OH)3}$, $\ce{Mg(OH)2}$, $\ce{Ni(OH)2}$) lack stable anionic hydroxo complexes and remain insoluble at high $\mathrm{pH}$, enabling industrial separation such as the **Bayer process** (leaching amphoteric $\ce{Al(OH)3}$ from bauxite in hot concentrated $\ce{NaOH}$ as $[\ce{Al(OH)4}]^-$ while leaving $\ce{Fe2O3}$ behind as red mud).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-4-ex1',
          number: '18.4.1',
          title: String.raw`Exact Solubility of $\ce{CaF2}$ Buffered at $\mathrm{pH} = 3.00$ vs. Pure Water`,
          promptTex: String.raw`Calculate the molar solubility of $\ce{CaF2}$ ($K_{\mathrm{sp}} = 3.9 \times 10^{-11}$, $K_a(\ce{HF}) = 6.8 \times 10^{-4}$) at $25^\circ\mathrm{C}$ (a) in neutral water ($\alpha_{\ce{F-}} \approx 1$) and (b) in a solution buffered at $\mathrm{pH} = 3.00$.`,
          stepsNote: String.raw`Evaluate $\alpha_{\ce{F-}} = \dfrac{K_a}{K_a + [\ce{H3O+}]}$ at $\mathrm{pH} = 3.00$, then plug into $K_{\mathrm{sp}} = 4 \alpha_{\ce{F-}}^2 s^3$.`,
          solutionTex: String.raw`**(a) Neutral Water ($\alpha_{\ce{F-}} \approx 1$):**
$$s_0 = \left(\dfrac{3.9 \times 10^{-11}}{4}\right)^{1/3} = 2.14 \times 10^{-4}\;\mathrm{M}$$

**(b) Buffered at $\mathrm{pH} = 3.00$ ($[\ce{H3O+}] = 1.0 \times 10^{-3}\;\mathrm{M}$):**
$$\alpha_{\ce{F-}} = \dfrac{6.8 \times 10^{-4}}{6.8 \times 10^{-4} + 1.0 \times 10^{-3}} = 0.4048$$
With $[\ce{Ca^{2+}}] = s$ and $[\ce{F-}] = \alpha_{\ce{F-}}(2s)$:
$$K_{\mathrm{sp}} = s(2\alpha_{\ce{F-}} s)^2 = 4\alpha_{\ce{F-}}^2 s^3 \implies s = \left(\dfrac{3.9 \times 10^{-11}}{4(0.4048)^2}\right)^{1/3} = 3.90 \times 10^{-4}\;\mathrm{M}$$
Lowering $\mathrm{pH}$ to $3.00$ nearly doubles ($1.83\times$) the solubility of $\ce{CaF2}$ by protonating $60\%$ of dissolved fluoride into $\ce{HF}$.`,
        },
        {
          id: 'chem-18-4-ex2',
          number: '18.4.2',
          title: String.raw`Diprotic $\mathrm{pH}$-Coupled Solubility of Limestone ($\ce{CaCO3}$) at $\mathrm{pH} = 6.00$ vs. $\mathrm{pH} = 9.00$`,
          promptTex: String.raw`Using $K_{\mathrm{sp}}(\ce{CaCO3}) = 3.36 \times 10^{-9}$ and carbonic acid constants $K_{a1} = 4.47 \times 10^{-7}$, $K_{a2} = 4.68 \times 10^{-11}$ (closed system at fixed buffered $\mathrm{pH}$), compute $\alpha_2(\ce{CO3^{2-}})$ and the molar solubility of $\ce{CaCO3}$ at (a) $\mathrm{pH} = 9.00$ and (b) $\mathrm{pH} = 6.00$.`,
          stepsNote: String.raw`Compute $\alpha_2 = \dfrac{K_{a1} K_{a2}}{[\ce{H3O+}]^2 + [\ce{H3O+}] K_{a1} + K_{a1} K_{a2}}$ and then $s = \sqrt{\dfrac{K_{\mathrm{sp}}}{\alpha_2}}$.`,
          solutionTex: String.raw`Here $K_{a1} K_{a2} = (4.47 \times 10^{-7})(4.68 \times 10^{-11}) = 2.092 \times 10^{-17}$.

**(a) Alkaline Water ($\mathrm{pH} = 9.00$, $[\ce{H3O+}] = 1.0 \times 10^{-9}\;\mathrm{M}$):**
$$\alpha_2 = \dfrac{2.092 \times 10^{-17}}{(1.0 \times 10^{-9})^2 + (1.0 \times 10^{-9})(4.47 \times 10^{-7}) + 2.092 \times 10^{-17}} = 4.46 \times 10^{-2}$$
$$s(9.00) = \sqrt{\dfrac{3.36 \times 10^{-9}}{4.46 \times 10^{-2}}} = 2.74 \times 10^{-4}\;\mathrm{M}$$

**(b) Mildly Acidic Groundwater ($\mathrm{pH} = 6.00$, $[\ce{H3O+}] = 1.0 \times 10^{-6}\;\mathrm{M}$):**
$$\alpha_2 = \dfrac{2.092 \times 10^{-17}}{(1.0 \times 10^{-6})^2 + (1.0 \times 10^{-6})(4.47 \times 10^{-7}) + 2.092 \times 10^{-17}} = 1.45 \times 10^{-5}$$
$$s(6.00) = \sqrt{\dfrac{3.36 \times 10^{-9}}{1.45 \times 10^{-5}}} = 1.53 \times 10^{-2}\;\mathrm{M}$$
Dropping $\mathrm{pH}$ from $9.00$ to $6.00$ boosts limestone solubility by **$56$-fold**.`,
        },
        {
          id: 'chem-18-4-ex3',
          number: '18.4.3',
          title: String.raw`V-Shaped Solubility Curve and Exact Minimum $\mathrm{pH}_{\min}$ of Amphoteric $\ce{Zn(OH)2}$`,
          promptTex: String.raw`Amphoteric zinc hydroxide has $K_{\mathrm{sp}}(\ce{Zn(OH)2}) = 3.0 \times 10^{-17}$ and complex formation constant $K_f([\ce{Zn(OH)4}]^{2-}) = 2.8 \times 10^{15}$ ($K_{s4} = K_{\mathrm{sp}} K_f = 0.084$). Modeling total solubility as $s([\ce{OH-}]) = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^2} + K_{\mathrm{sp}} K_f[\ce{OH-}]^2$, find (a) the $\mathrm{pH}_{\min}$ of minimum solubility and $s_{\min}$, and (b) the solubility at $\mathrm{pH} = 7.00$ and $\mathrm{pH} = 13.00$.`,
          stepsNote: String.raw`Differentiate $s([\ce{OH-}])$ with respect to $[\ce{OH-}]$ and set equal to zero to locate the exact valley of the V-curve.`,
          solutionTex: String.raw`**(a) Minimum-Solubility $\mathrm{pH}_{\min}$:**
Setting $\dfrac{ds}{d[\ce{OH-}]} = -\dfrac{2K_{\mathrm{sp}}}{[\ce{OH-}]^3} + 2K_{\mathrm{sp}} K_f[\ce{OH-}] = 0$:
$$[\ce{OH-}]_{\min}^4 = \dfrac{1}{K_f} \implies [\ce{OH-}]_{\min} = K_f^{-1/4} = (2.8 \times 10^{15})^{-1/4} = 1.38 \times 10^{-4}\;\mathrm{M}$$
$$\mathrm{pOH}_{\min} = 3.86 \implies \mathrm{pH}_{\min} = 10.14$$
At $\mathrm{pH}_{\min} = 10.14$, the two branches contribute equally, giving:
$$s_{\min} = 2\sqrt{K_{\mathrm{sp}}(K_{\mathrm{sp}} K_f)} = 2 K_{\mathrm{sp}}\sqrt{K_f} = 2(3.0 \times 10^{-17})\sqrt{2.8 \times 10^{15}} = 3.2 \times 10^{-9}\;\mathrm{M}$$

**(b) Acidic vs. Strongly Basic Branches:**
- At $\mathrm{pH} = 7.00$ ($[\ce{OH-}] = 1.0 \times 10^{-7}\;\mathrm{M}$): $s \approx \dfrac{3.0 \times 10^{-17}}{(1.0 \times 10^{-7})^2} = 3.0 \times 10^{-3}\;\mathrm{M}$ (acid branch dominates).
- At $\mathrm{pH} = 13.00$ ($[\ce{OH-}] = 0.10\;\mathrm{M}$): $s \approx (0.084)(0.10)^2 = 8.4 \times 10^{-4}\;\mathrm{M}$ (hydroxo-complex branch dominates).
Both $\mathrm{pH} = 7$ and $\mathrm{pH} = 13$ dissolve $\ce{Zn(OH)2}$ over $10^5\times$ more than at its $\mathrm{pH} = 10.14$ minimum.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-4-pp1',
          number: '18.4.1',
          title: String.raw`Buffered Solubility of Magnesium Hydroxide ($\ce{Mg(OH)2}$)`,
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the molar solubility of $\ce{Mg(OH)2}$ ($K_{\mathrm{sp}} = 5.6 \times 10^{-12}$) buffered at $\mathrm{pH} = 9.00$ and compare it with its solubility in pure water ($1.12 \times 10^{-4}\;\mathrm{M}$).`,
          hintTex: String.raw`At buffered $\mathrm{pH} = 9.00$, $[\ce{OH-}]$ is fixed at $1.0 \times 10^{-5}\;\mathrm{M}$.`,
          solutionTex: String.raw`$$s = [\ce{Mg^{2+}}] = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^2} = \dfrac{5.6 \times 10^{-12}}{(1.0 \times 10^{-5})^2} = 5.6 \times 10^{-2}\;\mathrm{M}$$
Buffering at $\mathrm{pH} = 9.00$ makes $\ce{Mg(OH)2}$ exactly $500\times$ more soluble than in unbuffered pure water (whose saturated $\mathrm{pH}$ is $10.35$).`,
        },
        {
          id: 'chem-18-4-pp2',
          number: '18.4.2',
          title: String.raw`Solubility of Calcium Oxalate Kidney Stones ($\ce{CaC2O4}$) at $\mathrm{pH} = 2.00$`,
          difficulty: 'Standard',
          promptTex: String.raw`Calcium oxalate ($\ce{CaC2O4}$, $K_{\mathrm{sp}} = 2.3 \times 10^{-9}$) is the primary component of kidney stones. Given oxalic acid constants $K_{a1} = 5.6 \times 10^{-2}$ and $K_{a2} = 5.4 \times 10^{-5}$, compute $\alpha_2(\ce{C2O4^{2-}})$ and the molar solubility of $\ce{CaC2O4}$ in gastric-strength acid at $\mathrm{pH} = 2.00$.`,
          hintTex: String.raw`Compute $\alpha_2 = \dfrac{K_{a1} K_{a2}}{[\ce{H3O+}]^2 + [\ce{H3O+}] K_{a1} + K_{a1} K_{a2}}$ at $[\ce{H3O+}] = 1.0 \times 10^{-2}\;\mathrm{M}$, then take $\sqrt{\dfrac{K_{\mathrm{sp}}}{\alpha_2}}$.`,
          solutionTex: String.raw`With $K_{a1} K_{a2} = 3.024 \times 10^{-6}$ and $[\ce{H3O+}] = 1.0 \times 10^{-2}\;\mathrm{M}$:
$$\alpha_2 = \dfrac{3.024 \times 10^{-6}}{(1.0 \times 10^{-2})^2 + (1.0 \times 10^{-2})(5.6 \times 10^{-2}) + 3.024 \times 10^{-6}} = 4.56 \times 10^{-3}$$
$$s(2.00) = \sqrt{\dfrac{2.3 \times 10^{-9}}{4.56 \times 10^{-3}}} = 7.10 \times 10^{-4}\;\mathrm{M}$$
Even at $\mathrm{pH} = 2.00$, solubility rises $15\times$ above neutral water ($4.8 \times 10^{-5}\;\mathrm{M}$), yet remains low enough in urinary $\mathrm{pH}\;5\text{ to }7$ that stones do not readily re-dissolve.`,
        },
        {
          id: 'chem-18-4-pp3',
          number: '18.4.3',
          title: String.raw`Deriving the General Minimum-Solubility $\mathrm{pH}_{\min}$ for an Asymmetric Amphoteric Hydroxide`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider an amphoteric trivalent hydroxide $\ce{M(OH)3(s)}$ (such as $\ce{Al(OH)3}$) whose total solubility is dominated by its free cation ($[\ce{M^{3+}}] = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^3}$) on the acid side and its tetrahydroxo anion ($[\ce{M(OH)4-}] = K_{\mathrm{sp}} K_f[\ce{OH-}]$) on the base side. Differentiate $s([\ce{OH-}])$ to derive the exact $[\ce{OH-}]_{\min}$ and $\mathrm{pH}_{\min}$, and prove that at the solubility minimum, the ratio of anionic complex to free cation is **not** $1:1$ but exactly $3:1$.`,
          hintTex: String.raw`Differentiate $s(u) = K_{\mathrm{sp}} u^{-3} + K_{\mathrm{sp}} K_f u$ with respect to $u \equiv [\ce{OH-}]$ and compare the two terms at $u = u_{\min}$.`,
          solutionTex: String.raw`Letting $u \equiv [\ce{OH-}]$, total solubility is $s(u) = K_{\mathrm{sp}} u^{-3} + K_{\mathrm{sp}} K_f u$. Setting the derivative to zero:
$$\dfrac{ds}{du} = -3 K_{\mathrm{sp}} u^{-4} + K_{\mathrm{sp}} K_f = 0 \implies u_{\min}^4 = \dfrac{3}{K_f} \implies [\ce{OH-}]_{\min} = \left(\dfrac{3}{K_f}\right)^{1/4}$$
$$\mathrm{pH}_{\min} = \mathrm{p}K_w + \dfrac{1}{4}\log_{10}\!\left(\dfrac{3}{K_f}\right) = 14.00 + \dfrac{1}{4}\log_{10} 3 - \dfrac{1}{4}\log_{10} K_f$$
Evaluating the ratio of the two branches at $u_{\min}^4 = \dfrac{3}{K_f}$:
$$\dfrac{[\ce{M(OH)4-}]}{[\ce{M^{3+}}]} = \dfrac{K_{\mathrm{sp}} K_f u_{\min}}{K_{\mathrm{sp}} u_{\min}^{-3}} = K_f u_{\min}^4 = 3$$
Because the acid branch descends three times more steeply (slope $-3$) than the base branch rises (slope $+1$), minimum total solubility occurs where the base-branch concentration is exactly $3\times$ the acid-branch concentration.`,
        },
      ],
      formulaSheet: [
        {
          name: 'General $\\mathrm{pH}$-Coupled Solubility Equation',
          formulaTex: String.raw`s(\mathrm{pH}) = \left(\dfrac{K_{\mathrm{sp}}}{a^a b^b\,\alpha_{\ce{X}}(\mathrm{pH})^b}\right)^{\dfrac{1}{a+b}}`,
          conditionNote: String.raw`Valid for any salt $\ce{M_aX_b}$ at fixed buffered $\mathrm{pH}$ using free-anion fraction $\alpha_{\ce{X}}(\mathrm{pH})$.`,
        },
        {
          name: 'Diprotic Salt Solubility Profile',
          formulaTex: String.raw`s(\mathrm{pH}) = \sqrt{K_{\mathrm{sp}}\left(1 + \dfrac{[\ce{H3O+}]}{K_{a2}} + \dfrac{[\ce{H3O+}]^2}{K_{a1} K_{a2}}\right)}`,
          conditionNote: String.raw`Applies directly to $1:1$ carbonates ($\ce{CaCO3}$) and oxalates ($\ce{CaC2O4}$).`,
        },
        {
          name: 'Amphoteric Hydroxide Two-Branch Model',
          formulaTex: String.raw`s([\ce{OH-}]) = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^n} + K_{\mathrm{sp}} K_f[\ce{OH-}]^m`,
          conditionNote: String.raw`Generates V-shaped solubility curves with minimum at $[\ce{OH-}]_{\min} = \left(\dfrac{n}{m K_f}\right)^{1/(n+m)}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming every insoluble salt dissolves in strong acid; halides of strong acids ($\ce{AgCl}$, $\ce{AgBr}$, $\ce{AgI}$) have $\alpha_{\ce{X}} = 1$ and remain $\mathrm{pH}$-insensitive.`,
        String.raw`Forgetting to square $\alpha_{\ce{F-}}$ when computing $s$ for a $1:2$ salt like $\ce{CaF2}$ ($K_{\mathrm{sp}} = 4\alpha_{\ce{F-}}^2 s^3$).`,
        String.raw`Assuming amphoteric hydroxides reach minimum solubility at $\mathrm{pH} = 7.00$; $\mathrm{pH}_{\min}$ is set strictly by $K_f$ (e.g., $\mathrm{pH}_{\min} \approx 10.1$ for $\ce{Zn(OH)2}$).`,
      ],
    },
    {
      id: 'chem-18-5',
      chapterNumber: 18,
      sectionCode: '18.5',
      title: String.raw`Chelation Thermodynamics, EDTA Complexometric Equilibria, and Conditional Constants ($K_f'$)`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-4', 'chem-17-4', 'chem-18-3'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Inspect how EDTA's fully deprotonated $\alpha_{\ce{Y^{4-}}}(\mathrm{pH})$ fraction rises steeply across $\mathrm{pH}\;6\text{ to }10$.`,
        },
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: String.raw`Compare sigmoidal equivalence breaks across complexometric and acid-base titrations.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain the **chelate effect** thermodynamically ($\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$), showing why replacing monodentate ligands with polydentate chelators yields large translational entropy gains ($\Delta S^\circ \gg 0$).`,
        String.raw`Compute **conditional formation constants** $K_f' = \alpha_{\ce{Y^{4-}}} K_f$ and double-conditional constants $K_f'' = \alpha_{\ce{M}}\alpha_{\ce{Y^{4-}}} K_f$ for hexadentate **EDTA** ($\ce{H4Y}$) across $\mathrm{pH}$ and auxiliary buffers.`,
        String.raw`Construct complete **$\mathrm{pM}$ complexometric titration curves**, select metallochromic indicators (Eriochrome Black T, Calmagite) and masking agents, and calculate total water hardness in $\mathrm{ppm}$ $\ce{CaCO3}$.`,
      ],
      overviewTex: String.raw`Polydentate ligands (**chelating agents**) such as ethylenediamine and hexadentate **EDTA** bind metal ions orders of magnitude more tightly than chemically similar monodentate ligands through the **chelate effect**, driven overwhelmingly by translational entropy. Because EDTA is a tetraprotic acid ($\ce{H4Y}$), its effective binding affinity is tunable over ten orders of magnitude by solution $\mathrm{pH}$ via the **conditional formation constant** $K_f' = \alpha_{\ce{Y^{4-}}} K_f$, making EDTA the premier analytical reagent for metal titrations, water-hardness testing, and clinical heavy-metal chelation therapy.`,
      lectureBlocks: [
        {
          id: 'chem-18-5-b1',
          heading: '1. The Chelate Effect: Translational Entropy and Polydentate Stability',
          bodyTex: String.raw`When a bidentate ligand such as ethylenediamine ($\text{en} = \ce{H2NCH2CH2NH2}$) replaces six monodentate $\ce{NH3}$ ligands on $[\ce{Ni(NH3)6}]^{2+}$:
$$[\ce{Ni(NH3)6}]^{2+}(\mathrm{aq}) + 3\,\text{en}(\mathrm{aq}) \rightleftharpoons [\ce{Ni(en)3}]^{2+}(\mathrm{aq}) + 6\,\ce{NH3}(\mathrm{aq})$$
Both complexes contain six nearly identical $\ce{Ni-N}$ bonds ($\Delta H^\circ$ is modest), yet the reaction proceeds overwhelmingly forward ($K \approx 10^9$). Why? Count the **independent solute particles**: $4$ reactant molecules produce $7$ product molecules ($\Delta n_{\mathrm{solute}} = +3$). Releasing six independent molecules from three chelators creates a large gain in **translational entropy** ($\Delta S^\circ \gg 0$, so $-T\Delta S^\circ \ll 0$). Five- and six-membered chelate rings minimize ring strain and maximize this **chelate effect**, reaching an extreme with hexadentate **ethylenediaminetetraacetate** ($\ce{Y^{4-}}$ from $\ce{H4Y}$), which wraps all six octahedral coordination sites of a metal cation in a single $1:1$ stoichiometry regardless of metal charge:
$$\ce{M^{n+}(aq) + Y^{4-}(aq) <=> MY^{(n-4)}(aq)}, \qquad K_f = \dfrac{[\ce{MY^{(n-4)}}]}{[\ce{M^{n+}}][\ce{Y^{4-}}]}$$`,
        },
        {
          id: 'chem-18-5-b2',
          heading: String.raw`2. EDTA Polyprotic Speciation ($\alpha_{\ce{Y^{4-}}}$) and Conditional Formation Constants ($K_f'$)`,
          bodyTex: String.raw`Because only fully deprotonated $\ce{Y^{4-}}$ binds strongly, protons compete directly with metal ions for EDTA. Using the four stepwise dissociation constants of $\ce{H4Y}$ ($\mathrm{p}K_{a1} = 2.00$, $\mathrm{p}K_{a2} = 2.67$, $\mathrm{p}K_{a3} = 6.16$, $\mathrm{p}K_{a4} = 10.26$), the fraction of uncomplexed EDTA present as $\ce{Y^{4-}}$ is:
$$\alpha_{\ce{Y^{4-}}}(\mathrm{pH}) = \dfrac{[\ce{Y^{4-}}]}{C_{\mathrm{EDTA}}} = \dfrac{K_{a1} K_{a2} K_{a3} K_{a4}}{[\ce{H+}]^4 + [\ce{H+}]^3 K_{a1} + [\ce{H+}]^2 K_{a1} K_{a2} + [\ce{H+}] K_{a1} K_{a2} K_{a3} + K_{a1} K_{a2} K_{a3} K_{a4}}$$
Substituting $[\ce{Y^{4-}}] = \alpha_{\ce{Y^{4-}}} C_{\mathrm{EDTA}}$ into $K_f$ defines the **conditional formation constant** $K_f'$ at fixed buffered $\mathrm{pH}$:
$$K_f' \equiv \alpha_{\ce{Y^{4-}}} K_f = \dfrac{[\ce{MY^{(n-4)}}]}{[\ce{M^{n+}}]\,C_{\mathrm{EDTA}}}$$

$$\begin{array}{lcccc}
\hline
\mathrm{pH} & 4.00 & 6.00 & 8.00 & 10.00 \\
\hline
\alpha_{\ce{Y^{4-}}} & 3.6 \times 10^{-9} & 2.2 \times 10^{-5} & 5.4 \times 10^{-3} & 0.355 \\
\hline
\end{array}$$

A quantitative EDTA titration requires **$C_M K_f' \ge 10^6$** (sharp $\mathrm{pM}$ equivalence break). Consequently, very tightly bound ions like $\ce{Fe^{3+}}$ ($K_f = 1.3 \times 10^{25}$) can be titrated selectively at $\mathrm{pH} = 2$ without interference from $\ce{Ca^{2+}}$ or $\ce{Mg^{2+}}$, whereas $\ce{Ca^{2+}}$ ($K_f = 5.0 \times 10^{10}$) and $\ce{Mg^{2+}}$ ($K_f = 6.2 \times 10^8$) require buffering at $\mathrm{pH} = 10.00$.`,
        },
        {
          id: 'chem-18-5-b3',
          heading: String.raw`3. $\mathrm{pM}$ Titration Curves, Auxiliary Complexation ($\alpha_{\ce{M}}$), and Metallochromic Indicators`,
          bodyTex: String.raw`Titrating $V_M$ of metal ion ($C_M$) with EDTA ($C_Y$, equivalence volume $V_{\mathrm{eq}} = \dfrac{C_M V_M}{C_Y}$) traces a sharp S-curve in $\mathrm{pM} \equiv -\log_{10}[\ce{M^{n+}}]$ across three regimes:
- **Pre-equivalence ($V_Y < V_{\mathrm{eq}}$):** Excess uncomplexed metal gives $[\ce{M^{n+}}] = \dfrac{C_M V_M - C_Y V_Y}{V_M + V_Y}$.
- **Equivalence ($V_Y = V_{\mathrm{eq}}$):** Dissociation of $[\ce{MY}]_{\mathrm{eq}} = \dfrac{C_M V_M}{V_M + V_{\mathrm{eq}}}$ sets $[\ce{M^{n+}}]_{\mathrm{eq}} = \sqrt{\dfrac{[\ce{MY}]_{\mathrm{eq}}}{K_f'}}$.
- **Post-equivalence ($V_Y > V_{\mathrm{eq}}$):** Excess EDTA suppresses dissociation to $[\ce{M^{n+}}] = \dfrac{[\ce{MY}]}{K_f'\,C_{\mathrm{EDTA,ex}}} = \dfrac{V_{\mathrm{eq}}}{K_f'(V_Y - V_{\mathrm{eq}})}$.

When a buffer ligand (such as $\ce{NH3}$ in a $\mathrm{pH} = 10$ buffer) also binds $\ce{M^{n+}}$ to prevent hydroxide precipitation (**auxiliary complexing agent**), multiply $K_f'$ by the free-metal fraction $\alpha_{\ce{M}}$ to obtain the **double-conditional constant**:
$$K_f'' = \alpha_{\ce{M}}\,\alpha_{\ce{Y^{4-}}}\,K_f$$
Visual endpoints use **metallochromic indicators** (like **Eriochrome Black T**, wine-red when bound to $\ce{Mg^{2+}}$, sky-blue when free at $\mathrm{pH} = 10$). The indicator must bind the metal **less tightly than EDTA** ($K_{f,\mathrm{MIn}}' \ll K_{f,\mathrm{MY}}'$) so EDTA strips the metal cleanly from the indicator at $V_{\mathrm{eq}}$; if a trace ion like $\ce{Fe^{3+}}$ or $\ce{Cu^{2+}}$ binds the indicator irreversibly (**indicator blocking**), a **masking agent** (such as $\ce{CN-}$ or $\ce{F-}$) is added to sequester the interferent selectively.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-5-ex1',
          number: '18.5.1',
          title: String.raw`Thermodynamic Deconstruction of the Chelate Effect: $[\ce{Ni(NH3)6}]^{2+}$ vs. $[\ce{Ni(en)3}]^{2+}$`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, substituting aqueous $\ce{H2O}$ on $[\ce{Ni(H2O)6}]^{2+}$ gives: (i) with $6\,\ce{NH3}$: $\Delta H^\circ = -100.4\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta S^\circ = -171\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$; (ii) with $3\,\text{en}$: $\Delta H^\circ = -117.2\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta S^\circ = -54\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Compute $\Delta G^\circ$ and $\log_{10}\beta$ for both complexes, and decompose the net chelation advantage $\Delta\Delta G^\circ$ into enthalpic ($\Delta\Delta H^\circ$) and entropic ($-T\Delta\Delta S^\circ$) contributions.`,
          stepsNote: String.raw`Convert $\Delta S^\circ$ to $\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$ before evaluating $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ and $\log_{10}\beta = -\dfrac{\Delta G^\circ}{2.3026\,RT}$.`,
          solutionTex: String.raw`**(i) Monodentate $[\ce{Ni(NH3)6}]^{2+}$:**
$$\Delta G^\circ_1 = -100.4 - (298.15)(-0.171) = -49.4\;\mathrm{kJ\cdot mol^{-1}} \implies \log_{10}\beta_6 = \dfrac{49{,}400}{(2.3026)(8.3145)(298.15)} = 8.66$$

**(ii) Chelated $[\ce{Ni(en)3}]^{2+}$:**
$$\Delta G^\circ_2 = -117.2 - (298.15)(-0.054) = -101.1\;\mathrm{kJ\cdot mol^{-1}} \implies \log_{10}\beta_3 = \dfrac{101{,}100}{(2.3026)(8.3145)(298.15)} = 17.71$$

**Net Chelate Stabilization ($\text{en}$ vs. $\ce{NH3}$):**
$$\Delta\Delta G^\circ = -101.1 - (-49.4) = -51.7\;\mathrm{kJ\cdot mol^{-1}} \qquad (\text{over }10^9\times\text{ larger }\beta)$$
$$\Delta\Delta H^\circ = -16.8\;\mathrm{kJ\cdot mol^{-1}}\;\;(32\%), \qquad -T\Delta\Delta S^\circ = -(298.15)(+0.117) = -34.9\;\mathrm{kJ\cdot mol^{-1}}\;\;(68\%)$$
More than two-thirds of the $10^9$-fold stability advantage arises directly from the translational entropy gain of freeing six $\ce{NH3}$ molecules per three $\text{en}$ ligands.`,
        },
        {
          id: 'chem-18-5-ex2',
          number: '18.5.2',
          title: String.raw`Complete $\mathrm{pCa}$ Titration Curve of $\ce{Ca^{2+}}$ with EDTA at $\mathrm{pH} = 10.00$`,
          promptTex: String.raw`$50.00\;\mathrm{mL}$ of $0.0100\;\mathrm{M}$ $\ce{Ca^{2+}}$ buffered at $\mathrm{pH} = 10.00$ ($\alpha_{\ce{Y^{4-}}} = 0.355$) is titrated with $0.0100\;\mathrm{M}$ EDTA ($K_f(\ce{CaY^{2-}}) = 5.0 \times 10^{10}$). Calculate $K_f'$ and $\mathrm{pCa}$ at (a) $V_Y = 25.00\;\mathrm{mL}$, (b) $V_Y = 50.00\;\mathrm{mL}$ (equivalence), and (c) $V_Y = 55.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`First evaluate $K_f' = \alpha_{\ce{Y^{4-}}} K_f$; here $V_{\mathrm{eq}} = 50.00\;\mathrm{mL}$.`,
          solutionTex: String.raw`**Conditional Formation Constant at $\mathrm{pH} = 10.00$:**
$$K_f' = (0.355)(5.0 \times 10^{10}) = 1.77 \times 10^{10}$$

**(a) Half-Equivalence ($V_Y = 25.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 75.00\;\mathrm{mL}$):**
$$[\ce{Ca^{2+}}] = \dfrac{(0.0100)(50.00 - 25.00)}{75.00} = 3.33 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pCa} = 2.48$$

**(b) Equivalence Point ($V_Y = 50.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 100.0\;\mathrm{mL}$):**
$[\ce{CaY^{2-}}]_{\mathrm{eq}} = \dfrac{(0.0100)(50.00)}{100.0} = 5.00 \times 10^{-3}\;\mathrm{M}$:
$$[\ce{Ca^{2+}}]_{\mathrm{eq}} = \sqrt{\dfrac{5.00 \times 10^{-3}}{1.77 \times 10^{10}}} = 5.31 \times 10^{-7}\;\mathrm{M} \implies \mathrm{pCa}_{\mathrm{eq}} = 6.27$$

**(c) Post-Equivalence ($V_Y = 55.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 105.0\;\mathrm{mL}$):**
$$[\ce{Ca^{2+}}] = \dfrac{50.00}{(1.77 \times 10^{10})(55.00 - 50.00)} = 5.64 \times 10^{-10}\;\mathrm{M} \implies \mathrm{pCa} = 9.25$$`,
        },
        {
          id: 'chem-18-5-ex3',
          number: '18.5.3',
          title: String.raw`Double-Conditional Constant $K_f''$ for $\ce{Zn^{2+}}$-EDTA in an Ammonia Buffer`,
          promptTex: String.raw`During an EDTA titration of $\ce{Zn^{2+}}$ ($K_f(\ce{ZnY^{2-}}) = 3.2 \times 10^{16}$) in a $\mathrm{pH} = 10.00$ ammonia buffer ($\alpha_{\ce{Y^{4-}}} = 0.355$), free $[\ce{NH3}]$ is maintained at $0.100\;\mathrm{M}$ to keep $\ce{Zn(OH)2}$ dissolved. Given $\ce{Zn^{2+}}$-$\ce{NH3}$ cumulative constants $\beta_1 = 1.5 \times 10^2$, $\beta_2 = 2.7 \times 10^4$, $\beta_3 = 6.8 \times 10^6$, and $\beta_4 = 7.8 \times 10^8$, calculate $\alpha_{\ce{Zn^{2+}}}$ and the effective double-conditional constant $K_f''$.`,
          stepsNote: String.raw`Evaluate the binding polynomial $D = 1 + \sum_{k=1}^4 \beta_k[\ce{NH3}]^k$, invert for $\alpha_{\ce{Zn^{2+}}}$, and multiply by $\alpha_{\ce{Y^{4-}}} K_f$.`,
          solutionTex: String.raw`**Free Zinc Fraction $\alpha_{\ce{Zn^{2+}}}$ at $[\ce{NH3}] = 0.100\;\mathrm{M}$:**
$$D = 1 + (1.5 \times 10^2)(0.100) + (2.7 \times 10^4)(0.100)^2 + (6.8 \times 10^6)(0.100)^3 + (7.8 \times 10^8)(0.100)^4$$
$$D = 1 + 15 + 270 + 6{,}800 + 78{,}000 = 8.51 \times 10^4 \implies \alpha_{\ce{Zn^{2+}}} = \dfrac{1}{8.51 \times 10^4} = 1.18 \times 10^{-5}$$

**Double-Conditional Formation Constant:**
$$K_f'' = \alpha_{\ce{Zn^{2+}}}\,\alpha_{\ce{Y^{4-}}}\,K_f = (1.18 \times 10^{-5})(0.355)(3.2 \times 10^{16}) = 1.3 \times 10^{11}$$
Even though ammonia ties up $99.999\%$ of free $\ce{Zn^{2+}}$, $K_f'' = 1.3 \times 10^{11}$ still easily satisfies $C_M K_f'' \gg 10^6$ for a razor-sharp EDTA endpoint.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-5-pp1',
          number: '18.5.1',
          title: String.raw`Feasibility of Titrating $\ce{Mg^{2+}}$ with EDTA at $\mathrm{pH} = 7.00$ vs. $\mathrm{pH} = 10.00$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Magnesium forms $\ce{MgY^{2-}}$ with $K_f = 6.2 \times 10^8$. Using $\alpha_{\ce{Y^{4-}}}(7.00) = 4.8 \times 10^{-4}$ and $\alpha_{\ce{Y^{4-}}}(10.00) = 0.355$, compute $K_f'$ at both $\mathrm{pH}$ values and determine whether a $0.010\;\mathrm{M}$ $\ce{Mg^{2+}}$ sample satisfies the quantitative titration threshold $C_M K_f' \ge 10^6$.`,
          hintTex: String.raw`Multiply $K_f$ by $\alpha_{\ce{Y^{4-}}}$ at each $\mathrm{pH}$ and then check $C_M K_f'$.`,
          solutionTex: String.raw`- **At $\mathrm{pH} = 7.00$:** $K_f' = (4.8 \times 10^{-4})(6.2 \times 10^8) = 3.0 \times 10^5 \implies C_M K_f' = 3.0 \times 10^3 \ll 10^6$ (**too shallow**).
- **At $\mathrm{pH} = 10.00$:** $K_f' = (0.355)(6.2 \times 10^8) = 2.2 \times 10^8 \implies C_M K_f' = 2.2 \times 10^6 \ge 10^6$ (**sharp, quantitative endpoint**).`,
        },
        {
          id: 'chem-18-5-pp2',
          number: '18.5.2',
          title: String.raw`Determining Total Municipal Water Hardness in $\mathrm{ppm}$ $\ce{CaCO3}$`,
          difficulty: 'Standard',
          promptTex: String.raw`A $100.0\;\mathrm{mL}$ tap-water sample buffered at $\mathrm{pH} = 10.0$ with Eriochrome Black T requires $18.40\;\mathrm{mL}$ of $0.0125\;\mathrm{M}$ EDTA to switch from wine-red to pure blue. Express total water hardness ($\ce{Ca^{2+}} + \ce{Mg^{2+}}$) as $\mathrm{ppm}$ ($\mathrm{mg\cdot L^{-1}}$) of equivalent $\ce{CaCO3}$ ($M = 100.09\;\mathrm{g\cdot mol^{-1}}$).`,
          hintTex: String.raw`EDTA reacts strictly $1:1$ with every divalent metal ion; convert total moles per liter to milligrams of $\ce{CaCO3}$ per liter.`,
          solutionTex: String.raw`$$n_{\mathrm{M^{2+}}} = n_{\mathrm{EDTA}} = (0.01840\;\mathrm{L})(0.0125\;\mathrm{mol\cdot L^{-1}}) = 2.30 \times 10^{-4}\;\mathrm{mol}$$
$$C_{\mathrm{hard}} = \dfrac{2.30 \times 10^{-4}\;\mathrm{mol}}{0.1000\;\mathrm{L}} = 2.30 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}}$$
$$\text{Hardness} = (2.30 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}})(100.09\;\mathrm{g\cdot mol^{-1}})(10^3\;\mathrm{mg\cdot g^{-1}}) = 230.2\;\mathrm{ppm}\;\ce{CaCO3}$$
Because hardness exceeds $180\;\mathrm{ppm}$, the water is classified as **very hard**.`,
        },
        {
          id: 'chem-18-5-pp3',
          number: '18.5.3',
          title: String.raw`Deriving the EDTA Equivalence-Point $\mathrm{pM}$ Jump and Feasibility Threshold $C_M K_f' \ge 10^6$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a $1:1$ complexometric titration of $C_M\;\mathrm{M}$ metal ion with equimolar EDTA ($C_Y = C_M$) at conditional constant $K_f'$, derive exact expressions for $\mathrm{pM}$ at $0.1\%$ before equivalence ($V_Y = 0.999\,V_{\mathrm{eq}}$) and $0.1\%$ past equivalence ($V_Y = 1.001\,V_{\mathrm{eq}}$), and show that achieving an equivalence jump of $\Delta\mathrm{pM} \ge 2.0$ across $\pm 0.1\%$ of $V_{\mathrm{eq}}$ requires $C_M K_f' \ge 2 \times 10^8$ (or $\Delta\mathrm{pM} \ge 2.0$ across $\pm 1\%$ requires $C_M K_f' \ge 2 \times 10^6$).`,
          hintTex: String.raw`Near $V_{\mathrm{eq}}$, total volume is $2 V_{\mathrm{eq}}$; evaluate $[\ce{M}]_{\mathrm{pre}} = \dfrac{0.001\,C_M}{2}$ and $[\ce{M}]_{\mathrm{post}} = \dfrac{1}{0.001\,K_f'}$.`,
          solutionTex: String.raw`At $V_Y = (1 - \delta)V_{\mathrm{eq}}$ (fractional shortfall $\delta \ll 1$, total volume $\approx 2 V_{\mathrm{eq}}$), excess metal is:
$$[\ce{M}]_{\mathrm{pre}} = \dfrac{\delta C_M V_{\mathrm{eq}}}{2 V_{\mathrm{eq}}} = \dfrac{\delta C_M}{2}$$
At $V_Y = (1 + \delta)V_{\mathrm{eq}}$, excess EDTA is $C_{\mathrm{EDTA,ex}} = \dfrac{\delta C_M}{2}$ while $[\ce{MY}] \approx \dfrac{C_M}{2}$, giving:
$$[\ce{M}]_{\mathrm{post}} = \dfrac{[\ce{MY}]}{K_f'\,C_{\mathrm{EDTA,ex}}} = \dfrac{1}{\delta K_f'}$$
Taking the ratio gives the exact $\mathrm{pM}$ jump across $\pm \delta$ around $V_{\mathrm{eq}}$:
$$\Delta\mathrm{pM} = \log_{10}\!\left(\dfrac{[\ce{M}]_{\mathrm{pre}}}{[\ce{M}]_{\mathrm{post}}}\right) = \log_{10}\!\left(\dfrac{\delta^2 C_M K_f'}{2}\right)$$
Requiring a sharp $\Delta\mathrm{pM} \ge 2.0$ ($\dfrac{\delta^2 C_M K_f'}{2} \ge 10^2$) yields $C_M K_f' \ge \dfrac{200}{\delta^2}$: for $\delta = 0.01$ ($\pm 1\%$), $C_M K_f' \ge 2 \times 10^6$; for $\delta = 0.001$ ($\pm 0.1\%$), $C_M K_f' \ge 2 \times 10^8$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Conditional EDTA Formation Constant',
          formulaTex: String.raw`K_f' = \alpha_{\ce{Y^{4-}}}(\mathrm{pH})\,K_f, \qquad K_f'' = \alpha_{\ce{M}}\,\alpha_{\ce{Y^{4-}}}\,K_f`,
          conditionNote: String.raw`Include $\alpha_{\ce{M}}$ whenever an auxiliary buffer ligand ($\ce{NH3}$, tartrate) competes for $\ce{M^{n+}}$.`,
        },
        {
          name: 'EDTA Equivalence-Point Free Metal',
          formulaTex: String.raw`[\ce{M^{n+}}]_{\mathrm{eq}} = \sqrt{\dfrac{[\ce{MY}]_{\mathrm{eq}}}{K_f'}}`,
          conditionNote: String.raw`Requires $C_M K_f' \ge 10^6$ for a sharp visual or potentiometric $\mathrm{pM}$ break.`,
        },
        {
          name: 'Chelate Effect Free-Energy Decomposition',
          formulaTex: String.raw`\Delta\Delta G^\circ = \Delta\Delta H^\circ - T\Delta\Delta S^\circ \qquad (\Delta\Delta S^\circ \gg 0)`,
          conditionNote: String.raw`Increased independent product particle count drives translational entropy gain.`,
        },
      ],
      commonMistakes: [
        String.raw`Using tabulated $K_f$ directly in EDTA titration calculations instead of multiplying by $\alpha_{\ce{Y^{4-}}}(\mathrm{pH})$ to obtain $K_f'$.`,
        String.raw`Assuming EDTA stoichiometry depends on metal charge (e.g., $1:2$ for $\ce{Ca^{2+}}$ or $1:3$ for $\ce{Fe^{3+}}$); hexadentate EDTA binds virtually all metal ions strictly **$1:1$**.`,
        String.raw`Selecting a metallochromic indicator whose complex $K_{f,\mathrm{MIn}}'$ exceeds $K_{f,\mathrm{MY}}'$, causing indicator blocking where EDTA cannot release the dye.`,
      ],
    },
    {
      id: 'chem-18-6',
      chapterNumber: 18,
      sectionCode: '18.6',
      title: String.raw`Precipitation Titrations (Mohr, Volhard, Fajans) and Qualitative Cation Analysis`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-17-3', 'chem-18-2', 'chem-18-3', 'chem-18-4'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: String.raw`Compare inflection sharpness of precipitation titration curves with acid-base titrations.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct complete **argentometric precipitation titration curves** ($\mathrm{pAg}$ vs. $V_{\ce{AgNO3}}$) for single halides and stepwise halide mixtures ($\ce{I-}$, $\ce{Br-}$, $\ce{Cl-}$), linking break height directly to $\mathrm{p}K_{\mathrm{sp}}$.`,
        String.raw`Compare the chemical mechanisms, $\mathrm{pH}$ constraints, and analytical errors of the **Mohr** ($\ce{CrO4^{2-}}$), **Volhard** ($\ce{SCN-}/\ce{Fe^{3+}}$ back-titration), and **Fajans** (adsorption indicator) methods.`,
        String.raw`Synthesize $K_{\mathrm{sp}}$, controlled-$\mathrm{pH}$ $\ce{H2S}$ precipitation, amphoterism, and complex-ion dissolution into the classical **Groups I to V qualitative inorganic cation separation scheme**.`,
      ],
      overviewTex: String.raw`**Precipitation titrations** (predominantly **argentometry** using standard $\ce{AgNO3}$) convert solubility equilibria into precision volumetric analysis, tracing sharp $\mathrm{pAg}$ inflections detected by the **Mohr**, **Volhard**, or **Fajans** indicator schemes. Bringing together every concept from Chapter 18, the classical **qualitative inorganic cation scheme** chains halide precipitation, acid/base sulfide windows, amphoterism, and ligand complexation into a systematic flowchart capable of isolating over twenty metal ions from a single unknown mixture.`,
      lectureBlocks: [
        {
          id: 'chem-18-6-b1',
          heading: String.raw`1. Argentometric Titration Curves ($\mathrm{pAg}$ vs. $V_{\ce{AgNO3}}$) and Halide Mixtures`,
          bodyTex: String.raw`When $V_X$ of halide $\ce{X-}$ ($C_X$, $\ce{X} = \ce{Cl}, \ce{Br}, \ce{I}$) is titrated with standard $\ce{AgNO3}$ ($C_{\ce{Ag}}$, $V_{\mathrm{eq}} = \dfrac{C_X V_X}{C_{\ce{Ag}}}$), plotting $\mathrm{pAg} \equiv -\log_{10}[\ce{Ag+}]$ versus $V_{\ce{Ag}}$ mirrors a strong-base titration curve upside down across three exact regimes:
- **Pre-equivalence ($V_{\ce{Ag}} < V_{\mathrm{eq}}$):** Excess halide sets $[\ce{X-}] = \dfrac{C_X V_X - C_{\ce{Ag}} V_{\ce{Ag}}}{V_X + V_{\ce{Ag}}}$ and $[\ce{Ag+}] = \dfrac{K_{\mathrm{sp}}(\ce{AgX})}{[\ce{X-}]}$.
- **Equivalence ($V_{\ce{Ag}} = V_{\mathrm{eq}}$):** Pure saturated $\ce{AgX(s)}$ sets $[\ce{Ag+}]_{\mathrm{eq}} = [\ce{X-}]_{\mathrm{eq}} = \sqrt{K_{\mathrm{sp}}(\ce{AgX})}$, so $\mathrm{pAg}_{\mathrm{eq}} = \dfrac{1}{2}\mathrm{p}K_{\mathrm{sp}}$.
- **Post-equivalence ($V_{\ce{Ag}} > V_{\mathrm{eq}}$):** Excess $\ce{Ag+}$ sets $[\ce{Ag+}] = \dfrac{C_{\ce{Ag}}(V_{\ce{Ag}} - V_{\mathrm{eq}})}{V_X + V_{\ce{Ag}}}$.

Because post-equivalence $\mathrm{pAg}$ is identical for every halide while pre-equivalence $\mathrm{pAg}$ increases directly with $\mathrm{p}K_{\mathrm{sp}}$, the equivalence jump grows dramatically sharper in the order $\ce{Cl-}$ ($\mathrm{p}K_{\mathrm{sp}} = 9.74$) $<$ $\ce{Br-}$ ($12.27$) $<$ $\ce{I-}$ ($16.07$). Titrating a mixture of $\ce{I-}$ and $\ce{Cl-}$ produces a two-step staircase showing distinct breaks at $V_{\mathrm{eq}}(\ce{I-})$ and $V_{\mathrm{eq}}(\ce{I-} + \ce{Cl-})$.`,
        },
        {
          id: 'chem-18-6-b2',
          heading: '2. Endpoint Detection: Mohr, Volhard, and Fajans Methods',
          bodyTex: String.raw`Three classical methods convert the $\mathrm{pAg}$ jump into a crisp visual color change, each suited to a different $\mathrm{pH}$ window:

$$\begin{array}{llll}
\hline
\textbf{Method} & \textbf{Indicator / Reagent} & \textbf{Endpoint Signal} & \textbf{Strict }\mathrm{pH}\textbf{ Constraint} \\
\hline
\text{Mohr (direct)} & \ce{K2CrO4}\;(2\text{ to }5\;\mathrm{mM}) & \text{Brick-red }\ce{Ag2CrO4(s)} & 6.5\text{ to }10.0 \\
\text{Volhard (back)} & \text{Excess }\ce{Ag+},\;\ce{KSCN},\;\ce{Fe^{3+}} & \text{Blood-red }[\ce{Fe(SCN)}]^{2+} & < 1\;(\text{strong }\ce{HNO3}) \\
\text{Fajans (adsorption)} & \text{Fluorescein / dichlorofluorescein} & \text{Pink surface dye on }\ce{AgCl} & 4\text{ to }10\;(\text{above }\mathrm{p}K_a\text{ of dye}) \\
\hline
\end{array}$$

- **Mohr $\mathrm{pH}$ limits:** Below $\mathrm{pH} = 6.5$, $\ce{CrO4^{2-}}$ protonates to $\ce{HCrO4-}$ and $\ce{Cr2O7^{2-}}$, delaying the endpoint; above $\mathrm{pH} = 10$, $\ce{Ag+}$ precipitates prematurely as brown $\ce{Ag2O(s)}$.
- **Volhard chloride safeguard:** Because $\ce{AgSCN}$ ($K_{\mathrm{sp}} = 1.1 \times 10^{-12}$) is **less** soluble than $\ce{AgCl}$ ($1.8 \times 10^{-10}$), added $\ce{SCN-}$ will slowly replace $\ce{Cl-}$ from the $\ce{AgCl}$ precipitate unless $\ce{AgCl}$ is filtered off or coated with an immiscible organic barrier before back-titrating excess $\ce{Ag+}$.
- **Fajans double-layer mechanism:** Before $V_{\mathrm{eq}}$, excess $\ce{Cl-}$ adsorbs onto $\ce{AgCl(s)}$ giving the colloid a negative surface that repels anionic fluorescein ($\ce{Fl-}$). One drop past $V_{\mathrm{eq}}$, excess $\ce{Ag+}$ flips the primary adsorbed layer **positive**, pulling $\ce{Fl-}$ onto the crystal surface where $\ce{Ag+Fl-}$ forms a sudden pink coating.`,
        },
        {
          id: 'chem-18-6-b3',
          heading: '3. Classical Qualitative Inorganic Cation Separation (Groups I to V)',
          bodyTex: String.raw`Traditional wet-chemical cation analysis chains four equilibrium tools from Chapter 18 sequentially to isolate over twenty cations without instrumental interference:
1. **Group I (Insoluble Chlorides: $\ce{Ag+}$, $\ce{Hg2^{2+}}$, $\ce{Pb^{2+}}$):** Adding cold $6\;\mathrm{M}$ $\ce{HCl}$ precipitates only $\ce{AgCl}$, $\ce{Hg2Cl2}$, and $\ce{PbCl2}$. Hot water dissolves $\ce{PbCl2}$; $6\;\mathrm{M}$ $\ce{NH3}$ dissolves $\ce{AgCl}$ as $[\ce{Ag(NH3)2}]^+$ while disproportionating $\ce{Hg2Cl2}$ into black $\ce{Hg(l)} + \text{white }\ce{HgNH2Cl(s)}$.
2. **Group II (Acid-Insoluble Sulfides: $\ce{Cu^{2+}}$, $\ce{Bi^{3+}}$, $\ce{Cd^{2+}}$, $\ce{Pb^{2+}}$, $\ce{Hg^{2+}}$, $\ce{Sn^{4+}}$):** Bubbling $\ce{H2S}$ at $\mathrm{pH} = 0.5$ keeps $[\ce{S^{2-}}] \approx 10^{-20}\;\mathrm{M}$, precipitating strictly ultra-low-$K_{\mathrm{sp}}$ sulfides ($K_{\mathrm{sp}} \lesssim 10^{-27}$).
3. **Group III (Base-Insoluble Sulfides & Hydroxides: $\ce{Fe^{2+}}/\ce{Fe^{3+}}$, $\ce{Co^{2+}}$, $\ce{Ni^{2+}}$, $\ce{Zn^{2+}}$, $\ce{Mn^{2+}}$, $\ce{Al^{3+}}$, $\ce{Cr^{3+}}$):** Raising $\mathrm{pH}$ to $9$ with $\ce{NH3}/\ce{NH4+}$ buffer elevates $[\ce{S^{2-}}]$ by $10^{17}$-fold to precipitate $\ce{FeS}$, $\ce{ZnS}$, $\ce{MnS}$, $\ce{NiS}$, $\ce{CoS}$ alongside $\ce{Al(OH)3}$ and $\ce{Cr(OH)3}$; excess $\ce{NaOH}$ then separates amphoteric $\ce{Al^{3+}}$ and $\ce{Zn^{2+}}$ cleanly from $\ce{Fe^{3+}}$ and $\ce{Mn^{2+}}$.
4. **Group IV (Insoluble Carbonates: $\ce{Ca^{2+}}$, $\ce{Sr^{2+}}$, $\ce{Ba^{2+}}$):** Adding $(\ce{NH4})_2\ce{CO3}$ at $\mathrm{pH} = 9.5$ precipitates alkaline-earth carbonates while keeping $\ce{Mg^{2+}}$ dissolved via $\ce{NH4+}$ common-ion control.
5. **Group V (Soluble Cations: $\ce{Mg^{2+}}$, $\ce{Na+}$, $\ce{K+}$, $\ce{NH4+}$):** Identified directly by flame tests, $\ce{MgNH4PO4}$ precipitation, and base-liberated $\ce{NH3}$ vapor.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-18-6-ex1',
          number: '18.6.1',
          title: String.raw`Complete Argentometric $\mathrm{pAg}$ Titration Curve of $\ce{Cl-}$ with $\ce{AgNO3}$`,
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{NaCl}$ is titrated with $0.100\;\mathrm{M}$ $\ce{AgNO3}$ at $25^\circ\mathrm{C}$ ($K_{\mathrm{sp}}(\ce{AgCl}) = 1.80 \times 10^{-10}$). Calculate $\mathrm{pAg}$ at (a) $V_{\ce{Ag}} = 15.00\;\mathrm{mL}$, (b) $V_{\ce{Ag}} = 25.00\;\mathrm{mL}$ (equivalence), and (c) $V_{\ce{Ag}} = 30.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`Here $V_{\mathrm{eq}} = 25.00\;\mathrm{mL}$; divide leftover millimoles by $V_{\mathrm{tot}} = 25.00 + V_{\ce{Ag}}$.`,
          solutionTex: String.raw`**(a) Pre-Equivalence ($V_{\ce{Ag}} = 15.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 40.00\;\mathrm{mL}$):**
$$[\ce{Cl-}] = \dfrac{(0.100)(25.00 - 15.00)}{40.00} = 0.0250\;\mathrm{M}$$
$$[\ce{Ag+}] = \dfrac{1.80 \times 10^{-10}}{0.0250} = 7.20 \times 10^{-9}\;\mathrm{M} \implies \mathrm{pAg} = 8.14$$

**(b) Equivalence Point ($V_{\ce{Ag}} = 25.00\;\mathrm{mL}$):**
$$[\ce{Ag+}]_{\mathrm{eq}} = \sqrt{1.80 \times 10^{-10}} = 1.34 \times 10^{-5}\;\mathrm{M} \implies \mathrm{pAg}_{\mathrm{eq}} = 4.87$$

**(c) Post-Equivalence ($V_{\ce{Ag}} = 30.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 55.00\;\mathrm{mL}$):**
$$[\ce{Ag+}] = \dfrac{(0.100)(30.00 - 25.00)}{55.00} = 9.09 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pAg} = 2.04$$`,
        },
        {
          id: 'chem-18-6-ex2',
          number: '18.6.2',
          title: String.raw`Designing the Optimal $[\ce{CrO4^{2-}}]$ Indicator Concentration for a Mohr Chloride Titration`,
          promptTex: String.raw`In a Mohr titration of $\ce{Cl-}$ with $\ce{AgNO3}$ ($K_{\mathrm{sp}}(\ce{AgCl}) = 1.80 \times 10^{-10}$, $K_{\mathrm{sp}}(\ce{Ag2CrO4}) = 1.10 \times 10^{-12}$): (a) What exact $[\ce{CrO4^{2-}}]$ triggers brick-red $\ce{Ag2CrO4}$ at the exact equivalence point ($\Delta V = 0$)? (b) Because $6\;\mathrm{mM}$ chromate is intensely yellow, analysts use $[\ce{CrO4^{2-}}] = 2.0 \times 10^{-3}\;\mathrm{M}$ instead; calculate $[\ce{Ag+}]_{\mathrm{end}}$ and the overshoot volume error $\Delta V$ (in $\mathrm{mL}$) for $50.0\;\mathrm{mL}$ final volume titrated with $0.100\;\mathrm{M}$ $\ce{AgNO3}$.`,
          stepsNote: String.raw`At equivalence $[\ce{Ag+}]_{\mathrm{eq}} = \sqrt{K_{\mathrm{sp}}(\ce{AgCl})}$; in part (b), compute net silver excess $[\ce{Ag+}]_{\mathrm{end}} - [\ce{Cl-}]_{\mathrm{end}}$.`,
          solutionTex: String.raw`**(a) Zero-Error Theoretical $[\ce{CrO4^{2-}}]$:**
At equivalence, $[\ce{Ag+}]_{\mathrm{eq}}^2 = K_{\mathrm{sp}}(\ce{AgCl}) = 1.80 \times 10^{-10}$, so setting $[\ce{Ag+}]_{\mathrm{eq}}^2[\ce{CrO4^{2-}}] = K_{\mathrm{sp}}(\ce{Ag2CrO4})$ gives:
$$[\ce{CrO4^{2-}}]_{\mathrm{opt}} = \dfrac{1.10 \times 10^{-12}}{1.80 \times 10^{-10}} = 6.11 \times 10^{-3}\;\mathrm{M}$$

**(b) Practical Endpoint Error at $[\ce{CrO4^{2-}}] = 2.0 \times 10^{-3}\;\mathrm{M}$:**
$$[\ce{Ag+}]_{\mathrm{end}} = \sqrt{\dfrac{1.10 \times 10^{-12}}{2.0 \times 10^{-3}}} = 2.35 \times 10^{-5}\;\mathrm{M}, \qquad [\ce{Cl-}]_{\mathrm{end}} = \dfrac{1.80 \times 10^{-10}}{2.35 \times 10^{-5}} = 7.68 \times 10^{-6}\;\mathrm{M}$$
Net excess silver concentration required beyond $V_{\mathrm{eq}}$ is $2.35 \times 10^{-5} - 7.68 \times 10^{-6} = 1.58 \times 10^{-5}\;\mathrm{M}$:
$$\Delta V = \dfrac{(1.58 \times 10^{-5}\;\mathrm{M})(50.0\;\mathrm{mL})}{0.100\;\mathrm{M}} = +0.0079\;\mathrm{mL}$$
The systematic positive bias is under one-fifth of a single burette drop ($+0.03\%$ on $25.00\;\mathrm{mL}$), routinely corrected with an indicator blank.`,
        },
        {
          id: 'chem-18-6-ex3',
          number: '18.6.3',
          title: String.raw`Volhard Back-Titration Determination of Purity in a Crude $\ce{NaCl}$ Sample`,
          promptTex: String.raw`A $0.4500\;\mathrm{g}$ sample of impure table salt is dissolved in dilute $\ce{HNO3}$ and treated with $50.00\;\mathrm{mL}$ of $0.1000\;\mathrm{M}$ $\ce{AgNO3}$. After filtering off the $\ce{AgCl(s)}$ precipitate, the excess $\ce{Ag+}$ in the filtrate requires $14.20\;\mathrm{mL}$ of $0.0800\;\mathrm{M}$ $\ce{KSCN}$ to reach the reddish $[\ce{Fe(SCN)}]^{2+}$ Volhard endpoint. Calculate the mass percent of $\ce{NaCl}$ ($M = 58.44\;\mathrm{g\cdot mol^{-1}}$) in the sample.`,
          stepsNote: String.raw`Subtract millimoles of $\ce{SCN-}$ (which equals excess $\ce{Ag+}$) from total added $\ce{Ag+}$ millimoles to obtain $n_{\ce{Cl-}}$.`,
          solutionTex: String.raw`Total silver added:
$$n_{\ce{Ag+},\mathrm{tot}} = (50.00\;\mathrm{mL})(0.1000\;\mathrm{M}) = 5.000\;\mathrm{mmol}$$
Excess silver back-titrated by $\ce{KSCN}$ ($1:1$ stoichiometry $\ce{Ag+ + SCN- -> AgSCN(s)}$):
$$n_{\ce{Ag+},\mathrm{ex}} = n_{\ce{SCN-}} = (14.20\;\mathrm{mL})(0.0800\;\mathrm{M}) = 1.136\;\mathrm{mmol}$$
Chloride reacted:
$$n_{\ce{Cl-}} = 5.000 - 1.136 = 3.864\;\mathrm{mmol} = 3.864 \times 10^{-3}\;\mathrm{mol}$$
Mass percent $\ce{NaCl}$:
$$m_{\ce{NaCl}} = (3.864 \times 10^{-3}\;\mathrm{mol})(58.44\;\mathrm{g\cdot mol^{-1}}) = 0.2258\;\mathrm{g}$$
$$\%\;\ce{NaCl} = \dfrac{0.2258\;\mathrm{g}}{0.4500\;\mathrm{g}} \times 100\% = 50.18\%$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-18-6-pp1',
          number: '18.6.1',
          title: String.raw`Selecting Mohr, Volhard, or Fajans for an Acidic Chloride Sample`,
          difficulty: 'Foundational',
          promptTex: String.raw`An industrial wastewater stream at $\mathrm{pH} = 1.5$ must be assayed for chloride without neutralizing the sample first. Explain why both the Mohr method and standard fluorescein Fajans method fail at $\mathrm{pH} = 1.5$, and identify which method succeeds.`,
          hintTex: String.raw`Check protonation of $\ce{CrO4^{2-}}$ (Mohr), fluorescein ($\mathrm{p}K_a \approx 7$, Fajans), and $\ce{Fe^{3+}}$ hydrolysis prevention (Volhard).`,
          solutionTex: String.raw`At $\mathrm{pH} = 1.5$:
- **Mohr fails** because $\ce{CrO4^{2-}}$ converts almost completely to $\ce{HCrO4-}/\ce{Cr2O7^{2-}}$, preventing $\ce{Ag2CrO4}$ from precipitating anywhere near $V_{\mathrm{eq}}$.
- **Fajans (fluorescein) fails** because fluorescein ($\mathrm{p}K_a \approx 7$) is fully protonated to neutral $\ce{HFl}$, which cannot adsorb electrostatically onto the positively charged post-equivalence $\ce{AgCl}$ surface.
- **Volhard succeeds** specifically because strong acid ($\mathrm{pH} < 1\text{ to }1.5$) is required to keep $\ce{Fe^{3+}}$ indicator from hydrolyzing into brown $\ce{Fe(OH)3}$ (just filter off $\ce{AgCl}$ before adding $\ce{KSCN}$).`,
        },
        {
          id: 'chem-18-6-pp2',
          number: '18.6.2',
          title: String.raw`Comparing Equivalence $\mathrm{pAg}$ Jump Sharpness for $\ce{Br-}$ vs. $\ce{Cl-}$`,
          difficulty: 'Standard',
          promptTex: String.raw`$25.00\;\mathrm{mL}$ samples of $0.100\;\mathrm{M}$ $\ce{NaCl}$ ($K_{\mathrm{sp}}(\ce{AgCl}) = 1.80 \times 10^{-10}$) and $0.100\;\mathrm{M}$ $\ce{NaBr}$ ($K_{\mathrm{sp}}(\ce{AgBr}) = 5.4 \times 10^{-13}$) are each titrated with $0.100\;\mathrm{M}$ $\ce{AgNO3}$. Compute the $\mathrm{pAg}$ change ($\Delta\mathrm{pAg} = \mathrm{pAg}_{24.90} - \mathrm{pAg}_{25.10}$) across $\pm 0.10\;\mathrm{mL}$ of $V_{\mathrm{eq}} = 25.00\;\mathrm{mL}$ for both halides.`,
          hintTex: String.raw`Post-equivalence $\mathrm{pAg}$ at $25.10\;\mathrm{mL}$ is identical for both; compare $\mathrm{pAg}$ at $24.90\;\mathrm{mL}$.`,
          solutionTex: String.raw`At $24.90\;\mathrm{mL}$ ($V_{\mathrm{tot}} = 49.90\;\mathrm{mL}$), leftover $[\ce{X-}] = \dfrac{(0.100)(0.10)}{49.90} = 2.00 \times 10^{-4}\;\mathrm{M}$:
- **$\ce{Cl-}$:** $[\ce{Ag+}] = \dfrac{1.80 \times 10^{-10}}{2.00 \times 10^{-4}} = 8.98 \times 10^{-7}\;\mathrm{M} \implies \mathrm{pAg}_{24.90} = 6.05$.
- **$\ce{Br-}$:** $[\ce{Ag+}] = \dfrac{5.4 \times 10^{-13}}{2.00 \times 10^{-4}} = 2.69 \times 10^{-9}\;\mathrm{M} \implies \mathrm{pAg}_{24.90} = 8.57$.

At $25.10\;\mathrm{mL}$ ($V_{\mathrm{tot}} = 50.10\;\mathrm{mL}$), excess $[\ce{Ag+}] = \dfrac{(0.100)(0.10)}{50.10} = 2.00 \times 10^{-4}\;\mathrm{M} \implies \mathrm{pAg}_{25.10} = 3.70$ for both.
$$\Delta\mathrm{pAg}(\ce{Cl-}) = 6.05 - 3.70 = 2.35, \qquad \Delta\mathrm{pAg}(\ce{Br-}) = 8.57 - 3.70 = 4.87$$
The smaller $K_{\mathrm{sp}}$ of $\ce{AgBr}$ widens the equivalence jump by exactly $\Delta\mathrm{p}K_{\mathrm{sp}} = 2.52$ units.`,
        },
        {
          id: 'chem-18-6-pp3',
          number: '18.6.3',
          title: String.raw`Deriving the Exact Mohr Titration Indicator Error Formula $\Delta V(C_{\mathrm{ind}})$`,
          difficulty: 'Derivation',
          promptTex: String.raw`In a Mohr titration of $\ce{Cl-}$ with $\ce{AgNO3}$ ($C_{\ce{Ag}}$, total solution volume $V_{\mathrm{tot}}$ near equivalence) using chromate indicator concentration $C_{\mathrm{ind}} \equiv [\ce{CrO4^{2-}}]$, combine $\ce{AgCl}$ equilibrium, $\ce{Ag2CrO4}$ onset saturation, and silver mass balance to derive the exact closed-form indicator volume error $\Delta V = V_{\mathrm{end}} - V_{\mathrm{eq}}$ as a function of $C_{\mathrm{ind}}$, $K_{\mathrm{sp}}(\ce{AgCl})$, and $K_{\mathrm{sp}}(\ce{Ag2CrO4})$, and prove that $\Delta V = 0$ uniquely when $C_{\mathrm{ind}} = \dfrac{K_{\mathrm{sp}}(\ce{Ag2CrO4})}{K_{\mathrm{sp}}(\ce{AgCl})}$.`,
          hintTex: String.raw`Show that net excess silver added beyond $V_{\mathrm{eq}}$ equals $\dfrac{C_{\ce{Ag}}\,\Delta V}{V_{\mathrm{tot}}} = [\ce{Ag+}]_{\mathrm{end}} - [\ce{Cl-}]_{\mathrm{end}}$, then express both concentrations in terms of $C_{\mathrm{ind}}$.`,
          solutionTex: String.raw`Let $K_1 \equiv K_{\mathrm{sp}}(\ce{AgCl})$ and $K_2 \equiv K_{\mathrm{sp}}(\ce{Ag2CrO4})$. Because every mole of $\ce{AgCl(s)}$ removes equal moles of $\ce{Ag+}$ and $\ce{Cl-}$, the net difference between total silver added and initial chloride equals the concentration difference in solution:
$$\dfrac{C_{\ce{Ag}}\,V_{\mathrm{end}} - C_{\ce{Cl}}\,V_{\ce{Cl}}}{V_{\mathrm{tot}}} = \dfrac{C_{\ce{Ag}}(V_{\mathrm{end}} - V_{\mathrm{eq}})}{V_{\mathrm{tot}}} = [\ce{Ag+}]_{\mathrm{end}} - [\ce{Cl-}]_{\mathrm{end}}$$
At the exact onset of $\ce{Ag2CrO4(s)}$ precipitation, $[\ce{Ag+}]_{\mathrm{end}} = \sqrt{\dfrac{K_2}{C_{\mathrm{ind}}}}$ and $[\ce{Cl-}]_{\mathrm{end}} = \dfrac{K_1}{[\ce{Ag+}]_{\mathrm{end}}} = K_1\sqrt{\dfrac{C_{\mathrm{ind}}}{K_2}}$. Substituting both yields the exact Mohr titration error:
$$\Delta V = \dfrac{V_{\mathrm{tot}}}{C_{\ce{Ag}}}\left(\sqrt{\dfrac{K_2}{C_{\mathrm{ind}}}} - K_1\sqrt{\dfrac{C_{\mathrm{ind}}}{K_2}}\right)$$
Setting $\Delta V = 0$ gives $\dfrac{K_2}{C_{\mathrm{ind}}} = K_1 \implies C_{\mathrm{ind}} = \dfrac{K_2}{K_1} = \dfrac{K_{\mathrm{sp}}(\ce{Ag2CrO4})}{K_{\mathrm{sp}}(\ce{AgCl})}$; if $C_{\mathrm{ind}} < \dfrac{K_2}{K_1}$, $\Delta V > 0$ (slight overshoot), whereas if $C_{\mathrm{ind}} > \dfrac{K_2}{K_1}$, $\Delta V < 0$ (premature red precipitate).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Argentometric Equivalence $\\mathrm{pAg}$',
          formulaTex: String.raw`\mathrm{pAg}_{\mathrm{eq}} = \dfrac{1}{2}\mathrm{p}K_{\mathrm{sp}}(\ce{AgX})`,
          conditionNote: String.raw`Applies to all $1:1$ silver salts ($\ce{AgCl}$, $\ce{AgBr}$, $\ce{AgI}$, $\ce{AgSCN}$).`,
        },
        {
          name: 'Exact Mohr Titration Error',
          formulaTex: String.raw`\Delta V = \dfrac{V_{\mathrm{tot}}}{C_{\ce{Ag}}}\left(\sqrt{\dfrac{K_{\mathrm{sp}}(\ce{Ag2CrO4})}{C_{\mathrm{ind}}}} - K_{\mathrm{sp}}(\ce{AgCl})\sqrt{\dfrac{C_{\mathrm{ind}}}{K_{\mathrm{sp}}(\ce{Ag2CrO4})}}\right)`,
          conditionNote: String.raw`Vanishes at $C_{\mathrm{ind}} = \dfrac{K_{\mathrm{sp}}(\ce{Ag2CrO4})}{K_{\mathrm{sp}}(\ce{AgCl})} = 6.11 \times 10^{-3}\;\mathrm{M}$ for $\ce{Cl-}$.`,
        },
        {
          name: 'Volhard Back-Titration Stoichiometry',
          formulaTex: String.raw`n_{\ce{X-}} = C_{\ce{Ag}} V_{\ce{Ag}} - C_{\ce{SCN}} V_{\ce{SCN}}`,
          conditionNote: String.raw`Filter off or coat $\ce{AgCl(s)}$ before back-titrating because $K_{\mathrm{sp}}(\ce{AgSCN}) < K_{\mathrm{sp}}(\ce{AgCl})$.`,
        },
      ],
      commonMistakes: [
        String.raw`Running a Mohr chloride titration in acidic solution ($\mathrm{pH} < 6.5$), where chromate protonation disables the $\ce{Ag2CrO4}$ endpoint.`,
        String.raw`Performing a Volhard chloride back-titration without filtering or coating $\ce{AgCl(s)}$, causing $\ce{SCN-}$ to displace $\ce{Cl-}$ from the precipitate and produce a fading endpoint.`,
        String.raw`Forgetting that the Fajans indicator must be in its **anionic** form ($\mathrm{pH} > \mathrm{p}K_a$ of the dye) to adsorb onto positively charged post-equivalence $\ce{AgCl}$.`,
      ],
    },
  ],
};

export default chapter;
