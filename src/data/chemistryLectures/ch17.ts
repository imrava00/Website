import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 17,
  title: 'Additional Aspects of Acid-Base Equilibria',
  subtitle: String.raw`Common-ion suppression and van Slyke buffer capacity ($\beta$), Henderson-Hasselbalch design with ionic-strength activity corrections, monoprotic and polyprotic titration curves, Warder carbonate alkalinity and amino acid titrations, indicator colorimetry and Gran linearization plots, and physiological and marine open-system carbonate buffering.`,
  sections: [
    {
      id: 'chem-17-1',
      chapterNumber: 17,
      sectionCode: '17.1',
      title: String.raw`The Common-Ion Effect, Buffer Mechanism, and van Slyke Buffer Capacity ($\beta$)`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-15-3', 'chem-16-2'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Inspect the van Slyke buffer capacity $\beta(\mathrm{pH})$ peaking sharply at $\mathrm{pH} = \mathrm{p}K_a$.`,
        },
      ],
      learningObjectives: [
        String.raw`Quantify how adding a **common ion** (such as $\ce{CH3COO-}$ to $\ce{CH3COOH}$ or $\ce{NH4+}$ to $\ce{NH3}$) suppresses weak-electrolyte ionization via Le Chatelier's principle.`,
        String.raw`Explain the molecular scavenging mechanism of a conjugate **buffer** ($\ce{HA} + \ce{A-}$) and define its effective operational window ($\mathrm{p}K_a - 1 \le \mathrm{pH} \le \mathrm{p}K_a + 1$).`,
        String.raw`Evaluate and differentiate the exact **van Slyke buffer capacity** $\beta = \dfrac{dC_b}{d\mathrm{pH}}$ to prove $\beta_{\max} = \dfrac{\ln 10}{4}C_{\mathrm{tot}} \approx 0.576\,C_{\mathrm{tot}}$ at $\mathrm{pH} = \mathrm{p}K_a$.`,
      ],
      overviewTex: String.raw`Introducing the conjugate salt of a weak acid or weak base supplies a **common ion** that drives dissociation sharply backward, cutting percent ionization by orders of magnitude. When comparable reservoirs of weak acid $\ce{HA}$ and conjugate base $\ce{A-}$ coexist, they form a **buffer** that converts added strong acid or strong base into mild conjugate shifts, quantified rigorously by **van Slyke's buffer capacity** $\beta(\mathrm{pH})$.`,
      lectureBlocks: [
        {
          id: 'chem-17-1-b1',
          heading: '1. Common-Ion Suppression of Weak Acids and Weak Bases',
          bodyTex: String.raw`When a weak acid $\ce{HA}$ (analytical concentration $C_a$) is dissolved alongside a completely dissociated salt of its conjugate base $\ce{NaA}$ (concentration $C_b$), the initial concentration of $\ce{A-}$ is no longer zero:
$$\ce{HA(aq) + H2O(l) <=> H3O+(aq) + A-(aq)}, \qquad K_a = \dfrac{x(C_b + x)}{C_a - x}$$
Because the pre-existing common ion $\ce{A-}$ pushes the equilibrium strongly to the left (Le Chatelier's principle), $x = [\ce{H3O+}]$ shrinks dramatically compared with a pure weak acid. Whenever $x \ll C_a, C_b$:
$$[\ce{H3O+}] \approx K_a \dfrac{C_a}{C_b}$$
An exact mirror-image relation governs a weak base $\ce{B}$ ($C_b$) mixed with its conjugate acid salt $\ce{BH+Cl-}$ ($C_a$):
$$K_b = \dfrac{y(C_a + y)}{C_b - y} \implies [\ce{OH-}] \approx K_b \dfrac{C_b}{C_a}$$
Contrast this with adding an **inert** (uncommon) salt such as $\ce{KNO3}$: inert electrolytes increase ionic strength $I$, lower ionic activity coefficients $\gamma_\pm < 1$, and therefore slightly **increase** weak-acid dissociation (the diverse-ion or thermodynamic salt effect), opposite in direction to common-ion suppression.`,
        },
        {
          id: 'chem-17-1-b2',
          heading: '2. Molecular Mechanism of Buffer Action and Effective Buffer Range',
          bodyTex: String.raw`A **buffer solution** resists abrupt $\mathrm{pH}$ changes because it contains substantial reservoirs of both a proton donor ($\ce{HA}$) and a proton acceptor ($\ce{A-}$) that cannot neutralize each other:
- **Upon adding strong acid ($\ce{H3O+}$):** conjugate base scavenges $\ce{H3O+}$ quantitatively ($K = \dfrac{1}{K_a} \gg 1$):
$$\ce{A-(aq) + H3O+(aq) -> HA(aq) + H2O(l)}$$
- **Upon adding strong base ($\ce{OH-}$):** weak acid scavenges $\ce{OH-}$ quantitatively ($K = \dfrac{1}{K_b} \gg 1$):
$$\ce{HA(aq) + OH-(aq) -> A-(aq) + H2O(l)}$$

As long as neither reservoir approaches exhaustion, the ratio $\dfrac{[\ce{A-}]}{[\ce{HA}]}$ changes only modestly, keeping $\mathrm{pH}$ nearly stationary. Practical buffering requires a conjugate ratio between $1:10$ and $10:1$, defining the **effective buffer range**:
$$0.1 \le \dfrac{[\ce{A-}]}{[\ce{HA}]} \le 10 \iff \mathrm{p}K_a - 1 \le \mathrm{pH} \le \mathrm{p}K_a + 1$$
Note that two factors play distinct roles: **buffer $\mathrm{pH}$** depends on the **ratio** $\dfrac{[\ce{A-}]}{[\ce{HA}]}$, whereas **buffer capacity** (how many moles of strong acid or base the buffer can absorb) scales directly with the **total analytical concentration** $C_{\mathrm{tot}} = C_a + C_b$.`,
        },
        {
          id: 'chem-17-1-b3',
          heading: '3. Exact van Slyke Buffer Capacity ($\\beta$) and Maximum Buffering at $\\mathrm{pH} = \\mathrm{p}K_a$',
          bodyTex: String.raw`Donald van Slyke (1922) defined **buffer capacity** $\beta$ (in $\mathrm{mol\cdot L^{-1}\cdot pH^{-1}}$) as the differential moles of strong monoprotic base $dC_b$ (or strong acid $-dC_a$) per liter required to shift solution $\mathrm{pH}$ by $d\mathrm{pH}$:
$$\beta \equiv \dfrac{dC_b}{d\mathrm{pH}} = -\dfrac{dC_a}{d\mathrm{pH}} > 0$$
Differentiating the exact charge balance $C_b + [\ce{H3O+}] = [\ce{A-}] + [\ce{OH-}] = \dfrac{C_{\mathrm{tot}} K_a}{K_a + [\ce{H3O+}]} + \dfrac{K_w}{[\ce{H3O+}]}$ with respect to $\mathrm{pH}$ (using $\dfrac{d[\ce{H3O+}]}{d\mathrm{pH}} = -(\ln 10)[\ce{H3O+}]$) yields the **exact van Slyke equation**:
$$\beta = (\ln 10)\!\left([\ce{H3O+}] + [\ce{OH-}] + \dfrac{C_{\mathrm{tot}} K_a [\ce{H3O+}]}{(K_a + [\ce{H3O+}])^2}\right) = 2.303\!\left([\ce{H3O+}] + [\ce{OH-}] + C_{\mathrm{tot}}\,\alpha_0 \alpha_1\right)$$
Key physical consequences:
- **Water terms ($[\ce{H3O+}] + [\ce{OH-}]$):** Pure water itself buffers strongly only at extreme acidity ($\mathrm{pH} < 2$) or extreme alkalinity ($\mathrm{pH} > 12$); in the mid-$\mathrm{pH}$ range ($3 < \mathrm{pH} < 11$), the conjugate pair term $2.303\,C_{\mathrm{tot}}\,\alpha_0 \alpha_1$ dominates completely.
- **Sharp Peak at $\mathrm{pH} = \mathrm{p}K_a$:** Since $\alpha_0 + \alpha_1 = 1$, the product $\alpha_0 \alpha_1$ attains its strict global maximum of $\dfrac{1}{4}$ when $\alpha_0 = \alpha_1 = \dfrac{1}{2}$ ($[\ce{H3O+}] = K_a$, $\mathrm{pH} = \mathrm{p}K_a$):
$$\beta_{\max} = \dfrac{\ln 10}{4}\,C_{\mathrm{tot}} = 0.576\,C_{\mathrm{tot}}$$
- **Drop-off at Range Edges:** At $\mathrm{pH} = \mathrm{p}K_a \pm 1$ ($\alpha_0 \alpha_1 = \dfrac{10}{11^2} = 0.0826$), buffer capacity falls to exactly $\dfrac{40}{121} = 33.1\%$ of $\beta_{\max}$, quantitatively justifying the $\mathrm{p}K_a \pm 1$ rule.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-1-ex1',
          number: '17.1.1',
          title: String.raw`Common-Ion Suppression of Acetic Acid Ionization`,
          promptTex: String.raw`Compare the $\mathrm{pH}$ and percent ionization of $0.100\;\mathrm{M}$ $\ce{CH3COOH}$ ($K_a = 1.80 \times 10^{-5}$) at $25^\circ\mathrm{C}$ (a) in pure water and (b) in a solution also containing $0.100\;\mathrm{M}$ $\ce{NaCH3COO}$.`,
          stepsNote: String.raw`In part (b), sodium acetate dissociates $100\%$ to give $[\ce{CH3COO-}]_0 = 0.100\;\mathrm{M}$.`,
          solutionTex: String.raw`**(a) Pure $0.100\;\mathrm{M}$ $\ce{CH3COOH(aq)}$:**
$$x = \sqrt{(1.80 \times 10^{-5})(0.100)} = 1.34 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(1.34 \times 10^{-3}) = 2.87, \qquad \alpha_{\%} = \dfrac{1.34 \times 10^{-3}}{0.100} \times 100\% = 1.34\%$$

**(b) $0.100\;\mathrm{M}$ $\ce{CH3COOH} + 0.100\;\mathrm{M}$ $\ce{NaCH3COO}$:**
$$K_a = \dfrac{x(0.100 + x)}{0.100 - x} \approx \dfrac{x(0.100)}{0.100} = x \implies x = 1.80 \times 10^{-5}\;\mathrm{M}$$
$$\mathrm{pH} = -\log_{10}(1.80 \times 10^{-5}) = 4.74, \qquad \alpha_{\%} = \dfrac{1.80 \times 10^{-5}}{0.100} \times 100\% = 0.018\%$$
Adding equimolar acetate suppresses ionization by a factor of $74.5$ and raises $\mathrm{pH}$ by $+1.87$ units.`,
        },
        {
          id: 'chem-17-1-ex2',
          number: '17.1.2',
          title: String.raw`Common-Ion Suppression of Aqueous Ammonia by Ammonium Chloride`,
          promptTex: String.raw`Calculate $[\ce{OH-}]$, $\mathrm{pH}$, and percent ionization of $0.200\;\mathrm{M}$ $\ce{NH3(aq)}$ ($K_b = 1.80 \times 10^{-5}$) at $25^\circ\mathrm{C}$ (a) alone in pure water and (b) after dissolving $0.150\;\mathrm{M}$ $\ce{NH4Cl}$ without volume change.`,
          stepsNote: String.raw`Apply $K_b = \dfrac{y(C_a + y)}{C_b - y}$ with $C_a = 0.150\;\mathrm{M}$ and $C_b = 0.200\;\mathrm{M}$ in part (b).`,
          solutionTex: String.raw`**(a) Pure $0.200\;\mathrm{M}$ $\ce{NH3(aq)}$:**
$$y = [\ce{OH-}] = \sqrt{(1.80 \times 10^{-5})(0.200)} = 1.90 \times 10^{-3}\;\mathrm{M}$$
$$\mathrm{pOH} = 2.72 \implies \mathrm{pH} = 11.28, \qquad \alpha_{\%} = \dfrac{1.90 \times 10^{-3}}{0.200} \times 100\% = 0.95\%$$

**(b) With $0.150\;\mathrm{M}$ $\ce{NH4Cl}$ Common Ion:**
$$y = [\ce{OH-}] \approx K_b \dfrac{C_b}{C_a} = (1.80 \times 10^{-5})\left(\dfrac{0.200}{0.150}\right) = 2.40 \times 10^{-5}\;\mathrm{M}$$
$$\mathrm{pOH} = 4.62 \implies \mathrm{pH} = 9.38, \qquad \alpha_{\%} = \dfrac{2.40 \times 10^{-5}}{0.200} \times 100\% = 0.012\%$$
Ammonium chloride cuts ammonia ionization by nearly $80$-fold.`,
        },
        {
          id: 'chem-17-1-ex3',
          number: '17.1.3',
          title: String.raw`Evaluating van Slyke Buffer Capacity $\beta$ at $\mathrm{pH} = \mathrm{p}K_a$ vs. $\mathrm{pH} = \mathrm{p}K_a + 1$`,
          promptTex: String.raw`An acetate buffer ($\mathrm{p}K_a = 4.74$, $K_a = 1.82 \times 10^{-5}$) has total analytical concentration $C_{\mathrm{tot}} = 0.200\;\mathrm{M}$. (a) Calculate its van Slyke buffer capacity $\beta$ at $\mathrm{pH} = 4.74$ and at $\mathrm{pH} = 5.74$. (b) Use $\beta(4.74)$ to estimate $\Delta\mathrm{pH}$ upon adding $0.010\;\mathrm{mol\cdot L^{-1}}$ $\ce{NaOH}$ to the $\mathrm{pH} = 4.74$ buffer and compare with the exact Henderson-Hasselbalch shift.`,
          stepsNote: String.raw`In the mid-$\mathrm{pH}$ range, $[\ce{H3O+}]$ and $[\ce{OH-}]$ are negligible compared with $C_{\mathrm{tot}}\alpha_0\alpha_1$.`,
          solutionTex: String.raw`**(a) Buffer Capacity at $\mathrm{pH} = 4.74$ ($[\ce{H3O+}] = K_a$):**
$$\beta(4.74) = 2.303\left(\dfrac{0.200}{4}\right) = 0.115\;\mathrm{mol\cdot L^{-1}\cdot pH^{-1}}$$
At $\mathrm{pH} = 5.74$ ($[\ce{H3O+}] = 0.100\,K_a$, so $\dfrac{K_a[\ce{H3O+}]}{(K_a + [\ce{H3O+}])^2} = \dfrac{0.100}{(1.100)^2} = 0.0826$):
$$\beta(5.74) = 2.303(0.200)(0.0826) = 0.0381\;\mathrm{mol\cdot L^{-1}\cdot pH^{-1}}$$
Moving $1.00$ unit away from $\mathrm{p}K_a$ cuts buffer capacity to $33.1\%$ of its peak value.

**(b) Predicted vs. Exact $\Delta\mathrm{pH}$ for $\Delta C_b = +0.010\;\mathrm{M}$ $\ce{NaOH}$:**
$$\Delta\mathrm{pH}_{\mathrm{approx}} \approx \dfrac{\Delta C_b}{\beta(4.74)} = \dfrac{0.010}{0.1152} = +0.087$$
Exact Henderson-Hasselbalch shift (from $0.100\;\mathrm{M}$ $\ce{HA}$ and $0.100\;\mathrm{M}$ $\ce{A-}$ to $0.090\;\mathrm{M}$ $\ce{HA}$ and $0.110\;\mathrm{M}$ $\ce{A-}$):
$$\Delta\mathrm{pH}_{\mathrm{exact}} = \log_{10}\!\left(\dfrac{0.110}{0.090}\right) = +0.0872$$
The van Slyke tangent predicts the shift accurately to three significant figures.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-1-pp1',
          number: '17.1.1',
          title: String.raw`Comparing Buffer $\mathrm{pH}$ vs. Buffer Capacity at Two Concentrations`,
          difficulty: 'Foundational',
          promptTex: String.raw`Buffer A contains $0.050\;\mathrm{M}$ $\ce{HA}$ and $0.050\;\mathrm{M}$ $\ce{A-}$, whereas Buffer B contains $0.50\;\mathrm{M}$ $\ce{HA}$ and $0.50\;\mathrm{M}$ $\ce{A-}$ (both sharing $\mathrm{p}K_a = 4.74$). Compare their initial $\mathrm{pH}$ values and their van Slyke buffer capacities $\beta$.`,
          hintTex: String.raw`Compare $\dfrac{[\ce{A-}]}{[\ce{HA}]}$ for $\mathrm{pH}$ and $C_{\mathrm{tot}} = C_a + C_b$ for $\beta_{\max} = 0.576\,C_{\mathrm{tot}}$.`,
          solutionTex: String.raw`Both buffers have identical ratio $\dfrac{[\ce{A-}]}{[\ce{HA}]} = 1.00$, so both sit at $\mathrm{pH} = 4.74$. However, their buffer capacities differ tenfold:
$$\beta_A = 0.576(0.100) = 0.0576\;\mathrm{M\cdot pH^{-1}}, \qquad \beta_B = 0.576(1.00) = 0.576\;\mathrm{M\cdot pH^{-1}}$$
Buffer B absorbs $10$ times more strong acid or strong base for the same $\Delta\mathrm{pH}$.`,
        },
        {
          id: 'chem-17-1-pp2',
          number: '17.1.2',
          title: String.raw`Common-Ion Suppression of Formic Acid by Sodium Formate`,
          difficulty: 'Standard',
          promptTex: String.raw`Calculate $[\ce{H3O+}]$, $\mathrm{pH}$, and percent ionization of formic acid ($\ce{HCOOH}$, $K_a = 1.80 \times 10^{-4}$) in a solution containing $0.150\;\mathrm{M}$ $\ce{HCOOH}$ and $0.250\;\mathrm{M}$ $\ce{NaHCOO}$ at $25^\circ\mathrm{C}$.`,
          hintTex: String.raw`Use $K_a = \dfrac{x(0.250 + x)}{0.150 - x}$ and check whether $x \ll 0.150\;\mathrm{M}$.`,
          solutionTex: String.raw`$$x = [\ce{H3O+}] \approx (1.80 \times 10^{-4})\left(\dfrac{0.150}{0.250}\right) = 1.08 \times 10^{-4}\;\mathrm{M}$$
Check: $\dfrac{x}{0.150} = 7.2 \times 10^{-4} \ll 0.05$, so neglecting $x$ is exact.
$$\mathrm{pH} = -\log_{10}(1.08 \times 10^{-4}) = 3.97, \qquad \alpha_{\%} = 0.072\%$$`,
        },
        {
          id: 'chem-17-1-pp3',
          number: '17.1.3',
          title: String.raw`Deriving the Exact van Slyke Buffer Capacity $\beta$ and Proving $\beta_{\max} = \dfrac{\ln 10}{4}C_{\mathrm{tot}}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a monoprotic weak-acid buffer of total analytical concentration $C_{\mathrm{tot}} = [\ce{HA}] + [\ce{A-}]$ neutralized to extent $C_b = [\ce{Na+}]$. Starting from charge balance $C_b + h = \dfrac{C_{\mathrm{tot}} K_a}{K_a + h} + \dfrac{K_w}{h}$ (where $h \equiv [\ce{H3O+}]$), differentiate $C_b$ with respect to $\mathrm{pH}$ using $\dfrac{dh}{d\mathrm{pH}} = -(\ln 10)h$ to derive the exact van Slyke equation, and prove by setting $\dfrac{d\beta_{\mathrm{buf}}}{dh} = 0$ that the buffer term peaks at $h = K_a$ with $\beta_{\max} = \dfrac{\ln 10}{4}C_{\mathrm{tot}}$.`,
          hintTex: String.raw`Apply the chain rule $\beta = \dfrac{dC_b}{d\mathrm{pH}} = \dfrac{dC_b}{dh}\dfrac{dh}{d\mathrm{pH}}$ and maximize $f(h) = \dfrac{K_a h}{(K_a + h)^2}$.`,
          solutionTex: String.raw`Rearranging charge balance for $C_b$:
$$C_b = \dfrac{C_{\mathrm{tot}} K_a}{K_a + h} + \dfrac{K_w}{h} - h$$
Differentiating with respect to $h$:
$$\dfrac{dC_b}{dh} = -\dfrac{C_{\mathrm{tot}} K_a}{(K_a + h)^2} - \dfrac{K_w}{h^2} - 1$$
Multiplying by $\dfrac{dh}{d\mathrm{pH}} = -(\ln 10)h$ gives the exact van Slyke buffer capacity:
$$\beta = (\ln 10)\!\left(h + \dfrac{K_w}{h} + \dfrac{C_{\mathrm{tot}} K_a h}{(K_a + h)^2}\right) = 2.303\!\left([\ce{H3O+}] + [\ce{OH-}] + \dfrac{C_{\mathrm{tot}} K_a [\ce{H3O+}]}{(K_a + [\ce{H3O+}])^2}\right)$$
To maximize the conjugate buffer term $f(h) = \dfrac{K_a h}{(K_a + h)^2}$:
$$\dfrac{df}{dh} = K_a \dfrac{(K_a + h)^2 - 2h(K_a + h)}{(K_a + h)^4} = \dfrac{K_a(K_a - h)}{(K_a + h)^3} = 0 \implies h = K_a$$
Evaluating at $h = K_a$ yields $f(K_a) = \dfrac{K_a^2}{(2K_a)^2} = \dfrac{1}{4}$, proving $\beta_{\max} = \dfrac{\ln 10}{4}C_{\mathrm{tot}} = 0.576\,C_{\mathrm{tot}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Common-Ion Equilibrium Shortcuts',
          formulaTex: String.raw`[\ce{H3O+}] \approx K_a \dfrac{C_a}{C_b}, \qquad [\ce{OH-}] \approx K_b \dfrac{C_b}{C_a}`,
          conditionNote: String.raw`Valid whenever equilibrium shift $x$ is less than $5\%$ of both $C_a$ and $C_b$.`,
        },
        {
          name: 'Exact van Slyke Buffer Capacity',
          formulaTex: String.raw`\beta \equiv \dfrac{dC_b}{d\mathrm{pH}} = 2.303\!\left([\ce{H3O+}] + [\ce{OH-}] + \dfrac{C_{\mathrm{tot}} K_a [\ce{H3O+}]}{(K_a + [\ce{H3O+}])^2}\right)`,
          conditionNote: String.raw`Equivalently $\beta_{\mathrm{buf}} = 2.303\,C_{\mathrm{tot}}\alpha_0\alpha_1$; peaks at $\mathrm{pH} = \mathrm{p}K_a$.`,
        },
        {
          name: 'Maximum Buffer Capacity and Range',
          formulaTex: String.raw`\beta_{\max} = \dfrac{\ln 10}{4}\,C_{\mathrm{tot}} \approx 0.576\,C_{\mathrm{tot}}, \qquad \mathrm{pH} \in [\mathrm{p}K_a - 1,\;\mathrm{p}K_a + 1]`,
          conditionNote: String.raw`At the edges $\mathrm{p}K_a \pm 1$, buffer capacity falls to $33.1\%$ of $\beta_{\max}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing buffer $\mathrm{pH}$ (set by the conjugate ratio $\dfrac{[\ce{A-}]}{[\ce{HA}]}$) with buffer capacity $\beta$ (set by total concentration $C_{\mathrm{tot}}$).`,
        String.raw`Treating an inert salt like $\ce{NaCl}$ or $\ce{KNO3}$ as a common ion for $\ce{CH3COOH}$; only $\ce{CH3COO-}$ or $\ce{H3O+}$ suppresses acetic acid ionization.`,
        String.raw`Using a buffer more than $1\;\mathrm{pH}$ unit away from its $\mathrm{p}K_a$, where capacity drops sharply against one direction of perturbation.`,
      ],
    },
    {
      id: 'chem-17-2',
      chapterNumber: 17,
      sectionCode: '17.2',
      title: String.raw`The Henderson-Hasselbalch Equation, Buffer Design, and Activity/Dilution Limits`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-17-1', 'chem-14-5'],
      learningObjectives: [
        String.raw`Derive and apply the **Henderson-Hasselbalch equation** $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right) = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}}\right)$ across all three buffer-preparation routes.`,
        String.raw`Compute exact $\Delta\mathrm{pH}$ after strong-acid or strong-base additions using the **two-step stoichiometry + equilibrium** workflow, and recognize buffer exhaustion.`,
        String.raw`Identify when the ideal Henderson-Hasselbalch equation breaks down (extreme dilution or moderately strong acids) and apply **Debye-Hückel activity corrections** ($\log_{10}\dfrac{\gamma_{\ce{A-}}}{\gamma_{\ce{HA}}}$) to real multivalent buffers.`,
      ],
      overviewTex: String.raw`Taking $-\log_{10}$ of $K_a$ transforms common-ion equilibria into the **Henderson-Hasselbalch equation**, the workhorse of analytical and biochemical buffer engineering. Because volume cancels in the ratio $\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}}$, quantitative buffer design and strong-acid/base perturbation calculations reduce to two rapid steps, while accounting for ionic-strength **activity coefficients** explains why real laboratory buffers such as phosphate shift measurably upon dilution.`,
      lectureBlocks: [
        {
          id: 'chem-17-2-b1',
          heading: '1. Henderson-Hasselbalch Equation and Three Buffer-Preparation Routes',
          bodyTex: String.raw`Taking $-\log_{10}$ of $K_a = [\ce{H3O+}]\dfrac{[\ce{A-}]}{[\ce{HA}]}$ yields the **Henderson-Hasselbalch equation** (and its base-form counterpart):
$$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right) = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}}\right), \qquad \mathrm{pOH} = \mathrm{p}K_b + \log_{10}\!\left(\dfrac{n_{\ce{BH+}}}{n_{\ce{B}}}\right)$$
Notice that the solution volume cancels identically in $\dfrac{[\ce{A-}]}{[\ce{HA}]} = \dfrac{n_{\ce{A-}} V^{-1}}{n_{\ce{HA}} V^{-1}} = \dfrac{n_{\ce{A-}}}{n_{\ce{HA}}}$, explaining why modest dilution of an ideal buffer leaves $\mathrm{pH}$ virtually unchanged.

Laboratory and biochemical buffers are selected by matching $\mathrm{p}K_a \approx \mathrm{pH}_{\mathrm{target}}$:

$$\begin{array}{lccc}
\hline
\textbf{Buffer System} & \textbf{Conjugate Acid / Base} & \mathrm{p}K_a\;(25^\circ\mathrm{C}) & \textbf{Effective }\mathrm{pH}\textbf{ Range} \\
\hline
\text{Formate} & \ce{HCOOH} / \ce{HCOO-} & 3.74 & 2.7\text{ to }4.7 \\
\text{Acetate} & \ce{CH3COOH} / \ce{CH3COO-} & 4.74 & 3.7\text{ to }5.7 \\
\text{MES (Good buffer)} & \ce{MES\text{-}H} / \ce{MES-} & 6.15 & 5.2\text{ to }7.1 \\
\text{Phosphate} & \ce{H2PO4-} / \ce{HPO4^{2-}} & 7.21 & 6.2\text{ to }8.2 \\
\text{HEPES (Good buffer)} & \ce{HEPES\text{-}H} / \ce{HEPES-} & 7.55 & 6.6\text{ to }8.5 \\
\text{Tris} & \ce{Tris\text{-}H+} / \ce{Tris} & 8.07 & 7.1\text{ to }9.1 \\
\text{Ammonia} & \ce{NH4+} / \ce{NH3} & 9.25 & 8.3\text{ to }10.3 \\
\hline
\end{array}$$

Every target buffer can be prepared via three thermodynamically equivalent routes:
- **Route A (Direct salt mixing):** Dissolve weak acid $\ce{HA}$ and its conjugate salt $\ce{NaA}$ in the exact target molar ratio.
- **Route B (Partial neutralization of weak acid):** React excess weak acid $\ce{HA}$ with limiting strong base $\ce{NaOH}$, generating $n_{\ce{A-}} = n_{\ce{OH-}}$ and leaving $n_{\ce{HA}} = n_{\ce{HA},0} - n_{\ce{OH-}}$.
- **Route C (Partial neutralization of weak base):** React excess weak base $\ce{B}$ with limiting strong acid $\ce{HCl}$, generating $n_{\ce{BH+}} = n_{\ce{H+}}$ and leaving $n_{\ce{B}} = n_{\ce{B},0} - n_{\ce{H+}}$.`,
        },
        {
          id: 'chem-17-2-b2',
          heading: '2. Two-Step Strong-Acid/Strong-Base Spike Protocol and Buffer Exhaustion',
          bodyTex: String.raw`Predicting the new $\mathrm{pH}$ after adding strong acid ($\Delta n_{\ce{H+}}$) or strong base ($\Delta n_{\ce{OH-}}$) to a buffer follows a strict **two-step workflow**:
1. **Stoichiometry Step (in moles, $100\%$ completion):** Adding $\Delta n_{\ce{H+}}$ consumes base ($n_{\ce{A-}} \to n_{\ce{A-}} - \Delta n_{\ce{H+}}$) and simultaneously creates an equal molar quantity of conjugate acid ($n_{\ce{HA}} \to n_{\ce{HA}} + \Delta n_{\ce{H+}}$). Adding $\Delta n_{\ce{OH-}}$ does the exact opposite ($n_{\ce{HA}} \to n_{\ce{HA}} - \Delta n_{\ce{OH-}}$, $n_{\ce{A-}} \to n_{\ce{A-}} + \Delta n_{\ce{OH-}}$).
2. **Equilibrium Step:** If both $n_{\ce{HA}} > 0$ and $n_{\ce{A-}} > 0$ remain substantial, plug the updated mole ratio directly into Henderson-Hasselbalch.

**Buffer Exhaustion (Breakdown):** If $\Delta n_{\ce{H+}} \ge n_{\ce{A-}}$ (or $\Delta n_{\ce{OH-}} \ge n_{\ce{HA}}$), the buffer reservoir is completely exhausted. The excess unreacted strong acid or strong base ($\Delta n_{\mathrm{excess}}$) then controls solution $\mathrm{pH}$ directly via $[\ce{H3O+}] = \dfrac{\Delta n_{\mathrm{excess}}}{V_{\mathrm{tot}}}$, producing a sudden multi-unit $\mathrm{pH}$ plunge.`,
        },
        {
          id: 'chem-17-2-b3',
          heading: '3. Exact Charge-Balance Limits and Debye-Hückel Activity Corrections',
          bodyTex: String.raw`The simplified Henderson-Hasselbalch equation makes two hidden assumptions: (i) equilibrium $[\ce{HA}] \approx C_a$ and $[\ce{A-}] \approx C_b$, and (ii) ideal unit activity coefficients ($\gamma_i = 1$). Both fail in well-defined regimes:
- **Exact Concentration Form (Charge Balance):** Eliminating approximations gives:
$$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{C_b + [\ce{H3O+}] - [\ce{OH-}]}{C_a - [\ce{H3O+}] + [\ce{OH-}]}\right)$$
When a buffer uses a moderately strong acid (e.g., $\mathrm{p}K_a \le 2.5$) or very low concentration ($C_a, C_b \le 10^{-3}\;\mathrm{M}$), $[\ce{H3O+}]$ is comparable to $C_a$ and $C_b$, so the exact quadratic must be solved instead of assuming $\mathrm{pH} = \mathrm{p}K_a$.
- **Thermodynamic Activity-Corrected Form:** Because glass $\mathrm{pH}$ electrodes measure hydronium **activity** ($\mathrm{pH} = -\log_{10} a_{\ce{H3O+}}$), the rigorous thermodynamic Henderson-Hasselbalch equation includes ionic activity coefficients:
$$\mathrm{pH} = \mathrm{p}K_a^\circ + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right) + \log_{10}\!\left(\dfrac{\gamma_{\ce{A-}}}{\gamma_{\ce{HA}}}\right)$$
In a neutral-acid buffer ($\ce{CH3COOH}/\ce{CH3COO-}$), $\gamma_{\ce{HA}} \approx 1$ while $\gamma_{\ce{A-}} < 1$, shifting $\mathrm{pH}$ slightly below $\mathrm{p}K_a^\circ$. In a **multivalent** buffer such as phosphate ($\ce{H2PO4-}/\ce{HPO4^{2-}}$), Extended Debye-Hückel gives $\log_{10}\gamma_i \propto -z_i^2$, so the divalent $\ce{HPO4^{2-}}$ ion ($z^2 = 4$) has a much smaller activity coefficient than monovalent $\ce{H2PO4-}$ ($z^2 = 1$). Consequently, a $0.10\;\mathrm{M}$ equimolar phosphate buffer reads $\mathrm{pH} \approx 6.8$ rather than $7.21$, and diluting it lowers ionic strength $I$, causing $\mathrm{pH}$ to **drift upward** toward $7.21$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-2-ex1',
          number: '17.2.1',
          title: String.raw`Designing a $\mathrm{pH} = 7.40$ Phosphate Buffer and Computing $\Delta\mathrm{pH}$ After Strong-Acid Spike`,
          promptTex: String.raw`(a) What molar ratio $\dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4-}]}$ produces a $\mathrm{pH} = 7.40$ phosphate buffer (ideal $\mathrm{p}K_{a2} = 7.21$)? (b) If $0.020\;\mathrm{mol}$ of gaseous $\ce{HCl}$ is dissolved into $1.00\;\mathrm{L}$ of buffer containing $0.155\;\mathrm{mol}$ $\ce{HPO4^{2-}}$ and $0.100\;\mathrm{mol}$ $\ce{H2PO4-}$, find the new $\mathrm{pH}$ and compare with adding $0.020\;\mathrm{mol}$ $\ce{HCl}$ to $1.00\;\mathrm{L}$ of pure water.`,
          stepsNote: String.raw`Track moles explicitly: added $\ce{HCl}$ converts $\ce{HPO4^{2-}}$ stoichiometrically into $\ce{H2PO4-}$.`,
          solutionTex: String.raw`**(a) Required Conjugate Ratio:**
$$7.40 = 7.21 + \log_{10}\!\left(\dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4-}]}\right) \implies \dfrac{[\ce{HPO4^{2-}}]}{[\ce{H2PO4-}]} = 10^{0.19} = 1.55$$

**(b) Step 1 (Stoichiometry with $0.020\;\mathrm{mol}$ $\ce{H+}$):**
$$n_{\ce{HPO4^{2-}}} = 0.155 - 0.020 = 0.135\;\mathrm{mol}, \qquad n_{\ce{H2PO4-}} = 0.100 + 0.020 = 0.120\;\mathrm{mol}$$
**Step 2 (Henderson-Hasselbalch):**
$$\mathrm{pH} = 7.21 + \log_{10}\!\left(\dfrac{0.135}{0.120}\right) = 7.21 + 0.051 = 7.26 \qquad (\Delta\mathrm{pH} = -0.14)$$
In $1.00\;\mathrm{L}$ of pure water, the identical $0.020\;\mathrm{mol}$ $\ce{HCl}$ drops $\mathrm{pH}$ from $7.00$ to $-\log_{10}(0.020) = 1.70$ ($\Delta\mathrm{pH} = -5.30$).`,
        },
        {
          id: 'chem-17-2-ex2',
          number: '17.2.2',
          title: String.raw`Preparing a Target $\mathrm{pH} = 4.50$ Acetate Buffer via Partial Neutralization (Route B)`,
          promptTex: String.raw`Describe how to prepare $500.0\;\mathrm{mL}$ of a $0.200\;\mathrm{M}$ total acetate buffer ($C_{\mathrm{tot}} = [\ce{CH3COOH}] + [\ce{CH3COO-}] = 0.200\;\mathrm{M}$) at $\mathrm{pH} = 4.50$ ($\mathrm{p}K_a = 4.74$) starting only from $1.00\;\mathrm{M}$ $\ce{CH3COOH}$, $1.00\;\mathrm{M}$ $\ce{NaOH}$, and deionized water.`,
          stepsNote: String.raw`Compute total acetate moles ($n_{\mathrm{tot}}$), split into $n_{\ce{HA}}$ and $n_{\ce{A-}}$, and recall that every mole of $\ce{A-}$ requires $1\;\mathrm{mol}$ of $\ce{NaOH}$ while $n_{\mathrm{tot}}$ sets the total acetic acid stock needed.`,
          solutionTex: String.raw`Total buffer moles required:
$$n_{\mathrm{tot}} = (0.5000\;\mathrm{L})(0.200\;\mathrm{mol\cdot L^{-1}}) = 0.1000\;\mathrm{mol}$$
Required conjugate ratio at $\mathrm{pH} = 4.50$:
$$\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}} = 10^{4.50 - 4.74} = 10^{-0.24} = 0.5754$$
Solving $n_{\ce{HA}} + 0.5754\,n_{\ce{HA}} = 0.1000\;\mathrm{mol}$:
$$n_{\ce{HA}} = \dfrac{0.1000}{1.5754} = 0.0635\;\mathrm{mol}, \qquad n_{\ce{A-}} = 0.1000 - 0.0635 = 0.0365\;\mathrm{mol}$$
Because $\ce{NaOH}$ converts $\ce{CH3COOH}$ $1:1$ into $\ce{CH3COO-}$:
- Total $1.00\;\mathrm{M}$ $\ce{CH3COOH}$ stock needed: $n_{\mathrm{tot}} = 0.1000\;\mathrm{mol} \implies 100.0\;\mathrm{mL}$.
- Total $1.00\;\mathrm{M}$ $\ce{NaOH}$ stock needed: $n_{\ce{A-}} = 0.0365\;\mathrm{mol} \implies 36.5\;\mathrm{mL}$.
- Dilute the combined mixture with deionized water to exactly $500.0\;\mathrm{mL}$.`,
        },
        {
          id: 'chem-17-2-ex3',
          number: '17.2.3',
          title: String.raw`Debye-Hückel Ionic-Strength Activity Correction to a Phosphate Buffer`,
          promptTex: String.raw`An equimolar phosphate buffer contains $0.050\;\mathrm{M}$ $\ce{NaH2PO4}$ and $0.050\;\mathrm{M}$ $\ce{Na2HPO4}$ at $25^\circ\mathrm{C}$ ($\mathrm{p}K_{a2}^\circ = 7.21$). Using the Extended Debye-Hückel equation ($\log_{10}\gamma_i = -\dfrac{0.509\,z_i^2\sqrt{I}}{1 + 3.29\,a_0\sqrt{I}}$ with hydrated ion diameters $a_0(\ce{H2PO4-}) = 0.45\;\mathrm{nm}$ and $a_0(\ce{HPO4^{2-}}) = 0.40\;\mathrm{nm}$), calculate the ionic strength $I$, both activity coefficients, and the true thermodynamic $\mathrm{pH}$.`,
          stepsNote: String.raw`Account for all three ions ($\ce{Na+}$, $\ce{H2PO4-}$, $\ce{HPO4^{2-}}$) when computing $I = \dfrac{1}{2}\sum c_i z_i^2$.`,
          solutionTex: String.raw`**Ionic Strength:**
$[\ce{Na+}] = 0.050 + 2(0.050) = 0.150\;\mathrm{M}$, $[\ce{H2PO4-}] = 0.050\;\mathrm{M}$, $[\ce{HPO4^{2-}}] = 0.050\;\mathrm{M}$:
$$I = \dfrac{1}{2}\left[(0.150)(1)^2 + (0.050)(-1)^2 + (0.050)(-2)^2\right] = \dfrac{1}{2}(0.150 + 0.050 + 0.200) = 0.200\;\mathrm{M}$$
With $\sqrt{I} = \sqrt{0.200} = 0.4472$:
$$\log_{10}\gamma_{\ce{H2PO4-}} = -\dfrac{(0.509)(1)^2(0.4472)}{1 + (3.29)(0.45)(0.4472)} = -\dfrac{0.2276}{1.662} = -0.137 \implies \gamma_{\ce{H2PO4-}} = 0.730$$
$$\log_{10}\gamma_{\ce{HPO4^{2-}}} = -\dfrac{(0.509)(-2)^2(0.4472)}{1 + (3.29)(0.40)(0.4472)} = -\dfrac{0.9105}{1.589} = -0.573 \implies \gamma_{\ce{HPO4^{2-}}} = 0.267$$

**Activity-Corrected $\mathrm{pH}$:**
$$\mathrm{pH} = 7.21 + \log_{10}(1.00) + (-0.573 - (-0.137)) = 7.21 - 0.44 = 6.77$$
Electrostatic screening of the divalent $\ce{HPO4^{2-}}$ ion shifts the actual electrode $\mathrm{pH}$ by $-0.44$ units below the ideal $\mathrm{p}K_{a2}^\circ$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-2-pp1',
          number: '17.2.1',
          title: String.raw`Ammonia-Ammonium Buffer $\mathrm{pH}$ and Response to Strong Base`,
          difficulty: 'Foundational',
          promptTex: String.raw`A buffer is prepared by dissolving $0.30\;\mathrm{mol}$ $\ce{NH3}$ and $0.20\;\mathrm{mol}$ $\ce{NH4Cl}$ in $500\;\mathrm{mL}$ of water ($\mathrm{p}K_a(\ce{NH4+}) = 9.25$). Calculate (a) the initial $\mathrm{pH}$ and (b) the new $\mathrm{pH}$ after adding $0.050\;\mathrm{mol}$ of solid $\ce{NaOH}$.`,
          hintTex: String.raw`Use conjugate $\mathrm{p}K_a = 9.25$ directly with mole ratio $\dfrac{n_{\ce{NH3}}}{n_{\ce{NH4+}}}$; added $\ce{NaOH}$ converts $\ce{NH4+}$ into $\ce{NH3}$.`,
          solutionTex: String.raw`**(a) Initial $\mathrm{pH}$:**
$$\mathrm{pH} = 9.25 + \log_{10}\!\left(\dfrac{0.30}{0.20}\right) = 9.25 + 0.176 = 9.43$$
**(b) After Adding $0.050\;\mathrm{mol}$ $\ce{NaOH}$:**
$n_{\ce{NH3}} = 0.30 + 0.050 = 0.35\;\mathrm{mol}$, $n_{\ce{NH4+}} = 0.20 - 0.050 = 0.15\;\mathrm{mol}$:
$$\mathrm{pH} = 9.25 + \log_{10}\!\left(\dfrac{0.35}{0.15}\right) = 9.25 + 0.368 = 9.62$$`,
        },
        {
          id: 'chem-17-2-pp2',
          number: '17.2.2',
          title: String.raw`Buffer Exhaustion Threshold and $\mathrm{pH}$ After Overshoot`,
          difficulty: 'Standard',
          promptTex: String.raw`To $1.00\;\mathrm{L}$ of an acetate buffer containing $0.100\;\mathrm{M}$ $\ce{CH3COOH}$ and $0.100\;\mathrm{M}$ $\ce{CH3COO-}$ ($\mathrm{p}K_a = 4.74$), $0.120\;\mathrm{mol}$ of $\ce{HCl}$ gas is added (negligible volume change). Explain why Henderson-Hasselbalch fails here and compute the resulting $\mathrm{pH}$.`,
          hintTex: String.raw`Compare moles of added $\ce{HCl}$ against the $0.100\;\mathrm{mol}$ of conjugate base $\ce{CH3COO-}$ available.`,
          solutionTex: String.raw`The $0.120\;\mathrm{mol}$ of $\ce{HCl}$ completely consumes all $0.100\;\mathrm{mol}$ of $\ce{CH3COO-}$ (forming $0.200\;\mathrm{mol}$ $\ce{CH3COOH}$) and leaves $0.020\;\mathrm{mol}$ of **unreacted strong acid $\ce{H3O+}$** in $1.00\;\mathrm{L}$. Because $[\ce{CH3COO-}] \to 0$, Henderson-Hasselbalch is invalid (the buffer is exhausted). The excess strong acid suppresses $\ce{CH3COOH}$ dissociation completely:
$$[\ce{H3O+}] = 0.020\;\mathrm{M} \implies \mathrm{pH} = -\log_{10}(0.020) = 1.70$$`,
        },
        {
          id: 'chem-17-2-pp3',
          number: '17.2.3',
          title: String.raw`Deriving the Exact Charge-Balance Henderson-Hasselbalch Equation`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a buffer prepared from $C_a\;\mathrm{M}$ $\ce{HA}$ and $C_b\;\mathrm{M}$ $\ce{NaA}$, combine charge balance and mass balance to prove that $[\ce{A-}] = C_b + [\ce{H3O+}] - [\ce{OH-}]$ and $[\ce{HA}] = C_a - [\ce{H3O+}] + [\ce{OH-}]$, yielding the exact Henderson-Hasselbalch relation. Then use it to explain why an equimolar $0.010\;\mathrm{M}$ $\ce{HA}$ and $0.010\;\mathrm{M}$ $\ce{NaA}$ buffer with $\mathrm{p}K_a = 2.00$ ($K_a = 0.010$) has $\mathrm{pH} > 2.00$, not $\mathrm{pH} = 2.00$.`,
          hintTex: String.raw`Write charge balance $[\ce{Na+}] + [\ce{H3O+}] = [\ce{A-}] + [\ce{OH-}]$ with $[\ce{Na+}] = C_b$ and subtract $[\ce{A-}]$ from $C_a + C_b = [\ce{HA}] + [\ce{A-}]$.`,
          solutionTex: String.raw`With $[\ce{Na+}] = C_b$, charge balance immediately gives:
$$[\ce{A-}] = C_b + [\ce{H3O+}] - [\ce{OH-}]$$
Subtracting this from total mass balance $[\ce{HA}] + [\ce{A-}] = C_a + C_b$ yields:
$$[\ce{HA}] = C_a - [\ce{H3O+}] + [\ce{OH-}]$$
Substituting both exact expressions into $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right)$ gives:
$$\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{C_b + [\ce{H3O+}] - [\ce{OH-}]}{C_a - [\ce{H3O+}] + [\ce{OH-}]}\right)$$
When $C_a = C_b = 0.010\;\mathrm{M}$ and $K_a = 0.010$ (acidic, $[\ce{OH-}] \approx 0$), the numerator $C_b + [\ce{H3O+}]$ strictly exceeds the denominator $C_a - [\ce{H3O+}]$, making the logarithm positive and forcing $\mathrm{pH} > \mathrm{p}K_a$ (solving the exact quadratic gives $[\ce{H3O+}] = 4.14 \times 10^{-3}\;\mathrm{M}$ and $\mathrm{pH} = 2.38$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Henderson-Hasselbalch Equation',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right) = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}}\right)`,
          conditionNote: String.raw`Accurate when $0.1 \le \dfrac{[\ce{A-}]}{[\ce{HA}]} \le 10$ and $C_a, C_b \gg [\ce{H3O+}], [\ce{OH-}]$.`,
        },
        {
          name: 'Activity-Corrected Henderson-Hasselbalch',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_a^\circ + \log_{10}\!\left(\dfrac{[\ce{A-}]}{[\ce{HA}]}\right) + \log_{10}\!\left(\dfrac{\gamma_{\ce{A-}}}{\gamma_{\ce{HA}}}\right)`,
          conditionNote: String.raw`Essential for multivalent buffers ($\ce{H2PO4-}/\ce{HPO4^{2-}}$, citrate) at $I \ge 0.01\;\mathrm{M}$.`,
        },
        {
          name: 'Exact Charge-Balance Buffer Equation',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{C_b + [\ce{H3O+}] - [\ce{OH-}]}{C_a - [\ce{H3O+}] + [\ce{OH-}]}\right)`,
          conditionNote: String.raw`Exact at all concentrations and $\mathrm{p}K_a$ values (neglecting activity corrections).`,
        },
      ],
      commonMistakes: [
        String.raw`Plugging $\mathrm{p}K_b$ instead of conjugate $\mathrm{p}K_a = 14.00 - \mathrm{p}K_b$ into $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{[\text{base}]}{[\text{acid}]}\right)$.`,
        String.raw`Updating only $[\ce{A-}]$ without simultaneously increasing $[\ce{HA}]$ when strong acid is added to a buffer.`,
        String.raw`Applying Henderson-Hasselbalch after strong acid or base completely exhausts one buffer component.`,
      ],
    },
    {
      id: 'chem-17-3',
      chapterNumber: 17,
      sectionCode: '17.3',
      title: String.raw`Monoprotic Acid-Base Titration Curves: Strong-Strong, Weak Acid-Strong Base, and Weak Base-Strong Acid`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-3', 'chem-17-2'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: String.raw`Run live strong/weak acid-base and polyprotic titrations with inflection curves and indicators.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '4-1',
          sectionCode: '4.1',
          label: 'Derivatives and Inflection Points',
          context: String.raw`Locate equivalence volume cleanly from the maximum of $\dfrac{d\mathrm{pH}}{dV}$ and zero of $\dfrac{d^2\mathrm{pH}}{dV^2}$.`,
        },
      ],
      learningObjectives: [
        String.raw`Compute complete **strong-strong**, **weak acid-strong base**, and **weak base-strong acid** titration curves across all four chemical regimes: initial, buffer plateau, equivalence point, and excess titrant.`,
        String.raw`Use the **half-equivalence identity** ($\mathrm{pH}_{1/2} = \mathrm{p}K_a$) and equivalence stoichiometry ($C_a V_a = C_b V_{\mathrm{eq}}$) to determine both the molar mass and $K_a$ of an unknown acid.`,
        String.raw`Explain how decreasing $K_a$ or concentration $C_a$ reduces the equivalence-point $\mathrm{pH}$ jump (feasibility threshold $C_a K_a \ge 10^{-8}$) and why weak acid + weak base titrations lack a sharp inflection.`,
      ],
      overviewTex: String.raw`An **acid-base titration curve** ($\mathrm{pH}$ versus added titrant volume $V$) traces a continuous transition across four distinct chemical regimes culminating in a sharp inflection at the **equivalence point** ($n_{\ce{H+}} = n_{\ce{OH-}}$). Comparing strong-strong ($\mathrm{pH}_{\mathrm{eq}} = 7.00$), weak acid-strong base ($\mathrm{pH}_{\mathrm{eq}} > 7$), and weak base-strong acid ($\mathrm{pH}_{\mathrm{eq}} < 7$) curves reveals both the conjugate hydrolysis controlling $\mathrm{pH}_{\mathrm{eq}}$ and the exact half-equivalence shortcut $\mathrm{pH}_{1/2} = \mathrm{p}K_a$.`,
      lectureBlocks: [
        {
          id: 'chem-17-3-b1',
          heading: '1. Strong Acid-Strong Base Titrations and Symmetry Around $\\mathrm{pH} = 7.00$',
          bodyTex: String.raw`Titrating $V_a$ of strong monoprotic acid ($C_a$) with strong monoprotic base ($C_b$, added volume $V_b$, equivalence volume $V_{\mathrm{eq}} = \dfrac{C_a V_a}{C_b}$) produces a completely symmetric S-shaped curve with **no buffer plateau**:
- **Before equivalence ($V_b < V_{\mathrm{eq}}$):** Excess strong acid sets $[\ce{H3O+}] = \dfrac{C_a V_a - C_b V_b}{V_a + V_b}$.
- **At equivalence ($V_b = V_{\mathrm{eq}}$):** Only neutral spectator salt ($\ce{NaCl}$) and water remain, locking $\mathrm{pH}_{\mathrm{eq}} = 7.00$ ($25^\circ\mathrm{C}$).
- **Past equivalence ($V_b > V_{\mathrm{eq}}$):** Excess strong base sets $[\ce{OH-}] = \dfrac{C_b(V_b - V_{\mathrm{eq}})}{V_a + V_b}$.

For $0.100\;\mathrm{M}$ reagents, adding just $\pm 0.10\;\mathrm{mL}$ across $V_{\mathrm{eq}} = 50.00\;\mathrm{mL}$ swings $\mathrm{pH}$ by $6.00$ full units (from $4.00$ to $10.00$). Diluting both analyte and titrant tenfold ($0.010\;\mathrm{M}$) shrinks this steep jump by $2.00$ units (from $5.00$ to $9.00$).`,
        },
        {
          id: 'chem-17-3-b2',
          heading: '2. Weak Acid-Strong Base Titrations: Four Regimes and the $C_a K_a \\ge 10^{-8}$ Limit',
          bodyTex: String.raw`Titrating $V_a$ of weak acid $\ce{HA}$ ($C_a, K_a$) with strong base ($C_b$, $V_{\mathrm{eq}} = \dfrac{C_a V_a}{C_b}$) divides cleanly into four quantitative regimes:
1. **Initial Point ($V_b = 0$):** Pure weak-acid RICE equilibrium ($[\ce{H3O+}] \approx \sqrt{K_a C_a}$).
2. **Buffer Region ($0 < V_b < V_{\mathrm{eq}}$):** Strong base converts $\ce{HA}$ to $\ce{A-}$ stoichiometrically, creating a flat **buffer plateau** governed by $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{V_b}{V_{\mathrm{eq}} - V_b}\right)$. At the **half-equivalence point** ($V_b = \dfrac{1}{2}V_{\mathrm{eq}}$), $n_{\ce{A-}} = n_{\ce{HA}}$, giving the universal diagnostic identity $\mathrm{pH}_{1/2} = \mathrm{p}K_a$ (minimum slope $\dfrac{d\mathrm{pH}}{dV}$ because buffer capacity $\beta$ peaks here).
3. **Equivalence Point ($V_b = V_{\mathrm{eq}}$):** Zero $\ce{HA}$ and zero excess $\ce{OH-}$ remain; only diluted conjugate base $[\ce{A-}]_{\mathrm{eq}} = \dfrac{C_a V_a}{V_a + V_{\mathrm{eq}}}$ is present, hydrolyzing with $K_b = \dfrac{K_w}{K_a}$ to yield a strictly **basic** equivalence point ($\mathrm{pH}_{\mathrm{eq}} > 7$).
4. **Post-Equivalence ($V_b > V_{\mathrm{eq}}$):** Excess strong base suppresses $\ce{A-}$ hydrolysis completely, setting $[\ce{OH-}] = \dfrac{C_b(V_b - V_{\mathrm{eq}})}{V_a + V_b}$, identical to a strong-strong titration.

$$\begin{array}{lcccc}
\hline
\textbf{Analyte ($0.100\;\mathrm{M}$)} & \mathrm{p}K_a & \text{Initial }\mathrm{pH} & \text{Equivalence }\mathrm{pH}_{\mathrm{eq}} & \Delta\mathrm{pH}\text{ Across }\pm 0.2\%\;V_{\mathrm{eq}} \\
\hline
\ce{HCl}\text{ (strong)} & \text{strong} & 1.00 & 7.00 & 6.0\text{ units (sharp)} \\
\ce{CH3COOH} & 4.74 & 2.87 & 8.72 & 2.5\text{ units (sharp)} \\
\ce{HClO} & 7.53 & 4.27 & 10.11 & 0.8\text{ units (marginal)} \\
\ce{HCN} & 9.21 & 5.10 & 10.95 & < 0.2\text{ units (unusable)} \\
\hline
\end{array}$$

As $K_a$ decreases, the buffer plateau rises toward the fixed post-equivalence $\ce{NaOH}$ ceiling, compressing the equivalence inflection. Practical direct titration of a weak acid requires $C_a K_a \ge 10^{-8}$.`,
        },
        {
          id: 'chem-17-3-b3',
          heading: '3. Weak Base-Strong Acid Titrations and Why Weak-Weak Titrations Fail',
          bodyTex: String.raw`Titrating $V_b$ of weak base $\ce{B}$ ($C_b, K_b$) with strong acid ($C_a$, $V_{\mathrm{eq}} = \dfrac{C_b V_b}{C_a}$) mirrors the weak-acid curve upside down:
- **$V_a = 0$:** Pure weak base ($[\ce{OH-}] \approx \sqrt{K_b C_b}$).
- **$0 < V_a < V_{\mathrm{eq}}$:** Buffer plateau $\mathrm{pH} = \mathrm{p}K_a(\ce{BH+}) + \log_{10}\!\left(\dfrac{V_{\mathrm{eq}} - V_a}{V_a}\right)$, passing through $\mathrm{pH}_{1/2} = \mathrm{p}K_a(\ce{BH+})$ ($\mathrm{pOH}_{1/2} = \mathrm{p}K_b$) at $V_a = \dfrac{1}{2}V_{\mathrm{eq}}$.
- **$V_a = V_{\mathrm{eq}}$:** Diluted conjugate acid $[\ce{BH+}]_{\mathrm{eq}} = \dfrac{C_b V_b}{V_b + V_{\mathrm{eq}}}$ hydrolyzes with $K_a = \dfrac{K_w}{K_b}$, giving a strictly **acidic** equivalence point ($\mathrm{pH}_{\mathrm{eq}} < 7$).
- **$V_a > V_{\mathrm{eq}}$:** Excess strong acid sets $[\ce{H3O+}] = \dfrac{C_a(V_a - V_{\mathrm{eq}})}{V_b + V_a}$.

**Why Weak Acid + Weak Base Titrations Are Avoided:** Titrating $\ce{CH3COOH}$ with $\ce{NH3}$ produces a buffer region both before equivalence ($\ce{CH3COOH}/\ce{CH3COO-}$) and after equivalence ($\ce{NH4+}/\ce{NH3}$). The resulting gradual slope shows almost zero inflection at $V_{\mathrm{eq}}$, making visual endpoint detection impossible.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-3-ex1',
          number: '17.3.1',
          title: String.raw`Complete Four-Regime Titration Curve of Acetic Acid with $\ce{NaOH}$`,
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{CH3COOH}$ ($K_a = 1.80 \times 10^{-5}$, $\mathrm{p}K_a = 4.74$) is titrated with $0.100\;\mathrm{M}$ $\ce{NaOH}$ at $25^\circ\mathrm{C}$. Calculate $\mathrm{pH}$ at (a) $V_b = 0.00\;\mathrm{mL}$, (b) $V_b = 12.50\;\mathrm{mL}$, (c) $V_b = 25.00\;\mathrm{mL}$ (equivalence), and (d) $V_b = 30.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`Here $V_{\mathrm{eq}} = 25.00\;\mathrm{mL}$; always divide moles by total volume $V_a + V_b$ at and past equivalence.`,
          solutionTex: String.raw`**(a) Initial ($V_b = 0.00\;\mathrm{mL}$):**
$$[\ce{H3O+}] = \sqrt{(1.80 \times 10^{-5})(0.100)} = 1.34 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pH} = 2.87$$

**(b) Half-Equivalence ($V_b = 12.50\;\mathrm{mL} = \dfrac{1}{2}V_{\mathrm{eq}}$):**
$n_{\ce{A-}} = n_{\ce{HA}} = 1.25\;\mathrm{mmol} \implies \mathrm{pH} = \mathrm{p}K_a = 4.74$.

**(c) Equivalence ($V_b = 25.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 50.00\;\mathrm{mL}$):**
$$[\ce{CH3COO-}]_{\mathrm{eq}} = \dfrac{(0.100)(25.00)}{50.00} = 0.0500\;\mathrm{M}, \qquad K_b = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-5}} = 5.56 \times 10^{-10}$$
$$[\ce{OH-}] = \sqrt{(5.56 \times 10^{-10})(0.0500)} = 5.27 \times 10^{-6}\;\mathrm{M} \implies \mathrm{pOH} = 5.28 \implies \mathrm{pH}_{\mathrm{eq}} = 8.72$$

**(d) Excess Base ($V_b = 30.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 55.00\;\mathrm{mL}$):**
$$[\ce{OH-}] = \dfrac{(0.100)(30.00 - 25.00)}{55.00} = 9.09 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pOH} = 2.04 \implies \mathrm{pH} = 11.96$$`,
        },
        {
          id: 'chem-17-3-ex2',
          number: '17.3.2',
          title: String.raw`Weak Base-Strong Acid Titration of Ammonia with $\ce{HCl}$`,
          promptTex: String.raw`$40.00\;\mathrm{mL}$ of $0.150\;\mathrm{M}$ $\ce{NH3}$ ($K_b = 1.80 \times 10^{-5}$, $\mathrm{p}K_a(\ce{NH4+}) = 9.26$) is titrated with $0.300\;\mathrm{M}$ $\ce{HCl}$. Calculate $V_{\mathrm{eq}}$ and the $\mathrm{pH}$ at (a) $V_a = 10.00\;\mathrm{mL}$, (b) $V_a = V_{\mathrm{eq}}$, and (c) $V_a = 25.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`Find $V_{\mathrm{eq}}$ first from $C_a V_{\mathrm{eq}} = C_b V_b$; at equivalence, hydrolyze $\ce{NH4+}$ in total volume $40.00 + V_{\mathrm{eq}}$.`,
          solutionTex: String.raw`Equivalence volume:
$$V_{\mathrm{eq}} = \dfrac{(0.150)(40.00)}{0.300} = 20.00\;\mathrm{mL} \qquad (n_{\ce{NH3},0} = 6.00\;\mathrm{mmol})$$

**(a) Half-Equivalence ($V_a = 10.00\;\mathrm{mL} = \dfrac{1}{2}V_{\mathrm{eq}}$):**
$$\mathrm{pH} = \mathrm{p}K_a(\ce{NH4+}) = 9.26$$

**(b) Equivalence ($V_a = 20.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 60.00\;\mathrm{mL}$):**
$$[\ce{NH4+}]_{\mathrm{eq}} = \dfrac{6.00\;\mathrm{mmol}}{60.00\;\mathrm{mL}} = 0.100\;\mathrm{M}, \qquad K_a(\ce{NH4+}) = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-5}} = 5.56 \times 10^{-10}$$
$$[\ce{H3O+}] = \sqrt{(5.56 \times 10^{-10})(0.100)} = 7.45 \times 10^{-6}\;\mathrm{M} \implies \mathrm{pH}_{\mathrm{eq}} = 5.13$$

**(c) Excess Acid ($V_a = 25.00\;\mathrm{mL}$, $V_{\mathrm{tot}} = 65.00\;\mathrm{mL}$):**
$$[\ce{H3O+}] = \dfrac{(0.300)(25.00 - 20.00)}{65.00} = 2.31 \times 10^{-2}\;\mathrm{M} \implies \mathrm{pH} = 1.64$$`,
        },
        {
          id: 'chem-17-3-ex3',
          number: '17.3.3',
          title: String.raw`Determining Molar Mass and $K_a$ of an Unknown Solid Monoprotic Acid`,
          promptTex: String.raw`A $0.488\;\mathrm{g}$ sample of an unknown monoprotic organic acid $\ce{HA}$ is dissolved in $50.0\;\mathrm{mL}$ of water and titrated with $0.100\;\mathrm{M}$ $\ce{NaOH}$. Equivalence is reached at $V_{\mathrm{eq}} = 40.00\;\mathrm{mL}$, and the $\mathrm{pH}$ measured after adding $15.00\;\mathrm{mL}$ of $\ce{NaOH}$ is $3.98$. Determine the molar mass, $\mathrm{p}K_a$, and $K_a$ of $\ce{HA}$, and identify the likely compound.`,
          stepsNote: String.raw`Use $n_{\ce{HA}} = C_b V_{\mathrm{eq}}$ for molar mass, and apply $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{V_b}{V_{\mathrm{eq}} - V_b}\right)$ at $V_b = 15.00\;\mathrm{mL}$.`,
          solutionTex: String.raw`**Molar Mass:**
$$n_{\ce{HA}} = (0.100\;\mathrm{mol\cdot L^{-1}})(0.04000\;\mathrm{L}) = 4.00 \times 10^{-3}\;\mathrm{mol}$$
$$M = \dfrac{0.488\;\mathrm{g}}{4.00 \times 10^{-3}\;\mathrm{mol}} = 122.0\;\mathrm{g\cdot mol^{-1}}$$

**Acid Dissociation Constant from Buffer Point ($V_b = 15.00\;\mathrm{mL}$):**
$$3.98 = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{15.00}{40.00 - 15.00}\right) = \mathrm{p}K_a + \log_{10}(0.600) = \mathrm{p}K_a - 0.222$$
$$\mathrm{p}K_a = 3.98 + 0.222 = 4.20 \implies K_a = 10^{-4.20} = 6.3 \times 10^{-5}$$
Both $M = 122.1\;\mathrm{g\cdot mol^{-1}}$ and $\mathrm{p}K_a = 4.20$ match **benzoic acid** ($\ce{C6H5COOH}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-3-pp1',
          number: '17.3.1',
          title: String.raw`Steep Equivalence Jump in a Strong Acid-Strong Base Titration`,
          difficulty: 'Foundational',
          promptTex: String.raw`$50.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{HCl}$ is titrated with $0.100\;\mathrm{M}$ $\ce{NaOH}$ at $25^\circ\mathrm{C}$. Calculate $\mathrm{pH}$ at (a) $49.90\;\mathrm{mL}$, (b) $50.00\;\mathrm{mL}$, and (c) $50.10\;\mathrm{mL}$ of added $\ce{NaOH}$.`,
          hintTex: String.raw`At $49.90\;\mathrm{mL}$, only $0.0100\;\mathrm{mmol}$ of $\ce{HCl}$ remains in $99.90\;\mathrm{mL}$; at $50.10\;\mathrm{mL}$, $0.0100\;\mathrm{mmol}$ of $\ce{NaOH}$ is in excess in $100.10\;\mathrm{mL}$.`,
          solutionTex: String.raw`- **(a) $49.90\;\mathrm{mL}$:** $[\ce{H3O+}] = \dfrac{(0.100)(0.10)}{99.90} = 1.001 \times 10^{-4}\;\mathrm{M} \implies \mathrm{pH} = 4.00$.
- **(b) $50.00\;\mathrm{mL}$ (equivalence):** $\mathrm{pH} = 7.00$.
- **(c) $50.10\;\mathrm{mL}$:** $[\ce{OH-}] = \dfrac{(0.100)(0.10)}{100.10} = 9.99 \times 10^{-5}\;\mathrm{M} \implies \mathrm{pOH} = 4.00 \implies \mathrm{pH} = 10.00$.
Just $0.20\;\mathrm{mL}$ ($4$ drops) produces a $6.00$-unit $\mathrm{pH}$ swing.`,
        },
        {
          id: 'chem-17-3-pp2',
          number: '17.3.2',
          title: String.raw`Half-Equivalence and Equivalence $\mathrm{pH}$ of Formic Acid Titrated with $\ce{NaOH}$`,
          difficulty: 'Standard',
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.120\;\mathrm{M}$ formic acid ($\ce{HCOOH}$, $K_a = 1.80 \times 10^{-4}$, $\mathrm{p}K_a = 3.74$) is titrated with $0.150\;\mathrm{M}$ $\ce{NaOH}$. Calculate $V_{\mathrm{eq}}$, $\mathrm{pH}_{1/2}$, and $\mathrm{pH}_{\mathrm{eq}}$.`,
          hintTex: String.raw`Find $V_{\mathrm{eq}} = \dfrac{(25.00)(0.120)}{0.150}$, compute $[\ce{HCOO-}]_{\mathrm{eq}}$ in total volume $25.00 + V_{\mathrm{eq}}$, and hydrolyze with $K_b = \dfrac{K_w}{K_a}$.`,
          solutionTex: String.raw`$$V_{\mathrm{eq}} = \dfrac{(25.00)(0.120)}{0.150} = 20.00\;\mathrm{mL}, \qquad \mathrm{pH}_{1/2} = \mathrm{p}K_a = 3.74$$
At equivalence ($V_{\mathrm{tot}} = 45.00\;\mathrm{mL}$):
$$[\ce{HCOO-}]_{\mathrm{eq}} = \dfrac{(25.00)(0.120)}{45.00} = 0.0667\;\mathrm{M}, \qquad K_b = \dfrac{1.00 \times 10^{-14}}{1.80 \times 10^{-4}} = 5.56 \times 10^{-11}$$
$$[\ce{OH-}] = \sqrt{(5.56 \times 10^{-11})(0.0667)} = 1.92 \times 10^{-6}\;\mathrm{M} \implies \mathrm{pOH} = 5.72 \implies \mathrm{pH}_{\mathrm{eq}} = 8.28$$`,
        },
        {
          id: 'chem-17-3-pp3',
          number: '17.3.3',
          title: String.raw`Deriving the Exact Titration Fraction Master Equation $\phi(h)$`,
          difficulty: 'Derivation',
          promptTex: String.raw`When $V_a$ of weak monoprotic acid $\ce{HA}$ ($C_a, K_a$) is titrated with $V_b$ of strong base $\ce{NaOH}$ ($C_b$), define the titration fraction $\phi \equiv \dfrac{C_b V_b}{C_a V_a}$ and $h \equiv [\ce{H3O+}]$. Combine exact charge balance ($[\ce{Na+}] + h = [\ce{A-}] + [\ce{OH-}]$) with the dilution identities $[\ce{Na+}] = \dfrac{C_b V_b}{V_a + V_b}$ and $[\ce{A-}] = \alpha_1 \dfrac{C_a V_a}{V_a + V_b}$ (where $\alpha_1 = \dfrac{K_a}{K_a + h}$) to derive the single exact closed-form master equation for $\phi$ as a function of $h$.`,
          hintTex: String.raw`Define $\Delta \equiv h - \dfrac{K_w}{h}$, substitute $\dfrac{V_b}{V_a} = \phi \dfrac{C_a}{C_b}$, and solve linearly for $\phi$.`,
          solutionTex: String.raw`Charge balance reads:
$$\dfrac{C_b V_b}{V_a + V_b} + h = \alpha_1 \dfrac{C_a V_a}{V_a + V_b} + \dfrac{K_w}{h}$$
Setting $\Delta \equiv h - \dfrac{K_w}{h}$ and multiplying both sides by $\dfrac{V_a + V_b}{C_a V_a} = \dfrac{1}{C_a}\left(1 + \phi \dfrac{C_a}{C_b}\right) = \dfrac{1}{C_a} + \dfrac{\phi}{C_b}$:
$$\phi + \Delta\left(\dfrac{1}{C_a} + \dfrac{\phi}{C_b}\right) = \alpha_1$$
Collecting terms in $\phi$:
$$\phi\left(1 + \dfrac{\Delta}{C_b}\right) = \alpha_1 - \dfrac{\Delta}{C_a} \implies \phi(h) = \dfrac{\alpha_1 - \dfrac{\Delta}{C_a}}{1 + \dfrac{\Delta}{C_b}} = \dfrac{\dfrac{K_a}{K_a + h} - \dfrac{h - \dfrac{K_w}{h}}{C_a}}{1 + \dfrac{h - \dfrac{K_w}{h}}{C_b}}$$
This single exact equation generates every point of the titration curve ($0 \le \phi < \infty$) directly from any chosen $\mathrm{pH}$ without any cubic solvers or piecewise approximations.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Weak Acid-Strong Base Buffer Plateau',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{V_b}{V_{\mathrm{eq}} - V_b}\right), \qquad \mathrm{pH}_{1/2} = \mathrm{p}K_a`,
          conditionNote: String.raw`Valid across $0.1\,V_{\mathrm{eq}} \le V_b \le 0.9\,V_{\mathrm{eq}}$ for weak acids with $C_a K_a \ge 10^{-8}$.`,
        },
        {
          name: 'Equivalence-Point Conjugate Dilution',
          formulaTex: String.raw`[\ce{A-}]_{\mathrm{eq}} = \dfrac{C_a V_a}{V_a + V_{\mathrm{eq}}}, \qquad [\ce{BH+}]_{\mathrm{eq}} = \dfrac{C_b V_b}{V_b + V_{\mathrm{eq}}}`,
          conditionNote: String.raw`Hydrolyze $\ce{A-}$ with $K_b = \dfrac{K_w}{K_a}$ ($\mathrm{pH}_{\mathrm{eq}} > 7$) or $\ce{BH+}$ with $K_a = \dfrac{K_w}{K_b}$ ($\mathrm{pH}_{\mathrm{eq}} < 7$).`,
        },
        {
          name: 'Exact Titration Master Equation',
          formulaTex: String.raw`\phi \equiv \dfrac{C_b V_b}{C_a V_a} = \dfrac{\alpha_1 - \dfrac{\Delta}{C_a}}{1 + \dfrac{\Delta}{C_b}}, \qquad \Delta = [\ce{H3O+}] - [\ce{OH-}]`,
          conditionNote: String.raw`Exact across all four titration regimes simultaneously.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming every titration equivalence point sits at $\mathrm{pH} = 7.00$; only strong acid + strong base gives $\mathrm{pH}_{\mathrm{eq}} = 7.00$.`,
        String.raw`Forgetting to divide moles of conjugate ion by the **combined** volume $V_a + V_{\mathrm{eq}}$ when calculating $\mathrm{pH}_{\mathrm{eq}}$.`,
        String.raw`Applying Henderson-Hasselbalch at $V_b = 0$ or $V_b = V_{\mathrm{eq}}$, where $\log_{10}(0)$ or division by zero diverges.`,
      ],
    },
    {
      id: 'chem-17-4',
      chapterNumber: 17,
      sectionCode: '17.4',
      title: String.raw`Polyprotic Titrations, Warder Carbonate Alkalinity, and Amino Acid Titration Curves`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-16-3', 'chem-17-3'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: String.raw`Explore stepwise inflection breaks and buffer plateaus on polyprotic titration curves.`,
        },
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Correlate titration equivalence points with peak amphiprotic fractions $\alpha_k(\mathrm{pH})$.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct five-regime **diprotic** titration curves ($\ce{H2A} + \ce{NaOH}$ and $\ce{Na2CO3} + \ce{HCl}$), identify the $\Delta\mathrm{p}K_a \ge 4$ resolution criterion, and explain why $\ce{H3PO4}$ exhibits only two observable breaks in water.`,
        String.raw`Analyze alkaline mixtures of $\ce{NaOH}$, $\ce{Na2CO3}$, and $\ce{NaHCO3}$ quantitatively via **Warder double-indicator titration** ($V_P$ vs. $V_M$).`,
        String.raw`Map **triprotic amino acid** titration curves (glutamic acid, histidine, lysine) and compute exact isoelectric points $\mathrm{p}I$ by averaging the two $\mathrm{p}K_a$ values flanking the neutral zwitterion.`,
      ],
      overviewTex: String.raw`Titrating a polyprotic acid or polybasic salt produces a multi-step staircase of alternating buffer plateaus and equivalence inflections, provided successive $\mathrm{p}K_a$ values differ by at least $4$ units ($\dfrac{K_{a1}}{K_{a2}} \ge 10^4$). Mastering these coupled plateaus unlocks two vital practical analyses: **Warder double-indicator alkalinity titration** of carbonate mixtures and **amino acid titration profiling** in protein biochemistry.`,
      lectureBlocks: [
        {
          id: 'chem-17-4-b1',
          heading: '1. Polyprotic Titration Landmarks and the $\\Delta\\mathrm{p}K_a \\ge 4$ Resolution Criterion',
          bodyTex: String.raw`When a diprotic acid $\ce{H2A}$ ($V_a, C_a$) is titrated with strong base ($C_b$, first equivalence volume $V_{\mathrm{eq1}} = \dfrac{C_a V_a}{C_b}$, second equivalence volume $V_{\mathrm{eq2}} = 2 V_{\mathrm{eq1}}$), five distinct landmarks emerge whenever $\mathrm{p}K_{a2} - \mathrm{p}K_{a1} \ge 4$:
- **$V_b = 0$:** Pure $\ce{H2A}$ solved via $K_{a1}$ alone.
- **$V_b = \dfrac{1}{2}V_{\mathrm{eq1}}$ (1st half-equivalence):** Equal moles of $\ce{H2A}$ and $\ce{HA-}$ give $\mathrm{pH} = \mathrm{p}K_{a1}$.
- **$V_b = V_{\mathrm{eq1}}$ (1st equivalence):** Pure amphiprotic $\ce{HA-}$ gives $\mathrm{pH}_{\mathrm{eq1}} \approx \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$ (or the exact amphiprotic square root if $K_{a1}$ is large or $C$ is very low).
- **$V_b = \dfrac{3}{2}V_{\mathrm{eq1}}$ (2nd half-equivalence):** Equal moles of $\ce{HA-}$ and $\ce{A^{2-}}$ give $\mathrm{pH} = \mathrm{p}K_{a2}$.
- **$V_b = 2 V_{\mathrm{eq1}}$ (2nd equivalence):** Diluted dibasic anion $[\ce{A^{2-}}]_{\mathrm{eq2}} = \dfrac{C_a V_a}{V_a + 2 V_{\mathrm{eq1}}}$ hydrolyzes via $K_{b1} = \dfrac{K_w}{K_{a2}}$.

**Two Resolution Failure Modes:**
1. **Closely spaced $\mathrm{p}K_a$ values ($\Delta\mathrm{p}K_a < 4$, e.g., citric acid $\mathrm{p}K_a = 3.13, 4.76, 6.40$):** Successive buffer plateaus merge into one broad sloping curve showing only a single composite equivalence jump at $V_{\mathrm{eq3}}$.
2. **Ultra-weak final proton ($C_a K_{a3} < 10^{-8}$, e.g., $\ce{H3PO4}$ with $K_{a3} = 4.2 \times 10^{-13}$):** At the third equivalence point, $\ce{PO4^{3-}}$ is nearly as strong a base as $\ce{OH-}$ ($K_{b1} = 0.024$), so water hydrolysis masks the third break completely; only two sharp inflections ($V_{\mathrm{eq1}}$ and $V_{\mathrm{eq2}}$) appear.`,
        },
        {
          id: 'chem-17-4-b2',
          heading: '2. Warder Double-Indicator Analysis of Carbonate/Hydroxide Mixtures',
          bodyTex: String.raw`Because $\ce{OH-}$ and $\ce{HCO3-}$ react quantitatively ($\ce{OH- + HCO3- -> CO3^{2-} + H2O}$), any aqueous alkaline sample can contain at most **two compatible components** from $\{\ce{NaOH}, \ce{Na2CO3}, \ce{NaHCO3}\}$. Titrating one aliquot sequentially with standard $\ce{HCl}$ records two endpoint volumes:
- **$V_P$ (phenolphthalein endpoint, $\mathrm{pH} \approx 8.3$):** Completes $\ce{OH- -> H2O}$ and the first carbonate protonation $\ce{CO3^{2-} -> HCO3-}$.
- **$V_{\mathrm{add}} = V_M - V_P$ (additional $\ce{HCl}$ to methyl orange / bromocresol green endpoint, $\mathrm{pH} \approx 4.0$):** Protonates all $\ce{HCO3-}$ (both original and generated from $\ce{CO3^{2-}}$) to $\ce{H2CO3}$.

$$\begin{array}{lll}
\hline
\textbf{Volume Relation} & \textbf{Sample Composition} & \textbf{Stoichiometric Mole Formulas} \\
\hline
V_P > 0,\;\; V_{\mathrm{add}} = 0 & \ce{NaOH}\text{ only} & n_{\ce{OH-}} = C_{\ce{HCl}} V_P \\
V_P = 0,\;\; V_{\mathrm{add}} > 0 & \ce{NaHCO3}\text{ only} & n_{\ce{HCO3-}} = C_{\ce{HCl}} V_{\mathrm{add}} \\
V_P = V_{\mathrm{add}} > 0 & \ce{Na2CO3}\text{ only} & n_{\ce{CO3^{2-}}} = C_{\ce{HCl}} V_P \\
V_P > V_{\mathrm{add}} > 0 & \ce{NaOH} + \ce{Na2CO3} & n_{\ce{CO3^{2-}}} = C_{\ce{HCl}} V_{\mathrm{add}},\;\; n_{\ce{OH-}} = C_{\ce{HCl}}(V_P - V_{\mathrm{add}}) \\
0 < V_P < V_{\mathrm{add}} & \ce{Na2CO3} + \ce{NaHCO3} & n_{\ce{CO3^{2-}}} = C_{\ce{HCl}} V_P,\;\; n_{\ce{HCO3-}} = C_{\ce{HCl}}(V_{\mathrm{add}} - V_P) \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-17-4-b3',
          heading: '3. Amino Acid Titration Curves, Side Chains, and Isoelectric Points ($\\mathrm{p}I$)',
          bodyTex: String.raw`Fully protonated amino acids behave as diprotic (non-ionizable side chain: glycine, alanine) or **triprotic** (ionizable side chain: aspartic/glutamic acid, histidine, lysine, arginine) acids. When titrated with $\ce{NaOH}$, each equivalence point corresponds to a discrete net molecular charge ($+2 \to +1 \to 0 \to -1 \to -2$). The **isoelectric point** ($\mathrm{p}I$) is always the exact average of the **two $\mathrm{p}K_a$ values that bracket the zero-charge zwitterion**:
- **Acidic side chain (e.g., glutamic acid, $\mathrm{p}K_{a1} = 2.19$, $\mathrm{p}K_{aR} = 4.25$, $\mathrm{p}K_{a2} = 9.67$):** Charge sequence is $(+1) \xrightarrow{\mathrm{p}K_{a1}} (0) \xrightarrow{\mathrm{p}K_{aR}} (-1) \xrightarrow{\mathrm{p}K_{a2}} (-2)$, so $\mathrm{p}I = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{aR}}{2} = 3.22$.
- **Basic side chain (e.g., lysine, $\mathrm{p}K_{a1} = 2.18$, $\mathrm{p}K_{a2} = 8.95$, $\mathrm{p}K_{aR} = 10.53$):** Charge sequence is $(+2) \xrightarrow{\mathrm{p}K_{a1}} (+1) \xrightarrow{\mathrm{p}K_{a2}} (0) \xrightarrow{\mathrm{p}K_{aR}} (-1)$, so $\mathrm{p}I = \dfrac{\mathrm{p}K_{a2} + \mathrm{p}K_{aR}}{2} = 9.74$.
- **Physiological Buffering by Histidine:** Histidine's imidazole ring ($\mathrm{p}K_{aR} = 6.00$) sits close enough to cytosolic $\mathrm{pH} \approx 7.0\text{ to }7.4$ that histidine residues provide the dominant protein buffering capacity in blood (hemoglobin) and muscle.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-4-ex1',
          number: '17.4.1',
          title: String.raw`Complete Five-Landmark Titration Curve of $0.100\;\mathrm{M}$ $\ce{Na2CO3}$ with $\ce{HCl}$`,
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{Na2CO3}$ is titrated with $0.100\;\mathrm{M}$ $\ce{HCl}$ at $25^\circ\mathrm{C}$ ($\ce{H2CO3}$: $\mathrm{p}K_{a1} = 6.35$, $K_{a1} = 4.47 \times 10^{-7}$; $\mathrm{p}K_{a2} = 10.33$, $K_{a2} = 4.68 \times 10^{-11}$). Calculate $\mathrm{pH}$ at (a) $0.00\;\mathrm{mL}$, (b) $12.50\;\mathrm{mL}$, (c) $25.00\;\mathrm{mL}$, (d) $37.50\;\mathrm{mL}$, and (e) $50.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`The two equivalence points occur at $V_{\mathrm{eq1}} = 25.00\;\mathrm{mL}$ ($\ce{HCO3-}$) and $V_{\mathrm{eq2}} = 50.00\;\mathrm{mL}$ ($\ce{H2CO3}$).`,
          solutionTex: String.raw`- **(a) Initial ($V = 0.00\;\mathrm{mL}$, pure $0.100\;\mathrm{M}$ $\ce{CO3^{2-}}$):**
$$K_{b1} = \dfrac{1.00 \times 10^{-14}}{4.68 \times 10^{-11}} = 2.14 \times 10^{-4}$$
Solving $y^2 + (2.14 \times 10^{-4})y - 2.14 \times 10^{-5} = 0$ gives $[\ce{OH-}] = 4.52 \times 10^{-3}\;\mathrm{M} \implies \mathrm{pH} = 11.65$.
- **(b) First Half-Equivalence ($V = 12.50\;\mathrm{mL}$, $[\ce{CO3^{2-}}] = [\ce{HCO3-}]$):**
$$\mathrm{pH} = \mathrm{p}K_{a2} = 10.33$$
- **(c) First Equivalence ($V = 25.00\;\mathrm{mL}$, pure $0.0500\;\mathrm{M}$ $\ce{HCO3-}$):**
$$\mathrm{pH}_{\mathrm{eq1}} = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2} = \dfrac{6.35 + 10.33}{2} = 8.34$$
- **(d) Second Half-Equivalence ($V = 37.50\;\mathrm{mL}$, $[\ce{HCO3-}] = [\ce{H2CO3}]$):**
$$\mathrm{pH} = \mathrm{p}K_{a1} = 6.35$$
- **(e) Second Equivalence ($V = 50.00\;\mathrm{mL}$, pure $\ce{H2CO3}$ in $75.00\;\mathrm{mL}$):**
$$[\ce{H2CO3}]_{\mathrm{eq2}} = \dfrac{(0.100)(25.00)}{75.00} = 0.0333\;\mathrm{M}$$
$$[\ce{H3O+}] = \sqrt{(4.47 \times 10^{-7})(0.0333)} = 1.22 \times 10^{-4}\;\mathrm{M} \implies \mathrm{pH}_{\mathrm{eq2}} = 3.91$$`,
        },
        {
          id: 'chem-17-4-ex2',
          number: '17.4.2',
          title: String.raw`Warder Double-Indicator Analysis of an Unknown Carbonate Mixture`,
          promptTex: String.raw`A $25.00\;\mathrm{mL}$ alkaline water sample is titrated with $0.100\;\mathrm{M}$ $\ce{HCl}$. Phenolphthalein turns colorless at $V_P = 14.20\;\mathrm{mL}$. Methyl orange is then added and titration continues to its red-orange endpoint at a total cumulative volume of $V_M = 35.80\;\mathrm{mL}$. Identify the alkaline species present and calculate their molarities.`,
          stepsNote: String.raw`Compute the additional second-stage volume $V_{\mathrm{add}} = V_M - V_P$ and compare it against $V_P$.`,
          solutionTex: String.raw`Additional volume between endpoints:
$$V_{\mathrm{add}} = V_M - V_P = 35.80 - 14.20 = 21.60\;\mathrm{mL}$$
Since $0 < V_P\;(14.20\;\mathrm{mL}) < V_{\mathrm{add}}\;(21.60\;\mathrm{mL})$, the sample is a mixture of **$\ce{Na2CO3}$ and $\ce{NaHCO3}$**:
- **Carbonate ($\ce{CO3^{2-}}$):** reacts $1:1$ during the first stage ($V_P$):
$$n_{\ce{CO3^{2-}}} = (0.100)(14.20) = 1.420\;\mathrm{mmol} \implies [\ce{Na2CO3}] = \dfrac{1.420\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.0568\;\mathrm{M}$$
- **Original Bicarbonate ($\ce{HCO3-}$):** accounts for the excess volume $V_{\mathrm{add}} - V_P = 21.60 - 14.20 = 7.40\;\mathrm{mL}$:
$$n_{\ce{HCO3-}} = (0.100)(7.40) = 0.740\;\mathrm{mmol} \implies [\ce{NaHCO3}] = \dfrac{0.740\;\mathrm{mmol}}{25.00\;\mathrm{mL}} = 0.0296\;\mathrm{M}$$`,
        },
        {
          id: 'chem-17-4-ex3',
          number: '17.4.3',
          title: String.raw`Triprotic Amino Acid Titration Landmarks and $\mathrm{p}I$: Glutamic Acid vs. Lysine`,
          promptTex: String.raw`Compare the fully protonated triprotic titrations of (a) glutamic acid ($\mathrm{p}K_{a1} = 2.19$, $\mathrm{p}K_{aR} = 4.25$, $\mathrm{p}K_{a2} = 9.67$) and (b) lysine ($\mathrm{p}K_{a1} = 2.18$, $\mathrm{p}K_{a2} = 8.95$, $\mathrm{p}K_{aR} = 10.53$). State the net charge of the dominant form in each buffer plateau, identify which equivalence point ($V_{\mathrm{eq1}}$ or $V_{\mathrm{eq2}}$) equals the isoelectric point $\mathrm{p}I$, and compute $\mathrm{p}I$ for both.`,
          stepsNote: String.raw`Track molecular charge starting from fully protonated $\ce{H3Glu+}$ ($+1$) vs. $\ce{H3Lys^{2+}}$ ($+2$).`,
          solutionTex: String.raw`**(a) Glutamic Acid (starts as $\ce{H3Glu+}$, net charge $+1$):**
- $0 \to 1$ equiv $\ce{OH-}$: removes $\alpha$-$\ce{COOH}$ ($\mathrm{p}K_{a1} = 2.19$), forming neutral zwitterion $\ce{H2Glu}^0$ at **$V_{\mathrm{eq1}}$**.
- $1 \to 2$ equiv $\ce{OH-}$: removes side-chain $\gamma$-$\ce{COOH}$ ($\mathrm{p}K_{aR} = 4.25$), forming $\ce{HGlu-}$.
- $2 \to 3$ equiv $\ce{OH-}$: removes $\alpha$-$\ce{NH3+}$ ($\mathrm{p}K_{a2} = 9.67$), forming $\ce{Glu^{2-}}$.
Because the neutral zwitterion sits at **$V_{\mathrm{eq1}}$**:
$$\mathrm{p}I(\text{Glu}) = \dfrac{2.19 + 4.25}{2} = 3.22$$

**(b) Lysine (starts as $\ce{H3Lys^{2+}}$, net charge $+2$):**
- $0 \to 1$ equiv $\ce{OH-}$: removes $\alpha$-$\ce{COOH}$ ($\mathrm{p}K_{a1} = 2.18$), forming $\ce{H2Lys+}$ at $V_{\mathrm{eq1}}$.
- $1 \to 2$ equiv $\ce{OH-}$: removes $\alpha$-$\ce{NH3+}$ ($\mathrm{p}K_{a2} = 8.95$), forming neutral zwitterion $\ce{HLys}^0$ at **$V_{\mathrm{eq2}}$**.
- $2 \to 3$ equiv $\ce{OH-}$: removes side-chain $\varepsilon$-$\ce{NH3+}$ ($\mathrm{p}K_{aR} = 10.53$), forming $\ce{Lys-}$.
Because the neutral zwitterion sits at **$V_{\mathrm{eq2}}$**:
$$\mathrm{p}I(\text{Lys}) = \dfrac{8.95 + 10.53}{2} = 9.74$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-4-pp1',
          number: '17.4.1',
          title: String.raw`Titration Landmarks of $0.500\;\mathrm{M}$ Phosphoric Acid with $\ce{NaOH}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.500\;\mathrm{M}$ $\ce{H3PO4}$ ($\mathrm{p}K_{a1} = 2.15$, $\mathrm{p}K_{a2} = 7.20$, $\mathrm{p}K_{a3} = 12.38$) is titrated with $0.500\;\mathrm{M}$ $\ce{NaOH}$. Estimate the $\mathrm{pH}$ at $V_b = 12.50$, $25.00$, $37.50$, and $50.00\;\mathrm{mL}$ and identify the dominant phosphorus species at each equivalence volume.`,
          hintTex: String.raw`Here $V_{\mathrm{eq1}} = 25.00\;\mathrm{mL}$ ($\ce{H2PO4-}$) and $V_{\mathrm{eq2}} = 50.00\;\mathrm{mL}$ ($\ce{HPO4^{2-}}$).`,
          solutionTex: String.raw`- $12.50\;\mathrm{mL}$ (1st half-equivalence): $\mathrm{pH} \approx \mathrm{p}K_{a1} = 2.15$.
- $25.00\;\mathrm{mL}$ (1st equivalence, pure $\ce{H2PO4-}$): $\mathrm{pH}_{\mathrm{eq1}} \approx \dfrac{2.15 + 7.20}{2} = 4.68$.
- $37.50\;\mathrm{mL}$ (2nd half-equivalence): $\mathrm{pH} \approx \mathrm{p}K_{a2} = 7.20$.
- $50.00\;\mathrm{mL}$ (2nd equivalence, pure $\ce{HPO4^{2-}}$): $\mathrm{pH}_{\mathrm{eq2}} \approx \dfrac{7.20 + 12.38}{2} = 9.79$.`,
        },
        {
          id: 'chem-17-4-pp2',
          number: '17.4.2',
          title: String.raw`Warder Analysis of a Mixed $\ce{NaOH} + \ce{Na2CO3}$ Solution`,
          difficulty: 'Standard',
          promptTex: String.raw`A $50.00\;\mathrm{mL}$ industrial caustic sample requires $V_P = 28.00\;\mathrm{mL}$ of $0.200\;\mathrm{M}$ $\ce{HCl}$ to reach the phenolphthalein endpoint and a cumulative total of $V_M = 36.00\;\mathrm{mL}$ to reach the methyl orange endpoint. Identify the components and compute their molarities.`,
          hintTex: String.raw`Compute $V_{\mathrm{add}} = 36.00 - 28.00 = 8.00\;\mathrm{mL}$; since $V_P > V_{\mathrm{add}} > 0$, the sample contains $\ce{NaOH}$ and $\ce{Na2CO3}$.`,
          solutionTex: String.raw`Here $V_{\mathrm{add}} = 8.00\;\mathrm{mL} < V_P = 28.00\;\mathrm{mL}$, confirming **$\ce{NaOH} + \ce{Na2CO3}$**:
- $n_{\ce{CO3^{2-}}} = (0.200)(8.00) = 1.60\;\mathrm{mmol} \implies [\ce{Na2CO3}] = \dfrac{1.60}{50.00} = 0.0320\;\mathrm{M}$.
- $n_{\ce{OH-}} = (0.200)(28.00 - 8.00) = 4.00\;\mathrm{mmol} \implies [\ce{NaOH}] = \dfrac{4.00}{50.00} = 0.0800\;\mathrm{M}$.`,
        },
        {
          id: 'chem-17-4-pp3',
          number: '17.4.3',
          title: String.raw`Proving Why the Third Equivalence Point of $\ce{H3PO4}$ Is Unobservable in Water`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider titrating $0.100\;\mathrm{M}$ $\ce{H3PO4}$ with $0.100\;\mathrm{M}$ $\ce{NaOH}$ across the third equivalence point ($V_{\mathrm{eq3}} = 3 V_{\mathrm{eq1}}$, diluted analytical concentration $C = 0.0250\;\mathrm{M}$, $K_{a3} = 4.2 \times 10^{-13}$). Compute $K_{b1}(\ce{PO4^{3-}})$, solve the exact quadratic for $[\ce{OH-}]$ and fraction of $\ce{PO4^{3-}}$ hydrolyzed back to $\ce{HPO4^{2-}}$ at $V_{\mathrm{eq3}}$, and explain why no sharp inflection occurs.`,
          hintTex: String.raw`Compute $K_{b1} = \dfrac{K_w}{K_{a3}} = 0.0238$ and solve $\dfrac{y^2}{0.0250 - y} = 0.0238$.`,
          solutionTex: String.raw`The base hydrolysis constant of $\ce{PO4^{3-}}$ is extraordinarily large:
$$K_{b1}(\ce{PO4^{3-}}) = \dfrac{1.00 \times 10^{-14}}{4.2 \times 10^{-13}} = 0.0238$$
At $V_{\mathrm{eq3}}$ ($C = 0.0250\;\mathrm{M}$), solving $y^2 + 0.0238\,y - (0.0238)(0.0250) = 0$ gives:
$$y = [\ce{OH-}] = \dfrac{-0.0238 + \sqrt{(0.0238)^2 + 4(5.95 \times 10^{-4})}}{2} = 0.0152\;\mathrm{M} \implies \mathrm{pH}_{\mathrm{eq3}} = 12.18$$
The hydrolyzed fraction is $\dfrac{0.0152}{0.0250} = 60.8\%$: more than $60\%$ of added third-equivalent $\ce{OH-}$ simply stays unreacted as $\ce{OH-}$ in water rather than deprotonating $\ce{HPO4^{2-}}$. Because the third buffer plateau ($\mathrm{p}K_{a3} = 12.38$) sits within $0.6$ units of the $0.100\;\mathrm{M}$ $\ce{NaOH}$ ceiling ($13.00$) and water itself has high buffer capacity above $\mathrm{pH} = 12$, no inflection break can form.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Polyprotic Resolution Criterion',
          formulaTex: String.raw`\mathrm{p}K_{a(k+1)} - \mathrm{p}K_{ak} \ge 4 \iff \dfrac{K_{ak}}{K_{a(k+1)}} \ge 10^4`,
          conditionNote: String.raw`Required alongside $C_a K_{ak} \ge 10^{-8}$ for distinct equivalence jumps.`,
        },
        {
          name: 'Warder Double-Indicator Relations',
          formulaTex: String.raw`V_P > V_{\mathrm{add}}:\;\ce{OH-} + \ce{CO3^{2-}}; \qquad V_P < V_{\mathrm{add}}:\;\ce{CO3^{2-}} + \ce{HCO3-}`,
          conditionNote: String.raw`$V_{\mathrm{add}} = V_M - V_P$ is the second-stage $\ce{HCl}$ volume from $\mathrm{pH} \approx 8.3$ to $4.0$.`,
        },
        {
          name: 'Triprotic Amino Acid Isoelectric Point',
          formulaTex: String.raw`\mathrm{p}I = \dfrac{\mathrm{p}K_{a,\mathrm{low}} + \mathrm{p}K_{a,\mathrm{high}}}{2}`,
          conditionNote: String.raw`Average strictly the two $\mathrm{p}K_a$ values bracketing the electrically neutral zwitterion.`,
        },
      ],
      commonMistakes: [
        String.raw`Averaging all three $\mathrm{p}K_a$ values to find $\mathrm{p}I$ of a triprotic amino acid instead of only the two flanking the zero-charge species.`,
        String.raw`Forgetting that $V_M$ is the **cumulative** burette reading in a Warder titration, so the second-stage volume is $V_{\mathrm{add}} = V_M - V_P$.`,
        String.raw`Assuming $\ce{H3PO4}$ produces three visible equivalence breaks when titrated with aqueous $\ce{NaOH}$.`,
      ],
    },
    {
      id: 'chem-17-5',
      chapterNumber: 17,
      sectionCode: '17.5',
      title: String.raw`Acid-Base Indicators, Colorimetry, Derivative Endpoints, and Gran Linearization Plots`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-17-3'],
      toolConnections: [
        {
          pageId: 'titration',
          label: 'Titration Tools (3D Burette)',
          context: String.raw`Compare visual indicator transition bands directly against equivalence inflections.`,
        },
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry',
          context: String.raw`Measure indicator $\dfrac{[\ce{In-}]}{[\ce{HIn}]}$ absorbance ratios and isosbestic points optically.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '4-1',
          sectionCode: '4.1',
          label: 'Derivatives and Inflection Points',
          context: String.raw`Extract $V_{\mathrm{eq}}$ from finite-difference $\dfrac{\Delta\mathrm{pH}}{\Delta V}$ peaks and $\dfrac{\Delta^2\mathrm{pH}}{\Delta V^2} = 0$ roots.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive the indicator transition window ($\mathrm{p}K_{\mathrm{In}} \pm 1$) from weak-acid equilibrium $\ce{HIn <=> H+ + In-}$ and select optimal indicators for any titration curve.`,
        String.raw`Distinguish **endpoint** from **equivalence point**, quantify volumetric titration error from indicator mismatch, and determine $\mathrm{p}K_{\mathrm{In}}$ precisely via UV-Vis spectrophotometry.`,
        String.raw`Locate $V_{\mathrm{eq}}$ potentiometrically via first- and second-derivative curves and derive the **Gran linearization plot** ($V_b \cdot 10^{-\mathrm{pH}} = K_a(V_{\mathrm{eq}} - V_b)$) to determine $V_{\mathrm{eq}}$ and $K_a$ simultaneously.`,
      ],
      overviewTex: String.raw`Detecting the exact **equivalence point** experimentally relies on either a visual **acid-base indicator** (a weak organic dye whose conjugate forms absorb at different visible wavelengths) or a glass-electrode **potentiometric titration**. While indicators require matching $\mathrm{p}K_{\mathrm{In}} \pm 1$ to the steep inflection, numerical derivative analysis ($\dfrac{d^2\mathrm{pH}}{dV^2} = 0$) and **Gran linearization plots** determine $V_{\mathrm{eq}}$ to high precision even for dilute or weak analytes where visual endpoints blur.`,
      lectureBlocks: [
        {
          id: 'chem-17-5-b1',
          heading: '1. Acid-Base Indicator Equilibria ($\\ce{HIn}/\\ce{In-}$) and Transition Windows',
          bodyTex: String.raw`A visual **acid-base indicator** is a weak organic acid ($\ce{HIn}$) whose protonated form ($\ce{HIn}$) and deprotonated conjugate base ($\ce{In-}$) have distinct conjugated $\pi$ chromophores and therefore distinct visible colors:
$$\ce{HIn(aq) + H2O(l) <=> H3O+(aq) + In-(aq)}, \qquad \mathrm{pH} = \mathrm{p}K_{\mathrm{In}} + \log_{10}\!\left(\dfrac{[\ce{In-}]}{[\ce{HIn}]}\right)$$
The human eye typically perceives the pure acid color when $\dfrac{[\ce{In-}]}{[\ce{HIn}]} \le \dfrac{1}{10}$ and the pure base color when $\dfrac{[\ce{In-}]}{[\ce{HIn}]} \ge 10$, establishing the universal **color-transition window**:
$$\mathrm{pH}_{\mathrm{transition}} \approx \mathrm{p}K_{\mathrm{In}} \pm 1$$

$$\begin{array}{lccc}
\hline
\textbf{Indicator} & \mathrm{p}K_{\mathrm{In}} & \textbf{Transition }\mathrm{pH} & \textbf{Acid Color } \to \textbf{ Base Color} \\
\hline
\text{Thymol blue (1st)} & 1.7 & 1.2\text{ to }2.8 & \text{Red } \to \text{ Yellow} \\
\text{Methyl orange} & 3.4 & 3.1\text{ to }4.4 & \text{Red } \to \text{ Yellow} \\
\text{Bromocresol green} & 4.7 & 3.8\text{ to }5.4 & \text{Yellow } \to \text{ Blue} \\
\text{Methyl red} & 5.0 & 4.2\text{ to }6.2 & \text{Red } \to \text{ Yellow} \\
\text{Bromothymol blue} & 7.1 & 6.0\text{ to }7.6 & \text{Yellow } \to \text{ Blue} \\
\text{Phenolphthalein} & 9.3 & 8.2\text{ to }10.0 & \text{Colorless } \to \text{ Pink} \\
\text{Alizarin yellow R} & 11.0 & 10.1\text{ to }12.0 & \text{Yellow } \to \text{ Red} \\
\hline
\end{array}$$

Because the indicator itself consumes titrant, only $2\text{ to }3$ drops ($\sim 10^{-6}\;\mathrm{M}$) are added so indicator proton transfer introduces negligible bias.`,
        },
        {
          id: 'chem-17-5-b2',
          heading: '2. Spectrophotometric $\\mathrm{p}K_{\\mathrm{In}}$ and Indicator Titration Error',
          bodyTex: String.raw`UV-Vis spectrophotometry measures $\mathrm{p}K_{\mathrm{In}}$ with far greater precision than visual inspection. At a wavelength $\lambda$ where pure $\ce{HIn}$ (in strong acid) has absorbance $A_{\mathrm{acid}}$ and pure $\ce{In-}$ (in strong base) has absorbance $A_{\mathrm{base}}$ (at identical total dye concentration), Beer-Lambert additivity gives the exact conjugate ratio at any intermediate $\mathrm{pH}$:
$$\dfrac{[\ce{In-}]}{[\ce{HIn}]} = \dfrac{A - A_{\mathrm{acid}}}{A_{\mathrm{base}} - A} \implies \mathrm{p}K_{\mathrm{In}} = \mathrm{pH} - \log_{10}\!\left(\dfrac{A - A_{\mathrm{acid}}}{A_{\mathrm{base}} - A}\right)$$
When overlaying spectra across multiple $\mathrm{pH}$ values, a sharp **isosbestic point** ($\varepsilon_{\ce{HIn}}(\lambda_{\mathrm{iso}}) = \varepsilon_{\ce{In-}}(\lambda_{\mathrm{iso}})$) confirms a clean two-state acid-base equilibrium with no side reactions.

**Endpoint vs. Equivalence Point:** The **equivalence point** ($V_{\mathrm{eq}}$) is the exact stoichiometric volume ($n_{\ce{H+}} = n_{\ce{OH-}}$), whereas the **endpoint** ($V_{\mathrm{end}}$) is the observed volume where the indicator changes color. Their difference $\Delta V = V_{\mathrm{end}} - V_{\mathrm{eq}}$ (relative error $\dfrac{\Delta V}{V_{\mathrm{eq}}} \times 100\%$) vanishes only when the indicator's transition window straddles the steep equivalence inflection.`,
        },
        {
          id: 'chem-17-5-b3',
          heading: '3. Derivative Potentiometry and Gran Linearization Plots',
          bodyTex: String.raw`Recording $\mathrm{pH}(V)$ directly with a glass electrode removes visual bias and allows two powerful mathematical endpoint methods:
- **Derivative Analysis:** At the equivalence inflection, the first derivative $\dfrac{d\mathrm{pH}}{dV}$ reaches a sharp maximum and the second derivative $\dfrac{d^2\mathrm{pH}}{dV^2}$ crosses cleanly through zero. Interpolating the zero crossing of finite differences $\dfrac{\Delta^2\mathrm{pH}}{\Delta V^2}$ pinpoints $V_{\mathrm{eq}}$ to $\pm 0.01\;\mathrm{mL}$.
- **Gran Plot Linearization (Gunnar Gran, 1952):** Even when $V_{\mathrm{eq}}$ has a shallow jump (weak or very dilute acids), rearranging Henderson-Hasselbalch in the pre-equivalence buffer region ($\dfrac{V_b}{V_{\mathrm{eq}} - V_b} = \dfrac{K_a}{[\ce{H3O+}]}$) converts the curved titration into a **straight line**:
$$V_b \cdot 10^{-\mathrm{pH}} = K_a(V_{\mathrm{eq}} - V_b) = -K_a V_b + K_a V_{\mathrm{eq}}$$
Plotting $G(V_b) = V_b \cdot 10^{-\mathrm{pH}}$ versus $V_b$ yields a straight line whose **$x$-intercept** ($G = 0$) is the exact equivalence volume **$V_{\mathrm{eq}}$** and whose **slope** is **$-K_a$**, using data far away from the noisy equivalence point.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-5-ex1',
          number: '17.5.1',
          title: String.raw`Indicator Selection and Quantifying Mismatch Titration Error`,
          promptTex: String.raw`(a) Choose the best indicator from the table for titrating (i) $0.100\;\mathrm{M}$ $\ce{CH3COOH}$ with $\ce{NaOH}$ ($\mathrm{pH}_{\mathrm{eq}} = 8.72$) and (ii) $0.150\;\mathrm{M}$ $\ce{NH3}$ with $\ce{HCl}$ ($\mathrm{pH}_{\mathrm{eq}} = 5.13$). (b) If a student mistakenly uses methyl orange (endpoint at $\mathrm{pH} = 4.00$) for $25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{CH3COOH}$ ($\mathrm{p}K_a = 4.74$) with $0.100\;\mathrm{M}$ $\ce{NaOH}$, calculate the observed endpoint volume $V_{\mathrm{end}}$ and percent titration error.`,
          stepsNote: String.raw`Match $\mathrm{p}K_{\mathrm{In}} \pm 1$ to $\mathrm{pH}_{\mathrm{eq}}$; for part (b), invert $\mathrm{pH} = \mathrm{p}K_a + \log_{10}\!\left(\dfrac{V_b}{V_{\mathrm{eq}} - V_b}\right)$ at $\mathrm{pH} = 4.00$.`,
          solutionTex: String.raw`**(a) Optimal Indicators:**
- (i) $\ce{CH3COOH} + \ce{NaOH}$ ($\mathrm{pH}_{\mathrm{eq}} = 8.72$): **phenolphthalein** ($8.2\text{ to }10.0$).
- (ii) $\ce{NH3} + \ce{HCl}$ ($\mathrm{pH}_{\mathrm{eq}} = 5.13$): **methyl red** ($4.2\text{ to }6.2$) or **bromocresol green** ($3.8\text{ to }5.4$).

**(b) Mismatch Error with Methyl Orange ($\mathrm{pH}_{\mathrm{end}} = 4.00$):**
$$\dfrac{V_{\mathrm{end}}}{25.00 - V_{\mathrm{end}}} = 10^{4.00 - 4.74} = 10^{-0.74} = 0.1820$$
$$V_{\mathrm{end}} = \dfrac{(25.00)(0.1820)}{1 + 0.1820} = 3.85\;\mathrm{mL}$$
$$\text{Relative Error} = \dfrac{3.85 - 25.00}{25.00} \times 100\% = -84.6\%$$
Methyl orange switches color inside the early buffer plateau, terminating the titration nearly $85\%$ too early.`,
        },
        {
          id: 'chem-17-5-ex2',
          number: '17.5.2',
          title: String.raw`Spectrophotometric Determination of Bromocresol Green $\mathrm{p}K_{\mathrm{In}}$`,
          promptTex: String.raw`At $616\;\mathrm{nm}$ (where the blue base form $\ce{In-}$ absorbs strongly), identical total concentrations of bromocresol green give absorbances $A_{\mathrm{acid}} = 0.040$ in $0.1\;\mathrm{M}$ $\ce{HCl}$, $A_{\mathrm{base}} = 0.880$ in $0.1\;\mathrm{M}$ $\ce{NaOH}$, and $A = 0.520$ in a buffer calibrated at $\mathrm{pH} = 4.90$. Calculate $\dfrac{[\ce{In-}]}{[\ce{HIn}]}$ and $\mathrm{p}K_{\mathrm{In}}$.`,
          stepsNote: String.raw`Apply $\dfrac{[\ce{In-}]}{[\ce{HIn}]} = \dfrac{A - A_{\mathrm{acid}}}{A_{\mathrm{base}} - A}$ and solve for $\mathrm{p}K_{\mathrm{In}}$.`,
          solutionTex: String.raw`$$\dfrac{[\ce{In-}]}{[\ce{HIn}]} = \dfrac{0.520 - 0.040}{0.880 - 0.520} = \dfrac{0.480}{0.360} = 1.333$$
$$\mathrm{p}K_{\mathrm{In}} = 4.90 - \log_{10}(1.333) = 4.90 - 0.125 = 4.78$$
Spectrophotometry resolves $\mathrm{p}K_{\mathrm{In}}$ to $\pm 0.01$ units from just three absorbance readings.`,
        },
        {
          id: 'chem-17-5-ex3',
          number: '17.5.3',
          title: String.raw`Extracting $V_{\mathrm{eq}}$ and $K_a$ Simultaneously from a Weak-Acid Gran Plot`,
          promptTex: String.raw`During the titration of a weak monoprotic acid with $\ce{NaOH}$, three buffer-region glass-electrode readings are recorded: $(V_b = 10.00\;\mathrm{mL},\;\mathrm{pH} = 4.569)$, $(15.00\;\mathrm{mL},\;4.921)$, and $(20.00\;\mathrm{mL},\;5.347)$. Compute the Gran function $G(V_b) = V_b \cdot 10^{-\mathrm{pH}}$ at each point, verify linearity, and extract both $K_a$ and $V_{\mathrm{eq}}$.`,
          stepsNote: String.raw`Compute the linear slope $m = -K_a$ and the $x$-intercept $V_{\mathrm{eq}}$ where $G(V_b) = 0$.`,
          solutionTex: String.raw`Evaluating $G(V_b) = V_b \cdot 10^{-\mathrm{pH}}$ (in $\mathrm{mL\cdot mol\cdot L^{-1}}$):
- At $V_b = 10.00\;\mathrm{mL}$: $G = (10.00)(10^{-4.569}) = 2.70 \times 10^{-4}$.
- At $V_b = 15.00\;\mathrm{mL}$: $G = (15.00)(10^{-4.921}) = 1.80 \times 10^{-4}$.
- At $V_b = 20.00\;\mathrm{mL}$: $G = (20.00)(10^{-5.347}) = 0.90 \times 10^{-4}$.

Every $+5.00\;\mathrm{mL}$ increment drops $G$ by exactly $-0.90 \times 10^{-4}$, confirming exact linearity:
$$K_a = -\text{slope} = -\dfrac{(0.90 - 2.70) \times 10^{-4}}{20.00 - 10.00} = 1.80 \times 10^{-5}$$
Setting $G(V_{\mathrm{eq}}) = 0$ from $G(20.00) = 0.90 \times 10^{-4}$:
$$V_{\mathrm{eq}} = 20.00 + \dfrac{0.90 \times 10^{-4}}{1.80 \times 10^{-5}} = 25.00\;\mathrm{mL}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-5-pp1',
          number: '17.5.1',
          title: String.raw`Indicator Conjugate Ratio of Bromothymol Blue Across $\mathrm{pH}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Bromothymol blue has $\mathrm{p}K_{\mathrm{In}} = 7.10$ ($\ce{HIn}$ yellow, $\ce{In-}$ blue). Calculate $\dfrac{[\ce{In-}]}{[\ce{HIn}]}$ and describe the visible color at (a) $\mathrm{pH} = 6.50$, (b) $\mathrm{pH} = 7.10$, and (c) $\mathrm{pH} = 7.80$.`,
          hintTex: String.raw`Use $\dfrac{[\ce{In-}]}{[\ce{HIn}]} = 10^{\mathrm{pH} - \mathrm{p}K_{\mathrm{In}}}$.`,
          solutionTex: String.raw`- **(a) $\mathrm{pH} = 6.50$:** $10^{-0.60} = 0.251$ ($4:1$ excess yellow $\ce{HIn}$ $\implies$ yellow-green).
- **(b) $\mathrm{pH} = 7.10$:** $10^{0} = 1.00$ (equal yellow + blue $\implies$ pure green).
- **(c) $\mathrm{pH} = 7.80$:** $10^{+0.70} = 5.01$ ($5:1$ excess blue $\ce{In-}$ $\implies$ blue-green/blue).`,
        },
        {
          id: 'chem-17-5-pp2',
          number: '17.5.2',
          title: String.raw`Locating $V_{\mathrm{eq}}$ from Second-Derivative Finite Differences`,
          difficulty: 'Standard',
          promptTex: String.raw`A potentiometric strong-acid titration yields $(V\;\text{in mL}, \mathrm{pH})$ readings: $(24.40, 3.32)$, $(24.50, 3.57)$, $(24.60, 4.20)$, $(24.70, 10.15)$, $(24.80, 10.54)$, and $(24.90, 10.74)$. Compute the first-difference slopes $\dfrac{\Delta\mathrm{pH}}{\Delta V}$, the second-difference slopes $\dfrac{\Delta^2\mathrm{pH}}{\Delta V^2}$, and linearly interpolate the zero crossing $\dfrac{\Delta^2\mathrm{pH}}{\Delta V^2} = 0$ to find $V_{\mathrm{eq}}$.`,
          hintTex: String.raw`Evaluate $\dfrac{\Delta\mathrm{pH}}{\Delta V}$ at midpoints $24.45, 24.55, 24.65, 24.75, 24.85\;\mathrm{mL}$, then take differences again at $24.50, 24.60, 24.70, 24.80\;\mathrm{mL}$.`,
          solutionTex: String.raw`**First Differences ($\dfrac{\Delta\mathrm{pH}}{\Delta V}$ in $\mathrm{pH\cdot mL^{-1}}$):**
- $24.45\;\mathrm{mL}$: $2.5$; $24.55\;\mathrm{mL}$: $6.3$; $24.65\;\mathrm{mL}$: $59.5$ (peak); $24.75\;\mathrm{mL}$: $3.9$; $24.85\;\mathrm{mL}$: $2.0$.

**Second Differences ($\dfrac{\Delta^2\mathrm{pH}}{\Delta V^2}$ in $\mathrm{pH\cdot mL^{-2}}$):**
- $24.50\;\mathrm{mL}$: $+38$; $24.60\;\mathrm{mL}$: $+532$; $24.70\;\mathrm{mL}$: $-556$; $24.80\;\mathrm{mL}$: $-19$.

**Linear Zero-Crossing Interpolation Between $24.60$ and $24.70\;\mathrm{mL}$:**
$$V_{\mathrm{eq}} = 24.60 + (0.10)\dfrac{532}{532 + 556} = 24.60 + 0.049 = 24.65\;\mathrm{mL}$$`,
        },
        {
          id: 'chem-17-5-pp3',
          number: '17.5.3',
          title: String.raw`Deriving Pre-Equivalence and Post-Equivalence Gran Plot Equations`,
          difficulty: 'Derivation',
          promptTex: String.raw`For $V_a$ of weak acid $\ce{HA}$ ($C_a, K_a$) titrated with strong base $\ce{NaOH}$ ($C_b$, equivalence volume $V_{\mathrm{eq}} = \dfrac{C_a V_a}{C_b}$), derive both (a) the pre-equivalence Gran equation $V_b \cdot 10^{-\mathrm{pH}} = K_a(V_{\mathrm{eq}} - V_b)$ and (b) the post-equivalence Gran equation $(V_a + V_b) \cdot 10^{\mathrm{pH} - \mathrm{p}K_w} = C_b(V_b - V_{\mathrm{eq}})$.`,
          hintTex: String.raw`For part (a), start from $K_a = [\ce{H3O+}]\dfrac{V_b}{V_{\mathrm{eq}} - V_b}$; for part (b), use $[\ce{OH-}] = 10^{\mathrm{pH} - \mathrm{p}K_w} = \dfrac{C_b(V_b - V_{\mathrm{eq}})}{V_a + V_b}$.`,
          solutionTex: String.raw`**(a) Pre-Equivalence Buffer Region ($0 < V_b < V_{\mathrm{eq}}$):**
With $n_{\ce{A-}} = C_b V_b$ and $n_{\ce{HA}} = C_b(V_{\mathrm{eq}} - V_b)$:
$$K_a = [\ce{H3O+}]\dfrac{n_{\ce{A-}}}{n_{\ce{HA}}} = 10^{-\mathrm{pH}}\dfrac{V_b}{V_{\mathrm{eq}} - V_b}$$
Multiplying both sides by $(V_{\mathrm{eq}} - V_b)$ yields the linear Gran equation:
$$V_b \cdot 10^{-\mathrm{pH}} = K_a(V_{\mathrm{eq}} - V_b)$$

**(b) Post-Equivalence Excess-Base Region ($V_b > V_{\mathrm{eq}}$):**
Excess hydroxide concentration is $[\ce{OH-}] = \dfrac{C_b(V_b - V_{\mathrm{eq}})}{V_a + V_b}$. Since $[\ce{OH-}] = \dfrac{K_w}{[\ce{H3O+}]} = 10^{\mathrm{pH} - \mathrm{p}K_w}$, multiplying through by $(V_a + V_b)$ yields:
$$(V_a + V_b) \cdot 10^{\mathrm{pH} - \mathrm{p}K_w} = C_b(V_b - V_{\mathrm{eq}})$$
Plotting $(V_a + V_b) \cdot 10^{\mathrm{pH} - \mathrm{p}K_w}$ vs. $V_b$ gives a straight line intersecting zero at $V_{\mathrm{eq}}$ with slope $C_b$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Indicator Equilibrium and Transition Window',
          formulaTex: String.raw`\mathrm{pH} = \mathrm{p}K_{\mathrm{In}} + \log_{10}\!\left(\dfrac{[\ce{In-}]}{[\ce{HIn}]}\right), \qquad \mathrm{pH}_{\mathrm{trans}} \approx \mathrm{p}K_{\mathrm{In}} \pm 1`,
          conditionNote: String.raw`Select an indicator whose transition band lies strictly within the steep equivalence jump.`,
        },
        {
          name: 'Spectrophotometric $\\mathrm{p}K_{\\mathrm{In}}$ Formula',
          formulaTex: String.raw`\mathrm{p}K_{\mathrm{In}} = \mathrm{pH} - \log_{10}\!\left(\dfrac{A - A_{\mathrm{acid}}}{A_{\mathrm{base}} - A}\right)`,
          conditionNote: String.raw`Measured at a fixed wavelength $\lambda$ and identical total indicator concentration.`,
        },
        {
          name: 'Weak-Acid Pre-Equivalence Gran Plot',
          formulaTex: String.raw`V_b \cdot 10^{-\mathrm{pH}} = K_a(V_{\mathrm{eq}} - V_b)`,
          conditionNote: String.raw`Linear in $V_b$ with slope $-K_a$ and $x$-intercept $V_{\mathrm{eq}}$ (activity corrections omitted).`,
        },
      ],
      commonMistakes: [
        String.raw`Equating the indicator **endpoint** automatically with the stoichiometric **equivalence point**; choosing an inappropriate indicator introduces substantial systematic error.`,
        String.raw`Adding excessive indicator solution, which consumes measurable titrant and distorts the endpoint.`,
        String.raw`Forgetting the volume dilution factor $(V_a + V_b)$ in the post-equivalence Gran plot.`,
      ],
    },
    {
      id: 'chem-17-6',
      chapterNumber: 17,
      sectionCode: '17.6',
      title: String.raw`Physiological Buffering, Open-System Carbonate Chemistry, and Ocean Acidification`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-14-2', 'chem-17-2', 'chem-17-4'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation and Bjerrum Diagrams',
          context: String.raw`Visualize shifts in marine $\ce{CO2}/\ce{HCO3-}/\ce{CO3^{2-}}$ speciation across ocean $\mathrm{pH}$ changes.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain why human blood's $\ce{HCO3-}/\ce{CO2(aq)}$ buffer ($\mathrm{p}K_{a1}' = 6.10$ at $37^\circ\mathrm{C}$) maintains arterial $\mathrm{pH} = 7.40$ tightly despite sitting $1.30$ units above $\mathrm{p}K_{a1}'$: it operates as an **open constant-$P_{\ce{CO2}}$ system** regulated by pulmonary ventilation.`,
        String.raw`Diagnose **respiratory** versus **metabolic** acidosis and alkalosis quantitatively using $\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}\right)$.`,
        String.raw`Apply coupled Henry-carbonate equilibria at constant **total alkalinity ($\mathrm{TA}$)** to quantify **ocean acidification** ($\Delta\mathrm{pH}$ and $[\ce{CO3^{2-}}]$ depletion) from rising atmospheric $P_{\ce{CO2}}$.`,
      ],
      overviewTex: String.raw`Real biological and geochemical buffers rarely sit inside sealed laboratory flasks. Both mammalian arterial blood and Earth's surface oceans operate as **open carbonate systems** coupled via **Henry's law** to a gas-phase $\ce{CO2}$ reservoir. Because dissolved $\ce{CO2(aq)}$ can escape through the lungs or invade from the atmosphere, open-system buffering obeys dramatically different stability laws than closed-system Henderson-Hasselbalch buffers, explaining both clinical acid-base homeostasis and modern **ocean acidification**.`,
      lectureBlocks: [
        {
          id: 'chem-17-6-b1',
          heading: '1. Closed vs. Open Carbonate Buffers: The Blood Bicarbonate Paradox',
          bodyTex: String.raw`Human arterial blood must remain tightly regulated between $\mathrm{pH} = 7.35$ and $7.45$ (deviations below $7.0$ or above $7.8$ are fatal). At $37^\circ\mathrm{C}$, the primary extracellular buffer is the carbonic acid-bicarbonate pair ($\ce{CO2(aq) + H2O <=> H+ + HCO3-}$, effective $\mathrm{p}K_{a1}' = 6.10$), where Henry's law ties dissolved $\ce{CO2(aq)}$ directly to alveolar partial pressure $P_{\ce{CO2}}$ ($k_H = 0.030\;\mathrm{mmol\cdot L^{-1}\cdot mmHg^{-1}}$):
$$\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}\right)$$
In healthy arterial blood ($[\ce{HCO3-}] = 24.0\;\mathrm{mM}$, $P_{\ce{CO2}} = 40.0\;\mathrm{mmHg} \implies [\ce{CO2(aq)}] = 1.20\;\mathrm{mM}$):
$$\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{24.0}{1.20}\right) = 6.10 + \log_{10}(20.0) = 7.40$$
**The Paradox Resolved:** In a **closed** beaker, a $20:1$ buffer sitting $1.30$ units above $\mathrm{p}K_a$ would have terrible acid-buffering capacity because every $\mathrm{mmol}$ of incoming metabolic acid $\ce{H+}$ converts $\ce{HCO3-}$ into trapped $\ce{CO2(aq)}$, increasing the denominator rapidly. In the **open** human body, however, the lungs continuously exhale excess $\ce{CO2}$, holding $P_{\ce{CO2}}$ (and therefore the denominator $[\ce{CO2(aq)}]$) **constant**. Because only the numerator $[\ce{HCO3-}]$ decreases instead of both numerator shrinking and denominator growing, open-system buffering slashes $\Delta\mathrm{pH}$ by nearly an order of magnitude.`,
        },
        {
          id: 'chem-17-6-b2',
          heading: '2. Clinical Acid-Base Disorders and Intracellular Buffers',
          bodyTex: String.raw`The Henderson-Hasselbalch ratio $\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}$ splits clinical acid-base pathology cleanly into four primary states according to whether the kidneys ($[\ce{HCO3-}]$) or lungs ($P_{\ce{CO2}}$) drive the disturbance:

$$\begin{array}{llll}
\hline
\textbf{Disorder} & \textbf{Primary Shift} & \textbf{Arterial }\mathrm{pH} & \textbf{Physiological Compensation} \\
\hline
\text{Respiratory acidosis} & \uparrow P_{\ce{CO2}}\text{ (hypoventilation)} & < 7.35 & \text{Kidneys retain }\ce{HCO3-}\text{ (days)} \\
\text{Respiratory alkalosis} & \downarrow P_{\ce{CO2}}\text{ (hyperventilation)} & > 7.45 & \text{Kidneys excrete }\ce{HCO3-}\text{ (days)} \\
\text{Metabolic acidosis} & \downarrow [\ce{HCO3-}]\text{ (lactic/ketoacids)} & < 7.35 & \text{Lungs hyperventilate }\downarrow P_{\ce{CO2}}\text{ (minutes)} \\
\text{Metabolic alkalosis} & \uparrow [\ce{HCO3-}]\text{ (vomiting }\ce{HCl}\text{)} & > 7.45 & \text{Lungs hypoventilate }\uparrow P_{\ce{CO2}} \\
\hline
\end{array}$$

Inside cells, where $\ce{CO2}$ is actively produced and $\mathrm{pH} \approx 7.0\text{ to }7.2$, closed-system buffering is reinforced by the **phosphate buffer** ($\ce{H2PO4-}/\ce{HPO4^{2-}}$, effective $\mathrm{p}K_{a2}' = 6.80$ at physiological ionic strength and $37^\circ\mathrm{C}$) and **histidine side chains** of hemoglobin ($\mathrm{p}K_{aR} \approx 6.0\text{ to }7.8$). Deoxygenated hemoglobin binds $\ce{H+}$ more tightly than oxyhemoglobin (the **Bohr effect**), simultaneously buffering lactic acid in active tissues and releasing $\ce{O2}$ precisely where metabolism is highest.`,
        },
        {
          id: 'chem-17-6-b3',
          heading: '3. Open-Ocean Carbonate Chemistry and Ocean Acidification',
          bodyTex: String.raw`Earth's surface ocean acts as a giant open carbonate system equilibrated with atmospheric $P_{\ce{CO2}}$:
$$\ce{CO2(g)} \xrightleftharpoons{k_H} \ce{CO2(aq)} \xrightleftharpoons{K_{a1}^*} \ce{H+} + \ce{HCO3-} \xrightleftharpoons{K_{a2}^*} 2\ce{H+} + \ce{CO3^{2-}}$$
Oceanographers track two conserved bulk variables: **dissolved inorganic carbon** ($\mathrm{DIC} = [\ce{CO2(aq)}] + [\ce{HCO3-}] + [\ce{CO3^{2-}}]$) and **total carbonate alkalinity** ($\mathrm{TA} \approx [\ce{HCO3-}] + 2[\ce{CO3^{2-}}] + [\ce{OH-}] - [\ce{H+}]$). Crucially, absorbing neutral $\ce{CO2(g)}$ from the atmosphere increases $\mathrm{DIC}$ while leaving **total alkalinity $\mathrm{TA}$ strictly unchanged** (every proton generated pairs with one negative charge on $\ce{HCO3-}$).

Because $\ce{CO2}$ reacts with resident carbonate ions:
$$\ce{CO2(aq) + CO3^{2-}(aq) + H2O(l) <=> 2 HCO3-(aq)}$$
rising atmospheric $P_{\ce{CO2}}$ (from pre-industrial $280\;\mathrm{ppm}$ to $> 420\;\mathrm{ppm}$ today) drives two coupled marine impacts:
1. **Surface $\mathrm{pH}$ drop (ocean acidification):** Since $[\ce{HCO3-}] \approx \text{const}$ (accounting for $\sim 90\%$ of $\mathrm{DIC}$), $[\ce{H+}] = \dfrac{K_{a1}^* k_H P_{\ce{CO2}}}{[\ce{HCO3-}]} \propto P_{\ce{CO2}}$, lowering surface ocean $\mathrm{pH}$ from $\sim 8.2$ toward $8.05$ (a $\sim 30\%$ rise in $[\ce{H+}]$).
2. **Carbonate ion depletion:** Simultaneously, $[\ce{CO3^{2-}}] = \dfrac{K_{a2}^*[\ce{HCO3-}]}{[\ce{H+}]} \propto P_{\ce{CO2}}^{-1}$, slashing the calcium carbonate saturation state $\Omega = \dfrac{[\ce{Ca^{2+}}][\ce{CO3^{2-}}]}{K_{sp}}$ needed by corals, pteropods, and shellfish to build aragonite and calcite skeletons.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-17-6-ex1',
          number: '17.6.1',
          title: String.raw`Closed-System vs. Open-System Blood Buffering Against a $10.0\;\mathrm{mM}$ Metabolic Acid Load`,
          promptTex: String.raw`Normal arterial blood plasma at $37^\circ\mathrm{C}$ ($\mathrm{p}K_{a1}' = 6.10$) contains $[\ce{HCO3-}] = 24.0\;\mathrm{mM}$ and $[\ce{CO2(aq)}] = 1.20\;\mathrm{mM}$ ($P_{\ce{CO2}} = 40.0\;\mathrm{mmHg}$, $\mathrm{pH} = 7.40$). Suppose vigorous anaerobic exercise injects $10.0\;\mathrm{mmol\cdot L^{-1}}$ of strong lactic acid ($\ce{H+}$). Calculate the final $\mathrm{pH}$ if the blood behaves as (a) a **closed** system (no $\ce{CO2}$ exhaled) versus (b) an **open** system where the lungs keep $P_{\ce{CO2}}$ fixed at $40.0\;\mathrm{mmHg}$.`,
          stepsNote: String.raw`In both cases $[\ce{HCO3-}]$ drops to $24.0 - 10.0 = 14.0\;\mathrm{mM}$, but $[\ce{CO2(aq)}]$ increases by $+10.0\;\mathrm{mM}$ only in the closed vessel.`,
          solutionTex: String.raw`**(a) Closed System (Trapped $\ce{CO2}$):**
$$[\ce{HCO3-}] = 24.0 - 10.0 = 14.0\;\mathrm{mM}, \qquad [\ce{CO2(aq)}] = 1.20 + 10.0 = 11.20\;\mathrm{mM}$$
$$\mathrm{pH}_{\mathrm{closed}} = 6.10 + \log_{10}\!\left(\dfrac{14.0}{11.20}\right) = 6.10 + 0.097 = 6.20 \qquad (\Delta\mathrm{pH} = -1.20,\;\text{fatal})$$

**(b) Open System (Constant $P_{\ce{CO2}} = 40.0\;\mathrm{mmHg}$, $[\ce{CO2(aq)}] = 1.20\;\mathrm{mM}$):**
$$\mathrm{pH}_{\mathrm{open}} = 6.10 + \log_{10}\!\left(\dfrac{14.0}{1.20}\right) = 6.10 + 1.067 = 7.17 \qquad (\Delta\mathrm{pH} = -0.23)$$
Exhaling excess $\ce{CO2}$ cuts the $\mathrm{pH}$ drop by more than a factor of five, turning a fatal crash into a survivable shift that hyperventilation further corrects.`,
        },
        {
          id: 'chem-17-6-ex2',
          number: '17.6.2',
          title: String.raw`Clinical Blood-Gas Diagnosis and Respiratory Compensation`,
          promptTex: String.raw`Using $\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}\right)$: (a) A patient with acute respiratory depression has $[\ce{HCO3-}] = 24.0\;\mathrm{mM}$ and elevated $P_{\ce{CO2}} = 65.0\;\mathrm{mmHg}$; compute arterial $\mathrm{pH}$ and classify the disorder. (b) A diabetic ketoacidosis patient has $[\ce{HCO3-}] = 14.0\;\mathrm{mM}$, and rapid Kussmaul hyperventilation lowers $P_{\ce{CO2}}$ to $25.0\;\mathrm{mmHg}$; compute the compensated $\mathrm{pH}$.`,
          stepsNote: String.raw`Evaluate $[\ce{CO2(aq)}] = 0.030\,P_{\ce{CO2}}$ (in $\mathrm{mM}$) for each patient.`,
          solutionTex: String.raw`**(a) Acute Respiratory Acidosis:**
$$[\ce{CO2(aq)}] = (0.030)(65.0) = 1.95\;\mathrm{mM}$$
$$\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{24.0}{1.95}\right) = 6.10 + 1.090 = 7.19 < 7.35$$
High $P_{\ce{CO2}}$ with normal $[\ce{HCO3-}]$ diagnoses uncompensated **respiratory acidosis**.

**(b) Compensated Metabolic Acidosis:**
$$[\ce{CO2(aq)}] = (0.030)(25.0) = 0.750\;\mathrm{mM}$$
$$\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{14.0}{0.750}\right) = 6.10 + 1.271 = 7.37$$
By lowering $P_{\ce{CO2}}$ from $40$ to $25\;\mathrm{mmHg}$, pulmonary hyperventilation restores arterial $\mathrm{pH}$ from $7.17$ right back into the normal $7.35\text{ to }7.45$ window.`,
        },
        {
          id: 'chem-17-6-ex3',
          number: '17.6.3',
          title: String.raw`Quantifying Ocean Acidification and $[\ce{CO3^{2-}}]$ Depletion from Doubling Atmospheric $P_{\ce{CO2}}$`,
          promptTex: String.raw`Model surface seawater at $15^\circ\mathrm{C}$ (salinity $35$) with effective constants $k_H = 3.7 \times 10^{-2}\;\mathrm{mol\cdot L^{-1}\cdot atm^{-1}}$, $K_{a1}^* = 1.12 \times 10^{-6}$, $K_{a2}^* = 7.94 \times 10^{-10}$, and approximately constant $[\ce{HCO3-}] = 2.00 \times 10^{-3}\;\mathrm{M}$. Calculate $[\ce{CO2(aq)}]$, surface $\mathrm{pH}$, and $[\ce{CO3^{2-}}]$ (in $\mu\mathrm{M}$) at (a) pre-industrial $P_{\ce{CO2}} = 280\;\mathrm{ppm}$ ($2.80 \times 10^{-4}\;\mathrm{atm}$), (b) modern $420\;\mathrm{ppm}$, and (c) doubled $560\;\mathrm{ppm}$.`,
          stepsNote: String.raw`Use $[\ce{CO2(aq)}] = k_H P_{\ce{CO2}}$, $[\ce{H+}] = \dfrac{K_{a1}^*[\ce{CO2(aq)}]}{[\ce{HCO3-}]}$, and $[\ce{CO3^{2-}}] = \dfrac{K_{a2}^*[\ce{HCO3-}]}{[\ce{H+}]}$.`,
          solutionTex: String.raw`**(a) Pre-Industrial ($280\;\mathrm{ppm} = 2.80 \times 10^{-4}\;\mathrm{atm}$):**
$$[\ce{CO2(aq)}] = (3.7 \times 10^{-2})(2.80 \times 10^{-4}) = 1.036 \times 10^{-5}\;\mathrm{M}$$
$$[\ce{H+}] = \dfrac{(1.12 \times 10^{-6})(1.036 \times 10^{-5})}{2.00 \times 10^{-3}} = 5.80 \times 10^{-9}\;\mathrm{M} \implies \mathrm{pH} = 8.24$$
$$[\ce{CO3^{2-}}] = \dfrac{(7.94 \times 10^{-10})(2.00 \times 10^{-3})}{5.80 \times 10^{-9}} = 274\;\mu\mathrm{M}$$

**(b) Modern ($420\;\mathrm{ppm}$, $1.5\times$ pre-industrial):**
$[\ce{CO2(aq)}] = 1.55 \times 10^{-5}\;\mathrm{M}$, $[\ce{H+}] = 8.70 \times 10^{-9}\;\mathrm{M} \implies \mathrm{pH} = 8.06$ ($\Delta\mathrm{pH} = -0.18$), $[\ce{CO3^{2-}}] = 183\;\mu\mathrm{M}$ ($-33\%$).

**(c) Doubled ($560\;\mathrm{ppm}$, $2.0\times$ pre-industrial):**
$[\ce{CO2(aq)}] = 2.07 \times 10^{-5}\;\mathrm{M}$, $[\ce{H+}] = 1.16 \times 10^{-8}\;\mathrm{M} \implies \mathrm{pH} = 7.94$ ($\Delta\mathrm{pH} = -0.30 = -\log_{10} 2$), $[\ce{CO3^{2-}}] = 137\;\mu\mathrm{M}$ ($-50\%$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-17-6-pp1',
          number: '17.6.1',
          title: String.raw`Arterial Blood $\mathrm{pH}$ from Clinical Bicarbonate and $P_{\ce{CO2}}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`An arterial blood-gas panel measures $[\ce{HCO3-}] = 18.0\;\mathrm{mM}$ and $P_{\ce{CO2}} = 32.0\;\mathrm{mmHg}$ at $37^\circ\mathrm{C}$. Calculate the blood $\mathrm{pH}$ and state whether it falls within the healthy $7.35\text{ to }7.45$ range.`,
          hintTex: String.raw`Substitute directly into $\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}\right)$.`,
          solutionTex: String.raw`$$[\ce{CO2(aq)}] = (0.030)(32.0) = 0.960\;\mathrm{mM}$$
$$\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{18.0}{0.960}\right) = 6.10 + 1.273 = 7.37$$
The $\mathrm{pH}$ lies within the normal $7.35\text{ to }7.45$ range (indicative of fully compensated mild metabolic acidosis or respiratory alkalosis).`,
        },
        {
          id: 'chem-17-6-pp2',
          number: '17.6.2',
          title: String.raw`Intracellular Phosphate vs. Closed Bicarbonate Buffer Capacity`,
          difficulty: 'Standard',
          promptTex: String.raw`Compare the closed-system van Slyke buffer capacities $\beta$ (in $\mathrm{mM\cdot pH^{-1}}$) of (a) an intracellular phosphate buffer ($C_{\mathrm{tot}} = 20.0\;\mathrm{mM}$, $\mathrm{p}K_{a2}' = 6.80$) at cytosolic $\mathrm{pH} = 7.20$ and (b) a closed bicarbonate buffer ($C_{\mathrm{tot}} = 25.2\;\mathrm{mM}$, $\mathrm{p}K_{a1}' = 6.10$) at arterial $\mathrm{pH} = 7.40$.`,
          hintTex: String.raw`Use $\beta \approx 2.303\,C_{\mathrm{tot}}\dfrac{K_a[\ce{H+}]}{(K_a + [\ce{H+}])^2}$ with $K_a = 10^{-\mathrm{p}K_a}$ and $[\ce{H+}] = 10^{-\mathrm{pH}}$.`,
          solutionTex: String.raw`**(a) Intracellular Phosphate ($\mathrm{pH} - \mathrm{p}K_a = +0.40$, $r = \dfrac{[\ce{H+}]}{K_a} = 10^{-0.40} = 0.3981$):**
$$\beta_{\mathrm{phos}} = 2.303(20.0)\dfrac{0.3981}{(1 + 0.3981)^2} = 46.06(0.2037) = 9.38\;\mathrm{mM\cdot pH^{-1}}$$

**(b) Closed Bicarbonate ($\mathrm{pH} - \mathrm{p}K_a = +1.30$, $r = 10^{-1.30} = 0.05012$):**
$$\beta_{\mathrm{bicarb,closed}} = 2.303(25.2)\dfrac{0.05012}{(1 + 0.05012)^2} = 58.04(0.04545) = 2.64\;\mathrm{mM\cdot pH^{-1}}$$
Despite lower concentration, intracellular phosphate provides $3.6\times$ greater closed-system buffer capacity because its $\mathrm{p}K_a$ sits close to $\mathrm{pH}$; blood bicarbonate relies on open-system pulmonary ventilation to overcome its poor closed-system capacity.`,
        },
        {
          id: 'chem-17-6-pp3',
          number: '17.6.3',
          title: String.raw`Deriving the Open-Ocean Acidification Scaling Laws ($[\ce{H+}] \propto P_{\ce{CO2}}$ and $[\ce{CO3^{2-}}] \propto P_{\ce{CO2}}^{-1}$)`,
          difficulty: 'Derivation',
          promptTex: String.raw`For surface seawater equilibrated with atmospheric $P_{\ce{CO2}}$ under Henry's law ($[\ce{CO2(aq)}] = k_H P_{\ce{CO2}}$) and the two marine dissociation constants $K_{a1}^*$ and $K_{a2}^*$, assume total carbonate alkalinity is dominated by bicarbonate ($\mathrm{TA} \approx [\ce{HCO3-}] = \text{const}$). Express $[\ce{H+}]$, $\mathrm{pH}$, and $[\ce{CO3^{2-}}]$ explicitly in terms of $P_{\ce{CO2}}$, $\mathrm{TA}$, $k_H$, $K_{a1}^*$, and $K_{a2}^*$, and prove that doubling $P_{\ce{CO2}}$ shifts surface $\mathrm{pH}$ by exactly $-\log_{10} 2 = -0.301$ and cuts $[\ce{CO3^{2-}}]$ exactly in half.`,
          hintTex: String.raw`Solve $K_{a1}^* = \dfrac{[\ce{H+}][\ce{HCO3-}]}{[\ce{CO2(aq)}]}$ for $[\ce{H+}]$, then substitute into $K_{a2}^* = \dfrac{[\ce{H+}][\ce{CO3^{2-}}]}{[\ce{HCO3-}]}$.`,
          solutionTex: String.raw`Substituting $[\ce{CO2(aq)}] = k_H P_{\ce{CO2}}$ and $[\ce{HCO3-}] \approx \mathrm{TA}$ into $K_{a1}^*$:
$$[\ce{H+}] = \dfrac{K_{a1}^* k_H}{\mathrm{TA}}\,P_{\ce{CO2}} \propto P_{\ce{CO2}}$$
Taking $-\log_{10}$ gives:
$$\mathrm{pH} = -\log_{10}\!\left(\dfrac{K_{a1}^* k_H}{\mathrm{TA}}\right) - \log_{10} P_{\ce{CO2}} \implies \Delta\mathrm{pH} = -\log_{10}\!\left(\dfrac{P_{\ce{CO2},2}}{P_{\ce{CO2},1}}\right)$$
Doubling $P_{\ce{CO2}}$ therefore gives $\Delta\mathrm{pH} = -\log_{10}(2) = -0.301$. Substituting $[\ce{H+}]$ into $K_{a2}^*$ yields:
$$[\ce{CO3^{2-}}] = \dfrac{K_{a2}^*\,\mathrm{TA}}{[\ce{H+}]} = \dfrac{K_{a2}^*\,\mathrm{TA}^2}{K_{a1}^* k_H}\,\dfrac{1}{P_{\ce{CO2}}} \propto P_{\ce{CO2}}^{-1}$$
Hence doubling $P_{\ce{CO2}}$ reduces $[\ce{CO3^{2-}}]$ by a factor of $2$ (a $50\%$ drop in carbonate availability for calcifying marine organisms).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Clinical Blood Bicarbonate Equation',
          formulaTex: String.raw`\mathrm{pH} = 6.10 + \log_{10}\!\left(\dfrac{[\ce{HCO3-}]}{0.030\,P_{\ce{CO2}}}\right)`,
          conditionNote: String.raw`At $37^\circ\mathrm{C}$ with $[\ce{HCO3-}]$ in $\mathrm{mmol\cdot L^{-1}}$ and $P_{\ce{CO2}}$ in $\mathrm{mmHg}$.`,
        },
        {
          name: 'Open-Ocean Carbonate Alkalinity Scaling',
          formulaTex: String.raw`[\ce{H+}] = \dfrac{K_{a1}^* k_H}{\mathrm{TA}}\,P_{\ce{CO2}}, \qquad [\ce{CO3^{2-}}] = \dfrac{K_{a2}^*\,\mathrm{TA}^2}{K_{a1}^* k_H\,P_{\ce{CO2}}}`,
          conditionNote: String.raw`Valid when $\mathrm{TA} \approx [\ce{HCO3-}] = \text{const}$ during atmospheric $\ce{CO2}$ uptake.`,
        },
        {
          name: 'Dissolved Inorganic Carbon and Alkalinity',
          formulaTex: String.raw`\mathrm{DIC} = [\ce{CO2(aq)}] + [\ce{HCO3-}] + [\ce{CO3^{2-}}], \qquad \mathrm{TA} \approx [\ce{HCO3-}] + 2[\ce{CO3^{2-}}] + [\ce{OH-}] - [\ce{H+}]`,
          conditionNote: String.raw`$\ce{CO2}$ dissolution raises $\mathrm{DIC}$ while leaving $\mathrm{TA}$ unchanged.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating arterial blood as a closed buffer and concluding that a $20:1$ bicarbonate ratio cannot resist metabolic acid loads.`,
        String.raw`Assuming dissolving atmospheric $\ce{CO2}$ lowers ocean total alkalinity $\mathrm{TA}$; neutral $\ce{CO2}$ changes $\mathrm{DIC}$ and $\mathrm{pH}$ while leaving $\mathrm{TA}$ strictly invariant.`,
        String.raw`Confusing respiratory acidosis ($\uparrow P_{\ce{CO2}}$) with metabolic acidosis ($\downarrow [\ce{HCO3-}]$) when reading clinical blood-gas panels.`,
      ],
    },
  ],
};

export default chapter;
