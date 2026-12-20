import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 9,
  title: 'The Periodic Table and Some Atomic Properties',
  subtitle: String.raw`Mendeleev, Meyer, and Moseley's periodic law, orbital block architecture and ion configurations, Slater shielding rules and effective nuclear charge, covalent/metallic/van der Waals and ionic radii, isoelectronic series, scandide and lanthanide contractions, ionization energies and photoelectron spectra, electron affinity, Mulliken and Allred-Rochow electronegativity, polarizability, oxide acid-base trends, diagonal relationships, and relativistic inert-pair effects.`,
  sections: [
    {
      id: 'chem-9-1',
      chapterNumber: 9,
      sectionCode: '9.1',
      title: 'Classifying the Elements: The Periodic Law, Atomic Blocks, and Valence Architecture',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-5', 'chem-8-6'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Inspect ground-state configurations, blocks, molar volumes, and shell filling across all 118 elements.',
        },
      ],
      mathConnections: [
        {
          sectionId: '13-4',
          sectionCode: '13.4',
          label: 'Associated Laguerre States',
          context: 'Subshell filling, radial screening, and periodic shell closure.',
        },
      ],
      learningObjectives: [
        String.raw`Connect Dmitri Mendeleev's periodic predictions and Lothar Meyer's atomic-volume curve ($V_m = \dfrac{M}{\rho}$) to Henry Moseley's X-ray proof of atomic number ordering ($\tilde{\nu}_{K_\alpha} \approx \dfrac{3}{4} R_\infty (Z - 1)^2$).`,
        String.raw`Map the four orbital blocks ($s$, $p$, $d$, $f$) of the periodic table directly to valence subshell occupancy and distinguish **noble-gas**, **pseudo-noble-gas** ($(n-1)d^{10}$), and **$(18+2)$** ion configurations.`,
        String.raw`Construct ground-state electron configurations and spin-only magnetic moments ($\mu_{\mathrm{so}} = \sqrt{n_{\mathrm{unp}}(n_{\mathrm{unp}}+2)}\,\mu_B$) for main-group, $d$-block, and $f$-block neutral atoms and ions.`,
        String.raw`Explain why $d$-block cations always ionize outermost $ns$ electrons before $(n-1)d$ electrons and why lanthanides primarily adopt the $+3$ oxidation state.`,
      ],
      overviewTex: String.raw`The periodic table is not an arbitrary catalog of $118$ elements: it is the macroscopic geometric map of quantum-mechanical shell filling. From Mendeleev's empirical gaps and Meyer's periodic molar-volume peaks to Moseley's X-ray proof that **atomic number $Z$** governs periodicity, every column and block reflects recurring valence electron configurations.`,
      lectureBlocks: [
        {
          id: 'chem-9-1-b1',
          heading: '1. From Mendeleev and Meyer to Moseley’s X-Ray Periodic Law',
          bodyTex: String.raw`In $1869$, **Dmitri Mendeleev** and **Julius Lothar Meyer** independently formulated the periodic law. Mendeleev organized elements by recurring chemical stoichiometry (oxide and hydride formulas), courageously leaving gaps for undiscovered elements such as *eka-aluminum* (gallium, $\ce{Ga}$), *eka-boron* (scandium, $\ce{Sc}$), and *eka-silicon* (germanium, $\ce{Ge}$) whose molar masses, densities, and oxide formulas he predicted with startling accuracy. Simultaneously, Meyer plotted **molar atomic volume** against atomic weight:
$$V_m = \dfrac{M}{\rho}$$
revealing sharp periodic maxima at the alkali metals ($\ce{Li}, \ce{Na}, \ce{K}, \ce{Rb}, \ce{Cs}$) and deep minima at the middle $d$-block metals ($\ce{Cr}, \ce{Fe}, \ce{Ru}, \ce{Os}$).

Yet ordering strictly by atomic mass created three troubling inversions ($\ce{Ar}$ vs. $\ce{K}$, $\ce{Co}$ vs. $\ce{Ni}$, $\ce{Te}$ vs. $\ce{I}$). In $1913$, **Henry Moseley** bombarded elemental metal targets with high-energy electrons and measured the frequencies $\nu$ of their characteristic **$K_\alpha$ X-rays** (emitted when an $n = 2$ electron drops into a vacant $n = 1$ hole). He discovered a strict linear relation between $\sqrt{\nu}$ and integer **atomic number $Z$**:
$$\sqrt{\nu} = a(Z - b)$$
Because a single remaining $1s$ electron screens the nucleus by $\sigma \approx 1$, the Bohr-Rydberg $n = 2 \to n = 1$ transition predicts the exact **Moseley $K_\alpha$ wavenumber law**:
$$\tilde{\nu}_{K_\alpha} = \dfrac{1}{\lambda_{K_\alpha}} \approx R_\infty (Z - 1)^2 \left(\dfrac{1}{1^2} - \dfrac{1}{2^2}\right) = \dfrac{3}{4} R_\infty (Z - 1)^2$$
Moseley's law immediately validated $\ce{Ar}\;(Z=18) < \ce{K}\;(Z=19)$, $\ce{Co}\;(Z=27) < \ce{Ni}\;(Z=28)$, and $\ce{Te}\;(Z=52) < \ce{I}\;(Z=53)$, and pinpointed every remaining missing element between hydrogen and uranium.`,
        },
        {
          id: 'chem-9-1-b2',
          heading: '2. Orbital Blocks, Shell Capacities, and Valence Electron Architecture',
          bodyTex: String.raw`Every period $N$ ($N = 1, 2, \dots, 7$) begins when a new $Ns$ subshell opens and ends when the $Np$ noble-gas octet closes (or $1s^2$ for $\ce{He}$). Because the Madelung filling order opens $(N-2)f$ and $(N-1)d$ subshells between $Ns$ and $Np$, the exact length of each period equals the sum of its subshell capacities:

$$\begin{array}{clcc}
\hline
\textbf{Period } N & \textbf{Subshells Filled} & \textbf{Element Count} & \textbf{Closing Noble Gas} \\
\hline
1 & 1s & 2 & \ce{He}\;(Z = 2) \\
2 & 2s,\;2p & 8 & \ce{Ne}\;(Z = 10) \\
3 & 3s,\;3p & 8 & \ce{Ar}\;(Z = 18) \\
4 & 4s,\;3d,\;4p & 18 & \ce{Kr}\;(Z = 36) \\
5 & 5s,\;4d,\;5p & 18 & \ce{Xe}\;(Z = 54) \\
6 & 6s,\;4f,\;5d,\;6p & 32 & \ce{Rn}\;(Z = 86) \\
7 & 7s,\;5f,\;6d,\;7p & 32 & \ce{Og}\;(Z = 118) \\
\hline
\end{array}$$

This structure partitions the periodic table into four **orbital blocks**:
- **$s$-block (Groups $1$ and $2$, plus $\ce{He}$):** valence $ns^1$ (alkali metals) and $ns^2$ (alkaline-earth metals).
- **$p$-block (Groups $13$ through $18$):** valence $ns^2 np^1$ through $ns^2 np^6$; total valence electrons equal $\text{Group number} - 10$.
- **$d$-block (Groups $3$ through $12$, transition metals):** filling $(n-1)d^1$ through $(n-1)d^{10}$ alongside $ns$.
- **$f$-block (lanthanides $4f^{1\text{-}14}$ and actinides $5f^{1\text{-}14}$):** inner-transition series whose deep, core-like $4f$ orbitals yield closely uniform $+3$ chemistry across the lanthanides.`,
        },
        {
          id: 'chem-9-1-b3',
          heading: '3. Ion Electronic Configurations: Noble-Gas, Pseudo-Noble-Gas, and $(18+2)$ Cores',
          bodyTex: String.raw`Main-group ions and post-transition cations adopt three recurring closed-shell motifs:
1. **Noble-gas ($ns^2 np^6$ or $1s^2$) configuration:** Groups $1$, $2$, $13$ (light), and nonmetals in Groups $15$ to $17$ lose or gain electrons to achieve an $8$-electron noble-gas outer shell (e.g., $\ce{Na^+}: [\ce{Ne}]$, $\ce{O^{2-}}: [\ce{Ne}]$, $\ce{Ca^{2+}}: [\ce{Ar}]$).
2. **Pseudo-noble-gas ($(n-1)s^2 (n-1)p^6 (n-1)d^{10}$, $18$-electron) configuration:** Group $11$ ($+1$), Group $12$ ($+2$), and Group $13$ ($+3$) post-$d$ ions retain a filled, tightly bound $d^{10}$ shell after losing their outer $ns$ or $np$ electrons:
$$\ce{Cu^+}: [\ce{Ar}]\,3d^{10}, \qquad \ce{Zn^{2+}}: [\ce{Ar}]\,3d^{10}, \qquad \ce{Ga^{3+}}: [\ce{Ar}]\,3d^{10}, \qquad \ce{Ag^+}: [\ce{Kr}]\,4d^{10}$$
3. **$(18 + 2)$ (inert-pair) configuration:** Heavy $p$-block cations in Periods $5$ and $6$ often lose only their outer $np$ electrons while retaining both $(n-1)d^{10}$ and a relativistically stabilized $ns^2$ pair:
$$\ce{Sn^{2+}}: [\ce{Kr}]\,4d^{10} 5s^2, \qquad \ce{Tl^+}: [\ce{Xe}]\,4f^{14} 5d^{10} 6s^2, \qquad \ce{Pb^{2+}}: [\ce{Xe}]\,4f^{14} 5d^{10} 6s^2, \qquad \ce{Bi^{3+}}: [\ce{Xe}]\,4f^{14} 5d^{10} 6s^2$$

For **transition-metal cations**, always remove outermost $ns$ electrons **first**, before removing $(n-1)d$ electrons:
$$\ce{Mn}\;([\ce{Ar}]\,3d^5 4s^2) \longrightarrow \ce{Mn^{2+}}\;([\ce{Ar}]\,3d^5), \qquad \ce{Co}\;([\ce{Ar}]\,3d^7 4s^2) \longrightarrow \ce{Co^{3+}}\;([\ce{Ar}]\,3d^6)$$
Similarly, for **lanthanide trications** ($\ce{Ln^{3+}}$), removing the two $6s$ electrons and one $5d$ or $4f$ electron leaves a pure $[\ce{Xe}]\,4f^k$ configuration (for instance, $\ce{Gd}: [\ce{Xe}]\,4f^7 5d^1 6s^2 \to \ce{Gd^{3+}}: [\ce{Xe}]\,4f^7$, with $7$ unpaired electrons and $\mu_{\mathrm{so}} = \sqrt{7(9)}\,\mu_B = 7.94\,\mu_B$, explaining why $\ce{Gd^{3+}}$ chelates are premier MRI contrast agents).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-1-ex1',
          number: '9.1.1',
          title: 'Moseley’s $K_\\alpha$ X-Ray Law: Predicting $\\ce{Cu}$ and Identifying an Unknown Metal',
          promptTex: String.raw`Using Moseley's approximate hydrogenic $K_\alpha$ relation $\dfrac{1}{\lambda_{K_\alpha}} = \dfrac{3}{4} R_\infty (Z - 1)^2$ ($R_\infty = 1.09737 \times 10^7\;\mathrm{m^{-1}}$), (a) predict the $K_\alpha$ X-ray wavelength of copper ($\ce{Cu}$, $Z = 29$), and (b) identify an unknown metal target whose observed $K_\alpha$ X-ray line lies at $\lambda = 194.4\;\mathrm{pm}$.`,
          stepsNote: String.raw`Convert wavelengths carefully between $\mathrm{pm}$ ($10^{-12}\;\mathrm{m}$) and $\mathrm{m}$, and round $Z$ to the nearest integer.`,
          solutionTex: String.raw`**(a) Predicted $K_\alpha$ wavelength of $\ce{Cu}$ ($Z = 29$):**
$$\dfrac{1}{\lambda_{\ce{Cu}}} = \dfrac{3}{4}(1.09737 \times 10^7\;\mathrm{m^{-1}})(29 - 1)^2 = (8.2303 \times 10^6\;\mathrm{m^{-1}})(784) = 6.4525 \times 10^9\;\mathrm{m^{-1}}$$
$$\lambda_{\ce{Cu}} = \dfrac{1}{6.4525 \times 10^9\;\mathrm{m^{-1}}} = 1.550 \times 10^{-10}\;\mathrm{m} = 155.0\;\mathrm{pm}$$
(This agrees within $0.5\%$ of the exact experimental $\ce{Cu}\;K_\alpha$ line at $154.2\;\mathrm{pm}$ used in X-ray crystallography.)

**(b) Identifying the unknown metal ($\lambda = 194.4 \times 10^{-12}\;\mathrm{m}$):**
$$(Z - 1)^2 = \dfrac{4}{3 R_\infty \lambda} = \dfrac{4}{3(1.09737 \times 10^7\;\mathrm{m^{-1}})(194.4 \times 10^{-12}\;\mathrm{m})} = 625.0$$
$$Z - 1 = \sqrt{625.0} = 25.0 \implies Z = 26\;(\textbf{iron, }\ce{Fe})$$`,
        },
        {
          id: 'chem-9-1-ex2',
          number: '9.1.2',
          title: 'Configurations, Core Types, and Magnetism of $\\ce{Cr}$, $\\ce{Fe^{3+}}$, $\\ce{Pd}$, $\\ce{Pb^{2+}}$, and $\\ce{Gd^{3+}}$',
          promptTex: String.raw`Write the condensed noble-gas ground-state electron configuration, identify the ion core motif (where applicable), count unpaired electrons $n_{\mathrm{unp}}$, and compute $\mu_{\mathrm{so}}$ (in $\mu_B$) for (a) neutral $\ce{Cr}$ ($Z = 24$), (b) $\ce{Fe^{3+}}$ ($Z = 26$), (c) neutral $\ce{Pd}$ ($Z = 46$), (d) $\ce{Pb^{2+}}$ ($Z = 82$), and (e) $\ce{Gd^{3+}}$ ($Z = 64$).`,
          stepsNote: String.raw`Always ionize the highest-$n$ subshell first ($4s$ before $3d$; $6p$ before $6s$; $6s$ and $5d$ before $4f$).`,
          solutionTex: String.raw`- **(a) $\ce{Cr}$ ($24\;\mathrm{e^-}$):** $[\ce{Ar}]\,3d^5 4s^1$. Unpaired electrons: $n_{\mathrm{unp}} = 6$ (paramagnetic, $\mu_{\mathrm{so}} = \sqrt{6(8)}\,\mu_B = 6.93\,\mu_B$).
- **(b) $\ce{Fe^{3+}}$ ($23\;\mathrm{e^-}$):** Neutral $\ce{Fe}$ is $[\ce{Ar}]\,3d^6 4s^2$; removing two $4s$ and one $3d$ yields $[\ce{Ar}]\,3d^5$. Unpaired electrons: $n_{\mathrm{unp}} = 5$ (paramagnetic, $\mu_{\mathrm{so}} = \sqrt{5(7)}\,\mu_B = 5.92\,\mu_B$).
- **(c) $\ce{Pd}$ ($46\;\mathrm{e^-}$):** $[\ce{Kr}]\,4d^{10}$ (zero $5s$ electrons). Unpaired electrons: $n_{\mathrm{unp}} = 0$ (**diamagnetic**, $\mu_{\mathrm{so}} = 0$).
- **(d) $\ce{Pb^{2+}}$ ($80\;\mathrm{e^-}$):** Neutral $\ce{Pb}$ is $[\ce{Xe}]\,4f^{14} 5d^{10} 6s^2 6p^2$; removing both $6p$ electrons gives $[\ce{Xe}]\,4f^{14} 5d^{10} 6s^2$ (**$(18+2)$ inert-pair core**). Unpaired electrons: $n_{\mathrm{unp}} = 0$ (diamagnetic).
- **(e) $\ce{Gd^{3+}}$ ($61\;\mathrm{e^-}$):** Neutral $\ce{Gd}$ is $[\ce{Xe}]\,4f^7 5d^1 6s^2$; removing $6s^2$ and $5d^1$ leaves $[\ce{Xe}]\,4f^7$. All seven $4f$ orbitals hold single parallel spins: $n_{\mathrm{unp}} = 7$ (strongly paramagnetic, $\mu_{\mathrm{so}} = \sqrt{7(9)}\,\mu_B = 7.94\,\mu_B$).`,
        },
        {
          id: 'chem-9-1-ex3',
          number: '9.1.3',
          title: 'Lothar Meyer’s Molar Volume Curve Across Period 3 and Heavy Metals',
          promptTex: String.raw`Compute the solid molar atomic volume $V_m = \dfrac{M}{\rho}$ (in $\mathrm{cm^3\cdot mol^{-1}}$) for $\ce{Na}$ ($M = 22.99\;\mathrm{g\cdot mol^{-1}}$, $\rho = 0.968\;\mathrm{g\cdot cm^{-3}}$), $\ce{Al}$ ($26.98\;\mathrm{g\cdot mol^{-1}}$, $2.70\;\mathrm{g\cdot cm^{-3}}$), $\ce{Fe}$ ($55.85\;\mathrm{g\cdot mol^{-1}}$, $7.874\;\mathrm{g\cdot cm^{-3}}$), $\ce{Cs}$ ($132.91\;\mathrm{g\cdot mol^{-1}}$, $1.93\;\mathrm{g\cdot cm^{-3}}$), and $\ce{Os}$ ($190.23\;\mathrm{g\cdot mol^{-1}}$, $22.59\;\mathrm{g\cdot cm^{-3}}$). Explain why osmium packs over eight times more compactly per mole than cesium despite having $23$ more electrons.`,
          stepsNote: String.raw`Divide molar mass by solid density directly and interpret the contrast using valence electron delocalization and $Z_{\mathrm{eff}}$.`,
          solutionTex: String.raw`Evaluating $V_m = \dfrac{M}{\rho}$:
$$V_m(\ce{Na}) = \dfrac{22.99}{0.968} = 23.8\;\mathrm{cm^3\cdot mol^{-1}}, \qquad V_m(\ce{Al}) = \dfrac{26.98}{2.70} = 9.99\;\mathrm{cm^3\cdot mol^{-1}}$$
$$V_m(\ce{Fe}) = \dfrac{55.85}{7.874} = 7.09\;\mathrm{cm^3\cdot mol^{-1}}, \qquad V_m(\ce{Cs}) = \dfrac{132.91}{1.93} = 68.9\;\mathrm{cm^3\cdot mol^{-1}}$$
$$V_m(\ce{Os}) = \dfrac{190.23}{22.59} = 8.42\;\mathrm{cm^3\cdot mol^{-1}}$$
Cesium ($[\ce{Xe}]\,6s^1$) has a single weakly bound $6s$ electron experiencing low $Z_{\mathrm{eff}}$, producing a large atomic radius and soft, open body-centered cubic lattice ($V_m = 68.9\;\mathrm{cm^3\cdot mol^{-1}}$). Osmium ($[\ce{Xe}]\,4f^{14} 5d^6 6s^2$) undergoes the full lanthanide contraction plus strong $5d$-$5d$ metallic bonding across $8$ valence electrons, compressing its molar volume to just $8.42\;\mathrm{cm^3\cdot mol^{-1}}$ and making it the densest stable element on Earth.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-1-pp1',
          number: '9.1.1',
          title: 'Paramagnetism Across First-Row Transition-Metal Ions',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify $\ce{Zn^{2+}}$, $\ce{Mn^{2+}}$, $\ce{Cu^{+}}$, $\ce{Ni^{2+}}$, and $\ce{Ti^{3+}}$ as diamagnetic or paramagnetic, and rank the paramagnetic ions in order of increasing spin-only magnetic moment $\mu_{\mathrm{so}}$.`,
          hintTex: String.raw`Remove $4s$ electrons first to determine each $3d^k$ count, then count unpaired spins via Hund's rule.`,
          solutionTex: String.raw`- $\ce{Zn^{2+}}$ ($[\ce{Ar}]\,3d^{10}$) and $\ce{Cu^+}$ ($[\ce{Ar}]\,3d^{10}$): $0$ unpaired electrons (**diamagnetic**).
- $\ce{Ti^{3+}}$ ($[\ce{Ar}]\,3d^1$): $1$ unpaired ($\mu_{\mathrm{so}} = 1.73\,\mu_B$).
- $\ce{Ni^{2+}}$ ($[\ce{Ar}]\,3d^8$): $2$ unpaired ($\mu_{\mathrm{so}} = 2.83\,\mu_B$).
- $\ce{Mn^{2+}}$ ($[\ce{Ar}]\,3d^5$): $5$ unpaired ($\mu_{\mathrm{so}} = 5.92\,\mu_B$).
Order of increasing paramagnetism: $\ce{Ti^{3+}} < \ce{Ni^{2+}} < \ce{Mn^{2+}}$.`,
        },
        {
          id: 'chem-9-1-pp2',
          number: '9.1.2',
          title: 'Identifying Block, Period, and Group from Valence Subshells',
          difficulty: 'Foundational',
          promptTex: String.raw`Identify the period, group number, orbital block, and chemical symbol of the neutral element whose ground-state valence configuration is: (a) $4s^2 4p^4$, (b) $3d^8 4s^2$, (c) $5s^1$ with a $[\ce{Kr}]\,4d^{10}$ inner shell, and (d) $[\ce{Xe}]\,4f^{14} 5d^{10} 6s^2 6p^3$.`,
          hintTex: String.raw`The highest principal quantum number $n$ gives the period; sum valence electrons appropriately for each block.`,
          solutionTex: String.raw`(a) Period $4$, Group $16$, $p$-block: **selenium** ($\ce{Se}$, $Z = 34$).
(b) Period $4$, Group $10$, $d$-block: **nickel** ($\ce{Ni}$, $Z = 28$).
(c) Period $5$, Group $11$, $d$-block ($[\ce{Kr}]\,4d^{10} 5s^1$): **silver** ($\ce{Ag}$, $Z = 47$).
(d) Period $6$, Group $15$, $p$-block: **bismuth** ($\ce{Bi}$, $Z = 83$).`,
        },
        {
          id: 'chem-9-1-pp3',
          number: '9.1.3',
          title: 'Moseley X-Ray Verification of the $\\ce{Co}$/$\\ce{Ni}$ Inversion',
          difficulty: 'Standard',
          promptTex: String.raw`Although cobalt ($M = 58.93\;\mathrm{g\cdot mol^{-1}}$) has a larger standard atomic weight than nickel ($M = 58.69\;\mathrm{g\cdot mol^{-1}}$), Moseley placed $\ce{Co}$ before $\ce{Ni}$. Using $\dfrac{1}{\lambda_{K_\alpha}} = \dfrac{3}{4} R_\infty (Z - 1)^2$, calculate the predicted ratio $\dfrac{\lambda_{K_\alpha}(\ce{Co})}{\lambda_{K_\alpha}(\ce{Ni})}$ and state which metal emits the shorter-wavelength (higher-energy) $K_\alpha$ X-ray.`,
          hintTex: String.raw`Take the ratio of $(Z - 1)^2$ values for $Z_{\ce{Co}} = 27$ and $Z_{\ce{Ni}} = 28$.`,
          solutionTex: String.raw`$$\dfrac{\lambda_{K_\alpha}(\ce{Co})}{\lambda_{K_\alpha}(\ce{Ni})} = \dfrac{(Z_{\ce{Ni}} - 1)^2}{(Z_{\ce{Co}} - 1)^2} = \dfrac{27^2}{26^2} = \dfrac{729}{676} = 1.078$$
Because $\lambda_{K_\alpha}(\ce{Ni}) < \lambda_{K_\alpha}(\ce{Co})$, nickel has the strictly higher nuclear charge ($Z = 28 > 27$) and follows cobalt despite its lower average isotopic mass.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Moseley’s $K_\\alpha$ X-Ray Law',
          formulaTex: String.raw`\tilde{\nu}_{K_\alpha} = \dfrac{1}{\lambda_{K_\alpha}} \approx \dfrac{3}{4} R_\infty (Z - 1)^2`,
          conditionNote: String.raw`Proves integer nuclear charge $Z$, not atomic mass, defines periodic order.`,
        },
        {
          name: 'Molar Atomic Volume (Meyer Curve)',
          formulaTex: String.raw`V_m = \dfrac{M}{\rho}`,
          conditionNote: String.raw`Peaks sharply at Group 1 alkali metals and dips at mid-$d$-block metals.`,
        },
        {
          name: 'Spin-Only Magnetic Moment',
          formulaTex: String.raw`\mu_{\mathrm{so}} = \sqrt{n_{\mathrm{unp}}\left(n_{\mathrm{unp}} + 2\right)}\,\mu_B`,
          conditionNote: String.raw`Counts unpaired spins in atoms and transition-metal or lanthanide ions.`,
        },
      ],
      commonMistakes: [
        String.raw`Ionizing $(n-1)d$ electrons instead of $ns$ electrons when writing configurations of $\ce{Fe^{2+}}$, $\ce{Co^{2+}}$, or $\ce{Cu^{2+}}$.`,
        String.raw`Assuming pseudo-noble-gas ions like $\ce{Zn^{2+}}$ ($[\ce{Ar}]\,3d^{10}$) have a true noble-gas octet rather than an $18$-electron $3s^2 3p^6 3d^{10}$ outer shell.`,
        String.raw`Forgetting that lanthanide $4f$ electrons reside inside the $5s^2 5p^6$ shell, so $\ce{Ln^{3+}}$ ions lose $6s^2$ and one $5d$/$4f$ electron rather than forming a $+2$ state universally.`,
        String.raw`Confusing Period length ($2, 8, 8, 18, 18, 32, 32$) with shell capacity ($2n^2 = 2, 8, 18, 32$): Period 3 has only $8$ elements because $3d$ fills in Period 4.`,
      ],
    },
    {
      id: 'chem-9-2',
      chapterNumber: 9,
      sectionCode: '9.2',
      title: 'Effective Nuclear Charge, Slater’s Screening Rules, and Radial Penetration',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-9-1'],
      toolConnections: [
        {
          pageId: 'slater-shielding',
          label: 'Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer',
          context: 'Compute shielding constants, effective nuclear charge, and orbital screening profiles across the periodic table.',
        },
      ],
      mathConnections: [
        {
          sectionId: '1-2',
          sectionCode: '1.2',
          label: 'Asymptotic Screening',
          context: 'Exponential decay of Slater-type radial orbital envelopes.',
        },
      ],
      learningObjectives: [
        String.raw`Define **effective nuclear charge** $Z_{\mathrm{eff}} = Z - \sigma$ and explain quantitatively why $Z_{\mathrm{eff}}$ climbs rapidly across a period ($\Delta Z_{\mathrm{eff}} \approx +0.65$ per step) while changing gradually down a group.`,
        String.raw`Apply **Slater's empirical shielding rules** cleanly to any $(1s)$, $(ns, np)$, $(nd)$, or $(nf)$ target electron, computing $\sigma$, $Z_{\mathrm{eff}}$, Slater orbital energies $E \approx -\dfrac{Z_{\mathrm{eff}}^2 R_H}{(n^*)^2}$, and approximate radii $r \approx \dfrac{(n^*)^2 a_0}{Z_{\mathrm{eff}}}$.`,
        String.raw`Explain why Slater's rules separate $(ns, np)$ from $(nd)$ and $(nf)$ brackets and why Clementi-Raimondi self-consistent field (SCF) calculations further differentiate $Z_{\mathrm{eff}}(ns) > Z_{\mathrm{eff}}(np)$ via core penetration.`,
        String.raw`Quantify the screening deficit of $3d^{10}$ and $4f^{14}$ subshells to explain the **$d$-block (scandide) contraction** ($\ce{Al \to Ga}$) and **lanthanide ($4f$) contraction**.`,
      ],
      overviewTex: String.raw`Every periodic trend in atomic size, ionization energy, electron affinity, and electronegativity flows from a single electrostatic tug-of-war: nuclear attraction ($+Ze$) versus inner-electron repulsion (shielding $\sigma$). John C. Slater's empirical screening rules translate that many-body quantum problem into a transparent, five-minute calculation of **effective nuclear charge** $Z_{\mathrm{eff}} = Z - \sigma$.`,
      lectureBlocks: [
        {
          id: 'chem-9-2-b1',
          heading: '1. Effective Nuclear Charge $Z_{\\mathrm{eff}}$ and Radial Penetration',
          bodyTex: String.raw`Inside a multielectron atom of atomic number $Z$, any individual test electron does not feel the full nuclear charge $+Ze$ because the remaining $(N - 1)$ electrons form a diffuse negative cloud that partially cancels the nuclear electric field. We absorb this average interelectronic repulsion into a **shielding (screening) constant** $\sigma$ and define the **effective nuclear charge**:
$$Z_{\mathrm{eff}} = Z - \sigma$$
By Gauss's law for a spherically symmetric charge cloud, charge located **inside** radius $r$ shields the nucleus strongly (each inner electron cancels roughly $1$ unit of nuclear charge), whereas charge located **outside** radius $r$ exerts nearly zero net radial electric field on the test electron.

Therefore, how strongly an electron is shielded depends critically on its radial probability distribution:
1. **Core vs. valence electrons:** Inner-shell electrons sit almost completely inside a valence electron's orbit ($\Delta\sigma \approx 0.85\text{ to }1.00$ per core electron), whereas electrons in the **same shell** spend much of their time at comparable or larger radii and shield one another inefficiently ($\Delta\sigma \approx 0.35$ per same-shell peer).
2. **Orbital penetration ($s > p > d > f$):** Because $ns$ orbitals possess inner radial lobes close to the nucleus (zero centrifugal barrier), they penetrate inside core shells more deeply than $np$, which penetrate more than $nd$, while diffuse $nf$ orbitals penetrate least of all. Consequently, for the same shell $n$, effective nuclear charge strictly follows:
$$Z_{\mathrm{eff}}(ns) > Z_{\mathrm{eff}}(np) > Z_{\mathrm{eff}}(nd) > Z_{\mathrm{eff}}(nf)$$`,
        },
        {
          id: 'chem-9-2-b2',
          heading: '2. Slater’s Empirical Shielding Rules and Orbital Scaling',
          bodyTex: String.raw`In $1930$, **John C. Slater** parameterized radial wavefunctions (Slater-type orbitals, STOs) with a set of simple rules that reproduce atomic shielding accurately across the periodic table.

**Step 1 (Group the configuration strictly in Slater order):** Write all electrons in order of increasing $n$, grouping $ns$ and $np$ together while keeping every $nd$ and $nf$ subshell in its own separate bracket:
$$(1s)\;(2s,2p)\;(3s,3p)\;(3d)\;(4s,4p)\;(4d)\;(4f)\;(5s,5p)\;(5d)\;(5f)\;(6s,6p)\dots$$

**Step 2 (Sum shielding contributions $\sigma$ from all *other* electrons):**
- **Electrons in groups to the right** of the target electron's group contribute **$0.00$**.
- **Case A: Target electron is in $(1s)$.** The other $1s$ electron contributes **$0.30$**.
- **Case B: Target electron is in an $(ns, np)$ group.**
  - Each other electron in the **same $(ns, np)$ group** contributes **$0.35$**.
  - Each electron in the **$(n - 1)$ shell** (including $(n-1)s$, $(n-1)p$, and $(n-1)d$) contributes **$0.85$**.
  - Each electron in the **$(n - 2)$ or deeper shells** contributes **$1.00$**.
- **Case C: Target electron is in an $(nd)$ or $(nf)$ group.**
  - Each other electron in the **same $(nd)$ or $(nf)$ group** contributes **$0.35$**.
  - **Every** electron in any group to the **left** (including $(ns, np)$ of the same $n$.) contributes **$1.00$**.

**Step 3 (Effective Principal Quantum Number $n^*$ and Estimates):** Slater also introduced an effective principal quantum number $n^*$ ($n = 1, 2, 3, 4, 5, 6 \mapsto n^* = 1.0, 2.0, 3.0, 3.7, 4.0, 4.2$) to estimate single-electron orbital energies and radial peaks:
$$E_{\mathrm{Slater}} \approx -\dfrac{Z_{\mathrm{eff}}^2 R_H}{(n^*)^2}, \qquad r_{\mathrm{Slater}} \approx \dfrac{(n^*)^2 a_0}{Z_{\mathrm{eff}}}$$
Notice what happens as we step across Period 2 from $\ce{Li}$ ($Z = 3$) to $\ce{Ne}$ ($Z = 10$): each step adds $+1$ proton and $+1$ same-shell valence electron ($\Delta\sigma = +0.35$), so $Z_{\mathrm{eff}}$ climbs linearly by $\Delta Z_{\mathrm{eff}} = +0.65$ per element (from $1.30$ in $\ce{Li}$ to $5.85$ in $\ce{Ne}$).`,
        },
        {
          id: 'chem-9-2-b3',
          heading: '3. Slater vs. Clementi-Raimondi SCF Values and the $d$-/$f$-Block Screening Deficit',
          bodyTex: String.raw`While Slater's rules assign identical $\sigma$ to $ns$ and $np$ electrons in the same shell, exact quantum-mechanical Hartree-Fock self-consistent field (SCF) calculations by **Enrico Clementi and D. L. Raimondi** ($1963$) resolve the subtle $ns$ vs. $np$ penetration gap:

$$\begin{array}{lccccccc}
\hline
\textbf{Period 2 Element} & \ce{Li} & \ce{Be} & \ce{B} & \ce{C} & \ce{N} & \ce{O} & \ce{F} \\
\hline
Z & 3 & 4 & 5 & 6 & 7 & 8 & 9 \\
Z_{\mathrm{eff}}\;(\text{Slater } 2s,2p) & 1.30 & 1.95 & 2.60 & 3.25 & 3.90 & 4.55 & 5.20 \\
Z_{\mathrm{eff}}\;(\text{Clementi } 2s) & 1.28 & 1.91 & 2.58 & 3.22 & 3.85 & 4.49 & 5.13 \\
Z_{\mathrm{eff}}\;(\text{Clementi } 2p) & \text{none} & \text{none} & 2.42 & 3.14 & 3.83 & 4.45 & 5.10 \\
\hline
\end{array}$$

Notice how close Slater's pencil-and-paper estimates are to full *ab initio* SCF results (within $\sim 2\%$), and how Slater's rules already predict two crucial post-transition anomalies:
1. **$d$-block (scandide) contraction ($\ce{Al \to Ga}$):** Moving from $\ce{Al}$ ($Z = 13$) down to $\ce{Ga}$ ($Z = 31$) adds $+18$ protons, of which $8$ inner $n \le 2$ electrons shield by $1.00$ each, while the **ten newly inserted $3d^{10}$ electrons** sit in shell $(n - 1)$ and shield the outer $4p$ electron by only **$0.85$** each. That leaves an unscreened surplus of $10(1.00 - 0.85) = +1.50$ units of nuclear charge, jumping Slater $Z_{\mathrm{eff}}$ from $3.50$ ($\ce{Al}$) to **$5.00$** ($\ce{Ga}$).
2. **Lanthanide ($4f$) contraction:** Across the $14$ lanthanides ($\ce{Ce}$ through $\ce{Lu}$), each added $4f$ electron shields another $4f$ electron by only $0.35$ (raising $Z_{\mathrm{eff}}(4f)$ from $4.00$ to $11.45$), and in SCF calculations $4f$ electrons screen outer $5d$ and $6s$ electrons far below $1.00$, pulling Period $6$ $5d$ metals ($\ce{Hf}$ through $\ce{Au}$) tightly inward.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-2-ex1',
          number: '9.2.1',
          title: 'Slater Screening $Z_{\\mathrm{eff}}$ for Oxygen $2p$, Zinc $4s$ vs. $3d$, and the $\\ce{Al}$/$\\ce{Ga}$ Jump',
          promptTex: String.raw`Using Slater's rules, compute $\sigma$ and $Z_{\mathrm{eff}}$ experienced by (a) a valence $2p$ electron in oxygen ($\ce{O}$, $Z = 8$), (b) a $4s$ electron vs. a $3d$ electron in zinc ($\ce{Zn}$, $Z = 30$), and (c) the valence $3p$ electron in aluminum ($\ce{Al}$, $Z = 13$) compared against the valence $4p$ electron in gallium ($\ce{Ga}$, $Z = 31$).`,
          stepsNote: String.raw`Always sort subshells into strict Slater brackets before counting peers, $(n-1)$ electrons, and deeper core electrons.`,
          solutionTex: String.raw`**(a) Oxygen $2p$ ($\ce{O}$, $(1s)^2(2s,2p)^6$):**
The target $2p$ electron sees $5$ peers in $(2s, 2p)$ and $2$ electrons in $n - 1 = 1$:
$$\sigma_{\ce{O}} = 5(0.35) + 2(0.85) = 1.75 + 1.70 = 3.45 \implies Z_{\mathrm{eff}}(\ce{O}, 2p) = 8 - 3.45 = 4.55$$

**(b) Zinc ($\ce{Zn}$, $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s)^2$):**
- For a **$4s$ electron**: $1$ peer in $(4s, 4p)$, $18$ electrons in $n - 1 = 3$ ($3s^2 3p^6 3d^{10}$), and $10$ electrons in $n \le 2$:
$$\sigma_{4s} = 1(0.35) + 18(0.85) + 10(1.00) = 25.65 \implies Z_{\mathrm{eff}}(\ce{Zn}, 4s) = 30 - 25.65 = 4.35$$
- For a **$3d$ electron**: the $4s^2$ group lies to the right ($0.00$ shielding), leaving $9$ peers in $(3d)$ and $18$ electrons to the left ($1s^2 2s^2 2p^6 3s^2 3p^6$):
$$\sigma_{3d} = 9(0.35) + 18(1.00) = 21.15 \implies Z_{\mathrm{eff}}(\ce{Zn}, 3d) = 30 - 21.15 = 8.85$$
Because $Z_{\mathrm{eff}}(3d) = 8.85 \gg Z_{\mathrm{eff}}(4s) = 4.35$, zinc's $3d$ shell is tightly contracted and acts as a closed core, leaving $4s^2$ as its only ionizable valence electrons.

**(c) Aluminum $3p$ vs. Gallium $4p$ (Scandide Contraction):**
- $\ce{Al}$ $(1s)^2(2s,2p)^8(3s,3p)^3$: $\sigma_{3p} = 2(0.35) + 8(0.85) + 2(1.00) = 9.50 \implies Z_{\mathrm{eff}}(\ce{Al}) = 13 - 9.50 = 3.50$.
- $\ce{Ga}$ $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s,4p)^3$: $\sigma_{4p} = 2(0.35) + 18(0.85) + 10(1.00) = 26.00 \implies Z_{\mathrm{eff}}(\ce{Ga}) = 31 - 26.00 = 5.00$.
The sharp $+1.50$ jump in $Z_{\mathrm{eff}}$ from $\ce{Al}$ to $\ce{Ga}$ directly explains why gallium is slightly smaller and harder to ionize than aluminum.`,
        },
        {
          id: 'chem-9-2-ex2',
          number: '9.2.2',
          title: 'Why Iron Ionizes $4s$ Before $3d$: Slater Energies of $\\ce{Fe}$',
          promptTex: String.raw`For neutral iron ($\ce{Fe}$, $Z = 26$, $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^6(4s)^2$), compute Slater's $Z_{\mathrm{eff}}$ and approximate orbital energy $E_{\mathrm{Slater}} = -\dfrac{Z_{\mathrm{eff}}^2 R_H}{(n^*)^2}$ (in $\mathrm{eV}$, with $R_H = 13.606\;\mathrm{eV}$, $n^*(3d) = 3.0$, $n^*(4s) = 3.7$) for (a) a $4s$ electron and (b) a $3d$ electron. Explain the physical consequence for forming $\ce{Fe^{2+}}$.`,
          stepsNote: String.raw`Remember that $4s$ sits to the right of $3d$ in Slater order, so $4s$ contributes $0$ shielding to $3d$, while $3d$ shields $4s$ by $0.85$ per electron.`,
          solutionTex: String.raw`**(a) $4s$ electron in $\ce{Fe}$ ($n^* = 3.7$):**
It sees $1$ peer in $(4s)$, $14$ electrons in $n = 3$ ($3s^2 3p^6 3d^6$), and $10$ electrons in $n \le 2$:
$$\sigma_{4s} = 1(0.35) + 14(0.85) + 10(1.00) = 22.25 \implies Z_{\mathrm{eff}}(4s) = 26 - 22.25 = 3.75$$
$$E_{\mathrm{Slater}}(4s) = -\dfrac{(3.75)^2 (13.606\;\mathrm{eV})}{(3.7)^2} = -14.0\;\mathrm{eV}$$

**(b) $3d$ electron in $\ce{Fe}$ ($n^* = 3.0$):**
It sees $5$ peers in $(3d)$ and $18$ inner electrons ($1s^2 2s^2 2p^6 3s^2 3p^6$):
$$\sigma_{3d} = 5(0.35) + 18(1.00) = 19.75 \implies Z_{\mathrm{eff}}(3d) = 26 - 19.75 = 6.25$$
$$E_{\mathrm{Slater}}(3d) = -\dfrac{(6.25)^2 (13.606\;\mathrm{eV})}{(3.0)^2} = -59.1\;\mathrm{eV}$$

Even though $4s$ filled before $3d$ in $\ce{K}$ and $\ce{Ca}$, once $Z$ reaches $26$ in iron, the $3d$ electrons experience a much higher $Z_{\mathrm{eff}}$ ($6.25$ vs. $3.75$) and lie far deeper in energy than $4s$. Ionization therefore removes the weakly bound outer $4s^2$ electrons first to yield $\ce{Fe^{2+}}\;([\ce{Ar}]\,3d^6)$.`,
        },
        {
          id: 'chem-9-2-ex3',
          number: '9.2.3',
          title: 'Period 2 Linear Contraction via Slater Radius Scaling',
          promptTex: String.raw`Apply Slater's rules across Period 2 to calculate $Z_{\mathrm{eff}}$ and the approximate Slater radius $r_{\mathrm{Slater}} = \dfrac{(n^*)^2 a_0}{Z_{\mathrm{eff}}}$ (with $n^* = 2.0$ and $a_0 = 52.92\;\mathrm{pm}$) for $\ce{Li}$ ($Z = 3$), $\ce{C}$ ($Z = 6$), and $\ce{F}$ ($Z = 9$). Compare the fractional shrinkage from $\ce{Li}$ to $\ce{F}$ against experimental covalent radii ($\ce{Li} \approx 134\;\mathrm{pm}$, $\ce{C} \approx 77\;\mathrm{pm}$, $\ce{F} \approx 71\;\mathrm{pm}$).`,
          stepsNote: String.raw`In Period 2, every element has $2$ inner $1s$ electrons ($2 \times 0.85 = 1.70$) plus $(Z - 3)$ same-shell peers ($0.35$ each).`,
          solutionTex: String.raw`For any Period 2 valence electron, $\sigma = (Z - 3)(0.35) + 2(0.85)$ and $r_{\mathrm{Slater}} = \dfrac{4(52.92\;\mathrm{pm})}{Z_{\mathrm{eff}}} = \dfrac{211.7\;\mathrm{pm}}{Z_{\mathrm{eff}}}$:
- **$\ce{Li}$ ($Z = 3$):** $\sigma = 1.70 \implies Z_{\mathrm{eff}} = 1.30 \implies r_{\mathrm{Slater}} = \dfrac{211.7}{1.30} = 163\;\mathrm{pm}$.
- **$\ce{C}$ ($Z = 6$):** $\sigma = 3(0.35) + 1.70 = 2.75 \implies Z_{\mathrm{eff}} = 3.25 \implies r_{\mathrm{Slater}} = \dfrac{211.7}{3.25} = 65.1\;\mathrm{pm}$.
- **$\ce{F}$ ($Z = 9$):** $\sigma = 6(0.35) + 1.70 = 3.80 \implies Z_{\mathrm{eff}} = 5.20 \implies r_{\mathrm{Slater}} = \dfrac{211.7}{5.20} = 40.7\;\mathrm{pm}$.

Both Slater's model and experiment show a steep drop from $\ce{Li}$ to $\ce{C}$ followed by a gentler decrease toward $\ce{F}$ (the $\dfrac{1}{Z_{\mathrm{eff}}}$ hyperbola flattens at larger $Z_{\mathrm{eff}}$, while interelectronic repulsion among $7$ crowded $2p$ electrons keeps experimental $\ce{F}$ slightly wider than the bare one-electron Slater estimate).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-2-pp1',
          number: '9.2.1',
          title: 'Slater $Z_{\\mathrm{eff}}$ Change Upon Anion Formation: $\\ce{Cl}$ vs. $\\ce{Cl^-}$',
          difficulty: 'Foundational',
          promptTex: String.raw`Compute Slater's $\sigma$ and $Z_{\mathrm{eff}}$ for a valence $3p$ electron in (a) neutral chlorine ($\ce{Cl}$, $Z = 17$) and (b) the chloride anion ($\ce{Cl^-}$, $18\;\mathrm{e^-}$). Explain why $\ce{Cl^-}$ is much larger than neutral $\ce{Cl}$.`,
          hintTex: String.raw`Adding one electron to $(3s, 3p)$ increases the number of same-shell peers from $6$ to $7$ while nuclear charge $Z = 17$ stays constant.`,
          solutionTex: String.raw`**(a) $\ce{Cl}$** $(1s)^2(2s,2p)^8(3s,3p)^7$:
$$\sigma(\ce{Cl}) = 6(0.35) + 8(0.85) + 2(1.00) = 10.90 \implies Z_{\mathrm{eff}}(\ce{Cl}) = 17 - 10.90 = 6.10$$
**(b) $\ce{Cl^-}$** $(1s)^2(2s,2p)^8(3s,3p)^8$:
$$\sigma(\ce{Cl^-}) = 7(0.35) + 8(0.85) + 2(1.00) = 11.25 \implies Z_{\mathrm{eff}}(\ce{Cl^-}) = 17 - 11.25 = 5.75$$
Lowering $Z_{\mathrm{eff}}$ by $0.35$ across all eight valence electrons allows the $3p$ cloud to expand outward markedly ($r_{\mathrm{cov}}(\ce{Cl}) = 99\;\mathrm{pm} \to r_{\mathrm{ion}}(\ce{Cl^-}) = 181\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-9-2-pp2',
          number: '9.2.2',
          title: 'Slater Screening in Copper ($\\ce{Cu}$, $3d^{10} 4s^1$)',
          difficulty: 'Standard',
          promptTex: String.raw`Using copper's true ground-state configuration $[\ce{Ar}]\,3d^{10} 4s^1$ ($Z = 29$), calculate Slater's $Z_{\mathrm{eff}}$ for (a) the single $4s$ electron and (b) a $3d$ electron.`,
          hintTex: String.raw`Notice that the lone $4s$ electron has $0$ peers in $(4s, 4p)$.`,
          solutionTex: String.raw`Slater grouping: $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s)^1$.
**(a) $4s$ electron:** $0$ peers in $(4s)$, $18$ electrons in $n = 3$, $10$ electrons in $n \le 2$:
$$\sigma_{4s} = 0(0.35) + 18(0.85) + 10(1.00) = 25.30 \implies Z_{\mathrm{eff}}(4s) = 29 - 25.30 = 3.70$$
**(b) $3d$ electron:** $9$ peers in $(3d)$ and $18$ inner electrons to the left ($4s$ contributes $0$):
$$\sigma_{3d} = 9(0.35) + 18(1.00) = 21.15 \implies Z_{\mathrm{eff}}(3d) = 29 - 21.15 = 7.85$$`,
        },
        {
          id: 'chem-9-2-pp3',
          number: '9.2.3',
          title: 'Quantifying $4f$ Self-Screening Across the Lanthanides ($\\ce{Ce}$ to $\\ce{Yb}$)',
          difficulty: 'Derivation',
          promptTex: String.raw`Apply Slater's rules to a $4f$ electron in cerium ($\ce{Ce}$, $Z = 58$, $[\ce{Xe}]\,4f^1 5d^1 6s^2$) and in ytterbium ($\ce{Yb}$, $Z = 70$, $[\ce{Xe}]\,4f^{14} 6s^2$). Show how much $Z_{\mathrm{eff}}(4f)$ increases across the $4f$ series and explain why $4f$ orbitals contract deeply into the xenon core.`,
          hintTex: String.raw`In Slater's grouping, the $54$ $[\ce{Xe}]$ core electrons sit strictly to the left of $(4f)$ and shield by $1.00$ each, while $5d$ and $6s$ sit to the right ($0.00$).`,
          solutionTex: String.raw`- For $\ce{Ce}$ ($4f^1$): $0$ peers in $(4f)$ and $54$ inner $[\ce{Xe}]$ electrons:
$$\sigma_{4f}(\ce{Ce}) = 54(1.00) = 54.00 \implies Z_{\mathrm{eff}}(\ce{Ce}, 4f) = 58 - 54.00 = 4.00$$
- For $\ce{Yb}$ ($4f^{14}$): $13$ peers in $(4f)$ and $54$ inner $[\ce{Xe}]$ electrons:
$$\sigma_{4f}(\ce{Yb}) = 13(0.35) + 54(1.00) = 58.55 \implies Z_{\mathrm{eff}}(\ce{Yb}, 4f) = 70 - 58.55 = 11.45$$
Across just $12$ elements, $Z_{\mathrm{eff}}(4f)$ surges by $+7.45$ units because diffuse, multi-lobed $4f$ electrons shield one another terribly ($\Delta\sigma = 0.35$), collapsing the $4f$ shell radially inside $5s^2 5p^6$ and driving the lanthanide contraction.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Effective Nuclear Charge',
          formulaTex: String.raw`Z_{\mathrm{eff}} = Z - \sigma`,
          conditionNote: String.raw`Net nuclear charge felt by a test electron after inner/peer screening.`,
        },
        {
          name: 'Slater Shielding Weights for $(ns, np)$',
          formulaTex: String.raw`\sigma_{(ns,np)} = 0.35\,N_{\text{same}} + 0.85\,N_{n-1} + 1.00\,N_{\le n-2}`,
          conditionNote: String.raw`Use $0.30$ for the peer inside $(1s)^2$; electrons in outer groups contribute $0$.`,
        },
        {
          name: 'Slater Shielding Weights for $(nd)$ and $(nf)$',
          formulaTex: String.raw`\sigma_{(nd,nf)} = 0.35\,N_{\text{same}} + 1.00\,N_{\text{left}}`,
          conditionNote: String.raw`Keep $(3s,3p)$, $(3d)$, and $(4s,4p)$ in strictly separate Slater groups.`,
        },
        {
          name: 'Slater Orbital Energy and Radius Estimates',
          formulaTex: String.raw`E_{\mathrm{Slater}} \approx -\dfrac{Z_{\mathrm{eff}}^2 R_H}{(n^*)^2}, \qquad r_{\mathrm{Slater}} \approx \dfrac{(n^*)^2 a_0}{Z_{\mathrm{eff}}}`,
          conditionNote: String.raw`Effective quantum numbers: $n = 1, 2, 3, 4, 5, 6 \mapsto n^* = 1, 2, 3, 3.7, 4.0, 4.2$.`,
        },
      ],
      commonMistakes: [
        String.raw`Lumping $(3s, 3p)$ and $(3d)$ together in one bracket; $(3s, 3p)$, $(3d)$, and $(4s, 4p)$ are *always* distinct Slater groups.`,
        String.raw`Including the test electron itself when counting same-group peers (an electron cannot shield itself, so use $N_{\text{group}} - 1$).`,
        String.raw`Allowing outer $(4s)$ electrons to shield inner $(3d)$ electrons; groups to the right of the target electron contribute exactly $0.00$ in Slater's rules.`,
        String.raw`Forgetting that when computing $\sigma$ for a $(4s, 4p)$ electron, all $(3d)$ electrons sit in the $(n - 1)$ shell and contribute $0.85$ each, *not* $1.00$.`,
      ],
    },
    {
      id: 'chem-9-3',
      chapterNumber: 9,
      sectionCode: '9.3',
      title: 'Atomic Radii, Ionic Radii, Isoelectronic Series, and Contraction Effects',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-9-2'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Compare covalent, metallic, and van der Waals radii across periods and groups.',
        },
        {
          pageId: 'slater-shielding',
          label: 'Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer',
          context: 'Link atomic size contractions directly to rising effective nuclear charge.',
        },
      ],
      learningObjectives: [
        String.raw`Distinguish **covalent radius**, **metallic radius**, and **van der Waals radius** ($r_{\mathrm{cov}} < r_{\mathrm{met}} < r_{\mathrm{vdW}}$) and predict heteronuclear bond lengths using covalent additivity and the Schomaker-Stevenson polarity correction.`,
        String.raw`Explain periodic trends in atomic radius across main-group periods, down groups, and across transition series, including the quantitative impact of the **scandide ($3d$)** and **lanthanide ($4f$)** contractions on atomic radii and metallic densities.`,
        String.raw`Explain why cations shrink ($r_{\mathrm{cat}} < r_{\mathrm{atom}}$) and anions expand ($r_{\mathrm{an}} > r_{\mathrm{atom}}$) relative to neutral parents, and how **coordination number** affects crystal ionic radii.`,
        String.raw`Rank any **isoelectronic series** of atoms and ions monotonically by nuclear charge $Z$.`,
      ],
      overviewTex: String.raw`Because an orbital wavefunction decays smoothly to zero only at $r \to \infty$, an isolated atom has no sharp physical boundary. Chemists therefore define **atomic and ionic radii** operationally from measured internuclear distances in molecules and crystals, revealing clean periodic patterns alongside striking $3d$ and $4f$ contractions.`,
      lectureBlocks: [
        {
          id: 'chem-9-3-b1',
          heading: '1. Operational Definitions: Covalent, Metallic, and van der Waals Radii',
          bodyTex: String.raw`Internuclear distances measured by X-ray, electron, or neutron diffraction define three distinct neutral atomic radii:
1. **Single-bond covalent radius ($r_{\mathrm{cov}}$):** half the equilibrium internuclear distance in a homonuclear single covalent bond:
$$r_{\mathrm{cov}}(\ce{A}) = \dfrac{1}{2}\,d(\ce{A-A})$$
For example, $d(\ce{Cl-Cl}) = 198.8\;\mathrm{pm}$ yields $r_{\mathrm{cov}}(\ce{Cl}) = 99.4\;\mathrm{pm}$, and $d(\ce{C-C}) = 154.4\;\mathrm{pm}$ in diamond yields $r_{\mathrm{cov}}(\ce{C}) = 77.2\;\mathrm{pm}$. For nonpolar heteronuclear bonds, $d(\ce{A-B}) \approx r_{\mathrm{cov}}(\ce{A}) + r_{\mathrm{cov}}(\ce{B})$; for polar bonds, electrostatic attraction shortens the bond according to the **Schomaker-Stevenson empirical correction**:
$$d(\ce{A-B}) \approx r_{\mathrm{cov}}(\ce{A}) + r_{\mathrm{cov}}(\ce{B}) - c\,|\chi_A - \chi_B| \qquad (c \approx 9.0\;\mathrm{pm})$$
2. **Metallic radius ($r_{\mathrm{met}}$):** half the nearest-neighbor internuclear distance in a solid metallic crystal (standardized to $12$-coordinate close-packed lattices). Because metallic bonding involves delocalized electrons rather than localized shared pairs, $r_{\mathrm{met}} > r_{\mathrm{cov}}$ for the same element.
3. **van der Waals radius ($r_{\mathrm{vdW}}$):** half the closest nonbonded internuclear contact between adjacent molecules in a solid crystal (or between noble-gas atoms in solid $\ce{Ar}$, $\ce{Kr}$, $\ce{Xe}$). Because no covalent orbital overlap pulls the nuclei together, $r_{\mathrm{vdW}}$ is always much larger than $r_{\mathrm{cov}}$ (for $\ce{Cl}$, $r_{\mathrm{cov}} = 99\;\mathrm{pm}$ vs. $r_{\mathrm{vdW}} = 175\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-9-3-b2',
          heading: '2. Periodic Trends and the Scandide ($3d$) and Lanthanide ($4f$) Contractions',
          bodyTex: String.raw`Combining $r \propto \dfrac{(n^*)^2}{Z_{\mathrm{eff}}}$ explains the global topography of atomic radii:
- **Left to right across a main-group period:** Principal quantum number $n$ stays constant while $Z_{\mathrm{eff}}$ climbs rapidly ($\Delta Z_{\mathrm{eff}} \approx +0.65$ per step), pulling the valence shell steadily inward (**atomic radius decreases**).
- **Top to bottom down a group:** Each step opens a brand-new principal shell ($n \to n + 1$), whose larger radial extent dominates the modest rise in $Z_{\mathrm{eff}}$ (**atomic radius increases**).
- **Across a $d$-block transition series:** Added electrons enter the inner $(n-1)d$ subshell, which screens the outer $ns$ electrons fairly well ($\Delta\sigma \approx 0.85$), so radii contract gently across Groups $3$ to $7$, plateau across Groups $8$ to $10$, and even rise slightly at Groups $11$ to $12$ ($\ce{Cu}, \ce{Zn}$) due to $3d^{10}$ interelectronic crowding.

Two key exceptions break the smooth top-to-bottom expansion down a group:
1. **Scandide ($d$-block) contraction (Period $3 \to 4$, Group $13$):** Inserting ten poorly shielding $3d$ electrons before gallium ($\ce{Ga}$) causes $r_{\mathrm{met}}(\ce{Ga}) = 135\;\mathrm{pm}$ to be *smaller* than $r_{\mathrm{met}}(\ce{Al}) = 143\;\mathrm{pm}$.
2. **Lanthanide ($4f$) contraction (Period $5 \to 6$, Groups $4$ to $11$):** Inserting fourteen very poorly shielding $4f$ electrons across $\ce{La}$ to $\ce{Lu}$ cancels the entire shell expansion from $n = 5$ to $n = 6$. Consequently, $4d$ and $5d$ vertical pairs share virtually identical atomic radii while the Period $6$ metal carries nearly **double the atomic mass**:

$$\begin{array}{lcccc}
\hline
\textbf{Group Pair} & r_{\mathrm{met}}\;(\mathrm{pm}) & M\;(\mathrm{g\cdot mol^{-1}}) & \rho\;(\mathrm{g\cdot cm^{-3}}) & \textbf{Key Consequence} \\
\hline
\ce{Zr}\;(4d)\text{ vs. }\ce{Hf}\;(5d) & 160\text{ vs. }159 & 91.22\text{ vs. }178.49 & 6.52\text{ vs. }13.31 & \text{Nearly inseparable chemically; } 2\times\text{ density} \\
\ce{Nb}\;(4d)\text{ vs. }\ce{Ta}\;(5d) & 146\text{ vs. }146 & 92.91\text{ vs. }180.95 & 8.57\text{ vs. }16.65 & \text{Identical crystal radius; } 2\times\text{ density} \\
\ce{Ag}\;(4d)\text{ vs. }\ce{Au}\;(5d) & 144\text{ vs. }144 & 107.87\text{ vs. }196.97 & 10.49\text{ vs. }19.30 & \text{Lanthanide + relativistic contraction} \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-9-3-b3',
          heading: '3. Ionic Radii, Coordination Number, and Isoelectronic Series',
          bodyTex: String.raw`X-ray diffraction measures the cation-anion internuclear spacing $d = r_+ + r_-$ inside ionic crystals; anchoring $r(\ce{O^{2-}}) = 140\;\mathrm{pm}$ (six-coordinate) yields the standard **Shannon-Prewitt ionic radii**. Three rules govern ionic size:
1. **Cations are substantially smaller than their parent atoms ($r_{\mathrm{cat}} < r_{\mathrm{atom}}$):** Ionization both strips away the outermost valence shell (reducing $n$ by $1$ for main-group cations) and increases the proton-to-electron ratio $\dfrac{Z}{N_e}$ (raising $Z_{\mathrm{eff}}$). Higher positive charge contracts the ion even further:
$$r(\ce{Fe}) = 126\;\mathrm{pm} > r(\ce{Fe^{2+}}) = 78\;\mathrm{pm} > r(\ce{Fe^{3+}}) = 64.5\;\mathrm{pm}\;(\text{high-spin, CN } 6)$$
2. **Anions are substantially larger than their parent atoms ($r_{\mathrm{an}} > r_{\mathrm{atom}}$):** Adding electrons into the same valence shell increases electron-electron repulsion and lowers $Z_{\mathrm{eff}}$:
$$r_{\mathrm{cov}}(\ce{O}) = 66\;\mathrm{pm} \ll r(\ce{O^{2-}}) = 140\;\mathrm{pm}, \qquad r_{\mathrm{cov}}(\ce{F}) = 71\;\mathrm{pm} \ll r(\ce{F^-}) = 133\;\mathrm{pm}$$
3. **Coordination-number and spin-state dependence:** Surrounding an ion with more neighbors increases ligand-ligand repulsion, expanding the apparent ionic radius ($r(\text{CN } 4) < r(\text{CN } 6) < r(\text{CN } 8)$). In octahedral transition-metal complexes, high-spin ions (which occupy antibonding $e_g$ orbitals) are noticeably larger than low-spin ions of the same charge.

In an **isoelectronic series** (species sharing the exact same electron configuration and total electron count $N_e$), shielding $\sigma$ is nearly identical across all members, so $Z_{\mathrm{eff}}$ rises strictly with nuclear charge $Z$, causing radius to decrease **monotonically** as $Z$ increases:
$$\text{10-electron } ([\ce{Ne}]):\quad \ce{N^{3-}}\;(146) > \ce{O^{2-}}\;(140) > \ce{F^-}\;(133) > \ce{Na^+}\;(102) > \ce{Mg^{2+}}\;(72) > \ce{Al^{3+}}\;(53.5)\;\mathrm{pm}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-3-ex1',
          number: '9.3.1',
          title: 'Predicting Covalent Bond Lengths with the Schomaker-Stevenson Polarity Correction',
          promptTex: String.raw`From the experimental homonuclear bond lengths $d(\ce{C-C}) = 154.4\;\mathrm{pm}$, $d(\ce{Cl-Cl}) = 198.8\;\mathrm{pm}$, and $d(\ce{F-F}) = 141.2\;\mathrm{pm}$, (a) determine the single-bond covalent radii of $\ce{C}$, $\ce{Cl}$, and $\ce{F}$. (b) Predict the $\ce{C-Cl}$ bond length in $\ce{CCl4}$ by simple additivity. (c) Predict the $\ce{C-F}$ bond length in $\ce{CF4}$ both by simple additivity and with the Schomaker-Stevenson correction ($c = 9.0\;\mathrm{pm}$, $\chi_{\ce{C}} = 2.55$, $\chi_{\ce{F}} = 3.98$), and compare to the experimental value $132.3\;\mathrm{pm}$.`,
          stepsNote: String.raw`Divide each homonuclear distance by $2$ to obtain $r_{\mathrm{cov}}$, then apply $d(\ce{A-B}) = r_A + r_B - c|\chi_A - \chi_B|$.`,
          solutionTex: String.raw`**(a) Single-bond covalent radii:**
$$r_{\mathrm{cov}}(\ce{C}) = \dfrac{154.4}{2} = 77.2\;\mathrm{pm}, \qquad r_{\mathrm{cov}}(\ce{Cl}) = \dfrac{198.8}{2} = 99.4\;\mathrm{pm}, \qquad r_{\mathrm{cov}}(\ce{F}) = \dfrac{141.2}{2} = 70.6\;\mathrm{pm}$$

**(b) Nonpolar/weakly polar $\ce{C-Cl}$ bond:**
$$d(\ce{C-Cl}) \approx 77.2 + 99.4 = 176.6\;\mathrm{pm}$$
(Matches the experimental $\ce{CCl4}$ bond length of $176.7\;\mathrm{pm}$ to within $0.1\;\mathrm{pm}$.)

**(c) Strongly polar $\ce{C-F}$ bond:**
- Simple additivity: $d_{\mathrm{add}}(\ce{C-F}) = 77.2 + 70.6 = 147.8\;\mathrm{pm}$ (too long by $15.5\;\mathrm{pm}$).
- Schomaker-Stevenson correction ($|\Delta\chi| = |3.98 - 2.55| = 1.43$):
$$d_{\mathrm{SS}}(\ce{C-F}) = 147.8\;\mathrm{pm} - (9.0\;\mathrm{pm})(1.43) = 147.8 - 12.9 = 134.9\;\mathrm{pm}$$
Including ionic attraction closes almost the entire gap toward the experimental $132.3\;\mathrm{pm}$.`,
        },
        {
          id: 'chem-9-3-ex2',
          number: '9.3.2',
          title: 'Predicting the Density of Hafnium from Zirconium via the Lanthanide Contraction',
          promptTex: String.raw`Both zirconium ($\ce{Zr}$, $M = 91.224\;\mathrm{g\cdot mol^{-1}}$, $r_{\mathrm{met}} = 160\;\mathrm{pm}$, $\rho = 6.52\;\mathrm{g\cdot cm^{-3}}$) and hafnium ($\ce{Hf}$, $M = 178.49\;\mathrm{g\cdot mol^{-1}}$, $r_{\mathrm{met}} = 159\;\mathrm{pm}$) crystallize in identical hexagonal close-packed (hcp) lattices with the same packing fraction. Estimate the solid density $\rho(\ce{Hf})$ from $\rho(\ce{Zr})$ and compare with the experimental value $13.31\;\mathrm{g\cdot cm^{-3}}$.`,
          stepsNote: String.raw`For identical crystal packing, unit-cell volume scales strictly as $r_{\mathrm{met}}^3$, so $\rho \propto \dfrac{M}{r_{\mathrm{met}}^3}$.`,
          solutionTex: String.raw`Because both metals adopt the identical hcp packing fraction, their density ratio is:
$$\dfrac{\rho(\ce{Hf})}{\rho(\ce{Zr})} = \dfrac{M_{\ce{Hf}}}{M_{\ce{Zr}}}\left(\dfrac{r_{\ce{Zr}}}{r_{\ce{Hf}}}\right)^3 = \left(\dfrac{178.49}{91.224}\right)\left(\dfrac{160}{159}\right)^3 = (1.9566)(1.0190) = 1.994$$
Multiplying by $\rho(\ce{Zr}) = 6.52\;\mathrm{g\cdot cm^{-3}}$:
$$\rho(\ce{Hf}) \approx (6.52\;\mathrm{g\cdot cm^{-3}})(1.994) = 13.0\;\mathrm{g\cdot cm^{-3}}$$
This agrees within $2.3\%$ of the measured $13.31\;\mathrm{g\cdot cm^{-3}}$ (the slight remaining difference reflects a minor variation in the hcp $\dfrac{c}{a}$ axial ratio), clearly demonstrating how the lanthanide contraction nearly doubles metallic density between Periods $5$ and $6$.`,
        },
        {
          id: 'chem-9-3-ex3',
          number: '9.3.3',
          title: 'Ordering Mixed Isoelectronic and Non-Isoelectronic Species',
          promptTex: String.raw`Rank each set in order of **increasing radius** and justify every comparison: (a) $\ce{S^{2-}}$, $\ce{Cl^-}$, $\ce{Ar}$, $\ce{K^+}$, $\ce{Ca^{2+}}$, (b) $\ce{Mg^{2+}}$, $\ce{Na^+}$, $\ce{F^-}$, $\ce{Cl^-}$, and (c) $\ce{Fe}$, $\ce{Fe^{2+}}$, $\ce{Fe^{3+}}$.`,
          stepsNote: String.raw`First check whether species are isoelectronic (same electron count $N_e$, rank inversely by $Z$); if shell counts $n$ differ, the larger valence shell dominates.`,
          solutionTex: String.raw`**(a) 18-electron isoelectronic series ($[\ce{Ar}]$):**
All five species contain $18$ electrons, so radius decreases strictly as nuclear charge $Z$ increases:
$$\ce{Ca^{2+}}\;(Z=20) < \ce{K^+}\;(Z=19) < \ce{Ar}\;(Z=18) < \ce{Cl^-}\;(Z=17) < \ce{S^{2-}}\;(Z=16)$$

**(b) Mixed $n = 2$ and $n = 3$ ions:**
$\ce{Mg^{2+}}$, $\ce{Na^+}$, and $\ce{F^-}$ are $10$-electron ($n = 2$) isoelectronic species ordering as $\ce{Mg^{2+}} < \ce{Na^+} < \ce{F^-}$. Meanwhile $\ce{Cl^-}$ has an entire extra valence shell ($18$ electrons, $n = 3$, $181\;\mathrm{pm}$ vs. $\ce{F^-}$ $133\;\mathrm{pm}$), making it clearly the largest:
$$\ce{Mg^{2+}} < \ce{Na^+} < \ce{F^-} < \ce{Cl^-}$$

**(c) Same element in successive oxidation states:**
Removing electrons raises $Z_{\mathrm{eff}}$ and shrinks the electron cloud monotonically:
$$\ce{Fe^{3+}} < \ce{Fe^{2+}} < \ce{Fe}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-3-pp1',
          number: '9.3.1',
          title: 'Ranking Neutral Atomic Radii Across Groups and Periods',
          difficulty: 'Foundational',
          promptTex: String.raw`Arrange each group in order of **increasing atomic radius** without consulting a table: (a) $\ce{O}$, $\ce{S}$, $\ce{Se}$, $\ce{F}$, and (b) $\ce{Mg}$, $\ce{Na}$, $\ce{P}$, $\ce{Si}$, $\ce{Al}$.`,
          hintTex: String.raw`Radius increases down a group (larger $n$) and increases right-to-left across a period (smaller $Z_{\mathrm{eff}}$).`,
          solutionTex: String.raw`**(a)** Moving up and right shrinks radius: $\ce{F} < \ce{O} < \ce{S} < \ce{Se}$.
**(b)** All five lie in Period $3$, so radius increases smoothly from right to left (decreasing $Z$):
$$\ce{P} < \ce{Si} < \ce{Al} < \ce{Mg} < \ce{Na}$$`,
        },
        {
          id: 'chem-9-3-pp2',
          number: '9.3.2',
          title: 'Density Scaling in Niobium ($4d$) vs. Tantalum ($5d$)',
          difficulty: 'Standard',
          promptTex: String.raw`Both niobium ($\ce{Nb}$, $M = 92.906\;\mathrm{g\cdot mol^{-1}}$, $\rho = 8.57\;\mathrm{g\cdot cm^{-3}}$) and tantalum ($\ce{Ta}$, $M = 180.95\;\mathrm{g\cdot mol^{-1}}$) crystallize in identical body-centered cubic (bcc) lattices with identical metallic radius $r_{\mathrm{met}} = 146\;\mathrm{pm}$ owing to the lanthanide contraction. Predict $\rho(\ce{Ta})$ and compare with the experimental value $16.65\;\mathrm{g\cdot cm^{-3}}$.`,
          hintTex: String.raw`With equal radii and identical bcc packing, $\dfrac{\rho(\ce{Ta})}{\rho(\ce{Nb})} = \dfrac{M_{\ce{Ta}}}{M_{\ce{Nb}}}$.`,
          solutionTex: String.raw`$$\rho(\ce{Ta}) = \rho(\ce{Nb})\left(\dfrac{M_{\ce{Ta}}}{M_{\ce{Nb}}}\right) = (8.57\;\mathrm{g\cdot cm^{-3}})\left(\dfrac{180.95}{92.906}\right) = 16.69\;\mathrm{g\cdot cm^{-3}}$$
This matches the measured density ($16.65\;\mathrm{g\cdot cm^{-3}}$) to within $0.2\%$.`,
        },
        {
          id: 'chem-9-3-pp3',
          number: '9.3.3',
          title: 'Contrasting $r_{\\mathrm{cov}}$, $r_{\\mathrm{vdW}}$, and $r_{\\mathrm{ion}}$ for Halogens and Noble Gases',
          difficulty: 'Standard',
          promptTex: String.raw`Explain clearly why (a) tabulated atomic radii of noble gases ($\ce{Ne}$, $\ce{Ar}$) often appear *larger* than those of the preceding halogens ($\ce{F}$, $\ce{Cl}$) on some charts, and (b) why $r(\ce{Li^+}) = 76\;\mathrm{pm}$ is almost identical to $r(\ce{Mg^{2+}}) = 72\;\mathrm{pm}$ even though magnesium lies one full period below lithium.`,
          hintTex: String.raw`Compare which operational radius definition is measurable for noble gases, and balance the opposite effects of going down one period vs. moving right one group.`,
          solutionTex: String.raw`**(a)** Noble gases do not form homonuclear single covalent bonds, so their reported radii are nonbonded **van der Waals radii** ($r_{\mathrm{vdW}}$), which are always much larger than covalent radii ($r_{\mathrm{cov}}$) of adjacent halogens. Comparing van der Waals radii consistently ($r_{\mathrm{vdW}}(\ce{F}) = 147\;\mathrm{pm} < r_{\mathrm{vdW}}(\ce{Ne}) = 154\;\mathrm{pm}$ or closely matched) avoids mixing incompatible scales.
**(b)** Moving down from $\ce{Li^+}$ ($1s^2$) to $\ce{Na^+}$ ($[\ce{Ne}]$) expands the radius ($76 \to 102\;\mathrm{pm}$), whereas moving right from $\ce{Na^+}$ to isoelectronic $\ce{Mg^{2+}}$ contracts the radius sharply ($102 \to 72\;\mathrm{pm}$). The two shifts cancel, giving $\ce{Li^+}$ and $\ce{Mg^{2+}}$ nearly identical ionic radii (the root of their diagonal relationship).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Covalent Radius and Schomaker-Stevenson Correction',
          formulaTex: String.raw`r_{\mathrm{cov}}(\ce{A}) = \dfrac{1}{2}\,d(\ce{A-A}), \qquad d(\ce{A-B}) \approx r_A + r_B - c\,|\chi_A - \chi_B|`,
          conditionNote: String.raw`Empirical polarity coefficient $c \approx 9.0\;\mathrm{pm}$ for single covalent bonds.`,
        },
        {
          name: 'Radii Hierarchy for a Neutral Element',
          formulaTex: String.raw`r_{\mathrm{cov}} < r_{\mathrm{met}} < r_{\mathrm{vdW}}, \qquad r_{\mathrm{cation}} < r_{\mathrm{atom}} < r_{\mathrm{anion}}`,
          conditionNote: String.raw`Never mix covalent and van der Waals radii when plotting a single trend.`,
        },
        {
          name: 'Isoelectronic Radius Trend',
          formulaTex: String.raw`\text{Fixed } N_e \implies r \text{ decreases monotonically as } Z \text{ increases}`,
          conditionNote: String.raw`Example: $\ce{N^{3-} > O^{2-} > F^- > Na^+ > Mg^{2+} > Al^{3+}}$.`,
        },
        {
          name: 'Isostructural Metallic Density Scaling',
          formulaTex: String.raw`\dfrac{\rho_2}{\rho_1} = \dfrac{M_2}{M_1}\left(\dfrac{r_1}{r_2}\right)^3`,
          conditionNote: String.raw`Explains why $5d$ metals ($\ce{Hf}, \ce{Ta}, \ce{Os}$) have roughly double the density of $4d$ congeners.`,
        },
      ],
      commonMistakes: [
        String.raw`Comparing the van der Waals radius of a noble gas directly against the covalent radius of a halogen and falsely concluding that atomic size jumps upward at Group 18.`,
        String.raw`Ranking an isoelectronic series by total charge magnitude instead of nuclear charge $Z$ (higher $Z$ always pulls the shared electron cloud tighter).`,
        String.raw`Assuming atomic radius always increases strictly down every column without noting the scandide ($\ce{Ga} \lesssim \ce{Al}$) and lanthanide ($\ce{Hf} \approx \ce{Zr}$) contractions.`,
        String.raw`Forgetting that ionic radius depends on coordination number and spin state (always compare Shannon radii at the same coordination number, typically CN $6$).`,
      ],
    },
    {
      id: 'chem-9-4',
      chapterNumber: 9,
      sectionCode: '9.4',
      title: 'Ionization Energies, Subshell Anomalies, and Successive Core-Shell Jumps',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-9-3'],
      learningObjectives: [
        String.raw`Define first and successive gas-phase **ionization energies** ($I_1, I_2, \dots > 0$) and relate orbital binding energies measured by **photoelectron spectroscopy (PES)** directly to Koopmans' theorem ($I_k \approx -\varepsilon_k$).`,
        String.raw`Explain both the global periodic rise of $I_1$ (tracking $\dfrac{Z_{\mathrm{eff}}^2}{(n^*)^2}$) and the exact quantum mechanisms behind the recurring **Group $2 \to 13$** ($\ce{Be > B}$, $\ce{Mg > Al}$) and **Group $15 \to 16$** ($\ce{N > O}$, $\ce{P > S}$) dips.`,
        String.raw`Explain heavy-element $I_1$ inversions ($\ce{Ga > Al}$, $\ce{Tl > In}$, $\ce{Au > Ag}$) using the $d$-block contraction, lanthanide contraction, and relativistic $6s$ stabilization.`,
        String.raw`Diagnose valence electron counts and identify unknown elements from order-of-magnitude core-shell discontinuities in **successive ionization energies** ($I_1 < I_2 < \dots < I_v \ll I_{v+1}$).`,
      ],
      overviewTex: String.raw`How tightly does an atom hold its electrons? **Ionization energy** measures the exact thermodynamic cost of stripping electrons one by one in the gas phase. Far from being a featureless ramp, the periodic profile of ionization energy exposes every quantum subshell boundary, spin-pairing energy penalty, core-shell jump, and heavy-element relativistic contraction.`,
      lectureBlocks: [
        {
          id: 'chem-9-4-b1',
          heading: '1. Gas-Phase Ionization Energies and Photoelectron Spectroscopy (PES)',
          bodyTex: String.raw`The **first ionization energy** ($I_1$) of an element $\ce{X}$ is the minimum enthalpy (or energy at $0\;\mathrm{K}$) required to remove the highest-energy electron from an isolated neutral atom in the **gas phase**, and successive ionization energies $I_2, I_3, \dots$ remove subsequent electrons one at a time:
$$\ce{X(g) -> X^+(g) + e^-} \quad (\Delta H = I_1 > 0), \qquad \ce{X^+(g) -> X^{2+}(g) + e^-} \quad (\Delta H = I_2 > 0)$$
Every ionization energy of a neutral atom or positive ion is strictly **endothermic** ($I_k > 0$) because work must be done against Coulomb attraction. Because removing each electron reduces electron-electron repulsion and raises $Z_{\mathrm{eff}}$ for the remaining electrons, successive ionization energies always strictly increase:
$$I_1 < I_2 < I_3 < \dots$$

Modern chemists measure ionization energies of **every** subshell (valence and core) directly using **photoelectron spectroscopy (PES)**. Bombarding gaseous atoms with monochromatic high-energy photons of energy $h\nu$ (such as $\ce{He}$ I UV at $21.22\;\mathrm{eV}$ for valence shells, or $\ce{Al}\;K_\alpha$ X-rays at $1486.6\;\mathrm{eV}$ for core shells) ejects electrons from subshell $k$ with kinetic energy $K_k$, directly revealing the subshell **binding energy** ($\mathrm{BE}_k$):
$$\mathrm{BE}_k = h\nu - K_k \approx -\varepsilon_k$$
The approximation $\mathrm{BE}_k \approx -\varepsilon_k$ (**Koopmans' theorem**, neglecting orbital relaxation after electron removal) means a PES spectrum serves directly as an experimental energy-level diagram of an atom, where peak positions give subshell energies and peak **areas** are proportional to the number of electrons occupying each subshell (e.g., $2 : 2 : 4$ for oxygen $1s^2 2s^2 2p^4$).`,
        },
        {
          id: 'chem-9-4-b2',
          heading: '2. Periodic Trends and Subshell Anomalies in First Ionization Energy',
          bodyTex: String.raw`In the Slater approximation, $I_1 \propto \dfrac{Z_{\mathrm{eff}}^2}{(n^*)^2}$ (and inversely with atomic radius). Consequently:
- **Across a period (left to right):** $I_1$ rises steeply overall, hitting sharp minima at Group $1$ alkali metals ($\ce{Li}\;520$, $\ce{Na}\;496$, $\ce{Cs}\;376\;\mathrm{kJ\cdot mol^{-1}}$) and soaring maxima at Group $18$ noble gases ($\ce{He}\;2372$, $\ce{Ne}\;2081$, $\ce{Ar}\;1521\;\mathrm{kJ\cdot mol^{-1}}$).
- **Down a main group:** $I_1$ generally decreases because increasing $n$ places the valence electron farther from the nucleus and more heavily shielded.

However, **two iconic sawtooth dips** punctuate every main-group period (compare Period 2 and Period 3 values in $\mathrm{kJ\cdot mol^{-1}}$):

$$\begin{array}{lcccccccc}
\hline
\textbf{Group} & 1 & 2 & 13 & 14 & 15 & 16 & 17 & 18 \\
\hline
\textbf{Period 2} & \ce{Li}\;(520) & \ce{Be}\;(900) & \ce{B}\;(801) & \ce{C}\;(1086) & \ce{N}\;(1402) & \ce{O}\;(1314) & \ce{F}\;(1681) & \ce{Ne}\;(2081) \\
\textbf{Period 3} & \ce{Na}\;(496) & \ce{Mg}\;(738) & \ce{Al}\;(578) & \ce{Si}\;(787) & \ce{P}\;(1012) & \ce{S}\;(1000) & \ce{Cl}\;(1251) & \ce{Ar}\;(1521) \\
\hline
\end{array}$$

1. **Group $2 \to 13$ dip ($\ce{Be > B}$, $\ce{Mg > Al}$, $\ce{Zn > Ga}$):** Despite boron's higher $Z$, its outermost electron occupies a **$2p$ orbital** rather than a $2s$ orbital. Because $2p$ penetrates the $1s^2$ core less effectively and is further shielded by the filled $2s^2$ subshell, $2p$ lies higher in energy and requires *less* energy to ionize than $\ce{Be}$'s $2s$ electron.
2. **Group $15 \to 16$ dip ($\ce{N > O}$, $\ce{P > S}$, $\ce{As > Se}$):** In nitrogen ($2p^3$), all three $2p$ electrons occupy separate orbitals with parallel spins (maximum exchange stabilization, zero intra-orbital pairing). In oxygen ($2p^4$), the fourth electron is forced to **pair** inside an already occupied $2p$ orbital. Ionizing oxygen relieves that intra-orbital Coulomb **spin-pairing repulsion** and produces a half-filled $2p^3$ $\ce{O^+}$ ion, dropping $I_1(\ce{O})$ below $I_1(\ce{N})$.

**Heavy-Element Contraction Inversions:** Down Group $13$, $I_1$ actually *rises* from $\ce{Al}\;(578)$ to $\ce{Ga}\;(579\;\mathrm{kJ\cdot mol^{-1}})$ (scandide $3d$ contraction) and jumps sharply from $\ce{In}\;(558)$ to $\ce{Tl}\;(589\;\mathrm{kJ\cdot mol^{-1}})$ (lanthanide $4f$ contraction). Even more strikingly, in Group $11$, $I_1(\ce{Au}) = 890\;\mathrm{kJ\cdot mol^{-1}}$ vastly exceeds $I_1(\ce{Ag}) = 731\;\mathrm{kJ\cdot mol^{-1}}$ because both the lanthanide contraction and relativistic contraction pull gold's $6s^1$ electron tightly inward.`,
        },
        {
          id: 'chem-9-4-b3',
          heading: '3. Successive Ionization Energies and Core-Shell Discontinuities',
          bodyTex: String.raw`Tracking $I_1, I_2, I_3, \dots$ across a single element exposes its exact valence electron count $v$. While removing electrons from the same valence shell increases ionization energy steadily (typically by a factor of $1.5\text{ to }2.5$ per step), the very first ionization that breaks into the underlying **noble-gas core** triggers a large **fourfold to tenfold jump**:
$$I_1 < I_2 < \dots < I_v \ll I_{v+1}\;(\text{core jump})$$

$$\begin{array}{lccccc}
\hline
\textbf{Period 3 Element} & I_1\;(\mathrm{kJ\cdot mol^{-1}}) & I_2 & I_3 & I_4 & I_5 \\
\hline
\ce{Na}\;([\ce{Ne}]\,3s^1) & 496 & \mathbf{4562} & 6910 & 9543 & 13354 \\
\ce{Mg}\;([\ce{Ne}]\,3s^2) & 738 & 1451 & \mathbf{7733} & 10543 & 13630 \\
\ce{Al}\;([\ce{Ne}]\,3s^2 3p^1) & 578 & 1817 & 2745 & \mathbf{11577} & 14842 \\
\ce{Si}\;([\ce{Ne}]\,3s^2 3p^2) & 787 & 1577 & 3232 & 4356 & \mathbf{16091} \\
\hline
\end{array}$$

This energetic cliff explains why chemical reactions under ordinary conditions never form $\ce{Na^{2+}}$, $\ce{Mg^{3+}}$, or $\ce{Al^{4+}}$: no chemical lattice or hydration energy can repay the $4500\text{ to }11{,}600\;\mathrm{kJ\cdot mol^{-1}}$ penalty of breaching a noble-gas core. Notice also how **second ionization energy** ($I_2$) anomalies shift one column to the left relative to $I_1$: $I_2(\ce{Na}) \gg I_2(\ce{Mg})$ (breaking $[\ce{Ne}]$), $I_2(\ce{B}) > I_2(\ce{C})$ (since $\ce{B^+}$ is $2s^2$ while $\ce{C^+}$ is $2s^2 2p^1$), and $I_2(\ce{O}) > I_2(\ce{F})$ (since $\ce{O^+}$ is half-filled $2p^3$ while $\ce{F^+}$ is paired $2p^4$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-4-ex1',
          number: '9.4.1',
          title: 'Identifying an Unknown Main-Group Element from Successive Ionization Energies',
          promptTex: String.raw`A Period 3 element exhibits the following successive ionization energies (in $\mathrm{kJ\cdot mol^{-1}}$): $I_1 = 578$, $I_2 = 1817$, $I_3 = 2745$, $I_4 = 11577$, $I_5 = 14842$. (a) Compute the successive ratios $\dfrac{I_2}{I_1}$, $\dfrac{I_3}{I_2}$, and $\dfrac{I_4}{I_3}$ to locate the core jump. (b) Identify the element, write its ground-state configuration, and explain why $\dfrac{I_2}{I_1}$ is noticeably larger than $\dfrac{I_3}{I_2}$.`,
          stepsNote: String.raw`Locate the largest multiplicative jump ($> 4\times$) to find the number of valence electrons $v$, and inspect which subshell each electron leaves.`,
          solutionTex: String.raw`**(a) Successive ratios:**
$$\dfrac{I_2}{I_1} = \dfrac{1817}{578} = 3.14, \qquad \dfrac{I_3}{I_2} = \dfrac{2745}{1817} = 1.51, \qquad \dfrac{I_4}{I_3} = \dfrac{11577}{2745} = 4.22$$
The large jump of $+8832\;\mathrm{kJ\cdot mol^{-1}}$ ($4.22\times$) occurs between $I_3$ and $I_4$, proving that the element has exactly **$3$ valence electrons** outside a noble-gas core.

**(b) Identity and subshell structure:**
The Period 3 element with $3$ valence electrons is **aluminum** ($\ce{Al}$, $[\ce{Ne}]\,3s^2 3p^1$).
- $I_1$ removes the lone higher-energy $3p^1$ electron ($578\;\mathrm{kJ\cdot mol^{-1}}$).
- $I_2$ and $I_3$ remove the deeper, more penetrating $3s^2$ electrons ($1817$ and $2745\;\mathrm{kJ\cdot mol^{-1}}$), explaining why $\dfrac{I_2}{I_1} = 3.14$ is substantially larger than $\dfrac{I_3}{I_2} = 1.51$.
- $I_4$ breaches the tightly bound $2p^6$ $[\ce{Ne}]$ core ($11{,}577\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-9-4-ex2',
          number: '9.4.2',
          title: 'Photoelectron Spectroscopy (PES) of Atomic Oxygen: Valence and Core Peaks',
          promptTex: String.raw`(a) Atomic oxygen ($\ce{O}$, $1s^2 2s^2 2p^4$) is irradiated with $\ce{He}$ I ultraviolet photons ($h\nu = 21.22\;\mathrm{eV}$), ejecting $2p$ photoelectrons with binding energy $\mathrm{BE}_{2p} = 13.62\;\mathrm{eV}$. Calculate the kinetic energy $K_e$ (in $\mathrm{eV}$) and speed $v_e$ (in $\mathrm{m\cdot s^{-1}}$) of these photoelectrons. (b) In an X-ray PES scan using $\ce{Al}\;K_\alpha$ photons ($h\nu = 1486.6\;\mathrm{eV}$), oxygen $1s$ electrons emerge with $K_e = 943.5\;\mathrm{eV}$. Determine $\mathrm{BE}_{1s}$ and state the expected relative peak-area ratio across oxygen's three PES peaks ($1s : 2s : 2p$).`,
          stepsNote: String.raw`Apply $\mathrm{BE}_k = h\nu - K_k$, convert $K_e$ to joules for speed, and recall that PES peak areas mirror subshell electron occupancies.`,
          solutionTex: String.raw`**(a) Valence $2p$ photoelectron kinetic energy and speed:**
$$K_{2p} = h\nu - \mathrm{BE}_{2p} = 21.22 - 13.62 = 7.60\;\mathrm{eV}$$
Converting to joules ($7.60 \times 1.6022 \times 10^{-19} = 1.2177 \times 10^{-18}\;\mathrm{J}$):
$$v_{2p} = \sqrt{\dfrac{2 K_{2p}}{m_e}} = \sqrt{\dfrac{2(1.2177 \times 10^{-18}\;\mathrm{J})}{9.1094 \times 10^{-31}\;\mathrm{kg}}} = 1.635 \times 10^6\;\mathrm{m\cdot s^{-1}}$$

**(b) Core $1s$ binding energy and peak areas:**
$$\mathrm{BE}_{1s} = h\nu - K_{1s} = 1486.6 - 943.5 = 543.1\;\mathrm{eV}$$
Because oxygen's ground-state configuration is $1s^2 2s^2 2p^4$, the three PES peaks appear at binding energies $543.1\;\mathrm{eV}$ ($1s$), $\sim 28.5\;\mathrm{eV}$ ($2s$), and $13.62\;\mathrm{eV}$ ($2p$) with relative integrated peak areas of **$2 : 2 : 4$** (or $1 : 1 : 2$).`,
        },
        {
          id: 'chem-9-4-ex3',
          number: '9.4.3',
          title: 'Predicting Second Ionization Energy ($I_2$) Ordering Across Period 2',
          promptTex: String.raw`Rank the Period 2 elements $\ce{Li}$, $\ce{Be}$, $\ce{B}$, $\ce{C}$, $\ce{N}$, $\ce{O}$, and $\ce{F}$ in order of increasing **second ionization energy** $I_2$, explaining every inversion relative to atomic number $Z$.`,
          stepsNote: String.raw`Remember that $I_2(\ce{X})$ equals the first ionization energy of the **monocation** $\ce{X^+}$, whose electron configuration matches the neutral element one column to the left.`,
          solutionTex: String.raw`Inspect the ground-state configurations of the monocations $\ce{X^+}$ being ionized in step $I_2$:
- $\ce{Be^+}\;(1s^2 2s^1)$: single $2s$ electron outside $[\ce{He}]$ $\implies$ lowest $I_2$ ($1757\;\mathrm{kJ\cdot mol^{-1}}$).
- $\ce{C^+}\;(2s^2 2p^1)$ vs. $\ce{B^+}\;(2s^2)$: $\ce{C^+}$ loses a higher-energy $2p$ electron ($2353\;\mathrm{kJ\cdot mol^{-1}}$), whereas $\ce{B^+}$ must break a penetrating $2s^2$ subshell ($2427\;\mathrm{kJ\cdot mol^{-1}}$), giving the shifted Group $2 \to 13$ inversion **$I_2(\ce{C}) < I_2(\ce{B})$**.
- $\ce{N^+}\;(2s^2 2p^2)$: $2856\;\mathrm{kJ\cdot mol^{-1}}$.
- $\ce{F^+}\;(2s^2 2p^4)$ vs. $\ce{O^+}\;(2s^2 2p^3)$: $\ce{F^+}$ relieves $2p^4$ pairing repulsion ($3374\;\mathrm{kJ\cdot mol^{-1}}$), whereas $\ce{O^+}$ must break a half-filled $2p^3$ subshell ($3388\;\mathrm{kJ\cdot mol^{-1}}$), giving the shifted Group $15 \to 16$ inversion **$I_2(\ce{F}) < I_2(\ce{O})$**.
- $\ce{Li^+}\;(1s^2)$: breaks the tightly bound $[\ce{He}]$ core, producing a sharp increase ($7298\;\mathrm{kJ\cdot mol^{-1}}$).

Complete exact ordering:
$$I_2(\ce{Be}) < I_2(\ce{C}) < I_2(\ce{B}) < I_2(\ce{N}) < I_2(\ce{F}) < I_2(\ce{O}) \ll I_2(\ce{Li})$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-4-pp1',
          number: '9.4.1',
          title: 'Ranking First Ionization Energies with Subshell Dips',
          difficulty: 'Foundational',
          promptTex: String.raw`Arrange each set in order of **increasing first ionization energy** $I_1$ and briefly state the reason for any non-monotonic ordering: (a) $\ce{Na}$, $\ce{Mg}$, $\ce{Al}$, $\ce{Si}$, and (b) $\ce{C}$, $\ce{N}$, $\ce{O}$, $\ce{F}$.`,
          hintTex: String.raw`Watch for the Group $2 \to 13$ ($ns^2 \to np^1$) and Group $15 \to 16$ ($np^3 \to np^4$) inversions.`,
          solutionTex: String.raw`**(a)** $\ce{Na} < \ce{Al} < \ce{Mg} < \ce{Si}$ ($\ce{Al}$ drops below $\ce{Mg}$ because ionizing $\ce{Al}$ removes a less-penetrating $3p$ electron rather than a $3s$ electron).
**(b)** $\ce{C} < \ce{O} < \ce{N} < \ce{F}$ ($\ce{O}$ drops below $\ce{N}$ because oxygen's fourth $2p$ electron experiences intra-orbital spin-pairing repulsion).`,
        },
        {
          id: 'chem-9-4-pp2',
          number: '9.4.2',
          title: 'Diagnosing an Unknown Period 2 Element from PES Peak Ratios',
          difficulty: 'Standard',
          promptTex: String.raw`The complete photoelectron spectrum of a neutral gaseous element shows exactly three peaks at binding energies $409.9\;\mathrm{eV}$, $25.5\;\mathrm{eV}$, and $14.53\;\mathrm{eV}$ with relative integrated peak areas $2 : 2 : 3$. Identify the element, assign each peak to its exact orbital subshell, and convert its first ionization energy $14.53\;\mathrm{eV}$ into $\mathrm{kJ\cdot mol^{-1}}$ ($1\;\mathrm{eV} = 96.485\;\mathrm{kJ\cdot mol^{-1}}$).`,
          hintTex: String.raw`Sum the peak areas ($2 + 2 + 3$) to count total electrons, remembering that core orbitals have the largest binding energy.`,
          solutionTex: String.raw`Three peaks with occupancies $2, 2, 3$ correspond to $1s^2 2s^2 2p^3$ ($7$ electrons: **nitrogen, $\ce{N}$**):
- $409.9\;\mathrm{eV} \leftrightarrow 1s^2$ (tightly bound core)
- $25.5\;\mathrm{eV} \leftrightarrow 2s^2$ (penetrating valence $s$)
- $14.53\;\mathrm{eV} \leftrightarrow 2p^3$ (highest occupied valence subshell, $I_1$)
Converting $I_1$ to molar units:
$$I_1(\ce{N}) = (14.53\;\mathrm{eV})(96.485\;\mathrm{kJ\cdot mol^{-1}\cdot eV^{-1}}) = 1402\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-9-4-pp3',
          number: '9.4.3',
          title: 'Second Ionization Peaks in Copper and Chromium vs. Zinc',
          difficulty: 'Standard',
          promptTex: String.raw`Across the first transition series, the second ionization energies of chromium ($I_2(\ce{Cr}) = 1591\;\mathrm{kJ\cdot mol^{-1}}$) and copper ($I_2(\ce{Cu}) = 1958\;\mathrm{kJ\cdot mol^{-1}}$) are anomalously higher than their immediate neighbors manganese ($1509$) and zinc ($1733\;\mathrm{kJ\cdot mol^{-1}}$). Explain this cleanly using the electron configurations of $\ce{Cr^+}$, $\ce{Mn^+}$, $\ce{Cu^+}$, and $\ce{Zn^+}$.`,
          hintTex: String.raw`Compare removing a $4s$ electron from $\ce{Mn^+}$ or $\ce{Zn^+}$ against breaking a closed $3d^5$ or $3d^{10}$ subshell in $\ce{Cr^+}$ or $\ce{Cu^+}$.`,
          solutionTex: String.raw`- $\ce{Mn^+}$ ($[\ce{Ar}]\,3d^5 4s^1$) and $\ce{Zn^+}$ ($[\ce{Ar}]\,3d^{10} 4s^1$) lose their remaining outer **$4s$ electron** during $I_2$, leaving stable $3d^5$ and $3d^{10}$ dications.
- By contrast, $\ce{Cr^+}$ ($[\ce{Ar}]\,3d^5$) and $\ce{Cu^+}$ ($[\ce{Ar}]\,3d^{10}$) already lost their sole $4s^1$ electron in $I_1$, so $I_2$ must break into the tightly bound, high-$Z_{\mathrm{eff}}$, exchange-stabilized **$3d^5$ or $3d^{10}$** shell, costing significantly more energy.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Gas-Phase Ionization Steps',
          formulaTex: String.raw`\ce{X^{(k-1)+}(g) -> X^{k+}(g) + e^-} \qquad (\Delta H = I_k > 0)`,
          conditionNote: String.raw`Strictly endothermic; $I_1 < I_2 < \dots < I_v \ll I_{v+1}\;(\text{core})$.`,
        },
        {
          name: 'Photoelectron Spectroscopy and Koopmans’ Theorem',
          formulaTex: String.raw`\mathrm{BE}_k = h\nu - K_k \approx -\varepsilon_k`,
          conditionNote: String.raw`PES peak areas scale directly with orbital electron counts.`,
        },
        {
          name: 'Ionization Energy Scaling and Unit Conversion',
          formulaTex: String.raw`I_1 \propto \dfrac{Z_{\mathrm{eff}}^2}{(n^*)^2}, \qquad 1\;\mathrm{eV} = 96.485\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Subshell dips occur at Group $2 \to 13$ ($ns^2 \to np^1$) and Group $15 \to 16$ ($np^3 \to np^4$).`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting that ionization energy is defined strictly for isolated **gaseous** atoms ($\ce{X(g)}$), not solid metals or aqueous ions.`,
        String.raw`Assuming $I_1$ increases monotonically across every period while ignoring the $\ce{Be > B}$, $\ce{Mg > Al}$, $\ce{N > O}$, and $\ce{P > S}$ subshell dips.`,
        String.raw`Applying $I_1$ anomaly positions directly to $I_2$: $I_2$ ionizes $\ce{X^+}$, shifting every peak and dip one column to the left (e.g., $I_2$ peaks at Group 1, not Group 18).`,
        String.raw`Saying "oxygen wants to become half-filled" as a teleological cause rather than citing the real physical forces: intra-orbital spin-pairing Coulomb repulsion in $2p^4$ and loss of exchange stabilization.`,
      ],
    },
    {
      id: 'chem-9-5',
      chapterNumber: 9,
      sectionCode: '9.5',
      title: 'Electron Affinity, Electronegativity Scales, and Atomic Polarizability',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-9-4'],
      learningObjectives: [
        String.raw`Define **electron affinity** ($A = -\Delta_{\mathrm{ea}} H^\circ$ for $\ce{X(g) + e^- -> X^-(g)}$) unambiguously across both thermodynamic and spectroscopic sign conventions, and explain why Group 2, Group 18, and nitrogen resist electron capture while halogens release the most energy.`,
        String.raw`Explain why Period 3 nonmetals ($\ce{Cl}, \ce{S}, \ce{P}, \ce{Si}$) exhibit more exothermic electron affinities than their Period 2 congeners ($\ce{F}, \ce{O}, \ce{N}, \ce{C}$), and why every **second electron affinity** ($\ce{O^-(g) + e^- -> O^{2-}(g)}$) is strongly endothermic in the gas phase.`,
        String.raw`Calculate **Mulliken absolute electronegativity** ($\chi_M = \dfrac{I_1 + A}{2}$), **Parr-Pearson chemical hardness** ($\eta = \dfrac{I_1 - A}{2}$), and **Allred-Rochow electrostatic electronegativity** ($\chi_{\mathrm{AR}} = \dfrac{0.359\,Z_{\mathrm{eff}}}{r_{\mathrm{cov}}^2} + 0.744$).`,
        String.raw`Relate **electric dipole polarizability** ($\alpha \propto r^3$) to atomic volume, periodic position, and soft vs. hard ion behavior.`,
      ],
      overviewTex: String.raw`Ionization energy tells only half of an atom's electronic story: how strongly it clings to its own electrons. **Electron affinity** measures its appetite for an extra electron, and combining both energies yields quantitative **electronegativity** and **chemical hardness** scales that govern bond polarity, reactivity, and **polarizability** across the entire periodic table.`,
      lectureBlocks: [
        {
          id: 'chem-9-5-b1',
          heading: '1. Electron Affinity, Sign Conventions, and Period 2 vs. Period 3 Crowding',
          bodyTex: String.raw`The **electron-gain enthalpy** ($\Delta_{\mathrm{ea}} H^\circ$) is the enthalpy change when an isolated gaseous atom captures one electron:
$$\ce{X(g) + e^- -> X^-(g)} \qquad (\Delta H^\circ = \Delta_{\mathrm{ea}} H^\circ)$$
**Critical Sign Convention:** Two complementary symbols appear in the literature:
- **Electron-gain enthalpy ($\Delta_{\mathrm{ea}} H^\circ$):** negative when energy is *released* (exothermic capture, e.g., $\Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) = -349.0\;\mathrm{kJ\cdot mol^{-1}}$).
- **Electron affinity ($A$ or $\mathrm{EA}$):** defined as the energy *released* (equivalently the ionization energy of the anion $\ce{X^-(g) -> X(g) + e^-}$), so $A = -\Delta_{\mathrm{ea}} H^\circ$ (at $0\;\mathrm{K}$; $A > 0$ for stable anions, e.g., $A(\ce{Cl}) = +349.0\;\mathrm{kJ\cdot mol^{-1}}$).

$$\begin{array}{lcccccccc}
\hline
\textbf{Group} & 1 & 2 & 13 & 14 & 15 & 16 & 17 & 18 \\
\hline
\textbf{Period 2 } \Delta_{\mathrm{ea}} H^\circ & \ce{Li}\;(-60) & \ce{Be}\;(>0) & \ce{B}\;(-27) & \ce{C}\;(-122) & \ce{N}\;(+7) & \ce{O}\;(-141) & \ce{F}\;(-328) & \ce{Ne}\;(>0) \\
\textbf{Period 3 } \Delta_{\mathrm{ea}} H^\circ & \ce{Na}\;(-53) & \ce{Mg}\;(>0) & \ce{Al}\;(-43) & \ce{Si}\;(-134) & \ce{P}\;(-72) & \ce{S}\;(-200) & \ce{Cl}\;(-349) & \ce{Ar}\;(>0) \\
\hline
\end{array}$$

Four physical patterns stand out immediately:
1. **Halogens peak:** Adding one electron completes a high-$Z_{\mathrm{eff}}$ valence $np^6$ shell, releasing $> 300\;\mathrm{kJ\cdot mol^{-1}}$.
2. **Closed- and half-shell barriers (Group $2$, Group $18$, and $\ce{N}$):** Adding an electron to $\ce{Be}$ or $\ce{Mg}$ ($ns^2 \to np^1$) or a noble gas ($np^6 \to (n+1)s^1$) forces the incoming electron into a higher-energy, heavily shielded subshell ($\Delta_{\mathrm{ea}} H^\circ > 0$, unbound anion). Adding an electron to nitrogen ($2p^3 \to 2p^4$) incurs compact $2p$ spin-pairing repulsion, making $\ce{N^-(g)}$ slightly unstable ($\Delta_{\mathrm{ea}} H^\circ \approx +7\;\mathrm{kJ\cdot mol^{-1}}$).
3. **Period 3 exceeds Period 2 across the $p$-block ($\ce{Cl > F}$, $\ce{S > O}$, $\ce{P > N}$, $\ce{Si > C}$):** Although fluorine has higher $Z_{\mathrm{eff}}$ and smaller radius than chlorine, fluorine's compact $2p$ shell packs $7$ electrons into a small volume. Strong interelectronic repulsion against the incoming $8\text{th}$ electron lowers fluorine's energy release ($-328\;\mathrm{kJ\cdot mol^{-1}}$) slightly below the more diffuse $3p$ shell of chlorine ($-349\;\mathrm{kJ\cdot mol^{-1}}$).
4. **Second electron affinities are *always* strongly endothermic:** Pushing a second electron onto an already negatively charged ion ($\ce{O^-(g) + e^- -> O^{2-}(g)}$, $\Delta_{\mathrm{ea}2} H^\circ = +744\;\mathrm{kJ\cdot mol^{-1}}$) faces strong Coulomb repulsion. Consequently, multiply charged anions like $\ce{O^{2-}}$, $\ce{S^{2-}}$, and $\ce{N^{3-}}$ never exist freely in vacuum; they survive only when stabilized by crystal lattice energy (in $\ce{MgO}$) or strong solvation.`,
        },
        {
          id: 'chem-9-5-b2',
          heading: '2. Quantitative Electronegativity Scales and Chemical Hardness',
          bodyTex: String.raw`**Electronegativity** ($\chi$) measures an atom's power to attract shared electrons toward itself inside a chemical bond. Unlike isolated-atom $I_1$ and $A$, electronegativity reflects the balance of holding existing electrons ($I_1$) and attracting extra electron density ($A$). Three major quantitative scales agree closely across the periodic table:

1. **Mulliken absolute electronegativity ($\chi_M$) and Parr-Pearson hardness ($\eta$):** Robert Mulliken ($1934$) defined absolute electronegativity as the arithmetic mean of $I_1$ and $A$ (in $\mathrm{eV}$), while Robert Parr and Ralph Pearson ($1983$) identified their half-difference as **chemical hardness** $\eta$ (resistance to charge redistribution):
$$\chi_M = \dfrac{I_1 + A}{2}, \qquad \eta = \dfrac{I_1 - A}{2}$$
Small, tightly bound species with large $\eta$ (such as $\ce{F}$, $\ce{O}$, $\ce{Na^+}$) are **hard** acids/bases; large, easily distorted species with small $\eta$ (such as $\ce{I^-}$, $\ce{Ag^+}$, $\ce{Au}$) are **soft**. Ground-state $\chi_M$ (in $\mathrm{eV}$) maps approximately onto the Pauling scale via $\chi_P \approx 0.374\,\chi_M + 0.17$.

2. **Allred-Rochow electrostatic electronegativity ($\chi_{\mathrm{AR}}$):** A. Louis Allred and Eugene Rochow ($1958$) equated electronegativity directly to the Coulombic electric field $\dfrac{Z_{\mathrm{eff}} e^2}{4\pi\varepsilon_0 r_{\mathrm{cov}}^2}$ exerted on a bonding electron at distance $r_{\mathrm{cov}}$ (in $\text{\AA}$, with $Z_{\mathrm{eff}}$ computed via Slater's rules for the *extra* bonding electron shielded by all $N_{\mathrm{val}}$ valence electrons):
$$\chi_{\mathrm{AR}} = \dfrac{0.359\,Z_{\mathrm{eff}}}{r_{\mathrm{cov}}^2} + 0.744 \qquad (r_{\mathrm{cov}}\text{ in \AA})$$
Notably, $\chi_{\mathrm{AR}}$ reproduces the post-$d$ electronegativity bump ($\ce{Ga}\;1.81 > \ce{Al}\;1.47$) straight from Slater's $3d^{10}$ screening deficit.

3. **Pauling thermochemical electronegativity ($\chi_P$):** Defined from heteronuclear bond-energy excess (covered in detail in Chapter 10), spanning from $\ce{Cs}\;(0.79)$ at the lower left to $\ce{F}\;(3.98)$ at the upper right.`,
        },
        {
          id: 'chem-9-5-b3',
          heading: '3. Atomic Electric Dipole Polarizability',
          bodyTex: String.raw`Placing a neutral atom or ion inside an external electric field $\mathbf{E}$ displaces its electron cloud slightly relative to its nucleus, inducing an electric dipole moment $\boldsymbol{\mu}_{\mathrm{ind}}$ proportional to the field:
$$\boldsymbol{\mu}_{\mathrm{ind}} = \alpha\,\mathbf{E}, \qquad \alpha' = \dfrac{\alpha}{4\pi\varepsilon_0} \sim r^3$$
Here $\alpha$ is the **electric dipole polarizability** (and the **polarizability volume** $\alpha'$, in $\text{\AA}^3$ or $10^{-30}\;\mathrm{m^3}$, has the physical dimensions of volume and scales roughly as the cube of atomic radius $r^3$).
- **Down a group:** Polarizability increases sharply as valence shells expand and bind more loosely ($\alpha'$ grows from $0.20\;\text{\AA}^3$ for $\ce{He}$ to $4.04\;\text{\AA}^3$ for $\ce{Xe}$, and from $0.56\;\text{\AA}^3$ for $\ce{F}$ to $5.35\;\text{\AA}^3$ for $\ce{I}$).
- **Across a period:** Polarizability drops sharply as rising $Z_{\mathrm{eff}}$ stiffens and shrinks the electron cloud ($\alpha'(\ce{Na}) = 24.1\;\text{\AA}^3 \gg \alpha'(\ce{Cl}) = 2.18\;\text{\AA}^3$).
- **Anions vs. cations:** Diffuse anions like $\ce{I^-}$ and $\ce{S^{2-}}$ are highly polarizable (**soft**), whereas compact cations like $\ce{Li^+}$ and $\ce{Mg^{2+}}$ are nearly unpolarizable (**hard**) but strongly **polarizing** (high charge density). High polarizability drives strong London dispersion forces (explaining why $\ce{I2}$ is a solid while $\ce{F2}$ is a gas) and introduces covalent character into ionic salts (Fajans' rules).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-5-ex1',
          number: '9.5.1',
          title: 'Mulliken Electronegativity and Chemical Hardness of $\\ce{F}$, $\\ce{Cl}$, and $\\ce{Na}$',
          promptTex: String.raw`Using $1\;\mathrm{eV} = 96.485\;\mathrm{kJ\cdot mol^{-1}}$ and the experimental values $\ce{F}$ ($I_1 = 1681.0$, $A = 328.0\;\mathrm{kJ\cdot mol^{-1}}$), $\ce{Cl}$ ($I_1 = 1251.2$, $A = 349.0\;\mathrm{kJ\cdot mol^{-1}}$), and $\ce{Na}$ ($I_1 = 495.8$, $A = 52.8\;\mathrm{kJ\cdot mol^{-1}}$), calculate (a) $I_1$ and $A$ in $\mathrm{eV}$, (b) Mulliken absolute electronegativity $\chi_M$, and (c) Parr-Pearson hardness $\eta$ for each element. Why is $\ce{F}$ decisively more electronegative than $\ce{Cl}$ even though $A(\ce{Cl}) > A(\ce{F})$?`,
          stepsNote: String.raw`Divide all $\mathrm{kJ\cdot mol^{-1}}$ values by $96.485$ first, then compute $\chi_M = \dfrac{I_1 + A}{2}$ and $\eta = \dfrac{I_1 - A}{2}$.`,
          solutionTex: String.raw`**(a) to (c) Conversions, $\chi_M$, and $\eta$:**
- **Fluorine ($\ce{F}$):** $I_1 = \dfrac{1681.0}{96.485} = 17.42\;\mathrm{eV}$, $A = \dfrac{328.0}{96.485} = 3.40\;\mathrm{eV}$:
$$\chi_M(\ce{F}) = \dfrac{17.42 + 3.40}{2} = 10.41\;\mathrm{eV}, \qquad \eta(\ce{F}) = \dfrac{17.42 - 3.40}{2} = 7.01\;\mathrm{eV}\;(\text{very hard})$$
- **Chlorine ($\ce{Cl}$):** $I_1 = \dfrac{1251.2}{96.485} = 12.97\;\mathrm{eV}$, $A = \dfrac{349.0}{96.485} = 3.62\;\mathrm{eV}$:
$$\chi_M(\ce{Cl}) = \dfrac{12.97 + 3.62}{2} = 8.29\;\mathrm{eV}, \qquad \eta(\ce{Cl}) = \dfrac{12.97 - 3.62}{2} = 4.68\;\mathrm{eV}$$
- **Sodium ($\ce{Na}$):** $I_1 = \dfrac{495.8}{96.485} = 5.14\;\mathrm{eV}$, $A = \dfrac{52.8}{96.485} = 0.55\;\mathrm{eV}$:
$$\chi_M(\ce{Na}) = \dfrac{5.14 + 0.55}{2} = 2.84\;\mathrm{eV}, \qquad \eta(\ce{Na}) = \dfrac{5.14 - 0.55}{2} = 2.30\;\mathrm{eV}\;(\text{soft})$$

Even though chlorine's electron affinity beats fluorine's by $+0.22\;\mathrm{eV}$, fluorine's ionization energy towers $+4.45\;\mathrm{eV}$ above chlorine's, making $\chi_M(\ce{F}) = 10.41\;\mathrm{eV}$ overwhelmingly larger than $\chi_M(\ce{Cl}) = 8.29\;\mathrm{eV}$.`,
        },
        {
          id: 'chem-9-5-ex2',
          number: '9.5.2',
          title: 'Allred-Rochow Electronegativity: Reproducing the $\\ce{Ga} > \\ce{Al}$ Inversion',
          promptTex: String.raw`Using the Allred-Rochow formula $\chi_{\mathrm{AR}} = \dfrac{0.359\,Z_{\mathrm{eff}}}{r_{\mathrm{cov}}^2} + 0.744$ (with $r_{\mathrm{cov}}$ in $\text{\AA}$ and $Z_{\mathrm{eff}}$ evaluated for an incoming bonding electron shielded by all $N_{\mathrm{val}}$ valence electrons), compute $\chi_{\mathrm{AR}}$ for (a) carbon ($Z = 6$, $r_{\mathrm{cov}} = 0.77\;\text{\AA}$), (b) aluminum ($Z = 13$, $r_{\mathrm{cov}} = 1.25\;\text{\AA}$), and (c) gallium ($Z = 31$, $r_{\mathrm{cov}} = 1.25\;\text{\AA}$).`,
          stepsNote: String.raw`For the incoming bonding electron in Allred-Rochow's convention, *all* $N_{\mathrm{val}}$ valence electrons of the neutral atom contribute $0.35$ each to $\sigma$.`,
          solutionTex: String.raw`**(a) Carbon ($Z = 6$, $1s^2 2s^2 2p^2$):**
$$\sigma = 4(0.35) + 2(0.85) = 3.10 \implies Z_{\mathrm{eff}} = 6 - 3.10 = 2.90$$
$$\chi_{\mathrm{AR}}(\ce{C}) = \dfrac{0.359(2.90)}{(0.77)^2} + 0.744 = 1.756 + 0.744 = 2.50$$
(Matches Pauling's $\chi_P(\ce{C}) = 2.55$ closely.)

**(b) Aluminum ($Z = 13$, $(1s)^2(2s,2p)^8(3s,3p)^3$):**
$$\sigma = 3(0.35) + 8(0.85) + 2(1.00) = 9.85 \implies Z_{\mathrm{eff}} = 13 - 9.85 = 3.15$$
$$\chi_{\mathrm{AR}}(\ce{Al}) = \dfrac{0.359(3.15)}{(1.25)^2} + 0.744 = 0.724 + 0.744 = 1.47$$

**(c) Gallium ($Z = 31$, $(1s)^2(2s,2p)^8(3s,3p)^8(3d)^{10}(4s,4p)^3$):**
$$\sigma = 3(0.35) + 18(0.85) + 10(1.00) = 26.35 \implies Z_{\mathrm{eff}} = 31 - 26.35 = 4.65$$
$$\chi_{\mathrm{AR}}(\ce{Ga}) = \dfrac{0.359(4.65)}{(1.25)^2} + 0.744 = 1.068 + 0.744 = 1.81$$
Because poor $3d^{10}$ shielding raises $Z_{\mathrm{eff}}$ without enlarging $r_{\mathrm{cov}}$, gallium is genuinely **more electronegative** than aluminum ($\chi_P(\ce{Ga}) = 1.81 > \chi_P(\ce{Al}) = 1.61$).`,
        },
        {
          id: 'chem-9-5-ex3',
          number: '9.5.3',
          title: 'Gas-Phase Thermochemistry of $\\ce{O^{2-}(g)}$ and $\\ce{Na^+(g) + Cl^-(g)}$ Formation',
          promptTex: String.raw`(a) Given $\Delta_{\mathrm{ea}1} H^\circ(\ce{O}) = -141.0\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{ea}2} H^\circ(\ce{O^-}) = +744.0\;\mathrm{kJ\cdot mol^{-1}}$, calculate the total enthalpy change for $\ce{O(g) + 2 e^- -> O^{2-}(g)}$. (b) Given $I_1(\ce{Na}) = +495.8\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{ea}1} H^\circ(\ce{Cl}) = -349.0\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta H^\circ$ for isolated gas-phase electron transfer $\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)}$ and explain what actually drives $\ce{NaCl(s)}$ formation.`,
          stepsNote: String.raw`Sum the elementary gas-phase equations directly by Hess's law while preserving exact signs.`,
          solutionTex: String.raw`**(a) Formation of gaseous oxide ion $\ce{O^{2-}(g)}$:**
$$\Delta H^\circ = \Delta_{\mathrm{ea}1} H^\circ + \Delta_{\mathrm{ea}2} H^\circ = (-141.0) + (+744.0) = +603.0\;\mathrm{kJ\cdot mol^{-1}}$$
Forming $\ce{O^{2-}(g)}$ is strongly **endothermic**; ionic oxides like $\ce{MgO(s)}$ exist only because the large electrostatic crystal lattice energy ($\sim -3800\;\mathrm{kJ\cdot mol^{-1}}$) vastly outweighs this $+603\;\mathrm{kJ\cdot mol^{-1}}$ cost.

**(b) Gas-phase electron transfer $\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)}$:**
$$\Delta H^\circ = I_1(\ce{Na}) + \Delta_{\mathrm{ea}1} H^\circ(\ce{Cl}) = (+495.8) + (-349.0) = +146.8\;\mathrm{kJ\cdot mol^{-1}}$$
Even for sodium and chlorine, isolated electron transfer is **endothermic**. Thus "attaining a noble-gas octet" is *not* the thermodynamic driver of ionic bonding: the actual driver is the strong Coulombic **lattice energy** ($-787\;\mathrm{kJ\cdot mol^{-1}}$) released when $\ce{Na^+(g)}$ and $\ce{Cl^-(g)}$ condense into solid $\ce{NaCl(s)}$ (explored quantitatively in Chapter 10).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-5-pp1',
          number: '9.5.1',
          title: 'Why Chlorine’s Electron Affinity Exceeds Fluorine’s and Nitrogen’s Is Endothermic',
          difficulty: 'Foundational',
          promptTex: String.raw`Explain in terms of orbital size, $Z_{\mathrm{eff}}$, and interelectronic repulsion why (a) $\Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) = -349\;\mathrm{kJ\cdot mol^{-1}}$ is more exothermic than $\Delta_{\mathrm{ea}} H^\circ(\ce{F}) = -328\;\mathrm{kJ\cdot mol^{-1}}$, and (b) $\Delta_{\mathrm{ea}} H^\circ(\ce{N}) \approx +7\;\mathrm{kJ\cdot mol^{-1}}$ is endothermic while $\Delta_{\mathrm{ea}} H^\circ(\ce{C}) = -122\;\mathrm{kJ\cdot mol^{-1}}$ is strongly exothermic.`,
          hintTex: String.raw`Compare electron crowding in compact $2p$ vs. $3p$ shells, and compare adding an electron to an empty $2p$ orbital ($\ce{C}$) vs. pairing inside a half-filled $2p^3$ orbital ($\ce{N}$).`,
          solutionTex: String.raw`**(a)** Fluorine's compact $2p$ subshell forces seven valence electrons into a small volume; strong interelectronic repulsion against the incoming electron partially cancels nuclear attraction compared to chlorine's more diffuse $3p$ subshell.
**(b)** Carbon ($2p^2$) has an empty $2p$ orbital ready to accept an incoming electron with parallel spin (no pairing penalty and added exchange stabilization), whereas nitrogen ($2p^3$) forces the incoming electron to pair inside an already singly occupied compact $2p$ orbital, incurring a pairing repulsion penalty exceeding the nuclear attraction.`,
        },
        {
          id: 'chem-9-5-pp2',
          number: '9.5.2',
          title: 'Mulliken Electronegativity and Hardness of Oxygen',
          difficulty: 'Standard',
          promptTex: String.raw`Oxygen has $I_1 = 1313.9\;\mathrm{kJ\cdot mol^{-1}}$ and $A = 141.0\;\mathrm{kJ\cdot mol^{-1}}$. Compute (a) $I_1$ and $A$ in $\mathrm{eV}$, (b) Mulliken electronegativity $\chi_M$, and (c) Parr-Pearson chemical hardness $\eta$. Would you classify $\ce{O}$ as harder or softer than $\ce{Cl}$ ($\eta = 4.68\;\mathrm{eV}$)?`,
          hintTex: String.raw`Convert with $1\;\mathrm{eV} = 96.485\;\mathrm{kJ\cdot mol^{-1}}$ and apply $\chi_M = \dfrac{I_1 + A}{2}$ and $\eta = \dfrac{I_1 - A}{2}$.`,
          solutionTex: String.raw`**(a)** $I_1 = \dfrac{1313.9}{96.485} = 13.62\;\mathrm{eV}$, $A = \dfrac{141.0}{96.485} = 1.46\;\mathrm{eV}$.
**(b)** $\chi_M(\ce{O}) = \dfrac{13.62 + 1.46}{2} = 7.54\;\mathrm{eV}$.
**(c)** $\eta(\ce{O}) = \dfrac{13.62 - 1.46}{2} = 6.08\;\mathrm{eV}$.
Because $6.08\;\mathrm{eV} > 4.68\;\mathrm{eV}$, oxygen is significantly **harder** than chlorine (matching its smaller radius and lower polarizability).`,
        },
        {
          id: 'chem-9-5-pp3',
          number: '9.5.3',
          title: 'Comparing Allred-Rochow Electronegativity and Polarizability of $\\ce{N}$ vs. $\\ce{Cl}$',
          difficulty: 'Standard',
          promptTex: String.raw`Compute the Allred-Rochow electronegativity $\chi_{\mathrm{AR}}$ of nitrogen ($Z = 7$, $r_{\mathrm{cov}} = 0.74\;\text{\AA}$) and chlorine ($Z = 17$, $r_{\mathrm{cov}} = 0.99\;\text{\AA}$). Then predict which of $\ce{N^{3-}}$ vs. $\ce{F^-}$ and which of $\ce{F^-}$ vs. $\ce{I^-}$ has the larger electric dipole polarizability $\alpha$.`,
          hintTex: String.raw`Evaluate $Z_{\mathrm{eff}}$ for the extra bonding electron in $\chi_{\mathrm{AR}}$, and remember $\alpha' \propto r^3$.`,
          solutionTex: String.raw`- **Nitrogen:** $\sigma = 5(0.35) + 2(0.85) = 3.45 \implies Z_{\mathrm{eff}} = 3.55$:
$$\chi_{\mathrm{AR}}(\ce{N}) = \dfrac{0.359(3.55)}{(0.74)^2} + 0.744 = 2.327 + 0.744 = 3.07$$
- **Chlorine:** $\sigma = 7(0.35) + 8(0.85) + 2(1.00) = 11.25 \implies Z_{\mathrm{eff}} = 5.75$:
$$\chi_{\mathrm{AR}}(\ce{Cl}) = \dfrac{0.359(5.75)}{(0.99)^2} + 0.744 = 2.106 + 0.744 = 2.85$$
- **Polarizability:** $\ce{N^{3-}} > \ce{F^-}$ (same $10$-electron shell, but $\ce{N^{3-}}$ has lower $Z$, larger radius, and a much looser electron cloud) and $\ce{I^-} \gg \ce{F^-}$ (much larger valence $n = 5$ radius, $\alpha' \propto r^3$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Electron Affinity vs. Electron-Gain Enthalpy',
          formulaTex: String.raw`\ce{X(g) + e^- -> X^-(g)}, \qquad A = -\Delta_{\mathrm{ea}} H^\circ\;(0\;\mathrm{K})`,
          conditionNote: String.raw`Exothermic capture has $\Delta_{\mathrm{ea}} H^\circ < 0$ ($A > 0$); second capture $\Delta_{\mathrm{ea}2} H^\circ$ is always $> 0$.`,
        },
        {
          name: 'Mulliken Electronegativity and Chemical Hardness',
          formulaTex: String.raw`\chi_M = \dfrac{I_1 + A}{2}, \qquad \eta = \dfrac{I_1 - A}{2}`,
          conditionNote: String.raw`In $\mathrm{eV}$; large $\eta$ denotes hard species, small $\eta$ denotes soft polarizable species.`,
        },
        {
          name: 'Allred-Rochow Electrostatic Electronegativity',
          formulaTex: String.raw`\chi_{\mathrm{AR}} = \dfrac{0.359\,Z_{\mathrm{eff}}}{r_{\mathrm{cov}}^2} + 0.744`,
          conditionNote: String.raw`$r_{\mathrm{cov}}$ in $\text{\AA}$; $Z_{\mathrm{eff}}$ computed for the incoming bonding electron.`,
        },
        {
          name: 'Electric Dipole Polarizability',
          formulaTex: String.raw`\boldsymbol{\mu}_{\mathrm{ind}} = \alpha\,\mathbf{E}, \qquad \alpha' = \dfrac{\alpha}{4\pi\varepsilon_0} \propto r^3`,
          conditionNote: String.raw`Increases strongly down groups and from cations to diffuse anions.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing the opposite sign conventions of $\Delta_{\mathrm{ea}} H^\circ$ (negative for exothermic capture) and $A$ (positive for exothermic capture) when summing thermochemical cycles.`,
        String.raw`Assuming fluorine has the largest electron affinity simply because it has the highest electronegativity ($\ce{Cl}$ has a more exothermic electron affinity than $\ce{F}$).`,
        String.raw`Claiming that $\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)}$ is exothermic in the gas phase ($+146.8\;\mathrm{kJ\cdot mol^{-1}}$ endothermic; crystal lattice energy drives $\ce{NaCl(s)}$ formation).`,
        String.raw`Confusing **polarizability** (how easily a large diffuse anion like $\ce{I^-}$ is distorted) with **polarizing power** (how strongly a small high-charge cation like $\ce{Al^{3+}}$ distorts neighbors).`,
      ],
    },
    {
      id: 'chem-9-6',
      chapterNumber: 9,
      sectionCode: '9.6',
      title: 'Periodic Chemical Trends: Metallic Character, Acid-Base Oxides, Diagonal Relationships, and Relativistic Effects',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-9-5'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Trace the metal-metalloid-nonmetal boundary, diagonal pairs, and Period 6 heavy-element anomalies.',
        },
        {
          pageId: 'slater-shielding',
          label: 'Slater’s Rules & $Z_{\\mathrm{eff}}$ Explorer',
          context: 'Link low ionization energy and screening trends directly to metallic and oxide reactivity.',
        },
      ],
      learningObjectives: [
        String.raw`Relate **metallic vs. nonmetallic character** quantitatively to atomic radius, $I_1$, and $\chi$, predicting periodic trends in alkali-metal reducing strength and halogen oxidizing strength.`,
        String.raw`Predict whether an elemental oxide or hydroxide is **basic**, **amphoteric**, or **acidic** across a period and across oxidation states of a single element using the **ionic potential** $\phi = \dfrac{z}{r}$.`,
        String.raw`Explain **diagonal relationships** ($\ce{Li \sim Mg}$, $\ce{Be \sim Al}$, $\ce{B \sim Si}$) via matching ionic potentials and electronegativities, alongside **Period 2 uniqueness** ($p\pi$-$p\pi$ multiple bonding and the $4$-orbital octet ceiling).`,
        String.raw`Quantify **relativistic $1s$/$6s$ orbital contraction** ($\gamma = \dfrac{1}{\sqrt{1 - (Z\alpha)^2}}$) to explain the **inert-pair effect** ($\ce{Tl^+}, \ce{Pb^{2+}}, \ce{Bi^{3+}}$), the golden color of $\ce{Au}$, and the liquid state of $\ce{Hg}$ at room temperature.`,
      ],
      overviewTex: String.raw`Atomic properties are not abstract numbers on a chart: they directly dictate macroscopic chemical reactivity. In this closing section, we unite radius, $Z_{\mathrm{eff}}$, ionization energy, and electronegativity to predict metallic reactivity, the acid-base spectrum of oxides, diagonal look-alikes across groups, and the striking relativistic chemistry of Period 6 heavy elements.`,
      lectureBlocks: [
        {
          id: 'chem-9-6-b1',
          heading: '1. Metallic Character, Reducing/Oxidizing Strength, and Oxide Acid-Base Trends',
          bodyTex: String.raw`**Metallic character** tracks the ease of losing valence electrons to form cations and delocalized metallic bands: it **increases down a group** (larger $r$, lower $I_1$) and **decreases left to right across a period** (higher $Z_{\mathrm{eff}}$, higher $I_1$ and $\chi$). Separating the metals on the left from the nonmetals on the upper right is the diagonal **metalloid (semiconductor)** staircase ($\ce{B}, \ce{Si}, \ce{Ge}, \ce{As}, \ce{Sb}, \ce{Te}$).
- **Group 1 alkali metals:** As $I_1$ falls down the column ($\ce{Li} \to \ce{Cs}$), reactions with water accelerate explosively from gentle fizzing ($\ce{Li}$) to detonation ($\ce{Cs}$): $2\ce{M(s)} + 2\ce{H2O(l)} \to 2\ce{M^+(aq)} + 2\ce{OH^-(aq)} + \ce{H2(g)}$.
- **Group 17 halogens:** Oxidizing power decreases down the column ($\ce{F2 > Cl2 > Br2 > I2}$), driven by fluorine's weak $\ce{F-F}$ bond and large $\ce{F^-}$ hydration energy alongside high $\chi$.

Even more systematic is the **acid-base character of oxides and hydroxides**, controlled by the cation's **ionic potential** (charge-to-radius ratio):
$$\phi = \dfrac{z}{r}$$
- **Low $\phi$ (large, low-charge metal cations like $\ce{Na^+}$, $\ce{Ca^{2+}}$):** Weakly polarizing $\ce{M-O}$ bonds cleave ionically in water to release $\ce{OH^-}$ (**basic oxides**):
$$\ce{Na2O(s) + H2O(l) -> 2 Na^+(aq) + 2 OH^-(aq)}$$
- **Intermediate $\phi$ (moderately polarizing ions like $\ce{Be^{2+}}$, $\ce{Al^{3+}}$, $\ce{Zn^{2+}}$, $\ce{Cr^{3+}}$):** **Amphoteric oxides** dissolve in *both* strong acids and strong bases:
$$\ce{Al2O3(s) + 6 H^+(aq) -> 2 Al^{3+}(aq) + 3 H2O(l)}, \qquad \ce{Al2O3(s) + 2 OH^-(aq) + 3 H2O(l) -> 2 [Al(OH)4]^-(aq)}$$
- **High $\phi$ (small, high-oxidation-state nonmetals or metals like $\ce{S(+6)}$, $\ce{Cl(+7)}$, $\ce{Cr(+6)}$, $\ce{Mn(+7)}$):** Intensely polarizing central atoms pull electron density out of $\ce{O-H}$ bonds, releasing $\ce{H^+}$ (**acidic oxides**):
$$\ce{SO3(g) + H2O(l) -> H2SO4(aq)}, \qquad \ce{Cl2O7(l) + H2O(l) -> 2 HClO4(aq)}$$

Notice how oxide acidity shifts systematically both **across Period 3** ($\ce{Na2O}$ basic $\to \ce{MgO}$ basic $\to \ce{Al2O3}$ amphoteric $\to \ce{SiO2}, \ce{P4O10}, \ce{SO3}, \ce{Cl2O7}$ increasingly acidic) and **with rising oxidation state on a single transition metal** ($\ce{CrO}$ basic $\to \ce{Cr2O3}$ amphoteric $\to \ce{CrO3}$ strongly acidic; $\ce{MnO}$ basic $\to \ce{MnO2}$ amphoteric $\to \ce{Mn2O7}$ strongly acidic).`,
        },
        {
          id: 'chem-9-6-b2',
          heading: '2. Diagonal Relationships and Period 2 Uniqueness',
          bodyTex: String.raw`Because moving **one step down** increases atomic/ionic radius and lowers $\chi$, while moving **one step right** decreases radius and raises $\chi$, the two opposing shifts nearly cancel along a **diagonal step** from Period 2 to Period 3. This creates three **diagonal relationships** of chemical look-alikes sharing comparable ionic potentials $\phi = \dfrac{z}{r}$ and electronegativities:

$$\begin{array}{lll}
\hline
\textbf{Diagonal Pair} & \textbf{Matched Properties} & \textbf{Shared Chemical Behavior} \\
\hline
\ce{Li} \sim \ce{Mg} & r(\ce{Li^+}) = 76\;\mathrm{pm} \approx r(\ce{Mg^{2+}}) = 72\;\mathrm{pm} & \text{Form normal oxides } (\ce{Li2O}, \ce{MgO}), \text{ nitrides } (\ce{Li3N}, \ce{Mg3N2}), \text{ insoluble } \ce{F^-} \text{ and } \ce{CO3^{2-}} \\
\ce{Be} \sim \ce{Al} & \phi(\ce{Be^{2+}}) \approx \phi(\ce{Al^{3+}});\;\chi = 1.57\text{ vs. }1.61 & \text{Amphoteric oxides and hydroxides, covalent bridged chlorides } (\ce{BeCl2}, \ce{Al2Cl6}) \\
\ce{B} \sim \ce{Si} & \chi = 2.04\text{ vs. }1.90 & \text{Semiconductors, acidic network oxides } (\ce{B2O3}, \ce{SiO2}), \text{ volatile covalent hydrides} \\
\hline
\end{array}$$

At the same time, **Period 2 head elements** ($\ce{Li}$ through $\ce{F}$) differ sharply from their heavier Period 3+ congeners (**first-row anomaly**) for three quantum reasons:
1. **Small atomic radius and strong $p\pi$-$p\pi$ overlap:** Compact $2p$ orbitals overlap side-on efficiently, making $\ce{N2}$ ($\ce{N#N}$), $\ce{O2}$ ($\ce{O=O}$), and $\ce{CO2}$ ($\ce{O=C=O}$) stable discrete multiple-bonded gases, whereas larger $3p$ orbitals have poor $\pi$ overlap, forcing $\ce{P4}$, $\ce{S8}$, and network $\ce{SiO2}$ into single-bonded structures.
2. **Strict valence-shell octet ceiling:** Period 2 atoms possess only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$), limiting maximum coordination number to $4$ ($\ce{CF4}, \ce{NF3}$), whereas larger Period 3+ atoms readily accommodate five or six ligands ($\ce{SF6}, \ce{PF5}, \ce{SiF6^{2-}}$).
3. **High lone-pair repulsion in short single bonds:** Short $\ce{F-F}$, $\ce{O-O}$, and $\ce{N-N}$ single bonds are abnormally weak compared to $\ce{Cl-Cl}$, $\ce{S-S}$, and $\ce{P-P}$ due to adjacent lone-pair repulsion.`,
        },
        {
          id: 'chem-9-6-b3',
          heading: '3. Relativistic Orbital Contraction and the Period 6 Inert-Pair Effect',
          bodyTex: String.raw`In Chapter 8 we found that a $1s$ electron orbits at Bohr speed $\dfrac{v_1}{c} = Z \alpha \approx \dfrac{Z}{137.036}$. For light elements ($Z \le 20$), relativistic effects are negligible ($< 1\%$). For heavy Period 6 elements like gold ($Z = 79$), mercury ($Z = 80$), and lead ($Z = 82$), however, $\dfrac{v_1}{c} \approx 0.58\text{ to }0.60$. Special relativity increases the effective electron mass by the **Lorentz factor** $\gamma$, contracting the $1s$ Bohr radius by $\dfrac{1}{\gamma}$:
$$\gamma = \dfrac{1}{\sqrt{1 - (Z\alpha)^2}}, \qquad r_{\mathrm{rel}} \approx \dfrac{r_{\mathrm{nonrel}}}{\gamma}$$
Because higher $ns$ orbitals ($2s, \dots, 6s$) must remain **orthogonal** to $1s$, they contract and drop sharply in energy too (**direct relativistic $s$ contraction**). In turn, the contracted $s$/$p$ inner shells screen the nucleus *more* effectively for outer $5d$ and $4f$ orbitals, causing $5d$ and $4f$ orbitals to **expand and rise in energy** (**indirect relativistic $d$/$f$ expansion**).

Three iconic Period 6 chemical phenomena emerge straight from this relativistic shift:
1. **The golden color of gold ($\ce{Au}$, $Z = 79$):** Relativistic contraction lowers $6s$ while indirect expansion raises $5d$, narrowing the $5d \to 6s$ band gap from the UV (as in colorless silver, $\ce{Ag}$) right down to $2.4\;\mathrm{eV}$ (blue visible light, $\sim 515\;\mathrm{nm}$). Absorbing blue light gives gold its characteristic yellow color.
2. **Why mercury ($\ce{Hg}$, $Z = 80$, $[\ce{Xe}]\,4f^{14} 5d^{10} 6s^2$) is a liquid at $25\;^\circ\mathrm{C}$:** Relativistic contraction binds mercury's filled $6s^2$ pair so tightly ($I_1 = 1007\;\mathrm{kJ\cdot mol^{-1}}$, rivaling noble gases) that $\ce{Hg}$ atoms do not readily share $6s$ electrons in metallic bonds, dropping its melting point to $-38.8\;^\circ\mathrm{C}$.
3. **The inert-pair effect ($\ce{Tl^+}$, $\ce{Pb^{2+}}$, $\ce{Bi^{3+}}$):** Down Groups $13$ to $15$, relativistic stabilization of $6s^2$ combined with declining $\ce{M-X}$ covalent bond energies makes the lower oxidation state ($G - 2$) progressively more stable than the group-maximum state ($G$). Thus $\ce{TlCl}$ is far more stable than $\ce{TlCl3}$, $\ce{Pb^{2+}}$ dominates over strongly oxidizing $\ce{Pb^{4+}}$ (powering the lead-acid battery), and $\ce{Bi^{3+}}$ dominates over $\ce{Bi^{5+}}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-9-6-ex1',
          number: '9.6.1',
          title: 'Using Ionic Potential $\\phi = \\dfrac{z}{r}$ to Predict Oxide Acidity and Diagonal Match',
          promptTex: String.raw`Using six-coordinate Shannon ionic radii $r(\ce{Na^+}) = 102\;\mathrm{pm}$, $r(\ce{Li^+}) = 76\;\mathrm{pm}$, $r(\ce{Mg^{2+}}) = 72\;\mathrm{pm}$, $r(\ce{Be^{2+}}) = 45\;\mathrm{pm}$, $r(\ce{Al^{3+}}) = 53.5\;\mathrm{pm}$, $r(\ce{Cr^{2+}}) = 80\;\mathrm{pm}$, $r(\ce{Cr^{3+}}) = 61.5\;\mathrm{pm}$, and $r(\ce{Cr^{6+}}) = 44\;\mathrm{pm}$, compute the ionic potential $\phi = \dfrac{z}{r}$ (in $\mathrm{nm^{-1}}$) and $\sqrt{\phi}$ for each ion. Use the empirical acid-base boundary ($\sqrt{\phi} < 5$: basic; $5 \lesssim \sqrt{\phi} \lesssim 9.5$: amphoteric; $\sqrt{\phi} > 9.5$: acidic) to classify $\ce{Na2O}$, $\ce{BeO}$, $\ce{Al2O3}$, $\ce{CrO}$, $\ce{Cr2O3}$, and $\ce{CrO3}$.`,
          stepsNote: String.raw`Convert radii from $\mathrm{pm}$ to $\mathrm{nm}$ by dividing by $1000$ before evaluating $\phi = \dfrac{z}{r}$.`,
          solutionTex: String.raw`Evaluating $\phi = \dfrac{z}{r\;(\mathrm{nm})}$ and $\sqrt{\phi}$:
- **$\ce{Na^+}$:** $\phi = \dfrac{1}{0.102} = 9.8\;\mathrm{nm^{-1}}$, $\sqrt{\phi} = 3.13 \implies \ce{Na2O}$ is **strongly basic**.
- **$\ce{Li^+}$ vs. $\ce{Mg^{2+}}$:** $\phi(\ce{Li^+}) = 13.2\;\mathrm{nm^{-1}}$ ($\sqrt{\phi} = 3.63$) and $\phi(\ce{Mg^{2+}}) = 27.8\;\mathrm{nm^{-1}}$ ($\sqrt{\phi} = 5.27$, weakly basic); both have nearly identical radii ($76$ vs. $72\;\mathrm{pm}$).
- **$\ce{Be^{2+}}$ vs. $\ce{Al^{3+}}$ (Diagonal Pair):**
$$\phi(\ce{Be^{2+}}) = \dfrac{2}{0.045} = 44.4\;\mathrm{nm^{-1}}\;(\sqrt{\phi} = 6.67), \qquad \phi(\ce{Al^{3+}}) = \dfrac{3}{0.0535} = 56.1\;\mathrm{nm^{-1}}\;(\sqrt{\phi} = 7.49)$$
Both land squarely in the **amphoteric** window, explaining why both $\ce{BeO}$ and $\ce{Al2O3}$ dissolve in acid and base.
- **Chromium oxidation ladder:**
  - $\ce{Cr^{2+}}$: $\phi = \dfrac{2}{0.080} = 25.0\;\mathrm{nm^{-1}}$ ($\sqrt{\phi} = 5.00$) $\implies \ce{CrO}$ is **basic**.
  - $\ce{Cr^{3+}}$: $\phi = \dfrac{3}{0.0615} = 48.8\;\mathrm{nm^{-1}}$ ($\sqrt{\phi} = 6.98$) $\implies \ce{Cr2O3}$ is **amphoteric**.
  - $\ce{Cr^{6+}}$: $\phi = \dfrac{6}{0.044} = 136.4\;\mathrm{nm^{-1}}$ ($\sqrt{\phi} = 11.68$) $\implies \ce{CrO3}$ is **strongly acidic** (forming chromic acid $\ce{H2CrO4}$ in water).`,
        },
        {
          id: 'chem-9-6-ex2',
          number: '9.6.2',
          title: 'Quantifying Relativistic $1s$ Contraction in Silver ($Z = 47$) vs. Gold ($Z = 79$) and Lead ($Z = 82$)',
          promptTex: String.raw`Using $\alpha = \dfrac{1}{137.036}$, compute the Bohr $1s$ speed fraction $\beta = \dfrac{v_1}{c} = Z\alpha$, the relativistic Lorentz mass factor $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$, and the percentage radial contraction $100\left(1 - \dfrac{1}{\gamma}\right)$ for (a) silver ($\ce{Ag}$, $Z = 47$), (b) gold ($\ce{Au}$, $Z = 79$), and (c) lead ($\ce{Pb}$, $Z = 82$). Explain why relativistic color and inert-pair chemistry increase sharply in Period 6 compared to Period 5.`,
          stepsNote: String.raw`Evaluate $\beta = \dfrac{Z}{137.036}$ first, then $\gamma = \dfrac{1}{\sqrt{1 - \beta^2}}$.`,
          solutionTex: String.raw`**(a) Silver ($\ce{Ag}$, $Z = 47$):**
$$\beta = \dfrac{47}{137.036} = 0.343, \qquad \gamma = \dfrac{1}{\sqrt{1 - 0.343^2}} = 1.0646 \implies \dfrac{1}{\gamma} = 0.9393\;(6.1\%\text{ contraction})$$

**(b) Gold ($\ce{Au}$, $Z = 79$):**
$$\beta = \dfrac{79}{137.036} = 0.576, \qquad \gamma = \dfrac{1}{\sqrt{1 - 0.576^2}} = 1.2238 \implies \dfrac{1}{\gamma} = 0.8171\;(18.3\%\text{ contraction})$$

**(c) Lead ($\ce{Pb}$, $Z = 82$):**
$$\beta = \dfrac{82}{137.036} = 0.598, \qquad \gamma = \dfrac{1}{\sqrt{1 - 0.598^2}} = 1.2481 \implies \dfrac{1}{\gamma} = 0.8012\;(19.9\%\text{ contraction})$$

Because relativistic contraction scales nonlinearly with $(Z\alpha)^2$, jumping from Period 5 ($\ce{Ag}$, $6.1\%$) to Period 6 ($\ce{Au}$, $18.3\%$; $\ce{Pb}$, $19.9\%$) **triples** the relativistic contraction. That surge narrows gold's $5d \to 6s$ gap into the visible blue region and deeply stabilizes lead's $6s^2$ inert pair.`,
        },
        {
          id: 'chem-9-6-ex3',
          number: '9.6.3',
          title: 'Balanced Acid-Base Reactions Across Period 3 Oxides',
          promptTex: String.raw`Classify $\ce{MgO}$, $\ce{Al2O3}$, and $\ce{P4O10}$ as basic, amphoteric, or acidic, and write balanced net ionic or molecular equations for (a) $\ce{MgO(s)}$ dissolving in aqueous $\ce{HCl}$, (b) $\ce{Al2O3(s)}$ dissolving in aqueous $\ce{NaOH}$, and (c) $\ce{P4O10(s)}$ reacting with excess liquid water.`,
          stepsNote: String.raw`Match each oxide's position across Period 3 to its ionic vs. covalent bonding character, and conserve both atoms and charge.`,
          solutionTex: String.raw`**Classification:** $\ce{MgO}$ is **basic** (ionic metal oxide), $\ce{Al2O3}$ is **amphoteric**, and $\ce{P4O10}$ is **acidic** (covalent nonmetal oxide).

**(a) Basic dissolution of $\ce{MgO}$ in acid:**
$$\ce{MgO(s) + 2 H^+(aq) -> Mg^{2+}(aq) + H2O(l)}$$

**(b) Amphoteric dissolution of $\ce{Al2O3}$ in strong base:**
$$\ce{Al2O3(s) + 2 OH^-(aq) + 3 H2O(l) -> 2 [Al(OH)4]^-(aq)}$$

**(c) Acidic hydrolysis of $\ce{P4O10}$ (phosphoric acid anhydride):**
$$\ce{P4O10(s) + 6 H2O(l) -> 4 H3PO4(aq)}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-9-6-pp1',
          number: '9.6.1',
          title: 'Ranking Oxide Basicity Across Period 3 and Transition-Metal Oxidation States',
          difficulty: 'Foundational',
          promptTex: String.raw`Rank each series in order of **increasing acidity** (decreasing basicity): (a) $\ce{K2O}$, $\ce{MgO}$, $\ce{Al2O3}$, $\ce{SO2}$, $\ce{Cl2O7}$, and (b) $\ce{MnO}$, $\ce{MnO2}$, $\ce{Mn2O7}$.`,
          hintTex: String.raw`Acidity rises with increasing nonmetallic character (left to right across a period) and with increasing cation oxidation state (higher $\phi = \dfrac{z}{r}$).`,
          solutionTex: String.raw`**(a)** $\ce{K2O} < \ce{MgO} < \ce{Al2O3}\;(\text{amphoteric}) < \ce{SO2} < \ce{Cl2O7}$.
**(b)** As manganese oxidation state rises from $+2 \to +4 \to +7$, $\phi = \dfrac{z}{r}$ increases steeply:
$$\ce{MnO}\;(\text{basic}) < \ce{MnO2}\;(\text{amphoteric}) < \ce{Mn2O7}\;(\text{strongly acidic, anhydride of }\ce{HMnO4})$$`,
        },
        {
          id: 'chem-9-6-pp2',
          number: '9.6.2',
          title: 'Predicting Period 2 vs. Period 3 Structure and Diagonal Chemistry',
          difficulty: 'Standard',
          promptTex: String.raw`Explain concisely why (a) $\ce{CO2}$ is a volatile gas at room temperature while $\ce{SiO2}$ is a quartz-like solid melting above $1700\;^\circ\mathrm{C}$, (b) $\ce{NCl5}$ does not exist whereas $\ce{PCl5}$ is a well-known crystalline compound, and (c) $\ce{Li2CO3}$ decomposes readily upon heating to $\ce{Li2O + CO2}$ just like $\ce{MgCO3}$, whereas $\ce{Na2CO3}$ is thermally stable.`,
          hintTex: String.raw`Invoke $2p\pi$-$2p\pi$ vs. $3p\pi$-$2p\pi$ overlap for (a), valence orbital count and steric size for (b), and the $\ce{Li}$ and $\ce{Mg}$ diagonal high charge density for (c).`,
          solutionTex: String.raw`**(a)** Carbon forms strong $2p\pi$-$2p\pi$ double bonds with oxygen ($\ce{O=C=O}$), yielding discrete nonpolar molecules; silicon's larger $3p$ orbitals overlap poorly in $\pi$ bonds with oxygen, making four single $\ce{Si-O}$ bonds in an infinite 3D covalent network far more stable.
**(b)** Nitrogen ($n = 2$) has only four valence orbitals ($2s, 2p^3$) and too small a radius to fit five bulky $\ce{Cl}$ ligands, whereas larger phosphorus readily forms hypercoordinate $\ce{PCl5}$ (via $3$-center $4$-electron bonding).
**(c)** Small, strongly polarizing $\ce{Li^+}$ (matching diagonal $\ce{Mg^{2+}}$) distorts the large $\ce{CO3^{2-}}$ anion and forms a high-lattice-energy $\ce{Li2O}$ solid, driving thermal decarboxylation, whereas larger $\ce{Na^+}$ stabilizes $\ce{Na2CO3}$.`,
        },
        {
          id: 'chem-9-6-pp3',
          number: '9.6.3',
          title: 'Inert-Pair Redox Stability: $\\ce{PbO2}$ vs. $\\ce{SnO2}$',
          difficulty: 'Standard',
          promptTex: String.raw`In Group 14, $\ce{Sn^{2+}}$ acts as a strong **reducing agent** (readily oxidized to $\ce{Sn^{4+}}$), whereas $\ce{PbO2}$ ($\ce{Pb^{4+}}$) acts as a powerful **oxidizing agent** (readily reduced to $\ce{Pb^{2+}}$). Explain this complete reversal of preferred oxidation state between Period 5 ($\ce{Sn}$) and Period 6 ($\ce{Pb}$).`,
          hintTex: String.raw`Connect relativistic $6s^2$ stabilization and declining bond enthalpy down Group 14 to the inert-pair effect.`,
          solutionTex: String.raw`In tin (Period 5), the $5s^2$ electrons remain accessible enough that forming four strong bonds in $\ce{Sn(+4)}$ outweighs the $5s$ promotion energy, making $+4$ the favored state ($\ce{Sn^{2+}}$ is a reductant). In lead (Period 6, $Z = 82$), strong relativistic contraction ($\sim 20\%$) pulls the $6s^2$ pair tightly inward while larger $\ce{Pb-O}$ / $\ce{Pb-X}$ bonds grow weaker; hence $\ce{Pb(+4)}$ is thermodynamically unstable relative to $\ce{Pb(+2)}$, making $\ce{PbO2}$ a potent oxidant that reduces readily to $\ce{Pb^{2+}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Cation Ionic Potential (Oxide Acid-Base Predictor)',
          formulaTex: String.raw`\phi = \dfrac{z}{r}`,
          conditionNote: String.raw`Low $\phi$: basic oxide; intermediate $\phi$: amphoteric; high $\phi$: acidic oxide.`,
        },
        {
          name: 'Relativistic Lorentz Contraction Factor',
          formulaTex: String.raw`\gamma = \dfrac{1}{\sqrt{1 - (Z\alpha)^2}}, \qquad r_{\mathrm{rel}} \approx \dfrac{r_{\mathrm{nonrel}}}{\gamma}`,
          conditionNote: String.raw`$\alpha \approx \dfrac{1}{137.036}$; reaches $\sim 18\text{ to }20\%$ contraction in $\ce{Au}$, $\ce{Hg}$, and $\ce{Pb}$.`,
        },
        {
          name: 'Diagonal Relationship Principle',
          formulaTex: String.raw`\phi(\ce{Li^+}) \sim \phi(\ce{Mg^{2+}}), \qquad \phi(\ce{Be^{2+}}) \sim \phi(\ce{Al^{3+}}), \qquad \chi(\ce{B}) \sim \chi(\ce{Si})`,
          conditionNote: String.raw`Down-group expansion cancels left-to-right contraction across a diagonal step.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating metal oxides as universally basic without remembering that high-oxidation-state metal oxides like $\ce{CrO3}$ and $\ce{Mn2O7}$ are strongly **acidic**, while $\ce{Al2O3}$, $\ce{BeO}$, and $\ce{ZnO}$ are **amphoteric**.`,
        String.raw`Explaining the inert-pair effect by claiming $6s^2$ electrons cannot form bonds; $\ce{PbCl4}$ and $\ce{PbO2}$ do exist, but the relativistic $6s^2$ energy drop plus weaker Period 6 bonds make the $(G - 2)$ state thermodynamically favored.`,
        String.raw`Attributing Period 2/3 hypervalence ($\ce{SF6}$ vs. nonexistent $\ce{OF6}$) solely to "empty $3d$ orbitals" instead of the larger central radius (reduced steric crowding) and multi-center $3\text{c-}4\text{e}$ bonding.`,
        String.raw`Confusing metallic reducing strength down Group 1 ($\ce{Cs > K > Na > Li}$ kinetically with water) with halogen oxidizing strength down Group 17 (which goes in the **opposite** direction: $\ce{F2 > Cl2 > Br2 > I2}$).`,
      ],
    },
  ],
};

export default chapter;
