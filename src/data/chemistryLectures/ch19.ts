import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 19,
  title: 'Electrochemistry',
  subtitle: String.raw`Galvanic cells, standard reduction potentials ($E^\circ$), $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ$, and Latimer/Frost diagrams; the Nernst equation, concentration cells, ion-selective electrodes, and redox titrations; Faraday electrolysis, overpotential, and industrial electrosynthesis; Pourbaix ($E_{\mathrm{SHE}}$ vs. $\mathrm{pH}$) maps and corrosion engineering; batteries and fuel cells; and Butler-Volmer kinetics with cyclic voltammetry.`,
  sections: [
    {
      id: 'chem-19-1',
      chapterNumber: 19,
      sectionCode: '19.1',
      title: String.raw`Galvanic Cells, Standard Electrode Potentials ($E^\circ$), $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ$, and Latimer/Frost Diagrams`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-5-3', 'chem-13-4'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Nernst Potentiometer',
          context: String.raw`Assemble half-cells with a salt bridge to inspect anode/cathode ion migration and standard cell voltage $E^\circ_{\mathrm{cell}}$.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '7-3',
          sectionCode: '7.3',
          label: 'Scalar Electrostatic Potentials',
          context: String.raw`Connect electromotive force $E_{\mathrm{cell}}$ to reversible electrical work per unit charge ($w_{e,\max} = -nFE_{\mathrm{cell}}$).`,
        },
      ],
      learningObjectives: [
        String.raw`Diagram **galvanic (voltaic) cells** using IUPAC line notation ($\text{Anode}\;|\;\text{anode solution}\;||\;\text{cathode solution}\;|\;\text{Cathode}$), tracking external electron flow, salt-bridge ion migration, and reference electrodes ($\mathrm{SHE}$, $\mathrm{SCE}$, $\ce{Ag/AgCl}$).`,
        String.raw`Couple intensive $E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$ to extensive thermodynamic functions $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ_{\mathrm{cell}} = -RT\ln K$ and extract $\Delta_{\mathrm{r}} S^\circ$ and $\Delta_{\mathrm{r}} H^\circ$ from the temperature coefficient $\left(\dfrac{\partial E^\circ}{\partial T}\right)_P$.`,
        String.raw`Combine non-adjacent oxidation states via **Latimer $\Delta G^\circ$ additivity** ($E_{\mathrm{net}}^\circ = \dfrac{\sum n_i E_i^\circ}{\sum n_i}$) and diagnose **disproportionation** vs. **comproportionation** using Latimer and **Frost-Ebsworth** diagrams.`,
      ],
      overviewTex: String.raw`A **galvanic cell** spatially separates a spontaneous redox reaction into an oxidation **anode** and a reduction **cathode** linked by an external circuit and an ion-conducting **salt bridge**, converting chemical free energy directly into electrical work ($\Delta_{\mathrm{r}} G^\circ = -nFE^\circ_{\mathrm{cell}}$). Because electrode potential $E^\circ$ is an **intensive** energy-per-charge ratio ($\mathrm{J\cdot C^{-1} = V}$), scaling a half-reaction never multiplies $E^\circ$, and combining consecutive oxidation states of an element requires electron-weighted free-energy additivity (**Latimer** and **Frost** diagrams).`,
      lectureBlocks: [
        {
          id: 'chem-19-1-b1',
          heading: String.raw`1. Galvanic Cell Architecture, IUPAC Line Notation, and Reference Electrodes`,
          bodyTex: String.raw`In any electrochemical cell, **oxidation always occurs at the anode** and **reduction always occurs at the cathode**. In a spontaneous **galvanic (voltaic) cell**:
- Electrons flow spontaneously from the **negative anode** through the external wire to the **positive cathode**.
- To preserve macroscopic electroneutrality in both half-cells, the **salt bridge** (packed with an inert electrolyte such as $\ce{KCl}$ or $\ce{KNO3}$ whose ions share comparable mobilities) delivers **anions toward the anode** and **cations toward the cathode**.
- **IUPAC Line Notation** places the anode on the left and the cathode on the right, using a single vertical bar ($|$) for a phase boundary, a comma ($,$) for species in the same phase, and a double vertical bar ($||$) for the salt bridge (an inert conductor like $\ce{Pt(s)}$ is added whenever a half-cell lacks a solid metal electrode):
$$\ce{Zn(s) | Zn^{2+}(1\;M) || Cu^{2+}(1\;M) | Cu(s)}$$

Because only **potential differences** can be measured, all half-cell potentials are anchored against the **Standard Hydrogen Electrode ($\mathrm{SHE}$)**, defined identically as $0.000\;\mathrm{V}$ at all temperatures:
$$\ce{2 H+(aq, a = 1) + 2 e- <=> H2(g, 1\;bar)}, \qquad E^\circ_{\mathrm{SHE}} \equiv 0.000\;\mathrm{V}$$
In laboratory practice, rugged secondary reference electrodes replace fragile $\ce{H2}$ gas tubes: the **silver-silver chloride electrode** ($\ce{Ag|AgCl(s)|KCl(\text{sat})}$, $E = +0.197\;\mathrm{V}$ vs. $\mathrm{SHE}$ at $25^\circ\mathrm{C}$) and the **saturated calomel electrode ($\mathrm{SCE}$)** ($\ce{Hg|Hg2Cl2(s)|KCl(\text{sat})}$, $E = +0.241\;\mathrm{V}$ vs. $\mathrm{SHE}$). Converting between scales uses $E_{\mathrm{vs.\;ref}} = E_{\mathrm{vs.\;SHE}} - E_{\mathrm{ref}}$.`,
        },
        {
          id: 'chem-19-1-b2',
          heading: String.raw`2. Standard Reduction Potentials, $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ$, and Temperature Coefficients`,
          bodyTex: String.raw`Every standard half-cell potential is tabulated as a **reduction** potential $E^\circ_{\mathrm{red}}$. Combining a cathode reduction with an anode oxidation yields:
$$E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{red,cathode}} - E^\circ_{\mathrm{red,anode}}$$
A more positive $E^\circ_{\mathrm{red}}$ signifies a stronger **oxidizing agent** on the left (e.g., $\ce{F2}$, $+2.87\;\mathrm{V}$; $\ce{MnO4-}$, $+1.507\;\mathrm{V}$), whereas a more negative $E^\circ_{\mathrm{red}}$ signifies a stronger **reducing agent** on the right (e.g., $\ce{Li}$, $-3.040\;\mathrm{V}$; $\ce{Zn}$, $-0.763\;\mathrm{V}$).

The maximum reversible non-expansion electrical work delivered by $n$ moles of electrons crossing potential $E^\circ_{\mathrm{cell}}$ equals $-\Delta_{\mathrm{r}} G^\circ$, linking electrochemistry directly to thermodynamics and equilibrium through Faraday's constant $F = N_A e = 96{,}485\;\mathrm{C\cdot mol^{-1}}$:
$$\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}} = -RT\ln K \implies E^\circ_{\mathrm{cell}} = \dfrac{RT}{nF}\ln K = \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} K \quad (298.15\;\mathrm{K})$$
Because $E^\circ = -\dfrac{\Delta_{\mathrm{r}} G^\circ}{nF}$ is an **intensive ratio**, doubling a half-reaction doubles both $\Delta_{\mathrm{r}} G^\circ$ and $n$, leaving $E^\circ$ strictly unchanged. Moreover, differentiating $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ$ with respect to temperature at constant pressure via $\left(\dfrac{\partial \Delta_{\mathrm{r}} G^\circ}{\partial T}\right)_P = -\Delta_{\mathrm{r}} S^\circ$ provides a high-precision electrical calorimeter for reaction entropy and enthalpy:
$$\Delta_{\mathrm{r}} S^\circ = n F \left(\dfrac{\partial E^\circ_{\mathrm{cell}}}{\partial T}\right)_P, \qquad \Delta_{\mathrm{r}} H^\circ = \Delta_{\mathrm{r}} G^\circ + T\Delta_{\mathrm{r}} S^\circ = -n F \left[E^\circ_{\mathrm{cell}} - T\left(\dfrac{\partial E^\circ_{\mathrm{cell}}}{\partial T}\right)_P\right]$$`,
        },
        {
          id: 'chem-19-1-b3',
          heading: String.raw`3. Latimer Diagrams, $\Delta G^\circ$-Weighted Potential Additivity, and Frost-Ebsworth Diagrams`,
          bodyTex: String.raw`A **Latimer diagram** summarizes all standard reduction potentials of a multi-valent element from highest oxidation state on the left to lowest on the right. When two sequential reduction steps ($n_1$ electrons at $E_1^\circ$, then $n_2$ electrons at $E_2^\circ$) are combined into a single net $(n_1 + n_2)$-electron reduction, **extensive free energies add** ($\Delta G_3^\circ = \Delta G_1^\circ + \Delta G_2^\circ$) while $E^\circ$ values do not:
$$-(n_1 + n_2)F E_3^\circ = -n_1 F E_1^\circ - n_2 F E_2^\circ \implies E_3^\circ = \dfrac{n_1 E_1^\circ + n_2 E_2^\circ}{n_1 + n_2}$$

**Disproportionation vs. Comproportionation:** Inspect any intermediate species $\ce{B}$ flanked by $\ce{A} \xrightarrow{E_{\mathrm{left}}^\circ} \ce{B} \xrightarrow{E_{\mathrm{right}}^\circ} \ce{C}$:
- **Spontaneous disproportionation** ($\ce{B -> A + C}$) occurs whenever $E_{\mathrm{right}}^\circ > E_{\mathrm{left}}^\circ$, because $E^\circ_{\mathrm{disp}} = E_{\mathrm{right}}^\circ - E_{\mathrm{left}}^\circ > 0$ (e.g., $\ce{Cu+(aq)}$).
- **Spontaneous comproportionation** ($\ce{A + C -> B}$) occurs whenever $E_{\mathrm{left}}^\circ > E_{\mathrm{right}}^\circ$ (e.g., $\ce{MnO4-} + \ce{Mn^{2+}} \to \ce{MnO2(s)}$).

A **Frost-Ebsworth diagram** plots the relative free energy $N E^\circ = -\dfrac{\Delta G^\circ}{F}$ (in $\mathrm{V}$, where $N$ is the oxidation state relative to the element at $N = 0$) versus oxidation state $N$. The slope of the line connecting any two states equals their standard reduction potential $E^\circ$: the lowest point on the diagram is the most thermodynamically stable oxidation state, any species sitting **above** the chord joining its two neighbors is unstable toward **disproportionation** (concave-down peak), and any species sitting **below** the chord is stable (convex valley).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-1-ex1',
          number: '19.1.1',
          title: String.raw`Daniell Cell $E^\circ_{\mathrm{cell}}$, $\Delta_{\mathrm{r}} G^\circ$, $K$, and $\ce{Ag/AgCl}$ Reference Conversion`,
          promptTex: String.raw`For the Daniell cell $\ce{Zn(s) | Zn^{2+}(1.0\;M) || Cu^{2+}(1.0\;M) | Cu(s)}$ at $298.15\;\mathrm{K}$, given $E^\circ(\ce{Cu^{2+}/Cu}) = +0.340\;\mathrm{V}$ and $E^\circ(\ce{Zn^{2+}/Zn}) = -0.763\;\mathrm{V}$ vs. $\mathrm{SHE}$: (a) compute $E^\circ_{\mathrm{cell}}$, $\Delta_{\mathrm{r}} G^\circ$, and $K$; (b) express the standard copper half-cell potential relative to a saturated $\ce{Ag/AgCl}$ reference electrode ($E_{\mathrm{ref}} = +0.197\;\mathrm{V}$ vs. $\mathrm{SHE}$).`,
          stepsNote: String.raw`Here $n = 2$ electrons are transferred; use $\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}}$ and $\log_{10} K = \dfrac{n E^\circ_{\mathrm{cell}}}{0.05916\;\mathrm{V}}$.`,
          solutionTex: String.raw`**(a) Standard Voltage, Free Energy, and Equilibrium Constant:**
$$E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}} = +0.340 - (-0.763) = +1.103\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -(2)(96{,}485\;\mathrm{C\cdot mol^{-1}})(1.103\;\mathrm{V}) = -212.8\;\mathrm{kJ\cdot mol^{-1}}$$
$$\log_{10} K = \dfrac{(2)(1.103)}{0.05916} = 37.29 \implies K = 1.9 \times 10^{37}$$

**(b) Potential vs. Saturated $\ce{Ag/AgCl}$ Reference:**
$$E^\circ(\ce{Cu^{2+}/Cu}\;\text{vs.}\;\ce{Ag/AgCl}) = +0.340 - 0.197 = +0.143\;\mathrm{V}$$`,
        },
        {
          id: 'chem-19-1-ex2',
          number: '19.1.2',
          title: String.raw`Latimer $\Delta G^\circ$ Additivity for Iron and Manganese Comproportionation`,
          promptTex: String.raw`(a) Given $E^\circ(\ce{Fe^{3+}/Fe^{2+}}) = +0.771\;\mathrm{V}$ and $E^\circ(\ce{Fe^{2+}/Fe}) = -0.447\;\mathrm{V}$, calculate $E^\circ(\ce{Fe^{3+}/Fe})$. (b) In acidic solution, $\ce{MnO4-} \xrightarrow{+1.692\;\mathrm{V}} \ce{MnO2(s)} \xrightarrow{+1.224\;\mathrm{V}} \ce{Mn^{2+}}$. Compute $E^\circ(\ce{MnO4-/Mn^{2+}})$ and determine whether $\ce{MnO2(s)}$ disproportionates or forms spontaneously by comproportionation.`,
          stepsNote: String.raw`Weight each $E^\circ$ strictly by its electron count $n_i$: ($1, 2$) for iron and ($3, 2$) for manganese.`,
          solutionTex: String.raw`**(a) Iron Three-Electron Potential ($n_1 = 1$, $n_2 = 2$):**
$$E^\circ(\ce{Fe^{3+}/Fe}) = \dfrac{1(+0.771) + 2(-0.447)}{1 + 2} = \dfrac{-0.123}{3} = -0.041\;\mathrm{V}$$

**(b) Manganese Five-Electron Potential ($n_1 = 3$ from $+7$ to $+4$, $n_2 = 2$ from $+4$ to $+2$):**
$$E^\circ(\ce{MnO4-/Mn^{2+}}) = \dfrac{3(+1.692) + 2(+1.224)}{3 + 2} = \dfrac{7.524}{5} = +1.505\;\mathrm{V}$$
Because $E_{\mathrm{left}}^\circ\;(1.692\;\mathrm{V}) > E_{\mathrm{right}}^\circ\;(1.224\;\mathrm{V})$, **comproportionation is spontaneous**:
$$\ce{2 MnO4-(aq) + 3 Mn^{2+}(aq) + 2 H2O(l) -> 5 MnO2(s) + 4 H+(aq)}, \qquad E^\circ = 1.692 - 1.224 = +0.468\;\mathrm{V}$$`,
        },
        {
          id: 'chem-19-1-ex3',
          number: '19.1.3',
          title: String.raw`Extracting $\Delta_{\mathrm{r}} S^\circ$ and $\Delta_{\mathrm{r}} H^\circ$ from Galvanic Cell Temperature Coefficient`,
          promptTex: String.raw`For the reversible cell $\ce{Zn(s) | ZnCl2(aq) | AgCl(s) | Ag(s)}$ (net reaction $\ce{Zn(s) + 2 AgCl(s) -> Zn^{2+}(aq) + 2 Ag(s) + 2 Cl-(aq)}$, $n = 2$), precise potentiometry at $298.15\;\mathrm{K}$ yields $E^\circ_{\mathrm{cell}} = +0.985\;\mathrm{V}$ and $\left(\dfrac{\partial E^\circ_{\mathrm{cell}}}{\partial T}\right)_P = -4.02 \times 10^{-4}\;\mathrm{V\cdot K^{-1}}$. Compute $\Delta_{\mathrm{r}} G^\circ$, $\Delta_{\mathrm{r}} S^\circ$, and $\Delta_{\mathrm{r}} H^\circ$.`,
          stepsNote: String.raw`Compute $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ$, $\Delta_{\mathrm{r}} S^\circ = nF\left(\dfrac{\partial E^\circ}{\partial T}\right)_P$, and $\Delta_{\mathrm{r}} H^\circ = \Delta_{\mathrm{r}} G^\circ + T\Delta_{\mathrm{r}} S^\circ$.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} G^\circ = -(2)(96{,}485)(0.985) = -190.1\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} S^\circ = (2)(96{,}485)(-4.02 \times 10^{-4}) = -77.6\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\Delta_{\mathrm{r}} H^\circ = -190.1 + (298.15)(-0.0776) = -213.2\;\mathrm{kJ\cdot mol^{-1}}$$
The negative entropy reflects strong electrostriction of water shells around newly formed aqueous $\ce{Zn^{2+}}$ and $\ce{Cl-}$ ions.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-1-pp1',
          number: '19.1.1',
          title: String.raw`Disproportionation Stability of Aqueous $\ce{Cu+(aq)}$ via Latimer Potentials`,
          difficulty: 'Foundational',
          promptTex: String.raw`Given the copper Latimer diagram $\ce{Cu^{2+}} \xrightarrow{+0.153\;\mathrm{V}} \ce{Cu+} \xrightarrow{+0.521\;\mathrm{V}} \ce{Cu}$ at $298.15\;\mathrm{K}$, compute $E^\circ_{\mathrm{disp}}$ and the equilibrium constant $K$ for $\ce{2 Cu+(aq) <=> Cu^{2+}(aq) + Cu(s)}$.`,
          hintTex: String.raw`Couple reduction $\ce{Cu+ + e- -> Cu}$ ($+0.521\;\mathrm{V}$) with oxidation $\ce{Cu+ -> Cu^{2+} + e-}$ ($-0.153\;\mathrm{V}$), where $n = 1$.`,
          solutionTex: String.raw`$$E^\circ_{\mathrm{disp}} = +0.521 - 0.153 = +0.368\;\mathrm{V} > 0$$
$$\log_{10} K = \dfrac{(1)(0.368)}{0.05916} = 6.22 \implies K = 1.7 \times 10^6$$
Uncomplexed $\ce{Cu+(aq)}$ disproportionates almost completely into $\ce{Cu^{2+}(aq)}$ and metallic $\ce{Cu(s)}$ in water.`,
        },
        {
          id: 'chem-19-1-pp2',
          number: '19.1.2',
          title: String.raw`Designing a Spontaneous $\ce{Al}/\ce{Ag}$ Galvanic Cell`,
          difficulty: 'Standard',
          promptTex: String.raw`Given $E^\circ(\ce{Ag+/Ag}) = +0.800\;\mathrm{V}$ and $E^\circ(\ce{Al^{3+}/Al}) = -1.662\;\mathrm{V}$, write the balanced spontaneous cell reaction, IUPAC line notation, $E^\circ_{\mathrm{cell}}$, $\Delta_{\mathrm{r}} G^\circ$, and $\log_{10} K$ at $298.15\;\mathrm{K}$.`,
          hintTex: String.raw`Higher $E^\circ$ ($\ce{Ag+/Ag}$) is the cathode; multiply $\ce{Ag+/Ag}$ by $3$ to balance $n = 3$ electrons without multiplying $+0.800\;\mathrm{V}$.`,
          solutionTex: String.raw`Balanced reaction ($n = 3$): $\ce{Al(s) + 3 Ag+(aq) -> Al^{3+}(aq) + 3 Ag(s)}$.
Line notation: $\ce{Al(s) | Al^{3+}(1\;M) || Ag+(1\;M) | Ag(s)}$.
$$E^\circ_{\mathrm{cell}} = +0.800 - (-1.662) = +2.462\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -(3)(96{,}485)(2.462) = -712.6\;\mathrm{kJ\cdot mol^{-1}}, \qquad \log_{10} K = \dfrac{(3)(2.462)}{0.05916} = 124.8$$`,
        },
        {
          id: 'chem-19-1-pp3',
          number: '19.1.3',
          title: String.raw`Proving the Frost-Diagram Convexity Rule for Disproportionation`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider three oxidation states of an element $N_A > N_B > N_C$ with Frost coordinates $y_k \equiv N_k E^\circ(N_k \to 0) = -\dfrac{\Delta G^\circ(N_k \to 0)}{F}$. Prove that the slope of the line joining any two states $(N_1, y_1)$ and $(N_2, y_2)$ equals $E^\circ(N_1 \to N_2)$, and use this to prove that intermediate state $B$ spontaneously disproportionates into $A$ and $C$ if and only if point $(N_B, y_B)$ lies strictly **above** the straight chord connecting $(N_A, y_A)$ and $(N_C, y_C)$.`,
          hintTex: String.raw`Apply Latimer additivity $N_1 E^\circ(N_1 \to 0) = (N_1 - N_2)E^\circ(N_1 \to N_2) + N_2 E^\circ(N_2 \to 0)$ and compare the slopes on the left and right of $B$.`,
          solutionTex: String.raw`By free-energy additivity from state $N_1$ to $0$ via $N_2$:
$$y_1 = N_1 E^\circ(N_1 \to 0) = (N_1 - N_2)E^\circ(N_1 \to N_2) + N_2 E^\circ(N_2 \to 0) = (N_1 - N_2)E^\circ(N_1 \to N_2) + y_2$$
Rearranging proves that the chord slope equals the standard reduction potential:
$$\dfrac{y_1 - y_2}{N_1 - N_2} = E^\circ(N_1 \to N_2)$$
For intermediate state $B$ ($N_A > N_B > N_C$), disproportionation requires $E^\circ(B \to C) > E^\circ(A \to B)$, which translates directly into chord slopes:
$$\dfrac{y_B - y_C}{N_B - N_C} > \dfrac{y_A - y_B}{N_A - N_B} \iff y_B > y_C + \left(\dfrac{N_B - N_C}{N_A - N_C}\right)(y_A - y_C)$$
The right-hand side is precisely the height of the straight line connecting $(N_C, y_C)$ and $(N_A, y_A)$ evaluated at $N = N_B$. Thus $B$ disproportionates if and only if $(N_B, y_B)$ sits above the chord joining its neighbors.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Standard Cell Potential and Free-Energy Coupling',
          formulaTex: String.raw`E^\circ_{\mathrm{cell}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}, \qquad \Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{cell}} = -RT\ln K`,
          conditionNote: String.raw`$F = 96{,}485\;\mathrm{C\cdot mol^{-1}}$; never scale intensive $E^\circ$ when multiplying half-reactions.`,
        },
        {
          name: 'Latimer Electron-Weighted Additivity',
          formulaTex: String.raw`E^\circ_{\mathrm{net}} = \dfrac{\sum_i n_i E_i^\circ}{\sum_i n_i}`,
          conditionNote: String.raw`Applies whenever combining sequential reduction half-reactions of the same element.`,
        },
        {
          name: 'Electrochemical Entropy and Enthalpy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} S^\circ = n F\left(\dfrac{\partial E^\circ_{\mathrm{cell}}}{\partial T}\right)_P, \qquad \Delta_{\mathrm{r}} H^\circ = -n F\left[E^\circ_{\mathrm{cell}} - T\left(\dfrac{\partial E^\circ_{\mathrm{cell}}}{\partial T}\right)_P\right]`,
          conditionNote: String.raw`Allows exact thermochemical determination from reversible cell voltage versus $T$.`,
        },
      ],
      commonMistakes: [
        String.raw`Multiplying $E^\circ$ by stoichiometric coefficients when balancing electrons between cathode and anode.`,
        String.raw`Adding two sequential half-cell potentials $E_1^\circ + E_2^\circ$ instead of computing the electron-weighted average $\dfrac{n_1 E_1^\circ + n_2 E_2^\circ}{n_1 + n_2}$.`,
        String.raw`Reversing salt-bridge ion migration; anions always migrate toward the **anode** (where positive charge builds up) and cations toward the **cathode**.`,
      ],
    },
    {
      id: 'chem-19-2',
      chapterNumber: 19,
      sectionCode: '19.2',
      title: String.raw`The Nernst Equation, Concentration Cells, Potentiometric Sensing, and Formal Potentials`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-4', 'chem-18-1', 'chem-19-1'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Nernst Potentiometer',
          context: String.raw`Vary ion concentrations in real time to observe Nernst voltage shifts and concentration-cell behavior.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Gibbs-Nernst Differentials',
          context: String.raw`Derive the Nernst equation from $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ and track logarithmic concentration sensitivity.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive and apply the **Nernst equation** $E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{RT}{nF}\ln Q = E^\circ_{\mathrm{cell}} - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q$ ($298.15\;\mathrm{K}$) to non-standard concentrations, biological temperatures ($310\;\mathrm{K}$), and spontaneous direction reversals.`,
        String.raw`Design **concentration cells** to measure ultra-small $K_{\mathrm{sp}}$ and $K_f$ constants potentiometrically and understand **ion-selective electrodes** (glass $\mathrm{pH}$ electrode, $\ce{LaF3}$ fluoride electrode) and liquid-junction potentials.`,
        String.raw`Use **formal potentials** ($E^{\circ\prime}$) to compute complete **potentiometric redox titration curves** ($\ce{Fe^{2+}} + \ce{Ce^{4+}}$), including the exact weighted equivalence potential $E_{\mathrm{eq}} = \dfrac{n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime}}{n_A + n_B}$.`,
      ],
      overviewTex: String.raw`Dividing the thermodynamic reaction-quotient law $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ by $-nF$ produces the **Nernst equation**, predicting cell voltages at any non-standard concentration or temperature and explaining why batteries go dead when $Q = K$. Because voltage scales logarithmically with ion activity ($59.16\;\mathrm{mV}$ per decade at $25^\circ\mathrm{C}$), galvanic concentration cells and **ion-selective electrodes** serve as precision sensors for $\mathrm{pH}$, $K_{\mathrm{sp}}$, $K_f$, and **potentiometric redox titrations**.`,
      lectureBlocks: [
        {
          id: 'chem-19-2-b1',
          heading: String.raw`1. The Nernst Equation, Temperature Scaling, and Equilibrium ($E_{\mathrm{cell}} = 0$)`,
          bodyTex: String.raw`Substituting $\Delta_{\mathrm{r}} G = -nFE_{\mathrm{cell}}$ and $\Delta_{\mathrm{r}} G^\circ = -nFE^\circ_{\mathrm{cell}}$ into $\Delta_{\mathrm{r}} G = \Delta_{\mathrm{r}} G^\circ + RT\ln Q$ yields the exact **Nernst equation**:
$$E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{RT}{nF}\ln Q = E^\circ_{\mathrm{cell}} - \dfrac{2.3026\,RT}{nF}\log_{10} Q$$
At $T = 298.15\;\mathrm{K}$ ($25^\circ\mathrm{C}$), the Nernst factor is $\dfrac{2.3026\,RT}{F} = 0.05916\;\mathrm{V}$ ($59.16\;\mathrm{mV}$ per decade of $Q$ for $n = 1$); at human physiological temperature $T = 310.15\;\mathrm{K}$ ($37^\circ\mathrm{C}$), it rises to $0.06154\;\mathrm{V}$:
$$E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q \qquad (298.15\;\mathrm{K})$$
Key physical consequences:
- **Increasing reactants** lowers $Q$ and **raises** $E_{\mathrm{cell}}$; **increasing products** raises $Q$ and **lowers** $E_{\mathrm{cell}}$.
- As a galvanic cell discharges, $Q$ rises steadily until $Q = K$, at which point $\Delta_{\mathrm{r}} G = 0$ and **$E_{\mathrm{cell}} = 0$** (the battery is completely dead, even though $E^\circ_{\mathrm{cell}}$ remains unchanged).
- Whenever $Q > K$, $E_{\mathrm{cell}}$ turns **negative**, meaning the spontaneous reaction direction reverses.`,
        },
        {
          id: 'chem-19-2-b2',
          heading: String.raw`2. Concentration Cells, Potentiometric $K_{\mathrm{sp}}$/$K_f$ Probes, and Ion-Selective Electrodes`,
          bodyTex: String.raw`Pairing two identical half-cells at different ion concentrations ($C_{\mathrm{dilute}} < C_{\mathrm{conc}}$) gives $E^\circ_{\mathrm{cell}} = 0$ yet still generates a spontaneous voltage driven purely by the **entropy of mixing** ($\Delta_{\mathrm{r}} H^\circ = 0$, $\Delta_{\mathrm{r}} S > 0$):
$$\ce{M(s) | M^{n+}(C_{\mathrm{anode}}) || M^{n+}(C_{\mathrm{cathode}}) | M(s)}, \qquad E_{\mathrm{cell}} = \dfrac{0.05916\;\mathrm{V}}{n}\log_{10}\!\left(\dfrac{C_{\mathrm{cathode}}}{C_{\mathrm{anode}}}\right)$$
The more dilute half-cell is always the **anode** (oxidizing $\ce{M}$ to raise $C_{\mathrm{anode}}$) and the more concentrated half-cell is the **cathode** (plating $\ce{M}$ to lower $C_{\mathrm{cathode}}$) until both equalize. Because a $10^{10}$-fold concentration drop still produces a clean $+0.59\;\mathrm{V}$ reading, concentration cells measure ultra-small $K_{\mathrm{sp}}$ and complex-ion $K_f$ values far below the detection limits of gravimetry.

Modern **ion-selective electrodes ($\mathrm{ISE}$s)** replace the metallic redox interface with a selective membrane across which an ion-exchange phase-boundary potential obeys Nernstian scaling:
$$E_{\mathrm{ISE}} = \text{const} + \dfrac{0.05916\;\mathrm{V}}{z_i}\log_{10} a_i$$
- **Glass $\mathrm{pH}$ electrode:** A thin hydrated silicate glass membrane responds selectively to $a_{\ce{H+}}$ ($E = \text{const} - 0.05916\,\mathrm{pH}$ at $25^\circ\mathrm{C}$); at $\mathrm{pH} > 12$ in high $\ce{Na+}$, sodium interference causes a slight **alkaline error** (reading artificially low $\mathrm{pH}$).
- **Solid-state $\ce{LaF3}$ electrode:** $\ce{Eu^{2+}}$-doped $\ce{LaF3}$ crystal conducts $\ce{F-}$ vacancies selectively ($E = \text{const} - 0.05916\log_{10} a_{\ce{F-}}$) for drinking-water fluoridation monitoring.
- **Liquid-junction potential ($E_j$):** Unequal cation/anion diffusion speeds across a salt-bridge boundary add a few millivolts of junction bias, minimized by filling bridges with equitransferent concentrated $\ce{KCl}$ ($u_{\ce{K+}} \approx u_{\ce{Cl-}}$).`,
        },
        {
          id: 'chem-19-2-b3',
          heading: String.raw`3. Formal Potentials ($E^{\circ\prime}$) and Potentiometric Redox Titration Curves`,
          bodyTex: String.raw`In real electrolyte matrices containing high ionic strength, complexing acids, or fixed $\mathrm{pH}$, activity coefficients ($\gamma_i$) and side equilibria shift the effective half-cell potential away from $E^\circ$. Analytical chemists absorb these matrix effects into the **formal potential** $E^{\circ\prime}$ (defined at $1\;\mathrm{M}$ analytical concentrations in a specified medium, e.g., $E^{\circ\prime}(\ce{Fe^{3+}/Fe^{2+}}) = +0.767\;\mathrm{V}$ in $1\;\mathrm{M}$ $\ce{HClO4}$ vs. $+0.700\;\mathrm{V}$ in $1\;\mathrm{M}$ $\ce{HCl}$ due to chloro complexation).

Titrating a reducing analyte $\ce{A_{red}}$ ($E_A^{\circ\prime}, n_A$) with a strong oxidizing titrant $\ce{B_{ox}}$ ($E_B^{\circ\prime}, n_B$, equivalence volume $V_{\mathrm{eq}}$) traces a sharp sigmoidal potential curve $E(V_B)$:
- **Pre-equivalence ($0 < V_B < V_{\mathrm{eq}}$):** Both analyte forms coexist, so the analyte couple fixes $E = E_A^{\circ\prime} + \dfrac{0.05916}{n_A}\log_{10}\!\left(\dfrac{V_B}{V_{\mathrm{eq}} - V_B}\right)$ (passing through $E_{1/2} = E_A^{\circ\prime}$ at $\dfrac{1}{2}V_{\mathrm{eq}}$).
- **Equivalence ($V_B = V_{\mathrm{eq}}$):** Balancing both couples simultaneously yields a concentration-independent **weighted average**:
$$E_{\mathrm{eq}} = \dfrac{n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime}}{n_A + n_B}$$
- **Post-equivalence ($V_B > V_{\mathrm{eq}}$):** Excess titrant fixes $E = E_B^{\circ\prime} + \dfrac{0.05916}{n_B}\log_{10}\!\left(\dfrac{V_B - V_{\mathrm{eq}}}{V_{\mathrm{eq}}}\right)$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-2-ex1',
          number: '19.2.1',
          title: String.raw`Non-Standard Nernst Cell Voltage and Concentration-Driven Reaction Reversal`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$: (a) Compute $E_{\mathrm{cell}}$ for the Daniell cell $\ce{Zn(s) | Zn^{2+}(1.50\;M) || Cu^{2+}(1.0 \times 10^{-4}\;M) | Cu(s)}$ ($E^\circ_{\mathrm{cell}} = +1.103\;\mathrm{V}$). (b) For $\ce{Fe(s) | Fe^{2+}(1.00\;M) || Ni^{2+}(1.0 \times 10^{-8}\;M) | Ni(s)}$ ($E^\circ(\ce{Ni^{2+}/Ni}) = -0.257\;\mathrm{V}$, $E^\circ(\ce{Fe^{2+}/Fe}) = -0.447\;\mathrm{V}$), compute $E_{\mathrm{cell}}$ and identify which electrode is the true spontaneous anode.`,
          stepsNote: String.raw`Check the sign of $E_{\mathrm{cell}}$ in part (b): a negative value proves the spontaneous reaction runs backward relative to the written line notation.`,
          solutionTex: String.raw`**(a) Non-Standard Daniell Cell ($n = 2$, $Q = \dfrac{[\ce{Zn^{2+}}]}{[\ce{Cu^{2+}}]}$):**
$$E_{\mathrm{cell}} = 1.103 - \dfrac{0.05916}{2}\log_{10}\!\left(\dfrac{1.50}{1.0 \times 10^{-4}}\right) = 1.103 - (0.02958)(4.176) = +0.979\;\mathrm{V}$$

**(b) Concentration-Driven Reversal in $\ce{Fe}/\ce{Ni}$ ($E^\circ_{\mathrm{cell}} = -0.257 - (-0.447) = +0.190\;\mathrm{V}$):**
$$E_{\mathrm{cell}} = 0.190 - \dfrac{0.05916}{2}\log_{10}\!\left(\dfrac{1.00}{1.0 \times 10^{-8}}\right) = 0.190 - (0.02958)(8.00) = -0.047\;\mathrm{V}$$
Because $E_{\mathrm{cell}} < 0$, the reaction reverses: **$\ce{Ni(s)}$ becomes the spontaneous anode** (dissolving into ultra-dilute $\ce{Ni^{2+}}$) and $\ce{Fe^{2+}}$ plates onto the $\ce{Fe}$ cathode at $+0.047\;\mathrm{V}$.`,
        },
        {
          id: 'chem-19-2-ex2',
          number: '19.2.2',
          title: String.raw`Potentiometric Determination of $K_{\mathrm{sp}}(\ce{AgCl})$ and Complexation Cell Voltage`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$: (a) A silver concentration cell $\ce{Ag(s) | Ag+(sat.\;AgCl) || Ag+(0.100\;M) | Ag(s)}$ reads $E_{\mathrm{cell}} = +0.230\;\mathrm{V}$. Extract $[\ce{Ag+}]_{\mathrm{sat}}$ and $K_{\mathrm{sp}}(\ce{AgCl})$. (b) Predict $E_{\mathrm{cell}}$ if the anode compartment instead contains $0.010\;\mathrm{M}$ $\ce{AgNO3}$ dissolved in $1.00\;\mathrm{M}$ $\ce{NH3}$ ($K_f([\ce{Ag(NH3)2}]^+) = 1.6 \times 10^7$).`,
          stepsNote: String.raw`In both parts $E^\circ_{\mathrm{cell}} = 0$ and $n = 1$; in part (b), recall $[\ce{NH3}]_{\mathrm{eq}} = 1.00 - 2(0.010) = 0.98\;\mathrm{M}$.`,
          solutionTex: String.raw`**(a) Measuring $K_{\mathrm{sp}}(\ce{AgCl})$:**
$$0.230 = -0.05916\log_{10}\!\left(\dfrac{[\ce{Ag+}]_{\mathrm{sat}}}{0.100}\right) \implies \log_{10}\!\left(\dfrac{[\ce{Ag+}]_{\mathrm{sat}}}{0.100}\right) = -3.888$$
$$[\ce{Ag+}]_{\mathrm{sat}} = (0.100)(10^{-3.888}) = 1.29 \times 10^{-5}\;\mathrm{M} \implies K_{\mathrm{sp}}(\ce{AgCl}) = (1.29 \times 10^{-5})^2 = 1.7 \times 10^{-10}$$

**(b) Complexation Concentration Cell:**
Free silver ion in ammonia:
$$[\ce{Ag+}]_{\mathrm{anode}} = \dfrac{0.010}{(1.6 \times 10^7)(0.98)^2} = 6.51 \times 10^{-10}\;\mathrm{M}$$
$$E_{\mathrm{cell}} = 0.05916\log_{10}\!\left(\dfrac{0.100}{6.51 \times 10^{-10}}\right) = (0.05916)(8.186) = +0.484\;\mathrm{V}$$`,
        },
        {
          id: 'chem-19-2-ex3',
          number: '19.2.3',
          title: String.raw`Potentiometric Redox Titration Curve of $\ce{Fe^{2+}}$ with $\ce{Ce^{4+}}$`,
          promptTex: String.raw`$25.00\;\mathrm{mL}$ of $0.100\;\mathrm{M}$ $\ce{Fe^{2+}}$ in $1.0\;\mathrm{M}$ $\ce{HClO4}$ ($E^{\circ\prime}(\ce{Fe^{3+}/Fe^{2+}}) = +0.767\;\mathrm{V}$) is titrated with $0.100\;\mathrm{M}$ $\ce{Ce^{4+}}$ ($E^{\circ\prime}(\ce{Ce^{4+}/Ce^{3+}}) = +1.70\;\mathrm{V}$) at $298.15\;\mathrm{K}$. Compute the platinum indicator potential $E$ (vs. $\mathrm{SHE}$) at (a) $12.50\;\mathrm{mL}$, (b) $20.00\;\mathrm{mL}$, (c) $25.00\;\mathrm{mL}$ (equivalence), and (d) $30.00\;\mathrm{mL}$.`,
          stepsNote: String.raw`Here $n_A = n_B = 1$ and $V_{\mathrm{eq}} = 25.00\;\mathrm{mL}$; use the iron couple before $V_{\mathrm{eq}}$, the average at $V_{\mathrm{eq}}$, and the cerium couple past $V_{\mathrm{eq}}$.`,
          solutionTex: String.raw`- **(a) Half-Equivalence ($12.50\;\mathrm{mL}$, $[\ce{Fe^{3+}}] = [\ce{Fe^{2+}}]$):** $E = E^{\circ\prime}(\ce{Fe^{3+}/Fe^{2+}}) = +0.767\;\mathrm{V}$.
- **(b) Pre-Equivalence ($20.00\;\mathrm{mL}$):**
$$E = 0.767 + 0.05916\log_{10}\!\left(\dfrac{20.00}{25.00 - 20.00}\right) = 0.767 + 0.036 = +0.803\;\mathrm{V}$$
- **(c) Equivalence Point ($25.00\;\mathrm{mL}$):**
$$E_{\mathrm{eq}} = \dfrac{1(0.767) + 1(1.70)}{1 + 1} = +1.234\;\mathrm{V}$$
- **(d) Post-Equivalence ($30.00\;\mathrm{mL}$, excess $\ce{Ce^{4+}} = 5.00\;\mathrm{mL}$ equiv, $\ce{Ce^{3+}} = 25.00\;\mathrm{mL}$ equiv):**
$$E = 1.70 + 0.05916\log_{10}\!\left(\dfrac{5.00}{25.00}\right) = 1.70 - 0.041 = +1.659\;\mathrm{V}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-2-pp1',
          number: '19.2.1',
          title: String.raw`Measuring Unknown $\mathrm{pH}$ with a Hydrogen Concentration Cell`,
          difficulty: 'Foundational',
          promptTex: String.raw`A hydrogen concentration cell $\ce{Pt | H2(1\;bar) | H+(unknown\;pH) || H+(1.00\;M) | H2(1\;bar) | Pt}$ gives $E_{\mathrm{cell}} = +0.260\;\mathrm{V}$ at $298.15\;\mathrm{K}$. Calculate the $\mathrm{pH}$ of the unknown solution.`,
          hintTex: String.raw`With $n = 2$ and $Q = [\ce{H+}]_{\mathrm{anode}}^2$, simplify $E_{\mathrm{cell}} = 0.05916\,\mathrm{pH}$.`,
          solutionTex: String.raw`$$E_{\mathrm{cell}} = -\dfrac{0.05916}{2}\log_{10}\!\left([\ce{H+}]_{\mathrm{anode}}^2\right) = 0.05916\,\mathrm{pH}$$
$$\mathrm{pH} = \dfrac{0.260}{0.05916} = 4.39$$`,
        },
        {
          id: 'chem-19-2-pp2',
          number: '19.2.2',
          title: String.raw`Mitochondrial $\mathrm{NADH}/\ce{O2}$ Redox Potential at Physiological Temperature ($37^\circ\mathrm{C}$)`,
          difficulty: 'Standard',
          promptTex: String.raw`In mitochondrial respiration at $\mathrm{pH} = 7.0$ and $310.15\;\mathrm{K}$ ($37^\circ\mathrm{C}$), the biochemical standard reduction potentials are $E^{\circ\prime}(\ce{O2/H2O}) = +0.816\;\mathrm{V}$ and $E^{\circ\prime}(\ce{NAD+/NADH}) = -0.320\;\mathrm{V}$ for $\mathrm{NADH} + \ce{H+} + \dfrac{1}{2}\ce{O2} \to \mathrm{NAD^+} + \ce{H2O}$ ($n = 2$). Calculate $E_{\mathrm{cell}}$ when $\dfrac{[\mathrm{NAD^+}]}{[\mathrm{NADH}]} = 10.0$ and $P_{\ce{O2}} = 0.20\;\mathrm{bar}$.`,
          hintTex: String.raw`Use $\dfrac{RT}{nF}$ at $T = 310.15\;\mathrm{K}$ (not $298.15\;\mathrm{K}$) with $Q = \dfrac{[\mathrm{NAD^+}]}{[\mathrm{NADH}]\,P_{\ce{O2}}^{1/2}}$.`,
          solutionTex: String.raw`$$E^{\circ\prime}_{\mathrm{cell}} = +0.816 - (-0.320) = +1.136\;\mathrm{V}, \qquad Q = \dfrac{10.0}{\sqrt{0.20}} = 22.36$$
$$E_{\mathrm{cell}} = 1.136 - \dfrac{(8.3145)(310.15)}{(2)(96{,}485)}\ln(22.36) = 1.136 - (0.01336)(3.107) = +1.094\;\mathrm{V}$$
This large $+1.094\;\mathrm{V}$ driving force ($\Delta G = -211\;\mathrm{kJ\cdot mol^{-1}}$) powers proton pumping for $\mathrm{ATP}$ synthesis.`,
        },
        {
          id: 'chem-19-2-pp3',
          number: '19.2.3',
          title: String.raw`Deriving the Weighted Equivalence Potential $E_{\mathrm{eq}}$ for an Asymmetric Redox Titration`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider an asymmetric redox titration $n_B\ce{A_{red}} + n_A\ce{B_{ox}} \rightleftharpoons n_B\ce{A_{ox}} + n_A\ce{B_{red}}$ between analyte couple ($E_A^{\circ\prime}, n_A$) and titrant couple ($E_B^{\circ\prime}, n_B$). At the exact equivalence point, combine the two equilibrium Nernst equations with the stoichiometric identities $n_A[\ce{A_{ox}}] = n_B[\ce{B_{red}}]$ and $n_A[\ce{A_{red}}] = n_B[\ce{B_{ox}}]$ to prove that $E_{\mathrm{eq}} = \dfrac{n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime}}{n_A + n_B}$, independent of analyte concentration.`,
          hintTex: String.raw`Multiply the first Nernst equation by $n_A$, the second by $n_B$, and add them so the product inside the logarithm cancels identically to $1$.`,
          solutionTex: String.raw`At equivalence, both half-cells share the same equilibrium potential $E_{\mathrm{eq}}$:
$$n_A E_{\mathrm{eq}} = n_A E_A^{\circ\prime} + \dfrac{RT}{F}\ln\!\left(\dfrac{[\ce{A_{ox}}]}{[\ce{A_{red}}]}\right), \qquad n_B E_{\mathrm{eq}} = n_B E_B^{\circ\prime} + \dfrac{RT}{F}\ln\!\left(\dfrac{[\ce{B_{ox}}]}{[\ce{B_{red}}]}\right)$$
Adding the two equations gives:
$$(n_A + n_B)E_{\mathrm{eq}} = n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime} + \dfrac{RT}{F}\ln\!\left(\dfrac{[\ce{A_{ox}}][\ce{B_{ox}}]}{[\ce{A_{red}}][\ce{B_{red}}]}\right)$$
Because exact equivalence stoichiometry requires $\dfrac{[\ce{A_{ox}}]}{[\ce{B_{red}}]} = \dfrac{n_B}{n_A}$ and $\dfrac{[\ce{B_{ox}}]}{[\ce{A_{red}}]} = \dfrac{n_A}{n_B}$, the ratio inside the logarithm equals $\left(\dfrac{n_B}{n_A}\right)\left(\dfrac{n_A}{n_B}\right) = 1$, and $\ln 1 = 0$, proving:
$$E_{\mathrm{eq}} = \dfrac{n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime}}{n_A + n_B}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Nernst Equation (General and $298.15\\;\\mathrm{K}$)',
          formulaTex: String.raw`E_{\mathrm{cell}} = E^\circ_{\mathrm{cell}} - \dfrac{RT}{nF}\ln Q = E^\circ_{\mathrm{cell}} - \dfrac{0.05916\;\mathrm{V}}{n}\log_{10} Q`,
          conditionNote: String.raw`Use $0.05916\;\mathrm{V}$ strictly at $25^\circ\mathrm{C}$ with base-$10$ logarithm $\log_{10} Q$.`,
        },
        {
          name: 'Concentration Cell Voltage',
          formulaTex: String.raw`E_{\mathrm{cell}} = \dfrac{0.05916\;\mathrm{V}}{n}\log_{10}\!\left(\dfrac{C_{\mathrm{cathode}}}{C_{\mathrm{anode}}}\right)`,
          conditionNote: String.raw`Spontaneous ($E_{\mathrm{cell}} > 0$) whenever $C_{\mathrm{cathode}} > C_{\mathrm{anode}}$.`,
        },
        {
          name: 'Redox Titration Equivalence Potential',
          formulaTex: String.raw`E_{\mathrm{eq}} = \dfrac{n_A E_A^{\circ\prime} + n_B E_B^{\circ\prime}}{n_A + n_B}`,
          conditionNote: String.raw`Valid when neither half-reaction changes $[\ce{H+}]$ or when $\mathrm{pH}$ is fixed inside $E^{\circ\prime}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Inverting $Q$ (putting reactants over products) in the Nernst equation; raising products always decreases $E_{\mathrm{cell}}$.`,
        String.raw`Mixing natural logarithm ($\ln Q$) with $0.05916\;\mathrm{V}$ (which already incorporates $\ln 10 = 2.3026$) or using $0.05916\;\mathrm{V}$ at non-$25^\circ\mathrm{C}$ temperatures.`,
        String.raw`Forgetting that $E_{\mathrm{cell}} = 0$ at equilibrium does not mean $E^\circ_{\mathrm{cell}} = 0$.`,
      ],
    },
    {
      id: 'chem-19-3',
      chapterNumber: 19,
      sectionCode: '19.3',
      title: String.raw`Electrolysis, Faraday's Laws, Overpotential, and Industrial Electrosynthesis`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-19-2'],
      toolConnections: [
        {
          pageId: 'electrolysis-lab',
          label: 'Electrolysis & Faraday Apparatus',
          context: String.raw`Quantify metal electroplating mass and gas volumes using $Q = I t$ and Faraday's constant.`,
        },
      ],
      learningObjectives: [
        String.raw`Contrast **electrolytic** vs. galvanic cell polarity and compute minimum applied voltage including **ohmic drop ($iR$)** and kinetic **overpotentials ($\eta_a + |\eta_c|$)**.`,
        String.raw`Apply **Faraday's laws of electrolysis** ($Q = I t$, $n_{e^-} = \dfrac{Q}{F}$, $m = \dfrac{\varepsilon_I I t M}{n F}$) to electroplating, series cells, gas evolution, and industrial energy consumption ($\mathrm{kWh\cdot kg^{-1}}$).`,
        String.raw`Predict competing aqueous electrolysis products at inert electrodes and explain three major industrial processes: **chlor-alkali brine electrolysis** ($\ce{O2}$ overpotential), **Hall-Héroult aluminum smelting**, and **copper electrorefining**.`,
      ],
      overviewTex: String.raw`Applying an external DC voltage greater than the thermodynamic decomposition potential plus kinetic **overpotentials** and **ohmic losses** forces nonspontaneous redox reactions in reverse (**electrolysis**). **Faraday's laws** link electric current and time quantitatively to deposited metal mass and evolved gas volume, driving global production of aluminum, chlorine, sodium hydroxide, green hydrogen, and ultra-pure refined copper.`,
      lectureBlocks: [
        {
          id: 'chem-19-3-b1',
          heading: String.raw`1. Electrolytic Polarity, Decomposition Voltage, Ohmic Drop ($iR$), and Overpotential ($\eta$)`,
          bodyTex: String.raw`In an **electrolytic cell**, oxidation still occurs at the **anode** and reduction still occurs at the **cathode**, but the external power supply reverses their electrical signs: the **anode is connected to the positive ($+$) terminal** (pulling electrons out) and the **cathode is connected to the negative ($-$) terminal** (pumping electrons in).

To drive a nonspontaneous reaction ($E_{\mathrm{cell}} < 0$) at practical current $I$, the applied voltage $V_{\mathrm{applied}}$ must overcome three distinct barriers:
$$V_{\mathrm{applied}} = |E_{\mathrm{cell}}| + |\eta_{\mathrm{anode}}| + |\eta_{\mathrm{cathode}}| + I R_{\mathrm{sol}}$$
- **Thermodynamic decomposition potential ($|E_{\mathrm{cell}}|$):** Minimum reversible voltage required by Nernst.
- **Kinetic overpotential ($\eta$):** Extra voltage demanded to overcome slow interfacial electron-transfer activation barriers, especially for multi-electron gas evolution ($\ce{O2}$ evolution typically requires $\eta \approx +0.4\text{ to }+0.8\;\mathrm{V}$ on graphite/titanium anodes; $\ce{H2}$ evolution requires $\eta \approx 0.05\;\mathrm{V}$ on $\ce{Pt}$ vs. $> 1.0\;\mathrm{V}$ on $\ce{Hg}$ or $\ce{Zn}$).
- **Ohmic drop ($I R_{\mathrm{sol}}$):** Resistive Joule heating lost across the electrolyte and electrodes.`,
        },
        {
          id: 'chem-19-3-b2',
          heading: String.raw`2. Faraday's Laws, Current Efficiency ($\varepsilon_I$), and Specific Energy Consumption`,
          bodyTex: String.raw`Michael Faraday established that the chemical amount of substance transformed at an electrode is strictly proportional to the total electric charge passed ($Q = I t$ for constant current $I$ in $\mathrm{A}$ over time $t$ in $\mathrm{s}$):
$$n_{e^-} = \dfrac{Q}{F} = \dfrac{I t}{F}, \qquad n_{\mathrm{prod}} = \dfrac{\varepsilon_I I t}{n F}, \qquad m_{\mathrm{prod}} = \dfrac{\varepsilon_I I t M}{n F}$$
where $n$ is the electrons transferred per formula unit of molar mass $M$ and $\varepsilon_I \in (0, 1]$ is the **Faradaic (current) efficiency** (fraction of total charge going into the desired reaction rather than side gas evolution).

For industrial electrochemistry, electrical cost is governed by **specific energy consumption** $w_e$ (in $\mathrm{kWh\cdot kg^{-1}}$, where $1\;\mathrm{kWh} = 3.60 \times 10^6\;\mathrm{J}$):
$$w_e = \dfrac{V_{\mathrm{applied}} Q}{3.60 \times 10^6\,m_{\mathrm{kg}}} = \dfrac{n F V_{\mathrm{applied}}}{3.60 \times 10^3\,\varepsilon_I M}$$
where $M$ is in $\mathrm{g\cdot mol^{-1}}$. Because $w_e$ scales directly with $\dfrac{n}{M}$, light trivalent metals like aluminum ($n = 3$, $M = 26.98\;\mathrm{g\cdot mol^{-1}}$) are enormously energy-intensive to smelt compared with heavy monovalent or divalent metals.`,
        },
        {
          id: 'chem-19-3-b3',
          heading: '3. Aqueous Selectivity and Industrial Electrosynthesis (Chlor-Alkali, Hall-Héroult, Electrorefining)',
          bodyTex: String.raw`When multiple reducible or oxidizable species coexist in water (including $\ce{H2O}$ itself), the **easiest** half-reaction wins at each electrode:
- **Cathode:** Species with the **most positive** effective reduction potential ($E_{\mathrm{red}} - |\eta_c|$) reduces first. Active metals like $\ce{Na+}$ ($-2.71\;\mathrm{V}$) and $\ce{Al^{3+}}$ ($-1.66\;\mathrm{V}$) cannot be plated from water because water reduces far earlier ($\ce{2 H2O + 2 e- -> H2(g) + 2 OH-}$, $-0.41\;\mathrm{V}$ at $\mathrm{pH} = 7$).
- **Anode:** Species with the **least positive** effective oxidation threshold ($E_{\mathrm{red}} + |\eta_a|$) oxidizes first.

Three cornerstone industrial applications illustrate these rules:
1. **Chlor-Alkali Brine Electrolysis ($\ce{NaCl(aq)}$):** Thermodynamically, water oxidation ($\ce{O2}$, $+0.82\;\mathrm{V}$ at $\mathrm{pH} = 7$) is more favorable than chloride oxidation ($\ce{Cl2}$, $+1.36\;\mathrm{V}$). However, $\ce{O2}$ evolution suffers a large $4$-electron overpotential ($\sim +0.6\;\mathrm{V}$) on ruthenium-titanium oxide anodes, reversing kinetic selectivity so concentrated brine produces **$\ce{Cl2(g)}$ at the anode**, **$\ce{H2(g)}$ and $\ce{NaOH(aq)}$ at the cathode**.
2. **Hall-Héroult Aluminum Smelting:** Because $\ce{Al^{3+}}$ cannot reduce in water, purified $\ce{Al2O3}$ is dissolved in molten cryolite ($\ce{Na3AlF6}$) at $960^\circ\mathrm{C}$ and electrolyzed with consumable carbon anodes ($\ce{2 Al2O3 + 3 C(s) -> 4 Al(l) + 3 CO2(g)}$), lowering cell voltage from $2.2\;\mathrm{V}$ to $\sim 1.2\;\mathrm{V}$ (operating at $4.2\text{ to }4.5\;\mathrm{V}$ including $iR$ drop).
3. **Copper Electrorefining:** Impure blister copper serves as the **anode** in aqueous $\ce{CuSO4}/\ce{H2SO4}$ at low controlled voltage ($\sim 0.3\;\mathrm{V}$). Active impurities ($\ce{Zn}$, $\ce{Fe}$) oxidize into solution but never plate at the cathode, while noble metals ($\ce{Ag}$, $\ce{Au}$, $\ce{Pt}$) remain unoxidized and fall as valuable **anode slime**, yielding $99.99\%$ pure cathode copper.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-3-ex1',
          number: '19.3.1',
          title: String.raw`Copper Electroplating Mass and Anodic $\ce{O2(g)}$ Gas Volume via Faraday's Law`,
          promptTex: String.raw`A steady current of $I = 4.50\;\mathrm{A}$ flows for $40.0\;\mathrm{min}$ ($\varepsilon_I = 100\%$) through aqueous $\ce{CuSO4}$ ($M_{\ce{Cu}} = 63.55\;\mathrm{g\cdot mol^{-1}}$) with an inert $\ce{Pt}$ anode evolving $\ce{O2(g)}$. Calculate (a) the mass of $\ce{Cu}$ plated at the cathode and (b) the volume of dry $\ce{O2(g)}$ collected at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{atm}$.`,
          stepsNote: String.raw`Convert $40.0\;\mathrm{min}$ to seconds ($2400\;\mathrm{s}$); note $n = 2$ per $\ce{Cu}$ and $n = 4$ per $\ce{O2}$ ($\ce{2 H2O -> O2 + 4 H+ + 4 e-}$).`,
          solutionTex: String.raw`**Total Charge and Electron Moles:**
$$Q = I t = (4.50\;\mathrm{A})(2400\;\mathrm{s}) = 1.080 \times 10^4\;\mathrm{C} \implies n_{e^-} = \dfrac{1.080 \times 10^4}{96{,}485} = 0.1119\;\mathrm{mol}\;e^-$$

**(a) Mass of Copper Deposited ($n = 2$):**
$$n_{\ce{Cu}} = \dfrac{0.1119}{2} = 0.05597\;\mathrm{mol} \implies m_{\ce{Cu}} = (0.05597)(63.55) = 3.56\;\mathrm{g}$$

**(b) Volume of $\ce{O2(g)}$ Evolved ($n = 4$):**
$$n_{\ce{O2}} = \dfrac{0.1119}{4} = 0.02798\;\mathrm{mol} \implies V_{\ce{O2}} = \dfrac{(0.02798)(0.082057)(298.15)}{1.00} = 0.685\;\mathrm{L}$$`,
        },
        {
          id: 'chem-19-3-ex2',
          number: '19.3.2',
          title: String.raw`Chlor-Alkali Brine Membrane Cell Production of $\ce{Cl2}$ and $\ce{NaOH}$`,
          promptTex: String.raw`A pilot chlor-alkali membrane cell operates at $I = 100.0\;\mathrm{A}$ for $2.00\;\mathrm{h}$ with Faradaic current efficiency $\varepsilon_I = 96.0\%$. Calculate the masses of $\ce{Cl2}$ ($M = 70.90\;\mathrm{g\cdot mol^{-1}}$) and $\ce{NaOH}$ ($M = 40.00\;\mathrm{g\cdot mol^{-1}}$) produced.`,
          stepsNote: String.raw`Net reaction $\ce{2 Cl- + 2 H2O -> Cl2(g) + H2(g) + 2 OH-}$ transfers $2\;e^-$ per $\ce{Cl2}$ and $1\;e^-$ per $\ce{NaOH}$.`,
          solutionTex: String.raw`Effective charge over $t = (2.00)(3600) = 7200\;\mathrm{s}$:
$$Q_{\mathrm{eff}} = (0.960)(100.0\;\mathrm{A})(7200\;\mathrm{s}) = 6.912 \times 10^5\;\mathrm{C} \implies n_{e^-,\mathrm{eff}} = \dfrac{6.912 \times 10^5}{96{,}485} = 7.16\;\mathrm{mol}$$
- **Chlorine gas ($n = 2$):** $m_{\ce{Cl2}} = \left(\dfrac{7.16}{2}\right)(70.90) = 254.0\;\mathrm{g}$.
- **Sodium hydroxide ($n = 1$):** $m_{\ce{NaOH}} = (7.16)(40.00) = 286.6\;\mathrm{g}$.`,
        },
        {
          id: 'chem-19-3-ex3',
          number: '19.3.3',
          title: String.raw`Hall-Héroult Aluminum Smelting Specific Energy Consumption and Carbon Anode Mass`,
          promptTex: String.raw`An industrial Hall-Héroult pot produces molten $\ce{Al}$ ($M = 26.98\;\mathrm{g\cdot mol^{-1}}$, $n = 3$) at cell voltage $V_{\mathrm{applied}} = 4.50\;\mathrm{V}$ and current efficiency $\varepsilon_I = 92.0\%$. Per $1.00\;\mathrm{kg}$ of aluminum produced, calculate (a) the total electric charge required, (b) the specific electrical energy consumption in $\mathrm{kWh\cdot kg^{-1}}$, and (c) the stoichiometric minimum mass of carbon anode consumed ($\ce{2 Al2O3 + 3 C -> 4 Al + 3 CO2}$).`,
          stepsNote: String.raw`Divide ideal charge by $\varepsilon_I = 0.920$ to find real charge, then multiply by $V_{\mathrm{applied}}$ and divide by $3.60 \times 10^6\;\mathrm{J\cdot kWh^{-1}}$.`,
          solutionTex: String.raw`**(a) Charge per $1.00\;\mathrm{kg}$ $\ce{Al}$ ($n_{\ce{Al}} = \dfrac{1000}{26.98} = 37.06\;\mathrm{mol}$):**
$$Q_{\mathrm{real}} = \dfrac{3\,n_{\ce{Al}} F}{\varepsilon_I} = \dfrac{(3)(37.06)(96{,}485)}{0.920} = 1.166 \times 10^7\;\mathrm{C}$$

**(b) Specific Electrical Energy Consumption:**
$$w_e = \dfrac{(1.166 \times 10^7\;\mathrm{C})(4.50\;\mathrm{V})}{3.60 \times 10^6\;\mathrm{J\cdot kWh^{-1}}} = 14.58\;\mathrm{kWh\cdot kg^{-1}}$$

**(c) Theoretical Carbon Anode Consumed ($0.75\;\mathrm{mol}\;\ce{C}$ per $\mathrm{mol}\;\ce{Al}$):**
$$m_{\ce{C}} = (0.75)(37.06\;\mathrm{mol})(12.011\;\mathrm{g\cdot mol^{-1}}) = 334\;\mathrm{g}\;\ce{C}\text{ per }\mathrm{kg}\;\ce{Al}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-3-pp1',
          number: '19.3.1',
          title: String.raw`Electroplating Thickness of Chromium from Chromate Bath`,
          difficulty: 'Foundational',
          promptTex: String.raw`A steel bumper of surface area $A = 120\;\mathrm{cm^2}$ is plated with chromium ($\rho = 7.19\;\mathrm{g\cdot cm^{-3}}$, $M = 52.00\;\mathrm{g\cdot mol^{-1}}$) from an acidic $\ce{CrO4^{2-}}$ bath ($\ce{CrO4^{2-} + 8 H+ + 6 e- -> Cr(s) + 4 H2O}$, $n = 6$) at $I = 8.00\;\mathrm{A}$ for $30.0\;\mathrm{min}$ with $85.0\%$ current efficiency. Calculate the mass plated and average coating thickness in $\mu\mathrm{m}$.`,
          hintTex: String.raw`Compute $m = \dfrac{\varepsilon_I I t M}{6 F}$, then thickness $d = \dfrac{m}{\rho A}$ (convert $\mathrm{cm}$ to $\mu\mathrm{m}$ by multiplying by $10^4$).`,
          solutionTex: String.raw`$$m_{\ce{Cr}} = \dfrac{(0.850)(8.00)(1800)(52.00)}{(6)(96{,}485)} = 1.10\;\mathrm{g}$$
$$d = \dfrac{1.10\;\mathrm{g}}{(7.19\;\mathrm{g\cdot cm^{-3}})(120\;\mathrm{cm^2})} = 1.27 \times 10^{-3}\;\mathrm{cm} = 12.7\;\mu\mathrm{m}$$`,
        },
        {
          id: 'chem-19-3-pp2',
          number: '19.3.2',
          title: String.raw`Three Electrolytic Cells Connected in Series`,
          difficulty: 'Standard',
          promptTex: String.raw`Three cells containing aqueous $\ce{AgNO3}$ ($n = 1$), aqueous $\ce{CuSO4}$ ($n = 2$), and molten $\ce{Al2O3}$ ($n = 3$) are wired in electrical **series** so identical charge passes through all three. If $2.158\;\mathrm{g}$ of $\ce{Ag}$ ($M = 107.87\;\mathrm{g\cdot mol^{-1}}$) deposits in the first cell, calculate the masses of $\ce{Cu}$ ($63.55$) and $\ce{Al}$ ($26.98$) deposited in the other two cells.`,
          hintTex: String.raw`Series cells share identical $n_{e^-} = \dfrac{m_{\ce{Ag}}}{M_{\ce{Ag}}} = 0.0200\;\mathrm{mol}\;e^-$.`,
          solutionTex: String.raw`$$n_{e^-} = \dfrac{2.158}{107.87} = 0.02001\;\mathrm{mol}\;e^-$$
$$m_{\ce{Cu}} = \left(\dfrac{0.02001}{2}\right)(63.55) = 0.636\;\mathrm{g}, \qquad m_{\ce{Al}} = \left(\dfrac{0.02001}{3}\right)(26.98) = 0.180\;\mathrm{g}$$`,
        },
        {
          id: 'chem-19-3-pp3',
          number: '19.3.3',
          title: String.raw`Deriving Specific Electrical Energy Consumption $w_e$ in $\mathrm{kWh\cdot kg^{-1}}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from electrical energy $W_e = V_{\mathrm{applied}} Q$ (in $\mathrm{J}$) and Faraday's law $m = \dfrac{\varepsilon_I Q M}{n F}$ (with $M$ in $\mathrm{g\cdot mol^{-1}}$), derive the industrial specific energy consumption formula $w_e = \dfrac{n F V_{\mathrm{applied}}}{3.60 \times 10^3\,\varepsilon_I M}$ (in $\mathrm{kWh\cdot kg^{-1}}$) and show that $w_e$ is independent of the operating time $t$ and total current $I$ (except indirectly through $V_{\mathrm{applied}}$).`,
          hintTex: String.raw`Convert mass $m$ to kilograms ($m_{\mathrm{kg}} = 10^{-3} m$) and joules to kilowatt-hours ($1\;\mathrm{kWh} = 3.60 \times 10^6\;\mathrm{J}$).`,
          solutionTex: String.raw`From Faraday's law, the mass of product in kilograms is $m_{\mathrm{kg}} = \dfrac{10^{-3}\,\varepsilon_I Q M}{n F}$, while the electrical energy consumed in kilowatt-hours is $E_{\mathrm{kWh}} = \dfrac{V_{\mathrm{applied}} Q}{3.60 \times 10^6}$. Dividing $E_{\mathrm{kWh}}$ by $m_{\mathrm{kg}}$ cancels total charge $Q = I t$ identically:
$$w_e = \dfrac{E_{\mathrm{kWh}}}{m_{\mathrm{kg}}} = \dfrac{V_{\mathrm{applied}} Q}{3.60 \times 10^6} \cdot \dfrac{n F}{10^{-3}\,\varepsilon_I Q M} = \dfrac{n F V_{\mathrm{applied}}}{3.60 \times 10^3\,\varepsilon_I M}$$
Thus specific energy cost depends solely on applied cell voltage $V_{\mathrm{applied}}$, current efficiency $\varepsilon_I$, and the charge-to-mass ratio $\dfrac{n}{M}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Faraday Electrolysis Mass with Current Efficiency',
          formulaTex: String.raw`Q = I t, \qquad m = \dfrac{\varepsilon_I I t M}{n F}`,
          conditionNote: String.raw`Always convert time $t$ to seconds and confirm electrons $n$ per product mole.`,
        },
        {
          name: 'Applied Electrolytic Cell Voltage',
          formulaTex: String.raw`V_{\mathrm{applied}} = |E_{\mathrm{cell}}| + |\eta_a| + |\eta_c| + I R_{\mathrm{sol}}`,
          conditionNote: String.raw`Overpotential $\eta$ explains kinetic selectivity (e.g., $\ce{Cl2}$ over $\ce{O2}$ in brine).`,
        },
        {
          name: 'Industrial Specific Energy Consumption',
          formulaTex: String.raw`w_e = \dfrac{n F V_{\mathrm{applied}}}{3.60 \times 10^3\,\varepsilon_I M}\;\;(\mathrm{kWh\cdot kg^{-1}})`,
          conditionNote: String.raw`Molar mass $M$ in $\mathrm{g\cdot mol^{-1}}$, $F = 96{,}485\;\mathrm{C\cdot mol^{-1}}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting to convert electrolysis time from minutes or hours into seconds before computing $Q = I t$.`,
        String.raw`Using $n = 2$ instead of $n = 4$ for anodic $\ce{O2(g)}$ evolution ($\ce{2 H2O -> O2 + 4 H+ + 4 e-}$).`,
        String.raw`Predicting aqueous $\ce{NaCl}$ electrolysis gives $\ce{Na(s)}$ at the cathode or $\ce{O2(g)}$ at the anode while ignoring water reduction and $\ce{O2}$ overpotential.`,
      ],
    },
    {
      id: 'chem-19-4',
      chapterNumber: 19,
      sectionCode: '19.4',
      title: String.raw`Pourbaix ($E_{\mathrm{SHE}}$ vs. $\mathrm{pH}$) Diagrams, Water Stability Limits, and Corrosion Engineering`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-18-4', 'chem-19-2'],
      toolConnections: [
        {
          pageId: 'pourbaix-diagram',
          label: 'Pourbaix Diagrams & 3D Stability Landscape',
          context: String.raw`Explore $E_{\mathrm{SHE}}$ vs. $\mathrm{pH}$ corrosion, immunity, and passivation regions for $\ce{Fe}$, $\ce{Cu}$, and $\ce{Al}$.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Gibbs-Nernst Differentials',
          context: String.raw`Derive horizontal, vertical, and sloped Pourbaix boundary equations $E(\mathrm{pH})$ from coupled Nernst-$K_{\mathrm{sp}}$ equilibria.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct and read **Pourbaix ($E_{\mathrm{SHE}}$ vs. $\mathrm{pH}$) diagrams**, classifying horizontal (redox-only), vertical ($\mathrm{pH}$-only precipitation/acid-base), and sloped ($\dfrac{dE}{d\mathrm{pH}} = -\dfrac{m}{n}\cdot 0.05916\;\mathrm{V}$) phase boundaries.`,
        String.raw`Map the thermodynamic **stability window of water** ($E_{\mathrm{upper}} = 1.229 - 0.05916\,\mathrm{pH}$, $E_{\mathrm{lower}} = -0.05916\,\mathrm{pH}$) and identify **immunity**, **corrosion**, and **passivation** zones for iron and aluminum.`,
        String.raw`Explain electrochemical **rusting of iron**, differential aeration, and practical corrosion prevention (sacrificial **cathodic protection**, impressed current, and oxide passivation) quantitatively.`,
      ],
      overviewTex: String.raw`A **Pourbaix diagram** maps the thermodynamically dominant species of an element across both electrode potential ($E_{\mathrm{SHE}}$) and solution acidity ($\mathrm{pH}$), serving as the phase diagram of aqueous electrochemistry. Overlaying the diagonal stability band of liquid water immediately predicts which oxidants or reductants decompose water and partitions every structural metal into zones of **immunity**, active **corrosion**, and protective **passivation**.`,
      lectureBlocks: [
        {
          id: 'chem-19-4-b1',
          heading: String.raw`1. Constructing Pourbaix Boundaries: Horizontal, Vertical, and Sloped Lines`,
          bodyTex: String.raw`Every line on a Pourbaix diagram ($E_{\mathrm{SHE}}$ vs. $\mathrm{pH}$ at $298.15\;\mathrm{K}$, drawn for a fixed dissolved metal threshold such as $10^{-6}\;\mathrm{M}$) represents an equilibrium between two adjacent species and falls into exactly one of three geometric classes:
1. **Horizontal line (pure electron transfer, $m = 0\;\ce{H+}$, $n > 0\;e^-$):** Independent of $\mathrm{pH}$ (e.g., $\ce{Fe^{2+} + 2 e- <=> Fe(s)}$ at $E = E^\circ + \dfrac{0.05916}{2}\log_{10}[\ce{Fe^{2+}}]$, or $\ce{Fe^{3+} + e- <=> Fe^{2+}}$ at $E = +0.771\;\mathrm{V}$).
2. **Vertical line (pure acid-base or precipitation, $n = 0\;e^-$):** Independent of $E$ (e.g., $\ce{Fe^{3+} + 3 H2O <=> Fe(OH)3(s) + 3 H+}$ fixed strictly by $K_{\mathrm{sp}}(\ce{Fe(OH)3})$ and $[\ce{Fe^{3+}}]$).
3. **Sloped line (coupled proton-electron transfer, $\ce{Ox + m H+ + n e- <=> Red}$):** Applying Nernst yields a straight line with exact negative slope:
$$E = E^\circ - \dfrac{0.05916\,m}{n}\,\mathrm{pH} + \dfrac{0.05916}{n}\log_{10}\!\left(\dfrac{[\ce{Ox}]}{[\ce{Red}]}\right), \qquad \dfrac{dE}{d\mathrm{pH}} = -\left(\dfrac{m}{n}\right)0.05916\;\mathrm{V\cdot pH^{-1}}$$
Whenever three phases meet at a **triple point**, all three boundary equations intersect simultaneously at a single $(\mathrm{pH}, E)$ coordinate.`,
        },
        {
          id: 'chem-19-4-b2',
          heading: '2. Water Stability Window and Immunity, Corrosion, and Passivation Regions',
          bodyTex: String.raw`Liquid water is thermodynamically stable only between two parallel diagonal lines of slope $-0.05916\;\mathrm{V\cdot pH^{-1}}$ (at $P_{\ce{O2}} = P_{\ce{H2}} = 1\;\mathrm{bar}$, $298.15\;\mathrm{K}$):
- **Upper limit ($\ce{O2}$ evolution, $\ce{O2 + 4 H+ + 4 e- <=> 2 H2O}$, $m = n = 4$):** $E_{\mathrm{upper}} = +1.229 - 0.05916\,\mathrm{pH}$. Any oxidant sitting **above** this line (e.g., $\ce{MnO4-}$, $\ce{F2}$, $\ce{Ce^{4+}}$) can thermodynamically oxidize water to $\ce{O2(g)}$.
- **Lower limit ($\ce{H2}$ evolution, $\ce{2 H+ + 2 e- <=> H2}$, $m = n = 2$):** $E_{\mathrm{lower}} = 0.000 - 0.05916\,\mathrm{pH}$. Any metal sitting **below** this line (e.g., $\ce{Fe}$, $\ce{Zn}$, $\ce{Al}$) can thermodynamically reduce water to $\ce{H2(g)}$.

Across a metal Pourbaix diagram, three operational zones govern engineering durability:
- **Immunity:** Solid bare metal ($\ce{M(s)}$) is thermodynamically stable at sufficiently negative $E$; corrosion is thermodynamically impossible.
- **Corrosion:** Soluble aquated ions ($\ce{Fe^{2+}}$, $\ce{Fe^{3+}}$, or amphoteric $\ce{Al(OH)4-}$ at high $\mathrm{pH}$) are stable, so the metal dissolves continuously.
- **Passivation:** An insoluble surface oxide or hydroxide ($\ce{Fe2O3}$, $\ce{Al2O3}$, $\ce{Cr2O3}$) is the stable phase; if the film is dense and adherent (as on aluminum or stainless steel), it kinetically seals the metal from further attack.`,
        },
        {
          id: 'chem-19-4-b3',
          heading: '3. Electrochemical Mechanism of Rusting and Corrosion Prevention',
          bodyTex: String.raw`Iron rusting is a miniature short-circuited galvanic cell operating across a single wet steel surface:
- **Anodic pit (oxygen-poor interior):** $\ce{Fe(s) -> Fe^{2+}(aq) + 2 e-}$ ($E^\circ = -0.447\;\mathrm{V}$).
- **Cathodic rim (oxygen-rich water-droplet edge):** $\ce{O2(g) + 4 H+(aq) + 4 e- -> 2 H2O(l)}$ ($+0.815\;\mathrm{V}$ at $\mathrm{pH} = 7$), creating **differential-aeration corrosion** where iron dissolves deepest beneath oxygen-starved crevices and paint blisters.
- **Rust deposition:** Dissolved $\ce{Fe^{2+}}$ migrates outward, oxidizes further to $\ce{Fe^{3+}}$, and precipitates as porous hydrated iron(III) oxide ($\ce{Fe2O3\cdot xH2O}$), which flakes off and fails to passivate the steel.

Four industrial defenses counter corrosion:
- **Sacrificial Cathodic Protection:** Bolting a more active metal anode ($\ce{Zn}$, $-0.763\;\mathrm{V}$; or $\ce{Mg}$, $-2.37\;\mathrm{V}$) to a steel hull or pipeline polarizes the steel negatively into its **immunity zone** while the sacrificial block corrodes away instead.
- **Impressed Current Cathodic Protection ($\mathrm{ICCP}$):** A DC rectifier pumps electrons continuously onto buried pipelines from an inert auxiliary anode.
- **Alloying for Passivation:** Adding $\ge 11\%\;\ce{Cr}$ to steel forms an invisible, self-healing $\ce{Cr2O3}$ passive layer (stainless steel).
- **Barrier Coatings and Galvanization:** Zinc coating (**galvanizing**) protects steel both as a physical barrier and sacrificially even when scratched, whereas tin plating protects only while intact (once scratched, exposed steel becomes the anode relative to nobler $\ce{Sn}$, accelerating rust).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-4-ex1',
          number: '19.4.1',
          title: String.raw`Computing Exact Iron Pourbaix Boundaries and the $\ce{Fe^{3+}}/\ce{Fe^{2+}}/\ce{Fe(OH)3}$ Triple Point`,
          promptTex: String.raw`For the iron-water Pourbaix diagram at $298.15\;\mathrm{K}$ using dissolved-ion criterion $[\ce{Fe^{2+}}] = [\ce{Fe^{3+}}] = 1.0 \times 10^{-6}\;\mathrm{M}$, $E^\circ(\ce{Fe^{2+}/Fe}) = -0.447\;\mathrm{V}$, $E^\circ(\ce{Fe^{3+}/Fe^{2+}}) = +0.771\;\mathrm{V}$, and $K_{\mathrm{sp}}(\ce{Fe(OH)3}) = 2.8 \times 10^{-39}$, derive the exact equations for (a) the $\ce{Fe^{2+}/Fe}$ immunity line, (b) the vertical $\ce{Fe^{3+}/Fe(OH)3}$ precipitation boundary, and (c) the sloped $\ce{Fe(OH)3/Fe^{2+}}$ boundary, verifying they intersect cleanly at the triple point.`,
          stepsNote: String.raw`Express $[\ce{Fe^{3+}}] = \dfrac{K_{\mathrm{sp}}}{[\ce{OH-}]^3} = \dfrac{K_{\mathrm{sp}}}{K_w^3}[\ce{H+}]^3$ to convert the $\ce{Fe^{3+}/Fe^{2+}}$ Nernst equation into the sloped $\ce{Fe(OH)3/Fe^{2+}}$ line.`,
          solutionTex: String.raw`**(a) Horizontal Immunity Boundary ($\ce{Fe^{2+} + 2 e- <=> Fe(s)}$):**
$$E = -0.447 + \dfrac{0.05916}{2}\log_{10}(1.0 \times 10^{-6}) = -0.624\;\mathrm{V}$$

**(b) Vertical Precipitation Boundary ($\ce{Fe^{3+}} \leftrightarrow \ce{Fe(OH)3(s)}$ at $[\ce{Fe^{3+}}] = 1.0 \times 10^{-6}\;\mathrm{M}$):**
$$[\ce{OH-}] = \left(\dfrac{2.8 \times 10^{-39}}{1.0 \times 10^{-6}}\right)^{1/3} = 1.41 \times 10^{-11}\;\mathrm{M} \implies \mathrm{pOH} = 10.85 \implies \mathrm{pH} = 3.15$$

**(c) Sloped Boundary ($\ce{Fe(OH)3(s) + 3 H+ + e- <=> Fe^{2+} + 3 H2O}$, $m = 3$, $n = 1$):**
With $\dfrac{K_{\mathrm{sp}}}{K_w^3} = \dfrac{2.8 \times 10^{-39}}{1.0 \times 10^{-42}} = 2.8 \times 10^3$ ($\log_{10} = 3.447$):
$$E = 0.771 + 0.05916\log_{10}\!\left(\dfrac{2.8 \times 10^3\,[\ce{H+}]^3}{1.0 \times 10^{-6}}\right) = 0.771 + 0.05916(9.447) - 3(0.05916)\,\mathrm{pH}$$
$$E = 1.330 - 0.1775\,\mathrm{pH}$$
**Triple-Point Verification:** Plugging $\mathrm{pH} = 3.15$ into the sloped line gives $E = 1.330 - (0.1775)(3.15) = +0.771\;\mathrm{V}$, matching the horizontal $\ce{Fe^{3+}/Fe^{2+}}$ boundary identically.`,
        },
        {
          id: 'chem-19-4-ex2',
          number: '19.4.2',
          title: String.raw`Evaluating Oxidant Stability Against the Water Pourbaix Window at $\mathrm{pH} = 7.00$`,
          promptTex: String.raw`Compute the upper ($\ce{O2/H2O}$) and lower ($\ce{H+/H2}$) boundaries of water's stability window at $\mathrm{pH} = 7.00$ ($298.15\;\mathrm{K}$). Then test whether aqueous permanganate ($\ce{MnO4- + 8 H+ + 5 e- -> Mn^{2+} + 4 H2O}$, $E^\circ = +1.507\;\mathrm{V}$) is thermodynamically capable of oxidizing neutral water at $\mathrm{pH} = 7.00$ when $[\ce{MnO4-}] = [\ce{Mn^{2+}}]$.`,
          stepsNote: String.raw`Compare $E(\ce{MnO4-/Mn^{2+}})$ at $\mathrm{pH} = 7.00$ directly against $E_{\mathrm{upper}}(\ce{O2/H2O})$ at $\mathrm{pH} = 7.00$.`,
          solutionTex: String.raw`**Water Stability Window at $\mathrm{pH} = 7.00$:**
$$E_{\mathrm{upper}} = 1.229 - (0.05916)(7.00) = +0.815\;\mathrm{V}, \qquad E_{\mathrm{lower}} = 0.000 - (0.05916)(7.00) = -0.414\;\mathrm{V}$$

**Permanganate Potential at $\mathrm{pH} = 7.00$ ($m = 8$, $n = 5$):**
$$E(\ce{MnO4-/Mn^{2+}}) = 1.507 - \dfrac{8}{5}(0.05916)(7.00) = 1.507 - 0.663 = +0.844\;\mathrm{V}$$
Because $+0.844\;\mathrm{V} > +0.815\;\mathrm{V}$, $\ce{MnO4-}$ still lies above water's upper stability limit even at $\mathrm{pH} = 7.00$; aqueous $\ce{KMnO4}$ solutions slowly decompose into $\ce{MnO2}$ and $\ce{O2}$ unless kept cold and dark (kinetic persistence).`,
        },
        {
          id: 'chem-19-4-ex3',
          number: '19.4.3',
          title: String.raw`Sacrificial Magnesium Anode Lifetime for a Buried Steel Pipeline`,
          promptTex: String.raw`A buried steel pipeline requires a continuous cathodic protection current of $I = 0.250\;\mathrm{A}$ to keep its potential inside the iron immunity zone ($E < -0.85\;\mathrm{V}$ vs. $\ce{Cu/CuSO4}$). A $15.0\;\mathrm{kg}$ sacrificial magnesium anode ($M = 24.31\;\mathrm{g\cdot mol^{-1}}$, $n = 2$) operates at $50.0\%$ current efficiency (the remaining $50\%$ lost to local self-corrosion). Estimate the service lifetime of the anode in years.`,
          stepsNote: String.raw`Compute total useful charge $Q_{\mathrm{useful}} = 0.500\,n_{\ce{Mg}}\,(2F)$ and divide by $I = 0.250\;\mathrm{C\cdot s^{-1}}$.`,
          solutionTex: String.raw`Moles of magnesium in the $15.0\;\mathrm{kg}$ block:
$$n_{\ce{Mg}} = \dfrac{15{,}000\;\mathrm{g}}{24.31\;\mathrm{g\cdot mol^{-1}}} = 617.0\;\mathrm{mol}$$
Useful protective charge delivered:
$$Q_{\mathrm{useful}} = (0.500)(2)(617.0)(96{,}485) = 5.953 \times 10^7\;\mathrm{C}$$
Service lifetime ($1\;\mathrm{yr} = 3.156 \times 10^7\;\mathrm{s}$):
$$t = \dfrac{5.953 \times 10^7\;\mathrm{C}}{0.250\;\mathrm{A}} = 2.381 \times 10^8\;\mathrm{s} = 7.5\;\mathrm{years}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-4-pp1',
          number: '19.4.1',
          title: String.raw`Pourbaix Slope and Potential of Permanganate at $\mathrm{pH} = 3.00$`,
          difficulty: 'Foundational',
          promptTex: String.raw`For $\ce{MnO4-(aq) + 8 H+(aq) + 5 e- -> Mn^{2+}(aq) + 4 H2O(l)}$ ($E^\circ = +1.507\;\mathrm{V}$), compute the Pourbaix slope $\dfrac{dE}{d\mathrm{pH}}$ at $298.15\;\mathrm{K}$ and the formal potential at $\mathrm{pH} = 3.00$ when $[\ce{MnO4-}] = [\ce{Mn^{2+}}]$.`,
          hintTex: String.raw`Substitute $m = 8$ and $n = 5$ into $\dfrac{dE}{d\mathrm{pH}} = -\left(\dfrac{m}{n}\right)0.05916\;\mathrm{V\cdot pH^{-1}}$.`,
          solutionTex: String.raw`$$\dfrac{dE}{d\mathrm{pH}} = -\dfrac{8}{5}(0.05916) = -0.0947\;\mathrm{V\cdot pH^{-1}}$$
$$E(\mathrm{pH} = 3.00) = 1.507 - (0.0947)(3.00) = +1.223\;\mathrm{V}$$`,
        },
        {
          id: 'chem-19-4-pp2',
          number: '19.4.2',
          title: String.raw`Shifting the Iron Pourbaix Triple Point at Higher Dissolved Metal Concentration`,
          difficulty: 'Standard',
          promptTex: String.raw`In Example 19.4.1, the $\ce{Fe^{3+}}/\ce{Fe^{2+}}/\ce{Fe(OH)3}$ triple point occurred at $\mathrm{pH} = 3.15$ for $[\ce{Fe^{3+}}] = 1.0 \times 10^{-6}\;\mathrm{M}$. Recompute the triple-point $\mathrm{pH}$ and potential $E$ if the diagram is drawn instead at $[\ce{Fe^{3+}}] = [\ce{Fe^{2+}}] = 1.0 \times 10^{-4}\;\mathrm{M}$ ($K_{\mathrm{sp}}(\ce{Fe(OH)3}) = 2.8 \times 10^{-39}$).`,
          hintTex: String.raw`Higher $[\ce{Fe^{3+}}]$ triggers $\ce{Fe(OH)3}$ precipitation at lower $\mathrm{pH}$; note $E$ stays locked on the horizontal $\ce{Fe^{3+}/Fe^{2+}}$ line.`,
          solutionTex: String.raw`$$[\ce{OH-}] = \left(\dfrac{2.8 \times 10^{-39}}{1.0 \times 10^{-4}}\right)^{1/3} = 3.04 \times 10^{-12}\;\mathrm{M} \implies \mathrm{pOH} = 11.52 \implies \mathrm{pH} = 2.48$$
Because $[\ce{Fe^{3+}}] = [\ce{Fe^{2+}}]$, the triple-point potential remains fixed at $E = +0.771\;\mathrm{V}$, shifting the $\ce{Fe(OH)3}$ passivation domain leftward by $-0.67\;\mathrm{pH}$ units.`,
        },
        {
          id: 'chem-19-4-pp3',
          number: '19.4.3',
          title: String.raw`Proving the $\mathrm{pH}$-Invariance of Water's $1.229\;\mathrm{V}$ Thermodynamic Stability Window`,
          difficulty: 'Derivation',
          promptTex: String.raw`Write the exact Nernst equations at $298.15\;\mathrm{K}$ for both $\ce{O2(g) + 4 H+(aq) + 4 e- <=> 2 H2O(l)}$ ($E^\circ = +1.229\;\mathrm{V}$) and $\ce{2 H+(aq) + 2 e- <=> H2(g)}$ ($E^\circ = 0.000\;\mathrm{V}$) at arbitrary gas pressures $P_{\ce{O2}}$ and $P_{\ce{H2}}$. Subtract them to prove that the width $\Delta E_{\mathrm{water}} = E_{\mathrm{upper}} - E_{\mathrm{lower}}$ is strictly independent of $\mathrm{pH}$ and equals $1.229\;\mathrm{V}$ at $1\;\mathrm{bar}$.`,
          hintTex: String.raw`Verify that both half-reactions have identical $\dfrac{m}{n} = 1$ proton-to-electron ratios.`,
          solutionTex: String.raw`For oxygen reduction ($m = 4$, $n = 4$):
$$E_{\mathrm{upper}} = 1.229 + \dfrac{0.05916}{4}\log_{10}\!\left(P_{\ce{O2}}[\ce{H+}]^4\right) = 1.229 - 0.05916\,\mathrm{pH} + \dfrac{0.05916}{4}\log_{10} P_{\ce{O2}}$$
For hydrogen evolution ($m = 2$, $n = 2$):
$$E_{\mathrm{lower}} = 0.000 + \dfrac{0.05916}{2}\log_{10}\!\left(\dfrac{[\ce{H+}]^2}{P_{\ce{H2}}}\right) = -0.05916\,\mathrm{pH} - \dfrac{0.05916}{2}\log_{10} P_{\ce{H2}}$$
Subtracting eliminates $\mathrm{pH}$ identically:
$$\Delta E_{\mathrm{water}} = E_{\mathrm{upper}} - E_{\mathrm{lower}} = 1.229 + \dfrac{0.05916}{4}\log_{10}\!\left(P_{\ce{O2}} P_{\ce{H2}}^2\right)$$
At $P_{\ce{O2}} = P_{\ce{H2}} = 1\;\mathrm{bar}$, $\Delta E_{\mathrm{water}} = 1.229\;\mathrm{V}$ at every $\mathrm{pH}$ because net water splitting ($\ce{2 H2O -> 2 H2 + O2}$) involves zero net $\ce{H+}$ or $\ce{OH-}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Pourbaix Sloped Boundary',
          formulaTex: String.raw`\dfrac{dE}{d\mathrm{pH}} = -\left(\dfrac{m}{n}\right)0.05916\;\mathrm{V\cdot pH^{-1}} \qquad (298.15\;\mathrm{K})`,
          conditionNote: String.raw`For $\ce{Ox + m H+ + n e- <=> Red}$; horizontal when $m = 0$, vertical when $n = 0$.`,
        },
        {
          name: 'Water Thermodynamic Stability Window ($298.15\\;\\mathrm{K}$)',
          formulaTex: String.raw`-0.05916\,\mathrm{pH} \le E_{\mathrm{SHE}} \le 1.229 - 0.05916\,\mathrm{pH}`,
          conditionNote: String.raw`At $P_{\ce{H2}} = P_{\ce{O2}} = 1\;\mathrm{bar}$; window width is strictly $1.229\;\mathrm{V}$ at all $\mathrm{pH}$.`,
        },
        {
          name: 'Sacrificial Anode Lifetime',
          formulaTex: String.raw`t = \dfrac{\varepsilon_I n F m_{\mathrm{anode}}}{I M_{\mathrm{anode}}}`,
          conditionNote: String.raw`Anode metal must have a more negative $E^\circ$ than the protected structure.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming a metal sitting inside a Pourbaix passivation zone never corrodes; if the oxide film is porous or cracked (like iron rust $\ce{Fe2O3\cdot xH2O}$), corrosion continues beneath the oxide.`,
        String.raw`Forgetting the stoichiometric $\dfrac{m}{n}$ ratio when computing Pourbaix slopes (e.g., $\ce{MnO4-/Mn^{2+}}$ has slope $-\dfrac{8}{5}(0.05916) = -0.0947\;\mathrm{V\cdot pH^{-1}}$, not $-0.05916$).`,
        String.raw`Confusing tin-plated steel with galvanized (zinc-plated) steel; scratching tin exposes steel as the anode, accelerating rust, whereas zinc sacrifices itself to protect steel.`,
      ],
    },
    {
      id: 'chem-19-5',
      chapterNumber: 19,
      sectionCode: '19.5',
      title: String.raw`Batteries, Fuel Cells, and Modern Electrochemical Energy Storage`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-13-2', 'chem-19-1', 'chem-19-2'],
      toolConnections: [
        {
          pageId: 'galvanic-cell',
          label: 'Galvanic Cell & Nernst Potentiometer',
          context: String.raw`Connect cell EMF, active-material stoichiometry, and terminal voltage behavior to practical battery design.`,
        },
      ],
      learningObjectives: [
        String.raw`Quantify core battery metrics: **loaded terminal voltage** ($V = E_{\mathrm{oc}} - I R_{\mathrm{int}}$), **theoretical specific capacity** ($q_{\mathrm{th}} = \dfrac{nF}{3.6\,M}$ in $\mathrm{mAh\cdot g^{-1}}$), **specific energy** ($\mathrm{Wh\cdot kg^{-1}}$), and **C-rate**.`,
        String.raw`Compare the electrode chemistry, voltage stability, and energy density of **alkaline**, **lead-acid**, and nonaqueous **lithium-ion** ($\ce{LiC6} \parallel \ce{LiCoO2}$ / $\ce{LiFePO4}$) intercalation cells.`,
        String.raw`Analyze **$\ce{H2}/\ce{O2}$ fuel cells** ($\mathrm{PEMFC}$ and $\mathrm{SOFC}$), explaining why their reversible efficiency $\eta_{\mathrm{rev}} = \dfrac{\Delta G^\circ}{\Delta H^\circ} = 83.0\%$ bypasses the thermal Carnot ceiling and computing real efficiency from polarization voltage.`,
      ],
      overviewTex: String.raw`Portable electronics, electric vehicles, and grid-scale renewables rely on engineered galvanic devices: **primary (single-use) batteries**, **secondary (rechargeable) batteries**, and continuous-feed **fuel cells**. Achieving high **specific energy** ($\mathrm{Wh\cdot kg^{-1}}$) requires maximizing both cell voltage $E_{\mathrm{cell}}$ and charge-to-mass ratio $\dfrac{n}{M}$, explaining why lightweight nonaqueous **lithium-ion** intercalation cells ($3.7\;\mathrm{V}$) dramatically outperform heavy aqueous **lead-acid** cells ($2.0\;\mathrm{V}$), while **fuel cells** convert fuel free energy directly into electricity without Carnot thermal losses.`,
      lectureBlocks: [
        {
          id: 'chem-19-5-b1',
          heading: String.raw`1. Battery Engineering Metrics: Specific Capacity, Specific Energy, and Internal Resistance`,
          bodyTex: String.raw`Four quantitative metrics govern every battery technology:
- **Theoretical Specific Capacity ($q_{\mathrm{th}}$, in $\mathrm{mAh\cdot g^{-1}}$):** Because $1\;\mathrm{mAh} = 3.60\;\mathrm{C}$, an active electrode (or active-material pair) of molar mass $M$ ($\mathrm{g\cdot mol^{-1}}$) transferring $n$ electrons stores:
$$q_{\mathrm{th}} = \dfrac{n F}{3.60\,M} = \dfrac{26{,}801\,n}{M}\;\mathrm{mAh\cdot g^{-1}}$$
- **Theoretical Specific Energy ($u_{\mathrm{th}}$, in $\mathrm{Wh\cdot kg^{-1}}$, numerically identical to $\mathrm{mWh\cdot g^{-1}}$):** Multiplying capacity by nominal cell voltage $V_{\mathrm{nom}}$ gives $u_{\mathrm{th}} = q_{\mathrm{th}}\,V_{\mathrm{nom}}$. Practical cells achieve $\sim 35\text{ to }50\%$ of $u_{\mathrm{th}}$ once casing, separator, electrolyte, and current collectors are included.
- **Loaded Terminal Voltage and Power:** Under discharge current $I$, internal ohmic and polarization resistance $R_{\mathrm{int}}$ drops terminal voltage:
$$V_{\mathrm{term}} = E_{\mathrm{oc}} - I R_{\mathrm{int}}, \qquad P_{\mathrm{load}} = I V_{\mathrm{term}} = I E_{\mathrm{oc}} - I^2 R_{\mathrm{int}}$$
- **C-Rate:** A discharge current of $1\mathrm{C}$ empties a battery's nominal capacity in $1\;\mathrm{h}$; $0.2\mathrm{C}$ takes $5\;\mathrm{h}$, while fast charging at $4\mathrm{C}$ delivers full capacity in $15\;\mathrm{min}$.`,
        },
        {
          id: 'chem-19-5-b2',
          heading: '2. Aqueous Batteries (Alkaline, Lead-Acid) vs. Nonaqueous Lithium-Ion Intercalation Cells',
          bodyTex: String.raw`Aqueous cells are capped below $\sim 2.0\;\mathrm{V}$ by water electrolysis, whereas nonaqueous organic carbonate electrolytes widen the voltage window past $4.2\;\mathrm{V}$:

$$\begin{array}{llcc}
\hline
\textbf{Battery System} & \textbf{Overall Discharge Reaction} & V_{\mathrm{nom}}\;(\mathrm{V}) & \textbf{Practical }\mathrm{Wh\cdot kg^{-1}} \\
\hline
\text{Alkaline (primary)} & \ce{Zn + 2 MnO2 + H2O -> ZnO + 2 MnO(OH)} & 1.50 & 110\text{ to }150 \\
\text{Lead-acid (secondary)} & \ce{Pb + PbO2 + 2 H2SO4 -> 2 PbSO4 + 2 H2O} & 2.04 & 35\text{ to }45 \\
\text{NiMH (secondary)} & \ce{MH + NiO(OH) -> M + Ni(OH)2} & 1.25 & 60\text{ to }100 \\
\text{Li-ion (}\ce{C6}/\ce{LiCoO2}\text{)} & \ce{Li_xC6 + Li_{1-x}CoO2 -> C6 + LiCoO2} & 3.70 & 200\text{ to }270 \\
\text{Li-ion (}\ce{C6}/\ce{LiFePO4}\text{)} & \ce{Li_xC6 + Li_{1-x}FePO4 -> C6 + LiFePO4} & 3.25 & 150\text{ to }190 \\
\hline
\end{array}$$

- **Lead-Acid Batteries:** Six $2.04\;\mathrm{V}$ cells in series produce a $12.2\text{ to }12.6\;\mathrm{V}$ automotive starter battery with very low $R_{\mathrm{int}}$ capable of delivering $> 300\;\mathrm{A}$ cranking bursts. Because discharge consumes $\ce{H2SO4}$ directly, electrolyte density drops proportionally with state of charge.
- **Lithium-Ion "Rocking-Chair" Cells:** Neither electrode undergoes destructive dissolution/plating; instead, $\ce{Li+}$ ions reversibly **intercalate** between layered graphite ($\ce{LiC6}$) and a transition-metal oxide ($\ce{LiCoO2}$, $\mathrm{NMC}$) or olivine phosphate ($\ce{LiFePO4}$) host across a nonaqueous $\ce{LiPF6}$ carbonate electrolyte, protected on the graphite surface by a lithium-conducting **solid-electrolyte interphase ($\mathrm{SEI}$)**.`,
        },
        {
          id: 'chem-19-5-b3',
          heading: String.raw`3. Fuel Cells ($\mathrm{PEMFC}$ and $\mathrm{SOFC}$): Bypassing the Carnot Limit`,
          bodyTex: String.raw`Unlike a sealed battery with fixed internal reactants, a **fuel cell** operates continuously as long as fuel ($\ce{H2}$, $\ce{CH3OH}$, $\ce{CH4}$) and oxidant ($\ce{O2}$ from air) flow across porous electrocatalytic electrodes. In a **Proton-Exchange Membrane Fuel Cell ($\mathrm{PEMFC}$)** using a hydrated sulfonated fluoropolymer membrane (Nafion, $80^\circ\mathrm{C}$):
- **Anode ($\mathrm{Pt}$):** $\ce{H2(g) -> 2 H+ + 2 e-}$.
- **Cathode ($\mathrm{Pt}$):** $\dfrac{1}{2}\ce{O2(g) + 2 H+ + 2 e- -> H2O(l)}$.
- **Net ($n = 2$):** $\ce{H2(g)} + \dfrac{1}{2}\ce{O2(g) -> H2O(l)}$ ($\Delta H^\circ = -285.83\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta G^\circ = -237.13\;\mathrm{kJ\cdot mol^{-1}}$, $E^\circ = +1.229\;\mathrm{V}$).

Because a fuel cell converts $\Delta G^\circ$ directly into electricity without burning fuel to high-temperature heat, it is **not restricted by the Carnot thermal efficiency** ($1 - \dfrac{T_c}{T_h}$). Instead, its **reversible thermodynamic efficiency** is:
$$\eta_{\mathrm{rev}} = \dfrac{\Delta G^\circ}{\Delta H^\circ} = \dfrac{-237.13}{-285.83} = 83.0\%$$
Defining the **thermoneutral voltage** $V_{\mathrm{th}} \equiv -\dfrac{\Delta H^\circ}{n F} = 1.481\;\mathrm{V}$, the real operating efficiency at loaded cell voltage $V_{\mathrm{cell}}$ (typically $0.65\text{ to }0.75\;\mathrm{V}$ due to slow cathode $\ce{O2}$-reduction overpotential, membrane ohmic losses, and high-current mass-transport limits) simplifies cleanly to:
$$\eta_{\mathrm{real}} = \varepsilon_f\,\dfrac{V_{\mathrm{cell}}}{V_{\mathrm{th}}}$$
where $\varepsilon_f$ is the fuel utilization fraction. High-temperature **Solid-Oxide Fuel Cells ($\mathrm{SOFC}$s, $700\text{ to }900^\circ\mathrm{C}$)** conduct $\ce{O^{2-}}$ through yttria-stabilized zirconia ($\mathrm{YSZ}$), eliminating expensive $\ce{Pt}$ catalysts and internally reforming natural gas.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-5-ex1',
          number: '19.5.1',
          title: String.raw`Theoretical Specific Capacity and Specific Energy: $\ce{LiC6}/\ce{LiCoO2}$ vs. Lead-Acid`,
          promptTex: String.raw`Compare the theoretical active-material specific capacity ($q_{\mathrm{th}}$ in $\mathrm{mAh\cdot g^{-1}}$) and theoretical specific energy ($u_{\mathrm{th}}$ in $\mathrm{Wh\cdot kg^{-1}}$) of (a) a lithium-ion couple ($\ce{LiCoO2}$, $M = 97.87\;\mathrm{g\cdot mol^{-1}}$ plus $\ce{C6}$, $M = 72.07\;\mathrm{g\cdot mol^{-1}}$, $n = 1$, $V_{\mathrm{nom}} = 3.70\;\mathrm{V}$) against (b) a lead-acid couple ($\ce{Pb} + \ce{PbO2} + 2\ce{H2SO4}$, $M_{\mathrm{tot}} = 207.2 + 239.2 + 196.16 = 642.56\;\mathrm{g\cdot mol^{-1}}$, $n = 2$, $V_{\mathrm{nom}} = 2.04\;\mathrm{V}$).`,
          stepsNote: String.raw`Apply $q_{\mathrm{th}} = \dfrac{n F}{3.60\,M_{\mathrm{pair}}}$ and $u_{\mathrm{th}} = q_{\mathrm{th}}\,V_{\mathrm{nom}}$.`,
          solutionTex: String.raw`**(a) Lithium-Ion Active Pair ($M_{\mathrm{pair}} = 97.87 + 72.07 = 169.94\;\mathrm{g\cdot mol^{-1}}$, $n = 1$):**
Individual electrode capacities: $q(\ce{LiCoO2}) = 273.8\;\mathrm{mAh\cdot g^{-1}}$, $q(\ce{C6}) = 371.9\;\mathrm{mAh\cdot g^{-1}}$.
Combined active-material pair:
$$q_{\mathrm{th}} = \dfrac{(1)(96{,}485)}{(3.60)(169.94)} = 157.7\;\mathrm{mAh\cdot g^{-1}}, \qquad u_{\mathrm{th}} = (157.7)(3.70) = 584\;\mathrm{Wh\cdot kg^{-1}}$$

**(b) Lead-Acid Active Pair ($M_{\mathrm{pair}} = 642.56\;\mathrm{g\cdot mol^{-1}}$, $n = 2$):**
$$q_{\mathrm{th}} = \dfrac{(2)(96{,}485)}{(3.60)(642.56)} = 83.4\;\mathrm{mAh\cdot g^{-1}}, \qquad u_{\mathrm{th}} = (83.4)(2.04) = 170\;\mathrm{Wh\cdot kg^{-1}}$$
Light molar mass and high $3.70\;\mathrm{V}$ potential give lithium-ion cells a **$3.4\times$** theoretical specific-energy advantage over lead-acid.`,
        },
        {
          id: 'chem-19-5-ex2',
          number: '19.5.2',
          title: String.raw`Internal Resistance Voltage Drop and Power Delivery of a Starter Battery`,
          promptTex: String.raw`A $12.60\;\mathrm{V}$ automotive lead-acid battery has internal resistance $R_{\mathrm{int}} = 0.015\;\Omega$. During engine cranking it supplies $I = 220\;\mathrm{A}$. Compute (a) the loaded terminal voltage $V_{\mathrm{term}}$, (b) useful electrical power $P_{\mathrm{load}}$ delivered to the starter motor vs. internal heat dissipation $P_{\mathrm{heat}}$, and (c) the theoretical maximum power $P_{\max}$ the battery can deliver.`,
          stepsNote: String.raw`Use $V_{\mathrm{term}} = E_{\mathrm{oc}} - I R_{\mathrm{int}}$, $P_{\mathrm{load}} = I V_{\mathrm{term}}$, $P_{\mathrm{heat}} = I^2 R_{\mathrm{int}}$, and $P_{\max} = \dfrac{E_{\mathrm{oc}}^2}{4 R_{\mathrm{int}}}$.`,
          solutionTex: String.raw`**(a) Loaded Terminal Voltage:**
$$V_{\mathrm{term}} = 12.60 - (220)(0.015) = 12.60 - 3.30 = 9.30\;\mathrm{V}$$

**(b) Starter Power vs. Internal Heating:**
$$P_{\mathrm{load}} = (220\;\mathrm{A})(9.30\;\mathrm{V}) = 2046\;\mathrm{W}, \qquad P_{\mathrm{heat}} = (220)^2(0.015) = 726\;\mathrm{W}$$

**(c) Maximum Possible Power Output (at $I = \dfrac{E_{\mathrm{oc}}}{2 R_{\mathrm{int}}} = 420\;\mathrm{A}$):**
$$P_{\max} = \dfrac{(12.60)^2}{(4)(0.015)} = 2646\;\mathrm{W}$$`,
        },
        {
          id: 'chem-19-5-ex3',
          number: '19.5.3',
          title: String.raw`Efficiency and Hydrogen Consumption Rate of a $100\;\mathrm{kW}$ $\mathrm{PEM}$ Fuel Cell Stack`,
          promptTex: String.raw`A $100\;\mathrm{kW}$ automotive $\ce{H2}/\ce{O2}$ $\mathrm{PEM}$ fuel cell stack operates at an individual cell voltage of $V_{\mathrm{cell}} = 0.72\;\mathrm{V}$ with $100\%$ fuel utilization ($\varepsilon_f = 1.00$). Using higher-heating-value thermoneutral voltage $V_{\mathrm{th}} = 1.481\;\mathrm{V}$, calculate (a) the overall electrical conversion efficiency $\eta_{\mathrm{real}}$ and (b) the required $\ce{H2(g)}$ mass flow rate in $\mathrm{g\cdot s^{-1}}$ ($M_{\ce{H2}} = 2.016\;\mathrm{g\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Total stack current summed across cells equals $\dfrac{P_{\mathrm{stack}}}{V_{\mathrm{cell}}}$ equivalent single-cell amperes; divide by $2F$ to get $\mathrm{mol}\;\ce{H2\cdot s^{-1}}$.`,
          solutionTex: String.raw`**(a) Overall Conversion Efficiency:**
$$\eta_{\mathrm{real}} = \dfrac{V_{\mathrm{cell}}}{V_{\mathrm{th}}} = \dfrac{0.72}{1.481} = 48.6\%$$
(Nearly double the $\sim 25\text{ to }30\%$ real efficiency of a gasoline internal combustion engine.)

**(b) Hydrogen Mass Flow Rate ($P = 1.00 \times 10^5\;\mathrm{W}$):**
Equivalent single-cell current $I_{\mathrm{eq}} = \dfrac{1.00 \times 10^5\;\mathrm{W}}{0.72\;\mathrm{V}} = 1.389 \times 10^5\;\mathrm{A}$:
$$\dot{n}_{\ce{H2}} = \dfrac{I_{\mathrm{eq}}}{2 F} = \dfrac{1.389 \times 10^5}{(2)(96{,}485)} = 0.720\;\mathrm{mol\cdot s^{-1}}$$
$$\dot{m}_{\ce{H2}} = (0.720\;\mathrm{mol\cdot s^{-1}})(2.016\;\mathrm{g\cdot mol^{-1}}) = 1.45\;\mathrm{g\cdot s^{-1}}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-5-pp1',
          number: '19.5.1',
          title: String.raw`Theoretical Specific Capacity of Lithium Iron Phosphate ($\ce{LiFePO4}$)`,
          difficulty: 'Foundational',
          promptTex: String.raw`Lithium iron phosphate ($\ce{LiFePO4}$, $M = 157.76\;\mathrm{g\cdot mol^{-1}}$) undergoes reversible $1$-electron de-intercalation ($\ce{LiFePO4 -> FePO4 + Li+ + e-}$). Calculate its theoretical specific capacity $q_{\mathrm{th}}$ in $\mathrm{mAh\cdot g^{-1}}$.`,
          hintTex: String.raw`Apply $q_{\mathrm{th}} = \dfrac{n F}{3.60\,M}$ with $n = 1$.`,
          solutionTex: String.raw`$$q_{\mathrm{th}} = \dfrac{(1)(96{,}485)}{(3.60)(157.76)} = 169.9\;\mathrm{mAh\cdot g^{-1}}$$`,
        },
        {
          id: 'chem-19-5-pp2',
          number: '19.5.2',
          title: String.raw`Sulfuric Acid Depletion in a Discharging Lead-Acid Battery`,
          difficulty: 'Standard',
          promptTex: String.raw`A single lead-acid cell contains $1.50\;\mathrm{L}$ of $4.50\;\mathrm{M}$ $\ce{H2SO4}$ when fully charged. If it delivers $25.0\;\mathrm{Ah}$ of charge via $\ce{Pb + PbO2 + 2 H2SO4 -> 2 PbSO4 + 2 H2O}$ ($n = 2$), calculate the final $\ce{H2SO4}$ molarity (neglecting slight volume change).`,
          hintTex: String.raw`Notice $2\;\mathrm{mol}$ $\ce{H2SO4}$ are consumed per $2\;\mathrm{mol}\;e^-$ ($1:1$ with electron moles); convert $25.0\;\mathrm{Ah}$ to coulombs by multiplying by $3600$.`,
          solutionTex: String.raw`$$n_{\ce{H2SO4},\mathrm{used}} = n_{e^-} = \dfrac{(25.0)(3600)}{96{,}485} = 0.933\;\mathrm{mol}$$
$$[\ce{H2SO4}]_{\mathrm{final}} = \dfrac{(1.50)(4.50) - 0.933}{1.50} = \dfrac{5.817}{1.50} = 3.88\;\mathrm{M}$$`,
        },
        {
          id: 'chem-19-5-pp3',
          number: '19.5.3',
          title: String.raw`Proving the Maximum Power Transfer Theorem for an Electrochemical Cell`,
          difficulty: 'Derivation',
          promptTex: String.raw`A battery of open-circuit voltage $E_{\mathrm{oc}}$ and internal resistance $R_{\mathrm{int}}$ drives an external load of resistance $R_L$. Express delivered power $P_{\mathrm{load}}$ as a function of current $I$, differentiate to prove that maximum power $P_{\max} = \dfrac{E_{\mathrm{oc}}^2}{4 R_{\mathrm{int}}}$ occurs when $R_L = R_{\mathrm{int}}$, and show that the battery's voltage efficiency $\dfrac{V_{\mathrm{term}}}{E_{\mathrm{oc}}}$ at peak power is exactly $50\%$.`,
          hintTex: String.raw`Write $P_{\mathrm{load}}(I) = I(E_{\mathrm{oc}} - I R_{\mathrm{int}})$ and solve $\dfrac{dP_{\mathrm{load}}}{dI} = 0$.`,
          solutionTex: String.raw`Delivered load power is $P_{\mathrm{load}}(I) = I V_{\mathrm{term}} = I E_{\mathrm{oc}} - I^2 R_{\mathrm{int}}$. Differentiating with respect to $I$:
$$\dfrac{dP_{\mathrm{load}}}{dI} = E_{\mathrm{oc}} - 2 I R_{\mathrm{int}} = 0 \implies I_{\mathrm{opt}} = \dfrac{E_{\mathrm{oc}}}{2 R_{\mathrm{int}}}$$
Since $I = \dfrac{E_{\mathrm{oc}}}{R_L + R_{\mathrm{int}}}$, $I = I_{\mathrm{opt}}$ requires $R_L = R_{\mathrm{int}}$. Substituting $I_{\mathrm{opt}}$ gives:
$$V_{\mathrm{term}} = E_{\mathrm{oc}} - \left(\dfrac{E_{\mathrm{oc}}}{2 R_{\mathrm{int}}}\right)R_{\mathrm{int}} = \dfrac{E_{\mathrm{oc}}}{2} \implies \dfrac{V_{\mathrm{term}}}{E_{\mathrm{oc}}} = 50\%$$
$$P_{\max} = I_{\mathrm{opt}} V_{\mathrm{term}} = \left(\dfrac{E_{\mathrm{oc}}}{2 R_{\mathrm{int}}}\right)\left(\dfrac{E_{\mathrm{oc}}}{2}\right) = \dfrac{E_{\mathrm{oc}}^2}{4 R_{\mathrm{int}}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Theoretical Specific Capacity and Energy',
          formulaTex: String.raw`q_{\mathrm{th}} = \dfrac{n F}{3.60\,M}\;\;(\mathrm{mAh\cdot g^{-1}}), \qquad u_{\mathrm{th}} = q_{\mathrm{th}}\,V_{\mathrm{nom}}\;\;(\mathrm{Wh\cdot kg^{-1}})`,
          conditionNote: String.raw`Use combined active-material molar mass $M_{\mathrm{pair}}$ for full-cell energy density.`,
        },
        {
          name: 'Loaded Cell Voltage and Peak Power',
          formulaTex: String.raw`V_{\mathrm{term}} = E_{\mathrm{oc}} - I R_{\mathrm{int}}, \qquad P_{\max} = \dfrac{E_{\mathrm{oc}}^2}{4 R_{\mathrm{int}}}`,
          conditionNote: String.raw`Peak power occurs at $R_L = R_{\mathrm{int}}$ with $50\%$ energy dissipated as internal heat.`,
        },
        {
          name: 'Fuel Cell Reversible and Operating Efficiency',
          formulaTex: String.raw`\eta_{\mathrm{rev}} = \dfrac{\Delta G^\circ}{\Delta H^\circ}, \qquad \eta_{\mathrm{real}} = \varepsilon_f\,\dfrac{V_{\mathrm{cell}}}{V_{\mathrm{th}}}, \qquad V_{\mathrm{th}} = -\dfrac{\Delta H^\circ}{n F}`,
          conditionNote: String.raw`For liquid-water $\ce{H2}/\ce{O2}$ $\mathrm{PEMFC}$, $\eta_{\mathrm{rev}} = 83.0\%$ and $V_{\mathrm{th}} = 1.481\;\mathrm{V}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the Carnot thermal efficiency formula $1 - \dfrac{T_c}{T_h}$ to an isothermal fuel cell instead of $\dfrac{\Delta G^\circ}{\Delta H^\circ}$.`,
        String.raw`Computing full-cell lithium-ion specific energy using only the cathode molar mass ($\ce{LiCoO2}$) while omitting the graphite anode ($\ce{C6}$).`,
        String.raw`Assuming a $12.6\;\mathrm{V}$ battery maintains $12.6\;\mathrm{V}$ under heavy current load while ignoring $I R_{\mathrm{int}}$ polarization drop.`,
      ],
    },
    {
      id: 'chem-19-6',
      chapterNumber: 19,
      sectionCode: '19.6',
      title: String.raw`Electrode Kinetics (Butler-Volmer, Tafel) and Cyclic Voltammetry (Randles-Ševčík)`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-19-2', 'chem-19-3'],
      toolConnections: [
        {
          pageId: 'cyclic-voltammetry',
          label: '3-Electrode Potentiostat & Cyclic Voltammetry',
          context: String.raw`Sweep potential to measure $\Delta E_p$, Randles-Ševčík $\nu^{1/2}$ scan-rate scaling, and electron-transfer kinetics.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '14-4',
          sectionCode: '14.4',
          label: 'Diffusion Green’s Functions',
          context: String.raw`Derive Cottrell $t^{-1/2}$ and Randles-Ševčík $\nu^{1/2}$ diffusion peaks from Fick's second law.`,
        },
      ],
      learningObjectives: [
        String.raw`Describe interfacial electron-transfer kinetics via the **Butler-Volmer equation**, extracting charge-transfer resistance $R_{\mathrm{ct}} = \dfrac{RT}{n F j_0}$ at low overpotential and **Tafel slope** $b = \dfrac{2.3026\,RT}{\alpha n F}$ and exchange current density $j_0$ at high overpotential.`,
        String.raw`Explain the **three-electrode potentiostat** (working, reference, counter electrodes + supporting electrolyte) and apply the **Cottrell equation** ($i(t) = n F A C \sqrt{\dfrac{D}{\pi t}}$) to chronoamperometry.`,
        String.raw`Diagnose **cyclic voltammograms (CV)** quantitatively: reversible peak splitting $\Delta E_p = \dfrac{59.2\;\mathrm{mV}}{n}$, formal potential $E_{1/2} = \dfrac{E_{pa} + E_{pc}}{2}$, **Randles-Ševčík** diffusion scaling ($i_p \propto \nu^{1/2}$ vs. surface-adsorbed $i_p \propto \nu$), and quasi-reversible broadening.`,
      ],
      overviewTex: String.raw`Thermodynamics tells us whether an electrochemical reaction can proceed, but **electrode kinetics** and **mass transport** dictate how fast current actually flows. The **Butler-Volmer equation** governs interfacial electron transfer through exchange current density $j_0$ and overpotential $\eta$, while Fickian planar diffusion produces the **Cottrell** $t^{-1/2}$ decay and the signature duck-shaped peaks of **cyclic voltammetry (CV)** quantified by the **Randles-Ševčík equation**.`,
      lectureBlocks: [
        {
          id: 'chem-19-6-b1',
          heading: String.raw`1. Butler-Volmer Kinetics, Exchange Current Density ($j_0$), and Tafel Plots`,
          bodyTex: String.raw`At equilibrium ($\eta \equiv E - E_{\mathrm{eq}} = 0$), forward oxidation and reverse reduction continue dynamically at equal opposite rates defined by the **exchange current density** $j_0$ ($\mathrm{A\cdot cm^{-2}}$). Applying overpotential $\eta$ lowers the activation barrier in one direction by $(1 - \alpha) n F \eta$ and raises the reverse barrier by $\alpha n F \eta$ (where transfer coefficient $\alpha \approx 0.5$ measures transition-state symmetry), yielding the fundamental **Butler-Volmer equation** (absence of mass-transport limits):
$$j = j_0\left[\exp\!\left(\dfrac{(1 - \alpha)n F \eta}{RT}\right) - \exp\!\left(-\dfrac{\alpha n F \eta}{RT}\right)\right]$$
Two limiting regimes make Butler-Volmer experimentally transparent:
- **Low-Overpotential Linear Regime ($|\eta| \ll \dfrac{RT}{nF} \approx 26\;\mathrm{mV}$):** Expanding $e^x \approx 1 + x$ collapses Butler-Volmer to an ohmic law $j \approx \dfrac{n F j_0}{RT}\,\eta$, defining the **charge-transfer resistance** $R_{\mathrm{ct}} = \dfrac{RT}{n F j_0}$.
- **High-Overpotential Tafel Regime ($|\eta| > 100\;\mathrm{mV}$):** One exponential vanishes, giving a straight line on a **Tafel plot** ($|\eta|$ vs. $\log_{10}|j|$):
$$|\eta| = b\log_{10}\!\left(\dfrac{|j|}{j_0}\right), \qquad b = \dfrac{2.3026\,RT}{\alpha n F} \approx \dfrac{59.2\;\mathrm{mV}}{\alpha n}\quad (298.15\;\mathrm{K})$$
For $\alpha = 0.50$ and $n = 1$, the benchmark Tafel slope is **$b = 118.3\;\mathrm{mV\cdot dec^{-1}}$**. Electrocatalysts like $\ce{Pt}$ excel at $\ce{H2}$ evolution because $j_0(\ce{Pt}) \approx 10^{-3}\;\mathrm{A\cdot cm^{-2}}$ exceeds $j_0(\ce{Hg}) \approx 10^{-12}\;\mathrm{A\cdot cm^{-2}}$ by nine orders of magnitude.`,
        },
        {
          id: 'chem-19-6-b2',
          heading: String.raw`2. Three-Electrode Potentiostat Architecture and the Cottrell Diffusion Equation`,
          bodyTex: String.raw`To measure true interfacial potentials cleanly without corrupting the reference electrode or suffering large $iR$ errors, modern electroanalysis uses a **three-electrode cell** filled with excess inert **supporting electrolyte** ($\sim 0.1\;\mathrm{M}$, suppressing electric-field migration so analyte moves purely by diffusion):
- **Working electrode ($\mathrm{WE}$):** Small disk (glassy carbon, $\ce{Pt}$, $\ce{Au}$) where the analyte reaction of interest occurs.
- **Reference electrode ($\mathrm{RE}$, e.g., $\ce{Ag/AgCl}$):** High-impedance voltage probe carrying essentially zero current ($I_{\mathrm{RE}} \approx 0$) so its potential stays rock-steady.
- **Counter (auxiliary) electrode ($\mathrm{CE}$, e.g., $\ce{Pt}$ wire):** Carries the full balancing current between the potentiostat and $\mathrm{WE}$.

When a potential step jumps abruptly to a diffusion-limited plateau (**chronoamperometry**), solving Fick's second law $\dfrac{\partial C}{\partial t} = D\dfrac{\partial^2 C}{\partial x^2}$ produces the **Cottrell equation**, showing a growing depletion layer $\delta \sim \sqrt{\pi D t}$ and a diagnostic $t^{-1/2}$ current decay:
$$i(t) = \dfrac{n F A D^{1/2} C}{\pi^{1/2} t^{1/2}}$$`,
        },
        {
          id: 'chem-19-6-b3',
          heading: String.raw`3. Cyclic Voltammetry (CV) and the Randles-Ševčík Equation`,
          bodyTex: String.raw`In **cyclic voltammetry (CV)**, the potentiostat sweeps working-electrode potential linearly from $E_1$ to switching potential $E_2$ at scan rate $\nu = \left|\dfrac{dE}{dt}\right|$ ($\mathrm{V\cdot s^{-1}}$) and immediately reverses back to $E_1$. As $E$ crosses the formal potential $E^{\circ\prime}$, current surges exponentially until surface reactant depletes, causing diffusion limitation to bend the curve downward into a characteristic peak ($i_{pa}$ on oxidation, $i_{pc}$ on reduction).

For a **chemically and electrochemically reversible** (fast Nernstian) freely diffusing couple at $298.15\;\mathrm{K}$:
- **Peak-to-Peak Splitting:** $\Delta E_p = E_{pa} - E_{pc} = \dfrac{2.218\,RT}{n F} = \dfrac{59.2\;\mathrm{mV}}{n}$ (strictly independent of scan rate $\nu$).
- **Formal Potential:** Midpoint $E_{1/2} = \dfrac{E_{pa} + E_{pc}}{2} \approx E^{\circ\prime}$ (when $D_{\mathrm{Ox}} \approx D_{\mathrm{Red}}$).
- **Peak Current Ratio:** $\dfrac{|i_{pc}|}{|i_{pa}|} = 1.00$ (deviations below $1$ reveal a coupled chemical step consuming the product, an $\mathrm{EC}$ mechanism).
- **Randles-Ševčík Equation** (with $A$ in $\mathrm{cm^2}$, $D$ in $\mathrm{cm^2\cdot s^{-1}}$, $C$ in $\mathrm{mol\cdot cm^{-3}}$, $\nu$ in $\mathrm{V\cdot s^{-1}}$, $i_p$ in $\mathrm{A}$):
$$i_p = 0.4463\,n F A C \left(\dfrac{n F \nu D}{RT}\right)^{1/2} = (2.686 \times 10^5)\,n^{3/2} A D^{1/2} C \nu^{1/2} \qquad (298.15\;\mathrm{K})$$
Plotting $i_p$ versus $\nu^{1/2}$ produces a straight line through the origin for **diffusing** species, whereas **surface-adsorbed** monolayers scale linearly with scan rate ($i_p \propto \nu$) and exhibit zero peak splitting ($\Delta E_p = 0$). If interfacial electron transfer is sluggish (**quasi-reversible**), $\Delta E_p$ widens noticeably above $\dfrac{59.2\;\mathrm{mV}}{n}$ as scan rate $\nu$ increases.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-19-6-ex1',
          number: '19.6.1',
          title: String.raw`Tafel Overpotential Comparison for Hydrogen Evolution on $\ce{Pt}$ vs. $\ce{Hg}$`,
          promptTex: String.raw`Hydrogen evolution ($\alpha = 0.50$, $n = 1$) at $298.15\;\mathrm{K}$ has exchange current density $j_0 = 1.0 \times 10^{-3}\;\mathrm{A\cdot cm^{-2}}$ on platinum versus $j_0 = 1.0 \times 10^{-12}\;\mathrm{A\cdot cm^{-2}}$ on mercury. Calculate (a) the Tafel slope $b$ (in $\mathrm{mV\cdot dec^{-1}}$) and (b) the cathodic overpotential $|\eta|$ required to drive a practical current density of $j = 10.0\;\mathrm{mA\cdot cm^{-2}}$ ($1.0 \times 10^{-2}\;\mathrm{A\cdot cm^{-2}}$) on each electrode.`,
          stepsNote: String.raw`Apply $b = \dfrac{59.16\;\mathrm{mV}}{\alpha n}$ and $|\eta| = b\log_{10}\!\left(\dfrac{|j|}{j_0}\right)$.`,
          solutionTex: String.raw`**(a) Tafel Slope:**
$$b = \dfrac{59.16\;\mathrm{mV}}{(0.50)(1)} = 118.3\;\mathrm{mV\cdot dec^{-1}}$$

**(b) Required Overpotential at $j = 1.0 \times 10^{-2}\;\mathrm{A\cdot cm^{-2}}$:**
- **On Platinum ($\ce{Pt}$):** $|\eta_{\ce{Pt}}| = (118.3\;\mathrm{mV})\log_{10}\!\left(\dfrac{1.0 \times 10^{-2}}{1.0 \times 10^{-3}}\right) = 118.3\;\mathrm{mV}$ ($0.118\;\mathrm{V}$).
- **On Mercury ($\ce{Hg}$):** $|\eta_{\ce{Hg}}| = (118.3\;\mathrm{mV})\log_{10}\!\left(\dfrac{1.0 \times 10^{-2}}{1.0 \times 10^{-12}}\right) = 1183\;\mathrm{mV} = 1.18\;\mathrm{V}$.
Mercury's $1.18\;\mathrm{V}$ kinetic barrier opens a wide negative potential window in water (polarography), whereas platinum's minimal $0.12\;\mathrm{V}$ barrier makes it the benchmark water-electrolyzer catalyst.`,
        },
        {
          id: 'chem-19-6-ex2',
          number: '19.6.2',
          title: String.raw`Extracting $n$, $E^{\circ\prime}$, and Diffusion Coefficient $D$ from a Ferrocene Cyclic Voltammogram`,
          promptTex: String.raw`A $2.00\;\mathrm{mM}$ ($2.00 \times 10^{-6}\;\mathrm{mol\cdot cm^{-3}}$) ferrocene solution is scanned at $\nu = 0.100\;\mathrm{V\cdot s^{-1}}$ on a glassy-carbon disk electrode ($A = 0.0707\;\mathrm{cm^2}$) at $298.15\;\mathrm{K}$. The reversible wave shows $E_{pa} = +0.430\;\mathrm{V}$, $E_{pc} = +0.371\;\mathrm{V}$ (vs. $\ce{Ag/AgCl}$), and anodic peak current $i_{pa} = 31.8\;\mu\mathrm{A}$. Determine $n$, the formal potential $E^{\circ\prime}$, and the diffusion coefficient $D$ of ferrocene.`,
          stepsNote: String.raw`Use $\Delta E_p = E_{pa} - E_{pc}$ for $n$, midpoint for $E^{\circ\prime}$, and invert Randles-Ševčík with $C$ strictly in $\mathrm{mol\cdot cm^{-3}}$ and $i_p$ in $\mathrm{A}$.`,
          solutionTex: String.raw`**Electron Count and Formal Potential:**
$$\Delta E_p = 0.430 - 0.371 = 0.059\;\mathrm{V} = 59\;\mathrm{mV} \implies n = \dfrac{59.2}{59} = 1$$
$$E^{\circ\prime} \approx E_{1/2} = \dfrac{0.430 + 0.371}{2} = +0.401\;\mathrm{V}\text{ vs. }\ce{Ag/AgCl}$$

**Diffusion Coefficient via Randles-Ševčík ($i_{pa} = 3.18 \times 10^{-5}\;\mathrm{A}$):**
$$D^{1/2} = \dfrac{i_{pa}}{(2.686 \times 10^5)\,n^{3/2} A C \nu^{1/2}} = \dfrac{3.18 \times 10^{-5}}{(2.686 \times 10^5)(1)(0.0707)(2.00 \times 10^{-6})\sqrt{0.100}} = 2.65 \times 10^{-3}\;\mathrm{cm\cdot s^{-1/2}}$$
$$D = (2.65 \times 10^{-3})^2 = 7.0 \times 10^{-6}\;\mathrm{cm^2\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-19-6-ex3',
          number: '19.6.3',
          title: String.raw`Distinguishing Diffusing vs. Surface-Adsorbed Redox Species by Scan-Rate Scaling`,
          promptTex: String.raw`At scan rate $\nu = 25\;\mathrm{mV\cdot s^{-1}}$, two different redox-active electrodes both show anodic peak current $i_p = 12.0\;\mu\mathrm{A}$. Electrode A hosts a freely diffusing analyte in bulk solution, whereas Electrode B carries a covalently anchored surface monolayer. Predict $i_p$ for both electrodes at $\nu = 100\;\mathrm{mV\cdot s^{-1}}$ and $\nu = 400\;\mathrm{mV\cdot s^{-1}}$, and state how $\Delta E_p$ differs between them.`,
          stepsNote: String.raw`Diffusing species obey $i_p \propto \nu^{1/2}$ ($\Delta E_p = \dfrac{59.2\;\mathrm{mV}}{n}$), whereas surface-confined species obey $i_p \propto \nu$ ($\Delta E_p \approx 0$).`,
          solutionTex: String.raw`- **Electrode A (Diffusing, $i_p \propto \nu^{1/2}$):**
  At $100\;\mathrm{mV\cdot s^{-1}}$ ($4\times$ faster): $i_p = 12.0\sqrt{4} = 24.0\;\mu\mathrm{A}$.
  At $400\;\mathrm{mV\cdot s^{-1}}$ ($16\times$ faster): $i_p = 12.0\sqrt{16} = 48.0\;\mu\mathrm{A}$.
  Peak separation stays near $\dfrac{59.2\;\mathrm{mV}}{n}$ with a diffusional tail after the peak.
- **Electrode B (Surface-Adsorbed, $i_p \propto \nu$):**
  At $100\;\mathrm{mV\cdot s^{-1}}$: $i_p = 12.0(4) = 48.0\;\mu\mathrm{A}$.
  At $400\;\mathrm{mV\cdot s^{-1}}$: $i_p = 12.0(16) = 192.0\;\mu\mathrm{A}$.
  Because the monolayer exhausts completely without diffusion lag, waves are symmetric bell curves with $\Delta E_p \approx 0\;\mathrm{mV}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-19-6-pp1',
          number: '19.6.1',
          title: String.raw`Reversible Cyclic Voltammetry Electron Count and Scan-Rate Scaling`,
          difficulty: 'Foundational',
          promptTex: String.raw`A reversible diffusion-controlled cyclic voltammogram at $298.15\;\mathrm{K}$ exhibits $\Delta E_p = 29.5\;\mathrm{mV}$ and $i_p = 18.0\;\mu\mathrm{A}$ at $\nu = 25\;\mathrm{mV\cdot s^{-1}}$. Determine $n$ and predict $i_p$ at $\nu = 100\;\mathrm{mV\cdot s^{-1}}$.`,
          hintTex: String.raw`Use $\Delta E_p = \dfrac{59.2\;\mathrm{mV}}{n}$ and $i_p \propto \nu^{1/2}$.`,
          solutionTex: String.raw`$$n = \dfrac{59.2}{29.5} = 2\text{ electrons}$$
Quadrupling scan rate doubles $\nu^{1/2}$, giving $i_p = 18.0\sqrt{4} = 36.0\;\mu\mathrm{A}$.`,
        },
        {
          id: 'chem-19-6-pp2',
          number: '19.6.2',
          title: String.raw`Chronoamperometric Diffusion Coefficient via the Cottrell Equation`,
          difficulty: 'Standard',
          promptTex: String.raw`A diffusion-limited chronoamperometry step ($n = 1$) on an electrode of area $A = 0.100\;\mathrm{cm^2}$ in $5.00\;\mathrm{mM}$ ($5.00 \times 10^{-6}\;\mathrm{mol\cdot cm^{-3}}$) analyte measures $i = 42.5\;\mu\mathrm{A}$ at $t = 4.00\;\mathrm{s}$. Calculate the analyte diffusion coefficient $D$ in $\mathrm{cm^2\cdot s^{-1}}$.`,
          hintTex: String.raw`Invert $i(t) = n F A C \sqrt{\dfrac{D}{\pi t}}$ to solve for $D$.`,
          solutionTex: String.raw`$$D = \pi t\left(\dfrac{i(t)}{n F A C}\right)^2 = \pi(4.00)\left(\dfrac{4.25 \times 10^{-5}}{(1)(96{,}485)(0.100)(5.00 \times 10^{-6})}\right)^2 = 9.75 \times 10^{-6}\;\mathrm{cm^2\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-19-6-pp3',
          number: '19.6.3',
          title: String.raw`Deriving Charge-Transfer Resistance $R_{\mathrm{ct}}$ and Tafel Slope $b$ from Butler-Volmer`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the Butler-Volmer equation $j = j_0\left[\exp\!\left(\dfrac{(1 - \alpha)n F \eta}{RT}\right) - \exp\!\left(-\dfrac{\alpha n F \eta}{RT}\right)\right]$, derive (a) the low-overpotential linear relation and charge-transfer resistance $R_{\mathrm{ct}} \equiv \left(\dfrac{\partial \eta}{\partial j}\right)_{\eta = 0} = \dfrac{RT}{n F j_0}$ (proving $\alpha$ cancels out), and (b) the high cathodic overpotential Tafel equation $|\eta| = \dfrac{2.3026\,RT}{\alpha n F}\log_{10}\!\left(\dfrac{|j|}{j_0}\right)$.`,
          hintTex: String.raw`For (a), expand $e^x = 1 + x + \mathcal{O}(x^2)$; for (b), drop the negligible anodic exponential when $\eta \ll -\dfrac{RT}{nF}$.`,
          solutionTex: String.raw`**(a) Low-Overpotential Limit ($|\eta| \ll \dfrac{RT}{nF}$):**
Expanding both exponentials to first order in $\eta$:
$$j \approx j_0\left[\left(1 + \dfrac{(1 - \alpha)n F \eta}{RT}\right) - \left(1 - \dfrac{\alpha n F \eta}{RT}\right)\right] = j_0\left[\dfrac{(1 - \alpha + \alpha)n F \eta}{RT}\right] = \dfrac{n F j_0}{RT}\,\eta$$
Notice $\alpha$ cancels identically, yielding charge-transfer resistance:
$$R_{\mathrm{ct}} = \left(\dfrac{\partial \eta}{\partial j}\right)_{\eta = 0} = \dfrac{RT}{n F j_0}$$

**(b) High Cathodic Overpotential Limit ($\eta < 0$, $|\eta| \gg \dfrac{RT}{nF}$):**
The anodic term $\exp\!\left(\dfrac{(1 - \alpha)n F \eta}{RT}\right) \to 0$, leaving:
$$|j| = -j \approx j_0\exp\!\left(\dfrac{\alpha n F |\eta|}{RT}\right) \implies \ln\!\left(\dfrac{|j|}{j_0}\right) = \dfrac{\alpha n F |\eta|}{RT}$$
Converting to base-$10$ logarithm ($\ln x = 2.3026\log_{10} x$) yields the Tafel equation:
$$|\eta| = \dfrac{2.3026\,RT}{\alpha n F}\log_{10}\!\left(\dfrac{|j|}{j_0}\right)$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Butler-Volmer Kinetics and Charge-Transfer Resistance',
          formulaTex: String.raw`j = j_0\left[\exp\!\left(\dfrac{(1 - \alpha)n F \eta}{RT}\right) - \exp\!\left(-\dfrac{\alpha n F \eta}{RT}\right)\right], \qquad R_{\mathrm{ct}} = \dfrac{RT}{n F j_0}`,
          conditionNote: String.raw`Valid under activation control without mass-transport limitation.`,
        },
        {
          name: 'Tafel Equation and Slope',
          formulaTex: String.raw`|\eta| = b\log_{10}\!\left(\dfrac{|j|}{j_0}\right), \qquad b = \dfrac{2.3026\,RT}{\alpha n F}`,
          conditionNote: String.raw`Applies at high overpotential ($|\eta| > 100\;\mathrm{mV}$); $b = 118.3\;\mathrm{mV\cdot dec^{-1}}$ for $\alpha = 0.5, n = 1$ at $25^\circ\mathrm{C}$.`,
        },
        {
          name: 'Randles-Ševčík Reversible CV and Cottrell Equation',
          formulaTex: String.raw`\Delta E_p = \dfrac{59.2\;\mathrm{mV}}{n}, \qquad i_p = (2.686 \times 10^5)\,n^{3/2} A D^{1/2} C \nu^{1/2}, \qquad i(t) = \dfrac{n F A D^{1/2} C}{\pi^{1/2} t^{1/2}}`,
          conditionNote: String.raw`Use $C$ in $\mathrm{mol\cdot cm^{-3}}$ ($1\;\mathrm{mM} = 10^{-6}\;\mathrm{mol\cdot cm^{-3}}$), $A$ in $\mathrm{cm^2}$, $D$ in $\mathrm{cm^2\cdot s^{-1}}$, and $\nu$ in $\mathrm{V\cdot s^{-1}}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Plugging molarity ($\mathrm{mol\cdot L^{-1}}$) directly into the Randles-Ševčík or Cottrell equation instead of converting to $\mathrm{mol\cdot cm^{-3}}$ (off by a factor of $1000$).`,
        String.raw`Forgetting that a diffusion-controlled CV peak scales with $\nu^{1/2}$ whereas a surface-adsorbed redox layer scales linearly with $\nu$.`,
        String.raw`Treating a large $\Delta E_p > \dfrac{59.2\;\mathrm{mV}}{n}$ as $n < 1$ instead of diagnosing sluggish quasi-reversible electron-transfer kinetics or uncompensated $iR$ drop.`,
      ],
    },
  ],
};

export default chapter;
