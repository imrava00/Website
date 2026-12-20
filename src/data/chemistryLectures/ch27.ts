import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 27,
  title: 'Reactions of Organic Compounds',
  subtitle:
    'Curved-arrow electron flow across nucleophilic substitution and elimination (SN2, SN1, E2, E1) with Hammett LFER and kinetic isotope effects, alkene and alkyne additions, aromatic EAS and SNAr, carbonyl additions and acyl substitution with Felkin-Anh stereocontrol, enolate condensations and Michael additions, pericyclic orbital symmetry, and polymerization kinetics.',
  sections: [
    {
      id: 'chem-27-1',
      chapterNumber: 27,
      sectionCode: '27.1',
      title: String.raw`Substitution & Elimination Mechanisms ($\mathrm{S_N2}$, $\mathrm{S_N1}$, $\mathrm{E2}$, $\mathrm{E1}$), Hammett LFER, and Primary KIE`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-20-3', 'chem-26-1', 'chem-26-2', 'chem-26-5'],
      visualId: 'chem-sn-e-mechanisms',
      toolConnections: [
        {
          pageId: 'kinetics-lab',
          label: 'Reaction Kinetics & Rate-Law Lab',
          context: String.raw`Contrast unimolecular first-order ($r = k[\ce{RX}]$) vs. bimolecular second-order ($r = k[\ce{RX}][\ce{Nu}]$) concentration decay curves and activation barriers.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '16-4',
          sectionCode: '16.4',
          label: 'Linear Free-Energy Regression',
          context: String.raw`Extract the Hammett reaction constant $\rho$ from linear least-squares regression of $\log_{10}\!\left(\dfrac{k_X}{k_H}\right)$ against $\sigma$.`,
        },
      ],
      learningObjectives: [
        String.raw`Draw explicit curved-arrow electron flow ($2\;e^-$ full arrows) for $\mathrm{S_N2}$, $\mathrm{S_N1}$, $\mathrm{E2}$, and $\mathrm{E1}$ pathways, tracking orbital overlap ($\mathrm{HOMO}_{\mathrm{Nu}} \to \sigma^*_{\ce{C-X}}$ backside inversion and $180^\circ$ anti-periplanar $\sigma_{\ce{C-H}} \to \sigma^*_{\ce{C-X}}$ elimination).`,
        String.raw`Predict major substitution vs. elimination products (including **Walden inversion**, **racemization**, **Wagner-Meerwein** carbocation rearrangements, **Zaitsev** vs. **Hofmann** regioselectivity, and cyclohexane *trans*-diaxial constraints) from substrate structure, nucleophile/base basicity, leaving group, and solvent.`,
        String.raw`Apply **Hammett linear free-energy relationships** ($\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma$) and **primary kinetic isotope effects** ($\dfrac{k_{\ce{H}}}{k_{\ce{D}}}$) to diagnose transition-state charge buildup and rate-determining $\ce{C-H}$ cleavage.`,
      ],
      overviewTex: String.raw`Saturated carbon atoms bonded to electronegative leaving groups ($\ce{R-X}$, where $\ce{X} = \ce{I}, \ce{Br}, \ce{Cl}, \ce{OTs}, \ce{OH2+}$) undergo two fundamental, competing reaction manifolds: **nucleophilic substitution** ($\mathrm{S_N2}$ and $\mathrm{S_N1}$) and **$\beta$-elimination** ($\mathrm{E2}$ and $\mathrm{E1}$). Every step is governed by rigorous **curved-arrow electron-pushing rules**: a double-headed curved arrow originates precisely at an electron-rich source (a lone pair or a bonding $\sigma$/$\pi$ pair) and terminates at the electrophilic acceptor atom or forming bond, simultaneously displacing a leaving group when carbon would otherwise exceed an octet.

In the interactive mechanism schematic below, toggle between **$\mathrm{S_N2}$** (concerted two-arrow backside attack with a pentacoordinate trigonal-bipyramidal transition state $[\mathrm{TS}]^\ddagger$), **$\mathrm{S_N1}$** (rate-determining $\ce{C-Br}$ ionization to a trigonal-planar $sp^2$ carbocation followed by rapid non-stereoselective capture), and **$\mathrm{E2}$** (concerted three-arrow $180^\circ$ anti-periplanar deprotonation, $\pi$-bond formation, and halide departure). Electronic perturbations in benzylic systems are probed quantitatively by the **Hammett linear free-energy relationship** shown in the scheme below.

\chemdiagram{ps028-hammett-scheme}`,
      lectureBlocks: [
        {
          id: 'chem-27-1-sn-mechanisms',
          heading: String.raw`1. Nucleophilic Substitution: $\mathrm{S_N2}$ Backside Inversion vs. $\mathrm{S_N1}$ Carbocation Ionization`,
          bodyTex: String.raw`A **nucleophilic substitution** replaces a leaving group $\ce{X}$ at an $sp^3$ electrophilic carbon with a nucleophile $\ce{Nu:}$. Two limiting mechanisms define the mechanistic continuum:

- **Bimolecular Substitution ($\mathrm{S_N2}$):**
  - **Electron flow (2 simultaneous curved arrows):** Arrow 1 starts on the nucleophilic lone pair ($\ce{Nu:}$) and attacks the rear lobe of the $\sigma^*_{\ce{C-X}}$ antibonding orbital at a $180^\circ$ trajectory relative to the $\ce{C-X}$ bond. Arrow 2 starts on the $\ce{C-X}$ bonding electron pair and transfers both electrons onto $\ce{X}$, releasing $\ce{X-}$.
  - **Kinetics & Transition State:** Single concerted step with no intermediate:
    \begin{equation}
    r_{\mathrm{S_N2}} = k[\ce{R-X}][\ce{Nu:}].
    \end{equation}
    The transition state $[\ce{Nu^{\delta-}\cdots C\cdots X^{\delta-}}]^\ddagger$ features a trigonal-bipyramidal central carbon ($sp^2$-hybridized with an unhybridized $p$ orbital overlapping both incoming $\ce{Nu}$ and departing $\ce{X}$).
  - **Stereochemistry & Steric Control:** Strict $180^\circ$ backside attack forces umbrella-like **Walden inversion** ($100\%$ stereochemical inversion at the reacting stereocenter). Because steric crowding at the $\alpha$- and $\beta$-carbons blocks the backside trajectory, relative rates follow:
    $$\ce{CH3-X} > 1^\circ > 2^\circ \gg \text{neopentyl}\;(\ce{(CH3)3CCH2-X}) \gg 3^\circ\;(\text{unreactive via }\mathrm{S_N2}).$$
  - **Solvent Effect:** **Polar aprotic solvents** ($\mathrm{DMSO}$, $\mathrm{DMF}$, acetone, $\ce{CH3CN}$) solvate cations well via exposed oxygen/nitrogen dipoles but leave anionic nucleophiles ($\ce{CN-}$, $\ce{N3-}$, $\ce{Br-}$, $\ce{Cl-}$, $\ce{RS-}$) unencumbered by hydrogen-bond cages, boosting $\mathrm{S_N2}$ rates by factors of $10^{3}$ to $10^{6}$ compared to polar protic solvents.

- **Unimolecular Substitution ($\mathrm{S_N1}$):**
  - **Electron flow (stepwise):**
    1. *Step 1 (rate-determining ionization, 1 curved arrow):* The $\ce{C-X}$ bonding pair moves onto $\ce{X}$, generating a trigonal-planar $sp^2$ carbocation ($\ce{R+}$) with an empty $p$ orbital plus $\ce{X-}$.
    2. *Step 2 (fast nucleophilic capture, 1 curved arrow):* A lone pair on $\ce{Nu:}$ (typically the protic solvent, $\ce{H2O}$ or $\ce{ROH}$) donates into either the top or bottom lobe of the empty $p$ orbital, followed by proton transfer if $\ce{Nu}$ is neutral.
  - **Kinetics, Stability & Stereochemistry:** Because $\ce{Nu:}$ enters after the rate-determining transition state, the rate law is strictly first-order:
    \begin{equation}
    r_{\mathrm{S_N1}} = k[\ce{R-X}].
    \end{equation}
    By the **Hammond postulate**, the endothermic ionization transition state closely resembles the carbocation intermediate, so rates parallel carbocation stability via hyperconjugation and resonance:
    $$\text{benzylic}\;\approx\;\text{allylic}\;\approx\;3^\circ > 2^\circ \gg 1^\circ > \ce{CH3+}.$$
    Attack from both faces of the planar carbocation produces **racemization** (frequently with slight net inversion due to tight **intimate ion-pair** shielding by departing $\ce{X-}$). Whenever a $1,2$-hydride shift ($\ce{H-}$) or $1,2$-alkyl shift ($\ce{R-}$) can convert a $2^\circ$ carbocation into a more stable $3^\circ$, allylic, or benzylic carbocation, rapid **Wagner-Meerwein rearrangement** occurs prior to capture.
  - **Leaving-Group Ability:** Both $\mathrm{S_N2}$ and $\mathrm{S_N1}$ accelerate dramatically as the conjugate acid $\ce{HX}$ becomes stronger (weaker base $\ce{X-}$):
    $$\ce{TfO-} > \ce{TsO-} \approx \ce{I-} > \ce{Br-} > \ce{Cl-} \gg \ce{F-} \gg \ce{HO-},\;\ce{RO-}.$$`,
        },
        {
          id: 'chem-27-1-elimination-matrix',
          heading: String.raw`2. $\beta$-Elimination ($\mathrm{E2}$ vs. $\mathrm{E1}$), Zaitsev/Hofmann Selectivity, and the Four-Way Decision Matrix`,
          bodyTex: String.raw`When a Lewis base abstracts a proton from the **$\beta$-carbon** adjacent to the $\alpha$-carbon bearing leaving group $\ce{X}$, a $\ce{C=C}$ $\pi$ bond forms:

- **Concerted Bimolecular Elimination ($\mathrm{E2}$):**
  - **Electron flow (3 simultaneous curved arrows):** Arrow 1 moves from the base lone pair ($\ce{B:}$) to the $\beta$-hydrogen ($\ce{H_\beta}$); Arrow 2 collapses the $\ce{C_\beta-H_\beta}$ $\sigma$-bonding pair into the $\ce{C_\beta-C_\alpha}$ internuclear region to build the $\pi$ bond; Arrow 3 pushes the $\ce{C_\alpha-X}$ bonding pair onto $\ce{X}$ as $\ce{X-}$.
  - **Rate Law & Stereoelectronic Requirement:** $r_{\mathrm{E2}} = k[\ce{R-X}][\ce{B:}]$. Maximum overlap between the breaking $\sigma_{\ce{C-H}}$ bond and the antibonding $\sigma^*_{\ce{C-X}}$ orbital demands a **$180^\circ$ anti-periplanar** dihedral angle ($\theta_{\ce{H-C-C-X}} = 180^\circ$). In substituted cyclohexanes, **$\mathrm{E2}$ occurs exclusively when $\ce{H_\beta}$ and $\ce{X}$ are *trans*-diaxial**; if the lowest-energy chair places $\ce{X}$ equatorial, the ring must first ring-flip to the higher-energy axial conformer before $\mathrm{E2}$ can proceed.
  - **Stereospecificity & Regioselectivity:** Because the anti-periplanar geometry locks substituents on $\ce{C_\alpha}$ and $\ce{C_\beta}$, diastereomeric alkyl halides yield single stereoisomeric $(E)$- or $(Z)$-alkenes stereospecifically. Unhindered strong bases ($\ce{EtO-}$, $\ce{MeO-}$, $\ce{HO-}$) give the more thermodynamically stable, more highly substituted **Zaitsev alkene** (product-like $\pi$-bond stabilization in the TS). Sterically bulky bases ($t\text{-}\ce{BuO-}$, $\mathrm{LDA}$, $2,6$-lutidine) or poor leaving groups ($\ce{-NR3+}$, $\ce{-F}$) shift toward the less sterically hindered $\beta$-proton, yielding the less substituted **Hofmann alkene**.

- **Unimolecular Elimination ($\mathrm{E1}$):**
  - Shares the exact same rate-determining carbocation ionization step as $\mathrm{S_N1}$ ($r_{\mathrm{E1}} = k[\ce{R-X}]$). In Step 2, a weak base (usually the solvent, $\ce{H2O}$ or $\ce{ROH}$) abstracts a $\beta$-proton (2 curved arrows: $\ce{B:} \to \ce{H_\beta}$ and $\sigma_{\ce{C-H}} \to \pi_{\ce{C=C}}$) to form the **Zaitsev** alkene (and thermodynamically favored *trans* isomer). Heating favors $\mathrm{E1}$ over $\mathrm{S_N1}$ because elimination increases molecularity ($\Delta S^\circ > 0$, making $-T\Delta S^\circ$ more negative at elevated $T$).

- **Four-Way Substrate/Reagent Decision Matrix:**

$$\begin{array}{lllll}
\hline
\textbf{Substrate} & \textbf{Strong Nu / Weak Base} & \textbf{Strong Nu / Unhindered Base} & \textbf{Strong Bulky Base} & \textbf{Weak Nu / Weak Base} \\
 & (\ce{I-},\;\ce{Br-},\;\ce{CN-},\;\ce{N3-},\;\ce{RS-}) & (\ce{HO-},\;\ce{MeO-},\;\ce{EtO-}) & (t\text{-}\ce{BuO-},\;\mathrm{DBU}) & (\ce{H2O},\;\ce{EtOH},\;\ce{AcOH}) \\
\hline
\text{Methyl (}\ce{CH3X}\text{)} & \mathrm{S_N2} & \mathrm{S_N2} & \mathrm{S_N2} & \text{No reaction} \\
\text{Primary (}1^\circ\text{)} & \mathrm{S_N2} & \mathrm{S_N2}\;\text{(major)} & \mathrm{E2}\;\text{(Hofmann)} & \text{Very slow }\mathrm{S_N2} \\
\text{Secondary (}2^\circ\text{)} & \mathrm{S_N2}\;\text{(polar aprotic)} & \mathrm{E2}\;\text{(major)} + \mathrm{S_N2} & \mathrm{E2} & \text{Slow }\mathrm{S_N1} + \mathrm{E1}\;(\Delta) \\
\text{Tertiary (}3^\circ\text{)} & \mathrm{S_N1}\;\text{(protic) / slow} & \mathrm{E2}\;\text{(Zaitsev)} & \mathrm{E2}\;\text{(Hofmann)} & \mathrm{S_N1}\;\text{(cool) / }\mathrm{E1}\;(\Delta) \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-27-1-hammett-kie',
          heading: String.raw`3. Quantitative Mechanistic Diagnostics: Hammett LFER and Primary Kinetic Isotope Effects (KIE)`,
          bodyTex: String.raw`Physical organic chemists distinguish concerted vs. stepwise mechanisms quantitatively using two linear free-energy and vibrational probes:

1. **Hammett Linear Free-Energy Relationship (LFER):**
   For *meta*- and *para*-substituted benzene derivatives (where steric congestion at the reaction center is held constant), substituent constants $\sigma$ are anchored to benzoic acid ionization in water at $298.15\;\mathrm{K}$ ($\rho \equiv +1.00$):
   \begin{equation}
   \sigma_X \equiv \log_{10}\!\left(\dfrac{K_a(X)}{K_a(H)}\right) = \mathrm{p}K_a(H) - \mathrm{p}K_a(X).
   \end{equation}
   Electron-withdrawing groups ($\ce{-NO2}$: $\sigma_p = +0.78$; $\ce{-CN}$: $\sigma_p = +0.66$; $\ce{-CF3}$: $\sigma_p = +0.54$) have $\sigma > 0$; electron-donating groups ($\ce{-OCH3}$: $\sigma_p = -0.27$; $\ce{-CH3}$: $\sigma_p = -0.17$; $\ce{-N(CH3)2}$: $\sigma_p = -0.83$) have $\sigma < 0$. Any other reaction rate series obeys:
   \begin{equation}
   \log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma \quad \Longleftrightarrow \quad \Delta\Delta G^\ddagger = -2.303\,RT\,\rho\sigma.
   \end{equation}
   - **Sign of $\rho$:** $\rho < 0$ proves **positive charge buildup ($\delta^+$)** (or loss of negative charge) in the rate-determining transition state (for example, $\mathrm{S_N1}$ benzylic solvolysis exhibits $\rho \approx -4.5$, requiring resonance-enhanced $\sigma^+$ values such as $\sigma^+(p\text{-}\ce{OCH3}) = -0.78$). Conversely, $\rho > 0$ proves **negative charge buildup ($\delta^-$)** (for example, base-promoted $\mathrm{E2}$ of $\ce{ArCH2CH2Br}$ exhibits $\rho \approx +2.1$, reflecting carbanionic $\delta^-$ character at the benzylic $\beta$-carbon).
   - **Nonlinear (U-shaped) Hammett plots** reveal a **change in mechanism** across the substituent series (for example, $\mathrm{S_N1}$ with $\rho < 0$ for strong donors switching to $\mathrm{S_N2}$ with $\rho > 0$ for strong acceptors).

2. **Primary Kinetic Isotope Effect (KIE, $\dfrac{k_{\ce{H}}}{k_{\ce{D}}}$):**
   Replacing a $\beta$-hydrogen ($\ce{H}$) with deuterium ($\ce{D}$, twice the mass) lowers the zero-point vibrational energy ($\mathrm{ZPE} = \dfrac{1}{2} h c \tilde{\nu}$) of the ground-state $\ce{C-H}$ bond because the reduced mass $\mu$ nearly doubles:
   \begin{equation}
   \dfrac{\tilde{\nu}_{\ce{C-D}}}{\tilde{\nu}_{\ce{C-H}}} = \sqrt{\dfrac{\mu_{\ce{C-H}}}{\mu_{\ce{C-D}}}} = \sqrt{\dfrac{m_{\ce{H}}(m_{\ce{C}} + m_{\ce{D}})}{m_{\ce{D}}(m_{\ce{C}} + m_{\ce{H}})}} \approx 0.734.
   \end{equation}
   If the $\ce{C-H}$ stretching mode is completely lost along the reaction coordinate in the rate-determining transition state, the activation barrier for $\ce{C-D}$ exceeds that for $\ce{C-H}$ by $\Delta E_a \approx \Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}})$:
   \begin{equation}
   \left(\dfrac{k_{\ce{H}}}{k_{\ce{D}}}\right)_{\max} = \exp\!\left(\dfrac{\Delta\mathrm{ZPE}}{RT}\right) = \exp\!\left(\dfrac{N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}})}{2RT}\right).
   \end{equation}
   - Observing a large **primary KIE** ($\dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx 2\text{ to }7$ at $298\;\mathrm{K}$) proves that **$\ce{C-H}$ bond cleavage occurs in the rate-determining step**, cleanly confirming $\mathrm{E2}$ (where $k_{\ce{H}}/k_{\ce{D}} \approx 6\text{ to }7$ for $\ce{PhCH2CH2Br}$) and ruling out $\mathrm{E1}$ (where $\ce{C-H}$ breaks after the RDS, giving $k_{\ce{H}}/k_{\ce{D}} \approx 1.0\text{ to }1.2$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-1-1',
          number: 'Example 27.1.1',
          title: String.raw`Predicting $\mathrm{S_N2}$ Inversion vs. Cyclohexane *trans*-Diaxial $\mathrm{E2}$ Elimination`,
          promptTex: String.raw`Predict the major organic product (including exact stereochemistry) and curved-arrow mechanism for each reaction:
(a) $(R)$-$2$-bromobutane treated with $\ce{NaCN}$ in $\mathrm{DMSO}$.
(b) *cis*-$1$-bromo-$4$-*tert*-butylcyclohexane vs. *trans*-$1$-bromo-$4$-*tert*-butylcyclohexane heated with $\ce{NaOEt}$ in $\ce{EtOH}$.`,
          stepsNote: String.raw`In (a), inspect substrate degree, nucleophile basicity, and solvent class. In (b), lock the bulky *tert*-butyl group ($A = 20.5\;\mathrm{kJ\cdot mol^{-1}}$) in the equatorial position and check whether $\ce{Br}$ is axial or equatorial.`,
          solutionTex: String.raw`(a) **$(R)$-$2$-bromobutane + $\ce{NaCN}/\mathrm{DMSO}$:**
- Substrate is secondary ($2^\circ$); $\ce{CN-}$ is a strong, compact, weakly basic carbon nucleophile ($\mathrm{p}K_a(\ce{HCN}) = 9.2$); $\mathrm{DMSO}$ is polar aprotic.
- **Curved-arrow flow:** The carbon lone pair of $\ce{:C#N-}$ attacks $\mathrm{C}_2$ at $180^\circ$ opposite $\ce{C-Br}$ (Arrow 1) while the $\ce{C-Br}$ bonding pair departs onto $\ce{Br}$ as $\ce{Br-}$ (Arrow 2).
- **Product:** Concerted $\mathrm{S_N2}$ with $100\%$ Walden inversion gives **$(S)$-$2$-methylbutanenitrile** ($\ce{CH3CH(CN)CH2CH3}$).

(b) **Substituted $4$-*tert*-butylcyclohexyl bromides + $\ce{NaOEt}/\ce{EtOH}$:**
- The bulky *tert*-butyl group is conformationally locked **equatorial** at $\mathrm{C}_4$.
- In **\textit{cis}-$1$-bromo-$4$-\textit{tert}-butylcyclohexane**, $\ce{C1-Br}$ is **axial**, automatically $180^\circ$ *trans*-diaxial to the axial $\beta$-hydrogens on both $\mathrm{C}_2$ and $\mathrm{C}_6$. Three simultaneous curved arrows ($\ce{EtO-} \to \ce{H_{ax}}$, $\sigma_{\ce{C-H}} \to \pi_{\ce{C=C}}$, $\sigma_{\ce{C-Br}} \to \ce{Br-}$) execute **rapid $\mathrm{E2}$ elimination** to yield **$4$-\textit{tert}-butylcyclohexene**.
- In **\textit{trans}-$1$-bromo-$4$-\textit{tert}-butylcyclohexane**, $\ce{C1-Br}$ is locked **equatorial**; no $\beta$-hydrogen is *anti*-periplanar to $\ce{Br}$, and ring-flipping costs $> 20\;\mathrm{kJ\cdot mol^{-1}}$. Consequently, $\mathrm{E2}$ is slower by roughly $10^{2}\text{ to }10^{3}$-fold, and $\mathrm{S_N2}$ substitution (yielding *cis*-$4$-*tert*-butylcyclohexyl ethyl ether) competes significantly.`,
        },
        {
          id: 'chem-ex-27-1-2',
          number: 'Example 27.1.2',
          title: String.raw`Quantitative Hammett Rate Ratio in Benzylic $\mathrm{S_N1}$ Solvolysis`,
          promptTex: String.raw`Solvolysis of substituted benzyl chlorides ($\ce{Ar-CH2Cl}$) in aqueous ethanol follows a Hammett correlation with $\rho = -4.5$ using $\sigma^+$ constants for resonance-donating *para* groups.
(a) Calculate the relative rate $\dfrac{k_X}{k_H}$ for $p$-methoxybenzyl chloride ($\sigma^+ = -0.78$) and $p$-nitrobenzyl chloride ($\sigma = +0.78$).
(b) Compute the rate acceleration factor $\dfrac{k(p\text{-}\ce{OCH3})}{k(p\text{-}\ce{NO2})}$ and interpret the physical meaning of $\rho = -4.5$.`,
          stepsNote: String.raw`Substitute directly into $\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma^+$ and exponentiate base $10$.`,
          solutionTex: String.raw`(a) **For $p\text{-}\ce{OCH3}$ ($\sigma^+ = -0.78$):**
$$\log_{10}\!\left(\dfrac{k_{p\text{-}\ce{OCH3}}}{k_H}\right) = (-4.5)(-0.78) = +3.51 \implies \dfrac{k_{p\text{-}\ce{OCH3}}}{k_H} = 10^{3.51} = 3.24 \times 10^{3}.$$

**For $p\text{-}\ce{NO2}$ ($\sigma = +0.78$):**
$$\log_{10}\!\left(\dfrac{k_{p\text{-}\ce{NO2}}}{k_H}\right) = (-4.5)(+0.78) = -3.51 \implies \dfrac{k_{p\text{-}\ce{NO2}}}{k_H} = 10^{-3.51} = 3.09 \times 10^{-4}.$$

(b) **Acceleration ratio and mechanistic meaning:**
$$\dfrac{k(p\text{-}\ce{OCH3})}{k(p\text{-}\ce{NO2})} = \dfrac{10^{3.51}}{10^{-3.51}} = 10^{7.02} = 1.05 \times 10^{7}.$$
The large negative slope ($\rho = -4.5$) and necessity of $\sigma^+$ demonstrate substantial **positive charge buildup ($\delta^+$)** directly conjugated with the benzene ring in the rate-determining transition state, confirming an **$\mathrm{S_N1}$ benzylic carbocation ionization mechanism** stabilized by $\pi$-lone-pair donation from $\ce{-OCH3}$.`,
        },
        {
          id: 'chem-ex-27-1-3',
          number: 'Example 27.1.3',
          title: String.raw`Calculating the Maximum Semiclassical Primary KIE ($k_{\ce{H}}/k_{\ce{D}}$) in $\mathrm{E2}$ Elimination`,
          promptTex: String.raw`Take an aliphatic $\ce{C-H}$ stretching wavenumber of $\tilde{\nu}_{\ce{C-H}} = 3000\;\mathrm{cm^{-1}}$ and atomic masses $m_{\ce{C}} = 12.000\;\mathrm{u}$, $m_{\ce{H}} = 1.0078\;\mathrm{u}$, and $m_{\ce{D}} = 2.0141\;\mathrm{u}$.
(a) Calculate the harmonic $\ce{C-D}$ stretching wavenumber $\tilde{\nu}_{\ce{C-D}}$.
(b) Compute the zero-point energy difference $\Delta\mathrm{ZPE}$ (in $\mathrm{kJ\cdot mol^{-1}}$) and the maximum semiclassical primary KIE $\dfrac{k_{\ce{H}}}{k_{\ce{D}}}$ at $T = 298.15\;\mathrm{K}$ (using $N_A h c = 11.9627\;\mathrm{J\cdot mol^{-1}\cdot cm}$ and $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$).`,
          stepsNote: String.raw`Compute the reduced masses $\mu_{\ce{C-H}}$ and $\mu_{\ce{C-D}}$, scale $\tilde{\nu}$ by $\sqrt{\mu_{\ce{C-H}}/\mu_{\ce{C-D}}}$, and insert $\Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}})$ into the Boltzmann exponential.`,
          solutionTex: String.raw`(a) **Reduced masses and $\ce{C-D}$ stretch:**
$$\mu_{\ce{C-H}} = \dfrac{12.000 \times 1.0078}{12.000 + 1.0078} = 0.9297\;\mathrm{u}, \qquad \mu_{\ce{C-D}} = \dfrac{12.000 \times 2.0141}{12.000 + 2.0141} = 1.7246\;\mathrm{u}.$$
$$\tilde{\nu}_{\ce{C-D}} = \tilde{\nu}_{\ce{C-H}}\sqrt{\dfrac{\mu_{\ce{C-H}}}{\mu_{\ce{C-D}}}} = 3000\;\mathrm{cm^{-1}} \times \sqrt{\dfrac{0.9297}{1.7246}} = 3000 \times 0.73423 = 2202.7\;\mathrm{cm^{-1}}.$$

(b) **Zero-point energy difference and KIE:**
$$\Delta\mathrm{ZPE} = \dfrac{1}{2} N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}}) = \dfrac{1}{2}(11.9627\;\mathrm{J\cdot mol^{-1}\cdot cm})(3000 - 2202.7\;\mathrm{cm^{-1}}) = 4.769 \times 10^{3}\;\mathrm{J\cdot mol^{-1}} = 4.77\;\mathrm{kJ\cdot mol^{-1}}.$$
At $T = 298.15\;\mathrm{K}$, $RT = (8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K}) = 2.4790\;\mathrm{kJ\cdot mol^{-1}}$:
$$\left(\dfrac{k_{\ce{H}}}{k_{\ce{D}}}\right)_{\max} = \exp\!\left(\dfrac{4.769}{2.4790}\right) = \exp(1.9238) = 6.85.$$
Experimentally, $\mathrm{E2}$ elimination of $\ce{PhCH2CH2Br}$ with $\ce{EtO-}$ yields $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} = 7.1$, matching complete symmetrical $\ce{C-H}$ cleavage in the rate-determining transition state.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-1-1',
          number: '27.1',
          title: String.raw`Hammett $\mathrm{p}K_a$ Calculation for $p$-Nitrobenzoic Acid`,
          difficulty: 'Foundational',
          promptTex: String.raw`Benzoic acid ionization in water at $298.15\;\mathrm{K}$ defines $\rho \equiv +1.00$ with $\mathrm{p}K_a(\text{parent}) = 4.20$. Using $\sigma_p(\ce{-NO2}) = +0.78$, calculate the $\mathrm{p}K_a$ of $p$-nitrobenzoic acid and its equilibrium acid dissociation constant $K_a$.`,
          hintTex: String.raw`Use $\log_{10}\!\left(\dfrac{K_a(X)}{K_a(H)}\right) = \mathrm{p}K_a(H) - \mathrm{p}K_a(X) = \rho\sigma$.`,
          solutionTex: String.raw`$$\mathrm{p}K_a(p\text{-}\ce{NO2}) = 4.20 - (1.00)(+0.78) = 3.42, \qquad K_a = 10^{-3.42} = 3.80 \times 10^{-4}.$$
The strongly electron-withdrawing nitro group stabilizes the negatively charged carboxylate conjugate base ($\ce{ArCOO-}$), making $p$-nitrobenzoic acid $10^{0.78} = 6.0$-fold stronger than benzoic acid.`,
        },
        {
          id: 'chem-pp-27-1-2',
          number: '27.2',
          title: String.raw`Carbocation Rearrangement vs. Concerted $\mathrm{E2}$ Control`,
          difficulty: 'Standard',
          promptTex: String.raw`When $3$-bromo-$2,2$-dimethylbutane ($\ce{(CH3)3C-CH(Br)CH3}$) is heated in neat ethanol ($\ce{EtOH}$), the major substitution product is **$2$-ethoxy-$2,3$-dimethylbutane**, *not* $3$-ethoxy-$2,2$-dimethylbutane. By contrast, heating the same bromide with $\ce{KO}t\text{-}\ce{Bu}$ in $t\text{-}\ce{BuOH}$ gives exclusively **$3,3$-dimethylbut-$1$-ene**. Write the curved-arrow steps explaining both outcomes.`,
          hintTex: String.raw`In neat $\ce{EtOH}$, ionization gives a $2^\circ$ carbocation adjacent to a quaternary carbon (capable of a $1,2$-methyl shift). With $\ce{KO}t\text{-}\ce{Bu}$, concerted $\mathrm{E2}$ bypasses the carbocation completely.`,
          solutionTex: String.raw`- **Neat $\ce{EtOH}$ ($\mathrm{S_N1}$ + Wagner-Meerwein shift):** (1) $\ce{C-Br}$ heterolysis yields the $2^\circ$ carbocation $\ce{(CH3)3C-\overset{+}{C}HCH3}$. (2) One $\ce{C-CH3}$ bonding pair on $\mathrm{C}_2$ migrates via a $1,2$-methyl shift into the empty $p$ orbital at $\mathrm{C}_3$, generating the far more stable $3^\circ$ carbocation $\ce{(CH3)2\overset{+}{C}-CH(CH3)2}$. (3) $\ce{EtOH}$ lone-pair capture followed by deprotonation produces **$2$-ethoxy-$2,3$-dimethylbutane**.
- **$\ce{KO}t\text{-}\ce{Bu}$ ($\mathrm{E2}$):** Strong bulky base executes concerted three-arrow anti-periplanar $\beta$-deprotonation at the terminal methyl ($\mathrm{C}_1$) before ionization can occur, yielding **$3,3$-dimethylbut-$1$-ene** without skeletal rearrangement.`,
        },
        {
          id: 'chem-pp-27-1-3',
          number: '27.3',
          title: String.raw`Diagnosing $\mathrm{E2}$ vs. $\mathrm{E1cb}$ from Hammett $\rho$ and Primary KIE`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider base-induced elimination of substituted $2$-arylethyl substrates $\ce{Ar-CH2CH2-X}$ with $\ce{EtO-}/\ce{EtOH}$:
- For $\ce{X} = \ce{Br}$: $\rho = +2.14$, $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} = 7.1$, and no deuterium incorporation into recovered starting material occurs in $\ce{EtOD}$.
- For $\ce{X} = \ce{F}$ (with strongly withdrawing $\ce{Ar} = p\text{-}\ce{O2NC6H4}$): $\rho = +3.12$, $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} = 1.08$, and deuterium exchanges rapidly into the benzylic $\ce{CH2}$ of recovered starting material in $\ce{EtOD}$.
Derive the kinetic rate law for the two-step **$\mathrm{E1cb}$** mechanism (reversible carbanion formation followed by slow $\ce{X-}$ expulsion) and explain how both datasets uniquely assign the mechanism.`,
          hintTex: String.raw`Apply the pre-equilibrium approximation $K_1 = \dfrac{[\ce{Ar\overline{C}HCH2X}][\ce{BH}]}{[\ce{ArCH2CH2X}][\ce{B-}]}$ to Step 1, then express $r = k_2[\ce{Ar\overline{C}HCH2X}]$.`,
          solutionTex: String.raw`1. **$\mathrm{E1cb}$ pre-equilibrium rate law:**
   $$\ce{Ar-CH2CH2-X + B- <=>[k_1][k_{-1}] Ar-\overline{C}H-CH2-X + BH} \xrightarrow{k_2\;(\text{RDS})} \ce{Ar-CH=CH2 + X-}.$$
   When $k_{-1}[\ce{BH}] \gg k_2$, the carbanion equilibrates rapidly before fluoride departure:
   $$[\ce{Ar\overline{C}HCH2X}] = \dfrac{k_1}{k_{-1}}\dfrac{[\ce{ArCH2CH2X}][\ce{B-}]}{[\ce{BH}]} \implies r_{\mathrm{E1cb}} = \dfrac{k_1 k_2}{k_{-1}}\dfrac{[\ce{ArCH2CH2X}][\ce{B-}]}{[\ce{BH}]}.$$
2. **Mechanistic assignment:**
   - **$\ce{X} = \ce{Br}$ ($\mathrm{E2}$):** Large primary KIE ($7.1$) proves $\ce{C-H}$ breaks in the RDS; zero $\ce{H/D}$ exchange rules out a reversible carbanion; moderate positive $\rho = +2.14$ indicates partial $\delta^-$ character in a concerted $\mathrm{E2}$ transition state.
   - **$\ce{X} = \ce{F}$ (reversible $\mathrm{E1cb}$):** Rapid $\ce{H/D}$ exchange directly traps the carbanion intermediate; $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx 1.08$ proves $\ce{C-H}$ cleavage is *not* rate-determining (slow $\ce{C-F}$ cleavage is the RDS); large positive $\rho = +3.12$ confirms nearly full negative charge ($-1$) on the benzylic carbon prior to fluoride loss.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`$\mathrm{S_N2}$ & $\mathrm{E2}$ vs. $\mathrm{S_N1}$ & $\mathrm{E1}$ Rate Laws`,
          formulaTex: String.raw`r_{\mathrm{S_N2}} = k[\ce{RX}][\ce{Nu:}], \quad r_{\mathrm{E2}} = k[\ce{RX}][\ce{B:}], \quad r_{\mathrm{S_N1/E1}} = k[\ce{RX}]`,
          conditionNote: String.raw`Bimolecular pathways require $180^\circ$ orbital alignment (backside inversion or anti-periplanar elimination).`,
        },
        {
          name: String.raw`Hammett Linear Free-Energy Equation`,
          formulaTex: String.raw`\log_{10}\!\left(\dfrac{k_X}{k_H}\right) = \rho\sigma`,
          conditionNote: String.raw`$\rho < 0$ diagnoses $\delta^+$ buildup in the TS (use $\sigma^+$ for direct resonance donors); $\rho > 0$ diagnoses $\delta^-$ buildup.`,
        },
        {
          name: String.raw`Semiclassical Primary Kinetic Isotope Effect`,
          formulaTex: String.raw`\left(\dfrac{k_{\ce{H}}}{k_{\ce{D}}}\right)_{\max} = \exp\!\left(\dfrac{N_A h c (\tilde{\nu}_{\ce{C-H}} - \tilde{\nu}_{\ce{C-D}})}{2RT}\right)`,
          conditionNote: String.raw`Values of $k_{\ce{H}}/k_{\ce{D}} \approx 2\text{ to }7$ at $298\;\mathrm{K}$ confirm rate-determining $\ce{C-H}$ bond breaking.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing an $\mathrm{S_N2}$ reaction on a tertiary ($3^\circ$) alkyl halide; backside approach to a $3^\circ$ carbon is sterically inaccessible, so $3^\circ$ halides react only via $\mathrm{E2}$, $\mathrm{S_N1}$, or $\mathrm{E1}$.`,
        String.raw`Forgetting the cyclohexane *trans*-diaxial requirement in $\mathrm{E2}$ eliminations: an equatorial leaving group cannot undergo $\mathrm{E2}$ until ring-flipping places it axial.`,
        String.raw`Drawing curved arrows backward (from an electrophile or positive charge toward a nucleophile); curved arrows *always* trace the flow of electrons from high electron density (lone pair or bond) to low electron density.`,
      ],
    },
    {
      id: 'chem-27-2',
      chapterNumber: 27,
      sectionCode: '27.2',
      title: String.raw`Electrophilic, Radical, and Oxidative Additions to Alkenes and Alkynes`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-26-2', 'chem-26-3', 'chem-27-1'],
      visualId: 'chem-alkene-addition-mechanisms',
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Molecular Orbital & Hybridization Explorer',
          context: String.raw`Inspect the exposed high-energy $\pi_{\ce{C=C}}$ HOMO of alkenes and orthogonal $\pi$ orbitals of alkynes that initiate electrophilic attack.`,
        },
      ],
      learningObjectives: [
        String.raw`Trace curved-arrow mechanism electron flow for **Markovnikov hydrohalogenation** (via carbocations), **cyclic bromonium *anti*-halogenation** ($\ce{Br2}$ and halohydrins), and **radical anti-Markovnikov $\ce{HBr}/\ce{ROOR}$** addition using single-barbed fishhook ($1\;e^-$) arrows.`,
        String.raw`Control regioselectivity and stereoselectivity across alkene hydration manifolds: acid-catalyzed hydration (Markovnikov with rearrangement), **oxymercuration-demercuration** (Markovnikov, no rearrangement), and **hydroboration-oxidation** (*syn* anti-Markovnikov).`,
        String.raw`Predict exact stereochemical outcomes for **epoxidation** ($\mathrm{mCPBA}$), **\textit{syn}-dihydroxylation** ($\ce{OsO4}$), **ozonolysis** ($\ce{O3}$), and **alkyne reductions** (Lindlar $(Z)$-alkene vs. $\ce{Na}/\ce{NH3}(l)$ $(E)$-alkene) and hydrations.`,
      ],
      overviewTex: String.raw`Whereas alkyl halides bear an electrophilic carbon, alkenes ($\ce{C=C}$) and alkynes ($\ce{C#C}$) expose high-energy, loosely held $\pi$ electrons above and below the molecular plane, making them **$\pi$-nucleophiles**. Converting one weak $\pi$ bond ($\mathrm{BDE} \approx 264\;\mathrm{kJ\cdot mol^{-1}}$) and one reagent $\sigma$ bond into two stronger $\sigma$ bonds makes **addition** strongly exothermic.

The interactive mechanism figure below contrasts the three archetypal electron-flow pathways across an alkene: (1) **Markovnikov $\ce{HBr}$ ionic addition** (two-electron $\pi \to \ce{H}$ attack generating the more substituted carbocation), (2) **cyclic bromonium $\ce{Br2}$ *anti*-addition** (concerted three-arrow bridged ion formation followed by backside $\mathrm{S_N2}$-like ring opening), and (3) **anti-Markovnikov radical $\ce{HBr}/\ce{ROOR}$ addition** (one-electron fishhook half-arrows generating the more substituted radical intermediate).`,
      lectureBlocks: [
        {
          id: 'chem-27-2-ionic-halogenation',
          heading: String.raw`1. Electrophilic $\ce{HX}$ Addition, Markovnikov Regioselectivity, and Bridged Halonium *Anti*-Addition`,
          bodyTex: String.raw`1. **Hydrohalogenation ($\ce{HX}$) and Acid-Catalyzed Hydration ($\ce{H3O+}$):**
   - **Step 1 (rate-determining protonation, 2 curved arrows):** The alkene $\pi$ bond swings out to form a $\ce{C-H}$ bond at the **less substituted** carbon (Arrow 1), pushing the $\ce{H-X}$ bonding pair onto $\ce{X}$ (Arrow 2). By **Markovnikov's rule** (explained electronically via the Hammond postulate), protonation places the positive charge at the **more substituted** carbon ($3^\circ > 2^\circ > 1^\circ$) to minimize transition-state energy.
   - **Step 2 (fast capture, 1 curved arrow):** $\ce{X-}$ (or $\ce{H2O}$) attacks the planar carbocation from either face (non-stereoselective, racemic if a new stereocenter forms). Because a free carbocation forms, $1,2$-hydride or $1,2$-alkyl shifts occur whenever a more stable carbocation is adjacent.

2. **Halogenation ($\ce{Br2}$ or $\ce{Cl2}$ in $\ce{CH2Cl2}$) via Cyclic Halonium Ions:**
   - **Step 1 (concerted bridging, 3 curved arrows):** As $\ce{Br-Br}$ approaches the alkene $\pi$ cloud, induced polarization creates $\ce{Br^{\delta+}-Br^{\delta-}}$. Simultaneously, the alkene $\pi$ bond attacks $\ce{Br^{\delta+}}$ (Arrow 1), a lone pair on that same $\ce{Br}$ donates back into the developing $\pi^*$ / empty $p$ orbital at the other carbon (Arrow 2), and the $\ce{Br-Br}$ $\sigma$ bond breaks onto the distal $\ce{Br}$ as $\ce{Br-}$ (Arrow 3). This forms a **3-membered cyclic bromonium ion**, completely preventing carbocation rearrangements.
   - **Step 2 (backside $\mathrm{S_N2}$-like ring opening, 2 curved arrows):** $\ce{Br-}$ must attack from the opposite face ($180^\circ$ backside), cleaving the ring $\ce{C-Br+}$ bond and delivering strict **100% *anti*-addition**.
   - **Stereospecific Proof:** Treating $(E)$-$2$-butene with $\ce{Br2}$ gives exclusively **meso-$2,3$-dibromobutane**; treating $(Z)$-$2$-butene gives exclusively the **racemic** $(2R,3R)/(2S,3S)$ pair.
   - **Halohydrin Formation ($\ce{Br2}/\ce{H2O}$):** In water, excess $\ce{H2O}$ outcompetes $\ce{Br-}$ in Step 2. In an unsymmetrical bromonium ion, the **more substituted carbon** carries a longer, weaker $\ce{C-Br+}$ bond and larger $\delta^+$ charge; consequently, $\ce{H2O}$ attacks the **more substituted carbon** from the *anti* face (Markovnikov regioselectivity, *anti* stereochemistry).`,
        },
        {
          id: 'chem-27-2-hydration-radical',
          heading: String.raw`2. Regio- and Stereocontrolled Hydrations and Radical $\ce{HBr}/\ce{ROOR}$ Chain Thermodynamics`,
          bodyTex: String.raw`Synthetic chemists select among three complementary hydration pathways and one radical hydrobromination pathway:

- **Oxymercuration-Demercuration ($1.\;\ce{Hg(OAc)2}, \ce{H2O};\;\;2.\;\ce{NaBH4}$):**
  Electrophilic $\ce{^+HgOAc}$ forms a bridged **mercurinium ion** (analogous to a bromonium ion, preventing rearrangements). $\ce{H2O}$ opens the bridged ion at the **more substituted carbon** (Markovnikov, *anti*), and $\ce{NaBH4}$ reductively replaces $\ce{-HgOAc}$ with $\ce{-H}$.
- **Hydroboration-Oxidation ($1.\;\ce{BH3\cdot THF};\;\;2.\;\ce{H2O2}, \ce{NaOH}$):**
  - **Step 1 (concerted 4-center *syn*-addition, 2 curved arrows):** Because boron is less electronegative than hydrogen ($\chi_{\ce{B}} = 2.04 < \chi_{\ce{H}} = 2.20$), $\ce{B^{\delta+}-H^{\delta-}}$ aligns with boron at the **less sterically hindered** terminal carbon and hydride at the **more substituted** ($\delta^+$) carbon. Both $\ce{C-B}$ and $\ce{C-H}$ form simultaneously on the **same face (*syn*-addition)**.
  - **Step 2 (stereoretentive oxidation):** Alkaline hydroperoxide ($\ce{HOO-}$) attacks boron, triggering a $1,2$-alkyl migration from $\ce{B}$ to $\ce{O}$ with **complete retention of configuration** at carbon, furnishing the **anti-Markovnikov, *syn* alcohol**.

- **Radical Anti-Markovnikov Addition of $\ce{HBr}$ with Peroxides ($\ce{ROOR}$, $\Delta$ or $h\nu$):**
  Uses **single-barbed fishhook arrows** ($1\;e^-$ transfers):
  1. *Initiation:* Weak $\ce{RO-OR}$ ($\mathrm{BDE} \approx 150\;\mathrm{kJ\cdot mol^{-1}}$) homolyzes to $2\,\ce{RO\cdot}$, which abstracts $\ce{H\cdot}$ from $\ce{HBr}$ to generate $\ce{Br\cdot}$.
  2. *Propagation Step 1:* $\ce{Br\cdot}$ adds to the **less substituted** alkene carbon so the unpaired electron resides on the **more substituted** carbon ($3^\circ > 2^\circ > 1^\circ$ radical stability).
  3. *Propagation Step 2:* The carbon radical abstracts $\ce{H\cdot}$ from $\ce{H-Br}$, giving the anti-Markovnikov alkyl bromide and regenerating $\ce{Br\cdot}$.
  - **Thermodynamic Uniqueness of $\ce{HBr}$:** Using ethylene $\pi$-bond energy ($264\;\mathrm{kJ\cdot mol^{-1}}$) and $\mathrm{BDE}(\ce{C-H}) = 410\;\mathrm{kJ\cdot mol^{-1}}$, only $\ce{HBr}$ is exothermic in **both** propagation steps:
    \begin{align}
    \ce{HBr}:&\quad \Delta H_1^\circ = 264 - 285 = -21\;\mathrm{kJ\cdot mol^{-1}}, \quad \Delta H_2^\circ = 366 - 410 = -44\;\mathrm{kJ\cdot mol^{-1}}, \\
    \ce{HCl}:&\quad \Delta H_1^\circ = 264 - 339 = -75\;\mathrm{kJ\cdot mol^{-1}}, \quad \Delta H_2^\circ = 431 - 410 = +21\;\mathrm{kJ\cdot mol^{-1}}\;(\text{chain stalls}), \\
    \ce{HI}:&\quad \Delta H_1^\circ = 264 - 218 = +46\;\mathrm{kJ\cdot mol^{-1}}\;(\text{chain stalls}), \quad \Delta H_2^\circ = 298 - 410 = -112\;\mathrm{kJ\cdot mol^{-1}}.
    \end{align}`,
        },
        {
          id: 'chem-27-2-oxidations-alkynes',
          heading: String.raw`3. Stereospecific Alkene Oxidations (Epoxidation, Dihydroxylation, Ozonolysis) and Alkyne Chemistry`,
          bodyTex: String.raw`1. **Concerted Epoxidation ($\mathrm{mCPBA}$) and *Anti*-Dihydroxylation:**
   Peroxyacids ($\ce{RCO3H}$) transfer an electrophilic oxygen atom in a single concerted **"butterfly" transition state** (4 simultaneous curved arrows), retaining alkene $(E)/(Z)$ stereochemistry completely ($100\%$ *syn*). Opening the epoxide with $\ce{H3O+}$ (acidic, attack at the more substituted $\delta^+$ carbon) or $\ce{HO-}/\ce{H2O}$ (basic, $\mathrm{S_N2}$ attack at the less hindered carbon) delivers a **\textit{trans} (\textit{anti}) $1,2$-diol**.

2. **\textit{Syn}-Dihydroxylation ($\ce{OsO4}/\mathrm{NMO}$) and Ozonolysis ($\ce{O3}$):**
   - Osmium tetroxide ($\ce{OsO4}$) undergoes concerted $[3+2]$ cycloaddition across one face of the alkene to form a cyclic **osmate ester**, which hydrolyzes *in situ* with $N$-methylmorpholine $N$-oxide ($\mathrm{NMO}$) to yield a **\textit{cis} (\textit{syn}) $1,2$-diol**.
   - Ozone ($\ce{O3}$) undergoes $1,3$-dipolar cycloaddition to an unstable molozonide, which fragments and recombines to an ozonide. **Reductive workup** ($\ce{Me2S}$ or $\ce{Zn}/\ce{AcOH}$) cleaves the $\ce{C=C}$ double bond cleanly into **aldehydes and ketones**; **oxidative workup** ($\ce{H2O2}$) oxidizes aldehyde sites further to **carboxylic acids** (and terminal $\ce{=CH2}$ to $\ce{CO2}$).

3. **Alkyne Stereoselective Reduction and Hydration (Keto-Enol Tautomerism):**
   - **Catalytic *syn*-hydrogenation** over poisoned **Lindlar catalyst** ($\ce{Pd}/\ce{CaCO3}$, $\ce{Pb(OAc)2}$, quinoline) stops cleanly at the **$(Z)$ (*cis*) alkene**.
   - **Dissolving-metal *anti*-reduction** ($\ce{Na}$ in liquid $\ce{NH3}$) proceeds via single-electron transfer (fishhook arrow) to a *trans* vinyl radical anion (minimizing electron-pair / alkyl steric repulsion), protonation by $\ce{NH3}$, second electron transfer, and second protonation to deliver exclusively the **$(E)$ (*trans*) alkene**.
   - **Alkyne Hydration:** Terminal alkynes ($\ce{R-C#C-H}$) treated with $\ce{HgSO4}/\ce{H2SO4}/\ce{H2O}$ undergo Markovnikov addition to an enol $\ce{R-C(OH)=CH2}$, which tautomerizes to a **methyl ketone** ($\ce{R-CO-CH3}$). Conversely, sterically hindered **hydroboration-oxidation** ($\text{sia}_2\ce{BH}$ or $9$-$\mathrm{BBN}$, then $\ce{H2O2}/\ce{NaOH}$) places $\ce{OH}$ on the terminal carbon, tautomerizing to an **aldehyde** ($\ce{R-CH2CHO}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-2-1',
          number: 'Example 27.2.1',
          title: String.raw`Stereospecific *Anti*-Bromination of $(E)$- vs. $(Z)$-$2$-Butene`,
          promptTex: String.raw`Draw the curved-arrow mechanism and assign the exact $(R)/(S)$ stereoisomer(s) obtained when (a) $(E)$-$2$-butene and (b) $(Z)$-$2$-butene react with $\ce{Br2}$ in $\ce{CH2Cl2}$.`,
          stepsNote: String.raw`Form the bridged bromonium ion on one face, open from the opposite ($180^\circ$) face at either equivalent carbon, and convert the resulting staggered sawhorse projection to a Fischer projection to check for an internal mirror plane.`,
          solutionTex: String.raw`(a) **$(E)$-$2$-butene + $\ce{Br2}$:**
- Concerted 3-arrow bridging forms a *trans*-$2,3$-dimethylbromonium ion (with the two $\ce{CH3}$ groups on opposite sides of the ring).
- Backside $\ce{Br-}$ attack at $\mathrm{C}_2$ (or identically $\mathrm{C}_3$) inverts that carbon, placing the two $\ce{Br}$ atoms *anti* ($180^\circ$). Rotating $180^\circ$ around $\mathrm{C}_2\text{-}\mathrm{C}_3$ into the eclipsed Fischer projection places both $\ce{Br}$ atoms on the same side and both $\ce{H}$ atoms on the opposite side, revealing an internal mirror plane ($\sigma$):
- **Product:** $100\%$ optically inactive **meso-$(2R,3S)$-$2,3$-dibromobutane**.

(b) **$(Z)$-$2$-butene + $\ce{Br2}$:**
- Bridging forms a *cis*-$2,3$-dimethylbromonium ion. Equal-probability backside attack by $\ce{Br-}$ at $\mathrm{C}_2$ vs. $\mathrm{C}_3$ breaks the mirror symmetry in opposite senses:
- **Product:** A $50:50$ **racemic mixture** of **$(2R,3R)$-$2,3$-dibromobutane** and **$(2S,3S)$-$2,3$-dibromobutane**.`,
        },
        {
          id: 'chem-ex-27-2-2',
          number: 'Example 27.2.2',
          title: String.raw`Three-Way Regio- and Stereocontrolled Hydration of $3,3$-Dimethylbut-$1$-ene`,
          promptTex: String.raw`Predict the major alcohol obtained when $3,3$-dimethylbut-$1$-ene ($\ce{(CH3)3C-CH=CH2}$) is treated with:
(a) $\ce{H2O}/\ce{H2SO4}$ (acid-catalyzed hydration),
(b) $1.\;\ce{Hg(OAc)2}, \ce{H2O};\;\;2.\;\ce{NaBH4}$ (oxymercuration-demercuration),
(c) $1.\;\ce{BH3\cdot THF};\;\;2.\;\ce{H2O2}, \ce{NaOH}$ (hydroboration-oxidation).`,
          stepsNote: String.raw`Check whether a free carbocation forms (permitting a $1,2$-methyl shift) vs. a bridged mercurinium ion vs. concerted *syn* hydroboration.`,
          solutionTex: String.raw`(a) **$\ce{H2O}/\ce{H2SO4}$:** Protonation at $\mathrm{C}_1$ forms the $2^\circ$ carbocation $\ce{(CH3)3C-\overset{+}{C}HCH3}$, which immediately undergoes a $1,2$-methyl shift to the $3^\circ$ carbocation $\ce{(CH3)2\overset{+}{C}-CH(CH3)2}$. Water capture and deprotonation yield **$2,3$-dimethylbutan-$2$-ol** (rearranged Markovnikov product).
(b) **Oxymercuration-demercuration:** The bridged mercurinium ion prevents methyl migration; water opens the ring at $\mathrm{C}_2$ and $\ce{NaBH4}$ removes mercury to give unrearranged Markovnikov **$3,3$-dimethylbutan-$2$-ol**.
(c) **Hydroboration-oxidation:** Boron bonds to the sterically accessible terminal $\mathrm{C}_1$ carbon; oxidation with $\ce{H2O2}/\ce{NaOH}$ gives anti-Markovnikov **$3,3$-dimethylbutan-$1$-ol**.`,
        },
        {
          id: 'chem-ex-27-2-3',
          number: 'Example 27.2.3',
          title: String.raw`Multistep Stereoselective Alkyne-to-Diol Synthesis`,
          promptTex: String.raw`Starting from acetylene ($\ce{HC#CH}$), ethyl bromide ($\ce{CH3CH2Br}$), and any inorganic reagents, design a stereospecific synthesis of **meso-hexane-$3,4$-diol**.`,
          stepsNote: String.raw`Two stereochemical combinations yield a *meso* internal vicinal diol: $(Z)$-alkene + *syn*-dihydroxylation ($\ce{OsO4}$), OR $(E)$-alkene + *anti*-dihydroxylation ($\mathrm{mCPBA}$ then $\ce{H3O+}$).`,
          solutionTex: String.raw`1. **Build the symmetric internal alkyne (hex-$3$-yne):**
   - Deprotonate acetylene ($\mathrm{p}K_a = 25$) with $\ce{NaNH2}$ ($\mathrm{p}K_a(\ce{NH3}) = 38$) and alkylate via $\mathrm{S_N2}$ with $\ce{CH3CH2Br}$ to obtain but-$1$-yne ($\ce{CH3CH2-C#CH}$).
   - Repeat $\ce{NaNH2}$ then $\ce{CH3CH2Br}$ to obtain **hex-$3$-yne** ($\ce{CH3CH2-C#C-CH2CH3}$).
2. **Route A (*cis*-alkene + *syn*-dihydroxylation):**
   - Hydrogenate hex-$3$-yne over **Lindlar catalyst** ($\ce{H2}/\ce{Pd}-\ce{CaCO3}/\text{quinoline}$) to obtain **$(Z)$-hex-$3$-ene**.
   - Treat with catalytic **$\ce{OsO4}$ / $\mathrm{NMO}$** (*syn*-addition of two $\ce{OH}$ groups onto the same face of the $(Z)$ double bond) $\implies$ **meso-$(3R,4S)$-hexane-$3,4$-diol**.
3. **Route B (*trans*-alkene + *anti*-dihydroxylation):**
   - Alternatively, reduce hex-$3$-yne with **$\ce{Na}/\ce{NH3}(l)$** to **$(E)$-hex-$3$-ene**, epoxidize with **$\mathrm{mCPBA}$**, and hydrolyze with **$\ce{H3O+}$** (*anti* opening) $\implies$ identical **meso-$(3R,4S)$-hexane-$3,4$-diol**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-2-1',
          number: '27.4',
          title: String.raw`Regio- and Stereoselective Hydration of $1$-Methylcyclohexene`,
          difficulty: 'Foundational',
          promptTex: String.raw`Compare the exact structure and stereochemistry of the alcohol formed when $1$-methylcyclohexene reacts with (a) $\ce{H2O}/\ce{H2SO4}$ vs. (b) $1.\;\ce{BH3\cdot THF};\;\;2.\;\ce{H2O2}, \ce{NaOH}$.`,
          hintTex: String.raw`In (b), both $\ce{H}$ and $\ce{OH}$ end up on the same face (*syn*), pushing the $\mathrm{C}_1$ methyl group to the opposite face relative to $\ce{OH}$.`,
          solutionTex: String.raw`(a) Acid hydration forms the tertiary carbocation at $\mathrm{C}_1$, yielding achiral Markovnikov **$1$-methylcyclohexanol**.
(b) Hydroboration-oxidation delivers $\ce{H}$ (at $\mathrm{C}_1$) and $\ce{OH}$ (at $\mathrm{C}_2$) in a *syn* fashion, placing $\ce{-CH3}$ and $\ce{-OH}$ on opposite faces: **racemic *trans*-$2$-methylcyclohexanol** ($(1R,2R)$ and $(1S,2S)$ enantiomers).`,
        },
        {
          id: 'chem-pp-27-2-2',
          number: '27.5',
          title: String.raw`Ozonolysis Structure Deduction of an Unknown Terpene`,
          difficulty: 'Standard',
          promptTex: String.raw`An acyclic alkene $\ce{C8H14}$ absorbs $2\;\mathrm{mol}$ of $\ce{H2}$ over $\ce{Pd/C}$. Reductive ozonolysis ($1.\;\ce{O3};\;\;2.\;\ce{Me2S}$) produces equimolar amounts of acetone ($\ce{(CH3)2C=O}$), formaldehyde ($\ce{H2C=O}$), and $2$-oxobutanal ($\ce{CH3CH2-CO-CHO}$). Determine the exact structure and IUPAC name of the alkene.`,
          hintTex: String.raw`Sum the carbons ($3 + 1 + 4 = 8$). Notice that $2$-oxobutanal has *two* newly formed carbonyl oxygens, so it must be the central fragment bridging both $\ce{C=C}$ bonds.`,
          solutionTex: String.raw`Because $\ce{C8H14}$ has $\mathrm{DoU} = 8 + 1 - \dfrac{14}{2} = 2$ and absorbs $2\;\mathrm{mol}\;\ce{H2}$, it is an acyclic diene. Two doubly bonded terminal fragments ($\ce{(CH3)2C=}$ from acetone and $\ce{H2C=}$ from formaldehyde) connect to the two carbonyl carbons of $\ce{CH3CH2-C(=O)-CH(=O)}$. There are two constitutional isomers matching these products:
1. Pairing $\ce{(CH3)2C=}$ with the ketone carbon and $\ce{=CH2}$ with the aldehyde carbon gives **$3$-ethyl-$4$-methylpenta-$1,3$-diene**: $\ce{H2C=CH-C(CH2CH3)=C(CH3)2}$.
2. Swapping the two ends ($\ce{(CH3)2C=CH-C(CH2CH3)=CH2}$) gives **$2$-ethyl-$4$-methylpenta-$1,3$-diene**.
Both conjugated $1,3$-dienes have formula $\ce{C8H14}$ and cleave cleanly to the exact same three ozonolysis products.`,
        },
        {
          id: 'chem-pp-27-2-3',
          number: '27.6',
          title: String.raw`Thermodynamic Proof of Radical $\ce{HBr}$ Selectivity Over $\ce{HCl}$ and $\ce{HI}$`,
          difficulty: 'Derivation',
          promptTex: String.raw`For propene ($\pi$-bond energy $= 264\;\mathrm{kJ\cdot mol^{-1}}$), assume the secondary $\ce{C-H}$ bond strength is $401\;\mathrm{kJ\cdot mol^{-1}}$, while $\mathrm{BDE}(\ce{C-X})$ and $\mathrm{BDE}(\ce{H-X})$ are:
- $\ce{HCl}$: $\mathrm{BDE}(\ce{C-Cl}) = 339$, $\mathrm{BDE}(\ce{H-Cl}) = 431\;\mathrm{kJ\cdot mol^{-1}}$,
- $\ce{HBr}$: $\mathrm{BDE}(\ce{C-Br}) = 285$, $\mathrm{BDE}(\ce{H-Br}) = 366\;\mathrm{kJ\cdot mol^{-1}}$,
- $\ce{HI}$: $\mathrm{BDE}(\ce{C-I}) = 218$, $\mathrm{BDE}(\ce{H-I}) = 298\;\mathrm{kJ\cdot mol^{-1}}$.
Calculate $\Delta H_1^\circ$ (radical addition) and $\Delta H_2^\circ$ ($\ce{H}$-atom abstraction) for all three hydrogen halides and prove quantitatively why peroxides reverse regioselectivity only for $\ce{HBr}$.`,
          hintTex: String.raw`Use $\Delta H^\circ = \sum \mathrm{BDE}(\text{broken}) - \sum \mathrm{BDE}(\text{formed})$ for each propagation step.`,
          solutionTex: String.raw`In Step 1 ($\ce{X\cdot} + \ce{CH3CH=CH2} \to \ce{CH3\dot{C}H-CH2X}$), we break the $\pi$ bond ($264$) and form $\ce{C-X}$:
$$\Delta H_1^\circ(\ce{HCl}) = 264 - 339 = -75, \quad \Delta H_1^\circ(\ce{HBr}) = 264 - 285 = -21, \quad \Delta H_1^\circ(\ce{HI}) = 264 - 218 = +46\;\mathrm{kJ\cdot mol^{-1}}.$$
In Step 2 ($\ce{CH3\dot{C}H-CH2X} + \ce{H-X} \to \ce{CH3CH2CH2X} + \ce{X\cdot}$), we break $\ce{H-X}$ and form the secondary $\ce{C-H}$ bond ($401$):
$$\Delta H_2^\circ(\ce{HCl}) = 431 - 401 = +30, \quad \Delta H_2^\circ(\ce{HBr}) = 366 - 401 = -35, \quad \Delta H_2^\circ(\ce{HI}) = 298 - 401 = -103\;\mathrm{kJ\cdot mol^{-1}}.$$
Because a chain reaction requires both propagation steps to be kinetically fast (exothermic or thermoneutral), $\ce{HCl}$ stalls at Step 2 ($\Delta H_2^\circ = +30\;\mathrm{kJ\cdot mol^{-1}}$) and $\ce{HI}$ stalls at Step 1 ($\Delta H_1^\circ = +46\;\mathrm{kJ\cdot mol^{-1}}$). Only **$\ce{HBr}$** is exothermic in both steps ($\Delta H_1^\circ = -21$, $\Delta H_2^\circ = -35\;\mathrm{kJ\cdot mol^{-1}}$), sustaining fast anti-Markovnikov chain propagation.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Radical Chain Propagation Enthalpies`,
          formulaTex: String.raw`\Delta H_1^\circ = \mathrm{BDE}(\pi_{\ce{C=C}}) - \mathrm{BDE}(\ce{C-X}), \qquad \Delta H_2^\circ = \mathrm{BDE}(\ce{H-X}) - \mathrm{BDE}(\ce{C-H})`,
          conditionNote: String.raw`Both steps are exothermic simultaneously only for $\ce{HBr}$, explaining unique peroxide anti-Markovnikov reactivity.`,
        },
        {
          name: String.raw`Stereochemical Matrix for Alkene Additions`,
          formulaTex: String.raw`\text{Hydroboration / }\ce{OsO4}\text{ / }\mathrm{mCPBA} = \textit{syn}, \qquad \ce{Br2}\text{ / Halohydrin} = \textit{anti}`,
          conditionNote: String.raw`Pair $(E)$/$(Z)$ substrate geometry with *syn*/*anti* mechanism to determine *meso* vs. racemic products.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing a free open carbocation during $\ce{Br2}$ addition to an alkene; halogenation proceeds strictly through a bridged cyclic halonium ion, giving $100\%$ *anti*-addition with zero rearrangement.`,
        String.raw`Applying peroxides ($\ce{ROOR}$) to $\ce{HCl}$ or $\ce{HI}$ expecting anti-Markovnikov products; only $\ce{HBr}$ undergoes the peroxide radical chain effect.`,
        String.raw`Confusing Lindlar hydrogenation ($\ce{H2}/\text{Lindlar} \to (Z)$-alkene) with dissolving-metal reduction ($\ce{Na}/\ce{NH3}(l) \to (E)$-alkene).`,
      ],
    },
    {
      id: 'chem-27-3',
      chapterNumber: 27,
      sectionCode: '27.3',
      title: String.raw`Electrophilic & Nucleophilic Aromatic Substitution ($\mathrm{EAS}$, $\mathrm{S_NAr}$, Benzyne, and Diazonium Chemistry)`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-26-4', 'chem-26-5', 'chem-27-2'],
      visualId: 'chem-aromatic-eas-mechanisms',
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Huckel Molecular Orbital Explorer',
          context: String.raw`Compare benzene's closed-shell $6\pi$ aromatic resonance stabilization ($150\;\mathrm{kJ\cdot mol^{-1}}$) against the interrupted $4\pi$ pentadienyl Wheland arenium intermediate.`,
        },
      ],
      learningObjectives: [
        String.raw`Draw complete curved-arrow mechanism electron flow for **Electrophilic Aromatic Substitution ($\mathrm{EAS}$)** (nitration, sulfonation, halogenation, Friedel-Crafts alkylation/acylation), showing all three resonance contributors of the **Wheland arenium $\sigma$-complex** and fast rearomatization.`,
        String.raw`Classify substituents into **activating *ortho/para* directors**, **deactivating halogen *ortho/para* directors**, and **deactivating *meta* directors**, and calculate quantitative **partial rate factors** ($f_o$, $f_m$, $f_p$) from isomer ratios and relative rates.`,
        String.raw`Contrast **Nucleophilic Aromatic Substitution ($\mathrm{S_NAr}$)** via the anionic **Meisenheimer complex** (rate order $\ce{Ar-F} \gg \ce{Ar-Cl} \approx \ce{Ar-Br} > \ce{Ar-I}$) against the **benzyne elimination-addition** pathway and **arenediazonium ($\ce{Ar-N2+}$)** Sandmeyer syntheses.`,
      ],
      overviewTex: String.raw`Unlike simple alkenes, benzene does not undergo net addition with $\ce{Br2}$ or $\ce{HNO3}$ because permanent saturation would forfeit its $150\;\mathrm{kJ\cdot mol^{-1}}$ ($36\;\mathrm{kcal\cdot mol^{-1}}$) aromatic resonance stabilization. Instead, aromatic rings undergo **substitution**, restoring the intact $6\pi$ Hückel sextet in the final step.

In the mechanism visual below, switch between **$\mathrm{EAS}$ Nitration** (where a benzene $\pi$ bond attacks $\ce{NO2+}$ to form the positively charged resonance-delocalized **Wheland arenium ion**, followed by $\ce{HSO4-}$-mediated rearomatization) and **$\mathrm{S_NAr}$ Addition-Elimination** (where an electron-poor ring bearing *ortho*/*para* $\ce{-NO2}$ groups accepts a nucleophile to form an anionic **Meisenheimer complex**, then expels the halide).`,
      lectureBlocks: [
        {
          id: 'chem-27-3-eas-mechanisms',
          heading: String.raw`1. The Two-Step $\mathrm{EAS}$ Mechanism and Electrophile Generation`,
          bodyTex: String.raw`Every classical $\mathrm{EAS}$ reaction shares a universal two-step pathway after generating a potent electrophile $\ce{E+}$:

- **Step 1 (Rate-Determining Electrophilic Attack):** A $\pi$ bond of the benzene ring swings out to form a $\sigma$ bond to $\ce{E+}$ (1 curved arrow), breaking aromaticity and generating a **Wheland arenium ion ($\sigma$-complex)** whose positive charge is delocalized over the *ortho*, *para*, and *ortho* carbons (3 resonance contributors).
- **Step 2 (Fast Rearomatization):** A weak base ($\ce{HSO4-}$, $\ce{FeBr4-}$, $\ce{AlCl4-}$, or $\ce{H2O}$) abstracts the proton on the $sp^3$ *ipso* carbon (Arrow 1) while the $\ce{C-H}$ bonding pair collapses back into the ring (Arrow 2) to regenerate the $6\pi$ aromatic ring. Because $\ce{C-H}$ cleavage occurs after the RDS, ordinary $\mathrm{EAS}$ reactions show **no primary KIE** ($\dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx 1.0$, with sulfonation as a notable reversible exception where $\dfrac{k_{\ce{H}}}{k_{\ce{D}}} \approx 2$).

$$\begin{array}{llll}
\hline
\textbf{Reaction} & \textbf{Reagents} & \textbf{Active Electrophile (}\ce{E+}\textbf{)} & \textbf{Key Mechanistic Feature} \\
\hline
\textbf{Nitration} & \ce{HNO3} / \ce{H2SO4} & \ce{O=\overset{+}{N}=O}\;\text{(nitronium)} & \text{Protonation of }\ce{HNO3}\text{ loses }\ce{H2O}\text{ to form linear }\ce{NO2+} \\
\textbf{Sulfonation} & \ce{SO3} / \ce{H2SO4}\;\text{(fuming)} & \ce{SO3}\;/\;\ce{HSO3+} & \textbf{Reversible:}\;\text{dilute }\ce{H2SO4}/\Delta\text{ removes }\ce{-SO3H} \\
\textbf{Halogenation} & \ce{Br2}/\ce{FeBr3}\;\text{or}\;\ce{Cl2}/\ce{FeCl3} & \ce{Br^{\delta+}-Br-\overset{-}{Fe}Br3} & \text{Lewis acid polarizes }\ce{X-X}\text{ (no free }\ce{Br+}\text{)} \\
\textbf{F-C Alkylation} & \ce{R-Cl} / \ce{AlCl3} & \ce{R+}\;\text{or}\;\ce{R^{\delta+}-Cl-\overset{-}{Al}Cl3} & \text{Rearranges; polyalkylates; fails on deactivated rings} \\
\textbf{F-C Acylation} & \ce{RCOCl} / \ce{AlCl3} & \ce{R-C#\overset{+}{O}:}\;\text{(acylium)} & \text{No rearrangement; no polyacylation (deactivating }\ce{-COR}\text{)} \\
\hline
\end{array}$$

- **Friedel-Crafts & Blocking-Group Notes:** Alkylation suffers three limits: carbocation rearrangement, polyalkylation (the alkylated product is more activated), and failure on strongly deactivated rings ($\ce{-NO2}$, $\ce{-COR}$, $\ce{-NR3+}$) or basic $\ce{-NH2}$ (which complexes $\ce{AlCl3}$). By contrast, Friedel-Crafts acylation proceeds through a resonance-stabilized acylium ion that never rearranges, and subsequent **Clemmensen** ($\ce{Zn(Hg)/HCl}$) or **Wolff-Kishner** ($\ce{H2NNH2/KOH}$) reduction converts $\ce{-COR}$ cleanly to a primary alkyl chain $\ce{-CH2R}$. Reversible sulfonation also serves as a removable *para*-blocking group.`,
        },
        {
          id: 'chem-27-3-directing-prf',
          heading: String.raw`2. Substituent Directing Effects and Quantitative Partial Rate Factors ($f_o, f_m, f_p$)`,
          bodyTex: String.raw`A substituent $\ce{G}$ already attached to benzene controls both **reaction rate** and **regioselectivity** by stabilizing or destabilizing the Wheland arenium transition state:

1. **Activating, *ortho/para*-Directing Groups:**
   - **Strong resonance donors ($\ce{-O-}$, $\ce{-NH2}$, $\ce{-NR2}$, $\ce{-OH}$, $\ce{-OR}$, $\ce{-NHCOR}$):** When $\ce{E+}$ attacks *ortho* or *para* to $\ce{G}$, one resonance contributor places the positive charge **directly on the carbon bearing $\ce{G}$**, enabling a fourth, all-octet oxonium/iminium resonance contributor ($\ce{C=\overset{+}{O}R}$).
   - **Alkyl & aryl groups ($\ce{-CH3}$, $\ce{-R}$, $\ce{-Ph}$):** Stabilize the *ortho/para* carbocation via hyperconjugation and $\sigma$-induction.
2. **Deactivating, *ortho/para*-Directing Halogens ($\ce{-F}$, $\ce{-Cl}$, $\ce{-Br}$, $\ce{-I}$):**
   - Strong electronegativity withdraws electron density inductively ($-I > +M$), **slowing** substitution at all positions relative to benzene ($k_{\mathrm{rel}} < 1$). However, lone-pair $\pi$-donation ($+M$) into the *ortho*/*para* carbocation selectively lowers the *ortho*/*para* barrier relative to *meta*, making halogens **\textit{ortho}/\textit{para}-directing**.
3. **Deactivating, *meta*-Directing Groups ($\ce{-NO2}$, $\ce{-NR3+}$, $\ce{-CF3}$, $\ce{-CN}$, $\ce{-SO3H}$, $\ce{-COR}$, $\ce{-COOR}$):**
   - Both inductively and by resonance ($-I$, $-M$), these groups place partial or full positive charge adjacent to the ring. Attack at *ortho* or *para* places the arenium positive charge directly adjacent to this $\delta^+$ atom (severe electrostatic destabilization); attack at **\textit{meta}** avoids that high-energy contributor, making *meta* the least destabilized pathway.

**Quantitative Partial Rate Factors ($f_o, f_m, f_p$):**
To compare the intrinsic reactivity of a single *ortho*, *meta*, or *para* C-H site against a single C-H site on unsubstituted benzene (which has $6$ equivalent sites, vs. $2$ *ortho*, $2$ *meta*, and $1$ *para* sites on $\ce{C6H5G}$), we define:
\begin{equation}
f_o = \dfrac{6}{2}\!\left(\dfrac{\%\,o}{100}\right) k_{\mathrm{rel}} = 3\!\left(\dfrac{\%\,o}{100}\right) k_{\mathrm{rel}}, \qquad f_m = 3\!\left(\dfrac{\%\,m}{100}\right) k_{\mathrm{rel}}, \qquad f_p = 6\!\left(\dfrac{\%\,p}{100}\right) k_{\mathrm{rel}}.
\end{equation}
Any site with $f > 1$ is activated relative to a benzene $\ce{C-H}$ site; any site with $f < 1$ is deactivated. Self-consistency always requires $\dfrac{2f_o + 2f_m + f_p}{6} = k_{\mathrm{rel}}$.`,
        },
        {
          id: 'chem-27-3-snar-benzyne-diazonium',
          heading: String.raw`3. Nucleophilic Aromatic Substitution ($\mathrm{S_NAr}$), Benzyne Elimination-Addition, and Diazonium Syntheses`,
          bodyTex: String.raw`Aryl halides ($\ce{Ar-X}$) cannot undergo $\mathrm{S_N2}$ (backside approach is blocked inside the ring) or $\mathrm{S_N1}$ (phenyl cation is orthogonal to the $\pi$ system and extremely unstable). Instead, aryl halides substitute via two distinct pathways, complemented by diazonium chemistry:

1. **Addition-Elimination ($\mathrm{S_NAr}$) via the Meisenheimer Complex:**
   - **Requirements:** One or more strong resonance electron-withdrawing groups ($\ce{-NO2}$, $\ce{-CN}$, $\ce{-COR}$) located **\textit{ortho} or \textit{para}** to the leaving group $\ce{X}$.
   - **Electron flow:** Step 1 (RDS): $\ce{Nu:}$ attacks the *ipso* carbon (Arrow 1), pushing the ring $\pi$ electrons onto the *ortho*/*para* carbons and directly into the $\ce{-NO2}$ group (Arrows 2-3) to form a stabilized anionic **Meisenheimer $\sigma$-complex**. Step 2 (fast): the $\pi$ electrons collapse back to restore aromaticity while expelling $\ce{X-}$.
   - **Diagnostic Halide Reactivity Order:** Because Step 1 (nucleophilic addition, not $\ce{C-X}$ cleavage) is rate-determining, the most electronegative halogen creates the largest *ipso* $\delta^+$ and stabilizes the anionic Meisenheimer TS most effectively:
     $$\ce{Ar-F} \gg \ce{Ar-Cl} \approx \ce{Ar-Br} > \ce{Ar-I} \quad (\text{exact opposite of }\mathrm{S_N1}/\mathrm{S_N2}).$$

2. **Elimination-Addition via Benzyne ($\ce{C6H4}$):**
   - Without activating $\ce{-NO2}$ groups, chlorobenzene reacts only with an extraordinarily strong base ($\ce{NaNH2}$ in liquid $\ce{NH3}$ at $-33^\circ\mathrm{C}$, or molten $\ce{NaOH}$ at $350^\circ\mathrm{C}$).
   - **Electron flow:** $\ce{NH2-}$ deprotonates the *ortho* $\ce{C-H}$ (Arrow 1), collapsing the $\ce{C-H}$ electrons into an extra in-plane $\pi$ bond (Arrow 2) and expelling $\ce{Cl-}$ (Arrow 3) to form the strained, symmetric **benzyne** intermediate. Because $\ce{NH2-}$ subsequently attacks either end of the triple bond equally, $^{14}\mathrm{C}$-labeled chlorobenzene yields a **$50:50$ mixture of ipso- and *cine*-(*ortho*)-substituted aniline**.

3. **Arenediazonium Salts ($\ce{Ar-N2+}$) as Universal Synthetic Hubs:**
   Treating an aniline ($\ce{Ar-NH2}$) with $\ce{NaNO2}/\ce{HCl}$ at $0^\circ\mathrm{C}$ forms $\ce{Ar-N2+Cl-}$. Because $\ce{N2}$ is an exceptionally favorable neutral leaving group, $\ce{Ar-N2+}$ converts cleanly into substituents unreachable by direct $\mathrm{EAS}$:
   - **Sandmeyer reactions:** $\ce{CuCl} \to \ce{Ar-Cl}$; $\ce{CuBr} \to \ce{Ar-Br}$; $\ce{CuCN} \to \ce{Ar-CN}$.
   - **Iodination & Fluorination:** $\ce{KI} \to \ce{Ar-I}$; **Balz-Schiemann** ($\ce{HBF4}$, $\Delta$) $\to \ce{Ar-F}$.
   - **Hydrolysis & Deamination:** $\ce{H2O}/\Delta \to \ce{Ar-OH}$; **$\ce{H3PO2}$** $\to \ce{Ar-H}$ (removes an $\ce{-NH2}$ directing group after using it to control regioselectivity).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-3-1',
          number: 'Example 27.3.1',
          title: String.raw`Partial Rate Factors for Nitration of Toluene vs. Chlorobenzene`,
          promptTex: String.raw`In competitive nitration against benzene, toluene reacts with $k_{\mathrm{rel}} = 25$ and isomer distribution $63\%$ *ortho*, $3\%$ *meta*, and $34\%$ *para*. Chlorobenzene reacts with $k_{\mathrm{rel}} = 0.033$ and isomer distribution $30\%$ *ortho*, $1\%$ *meta*, and $69\%$ *para*.
(a) Calculate $f_o$, $f_m$, and $f_p$ for both substrates and verify $\dfrac{2f_o + 2f_m + f_p}{6} = k_{\mathrm{rel}}$.
(b) Explain why chlorobenzene has $f_p < 1$ yet is strongly *para*-selective.`,
          stepsNote: String.raw`Apply $f_o = 3(\%\,o/100)k_{\mathrm{rel}}$, $f_m = 3(\%\,m/100)k_{\mathrm{rel}}$, and $f_p = 6(\%\,p/100)k_{\mathrm{rel}}$.`,
          solutionTex: String.raw`(a) **Toluene ($k_{\mathrm{rel}} = 25$):**
$$f_o = 3(0.63)(25) = 47.25, \qquad f_m = 3(0.03)(25) = 2.25, \qquad f_p = 6(0.34)(25) = 51.0.$$
Check: $\dfrac{2(47.25) + 2(2.25) + 51.0}{6} = \dfrac{94.5 + 4.5 + 51.0}{6} = 25.0$. Every position on toluene is activated ($f > 1$), with *para* slightly exceeding *ortho* per site ($51.0 > 47.25$) because of mild steric hindrance at *ortho*.

**Chlorobenzene ($k_{\mathrm{rel}} = 0.033$):**
$$f_o = 3(0.30)(0.033) = 0.0297, \qquad f_m = 3(0.01)(0.033) = 0.00099, \qquad f_p = 6(0.69)(0.033) = 0.137.$$
Check: $\dfrac{2(0.0297) + 2(0.00099) + 0.1366}{6} = 0.0330$.

(b) **Why chlorobenzene is deactivated yet *o/p*-directing:**
Because chlorine's strong $-I$ inductive pull deactivates all ring carbons, even its fastest site has $f_p = 0.137 < 1$. However, chlorine's lone-pair $+M$ resonance donation stabilizes the *para* (and *ortho*) Wheland cation far better than *meta*, yielding an intrinsic selectivity ratio $\dfrac{f_p}{f_m} = \dfrac{0.137}{0.00099} = 138$.`,
        },
        {
          id: 'chem-ex-27-3-2',
          number: 'Example 27.3.2',
          title: String.raw`Order-of-Operations $\mathrm{EAS}$ Synthesis of $p$-Nitrobenzoic Acid vs. $m$-Nitrobenzoic Acid`,
          promptTex: String.raw`Starting from benzene, propose efficient multistep syntheses of (a) **$p$-nitrobenzoic acid**, (b) **$m$-nitrobenzoic acid**, and (c) **$1,3,5$-tribromobenzene**.`,
          stepsNote: String.raw`In (a) vs. (b), control whether the *o/p*-directing methyl group is oxidized before or after nitration. In (c), exploit aniline's powerful triple *o/p* activation followed by diazotization and $\ce{H3PO2}$ deamination.`,
          solutionTex: String.raw`(a) **$p$-Nitrobenzoic acid:**
1. Friedel-Crafts methylation ($\ce{CH3Cl}/\ce{AlCl3}$) $\to$ toluene (*o/p*-director). (Alternatively, acylate with $\ce{CH3COCl}/\ce{AlCl3}$ or formylate to avoid polyalkylation.)
2. Nitrate ($\ce{HNO3}/\ce{H2SO4}$) and separate major **$p$-nitrotoluene** from *o*-nitrotoluene.
3. Benzylic oxidation ($\ce{KMnO4}, \ce{H2O}, \Delta$, then $\ce{H3O+}$) $\to$ **$p$-nitrobenzoic acid**.

(b) **$m$-Nitrobenzoic acid:**
1. Convert benzene to toluene (as above), then **oxidize first** ($\ce{KMnO4}, \Delta$, then $\ce{H3O+}$) to **benzoic acid** (*meta*-director).
2. Nitrate benzoic acid ($\ce{HNO3}/\ce{H2SO4}$) $\to$ **$m$-nitrobenzoic acid**.

(c) **$1,3,5$-Tribromobenzene:**
Direct bromination of benzene stops at *o/p*-substituted products ($1,2,4$-tribromobenzene). Instead:
1. Nitrate benzene ($\ce{HNO3}/\ce{H2SO4}$) $\to$ nitrobenzene, then reduce ($\ce{Fe}/\ce{HCl}$ or $\ce{H2}/\ce{Pd}$) $\to$ **aniline** ($\ce{C6H5NH2}$).
2. Treat aniline with excess $\ce{Br2}$ in $\ce{H2O}$ (no Lewis acid needed) $\to$ **$2,4,6$-tribromoaniline**.
3. Diazotize ($\ce{NaNO2}/\ce{HCl}, 0^\circ\mathrm{C}$) and reduce with **$\ce{H3PO2}$** to replace $\ce{-N2+}$ with $\ce{-H}$ $\implies$ **$1,3,5$-tribromobenzene**.`,
        },
        {
          id: 'chem-ex-27-3-3',
          number: 'Example 27.3.3',
          title: String.raw`Distinguishing $\mathrm{S_NAr}$ vs. Benzyne Mechanisms`,
          promptTex: String.raw`Predict the major organic product and mechanism for:
(a) $1$-fluoro-$2,4$-dinitrobenzene (Sanger's reagent) + $\ce{CH3NH2}$,
(b) $p$-chlorotoluene labeled with $^{14}\mathrm{C}$ at $\mathrm{C}_1$ (bearing $\ce{Cl}$) treated with $\ce{NaNH2}$ in liquid $\ce{NH3}$.`,
          stepsNote: String.raw`Check for *ortho*/*para* $\ce{-NO2}$ groups enabling Meisenheimer stabilization vs. an unactivated aryl chloride requiring benzyne elimination-addition.`,
          solutionTex: String.raw`(a) **$\mathrm{S_NAr}$ Addition-Elimination:** Two strong resonance acceptors ($\ce{-NO2}$) sit *ortho* and *para* to $\ce{F}$. The $\ce{CH3NH2}$ lone pair attacks $\mathrm{C}_1$ (rate-determining) to form a deeply delocalized Meisenheimer anion spanning both nitro groups, then collapses to expel $\ce{F-}$, giving **$N$-methyl-$2,4$-dinitroaniline** selectively at $\mathrm{C}_1$ (zero rearrangement).
(b) **Benzyne Elimination-Addition:** No electron-withdrawing group is present to stabilize a Meisenheimer anion. $\ce{NH2-}$ deprotonates $\mathrm{C}_2$ (*ortho* to $\ce{Cl}$) and expels $\ce{Cl-}$ to form $4$-methylbenzyne (triple bond between $^{14}\mathrm{C}_1$ and $\mathrm{C}_2$). Subsequent addition of $\ce{NH2-}$ occurs nearly equally at both carbons of the triple bond, producing an approximately **$50:50$ mixture of $p$-toluidine** ($\ce{-NH2}$ at $^{14}\mathrm{C}_1$) and **$m$-toluidine** ($\ce{-NH2}$ at $\mathrm{C}_2$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-3-1',
          number: '27.7',
          title: String.raw`Directing Control in Disubstituted Benzenes`,
          difficulty: 'Foundational',
          promptTex: String.raw`Predict the major mononitration product ($\ce{HNO3}/\ce{H2SO4}$) of (a) $p$-nitrotoluene and (b) $m$-methoxybenzoic acid.`,
          hintTex: String.raw`When two substituents compete, the **more strongly activating** substituent always dominates regioselectivity (and steric hindrance disfavors attack between two *meta* groups).`,
          solutionTex: String.raw`(a) In $p$-nitrotoluene, $\ce{-CH3}$ directs *ortho* to itself and $\ce{-NO2}$ directs *meta* to itself; both reinforce the exact same positions $\implies$ **$2,4$-dinitrotoluene**.
(b) In $m$-methoxybenzoic acid, $\ce{-OCH3}$ is a strong *o/p*-activator while $\ce{-COOH}$ is a *meta*-deactivator; $\ce{-OCH3}$ dominates. Avoiding the sterically congested $\mathrm{C}_2$ site between the two substituents, nitration occurs *para* (and *ortho* at $\mathrm{C}_6$) to $\ce{-OCH3}$ $\implies$ **$5$-methoxy-$2$-nitrobenzoic acid** (major) + $3$-methoxy-$4$-nitrobenzoic acid.`,
        },
        {
          id: 'chem-pp-27-3-2',
          number: '27.8',
          title: String.raw`Avoiding Rearrangement in $n$-Propylbenzene Synthesis`,
          difficulty: 'Standard',
          promptTex: String.raw`Explain why treating benzene with $1$-chloropropane ($\ce{CH3CH2CH2Cl}$) and $\ce{AlCl3}$ gives mostly **isopropylbenzene (cumene)** instead of $n$-propylbenzene, and write the two-step alternative synthesis that yields pure $n$-propylbenzene.`,
          hintTex: String.raw`A $1^\circ$ propyl-$\ce{AlCl3}$ complex rearranges via a $1,2$-hydride shift to the $2^\circ$ isopropyl carbocation. Use Friedel-Crafts acylation followed by carbonyl reduction instead.`,
          solutionTex: String.raw`1. With $\ce{CH3CH2CH2Cl}/\ce{AlCl3}$, a $1,2$-hydride shift converts the incipient $1^\circ$ propyl electrophile into the much more stable $2^\circ$ isopropyl carbocation ($\ce{(CH3)2\overset{+}{C}H}$), giving $\approx 70\%$ isopropylbenzene.
2. **Clean 2-step synthesis:** (1) Friedel-Crafts acylation with propanoyl chloride ($\ce{CH3CH2COCl}/\ce{AlCl3}$) proceeds via the non-rearranging acylium ion $\ce{CH3CH2-C#O+}$ to give **propiophenone** ($\ce{PhCOCH2CH3}$). (2) Clemmensen reduction ($\ce{Zn(Hg)}/\ce{HCl}, \Delta$) or Wolff-Kishner reduction ($\ce{H2NNH2}, \ce{KOH}, \Delta$) reduces the carbonyl cleanly to **$n$-propylbenzene**.`,
        },
        {
          id: 'chem-pp-27-3-3',
          number: '27.9',
          title: String.raw`Quantitative Partial Rate Factors and Steric $o/p$ Ratio in *tert*-Butylbenzene Nitration`,
          difficulty: 'Derivation',
          promptTex: String.raw`Nitration of *tert*-butylbenzene proceeds with $k_{\mathrm{rel}} = 15.7$ and isomer distribution $12\%$ *ortho*, $8\%$ *meta*, and $80\%$ *para*.
(a) Calculate $f_o$, $f_m$, and $f_p$.
(b) Compare the $\dfrac{f_o}{f_p}$ ratio of *tert*-butylbenzene against toluene ($\dfrac{f_o}{f_p} = \dfrac{47.25}{51.0} = 0.926$) and calculate the extra steric activation free-energy penalty $\Delta\Delta G^\ddagger_{\text{steric}} = -RT\ln\!\left(\dfrac{f_o}{f_p}\right)$ at $298.15\;\mathrm{K}$ at the *ortho* site of *tert*-butylbenzene.`,
          hintTex: String.raw`Use $f_o = 3(0.12)(15.7)$, $f_m = 3(0.08)(15.7)$, and $f_p = 6(0.80)(15.7)$, then compute $-RT\ln(f_o/f_p)$.`,
          solutionTex: String.raw`(a) **Partial rate factors:**
$$f_o = 3(0.12)(15.7) = 5.65, \qquad f_m = 3(0.08)(15.7) = 3.77, \qquad f_p = 6(0.80)(15.7) = 75.4.$$
Check: $\dfrac{2(5.65) + 2(3.77) + 75.4}{6} = \dfrac{94.2}{6} = 15.7$.

(b) **Steric penalty at *ortho*:**
$$\dfrac{f_o}{f_p} = \dfrac{5.65}{75.4} = 0.0749 \quad (\text{vs. } 0.926 \text{ for toluene}).$$
$$\Delta\Delta G^\ddagger_{\text{steric}} = -(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})\ln(0.0749) = -(2.4790\;\mathrm{kJ\cdot mol^{-1}})(-2.591) = +6.42\;\mathrm{kJ\cdot mol^{-1}}.$$
While *tert*-butyl activates the *para* position even more strongly than methyl ($f_p = 75.4 > 51.0$), its steric bulk imposes a $6.42\;\mathrm{kJ\cdot mol^{-1}}$ transition-state penalty on *ortho* attack.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Aromatic Partial Rate Factors`,
          formulaTex: String.raw`f_o = 3\!\left(\dfrac{\%\,o}{100}\right) k_{\mathrm{rel}}, \qquad f_m = 3\!\left(\dfrac{\%\,m}{100}\right) k_{\mathrm{rel}}, \qquad f_p = 6\!\left(\dfrac{\%\,p}{100}\right) k_{\mathrm{rel}}`,
          conditionNote: String.raw`Normalized per single $\ce{C-H}$ site; $f > 1$ is activated, $f < 1$ is deactivated, and $\dfrac{2f_o + 2f_m + f_p}{6} = k_{\mathrm{rel}}$.`,
        },
        {
          name: String.raw`$\mathrm{S_NAr}$ vs. $\mathrm{S_N1/S_N2}$ Halide Reactivity`,
          formulaTex: String.raw`\mathrm{S_NAr}:\;\ce{Ar-F \gg Ar-Cl \approx Ar-Br > Ar-I}`,
          conditionNote: String.raw`Inverted relative to $\mathrm{S_N2}$ because nucleophilic addition to form the Meisenheimer complex is rate-determining.`,
        },
      ],
      commonMistakes: [
        String.raw`Attempting Friedel-Crafts alkylation or acylation on nitrobenzene, benzoic acid, or aniline; strongly deactivated rings do not react, and basic $\ce{-NH2}$ complexes with $\ce{AlCl3}$ to form a strongly deactivating $\ce{-NH2+-AlCl3-}$ salt.`,
        String.raw`Classifying halogens ($\ce{-F, -Cl, -Br, -I}$) as *meta* directors simply because they are deactivating; halogens are uniquely **deactivating *ortho/para* directors**.`,
        String.raw`Forgetting to convert $\ce{Ar-NO2}$ or $\ce{Ar-NH2}$ through a diazonium salt ($\ce{Ar-N2+}$) when needing $\ce{-F}$, $\ce{-CN}$, $\ce{-I}$, $\ce{-OH}$, or regioselective deamination ($\ce{H3PO2}$).`,
      ],
    },
    {
      id: 'chem-27-4',
      chapterNumber: 27,
      sectionCode: '27.4',
      title: String.raw`Carbonyl Chemistry I: Nucleophilic Addition, Felkin-Anh Stereocontrol, and Acyl Substitution`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-26-2', 'chem-26-3', 'chem-26-5', 'chem-27-1'],
      visualId: 'chem-carbonyl-mechanisms',
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Symmetry Explorer',
          context: String.raw`Visualize the trigonal-planar $sp^2$ carbonyl transitioning along the $107^\circ$ Burgi-Dunitz trajectory into an $sp^3$ tetrahedral intermediate.`,
        },
      ],
      learningObjectives: [
        String.raw`Draw curved-arrow mechanism electron flow for **nucleophilic addition** to aldehydes and ketones (along the **$107^\circ$ Burgi-Dunitz trajectory**) vs. **nucleophilic acyl substitution** of carboxylic acid derivatives (addition-elimination via a tetrahedral intermediate).`,
        String.raw`Predict major $1,2$-asymmetric induction diastereomers using the **Felkin-Anh model** (and **Cram-chelation** control for $\alpha$-heteroatoms), and calculate diastereomeric ratios ($\mathrm{dr}$) from $\Delta\Delta G^\ddagger$ via the **Curtin-Hammett principle**.`,
        String.raw`Rank carboxylic acid derivatives ($\ce{RCOCl} > \ce{(RCO)2O} > \ce{RCOOR'} \approx \ce{RCOOH} > \ce{RCONR2}$) and execute key carbonyl transformations: acetals, imines/enamines, hydrides ($\ce{NaBH4}$, $\ce{LiAlH4}$, $\mathrm{DIBAL\text{-}H}$), Grignard/organolithium additions, and **Wittig olefination**.`,
      ],
      overviewTex: String.raw`The polarized carbonyl group ($\ce{C^{\delta+}=O^{\delta-}}$) is the single most versatile electrophile in organic synthesis. Its $\pi^*_{\ce{C=O}}$ LUMO has its largest orbital coefficient on the electropositive carbon atom, steering incoming nucleophiles along an obtuse **$107^\circ$ Burgi-Dunitz approach angle** (minimizing repulsion from the oxygen lone pairs while maximizing overlap with $\pi^*_{\ce{C=O}}$).

Whether the resulting $sp^3$ **tetrahedral intermediate** stays intact as an alcohol (aldehydes/ketones, which lack good leaving groups: $\ce{H-}$ and $\ce{R-}$ are impossibly strong bases) or collapses by expelling a leaving group $\ce{Z-}$ (carboxylic acid derivatives, **nucleophilic acyl substitution**) is shown side-by-side in the mechanism visual below. When an aldehyde or ketone bears an adjacent $\alpha$-stereocenter, diastereoselective attack obeys the **Felkin-Anh** model illustrated here.

\chemdiagram{ps022-felkin-solution}`,
      lectureBlocks: [
        {
          id: 'chem-27-4-addition-aldehydes-ketones',
          heading: String.raw`1. Nucleophilic Addition to Aldehydes & Ketones: Acetals, Imines, Hydrides, Organometallics, and Wittig`,
          bodyTex: String.raw`Aldehydes are consistently **more reactive** than ketones for two reasons: (1) less steric hindrance around the $sp^2$ carbonyl carbon (a small $\ce{H}$ vs. a bulky alkyl group), and (2) less electronic donation (only one electron-donating alkyl group instead of two, leaving a larger $\delta^+$ on carbon).

- **Basic/Anionic Mechanism (2 curved arrows):** Strong nucleophiles ($\ce{H-}$ from $\ce{NaBH4}$/$\ce{LiAlH4}$, $\ce{RMgBr}$, $\ce{RLi}$, $\ce{CN-}$) attack carbon directly (Arrow 1) while the $\ce{C=O}$ $\pi$ pair moves onto oxygen (Arrow 2), giving a tetrahedral alkoxide protonated upon acidic workup.
- **Acid-Catalyzed Mechanism (weak neutral nucleophiles $\ce{H2O}$, $\ce{ROH}$, $\ce{RNH2}$):** Protonation of carbonyl oxygen creates a resonance-activated **oxocarbenium ion** ($\ce{R2C=\overset{+}{O}H \leftrightarrow R2\overset{+}{C}-OH}$), lowering the $\pi^*_{\ce{C=O}}$ LUMO energy so weak nucleophiles attack rapidly.
  - **Acetals & Ketals ($\ce{2\,ROH}$, catalytic $\mathrm{TsOH}$, $-\ce{H2O}$):** Addition forms a hemiacetal; protonation of $\ce{-OH}$ and loss of $\ce{H2O}$ generates a second oxocarbenium ion captured by a second equivalent of alcohol to yield an **acetal** ($\ce{R2C(OR')2}$). Cyclic acetals (from ethylene glycol) are inert to bases, Grignards, and $\ce{LiAlH4}$, serving as premier **carbonyl protecting groups** cleanly removed with aqueous $\ce{H3O+}$.
  - **Imines ($1^\circ$ amine $\ce{RNH2}$) & Enamines ($2^\circ$ amine $\ce{R2NH}$):** Optimal rate occurs near **$\mathrm{pH} \approx 4.5$** (bell-shaped $\mathrm{pH}$-rate profile): too acidic protonates the nucleophilic amine into unreactive $\ce{RNH3+}$; too basic prevents acid-catalyzed dehydration of the carbinolamine intermediate.
  - **Wittig Olefination:** A stabilized or unstabilized phosphorus ylide ($\ce{Ph3\overset{+}{P}-\overset{-}{C}HR'}$) adds to an aldehyde or ketone via a concerted $[2+2]$-like cycloaddition to form a 4-membered **oxaphosphetane** ring, which undergoes stereospecific *syn*-cycloelimination driven by the extraordinarily strong $\ce{P=O}$ bond ($\mathrm{BDE} \approx 540\;\mathrm{kJ\cdot mol^{-1}}$) to yield a regio-pure alkene + $\ce{Ph3P=O}$. Unstabilized ylides (salt-free) favor the **$(Z)$-alkene**; resonance-stabilized ylides ($\ce{Ph3P=CHCO2Et}$) favor the **$(E)$-alkene**.`,
        },
        {
          id: 'chem-27-4-felkin-anh',
          heading: String.raw`2. $1,2$-Asymmetric Induction: Felkin-Anh Model, Cram-Chelation, and Curtin-Hammett Ratios`,
          bodyTex: String.raw`When a nucleophile adds to an acyclic aldehyde or ketone bearing an $\alpha$-stereocenter with three distinct substituents ranked Large ($L$), Medium ($M$), and Small ($S$), the two faces of the carbonyl are **diastereotopic**, producing unequal diastereomers:

1. **Felkin-Anh Stereoelectronic Model (non-chelating conditions):**
   - Place the **largest group $L$** (or the most electronegative / lowest-lying $\sigma^*_{\ce{C-X}}$ polar acceptor group, such as $\ce{-Cl}$ or $\ce{-OR}$ in the polar Felkin-Anh variant) **perpendicular ($90^\circ$)** to the $\ce{C=O}$ bond. This simultaneously minimizes steric repulsion with both $\ce{O}$ and $\ce{R}$ and aligns the low-lying $\sigma^*_{\ce{C-L}}$ orbital parallel to $\pi^*_{\ce{C=O}}$ to stabilize the incoming electron density hyperconjugatively.
   - The nucleophile approaches along the **$107^\circ$ Burgi-Dunitz trajectory** **opposite $L$**, passing directly over the **smallest group $S$** rather than $M$.

2. **Cram-Chelation Control (bidentate Lewis acids):**
   - If the $\alpha$-substituent bears a coordinating heteroatom ($\ce{-OR}$, $\ce{-OH}$, $\ce{-NR2}$) and the reagent contains a chelating metal ($\ce{Mg^{2+}}$, $\ce{Zn^{2+}}$, $\ce{TiCl4}$, $\ce{Ce^{3+}}$), the metal bridges the carbonyl oxygen and $\alpha$-heteroatom into a **rigid 5-membered chelate ring**, locking the heteroatom **eclipsed** with $\ce{C=O}$ ($0^\circ$). The nucleophile then attacks from the less hindered side (opposite the bulkier remaining $\alpha$-group), **inverting diastereoselectivity** compared to Felkin-Anh.

3. **Curtin-Hammett Principle:**
   Because $\alpha$-bond rotation barriers ($\approx 15\;\mathrm{kJ\cdot mol^{-1}}$) are much smaller than nucleophilic addition barriers, the product diastereomeric ratio ($\mathrm{dr}$) depends **solely on the free-energy difference between the two competing transition states ($\Delta\Delta G^\ddagger$)**, independent of the ground-state conformer ratio:
   \begin{equation}
   \mathrm{dr} = \dfrac{[\text{major}]}{[\text{minor}]} = \exp\!\left(\dfrac{\Delta\Delta G^\ddagger}{RT}\right), \qquad \mathrm{de}\;(\%) = \dfrac{[\text{major}] - [\text{minor}]}{[\text{major}] + [\text{minor}]} \times 100\%.
   \end{equation}
   Lowering the reaction temperature (for example, from $298\;\mathrm{K}$ to $-78^\circ\mathrm{C} = 195\;\mathrm{K}$) amplifies $\dfrac{\Delta\Delta G^\ddagger}{RT}$ and sharply boosts diastereoselectivity.`,
        },
        {
          id: 'chem-27-4-acyl-substitution',
          heading: String.raw`3. Nucleophilic Acyl Substitution: Tetrahedral Collapse and the Acyl Reactivity Ladder`,
          bodyTex: String.raw`Carboxylic acid derivatives ($\ce{R-C(=O)-Z}$) react with nucleophiles via a two-step **addition-elimination** mechanism (*never* a concerted $\mathrm{S_N2}$ at an $sp^2$ carbon):

- **Step 1 (Addition, 2 curved arrows):** $\ce{Nu:}$ attacks the carbonyl carbon along the $107^\circ$ trajectory (Arrow 1), pushing the $\ce{C=O}$ $\pi$ pair onto oxygen (Arrow 2) to form a **tetrahedral intermediate** $\ce{R-C(O-)(Nu)(Z)}$.
- **Step 2 (Elimination / Collapse, 2 curved arrows):** The oxygen lone pair collapses back to reform the strong $\ce{C=O}$ $\pi$ bond (Arrow 3), expelling whichever group ($\ce{Z-}$ or $\ce{Nu-}$) is the **weaker base (better leaving group)** (Arrow 4).

Because both leaving-group basicity ($\mathrm{p}K_a$ of $\ce{HZ}$) and ground-state lone-pair resonance donation from $\ce{Z}$ into $\ce{C=O}$ govern the barrier, acyl reactivity follows a strict descending ladder:
\begin{equation}
\ce{R-COCl}\;(\mathrm{p}K_a(\ce{HCl}) = -7) > \ce{(RCO)2O}\;(4.8) > \ce{R-COSR'}\;(10) > \ce{R-COOR'}\;(16) \approx \ce{R-COOH} > \ce{R-CONR2}\;(38) \gg \ce{R-COO-}.
\end{equation}
- **Downhill Interconversion Rule:** Any derivative higher on the ladder converts rapidly into any derivative below it (for example, acid chloride + amine $\to$ amide instantly), whereas going uphill (carboxylic acid $\to$ acid chloride) requires an activating reagent ($\ce{SOCl2}$ or $(\ce{COCl})_2$, or $\mathrm{DCC}/\mathrm{EDC}$ for peptide amide coupling).
- **Fischer Esterification vs. Saponification:** Acid-catalyzed esterification ($\ce{RCOOH + R'OH <=> RCOOR' + H2O}$) is completely reversible ($K_{\mathrm{eq}} \approx 4$) and must be driven by excess alcohol or Dean-Stark water removal. Base-promoted ester hydrolysis (**saponification**, $\ce{NaOH}/\ce{H2O}$) is driven **irreversibly to completion** by the final acid-base step ($\ce{RCOOH + R'O- -> RCOO- + R'OH}$, $K_{\mathrm{eq}} \approx 10^{11}$).
- **Chemoselective Reductions:** $\ce{NaBH4}$ reduces only aldehydes, ketones, and acid chlorides; $\ce{LiAlH4}$ reduces *all* derivatives (esters $\to 1^\circ$ alcohols; amides $\to$ amines); **$\mathrm{DIBAL\text{-}H}$** ($1\;\mathrm{equiv}$ at $-78^\circ\mathrm{C}$) stops cleanly at the **aldehyde** from esters or nitriles because the tetrahedral aluminate intermediate does not collapse until aqueous workup.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-4-1',
          number: 'Example 27.4.1',
          title: String.raw`Curtin-Hammett Temperature Amplification of Felkin-Anh Diastereoselectivity`,
          promptTex: String.raw`Hydride reduction of a chiral $\alpha$-phenylpropanal proceeds via competing Felkin-Anh transition states differing by $\Delta\Delta G^\ddagger = 5.7\;\mathrm{kJ\cdot mol^{-1}}$ (assuming $\Delta\Delta G^\ddagger$ is temperature-independent). Calculate the diastereomeric ratio ($\mathrm{dr}$), major isomer percentage, and diastereomeric excess ($\mathrm{de}$) at (a) $25.0^\circ\mathrm{C}$ ($298.15\;\mathrm{K}$) and (b) $-78.0^\circ\mathrm{C}$ ($195.15\;\mathrm{K}$).`,
          stepsNote: String.raw`Compute $\mathrm{dr} = \exp\!\left(\dfrac{\Delta\Delta G^\ddagger}{RT}\right)$ using $R = 8.3145 \times 10^{-3}\;\mathrm{kJ\cdot mol^{-1}\cdot K^{-1}}$, then convert $\mathrm{dr}$ to $\%$ major $= \dfrac{\mathrm{dr}}{\mathrm{dr} + 1} \times 100\%$ and $\mathrm{de} = \dfrac{\mathrm{dr} - 1}{\mathrm{dr} + 1} \times 100\%$.`,
          solutionTex: String.raw`(a) **At $T = 298.15\;\mathrm{K}$** ($RT = 2.4790\;\mathrm{kJ\cdot mol^{-1}}$):
$$\mathrm{dr} = \exp\!\left(\dfrac{5.7}{2.4790}\right) = \exp(2.299) = 10.0 : 1.$$
$$\%\;\text{major} = \dfrac{10.0}{11.0} \times 100\% = 90.9\%, \qquad \mathrm{de} = \dfrac{10.0 - 1}{10.0 + 1} \times 100\% = 81.8\%.$$

(b) **At $T = 195.15\;\mathrm{K}$ ($-78^\circ\mathrm{C}$, dry ice/acetone bath)** ($RT = 1.6226\;\mathrm{kJ\cdot mol^{-1}}$):
$$\mathrm{dr} = \exp\!\left(\dfrac{5.7}{1.6226}\right) = \exp(3.513) = 33.5 : 1.$$
$$\%\;\text{major} = \dfrac{33.5}{34.5} \times 100\% = 97.1\%, \qquad \mathrm{de} = \dfrac{33.5 - 1}{33.5 + 1} \times 100\% = 94.2\%.$$
Cooling from room temperature to $-78^\circ\mathrm{C}$ cuts the unwanted minor diastereomer by more than a factor of three (from $9.1\%$ down to $2.9\%$).`,
        },
        {
          id: 'chem-ex-27-4-2',
          number: 'Example 27.4.2',
          title: String.raw`Chemoselective Protection of a Keto-Ester for Selective Ester Reduction`,
          promptTex: String.raw`How can ethyl $4$-oxopentanoate ($\ce{CH3-CO-CH2CH2-CO2Et}$) be converted selectively into:
(a) ethyl $4$-hydroxypentanoate ($\ce{CH3-CH(OH)-CH2CH2-CO2Et}$), vs.
(b) $5$-hydroxypentan-$2$-one ($\ce{CH3-CO-CH2CH2-CH2OH}$)?`,
          stepsNote: String.raw`A ketone is far more electrophilic than an ester. For (a), pick a mild reducing agent; for (b), protect the ketone selectively as a cyclic acetal before reducing the ester with $\ce{LiAlH4}$.`,
          solutionTex: String.raw`(a) **Selective ketone reduction:** Treat directly with **$\ce{NaBH4}$ in $\ce{MeOH}$** ($0^\circ\mathrm{C}$). $\ce{NaBH4}$ rapidly reduces the electrophilic ketone to the secondary alcohol while leaving the less reactive ester completely untouched $\implies$ **ethyl $4$-hydroxypentanoate**.

(b) **Selective ester reduction (protect-reduce-deprotect):**
1. *Protect:* Heat with **ethylene glycol ($\ce{HOCH2CH2OH}$) and catalytic $\mathrm{TsOH}$** (with water removal). Only the ketone forms a stable 5-membered cyclic dioxolane ketal; the ester does not form an acetal.
2. *Reduce:* Treat with **$\ce{LiAlH4}$ in dry $\mathrm{THF}$**, then mild aqueous workup. The ester reduces cleanly to $\ce{-CH2OH}$ while the ketal is completely inert to hydride.
3. *Deprotect:* Hydrolyze the cyclic ketal with **aqueous $\ce{H3O+}$** to restore the ketone $\implies$ **$5$-hydroxypentan-$2$-one**.`,
        },
        {
          id: 'chem-ex-27-4-3',
          number: 'Example 27.4.3',
          title: String.raw`Acyl Reactivity Ladder and Organometallic Addition to Acid Chlorides vs. Esters`,
          promptTex: String.raw`Explain with curved-arrow electron flow why treating ethyl benzoate ($\ce{PhCO2Et}$) with $2\;\mathrm{equiv}$ of $\ce{CH3MgBr}$ yields the tertiary alcohol **$2$-phenylpropan-$2$-ol** (cannot stop at acetophenone), whereas treating benzoyl chloride ($\ce{PhCOCl}$) with lithium dimethylcuprate ($\ce{(CH3)2CuLi}$) stops cleanly at **acetophenone** ($\ce{PhCOCH3}$).`,
          stepsNote: String.raw`Compare the reactivity of the intermediate ketone against the starting ester vs. starting acid chloride toward each organometallic reagent.`,
          solutionTex: String.raw`1. **$\ce{PhCO2Et} + \ce{CH3MgBr}$:**
   - First addition-elimination replaces $\ce{-OEt}$ with $\ce{-CH3}$ to form **acetophenone** ($\ce{PhCOCH3}$).
   - Because a **ketone is *more* reactive than an ester** toward $\ce{CH3MgBr}$, a second equivalent of $\ce{CH3MgBr}$ attacks acetophenone faster than the remaining ester, producing the alkoxide of **$2$-phenylpropan-$2$-ol** (protonated on $\ce{H3O+}$ workup).
2. **$\ce{PhCOCl} + \ce{(CH3)2CuLi}$ (Gilman cuprate):**
   - Acid chlorides are extraordinarily electrophilic, so the softer, milder Gilman reagent $\ce{(CH3)2CuLi}$ executes rapid nucleophilic acyl substitution to yield **acetophenone**.
   - Crucially, Gilman cuprates are **unreactive toward ordinary saturated ketones**, so the reaction stops cleanly at **acetophenone** in $>90\%$ yield.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-4-1',
          number: '27.10',
          title: String.raw`Wittig Retrosynthesis of Methylenecyclohexane`,
          difficulty: 'Foundational',
          promptTex: String.raw`Show how to synthesize **methylenecyclohexane** ($\ce{C6H10=CH2}$) cleanly from cyclohexanone and bromomethane using the Wittig reaction (include ylide formation and the oxaphosphetane intermediate).`,
          hintTex: String.raw`Form the phosphonium salt with $\ce{PPh3}$, deprotonate with $n\text{-}\ce{BuLi}$, and condense with cyclohexanone.`,
          solutionTex: String.raw`1. $\mathrm{S_N2}$ of $\ce{PPh3}$ onto $\ce{CH3Br}$ gives methyltriphenylphosphonium bromide, $[\ce{Ph3P+-CH3}]\ce{Br-}$.
2. Deprotonation with $n\text{-}\ce{BuLi}$ in $\mathrm{THF}$ generates the ylide $\ce{Ph3\overset{+}{P}-\overset{-}{C}H2}$.
3. Reaction with cyclohexanone forms the 4-membered cyclic oxaphosphetane, which undergoes concerted *syn*-elimination of $\ce{Ph3P=O}$ to deliver pure **methylenecyclohexane** with zero endocyclic isomer contamination.`,
        },
        {
          id: 'chem-pp-27-4-2',
          number: '27.11',
          title: String.raw`Optimal $\mathrm{pH}$ Profile in Imine Formation`,
          difficulty: 'Standard',
          promptTex: String.raw`The rate of imine formation between acetone and hydroxylamine ($\ce{H2NOH}$, $\mathrm{p}K_a(\ce{H3N+OH}) = 6.0$) exhibits a sharp maximum at $\mathrm{pH} = 4.5$ and drops steeply at both $\mathrm{pH} = 1.0$ and $\mathrm{pH} = 9.0$. Explain this bell-shaped kinetic curve mechanistically.`,
          hintTex: String.raw`Identify the two competing roles of $\ce{H+}$: accelerating dehydration of the tetrahedral carbinolamine vs. protonating the free nucleophilic amine.`,
          solutionTex: String.raw`- **At $\mathrm{pH} = 9.0$ (too basic):** The amine is $99.9\%$ unprotonated and nucleophilic, so tetrahedral carbinolamine forms readily, but Step 2 (**dehydration** of $\ce{-OH}$) requires protonation to convert poor leaving group $\ce{HO-}$ into $\ce{H2O}$; thus dehydration stalls.
- **At $\mathrm{pH} = 1.0$ (too acidic):** Dehydration is fast, but $99.999\%$ of hydroxylamine is protonated to non-nucleophilic $\ce{H3\overset{+}{N}OH}$ ($\mathrm{pH} \ll \mathrm{p}K_a = 6.0$), shutting down Step 1 nucleophilic attack.
- **At $\mathrm{pH} = 4.5$:** A sufficient fraction of free $\ce{H2NOH}$ remains available for attack while enough $\ce{H3O+}$ is present to catalyze carbinolamine dehydration.`,
        },
        {
          id: 'chem-pp-27-4-3',
          number: '27.12',
          title: String.raw`Predicting Felkin-Anh vs. Cram-Chelation Diastereomers`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider $(S)$-$2$-methoxypropanal ($\ce{CH3-CH(OCH3)-CHO}$). Draw the Newman projections down the $\mathrm{C}_1\text{-}\mathrm{C}_2$ bond and predict whether the major alcohol formed upon addition of $\ce{MeMgBr}$ (chelating $\ce{Mg^{2+}}$ in $\ce{Et2O}$) vs. $\ce{MeLi}$ in the presence of $12$-crown-$4$ (non-chelating polar Felkin-Anh) is the **\textit{syn} $(2S,3R)$** or **\textit{anti} $(2S,3S)$** diastereomer of $3$-methoxybutan-$2$-ol.`,
          hintTex: String.raw`Under Cram-chelation, $\ce{-OCH3}$ and $\ce{C=O}$ are held eclipsed ($0^\circ$) by $\ce{Mg^{2+}}$, forcing $\ce{Me-}$ to attack from the side of $\ce{H}$ (opposite $\ce{CH3}$). Under polar Felkin-Anh, $\ce{-OCH3}$ sits perpendicular ($90^\circ$) to $\ce{C=O}$ as the lowest-$\sigma^*$ acceptor, and $\ce{Me-}$ attacks opposite $\ce{-OCH3}$ over $\ce{H}$.`,
          solutionTex: String.raw`Assigning $(S)$ at $\mathrm{C}_2$ ($\ce{-OCH3} > \ce{-CHO} > \ce{-CH3} > \ce{-H}$):
1. **Cram-Chelation ($\ce{MeMgBr}/\ce{Et2O}$):** $\ce{Mg^{2+}}$ locks $\ce{C2-OCH3}$ eclipsed ($0^\circ$) with $\ce{C1=O}$. Looking down $\mathrm{C}_1 \to \mathrm{C}_2$, $\ce{-OCH3}$ is up ($12$ o'clock), $\ce{-H}$ is down-right ($4$ o'clock), and $\ce{-CH3}$ is down-left ($8$ o'clock). $\ce{Me-}$ attacks from the less hindered right face (over $\ce{H}$), creating the $(R)$ configuration at the new alcohol carbon $\mathrm{C}_3$ (numbering from the alcohol end: **$(2R,3S)$-$3$-methoxybutan-$2$-ol**, the **\textit{syn}** diastereomer in the zigzag backbone).
2. **Polar Felkin-Anh ($\ce{MeLi}$ + $12$-crown-$4$):** Placing electronegative $\ce{-OCH3}$ perpendicular ($90^\circ$, at $9$ o'clock) puts $\ce{-CH3}$ at $1$ o'clock (near $\ce{O}$) and $\ce{-H}$ at $5$ o'clock (near aldehyde $\ce{H}$). $\ce{Me-}$ attacks along the $107^\circ$ trajectory from the right (opposite $\ce{-OCH3}$, over $\ce{H}$), reversing the face of attack to give **$(2S,3S)$-$3$-methoxybutan-$2$-ol** (the **\textit{anti}** diastereomer).`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Curtin-Hammett Diastereomeric Ratio`,
          formulaTex: String.raw`\mathrm{dr} = \dfrac{[\text{major}]}{[\text{minor}]} = \exp\!\left(\dfrac{\Delta\Delta G^\ddagger}{RT}\right), \qquad \mathrm{de} = \dfrac{\mathrm{dr} - 1}{\mathrm{dr} + 1}`,
          conditionNote: String.raw`Valid when conformer interconversion is much faster than nucleophilic addition.`,
        },
        {
          name: String.raw`Carboxylic Acid Derivative Reactivity Ladder`,
          formulaTex: String.raw`\ce{RCOCl > (RCO)2O > RCOSR' > RCOOR' \approx RCOOH > RCONR2 \gg RCOO-}`,
          conditionNote: String.raw`Governed by leaving-group basicity ($\mathrm{p}K_a$ of $\ce{HZ}$) and $\ce{Z}\to\ce{C=O}$ ground-state resonance.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing nucleophilic acyl substitution as a single concerted $\mathrm{S_N2}$-like step displacing $\ce{Cl-}$ or $\ce{RO-}$; acyl substitution *always* proceeds in two steps via an $sp^3$ tetrahedral intermediate.`,
        String.raw`Forgetting that esters consume *two* equivalents of a Grignard reagent ($\ce{RMgBr}$) to yield a tertiary alcohol (because the intermediate ketone is more reactive than the starting ester).`,
        String.raw`Assuming the major ground-state conformer of a chiral aldehyde dictates the major product; by the Curtin-Hammett principle, only the transition-state energy difference $\Delta\Delta G^\ddagger$ determines $\mathrm{dr}$.`,
      ],
    },
    {
      id: 'chem-27-5',
      chapterNumber: 27,
      sectionCode: '27.5',
      title: String.raw`Carbonyl Chemistry II: Enolates, $\alpha$-Substitution, Aldol & Claisen Condensations, and $1,4$-Michael Addition`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-26-5', 'chem-27-1', 'chem-27-4'],
      visualId: 'chem-enolate-mechanisms',
      toolConnections: [
        {
          pageId: 'molecular-orbitals',
          label: 'Molecular Orbital & Hybridization Explorer',
          context: String.raw`Examine the delocalized $3$-atom $4\pi$ allylic-like enolate $\mathrm{HOMO}$ and the $4$-atom $\alpha,\beta$-unsaturated enone $\mathrm{LUMO}$ controlling $1,2$ vs. $1,4$ selectivity.`,
        },
      ],
      learningObjectives: [
        String.raw`Evaluate $\alpha$-$\ce{C-H}$ acidities ($\mathrm{p}K_a$ ladder from $\beta$-diketones at $9$ to esters at $25$) and calculate enolate equilibrium constants $K_{\mathrm{eq}} = 10^{\mathrm{p}K_a(\mathrm{BH}) - \mathrm{p}K_a(\text{carbonyl})}$ to distinguish reversible ($\ce{NaOEt}$) vs. quantitative ($\mathrm{LDA}$) enolate generation.`,
        String.raw`Control **kinetic vs. thermodynamic enolate** regioselectivity on unsymmetrical ketones and draw full curved-arrow mechanism electron flow for **$\alpha$-alkylation**, **aldol addition/condensation** (including **Zimmerman-Traxler** chair diastereocontrol), and **Claisen/Dieckmann condensations**.`,
        String.raw`Predict **$1,2$-direct vs. $1,4$-Michael conjugate addition** to $\alpha,\beta$-unsaturated carbonyls via the **HSAB principle**, and combine Michael + intramolecular aldol condensation in the **Robinson annulation**.`,
      ],
      overviewTex: String.raw`While the carbonyl carbon itself is electrophilic, the adjacent **$\alpha$-carbon** ($\ce{C_\alpha-H}$) becomes remarkably **acidic** ($\mathrm{p}K_a \approx 17\text{ to }25$, compared to $\approx 50$ for an alkane) because deprotonation yields a resonance-stabilized **enolate anion** ($\ce{R2C=C(O-)R' \leftrightarrow R2\overset{-}{C}-C(=O)R'}$). Enolates are the premier carbon nucleophiles for constructing new $\ce{C-C}$ bonds in organic synthesis.

In the mechanism visual below, toggle between **Aldol $\ce{C-C}$ Coupling** (oxygen lone pair collapses to reform $\ce{C=O}$ while the enolate $\pi$ bond attacks a second carbonyl carbon) and **$1,4$-Michael Conjugate Addition** (a soft stabilized enolate attacks the electrophilic $\beta$-carbon of an $\alpha,\beta$-unsaturated enone, relaying $\pi$ electrons onto the carbonyl oxygen).`,
      lectureBlocks: [
        {
          id: 'chem-27-5-enolate-equilibria',
          heading: String.raw`1. $\alpha$-Acidity, Enolate Equilibrium Thermodynamics, and Kinetic vs. Thermodynamic Control`,
          bodyTex: String.raw`The equilibrium constant for enolate formation by base $\ce{B-}$ is dictated directly by $\Delta\mathrm{p}K_a$:
\begin{equation}
K_{\mathrm{eq}} = 10^{\,\mathrm{p}K_a(\ce{BH}) - \mathrm{p}K_a(\text{carbonyl})}.
\end{equation}

$$\begin{array}{lll}
\hline
\textbf{Carbonyl Substrate} & \textbf{Benchmark }\mathrm{p}K_a\;(\ce{H2O}/\mathrm{DMSO}) & \textbf{Base Choice \& Enolate Equilibrium} \\
\hline
\beta\text{-Diketone (}\ce{CH3COCH2COCH3}\text{)} & 9 & \ce{NaOEt}\;(\ce{EtOH}\;\mathrm{p}K_a = 16):\;K_{\mathrm{eq}} = 10^{7}\;(100\%\;\text{enolate}) \\
\beta\text{-Keto ester (}\ce{CH3COCH2CO2Et}\text{)} & 11 & \ce{NaOEt}:\;K_{\mathrm{eq}} = 10^{5}\;(100\%\;\text{enolate}) \\
\text{Malonic ester (}\ce{EtO2C-CH2-CO2Et}\text{)} & 13 & \ce{NaOEt}:\;K_{\mathrm{eq}} = 10^{3}\;(99.9\%\;\text{enolate}) \\
\text{Aldehyde (}\ce{RCH2CHO}\text{)} & 17 & \ce{NaOH}/\ce{NaOEt}:\;\text{reversible}\;(K_{\mathrm{eq}} \approx 0.1) \\
\text{Ketone (}\ce{RCH2COR'}\text{)} & 20 & \ce{NaOEt}:\;K_{\mathrm{eq}} = 10^{-4};\;\mathrm{LDA}\;(\mathrm{p}K_a = 36):\;K_{\mathrm{eq}} = 10^{16}\;(100\%) \\
\text{Ester (}\ce{RCH2CO2Et}\text{)} & 25 & \mathrm{LDA}:\;K_{\mathrm{eq}} = 10^{11}\;(100\%);\;\ce{NaOEt}:\;K_{\mathrm{eq}} = 10^{-9} \\
\hline
\end{array}$$

- **Kinetic vs. Thermodynamic Enolate Regioselectivity:**
  When an unsymmetrical ketone such as $2$-methylcyclohexanone is deprotonated, two distinct $\alpha$-sites exist ($\mathrm{C}_6$ less hindered $\ce{CH2}$ vs. $\mathrm{C}_2$ more substituted $\ce{CH}$):
  1. **Kinetic enolate** ($\mathrm{LDA}$, $1.05\;\mathrm{equiv}$, $\mathrm{THF}$, $-78^\circ\mathrm{C}$, aprotic): The bulky, irreversibly strong base rapidly removes the **less sterically hindered** $\mathrm{C}_6$ proton, giving a $99:1$ kinetic enolate trapped by $\mathrm{S_N2}$ with $\ce{R-X}$ at $\mathrm{C}_6$.
  2. **Thermodynamic enolate** ($\ce{NaH}$ or $\ce{KO}t\text{-}\ce{Bu}$ in protic solvent at $25^\circ\mathrm{C}$, or excess ketone equilibration): Reversible proton transfer equilibrates to the **more substituted, more stable alkene** ($\mathrm{C}_2$ enolate, $\approx 80:20$), directing alkylation to $\mathrm{C}_2$.`,
        },
        {
          id: 'chem-27-5-aldol-claisen',
          heading: String.raw`2. Aldol Additions/Condensations, Zimmerman-Traxler Control, and Claisen/Malonic Ester Syntheses`,
          bodyTex: String.raw`1. **Aldol Addition and $\mathrm{E1cb}$ Dehydration (Aldol Condensation):**
   - **Curved-arrow flow:** With catalytic $\ce{NaOH}/\ce{H2O}$ or $\ce{NaOEt}/\ce{EtOH}$, a small equilibrium concentration of enolate coexists with unreacted aldehyde/ketone. The enolate oxygen lone pair collapses into $\ce{C=O}$ (Arrow 1) while the $\ce{C=C}$ $\pi$ pair attacks the electrophilic carbonyl carbon of a second molecule (Arrow 2), pushing its $\ce{C=O}$ $\pi$ pair onto oxygen (Arrow 3). Protonation gives a **$\beta$-hydroxy carbonyl** (aldol addition product).
   - **Dehydration ($\Delta$):** Heating drives **$\mathrm{E1cb}$** loss of $\ce{HO-}$ (deprotonation at $\mathrm{C}_\alpha$ forms a second enolate, which expels $\ce{HO-}$) to yield a conjugated **$\alpha,\beta$-unsaturated carbonyl** (enone/enal).
   - **Directed Crossed Aldol & Zimmerman-Traxler Chair TS:** Preforming a quantitative lithium or boron enolate ($1.\;\mathrm{LDA}/\mathrm{THF}, -78^\circ\mathrm{C}$ or $R_2\ce{BOTf}/\mathrm{Et3N}$) followed by adding a second aldehyde prevents self-condensation. Through a 6-membered chair **Zimmerman-Traxler transition state** (with the aldehyde $\ce{R'}$ group equatorial), **$(Z)$-enolates give *syn*-aldols** while **$(E)$-enolates give *anti*-aldols**.

2. **Claisen & Dieckmann Condensations:**
   - Two equivalents of an ester ($\ce{RCH2CO2Et}$) with $\ce{NaOEt}$ undergo nucleophilic acyl substitution: the ester enolate attacks a second ester (tetrahedral intermediate) and expels $\ce{EtO-}$ to form a **$\beta$-keto ester**.
   - **Thermodynamic Driving Force:** Both enolate formation ($K_1 = 10^{-9}$) and acyl substitution are unfavorable. The entire Claisen condensation succeeds solely because the product $\beta$-keto ester bears a doubly activated $\alpha$-proton ($\mathrm{p}K_a = 11$) that is **irreversibly deprotonated** by $\ce{EtO-}$ ($\ce{EtOH}\;\mathrm{p}K_a = 16$, $K_3 = 10^{5}$). Hence Claisen condensations strictly require **at least two $\alpha$-hydrogens** on the starting ester, **stoichiometric (not catalytic) $\ce{NaOEt}$** (matching the ester alkoxy group to prevent transesterification), and **acidic $\ce{H3O+}$ workup** at the end. Intramolecular cyclization of $1,6$- or $1,7$-diesters to $5$- or $6$-membered rings is the **Dieckmann condensation**.

3. **Malonic Ester & Acetoacetic Ester Syntheses:**
   Doubly stabilized enolates of diethyl malonate ($\mathrm{p}K_a = 13$) or ethyl acetoacetate ($\mathrm{p}K_a = 11$) are cleanly mono- or dialkylated with $1^\circ$/$2^\circ$ $\ce{R-X}$ using mild $\ce{NaOEt}$. Subsequent ester hydrolysis ($\ce{H3O+}/\Delta$) triggers concerted 6-membered cyclic **thermal decarboxylation** ($-\ce{CO2}$) of the $\beta$-diacid / $\beta$-keto acid, yielding **substituted acetic acids** ($\ce{R-CH2CO2H}$) or **substituted acetones** ($\ce{R-CH2COCH3}$).`,
        },
        {
          id: 'chem-27-5-michael-robinson',
          heading: String.raw`3. Conjugate ($1,4$) vs. Direct ($1,2$) Addition (HSAB) and the Robinson Annulation`,
          bodyTex: String.raw`An $\alpha,\beta$-unsaturated carbonyl ($\ce{O=C(2)-C(3)=C(4)}$) possesses **two electrophilic carbons** revealed by resonance ($\ce{O=C-C=C \leftrightarrow \overset{-}{O}-C=C-\overset{+}{C}}$): the **carbonyl carbon ($\mathrm{C}_2$)** and the **$\beta$-carbon ($\mathrm{C}_4$)**.

- **Hard-Soft Acid-Base (HSAB) Control:**
  - **Hard, localized, strongly basic nucleophiles** ($\ce{RLi}$, $\ce{RMgBr}$, $\ce{LiAlH4}$) react under electrostatic (charge) control at the **hard $\mathrm{C}_2$ carbonyl carbon** (**$1,2$-direct addition**).
  - **Soft, polarizable, resonance-delocalized nucleophiles** (Gilman cuprates $\ce{R2CuLi}$, thiols $\ce{RS-}$, amines, $\ce{CN-}$, and doubly stabilized enolates from malonates, $\beta$-keto esters, or enamines) react under frontier-orbital ($\mathrm{HOMO}\text{-}\mathrm{LUMO}$) control at the **soft $\mathrm{C}_4$ $\beta$-carbon** (**$1,4$-Michael conjugate addition**).
- **Curved-Arrow Flow for $1,4$-Michael Addition:** The soft nucleophile attacks $\mathrm{C}_4$ (Arrow 1), shifting the $\mathrm{C}_3\text{=}\mathrm{C}_4$ $\pi$ bond to $\mathrm{C}_2\text{=}\mathrm{C}_3$ (Arrow 2) and pushing the $\ce{C=O}$ $\pi$ pair onto oxygen (Arrow 3) to generate a resonance-stabilized enolate, which tautomerizes to the **$1,5$-dicarbonyl** product upon protonation.
- **Robinson Annulation (Ring-Fusing Cascade):**
  Combining a **Michael addition** of a ketone enolate onto methyl vinyl ketone ($\ce{CH2=CHCOCH3}$, generating a $1,5$-diketone) with an **intramolecular aldol condensation** (forming a strain-free 6-membered ring) constructs fused cyclohexenone bicyclic systems in a single pot, a cornerstone of steroid total synthesis.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-5-1',
          number: 'Example 27.5.1',
          title: String.raw`Quantitative Enolate Equilibrium Constants Across $\ce{NaOEt}$ vs. $\mathrm{LDA}$`,
          promptTex: String.raw`Compute the exact equilibrium constant $K_{\mathrm{eq}}$ for deprotonation of:
(a) cyclohexanone ($\mathrm{p}K_a = 20$) by $\ce{NaOEt}$ ($\mathrm{p}K_a(\ce{EtOH}) = 16$),
(b) cyclohexanone ($\mathrm{p}K_a = 20$) by $\mathrm{LDA}$ ($\mathrm{p}K_a(\ce{i\text{-}Pr2NH}) = 36$),
(c) ethyl $2$-methyl-$3$-oxobutanoate ($\beta$-keto ester, $\mathrm{p}K_a = 11$) by $\ce{NaOEt}$ ($\mathrm{p}K_a(\ce{EtOH}) = 16$).
Explain the synthetic consequence of each value.`,
          stepsNote: String.raw`Apply $K_{\mathrm{eq}} = 10^{\,\mathrm{p}K_a(\ce{BH}) - \mathrm{p}K_a(\text{carbonyl})}$.`,
          solutionTex: String.raw`(a) **Cyclohexanone + $\ce{NaOEt}$:**
$$K_{\mathrm{eq}} = 10^{16 - 20} = 10^{-4}.$$
Only $\approx 1\%$ of the ketone is converted to enolate at equilibrium ($1\;\mathrm{M}$); unreacted ketone remains abundant, ideal for self-aldol condensation but unsuitable for clean crossed alkylation.

(b) **Cyclohexanone + $\mathrm{LDA}$:**
$$K_{\mathrm{eq}} = 10^{36 - 20} = 10^{16}.$$
Deprotonation is $100\%$ quantitative and irreversible, leaving no unreacted ketone behind so an added electrophile ($\ce{R-X}$ or a different aldehyde) couples cleanly with zero self-condensation.

(c) **$\beta$-Keto ester + $\ce{NaOEt}$:**
$$K_{\mathrm{eq}} = 10^{16 - 11} = 10^{5}.$$
This exothermic $10^{5}$-fold deprotonation is the irreversible thermodynamic sink that pulls the entire Claisen condensation to completion.`,
        },
        {
          id: 'chem-ex-27-5-2',
          number: 'Example 27.5.2',
          title: String.raw`Regioselective $\alpha$-Alkylation of $2$-Methylcyclohexanone`,
          promptTex: String.raw`Starting from $2$-methylcyclohexanone and benzyl bromide ($\ce{PhCH2Br}$), specify the exact reagents and temperatures needed to synthesize selectively:
(a) **$2$-benzyl-$6$-methylcyclohexanone**, vs.
(b) **$2$-benzyl-$2$-methylcyclohexanone**.`,
          stepsNote: String.raw`Match $\mathrm{C}_6$ substitution to the kinetic enolate and $\mathrm{C}_2$ substitution to the thermodynamic enolate.`,
          solutionTex: String.raw`(a) **$2$-Benzyl-$6$-methylcyclohexanone (kinetic pathway):**
- Treat $2$-methylcyclohexanone with **$1.05\;\mathrm{equiv}\;\mathrm{LDA}$ in dry $\mathrm{THF}$ at $-78^\circ\mathrm{C}$** to remove the less hindered $\mathrm{C}_6$ proton rapidly and irreversibly (giving the $\Delta^{1,6}$ kinetic enolate).
- Add $\ce{PhCH2Br}$ at $-78^\circ\mathrm{C} \to 0^\circ\mathrm{C}$ ($\mathrm{S_N2}$ at $\mathrm{C}_6$) $\implies$ **$2$-benzyl-$6$-methylcyclohexanone**.

(b) **$2$-Benzyl-$2$-methylcyclohexanone (thermodynamic pathway):**
- Treat $2$-methylcyclohexanone with **$\ce{KH}$ (or $\ce{NaH}$ with trace protic alcohol) in $\mathrm{THF}$ at $25^\circ\mathrm{C}$** so proton transfer equilibrates to the more substituted $\Delta^{1,2}$ thermodynamic enolate.
- Trap with $\ce{PhCH2Br}$ ($\mathrm{S_N2}$ at $\mathrm{C}_2$) $\implies$ **$2$-benzyl-$2$-methylcyclohexanone**.`,
        },
        {
          id: 'chem-ex-27-5-3',
          number: 'Example 27.5.3',
          title: String.raw`Complete Curved-Arrow Cascade of the Robinson Annulation`,
          promptTex: String.raw`Predict the bicyclic enone product obtained when $2$-methylcyclohexane-$1,3$-dione reacts with methyl vinyl ketone ($\ce{CH2=CHCOCH3}$) in the presence of catalytic $\ce{KOH}$ / heat (synthesis of the **Wieland-Miescher ketone**), and trace the two key $\ce{C-C}$ bond-forming steps.`,
          stepsNote: String.raw`Step 1 is a $1,4$-Michael addition from the doubly activated $\mathrm{C}_2$ carbon onto the $\beta$-carbon of methyl vinyl ketone; Step 2 is an intramolecular aldol condensation closing a 6-membered ring.`,
          solutionTex: String.raw`1. **Michael Addition ($1,4$-conjugate attack):**
   - Deprotonation of the highly acidic $\mathrm{C}_2$ proton ($\mathrm{p}K_a \approx 9$) of $2$-methylcyclohexane-$1,3$-dione generates a soft, doubly stabilized enolate.
   - Its $\mathrm{C}_2$ carbon attacks the soft $\beta$-carbon ($\mathrm{C}_4$) of methyl vinyl ketone (3 curved arrows), followed by protonation to yield the triketone **$2$-methyl-$2$-($3$-oxobutyl)cyclohexane-$1,3$-dione**.
2. **Intramolecular Aldol Condensation:**
   - Base deprotonates the terminal methyl carbon of the $3$-oxobutyl side chain (the only site that can close a strain-free **6-membered ring** rather than a strained 4-membered ring).
   - That enolate attacks one of the ring carbonyl carbons to give a $\beta$-hydroxy ketone, which loses $\ce{H2O}$ ($\mathrm{E1cb}$) upon heating to form the fused bicyclic enone **$8\mathrm{a}$-methyl-$3,4,8,8\mathrm{a}$-tetrahydronaphthalene-$1,6(2\mathrm{H},7\mathrm{H})$-dione** (the **Wieland-Miescher ketone**).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-5-1',
          number: '27.13',
          title: String.raw`Dieckmann Cyclization Product Prediction`,
          difficulty: 'Foundational',
          promptTex: String.raw`Predict the major cyclic product formed when diethyl adipate ($\ce{EtO2C-(CH2)4-CO2Et}$) is treated with $1.\;\ce{NaOEt}/\ce{EtOH}, \Delta;\;2.\;\ce{H3O+}$.`,
          hintTex: String.raw`Count the ring size when the $\alpha$-carbon ($\mathrm{C}_2$) attacks the distal ester carbonyl ($\mathrm{C}_6$).`,
          solutionTex: String.raw`Deprotonation at $\mathrm{C}_2$ followed by intramolecular nucleophilic acyl substitution at $\mathrm{C}_6$ expels $\ce{EtO-}$ to close a 5-membered ring, driven to completion by deprotonation of the cyclic $\beta$-keto ester. Acidic workup yields **ethyl $2$-oxocyclopentanecarboxylate**.`,
        },
        {
          id: 'chem-pp-27-5-2',
          number: '27.14',
          title: String.raw`HSAB $1,2$- vs. $1,4$-Selectivity on Cyclohex-$2$-enone`,
          difficulty: 'Standard',
          promptTex: String.raw`Predict the major product when cyclohex-$2$-enone reacts with (a) $\ce{CH3Li}$ in $\mathrm{THF}$ followed by $\ce{H3O+}$, vs. (b) $\ce{(CH3)2CuLi}$ in $\ce{Et2O}$ followed by $\ce{H3O+}$.`,
          hintTex: String.raw`Match hard organolithium ($1,2$ carbonyl attack) vs. soft Gilman cuprate ($1,4$ conjugate attack).`,
          solutionTex: String.raw`(a) Hard $\ce{CH3Li}$ attacks the carbonyl carbon ($1,2$-addition) to give the allylic alcohol **$1$-methylcyclohex-$2$-en-$1$-ol**.
(b) Soft $\ce{(CH3)2CuLi}$ attacks the $\beta$-carbon ($1,4$-Michael addition) to form an enolate, which protonates on workup to give **$3$-methylcyclohexanone**.`,
        },
        {
          id: 'chem-pp-27-5-3',
          number: '27.15',
          title: String.raw`Malonic Ester Synthesis of Cyclobutanecarboxylic Acid`,
          difficulty: 'Derivation',
          promptTex: String.raw`Devise a complete sequence from diethyl malonate ($\ce{CH2(CO2Et)2}$) and $1,3$-dibromopropane ($\ce{Br(CH2)3Br}$) to synthesize **cyclobutanecarboxylic acid**, including the curved-arrow thermal decarboxylation mechanism.`,
          hintTex: String.raw`Perform two sequential $\alpha$-alkylations (intermolecular then intramolecular $\mathrm{S_N2}$ using $2\;\mathrm{equiv}\;\ce{NaOEt}$), then hydrolyze and heat to trigger 6-membered cyclic loss of $\ce{CO2}$.`,
          solutionTex: String.raw`1. **Double alkylation:** $1\;\mathrm{equiv}\;\ce{NaOEt}$ + $\ce{Br(CH2)3Br}$ installs $\ce{-(CH2)3Br}$ at the central carbon. A second equivalent of $\ce{NaOEt}$ deprotonates the remaining acidic $\alpha$-proton, triggering intramolecular $\mathrm{S_N2}$ cyclization to **diethyl cyclobutane-$1,1$-dicarboxylate**.
2. **Hydrolysis & Decarboxylation:** Refluxing in aqueous $\ce{H3O+}$ hydrolyzes both esters to cyclobutane-$1,1$-dicarboxylic acid. Upon heating, an intramolecular hydrogen bond organizes a **6-membered cyclic transition state**: 3 simultaneous curved arrows ($\ce{C=O} \to \ce{H}$, $\ce{O-H} \to \ce{C=O}$ of $\ce{CO2}$, and $\ce{C-C} \to \ce{C=C}$ enol) expel $\ce{CO2}$ to form the enol of cyclobutanecarboxylic acid, which tautomerizes to **cyclobutanecarboxylic acid**.`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Enolate Acid-Base Equilibrium Constant`,
          formulaTex: String.raw`K_{\mathrm{eq}} = 10^{\,\mathrm{p}K_a(\ce{BH}) - \mathrm{p}K_a(\text{carbonyl})}`,
          conditionNote: String.raw`Use $\mathrm{LDA}$ ($\mathrm{p}K_a = 36$) for quantitative kinetic enolates; $\ce{NaOEt}$ ($\mathrm{p}K_a = 16$) for reversible aldol/Claisen equilibria.`,
        },
        {
          name: String.raw`Zimmerman-Traxler Aldol Stereochemical Correlation`,
          formulaTex: String.raw`(Z)\text{-enolate} \longrightarrow \textit{syn}\text{-aldol}, \qquad (E)\text{-enolate} \longrightarrow \textit{anti}\text{-aldol}`,
          conditionNote: String.raw`Proceeds via a closed $6$-membered metal-chelated chair transition state with aldehyde $\ce{R'}$ equatorial.`,
        },
      ],
      commonMistakes: [
        String.raw`Attempting a Claisen condensation on an ester with only *one* $\alpha$-hydrogen (such as ethyl isobutyrate, $\ce{(CH3)2CHCO2Et}$) using $\ce{NaOEt}$; without a second $\alpha$-hydrogen, the $\beta$-keto ester cannot be irreversibly deprotonated to drive the equilibrium forward.`,
        String.raw`Using $\ce{NaOMe}$ on an ethyl ester ($\ce{RCO2Et}$) during a Claisen condensation, which scrambles the product via transesterification; always match the alkoxide base to the ester alkoxy group.`,
        String.raw`Confusing $1,2$-addition ($\ce{RLi}$, $\ce{RMgBr}$) with $1,4$-Michael addition ($\ce{R2CuLi}$, stabilized enolates) on $\alpha,\beta$-unsaturated ketones.`,
      ],
    },
    {
      id: 'chem-27-6',
      chapterNumber: 27,
      sectionCode: '27.6',
      title: String.raw`Pericyclic Orbital Symmetry (Woodward-Hoffmann) and Polymer Chemistry (Step-Growth vs. Chain-Growth)`,
      status: 'published',
      estimatedMinutes: 50,
      prerequisites: ['chem-11-6', 'chem-26-4', 'chem-27-2', 'chem-27-4'],
      visualId: 'chem-pericyclic-polymer-mechanisms',
      toolConnections: [
        {
          pageId: 'huckel-mo',
          label: 'Huckel Molecular Orbital Explorer',
          context: String.raw`Inspect terminal $p_z$ orbital phases of conjugated polyene HOMOs ($\psi_2$ for butadiene, $\psi_3$ for hexatriene) to derive thermal vs. photochemical selection rules.`,
        },
      ],
      learningObjectives: [
        String.raw`Apply **Woodward-Hoffmann** and **Hückel-Möbius aromatic transition-state** selection rules ($4n+2$ vs. $4n$ $\pi$ electrons) to predict thermal vs. photochemical **electrocyclic ring closures** (conrotatory vs. disrotatory), **$[4+2]$ Diels-Alder cycloadditions** (including *s-cis* geometry and the *endo* rule), and **$[3,3]$ Cope/Claisen sigmatropic rearrangements**.`,
        String.raw`Apply the **Carothers equation** (both stoichiometric $\overline{X}_n = \dfrac{1}{1-p}$ and non-stoichiometric $\overline{X}_n = \dfrac{1+r}{1+r-2rp}$) and **Flory-Schulz dispersity** ($\mathrm{PDI} = 1 + p$) to step-growth polyamides (nylon-$6,6$) and polyesters (PET).`,
        String.raw`Derive the steady-state **radical chain-growth rate law** ($R_p = k_p[\mathrm{M}]\sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}$), trace fishhook chain propagation, and relate **tacticity** (isotactic, syndiotactic, atactic) and branching (HDPE vs. LDPE) to $T_g$, $T_m$, and crystallinity.`,
      ],
      overviewTex: String.raw`We conclude organic reactivity with two realms that span molecular precision to macroscopic materials: **concerted pericyclic reactions**, where cyclic electron flow proceeds through a single aromatic transition state governed entirely by **frontier molecular orbital (FMO) symmetry**, and **polymerization chemistry**, where repetitive organic bond formation constructs macromolecules of $10^{4}\text{ to }10^{7}\;\mathrm{g\cdot mol^{-1}}$.

The mechanism visual below illustrates **radical chain-growth vinyl polymerization** (governed by head-to-tail one-electron fishhook propagation). The topological phase distinction between **Hückel** (zero phase inversions, $4n+2$ thermal) and **Möbius** (one phase inversion, $4n$ thermal) transition states for pericyclic reactions is summarized in the diagram below.

\chemdiagram{ps031-mobius-topology-diagram}`,
      lectureBlocks: [
        {
          id: 'chem-27-6-pericyclic-wh',
          heading: String.raw`1. Pericyclic Orbital Symmetry: Electrocyclizations, $[4+2]$ Diels-Alder, and $[3,3]$ Sigmatropic Shifts`,
          bodyTex: String.raw`A **pericyclic reaction** reorganizes bonding via a **single concerted, cyclic transition state** with zero ionic or radical intermediates. By the **Woodward-Hoffmann / Zimmerman Hückel-Möbius principle**, a thermal pericyclic reaction is **symmetry-allowed** if its cyclic transition state is electronically aromatic:
- **Hückel topology** ($0$ or an even number of orbital phase inversions around the loop): aromatic with **$(4n+2)$ electrons** ($2, 6, 10, \dots$).
- **Möbius topology** (an odd number of orbital phase inversions): aromatic with **$4n$ electrons** ($4, 8, \dots$).
- **Photochemical excitation ($h\nu$)** promotes one electron from $\mathrm{HOMO}$ to $\mathrm{LUMO}$, reversing the terminal orbital symmetry and inverting *every* selection rule.

1. **Electrocyclic Reactions (Interconverting a Conjugated Polyene and a Cycloalkene):**

$$\begin{array}{llll}
\hline
\textbf{Conjugated }\pi\textbf{ Electrons} & \textbf{Ground-State HOMO Phases} & \textbf{Thermal (}\Delta\textbf{)} & \textbf{Photochemical (}h\nu\textbf{)} \\
\hline
4n\;(4\pi,\;\text{e.g., 1,3-butadiene }\psi_2) & \text{Opposite (antisymmetric, }C_2\text{)} & \textbf{Conrotatory}\;\text{(Möbius TS)} & \textbf{Disrotatory} \\
4n + 2\;(6\pi,\;\text{e.g., 1,3,5-hexatriene }\psi_3) & \text{Same (symmetric, }\sigma\text{)} & \textbf{Disrotatory}\;\text{(Hückel TS)} & \textbf{Conrotatory} \\
\hline
\end{array}$$

2. **$[4+2]$ Diels-Alder Cycloaddition vs. $[2+2]$ Cycloaddition:**
   - **Electron flow (3 simultaneous cyclic curved arrows):** A conjugated $4\pi$ diene (locked in the **\textit{s-cis}** conformation) combines suprafacially with a $2\pi$ dienophile via a $6\pi$ Hückel aromatic transition state to form a cyclohexene ring (breaking $3\;\pi$ bonds, forming $2\;\sigma$ bonds + $1\;\pi$ bond).
   - **Normal Electron Demand:** Electron-donating groups ($\ce{-OR}$, $\ce{-OSiMe3}$, $\ce{-CH3}$) raise $\mathrm{HOMO}_{\text{diene}}$, while electron-withdrawing groups ($\ce{-CHO}$, $\ce{-CO2Me}$, $\ce{-CN}$, $\ce{-NO2}$) lower $\mathrm{LUMO}_{\text{dienophile}}$, narrowing the $\mathrm{HOMO}\text{-}\mathrm{LUMO}$ energy gap and accelerating cycloaddition.
   - **Stereospecificity & *Endo* Rule:** Both diene and dienophile retain their exact $(E)/(Z)$ stereochemistry (*syn*-addition). When a cyclic diene (such as cyclopentadiene) reacts with a conjugated dienophile (such as maleic anhydride), favorable **secondary orbital overlap** between the dienophile $\pi^*$ carbonyl orbital and $\mathrm{C}_2/\mathrm{C}_3$ of the diene kinetically favors the **\textit{endo}** adduct.
   - By contrast, thermal $[2+2]$ cycloaddition of two alkenes ($4\pi$, suprafacial-suprafacial) is **thermally symmetry-forbidden**, but becomes **photochemically allowed** ($h\nu$).

3. **$[3,3]$ Sigmatropic Rearrangements (Cope & Claisen):**
   Thermal rearrangement of a $1,5$-diene (**Cope**) or an allyl vinyl ether (**Claisen**, driven strongly downhill by forming a strong $\ce{C=O}$ bond) flows via $3$ cyclic curved arrows through a **chair-like $6\pi$ Hückel aromatic transition state**, transferring stereochemistry predictably.`,
        },
        {
          id: 'chem-27-6-step-growth-carothers',
          heading: String.raw`2. Step-Growth (Condensation) Polymerization: Carothers Equation and Flory-Schulz Dispersity`,
          bodyTex: String.raw`In **step-growth polymerization**, bifunctional monomers ($A\text{-}A + B\text{-}B$, such as adipic acid + hexamethylenediamine $\to$ **nylon-$6,6$**, or terephthalic acid + ethylene glycol $\to$ **PET polyester**) condense pairwise at every stage: monomers form dimers, dimers form tetramers, and oligomers link into high polymers only at the very end of the reaction.

- **Exact $1:1$ Stoichiometry (Carothers Equation):**
  If $N_0$ is the initial number of monomer molecules and $p = \dfrac{N_0 - N}{N_0}$ is the fractional functional-group conversion, the number-average degree of polymerization $\overline{X}_n$ is:
  \begin{equation}
  \overline{X}_n = \dfrac{N_0}{N} = \dfrac{1}{1 - p}, \qquad \overline{M}_n = M_0\,\overline{X}_n.
  \end{equation}
  Achieving $\overline{X}_n \ge 100$ requires $p \ge 0.990$ ($99\%$ conversion), demanding ultra-pure monomers and continuous removal of condensation byproduct ($\ce{H2O}$ or $\ce{MeOH}$).
- **Stoichiometric Imbalance ($r = \dfrac{N_{A,0}}{N_{B,0}} \le 1$):**
  Even a slight excess of one monomer caps chain ends with identical unreactive groups, imposing a strict ceiling on molar mass:
  \begin{equation}
  \overline{X}_n = \dfrac{1 + r}{1 + r - 2rp}, \qquad \lim_{p \to 1} \overline{X}_n = \dfrac{1 + r}{1 - r}.
  \end{equation}
- **Flory-Schulz Molecular Weight Distribution:**
  Because every unreacted functional group has equal reactivity (Flory's equal-reactivity principle), the weight-average degree of polymerization is $\overline{X}_w = \dfrac{1 + p}{1 - p}$, giving a theoretical **polydispersity index ($\mathrm{PDI}$ or dispersity $\mathcal{D}$)**:
  \begin{equation}
  \mathrm{PDI} = \dfrac{\overline{M}_w}{\overline{M}_n} = \dfrac{\overline{X}_w}{\overline{X}_n} = 1 + p \xrightarrow{p \to 1} 2.0.
  \end{equation}`,
        },
        {
          id: 'chem-27-6-chain-growth-tacticity',
          heading: String.raw`3. Chain-Growth (Addition) Polymerization, Steady-State Kinetics, Tacticity, and Thermal Transitions`,
          bodyTex: String.raw`In **chain-growth polymerization** of vinyl monomers ($\ce{CH2=CH-Z}$: polyethylene, polystyrene, PVC, PMMA), a low concentration of active chain ends adds thousands of monomers sequentially within milliseconds, producing **high molar mass even at $p = 5\%$ conversion**:

1. **Free-Radical Chain Kinetics:**
   - *Initiation:* Thermal homolysis of an initiator ($\mathrm{I} \xrightarrow{k_d} 2\,\mathrm{R\cdot}$, efficiency $f$) gives rate $R_i = 2 f k_d [\mathrm{I}]$.
   - *Propagation:* Head-to-tail radical addition ($\mathrm{M}_n\cdot + \mathrm{M} \xrightarrow{k_p} \mathrm{M}_{n+1}\cdot$) places the growing radical on the stabilized substituted carbon ($\ce{-Ph}$, $\ce{-Cl}$, $\ce{-CO2Me}$): $R_p = k_p [\mathrm{M\cdot}][\mathrm{M}]$.
   - *Termination:* Two radicals combine or disproportionate ($R_t = 2 k_t [\mathrm{M\cdot}]^2$). Applying the steady-state approximation ($R_i = R_t$) yields $[\mathrm{M\cdot}] = \sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}$:
   \begin{equation}
   R_p = k_p [\mathrm{M}]\sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}, \qquad \nu = \dfrac{R_p}{R_i} = \dfrac{k_p [\mathrm{M}]}{2\sqrt{f k_d k_t [\mathrm{I}]}}.
   \end{equation}
   Notice the inverse trade-off: doubling $[\mathrm{I}]$ accelerates $R_p$ by $\sqrt{2}$ while **shortening** the kinetic chain length $\nu$ by $\dfrac{1}{\sqrt{2}}$.
2. **Living Anionic Polymerization & Ziegler-Natta Coordination Catalysis:**
   - **Living anionic polymerization** (e.g., $n\text{-}\ce{BuLi}$ + styrene in aprotic $\mathrm{THF}$) has **zero termination pathway** because two carbanions repel electrostatically; all chains initiate simultaneously and grow at equal rates, yielding ultranarrow dispersity ($\mathrm{PDI} \approx 1.01\text{ to }1.05$) and precision **block copolymers** (such as SBS thermoplastic elastomers).
   - **Ziegler-Natta ($\ce{TiCl4}/\ce{AlEt3}$) and chiral metallocene catalysts** coordinate alkene monomers stereospecifically, eliminating random radical chain transfer (producing linear crystalline **HDPE**, $T_m \approx 135^\circ\mathrm{C}$, vs. branched amorphous **LDPE**, $T_m \approx 110^\circ\mathrm{C}$) and controlling **tacticity** in polypropylene:
     - **Isotactic** (all $\ce{-CH3}$ on the same side): packs tightly into helical crystals ($T_m \approx 165^\circ\mathrm{C}$, rigid structural plastic).
     - **Syndiotactic** (strictly alternating $\ce{-CH3}$): crystalline ($T_m \approx 130^\circ\mathrm{C}$).
     - **Atactic** (random stereocenters): unable to crystallize, amorphous rubbery adhesive ($T_g \approx -10^\circ\mathrm{C}$, no $T_m$).
   - **Glass Transition ($T_g$) vs. Melting Point ($T_m$):** Below $T_g$, amorphous chain segments are frozen in a brittle glassy state; above $T_g$ they flow as a flexible rubber. Only semi-crystalline polymers possess a sharp thermodynamic melting temperature $T_m > T_g$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-27-6-1',
          number: 'Example 27.6.1',
          title: String.raw`Woodward-Hoffmann Electrocyclic Stereochemistry of $(2E,4Z,6E)$-Octa-$2,4,6$-triene`,
          promptTex: String.raw`Predict the exact stereochemistry (*cis* vs. *trans*) of the $5,6$-dimethylcyclohexa-$1,3$-diene formed by electrocyclic ring closure of $(2E,4Z,6E)$-octa-$2,4,6$-triene under (a) **thermal ($\Delta$)** vs. (b) **photochemical ($h\nu$)** conditions.`,
          stepsNote: String.raw`Count the conjugated $\pi$ electrons ($6\pi = 4n+2$ with $n = 1$), determine conrotatory vs. disrotatory motion from the Woodward-Hoffmann table, and track where the two outer $(E,E)$ methyl groups swing.`,
          solutionTex: String.raw`The hexatriene framework has **$6\pi$ electrons** ($4n + 2$, $n = 1$). In $(2E,4Z,6E)$-octa-$2,4,6$-triene drawn in the *s-cis* reactive horseshoe, both terminal methyl groups point **outward** (away from each other).

(a) **Thermal closure ($\Delta$):**
- Ground-state $\mathrm{HOMO}$ ($\psi_3$) has terminal $p_z$ lobes **in phase** on the top face; constructive overlap demands **disrotatory** motion (one end rotates clockwise, the other counterclockwise).
- Rotating both outward-pointing methyl groups in opposite directions turns **both methyls upward** (or both downward) $\implies$ **\textit{cis}-$5,6$-dimethylcyclohexa-$1,3$-diene** ($100\%$ stereospecific).

(b) **Photochemical closure ($h\nu$):**
- Photoexcitation populates $\psi_4$, whose terminal $p_z$ lobes have **opposite phase** on the top face; constructive overlap demands **conrotatory** motion (both ends rotate in the same direction).
- Rotating both outward-pointing methyls in the same direction directs one upward and one downward $\implies$ **racemic \textit{trans}-$5,6$-dimethylcyclohexa-$1,3$-diene**.`,
        },
        {
          id: 'chem-ex-27-6-2',
          number: 'Example 27.6.2',
          title: String.raw`Nylon-$6,6$ Carothers Conversion, Molar Mass, and Stoichiometric Imbalance Penalty`,
          promptTex: String.raw`Nylon-$6,6$ is synthesized by condensing adipic acid ($\ce{HOOC(CH2)4COOH}$, $146.14\;\mathrm{g\cdot mol^{-1}}$) and hexamethylenediamine ($\ce{H2N(CH2)6NH2}$, $116.21\;\mathrm{g\cdot mol^{-1}}$), releasing $2\;\ce{H2O}$ ($36.03\;\mathrm{g\cdot mol^{-1}}$) per full two-monomer repeat unit ($M_{\text{repeat}} = 226.32\;\mathrm{g\cdot mol^{-1}}$, average monomer residue mass $M_0 = 113.16\;\mathrm{g\cdot mol^{-1}}$).
(a) With exact $1:1$ stoichiometry ($r = 1$), what conversion $p$ is required to reach $\overline{X}_n = 250$ monomer residues, and what are $\overline{M}_n$ and $\mathrm{PDI}$?
(b) If an operator accidentally adds a $2.0\%$ molar excess of adipic acid ($r = \dfrac{1.00}{1.02} = 0.9804$), calculate $\overline{X}_n$ at $p = 0.9950$ and the absolute ceiling $\overline{X}_{n,\max}$ at $p = 1.000$.`,
          stepsNote: String.raw`Apply $\overline{X}_n = \dfrac{1}{1-p}$ in (a) and $\overline{X}_n = \dfrac{1+r}{1+r-2rp}$ in (b).`,
          solutionTex: String.raw`(a) **Exact stoichiometry ($r = 1$):**
$$250 = \dfrac{1}{1 - p} \implies 1 - p = 0.0040 \implies p = 0.9960\;(99.60\%\text{ conversion}).$$
$$\overline{M}_n = M_0\,\overline{X}_n = (113.16\;\mathrm{g\cdot mol^{-1}})(250) = 2.83 \times 10^{4}\;\mathrm{g\cdot mol^{-1}}, \qquad \mathrm{PDI} = 1 + p = 1.996.$$

(b) **With $2.0\%$ stoichiometric imbalance ($r = 0.9804$) at $p = 0.9950$:**
$$\overline{X}_n = \dfrac{1 + 0.9804}{1 + 0.9804 - 2(0.9804)(0.9950)} = \dfrac{1.9804}{1.9804 - 1.9510} = \dfrac{1.9804}{0.0294} = 67.4.$$
Even at $100\%$ conversion ($p = 1$), the chain length can never exceed:
$$\overline{X}_{n,\max} = \dfrac{1 + r}{1 - r} = \dfrac{1.9804}{0.0196} = 101.$$
(For $r = 0.9800$ exactly, $\overline{X}_n(0.995) = 66.4$ and $\overline{X}_{n,\max} = 99.0$.) A mere $2\%$ weighing error reduces the achievable nylon molecular weight by more than $60\%$, explaining why industrial nylon-$6,6$ is crystallized first as the exact $1:1$ **"nylon salt"** before melt polymerization.`,
        },
        {
          id: 'chem-ex-27-6-3',
          number: 'Example 27.6.3',
          title: String.raw`Diels-Alder Regio- and *Endo* Stereoselectivity`,
          promptTex: String.raw`Predict the major product (including *endo* stereochemistry) when cyclopentadiene reacts with maleic anhydride at $25^\circ\mathrm{C}$, and explain why the reaction proceeds rapidly at room temperature while heating to $180^\circ\mathrm{C}$ reverses it (**retro-Diels-Alder**).`,
          stepsNote: String.raw`Cyclopentadiene is permanently locked *s-cis*. Tuck the two carbonyl groups of maleic anhydride underneath the developing $\ce{C=C}$ $\pi$ bond for secondary orbital overlap (*endo* TS), and check the sign of $\Delta S^\circ$ for reversibility at high $T$.`,
          solutionTex: String.raw`1. **Product & *Endo* Control:** Cyclopentadiene is rigidly locked in the reactive *s-cis* geometry, and maleic anhydride is a strongly electron-deficient dienophile. Concerted $6\pi$ $[4+2]$ cycloaddition places the anhydride ring tucked **underneath** the new bicyclic $\ce{C=C}$ double bond (maximizing secondary orbital overlap in the TS) to yield $>98\%$ **\textit{endo}-norbornene-$5,6$-dicarboxylic anhydride** (with the two methine $\ce{H}$ atoms *exo* and *cis* to each other).
2. **Thermodynamic Reversibility (Retro-Diels-Alder):** Converting two $\pi$ bonds into two stronger $\sigma$ bonds makes the reaction **exothermic** ($\Delta H^\circ < 0$, typically $-100\text{ to }-160\;\mathrm{kJ\cdot mol^{-1}}$), while combining two molecules into one makes **$\Delta S^\circ < 0$** (typically $-150\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$). Therefore, $\Delta G^\circ = \Delta H^\circ - T\Delta S^\circ$ is negative at $25^\circ\mathrm{C}$ (forward Diels-Alder) but turns positive at high temperatures ($T > 180^\circ\mathrm{C}$), driving the concerted **retro-Diels-Alder** cleavage back to monomers.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-27-6-1',
          number: '27.16',
          title: String.raw`Step-Growth vs. Chain-Growth Polymer Classification`,
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each commercial polymer as **step-growth** or **chain-growth**, and write the monomer(s) from which it is made: (a) poly(vinyl chloride) (PVC), (b) poly(ethylene terephthalate) (PET), and (c) Kevlar (poly-$p$-phenylene terephthalamide).`,
          hintTex: String.raw`Vinyl $\ce{C=C}$ addition indicates chain-growth; difunctional ester or amide condensation indicates step-growth.`,
          solutionTex: String.raw`(a) **PVC:** **Chain-growth** (free-radical vinyl addition of chloroethene, $\ce{CH2=CHCl}$).
(b) **PET:** **Step-growth** (polyester condensation of terephthalic acid + ethylene glycol, $\ce{HOCH2CH2OH}$).
(c) **Kevlar:** **Step-growth** (polyamide condensation of terephthaloyl chloride + $p$-phenylenediamine).`,
        },
        {
          id: 'chem-pp-27-6-2',
          number: '27.17',
          title: String.raw`Thermal Electrocyclic Ring Opening of *cis*-$3,4$-Dimethylcyclobutene`,
          difficulty: 'Standard',
          promptTex: String.raw`Heating *cis*-$3,4$-dimethylcyclobutene opens the ring cleanly to a single stereoisomer of hexa-$2,4$-diene. Using Woodward-Hoffmann selection rules, predict whether the product is $(2E,4E)$-, $(2Z,4Z)$-, or **$(2E,4Z)$-hexa-$2,4$-diene**.`,
          hintTex: String.raw`A cyclobutene $\leftrightarrow$ butadiene interconversion involves $4\pi$ electrons ($4n$), requiring **conrotatory** thermal motion.`,
          solutionTex: String.raw`For a **$4\pi$ ($4n$)** thermal electrocyclic reaction, Woodward-Hoffmann rules demand **conrotatory** rotation (both $\mathrm{C}_3$ and $\mathrm{C}_4$ rotate clockwise, or both counterclockwise). Because both methyl groups begin **\textit{cis}** (both pointing upward on the cyclobutene ring), rotating both carbons clockwise drives one methyl **outward ($E$)** and the other methyl **inward ($Z$)** $\implies$ $100\%$ stereospecific **$(2E,4Z)$-hexa-$2,4$-diene**.`,
        },
        {
          id: 'chem-pp-27-6-3',
          number: '27.18',
          title: String.raw`Steady-State Derivation of Radical Polymerization Kinetics and Initiator Scaling`,
          difficulty: 'Derivation',
          promptTex: String.raw`In a bulk free-radical polymerization of styrene at $60^\circ\mathrm{C}$, the initiator concentration $[\mathrm{I}]$ is quadrupled while keeping monomer concentration $[\mathrm{M}]$ and temperature constant.
(a) Starting from $R_i = 2 f k_d [\mathrm{I}]$, $R_p = k_p[\mathrm{M\cdot}][\mathrm{M}]$, and $R_t = 2 k_t[\mathrm{M\cdot}]^2$, derive the steady-state expressions for $R_p$ and kinetic chain length $\nu = \dfrac{R_p}{R_i}$.
(b) Predict the exact factor by which the polymerization rate $R_p$ and the number-average degree of polymerization $\overline{X}_n$ change when $[\mathrm{I}]$ is quadrupled (assuming termination occurs purely by combination, $\overline{X}_n = 2\nu$).`,
          hintTex: String.raw`Set $R_i = R_t$ to solve for $[\mathrm{M\cdot}]$, then substitute into $R_p$ and $\nu$.`,
          solutionTex: String.raw`(a) **Steady-state derivation:**
Setting $R_i = R_t$ gives $2 f k_d [\mathrm{I}] = 2 k_t [\mathrm{M\cdot}]^2 \implies [\mathrm{M\cdot}] = \sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}$. Substituting into $R_p$ and $\nu$:
$$R_p = k_p [\mathrm{M}]\sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}, \qquad \nu = \dfrac{R_p}{R_i} = \dfrac{k_p [\mathrm{M}]\sqrt{f k_d [\mathrm{I}]/k_t}}{2 f k_d [\mathrm{I}]} = \dfrac{k_p [\mathrm{M}]}{2\sqrt{f k_d k_t [\mathrm{I}]}}.$$

(b) **Scaling when $[\mathrm{I}] \to 4[\mathrm{I}]$:**
- Since $R_p \propto [\mathrm{I}]^{1/2}$, quadrupling $[\mathrm{I}]$ increases $R_p$ by $\sqrt{4} = \mathbf{2.0\text{-fold}}$.
- Since $\overline{X}_n = 2\nu \propto [\mathrm{I}]^{-1/2}$, quadrupling $[\mathrm{I}]$ **halves** $\overline{X}_n$ (changes by a factor of $\dfrac{1}{\sqrt{4}} = \mathbf{0.50}$).`,
        },
      ],
      formulaSheet: [
        {
          name: String.raw`Carothers Step-Growth Degree of Polymerization`,
          formulaTex: String.raw`\overline{X}_n = \dfrac{1}{1 - p}\;(r = 1), \qquad \overline{X}_n = \dfrac{1 + r}{1 + r - 2rp}\;(r < 1), \qquad \mathrm{PDI} = 1 + p`,
          conditionNote: String.raw`High molar mass in step-growth requires both $p > 0.99$ and exact stoichiometry $r \to 1$.`,
        },
        {
          name: String.raw`Steady-State Radical Chain-Growth Rate & Kinetic Chain Length`,
          formulaTex: String.raw`R_p = k_p [\mathrm{M}]\sqrt{\dfrac{f k_d [\mathrm{I}]}{k_t}}, \qquad \nu = \dfrac{k_p [\mathrm{M}]}{2\sqrt{f k_d k_t [\mathrm{I}]}}`,
          conditionNote: String.raw`Increasing $[\mathrm{I}]$ speeds up polymerization ($\propto [\mathrm{I}]^{1/2}$) while lowering polymer molar mass ($\propto [\mathrm{I}]^{-1/2}$).`,
        },
        {
          name: String.raw`Woodward-Hoffmann Electrocyclic Selection Rules`,
          formulaTex: String.raw`4n\;(\Delta:\;\text{con},\;h\nu:\;\text{dis}), \qquad 4n + 2\;(\Delta:\;\text{dis},\;h\nu:\;\text{con})`,
          conditionNote: String.raw`Thermal reactions proceed via Hückel ($4n+2$, $0$ phase inversions) or Möbius ($4n$, $1$ phase inversion) aromatic transition states.`,
        },
      ],
      commonMistakes: [
        String.raw`Drawing a Diels-Alder reaction with a diene locked in the *s-trans* conformation (such as a transannular bicyclic diene); the diene *must* adopt the *s-cis* geometry to span the dienophile concertedly.`,
        String.raw`Expecting step-growth condensations to give high molecular weight at $70\%$ to $80\%$ conversion (at $p = 0.80$, Carothers gives $\overline{X}_n = 5$ oligomers only).`,
        String.raw`Confusing $T_g$ (glass transition of amorphous domains) with $T_m$ (crystalline melting point); purely atactic amorphous polymers have a $T_g$ but *no* $T_m$.`,
      ],
    },
  ],
};

export default chapter;
