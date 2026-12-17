import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 21,
  title: 'Chemistry of the Main-Group Elements I: Groups 1, 2, 13, and 14',
  subtitle: 'Alkali and alkaline-earth metallurgy, hydration and diagonal relationships, boron electron-deficient 3c–2e hydrides and Hall–Héroult aluminum extraction, carbon allotropes, silicates/zeolites, and the Group 14 inert-pair effect.',
  sections: [
    {
      id: 'chem-21-1',
      chapterNumber: 21,
      sectionCode: '21.1',
      title: 'Groups 1 and 2: Alkali & Alkaline-Earth Metals, Diagonal Relationships, and Water Hardness',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-9-3', 'chem-9-6', 'chem-10-1', 'chem-19-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Trace Group 1 and 2 ionic radii, ionization energies, and diagonal pairings.',
        },
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: 'Observe characteristic ns -> np atomic flame emissions of Li, Na, K, Ca, Sr, and Ba.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast Group 1 ($\ce{M+}$) vs. Group 2 ($\ce{M^{2+}}$) reactivity, oxygen products (oxide $\ce{O^{2-}}$, peroxide $\ce{O2^{2-}}$, superoxide $\ce{O2^-}$), and hydration enthalpies.`,
        String.raw`Explain **diagonal relationships** ($\ce{Li \sim Mg}$, $\ce{Be \sim Al}$) via matching charge-to-radius ionic potential $\dfrac{z}{r}$.`,
        String.raw`Balance Downs-cell electrolysis ($\ce{Na}$), Solvay soda-ash chemistry, and ion-exchange removal of temporary vs. permanent **water hardness**.`,
      ],
      overviewTex: String.raw`Alkali ($ns^1$) and alkaline-earth ($ns^2$) metals sit at the low-ionization-energy left edge of the periodic table, reacting vigorously as strong reducing agents. Because high charge density ($\dfrac{z}{r}$) favors covalent polarization and hydrated salts, tiny $\ce{Li^+}$ and $\ce{Be^{2+}}$ behave anomalously like their lower-right diagonal neighbors $\ce{Mg^{2+}}$ and $\ce{Al^{3+}}$, while larger cations ($\ce{K, Rb, Cs}$) stabilize large superoxide anions ($\ce{O2^-}$).`,
      lectureBlocks: [
        {
          id: 'chem-21-1-sblock',
          heading: '1. Diagonal Charge-to-Radius Ratio, Oxygen Speciation & Solvay Process',
          bodyTex: String.raw`Moving down Group 1, standard reduction potential becomes strongly negative even for tiny $\ce{Li^+}$ ($E^\circ(\ce{Li^+/Li}) = -3.04\;\mathrm{V} < E^\circ(\ce{Na^+/Na}) = -2.71\;\mathrm{V}$) because $\ce{Li^+}$ has the highest hydration energy ($\Delta_{\mathrm{hyd}} H^\circ = -520\;\mathrm{kJ\cdot mol^{-1}}$), overcoming its higher $I_1$.

In oxygen combustion:
- **$\ce{Li}$:** forms normal oxide $\ce{Li2O}$ ($\ce{O^{2-}}$) stabilized by high lattice energy.
- **$\ce{Na}$:** forms peroxide $\ce{Na2O2}$ ($\ce{O2^{2-}}$).
- **$\ce{K, Rb, Cs}$:** large soft cations stabilize **superoxide** $\ce{MO2}$ ($\ce{O2^-}$), used in self-contained breathing gear: $\ce{4 KO2(s) + 2 CO2(g) -> 2 K2CO3(s) + 3 O2(g)}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-21-1-1',
          number: 'Example 21.1.1',
          title: 'Temporary Water Hardness Removal & Lithium Diagonal Chemistry',
          promptTex: String.raw`(a) Write balanced equations showing why boiling removes **temporary hardness** ($\ce{Ca(HCO3)2}$) whereas **permanent hardness** ($\ce{CaSO4}$) requires washing soda ($\ce{Na2CO3}$) or $\ce{Na^+}$ cation-exchange resin. (b) Explain why $\ce{Li2CO3}$ decomposes cleanly to $\ce{Li2O + CO2}$ upon heating like $\ce{MgCO3}$, whereas $\ce{Na2CO3}$ is thermally stable.`,
          stepsNote: String.raw`Compare cation polarizing power $\dfrac{z}{r}$ and lattice energy gain when converting $\ce{CO3^{2-}}$ to small $\ce{O^{2-}}$.`,
          solutionTex: String.raw`(a) Boiling drives off $\ce{CO2}$, shifting bicarbonate precipitation forward:
$$\ce{Ca^{2+}(aq) + 2 HCO3^-(aq) ->[\Delta] CaCO3(s) + H2O(l) + CO2(g)}.$$
Permanent $\ce{CaSO4}$ lacks $\ce{HCO3^-}$ and is precipitated by adding carbonate:
$$\ce{Ca^{2+}(aq) + CO3^{2-}(aq) -> CaCO3(s)}.$$
(b) Small $\ce{Li^+}$ ($r = 76\;\mathrm{pm}$) resembles $\ce{Mg^{2+}}$ ($72\;\mathrm{pm}$) in high polarizing power: converting bulky $\ce{CO3^{2-}}$ into tiny $\ce{O^{2-}}$ gives a large lattice-energy gain in $\ce{Li2O}$ and $\ce{MgO}$ that offsets $\ce{CO2}$ loss, whereas large $\ce{Na^+}$ ($102\;\mathrm{pm}$) gains far less lattice stabilization.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-21-1-1',
          number: '21.1',
          title: 'Alkali Metal Reactions with Water & Liquid Ammonia',
          difficulty: 'Foundational',
          promptTex: String.raw`Write the balanced net ionic equations for (a) potassium metal reacting with liquid water and (b) sodium dissolving gently in anhydrous liquid ammonia at $-40^\circ\mathrm{C}$ (producing a deep blue paramagnetic solution).`,
          hintTex: String.raw`In anhydrous $\ce{NH3(l)}$, alkali metals form solvated cations and **solvated electrons** $\ce{e^-(NH3)}$.`,
          solutionTex: String.raw`(a) $\ce{2 K(s) + 2 H2O(l) -> 2 K^+(aq) + 2 OH^-(aq) + H2(g)}$;
(b) $\ce{Na(s) ->[NH3(l)] Na^+(NH3) + e^-(NH3)}$ (solvated electron gives the intense blue color and conductivity).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Beryllium / Aluminum Diagonal Amphoterism',
          formulaTex: String.raw`\ce{Be(OH)2(s) + 2 OH^-(aq) -> [Be(OH)4]^{2-}(aq)}`,
          conditionNote: 'Uniquely amphoteric in Group 2, mirroring Al(OH)3 in Group 13.',
        },
      ],
      commonMistakes: [
        'Assuming all alkali metals burn in excess O2 to M2O; only Li gives predominantly the normal oxide Li2O.',
      ],
    },
    {
      id: 'chem-21-2',
      chapterNumber: 21,
      sectionCode: '21.2',
      title: 'Group 13: Boron Electron-Deficient Hydrides, Borates, and Aluminum Metallurgy',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-10-3', 'chem-10-4', 'chem-19-3', 'chem-21-1'],
      learningObjectives: [
        String.raw`Explain **three-center two-electron ($\mathrm{3c\text{–}2e}$)** banana bridging bonds in diborane ($\ce{B2H6}$) and why boron forms covalent network/cluster solids ($\ce{B12}$ icosahedra) rather than simple $\ce{B^{3+}}$ salts.`,
        String.raw`Write acid–base and Lewis-adduct reactions of boric acid ($\ce{B(OH)3 + 2 H2O <=> [B(OH)4]^- + H3O^+}$) and borax.`,
        String.raw`Balance the **Bayer purification** and **Hall–Héroult electrolytic smelting** of $\ce{Al2O3}$ dissolved in molten cryolite ($\ce{Na3AlF6}$).`,
      ],
      overviewTex: String.raw`Group 13 ($ns^2 np^1$) marks the transition from metallic bonding ($\ce{Al, Ga, In, Tl}$) to nonmetallic covalent networks ($\ce{B}$). With only three valence electrons for four valence orbitals, boron overcomes electron deficiency via **$\mathrm{3c\text{–}2e}$ bridging bonds** in $\ce{B2H6}$ and Lewis acid adduct formation ($\ce{BF3\cdot NH3}$), while aluminum pairs lightness with amphoteric passivation and electrolytic smelting in molten cryolite.`,
      lectureBlocks: [
        {
          id: 'chem-21-2-boron-al',
          heading: '1. Diborane 3c–2e Bridging & Hall–Héroult Electrolysis',
          bodyTex: String.raw`In **diborane ($\ce{B2H6}$)** ($12$ total valence electrons, too few for $7$ conventional $2\mathrm{c\text{–}2e}$ bonds.), four terminal $\ce{B-H}$ bonds use $8\;e^-$, leaving $4\;e^-$ to form two **three-center two-electron ($\ce{B-H-B}$)** banana bridges across the central plane.

Industrial aluminum extraction dissolves purified bauxite ($\ce{Al2O3}$, $\mathrm{mp} = 2050^\circ\mathrm{C}$) in molten cryolite ($\ce{Na3AlF6}$) at $950^\circ\mathrm{C}$ using sacrificial carbon anodes:
\begin{equation}
\ce{2 Al2O3(dissolved) + 3 C(s) -> 4 Al(l) + 3 CO2(g)}\quad (n = 12\;e^-\text{ per }4\;\ce{Al}).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-21-2-1',
          number: 'Example 21.2.1',
          title: 'Boric Acid Lewis Acidity & Hall–Héroult Energy Stoichiometry',
          promptTex: String.raw`(a) Show why boric acid $\ce{B(OH)3}$ acts as a weak **monoprotic Lewis acid** ($\mathrm{p}K_a = 9.24$) rather than donating a proton from its $\ce{O-H}$ groups. (b) In a Hall–Héroult pot running at $I = 1.50\times 10^5\;\mathrm{A}$ with $92.0\%$ current efficiency, how many kilograms of $\ce{Al}$ ($M = 26.98\;\mathrm{g\cdot mol^{-1}}$) are produced in $24.0\;\mathrm{h}$?`,
          stepsNote: String.raw`In (b), multiply theoretical Faraday mass ($n=3$) by $0.920$.`,
          solutionTex: String.raw`(a) Boron has an empty $2p$ orbital and accepts an $\ce{OH^-}$ lone pair from water:
$$\ce{B(OH)3(aq) + 2 H2O(l) <=> [B(OH)4]^-(aq) + H3O^+(aq)}.$$
(b) Total time $t = 24.0 \times 3600 = 86400\;\mathrm{s}$; $Q = (1.50\times 10^5)(86400) = 1.296\times 10^{10}\;\mathrm{C}$.
$$m_{\ce{Al}} = (0.920)\,\dfrac{(1.296\times 10^{10}\;\mathrm{C})(26.98\;\mathrm{g\cdot mol^{-1}})}{(3)(96485\;\mathrm{C\cdot mol^{-1}})} = 1.11\times 10^6\;\mathrm{g} = 1110\;\mathrm{kg\;\ce{Al}\;per\;day}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-21-2-1',
          number: '21.2',
          title: 'Lewis Adduct & Tetrahydridoborate Stoichiometry',
          difficulty: 'Foundational',
          promptTex: String.raw`Identify the hybridization change at boron when $\ce{BF3}$ accepts fluoride ($\ce{BF3 + F^- -> BF4^-}$) and when diborane reacts with hydride ($\ce{B2H6 + 2 H^- -> 2 BH4^-}$).`,
          hintTex: String.raw`Count electron domains around B before ($3$) and after ($4$) coordination.`,
          solutionTex: String.raw`Boron rehybridizes from trigonal planar **$sp^2$** ($\angle = 120^\circ$) to tetrahedral **$sp^3$** ($\angle = 109.5^\circ$) in both $\ce{BF4^-}$ and $\ce{BH4^-}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Hall–Héroult Overall Cell Reaction',
          formulaTex: String.raw`\ce{2 Al2O3 + 3 C -> 4 Al(l) + 3 CO2(g)}`,
          conditionNote: '3 mol electrons required per 1 mol Al metal (26.98 g).',
        },
      ],
      commonMistakes: [
        'Drawing B2H6 with a direct B–B single bond and 6 terminal H atoms like ethane (ethane has 14 valence electrons; B2H6 has only 12).',
      ],
    },
    {
      id: 'chem-21-3',
      chapterNumber: 21,
      sectionCode: '21.3',
      title: 'Group 14: Carbon Allotropes, Silicates & Zeolites, and the Inert-Pair Effect',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-11-6', 'chem-12-5', 'chem-21-2'],
      learningObjectives: [
        String.raw`Contrast the bonding, hybridization, and conductivity of **diamond** ($sp^3$ 3D network), **graphite** ($sp^2$ delocalized sheets), **fullerenes ($\ce{C60}$)**, **carbon nanotubes**, and **graphene**.`,
        String.raw`Classify **silicate** architectures by corner-shared $\ce{SiO4^{4-}}$ oxygen vertices (orthosilicates, pyroxene chains, amphibole ribbons, mica sheets, 3D quartz/aluminosilicate **zeolites**).`,
        String.raw`Explain the **inert-pair effect** ($ns^2$ stabilization due to relativistic contraction and poor $d/f$ shielding) making $+2$ dominate over $+4$ in $\ce{Pb}$ ($\ce{PbO2}$ strong oxidant) and $+1$ over $+3$ in $\ce{Tl}$.`,
      ],
      overviewTex: String.raw`Group 14 ($ns^2 np^2$) spans carbon's extensive **catenation** ($\ce{C-C}$, $\ce{C=C}$, $\ce{C#C}$ networks), semiconductor **silicon/germanium** crystals, Earth's crust **silicate** and **zeolite** frameworks, and heavy metals **tin** and **lead**. Descending the group reveals two main shifts: $p_\pi\text{–}p_\pi$ multiple bonding collapses (making $\ce{CO2}$ a gas but $\ce{SiO2}$ a refractory quartz network), and the **$6s^2$ inert-pair effect** stabilizes $\ce{Pb^{2+}}$ over $\ce{Pb^{4+}}$.`,
      lectureBlocks: [
        {
          id: 'chem-21-3-silicates-inert',
          heading: '1. Silicate Dimensionality, CO2 vs. SiO2, and the Inert-Pair Effect',
          bodyTex: String.raw`Because $\ce{Si-O}$ $\sigma$ bonds are strong while large $3p\text{–}2p$ $\pi$ overlap is weak, silicon avoids $\ce{O=Si=O}$ monomers and polymerizes into corner-sharing $\ce{SiO4}$ tetrahedra:
- **$0$ shared O:** $\ce{SiO4^{4-}}$ orthosilicate (olivine, $\ce{Mg2SiO4}$).
- **$2$ shared O:** $(\ce{SiO3^{2-}})_n$ single chains (pyroxenes) or rings ($\ce{Si6O18^{12-}}$, beryl).
- **$3$ shared O:** $(\ce{Si2O5^{2-}})_n$ 2D sheets (clays, talc, mica).
- **$4$ shared O:** $(\ce{SiO2})_n$ 3D network (quartz); substituting $\ce{Al^{3+}}$ for $\ce{Si^{4+}}$ creates anionic microporous **zeolites** used in water softening and shape-selective catalysis.

For $\ce{Pb}$ ($[\mathrm{Xe}]4f^{14}5d^{10}6s^2 6p^2$), poor shielding by $4f/5d$ plus relativistic $6s$ contraction leaves $6s^2$ reluctant to oxidize: thus $\ce{Sn^{2+}}$ is a **reducing agent** ($\ce{Sn^{2+} -> Sn^{4+}}$), whereas $\ce{Pb^{IV}O2}$ is a **powerful oxidizing agent** ($\ce{PbO2 -> Pb^{2+}}$, driving the lead-acid battery.).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-21-3-1',
          number: 'Example 21.3.1',
          title: 'Determining Silicate Formula & Lead-Acid Redox Thermodynamics',
          promptTex: String.raw`(a) A silicate sheet has each $\ce{SiO4}$ tetrahedron sharing **$3$ of its $4$ oxygen vertices** with neighbors (leaving $1$ unshared terminal oxygen). Verify its repeating empirical formula $(\ce{Si_xO_y})^{z-}$. (b) Contrast the redox spontaneity of $\ce{Sn^{2+}}$ vs. $\ce{PbO2}$ using $E^\circ(\ce{Sn^{4+}/Sn^{2+}}) = +0.15\;\mathrm{V}$ and $E^\circ(\ce{PbO2/PbSO4}) = +1.69\;\mathrm{V}$.`,
          stepsNote: String.raw`Each shared oxygen counts as $\dfrac{1}{2}$ per $\ce{Si}$; each unshared oxygen counts as $1$.`,
          solutionTex: String.raw`(a) Oxygen atoms per $\ce{Si}$: $1\;(\text{unshared}) + 3\times \dfrac{1}{2}\;(\text{shared}) = 2.5$.
Doubling to clear the half-integer gives $\ce{Si2O5}$. With $\ce{Si(+4)}$ and $\ce{O(-2)}$, net charge $= 2(+4) + 5(-2) = -2$, giving repeating unit **$(\ce{Si2O5^{2-}})_n$**.
(b) Low $E^\circ(+0.15\;\mathrm{V})$ means $\ce{Sn^{2+}}$ readily oxidizes to $\ce{Sn^{4+}}$ ($\ce{Sn^{4+}}$ is stable), whereas $+1.69\;\mathrm{V}$ makes $\ce{PbO2}$ ($\ce{Pb^{4+}}$) an aggressive oxidant striving to drop down to $\ce{Pb^{2+}}$: the classic **inert-pair effect**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-21-3-1',
          number: '21.3',
          title: 'Aluminosilicate Zeolite Charge Balance',
          difficulty: 'Foundational',
          promptTex: String.raw`If a 3D $\ce{SiO2}$ quartz network replaces one out of every four $\ce{Si^{4+}}$ centers with $\ce{Al^{3+}}$, what empirical formula and balancing $\ce{Na^+}$ stoichiometry results per $(\ce{AlSi3O8})$ unit?`,
          hintTex: String.raw`Each $\ce{Al^{3+}}$ replacing $\ce{Si^{4+}}$ introduces a $-1$ lattice charge.`,
          solutionTex: String.raw`Replacing $1\;\ce{Si^{4+}}$ in $\ce{Si4O8}$ with $\ce{Al^{3+}}$ gives $(\ce{AlSi3O8})^-$, balanced by **$1\;\ce{Na^+}$** ($\ce{NaAlSi3O8}$, albite / zeolite framework).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Silicate Sharing Stoichiometry',
          formulaTex: String.raw`\mathrm{O/Si} = N_{\mathrm{terminal}} + \dfrac{1}{2}N_{\mathrm{bridging}} \qquad (N_{\mathrm{terminal}} + N_{\mathrm{bridging}} = 4)`,
          conditionNote: 'Generates SiO4^4- (4.0), Si2O7^6- (3.5), SiO3^2- (3.0), Si2O5^2- (2.5), SiO2 (2.0).',
        },
      ],
      commonMistakes: [
        'Drawing SiO2 as discrete linear O=Si=O molecules like CO2; Si forms extended 3D tetrahedral networks.',
      ],
    },
  ],
};

export default chapter;
