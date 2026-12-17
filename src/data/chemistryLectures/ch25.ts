import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 25,
  title: 'Nuclear Chemistry',
  subtitle: 'Radioactive decay modes (α, β−, β+, electron capture, γ) and the N/Z band of stability, first-order radiometric kinetics and carbon-14 dating, mass defect ΔE = Δmc², binding energy per nucleon, nuclear fission, and fusion.',
  sections: [
    {
      id: 'chem-25-1',
      chapterNumber: 25,
      sectionCode: '25.1',
      title: 'Radioactive Decay Modes, Balanced Nuclear Equations, and the Band of Stability',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-3', 'chem-2-4'],
      learningObjectives: [
        String.raw`Balance nuclear reactions by conserving **mass number** $A$ (top) and **nuclear charge/atomic number** $Z$ (bottom) across $\alpha$ ($\ce{^4_2He}$), $\beta^-$ ($\ce{^0_{-1}e}$), $\beta^+$ ($\ce{^0_{+1}e}$), electron capture ($\mathrm{EC}$), and $\gamma$ emission.`,
        String.raw`Predict decay mode from the **neutron-to-proton ratio ($N/Z$)** relative to the **belt of stability** (ideal $N/Z \approx 1.0$ up to $Z=20$, rising smoothly to $N/Z \approx 1.5$ near $\ce{^{208}_{82}Pb}$).`,
        String.raw`Recognize **magic numbers** ($2, 8, 20, 28, 50, 82, 126$) and transmutation reactions.`,
      ],
      overviewTex: String.raw`Chemical reactions rearrange only valence electrons, leaving atomic nuclei untouched; **nuclear reactions** transform one element into another while releasing millions of times more energy per mole. Balancing mass numbers $A$ and charges $Z$ tracks every decay step, while comparing a nuclide's $N/Z$ ratio against the nuclear **belt of stability** forecasts whether it sheds neutrons ($\beta^-$), converts protons ($\beta^+/\mathrm{EC}$), or ejects $\alpha$ particles ($Z > 83$).`,
      lectureBlocks: [
        {
          id: 'chem-25-1-decay-modes',
          heading: '1. Five Fundamental Decay Modes & Belt of Stability Diagnostics',
          bodyTex: String.raw`Nuclear stability balances strong nuclear attraction against proton–proton Coulomb repulsion:
- **Too high $N/Z$ (above belt, neutron-rich):** **$\beta^-$ emission** turns a neutron into a proton ($\ce{^1_0n -> ^1_1p + ^0_{-1}e + \bar{\nu}_e}$), keeping $A$ fixed and increasing $Z \to Z+1$.
- **Too low $N/Z$ (below belt, proton-rich):** **$\beta^+$ (positron) emission** or **electron capture ($\mathrm{EC}$)** converts a proton into a neutron ($\ce{^1_1p -> ^1_0n + ^0_{+1}e}$), keeping $A$ fixed and decreasing $Z \to Z-1$ (requires $\Delta m c^2 > 2 m_e c^2 = 1.022\;\mathrm{MeV}$ for $\beta^+$).
- **Heavy nuclei ($Z > 83$, beyond $\ce{Bi}$):** **$\alpha$ decay** ($\ce{^4_2He}$) reduces both mass and charge rapidly ($A \to A-4$, $Z \to Z-2$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-25-1-1',
          number: 'Example 25.1.1',
          title: 'Balancing Uranium-238 Decay Steps & Predicting Nuclides’ Decay Modes',
          promptTex: String.raw`(a) Identify the unknown nuclide $X$ in $\ce{^{238}_{92}U -> ^4_2He + X}$ followed by $X \to \beta^- + Y$. (b) Predict the most likely decay mode for $\ce{^{14}_6C}$ ($N/Z = 1.33$), $\ce{^{11}_6C}$ ($N/Z = 0.83$), and $\ce{^{210}_{84}Po}$.`,
          stepsNote: String.raw`Conserve $\sum A_{\mathrm{reactants}} = \sum A_{\mathrm{products}}$ and $\sum Z_{\mathrm{reactants}} = \sum Z_{\mathrm{products}}$ strictly.`,
          solutionTex: String.raw`(a) Step 1 ($\alpha$): $A = 238 - 4 = 234$, $Z = 92 - 2 = 90 \implies X = \ce{^{234}_{90}Th}$.
Step 2 ($\beta^-$): $A = 234$, $Z = 90 - (-1) = 91 \implies Y = \ce{^{234}_{91}Pa}$.
(b)
- $\ce{^{14}_6C}$ ($N=8, Z=6$, above $N/Z=1$): **$\beta^-$ emission** ($\to \ce{^{14}_7N}$).
- $\ce{^{11}_6C}$ ($N=5, Z=6$, below $N/Z=1$): **$\beta^+$ emission** (or $\mathrm{EC} \to \ce{^{11}_5B}$).
- $\ce{^{210}_{84}Po}$ ($Z > 83$): **$\alpha$ decay** ($\to \ce{^{206}_{82}Pb}$, doubly magic!).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-25-1-1',
          number: '25.1',
          title: 'Full Decay Series Step Counting',
          difficulty: 'Foundational',
          promptTex: String.raw`In the full decay cascade from $\ce{^{232}_{90}Th}$ down to stable $\ce{^{208}_{82}Pb}$, how many $\alpha$ decays and how many $\beta^-$ decays occur in total?`,
          hintTex: String.raw`Only $\alpha$ changes $A$ ($4$ units each), then use net change in $Z$ to find $\beta^-$ count.`,
          solutionTex: String.raw`$N_\alpha = \dfrac{232 - 208}{4} = 6\;\alpha$ steps (which lowers $Z$ by $12$ to $78$); raising $78 \to 82$ requires **$N_{\beta^-} = 4\;\beta^-$** emissions.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Conservation in Nuclear Equations',
          formulaTex: String.raw`\sum A_{\mathrm{in}} = \sum A_{\mathrm{out}}, \qquad \sum Z_{\mathrm{in}} = \sum Z_{\mathrm{out}}`,
          conditionNote: 'β− adds +1 to Z; β+ or EC subtracts 1 from Z; α subtracts 4 from A and 2 from Z.',
        },
      ],
      commonMistakes: [
        'Subtracting 1 from Z during beta-minus decay instead of adding +1 (0 = −1 + ΔZ => ΔZ = +1).',
      ],
    },
    {
      id: 'chem-25-2',
      chapterNumber: 25,
      sectionCode: '25.2',
      title: 'Kinetics of Radioactive Decay, Half-Life, and Radiometric Dating',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-20-2', 'chem-25-1'],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'First-Order Exponential Decay ODE',
          context: 'Solve dN/dt = −λN to derive radiometric age equations and activity decay.',
        },
      ],
      learningObjectives: [
        String.raw`Apply first-order nuclear decay kinetics $N_t = N_0 e^{-\lambda t}$, **activity** $A_t = \lambda N_t$ (in $\mathrm{Bq} = \mathrm{s^{-1}}$ or $\mathrm{Ci}$), and $t_{1/2} = \dfrac{\ln 2}{\lambda}$.`,
        String.raw`Compute archaeological ages using **carbon-$14$ dating** ($t_{1/2} = 5730\;\mathrm{yr}$) and geological ages via $\ce{^{238}U -> ^{206}Pb}$ ($t_{1/2} = 4.47\times 10^9\;\mathrm{yr}$).`,
        String.raw`Recognize why nuclear decay constants $\lambda$ are strictly independent of temperature, pressure, and chemical bonding.`,
      ],
      overviewTex: String.raw`Every nuclear decay event is a temperature-independent quantum tunneling or weak-interaction process obeying exact **first-order kinetics** ($\text{Activity } \mathcal{A} = \lambda N$). Comparing residual $\ce{^{14}C}$ activity in organic artifacts against living equilibrium ($\sim 15.3\;\mathrm{dpm\cdot g^{-1}\;C}$), or measuring accumulated daughter $\ce{^{206}Pb}$ vs. parent $\ce{^{238}U}$ in zircon crystals, provides an absolute nuclear clock spanning millennia to billions of years.`,
      lectureBlocks: [
        {
          id: 'chem-25-2-dating',
          heading: '1. Activity Equations & Geological U–Pb Age Formula',
          bodyTex: String.raw`Because activity $\mathcal{A} = \lambda N$ is proportional to remaining nuclide count $N$:
\begin{equation}
\ln\!\left(\dfrac{\mathcal{A}_0}{\mathcal{A}_t}\right) = \ln\!\left(\dfrac{N_0}{N_t}\right) = \lambda t = \dfrac{\ln 2}{t_{1/2}}\,t.
\end{equation}
For geological minerals where all daughter $\ce{^{206}Pb}$ originated from initial $\ce{^{238}U}$ ($N_0 = N_{\ce{U}}(t) + N_{\ce{Pb}}(t)$):
\begin{equation}
t = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(1 + \dfrac{N_{\ce{Pb}}}{N_{\ce{U}}}\right).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-25-2-1',
          number: 'Example 25.2.1',
          title: 'Carbon-14 Archaeological Age & Zircon U–Pb Rock Dating',
          promptTex: String.raw`(a) A wooden beam from an ancient tomb shows a $\ce{^{14}C}$ specific activity of $8.20\;\mathrm{dpm\cdot g^{-1}\;C}$, compared with $15.3\;\mathrm{dpm\cdot g^{-1}\;C}$ in modern living wood ($t_{1/2} = 5730\;\mathrm{yr}$). Calculate the sample's age. (b) An igneous zircon crystal contains $0.350\;\mathrm{mg}\;\ce{^{206}Pb}$ per $1.00\;\mathrm{mg}\;\ce{^{238}U}$ ($t_{1/2} = 4.47\times 10^9\;\mathrm{yr}$). Estimate the rock's crystallization age.`,
          stepsNote: String.raw`In (b), convert mass ratio $\dfrac{m_{\ce{Pb}}}{m_{\ce{U}}}$ to **atom/mole ratio** $\dfrac{N_{\ce{Pb}}}{N_{\ce{U}}} = \dfrac{m_{\ce{Pb}}/206}{m_{\ce{U}}/238}$!`,
          solutionTex: String.raw`(a) $\lambda = \dfrac{\ln 2}{5730\;\mathrm{yr}} = 1.210\times 10^{-4}\;\mathrm{yr^{-1}}$:
$$t = \dfrac{1}{1.210\times 10^{-4}}\ln\!\left(\dfrac{15.3}{8.20}\right) = 5155\;\mathrm{yr}.$$
(b) Mole ratio $\dfrac{N_{\ce{Pb}}}{N_{\ce{U}}} = \dfrac{0.350 / 206}{1.00 / 238} = 0.4044$:
$$t = \dfrac{4.47\times 10^9}{\ln 2}\ln(1 + 0.4044) = (6.449\times 10^9)(0.3396) = 2.19\times 10^9\;\mathrm{yr}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-25-2-1',
          number: '25.2',
          title: 'Specific Activity of Medical Technetium-99m',
          difficulty: 'Foundational',
          promptTex: String.raw`How many atoms of medical tracer $\ce{^{99m}Tc}$ ($t_{1/2} = 6.01\;\mathrm{h}$) produce an activity of $3.70\times 10^8\;\mathrm{Bq}$ ($10.0\;\mathrm{mCi}$)?`,
          hintTex: String.raw`Convert $t_{1/2}$ to seconds ($21636\;\mathrm{s}$) before using $\mathcal{A} = \lambda N$.`,
          solutionTex: String.raw`$\lambda = \dfrac{\ln 2}{21636\;\mathrm{s}} = 3.204\times 10^{-5}\;\mathrm{s^{-1}} \implies N = \dfrac{3.70\times 10^8}{3.204\times 10^{-5}} = 1.15\times 10^{13}\;\text{atoms}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Radiometric Decay & Age',
          formulaTex: String.raw`\mathcal{A}_t = \lambda N_t, \qquad t = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(\dfrac{\mathcal{A}_0}{\mathcal{A}_t}\right)`,
          conditionNote: 'Match time units of t_1/2 and λ (convert to s^-1 for Becquerels!).',
        },
      ],
      commonMistakes: [
        'Plugging mass ratios of Pb-206 / U-238 directly into ln(1 + N_Pb/N_U) without converting grams to moles via 206 vs. 238 g/mol.',
      ],
    },
    {
      id: 'chem-25-3',
      chapterNumber: 25,
      sectionCode: '25.3',
      title: 'Nuclear Energetics: Mass Defect, Binding Energy per Nucleon, Fission, and Fusion',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-5', 'chem-25-1'],
      learningObjectives: [
        String.raw`Calculate **mass defect** $\Delta m = Z m_{\ce{^1H}} + N m_n - m_{\text{atom}}$ and **nuclear binding energy** $\Delta E = \Delta m c^2$ ($1\;\mathrm{u} = 931.494\;\mathrm{MeV}$).`,
        String.raw`Explain why **binding energy per nucleon** ($\mathrm{BE}/A$) peaks near $\ce{^{56}Fe}$ ($8.79\;\mathrm{MeV}$), making both **fission** of heavy nuclei ($A > 200$) and **fusion** of light nuclei ($A < 10$) massively exothermic.`,
        String.raw`Understand critical mass, neutron moderation/control rods in fission reactors, and magnetic/inertial confinement challenges in $\mathrm{D\text{–}T}$ fusion.`,
      ],
      overviewTex: String.raw`Assembling $Z$ protons and $N$ neutrons into a bound nucleus weighs measurably less than the sum of its separated nucleons (**mass defect** $\Delta m$). By Einstein's $E = mc^2$, this missing mass equals the **nuclear binding energy** holding the nucleus together, peaking near iron-$56$ and driving both heavy-element **fission** and stellar **fusion**.`,
      lectureBlocks: [
        {
          id: 'chem-25-3-binding-energy',
          heading: '1. Einstein Mass–Energy Equivalence & Binding Energy Curve',
          bodyTex: String.raw`Using neutral atomic mass $m({}^A_Z\mathrm{X})$ and hydrogen atom mass $m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$ (which automatically cancels electron masses cleanly!):
\begin{equation}
\Delta m = Z m(\ce{^1_1H}) + (A - Z) m_n - m(\ce{^A_Z X}), \qquad \mathrm{BE}\;(\mathrm{MeV}) = 931.494\,\Delta m\;(\mathrm{u}),
\end{equation}
where $m_n = 1.008665\;\mathrm{u}$ and $1\;\mathrm{MeV/nucleon} \approx 9.6485\times 10^{7}\;\mathrm{kJ\cdot mol^{-1}}$. Because moving inward toward the $\ce{^{56}Fe/^{62}Ni}$ peak increases $\mathrm{BE}/A$, splitting $\ce{^{235}U}$ (**fission**) releases $\sim 200\;\mathrm{MeV/event}$ while fusing deuterium + tritium (**fusion**) releases $17.6\;\mathrm{MeV}$ per $5$ nucleons ($\sim 3.5\times$ higher energy density per gram!).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-25-3-1',
          number: 'Example 25.3.1',
          title: 'Binding Energy per Nucleon of Helium-4 & D–T Fusion Energy Release',
          promptTex: String.raw`Given $m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$, $m_n = 1.008665\;\mathrm{u}$, $m(\ce{^2_1H}) = 2.014102\;\mathrm{u}$, $m(\ce{^3_1H}) = 3.016049\;\mathrm{u}$, and $m(\ce{^4_2He}) = 4.002603\;\mathrm{u}$ ($1\;\mathrm{u} = 931.494\;\mathrm{MeV}$): (a) compute the binding energy per nucleon of $\ce{^4_2He}$, and (b) calculate the energy released in $\mathrm{MeV}$ and $\mathrm{kJ\cdot mol^{-1}}$ for $\ce{^2_1H + ^3_1H -> ^4_2He + ^1_0n}$.`,
          stepsNote: String.raw`Remember to take $\Delta m = m_{\mathrm{reactants}} - m_{\mathrm{products}}$ for reaction energy release.`,
          solutionTex: String.raw`(a) Mass defect of $\ce{^4_2He}$ ($2\;\ce{^1H} + 2\;n$):
$$\Delta m = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377\;\mathrm{u}.$$
$$\mathrm{BE} = (0.030377)(931.494) = 28.30\;\mathrm{MeV} \implies \dfrac{\mathrm{BE}}{A} = \dfrac{28.30}{4} = 7.07\;\mathrm{MeV/nucleon}.$$
(b) Mass change in $\mathrm{D\text{–}T}$ fusion:
$$\Delta m_{\mathrm{rxn}} = (2.014102 + 3.016049) - (4.002603 + 1.008665) = +0.018883\;\mathrm{u}.$$
$$Q_{\mathrm{event}} = (0.018883)(931.494) = 17.59\;\mathrm{MeV}, \qquad Q_{\mathrm{molar}} = 1.697\times 10^9\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-25-3-1',
          number: '25.3',
          title: 'Comparing Chemical vs. Nuclear Energy Density',
          difficulty: 'Foundational',
          promptTex: String.raw`Burning $1.00\;\mathrm{mol}$ of $\ce{CH4}$ ($16.0\;\mathrm{g}$) releases $890\;\mathrm{kJ}$, whereas $\mathrm{D\text{–}T}$ fusion of $1.00\;\mathrm{mol}$ ($\sim 5.0\;\mathrm{g}$) releases $1.70\times 10^9\;\mathrm{kJ}$. Compute the energy-per-gram ratio of nuclear fusion vs. methane combustion.`,
          hintTex: String.raw`Divide both energies by their respective reactant molar masses ($16.0\;\mathrm{g}$ vs. $5.03\;\mathrm{g}$).`,
          solutionTex: String.raw`Fusion: $3.38\times 10^8\;\mathrm{kJ\cdot g^{-1}}$ vs. methane: $55.6\;\mathrm{kJ\cdot g^{-1}}$ $\implies \sim \mathbf{6.1\times 10^6}$ times higher energy per gram!`,
        },
      ],
      formulaSheet: [
        {
          name: 'Mass–Energy Conversion',
          formulaTex: String.raw`\Delta E = \Delta m\,c^2, \qquad 1\;\mathrm{u} \equiv 931.494\;\mathrm{MeV}`,
          conditionNote: 'Also ΔE (kJ/mol) = Δm (kg/mol) · c^2.',
        },
      ],
      commonMistakes: [
        'Using bare proton mass m_p instead of atomic H-1 mass when subtracting atomic nuclide mass, leaving Z electron masses uncancelled!',
      ],
    },
  ],
};

export default chapter;
