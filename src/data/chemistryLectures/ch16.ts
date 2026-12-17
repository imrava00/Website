import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 16,
  title: 'Acids and Bases',
  subtitle: 'Arrhenius & Brønsted–Lowry conjugate pairs, water autoionization K_w and pH scale, weak acid/base equilibria (K_a, K_b, percent ionization), polyprotic speciation α_k(pH), salt hydrolysis, and Lewis/HSAB acid–base strength.',
  sections: [
    {
      id: 'chem-16-1',
      chapterNumber: 16,
      sectionCode: '16.1',
      title: 'Brønsted–Lowry Acids and Bases, Autoionization of Water (Kw), and the pH Scale',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-5-2', 'chem-15-1'],
      learningObjectives: [
        String.raw`Identify **Brønsted–Lowry conjugate acid–base pairs** differing by one proton ($\ce{H+}$) and predict acid–base equilibrium direction from relative conjugate strength.`,
        String.raw`Use water autoionization $K_w = [\ce{H3O^+}][\ce{OH^-}] = 1.00\times 10^{-14}$ ($25^\circ\mathrm{C}$) to convert fluidly among $\mathrm{pH}$, $\mathrm{pOH}$, $[\ce{H3O^+}]$, and $[\ce{OH^-}]$.`,
        String.raw`Compute exact $\mathrm{pH}$ of dilute strong acids/bases including water's $10^{-7}\;\mathrm{M}$ contribution via charge balance.`,
      ],
      overviewTex: String.raw`In **Brønsted–Lowry theory**, an acid donates a proton ($\ce{H+}$) and a base accepts it, establishing coupled conjugate pairs ($\ce{HA}/\ce{A^-}$). Pure water undergoes slight **autoionization** ($2\ce{H2O(l) <=> H3O^+(aq) + OH^-(aq)}$), locking $[\ce{H3O^+}][\ce{OH^-}] = K_w$ and defining the logarithmic $\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w$ scale across all aqueous equilibria.`,
      lectureBlocks: [
        {
          id: 'chem-16-1-kw-ph',
          heading: '1. Autoionization, Temperature Shift of pKw & Dilute Charge Balance',
          bodyTex: String.raw`At $25^\circ\mathrm{C}$ ($\mathrm{p}K_w = 14.00$):
\begin{equation}
\mathrm{pH} = -\log_{10}[\ce{H3O^+}], \qquad \mathrm{pOH} = -\log_{10}[\ce{OH^-}], \qquad \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w = 14.00.
\end{equation}
Because water autoionization is endothermic ($\Delta H^\circ = +55.8\;\mathrm{kJ\cdot mol^{-1}}$), heating water to $50^\circ\mathrm{C}$ raises $K_w \approx 5.48\times 10^{-14}$, making **neutral** water at $50^\circ\mathrm{C}$ sit at $\mathrm{pH} = \mathrm{pOH} = 6.63$ ($[\ce{H3O^+}] = [\ce{OH^-}]$).

For ultra-dilute strong acid ($C_a \le 10^{-6}\;\mathrm{M}$), neglecting water autoionization gives nonsensical $\mathrm{pH} > 7$; exact **charge balance** ($[\ce{H3O^+}] = C_a + \dfrac{K_w}{[\ce{H3O^+}]}$) solves $[\ce{H3O^+}]$ cleanly.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-16-1-1',
          number: 'Example 16.1.1',
          title: 'Exact pH of Ultra-Dilute 1.0 × 10−7 M HCl via Charge Balance',
          promptTex: String.raw`Calculate the exact $\mathrm{pH}$ of $1.0\times 10^{-7}\;\mathrm{M}\;\ce{HCl(aq)}$ at $25^\circ\mathrm{C}$ ($K_w = 1.00\times 10^{-14}$).`,
          stepsNote: String.raw`Why can't $\mathrm{pH}$ be $-\log(10^{-7}) = 7.00$? An acid solution must have $\mathrm{pH} < 7.00$. Solve the charge-balance quadratic.`,
          solutionTex: String.raw`Electroneutrality requires $[\ce{H3O^+}] = [\ce{Cl^-}] + [\ce{OH^-}]$. Writing $x = [\ce{H3O^+}]$ and $[\ce{OH^-}] = \dfrac{K_w}{x}$:
$$x = 1.0\times 10^{-7} + \dfrac{1.00\times 10^{-14}}{x} \implies x^2 - 1.0\times 10^{-7} x - 1.00\times 10^{-14} = 0.$$
Positive root:
$$x = \dfrac{1.0\times 10^{-7} + \sqrt{1.0\times 10^{-14} + 4.0\times 10^{-14}}}{2} = 1.618\times 10^{-7}\;\mathrm{M} \implies \mathrm{pH} = -\log_{10}(1.618\times 10^{-7}) = 6.79.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-16-1-1',
          number: '16.1',
          title: 'pH of Aqueous Ba(OH)2 Solution',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate $[\ce{OH^-}]$, $\mathrm{pOH}$, and $\mathrm{pH}$ of $0.015\;\mathrm{M}\;\ce{Ba(OH)2(aq)}$ at $25^\circ\mathrm{C}$.`,
          hintTex: String.raw`Each mole of strong base $\ce{Ba(OH)2}$ releases **$2\;\mathrm{mol}\;\ce{OH^-}$**.`,
          solutionTex: String.raw`$[\ce{OH^-}] = 2(0.015) = 0.030\;\mathrm{M} \implies \mathrm{pOH} = -\log(0.030) = 1.52 \implies \mathrm{pH} = 14.00 - 1.52 = 12.48$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Water Autoionization & pH',
          formulaTex: String.raw`K_w = [\ce{H3O^+}][\ce{OH^-}] = 1.00\times 10^{-14}\;(25^\circ\mathrm{C}), \qquad \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w`,
          conditionNote: 'Neutrality means [H3O+] = [OH−], which equals pH 7.00 strictly at 25 °C.',
        },
      ],
      commonMistakes: [
        'Forgetting the 2:1 hydroxide stoichiometry in Ca(OH)2, Sr(OH)2, or Ba(OH)2.',
        'Reporting pH = 8.0 for 10^-8 M HCl by ignoring water autoionization.',
      ],
    },
    {
      id: 'chem-16-2',
      chapterNumber: 16,
      sectionCode: '16.2',
      title: 'Weak Acids, Weak Bases, Ka/Kb Equilibria, and Percent Ionization',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-15-2', 'chem-16-1'],
      learningObjectives: [
        String.raw`Calculate $\mathrm{pH}$ and **percent ionization** ($\alpha_{\%} = \dfrac{[\ce{A^-}]_{\mathrm{eq}}}{C_a}\times 100\%$) for weak acids ($K_a$) and weak bases ($K_b$).`,
        String.raw`Show that percent ionization **increases** upon dilution (**Ostwald dilution law**), even as equilibrium $[\ce{H3O^+}]$ falls.`,
        String.raw`Interconvert conjugate acid–base constants rigorously via $K_a \cdot K_b = K_w$ ($\mathrm{p}K_a + \mathrm{p}K_b = 14.00$).`,
      ],
      overviewTex: String.raw`Most organic and inorganic acids ionize only partially in water according to $K_a = \dfrac{[\ce{H3O^+}][\ce{A^-}]}{[\ce{HA}]}$. Weak acids and weak bases form mirror-image RICE problems linked across every conjugate pair by $K_a K_b = K_w$, while **Ostwald's dilution law** shows that diluting a weak electrolyte shifts dissociation toward more ions.`,
      lectureBlocks: [
        {
          id: 'chem-16-2-ka-kb',
          heading: '1. RICE Ka/Kb Solving & Conjugate Reciprocity',
          bodyTex: String.raw`For a weak monoprotic acid $\ce{HA}$ of analytical concentration $C_a$:
\begin{equation}
K_a = \dfrac{x^2}{C_a - x}, \qquad x \approx \sqrt{K_a C_a}\quad \text{whenever } \dfrac{x}{C_a} < 0.05\;\;(C_a > 400 K_a).
\end{equation}
Percent ionization obeys $\%\text{ ionization} = \dfrac{x}{C_a}\times 100\% \approx \sqrt{\dfrac{K_a}{C_a}}\times 100\%$, rising as $C_a^{-1/2}$ upon dilution.

Multiplying the acid dissociation of $\ce{HA}$ by the base hydrolysis of $\ce{A^-}$ yields water autoionization, proving for every conjugate pair:
\begin{equation}
K_a \cdot K_b = K_w = 1.00\times 10^{-14} \iff \mathrm{p}K_a + \mathrm{p}K_b = 14.00.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-16-2-1',
          number: 'Example 16.2.1',
          title: 'Weak Base pH of 0.15 M Methylamine (CH3NH2)',
          promptTex: String.raw`Given $\mathrm{p}K_a(\ce{CH3NH3^+}) = 10.64$ at $25^\circ\mathrm{C}$, calculate $K_b$ for methylamine ($\ce{CH3NH2}$) and the $\mathrm{pH}$ of a $0.15\;\mathrm{M}\;\ce{CH3NH2(aq)}$ solution.`,
          stepsNote: String.raw`First convert conjugate $\mathrm{p}K_a$ to $\mathrm{p}K_b = 14.00 - \mathrm{p}K_a$, then solve the $\ce{OH^-}$ RICE equilibrium.`,
          solutionTex: String.raw`Conjugate base constant:
$$\mathrm{p}K_b = 14.00 - 10.64 = 3.36 \implies K_b = 10^{-3.36} = 4.37\times 10^{-4}.$$
Checking $C_b/K_b = \dfrac{0.15}{4.37\times 10^{-4}} = 343 < 400$, let's solve the quadratic cleanly:
$$\dfrac{x^2}{0.15 - x} = 4.37\times 10^{-4} \implies x^2 + 4.37\times 10^{-4}x - 6.55\times 10^{-5} = 0$$
$$x = [\ce{OH^-}] = 7.88\times 10^{-3}\;\mathrm{M} \implies \mathrm{pOH} = 2.10 \implies \mathrm{pH} = 14.00 - 2.10 = 11.90.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-16-2-1',
          number: '16.2',
          title: 'Weak Acid pH & Percent Ionization of Formic Acid',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the $\mathrm{pH}$ and percent ionization of $0.200\;\mathrm{M}$ formic acid ($\ce{HCOOH}$, $K_a = 1.8\times 10^{-4}$).`,
          hintTex: String.raw`Check $C_a / K_a = 1111 > 400$, so $x \approx \sqrt{K_a C_a}$ is safely within $5\%$.`,
          solutionTex: String.raw`$$x = \sqrt{(1.8\times 10^{-4})(0.200)} = 6.0\times 10^{-3}\;\mathrm{M} \implies \mathrm{pH} = 2.22, \qquad \%\;\text{ion} = \dfrac{6.0\times 10^{-3}}{0.200}\times 100\% = 3.0\%.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Conjugate Acid–Base Reciprocity',
          formulaTex: String.raw`K_a K_b = K_w, \qquad \mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w`,
          conditionNote: 'Applies strictly to conjugate pairs differing by exactly one proton H+.',
        },
      ],
      commonMistakes: [
        'Taking −log([OH−]) and reporting pOH directly as pH for a weak base.',
      ],
    },
    {
      id: 'chem-16-3',
      chapterNumber: 16,
      sectionCode: '16.3',
      title: 'Polyprotic Acids, Salt Hydrolysis, Molecular Acid Trends, and Lewis/HSAB Acids',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-16-2'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation & Bjerrum Diagrams',
          context: 'Trace fractional species α_k(pH) and Sillén log plots for H2CO3, H3PO4, and amino acids.',
        },
        {
          pageId: 'hsab',
          label: 'Hard & Soft Acids and Bases (HSAB)',
          context: 'Classify Lewis acid–base preferences via Pearson hardness η and frontier orbitals.',
        },
      ],
      mathConnections: [
        {
          sectionId: '16-1',
          sectionCode: '16.1',
          label: 'Normalized Partition Fractions',
          context: 'Normalize protonation microstate denominators D([H+]) to obtain alpha_k(pH).',
        },
      ],
      learningObjectives: [
        String.raw`Compute concentrations of all species ($\ce{H2A}$, $\ce{HA^-}$, $\ce{A^{2-}}$) in **polyprotic acids** and use fractional distribution curves $\alpha_k(\mathrm{pH})$, including the amphiprotic rule $\mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$.`,
        String.raw`Predict acidic, basic, or neutral $\mathrm{pH}$ of dissolved **salts** from cation/anion hydrolysis ($K_a$ vs. $K_b$ comparison, plus hydrated acidic metal cations like $[\ce{Fe(H2O)6}]^{3+}$).`,
        String.raw`Explain oxoacid strength (Pauling $m$ terminal oxygens & central electronegativity) and generalize proton transfer to **Lewis electron-pair** acids/bases.`,
      ],
      overviewTex: String.raw`Polyprotic acids ($\ce{H2SO3}$, $\ce{H2CO3}$, $\ce{H3PO4}$) lose protons in stepwise equilibria $K_{a1} \gg K_{a2} \gg K_{a3}$, letting us track exact **speciation fractions** $\alpha_k(\mathrm{pH})$ across any solution $\mathrm{pH}$. Salt hydrolysis follows identical conjugate logic, while **Lewis acid–base theory** broadens acidity to any electron-pair acceptor ($\ce{BF3}$, $\ce{AlCl3}$, transition-metal cations).`,
      lectureBlocks: [
        {
          id: 'chem-16-3-polyprotic-salts',
          heading: '1. Polyprotic Alpha Fractions, Amphiprotic pH & Molecular Acid Strength',
          bodyTex: String.raw`For a diprotic acid $\ce{H2A}$ with denominator $D = [\ce{H^+}]^2 + K_{a1}[\ce{H^+}] + K_{a1}K_{a2}$:
\begin{equation}
\alpha_0 = \dfrac{[\ce{H^+}]^2}{D}, \qquad \alpha_1 = \dfrac{K_{a1}[\ce{H^+}]}{D}, \qquad \alpha_2 = \dfrac{K_{a1}K_{a2}}{D}.
\end{equation}
For pure amphiprotic salt $\ce{NaHA}$ (e.g., $\ce{NaHCO3}$), $\alpha_1$ peaks exactly where $\mathrm{pH} \approx \dfrac{1}{2}(\mathrm{p}K_{a1} + \mathrm{p}K_{a2})$. Notice also that in $\ce{H2A(aq)}$, whenever $K_{a1} \gg K_{a2}$, $[\ce{A^{2-}}] \approx K_{a2}$ regardless of acid concentration $C_a$.

Molecular acid strength rises with:
1. **Binary hydrides ($\ce{HX}$):** across a period, $\mathrm{p}K_a$ drops with electronegativity ($\ce{CH4 < NH3 < H2O < HF}$); down a group, $\mathrm{p}K_a$ drops rapidly as the $\ce{H-X}$ bond weakens ($\ce{HF \ll HCl < HBr < HI}$).
2. **Oxoacids ($\ce{H_nEO_m}$):** increasing terminal non-protonated oxygens ($p = m-n$) strongly stabilizes the conjugate anion ($\ce{HClO < HClO2 < HClO3 < HClO4}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-16-3-1',
          number: 'Example 16.3.1',
          title: 'pH of Sodium Acetate & Salt Hydrolysis Classification',
          promptTex: String.raw`(a) Predict whether aqueous solutions of $\ce{KBr}$, $\ce{NH4Cl}$, $\ce{NaCN}$, and $\ce{NH4F}$ ($K_a(\ce{NH4^+}) = 5.6\times 10^{-10}$, $K_a(\ce{HF}) = 6.8\times 10^{-4}$) are acidic, basic, or neutral. (b) Compute the $\mathrm{pH}$ of $0.25\;\mathrm{M}\;\ce{NaCH3COO(aq)}$ given $K_a(\ce{CH3COOH}) = 1.8\times 10^{-5}$.`,
          stepsNote: String.raw`For $\ce{NH4F}$, compare $K_a(\ce{NH4^+})$ directly against $K_b(\ce{F^-}) = \dfrac{K_w}{K_a(\ce{HF})}$.`,
          solutionTex: String.raw`(a)
- $\ce{KBr}$: strong-base cation ($\ce{K^+}$) + strong-acid anion ($\ce{Br^-}$) $\implies$ **neutral** ($\mathrm{pH}=7$).
- $\ce{NH4Cl}$: weak acid $\ce{NH4^+}$ + neutral $\ce{Cl^-}$ $\implies$ **acidic**.
- $\ce{NaCN}$: neutral $\ce{Na^+}$ + weak base $\ce{CN^-}$ $\implies$ **basic**.
- $\ce{NH4F}$: $K_b(\ce{F^-}) = \dfrac{1.0\times 10^{-14}}{6.8\times 10^{-4}} = 1.5\times 10^{-11} < K_a(\ce{NH4^+})\;(5.6\times 10^{-10}) \implies$ **acidic**.

(b) Acetate hydrolysis $\ce{CH3COO^- + H2O <=> CH3COOH + OH^-}$:
$$K_b(\ce{CH3COO^-}) = \dfrac{1.0\times 10^{-14}}{1.8\times 10^{-5}} = 5.56\times 10^{-10}.$$
$$[\ce{OH^-}] \approx \sqrt{(5.56\times 10^{-10})(0.25)} = 1.18\times 10^{-5}\;\mathrm{M} \implies \mathrm{pOH} = 4.93 \implies \mathrm{pH} = 9.07.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-16-3-1',
          number: '16.3',
          title: 'Amphiprotic pH of Sodium Bicarbonate',
          difficulty: 'Foundational',
          promptTex: String.raw`Carbonic acid has $\mathrm{p}K_{a1} = 6.35$ and $\mathrm{p}K_{a2} = 10.33$. Estimate the $\mathrm{pH}$ of $0.10\;\mathrm{M}\;\ce{NaHCO3(aq)}$ and determine the dominant carbonate species at physiological blood $\mathrm{pH} = 7.40$.`,
          hintTex: String.raw`Use $\mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$ for pure amphiprotic $\ce{HCO3^-}$.`,
          solutionTex: String.raw`Pure $\ce{NaHCO3}$ sits at $\mathrm{pH} \approx \dfrac{6.35 + 10.33}{2} = 8.34$. At blood $\mathrm{pH} = 7.40$, lying between $\mathrm{p}K_{a1}$ and $\mathrm{p}K_{a2}$, the dominant species is **$\ce{HCO3^-}$** ($\alpha_1 \approx 91.8\%$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Amphiprotic Ion pH',
          formulaTex: String.raw`\mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}`,
          conditionNote: 'Accurate when C_a >> K_a1 and K_a2 · C_a >> K_w.',
        },
        {
          name: 'Diprotic Speciation Denominator',
          formulaTex: String.raw`D = [\ce{H^+}]^2 + K_{a1}[\ce{H^+}] + K_{a1}K_{a2}`,
          conditionNote: 'Exact fractional distributions α_0, α_1, α_2 sum identically to 1.',
        },
      ],
      commonMistakes: [
        'Forgetting that HF is a WEAK acid (K_a = 6.8 × 10^-4) due to its unusually strong H–F bond, unlike HCl/HBr/HI.',
        'Using K_a1 instead of K_b = K_w / K_a when calculating the pH of a conjugate-base salt like NaCH3COO.',
      ],
    },
  ],
};

export default chapter;
