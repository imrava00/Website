import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 15,
  title: 'Principles of Chemical Equilibrium',
  subtitle: 'Dynamic equilibrium, mass-action K_c and K_p = K_c(RT)^Δn, heterogeneous equilibria and reaction quotient Q, RICE equilibrium tables, Le Chatelier’s principle, and the van ’t Hoff temperature equation.',
  sections: [
    {
      id: 'chem-15-1',
      chapterNumber: 15,
      sectionCode: '15.1',
      title: 'Dynamic Equilibrium, Equilibrium Constants Kc and Kp, and Reaction Quotient Q',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-6-2', 'chem-6-4', 'chem-13-3'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy & Equilibrium Well',
          context: 'Track reaction quotient Q approaching K_eq at the minimum of G(ξ).',
        },
      ],
      learningObjectives: [
        String.raw`Write $K_c$ and $K_p$ expressions directly from balanced equations, omitting pure solids and pure liquids ($a = 1$).`,
        String.raw`Convert cleanly between $K_p$ and $K_c$ using $K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}}$, and track $K$ transformations upon reversal ($K^{-1}$), scaling ($K^c$), and summing ($K_1 K_2$).`,
        String.raw`Compare the **reaction quotient** $Q$ against $K$ to predict forward ($Q < K$), equilibrium ($Q = K$), or reverse ($Q > K$) shift.`,
      ],
      overviewTex: String.raw`Chemical equilibrium is **dynamic**, not static: forward and reverse microscopic rates match identically, locking macroscopic concentrations and partial pressures at a constant **equilibrium constant** $K$. Manipulating balanced equations transforms $K$ predictably ($K^{-1}$, $K^c$, $K_1 K_2$), while comparing the instantaneous **reaction quotient** $Q$ against $K$ forecasts reaction direction immediately.`,
      lectureBlocks: [
        {
          id: 'chem-15-1-mass-action',
          heading: '1. Mass-Action Expressions & Kp–Kc Conversion',
          bodyTex: String.raw`For a gas-phase reaction $a\ce{A(g)} + b\ce{B(g)} \rightleftharpoons c\ce{C(g)} + d\ce{D(g)}$ with $\Delta n_{\mathrm{gas}} = (c+d) - (a+b)$:
\begin{equation}
K_p = \dfrac{P_{\ce{C}}^c P_{\ce{D}}^d}{P_{\ce{A}}^a P_{\ce{B}}^b} = K_c(RT)^{\Delta n_{\mathrm{gas}}}.
\end{equation}
Algebraic rules for combining reactions:
- **Reversing** an equation inverts $K$: $K_{\mathrm{rev}} = \dfrac{1}{K}$.
- **Multiplying** all stoichiometric coefficients by $n$ raises $K$ to the $n$th power: $K_{\mathrm{scaled}} = K^n$.
- **Adding** sequential steps multiplies their equilibrium constants: $K_{\mathrm{net}} = K_1 K_2 \cdots$.

Pure solids and pure liquids maintain invariant density/activity ($a = 1$) and therefore NEVER appear in $K$ or $Q$ expressions (though some quantity must be physically present at equilibrium).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-15-1-1',
          number: 'Example 15.1.1',
          title: 'Kp–Kc Conversion & Combining Equilibrium Constants',
          promptTex: String.raw`At $1000\;\mathrm{K}$, $K_p = 3.4\times 10^{-2}$ for $\ce{2 SO3(g) <=> 2 SO2(g) + O2(g)}$. (a) Calculate $K_c$ at $1000\;\mathrm{K}$ ($R = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$). (b) Find $K_p'$ for $\ce{SO2(g) + \dfrac{1}{2} O2(g) <=> SO3(g)}$.`,
          stepsNote: String.raw`Compute $\Delta n_{\mathrm{gas}} = (2+1) - 2 = +1$ carefully; reversing and halving takes $K^{-1/2}$.`,
          solutionTex: String.raw`(a) Using $K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}}$ with $\Delta n_{\mathrm{gas}} = +1$:
$$K_c = \dfrac{K_p}{RT} = \dfrac{3.4\times 10^{-2}}{(0.082057)(1000)} = 4.14\times 10^{-4}.$$
(b) Reversing and multiplying by $\dfrac{1}{2}$ gives $K_p' = \left(\dfrac{1}{K_p}\right)^{1/2} = \dfrac{1}{\sqrt{3.4\times 10^{-2}}} = 5.42$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-15-1-1',
          number: '15.1',
          title: 'Heterogeneous Equilibrium & Reaction Quotient Test',
          difficulty: 'Foundational',
          promptTex: String.raw`At $700^\circ\mathrm{C}$, $\ce{C(s) + CO2(g) <=> 2 CO(g)}$ has $K_p = 1.60\;\mathrm{atm}$. If $P_{\ce{CO2}} = 0.50\;\mathrm{atm}$ and $P_{\ce{CO}} = 0.80\;\mathrm{atm}$ over excess solid graphite, evaluate $Q_p$ and predict the reaction direction.`,
          hintTex: String.raw`Omit solid $\ce{C(s)}$ from $Q_p = \dfrac{P_{\ce{CO}}^2}{P_{\ce{CO2}}}$.`,
          solutionTex: String.raw`$$Q_p = \dfrac{(0.80)^2}{0.50} = 1.28 < K_p\;(1.60) \implies \text{proceeds forward to produce more }\ce{CO(g)}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Kp–Kc Conversion',
          formulaTex: String.raw`K_p = K_c(RT)^{\Delta n_{\mathrm{gas}}}`,
          conditionNote: 'Use R = 0.082057 L·atm/(mol·K) when K_p uses atm and K_c uses M (or 0.083145 for bar).',
        },
      ],
      commonMistakes: [
        'Including pure solids or liquid water in K_c or Q_c expressions.',
        'Forgetting to change the sign of Δn_gas or adding coefficients instead of multiplying K when summing equations.',
      ],
    },
    {
      id: 'chem-15-2',
      chapterNumber: 15,
      sectionCode: '15.2',
      title: 'Quantitative Equilibrium Calculations via RICE Tables',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-15-1'],
      toolConnections: [
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry',
          context: 'Quantify equilibrium product concentrations such as FeSCN2+ optically via Beer–Lambert.',
        },
      ],
      learningObjectives: [
        String.raw`Set up systematic **RICE tables** (Reaction, Initial, Change, Equilibrium) parameterized by extent variable $x$.`,
        String.raw`Solve quadratic equilibrium equations cleanly, use **perfect-square** simplifications, and apply the $5\%$ **small-$x$ approximation** when $K$ is very small (or invert to reverse completion when $K \gg 1$).`,
        String.raw`Verify every equilibrium solution by plugging back into the exact $K$ expression.`,
      ],
      overviewTex: String.raw`Determining final equilibrium concentrations from arbitrary initial mixtures reduces every stoichiometry problem to solving a single algebraic equation in the reaction extent $x$. Whether solved by **quadratic formula**, **small-$x$ approximation** (valid when $\dfrac{x}{C_0} < 5\%$), or **reverse-shift restart** when $K \gg 1$, a structured **RICE table** keeps stoichiometry and mass balance error-free.`,
      lectureBlocks: [
        {
          id: 'chem-15-2-rice',
          heading: '1. RICE Algebra, Small-x Check & Large-K Restart Trick',
          bodyTex: String.raw`When $K \ll 1$ and initial concentrations $C_0$ satisfy $C_0 / K > 400$, dropping $-x$ relative to $C_0$ reduces polynomials to simple powers, provided the a-posteriori check confirms:
\begin{equation}
\dfrac{|x|}{C_0} \times 100\% \le 5\%.
\end{equation}
Conversely, when **$K \gg 1$** ($>10^4$), first push the limiting reagent $100\%$ to products, then run the RICE table **backward** by small $x$ from the product-rich side, turning a numerically ill-conditioned quadratic into a trivial small-$x$ calculation.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-15-2-1',
          number: 'Example 15.2.1',
          title: 'Quadratic RICE Equilibrium for PCl5 Dissociation',
          promptTex: String.raw`At $523\;\mathrm{K}$, $K_c = 0.0420$ for $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$. If $0.500\;\mathrm{mol}\;\ce{PCl5}$ is placed in a $2.00\;\mathrm{L}$ flask, find equilibrium $[\ce{PCl5}]$, $[\ce{PCl3}]$, and $[\ce{Cl2}]$.`,
          stepsNote: String.raw`Initial $[\ce{PCl5}]_0 = \dfrac{0.500}{2.00} = 0.250\;\mathrm{M}$. Check $\dfrac{C_0}{K_c} = 5.95 < 400$, so full quadratic is required.`,
          solutionTex: String.raw`RICE table (in $\mathrm{M}$):
- Initial: $[\ce{PCl5}] = 0.250$, $[\ce{PCl3}] = 0$, $[\ce{Cl2}] = 0$
- Equilibrium: $0.250 - x$, $x$, $x$.

Equilibrium equation:
$$\dfrac{x^2}{0.250 - x} = 0.0420 \implies x^2 + 0.0420\,x - 0.0105 = 0.$$
Quadratic root ($x > 0$):
$$x = \dfrac{-0.0420 + \sqrt{(0.0420)^2 + 4(0.0105)}}{2} = \dfrac{-0.0420 + 0.2092}{2} = 0.0836\;\mathrm{M}.$$
Thus $[\ce{PCl3}] = [\ce{Cl2}] = 0.0836\;\mathrm{M}$ and $[\ce{PCl5}] = 0.250 - 0.0836 = 0.166\;\mathrm{M}$.
Verification: $\dfrac{(0.0836)^2}{0.1664} = 0.0420$ (exact).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-15-2-1',
          number: '15.2',
          title: 'Perfect-Square RICE Equilibrium for HI Formation',
          difficulty: 'Foundational',
          promptTex: String.raw`At $700\;\mathrm{K}$, $\ce{H2(g) + I2(g) <=> 2 HI(g)}$ has $K_c = 54.3$. Starting from $[\ce{H2}]_0 = [\ce{I2}]_0 = 0.400\;\mathrm{M}$ and $[\ce{HI}]_0 = 0$, calculate equilibrium $[\ce{HI}]$.`,
          hintTex: String.raw`Write $\dfrac{(2x)^2}{(0.400-x)^2} = 54.3$ and take the square root of both sides.`,
          solutionTex: String.raw`$$\dfrac{2x}{0.400 - x} = \sqrt{54.3} = 7.369 \implies 2x = 2.948 - 7.369x \implies x = 0.3146\;\mathrm{M} \implies [\ce{HI}] = 2x = 0.629\;\mathrm{M}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Small-x Validity Threshold',
          formulaTex: String.raw`\dfrac{|x|}{C_0} < 0.05 \quad (\text{typically } C_0/K > 400)`,
          conditionNote: 'Always run the 5% check after dropping x from (C0 - x).',
        },
      ],
      commonMistakes: [
        'Putting mole amounts n instead of molarities [X] = n/V into K_c RICE tables when V ≠ 1 L.',
        'Forgetting the stoichiometric factor of 2 in (2x)^2 for products with coefficient 2.',
      ],
    },
    {
      id: 'chem-15-3',
      chapterNumber: 15,
      sectionCode: '15.3',
      title: 'Le Chatelier’s Principle and the van ’t Hoff Temperature Dependence of K',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-13-3', 'chem-15-2'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Free Energy & Equilibrium Well',
          context: 'Examine van ’t Hoff slope ln K vs. 1/T across exothermic and endothermic reactions.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Gibbs–Helmholtz & van ’t Hoff Slope',
          context: 'Differentiate ln K = −ΔG°/(RT) using Gibbs–Helmholtz to derive d(ln K)/d(1/T) = −ΔH°/R.',
        },
      ],
      learningObjectives: [
        String.raw`Predict equilibrium shifts via $Q$ vs. $K$ and **Le Chatelier's principle** upon concentration spikes, volume compression, and inert-gas addition (constant $V$ vs. constant $P$).`,
        String.raw`Distinguish perturbations that shift composition at fixed $K$ (concentration, $V/P$) from temperature changes, which alter $K$ itself.`,
        String.raw`Use the **van 't Hoff equation** $\ln\!\left(\dfrac{K_2}{K_1}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ to compute $K(T_2)$ or extract $\Delta_{\mathrm{r}} H^\circ$.`,
      ],
      overviewTex: String.raw`Perturbing a system at equilibrium temporarily drives $Q \ne K$, causing net reaction in the direction that restores $Q = K$ (**Le Chatelier's principle**). Crucially, only **temperature** alters the numerical value of $K$ itself, governed quantitatively by the **van 't Hoff equation**, which mirrors Clausius–Clapeyron with $\Delta_{\mathrm{r}} H^\circ$ in place of $\Delta_{\mathrm{vap}} H^\circ$.`,
      lectureBlocks: [
        {
          id: 'chem-15-3-vant-hoff',
          heading: '1. Perturbation Diagnostics & the van ’t Hoff Equation',
          bodyTex: String.raw`- **Concentration / Volume:** Halving $V$ doubles all partial pressures/concentrations, shifting toward **fewer moles of gas** only if $\Delta n_{\mathrm{gas}} \ne 0$. Adding an inert gas at **constant $V$** leaves partial pressures and $Q$ completely unchanged (**no shift**).
- **Catalyst:** Accelerates both $k_f$ and $k_r$ equally, leaving $K$ and equilibrium composition unchanged.
- **Temperature:** Differentiating $\ln K = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{RT} + \dfrac{\Delta_{\mathrm{r}} S^\circ}{R}$ gives the **van 't Hoff equation**:
\begin{equation}
\ln\!\left(\dfrac{K_2}{K_1}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right).
\end{equation}
Heating **raises $K$** for endothermic ($\Delta H^\circ > 0$) reactions and **lowers $K$** for exothermic ($\Delta H^\circ < 0$) reactions.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-15-3-1',
          number: 'Example 15.3.1',
          title: 'Extrapolating N2O4 Dissociation K_p Across Temperature',
          promptTex: String.raw`For $\ce{N2O4(g) <=> 2 NO2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +57.2\;\mathrm{kJ\cdot mol^{-1}}$ and $K_p = 0.148$ at $298.15\;\mathrm{K}$. Compute $K_p$ at $350.0\;\mathrm{K}$ using the van 't Hoff equation.`,
          stepsNote: String.raw`Expect $K_p(350\;\mathrm{K}) > 0.148$ because dissociation is endothermic ($\Delta H^\circ > 0$).`,
          solutionTex: String.raw`Substituting $\Delta_{\mathrm{r}} H^\circ = +57200\;\mathrm{J\cdot mol^{-1}}$:
$$\ln\!\left(\dfrac{K_2}{0.148}\right) = -\dfrac{57200}{8.3145}\!\left(\dfrac{1}{350.0} - \dfrac{1}{298.15}\right) = -6879.5(-4.969\times 10^{-4}) = +3.418$$
$$K_2 = 0.148\,e^{3.418} = 4.51.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-15-3-1',
          number: '15.3',
          title: 'Maximizing Industrial Methanol Yield',
          difficulty: 'Foundational',
          promptTex: String.raw`For $\ce{CO(g) + 2 H2(g) <=> CH3OH(g)}$ ($\Delta_{\mathrm{r}} H^\circ = -90.7\;\mathrm{kJ\cdot mol^{-1}}$), how should pressure, temperature, and inert Ar addition at constant volume be adjusted to shift equilibrium toward $\ce{CH3OH}$?`,
          hintTex: String.raw`Check $\Delta n_{\mathrm{gas}} = 1 - 3 = -2$ and $\Delta_{\mathrm{r}} H^\circ < 0$.`,
          solutionTex: String.raw`Use **high pressure** (shifts toward fewer gas moles, $3\to 1$), **low temperature** (exothermic, raises $K_p$, balanced against kinetic catalyst rate), and note that adding Ar at constant $V$ causes **no shift**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'van ’t Hoff Equation',
          formulaTex: String.raw`\ln\!\left(\dfrac{K_2}{K_1}\right) = -\dfrac{\Delta_{\mathrm{r}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: 'Assumes Δ_r H° is roughly constant across [T1, T2].',
        },
      ],
      commonMistakes: [
        'Thinking a catalyst shifts equilibrium toward products or that inert gas at constant volume compresses partial pressures.',
        'Claiming high pressure raises K_p; changing pressure shifts Q, NOT K_p (only T changes K).',
      ],
    },
  ],
};

export default chapter;
