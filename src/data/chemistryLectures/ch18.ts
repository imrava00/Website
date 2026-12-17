import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 18,
  title: 'Solubility and Complex-Ion Equilibria',
  subtitle: 'Solubility product constant K_sp and molar solubility, precipitation criteria (Q_sp vs. K_sp), fractional precipitation, pH-dependent dissolution, and complex-ion formation constants K_f.',
  sections: [
    {
      id: 'chem-18-1',
      chapterNumber: 18,
      sectionCode: '18.1',
      title: 'Solubility Product Constant (Ksp), Molar Solubility, and Precipitation Criteria',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-15-1', 'chem-16-1'],
      learningObjectives: [
        String.raw`Write heterogeneous $K_{\mathrm{sp}}$ expressions for sparingly soluble salts $\ce{M_aX_b(s) <=> a M^{z+}(aq) + b X^{y-}(aq)}$.`,
        String.raw`Convert cleanly between **molar solubility** $s$ ($\mathrm{mol\cdot L^{-1}}$) and $K_{\mathrm{sp}} = (as)^a(bs)^b = a^a b^b s^{a+b}$ across $1:1$, $1:2$, $1:3$, and $2:3$ salts.`,
        String.raw`Predict precipitate formation upon mixing solutions via the **ion product** $Q_{\mathrm{sp}}$ vs. $K_{\mathrm{sp}}$.`,
      ],
      overviewTex: String.raw`Even "insoluble" ionic solids establish a dynamic saturated equilibrium with their aqueous ions governed by the **solubility product** $K_{\mathrm{sp}}$. Because $K_{\mathrm{sp}}$ omits the pure solid, comparing $Q_{\mathrm{sp}}$ after dilution against $K_{\mathrm{sp}}$ immediately forecasts whether crystallization occurs, while comparing $s$ directly between salts requires matching the stoichiometry exponent $a+b$.`,
      lectureBlocks: [
        {
          id: 'chem-18-1-ksp',
          heading: '1. Stoichiometry of Ksp vs. Molar Solubility s',
          bodyTex: String.raw`If $s$ moles of $\ce{M_aX_b(s)}$ dissolve per liter of pure water, $[\ce{M^{z+}}] = a s$ and $[\ce{X^{y-}}] = b s$:
\begin{equation}
K_{\mathrm{sp}} = [\ce{M^{z+}}]^a [\ce{X^{y-}}]^b = a^a b^b\, s^{a+b}.
\end{equation}
- **$1:1$ ($\ce{AgCl}, \ce{BaSO4}$):** $K_{\mathrm{sp}} = s^2 \implies s = \sqrt{K_{\mathrm{sp}}}$.
- **$1:2$ / $2:1$ ($\ce{CaF2}, \ce{Ag2CrO4}$):** $K_{\mathrm{sp}} = s(2s)^2 = 4s^3 \implies s = \left(\dfrac{K_{\mathrm{sp}}}{4}\right)^{1/3}$.
- **$1:3$ ($\ce{Fe(OH)3}$):** $K_{\mathrm{sp}} = s(3s)^3 = 27s^4 \implies s = \left(\dfrac{K_{\mathrm{sp}}}{27}\right)^{1/4}$.
- **$2:3$ ($\ce{Ca3(PO4)2}$):** $K_{\mathrm{sp}} = (3s)^3(2s)^2 = 108s^5$.

Notice you can compare $K_{\mathrm{sp}}$ directly ONLY for salts of **identical stoichiometry** ($a+b$); otherwise solve for $s$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-18-1-1',
          number: 'Example 18.1.1',
          title: 'Comparing AgCl vs. Ag2CrO4 Solubilities & Mixing Precipitation Check',
          promptTex: String.raw`(a) Given $K_{\mathrm{sp}}(\ce{AgCl}) = 1.8\times 10^{-10}$ and $K_{\mathrm{sp}}(\ce{Ag2CrO4}) = 1.1\times 10^{-12}$, which salt actually has the **higher** molar solubility in pure water? (b) Will $\ce{PbI2}$ ($K_{\mathrm{sp}} = 9.8\times 10^{-9}$) precipitate if $50.0\;\mathrm{mL}$ of $2.0\times 10^{-3}\;\mathrm{M}\;\ce{Pb(NO3)2}$ is mixed with $50.0\;\mathrm{mL}$ of $6.0\times 10^{-3}\;\mathrm{M}\;\ce{KI}$?`,
          stepsNote: String.raw`Remember mixing equal volumes halves both initial ion concentrations ($V_{\mathrm{tot}} = 100.0\;\mathrm{mL}$).`,
          solutionTex: String.raw`(a) Solving $s$ for each:
- $s(\ce{AgCl}) = \sqrt{1.8\times 10^{-10}} = 1.34\times 10^{-5}\;\mathrm{M}$.
- $s(\ce{Ag2CrO4}) = \left(\dfrac{1.1\times 10^{-12}}{4}\right)^{1/3} = 6.50\times 10^{-5}\;\mathrm{M}$.
Despite its smaller $K_{\mathrm{sp}}$, **$\ce{Ag2CrO4}$ is nearly $5\times$ more soluble** in pure water.

(b) Diluted concentrations in $100.0\;\mathrm{mL}$: $[\ce{Pb^{2+}}]_0 = 1.0\times 10^{-3}\;\mathrm{M}$, $[\ce{I^-}]_0 = 3.0\times 10^{-3}\;\mathrm{M}$.
$$Q_{\mathrm{sp}} = [\ce{Pb^{2+}}][\ce{I^-}]^2 = (1.0\times 10^{-3})(3.0\times 10^{-3})^2 = 9.0\times 10^{-9} < K_{\mathrm{sp}}\;(9.8\times 10^{-9}).$$
Because $Q_{\mathrm{sp}} < K_{\mathrm{sp}}$, **no precipitate forms**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-18-1-1',
          number: '18.1',
          title: 'K_sp of Calcium Phosphate from Solubility',
          difficulty: 'Foundational',
          promptTex: String.raw`If the molar solubility of $\ce{Mg(OH)2}$ in pure water at $25^\circ\mathrm{C}$ is $s = 1.12\times 10^{-4}\;\mathrm{M}$, compute its $K_{\mathrm{sp}}$.`,
          hintTex: String.raw`Use $K_{\mathrm{sp}} = 4s^3$.`,
          solutionTex: String.raw`$$K_{\mathrm{sp}} = 4(1.12\times 10^{-4})^3 = 5.6\times 10^{-12}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'General K_sp – Solubility Relation',
          formulaTex: String.raw`K_{\mathrm{sp}} = a^a b^b \, s^{a+b} \quad (\ce{M_aX_b})`,
          conditionNote: 'For 1:2/2:1 salts, K_sp = 4s^3; NEVER double s again inside (2s)^2 if you already used 4s^3.',
        },
      ],
      commonMistakes: [
        'Forgetting to dilute ion concentrations to V_total before evaluating Q_sp.',
        'Ranking solubilities solely by K_sp across salts with different stoichiometries (1:1 vs. 1:2).',
      ],
    },
    {
      id: 'chem-18-2',
      chapterNumber: 18,
      sectionCode: '18.2',
      title: 'Common-Ion Suppression, Selective Fractional Precipitation, and pH Effects',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-17-1', 'chem-18-1'],
      learningObjectives: [
        String.raw`Calculate drastically reduced salt solubility $s'$ in the presence of a **common ion** ($[\ce{X^-}]_0 \gg s'$).`,
        String.raw`Design **fractional (selective) precipitation** thresholds ($>99.9\%$ removal of one cation before a second precipitates).`,
        String.raw`Predict **pH-dependent solubility** for salts of weak-acid conjugate anions ($\ce{OH^-}$, $\ce{F^-}$, $\ce{CO3^{2-}}$, $\ce{PO4^{3-}}$, $\ce{S^{2-}}$) vs. pH-insensitive halides ($\ce{AgCl}$).`,
      ],
      overviewTex: String.raw`Dissolving a sparingly soluble salt in a solution already containing one of its ions (**common-ion effect**) or varying solution $\mathrm{pH}$ alters solubility by many orders of magnitude. Analytical chemists exploit these gaps in **selective precipitation** to separate metal ions cleanly and use protonation of basic anions ($\ce{F^-}$, $\ce{CO3^{2-}}$, $\ce{S^{2-}}$) to dissolve insoluble minerals and precipitates in acid.`,
      lectureBlocks: [
        {
          id: 'chem-18-2-selective-ph',
          heading: '1. Common-Ion Approximation, Fractional Separation & Acid Dissolution',
          bodyTex: String.raw`When $\ce{M_aX_b}$ dissolves in $C_X\;\mathrm{M}$ common anion $\ce{X^{y-}}$ ($C_X \gg bs$):
\begin{equation}
K_{\mathrm{sp}} \approx (as)^a C_X^b \implies s' \propto C_X^{-b/a}.
\end{equation}
For **pH sensitivity**: if anion $\ce{X^-}$ is the conjugate base of a weak acid $\ce{HX}$ (e.g., $\ce{CaF2}$, $\ce{CaCO3}$, $\ce{Mg(OH)2}$), lowering $\mathrm{pH}$ converts $\ce{X^- + H3O^+ -> HX + H2O}$, pulling the solubility equilibrium forward:
\begin{equation}
\ce{CaF2(s) + 2 H3O^+(aq) <=> Ca^{2+}(aq) + 2 HF(aq) + 2 H2O(l)}, \qquad K_{\mathrm{net}} = \dfrac{K_{\mathrm{sp}}(\ce{CaF2})}{K_a(\ce{HF})^2}.
\end{equation}
By contrast, $\ce{AgCl}$, $\ce{AgBr}$, $\ce{AgI}$, and $\ce{BaSO4}$ contain negligible-base anions ($\ce{Cl^-}, \ce{Br^-}, \ce{I^-}$) and remain virtually insoluble in dilute strong acid.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-18-2-1',
          number: 'Example 18.2.1',
          title: 'Common-Ion Solubility & Selective Separation of I− from Cl−',
          promptTex: String.raw`(a) Calculate the molar solubility of $\ce{PbI2}$ ($K_{\mathrm{sp}} = 9.8\times 10^{-9}$) in $0.10\;\mathrm{M}\;\ce{KI(aq)}$. (b) An aqueous solution holds $0.050\;\mathrm{M}\;\ce{I^-}$ and $0.050\;\mathrm{M}\;\ce{Cl^-}$. As $\ce{Ag^+}$ is added slowly ($K_{\mathrm{sp}}(\ce{AgI}) = 8.5\times 10^{-17}$, $K_{\mathrm{sp}}(\ce{AgCl}) = 1.8\times 10^{-10}$), what percentage of $\ce{I^-}$ remains unprecipitated when $\ce{AgCl}$ first begins to precipitate?`,
          stepsNote: String.raw`In (b), find $[\ce{Ag^+}]$ required to trigger $\ce{AgCl}$, then compute residual $[\ce{I^-}]$ at that exact $[\ce{Ag^+}]$.`,
          solutionTex: String.raw`(a) Let $s' = [\ce{Pb^{2+}}]$; then $[\ce{I^-}] = 0.10 + 2s' \approx 0.10\;\mathrm{M}$:
$$s'(0.10)^2 = 9.8\times 10^{-9} \implies s' = 9.8\times 10^{-7}\;\mathrm{M}$$
(a $>1300\times$ drop from pure water's $s = 1.35\times 10^{-3}\;\mathrm{M}$.).

(b) Threshold $[\ce{Ag^+}]$ to initiate $\ce{AgCl}$ precipitation:
$$[\ce{Ag^+}]_{\ce{AgCl}} = \dfrac{1.8\times 10^{-10}}{0.050} = 3.6\times 10^{-9}\;\mathrm{M}.$$
Residual $[\ce{I^-}]$ at that moment:
$$[\ce{I^-}]_{\mathrm{rem}} = \dfrac{8.5\times 10^{-17}}{3.6\times 10^{-9}} = 2.36\times 10^{-8}\;\mathrm{M} \implies \%\;\ce{I^-}\;\text{left} = \dfrac{2.36\times 10^{-8}}{0.050}\times 100\% = 4.7\times 10^{-5}\%$$
($99.99995\%$ of iodide separates cleanly before a single crystal of $\ce{AgCl}$ forms.).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-18-2-1',
          number: '18.2',
          title: 'Dissolving Metal Hydroxides by pH Control',
          difficulty: 'Foundational',
          promptTex: String.raw`Compute the molar solubility of $\ce{Mg(OH)2}$ ($K_{\mathrm{sp}} = 5.6\times 10^{-12}$) buffered at $\mathrm{pH} = 9.00$.`,
          hintTex: String.raw`At buffered $\mathrm{pH} = 9.00$, $[\ce{OH^-}]$ is fixed at $1.0\times 10^{-5}\;\mathrm{M}$.`,
          solutionTex: String.raw`$$[\ce{Mg^{2+}}] = \dfrac{5.6\times 10^{-12}}{(1.0\times 10^{-5})^2} = 5.6\times 10^{-2}\;\mathrm{M}\quad (500\times\text{ more soluble than pure water}).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Acid-Assisted Dissolution Constant',
          formulaTex: String.raw`K_{\mathrm{net}} = \dfrac{K_{\mathrm{sp}}(\ce{MX})}{(K_a)^b} \quad (\text{for } b\text{ basic anions }\ce{X^{y-}})`,
          conditionNote: 'Larger when X− is a stronger conjugate base (smaller K_a of HX).',
        },
      ],
      commonMistakes: [
        'Forgetting to add 2s (or ignoring it only after checking) inside [X−] when both salt and common-ion source supply X−.',
      ],
    },
    {
      id: 'chem-18-3',
      chapterNumber: 18,
      sectionCode: '18.3',
      title: 'Complex-Ion Equilibria (Kf), Chelation Dissolution, and Amphoterism',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-16-3', 'chem-18-2'],
      learningObjectives: [
        String.raw`Distinguish overall **formation constants** ($\beta_n$ or $K_f$) from instability/dissociation constants ($K_d = \dfrac{1}{K_f}$).`,
        String.raw`Calculate enhanced solubility of metal precipitates upon adding Lewis-base complexing ligands ($\ce{NH3}$, $\ce{CN^-}$, $\ce{S2O3^{2-}}$) using $K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$.`,
        String.raw`Write **amphoteric hydroxide** equilibria dissolving both in strong acid and in excess $\ce{OH^-}$ ($\ce{Al(OH)3(s) + OH^-(aq) <=> [Al(OH)4]^-(aq)}$).`,
      ],
      overviewTex: String.raw`While acid dissolves basic anions, **complex-ion formation** ($K_f \gg 1$) attacks the **metal cation** itself by binding Lewis-base ligands ($\ce{NH3}$, $\ce{CN^-}$, $\ce{OH^-}$) to form stable soluble coordination complexes like $[\ce{Ag(NH3)2}]^+$ or $[\ce{Cu(NH3)4}]^{2+}$. Combining $K_{\mathrm{sp}} K_f$ explains classic qualitative analysis separations (such as dissolving $\ce{AgCl}$ in aqueous ammonia while leaving $\ce{AgI}$ untouched) and metallic **amphoterism**.`,
      lectureBlocks: [
        {
          id: 'chem-18-3-kf-dissolution',
          heading: '1. Coupled Ksp·Kf Dissolution & Amphoterism',
          bodyTex: String.raw`Adding excess ligand $L$ removes free metal ion $\ce{M^{z+}}$ into a soluble complex $[\ce{ML_n}]^{z+}$:
\begin{equation}
\ce{MX(s) + n L(aq) <=> [ML_n]^+(aq) + X^-(aq)}, \qquad K_{\mathrm{net}} = K_{\mathrm{sp}} \cdot K_f.
\end{equation}
Because $K_f$ is very large ($10^7\text{–}10^{30}$), start equilibrium algebra by converting nearly all initial $\ce{M^{z+}}$ into $[\ce{ML_n}]^{z+}$ first, then solve backward for trace free $[\ce{M^{z+}}]$ via $K_d = \dfrac{1}{K_f}$.

Similarly, amphoteric hydroxides ($\ce{Al(OH)3}$, $\ce{Zn(OH)2}$, $\ce{Cr(OH)3}$) dissolve at low $\mathrm{pH}$ as $\ce{M^{3+}}$ and at high $\mathrm{pH}$ as hydroxo anions $[\ce{Al(OH)4}]^-$ or $[\ce{Zn(OH)4}]^{2-}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-18-3-1',
          number: 'Example 18.3.1',
          title: 'Dissolving AgCl vs. AgI in Aqueous Ammonia',
          promptTex: String.raw`Using $K_f([\ce{Ag(NH3)2}]^+) = 1.6\times 10^7$, $K_{\mathrm{sp}}(\ce{AgCl}) = 1.8\times 10^{-10}$, and $K_{\mathrm{sp}}(\ce{AgI}) = 8.5\times 10^{-17}$, compute the molar solubility of $\ce{AgCl}$ and $\ce{AgI}$ in $1.0\;\mathrm{M}\;\ce{NH3(aq)}$.`,
          stepsNote: String.raw`Write the coupled reaction $\ce{AgX(s) + 2 NH3(aq) <=> [Ag(NH3)2]^+(aq) + X^-(aq)}$ with $K_{\mathrm{net}} = K_{\mathrm{sp}} K_f$.`,
          solutionTex: String.raw`For **$\ce{AgCl}$**:
$$K_{\mathrm{net}} = (1.8\times 10^{-10})(1.6\times 10^7) = 2.88\times 10^{-3} = \dfrac{s^2}{(1.0 - 2s)^2}.$$
Taking the square root:
$$\dfrac{s}{1.0 - 2s} = \sqrt{2.88\times 10^{-3}} = 0.0537 \implies s = \dfrac{0.0537}{1 + 2(0.0537)} = 0.0485\;\mathrm{M}.$$
Solubility jumps $>3600\times$.

For **$\ce{AgI}$**:
$$K_{\mathrm{net}} = (8.5\times 10^{-17})(1.6\times 10^7) = 1.36\times 10^{-9} \implies s \approx \sqrt{1.36\times 10^{-9}} = 3.7\times 10^{-5}\;\mathrm{M},$$
so $\ce{AgI}$ remains virtually insoluble in $1.0\;\mathrm{M}\;\ce{NH3}$, enabling clean separation of $\ce{Cl^-}$ from $\ce{I^-}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-18-3-1',
          number: '18.3',
          title: 'Free Cu2+ Concentration in Excess Ammonia',
          difficulty: 'Standard',
          promptTex: String.raw`$0.010\;\mathrm{mol}\;\ce{Cu(NO3)2}$ is dissolved in $1.00\;\mathrm{L}$ of $1.00\;\mathrm{M}\;\ce{NH3(aq)}$. Given $K_f([\ce{Cu(NH3)4}]^{2+}) = 5.0\times 10^{12}$, calculate the tiny equilibrium free $[\ce{Cu^{2+}}]$.`,
          hintTex: String.raw`Push $100\%$ of $\ce{Cu^{2+}}$ into $[\ce{Cu(NH3)4}]^{2+} \approx 0.010\;\mathrm{M}$, consuming $4(0.010) = 0.040\;\mathrm{M}$ of $\ce{NH3}$, leaving $[\ce{NH3}] \approx 0.96\;\mathrm{M}$.`,
          solutionTex: String.raw`$$[\ce{Cu^{2+}}] = \dfrac{[\ce{Cu(NH3)4^{2+}}]}{K_f[\ce{NH3}]^4} = \dfrac{0.010}{(5.0\times 10^{12})(0.96)^4} = 2.4\times 10^{-15}\;\mathrm{M}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Complexation-Coupled Dissolution',
          formulaTex: String.raw`K_{\mathrm{net}} = K_{\mathrm{sp}} \cdot K_f`,
          conditionNote: 'Valid when ligand L binds M^{z+} into [ML_n]^{z+}.',
        },
      ],
      commonMistakes: [
        'Forgetting to subtract n·[complex] from initial ligand concentration [L]_0 when calculating tiny free [M^{z+}].',
      ],
    },
  ],
};

export default chapter;
