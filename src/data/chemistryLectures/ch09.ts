import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 9,
  title: 'The Periodic Table and Some Atomic Properties',
  subtitle: 'Aufbau filling & exceptions, Pauli exclusion, Hund’s rule, Slater shielding & effective nuclear charge Z_eff, atomic/ionic radii, ionization energy, and electron affinity.',
  sections: [
    {
      id: 'chem-9-1',
      chapterNumber: 9,
      sectionCode: '9.1',
      title: 'Multielectron Configurations, Pauli Exclusion, Hund’s Rule, and Periodic Structure',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-8-3'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Inspect ground-state configurations, blocks, and shell filling across all 118 elements.',
        },
      ],
      mathConnections: [
        {
          sectionId: '13-4',
          sectionCode: '13.4',
          label: 'Hydrogenic Shell States',
          context: 'Breaking l-degeneracy via electron–electron screening and orbital penetration.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast hydrogenic degeneracy ($E_n$ depends only on $n$) with multielectron subshell splitting ($E_{ns} < E_{np} < E_{nd} < E_{nf}$) driven by $s > p > d > f$ core penetration.`,
        String.raw`Write ground-state configurations for neutral atoms and ions (removing $ns$ electrons BEFORE $(n-1)d$ upon transition-metal cationization!).`,
        String.raw`Enforce Pauli exclusion ($2$ electrons max per orbital) and Hund's maximum multiplicity rule to predict paramagnetism.`,
      ],
      overviewTex: String.raw`In multielectron atoms, inner electrons screen outer electrons from the full nuclear charge, lifting hydrogen's $l$-degeneracy because $s$ orbitals penetrate closest to the nucleus ($E_{ns} < E_{np} < E_{nd}$). Filling orbitals from lowest energy upward while obeying the **Pauli exclusion principle** and **Hund's rule** builds the entire $s, p, d, f$ architecture of the periodic table.`,
      lectureBlocks: [
        {
          id: 'chem-9-1-aufbau',
          heading: '1. Madelung (n + l) Ordering, Anomalies & Cation Ionization',
          bodyTex: String.raw`Orbitals generally fill in order of increasing $n + l$ (with lower $n$ first on ties), explaining why $4s$ ($4+0=4$) fills before $3d$ ($3+2=5$) in potassium and calcium. Once $3d$ fills across Sc–Zn, however, $3d$ contracts radially below $4s$, meaning **4s electrons are ALWAYS ionized first** when forming transition-metal cations ($\ce{Fe}: [\ce{Ar}]3d^6 4s^2 \to \ce{Fe^{2+}}: [\ce{Ar}]3d^6$)! Half-filled and filled $d^5/d^{10}$ exchange stabilization yields classical ground-state configurations $\ce{Cr}: [\ce{Ar}]3d^5 4s^1$ and $\ce{Cu}: [\ce{Ar}]3d^{10} 4s^1$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-9-1-1',
          number: 'Example 9.1.1',
          title: 'Configurations & Unpaired Electron Counts for Cr, Fe3+, and Pd',
          promptTex: String.raw`Give the condensed noble-gas ground-state configuration and number of unpaired electrons for neutral \ce{Cr} ($Z=24$), $\ce{Fe^{3+}}$ ($Z=26$), and $\ce{Pd}$ ($Z=46$).`,
          stepsNote: String.raw`Remove $4s$ first when ionizing $\ce{Fe} \to \ce{Fe^{3+}}$.`,
          solutionTex: String.raw`- **\ce{Cr}:** $[\ce{Ar}]3d^5 4s^1$ $\implies 5 + 1 = \mathbf{6}$ unpaired electrons (strongly paramagnetic!).
- **$\ce{Fe^{3+}}$:** Neutral \ce{Fe} is $[\ce{Ar}]3d^6 4s^2$; removing two $4s$ then one $3d$ gives $[\ce{Ar}]3d^5 \implies \mathbf{5}$ unpaired electrons.
- **\ce{Pd}:** $[\ce{Kr}]4d^{10}$ ($0$ electrons in $5s$, **0** unpaired electrons, diamagnetic!).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-9-1-1',
          number: '9.1',
          title: 'Isoelectronic Magnetic Comparison',
          difficulty: 'Foundational',
          promptTex: String.raw`Which of $\ce{Zn^{2+}}$, $\ce{Mn^{2+}}$, $\ce{Cu^{+}}$, and $\ce{Ni^{2+}}$ are **paramagnetic**, and which has the most unpaired electrons?`,
          hintTex: String.raw`Count $3d^n$ electrons after removing all $4s^2$ electrons first.`,
          solutionTex: String.raw`$\ce{Zn^{2+}}$ ($3d^{10}$) and $\ce{Cu^+}$ ($3d^{10}$) have $0$ unpaired electrons (diamagnetic). $\ce{Mn^{2+}}$ ($3d^5$, **5 unpaired**) and $\ce{Ni^{2+}}$ ($3d^8$, **2 unpaired**) are paramagnetic, with $\ce{Mn^{2+}}$ highest.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Madelung Subshell Rule',
          formulaTex: String.raw`\text{Fill by increasing } (n + l);\;\text{lower } n \text{ breaks ties}`,
          conditionNote: 'Remember 4s ALWAYS ionizes before 3d when forming transition-metal cations!',
        },
      ],
      commonMistakes: [
        'Ionizing 3d electrons instead of 4s electrons when writing configurations of Fe²⁺, Co²⁺, or Cu²⁺.',
      ],
    },
    {
      id: 'chem-9-2',
      chapterNumber: 9,
      sectionCode: '9.2',
      title: 'Slater’s Rules, Effective Nuclear Charge Z_eff, and Atomic/Ionic Radii',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-9-1'],
      toolConnections: [
        {
          pageId: 'slater-shielding',
          label: 'Slater’s Rules & Z_eff Explorer',
          context: 'Compute σ and Z_eff across periods, ions, and radial probability profiles.',
        },
      ],
      mathConnections: [
        {
          sectionId: '1-2',
          sectionCode: '1.2',
          label: 'Asymptotic Screening',
          context: 'Exponential decay of Slater-type radial envelopes.',
        },
      ],
      learningObjectives: [
        String.raw`Calculate empirical **Slater shielding** $\sigma$ and effective nuclear charge $Z_{\mathrm{eff}} = Z - \sigma$ for $ns/np$ and $nd/nf$ electrons.`,
        String.raw`Explain why atomic radius decreases left-to-right across a period ($Z_{\mathrm{eff}}$ rises) and increases down a group ($n$ rises), plus the **lanthanide contraction**.`,
        String.raw`Order **isoelectronic ion series** (e.g., $\ce{N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}}$) cleanly by nuclear charge $Z$.`,
      ],
      overviewTex: String.raw`Outer valence electrons experience a reduced nuclear pull $Z_{\mathrm{eff}} = Z - \sigma$ due to inner-shell shielding $\sigma$. Because same-shell electrons shield one another poorly ($\Delta\sigma \approx 0.35$) compared to core electrons ($\Delta\sigma \approx 0.85\text{–}1.00$), $Z_{\mathrm{eff}}$ climbs steadily across each period, pulling valence shells tighter and shrinking atomic radii.`,
      lectureBlocks: [
        {
          id: 'chem-9-2-slater',
          heading: '1. Slater’s Empirical Shielding Rules',
          bodyTex: String.raw`Group orbitals into $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)\dots$. For a target electron in group $(ns,np)$:
- Other electrons in the **same $(ns,np)$ group** contribute $0.35$ ($0.30$ for $1s$).
- Electrons in the **$(n-1)$ shell** contribute $0.85$ each.
- Electrons in the **$(n-2)$ or deeper shells** contribute $1.00$ each.
For a target $(nd)$ or $(nf)$ electron: same group contributes $0.35$, while **all** inner groups contribute $1.00$ (poor $d/f$ screening yields the **$d$-block and lanthanide contractions**!).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-9-2-1',
          number: 'Example 9.2.1',
          title: 'Slater Screening Z_eff for Valence Oxygen vs. 3d vs. 4s in Zinc',
          promptTex: String.raw`Compute Slater's $Z_{\mathrm{eff}}$ experienced by (a) a $2p$ valence electron in oxygen ($Z=8$), and (b) a $4s$ vs. $3d$ electron in zinc ($Z=30$, $[\ce{Ar}]3d^{10}4s^2$).`,
          stepsNote: String.raw`Group zinc's orbitals strictly as $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s)^2$.`,
          solutionTex: String.raw`(a) For $\ce{O}\;(1s)^2(2s,2p)^6$, a $2p$ electron sees $5$ peers in $(2s,2p)$ and $2$ inner $(1s)$ electrons:
$$\sigma_{\ce{O}} = 5(0.35) + 2(0.85) = 3.45 \implies Z_{\mathrm{eff}}(\ce{O}) = 8 - 3.45 = 4.55.$$
(b) For a $4s$ electron in $\ce{Zn}$ ($1$ peer in $4s$, $18$ electrons in $n=3$, $10$ core in $n\le 2$):
$$\sigma_{4s} = 1(0.35) + 18(0.85) + 10(1.00) = 25.65 \implies Z_{\mathrm{eff}}(4s) = 30 - 25.65 = 4.35.$$
For a $3d$ electron in $\ce{Zn}$ ($9$ peers in $3d$, $18$ inner electrons in $\le 3p$):
$$\sigma_{3d} = 9(0.35) + 18(1.00) = 21.15 \implies Z_{\mathrm{eff}}(3d) = 30 - 21.15 = 8.85.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-9-2-1',
          number: '9.2',
          title: 'Isoelectronic Radius Ordering',
          difficulty: 'Foundational',
          promptTex: String.raw`Arrange $\ce{S^{2-}}$, $\ce{Cl^-}$, $\ce{Ar}$, $\ce{K^+}$, and $\ce{Ca^{2+}}$ in order of increasing radius, explaining via $Z_{\mathrm{eff}}$.`,
          hintTex: String.raw`All five species hold exactly $18$ electrons ($[\ce{Ar}]$ core), so radius decreases monotonically as nuclear charge $Z$ rises.`,
          solutionTex: String.raw`$$\ce{Ca^{2+}}\;(Z=20) < \ce{K^+}\;(Z=19) < \ce{Ar}\;(Z=18) < \ce{Cl^-}\;(Z=17) < \ce{S^{2-}}\;(Z=16).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Effective Nuclear Charge',
          formulaTex: String.raw`Z_{\mathrm{eff}} = Z - \sigma`,
          conditionNote: 'Slater σ quantifies core vs. same-shell electrostatic screening.',
        },
      ],
      commonMistakes: [
        'Putting 3d and 4s electrons inside the same (n=3 or n=4) Slater group: (3s,3p, (3d), and (4s,4p) are ALWAYS separate Slater brackets!',
      ],
    },
    {
      id: 'chem-9-3',
      chapterNumber: 9,
      sectionCode: '9.3',
      title: 'Ionization Energy, Electron Affinity, and Periodic Reactivity Trends',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-9-2'],
      learningObjectives: [
        String.raw`Interpret first and successive **ionization energies** ($I_1 < I_2 \ll I_{\text{core}}$) to locate valence electron counts and core-shell jumps.`,
        String.raw`Explain subshell dips in $I_1$ across Period 2 ($\ce{B < Be}$ due to $2p$ vs. $2s$; $\ce{O < N}$ due to $2p^4$ interelectronic spin-pairing repulsion).`,
        String.raw`Contrast exothermic/endothermic **electron affinities** ($A$) across halogens, noble gases, and Group 15 ($\ce{N}$ vs. $\ce{C}$).`,
      ],
      overviewTex: String.raw`Ionization energy ($I$) measures the minimum energy to remove an electron in the gas phase, while electron affinity ($A = -\Delta_{\mathrm{ea}}H$) measures the energy change upon capturing an electron. Both track $Z_{\mathrm{eff}}$ globally while exhibiting sharp subshell kinks ($\ce{Be \to B}$, $\ce{N \to O}$) and dramatic jumps across noble-gas core boundaries.`,
      lectureBlocks: [
        {
          id: 'chem-9-3-ie-ea',
          heading: '1. Ionization Energy Anomalies & Successive Shell Jumps',
          bodyTex: String.raw`Defining gas-phase steps:
\begin{equation}
\ce{X(g) -> X^+(g) + e^-} \quad (\Delta H = I_1 > 0), \qquad \ce{X(g) + e^- -> X^-(g)} \quad (\Delta_{\mathrm{ea}} H = -A).
\end{equation}
Across Period 2 ($I_1$ overall upward), two classic drops recur in every main-group row:
1. **Group 2 $\to$ 13 ($\ce{Be > B}$):** Removing a higher-energy, less penetrating $2p$ electron from $\ce{B}$ requires less energy than breaking $\ce{Be}$'s lower-energy $2s^2$ pair.
2. **Group 15 $\to$ 16 ($\ce{N > O}$):** Oxygen's fourth $2p$ electron must doubly occupy a $2p$ orbital, incurring pairing repulsion that eases ionization compared to half-filled $2p^3$ nitrogen.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-9-3-1',
          number: 'Example 9.3.1',
          title: 'Identifying an Unknown Period 3 Element from Successive Ionization Energies',
          promptTex: String.raw`Successive ionization energies (in $\mathrm{kJ\cdot mol^{-1}}$) of a Period 3 element are: $I_1 = 578$, $I_2 = 1817$, $I_3 = 2745$, $I_4 = 11577$, $I_5 = 14842$. Identify the element and explain the huge $I_3 \to I_4$ jump.`,
          stepsNote: String.raw`Locate the order-of-magnitude discontinuity ($>4\times$ jump) separating valence from noble-gas core ionization.`,
          solutionTex: String.raw`Whereas $I_1 \to I_2 \to I_3$ scale smoothly across $3s^2 3p^1$, $I_4 = 11577\;\mathrm{kJ\cdot mol^{-1}}$ jumps more than **fourfold** because removing the 4th electron breaks into the tightly bound $[\ce{Ne}]$ $2p^6$ core! Hence the element has $3$ valence electrons in Period 3: **aluminum (\ce{Al})**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-9-3-1',
          number: '9.3',
          title: 'Why Chlorine’s Electron Affinity Exceeds Fluorine’s',
          difficulty: 'Foundational',
          promptTex: String.raw`Explain why adding an electron to neutral chlorine ($\Delta_{\mathrm{ea}}H = -349\;\mathrm{kJ\cdot mol^{-1}}$) releases slightly MORE energy than adding an electron to smaller, more electronegative fluorine ($\Delta_{\mathrm{ea}}H = -328\;\mathrm{kJ\cdot mol^{-1}}$).`,
          hintTex: String.raw`Compare electron–electron crowding inside compact $2p$ vs. roomier $3p$ shells.`,
          solutionTex: String.raw`Fluorine's tiny $2p$ subshell concentrates $7$ valence electrons into a very compact volume; strong interelectronic repulsion against the incoming electron offsets part of the nuclear attraction relative to chlorine's larger $3p$ shell.`,
        },
      ],
      formulaSheet: [
        {
          name: 'First Ionization vs. Core Jump',
          formulaTex: String.raw`I_1 < I_2 < \dots < I_v \ll I_{v+1}\;(\text{core})`,
          conditionNote: 'Huge jump after v valence electrons identifies main-group column v.',
        },
      ],
      commonMistakes: [
        'Reversing the sign convention between Electron Affinity (thermodynamic tables often list Δ_ea H < 0 for exothermic capture, while IE is ALWAYS positive!).',
      ],
    },
  ],
};

export default chapter;
