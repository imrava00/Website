import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 28,
  title: 'Chemistry of the Living State',
  subtitle: 'Amino acids, zwitterionic isoelectric points pI and peptide bonds, protein secondary/tertiary folding, Michaelis–Menten enzyme catalysis, carbohydrates, DNA/RNA hydrogen-bonded base pairing, lipids, and ATP bioenergetics.',
  sections: [
    {
      id: 'chem-28-1',
      chapterNumber: 28,
      sectionCode: '28.1',
      title: 'Amino Acids, Zwitterions, Isoelectric Point (pI), and Peptide Structure',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-16-3', 'chem-26-2'],
      toolConnections: [
        {
          pageId: 'speciation-equilibria',
          label: 'Polyprotic Speciation & Bjerrum Diagrams',
          context: 'Visualize cationic, zwitterionic, and anionic amino acid fractions across pH 1–13.',
        },
      ],
      mathConnections: [
        {
          sectionId: '16-1',
          sectionCode: '16.1',
          label: 'Normalized Speciation Fractions',
          context: 'Locate the maximum neutral zwitterion fraction at pI = (pK_a1 + pK_a2)/2.',
        },
      ],
      learningObjectives: [
        String.raw`Represent $\alpha$-amino acids ($\mathrm{L}$-configuration, mostly $(S)$) as dipolar **zwitterions** ($\ce{H3N^+-CHR-COO^-}$) near neutral $\mathrm{pH}$ and explain their salt-like high melting points.`,
        String.raw`Calculate the **isoelectric point ($\mathrm{p}I$)** for neutral amino acids ($\mathrm{p}I = \dfrac{\mathrm{p}K_{a1} + \mathrm{p}K_{a2}}{2}$) and acidic/basic side-chain amino acids (averaging the two $\mathrm{p}K_a$ values flanking the neutral zwitterion!).`,
        String.raw`Draw planar resonance-stabilized **peptide (amide) bonds** ($\sim 40\%$ $\ce{C=N}$ double-bond character) linking N-terminus to C-terminus.`,
      ],
      overviewTex: String.raw`Proteins are linear polyamides assembled from $20$ chiral $\mathrm{L}$-$\alpha$-amino acids. Because each monomer carries both an acidic carboxylic acid ($\mathrm{p}K_{a1}\approx 2$) and a basic amine ($\mathrm{p}K_{a2}\approx 9.5$), amino acids exist in blood and water as net-neutral **zwitterions** whose zero-migration **isoelectric point** $\mathrm{p}I$ separates them cleanly via electrophoresis and ion-exchange chromatography.`,
      lectureBlocks: [
        {
          id: 'chem-28-1-pi-peptide',
          heading: '1. Zwitterionic Speciation, pI Selection & Peptide Bond Planarity',
          bodyTex: String.raw`As $\mathrm{pH}$ sweeps from $0 \to 14$, a diprotic neutral amino acid steps through $+1 \xrightarrow{\mathrm{p}K_{a1}} 0\;(\text{zwitterion}) \xrightarrow{\mathrm{p}K_{a2}} -1$. Its net charge averages identically to zero at the **isoelectric point**:
\begin{equation}
\mathrm{p}I = \dfrac{\mathrm{p}K_a(\text{low}) + \mathrm{p}K_a(\text{high})}{2},
\end{equation}
where for **acidic** (Asp, Glu: $+1 \to 0 \to -1 \to -2$) or **basic** (Lys, Arg, His: $+2 \to +1 \to 0 \to -1$) side chains, you MUST average strictly the **two $\mathrm{p}K_a$ values that bracket the zero-charge species**!

In polypeptides, $\mathrm{N}$ lone-pair delocalization into $\ce{C=O}$ creates a planar **trans** peptide bond ($\omega = 180^\circ$) with restricted $\ce{C-N}$ rotation, setting the rigid backbone for protein folding.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-28-1-1',
          number: 'Example 28.1.1',
          title: 'Isoelectric Points of Alanine, Glutamic Acid, and Lysine & Electrophoresis Direction',
          promptTex: String.raw`Compute $\mathrm{p}I$ for:
- **Alanine:** $\mathrm{p}K_{a1}(\ce{-COOH}) = 2.34$, $\mathrm{p}K_{a2}(\ce{-NH3^+}) = 9.69$.
- **Glutamic acid:** $\mathrm{p}K_{a1}(\alpha\text{-}\ce{COOH}) = 2.19$, $\mathrm{p}K_{aR}(\text{side }\ce{COOH}) = 4.25$, $\mathrm{p}K_{a2}(\alpha\text{-}\ce{NH3^+}) = 9.67$.
- **Lysine:** $\mathrm{p}K_{a1}(\alpha\text{-}\ce{COOH}) = 2.18$, $\mathrm{p}K_{a2}(\alpha\text{-}\ce{NH3^+}) = 8.95$, $\mathrm{p}K_{aR}(\text{side }\ce{NH3^+}) = 10.53$.

If a mixture of all three is buffered at $\mathrm{pH} = 6.00$ in an electric field, which migrates toward the cathode ($-$) and which toward the anode ($+$)?`,
          stepsNote: String.raw`Trace charge states $+2 \to +1 \to 0 \to -1$ across each $\mathrm{p}K_a$ to select the two constants bracketing net charge $0$.`,
          solutionTex: String.raw`- **Alanine:** $\mathrm{p}I = \dfrac{2.34 + 9.69}{2} = 6.02$ ($\implies$ net $\approx 0$ at $\mathrm{pH}\;6.00$, stays near origin).
- **Glutamic acid ($+1 \xrightarrow{2.19} 0 \xrightarrow{4.25} -1 \xrightarrow{9.67} -2$):** zero state lies between $2.19$ and $4.25$:
  $$\mathrm{p}I = \dfrac{2.19 + 4.25}{2} = 3.22\quad (\text{at }\mathrm{pH}\;6.00 > \mathrm{p}I,\text{ negatively charged}\implies\text{migrates to **anode (+)**}).$$
- **Lysine ($+2 \xrightarrow{2.18} +1 \xrightarrow{8.95} 0 \xrightarrow{10.53} -1$):** zero state lies between $8.95$ and $10.53$:
  $$\mathrm{p}I = \dfrac{8.95 + 10.53}{2} = 9.74\quad (\text{at }\mathrm{pH}\;6.00 < \mathrm{p}I,\text{ positively charged}\implies\text{migrates to **cathode (−)**}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-28-1-1',
          number: '28.1',
          title: 'Dipeptide Naming & Cysteine Disulfide Crosslinking',
          difficulty: 'Foundational',
          promptTex: String.raw`How many distinct tripeptides can be built from one Glycine ($\mathrm{G}$), one Alanine ($\mathrm{A}$), and one Serine ($\mathrm{S}$) using each once, and what chemical reaction forms covalent **disulfide bridges** ($\ce{-S-S-}$) stabilizing tertiary protein folds?`,
          hintTex: String.raw`Permute $3$ distinct residues ($3!$) from N-terminus to C-terminus; oxidizing two thiol ($\ce{-SH}$) cysteine side chains forms cystine.`,
          solutionTex: String.raw`$3! = 6$ distinct tripeptides ($\mathrm{GAS, GSA, AGS, ASG, SGA, SAG}$); mild **oxidation** of two cysteine $\ce{-SH}$ side chains yields a covalent **$\ce{-S-S-}$ disulfide bridge** ($2\;\ce{RSH} \to \ce{R-S-S-R} + 2\;\ce{H^+} + 2\;e^-$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Isoelectric Point Formula',
          formulaTex: String.raw`\mathrm{p}I = \dfrac{\mathrm{p}K_a(\text{into }0) + \mathrm{p}K_a(\text{out of }0)}{2}`,
          conditionNote: 'Average ONLY the two pK_a values bracketing the neutral (net charge 0) species!',
        },
      ],
      commonMistakes: [
        'Blindly averaging pK_a1 and pK_a2 for Glutamic acid or Lysine instead of picking the two pK_a values bracketing the neutral 0-charge state.',
      ],
    },
    {
      id: 'chem-28-2',
      chapterNumber: 28,
      sectionCode: '28.2',
      title: 'Protein Folding, Enzyme Catalysis (Michaelis–Menten), and Carbohydrates',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-20-3', 'chem-26-1', 'chem-28-1'],
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Chemical Kinetics & Iodine Clock',
          context: 'Analyze catalytic transition-state lowering and saturation kinetics.',
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **primary** (sequence), **secondary** ($\alpha$-helix, $\beta$-sheet hydrogen bonding), **tertiary** (hydrophobic collapse, disulfide, salt bridges), and **quaternary** (hemoglobin $\alpha_2\beta_2$ cooperativity) protein hierarchy.`,
        String.raw`Quantify enzyme **turnover number** ($k_{\mathrm{cat}}$), **catalytic efficiency** ($\dfrac{k_{\mathrm{cat}}}{K_M}$), and **Lineweaver–Burk** inhibition patterns (competitive vs. uncompetitive vs. noncompetitive).`,
        String.raw`Classify **monosaccharides** ($\mathrm{D}$-glucose pyranose $\alpha/\beta$ anomers, **mutarotation**) and glycosidic linkages in **starch/glycogen** ($\alpha$-1,4) vs. **cellulose** ($\beta$-1,4).`,
      ],
      overviewTex: String.raw`A protein's linear sequence folds spontaneously into $\alpha$-helices, $\beta$-sheets, and compact hydrophobic cores, positioning catalytic active-site residues with Ångström precision to accelerate biochemical reactions by factors up to $10^{17}$ via **transition-state stabilization**. Meanwhile, **carbohydrates** pair quick metabolic oxidation ($\alpha$-$1,4$-linked starch and glycogen) with structural rigidity ($\beta$-$1,4$-linked cellulose fibers).`,
      lectureBlocks: [
        {
          id: 'chem-28-2-enzymes-sugars',
          heading: '1. Lineweaver–Burk Enzyme Diagnostics & Glycosidic Linkages',
          bodyTex: String.raw`Inverting the Michaelis–Menten equation $v_0 = \dfrac{V_{\max}[\ce{S}]}{K_M + [\ce{S}]}$ gives the linear **Lineweaver–Burk** double-reciprocal plot:
\begin{equation}
\dfrac{1}{v_0} = \left(\dfrac{K_M}{V_{\max}}\right)\dfrac{1}{[\ce{S}]} + \dfrac{1}{V_{\max}}.
\end{equation}
- **Competitive inhibitor** (binds active site $\ce{E}$): raises apparent $K_M$ ($K_M^{\mathrm{app}} = \alpha K_M$), leaves **$V_{\max}$ unchanged** (lines intersect on the $y$-axis!).
- **Pure noncompetitive inhibitor** (binds both $\ce{E}$ and $\ce{ES}$ equally): lowers $V_{\max}^{\mathrm{app}} = \dfrac{V_{\max}}{\alpha'}$, leaves **$K_M$ unchanged** (lines intersect on the $x$-axis!).

In cyclic hexoses, flipping $\mathrm{C1}$ hydroxyl configuration ($\alpha$-axial vs. $\beta$-equatorial) interconverts in water via open-chain aldehyde (**mutarotation**), locking $\beta$-$\ce{D}$-glucose into flat hydrogen-bonded **cellulose** sheets vs. helical digestible **amylose**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-28-2-1',
          number: 'Example 28.2.1',
          title: 'Catalytic Efficiency & Competitive Inhibition of an Enzyme',
          promptTex: String.raw`An enzyme ($[\ce{E}]_{\mathrm{tot}} = 2.0\times 10^{-8}\;\mathrm{M}$) exhibits $V_{\max} = 4.0\times 10^{-5}\;\mathrm{M\cdot s^{-1}}$ and $K_M = 5.0\times 10^{-4}\;\mathrm{M}$. (a) Calculate $k_{\mathrm{cat}}$ and catalytic efficiency $\dfrac{k_{\mathrm{cat}}}{K_M}$. (b) If a competitive inhibitor increases apparent $K_M^{\mathrm{app}}$ to $1.50\times 10^{-3}\;\mathrm{M}$, find $v_0$ at $[\ce{S}] = 5.0\times 10^{-4}\;\mathrm{M}$ with vs. without inhibitor.`,
          stepsNote: String.raw`Competitive inhibition leaves $V_{\max}$ completely untouched; only $K_M$ increases to $K_M^{\mathrm{app}}$.`,
          solutionTex: String.raw`(a) Turnover number and catalytic efficiency:
$$k_{\mathrm{cat}} = \dfrac{V_{\max}}{[\ce{E}]_{\mathrm{tot}}} = \dfrac{4.0\times 10^{-5}}{2.0\times 10^{-8}} = 2000\;\mathrm{s^{-1}}, \qquad \dfrac{k_{\mathrm{cat}}}{K_M} = \dfrac{2000}{5.0\times 10^{-4}} = 4.0\times 10^6\;\mathrm{M^{-1}\cdot s^{-1}}.$$
(b) At $[\ce{S}] = 5.0\times 10^{-4}\;\mathrm{M}$:
- **Uninhibited:** $v_0 = \dfrac{(4.0\times 10^{-5})(5.0\times 10^{-4})}{5.0\times 10^{-4} + 5.0\times 10^{-4}} = \dfrac{1}{2}V_{\max} = 2.0\times 10^{-5}\;\mathrm{M\cdot s^{-1}}$.
- **Inhibited ($K_M^{\mathrm{app}} = 1.50\times 10^{-3}\;\mathrm{M}$):**
  $$v_0^{\mathrm{inh}} = \dfrac{(4.0\times 10^{-5})(5.0\times 10^{-4})}{1.50\times 10^{-3} + 5.0\times 10^{-4}} = 1.0\times 10^{-5}\;\mathrm{M\cdot s^{-1}}\;(50\%\text{ drop!}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-28-2-1',
          number: '28.2',
          title: 'Cellulose vs. Starch Digestibility & Sucrose Non-Reducing Test',
          difficulty: 'Foundational',
          promptTex: String.raw`Why can human salivary amylase hydrolyze starch ($\alpha$-$1,4$ polyglucose) but not cellulose ($\beta$-$1,4$ polyglucose), and why does sucrose fail Benedict's reducing-sugar test while maltose and lactose test positive?`,
          hintTex: String.raw`Check stereospecific enzyme binding and whether a free hemiacetal anomeric carbon remains.`,
          solutionTex: String.raw`Amylase's chiral active site fits bent $\alpha$-$1,4$ helices but cannot bind rigid linear $\beta$-$1,4$ cellulose chains. Sucrose links both anomeric carbons ($\alpha$-Glc-$1\leftrightarrow 2$-$\beta$-Fru), leaving **no hemiacetal** to open into a reducing aldehyde, unlike maltose and lactose.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Lineweaver–Burk Double Reciprocal',
          formulaTex: String.raw`\dfrac{1}{v_0} = \dfrac{K_M}{V_{\max}}\dfrac{1}{[\ce{S}]} + \dfrac{1}{V_{\max}}`,
          conditionNote: 'y-intercept = 1/V_max; x-intercept = −1/K_M.',
        },
      ],
      commonMistakes: [
        'Confusing competitive inhibitors (V_max unchanged, K_M increases) with noncompetitive inhibitors (V_max drops, K_M unchanged).',
      ],
    },
    {
      id: 'chem-28-3',
      chapterNumber: 28,
      sectionCode: '28.3',
      title: 'Nucleic Acids (DNA/RNA), Lipids, and ATP-Coupled Bioenergetics',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-13-3', 'chem-28-2'],
      mathConnections: [
        {
          sectionId: '16-3',
          sectionCode: '16.3',
          label: 'Boltzmann Thermodynamic Coupling',
          context: 'Quantify coupled biochemical equilibrium ratios via ΔG°′ = −RT ln K′.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast $\ce{DNA}$ ($2'$-deoxyribose, $\ce{A=T}$ $2\;\mathrm{H}$-bonds, $\ce{G#C}$ $3\;\mathrm{H}$-bonds, antiparallel double helix) with $\ce{RNA}$ (ribose $2'$-$\ce{OH}$, uracil $\ce{U}$) and apply **Chargaff's base-pairing rules**.`,
        String.raw`Relate **lipid** structure (saturated vs. *cis*-unsaturated triglycerides, amphipathic **phospholipid bilayers**, steroids) to melting point and membrane fluidity.`,
        String.raw`Quantify how phosphoanhydride $\ce{ATP}$ hydrolysis ($\Delta_{\mathrm{r}} G^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$) drives thermodynamically uphill metabolism and cellular proton gradients ($\Delta\tilde{\mu}_{\ce{H^+}}$).`,
      ],
      overviewTex: String.raw`Biological information, compartmentalization, and energy currency rely on three molecular architectures: complementary **Watson–Crick hydrogen bonding** ($\ce{A=T}$, $\ce{G#C}$) encoding genetic templates in $\ce{DNA/RNA}$, hydrophobic self-assembly of amphipathic **phospholipid bilayers** forming cell membranes, and high-energy **$\ce{ATP}$** phosphoanhydride cleavage coupling exergonic catabolism to endergonic biosynthesis.`,
      lectureBlocks: [
        {
          id: 'chem-28-3-dna-atp',
          heading: '1. Watson–Crick Complementarity, Melting Tm & Bioenergetic ATP Coupling',
          bodyTex: String.raw`In double-stranded $\ce{DNA}$ ($5'\to 3'$ paired antiparallel to $3'\to 5'$), Chargaff's rules require $\%A = \%T$ and $\%G = \%C$. Because $\ce{G#C}$ pairs form **$3$ hydrogen bonds** plus stronger $\pi$-stacking vs. $2$ in $\ce{A=T}$, higher $\%(\mathrm{G}+\mathrm{C})$ raises the helix denaturation melting temperature $T_m$.

Cellular metabolism powers endergonic steps by coupling them chemically to $\ce{ATP}$ hydrolysis ($\ce{ATP + H2O -> ADP + P_i}$, $\Delta G^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$; or $\to \ce{AMP + PP_i}$, $\Delta G^{\circ\prime} = -45.6\;\mathrm{kJ\cdot mol^{-1}}$):
\begin{equation}
\Delta_{\mathrm{r}} G^{\circ\prime}_{\mathrm{net}} = \Delta G^{\circ\prime}_{\mathrm{biosynth}} + \Delta G^{\circ\prime}_{\ce{ATP}} < 0 \implies K'_{\mathrm{net}} = K'_{\mathrm{biosynth}} K'_{\ce{ATP}} > 1.
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-28-3-1',
          number: 'Example 28.3.1',
          title: 'Chargaff Base Composition, Melting Point & Cellular ATP Phosphorylation Potential',
          promptTex: String.raw`(a) A bacterial double-stranded $\ce{DNA}$ genome contains $22.0\;\mathrm{mol}\%$ adenine ($\mathrm{A}$). Compute the percentages of $\mathrm{T}$, $\mathrm{G}$, and $\mathrm{C}$, and write the complementary strand to $5'\text{-}\ce{ATGCCTGA}\text{-}3'$. (b) In a resting hepatocyte at $310\;\mathrm{K}$ ($37^\circ\mathrm{C}$), $[\ce{ATP}] = 3.5\;\mathrm{mM}$, $[\ce{ADP}] = 1.2\;\mathrm{mM}$, and $[\ce{P_i}] = 5.0\;\mathrm{mM}$. Using $\Delta G^{\circ\prime} = -30.5\;\mathrm{kJ\cdot mol^{-1}}$, calculate the actual cellular free energy $\Delta G'$ of $\ce{ATP}$ hydrolysis.`,
          stepsNote: String.raw`In (b), remember standard biochemical state defines $1\;\mathrm{M}$ concentrations for $\ce{ATP, ADP, P_i}$ (convert $\mathrm{mM}$ to $\mathrm{M}$!).`,
          solutionTex: String.raw`(a) By Chargaff's rules: $\%T = \%A = 22.0\%$; remaining $100\% - 44.0\% = 56.0\%$ splits evenly: $\%G = \%C = 28.0\%$.
Antiparallel complementary strand:
$$3'\text{-}\ce{TACGGACT}\text{-}5' \iff 5'\text{-}\ce{TCAGGCAT}\text{-}3'.$$
(b) Reaction quotient $Q' = \dfrac{[\ce{ADP}][\ce{P_i}]}{[\ce{ATP}]} = \dfrac{(1.2\times 10^{-3})(5.0\times 10^{-3})}{3.5\times 10^{-3}} = 1.71\times 10^{-3}$:
$$\Delta G' = -30.5 + \left(\dfrac{8.3145\times 310}{1000}\right)\ln(1.71\times 10^{-3}) = -30.5 + 2.578(-6.369) = -46.9\;\mathrm{kJ\cdot mol^{-1}}$$
(far more negative than standard $-30.5\;\mathrm{kJ\cdot mol^{-1}}$ because cells keep $[\ce{ATP}] \gg [\ce{ADP}][\ce{P_i}]$!).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-28-3-1',
          number: '28.3',
          title: 'Cis-Unsaturated Fatty Acids & Membrane Fluidity',
          difficulty: 'Foundational',
          promptTex: String.raw`Why does oleic acid ($\ce{C18:1}$, *cis*-$\Delta^9$, $\mathrm{mp} = 13^\circ\mathrm{C}$) remain a liquid oil at room temperature while stearic acid ($\ce{C18:0}$, $\mathrm{mp} = 70^\circ\mathrm{C}$) is a waxy solid?`,
          hintTex: String.raw`Compare how a rigid $30^\circ$ *cis* kink disrupts crystal van der Waals packing.`,
          solutionTex: String.raw`Straight saturated stearic chains pack tightly with maximal London dispersion; the rigid *cis* double bond in oleic acid introduces a permanent kink that prevents tight packing, drastically lowering $\Delta H_{\mathrm{fus}}$ and melting point.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Chargaff DNA Base Pairing',
          formulaTex: String.raw`\%A = \%T, \qquad \%G = \%C, \qquad \%A + \%G = \%T + \%C = 50\%`,
          conditionNote: 'Applies to double-stranded DNA (NOT single-stranded viral DNA or mRNA).',
        },
        {
          name: 'Cellular Phosphorylation Free Energy',
          formulaTex: String.raw`\Delta G' = \Delta G^{\circ\prime} + RT\ln\!\left(\dfrac{[\ce{ADP}][\ce{P_i}]}{[\ce{ATP}]}\right)`,
          conditionNote: 'Express concentrations in molarity (M); water is absorbed into ΔG°′.',
        },
      ],
      commonMistakes: [
        'Forgetting to reverse the 5′→3′ strand orientation when writing a complementary DNA or mRNA sequence.',
        'Leaving mM units inside Q′ when evaluating ΔG′ for ATP hydrolysis (leaving a missing 10^-3 factor!).',
      ],
    },
  ],
};

export default chapter;
