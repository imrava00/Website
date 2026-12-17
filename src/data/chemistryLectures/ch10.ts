import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 10,
  title: 'Chemical Bonding I: Basic Concepts',
  subtitle: 'Lewis structures, ionic lattice energy & Born–Haber cycles, covalent electronegativity, formal charge & resonance, VSEPR 3D shapes, dipoles, and bond energies.',
  sections: [
    {
      id: 'chem-10-1',
      chapterNumber: 10,
      sectionCode: '10.1',
      title: 'Lewis Theory, Ionic Bonding, Lattice Energy, and the Born–Haber Cycle',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-7-3', 'chem-9-3'],
      learningObjectives: [
        String.raw`Represent main-group valence electrons via Lewis symbols and ionic octet transfer.`,
        String.raw`Construct complete **Born–Haber thermochemical cycles** to extract experimental crystal **lattice energies** $U_L$ from sublimation, bond dissociation, $I$, $A$, and $\Delta_f H^\circ$.`,
        String.raw`Compare electrostatic lattice magnitudes via Coulomb–Madelung scaling $U_L \propto \dfrac{|z_+ z_-|}{r_+ + r_-}$.`,
      ],
      overviewTex: String.raw`Ionic bonding is driven neither by isolated gas-phase electron transfer (which is usually endothermic!) nor by single ion pairs, but by the massive electrostatic stabilization (**lattice energy**) released when gaseous cations and anions condense into an ordered 3D crystal lattice. Applying Hess's law around a **Born–Haber cycle** pins down lattice energy quantitatively.`,
      lectureBlocks: [
        {
          id: 'chem-10-1-born-haber',
          heading: '1. Born–Haber Cycle & Coulomb–Kapustinskii Lattice Scaling',
          bodyTex: String.raw`For forming $\ce{MX(s)}$ from standard elements $\ce{M(s)} + \dfrac{1}{2}\ce{X2(g)} \to \ce{MX(s)}$ ($\Delta_f H^\circ$), cycling through gaseous ions sums:
\begin{equation}
\Delta_f H^\circ = \Delta_{\mathrm{sub}} H^\circ(\ce{M}) + \dfrac{1}{2} D(\ce{X-X}) + I_1(\ce{M}) + \Delta_{\mathrm{ea}} H^\circ(\ce{X}) + U_L,
\end{equation}
where **lattice energy** $U_L < 0$ represents $\ce{M^+(g) + X^-(g) -> MX(s)}$ (alternatively defined positively as crystal dissociation $\ce{MX(s) -> M^+(g) + X^-(g)}$, $\Delta H_{\mathrm{latt}} = -U_L > 0$). Electrolysis/electrostatics predicts $|U_L| \propto \dfrac{|z_+ z_-|}{r_+ + r_-}$, explaining why $\ce{MgO}$ ($+2/-2$) melts above $2800^\circ\mathrm{C}$ vs. $801^\circ\mathrm{C}$ for $\ce{NaCl}$ ($+1/-1$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-10-1-1',
          number: 'Example 10.1.1',
          title: 'Extracting NaCl Lattice Energy via the Born–Haber Cycle',
          promptTex: String.raw`Given $\Delta_f H^\circ(\ce{NaCl(s)}) = -411\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta_{\mathrm{sub}} H^\circ(\ce{Na}) = +107\;\mathrm{kJ\cdot mol^{-1}}$, $D(\ce{Cl2}) = +244\;\mathrm{kJ\cdot mol^{-1}}$, $I_1(\ce{Na}) = +496\;\mathrm{kJ\cdot mol^{-1}}$, and $\Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) = -349\;\mathrm{kJ\cdot mol^{-1}}$, calculate the lattice formation enthalpy $U_L$ of \ce{NaCl(s)}.`,
          stepsNote: String.raw`Remember only $\dfrac{1}{2}\;\mathrm{mol}$ of $\ce{Cl2}$ bonds are broken per mole of \ce{NaCl}!`,
          solutionTex: String.raw`Solving the Born–Haber cycle:
$$-411 = 107 + \dfrac{1}{2}(244) + 496 - 349 + U_L = 376 + U_L \implies U_L = -411 - 376 = -787\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-10-1-1',
          number: '10.1',
          title: 'Comparing Lattice Strengths of Alkali & Alkaline-Earth Halides/Oxides',
          difficulty: 'Foundational',
          promptTex: String.raw`Rank \ce{KF}, \ce{KCl}, \ce{MgO}, and \ce{CaO} in order of increasing lattice energy magnitude $|U_L|$.`,
          hintTex: String.raw`First group by ionic charge product $|z_+ z_-|$ ($1$ vs. $4$), then compare interionic radii $r_+ + r_-$.`,
          solutionTex: String.raw`$$\ce{KCl}\;(|z_+z_-|=1,\text{ largest ions}) < \ce{KF}\;(|z_+z_-|=1) < \ce{CaO}\;(|z_+z_-|=4,\text{ larger }r_{\ce{Ca^{2+}}}) < \ce{MgO}\;(|z_+z_-|=4,\text{ smallest}).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Born–Haber Energy Conservation',
          formulaTex: String.raw`\Delta_f H^\circ = \Delta_{\mathrm{sub}} H + \dfrac{1}{2}D + \sum I_k + \sum \Delta_{\mathrm{ea}} H + U_L`,
          conditionNote: 'Divide D(X2) by 2 per halogen atom X in MX.',
        },
      ],
      commonMistakes: [
        'Using full Cl–Cl bond dissociation energy D(Cl2) instead of (1/2)D(Cl2) when forming 1 mol of MX.',
      ],
    },
    {
      id: 'chem-10-2',
      chapterNumber: 10,
      sectionCode: '10.2',
      title: 'Covalent Bonding, Electronegativity, Formal Charge, and Resonance',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-10-1'],
      learningObjectives: [
        String.raw`Use Pauling electronegativity differences $\Delta\chi$ to classify nonpolar covalent, polar covalent, and predominantly ionic bonds.`,
        String.raw`Draw valid Lewis structures, locate optimal **formal charges** $\mathrm{FC} = V - N_{\mathrm{nonbond}} - \dfrac{1}{2}N_{\mathrm{bond}}$, and select dominant **resonance** contributors.`,
        String.raw`Handle incomplete octets (\ce{BF3}, \ce{BeCl2}), odd-electron radicals (\ce{NO}, \ce{NO2}), and expanded hypervalent shells (\ce{SF6}, \ce{PO4^{3-}}).`,
      ],
      overviewTex: String.raw`Covalent molecules share electron pairs across localized bonds. When multiple valid Lewis arrangements share identical atomic positions (**resonance contributors**), the true electronic structure is a lower-energy **resonance hybrid** weighted toward contributors with minimal formal charges and negative formal charge resting on the most electronegative atoms.`,
      lectureBlocks: [
        {
          id: 'chem-10-2-lewis-fc',
          heading: '1. Formal Charge Optimization & Resonance Delocalization',
          bodyTex: String.raw`For any atom in a Lewis structure with $V$ valence electrons, $N_{\mathrm{lp}}$ nonbonding electrons, and $N_{\mathrm{b}}$ bonding electrons ($B = \dfrac{1}{2}N_{\mathrm{b}}$ shared pairs):
\begin{equation}
\mathrm{FC} = V - N_{\mathrm{lp}} - \dfrac{1}{2}N_{\mathrm{b}}, \qquad \sum_i \mathrm{FC}_i = q_{\text{ion/molecule}}.
\end{equation}
Remember Period 2 elements ($\ce{C, N, O, F}$) NEVER exceed $8$ valence electrons (strict octet rule!). For Period 3+ central atoms ($\ce{P, S, Cl, Xe}$), formal-charge minimization vs. ionic resonance explains hypervalent geometries cleanly.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-10-2-1',
          number: 'Example 10.2.1',
          title: 'Selecting the Dominant Resonance Contributor of Thiocyanate (SCN−)',
          promptTex: String.raw`Compare the three linear Lewis contributors of $\ce{SCN^-}$: $(\text{I})\;[:\ddot{\mathrm{S}}=\mathrm{C}=\ddot{\mathrm{N}}:]^-$, $(\text{II})\;[:\mathrm{S}\equiv \mathrm{C}-\ddot{\mathrm{N}}:]^-$, and $(\text{III})\;[\ddot{\mathrm{S}}-\mathrm{C}\equiv \mathrm{N}:]^-$. Compute formal charges on every atom and identify the minor vs. major contributors.`,
          stepsNote: String.raw`Assign valence $V_{\ce{S}} = 6, V_{\ce{C}} = 4, V_{\ce{N}} = 5$, and compare against Pauling $\chi_{\ce{N}} = 3.04 > \chi_{\ce{S}} = 2.58$.`,
          solutionTex: String.raw`- **I ($\ce{S=C=N}$):** $\mathrm{FC}(\ce{S}) = 6 - 4 - 2 = 0$, $\mathrm{FC}(\ce{C}) = 0$, $\mathrm{FC}(\ce{N}) = 5 - 4 - 2 = -1$ (optimal: minimal charges, $-1$ on electronegative N!).
- **II ($\ce{S#C-N}$):** $\mathrm{FC}(\ce{S}) = +1$, $\mathrm{FC}(\ce{C}) = 0$, $\mathrm{FC}(\ce{N}) = -2$ (minor: large charge separation).
- **III ($\ce{S-C#N}$):** $\mathrm{FC}(\ce{S}) = -1$, $\mathrm{FC}(\ce{C}) = 0$, $\mathrm{FC}(\ce{N}) = 0$ (major alongside I, explaining ambident HSAB reactivity at both S and N!).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-10-2-1',
          number: '10.2',
          title: 'Resonance Bond Order in Carbonate Ion',
          difficulty: 'Foundational',
          promptTex: String.raw`Draw the three equivalent resonance structures of $\ce{CO3^{2-}}$ and compute the average $\mathrm{C\text{–}O}$ bond order and formal charge per oxygen atom.`,
          hintTex: String.raw`Average $1$ double + $2$ single bonds over $3$ equivalent $\mathrm{C\text{–}O}$ positions.`,
          solutionTex: String.raw`$\mathrm{C\text{–}O}$ bond order $= \dfrac{2 + 1 + 1}{3} = 1\dfrac{1}{3}$; average oxygen formal charge $= -\dfrac{2}{3}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Formal Charge',
          formulaTex: String.raw`\mathrm{FC} = V - N_{\mathrm{lp}} - \dfrac{1}{2}N_{\mathrm{b}}`,
          conditionNote: 'Lower |FC| and negative FC on higher-χ atom win.',
        },
      ],
      commonMistakes: [
        'Giving Period 2 atoms (N, C, O, B) 10 electrons in hypervalent Lewis drawings; C, N, O, F NEVER exceed 8 electrons!',
      ],
    },
    {
      id: 'chem-10-3',
      chapterNumber: 10,
      sectionCode: '10.3',
      title: 'VSEPR Molecular Geometry, Dipole Moments, and Bond Energies',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-2'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: 'Manipulate 3D AX_mE_n VSEPR shapes, dipole vectors, and point-group symmetry.',
        },
        {
          pageId: 'morse-oscillator',
          label: 'Morse Potential & Bond Energy',
          context: 'Connect covalent potential-well depth D_e to bond enthalpy and vibration.',
        },
      ],
      mathConnections: [
        {
          sectionId: '11-3',
          sectionCode: '11.3',
          label: 'Metric & Bond Vectors',
          context: 'Vector dipole summation and 3D valence angle geometry.',
        },
      ],
      learningObjectives: [
        String.raw`Predict electron-group vs. molecular geometries across $\mathrm{AX_2\text{–}AX_6}$ and lone-pair variants ($\mathrm{AX_4E}$ seesaw, $\mathrm{AX_3E_2}$ T-shaped, $\mathrm{AX_4E_2}$ square-planar) plus angle compressions ($\mathrm{LP\text{–}LP > LP\text{–}BP > BP\text{–}BP}$).`,
        String.raw`Vector-sum bond dipoles to judge molecular polarity ($\ce{NH3}$ vs. $\ce{NF3}$, $\ce{SF4}$ vs. $\ce{XeF4}$).`,
        String.raw`Estimate reaction enthalpies from mean bond dissociation energies: $\Delta_{\mathrm{r}} H \approx \sum D(\text{broken}) - \sum D(\text{formed})$.`,
      ],
      overviewTex: String.raw`**VSEPR theory** determines 3D molecular shape simply by positioning all valence electron domains, both bonding pairs ($X$) and lone pairs ($E$), to minimize mutual electrostatic and Pauli repulsion. Combining 3D geometry with bond polarity predicts molecular dipole moments $\vec{\mu}$, while tabulated mean bond enthalpies approximate $\Delta_{\mathrm{r}} H$ directly for gas-phase reactions.`,
      lectureBlocks: [
        {
          id: 'chem-10-3-vsepr-bondenergy',
          heading: '1. Steric Domains, Bent’s Rule & Bond-Enthalpy Enthalpy Estimates',
          bodyTex: String.raw`In trigonal bipyramidal ($\mathrm{AX_5}$) geometries, axial ligands suffer three $90^\circ$ neighbors while equatorial sites feel only two $90^\circ$ neighbors: therefore bulky lone pairs ($E$) ALWAYS occupy **equatorial** sites, while strongly electronegative groups ($\ce{F, Cl}$) prefer **axial** sites (**Bent's rule**).

Approximate gas-phase reaction enthalpy counts bonds broken (endothermic $+$) minus bonds formed (exothermic $-$):
\begin{equation}
\Delta_{\mathrm{r}} H \approx \sum_{\text{reactants}} D(\text{bonds broken}) - \sum_{\text{products}} D(\text{bonds formed}).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-10-3-1',
          number: 'Example 10.3.1',
          title: 'VSEPR Geometry, Polarity & Why NF3 Has a Smaller Dipole Than NH3',
          promptTex: String.raw`(a) Predict electron-domain geometry, molecular shape, and polarity for \ce{SF4}, \ce{ClF3}, and \ce{XeF4}. (b) Explain why \ce{NH3} ($\mu = 1.47\;\mathrm{D}$) is much more polar than \ce{NF3} ($\mu = 0.24\;\mathrm{D}$) despite $\ce{N-F}$ bonds being more polar than $\ce{N-H}$ bonds.`,
          stepsNote: String.raw`Draw the lone-pair orbital dipole pointing AWAY from nitrogen alongside the three bond vectors.`,
          solutionTex: String.raw`(a) \ce{SF4} ($\mathrm{AX_4E}$): trigonal bipyramidal electron group, equatorial lone pair $\implies$ **seesaw** (polar). \ce{ClF3} ($\mathrm{AX_3E_2}$): two equatorial lone pairs $\implies$ **T-shaped** (polar). \ce{XeF4} ($\mathrm{AX_4E_2}$): two opposite axial lone pairs on octahedron $\implies$ **square-planar** (nonpolar, dipoles cancel!).
(b) In \ce{NH3}, the three $\ce{H\to N}$ bond dipoles reinforce the nitrogen lone-pair dipole upward ($1.47\;\mathrm{D}$); in \ce{NF3}, the three $\ce{N\to F}$ bond dipoles point **downward against** the upward lone-pair dipole, nearly canceling ($0.24\;\mathrm{D}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-10-3-1',
          number: '10.3',
          title: 'Estimating Hydrogenation Enthalpy from Mean Bond Energies',
          difficulty: 'Foundational',
          promptTex: String.raw`Given $D(\ce{C=C}) = 611$, $D(\ce{C-C}) = 347$, $D(\ce{H-H}) = 436$, and $D(\ce{C-H}) = 414\;\mathrm{kJ\cdot mol^{-1}}$, estimate $\Delta_{\mathrm{r}} H$ for $\ce{C2H4(g) + H2(g) -> C2H6(g)}$.`,
          hintTex: String.raw`Break one $\ce{C=C}$ and one $\ce{H-H}$ (or just the $\pi$ bond $611-347$); form one $\ce{C-C}$ and two new $\ce{C-H}$ bonds.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} H \approx \big[611 + 436\big] - \big[347 + 2(414)\big] = 1047 - 1175 = -128\;\mathrm{kJ\cdot mol^{-1}}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Bond-Energy Reaction Enthalpy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H \approx \sum D(\text{broken}) - \sum D(\text{formed})`,
          conditionNote: 'Valid strictly for gas-phase molecules; exact state enthalpy uses Δ_f H°.',
        },
        {
          name: 'Molecular Dipole Vector',
          formulaTex: String.raw`\vec{\mu}_{\mathrm{net}} = \sum_i \vec{\mu}_i`,
          conditionNote: 'Zero whenever symmetry cancels all domain dipoles (e.g. CO2, BF3, CCl4, SF6, XeF4).',
        },
      ],
      commonMistakes: [
        'Swapping the order of bond-energy subtraction (Reactants − Products, NOT Products − Reactants; breaking bonds ALWAYS costs +energy!).',
        'Placing lone pairs axially in AX4E or AX3E2 trigonal bipyramids instead of equatorial sites.',
      ],
    },
  ],
};

export default chapter;
