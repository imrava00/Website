import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 16,
  title: 'Acids and Bases',
  subtitle: String.raw`Brønsted-Lowry conjugate equilibria and solvent leveling, water autoionization ($K_w$) and exact charge-balance $\mathrm{pH}$, weak acid/base equilibria ($K_a$, $K_b$, Ostwald dilution), polyprotic speciation ($\alpha_k$) and amphiprotic $\mathrm{pH}$, salt and aquo-metal hydrolysis, molecular structure-acidity trends, and Lewis/HSAB acid-base theory.`,
  sections: [
    {
      id: 'chem-16-1',
      chapterNumber: 16,
      sectionCode: '16.1',
      title: String.raw`Brønsted-Lowry Acids and Bases, Water Autoionization ($K_w$), and the $\mathrm{pH}$ Scale`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-5-2', 'chem-15-1'],
      learningObjectives: [
        String.raw`Identify **Brønsted-Lowry conjugate acid-base pairs** differing by one proton ($\ce{H+}$) and compute proton-transfer equilibrium constants via $K_{\mathrm{eq}} = \dfrac{K_a(\text{acid } 1)}{K_a(\text{acid } 2)}$.`,
        String.raw`Explain the **solvent leveling effect** of water on strong acids and strong bases and distinguish leveling from differentiating solvents.`,
        String.raw`Use water autoionization $K_w = [\ce{H3O+}][\ce{OH-}] = 1.00 \times 10^{-14}$ ($25^\circ\mathrm{C}$) and its endothermic temperature shift ($\Delta H^\circ = +55.8\;\mathrm{kJ\cdot mol^{-1}}$) to relate $\mathrm{pH}$, $\mathrm{pOH}$, and neutrality at any temperature.`,
        String.raw`Calculate the exact $\mathrm{pH}$ of ultra-dilute strong acids and strong bases ($C \le 10^{-6}\;\mathrm{M}$) by combining **charge balance** with $K_w$.`,
      ],
      overviewTex: String.raw`In **Brønsted-Lowry theory**, acid-base reactivity is proton transfer from a donor (**acid**) to an acceptor (**base**), coupling every reaction into two conjugate pairs ($\ce{HA}/\ce{A-}$ and $\ce{HB+}/\ce{B}$). Because liquid water is **amphiprotic**, it undergoes slight **autoionization** ($2\ce{H2O(l) <=> H3O+(aq) + OH-(aq)}$) governed by $K_w$, establishing both the logarithmic $\mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w$ scale and an absolute ceiling on acid/base strength in aqueous solution.`,
      lectureBlocks: [
        {
          id: 'chem-16-1-b1',
          heading: '1. Brønsted-Lowry Conjugate Pairs, Equilibrium Direction, and the Solvent Leveling Effect',
          bodyTex: String.raw`Arrhenius defined acids and bases exclusively in water ($\ce{H+}$ and $\ce{OH-}$ producers). **Brønsted and Lowry** (1923) generalized acid-base chemistry to any proton-transfer equilibrium in any solvent or the gas phase:
$$\ce{HA} + \ce{B} \;\ce{<=>}\; \ce{A-} + \ce{HB+}$$
Species that can either donate or accept a proton (such as $\ce{H2O}$, $\ce{HCO3-}$, $\ce{H2PO4-}$, and amino acid zwitterions) are **amphiprotic**. Comparing the two acids $\ce{HA}$ and $\ce{HB+}$ competing for the proton gives the exact equilibrium constant:
$$K_{\mathrm{eq}} = \dfrac{[\ce{A-}][\ce{HB+}]}{[\ce{HA}][\ce{B}]} = \dfrac{K_a(\ce{HA})}{K_a(\ce{HB+})} = 10^{\mathrm{p}K_a(\ce{HB+}) - \mathrm{p}K_a(\ce{HA})}$$
Consequently, every proton-transfer equilibrium favors the **weaker acid and weaker base** (higher $\mathrm{p}K_a$).

In aqueous solution, any acid stronger than hydronium ($\ce{H3O+}$, $\mathrm{p}K_a = 0$) transfers its proton quantitatively to water:
$$\ce{HClO4},\;\ce{HI},\;\ce{HBr},\;\ce{HCl},\;\ce{HNO3},\;\ce{H2SO4}\;(\text{1st proton}) \xrightarrow{\ce{H2O}} 100\%\;\ce{H3O+}$$
Because all six strong acids appear identically strong as $\ce{H3O+}$ in water, water exerts a **leveling effect**: $\ce{H3O+}$ is the strongest acid that can persist in water, and $\ce{OH-}$ is the strongest base (stronger bases such as $\ce{O^{2-}}$, $\ce{H-}$, and $\ce{NH2-}$ convert quantitatively to $\ce{OH-}$). Distinguishing the intrinsic acidities of $\ce{HClO4} > \ce{HI} > \ce{HBr} > \ce{HCl} > \ce{HNO3}$ requires a less basic **differentiating solvent** such as glacial acetic acid ($\ce{CH3COOH}$).`,
        },
        {
          id: 'chem-16-1-b2',
          heading: '2. Water Autoionization ($K_w$), Temperature Shift, and the $\\mathrm{pH}$ Scale',
          bodyTex: String.raw`Pure liquid water conducts a minute electrical current because two water molecules exchange a proton in **autoionization**:
$$2\ce{H2O(l) <=> H3O+(aq) + OH-(aq)}, \qquad K_w = a_{\ce{H3O+}} a_{\ce{OH-}} \approx [\ce{H3O+}][\ce{OH-}]$$
Sørensen's logarithmic **$\mathrm{pH}$ scale** compresses $14+$ orders of magnitude of hydronium activity into a convenient numeric range:
$$\mathrm{pH} \equiv -\log_{10} a_{\ce{H3O+}} \approx -\log_{10}[\ce{H3O+}], \qquad \mathrm{pOH} \equiv -\log_{10}[\ce{OH-}], \qquad \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w$$
Because autoionization is **endothermic** ($\Delta H^\circ = +55.8\;\mathrm{kJ\cdot mol^{-1}}$, the exact reverse of strong-acid/strong-base neutralization), raising temperature drives $K_w$ upward via the van 't Hoff equation:

$$\begin{array}{cccc}
\hline
T\;(^\circ\mathrm{C}) & K_w & \mathrm{p}K_w & \text{Neutral }\mathrm{pH} = \dfrac{1}{2}\mathrm{p}K_w \\
\hline
0 & 1.14 \times 10^{-15} & 14.94 & 7.47 \\
25 & 1.00 \times 10^{-14} & 14.00 & 7.00 \\
37 & 2.39 \times 10^{-14} & 13.62 & 6.81 \\
50 & 5.48 \times 10^{-14} & 13.26 & 6.63 \\
100 & 5.13 \times 10^{-13} & 12.29 & 6.14 \\
\hline
\end{array}$$

Notice a crucial distinction: **neutrality** is defined strictly by $[\ce{H3O+}] = [\ce{OH-}]$, which equals $\mathrm{pH} = 7.00$ only at $25^\circ\mathrm{C}$. Pure water at $100^\circ\mathrm{C}$ has $\mathrm{pH} = 6.14$ yet remains strictly neutral.`,
        },
        {
          id: 'chem-16-1-b3',
          heading: '3. Strong Acids, Strong Bases, and Exact Charge-Balance $\\mathrm{pH}$',
          bodyTex: String.raw`For a moderate concentration ($C_a \ge 10^{-6}\;\mathrm{M}$) of a strong monoprotic acid ($\ce{HCl}$, $\ce{HNO3}$, $\ce{HClO4}$), $[\ce{H3O+}] \approx C_a$ and $\mathrm{pH} = -\log_{10} C_a$. Similarly, for a strong hydroxide base $\ce{M(OH)}_n$ ($\ce{NaOH}$, $\ce{KOH}$ with $n = 1$; $\ce{Ca(OH)2}$, $\ce{Sr(OH)2}$, $\ce{Ba(OH)2}$ with $n = 2$), $[\ce{OH-}] \approx n C_b$ and $\mathrm{pH} = \mathrm{p}K_w + \log_{10}(n C_b)$.

When a strong acid is **ultra-dilute** ($C_a \le 10^{-6}\;\mathrm{M}$), neglecting water autoionization produces the unphysical prediction $\mathrm{pH} > 7$ for an acid. Applying exact **electroneutrality (charge balance)** resolves this cleanly:
$$[\ce{H3O+}] = [\ce{A-}] + [\ce{OH-}] = C_a + \dfrac{K_w}{[\ce{H3O+}]}$$
Multiplying by $[\ce{H3O+}]$ yields a quadratic equation valid at every dilution from $C_a = 0$ to concentrated solutions:
$$[\ce{H3O+}]^2 - C_a[\ce{H3O+}] - K_w = 0 \implies [\ce{H3O+}] = \dfrac{C_a + \sqrt{C_a^2 + 4 K_w}}{2}$$
An identical quadratic holds for $[\ce{OH-}]$ in an ultra-dilute strong base of hydroxide concentration $C_{\ce{OH-}} = n C_b$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-1-ex1',
          number: '16.1.1',
          title: String.raw`Predicting Brønsted-Lowry Equilibrium Constant $K_{\mathrm{eq}}$ from Conjugate $\mathrm{p}K_a$ Values`,
          promptTex: String.raw`Formic acid ($\ce{HCOOH}$) has $\mathrm{p}K_a = 3.74$ and hydrocyanic acid ($\ce{HCN}$) has $\mathrm{p}K_a = 9.21$ at $25^\circ\mathrm{C}$. Write the net Brønsted-Lowry equilibrium between $\ce{HCOOH}$ and $\ce{CN-}$, identify both conjugate pairs, and calculate $K_{\mathrm{eq}}$.`,
          stepsNote: String.raw`Use $K_{\mathrm{eq}} = \dfrac{K_a(\text{reactant acid})}{K_a(\text{product acid})} = 10^{\mathrm{p}K_a(\text{product}) - \mathrm{p}K_a(\text{reactant})}$.`,
          solutionTex: String.raw`$$\ce{HCOOH(aq) + CN-(aq) <=> HCOO-(aq) + HCN(aq)}$$
- Conjugate pairs: $\ce{HCOOH}/\ce{HCOO-}$ (stronger acid / weaker base) and $\ce{HCN}/\ce{CN-}$ (weaker acid / stronger base).
- Equilibrium constant:
$$K_{\mathrm{eq}} = \dfrac{K_a(\ce{HCOOH})}{K_a(\ce{HCN})} = 10^{9.21 - 3.74} = 10^{5.47} = 2.95 \times 10^5$$
Because $K_{\mathrm{eq}} \gg 1$, proton transfer proceeds essentially to completion toward the weaker acid ($\ce{HCN}$).`,
        },
        {
          id: 'chem-16-1-ex2',
          number: '16.1.2',
          title: String.raw`Neutral $\mathrm{pH}$ of Pure Water at Physiological Temperature ($37^\circ\mathrm{C}$) via van 't Hoff`,
          promptTex: String.raw`Given $K_w = 1.00 \times 10^{-14}$ at $25.0^\circ\mathrm{C}$ ($298.15\;\mathrm{K}$) and $\Delta H^\circ = +55.8\;\mathrm{kJ\cdot mol^{-1}}$ for water autoionization, calculate $K_w$, $\mathrm{p}K_w$, and the neutral $\mathrm{pH}$ of pure water at human body temperature ($37.0^\circ\mathrm{C} = 310.15\;\mathrm{K}$).`,
          stepsNote: String.raw`Apply the integrated van 't Hoff equation $\ln\!\left(\dfrac{K_{w,2}}{K_{w,1}}\right) = -\dfrac{\Delta H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$.`,
          solutionTex: String.raw`$$\ln\!\left(\dfrac{K_w(310.15\;\mathrm{K})}{1.00 \times 10^{-14}}\right) = -\dfrac{55800\;\mathrm{J\cdot mol^{-1}}}{8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}}\left(\dfrac{1}{310.15} - \dfrac{1}{298.15}\right)$$
$$= -(6711.2)(-1.2977 \times 10^{-4}) = +0.8709$$
$$K_w(37^\circ\mathrm{C}) = (1.00 \times 10^{-14})\,e^{0.8709} = 2.39 \times 10^{-14}$$
$$\mathrm{p}K_w = -\log_{10}(2.39 \times 10^{-14}) = 13.62 \implies \mathrm{pH}_{\mathrm{neutral}} = \dfrac{13.62}{2} = 6.81$$
At $37^\circ\mathrm{C}$, human arterial blood ($\mathrm{pH} = 7.40$) sits $0.59$ units above neutrality, not $0.40$ units.`,
        },
        {
          id: 'chem-16-1-ex3',
          number: '16.1.3',
          title: String.raw`Exact $\mathrm{pH}$ of Ultra-Dilute $1.00 \times 10^{-7}\;\mathrm{M}$ $\ce{HCl(aq)}$ via Charge Balance`,
          promptTex: String.raw`Calculate the exact $[\ce{H3O+}]$, $[\ce{OH-}]$, and $\mathrm{pH}$ of $1.00 \times 10^{-7}\;\mathrm{M}$ $\ce{HCl(aq)}$ at $25^\circ\mathrm{C}$ ($K_w = 1.00 \times 10^{-14}$).`,
          stepsNote: String.raw`Ignoring water autoionization gives $\mathrm{pH} = 7.00$, which is impossible for an acidic solution. Solve the charge-balance quadratic.`,
          solutionTex: String.raw`Electroneutrality requires $[\ce{H3O+}] = [\ce{Cl-}] + [\ce{OH-}]$. Setting $x = [\ce{H3O+}]$ and $[\ce{OH-}] = \dfrac{K_w}{x}$:
$$x = 1.00 \times 10^{-7} + \dfrac{1.00 \times 10^{-14}}{x} \implies x^2 - (1.00 \times 10^{-7})x - 1.00 \times 10^{-14} = 0$$
Taking the positive root:
$$x = \dfrac{1.00 \times 10^{-7} + \sqrt{(1.00 \times 10^{-7})^2 + 4(1.00 \times 10^{-14})}}{2} = \dfrac{(1 + \sqrt{5}) \times 10^{-7}}{2} = 1.618 \times 10^{-7}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(1.618 \times 10^{-7}) = 6.79, \qquad [\ce{OH-}] = \dfrac{1.00 \times 10^{-14}}{1.618 \times 10^{-7}} = 6.18 \times 10^{-8}\;\mathrm{M}$$
Notice that $\ce{HCl}$ suppresses water's autoionization contribution from $1.00 \times 10^{-7}\;\mathrm{M}$ down to $6.18 \times 10^{-8}\;\mathrm{M}$ by Le Chatelier's principle.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-1-pp1',
          number: '16.1.1',
          title: String.raw`$\mathrm{pH}$ and $\mathrm{pOH}$ of Aqueous $\ce{Ba(OH)2}$ Solution`,
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate $[\ce{OH-}]$, $\mathrm{pOH}$, and $\mathrm{pH}$ of $0.015\;\mathrm{M}$ $\ce{Ba(OH)2(aq)}$ at $25^\circ\mathrm{C}$.`,
          hintTex: String.raw`Each mole of completely dissociated $\ce{Ba(OH)2}$ releases $2\;\mathrm{mol}$ of $\ce{OH-}$.`,
          solutionTex: String.raw`$$[\ce{OH-}] = 2(0.015\;\mathrm{M}) = 0.030\;\mathrm{M}$$
$$\mathrm{pOH} = -\log_{10}(0.030) = 1.52 \implies \mathrm{pH} = 14.00 - 1.52 = 12.48$$`,
        },
        {
          id: 'chem-16-1-pp2',
          number: '16.1.2',
          title: String.raw`Exact $\mathrm{pH}$ of Ultra-Dilute $2.00 \times 10^{-8}\;\mathrm{M}$ $\ce{NaOH(aq)}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Calculate the exact $[\ce{OH-}]$, $\mathrm{pOH}$, and $\mathrm{pH}$ of $2.00 \times 10^{-8}\;\mathrm{M}$ $\ce{NaOH(aq)}$ at $25^\circ\mathrm{C}$ ($K_w = 1.00 \times 10^{-14}$).`,
          hintTex: String.raw`Write charge balance $[\ce{OH-}] = [\ce{Na+}] + [\ce{H3O+}] = C_b + \dfrac{K_w}{[\ce{OH-}]}$ and solve the quadratic for $[\ce{OH-}]$.`,
          solutionTex: String.raw`Setting $y = [\ce{OH-}]$:
$$y^2 - (2.00 \times 10^{-8})y - 1.00 \times 10^{-14} = 0$$
$$y = \dfrac{2.00 \times 10^{-8} + \sqrt{4.00 \times 10^{-16} + 4.00 \times 10^{-14}}}{2} = 1.105 \times 10^{-7}\;\mathrm{M}$$
$$\mathrm{pOH} = -\log_{10}(1.105 \times 10^{-7}) = 6.96 \implies \mathrm{pH} = 14.00 - 6.96 = 7.04$$`,
        },
        {
          id: 'chem-16-1-pp3',
          number: '16.1.3',
          title: String.raw`Deriving the Exact Charge-Balance Formula and Proving Strict Acidity for Any $C_a > 0$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a strong monoprotic acid $\ce{HA}$ of analytical molarity $C_a > 0$ in pure water, combine mass balance, charge balance, and $K_w$ to derive $[\ce{H3O+}] = \dfrac{C_a + \sqrt{C_a^2 + 4K_w}}{2}$. Then prove rigorously that (a) $[\ce{H3O+}] > \sqrt{K_w}$ for every $C_a > 0$, and (b) $[\ce{H3O+}] \to C_a$ whenever $C_a \gg \sqrt{K_w}$.`,
          hintTex: String.raw`Use $\sqrt{C_a^2 + 4K_w} > \sqrt{4K_w} = 2\sqrt{K_w}$ for part (a), and factor out $C_a$ inside the square root for part (b).`,
          solutionTex: String.raw`Complete dissociation gives mass balance $[\ce{A-}] = C_a$. Charge balance gives $[\ce{H3O+}] = [\ce{A-}] + [\ce{OH-}] = C_a + \dfrac{K_w}{[\ce{H3O+}]}$, yielding $[\ce{H3O+}]^2 - C_a[\ce{H3O+}] - K_w = 0$. Since $[\ce{H3O+}] > 0$, only the positive root is physical:
$$[\ce{H3O+}] = \dfrac{C_a + \sqrt{C_a^2 + 4 K_w}}{2}$$
**(a) Strict Acidity:** For every $C_a > 0$, $\sqrt{C_a^2 + 4K_w} > 2\sqrt{K_w}$, so:
$$[\ce{H3O+}] > \dfrac{0 + 2\sqrt{K_w}}{2} = \sqrt{K_w}$$
proving $\mathrm{pH} < \dfrac{1}{2}\mathrm{p}K_w$ at every nonzero strong-acid concentration.

**(b) Concentrated Limit ($C_a \gg \sqrt{K_w}$):**
$$[\ce{H3O+}] = \dfrac{C_a}{2}\left(1 + \sqrt{1 + \dfrac{4K_w}{C_a^2}}\right) \approx \dfrac{C_a}{2}\left(1 + 1 + \dfrac{2K_w}{C_a^2}\right) = C_a + \dfrac{K_w}{C_a} \to C_a$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Brønsted-Lowry Proton-Transfer Constant',
          formulaTex: String.raw`K_{\mathrm{eq}} = \dfrac{K_a(\ce{HA})}{K_a(\ce{HB+})} = 10^{\mathrm{p}K_a(\ce{HB+}) - \mathrm{p}K_a(\ce{HA})}`,
          conditionNote: String.raw`Equilibrium always favors the weaker acid (larger $\mathrm{p}K_a$).`,
        },
        {
          name: 'Water Autoionization and $\\mathrm{pH}$ Scale',
          formulaTex: String.raw`K_w = [\ce{H3O+}][\ce{OH-}], \qquad \mathrm{pH} = -\log_{10}[\ce{H3O+}], \qquad \mathrm{pH} + \mathrm{pOH} = \mathrm{p}K_w`,
          conditionNote: String.raw`At $25^\circ\mathrm{C}$, $K_w = 1.00 \times 10^{-14}$ and $\mathrm{p}K_w = 14.00$; neutrality means $[\ce{H3O+}] = [\ce{OH-}] = \sqrt{K_w}$.`,
        },
        {
          name: 'Exact Strong-Acid Charge Balance',
          formulaTex: String.raw`[\ce{H3O+}] = \dfrac{C_a + \sqrt{C_a^2 + 4 K_w}}{2}`,
          conditionNote: String.raw`Required whenever $C_a \le 10^{-6}\;\mathrm{M}$; identical form holds for $[\ce{OH-}]$ in ultra-dilute strong bases.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting the $2:1$ hydroxide stoichiometry in strong dibasic hydroxides such as $\ce{Ca(OH)2}$, $\ce{Sr(OH)2}$, and $\ce{Ba(OH)2}$.`,
        String.raw`Reporting $\mathrm{pH} = 8.00$ for $1.0 \times 10^{-8}\;\mathrm{M}$ $\ce{HCl}$ by ignoring water autoionization.`,
        String.raw`Assuming neutral water always has $\mathrm{pH} = 7.00$ regardless of temperature; at $37^\circ\mathrm{C}$ neutral water sits at $\mathrm{pH} = 6.81$.`,
      ],
    },
    {
      id: 'chem-16-2',
      chapterNumber: 16,
      sectionCode: '16.2',
      title: String.raw`Weak Acids, Weak Bases, Conjugate Reciprocity ($K_a K_b = K_w$), and Ostwald's Dilution Law`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-15-2', 'chem-16-1'],
      learningObjectives: [
        String.raw`Solve weak-acid ($K_a$) and weak-base ($K_b$) RICE equilibria using both the $5\%$ approximation ($\dfrac{C}{K} > 400$) and the exact quadratic formula.`,
        String.raw`Derive and apply **Ostwald's dilution law** ($K_a = \dfrac{\alpha^2 C_a}{1 - \alpha}$) to explain why percent ionization increases upon dilution even as $[\ce{H3O+}]$ decreases.`,
        String.raw`Interconvert conjugate acid-base equilibrium constants via $K_a K_b = K_w$ ($\mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w$).`,
        String.raw`Include water autoionization in very dilute or very weak acids using $[\ce{H3O+}] \approx \sqrt{K_a C_a + K_w}$ and solve mixtures of weak acids via charge balance.`,
      ],
      overviewTex: String.raw`Unlike strong acids, most carboxylic acids, phenols, hydrofluoric acid, and organic amines ionize only partially in water, establishing dynamic equilibria governed by $K_a$ or $K_b$. Every conjugate acid-base pair is locked together by $K_a K_b = K_w$, while **Ostwald's dilution law** reveals the counterintuitive Le Chatelier consequence that diluting a weak acid drives its **fractional ionization** $\alpha$ steadily upward toward $100\%$.`,
      lectureBlocks: [
        {
          id: 'chem-16-2-b1',
          heading: '1. Weak Acid ($K_a$) and Weak Base ($K_b$) Equilibria: $5\\%$ Rule vs. Exact Solutions',
          bodyTex: String.raw`A weak monoprotic acid $\ce{HA}$ of analytical molarity $C_a$ establishes the dissociation equilibrium:
$$\ce{HA(aq) + H2O(l) <=> H3O+(aq) + A-(aq)}, \qquad K_a = \dfrac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]} = \dfrac{x^2}{C_a - x}$$
Likewise, a weak molecular base $\ce{B}$ of analytical molarity $C_b$ hydrolyzes water according to:
$$\ce{B(aq) + H2O(l) <=> BH+(aq) + OH-(aq)}, \qquad K_b = \dfrac{[\ce{BH+}][\ce{OH-}]}{[\ce{B}]} = \dfrac{y^2}{C_b - y}$$

$$\begin{array}{lclcl}
\hline
\textbf{Weak Acid} & K_a & \mathrm{p}K_a & \textbf{Weak Base} & K_b\;(\mathrm{p}K_b) \\
\hline
\ce{HClO2} & 1.1 \times 10^{-2} & 1.96 & \ce{(CH3)2NH} & 5.4 \times 10^{-4}\;(3.27) \\
\ce{HF} & 6.8 \times 10^{-4} & 3.17 & \ce{CH3NH2} & 4.4 \times 10^{-4}\;(3.36) \\
\ce{HCOOH} & 1.8 \times 10^{-4} & 3.74 & \ce{NH3} & 1.8 \times 10^{-5}\;(4.74) \\
\ce{CH3COOH} & 1.8 \times 10^{-5} & 4.74 & \ce{C5H5N}\text{ (pyridine)} & 1.7 \times 10^{-9}\;(8.77) \\
\ce{HCN} & 6.2 \times 10^{-10} & 9.21 & \ce{C6H5NH2}\text{ (aniline)} & 4.3 \times 10^{-10}\;(9.37) \\
\hline
\end{array}$$

Three regimes govern accurate solving of $x = [\ce{H3O+}]$:
- **Standard $5\%$ Approximation** ($C_a > 400 K_a$ and $K_a C_a > 100 K_w$): neglect $x$ against $C_a$, giving $x \approx \sqrt{K_a C_a}$.
- **Moderate Ionization** ($C_a \le 400 K_a$, $K_a C_a > 100 K_w$): solve the exact quadratic $x^2 + K_a x - K_a C_a = 0$, giving $x = \dfrac{-K_a + \sqrt{K_a^2 + 4 K_a C_a}}{2}$.
- **Ultra-Dilute or Very Weak Acid** ($K_a C_a \le 100 K_w$): water autoionization is comparable to acid ionization; combining charge balance $[\ce{H3O+}] = [\ce{A-}] + [\ce{OH-}]$ with mass balance gives the exact cubic equation $x^3 + K_a x^2 - (K_a C_a + K_w)x - K_a K_w = 0$, which reduces cleanly whenever $x \ll C_a$ to:
$$[\ce{H3O+}] \approx \sqrt{K_a C_a + K_w}$$`,
        },
        {
          id: 'chem-16-2-b2',
          heading: '2. Ostwald’s Dilution Law and Percent Ionization',
          bodyTex: String.raw`Define the **degree (fraction) of ionization** $\alpha \equiv \dfrac{[\ce{A-}]_{\mathrm{eq}}}{C_a}$ (and percent ionization $\alpha_{\%} = 100\alpha$). Expressing $[\ce{HA}] = C_a(1 - \alpha)$ and $[\ce{H3O+}] = [\ce{A-}] = \alpha C_a$ yields **Ostwald's dilution law**:
$$K_a = \dfrac{\alpha^2 C_a}{1 - \alpha}$$
In the weakly ionized regime ($\alpha \ll 1$), this simplifies to:
$$\alpha \approx \sqrt{\dfrac{K_a}{C_a}} \propto C_a^{-1/2}, \qquad [\ce{H3O+}] = \alpha C_a \approx \sqrt{K_a C_a} \propto C_a^{+1/2}$$
Diluting a weak acid solution by a factor of $100$ lowers $[\ce{H3O+}]$ by a factor of $10$ (raising $\mathrm{pH}$ by $+1.00$ unit, rather than $+2.00$ as in a strong acid), while simultaneously **multiplying percent ionization by $10$**. Physically, dilution lowers the ion concentration product $Q = \dfrac{[\ce{H3O+}][\ce{A-}]}{[\ce{HA}]}$ proportionally to $C_a$ (two dissolved product particles vs. one reactant particle), so Le Chatelier's principle drives dissociation forward. In the infinite-dilution limit ($C_a \to 0$), $\alpha \to 1$ and every weak electrolyte becomes $100\%$ ionized (measured experimentally via molar conductivity $\alpha = \dfrac{\Lambda_m}{\Lambda_m^\circ}$).`,
        },
        {
          id: 'chem-16-2-b3',
          heading: '3. Conjugate Reciprocity ($K_a K_b = K_w$) and Weak-Acid Mixtures',
          bodyTex: String.raw`Summing the acid dissociation of $\ce{HA}$ and the base hydrolysis of its conjugate $\ce{A-}$ cancels both $\ce{HA}$ and $\ce{A-}$ cleanly:
$$\begin{aligned}
\ce{HA(aq) + H2O(l)} &\;\ce{<=>}\; \ce{H3O+(aq) + A-(aq)} && K_a \\
\ce{A-(aq) + H2O(l)} &\;\ce{<=>}\; \ce{HA(aq) + OH-(aq)} && K_b \\
\hline
2\ce{H2O(l)} &\;\ce{<=>}\; \ce{H3O+(aq) + OH-(aq)} && K_w = K_a K_b
\end{aligned}$$
Taking $-\log_{10}$ of both sides yields the universal **conjugate reciprocity law**:
$$K_a \cdot K_b = K_w, \qquad \mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w = 14.00\;(25^\circ\mathrm{C})$$
The stronger an acid (smaller $\mathrm{p}K_a$), the weaker its conjugate base (larger $\mathrm{p}K_b$).

When two weak acids $\ce{HA}_1$ (concentration $C_1$, constant $K_{a1}$) and $\ce{HA}_2$ ($C_2$, $K_{a2}$) are mixed in the same solution, charge balance gives $[\ce{H3O+}] = [\ce{A}_1^-] + [\ce{A}_2^-] + [\ce{OH-}]$. Whenever both acids remain mostly undissociated ($[\ce{HA}_i] \approx C_i$), multiplying by $[\ce{H3O+}]$ produces the compact additive formula:
$$[\ce{H3O+}] \approx \sqrt{K_{a1} C_1 + K_{a2} C_2 + K_w}$$
If $K_{a1} C_1 \gg K_{a2} C_2$, the stronger acid completely dominates $[\ce{H3O+}]$, suppressing the weaker acid's ionization to $[\ce{A}_2^-] \approx \dfrac{K_{a2} C_2}{[\ce{H3O+}]}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-2-ex1',
          number: '16.2.1',
          title: String.raw`Weak Base $\mathrm{pH}$ of $0.150\;\mathrm{M}$ Methylamine ($\ce{CH3NH2}$) via Exact Quadratic`,
          promptTex: String.raw`Given $\mathrm{p}K_a(\ce{CH3NH3+}) = 10.64$ at $25^\circ\mathrm{C}$, calculate $K_b$ for methylamine ($\ce{CH3NH2}$) and the $\mathrm{pH}$ and percent ionization of a $0.150\;\mathrm{M}$ $\ce{CH3NH2(aq)}$ solution.`,
          stepsNote: String.raw`Convert $\mathrm{p}K_a$ to $K_b$ using $\mathrm{p}K_a + \mathrm{p}K_b = 14.00$, check $\dfrac{C_b}{K_b}$ against $400$, and solve the quadratic.`,
          solutionTex: String.raw`**Conjugate Base Constant:**
$$\mathrm{p}K_b = 14.00 - 10.64 = 3.36 \implies K_b = 10^{-3.36} = 4.37 \times 10^{-4}$$
Check the $5\%$ criterion: $\dfrac{C_b}{K_b} = \dfrac{0.150}{4.37 \times 10^{-4}} = 344 < 400$, so we solve the exact quadratic for $y = [\ce{OH-}]$:
$$\dfrac{y^2}{0.150 - y} = 4.365 \times 10^{-4} \implies y^2 + (4.365 \times 10^{-4})y - 6.548 \times 10^{-5} = 0$$
$$y = \dfrac{-4.365 \times 10^{-4} + \sqrt{(4.365 \times 10^{-4})^2 + 4(6.548 \times 10^{-5})}}{2} = 7.88 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pOH} = -\log_{10}(7.88 \times 10^{-3}) = 2.10 \implies \mathrm{pH} = 14.00 - 2.10 = 11.90$$
$$\alpha_{\%} = \dfrac{7.88 \times 10^{-3}}{0.150} \times 100\% = 5.25\%$$
(The $5\%$ approximation would have yielded $8.09 \times 10^{-3}\;\mathrm{M}$, overestimating $[\ce{OH-}]$ by $2.7\%$.)`,
        },
        {
          id: 'chem-16-2-ex2',
          number: '16.2.2',
          title: String.raw`Ostwald Dilution Comparison for $0.200\;\mathrm{M}$ vs. $2.00 \times 10^{-3}\;\mathrm{M}$ Formic Acid`,
          promptTex: String.raw`Formic acid ($\ce{HCOOH}$) has $K_a = 1.80 \times 10^{-4}$ at $25^\circ\mathrm{C}$. Calculate the exact $\mathrm{pH}$ and percent ionization at (a) $C_a = 0.200\;\mathrm{M}$ and (b) $C_a = 2.00 \times 10^{-3}\;\mathrm{M}$ ($100$-fold dilution).`,
          stepsNote: String.raw`Solve $x^2 + K_a x - K_a C_a = 0$ at both concentrations to observe Ostwald's dilution law directly.`,
          solutionTex: String.raw`**(a) Concentrated ($C_a = 0.200\;\mathrm{M}$, $\dfrac{C_a}{K_a} = 1111 > 400$):**
$$x_{\mathrm{exact}} = \dfrac{-1.80 \times 10^{-4} + \sqrt{(1.80 \times 10^{-4})^2 + 4(1.80 \times 10^{-4})(0.200)}}{2} = 5.91 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(5.91 \times 10^{-3}) = 2.23, \qquad \alpha_{\%} = \dfrac{5.91 \times 10^{-3}}{0.200} \times 100\% = 2.96\%$$

**(b) $100$-Fold Diluted ($C_a = 2.00 \times 10^{-3}\;\mathrm{M}$, $\dfrac{C_a}{K_a} = 11.1 \ll 400$):**
$$x_{\mathrm{exact}} = \dfrac{-1.80 \times 10^{-4} + \sqrt{(1.80 \times 10^{-4})^2 + 4(1.80 \times 10^{-4})(2.00 \times 10^{-3})}}{2} = 5.17 \times 10^{-4}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(5.17 \times 10^{-4}) = 3.29, \qquad \alpha_{\%} = \dfrac{5.17 \times 10^{-4}}{2.00 \times 10^{-3}} \times 100\% = 25.8\%$$
Diluting $100$-fold drops $[\ce{H3O+}]$ by roughly $11.4$-fold (increasing $\mathrm{pH}$ by $+1.06$) while boosting percent ionization nearly $9$-fold from $2.96\%$ to $25.8\%$.`,
        },
        {
          id: 'chem-16-2-ex3',
          number: '16.2.3',
          title: String.raw`Exact $\mathrm{pH}$ of Very Dilute Hydrocyanic Acid ($1.00 \times 10^{-5}\;\mathrm{M}$ $\ce{HCN}$) Including Water Autoionization`,
          promptTex: String.raw`Calculate the $\mathrm{pH}$ of $1.00 \times 10^{-5}\;\mathrm{M}$ $\ce{HCN(aq)}$ ($K_a = 6.2 \times 10^{-10}$) at $25^\circ\mathrm{C}$, comparing the naive weak-acid formula $\sqrt{K_a C_a}$ against the charge-balance result $\sqrt{K_a C_a + K_w}$.`,
          stepsNote: String.raw`Check $K_a C_a = 6.2 \times 10^{-15}$, which is actually smaller than $K_w = 1.00 \times 10^{-14}$, making water autoionization mandatory.`,
          solutionTex: String.raw`**Naive Formula (Ignoring Water Autoionization):**
$$x_{\mathrm{naive}} = \sqrt{(6.2 \times 10^{-10})(1.00 \times 10^{-5})} = 7.87 \times 10^{-8}\;\mathrm{M} \implies \mathrm{pH}_{\mathrm{naive}} = 7.10$$
Predicting $\mathrm{pH} = 7.10 > 7.00$ for an acid solution is physically impossible.

**Including Water Autoionization ($x \ll C_a$):**
$$[\ce{H3O+}] = \sqrt{K_a C_a + K_w} = \sqrt{6.2 \times 10^{-15} + 1.00 \times 10^{-14}} = \sqrt{1.62 \times 10^{-14}} = 1.27 \times 10^{-7}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(1.27 \times 10^{-7}) = 6.90$$
Check consistency: $[\ce{CN-}] = \dfrac{K_a C_a}{[\ce{H3O+}]} = 4.87 \times 10^{-8}\;\mathrm{M} \ll C_a = 1.00 \times 10^{-5}\;\mathrm{M}$ ($0.49\%$ ionized), confirming the approximation $[\ce{HCN}] \approx C_a$ is exact to three significant figures.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-2-pp1',
          number: '16.2.1',
          title: String.raw`$\mathrm{pH}$ and Percent Ionization of $0.200\;\mathrm{M}$ Acetic Acid`,
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the $\mathrm{pH}$ and percent ionization of $0.200\;\mathrm{M}$ acetic acid ($\ce{CH3COOH}$, $K_a = 1.80 \times 10^{-5}$) at $25^\circ\mathrm{C}$.`,
          hintTex: String.raw`Verify $\dfrac{C_a}{K_a} = 1.11 \times 10^4 \gg 400$, so $x \approx \sqrt{K_a C_a}$ is highly accurate.`,
          solutionTex: String.raw`$$x = \sqrt{(1.80 \times 10^{-5})(0.200)} = 1.90 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(1.90 \times 10^{-3}) = 2.72, \qquad \alpha_{\%} = \dfrac{1.90 \times 10^{-3}}{0.200} \times 100\% = 0.95\%$$`,
        },
        {
          id: 'chem-16-2-pp2',
          number: '16.2.2',
          title: String.raw`Determining $K_a$ and $\mathrm{p}K_a$ of Aspirin from Measured $\mathrm{pH}$`,
          difficulty: 'Standard',
          promptTex: String.raw`A $0.0150\;\mathrm{M}$ aqueous solution of acetylsalicylic acid (aspirin, a monoprotic weak acid $\ce{HA}$) has a measured $\mathrm{pH}$ of $2.66$ at $25^\circ\mathrm{C}$. Calculate its $K_a$, $\mathrm{p}K_a$, and percent ionization.`,
          hintTex: String.raw`Find $x = [\ce{H3O+}] = [\ce{A-}] = 10^{-\mathrm{pH}}$ and substitute into $K_a = \dfrac{x^2}{C_a - x}$ without neglecting $x$.`,
          solutionTex: String.raw`$$x = 10^{-2.66} = 2.19 \times 10^{-3}\;\mathrm{M}$$
$$[\ce{HA}]_{\mathrm{eq}} = 0.0150 - 0.00219 = 0.01281\;\mathrm{M}$$
$$K_a = \dfrac{(2.188 \times 10^{-3})^2}{0.01281} = 3.74 \times 10^{-4}, \qquad \mathrm{p}K_a = -\log_{10}(3.74 \times 10^{-4}) = 3.43$$
$$\alpha_{\%} = \dfrac{2.19 \times 10^{-3}}{0.0150} \times 100\% = 14.6\%$$`,
        },
        {
          id: 'chem-16-2-pp3',
          number: '16.2.3',
          title: String.raw`Deriving the Exact Cubic Equation for a Weak Monoprotic Acid in Water`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a weak monoprotic acid $\ce{HA}$ of analytical molarity $C_a$ and dissociation constant $K_a$ in water ($K_w$), write the mass balance, charge balance, $K_a$, and $K_w$ equations. Eliminate $[\ce{HA}]$, $[\ce{A-}]$, and $[\ce{OH-}]$ to derive the exact cubic equation in $x = [\ce{H3O+}]$, and show how it simplifies to (a) $x^2 + K_a x - K_a C_a = 0$ and (b) $x = \sqrt{K_a C_a + K_w}$.`,
          hintTex: String.raw`From $K_a$ and mass balance $C_a = [\ce{HA}] + [\ce{A-}]$, express $[\ce{A-}] = \dfrac{K_a C_a}{x + K_a}$, then substitute into charge balance $x = [\ce{A-}] + \dfrac{K_w}{x}$.`,
          solutionTex: String.raw`From $K_a = \dfrac{x[\ce{A-}]}{[\ce{HA}]}$ and mass balance $[\ce{HA}] = C_a - [\ce{A-}]$:
$$[\ce{A-}] = \dfrac{K_a C_a}{x + K_a}$$
Substituting $[\ce{A-}]$ and $[\ce{OH-}] = \dfrac{K_w}{x}$ into charge balance $x = [\ce{A-}] + [\ce{OH-}]$:
$$x = \dfrac{K_a C_a}{x + K_a} + \dfrac{K_w}{x}$$
Multiplying through by $x(x + K_a)$ yields the **exact cubic equation**:
$$x^3 + K_a x^2 - (K_a C_a + K_w)x - K_a K_w = 0$$
**(a) Neglecting water autoionization ($K_w \to 0$):** dividing by $x > 0$ gives the standard weak-acid quadratic $x^2 + K_a x - K_a C_a = 0$.

**(b) Very weak / dilute acid ($K_a \ll x$, so $x + K_a \approx x$):** the charge-balance equation directly becomes $x = \dfrac{K_a C_a}{x} + \dfrac{K_w}{x}$, yielding $x = \sqrt{K_a C_a + K_w}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Weak Acid and Weak Base Quadratic',
          formulaTex: String.raw`K_a = \dfrac{x^2}{C_a - x} \implies x = \dfrac{-K_a + \sqrt{K_a^2 + 4 K_a C_a}}{2} \approx \sqrt{K_a C_a}\;\;(C_a > 400 K_a)`,
          conditionNote: String.raw`Replace $K_a, C_a, x$ with $K_b, C_b, [\ce{OH-}]$ for weak bases; include $+K_w$ if $K_a C_a \le 100 K_w$.`,
        },
        {
          name: 'Ostwald Dilution Law',
          formulaTex: String.raw`K_a = \dfrac{\alpha^2 C_a}{1 - \alpha}, \qquad \alpha \approx \sqrt{\dfrac{K_a}{C_a}} \quad (\alpha \ll 1)`,
          conditionNote: String.raw`Percent ionization $\alpha_{\%} = 100\alpha$ rises upon dilution even as $[\ce{H3O+}]$ decreases.`,
        },
        {
          name: 'Conjugate Acid-Base Reciprocity',
          formulaTex: String.raw`K_a \cdot K_b = K_w, \qquad \mathrm{p}K_a + \mathrm{p}K_b = \mathrm{p}K_w`,
          conditionNote: String.raw`Applies strictly to conjugate pairs differing by exactly one proton ($\ce{H+}$).`,
        },
        {
          name: 'Weak-Acid Mixture Approximation',
          formulaTex: String.raw`[\ce{H3O+}] \approx \sqrt{K_{a1} C_1 + K_{a2} C_2 + K_w}`,
          conditionNote: String.raw`Valid whenever both weak acids remain mostly undissociated ($[\ce{HA}_i] \approx C_i$).`,
        },
      ],
      commonMistakes: [
        String.raw`Taking $-\log_{10}([\ce{OH-}])$ and reporting $\mathrm{pOH}$ directly as $\mathrm{pH}$ for a weak base.`,
        String.raw`Applying $x \approx \sqrt{K_a C_a}$ when $\dfrac{C_a}{K_a} < 400$ (percent ionization $> 5\%$), introducing large error.`,
        String.raw`Assuming $K_{a1} K_{b1} = K_w$ for a polyprotic acid; for $\ce{H2CO3}$, $K_{a1}$ pairs with $K_{b2}$ of $\ce{HCO3-}$, while $K_{a2}$ pairs with $K_{b1}$ of $\ce{CO3^{2-}}$.`,
      ],
    },
    {
      id: 'chem-16-3',
      chapterNumber: 16,
      sectionCode: '16.3',
      title: String.raw`Polyprotic Acids, Fractional Speciation ($\alpha_k$), and Amphiprotic Equilibria`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-2'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Trace fractional species $\alpha_k(\mathrm{pH})$ and Sillén log plots for $\ce{H2CO3}$, $\ce{H3PO4}$, and amino acids.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '16-1',
          sectionCode: '16.1',
          label: 'Normalized Partition Fractions',
          context: String.raw`Normalize protonation microstate denominators $D([\ce{H+}])$ to obtain $\alpha_k(\mathrm{pH})$.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain why successive acid constants satisfy $K_{a1} \gg K_{a2} \gg K_{a3}$ and calculate all equilibrium species concentrations in diprotic and triprotic acid solutions (including sulfuric acid $\ce{H2SO4}$).`,
        String.raw`Derive and evaluate **fractional distribution functions** $\alpha_k(\mathrm{pH})$ for diprotic and triprotic systems and locate speciation crossovers at $\mathrm{pH} = \mathrm{p}K_{ak}$.`,
        String.raw`Derive the exact **amphiprotic $\mathrm{pH}$ equation** $[\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$, verify when $\mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$ holds, and determine amino acid **isoelectric points** ($\mathrm{p}I$).`,
      ],
      overviewTex: String.raw`**Polyprotic acids** ($\ce{H2CO3}$, $\ce{H2SO4}$, $\ce{H3PO4}$, and biological amino acids) release protons in stepwise equilibria characterized by $K_{a1} \gg K_{a2} \gg K_{a3}$. Expressing each species as a normalized **speciation fraction** $\alpha_k(\mathrm{pH})$ maps dominant protonation states across the entire $\mathrm{pH}$ axis, while intermediate **amphiprotic** ions ($\ce{HCO3-}$, $\ce{H2PO4-}$, zwitterions) act simultaneously as acids and bases with an equilibrium $\mathrm{pH}$ anchored midway between flanking $\mathrm{p}K_a$ values.`,
      lectureBlocks: [
        {
          id: 'chem-16-3-b1',
          heading: '1. Stepwise Dissociation ($K_{a1} \\gg K_{a2} \\gg K_{a3}$) and the Sulfuric Acid Exception',
          bodyTex: String.raw`Removing a proton from an already negatively charged anion ($\ce{HA- -> H+ + A^{2-}}$) requires overcoming Coulombic attraction, supplemented by a statistical reduction in removable protons. Consequently, successive $\mathrm{p}K_a$ values typically increase by $3\text{ to }5$ units ($K_{a1} \gg K_{a2} \gg K_{a3}$):

$$\begin{array}{lccc}
\hline
\textbf{Polyprotic Acid} & K_{a1}\;(\mathrm{p}K_{a1}) & K_{a2}\;(\mathrm{p}K_{a2}) & K_{a3}\;(\mathrm{p}K_{a3}) \\
\hline
\ce{H2SO4} & \text{strong} & 1.2 \times 10^{-2}\;(1.92) & \text{none} \\
\ce{H2C2O4}\text{ (oxalic)} & 5.6 \times 10^{-2}\;(1.25) & 5.4 \times 10^{-5}\;(4.27) & \text{none} \\
\ce{H2SO3} & 1.4 \times 10^{-2}\;(1.85) & 6.3 \times 10^{-8}\;(7.20) & \text{none} \\
\ce{H3PO4} & 7.1 \times 10^{-3}\;(2.15) & 6.3 \times 10^{-8}\;(7.20) & 4.2 \times 10^{-13}\;(12.38) \\
\ce{H2CO3} & 4.5 \times 10^{-7}\;(6.35) & 4.7 \times 10^{-11}\;(10.33) & \text{none} \\
\ce{H2S} & 9.1 \times 10^{-8}\;(7.04) & 1.2 \times 10^{-15}\;(14.92) & \text{none} \\
\hline
\end{array}$$

For any typical weak diprotic acid $\ce{H2A}$ with $K_{a1} \ge 10^3 K_{a2}$:
1. Nearly all $\ce{H3O+}$ comes from the **first dissociation** alone, giving $[\ce{H3O+}] \approx [\ce{HA-}]$.
2. Substituting $[\ce{H3O+}] \approx [\ce{HA-}]$ directly into $K_{a2} = \dfrac{[\ce{H3O+}][\ce{A^{2-}}]}{[\ce{HA-}]}$ yields the remarkable concentration-independent identity $[\ce{A^{2-}}] \approx K_{a2}$.

**Important Exception ($\ce{H2SO4}$):** Sulfuric acid's first proton dissociates $100\%$, but its second dissociation ($\ce{HSO4- + H2O <=> H3O+ + SO4^{2-}}$, $K_{a2} = 1.20 \times 10^{-2}$) is **not** negligible. Starting from $[\ce{H3O+}]_0 = [\ce{HSO4-}]_0 = C_a$, the second step shifts $[\ce{H3O+}] = C_a + y$ according to:
$$K_{a2} = \dfrac{(C_a + y)\,y}{C_a - y} \implies y^2 + (C_a + K_{a2})y - C_a K_{a2} = 0$$`,
        },
        {
          id: 'chem-16-3-b2',
          heading: '2. Fractional Distribution Curves ($\\alpha_k$) and Bjerrum Diagrams',
          bodyTex: String.raw`At any fixed solution $\mathrm{pH}$, the ratio of each protonation state to the total analytical concentration $C_{\mathrm{tot}}$ depends **only on $[\ce{H+}]$ and the acid constants**, independent of $C_{\mathrm{tot}}$. For a diprotic acid $\ce{H2A}$ ($C_{\mathrm{tot}} = [\ce{H2A}] + [\ce{HA-}] + [\ce{A^{2-}}]$), define the partition denominator:
$$D_2([\ce{H+}]) = [\ce{H+}]^2 + K_{a1}[\ce{H+}] + K_{a1} K_{a2}$$
The three **fractional distribution functions** (which sum identically to $1$) are:
$$\alpha_0 = \dfrac{[\ce{H2A}]}{C_{\mathrm{tot}}} = \dfrac{[\ce{H+}]^2}{D_2}, \qquad \alpha_1 = \dfrac{[\ce{HA-}]}{C_{\mathrm{tot}}} = \dfrac{K_{a1}[\ce{H+}]}{D_2}, \qquad \alpha_2 = \dfrac{[\ce{A^{2-}}]}{C_{\mathrm{tot}}} = \dfrac{K_{a1} K_{a2}}{D_2}$$
For a triprotic acid $\ce{H3A}$ ($\ce{H3PO4}$, citric acid), the generalization is immediate with $D_3 = [\ce{H+}]^3 + K_{a1}[\ce{H+}]^2 + K_{a1}K_{a2}[\ce{H+}] + K_{a1}K_{a2}K_{a3}$:
$$\alpha_0 = \dfrac{[\ce{H+}]^3}{D_3}, \qquad \alpha_1 = \dfrac{K_{a1}[\ce{H+}]^2}{D_3}, \qquad \alpha_2 = \dfrac{K_{a1}K_{a2}[\ce{H+}]}{D_3}, \qquad \alpha_3 = \dfrac{K_{a1}K_{a2}K_{a3}}{D_3}$$
Key geometric features of every **Bjerrum speciation plot** ($\alpha_k$ vs. $\mathrm{pH}$):
- Adjacent fractions cross exactly at $\mathrm{pH} = \mathrm{p}K_{ak}$ ($\alpha_{k-1} = \alpha_k$).
- Whenever $\mathrm{p}K_{a2} - \mathrm{p}K_{a1} \ge 3$, the intermediate amphiprotic fraction $\alpha_1$ reaches its sharp maximum (nearly $1.00$) at $\mathrm{pH} = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$.`,
        },
        {
          id: 'chem-16-3-b3',
          heading: '3. Amphiprotic Solutions ($\\ce{NaHA}$) and Amino Acid Isoelectric Points ($\\mathrm{p}I$)',
          bodyTex: String.raw`Dissolving an amphiprotic salt such as $\ce{NaHCO3}$ or $\ce{NaH2PO4}$ (analytical molarity $C$) introduces an ion $\ce{HA-}$ that can both donate a proton ($K_{a2}$) and accept a proton ($K_{b2} = \dfrac{K_w}{K_{a1}}$). Combining exact charge balance ($[\ce{Na+}] + [\ce{H+}] = [\ce{HA-}] + 2[\ce{A^{2-}}] + [\ce{OH-}]$) with mass balance ($C = [\ce{H2A}] + [\ce{HA-}] + [\ce{A^{2-}}]$) yields the **proton balance**:
$$[\ce{H+}] + [\ce{H2A}] = [\ce{A^{2-}}] + [\ce{OH-}]$$
Substituting $[\ce{H2A}] = \dfrac{[\ce{H+}][\ce{HA-}]}{K_{a1}}$, $[\ce{A^{2-}}] = \dfrac{K_{a2}[\ce{HA-}]}{[\ce{H+}]}$, and $[\ce{HA-}] \approx C$ gives the **exact amphiprotic $\mathrm{pH}$ equation**:
$$[\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$$
In the common regime where both $C \gg K_{a1}$ and $K_{a2} C \gg K_w$, $C$ cancels completely, leaving the classic concentration-independent approximation:
$$[\ce{H+}] \approx \sqrt{K_{a1} K_{a2}} \iff \mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$$
By identical symmetry, a neutral **amino acid** (such as glycine, $\ce{H3N+CH2COO-}$) achieves zero net electrical charge at its **isoelectric point** $\mathrm{p}I = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$ (where $[\ce{H2A+}] = [\ce{A-}]$), a fundamental principle behind isoelectric focusing electrophoresis.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-3-ex1',
          number: '16.3.1',
          title: String.raw`Complete Species Concentrations in $0.100\;\mathrm{M}$ Phosphoric Acid ($\ce{H3PO4}$)`,
          promptTex: String.raw`Phosphoric acid has $K_{a1} = 7.1 \times 10^{-3}$, $K_{a2} = 6.3 \times 10^{-8}$, and $K_{a3} = 4.2 \times 10^{-13}$ at $25^\circ\mathrm{C}$. Calculate the equilibrium concentrations of $\ce{H3O+}$, $\ce{H3PO4}$, $\ce{H2PO4-}$, $\ce{HPO4^{2-}}$, and $\ce{PO4^{3-}}$ in $0.100\;\mathrm{M}$ $\ce{H3PO4(aq)}$, as well as the solution $\mathrm{pH}$.`,
          stepsNote: String.raw`Because $K_{a1} \gg K_{a2} \gg K_{a3}$, solve the first step via the exact quadratic ($\dfrac{C_a}{K_{a1}} = 14.1 < 400$), then find successive anions sequentially.`,
          solutionTex: String.raw`**First Dissociation ($\ce{H3PO4 + H2O <=> H3O+ + H2PO4-}$):**
$$\dfrac{x^2}{0.100 - x} = 7.1 \times 10^{-3} \implies x^2 + (7.1 \times 10^{-3})x - 7.1 \times 10^{-4} = 0$$
$$x = \dfrac{-7.1 \times 10^{-3} + \sqrt{(7.1 \times 10^{-3})^2 + 4(7.1 \times 10^{-4})}}{2} = 2.33 \times 10^{-2}\;\mathrm{M}$$
Thus $[\ce{H3O+}] = [\ce{H2PO4-}] = 0.0233\;\mathrm{M}$, $[\ce{H3PO4}] = 0.100 - 0.0233 = 0.0767\;\mathrm{M}$, and:
$$\mathrm{pH} = -\log_{10}(0.0233) = 1.63$$

**Second Dissociation:**
$$[\ce{HPO4^{2-}}] = \dfrac{K_{a2}[\ce{H2PO4-}]}{[\ce{H3O+}]} \approx K_{a2} = 6.3 \times 10^{-8}\;\mathrm{M}$$

**Third Dissociation:**
$$[\ce{PO4^{3-}}] = \dfrac{K_{a3}[\ce{HPO4^{2-}}]}{[\ce{H3O+}]} = \dfrac{(4.2 \times 10^{-13})(6.3 \times 10^{-8})}{0.0233} = 1.13 \times 10^{-18}\;\mathrm{M}$$
Notice that $[\ce{HPO4^{2-}}]$ is $10^6$-fold smaller than $[\ce{H2PO4-}]$, justifying neglecting steps $2$ and $3$ in the $\mathrm{pH}$ calculation.`,
        },
        {
          id: 'chem-16-3-ex2',
          number: '16.3.2',
          title: String.raw`Exact $\mathrm{pH}$ of $0.050\;\mathrm{M}$ Sulfuric Acid ($\ce{H2SO4}$) Accounting for $K_{a2}$`,
          promptTex: String.raw`Calculate the exact $\mathrm{pH}$ and $[\ce{SO4^{2-}}]$ of $0.050\;\mathrm{M}$ $\ce{H2SO4(aq)}$ at $25^\circ\mathrm{C}$ given complete first dissociation and $K_{a2}(\ce{HSO4-}) = 1.20 \times 10^{-2}$. Compare against assuming only one proton dissociates ($\mathrm{pH} = 1.30$) or both protons dissociate completely ($\mathrm{pH} = 1.00$).`,
          stepsNote: String.raw`After quantitative first dissociation, initial concentrations for the second step are $[\ce{H3O+}]_0 = 0.050\;\mathrm{M}$ and $[\ce{HSO4-}]_0 = 0.050\;\mathrm{M}$.`,
          solutionTex: String.raw`Let $y = [\ce{SO4^{2-}}]$ produced by $\ce{HSO4- + H2O <=> H3O+ + SO4^{2-}}$:
$$K_{a2} = \dfrac{(0.050 + y)\,y}{0.050 - y} = 1.20 \times 10^{-2}$$
$$y^2 + (0.050 + 0.0120)y - (0.050)(0.0120) = 0 \implies y^2 + 0.0620\,y - 6.00 \times 10^{-4} = 0$$
$$y = \dfrac{-0.0620 + \sqrt{(0.0620)^2 + 4(6.00 \times 10^{-4})}}{2} = 8.51 \times 10^{-3}\;\mathrm{M}$$
Therefore $[\ce{SO4^{2-}}] = 8.51 \times 10^{-3}\;\mathrm{M}$ ($17.0\%$ of $\ce{HSO4-}$ dissociates), and:
$$[\ce{H3O+}] = 0.050 + 0.00851 = 0.0585\;\mathrm{M} \implies \mathrm{pH} = -\log_{10}(0.0585) = 1.23$$
The true $\mathrm{pH}$ ($1.23$) sits cleanly between the monoprotic limit ($1.30$) and the fully diprotic limit ($1.00$).`,
        },
        {
          id: 'chem-16-3-ex3',
          number: '16.3.3',
          title: String.raw`Carbonate Speciation at Blood $\mathrm{pH} = 7.40$ and Exact vs. Approximate $\mathrm{pH}$ of $\ce{NaHCO3(aq)}$`,
          promptTex: String.raw`Carbonic acid ($\ce{H2CO3}^*$) has $\mathrm{p}K_{a1} = 6.35$ ($K_{a1} = 4.47 \times 10^{-7}$) and $\mathrm{p}K_{a2} = 10.33$ ($K_{a2} = 4.68 \times 10^{-11}$) at $25^\circ\mathrm{C}$. (a) Calculate $\alpha_0$, $\alpha_1$, and $\alpha_2$ at $\mathrm{pH} = 7.40$. (b) Compare the approximate amphiprotic $\mathrm{pH}$ of $\ce{NaHCO3(aq)}$ against the exact amphiprotic formula at $C = 0.10\;\mathrm{M}$ and at extreme dilution $C = 1.0 \times 10^{-5}\;\mathrm{M}$.`,
          stepsNote: String.raw`Evaluate $D_2 = [\ce{H+}]^2 + K_{a1}[\ce{H+}] + K_{a1} K_{a2}$ for part (a), and $[\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$ for part (b).`,
          solutionTex: String.raw`**(a) Speciation at $\mathrm{pH} = 7.40$ ($[\ce{H+}] = 3.98 \times 10^{-8}\;\mathrm{M}$):**
$$[\ce{H+}]^2 = 1.585 \times 10^{-15}, \qquad K_{a1}[\ce{H+}] = 1.778 \times 10^{-14}, \qquad K_{a1} K_{a2} = 2.089 \times 10^{-17}$$
$$D_2 = 1.939 \times 10^{-14}$$
$$\alpha_0(\ce{H2CO3}) = \dfrac{1.585 \times 10^{-15}}{1.939 \times 10^{-14}} = 8.17\%, \qquad \alpha_1(\ce{HCO3-}) = 91.72\%, \qquad \alpha_2(\ce{CO3^{2-}}) = 0.11\%$$
Bicarbonate ($\ce{HCO3-}$) dominates overwhelmingly at physiological $\mathrm{pH}$.

**(b) Exact vs. Approximate $\mathrm{pH}$ of $\ce{NaHCO3(aq)}$:**
The simple midpoint rule predicts $\mathrm{pH} \approx \dfrac{6.35 + 10.33}{2} = 8.34$.
- At $C = 0.10\;\mathrm{M}$:
$$[\ce{H+}] = \sqrt{\dfrac{(4.47 \times 10^{-7})\left[(4.68 \times 10^{-11})(0.10) + 1.00 \times 10^{-14}\right]}{4.47 \times 10^{-7} + 0.10}} = 4.58 \times 10^{-9}\;\mathrm{M} \implies \mathrm{pH} = 8.34$$
- At $C = 1.0 \times 10^{-5}\;\mathrm{M}$ ($K_{a2} C = 4.68 \times 10^{-16} \ll K_w$, so water dominates):
$$[\ce{H+}] = \sqrt{\dfrac{(4.47 \times 10^{-7})(4.68 \times 10^{-16} + 1.00 \times 10^{-14})}{4.47 \times 10^{-7} + 1.0 \times 10^{-5}}} = 2.12 \times 10^{-8}\;\mathrm{M} \implies \mathrm{pH} = 7.67$$
Upon extreme dilution, $\mathrm{pH}$ shifts steadily toward $7.00$, demonstrating why $K_{a2} C \gg K_w$ is required for the midpoint rule.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-3-pp1',
          number: '16.3.1',
          title: String.raw`Isoelectric Point ($\mathrm{p}I$) and Dominant Speciation of Glycine`,
          difficulty: 'Foundational',
          promptTex: String.raw`Protonated glycine ($\ce{H3N+CH2COOH}$) is a diprotic acid with $\mathrm{p}K_{a1} = 2.35$ (carboxyl group) and $\mathrm{p}K_{a2} = 9.78$ (ammonium group). Calculate its isoelectric point $\mathrm{p}I$ and identify the dominant species at $\mathrm{pH} = 1.0$, $\mathrm{pH} = 6.0$, and $\mathrm{pH} = 11.5$.`,
          hintTex: String.raw`For a neutral diprotic amino acid, $\mathrm{p}I = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$.`,
          solutionTex: String.raw`$$\mathrm{p}I = \dfrac{2.35 + 9.78}{2} = 6.07$$
- At $\mathrm{pH} = 1.0 < \mathrm{p}K_{a1}$: fully protonated cation $\ce{H3N+CH2COOH}$.
- At $\mathrm{pH} = 6.0 \approx \mathrm{p}I$: electrically neutral zwitterion $\ce{H3N+CH2COO-}$.
- At $\mathrm{pH} = 11.5 > \mathrm{p}K_{a2}$: fully deprotonated glycinate anion $\ce{H2NCH2COO-}$.`,
        },
        {
          id: 'chem-16-3-pp2',
          number: '16.3.2',
          title: String.raw`Equilibrium Species in $0.100\;\mathrm{M}$ Carbonic Acid and Seawater Carbonate Fractions ($\mathrm{pH} = 8.00$)`,
          difficulty: 'Standard',
          promptTex: String.raw`Using $K_{a1} = 4.47 \times 10^{-7}$ and $K_{a2} = 4.68 \times 10^{-11}$ for $\ce{H2CO3}$: (a) find $\mathrm{pH}$, $[\ce{HCO3-}]$, and $[\ce{CO3^{2-}}]$ in pure $0.100\;\mathrm{M}$ $\ce{H2CO3(aq)}$; (b) compute the speciation fractions $\alpha_0$, $\alpha_1$, and $\alpha_2$ in ocean surface water buffered at $\mathrm{pH} = 8.00$.`,
          hintTex: String.raw`For part (a), use $[\ce{H+}] \approx \sqrt{K_{a1} C_a}$ and $[\ce{CO3^{2-}}] \approx K_{a2}$; for part (b), evaluate $D_2$ at $[\ce{H+}] = 1.00 \times 10^{-8}\;\mathrm{M}$.`,
          solutionTex: String.raw`**(a) Pure $0.100\;\mathrm{M}$ $\ce{H2CO3(aq)}$:**
$$[\ce{H3O+}] = [\ce{HCO3-}] \approx \sqrt{(4.47 \times 10^{-7})(0.100)} = 2.11 \times 10^{-4}\;\mathrm{M} \implies \mathrm{pH} = 3.68$$
$$[\ce{CO3^{2-}}] \approx K_{a2} = 4.68 \times 10^{-11}\;\mathrm{M}$$

**(b) Ocean Surface Speciation at $\mathrm{pH} = 8.00$ ($[\ce{H+}] = 1.00 \times 10^{-8}\;\mathrm{M}$):**
$$[\ce{H+}]^2 = 1.00 \times 10^{-16}, \qquad K_{a1}[\ce{H+}] = 4.47 \times 10^{-15}, \qquad K_{a1} K_{a2} = 2.09 \times 10^{-17}$$
$$D_2 = 4.59 \times 10^{-15}$$
$$\alpha_0 = 2.18\%, \qquad \alpha_1 = 97.37\%, \qquad \alpha_2 = 0.46\%$$`,
        },
        {
          id: 'chem-16-3-pp3',
          number: '16.3.3',
          title: String.raw`Deriving the Exact Amphiprotic $\mathrm{pH}$ Formula from Charge and Mass Balances`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from a solution of amphiprotic salt $\ce{NaHA}$ at analytical concentration $C$, write the exact charge balance and mass balance equations, eliminate $C$ to obtain the proton balance $[\ce{H+}] + [\ce{H2A}] = [\ce{A^{2-}}] + [\ce{OH-}]$, and derive $[\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$ under the single assumption $[\ce{HA-}] \approx C$.`,
          hintTex: String.raw`Express $[\ce{H2A}]$, $[\ce{A^{2-}}]$, and $[\ce{OH-}]$ in terms of $[\ce{H+}]$, $[\ce{HA-}]$, $K_{a1}$, $K_{a2}$, and $K_w$, then solve for $[\ce{H+}]^2$.`,
          solutionTex: String.raw`Mass balance and charge balance (with $[\ce{Na+}] = C$):
$$C = [\ce{H2A}] + [\ce{HA-}] + [\ce{A^{2-}}]$$
$$C + [\ce{H+}] = [\ce{HA-}] + 2[\ce{A^{2-}}] + [\ce{OH-}]$$
Subtracting the first equation from the second eliminates $C$ and $[\ce{HA-}]$:
$$[\ce{H+}] + [\ce{H2A}] = [\ce{A^{2-}}] + [\ce{OH-}]$$
Substituting $[\ce{H2A}] = \dfrac{[\ce{H+}][\ce{HA-}]}{K_{a1}}$, $[\ce{A^{2-}}] = \dfrac{K_{a2}[\ce{HA-}]}{[\ce{H+}]}$, and $[\ce{OH-}] = \dfrac{K_w}{[\ce{H+}]}$:
$$[\ce{H+}]\left(1 + \dfrac{[\ce{HA-}]}{K_{a1}}\right) = \dfrac{K_{a2}[\ce{HA-}] + K_w}{[\ce{H+}]}$$
Multiplying by $[\ce{H+}]$ and setting $[\ce{HA-}] \approx C$ yields:
$$[\ce{H+}]^2 = \dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C} \implies [\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Diprotic Speciation Fractions',
          formulaTex: String.raw`\alpha_0 = \dfrac{[\ce{H+}]^2}{D_2}, \quad \alpha_1 = \dfrac{K_{a1}[\ce{H+}]}{D_2}, \quad \alpha_2 = \dfrac{K_{a1}K_{a2}}{D_2}, \quad D_2 = [\ce{H+}]^2 + K_{a1}[\ce{H+}] + K_{a1}K_{a2}`,
          conditionNote: String.raw`Exact at any fixed $\mathrm{pH}$; $\alpha_0 + \alpha_1 + \alpha_2 = 1$ identically.`,
        },
        {
          name: 'Second-Anion Concentration in Weak Diprotic Acids',
          formulaTex: String.raw`[\ce{A^{2-}}] \approx K_{a2}`,
          conditionNote: String.raw`Holds for pure $\ce{H2A(aq)}$ whenever $K_{a1} \ge 10^3 K_{a2}$.`,
        },
        {
          name: 'Exact and Approximate Amphiprotic $\\mathrm{pH}$',
          formulaTex: String.raw`[\ce{H+}] = \sqrt{\dfrac{K_{a1}(K_{a2} C + K_w)}{K_{a1} + C}} \;\approx\; \sqrt{K_{a1} K_{a2}} \iff \mathrm{pH} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}`,
          conditionNote: String.raw`Midpoint formula requires both $C \gg K_{a1}$ and $K_{a2} C \gg K_w$.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating $\ce{H2SO4}$ as completely diprotic ($[\ce{H3O+}] = 2 C_a$); its second dissociation ($K_{a2} = 1.2 \times 10^{-2}$) is only partial at moderate concentrations.`,
        String.raw`Applying $\mathrm{pH} = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$ to very dilute amphiprotic solutions where $K_{a2} C \lesssim K_w$.`,
        String.raw`Multiplying $K_{a1}$ and $K_{a2}$ to get $[\ce{H3O+}]$ of a pure diprotic acid $\ce{H2A}$ instead of solving step $1$ alone.`,
      ],
    },
    {
      id: 'chem-16-4',
      chapterNumber: 16,
      sectionCode: '16.4',
      title: String.raw`Salt Hydrolysis, Hydrated Metal Cations, and Dual-Hydrolysis $\mathrm{pH}$`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-16-2', 'chem-16-3'],
      learningObjectives: [
        String.raw`Classify any dissolved ionic salt into its four hydrolysis regimes (neutral, basic, acidic, or competing dual hydrolysis) by evaluating conjugate $K_a$ and $K_b$ values.`,
        String.raw`Explain why small, highly charged hydrated metal cations ($[\ce{M(H2O)}_6]^{n+}$ such as $\ce{Al^{3+}}$, $\ce{Cr^{3+}}$, and $\ce{Fe^{3+}}$) strongly acidify water via $\ce{O-H}$ bond polarization.`,
        String.raw`Calculate quantitative $\mathrm{pH}$ for basic salts ($\ce{NaCH3COO}$, $\ce{Na2CO3}$), acidic salts ($\ce{NH4Cl}$, $\ce{Fe(NO3)3}$), and dual-hydrolysis salts ($\ce{BH+ A-}$) via $[\ce{H+}] = \sqrt{K_a(\ce{BH+}) K_a(\ce{HA})}$.`,
      ],
      overviewTex: String.raw`An ionic salt dissolves completely into hydrated cations and anions, and its resulting solution $\mathrm{pH}$ is governed entirely by whether those ions react with water (**hydrolysis**). Conjugate bases of weak acids generate $\ce{OH-}$, conjugate acids of weak bases and high-charge-density metal aquo ions generate $\ce{H3O+}$, and salts containing **both** a weak-acid cation and a weak-base anion establish a concentration-independent equilibrium $\mathrm{pH}$ dictated by the competition between $K_a$ and $K_b$.`,
      lectureBlocks: [
        {
          id: 'chem-16-4-b1',
          heading: '1. Four-Class Taxonomy of Aqueous Salt Hydrolysis',
          bodyTex: String.raw`Every aqueous salt $\ce{M}_a\ce{X}_b$ falls into one of four classes according to the Brønsted strength of its constituent ions:

$$\begin{array}{llll}
\hline
\textbf{Salt Class} & \textbf{Cation / Anion Origin} & \textbf{Dominant Hydrolysis} & \textbf{Solution }\mathrm{pH}\;(25^\circ\mathrm{C}) \\
\hline
\text{I. Neutral} & \text{Strong base + Strong acid (e.g., }\ce{NaCl},\;\ce{KBr},\;\ce{Ba(NO3)2}\text{)} & \text{None} & \mathrm{pH} = 7.00 \\
\text{II. Basic} & \text{Neutral cation + Weak-acid anion (e.g., }\ce{NaCH3COO},\;\ce{KCN}\text{)} & \ce{A- + H2O <=> HA + OH-} & \mathrm{pH} > 7.00 \\
\text{III. Acidic} & \text{Weak-base cation or }\ce{M^{n+}}\text{ + Neutral anion (e.g., }\ce{NH4Cl},\;\ce{FeCl3}\text{)} & \ce{BH+ + H2O <=> B + H3O+} & \mathrm{pH} < 7.00 \\
\text{IV. Competing} & \text{Weak-base cation + Weak-acid anion (e.g., }\ce{NH4F},\;\ce{NH4CN}\text{)} & \text{Both hydrolyze} & \text{Acidic if }K_a > K_b\text{; Basic if }K_b > K_a \\
\hline
\end{array}$$

Notice that Group $1$ ($\ce{Li+, Na+, K+, Rb+, Cs+}$) and heavy Group $2$ ($\ce{Ca^{2+}, Sr^{2+}, Ba^{2+}}$) cations do not hydrolyze measurably, nor do the conjugate bases of the six strong acids ($\ce{Cl-, Br-, I-, NO3-, ClO4-}$). For polyprotic salt anions such as $\ce{CO3^{2-}}$ or $\ce{PO4^{3-}}$, pair the highest-charge anion with the **last** $K_a$ step:
$$K_{b1}(\ce{CO3^{2-}}) = \dfrac{K_w}{K_{a2}(\ce{H2CO3})}, \qquad K_{b1}(\ce{PO4^{3-}}) = \dfrac{K_w}{K_{a3}(\ce{H3PO4})}$$
Because $K_{b1} \gg K_{b2}$, the first hydrolysis step dominates $[\ce{OH-}]$ cleanly.`,
        },
        {
          id: 'chem-16-4-b2',
          heading: '2. Acidic Aquo Metal Cations ($[\\ce{M(H2O)}_6]^{n+}$) and Charge-Density Polarization',
          bodyTex: String.raw`Small metal cations carrying $+2$ or $+3$ charge do not exist as bare ions in water; they coordinate a tightly bound octahedral hydration shell, $[\ce{M(H2O)}_6]^{n+}$. Strong electrostatic pull from the central cation withdraws electron density along the $\ce{M \leftarrow O-H}$ bond, weakening the $\ce{O-H}$ bond and enabling proton transfer to bulk water:
$$[\ce{M(H2O)}_6]^{n+}\text{(aq)} + \ce{H2O(l)} \;\ce{<=>}\; [\ce{M(H2O)}_5(\ce{OH})]^{(n-1)+}\text{(aq)} + \ce{H3O+(aq)}$$
Acidity rises dramatically with ionic **electrostatic parameter** $\dfrac{z^2}{r}$ (charge squared divided by ionic radius):

$$\begin{array}{lccc}
\hline
\textbf{Hydrated Cation} & \text{Ionic Radius }r\;(\mathrm{pm}) & K_a\;(25^\circ\mathrm{C}) & \mathrm{p}K_a \\
\hline
[\ce{Na(H2O)}_6]^+ & 102 & \sim 6 \times 10^{-15} & 14.2 \\
[\ce{Mg(H2O)}_6]^{2+} & 72 & 3.6 \times 10^{-12} & 11.44 \\
[\ce{Fe(H2O)}_6]^{2+} & 78 & 3.2 \times 10^{-10} & 9.50 \\
[\ce{Zn(H2O)}_6]^{2+} & 74 & 1.1 \times 10^{-9} & 8.96 \\
[\ce{Al(H2O)}_6]^{3+} & 54 & 1.1 \times 10^{-5} & 4.95 \\
[\ce{Cr(H2O)}_6]^{3+} & 62 & 1.0 \times 10^{-4} & 4.00 \\
[\ce{Fe(H2O)}_6]^{3+} & 65 & 6.3 \times 10^{-3} & 2.20 \\
\hline
\end{array}$$

Notice that $[\ce{Al(H2O)}_6]^{3+}$ ($\mathrm{p}K_a = 4.95$) is nearly as acidic as acetic acid ($\mathrm{p}K_a = 4.74$), while $[\ce{Fe(H2O)}_6]^{3+}$ ($\mathrm{p}K_a = 2.20$) is stronger than phosphoric acid ($\mathrm{p}K_{a1} = 2.15$ vs. $2.20$) because partial covalent $d$-orbital bonding amplifies $\ce{O-H}$ polarization.`,
        },
        {
          id: 'chem-16-4-b3',
          heading: '3. Quantitative $\\mathrm{pH}$ of Dual-Hydrolysis Salts ($\\ce{BH+ A-}$)',
          bodyTex: String.raw`When a salt $\ce{BH+ A-}$ contains both a weak acid cation ($\ce{BH+}$, constant $K_a(\ce{BH+}) = \dfrac{K_w}{K_b(\ce{B})}$) and a weak base anion ($\ce{A-}$, conjugate of $\ce{HA}$ with constant $K_a(\ce{HA})$), proton transfer occurs directly between the two ions:
$$\ce{BH+(aq) + A-(aq) <=> B(aq) + HA(aq)}, \qquad K_{\mathrm{ex}} = \dfrac{K_a(\ce{BH+})}{K_a(\ce{HA})}$$
Multiplying the equilibrium expressions $K_a(\ce{BH+}) = \dfrac{[\ce{H+}][\ce{B}]}{[\ce{BH+}]}$ and $K_a(\ce{HA}) = \dfrac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}$ yields:
$$[\ce{H+}]^2 = K_a(\ce{BH+}) K_a(\ce{HA}) \cdot \dfrac{[\ce{BH+}][\ce{HA}]}{[\ce{B}][\ce{A-}]}$$
At moderate salt concentrations ($C \gg [\ce{H+}], [\ce{OH-}]$), proton transfer produces $[\ce{B}] \approx [\ce{HA}]$ and leaves $[\ce{BH+}] \approx [\ce{A-}]$, so the entire concentration ratio cancels to $1$:
$$[\ce{H+}] \approx \sqrt{K_a(\ce{BH+})\,K_a(\ce{HA})} = \sqrt{\dfrac{K_w K_a(\ce{HA})}{K_b(\ce{B})}} \iff \mathrm{pH} \approx \dfrac{\mathrm{p}K_a(\ce{BH+}) + \mathrm{p}K_a(\ce{HA})}{2}$$
Thus, whenever $K_a(\ce{BH+}) > K_b(\ce{A-})$ (equivalently $\mathrm{p}K_a(\ce{BH+}) + \mathrm{p}K_a(\ce{HA}) < 14$), the salt is **acidic**; whenever $K_b(\ce{A-}) > K_a(\ce{BH+})$, the salt is **basic**; and for ammonium acetate ($\ce{NH4CH3COO}$, where $K_a(\ce{NH4+}) \approx K_b(\ce{CH3COO-}) = 5.6 \times 10^{-10}$), the solution sits right at $\mathrm{pH} = 7.00$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-4-ex1',
          number: '16.4.1',
          title: String.raw`Salt Classification and $\mathrm{pH}$ of $0.250\;\mathrm{M}$ Sodium Acetate ($\ce{NaCH3COO}$)`,
          promptTex: String.raw`(a) Classify aqueous solutions of $\ce{KBr}$, $\ce{NH4Cl}$, $\ce{NaCN}$, and $\ce{NH4F}$ ($K_a(\ce{NH4+}) = 5.6 \times 10^{-10}$, $K_a(\ce{HF}) = 6.8 \times 10^{-4}$) as acidic, basic, or neutral. (b) Calculate the $\mathrm{pH}$ of $0.250\;\mathrm{M}$ $\ce{NaCH3COO(aq)}$ at $25^\circ\mathrm{C}$ ($K_a(\ce{CH3COOH}) = 1.80 \times 10^{-5}$).`,
          stepsNote: String.raw`For $\ce{NH4F}$, convert $K_a(\ce{HF})$ to $K_b(\ce{F-}) = \dfrac{K_w}{K_a(\ce{HF})}$ before comparing with $K_a(\ce{NH4+})$.`,
          solutionTex: String.raw`**(a) Classification:**
- $\ce{KBr}$: neutral $\ce{K+}$ + neutral $\ce{Br-}$ $\implies$ **neutral** ($\mathrm{pH} = 7.00$).
- $\ce{NH4Cl}$: acidic $\ce{NH4+}$ + neutral $\ce{Cl-}$ $\implies$ **acidic**.
- $\ce{NaCN}$: neutral $\ce{Na+}$ + basic $\ce{CN-}$ $\implies$ **basic**.
- $\ce{NH4F}$: $K_b(\ce{F-}) = \dfrac{1.00 \times 10^{-14}}{6.8 \times 10^{-4}} = 1.47 \times 10^{-11} < K_a(\ce{NH4+}) = 5.6 \times 10^{-10} \implies$ **acidic**.

**(b) Acetate Hydrolysis ($\ce{CH3COO- + H2O <=> CH3COOH + OH-}$):**
$$K_b(\ce{CH3COO-}) = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-5}} = 5.56 \times 10^{-10}$$
Since $\dfrac{C_b}{K_b} = 4.5 \times 10^8 \gg 400$:
$$[\ce{OH-}] = \sqrt{(5.56 \times 10^{-10})(0.250)} = 1.18 \times 10^{-5}\;\mathrm{M}$$
$$\mathrm{pOH} = -\log_{10}(1.18 \times 10^{-5}) = 4.93 \implies \mathrm{pH} = 14.00 - 4.93 = 9.07$$`,
        },
        {
          id: 'chem-16-4-ex2',
          number: '16.4.2',
          title: String.raw`$\mathrm{pH}$ of $0.100\;\mathrm{M}$ Iron(III) Nitrate ($\ce{Fe(NO3)3}$) from Aquo-Ion Hydrolysis`,
          promptTex: String.raw`Calculate the $\mathrm{pH}$ of $0.100\;\mathrm{M}$ aqueous $\ce{Fe(NO3)3}$ at $25^\circ\mathrm{C}$ given $K_a([\ce{Fe(H2O)6}]^{3+}) = 6.3 \times 10^{-3}$.`,
          stepsNote: String.raw`Nitrate ($\ce{NO3-}$) is neutral; check $\dfrac{C_a}{K_a} = 15.9 < 400$, so solve the exact quadratic for $[\ce{H3O+}]$.`,
          solutionTex: String.raw`$$[\ce{Fe(H2O)6}]^{3+} + \ce{H2O} \;\ce{<=>}\; [\ce{Fe(H2O)5(OH)}]^{2+} + \ce{H3O+}$$
$$\dfrac{x^2}{0.100 - x} = 6.3 \times 10^{-3} \implies x^2 + (6.3 \times 10^{-3})x - 6.3 \times 10^{-4} = 0$$
$$x = \dfrac{-6.3 \times 10^{-3} + \sqrt{(6.3 \times 10^{-3})^2 + 4(6.3 \times 10^{-4})}}{2} = 2.21 \times 10^{-2}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(2.21 \times 10^{-2}) = 1.65$$
Even without adding any mineral acid, a simple $0.10\;\mathrm{M}$ ferric salt solution has $\mathrm{pH} = 1.65$ (over $22\%$ hydrolyzed).`,
        },
        {
          id: 'chem-16-4-ex3',
          number: '16.4.3',
          title: String.raw`Quantitative $\mathrm{pH}$ of Dual-Hydrolysis Salts: $\ce{NH4CN}$ vs. $\ce{NH4HCOO}$`,
          promptTex: String.raw`At $25^\circ\mathrm{C}$, $K_a(\ce{NH4+}) = 5.6 \times 10^{-10}$ ($\mathrm{p}K_a = 9.25$), $K_a(\ce{HCN}) = 6.2 \times 10^{-10}$ ($\mathrm{p}K_a = 9.21$), and $K_a(\ce{HCOOH}) = 1.80 \times 10^{-4}$ ($\mathrm{p}K_a = 3.74$). Estimate the $\mathrm{pH}$ of $0.100\;\mathrm{M}$ aqueous (a) ammonium cyanide ($\ce{NH4CN}$) and (b) ammonium formate ($\ce{NH4HCOO}$).`,
          stepsNote: String.raw`Apply $[\ce{H+}] \approx \sqrt{K_a(\ce{BH+}) K_a(\ce{HA})}$ (equivalently $\mathrm{pH} \approx \dfrac{\mathrm{p}K_a(\ce{BH+}) + \mathrm{p}K_a(\ce{HA})}{2}$).`,
          solutionTex: String.raw`**(a) $0.100\;\mathrm{M}$ $\ce{NH4CN(aq)}$:**
Here $K_b(\ce{CN-}) = \dfrac{1.00 \times 10^{-14}}{6.2 \times 10^{-10}} = 1.61 \times 10^{-5} \gg K_a(\ce{NH4+}) = 5.6 \times 10^{-10}$, so the solution is strongly basic:
$$[\ce{H+}] = \sqrt{(5.6 \times 10^{-10})(6.2 \times 10^{-10})} = 5.89 \times 10^{-10}\;\mathrm{M} \implies \mathrm{pH} = 9.23$$

**(b) $0.100\;\mathrm{M}$ $\ce{NH4HCOO(aq)}$:**
Here $K_b(\ce{HCOO-}) = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-4}} = 5.56 \times 10^{-11} < K_a(\ce{NH4+}) = 5.6 \times 10^{-10}$, so the solution is mildly acidic:
$$[\ce{H+}] = \sqrt{(5.6 \times 10^{-10})(1.80 \times 10^{-4})} = 3.17 \times 10^{-7}\;\mathrm{M} \implies \mathrm{pH} = 6.50$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-4-pp1',
          number: '16.4.1',
          title: String.raw`$\mathrm{pH}$ of $0.150\;\mathrm{M}$ Ammonium Chloride ($\ce{NH4Cl}$)`,
          difficulty: 'Foundational',
          promptTex: String.raw`Given $K_b(\ce{NH3}) = 1.80 \times 10^{-5}$ at $25^\circ\mathrm{C}$, calculate the $\mathrm{pH}$ of $0.150\;\mathrm{M}$ $\ce{NH4Cl(aq)}$.`,
          hintTex: String.raw`Compute $K_a(\ce{NH4+}) = \dfrac{K_w}{K_b(\ce{NH3})}$, then solve $[\ce{H3O+}] \approx \sqrt{K_a C_a}$.`,
          solutionTex: String.raw`$$K_a(\ce{NH4+}) = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-5}} = 5.56 \times 10^{-10}$$
$$[\ce{H3O+}] = \sqrt{(5.56 \times 10^{-10})(0.150)} = 9.13 \times 10^{-6}\;\mathrm{M} \implies \mathrm{pH} = 5.04$$`,
        },
        {
          id: 'chem-16-4-pp2',
          number: '16.4.2',
          title: String.raw`$\mathrm{pH}$ of $0.100\;\mathrm{M}$ Sodium Carbonate ($\ce{Na2CO3}$)`,
          difficulty: 'Standard',
          promptTex: String.raw`Using $K_{a1} = 4.47 \times 10^{-7}$ and $K_{a2} = 4.68 \times 10^{-11}$ for carbonic acid at $25^\circ\mathrm{C}$, calculate the $\mathrm{pH}$ of $0.100\;\mathrm{M}$ $\ce{Na2CO3(aq)}$ (washing soda).`,
          hintTex: String.raw`Use $K_{b1}(\ce{CO3^{2-}}) = \dfrac{K_w}{K_{a2}}$ (not $K_{a1}$) and solve the quadratic for $[\ce{OH-}]$.`,
          solutionTex: String.raw`$$K_{b1}(\ce{CO3^{2-}}) = \dfrac{1.00 \times 10^{-14}}{4.68 \times 10^{-11}} = 2.14 \times 10^{-4}$$
Check $\dfrac{C_b}{K_{b1}} = 468$ (near the $400$ boundary, so solve the exact quadratic for $y = [\ce{OH-}]$):
$$y^2 + (2.14 \times 10^{-4})y - 2.14 \times 10^{-5} = 0 \implies y = 4.52 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pOH} = -\log_{10}(4.52 \times 10^{-3}) = 2.35 \implies \mathrm{pH} = 14.00 - 2.35 = 11.65$$`,
        },
        {
          id: 'chem-16-4-pp3',
          number: '16.4.3',
          title: String.raw`Deriving $[\ce{H+}] = \sqrt{K_a(\ce{BH+}) K_a(\ce{HA})}$ for a Dual-Hydrolysis Salt`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a salt $\ce{BH+ A-}$ at analytical concentration $C$, write the charge balance and the two mass balances ($C = [\ce{BH+}] + [\ce{B}] = [\ce{A-}] + [\ce{HA}]$). Combine them to obtain the proton balance $[\ce{H+}] + [\ce{HA}] = [\ce{B}] + [\ce{OH-}]$, and prove that $[\ce{H+}] = \sqrt{K_a(\ce{BH+}) K_a(\ce{HA})}$ whenever $[\ce{H+}], [\ce{OH-}] \ll [\ce{HA}], [\ce{B}]$.`,
          hintTex: String.raw`Subtract the two mass balances from the charge balance $[\ce{BH+}] + [\ce{H+}] = [\ce{A-}] + [\ce{OH-}]$, then multiply the two $K_a$ definitions.`,
          solutionTex: String.raw`Charge balance gives $[\ce{BH+}] + [\ce{H+}] = [\ce{A-}] + [\ce{OH-}]$. From the two mass balances, $[\ce{BH+}] - [\ce{A-}] = [\ce{HA}] - [\ce{B}]$. Substituting directly into charge balance yields the exact proton balance:
$$[\ce{H+}] + [\ce{HA}] = [\ce{B}] + [\ce{OH-}]$$
When $C$ is large enough that $[\ce{H+}]$ and $[\ce{OH-}]$ are negligible compared with $[\ce{HA}]$ and $[\ce{B}]$, this reduces to $[\ce{HA}] \approx [\ce{B}]$, which simultaneously forces $[\ce{BH+}] = C - [\ce{B}] \approx C - [\ce{HA}] = [\ce{A-}]$. Multiplying $K_a(\ce{BH+})$ and $K_a(\ce{HA})$:
$$K_a(\ce{BH+})\,K_a(\ce{HA}) = \left(\dfrac{[\ce{H+}][\ce{B}]}{[\ce{BH+}]}\right)\left(\dfrac{[\ce{H+}][\ce{A-}]}{[\ce{HA}]}\right) = [\ce{H+}]^2 \left(\dfrac{[\ce{B}]}{[\ce{HA}]}\right)\left(\dfrac{[\ce{A-}]}{[\ce{BH+}]}\right) = [\ce{H+}]^2$$
Taking the square root gives $[\ce{H+}] = \sqrt{K_a(\ce{BH+})\,K_a(\ce{HA})}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Conjugate Hydrolysis Constants',
          formulaTex: String.raw`K_b(\ce{A-}) = \dfrac{K_w}{K_a(\ce{HA})}, \qquad K_a(\ce{BH+}) = \dfrac{K_w}{K_b(\ce{B})}`,
          conditionNote: String.raw`For polyprotic anions, pair the fully deprotonated anion with the final $K_a$ step (e.g., $K_{b1}(\ce{CO3^{2-}}) = \dfrac{K_w}{K_{a2}}$).`,
        },
        {
          name: 'Aquo Metal-Ion Hydrolysis',
          formulaTex: String.raw`[\ce{M(H2O)}_6]^{n+} + \ce{H2O} \;\ce{<=>}\; [\ce{M(H2O)}_5(\ce{OH})]^{(n-1)+} + \ce{H3O+}`,
          conditionNote: String.raw`$K_a$ increases sharply with electrostatic parameter $\dfrac{z^2}{r}$ ($\ce{Na+} \ll \ce{Mg^{2+}} < \ce{Al^{3+}} < \ce{Fe^{3+}}$).`,
        },
        {
          name: 'Dual-Hydrolysis Salt $\\mathrm{pH}$',
          formulaTex: String.raw`[\ce{H+}] \approx \sqrt{K_a(\ce{BH+})\,K_a(\ce{HA})} \iff \mathrm{pH} \approx \dfrac{\mathrm{p}K_a(\ce{BH+}) + \mathrm{p}K_a(\ce{HA})}{2}`,
          conditionNote: String.raw`Concentration-independent at moderate $C$ when $K_a(\ce{BH+}) \ll C$ and $K_b(\ce{A-}) \ll C$.`,
        },
      ],
      commonMistakes: [
        String.raw`Using $K_{a1}$ instead of $K_{a2}$ when computing $K_{b1}(\ce{CO3^{2-}}) = \dfrac{K_w}{K_{a2}}$.`,
        String.raw`Assuming all neutral-looking metal nitrates or chlorides ($\ce{AlCl3}$, $\ce{Fe(NO3)3}$, $\ce{ZnSO4}$) yield $\mathrm{pH} = 7.00$; small high-charge metal cations strongly acidify water.`,
        String.raw`Using $K_a(\ce{HA})$ directly instead of $K_b(\ce{A-}) = \dfrac{K_w}{K_a(\ce{HA})}$ for a basic salt like $\ce{NaCH3COO}$.`,
      ],
    },
    {
      id: 'chem-16-5',
      chapterNumber: 16,
      sectionCode: '16.5',
      title: String.raw`Molecular Structure and Acid-Base Strength: Binary Hydrides, Oxoacids, Inductive, and Resonance Effects`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-8-2', 'chem-16-2'],
      learningObjectives: [
        String.raw`Relate $\mathrm{p}K_a$ directly to ionization Gibbs energy ($\Delta G_{\mathrm{ion}}^\circ = 2.303\,R T\,\mathrm{p}K_a$) and explain binary hydride acidity trends across periods (electronegativity) and down groups ($\ce{H-X}$ bond energy and anion size).`,
        String.raw`Apply **Pauling's oxoacid rule** ($\mathrm{p}K_{a1} \approx 8 - 5p$) to $\ce{EO}_p(\ce{OH})_q$ acids, including non-acidic $\ce{P-H}$ hydrogens in $\ce{H3PO3}$ and $\ce{H3PO2}$.`,
        String.raw`Quantify how **resonance delocalization**, **inductive electron withdrawal**, **orbital hybridization** ($s$-character), and **ion solvation** govern organic acid and amine base strength.`,
      ],
      overviewTex: String.raw`Any structural feature that stabilizes the conjugate base $\ce{A-}$ (by dispersing negative charge over electronegative atoms, larger orbitals, or multiple resonance sites) lowers $\Delta G_{\mathrm{ion}}^\circ = 2.303\,R T\,\mathrm{p}K_a$ and strengthens the acid $\ce{HA}$. Just five physical principles (bond strength, electronegativity, resonance, inductive polarization, and solvation) explain acid-base trends across the entire periodic table and organic chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-16-5-b1',
          heading: '1. Thermodynamic Cycle of Acidity and Binary Hydrides ($\\ce{H-X}$)',
          bodyTex: String.raw`Acid strength is a direct thermodynamic measure of deprotonation free energy:
$$\Delta G_{\mathrm{ion}}^\circ = -R T \ln K_a = (2.303\,R T)\,\mathrm{p}K_a = (5.71\;\mathrm{kJ\cdot mol^{-1}})\,\mathrm{p}K_a \qquad (298.15\;\mathrm{K})$$
Each $1$-unit drop in $\mathrm{p}K_a$ corresponds to $5.71\;\mathrm{kJ\cdot mol^{-1}}$ of additional thermodynamic stabilization of products relative to reactants (a $10$-fold increase in $K_a$). For a binary hydride $\ce{H-X}$, a Born-Haber cycle splits $\Delta H_{\mathrm{ion}}^\circ$ into gas-phase bond cleavage ($\mathrm{BDE}$), ionization of $\ce{H}$, electron affinity ($\mathrm{EA}$) of $\ce{X}$, and ion hydration:
$$\Delta H_{\mathrm{ion}}^\circ = \mathrm{BDE}(\ce{H-X}) + \mathrm{IE}(\ce{H}) + \mathrm{EA}(\ce{X}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{H+}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{X-}) - \Delta_{\mathrm{hyd}} H^\circ(\ce{HX})$$
Two orthogonal periodic trends emerge cleanly:
- **Across a Period (increasing electronegativity $\chi$):** $\mathrm{BDE}$ varies modestly while $\mathrm{EA}(\ce{X})$ becomes sharply more negative, stabilizing $\ce{X-}$:
$$\ce{CH4}\;(\mathrm{p}K_a \approx 50) \ll \ce{NH3}\;(38) \ll \ce{H2O}\;(15.7) \ll \ce{HF}\;(3.17)$$
- **Down a Group (weakening $\ce{H-X}$ bond and increasing anion radius):** larger valence orbitals overlap poorly with $\ce{H}\;1s$, slashing $\mathrm{BDE}$ ($\ce{H-F}: 570$, $\ce{H-Cl}: 432$, $\ce{H-Br}: 366$, $\ce{H-I}: 298\;\mathrm{kJ\cdot mol^{-1}}$). This bond-energy drop overwhelms fluorine's higher electronegativity and hydration enthalpy:
$$\ce{HF}\;(\mathrm{p}K_a = +3.17,\text{ weak}) \ll \ce{HCl}\;(-6.3) < \ce{HBr}\;(-8.7) < \ce{HI}\;(-9.3)$$
The exact same vertical ordering holds in Group $16$: $\ce{H2O}\;(15.7) \ll \ce{H2S}\;(7.04) < \ce{H2Se}\;(3.89) < \ce{H2Te}\;(2.6)$.`,
        },
        {
          id: 'chem-16-5-b2',
          heading: '2. Oxoacids ($\\ce{EO}_p(\\ce{OH})_q$) and Pauling’s $\\mathrm{p}K_a$ Rules',
          bodyTex: String.raw`In an inorganic **oxoacid** written structurally as $\ce{EO}_p(\ce{OH})_q$, every acidic proton is bonded to oxygen (forming $q$ hydroxyl groups), while $p$ **terminal oxo** atoms ($=\ce{O}$) withdraw electron density inductively and provide $(p + 1)$ equivalent resonance structures for the conjugate anion. Linus Pauling's empirical rules predict $\mathrm{p}K_{a1}$ reliably to within $\pm 1$ unit:
$$\mathrm{p}K_{a1} \approx 8 - 5p, \qquad \mathrm{p}K_{a(n+1)} - \mathrm{p}K_{an} \approx 5$$

$$\begin{array}{lcccc}
\hline
p\text{ (terminal }=\ce{O}\text{)} & \textbf{Predicted }\mathrm{p}K_{a1} & \textbf{Chlorine Oxoacid} & \textbf{Experimental }\mathrm{p}K_{a1} & \textbf{Other Examples} \\
\hline
p = 0 & \approx +8 & \ce{Cl(OH)}\;(\ce{HClO}) & +7.53 & \ce{B(OH)3}\;(9.24),\;\ce{Si(OH)4}\;(9.8) \\
p = 1 & \approx +3 & \ce{ClO(OH)}\;(\ce{HClO2}) & +1.96 & \ce{H3PO4}\;(2.15),\;\ce{HNO2}\;(3.25) \\
p = 2 & \approx -2 & \ce{ClO2(OH)}\;(\ce{HClO3}) & -1 & \ce{H2SO4}\;(-3),\;\ce{HNO3}\;(-1.4) \\
p = 3 & \approx -7 & \ce{ClO3(OH)}\;(\ce{HClO4}) & -10 & \ce{HMnO4}\;(-2.3) \\
\hline
\end{array}$$

For oxoacids having the **same** $p$, acidity increases with the electronegativity of the central atom $\ce{E}$: $\ce{HOI}\;(\mathrm{p}K_a = 10.6) < \ce{HOBr}\;(8.65) < \ce{HOCl}\;(7.53)$.

**Classic Structural Trap ($\ce{H3PO3}$ and $\ce{H3PO2}$):** All three phosphorus oxoacids have nearly identical $\mathrm{p}K_{a1} \approx 1.2\text{ to }2.2$ because each contains exactly **$p = 1$** terminal $\ce{P=O}$ bond: $\ce{H3PO4} = \ce{PO(OH)3}$ (triprotic), phosphorous acid $\ce{H3PO3} = \ce{HPO(OH)2}$ (diprotic; the $\ce{P-H}$ proton is non-acidic), and hypophosphorous acid $\ce{H3PO2} = \ce{H2PO(OH)}$ (monoprotic).`,
        },
        {
          id: 'chem-16-5-b3',
          heading: '3. Organic Acidity and Basicity: Resonance, Induction, Hybridization, and Solvation',
          bodyTex: String.raw`Four electronic and solvent effects govern organic acids and bases:
- **Resonance Delocalization:** Ethanol ($\ce{CH3CH2OH}$, $\mathrm{p}K_a = 15.9$) localizes its conjugate anion charge on a single oxygen; phenol ($\ce{C6H5OH}$, $\mathrm{p}K_a = 9.95$) delocalizes charge into the aromatic ring ($10^6$-fold stronger); acetic acid ($\ce{CH3COOH}$, $\mathrm{p}K_a = 4.76$) splits negative charge equally across two electronegative oxygens ($10^{11}$-fold stronger than ethanol).
- **Inductive Effect ($\sigma$-Bond Polarization):** Electronegative substituents pull electron density through $\sigma$ bonds, stabilizing carboxylate anions cumulatively while decaying sharply with distance:
$$\ce{CH3COOH}\;(4.76) < \ce{ClCH2COOH}\;(2.87) < \ce{Cl2CHCOOH}\;(1.35) < \ce{Cl3CCOOH}\;(0.66)$$
- **Hybridization ($s$-Character):** Higher $s$-character holds the conjugate-base lone pair closer to the positively charged carbon nucleus, dramatically enhancing $\ce{C-H}$ acidity:
$$\ce{CH3CH3}\;(sp^3,\;25\%\;s,\;\mathrm{p}K_a \approx 50) \ll \ce{CH2=CH2}\;(sp^2,\;33\%\;s,\;44) \ll \ce{HC#CH}\;(sp,\;50\%\;s,\;25)$$
- **Aqueous Amine Basicity Anomaly:** In the gas phase, electron-donating methyl groups raise basicity monotonically ($\ce{NH3 < MeNH2 < Me2NH < Me3N}$). In water, however, the conjugate ammonium ion $\ce{R3NH+}$ has only one $\ce{N-H}$ bond available for hydrogen-bond hydration, causing basicity to peak at the **secondary amine**:
$$\ce{NH3}\;(\mathrm{p}K_b = 4.74) < \ce{Me3N}\;(4.19) < \ce{MeNH2}\;(3.36) < \ce{Me2NH}\;(3.27)$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-5-ex1',
          number: '16.5.1',
          title: String.raw`Applying Pauling's Rule to Oxoacids and Resolving $\ce{H3PO3}$ / $\ce{H3PO2}$ Anomalies`,
          promptTex: String.raw`Rewrite each oxoacid in structural form $\ce{H}_r\ce{EO}_p(\ce{OH})_q$ (separating non-acidic $\ce{E-H}$ bonds from acidic $\ce{O-H}$ groups), state its maximum proticity, and predict $\mathrm{p}K_{a1}$ using Pauling's rule: (a) $\ce{H2SO3}$; (b) $\ce{H2SO4}$; (c) $\ce{H3PO3}$; and (d) $\ce{H3PO2}$.`,
          stepsNote: String.raw`Count only terminal oxo ligands ($p$) for $\mathrm{p}K_{a1} \approx 8 - 5p$, and remember that $\ce{P-H}$ hydrogens are non-acidic.`,
          solutionTex: String.raw`- **(a) Sulfurous acid $\ce{H2SO3} = \ce{SO(OH)2}$:** $p = 1$, $q = 2$ (diprotic); predicted $\mathrm{p}K_{a1} \approx 8 - 5(1) = +3$ (experimental: $1.85$).
- **(b) Sulfuric acid $\ce{H2SO4} = \ce{SO2(OH)2}$:** $p = 2$, $q = 2$ (diprotic); predicted $\mathrm{p}K_{a1} \approx 8 - 5(2) = -2$ (experimental: $-3$, strong acid).
- **(c) Phosphorous acid $\ce{H3PO3} = \ce{HPO(OH)2}$:** $p = 1$, $q = 2$ (**diprotic**, not triprotic); predicted $\mathrm{p}K_{a1} \approx 8 - 5(1) = +3$ (experimental: $1.3$).
- **(d) Hypophosphorous acid $\ce{H3PO2} = \ce{H2PO(OH)}$:** $p = 1$, $q = 1$ (**monoprotic**); predicted $\mathrm{p}K_{a1} \approx +3$ (experimental: $1.2$).

Recognizing the $\ce{P-H}$ bonds explains immediately why $\ce{H3PO2}$ and $\ce{H3PO3}$ are stronger acids than naive formulas $\ce{P(OH)3}$ ($p = 0$, predicted $\mathrm{p}K_a \approx 8$) would suggest.`,
        },
        {
          id: 'chem-16-5-ex2',
          number: '16.5.2',
          title: String.raw`Quantifying Inductive Stabilization Energy ($\Delta\Delta G^\circ$) in Chloroacetic Acids`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, acetic acid ($\ce{CH3COOH}$) has $\mathrm{p}K_a = 4.76$ whereas trichloroacetic acid ($\ce{Cl3CCOOH}$) has $\mathrm{p}K_a = 0.66$. Compute (a) the ratio of their $K_a$ values and (b) the Gibbs energy stabilization $\Delta\Delta G^\circ$ (in $\mathrm{kJ\cdot mol^{-1}}$) conferred by substituting three electronegative $\ce{Cl}$ atoms on the $\alpha$-carbon.`,
          stepsNote: String.raw`Use $\Delta\Delta G^\circ = (2.303\,R T)(\mathrm{p}K_{a,2} - \mathrm{p}K_{a,1})$ with $2.303\,R T = 5.708\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$.`,
          solutionTex: String.raw`**(a) Acid Dissociation Ratio:**
$$\dfrac{K_a(\ce{Cl3CCOOH})}{K_a(\ce{CH3COOH})} = 10^{4.76 - 0.66} = 10^{4.10} = 1.26 \times 10^4$$
Trichloroacetic acid is $12{,}600$ times stronger than acetic acid.

**(b) Inductive Stabilization Energy:**
$$\Delta\Delta G^\circ = (5.708\;\mathrm{kJ\cdot mol^{-1}})(0.66 - 4.76) = (5.708)(-4.10) = -23.4\;\mathrm{kJ\cdot mol^{-1}}$$
Each $\alpha$-chlorine atom withdraws electron density inductively through the $\ce{C-C}$ $\sigma$ framework, stabilizing $\ce{Cl3CCOO-}$ by an average of $-7.8\;\mathrm{kJ\cdot mol^{-1}}$ per chlorine.`,
        },
        {
          id: 'chem-16-5-ex3',
          number: '16.5.3',
          title: String.raw`Ranking Organic Nitrogen Basicity via Resonance and Orbital Hybridization`,
          promptTex: String.raw`Rank the following four nitrogen bases in order of **increasing** aqueous basicity (smallest to largest $K_b$) and justify each step structurally: acetamide ($\ce{CH3CONH2}$), aniline ($\ce{C6H5NH2}$), pyridine ($\ce{C5H5N}$), and methylamine ($\ce{CH3NH2}$).`,
          stepsNote: String.raw`Inspect whether the nitrogen lone pair is localized ($sp^3$ vs. $sp^2$) or delocalized by resonance into an aromatic ring or carbonyl group.`,
          solutionTex: String.raw`$$\ce{CH3CONH2}\;(\text{weakest}) < \ce{C6H5NH2} < \ce{C5H5N} < \ce{CH3NH2}\;(\text{strongest})$$
- **Acetamide ($\ce{CH3CONH2}$, $\mathrm{p}K_b \approx 14.5$):** Strong resonance delocalization into the electronegative carbonyl oxygen ($\ce{-C(O^{-})=NH2+}$) makes the nitrogen essentially non-basic (protonation actually occurs on oxygen).
- **Aniline ($\ce{C6H5NH2}$, $\mathrm{p}K_b = 9.37$):** The lone pair delocalizes into the benzene $\pi$ system, lowering its availability to accept $\ce{H+}$.
- **Pyridine ($\ce{C5H5N}$, $\mathrm{p}K_b = 8.77$):** The lone pair resides in an orthogonal **$sp^2$** orbital (not part of the aromatic sextet), so it remains available, though $33\%$ $s$-character holds it tighter than an $sp^3$ lone pair.
- **Methylamine ($\ce{CH3NH2}$, $\mathrm{p}K_b = 3.36$):** The lone pair is localized in a high-energy **$sp^3$** orbital ($25\%$ $s$-character) further enriched by an electron-donating methyl group.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-5-pp1',
          number: '16.5.1',
          title: String.raw`Ranking Acidity Across Binary Hydrides and Oxoacids`,
          difficulty: 'Foundational',
          promptTex: String.raw`Rank each set in order of increasing aqueous acid strength and state the primary physical factor: (a) $\ce{H2O}$, $\ce{H2S}$, $\ce{H2Se}$, $\ce{H2Te}$; (b) $\ce{HOI}$, $\ce{HOBr}$, $\ce{HOCl}$; (c) $\ce{H2SO3}$, $\ce{H2SeO3}$, $\ce{H2SO4}$.`,
          hintTex: String.raw`Distinguish vertical $\ce{H-X}$ bond-energy trends from oxoacid terminal-oxygen count ($p$) and central-atom electronegativity.`,
          solutionTex: String.raw`- **(a)** $\ce{H2O < H2S < H2Se < H2Te}$: $\ce{H-X}$ bond dissociation energy decreases sharply down Group $16$ as orbital overlap weakens.
- **(b)** $\ce{HOI < HOBr < HOCl}$: same $p = 0$, so increasing central-atom electronegativity ($\ce{I < Br < Cl}$) polarizes $\ce{O-H}$ more strongly.
- **(c)** $\ce{H2SeO3 < H2SO3 < H2SO4}$: $\ce{H2SO3}$ beats $\ce{H2SeO3}$ ($p = 1$ for both, $\chi_{\ce{S}} > \chi_{\ce{Se}}$), and $\ce{H2SO4}$ ($p = 2$) is far stronger than either.`,
        },
        {
          id: 'chem-16-5-pp2',
          number: '16.5.2',
          title: String.raw`Resonance Stabilization Energy of Phenoxide vs. Ethoxide`,
          difficulty: 'Standard',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, phenol ($\ce{C6H5OH}$) has $\mathrm{p}K_a = 9.95$ whereas ethanol ($\ce{CH3CH2OH}$) has $\mathrm{p}K_a = 15.90$. Calculate the ratio $\dfrac{K_a(\text{phenol})}{K_a(\text{ethanol})}$ and the extra Gibbs energy stabilization $\Delta\Delta G^\circ$ (in $\mathrm{kJ\cdot mol^{-1}}$) of phenoxide over ethoxide.`,
          hintTex: String.raw`Evaluate $10^{\Delta\mathrm{p}K_a}$ and $\Delta\Delta G^\circ = (5.708\;\mathrm{kJ\cdot mol^{-1}})\Delta\mathrm{p}K_a$.`,
          solutionTex: String.raw`$$\dfrac{K_a(\text{phenol})}{K_a(\text{ethanol})} = 10^{15.90 - 9.95} = 10^{5.95} = 8.91 \times 10^5$$
$$\Delta\Delta G^\circ = (5.708\;\mathrm{kJ\cdot mol^{-1}})(9.95 - 15.90) = -34.0\;\mathrm{kJ\cdot mol^{-1}}$$
Delocalizing the negative charge of $\ce{C6H5O-}$ onto the ortho and para ring carbons stabilizes phenoxide by $34.0\;\mathrm{kJ\cdot mol^{-1}}$ relative to localized ethoxide.`,
        },
        {
          id: 'chem-16-5-pp3',
          number: '16.5.3',
          title: String.raw`Thermodynamic Explanation of Why $\ce{HF}$ Is Weak While $\ce{HCl}$ Is Strong`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using gas-phase bond energies ($\mathrm{BDE}(\ce{H-F}) = 570$, $\mathrm{BDE}(\ce{H-Cl}) = 432\;\mathrm{kJ\cdot mol^{-1}}$), electron affinities ($\mathrm{EA}(\ce{F}) = -328$, $\mathrm{EA}(\ce{Cl}) = -349\;\mathrm{kJ\cdot mol^{-1}}$), and anion hydration enthalpies ($\Delta_{\mathrm{hyd}} H^\circ(\ce{F-}) = -504$, $\Delta_{\mathrm{hyd}} H^\circ(\ce{Cl-}) = -363\;\mathrm{kJ\cdot mol^{-1}}$), compute the enthalpy difference $\Delta H_{\mathrm{ion}}^\circ(\ce{HF}) - \Delta H_{\mathrm{ion}}^\circ(\ce{HCl})$ (assuming $\Delta_{\mathrm{hyd}} H^\circ(\ce{HF}) - \Delta_{\mathrm{hyd}} H^\circ(\ce{HCl}) \approx -30\;\mathrm{kJ\cdot mol^{-1}}$) and explain the additional entropy penalty that makes $\ce{HF}$ a weak acid in water.`,
          hintTex: String.raw`Subtract the Born-Haber enthalpy expressions for $\ce{HF}$ and $\ce{HCl}$; the identical terms $\mathrm{IE}(\ce{H})$ and $\Delta_{\mathrm{hyd}} H^\circ(\ce{H+})$ cancel exactly.`,
          solutionTex: String.raw`Subtracting the Born-Haber ionization enthalpies eliminates $\mathrm{IE}(\ce{H})$ and $\Delta_{\mathrm{hyd}} H^\circ(\ce{H+})$:
$$\Delta\Delta H_{\mathrm{ion}}^\circ = \Delta\mathrm{BDE} + \Delta\mathrm{EA} + \Delta(\Delta_{\mathrm{hyd}} H^\circ(\ce{X-})) - \Delta(\Delta_{\mathrm{hyd}} H^\circ(\ce{HX}))$$
$$= (570 - 432) + (-328 - (-349)) + (-504 - (-363)) - (-30)$$
$$= +138 + 21 - 141 + 30 = +48\;\mathrm{kJ\cdot mol^{-1}}$$
Even though the small $\ce{F-}$ ion is hydrated $141\;\mathrm{kJ\cdot mol^{-1}}$ more strongly than $\ce{Cl-}$, the exceptionally strong $\ce{H-F}$ bond ($+138\;\mathrm{kJ\cdot mol^{-1}}$), smaller electron affinity of $\ce{F}$ ($+21\;\mathrm{kJ\cdot mol^{-1}}$), and strong $\ce{HF\cdots H2O}$ hydrogen bonding ($+30\;\mathrm{kJ\cdot mol^{-1}}$) leave $\ce{HF}$ enthalpically $48\;\mathrm{kJ\cdot mol^{-1}}$ less favorable to ionize. Furthermore, the compact $\ce{F-}$ ion orders surrounding water tightly ($\Delta S_{\mathrm{ion}}^\circ(\ce{HF}) \approx -88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, contributing $+26\;\mathrm{kJ\cdot mol^{-1}}$ to $-T\Delta S^\circ$), firmly making $\ce{HF}$ a weak acid ($\mathrm{p}K_a = +3.17$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Thermodynamic Link to $\\mathrm{p}K_a$',
          formulaTex: String.raw`\Delta G_{\mathrm{ion}}^\circ = (2.303\,R T)\,\mathrm{p}K_a = (5.71\;\mathrm{kJ\cdot mol^{-1}})\,\mathrm{p}K_a \qquad (298.15\;\mathrm{K})`,
          conditionNote: String.raw`Every $1$-unit decrease in $\mathrm{p}K_a$ represents $5.71\;\mathrm{kJ\cdot mol^{-1}}$ of additional conjugate-base stabilization.`,
        },
        {
          name: 'Pauling’s Oxoacid Rules',
          formulaTex: String.raw`\mathrm{p}K_{a1} \approx 8 - 5p, \qquad \mathrm{p}K_{a(n+1)} - \mathrm{p}K_{an} \approx 5`,
          conditionNote: String.raw`Applies to $\ce{EO}_p(\ce{OH})_q$ where $p$ counts terminal $=\ce{O}$ atoms only.`,
        },
        {
          name: 'Binary Hydride Trends',
          formulaTex: String.raw`\text{Period: }\ce{CH4 < NH3 < H2O < HF}, \qquad \text{Group: }\ce{HF \ll HCl < HBr < HI}`,
          conditionNote: String.raw`Electronegativity dominates across a period; $\ce{H-X}$ bond dissociation energy dominates down a group.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming $\ce{HF}$ is a strong acid because fluorine is the most electronegative element; $\ce{HF}$ is weak ($K_a = 6.8 \times 10^{-4}$) due to its high $\mathrm{BDE}$ and unfavorable hydration entropy of $\ce{F-}$.`,
        String.raw`Treating $\ce{H3PO3}$ as triprotic and $\ce{H3PO2}$ as triprotic; $\ce{P-H}$ hydrogens are non-acidic, making them diprotic and monoprotic respectively.`,
        String.raw`Predicting $\ce{Me3N}$ to be the strongest methylamine base in water; reduced cation hydration makes secondary $\ce{Me2NH}$ the strongest aqueous base.`,
      ],
    },
    {
      id: 'chem-16-6',
      chapterNumber: 16,
      sectionCode: '16.6',
      title: String.raw`Lewis Acid-Base Theory, Frontier Orbitals, HSAB Principle, and Non-Aqueous Superacids`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-3', 'chem-16-5'],
      toolConnections: [
        {
          pageId: 'hsab',
          label: 'Hard and Soft Acids and Bases (HSAB)',
          context: String.raw`Classify Lewis acid-base preferences via Pearson hardness $\eta$ and frontier orbitals.`,
        },
      ],
      learningObjectives: [
        String.raw`Identify **Lewis acids** (LUMO electron-pair acceptors) and **Lewis bases** (HOMO electron-pair donors) across main-group, organic, and coordination complexes, including **Frustrated Lewis Pairs (FLPs)**.`,
        String.raw`Apply **Pearson's HSAB principle** and Parr-Pearson **absolute chemical hardness** ($\eta = \dfrac{I - A}{2}$) to predict metathesis selectivity, ambidentate ligand binding, and geochemical/biological complexation.`,
        String.raw`Compute quantitative Lewis adduct enthalpies via the **Drago-Wayland $E$-$C$ equation** ($-\Delta H = E_A E_B + C_A C_B$).`,
        String.raw`Analyze non-aqueous solvent autoionization (liquid $\ce{NH3}$, liquid $\ce{HF}$) and Lewis-enhanced **Brønsted superacids** ($\ce{HF/SbF5}$, $\ce{FSO3H/SbF5}$).`,
      ],
      overviewTex: String.raw`**G. N. Lewis** (1923) unified acid-base chemistry beyond protons: a **Lewis acid** accepts an electron pair into a low-lying empty orbital (**LUMO**) from a **Lewis base** donating a lone pair from a high-lying filled orbital (**HOMO**) to form a coordinate adduct $\ce{A-B}$. Partitioning that interaction into ionic versus covalent contributions produces **Pearson's Hard-Soft Acid-Base (HSAB) principle**, the quantitative **Drago-Wayland $E$-$C$ model**, and the chemistry of non-aqueous **superacids** capable of protonating saturated alkanes.`,
      lectureBlocks: [
        {
          id: 'chem-16-6-b1',
          heading: '1. Lewis Adducts, Frontier Molecular Orbitals (HOMO-LUMO), and Frustrated Lewis Pairs',
          bodyTex: String.raw`Every Brønsted acid-base reaction is a special case of Lewis adduct formation ($\ce{H+}$ is the prototypical Lewis acid). Major classes of **Lewis acids** include:
- **Incomplete-octet main-group molecules:** $\ce{BF3}$, $\ce{BCl3}$, $\ce{AlCl3}$, $\ce{BH3}$ (empty valence $p$ orbital).
- **Polar multiple-bond electrophiles:** $\ce{CO2}$, $\ce{SO3}$, carbonyls $\ce{R2C=O}$ (low-lying $\pi^*$ LUMO; e.g., $\ce{CO2 + OH- -> HCO3-}$).
- **Hypervalent acceptors:** $\ce{SiF4}$, $\ce{SnCl4}$, $\ce{SbF5}$ (low-lying $\sigma^*$ LUMOs; e.g., $\ce{SbF5 + F- -> SbF6-}$).
- **Metal cations:** $\ce{Fe^{3+}}$, $\ce{Cu^{2+}}$, $\ce{Ag+}$, $\ce{Pt^{2+}}$ forming coordination complexes ($[\ce{Ag(NH3)2}]^+$, $[\ce{Fe(CN)6}]^{3-}$).

In frontier molecular orbital (FMO) perturbation theory, covalent stabilization scales inversely with the HOMO-LUMO energy gap:
$$\Delta E_{\mathrm{cov}} \approx -\dfrac{H_{AB}^2}{E_{\mathrm{LUMO}}(A) - E_{\mathrm{HOMO}}(B)}$$
When bulky substituents prevent a strong Lewis acid and a strong Lewis base from forming a classical adduct (extreme steric **F-strain**), they form a **Frustrated Lewis Pair (FLP)** such as $\ce{(t\text{-}Bu)3P} + \ce{B(C6F5)3}$. Their unquenched reactivity heterolytically cleaves strong nonpolar bonds such as $\ce{H2}$ at room temperature without any transition-metal catalyst:
$$\ce{(t\text{-}Bu)3P + B(C6F5)3 + H2 -> [(t\text{-}Bu)3PH]+[HB(C6F5)3]-}$$`,
        },
        {
          id: 'chem-16-6-b2',
          heading: '2. Pearson’s HSAB Principle and Parr-Pearson Absolute Hardness ($\\eta$)',
          bodyTex: String.raw`Ralph Pearson observed empirically that Lewis adducts divide cleanly into two selectivity regimes (**HSAB principle**): **hard acids prefer hard bases** (electrostatic, charge-controlled bonding) and **soft acids prefer soft bases** (covalent, frontier-orbital-controlled bonding). Robert Parr and Pearson formalized **absolute electronegativity** ($\chi$) and **absolute hardness** ($\eta$) from ionization energy ($I$) and electron affinity ($A$):
$$\chi = \dfrac{I + A}{2}, \qquad \eta = \dfrac{I - A}{2}$$
Hard species have a large HOMO-LUMO gap (large $\eta$, small radius, high charge density, low polarizability); soft species have a small HOMO-LUMO gap (small $\eta$, large radius, diffuse polarizable electron cloud):

$$\begin{array}{lll}
\hline
\textbf{Category} & \textbf{Lewis Acids} & \textbf{Lewis Bases} \\
\hline
\textbf{Hard} & \ce{H+}, \ce{Li+}, \ce{Na+}, \ce{Mg^{2+}}, \ce{Al^{3+}}, \ce{Fe^{3+}}, \ce{Cr^{3+}}, \ce{BF3}, \ce{Ti^{4+}} & \ce{F-}, \ce{OH-}, \ce{H2O}, \ce{ROH}, \ce{R2O}, \ce{NH3}, \ce{CO3^{2-}}, \ce{PO4^{3-}} \\
\textbf{Borderline} & \ce{Fe^{2+}}, \ce{Co^{2+}}, \ce{Ni^{2+}}, \ce{Cu^{2+}}, \ce{Zn^{2+}}, \ce{Pb^{2+}}, \ce{SO2} & \ce{Br-}, \ce{NO2-}, \ce{C5H5N}\text{ (pyridine)}, \ce{C6H5NH2}, \ce{N3-} \\
\textbf{Soft} & \ce{Cu+}, \ce{Ag+}, \ce{Au+}, \ce{Hg^{2+}}, \ce{Cd^{2+}}, \ce{Pt^{2+}}, \ce{Pd^{2+}}, \ce{I2}, \ce{BH3} & \ce{I-}, \ce{H-}, \ce{RSH}, \ce{R2S}, \ce{CN-}, \ce{CO}, \ce{PR3}, \ce{C2H4} \\
\hline
\end{array}$$

HSAB immediately explains why hard metals occur geologically as oxide/carbonate ores ($\ce{Al2O3}$, $\ce{CaCO3}$) while soft heavy metals occur as sulfide ores ($\ce{HgS}$, $\ce{Ag2S}$, $\ce{PbS}$), why $\ce{Hg^{2+}}$ and $\ce{Cd^{2+}}$ are acutely toxic (binding soft cysteine $-\ce{SH}$ thiolates in enzymes), and why ambidentate thiocyanate ($\ce{SCN-}$) binds hard $\ce{Fe^{3+}}$ through nitrogen ($\ce{Fe-NCS}$) but soft $\ce{Hg^{2+}}$ through sulfur ($\ce{Hg-SCN}$).`,
        },
        {
          id: 'chem-16-6-b3',
          heading: '3. Drago-Wayland $E$-$C$ Equation, Non-Aqueous Solvents, and Superacids',
          bodyTex: String.raw`Russell Drago and Bradford Wayland quantified electrostatic ($E$) versus covalent ($C$) Lewis adduct formation enthalpies (in nonpolar solvents or the gas phase) with a two-parameter equation:
$$-\Delta H_{\mathrm{adduct}} = E_A E_B + C_A C_B$$
Hard acids/bases possess large $\dfrac{E}{C}$ ratios (e.g., phenol $E_A = 4.33$, $C_A = 0.442$), whereas soft acids/bases possess large $\dfrac{C}{E}$ ratios (e.g., $\ce{I2}$ reference $E_A = 1.00$, $C_A = 1.00$; $\ce{Me2S}$ $E_B = 0.343$, $C_B = 7.46$ in $(\mathrm{kcal\cdot mol^{-1}})^{1/2}$).

**Solvent-System Theory and Superacids:** Autoionization extends to any protic non-aqueous solvent, such as liquid ammonia ($2\ce{NH3(l) <=> NH4+ + NH2-}$, $K_{\mathrm{am}} \approx 10^{-30}$ at $-50^\circ\mathrm{C}$, where $\ce{NH4Cl}$ is a strong acid and $\ce{NaNH2}$ is a strong base) and anhydrous $\ce{HF}$ ($3\ce{HF <=> H2F+ + HF2-}$). Adding the powerful fluoride-accepting Lewis acid $\ce{SbF5}$ to liquid $\ce{HF}$ or $\ce{FSO3H}$ strips fluoride into the exceptionally weakly basic anion $\ce{SbF6-}$, generating **superacids** (defined as any medium more acidic than $100\%$ $\ce{H2SO4}$, Hammett acidity $H_0 < -12$):
$$2\ce{HF + SbF5 -> H2F+ + SbF6-} \qquad (H_0 \approx -21\text{ to }-28)$$
Because $\ce{H2F+}$ is an extraordinarily potent proton donor and $\ce{SbF6-}$ will not re-abstract the proton, Olah's **magic acid** ($\ce{FSO3H/SbF5}$) and **fluoroantimonic acid** ($\ce{HF/SbF5}$) protonate $\ce{C-H}$ $\sigma$ bonds of saturated alkanes to form stable carbocations (e.g., $\ce{(CH3)3CH + H+ -> (CH3)3C+ + H2}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-16-6-ex1',
          number: '16.6.1',
          title: String.raw`Predicting Metathesis Direction Using Pearson's HSAB Principle`,
          promptTex: String.raw`Predict whether each double-displacement equilibrium lies to the right ($K > 1$) or to the left ($K < 1$) using HSAB classification:
(a) $\ce{LiI(s) + CsF(s) <=> LiF(s) + CsI(s)}$
(b) $\ce{HgF2(s) + BeI2(s) <=> BeF2(s) + HgI2(s)}$`,
          stepsNote: String.raw`Classify every cation and anion as hard or soft; reactions proceed spontaneously toward hard-hard plus soft-soft pairings.`,
          solutionTex: String.raw`**(a) $\ce{LiI + CsF <=> LiF + CsI}$:**
- $\ce{Li+}$ (small, hard) + $\ce{F-}$ (small, hard) forms a **hard-hard** pair ($\ce{LiF}$).
- $\ce{Cs+}$ (large, softer) + $\ce{I-}$ (large, soft) forms a **soft-soft** pair ($\ce{CsI}$).
Therefore the equilibrium lies strongly **to the right** ($K > 1$, $\Delta H^\circ \approx -134\;\mathrm{kJ\cdot mol^{-1}}$).

**(b) $\ce{HgF2 + BeI2 <=> BeF2 + HgI2}$:**
- $\ce{Be^{2+}}$ (hard) pairs preferentially with $\ce{F-}$ (hard) in $\ce{BeF2}$.
- $\ce{Hg^{2+}}$ (soft) pairs preferentially with $\ce{I-}$ (soft) in $\ce{HgI2}$.
Therefore this reaction also lies overwhelmingly **to the right** ($K \gg 1$, $\Delta H^\circ \approx -395\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-16-6-ex2',
          number: '16.6.2',
          title: String.raw`Computing Parr-Pearson Hardness ($\eta$) and Drago-Wayland Adduct Enthalpies`,
          promptTex: String.raw`(a) Using gas-phase ionization energies and electron affinities ($I(\ce{F}) = 17.42\;\mathrm{eV}$, $A(\ce{F}) = 3.40\;\mathrm{eV}$; $I(\ce{I}) = 10.45\;\mathrm{eV}$, $A(\ce{I}) = 3.06\;\mathrm{eV}$), calculate the absolute hardness $\eta$ of $\ce{F}$ vs. $\ce{I}$ and verify which is harder. (b) Using Drago-Wayland parameters in $(\mathrm{kcal\cdot mol^{-1}})^{1/2}$ ($\ce{I2}$: $E_A = 1.00, C_A = 1.00$; pyridine: $E_B = 1.17, C_B = 6.40$; diethyl ether: $E_B = 0.963, C_B = 3.25$), calculate $\Delta H_{\mathrm{adduct}}$ in $\mathrm{kcal\cdot mol^{-1}}$ and $\mathrm{kJ\cdot mol^{-1}}$ for $\ce{I2}$-pyridine and $\ce{I2}$-diethyl ether.`,
          stepsNote: String.raw`Use $\eta = \dfrac{I - A}{2}$ for part (a) and $-\Delta H = E_A E_B + C_A C_B$ (with $1\;\mathrm{kcal} = 4.184\;\mathrm{kJ}$) for part (b).`,
          solutionTex: String.raw`**(a) Absolute Chemical Hardness ($\eta$):**
$$\eta(\ce{F}) = \dfrac{17.42 - 3.40}{2} = 7.01\;\mathrm{eV}, \qquad \eta(\ce{I}) = \dfrac{10.45 - 3.06}{2} = 3.70\;\mathrm{eV}$$
Fluorine's hardness is nearly double that of iodine, quantifying why $\ce{F-}$ is a classic hard base while $\ce{I-}$ is a soft base.

**(b) Drago-Wayland Adduct Enthalpies:**
- **$\ce{I2}$ + Pyridine:**
$$-\Delta H = (1.00)(1.17) + (1.00)(6.40) = 7.57\;\mathrm{kcal\cdot mol^{-1}} \implies \Delta H = -7.57\;\mathrm{kcal\cdot mol^{-1}} = -31.7\;\mathrm{kJ\cdot mol^{-1}}$$
- **$\ce{I2}$ + Diethyl Ether:**
$$-\Delta H = (1.00)(0.963) + (1.00)(3.25) = 4.21\;\mathrm{kcal\cdot mol^{-1}} \implies \Delta H = -4.21\;\mathrm{kcal\cdot mol^{-1}} = -17.6\;\mathrm{kJ\cdot mol^{-1}}$$
Notice that $85\%$ of the $\ce{I2}$-pyridine bond energy comes from the covalent $C_A C_B$ term, explaining why soft $\ce{I2}$ binds pyridine nearly twice as exothermically as diethyl ether.`,
        },
        {
          id: 'chem-16-6-ex3',
          number: '16.6.3',
          title: String.raw`Lewis-Enhanced Superacidity of $\ce{HF/SbF5}$ and Alkane Protonation`,
          promptTex: String.raw`Write balanced chemical equations showing (a) how adding $\ce{SbF5}$ amplifies the Brønsted acidity of anhydrous $\ce{HF}$ and (b) how the resulting superacid converts isobutane ($\ce{(CH3)3CH}$) into the persistent $\textit{tert}$-butyl carbocation ($\ce{(CH3)3C+}$) with evolution of $\ce{H2}$ gas. Identify the Lewis acid and Lewis base in step (a).`,
          stepsNote: String.raw`$\ce{SbF5}$ is a potent fluoride-ion acceptor (Lewis acid), pulling $\ce{F-}$ away from $\ce{HF}$ to generate $\ce{H2F+}$ and the non-nucleophilic counterion $\ce{SbF6-}$.`,
          solutionTex: String.raw`**(a) Superacid Generation:**
$$2\ce{HF + SbF5 -> H2F+ + SbF6-}$$
Here $\ce{SbF5}$ acts as the **Lewis acid** (accepting a lone pair from $\ce{F-}$ to expand from trigonal bipyramidal to octahedral $\ce{SbF6-}$), and $\ce{HF}$ acts as the **Lewis base** (fluoride donor).

**(b) Alkane Protonation via $3$-Center-$2$-Electron Carbonium Intermediate:**
$$\ce{(CH3)3CH + H2F+ -> [(CH3)3C-H2]+ + HF -> (CH3)3C+ + H2(g) + HF}$$
Because $\ce{SbF6-}$ is an extraordinarily weak base and poor nucleophile, the $\ce{(CH3)3C+}$ carbocation persists indefinitely in solution and can be observed directly by $\ce{^{1}H}$ and $\ce{^{13}C}$ NMR spectroscopy.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-16-6-pp1',
          number: '16.6.1',
          title: String.raw`Identifying Lewis Acids, Lewis Bases, and Ambidentate HSAB Preferences`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Identify the Lewis acid and Lewis base in each reaction: (i) $\ce{BF3 + NH3 -> F3B-NH3}$; (ii) $\ce{SO3 + H2O -> H2SO4}$; (iii) $\ce{Ag+ + 2 CN- -> [Ag(CN)2]-}$. (b) Predict whether the ambidentate ligand $\ce{SCN-}$ coordinates through $\ce{N}$ or $\ce{S}$ to $\ce{Cr^{3+}}$ versus $\ce{Pd^{2+}}$.`,
          hintTex: String.raw`Track which species donates the electron pair (Lewis base) and which accepts it (Lewis acid); classify $\ce{Cr^{3+}}$ (hard) and $\ce{Pd^{2+}}$ (soft).`,
          solutionTex: String.raw`**(a)** (i) Lewis acid $\ce{BF3}$, Lewis base $\ce{NH3}$; (ii) Lewis acid $\ce{SO3}$, Lewis base $\ce{H2O}$; (iii) Lewis acid $\ce{Ag+}$, Lewis base $\ce{CN-}$.

**(b)** Hard $\ce{Cr^{3+}}$ binds the harder nitrogen donor ($\ce{Cr-NCS}$, isothiocyanato), whereas soft $\ce{Pd^{2+}}$ binds the softer, more polarizable sulfur donor ($\ce{Pd-SCN}$, thiocyanato).`,
        },
        {
          id: 'chem-16-6-pp2',
          number: '16.6.2',
          title: String.raw`Drago-Wayland Reversal Between Hard Phenol and Soft $\ce{I2}$ Toward $\ce{Et2O}$ vs. $\ce{Me2S}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Using Drago-Wayland parameters in $(\mathrm{kcal\cdot mol^{-1}})^{1/2}$ (phenol: $E_A = 4.33, C_A = 0.442$; $\ce{I2}$: $E_A = 1.00, C_A = 1.00$; $\ce{Et2O}$: $E_B = 0.963, C_B = 3.25$; $\ce{Me2S}$: $E_B = 0.343, C_B = 7.46$), compute $\Delta H_{\mathrm{adduct}}$ (in $\mathrm{kcal\cdot mol^{-1}}$ and $\mathrm{kJ\cdot mol^{-1}}$) for all four acid-base pairs and verify the HSAB selectivity reversal.`,
          hintTex: String.raw`Evaluate $-\Delta H = E_A E_B + C_A C_B$ for all four pairs and compare oxygen vs. sulfur preference for each acid.`,
          solutionTex: String.raw`**Hard Acid (Phenol, $\dfrac{E_A}{C_A} = 9.80$):**
- Phenol + $\ce{Et2O}$ (hard $\ce{O}$): $-\Delta H = (4.33)(0.963) + (0.442)(3.25) = 5.61\;\mathrm{kcal\cdot mol^{-1}}$ ($\Delta H = -23.5\;\mathrm{kJ\cdot mol^{-1}}$).
- Phenol + $\ce{Me2S}$ (soft $\ce{S}$): $-\Delta H = (4.33)(0.343) + (0.442)(7.46) = 4.78\;\mathrm{kcal\cdot mol^{-1}}$ ($\Delta H = -20.0\;\mathrm{kJ\cdot mol^{-1}}$).
Phenol prefers hard $\ce{Et2O}$ over soft $\ce{Me2S}$ by $3.5\;\mathrm{kJ\cdot mol^{-1}}$.

**Soft Acid ($\ce{I2}$, $\dfrac{E_A}{C_A} = 1.00$):**
- $\ce{I2}$ + $\ce{Et2O}$: $-\Delta H = (1.00)(0.963) + (1.00)(3.25) = 4.21\;\mathrm{kcal\cdot mol^{-1}}$ ($\Delta H = -17.6\;\mathrm{kJ\cdot mol^{-1}}$).
- $\ce{I2}$ + $\ce{Me2S}$: $-\Delta H = (1.00)(0.343) + (1.00)(7.46) = 7.80\;\mathrm{kcal\cdot mol^{-1}}$ ($\Delta H = -32.6\;\mathrm{kJ\cdot mol^{-1}}$).
Soft $\ce{I2}$ reverses preference sharply, binding soft $\ce{Me2S}$ $15.0\;\mathrm{kJ\cdot mol^{-1}}$ more strongly than $\ce{Et2O}$.`,
        },
        {
          id: 'chem-16-6-pp3',
          number: '16.6.3',
          title: String.raw`Deriving Charge Transfer $\Delta N = \dfrac{\chi_A - \chi_B}{2(\eta_A + \eta_B)}$ from Chemical Hardness`,
          difficulty: 'Derivation',
          promptTex: String.raw`In conceptual density functional theory, the electronic energy of a species upon changing its electron count by $\delta N$ expands quadratically as $E(N_0 + \delta N) \approx E(N_0) - \chi\,\delta N + \eta\,(\delta N)^2$, where $\chi = \dfrac{I + A}{2}$ and $\eta = \dfrac{I - A}{2}$. Suppose $\Delta N$ electrons transfer from Lewis base $B$ to Lewis acid $A$ ($\delta N_A = +\Delta N$, $\delta N_B = -\Delta N$). Minimize the total energy change $\Delta E(\Delta N) = \Delta E_A + \Delta E_B$ with respect to $\Delta N$ to derive the Sanderson-Parr charge-transfer formula $\Delta N = \dfrac{\chi_A - \chi_B}{2(\eta_A + \eta_B)}$ and the stabilization energy $\Delta E_{\min} = -\dfrac{(\chi_A - \chi_B)^2}{4(\eta_A + \eta_B)}$.`,
          hintTex: String.raw`Write $\Delta E(\Delta N) = -(\chi_A - \chi_B)\Delta N + (\eta_A + \eta_B)(\Delta N)^2$ and set $\dfrac{d\Delta E}{d\Delta N} = 0$.`,
          solutionTex: String.raw`Summing the energy changes of the electron-accepting acid ($\delta N_A = +\Delta N$) and electron-donating base ($\delta N_B = -\Delta N$):
$$\Delta E(\Delta N) = \left[-\chi_A \Delta N + \eta_A(\Delta N)^2\right] + \left[+\chi_B \Delta N + \eta_B(\Delta N)^2\right]$$
$$\Delta E(\Delta N) = -(\chi_A - \chi_B)\Delta N + (\eta_A + \eta_B)(\Delta N)^2$$
Setting the first derivative equal to zero (equivalent to equalizing the chemical potentials $\mu_A = \mu_B$):
$$\dfrac{d\Delta E}{d\Delta N} = -(\chi_A - \chi_B) + 2(\eta_A + \eta_B)\Delta N = 0 \implies \Delta N = \dfrac{\chi_A - \chi_B}{2(\eta_A + \eta_B)}$$
Substituting $\Delta N$ back into $\Delta E$ yields the maximum covalent charge-transfer stabilization:
$$\Delta E_{\min} = -\dfrac{(\chi_A - \chi_B)^2}{4(\eta_A + \eta_B)}$$
Soft-soft interactions have small $\eta_A + \eta_B$, maximizing covalent charge-transfer stabilization $\Delta E_{\min}$ directly.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Parr-Pearson Electronegativity and Hardness',
          formulaTex: String.raw`\chi = \dfrac{I + A}{2}, \qquad \eta = \dfrac{I - A}{2}, \qquad \Delta N = \dfrac{\chi_A - \chi_B}{2(\eta_A + \eta_B)}`,
          conditionNote: String.raw`Large $\eta$ denotes hard (electrostatic) behavior; small $\eta$ denotes soft (covalent, polarizable) behavior.`,
        },
        {
          name: 'Drago-Wayland $E$-$C$ Equation',
          formulaTex: String.raw`-\Delta H_{\mathrm{adduct}} = E_A E_B + C_A C_B`,
          conditionNote: String.raw`$E$ measures electrostatic tendency; $C$ measures covalent tendency (gas phase or weakly coordinating solvents).`,
        },
        {
          name: 'FMO Covalent Adduct Stabilization',
          formulaTex: String.raw`\Delta E_{\mathrm{cov}} \approx -\dfrac{H_{AB}^2}{E_{\mathrm{LUMO}}(A) - E_{\mathrm{HOMO}}(B)}`,
          conditionNote: String.raw`Smaller HOMO-LUMO gap and larger orbital overlap $H_{AB}$ produce stronger covalent Lewis adducts.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing "hard/soft" with "strong/weak"; $\ce{OH-}$ (hard) and $\ce{H-}$ (soft) are both extremely strong bases, while $\ce{H2O}$ (hard) and $\ce{CO}$ (soft) are weaker bases with opposite HSAB preferences.`,
        String.raw`Assuming every Lewis acid must contain a hydrogen atom or empty $p$ orbital; $\ce{CO2}$, $\ce{SO3}$, $\ce{SiF4}$, and transition-metal cations are all potent Lewis acids.`,
        String.raw`Forgetting to convert Drago-Wayland enthalpy values from $\mathrm{kcal\cdot mol^{-1}}$ to $\mathrm{kJ\cdot mol^{-1}}$ ($\times 4.184$) when using standard tabulated $E, C$ constants.`,
      ],
    },
  ],
};

export default chapter;
