import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 22,
  title: 'Chemistry of the Main-Group Elements II: Groups 18, 17, 16, 15, and Hydrogen',
  subtitle: 'Hydrogen isotopes, kinetic isotope effects, and hydrides; Group 18 noble-gas fluorides and 3c-4e hypervalent bonding; Group 17 halogen redox, interhalogens, and oxoacids; Group 16 dioxygen, ozone, hydrogen peroxide, sulfur allotropes, and the Contact process; and Group 15 nitrogen fixation, Ostwald catalysis, phosphorus oxoacids, and heavy pnictogens.',
  sections: [
    {
      id: 'chem-22-1',
      chapterNumber: 22,
      sectionCode: '22.1',
      title: 'Hydrogen: Isotopes, Kinetic Isotope Effects, Binary Hydrides, and Industrial Production',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-10-4', 'chem-10-5', 'chem-11-5', 'chem-15-3', 'chem-18-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Interactive Periodic Table & Trends',
          context: String.raw`Compare hydrogen's $1s^1$ ionization energy ($1312\;\mathrm{kJ\cdot mol^{-1}}$) and electronegativity ($2.20$) against Group 1 and Group 17.`,
        },
        {
          pageId: 'morse-oscillator',
          label: 'Morse Oscillator & Vibrational ZPE',
          context: String.raw`Visualize why heavier $\ce{C-D}$ bonds sit lower in the anharmonic potential well than $\ce{C-H}$, creating large primary kinetic isotope effects.`,
        },
      ],
      learningObjectives: [
        String.raw`Contrast hydrogen's three isotopes (**protium $\ce{^1H}$**, **deuterium $\ce{^2H}$ or $\ce{D}$**, and **tritium $\ce{^3H}$ or $\ce{T}$**) and derive the **primary kinetic isotope effect** ($\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}}$) from harmonic zero-point vibrational energy ($\mathrm{ZPE}$).`,
        String.raw`Classify binary hydrides into **saline (ionic)** ($\ce{NaH, CaH2}$), **covalent molecular** (electron-deficient $\ce{B2H6}$, electron-precise $\ce{CH4}$, electron-rich $\ce{NH3, H2O, HF}$), and **metallic (interstitial)** ($\ce{PdH_x, LaNi5H6}$), predicting their hydrolysis and acid-base behavior.`,
        String.raw`Analyze industrial hydrogen manufacture via **steam methane reforming ($\mathrm{SMR}$)**, the **water-gas shift reaction**, and **water electrolysis**, including thermodynamic crossover temperatures and storage metrics.`,
      ],
      overviewTex: String.raw`Hydrogen ($1s^1$) accounts for roughly $75\%$ of the universe's baryonic mass yet belongs cleanly to no single periodic group. Its half-filled valence shell gives it an ionization energy ($1312\;\mathrm{kJ\cdot mol^{-1}}$) far too high to form bare $\ce{H+}$ in condensed phases (where protons always coordinate as $\ce{H3O+}$ or covalent bonds), yet an electron affinity ($72.8\;\mathrm{kJ\cdot mol^{-1}}$) sufficient to form true **hydride ($\ce{H-}$)** ions with electropositive metals. Because replacing $\ce{^1H}$ with $\ce{^2H}$ doubles the nuclear mass, hydrogen exhibits the largest isotope effects in all of chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-22-1-b1',
          heading: String.raw`1. Hydrogen Isotopes, Nuclear Spin Isomers, and the Primary Kinetic Isotope Effect`,
          bodyTex: String.raw`Hydrogen possesses three named isotopes whose dramatic mass ratios ($1:2:3$) produce measurable differences in boiling point, bond dissociation energy, and reaction rate:
- **Protium ($\ce{^1_1H}$, $99.985\%$):** Single proton nucleus ($I = \dfrac{1}{2}$); $\ce{H2O}$ boils at $100.00^\circ\mathrm{C}$ and freezes at $0.00^\circ\mathrm{C}$.
- **Deuterium ($\ce{^2_1H}$ or $\ce{D}$, $0.015\%$):** Proton + neutron ($I = 1$); **heavy water ($\ce{D2O}$)** freezes at $3.82^\circ\mathrm{C}$, boils at $101.42^\circ\mathrm{C}$, has $\mathrm{p}K_w = 14.95$ at $25^\circ\mathrm{C}$, and serves as a low-absorption neutron moderator in nuclear reactors.
- **Tritium ($\ce{^3_1H}$ or $\ce{T}$, trace):** Radioactive $\beta^-$-emitter ($\ce{^3_1H -> ^3_2He + ^0_{-1}e + \bar{\nu}_e}$, $t_{1/2} = 12.32\;\mathrm{yr}$) bred in lithium blankets ($\ce{^6_3Li + ^1_0n -> ^4_2He + ^3_1H}$) as fusion fuel.

**Primary Kinetic Isotope Effect ($\mathrm{KIE}$):** For a bond $\ce{X-H}$ vs. $\ce{X-D}$ sharing the same electronic force constant $k_f$, the harmonic vibrational wavenumber $\tilde{\nu} = \dfrac{1}{2\pi c}\sqrt{\dfrac{k_f}{\mu}}$ scales inversely with the square root of the reduced mass $\mu = \dfrac{m_{\mathrm{X}} m_{\mathrm{H}}}{m_{\mathrm{X}} + m_{\mathrm{H}}}$ (where $c$ is the speed of light and $h$ is Planck's constant). Because $\mu_{\mathrm{D}} \approx 2\mu_{\mathrm{H}}$, the heavier $\ce{X-D}$ bond has a lower zero-point energy $\mathrm{ZPE} = \dfrac{1}{2} h c \tilde{\nu}$ and therefore requires a higher activation energy $\Delta E_a = \mathrm{ZPE}_{\mathrm{H}} - \mathrm{ZPE}_{\mathrm{D}}$ to cleave in the rate-determining step:
$$\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}} \approx \exp\!\left(\dfrac{\mathrm{ZPE}_{\mathrm{H}} - \mathrm{ZPE}_{\mathrm{D}}}{R T}\right) = \exp\!\left(\dfrac{N_A h c\,(\tilde{\nu}_{\mathrm{H}} - \tilde{\nu}_{\mathrm{D}})}{2 R T}\right)$$
where $R$ is the gas constant, $T$ is the absolute temperature, $N_A$ is Avogadro's number, and $k_{\mathrm{H}}$, $k_{\mathrm{D}}$ are the rate constants for cleaving $\ce{X-H}$ and $\ce{X-D}$. At $298\;\mathrm{K}$, stretching-mode cleavage of a $\ce{C-H}$ bond ($\tilde{\nu}_{\mathrm{H}} \approx 3000\;\mathrm{cm^{-1}}$) typically yields a primary $\mathrm{KIE}$ of $\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}} \approx 6\text{ to }7$, serving as a decisive mechanistic probe for rate-determining proton or hydrogen-atom transfer.

**\textit{Ortho}- and \textit{Para}-Hydrogen:** Because protons are spin-$\dfrac{1}{2}$ fermions, total wave-function antisymmetry couples nuclear spin to rotational quantum number $J$: **\textit{para}-$\ce{H2}$** (antiparallel nuclear spins, $I_{\mathrm{tot}} = 0$) occupies even $J = 0, 2, 4, \dots$, whereas **\textit{ortho}-$\ce{H2}$** (parallel spins, $I_{\mathrm{tot}} = 1$, triple degeneracy) occupies odd $J = 1, 3, 5, \dots$. At $298\;\mathrm{K}$ normal $\ce{H2}$ is $75\%$ *ortho* and $25\%$ *para*; cooling to $20\;\mathrm{K}$ shifts equilibrium to $99.8\%$ *para*-$\ce{H2}$, releasing $1.41\;\mathrm{kJ\cdot mol^{-1}}$ (larger than $\Delta_{\mathrm{vap}} H^\circ = 0.90\;\mathrm{kJ\cdot mol^{-1}}$), so industrial liquid-$\ce{H2}$ plants use paramagnetic catalysts ($\ce{Fe2O3}$) during liquefaction to prevent boil-off in storage tanks.`,
        },
        {
          id: 'chem-22-1-b2',
          heading: String.raw`2. Systematic Classification of Binary Hydrides`,
          bodyTex: String.raw`Binary compounds $\ce{EH_x}$ fall cleanly into three bonding regimes across the periodic table:

$$\begin{array}{llll}
\hline
\textbf{Hydride Class} & \textbf{Elements} & \textbf{Bonding \& Structure} & \textbf{Signature Reactivity} \\
\hline
\text{Saline (Ionic)} & \text{Group 1, }\ce{Ca, Sr, Ba} & \text{Ionic }\ce{M+ H-}\text{ / }\ce{M^{2+} (H-)2}\text{ lattices} & \text{Violent hydrolysis to }\ce{OH- + H2}\text{; strong bases} \\
\text{Covalent Molecular} & \text{Groups 13 to 17, }\ce{Be, Mg} & \text{Discrete molecules or }\mathrm{3c}\text{-}\mathrm{2e}\text{ polymers} & \text{Volatile; acidity rises left to right across period} \\
\text{Metallic (Interstitial)} & d\text{- and }f\text{-block metals} & \text{Nonstoichiometric }\ce{H}\text{ in lattice holes} & \text{Conductive, brittle, reversible }\ce{H2}\text{ storage} \\
\hline
\end{array}$$

- **Saline (Ionic) Hydrides ($\ce{LiH, NaH, KH, CaH2}$):** High-melting white crystalline solids where $\ce{H-}$ ($r \approx 140\;\mathrm{pm}$) migrates to the **anode** during molten-salt electrolysis (confirming negative charge). Because $\mathrm{p}K_a(\ce{H2}) \approx 35$, hydride is an exceptionally strong Brønsted base and potent reducing agent that deprotonates water quantitatively:
$$\ce{NaH(s) + H2O(l) -> Na+(aq) + OH-(aq) + H2(g)}, \qquad \ce{CaH2(s) + 2 H2O(l) -> Ca(OH)2(s) + 2 H2(g)}$$
- **Covalent Molecular Hydrides:** Subdivided into **electron-deficient** ($\ce{B2H6}$, $\ce{(BeH2)_n}$, bridged via $\mathrm{3c}$-$\mathrm{2e}$ bonds), **electron-precise** ($\ce{CH4, SiH4}$, tetrahedral with zero lone pairs), and **electron-rich** ($\ce{NH3, H2O, HF}$, carrying lone pairs that produce strong intermolecular hydrogen bonding in Period 2 and anomalously elevated boiling points). Across Period 2, aqueous Brønsted acidity rises over $45$ orders of magnitude ($\ce{CH4} \ll \ce{NH3} < \ce{H2O} < \ce{HF}$) as electronegativity increases; down a group ($\ce{HF < HCl < HBr < HI}$), acidity rises as $\ce{H-X}$ bond strength decreases.
- **Metallic (Interstitial) Hydrides ($\ce{PdH_x, TiH_{1.7}, LaNi5H6}$):** Palladium absorbs up to $900$ times its own volume of $\ce{H2(g)}$ as dissociated $\ce{H}$ atoms occupying octahedral interstices, enabling ultrahigh-purity $\ce{H2}$ diffusion membranes and reversible solid-state metal-hydride batteries ($\mathrm{Ni}$-$\mathrm{MH}$ cells using $\ce{LaNi5H6}$).`,
        },
        {
          id: 'chem-22-1-b3',
          heading: String.raw`3. Industrial Hydrogen Synthesis and the Hydrogen Economy`,
          bodyTex: String.raw`Global hydrogen demand exceeds $95$ million metric tons annually (primarily for Haber-Bosch ammonia synthesis and petroleum hydrocracking), supplied through three major chemical routes:
- **Steam Methane Reforming ($\mathrm{SMR}$, $\approx 75\%$ of global output):** Strongly endothermic conversion of natural gas over a $\ce{Ni}/\ce{Al2O3}$ catalyst at $800\text{ to }900^\circ\mathrm{C}$ and $20\text{ to }30\;\mathrm{bar}$:
$$\ce{CH4(g) + H2O(g) <=> CO(g) + 3 H2(g)}, \qquad \Delta_{\mathrm{r}} H^\circ = +206.1\;\mathrm{kJ\cdot mol^{-1}}, \quad \Delta_{\mathrm{r}} S^\circ = +214.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Followed by the exothermic **water-gas shift reaction** over $\ce{Fe3O4}/\ce{Cr2O3}$ ($400^\circ\mathrm{C}$) and $\ce{Cu}/\ce{ZnO}$ ($200^\circ\mathrm{C}$) to maximize $\ce{H2}$ yield and remove $\ce{CO}$:
$$\ce{CO(g) + H2O(g) <=> CO2(g) + H2(g)}, \qquad \Delta_{\mathrm{r}} H^\circ = -41.2\;\mathrm{kJ\cdot mol^{-1}}$$
- **Green Water Electrolysis ($\mathrm{PEM}$ and Alkaline Electrolyzers):** Splitting water with renewable electricity ($\ce{2 H2O(l) -> 2 H2(g) + O2(g)}$, $E^\circ_{\mathrm{cell}} = -1.229\;\mathrm{V}$, thermoneutral voltage $1.48\;\mathrm{V}$) produces zero-carbon $\ce{H2}$ without $\ce{CO2}$ emissions.
- **Energy Density Trade-Off:** Hydrogen boasts the highest gravimetric combustion enthalpy of any chemical fuel ($\Delta_{\mathrm{c}} H^\circ = -285.8\;\mathrm{kJ\cdot mol^{-1}} \equiv 141.8\;\mathrm{MJ\cdot kg^{-1}}$, nearly $3\times$ gasoline), yet its ultra-low gas density requires $700\;\mathrm{bar}$ composite tanks, cryogenic liquefaction ($20.3\;\mathrm{K}$), or chemical carriers ($\ce{NH3}$, metal hydrides) for compact volumetric storage.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-1-ex1',
          number: '22.1.1',
          title: String.raw`Calcium Hydride Portable Hydrogen Generator`,
          promptTex: String.raw`Calcium hydride ($\ce{CaH2}$, $M = 42.094\;\mathrm{g\cdot mol^{-1}}$) is used in portable meteorological balloon generators and as a laboratory solvent desiccant. Calculate the volume of $\ce{H2(g)}$ produced at IUPAC STP ($0^\circ\mathrm{C}$, $1.00\;\mathrm{bar}$, molar volume $V_m = 22.71\;\mathrm{L\cdot mol^{-1}}$) when $8.42\;\mathrm{g}$ of $\ce{CaH2}$ reacts with excess water, and explain why $\ce{CaH2}$ yields $2\;\mathrm{mol}\;\ce{H2}$ per mole of hydride rather than $1\;\mathrm{mol}$.`,
          stepsNote: String.raw`Balance the acid-base comproportionation between $\ce{H-(-1)}$ in $\ce{CaH2}$ and $\ce{H+(+1)}$ in $\ce{H2O}$.`,
          solutionTex: String.raw`Balanced hydrolysis reaction:
$$\ce{CaH2(s) + 2 H2O(l) -> Ca(OH)2(s) + 2 H2(g)}$$
Each hydride ion ($\ce{H-}$, oxidation state $-1$) abstracts one proton ($\ce{H+}$, oxidation state $+1$) from water to form one $\ce{H2}$ molecule ($0$). Because one formula unit of $\ce{CaH2}$ contains **two** $\ce{H-}$ ions, it generates $2\;\mathrm{mol}\;\ce{H2}$ per mole of $\ce{CaH2}$ (half the hydrogen atoms come from $\ce{CaH2}$ and half from $\ce{H2O}$).

Moles of $\ce{CaH2}$:
$$n(\ce{CaH2}) = \dfrac{8.42\;\mathrm{g}}{42.094\;\mathrm{g\cdot mol^{-1}}} = 0.2000\;\mathrm{mol}$$
Moles and volume of $\ce{H2(g)}$ at STP:
$$n(\ce{H2}) = 2 \times 0.2000 = 0.4001\;\mathrm{mol}, \qquad V(\ce{H2}) = (0.4001\;\mathrm{mol})(22.71\;\mathrm{L\cdot mol^{-1}}) = 9.09\;\mathrm{L}$$`,
        },
        {
          id: 'chem-22-1-ex2',
          number: '22.1.2',
          title: String.raw`Calculating the Primary Kinetic Isotope Effect ($\ce{C-H}$ vs. $\ce{C-D}$)`,
          promptTex: String.raw`A $\ce{C-H}$ stretching vibration occurs at $\tilde{\nu}_{\mathrm{H}} = 3000\;\mathrm{cm^{-1}}$. Using atomic masses $m_{\mathrm{C}} = 12.0000\;\mathrm{u}$, $m_{\mathrm{H}} = 1.0078\;\mathrm{u}$, and $m_{\mathrm{D}} = 2.0141\;\mathrm{u}$, calculate (a) the reduced masses $\mu_{\mathrm{CH}}$ and $\mu_{\mathrm{CD}}$, (b) the $\ce{C-D}$ stretching wavenumber $\tilde{\nu}_{\mathrm{D}}$, (c) the molar zero-point energy difference $\Delta\mathrm{ZPE} = \mathrm{ZPE}_{\mathrm{H}} - \mathrm{ZPE}_{\mathrm{D}}$, and (d) the predicted maximum primary kinetic isotope effect $\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}}$ at $298.15\;\mathrm{K}$ when this bond breaks completely in the transition state.`,
          stepsNote: String.raw`Use $\dfrac{\tilde{\nu}_{\mathrm{D}}}{\tilde{\nu}_{\mathrm{H}}} = \sqrt{\dfrac{\mu_{\mathrm{CH}}}{\mu_{\mathrm{CD}}}}$ and $\Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c (\tilde{\nu}_{\mathrm{H}} - \tilde{\nu}_{\mathrm{D}})$ with $\tilde{\nu}$ converted to $\mathrm{m^{-1}}$.`,
          solutionTex: String.raw`(a) Reduced masses (in atomic mass units $\mathrm{u}$):
$$\mu_{\mathrm{CH}} = \dfrac{(12.0000)(1.0078)}{12.0000 + 1.0078} = 0.9297\;\mathrm{u}, \qquad \mu_{\mathrm{CD}} = \dfrac{(12.0000)(2.0141)}{12.0000 + 2.0141} = 1.7246\;\mathrm{u}$$
(b) Stretching wavenumber for $\ce{C-D}$:
$$\tilde{\nu}_{\mathrm{D}} = 3000\;\mathrm{cm^{-1}} \sqrt{\dfrac{0.9297}{1.7246}} = 3000 \times 0.7342 = 2203\;\mathrm{cm^{-1}}$$
(c) Zero-point energy difference ($\Delta\tilde{\nu} = 3000 - 2203 = 797\;\mathrm{cm^{-1}} = 7.97 \times 10^4\;\mathrm{m^{-1}}$):
$$\Delta\mathrm{ZPE} = \dfrac{1}{2} (6.022 \times 10^{23}\;\mathrm{mol^{-1}})(6.626 \times 10^{-34}\;\mathrm{J\cdot s})(2.998 \times 10^8\;\mathrm{m\cdot s^{-1}})(7.97 \times 10^4\;\mathrm{m^{-1}}) = 4.77\;\mathrm{kJ\cdot mol^{-1}}$$
(d) Primary kinetic isotope effect at $298.15\;\mathrm{K}$ ($RT = 2.479\;\mathrm{kJ\cdot mol^{-1}}$):
$$\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}} = \exp\!\left(\dfrac{4.77\;\mathrm{kJ\cdot mol^{-1}}}{2.479\;\mathrm{kJ\cdot mol^{-1}}}\right) = e^{1.924} = 6.85$$
Thus breaking a $\ce{C-H}$ bond in the rate-determining step proceeds nearly $7$ times faster than breaking the isotopically labeled $\ce{C-D}$ bond.`,
        },
        {
          id: 'chem-22-1-ex3',
          number: '22.1.3',
          title: String.raw`Thermodynamic Crossover Temperature of Steam Methane Reforming`,
          promptTex: String.raw`For steam methane reforming, $\ce{CH4(g) + H2O(g) <=> CO(g) + 3 H2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +206.1\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = +214.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Assuming both remain roughly constant with temperature, calculate (a) the minimum crossover temperature $T_{\mathrm{eq}}$ above which $\Delta_{\mathrm{r}} G^\circ < 0$ and (b) $\Delta_{\mathrm{r}} G^\circ$ at an industrial reformer temperature of $1100\;\mathrm{K}$ ($827^\circ\mathrm{C}$).`,
          stepsNote: String.raw`Set $\Delta_{\mathrm{r}} G^\circ = \Delta_{\mathrm{r}} H^\circ - T_{\mathrm{eq}}\Delta_{\mathrm{r}} S^\circ = 0$ and watch unit consistency between $\mathrm{kJ}$ and $\mathrm{J}$.`,
          solutionTex: String.raw`(a) Because $\Delta_{\mathrm{r}} H^\circ > 0$ (endothermic) and $\Delta_{\mathrm{r}} S^\circ > 0$ ($2\;\mathrm{mol\;gas} \to 4\;\mathrm{mol\;gas}$), the reaction becomes thermodynamically favorable only at high temperature:
$$T_{\mathrm{eq}} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ} = \dfrac{206{,}100\;\mathrm{J\cdot mol^{-1}}}{214.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}} = 960\;\mathrm{K} \;\;(687^\circ\mathrm{C})$$
(b) At $T = 1100\;\mathrm{K}$:
$$\Delta_{\mathrm{r}} G^\circ(1100\;\mathrm{K}) = 206.1\;\mathrm{kJ\cdot mol^{-1}} - (1100\;\mathrm{K})(0.2147\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}) = 206.1 - 236.2 = -30.1\;\mathrm{kJ\cdot mol^{-1}}$$
Operating above $800^\circ\mathrm{C}$ shifts $\Delta_{\mathrm{r}} G^\circ$ strongly negative, driving high equilibrium conversion to syngas.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-1-pp1',
          number: '22.1.1',
          title: String.raw`Hydride Classification and Aqueous Acid-Base Prediction`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each binary hydride as saline (ionic), covalent molecular (specify electron-deficient, electron-precise, or electron-rich), or metallic (interstitial), and predict the product of adding it to water: (a) $\ce{KH}$, (b) $\ce{SiH4}$, (c) $\ce{H2Se}$, and (d) $\ce{TiH_{1.8}}$.`,
          hintTex: String.raw`Check the partner element's electronegativity and valence lone-pair count.`,
          solutionTex: String.raw`- (a) $\ce{KH}$: **Saline (ionic)**; reacts violently with water to form basic $\ce{KOH(aq) + H2(g)}$.
- (b) $\ce{SiH4}$: **Covalent molecular (electron-precise)**; hydrolyzes in alkaline or trace-base water to $\ce{SiO2(s) + 4 H2(g)}$ (unlike inert $\ce{CH4}$).
- (c) $\ce{H2Se}$: **Covalent molecular (electron-rich)**; dissolves as a weak diprotic acid ($\ce{H2Se + H2O <=> HSe- + H3O+}$, $\mathrm{p}K_{a1} = 3.89$).
- (d) $\ce{TiH_{1.8}}$: **Metallic (interstitial)**; nonstoichiometric conductive solid that is kinetically passivated and largely unreactive toward neutral water.`,
        },
        {
          id: 'chem-22-1-pp2',
          number: '22.1.2',
          title: String.raw`Palladium Interstitial Hydride Storage Capacity`,
          difficulty: 'Standard',
          promptTex: String.raw`A $10.0\;\mathrm{g}$ palladium sponge ($M_{\ce{Pd}} = 106.42\;\mathrm{g\cdot mol^{-1}}$) absorbs hydrogen reversibly to form $\ce{PdH_{0.65}}$. Calculate the volume of $\ce{H2(g)}$ released upon heating at SATP ($298.15\;\mathrm{K}$, $1.00\;\mathrm{bar}$, $V_m = 24.79\;\mathrm{L\cdot mol^{-1}}$).`,
          hintTex: String.raw`Convert $\mathrm{mol\;Pd}$ to $\mathrm{mol\;H}$ via the $0.65$ stoichiometry, then divide by $2$ to get $\mathrm{mol\;H2}$.`,
          solutionTex: String.raw`Moles of palladium:
$$n(\ce{Pd}) = \dfrac{10.0\;\mathrm{g}}{106.42\;\mathrm{g\cdot mol^{-1}}} = 0.0940\;\mathrm{mol}$$
Moles of absorbed $\ce{H}$ atoms and equivalent $\ce{H2}$ molecules:
$$n(\ce{H}) = 0.65 \times 0.0940 = 0.0611\;\mathrm{mol}, \qquad n(\ce{H2}) = \dfrac{0.0611}{2} = 0.0305\;\mathrm{mol}$$
Volume of $\ce{H2(g)}$ at SATP:
$$V(\ce{H2}) = (0.0305\;\mathrm{mol})(24.79\;\mathrm{L\cdot mol^{-1}}) = 0.76\;\mathrm{L}$$`,
        },
        {
          id: 'chem-22-1-pp3',
          number: '22.1.3',
          title: String.raw`Limiting Heavy-Atom Approximation for the Harmonic KIE`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the reduced mass $\mu_{\mathrm{XH}} = \dfrac{m_{\mathrm{X}} m_{\mathrm{H}}}{m_{\mathrm{X}} + m_{\mathrm{H}}}$, show that in the heavy-atom limit $m_{\mathrm{X}} \gg m_{\mathrm{D}} \approx 2 m_{\mathrm{H}}$, the harmonic vibrational wavenumber ratio approaches $\dfrac{\tilde{\nu}_{\mathrm{D}}}{\tilde{\nu}_{\mathrm{H}}} \to \dfrac{1}{\sqrt{2}}$, and express the corresponding upper-bound zero-point energy shift $\Delta\mathrm{ZPE}$ solely in terms of $N_A$, $h$, $c$, and $\tilde{\nu}_{\mathrm{H}}$.`,
          hintTex: String.raw`Take $\lim_{m_{\mathrm{X}} \to \infty} \mu_{\mathrm{XH}} = m_{\mathrm{H}}$ and substitute into $\Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c (\tilde{\nu}_{\mathrm{H}} - \tilde{\nu}_{\mathrm{D}})$.`,
          solutionTex: String.raw`Dividing numerator and denominator by $m_{\mathrm{X}}$:
$$\mu_{\mathrm{XH}} = \dfrac{m_{\mathrm{H}}}{1 + \dfrac{m_{\mathrm{H}}}{m_{\mathrm{X}}}} \xrightarrow{m_{\mathrm{X}} \gg m_{\mathrm{H}}} m_{\mathrm{H}}, \qquad \mu_{\mathrm{XD}} \xrightarrow{m_{\mathrm{X}} \gg m_{\mathrm{D}}} m_{\mathrm{D}} \approx 2 m_{\mathrm{H}}$$
Hence the wavenumber ratio under identical force constant $k_f$ becomes:
$$\dfrac{\tilde{\nu}_{\mathrm{D}}}{\tilde{\nu}_{\mathrm{H}}} = \sqrt{\dfrac{\mu_{\mathrm{XH}}}{\mu_{\mathrm{XD}}}} \to \sqrt{\dfrac{m_{\mathrm{H}}}{2 m_{\mathrm{H}}}} = \dfrac{1}{\sqrt{2}} \approx 0.707$$
Substituting $\tilde{\nu}_{\mathrm{D}} = \dfrac{\tilde{\nu}_{\mathrm{H}}}{\sqrt{2}}$ into the molar zero-point energy shift:
$$\Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c\,\tilde{\nu}_{\mathrm{H}}\!\left(1 - \dfrac{1}{\sqrt{2}}\right) \approx 0.1464\,N_A h c\,\tilde{\nu}_{\mathrm{H}}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Primary Kinetic Isotope Effect (Harmonic ZPE)',
          formulaTex: String.raw`\dfrac{k_{\mathrm{H}}}{k_{\mathrm{D}}} \approx \exp\!\left(\dfrac{N_A h c\,(\tilde{\nu}_{\mathrm{H}} - \tilde{\nu}_{\mathrm{D}})}{2 R T}\right)`,
          conditionNote: String.raw`Where $k_{\mathrm{H}}, k_{\mathrm{D}}$ are rate constants, $\tilde{\nu}_{\mathrm{H}}, \tilde{\nu}_{\mathrm{D}}$ are stretching wavenumbers, $N_A$ is Avogadro's number, $h$ is Planck's constant, $c$ is the speed of light, $R$ is the gas constant, and $T$ is absolute temperature.`,
        },
        {
          name: 'Saline Hydride Hydrolysis',
          formulaTex: String.raw`\ce{MH(s) + H2O(l) -> M+(aq) + OH-(aq) + H2(g)}`,
          conditionNote: String.raw`Hydride ion ($\ce{H-}$) acts as an ultra-strong Brønsted base ($\mathrm{p}K_a(\ce{H2}) \approx 35$).`,
        },
        {
          name: 'Steam Methane Reforming & Water-Gas Shift',
          formulaTex: String.raw`\ce{CH4 + H2O <=> CO + 3 H2}\;(\Delta_{\mathrm{r}} H^\circ = +206.1\;\mathrm{kJ\cdot mol^{-1}}), \quad \ce{CO + H2O <=> CO2 + H2}\;(-41.2\;\mathrm{kJ\cdot mol^{-1}})`,
          conditionNote: String.raw`SMR requires $T > 960\;\mathrm{K}$ to achieve $\Delta_{\mathrm{r}} G^\circ < 0$; WGS runs at $200\text{ to }400^\circ\mathrm{C}$ to convert $\ce{CO}$ into additional $\ce{H2}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming all hydrides release $\ce{H+}$ in water; saline hydrides ($\ce{NaH, CaH2}$) contain negatively charged $\ce{H-}$ and are violent Brønsted bases.`,
        String.raw`Thinking $\ce{C-H}$ and $\ce{C-D}$ have different electronic bond-energy curves; within the Born-Oppenheimer approximation the potential energy curve is identical, and the entire KIE arises from the lower zero-point vibrational energy of heavier $\ce{C-D}$.`,
        String.raw`Forgetting to convert $\ce{CaH2}$ stoichiometry by a factor of $2$: one mole of $\ce{CaH2}$ yields $2\;\mathrm{mol}\;\ce{H2}$ because each $\ce{H-}$ reacts with one $\ce{H2O}$ proton.`,
      ],
    },
    {
      id: 'chem-22-2',
      chapterNumber: 22,
      sectionCode: '22.2',
      title: 'Group 18 (Noble Gases): Cryogenic Properties, Bartlett\'s Discovery, Xenon Fluorides, and 3c-4e Bonding',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-10-4', 'chem-11-2', 'chem-11-4', 'chem-11-5', 'chem-12-2'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: '3D VSEPR & Molecular Polarity',
          context: String.raw`Inspect linear $\ce{XeF2}$, square-planar $\ce{XeF4}$, square-pyramidal $\ce{XeOF4}$, and trigonal-pyramidal $\ce{XeO3}$.`,
        },
        {
          pageId: 'molecular-orbitals',
          label: 'MO Energy Diagrams & Bond Order',
          context: String.raw`Analyze the Rundle-Pimentel $\mathrm{3c}$-$\mathrm{4e}$ orbital diagram explaining hypervalent xenon fluorides without $5d$ hybridization.`,
        },
      ],
      learningObjectives: [
        String.raw`Relate Group 18 boiling points, polarizabilities, and first ionization energies to closed-shell $ns^2 np^6$ configurations, including superfluid $\ce{^4He}$ below $2.17\;\mathrm{K}$.`,
        String.raw`Explain **Neil Bartlett's 1962 oxidation of xenon** using $\ce{PtF6}$ and balance the synthesis, fluoride-donor/acceptor reactions, and hydrolysis (redox vs. non-redox) of $\ce{XeF2}$, $\ce{XeF4}$, and $\ce{XeF6}$.`,
        String.raw`Predict geometries, dipole moments, and bond orders of xenon fluorides and oxides using **VSEPR** and **Rundle-Pimentel $\mathrm{3c}$-$\mathrm{4e}$ hypervalent MO theory**.`,
      ],
      overviewTex: String.raw`For six decades after William Ramsay isolated the noble gases, their filled valence shells ($1s^2$ for $\ce{He}$; $ns^2 np^6$ for $\ce{Ne, Ar, Kr, Xe, Rn}$) were considered chemically unbreakable. In 1962, Neil Bartlett shattered that dogma by recognizing that xenon's first ionization energy ($1170\;\mathrm{kJ\cdot mol^{-1}}$) almost matches that of dioxygen ($1165\;\mathrm{kJ\cdot mol^{-1}}$), opening an entire field of noble-gas fluorides, oxides, and oxofluorides stabilized by electronegative ligands and three-center four-electron ($\mathrm{3c}$-$\mathrm{4e}$) bonding.`,
      lectureBlocks: [
        {
          id: 'chem-22-2-b1',
          heading: String.raw`1. Periodic Physical Trends, Superfluid Helium, and Bartlett's 1962 Breakthrough`,
          bodyTex: String.raw`Because Group 18 elements exist as monatomic gases interacting solely via London dispersion forces, their boiling points climb monotonically with atomic polarizability from $\ce{He}$ ($4.22\;\mathrm{K}$) through $\ce{Ne}$ ($27.1\;\mathrm{K}$), $\ce{Ar}$ ($87.3\;\mathrm{K}$), $\ce{Kr}$ ($119.9\;\mathrm{K}$), and $\ce{Xe}$ ($165.0\;\mathrm{K}$) to radioactive $\ce{Rn}$ ($211.5\;\mathrm{K}$).
- **Quantum Helium:** Helium's small atomic mass and minimal dispersion attraction give it zero-point motion so large that $\ce{^4He}$ **never freezes at $1\;\mathrm{bar}$** even as $T \to 0\;\mathrm{K}$ (solidification requires $> 25\;\mathrm{bar}$). Below its $\lambda$-point ($2.17\;\mathrm{K}$), liquid $\ce{^4He}$ undergoes Bose-Einstein condensation into **superfluid $\ce{He}$-II** with zero viscosity and near-infinite thermal conductivity.
- **Ionization Energy Drop & Bartlett's Insight:** First ionization energy plunges down Group 18: $\ce{He}$ ($2372$) $>$ $\ce{Ne}$ ($2081$) $>$ $\ce{Ar}$ ($1521$) $>$ $\ce{Kr}$ ($1351$) $>$ $\ce{Xe}$ ($1170\;\mathrm{kJ\cdot mol^{-1}}$). When Bartlett oxidized $\ce{O2}$ ($I_1 = 1165\;\mathrm{kJ\cdot mol^{-1}}$) with deep-red $\ce{PtF6}$ gas to isolate orange $\ce{O2+[PtF6]-}$, he realized $\ce{PtF6}$ (electron affinity $\approx 680\;\mathrm{kJ\cdot mol^{-1}}$) should oxidize xenon as well. Mixing $\ce{Xe}$ with $\ce{PtF6}$ at room temperature immediately produced a yellow-orange solid (formulated initially as $\ce{Xe+[PtF6]-}$, actually a mixture including $\ce{[XeF]+[PtF5]-}$ and $\ce{[XeF]+[Pt2F11]-}$), proving noble gases form true chemical bonds.`,
        },
        {
          id: 'chem-22-2-b2',
          heading: String.raw`2. Synthesis, Hydrolysis, and Fluoride-Transfer Chemistry of Xenon Fluorides`,
          bodyTex: String.raw`Heating xenon with fluorine gas at $400^\circ\mathrm{C}$ selectively yields three colorless crystalline fluorides depending on the $\ce{Xe}:\ce{F2}$ molar ratio and pressure:
$$\ce{Xe + F2 ->[400^\circ\mathrm{C},\;1\;\mathrm{bar}] XeF2}, \qquad \ce{Xe + 2 F2 ->[400^\circ\mathrm{C},\;6\;\mathrm{bar}] XeF4}, \qquad \ce{Xe + 3 F2 ->[300^\circ\mathrm{C},\;60\;\mathrm{bar}] XeF6}$$
All three are powerful oxidative fluorinating agents, yet their **hydrolysis mechanisms** differ dramatically:
- **$\ce{XeF2}$ (Slow Redox Hydrolysis):** $\ce{2 XeF2(s) + 2 H2O(l) -> 2 Xe(g) + 4 HF(aq) + O2(g)}$ ($\ce{Xe^{II}}$ oxidizes water to $\ce{O2}$).
- **$\ce{XeF4}$ (Violent Redox Disproportionation):** $\ce{Xe^{IV}}$ splits into $\ce{Xe^0}$ and $\ce{Xe^{VI}}$ while also oxidizing water:
$$\ce{6 XeF4(s) + 12 H2O(l) -> 4 Xe(g) + 2 XeO3(aq) + 24 HF(aq) + 3 O2(g)}$$
- **$\ce{XeF6}$ (Non-Redox Substitution):** Retaining $\ce{Xe^{VI}}$ throughout, controlled moisture gives $\ce{XeOF4}$ and $\ce{XeO2F2}$, while excess water yields shock-sensitive explosive $\ce{XeO3}$:
$$\ce{XeF6(s) + H2O(l) -> XeOF4(l) + 2 HF(g)}, \qquad \ce{XeF6(s) + 3 H2O(l) -> XeO3(aq) + 6 HF(aq)}$$
In strong base, $\ce{XeO3}$ disproportionates to $\ce{Xe(g)}$ and stable **perxenate ($\ce{Xe^{VIII}O6^{4-}}$)** salts ($\ce{Na4XeO6}$), which acidify with concentrated $\ce{H2SO4}$ to volatile, explosive tetrahedral **$\ce{XeO4}$**.

**Fluoride Donor-Acceptor Reactions:** With strong Lewis acids ($\ce{SbF5, AsF5}$), xenon fluorides act as **$\ce{F-}$ donors** ($\ce{XeF2 + SbF5 -> [XeF]+[SbF6]-}$; $\ce{XeF4 + SbF5 -> [XeF3]+[SbF6]-}$). Conversely, $\ce{XeF6}$ acts as a **$\ce{F-}$ acceptor** with alkali fluorides ($\ce{XeF6 + CsF -> Cs+[XeF7]-}$, $\ce{2 CsF + XeF6 -> Cs2[XeF8]}$). Beyond xenon, UV irradiation of $\ce{Kr}/\ce{F2}$ at $-196^\circ\mathrm{C}$ yields linear **$\ce{KrF2}$** (an even stronger fluorinator than $\ce{F2}$ itself), while matrix-isolated **$\ce{HArF}$** survives below $27\;\mathrm{K}$.`,
        },
        {
          id: 'chem-22-2-b3',
          heading: String.raw`3. VSEPR Geometries and Rundle-Pimentel $\mathrm{3c}$-$\mathrm{4e}$ Hypervalent Bonding`,
          bodyTex: String.raw`VSEPR accurately predicts the molecular shapes and polarities of xenon compounds, while MO theory explains their bonding **without invoking high-energy $5d$ orbitals**:

$$\begin{array}{lllll}
\hline
\textbf{Species} & \textbf{Xe Ox. State} & \textbf{VSEPR Class} & \textbf{Molecular Geometry} & \textbf{Polarity ($\mu$)} \\
\hline
\ce{XeF2} & +2 & \mathrm{AX_2E_3} & \text{Linear }(180^\circ) & \text{Nonpolar }(\mu = 0) \\
\ce{XeF4} & +4 & \mathrm{AX_4E_2} & \text{Square planar }(90^\circ) & \text{Nonpolar }(\mu = 0) \\
\ce{XeF6} & +6 & \mathrm{AX_6E} & \text{Distorted octahedral (fluxional)} & \text{Weakly polar (gas)} \\
\ce{XeOF4} & +6 & \mathrm{AX_5E} & \text{Square pyramidal} & \text{Polar }(\mu > 0) \\
\ce{XeO3} & +6 & \mathrm{AX_3E} & \text{Trigonal pyramidal} & \text{Polar }(\mu > 0) \\
\ce{XeO4} & +8 & \mathrm{AX_4} & \text{Tetrahedral }(109.5^\circ) & \text{Nonpolar }(\mu = 0) \\
\ce{XeO6^{4-}} & +8 & \mathrm{AX_6} & \text{Octahedral }(90^\circ) & \text{Nonpolar (symmetric)} \\
\hline
\end{array}$$

**Rundle-Pimentel $\mathrm{3c}$-$\mathrm{4e}$ Bonding in Linear $\ce{XeF2}$:** Combining the axial $\ce{Xe}\;5p_z$ orbital with the two flanking $\ce{F}\;2p_z$ orbitals generates three molecular orbitals:
- **$\psi_b$ (bonding, $2\;e^-$):** In-phase across all three atoms ($\ce{F-Xe-F}$).
- **$\psi_{nb}$ (nonbonding, $2\;e^-$):** Node at the central $\ce{Xe}$ atom; electron density resides purely on the two electronegative $\ce{F}$ atoms ($\ce{F^{\delta-}-Xe^{\delta+}-F^{\delta-}}$).
- **$\psi_a$ (antibonding, $0\;e^-$):** Empty.

Filling $\psi_b$ and $\psi_{nb}$ places $4$ electrons across $3$ centers ($2$ bonds), giving a formal bond order per $\ce{Xe-F}$ linkage of:
$$\mathrm{BO} = \dfrac{N_b - N_a}{2 \times (\text{number of bonds})} = \dfrac{2 - 0}{2 \times 2} = \dfrac{1}{2}$$
where $N_b$ is the number of bonding electrons and $N_a$ is the number of antibonding electrons. Square-planar $\ce{XeF4}$ simply combines **two perpendicular $\mathrm{3c}$-$\mathrm{4e}$ axes** (using $\ce{Xe}\;5p_x$ and $5p_y$). Because $\psi_{nb}$ shifts negative charge onto the terminal atoms, $\mathrm{3c}$-$\mathrm{4e}$ hypervalent molecules are stable **only** with highly electronegative ligands ($\ce{F, O, Cl}$), explaining why $\ce{XeH2}$ and $\ce{Xe(CH3)2}$ are thermodynamically unstable.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-2-ex1',
          number: '22.2.1',
          title: String.raw`Balancing $\ce{XeF4}$ Disproportionation vs. $\ce{XeF6}$ Non-Redox Hydrolysis`,
          promptTex: String.raw`(a) Balance the complete hydrolysis of $\ce{XeF4}$ in water to form $\ce{Xe(g)}$, $\ce{XeO3(aq)}$, $\ce{HF(aq)}$, and $\ce{O2(g)}$, and verify both atom and electron balance. (b) Contrast this with the complete hydrolysis of $\ce{XeF6}$ and explain why $\ce{XeF6}$ does not liberate $\ce{O2}$ or $\ce{Xe}$.`,
          stepsNote: String.raw`Track oxidation-state changes for $\ce{Xe(+4) -> Xe(0)}$ ($-4\;e^-$), $\ce{Xe(+4) -> Xe(+6)}$ ($+2\;e^-$), and $\ce{O(-2) -> O2(0)}$ ($+4\;e^-$ per $\ce{O2}$).`,
          solutionTex: String.raw`(a) In $\ce{XeF4}$ hydrolysis, $\ce{Xe^{IV}}$ both disproportionates ($+4 \to 0$ and $+4 \to +6$) and oxidizes $\ce{H2O}$ to $\ce{O2}$. Assigning stoichiometric coefficients for $6\;\ce{XeF4}$:
$$\ce{6 XeF4(s) + 12 H2O(l) -> 4 Xe(g) + 2 XeO3(aq) + 24 HF(aq) + 3 O2(g)}$$
- **Electron check:** Reduction: $4\;\ce{Xe(+4 -> 0)}$ gains $4 \times 4 = 16\;e^-$. Oxidation: $2\;\ce{Xe(+4 -> +6)}$ loses $2 \times 2 = 4\;e^-$, and $6\;\ce{O(-2 -> 0)}$ (forming $3\;\ce{O2}$) loses $6 \times 2 = 12\;e^-$. Total electrons lost $= 4 + 12 = 16\;e^-$ (exact balance).
- **Atom check:** $6\;\ce{Xe}$, $24\;\ce{F}$, $24\;\ce{H}$, and $12\;\ce{O}$ on both sides.

(b) Complete hydrolysis of $\ce{XeF6}$:
$$\ce{XeF6(s) + 3 H2O(l) -> XeO3(aq) + 6 HF(aq)}$$
Because $\ce{Xe}$ is already in the $+6$ oxidation state in both $\ce{XeF6}$ and $\ce{XeO3}$, simple nucleophilic substitution of $\ce{F-}$ by $\ce{O^{2-}}$ occurs with **zero electron transfer** (non-redox).`,
        },
        {
          id: 'chem-22-2-ex2',
          number: '22.2.2',
          title: String.raw`VSEPR Geometry, Dipole Moments, and $\mathrm{3c}$-$\mathrm{4e}$ Bond Order`,
          promptTex: String.raw`For each species, determine the xenon oxidation state, VSEPR steric notation ($\mathrm{AX}_m\mathrm{E}_n$), molecular geometry, and whether the molecule has a nonzero permanent dipole moment: (a) $\ce{XeF2}$, (b) $\ce{XeF4}$, (c) $\ce{XeOF4}$, and (d) $\ce{XeO2F2}$.`,
          stepsNote: String.raw`Treat double-bonded $\ce{Xe=O}$ as a single steric domain and place lone pairs and double bonds in the least-repulsive sites (equatorial in trigonal bipyramids).`,
          solutionTex: String.raw`- **(a) $\ce{XeF2}$:** $\ce{Xe(+2)}$; $2$ bonding domains + $3$ equatorial lone pairs $\implies \mathrm{AX_2E_3}$, **linear** ($180^\circ$). Opposing $\ce{Xe-F}$ dipoles cancel identically ($\mu = 0$, **nonpolar**).
- **(b) $\ce{XeF4}$:** $\ce{Xe(+4)}$; $4$ equatorial $\ce{F}$ + $2$ axial lone pairs $\implies \mathrm{AX_4E_2}$, **square planar** ($90^\circ$). All bond dipoles cancel by inversion symmetry ($\mu = 0$, **nonpolar**).
- **(c) $\ce{XeOF4}$:** $\ce{Xe(+6)}$; $4$ equatorial $\ce{F}$ + $1$ axial $\ce{=O}$ + $1$ axial lone pair $\implies \mathrm{AX_5E}$, **square pyramidal**. Uncanceled $\ce{Xe=O}$ and lone-pair asymmetry gives $\mu > 0$ (**polar**).
- **(d) $\ce{XeO2F2}$:** $\ce{Xe(+6)}$; $5$ steric domains ($\mathrm{AX_4E}$ trigonal bipyramidal electron geometry). The lone pair and both bulky $\ce{Xe=O}$ double bonds occupy the $3$ equatorial positions while the $2$ electronegative $\ce{F}$ atoms take the axial positions $\implies$ **seesaw** geometry with $\mu > 0$ (**polar**).`,
        },
        {
          id: 'chem-22-2-ex3',
          number: '22.2.3',
          title: String.raw`Born-Haber Feasibility of $\ce{Xe+[PtF6]-}$ vs. $\ce{Ar+[PtF6]-}$`,
          promptTex: String.raw`Using first ionization energies $I_1(\ce{Xe}) = 1170\;\mathrm{kJ\cdot mol^{-1}}$ and $I_1(\ce{Ar}) = 1521\;\mathrm{kJ\cdot mol^{-1}}$, electron-attachment enthalpy $\Delta_{\mathrm{EA}} H^\circ(\ce{PtF6}) = -680\;\mathrm{kJ\cdot mol^{-1}}$, and estimated lattice formation enthalpies $U_{\mathrm{form}}(\ce{Xe+PtF6-}) = -520\;\mathrm{kJ\cdot mol^{-1}}$ and $U_{\mathrm{form}}(\ce{Ar+PtF6-}) = -550\;\mathrm{kJ\cdot mol^{-1}}$, estimate $\Delta_{\mathrm{r}} H^\circ$ for $\ce{Ng(g) + PtF6(g) -> Ng+[PtF6]-(s)}$ for $\ce{Ng = Xe}$ and $\ce{Ar}$.`,
          stepsNote: String.raw`Sum the three Born-Haber steps: $\Delta_{\mathrm{r}} H^\circ = I_1(\ce{Ng}) + \Delta_{\mathrm{EA}} H^\circ(\ce{PtF6}) + U_{\mathrm{form}}$.`,
          solutionTex: String.raw`Applying Hess's law to the ionic solid formation cycle:
$$\Delta_{\mathrm{r}} H^\circ = I_1(\ce{Ng}) + \Delta_{\mathrm{EA}} H^\circ(\ce{PtF6}) + U_{\mathrm{form}}(\ce{Ng+PtF6-})$$
- **For xenon ($\ce{Xe}$):**
$$\Delta_{\mathrm{r}} H^\circ(\ce{Xe}) = 1170 + (-680) + (-520) = -30\;\mathrm{kJ\cdot mol^{-1}} < 0 \quad (\text{exothermic, feasible})$$
- **For argon ($\ce{Ar}$):**
$$\Delta_{\mathrm{r}} H^\circ(\ce{Ar}) = 1521 + (-680) + (-550) = +291\;\mathrm{kJ\cdot mol^{-1}} \gg 0 \quad (\text{strongly endothermic, unfeasible})$$
Even though smaller $\ce{Ar+}$ gains $30\;\mathrm{kJ\cdot mol^{-1}}$ more lattice stabilization, its ionization penalty is $351\;\mathrm{kJ\cdot mol^{-1}}$ higher than xenon's, shutting down electron transfer completely.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-2-pp1',
          number: '22.2.1',
          title: String.raw`Fluoride Transfer Products with $\ce{SbF5}$ and $\ce{CsF}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Predict the ionic product and the VSEPR shape of the xenon-containing ion formed in each reaction: (a) $\ce{XeF4 + SbF5 ->}$ and (b) $\ce{XeF2 + 2 SbF5 ->}$.`,
          hintTex: String.raw`$\ce{SbF5}$ is a strong Lewis superacid that abstracts $\ce{F-}$ to form $\ce{SbF6-}$ or $\ce{Sb2F11-}$.`,
          solutionTex: String.raw`- (a) $\ce{XeF4 + SbF5 -> [XeF3]+[SbF6]-}$: $\ce{[XeF3]+}$ has $3$ bonding pairs + $2$ lone pairs ($\mathrm{AX_3E_2}$) $\implies$ **T-shaped**.
- (b) $\ce{XeF2 + 2 SbF5 -> [XeF]+[Sb2F11]-}$: $\ce{[XeF]+}$ is diatomic $\implies$ **linear** (isoelectronic with $\ce{IF}$).`,
        },
        {
          id: 'chem-22-2-pp2',
          number: '22.2.2',
          title: String.raw`Stoichiometry of $\ce{XeF4}$ Hydrolysis`,
          difficulty: 'Standard',
          promptTex: String.raw`When $4.146\;\mathrm{g}$ of $\ce{XeF4}$ ($M = 207.29\;\mathrm{g\cdot mol^{-1}}$) undergoes complete hydrolysis according to $\ce{6 XeF4 + 12 H2O -> 4 Xe + 2 XeO3 + 24 HF + 3 O2}$, calculate (a) the mass of $\ce{XeO3}$ ($M = 179.29\;\mathrm{g\cdot mol^{-1}}$) formed and (b) the total moles of $\ce{O2(g)}$ evolved.`,
          hintTex: String.raw`Use molar ratios $\dfrac{2}{6} = \dfrac{1}{3}$ for $\ce{XeO3}$ and $\dfrac{3}{6} = \dfrac{1}{2}$ for $\ce{O2}$.`,
          solutionTex: String.raw`Moles of $\ce{XeF4}$:
$$n(\ce{XeF4}) = \dfrac{4.146\;\mathrm{g}}{207.29\;\mathrm{g\cdot mol^{-1}}} = 0.02000\;\mathrm{mol}$$
(a) Moles and mass of $\ce{XeO3}$:
$$n(\ce{XeO3}) = \dfrac{2}{6}(0.02000) = 0.006667\;\mathrm{mol}, \qquad m(\ce{XeO3}) = (0.006667)(179.29) = 1.20\;\mathrm{g}$$
(b) Moles of $\ce{O2(g)}$:
$$n(\ce{O2}) = \dfrac{3}{6}(0.02000) = 0.0100\;\mathrm{mol}$$`,
        },
        {
          id: 'chem-22-2-pp3',
          number: '22.2.3',
          title: String.raw`Bond Order and Charge Distribution in the $\mathrm{3c}$-$\mathrm{4e}$ Model of $\ce{XeF2}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Representing linear $\ce{XeF2}$ as an equal resonance hybrid of the two octet-obeying ionic structures $\ce{F-Xe+ F-}$ $\leftrightarrow$ $\ce{F- Xe+-F}$, derive (a) the average formal charge on $\ce{Xe}$ and each $\ce{F}$ atom, and (b) the average $\ce{Xe-F}$ bond order, showing exact agreement with the Rundle-Pimentel $\mathrm{3c}$-$\mathrm{4e}$ molecular orbital model.`,
          hintTex: String.raw`Average the formal charges and bond orders across the two equivalent resonance contributors.`,
          solutionTex: String.raw`Each resonance contributor obeys the octet rule with $8$ valence electrons on every atom:
- In contributor 1 ($\ce{F-Xe+ F-}$): left bond order $= 1$, right bond order $= 0$; charges: $\ce{F_L} = 0$, $\ce{Xe} = +1$, $\ce{F_R} = -1$.
- In contributor 2 ($\ce{F- Xe+-F}$): left bond order $= 0$, right bond order $= 1$; charges: $\ce{F_L} = -1$, $\ce{Xe} = +1$, $\ce{F_R} = 0$.

Averaging equally over both contributors:
$$\mathrm{BO}(\ce{Xe-F}) = \dfrac{1 + 0}{2} = \dfrac{1}{2}, \qquad q(\ce{Xe}) = \dfrac{(+1) + (+1)}{2} = +1, \qquad q(\ce{F}) = \dfrac{0 + (-1)}{2} = -\dfrac{1}{2}$$
This reproduces both the $\mathrm{BO} = \dfrac{1}{2}$ bonding count and the terminal negative charge accumulation in the nonbonding MO $\psi_{nb}$ of the $\mathrm{3c}$-$\mathrm{4e}$ model, explaining why only electronegative $\ce{F}$ (or $\ce{O}$) ligands stabilize hypervalent xenon.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Xenon Hexafluoride Hydrolysis (Non-Redox)',
          formulaTex: String.raw`\ce{XeF6(s) + 3 H2O(l) -> XeO3(aq) + 6 HF(aq)}`,
          conditionNote: String.raw`$\ce{Xe}$ stays $+6$; contrast $\ce{XeF4}$ hydrolysis, which disproportionates to $\ce{Xe(0) + XeO3(+6) + O2}$.`,
        },
        {
          name: 'Rundle-Pimentel 3c-4e Bond Order',
          formulaTex: String.raw`\mathrm{BO} = \dfrac{N_b - N_a}{2 \times (\text{number of bonds})} = \dfrac{2 - 0}{4} = \dfrac{1}{2}`,
          conditionNote: String.raw`Where $N_b$ and $N_a$ are bonding and antibonding electrons in the axial $p_z$ manifold; accounts for linear $\ce{XeF2}$ and square-planar $\ce{XeF4}$ without $5d$ hybridization.`,
        },
      ],
      commonMistakes: [
        String.raw`Calling $\ce{XeF2}$ or $\ce{XeF4}$ polar because of their lone pairs; symmetric placement of $3$ equatorial lone pairs ($\ce{XeF2}$) or $2$ axial lone pairs ($\ce{XeF4}$) cancels all bond dipoles identically ($\mu = 0$).`,
        String.raw`Assuming $\ce{XeF4}$ hydrolyzes cleanly to a $+4$ oxide ($\ce{XeO2}$); $\ce{Xe^{IV}}$ is unstable in water and violently disproportionates into $\ce{Xe(g)}$, $\ce{XeO3}$, and $\ce{O2(g)}$.`,
        String.raw`Claiming $\ce{XeF4}$ requires $sp^3 d^2$ hybridization; modern quantum calculations prove xenon's $5d$ orbitals lie too high in energy, and bonding occurs via two perpendicular $\mathrm{3c}$-$\mathrm{4e}$ $p$-orbital axes.`,
      ],
    },
    {
      id: 'chem-22-3',
      chapterNumber: 22,
      sectionCode: '22.3',
      title: 'Group 17 (Halogens): Periodic Anomalies, Redox Disproportionation, Interhalogens, and Oxoacids',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-2', 'chem-16-3', 'chem-19-1', 'chem-19-3'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: '3D VSEPR & Interhalogen Shapes',
          context: String.raw`Explore T-shaped $\ce{ClF3}$, square-pyramidal $\ce{BrF5}$, and pentagonal-bipyramidal $\ce{IF7}$.`,
        },
        {
          pageId: 'speciation-equilibria',
          label: 'Acid-Base Speciation & Oxoacid pKa',
          context: String.raw`Compare $\ce{HOCl}$ ($\mathrm{p}K_a = 7.53$) speciation across $\mathrm{pH}$ for swimming-pool disinfection and bleach chemistry.`,
        },
      ],
      learningObjectives: [
        String.raw`Resolve the **fluorine anomaly** quantitatively using a Born-Haber thermodynamic cycle: why $\ce{F2}$ has a weaker bond ($159\;\mathrm{kJ\cdot mol^{-1}}$) and lower atomic electron affinity than $\ce{Cl}$, yet is by far the strongest aqueous oxidant ($E^\circ = +2.87\;\mathrm{V}$).`,
        String.raw`Use **Latimer diagrams** to predict halogen disproportionation in cold vs. hot base ($\ce{ClO-}$ vs. $\ce{ClO3-}$) and explain why mixing hypochlorite bleach with acid rapidly comproportionates to toxic $\ce{Cl2(g)}$.`,
        String.raw`Predict geometries, self-ionization chemistry, and acid strengths of **interhalogens** ($\ce{XY_n}$), **polyhalides** ($\ce{I3-}$), and **halogen oxoacids** ($\ce{HOX}$ to $\ce{HXO4}$) via Pauling's rules.`,
      ],
      overviewTex: String.raw`The halogens ($ns^2 np^5$: $\ce{F, Cl, Br, I, At}$) sit one electron shy of a noble-gas shell, making them the most reactive family of nonmetals. Physical states sweep smoothly from pale-yellow gas ($\ce{F2}$) and greenish gas ($\ce{Cl2}$) to dark-red liquid ($\ce{Br2}$) and lustrous violet solid ($\ce{I2}$) as London dispersion grows. While fluorine is locked strictly at $-1$ and $0$, heavier halogens span every odd oxidation state from $-1$ to $+7$ across interhalogens, oxoacids, and industrial oxidants.`,
      lectureBlocks: [
        {
          id: 'chem-22-3-b1',
          heading: String.raw`1. The Fluorine Anomaly and Aqueous Oxidizing Power`,
          bodyTex: String.raw`Two famous periodic anomalies occur at the top of Group 17:
- **Weak $\ce{F-F}$ Bond ($159\;\mathrm{kJ\cdot mol^{-1}}$ vs. $\ce{Cl-Cl}$ $243\;\mathrm{kJ\cdot mol^{-1}}$):** Because $\ce{F}$ atoms are compact ($d_{\ce{F-F}} = 142\;\mathrm{pm}$), the six nonbonding $2p$ lone pairs suffer intense interelectronic repulsion that weakens the $\sigma$ bond sharply.
- **Lower Electron Affinity of $\ce{F}$ ($-328\;\mathrm{kJ\cdot mol^{-1}}$) vs. $\ce{Cl}$ ($-349\;\mathrm{kJ\cdot mol^{-1}}$):** Adding an electron into fluorine's crowded $2p$ subshell incurs extra electron-electron repulsion compared with chlorine's more spacious $3p$ subshell.

Yet in aqueous solution, standard reduction potentials plunge cleanly down Group 17:
$$E^\circ(\ce{F2/F-}) = +2.87\;\mathrm{V} > E^\circ(\ce{Cl2/Cl-}) = +1.36\;\mathrm{V} > E^\circ(\ce{Br2/Br-}) = +1.07\;\mathrm{V} > E^\circ(\ce{I2/I-}) = +0.54\;\mathrm{V}$$
A **thermodynamic cycle** for $\dfrac{1}{2}\ce{X2(g)} + e^- \to \ce{X-(aq)}$ reveals why $\ce{F2}$ dominates by $1.51\;\mathrm{V}$:
$$\Delta_{\mathrm{red}} H^\circ(\ce{X2}) = \dfrac{1}{2} D(\ce{X-X}) + \Delta_{\mathrm{EA}} H^\circ(\ce{X}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{X-})$$
where $D(\ce{X-X})$ is the bond dissociation enthalpy, $\Delta_{\mathrm{EA}} H^\circ(\ce{X})$ is the electron-attachment enthalpy, and $\Delta_{\mathrm{hyd}} H^\circ(\ce{X-})$ is the halide hydration enthalpy. Fluorine is favored decisively by **both** its low bond-cleavage enthalpy ($\dfrac{1}{2}D = +79.5$ vs. $+121.5\;\mathrm{kJ\cdot mol^{-1}}$) and its large hydration enthalpy ($\Delta_{\mathrm{hyd}} H^\circ(\ce{F-}) = -504$ vs. $-363\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{Cl-}$). Consequently, $\ce{F2}$ oxidizes water itself ($\ce{2 F2 + 2 H2O -> 4 HF + O2}$), so elemental $\ce{F2}$ can only be synthesized by **Moissan electrolysis** of anhydrous molten $\ce{KHF2}/\ce{HF}$ ($80\text{ to }100^\circ\mathrm{C}$), whereas $\ce{Cl2}$ displaces $\ce{Br-}$ and $\ce{I-}$ from seawater brines.`,
        },
        {
          id: 'chem-22-3-b2',
          heading: String.raw`2. Latimer Disproportionation, Bleach Chemistry, Interhalogens, and Polyhalides`,
          bodyTex: String.raw`Halogen redox stability depends sharply on $\mathrm{pH}$ and temperature. Comparing the chlorine Latimer steps ($E^\circ$ in $\mathrm{V}$):
- **Acidic ($\mathrm{pH} = 0$):** $\ce{ClO4^-} \xrightarrow{+1.20} \ce{ClO3^-} \xrightarrow{+1.18} \ce{HClO2} \xrightarrow{+1.67} \ce{HOCl} \xrightarrow{+1.63} \ce{Cl2} \xrightarrow{+1.36} \ce{Cl-}$. Because $E^\circ_{\mathrm{right}} = 1.36\;\mathrm{V} < E^\circ_{\mathrm{left}} = 1.63\;\mathrm{V}$, $\ce{Cl2}$ does **not** disproportionate completely in strong acid; instead, acidifying hypochlorite + chloride **comproportionates** violently back to toxic $\ce{Cl2(g)}$:
$$\ce{ClO-(aq) + Cl-(aq) + 2 H+(aq) -> Cl2(g) + H2O(l)}, \qquad E^\circ = +0.27\;\mathrm{V}$$
- **Basic ($\mathrm{pH} = 14$):** $\ce{ClO4^-} \xrightarrow{+0.37} \ce{ClO3^-} \xrightarrow{+0.30} \ce{ClO2^-} \xrightarrow{+0.68} \ce{ClO^-} \xrightarrow{+0.42} \ce{Cl2} \xrightarrow{+1.36} \ce{Cl-}$. Now $E^\circ_{\mathrm{right}} = 1.36\;\mathrm{V} > E^\circ_{\mathrm{left}} = 0.42\;\mathrm{V}$, driving rapid disproportionation:
  - **Cold $\ce{NaOH}$ ($25^\circ\mathrm{C}$, kinetic product = household bleach):** $\ce{Cl2(g) + 2 OH-(aq) -> Cl-(aq) + ClO-(aq) + H2O(l)}$ ($E^\circ_{\mathrm{disp}} = +0.94\;\mathrm{V}$).
  - **Hot $\ce{NaOH}$ ($70^\circ\mathrm{C}$, thermodynamic product = chlorate):** $\ce{3 Cl2(g) + 6 OH-(aq) -> 5 Cl-(aq) + ClO3-(aq) + 3 H2O(l)}$ (hypochlorite itself disproportionates thermally: $\ce{3 ClO- -> 2 Cl- + ClO3-}$).

**Interhalogens ($\ce{XY}_n$, $n = 1, 3, 5, 7$) and Polyhalides:** Always placing the larger, less electronegative halogen $\ce{X}$ at the center gives hypervalent compounds more reactive than $\ce{X2}$ (except $\ce{F2}$) because polar $\ce{X-Y}$ bonds are weaker than $\ce{X-X}$:
- $\ce{XY}$ ($\ce{ClF, BrCl, ICl}$): Linear; $\ce{ICl}$ adds stereoselectively across alkenes ($\ce{I^{\delta+}-Cl^{\delta-}}$).
- $\ce{XY3}$ ($\ce{ClF3, BrF3}$): $\mathrm{AX_3E_2}$ **T-shaped**; liquid $\ce{BrF3}$ self-ionizes ($\ce{2 BrF3 <=> [BrF2]+ + [BrF4]-}$) as a nonaqueous fluorinating solvent.
- $\ce{XY5}$ ($\ce{BrF5, IF5}$): $\mathrm{AX_5E}$ **square pyramidal**.
- $\ce{XY7}$ ($\ce{IF7}$ only, requiring large $\ce{I}$ + small $\ce{F}$): $\mathrm{AX_7}$ **pentagonal bipyramidal**.
- **Triiodide ($\ce{I3-}$):** Dissolving insoluble $\ce{I2}$ in aqueous $\ce{KI}$ forms linear ($\mathrm{AX_2E_3}$, $\mathrm{3c}$-$\mathrm{4e}$) brown $\ce{I3-}$, which intercalates inside amylose starch helices to give the intense blue-black iodometric indicator.`,
        },
        {
          id: 'chem-22-3-b3',
          heading: String.raw`3. Halogen Oxoacids, Pauling's Acidity Rules, and Kinetic vs. Thermodynamic Reactivity`,
          bodyTex: String.raw`Chlorine forms the complete four-member oxoacid series ($\ce{HOCl}$, $\ce{HClO2}$, $\ce{HClO3}$, $\ce{HClO4}$). Writing an oxoacid as $\ce{XO}_p(\ce{OH})_q$ (where $p$ is the number of terminal non-hydroxyl oxo groups $\ce{=O}$ and $q$ is the number of $\ce{-OH}$ groups), **Pauling's first empirical rule** predicts its first acid dissociation constant:
$$\mathrm{p}K_{a1} \approx 8 - 5p$$
- **$\ce{HOCl}$ ($p = 0$, $\ce{Cl(+1)}$):** $\mathrm{p}K_a = 7.53$ (very weak acid; active disinfectant in chlorinated pools).
- **$\ce{HClO2}$ ($p = 1$, $\ce{Cl(+3)}$):** $\mathrm{p}K_a = 1.96$ (moderately weak acid).
- **$\ce{HClO3}$ ($p = 2$, $\ce{Cl(+5)}$):** $\mathrm{p}K_a \approx -1$ (strong acid).
- **$\ce{HClO4}$ ($p = 3$, $\ce{Cl(+7)}$):** $\mathrm{p}K_a \approx -10$ (one of the strongest known Brønsted acids; $\ce{ClO4-}$ is a symmetrical tetrahedral weakly coordinating anion with negative charge delocalized over four equivalent oxygens).

Across identical oxidation states ($\ce{HOCl > HOBr > HOI}$), acidity tracks halogen electronegativity ($\mathrm{p}K_a = 7.53, 8.65, 10.64$). Crucially, **oxidizing speed in cold dilute water runs OPPOSITE to oxidation state**: although $\ce{ClO4-}$ has a high thermodynamic reduction potential ($+1.39\;\mathrm{V}$ to $\ce{Cl-}$), its symmetric, saturated tetrahedral shell imposes a steep kinetic activation barrier, making cold dilute $\ce{HClO4}$ a sluggish oxidant whereas $\ce{HOCl}$ oxidizes organic matter almost instantaneously (hot concentrated $\ce{HClO4}$, however, is explosively oxidizing).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-3-ex1',
          number: '22.3.1',
          title: String.raw`Thermodynamic Cycle Explaining Why $\ce{F2}$ Out-Oxidizes $\ce{Cl2}$`,
          promptTex: String.raw`Using bond enthalpies $D(\ce{F-F}) = 159\;\mathrm{kJ\cdot mol^{-1}}$ and $D(\ce{Cl-Cl}) = 243\;\mathrm{kJ\cdot mol^{-1}}$, electron-attachment enthalpies $\Delta_{\mathrm{EA}} H^\circ(\ce{F}) = -328\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{EA}} H^\circ(\ce{Cl}) = -349\;\mathrm{kJ\cdot mol^{-1}}$, and hydration enthalpies $\Delta_{\mathrm{hyd}} H^\circ(\ce{F-}) = -504\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{hyd}} H^\circ(\ce{Cl-}) = -363\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_{\mathrm{red}} H^\circ$ for $\dfrac{1}{2}\ce{X2(g)} + e^- \to \ce{X-(aq)}$ for both $\ce{F2}$ and $\ce{Cl2}$ and identify the dominant term.`,
          stepsNote: String.raw`Combine $\dfrac{1}{2}D(\ce{X-X}) + \Delta_{\mathrm{EA}} H^\circ(\ce{X}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{X-})$ for each halogen.`,
          solutionTex: String.raw`For **fluorine**:
$$\Delta_{\mathrm{red}} H^\circ(\ce{F2}) = \dfrac{159}{2} + (-328) + (-504) = 79.5 - 328 - 504 = -752.5\;\mathrm{kJ\cdot mol^{-1}}$$
For **chlorine**:
$$\Delta_{\mathrm{red}} H^\circ(\ce{Cl2}) = \dfrac{243}{2} + (-349) + (-363) = 121.5 - 349 - 363 = -590.5\;\mathrm{kJ\cdot mol^{-1}}$$
Net advantage of fluorine:
$$\Delta_{\mathrm{red}} H^\circ(\ce{F2}) - \Delta_{\mathrm{red}} H^\circ(\ce{Cl2}) = -752.5 - (-590.5) = -162.0\;\mathrm{kJ\cdot mol^{-1}}$$
Although chlorine has a $21\;\mathrm{kJ\cdot mol^{-1}}$ more exothermic electron affinity, fluorine's far larger hydration enthalpy ($-141\;\mathrm{kJ\cdot mol^{-1}}$ advantage) plus its lower bond-dissociation cost ($-42\;\mathrm{kJ\cdot mol^{-1}}$ advantage) completely overwhelm that deficit.`,
        },
        {
          id: 'chem-22-3-ex2',
          number: '22.3.2',
          title: String.raw`Chlorine Disproportionation in Base vs. Comproportionation in Acid`,
          promptTex: String.raw`Given $E^\circ(\ce{Cl2/Cl-}) = +1.36\;\mathrm{V}$, $E^\circ(\ce{ClO-/Cl2}) = +0.42\;\mathrm{V}$ ($\mathrm{pH} = 14$), and $E^\circ(\ce{HOCl/Cl2}) = +1.63\;\mathrm{V}$ ($\mathrm{pH} = 0$), compute $E^\circ_{\mathrm{disp}}$ and $\Delta_{\mathrm{r}} G^\circ$ (per mole of $\ce{Cl2}$ reacting, $n = 1$) for chlorine disproportionation in basic vs. strongly acidic water, and explain the household bleach + acid safety hazard.`,
          stepsNote: String.raw`For $\ce{Cl2 + 2 OH- -> Cl- + ClO- + H2O}$, $1\;\mathrm{mol}\;e^-$ transfers per $\mathrm{mol}\;\ce{Cl2}$ ($n = 1$), and $E^\circ_{\mathrm{disp}} = E^\circ_{\mathrm{cathode}} - E^\circ_{\mathrm{anode}}$.`,
          solutionTex: String.raw`- **In basic solution ($\mathrm{pH} = 14$):** $\ce{Cl2(g) + 2 OH-(aq) -> Cl-(aq) + ClO-(aq) + H2O(l)}$ ($n = 1$):
$$E^\circ_{\mathrm{disp}} = E^\circ(\ce{Cl2/Cl-}) - E^\circ(\ce{ClO-/Cl2}) = 1.36 - 0.42 = +0.94\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{disp}} = -(1)(96{,}485\;\mathrm{C\cdot mol^{-1}})(0.94\;\mathrm{V}) = -90.7\;\mathrm{kJ\cdot mol^{-1}} < 0$$
Disproportionation is strongly spontaneous, which is how liquid bleach ($\ce{NaClO + NaCl}$) is manufactured.

- **In strong acid ($\mathrm{pH} = 0$):** $\ce{Cl2(g) + H2O(l) -> Cl-(aq) + HOCl(aq) + H+(aq)}$ ($n = 1$):
$$E^\circ_{\mathrm{disp}} = 1.36 - 1.63 = -0.27\;\mathrm{V}, \qquad \Delta_{\mathrm{r}} G^\circ = -(1)(96{,}485)(-0.27) = +26.1\;\mathrm{kJ\cdot mol^{-1}} > 0$$
Reversing the reaction gives $E^\circ_{\mathrm{comp}} = +0.27\;\mathrm{V}$ ($\Delta_{\mathrm{r}} G^\circ = -26.1\;\mathrm{kJ\cdot mol^{-1}}$), so adding acid cleaners ($\ce{HCl}$, vinegar) to bleach ($\ce{ClO- + Cl-}$) immediately drives rapid evolution of toxic $\ce{Cl2(g)}$.`,
        },
        {
          id: 'chem-22-3-ex3',
          number: '22.3.3',
          title: String.raw`Interhalogen VSEPR, $\ce{BrF3}$ Solvent-System Chemistry, and Pauling $\mathrm{p}K_a$`,
          promptTex: String.raw`(a) Predict the VSEPR molecular geometry of $\ce{ClF3}$, $\ce{ICl4-}$, and $\ce{IF7}$. (b) Write the balanced solvent-system acid-base reactions of liquid $\ce{BrF3}$ with $\ce{KF}$ and with $\ce{SbF5}$, and then the neutralization between the two resulting solutions. (c) Use Pauling's rule to estimate $\mathrm{p}K_{a1}$ for periodic acid $\ce{H5IO6}$ (structurally $\ce{IO(OH)5}$) vs. perchloric acid $\ce{HClO4}$ ($\ce{ClO3(OH)}$).`,
          stepsNote: String.raw`In liquid $\ce{BrF3}$, species generating $\ce{[BrF2]+}$ are acids and species generating $\ce{[BrF4]-}$ are bases; in Pauling's rule, count only non-hydroxyl $\ce{=O}$ oxygens ($p$).`,
          solutionTex: String.raw`(a) Interhalogen shapes:
- **$\ce{ClF3}$ ($\mathrm{AX_3E_2}$):** $2$ equatorial lone pairs $\implies$ **T-shaped** ($\angle \ce{F_{ax}-Cl-F_{eq}} = 87.5^\circ$).
- **$\ce{ICl4-}$ ($\mathrm{AX_4E_2}$):** $2$ axial lone pairs $\implies$ **square planar**.
- **$\ce{IF7}$ ($\mathrm{AX_7}$):** $7$ bonding pairs, $0$ lone pairs $\implies$ **pentagonal bipyramidal**.

(b) In self-ionizing $\ce{2 BrF3 <=> [BrF2]+ + [BrF4]-}$:
- **Base ($\ce{F-}$ donor):** $\ce{KF + BrF3 -> K+[BrF4]-}$.
- **Acid ($\ce{F-}$ acceptor):** $\ce{SbF5 + BrF3 -> [BrF2]+[SbF6]-}$.
- **Neutralization:** $\ce{K+[BrF4]- + [BrF2]+[SbF6]- -> KSbF6 + 2 BrF3}$ (forming salt + solvent).

(c) Pauling's rule ($\mathrm{p}K_{a1} \approx 8 - 5p$):
- **$\ce{H5IO6} = \ce{IO(OH)5}$ ($p = 1$):** $\mathrm{p}K_{a1} \approx 8 - 5(1) = 3$ (experimental $\mathrm{p}K_{a1} = 1.6$, a weak acid because large $\ce{I^{VII}}$ expands to $6$-coordination, leaving only one terminal $\ce{=O}$ group).
- **$\ce{HClO4} = \ce{ClO3(OH)}$ ($p = 3$):** $\mathrm{p}K_{a1} \approx 8 - 5(3) = -7$ (exceptionally strong acid, experimental $\approx -10$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-3-pp1',
          number: '22.3.1',
          title: String.raw`Halogen Displacement and Disproportionation Equations`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write balanced net ionic equations for: (a) bubbling $\ce{Cl2(g)}$ through aqueous $\ce{NaBr}$, (b) passing $\ce{Cl2(g)}$ into hot concentrated $\ce{NaOH}$, and (c) bubbling $\ce{F2(g)}$ into water.`,
          hintTex: String.raw`Remember that hot base yields $\ce{ClO3-}$, and $\ce{F2}$ oxidizes water rather than disproportionating.`,
          solutionTex: String.raw`- (a) $\ce{Cl2(g) + 2 Br-(aq) -> 2 Cl-(aq) + Br2(aq)}$
- (b) $\ce{3 Cl2(g) + 6 OH-(aq) ->[\Delta] 5 Cl-(aq) + ClO3-(aq) + 3 H2O(l)}$
- (c) $\ce{2 F2(g) + 2 H2O(l) -> 4 HF(aq) + O2(g)}$`,
        },
        {
          id: 'chem-22-3-pp2',
          number: '22.3.2',
          title: String.raw`Latimer Potential for Hot Alkaline Chlorate Formation`,
          difficulty: 'Standard',
          promptTex: String.raw`In basic solution, $E^\circ(\ce{ClO3-/ClO-}) = +0.50\;\mathrm{V}$ ($4\;e^-$), $E^\circ(\ce{ClO-/Cl2}) = +0.42\;\mathrm{V}$ ($1\;e^-$ per $\ce{Cl}$), and $E^\circ(\ce{Cl2/Cl-}) = +1.36\;\mathrm{V}$. Compute the skip potential $E^\circ(\ce{ClO3-/Cl2})$ and verify that $\ce{3 Cl2 + 6 OH- -> 5 Cl- + ClO3- + 3 H2O}$ is thermodynamically spontaneous.`,
          hintTex: String.raw`Use weighted electron averaging: $E^\circ_{\mathrm{skip}} = \dfrac{n_1 E^\circ_1 + n_2 E^\circ_2}{n_1 + n_2}$.`,
          solutionTex: String.raw`Combining the $4\;e^-$ ($\ce{Cl(+5) -> Cl(+1)}$) and $1\;e^-$ ($\ce{Cl(+1) -> Cl(0)}$) steps:
$$E^\circ(\ce{ClO3-/Cl2}) = \dfrac{4(0.50\;\mathrm{V}) + 1(0.42\;\mathrm{V})}{4 + 1} = \dfrac{2.42}{5} = +0.484\;\mathrm{V}$$
For disproportionation of $\ce{Cl2}$ into $\ce{Cl-}$ and $\ce{ClO3-}$:
$$E^\circ_{\mathrm{disp}} = E^\circ(\ce{Cl2/Cl-}) - E^\circ(\ce{ClO3-/Cl2}) = 1.36 - 0.484 = +0.876\;\mathrm{V} > 0$$
Hence formation of chlorate in basic medium is strongly spontaneous thermodynamically (and accelerated kinetically upon heating to $70^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-22-3-pp3',
          number: '22.3.3',
          title: String.raw`Thermodynamic Stability of $\ce{ClF7}$ vs. $\ce{IF7}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using steric packing (radius ratio) and central-atom ionization energy arguments, explain why iodine forms heptavalent $\ce{IF7}$ and $\ce{H5IO6}$, whereas chlorine stops at $\ce{ClF5}$ and tetrahedral $\ce{HClO4}$ despite chlorine having higher electronegativity.`,
          hintTex: String.raw`Compare covalent radii ($r_{\ce{Cl}} = 99\;\mathrm{pm}$, $r_{\ce{I}} = 133\;\mathrm{pm}$, $r_{\ce{F}} = 64\;\mathrm{pm}$) and the sum of the first seven ionization energies.`,
          solutionTex: String.raw`1. **Steric crowding around the central atom:** Packing seven $\ce{F}$ atoms ($r_{\ce{F}} = 64\;\mathrm{pm}$) or six $\ce{O}$ atoms around a central atom requires a large surface area. Iodine ($r_{\ce{I}} = 133\;\mathrm{pm}$, $\dfrac{r_{\ce{I}}}{r_{\ce{F}}} = 2.08$) accommodates $7$ fluorines in pentagonal-bipyramidal $\ce{IF7}$ and $6$ oxygens in octahedral $\ce{H5IO6}$ with manageable ligand-ligand repulsion. Chlorine ($r_{\ce{Cl}} = 99\;\mathrm{pm}$, $\dfrac{r_{\ce{Cl}}}{r_{\ce{F}}} = 1.55$) suffers severe $\ce{F\cdots F}$ repulsion beyond $5$ ligands ($\ce{ClF5}$) and prefers $4$-coordinate tetrahedral $\ce{HClO4}$.
2. **Electronic promotion cost:** Chlorine's tighter $3s/3p$ valence shell has a substantially higher cumulative ionization energy to reach $+7$ with purely single $\mathrm{3c}$-$\mathrm{4e}$ $\ce{X-F}$ bonds than iodine's diffuse $5s/5p$ shell, whereas $\ce{HClO4}$ stabilizes $\ce{Cl(+7)}$ through strong, compact $p_\pi$-$d_\pi$/electrostatic $\ce{Cl-O}$ multiple bonding with only four ligands.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Halogen Aqueous Reduction Enthalpy Cycle',
          formulaTex: String.raw`\Delta_{\mathrm{red}} H^\circ(\ce{X2}) = \dfrac{1}{2} D(\ce{X-X}) + \Delta_{\mathrm{EA}} H^\circ(\ce{X}) + \Delta_{\mathrm{hyd}} H^\circ(\ce{X-})`,
          conditionNote: String.raw`Where $D(\ce{X-X})$ is bond enthalpy, $\Delta_{\mathrm{EA}} H^\circ(\ce{X})$ is electron-attachment enthalpy, and $\Delta_{\mathrm{hyd}} H^\circ(\ce{X-})$ is halide hydration enthalpy; explains why $\ce{F2}$ out-oxidizes $\ce{Cl2}$.`,
        },
        {
          name: 'Bleach Disproportionation vs. Acid Hazard',
          formulaTex: String.raw`\ce{Cl2 + 2 OH- -> Cl- + ClO- + H2O}\;(\text{cold base}), \qquad \ce{ClO- + Cl- + 2 H+ -> Cl2(g) + H2O}\;(\text{acid hazard})`,
          conditionNote: String.raw`Hot base ($70^\circ\mathrm{C}$) drives further disproportionation to chlorate ($\ce{ClO3-}$).`,
        },
        {
          name: 'Pauling First Rule for Oxoacid Strength',
          formulaTex: String.raw`\mathrm{p}K_{a1} \approx 8 - 5p \qquad \text{for }\ce{XO}_p(\ce{OH})_q`,
          conditionNote: String.raw`Where $p$ is the number of terminal non-hydroxyl oxo ($\ce{=O}$) groups and $q$ is the number of $\ce{-OH}$ groups.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming fluorine has the highest electron affinity in the periodic table; chlorine actually has a more exothermic electron affinity ($-349$ vs. $-328\;\mathrm{kJ\cdot mol^{-1}}$), yet $\ce{F2}$ is the stronger aqueous oxidant because of its weak $\ce{F-F}$ bond and large $\ce{F-}$ hydration enthalpy.`,
        String.raw`Equating high oxidation state with fast oxidizing rate; cold dilute $\ce{HClO4}$ ($\ce{Cl(+7)}$) is kinetically sluggish due to its symmetrical tetrahedral barrier, whereas $\ce{HOCl}$ ($\ce{Cl(+1)}$) reacts rapidly.`,
        String.raw`Putting the smaller halogen at the center of an interhalogen; in $\ce{XY}_n$, the larger, less electronegative halogen is always the central atom ($\ce{ClF3}$, $\ce{BrF5}$, $\ce{IF7}$).`,
      ],
    },
    {
      id: 'chem-22-4',
      chapterNumber: 22,
      sectionCode: '22.4',
      title: 'Group 16 Part I (Oxygen): Dioxygen Magnetism, Ozone Photochemistry, Hydrogen Peroxide, and Oxide Classes',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-11-3', 'chem-11-4', 'chem-14-4', 'chem-19-1', 'chem-19-2'],
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'MO Energy Diagrams (Paramagnetic O2)',
          context: String.raw`Verify why ground-state $\ce{O2}$ ($\pi_{2p}^{*2}$) is a triplet diradical with bond order $2$, unlike diamagnetic $\ce{N2}$.`,
        },
        {
          pageId: 'periodic-table',
          label: 'Periodic Trends & Oxide Acidity',
          context: String.raw`Track how binary oxides shift from basic ionic (left) through amphoteric (metalloid diagonal) to acidic covalent (right).`,
        },
      ],
      learningObjectives: [
        String.raw`Contrast the electronic structure and reactivity of **triplet dioxygen ($\ce{^3\Sigma_g^- O2}$)**, **singlet oxygen ($\ce{^1\Delta_g O2}$)**, and bent **ozone ($\ce{O3}$)**, and quantify stratospheric UV shielding in the **Chapman cycle** and catalytic $\ce{Cl\cdot}/\ce{NO\cdot}$ depletion.`,
        String.raw`Analyze the gauche structure, **Latimer redox versatility** (both strong oxidant and reductant), catalytic disproportionation, and industrial anthraquinone manufacture of **hydrogen peroxide ($\ce{H2O2}$)**.`,
        String.raw`Classify binary oxides systematically into **basic**, **acidic**, **amphoteric**, **neutral**, **peroxide ($\ce{O2^{2-}}$)**, **superoxide ($\ce{O2-}$)**, and **mixed-valence** categories, predicting their hydrolysis behavior.`,
      ],
      overviewTex: String.raw`Oxygen ($2s^2 2p^4$) makes up $46\%$ of Earth's crust by mass, $21\%$ of dry air by volume, and $89\%$ of ocean mass. Second only to fluorine in electronegativity ($3.44$), oxygen forms strong $2p_\pi$-$2p_\pi$ bonds that lock elemental oxygen into paramagnetic diatomic $\ce{O2}$ and bent triatomic ozone ($\ce{O3}$). Across the periodic table, oxygen's compounds span Earth's protective UV shield, versatile peroxide chemistry, and the acid-base taxonomy of all metal and nonmetal oxides.`,
      lectureBlocks: [
        {
          id: 'chem-22-4-b1',
          heading: String.raw`1. Dioxygen Magnetism, Ozone Bonding, and Stratospheric Photochemistry`,
          bodyTex: String.raw`**Dioxygen ($\ce{O2}$):** MO theory places the last two electrons into degenerate antibonding $\pi^*_{2p}$ orbitals with parallel spins ($\text{bond order } 2$, $d_{\ce{O=O}} = 120.7\;\mathrm{pm}$, $D_0 = 498\;\mathrm{kJ\cdot mol^{-1}}$), producing a **paramagnetic triplet ground state ($\ce{^3\Sigma_g^-}$)**. Spin conservation makes $\ce{^3O2}$ kinetically sluggish toward closed-shell singlet organic molecules at room temperature (preventing spontaneous combustion of life), whereas photosensitized excitation by $+94.3\;\mathrm{kJ\cdot mol^{-1}}$ creates reactive diamagnetic **singlet oxygen ($\ce{^1\Delta_g}$)**.

**Ozone ($\ce{O3}$):** A pale-blue, diamagnetic, bent molecule ($\angle \ce{O-O-O} = 116.8^\circ$, equal bond lengths $127.8\;\mathrm{pm}$, $\text{bond order } 1.5$ from two resonance structures $\ce{O=O+-O-} \leftrightarrow \ce{-O-O+=O}$). Ozone is strongly endothermic ($\Delta_f G^\circ = +163.2\;\mathrm{kJ\cdot mol^{-1}}$) and a potent oxidant ($E^\circ(\ce{O3/O2}) = +2.076\;\mathrm{V}$ in acid) used for drinking-water disinfection without chlorinated byproducts.

**Stratospheric Chapman Cycle and Catalytic Depletion:** In the stratosphere ($15\text{ to }35\;\mathrm{km}$), high-energy UV-C ($\lambda < 240\;\mathrm{nm}$) splits $\ce{O2}$ to create $\ce{O3}$, while $\ce{O3}$ absorbs lethal UV-B ($240\text{ to }310\;\mathrm{nm}$, Hartley band) and regenerates heat:
$$\ce{O2 + }h\nu\;(\lambda < 240\;\mathrm{nm}) \longrightarrow \ce{2 O\cdot}, \qquad \ce{O\cdot + O2 + M -> O3 + M^*}$$
$$\ce{O3 + }h\nu\;(\lambda < 310\;\mathrm{nm}) \longrightarrow \ce{O2(^1\Delta_g) + O(^1D)}$$
Free-radical catalysts $\ce{X\cdot}$ (notably $\ce{Cl\cdot}$ photolyzed from chlorofluorocarbons $\mathrm{CFCs}$ and $\ce{NO\cdot}$ from stratospheric $\ce{N2O}$) bypass the slow natural termination step ($\ce{O\cdot + O3 -> 2 O2}$) via a two-step catalytic loop where a single $\ce{Cl\cdot}$ destroys up to $10^5$ ozone molecules:
$$\ce{Cl\cdot + O3 -> ClO\cdot + O2}, \qquad \ce{ClO\cdot + O\cdot -> Cl\cdot + O2} \qquad (\text{Net: }\ce{O3 + O\cdot -> 2 O2})$$`,
        },
        {
          id: 'chem-22-4-b2',
          heading: String.raw`2. Hydrogen Peroxide ($\ce{H2O2}$): Structure, Redox Versatility, and Catalysis`,
          bodyTex: String.raw`Hydrogen peroxide ($\ce{H-O-O-H}$, oxygen oxidation state $-1$) adopts an open-book **gauche** nonplanar geometry (dihedral angle $111.5^\circ$ in gas, $90.2^\circ$ in solid; $d_{\ce{O-O}} = 147.5\;\mathrm{pm}$) to minimize repulsion between adjacent oxygen lone pairs. Extensive hydrogen bonding makes pure $\ce{H2O2}$ a dense, viscous liquid ($\mathrm{bp} = 150.2^\circ\mathrm{C}$, $\rho = 1.45\;\mathrm{g\cdot cm^{-3}}$) and a slightly stronger weak acid than water ($\mathrm{p}K_a = 11.65$).

**Redox Versatility (Acidic Latimer Diagram):**
$$\ce{O2} \xrightarrow{+0.695\;\mathrm{V}} \ce{H2O2} \xrightarrow{+1.776\;\mathrm{V}} \ce{H2O}$$
Because $E^\circ_{\mathrm{right}} = +1.776\;\mathrm{V} > E^\circ_{\mathrm{left}} = +0.695\;\mathrm{V}$, $\ce{H2O2}$ sits **thermodynamically unstable toward disproportionation**:
$$\ce{2 H2O2(aq) -> 2 H2O(l) + O2(g)}, \qquad E^\circ = +1.081\;\mathrm{V}, \quad \Delta_{\mathrm{r}} G^\circ = -208.6\;\mathrm{kJ\cdot mol^{-1}}$$
Pure solutions survive only because uncatalyzed disproportionation is kinetically slow; trace $\ce{MnO2}$, $\ce{Fe^{2+}}/\ce{Fe^{3+}}$, $\ce{I-}$, or the enzyme **catalase** triggers violent foaming. Positioned midway between $\ce{H2O}$ and $\ce{O2}$, $\ce{H2O2}$ serves as a **strong oxidant** toward $\ce{I-}$ or $\ce{Fe^{2+}}$ (and oxidizes $\ce{Cr^{3+}}$ to $\ce{CrO4^{2-}}$ in base), yet acts as a **reductant** toward even stronger oxidants like acidic permanganate ($\ce{2 MnO4- + 5 H2O2 + 6 H+ -> 2 Mn^{2+} + 5 O2 + 8 H2O}$). Industrially, $> 95\%$ of $\ce{H2O2}$ is manufactured via the **anthraquinone auto-oxidation cycle** (hydrogenating $2$-ethylanthraquinone over $\ce{Pd}$, then oxidizing the hydroquinone with air to regenerate the quinone + $\ce{H2O2}$).`,
        },
        {
          id: 'chem-22-4-b3',
          heading: String.raw`3. Systematic Periodic Classification of Binary Oxides`,
          bodyTex: String.raw`Binary oxides display one of the sharpest periodic structure-property trends in inorganic chemistry, governed by the **charge density** and **electronegativity** of the partner element $\ce{E}$:

$$\begin{array}{llll}
\hline
\textbf{Oxide Class} & \textbf{Typical Elements} & \textbf{Examples} & \textbf{Acid-Base / Water Behavior} \\
\hline
\text{Basic (Ionic)} & \text{Groups 1, 2; low-ox. }d\text{-metals} & \ce{Na2O, CaO, FeO, CrO} & \text{Yield }\ce{OH-}\text{ in water; dissolve in acids} \\
\text{Amphoteric} & \text{Metalloid border; mid-ox. metals} & \ce{BeO, Al2O3, ZnO, SnO, Cr2O3} & \text{Dissolve in both strong acids and strong bases} \\
\text{Acidic (Covalent)} & \text{Nonmetals; high-ox. }d\text{-metals} & \ce{CO2, SO3, P4O10, CrO3, Mn2O7} & \text{Form oxoacids in water; dissolve in bases} \\
\text{Neutral} & \text{Low-ox. nonmetals} & \ce{CO, NO, N2O} & \text{Neither acidic nor basic in water} \\
\text{Peroxides / Superoxides} & \text{Heavy Group 1/2} & \ce{Na2O2, BaO2, KO2} & \text{Contain }\ce{O2^{2-}}\text{ or }\ce{O2-}\text{; release }\ce{H2O2}\text{ / }\ce{O2} \\
\hline
\end{array}$$

Notice the **oxidation-state rule for a single transition metal**: increasing the metal oxidation state pulls electron density more strongly from oxygen, converting a basic oxide into an amphoteric oxide and finally into a strongly acidic covalent oxide:
$$\underbrace{\ce{CrO}\;(+2)}_{\text{basic}} \longrightarrow \underbrace{\ce{Cr2O3}\;(+3)}_{\text{amphoteric}} \longrightarrow \underbrace{\ce{CrO3}\;(+6)}_{\text{acidic}\;(\ce{H2CrO4})}$$
Similarly, manganese shifts from basic $\ce{MnO}$ ($+2$) through amphoteric $\ce{MnO2}$ ($+4$) to violently acidic dark-green oil $\ce{Mn2O7}$ ($+7$, anhydride of permanganic acid $\ce{HMnO4}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-4-ex1',
          number: '22.4.1',
          title: String.raw`Photodissociation Threshold Wavelengths of $\ce{O2}$ and $\ce{O3}$ in the Stratosphere`,
          promptTex: String.raw`The bond dissociation energy of $\ce{O2}$ to ground-state atoms is $D_0(\ce{O2}) = 498\;\mathrm{kJ\cdot mol^{-1}}$, while the Hartley-band photolysis $\ce{O3 -> O2(^1\Delta_g) + O(^1D)}$ requires $386\;\mathrm{kJ\cdot mol^{-1}}$ (and ground-state dissociation $\ce{O3 -> O2(^3\Sigma_g^-) + O(^3P)}$ requires $107\;\mathrm{kJ\cdot mol^{-1}}$). Compute the maximum photon wavelength $\lambda_{\max}$ (in $\mathrm{nm}$) capable of driving each process, explaining how $\ce{O2}$ and $\ce{O3}$ cooperate to shield Earth's biosphere.`,
          stepsNote: String.raw`Convert molar energy $E_m$ into single-photon energy $\dfrac{E_m}{N_A} = \dfrac{h c}{\lambda_{\max}}$, so $\lambda_{\max} = \dfrac{N_A h c}{E_m}$.`,
          solutionTex: String.raw`Using $N_A h c = (6.022 \times 10^{23})(6.626 \times 10^{-34})(2.998 \times 10^8) = 0.11963\;\mathrm{J\cdot m\cdot mol^{-1}}$:
- **$\ce{O2}$ photolysis ($E_m = 4.98 \times 10^5\;\mathrm{J\cdot mol^{-1}}$):**
$$\lambda_{\max}(\ce{O2}) = \dfrac{0.11963\;\mathrm{J\cdot m\cdot mol^{-1}}}{4.98 \times 10^5\;\mathrm{J\cdot mol^{-1}}} = 2.402 \times 10^{-7}\;\mathrm{m} = 240.2\;\mathrm{nm}$$
- **$\ce{O3}$ Hartley-band UV-B absorption ($E_m = 3.86 \times 10^5\;\mathrm{J\cdot mol^{-1}}$):**
$$\lambda_{\max}(\ce{O3},\;\text{Hartley}) = \dfrac{0.11963}{3.86 \times 10^5} = 3.10 \times 10^{-7}\;\mathrm{m} = 310\;\mathrm{nm}$$
- **$\ce{O3}$ ground-state threshold ($E_m = 1.07 \times 10^5\;\mathrm{J\cdot mol^{-1}}$):**
$$\lambda_{\max}(\ce{O3},\;\text{ground}) = \dfrac{0.11963}{1.07 \times 10^5} = 1118\;\mathrm{nm}\;\;(\text{weak Chappuis/NIR absorption})$$
Stratospheric $\ce{O2}$ filters all UV-C below $240\;\mathrm{nm}$, while $\ce{O3}$ closes the critical $240\text{ to }310\;\mathrm{nm}$ UV-B window that directly damages DNA.`,
        },
        {
          id: 'chem-22-4-ex2',
          number: '22.4.2',
          title: String.raw`$\ce{H2O2}$ Disproportionation Thermodynamics and Permanganate Redox Assay`,
          promptTex: String.raw`(a) From $E^\circ(\ce{H2O2/H2O}) = +1.776\;\mathrm{V}$ and $E^\circ(\ce{O2/H2O2}) = +0.695\;\mathrm{V}$, calculate $E^\circ_{\mathrm{disp}}$ and $\Delta_{\mathrm{r}} G^\circ$ for $\ce{2 H2O2(aq) -> 2 H2O(l) + O2(g)}$. (b) A $25.00\;\mathrm{mL}$ sample of diluted $\ce{H2O2}$ in acidic solution requires $24.00\;\mathrm{mL}$ of $0.0200\;\mathrm{mol\cdot L^{-1}}\;\ce{KMnO4}$ to reach a persistent pale-pink endpoint. Calculate the molarity of the $\ce{H2O2}$ sample.`,
          stepsNote: String.raw`In part (a), $n = 2$ moles of electrons transfer; in part (b), balance $\ce{MnO4-}$ ($5\;e^-$) against $\ce{H2O2}$ ($2\;e^-$).`,
          solutionTex: String.raw`(a) Disproportionation cell potential and Gibbs energy ($n = 2$):
$$E^\circ_{\mathrm{disp}} = E^\circ(\ce{H2O2/H2O}) - E^\circ(\ce{O2/H2O2}) = 1.776 - 0.695 = +1.081\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -n F E^\circ_{\mathrm{disp}} = -(2)(96{,}485\;\mathrm{C\cdot mol^{-1}})(1.081\;\mathrm{V}) = -208.6\;\mathrm{kJ\cdot mol^{-1}}$$
(b) Balanced redox titration equation ($\ce{H2O2}$ acting as a reductant):
$$\ce{2 MnO4-(aq) + 5 H2O2(aq) + 6 H+(aq) -> 2 Mn^{2+}(aq) + 5 O2(g) + 8 H2O(l)}$$
Moles of $\ce{MnO4-}$ and $\ce{H2O2}$:
$$n(\ce{MnO4-}) = (0.02400\;\mathrm{L})(0.0200\;\mathrm{mol\cdot L^{-1}}) = 4.800 \times 10^{-4}\;\mathrm{mol}$$
$$n(\ce{H2O2}) = \dfrac{5}{2} n(\ce{MnO4-}) = 1.200 \times 10^{-3}\;\mathrm{mol}$$
$$[\ce{H2O2}] = \dfrac{1.200 \times 10^{-3}\;\mathrm{mol}}{0.02500\;\mathrm{L}} = 0.0480\;\mathrm{mol\cdot L^{-1}}$$`,
        },
        {
          id: 'chem-22-4-ex3',
          number: '22.4.3',
          title: String.raw`Predicting Oxide Acid-Base Class and Amphoteric Dissolution`,
          promptTex: String.raw`Classify each oxide as basic, acidic, amphoteric, or neutral, and write balanced equations showing the amphoteric behavior of $\ce{ZnO}$ in both $\ce{HCl(aq)}$ and $\ce{NaOH(aq)}$: (a) $\ce{BaO}$, (b) $\ce{Cl2O7}$, (c) $\ce{ZnO}$, (d) $\ce{N2O}$, and (e) $\ce{CrO3}$.`,
          stepsNote: String.raw`High-oxidation-state metal oxides ($\ce{CrO3}$, $\ce{Mn2O7}$) behave as covalent acidic anhydrides.`,
          solutionTex: String.raw`- (a) $\ce{BaO}$: **Basic** ($\ce{BaO + H2O -> Ba^{2+} + 2 OH-}$).
- (b) $\ce{Cl2O7}$: **Acidic** ($\ce{Cl2O7 + H2O -> 2 HClO4}$).
- (c) $\ce{ZnO}$: **Amphoteric** (zincate in base, $\ce{Zn^{2+}}$ in acid).
- (d) $\ce{N2O}$: **Neutral** (non-salt-forming oxide).
- (e) $\ce{CrO3}$: **Acidic** ($\ce{CrO3 + H2O -> H2CrO4}$).

Amphoteric dissolution of $\ce{ZnO}$:
- In acid: $\ce{ZnO(s) + 2 H3O+(aq) + H2O(l) -> [Zn(H2O)4]^{2+}(aq)}$
- In base: $\ce{ZnO(s) + 2 OH-(aq) + H2O(l) -> [Zn(OH)4]^{2-}(aq)}$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-4-pp1',
          number: '22.4.1',
          title: String.raw`Bond Order Trends Across Dioxygen Species`,
          difficulty: 'Foundational',
          promptTex: String.raw`Rank $\ce{O2+}$, $\ce{O2}$, $\ce{O2-}$, and $\ce{O2^{2-}}$ in order of increasing $\ce{O-O}$ bond length, stating the MO bond order and magnetic state (paramagnetic or diamagnetic) of each.`,
          hintTex: String.raw`Each added electron enters the antibonding $\pi^*_{2p}$ level, lowering bond order by $\dfrac{1}{2}$.`,
          solutionTex: String.raw`- $\ce{O2+}$: $\mathrm{BO} = 2.5$ ($1$ unpaired $e^-$, paramagnetic, $112\;\mathrm{pm}$)
- $\ce{O2}$: $\mathrm{BO} = 2.0$ ($2$ unpaired $e^-$, paramagnetic, $121\;\mathrm{pm}$)
- $\ce{O2-}$: $\mathrm{BO} = 1.5$ ($1$ unpaired $e^-$, paramagnetic, $133\;\mathrm{pm}$)
- $\ce{O2^{2-}}$: $\mathrm{BO} = 1.0$ ($0$ unpaired $e^-$, diamagnetic, $149\;\mathrm{pm}$)

Increasing bond length: $\ce{O2+ < O2 < O2- < O2^{2-}}$.`,
        },
        {
          id: 'chem-22-4-pp2',
          number: '22.4.2',
          title: String.raw`Catalytic $\ce{NO\cdot}$ Ozone Destruction Cycle`,
          difficulty: 'Standard',
          promptTex: String.raw`Write the two elementary steps by which nitric oxide ($\ce{NO\cdot}$) catalytically destroys stratospheric ozone, verify the net reaction, and identify the catalyst and reactive intermediate.`,
          hintTex: String.raw`$\ce{NO\cdot}$ abstracts an oxygen atom from $\ce{O3}$ to form $\ce{NO2\cdot}$, which then reacts with $\ce{O\cdot}$.`,
          solutionTex: String.raw`Step 1: $\ce{NO\cdot + O3 -> NO2\cdot + O2}$
Step 2: $\ce{NO2\cdot + O\cdot -> NO\cdot + O2}$
Net reaction: $\ce{O3 + O\cdot -> 2 O2}$
Here $\ce{NO\cdot}$ is the **catalyst** (consumed in Step 1, regenerated in Step 2) and $\ce{NO2\cdot}$ is the **reactive intermediate**.`,
        },
        {
          id: 'chem-22-4-pp3',
          number: '22.4.3',
          title: String.raw`Why Iodide Catalyzes $\ce{H2O2}$ Decomposition Without Changing $\Delta_{\mathrm{r}} G^\circ$`,
          difficulty: 'Derivation',
          promptTex: String.raw`Given $E^\circ(\ce{I2/I-}) = +0.535\;\mathrm{V}$ and $E^\circ(\ce{IO-/I-}) = +0.49\;\mathrm{V}$ in base (or $\ce{HOI/I-} = +0.99\;\mathrm{V}$ in acid), show thermodynamically why the $\ce{I-}/\ce{I2}$ (or $\ce{I-}/\ce{IO-}$) couple satisfies the **catalytic window condition** $E^\circ(\ce{O2/H2O2}) < E^\circ_{\mathrm{cat}} < E^\circ(\ce{H2O2/H2O})$ to catalyze $\ce{H2O2}$ decomposition rapidly.`,
          hintTex: String.raw`A redox catalyst must be oxidized by $\ce{H2O2}$ in Step 1 and reduced back by $\ce{H2O2}$ in Step 2 with both steps having $E^\circ > 0$.`,
          solutionTex: String.raw`For a redox couple $\mathrm{Ox}/\mathrm{Red}$ to catalyze $\ce{2 H2O2 -> 2 H2O + O2}$ via alternating oxidation and reduction steps:
- **Step 1 ($\ce{H2O2}$ oxidizes $\mathrm{Red}$ to $\mathrm{Ox}$):** Requires $E^\circ_1 = E^\circ(\ce{H2O2/H2O}) - E^\circ(\mathrm{Ox}/\mathrm{Red}) > 0 \implies E^\circ(\mathrm{Ox}/\mathrm{Red}) < +1.776\;\mathrm{V}$.
- **Step 2 ($\ce{H2O2}$ reduces $\mathrm{Ox}$ back to $\mathrm{Red}$):** Requires $E^\circ_2 = E^\circ(\mathrm{Ox}/\mathrm{Red}) - E^\circ(\ce{O2/H2O2}) > 0 \implies E^\circ(\mathrm{Ox}/\mathrm{Red}) > +0.695\;\mathrm{V}$.

Thus any fast couple lying inside the potential window $+0.695\;\mathrm{V} < E^\circ(\mathrm{Ox}/\mathrm{Red}) < +1.776\;\mathrm{V}$ (such as $\ce{HOI/I-}$ at $+0.99\;\mathrm{V}$, $\ce{Fe^{3+}/Fe^{2+}}$ at $+0.771\;\mathrm{V}$, or $\ce{Br2/Br-}$ at $+1.07\;\mathrm{V}$) makes **both** catalytic steps spontaneous while summing to the exact same overall $\Delta_{\mathrm{r}} G^\circ = -208.6\;\mathrm{kJ\cdot mol^{-1}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Stratospheric Photodissociation Threshold',
          formulaTex: String.raw`\lambda_{\max} = \dfrac{N_A h c}{D_0}`,
          conditionNote: String.raw`Where $D_0$ is molar dissociation energy, $N_A$ is Avogadro's number, $h$ is Planck's constant, and $c$ is the speed of light ($\ce{O2}$: $240\;\mathrm{nm}$; $\ce{O3}$ Hartley band: $310\;\mathrm{nm}$).`,
        },
        {
          name: 'Hydrogen Peroxide Disproportionation',
          formulaTex: String.raw`\ce{2 H2O2(aq) -> 2 H2O(l) + O2(g)}, \qquad E^\circ = +1.081\;\mathrm{V}, \quad \Delta_{\mathrm{r}} G^\circ = -208.6\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Thermodynamically spontaneous in all $\mathrm{pH}$ regimes; kinetically accelerated by $\ce{MnO2}$, $\ce{I-}$, $\ce{Fe^{3+}}$, or catalase.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing $\ce{H2O2}$ as a flat linear or planar trans molecule; repulsion between oxygen lone pairs twists it into a polar gauche open-book geometry ($\approx 111.5^\circ$ dihedral angle).`,
        String.raw`Thinking all metal oxides are basic; high-oxidation-state transition-metal oxides like $\ce{CrO3}$ ($+6$) and $\ce{Mn2O7}$ ($+7$) are strongly acidic covalent anhydrides.`,
        String.raw`Assuming $\ce{H2O2}$ can only act as an oxidizing agent; against stronger oxidants like $\ce{MnO4-}$ or $\ce{Ce^{4+}}$, $\ce{H2O2}$ cleanly acts as a $2\;e^-$ reducing agent liberating $\ce{O2(g)}$.`,
      ],
    },
    {
      id: 'chem-22-5',
      chapterNumber: 22,
      sectionCode: '22.5',
      title: 'Group 16 Part II (Sulfur, Selenium, Tellurium): Allotropes, Contact Process, Sulfur Oxoacids, and Halides',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-2', 'chem-15-3', 'chem-15-4', 'chem-19-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: '3D VSEPR & Sulfur Halide Geometries',
          context: String.raw`Contrast seesaw $\ce{SF4}$ (sterically open to water) with symmetric octahedral $\ce{SF6}$ (sterically shielded).`,
        },
        {
          pageId: 'speciation-equilibria',
          label: 'Diprotic Speciation (H2S & H2SO4)',
          context: String.raw`Examine $\mathrm{pH}$-dependent $\ce{H2S}/\ce{HS-}/\ce{S^{2-}}$ and $\ce{HSO4-}/\ce{SO4^{2-}}$ equilibria.`,
        },
      ],
      learningObjectives: [
        String.raw`Explain sulfur's remarkable **catenation** ($\ce{S8}$ crowns, thermal ring-opening polymerization above $159^\circ\mathrm{C}$ to plastic sulfur) and trace industrial sulfur recovery via the **Claus process** from sour gas $\ce{H2S}$.`,
        String.raw`Master the thermodynamics, $\ce{V2O5}$ catalysis, and oleum ($\ce{H2S2O7}$) absorption steps of the **Contact process** for sulfuric acid ($\ce{H2SO4}$), plus its acidic, dehydrating, and hot oxidizing reactions.`,
        String.raw`Analyze the structures, oxidation states, and redox reactions of **thiosulfate ($\ce{S2O3^{2-}}$)**, **tetrathionate ($\ce{S4O6^{2-}}$)**, **peroxodisulfate ($\ce{S2O8^{2-}}$)**, and sulfur fluorides ($\ce{SF4}$ vs. kinetically inert $\ce{SF6}$), plus $\ce{Se}/\ce{Te}$ semiconductors.`,
      ],
      overviewTex: String.raw`Moving down one row from oxygen to sulfur ($3s^2 3p^4$) transforms bonding completely: poor $3p_\pi$-$3p_\pi$ overlap forbids stable $\ce{S=S}$ gas at room temperature, whereas a strong $\ce{S-S}$ single bond ($266\;\mathrm{kJ\cdot mol^{-1}}$, second only to $\ce{C-C}$) gives sulfur over $30$ known allotropes. Sulfur anchors the highest-volume industrial chemical globally (**sulfuric acid**, $> 250$ million metric tons per year) alongside versatile oxoanions, hypervalent fluorides, and heavy chalcogenide ($\ce{Se, Te}$) optoelectronic materials.`,
      lectureBlocks: [
        {
          id: 'chem-22-5-b1',
          heading: String.raw`1. Sulfur Allotropy, Thermal Polymerization, and Claus Sulfur Recovery`,
          bodyTex: String.raw`Unlike $\ce{O2}$, elemental sulfur forms puckered crown-shaped **cyclo-octasulfur ($\ce{S8}$)** rings ($d_{\ce{S-S}} = 206\;\mathrm{pm}$, $\angle \ce{S-S-S} = 108^\circ$).
- **Allotropic Polymorphs & Viscosity Spike:** Below $95.3^\circ\mathrm{C}$, bright-yellow **orthorhombic $\alpha$-$\ce{S8}$** is stable; between $95.3^\circ\mathrm{C}$ and its melting point ($119.6^\circ\mathrm{C}$), needle-like **monoclinic $\beta$-$\ce{S8}$** forms. Just above melting, liquid sulfur is a pale, mobile yellow fluid of intact $\ce{S8}$ rings. Heating past **$159^\circ\mathrm{C}$** homolytically cleaves $\ce{S8}$ rings into $\cdot\ce{S8}\cdot$ diradicals that polymerize into tangled chains exceeding $10^5$ sulfur atoms, causing viscosity to surge by **four orders of magnitude** into a dark-red rubbery mass (quenching into cold water traps elastic **plastic sulfur**). Above $250^\circ\mathrm{C}$, chains thermally crack into shorter fragments and viscosity drops again until boiling ($444.6^\circ\mathrm{C}$).
- **Claus Process (Sour-Gas Desulfurization):** Rather than mining underground domes (the older Frasch process), most modern elemental sulfur is recovered from toxic $\ce{H2S}$ stripped from natural gas and crude oil by burning one-third of the $\ce{H2S}$ to $\ce{SO2}$ and comproportionating over a bauxite/alumina catalyst:
$$\ce{2 H2S(g) + 3 O2(g) -> 2 SO2(g) + 2 H2O(g)}, \qquad \ce{2 H2S(g) + SO2(g) ->[Al2O3] 3 S(l) + 2 H2O(g)}$$
Overall: $\ce{2 H2S(g) + O2(g) -> 2 S(l) + 2 H2O(g)}$.`,
        },
        {
          id: 'chem-22-5-b2',
          heading: String.raw`2. Sulfur Oxides and the Contact Process for Sulfuric Acid ($\ce{H2SO4}$)`,
          bodyTex: String.raw`**Sulfur Dioxide ($\ce{SO2}$):** Bent polar molecule ($\angle \ce{O-S-O} = 119.5^\circ$, $\mathrm{AX_2E}$) whose intermediate $+4$ oxidation state makes it both a reducing agent (bleaching paper pulp, preserving wine) and the main precursor of sulfurous acid rain ($\ce{SO2 + H2O <=> H2SO3}$, $\mathrm{p}K_{a1} = 1.85$).

**Sulfur Trioxide ($\ce{SO3}$):** Trigonal planar monomer in the gas phase ($D_{3h}$, $\ce{S(+6)}$) that trimerizes in the solid state into cyclic $\gamma$-$\ce{S3O9}$ or helical chains.

**The Contact Process ($\ce{H2SO4}$ Manufacture):**
- **Step 1 (Sulfur combustion):** $\ce{S(l) + O2(g) -> SO2(g)}$.
- **Step 2 (Catalytic oxidation over $\ce{V2O5}/\ce{K2O}$ on silica at $450^\circ\mathrm{C}$ and $1\text{ to }2\;\mathrm{bar}$):**
$$\ce{2 SO2(g) + O2(g) <=> 2 SO3(g)}, \qquad \Delta_{\mathrm{r}} H^\circ = -197.8\;\mathrm{kJ\cdot mol^{-1}}, \quad \Delta_{\mathrm{r}} S^\circ = -187.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Because the reaction is exothermic, $450^\circ\mathrm{C}$ represents an optimal kinetic-thermodynamic compromise ($> 99.5\%$ conversion across four catalyst beds with interstage cooling, via a $\ce{V^{V}/V^{IV}}$ redox cycle: $\ce{V2O5 + SO2 -> V2O4 + SO3}$ followed by $\ce{2 V2O4 + O2 -> 2 V2O5}$).
- **Step 3 (Oleum absorption and controlled dilution):** Directly absorbing $\ce{SO3(g)}$ into water is fiercely exothermic and creates an unfilterable $\ce{H2SO4}$ aerosol mist. Instead, $\ce{SO3}$ dissolves cleanly into recycled $98\%\;\ce{H2SO4}$ to form **oleum (disulfuric acid, $\ce{H2S2O7}$)**, which is then diluted smoothly with water:
$$\ce{SO3(g) + H2SO4(l) -> H2S2O7(l)}, \qquad \ce{H2S2O7(l) + H2O(l) -> 2 H2SO4(l)}$$

Concentrated $\ce{H2SO4}$ ($98\%$, $18\;\mathrm{mol\cdot L^{-1}}$) exhibits three distinct chemical roles: **strong diprotic acid** ($\mathrm{p}K_{a1} \approx -3$, $\mathrm{p}K_{a2} = 1.99$), **powerful dehydrating agent** (charring sucrose into porous carbon: $\ce{C12H22O11 ->[H2SO4] 12 C + 11 H2O}$), and **hot oxidizing agent** ($\ce{Cu + 2 H2SO4(conc, hot) -> CuSO4 + SO2(g) + 2 H2O}$).`,
        },
        {
          id: 'chem-22-5-b3',
          heading: String.raw`3. Sulfur Oxoanions, Sulfur Fluorides ($\ce{SF4}$ vs. $\ce{SF6}$), and Heavy Chalcogens ($\ce{Se, Te}$)`,
          bodyTex: String.raw`**Key Sulfur Oxoanions Beyond Sulfate:**
- **Thiosulfate ($\ce{S2O3^{2-}}$):** Tetrahedral $\ce{SO4^{2-}}$ with one $\ce{O}$ replaced by a terminal $\ce{S}$ atom; average sulfur oxidation state is $+2$, while structurally the central sulfur is $\approx +5$ (or $+6$) and the terminal sulfur is $\approx -1$ (or $-2$). Thiosulfate quantitatively reduces $\ce{I2}$ to $\ce{I-}$ in analytical **iodometry** (forming **tetrathionate, $\ce{S4O6^{2-}}$**, average $\ce{S}$ oxidation state $+2.5$) and dissolves unexposed silver halides as soluble $\ce{[Ag(S2O3)2]^{3-}}$ in photographic fixing:
$$\ce{2 S2O3^{2-}(aq) + I2(aq) -> S4O6^{2-}(aq) + 2 I-(aq)}$$
In strong acid, thiosulfate disproportionates to cloudy colloidal sulfur and $\ce{SO2}$ ($\ce{S2O3^{2-} + 2 H+ -> S(s) + SO2(g) + H2O}$).
- **Peroxodisulfate ($\ce{S2O8^{2-}}$, $\ce{^-O3S-O-O-SO3^-}$):** Contains an $\ce{O-O}$ peroxide bridge ($\ce{S}$ stays $+6$, bridge oxygens $-1$), making it one of the strongest aqueous two-electron oxidants ($E^\circ(\ce{S2O8^{2-}/SO4^{2-}}) = +2.01\;\mathrm{V}$), capable of oxidizing $\ce{Mn^{2+}}$ to $\ce{MnO4-}$ (with $\ce{Ag+}$ catalyst) and initiating radical polymerization.

**Sulfur Fluorides ($\ce{SF4}$ vs. $\ce{SF6}$):**
- **$\ce{SF4}$ ($\mathrm{AX_4E}$, seesaw):** Exposed lone pair allows rapid nucleophilic attack by water ($\ce{SF4 + 2 H2O -> SO2 + 4 HF}$) and makes $\ce{SF4}$ a selective organic fluorinating reagent ($\ce{R2C=O -> R2CF2}$).
- **$\ce{SF6}$ ($\mathrm{AX_6}$, octahedral):** Although hydrolysis $\ce{SF6(g) + 3 H2O(l) -> SO3(g) + 6 HF(g)}$ is thermodynamically favorable ($\Delta_{\mathrm{r}} G^\circ = -195.7\;\mathrm{kJ\cdot mol^{-1}}$), six tightly packed $\ce{F}$ atoms sterically block water completely, making $\ce{SF6}$ remarkably **kinetically inert**, nontoxic, and a premier high-voltage electrical insulator (though its $3200$-year atmospheric lifetime gives it a global warming potential $23{,}500\times$ $\ce{CO2}$).

**Selenium ($\ce{Se}$) and Tellurium ($\ce{Te}$):** Gray trigonal $\ce{Se}$ (helical chains) is a **photoconductor** whose electrical conductivity jumps $1000\times$ under light (powering xerography drums and glass decolorizing), $\ce{CdSe}$ quantum dots tune fluorescence across the visible spectrum, and **bismuth telluride ($\ce{Bi2Te3}$)** is the benchmark room-temperature thermoelectric cooler.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-5-ex1',
          number: '22.5.1',
          title: String.raw`Contact Process Thermodynamics at $450^\circ\mathrm{C}$`,
          promptTex: String.raw`For the catalytic Contact process step $\ce{2 SO2(g) + O2(g) <=> 2 SO3(g)}$, $\Delta_{\mathrm{r}} H^\circ = -197.8\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = -187.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Assuming temperature-independent $\Delta_{\mathrm{r}} H^\circ$ and $\Delta_{\mathrm{r}} S^\circ$, calculate (a) $\Delta_{\mathrm{r}} G^\circ$ and $K_p$ at the operating temperature $T = 723.15\;\mathrm{K}$ ($450^\circ\mathrm{C}$), and (b) the ceiling temperature $T_{\mathrm{eq}}$ above which $\Delta_{\mathrm{r}} G^\circ$ becomes positive.`,
          stepsNote: String.raw`Use $\Delta_{\mathrm{r}} G^\circ = \Delta_{\mathrm{r}} H^\circ - T\Delta_{\mathrm{r}} S^\circ$ and $K_p = \exp\!\left(-\dfrac{\Delta_{\mathrm{r}} G^\circ}{R T}\right)$.`,
          solutionTex: String.raw`(a) At $T = 723.15\;\mathrm{K}$:
$$\Delta_{\mathrm{r}} G^\circ(723.15\;\mathrm{K}) = -197.8\;\mathrm{kJ\cdot mol^{-1}} - (723.15\;\mathrm{K})(-0.1879\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}) = -197.8 + 135.9 = -61.9\;\mathrm{kJ\cdot mol^{-1}}$$
$$K_p = \exp\!\left(\dfrac{61{,}900\;\mathrm{J\cdot mol^{-1}}}{(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(723.15\;\mathrm{K})}\right) = e^{10.30} = 2.97 \times 10^4$$
(b) Ceiling temperature ($\Delta_{\mathrm{r}} G^\circ = 0$):
$$T_{\mathrm{eq}} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ} = \dfrac{-197{,}800\;\mathrm{J\cdot mol^{-1}}}{-187.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}} = 1053\;\mathrm{K}\;\;(780^\circ\mathrm{C})$$
Running at $450^\circ\mathrm{C}$ activates the $\ce{V2O5}$ catalyst while keeping $K_p \approx 3 \times 10^4$ large enough for near-quantitative $\ce{SO3}$ yield.`,
        },
        {
          id: 'chem-22-5-ex2',
          number: '22.5.2',
          title: String.raw`Iodometric Thiosulfate Titration and Sulfur Oxidation States`,
          promptTex: String.raw`(a) A solution containing dissolved $\ce{I2}$ requires $28.40\;\mathrm{mL}$ of $0.1050\;\mathrm{mol\cdot L^{-1}}\;\ce{Na2S2O3}$ to discharge the blue starch-iodine complex cleanly. Calculate the mass (in $\mathrm{mg}$) of $\ce{I2}$ ($M = 253.81\;\mathrm{g\cdot mol^{-1}}$) present. (b) Determine the formal oxidation state of sulfur in $\ce{S2O8^{2-}}$ and explain why naively assigning $-2$ to every oxygen yields an impossible $+7$ state.`,
          stepsNote: String.raw`Use the $2:1$ stoichiometry $\ce{I2 + 2 S2O3^{2-} -> 2 I- + S4O6^{2-}}$; for $\ce{S2O8^{2-}}$, remember the central $\ce{O-O}$ peroxide bridge.`,
          solutionTex: String.raw`(a) Moles of thiosulfate consumed:
$$n(\ce{S2O3^{2-}}) = (0.02840\;\mathrm{L})(0.1050\;\mathrm{mol\cdot L^{-1}}) = 2.982 \times 10^{-3}\;\mathrm{mol}$$
Moles and mass of $\ce{I2}$:
$$n(\ce{I2}) = \dfrac{1}{2} n(\ce{S2O3^{2-}}) = 1.491 \times 10^{-3}\;\mathrm{mol}$$
$$m(\ce{I2}) = (1.491 \times 10^{-3}\;\mathrm{mol})(253.81\;\mathrm{g\cdot mol^{-1}}) = 0.3784\;\mathrm{g} = 378.4\;\mathrm{mg}$$
(b) Sulfur has only $6$ valence electrons, so $+7$ is chemically impossible. Peroxodisulfate ($\ce{^-O3S-O-O-SO3^-}$) contains **six** oxide oxygens ($-2$ each) and **two** peroxide-bridge oxygens ($-1$ each):
$$2 x + 6(-2) + 2(-1) = -2 \implies 2 x - 14 = -2 \implies x = +6$$
Thus both sulfur centers are in their maximum $+6$ state, and the two peroxo oxygens carry the oxidizing punch.`,
        },
        {
          id: 'chem-22-5-ex3',
          number: '22.5.3',
          title: String.raw`Thermodynamic Instability vs. Kinetic Inertness of $\ce{SF6}$`,
          promptTex: String.raw`Using standard Gibbs energies of formation $\Delta_f G^\circ$: $\ce{SF6(g)} = -1116.5$, $\ce{H2O(l)} = -237.1$, $\ce{SO3(g)} = -371.1$, and $\ce{HF(g)} = -275.4\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta_{\mathrm{r}} G^\circ$ for $\ce{SF6(g) + 3 H2O(l) -> SO3(g) + 6 HF(g)}$ and explain why $\ce{SF6}$ remains completely unaffected by boiling water or molten $\ce{KOH}$ whereas $\ce{SF4}$ and $\ce{TeF6}$ hydrolyze rapidly.`,
          stepsNote: String.raw`Apply $\Delta_{\mathrm{r}} G^\circ = \sum \nu \Delta_f G^\circ(\text{products}) - \sum \nu \Delta_f G^\circ(\text{reactants})$, then compare steric access and central-atom radius.`,
          solutionTex: String.raw`Computing $\Delta_{\mathrm{r}} G^\circ$:
$$\Delta_{\mathrm{r}} G^\circ = \left[-371.1 + 6(-275.4)\right] - \left[-1116.5 + 3(-237.1)\right] = -2023.5 - (-1827.8) = -195.7\;\mathrm{kJ\cdot mol^{-1}}$$
Despite this strong thermodynamic driving force ($\Delta_{\mathrm{r}} G^\circ \ll 0$), $\ce{SF6}$ is **kinetically inert** because six compact fluorine atoms symmetrically shield the small central sulfur atom ($r_{\ce{S}} = 104\;\mathrm{pm}$), blocking associative attack by $\ce{H2O}$ while strong $\ce{S-F}$ bonds ($327\;\mathrm{kJ\cdot mol^{-1}}$) forbid dissociative $\ce{F-}$ loss. By contrast, $\ce{SF4}$ leaves an open coordination face (seesaw, $\mathrm{AX_4E}$), and $\ce{TeF6}$ has a much larger central tellurium atom ($r_{\ce{Te}} = 138\;\mathrm{pm}$) capable of expanding to a $7$-coordinate hydrated transition state ($\ce{TeF6 + 6 H2O -> Te(OH)6 + 6 HF}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-5-pp1',
          number: '22.5.1',
          title: String.raw`Claus Sulfur Recovery Stoichiometry`,
          difficulty: 'Foundational',
          promptTex: String.raw`A sour-gas stream delivers $12.0\;\mathrm{mol}$ of $\ce{H2S}$ per minute into a Claus unit ($\ce{2 H2S + O2 -> 2 S + 2 H2O}$). How many moles of $\ce{H2S}$ must be burned in the thermal furnace to $\ce{SO2}$ so that the remaining $\ce{H2S}$ reacts stoichiometrically in the catalytic stage ($\ce{2 H2S + SO2 -> 3 S + 2 H2O}$), and how many grams of elemental sulfur ($M = 32.06\;\mathrm{g\cdot mol^{-1}}$) are recovered per minute?`,
          hintTex: String.raw`Burn exactly $\dfrac{1}{3}$ of the $\ce{H2S}$ to $\ce{SO2}$ to establish a $2:1$ $\ce{H2S}:\ce{SO2}$ feed ratio.`,
          solutionTex: String.raw`Burning $\dfrac{1}{3}$ of the feed ($4.00\;\mathrm{mol}\;\ce{H2S}$) produces $4.00\;\mathrm{mol}\;\ce{SO2}$, leaving $8.00\;\mathrm{mol}\;\ce{H2S}$ (exact $2:1$ molar ratio).
All $12.0\;\mathrm{mol}$ of sulfur atoms convert to elemental sulfur:
$$m(\ce{S}) = (12.0\;\mathrm{mol})(32.06\;\mathrm{g\cdot mol^{-1}}) = 385\;\mathrm{g\cdot min^{-1}}$$`,
        },
        {
          id: 'chem-22-5-pp2',
          number: '22.5.2',
          title: String.raw`Dual Roles of Concentrated Sulfuric Acid`,
          difficulty: 'Standard',
          promptTex: String.raw`Write balanced equations contrasting the reaction of concentrated $\ce{H2SO4}$ with (a) $\ce{NaCl(s)}$ (non-redox acid displacement), (b) $\ce{NaBr(s)}$ (partial oxidation to $\ce{Br2}$), and (c) $\ce{Cu(s)}$ with heating (oxidative dissolution). Explain why $\ce{HCl}$ is not oxidized by $\ce{H2SO4}$ while $\ce{HBr}$ and $\ce{HI}$ are.`,
          hintTex: String.raw`Compare $E^\circ(\ce{X2/X-})$ against hot concentrated $\ce{H2SO4}$ ($\ce{SO4^{2-}/SO2}$).`,
          solutionTex: String.raw`- (a) $\ce{NaCl(s) + H2SO4(conc) -> NaHSO4(s) + HCl(g)}$ (non-redox; $E^\circ(\ce{Cl2/Cl-}) = +1.36\;\mathrm{V}$ is too high for $\ce{H2SO4}$ to oxidize).
- (b) $\ce{2 NaBr(s) + 3 H2SO4(conc) -> 2 NaHSO4(s) + Br2(g) + SO2(g) + 2 H2O(l)}$ (lower $E^\circ(\ce{Br2/Br-}) = +1.07\;\mathrm{V}$ permits oxidation; $\ce{HI}$ is even easier to oxidize all the way to $\ce{H2S}$).
- (c) $\ce{Cu(s) + 2 H2SO4(conc, hot) -> CuSO4(aq) + SO2(g) + 2 H2O(l)}$.`,
        },
        {
          id: 'chem-22-5-pp3',
          number: '22.5.3',
          title: String.raw`Dainton-Ivin Floor Temperature of Sulfur Polymerization`,
          difficulty: 'Derivation',
          promptTex: String.raw`Liquid sulfur remains monomeric $\ce{S8}$ below $T_f = 432\;\mathrm{K}$ ($159^\circ\mathrm{C}$) and spontaneously polymerizes into $\ce{-(S)_n-}$ chains **above** $T_f$. Using $\Delta_{\mathrm{poly}} G^\circ = \Delta_{\mathrm{poly}} H^\circ - T\Delta_{\mathrm{poly}} S^\circ$, prove the signs of $\Delta_{\mathrm{poly}} H^\circ$ and $\Delta_{\mathrm{poly}} S^\circ$ for ring-opening polymerization of $\ce{S8}$ and explain physically why entropy **increases** upon polymerization.`,
          hintTex: String.raw`For a process that is nonspontaneous below $T_f$ and spontaneous above $T_f$, both $\Delta H^\circ$ and $\Delta S^\circ$ must share the same sign.`,
          solutionTex: String.raw`Requiring $\Delta_{\mathrm{poly}} G^\circ > 0$ for $T < T_f$ and $\Delta_{\mathrm{poly}} G^\circ < 0$ for $T > T_f$ uniquely forces:
$$\Delta_{\mathrm{poly}} H^\circ > 0 \qquad \text{and} \qquad \Delta_{\mathrm{poly}} S^\circ > 0, \qquad \text{with } T_f = \dfrac{\Delta_{\mathrm{poly}} H^\circ}{\Delta_{\mathrm{poly}} S^\circ} \approx 432\;\mathrm{K}$$
Physically, breaking an $\ce{S-S}$ bond in a strain-free $\ce{S8}$ ring and forming a linear chain is slightly endothermic ($\Delta_{\mathrm{poly}} H^\circ \approx +13\;\mathrm{kJ\cdot mol^{-1}}$ per $\ce{S8}$), while opening rigid closed $\ce{S8}$ crowns into flexible, freely rotating polymer chains creates substantial **conformational entropy** ($\Delta_{\mathrm{poly}} S^\circ \approx +30\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) that outweighs the translational entropy loss above $159^\circ\mathrm{C}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Contact Process Key Steps',
          formulaTex: String.raw`\ce{2 SO2 + O2 <=>[V2O5,\,450^\circ\mathrm{C}] 2 SO3}, \qquad \ce{SO3 + H2SO4 -> H2S2O7}, \qquad \ce{H2S2O7 + H2O -> 2 H2SO4}`,
          conditionNote: String.raw`Oleum ($\ce{H2S2O7}$) absorption prevents corrosive $\ce{H2SO4}$ aerosol mist formation.`,
        },
        {
          name: 'Claus Sulfur Recovery',
          formulaTex: String.raw`\ce{2 H2S(g) + SO2(g) ->[Al2O3] 3 S(l) + 2 H2O(g)}`,
          conditionNote: String.raw`Comproportionates $\ce{S(-2)}$ and $\ce{S(+4)}$ to recover elemental sulfur from sour natural gas.`,
        },
        {
          name: 'Iodometric Thiosulfate Titration',
          formulaTex: String.raw`\ce{2 S2O3^{2-}(aq) + I2(aq) -> S4O6^{2-}(aq) + 2 I-(aq)}`,
          conditionNote: String.raw`Average sulfur oxidation state rises from $+2$ in thiosulfate to $+2.5$ in tetrathionate.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming $\ce{SF6}$ is thermodynamically stable against water; its hydrolysis has $\Delta_{\mathrm{r}} G^\circ = -195.7\;\mathrm{kJ\cdot mol^{-1}}$, and its inertness is strictly **kinetic** due to octahedral steric shielding.`,
        String.raw`Computing sulfur's oxidation state in peroxodisulfate ($\ce{S2O8^{2-}}$) as $+7$; two of the eight oxygens form an $\ce{O-O}$ peroxide bridge ($-1$ each), leaving sulfur at $+6$.`,
        String.raw`Claiming $\ce{SO3(g)}$ is bubbled directly into water in the Contact process; industrial plants absorb $\ce{SO3}$ into $98\%\;\ce{H2SO4}$ (forming oleum $\ce{H2S2O7}$) to avoid forming an uncollectable acid fog.`,
      ],
    },
    {
      id: 'chem-22-6',
      chapterNumber: 22,
      sectionCode: '22.6',
      title: String.raw`Group 15 (Pnictogens: $\ce{N, P, As, Sb, Bi}$): Nitrogen Fixation, Ostwald Cycle, Phosphorus Oxoacids, and Heavy Pnictogens`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-11-4', 'chem-15-3', 'chem-17-1', 'chem-19-1', 'chem-21-4', 'chem-21-6'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Interactive Periodic Table (Group 15)',
          context: String.raw`Trace the complete nonmetal ($\ce{N, P}$) to metalloid ($\ce{As, Sb}$) to post-transition metal ($\ce{Bi}$) transition down Group 15.`,
        },
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Phosphate Buffer Speciation',
          context: String.raw`Explore $\ce{H3PO4}/\ce{H2PO4-}/\ce{HPO4^{2-}}/\ce{PO4^{3-}}$ speciation across physiological and environmental $\mathrm{pH}$.`,
        },
      ],
      learningObjectives: [
        String.raw`Connect the $\ce{N#N}$ triple-bond kinetic barrier ($945\;\mathrm{kJ\cdot mol^{-1}}$) to **Haber-Bosch ammonia synthesis** and the **Ostwald nitric acid cycle**, and predict redox products of dilute vs. concentrated $\ce{HNO3}$ alongside $\ce{NO_x}$ equilibria ($\ce{N2O4 <=> 2 NO2}$).`,
        String.raw`Contrast white ($\ce{P4}$, $60^\circ$ strained tetrahedron), red, and black phosphorus allotropes, explain solid-state ionization of $\ce{PCl5}$ ($\ce{[PCl4]+[PCl6]-}$), and account for the **proticity rule** across $\ce{H3PO4}$, $\ce{H3PO3}$, and $\ce{H3PO2}$.`,
        String.raw`Analyze condensed **polyphosphates / $\mathrm{ATP}$**, the Group 15 nonmetal-to-metal transition ($\ce{As, Sb, Bi}$), and the **$6s^2$ inert-pair effect** making $\ce{Bi^{V}}$ ($\ce{NaBiO3}$) an ultra-strong oxidant.`,
      ],
      overviewTex: String.raw`Group 15 (the pnictogens, $ns^2 np^3$) displays the sharpest Period 2 vs. Period 3 contrast in the periodic table: nitrogen locks into an ultra-strong, kinetically inert $\ce{N#N}$ triple bond ($D_0 = 945\;\mathrm{kJ\cdot mol^{-1}}$), whereas phosphorus forms single-bonded tetrahedral $\ce{P4}$ molecules so strained they burst into flame in air. Spanning oxidation states from $-3$ to $+5$, nitrogen and phosphorus sustain modern agriculture and cellular energetics ($\mathrm{DNA}$, $\mathrm{ATP}$), while arsenic, antimony, and bismuth complete the progression from covalent nonmetals to metallic bismuth dominated by the $6s^2$ inert-pair effect.`,
      lectureBlocks: [
        {
          id: 'chem-22-6-b1',
          heading: String.raw`1. Nitrogen Fixation, Ostwald Nitric Acid Synthesis, Nitrogen Oxides, and $\ce{HNO3}$ Redox`,
          bodyTex: String.raw`**The $\ce{N2}$ Kinetic Barrier and Industrial Cycles:** Breaking $\ce{N#N}$ ($d = 109.8\;\mathrm{pm}$, $D_0 = 945\;\mathrm{kJ\cdot mol^{-1}}$, large $\mathrm{HOMO}$-$\mathrm{LUMO}$ gap) requires either biological **nitrogenase** ($\mathrm{FeMo}$-cofactor at ambient $T$) or the **Haber-Bosch process** ($\ce{N2 + 3 H2 <=>[Fe/K2O,\,450^\circ\mathrm{C},\,200\;\mathrm{bar}] 2 NH3}$, $\Delta_{\mathrm{r}} H^\circ = -92.2\;\mathrm{kJ\cdot mol^{-1}}$), which sustains nearly half of Earth's human population. Ammonia is then oxidized to nitric acid via the three-step **Ostwald process**:
$$\ce{4 NH3(g) + 5 O2(g) ->[Pt/Rh,\,850^\circ\mathrm{C}] 4 NO(g) + 6 H2O(g)}$$
$$\ce{2 NO(g) + O2(g) -> 2 NO2(g)}, \qquad \ce{3 NO2(g) + H2O(l) -> 2 HNO3(aq) + NO(g)}$$
(The byproduct $\ce{NO}$ is recycled directly into Step 2, giving an overall $1:1$ $\ce{NH3 -> HNO3}$ nitrogen conversion.)

**Nitrogen Hydrides and Oxides Across Every Oxidation State ($-3$ to $+5$):**
- **Hydrides:** Basic **ammonia ($\ce{NH3}$, $-3$)**, rocket-propellant reductant **hydrazine ($\ce{N2H4}$, $-2$)**, and explosive weak acid **hydrazoic acid ($\ce{HN3}$, $-\dfrac{1}{3}$)** whose salt $\ce{NaN3}$ inflates airbags ($\ce{2 NaN3 -> 2 Na + 3 N2}$).
- **Oxides:** Linear **$\ce{N2O}$** ($+1$, laughing gas / mild anesthetic); odd-electron paramagnetic **$\ce{NO}$** ($+2$, $11\;e^-$, $\mathrm{BO} = 2.5$, biological vasodilator); blue **$\ce{N2O3}$** ($+3$, anhydride of $\ce{HNO2}$); brown paramagnetic **$\ce{NO2}$** ($+4$, $17\;e^-$) in rapid equilibrium with colorless diamagnetic **$\ce{N2O4}$** ($\ce{N2O4(g) <=> 2 NO2(g)}$, $\Delta_{\mathrm{r}} H^\circ = +57.2\;\mathrm{kJ\cdot mol^{-1}}$); and solid **$\ce{N2O5}$** ($+5$, ionic nitronium nitrate $\ce{[NO2]+[NO3]-}$ in the solid state, anhydride of $\ce{HNO3}$).

**Nitric Acid as a Concentration-Dependent Oxidant:** Unlike $\ce{HCl}$, $\ce{HNO3}$ dissolves coinage metals ($\ce{Cu, Ag}$) below hydrogen in the activity series by reducing $\ce{NO3-}$ instead of $\ce{H+}$:
- **Concentrated $\ce{HNO3}$ ($16\;\mathrm{mol\cdot L^{-1}}$):** Reduces by $1\;e^-$ to brown $\ce{NO2(g)}$: $\ce{Cu(s) + 4 H+(aq) + 2 NO3-(aq) -> Cu^{2+}(aq) + 2 NO2(g) + 2 H2O(l)}$.
- **Dilute $\ce{HNO3}$ ($4\text{ to }6\;\mathrm{mol\cdot L^{-1}}$):** Reduces by $3\;e^-$ to colorless $\ce{NO(g)}$: $\ce{3 Cu(s) + 8 H+(aq) + 2 NO3-(aq) -> 3 Cu^{2+}(aq) + 2 NO(g) + 4 H2O(l)}$.
- **Aqua Regia ($3:1$ conc. $\ce{HCl}:\ce{HNO3}$):** Dissolves gold and platinum by coupling $\ce{NO3-}$ oxidation with $\ce{Cl-}$ complexation ($\ce{Au + 3 NO3- + 6 H+ + 4 Cl- -> [AuCl4]- + 3 NO2 + 3 H2O}$).`,
        },
        {
          id: 'chem-22-6-b2',
          heading: String.raw`2. Phosphorus Allotropes, Halides, and Cage Oxides ($\ce{P4O6}$, $\ce{P4O10}$)`,
          bodyTex: String.raw`**Phosphorus Allotropes:**
- **White Phosphorus ($\ce{P4}$):** Waxy, toxic, pyrophoric solid stored under water ($\mathrm{mp} = 44.1^\circ\mathrm{C}$). Its four $\ce{P}$ atoms sit at the vertices of a regular tetrahedron with severely strained **$60^\circ$** $\ce{P-P-P}$ bond angles (storing $\approx 95\;\mathrm{kJ\cdot mol^{-1}}$ of ring strain) and weak $\ce{P-P}$ bonds ($201\;\mathrm{kJ\cdot mol^{-1}}$), causing spontaneous ignition in air.
- **Red Phosphorus ($\ce{P}_n$):** Heating $\ce{P4}$ at $260^\circ\mathrm{C}$ without air opens one bond per tetrahedron to form cross-linked polymeric chains, relaxing strain so red $\ce{P}$ is air-stable and non-toxic (used on safety-match striker strips).
- **Black Phosphorus:** Highest-density, thermodynamically most stable allotrope composed of puckered $2\mathrm{D}$ graphite-like layers (**phosphorene**), acting as an anisotropic direct-bandgap semiconductor.

**Phosphorus Halides and Oxides:**
- **$\ce{PCl3}$ vs. $\ce{PCl5}$:** Trigonal pyramidal $\ce{PCl3}$ hydrolyzes cleanly to phosphorous acid ($\ce{PCl3 + 3 H2O -> H3PO3 + 3 HCl}$). Gas-phase $\ce{PCl5}$ is trigonal bipyramidal ($\mathrm{AX_5}$, axial bonds $214\;\mathrm{pm}$ longer than equatorial $202\;\mathrm{pm}$), yet upon crystallizing it undergoes auto-ionization into tetrahedral cations and octahedral anions: $\ce{2 PCl5(s) -> [PCl4]+[PCl6]-}$ (packing more tightly as an ionic lattice).
- **Adamantane Cage Oxides:** Limited $\ce{O2}$ inserts six bridging oxygens into $\ce{P4}$ edges to form **$\ce{P4O6}$** ($\ce{P(+3)}$, anhydride of $\ce{H3PO3}$); excess $\ce{O2}$ caps all four $\ce{P}$ vertices with terminal $\ce{P=O}$ bonds to yield **$\ce{P4O10}$** ($\ce{P(+5)}$), one of the most aggressive desiccants known ($\ce{P4O10 + 6 H2O -> 4 H3PO4}$, even dehydrating $\ce{HNO3}$ to $\ce{N2O5}$ and $\ce{H2SO4}$ to $\ce{SO3}$).`,
        },
        {
          id: 'chem-22-6-b3',
          heading: String.raw`3. Phosphorus Oxoacid Proticity, Polyphosphates, and Heavy Pnictogens ($\ce{As, Sb, Bi}$)`,
          bodyTex: String.raw`**The Phosphorus Oxoacid Proticity Rule:** Every mononuclear phosphorus oxoacid has tetrahedral $4$-coordinate phosphorus carrying **one** terminal $\ce{P=O}$ group. Because $\ce{P}$ ($2.19$) and $\ce{H}$ ($2.20$) have virtually identical electronegativities, **$\ce{P-H}$ bonds are nonpolar and *never* ionize in water**; *only* protons attached to oxygen ($\ce{P-O-H}$) are acidic:

$$\begin{array}{lllll}
\hline
\textbf{Oxoacid} & \textbf{Formula} & \textbf{Structure} & \textbf{Acidic } \ce{O-H} / \text{Non-acidic } \ce{P-H} & \textbf{Proticity \& } \mathrm{p}K_{a1} \\
\hline
\text{Phosphoric acid} & \ce{H3PO4} & \ce{O=P(OH)3} & 3\;\ce{O-H},\;0\;\ce{P-H} & \text{Triprotic}\;(\mathrm{p}K_{a1} = 2.15) \\
\text{Phosphorous acid} & \ce{H3PO3} & \ce{O=PH(OH)2} & 2\;\ce{O-H},\;1\;\ce{P-H} & \text{Diprotic}\;(\mathrm{p}K_{a1} = 1.5) \\
\text{Hypophosphorous acid} & \ce{H3PO2} & \ce{O=PH2(OH)} & 1\;\ce{O-H},\;2\;\ce{P-H} & \text{Monoprotic}\;(\mathrm{p}K_{a1} = 1.2) \\
\hline
\end{array}$$

Notice also that $\ce{H3PO3}$ and $\ce{H3PO2}$ are strong reducing agents (because their $\ce{P-H}$ bonds readily oxidize to $\ce{P-OH}$), with $\ce{H2PO2-}$ powering electroless nickel plating. Condensing $\ce{P-O-P}$ bridges produces **pyrophosphate ($\ce{P2O7^{4-}}$)**, **triphosphate ($\ce{P3O10^{5-}}$)**, and biological **$\mathrm{ATP}$** whose phosphoanhydride hydrolysis ($\Delta_{\mathrm{r}} G^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$) drives cellular metabolism.

**Heavy Pnictogens ($\ce{As, Sb, Bi}$) and the $6s^2$ Inert-Pair Effect:** Descending Group 15 shifts cleanly from nonmetals ($\ce{N, P}$) through metalloids ($\ce{As, Sb}$, forming semiconductors $\ce{GaAs, InSb}$ and toxic hydrides $\ce{AsH3}$, detected historically via the **Marsh test** mirror) to diamagnetic post-transition metal **bismuth ($\ce{Bi}$)**. Just as $\ce{Tl+}$ dominates Group 13 and $\ce{Pb^{2+}}$ dominates Group 14, relativistic $6s^2$ contraction makes **$\ce{Bi^{3+}}$** overwhelmingly favored over $\ce{Bi^{5+}}$: solid **sodium bismuthate ($\ce{NaBiO3}$)** has $E^\circ(\ce{BiO3-/Bi^{3+}}) \approx +2.03\;\mathrm{V}$ in acid, making it one of the rare solid reagents strong enough to oxidize $\ce{Mn^{2+}}$ cleanly to purple $\ce{MnO4-}$ in qualitative analysis.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-22-6-ex1',
          number: '22.6.1',
          title: String.raw`Ostwald Nitric Acid Mass Balance and Copper Dissolution in $\ce{HNO3}$`,
          promptTex: String.raw`(a) Assuming all byproduct $\ce{NO}$ from Step 3 of the Ostwald process is recycled with an overall nitrogen efficiency of $92.0\%$, calculate the metric tons of pure $\ce{HNO3}$ ($M = 63.012\;\mathrm{g\cdot mol^{-1}}$) produced from $1.00\;\mathrm{t}$ of $\ce{NH3}$ ($M = 17.031\;\mathrm{g\cdot mol^{-1}}$). (b) Balance the net ionic reaction of copper with dilute $\ce{HNO3}$ forming $\ce{NO(g)}$.`,
          stepsNote: String.raw`With full $\ce{NO}$ recycle, overall Ostwald stoichiometry is $\ce{NH3 + 2 O2 -> HNO3 + H2O}$ ($1:1$ molar ratio).`,
          solutionTex: String.raw`(a) Overall recycled Ostwald equation:
$$\ce{NH3(g) + 2 O2(g) -> HNO3(aq) + H2O(l)}$$
Theoretical and actual mass of $\ce{HNO3}$ from $1.00\;\mathrm{t}$ of $\ce{NH3}$:
$$m(\ce{HNO3}) = (1.00\;\mathrm{t}) \times \dfrac{63.012}{17.031} \times 0.920 = 3.700 \times 0.920 = 3.40\;\mathrm{t}$$
(b) Balancing $\ce{Cu -> Cu^{2+} + 2 e^-}$ ($\times 3$) against $\ce{NO3- + 4 H+ + 3 e- -> NO + 2 H2O}$ ($\times 2$):
$$\ce{3 Cu(s) + 8 H+(aq) + 2 NO3-(aq) -> 3 Cu^{2+}(aq) + 2 NO(g) + 4 H2O(l)}$$`,
        },
        {
          id: 'chem-22-6-ex2',
          number: '22.6.2',
          title: String.raw`Titration Equivalence Volumes of $\ce{H3PO4}$, $\ce{H3PO3}$, and $\ce{H3PO2}$`,
          promptTex: String.raw`Separate $25.0\;\mathrm{mL}$ samples of $0.120\;\mathrm{mol\cdot L^{-1}}$ aqueous $\ce{H3PO4}$, $\ce{H3PO3}$, and $\ce{H3PO2}$ are each titrated to complete neutralization with $0.150\;\mathrm{mol\cdot L^{-1}}\;\ce{NaOH}$. Calculate the volume of $\ce{NaOH}$ required for each acid and write the final neutralized sodium salt formula.`,
          stepsNote: String.raw`Count *only* ionizable $\ce{P-O-H}$ protons: $3$ for $\ce{H3PO4}$, $2$ for $\ce{H3PO3}$, and $1$ for $\ce{H3PO2}$.`,
          solutionTex: String.raw`Moles of each acid in $25.0\;\mathrm{mL}$:
$$n_{\mathrm{acid}} = (0.0250\;\mathrm{L})(0.120\;\mathrm{mol\cdot L^{-1}}) = 3.00 \times 10^{-3}\;\mathrm{mol}$$
- **$\ce{H3PO4}$ (triprotic, $3\;\ce{O-H}$):**
$$V_{\ce{NaOH}} = \dfrac{3(3.00 \times 10^{-3}\;\mathrm{mol})}{0.150\;\mathrm{mol\cdot L^{-1}}} = 0.0600\;\mathrm{L} = 60.0\;\mathrm{mL} \qquad (\text{salt: }\ce{Na3PO4})$$
- **$\ce{H3PO3}$ (diprotic, $2\;\ce{O-H} + 1\;\ce{P-H}$):**
$$V_{\ce{NaOH}} = \dfrac{2(3.00 \times 10^{-3}\;\mathrm{mol})}{0.150\;\mathrm{mol\cdot L^{-1}}} = 0.0400\;\mathrm{L} = 40.0\;\mathrm{mL} \qquad (\text{salt: }\ce{Na2HPO3})$$
- **$\ce{H3PO2}$ (monoprotic, $1\;\ce{O-H} + 2\;\ce{P-H}$):**
$$V_{\ce{NaOH}} = \dfrac{1(3.00 \times 10^{-3}\;\mathrm{mol})}{0.150\;\mathrm{mol\cdot L^{-1}}} = 0.0200\;\mathrm{L} = 20.0\;\mathrm{mL} \qquad (\text{salt: }\ce{NaH2PO2})$$`,
        },
        {
          id: 'chem-22-6-ex3',
          number: '22.6.3',
          title: String.raw`$\ce{N2O4 <=> 2 NO2}$ Equilibrium Dissociation and Temperature Response`,
          promptTex: String.raw`For the dimerization equilibrium $\ce{N2O4(g) <=> 2 NO2(g)}$, $K_p = 0.148$ at $298.15\;\mathrm{K}$ (with standard state $P^\circ = 1\;\mathrm{bar}$). If pure $\ce{N2O4}$ is introduced into an evacuated vessel at an initial pressure of $0.500\;\mathrm{bar}$ at $298.15\;\mathrm{K}$, calculate the equilibrium partial pressures $P_{\ce{N2O4}}$ and $P_{\ce{NO2}}$ and the percent dissociation $\alpha$. How does the gas color change upon warming?`,
          stepsNote: String.raw`Let $x$ be the drop in $P_{\ce{N2O4}}$; solve $\dfrac{(2x)^2}{0.500 - x} = 0.148$ via the quadratic formula.`,
          solutionTex: String.raw`Setting up the equilibrium expression ($P_{\ce{N2O4}} = 0.500 - x$, $P_{\ce{NO2}} = 2x$):
$$K_p = \dfrac{(2x)^2}{0.500 - x} = 0.148 \implies 4x^2 + 0.148 x - 0.0740 = 0$$
Solving for the positive root:
$$x = \dfrac{-0.148 + \sqrt{(0.148)^2 + 16(0.0740)}}{8} = \dfrac{-0.148 + 1.098}{8} = 0.1188\;\mathrm{bar}$$
Equilibrium pressures and percent dissociation:
$$P_{\ce{N2O4}} = 0.500 - 0.1188 = 0.3812\;\mathrm{bar}, \qquad P_{\ce{NO2}} = 2(0.1188) = 0.2375\;\mathrm{bar}$$
$$\alpha = \dfrac{0.1188}{0.500} \times 100\% = 23.8\%$$
Because bond cleavage ($\ce{N2O4 -> 2 NO2}$) is endothermic ($\Delta_{\mathrm{r}} H^\circ = +57.2\;\mathrm{kJ\cdot mol^{-1}}$), warming shifts equilibrium right by Le Chatelier's principle, deepening the gas from pale straw-yellow to dark reddish-brown.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-22-6-pp1',
          number: '22.6.1',
          title: String.raw`Solid-State Auto-Ionization of $\ce{PCl5}$ and $\ce{N2O5}$`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the ionic solid-state formulations of (a) $\ce{PCl5(s)}$ and (b) $\ce{N2O5(s)}$, and give the VSEPR molecular geometry of every cation and anion present.`,
          hintTex: String.raw`Check $\ce{[PCl4]+[PCl6]-}$ and $\ce{[NO2]+[NO3]-}$.`,
          solutionTex: String.raw`- (a) $\ce{PCl5(s) \equiv [PCl4]+[PCl6]-}$: $\ce{[PCl4]+}$ ($\mathrm{AX_4}$, **tetrahedral**) and $\ce{[PCl6]-}$ ($\mathrm{AX_6}$, **octahedral**).
- (b) $\ce{N2O5(s) \equiv [NO2]+[NO3]-}$: nitronium $\ce{[NO2]+}$ ($\mathrm{AX_2}$, **linear**, isoelectronic with $\ce{CO2}$) and nitrate $\ce{[NO3]-}$ ($\mathrm{AX_3}$, **trigonal planar**).`,
        },
        {
          id: 'chem-22-6-pp2',
          number: '22.6.2',
          title: String.raw`Inert-Pair Oxidation of $\ce{Mn^{2+}}$ by Sodium Bismuthate ($\ce{NaBiO3}$)`,
          difficulty: 'Standard',
          promptTex: String.raw`Given $E^\circ(\ce{BiO3-/Bi^{3+}}) = +2.03\;\mathrm{V}$ and $E^\circ(\ce{MnO4-/Mn^{2+}}) = +1.507\;\mathrm{V}$ in acid, write the balanced net ionic equation for oxidizing $\ce{Mn^{2+}}$ to $\ce{MnO4-}$ with $\ce{BiO3-}$, and calculate $E^\circ_{\mathrm{cell}}$ and $\Delta_{\mathrm{r}} G^\circ$.`,
          hintTex: String.raw`Balance $\ce{Mn^{2+} -> MnO4-}$ ($5\;e^-$) against $\ce{BiO3- -> Bi^{3+}}$ ($2\;e^-$) for $n = 10$ electrons.`,
          solutionTex: String.raw`Balanced net ionic equation ($n = 10$):
$$\ce{2 Mn^{2+}(aq) + 5 BiO3-(s) + 14 H+(aq) -> 2 MnO4-(aq) + 5 Bi^{3+}(aq) + 7 H2O(l)}$$
Cell potential and Gibbs energy:
$$E^\circ_{\mathrm{cell}} = 2.03 - 1.507 = +0.523\;\mathrm{V}$$
$$\Delta_{\mathrm{r}} G^\circ = -(10)(96{,}485\;\mathrm{C\cdot mol^{-1}})(0.523\;\mathrm{V}) = -505\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-22-6-pp3',
          number: '22.6.3',
          title: String.raw`Thermodynamic Basis of $\ce{N2}$ vs. $\ce{P4}$ Allotropy`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using average bond enthalpies $D(\ce{N#N}) = 945$, $D(\ce{N-N}) = 163$, $D(\ce{P#P}) = 490$, and $D(\ce{P-P}) = 201\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta_{\mathrm{r}} H^\circ$ for converting $2\;\mathrm{mol}\;\ce{E2(g)}$ into $1\;\mathrm{mol}$ of tetrahedral $\ce{E4(g)}$ (which has $6$ single $\ce{E-E}$ bonds) for both $\ce{E = N}$ and $\ce{E = P}$, proving why nitrogen exists as diatomic $\ce{N2}$ whereas phosphorus adopts $\ce{P4}$.`,
          hintTex: String.raw`Use $\Delta_{\mathrm{r}} H^\circ \approx 2 D(\ce{E#E}) - 6 D(\ce{E-E})$ (neglecting angle strain in the rough bond-enthalpy estimate).`,
          solutionTex: String.raw`Breaking two triple bonds ($2\;D(\ce{E#E})$) and forming six single bonds ($6\;D(\ce{E-E})$):
- **For nitrogen ($\ce{2 N2 -> N4}$):**
$$\Delta_{\mathrm{r}} H^\circ(\ce{N}) = 2(945) - 6(163) = 1890 - 978 = +912\;\mathrm{kJ\cdot mol^{-1}} \gg 0$$
Because $D(\ce{N#N})$ is nearly **six times** $D(\ce{N-N})$ (strong $2p_\pi$-$2p_\pi$ overlap plus severe lone-pair repulsion in $\ce{N-N}$), single-bonded $\ce{N4}$ is wildly endothermic and unstable.
- **For phosphorus ($\ce{2 P2 -> P4}$):**
$$\Delta_{\mathrm{r}} H^\circ(\ce{P}) = 2(490) - 6(201) = 980 - 1206 = -226\;\mathrm{kJ\cdot mol^{-1}} < 0$$
Because diffuse $3p_\pi$-$3p_\pi$ overlap makes $D(\ce{P#P}) < 3\,D(\ce{P-P})$, six $\ce{P-P}$ single bonds beat two $\ce{P#P}$ triple bonds overwhelmingly (even after subtracting $\approx 95\;\mathrm{kJ\cdot mol^{-1}}$ of tetrahedral ring strain, leaving $\Delta_{\mathrm{r}} H^\circ \approx -131\;\mathrm{kJ\cdot mol^{-1}}$), locking phosphorus into single-bonded $\ce{P4}$ cages and polymeric chains.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Ostwald Nitric Acid Cycle',
          formulaTex: String.raw`\ce{4 NH3 + 5 O2 ->[Pt/Rh] 4 NO + 6 H2O}, \quad \ce{2 NO + O2 -> 2 NO2}, \quad \ce{3 NO2 + H2O -> 2 HNO3 + NO}`,
          conditionNote: String.raw`Converts Haber-Bosch ammonia into nitric acid; recycling $\ce{NO}$ yields net $1:1$ $\ce{NH3 -> HNO3}$.`,
        },
        {
          name: 'Phosphorus Oxoacid Proticity Series',
          formulaTex: String.raw`\ce{O=P(OH)3}\;(3\text{ acidic }\ce{H}), \qquad \ce{O=PH(OH)2}\;(2\text{ acidic }\ce{H}), \qquad \ce{O=PH2(OH)}\;(1\text{ acidic }\ce{H})`,
          conditionNote: String.raw`Only $\ce{P-O-H}$ protons ionize in water; nonpolar $\ce{P-H}$ bonds are non-acidic reducing groups.`,
        },
        {
          name: 'Bismuth(V) Inert-Pair Oxidation',
          formulaTex: String.raw`\ce{2 Mn^{2+} + 5 BiO3- + 14 H+ -> 2 MnO4- + 5 Bi^{3+} + 7 H2O} \qquad (E^\circ_{\mathrm{cell}} = +0.523\;\mathrm{V})`,
          conditionNote: String.raw`Relativistic $6s^2$ stabilization makes $\ce{Bi^{V}}$ ($\ce{NaBiO3}$) a fierce oxidant ($\ce{Bi^{3+}}$ strongly favored).`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming $\ce{H3PO3}$ is triprotic and $\ce{H3PO2}$ is diprotic from their empirical formulas; one hydrogen in $\ce{H3PO3}$ and two in $\ce{H3PO2}$ are locked in non-acidic $\ce{P-H}$ bonds.`,
        String.raw`Writing $\ce{H2(g)}$ as the product when copper dissolves in $\ce{HNO3}$; $\ce{Cu}$ lies below $\ce{H2}$ in reduction potential and instead reduces $\ce{NO3-}$ to brown $\ce{NO2}$ (conc.) or colorless $\ce{NO}$ (dilute).`,
        String.raw`Describing solid $\ce{PCl5}$ as neutral trigonal-bipyramidal molecules; while trigonal bipyramidal in the gas phase, solid $\ce{PCl5}$ auto-ionizes into ionic $\ce{[PCl4]+[PCl6]-}$.`,
      ],
    },
  ],
};

export default chapter;
