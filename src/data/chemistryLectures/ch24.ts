import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 24,
  title: 'Complex Ions and Coordination Compounds',
  subtitle: 'Werner coordination theory, IUPAC nomenclature, ligand denticity, and the chelate effect; structural, geometric, and chiral optical isomerism; Crystal Field Theory (Oh, Td, D4h), CFSE, high/low spin, and spinels; Ligand Field MO Theory and Jahn-Teller distortions; UV-Vis d-d spectroscopy, selection rules, and charge transfer; and HSAB, substitution kinetics, the trans effect, and electron transfer.',
  sections: [
    {
      id: 'chem-24-1',
      chapterNumber: 24,
      sectionCode: '24.1',
      title: String.raw`Werner's Coordination Theory, IUPAC Nomenclature, Ligand Denticity, and the Chelate Effect`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-10-5', 'chem-16-6', 'chem-18-3', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Complexation & EDTA Conditional Speciation',
          context: String.raw`Track $\mathrm{pH}$-dependent $\alpha_{\ce{Y^{4-}}}$ fractions governing conditional $\ce{EDTA^{4-}}$ metal-chelate stability.`,
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **primary valence** (metal oxidation state) from **secondary valence** (coordination number $\mathrm{CN}$) in Alfred Werner's theory, and apply systematic **IUPAC nomenclature** to cationic, neutral, and anionic complexes.`,
        String.raw`Classify monodentate, ambidentate ($\ce{NO2-}$, $\ce{SCN-}$), bidentate ($\ce{en}$, $\ce{ox^{2-}}$, $\ce{bpy}$), hexadentate ($\ce{EDTA^{4-}}$), and macrocyclic (porphyrin) ligands along with common coordination geometries ($\mathrm{CN} = 2, 4, 5, 6$).`,
        String.raw`Quantify the entropically driven **chelate effect** ($\Delta_{\mathrm{r}} S^\circ > 0$), stepwise ($K_n$) vs. cumulative ($\beta_n$) formation constants, and **conditional $\ce{EDTA^{4-}}$ formation constants** ($K_f' = \alpha_{\ce{Y^{4-}}} K_f$).`,
      ],
      overviewTex: String.raw`In 1893, Alfred Werner resolved the puzzling stoichiometry of metal-amine salts ($\ce{CoCl3\cdot 6 NH3}$ through $\ce{CoCl3\cdot 3 NH3}$) by proposing that metal cations possess two valences: an oxidation state satisfied by anions and a directional **coordination number ($\mathrm{CN}$)** satisfied by Lewis-base **ligands** bound inside an **inner coordination sphere**. Replacing monodentate ligands with multidentate **chelates** ($\ce{en}$, $\ce{EDTA^{4-}}$) confers substantial entropic stability that underpins analytical titrations, heavy-metal detoxification, and metalloprotein active sites.`,
      lectureBlocks: [
        {
          id: 'chem-24-1-b1',
          heading: String.raw`1. Werner's Coordination Theory and Systematic IUPAC Nomenclature`,
          bodyTex: String.raw`Werner distinguished ligands bound covalently inside the **inner coordination sphere** (written in square brackets $[\cdots]$) from ionic counterions in the **outer sphere** using two diagnostic experiments: **molar electrical conductivity** (counting total ions per formula unit) and **cold $\ce{AgNO3}$ precipitation** (precipitating only uncoordinated outer-sphere $\ce{Cl-}$):

$$\begin{array}{llll}
\hline
\textbf{Empirical Formula} & \textbf{Werner Formulation} & \textbf{Total Ions} & \text{Moles }\ce{AgCl}\text{ Precipitated} \\
\hline
\ce{CoCl3\cdot 6 NH3}\;(\text{yellow}) & \ce{[Co(NH3)6]Cl3} & 4\;(1:3) & 3 \\
\ce{CoCl3\cdot 5 NH3}\;(\text{purple}) & \ce{[Co(NH3)5Cl]Cl2} & 3\;(1:2) & 2 \\
\ce{CoCl3\cdot 4 NH3}\;(\text{green/violet}) & \ce{[Co(NH3)4Cl2]Cl} & 2\;(1:1) & 1 \\
\ce{CoCl3\cdot 3 NH3}\;(\text{neutral}) & \ce{[Co(NH3)3Cl3]} & 0\;(\text{nonelectrolyte}) & 0 \\
\hline
\end{array}$$

**IUPAC Naming Rules (in exact order):**
1. Name the **cation first**, then the **anion** (separated by a space).
2. Inside the complex ion, list **ligands in alphabetical order** (ignoring multiplying prefixes like **di-** or **tris-**), followed by the **metal name** and its **Roman-numeral oxidation state** in parentheses.
3. **Anionic ligand names** end in **-o** ($\ce{Cl-}$ chlorido/chloro, $\ce{CN-}$ cyanido/cyano, $\ce{OH-}$ hydroxido, $\ce{C2O4^{2-}}$ oxalato); **neutral ligands** keep their molecule names except four special cases: $\ce{H2O}$ (**aqua**), $\ce{NH3}$ (**ammine**), $\ce{CO}$ (**carbonyl**), and $\ce{NO}$ (**nitrosyl**).
4. Use **di-, tri-, tetra-, penta-, hexa-** for simple ligands, and **bis-, tris-, tetrakis-** (with parentheses) for polydentate ligands or ligands already containing a numeric prefix (e.g., **tris(ethylenediamine)**).
5. If the complex ion is **anionic**, add **-ate** to the metal stem (using Latin roots for $\ce{Fe}$ **ferrate**, $\ce{Cu}$ **cuprate**, $\ce{Ag}$ **argentate**, $\ce{Au}$ **aurate**, $\ce{Pb}$ **plumbate**, $\ce{Sn}$ **stannate**). Example: $\ce{K4[Fe(CN)6]}$ is **potassium hexacyanidoferrate(II)**.`,
        },
        {
          id: 'chem-24-1-b2',
          heading: String.raw`2. Ligand Denticity, Donor Atoms, and Coordination Geometries`,
          bodyTex: String.raw`The **denticity ($\kappa$)** of a ligand is the number of donor atoms it binds simultaneously to a single metal center:
- **Monodentate ($\kappa^1$):** $\ce{H2O}$, $\ce{NH3}$, $\ce{Cl-}$, $\ce{CN-}$, $\ce{CO}$, $\ce{PPh3}$. **Ambidentate** ligands can bind through either of two donor atoms (e.g., $\ce{NO2-}$ via $\ce{N}$ as $\kappa N$-nitro or via $\ce{O}$ as $\kappa O$-nitrito; $\ce{SCN-}$ via $\ce{S}$ or $\ce{N}$).
- **Bidentate ($\kappa^2$):** Ethylenediamine ($\ce{H2N-CH2-CH2-NH2}$, $\mathrm{en}$), oxalate ($\ce{C2O4^{2-}}$, $\mathrm{ox}^{2-}$), $2,2'$-bipyridine ($\mathrm{bpy}$), and acetylacetonate ($\mathrm{acac}^-$), forming strain-free **$5$- or $6$-membered chelate rings**.
- **Hexadentate ($\kappa^6$) and Macrocyclic:** Ethylenediaminetetraacetate ($\ce{EDTA^{4-}}$, $\mathrm{Y}^{4-}$) wraps completely around a metal via $2\;\ce{N} + 4\;\ce{O}$ donors into five $5$-membered rings, sequestering $\ce{Ca^{2+}}$, $\ce{Mg^{2+}}$, and toxic $\ce{Pb^{2+}}$. Rigid **macrocycles** (tetradentate **porphyrin** in heme/chlorophyll, **18-crown-6**) add extra **pre-organization stabilization** (**macrocyclic effect**).

**Common Coordination Numbers ($\mathrm{CN}$) and Geometries:**
- $\mathrm{CN} = 2$: **Linear** ($d^{10}$ $\ce{[Ag(NH3)2]+}$, $\ce{[Au(CN)2]-}$, $\ce{[CuCl2]-}$).
- $\mathrm{CN} = 4$: **Tetrahedral ($T_d$)** (sterically bulky ligands or $d^0, d^5, d^{10}$, e.g., $\ce{[CoCl4]^{2-}}$, $\ce{[Zn(NH3)4]^{2+}}$) vs. **Square planar ($D_{4h}$)** (low-spin $d^8$: $\ce{Pt^{II}, Pd^{II}, Au^{III}, Rh^{I}, Ir^{I}}$, and $\ce{[Ni(CN)4]^{2-}}$).
- $\mathrm{CN} = 5$: **Trigonal bipyramidal ($D_{3h}$)** ($\ce{Fe(CO)5}$) vs. **Square pyramidal ($C_{4v}$)** ($\ce{[VO(acac)2]}$), nearly degenerate and rapidly interconverting via **Berry pseudorotation**.
- $\mathrm{CN} = 6$: **Octahedral ($O_h$)** (by far the most common transition-metal geometry across $d^0\text{ to }d^{10}$).`,
        },
        {
          id: 'chem-24-1-b3',
          heading: String.raw`3. Stepwise Equilibria, the Chelate Effect, and Conditional $\ce{EDTA^{4-}}$ Stability`,
          bodyTex: String.raw`Metal-ligand complexation proceeds stepwise with individual constants $K_1, K_2, \dots, K_n$ whose product equals the **overall (cumulative) formation constant $\beta_n$**:
$$K_i = \dfrac{[\ce{ML}_i]}{[\ce{ML}_{i-1}][\ce{L}]}, \qquad \beta_n = \dfrac{[\ce{ML}_n]}{[\ce{M}][\ce{L}]^n} = \prod_{i=1}^{n} K_i$$
Normally $K_1 > K_2 > \dots > K_n$ due to statistical site availability and increasing steric/electrostatic repulsion.

**The Thermodynamic Chelate Effect:** Replacing monodentate ligands with chelating ligands of identical donor atoms boosts $\beta$ by many orders of magnitude ($\log\beta_6 = 8.61$ for $\ce{[Ni(NH3)6]^{2+}}$ vs. $\log\beta_3 = 18.28$ for $\ce{[Ni(en)3]^{2+}}$):
$$\ce{[Ni(NH3)6]^{2+}(aq) + 3 en(aq) <=> [Ni(en)3]^{2+}(aq) + 6 NH3(aq)}, \qquad \Delta n_{\mathrm{solute}} = 7 - 4 = +3$$
Because the six $\ce{Ni-N}$ bonds have nearly identical bond enthalpy ($\Delta_{\mathrm{r}} H^\circ \approx -17\;\mathrm{kJ\cdot mol^{-1}}$), the overwhelming driving force ($\Delta_{\mathrm{r}} G^\circ = -55.2\;\mathrm{kJ\cdot mol^{-1}}$) is **translational entropy** ($\Delta_{\mathrm{r}} S^\circ = +128\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) from liberating three net free molecules into solution.

**Conditional Formation Constants for $\ce{EDTA^{4-}}$ Titrations:** Because $\ce{H4Y}$ is a polyprotic acid, only the fraction $\alpha_{\ce{Y^{4-}}}(\mathrm{pH}) = \dfrac{[\ce{Y^{4-}}]}{C_{\mathrm{EDTA}}}$ is fully deprotonated at a given $\mathrm{pH}$ (where $C_{\mathrm{EDTA}}$ is total unbound $\mathrm{EDTA}$ concentration). Defining the **conditional formation constant $K_f'$**:
$$K_f' = \alpha_{\ce{Y^{4-}}}(\mathrm{pH})\,K_f = \dfrac{[\ce{MY^{(n-4)+}}]}{[\ce{M^{n+}}]\,C_{\mathrm{EDTA}}}$$
Quantitative complexometric titration requires $K_f' \ge 10^8$, explaining why $\ce{Ca^{2+}}/\ce{Mg^{2+}}$ hardness titrations are buffered at $\mathrm{pH} = 10$ ($\alpha_{\ce{Y^{4-}}} = 0.35$) whereas ultra-strong $\ce{Fe^{3+}}$ ($K_f = 10^{25.1}$) can be titrated selectively even at $\mathrm{pH} = 2$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-24-1-ex1',
          number: '24.1.1',
          title: String.raw`Werner Precipitation Deduction and Systematic IUPAC Nomenclature`,
          promptTex: String.raw`(a) A chromium(III) salt of empirical composition $\ce{CrCl3\cdot 6 H2O}$ yields exactly $2.00\;\mathrm{mol}\;\ce{AgCl(s)}$ per mole of complex upon treatment with cold aqueous $\ce{AgNO3}$ and exhibits $1:2$ electrolyte conductivity. Write its Werner coordination formula and systematic IUPAC name. (b) Write the IUPAC name of $\ce{Na2[PtCl4]}$ and the formula of **pentaamminechloridocobalt(III) sulfate**.`,
          stepsNote: String.raw`Count outer-sphere $\ce{Cl-}$ from the $\ce{AgCl}$ precipitate, fill octahedral $\mathrm{CN} = 6$ with the remaining $\ce{Cl-}$ and $\ce{H2O}$, and put leftover $\ce{H2O}$ as lattice water of hydration.`,
          solutionTex: String.raw`(a) Precipitating $2\;\ce{Cl-}$ puts two chlorides outside the coordination sphere and one $\ce{Cl-}$ inside. Filling octahedral $\mathrm{CN} = 6$ requires $5\;\ce{H2O}$ inside, leaving $1\;\ce{H2O}$ as lattice hydration water:
$$\ce{[Cr(H2O)5Cl]Cl2\cdot H2O}$$
- **IUPAC name:** **pentaaquachloridochromium(III) chloride monohydrate** (alphabetical: **aqua** before **chlorido**).

(b)
- **$\ce{Na2[PtCl4]}$:** Anionic complex ($\ce{Pt^{2+}}$) $\implies$ **sodium tetrachloridoplatinate(II)**.
- **Pentaamminechloridocobalt(III) sulfate:** Complex cation is $\ce{[Co(NH3)5Cl]^{2+}}$ ($+3 - 1 = +2$), balanced $1:1$ by $\ce{SO4^{2-}} \implies$ **$\ce{[Co(NH3)5Cl]SO4}$**.`,
        },
        {
          id: 'chem-24-1-ex2',
          number: '24.1.2',
          title: String.raw`Quantifying the Enthalpy and Entropy of the Chelate Effect`,
          promptTex: String.raw`At $298.15\;\mathrm{K}$, formation of $\ce{[Ni(NH3)6]^{2+}}$ from $\ce{[Ni(H2O)6]^{2+}}$ has $\log\beta_6 = 8.61$ and $\Delta_{\mathrm{r}} H^\circ = -100.0\;\mathrm{kJ\cdot mol^{-1}}$, whereas formation of $\ce{[Ni(en)3]^{2+}}$ has $\log\beta_3 = 18.28$ and $\Delta_{\mathrm{r}} H^\circ = -117.0\;\mathrm{kJ\cdot mol^{-1}}$. Compute (a) $\Delta_{\mathrm{r}} G^\circ$ and $\Delta_{\mathrm{r}} S^\circ$ for each complex, and (b) the net $\Delta_{\mathrm{r}} G^\circ$, $\Delta_{\mathrm{r}} S^\circ$, and equilibrium constant ratio $\dfrac{\beta_3}{\beta_6}$ favoring the tris-chelate.`,
          stepsNote: String.raw`Use $\Delta_{\mathrm{r}} G^\circ = -2.3026\,R T \log\beta$ and $\Delta_{\mathrm{r}} S^\circ = \dfrac{\Delta_{\mathrm{r}} H^\circ - \Delta_{\mathrm{r}} G^\circ}{T}$.`,
          solutionTex: String.raw`(a) Using $2.3026\,R T = 5.708\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$:
- **$\ce{[Ni(NH3)6]^{2+}}$:**
$$\Delta_{\mathrm{r}} G^\circ = -(5.708)(8.61) = -49.1\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} S^\circ = \dfrac{-100.0 - (-49.1)}{0.29815} = -171\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
- **$\ce{[Ni(en)3]^{2+}}$:**
$$\Delta_{\mathrm{r}} G^\circ = -(5.708)(18.28) = -104.3\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} S^\circ = \dfrac{-117.0 - (-104.3)}{0.29815} = -42\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
(b) For the ligand-exchange chelation reaction $\ce{[Ni(NH3)6]^{2+} + 3 en <=> [Ni(en)3]^{2+} + 6 NH3}$:
$$\Delta\Delta G^\circ = -104.3 - (-49.1) = -55.2\;\mathrm{kJ\cdot mol^{-1}}, \qquad \Delta\Delta S^\circ = -42 - (-171) = +128\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$\dfrac{\beta_3}{\beta_6} = 10^{18.28 - 8.61} = 10^{9.67} = 4.68 \times 10^9$$
The entropy term $-T\Delta\Delta S^\circ = -38.2\;\mathrm{kJ\cdot mol^{-1}}$ supplies roughly $70\%$ of the nearly five-billion-fold chelate stabilization.`,
        },
        {
          id: 'chem-24-1-ex3',
          number: '24.1.3',
          title: String.raw`Conditional $\ce{EDTA^{4-}}$ Stability Constant and Water Hardness Assay`,
          promptTex: String.raw`For $\ce{Ca^{2+} + Y^{4-} <=> [CaY]^{2-}}$, $\log K_f = 10.65$ ($K_f = 4.47 \times 10^{10}$). At $\mathrm{pH} = 10.0$, the fully deprotonated fraction is $\alpha_{\ce{Y^{4-}}} = 0.35$. (a) Calculate the conditional formation constant $K_f'$ at $\mathrm{pH} = 10.0$ and confirm it exceeds the $10^8$ titration threshold. (b) If a $50.00\;\mathrm{mL}$ hard-water sample requires $18.40\;\mathrm{mL}$ of $0.0100\;\mathrm{mol\cdot L^{-1}}\;\mathrm{EDTA}$ to reach the Eriochrome Black T blue endpoint, calculate $[\ce{Ca^{2+}}]$ and the water hardness in $\mathrm{ppm}\;\ce{CaCO3}$ ($M_{\ce{CaCO3}} = 100.09\;\mathrm{g\cdot mol^{-1}}$).`,
          stepsNote: String.raw`$\mathrm{EDTA}$ always reacts with metal cations in an exact $1:1$ molar stoichiometry regardless of metal charge.`,
          solutionTex: String.raw`(a) Conditional formation constant at $\mathrm{pH} = 10.0$:
$$K_f' = \alpha_{\ce{Y^{4-}}}\,K_f = (0.35)(4.47 \times 10^{10}) = 1.56 \times 10^{10} \gg 10^8 \quad (\text{sharp endpoint})$$
(b) From $1:1$ $\ce{Ca^{2+}}:\mathrm{EDTA}$ stoichiometry:
$$[\ce{Ca^{2+}}] = \dfrac{(18.40\;\mathrm{mL})(0.0100\;\mathrm{mol\cdot L^{-1}})}{50.00\;\mathrm{mL}} = 3.680 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}}$$
Converting to $\mathrm{mg\;\ce{CaCO3}\cdot L^{-1}}$ ($\mathrm{ppm}\;\ce{CaCO3}$):
$$\text{Hardness} = (3.680 \times 10^{-3}\;\mathrm{mol\cdot L^{-1}})(100.09 \times 10^3\;\mathrm{mg\cdot mol^{-1}}) = 368.3\;\mathrm{ppm}\;\ce{CaCO3}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-1-pp1',
          number: '24.1.1',
          title: String.raw`Oxidation State, Coordination Number, and IUPAC Naming`,
          difficulty: 'Foundational',
          promptTex: String.raw`Determine the metal oxidation state, coordination number $\mathrm{CN}$, and systematic IUPAC name for: (a) $\ce{[Co(en)2(NO2)Cl]Br}$ ($\ce{NO2-}$ bound via $\ce{N}$), (b) $\ce{K3[Fe(C2O4)3]}$, and (c) $\ce{[Pt(NH3)2Cl2]}$.`,
          hintTex: String.raw`Count two donor atoms for each bidentate $\mathrm{en}$ or $\ce{C2O4^{2-}}$ ligand.`,
          solutionTex: String.raw`- (a) $\ce{Co(+3)}$, $\mathrm{CN} = 6$: **chloridobis(ethylenediamine)nitrocobalt(III) bromide** (or $\kappa N$-nitrito).
- (b) $\ce{Fe(+3)}$, $\mathrm{CN} = 6$: **potassium tris(oxalato)ferrate(III)**.
- (c) $\ce{Pt(+2)}$, $\mathrm{CN} = 4$: **diamminedichloridoplatinum(II)** (specify **cis-** or **trans-** for stereoisomers).`,
        },
        {
          id: 'chem-24-1-pp2',
          number: '24.1.2',
          title: String.raw`Why $5$-Membered Chelate Rings Outperform $4$- or $8$-Membered Rings`,
          difficulty: 'Standard',
          promptTex: String.raw`Compare $\ce{H2N-(CH2)_n-NH2}$ chelates of $\ce{Cu^{2+}}$ for $n = 2$ (ethylenediamine, $5$-membered ring) vs. $n = 3$ (propylenediamine, $6$-membered ring) vs. $n = 5$ ($8$-membered ring). Explain why $5$- and $6$-membered chelate rings exhibit the largest chelate stability while $8$-membered rings lose the chelate advantage.`,
          hintTex: String.raw`Balance ring angle strain (for small rings) against conformational entropy loss upon cyclizing a long floppy chain (for large rings).`,
          solutionTex: String.raw`A $5$-membered ring ($\mathrm{en}$) matches the $90^\circ$ octahedral $\ce{N-M-N}$ bite angle with minimal bond-angle strain ($\approx 109.5^\circ$ at $\ce{C}$ and $\ce{N}$) and low conformational freedom to lose upon closing. A $4$-membered ring incurs severe angle strain, whereas a long $n = 5$ tether loses substantial internal rotational entropy when forced to close into an $8$-membered ring (and is statistically more likely to bridge two different metals instead of chelating one).`,
        },
        {
          id: 'chem-24-1-pp3',
          number: '24.1.3',
          title: String.raw`Statistical Entropic Decline of Stepwise Formation Constants ($K_1 > K_2 > \dots > K_6$)`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider replacing six equivalent water sites on octahedral $\ce{[M(H2O)6]}$ by neutral monodentate ligands $\mathrm{L}$ with zero enthalpy change or steric repulsion between sites. At step $i$ ($\ce{[M(H2O)_{7-i}L_{i-1}] + L <=> [M(H2O)_{6-i}L_i] + H2O}$), there are $(7 - i)$ available water sites to enter and $i$ bound $\mathrm{L}$ ligands that can leave, so the purely statistical constant scales as $K_i \propto \dfrac{7 - i}{i}$. Compute the exact statistical ratio $\dfrac{K_1}{K_6}$ and show why $K_1 > K_2 > K_3 > K_4 > K_5 > K_6$ even without steric hindrance.`,
          hintTex: String.raw`Evaluate $f_i = \dfrac{7 - i}{i}$ for $i = 1, 2, 3, 4, 5, 6$ and divide $f_1$ by $f_6$.`,
          solutionTex: String.raw`Evaluating the site-degeneracy factor $f_i = \dfrac{7 - i}{i}$ across all six steps:
$$f_1 = \dfrac{6}{1} = 6, \quad f_2 = \dfrac{5}{2} = 2.5, \quad f_3 = \dfrac{4}{3} = 1.33, \quad f_4 = \dfrac{3}{4} = 0.75, \quad f_5 = \dfrac{2}{5} = 0.40, \quad f_6 = \dfrac{1}{6} = 0.167$$
The purely statistical ratio between first and sixth ligand binding is:
$$\dfrac{K_1}{K_6} = \dfrac{f_1}{f_6} = \dfrac{6}{\dfrac{1}{6}} = 36$$
Because the number of open sites drops from $6$ to $1$ while the number of leaving $\mathrm{L}$ groups rises from $1$ to $6$, entropy alone forces $K_i$ to decrease monotonically at every step (any sudden violation, like $K_3 > K_2$ in $\ce{[Fe(bpy)3]^{2+}}$, signals an electronic spin-state switch from high spin to low spin).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Stepwise & Cumulative Formation Constants',
          formulaTex: String.raw`\beta_n = \dfrac{[\ce{ML}_n]}{[\ce{M}][\ce{L}]^n} = \prod_{i=1}^{n} K_i`,
          conditionNote: String.raw`Where $K_i$ is the $i$-th stepwise ligand-addition constant and $\beta_n$ is the overall stability constant.`,
        },
        {
          name: 'Conditional EDTA Formation Constant',
          formulaTex: String.raw`K_f' = \alpha_{\ce{Y^{4-}}}(\mathrm{pH})\,K_f = \dfrac{[\ce{MY^{(n-4)+}}]}{[\ce{M^{n+}}]\,C_{\mathrm{EDTA}}}`,
          conditionNote: String.raw`Where $\alpha_{\ce{Y^{4-}}}$ is the $\mathrm{pH}$-dependent deprotonated $\ce{EDTA^{4-}}$ fraction and $C_{\mathrm{EDTA}}$ is total uncomplexed $\mathrm{EDTA}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Ignoring the outer-sphere counterions when determining metal oxidation state; in $\ce{K4[Fe(CN)6]}$, four $\ce{K+}$ cations make the complex anion $4-$, giving $\ce{Fe(+2)}$, not $\ce{Fe(+6)}$.`,
        String.raw`Alphabetizing ligands by their multiplying prefixes (**di-**, **tri-**); in $\ce{[Co(NH3)4Cl2]+}$, **ammine** precedes **chlorido** (tetraamminedichlorido), ignoring **tetra-** and **di-**.`,
        String.raw`Thinking the chelate effect comes mainly from stronger metal-ligand bonds; for identical donor atoms ($\ce{NH3}$ vs. $\mathrm{en}$), bond enthalpies are nearly equal and **translational entropy ($\Delta n_{\mathrm{solute}} > 0$)** drives the stability jump.`,
      ],
    },
    {
      id: 'chem-24-2',
      chapterNumber: 24,
      sectionCode: '24.2',
      title: 'Isomerism and Symmetry in Coordination Complexes: Structural, Geometric, and Optical Stereoisomers',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-2', 'chem-24-1'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: '3D Molecular Geometry & Symmetry Explorer',
          context: String.raw`Inspect cis/trans, fac/mer, and chiral octahedral propeller geometries in 3D.`,
        },
      ],
      learningObjectives: [
        String.raw`Classify and construct all four classes of **constitutional (structural) isomers**: **ionization**, **hydrate (solvate)**, **linkage** (nitrito-$\kappa N$, $\ce{M-NO2}$, vs. nitrito-$\kappa O$, $\ce{M-ONO}$), and **coordination** isomers.`,
        String.raw`Identify **geometric stereoisomers** in square-planar ($\mathit{cis}$- and $\mathit{trans}\text{-}[\mathrm{MA}_2\mathrm{B}_2]$) and octahedral complexes ($\mathit{cis}$- and $\mathit{trans}\text{-}[\mathrm{MA}_4\mathrm{B}_2]$, $\mathit{fac}$- and $\mathit{mer}\text{-}[\mathrm{MA}_3\mathrm{B}_3]$, where $\mathrm{M}$ is a metal center and $\mathrm{A, B}$ are distinct monodentate ligands), and distinguish them experimentally via dipole moments, IR bands, and NMR.`,
        String.raw`Diagnose **chirality (optical isomerism)** by testing for improper rotation axes ($S_n$, including mirror planes $\sigma$ and inversion $i$), assign **$\Delta/\Lambda$** propeller handedness, and enumerate stereoisomers of mixed-chelate complexes.`,
      ],
      overviewTex: String.raw`Coordination compounds with identical empirical formulas can exhibit vastly different colors, solubilities, spectroscopic signatures, and biological activities depending on which donor atoms bind to the metal and how those ligands are arranged in three-dimensional space. Because $4$- and $6$-coordinate transition-metal centers support higher coordination numbers and multiple geometries (square planar, tetrahedral, and octahedral), they display a far richer array of isomers than tetrahedral organic carbon, spanning **constitutional isomers** (ionization, hydrate, linkage, and coordination) as well as **geometric** ($\mathit{cis}/\mathit{trans}$ and $\mathit{fac}/\mathit{mer}$) and **chiral optical** ($\Delta/\Lambda$) stereoisomers. For instance, an octahedral platinum(IV) complex carrying six distinct monodentate ligands such as $\ce{[Pt(NH3)(py)(NO2)(Cl)(Br)(I)]}$ ($\mathrm{py} = \ce{C5H5N}$) supports **$30$ distinct stereoisomers** ($15$ enantiomeric pairs), and in clinical oncology **cisplatin** ($\mathit{cis}\text{-}\ce{[Pt(NH3)2Cl2]}$) cures testicular cancer by cross-linking DNA whereas its geometric isomer **transplatin** ($\mathit{trans}\text{-}\ce{[Pt(NH3)2Cl2]}$) is clinically inactive.`,
      lectureBlocks: [
        {
          id: 'chem-24-2-b1',
          heading: String.raw`1. Constitutional (Structural) Isomerism in Coordination Compounds`,
          bodyTex: String.raw`Constitutional isomers share the exact same empirical formula yet differ in **which atoms are bonded to the metal center**:
- **Ionization Isomers:** Swap an anionic ligand inside the coordination sphere with an outer-sphere counterion, yielding different ions in solution:
  - Red-violet $\ce{[Co(NH3)5Br]SO4}$ gives an immediate white $\ce{BaSO4}$ precipitate with $\ce{Ba^{2+}}$ (and zero $\ce{AgBr}$).
  - Red $\ce{[Co(NH3)5(SO4)]Br}$ gives an immediate cream $\ce{AgBr}$ precipitate with $\ce{Ag+}$ (and zero $\ce{BaSO4}$).
- **Hydrate (Solvate) Isomers:** Swap coordinated $\ce{H2O}$ with lattice hydration water: violet $\ce{[Cr(H2O)6]Cl3}$, pale-green $\ce{[Cr(H2O)5Cl]Cl2\cdot H2O}$, and dark-green $\ce{[Cr(H2O)4Cl2]Cl\cdot 2 H2O}$ precipitate $3$, $2$, and $1\;\mathrm{mol}\;\ce{AgCl}$, respectively.
- **Linkage Isomers:** Arise when an **ambidentate ligand** binds through alternative donor atoms (in IUPAC formulas, the coordinating donor atom is written first):
  - Yellow **nitro (nitrito-$\kappa N$)** $\ce{[Co(NH3)5(NO2)]^{2+}}$ ($\ce{Co-NO2}$) vs. red **nitrito (nitrito-$\kappa O$)** $\ce{[Co(NH3)5(ONO)]^{2+}}$ ($\ce{Co-ONO}$, slowly isomerizing thermally to the more stable $\ce{N}$-bound nitro form).
  - Thiocyanato-$\kappa S$ $\ce{M-SCN}$ (soft metals like $\ce{Pt^{2+}, Hg^{2+}}$) vs. thiocyanato-$\kappa N$ (isothiocyanato) $\ce{M-NCS}$ (hard metals like $\ce{Fe^{3+}, Cr^{3+}}$).
- **Coordination Isomers:** Occur in salts where both cation and anion are complex ions that exchange ligands between the two metals, e.g., $\ce{[Co(NH3)6][Cr(CN)6]}$ vs. $\ce{[Cr(NH3)6][Co(CN)6]}$ vs. $\ce{[Co(NH3)4(CN)2][Cr(NH3)2(CN)4]}$.`,
        },
        {
          id: 'chem-24-2-b2',
          heading: String.raw`2. Geometric Stereoisomerism: $\mathit{cis}/\mathit{trans}$ and $\mathit{fac}/\mathit{mer}$`,
          bodyTex: String.raw`Geometric isomers have identical metal-ligand connectivity but different spatial arrangements around the metal center $\mathrm{M}$ (where $\mathrm{A, B, C, D}$ denote distinct monodentate ligands and $\mathrm{A\text{-}A}$ denotes a symmetrical bidentate chelate such as $\mathrm{en}$):
- **Square-Planar ($\mathrm{CN} = 4$):**
  - $[\mathrm{MA}_2\mathrm{B}_2]$ forms **$\mathit{cis}$** ($90^\circ$, polar $\mu > 0$, e.g., $\mathit{cis}\text{-}\ce{[Pt(NH3)2Cl2]}$) and **$\mathit{trans}$** ($180^\circ$, nonpolar $\mu = 0$ by inversion symmetry). By contrast, tetrahedral $[\mathrm{MA}_2\mathrm{B}_2]$ has all vertices $109.5^\circ$ apart and **cannot** form $\mathit{cis}/\mathit{trans}$ isomers.
  - $[\mathrm{MABCD}]$ square planar forms **three** geometric isomers (fix ligand $\mathrm{A}$, then place $\mathrm{B}$, $\mathrm{C}$, or $\mathrm{D}$ trans to $\mathrm{A}$).
- **Octahedral ($\mathrm{CN} = 6$):**
  - **$[\mathrm{MA}_4\mathrm{B}_2]$ and $[\mathrm{M(A\text{-}A)_2B_2}]$:** **$\mathit{cis}$** ($\mathrm{B}\text{-}\mathrm{M}\text{-}\mathrm{B} = 90^\circ$, polar) vs. **$\mathit{trans}$** ($\mathrm{B}\text{-}\mathrm{M}\text{-}\mathrm{B} = 180^\circ$, nonpolar).
  - **$[\mathrm{MA}_3\mathrm{B}_3]$:** **Facial ($\mathit{fac}$)** places all three $\mathrm{B}$ ligands on one triangular face (all $\mathrm{B}\text{-}\mathrm{M}\text{-}\mathrm{B} = 90^\circ$, $C_{3v}$ symmetry, **all three $\mathrm{B}$ ligands are symmetry-equivalent**); **Meridional ($\mathit{mer}$)** places the three $\mathrm{B}$ ligands in a plane containing the metal (one $\mathrm{B}\text{-}\mathrm{M}\text{-}\mathrm{B} = 180^\circ$ and two $90^\circ$, $C_{2v}$ symmetry, giving **$2$ chemically distinct $\mathrm{B}$ environments** in a $2:1$ NMR ratio).

**Spectroscopic Fingerprinting:** In infrared spectroscopy, symmetric **$\mathit{trans}\text{-}\ce{[Pt(NH3)2Cl2]}$** ($D_{2h}$) has an inversion center so its symmetric $\ce{Pt-Cl}$ stretch is IR-inactive, giving **only $1$** IR-active $\ce{Pt-Cl}$ band, whereas polar **$\mathit{cis}\text{-}\ce{[Pt(NH3)2Cl2]}$** ($C_{2v}$) exhibits **$2$** IR-active $\ce{Pt-Cl}$ bands.`,
        },
        {
          id: 'chem-24-2-b3',
          heading: String.raw`3. Optical Isomerism (Chirality) and $\Delta/\Lambda$ Helical Nomenclature`,
          bodyTex: String.raw`A complex is **chiral (optically active)**, rotating plane-polarized light in equal and opposite directions as non-superimposable **enantiomers**, if and only if it lacks **every improper rotation axis $S_n$** (most commonly a mirror plane $\sigma \equiv S_1$ or an inversion center $i \equiv S_2$). Note that a chiral complex can still possess proper rotation axes ($C_2$, $C_3$).

**Canonical Chiral Octahedral Motifs:**
- **Tris-chelates $[\mathrm{M(A\text{-}A)_3}]$ (e.g., $\ce{[Co(en)3]^{3+}}$, $\ce{[Fe(bpy)3]^{2+}}$, $D_3$ point group):** Have a $C_3$ axis and three $C_2$ axes but zero mirror planes or inversion center. Viewing down the $C_3$ axis (three front donor atoms forming an upper triangle, three rear donor atoms forming a lower triangle), trace the chelate backbones from front to back:
  - **$\Delta$ (delta):** Right-handed (clockwise) propeller twist.
  - **$\Lambda$ (lambda):** Left-handed (counterclockwise) propeller twist.
- **Bis-chelates $[\mathrm{M(A\text{-}A)_2X_2}]$ (where $\mathrm{X}$ is a monodentate ligand, e.g., $\ce{[Co(en)2Cl2]+}$):** The **$\mathit{trans}$** isomer ($D_{2h}$) has horizontal and vertical mirror planes plus inversion $i$ (**achiral**), whereas the **$\mathit{cis}$** isomer ($C_2$) lacks all $S_n$ symmetry and splits into a chiral **$\Delta/\Lambda$** enantiomeric pair ($3$ stereoisomers total).
- **Historical Proof of Carbon-Free Chirality:** Skeptics initially claimed optical activity required organic carbon atoms; in 1914 Werner synthesized and resolved **hexol**, $\ce{[Co\{(\mu\text{-}OH)2Co(NH3)4\}3]^{6+}}$, an entirely carbon-free inorganic complex exhibiting large optical rotation, proving chirality is a purely geometric property of $3\mathrm{D}$ symmetry.`,
        },
      ],
      visualId: 'chem-optical-isomers',
      workedExamples: [
        {
          id: 'chem-24-2-ex1',
          number: '24.2.1',
          title: String.raw`Enumerating All Stereoisomers of $\ce{[Co(en)2Cl2]+}$ and $\ce{[Co(en)(NH3)2Cl2]+}$`,
          promptTex: String.raw`Enumerate the exact number of geometric isomers and total stereoisomers (identifying every chiral enantiomeric pair and every achiral diastereomer) for (a) $\ce{[Co(en)2Cl2]+}$ and (b) $\ce{[Co(en)(NH3)2Cl2]+}$.`,
          stepsNote: String.raw`A short bidentate $\mathrm{en}$ chelate ring can only span two **\textit{cis}** ($90^\circ$) positions, never *trans* ($180^\circ$).`,
          solutionTex: String.raw`(a) **$\ce{[Co(en)2Cl2]+}$:**
- **$\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}$:** Two $\ce{Cl-}$ at $180^\circ$, two $\mathrm{en}$ rings coplanar in the equator ($D_{2h}$, has $\sigma$ and $i$) $\implies$ **achiral** ($1$ isomer).
- **$\mathit{cis}\text{-}\ce{[Co(en)2Cl2]+}$:** Two $\ce{Cl-}$ at $90^\circ$ ($C_2$, no $\sigma$ or $i$) $\implies$ **chiral $\Delta/\Lambda$ enantiomeric pair** ($2$ isomers).
- **Total:** $2$ geometric isomers, **$3$ stereoisomers**.

(b) **$\ce{[Co(en)(NH3)2Cl2]+}$:** Place the single $\mathrm{en}$ ring spanning two adjacent equatorial sites, leaving $4$ sites ($2$ axial + $2$ equatorial):
1. **$\mathit{trans}\text{-}\ce{Cl-}$, $\mathit{cis}\text{-}\ce{NH3}$:** Two $\ce{Cl-}$ ligands occupy the axial sites, and two $\ce{NH3}$ ligands occupy the remaining equatorial sites $\implies$ horizontal mirror plane bisecting $\mathrm{en}$ $\implies$ **achiral** ($1$ isomer).
2. **$\mathit{cis}\text{-}\ce{Cl-}$, $\mathit{trans}\text{-}\ce{NH3}$:** Two $\ce{NH3}$ ligands occupy the axial sites, and two $\ce{Cl-}$ ligands occupy the remaining equatorial sites $\implies$ horizontal mirror plane $\implies$ **achiral** ($1$ isomer).
3. **$\mathit{cis}\text{-}\ce{Cl-}$, $\mathit{cis}\text{-}\ce{NH3}$:** One $\ce{Cl-}$ and one $\ce{NH3}$ occupy the two axial sites (with the other $\ce{Cl-}$ and $\ce{NH3}$ equatorial) $\implies$ no mirror plane or inversion center ($C_1$) $\implies$ **chiral enantiomeric pair** ($2$ isomers).
- **Total:** $3$ geometric isomers, **$4$ stereoisomers**.`,
        },
        {
          id: 'chem-24-2-ex2',
          number: '24.2.2',
          title: String.raw`Spectroscopic Distinction of $\mathit{fac}$ vs. $\mathit{mer}$ $\ce{[Co(NH3)3(NO2)3]}$ and $\mathit{cis}$ vs. $\mathit{trans}$ $\ce{[Pt(NH3)2Cl2]}$`,
          promptTex: String.raw`Explain how you could distinguish unambiguously between (a) **$\mathit{fac}$** and **$\mathit{mer}$** $\ce{[Co(NH3)3(NO2)3]}$ using $\ce{^{15}N}$ NMR spectroscopy and dipole moments, and (b) **$\mathit{cis}$** and **$\mathit{trans}$** $\ce{[Pt(NH3)2Cl2]}$ using infrared ($\mathrm{IR}$) $\ce{Pt-Cl}$ stretching bands.`,
          stepsNote: String.raw`Count symmetry-inequivalent ligand sets for NMR and apply the mutual-exclusion / dipole-change rule for IR.`,
          solutionTex: String.raw`(a) **$\mathit{fac}$ vs. $\mathit{mer}$ $\ce{[Co(NH3)3(NO2)3]}$:**
- **$\mathit{fac}$ ($C_{3v}$):** All three $\ce{NH3}$ ligands sit opposite an $\ce{NO2-}$ ligand and are related by a $C_3$ axis $\implies$ **$1$ single $\ce{^{15}NH3}$ NMR signal** (and $1$ $\ce{^{15}NO2-}$ signal). All three $\ce{Co-NO2}$ dipoles reinforce along the $C_3$ axis, giving a **larger permanent dipole moment**.
- **$\mathit{mer}$ ($C_{2v}$):** Two $\ce{NH3}$ ligands sit mutually **trans** to each other while the third $\ce{NH3}$ sits trans to $\ce{NO2-}$ $\implies$ **$2$ $\ce{^{15}NH3}$ NMR signals in a $2:1$ intensity ratio**. Two trans $\ce{Co-NO2}$ dipoles cancel, leaving a **smaller dipole moment**.

(b) **$\mathit{cis}$ vs. $\mathit{trans}$ $\ce{[Pt(NH3)2Cl2]}$:**
- **$\mathit{trans}$ ($D_{2h}$):** Centrosymmetric; the symmetric $\ce{Cl-Pt-Cl}$ stretch causes zero dipole change (IR-inactive), leaving only the asymmetric stretch $\implies$ **$1$ IR $\ce{Pt-Cl}$ band** ($\approx 330\;\mathrm{cm^{-1}}$).
- **$\mathit{cis}$ ($C_{2v}$):** Both symmetric and asymmetric $\ce{Pt-Cl}$ stretches change the net dipole moment $\implies$ **$2$ IR $\ce{Pt-Cl}$ bands** ($\approx 328$ and $321\;\mathrm{cm^{-1}}$).`,
        },
        {
          id: 'chem-24-2-ex3',
          number: '24.2.3',
          title: String.raw`Stereoisomers of Unsymmetrical Tris-Chelate $\ce{[Co(gly)3]}$`,
          promptTex: String.raw`Glycinate ($\mathrm{gly}^- = \ce{H2N-CH2-COO-}$) is an unsymmetrical bidentate ($\mathrm{A\text{-}B}$) ligand binding through one $\ce{N}$ and one $\ce{O}$ donor. Enumerate all geometric and optical isomers of octahedral $\ce{[Co(gly)3]}$.`,
          stepsNote: String.raw`Treat the three $\ce{N}$ and three $\ce{O}$ donor atoms as $[\mathrm{MA}_3\mathrm{B}_3]$ ($\mathit{fac}$ vs. $\mathit{mer}$), then check whether each geometric isomer is chiral.`,
          solutionTex: String.raw`Placing the three $\ce{N}$ donors and three $\ce{O}$ donors around the octahedron gives two geometric arrangements:
1. **$\mathit{fac}\text{-}\ce{[Co(gly)3]}$ ($C_3$):** All three $\ce{N}$ atoms share one triangular face and all three $\ce{O}$ atoms share the opposite face. Like $\ce{[Co(en)3]^{3+}}$, the three chelate rings form a helical propeller lacking any mirror plane or inversion center $\implies$ **chiral $\Delta/\Lambda$ pair** ($2$ isomers).
2. **$\mathit{mer}\text{-}\ce{[Co(gly)3]}$ ($C_1$):** Two $\ce{N}$ atoms sit trans and the third sits cis (same for $\ce{O}$). Still lacks any $S_n$ axis $\implies$ **chiral $\Delta/\Lambda$ pair** ($2$ isomers).

**Total:** $2$ geometric isomers ($\mathit{fac}$ and $\mathit{mer}$), **$4$ stereoisomers** (two distinct enantiomeric pairs).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-2-pp1',
          number: '24.2.1',
          title: String.raw`Identifying Constitutional Isomer Types`,
          difficulty: 'Foundational',
          promptTex: String.raw`Identify the exact type of constitutional isomerism relating each pair: (a) $\ce{[Pt(NH3)4Cl2]Br2}$ and $\ce{[Pt(NH3)4Br2]Cl2}$, (b) $\ce{[Mn(CO)5(SCN)]}$ and $\ce{[Mn(CO)5(NCS)]}$, and (c) $\ce{[Cu(NH3)4][PtCl4]}$ and $\ce{[Pt(NH3)4][CuCl4]}$.`,
          hintTex: String.raw`Check whether counterions swap, donor atoms of one ligand switch, or two complex metals trade ligands.`,
          solutionTex: String.raw`- (a) **Ionization isomers** (release $\ce{Br-}$ vs. $\ce{Cl-}$ in water).
- (b) **Linkage isomers** ($\kappa S$-thiocyanato vs. $\kappa N$-isothiocyanato).
- (c) **Coordination isomers** (ligand exchange between cationic and anionic complex centers).`,
        },
        {
          id: 'chem-24-2-pp2',
          number: '24.2.2',
          title: String.raw`Chirality Test on $\ce{[Co(EDTA)]-}$ and $\ce{[Cr(NH3)4Cl2]+}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Determine whether each complex is chiral (optically active) or achiral, justifying by identifying symmetry elements: (a) $\mathit{cis}\text{-}\ce{[Cr(NH3)4Cl2]+}$, (b) $\mathit{trans}\text{-}\ce{[Cr(NH3)4Cl2]+}$, and (c) $\ce{[Co(EDTA)]-}$.`,
          hintTex: String.raw`Look for mirror planes ($\sigma$) in monodentate $[\mathrm{MA}_4\mathrm{B}_2]$ vs. the helical wrap of hexadentate $\ce{EDTA^{4-}}$.`,
          solutionTex: String.raw`- (a) **$\mathit{cis}\text{-}\ce{[Cr(NH3)4Cl2]+}$ ($C_{2v}$):** **Achiral** (possesses two mirror planes, one containing both $\ce{Cl-}$ ligands and two $\ce{NH3}$ ligands, and one bisecting the $\ce{Cl-Cr-Cl}$ angle).
- (b) **$\mathit{trans}\text{-}\ce{[Cr(NH3)4Cl2]+}$ ($D_{4h}$):** **Achiral** (possesses $5$ mirror planes and an inversion center $i$).
- (c) **$\ce{[Co(EDTA)]-}$ ($C_2$):** **Chiral** (the five interlocked chelate rings wrap around $\ce{Co^{3+}}$ in either a $\Delta$ or $\Lambda$ helix with zero mirror planes or inversion center; experimentally resolved into enantiomers).`,
        },
        {
          id: 'chem-24-2-pp3',
          number: '24.2.3',
          title: String.raw`Combinatorial Proof of the $30$ Stereoisomers of Octahedral $[\mathrm{MABCDEF}]$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For an octahedral complex of general formula $[\mathrm{MABCDEF}]$ bearing six completely distinct monodentate ligands $\mathrm{A, B, C, D, E, F}$ around metal center $\mathrm{M}$, use rotational symmetry (fixing $\mathrm{A}$ at the north pole and counting unique pairings of the remaining $5$ ligands) to prove that there are exactly **$15$ enantiomeric pairs ($30$ stereoisomers total)**.`,
          hintTex: String.raw`Choose which of the $5$ remaining ligands sits trans to $\mathrm{A}$ (south pole), then arrange the remaining $4$ ligands around the equatorial square up to $C_4$ rotation.`,
          solutionTex: String.raw`- **Step 1:** Place ligand $\mathrm{A}$ at the north pole (eliminating the $6$ ways to orient $\mathrm{A}$).
- **Step 2:** Choose the ligand sitting **trans** to $\mathrm{A}$ at the south pole: **$5$ choices**.
- **Step 3:** The remaining $4$ distinct ligands occupy the $4$ corners of the equatorial square. There are $4! = 24$ linear permutations around the square, and rotating around the $C_4$ north-south axis makes every $4$ cyclic shifts identical (flipping the square upside down is not allowed because north $\mathrm{A}$ and south are already fixed and distinct):
$$N_{\mathrm{eq}} = \dfrac{4!}{4} = 3! = 6\text{ distinct equatorial arrangements}$$
- **Step 4:** Multiplying the independent choices gives the exact total number of stereoisomers:
$$N_{\mathrm{total}} = 5 \times 6 = 30\text{ stereoisomers}$$
Because all $6$ ligands are distinct, no arrangement has any mirror plane or inversion center; reflecting any equator reverses its clockwise/counterclockwise order, pairing all $30$ isomers into exactly $\dfrac{30}{2} = 15$ chiral enantiomeric pairs.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Symmetry Criterion for Optical Activity (Chirality)',
          formulaTex: String.raw`\text{Chiral} \iff \text{no improper axis } S_n \quad (\text{specifically no } \sigma \equiv S_1 \text{ and no } i \equiv S_2)`,
          conditionNote: String.raw`A complex may still possess proper rotation axes ($C_2, C_3$, as in $D_3$ $\ce{[Co(en)3]^{3+}}$) and remain optically active.`,
        },
        {
          name: 'Canonical Octahedral Stereoisomer Counts',
          formulaTex: String.raw`[\mathrm{MA}_4\mathrm{B}_2]: 2, \quad [\mathrm{MA}_3\mathrm{B}_3]: 2\;(\mathit{fac}/\mathit{mer}), \quad [\mathrm{M(A\text{-}A)_2B_2}]: 3\;(\mathit{trans} + \Delta/\Lambda\text{-}\mathit{cis}), \quad [\mathrm{MABCDEF}]: 30\;(15\text{ pairs})`,
          conditionNote: String.raw`Where $\mathrm{M}$ is the metal center, $\mathrm{A}$ through $\mathrm{F}$ are distinct monodentate ligands, and bidentate $\mathrm{A\text{-}A}$ rings span only $\mathit{cis}$ ($90^\circ$) positions.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing $\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}$ as chiral or $\mathit{cis}\text{-}\ce{[Co(NH3)4Cl2]+}$ as chiral; $\mathit{trans}\text{-}\ce{[Co(en)2Cl2]+}$ has inversion/mirror symmetry, and monodentate $\mathit{cis}\text{-}\ce{[Co(NH3)4Cl2]+}$ has two mirror planes; only $\mathit{cis}\text{-}\ce{[Co(en)2Cl2]+}$ is chiral.`,
        String.raw`Assuming a molecule with a $C_2$ or $C_3$ axis cannot be chiral; $\ce{[Co(en)3]^{3+}}$ has $D_3$ symmetry (one $C_3$ and three $C_2$ axes) yet is a classic optically active chiral complex because it lacks $S_n$.`,
        String.raw`Looking for $\mathit{cis}/\mathit{trans}$ geometric isomers in tetrahedral $[\mathrm{MA}_2\mathrm{B}_2]$ complexes; all four tetrahedral vertices are equivalent ($109.5^\circ$), so only square-planar $\mathrm{CN} = 4$ complexes show $\mathit{cis}/\mathit{trans}$ isomerism.`,
      ],
    },
    {
      id: 'chem-24-3',
      chapterNumber: 24,
      sectionCode: '24.3',
      title: String.raw`Crystal Field Theory (CFT): $O_h$, $T_d$, and $D_{4h}$ Splittings, CFSE, High/Low Spin, and Spinels`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-8-5', 'chem-8-6', 'chem-23-1', 'chem-24-1'],
      toolConnections: [
        {
          pageId: 'crystal-field',
          label: 'Crystal Field Splitting & Spin-State Explorer',
          context: String.raw`Inspect $d$-orbital energy ladders across $O_h$, $T_d$, and $D_{4h}$, spin pairing $P$, CFSE, and magnetic moments.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '11-2',
          sectionCode: '11.2',
          label: 'Rotated d-Orbital Tensors',
          context: String.raw`Transform quadratic $d$-orbital harmonics under octahedral and tetrahedral ligand fields.`,
        },
      ],
      learningObjectives: [
        String.raw`Derive **octahedral ($O_h$)** ($t_{2g} = -\dfrac{2}{5}\Delta_o$, $e_g = +\dfrac{3}{5}\Delta_o$), inverted **tetrahedral ($T_d$)** ($\Delta_t = \dfrac{4}{9}\Delta_o$), and **square-planar ($D_{4h}$)** crystal-field splittings preserving the **barycenter**.`,
        String.raw`Compute **Crystal Field Stabilization Energy ($\mathrm{CFSE}$)** and compare $\Delta_o$ vs. spin-pairing energy $P$ to predict **high-spin** vs. **low-spin** configurations for $d^4\text{ to }d^7$ octahedral complexes across $3d$, $4d$, and $5d$ metals.`,
        String.raw`Explain thermodynamic signatures of $\mathrm{CFSE}$, including the **double-hump curve** of $M^{2+}$ hydration enthalpies and **normal vs. inverse spinel ($\ce{AB2O4}$)** crystal structures via Octahedral Site Preference Energy ($\mathrm{OSPE}$).`,
      ],
      overviewTex: String.raw`**Crystal Field Theory (CFT)** models ligands as point electrostatic charges (or dipoles) surrounding a central transition-metal ion, breaking the $5$-fold degeneracy of metal $d$ orbitals according to spatial repulsion. Despite its simplicity, CFT predicts spin states, magnetic moments, $O_h$ vs. $T_d$ vs. $D_{4h}$ geometry preferences, hydration enthalpy anomalies, and solid-state magnetic spinel structures with remarkable accuracy.`,
      lectureBlocks: [
        {
          id: 'chem-24-3-b1',
          heading: String.raw`1. Octahedral ($O_h$) Splitting, Barycenter Conservation, and High-Spin vs. Low-Spin`,
          bodyTex: String.raw`In an octahedral complex, six ligands approach directly along the $\pm x, \pm y, \pm z$ Cartesian axes:
- **Axial $e_g$ orbitals ($d_{x^2 - y^2}$, $d_{z^2}$):** Lobes point directly at the incoming ligands, suffering strong electrostatic repulsion and rising by **$+\dfrac{3}{5}\Delta_o = +0.6\,\Delta_o$**.
- **Off-axis $t_{2g}$ orbitals ($d_{xy}, d_{xz}, d_{yz}$):** Lobes point between the axes at $45^\circ$, avoiding ligands and dropping by **$-\dfrac{2}{5}\Delta_o = -0.4\,\Delta_o$**.

Notice the **barycenter (center-of-gravity) sum is conserved identically**: $3\!\left(-\dfrac{2}{5}\Delta_o\right) + 2\!\left(+\dfrac{3}{5}\Delta_o\right) = 0$. The **Crystal Field Stabilization Energy ($\mathrm{CFSE}$)** relative to a spherical ligand field of the same average energy is:
$$\mathrm{CFSE}(t_{2g}^x e_g^y) = (-0.4\,x + 0.6\,y)\,\Delta_o + \Delta n_{\mathrm{pair}}\,P$$
where $x$ is the number of $t_{2g}$ electrons, $y$ is the number of $e_g$ electrons, $\Delta_o$ is the octahedral splitting energy, $P$ is the mean spin-pairing energy (Coulomb repulsion + loss of Hund exchange energy), and $\Delta n_{\mathrm{pair}}$ is the number of **extra** electron pairs formed relative to the free-ion high-spin state.

- **$d^1, d^2, d^3, d^8, d^9, d^{10}$:** Possess only **one** unique ground-state spin configuration regardless of $\Delta_o$.
- **$d^4, d^5, d^6, d^7$:** Compete directly between $\Delta_o$ and $P$:
  - **Weak-field ($\Delta_o < P$):** Electrons occupy $e_g$ before pairing $\implies$ **high spin** (maximum unpaired spins).
  - **Strong-field ($\Delta_o > P$):** Electrons fill $t_{2g}$ completely before entering $e_g$ $\implies$ **low spin** (minimum unpaired spins; e.g., diamagnetic $t_{2g}^6$ low-spin $d^6$ achieves the maximum possible octahedral CFSE of $-2.4\,\Delta_o + 2P$).`,
        },
        {
          id: 'chem-24-3-b2',
          heading: String.raw`2. Factors Controlling $\Delta_o$ and the Spectrochemical Series`,
          bodyTex: String.raw`Three systematic trends govern the magnitude of $\Delta_o$:
- **1. Ligand Identity (Spectrochemical Series, weak-field to strong-field):**
$$\ce{I- < Br- < S^{2-} < SCN- < Cl- < F- < OH- < C2O4^{2-} < H2O < NCS- < NH3 < en < bpy < CN- < CO}$$
- **2. Metal Oxidation State:** Increasing cation charge pulls ligands closer and strengthens electrostatic/covalent interaction, boosting $\Delta_o$ by roughly **$40\text{ to }60\%$** per unit charge (e.g., $\ce{[Fe(H2O)6]^{2+}}$ $\Delta_o = 10{,}400\;\mathrm{cm^{-1}}$ vs. $\ce{[Fe(H2O)6]^{3+}}$ $13{,}700\;\mathrm{cm^{-1}}$; $\ce{[Co(H2O)6]^{2+}}$ is high spin, whereas $\ce{[Co(H2O)6]^{3+}}$ is **low spin**).
- **3. Principal Quantum Number ($3d \to 4d \to 5d$):** Larger, more radially extended $4d$ and $5d$ orbitals interact much more strongly with ligands, increasing $\Delta_o$ by **$30\text{ to }50\%$** per row while simultaneously **decreasing** pairing energy $P$ (less electron-electron crowding in spacious orbitals). Consequently, **essentially all $4d$ and $5d$ octahedral complexes (e.g., $\ce{Rh^{3+}, Ir^{3+}, Ru^{2+}, Pt^{4+}}$) are low spin** even with weak-field halide ligands.`,
        },
        {
          id: 'chem-24-3-b3',
          heading: String.raw`3. Tetrahedral ($T_d$), Square-Planar ($D_{4h}$), Double-Hump Curves, and Spinels`,
          bodyTex: String.raw`**Tetrahedral ($T_d$) Splitting:** Placing four ligands on alternate corners of a cube makes the off-axis **$t_2$ ($d_{xy}, d_{xz}, d_{yz}$)** set point closer to ligands ($+0.4\,\Delta_t$) than the axial **$e$ ($d_{z^2}, d_{x^2 - y^2}$)** set ($-0.6\,\Delta_t$), inverting the $O_h$ order (with no $g$ subscript because $T_d$ lacks inversion). Having only $\dfrac{2}{3}$ as many ligands and indirect orbital overlap reduces the splitting to:
$$\Delta_t = \dfrac{4}{9}\Delta_o \approx 0.444\,\Delta_o$$
Because $\Delta_t$ is less than half of $\Delta_o$, $\Delta_t < P$ almost universally, so **$3d$ tetrahedral complexes are almost always high spin** (e.g., blue $\ce{[CoCl4]^{2-}}$, $e^4 t_2^3$, $n = 3$).

**Square-Planar ($D_{4h}$) Splitting:** Removing both axial ligands along $\pm z$ from an octahedron drops all $z$-component orbitals ($d_{z^2}, d_{xz}, d_{yz}$) sharply while raising planar $d_{x^2 - y^2}$ far above $d_{xy}$:
$$d_{xz},\,d_{yz} < d_{z^2} < d_{xy} \ll d_{x^2 - y^2}$$
Leaving the sky-high $d_{x^2 - y^2}$ orbital empty makes **low-spin $d^8$** complexes ($\ce{Pt^{2+}, Pd^{2+}, Au^{3+}, Rh^+, Ir^+}$, and $\ce{[Ni(CN)4]^{2-}}$) overwhelmingly favor square-planar geometry.

**Thermodynamic Signatures of CFSE:**
- **Double-Hump Hydration Enthalpies:** Across $3d$ $\ce{M^{2+}}$ ions ($\ce{Ca^{2+}}$ to $\ce{Zn^{2+}}$), $-\Delta_{\mathrm{hyd}} H^\circ$ does not rise smoothly with $Z_{\mathrm{eff}}$; instead it forms a **double hump** peaking at **$d^3$ ($\ce{V^{2+}}$)** and **$d^8$ ($\ce{Ni^{2+}}$)** with a dip at **$d^5$ ($\ce{Mn^{2+}}$, $\mathrm{CFSE} = 0$)**. Subtracting $-\mathrm{CFSE}$ collapses every ion onto a single smooth line connecting $d^0$ ($\ce{Ca^{2+}}$), $d^5$ ($\ce{Mn^{2+}}$), and $d^{10}$ ($\ce{Zn^{2+}}$).
- **Normal vs. Inverse Spinels ($\ce{AB2O4}$):** Oxide spinels contain $1$ tetrahedral ($T_d$) and $2$ octahedral ($O_h$) cation sites per formula unit. In a **normal spinel**, $\ce{A^{2+}}$ takes $T_d$ and both $\ce{B^{3+}}$ take $O_h$ ($\ce{A[B2]O4}$). Whenever $\ce{A^{2+}}$ has a larger **Octahedral Site Preference Energy**, $\mathrm{OSPE} = |\mathrm{CFSE}_{O_h}| - |\mathrm{CFSE}_{T_d}|$, than $\ce{B^{3+}}$, $\ce{A^{2+}}$ swaps into an octahedral hole to form an **inverse spinel** ($\ce{B[AB]O4}$, e.g., ferrimagnetic magnetite $\ce{Fe^{3+}[Fe^{2+}Fe^{3+}]O4}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-24-3-ex1',
          number: '24.3.1',
          title: String.raw`Quantitative High-Spin vs. Low-Spin Competition in $\ce{[Fe(H2O)6]^{2+}}$ and $\ce{[Fe(CN)6]^{4-}}$`,
          promptTex: String.raw`For $d^6$ $\ce{Fe^{2+}}$, the mean spin-pairing energy is $P = 17{,}600\;\mathrm{cm^{-1}}$. Using $\Delta_o = 10{,}400\;\mathrm{cm^{-1}}$ for $\ce{[Fe(H2O)6]^{2+}}$ and $\Delta_o = 33{,}000\;\mathrm{cm^{-1}}$ for $\ce{[Fe(CN)6]^{4-}}$, calculate the total $\mathrm{CFSE}$ (including extra pairing energy) for both high-spin ($t_{2g}^4 e_g^2$) and low-spin ($t_{2g}^6 e_g^0$) states in each complex, confirming the ground spin state and $\mu_{\mathrm{so}}$.`,
          stepsNote: String.raw`High-spin $d^6$ has $1$ pair (same as spherical free ion, $\Delta n_{\mathrm{pair}} = 0$); low-spin $d^6$ has $3$ pairs ($\Delta n_{\mathrm{pair}} = 2$).`,
          solutionTex: String.raw`General $d^6$ octahedral energies:
$$\mathrm{CFSE}_{\mathrm{HS}} = -0.4\,\Delta_o, \qquad \mathrm{CFSE}_{\mathrm{LS}} = -2.4\,\Delta_o + 2P$$
(Notice low spin wins whenever $-2.4\,\Delta_o + 2P < -0.4\,\Delta_o \iff \Delta_o > P$.)

- **For $\ce{[Fe(H2O)6]^{2+}}$ ($\Delta_o = 10{,}400\;\mathrm{cm^{-1}} < P$):**
  - High spin: $\mathrm{CFSE}_{\mathrm{HS}} = -0.4(10{,}400) = -4{,}160\;\mathrm{cm^{-1}}$.
  - Low spin: $\mathrm{CFSE}_{\mathrm{LS}} = -2.4(10{,}400) + 2(17{,}600) = -24{,}960 + 35{,}200 = +10{,}240\;\mathrm{cm^{-1}}$.
  - **Ground state:** **High spin** ($t_{2g}^4 e_g^2$, $n = 4$, $\mu_{\mathrm{so}} = \sqrt{4(6)} = 4.90\;\mu_B$).

- **For $\ce{[Fe(CN)6]^{4-}}$ ($\Delta_o = 33{,}000\;\mathrm{cm^{-1}} > P$):**
  - High spin: $\mathrm{CFSE}_{\mathrm{HS}} = -0.4(33{,}000) = -13{,}200\;\mathrm{cm^{-1}}$.
  - Low spin: $\mathrm{CFSE}_{\mathrm{LS}} = -2.4(33{,}000) + 2(17{,}600) = -79{,}200 + 35{,}200 = -44{,}000\;\mathrm{cm^{-1}}$.
  - **Ground state:** **Low spin** ($t_{2g}^6 e_g^0$, $n = 0$, $\mu_{\mathrm{so}} = 0\;\mu_B$, diamagnetic).`,
        },
        {
          id: 'chem-24-3-ex2',
          number: '24.3.2',
          title: String.raw`Predicting Normal vs. Inverse Spinel Structures for $\ce{Fe3O4}$, $\ce{Mn3O4}$, and $\ce{Co3O4}$`,
          promptTex: String.raw`Using $\Delta_t = \dfrac{4}{9}\Delta_o$ and oxide ($\ce{O^{2-}}$) as a weak-field ligand (except for strongly polarizing $\ce{Co^{3+}}$ in $O_h$, which is low spin), calculate the Octahedral Site Preference Energy ($\mathrm{OSPE} = |\mathrm{CFSE}_{O_h}| - |\mathrm{CFSE}_{T_d}|$) for each cation and predict whether (a) $\ce{Fe3O4}$, (b) $\ce{Mn3O4}$, and (c) $\ce{Co3O4}$ adopt **normal** ($\ce{A[B2]O4}$) or **inverse** ($\ce{B[AB]O4}$) spinel structures.`,
          stepsNote: String.raw`Compare $\mathrm{OSPE}(\ce{M^{2+}})$ against $\mathrm{OSPE}(\ce{M^{3+}})$; whichever ion has the larger $\mathrm{OSPE}$ claims the octahedral holes.`,
          solutionTex: String.raw`- **(a) Magnetite $\ce{Fe3O4}$ ($\ce{Fe^{2+}}$ high-spin $d^6$, $\ce{Fe^{3+}}$ high-spin $d^5$):**
  - $\ce{Fe^{3+}}$ ($d^5$ HS): $\mathrm{CFSE}_{O_h} = 0$, $\mathrm{CFSE}_{T_d} = 0 \implies \mathrm{OSPE} = 0$.
  - $\ce{Fe^{2+}}$ ($d^6$ HS): $|\mathrm{CFSE}_{O_h}| = 0.400\,\Delta_o$, $|\mathrm{CFSE}_{T_d}| = 0.600\!\left(\dfrac{4}{9}\Delta_o\right) = 0.267\,\Delta_o \implies \mathrm{OSPE} = 0.133\,\Delta_o > 0$.
  - $\ce{Fe^{2+}}$ prefers $O_h$ over $\ce{Fe^{3+}}$ $\implies$ **Inverse spinel: $\ce{Fe^{3+}[Fe^{2+}Fe^{3+}]O4}$**.

- **(b) Hausmannite $\ce{Mn3O4}$ ($\ce{Mn^{2+}}$ high-spin $d^5$, $\ce{Mn^{3+}}$ high-spin $d^4$):**
  - $\ce{Mn^{2+}}$ ($d^5$ HS): $\mathrm{OSPE} = 0$.
  - $\ce{Mn^{3+}}$ ($d^4$ HS): $|\mathrm{CFSE}_{O_h}| = 0.600\,\Delta_o$, $|\mathrm{CFSE}_{T_d}| = 0.400\!\left(\dfrac{4}{9}\Delta_o\right) = 0.178\,\Delta_o \implies \mathrm{OSPE} = 0.422\,\Delta_o$ (plus Jahn-Teller stabilization).
  - Both $\ce{Mn^{3+}}$ ions stay in $O_h$ $\implies$ **Normal spinel: $\ce{Mn^{2+}[Mn^{3+}_2]O4}$**.

- **(c) $\ce{Co3O4}$ ($\ce{Co^{2+}}$ high-spin $d^7$, $\ce{Co^{3+}}$ low-spin $d^6$ in $O_h$):**
  - $\ce{Co^{3+}}$ (LS $d^6$ in $O_h$): large $|\mathrm{CFSE}_{O_h}| = 2.40\,\Delta_o - 2P$, far exceeding $\ce{Co^{2+}}$ ($\mathrm{OSPE} = 0.267\,\Delta_o$) $\implies$ **Normal spinel: $\ce{Co^{2+}[Co^{3+}_2]O4}$**.`,
        },
        {
          id: 'chem-24-3-ex3',
          number: '24.3.3',
          title: String.raw`Tetrahedral $\ce{[NiCl4]^{2-}}$ vs. Square-Planar $\ce{[Ni(CN)4]^{2-}}$ and $\ce{[PtCl4]^{2-}}$`,
          promptTex: String.raw`Explain why $d^8$ $\ce{Ni^{2+}}$ forms paramagnetic **tetrahedral** $\ce{[NiCl4]^{2-}}$ ($\mu_{\mathrm{so}} = 2.83\;\mu_B$) with $\ce{Cl-}$ yet diamagnetic **square-planar** $\ce{[Ni(CN)4]^{2-}}$ ($\mu_{\mathrm{so}} = 0$) with $\ce{CN-}$, whereas $5d^8$ $\ce{Pt^{2+}}$ forms diamagnetic **square-planar** $\ce{[PtCl4]^{2-}}$ even with weak-field $\ce{Cl-}$.`,
          stepsNote: String.raw`Compare steric repulsion (favoring $T_d$ $109.5^\circ$ over $D_{4h}$ $90^\circ$) against the $d_{xy} \to d_{x^2 - y^2}$ gap relative to pairing energy $P$.`,
          solutionTex: String.raw`In $d^8$ square-planar geometry, the $8$th electron must pair inside $d_{xy}$ (paying pairing energy $P$) rather than enter the high-energy $d_{x^2 - y^2}$ orbital (which sits $\Delta_o$ above $d_{xy}$).
- **$\ce{[NiCl4]^{2-}}$ ($3d^8$, weak-field $\ce{Cl-}$):** Small $3d$ splitting means the $d_{xy} \to d_{x^2 - y^2}$ gap is too small to overcome $P$ plus $90^\circ$ $\ce{Cl\cdots Cl}$ repulsion, so $\ce{Ni^{2+}}$ relaxes to high-spin **tetrahedral** ($e^4 t_2^4$, $n = 2$, $\mu_{\mathrm{so}} = 2.83\;\mu_B$).
- **$\ce{[Ni(CN)4]^{2-}}$ ($3d^8$, strong-field $\ce{CN-}$):** Large splitting elevates $d_{x^2 - y^2}$ far above $d_{xy}$, overcoming $P$ to stabilize a diamagnetic **square-planar** geometry ($n = 0$).
- **$\ce{[PtCl4]^{2-}}$ ($5d^8$):** $5d$ splitting is $\approx 2\times$ larger than $3d$ while $P$ is much smaller, so even weak-field $\ce{Cl-}$ makes square-planar $d^8$ strongly favored.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-3-pp1',
          number: '24.3.1',
          title: String.raw`Spin States and CFSE Across $3d$ and $4d$ Complexes`,
          difficulty: 'Foundational',
          promptTex: String.raw`Assign the electron configuration ($t_{2g}^x e_g^y$ or $e^x t_2^y$), spin state, unpaired electron count $n$, and $\mathrm{CFSE}$ (in $\Delta_o$ or $\Delta_t$) for: (a) $\ce{[CoF6]^{3-}}$ ($3d^6$), (b) $\ce{[Rh(NH3)6]^{3+}}$ ($4d^6$), and (c) $\ce{[CoCl4]^{2-}}$ ($T_d$, $3d^7$).`,
          hintTex: String.raw`Remember that $\ce{F-}$ is weak-field even for $\ce{Co^{3+}}$, all $4d$ and $5d$ $O_h$ complexes are low spin, and $T_d$ complexes are high spin.`,
          solutionTex: String.raw`- (a) $\ce{[CoF6]^{3-}}$: high-spin $t_{2g}^4 e_g^2$, $n = 4$, $\mathrm{CFSE} = -0.4\,\Delta_o$ (the rare high-spin $\ce{Co^{3+}}$ complex).
- (b) $\ce{[Rh(NH3)6]^{3+}}$: low-spin $t_{2g}^6 e_g^0$, $n = 0$, $\mathrm{CFSE} = -2.4\,\Delta_o + 2P$.
- (c) $\ce{[CoCl4]^{2-}}$: tetrahedral high-spin $e^4 t_2^3$, $n = 3$, $\mathrm{CFSE} = 4(-0.6\,\Delta_t) + 3(+0.4\,\Delta_t) = -1.2\,\Delta_t$.`,
        },
        {
          id: 'chem-24-3-pp2',
          number: '24.3.2',
          title: String.raw`Predicting Spinel Type for $\ce{NiFe2O4}$ and $\ce{ZnCr2O4}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Using $\mathrm{OSPE}$, predict whether (a) $\ce{NiFe2O4}$ ($\ce{Ni^{2+}}$ $d^8$, $\ce{Fe^{3+}}$ HS $d^5$) and (b) $\ce{ZnCr2O4}$ ($\ce{Zn^{2+}}$ $d^{10}$, $\ce{Cr^{3+}}$ $d^3$) adopt normal or inverse spinel structures.`,
          hintTex: String.raw`Compute $|\mathrm{CFSE}_{O_h}| - |\mathrm{CFSE}_{T_d}|$ for $d^8$ ($0.844\,\Delta_o$) and $d^3$ ($0.844\,\Delta_o$) vs. $0$ for $d^5$ HS and $d^{10}$.`,
          solutionTex: String.raw`- (a) **$\ce{NiFe2O4}$:** $\ce{Ni^{2+}}$ ($d^8$) has a large $\mathrm{OSPE} = 1.200\,\Delta_o - 0.800\!\left(\dfrac{4}{9}\Delta_o\right) = 0.844\,\Delta_o$, whereas $\ce{Fe^{3+}}$ ($d^5$ HS) has $\mathrm{OSPE} = 0 \implies$ **Inverse spinel: $\ce{Fe^{3+}[Ni^{2+}Fe^{3+}]O4}$**.
- (b) **$\ce{ZnCr2O4}$:** $\ce{Cr^{3+}}$ ($d^3$) has a large $\mathrm{OSPE} = 1.200\,\Delta_o - 0.800\!\left(\dfrac{4}{9}\Delta_o\right) = 0.844\,\Delta_o$, whereas $\ce{Zn^{2+}}$ ($d^{10}$) has $\mathrm{OSPE} = 0 \implies$ **Normal spinel: $\ce{Zn^{2+}[Cr^{3+}_2]O4}$**.`,
        },
        {
          id: 'chem-24-3-pp3',
          number: '24.3.3',
          title: String.raw`Deriving $O_h$ Barycenter Levels and the $\Delta_t = \dfrac{4}{9}\Delta_o$ Ratio`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Using barycenter conservation ($3 E_{t_{2g}} + 2 E_{e_g} = 0$) and the splitting definition $E_{e_g} - E_{t_{2g}} = \Delta_o$, derive $E_{t_{2g}} = -\dfrac{2}{5}\Delta_o$ and $E_{e_g} = +\dfrac{3}{5}\Delta_o$. (b) Explain the two geometric factors whose product yields $\Delta_t = \dfrac{4}{9}\Delta_o$ for identical ligands at equal metal-ligand distance.`,
          hintTex: String.raw`Solve the $2 \times 2$ linear system for part (a); for part (b), combine the ligand-number ratio ($\dfrac{4}{6}$) with the angular projection factor ($\dfrac{2}{3}$).`,
          solutionTex: String.raw`(a) Substituting $E_{e_g} = E_{t_{2g}} + \Delta_o$ into $3 E_{t_{2g}} + 2 E_{e_g} = 0$:
$$3 E_{t_{2g}} + 2(E_{t_{2g}} + \Delta_o) = 0 \implies 5 E_{t_{2g}} = -2\Delta_o \implies E_{t_{2g}} = -\dfrac{2}{5}\Delta_o$$
$$E_{e_g} = -\dfrac{2}{5}\Delta_o + \Delta_o = +\dfrac{3}{5}\Delta_o$$
(b) Comparing $T_d$ to $O_h$ at identical bond length $r$:
1. **Number of ligands:** $T_d$ has $4$ ligands instead of $6$, scaling electrostatic potential by $\dfrac{4}{6} = \dfrac{2}{3}$.
2. **Angular projection:** In $T_d$, neither $t_2$ nor $e$ lobes point directly at the cube-corner ligands; integrating the $l = 4$ spherical harmonic potential over the $4$ tetrahedral corners reduces the crystal-field splitting by another factor of $\dfrac{2}{3}$.
Multiplying both factors gives $\Delta_t = \left(\dfrac{2}{3}\right)\!\left(\dfrac{2}{3}\right)\Delta_o = \dfrac{4}{9}\Delta_o$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Octahedral CFSE & Spin-Crossover Condition',
          formulaTex: String.raw`\mathrm{CFSE}(t_{2g}^x e_g^y) = (-0.4\,x + 0.6\,y)\,\Delta_o + \Delta n_{\mathrm{pair}}\,P`,
          conditionNote: String.raw`Where $x, y$ are $t_{2g}, e_g$ occupancies, $\Delta_o$ is octahedral splitting, $P$ is spin-pairing energy, and $\Delta n_{\mathrm{pair}}$ is extra pairs relative to high spin.`,
        },
        {
          name: 'Tetrahedral Splitting & CFSE',
          formulaTex: String.raw`\Delta_t = \dfrac{4}{9}\Delta_o, \qquad \mathrm{CFSE}(e^x t_2^y) = (-0.6\,x + 0.4\,y)\,\Delta_t`,
          conditionNote: String.raw`Inverted relative to $O_h$ and less than half as large, so $T_d$ $3d$ complexes are virtually always high spin.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting that $4d$ and $5d$ octahedral complexes (such as $\ce{[RhCl6]^{3-}}$ or $\ce{[PtCl6]^{2-}}$) are uniformly low spin even with weak-field halide ligands.`,
        String.raw`Writing the $g$ subscript on tetrahedral orbitals ($e_g, t_{2g}$); tetrahedra lack an inversion center ($i$), so tetrahedral orbitals must be labeled **$e$** and **$t_2$** (no $g$).`,
        String.raw`Ignoring pairing energy $P$ when comparing high-spin vs. low-spin stability; low-spin $d^6$ has $-2.4\,\Delta_o$ orbital energy but must pay $+2P$ for two extra spin pairs, winning only when $\Delta_o > P$.`,
      ],
    },
    {
      id: 'chem-24-4',
      chapterNumber: 24,
      sectionCode: '24.4',
      title: String.raw`Ligand Field MO Theory, $\pi$-Bonding Origins of the Spectrochemical Series, and Jahn-Teller Distortions`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-4', 'chem-23-5', 'chem-24-3'],
      toolConnections: [
        {
          pageId: 'crystal-field',
          label: 'Crystal Field & Tetragonal Jahn-Teller Explorer',
          context: String.raw`Visualize $z$-out tetragonal splitting of $e_g$ and $t_{2g}$ levels in $d^9$ $\ce{Cu^{2+}}$ and high-spin $d^4$ $\ce{Cr^{2+}}$.`,
        },
        {
          pageId: 'molecular-orbitals',
          label: 'MO Energy Diagrams & Sigma/Pi Mixing',
          context: String.raw`Compare $\sigma$-only, $\pi$-donor, and $\pi$-acceptor ligand field interactions controlling $\Delta_o$.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct the **octahedral Ligand Field MO diagram** ($\sigma$-only) showing how $6$ ligand group orbitals ($a_{1g} + t_{1u} + e_g$) leave metal $t_{2g}$ nonbonding and push $e_g^*$ antibonding to define $\Delta_o$.`,
        String.raw`Explain why electrostatic CFT fails on the **spectrochemical series** ($\ce{I- < Cl- < H2O < NH3 < CN- < CO}$), and prove via **LFT $\pi$-bonding** why $\pi$-donors shrink $\Delta_o$ while $\pi$-acceptors enlarge $\Delta_o$.`,
        String.raw`Apply the **Jahn-Teller theorem** to predict strong axial elongation in unequally occupied $e_g$ complexes ($d^9$, high-spin $d^4$, low-spin $d^7$), quantify the stabilization energy $-\dfrac{1}{2}\delta_1$, and explain anomalous $\ce{Cu^{2+}}$ amine stability.`,
      ],
      overviewTex: String.raw`Purely electrostatic Crystal Field Theory hits a fatal contradiction on the spectrochemical series: why does **neutral $\ce{CO}$** produce a far larger splitting $\Delta_o$ than **negatively charged $\ce{F-}$ or $\ce{OH-}$**? **Ligand Field Theory (LFT)** resolves this paradox cleanly by combining symmetry-adapted molecular orbitals with metal-ligand **$\pi$-bonding**, while the **Jahn-Teller theorem** explains why degenerate octahedral $d^9$ and high-spin $d^4$ complexes spontaneously stretch along their $z$-axis.`,
      lectureBlocks: [
        {
          id: 'chem-24-4-b1',
          heading: String.raw`1. Octahedral $\sigma$-Only Ligand Field Molecular Orbital Diagram`,
          bodyTex: String.raw`In **Ligand Field Theory (LFT)**, the six lone-pair $\sigma$-orbitals of octahedral ligands combine into six **Symmetry-Adapted Linear Combinations ($\mathrm{SALCs}$)** belonging to three irreducible representations of $O_h$:
- **$a_{1g}$ ($1$ SALC):** Overlaps with metal **$ns$** ($a_{1g}$) $\to$ bonding $a_{1g}$ + antibonding $a_{1g}^*$.
- **$t_{1u}$ ($3$ SALCs):** Overlap with metal **$np_x, np_y, np_z$** ($t_{1u}$) $\to$ $3$ bonding $t_{1u}$ + $3$ antibonding $t_{1u}^*$.
- **$e_g$ ($2$ SALCs):** Overlap with axial metal **$d_{z^2}, d_{x^2 - y^2}$** ($e_g$) $\to$ $2$ bonding $e_g$ + $2$ antibonding **$e_g^*$**.
- **Metal $t_{2g}$ ($d_{xy}, d_{xz}, d_{yz}$):** Have **zero $\sigma$ overlap** with the six ligands and remain strictly **nonbonding** in a $\sigma$-only complex (e.g., $\ce{[M(NH3)6]^{n+}}$).

Filling the $12$ ligand electrons into the $6$ bonding MOs ($a_{1g}^2 t_{1u}^6 e_g^4$) leaves all metal $d$ electrons occupying the frontier **$t_{2g}$ (nonbonding)** and **$e_g^*$ (metal-ligand $\sigma$-antibonding)** levels separated by $\Delta_o = E(e_g^*) - E(t_{2g})$. Notice an immediate physical insight missed by CFT: populating $e_g^*$ actually **weakens metal-ligand $\sigma$ bonds**, explaining why high-spin $d^4\text{ to }d^{10}$ complexes have longer bonds and faster ligand exchange than $d^3$ or low-spin $d^6$.`,
        },
        {
          id: 'chem-24-4-b2',
          heading: String.raw`2. $\pi$-Donor vs. $\pi$-Acceptor Ligands: Origin of the Spectrochemical Series`,
          bodyTex: String.raw`Unlike $\ce{NH3}$ (pure $\sigma$-donor, sitting right in the middle of the spectrochemical series), most ligands also carry $t_{2g}$-symmetry **$\pi$ orbitals** that mix directly with metal $t_{2g}$ orbitals ($d_{xy}, d_{xz}, d_{yz}$):
- **$\pi$-Donor Ligands ($\ce{I-, Br-, Cl-, F-, OH-, O^{2-}}$):** Possess **filled, lower-energy** lone-pair $p_\pi$ orbitals. Mixing with metal $t_{2g}$ creates a lower ligand-centered bonding $t_{2g}$ level and raises the metal-centered **$t_{2g}^*$ level upward**, **shrinking** the gap $\Delta_o = E(e_g^*) - E(t_{2g}^*)$ $\implies$ **weak-field ligands**.
- **Pure $\sigma$-Donor Ligands ($\ce{NH3, en}$):** No accessible $\pi$ orbitals $\implies$ metal $t_{2g}$ stays unshifted $\implies$ **intermediate-field ligands**.
- **$\pi$-Acceptor Ligands ($\ce{CO, CN-, bpy, PR3}$):** Possess **empty, higher-energy $\pi^*$ orbitals**. Mixing via Dewar-Chatt-Duncanson backbonding lowers the metal-centered **$t_{2g}$ level sharply downward** while raising $\pi^*$ $\implies$ **substantially enlarging $\Delta_o$** $\implies$ **strong-field ligands**.

Thus the spectrochemical series is not an electrostatic charge ladder; it is an **orbital $\pi$-bonding ladder**:
$$\underbrace{\ce{I- < Br- < Cl- < F- < OH-}}_{\pi\text{-donors (small }\Delta_o\text{)}} < \underbrace{\ce{H2O < NH3 < en}}_{\sigma\text{-donors (medium }\Delta_o\text{)}} < \underbrace{\ce{bpy < CN- < CO}}_{\pi\text{-acceptors (large }\Delta_o\text{)}}$$`,
        },
        {
          id: 'chem-24-4-b3',
          heading: String.raw`3. The Jahn-Teller Theorem and Tetragonal Elongation`,
          bodyTex: String.raw`**Jahn-Teller Theorem (1937):** "Any nonlinear molecule in an electronically degenerate ground state will spontaneously distort geometrically to lower its symmetry, lift the degeneracy, and lower its total electronic energy."

In octahedral complexes, unequal occupation of the **$\sigma$-antibonding $e_g^*$ orbitals** produces **strong, readily observed static distortions** (whereas unequal $t_{2g}$ occupation gives subtle, often dynamic distortions because $t_{2g}$ orbitals do not point directly at the ligands):
- **Strong Jahn-Teller Ions:** **$d^9$ ($\ce{Cu^{2+}}$)** ($t_{2g}^6 e_g^3$), **high-spin $d^4$ ($\ce{Cr^{2+}, Mn^{3+}}$)** ($t_{2g}^3 e_g^1$), and **low-spin $d^7$ ($\ce{Co^{2+}, Ni^{3+}}$)** ($t_{2g}^6 e_g^1$).
- **Zero Jahn-Teller Distortion:** $d^0$, $d^3$ ($t_{2g}^3$), high-spin $d^5$ ($t_{2g}^3 e_g^2$), low-spin $d^6$ ($t_{2g}^6$), $d^8$ ($t_{2g}^6 e_g^2$), and $d^{10}$.

**Tetragonal Elongation ($z$-out, $O_h \to D_{4h}$):** Stretching the two axial ligands along $\pm z$ lowers every $z$-containing orbital ($d_{z^2}$ drops by $-\dfrac{1}{2}\delta_1$; $d_{xz}, d_{yz}$ drop by $-\dfrac{1}{3}\delta_2$) while raising purely equatorial orbitals ($d_{x^2 - y^2}$ rises by $+\dfrac{1}{2}\delta_1$; $d_{xy}$ rises by $+\dfrac{2}{3}\delta_2$, where $\delta_1$ and $\delta_2$ are the $e_g$ and $t_{2g}$ tetragonal splitting gaps). For $d^9$ $\ce{[Cu(H2O)6]^{2+}}$ ($t_{2g}^6 e_g^3$), putting $2\;e^-$ in lowered $d_{z^2}$ and $1\;e^-$ in raised $d_{x^2 - y^2}$ yields a net stabilization of **$-\dfrac{1}{2}\delta_1$**, stretching the two axial $\ce{Cu-O}$ bonds to **$238\;\mathrm{pm}$** compared with four tight equatorial bonds at **$197\;\mathrm{pm}$**. This also explains why adding aqueous $\ce{NH3}$ to $\ce{Cu^{2+}}$ forms deep-blue $\ce{[Cu(NH3)4(H2O)2]^{2+}}$ cleanly: displacing the two weakly bound axial waters ($K_5, K_6$) is thermodynamically unfavorable.`,
        },
      ],
      visualId: 'chem-lft-jahn-teller',
      workedExamples: [
        {
          id: 'chem-24-4-ex1',
          number: '24.4.1',
          title: String.raw`Explaining $\Delta_o(\ce{CO}) > \Delta_o(\ce{NH3}) > \Delta_o(\ce{Cl-})$ via LFT $\pi$-Bonding`,
          promptTex: String.raw`Explain why electrostatic Crystal Field Theory predicts the incorrect order $\Delta_o(\ce{Cl-}) > \Delta_o(\ce{NH3}) > \Delta_o(\ce{CO})$, and show how Ligand Field MO Theory accounts for the experimental spectrochemical order $\Delta_o(\ce{Cl-}) < \Delta_o(\ce{NH3}) < \Delta_o(\ce{CO})$.`,
          stepsNote: String.raw`Track how each ligand shifts the metal $t_{2g}$ level relative to $e_g^*$.`,
          solutionTex: String.raw`- **Why CFT fails:** Purely electrostatic CFT ranks ligands by negative charge and dipole moment: anionic $\ce{Cl-}$ ($-1$ charge) should repel $d$ orbitals far more strongly than neutral $\ce{NH3}$ ($\mu = 1.47\;\mathrm{D}$) or nearly nonpolar neutral $\ce{CO}$ ($\mu = 0.11\;\mathrm{D}$). Experimentally the order is **completely inverted**.
- **How LFT resolves it:**
  1. **$\ce{Cl-}$ ($\pi$-donor):** Filled $3p_\pi$ orbitals on $\ce{Cl-}$ mix with metal $t_{2g}$, pushing the metal-centered $t_{2g}^*$ orbital **upward** closer to $e_g^* \implies$ **smallest $\Delta_o$**.
  2. **$\ce{NH3}$ (pure $\sigma$-donor):** Has no $\pi$ orbitals, so metal $t_{2g}$ stays nonbonding $\implies$ **intermediate $\Delta_o$**.
  3. **$\ce{CO}$ ($\pi$-acceptor):** Empty $\pi^*(\ce{CO})$ orbitals accept metal $t_{2g}$ backbonding, pulling the bonding $t_{2g}$ level **sharply downward** away from $e_g^* \implies$ **largest $\Delta_o$**.`,
        },
        {
          id: 'chem-24-4-ex2',
          number: '24.4.2',
          title: String.raw`Calculating Jahn-Teller Stabilization Energies Across $d^3, d^4, d^8,$ and $d^9$`,
          promptTex: String.raw`For tetragonal $z$-out elongation ($d_{z^2}$ at $-\dfrac{1}{2}\delta_1$, $d_{x^2 - y^2}$ at $+\dfrac{1}{2}\delta_1$; $d_{xz}, d_{yz}$ at $-\dfrac{1}{3}\delta_2$, $d_{xy}$ at $+\dfrac{2}{3}\delta_2$), calculate the net Jahn-Teller electronic stabilization energy for octahedral (a) $d^3$ $\ce{[Cr(H2O)6]^{3+}}$, (b) high-spin $d^4$ $\ce{[Cr(H2O)6]^{2+}}$, (c) $d^8$ $\ce{[Ni(H2O)6]^{2+}}$, and (d) $d^9$ $\ce{[Cu(H2O)6]^{2+}}$.`,
          stepsNote: String.raw`Sum orbital energy shifts over all electrons in $t_{2g}$ and $e_g$; filled or half-filled subshells always sum to zero.`,
          solutionTex: String.raw`- **(a) $d^3$ $\ce{[Cr(H2O)6]^{3+}}$ ($t_{2g}^3 e_g^0$):**
$$\Delta E_{\mathrm{JT}} = 2\!\left(-\dfrac{1}{3}\delta_2\right) + 1\!\left(+\dfrac{2}{3}\delta_2\right) = 0 \quad (\text{symmetric } O_h)$$
- **(b) High-spin $d^4$ $\ce{[Cr(H2O)6]^{2+}}$ ($t_{2g}^3 e_g^1$):** The $t_{2g}^3$ shell sums to $0$, while the single $e_g$ electron drops into $d_{z^2}$:
$$\Delta E_{\mathrm{JT}} = 0 + 1\!\left(-\dfrac{1}{2}\delta_1\right) = -\dfrac{1}{2}\delta_1 \quad (\text{strong } z\text{-out elongation})$$
- **(c) $d^8$ $\ce{[Ni(H2O)6]^{2+}}$ ($t_{2g}^6 e_g^2$):** Both filled $t_{2g}^6$ and half-filled $e_g^2$ sum to zero:
$$\Delta E_{\mathrm{JT}} = 0 \quad (\text{symmetric } O_h)$$
- **(d) $d^9$ $\ce{[Cu(H2O)6]^{2+}}$ ($t_{2g}^6 e_g^3$):** Filled $t_{2g}^6$ sums to $0$, while $(d_{z^2})^2(d_{x^2 - y^2})^1$ yields:
$$\Delta E_{\mathrm{JT}} = 2\!\left(-\dfrac{1}{2}\delta_1\right) + 1\!\left(+\dfrac{1}{2}\delta_1\right) = -\dfrac{1}{2}\delta_1 \quad (\text{strong } z\text{-out elongation})$$`,
        },
        {
          id: 'chem-24-4-ex3',
          number: '24.4.3',
          title: String.raw`Anomalous Stepwise Formation Constants of $\ce{[Cu(NH3)_n(H2O)_{6-n}]^{2+}}$`,
          promptTex: String.raw`For aqueous $\ce{Cu^{2+}} + n\;\ce{NH3}$, the stepwise formation constants are $\log K_1 = 4.0$, $\log K_2 = 3.2$, $\log K_3 = 2.7$, $\log K_4 = 2.0$, yet $\log K_5 = -0.5$ and $\log K_6 \approx -2.5$. Explain this abrupt decrease after $n = 4$ using the Jahn-Teller effect, and explain why the tris-ethylenediamine complex $\ce{[Cu(en)3]^{2+}}$ also has an anomalously small $K_3$.`,
          stepsNote: String.raw`The four equatorial sites are short and strongly bound, whereas the two axial sites are Jahn-Teller elongated and weakly bound.`,
          solutionTex: String.raw`In Jahn-Teller elongated $d^9$ $\ce{[Cu(H2O)6]^{2+}}$, the first four $\ce{NH3}$ molecules smoothly replace the four tight equatorial water ligands to form square-planar-like $\ce{[Cu(NH3)4(H2O)2]^{2+}}$ ($\log K_1$ through $\log K_4$ drop normally by statistical factors). Replacing the $5$th and $6$th weakly bound **axial** water ligands with stronger-field $\ce{NH3}$ forces $\ce{NH3}$ into long, electronically repulsive axial positions where it opposes the Jahn-Teller stabilization (or forces costly reorganization), causing $K_5$ and $K_6$ to plunge below $1$. Likewise, binding a **third** $\mathrm{en}$ ring to $\ce{[Cu(en)2(H2O)2]^{2+}}$ must span one axial and one equatorial position, distorting the ideal axial elongation and causing $K_3(\ce{Cu^{2+}}) \ll K_3(\ce{Ni^{2+}})$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-4-pp1',
          number: '24.4.1',
          title: String.raw`Classifying Ligands by $\sigma$- and $\pi$-Bonding Character`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each ligand as a $\pi$-donor, pure $\sigma$-donor, or $\pi$-acceptor and state its qualitative effect on $\Delta_o$: (a) $\ce{Br-}$, (b) $\ce{en}$, (c) $\ce{CN-}$, and (d) $\ce{O^{2-}}$.`,
          hintTex: String.raw`Check whether the donor atom carries extra filled lone pairs ($\pi$-donor) or empty low-lying $\pi^*$ orbitals ($\pi$-acceptor).`,
          solutionTex: String.raw`- (a) $\ce{Br-}$: **$\pi$-donor** (pushes $t_{2g}^*$ up, **shrinks $\Delta_o$**).
- (b) $\ce{en}$: **Pure $\sigma$-donor** (leaves $t_{2g}$ nonbonding, **medium $\Delta_o$**).
- (c) $\ce{CN-}$: **$\pi$-acceptor** (pulls $t_{2g}$ down via backbonding, **enlarges $\Delta_o$**).
- (d) $\ce{O^{2-}}$: **Strong $\pi$-donor** (two filled $p_\pi$ pairs push $t_{2g}^*$ strongly up, **very weak-field $\Delta_o$** in $O_h$).`,
        },
        {
          id: 'chem-24-4-pp2',
          number: '24.4.2',
          title: String.raw`Predicting Strong, Weak, or Zero Jahn-Teller Distortion`,
          difficulty: 'Standard',
          promptTex: String.raw`Predict whether each octahedral complex exhibits **strong** static Jahn-Teller distortion, **weak** (often dynamic) distortion, or **zero** distortion: (a) $\ce{[Ti(H2O)6]^{3+}}$ ($d^1$), (b) $\ce{[Mn(H2O)6]^{2+}}$ (HS $d^5$), (c) $\ce{[Co(CN)6]^{4-}}$ (LS $d^7$), and (d) $\ce{[MnF6]^{3-}}$ (HS $d^4$).`,
          hintTex: String.raw`Unequal $e_g^*$ = strong JT; unequal $t_{2g}$ = weak JT; symmetric $t_{2g}$ and $e_g^*$ = zero JT.`,
          solutionTex: String.raw`- (a) $\ce{[Ti(H2O)6]^{3+}}$ ($t_{2g}^1 e_g^0$): **Weak** (unequal $t_{2g}$).
- (b) $\ce{[Mn(H2O)6]^{2+}}$ ($t_{2g}^3 e_g^2$): **Zero** (both subshells half-filled).
- (c) $\ce{[Co(CN)6]^{4-}}$ ($t_{2g}^6 e_g^1$): **Strong** (unequal $e_g^1$; in fact loses one $\ce{CN-}$ in water to form $5$-coordinate $\ce{[Co(CN)5]^{3-}}$).
- (d) $\ce{[MnF6]^{3-}}$ ($t_{2g}^3 e_g^1$): **Strong** (unequal $e_g^1$ causes pronounced $z$-out elongation).`,
        },
        {
          id: 'chem-24-4-pp3',
          number: '24.4.3',
          title: String.raw`Why $z$-Out Elongation Wins Over $z$-In Compression in $d^9$ $\ce{Cu^{2+}}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`In first-order crystal field theory, both $z$-out elongation ($d_{z^2}$ at $-\dfrac{1}{2}\delta_1$, $d_{x^2 - y^2}$ at $+\dfrac{1}{2}\delta_1$) and $z$-in compression ($d_{x^2 - y^2}$ at $-\dfrac{1}{2}\delta_1$, $d_{z^2}$ at $+\dfrac{1}{2}\delta_1$) give the exact same first-order stabilization $-\dfrac{1}{2}\delta_1$ for $d^9$ $\ce{Cu^{2+}}$. Explain via **second-order $3d_{z^2}$-$4s$ orbital mixing** (both share $a_{1g}$ symmetry in $D_{4h}$) why almost all $d^9$ $\ce{Cu^{2+}}$ complexes choose **$z$-out elongation** over $z$-in compression.`,
          hintTex: String.raw`In $D_{4h}$, $d_{z^2}$ and higher-energy empty $4s$ both belong to $a_{1g}$ and mix, pushing the occupied $d_{z^2}$ level further **downward**.`,
          solutionTex: String.raw`Lowering symmetry from $O_h$ to $D_{4h}$ puts both metal $3d_{z^2}$ and the empty higher-energy $4s$ orbital into the exact same totally symmetric irreducible representation ($a_{1g}$). Second-order perturbation mixing between $3d_{z^2}$ and $4s$ pushes the lower $3d_{z^2}$-based orbital further **downward** by an extra stabilization $\Delta E_{s\text{-}d} < 0$ (while $d_{x^2 - y^2}$ belongs to $b_{1g}$ and cannot mix with $4s$).
- Under **$z$-out elongation**, $d_{z^2}$ holds **$2$ electrons** $\implies$ extra stabilization $= 2\,\Delta E_{s\text{-}d}$.
- Under **$z$-in compression**, $d_{z^2}$ holds only **$1$ electron** $\implies$ extra stabilization $= 1\,\Delta E_{s\text{-}d}$.
Thus $3d_{z^2}$-$4s$ mixing breaks the first-order tie cleanly in favor of **$z$-out elongation**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'LFT Frontier Splitting Gap',
          formulaTex: String.raw`\Delta_o = E(e_g^*) - E(t_{2g})`,
          conditionNote: String.raw`$\pi$-donors raise $t_{2g}^*$ (decreasing $\Delta_o$); $\pi$-acceptors lower $t_{2g}$ (increasing $\Delta_o$).`,
        },
        {
          name: 'Tetragonal Jahn-Teller Stabilization ($e_g^1$ or $e_g^3$)',
          formulaTex: String.raw`\Delta E_{\mathrm{JT}} = -\dfrac{1}{2}\delta_1 \qquad (d^9,\;\text{HS }d^4,\;\text{LS }d^7)`,
          conditionNote: String.raw`Where $\delta_1 = E(d_{x^2 - y^2}) - E(d_{z^2})$ is the tetragonal $e_g$ splitting under $z$-out elongation.`,
        },
      ],
      commonMistakes: [
        String.raw`Explaining the high field strength of $\ce{CO}$ and $\ce{CN-}$ by "strong electrostatic repulsion"; neutral $\ce{CO}$ has a very small dipole moment and achieves its large $\Delta_o$ through **$d_\pi \to \pi^*$ backbonding** that lowers $t_{2g}$ substantially.`,
        String.raw`Predicting strong Jahn-Teller distortion for $d^8$ $\ce{[Ni(H2O)6]^{2+}}$ or $d^3$ $\ce{[Cr(H2O)6]^{3+}}$; both have symmetrically occupied $t_{2g}$ and $e_g^*$ levels and stay strictly regular octahedra.`,
        String.raw`Forgetting that $e_g^*$ in LFT is metal-ligand $\sigma$-antibonding, not merely an electrostatic level.`,
      ],
    },
    {
      id: 'chem-24-5',
      chapterNumber: 24,
      sectionCode: '24.5',
      title: String.raw`Electronic Spectroscopy of Complexes: $d$-$d$ Colors, Selection Rules, Charge-Transfer Bands, and Racah $B$`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-8-1', 'chem-24-3', 'chem-24-4'],
      toolConnections: [
        {
          pageId: 'spectrophotometry',
          label: 'UV-Vis Spectrophotometry & Beer-Lambert Lab',
          context: String.raw`Compare molar absorptivities $\varepsilon$ across spin-forbidden, Laporte-forbidden $d$-$d$, and allowed charge-transfer bands.`,
        },
        {
          pageId: 'crystal-field',
          label: 'Crystal Field Color & Splitting Explorer',
          context: String.raw`Convert $\lambda_{\max}$ directly into $\Delta_o$ and inspect the complementary visible color wheel.`,
        },
      ],
      learningObjectives: [
        String.raw`Convert visible absorption peak wavelength $\lambda_{\max}$ into wavenumber $\tilde{\nu}$ and molar crystal-field splitting $\Delta_o = \dfrac{N_A h c}{\lambda_{\max}}$, and predict observed solution color via the **complementary color wheel**.`,
        String.raw`Apply the **Spin ($\Delta S = 0$)** and **Laporte ($g \leftrightarrow u$)** selection rules (plus vibronic relaxation and $T_d$ $p$-$d$ mixing) to explain why molar absorptivities $\varepsilon$ span five orders of magnitude across $d$-$d$ and **charge-transfer ($\mathrm{LMCT}/\mathrm{MLCT}$)** bands.`,
        String.raw`Extract both $\Delta_o$ and the **Racah interelectronic repulsion parameter $B$** (and **nephelauxetic ratio $\beta = \dfrac{B}{B_0}$**) from multi-electron $d$-$d$ spectra such as octahedral $d^8$ $\ce{[Ni(H2O)6]^{2+}}$.`,
      ],
      overviewTex: String.raw`Why is aqueous $\ce{[Mn(H2O)6]^{2+}}$ virtually colorless ($\varepsilon = 0.02\;\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$), $\ce{[Co(H2O)6]^{2+}}$ pale pink ($\varepsilon = 10$), tetrahedral $\ce{[CoCl4]^{2-}}$ vivid cobalt blue ($\varepsilon = 600$), and permanganate $\ce{MnO4-}$ ($d^0$) intensely deep purple ($\varepsilon = 2400$)? Quantum **selection rules** and **charge-transfer transitions** explain every hue and intensity across coordination chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-24-5-b1',
          heading: String.raw`1. Complementary Color Wheel and Extracting $\Delta_o$ from $\lambda_{\max}$`,
          bodyTex: String.raw`When white light passes through a complex ion solution, photons matching an allowed electronic transition energy ($\Delta E = \Delta_o$ for $d^1$ or $d^9$) are absorbed, and the eye observes the **complementary (transmitted) color**:
- Absorbs **violet** ($400\text{ to }430\;\mathrm{nm}$, large $\Delta_o$) $\implies$ appears **yellow**.
- Absorbs **blue** ($430\text{ to }490\;\mathrm{nm}$) $\implies$ appears **orange**.
- Absorbs **blue-green** ($490\text{ to }520\;\mathrm{nm}$) $\implies$ appears **red-violet / purple** (e.g., $\ce{[Ti(H2O)6]^{3+}}$, $\lambda_{\max} = 493\;\mathrm{nm}$).
- Absorbs **green** ($520\text{ to }560\;\mathrm{nm}$) $\implies$ appears **magenta / red-purple** (e.g., $\ce{MnO4-}$, $\lambda_{\max} = 525\;\mathrm{nm}$).
- Absorbs **yellow-orange** ($580\text{ to }620\;\mathrm{nm}$) $\implies$ appears **blue** (e.g., $\ce{[Cu(NH3)4(H2O)2]^{2+}}$).
- Absorbs **red** ($650\text{ to }750\;\mathrm{nm}$, small $\Delta_o$) $\implies$ appears **green / blue-green** (e.g., $\ce{[Ni(H2O)6]^{2+}}$).

Converting peak wavelength $\lambda_{\max}$ (in $\mathrm{nm}$) directly into spectroscopic wavenumber $\tilde{\nu}$ ($\mathrm{cm^{-1}}$) and molar energy $\Delta_o$ ($\mathrm{kJ\cdot mol^{-1}}$):
$$\tilde{\nu}\;(\mathrm{cm^{-1}}) = \dfrac{10^7}{\lambda_{\max}\;(\mathrm{nm})}, \qquad \Delta_o\;(\mathrm{kJ\cdot mol^{-1}}) = \dfrac{N_A h c}{\lambda_{\max}} = \dfrac{1.1963 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}}{\lambda_{\max}\;(\mathrm{nm})}$$
where $N_A$ is Avogadro's number, $h$ is Planck's constant, and $c$ is the speed of light (note $1\;\mathrm{kJ\cdot mol^{-1}} = 83.59\;\mathrm{cm^{-1}}$).`,
        },
        {
          id: 'chem-24-5-b2',
          heading: String.raw`2. Spin and Laporte Selection Rules and the Intensity Hierarchy`,
          bodyTex: String.raw`The electric-dipole transition intensity (molar absorptivity $\varepsilon$ in Beer-Lambert's law $A = \varepsilon b c$, where $A$ is absorbance, $b$ is path length, and $c$ is molar concentration) is governed by two strict quantum selection rules:
1. **Spin Selection Rule ($\Delta S = 0$):** Photon absorption cannot flip an electron's spin; transitions that change the number of unpaired electrons are **spin-forbidden** (relaxed weakly only by spin-orbit coupling).
2. **Laporte (Parity) Selection Rule ($\Delta l = \pm 1$, $g \leftrightarrow u$):** In any **centrosymmetric** molecule (possessing an inversion center $i$, such as $O_h$ or $D_{4h}$), transitions must change parity ($g \to u$ or $u \to g$). Because all five $d$ orbitals are symmetric under inversion (**gerade, $g$**), every $d \to d$ transition ($g \to g$) is formally **Laporte-forbidden**.

Relaxing these rules produces a crisp five-order-of-magnitude intensity ladder:
$$\begin{array}{llll}
\hline
\textbf{Transition Class} & \textbf{Selection Status} & \text{Typical }\varepsilon\;(\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}) & \textbf{Classic Example} \\
\hline
\text{Octahedral HS }d^5\;(d\text{-}d) & \text{Spin- \& Laporte-forbidden} & 0.01\text{ to }0.1 & \ce{[Mn(H2O)6]^{2+}}\;(\text{nearly colorless}) \\
\text{Octahedral }d\text{-}d\;(\Delta S = 0) & \text{Spin-allowed, Laporte-forbidden} & 5\text{ to }50 & \ce{[Co(H2O)6]^{2+}}\;(\text{pale pink}) \\
\text{Tetrahedral }d\text{-}d\;(\Delta S = 0) & \text{Spin-allowed, no }i\;(p\text{-}d\text{ mixing}) & 200\text{ to }1000 & \ce{[CoCl4]^{2-}}\;(\text{vivid blue}) \\
\text{Charge Transfer (LMCT/MLCT)} & \text{Spin- \& Laporte-allowed} & 10^3\text{ to }10^5 & \ce{MnO4-}\;(\text{intense purple}) \\
\hline
\end{array}$$

- **Why $O_h$ $d$-$d$ transitions still appear weakly:** Asymmetric stretching vibrations temporarily destroy the inversion center (**vibronic coupling**), borrowing slight intensity ($\varepsilon \approx 5\text{ to }50$) and broadening the band.
- **Why $T_d$ complexes are $50\times$ more intense than $O_h$:** A tetrahedron lacks an inversion center, allowing $t_2$ $d$-orbitals to mix directly with $t_2$ $p$-orbitals and relaxing the Laporte rule dramatically.`,
        },
        {
          id: 'chem-24-5-b3',
          heading: String.raw`3. Charge-Transfer Bands ($\mathrm{LMCT}$ / $\mathrm{MLCT}$) and Multi-Electron Racah $B$`,
          bodyTex: String.raw`**Charge-Transfer ($\mathrm{CT}$) Transitions:** Fully spin- and Laporte-allowed ($\varepsilon = 10^3\text{ to }10^5\;\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$) electronic transitions that transfer an electron between ligand-centered and metal-centered MOs:
- **Ligand-to-Metal Charge Transfer ($\mathrm{LMCT}$):** Occurs when an **easily reduced, high-oxidation-state metal** ($d^0$ or $d^5$) binds an **easily oxidized $\pi$-donor ligand** ($\ce{O^{2-}, S^{2-}, SCN-, I-}$). Classic examples: intense purple **$\ce{MnO4-}$** ($d^0$, $\ce{O}\;2p \to \ce{Mn}\;3d$, $\varepsilon = 2400$), orange **$\ce{Cr2O7^{2-}}$** ($d^0$), yellow $\ce{CdS}$ pigment, and blood-red **$\ce{[Fe(SCN)(H2O)5]^{2+}}$** ($\varepsilon \approx 5000$).
- **Metal-to-Ligand Charge Transfer ($\mathrm{MLCT}$):** Occurs when an **electron-rich, low-oxidation-state metal** ($\ce{Fe^{2+}, Ru^{2+}, Cu^+}$) binds a **$\pi$-acceptor ligand** with low-lying empty $\pi^*$ orbitals ($\ce{bpy}$, phenanthroline). Examples: vivid red $\ce{[Fe(bpy)3]^{2+}}$ and orange **$\ce{[Ru(bpy)3]^{2+}}$** (the flagship visible-light photoredox catalyst).

**Multi-Electron Spectra, Racah Parameter $B$, and the Nephelauxetic Effect:** While $d^1$ ($\ce{Ti^{3+}}$) and $d^9$ ($\ce{Cu^{2+}}$) exhibit a single $t_{2g} \to e_g$ band at exactly $\Delta_o$, multi-electron ions ($d^2, d^3, d^7, d^8$) experience electron-electron repulsion quantified by the **Racah parameter $B$** (mapped in **Tanabe-Sugano diagrams**), producing **three** spin-allowed $d$-$d$ bands. For octahedral $d^8$ ($\ce{[Ni(H2O)6]^{2+}}$, ground term $\ce{^3A_{2g}}$), the lowest band equals $\Delta_o$ directly ($\tilde{\nu}_1 = \Delta_o$), while the sum of the two higher bands ($\ce{^3A_{2g} -> ^3T_{1g}(F)}$ and $\ce{^3T_{1g}(P)}$) satisfies the exact diagonal-trace identity:
$$\tilde{\nu}_1 = \Delta_o, \qquad \tilde{\nu}_2 + \tilde{\nu}_3 = 3\Delta_o + 15 B \implies B = \dfrac{\tilde{\nu}_2 + \tilde{\nu}_3 - 3\tilde{\nu}_1}{15}$$
In every coordination complex, $B$ is **smaller** than the free gaseous ion value $B_0$: the **nephelauxetic ("cloud-expanding") ratio** $\beta = \dfrac{B}{B_0} < 1$ directly measures metal-ligand **covalency** (delocalization of $d$ electrons onto ligands lowers interelectronic repulsion, with $\beta$ dropping sharply from ionic $\ce{F-}$ toward covalent $\ce{I-}, \ce{CN-}$).`,
        },
      ],
      visualId: 'chem-uvvis-color-selection',
      workedExamples: [
        {
          id: 'chem-24-5-ex1',
          number: '24.5.1',
          title: String.raw`Extracting $\Delta_o$ from $\ce{[Ti(H2O)6]^{3+}}$, $\ce{[TiF6]^{3-}}$, and $\ce{[Ti(CN)6]^{3-}}$`,
          promptTex: String.raw`Three $d^1$ titanium(III) complexes show absorption peaks at $\lambda_{\max} = 529\;\mathrm{nm}$ ($\ce{[TiF6]^{3-}}$), $493\;\mathrm{nm}$ ($\ce{[Ti(H2O)6]^{3+}}$), and $448\;\mathrm{nm}$ ($\ce{[Ti(CN)6]^{3-}}$). Calculate $\tilde{\nu}$ (in $\mathrm{cm^{-1}}$) and $\Delta_o$ (in $\mathrm{kJ\cdot mol^{-1}}$) for $\ce{[Ti(H2O)6]^{3+}}$, predict its color, and confirm the spectrochemical order from all three $\Delta_o$ values.`,
          stepsNote: String.raw`Use $\tilde{\nu} = \dfrac{10^7}{\lambda_{\max}\;(\mathrm{nm})}$ and $\Delta_o = \dfrac{1.1963 \times 10^5}{\lambda_{\max}\;(\mathrm{nm})}$.`,
          solutionTex: String.raw`For **$\ce{[Ti(H2O)6]^{3+}}$** ($\lambda_{\max} = 493\;\mathrm{nm}$, blue-green absorption $\implies$ complementary **red-violet / purple** color):
$$\tilde{\nu} = \dfrac{10^7}{493} = 20{,}284\;\mathrm{cm^{-1}}, \qquad \Delta_o = \dfrac{1.1963 \times 10^5}{493} = 242.7\;\mathrm{kJ\cdot mol^{-1}}$$
Comparing all three complexes:
- $\ce{[TiF6]^{3-}}$ ($529\;\mathrm{nm}$): $\Delta_o = \dfrac{1.1963 \times 10^5}{529} = 226.1\;\mathrm{kJ\cdot mol^{-1}}$.
- $\ce{[Ti(H2O)6]^{3+}}$ ($493\;\mathrm{nm}$): $\Delta_o = 242.7\;\mathrm{kJ\cdot mol^{-1}}$.
- $\ce{[Ti(CN)6]^{3-}}$ ($448\;\mathrm{nm}$): $\Delta_o = \dfrac{1.1963 \times 10^5}{448} = 267.0\;\mathrm{kJ\cdot mol^{-1}}$.

Thus $\Delta_o$ increases smoothly in the exact spectrochemical order $\ce{F- < H2O < CN-}$, shifting $\lambda_{\max}$ to shorter wavelengths (blue shift).`,
        },
        {
          id: 'chem-24-5-ex2',
          number: '24.5.2',
          title: String.raw`Explaining the $10^5$-Fold Molar Absorptivity Span Across Four Iconic Complexes`,
          promptTex: String.raw`Account quantitatively for the progressive surge in molar absorptivity $\varepsilon$ (in $\mathrm{L\cdot mol^{-1}\cdot cm^{-1}}$) across: (a) $\ce{[Mn(H2O)6]^{2+}}$ ($\varepsilon = 0.02$), (b) $\ce{[Co(H2O)6]^{2+}}$ ($\varepsilon = 10$), (c) $\ce{[CoCl4]^{2-}}$ ($\varepsilon = 600$), and (d) $\ce{MnO4-}$ ($\varepsilon = 2400$).`,
          stepsNote: String.raw`Evaluate each complex against both the Spin ($\Delta S = 0$) and Laporte ($g \leftrightarrow u$) selection rules.`,
          solutionTex: String.raw`- **(a) $\ce{[Mn(H2O)6]^{2+}}$ (HS $d^5$, $O_h$, $\varepsilon = 0.02$):** Every $d$-$d$ excitation must pair two parallel spins ($\Delta S = -1$) and occur between $g$ orbitals. Being **doubly forbidden (spin + Laporte)** makes aqueous $\ce{Mn^{2+}}$ virtually colorless (faint pink only in concentrated solutions).
- **(b) $\ce{[Co(H2O)6]^{2+}}$ (HS $d^7$, $O_h$, $\varepsilon = 10$):** Has spin-allowed ($\Delta S = 0$) $t_{2g} \to e_g$ transitions, still **Laporte-forbidden** ($g \to g$), gaining modest intensity via vibronic coupling (pale pink).
- **(c) $\ce{[CoCl4]^{2-}}$ ($d^7$, $T_d$, $\varepsilon = 600$):** Spin-allowed and lacks an inversion center; **$p$-$d$ orbital mixing** relaxes the Laporte rule strongly ($\approx 60\times$ more intense, deep cobalt blue).
- **(d) $\ce{MnO4-}$ ($d^0$, $T_d$, $\varepsilon = 2400$):** Has zero $d$ electrons, so no $d$-$d$ transitions exist. Its intense purple color is a **fully spin- and Laporte-allowed $\mathrm{LMCT}$** transition transferring an electron from filled $\ce{O}\;2p$ orbitals into empty $\ce{Mn}\;3d$ orbitals.`,
        },
        {
          id: 'chem-24-5-ex3',
          number: '24.5.3',
          title: String.raw`Extracting $\Delta_o$, Racah $B$, and Nephelauxetic $\beta$ of $\ce{[Ni(H2O)6]^{2+}}$`,
          promptTex: String.raw`Octahedral $d^8$ $\ce{[Ni(H2O)6]^{2+}}$ exhibits three spin-allowed $d$-$d$ absorption bands at $\tilde{\nu}_1 = 8{,}500\;\mathrm{cm^{-1}}$, $\tilde{\nu}_2 = 13{,}800\;\mathrm{cm^{-1}}$, and $\tilde{\nu}_3 = 25{,}300\;\mathrm{cm^{-1}}$. Using the free-ion Racah parameter $B_0(\ce{Ni^{2+}}) = 1{,}041\;\mathrm{cm^{-1}}$, determine $\Delta_o$, the complex Racah parameter $B$, and the nephelauxetic ratio $\beta = \dfrac{B}{B_0}$.`,
          stepsNote: String.raw`Apply the exact octahedral $d^8$ trace identity $\tilde{\nu}_1 = \Delta_o$ and $\tilde{\nu}_2 + \tilde{\nu}_3 = 3\Delta_o + 15 B$.`,
          solutionTex: String.raw`- **Step 1 (Octahedral splitting $\Delta_o$):** Directly equals the first transition ($\ce{^3A_{2g} -> ^3T_{2g}}$):
$$\Delta_o = \tilde{\nu}_1 = 8{,}500\;\mathrm{cm^{-1}}$$
- **Step 2 (Racah parameter $B$):**
$$B = \dfrac{\tilde{\nu}_2 + \tilde{\nu}_3 - 3\tilde{\nu}_1}{15} = \dfrac{13{,}800 + 25{,}300 - 3(8{,}500)}{15} = \dfrac{39{,}100 - 25{,}500}{15} = \dfrac{13{,}600}{15} = 907\;\mathrm{cm^{-1}}$$
- **Step 3 (Nephelauxetic ratio $\beta$):**
$$\beta = \dfrac{B}{B_0} = \dfrac{907\;\mathrm{cm^{-1}}}{1{,}041\;\mathrm{cm^{-1}}} = 0.871$$
A $13\%$ reduction in $B$ shows modest covalent expansion of $\ce{Ni^{2+}}$'s $3d$ cloud onto the six aqua ligands (contrast more covalent $\ce{[Ni(en)3]^{2+}}$, where $\beta \approx 0.78$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-5-pp1',
          number: '24.5.1',
          title: String.raw`Why $\ce{[Zn(H2O)6]^{2+}}$ and $\ce{[Sc(H2O)6]^{3+}}$ Are Colorless`,
          difficulty: 'Foundational',
          promptTex: String.raw`Explain why aqueous $\ce{[Sc(H2O)6]^{3+}}$ ($d^0$) and $\ce{[Zn(H2O)6]^{2+}}$ ($d^{10}$) are completely colorless, whereas $d^0$ $\ce{CrO4^{2-}}$ is bright yellow.`,
          hintTex: String.raw`Check both $d$-$d$ transitions and the energy of $\mathrm{LMCT}$ transitions.`,
          solutionTex: String.raw`Neither $d^0$ $\ce{Sc^{3+}}$ nor $d^{10}$ $\ce{Zn^{2+}}$ can undergo $d$-$d$ transitions (no $d$ electrons to promote in $d^0$; no empty $d$ orbitals to accept electrons in $d^{10}$), and their $\mathrm{LMCT}$ bands lie far in the ultraviolet because $\ce{Sc^{3+}}$ and $\ce{Zn^{2+}}$ are hard to reduce and $\ce{H2O}$ is hard to oxidize. By contrast, high-valent $\ce{Cr(+6)}$ in $\ce{CrO4^{2-}}$ is easily reduced and $\ce{O^{2-}}$ is an electron-rich donor, pushing its allowed $\mathrm{LMCT}$ band into the violet visible region ($\implies$ bright yellow color).`,
        },
        {
          id: 'chem-24-5-pp2',
          number: '24.5.2',
          title: String.raw`Color Shift from $\ce{[Cu(H2O)6]^{2+}}$ to $\ce{[Cu(NH3)4(H2O)2]^{2+}}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Adding excess aqueous $\ce{NH3}$ to pale-blue $\ce{[Cu(H2O)6]^{2+}}$ ($\lambda_{\max} = 800\;\mathrm{nm}$, $\varepsilon = 12$) produces deep royal-blue $\ce{[Cu(NH3)4(H2O)2]^{2+}}$ ($\lambda_{\max} = 600\;\mathrm{nm}$, $\varepsilon = 55$). Calculate the shift in absorption energy (in $\mathrm{kJ\cdot mol^{-1}}$) and explain both the shift to shorter wavelength and the $4.5$-fold increase in intensity.`,
          hintTex: String.raw`Compare $\ce{H2O}$ vs. $\ce{NH3}$ in the spectrochemical series and check the symmetry of the mixed complex.`,
          solutionTex: String.raw`Transition energies:
$$E(\ce{H2O}) = \dfrac{1.1963 \times 10^5}{800} = 149.5\;\mathrm{kJ\cdot mol^{-1}}, \qquad E(\ce{NH3}) = \dfrac{1.1963 \times 10^5}{600} = 199.4\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta E = +49.9\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\ce{NH3}$ is higher than $\ce{H2O}$ in the spectrochemical series, $\Delta_o$ increases by $\approx 50\;\mathrm{kJ\cdot mol^{-1}}$, shifting absorption from near-IR/red ($800\;\mathrm{nm}$) into orange ($600\;\mathrm{nm}$, transmitting deep royal blue). Stronger covalent $\ce{Cu-N}$ bonding and enhanced vibronic coupling increase $\varepsilon$ nearly fivefold.`,
        },
        {
          id: 'chem-24-5-pp3',
          number: '24.5.3',
          title: String.raw`Why High-Spin $d^5$ $\ce{Mn^{2+}}$ Has Zero Spin-Allowed $d$-$d$ Transitions`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a $d^5$ configuration distributed among five $d$ orbitals, use the Pauli exclusion principle to prove that there exists **only one** microstate with total spin $S = \dfrac{5}{2}$ (and $M_S = +\dfrac{5}{2}$), demonstrating why any $d$-$d$ electronic excitation of high-spin $d^5$ $\ce{[Mn(H2O)6]^{2+}}$ must violate the spin selection rule ($\Delta S = 0$).`,
          hintTex: String.raw`To achieve $M_S = +\dfrac{5}{2}$ with $5$ electrons, all $5$ must have $m_s = +\dfrac{1}{2}$, which forces exactly one electron into each of the $5$ distinct $d$ orbitals.`,
          solutionTex: String.raw`To attain total spin $S = \dfrac{5}{2}$ ($M_S = +\dfrac{5}{2}$), all five electrons must carry parallel spin $m_s = +\dfrac{1}{2}$. By the Pauli exclusion principle, no two electrons with identical $m_s$ can share the same spatial orbital; with exactly $5$ distinct $d$ orbitals ($d_{xy}, d_{xz}, d_{yz}, d_{z^2}, d_{x^2 - y^2}$), there is strictly $\binom{5}{5} = 1$ spatial arrangement ($t_{2g}^3 e_g^2$, the unique sextet ground state $\ce{^6A_{1g}}$).
Promoting any electron from $t_{2g}$ into $e_g$ creates a doubly occupied orbital ($t_{2g}^2 e_g^3$), which by Pauli exclusion must invert one electron's spin to $m_s = -\dfrac{1}{2}$, reducing total spin to $S = \dfrac{3}{2}$ ($\Delta S = -1$, quartet excited states). Therefore **no spin-allowed $d$-$d$ transition can exist** for high-spin $d^5$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Wavelength-to-Splitting Conversion',
          formulaTex: String.raw`\tilde{\nu}\;(\mathrm{cm^{-1}}) = \dfrac{10^7}{\lambda_{\max}\;(\mathrm{nm})}, \qquad \Delta_o\;(\mathrm{kJ\cdot mol^{-1}}) = \dfrac{N_A h c}{\lambda_{\max}} = \dfrac{1.1963 \times 10^5}{\lambda_{\max}\;(\mathrm{nm})}`,
          conditionNote: String.raw`Directly yields $\Delta_o$ for $d^1$ ($\ce{Ti^{3+}}$) and $d^9$ ($\ce{Cu^{2+}}$); $1\;\mathrm{kJ\cdot mol^{-1}} = 83.59\;\mathrm{cm^{-1}}$.`,
        },
        {
          name: 'Octahedral $d^8$ Racah $B$ & Nephelauxetic Ratio',
          formulaTex: String.raw`B = \dfrac{\tilde{\nu}_2 + \tilde{\nu}_3 - 3\tilde{\nu}_1}{15}, \qquad \beta = \dfrac{B}{B_0} < 1`,
          conditionNote: String.raw`Where $\tilde{\nu}_1 = \Delta_o$, $\tilde{\nu}_2, \tilde{\nu}_3$ are the three spin-allowed bands of $d^8$ $O_h$, and $B_0$ is the free-ion Racah parameter; smaller $\beta$ indicates greater covalency.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming a complex appears the same color as $\lambda_{\max}$; it transmits the **complementary color** opposite $\lambda_{\max}$ on the color wheel.`,
        String.raw`Explaining the purple color of $\ce{MnO4-}$ as a $d$-$d$ transition; $\ce{Mn(+7)}$ is **$d^0$** with zero $d$ electrons, and its intense color ($\varepsilon = 2400$) is a Laporte-allowed **$\mathrm{LMCT}$** ($\ce{O}\;2p \to \ce{Mn}\;3d$) band.`,
        String.raw`Thinking $\ce{[Mn(H2O)6]^{2+}}$ is pale because $\Delta_o$ is outside the visible range; its transitions lie right inside the visible region, but every single one is both **spin-forbidden and Laporte-forbidden** ($\varepsilon \approx 0.02$).`,
      ],
    },
    {
      id: 'chem-24-6',
      chapterNumber: 24,
      sectionCode: '24.6',
      title: 'Coordination Reactivity: HSAB Bonding, Substitution Mechanisms, the Trans Effect, and Electron Transfer',
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-14-4', 'chem-16-6', 'chem-19-1', 'chem-24-3', 'chem-24-4'],
      toolConnections: [
        {
          pageId: 'hsab',
          label: 'Hard & Soft Acids and Bases (HSAB)',
          context: String.raw`Quantify metal-ligand hardness matching and electrostatic vs. frontier-orbital covalency.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '10-4',
          sectionCode: '10.4',
          label: 'Klopman-Salem Perturbation Bounds',
          context: String.raw`Split Lewis acid-base stabilization into hard electrostatic vs. soft frontier-orbital terms.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply **Pearson's HSAB principle** to predict metal-ligand binding preferences and distinguish **thermodynamic stability** (large $K_f$) from **kinetic inertness** (slow substitution, Taube's rule: $d^3$ and low-spin $d^6$ inert vs. $e_g^*$-occupied labile).`,
        String.raw`Contrast **octahedral dissociative/interchange ($D, I_d, I_a$)** and conjugate-base ($S_N 1\mathrm{CB}$) mechanisms against **square-planar associative ($A$)** substitution governed by the **kinetic trans effect** to synthesize **cis-** vs. **trans-$\ce{[Pt(NH3)2Cl2]}$**.`,
        String.raw`Distinguish **inner-sphere (Taube bridged)** vs. **outer-sphere (Marcus)** electron transfer mechanisms and connect coordination chemistry to bioinorganic metalloproteins (**hemoglobin**, **chlorophyll**, **vitamin $\mathrm{B}_{12}$**).`,
      ],
      overviewTex: String.raw`A coordination complex can be thermodynamically ultra-stable yet swap ligands in microseconds ($\ce{[Ni(CN)4]^{2-}}$), or thermodynamically unstable yet survive intact for days in boiling acid ($\ce{[Co(NH3)6]^{3+}}$). Unifying **HSAB thermodynamics**, **ligand-substitution mechanisms**, the **kinetic trans effect**, and **electron-transfer pathways** lets inorganic chemists synthesize exact stereoisomers like cisplatin and explain how hemoglobin reversibly transports oxygen.`,
      lectureBlocks: [
        {
          id: 'chem-24-6-b1',
          heading: String.raw`1. HSAB Selectivity and Thermodynamic Stability vs. Kinetic Inertness`,
          bodyTex: String.raw`**Pearson's Hard-Soft Acid-Base (HSAB) Principle:** Hard acids prefer hard bases (charge-controlled electrostatic attraction), while soft acids prefer soft bases (frontier-orbital covalent overlap):
- **Hard Metals ($\ce{Al^{3+}, Cr^{3+}, Fe^{3+}, Ti^{4+}, Ln^{3+}}$):** Small, high charge, low polarizability $\implies$ bind **hard bases** ($\ce{F- > Cl- > Br- > I-}$; $\ce{O, N}$ donors).
- **Soft Metals ($\ce{Cu^+, Ag^+, Au^+, Hg^{2+}, Pd^{2+}, Pt^{2+}}$):** Large, low charge, polarizable $d^8$ and $d^{10}$ shells $\implies$ bind **soft bases** ($\ce{I- > Br- > Cl- > F-}$; $\ce{S, P, C}$ donors, alkenes, $\ce{CO}$).

**Thermodynamic Stability ($K_f$) vs. Kinetic Inertness ($k_{\mathrm{ex}}$):**
- **$\ce{[Ni(CN)4]^{2-}}$:** Large formation constant ($\beta_4 \approx 10^{30}$, thermodynamically stable), yet exchanges $\ce{^{14}CN-}$ in **under $1$ second** via an open $5$-coordinate associative pathway (**stable yet labile**).
- **$\ce{[Co(NH3)6]^{3+}}$:** Thermodynamically unstable in acid ($K \approx 10^{25}$ toward hydrolysis to $\ce{[Co(H2O)6]^{3+} + 6 NH4+}$), yet persists for **days** in acidic solution (**unstable yet kinetically inert**).

**Taube's Electronic Rule for Octahedral Lability:** Water-exchange rate constants span **19 orders of magnitude**, governed primarily by **CFSE loss (Ligand Field Activation Energy, $\mathrm{LFAE}$)** and whether antibonding $e_g^*$ orbitals are populated:
- **Inert (exchange half-life $> 1\;\mathrm{min}$):** **$d^3$ ($\ce{Cr^{3+}}$)**, **low-spin $d^6$ ($\ce{Co^{3+}, Ru^{2+}, Rh^{3+}, Ir^{3+}, Pt^{4+}}$)**, and **$d^8$ $4d$ and $5d$** ions (zero $e_g^*$ electrons plus a large $\mathrm{CFSE}$ penalty in a $5$-coordinate transition state).
- **Labile (exchange half-life $< 1\;\mathrm{s}$):** Any complex with electrons in $\sigma$-antibonding **$e_g^*$** (weakening $\ce{M-L}$ bonds: $\ce{Mn^{2+}, Fe^{2+}, Co^{2+}, Ni^{2+}}$, and ultra-labile Jahn-Teller $\ce{Cr^{2+}}, \ce{Cu^{2+}}$ with $k_{\mathrm{ex}} \approx 10^9\;\mathrm{s^{-1}}$) or $d^0, d^1, d^2, d^{10}$.`,
        },
        {
          id: 'chem-24-6-b2',
          heading: String.raw`2. Octahedral Substitution ($D, I, A$), Square-Planar Associative Rates, and the Trans Effect`,
          bodyTex: String.raw`**Langford-Gray Mechanistic Classes:**
- **Dissociative ($D$ / $I_d$):** Bond breaking dominates the transition state ($5$-coordinate intermediate in $D$, rate independent of incoming nucleophile $\ce{Y}$). Most octahedral complexes ($\ce{Co^{3+}, Ni^{2+}}$) react via **$I_d$** (interchange dissociative), and base hydrolysis of amine complexes ($\ce{[Co(NH3)5Cl]^{2+} + OH-}$) accelerates $10^6$-fold via the **$S_N 1\mathrm{CB}$ (conjugate-base)** pathway where $\ce{OH-}$ deprotonates an $\ce{NH3}$ into a $\pi$-donor $\ce{NH2-}$ amide that promotes expulsion of $\ce{Cl-}$.
- **Associative ($A$ / $I_a$):** Incoming nucleophile $\ce{Y}$ forms a bond first ($5$-coordinate trigonal bipyramidal intermediate for square-planar $d^8$ $\ce{Pt^{2+}}$). Square-planar substitution follows a two-term rate law:
$$\text{Rate} = (k_1 + k_2[\ce{Y}])[\text{complex}] \implies k_{\mathrm{obs}} = k_1 + k_2[\ce{Y}]$$
where $k_1$ is the **solvent-assisted associative pathway** (solvent attacks first, then $\ce{Y}$ rapidly replaces solvent) and $k_2$ is **direct nucleophilic attack** by $\ce{Y}$.

**The Kinetic Trans Effect ($\ce{Pt^{II}}$ Synthesis):** In square-planar substitution, a ligand $T$ accelerates replacement of the ligand located **trans** to it by up to $10^6$-fold, ordered by the **trans effect series**:
$$\ce{H2O, OH- < NH3 < Cl- < Br- < I- \approx NO2- < PR3 \approx H- < C2H4 \approx CN- \approx CO}$$
Two cooperative mechanisms drive this order: strong **$\sigma$-donors** ($\ce{H-, CH3-, PR3}$) weaken the ground-state bond trans to them (**trans influence**), while strong **$\pi$-acceptors** ($\ce{CO, CN-, C2H4}$) withdraw excess electron density from the $5$-coordinate trigonal-bipyramidal transition state, slashing $\Delta G^\ddagger$.`,
        },
        {
          id: 'chem-24-6-b3',
          heading: String.raw`3. Outer-Sphere vs. Inner-Sphere Electron Transfer and Bioinorganic Coordination`,
          bodyTex: String.raw`Redox reactions between two transition-metal complexes proceed via two distinct pathways (Henry Taube, 1983 Nobel Prize; Rudolph Marcus, 1992 Nobel Prize):
- **Inner-Sphere Electron Transfer:** Requires **(1)** one **labile** complex and **(2)** a **bridging ligand** (e.g., $\ce{Cl-}, \ce{N3-}, \ce{CN-}$) with an exposed lone pair to link both metals transiently ($\ce{M_1-X-M_2}$). Taube's landmark proof reacted inert $\ce{[Co^{III}(NH3)5Cl]^{2+}}$ with labile $\ce{[Cr^{II}(H2O)6]^{2+}}$:
$$\ce{[Co^{III}(NH3)5Cl]^{2+} + [Cr^{II}(H2O)6]^{2+} + 5 H3O+ -> [Co^{II}(H2O)6]^{2+} + [Cr^{III}(H2O)5Cl]^{2+} + 5 NH4+}$$
Because the product $\ce{Cr^{3+}}$ ($d^3$) is kinetically inert, isolating quantitative $\ce{[Cr(H2O)5Cl]^{2+}}$ proved that $\ce{Cl-}$ bridged the two metals and transferred **directly** from cobalt to chromium during electron transfer.
- **Outer-Sphere Electron Transfer:** Both coordination spheres remain intact while an electron tunnels between them. By **Marcus theory**, the activation barrier $\Delta G^\ddagger = \dfrac{(\lambda + \Delta G^\circ)^2}{4\lambda}$ depends on the standard reaction Gibbs energy $\Delta G^\circ$ and the **reorganization energy $\lambda$** (bond-length and solvent adjustment needed to equalize reactant and product geometries before electron jump), making electron transfer fastest when bond lengths barely change (e.g., $\ce{[Fe(CN)6]^{4-}}$ and $\ce{[Fe(CN)6]^{3-}}$, low-spin $t_{2g}^6$ and $t_{2g}^5$).

**Bioinorganic Coordination Chemistry:**
- **Hemoglobin & Myoglobin ($\ce{Fe^{2+}}$ Porphyrin):** Deoxy-heme contains **high-spin $d^6$ $\ce{Fe^{2+}}$** ($r = 78\;\mathrm{pm}$, $2\;e^-$ in $e_g^*$), too bulky to sit inside the porphyrin plane, so $\ce{Fe^{2+}}$ domes $40\;\mathrm{pm}$ out of plane. Binding $\ce{O2}$ switches $\ce{Fe^{2+}}$ to **low-spin $d^6$** ($r = 61\;\mathrm{pm}$, zero $e_g^*$ electrons), snapping $\ce{Fe}$ cleanly into the ring plane and tugging the attached proximal histidine helix to trigger allosteric **cooperative $\ce{O2}$ binding** across the other three subunits.
- **Chlorophyll ($\ce{Mg^{2+}}$ Chlorin)** harvests solar photons without $d$-orbital quenching, while **Vitamin $\mathrm{B}_{12}$ ($\ce{Co}$ Corrin)** forms nature's only stable cobalt-carbon ($\ce{Co-C}$) organometallic bond.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-24-6-ex1',
          number: '24.6.1',
          title: String.raw`Stereoselective Synthesis of Cisplatin vs. Transplatin via the Trans Effect`,
          promptTex: String.raw`Using the kinetic trans effect order ($\ce{Cl- > NH3}$), design two-step syntheses from (a) $\ce{[PtCl4]^{2-}}$ to produce pure **cisplatin** ($\text{cis-}\ce{[Pt(NH3)2Cl2]}$) and (b) $\ce{[Pt(NH3)4]^{2+}}$ to produce pure **transplatin** ($\text{trans-}\ce{[Pt(NH3)2Cl2]}$).`,
          stepsNote: String.raw`In the second substitution step, the ligand *trans* to the **stronger \textit{trans}-director** ($\ce{Cl-}$) is replaced selectively.`,
          solutionTex: String.raw`(a) **Synthesis of Cisplatin (start from $\ce{[PtCl4]^{2-}}$ + $2\;\ce{NH3}$):**
- **Step 1:** $\ce{[PtCl4]^{2-} + NH3 -> [PtCl3(NH3)]- + Cl-}$ (all four $\ce{Cl-}$ sites are equivalent).
- **Step 2:** In $\ce{[PtCl3(NH3)]-}$, two $\ce{Cl-}$ sit mutually *trans* to $\ce{Cl-}$, while one $\ce{Cl-}$ sits *trans* to $\ce{NH3}$. Because $\ce{Cl-}$ is a **stronger \textit{trans}-director than $\ce{NH3}$**, the second $\ce{NH3}$ selectively replaces one of the $\ce{Cl-}$ ligands *trans* to $\ce{Cl-}$ (which is **\textit{cis}** to the first $\ce{NH3}$):
$$\ce{[PtCl3(NH3)]- + NH3 -> \text{cis-}[Pt(NH3)2Cl2] + Cl-}$$

(b) **Synthesis of Transplatin (start from $\ce{[Pt(NH3)4]^{2+}}$ + $2\;\ce{Cl-}$):**
- **Step 1:** $\ce{[Pt(NH3)4]^{2+} + Cl- -> [Pt(NH3)3Cl]+ + NH3}$.
- **Step 2:** Now $\ce{Cl-}$ strongly directs the second $\ce{Cl-}$ to replace the $\ce{NH3}$ sitting directly **trans** to $\ce{Cl-}$:
$$\ce{[Pt(NH3)3Cl]+ + Cl- -> \text{trans-}[Pt(NH3)2Cl2] + NH3}$$`,
        },
        {
          id: 'chem-24-6-ex2',
          number: '24.6.2',
          title: String.raw`Predicting Octahedral Kinetic Lability and Electron-Transfer Mechanism`,
          promptTex: String.raw`(a) Classify each aqueous ion as **kinetically inert** or **labile**: $\ce{[Cr(H2O)6]^{3+}}$, $\ce{[Cr(H2O)6]^{2+}}$, $\ce{[Co(NH3)6]^{3+}}$, and $\ce{[Cu(H2O)6]^{2+}}$. (b) Predict whether $\ce{[Co(NH3)6]^{3+} + [Cr(H2O)6]^{2+}}$ reacts via an inner-sphere or outer-sphere mechanism and explain why it is $10^{10}$ times slower than $\ce{[Co(NH3)5Cl]^{2+} + [Cr(H2O)6]^{2+}}$.`,
          stepsNote: String.raw`Check $e_g^*$ electron occupancy for lability and look for an exposed bridging lone pair on the inert oxidant for inner-sphere transfer.`,
          solutionTex: String.raw`(a) **Kinetic Lability Audit:**
- **$\ce{[Cr(H2O)6]^{3+}}$ ($d^3$, $t_{2g}^3 e_g^0$):** **Inert** (zero $e_g^*$ electrons, large $\mathrm{CFSE}$ loss on distortion).
- **$\ce{[Cr(H2O)6]^{2+}}$ (HS $d^4$, $t_{2g}^3 e_g^1$):** **Ultra-labile** ($e_g^*$ electron + Jahn-Teller axial elongation).
- **$\ce{[Co(NH3)6]^{3+}}$ (LS $d^6$, $t_{2g}^6 e_g^0$):** **Inert** (zero $e_g^*$ electrons, maximum $\mathrm{CFSE}$).
- **$\ce{[Cu(H2O)6]^{2+}}$ ($d^9$, $t_{2g}^6 e_g^3$):** **Ultra-labile** ($3$ $e_g^*$ electrons + strong Jahn-Teller elongation).

(b) In $\ce{[Co(NH3)6]^{3+}}$, every $\ce{NH3}$ ligand has its sole lone pair coordinated to $\ce{Co^{3+}}$ and cannot bridge to $\ce{Cr^{2+}}$, forcing a slow **outer-sphere** mechanism with a large Franck-Condon reorganization barrier (converting low-spin $\ce{Co^{III}}$ to high-spin $\ce{Co^{II}}$ requires elongating all six $\ce{Co-N}$ bonds by $\approx 20\;\mathrm{pm}$). Replacing one $\ce{NH3}$ with bridging $\ce{Cl-}$ opens the rapid **inner-sphere** bridged pathway ($k \approx 6 \times 10^5\;\mathrm{L\cdot mol^{-1}\cdot s^{-1}}$ vs. $8 \times 10^{-5}$).`,
        },
        {
          id: 'chem-24-6-ex3',
          number: '24.6.3',
          title: String.raw`Separating $k_1$ and $k_2$ in Square-Planar Associative Substitution`,
          promptTex: String.raw`For the substitution $\text{trans-}\ce{[Pt(py)2Cl2] + Y- -> trans-[Pt(py)2Cl(Y)] + Cl-}$ in methanol, pseudo-first-order rate constants $k_{\mathrm{obs}} = k_1 + k_2[\ce{Y-}]$ are measured at two nucleophile concentrations: $k_{\mathrm{obs}} = 1.60 \times 10^{-3}\;\mathrm{s^{-1}}$ at $[\ce{Y-}] = 0.020\;\mathrm{mol\cdot L^{-1}}$ and $k_{\mathrm{obs}} = 5.20 \times 10^{-3}\;\mathrm{s^{-1}}$ at $[\ce{Y-}] = 0.080\;\mathrm{mol\cdot L^{-1}}$. Calculate $k_2$ (direct nucleophilic attack) and $k_1$ (solvent-assisted path).`,
          stepsNote: String.raw`$k_{\mathrm{obs}}$ is linear in $[\ce{Y-}]$ with slope $k_2$ and intercept $k_1$.`,
          solutionTex: String.raw`Slope $k_2$ (second-order direct nucleophilic rate constant):
$$k_2 = \dfrac{5.20 \times 10^{-3}\;\mathrm{s^{-1}} - 1.60 \times 10^{-3}\;\mathrm{s^{-1}}}{0.080\;\mathrm{mol\cdot L^{-1}} - 0.020\;\mathrm{mol\cdot L^{-1}}} = \dfrac{3.60 \times 10^{-3}}{0.060} = 0.0600\;\mathrm{L\cdot mol^{-1}\cdot s^{-1}}$$
Intercept $k_1$ (first-order methanol solvolysis rate constant):
$$k_1 = k_{\mathrm{obs}} - k_2[\ce{Y-}] = 1.60 \times 10^{-3} - (0.0600)(0.020) = 4.00 \times 10^{-4}\;\mathrm{s^{-1}}$$
Because $k_2[\ce{Y-}] > k_1$ across this range, direct associative attack by $\ce{Y-}$ dominates over the solvent-assisted path.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-24-6-pp1',
          number: '24.6.1',
          title: String.raw`HSAB Metal-Ligand Matching and Thiocyanate Linkage`,
          difficulty: 'Foundational',
          promptTex: String.raw`Using Pearson's HSAB principle, predict whether ambidentate thiocyanate ($\ce{SCN-}$) binds via its hard $\ce{N}$ donor ($\kappa N$) or soft $\ce{S}$ donor ($\kappa S$) in: (a) $\ce{[Fe(SCN)(H2O)5]^{2+}}$, (b) $\ce{[Hg(SCN)4]^{2-}}$, and (c) $\ce{[Pt(SCN)4]^{2-}}$.`,
          hintTex: String.raw`Match hard $\ce{Fe^{3+}}$ to $\ce{N}$ and soft $\ce{Hg^{2+}}, \ce{Pt^{2+}}$ to $\ce{S}$.`,
          solutionTex: String.raw`- (a) $\ce{Fe^{3+}}$ (hard acid) $\implies$ **$\ce{N}$-bound** ($\kappa N$-isothiocyanato, $\ce{[Fe(NCS)(H2O)5]^{2+}}$).
- (b) $\ce{Hg^{2+}}$ (soft $5d^{10}$ acid) $\implies$ **$\ce{S}$-bound** ($\kappa S$-thiocyanato, $\ce{[Hg(SCN)4]^{2-}}$).
- (c) $\ce{Pt^{2+}}$ (soft $5d^8$ acid) $\implies$ **$\ce{S}$-bound** ($\kappa S$-thiocyanato, $\ce{[Pt(SCN)4]^{2-}}$).`,
        },
        {
          id: 'chem-24-6-pp2',
          number: '24.6.2',
          title: String.raw`Trans-Effect Synthesis of cis- and trans-$\ce{[Pt(NH3)(py)Cl2]}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Given the *trans*-effect order $\ce{Cl- > py > NH3}$, design stereoselective synthetic pathways starting from $\ce{[PtCl4]^{2-}}$ to prepare (a) **$\mathit{cis}\text{-}\ce{[Pt(NH3)(py)Cl2]}$** and (b) **$\mathit{trans}\text{-}\ce{[Pt(NH3)(py)Cl2]}$** by controlling the order of ligand additions.`,
          hintTex: String.raw`Adding $\ce{NH3}$ then $\mathrm{py}$ directly to $\ce{[PtCl4]^{2-}}$ places both amines cis; to prepare the trans isomer, first form $\text{cis-}\ce{[Pt(py)2(NH3)2]^{2+}}$ and then cleave two ligands with $\ce{HCl}$ using $\ce{Cl- > py > NH3}$.`,
          solutionTex: String.raw`- **(a) Synthesis of $\text{cis-}\ce{[Pt(NH3)(py)Cl2]}$:** Start from $\ce{[PtCl4]^{2-}}$, add $1\;\text{equiv}\;\ce{NH3}$ to obtain $\ce{[PtCl3(NH3)]-}$, then add $1\;\text{equiv}\;\mathrm{py}$. Because $\ce{Cl- > NH3}$, $\mathrm{py}$ replaces a $\ce{Cl-}$ trans to $\ce{Cl-}$ (cis to $\ce{NH3}$), yielding pure **$\text{cis-}\ce{[Pt(NH3)(py)Cl2]}$**.
- **(b) Synthesis of $\text{trans-}\ce{[Pt(NH3)(py)Cl2]}$:** Start from $\ce{[PtCl4]^{2-}}$, treat with $2\;\text{equiv}\;\mathrm{py}$ to give $\text{cis-}\ce{[Pt(py)2Cl2]}$, and add $2\;\text{equiv}\;\ce{NH3}$ to form $\text{cis-}\ce{[Pt(py)2(NH3)2]^{2+}}$ (where each $\mathrm{py}$ sits trans to an $\ce{NH3}$). Next treat with $2\;\text{equiv}\;\ce{HCl}$: because $\mathrm{py} > \ce{NH3}$, the first $\ce{Cl-}$ displaces an $\ce{NH3}$ trans to $\mathrm{py}$ to form $[\ce{Pt(py)2(NH3)Cl}]^+$ (with $\ce{Cl-}$ trans to $\mathrm{py}$). Because $\ce{Cl- > py > NH3}$, the second $\ce{Cl-}$ selectively displaces the $\mathrm{py}$ trans to $\ce{Cl-}$, leaving the two $\ce{Cl-}$ ligands mutually trans and the remaining $\mathrm{py}$ and $\ce{NH3}$ mutually trans in pure **$\text{trans-}\ce{[Pt(NH3)(py)Cl2]}$**.`,
        },
        {
          id: 'chem-24-6-pp3',
          number: '24.6.3',
          title: String.raw`Deriving the Conjugate-Base ($S_N 1\mathrm{CB}$) Rate Law for Base Hydrolysis`,
          difficulty: 'Derivation',
          promptTex: String.raw`Base hydrolysis of $\ce{[Co(NH3)5Cl]^{2+}}$ follows the second-order rate law $v = k_{\mathrm{obs}}[\ce{Co(NH3)5Cl^{2+}}][\ce{OH-}]$, even though $\ce{OH-}$ never attacks cobalt directly. Assuming rapid deprotonation pre-equilibrium $\ce{[Co(NH3)5Cl]^{2+} + OH- <=>[K] [Co(NH3)4(NH2)Cl]+ + H2O}$ (with $K[\ce{OH-}] \ll 1$) followed by rate-determining dissociative loss of $\ce{Cl-}$ ($\ce{[Co(NH3)4(NH2)Cl]+ ->[k_2] [Co(NH3)4(NH2)]^{2+} + Cl-}$) and rapid water capture, derive $v = k_2 K [\ce{Co(NH3)5Cl^{2+}}][\ce{OH-}]$ and explain why $\ce{[Co(py)5Cl]^{2+}}$ (no $\ce{N-H}$ protons) shows no base-hydrolysis acceleration.`,
          hintTex: String.raw`Express the equilibrium concentration of the conjugate-base amido complex $[\ce{Co(NH3)4(NH2)Cl+}]$ in terms of $K$, $[\ce{Co(NH3)5Cl^{2+}}]$, and $[\ce{OH-}]$.`,
          solutionTex: String.raw`From the rapid acid-base pre-equilibrium (where $K = \dfrac{K_a}{K_w}$, with $K_a$ the acid dissociation constant of coordinated $\ce{NH3}$ and $K_w$ the autoionization constant of water):
$$K = \dfrac{[\ce{Co(NH3)4(NH2)Cl+}]}{[\ce{Co(NH3)5Cl^{2+}}][\ce{OH-}]} \implies [\ce{Co(NH3)4(NH2)Cl+}] = K [\ce{Co(NH3)5Cl^{2+}}][\ce{OH-}]$$
Because $K[\ce{OH-}] \ll 1$, $[\ce{Co(NH3)5Cl^{2+}}]$ equals the analytical complex concentration. Substituting into the rate-determining unimolecular $\ce{Cl-}$ dissociation step $v = k_2 [\ce{Co(NH3)4(NH2)Cl+}]$ gives:
$$v = k_2 K [\ce{Co(NH3)5Cl^{2+}}][\ce{OH-}]$$
Thus a **unimolecular dissociative** rate-determining step yields an overall **second-order** rate law. Because $\pi$-donation from the deprotonated $\ce{NH2-}$ amide stabilizes the $5$-coordinate trigonal-bipyramidal intermediate, complexes lacking acidic $\ce{N-H}$ protons (like $\ce{[Co(py)5Cl]^{2+}}$) cannot form a conjugate base and exhibit no $\ce{OH-}$ rate acceleration.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Square-Planar Associative Rate Law',
          formulaTex: String.raw`k_{\mathrm{obs}} = k_1 + k_2[\ce{Y}]`,
          conditionNote: String.raw`Where $k_1$ is the solvent-assisted path and $k_2$ is direct associative attack by incoming nucleophile $\ce{Y}$.`,
        },
        {
          name: 'Marcus Outer-Sphere Activation Barrier',
          formulaTex: String.raw`\Delta G^\ddagger = \dfrac{(\lambda + \Delta G^\circ)^2}{4\lambda}`,
          conditionNote: String.raw`Where $\lambda$ is the inner- and outer-sphere reorganization energy and $\Delta G^\circ$ is the standard reaction Gibbs energy.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing thermodynamic stability (large $K_f$) with kinetic inertness (slow substitution); $\ce{[Ni(CN)4]^{2-}}$ has $\beta_4 \approx 10^{30}$ yet exchanges $\ce{CN-}$ almost instantaneously.`,
        String.raw`Assuming the second-order term $[\ce{OH-}]$ in cobalt(III) base hydrolysis proves direct associative attack by $\ce{OH-}$; it actually arises from the **$S_N 1\mathrm{CB}$** conjugate-base pre-equilibrium deprotonating a coordinated $\ce{NH3}$.`,
        String.raw`Confusing the **trans influence** (thermodynamic ground-state bond lengthening) with the **trans effect** (kinetic acceleration of substitution, which includes $\pi$-acceptor stabilization of the $5$-coordinate transition state).`,
      ],
    },
  ],
};

export default chapter;
