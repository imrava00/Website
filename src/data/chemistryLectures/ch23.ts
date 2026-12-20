import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 23,
  title: 'The Transition Elements',
  subtitle: 'd-block electron configurations, lanthanide contraction, and spin-only magnetism; Ellingham diagrams and transition-metal metallurgy; Frost/Latimer redox chemistry of first-row metals; heavy 4d/5d metals, quadruple bonds, and f-block lanthanides/actinides; organometallic 18-electron and Dewar-Chatt-Duncanson bonding; and homogeneous/heterogeneous catalysis.',
  sections: [
    {
      id: 'chem-23-1',
      chapterNumber: 23,
      sectionCode: '23.1',
      title: String.raw`Periodic Properties of the $d$-Block: Electron Configurations, Lanthanide Contraction, and Magnetism`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-9-1', 'chem-9-3', 'chem-9-4'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: String.raw`Inspect $3d$, $4d$, and $5d$ electron configurations, atomic radii, densities, and maximum oxidation states.`,
        },
      ],
      learningObjectives: [
        String.raw`Write neutral and cationic **$d$-block electron configurations** accurately, removing $ns$ electrons before $(n-1)d$ electrons ($\ce{Fe^{2+}} = [\mathrm{Ar}]3d^6$) and explaining the $\ce{Cr}/\ce{Cu}$ ground-state anomalies.`,
        String.raw`Explain the **lanthanide contraction** and its consequences for $4d/5d$ twin pairs ($\ce{Zr/Hf}$, $\ce{Nb/Ta}$, $\ce{Mo/W}$), extreme $5d$ densities, and relativistic effects in gold and mercury.`,
        String.raw`Rationalize oxidation-state maxima across $3d$ vs. $4d/5d$ rows and calculate **spin-only magnetic moments** ($\mu_{\mathrm{so}} = \sqrt{n(n+2)}\;\mu_B$) to diagnose unpaired $d$-electron counts.`,
      ],
      overviewTex: String.raw`Occupying Groups $3$ through $12$, the **$d$-block transition elements** derive their signature properties (variable oxidation states, colored complexes, magnetic moments, and catalytic activity) from closely spaced $(n-1)d$ and $ns$ subshells. Inserting $14$ poorly shielding $4f$ electrons immediately before the $5d$ series triggers the **lanthanide contraction**, collapsing $5d$ atomic radii onto their $4d$ congeners while doubling densities and amplifying relativistic effects across heavy metals.`,
      lectureBlocks: [
        {
          id: 'chem-23-1-b1',
          heading: String.raw`1. Neutral vs. Cationic $d$-Block Configurations and Metallic Cohesive Strength`,
          bodyTex: String.raw`Across the first transition series ($\ce{Sc}$ to $\ce{Zn}$), neutral atoms fill $4s$ alongside $3d$, with two classic exchange-stabilized anomalies: **$\ce{Cr}$** ($[\mathrm{Ar}]3d^5 4s^1$, half-filled $3d$) and **$\ce{Cu}$** ($[\mathrm{Ar}]3d^{10} 4s^1$, filled $3d$). However, once a transition metal is **ionized to any cation**, increased effective nuclear charge ($Z_{\mathrm{eff}}$) pulls the more compact $(n-1)d$ orbitals sharply below the diffuse $ns$ orbital, so **$ns$ electrons *always* ionize first**:
$$\ce{V}\;([\mathrm{Ar}]3d^3 4s^2) \xrightarrow{-2\;e^-} \ce{V^{2+}}\;([\mathrm{Ar}]3d^3), \qquad \ce{Fe}\;([\mathrm{Ar}]3d^6 4s^2) \xrightarrow{-2\;e^-} \ce{Fe^{2+}}\;([\mathrm{Ar}]3d^6) \xrightarrow{-e^-} \ce{Fe^{3+}}\;([\mathrm{Ar}]3d^5)$$
Because unpaired $(n-1)d$ electrons participate in strong directional covalent-metallic bonding alongside $ns$ electrons, transition-metal melting points and atomization enthalpies peak near **Group 6** (where five unpaired $d$ electrons maximize bonding: tungsten $\ce{W}$, $\mathrm{mp} = 3422^\circ\mathrm{C}$), then fall toward Group 12 ($\ce{Zn}$, $\ce{Cd}$, liquid $\ce{Hg}$) where closed $d^{10}$ shells no longer contribute to metallic bonding. By IUPAC definition, a true **transition element** possesses an incomplete $d$ subshell as either the neutral atom or a stable cation; thus $\ce{Zn, Cd, Hg}$ (always $d^{10}$) are $d$-block post-transition metals rather than true transition elements.`,
        },
        {
          id: 'chem-23-1-b2',
          heading: String.raw`2. The Lanthanide Contraction and Heavy-Metal Relativistic Effects`,
          bodyTex: String.raw`Moving from the $3d$ row to the $4d$ row expands metallic radii cleanly as expected ($\ce{Ti}\;147\;\mathrm{pm} \to \ce{Zr}\;160\;\mathrm{pm}$). Between $\ce{La}$ ($Z = 57$) and $\ce{Hf}$ ($Z = 72$), however, $14$ protons enter the nucleus while $14$ electrons populate diffuse **$4f$ orbitals** whose radial shielding of outer $5d/6s$ electrons is extremely poor (order of shielding efficiency: $s > p > d > f$). The resulting surge in $Z_{\mathrm{eff}}$ shrinks atomic radii monotonically across the lanthanides (**lanthanide contraction**), almost exactly canceling the $4d \to 5d$ quantum-shell expansion:
$$\begin{array}{lllll}
\hline
\textbf{Group} & 3d\text{ Metal (Radius)} & 4d\text{ Metal (Radius)} & 5d\text{ Metal (Radius)} & \textbf{Density Jump }(4d \to 5d) \\
\hline
\text{Group 4} & \ce{Ti}\;(147\;\mathrm{pm}) & \ce{Zr}\;(160\;\mathrm{pm}) & \ce{Hf}\;(159\;\mathrm{pm}) & 6.52 \to 13.31\;\mathrm{g\cdot cm^{-3}} \\
\text{Group 5} & \ce{V}\;(134\;\mathrm{pm}) & \ce{Nb}\;(146\;\mathrm{pm}) & \ce{Ta}\;(146\;\mathrm{pm}) & 8.57 \to 16.65\;\mathrm{g\cdot cm^{-3}} \\
\text{Group 6} & \ce{Cr}\;(128\;\mathrm{pm}) & \ce{Mo}\;(139\;\mathrm{pm}) & \ce{W}\;(139\;\mathrm{pm}) & 10.28 \to 19.25\;\mathrm{g\cdot cm^{-3}} \\
\hline
\end{array}$$
Three major chemical consequences follow:
- **Chemical Twins ($\ce{Zr/Hf}$, $\ce{Nb/Ta}$):** Virtually identical radii and charge densities make $\ce{Zr}$ and $\ce{Hf}$ coexist in the same ores and extraordinarily hard to separate (requiring multi-stage solvent extraction for nuclear-grade $\ce{Zr}$).
- **Extreme $5d$ Densities:** Packing nearly double the atomic mass into the same atomic volume makes **osmium ($\ce{Os}$, $22.59\;\mathrm{g\cdot cm^{-3}}$)** and **iridium ($\ce{Ir}$, $22.56\;\mathrm{g\cdot cm^{-3}}$)** the densest known elements.
- **Relativistic Effects in $\ce{Au}$ and $\ce{Hg}$:** Near $Z = 79\text{ to }80$, inner $1s$ electrons travel at $\approx 58\%$ of the speed of light, causing relativistic mass increase that contracts $6s$ orbitals while indirectly expanding and raising $5d$ orbitals. In **gold ($\ce{Au}$)**, narrowing the $5d \to 6s$ band gap to $2.4\;\mathrm{eV}$ shifts optical absorption from UV into the blue visible region, giving gold its iconic yellow color (unlike silvery $\ce{Ag}$). In **mercury ($\ce{Hg}$, $5d^{10} 6s^2$)**, relativistic stabilization binds the $6s^2$ pair so tightly that $\ce{Hg-Hg}$ metallic bonds weaken dramatically, making mercury the only metal liquid at room temperature ($\mathrm{mp} = -38.8^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-23-1-b3',
          heading: String.raw`3. Oxidation-State Maxima and Spin-Only Magnetic Moments`,
          bodyTex: String.raw`**Oxidation-State Trends ($3d$ vs. $4d/5d$):** Across the early $3d$ metals, maximum oxidation state equals the group number as all $4s$ and unpaired $3d$ electrons engage in bonding: $\ce{Sc(+3)}$, $\ce{Ti(+4)}$, $\ce{V(+5)}$, $\ce{Cr(+6)}$, peaking at **Group 7 ($\ce{MnO4-}$, $+7$)**. Beyond manganese, growing $Z_{\mathrm{eff}}$ pulls $3d$ orbitals coreward so tightly that higher states collapse ($\ce{Fe(+6)}$ rare in $\ce{FeO4^{2-}}$, $\ce{Co(+3)}$, $\ce{Ni(+2)}$, $\ce{Cu(+2)}$, $\ce{Zn(+2)}$). By contrast, larger $4d/5d$ orbitals overlap much more effectively with $\ce{O}$ and $\ce{F}$, **stabilizing high oxidation states** down every group: whereas $\ce{MnO4-}$ ($+7$) and $\ce{Cr2O7^{2-}}$ ($+6$) are fierce oxidants, $\ce{ReO4-}$ ($+7$), $\ce{MoO4^{2-}}$ ($+6$), and $\ce{WO4^{2-}}$ ($+6$) are mild, and Group 8 reaches $+8$ cleanly in volatile tetrahedral $\ce{RuO4}$ and $\ce{OsO4}$.

**Magnetic Moments of Transition-Metal Ions:** Magnetic susceptibility measurements directly count unpaired electrons $n$ (total spin $S = \dfrac{n}{2}$). For first-row ($3d$) ions where ligand fields quench orbital angular momentum ($L \approx 0$), the effective magnetic moment $\mu_{\mathrm{eff}}$ follows the **spin-only formula**:
$$\mu_{\mathrm{so}} = g_e \sqrt{S(S + 1)}\;\mu_B = \sqrt{n(n + 2)}\;\mu_B$$
where $g_e \approx 2.0023$ is the free-electron $g$-factor, $S = \dfrac{n}{2}$ is the total spin quantum number, $n$ is the number of unpaired electrons, and $\mu_B = \dfrac{e\hbar}{2 m_e} = 9.274 \times 10^{-24}\;\mathrm{J\cdot T^{-1}}$ is the **Bohr magneton** (with $e$ the elementary charge, $\hbar$ the reduced Planck constant, and $m_e$ the electron mass). In bulk metallic solids ($\ce{Fe, Co, Ni}$), quantum exchange aligns neighboring spins spontaneously below the **Curie temperature ($T_C$)** ($1043\;\mathrm{K}$ for $\ce{Fe}$) to produce **ferromagnetism**, whereas antiparallel alignment below the Néel temperature ($T_N$) produces **antiferromagnetism** (e.g., $\ce{MnO}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-1-ex1',
          number: '23.1.1',
          title: String.raw`$3d$ Cation Configurations, Spin-Only Moments, and $\ce{Zr/Hf}$ Density Ratio`,
          promptTex: String.raw`(a) Write ground-state electron configurations and spin-only magnetic moments $\mu_{\mathrm{so}}$ for free gaseous $\ce{Ti^{3+}}$, $\ce{Cr^{3+}}$, $\ce{Mn^{2+}}$, and $\ce{Zn^{2+}}$. (b) Given nearly equal metallic radii ($r_{\ce{Zr}} = 160\;\mathrm{pm}$, $r_{\ce{Hf}} = 159\;\mathrm{pm}$) and identical hexagonal close-packed structures, predict the density ratio $\dfrac{\rho_{\ce{Hf}}}{\rho_{\ce{Zr}}}$ from their molar masses ($M_{\ce{Zr}} = 91.22\;\mathrm{g\cdot mol^{-1}}$, $M_{\ce{Hf}} = 178.49\;\mathrm{g\cdot mol^{-1}}$) and compare with the experimental ratio $\dfrac{13.31}{6.52} = 2.04$.`,
          stepsNote: String.raw`Remove $4s$ electrons before $3d$; for density ratio under identical packing, $\dfrac{\rho_{\ce{Hf}}}{\rho_{\ce{Zr}}} = \left(\dfrac{M_{\ce{Hf}}}{M_{\ce{Zr}}}\right)\left(\dfrac{r_{\ce{Zr}}}{r_{\ce{Hf}}}\right)^3$.`,
          solutionTex: String.raw`(a) Ionizing $4s$ first and applying Hund's rule across the five $3d$ orbitals:
- **$\ce{Ti^{3+}}$ ($Z = 22$, $19\;e^-$):** $[\mathrm{Ar}]3d^1 \implies n = 1 \implies \mu_{\mathrm{so}} = \sqrt{1(3)} = 1.73\;\mu_B$.
- **$\ce{Cr^{3+}}$ ($Z = 24$, $21\;e^-$):** $[\mathrm{Ar}]3d^3 \implies n = 3 \implies \mu_{\mathrm{so}} = \sqrt{3(5)} = 3.87\;\mu_B$.
- **$\ce{Mn^{2+}}$ ($Z = 25$, $23\;e^-$):** $[\mathrm{Ar}]3d^5 \implies n = 5 \implies \mu_{\mathrm{so}} = \sqrt{5(7)} = 5.92\;\mu_B$.
- **$\ce{Zn^{2+}}$ ($Z = 30$, $28\;e^-$):** $[\mathrm{Ar}]3d^{10} \implies n = 0 \implies \mu_{\mathrm{so}} = 0$ (diamagnetic).

(b) Predicting the density ratio from identical crystal packing:
$$\dfrac{\rho_{\ce{Hf}}}{\rho_{\ce{Zr}}} = \left(\dfrac{M_{\ce{Hf}}}{M_{\ce{Zr}}}\right)\left(\dfrac{r_{\ce{Zr}}}{r_{\ce{Hf}}}\right)^3 = \left(\dfrac{178.49}{91.22}\right)\left(\dfrac{160}{159}\right)^3 = (1.957)(1.019) = 1.99$$
This matches the experimental density ratio ($2.04$) within $2.5\%$, confirming quantitatively that the lanthanide contraction doubles $5d$ densities by holding atomic volume constant while nearly doubling nuclear mass.`,
        },
        {
          id: 'chem-23-1-ex2',
          number: '23.1.2',
          title: String.raw`Diagnosing Unpaired Electrons and Oxidation State from $\mu_{\mathrm{eff}}$`,
          promptTex: String.raw`An aqueous pale-green iron salt exhibits an experimental room-temperature effective magnetic moment of $\mu_{\mathrm{eff}} = 5.10\;\mu_B$, whereas a pale-violet hydrated iron salt exhibits $\mu_{\mathrm{eff}} = 5.90\;\mu_B$. Determine the number of unpaired electrons $n$ and identify whether each complex contains high-spin $\ce{Fe^{2+}}$ or high-spin $\ce{Fe^{3+}}$.`,
          stepsNote: String.raw`Solve $\sqrt{n(n + 2)} \approx \mu_{\mathrm{eff}}$ for integer $n$ (remembering small positive orbital contributions can raise $\mu_{\mathrm{eff}}$ slightly above $\mu_{\mathrm{so}}$ for non-$d^5$ ions).`,
          solutionTex: String.raw`Comparing integer values of $n$ in $\mu_{\mathrm{so}} = \sqrt{n(n + 2)}\;\mu_B$:
- $n = 4 \implies \mu_{\mathrm{so}} = \sqrt{4(6)} = 4.90\;\mu_B$.
- $n = 5 \implies \mu_{\mathrm{so}} = \sqrt{5(7)} = 5.92\;\mu_B$.

1. **Pale-green salt ($\mu_{\mathrm{eff}} = 5.10\;\mu_B$):** Matches $n = 4$ (with a modest $+0.20\;\mu_B$ orbital contribution typical of $t_{2g}^4 e_g^2$ ions) $\implies$ **high-spin $\ce{Fe^{2+}}$** ($[\mathrm{Ar}]3d^6$, as in $\ce{[Fe(H2O)6]^{2+}}$).
2. **Pale-violet salt ($\mu_{\mathrm{eff}} = 5.90\;\mu_B$):** Matches $n = 5$ almost identically (spherically symmetric half-filled $3d^5$ has zero orbital angular momentum, $L = 0$) $\implies$ **high-spin $\ce{Fe^{3+}}$** ($[\mathrm{Ar}]3d^5$, as in $\ce{[Fe(H2O)6]^{3+}}$).`,
        },
        {
          id: 'chem-23-1-ex3',
          number: '23.1.3',
          title: String.raw`Contrasting $\ce{MnO4-}$ vs. $\ce{ReO4-}$ and $\ce{FeO4^{2-}}$ vs. $\ce{OsO4}$`,
          promptTex: String.raw`Explain on electronic and periodic grounds why (a) $\ce{MnO4-}$ ($E^\circ = +1.51\;\mathrm{V}$) is a ferocious oxidant whereas perrhenate $\ce{ReO4-}$ is a mild, bench-stable anion, and (b) iron stops practically at $+3$ (with $+6$ $\ce{FeO4^{2-}}$ decomposing water) whereas osmium forms stable volatile $+8$ $\ce{OsO4}$.`,
          stepsNote: String.raw`Compare radial extent, ionization energies of $3d$ vs. $5d$ valence electrons, and $\ce{M-O}$ bond enthalpies.`,
          solutionTex: String.raw`(a) **$\ce{MnO4-}$ vs. $\ce{ReO4-}$ (Group 7):** Compact $3d$ orbitals on $\ce{Mn}$ hold electrons tightly (high cumulative ionization energy to reach $+7$) and overlap less effectively with $\ce{O}\;2p$ orbitals, leaving $\ce{Mn(+7)}$ thermodynamically eager to gain electrons and drop to $\ce{Mn^{2+}}$ ($3d^5$). Larger, more diffuse $5d$ orbitals on $\ce{Re}$ have lower higher-order ionization energies and form much stronger covalent $\sigma + \pi$ bonds with oxygen, stabilizing $\ce{Re(+7)}$ cleanly.
(b) **$\ce{Fe}$ vs. $\ce{Os}$ (Group 8):** The same $3d \to 5d$ radial expansion lets osmium engage all eight $5d^6 6s^2$ valence electrons in strong $\ce{Os=O}$ bonds inside tetrahedral $\ce{OsO4}$ (a key reagent for alkene *syn*-dihydroxylation), whereas compact $3d$ iron cannot pay the steep ionization cost beyond $+3$ without becoming strongly oxidizing ($\ce{FeO4^{2-}}$ oxidizes water rapidly to $\ce{O2}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-1-pp1',
          number: '23.1.1',
          title: String.raw`Cation Configurations and Magnetic Moments Across the $3d$ Row`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the ground-state electron configuration and spin-only magnetic moment $\mu_{\mathrm{so}}$ of (a) $\ce{V^{3+}}$, (b) $\ce{Co^{2+}}$ (high-spin), (c) $\ce{Ni^{2+}}$, and (d) $\ce{Cu+}$.`,
          hintTex: String.raw`Always empty $4s$ first, then assign $3d$ electrons via Hund's rule.`,
          solutionTex: String.raw`- (a) $\ce{V^{3+}}$ ($[\mathrm{Ar}]3d^2$): $n = 2 \implies \mu_{\mathrm{so}} = \sqrt{2(4)} = 2.83\;\mu_B$.
- (b) $\ce{Co^{2+}}$ ($[\mathrm{Ar}]3d^7$): $n = 3 \implies \mu_{\mathrm{so}} = \sqrt{3(5)} = 3.87\;\mu_B$.
- (c) $\ce{Ni^{2+}}$ ($[\mathrm{Ar}]3d^8$): $n = 2 \implies \mu_{\mathrm{so}} = \sqrt{2(4)} = 2.83\;\mu_B$.
- (d) $\ce{Cu+}$ ($[\mathrm{Ar}]3d^{10}$): $n = 0 \implies \mu_{\mathrm{so}} = 0$ (diamagnetic).`,
        },
        {
          id: 'chem-23-1-pp2',
          number: '23.1.2',
          title: String.raw`Identifying an Unknown $3d$ Cation from $\mu_{\mathrm{eff}}$ and Charge`,
          difficulty: 'Standard',
          promptTex: String.raw`A hydrated trivalent first-row transition-metal ion $\ce{[M(H2O)6]^{3+}}$ has a measured spin-only magnetic moment of $3.87\;\mu_B$. Determine $n$ and identify the two possible $3d$ metals $\ce{M}$ (assuming high-spin aqua complexes).`,
          hintTex: String.raw`Solve $n(n + 2) = (3.87)^2 \approx 15$ and find which $d^k$ counts have $n$ unpaired electrons.`,
          solutionTex: String.raw`Solving $n(n + 2) = 15 \implies n = 3$ unpaired electrons.
Among high-spin $3d^k$ configurations, $n = 3$ occurs for **$3d^3$** ($\ce{Cr^{3+}}$, since $\ce{Cr}$ is Group 6, $6 - 3 = 3$) and **$3d^7$** ($\ce{Ni^{3+}}$, Group 10, $10 - 3 = 7$, though $\ce{Ni^{3+}}$ is unstable in water, making **$\ce{Cr^{3+}}$** the canonical stable aqua ion).`,
        },
        {
          id: 'chem-23-1-pp3',
          number: '23.1.3',
          title: String.raw`Deriving $\mu_{\mathrm{so}} = \sqrt{n(n+2)}\;\mu_B$ from Quantum Spin Angular Momentum`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the quantum-mechanical spin magnetic moment operator magnitude $\mu_{\mathrm{so}} = g_e \sqrt{S(S + 1)}\;\mu_B$ with free-electron $g$-factor $g_e \approx 2$ and $n$ parallel unpaired electrons each having spin $s = \dfrac{1}{2}$, derive $\mu_{\mathrm{so}} = \sqrt{n(n + 2)}\;\mu_B$ and verify why each unpaired electron contributes slightly **more** than $1\;\mu_B$ (e.g., $1.73\;\mu_B$ for $n = 1$).`,
          hintTex: String.raw`Substitute $S = \dfrac{n}{2}$ and $g_e = 2$ into $g_e\sqrt{S(S + 1)}$.`,
          solutionTex: String.raw`For $n$ parallel unpaired electrons, the maximum total spin quantum number is $S = n \cdot \dfrac{1}{2} = \dfrac{n}{2}$. Substituting $g_e = 2$ and $S = \dfrac{n}{2}$:
$$\mu_{\mathrm{so}} = 2 \sqrt{\dfrac{n}{2}\!\left(\dfrac{n}{2} + 1\right)}\;\mu_B = \sqrt{4 \cdot \dfrac{n}{2}\cdot\dfrac{n + 2}{2}}\;\mu_B = \sqrt{n(n + 2)}\;\mu_B$$
Even though the $z$-component projection of a single spin is $\mu_z = \pm 1\;\mu_B$, the total quantum angular momentum vector precesses around the field axis with magnitude $\sqrt{S(S+1)} > S$, yielding $\sqrt{1(3)} = 1.732\;\mu_B$ for a single unpaired electron.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Spin-Only Magnetic Moment',
          formulaTex: String.raw`\mu_{\mathrm{so}} = g_e \sqrt{S(S + 1)}\;\mu_B = \sqrt{n(n + 2)}\;\mu_B`,
          conditionNote: String.raw`Where $n$ is the number of unpaired electrons, $S = \dfrac{n}{2}$ is total spin, $g_e \approx 2$ is the electron $g$-factor, and $\mu_B = 9.274 \times 10^{-24}\;\mathrm{J\cdot T^{-1}}$ is the Bohr magneton.`,
        },
        {
          name: 'd-Block Cation Ionization Order',
          formulaTex: String.raw`\text{Neutral: }[\text{core}](n-1)d^a ns^b \xrightarrow{-q\;e^-} \text{Cation: }[\text{core}](n-1)d^{a+b-q}\;ns^0 \quad (q \ge b)`,
          conditionNote: String.raw`Valence $ns$ electrons always ionize before $(n-1)d$ electrons in every transition-metal cation.`,
        },
      ],
      commonMistakes: [
        String.raw`Writing $\ce{Fe^{2+}}$ as $[\mathrm{Ar}]3d^4 4s^2$ instead of $[\mathrm{Ar}]3d^6$; $4s$ electrons *always* leave before $3d$ electrons upon ionization.`,
        String.raw`Assuming high oxidation states become *less* stable down a $d$-block group (confusing with the main-group $6s^2$ inert-pair effect); in the $d$-block, high oxidation states ($\ce{ReO4-}$, $\ce{WO4^{2-}}$, $\ce{OsO4}$) become **more** stable down every group.`,
        String.raw`Counting $n = \mu_{\mathrm{so}}$ directly instead of solving $\sqrt{n(n+2)} = \mu_{\mathrm{so}}$; $n = 1$ gives $1.73\;\mu_B$, not $1.00\;\mu_B$.`,
      ],
    },
    {
      id: 'chem-23-2',
      chapterNumber: 23,
      sectionCode: '23.2',
      title: 'Transition-Metal Metallurgy: Ellingham Diagrams, Pyrometallurgy, Hydrometallurgy, and Refining',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-13-2', 'chem-19-1', 'chem-19-5', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'thermodynamics-phase',
          label: 'Gibbs Energy & Temperature Crossovers',
          context: String.raw`Explore linear $\Delta G^\circ(T) = \Delta H^\circ - T\Delta S^\circ$ lines that govern Ellingham metal-oxide reduction crossovers.`,
        },
        {
          pageId: 'electrolysis-lab',
          label: 'Faraday Electrolysis & Electrorefining',
          context: String.raw`Simulate copper electrorefining current efficiency and cathode mass deposition.`,
        },
      ],
      learningObjectives: [
        String.raw`Read and construct **Ellingham diagrams** ($\Delta_f G^\circ$ per mole of $\ce{O2}$ vs. $T$) to predict carbothermic reduction crossovers and explain why $\ce{2 C + O2 -> 2 CO}$ slopes downward while metal oxidations slope upward.`,
        String.raw`Trace industrial **iron/steelmaking** (blast furnace $\ce{CO}$ reduction of hematite, limestone slagging, basic oxygen steelmaking) and **copper pyrometallurgy / electrorefining** (anode slimes and selective impurity separation).`,
        String.raw`Explain specialized routes for reactive and ultrapure transition metals: the **Kroll process** ($\ce{Ti}$), **Mond carbonyl refining** ($\ce{Ni}$), **Van Arkel-de Boer iodide refining** ($\ce{Zr, Ti}$), and **gold cyanidation**.`,
      ],
      overviewTex: String.raw`Except for noble coinage and platinum-group metals found native, transition metals occur naturally as oxide ($\ce{Fe2O3}$, $\ce{TiO2}$, $\ce{FeCr2O4}$) or sulfide ($\ce{CuFeS2}$, $\ce{ZnS}$, $\ce{NiS}$) ores. Extractive metallurgy pairs physical ore concentration (**froth flotation**) with thermodynamic reduction mapped on **Ellingham diagrams**, followed by electrorefining or vapor-phase purification to achieve engineering-grade purity.`,
      lectureBlocks: [
        {
          id: 'chem-23-2-b1',
          heading: String.raw`1. Ellingham Diagrams and the Thermodynamics of Carbothermic Reduction`,
          bodyTex: String.raw`An **Ellingham diagram** plots the standard Gibbs energy of formation $\Delta_f G^\circ(T) = \Delta_f H^\circ - T\Delta_f S^\circ$ normalized strictly to **one mole of $\ce{O2(g)}$** consumed against temperature $T$:
$$\dfrac{2x}{y}\ce{M(s)} + \ce{O2(g)} \longrightarrow \dfrac{2}{y}\ce{M}_x\ce{O}_y\ce{(s)}$$
Because consuming $1\;\mathrm{mol}$ of $\ce{O2(g)}$ into a condensed oxide drops entropy sharply ($\Delta_f S^\circ < 0$), **every metal-oxidation line slopes upward** with slope $-\Delta_f S^\circ > 0$ (and bends even more steeply upward whenever the metal melts or boils, because vaporizing $\ce{M}$ increases reactant entropy). Lower lines represent thermodynamically more stable oxides, so any metal below another can reduce the upper oxide (e.g., $\ce{Al}$ reduces $\ce{Fe2O3}$ and $\ce{Cr2O3}$ in the Goldschmidt thermite process).

**Why Carbon Is the Universal Pyrometallurgical Reductant:** Carbon forms two oxides with completely different entropy slopes:
- **$\ce{C(s) + O2(g) -> CO2(g)}$:** $\Delta n_{\mathrm{gas}} = 0 \implies \Delta_f S^\circ \approx 0$ (**horizontal line**, $\Delta_f G^\circ \approx -394\;\mathrm{kJ\cdot mol^{-1}}$).
- **$\ce{2 C(s) + O2(g) -> 2 CO(g)}$:** $\Delta n_{\mathrm{gas}} = +1 \implies \Delta_f S^\circ = +179.4\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} > 0$ (**steeply downward line**, $\Delta_f G^\circ(T) \approx -221 - 0.1794\,T\;\mathrm{kJ\cdot mol^{-1}}$).

Because the $\ce{2 C -> 2 CO}$ line dives downward while every metal-oxide line climbs upward, the $\ce{C -> CO}$ line eventually **crosses beneath** almost any metal-oxide line above a threshold temperature $T_{\mathrm{eq}}$, rendering carbothermic reduction ($\ce{MO + C -> M + CO}$) spontaneous.`,
        },
        {
          id: 'chem-23-2-b2',
          heading: String.raw`2. Blast-Furnace Ironmaking, Steelmaking, and Copper Metallurgy`,
          bodyTex: String.raw`**Iron and Steel (Global Scale $> 1.9$ Billion Tons/Year):** In a countercurrent **blast furnace** fed with hematite ($\ce{Fe2O3}$), metallurgical coke ($\ce{C}$), and limestone ($\ce{CaCO3}$), preheated air burns coke to $\ce{CO}$ ($\ce{2 C + O2 -> 2 CO}$ and $\ce{CO2 + C -> 2 CO}$), which reduces iron ore stepwise down the shaft ($500\text{ to }1500^\circ\mathrm{C}$):
$$\ce{3 Fe2O3 ->[CO] 2 Fe3O4 ->[CO] 6 FeO ->[CO] 6 Fe(l)}, \qquad \text{Overall: }\ce{Fe2O3(s) + 3 CO(g) -> 2 Fe(l) + 3 CO2(g)}$$
Limestone decomposes ($\ce{CaCO3 -> CaO + CO2}$) so basic $\ce{CaO}$ fluxes acidic silica gangue into molten floating **slag** ($\ce{CaO(s) + SiO2(s) -> CaSiO3(l)}$). Molten **pig iron** ($\approx 4\%\;\ce{C}$) is then transferred to a **Basic Oxygen Furnace ($\mathrm{BOF}$)** where supersonic $\ce{O2}$ burns excess $\ce{C}$, $\ce{Si}$, and $\ce{P}$ down to $0.05\text{ to }1.5\%\;\mathrm{C}$ **steel** (alloyed with $\ge 10.5\%\;\ce{Cr}$ to make passivated stainless steel).

**Copper Pyrometallurgy and Electrorefining:** Low-grade chalcopyrite ($\ce{CuFeS2}$, often $< 1\%\;\ce{Cu}$) is concentrated by **froth flotation** (hydrophobic collectors attach sulfide particles to air bubbles), smelted with $\ce{SiO2}$ flux to remove $\ce{FeO}$ as slag and yield molten matte ($\ce{Cu2S}$), and blown with air in a Bessemer converter to auto-reduce to $98.5\%$ **blister copper**:
$$\ce{2 Cu2S(l) + 3 O2(g) -> 2 Cu2O(l) + 2 SO2(g)}, \qquad \ce{2 Cu2O(l) + Cu2S(l) -> 6 Cu(l) + SO2(g)}$$
Casting blister copper as **anodes** in acidic $\ce{CuSO4}$ at low overpotential ($0.2\text{ to }0.4\;\mathrm{V}$) achieves **$99.99\%$ electrical-grade copper** at the cathode: more active impurities ($\ce{Fe, Zn, Ni}$) oxidize into solution and stay dissolved ($E^\circ < +0.34\;\mathrm{V}$), whereas noble metals ($\ce{Ag, Au, Pt}$) do not oxidize and drop cleanly to the cell floor as valuable **anode slime**.`,
        },
        {
          id: 'chem-23-2-b3',
          heading: String.raw`3. Reactive Metals (Kroll Titanium), Vapor Refining (Mond Nickel), and Gold Hydrometallurgy`,
          bodyTex: String.raw`Direct carbon reduction fails for early transition metals ($\ce{Ti, Zr, V}$) because they form ultra-stable interstitial carbides ($\ce{TiC}$, $\ce{ZrC}$) instead of pure metal. Specialized routes bypass carbon contamination:
- **Kroll Process for Titanium ($\ce{Ti}$):** Rutile ($\ce{TiO2}$) is carbochlorinated to volatile liquid $\ce{TiCl4}$ ($\mathrm{bp} = 136.4^\circ\mathrm{C}$), distilled pure, and reduced with molten magnesium under argon at $850^\circ\mathrm{C}$:
$$\ce{TiO2(s) + 2 Cl2(g) + 2 C(s) ->[900^\circ\mathrm{C}] TiCl4(g) + 2 CO(g)}, \qquad \ce{TiCl4(g) + 2 Mg(l) ->[Ar,\,850^\circ\mathrm{C}] Ti(s) + 2 MgCl2(l)}$$
- **Mond Process for Ultrapure Nickel ($99.99\%$):** Exploits selective reversible formation of volatile, tetrahedral, toxic **nickel tetracarbonyl** ($\mathrm{bp} = 43^\circ\mathrm{C}$):
$$\ce{Ni(impure) + 4 CO(g) ->[50^\circ\mathrm{C}] Ni(CO)4(g) ->[230^\circ\mathrm{C}] Ni(pure) + 4 CO(g)}$$
- **Van Arkel-de Boer Iodide Refining ($\ce{Zr, Hf, Ti}$):** Reacts crude metal with $\ce{I2}$ at $200^\circ\mathrm{C}$ to volatile $\ce{MI4(g)}$, then thermally decomposes it on an incandescent tungsten filament at $1400^\circ\mathrm{C}$ to remove oxygen/nitrogen embrittlement.
- **Gold Cyanidation (Hydrometallurgy):** Oxygen oxidizes finely dispersed native gold only because strong $\ce{CN-}$ complexation drops $E^\circ(\ce{[Au(CN)2]-/Au})$ from $+1.69\;\mathrm{V}$ down to $-0.60\;\mathrm{V}$:
$$\ce{4 Au(s) + 8 CN-(aq) + O2(g) + 2 H2O(l) -> 4 [Au(CN)2]-(aq) + 4 OH-(aq)}$$
Followed by cementation with zinc dust ($\ce{2 [Au(CN)2]- + Zn -> [Zn(CN)4]^{2-} + 2 Au(s)}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-2-ex1',
          number: '23.2.1',
          title: String.raw`Ellingham Crossover Temperature for Carbothermic Reduction of $\ce{FeO}$`,
          promptTex: String.raw`On an Ellingham diagram (per mole of $\ce{O2}$), the oxidation lines for wüstite ($\ce{FeO}$) and carbon monoxide are approximated by:
$$\ce{2 Fe(s) + O2(g) -> 2 FeO(s)}: \quad \Delta_f G^\circ_1(T) = -529.0 + 0.1300\,T\;\;(\mathrm{kJ\cdot mol^{-1}})$$
$$\ce{2 C(s) + O2(g) -> 2 CO(g)}: \quad \Delta_f G^\circ_2(T) = -221.0 - 0.1794\,T\;\;(\mathrm{kJ\cdot mol^{-1}})$$
Calculate the minimum crossover temperature $T_{\mathrm{eq}}$ (in $\mathrm{K}$ and $^\circ\mathrm{C}$) above which solid carbon spontaneously reduces $\ce{FeO}$ to iron metal and $\ce{CO(g)}$.`,
          stepsNote: String.raw`Subtract equation (1) from equation (2) to get $\Delta_{\mathrm{r}} G^\circ(T) = \Delta_f G^\circ_2(T) - \Delta_f G^\circ_1(T)$ and set equal to zero.`,
          solutionTex: String.raw`Subtracting the iron oxidation line from the carbon monoxide line gives $\ce{2 FeO(s) + 2 C(s) -> 2 Fe(s) + 2 CO(g)}$:
$$\Delta_{\mathrm{r}} G^\circ(T) = \left(-221.0 - 0.1794\,T\right) - \left(-529.0 + 0.1300\,T\right) = +308.0 - 0.3094\,T\;\;(\mathrm{kJ\cdot mol^{-1}})$$
Setting $\Delta_{\mathrm{r}} G^\circ(T_{\mathrm{eq}}) = 0$:
$$T_{\mathrm{eq}} = \dfrac{308.0\;\mathrm{kJ\cdot mol^{-1}}}{0.3094\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}} = 995\;\mathrm{K}\;\;(722^\circ\mathrm{C})$$
Above $722^\circ\mathrm{C}$, the downward-sloping $\ce{2 C -> 2 CO}$ line drops below the upward-sloping $\ce{2 Fe -> 2 FeO}$ line, making direct carbothermic reduction thermodynamically spontaneous.`,
        },
        {
          id: 'chem-23-2-ex2',
          number: '23.2.2',
          title: String.raw`Blast Furnace Stoichiometry: Iron Yield and $\ce{CO2}$ Footprint`,
          promptTex: String.raw`For the overall blast-furnace reduction of pure hematite ($\ce{Fe2O3}$, $M = 159.69\;\mathrm{g\cdot mol^{-1}}$), $\ce{Fe2O3(s) + 3 CO(g) -> 2 Fe(l) + 3 CO2(g)}$, calculate the mass of molten iron ($M = 55.845\;\mathrm{g\cdot mol^{-1}}$) and the stoichiometric mass of $\ce{CO2}$ ($M = 44.009\;\mathrm{g\cdot mol^{-1}}$) produced from $1000\;\mathrm{kg}$ of $\ce{Fe2O3}$.`,
          stepsNote: String.raw`Convert $1000\;\mathrm{kg}$ of $\ce{Fe2O3}$ to moles, then apply the $2:1$ ($\ce{Fe}$) and $3:1$ ($\ce{CO2}$) molar ratios.`,
          solutionTex: String.raw`Moles of $\ce{Fe2O3}$:
$$n(\ce{Fe2O3}) = \dfrac{1.000 \times 10^6\;\mathrm{g}}{159.69\;\mathrm{g\cdot mol^{-1}}} = 6262\;\mathrm{mol}$$
Mass of iron produced:
$$m(\ce{Fe}) = 2(6262\;\mathrm{mol})(55.845\;\mathrm{g\cdot mol^{-1}}) = 6.994 \times 10^5\;\mathrm{g} = 699.4\;\mathrm{kg}$$
Stoichiometric mass of $\ce{CO2}$ emitted from ore reduction alone (excluding fuel combustion):
$$m(\ce{CO2}) = 3(6262\;\mathrm{mol})(44.009\;\mathrm{g\cdot mol^{-1}}) = 8.268 \times 10^5\;\mathrm{g} = 826.8\;\mathrm{kg}$$
(Including coke burned for heat and limestone calcination raises real blast-furnace emissions to $\approx 1.8\;\mathrm{t}\;\ce{CO2}$ per metric ton of crude steel, motivating modern green-$\ce{H2}$ direct reduction: $\ce{Fe2O3 + 3 H2 -> 2 Fe + 3 H2O}$.)`,
        },
        {
          id: 'chem-23-2-ex3',
          number: '23.2.3',
          title: String.raw`Copper Electrorefining Faraday Yield and Impurity Partitioning`,
          promptTex: String.raw`A copper electrorefining cell operates at a steady current of $I = 250\;\mathrm{A}$ for $t = 8.00\;\mathrm{h}$ with a cathodic current efficiency of $96.0\%$. (a) Calculate the mass (in $\mathrm{kg}$) of pure $\ce{Cu}$ ($M = 63.546\;\mathrm{g\cdot mol^{-1}}$) deposited on the cathode. (b) Explain why $\ce{Zn}$ ($E^\circ = -0.76\;\mathrm{V}$) and $\ce{Fe}$ ($-0.44\;\mathrm{V}$) dissolve from the anode without plating onto the cathode, whereas $\ce{Ag}$ ($+0.80\;\mathrm{V}$) and $\ce{Au}$ ($+1.50\;\mathrm{V}$) never oxidize.`,
          stepsNote: String.raw`Use Faraday's law $m = \dfrac{\eta I t M}{n F}$ with $n = 2$ for $\ce{Cu^{2+} + 2 e- -> Cu}$ and $\eta = 0.960$.`,
          solutionTex: String.raw`(a) Total electrical charge passed:
$$Q = I t = (250\;\mathrm{A})(8.00 \times 3600\;\mathrm{s}) = 7.200 \times 10^6\;\mathrm{C}$$
Mass of refined copper deposited ($\eta = 0.960$, $n = 2$):
$$m(\ce{Cu}) = \dfrac{\eta Q M}{n F} = \dfrac{(0.960)(7.200 \times 10^6\;\mathrm{C})(63.546\;\mathrm{g\cdot mol^{-1}})}{(2)(96{,}485\;\mathrm{C\cdot mol^{-1}})} = 2276\;\mathrm{g} = 2.276\;\mathrm{kg}$$
(b) The cell voltage is held just sufficient to oxidize $\ce{Cu}$ ($E^\circ = +0.34\;\mathrm{V}$) at the anode and reduce $\ce{Cu^{2+}}$ at the cathode:
- **More active metals ($\ce{Zn, Fe}$):** Oxidize readily at the anode into $\ce{Zn^{2+}}$ and $\ce{Fe^{2+}}$, but because their reduction potentials ($-0.76\;\mathrm{V}$, $-0.44\;\mathrm{V}$) are far more negative than $+0.34\;\mathrm{V}$, they remain dissolved in the electrolyte.
- **More noble metals ($\ce{Ag, Au, Pt}$):** Have much more positive oxidation potentials than $+0.34\;\mathrm{V}$, so they remain unoxidized metallic grains that fall off the dissolving anode as precious-metal **anode slime**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-2-pp1',
          number: '23.2.1',
          title: String.raw`Selecting the Optimal Metallurgical Route`,
          difficulty: 'Foundational',
          promptTex: String.raw`Match each metal with its standard industrial extraction or refining process and explain why carbon smelting alone is unsuitable or insufficient: (a) $\ce{Ti}$ from $\ce{TiO2}$, (b) ultrapure $\ce{Ni}$ from crude $\ce{Ni}$, and (c) $\ce{Au}$ from low-grade quartz ore.`,
          hintTex: String.raw`Consider carbide formation ($\ce{TiC}$), volatile carbonyl formation, and cyanide complexation.`,
          solutionTex: String.raw`- (a) **$\ce{Ti}$:** **Kroll process** ($\ce{TiO2 -> TiCl4 ->[Mg] Ti}$); direct carbon reduction yields brittle titanium carbide ($\ce{TiC}$) rather than ductile metal.
- (b) **$\ce{Ni}$:** **Mond process** ($\ce{Ni + 4 CO ->[50^\circ\mathrm{C}] Ni(CO)4(g) ->[230^\circ\mathrm{C}] Ni + 4 CO}$); selectively volatilizes nickel away from $\ce{Co, Cu, Fe}$ impurities.
- (c) **$\ce{Au}$:** **Cyanidation hydrometallurgy** ($\ce{4 Au + 8 CN- + O2 + 2 H2O -> 4 [Au(CN)2]- + 4 OH-}$); native gold is too finely dispersed in rock for smelting and requires ligand-shifted oxidation.`,
        },
        {
          id: 'chem-23-2-pp2',
          number: '23.2.2',
          title: String.raw`Thermodynamics of Mond Nickel Carbonyl Temperature Swing`,
          difficulty: 'Standard',
          promptTex: String.raw`For $\ce{Ni(s) + 4 CO(g) <=> Ni(CO)4(g)}$, $\Delta_{\mathrm{r}} H^\circ = -160.8\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{r}} S^\circ = -409.5\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$. Calculate the equilibrium crossover temperature $T_{\mathrm{eq}}$ explaining why $\ce{Ni(CO)4}$ forms spontaneously at $50^\circ\mathrm{C}$ ($323\;\mathrm{K}$) yet decomposes quantitatively to pure $\ce{Ni}$ at $230^\circ\mathrm{C}$ ($503\;\mathrm{K}$).`,
          hintTex: String.raw`Compute $T_{\mathrm{eq}} = \dfrac{\Delta_{\mathrm{r}} H^\circ}{\Delta_{\mathrm{r}} S^\circ}$ and check the sign of $\Delta_{\mathrm{r}} G^\circ$ below and above $T_{\mathrm{eq}}$.`,
          solutionTex: String.raw`Crossover temperature:
$$T_{\mathrm{eq}} = \dfrac{-160{,}800\;\mathrm{J\cdot mol^{-1}}}{-409.5\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}} = 393\;\mathrm{K}\;\;(120^\circ\mathrm{C})$$
Because both $\Delta_{\mathrm{r}} H^\circ < 0$ and $\Delta_{\mathrm{r}} S^\circ < 0$ ($4\;\mathrm{mol\;gas} \to 1\;\mathrm{mol\;gas}$), formation of $\ce{Ni(CO)4}$ is spontaneous below $120^\circ\mathrm{C}$ (volatilization chamber at $50^\circ\mathrm{C}$) and reverses cleanly above $120^\circ\mathrm{C}$ (deposition chamber at $230^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-23-2-pp3',
          number: '23.2.3',
          title: String.raw`Ellingham Slope Discontinuity at the Metal Boiling Point`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using the thermodynamic relation $\left(\dfrac{\partial \Delta_f G^\circ}{\partial T}\right)_P = -\Delta_f S^\circ$, derive the exact upward change in slope $\Delta(\text{slope})$ of an Ellingham line $\ce{2 M + O2(g) -> 2 MO(s)}$ at the normal boiling point $T_b$ of metal $\ce{M}$, in terms of its molar enthalpy of vaporization $\Delta_{\mathrm{vap}} H^\circ$ and $T_b$.`,
          hintTex: String.raw`Above $T_b$, the reactant changes from $2\;\ce{M(l)}$ to $2\;\ce{M(g)}$, increasing reactant entropy by $2\Delta_{\mathrm{vap}} S^\circ = \dfrac{2\Delta_{\mathrm{vap}} H^\circ}{T_b}$.`,
          solutionTex: String.raw`Below $T_b$, $\text{slope}_{\mathrm{below}} = -\Delta_f S^\circ(\ce{l}) = -\left[2 S^\circ(\ce{MO(s)}) - 2 S^\circ(\ce{M(l)}) - S^\circ(\ce{O2(g)})\right]$.
Above $T_b$, replacing $2\;\ce{M(l)}$ with $2\;\ce{M(g)}$ shifts $\Delta_f S^\circ$ by $-2\left[S^\circ(\ce{M(g)}) - S^\circ(\ce{M(l)})\right] = -2\Delta_{\mathrm{vap}} S^\circ = -\dfrac{2\Delta_{\mathrm{vap}} H^\circ}{T_b}$.
Therefore the slope $-\Delta_f S^\circ$ jumps **upward** sharply by:
$$\Delta(\text{slope}) = \text{slope}_{\mathrm{above}} - \text{slope}_{\mathrm{below}} = +\dfrac{2\Delta_{\mathrm{vap}} H^\circ}{T_b} > 0$$
This sharp upward kink (e.g., at $T_b(\ce{Mg}) = 1091^\circ\mathrm{C}$ or $T_b(\ce{Zn}) = 907^\circ\mathrm{C}$) makes high-temperature oxides suddenly much easier to reduce once the metal vaporizes.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Ellingham Line Slope & Crossover',
          formulaTex: String.raw`\Delta_f G^\circ(T) = \Delta_f H^\circ - T\Delta_f S^\circ, \qquad \left(\dfrac{\partial \Delta_f G^\circ}{\partial T}\right)_P = -\Delta_f S^\circ`,
          conditionNote: String.raw`Normalized to $1\;\mathrm{mol}\;\ce{O2(g)}$; $\ce{2 C + O2 -> 2 CO}$ slopes downward ($\Delta S^\circ > 0$), intersecting upward-sloping metal-oxide lines.`,
        },
        {
          name: 'Blast Furnace Hematite Reduction & Slagging',
          formulaTex: String.raw`\ce{Fe2O3(s) + 3 CO(g) -> 2 Fe(l) + 3 CO2(g)}, \qquad \ce{CaO(s) + SiO2(s) -> CaSiO3(l)}`,
          conditionNote: String.raw`Limestone ($\ce{CaCO3}$) supplies basic $\ce{CaO}$ to flux acidic silica gangue into molten slag.`,
        },
        {
          name: 'Kroll Titanium & Mond Nickel Processes',
          formulaTex: String.raw`\ce{TiCl4 + 2 Mg ->[Ar] Ti + 2 MgCl2}, \qquad \ce{Ni + 4 CO <=>[50^\circ\mathrm{C} / 230^\circ\mathrm{C}] Ni(CO)4(g)}`,
          conditionNote: String.raw`Bypasses carbide contamination ($\ce{Ti}$) and achieves $99.99\%$ vapor-transport purification ($\ce{Ni}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Thinking the Ellingham line for $\ce{2 C + O2 -> 2 CO}$ slopes upward like metal oxides; because $1\;\mathrm{mol}\;\ce{O2(g)}$ yields $2\;\mathrm{mol}\;\ce{CO(g)}$ ($\Delta S^\circ > 0$), its slope $-\Delta S^\circ$ is steeply **negative**.`,
        String.raw`Assuming gold and silver dissolve at the copper electrorefining anode; their reduction potentials are far higher than $\ce{Cu^{2+}/Cu}$ ($+0.34\;\mathrm{V}$), so they drop unoxidized into the anode slime.`,
        String.raw`Attempting to smelt $\ce{TiO2}$ with carbon in a blast furnace; titanium reacts with carbon at high temperature to form refractory $\ce{TiC}$ instead of pure titanium metal.`,
      ],
    },
    {
      id: 'chem-23-3',
      chapterNumber: 23,
      sectionCode: '23.3',
      title: 'Descriptive First-Row ($3d$) Chemistry: Frost Diagrams, Chromium, Manganese, Iron, and Coinage Metals',
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-19-1', 'chem-19-2', 'chem-19-4', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'pourbaix-diagram',
          label: 'Pourbaix E-pH Stability Diagrams',
          context: String.raw`Visualize how $\mathrm{pH}$ controls aqueous $\ce{Fe^{2+}}/\ce{Fe^{3+}}/\ce{Fe2O3}$ and $\ce{Mn^{2+}}/\ce{MnO2}/\ce{MnO4-}$ stability fields.`,
        },
      ],
      learningObjectives: [
        String.raw`Construct and interpret **Frost diagrams** ($n E^\circ$ vs. oxidation state $N$): extract reduction potentials from tie-line slopes, locate thermodynamically favored states (troughs), and diagnose spontaneous **disproportionation** (convex peaks) vs. **comproportionation** (concave troughs).`,
        String.raw`Master the aqueous redox and $\mathrm{pH}$-dependent speciation of **chromium** ($\ce{Cr^{2+}}$, $\ce{Cr^{3+}}$, $\ce{CrO4^{2-} <=> Cr2O7^{2-}}$) and **manganese** ($\ce{MnO4-}$ reduction in acidic, neutral, and basic media; $\ce{MnO4^{2-}}$ acidic disproportionation).`,
        String.raw`Explain the aqueous chemistry of **iron** (hydrolysis, $\ce{Fe^{2+}}/\ce{Fe^{3+}}$ redox, Prussian blue) and **copper** (spontaneous $\ce{Cu+}$ disproportionation in water vs. stabilization in insoluble $\ce{CuI}$ or $\ce{[Cu(CN)2]-}$).`,
      ],
      overviewTex: String.raw`First-row ($3d$) transition metals exhibit vivid colors and rich multi-electron redox cascades in water. **Frost diagrams** unify entire Latimer tables into a single visual free-energy curve ($n E^\circ = -\dfrac{\Delta G^\circ}{F}$ vs. oxidation state $N$), letting chemists read oxidizing strength, reducing strength, and disproportionation instability at a glance across chromium, manganese, iron, and copper.`,
      lectureBlocks: [
        {
          id: 'chem-23-3-b1',
          heading: String.raw`1. Frost Diagrams: Thermodynamic Meaning, Slopes, Peaks, and Troughs`,
          bodyTex: String.raw`A **Frost diagram** plots the volt-equivalent $N E^\circ(N \to 0) = -\dfrac{\Delta_f G^\circ_{\mathrm{redox}}}{F}$ (in $\mathrm{V}$) on the vertical axis against the element's oxidation state $N$ on the horizontal axis (where $F$ is the Faraday constant and the elemental state $N = 0$ sits at the origin $(0, 0)$). Because the vertical axis is proportional to free energy per mole of atoms, four exact geometric rules emerge:
- **Slope Equals Standard Reduction Potential:** The slope of the straight tie-line connecting state $N_1$ to a higher state $N_2$ equals the standard reduction potential for $N_2 \to N_1$:
$$E^\circ(N_2 \to N_1) = \dfrac{(N E^\circ)_2 - (N E^\circ)_1}{N_2 - N_1}$$
- **Lowest Point = Most Stable State:** The global minimum trough is the thermodynamically most stable oxidation state at that $\mathrm{pH}$ (e.g., $\ce{Mn^{2+}}$ at $N = +2$, $n E^\circ = -2.37\;\mathrm{V}$ in acid).
- **Steep Positive Slope to the Right = Strong Oxidant:** Species perched high on the upper-right ($\ce{MnO4-}$ at $N = +7$, $+5.20\;\mathrm{V}$) slide steeply downhill by accepting electrons. Conversely, a steep negative slope moving right from $N = 0$ indicates a strong reducing metal ($\ce{Mn}$, $\ce{Cr}$, $\ce{Zn}$).
- **Convex Peak Above Neighbor Chord = Disproportionation:** Any intermediate species lying **above** the straight line joining its two adjacent neighbors has $E^\circ_{\mathrm{right}} < E^\circ_{\mathrm{left}}$ and spontaneously **disproportionates** into them (e.g., $\ce{Mn^{3+}}$, acidic $\ce{MnO4^{2-}}$, and aqueous $\ce{Cu+}$). Any species lying **below** the chord is stable and forms via **comproportionation**.`,
        },
        {
          id: 'chem-23-3-b2',
          heading: String.raw`2. Chromium and Manganese Aqueous Redox and Acid-Base Cascades`,
          bodyTex: String.raw`**Chromium ($\ce{Cr}$, Group 6):**
- **$\ce{Cr^{2+}}$ (sky-blue, $d^4$):** Powerful one-electron reducing agent ($E^\circ(\ce{Cr^{3+}/Cr^{2+}}) = -0.42\;\mathrm{V}$), rapidly oxidized by air to $\ce{Cr^{3+}}$.
- **$\ce{Cr^{3+}}$ (violet $\ce{[Cr(H2O)6]^{3+}}$, $d^3$):** Most stable aqueous state; amphoteric hydroxide $\ce{Cr(OH)3}$ dissolves in base to green $\ce{[Cr(OH)4]-}$.
- **$\ce{Cr^{VI}}$ Chromate/Dichromate Equilibrium (Non-Redox):** Acidification condenses yellow tetrahedral chromate into orange $\ce{Cr-O-Cr}$ bridged dichromate without changing $\ce{Cr(+6)}$:
$$\ce{2 CrO4^{2-}(aq) + 2 H+(aq) <=> Cr2O7^{2-}(aq) + H2O(l)}$$
In strong acid, $\ce{Cr2O7^{2-}}$ is a classic $6\;e^-$ oxidant ($E^\circ(\ce{Cr2O7^{2-}/Cr^{3+}}) = +1.36\;\mathrm{V}$), whereas basic $\ce{CrO4^{2-}}$ is a much weaker oxidant ($E^\circ = -0.13\;\mathrm{V}$), allowing alkaline $\ce{H2O2}$ to oxidize $\ce{Cr^{3+}}$ smoothly up to yellow $\ce{CrO4^{2-}}$.

**Manganese ($\ce{Mn}$, Group 7):** Spans every oxidation state from $0$ to $+7$. Purple **permanganate ($\ce{MnO4-}$, $+7$)** exhibits three distinct $\mathrm{pH}$-controlled reduction pathways:
- **Strong acid ($\mathrm{pH} < 2$, $5\;e^-$):** $\ce{MnO4- + 8 H+ + 5 e- -> Mn^{2+}(pale pink) + 4 H2O}$ ($E^\circ = +1.51\;\mathrm{V}$).
- **Neutral or weakly basic ($3\;e^-$):** $\ce{MnO4- + 2 H2O + 3 e- -> MnO2(s, brown) + 4 OH-}$ ($E^\circ = +0.59\;\mathrm{V}$).
- **Concentrated base ($1\;e^-$):** $\ce{MnO4- + e- -> MnO4^{2-}(deep green)}$ ($E^\circ = +0.56\;\mathrm{V}$).

Upon acidification, green manganate ($\ce{MnO4^{2-}}$, $+6$) sits on a steep Frost peak and disproportionates instantly: $\ce{3 MnO4^{2-} + 4 H+ -> 2 MnO4- + MnO2(s) + 2 H2O}$.`,
        },
        {
          id: 'chem-23-3-b3',
          heading: String.raw`3. Iron Hydrolysis, Prussian Blue, and Aqueous Copper(I) Disproportionation`,
          bodyTex: String.raw`**Iron ($\ce{Fe}$, Group 8):** Aqueous chemistry centers on $\ce{Fe^{2+}}$ ($d^6$, pale green) and $\ce{Fe^{3+}}$ ($d^5$, $E^\circ(\ce{Fe^{3+}/Fe^{2+}}) = +0.771\;\mathrm{V}$). Because high charge density polarizes coordinated water strongly ($\mathrm{p}K_a(\ce{[Fe(H2O)6]^{3+}}) = 2.2$), neutral solutions of $\ce{Fe^{3+}}$ appear yellow-brown from hydrolyzed $\ce{[Fe(H2O)5(OH)]^{2+}}$ and precipitate rust-brown $\ce{Fe(OH)3}$ above $\mathrm{pH}\;3$. Mixing $\ce{Fe^{3+}}$ with ferrocyanide $\ce{[Fe^{II}(CN)6]^{4-}}$ (or $\ce{Fe^{2+}}$ with ferricyanide $\ce{[Fe^{III}(CN)6]^{3-}}$) yields the same intensely colored mixed-valence pigment **Prussian blue** ($\ce{Fe^{III}_4[Fe^{II}(CN)6]_3\cdot x H2O}$), whose deep color arises from $\ce{Fe^{II} -> Fe^{III}}$ intervalence charge transfer ($\mathrm{IVCT}$).

**Copper ($\ce{Cu}$, Group 11) Disproportionation vs. Stabilization:** In pure water, $\ce{Cu+}$ ($d^{10}$) sits above the $\ce{Cu^0}$-$\ce{Cu^{2+}}$ tie-line ($E^\circ(\ce{Cu+/Cu}) = +0.520\;\mathrm{V} > E^\circ(\ce{Cu^{2+}/Cu+}) = +0.159\;\mathrm{V}$) and spontaneously disproportionates:
$$\ce{2 Cu+(aq) -> Cu(s) + Cu^{2+}(aq)}, \qquad E^\circ_{\mathrm{disp}} = +0.361\;\mathrm{V}, \quad K_{\mathrm{disp}} = 1.27 \times 10^6$$
Because hydration strongly favors smaller, doubly charged $\ce{Cu^{2+}}$ ($\Delta_{\mathrm{hyd}} H^\circ = -2100$ vs. $-593\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{Cu+}$), free $\ce{Cu+(aq)}$ cannot survive. Yet soft $\ce{Cu+}$ is readily stabilized whenever precipitation or soft-ligand complexation removes free $\ce{Cu+}$ from water: adding $\ce{I-}$ to $\ce{Cu^{2+}}$ actually **reduces** $\ce{Cu^{2+}}$ to insoluble white $\ce{CuI(s)}$ ($K_{sp} = 1.1 \times 10^{-12}$) while liberating $\ce{I2}$ ($\ce{2 Cu^{2+} + 4 I- -> 2 CuI(s) + I2}$), and $\ce{CN-}$ locks $\ce{Cu+}$ into ultra-stable linear $\ce{[Cu(CN)2]-}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-3-ex1',
          number: '23.3.1',
          title: String.raw`Constructing the Acidic Manganese Frost Diagram and Checking Disproportionation`,
          promptTex: String.raw`Using the acidic manganese Latimer steps: $\ce{MnO4-} \xrightarrow{+0.56} \ce{MnO4^{2-}} \xrightarrow{+2.26} \ce{MnO2} \xrightarrow{+0.95} \ce{Mn^{3+}} \xrightarrow{+1.54} \ce{Mn^{2+}} \xrightarrow{-1.185} \ce{Mn}$, (a) compute the Frost coordinates $(N,\;N E^\circ)$ for every species from $N = 0$ to $N = +7$, (b) calculate the skip potential $E^\circ(\ce{MnO4-/Mn^{2+}})$, and (c) verify that both $\ce{Mn^{3+}}$ and $\ce{MnO4^{2-}}$ spontaneously disproportionate in acid.`,
          stepsNote: String.raw`Start at $(0, 0)$ and add $\Delta N \cdot E^\circ_{\mathrm{step}}$ for each oxidation step moving from $N = 0$ upward.`,
          solutionTex: String.raw`(a) Summing $\Delta(N E^\circ) = (\Delta N) E^\circ_{\mathrm{step}}$ upward from $\ce{Mn(0)}$:
- $N = 0$ ($\ce{Mn}$): $0.00\;\mathrm{V}$
- $N = +2$ ($\ce{Mn^{2+}}$): $0 + 2(-1.185) = -2.37\;\mathrm{V}$ (global trough = most stable state)
- $N = +3$ ($\ce{Mn^{3+}}$): $-2.37 + 1(+1.54) = -0.83\;\mathrm{V}$
- $N = +4$ ($\ce{MnO2}$): $-0.83 + 1(+0.95) = +0.12\;\mathrm{V}$
- $N = +6$ ($\ce{MnO4^{2-}}$): $+0.12 + 2(+2.26) = +4.64\;\mathrm{V}$
- $N = +7$ ($\ce{MnO4-}$): $+4.64 + 1(+0.56) = +5.20\;\mathrm{V}$

(b) Skip potential from Frost slope between $N = +7$ and $N = +2$:
$$E^\circ(\ce{MnO4-/Mn^{2+}}) = \dfrac{5.20 - (-2.37)}{7 - 2} = \dfrac{7.57}{5} = +1.514\;\mathrm{V}$$
(c) Checking convex peaks ($E^\circ_{\mathrm{disp}} = E^\circ_{\mathrm{lower}} - E^\circ_{\mathrm{upper}} > 0$):
- **$\ce{Mn^{3+}}$** ($\ce{2 Mn^{3+} + 2 H2O -> Mn^{2+} + MnO2 + 4 H+}$): $E^\circ_{\mathrm{disp}} = 1.54 - 0.95 = +0.59\;\mathrm{V} > 0$ (spontaneous).
- **$\ce{MnO4^{2-}}$** ($\ce{3 MnO4^{2-} + 4 H+ -> 2 MnO4- + MnO2 + 2 H2O}$): $E^\circ_{\mathrm{disp}} = 2.26 - 0.56 = +1.70\;\mathrm{V} > 0$ (strongly spontaneous).`,
        },
        {
          id: 'chem-23-3-ex2',
          number: '23.3.2',
          title: String.raw`Dichromate Redox Titration of Aqueous Iron(II)`,
          promptTex: String.raw`A $25.00\;\mathrm{mL}$ aliquot of acidified $\ce{FeSO4}$ solution requires $20.00\;\mathrm{mL}$ of $0.0250\;\mathrm{mol\cdot L^{-1}}\;\ce{K2Cr2O7}$ to oxidize all $\ce{Fe^{2+}}$ quantitatively to $\ce{Fe^{3+}}$ (with $\ce{Cr2O7^{2-}}$ reduced to $\ce{Cr^{3+}}$). Write the balanced net ionic equation and compute $[\ce{Fe^{2+}}]$.`,
          stepsNote: String.raw`One mole of $\ce{Cr2O7^{2-}}$ contains two $\ce{Cr(+6)}$ centers and accepts $6\;\mathrm{mol}\;e^-$, oxidizing $6\;\mathrm{mol}\;\ce{Fe^{2+}}$.`,
          solutionTex: String.raw`Balanced net ionic equation:
$$\ce{Cr2O7^{2-}(aq) + 6 Fe^{2+}(aq) + 14 H+(aq) -> 2 Cr^{3+}(aq) + 6 Fe^{3+}(aq) + 7 H2O(l)}$$
Moles of $\ce{Cr2O7^{2-}}$ and $\ce{Fe^{2+}}$:
$$n(\ce{Cr2O7^{2-}}) = (0.02000\;\mathrm{L})(0.0250\;\mathrm{mol\cdot L^{-1}}) = 5.00 \times 10^{-4}\;\mathrm{mol}$$
$$n(\ce{Fe^{2+}}) = 6 \times n(\ce{Cr2O7^{2-}}) = 3.00 \times 10^{-3}\;\mathrm{mol}$$
$$[\ce{Fe^{2+}}] = \dfrac{3.00 \times 10^{-3}\;\mathrm{mol}}{0.02500\;\mathrm{L}} = 0.1200\;\mathrm{mol\cdot L^{-1}}$$`,
        },
        {
          id: 'chem-23-3-ex3',
          number: '23.3.3',
          title: String.raw`Equilibrium Constant for Aqueous $\ce{Cu+}$ Disproportionation`,
          promptTex: String.raw`Using $E^\circ(\ce{Cu+/Cu}) = +0.520\;\mathrm{V}$ and $E^\circ(\ce{Cu^{2+}/Cu+}) = +0.159\;\mathrm{V}$ at $298.15\;\mathrm{K}$, calculate $E^\circ_{\mathrm{disp}}$ and the equilibrium constant $K_{\mathrm{disp}}$ for $\ce{2 Cu+(aq) <=> Cu(s) + Cu^{2+}(aq)}$, explaining why aqueous $\ce{CuSO4}$ cannot be reduced to soluble $\ce{Cu+(aq)}$ in water.`,
          stepsNote: String.raw`One electron transfers per reaction event ($n = 1$); use $K_{\mathrm{disp}} = \exp\!\left(\dfrac{n F E^\circ_{\mathrm{disp}}}{R T}\right)$.`,
          solutionTex: String.raw`Standard disproportionation potential ($n = 1$):
$$E^\circ_{\mathrm{disp}} = E^\circ(\ce{Cu+/Cu}) - E^\circ(\ce{Cu^{2+}/Cu+}) = 0.520 - 0.159 = +0.361\;\mathrm{V}$$
Equilibrium constant at $298.15\;\mathrm{K}$:
$$K_{\mathrm{disp}} = \dfrac{[\ce{Cu^{2+}}]}{[\ce{Cu+}]^2} = \exp\!\left(\dfrac{(1)(96{,}485\;\mathrm{C\cdot mol^{-1}})(0.361\;\mathrm{V})}{(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})}\right) = e^{14.05} = 1.27 \times 10^6$$
Because $K_{\mathrm{disp}} > 10^6$, any free $\ce{Cu+(aq)}$ collapses instantaneously into copper metal and blue $\ce{[Cu(H2O)6]^{2+}}$ unless stabilized by insolubility ($\ce{CuCl, CuI}$) or soft ligands ($\ce{CN-}$, $\ce{CH3CN}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-3-pp1',
          number: '23.3.1',
          title: String.raw`Chromate/Dichromate $\mathrm{pH}$ Shift and Permanganate Products`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Predict the color change when aqueous $\ce{NaOH}$ is added to orange $\ce{K2Cr2O7(aq)}$, and state whether chromium is oxidized, reduced, or unchanged. (b) State the manganese product and color when purple $\ce{MnO4-}$ reacts with excess $\ce{SO3^{2-}}$ in neutral solution.`,
          hintTex: String.raw`Recall $\ce{2 CrO4^{2-} + 2 H+ <=> Cr2O7^{2-} + H2O}$ and the neutral $3\;e^-$ reduction of $\ce{MnO4-}$.`,
          solutionTex: String.raw`- (a) Adding $\ce{OH-}$ consumes $\ce{H+}$ and shifts equilibrium left, turning the solution from **orange to yellow** ($\ce{CrO4^{2-}}$); chromium remains strictly in the **$+6$** oxidation state (non-redox acid-base condensation).
- (b) In neutral solution, $\ce{MnO4-}$ undergoes $3\;e^-$ reduction to an insoluble **dark-brown precipitate of $\ce{MnO2(s)}$** ($\ce{2 MnO4- + 3 SO3^{2-} + H2O -> 2 MnO2(s) + 3 SO4^{2-} + 2 OH-}$).`,
        },
        {
          id: 'chem-23-3-pp2',
          number: '23.3.2',
          title: String.raw`Computing $E^\circ(\ce{MnO4-/MnO2})$ from Frost Coordinates`,
          difficulty: 'Standard',
          promptTex: String.raw`Using the acidic Frost coordinates from Example 23.3.1, $(+4,\;+0.12\;\mathrm{V})$ for $\ce{MnO2}$ and $(+7,\;+5.20\;\mathrm{V})$ for $\ce{MnO4-}$, compute $E^\circ(\ce{MnO4-/MnO2})$ in acid and explain why $\ce{MnO4-}$ is a stronger oxidant in acidic solution than in basic solution ($E^\circ = +0.59\;\mathrm{V}$).`,
          hintTex: String.raw`Take the slope $\dfrac{\Delta(N E^\circ)}{\Delta N}$ and inspect the Nernst $\ce{H+}$ dependence.`,
          solutionTex: String.raw`Slope between $N = +7$ and $N = +4$:
$$E^\circ(\ce{MnO4-/MnO2}) = \dfrac{5.20 - 0.12}{7 - 4} = \dfrac{5.08}{3} = +1.693\;\mathrm{V}$$
In the half-reaction $\ce{MnO4- + 4 H+ + 3 e- -> MnO2(s) + 2 H2O}$, four protons appear as reactants, so by the Nernst equation ($E = E^\circ - \dfrac{4}{3}(0.0592\;\mathrm{V})\,\mathrm{pH}$), raising $\mathrm{pH}$ from $0$ to $14$ drops the potential by $\dfrac{4}{3}(0.0592)(14) = 1.10\;\mathrm{V}$, matching $+1.69 - 1.10 = +0.59\;\mathrm{V}$ in base.`,
        },
        {
          id: 'chem-23-3-pp3',
          number: '23.3.3',
          title: String.raw`Proving the Frost Convex-Peak Disproportionation Criterion`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider three consecutive oxidation states $N_1 < N_2 < N_3$ with Frost vertical values $y_1, y_2, y_3$ (where $y_i = N_i E^\circ_i$). Prove algebraically that state $N_2$ spontaneously disproportionates into $N_1$ and $N_3$ if and only if the point $(N_2, y_2)$ lies strictly **above** the straight chord connecting $(N_1, y_1)$ and $(N_3, y_3)$.`,
          hintTex: String.raw`Show that $E^\circ(N_2 \to N_1) > E^\circ(N_3 \to N_2)$ is algebraically identical to $y_2 > y_1 + \dfrac{y_3 - y_1}{N_3 - N_1}(N_2 - N_1)$.`,
          solutionTex: String.raw`Spontaneous disproportionation of $N_2$ into $N_1$ (reduction) and $N_3$ (oxidation) requires:
$$E^\circ(N_2 \to N_1) > E^\circ(N_3 \to N_2) \iff \dfrac{y_2 - y_1}{N_2 - N_1} > \dfrac{y_3 - y_2}{N_3 - N_2}$$
Since both denominators are strictly positive ($N_2 - N_1 > 0$ and $N_3 - N_2 > 0$), cross-multiplying preserves the inequality:
$$(y_2 - y_1)(N_3 - N_2) > (y_3 - y_2)(N_2 - N_1)$$
Collecting all $y_2$ terms on the left gives $y_2(N_3 - N_1) > y_1(N_3 - N_2) + y_3(N_2 - N_1)$, and rewriting $N_3 - N_2 = (N_3 - N_1) - (N_2 - N_1)$ yields:
$$y_2 > y_1 + \left(\dfrac{y_3 - y_1}{N_3 - N_1}\right)(N_2 - N_1)$$
The right-hand side is precisely the height of the straight chord between $(N_1, y_1)$ and $(N_3, y_3)$ evaluated at $N_2$. Thus a species disproportionates if and only if it lies strictly above its neighbor chord.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Frost Diagram Slope Identity',
          formulaTex: String.raw`E^\circ(N_2 \to N_1) = \dfrac{(N E^\circ)_2 - (N E^\circ)_1}{N_2 - N_1}`,
          conditionNote: String.raw`Where $N_1, N_2$ are oxidation states and $N E^\circ = -\dfrac{\Delta G^\circ}{F}$; any point above its neighbor chord spontaneously disproportionates.`,
        },
        {
          name: 'Chromate-Dichromate Non-Redox Equilibrium',
          formulaTex: String.raw`\ce{2 CrO4^{2-}(yellow) + 2 H+ <=> Cr2O7^{2-}(orange) + H2O}`,
          conditionNote: String.raw`$\mathrm{pH}$-driven condensation with zero oxidation-state change ($\ce{Cr}$ stays $+6$).`,
        },
        {
          name: 'Aqueous Copper(I) Disproportionation',
          formulaTex: String.raw`\ce{2 Cu+(aq) <=> Cu(s) + Cu^{2+}(aq)}, \qquad E^\circ = +0.361\;\mathrm{V}, \quad K_{\mathrm{disp}} = 1.27 \times 10^6`,
          conditionNote: String.raw`Reversed by soft ligands ($\ce{CN-}$) or insoluble precipitates ($\ce{CuI, CuCl}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Treating $\ce{2 CrO4^{2-} + 2 H+ <=> Cr2O7^{2-} + H2O}$ as a redox reaction; both ions hold chromium strictly in the $+6$ oxidation state.`,
        String.raw`Assuming $\ce{MnO4-}$ always reduces to $\ce{Mn^{2+}}$ regardless of $\mathrm{pH}$; $\ce{Mn^{2+}}$ forms only in strong acid, whereas neutral/weakly basic solutions stop at brown $\ce{MnO2(s)}$ and concentrated base stops at green $\ce{MnO4^{2-}}$.`,
        String.raw`Reading vertical height on a Frost diagram as reduction potential; vertical height is $N E^\circ$ (proportional to $\Delta G^\circ$), whereas **slope** between two points gives $E^\circ$.`,
      ],
    },
    {
      id: 'chem-23-4',
      chapterNumber: 23,
      sectionCode: '23.4',
      title: String.raw`Heavier $4d/5d$ Metals, Quadruple Metal-Metal Bonds, and the $f$-Block (Lanthanides & Actinides)`,
      status: 'published',
      estimatedMinutes: 45,
      prerequisites: ['chem-11-4', 'chem-19-1', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table ($4d/5d$ & $f$-Block)',
          context: String.raw`Compare $4f$ lanthanides and $5f$ actinides alongside heavy $4d/5d$ transition series.`,
        },
        {
          pageId: 'molecular-orbitals',
          label: String.raw`MO Energy Diagrams & $\sigma, \pi, \delta$ Bonds`,
          context: String.raw`Review bonding/antibonding orbital symmetry underlying $\sigma^2 \pi^4 \delta^2$ quadruple metal-metal bonds.`,
        },
      ],
      learningObjectives: [
        String.raw`Analyze the chemistry of **heavy $4d/5d$ metals** (polyoxometalates of $\ce{Mo/W}$, noble platinum-group metals, aqua regia dissolution of $\ce{Au/Pt}$, and square-planar cisplatin).`,
        String.raw`Construct the $\sigma^2 \pi^4 \delta^2$ molecular orbital diagram of **quadruple metal-metal bonded** $\ce{[Re2Cl8]^{2-}}$ and explain why its **eclipsed $D_{4h}$ conformation** is direct structural proof of the $\delta$ bond.`,
        String.raw`Contrast **$4f$ lanthanides** (core-like $4f$ shielding, uniform $+3$ oxidation state with $\ce{Ce^{4+}}/\ce{Eu^{2+}}$ exceptions, sharp luminescence, spin-orbit magnetism $g_J\sqrt{J(J+1)}\;\mu_B$) against **$5f$ actinides** (early variable oxidation states like $\ce{UO2^{2+}}$).`,
      ],
      overviewTex: String.raw`Descending to the $4d$ and $5d$ rows transforms inorganic chemistry: higher oxidation states stabilize, metal-metal multiple bonds flourish (culminating in Cotton's landmark **quadruple bond** in $\ce{[Re2Cl8]^{2-}}$), and platinum-group metals anchor modern catalysis and medicine. Meanwhile, the inner-transition **$f$-block** separates into core-like $4f$ **lanthanides** (vital to lasers, $\ce{Nd2Fe14B}$ supermagnets, and $\ce{Gd^{3+}}$ MRI contrast agents) and radially extended $5f$ **actinides** powering nuclear fuel cycles.`,
      lectureBlocks: [
        {
          id: 'chem-23-4-b1',
          heading: String.raw`1. Heavy $4d/5d$ Chemistry: Polyoxometalates, Platinum-Group Metals, and Aqua Regia`,
          bodyTex: String.raw`Heavier $4d/5d$ transition metals differ from their $3d$ congeners in three signature ways:
- **Polyoxometalates ($\mathrm{POMs}$):** Unlike $\ce{CrO4^{2-}}$ (which stops at dimeric $\ce{Cr2O7^{2-}}$), acidifying aqueous molybdate ($\ce{MoO4^{2-}}$) or tungstate ($\ce{WO4^{2-}}$) expands coordination from $4$ to $6$ and condenses edge- and corner-sharing $\ce{MO6}$ octahedra into nanoscale clusters such as **heptamolybdate ($\ce{[Mo7O24]^{6-}}$)** and **Keggin heteropolyanions ($\ce{[PW12O40]^{3-}}$)** used in acid/oxidation catalysis.
- **Platinum-Group Metals ($\ce{Ru, Rh, Pd, Os, Ir, Pt}$) and Gold:** Extreme ionization energies and strong metallic bonding make these metals chemically noble. Gold resists both pure $\ce{HNO3}$ and pure $\ce{HCl}$, yet dissolves cleanly in **aqua regia** ($3:1$ conc. $\ce{HCl}:\ce{HNO3}$) because $\ce{Cl-}$ complexation into square-planar $\ce{[AuCl4]-}$ lowers the gold reduction potential from $+1.50\;\mathrm{V}$ to $+1.00\;\mathrm{V}$, bringing it within reach of $\ce{NO3-}$ oxidation:
$$\ce{Au(s) + 3 NO3-(aq) + 6 H+(aq) + 4 Cl-(aq) -> [AuCl4]-(aq) + 3 NO2(g) + 3 H2O(l)}$$
- **Medicinal Platinum Chemistry:** Because large $5d$ crystal-field splitting strongly favors low-spin $d^8$ square-planar $\ce{Pt(II)}$, **cisplatin ($\text{cis-}\ce{[Pt(NH3)2Cl2]}$)** loses its two cis $\ce{Cl-}$ ligands inside cells (where $[\ce{Cl-}]$ drops from $100$ to $4\;\mathrm{mmol\cdot L^{-1}}$) and cross-links adjacent guanine $\mathrm{N7}$ bases on $\mathrm{DNA}$, arresting tumor replication (the **trans** isomer cannot span adjacent bases and is inactive).`,
        },
        {
          id: 'chem-23-4-b2',
          heading: String.raw`2. Quadruple Metal-Metal Bonds: $\ce{[Re2Cl8]^{2-}}$ and $\delta$-Bond Symmetry`,
          bodyTex: String.raw`Whereas $3d$ metals rarely form strong metal-metal multiple bonds (their $3d$ orbitals are too compact), larger $4d/5d$ metals ($\ce{Mo, W, Tc, Re}$) form direct metal-metal **quadruple bonds** (discovered by F. A. Cotton in 1964 for deep-blue **$\ce{[Re2Cl8]^{2-}}$**).

In $\ce{[Re2Cl8]^{2-}}$, each $\ce{Re^{III}}$ center is **$d^4$** ($8$ metal $d$ electrons total across the dimer) coordinated to four $\ce{Cl-}$ ligands in the $xy$-plane (using $d_{x^2 - y^2}$ for $\ce{Re-Cl}$ $\sigma$-bonding). Bringing the two $\ce{ReCl4-}$ squares face-to-face along the $z$-axis overlaps the remaining four $5d$ orbitals on each $\ce{Re}$ into eight metal-metal MOs:
- **$d_{z^2} + d_{z^2}$:** One head-on **$\sigma$** bond (and $\sigma^*$).
- **$d_{xz} + d_{xz}$ and $d_{yz} + d_{yz}$:** Two side-by-side **$\pi$** bonds (and two $\pi^*$).
- **$d_{xy} + d_{xy}$:** One face-to-face four-lobe **$\delta$** bond (and $\delta^*$).

Populating the $8$ $d$ electrons in energy order ($\sigma < \pi < \delta < \delta^* < \pi^* < \sigma^*$) gives the ground configuration **$\sigma^2 \pi^4 \delta^2$**, yielding a formal **bond order of $4$**:
$$\mathrm{BO} = \dfrac{N_b - N_a}{2} = \dfrac{8 - 0}{2} = 4$$
where $N_b$ and $N_a$ are the numbers of metal-metal bonding and antibonding electrons. Two remarkable experimental facts prove the $\delta$ bond directly:
1. The $\ce{Re-Re}$ distance is extraordinarily short (**$224\;\mathrm{pm}$**, far shorter than $275\;\mathrm{pm}$ in metallic rhenium).
2. Despite severe $\ce{Cl\cdots Cl}$ steric repulsion, $\ce{[Re2Cl8]^{2-}}$ adopts an **eclipsed $D_{4h}$** conformation rather than staggered $D_{4d}$: rotating one $\ce{ReCl4}$ half by $45^\circ$ drives $d_{xy}$-$d_{xy}$ $\delta$-overlap to **zero** ($\propto \cos(2\theta)$), breaking the $\delta$ bond ($\approx 30\text{ to }50\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
        {
          id: 'chem-23-4-b3',
          heading: String.raw`3. The $f$-Block: Lanthanides ($4f$) vs. Actinides ($5f$)`,
          bodyTex: String.raw`**Lanthanides ($\ce{La}$ to $\ce{Lu}$, filling $4f^0 \to 4f^{14}$):** Because $4f$ orbitals lie buried **inside** the filled $5s^2 5p^6$ xenon-core shells, they barely interact with surrounding ligands. This single radial fact explains all of lanthanide chemistry:
- **Uniform $+3$ Oxidation State:** Almost every lanthanide forms hard ionic $\ce{Ln^{3+}}$ cations (high coordination numbers $8\text{ to }10$, $\ce{Ln-O}$ preference) whose chemistry is so uniform that ion-exchange chromatography is required to separate them. Two famous exceptions gain closed/half-filled $4f$ stability: **$\ce{Ce^{4+}}$** ($4f^0$, strong $1\;e^-$ analytical oxidant, $E^\circ(\ce{Ce^{4+}/Ce^{3+}}) = +1.72\;\mathrm{V}$ in $\ce{HClO4}$) and **$\ce{Eu^{2+}}$** ($4f^7$, mild reductant; also $\ce{Yb^{2+}}$, $4f^{14}$).
- **Sharp Luminescence & Unquenched Magnetism:** Shielded from ligand vibrations, $4f \to 4f$ transitions produce narrow atomic-like emission lines ($\ce{Eu^{3+}}$ red and $\ce{Tb^{3+}}$ green phosphors; $\ce{Nd^{3+}}$:$1064\;\mathrm{nm}$ YAG lasers; $\ce{Er^{3+}}$ fiber-optic amplifiers). Because ligand fields do *not* quench $4f$ orbital angular momentum, magnetic moments follow the **Russell-Saunders spin-orbit formula**:
$$\mu_{\mathrm{eff}} = g_J \sqrt{J(J + 1)}\;\mu_B, \qquad g_J = 1 + \dfrac{J(J + 1) + S(S + 1) - L(L + 1)}{2 J(J + 1)}$$
where $L$ is total orbital angular momentum, $S$ is total spin, $J$ is total angular momentum ($J = |L - S|$ for $< 4f^7$; $J = L + S$ for $> 4f^7$), and $g_J$ is the **Landé $g$-factor**. Unmatched orbital+spin moments power **$\ce{Nd2Fe14B}$** permanent supermagnets, while $4f^7$ **$\ce{Gd^{3+}}$** ($7$ unpaired spins, $L = 0$) accelerates proton relaxation as the premier clinical **MRI contrast agent** (chelated safely as $\ce{[Gd(DTPA)]^{2-}}$).

**Actinides ($\ce{Ac}$ to $\ce{Lr}$, filling $5f$):** All actinides are radioactive. Unlike buried $4f$ orbitals, early **$5f$ orbitals** ($\ce{Th, Pa, U, Np, Pu}$) extend farther radially and mix with $6d/7s$ to form covalent bonds across **multiple oxidation states** ($+3$ to $+7$), exemplified by the robust linear **uranyl cation ($\ce{[O=U=O]^{2+}}$, $\ce{U(+6)}$)** and volatile **$\ce{UF6}$** (sublimes at $56.5^\circ\mathrm{C}$ for gas-centrifuge $\ce{^{235}U}$ enrichment). Past curium ($\ce{Cm}$), contracting $5f$ orbitals turn core-like and actinides converge to uniform $+3$ lanthanide-like behavior.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-4-ex1',
          number: '23.4.1',
          title: String.raw`Bond Orders and Conformations of $\ce{[Re2Cl8]^{2-}}$, $\ce{[Re2Cl8]^{3-}}$, and $\ce{Mo2(O2CCH3)4}$`,
          promptTex: String.raw`Determine the metal oxidation state, total $d$-electron count, $\sigma/\pi/\delta$ configuration, and formal metal-metal bond order for (a) $\ce{[Re2Cl8]^{2-}}$, (b) one-electron reduced $\ce{[Re2Cl8]^{3-}}$, and (c) yellow molybdenum(II) acetate $\ce{Mo2(O2CCH3)4}$. Predict how the $\ce{Re-Re}$ bond length changes upon reducing $\ce{[Re2Cl8]^{2-}}$ to $\ce{[Re2Cl8]^{3-}}$.`,
          stepsNote: String.raw`Fill metal-metal MOs in order $\sigma^2 \pi^4 \delta^2 \delta^{*2} \pi^{*4} \sigma^{*2}$ and compute $\mathrm{BO} = \dfrac{N_b - N_a}{2}$.`,
          solutionTex: String.raw`- **(a) $\ce{[Re2Cl8]^{2-}}$:** Each $\ce{Re}$ is $+3$ (Group 7 $\implies d^4$), giving $8\;d$ electrons total $\implies \sigma^2 \pi^4 \delta^2 \implies \mathrm{BO} = \dfrac{8 - 0}{2} = 4$ (quadruple bond, eclipsed $D_{4h}$).
- **(b) $\ce{[Re2Cl8]^{3-}}$:** Adding $1\;e^-$ gives $9\;d$ electrons $\implies \sigma^2 \pi^4 \delta^2 \delta^{*1} \implies \mathrm{BO} = \dfrac{8 - 1}{2} = 3.5$. Populating the antibonding $\delta^*$ orbital weakens the $\delta$ bond and **lengthens** the $\ce{Re-Re}$ distance slightly (and makes the ion paramagnetic with $1$ unpaired electron).
- **(c) $\ce{Mo2(O2CCH3)4}$:** Four monoanionic bridging acetate ligands give $\ce{Mo(+2)}$ (Group 6 $\implies d^4$), so $8\;d$ electrons total $\implies \sigma^2 \pi^4 \delta^2 \implies \mathrm{BO} = 4$ (ultra-short $\ce{Mo-Mo}$ quadruple bond of $209\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-23-4-ex2',
          number: '23.4.2',
          title: String.raw`Spin-Orbit Magnetism in Lanthanides: $\ce{Gd^{3+}}$ ($4f^7$) vs. $\ce{Dy^{3+}}$ ($4f^9$)`,
          promptTex: String.raw`(a) For $\ce{Gd^{3+}}$ ($4f^7$, ground term $\ce{^8S_{7/2}}$: $S = \dfrac{7}{2}$, $L = 0$, $J = \dfrac{7}{2}$), compute $g_J$ and $\mu_{\mathrm{eff}}$ and show it equals the spin-only formula. (b) For $\ce{Dy^{3+}}$ ($4f^9$, ground term $\ce{^6H_{15/2}}$: $S = \dfrac{5}{2}$, $L = 5$, $J = \dfrac{15}{2}$), compute $g_J$ and $\mu_{\mathrm{eff}}$, showing why spin-only fails dramatically for heavy lanthanides.`,
          stepsNote: String.raw`Evaluate $g_J = 1 + \dfrac{J(J + 1) + S(S + 1) - L(L + 1)}{2 J(J + 1)}$ and $\mu_{\mathrm{eff}} = g_J \sqrt{J(J + 1)}\;\mu_B$.`,
          solutionTex: String.raw`(a) **$\ce{Gd^{3+}}$ ($S = \dfrac{7}{2}$, $L = 0$, $J = \dfrac{7}{2}$):**
$$g_J = 1 + \dfrac{J(J + 1) + J(J + 1) - 0}{2 J(J + 1)} = 2.000$$
$$\mu_{\mathrm{eff}}(\ce{Gd^{3+}}) = 2\sqrt{\dfrac{7}{2}\!\left(\dfrac{9}{2}\right)}\;\mu_B = \sqrt{63}\;\mu_B = 7.94\;\mu_B$$
Because $L = 0$ for half-filled $4f^7$, $\mu_{\mathrm{eff}}$ reduces identically to $\mu_{\mathrm{so}} = \sqrt{7(9)} = 7.94\;\mu_B$.

(b) **$\ce{Dy^{3+}}$ ($S = \dfrac{5}{2}$, $L = 5$, $J = \dfrac{15}{2}$):**
First compute $J(J + 1) = (7.5)(8.5) = 63.75$, $S(S + 1) = (2.5)(3.5) = 8.75$, and $L(L + 1) = (5)(6) = 30.00$:
$$g_J = 1 + \dfrac{63.75 + 8.75 - 30.00}{2(63.75)} = 1 + \dfrac{42.50}{127.50} = 1 + \dfrac{1}{3} = \dfrac{4}{3} = 1.333$$
$$\mu_{\mathrm{eff}}(\ce{Dy^{3+}}) = \left(\dfrac{4}{3}\right)\sqrt{63.75}\;\mu_B = 10.65\;\mu_B$$
By contrast, the spin-only formula with $n = 5$ predicts only $\sqrt{5(7)} = 5.92\;\mu_B$ (off by $4.7\;\mu_B$), proving that unquenched $4f$ orbital angular momentum ($L = 5$) dominates heavy lanthanide magnetism.`,
        },
        {
          id: 'chem-23-4-ex3',
          number: '23.4.3',
          title: String.raw`Cerium(IV) Redox Titration and Linear Uranyl ($\ce{UO2^{2+}}$) Bonding`,
          promptTex: String.raw`(a) A $25.00\;\mathrm{mL}$ sample of aqueous $\ce{Fe^{2+}}$ requires $32.50\;\mathrm{mL}$ of $0.0800\;\mathrm{mol\cdot L^{-1}}\;\ce{Ce(SO4)2}$ to reach equivalence ($\ce{Ce^{4+} + Fe^{2+} -> Ce^{3+} + Fe^{3+}}$). Calculate $[\ce{Fe^{2+}}]$ and explain why $\ce{Ce^{4+}}$ is often preferred over $\ce{MnO4-}$ in analytical redox titrations. (b) State the uranium oxidation state and geometry of the aqueous uranyl ion $\ce{UO2^{2+}}$.`,
          stepsNote: String.raw`$\ce{Ce^{4+} -> Ce^{3+}}$ is a clean single-step $1\;e^-$ reduction with no competing intermediate oxidation states.`,
          solutionTex: String.raw`(a) Because $\ce{Ce^{4+}}$ and $\ce{Fe^{2+}}$ react in an exact $1:1$ molar ratio:
$$[\ce{Fe^{2+}}] = \dfrac{(0.03250\;\mathrm{L})(0.0800\;\mathrm{mol\cdot L^{-1}})}{0.02500\;\mathrm{L}} = 0.1040\;\mathrm{mol\cdot L^{-1}}$$
Unlike $\ce{MnO4-}$ (which can form unwanted $\ce{MnO2}$ side precipitates and slowly decomposes in light), $\ce{Ce^{4+}}$ undergoes a single clean $1\;e^-$ reduction to colorless $\ce{Ce^{3+}}$ and remains indefinitely stable in acidic solution.
(b) In $\ce{UO2^{2+}}$, two $\ce{O^{2-}}$ oxo ligands leave uranium in the **$+6$** oxidation state ($5f^0$); strong $\ce{U-O}$ $\sigma$ and $\pi$ overlap involving both $5f$ and $6d$ orbitals locks $\ce{[O=U=O]^{2+}}$ into a remarkably rigid **linear ($180^\circ$)** geometry ($d_{\ce{U=O}} \approx 176\;\mathrm{pm}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-4-pp1',
          number: '23.4.1',
          title: String.raw`Identifying Stable Non-$+3$ Lanthanide Ions`,
          difficulty: 'Foundational',
          promptTex: String.raw`Write the $4f^n$ configurations of $\ce{Ce^{4+}}$, $\ce{Eu^{2+}}$, $\ce{Tb^{4+}}$, and $\ce{Yb^{2+}}$, and explain why these four specific non-$+3$ oxidation states are anomalously accessible among the lanthanides.`,
          hintTex: String.raw`Check which ions achieve empty ($4f^0$), half-filled ($4f^7$), or completely filled ($4f^{14}$) subshells.`,
          solutionTex: String.raw`- $\ce{Ce^{4+}}$: $[\mathrm{Xe}]4f^0$ (empty $4f$ shell)
- $\ce{Eu^{2+}}$: $[\mathrm{Xe}]4f^7$ (half-filled $4f$ shell, maximum exchange energy)
- $\ce{Tb^{4+}}$: $[\mathrm{Xe}]4f^7$ (half-filled $4f$ shell)
- $\ce{Yb^{2+}}$: $[\mathrm{Xe}]4f^{14}$ (completely filled $4f$ shell)

All four gain large extra exchange/closed-shell stabilization relative to neighboring lanthanides.`,
        },
        {
          id: 'chem-23-4-pp2',
          number: '23.4.2',
          title: String.raw`Predicting Metal-Metal Bond Order in $\ce{[Os2Cl8]^{2-}}$ vs. $\ce{[Re2Cl8]^{2-}}$`,
          difficulty: 'Standard',
          promptTex: String.raw`Count the metal $d$ electrons in $\ce{[Os2Cl8]^{2-}}$ ($\ce{Os}$ is Group 8), write its $\sigma/\pi/\delta$ configuration, compute its metal-metal bond order, and predict whether $\ce{[Os2Cl8]^{2-}}$ adopts an eclipsed ($D_{4h}$) or staggered ($D_{4d}$) geometry.`,
          hintTex: String.raw`Each $\ce{Os(+3)}$ is $d^5$, giving $10$ metal $d$ electrons total.`,
          solutionTex: String.raw`Two $\ce{Os(+3)}$ centers supply $2 \times 5 = 10\;d$ electrons:
$$\sigma^2 \pi^4 \delta^2 \delta^{*2} \implies \mathrm{BO} = \dfrac{8 - 2}{2} = 3$$
Because both $\delta$ and $\delta^*$ are completely filled, the net $\delta$-bond order is **zero**; with no $\delta$-bond rotational barrier left, $\ce{Cl\cdots Cl}$ steric repulsion twists $\ce{[Os2Cl8]^{2-}}$ cleanly into a **staggered ($D_{4d}$)** conformation (confirmed crystallographically).`,
        },
        {
          id: 'chem-23-4-pp3',
          number: '23.4.3',
          title: String.raw`Angular Dependence of $\delta$-Bond Overlap and Eclipsed $D_{4h}$ Preference`,
          difficulty: 'Derivation',
          promptTex: String.raw`In the $xy$-plane, the angular function of a $d_{xy}$ orbital varies as $\psi_1(\phi) \propto \sin(2\phi)$. If the second metal's $d_{xy}$ orbital is twisted by a dihedral angle $\theta$ around the $z$-axis ($\psi_2(\phi) \propto \sin(2(\phi - \theta))$), evaluate the angular overlap integral $S_\delta(\theta) \propto \int_0^{2\pi} \sin(2\phi)\sin(2(\phi - \theta))\,d\phi$ to prove $S_\delta(\theta) = S_\delta(0)\cos(2\theta)$, and find the exact twist angle $\theta$ where the $\delta$ bond vanishes.`,
          hintTex: String.raw`Use $\sin(2(\phi - \theta)) = \sin(2\phi)\cos(2\theta) - \cos(2\phi)\sin(2\theta)$ and orthogonality of $\sin(2\phi)$ and $\cos(2\phi)$ on $[0, 2\pi]$.`,
          solutionTex: String.raw`Expanding $\sin(2\phi - 2\theta) = \sin(2\phi)\cos(2\theta) - \cos(2\phi)\sin(2\theta)$:
$$S_\delta(\theta) \propto \cos(2\theta)\int_0^{2\pi} \sin^2(2\phi)\,d\phi - \sin(2\theta)\int_0^{2\pi} \sin(2\phi)\cos(2\phi)\,d\phi$$
Because $\int_0^{2\pi} \sin^2(2\phi)\,d\phi = \pi$ and $\int_0^{2\pi} \sin(2\phi)\cos(2\phi)\,d\phi = 0$:
$$S_\delta(\theta) = S_\delta(0)\cos(2\theta)$$
At the **eclipsed** geometry ($\theta = 0^\circ$), $\cos(0^\circ) = 1$ maximizes $\delta$-bonding; at the **staggered** $D_{4d}$ geometry ($\theta = 45^\circ$), $\cos(90^\circ) = 0$, destroying the $\delta$ bond completely.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Quadruple Bond Configuration & Angular Overlap',
          formulaTex: String.raw`\sigma^2 \pi^4 \delta^2 \implies \mathrm{BO} = \dfrac{N_b - N_a}{2} = 4, \qquad S_\delta(\theta) = S_\delta(0)\cos(2\theta)`,
          conditionNote: String.raw`Where $N_b, N_a$ are metal-metal bonding and antibonding electrons and $\theta$ is the twist angle; $\delta$-overlap forces eclipsed $D_{4h}$ ($\theta = 0^\circ$) geometry in $\ce{[Re2Cl8]^{2-}}$.`,
        },
        {
          name: 'Lanthanide Spin-Orbit Magnetic Moment',
          formulaTex: String.raw`\mu_{\mathrm{eff}} = g_J \sqrt{J(J + 1)}\;\mu_B, \qquad g_J = 1 + \dfrac{J(J + 1) + S(S + 1) - L(L + 1)}{2 J(J + 1)}`,
          conditionNote: String.raw`Where $L$, $S$, and $J$ are total orbital, spin, and total angular momentum quantum numbers, and $g_J$ is the Landé $g$-factor.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the spin-only formula $\sqrt{n(n+2)}\;\mu_B$ to heavy lanthanides like $\ce{Dy^{3+}}$ or $\ce{Ho^{3+}}$; shielded $4f$ orbitals retain unquenched orbital angular momentum $L$, so $\mu_{\mathrm{eff}} = g_J\sqrt{J(J+1)}\;\mu_B$ is required (only $4f^7$ $\ce{Gd^{3+}}$ has $L = 0$).`,
        String.raw`Thinking $\ce{[Re2Cl8]^{2-}}$ is eclipsed because of small chlorines; $\ce{Cl\cdots Cl}$ repulsion actually favors staggered $D_{4d}$, and only the $\delta$-bond energy ($\propto \cos(2\theta)$) locks the ion into eclipsed $D_{4h}$.`,
        String.raw`Expecting lanthanides and actinides to have identical oxidation-state ranges; while $4f$ lanthanides stay locked near $+3$, early $5f$ actinides ($\ce{U, Np, Pu}$) exhibit rich covalent $+4, +5, +6, +7$ chemistry.`,
      ],
    },
    {
      id: 'chem-23-5',
      chapterNumber: 23,
      sectionCode: '23.5',
      title: 'Organometallic Bonding: The 18-Electron Rule, Metal Carbonyls, Metallocenes, and Dewar-Chatt-Duncanson Backbonding',
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-11-4', 'chem-23-1'],
      toolConnections: [
        {
          pageId: 'dewar-chatt-duncanson',
          label: 'Dewar-Chatt-Duncanson (η2-Alkene) Model',
          context: String.raw`Visualize synergistic $\pi \to d_\sigma$ donation and $d_\pi \to \pi^*$ backbonding lengthening $\ce{C=C}$ and lowering $\tilde{\nu}(\ce{CO})$.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '3-4',
          sectionCode: '3.4',
          label: 'Two-State Orbital Diagonalization',
          context: String.raw`Model synergistic ligand-to-metal $\sigma$-donation and metal-to-ligand $\pi^*$-backbonding via $2 \times 2$ orbital mixing.`,
        },
      ],
      learningObjectives: [
        String.raw`Master both the **neutral-ligand** and **ionic (oxidation-state)** electron-counting methods for the **18-electron rule**, including hapticities ($\eta^2, \eta^3, \eta^5, \eta^6$), bridging ligands ($\mu_2, \mu_3$), metal-metal bonds ($N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}$), and $16\;e^-$ square-planar $d^8$ complexes.`,
        String.raw`Apply the **Dewar-Chatt-Duncanson ($\mathrm{DCD}$) model** to metal carbonyls ($\ce{M-CO}$) and $\eta^2$-alkene complexes (Zeise's salt), diagnosing $d_\pi \to \pi^*$ backbonding directly from infrared $\tilde{\nu}(\ce{CO})$ shifts and $\ce{C=C}$ bond lengths.`,
        String.raw`Compare sandwich **metallocenes** (ferrocene $18\;e^-$ vs. cobaltocene $19\;e^-$ and nickelocene $20\;e^-$) and apply **Roald Hoffmann's isolobal analogy** to map organometallic fragments onto organic radicals.`,
      ],
      overviewTex: String.raw`**Organometallic chemistry** investigates compounds containing direct metal-carbon ($\ce{M-C}$) bonds. Filling all nine transition-metal valence orbitals ($1\;ns + 3\;np + 5\;(n-1)d$) gives the **18-electron rule**, the $d$-block counterpart to the main-group octet rule. Because transition metals simultaneously possess empty acceptor orbitals and filled $d_\pi$ donor orbitals, they form **synergistic Dewar-Chatt-Duncanson bonds** with $\ce{CO}$, alkenes, and aromatic rings that cannot exist in main-group chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-23-5-b1',
          heading: String.raw`1. The 18-Electron Rule, Hapticity, and Metal-Metal Bond Counting`,
          bodyTex: String.raw`To count total valence electrons $N_e$ unambiguously without double-counting charges, always use *one* consistent method:
- **Neutral-Ligand Method:** Take the neutral metal's group number $N_{\mathrm{val}}(M)$, add the neutral-ligand electron donations, and subtract overall complex charge $q$ ($+1$ for anionic $-1$ charge):
$$N_e = N_{\mathrm{val}}(M) + \sum N_{\mathrm{neutral}}(L) - q$$
  - Neutral **$2\;e^-$ L-type donors:** $\ce{CO}$, $\ce{PR3}$, $\ce{NH3}$, $\eta^2$-alkenes ($\ce{C2H4}$).
  - Neutral **$1\;e^-$ X-type radicals:** $\ce{H}$, $\ce{Cl}$, $\ce{CH3}$, $\eta^1$-alkyls.
  - **Polyhapto $\eta^h$ $\pi$-ligands** ($h$ = number of contiguous carbons bound to $M$): $\eta^3$-allyl ($3\;e^-$ neutral / $4\;e^-$ anionic), $\eta^5$-cyclopentadienyl ($\mathrm{Cp}$, $\ce{C5H5}$: $5\;e^-$ neutral / $6\;e^-$ as $\mathrm{Cp}^-$), $\eta^6$-benzene ($\ce{C6H6}$: $6\;e^-$).
  - **Nitrosyl ($\ce{NO}$):** Linear $\ce{M-N-O}$ donates **$3\;e^-$** neutral ($\ce{NO+}$ ionic); bent $\ce{M-N-O}$ donates **$1\;e^-$** neutral ($\ce{NO-}$ ionic).
- **Metal-Metal Bonds in Polynuclear Carbonyls:** For a cluster of $n$ identical metal centers with total non-M-M valence electron sum $N_{\mathrm{tot}}$ (metal valence + all ligands $-$ charge), each $2\mathrm{c}$-$2\mathrm{e}$ $\ce{M-M}$ bond contributes $2$ electrons to the total count ($1$ per metal), giving the total number of metal-metal bonds $N_{\mathrm{M-M}}$:
$$N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}$$
- **Key $16\;e^-$ Exception:** Late square-planar **$d^8$** complexes ($\ce{Rh(I), Ir(I), Pd(II), Pt(II), Au(III)}$, e.g., Zeise's salt $\ce{[PtCl3(\eta^2-C2H4)]-}$ and Wilkinson's catalyst $\ce{RhCl(PPh3)3}$) leave the high-energy $d_{x^2 - y^2}$ orbital empty and stabilize cleanly at **$16\;e^-$** (making them prime sites for catalytic oxidative addition to $18\;e^-$).`,
        },
        {
          id: 'chem-23-5-b2',
          heading: String.raw`2. Dewar-Chatt-Duncanson (DCD) Synergistic Bonding and $\mathrm{IR}$ $\tilde{\nu}(\ce{CO})$ Diagnostics`,
          bodyTex: String.raw`Carbon monoxide ($\ce{CO}$) is a weak Lewis base toward $\ce{H+}$ or $\ce{BF3}$, yet binds electron-rich zero-valent metals ($\ce{Ni(CO)4}$, $\ce{Fe(CO)5}$, $\ce{Cr(CO)6}$) with extraordinary strength via **synergistic Dewar-Chatt-Duncanson bonding**:
- **Step 1 ($\sigma$-donation):** The carbon-centered lone-pair $\mathrm{HOMO}$ of $\ce{CO}$ (or filled $\pi_{\ce{C=C}}$ orbital of an $\eta^2$-alkene) donates electron density into an empty metal $d_\sigma$ orbital.
- **Step 2 ($\pi$-backbonding):** Filled metal $d_\pi$ orbitals ($d_{xz}, d_{yz}$) donate electron density back into the ligand's empty **$\pi^*$ antibonding** orbital.

The two effects reinforce each other (**synergism**): $\sigma$-donation lowers excess electron buildup on the ligand, while $\pi$-backbonding relieves negative charge buildup on the low-valent metal. Crucially, populating $\pi^*(\ce{CO})$ strengthens and shortens the $\ce{M-C}$ bond while **weakening and lengthening the $\ce{C-O}$ bond**, lowering the infrared stretching wavenumber $\tilde{\nu}(\ce{CO})$ below free $\ce{CO}$ ($2143\;\mathrm{cm^{-1}}$):
$$\text{More electron-rich } M \implies \text{stronger } d_\pi \to \pi^*(\ce{CO}) \text{ backbonding} \implies \text{lower } \tilde{\nu}(\ce{CO})$$
- **Charge effect (isoelectronic $18\;e^-$ series):** $[\ce{V(CO)6}]-$ ($1858\;\mathrm{cm^{-1}}$) $<$ $\ce{Cr(CO)6}$ ($2000\;\mathrm{cm^{-1}}$) $<$ $[\ce{Mn(CO)6}]+$ ($2090\;\mathrm{cm^{-1}}$) $<$ free $\ce{CO}$ ($2143\;\mathrm{cm^{-1}}$).
- **Bridging $\mu_2$- and $\mu_3$-$\ce{CO}$:** Sharing a $\ce{CO}$ across two or three metals funnels more $d_\pi$ density into $\pi^*(\ce{CO})$, dropping $\tilde{\nu}(\ce{CO})$ sharply from terminal ($1850\text{ to }2120\;\mathrm{cm^{-1}}$) to $\mu_2$-bridging ($1720\text{ to }1850\;\mathrm{cm^{-1}}$) and $\mu_3$-capping ($< 1720\;\mathrm{cm^{-1}}$).
- **$\eta^2$-Alkenes (Zeise's salt $\ce{K[PtCl3(\eta^2-C2H4)]}$):** Backbonding into $\pi^*(\ce{C=C})$ lengthens the ethylene bond from $133.7\;\mathrm{pm}$ to $137.5\;\mathrm{pm}$ and bends the four $\ce{H}$ atoms away from platinum; extreme backbonding on electron-rich $\ce{Pt(0)}$ converts an alkene into a **metallacyclopropane**.`,
        },
        {
          id: 'chem-23-5-b3',
          heading: String.raw`3. Metallocenes, Metal Carbenes, and Hoffmann's Isolobal Analogy`,
          bodyTex: String.raw`**Metallocenes ($\ce{M(\eta^5-C5H5)2}$):** The 1951 discovery of orange, air-stable, volatile **ferrocene ($\ce{Fe(\eta^5-C5H5)2}$, $18\;e^-$)** launched modern organometallic chemistry. Its two planar aromatic $\mathrm{Cp}^-$ rings sandwich $\ce{Fe^{2+}}$ symmetrically, undergoing electrophilic aromatic substitution (Friedel-Crafts acylation) even faster than benzene. Moving right across the $3d$ row pushes extra electrons into metal-ring **antibonding $e_{1g}^*$** orbitals:
- **Ferrocene ($\ce{FeCp2}$, $18\;e^-$):** Diamagnetic, $d_{\ce{Fe-C}} = 206\;\mathrm{pm}$, benchmark electrochemical reference ($\ce{Fc+/Fc}$).
- **Cobaltocene ($\ce{CoCp2}$, $19\;e^-$):** $1$ antibonding $e_{1g}^*$ electron makes it a potent, clean one-electron reducing agent that eagerly oxidizes to $18\;e^-$ cobaltocenium ($\ce{[CoCp2]+}$).
- **Nickelocene ($\ce{NiCp2}$, $20\;e^-$):** $2$ unpaired antibonding electrons (paramagnetic, $d_{\ce{Ni-C}} = 220\;\mathrm{pm}$), easily slips from $\eta^5$ to $\eta^3$ and reacts rapidly.

**Isolobal Analogy (Roald Hoffmann, 1981 Nobel Prize):** Two fragments are **isolobal** ($\longleftrightarrow$) when their frontier orbitals share the same number, symmetry, approximate energy, and electron occupancy. Removing $1, 2,$ or $3$ ligands from an $18\;e^-$ octahedral $\ce{ML6}$ complex mirrors removing $\ce{H}$ atoms from $8\;e^-$ $\ce{CH4}$:
$$\ce{Mn(CO)5}\;(17\;e^-) \longleftrightarrow \ce{CH3\cdot}\;(7\;e^-), \qquad \ce{Fe(CO)4}\;(16\;e^-) \longleftrightarrow \ce{CH2}\;(6\;e^-), \qquad \ce{Co(CO)3}\;(15\;e^-) \longleftrightarrow \ce{CH}\;(5\;e^-)$$
This immediately explains why $\ce{Mn(CO)5}$ dimerizes into $\ce{Mn2(CO)10}$ (just as $\ce{CH3\cdot}$ dimerizes into ethane $\ce{C2H6}$) and why $\ce{Co4(CO)12}$ forms a tetrahedron (just like tetrahedrane $\ce{C4H4}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-5-ex1',
          number: '23.5.1',
          title: String.raw`18-Electron Counting in Carbonyls, Ferrocene, Zeise's Salt, and $\ce{Mn2(CO)10}$`,
          promptTex: String.raw`Determine the total valence electron count (using *both* neutral-ligand and ionic/oxidation-state conventions) and formal metal oxidation state for (a) $\ce{Cr(CO)6}$, (b) $\ce{Fe(\eta^5-C5H5)2}$ (ferrocene), (c) $\ce{[PtCl3(\eta^2-C2H4)]-}$ (Zeise's anion), and (d) $\ce{Mn2(CO)10}$ (determining the $\ce{Mn-Mn}$ bond order).`,
          stepsNote: String.raw`Both neutral and ionic counting *must* always produce the exact same total electron count $N_e$.`,
          solutionTex: String.raw`- **(a) $\ce{Cr(CO)6}$:**
  - Neutral: $6\;(\ce{Cr}) + 6(2) = 18\;e^-$.
  - Ionic: $\ce{Cr(0)}\;(d^6) + 6(2) = 18\;e^-$ (oxidation state $0$).
- **(b) $\ce{Fe(\eta^5-C5H5)2}$:**
  - Neutral: $8\;(\ce{Fe}) + 2(5) = 18\;e^-$.
  - Ionic: Two $\ce{C5H5-}$ ($6\;e^-$ each) leave $\ce{Fe(+2)}\;(d^6)$: $6 + 2(6) = 18\;e^-$.
- **(c) $\ce{[PtCl3(\eta^2-C2H4)]-}$:**
  - Neutral: $10\;(\ce{Pt}) + 3(1) + 1(2) - (-1) = 16\;e^-$.
  - Ionic: Three $\ce{Cl-}$ ($2\;e^-$ each) + overall $-1$ charge leave $\ce{Pt(+2)}\;(d^8)$: $8 + 3(2) + 1(2) = 16\;e^-$ (classic square-planar $d^8$ $16\;e^-$ complex).
- **(d) $\ce{Mn2(CO)10}$ ($n = 2$):**
  - Total non-M-M electrons: $N_{\mathrm{tot}} = 2(7) + 10(2) = 34\;e^-$.
  - Metal-metal bonds: $N_{\mathrm{M-M}} = \dfrac{18(2) - 34}{2} = \dfrac{2}{2} = 1$ single $\ce{Mn-Mn}$ bond (giving each $\ce{Mn}$ exactly $18\;e^-$).`,
        },
        {
          id: 'chem-23-5-ex2',
          number: '23.5.2',
          title: String.raw`Ranking Infrared $\tilde{\nu}(\ce{CO})$ Stretching Frequencies via $\mathrm{DCD}$ Backbonding`,
          promptTex: String.raw`Rank the $\mathrm{IR}$ $\tilde{\nu}(\ce{CO})$ stretching wavenumbers from lowest to highest in each series and justify via Dewar-Chatt-Duncanson backbonding: (a) $[\ce{V(CO)6}]-$, $\ce{Cr(CO)6}$, $[\ce{Mn(CO)6}]+$, and free $\ce{CO}$; (b) $\ce{Mo(CO)3(PF3)3}$, $\ce{Mo(CO)3(PPh3)3}$, and $\ce{Mo(CO)3(PMe3)3}$.`,
          stepsNote: String.raw`Stronger $\sigma$-donor / weaker $\pi$-acceptor ancillary ligands make the metal more electron-rich, boosting $d_\pi \to \pi^*(\ce{CO})$ backbonding and lowering $\tilde{\nu}(\ce{CO})$.`,
          solutionTex: String.raw`(a) **Isoelectronic $18\;e^-$ hexacarbonyls:** Moving from $-1$ to $+1$ shrinks the metal $d_\pi$ orbitals and lowers their energy, steadily reducing $d_\pi \to \pi^*(\ce{CO})$ backdonation:
$$[\ce{V(CO)6}]-\;(1858\;\mathrm{cm^{-1}}) < \ce{Cr(CO)6}\;(2000\;\mathrm{cm^{-1}}) < [\ce{Mn(CO)6}]+\;(2090\;\mathrm{cm^{-1}}) < \ce{CO}\;(2143\;\mathrm{cm^{-1}})$$
(b) **Ancillary phosphine ligand effect:** $\ce{PMe3}$ is a strong $\sigma$-donor and poor $\pi$-acceptor, pumping electron density onto $\ce{Mo}$ for maximal backbonding into $\ce{CO}$. Conversely, electronegative $\ce{PF3}$ is a fierce $\pi$-acceptor (comparable to $\ce{CO}$) that competes with $\ce{CO}$ for $\ce{Mo}\;d_\pi$ density:
$$\ce{Mo(CO)3(PMe3)3} < \ce{Mo(CO)3(PPh3)3} < \ce{Mo(CO)3(PF3)3}$$`,
        },
        {
          id: 'chem-23-5-ex3',
          number: '23.5.3',
          title: String.raw`Predicting Metal-Metal Bond Counts in Polynuclear Carbonyl Clusters`,
          promptTex: String.raw`Assuming each metal center satisfies the $18$-electron rule, calculate the total number of metal-metal bonds $N_{\mathrm{M-M}}$ and the number of metal-metal bonds per metal atom in (a) $\ce{Co2(CO)8}$, (b) $\ce{Os3(CO)12}$, and (c) $\ce{Ir4(CO)12}$.`,
          stepsNote: String.raw`Apply $N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}$; remember that each bridging $\mu_2$-$\ce{CO}$ still donates $2\;e^-$ total to the cluster.`,
          solutionTex: String.raw`- **(a) $\ce{Co2(CO)8}$ ($n = 2$, $\ce{Co}$ = Group 9):**
$$N_{\mathrm{tot}} = 2(9) + 8(2) = 34 \implies N_{\mathrm{M-M}} = \dfrac{18(2) - 34}{2} = 1\text{ single }\ce{Co-Co}\text{ bond}$$
- **(b) $\ce{Os3(CO)12}$ ($n = 3$, $\ce{Os}$ = Group 8):**
$$N_{\mathrm{tot}} = 3(8) + 12(2) = 48 \implies N_{\mathrm{M-M}} = \dfrac{18(3) - 48}{2} = 3\text{ }\ce{Os-Os}\text{ bonds}$$
Three bonds among $3$ atoms form an equilateral **triangle** ($2$ bonds per $\ce{Os}$).
- **(c) $\ce{Ir4(CO)12}$ ($n = 4$, $\ce{Ir}$ = Group 9):**
$$N_{\mathrm{tot}} = 4(9) + 12(2) = 60 \implies N_{\mathrm{M-M}} = \dfrac{18(4) - 60}{2} = 6\text{ }\ce{Ir-Ir}\text{ bonds}$$
Six bonds among $4$ atoms form a regular **tetrahedron** ($3$ bonds per $\ce{Ir}$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-5-pp1',
          number: '23.5.1',
          title: String.raw`Predicting Stable Organometallic Stoichiometry via the 18-Electron Rule`,
          difficulty: 'Foundational',
          promptTex: String.raw`Determine the integer $x$ or charge $q$ required to satisfy the $18$-electron rule in each complex: (a) $\ce{Fe(CO)_x}$, (b) $\ce{Mn(\eta^5-C5H5)(CO)_x}$, (c) $\ce{[Co(CO)4]^q}$, and (d) $\ce{Cr(\eta^6-C6H6)_x}$.`,
          hintTex: String.raw`Use Group numbers $\ce{Cr} = 6$, $\ce{Mn} = 7$, $\ce{Fe} = 8$, $\ce{Co} = 9$.`,
          solutionTex: String.raw`- (a) $8 + 2x = 18 \implies x = 5$ ($\ce{Fe(CO)5}$, trigonal bipyramidal).
- (b) $7 + 5 + 2x = 18 \implies x = 3$ ($\ce{Mn(\eta^5-C5H5)(CO)3}$, three-legged piano stool).
- (c) $9 + 4(2) - q = 18 \implies q = -1$ ($\ce{[Co(CO)4]-}$, tetrahedral).
- (d) $6 + 6x = 18 \implies x = 2$ ($\ce{Cr(\eta^6-C6H6)2}$, bis(benzene)chromium sandwich).`,
        },
        {
          id: 'chem-23-5-pp2',
          number: '23.5.2',
          title: String.raw`Linear vs. Bent Nitrosyl ($\ce{NO}$) Counting`,
          difficulty: 'Standard',
          promptTex: String.raw`Determine whether the $\ce{NO}$ ligand in $18$-electron $\ce{Co(CO)3(NO)}$ is linear ($3\;e^-$ neutral donor) or bent ($1\;e^-$ neutral donor), and identify the isoelectronic main-group or metal-carbonyl analogue.`,
          hintTex: String.raw`Compute $9\;(\ce{Co}) + 3(2) + N_{\mathrm{NO}} = 18$.`,
          solutionTex: String.raw`$$9 + 3(2) + N_{\mathrm{NO}} = 18 \implies N_{\mathrm{NO}} = 3\;e^-$$
Therefore $\ce{NO}$ binds in a **linear** ($\ce{Co-N-O} \approx 180^\circ$) geometry (formally $\ce{NO+}$), making tetrahedral $\ce{Co(CO)3(NO)}$ directly isoelectronic with $\ce{Ni(CO)4}$.`,
        },
        {
          id: 'chem-23-5-pp3',
          number: '23.5.3',
          title: String.raw`Deriving the Polynuclear Metal-Metal Bond Formula`,
          difficulty: 'Derivation',
          promptTex: String.raw`For a cluster of $n$ transition-metal atoms with total non-M-M valence electrons $N_{\mathrm{tot}}$ and $N_{\mathrm{M-M}}$ two-center two-electron metal-metal bonds, show why summing the $18$-electron count around all $n$ metals counts each shared $\ce{M-M}$ bond twice, and derive $N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}$.`,
          hintTex: String.raw`Each $\ce{M-M}$ bond contributes $1$ additional shared electron to *each* of the two bonded metals ($+2$ to the cluster sum).`,
          solutionTex: String.raw`If every metal atom attains an $18$-electron configuration, the sum of individual valence electron counts across all $n$ metals must equal $18n$.
Each metal-metal bond shares $1$ electron from metal A with metal B and $1$ electron from metal B with metal A, adding $2$ electrons to the summed individual electron counts beyond $N_{\mathrm{tot}}$:
$$18n = N_{\mathrm{tot}} + 2 N_{\mathrm{M-M}}$$
Solving for $N_{\mathrm{M-M}}$ immediately yields:
$$N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}$$
(Note: for large deltahedral clusters of $n \ge 5$ metals, delocalized Wade-Mingos skeletal counting replaces localized $2\mathrm{c}$-$2\mathrm{e}$ edges.)`,
        },
      ],
      formulaSheet: [
        {
          name: '18-Electron Rule (Neutral Counting)',
          formulaTex: String.raw`N_e = N_{\mathrm{val}}(M) + \sum N_{\mathrm{neutral}}(L) - q`,
          conditionNote: String.raw`Where $N_{\mathrm{val}}(M)$ is the metal group number, $N_{\mathrm{neutral}}(L)$ is each ligand's neutral donation, and $q$ is total ionic charge; square-planar $d^8$ complexes prefer $16\;e^-$.`,
        },
        {
          name: String.raw`Metal-Metal Bond Count in $18\;e^-$ Clusters`,
          formulaTex: String.raw`N_{\mathrm{M-M}} = \dfrac{18n - N_{\mathrm{tot}}}{2}`,
          conditionNote: String.raw`Where $n$ is the number of metal centers and $N_{\mathrm{tot}}$ is the total metal + ligand valence electron count adjusted for charge.`,
        },
      ],
      commonMistakes: [
        String.raw`Mixing neutral and ionic electron-counting rules (e.g., counting $\ce{Cl-}$ as $2\;e^-$ while still using neutral $\ce{Pt} = 10\;e^-$ without subtracting $+1$ from $\ce{Pt}$'s oxidation state); always pick *one* convention and stay strictly inside it.`,
        String.raw`Thinking stronger metal-to-$\ce{CO}$ backbonding increases $\tilde{\nu}(\ce{CO})$; backbonding populates the **antibonding** $\pi^*(\ce{CO})$ orbital, which **weakens** $\ce{C-O}$ and **lowers** $\tilde{\nu}(\ce{CO})$.`,
        String.raw`Assuming every organometallic complex must have $18\;e^-$; square-planar $d^8$ complexes ($\ce{Rh(I), Ir(I), Pd(II), Pt(II)}$) are thermodynamically stable at **$16\;e^-$**.`,
      ],
    },
    {
      id: 'chem-23-6',
      chapterNumber: 23,
      sectionCode: '23.6',
      title: 'Organometallic Reaction Mechanisms and Industrial Transition-Metal Catalysis',
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-14-4', 'chem-15-3', 'chem-23-5'],
      toolConnections: [
        {
          pageId: 'dewar-chatt-duncanson',
          label: 'Dewar-Chatt-Duncanson Alkene Activation',
          context: String.raw`Connect $\eta^2$-alkene coordination and $\pi^*$ activation to Wilkinson hydrogenation and Ziegler-Natta polymerization.`,
        },
      ],
      learningObjectives: [
        String.raw`Classify the core elementary steps of organometallic reactivity (**ligand dissociation**, **oxidative addition**, **reductive elimination**, **1,1- and 1,2-migratory insertion**, and **$\beta$-hydride elimination**) by their exact changes in electron count ($\Delta N_e$), oxidation state ($\Delta\mathrm{OS}$), and coordination number ($\Delta\mathrm{CN}$).`,
        String.raw`Trace complete catalytic cycles for **Wilkinson's alkene hydrogenation**, the **Monsanto/Cativa acetic acid process**, **$\ce{Pd(0)}$ Suzuki-Miyaura cross-coupling**, and **Grubbs olefin metathesis**.`,
        String.raw`Explain the **Sabatier volcano principle**, **Ziegler-Natta stereoregular alkene polymerization**, and quantitative catalyst efficiency metrics (**turnover number $\mathrm{TON}$** and **turnover frequency $\mathrm{TOF}$**).`,
      ],
      overviewTex: String.raw`Over $85\%$ of all manufactured chemicals and pharmaceuticals pass through at least one **transition-metal-catalyzed** step. Rather than forcing high-barrier concerted main-group reactions, transition metals break catalytic transformations into low-barrier elementary organometallic steps that shuttle smoothly between **$16\;e^-$** and **$18\;e^-$** intermediates, unlocking extraordinary chemo-, regio-, and stereoselectivity.`,
      lectureBlocks: [
        {
          id: 'chem-23-6-b1',
          heading: String.raw`1. Fundamental Elementary Steps of Organometallic Catalysis`,
          bodyTex: String.raw`Virtually every homogeneous catalytic cycle is assembled from five reversible elementary reactions with strict electron-count and coordination-number bookkeeping:

$$\begin{array}{lllll}
\hline
\textbf{Elementary Step} & \textbf{Prototypical Reaction} & \Delta N_e & \Delta\mathrm{OS} & \Delta\mathrm{CN} \\
\hline
\text{Ligand Dissociation} & \ce{L}_n\ce{M-L -> L}_n\ce{M + L} & -2 & 0 & -1 \\
\text{Oxidative Addition (OA)} & \ce{L}_n\ce{M + A-B -> L}_n\ce{M(A)(B)} & +2 & +2 & +2 \\
\text{Reductive Elimination (RE)} & \ce{L}_n\ce{M(A)(B) -> L}_n\ce{M + A-B} & -2 & -2 & -2 \\
\text{Migratory Insertion (MI)} & \ce{M(R)(CO) -> M(C(O)R)} & -2 & 0 & -1 \\
\beta\text{-Hydride Elimination} & \ce{M-CH2CH2R -> M(H)(\eta^2-CH2=CHR)} & +2 & 0 & +1 \\
\hline
\end{array}$$

- **Oxidative Addition ($\mathrm{OA}$) & Reductive Elimination ($\mathrm{RE}$):** $\mathrm{OA}$ requires an electron-rich, coordinatively unsaturated metal (typically $16\;e^-$ $\ce{Rh(I), Ir(I), Pd(0)}$) with at least two accessible valence electrons to cleave $\ce{H-H}$, $\ce{C-X}$, or $\ce{CH3-I}$, forming an $18\;e^-$ complex ($\Delta\mathrm{OS} = +2$). $\mathrm{RE}$ is the exact microscopic reverse, forging the final $\ce{C-H}$ or $\ce{C-C}$ product bond and regenerating the active low-valent catalyst.
- **Migratory Insertion ($\mathrm{MI}$) & $\beta$-Hydride Elimination:** In **1,1-insertion**, an alkyl migrates onto a **\textit{cis}** $\ce{CO}$ ligand to yield an acyl ($\ce{M-C(O)R}$); in **1,2-insertion**, a hydride or alkyl migrates across a *cis* $\eta^2$-alkene to elongate the carbon chain. Its microscopic reverse, **$\beta$-hydride elimination**, transfers a $\beta$-$\ce{H}$ to the metal and requires **(1)** a $\beta$-hydrogen, **(2)** *syn*-coplanar $\ce{M-C_\alpha-C_\beta-H}$ geometry, and **(3)** an open **\textit{cis} vacant site** ($N_e \le 16\;e^-$). Blocking $\beta$-hydrogens (e.g., neopentyl $\ce{-CH2C(CH3)3}$ or benzyl $\ce{-CH2Ph}$) markedly stabilizes transition-metal alkyls.`,
        },
        {
          id: 'chem-23-6-b2',
          heading: String.raw`2. Landmark Homogeneous Catalytic Cycles`,
          bodyTex: String.raw`- **Wilkinson's Alkene Hydrogenation ($\ce{RhCl(PPh3)3}$, $16\;e^-$ $\ce{Rh(I)}$):**
  1. Dissociation of one bulky $\ce{PPh3}$ opens a reactive $14\;e^-$ $\ce{RhCl(PPh3)2}$ site.
  2. **Oxidative addition** of $\ce{H2}$ forms $16\;e^-$ *cis*-dihydride $\ce{Rh^{III}(H)2Cl(PPh3)2}$.
  3. **$\eta^2$-Alkene coordination** forms an $18\;e^-$ $\ce{Rh(III)}$ intermediate.
  4. **1,2-Migratory insertion** transfers one $\ce{H}$ to the alkene, yielding a $16\;e^-$ $\ce{Rh^{III}(H)(alkyl)}$ species.
  5. **Reductive elimination** releases the saturated alkane $\ce{R-CH2CH3}$ and regenerates $14\;e^-$ $\ce{Rh^ICl(PPh3)2}$.
- **Monsanto / Cativa Acetic Acid Process ($\ce{CH3OH + CO -> CH3COOH}$):** Methanol converts to $\ce{CH3I}$ with $\ce{HI}$; rate-determining **oxidative addition** of $\ce{CH3I}$ to $16\;e^-$ $\ce{[Rh(CO)2I2]-}$ (or $\ce{[Ir(CO)2I2]-}$ in the modern Cativa process) gives $18\;e^-$ $\ce{[Rh^{III}(CH3)(CO)2I3]-}$, followed by **1,1-CO migratory insertion** to an acyl, **reductive elimination** of $\ce{CH3COI}$, and hydrolysis to acetic acid + regenerated $\ce{HI}$.
- **Palladium-Catalyzed Cross-Coupling (Suzuki-Miyaura, 2010 Nobel Prize):** Shuttles between **$14\;e^-$ $\ce{Pd(0)L2}$** and **$16\;e^-$ $\ce{Pd(II)}$** via (1) $\mathrm{OA}$ of aryl halide $\ce{Ar-Br}$ to $\ce{Pd^{II}(Ar)(Br)L2}$, (2) base-assisted **transmetalation** with arylboronic acid $\ce{Ar'-B(OH)2}$ giving $\ce{Pd^{II}(Ar)(Ar')L2}$, and (3) $\mathrm{RE}$ forging the biaryl $\ce{Ar-Ar'}$ bond cleanly.
- **Olefin Metathesis (Chauvin-Grubbs-Schrock, 2005 Nobel Prize):** Metal carbene catalysts ($\ce{L}_n\ce{M=CHR}$, e.g., ruthenium Grubbs catalysts) undergo reversible $[2 + 2]$ cycloaddition with alkenes to form $4$-membered **metallacyclobutane** intermediates that cleave symmetrically to swap alkene substituents.`,
        },
        {
          id: 'chem-23-6-b3',
          heading: String.raw`3. Heterogeneous Catalysis, Sabatier Volcano, Ziegler-Natta Polymerization, and Turnover Metrics`,
          bodyTex: String.raw`**The Sabatier Principle (Volcano Plot):** In heterogeneous catalysis (where gaseous reactants adsorb onto metal surfaces like $\ce{Fe}$ in Haber-Bosch or $\ce{Pt/Pd/Rh}$ in three-way automotive catalytic converters converting $\ce{NO_x, CO,}$ and hydrocarbons into $\ce{N2, CO2, H2O}$), catalytic rate peaks at **intermediate metal-adsorbate binding strength**:
- Too weak (e.g., $\ce{Au, Ag}$): Reactants never activate or dissociate on the surface.
- Too strong (e.g., $\ce{W, Ti}$): Products poison the surface irreversibly, blocking active sites.
- Optimal middle (e.g., $\ce{Fe, Ru, Rh, Pt, Pd}$): Sits at the apex of the **volcano plot**, balancing bond activation with rapid product desorption.

**Ziegler-Natta Stereoregular Alkene Polymerization (1963 Nobel Prize):** Combining $\ce{TiCl4}$ with $\ce{Al(C2H5)3}$ (or single-site chiral zirconocene $\ce{Cp2ZrCl2}$ + methylaluminoxane $\mathrm{MAO}$) creates an electrophilic, $d^0$ **$\ce{Ti^{IV}-R}$** active center with a cis vacant site. Propene coordinates $\eta^2$ and undergoes repetitive **1,2-migratory insertion** (**Cossee-Arlman mechanism**), producing crystalline, high-melting **isotactic polypropylene** and high-density polyethylene ($\mathrm{HDPE}$) at ambient pressure (hundreds of millions of tons annually).

**Quantitative Catalyst Performance Metrics:**
$$\mathrm{TON} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}}, \qquad \mathrm{TOF} = \dfrac{\mathrm{TON}}{t} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}\,t}$$
where $n_{\mathrm{product}}$ is the moles of desired product formed, $n_{\mathrm{catalyst}}$ is the moles of transition-metal catalyst loaded, and $t$ is reaction time ($\mathrm{s}$ or $\mathrm{h}$). High **turnover number ($\mathrm{TON}$, dimensionless)** measures catalyst longevity, while high **turnover frequency ($\mathrm{TOF}$, $\mathrm{s^{-1}}$ or $\mathrm{h^{-1}}$)** measures intrinsic catalytic speed.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-23-6-ex1',
          number: '23.6.1',
          title: String.raw`Electron-Count and Oxidation-State Audit of Wilkinson's Hydrogenation Cycle`,
          promptTex: String.raw`For each intermediate in Wilkinson's alkene hydrogenation cycle starting from $\ce{RhCl(PPh3)3}$ (abbreviate $\ce{PPh3}$ as $\mathrm{L}$ and alkene as $\ce{C2H4}$), determine the rhodium oxidation state, $d$-electron count, total valence electron count $N_e$, and the name of the elementary step linking each species to the next:
1. $\ce{RhClL3} \to \ce{RhClL2} + \mathrm{L}$
2. $\ce{RhClL2} + \ce{H2} \to \ce{Rh(H)2ClL2}$
3. $\ce{Rh(H)2ClL2} + \ce{C2H4} \to \ce{Rh(H)2Cl(\eta^2-C2H4)L2}$
4. $\ce{Rh(H)2Cl(\eta^2-C2H4)L2} \to \ce{Rh(H)(C2H5)ClL2}$
5. $\ce{Rh(H)(C2H5)ClL2} \to \ce{RhClL2} + \ce{C2H6}$`,
          stepsNote: String.raw`Rhodium is Group 9; neutral counting uses $\mathrm{L} = 2\;e^-$, $\ce{Cl} = \ce{H} = \ce{C2H5} = 1\;e^-$, and $\eta^2\text{-}\ce{C2H4} = 2\;e^-$.`,
          solutionTex: String.raw`- **Pre-catalyst $\ce{RhClL3}$:** $\ce{Rh(+1)}$ ($d^8$), $N_e = 9 + 1 + 3(2) = 16\;e^-$.
- **Step 1 (Ligand dissociation):** Forms $\ce{RhClL2}$: $\ce{Rh(+1)}$ ($d^8$), $N_e = 9 + 1 + 2(2) = 14\;e^-$ ($\Delta N_e = -2$, $\Delta\mathrm{OS} = 0$).
- **Step 2 (Oxidative addition of $\ce{H2}$):** Forms $\ce{Rh(H)2ClL2}$: $\ce{Rh(+3)}$ ($d^6$), $N_e = 9 + 3(1) + 2(2) = 16\;e^-$ ($\Delta N_e = +2$, $\Delta\mathrm{OS} = +2$).
- **Step 3 (Ligand association / $\eta^2$-alkene coordination):** Forms $\ce{Rh(H)2Cl(\eta^2-C2H4)L2}$: $\ce{Rh(+3)}$ ($d^6$), $N_e = 16 + 2 = 18\;e^-$ ($\Delta N_e = +2$, $\Delta\mathrm{OS} = 0$).
- **Step 4 (1,2-Migratory insertion):** Forms $\ce{Rh(H)(C2H5)ClL2}$: $\ce{Rh(+3)}$ ($d^6$), $N_e = 9 + 3(1) + 2(2) = 16\;e^-$ ($\Delta N_e = -2$, $\Delta\mathrm{OS} = 0$).
- **Step 5 (Reductive elimination):** Releases $\ce{C2H6}$ and regenerates $14\;e^-$ $\ce{Rh(+1)ClL2}$ ($\Delta N_e = -2$, $\Delta\mathrm{OS} = -2$).`,
        },
        {
          id: 'chem-23-6-ex2',
          number: '23.6.2',
          title: String.raw`Turnover Number ($\mathrm{TON}$) and Turnover Frequency ($\mathrm{TOF}$) of $\ce{Pd}$ Cross-Coupling`,
          promptTex: String.raw`A Suzuki-Miyaura cross-coupling converts $1.00\;\mathrm{mol}$ of aryl bromide to biaryl product in $94.0\%$ isolated yield over $2.00\;\mathrm{h}$ using $0.050\;\mathrm{mol}\%$ of a palladium catalyst ($5.00 \times 10^{-4}\;\mathrm{mol}\;\ce{Pd}$). Calculate the **turnover number ($\mathrm{TON}$)** and **turnover frequency ($\mathrm{TOF}$)** in both $\mathrm{h^{-1}}$ and $\mathrm{s^{-1}}$.`,
          stepsNote: String.raw`Use $\mathrm{TON} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}}$ and $\mathrm{TOF} = \dfrac{\mathrm{TON}}{t}$.`,
          solutionTex: String.raw`Moles of product formed: $n_{\mathrm{product}} = 0.940 \times 1.00\;\mathrm{mol} = 0.940\;\mathrm{mol}$.
Turnover number:
$$\mathrm{TON} = \dfrac{0.940\;\mathrm{mol}}{5.00 \times 10^{-4}\;\mathrm{mol}} = 1880$$
Turnover frequency:
$$\mathrm{TOF} = \dfrac{1880}{2.00\;\mathrm{h}} = 940\;\mathrm{h^{-1}} = \dfrac{940}{3600\;\mathrm{s}} = 0.261\;\mathrm{s^{-1}}$$
Each palladium atom completes $1880$ catalytic cycles in $2$ hours, roughly one biaryl bond forged every $3.8\;\mathrm{s}$.`,
        },
        {
          id: 'chem-23-6-ex3',
          number: '23.6.3',
          title: String.raw`Thermal Stability of Neopentyl vs. Ethyl Transition-Metal Complexes`,
          promptTex: String.raw`Explain why tetrahedral homoleptic tetrakis(neopentyl)titanium, $\ce{Ti(CH2C(CH3)3)4}$, is an isolable yellow crystalline solid ($\mathrm{mp} = 90^\circ\mathrm{C}$), whereas tetraethyltitanium, $\ce{Ti(CH2CH3)4}$, decomposes rapidly below $-40^\circ\mathrm{C}$ into ethane, ethylene, and low-valent titanium.`,
          stepsNote: String.raw`Check all three structural requirements for **$\beta$-hydride elimination** on an $8\;e^-$ $d^0$ $\ce{Ti(IV)}$ complex.`,
          solutionTex: String.raw`Both $\ce{TiR4}$ complexes are highly electron-deficient ($4 + 4(1) = 8\;e^-$), so both have ample open coordination sites for $\beta$-hydride elimination.
- **$\ce{Ti(CH2CH3)4}$:** Each ethyl group carries three $\beta$-hydrogens on the terminal $\ce{-CH3}$ carbon. Rapid **$\beta$-hydride elimination** generates $\ce{Ti(H)(C2H5)3(\eta^2-C2H4)}$, releasing ethylene ($\ce{C2H4}$) followed by rapid **reductive elimination** of ethane ($\ce{C2H6}$).
- **$\ce{Ti(CH2C(CH3)3)4}$:** The $\beta$-carbon is a quaternary $\ce{-C(CH3)3}$ center bearing **zero $\beta$-hydrogens**. With the low-barrier $\beta$-hydride elimination pathway completely blocked, the complex survives cleanly at room temperature.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-23-6-pp1',
          number: '23.6.1',
          title: String.raw`Classifying Elementary Organometallic Steps`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each reaction as oxidative addition, reductive elimination, 1,1-migratory insertion, or $\beta$-hydride elimination, and state $\Delta N_e$ and $\Delta\mathrm{OS}$:
(a) $\ce{IrCl(CO)(PPh3)2 + H2 -> Ir(H)2Cl(CO)(PPh3)2}$ (Vaska's complex)
(b) $\ce{CH3-Mn(CO)5 + PPh3 -> CH3C(O)-Mn(CO)4(PPh3)}$
(c) $\ce{Pt(CH2CH3)2(PEt3)2 -> Pt(H)(CH2CH3)(PEt3)2 + C2H4}$`,
          hintTex: String.raw`Track metal oxidation state and electron count before and after each reaction.`,
          solutionTex: String.raw`- (a) **Oxidative addition:** $16\;e^-$ $\ce{Ir(I)} \to 18\;e^-$ $\ce{Ir(III)}$ ($\Delta N_e = +2$, $\Delta\mathrm{OS} = +2$).
- (b) **1,1-Migratory insertion** (followed by $\ce{PPh3}$ trapping): $\ce{CH3}$ migrates onto cis $\ce{CO}$ ($\Delta N_e = -2$ for the insertion step, $0$ overall after $\ce{PPh3}$ adds; $\Delta\mathrm{OS} = 0$).
- (c) **$\beta$-Hydride elimination** (with ethylene dissociation): $\ce{Pt(II)}$ stays $+2$ ($\Delta\mathrm{OS} = 0$; $+2$ for $\beta$-H elimination before alkene loss).`,
        },
        {
          id: 'chem-23-6-pp2',
          number: '23.6.2',
          title: String.raw`Why $d^0$ $\ce{Cp2Zr(CH3)+}$ Polymerizes Alkenes Without Oxidative Addition`,
          difficulty: 'Standard',
          promptTex: String.raw`Explain why cationic $d^0$ metallocene catalysts like $\ce{[Cp2Zr^{IV}(CH3)]+}$ cannot undergo oxidative addition of $\ce{H2}$ or alkenes, yet efficiently polymerize propene via the Cossee-Arlman mechanism.`,
          hintTex: String.raw`Check how many metal $d$ electrons are available for $\Delta\mathrm{OS} = +2$, vs. whether migratory insertion changes oxidation state.`,
          solutionTex: String.raw`Zirconium(IV) is **$d^0$** (Group 4 minus $4 = 0\;d$ electrons), so it has **zero valence electrons** to oxidize further ($\ce{Zr(+6)}$ is impossible), completely forbidding oxidative addition. However, **$\eta^2$-alkene coordination** followed by **1,2-migratory insertion** ($\Delta\mathrm{OS} = 0$) requires *no* change in metal oxidation state, allowing the $14\;e^-$ $\ce{Zr(IV)}$ cation to insert thousands of monomer units continuously onto the growing alkyl chain.`,
        },
        {
          id: 'chem-23-6-pp3',
          number: '23.6.3',
          title: String.raw`Pre-Equilibrium Saturation Rate Law for Ligand-Dissociation Catalysis`,
          difficulty: 'Derivation',
          promptTex: String.raw`In a simplified Wilkinson-type cycle where pre-catalyst $\ce{ML3}$ rapidly dissociates reversibly ($\ce{ML3 <=>[K_1] ML2 + L}$) before rate-determining oxidative addition of $\ce{H2}$ ($\ce{ML2 + H2 ->[k_2] \text{products}}$), derive the steady-state rate expression $v$ in terms of total catalyst concentration $[M]_{\mathrm{tot}} = [\ce{ML3}] + [\ce{ML2}]$, $[\ce{H2}]$, and excess free ligand $[\mathrm{L}]$, proving why adding excess $\ce{PPh3}$ **inhibits** the hydrogenation rate.`,
          hintTex: String.raw`Substitute $[\ce{ML3}] = \dfrac{[\ce{ML2}][\mathrm{L}]}{K_1}$ into $[M]_{\mathrm{tot}}$ and solve for $[\ce{ML2}]$.`,
          solutionTex: String.raw`From the rapid ligand dissociation pre-equilibrium $K_1 = \dfrac{[\ce{ML2}][\mathrm{L}]}{[\ce{ML3}]}$:
$$[\ce{ML3}] = \dfrac{[\ce{ML2}][\mathrm{L}]}{K_1}$$
Substituting into the catalyst mass balance $[M]_{\mathrm{tot}} = [\ce{ML2}] + [\ce{ML3}]$:
$$[M]_{\mathrm{tot}} = [\ce{ML2}]\!\left(1 + \dfrac{[\mathrm{L}]}{K_1}\right) \implies [\ce{ML2}] = \dfrac{K_1 [M]_{\mathrm{tot}}}{K_1 + [\mathrm{L}]}$$
Therefore the rate of the rate-determining step $v = k_2 [\ce{ML2}][\ce{H2}]$ is:
$$v = \dfrac{k_2 K_1 [M]_{\mathrm{tot}}[\ce{H2}]}{K_1 + [\mathrm{L}]}$$
Because free ligand concentration $[\mathrm{L}]$ appears solely in the **denominator**, adding excess $\ce{PPh3}$ suppresses the active $14\;e^-$ $\ce{ML2}$ concentration by Le Chatelier's principle and slows catalysis sharply (inverse-order inhibition at $[\mathrm{L}] \gg K_1$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Catalytic Turnover Number & Frequency',
          formulaTex: String.raw`\mathrm{TON} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}}, \qquad \mathrm{TOF} = \dfrac{\mathrm{TON}}{t} = \dfrac{n_{\mathrm{product}}}{n_{\mathrm{catalyst}}\,t}`,
          conditionNote: String.raw`Where $n_{\mathrm{product}}$ is moles of product formed, $n_{\mathrm{catalyst}}$ is moles of catalyst, and $t$ is reaction time.`,
        },
        {
          name: 'Oxidative Addition vs. Migratory Insertion Bookkeeping',
          formulaTex: String.raw`\mathrm{OA}:\;(\Delta N_e = +2,\;\Delta\mathrm{OS} = +2), \qquad \mathrm{MI}:\;(\Delta N_e = -2,\;\Delta\mathrm{OS} = 0)`,
          conditionNote: String.raw`Reductive elimination ($\mathrm{RE}$) reverses $\mathrm{OA}$ ($-2, -2$); $\beta$-hydride elimination reverses $1,2$-$\mathrm{MI}$ ($+2, 0$).`,
        },
      ],
      commonMistakes: [
        String.raw`Thinking migratory insertion changes the metal oxidation state; converting $\ce{M(R)(CO)}$ into $\ce{M(C(O)R)}$ keeps one anionic X-type ligand ($\ce{R-} \to \ce{RC(O)-}$) and loses one neutral L-type ligand ($\ce{CO}$), so $\Delta\mathrm{OS} = 0$ and $\Delta N_e = -2$.`,
        String.raw`Assuming adding more phosphine ligand ($\ce{PPh3}$) speeds up Wilkinson's hydrogenation; excess $\ce{PPh3}$ suppresses the essential pre-equilibrium dissociation to $14\;e^-$ $\ce{RhCl(PPh3)2}$ and **inhibits** the rate.`,
        String.raw`Forgetting that $\beta$-hydride elimination requires an open cis coordination site; coordinatively saturated $18\;e^-$ metal alkyls cannot $\beta$-eliminate until a ligand dissociates first.`,
      ],
    },
  ],
};

export default chapter;
