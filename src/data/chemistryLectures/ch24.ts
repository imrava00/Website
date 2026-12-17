import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 24,
  title: 'Complex Ions and Coordination Compounds',
  subtitle: 'Werner coordination theory, ligand denticity, chelate effect, and geometric/optical isomerism; Crystal Field Theory (O_h, T_d, D_4h), CFSE, high/low spin states, Jahn–Teller distortions, d–d colors, and HSAB substitution kinetics.',
  sections: [
    {
      id: 'chem-24-1',
      chapterNumber: 24,
      sectionCode: '24.1',
      title: 'Werner’s Coordination Theory, Ligands, Chelate Effect, and Isomerism',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-5', 'chem-18-3', 'chem-23-1'],
      learningObjectives: [
        String.raw`Distinguish primary valence (**oxidation state**) from secondary valence (**coordination number** $\mathrm{CN}$) and write/name IUPAC coordination formulas.`,
        String.raw`Classify monodentate, bidentate ($\ce{en}$, $\ce{ox^{2-}}$), and hexadentate ($\ce{EDTA^{4-}}$) ligands, and explain the entropically driven **chelate effect** ($\Delta_{\mathrm{r}} S^\circ > 0$).`,
        String.raw`Identify **structural isomers** (ionization, hydrate, linkage, coordination) and **stereoisomers** (cis/trans, fac/mer, and chiral $\Lambda/\Delta$ optical enantiomers).`,
      ],
      overviewTex: String.raw`Alfred Werner proved that metal salts like $\ce{CoCl3\cdot 6NH3}$ form discrete inner-sphere **coordination complexes** ($[\ce{Co(NH3)6}]^{3+}$) surrounded by outer-sphere counterions. Multidentate **chelating ligands** ($\ce{en}$, $\ce{EDTA^{4-}}$) bind orders of magnitude more tightly than monodentate analogs because displacing multiple coordinated $\ce{H2O}$ molecules creates a large **entropy gain**, while $4$- and $6$-coordinate geometries exhibit rich geometric and chiral isomerism.`,
      lectureBlocks: [
        {
          id: 'chem-24-1-werner-isomers',
          heading: '1. Coordination Geometry, Chelate Entropy & Stereoisomerism',
          bodyTex: String.raw`- **$\mathrm{CN}=4$:** Tetrahedral ($T_d$: $d^0, d^{10}$, $\ce{[CoCl4]^{2-}}$) vs. Square-planar ($D_{4h}$: $d^8$ $\ce{Pt^{II}, Pd^{II}, Au^{III}}$; supports **cis/trans** isomerism like cisplatin $\text{cis-}[\ce{Pt(NH3)2Cl2}]$.).
- **$\mathrm{CN}=6$ (Octahedral):**
  - $[\ce{MA4B2}]$: **cis** ($90^\circ$ $B\text{–}M\text{–}B$) vs. **trans** ($180^\circ$ $B\text{–}M\text{–}B$).
  - $[\ce{MA3B3}]$: **fac** (three $B$ ligands share one triangular face, all $90^\circ$) vs. **mer** (one $B\text{–}M\text{–}B$ $180^\circ$ meridian).
  - $[\ce{M(en)3}]^{n+}$ and $\text{cis-}[\ce{M(en)2X2}]^{n+}$: lack any mirror plane or inversion center $\implies$ non-superimposable **optical enantiomers** ($\Delta$ and $\Lambda$).

Replacing six monodentate ligands by one hexadentate $\ce{EDTA^{4-}}$ increases free particle count from $2 \to 7$, producing the large thermodynamic **chelate effect** ($\Delta_{\mathrm{r}} S^\circ \gg 0$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-24-1-1',
          number: 'Example 24.1.1',
          title: 'Werner Precipitation Titration & Isomer Counting in [Co(en)2Cl2]+',
          promptTex: String.raw`(a) Two isomers of $\ce{CoCl3\cdot 5NH3\cdot H2O}$ give $3\;\mathrm{mol}\;\ce{AgCl(s)}$ vs. $2\;\mathrm{mol}\;\ce{AgCl(s)}$ per mole of complex upon treatment with cold aqueous $\ce{AgNO3}$. Write their coordination formulas and identify the isomer type. (b) Enumerate all stereoisomers of $[\ce{Co(en)2Cl2}]^+$, stating which are optically active.`,
          stepsNote: String.raw`Only **outer-sphere** (uncoordinated) $\ce{Cl^-}$ precipitates immediately with cold $\ce{AgNO3}$.`,
          solutionTex: String.raw`(a) Precipitating $3\;\mathrm{Cl^-}$ puts all three chlorides outside the octahedron: $[\ce{Co(NH3)5(H2O)}]\ce{Cl3}$. Precipitating $2\;\mathrm{Cl^-}$ puts one chloride inside: $[\ce{Co(NH3)5Cl}]\ce{Cl2\cdot H2O}$ (**hydrate / coordination-sphere isomers**).
(b) $[\ce{Co(en)2Cl2}]^+$ has **three** stereoisomers total:
1. **trans**-$[\ce{Co(en)2Cl2}]^+$ (contains mirror planes and inversion center $i \implies$ achiral, optically inactive).
2 & 3. **cis**-$[\ce{Co(en)2Cl2}]^+$ lacks all improper rotation axes ($S_n$) and exists as a chiral **$\Delta/\Lambda$ enantiomeric pair** (both optically active).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-24-1-1',
          number: '24.1',
          title: 'Chelate Effect Thermodynamics of Ni(II) Complexes',
          difficulty: 'Foundational',
          promptTex: String.raw`For $[\ce{Ni(H2O)6}]^{2+} + 6\;\ce{NH3} \rightleftharpoons [\ce{Ni(NH3)6}]^{2+} + 6\;\ce{H2O}$ ($\log\beta_6 = 8.6$) vs. $+ 3\;\ce{en} \rightleftharpoons [\ce{Ni(en)3}]^{2+} + 6\;\ce{H2O}$ ($\log\beta_3 = 18.3$), explain why $\beta_3(\ce{en})$ is nearly $10^{10}$ times larger despite both complexes having six $\ce{Ni-N}$ bonds.`,
          hintTex: String.raw`Count net change in moles of dissolved species $\Delta n_{\mathrm{solute}}$ for each reaction.`,
          solutionTex: String.raw`With $6\;\ce{NH3}$, $7 \to 7$ particles ($\Delta S^\circ \approx 0$); with $3\;\ce{en}$, $4 \to 7$ particles ($\Delta S^\circ \gg 0$), lowering $\Delta G^\circ$ by $-T\Delta S^\circ \approx -55\;\mathrm{kJ\cdot mol^{-1}}$ (**chelate effect**).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Chelate Entropy Advantage',
          formulaTex: String.raw`\Delta G^\circ_{\mathrm{chelate}} = \Delta H^\circ - T\Delta S^\circ \ll 0 \quad (\Delta n_{\mathrm{particles}} > 0)`,
          conditionNote: 'Maximized for strain-free 5- and 6-membered chelate rings.',
        },
      ],
      commonMistakes: [
        'Drawing trans-[Co(en)2Cl2]+ as chiral; it has inversion and mirror symmetry; ONLY the cis isomer is chiral.',
      ],
    },
    {
      id: 'chem-24-2',
      chapterNumber: 24,
      sectionCode: '24.2',
      title: 'Crystal Field Theory: Octahedral/Tetrahedral/Square-Planar Splitting, CFSE, and Spin States',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-5', 'chem-8-6', 'chem-23-1', 'chem-24-1'],
      toolConnections: [
        {
          pageId: 'crystal-field',
          label: 'Crystal Field Splitting & Spin-State Explorer',
          context: 'Inspect d-orbital energy diagrams across Oh, Td, and D4h, spin pairing, and magnetic moments.',
        },
      ],
      mathConnections: [
        {
          sectionId: '11-2',
          sectionCode: '11.2',
          label: 'Rotated d-Orbital Tensors',
          context: 'Transform quadratic d-orbital harmonics under octahedral and tetrahedral ligand fields.',
        },
      ],
      learningObjectives: [
        String.raw`Derive $O_h$ ($t_{2g} = -\dfrac{2}{5}\Delta_o$, $e_g = +\dfrac{3}{5}\Delta_o$) and inverted $T_d$ ($\Delta_t \approx \dfrac{4}{9}\Delta_o$) crystal-field splittings from axial vs. diagonal orbital lobes, preserving the **barycenter**.`,
        String.raw`Compute **Crystal Field Stabilization Energy ($\mathrm{CFSE}$)** and compare $\Delta_o$ vs. spin-pairing energy $P$ to predict **high-spin** vs. **low-spin** configurations for $d^4\text{–}d^7$ octahedral complexes.`,
        String.raw`Use the **spectrochemical series** ($\ce{I^- < Br^- < Cl^- < F^- < H2O < NH3 < en < CN^- < CO}$) alongside $4d/5d$ metal trends ($\Delta_o$ increases $\sim 50\%$ down a group) and square-planar $D_{4h}$ splitting.`,
      ],
      overviewTex: String.raw`**Crystal Field Theory (CFT)** explains transition-metal color, magnetism, and geometry distortions in one stroke: surrounding ligands break the $5$-fold degeneracy of metal $d$ orbitals according to spatial repulsion. Orbitals pointing directly at octahedral ligands ($d_{x^2-y^2}, d_{z^2}$ in $e_g$) rise by $+0.6\Delta_o$, while off-axis orbitals ($d_{xy}, d_{xz}, d_{yz}$ in $t_{2g}$) drop by $-0.4\Delta_o$, creating the exact energy competition between $\Delta_o$ and pairing energy $P$.`,
      lectureBlocks: [
        {
          id: 'chem-24-2-cft',
          heading: '1. Barycenter Conservation, CFSE & High-Spin vs. Low-Spin Switching',
          bodyTex: String.raw`In an **octahedral ($O_h$)** field:
\begin{equation}
\mathrm{CFSE}(t_{2g}^x e_g^y) = (-0.4\,x + 0.6\,y)\,\Delta_o + \Delta n_{\mathrm{pair}} P.
\end{equation}
- **$d^1, d^2, d^3, d^8, d^9, d^{10}$:** Have only **one** ground-state spin configuration regardless of $\Delta_o$.
- **$d^4, d^5, d^6, d^7$:**
  - **Weak-field ($\Delta_o < P$, e.g. $\ce{F^-, H2O}$ on $3d$):** Maximize unpaired spins (**high spin**).
  - **Strong-field ($\Delta_o > P$, e.g. $\ce{CN^-, CO}$, or ANY $4d/5d$ metal.):** Pair electrons in $t_{2g}$ first (**low spin**).

In **tetrahedral ($T_d$)** complexes, the $t_2$ ($d_{xy},d_{xz},d_{yz}$) set points closer to ligands than $e$ ($d_{z^2},d_{x^2-y^2}$), inverting splitting with only $\Delta_t \approx \dfrac{4}{9}\Delta_o$, so $T_d$ $3d$ complexes are **virtually always high spin**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-24-2-1',
          number: 'Example 24.2.1',
          title: 'CFSE, Unpaired Spins, and Spin-Only Moment of [Fe(H2O)6]2+ vs. [Fe(CN)6]4−',
          promptTex: String.raw`Both $[\ce{Fe(H2O)6}]^{2+}$ and $[\ce{Fe(CN)6}]^{4-}$ contain $d^6\;\ce{Fe(II)}$. Using the spectrochemical series, assign their $t_{2g}^x e_g^y$ configurations, compute their $\mathrm{CFSE}$ (in $\Delta_o$ and $P$ relative to a free spherical field), and calculate $\mu_{\mathrm{so}}$.`,
          stepsNote: String.raw`Notice $\ce{H2O}$ is weak-field for $\ce{Fe^{2+}}$ ($\Delta_o < P$) whereas $\ce{CN^-}$ is strong-field ($\Delta_o > P$).`,
          solutionTex: String.raw`- **$[\ce{Fe(H2O)6}]^{2+}$ (high-spin $d^6$):** $t_{2g}^4 e_g^2$, **$n = 4$** unpaired $e^-$:
  $$\mathrm{CFSE} = (-0.4\times 4 + 0.6\times 2)\Delta_o = -0.4\,\Delta_o\quad (\text{1 pair, same as spherical}), \qquad \mu_{\mathrm{so}} = \sqrt{4(6)} = 4.90\;\mu_B.$$
- **$[\ce{Fe(CN)6}]^{4-}$ (low-spin $d^6$):** $t_{2g}^6 e_g^0$, **$n = 0$** unpaired $e^-$ (**diamagnetic.**):
  $$\mathrm{CFSE} = (-0.4\times 6)\Delta_o + 2P = -2.4\,\Delta_o + 2P, \qquad \mu_{\mathrm{so}} = 0\;\mu_B.$$
Notice $2$ extra electron pairs form in $t_{2g}^6$ compared with high-spin $t_{2g}^4 e_g^2$, so low spin wins whenever $\Delta_o > P$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-24-2-1',
          number: '24.2',
          title: 'Octahedral vs. Tetrahedral Preference & 4d Spin States',
          difficulty: 'Foundational',
          promptTex: String.raw`Assign the spin state (high vs. low) and number of unpaired electrons for (a) $[\ce{CoF6}]^{3-}$ ($3d^6$), (b) $[\ce{Rh(NH3)6}]^{3+}$ ($4d^6$), and (c) $[\ce{CoCl4}]^{2-}$ ($T_d$, $3d^7$).`,
          hintTex: String.raw`Remember ALL $4d$ and $5d$ $O_h$ complexes are low spin, while $T_d$ complexes have $\Delta_t < P$ (high spin).`,
          solutionTex: String.raw`(a) High spin ($n=4$); (b) **low spin** ($n=0$, $4d$ large $\Delta_o$); (c) $e^4 t_2^3$ **high spin** ($n=3$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Octahedral CFSE',
          formulaTex: String.raw`\mathrm{CFSE} = (-0.4\,n_{t_{2g}} + 0.6\,n_{e_g})\,\Delta_o`,
          conditionNote: 'Tetrahedral complexes invert signs and scale down: Δ_t ≈ (4/9)Δ_o.',
        },
      ],
      commonMistakes: [
        'Forgetting that 4d and 5d octahedral complexes (like Rh(III), Ir(III), Pt(IV)) are ALWAYS low spin even with moderate ligands like Cl− or NH3.',
      ],
    },
    {
      id: 'chem-24-3',
      chapterNumber: 24,
      sectionCode: '24.3',
      title: 'Color, Jahn–Teller Distortions, HSAB Bonding, and Substitution Reactivity',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-24-2'],
      toolConnections: [
        {
          pageId: 'crystal-field',
          label: 'Crystal Field Splitting & Spin-State Explorer',
          context: 'Convert λ_max absorption wavelengths directly into Δ_o and complementary observed colors.',
        },
        {
          pageId: 'hsab',
          label: 'Hard & Soft Acids and Bases (HSAB)',
          context: 'Quantify metal–ligand hardness matching and frontier-orbital vs. charge control.',
        },
      ],
      mathConnections: [
        {
          sectionId: '10-4',
          sectionCode: '10.4',
          label: 'Klopman–Salem Perturbation Bounds',
          context: 'Split Lewis acid–base stabilization into hard electrostatic vs. soft frontier terms.',
        },
      ],
      learningObjectives: [
        String.raw`Convert $\mathrm{UV\text{–}Vis}$ $d\text{–}d$ absorption peak $\lambda_{\max}$ into crystal-field splitting $\Delta_o = \dfrac{N_A h c}{\lambda_{\max}}$ and predict **complementary color** using the color wheel.`,
        String.raw`Predict **Jahn–Teller tetragonal elongation** whenever an octahedral $e_g$ level is unequally occupied (especially $d^9$ $\ce{Cu^{2+}}$, high-spin $d^4$, low-spin $d^7$).`,
        String.raw`Connect **HSAB** matching and CFSE barriers to kinetic **lability vs. inertness** (e.g., inert $d^3$ $\ce{Cr^{3+}}$ and low-spin $d^6$ $\ce{Co^{3+}}$ vs. labile $d^9$ $\ce{Cu^{2+}}$).`,
      ],
      overviewTex: String.raw`Because $\Delta_o$ matches visible photon energies ($170\text{–}300\;\mathrm{kJ\cdot mol^{-1}}$), $d^1\text{–}d^9$ complexes absorb a photon to promote $t_{2g} \to e_g$ and transmit the **complementary color**. Unequally occupied $e_g$ orbitals spontaneously elongate axial bonds (**Jahn–Teller theorem**), while frontier orbital matching (**HSAB**) and loss of $\mathrm{CFSE}$ in the transition state determine whether a complex exchanges ligands in microseconds or years.

\chemdiagram{ps026-acrolein-diagram}`,
      lectureBlocks: [
        {
          id: 'chem-24-3-color-jt-hsab',
          heading: '1. Complementary Color Wheel, Jahn–Teller Elongation & Inertness',
          bodyTex: String.raw`A complex absorbing red ($650\;\mathrm{nm}$, small $\Delta_o$) appears **green**; one absorbing violet ($400\;\mathrm{nm}$, large $\Delta_o$) appears **yellow**. Converting peak wavelength $\lambda_{\max}$ to molar splitting:
\begin{equation}
\Delta_o\;(\mathrm{kJ\cdot mol^{-1}}) = \dfrac{N_A h c}{\lambda_{\max}} = \dfrac{1.196\times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}}{\lambda_{\max}\;(\mathrm{nm})}.
\end{equation}
In **Jahn–Teller distortion**, a $d^9$ octahedral ion like $[\ce{Cu(H2O)6}]^{2+}$ ($t_{2g}^6 e_g^3$) puts two electrons in $d_{z^2}$ and one in $d_{x^2-y^2}$, **elongating axial ligands** along $z$ to lower $d_{z^2}$ energy cleanly.

Kinetically, complexes with large $\mathrm{CFSE}$ drops upon passing through a $5$-coordinate or $7$-coordinate transition state, specifically **$d^3$ ($\ce{Cr^{3+}}$)** and **low-spin $d^6$ ($\ce{Co^{3+}, Ru^{2+}}$)**, are **inert** (slow ligand exchange), whereas Jahn–Teller-distorted $d^9$ $\ce{Cu^{2+}}$ is ultra-**labile**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-24-3-1',
          number: 'Example 24.3.1',
          title: 'Extracting Δ_o from [Ti(H2O)6]3+ Absorption & Jahn–Teller in Cu2+',
          promptTex: String.raw`(a) Aqueous $[\ce{Ti(H2O)6}]^{3+}$ ($d^1$) exhibits a broad absorption band centered at $\lambda_{\max} = 493\;\mathrm{nm}$ (green–blue). Predict its observed solution color and calculate $\Delta_o$ in $\mathrm{kJ\cdot mol^{-1}}$ and $\mathrm{cm^{-1}}$. (b) Why are axial $\ce{Cu-O}$ bonds ($238\;\mathrm{pm}$) in $[\ce{Cu(H2O)6}]^{2+}$ markedly longer than equatorial $\ce{Cu-O}$ bonds ($197\;\mathrm{pm}$)?`,
          stepsNote: String.raw`Wavenumber $\tilde{\nu} = \dfrac{1}{\lambda\;(\mathrm{cm})} = \dfrac{10^7}{\lambda\;(\mathrm{nm})}$.`,
          solutionTex: String.raw`(a) Absorbing green–blue ($493\;\mathrm{nm}$) transmits the complementary **red–violet (purple)** color.
$$\tilde{\nu} = \dfrac{10^7}{493} = 20\,280\;\mathrm{cm^{-1}}, \qquad \Delta_o = \dfrac{1.196\times 10^5}{493} = 243\;\mathrm{kJ\cdot mol^{-1}}.$$
(b) $[\ce{Cu(H2O)6}]^{2+}$ is $d^9$ ($t_{2g}^6 e_g^3$), creating electronic degeneracy between $(d_{z^2})^2(d_{x^2-y^2})^1$ and $(d_{z^2})^1(d_{x^2-y^2})^2$. **Jahn–Teller** $z$-axis elongation stabilizes $(d_{z^2})^2(d_{x^2-y^2})^1$ by $1\delta_1/2$, breaking degeneracy and stretching the two axial water ligands.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-24-3-1',
          number: '24.3',
          title: 'HSAB Pairing & Kinetic Inertness',
          difficulty: 'Foundational',
          promptTex: String.raw`Why does soft $\ce{Hg^{2+}}$ bind $\ce{I^-}$ and thiolates ($\ce{R-S^-}$) vastly more strongly than $\ce{F^-}$, whereas hard $\ce{Al^{3+}}$ prefers $\ce{F^-}$ and $\ce{O}$-donors?`,
          hintTex: String.raw`Apply Pearson's **HSAB principle**: hard–hard electrostatic vs. soft–soft covalent frontier orbital overlap.`,
          solutionTex: String.raw`Hard $\ce{Al^{3+}}$ (high charge, tiny non-polarizable core) matches hard $\ce{F^-}$ ionically; soft $\ce{Hg^{2+}}$ (large, polarizable $5d^{10}$ shell) matches soft $\ce{I^-}/\ce{RS^-}$ via strong covalent frontier-orbital overlap.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Spectroscopic Crystal-Field Splitting',
          formulaTex: String.raw`\Delta_o = \dfrac{N_A h c}{\lambda_{\max}} = \dfrac{1.196\times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}}{\lambda_{\max}\;(\mathrm{nm})}`,
          conditionNote: 'Valid directly for d^1 (Ti3+) and d^9 (Cu2+); multi-electron spectra include Racah repulsion.',
        },
      ],
      commonMistakes: [
        'Assuming a complex appears the SAME color as the light it absorbs; it exhibits the COMPLEMENTARY color.',
        'Confusing thermodynamic stability (large K_f) with kinetic inertness (slow ligand substitution).',
      ],
    },
  ],
};

export default chapter;
