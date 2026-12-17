import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 17,
  title: 'Additional Aspects of Acid–Base Equilibria',
  subtitle: 'Common-ion suppression, Henderson–Hasselbalch buffer equation, van Slyke buffer capacity, quantitative neutralization stoichiometry, and strong/weak acid–base titration curves with indicators.',
  sections: [
    {
      id: 'chem-17-1',
      chapterNumber: 17,
      sectionCode: '17.1',
      title: 'The Common-Ion Effect and Buffer Action',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-15-3', 'chem-16-2'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation & Bjerrum Diagrams',
          context: 'Inspect the van Slyke buffer capacity β(pH) peaking sharply at pH = pK_a.',
        },
      ],
      learningObjectives: [
        String.raw`Quantify how adding a **common ion** (e.g., $\ce{CH3COO^-}$ added to $\ce{CH3COOH}$) suppresses weak acid/base ionization via Le Chatelier's principle.`,
        String.raw`Explain molecularly why a conjugate **buffer** ($\ce{HA} + \ce{A^-}$) resists large $\mathrm{pH}$ swings upon small strong-acid ($\ce{H3O^+}$) or strong-base ($\ce{OH^-}$) additions.`,
        String.raw`Analyze **buffer capacity** ($\beta = \dfrac{dC_b}{d\mathrm{pH}}$) and buffer range ($\mathrm{p}K_a \pm 1$).`,
      ],
      overviewTex: String.raw`Adding the conjugate salt of a weak acid introduces a **common ion** that drives dissociation backward, lowering both $[\ce{H3O^+}]$ and percent ionization. When comparable concentrations of weak acid $\ce{HA}$ and conjugate base $\ce{A^-}$ coexist in solution, they form a **buffer** capable of absorbing incoming $\ce{H3O^+}$ or $\ce{OH^-}$ with minimal change in $\mathrm{pH}$.`,
      lectureBlocks: [
        {
          id: 'chem-17-1-common-ion',
          heading: '1. Common-Ion Suppression & Buffer Capacity (van Slyke β)',
          bodyTex: String.raw`With both initial acid $C_a$ and conjugate salt $C_b$ present:
\begin{equation}
K_a = \dfrac{[\ce{H3O^+}](C_b + x)}{C_a - x} \approx \dfrac{[\ce{H3O^+}]C_b}{C_a}.
\end{equation}
Incoming strong acid reacts stoichiometrically with conjugate base ($\ce{A^- + H3O^+ -> HA + H2O}$), while strong base converts weak acid into conjugate base ($\ce{HA + OH^- -> A^- + H2O}$).

Differentiating the charge-balance curve yields the exact **van Slyke buffer capacity**:
\begin{equation}
\beta = 2.303\!\left([\ce{H3O^+}] + [\ce{OH^-}] + \dfrac{C_{\mathrm{tot}} K_a [\ce{H3O^+}]}{(K_a + [\ce{H3O^+}])^2}\right),
\end{equation}
which attains its maximum $\beta_{\max} \approx 0.576\,C_{\mathrm{tot}}$ at **$[\ce{H3O^+}] = K_a$** ($\mathrm{pH} = \mathrm{p}K_a$, $1:1$ molar ratio)!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-17-1-1',
          number: 'Example 17.1.1',
          title: 'Common-Ion Suppression of Acetic Acid Ionization',
          promptTex: String.raw`Compare the $\mathrm{pH}$ and percent ionization of $0.100\;\mathrm{M}\;\ce{CH3COOH}$ ($K_a = 1.8\times 10^{-5}$) (a) in pure water and (b) in $0.100\;\mathrm{M}\;\ce{NaCH3COO(aq)}$.`,
          stepsNote: String.raw`Notice how adding $0.100\;\mathrm{M}$ acetate cuts $x$ by more than two orders of magnitude.`,
          solutionTex: String.raw`(a) Pure acid: $x = \sqrt{(1.8\times 10^{-5})(0.100)} = 1.34\times 10^{-3}\;\mathrm{M} \implies \mathrm{pH} = 2.87$, ionization $= 1.34\%$.
(b) With $0.100\;\mathrm{M}\;\ce{CH3COO^-}$ common ion:
$$K_a = \dfrac{x(0.100 + x)}{0.100 - x} \approx x = 1.8\times 10^{-5}\;\mathrm{M} \implies \mathrm{pH} = 4.74, \quad \%\;\text{ion} = \dfrac{1.8\times 10^{-5}}{0.100}\times 100\% = 0.018\%.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-17-1-1',
          number: '17.1',
          title: 'Comparing Two Buffers of Different Concentration',
          difficulty: 'Foundational',
          promptTex: String.raw`Compare Buffer A ($0.050\;\mathrm{M}\;\ce{HA} / 0.050\;\mathrm{M}\;\ce{A^-}$) and Buffer B ($0.50\;\mathrm{M}\;\ce{HA} / 0.50\;\mathrm{M}\;\ce{A^-}$) sharing $\mathrm{p}K_a = 4.74$. How do their initial $\mathrm{pH}$ values and buffer capacities compare?`,
          hintTex: String.raw`Check the ratio $[\ce{A^-}]/[\ce{HA}]$ vs. absolute total molarity $C_{\mathrm{tot}}$.`,
          solutionTex: String.raw`Both buffers have identical initial $\mathrm{pH} = 4.74$ (same ratio $1:1$), but **Buffer B has $10\times$ larger buffer capacity** ($\beta \propto C_{\mathrm{tot}}$) and resists $10\times$ as much added $\ce{H3O^+}$ or $\ce{OH^-}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Maximum Buffer Capacity',
          formulaTex: String.raw`\beta_{\max} \approx 0.576\,C_{\mathrm{tot}} \quad \text{at } \mathrm{pH} = \mathrm{p}K_a`,
          conditionNote: 'Effective buffer window spans pK_a − 1 ≤ pH ≤ pK_a + 1.',
        },
      ],
      commonMistakes: [
        'Confusing buffer pH (controlled by [A−]/[HA] ratio) with buffer capacity (controlled by total moles of HA and A−).',
      ],
    },
    {
      id: 'chem-17-2',
      chapterNumber: 17,
      sectionCode: '17.2',
      title: 'The Henderson–Hasselbalch Equation and Quantitative Buffer Design',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-17-1'],
      learningObjectives: [
        String.raw`Derive and apply the **Henderson–Hasselbalch equation** $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A^-}]}{[\ce{HA}]}\right)$ (and its mole-ratio shortcut).`,
        String.raw`Compute exact $\Delta\mathrm{pH}$ after adding strong acid or strong base to a buffer via two-step stoichiometry + Henderson–Hasselbalch.`,
        String.raw`Select an optimal conjugate acid–base pair and prepare a buffer of target $\mathrm{pH}$ and molarity.`,
      ],
      overviewTex: String.raw`Taking $-\log_{10}$ of $K_a$ immediately rearranges the common-ion equilibrium into the **Henderson–Hasselbalch equation**. Because both $\ce{HA}$ and $\ce{A^-}$ share the same total solution volume, their concentration ratio equals their mole ratio $\dfrac{n_{\ce{A^-}}}{n_{\ce{HA}}}$, letting you predict exact $\Delta\mathrm{pH}$ after any strong-acid or strong-base spike in two clean steps.`,
      lectureBlocks: [
        {
          id: 'chem-17-2-hh',
          heading: '1. Henderson–Hasselbalch & Two-Step Perturbation Workflow',
          bodyTex: String.raw`Whenever $x \ll C_a, C_b$:
\begin{equation}
\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A^-}]}{[\ce{HA}]}\right) = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{n_{\ce{A^-}}}{n_{\ce{HA}}}\right).
\end{equation}
**Two-Step Buffer Spike Protocol:**
1. **Stoichiometry (100% completion, in moles):** Strong base converts $\ce{HA -> A^-}$; strong acid converts $\ce{A^- -> HA}$.
2. **Equilibrium (Henderson–Hasselbalch):** Plug updated $n_{\ce{A^-}}/n_{\ce{HA}}$ into $\mathrm{pH} = \mathrm{p}K_a + \log_{10}(n_{\ce{A^-}}/n_{\ce{HA}})$ (assuming neither component was wiped out!).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-17-2-1',
          number: 'Example 17.2.1',
          title: 'Designing a pH 7.40 Phosphate Buffer & Adding Strong Acid',
          promptTex: String.raw`(a) What molar ratio $[\ce{HPO4^{2-}}]/[\ce{H2PO4^-}]$ produces a physiological $\mathrm{pH} = 7.40$ phosphate buffer ($\mathrm{p}K_{a2} = 7.21$)? (b) If $0.020\;\mathrm{mol}\;\ce{HCl}$ is added to $1.00\;\mathrm{L}$ of buffer containing $0.155\;\mathrm{mol}\;\ce{HPO4^{2-}}$ and $0.100\;\mathrm{mol}\;\ce{H2PO4^-}$, find the new $\mathrm{pH}$.`,
          stepsNote: String.raw`Keep track of moles: added $\ce{HCl}$ consumes base $\ce{HPO4^{2-}}$ and creates conjugate acid $\ce{H2PO4^-}$.`,
          solutionTex: String.raw`(a) Solving Henderson–Hasselbalch:
$$7.40 = 7.21 + \log_{10}\!\left(\dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4^-}]}\right) \implies \dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4^-}]} = 10^{0.19} = 1.55.$$
(b) Step 1 (stoichiometry with $0.020\;\mathrm{mol}\;\ce{H^+}$):
$$n_{\ce{HPO4^{2-}}} = 0.155 - 0.020 = 0.135\;\mathrm{mol}, \qquad n_{\ce{H2PO4^-}} = 0.100 + 0.020 = 0.120\;\mathrm{mol}.$$
Step 2 (equilibrium):
$$\mathrm{pH} = 7.21 + \log_{10}\!\left(\dfrac{0.135}{0.120}\right) = 7.21 + 0.051 = 7.26\quad (\Delta\mathrm{pH} = -0.14\text{ vs. }1.70\text{ in pure water!}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-17-2-1',
          number: '17.2',
          title: 'Ammonia–Ammonium Chloride Buffer pH',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the $\mathrm{pH}$ of a buffer prepared by mixing $0.30\;\mathrm{mol}\;\ce{NH3}$ and $0.20\;\mathrm{mol}\;\ce{NH4Cl}$ in $500\;\mathrm{mL}$ of water ($\mathrm{p}K_a(\ce{NH4^+}) = 9.25$).`,
          hintTex: String.raw`Use $\mathrm{p}K_a(\ce{NH4^+}) = 9.25$ directly with acid $\ce{NH4^+}$ and base $\ce{NH3}$.`,
          solutionTex: String.raw`$$\mathrm{pH} = 9.25 + \log_{10}\!\left(\dfrac{0.30}{0.20}\right) = 9.25 + 0.176 = 9.43.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Henderson–Hasselbalch Equation',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A^-}]}{[\ce{HA}]}\right)`,
          conditionNote: 'Valid when 0.1 ≤ [A−]/[HA] ≤ 10 and buffer components far exceed [H+], [OH−].',
        },
      ],
      commonMistakes: [
        'Plugging pK_b instead of conjugate pK_a directly into pH = pK + log([base]/[acid]).',
        'Forgetting that added strong acid increases [HA] AT THE SAME TIME it decreases [A−].',
      ],
    },
    {
      id: 'chem-17-3',
      chapterNumber: 17,
      sectionCode: '17.3',
      title: 'Acid–Base Titration Curves and Equivalence-Point Indicator Selection',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-16-3', 'chem-17-2'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: 'Run live strong/weak acid–base and polyprotic titrations with inflection curves and indicators.',
        },
      ],
      mathConnections: [
        {
          sectionId: '4-1',
          sectionCode: '4.1',
          label: 'Derivatives & Inflection Points',
          context: 'Locate equivalence volume cleanly from the maximum of d(pH)/dV and zero of d²(pH)/dV².',
        },
      ],
      learningObjectives: [
        String.raw`Contrast the shape, buffer plateau, half-equivalence point ($\mathrm{pH} = \mathrm{p}K_a$), and equivalence $\mathrm{pH}$ of **strong–strong** vs. **weak acid–strong base** and **weak base–strong acid** titrations.`,
        String.raw`Calculate exact $\mathrm{pH}$ across all four titration regimes: (1) initial, (2) buffer region, (3) equivalence point (hydrolysis!), and (4) excess titrant.`,
        String.raw`Select an acid–base **indicator** whose color-change window ($\mathrm{p}K_{\mathrm{In}} \pm 1$) straddles the steep equivalence inflection.`,
      ],
      overviewTex: String.raw`Plotting $\mathrm{pH}$ against added titrant volume $V$ maps out four distinct chemical regimes culminating in a sharp inflection at the **equivalence point** ($n_{\mathrm{H^+}} = n_{\mathrm{OH^-}}$). Whereas strong–strong titrations reach equivalence strictly at $\mathrm{pH} = 7.00$, titrating a weak acid with strong base lands in the **basic** regime ($\mathrm{pH}_{\mathrm{eq}} > 7$) because only the conjugate base $\ce{A^-}$ remains, making phenolphthalein ideal and methyl orange disastrous!`,
      lectureBlocks: [
        {
          id: 'chem-17-3-titration-regimes',
          heading: '1. Four Titration Regimes & Exact Half-Equivalence Rule',
          bodyTex: String.raw`For $V_a$ of weak acid $\ce{HA}$ ($C_a, K_a$) titrated by strong base ($C_b$, added volume $V_b$, equivalence volume $V_{\mathrm{eq}} = \dfrac{C_a V_a}{C_b}$):
1. **$V_b = 0$:** Weak acid RICE problem ($[\ce{H3O^+}] \approx \sqrt{K_a C_a}$).
2. **$0 < V_b < V_{\mathrm{eq}}$ (Buffer Plateau):** Henderson–Hasselbalch:
\begin{equation}
\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{V_b}{V_{\mathrm{eq}} - V_b}\right) \implies \text{at } V_b = \dfrac{1}{2}V_{\mathrm{eq}},\quad \mathrm{pH} = \mathrm{p}K_a!
\end{equation}
3. **$V_b = V_{\mathrm{eq}}$ (Equivalence):** Zero $\ce{HA}$ remains; diluted conjugate base $[\ce{A^-}]_{\mathrm{eq}} = \dfrac{C_a V_a}{V_a + V_{\mathrm{eq}}}$ hydrolyzes with $K_b = \dfrac{K_w}{K_a}$ ($\mathrm{pH}_{\mathrm{eq}} > 7$).
4. **$V_b > V_{\mathrm{eq}}$:** Excess strong base sets $[\ce{OH^-}] = \dfrac{C_b(V_b - V_{\mathrm{eq}})}{V_a + V_b}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-17-3-1',
          number: 'Example 17.3.1',
          title: 'Complete Weak Acid–Strong Base Equivalence pH Calculation',
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}\;\ce{CH3COOH}$ ($K_a = 1.8\times 10^{-5}$, $\mathrm{p}K_a = 4.74$) is titrated with $0.100\;\mathrm{M}\;\ce{NaOH}$. Calculate $\mathrm{pH}$ at (a) $V_b = 12.50\;\mathrm{mL}$ (half-equivalence) and (b) $V_b = 25.00\;\mathrm{mL}$ (equivalence), and choose between methyl orange ($\mathrm{pH}\;3.1\text{–}4.4$) and phenolphthalein ($\mathrm{pH}\;8.2\text{–}10.0$).`,
          stepsNote: String.raw`Remember total volume at equivalence is $25.00 + 25.00 = 50.00\;\mathrm{mL}$, cutting $[\ce{CH3COO^-}]_{\mathrm{eq}}$ in half!`,
          solutionTex: String.raw`(a) At $V_b = 12.50\;\mathrm{mL} = \dfrac{1}{2}V_{\mathrm{eq}}$, half the acid is converted to $\ce{CH3COO^-}$ ($n_{\ce{A^-}} = n_{\ce{HA}}$):
$$\mathrm{pH} = \mathrm{p}K_a = 4.74.$$
(b) At equivalence ($V_b = 25.00\;\mathrm{mL}$), total volume $= 50.00\;\mathrm{mL}$:
$$[\ce{CH3COO^-}]_{\mathrm{eq}} = \dfrac{(0.100)(25.00)}{50.00} = 0.0500\;\mathrm{M}, \qquad K_b = \dfrac{1.0\times 10^{-14}}{1.8\times 10^{-5}} = 5.56\times 10^{-10}.$$
$$[\ce{OH^-}] = \sqrt{(5.56\times 10^{-10})(0.0500)} = 5.27\times 10^{-6}\;\mathrm{M} \implies \mathrm{pOH} = 5.28 \implies \mathrm{pH}_{\mathrm{eq}} = 8.72.$$
Choose **phenolphthalein** ($\mathrm{pH}\;8.2\text{–}10.0$), which matches the steep rise around $\mathrm{pH}\;8.72$; methyl orange would change color prematurely inside the buffer plateau!`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-17-3-1',
          number: '17.3',
          title: 'Weak Base + Strong Acid Equivalence pH',
          difficulty: 'Standard',
          promptTex: String.raw`When $40.0\;\mathrm{mL}$ of $0.150\;\mathrm{M}\;\ce{NH3}$ ($K_b = 1.8\times 10^{-5}$) is titrated to equivalence with $0.300\;\mathrm{M}\;\ce{HCl}$, find $V_{\mathrm{eq}}$ and $\mathrm{pH}_{\mathrm{eq}}$.`,
          hintTex: String.raw`First find $V_{\mathrm{eq}}$ from $C_b V_b = C_a V_a$, then hydrolyze $\ce{NH4^+}$ in total volume $40.0 + V_{\mathrm{eq}}$.`,
          solutionTex: String.raw`$V_{\mathrm{eq}} = 20.0\;\mathrm{mL}$; $V_{\mathrm{tot}} = 60.0\;\mathrm{mL} \implies [\ce{NH4^+}]_{\mathrm{eq}} = 0.100\;\mathrm{M}$, $K_a = 5.56\times 10^{-10} \implies [\ce{H3O^+}] = \sqrt{5.56\times 10^{-11}} = 7.45\times 10^{-6}\;\mathrm{M} \implies \mathrm{pH}_{\mathrm{eq}} = 5.13$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Half-Equivalence Titration Identity',
          formulaTex: String.raw`\mathrm{pH}_{1/2} = \mathrm{p}K_a \quad (\text{weak acid + strong base})`,
          conditionNote: 'For weak base + strong acid, pOH_(1/2) = pK_b (so pH_(1/2) = pK_a of conjugate acid).',
        },
      ],
      commonMistakes: [
        'Assuming every titration equivalence point sits at pH 7.00; only strong acid + strong base gives pH_eq = 7.00!',
        'Forgetting to divide moles of conjugate ion by the COMBINED volume V_a + V_b at equivalence.',
      ],
    },
  ],
};

export default chapter;
