import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 23,
  title: 'The Transition Elements',
  subtitle: 'd-block electron configurations and lanthanide contraction, oxidation-state Frost/Latimer trends, first-row vs. 4d/5d transition-metal metallurgy, paramagnetism, and organometallic 18-electron / Dewar–Chatt–Duncanson bonding.',
  sections: [
    {
      id: 'chem-23-1',
      chapterNumber: 23,
      sectionCode: '23.1',
      title: 'Periodic Properties of Transition Metals, Lanthanide Contraction, and Oxidation States',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-9-1', 'chem-9-3', 'chem-9-4'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Inspect 3d/4d/5d electron configurations, atomic radii, and oxidation-state maxima.',
        },
      ],
      learningObjectives: [
        String.raw`Write neutral and cationic **$d$-block electron configurations** correctly (removing $ns$ electrons BEFORE $(n-1)d$ electrons: $\ce{Fe^{2+}} = [\mathrm{Ar}]3d^6$).`,
        String.raw`Explain why $4d$ and $5d$ metals ($\ce{Zr/Hf}$, $\ce{Nb/Ta}$, $\ce{Mo/W}$) share nearly identical atomic radii and unusually high densities via the **lanthanide contraction**.`,
        String.raw`Rationalize the rise and fall of maximum oxidation states across the $3d$ series ($\ce{Sc(+3) -> Mn(+7) -> Zn(+2)}$) and why high oxidation states are more stable in $4d/5d$ congeners ($\ce{MnO4^-}$ vs. $\ce{ReO4^-}$).`,
      ],
      overviewTex: String.raw`Because $(n-1)d$ and $ns$ subshells lie closely in energy across Groups $3\text{–}12$, **transition elements** exhibit multiple stable oxidation states, variable coordination numbers, colored compounds, and magnetic unpaired spins. Inserting $14$ poorly shielding $4f$ electrons before the $5d$ row pulls $5d$ orbitals tightly inward (**lanthanide contraction**), locking $\ce{Zr}$ and $\ce{Hf}$ to nearly identical sizes and stabilizing high oxidation states ($+6,+7,+8$) among heavy $4d/5d$ metals.`,
      lectureBlocks: [
        {
          id: 'chem-23-1-dblock-trends',
          heading: '1. d-Block Ionization Order, Lanthanide Contraction & Spin-Only Magnetism',
          bodyTex: String.raw`In ALL transition-metal cations, **$ns$ electrons leave first** because increasing positive nuclear charge drops $(n-1)d$ far below $ns$:
\begin{equation}
\ce{V}\;([\mathrm{Ar}]3d^3 4s^2) \xrightarrow{-2e^-} \ce{V^{2+}}\;([\mathrm{Ar}]3d^3), \qquad \ce{Cr}\;([\mathrm{Ar}]3d^5 4s^1) \xrightarrow{-3e^-} \ce{Cr^{3+}}\;([\mathrm{Ar}]3d^3).
\end{equation}
Measuring **paramagnetism** counts unpaired $d$ electrons $n$ directly via the spin-only magnetic moment (in Bohr magnetons $\mu_B$):
\begin{equation}
\mu_{\mathrm{so}} = \sqrt{n(n+2)}\;\mu_B.
\end{equation}
Notice across the $3d$ row, maximum oxidation state peaks at **Group 7 ($\ce{MnO4^-}, +7$)** when all $4s+3d$ electrons participate, then drops after $\ce{Fe}$ as $3d$ core-penetration traps electrons; conversely, larger $4d/5d$ radial extent stabilizes $\ce{RuO4}$ and $\ce{OsO4}$ ($+8$) cleanly.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-23-1-1',
          number: 'Example 23.1.1',
          title: '3d Cation Configurations, Spin-Only Moments & Zr/Hf Twin Behavior',
          promptTex: String.raw`(a) Write ground-state electron configurations and spin-only magnetic moments $\mu_{\mathrm{so}}$ for free gaseous $\ce{Ti^{3+}}$, $\ce{Mn^{2+}}$, and $\ce{Zn^{2+}}$. (b) Why are $\ce{Zr}$ ($160\;\mathrm{pm}$) and $\ce{Hf}$ ($159\;\mathrm{pm}$) almost indistinguishable in size and far harder to separate than $\ce{Ti}$ ($147\;\mathrm{pm}$) vs. $\ce{Zr}$?`,
          stepsNote: String.raw`Remove $4s$ electrons first, then count unpaired spins using Hund's rule across the five $3d$ orbitals.`,
          solutionTex: String.raw`(a)
- $\ce{Ti^{3+}}$ ($Z=22$, $22-3=19\;e^-$): $[\mathrm{Ar}]3d^1 \implies n=1 \implies \mu_{\mathrm{so}} = \sqrt{1(3)} = 1.73\;\mu_B$.
- $\ce{Mn^{2+}}$ ($Z=25$, $22\;e^-$): $[\mathrm{Ar}]3d^5 \implies n=5 \implies \mu_{\mathrm{so}} = \sqrt{5(7)} = 5.92\;\mu_B$.
- $\ce{Zn^{2+}}$ ($Z=30$, $28\;e^-$): $[\mathrm{Ar}]3d^{10} \implies n=0 \implies \mu_{\mathrm{so}} = 0$ (diamagnetic).

(b) Between $\ce{La}$ ($Z=57$) and $\ce{Hf}$ ($Z=72$), $14$ protons are added while electrons fill diffuse, poorly shielding $4f$ orbitals. The resulting jump in $Z_{\mathrm{eff}}$ (**lanthanide contraction**) cancels the expected $4d \to 5d$ shell expansion completely, making $\ce{Hf}$ nearly identical in radius to $\ce{Zr}$ and nearly twice as dense.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-23-1-1',
          number: '23.1',
          title: 'Oxidation State Trends in Permanganate vs. Perrhenate',
          difficulty: 'Foundational',
          promptTex: String.raw`Why is aqueous $\ce{MnO4^-}$ ($+7$) one of the strongest laboratory oxidants ($E^\circ = +1.51\;\mathrm{V}$), whereas $\ce{ReO4^-}$ ($+7$) is mild and resists reduction?`,
          hintTex: String.raw`Compare $3d$ vs. $5d$ valence energy and orbital overlap with $\ce{O}\;2p$.`,
          solutionTex: String.raw`Larger, higher-energy $5d$ orbitals on $\ce{Re}$ overlap strongly with oxygen and lose electrons readily, stabilizing the $+7$ state relative to $+2/+4$ compared with compact, electronegative $3d$ $\ce{Mn}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Spin-Only Magnetic Moment',
          formulaTex: String.raw`\mu_{\mathrm{so}} = \sqrt{n(n+2)}\;\mu_B`,
          conditionNote: 'n = number of unpaired electrons; works well for 3d complexes with quenched orbital angular momentum.',
        },
      ],
      commonMistakes: [
        'Writing Fe2+ as [Ar] 3d4 4s2 instead of [Ar] 3d6; 4s electrons ALWAYS ionize before 3d electrons.',
      ],
    },
    {
      id: 'chem-23-2',
      chapterNumber: 23,
      sectionCode: '23.2',
      title: 'First-Row Transition Elements, Metallurgy, and Latimer/Frost Redox Chemistry',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-19-1', 'chem-23-1'],
      learningObjectives: [
        String.raw`Outline **iron/steel metallurgy** (blast-furnace $\ce{CO}$ reduction of hematite $\ce{Fe2O3}$, limestone slagging) and **copper/chromium** refining.`,
        String.raw`Interpret **Frost diagrams** ($nE^\circ$ vs. oxidation state $N$): identify thermodynamically unstable states prone to **disproportionation** (peaks) vs. favored states (troughs) and strong oxidants (steep positive right slopes).`,
        String.raw`Write key redox reactions of $\ce{CrO4^{2-}}/\ce{Cr2O7^{2-}}$ (pH-dependent dimerization) and $\ce{MnO4^-}$ across acidic, neutral, and basic media.`,
      ],
      overviewTex: String.raw`Industrial extraction converts oxide and sulfide ores into pure metals using carbon/$\ce{CO}$ (**pyrometallurgy**), aqueous leaching (**hydrometallurgy**), or electrorefining. Once isolated, transition-metal aqueous chemistry is governed by rich redox cascades, captured compactly by **Frost diagrams** ($nE^\circ$ vs. oxidation state $N$), where any species sitting above the tie-line between its neighbors spontaneously disproportionates.`,
      lectureBlocks: [
        {
          id: 'chem-23-2-frost-cr-mn',
          heading: '1. Blast-Furnace Iron, Chromate/Dichromate & Frost Diagrams',
          bodyTex: String.raw`In the **blast furnace**, coke burns to $\ce{CO(g)}$, reducing iron ore cleanly:
\begin{equation}
\ce{Fe2O3(s) + 3 CO(g) -> 2 Fe(l) + 3 CO2(g)}, \qquad \ce{CaO(s) + SiO2(s) -> CaSiO3(l)\;(slag)}.
\end{equation}
In aqueous $\ce{Cr(VI)}$ chemistry, shifting $\mathrm{pH}$ reversibly interconverts yellow tetrahedral chromate and orange dimeric dichromate (NO oxidation-state change):
\begin{equation}
\ce{2 CrO4^{2-}(aq) + 2 H^+(aq) <=> Cr2O7^{2-}(aq) + H2O(l)}.
\end{equation}
On a **Frost diagram** ($nE^\circ$ in volts vs. oxidation state $N$), the **slope** between any two states equals their standard reduction potential $E^\circ = \dfrac{\Delta(nE^\circ)}{\Delta N}$: thus any convex upward peak ($\ce{MnO4^{2-}}$, $\ce{Cu^+}$) is unstable toward disproportionation into its lower-lying neighbors.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-23-2-1',
          number: 'Example 23.2.1',
          title: 'pH-Controlled Permanganate Reduction & Frost Slope Analysis',
          promptTex: String.raw`Write balanced half-reactions showing the three standard reduction products of $\ce{MnO4^-}$ ($+7$) in (a) strong acid ($\to \ce{Mn^{2+}}$), (b) neutral/weakly basic water ($\to \ce{MnO2(s)}$), and (c) strongly basic $\ce{OH^-}$ ($\to \ce{MnO4^{2-}}$), and evaluate $\ce{MnO4^{2-}}$ stability at $\mathrm{pH} = 0$ vs. $\mathrm{pH} = 14$.`,
          stepsNote: String.raw`Check electron counts ($5e^-,\;3e^-,\;1e^-$) and compare acid vs. base disproportionation.`,
          solutionTex: String.raw`- (a) Acidic: $\ce{MnO4^-(aq) + 8 H^+ + 5 e^- -> Mn^{2+}(aq) + 4 H2O}$ ($E^\circ = +1.51\;\mathrm{V}$).
- (b) Neutral/alkaline: $\ce{MnO4^-(aq) + 2 H2O + 3 e^- -> MnO2(s) + 4 OH^-}$ ($E^\circ = +0.59\;\mathrm{V}$).
- (c) Strongly basic: $\ce{MnO4^-(aq) + e^- -> MnO4^{2-}(aq)}$ ($E^\circ = +0.56\;\mathrm{V}$).

Green manganate ($\ce{MnO4^{2-}}$, $+6$) is stable ONLY in strongly basic solution; upon acidification ($\ce{H^+}$ added), it sits at a sharp Frost peak and rapidly **disproportionates** into purple $\ce{MnO4^-}$ ($+7$) and brown $\ce{MnO2(s)}$ ($+4$):
$$\ce{3 MnO4^{2-}(aq) + 4 H^+(aq) -> 2 MnO4^-(aq) + MnO2(s) + 2 H2O(l)}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-23-2-1',
          number: '23.2',
          title: 'Dichromate Titration Stoichiometry',
          difficulty: 'Foundational',
          promptTex: String.raw`How many moles of $\ce{Fe^{2+}}$ are oxidized to $\ce{Fe^{3+}}$ by $1.00\;\mathrm{mol}$ of $\ce{Cr2O7^{2-}}$ in acidic solution (forming $\ce{Cr^{3+}}$)?`,
          hintTex: String.raw`Each $\ce{Cr(+6) -> Cr(+3)}$ takes $3\;e^-$, and $\ce{Cr2O7^{2-}}$ contains two $\ce{Cr}$ atoms.`,
          solutionTex: String.raw`$\ce{Cr2O7^{2-} + 6 Fe^{2+} + 14 H^+ -> 2 Cr^{3+} + 6 Fe^{3+} + 7 H2O}$, so **$6.00\;\mathrm{mol}\;\ce{Fe^{2+}}$** are oxidized.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Frost Diagram Slope Identity',
          formulaTex: String.raw`E^\circ(N_2 \to N_1) = \dfrac{(nE^\circ)_2 - (nE^\circ)_1}{N_2 - N_1}`,
          conditionNote: 'Convex peak above neighbor chord => spontaneous disproportionation.',
        },
      ],
      commonMistakes: [
        'Treating CrO4^2- <-> Cr2O7^2- interconversion as a redox reaction; both species hold Cr strictly in the +6 oxidation state.',
      ],
    },
    {
      id: 'chem-23-3',
      chapterNumber: 23,
      sectionCode: '23.3',
      title: 'Transition-Metal Catalysis and Organometallic Bonding: 18-Electron Rule & Backbonding',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-11-4', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'dewar-chatt-duncanson',
          label: 'Dewar–Chatt–Duncanson (η2-Alkene) Model',
          context: 'Visualize π→dσ donation and dπ→π* alkene backbonding lengthening the C=C bond.',
        },
      ],
      mathConnections: [
        {
          sectionId: '3-4',
          sectionCode: '3.4',
          label: 'Two-State Orbital Diagonalization',
          context: 'Model synergistic ligand-to-metal σ-donation and metal-to-ligand π*-backbonding.',
        },
      ],
      learningObjectives: [
        String.raw`Apply the **18-electron rule** to predict stable organometallic carbonyl/alkene complexes ($\ce{Ni(CO)4}$, $\ce{Fe(CO)5}$, $\ce{Cr(CO)6}$, ferrocene $\ce{Fe(\eta^5-C5H5)2}$).`,
        String.raw`Explain **Dewar–Chatt–Duncanson** $\pi$-acceptor backbonding ($M\;d_\pi \to \pi^*_{\ce{CO}}\text{ or }\pi^*_{\ce{C=C}}$) from $\mathrm{IR}$ stretching shifts $\nu(\ce{CO})$ and $\ce{C=C}$ bond lengthening.`,
        String.raw`Trace key steps of homogeneous catalytic cycles (**oxidative addition**, **migratory insertion**, **reductive elimination**).`,
      ],
      overviewTex: String.raw`Transition metals dominate industrial and biological catalysis (Haber $\ce{Fe}$, Wilkinson's $\ce{Rh}$, Ziegler–Natta $\ce{Ti}$, nitrogenase $\ce{FeMo}$) because accessible $d$ orbitals allow reversible redox shuttling and **synergistic $\sigma$-donation / $\pi$-backbonding**. Filling all nine valence orbitals ($1s + 3p + 5d$) gives the **18-electron rule**, the $d$-block counterpart to the main-group octet rule.`,
      lectureBlocks: [
        {
          id: 'chem-23-3-18e-dcd',
          heading: '1. 18-Electron Counting & Dewar–Chatt–Duncanson Synergism',
          bodyTex: String.raw`Using the neutral-ligand electron counting convention:
\begin{equation}
N_{e^-} = \text{Metal valence }e^- + \sum (\text{neutral ligand electrons}) - q_{\mathrm{charge}}.
\end{equation}
- $\ce{CO}, \ce{PR3}, \eta^2\text{-}\ce{C2H4}$ donate **$2\;e^-$**; neutral $\ce{X}$ ($\ce{H, Cl, CH3}$) donates **$1\;e^-$**; $\eta^5\text{-}\ce{C5H5}$ ($\mathrm{Cp}$) donates **$5\;e^-$** (or $6\;e^-$ as $\mathrm{Cp}^-$ to $\ce{M^{n+}}$).

In **Dewar–Chatt–Duncanson (DCD)** bonding of $\ce{CO}$ or $\eta^2$-alkenes:
1. Ligand $\sigma/\pi$ $\mathrm{HOMO}$ donates electron density into an empty metal $d_\sigma$ orbital.
2. Electron-rich metal $d_\pi$ orbitals **backbond** into the ligand's empty $\pi^*$ antibonding orbital, strengthening $\ce{M-C}$ while **weakening** $\ce{C#O}$ or $\ce{C=C}$ (lowering $\nu_{\mathrm{CO}}$ in $\mathrm{IR}$ spectra.).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-23-3-1',
          number: 'Example 23.3.1',
          title: '18-Electron Rule & Isoelectronic Metal Carbonyl ν(CO) Trend',
          promptTex: String.raw`(a) Verify the valence electron count of $\ce{Cr(CO)6}$, $\ce{Fe(\eta^5-C5H5)2}$ (ferrocene), and Zeise's salt anion $[\ce{PtCl3(\eta^2-C2H4)}]^-$. (b) Rank the $\mathrm{IR}$ stretching frequency $\nu(\ce{CO})$ in the isoelectronic $18e^-$ series $[\ce{V(CO)6}]^-$, $\ce{Cr(CO)6}$, and $[\ce{Mn(CO)6}]^+$.`,
          stepsNote: String.raw`More negatively charged metals push more $d_\pi \to \pi^*(\ce{CO})$ backbonding, weakening $\ce{C-O}$ and lowering $\nu(\ce{CO})$.`,
          solutionTex: String.raw`(a)
- $\ce{Cr(CO)6}$: $6\;(\ce{Cr}) + 6(2) = 18\;e^-$.
- $\ce{Fe(\eta^5-C5H5)2}$: $8\;(\ce{Fe}) + 2(5) = 18\;e^-$.
- $[\ce{PtCl3(\eta^2-C2H4)}]^-$: $10\;(\ce{Pt}) + 3(1) + 1(2) + 1\;(\text{charge}) = 16\;e^-$ (classic square-planar $d^8$ $\ce{Pt(II)}$ $16e^-$ complex.).

(b) Negative charge on $[\ce{V(CO)6}]^-$ maximizes $d_\pi \to \pi^*(\ce{CO})$ backdonation, populating antibonding $\pi^*(\ce{CO})$ most strongly; positive $[\ce{Mn(CO)6}]^+$ backbonds least:
$$\nu(\ce{CO}):\quad [\ce{V(CO)6}]^-\;(1858\;\mathrm{cm^{-1}}) < \ce{Cr(CO)6}\;(2000\;\mathrm{cm^{-1}}) < [\ce{Mn(CO)6}]^+\;(2090\;\mathrm{cm^{-1}}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-23-3-1',
          number: '23.3',
          title: 'Predicting Metal–Metal Bond in Mn2(CO)10',
          difficulty: 'Foundational',
          promptTex: String.raw`Explain via the $18$-electron rule why $\ce{Mn(CO)5}$ dimerizes spontaneously into $\ce{Mn2(CO)10}$ with a single $\ce{Mn-Mn}$ bond.`,
          hintTex: String.raw`Count electrons on one $\ce{Mn(CO)5}$ fragment ($7 + 5\times 2$).`,
          solutionTex: String.raw`$\ce{Mn(CO)5}$ has $7 + 10 = 17\;e^-$; forming one $2\mathrm{c\text{–}2e}$ $\ce{Mn-Mn}$ single bond supplies the $18$th electron to both $\ce{Mn}$ centers.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Neutral-Counting 18-Electron Sum',
          formulaTex: String.raw`N_e = N_{\mathrm{val}}(M) + \sum N_{\mathrm{neutral}}(L) - q`,
          conditionNote: 'Square-planar d^8 metals (Rh(I), Ir(I), Pd(II), Pt(II), Au(III)) preferentially stabilize 16 e−.',
        },
      ],
      commonMistakes: [
        'Double-counting negative charges when mixing ionic ligand counting with neutral metal valence counts.',
      ],
    },
  ],
};

export default chapter;
