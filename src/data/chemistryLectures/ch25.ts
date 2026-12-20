import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 25,
  title: 'Nuclear Chemistry',
  subtitle: 'Nuclear structure, radioactive decay modes, Q-values, and decay chains; band of stability, nucleon pairing, magic numbers, and the nuclear shell model; first-order decay kinetics, Bateman serial equilibria, and radiometric dating; mass defect, binding energy per nucleon, and the semi-empirical mass formula; artificial transmutation, nuclear fission reactors, and stellar/thermonuclear fusion; and radiation shielding, dosimetry, radiotracers, and nuclear medicine.',
  sections: [
    {
      id: 'chem-25-1',
      chapterNumber: 25,
      sectionCode: '25.1',
      title: String.raw`Nuclear Structure, Radioactive Decay Modes, $Q$-Values, and Decay Series`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-2-3', 'chem-2-4'],
      toolConnections: [
        {
          pageId: 'gold-foil',
          label: 'Rutherford Nuclear Scattering Explorer',
          context: String.raw`Connect Rutherford's nuclear radius scale ($R \sim 10^{-15}\;\mathrm{m}$) and Coulomb repulsion to $\alpha$-particle dynamics.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply nuclear radius scaling ($R = R_0 A^{1/3}$) and balance nuclear reactions by conserving mass number $A$, atomic number $Z$, and lepton number across $\alpha$, $\beta^-$, $\beta^+$, electron capture ($\mathrm{EC}$), and $\gamma$ emission.`,
        String.raw`Compute exact nuclear decay **$Q$-values** from neutral atomic masses, distinguishing the $2 m_e c^2 = 1.022\;\mathrm{MeV}$ threshold required for **positron ($\beta^+$) emission** from **electron capture ($\mathrm{EC}$)**.`,
        String.raw`Partition $\alpha$-decay kinetic energy between the $\alpha$ particle and recoiling daughter nucleus, and enumerate $\alpha$ and $\beta^-$ steps across the four natural radioactive decay series ($4n, 4n+1, 4n+2, 4n+3$).`,
      ],
      overviewTex: String.raw`Ordinary chemical reactions rearrange valence electrons on an energy scale of $10^2\;\mathrm{kJ\cdot mol^{-1}}$ while leaving atomic nuclei untouched. **Nuclear reactions** alter protons and neutrons inside a femtometer-scale nucleus of density $\approx 2.3 \times 10^{17}\;\mathrm{kg\cdot m^{-3}}$, transmuting elements and liberating $10^8\text{ to }10^{10}\;\mathrm{kJ\cdot mol^{-1}}$. Mastering conservation of $A$ and $Z$, neutral-atom $Q$-value thresholds, and decay-series accounting unlocks quantitative nuclear chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-25-1-b1',
          heading: String.raw`1. Nuclear Dimensions and the Five Fundamental Radioactive Decay Modes`,
          bodyTex: String.raw`A nuclide $\,{}^{A}_{Z}\mathrm{X}$ contains $Z$ protons and $N = A - Z$ neutrons ($A$ total nucleons). Because the short-range strong nuclear force saturates, nuclear volume scales linearly with $A$, giving an empirical **nuclear radius** and nearly constant **nuclear matter density**:
$$R = R_0 A^{1/3} \quad (R_0 \approx 1.25\;\mathrm{fm} = 1.25 \times 10^{-15}\;\mathrm{m}), \qquad \rho_{\mathrm{nuc}} \approx \dfrac{A\,m_u}{\dfrac{4}{3}\pi R_0^3 A} \approx 2.3 \times 10^{17}\;\mathrm{kg\cdot m^{-3}}$$

Every spontaneous radioactive decay conserves total **mass number** ($\sum A$), **nuclear charge** ($\sum Z$), **mass-energy**, **momentum**, and **lepton number** (requiring an electron antineutrino $\bar{\nu}_e$ in $\beta^-$ decay and an electron neutrino $\nu_e$ in $\beta^+/\mathrm{EC}$):

$$\begin{array}{llll}
\hline
\textbf{Decay Mode} & \textbf{Nuclear Equation} & \Delta A,\;\Delta Z & \textbf{Underlying Nucleon Process} \\
\hline
\alpha\text{ emission} & {}^{A}_{Z}\mathrm{X} \longrightarrow {}^{A-4}_{Z-2}\mathrm{Y} + \ce{^4_2He} & -4,\;-2 & \text{Quantum tunneling of preformed }\alpha\text{ cluster} \\
\beta^-\text{ emission} & {}^{A}_{Z}\mathrm{X} \longrightarrow {}^{A}_{Z+1}\mathrm{Y} + \ce{^0_{-1}e} + \bar{\nu}_e & 0,\;+1 & \ce{^1_0n -> ^1_1p + ^0_{-1}e} + \bar{\nu}_e \\
\beta^+\text{ emission} & {}^{A}_{Z}\mathrm{X} \longrightarrow {}^{A}_{Z-1}\mathrm{Y} + \ce{^0_{+1}e} + \nu_e & 0,\;-1 & \ce{^1_1p -> ^1_0n + ^0_{+1}e} + \nu_e\;\text{(bound only)} \\
\text{Electron capture (}\mathrm{EC}\text{)} & {}^{A}_{Z}\mathrm{X} + \ce{^0_{-1}e} \longrightarrow {}^{A}_{Z-1}\mathrm{Y} + \nu_e & 0,\;-1 & \ce{^1_1p + ^0_{-1}e -> ^1_0n} + \nu_e\;\text{(}+ \text{X-ray)} \\
\gamma\text{ / isomeric (}\mathrm{IT}\text{)} & {}^{A\mathrm{m}}_{Z}\mathrm{X} \longrightarrow {}^{A}_{Z}\mathrm{X} + \gamma & 0,\;0 & \text{Nuclear de-excitation (no transmutation)} \\
\hline
\end{array}$$

Notice why an isolated free proton never undergoes $\beta^+$ decay ($m_p < m_n$), whereas a proton bound inside a proton-rich nucleus can convert to a neutron if the daughter nucleus gains enough extra binding energy. Electron capture leaves an inner-shell ($K$-shell) electron vacancy that rapidly fills with emission of **characteristic X-rays** or **Auger electrons**.`,
        },
        {
          id: 'chem-25-1-b2',
          heading: String.raw`2. Decay $Q$-Values, the $1.022\;\mathrm{MeV}$ Positron Threshold, and Alpha Recoil`,
          bodyTex: String.raw`Tabulated nuclide masses are always **neutral atomic masses** $m({}^{A}_{Z}\mathrm{X}) = m_{\mathrm{nuc}}({}^{A}_{Z}\mathrm{X}) + Z m_e$ (neglecting negligible $\mathrm{eV}$-scale electronic binding energies). Tracking the $Z$ orbital electrons carefully yields the exact **$Q$-value** ($Q > 0$ for spontaneous exothermic decay, where $1\;\mathrm{u} \equiv 931.494\;\mathrm{MeV}$):
- **Alpha decay:** $Z$ electrons on the left match $(Z - 2) + 2 = Z$ electrons on the right:
$$Q_\alpha = \left[m({}^{A}_{Z}\mathrm{X}) - m({}^{A-4}_{Z-2}\mathrm{Y}) - m(\ce{^4_2He})\right]c^2$$
- **Beta-minus ($\beta^-$) decay:** Adding $Z$ electrons to both sides gives $(Z + 1)$ electrons on the right (exactly forming the neutral daughter atom $\,{}^{A}_{Z+1}\mathrm{Y}$):
$$Q_{\beta^-} = \left[m({}^{A}_{Z}\mathrm{X}) - m({}^{A}_{Z+1}\mathrm{Y})\right]c^2$$
- **Electron capture ($\mathrm{EC}$):** Capturing $1$ of the $Z$ orbital electrons leaves $(Z - 1)$ electrons matching the neutral daughter $\,{}^{A}_{Z-1}\mathrm{Y}$:
$$Q_{\mathrm{EC}} = \left[m({}^{A}_{Z}\mathrm{X}) - m({}^{A}_{Z-1}\mathrm{Y})\right]c^2$$
- **Positron ($\beta^+$) emission:** The parent has $Z$ electrons, the daughter atom needs only $(Z - 1)$ electrons, and one extra positron of mass $m_e$ is created, leaving **two electron masses uncancelled** ($2 m_e c^2 = 1.022\;\mathrm{MeV}$):
$$Q_{\beta^+} = \left[m({}^{A}_{Z}\mathrm{X}) - m({}^{A}_{Z-1}\mathrm{Y}) - 2 m_e\right]c^2 = Q_{\mathrm{EC}} - 1.022\;\mathrm{MeV}$$
Consequently, whenever $0 < Q_{\mathrm{EC}} < 1.022\;\mathrm{MeV}$, **$\beta^+$ emission is strictly forbidden** and the nuclide decays $100\%$ by **electron capture**.

**Alpha Recoil Partition:** In two-body $\alpha$ decay from rest, linear momentum conservation ($p_\alpha = p_d$, so $m_\alpha v_\alpha = m_d v_d$) forces the lighter $\alpha$ particle to carry almost all the kinetic energy:
$$K_\alpha = \dfrac{m_d}{m_d + m_\alpha}\,Q_\alpha \approx \dfrac{A - 4}{A}\,Q_\alpha, \qquad K_d = \dfrac{m_\alpha}{m_d + m_\alpha}\,Q_\alpha \approx \dfrac{4}{A}\,Q_\alpha$$
Because $\beta$ decay is a **three-body** process (daughter + $\beta^\pm$ + neutrino), the $\beta$ particle exhibits a **continuous kinetic energy spectrum** from $0$ up to $Q_\beta$, whereas $\alpha$ particles are emitted at **discrete monoenergetic energies**.`,
        },
        {
          id: 'chem-25-1-b3',
          heading: String.raw`3. Natural Radioactive Decay Series and Step-Counting Conservation`,
          bodyTex: String.raw`Heavy radioactive nuclei ($Z > 83$) cannot reach stability in a single jump; they cascade through alternating $\alpha$ and $\beta^-$ steps until reaching a stable isotope of lead ($Z = 82$) or bismuth ($Z = 83$). Because only $\alpha$ decay changes $A$ (always by $-4$), every heavy nuclide stays permanently inside one of four modulo-$4$ families:

$$\begin{array}{lllll}
\hline
\textbf{Series} & \textbf{Mass Rule} & \textbf{Parent (}t_{1/2}\textbf{)} & \textbf{Stable End Product} & \textbf{Total Steps} \\
\hline
\text{Thorium} & 4n & \ce{^{232}_{90}Th}\;(1.40 \times 10^{10}\;\mathrm{yr}) & \ce{^{208}_{82}Pb} & 6\;\alpha,\;4\;\beta^- \\
\text{Neptunium} & 4n + 1 & \ce{^{237}_{93}Np}\;(2.14 \times 10^6\;\mathrm{yr}) & \ce{^{209}_{83}Bi}\;\text{(quasi-stable)} & 7\;\alpha,\;4\;\beta^- \\
\text{Uranium} & 4n + 2 & \ce{^{238}_{92}U}\;(4.47 \times 10^9\;\mathrm{yr}) & \ce{^{206}_{82}Pb} & 8\;\alpha,\;6\;\beta^- \\
\text{Actinium} & 4n + 3 & \ce{^{235}_{92}U}\;(7.04 \times 10^8\;\mathrm{yr}) & \ce{^{207}_{82}Pb} & 7\;\alpha,\;4\;\beta^- \\
\hline
\end{array}$$

Because $t_{1/2}(\ce{^{237}Np}) = 2.14 \times 10^6\;\mathrm{yr}$ is negligible compared with Earth's age ($4.54 \times 10^9\;\mathrm{yr}$), the $4n + 1$ series is extinct in nature and exists today only via synthetic reactor production. For any cascade from $(A_i, Z_i)$ to $(A_f, Z_f)$ involving only $\alpha$ and $\beta^-$ steps:
$$N_\alpha = \dfrac{A_i - A_f}{4}, \qquad N_{\beta^-} = 2 N_\alpha - (Z_i - Z_f)$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-1-ex1',
          number: '25.1.1',
          title: String.raw`Balancing Decay Steps and Counting $\alpha$ / $\beta^-$ Emissions in $\ce{^{238}_{92}U}$`,
          promptTex: String.raw`(a) Identify the intermediate nuclides $X$, $Y$, and $W$ in the opening steps of the uranium series: $\ce{^{238}_{92}U ->[\alpha] X ->[\beta^-] Y ->[\beta^-] W}$. (b) Verify the total number of $\alpha$ and $\beta^-$ emissions required to transform $\ce{^{238}_{92}U}$ into stable $\ce{^{206}_{82}Pb}$.`,
          stepsNote: String.raw`Conserve $\sum A$ and $\sum Z$ step by step, then apply $N_\alpha = \dfrac{\Delta A}{4}$ and $N_{\beta^-} = 2 N_\alpha - \Delta Z$.`,
          solutionTex: String.raw`(a) Tracking $(A, Z)$ through each step:
- Step 1 ($\alpha$): $A = 238 - 4 = 234$, $Z = 92 - 2 = 90 \implies X = \ce{^{234}_{90}Th}$.
- Step 2 ($\beta^-$): $A = 234$, $Z = 90 + 1 = 91 \implies Y = \ce{^{234}_{91}Pa}$.
- Step 3 ($\beta^-$): $A = 234$, $Z = 91 + 1 = 92 \implies W = \ce{^{234}_{92}U}$ (returns to uranium, $4\;\mathrm{u}$ lighter).

(b) Overall cascade $\ce{^{238}_{92}U -> ^{206}_{82}Pb} + N_\alpha\,\ce{^4_2He} + N_{\beta^-}\,\ce{^0_{-1}e} + N_{\beta^-}\,\bar{\nu}_e$:
$$N_\alpha = \dfrac{238 - 206}{4} = \dfrac{32}{4} = 8\;\alpha\text{ decays}$$
Eight $\alpha$ decays drop $Z$ by $2(8) = 16$ (from $92$ down to $76$). Raising $Z$ from $76$ back up to $82$ requires:
$$N_{\beta^-} = 2(8) - (92 - 82) = 16 - 10 = 6\;\beta^-\text{ decays}$$`,
        },
        {
          id: 'chem-25-1-ex2',
          number: '25.1.2',
          title: String.raw`Positron Emission vs. Electron Capture Threshold for $\ce{^{22}_{11}Na}$ and $\ce{^7_4Be}$`,
          promptTex: String.raw`Using neutral atomic masses $m(\ce{^{22}_{11}Na}) = 21.994437\;\mathrm{u}$, $m(\ce{^{22}_{10}Ne}) = 21.991385\;\mathrm{u}$, $m(\ce{^7_4Be}) = 7.016929\;\mathrm{u}$, and $m(\ce{^7_3Li}) = 7.016004\;\mathrm{u}$ ($1\;\mathrm{u} = 931.494\;\mathrm{MeV}$, $2 m_e c^2 = 1.022\;\mathrm{MeV}$), compute $Q_{\mathrm{EC}}$ and $Q_{\beta^+}$ for both decays and determine which nuclide can emit positrons.`,
          stepsNote: String.raw`Compare $\Delta m_{\mathrm{atom}} c^2$ against the $1.022\;\mathrm{MeV}$ positron creation threshold.`,
          solutionTex: String.raw`**1. $\ce{^{22}_{11}Na -> ^{22}_{10}Ne}$:**
$$\Delta m_{\mathrm{atom}} = 21.994437 - 21.991385 = 0.003052\;\mathrm{u}$$
$$Q_{\mathrm{EC}} = (0.003052)(931.494) = +2.843\;\mathrm{MeV}$$
$$Q_{\beta^+} = 2.843 - 1.022 = +1.821\;\mathrm{MeV} > 0$$
Because $Q_{\beta^+} > 0$, **both $\beta^+$ emission ($90.4\%$) and $\mathrm{EC}$ ($9.6\%$) are energetically allowed** for $\ce{^{22}_{11}Na}$.

**2. $\ce{^7_4Be -> ^7_3Li}$:**
$$\Delta m_{\mathrm{atom}} = 7.016929 - 7.016004 = 0.000925\;\mathrm{u}$$
$$Q_{\mathrm{EC}} = (0.000925)(931.494) = +0.862\;\mathrm{MeV} > 0$$
$$Q_{\beta^+} = 0.862 - 1.022 = -0.160\;\mathrm{MeV} < 0$$
Because $Q_{\beta^+} < 0$, positron emission is **energetically impossible**; $\ce{^7_4Be}$ decays **$100\%$ by electron capture**.`,
        },
        {
          id: 'chem-25-1-ex3',
          number: '25.1.3',
          title: String.raw`Alpha-Decay $Q$-Value and Kinetic Energy Recoil Partition in $\ce{^{226}_{88}Ra}$`,
          promptTex: String.raw`Radium-$226$ undergoes $\alpha$ decay: $\ce{^{226}_{88}Ra -> ^{222}_{86}Rn + ^4_2He}$. Given $m(\ce{^{226}_{88}Ra}) = 226.025410\;\mathrm{u}$, $m(\ce{^{222}_{86}Rn}) = 222.017578\;\mathrm{u}$, and $m(\ce{^4_2He}) = 4.002603\;\mathrm{u}$, compute (a) the total disintegration energy $Q_\alpha$ in $\mathrm{MeV}$, and (b) the exact kinetic energies $K_\alpha$ and $K_{\ce{Rn}}$ of the emitted $\alpha$ particle and recoiling radon daughter.`,
          stepsNote: String.raw`Apply $Q_\alpha = \Delta m c^2$, then partition via $K_\alpha = \dfrac{m_{\ce{Rn}}}{m_{\ce{Rn}} + m_\alpha}\,Q_\alpha$.`,
          solutionTex: String.raw`(a) Mass decrease and total $Q_\alpha$:
$$\Delta m = 226.025410 - (222.017578 + 4.002603) = 0.005229\;\mathrm{u}$$
$$Q_\alpha = (0.005229)(931.494) = 4.871\;\mathrm{MeV}$$

(b) Kinetic energy partition from momentum conservation ($p_\alpha = p_{\ce{Rn}}$):
$$K_\alpha = \dfrac{222.017578}{222.017578 + 4.002603}\,(4.871\;\mathrm{MeV}) = (0.98229)(4.871) = 4.785\;\mathrm{MeV}$$
$$K_{\ce{Rn}} = Q_\alpha - K_\alpha = 4.871 - 4.785 = 0.086\;\mathrm{MeV} = 86\;\mathrm{keV}$$
Even though the recoiling $\ce{^{222}Rn}$ nucleus carries only $1.77\%$ of $Q_\alpha$, its $86\;\mathrm{keV}$ kinetic energy is $\sim 2 \times 10^4$ times stronger than a typical $4\;\mathrm{eV}$ chemical bond, violently ejecting the daughter atom from any host crystal lattice (**Szilard-Chalmers recoil**).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-1-pp1',
          number: '25.1.1',
          title: String.raw`Balancing Decay Series and Unknown Nuclides`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Complete each nuclear equation: (i) $\ce{^{210}_{84}Po -> ^4_2He + ?}$, (ii) $\ce{^{60}_{27}Co -> ^0_{-1}e + \bar{\nu}_e + ?}$, (iii) $\ce{^{40}_{19}K + ^0_{-1}e -> \nu_e + ?}$. (b) Count the total $\alpha$ and $\beta^-$ steps in the actinium series from $\ce{^{235}_{92}U}$ to $\ce{^{207}_{82}Pb}$.`,
          hintTex: String.raw`Balance superscripts ($A$) and subscripts ($Z$) independently; only $\alpha$ changes $A$.`,
          solutionTex: String.raw`- (a) (i) $\ce{^{206}_{82}Pb}$, (ii) $\ce{^{60}_{28}Ni}$, (iii) $\ce{^{40}_{18}Ar}$.
- (b) $N_\alpha = \dfrac{235 - 207}{4} = 7\;\alpha$ steps; $N_{\beta^-} = 2(7) - (92 - 82) = 14 - 10 = 4\;\beta^-$ steps.`,
        },
        {
          id: 'chem-25-1-pp2',
          number: '25.1.2',
          title: String.raw`Comparing Nuclear Radius of $\ce{^{12}_6C}$ vs. $\ce{^{208}_{82}Pb}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Using $R = R_0 A^{1/3}$ with $R_0 = 1.25\;\mathrm{fm}$, calculate the nuclear radii of $\ce{^{12}_6C}$ and $\ce{^{208}_{82}Pb}$, and determine the ratio of their volumes $\dfrac{V(\ce{^{208}Pb})}{V(\ce{^{12}C})}$.`,
          hintTex: String.raw`Take cube roots for $R$, and note that $V \propto R^3 \propto A$.`,
          solutionTex: String.raw`- $R(\ce{^{12}C}) = 1.25 \times 12^{1/3} = 1.25 \times 2.289 = 2.86\;\mathrm{fm}$.
- $R(\ce{^{208}Pb}) = 1.25 \times 208^{1/3} = 1.25 \times 5.925 = 7.41\;\mathrm{fm}$.
- Volume ratio: $\dfrac{V(\ce{^{208}Pb})}{V(\ce{^{12}C})} = \dfrac{208}{12} = 17.3$ (despite $17.3\times$ more nucleons, the radius grows by only $2.59\times$).`,
        },
        {
          id: 'chem-25-1-pp3',
          number: '25.1.3',
          title: String.raw`Deriving the Two-Body Alpha Kinetic Energy Partition`,
          difficulty: 'Derivation',
          promptTex: String.raw`A stationary parent nucleus decays into an $\alpha$ particle of mass $m_\alpha$ and a daughter nucleus of mass $m_d$, releasing total kinetic energy $Q_\alpha = K_\alpha + K_d$. Starting from non-relativistic linear momentum conservation ($p_\alpha = p_d$) and $K = \dfrac{p^2}{2m}$, prove that $K_\alpha = \dfrac{m_d}{m_d + m_\alpha}\,Q_\alpha$ and $K_d = \dfrac{m_\alpha}{m_d + m_\alpha}\,Q_\alpha$.`,
          hintTex: String.raw`Express $K_d$ in terms of $K_\alpha$ using $\dfrac{K_d}{K_\alpha} = \dfrac{m_\alpha}{m_d}$, then substitute into $K_\alpha + K_d = Q_\alpha$.`,
          solutionTex: String.raw`From momentum conservation, $p_\alpha = p_d = p$, so:
$$K_\alpha = \dfrac{p^2}{2 m_\alpha}, \qquad K_d = \dfrac{p^2}{2 m_d} \implies \dfrac{K_d}{K_\alpha} = \dfrac{m_\alpha}{m_d} \implies K_d = \dfrac{m_\alpha}{m_d}\,K_\alpha$$
Substituting into total energy conservation $Q_\alpha = K_\alpha + K_d$:
$$Q_\alpha = K_\alpha\!\left(1 + \dfrac{m_\alpha}{m_d}\right) = K_\alpha\!\left(\dfrac{m_d + m_\alpha}{m_d}\right) \implies K_\alpha = \dfrac{m_d}{m_d + m_\alpha}\,Q_\alpha$$
Subtracting from $Q_\alpha$ yields $K_d = \dfrac{m_\alpha}{m_d + m_\alpha}\,Q_\alpha$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Nuclear Radius & Decay Conservation',
          formulaTex: String.raw`R = R_0 A^{1/3}\;(R_0 \approx 1.25\;\mathrm{fm}), \qquad \sum A_{\mathrm{in}} = \sum A_{\mathrm{out}}, \qquad \sum Z_{\mathrm{in}} = \sum Z_{\mathrm{out}}`,
          conditionNote: String.raw`$\beta^-$ increases $Z$ by $+1$; $\beta^+$ and $\mathrm{EC}$ decrease $Z$ by $-1$; $\alpha$ changes $(A, Z)$ by $(-4, -2)$.`,
        },
        {
          name: 'Neutral-Atom $Q$-Values & Positron Threshold',
          formulaTex: String.raw`Q_{\mathrm{EC}} = \left[m({}^A_Z\mathrm{X}) - m({}^A_{Z-1}\mathrm{Y})\right]c^2, \qquad Q_{\beta^+} = Q_{\mathrm{EC}} - 2 m_e c^2 = Q_{\mathrm{EC}} - 1.022\;\mathrm{MeV}`,
          conditionNote: String.raw`Spontaneous $\beta^+$ emission requires $\Delta m_{\mathrm{atom}} c^2 > 1.022\;\mathrm{MeV}$; below this threshold only $\mathrm{EC}$ occurs.`,
        },
        {
          name: 'Alpha-Decay Recoil Partition',
          formulaTex: String.raw`K_\alpha = \dfrac{m_d}{m_d + m_\alpha}\,Q_\alpha, \qquad K_d = \dfrac{m_\alpha}{m_d + m_\alpha}\,Q_\alpha`,
          conditionNote: String.raw`Valid for two-body $\alpha$ decay from rest; $K_\alpha$ is strictly monoenergetic whereas $\beta^\pm$ spectra are continuous.`,
        },
      ],
      commonMistakes: [
        String.raw`Decreasing $Z$ during $\beta^-$ decay instead of increasing $Z$ by $+1$; balancing $Z_{\mathrm{parent}} = Z_{\mathrm{daughter}} + (-1)$ gives $Z_{\mathrm{daughter}} = Z_{\mathrm{parent}} + 1$.`,
        String.raw`Forgetting to subtract $2 m_e c^2 = 1.022\;\mathrm{MeV}$ when computing $Q_{\beta^+}$ from neutral atomic masses (which wrongly predicts $\beta^+$ emission for pure-$\mathrm{EC}$ nuclides like $\ce{^7_4Be}$).`,
        String.raw`Assuming the emitted $\alpha$ particle carries $100\%$ of $Q_\alpha$; momentum conservation transfers $\dfrac{4}{A}\,Q_\alpha$ to the recoiling daughter nucleus.`,
      ],
    },
    {
      id: 'chem-25-2',
      chapterNumber: 25,
      sectionCode: '25.2',
      title: String.raw`Nuclear Stability: The Band of Stability, Nucleon Pairing, Magic Numbers, and the Shell Model`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-5', 'chem-25-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Interactive Periodic Table & Isotope Explorer',
          context: String.raw`Inspect atomic numbers $Z = 1\text{ to }118$, stable heavy boundary at $\ce{^{208}_{82}Pb}$, and superheavy elements.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain why the **band (belt) of stability** curves upward from $\dfrac{N}{Z} = 1.0$ ($Z \le 20$) to $\dfrac{N}{Z} \approx 1.54$ at $\ce{^{208}_{82}Pb}$ and terminates above $Z = 82$, and diagnose decay modes directly from position relative to the band.`,
        String.raw`Apply **even-odd nucleon pairing** rules and **isobaric mass parabolas** to explain why odd-$A$ isobars have only one $\beta$-stable nuclide whereas even-$A$ isobars can have two or three (and why odd-odd $\ce{^{40}_{19}K}$ undergoes branched $\beta^-$ and $\mathrm{EC}/\beta^+$ decay).`,
        String.raw`Recognize nuclear **magic numbers** ($2, 8, 20, 28, 50, 82, 126$), doubly magic nuclei ($\ce{^4_2He}$, $\ce{^{16}_8O}$, $\ce{^{40}_{20}Ca}$, $\ce{^{208}_{82}Pb}$), spin-orbit shell closures, and neutron separation energy drops.`,
      ],
      overviewTex: String.raw`Out of more than $3{,}300$ known nuclides, only $251$ are observationally stable (and only $\sim 286$ are primordial). Stability emerges from a delicate quantum tug-of-war between the short-range attractive **strong nuclear force**, long-range **proton-proton Coulomb repulsion**, **spin-paired nucleon coupling**, and discrete **nuclear shell closures** analogous to noble-gas electron configurations.`,
      lectureBlocks: [
        {
          id: 'chem-25-2-b1',
          heading: String.raw`1. Strong Force vs. Coulomb Repulsion and the Band of Stability`,
          bodyTex: String.raw`Inside a nucleus, two opposing forces determine which $(Z, N)$ combinations survive:
- **Strong nuclear force:** Acts equally between $p\text{-}p$, $n\text{-}n$, and $p\text{-}n$ pairs, is overwhelmingly attractive at $1\text{ to }2\;\mathrm{fm}$, and **saturates** (each nucleon attracts only its immediate neighbors, contributing energy $\propto A$).
- **Electrostatic Coulomb repulsion:** Acts across the **entire nuclear diameter** between every proton pair, destabilizing the nucleus by $\propto \dfrac{Z(Z - 1)}{R} \propto \dfrac{Z(Z - 1)}{A^{1/3}}$.

Plotting stable nuclides on an $N$ vs. $Z$ **Segrè chart** defines the **band of stability**:
1. **Light nuclei ($Z \le 20$):** Coulomb repulsion is small, so Pauli exclusion favors equal proton and neutron Fermi levels: $\dfrac{N}{Z} \approx 1.0$ (e.g., $\ce{^{12}_6C}$, $\ce{^{16}_8O}$, $\ce{^{40}_{20}Ca}$).
2. **Medium to heavy nuclei ($20 < Z \le 82$):** Growing $Z^2$ Coulomb repulsion requires extra neutral "nuclear glue" (neutrons) to dilute proton repulsion, bending the stable valley steadily upward to $\dfrac{N}{Z} = \dfrac{126}{82} = 1.537$ at $\ce{^{208}_{82}Pb}$.
3. **Decay diagnosis by region:**
   - **Above the band (neutron-rich, high $\dfrac{N}{Z}$):** $\beta^-$ decay converts $n \to p$ (moving diagonally down-right by $\Delta N = -1, \Delta Z = +1$ toward the band).
   - **Below the band (proton-rich, low $\dfrac{N}{Z}$):** $\beta^+$ emission or $\mathrm{EC}$ converts $p \to n$ (moving diagonally up-left by $\Delta N = +1, \Delta Z = -1$).
   - **Beyond $Z = 82$ ($\ce{Pb}$):** No number of neutrons can permanently overcome Coulomb repulsion; heavy nuclei undergo **$\alpha$ decay** (or spontaneous fission for $Z \ge 90$). Even $\ce{^{209}_{83}Bi}$ is technically $\alpha$-radioactive ($t_{1/2} = 1.9 \times 10^{19}\;\mathrm{yr}$, $\sim 10^9$ times the age of the universe).`,
        },
        {
          id: 'chem-25-2-b2',
          heading: String.raw`2. Even-Odd Nucleon Pairing and Isobaric Mass Parabolas`,
          bodyTex: String.raw`Like paired electrons in atomic orbitals, two identical nucleons ($p\uparrow p\downarrow$ or $n\uparrow n\downarrow$) in the same nuclear orbital enjoy a large **pairing stabilization energy** ($\delta \sim 1\text{ to }3\;\mathrm{MeV}$). The census of Earth's stable nuclides reveals a dramatic even-odd bias:

$$\begin{array}{lll}
\hline
\textbf{Protons (}Z\textbf{)} & \textbf{Neutrons (}N\textbf{)} & \textbf{Number of Stable Nuclides} \\
\hline
\text{Even} & \text{Even} & 146\;\text{(majority; all have nuclear spin } I = 0\text{)} \\
\text{Even} & \text{Odd} & 53 \\
\text{Odd} & \text{Even} & 48 \\
\text{Odd} & \text{Odd} & 4\;\text{(only }\ce{^2_1H},\;\ce{^6_3Li},\;\ce{^{10}_5B},\;\ce{^{14}_7N}\text{)} \\
\hline
\end{array}$$

Notice why odd-odd nuclides are virtually absent above $\ce{^{14}_7N}$: along an **even-$A$ isobar** (fixed $A$, varying $Z$), the atomic mass $M(A, Z)$ splits into **two stacked parabolas** separated by $2\delta$ (a lower **even-even** parabola and an upper **odd-odd** parabola). Every odd-odd nuclide sits above at least one neighboring even-even nuclide and can lower its mass by $\beta^-$ or $\mathrm{EC}/\beta^+$ decay (e.g., $\ce{^{40}_{19}K}$ sits between $\ce{^{40}_{18}Ar}$ and $\ce{^{40}_{20}Ca}$ and decays to **both**). By contrast, along an **odd-$A$ isobar**, all nuclides lie on a **single parabola** ($\delta = 0$), leaving **only one** $\beta$-stable nuclide (explaining why technetium $Z = 43$ and promethium $Z = 61$ have zero stable isotopes: every candidate mass number is already occupied by a more stable even-$Z$ neighbor).`,
        },
        {
          id: 'chem-25-2-b3',
          heading: String.raw`3. Nuclear Magic Numbers, the Nuclear Shell Model, and the Island of Stability`,
          bodyTex: String.raw`Just as closed electronic shells ($2, 10, 18, 36, 54, 86$) produce inert noble gases, nuclei with specific **magic numbers** of protons or neutrons exhibit extraordinary binding energies, elevated natural abundances, unusually low neutron-capture cross-sections, and large jumps in nucleon separation energy:
$$\text{Magic numbers:} \quad Z \text{ or } N \in \{2,\;8,\;20,\;28,\;50,\;82,\;126\}$$
Nuclides with **both** $Z$ and $N$ magic are **doubly magic** and exceptionally stable: $\ce{^4_2He}$ ($2, 2$), $\ce{^{16}_8O}$ ($8, 8$), $\ce{^{40}_{20}Ca}$ ($20, 20$), $\ce{^{48}_{20}Ca}$ ($20, 28$), and $\ce{^{208}_{82}Pb}$ ($82, 126$, the heaviest stable nuclide). Maria Goeppert Mayer and J. Hans D. Jensen (1963 Nobel Prize) explained all magic numbers above $20$ by introducing strong **nuclear spin-orbit coupling** ($\mathbf{L}\cdot\mathbf{S}$), which lowers high-angular-momentum $j = \ell + \dfrac{1}{2}$ subshells into the shell below.

**Nucleon Separation Energy:** The energy required to pluck one neutron from $\,{}^{A}_{Z}\mathrm{X}$ (the nuclear analog of ionization energy) is:
$$S_n({}^{A}_{Z}\mathrm{X}) = \left[m({}^{A-1}_{Z}\mathrm{X}) + m_n - m({}^{A}_{Z}\mathrm{X})\right]c^2$$
$S_n$ peaks sharply at magic $N$ and plummets abruptly at $N + 1$. Extrapolating shell closures predicts a superheavy **Island of Stability** near $Z = 114\text{ to }120$ and $N = 184$ where enhanced shell barriers dramatically extend half-lives against spontaneous fission.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-2-ex1',
          number: '25.2.1',
          title: String.raw`Predicting Decay Modes from $\dfrac{N}{Z}$, Pairing, and Magic Numbers`,
          promptTex: String.raw`For each radioactive nuclide, calculate $\dfrac{N}{Z}$, identify its position relative to the band of stability, and predict its primary decay mode: (a) $\ce{^{14}_6C}$, (b) $\ce{^{18}_9F}$, (c) $\ce{^{90}_{38}Sr}$, and (d) $\ce{^{212}_{84}Po}$.`,
          stepsNote: String.raw`Compare $\dfrac{N}{Z}$ to $1.0$ for $Z \le 20$, to $\approx 1.25\text{ to }1.30$ near $Z = 38$, and check $Z > 82$ for heavy $\alpha$ emitters.`,
          solutionTex: String.raw`- (a) **$\ce{^{14}_6C}$** ($Z = 6, N = 8 \implies \dfrac{N}{Z} = 1.33 > 1.0$): Above the band (neutron-rich) $\implies$ **$\beta^-$ emission** to stable odd-odd $\ce{^{14}_7N}$ ($\dfrac{N}{Z} = 1.00$).
- (b) **$\ce{^{18}_9F}$** ($Z = 9, N = 9$, odd-odd): Although $\dfrac{N}{Z} = 1.00$, odd-odd pairing destabilizes $\ce{^{18}_9F}$ relative to even-even $\ce{^{18}_8O}$ ($Z = 8$ magic) $\implies$ **$\beta^+$ emission ($96.9\%$) / $\mathrm{EC}$ ($3.1\%$)** to $\ce{^{18}_8O}$.
- (c) **$\ce{^{90}_{38}Sr}$** ($Z = 38, N = 52 \implies \dfrac{N}{Z} = 1.37$, above stable $\ce{^{88}_{38}Sr}$ at $N = 50$ magic): Neutron-rich fission product $\implies$ **$\beta^-$ emission** ($\to \ce{^{90}_{39}Y} \xrightarrow{\beta^-} \ce{^{90}_{40}Zr}$, where $N = 50$ is magic).
- (d) **$\ce{^{212}_{84}Po}$** ($Z = 84 > 82$, $N = 128$): Heavy nucleus just $2$ protons and $2$ neutrons above doubly magic $\ce{^{208}_{82}Pb}$ $\implies$ ultra-fast **$\alpha$ decay** ($t_{1/2} = 299\;\mathrm{ns}$) directly to $\ce{^{208}_{82}Pb}$.`,
        },
        {
          id: 'chem-25-2-ex2',
          number: '25.2.2',
          title: String.raw`Isobaric Mass Parabola Analysis of Dual-Decay $\ce{^{40}_{19}K}$`,
          promptTex: String.raw`Consider the three $A = 40$ isobars $\ce{^{40}_{18}Ar}$ ($39.962383\;\mathrm{u}$), $\ce{^{40}_{19}K}$ ($39.963998\;\mathrm{u}$), and $\ce{^{40}_{20}Ca}$ ($39.962591\;\mathrm{u}$). (a) Classify each by $(Z, N)$ parity. (b) Compute $Q_{\beta^-}$ for $\ce{^{40}_{19}K -> ^{40}_{20}Ca}$ and $Q_{\mathrm{EC}}$ / $Q_{\beta^+}$ for $\ce{^{40}_{19}K -> ^{40}_{18}Ar}$, and explain why $\ce{^{40}_{18}Ar}$ and $\ce{^{40}_{20}Ca}$ are both $\beta$-stable.`,
          stepsNote: String.raw`Compare neutral atomic masses directly; both daughter even-even nuclei have lower masses than the central odd-odd nucleus.`,
          solutionTex: String.raw`(a) Parity classification:
- $\ce{^{40}_{18}Ar}$ ($18p, 22n$): **even-even**
- $\ce{^{40}_{19}K}$ ($19p, 21n$): **odd-odd** (elevated on the upper mass parabola)
- $\ce{^{40}_{20}Ca}$ ($20p, 20n$): **even-even** (doubly magic)

(b) Disintegration $Q$-values from $\ce{^{40}_{19}K}$:
- **To $\ce{^{40}_{20}Ca}$ ($\beta^-$):**
$$Q_{\beta^-} = (39.963998 - 39.962591)(931.494) = +1.311\;\mathrm{MeV} > 0 \quad (89.28\%\text{ branch})$$
- **To $\ce{^{40}_{18}Ar}$ ($\mathrm{EC}$ and $\beta^+$):**
$$Q_{\mathrm{EC}} = (39.963998 - 39.962383)(931.494) = +1.504\;\mathrm{MeV} > 0 \quad (10.72\%\text{ branch})$$
$$Q_{\beta^+} = 1.504 - 1.022 = +0.482\;\mathrm{MeV} > 0 \quad (\text{minor } 0.001\%\text{ }\beta^+\text{ branch})$$
Neither $\ce{^{40}_{18}Ar}$ nor $\ce{^{40}_{20}Ca}$ can decay into the other by a single $\beta$ step because odd-odd $\ce{^{40}_{19}K}$ sits higher in mass between them, creating an insurmountable energy barrier.`,
        },
        {
          id: 'chem-25-2-ex3',
          number: '25.2.3',
          title: String.raw`Quantifying the $N = 126$ Magic Shell Closure via Neutron Separation Energy $S_n$`,
          promptTex: String.raw`Given neutral atomic masses $m(\ce{^{207}_{82}Pb}) = 206.975897\;\mathrm{u}$, $m(\ce{^{208}_{82}Pb}) = 207.976652\;\mathrm{u}$, $m(\ce{^{209}_{82}Pb}) = 208.981090\;\mathrm{u}$, and $m_n = 1.008665\;\mathrm{u}$, compute the neutron separation energies $S_n(\ce{^{208}_{82}Pb})$ and $S_n(\ce{^{209}_{82}Pb})$ and interpret the dramatic gap.`,
          stepsNote: String.raw`Use $S_n({}^A_Z\mathrm{X}) = [m({}^{A-1}_Z\mathrm{X}) + m_n - m({}^A_Z\mathrm{X})](931.494\;\mathrm{MeV\cdot u^{-1}})$.`,
          solutionTex: String.raw`1. **Removing the $126$th neutron from doubly magic $\ce{^{208}_{82}Pb}$ ($N = 126$):**
$$S_n(\ce{^{208}_{82}Pb}) = (206.975897 + 1.008665 - 207.976652)(931.494) = (0.007910)(931.494) = 7.368\;\mathrm{MeV}$$

2. **Removing the $127$th neutron from $\ce{^{209}_{82}Pb}$ ($N = 127$):**
$$S_n(\ce{^{209}_{82}Pb}) = (207.976652 + 1.008665 - 208.981090)(931.494) = (0.004227)(931.494) = 3.937\;\mathrm{MeV}$$

3. **Shell-gap drop:**
$$\Delta S_n = 7.368 - 3.937 = 3.431\;\mathrm{MeV}$$
Just as the ionization energy drops sharply from noble-gas $\ce{Ne}$ to alkali-metal $\ce{Na}$, adding a $127$th neutron forces it into a brand-new, weakly bound outer nuclear shell above the closed $N = 126$ core.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-2-pp1',
          number: '25.2.1',
          title: String.raw`Spotting Doubly Magic Nuclides and Unstable Regions`,
          difficulty: 'Foundational',
          promptTex: String.raw`Which of the following nuclides are **doubly magic**, which are **singly magic**, and which are **neither**: (a) $\ce{^{48}_{20}Ca}$, (b) $\ce{^{120}_{50}Sn}$, (c) $\ce{^{56}_{26}Fe}$, (d) $\ce{^{208}_{82}Pb}$, and (e) $\ce{^{132}_{50}Sn}$?`,
          hintTex: String.raw`Check both $Z$ and $N = A - Z$ against $\{2, 8, 20, 28, 50, 82, 126\}$.`,
          solutionTex: String.raw`- (a) $\ce{^{48}_{20}Ca}$ ($Z = 20, N = 28$): **Doubly magic**.
- (b) $\ce{^{120}_{50}Sn}$ ($Z = 50, N = 70$): **Singly magic** ($Z = 50$; tin has $10$ stable isotopes, the most of any element).
- (c) $\ce{^{56}_{26}Fe}$ ($Z = 26, N = 30$): **Neither** (even-even near the binding-energy peak, though not magic).
- (d) $\ce{^{208}_{82}Pb}$ ($Z = 82, N = 126$): **Doubly magic**.
- (e) $\ce{^{132}_{50}Sn}$ ($Z = 50, N = 82$): **Doubly magic** (short-lived neutron-rich fission fragment with strong shell stabilization).`,
        },
        {
          id: 'chem-25-2-pp2',
          number: '25.2.2',
          title: String.raw`Why Tin ($Z = 50$) Has $10$ Stable Isotopes While Technetium ($Z = 43$) Has Zero`,
          difficulty: 'Standard',
          promptTex: String.raw`Contrast the isotopic stability of even-$Z$, magic-proton tin ($Z = 50$, $10$ stable isotopes) with odd-$Z$ technetium ($Z = 43$, $0$ stable isotopes) using nucleon pairing and isobaric mass parabolas.`,
          hintTex: String.raw`Consider whether $Z = 43$ isotopes are odd-odd (for even $A$) or odd-even (for odd $A$) compared with neighboring $Z = 42$ ($\ce{Mo}$) and $Z = 44$ ($\ce{Ru}$).`,
          solutionTex: String.raw`Tin ($Z = 50$) combines **even-$Z$ proton pairing** with a **closed magic proton shell**, lowering the entire $Z = 50$ energy valley so $7$ even-even and $3$ even-odd isotopes sit at local mass minima. Conversely, technetium ($Z = 43$) is odd-$Z$: every even-$A$ $\ce{Tc}$ isotope is **odd-odd** (unstable toward neighboring even-even $\ce{Mo}$ or $\ce{Ru}$), and at the only two odd mass numbers in its stability window ($A = 97, 99$), neighboring $\ce{^{97}_{42}Mo}$ and $\ce{^{99}_{44}Ru}$ sit slightly lower on the single odd-$A$ mass parabola, leaving $\ce{Tc}$ with zero stable isotopes.`,
        },
        {
          id: 'chem-25-2-pp3',
          number: '25.2.3',
          title: String.raw`Deriving the Optimal Band-of-Stability Line $Z_{\mathrm{opt}}(A)$`,
          difficulty: 'Derivation',
          promptTex: String.raw`In the liquid-drop model (Section 25.4), the atomic mass of an isobar of fixed $A$ varies with $Z$ according to $M(A, Z) c^2 = \text{const} + (m_p + m_e - m_n)c^2 Z + a_C \dfrac{Z^2}{A^{1/3}} + a_A \dfrac{(A - 2Z)^2}{A}$, where $a_C = 0.711\;\mathrm{MeV}$, $a_A = 23.70\;\mathrm{MeV}$, and $(m_p + m_e - m_n)c^2 = -0.782\;\mathrm{MeV}$. Differentiate with respect to $Z$ and set $\dfrac{\partial M}{\partial Z} = 0$ to derive $Z_{\mathrm{opt}}(A)$, then evaluate $Z_{\mathrm{opt}}$ and $\dfrac{N}{Z}$ at $A = 40$ and $A = 208$.`,
          hintTex: String.raw`Expand $(A - 2Z)^2 = A^2 - 4AZ + 4Z^2$ before differentiating, and solve linearly for $Z$.`,
          solutionTex: String.raw`Differentiating $M(A, Z) c^2$ with respect to $Z$ at constant $A$:
$$\dfrac{\partial (M c^2)}{\partial Z} = -0.782 + \dfrac{2 a_C}{A^{1/3}}\,Z + \dfrac{a_A}{A}(-4A + 8Z) = 0$$
Collecting terms in $Z$:
$$Z\!\left(\dfrac{2 a_C}{A^{1/3}} + \dfrac{8 a_A}{A}\right) = 4 a_A + 0.782 \implies Z_{\mathrm{opt}}(A) = \dfrac{4 a_A + 0.782}{\dfrac{8 a_A}{A} + \dfrac{2 a_C}{A^{1/3}}} \approx \dfrac{\dfrac{A}{2}}{1 + \dfrac{a_C}{4 a_A} A^{2/3}} = \dfrac{A}{2 + 0.0150\,A^{2/3}}$$
Evaluating the exact expression (including the $0.782\;\mathrm{MeV}$ $n\text{-}H$ mass difference):
- At $A = 40$: $Z_{\mathrm{opt}} = \dfrac{95.58}{4.740 + 0.416} = 18.5 \approx 19\text{ to }20$ ($\dfrac{N}{Z} \approx 1.0\text{ to }1.1$).
- At $A = 208$: $Z_{\mathrm{opt}} = \dfrac{95.58}{0.9115 + 0.2400} = 83.0 \approx 82\text{ to }83$ ($\dfrac{N}{Z} = \dfrac{126}{82} = 1.54$, reproducing the upward bend of the band of stability).`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Optimal Band-of-Stability Charge $Z_{\mathrm{opt}}(A)$`,
          formulaTex: String.raw`Z_{\mathrm{opt}}(A) \approx \dfrac{A}{2 + 0.0150\,A^{2/3}}`,
          conditionNote: String.raw`Gives $\dfrac{N}{Z} \approx 1$ for light nuclei and curves upward to $\dfrac{N}{Z} \approx 1.54$ near $A = 208$ due to Coulomb repulsion.`,
        },
        {
          name: 'Neutron Separation Energy $S_n$',
          formulaTex: String.raw`S_n({}^{A}_{Z}\mathrm{X}) = \left[m({}^{A-1}_{Z}\mathrm{X}) + m_n - m({}^{A}_{Z}\mathrm{X})\right]c^2`,
          conditionNote: String.raw`Peaks sharply at nuclear magic numbers ($2, 8, 20, 28, 50, 82, 126$) and drops abruptly at $N_{\mathrm{magic}} + 1$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming $\dfrac{N}{Z} = 1.0$ is ideal for heavy elements; above $Z = 20$, stable nuclei require progressively larger $\dfrac{N}{Z}$ up to $1.54$ at $\ce{^{208}_{82}Pb}$.`,
        String.raw`Predicting $\beta^-$ decay when a nuclide sits **below** the band of stability; proton-rich nuclides ($\dfrac{N}{Z}$ too low) decay by $\beta^+$ or $\mathrm{EC}$, whereas neutron-rich nuclides ($\dfrac{N}{Z}$ too high) decay by $\beta^-$.`,
        String.raw`Confusing nuclear magic numbers ($2, 8, 20, 28, 50, 82, 126$) with atomic noble-gas electron counts ($2, 10, 18, 36, 54, 86$); strong nuclear spin-orbit coupling shifts every shell closure above $20$.`,
      ],
    },
    {
      id: 'chem-25-3',
      chapterNumber: 25,
      sectionCode: '25.3',
      title: String.raw`Kinetics of Radioactive Decay, Bateman Serial Equilibria, and Radiometric Dating`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-20-2', 'chem-25-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & First-Order Decay Lab',
          context: String.raw`Explore exponential first-order decay curves, constant half-life intervals, and log-linear plots.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'First-Order Exponential Decay ODE',
          context: String.raw`Solve $\dfrac{dN}{dt} = -\lambda N$ and the inhomogeneous Bateman ODE $\dfrac{dN_2}{dt} = \lambda_1 N_1 - \lambda_2 N_2$.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply first-order nuclear decay kinetics ($N(t) = N_0 e^{-\lambda t}$, activity $\mathcal{A}(t) = \lambda N(t)$ in $\mathrm{Bq}$ and $\mathrm{Ci}$, specific activity $\mathcal{A}_{\mathrm{sp}} = \dfrac{\lambda N_A}{M}$, half-life $t_{1/2} = \dfrac{\ln 2}{\lambda}$, and mean lifetime $\tau = \dfrac{1}{\lambda}$).`,
        String.raw`Solve two-step **Bateman serial decay** ($\mathrm{A} \xrightarrow{\lambda_1} \mathrm{B} \xrightarrow{\lambda_2} \mathrm{C}$), compute peak daughter time $t_{\max}$, and distinguish **transient equilibrium** ($\lambda_2 > \lambda_1$) from **secular equilibrium** ($\lambda_2 \gg \lambda_1$).`,
        String.raw`Calculate archaeological ages via **$\ce{^{14}C}$ radiocarbon dating** and geological crystallization ages via **$\ce{^{238}U}/\ce{^{206}Pb}$** and branched **$\ce{^{40}K}/\ce{^{40}Ar}$** radiometric clocks.`,
      ],
      overviewTex: String.raw`Because nuclear decay is governed by internal quantum tunneling or weak-force transitions shielded from chemical bonding and thermal collisions, every radionuclide obeys an **exact, temperature-independent first-order rate law** ($\mathcal{A} = \lambda N$). Extending this single-exponential law to parent-daughter decay chains yields **transient and secular equilibria** (powering hospital $\ce{^{99m}Tc}$ generators) and absolute radiometric clocks spanning millennia ($\ce{^{14}C}$) to the $4.54\;\mathrm{Gyr}$ age of the Solar System ($\ce{U\text{-}Pb}$, $\ce{K\text{-}Ar}$).`,
      lectureBlocks: [
        {
          id: 'chem-25-3-b1',
          heading: String.raw`1. First-Order Decay Kinetics, Activity Units, and Branching Decay`,
          bodyTex: String.raw`Each unstable nucleus has a constant decay probability per unit time $\lambda$ (**decay constant**), independent of temperature, pressure, or chemical state (except minute $< 0.1\%$ electron-density shifts in $\mathrm{EC}$ of light atoms like $\ce{^7Be}$):
$$-\dfrac{dN}{dt} = \lambda N \implies N(t) = N_0 e^{-\lambda t}, \qquad \mathcal{A}(t) = \lambda N(t) = \mathcal{A}_0 e^{-\lambda t}$$
$$\ln\!\left(\dfrac{N_0}{N(t)}\right) = \ln\!\left(\dfrac{\mathcal{A}_0}{\mathcal{A}(t)}\right) = \lambda t = \dfrac{\ln 2}{t_{1/2}}\,t, \qquad t_{1/2} = \dfrac{\ln 2}{\lambda} \approx \dfrac{0.69315}{\lambda}, \qquad \tau = \dfrac{1}{\lambda} = \dfrac{t_{1/2}}{\ln 2}$$

**Activity Units & Specific Activity:**
- SI unit: **$1\;\text{becquerel}\;(\mathrm{Bq}) = 1\;\text{disintegration}\cdot\mathrm{s^{-1}}$**.
- Traditional unit: **$1\;\text{curie}\;(\mathrm{Ci}) = 3.700 \times 10^{10}\;\mathrm{Bq}$** (originally the activity of $1\;\mathrm{g}$ of $\ce{^{226}Ra}$).
- **Specific activity** (activity per gram of pure radionuclide of molar mass $M$):
$$\mathcal{A}_{\mathrm{sp}} = \dfrac{\mathcal{A}}{m} = \dfrac{\lambda N_A}{M} = \dfrac{(\ln 2) N_A}{M\,t_{1/2}}$$
Shorter half-life produces drastically higher specific activity (making short-lived $\ce{^{99m}Tc}$ detectable at nanogram levels). When a nuclide decays by two competing branches (e.g., $\ce{^{40}K}$ via $\beta^-$ and $\mathrm{EC}$), the partial decay constants add directly:
$$\lambda_{\mathrm{tot}} = \lambda_1 + \lambda_2, \qquad f_1 = \dfrac{\lambda_1}{\lambda_{\mathrm{tot}}}, \qquad \dfrac{1}{t_{1/2,\mathrm{tot}}} = \dfrac{1}{t_{1/2,1}} + \dfrac{1}{t_{1/2,2}}$$`,
        },
        {
          id: 'chem-25-3-b2',
          heading: String.raw`2. Bateman Serial Decay, Transient Equilibrium, and Secular Equilibrium`,
          bodyTex: String.raw`In a two-step decay chain $\mathrm{A} \xrightarrow{\lambda_1} \mathrm{B} \xrightarrow{\lambda_2} \mathrm{C}$ starting with pure parent ($N_1(0) = N_{1,0}$, $N_2(0) = 0$), the daughter obeys the linear first-order ODE $\dfrac{dN_2}{dt} = \lambda_1 N_1(t) - \lambda_2 N_2(t)$, whose exact **Bateman solution** is:
$$N_2(t) = \dfrac{\lambda_1}{\lambda_2 - \lambda_1}\,N_{1,0}\!\left(e^{-\lambda_1 t} - e^{-\lambda_2 t}\right), \qquad \mathcal{A}_2(t) = \dfrac{\lambda_2}{\lambda_2 - \lambda_1}\,\mathcal{A}_{1,0}\!\left(e^{-\lambda_1 t} - e^{-\lambda_2 t}\right)$$
Setting $\dfrac{dN_2}{dt} = 0$ locates the exact time $t_{\max}$ at which daughter activity peaks (where $\mathcal{A}_2(t_{\max}) = \mathcal{A}_1(t_{\max})$ for a $100\%$ branch):
$$t_{\max} = \dfrac{\ln(\lambda_2 / \lambda_1)}{\lambda_2 - \lambda_1}$$

Three kinetic regimes govern all parent-daughter systems:
1. **Secular Equilibrium ($\lambda_2 \gg \lambda_1$, i.e., $t_{1/2,1} \gg t_{1/2,2}$):** For $t \gg t_{1/2,2}$, $e^{-\lambda_2 t} \to 0$ and $\dfrac{\lambda_2}{\lambda_2 - \lambda_1} \to 1$, so **daughter activity locks identically equal to parent activity**:
$$\mathcal{A}_2(t) \approx \mathcal{A}_1(t) \implies \dfrac{N_2}{N_1} \approx \dfrac{\lambda_1}{\lambda_2} = \dfrac{t_{1/2,2}}{t_{1/2,1}}$$
Example: In undisturbed uranium ore, every daughter from $\ce{^{238}U}$ through $\ce{^{226}Ra}$ and $\ce{^{222}Rn}$ exhibits the same activity.
2. **Transient Equilibrium ($\lambda_2 > \lambda_1$, moderately shorter-lived daughter):** For $t \gg t_{1/2,2}$, $e^{-\lambda_2 t} \to 0$ while $\dfrac{\lambda_2}{\lambda_2 - \lambda_1} > 1$, so daughter activity decays at the **parent's half-life** at a constant elevated ratio (multiplied by branching yield $f$ if branched):
$$\dfrac{\mathcal{A}_2(t)}{\mathcal{A}_1(t)} \longrightarrow f\,\dfrac{\lambda_2}{\lambda_2 - \lambda_1} = f\,\dfrac{t_{1/2,1}}{t_{1/2,1} - t_{1/2,2}}$$
Example: Hospital $\ce{^{99}Mo}$ ($65.94\;\mathrm{h}$) / $\ce{^{99m}Tc}$ ($6.007\;\mathrm{h}$) "moly cow" generators regenerate fresh $\ce{^{99m}Tc}$ daily.
3. **No Equilibrium ($\lambda_2 < \lambda_1$):** The parent dies out first, leaving pure daughter decaying at its own slower $\lambda_2$.`,
        },
        {
          id: 'chem-25-3-b3',
          heading: String.raw`3. Radiometric Dating Clocks: $\ce{^{14}C}$, $\ce{U\text{-}Pb}$, and Branched $\ce{K\text{-}Ar}$`,
          bodyTex: String.raw`**1. Radiocarbon ($\ce{^{14}C}$) Dating ($t_{1/2} = 5730\;\mathrm{yr}$, useful range $\sim 500\text{ to }50{,}000\;\mathrm{yr}$):**
Cosmic-ray secondary neutrons constantly synthesize $\ce{^{14}C}$ in the upper atmosphere via $\ce{^{14}_7N + ^1_0n -> ^{14}_6C + ^1_1p}$. Living organisms exchange $\ce{^{14}CO2}$ with the biosphere, maintaining a steady specific activity $\mathcal{A}_0 \approx 15.3\;\mathrm{dpm\cdot g^{-1}\;C}$ ($\approx 0.255\;\mathrm{Bq\cdot g^{-1}\;C}$). At death, carbon uptake ceases and $\ce{^{14}C}$ decays via $\beta^-$ emission to $\ce{^{14}N}$:
$$t = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(\dfrac{\mathcal{A}_0}{\mathcal{A}_t}\right)$$
High-precision archaeology calibrates raw radiocarbon ages against **dendrochronology** (tree rings) and corrects for industrial fossil-fuel dilution (**Suess effect**) and $1950\text{s}$ nuclear bomb testing.

**2. Geological $\ce{^{238}U}/\ce{^{206}Pb}$ Dating ($t_{1/2} = 4.468 \times 10^9\;\mathrm{yr}$):**
Zircon crystals ($\ce{ZrSiO4}$) readily incorporate $\ce{U^{4+}}$ while completely rejecting $\ce{Pb^{2+}}$ during magma crystallization ($N_{\ce{Pb}}(0) = 0$). Because intermediate daughters have negligible half-lives compared to $\ce{^{238}U}$, every decayed $\ce{^{238}U}$ atom rapidly becomes one $\ce{^{206}Pb}$ atom ($N_{\ce{U},0} = N_{\ce{U}}(t) + N_{\ce{Pb}}(t)$):
$$t = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(1 + \dfrac{N_{\ce{Pb}}}{N_{\ce{U}}}\right)$$

**3. Branched $\ce{^{40}K}/\ce{^{40}Ar}$ Dating ($t_{1/2} = 1.248 \times 10^9\;\mathrm{yr}$):**
Molten lava outgasses all preexisting argon; once solid, trapped radiogenic $\ce{^{40}Ar}$ accumulates **only from the $f_{\mathrm{EC}} = 0.1072$ ($10.72\%$) electron-capture branch** of total $\ce{^{40}K}$ decay ($N_{\ce{Ar}}(t) = f_{\mathrm{EC}}[N_{\ce{K},0} - N_{\ce{K}}(t)]$), giving:
$$t = \dfrac{1}{\lambda_{\mathrm{tot}}}\ln\!\left(1 + \dfrac{1}{f_{\mathrm{EC}}}\dfrac{N_{\ce{Ar}}}{N_{\ce{K}}}\right)$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-3-ex1',
          number: '25.3.1',
          title: String.raw`Radiocarbon ($\ce{^{14}C}$) Archaeological Age and Zircon $\ce{^{238}U}/\ce{^{206}Pb}$ Rock Dating`,
          promptTex: String.raw`(a) An ancient wooden beam displays a $\ce{^{14}C}$ specific activity of $8.20\;\mathrm{dpm\cdot g^{-1}\;C}$ vs. $15.3\;\mathrm{dpm\cdot g^{-1}\;C}$ in living wood ($t_{1/2} = 5730\;\mathrm{yr}$). Calculate the wood's age. (b) An igneous zircon crystal contains $0.350\;\mathrm{mg}$ of radiogenic $\ce{^{206}Pb}$ per $1.00\;\mathrm{mg}$ of remaining $\ce{^{238}U}$ ($t_{1/2} = 4.468 \times 10^9\;\mathrm{yr}$). Compute its crystallization age.`,
          stepsNote: String.raw`In (b), *always* convert the mass ratio to an **atom (mole) ratio** using molar masses $206$ vs. $238\;\mathrm{g\cdot mol^{-1}}$ before inserting into the logarithm.`,
          solutionTex: String.raw`(a) Decay constant $\lambda = \dfrac{\ln 2}{5730\;\mathrm{yr}} = 1.2097 \times 10^{-4}\;\mathrm{yr^{-1}}$:
$$t = \dfrac{1}{1.2097 \times 10^{-4}\;\mathrm{yr^{-1}}}\ln\!\left(\dfrac{15.3}{8.20}\right) = \dfrac{0.6237}{1.2097 \times 10^{-4}} = 5156\;\mathrm{yr}$$

(b) Converting mass ratio to atom ratio:
$$\dfrac{N_{\ce{Pb}}}{N_{\ce{U}}} = \dfrac{0.350\;\mathrm{mg} / 206\;\mathrm{g\cdot mol^{-1}}}{1.00\;\mathrm{mg} / 238\;\mathrm{g\cdot mol^{-1}}} = 0.350 \times \dfrac{238}{206} = 0.4044$$
Applying the $\ce{U\text{-}Pb}$ age formula:
$$t = \dfrac{4.468 \times 10^9\;\mathrm{yr}}{\ln 2}\ln(1 + 0.4044) = (6.446 \times 10^9)(0.3396) = 2.19 \times 10^9\;\mathrm{yr}$$`,
        },
        {
          id: 'chem-25-3-ex2',
          number: '25.3.2',
          title: String.raw`Specific Activity and Transient Equilibrium in a $\ce{^{99}Mo}/\ce{^{99m}Tc}$ Medical Generator`,
          promptTex: String.raw`In a hospital generator, $\ce{^{99}Mo}$ ($t_{1/2,1} = 65.94\;\mathrm{h}$) decays to diagnostic tracer $\ce{^{99m}Tc}$ ($t_{1/2,2} = 6.007\;\mathrm{h}$, $M = 98.906\;\mathrm{g\cdot mol^{-1}}$). (a) Calculate the number of $\ce{^{99m}Tc}$ atoms and mass (in $\mathrm{ng}$) needed for a $10.0\;\mathrm{mCi}$ ($3.70 \times 10^8\;\mathrm{Bq}$) patient dose. (b) Starting from freshly eluted (daughter-free) $\ce{^{99}Mo}$, compute the peak ingrowth time $t_{\max}$ and the steady transient-equilibrium ratio $\dfrac{\mathcal{A}_2}{\mathcal{A}_1}$ (both for $100\%$ single-path decay and for the true $f = 0.876$ branching yield).`,
          stepsNote: String.raw`Convert $t_{1/2,2}$ to seconds for $\mathrm{Bq}$ in (a), and keep both $\lambda_1, \lambda_2$ in $\mathrm{h^{-1}}$ for (b).`,
          solutionTex: String.raw`(a) Converting $t_{1/2,2} = (6.007\;\mathrm{h})(3600\;\mathrm{s\cdot h^{-1}}) = 2.1625 \times 10^4\;\mathrm{s}$:
$$\lambda_2 = \dfrac{\ln 2}{2.1625 \times 10^4\;\mathrm{s}} = 3.205 \times 10^{-5}\;\mathrm{s^{-1}}$$
$$N = \dfrac{\mathcal{A}}{\lambda_2} = \dfrac{3.70 \times 10^8\;\mathrm{s^{-1}}}{3.205 \times 10^{-5}\;\mathrm{s^{-1}}} = 1.154 \times 10^{13}\;\text{atoms}$$
$$m = \dfrac{1.154 \times 10^{13}}{6.022 \times 10^{23}}\,(98.906\;\mathrm{g}) = 1.90 \times 10^{-9}\;\mathrm{g} = 1.90\;\mathrm{ng}$$

(b) In $\mathrm{h^{-1}}$: $\lambda_1 = \dfrac{\ln 2}{65.94} = 0.01051\;\mathrm{h^{-1}}$ and $\lambda_2 = \dfrac{\ln 2}{6.007} = 0.1154\;\mathrm{h^{-1}}$:
$$t_{\max} = \dfrac{\ln(0.1154 / 0.01051)}{0.1154 - 0.01051} = \dfrac{2.396}{0.1049} = 22.8\;\mathrm{h}$$
(matching a once-daily hospital elution schedule).
- Single-path transient equilibrium ratio: $\dfrac{\lambda_2}{\lambda_2 - \lambda_1} = \dfrac{0.1154}{0.1049} = 1.100$.
- Accounting for the real $f = 0.876$ branching fraction of $\ce{^{99}Mo}$ to $\ce{^{99m}Tc}$: $\dfrac{\mathcal{A}_2}{\mathcal{A}_1} = (0.876)(1.100) = 0.964$.`,
        },
        {
          id: 'chem-25-3-ex3',
          number: '25.3.3',
          title: String.raw`Branched Potassium-40 Decay and $\ce{K\text{-}Ar}$ Volcanic Basalt Dating`,
          promptTex: String.raw`Potassium-$40$ has total half-life $t_{1/2} = 1.248 \times 10^9\;\mathrm{yr}$, decaying $89.28\%$ via $\beta^-$ to $\ce{^{40}Ca}$ and $10.72\%$ ($f_{\mathrm{EC}} = 0.1072$) via electron capture to $\ce{^{40}Ar}$. A lunar basalt sample has an atomic ratio $\dfrac{N(\ce{^{40}Ar})}{N(\ce{^{40}K})} = 0.0850$ with zero initial trapped argon. Determine the rock's age.`,
          stepsNote: String.raw`Remember that only $10.72\%$ of decayed $\ce{^{40}K}$ produces $\ce{^{40}Ar}$, so divide $\dfrac{N_{\ce{Ar}}}{N_{\ce{K}}}$ by $f_{\mathrm{EC}}$ inside the logarithm.`,
          solutionTex: String.raw`Total decay constant:
$$\lambda_{\mathrm{tot}} = \dfrac{\ln 2}{1.248 \times 10^9\;\mathrm{yr}} = 5.554 \times 10^{-10}\;\mathrm{yr^{-1}}$$
Applying the branched $\ce{K\text{-}Ar}$ age equation:
$$t = \dfrac{1}{5.554 \times 10^{-10}\;\mathrm{yr^{-1}}}\ln\!\left(1 + \dfrac{0.0850}{0.1072}\right) = \dfrac{\ln(1.7929)}{5.554 \times 10^{-10}} = \dfrac{0.5838}{5.554 \times 10^{-10}} = 1.05 \times 10^9\;\mathrm{yr}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-3-pp1',
          number: '25.3.1',
          title: String.raw`Specific Activity and Half-Life Fraction Remaining`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) What fraction of an initial $\ce{^{131}I}$ sample ($t_{1/2} = 8.02\;\mathrm{d}$) remains after $24.06\;\mathrm{d}$? (b) Compute the specific activity (in $\mathrm{Bq\cdot g^{-1}}$ and $\mathrm{Ci\cdot g^{-1}}$) of pure $\ce{^{226}Ra}$ ($t_{1/2} = 1600\;\mathrm{yr}$, $M = 226.0\;\mathrm{g\cdot mol^{-1}}$).`,
          hintTex: String.raw`Notice $24.06\;\mathrm{d}$ is an exact integer multiple of $t_{1/2}$; in (b), convert $1600\;\mathrm{yr}$ to seconds using $3.1557 \times 10^7\;\mathrm{s\cdot yr^{-1}}$.`,
          solutionTex: String.raw`- (a) $n = \dfrac{24.06}{8.02} = 3$ half-lives $\implies \dfrac{N}{N_0} = \left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8} = 0.125$ ($12.5\%$).
- (b) $\lambda = \dfrac{\ln 2}{1600 \times 3.1557 \times 10^7\;\mathrm{s}} = 1.373 \times 10^{-11}\;\mathrm{s^{-1}}$; $\mathcal{A}_{\mathrm{sp}} = \dfrac{(1.373 \times 10^{-11})(6.022 \times 10^{23})}{226.0} = 3.66 \times 10^{10}\;\mathrm{Bq\cdot g^{-1}} \approx 0.99\;\mathrm{Ci\cdot g^{-1}}$ (the historical origin of the curie).`,
        },
        {
          id: 'chem-25-3-pp2',
          number: '25.3.2',
          title: String.raw`Secular Equilibrium Mass Ratio of $\ce{^{226}Ra}$ to $\ce{^{238}U}$ in Pitchblende Ore`,
          difficulty: 'Standard',
          promptTex: String.raw`In an undisturbed billion-year-old uranium ore, $\ce{^{238}U}$ ($t_{1/2} = 4.468 \times 10^9\;\mathrm{yr}$) and its daughter $\ce{^{226}Ra}$ ($t_{1/2} = 1600\;\mathrm{yr}$) are in **secular equilibrium**. Calculate how many milligrams of $\ce{^{226}Ra}$ are present per metric ton ($1.00 \times 10^6\;\mathrm{g}$) of $\ce{^{238}U}$ in the ore.`,
          hintTex: String.raw`In secular equilibrium, $\lambda_1 N_1 = \lambda_2 N_2 \implies \dfrac{N_2}{N_1} = \dfrac{t_{1/2,2}}{t_{1/2,1}}$, then convert atom ratio to mass ratio.`,
          solutionTex: String.raw`Atom ratio in secular equilibrium:
$$\dfrac{N_{\ce{Ra}}}{N_{\ce{U}}} = \dfrac{t_{1/2,\ce{Ra}}}{t_{1/2,\ce{U}}} = \dfrac{1600}{4.468 \times 10^9} = 3.581 \times 10^{-7}$$
Mass of $\ce{^{226}Ra}$ per $1.00 \times 10^6\;\mathrm{g}$ of $\ce{^{238}U}$:
$$m_{\ce{Ra}} = (1.00 \times 10^6\;\mathrm{g})(3.581 \times 10^{-7})\!\left(\dfrac{226.0}{238.0}\right) = 0.340\;\mathrm{g} = 340\;\mathrm{mg}$$
(explaining why Marie and Pierre Curie had to process metric tons of pitchblende ore to isolate fractions of a gram of radium).`,
        },
        {
          id: 'chem-25-3-pp3',
          number: '25.3.3',
          title: String.raw`Integrating-Factor Derivation of the Bateman Daughter Equation and $t_{\max}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Given the coupled serial decay ODE $\dfrac{dN_2}{dt} + \lambda_2 N_2 = \lambda_1 N_{1,0} e^{-\lambda_1 t}$ with initial condition $N_2(0) = 0$ ($\lambda_1 \neq \lambda_2$), multiply by the integrating factor $e^{\lambda_2 t}$ to derive the exact Bateman formula $N_2(t) = \dfrac{\lambda_1}{\lambda_2 - \lambda_1}\,N_{1,0}(e^{-\lambda_1 t} - e^{-\lambda_2 t})$, and differentiate to find $t_{\max}$.`,
          hintTex: String.raw`Recognize the left side as $\dfrac{d}{dt}\!\left(N_2 e^{\lambda_2 t}\right)$, integrate from $0$ to $t$, and set $\dfrac{dN_2}{dt} = 0$.`,
          solutionTex: String.raw`Multiplying both sides by $e^{\lambda_2 t}$:
$$\dfrac{d}{dt}\!\left(N_2 e^{\lambda_2 t}\right) = \lambda_1 N_{1,0}\,e^{(\lambda_2 - \lambda_1)t}$$
Integrating from $0$ to $t$ with $N_2(0) = 0$:
$$N_2(t)\,e^{\lambda_2 t} = \dfrac{\lambda_1 N_{1,0}}{\lambda_2 - \lambda_1}\!\left(e^{(\lambda_2 - \lambda_1)t} - 1\right) \implies N_2(t) = \dfrac{\lambda_1}{\lambda_2 - \lambda_1}\,N_{1,0}\!\left(e^{-\lambda_1 t} - e^{-\lambda_2 t}\right)$$
Setting $\dfrac{dN_2}{dt} = 0$ at $t = t_{\max}$:
$$-\lambda_1 e^{-\lambda_1 t_{\max}} + \lambda_2 e^{-\lambda_2 t_{\max}} = 0 \implies e^{(\lambda_2 - \lambda_1)t_{\max}} = \dfrac{\lambda_2}{\lambda_1} \implies t_{\max} = \dfrac{\ln(\lambda_2 / \lambda_1)}{\lambda_2 - \lambda_1}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'First-Order Radioactive Decay & Activity',
          formulaTex: String.raw`N(t) = N_0 e^{-\lambda t}, \qquad \mathcal{A}(t) = \lambda N(t), \qquad t_{1/2} = \dfrac{\ln 2}{\lambda}, \qquad \mathcal{A}_{\mathrm{sp}} = \dfrac{\lambda N_A}{M}`,
          conditionNote: String.raw`Use $\lambda$ in $\mathrm{s^{-1}}$ for $\mathrm{Bq}$ ($1\;\mathrm{Ci} = 3.700 \times 10^{10}\;\mathrm{Bq}$).`,
        },
        {
          name: 'Bateman Serial Decay & Equilibria',
          formulaTex: String.raw`N_2(t) = \dfrac{\lambda_1}{\lambda_2 - \lambda_1}\,N_{1,0}\!\left(e^{-\lambda_1 t} - e^{-\lambda_2 t}\right), \qquad t_{\max} = \dfrac{\ln(\lambda_2 / \lambda_1)}{\lambda_2 - \lambda_1}`,
          conditionNote: String.raw`Secular ($\lambda_2 \gg \lambda_1$): $\mathcal{A}_2 \approx \mathcal{A}_1$; Transient ($\lambda_2 > \lambda_1$): $\dfrac{\mathcal{A}_2}{\mathcal{A}_1} \to f\,\dfrac{\lambda_2}{\lambda_2 - \lambda_1}$.`,
        },
        {
          name: 'Radiometric Age Equations',
          formulaTex: String.raw`t_{\ce{^{14}C}} = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(\dfrac{\mathcal{A}_0}{\mathcal{A}_t}\right), \qquad t_{\mathrm{U\text{-}Pb}} = \dfrac{t_{1/2}}{\ln 2}\ln\!\left(1 + \dfrac{N_{\ce{Pb}}}{N_{\ce{U}}}\right), \qquad t_{\mathrm{K\text{-}Ar}} = \dfrac{1}{\lambda_{\mathrm{tot}}}\ln\!\left(1 + \dfrac{N_{\ce{Ar}}}{f_{\mathrm{EC}} N_{\ce{K}}}\right)`,
          conditionNote: String.raw`Always use **atom/mole ratios** (never raw gram ratios) inside the geological age logarithms.`,
        },
      ],
      commonMistakes: [
        String.raw`Plugging raw gram ratios $\dfrac{m_{\ce{Pb}}}{m_{\ce{U}}}$ into $\ln\!\left(1 + \dfrac{N_{\ce{Pb}}}{N_{\ce{U}}}\right)$ without converting grams to moles via $206$ vs. $238\;\mathrm{g\cdot mol^{-1}}$.`,
        String.raw`Forgetting the $f_{\mathrm{EC}} = 0.1072$ branching factor in $\ce{K\text{-}Ar}$ dating, which underestimates geological rock ages by nearly an order of magnitude.`,
        String.raw`Using $t_{1/2}$ in hours or years inside $\mathcal{A} = \lambda N$ when computing activity in becquerels ($\mathrm{Bq} = \mathrm{s^{-1}}$); always convert $t_{1/2}$ to seconds first.`,
      ],
    },
    {
      id: 'chem-25-4',
      chapterNumber: 25,
      sectionCode: '25.4',
      title: String.raw`Nuclear Energetics: Mass Defect, Binding Energy per Nucleon, and the Semi-Empirical Mass Formula`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-2-5', 'chem-25-1', 'chem-25-2'],
      learningObjectives: [
        String.raw`Compute **mass defect** $\Delta m = Z m(\ce{^1_1H}) + (A - Z) m_n - m({}^A_Z\mathrm{X})$ and **nuclear binding energy** $\mathrm{BE} = \Delta m c^2$ using neutral atomic masses and exact conversion factors ($1\;\mathrm{u} = 931.494\;\mathrm{MeV}$, $1\;\mathrm{MeV/event} = 9.6485 \times 10^7\;\mathrm{kJ\cdot mol^{-1}}$).`,
        String.raw`Interpret the **binding energy per nucleon** ($\dfrac{\mathrm{BE}}{A}$) curve peaking at $\ce{^{62}_{28}Ni}$ ($8.795\;\mathrm{MeV}$) and $\ce{^{56}_{26}Fe}$ ($8.790\;\mathrm{MeV}$), proving why both light-element **fusion** and heavy-element **fission** are exothermic.`,
        String.raw`Decompose nuclear binding energy quantitatively using the five terms of the **Bethe-Weizsacker Semi-Empirical Mass Formula (SEMF)** (volume, surface, Coulomb, asymmetry, and pairing).`,
      ],
      overviewTex: String.raw`Whenever protons and neutrons assemble into a bound nucleus, the resulting atom weighs measurably less than its separated constituents (**mass defect** $\Delta m$). By Einstein's $\Delta E = \Delta m c^2$, that missing mass is the **nuclear binding energy** holding the nucleus together. Mapping $\dfrac{\mathrm{BE}}{A}$ across the periodic table reveals why stars fuse light elements up to iron-$56$ while nuclear reactors split uranium-$235$.`,
      lectureBlocks: [
        {
          id: 'chem-25-4-b1',
          heading: String.raw`1. Einstein Mass-Energy Equivalence and Exact Neutral-Atom Mass Defect`,
          bodyTex: String.raw`Because nuclear mass tables report **neutral atomic masses**, computing mass defect $\Delta m$ using $Z$ neutral **$\ce{^1_1H}$ atoms** ($m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$) and $N = A - Z$ free **neutrons** ($m_n = 1.008665\;\mathrm{u}$) automatically includes and cancels all $Z$ orbital electron masses cleanly:
$$\Delta m = Z\,m(\ce{^1_1H}) + (A - Z)\,m_n - m({}^{A}_{Z}\mathrm{X})$$
Converting $\Delta m$ into energy via Einstein's mass-energy relation $\mathrm{BE} = \Delta m c^2$ uses two indispensable nuclear-chemistry conversion constants:
$$1\;\mathrm{u} \equiv 931.494\;\mathrm{MeV} = 1.49242 \times 10^{-10}\;\mathrm{J}, \qquad 1\;\mathrm{MeV\cdot event^{-1}} \equiv 9.6485 \times 10^7\;\mathrm{kJ\cdot mol^{-1}}$$
Similarly, for any nuclear reaction $\text{Reactants} \to \text{Products}$, the reaction **$Q$-value** (exothermic when $Q > 0$) can be calculated identically either from **atomic mass loss** or from **net gain in total binding energy**:
$$Q = \left(\sum m_{\mathrm{reactants}} - \sum m_{\mathrm{products}}\right)c^2 = \sum \mathrm{BE}_{\mathrm{products}} - \sum \mathrm{BE}_{\mathrm{reactants}}$$
This directly parallels chemical thermodynamics (more tightly bound products release energy), except nuclear binding energies are $\sim 10^6$ times larger than covalent bond enthalpies.`,
        },
        {
          id: 'chem-25-4-b2',
          heading: String.raw`2. The Binding Energy per Nucleon Curve ($\dfrac{\mathrm{BE}}{A}$ vs. $A$)`,
          bodyTex: String.raw`Dividing total binding energy by nucleon count $A$ yields the average binding strength per nucleon $\dfrac{\mathrm{BE}}{A}$, which governs nuclear stability and energy production across the universe:

$$\begin{array}{llll}
\hline
\textbf{Nuclide} & A & \textbf{Total }\mathrm{BE}\;(\mathrm{MeV}) & \dfrac{\mathrm{BE}}{A}\;(\mathrm{MeV/nucleon}) \\
\hline
\ce{^2_1H}\;\text{(deuteron)} & 2 & 2.224 & 1.112 \\
\ce{^4_2He}\;\text{(doubly magic spike)} & 4 & 28.296 & 7.074 \\
\ce{^{12}_6C} & 12 & 92.162 & 7.680 \\
\ce{^{16}_8O}\;\text{(doubly magic)} & 16 & 127.619 & 7.976 \\
\ce{^{56}_{26}Fe} & 56 & 492.261 & 8.790 \\
\ce{^{62}_{28}Ni}\;\text{(global maximum)} & 62 & 545.262 & 8.795 \\
\ce{^{208}_{82}Pb}\;\text{(doubly magic)} & 208 & 1636.43 & 7.867 \\
\ce{^{235}_{92}U} & 235 & 1783.87 & 7.591 \\
\hline
\end{array}$$

**Three Structural Features of the Curve:**
1. **Steep Light-Element Ascent ($A < 20$):** Small nuclei have a high fraction of exposed surface nucleons with unsaturated strong-force bonds; fusing light nuclei increases $\dfrac{\mathrm{BE}}{A}$ substantially (e.g., $\ce{^2H + ^3H -> ^4He + n}$ rises from $\sim 2.1$ to $7.07\;\mathrm{MeV/nucleon}$). Sharp local peaks appear at tightly bound $\alpha$-cluster nuclei ($\ce{^4He}$, $\ce{^{12}C}$, $\ce{^{16}O}$).
2. **Broad Iron-Group Peak ($A \approx 56\text{ to }62$):** $\ce{^{62}_{28}Ni}$ ($8.795\;\mathrm{MeV/nucleon}$) and $\ce{^{56}_{26}Fe}$ ($8.790\;\mathrm{MeV/nucleon}$, the endpoint of stellar exothermic fusion) sit at maximum nuclear binding stability.
3. **Gradual Heavy-Element Decline ($A > 62$):** Long-range $Z^2$ Coulomb repulsion pulls $\dfrac{\mathrm{BE}}{A}$ steadily down to $7.59\;\mathrm{MeV/nucleon}$ at $\ce{^{235}U}$. Splitting one $\ce{^{235}U}$ into two $A \approx 118$ fragments climbs by $\sim 0.85\;\mathrm{MeV/nucleon} \times 235 \approx 200\;\mathrm{MeV}$ per fission.`,
        },
        {
          id: 'chem-25-4-b3',
          heading: String.raw`3. The Liquid Drop Model & Bethe-Weizsacker Semi-Empirical Mass Formula`,
          bodyTex: String.raw`Modeling the nucleus as an incompressible charged quantum liquid drop yields the five-term **Bethe-Weizsacker Semi-Empirical Mass Formula (SEMF)** for nuclear binding energy:
$$\mathrm{BE}(A, Z) = a_V A - a_S A^{2/3} - a_C \dfrac{Z(Z - 1)}{A^{1/3}} - a_A \dfrac{(A - 2Z)^2}{A} + \delta(A, Z)$$
with standard empirical coefficients $a_V = 15.75\;\mathrm{MeV}$, $a_S = 17.80\;\mathrm{MeV}$, $a_C = 0.711\;\mathrm{MeV}$, $a_A = 23.70\;\mathrm{MeV}$, and pairing term $\delta(A, Z) = +\dfrac{11.18}{\sqrt{A}}\;\mathrm{MeV}$ (even-even), $0$ (odd-$A$), or $-\dfrac{11.18}{\sqrt{A}}\;\mathrm{MeV}$ (odd-odd):
1. **Volume term ($+a_V A$):** Saturated strong-force nearest-neighbor binding proportional to nuclear volume.
2. **Surface term ($-a_S A^{2/3}$):** Surface tension penalty for exposed nucleons at the boundary (explains the steep drop of $\dfrac{\mathrm{BE}}{A}$ for small $A$).
3. **Coulomb term ($-a_C \dfrac{Z(Z - 1)}{A^{1/3}}$):** Electrostatic self-energy of $Z$ protons distributed across radius $R \propto A^{1/3}$ (drives the downward slope for $A > 62$ and triggers fission).
4. **Asymmetry term ($-a_A \dfrac{(A - 2Z)^2}{A}$):** Pauli-exclusion penalty whenever $N \neq Z$ (because excess neutrons must occupy higher-energy quantum states).
5. **Pairing term ($\pm \delta$):** Spin-pairing bonus for even-even nuclei and penalty for odd-odd nuclei.

Across nearly all nuclei with $A \ge 20$, this five-term formula reproduces experimental binding energies within $< 1\%$ (deviations pinpoint the magic shell closures of Section 25.2).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-4-ex1',
          number: '25.4.1',
          title: String.raw`Mass Defect and Binding Energy per Nucleon of $\ce{^4_2He}$ and $\ce{^{56}_{26}Fe}$`,
          promptTex: String.raw`Given $m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$, $m_n = 1.008665\;\mathrm{u}$, $m(\ce{^4_2He}) = 4.002603\;\mathrm{u}$, and $m(\ce{^{56}_{26}Fe}) = 55.934936\;\mathrm{u}$, compute the mass defect $\Delta m$, total binding energy $\mathrm{BE}$ (in $\mathrm{MeV}$), and binding energy per nucleon $\dfrac{\mathrm{BE}}{A}$ for both nuclides.`,
          stepsNote: String.raw`Use $Z\,m(\ce{^1_1H}) + (A - Z)\,m_n - m_{\mathrm{atom}}$ so orbital electron masses cancel identically.`,
          solutionTex: String.raw`**1. Helium-$4$ ($Z = 2, N = 2, A = 4$):**
$$\Delta m(\ce{^4He}) = 2(1.007825) + 2(1.008665) - 4.002603 = 0.030377\;\mathrm{u}$$
$$\mathrm{BE}(\ce{^4He}) = (0.030377)(931.494) = 28.296\;\mathrm{MeV}, \qquad \dfrac{\mathrm{BE}}{A} = \dfrac{28.296}{4} = 7.074\;\mathrm{MeV/nucleon}$$

**2. Iron-$56$ ($Z = 26, N = 30, A = 56$):**
$$\Delta m(\ce{^{56}Fe}) = 26(1.007825) + 30(1.008665) - 55.934936 = 0.528464\;\mathrm{u}$$
$$\mathrm{BE}(\ce{^{56}Fe}) = (0.528464)(931.494) = 492.26\;\mathrm{MeV}, \qquad \dfrac{\mathrm{BE}}{A} = \dfrac{492.26}{56} = 8.790\;\mathrm{MeV/nucleon}$$
Notice that $\ce{^{56}Fe}$ is bound by $1.72\;\mathrm{MeV/nucleon}$ more tightly than $\ce{^4He}$, reflecting lower surface-to-volume loss.`,
        },
        {
          id: 'chem-25-4-ex2',
          number: '25.4.2',
          title: String.raw`Computing $\mathrm{D\text{-}T}$ Fusion $Q$-Value via Both Atomic Masses and Binding Energies`,
          promptTex: String.raw`For the deuterium-tritium fusion reaction $\ce{^2_1H + ^3_1H -> ^4_2He + ^1_0n}$, given $m(\ce{^2_1H}) = 2.014102\;\mathrm{u}$, $m(\ce{^3_1H}) = 3.016049\;\mathrm{u}$, $m(\ce{^4_2He}) = 4.002603\;\mathrm{u}$, and $m_n = 1.008665\;\mathrm{u}$: (a) calculate $Q$ in $\mathrm{MeV}$ and $\mathrm{kJ\cdot mol^{-1}}$ directly from atomic mass loss, and (b) verify the exact same $Q$ using individual nuclear binding energies.`,
          stepsNote: String.raw`Recall that a free neutron has $\mathrm{BE}(\ce{^1_0n}) = 0\;\mathrm{MeV}$.`,
          solutionTex: String.raw`(a) **From atomic mass loss:**
$$\Delta m_{\mathrm{rxn}} = (2.014102 + 3.016049) - (4.002603 + 1.008665) = +0.018883\;\mathrm{u}$$
$$Q = (0.018883)(931.494) = 17.59\;\mathrm{MeV}$$
$$Q_{\mathrm{molar}} = (17.589\;\mathrm{MeV})(9.6485 \times 10^7\;\mathrm{kJ\cdot mol^{-1}\cdot MeV^{-1}}) = 1.697 \times 10^9\;\mathrm{kJ\cdot mol^{-1}}$$

(b) **From binding energies:**
- $\mathrm{BE}(\ce{^2_1H}) = (1.007825 + 1.008665 - 2.014102)(931.494) = 2.224\;\mathrm{MeV}$
- $\mathrm{BE}(\ce{^3_1H}) = (1.007825 + 2(1.008665) - 3.016049)(931.494) = 8.482\;\mathrm{MeV}$
- $\mathrm{BE}(\ce{^4_2He}) = 28.296\;\mathrm{MeV}$, $\mathrm{BE}(\ce{^1_0n}) = 0$
$$Q = \sum \mathrm{BE}_{\mathrm{prod}} - \sum \mathrm{BE}_{\mathrm{react}} = (28.296 + 0) - (2.224 + 8.482) = 17.59\;\mathrm{MeV}$$
Both routes agree identically.`,
        },
        {
          id: 'chem-25-4-ex3',
          number: '25.4.3',
          title: String.raw`Evaluating the Bethe-Weizsacker Semi-Empirical Mass Formula for $\ce{^{56}_{26}Fe}$`,
          promptTex: String.raw`Using $a_V = 15.75$, $a_S = 17.80$, $a_C = 0.711$, $a_A = 23.70$, and $a_P = 11.18\;\mathrm{MeV}$, compute each of the five Bethe-Weizsacker SEMF terms for even-even $\ce{^{56}_{26}Fe}$ ($A = 56, Z = 26$) and compare the predicted $\mathrm{BE}$ against the exact experimental value $492.26\;\mathrm{MeV}$.`,
          stepsNote: String.raw`Evaluate $56^{1/3} = 3.8259$, $56^{2/3} = 14.637$, and $\sqrt{56} = 7.4833$.`,
          solutionTex: String.raw`Computing each liquid-drop term for $A = 56, Z = 26, A - 2Z = 4$:
- **Volume:** $+a_V A = (15.75)(56) = +882.00\;\mathrm{MeV}$
- **Surface:** $-a_S A^{2/3} = -(17.80)(14.637) = -260.54\;\mathrm{MeV}$
- **Coulomb:** $-a_C \dfrac{Z(Z - 1)}{A^{1/3}} = -(0.711)\dfrac{26 \times 25}{3.8259} = -120.80\;\mathrm{MeV}$
- **Asymmetry:** $-a_A \dfrac{(A - 2Z)^2}{A} = -(23.70)\dfrac{16}{56} = -6.77\;\mathrm{MeV}$
- **Pairing (even-even):** $+\dfrac{11.18}{\sqrt{56}} = +1.49\;\mathrm{MeV}$

Summing all five contributions:
$$\mathrm{BE}_{\mathrm{SEMF}} = 882.00 - 260.54 - 120.80 - 6.77 + 1.49 = 495.38\;\mathrm{MeV} \quad \left(\dfrac{\mathrm{BE}}{A} = 8.846\;\mathrm{MeV/nucleon}\right)$$
This matches the experimental $492.26\;\mathrm{MeV}$ to within **$+0.63\%$**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-4-pp1',
          number: '25.4.1',
          title: String.raw`Energy Density Comparison: $\mathrm{D\text{-}T}$ Fusion vs. Methane Combustion`,
          difficulty: 'Foundational',
          promptTex: String.raw`Combusting $1.00\;\mathrm{mol}$ of $\ce{CH4}$ ($16.04\;\mathrm{g}$) releases $890.4\;\mathrm{kJ}$, whereas $\mathrm{D\text{-}T}$ fusion of $1.00\;\mathrm{mol}$ of $\ce{^2H + ^3H}$ ($5.030\;\mathrm{g}$) releases $1.697 \times 10^9\;\mathrm{kJ}$. Compute the energy released per gram for each process and their ratio.`,
          hintTex: String.raw`Divide molar energy release by reactant molar mass in grams.`,
          solutionTex: String.raw`- Methane combustion: $\dfrac{890.4\;\mathrm{kJ}}{16.04\;\mathrm{g}} = 55.5\;\mathrm{kJ\cdot g^{-1}}$.
- $\mathrm{D\text{-}T}$ fusion: $\dfrac{1.697 \times 10^9\;\mathrm{kJ}}{5.030\;\mathrm{g}} = 3.37 \times 10^8\;\mathrm{kJ\cdot g^{-1}}$.
- Ratio: $\dfrac{3.37 \times 10^8}{55.5} = 6.08 \times 10^6$ (more than six million times higher energy per gram).`,
        },
        {
          id: 'chem-25-4-pp2',
          number: '25.4.2',
          title: String.raw`Estimating $\ce{^{235}U}$ Fission Energy from the $\dfrac{\mathrm{BE}}{A}$ Curve`,
          difficulty: 'Standard',
          promptTex: String.raw`Given average binding energies per nucleon $\dfrac{\mathrm{BE}}{A}(\ce{^{235}U}) = 7.59\;\mathrm{MeV}$, $\dfrac{\mathrm{BE}}{A}(\ce{^{141}Ba}) = 8.33\;\mathrm{MeV}$, and $\dfrac{\mathrm{BE}}{A}(\ce{^{92}Kr}) = 8.51\;\mathrm{MeV}$, estimate the energy released in the thermal-neutron fission $\ce{^{235}_{92}U + ^1_0n -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^1_0n}$.`,
          hintTex: String.raw`Compute total $\mathrm{BE} = A \cdot \left(\dfrac{\mathrm{BE}}{A}\right)$ for products minus reactants (free neutrons have $\mathrm{BE} = 0$).`,
          solutionTex: String.raw`- Reactant binding energy: $\mathrm{BE}(\ce{^{235}U}) = (235)(7.59) = 1783.7\;\mathrm{MeV}$.
- Product binding energy: $\mathrm{BE}(\ce{^{141}Ba}) + \mathrm{BE}(\ce{^{92}Kr}) = (141)(8.33) + (92)(8.51) = 1174.5 + 782.9 = 1957.4\;\mathrm{MeV}$.
- Energy released: $Q = 1957.4 - 1783.7 \approx 174\;\mathrm{MeV}$ (plus subsequent $\beta/\gamma$ decay of neutron-rich daughters brings total recoverable heat to $\approx 200\;\mathrm{MeV}$ per fission).`,
        },
        {
          id: 'chem-25-4-pp3',
          number: '25.4.3',
          title: String.raw`Proving the Exact Identity $Q = \sum \mathrm{BE}_{\mathrm{products}} - \sum \mathrm{BE}_{\mathrm{reactants}}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For any nuclear reaction conserving total proton number ($\sum Z_i = \sum Z_f$) and total neutron number ($\sum N_i = \sum N_f$), substitute the mass defect definition $m_k c^2 = [Z_k m(\ce{^1H}) + N_k m_n]c^2 - \mathrm{BE}_k$ into $Q = \left(\sum m_i - \sum m_f\right)c^2$ to prove rigorously that $Q = \sum \mathrm{BE}_f - \sum \mathrm{BE}_i$.`,
          hintTex: String.raw`Group the $m(\ce{^1H})$ and $m_n$ sums separately and apply proton and neutron conservation.`,
          solutionTex: String.raw`Substituting $m_k c^2 = Z_k m(\ce{^1H}) c^2 + N_k m_n c^2 - \mathrm{BE}_k$ into $Q = \sum m_i c^2 - \sum m_f c^2$:
$$Q = \left(\sum Z_i - \sum Z_f\right) m(\ce{^1H}) c^2 + \left(\sum N_i - \sum N_f\right) m_n c^2 - \sum \mathrm{BE}_i + \sum \mathrm{BE}_f$$
Because $\sum Z_i = \sum Z_f$ and $\sum N_i = \sum N_f$ (even in reactions without $\beta$ conversion), the first two parentheses vanish identically, leaving:
$$Q = \sum \mathrm{BE}_{\mathrm{products}} - \sum \mathrm{BE}_{\mathrm{reactants}}$$
(In $\beta$ decay where $n \leftrightarrow p$, the small $(m_n - m(\ce{^1H}))c^2 = +0.782\;\mathrm{MeV}$ term adds to the binding-energy difference.)`,
        },
      ],
      formulaSheet: [
        {
          name: 'Mass Defect & Binding Energy',
          formulaTex: String.raw`\Delta m = Z m(\ce{^1_1H}) + (A - Z) m_n - m({}^A_Z\mathrm{X}), \qquad \mathrm{BE} = \Delta m\,c^2\quad (1\;\mathrm{u} \equiv 931.494\;\mathrm{MeV})`,
          conditionNote: String.raw`Using $m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$ and $m_n = 1.008665\;\mathrm{u}$ cancels orbital electron masses cleanly; $1\;\mathrm{MeV} \equiv 9.6485 \times 10^7\;\mathrm{kJ\cdot mol^{-1}}$.`,
        },
        {
          name: 'Bethe-Weizsacker Semi-Empirical Mass Formula',
          formulaTex: String.raw`\mathrm{BE}(A, Z) = a_V A - a_S A^{2/3} - a_C \dfrac{Z(Z - 1)}{A^{1/3}} - a_A \dfrac{(A - 2Z)^2}{A} + \delta(A, Z)`,
          conditionNote: String.raw`$a_V = 15.75,\;a_S = 17.80,\;a_C = 0.711,\;a_A = 23.70\;\mathrm{MeV}$; $\delta = \pm \dfrac{11.18}{\sqrt{A}}\;\mathrm{MeV}$ (even-even / odd-odd) or $0$ (odd-$A$).`,
        },
      ],
      commonMistakes: [
        String.raw`Using bare proton mass $m_p = 1.007276\;\mathrm{u}$ instead of neutral $\ce{^1_1H}$ atomic mass ($1.007825\;\mathrm{u}$) when subtracting neutral atomic masses, leaving $Z$ electron masses uncancelled.`,
        String.raw`Reversing the sign of the binding-energy $Q$-value formula; exothermic reactions form **more tightly bound** products, so $Q = \sum \mathrm{BE}_{\mathrm{products}} - \sum \mathrm{BE}_{\mathrm{reactants}}$, opposite to mass loss ($\sum m_{\mathrm{reactants}} - \sum m_{\mathrm{products}}$).`,
        String.raw`Forgetting to divide by $A$ when comparing relative nuclear stability across different mass numbers; $\ce{^{235}U}$ has a much larger *total* $\mathrm{BE}$ ($1784\;\mathrm{MeV}$) than $\ce{^{56}Fe}$ ($492\;\mathrm{MeV}$), yet lower $\dfrac{\mathrm{BE}}{A}$ ($7.59$ vs. $8.79\;\mathrm{MeV/nucleon}$).`,
      ],
    },
    {
      id: 'chem-25-5',
      chapterNumber: 25,
      sectionCode: '25.5',
      title: String.raw`Artificial Transmutation, Nuclear Fission Reactors, and Stellar & Thermonuclear Fusion`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-25-1', 'chem-25-4'],
      learningObjectives: [
        String.raw`Write and interpret shorthand nuclear transmutation reactions $\mathrm{Target}(a, b)\mathrm{Product}$, and calculate the **Coulomb barrier** $V_C = \dfrac{Z_1 Z_2 e^2}{4\pi\varepsilon_0 (R_1 + R_2)}$ governing charged-particle bombardment vs. barrier-free thermal neutron capture.`,
        String.raw`Analyze thermal-neutron **nuclear fission** of fissile $\ce{^{235}_{92}U}$ and $\ce{^{239}_{94}Pu}$, neutron multiplication ($k_{\mathrm{eff}}$), moderators, control rods, delayed neutrons, and breeding of fertile $\ce{^{238}_{92}U}$.`,
        String.raw`Explain stellar nucleosynthesis (solar $p\text{-}p$ chain, triple-$\alpha$, $s$/$r$-processes) and terrestrial $\mathrm{D\text{-}T}$ thermonuclear fusion, including quantum Gamow tunneling and the **Lawson triple-product ignition criterion**.`,
      ],
      overviewTex: String.raw`Unlike spontaneous radioactivity, **induced nuclear reactions** allow chemists and physicists to synthesize new elements beyond uranium, harvest $200\;\mathrm{MeV}$-per-event **fission** energy in commercial power reactors, and study the **thermonuclear fusion** furnaces that power stars and forged nearly every element in the periodic table.`,
      lectureBlocks: [
        {
          id: 'chem-25-5-b1',
          heading: String.raw`1. Artificial Transmutation, Shorthand Notation, and the Coulomb Barrier`,
          bodyTex: String.raw`Induced nuclear reactions are written compactly as $\mathrm{Target}(a, b)\mathrm{Product}$, where $a$ is the incoming projectile and $b$ is the outgoing light ejectile:
- **First artificial transmutation (Rutherford, 1919):** $\ce{^{14}_7N + ^4_2He -> ^{17}_8O + ^1_1p}$, written $\ce{^{14}_7N}(\alpha, p)\ce{^{17}_8O}$.
- **Discovery of the neutron (Chadwick, 1932):** $\ce{^9_4Be + ^4_2He -> ^{12}_6C + ^1_0n}$, written $\ce{^9_4Be}(\alpha, n)\ce{^{12}_6C}$.
- **Superheavy element synthesis (Oganesson, $Z = 118$):** $\ce{^{249}_{98}Cf + ^{48}_{20}Ca -> ^{294}_{118}Og + 3 ^1_0n}$, written $\ce{^{249}_{98}Cf}(\ce{^{48}Ca}, 3n)\ce{^{294}_{118}Og}$.

For two positively charged nuclei $(Z_1, A_1)$ and $(Z_2, A_2)$ to touch and react, the projectile must overcome or tunnel through the electrostatic **Coulomb barrier** at touching distance $R_1 + R_2 = R_0(A_1^{1/3} + A_2^{1/3})$:
$$V_C = \dfrac{Z_1 Z_2 e^2}{4\pi\varepsilon_0 (R_1 + R_2)} = \dfrac{1.440\,Z_1 Z_2}{R_1 + R_2\;(\mathrm{fm})}\;\mathrm{MeV}$$
Whereas heavy-ion fusion requires particle accelerators delivering hundreds of $\mathrm{MeV}$, **neutral neutrons ($Z_1 = 0$) experience $V_C = 0$** and enter even heavy uranium nuclei readily at room-temperature **thermal kinetic energy** ($E_{\mathrm{th}} \approx \dfrac{3}{2} k_B T \approx 0.025\;\mathrm{eV}$).`,
        },
        {
          id: 'chem-25-5-b2',
          heading: String.raw`2. Nuclear Fission, Chain-Reaction Kinetics, and Reactor Engineering`,
          bodyTex: String.raw`Capturing a thermal neutron converts odd-$N$ **fissile** $\ce{^{235}_{92}U}$ into excited even-even $\ce{^{236}_{92}U}^*$, whose extra neutron-pairing energy ($\sim 6.5\;\mathrm{MeV}$) exceeds its fission barrier ($\sim 5.7\;\mathrm{MeV}$). The oscillating liquid drop necks down and splits asymmetrically into two neutron-rich fragments (mass peaks near $A \approx 95$ and $A \approx 139$) plus an average of $\bar{\nu} = 2.43$ fast neutrons ($\sim 2\;\mathrm{MeV}$ each) and $\approx 200\;\mathrm{MeV}$ of recoverable energy:
$$\ce{^{235}_{92}U + ^1_0n -> ^{141}_{56}Ba + ^{92}_{36}Kr + 3 ^1_0n} \qquad (\text{one of }> 100\text{ pathways})$$
By contrast, abundant **fertile** $\ce{^{238}_{92}U}$ ($99.27\%$ of natural uranium) forms odd-$N$ $\ce{^{239}_{92}U}^*$ without pairing bonus and does not fission with thermal neutrons; instead, it **breeds** fissile plutonium-$239$:
$$\ce{^{238}_{92}U + ^1_0n -> ^{239}_{92}U ->[\beta^-][23.5\;\mathrm{min}] ^{239}_{93}Np ->[\beta^-][2.36\;\mathrm{d}] ^{239}_{94}Pu}$$

**Controlling a Chain Reaction:** Define the **effective neutron multiplication factor $k_{\mathrm{eff}}$** (average neutrons from one fission causing a subsequent fission): $k_{\mathrm{eff}} < 1$ (**subcritical**, dies out), $k_{\mathrm{eff}} = 1$ (**critical**, steady power), $k_{\mathrm{eff}} > 1$ (**supercritical**, exponential rise).
- **Moderator ($\ce{H2O}$, $\ce{D2O}$, graphite):** Elastic collisions with low-mass nuclei slow fast $2\;\mathrm{MeV}$ neutrons down to $0.025\;\mathrm{eV}$ thermal energies where the $\ce{^{235}U}$ fission cross-section is $\sim 500\times$ larger (note $\ce{D2O}$ absorbs far fewer neutrons than $\ce{H2O}$, enabling natural-uranium reactors without enrichment).
- **Control Rods ($\ce{^{10}B}$, $\ce{Cd}$, $\ce{Hf}$):** High neutron-capture cross-section absorbers moved in/out to maintain $k_{\mathrm{eff}} = 1.000$.
- **Delayed Neutrons ($\approx 0.65\%$):** Emitted $0.2\text{ to }55\;\mathrm{s}$ after fission by $\beta^-$-decaying fission products; without them, prompt neutron lifetimes ($\sim 10^{-4}\;\mathrm{s}$) would make mechanical reactor control impossible.`,
        },
        {
          id: 'chem-25-5-b3',
          heading: String.raw`3. Stellar Nucleosynthesis and Terrestrial Thermonuclear Fusion`,
          bodyTex: String.raw`Stars shine by fusing light nuclei at core temperatures of $1.5 \times 10^7\;\mathrm{K}$ (where thermal energy $k_B T \approx 1.3\;\mathrm{keV}$ is far below the $\sim 1\;\mathrm{MeV}$ Coulomb barrier, so fusion relies entirely on **quantum mechanical tunneling** through the **Gamow window**):
- **Solar Proton-Proton ($p\text{-}p$) Chain:** Net fusion of four protons into helium-$4$:
$$4\,\ce{^1_1H} \longrightarrow \ce{^4_2He} + 2\,\ce{^0_{+1}e} + 2\,\nu_e \qquad (Q = 26.73\;\mathrm{MeV}\text{ incl. }e^+e^-\text{ annihilation})$$
- **Triple-Alpha & Heavy-Element Nucleosynthesis:** Red giants fuse $3\,\ce{^4_2He} \to \ce{^{12}_6C}$ via the Hoyle resonance, followed by $\alpha$-capture up to $\ce{^{56}_{26}Fe}/\ce{^{56}_{28}Ni}$. Elements heavier than iron cannot form exothermically by fusion and are forged by **slow ($s$-process)** neutron capture in giant stars and **rapid ($r$-process)** neutron capture in neutron-star mergers and supernovae.

**Terrestrial $\mathrm{D\text{-}T}$ Fusion:** The most accessible laboratory reaction is deuterium-tritium fusion ($\ce{^2_1H + ^3_1H -> ^4_2He\;(3.5\;\mathrm{MeV}) + ^1_0n\;(14.1\;\mathrm{MeV})}$, $Q = 17.59\;\mathrm{MeV}$), with tritium bred inside a lithium blanket via $\ce{^6_3Li + ^1_0n -> ^3_1H + ^4_2He}$. Achieving self-sustaining plasma ignition (in magnetic **tokamaks** or laser **inertial confinement**) requires exceeding the **Lawson triple-product criterion** at $T \approx 1.5 \times 10^8\;\mathrm{K}$ ($\sim 15\;\mathrm{keV}$):
$$n\,T\,\tau_E > 3 \times 10^{21}\;\mathrm{keV\cdot s\cdot m^{-3}}$$
where $n$ is ion density, $T$ is plasma temperature, and $\tau_E$ is energy confinement time.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-5-ex1',
          number: '25.5.1',
          title: String.raw`Balancing Transmutations and Comparing Coulomb Barriers in $\mathrm{D\text{-}T}$ vs. Superheavy Fusion`,
          promptTex: String.raw`(a) Write full balanced nuclear equations for $\ce{^{27}_{13}Al}(\alpha, n)?$ and $\ce{^{238}_{92}U}(n, \gamma)?$. (b) Calculate the touching Coulomb barrier $V_C$ (in $\mathrm{MeV}$, using $R_0 = 1.25\;\mathrm{fm}$) for $\mathrm{D\text{-}T}$ fusion ($\ce{^2_1H + ^3_1H}$) vs. oganesson synthesis ($\ce{^{48}_{20}Ca + ^{249}_{98}Cf}$).`,
          stepsNote: String.raw`Use $R_1 + R_2 = 1.25(A_1^{1/3} + A_2^{1/3})\;\mathrm{fm}$ and $V_C = \dfrac{1.440\,Z_1 Z_2}{R_1 + R_2}\;\mathrm{MeV}$.`,
          solutionTex: String.raw`(a) Balanced transmutations:
- $\ce{^{27}_{13}Al + ^4_2He -> ^{30}_{15}P + ^1_0n}$ (the 1934 Joliot-Curie synthesis of the first artificial radionuclide).
- $\ce{^{238}_{92}U + ^1_0n -> ^{239}_{92}U + \gamma}$ (radiative neutron capture).

(b) Touching Coulomb barriers:
- **$\mathrm{D\text{-}T}$ fusion ($Z_1 = Z_2 = 1, A_1 = 2, A_2 = 3$):**
$$R_1 + R_2 = 1.25(2^{1/3} + 3^{1/3}) = 1.25(1.260 + 1.442) = 3.378\;\mathrm{fm}$$
$$V_C(\mathrm{D\text{-}T}) = \dfrac{1.440(1)(1)}{3.378} = 0.426\;\mathrm{MeV}$$
- **$\ce{^{48}_{20}Ca + ^{249}_{98}Cf}$ ($Z_1 = 20, Z_2 = 98, A_1 = 48, A_2 = 249$):**
$$R_1 + R_2 = 1.25(48^{1/3} + 249^{1/3}) = 1.25(3.634 + 6.291) = 12.41\;\mathrm{fm}$$
$$V_C(\mathrm{Og}) = \dfrac{1.440(20)(98)}{12.41} = 227.5\;\mathrm{MeV}$$
Synthesizing oganesson requires a beam energy $> 530\times$ higher than the $\mathrm{D\text{-}T}$ barrier.`,
        },
        {
          id: 'chem-25-5-ex2',
          number: '25.5.2',
          title: String.raw`Daily $\ce{^{235}U}$ Fuel Consumption of a $1.00\;\mathrm{GW_e}$ Nuclear Power Plant`,
          promptTex: String.raw`A commercial pressurized-water reactor delivers $1.00\;\mathrm{GW}$ of electrical power ($1.00 \times 10^9\;\mathrm{J\cdot s^{-1}}$) at $33.0\%$ thermal-to-electrical efficiency. Assuming each $\ce{^{235}U}$ fission releases $200.0\;\mathrm{MeV}$ of recoverable thermal energy ($1\;\mathrm{MeV} = 1.6022 \times 10^{-13}\;\mathrm{J}$), calculate the mass of $\ce{^{235}U}$ ($M = 235.04\;\mathrm{g\cdot mol^{-1}}$) fissioned in $24.0\;\mathrm{h}$.`,
          stepsNote: String.raw`Divide electrical power by $0.330$ to get thermal power, multiply by $86{,}400\;\mathrm{s\cdot d^{-1}}$, and divide by energy per fission.`,
          solutionTex: String.raw`1. Required thermal power and daily thermal energy:
$$P_{\mathrm{th}} = \dfrac{1.00 \times 10^9\;\mathrm{W}}{0.330} = 3.030 \times 10^9\;\mathrm{W}$$
$$E_{\mathrm{day}} = (3.030 \times 10^9\;\mathrm{J\cdot s^{-1}})(86{,}400\;\mathrm{s}) = 2.618 \times 10^{14}\;\mathrm{J}$$

2. Number of fissions per day (at $E_{\mathrm{fiss}} = 200.0 \times 1.6022 \times 10^{-13} = 3.204 \times 10^{-11}\;\mathrm{J}$):
$$N_{\mathrm{fiss}} = \dfrac{2.618 \times 10^{14}\;\mathrm{J}}{3.204 \times 10^{-11}\;\mathrm{J\cdot fission^{-1}}} = 8.171 \times 10^{24}\;\text{fissions}$$

3. Mass of $\ce{^{235}U}$ consumed per day:
$$m(\ce{^{235}U}) = \dfrac{8.171 \times 10^{24}}{6.022 \times 10^{23}\;\mathrm{mol^{-1}}}\,(0.23504\;\mathrm{kg\cdot mol^{-1}}) = 3.19\;\mathrm{kg\cdot d^{-1}}$$
A single $1.00\;\mathrm{GW_e}$ reactor supplies a major metropolitan region on $3.19\;\mathrm{kg}$ of fissioned $\ce{^{235}U}$ per day (equivalent to $\sim 9{,}000\;\mathrm{tonnes}$ of coal per day).`,
        },
        {
          id: 'chem-25-5-ex3',
          number: '25.5.3',
          title: String.raw`Solar $p\text{-}p$ Chain Mass-Conversion Rate and Hydrogen Consumption`,
          promptTex: String.raw`The Sun radiates electromagnetic power $L_\odot = 3.828 \times 10^{26}\;\mathrm{W}$ via the net $p\text{-}p$ fusion reaction $4\,\ce{^1_1H} \to \ce{^4_2He} + 2\,e^+ + 2\,\nu_e$ ($m(\ce{^1_1H}) = 1.007825\;\mathrm{u}$, $m(\ce{^4_2He}) = 4.002603\;\mathrm{u}$). Calculate (a) the fraction of hydrogen mass converted to energy, (b) the total mass converted to energy every second, and (c) the total mass of hydrogen fused per second.`,
          stepsNote: String.raw`Remember that the $2$ positrons annihilate with $2$ electrons inside the Sun, so the neutral atomic mass difference $4 m(\ce{^1H}) - m(\ce{^4He})$ gives the exact total energy including annihilation.`,
          solutionTex: String.raw`(a) Mass loss per $\ce{^4He}$ formed:
$$\Delta m = 4(1.007825) - 4.002603 = 0.028697\;\mathrm{u} \implies Q = (0.028697)(931.494) = 26.73\;\mathrm{MeV}$$
Fractional mass-to-energy conversion efficiency:
$$f = \dfrac{\Delta m}{4\,m(\ce{^1H})} = \dfrac{0.028697}{4.031300} = 0.007119 \quad (0.712\%)$$

(b) Mass converted into radiant energy per second via $\dfrac{dm}{dt} = \dfrac{L_\odot}{c^2}$:
$$\dfrac{dm}{dt} = \dfrac{3.828 \times 10^{26}\;\mathrm{J\cdot s^{-1}}}{(2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}})^2} = 4.26 \times 10^9\;\mathrm{kg\cdot s^{-1}}$$

(c) Total hydrogen fused per second:
$$\dfrac{dm_{\ce{H}}}{dt} = \dfrac{4.26 \times 10^9\;\mathrm{kg\cdot s^{-1}}}{0.007119} = 5.98 \times 10^{11}\;\mathrm{kg\cdot s^{-1}}$$
Even burning $600\;\text{million metric tons}$ of hydrogen every second, the Sun's core supply lasts $\sim 10^{10}\;\mathrm{yr}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-5-pp1',
          number: '25.5.1',
          title: String.raw`Completing Transmutation and Breeding Reactions`,
          difficulty: 'Foundational',
          promptTex: String.raw`Identify the missing nuclide or particle in each induced nuclear reaction: (a) $\ce{^{10}_5B}(n, \alpha)?$, (b) $\ce{^{232}_{90}Th} + \ce{^1_0n} \to ? \xrightarrow{\beta^-} \ce{^{233}_{91}Pa} \xrightarrow{\beta^-} ?$ (thorium fuel breeding), and (c) $\ce{^{209}_{83}Bi + ^{54}_{24}Cr -> ^{262}_{107}Bh + ?}$.`,
          hintTex: String.raw`Conserve total $A$ and total $Z$ across every arrow.`,
          solutionTex: String.raw`- (a) $\ce{^{10}_5B + ^1_0n -> ^4_2He + ^7_3Li}$ (the nuclear capture reaction used in boron neutron control rods and detectors).
- (b) $\ce{^{233}_{90}Th}$, which double-$\beta^-$ decays to fissile **$\ce{^{233}_{92}U}$**.
- (c) $A$: $209 + 54 - 262 = 1$, $Z$: $83 + 24 - 107 = 0 \implies$ **$\ce{^1_0n}$** ($1$ neutron).`,
        },
        {
          id: 'chem-25-5-pp2',
          number: '25.5.2',
          title: String.raw`Why $\ce{^{235}U}$ Fissions with Thermal Neutrons While $\ce{^{238}U}$ Requires Fast Neutrons`,
          difficulty: 'Standard',
          promptTex: String.raw`Compare the compound nuclei formed when $\ce{^{235}_{92}U}$ vs. $\ce{^{238}_{92}U}$ captures a zero-energy thermal neutron, explaining the critical role of the **nucleon pairing term** $\delta(A, Z)$ in triggering fission.`,
          hintTex: String.raw`Check the $(Z, N)$ parity of the resulting compound nuclei $\ce{^{236}_{92}U}^*$ vs. $\ce{^{239}_{92}U}^*$.`,
          solutionTex: String.raw`$\ce{^{235}_{92}U}$ ($92p, 143n$, even-odd) captures a neutron to form **even-even** $\ce{^{236}_{92}U}^*$, gaining the full $+\delta$ neutron-pairing stabilization so its excitation energy ($6.54\;\mathrm{MeV}$) exceeds its fission barrier ($5.7\;\mathrm{MeV}$), causing immediate fission. Conversely, $\ce{^{238}_{92}U}$ ($92p, 146n$, even-even) forms **even-odd** $\ce{^{239}_{92}U}^*$ with no pairing bonus; its excitation energy ($4.81\;\mathrm{MeV}$) falls below its $6.2\;\mathrm{MeV}$ fission barrier, so it requires a fast neutron ($> 1.4\;\mathrm{MeV}$) to fission.`,
        },
        {
          id: 'chem-25-5-pp3',
          number: '25.5.3',
          title: String.raw`Deriving Maximum Elastic Neutron Moderation Fraction $\dfrac{\Delta E_{\max}}{E_0} = \dfrac{4A}{(A + 1)^2}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`In a head-on ($1\mathrm{D}$) elastic collision between a fast neutron of mass $m_n \approx 1\;\mathrm{u}$ (initial speed $v_0$, kinetic energy $E_0$) and a stationary moderator nucleus of mass $M = A\,m_n$, conserve linear momentum and kinetic energy to prove that the maximum fraction of energy lost by the neutron in a single collision is $\dfrac{\Delta E_{\max}}{E_0} = \dfrac{4A}{(A + 1)^2}$. Evaluate this fraction for $\ce{^1H}$ ($A = 1$), $\ce{^{12}C}$ ($A = 12$), and $\ce{^{238}U}$ ($A = 238$).`,
          hintTex: String.raw`For a $1\mathrm{D}$ elastic collision with a stationary target, the final projectile velocity is $v_1 = \dfrac{1 - A}{1 + A}\,v_0$.`,
          solutionTex: String.raw`From $1\mathrm{D}$ momentum ($v_0 = v_1 + A V_2$) and relative-velocity reversal ($v_0 = V_2 - v_1$), solving for the scattered neutron speed gives:
$$v_1 = \dfrac{1 - A}{1 + A}\,v_0 \implies \dfrac{E_1}{E_0} = \left(\dfrac{v_1}{v_0}\right)^2 = \dfrac{(A - 1)^2}{(A + 1)^2}$$
Therefore, the maximum fractional energy transferred to the moderator nucleus is:
$$\dfrac{\Delta E_{\max}}{E_0} = 1 - \dfrac{(A - 1)^2}{(A + 1)^2} = \dfrac{(A^2 + 2A + 1) - (A^2 - 2A + 1)}{(A + 1)^2} = \dfrac{4A}{(A + 1)^2}$$
- **$\ce{^1H}$ ($A = 1$):** $\dfrac{4(1)}{4} = 1.00$ ($100\%$ maximum energy loss per collision, making light hydrogen an ideal moderator).
- **$\ce{^{12}C}$ ($A = 12$):** $\dfrac{48}{169} = 0.284$ ($28.4\%$).
- **$\ce{^{238}U}$ ($A = 238$):** $\dfrac{952}{57{,}121} = 0.0167$ (only $1.67\%$; neutrons scatter nearly elastically off heavy nuclei with minimal kinetic-energy transfer).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Touching Coulomb Barrier',
          formulaTex: String.raw`V_C = \dfrac{Z_1 Z_2 e^2}{4\pi\varepsilon_0 (R_1 + R_2)} = \dfrac{1.440\,Z_1 Z_2}{1.25\,(A_1^{1/3} + A_2^{1/3})}\;\mathrm{MeV}`,
          conditionNote: String.raw`Neutral neutrons ($Z_1 = 0$) have $V_C = 0$; charged-particle fusion requires tunneling or accelerator energies.`,
        },
        {
          name: 'Maximum Elastic Neutron Energy Transfer',
          formulaTex: String.raw`\dfrac{\Delta E_{\max}}{E_0} = \dfrac{4A}{(A + 1)^2}`,
          conditionNote: String.raw`Explains why low-$A$ nuclei ($\ce{^1H}$, $\ce{^2H}$, $\ce{^{12}C}$) efficiently thermalize fast fission neutrons.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing **moderators** (light nuclei like $\ce{H2O}$ or graphite that *slow* neutrons to boost $\ce{^{235}U}$ fission) with **control rods** ($\ce{^{10}B}$ or $\ce{Cd}$ that *absorb* neutrons to halt or regulate fission).`,
        String.raw`Forgetting thermal-to-electrical efficiency ($\approx 33\%$) when computing reactor fuel consumption from electrical output ($\mathrm{GW_e}$ vs. $\mathrm{GW_{th}}$).`,
        String.raw`Assuming stellar fusion requires classical thermal energy $k_B T \ge V_C$; solar core temperatures provide only $\sim 1.3\;\mathrm{keV}$, making **quantum mechanical tunneling** essential for every star.`,
      ],
    },
    {
      id: 'chem-25-6',
      chapterNumber: 25,
      sectionCode: '25.6',
      title: String.raw`Ionizing Radiation Interaction, Dosimetry, Radiotracers, and Nuclear Medicine`,
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-25-1', 'chem-25-3'],
      learningObjectives: [
        String.raw`Contrast the **linear energy transfer ($\mathrm{LET}$)**, penetration depth, and shielding of $\alpha$, $\beta^-$, $\gamma$, and neutron radiation, and solve exponential $\gamma$-ray attenuation ($I(x) = I_0 e^{-\mu x}$, $\mathrm{HVL} = \dfrac{\ln 2}{\mu}$).`,
        String.raw`Distinguish **activity ($\mathrm{Bq}$)**, **absorbed dose ($\mathrm{Gy}$)**, and **equivalent dose ($H = w_R D$ in $\mathrm{Sv}$)**, and calculate **effective biological half-life** ($\dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}$).`,
        String.raw`Explain chemical and medical applications of radioisotopes including isotopic reaction-mechanism tracing, **Neutron Activation Analysis ($\mathrm{NAA}$)**, **$\ce{^{99m}Tc}$ SPECT**, **$\ce{^{18}F}$-FDG PET**, and **$\ce{^{131}I}$** targeted therapy.`,
      ],
      overviewTex: String.raw`Ionizing radiation deposits energy along microscopic tracks in matter, generating reactive water radicals ($\ce{\cdot OH}$, $\ce{H\cdot}$, $\ce{e^-_{aq}}$) that can damage DNA when uncontrolled yet serve as precision diagnostic probes and cancer therapies when targeted. Quantifying shielding attenuation, biological dose weighting ($w_R$), and effective clearance links nuclear physics directly to modern analytical chemistry and nuclear medicine.`,
      lectureBlocks: [
        {
          id: 'chem-25-6-b1',
          heading: String.raw`1. Radiation Penetration, Linear Energy Transfer, Shielding, and Detection`,
          bodyTex: String.raw`Different emissions deposit energy at vastly different rates per unit path length (**Linear Energy Transfer, $\mathrm{LET}$**), creating an inverse trade-off between **penetrating power** and **local ionizing density**:

$$\begin{array}{lllll}
\hline
\textbf{Radiation} & \textbf{Charge, Mass} & \textbf{Relative }\mathrm{LET} & \textbf{Air / Tissue Range} & \textbf{Effective Shielding} \\
\hline
\alpha\;(\ce{^4_2He^{2+}}) & +2,\;4\;\mathrm{u} & \text{Very high} & 3\text{ to }5\;\mathrm{cm}\text{ / }0.04\;\mathrm{mm} & \text{Paper, dead outer skin} \\
\beta^-\;(\ce{e^-}) & -1,\;5.5 \times 10^{-4}\;\mathrm{u} & \text{Moderate} & 1\text{ to }5\;\mathrm{m}\text{ / }5\;\mathrm{mm} & \text{Acrylic / low-}Z\text{ }\ce{Al}\text{ (minimizes bremsstrahlung)} \\
\gamma\;\text{(photon)} & 0,\;0 & \text{Low} & \text{Exponential attenuation} & \text{High-}Z\text{ dense }\ce{Pb}\text{ or thick concrete} \\
\text{Neutron (}n\text{)} & 0,\;1\;\mathrm{u} & \text{High (recoil }p\text{)} & \text{Deep in }\ce{Pb} & \text{Hydrogenous water/polyethylene} + \ce{^{10}B} \\
\hline
\end{array}$$

Because uncharged $\gamma$ photons interact stochastically via the **photoelectric effect** ($\propto Z^4/E^3$), **Compton scattering**, and **pair production** ($E > 1.022\;\mathrm{MeV}$), a collimated $\gamma$ beam never has a sharp stopping range; instead its intensity decays exponentially with shield thickness $x$ and **linear attenuation coefficient $\mu$**:
$$I(x) = I_0 e^{-\mu x} = I_0 \left(\dfrac{1}{2}\right)^{x / \mathrm{HVL}}, \qquad \mathrm{HVL} = \dfrac{\ln 2}{\mu}$$
where $\mathrm{HVL}$ is the **half-value layer** (thickness reducing intensity by $50\%$).

**Detection Instruments:** **Geiger-Muller (GM) tubes** count gas-ionization avalanches (rugged, no energy resolution); **scintillation detectors** ($\ce{NaI(Tl)}$ crystals coupled to photomultipliers) convert $\gamma$ energy into proportional visible flashes; **high-purity germanium (HPGe) semiconductors** achieve ultra-sharp keV energy resolution to fingerprint radionuclides simultaneously.`,
        },
        {
          id: 'chem-25-6-b2',
          heading: String.raw`2. Radiation Dosimetry, Radiolysis of Water, and Effective Half-Life`,
          bodyTex: String.raw`Evaluating biological risk requires distinguishing source decay rate from tissue energy absorption and track damage density:
1. **Absorbed Dose ($D$):** Energy absorbed per kilogram of tissue:
$$D = \dfrac{\Delta E_{\mathrm{abs}}}{m_{\mathrm{tissue}}}, \qquad 1\;\text{gray}\;(\mathrm{Gy}) = 1\;\mathrm{J\cdot kg^{-1}} = 100\;\mathrm{rad}$$
2. **Equivalent Dose ($H$):** Multiplies absorbed dose by a dimensionless **radiation weighting factor $w_R$** reflecting biological track damage ($w_R = 1$ for $\beta^\pm, \gamma, \text{X-rays}$; $w_R = 5\text{ to }20$ for neutrons; $w_R = 20$ for high-$\mathrm{LET}$ $\alpha$ particles):
$$H = w_R\,D, \qquad 1\;\text{sievert}\;(\mathrm{Sv}) = 100\;\mathrm{rem}$$
Thus an external $\alpha$ source is stopped by the epidermal layer of skin, whereas an **ingested or inhaled** $\alpha$ emitter (such as $\ce{^{222}Rn}$ daughters in pulmonary tissue or $\ce{^{210}Po}$) inflicts $20\times$ the biological damage per gray. Average natural background dose is $\approx 2.4\text{ to }3.1\;\mathrm{mSv\cdot yr^{-1}}$ (dominated by indoor $\ce{^{222}Rn}$ gas, cosmic rays, terrestrial $\ce{^{40}K}$, and medical imaging).

**Indirect Free-Radical Damage:** Because living cells are $\sim 70\%$ water, ionizing tracks primarily ionize $\ce{H2O}$ to generate destructive **hydroxyl radicals ($\ce{\cdot OH}$)** and **hydrated electrons ($\ce{e^-_{aq}}$)**:
$$\ce{H2O ->[\text{ionizing}] H2O^+ + e^-}, \qquad \ce{H2O^+ + H2O -> H3O^+ + \cdot OH}$$
Hydroxyl radicals cause double-strand DNA breaks, especially in rapidly dividing cells (both malignant tumors and healthy bone marrow/GI epithelium).

**Effective Half-Life in Vivo:** An internalized radionuclide clears simultaneously by radioactive decay ($\lambda_{\mathrm{phys}}$) and biological excretion ($\lambda_{\mathrm{biol}}$), so total clearance rates add:
$$\lambda_{\mathrm{eff}} = \lambda_{\mathrm{phys}} + \lambda_{\mathrm{biol}} \implies \dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}} \implies t_{\mathrm{eff}} = \dfrac{t_{\mathrm{phys}}\,t_{\mathrm{biol}}}{t_{\mathrm{phys}} + t_{\mathrm{biol}}}$$
Notice $t_{\mathrm{eff}}$ is **always shorter than the smaller** of $t_{\mathrm{phys}}$ and $t_{\mathrm{biol}}$.`,
        },
        {
          id: 'chem-25-6-b3',
          heading: String.raw`3. Chemical Radiotracers, Neutron Activation Analysis, and Nuclear Medicine`,
          bodyTex: String.raw`Because isotopes of an element behave virtually identically in chemical and biochemical reactions, trace radionuclides act as non-invasive atomic beacons:
- **Chemical Mechanism Tracing:** Labeling ester hydrolysis with $\ce{H2^{18}O}$ proved acyl-oxygen cleavage; Melvin Calvin traced $\ce{^{14}CO2}$ fixation through $3$-phosphoglycerate to map photosynthesis.
- **Neutron Activation Analysis ($\mathrm{NAA}$):** Bombarding a microscopic sample (forensic hair, meteorite, artwork pigment) with reactor neutrons converts trace stable nuclei into $\gamma$-emitting radionuclides (e.g., $\ce{^{75}_{33}As}(n, \gamma)\ce{^{76}_{33}As}$), detecting parts-per-billion ($10^{-9}$) elemental traces non-destructively via HPGe $\gamma$-spectroscopy.
- **Diagnostic Imaging (low tissue dose, pure $\gamma$ or annihilation photons, short $t_{1/2}$):**
  - **SPECT ($\ce{^{99m}Tc}$, $t_{1/2} = 6.01\;\mathrm{h}$):** Ideal pure-$140.5\;\mathrm{keV}$ $\gamma$ emitter with zero damaging $\alpha/\beta$ particles; accounts for $> 80\%$ of all nuclear-medicine scans (heart perfusion, bone, kidney).
  - **PET ($\ce{^{18}F}$-fluorodeoxyglucose, $t_{1/2} = 109.8\;\mathrm{min}$):** Positron emission ($\ce{^{18}_9F -> ^{18}_8O + e^+ + \nu_e}$) is followed within $\sim 1\;\mathrm{mm}$ by matter-antimatter **annihilation** ($e^+ + e^- \to 2\gamma$), shooting **two collinear ($180^\circ$ opposite) $511.0\;\mathrm{keV}$ $\gamma$ photons** into a ring of coincidence detectors to pinpoint hypermetabolic tumors in $3\mathrm{D}$.
- **Targeted Radionuclide Therapy (high local $\beta^-$ or $\alpha$ dose):** Oral $\ce{Na^{131}I}$ ($t_{1/2} = 8.02\;\mathrm{d}$, $\beta^- + \gamma$) concentrates selectively in thyroid tissue to ablate hyperthyroidism and thyroid cancer; $\ce{^{223}RaCl2}$ ($\alpha$ emitter mimicking $\ce{Ca^{2+}}$) targets bone metastases with sub-millimeter precision.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-25-6-ex1',
          number: '25.6.1',
          title: String.raw`Exponential $\gamma$-Ray Shielding and Half-Value Layer Thickness in Lead`,
          promptTex: String.raw`High-energy $\gamma$-rays from a $\ce{^{60}Co}$ radiotherapy source ($1.25\;\mathrm{MeV}$ average) have a half-value layer $\mathrm{HVL} = 1.25\;\mathrm{cm}$ in solid lead. (a) Calculate the linear attenuation coefficient $\mu$ in $\mathrm{cm^{-1}}$. (b) What thickness of lead is required to attenuate the beam intensity down to $1.00\%$ of its incident value ($I / I_0 = 0.0100$)?`,
          stepsNote: String.raw`Use $\mu = \dfrac{\ln 2}{\mathrm{HVL}}$ and solve $e^{-\mu x} = 0.0100$ for $x$.`,
          solutionTex: String.raw`(a) Linear attenuation coefficient of lead at $1.25\;\mathrm{MeV}$:
$$\mu = \dfrac{\ln 2}{\mathrm{HVL}} = \dfrac{0.69315}{1.25\;\mathrm{cm}} = 0.555\;\mathrm{cm^{-1}}$$

(b) Shield thickness for $99.0\%$ attenuation ($\dfrac{I}{I_0} = 0.0100$):
$$x = \dfrac{\ln(I_0 / I)}{\mu} = \dfrac{\ln(100)}{0.5545\;\mathrm{cm^{-1}}} = \dfrac{4.6052}{0.5545} = 8.30\;\mathrm{cm}$$
(Equivalently, $\dfrac{8.30}{1.25} = 6.64$ half-value layers, since $2^{6.644} = 100$.)`,
        },
        {
          id: 'chem-25-6-ex2',
          number: '25.6.2',
          title: String.raw`Absorbed vs. Equivalent Dose and Effective Half-Life of Thyroid $\ce{^{131}I}$`,
          promptTex: String.raw`(a) Suppose $1.00\;\mathrm{kg}$ of tissue absorbs $0.050\;\mathrm{J}$ of radiation energy. Calculate the absorbed dose $D$ (in $\mathrm{Gy}$ and $\mathrm{rad}$) and the equivalent dose $H$ (in $\mathrm{Sv}$ and $\mathrm{rem}$) if the radiation consists of (i) $\gamma$-rays ($w_R = 1$) vs. (ii) internal $\alpha$-particles ($w_R = 20$). (b) Radioiodine $\ce{^{131}I}$ has physical half-life $t_{\mathrm{phys}} = 8.02\;\mathrm{d}$ and biological half-life $t_{\mathrm{biol}} = 138\;\mathrm{d}$ in the thyroid gland. Calculate its effective half-life $t_{\mathrm{eff}}$ in the thyroid.`,
          stepsNote: String.raw`Apply $D = \dfrac{E}{m}$, $H = w_R D$, and $t_{\mathrm{eff}} = \dfrac{t_{\mathrm{phys}} t_{\mathrm{biol}}}{t_{\mathrm{phys}} + t_{\mathrm{biol}}}$.`,
          solutionTex: String.raw`(a) Absorbed dose:
$$D = \dfrac{0.050\;\mathrm{J}}{1.00\;\mathrm{kg}} = 0.050\;\mathrm{Gy} = 5.0\;\mathrm{rad}$$
- **(i) $\gamma$-rays ($w_R = 1$):** $H = (1)(0.050\;\mathrm{Gy}) = 0.050\;\mathrm{Sv} = 50\;\mathrm{mSv} = 5.0\;\mathrm{rem}$.
- **(ii) Internal $\alpha$-particles ($w_R = 20$):** $H = (20)(0.050\;\mathrm{Gy}) = 1.00\;\mathrm{Sv} = 100\;\mathrm{rem}$ (twentyfold greater biological damage for the same absorbed dose).

(b) Effective half-life of $\ce{^{131}I}$ in the thyroid:
$$t_{\mathrm{eff}} = \dfrac{(8.02\;\mathrm{d})(138\;\mathrm{d})}{8.02\;\mathrm{d} + 138\;\mathrm{d}} = \dfrac{1106.8}{146.02} = 7.58\;\mathrm{d}$$
Because $t_{\mathrm{phys}} \ll t_{\mathrm{biol}}$, physical radioactive decay dominates clearance from the thyroid.`,
        },
        {
          id: 'chem-25-6-ex3',
          number: '25.6.3',
          title: String.raw`PET Positron-Annihilation Kinematics and $\ce{^{18}F}$-FDG Dose Scheduling`,
          promptTex: String.raw`In Positron Emission Tomography (PET), $\ce{^{18}F}$-FDG ($t_{1/2} = 109.77\;\mathrm{min}$) emits a positron that annihilates with an atomic electron at rest: $e^+ + e^- \to 2\gamma$. (a) Prove that each of the two back-to-back $\gamma$ photons carries $511.0\;\mathrm{keV}$ ($m_e = 0.00054858\;\mathrm{u}$). (b) If a hospital requires $370\;\mathrm{MBq}$ ($10.0\;\mathrm{mCi}$) at injection time after a $165\;\mathrm{min}$ synthesis-and-delivery transit, what initial activity $\mathcal{A}_0$ must the cyclotron produce?`,
          stepsNote: String.raw`Momentum conservation from rest forces the two annihilation photons to fly $180^\circ$ apart with equal energy $E_\gamma = m_e c^2$; use $\mathcal{A}_0 = \mathcal{A}_t e^{+\lambda t}$.`,
          solutionTex: String.raw`(a) With zero net initial momentum, the two emitted photons must travel in strictly opposite directions ($\theta = 180^\circ$) with equal magnitudes $p_1 = p_2 \implies E_1 = E_2 = E_\gamma$. By energy conservation ($2 E_\gamma = 2 m_e c^2$):
$$E_\gamma = m_e c^2 = (0.00054858\;\mathrm{u})(931.494\;\mathrm{MeV\cdot u^{-1}}) = 0.5110\;\mathrm{MeV} = 511.0\;\mathrm{keV}$$

(b) Decay constant $\lambda = \dfrac{\ln 2}{109.77\;\mathrm{min}} = 6.3145 \times 10^{-3}\;\mathrm{min^{-1}}$:
$$\mathcal{A}_0 = \mathcal{A}_t\,e^{+\lambda t} = (370\;\mathrm{MBq})\,e^{(6.3145 \times 10^{-3})(165)} = (370)(2.8346) = 1.05 \times 10^3\;\mathrm{MBq} = 1.05\;\mathrm{GBq}$$
Nearly two-thirds of the cyclotron-produced $\ce{^{18}F}$ decays in transit, explaining why PET cyclotrons must be sited close to clinical imaging facilities.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-25-6-pp1',
          number: '25.6.1',
          title: String.raw`Matching Radionuclides and Shielding to Radiation Physics`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Why is a pure $\gamma$ emitter like $\ce{^{99m}Tc}$ preferred for diagnostic imaging over an $\alpha$ emitter like $\ce{^{210}Po}$? (b) Why should high-energy $\beta^-$ sources like $\ce{^{32}P}$ be shielded with **acrylic plastic** (low $Z$) rather than **lead** (high $Z$)?`,
          hintTex: String.raw`Consider internal $\mathrm{LET}$ / escape probability for imaging, and braking X-ray emission (**bremsstrahlung**, $\propto Z^2$) for fast electrons.`,
          solutionTex: String.raw`- (a) $\ce{^{99m}Tc}$ emits $140.5\;\mathrm{keV}$ $\gamma$ photons that cleanly exit the body to reach the SPECT camera while depositing minimal tissue dose ($w_R = 1$), whereas $\alpha$ particles from $\ce{^{210}Po}$ cannot escape the body ($0.04\;\mathrm{mm}$ range) and inflict devastating local cell destruction ($w_R = 20$).
- (b) Rapid deceleration of fast $\beta^-$ electrons in high-$Z$ lead generates penetrating secondary X-rays (**bremsstrahlung**, scaling as $\propto Z^2$); low-$Z$ acrylic stops $\beta^-$ cleanly with negligible X-ray production.`,
        },
        {
          id: 'chem-25-6-pp2',
          number: '25.6.2',
          title: String.raw`Half-Value Layer Reduction and Effective Clearance of Tritiated Water`,
          difficulty: 'Standard',
          promptTex: String.raw`(a) How many half-value layers ($\mathrm{HVL}$) reduce a $\gamma$ beam to $\dfrac{1}{32}$ of its initial intensity? (b) Tritiated water ($\ce{HTO}$) has physical half-life $t_{\mathrm{phys}} = 12.32\;\mathrm{yr}$ ($4500\;\mathrm{d}$) but biological water-turnover half-life $t_{\mathrm{biol}} = 10.0\;\mathrm{d}$ in humans. Compute $t_{\mathrm{eff}}$ and explain how forcing extra fluid intake lowers internal radiation dose.`,
          hintTex: String.raw`Note $32 = 2^5$, and apply $\dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}$.`,
          solutionTex: String.raw`- (a) $\left(\dfrac{1}{2}\right)^n = \dfrac{1}{32} = \left(\dfrac{1}{2}\right)^5 \implies n = 5\;\mathrm{HVL}$.
- (b) $t_{\mathrm{eff}} = \dfrac{(4500)(10.0)}{4500 + 10.0} = 9.98\;\mathrm{d}$. Because biological excretion is $450\times$ faster than physical decay, increasing fluid intake shortens $t_{\mathrm{biol}}$ (e.g., to $4\;\mathrm{d}$), reducing total internal radiation dose proportionally.`,
        },
        {
          id: 'chem-25-6-pp3',
          number: '25.6.3',
          title: String.raw`Deriving Effective Clearance Constant $\lambda_{\mathrm{eff}}$ and Cumulative Organ Disintegrations`,
          difficulty: 'Derivation',
          promptTex: String.raw`An organ retains $N(t)$ atoms of an internalized radionuclide subject simultaneously to physical decay (rate $-\lambda_{\mathrm{phys}} N$) and first-order biological excretion (rate $-\lambda_{\mathrm{biol}} N$). (a) Solve the combined rate law $-\dfrac{dN}{dt} = (\lambda_{\mathrm{phys}} + \lambda_{\mathrm{biol}}) N$ to derive $\dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}$. (b) Integrate the physical decay rate $\mathcal{A}(t) = \lambda_{\mathrm{phys}} N(t)$ from $t = 0$ to $\infty$ to show that total disintegrations occurring inside the organ equal $N_{\mathrm{decays}} = \dfrac{\mathcal{A}_0}{\lambda_{\mathrm{eff}}} = \dfrac{\mathcal{A}_0\,t_{\mathrm{eff}}}{\ln 2}$.`,
          hintTex: String.raw`Note that biological excretion removes atoms without emitting radiation, so only $\lambda_{\mathrm{phys}} N(t)$ contributes to the cumulative radiation dose integral.`,
          solutionTex: String.raw`(a) Defining $\lambda_{\mathrm{eff}} = \lambda_{\mathrm{phys}} + \lambda_{\mathrm{biol}}$, integrating $-\dfrac{dN}{dt} = \lambda_{\mathrm{eff}} N$ gives $N(t) = N_0 e^{-\lambda_{\mathrm{eff}} t}$. Substituting $\lambda = \dfrac{\ln 2}{t_{1/2}}$ into $\lambda_{\mathrm{eff}} = \lambda_{\mathrm{phys}} + \lambda_{\mathrm{biol}}$ and dividing by $\ln 2$ yields:
$$\dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}$$

(b) Cumulative nuclear disintegrations delivered inside the organ from $t = 0$ to $\infty$:
$$N_{\mathrm{decays}} = \int_0^\infty \lambda_{\mathrm{phys}} N(t)\,dt = \int_0^\infty \mathcal{A}_0 e^{-\lambda_{\mathrm{eff}} t}\,dt = \left[-\dfrac{\mathcal{A}_0}{\lambda_{\mathrm{eff}}} e^{-\lambda_{\mathrm{eff}} t}\right]_0^\infty = \dfrac{\mathcal{A}_0}{\lambda_{\mathrm{eff}}} = \dfrac{\mathcal{A}_0\,t_{\mathrm{eff}}}{\ln 2}$$
Thus the total radiation dose delivered to an organ is directly proportional to **$t_{\mathrm{eff}}$**, not $t_{\mathrm{phys}}$ alone.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Gamma-Ray Attenuation & Half-Value Layer',
          formulaTex: String.raw`I(x) = I_0 e^{-\mu x} = I_0 \left(\dfrac{1}{2}\right)^{x / \mathrm{HVL}}, \qquad \mathrm{HVL} = \dfrac{\ln 2}{\mu}`,
          conditionNote: String.raw`Applies to narrow-beam $\gamma$ attenuation through shielding of thickness $x$ and linear attenuation coefficient $\mu$.`,
        },
        {
          name: 'Absorbed Dose, Equivalent Dose & Effective Half-Life',
          formulaTex: String.raw`D = \dfrac{\Delta E_{\mathrm{abs}}}{m}\;(\mathrm{Gy}), \qquad H = w_R D\;(\mathrm{Sv}), \qquad \dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}`,
          conditionNote: String.raw`$1\;\mathrm{Gy} = 100\;\mathrm{rad}$; $1\;\mathrm{Sv} = 100\;\mathrm{rem}$; $w_R = 1$ ($\beta, \gamma$) vs. $w_R = 20$ ($\alpha$).`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing **activity ($\mathrm{Bq}$)** (source decay rate) with **absorbed dose ($\mathrm{Gy}$)** or **equivalent dose ($\mathrm{Sv}$)** (biological energy deposited per kilogram of tissue).`,
        String.raw`Adding physical and biological half-lives ($t_{\mathrm{eff}} = t_{\mathrm{phys}} + t_{\mathrm{biol}}$) instead of adding **rates** ($\dfrac{1}{t_{\mathrm{eff}}} = \dfrac{1}{t_{\mathrm{phys}}} + \dfrac{1}{t_{\mathrm{biol}}}$); effective half-life is always shorter than either individual half-life.`,
        String.raw`Assuming $\alpha$ particles are the least hazardous radiation because paper stops them externally; internally inhaled or ingested $\alpha$ emitters have $w_R = 20$ and cause severe localized cell damage.`,
      ],
    },
  ],
};

export default chapter;
