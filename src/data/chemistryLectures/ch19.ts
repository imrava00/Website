import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 19,
  title: 'Electrochemistry',
  subtitle: 'Galvanic cells and standard reduction potentials E°, thermodynamic coupling ΔG° = −nFE° and Latimer additivity, Nernst concentration cells and Pourbaix E–pH maps, and Faraday electrolysis with cyclic voltammetry.',
  sections: [
    {
      id: 'chem-19-1',
      chapterNumber: 19,
      sectionCode: '19.1',
      title: 'Galvanic Cells, Standard Electrode Potentials (E°), and ΔG° = −nFE°',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-5-3', 'chem-13-3'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Nernst Potentiometer',
          context: 'Assemble half-cells with a salt bridge to inspect anode/cathode ion migration and cell voltage.',
        },
      ],
      mathConnections: [
        {
          sectionId: '7-3',
          sectionCode: '7.3',
          label: 'Scalar Electrostatic Potentials',
          context: 'Connect electromotive force E_cell to reversible electrical work per unit charge.',
        },
      ],
      learningObjectives: [
        String.raw`Diagram **galvanic (voltaic) cells** using IUPAC line notation ($\text{Anode}\;|\;\text{anode ions}\;||\;\text{cathode ions}\;|\;\text{Cathode}$), tracking electron flow ($e^-$ external wire) and salt-bridge ion migration.`,
        String.raw`Compute $E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$ relative to the Standard Hydrogen Electrode ($\mathrm{SHE} \equiv 0.000\;\mathrm{V}$).`,
        String.raw`Couple intensive $E^\circ$ to extensive $\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}}$, combining non-adjacent half-reactions via **Latimer $\Delta G^\circ$ additivity** ($E^\circ_{\mathrm{net}} = \dfrac{\sum n_i E_i^\circ}{\sum n_i}$).`,
      ],
      overviewTex: String.raw`A **galvanic cell** spatially separates spontaneous redox half-reactions into an oxidation **anode** and a reduction **cathode** bridged by an external wire and an ion-conducting **salt bridge**. Because electrode potential $E^\circ$ is an **intensive** energy-per-charge ratio ($\mathrm{J\cdot C^{-1} = V}$), scaling a half-reaction NEVER multiplies $E^\circ$, and adding two half-reactions sharing the same element requires weighting potentials by electron count $n_i$ through $\Delta G^\circ = -nFE^\circ$.`,
      lectureBlocks: [
        {
          id: 'chem-19-1-galvanic-latimer',
          heading: '1. Standard Potentials, ΔG° Coupling & Latimer Additivity',
          bodyTex: String.raw`Using Faraday's constant $F = 96485\;\mathrm{C\cdot mol^{-1}}$:
\begin{equation}
E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{red,cathode}} - E^\circ_{\mathrm{red,anode}}, \qquad \Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}} = -RT\ln K.
\end{equation}
When two sequential reduction steps of the same element ($n_1$ electrons at $E_1^\circ$, then $n_2$ electrons at $E_2^\circ$) combine into a net $(n_1+n_2)$-electron reduction, **free energies add** ($\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ$), giving:
\begin{equation}
E_3^\circ = \dfrac{n_1 E_1^\circ + n_2 E_2^\circ}{n_1 + n_2}.
\end{equation}
Never simply average or add half-cell reduction potentials unless $n_1 = n_2$ (and in a full balanced redox cell, electrons cancel!).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-19-1-1',
          number: 'Example 19.1.1',
          title: 'Daniell Cell E°, K_eq, and Latimer Reduction Potential of Fe3+/Fe',
          promptTex: String.raw`(a) For $\ce{Zn(s) | Zn^{2+}(1 M) || Cu^{2+}(1 M) | Cu(s)}$, given $E^\circ(\ce{Cu^{2+}/Cu}) = +0.340\;\mathrm{V}$ and $E^\circ(\ce{Zn^{2+}/Zn}) = -0.763\;\mathrm{V}$, compute $E^\circ_{\mathrm{cell}}$, $\Delta_{\mathrm{r}} G^\circ$, and $K$ at $298.15\;\mathrm{K}$. (b) Given $E^\circ(\ce{Fe^{3+}/Fe^{2+}}) = +0.771\;\mathrm{V}$ and $E^\circ(\ce{Fe^{2+}/Fe}) = -0.447\;\mathrm{V}$, find $E^\circ(\ce{Fe^{3+}/Fe})$.`,
          stepsNote: String.raw`In (b), weight each $E^\circ$ by its electron count $n_1=1$ and $n_2=2$.`,
          solutionTex: String.raw`(a) $E^\circ_{\mathrm{cell}} = +0.340 - (-0.763) = +1.103\;\mathrm{V}$ ($n=2$).
$$\Delta_{\mathrm{r}} G^\circ = -(2)(96485)(1.103) = -212.8\;\mathrm{kJ\cdot mol^{-1}}.$$
$$K = \exp\!\left(\dfrac{2(96485)(1.103)}{8.3145 \times 298.15}\right) = e^{85.86} = 1.9\times 10^{37}.$$
(b) Adding $\ce{Fe^{3+} + e^- -> Fe^{2+}}$ ($n_1=1$) and $\ce{Fe^{2+} + 2e^- -> Fe}$ ($n_2=2$):
$$E^\circ(\ce{Fe^{3+}/Fe}) = \dfrac{1(+0.771) + 2(-0.447)}{1 + 2} = \dfrac{-0.123}{3} = -0.041\;\mathrm{V}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-19-1-1',
          number: '19.1',
          title: 'Disproportionation Check via Latimer Potentials',
          difficulty: 'Standard',
          promptTex: String.raw`Given $\ce{Cu^{2+} ->[+0.153\;\mathrm{V}] Cu^+ ->[+0.521\;\mathrm{V}] Cu}$, compute $E^\circ$ for disproportionation $\ce{2 Cu^+(aq) -> Cu^{2+}(aq) + Cu(s)}$ and state whether $\ce{Cu^+(aq)}$ is thermodynamically stable in water.`,
          hintTex: String.raw`Couple reduction $\ce{Cu^+ + e^- -> Cu}$ ($+0.521\;\mathrm{V}$) with oxidation $\ce{Cu^+ -> Cu^{2+} + e^-}$ ($-0.153\;\mathrm{V}$).`,
          solutionTex: String.raw`$E^\circ_{\mathrm{disp}} = +0.521 - 0.153 = +0.368\;\mathrm{V} > 0 \implies \ce{Cu^+(aq)}$ **disproportionates spontaneously** into $\ce{Cu^{2+}}$ and $\ce{Cu(s)}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Electrochemical Free Energy & Equilibrium',
          formulaTex: String.raw`\Delta_{\mathrm{r}} G^\circ = -nFE^\circ_{\mathrm{cell}} = -RT\ln K, \qquad E_3^\circ = \dfrac{n_1 E_1^\circ + n_2 E_2^\circ}{n_1 + n_2}`,
          conditionNote: 'F = 96485 C/mol; never multiply E° when balancing a cell.',
        },
      ],
      commonMistakes: [
        'Multiplying E° by stoichiometric coefficients when combining two half-reactions into a full cell.',
        'Simply adding E1° + E2° for two consecutive reductions instead of using ΔG° weighting (n1 E1° + n2 E2°)/(n1 + n2).',
      ],
    },
    {
      id: 'chem-19-2',
      chapterNumber: 19,
      sectionCode: '19.2',
      title: 'The Nernst Equation, Concentration Cells, and Pourbaix E–pH Diagrams',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-13-3', 'chem-19-1'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Nernst Potentiometer',
          context: 'Vary ion concentrations and observe real-time Nernst voltage shifts.',
        },
        {
          pageId: 'pourbaix-diagram',
          label: 'Pourbaix Diagrams & 3D Stability Landscape',
          context: 'Explore E_SHE–pH corrosion, immunity, and passivation regions for Fe, Cu, and Al.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Gibbs–Nernst Differentials',
          context: 'Derive the Nernst equation from ΔG = ΔG° + RT ln Q and linear Pourbaix E(pH) slopes.',
        },
      ],
      learningObjectives: [
        String.raw`Apply the **Nernst equation** $E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{RT}{nF}\ln Q = E^\circ_{\mathrm{cell}} - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q$ ($298.15\;\mathrm{K}$) to non-standard concentrations and **concentration cells**.`,
        String.raw`Measure $K_{\mathrm{sp}}$ or unknown $\mathrm{pH}$ potentiometrically from cell voltages.`,
        String.raw`Read **Pourbaix ($E_{\mathrm{SHE}}\text{–}\mathrm{pH}$) diagrams**: vertical pH-only boundaries, horizontal redox-only boundaries, and sloped $E = E^\circ - \dfrac{0.05916\,m}{n}\mathrm{pH}$ lines alongside water's stability window.`,
      ],
      overviewTex: String.raw`Dividing $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ by $-nF$ produces the **Nernst equation**, turning any galvanic cell into a sensitive chemical probe of ion activity, $K_{\mathrm{sp}}$, and $\mathrm{pH}$ (the glass $\mathrm{pH}$ meter!). Plotting Nernst boundaries involving $\ce{H^+}$ on an $E_{\mathrm{SHE}}\text{–}\mathrm{pH}$ **Pourbaix diagram** maps metal **corrosion**, **passivation**, and **immunity** across aqueous environments.`,
      lectureBlocks: [
        {
          id: 'chem-19-2-nernst-pourbaix',
          heading: '1. Nernst Equation, Concentration Cells & Pourbaix Slopes',
          bodyTex: String.raw`At $298.15\;\mathrm{K}$, $\dfrac{RT\ln 10}{F} = 0.05916\;\mathrm{V}$, giving:
\begin{equation}
E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q.
\end{equation}
Even with identical electrodes ($E^\circ_{\mathrm{cell}} = 0$), differing ion concentrations create a **concentration cell** with $E_{\mathrm{cell}} = \dfrac{0.05916}{n}\log_{10}\!\left(\dfrac{C_{\mathrm{cathode}}}{C_{\mathrm{anode}}}\right) > 0$.

For any half-reaction consuming $m\;\ce{H^+}$ and $n\;e^-$ ($\ce{Ox + m H^+ + n e^- <=> Red}$), the Pourbaix boundary slope at $25^\circ\mathrm{C}$ is:
\begin{equation}
\dfrac{dE}{d(\mathrm{pH})} = -\left(\dfrac{m}{n}\right)0.05916\;\mathrm{V/pH}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-19-2-1',
          number: 'Example 19.2.1',
          title: 'Nernst Cell Potential & Measuring AgCl K_sp Potentiometrically',
          promptTex: String.raw`A silver concentration cell $\ce{Ag(s) | Ag^+(aq, sat. AgCl) || Ag^+(0.100 M) | Ag(s)}$ measures $E_{\mathrm{cell}} = +0.230\;\mathrm{V}$ at $298.15\;\mathrm{K}$. Determine $[\ce{Ag^+}]$ in the saturated $\ce{AgCl}$ anode compartment and extract $K_{\mathrm{sp}}(\ce{AgCl})$.`,
          stepsNote: String.raw`Because $E^\circ_{\mathrm{cell}} = 0$ and $n = 1$, $E_{\mathrm{cell}} = -0.05916\log_{10}\!\left(\dfrac{[\ce{Ag^+}]_{\mathrm{sat}}}{0.100}\right)$.`,
          solutionTex: String.raw`Solving for $[\ce{Ag^+}]_{\mathrm{sat}}$:
$$\log_{10}\!\left(\dfrac{[\ce{Ag^+}]_{\mathrm{sat}}}{0.100}\right) = -\dfrac{0.230}{0.05916} = -3.888 \implies [\ce{Ag^+}]_{\mathrm{sat}} = 0.100 \times 10^{-3.888} = 1.29\times 10^{-5}\;\mathrm{M}.$$
In pure saturated $\ce{AgCl(aq)}$, $[\ce{Cl^-}] = [\ce{Ag^+}] = 1.29\times 10^{-5}\;\mathrm{M}$, giving:
$$K_{\mathrm{sp}}(\ce{AgCl}) = (1.29\times 10^{-5})^2 = 1.7\times 10^{-10}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-19-2-1',
          number: '19.2',
          title: 'Pourbaix Slope of Permanganate Reduction',
          difficulty: 'Foundational',
          promptTex: String.raw`For $\ce{MnO4^-(aq) + 8 H^+(aq) + 5 e^- -> Mn^{2+}(aq) + 4 H2O(l)}$ ($E^\circ = +1.507\;\mathrm{V}$), compute the Pourbaix boundary slope $\dfrac{dE}{d(\mathrm{pH})}$ at $298\;\mathrm{K}$ and the formal potential at $\mathrm{pH} = 3.00$ when $[\ce{MnO4^-}] = [\ce{Mn^{2+}}]$.`,
          hintTex: String.raw`Here $m = 8\;\ce{H^+}$ and $n = 5\;e^-$.`,
          solutionTex: String.raw`Slope $= -\dfrac{8}{5}(0.05916) = -0.0947\;\mathrm{V/pH}$; at $\mathrm{pH}=3.00$, $E = 1.507 - 0.0947(3.00) = +1.223\;\mathrm{V}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Nernst Equation (298.15 K)',
          formulaTex: String.raw`E = E^\circ - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q`,
          conditionNote: 'Uses base-10 log with 0.05916 V at 25 °C (otherwise (RT/nF) ln Q).',
        },
      ],
      commonMistakes: [
        'Inverting Q (reactants over products) in the Nernst equation; raising Q ALWAYS lowers E.',
        'Confusing natural log (ln) with base-10 log (log10) when using 0.05916 V.',
      ],
    },
    {
      id: 'chem-19-3',
      chapterNumber: 19,
      sectionCode: '19.3',
      title: 'Electrolysis, Faraday’s Laws, Batteries, Corrosion, and Cyclic Voltammetry',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-19-2'],
      toolConnections: [
        {
          pageId: 'electrolysis-lab',
          label: 'Electrolysis & Faraday Apparatus',
          context: 'Quantify metal electroplating mass and gas volumes using Q = It and Faraday’s constant.',
        },
        {
          pageId: 'cyclic-voltammetry',
          label: '3-Electrode Potentiostat & Cyclic Voltammetry',
          context: 'Sweep potential to measure ΔE_p, Randles–Ševčík scan-rate scaling, and electron-transfer kinetics.',
        },
      ],
      mathConnections: [
        {
          sectionId: '14-4',
          sectionCode: '14.4',
          label: 'Diffusion Green’s Functions',
          context: 'Derive Cottrell t^(-1/2) and Randles–Ševčík v^(1/2) diffusion peaks from Fick’s second law.',
        },
      ],
      learningObjectives: [
        String.raw`Apply **Faraday's laws of electrolysis** ($Q = I t$, $n_{e^-} = \dfrac{Q}{F}$, $m = \dfrac{I t M}{n F}$) to electroplating, $\ce{Cl2/NaOH}$ production, and gas generation.`,
        String.raw`Predict aqueous electrolysis products at inert electrodes considering **overpotential** ($\ce{O2}$ vs. $\ce{Cl2}$ evolution in brine).`,
        String.raw`Understand rechargeable batteries ($\mathrm{Li}$-ion, lead-acid), cathodic corrosion protection, and reversible **cyclic voltammetry** ($\Delta E_p = \dfrac{59\;\mathrm{mV}}{n}$, $i_p \propto \nu^{1/2}$).`,
      ],
      overviewTex: String.raw`Driving an external DC voltage exceeding $-E_{\mathrm{cell}}$ runs nonspontaneous redox chemistry in reverse (**electrolysis**), converting electrical charge $Q = It$ quantitatively into plated metals, chlorine, hydrogen, or aluminum via **Faraday's law**. Modern electroanalytical chemistry sweeps this applied voltage triangularly in **cyclic voltammetry (CV)** to diagnose reversible peak splitting $\Delta E_p = \dfrac{59\;\mathrm{mV}}{n}$ and diffusion coefficients.`,
      lectureBlocks: [
        {
          id: 'chem-19-3-faraday-cv',
          heading: '1. Faraday Electrolysis Stoichiometry & Randles–Ševčík CV',
          bodyTex: String.raw`Passing constant current $I$ (amperes $= \mathrm{C\cdot s^{-1}}$) for time $t$ (seconds) transfers $n_{e^-} = \dfrac{It}{F}$ moles of electrons, plating mass:
\begin{equation}
m = \dfrac{I t M}{n F},
\end{equation}
where $n$ is the electrons transferred per formula unit of molar mass $M$.

In a reversible diffusion-controlled **cyclic voltammogram** at $25^\circ\mathrm{C}$ (scan rate $\nu$, $\mathrm{V\cdot s^{-1}}$):
\begin{equation}
\Delta E_p = E_{pa} - E_{pc} = \dfrac{59\;\mathrm{mV}}{n}, \qquad i_p = (2.69\times 10^5)\,n^{3/2} A D^{1/2} C \nu^{1/2}.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-19-3-1',
          number: 'Example 19.3.1',
          title: 'Copper Electrorefining & Hydrogen Gas Volume via Faraday’s Law',
          promptTex: String.raw`A steady current of $I = 4.50\;\mathrm{A}$ flows for $40.0\;\mathrm{min}$ through an electrolytic cell containing aqueous $\ce{CuSO4}$ ($M_{\ce{Cu}} = 63.55\;\mathrm{g\cdot mol^{-1}}$) at the cathode and evolving $\ce{O2(g)}$ at an inert anode. Calculate (a) the mass of $\ce{Cu}$ plated and (b) the volume of dry $\ce{O2(g)}$ collected at $25^\circ\mathrm{C}$ and $1.00\;\mathrm{atm}$.`,
          stepsNote: String.raw`Cathode: $\ce{Cu^{2+} + 2e^- -> Cu}$ ($n=2$). Anode: $\ce{2 H2O -> O2 + 4H^+ + 4e^-}$ ($n=4$ per $\ce{O2}$).`,
          solutionTex: String.raw`Total charge passed ($t = 40.0\times 60 = 2400\;\mathrm{s}$):
$$Q = It = (4.50\;\mathrm{A})(2400\;\mathrm{s}) = 1.080\times 10^4\;\mathrm{C} \implies n_{e^-} = \dfrac{1.080\times 10^4}{96485} = 0.1119\;\mathrm{mol}\;e^-.$$
(a) Copper deposited ($2\;e^-$ per $\ce{Cu}$):
$$n_{\ce{Cu}} = \dfrac{0.1119}{2} = 0.05597\;\mathrm{mol} \implies m_{\ce{Cu}} = (0.05597)(63.55) = 3.56\;\mathrm{g}.$$
(b) Oxygen gas ($4\;e^-$ per $\ce{O2}$):
$$n_{\ce{O2}} = \dfrac{0.1119}{4} = 0.02798\;\mathrm{mol} \implies V_{\ce{O2}} = \dfrac{n_{\ce{O2}}RT}{P} = \dfrac{(0.02798)(0.082057)(298.15)}{1.00} = 0.685\;\mathrm{L}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-19-3-1',
          number: '19.3',
          title: 'CV Electron Count & Scan-Rate Scaling',
          difficulty: 'Foundational',
          promptTex: String.raw`A reversible cyclic voltammogram shows anodic and cathodic peak separation $\Delta E_p = 29.5\;\mathrm{mV}$ at $25^\circ\mathrm{C}$ and $i_p = 18.0\;\mu\mathrm{A}$ at $\nu = 25\;\mathrm{mV\cdot s^{-1}}$. Determine $n$ and predict $i_p$ at $\nu = 100\;\mathrm{mV\cdot s^{-1}}$.`,
          hintTex: String.raw`Use $\Delta E_p = \dfrac{59\;\mathrm{mV}}{n}$ and $i_p \propto \nu^{1/2}$.`,
          solutionTex: String.raw`$n = \dfrac{59}{29.5} = 2$ electrons; quadrupling scan rate doubles $\nu^{1/2}$, giving $i_p = 18.0\times \sqrt{4} = 36.0\;\mu\mathrm{A}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Faraday Electrolysis Mass',
          formulaTex: String.raw`m = \dfrac{I t M}{n F}`,
          conditionNote: 'Convert t to seconds and verify n electrons per mole of product.',
        },
        {
          name: 'Randles–Ševčík Reversible CV',
          formulaTex: String.raw`\Delta E_p = \dfrac{59\;\mathrm{mV}}{n}, \qquad i_p \propto \nu^{1/2}`,
          conditionNote: 'Holds at 25 °C for fast reversible electron transfer under planar diffusion.',
        },
      ],
      commonMistakes: [
        'Leaving electrolysis time t in minutes or hours instead of converting to seconds.',
        'Using n = 2 instead of n = 4 when computing O2 moles evolved from water oxidation.',
      ],
    },
  ],
};

export default chapter;
