import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 27,
  title: 'Reactions of Organic Compounds',
  subtitle: 'Nucleophilic substitution and elimination (S_N1, S_N2, E1, E2) with Hammett linear free-energy relationships, alkene/aromatic addition and substitution, carbonyl addition/Felkin–Anh stereocontrol, and polymerization.',
  sections: [
    {
      id: 'chem-27-1',
      chapterNumber: 27,
      sectionCode: '27.1',
      title: 'Substitution & Elimination Mechanisms (SN2, SN1, E2, E1) and Hammett LFER',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-20-3', 'chem-26-2'],
      mathConnections: [
        {
          sectionId: '16-4',
          sectionCode: '16.4',
          label: 'Linear Free-Energy Regression',
          context: 'Extract Hammett reaction susceptibility ρ from linear log(k_X/k_H) vs. σ plots.',
        },
      ],
      learningObjectives: [
        String.raw`Predict $\mathrm{S_N2}$ (concerted backside inversion, $r = k[\ce{RX}][\ce{Nu}]$, $1^\circ > 2^\circ \gg 3^\circ$, polar aprotic solvents) vs. $\mathrm{S_N1}$ (carbocation intermediate, racemization, $3^\circ > 2^\circ \gg 1^\circ$, polar protic solvents).`,
        String.raw`Forecast **Zaitsev** vs. **Hofmann** elimination products ($\mathrm{E2}$ anti-periplanar geometry; $\mathrm{E1}$ carbocation rearrangement).`,
        String.raw`Interpret **Hammett linear free-energy relationships** $\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma$ to diagnose transition-state charge development.`,
      ],
      overviewTex: String.raw`Alkyl halides and alcohols undergo two competing families of reactions: **nucleophilic substitution** ($\mathrm{S_N1}/\mathrm{S_N2}$) and **$\beta$-elimination** ($\mathrm{E1}/\mathrm{E2}$). Whether backside Walden inversion wins or a planar carbocation forms depends tightly on substrate crowding, nucleophile vs. base strength, and solvent polarity, quantified electronically in aromatic systems via the **Hammett equation** $\log(k_X/k_H) = \rho\sigma$.

\chemdiagram{ps028-hammett-scheme}`,
      lectureBlocks: [
        {
          id: 'chem-27-1-sn-hammett',
          heading: '1. Four-Way SN2/SN1/E2/E1 Matrix & Hammett Electronic Probes',
          bodyTex: String.raw`1. **$\mathrm{S_N2}$ vs. $\mathrm{S_N1}$:** Small unhindered substrates ($1^\circ, \mathrm{Me}$) + strong non-bulky nucleophiles ($\ce{CN^-}, \ce{RS^-}, \ce{I^-}$) in **polar aprotic** solvents ($\mathrm{DMSO, DMF}$) undergo concerted $\mathrm{S_N2}$ with $100\%$ **stereochemical inversion** ($r = k[\ce{RX}][\ce{Nu}]$). Hindered $3^\circ$ substrates in **polar protic** solvents ($\ce{H2O, EtOH}$) ionize via planar carbocations ($\mathrm{S_N1}$, racemization).
2. **$\mathrm{E2}$ vs. $\mathrm{S_N2}$:** Strong hindered bases ($t\text{-}\ce{BuO^-}$) force $\mathrm{E2}$ anti-periplanar ($180^\circ$) $\beta$-elimination toward the less-substituted **Hofmann** alkene, whereas unhindered strong bases ($\ce{EtO^-}$) yield the more-substituted **Zaitsev** alkene.

In **Hammett LFER**, electron-withdrawing substituents have $\sigma > 0$ ($\ce{-NO2}$: $+0.78$) and electron-donating groups have $\sigma < 0$ ($\ce{-OCH3}$: $-0.27$):
\begin{equation}
\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma.
\end{equation}
A **negative $\rho$** diagnoses positive-charge buildup ($\mathrm{S_N1}$ benzylic carbocation, $\rho \approx -4.5$); **positive $\rho$** diagnoses negative charge buildup in the transition state.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-1-1',
          number: 'Example 27.1.1',
          title: 'Predicting SN2 Stereochemistry & Diagnosing Mechanism via Hammett ρ',
          promptTex: String.raw`(a) Predict the major product and stereochemistry when $(R)$-$2$-bromobutane reacts with $\ce{NaCN}$ in $\mathrm{DMSO}$ vs. heating $2$-bromo-$2$-methylpropane in $\mathrm{EtOH}$ with $\ce{KOEt}$. (b) Solvolysis of substituted benzyl chlorides ($\ce{Ar-CH2Cl}$) shows Hammett slope $\rho = -4.5$. Explain what sign and magnitude of $\rho$ reveal about the mechanism.`,
          stepsNote: String.raw`In (a), match $2^\circ$ + strong unhindered aprotic nucleophile ($\ce{CN^-}$) to $\mathrm{S_N2}$ vs. $3^\circ$ + strong base ($\ce{EtO^-}$) to $\mathrm{E2}$.`,
          solutionTex: String.raw`(a)
- $(R)$-$2$-bromobutane + $\ce{NaCN}/\mathrm{DMSO}$: $\mathrm{CN^-}$ is an excellent non-basic nucleophile in polar aprotic $\mathrm{DMSO}$ $\implies$ clean **$\mathrm{S_N2}$ backside attack**, inverting stereochemistry to **$(S)$-$2$-methylbutanenitrile**.
- $3^\circ$ $t$-butyl bromide + strong base $\ce{KOEt}$: backside $\mathrm{S_N2}$ is sterically blocked $\implies$ fast **$\mathrm{E2}$ elimination** giving $2$-methylpropene ($\ce{(CH3)2C=CH2}$).
(b) A strongly negative slope ($\rho = -4.5$) means electron-donating groups ($\sigma < 0$) dramatically **accelerate** reaction, proving large **positive carbocation charge buildup ($\delta^+$)** at the benzylic carbon in the rate-determining transition state (**$\mathrm{S_N1}$ mechanism**)!`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-1-1',
          number: '27.1',
          title: 'Hammett Rate Prediction for p-Nitrobenzoate Ionization',
          difficulty: 'Foundational',
          promptTex: String.raw`Benzoic acid ionization has $\rho \equiv +1.00$ and $\mathrm{p}K_a(\text{parent}) = 4.20$. Using $\sigma(p\text{-}\ce{NO2}) = +0.78$, calculate $\mathrm{p}K_a$ of $p$-nitrobenzoic acid.`,
          hintTex: String.raw`Use $\log_{10}(K_X / K_H) = \mathrm{p}K_a(H) - \mathrm{p}K_a(X) = \rho\sigma$.`,
          solutionTex: String.raw`$\mathrm{p}K_a(p\text{-}\ce{NO2}) = 4.20 - (1.00)(0.78) = 3.42$ (stronger acid due to inductive/resonance stabilization of benzoate anion).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Hammett Linear Free-Energy Equation',
          formulaTex: String.raw`\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma`,
          conditionNote: 'ρ < 0 => positive charge (δ+) in TS; ρ > 0 => negative charge (δ−) in TS.',
        },
      ],
      commonMistakes: [
        'Forgetting that 3° alkyl halides NEVER undergo SN2 backside displacement.',
      ],
    },
    {
      id: 'chem-27-2',
      chapterNumber: 27,
      sectionCode: '27.2',
      title: 'Alkene Addition, Electrophilic Aromatic Substitution, and Carbonyl Chemistry (Felkin–Anh)',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-26-3', 'chem-27-1'],
      learningObjectives: [
        String.raw`Predict regio- and stereoselectivity in alkene additions (**Markovnikov** $\ce{HX}/\ce{H3O^+}$ via stable carbocations vs. **anti-Markovnikov** hydroboration–oxidation $\ce{BH3/H2O2, OH^-}$).`,
        String.raw`Classify **ortho/para-directing** activating/halogen substituents vs. **meta-directing** deactivators in **electrophilic aromatic substitution (EAS)**.`,
        String.raw`Contrast nucleophilic **addition** to aldehydes/ketones (including **Felkin–Anh** $1,2$-asymmetric induction along the Bürgi–Dunitz trajectory) against nucleophilic **acyl substitution** of esters, acid chlorides, and amides.`,
      ],
      overviewTex: String.raw`Electron-rich alkenes and aromatic rings act as nucleophiles toward electrophiles ($\ce{H^+, Br2, NO2^+}$): alkenes undergo **addition** while benzene undergoes **substitution** to preserve its $36\;\mathrm{kcal\cdot mol^{-1}}$ aromatic stabilization. Conversely, polarized carbonyls ($\ce{C^{\delta+}=O^{\delta-}}$) act as electrophiles, undergoing diastereoselective **Felkin–Anh** nucleophilic addition in chiral aldehydes/ketones and leaving-group **acyl substitution** in carboxylic acid derivatives.

\chemdiagram{ps022-felkin-solution}`,
      lectureBlocks: [
        {
          id: 'chem-27-2-eas-felkin',
          heading: '1. Markovnikov/EAS Directing Rules & Felkin–Anh Carbonyl Control',
          bodyTex: String.raw`- **Alkene Electrophilic Addition:** Protonation forms the more substituted carbocation ($3^\circ > 2^\circ > 1^\circ$, **Markovnikov**); $\ce{BH3\cdot THF}$ adds $\ce{H}$ and $\ce{B}$ **syn** to the less-hindered carbon (**anti-Markovnikov** alcohol after $\ce{H2O2/OH^-}$).
- **EAS Aromatic Directing:** Resonance donors ($\ce{-OH, -OR, -NH2}$) and alkyl groups stabilize *ortho/para* arenium $\sigma$-complexes and **activate** the ring; halogens ($\ce{-F,-Cl,-Br,-I}$) are inductively deactivating yet **o/p-directing** via lone-pair donation; $\ce{-NO2, -C#N, -COR}$ strongly deactivate and direct **meta**.
- **Felkin–Anh Stereocontrol:** When a nucleophile approaches a chiral $\alpha$-carbonyl along the $107^\circ$ **Bürgi–Dunitz trajectory**, placing the **largest or lowest-$\sigma^*$ acceptor group ($L$) perpendicular** to $\ce{C=O}$ minimizes steric clash and aligns $\sigma^*_{\mathrm{C-L}}$ hyperconjugatively, steering nucleophilic attack opposite $L$ over the smallest group $S$!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-2-1',
          number: 'Example 27.2.1',
          title: 'EAS Synthesis Design & Acyl Reactivity Ladder',
          promptTex: String.raw`(a) Propose a two-step synthesis converting benzene into **$p$-nitrobenzoic acid** vs. **$m$-nitrobenzoic acid** using Friedel–Crafts alkylation/oxidation and nitration ($\ce{HNO3/H2SO4}$). (b) Rank acid chlorides ($\ce{RCOCl}$), esters ($\ce{RCOOR'}$), and amides ($\ce{RCONH2}$) in decreasing order of hydrolysis rate.`,
          stepsNote: String.raw`In (a), decide whether to install the o/p-directing $\ce{-CH3}$ first or oxidize it to meta-directing $\ce{-COOH}$ first!`,
          solutionTex: String.raw`(a)
- **For *para*-nitrobenzoic acid:** (1) Friedel–Crafts methylation ($\ce{CH3Cl/AlCl3} \to$ toluene, $o/p$-director); (2) nitrate ($\ce{HNO3/H2SO4} \to p$-nitrotoluene, separate from $o$-); (3) oxidize $\ce{-CH3 -> -COOH}$ with hot $\ce{KMnO4}$.
- **For *meta*-nitrobenzoic acid:** Reverse steps (2) and (3): first oxidize toluene to **benzoic acid** ($m$-director!), then nitrate $\to$ **$m$-nitrobenzoic acid**!
(b) Leaving-group basicity + resonance stabilization gives reactivity order:
$$\ce{RCOCl}\;(\text{weakest base }\ce{Cl^-}) \gg \ce{RCOOR'}\;(\ce{RO^-}) > \ce{RCONH2}\;(\text{strong N lone-pair }\pi\text{ resonance}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-2-1',
          number: '27.2',
          title: 'Regioselective Alcohol Synthesis from 1-Methylcyclohexene',
          difficulty: 'Foundational',
          promptTex: String.raw`Contrast the alcohol products obtained by treating $1$-methylcyclohexene with (a) $\ce{H2O/H2SO4}$ vs. (b) $\text{1. }\ce{BH3\cdot THF},\;\text{2. }\ce{H2O2, NaOH}$.`,
          hintTex: String.raw`Match Markovnikov tertiary alcohol vs. anti-Markovnikov *trans* secondary alcohol.`,
          solutionTex: String.raw`(a) Acid hydration gives Markovnikov **$1$-methylcyclohexanol**; (b) hydroboration–oxidation gives **trans-$2$-methylcyclohexanol** (syn addition of $\ce{H}$ and $\ce{OH}$ places $\ce{CH3}$ and $\ce{OH}$ trans).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Acyl Derivative Reactivity Order',
          formulaTex: String.raw`\ce{RCOCl > (RCO)2O > RCOOR' > RCONR2}`,
          conditionNote: 'More reactive derivatives convert smoothly into less reactive ones.',
        },
      ],
      commonMistakes: [
        'Trying to run a Friedel–Crafts alkylation or acylation on strongly deactivated rings like nitrobenzene (no reaction; AlCl3 complexes or ring is too electron-poor!).',
      ],
    },
    {
      id: 'chem-27-3',
      chapterNumber: 27,
      sectionCode: '27.3',
      title: 'Polymerization Chemistry (Step-Growth vs. Chain-Growth) and Pericyclic Selection Rules',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-11-3', 'chem-27-2'],
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Hückel Molecular Orbital Explorer',
          context: 'Relate conjugated pi HOMO/LUMO nodal phases to thermal vs. photochemical cycloadditions.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast **step-growth (condensation) polymerization** (nylon-$6,6$, PET polyester, Carothers $\overline{X}_n = \dfrac{1}{1-p}$) against **chain-growth (addition) polymerization** (polyethylene, polystyrene, radical/anionic/Ziegler–Natta initiation–propagation–termination).`,
        String.raw`Predict physical crystallinity and glass-transition behavior ($T_g$, $T_m$) in HDPE vs. LDPE and tacticity (isotactic, syndiotactic, atactic polypropylene).`,
        String.raw`Apply **Woodward–Hoffmann / Hückel–Möbius** $(4n+2)$ orbital symmetry rules to thermal vs. photochemical electrocyclizations and $[4+2]$ **Diels–Alder** cycloadditions.`,
      ],
      overviewTex: String.raw`Macromolecular materials arise via two kinetic architectures: **chain-growth polymerization** adds vinyl monomers rapidly one-by-one onto an active radical, ion, or organometallic site (producing high molar mass immediately), whereas **step-growth condensation** links bifunctional monomers pairwise (requiring $>99\%$ conversion $p$ to achieve long chains). Meanwhile, concerted **pericyclic reactions** proceed without intermediates under strict **HOMO/LUMO orbital symmetry** control.

\chemdiagram{ps031-mobius-topology-diagram}`,
      lectureBlocks: [
        {
          id: 'chem-27-3-polymers-pericyclic',
          heading: '1. Carothers Step-Growth Equation & Pericyclic Orbital Rules',
          bodyTex: String.raw`In stoichiometric step-growth polymerization ($A\text{–}A + B\text{–}B$) at fractional conversion $p$:
\begin{equation}
\overline{X}_n = \dfrac{1}{1 - p}.
\end{equation}
Reaching $\overline{X}_n = 100$ repeat units demands $p = 0.990$ ($99\%$ conversion)! By contrast, radical chain-growth creates $\overline{X}_n > 10^3$ polymer chains even at $p = 5\%$.

In concerted **pericyclic reactions** ($[4+2]$ Diels–Alder or electrocyclic ring closures), thermal transitions occur cleanly when the cyclic transition state has **$(4n+2)$ Hückel** (zero or even phase inversions, suprafacial/disrotatory for $6\pi$) or **$4n$ Möbius** (odd phase inversion, conrotatory for $4\pi$) aromatic stabilization!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-3-1',
          number: 'Example 27.3.1',
          title: 'Nylon-6,6 Carothers Molar Mass & Thermal vs. Photochemical Cyclization',
          promptTex: String.raw`(a) Nylon-$6,6$ forms by condensing adipic acid ($\ce{HOOC(CH2)4COOH}$) and hexamethylenediamine ($\ce{H2N(CH2)6NH2}$), losing $\ce{H2O}$ per amide link. What conversion $p$ is required to reach number-average degree of polymerization $\overline{X}_n = 250$? (b) Predict whether thermal electrocyclic ring closure of $(2E,4Z,6E)$-octatriene ($6\;\pi\;e^-$) proceeds **disrotatory** or **conrotatory**, and whether it gives a *cis* or *trans* cyclohexadiene.`,
          stepsNote: String.raw`Use $\overline{X}_n = \dfrac{1}{1-p}$ in (a) and recall $6\pi$ thermal Hückel ring closure requires matching terminal $p_z$ signs (**disrotatory**).`,
          solutionTex: String.raw`(a) Solving Carothers' equation for $p$:
$$250 = \dfrac{1}{1 - p} \implies 1 - p = 0.0040 \implies p = 0.9960\;(99.60\%\text{ conversion!}).$$
(b) A $6\;\pi$-electron hexatriene ($\mathrm{HOMO}\;\psi_3$) has terminal $p_z$ lobes **in phase** on the top face: thermal suprafacial overlap requires **disrotatory** closure (opposite rotations of the two ends). Rotating $(E,E)$ outer methyls in opposite directions turns BOTH methyls up (or both down) $\implies$ **cis**-$5,6$-dimethylcyclohexa-$1,3$-diene!`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-3-1',
          number: '27.3',
          title: 'Step-Growth vs. Chain-Growth Monomer Identification',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each polymer as **step-growth** or **chain-growth**: (a) poly(vinyl chloride) from $\ce{CH2=CHCl}$, (b) poly(ethylene terephthalate) (PET) from terephthalic acid + ethylene glycol, and (c) Kevlar poly(p-phenylene terephthalamide).`,
          hintTex: String.raw`Vinyl $\ce{C=C}$ addition indicates chain-growth; diacid + diol/diamine ester/amide condensation indicates step-growth.`,
          solutionTex: String.raw`(a) **Chain-growth** (radical vinyl addition); (b) **step-growth** (polyester condensation); (c) **step-growth** (polyamide condensation).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Carothers Step-Growth Degree of Polymerization',
          formulaTex: String.raw`\overline{X}_n = \dfrac{1}{1 - p}`,
          conditionNote: 'Requires exact 1:1 monomer stoichiometry and very high conversion p → 1.',
        },
      ],
      commonMistakes: [
        'Expecting step-growth condensations to give high molecular weight at 70–80% conversion (at p = 0.80, average chain length is only 5 units!).',
      ],
    },
  ],
};

export default chapter;
