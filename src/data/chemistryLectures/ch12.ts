import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 12,
  title: 'Intermolecular Forces: Liquids and Solids',
  subtitle:
    'Van der Waals potentials (Keesom, Debye, London dispersion), polarizability and Lennard-Jones interactions, directional hydrogen bonding and water anomalies, surface tension, capillarity, Young-Laplace pressure and viscosity, Clapeyron/Clausius-Clapeyron vapor pressure and phase diagrams, cubic close packing and interstitial voids, ionic lattices and crystal defects, and Miller indices with Bragg X-ray powder diffraction.',
  sections: [
    {
      id: 'chem-12-1',
      chapterNumber: 12,
      sectionCode: '12.1',
      title: 'Intermolecular Forces: Van der Waals Potentials, Polarizability, Hydrogen Bonding, and Lennard-Jones Interactions',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-10-5', 'chem-10-6'],
      learningObjectives: [
        String.raw`Rank and quantify **ion-dipole**, **Keesom dipole-dipole**, **Debye dipole-induced dipole**, and **London dispersion** interactions by their radial distance laws ($r^{-2}$ vs. $r^{-6}$) and typical molar energies.`,
        String.raw`Apply London's dispersion formula $V_{\mathrm{disp}} = -\dfrac{3}{4}\dfrac{I_1 \alpha^2}{(4\pi\varepsilon_0)^2 r^6}$ to explain why polarizability $\alpha$ and molecular surface area frequently outweigh permanent dipole moments in boiling-point trends.`,
        String.raw`Analyze the **Lennard-Jones 12-6 potential** $V_{\mathrm{LJ}}(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right]$ to derive the equilibrium separation $r_m = 2^{1/6}\sigma$ and well depth $-\varepsilon$.`,
        String.raw`Explain the directional electrostatic and $n \to \sigma^*$ character of **hydrogen bonding** ($\ce{D-H\cdots :A}$) and account for the anomalous boiling points of $\ce{H2O}$, $\ce{HF}$, and $\ce{NH3}$, the low density of ice $I_h$, and intramolecular vs. intermolecular H-bonding.`,
      ],
      overviewTex: String.raw`Intramolecular covalent and ionic bonds ($150\text{ to }1000\;\mathrm{kJ\cdot mol^{-1}}$) determine molecular identity, whereas **intermolecular forces** ($0.5\text{ to }45\;\mathrm{kJ\cdot mol^{-1}}$) govern whether a collection of molecules remains a gas or condenses into a liquid or solid. All neutral molecules attract through quantum-mechanical **London dispersion** ($\propto \alpha^2 r^{-6}$), polar molecules add orientation-averaged **dipole-dipole** forces, and directional **hydrogen bonds** impart unusually high boiling points, heat capacities, and open tetrahedral crystal frameworks to water and biomolecules.`,
      lectureBlocks: [
        {
          id: 'chem-12-1-b1',
          heading: '1. Quantitative Hierarchy of Electrostatic and Van der Waals Forces',
          bodyTex: String.raw`Intermolecular attractions arise from Coulombic coupling among permanent charges ($q$), permanent electric dipoles ($\mu$), and instantaneously induced dipoles ($\mu_{\mathrm{ind}} = \alpha E$, where $\alpha$ is electronic **polarizability**). Collectively, the three short-range $r^{-6}$ interactions between neutral molecules (dipole-dipole, dipole-induced dipole, and London dispersion) are called **van der Waals forces**:

$$\begin{array}{lccl}
\hline
\textbf{Interaction Type} & \textbf{Scaling} & \textbf{Typical Energy } (\mathrm{kJ\cdot mol^{-1}}) & \textbf{Physical Formula / Examples} \\
\hline
\text{Ion-ion (lattice)} & r^{-1} & 400\text{ to }4000 & V = \dfrac{z_1 z_2 e^2}{4\pi\varepsilon_0 r}\;\;(\ce{NaCl},\;\ce{MgO}) \\
\text{Ion-dipole} & r^{-2} & 40\text{ to }600 & V = -\dfrac{|z| e \mu\cos\theta}{4\pi\varepsilon_0 r^2}\;\;(\ce{Na^+(aq)},\;\ce{Mg^{2+}(aq)}) \\
\text{Hydrogen bond} & \text{directional} & 15\text{ to }45 & \ce{D-H\cdots :A}\;\;(\ce{H2O},\;\ce{HF},\;\ce{NH3},\;\text{DNA}) \\
\text{Dipole-dipole (Keesom)} & r^{-6} & 2\text{ to }10 & V_{\mathrm{K}} = -\dfrac{2\mu_A^2 \mu_B^2}{3(4\pi\varepsilon_0)^2 k_B T r^6}\;\;(\ce{CH3COCH3},\;\ce{HCl}) \\
\text{Dipole-induced (Debye)} & r^{-6} & 1\text{ to }5 & V_{\mathrm{D}} = -\dfrac{\mu_A^2 \alpha_B}{(4\pi\varepsilon_0)^2 r^6}\;\;(\ce{H2O\cdots O2}) \\
\text{London dispersion} & r^{-6} & 0.5\text{ to }40 & V_{\mathrm{L}} = -\dfrac{3}{2}\dfrac{I_A I_B}{I_A + I_B}\dfrac{\alpha_A \alpha_B}{(4\pi\varepsilon_0)^2 r^6}\;\;(\ce{Ar},\;\ce{I2},\;\text{alkanes}) \\
\hline
\end{array}$$

Notice why thermally rotating **Keesom dipole-dipole** interactions scale as $r^{-6}$ (and inversely with $T$) rather than $r^{-3}$: at fixed orientation two dipoles interact as $r^{-3}$, but thermal tumbling samples both attractive and repulsive alignments, leaving a Boltzmann-weighted net attraction proportional to $\dfrac{V^2}{k_B T} \propto r^{-6} T^{-1}$.

For two identical nonpolar molecules with first ionization energy $I_1$ and polarizability $\alpha$ (often reported as polarizability volume $\alpha' = \dfrac{\alpha}{4\pi\varepsilon_0}$ in $\text{\AA}^3$), **Fritz London's** ($1930$) perturbation result simplifies to:
$$V_{\mathrm{disp}}(r) = -\dfrac{3}{4}\dfrac{I_1 \alpha^2}{(4\pi\varepsilon_0)^2 r^6} = -\dfrac{3}{4}\dfrac{I_1 (\alpha')^2}{r^6}$$
Even though a single molecule has zero time-averaged dipole moment, zero-point quantum fluctuations of its electron cloud create fleeting instantaneous dipoles that polarize adjacent molecules in phase, producing a universal attraction present in **every** form of matter.`,
        },
        {
          id: 'chem-12-1-b2',
          heading: '2. Polarizability, Molecular Shape, and the Lennard-Jones 12-6 Potential',
          bodyTex: String.raw`Because $\alpha$ scales approximately with molecular volume and the looseness of outer valence electrons, **London dispersion increases substantially with atomic number and molar mass**:
- **Halogens:** $\ce{F2}$ ($M = 38.0\;\mathrm{g\cdot mol^{-1}}$, gas, $T_b = -188^\circ\mathrm{C}$) $\to$ $\ce{Cl2}$ (gas, $-34^\circ\mathrm{C}$) $\to$ $\ce{Br2}$ (liquid, $+59^\circ\mathrm{C}$) $\to$ $\ce{I2}$ ($M = 253.8\;\mathrm{g\cdot mol^{-1}}$, crystalline solid, $T_b = +184^\circ\mathrm{C}$).
- **Hydrogen halides ($\ce{HCl}$ to $\ce{HI}$):** Dipole moment actually *decreases* from $\ce{HCl}$ ($1.08\;\mathrm{D}$) to $\ce{HBr}$ ($0.82\;\mathrm{D}$) to $\ce{HI}$ ($0.44\;\mathrm{D}$), yet boiling points *rise* steadily ($-85^\circ\mathrm{C} < -67^\circ\mathrm{C} < -35^\circ\mathrm{C}$) because surging iodine polarizability makes dispersion dominate.
- **Molecular shape (surface contact area):** Among structural isomers of identical molar mass $\ce{C5H12}$ ($M = 72.15\;\mathrm{g\cdot mol^{-1}}$), linear cylindrical $n$-pentane ($T_b = +36.1^\circ\mathrm{C}$) packs closely along its entire chain, whereas spherical neopentane ($\ce{C(CH3)4}$, $T_b = +9.5^\circ\mathrm{C}$) makes point-like contact and boils $26.6\;\mathrm{K}$ lower.

Combining the long-range $-C_6/r^6$ van der Waals attraction with steep short-range Pauli closed-shell overlap repulsion ($+C_{12}/r^{12}$) yields the **Lennard-Jones (LJ) 12-6 pair potential**:
$$V_{\mathrm{LJ}}(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right]$$
Here $\sigma$ is the **collision diameter** (the finite separation where $V_{\mathrm{LJ}}(\sigma) = 0$) and $\varepsilon$ is the **potential well depth**. Setting $\dfrac{dV_{\mathrm{LJ}}}{dr} = 0$ locates the equilibrium van der Waals contact distance $r_m$ and minimum energy cleanly:
$$r_m = 2^{1/6}\sigma \approx 1.1225\,\sigma, \qquad V_{\mathrm{LJ}}(r_m) = -\varepsilon$$
Because real repulsive walls grow as $r^{-12}$ when $r < \sigma$, condensed liquids and solids are virtually incompressible.`,
        },
        {
          id: 'chem-12-1-b3',
          heading: '3. Hydrogen Bonding: Directionality, Water Anomalies, and Intramolecular Chelation',
          bodyTex: String.raw`A **hydrogen bond** ($\ce{D-H\cdots :A}$) forms whenever a hydrogen atom covalently bonded to a small, highly electronegative donor atom ($\ce{D = F, O, N}$) interacts with a localized lone pair on an electronegative acceptor atom ($\ce{A = F, O, N}$). Hydrogen is uniquely suited for this interaction because stripping electron density away from $\ce{H}$ exposes a bare, unshielded proton ($1s$ has no inner core electrons), allowing the acceptor lone pair to approach to within $160\text{ to }200\;\mathrm{pm}$ (far closer than the sum of van der Waals radii). Modern spectroscopy confirms that strong hydrogen bonds combine $\approx 70\text{ to }80\%$ electrostatics with $\approx 20\text{ to }30\%$ partial covalent **$n_{\mathrm{A}} \to \sigma^*_{\mathrm{D-H}}$** orbital donation, which enforces a near-linear **$180^\circ$ $\ce{D-H\cdots A}$ geometry** and red-shifts the $\ce{D-H}$ IR stretching frequency.

Comparing the boiling points of Period $2$ hydrides against their heavier Group $14$ to $17$ congeners highlights the power of H-bond topology:
- **Group $14$ ($\ce{CH4}$ to $\ce{SnH4}$):** Zero lone pairs and nonpolar symmetry $\implies$ pure London dispersion ($T_b$ rises smoothly with $M$).
- **Groups $15, 16, 17$:** $\ce{NH3}$ ($-33^\circ\mathrm{C}$), $\ce{HF}$ ($+19.5^\circ\mathrm{C}$), and $\ce{H2O}$ ($+100.0^\circ\mathrm{C}$) leap far above the dispersion trendlines of $\ce{PH3}$, $\ce{HCl}$, and $\ce{H2S}$.
- **Why $\ce{H2O}$ boils $80.5\;\mathrm{K}$ higher than $\ce{HF}$ despite $\ce{F-H\cdots F}$ being individually stronger ($29$ vs. $21\;\mathrm{kJ\cdot mol^{-1}}$):** Each $\ce{H2O}$ molecule possesses **$2$ H-bond donors and $2$ lone-pair acceptors**, forming a continuous **3D tetrahedral network** averaging up to $4$ H-bonds per molecule ($2$ full bonds per mole of $\ce{H2O}$). By contrast, $\ce{HF}$ has only $1$ proton ($3$ lone pairs) and $\ce{NH3}$ has only $1$ lone pair ($3$ protons), limiting both to $1$ full H-bond per molecule (1D zigzag chains in $\ce{HF}$ that even persist partly as oligomers in the vapor).

**The Density Anomaly of Ice:** When liquid water freezes into hexagonal **ice $I_h$**, enforcing tetrahedral $109.5^\circ$ H-bonds locks water molecules into wide, puckered hexagonal channels with large empty interior cavities, causing volume to **expand by $+9.0\%$** ($\rho_{\mathrm{ice}} = 0.9167\;\mathrm{g\cdot cm^{-3}}$ vs. $\rho_{\mathrm{liq}} = 0.9998\;\mathrm{g\cdot cm^{-3}}$ at $0^\circ\mathrm{C}$; liquid density peaks at $+3.98^\circ\mathrm{C}$ where partial H-bond network collapse competes with ordinary thermal expansion). Consequently ice floats, insulating lakes and oceans so aquatic life survives winter.

Finally, **intramolecular** hydrogen bonding can *lower* boiling points relative to isomers that form **intermolecular** networks: *ortho*-nitrophenol ($T_b = 216^\circ\mathrm{C}$, steam-volatile) closes an internal $6$-membered chelate ring between adjacent $\ce{-OH}$ and $\ce{-NO2}$ groups, whereas *para*-nitrophenol ($T_b = 279^\circ\mathrm{C}$) links neighboring molecules into extended chains.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-1-ex1',
          number: '12.1.1',
          title: String.raw`Quantitative London Dispersion Ratio: Argon vs. Xenon`,
          promptTex: String.raw`Using atomic polarizability volumes $\alpha'(\ce{Ar}) = 1.64\;\text{\AA}^3$, $\alpha'(\ce{Xe}) = 4.04\;\text{\AA}^3$ and first ionization energies $I_1(\ce{Ar}) = 15.76\;\mathrm{eV}$, $I_1(\ce{Xe}) = 12.13\;\mathrm{eV}$: (a) calculate the ratio of London dispersion attraction energies $\dfrac{V_{\mathrm{disp}}(\ce{Xe\cdots Xe})}{V_{\mathrm{disp}}(\ce{Ar\cdots Ar})}$ at the same internuclear separation $r$; and (b) explain why xenon ($T_b = 165.0\;\mathrm{K}$) boils nearly twice as high in Kelvin as argon ($T_b = 87.3\;\mathrm{K}$) despite having a *lower* ionization energy.`,
          stepsNote: String.raw`In the London ratio at fixed $r$, the prefactor $-\dfrac{3}{4}$ and $r^{-6}$ cancel identically, leaving $\dfrac{I_{\mathrm{Xe}}\,(\alpha'_{\mathrm{Xe}})^2}{I_{\mathrm{Ar}}\,(\alpha'_{\mathrm{Ar}})^2}$.`,
          solutionTex: String.raw`**(a) Dispersion Ratio at Equal Separation $r$:**
$$\dfrac{V_{\mathrm{disp}}(\ce{Xe\cdots Xe})}{V_{\mathrm{disp}}(\ce{Ar\cdots Ar})} = \dfrac{I_1(\ce{Xe})\,\big[\alpha'(\ce{Xe})\big]^2}{I_1(\ce{Ar})\,\big[\alpha'(\ce{Ar})\big]^2} = \dfrac{(12.13\;\mathrm{eV})(4.04\;\text{\AA}^3)^2}{(15.76\;\mathrm{eV})(1.64\;\text{\AA}^3)^2}$$
$$= \dfrac{(12.13)(16.322)}{(15.76)(2.6896)} = \dfrac{197.98}{42.388} = 4.67$$

**(b) Physical Interpretation:**
Although $I_1$ drops by $23\%$ from $\ce{Ar}$ to $\ce{Xe}$, dispersion depends on the **square** of polarizability ($\alpha'^2$). Because xenon's large, diffuse $5p^6$ valence shell is $\dfrac{4.04}{1.64} = 2.46$ times more polarizable than argon's $3p^6$ shell, $(\alpha')^2$ surges by a factor of $(2.463)^2 = 6.07$, overwhelming the $I_1$ decrease and producing a $4.67$-fold deeper dispersion attraction (lifting $T_b$ from $87.3\;\mathrm{K}$ to $165.0\;\mathrm{K}$).`,
        },
        {
          id: 'chem-12-1-ex2',
          number: '12.1.2',
          title: String.raw`Lennard-Jones Equilibrium Separation, Well Depth, and Potential Energy of Argon`,
          promptTex: String.raw`For liquid and gaseous argon, the Lennard-Jones 12-6 parameters are $\sigma = 340\;\mathrm{pm}$ and $\dfrac{\varepsilon}{k_B} = 120\;\mathrm{K}$ ($k_B = 1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$, $N_A = 6.02214 \times 10^{23}\;\mathrm{mol^{-1}}$). Compute: (a) the equilibrium pair separation $r_m$ in $\mathrm{pm}$; (b) the molar pair well depth $N_A \varepsilon$ in $\mathrm{kJ\cdot mol^{-1}}$; and (c) the interaction potential $N_A V_{\mathrm{LJ}}(r)$ when two argon atoms are separated by $r = 1.50\,\sigma = 510\;\mathrm{pm}$.`,
          stepsNote: String.raw`Use $r_m = 2^{1/6}\sigma$ and evaluate $(\sigma/r)^6 = (2/3)^6$ cleanly before multiplying by $4\varepsilon$.`,
          solutionTex: String.raw`**(a) Equilibrium Pair Separation:**
$$r_m = 2^{1/6}\,\sigma = (1.1225)(340\;\mathrm{pm}) = 381.6\;\mathrm{pm}$$

**(b) Molar Well Depth:**
$$\varepsilon = k_B (120\;\mathrm{K}) = (1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}})(120\;\mathrm{K}) = 1.6568 \times 10^{-21}\;\mathrm{J}$$
$$N_A \varepsilon = (6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(1.6568 \times 10^{-21}\;\mathrm{J}) = 997.7\;\mathrm{J\cdot mol^{-1}} = 0.998\;\mathrm{kJ\cdot mol^{-1}}$$
(In an FCC crystal where each $\ce{Ar}$ atom has $12$ nearest neighbors, $\Delta_{\mathrm{sub}} H^\circ \approx 6 N_A \varepsilon \approx 6\text{ to }7.7\;\mathrm{kJ\cdot mol^{-1}}$, matching experiment closely.)

**(c) Pair Potential at $r = 1.50\,\sigma$:**
Since $\dfrac{\sigma}{r} = \dfrac{1}{1.50} = \dfrac{2}{3}$, we compute:
$$\left(\dfrac{\sigma}{r}\right)^6 = \left(\dfrac{2}{3}\right)^6 = \dfrac{64}{729} = 0.08779, \qquad \left(\dfrac{\sigma}{r}\right)^{12} = (0.08779)^2 = 0.007707$$
$$N_A V_{\mathrm{LJ}}(1.50\,\sigma) = 4(0.998\;\mathrm{kJ\cdot mol^{-1}})(0.007707 - 0.08779) = -0.320\;\mathrm{kJ\cdot mol^{-1}}$$
Increasing separation by just $34\%$ beyond $r_m$ cuts the attractive energy by more than two-thirds, illustrating the extreme short-range nature of $r^{-6}$ van der Waals forces.`,
        },
        {
          id: 'chem-12-1-ex3',
          number: '12.1.3',
          title: String.raw`Ice Expansion Calculation and Boiling-Point Diagnostics Across $\ce{H2O}$, $\ce{HF}$, $\ce{HCl}$, $\ce{HBr}$, and $\ce{HI}$`,
          promptTex: String.raw`(a) Using $\rho(\text{ice }I_h) = 0.9167\;\mathrm{g\cdot cm^{-3}}$ and $\rho(\text{liquid }\ce{H2O}) = 0.9998\;\mathrm{g\cdot cm^{-3}}$ at $0^\circ\mathrm{C}$ ($M = 18.015\;\mathrm{g\cdot mol^{-1}}$), compute the molar volume of each phase and the exact percent volume expansion when liquid water freezes. (b) Explain the non-monotonic boiling-point sequence $\ce{HCl}\;(-85^\circ\mathrm{C}) < \ce{HBr}\;(-67^\circ\mathrm{C}) < \ce{HI}\;(-35^\circ\mathrm{C}) < \ce{HF}\;(+19.5^\circ\mathrm{C}) < \ce{H2O}\;(+100.0^\circ\mathrm{C})$.`,
          stepsNote: String.raw`Compute $V_m = \dfrac{M}{\rho}$ in $\mathrm{cm^3\cdot mol^{-1}}$ for both phases before computing the percentage change.`,
          solutionTex: String.raw`**(a) Molar Volumes and Freezing Expansion of Water:**
$$V_m(\text{ice}) = \dfrac{18.015\;\mathrm{g\cdot mol^{-1}}}{0.9167\;\mathrm{g\cdot cm^{-3}}} = 19.65\;\mathrm{cm^3\cdot mol^{-1}}$$
$$V_m(\text{liq}) = \dfrac{18.015\;\mathrm{g\cdot mol^{-1}}}{0.9998\;\mathrm{g\cdot cm^{-3}}} = 18.02\;\mathrm{cm^3\cdot mol^{-1}}$$
$$\%\text{ expansion} = \dfrac{V_m(\text{ice}) - V_m(\text{liq})}{V_m(\text{liq})} \times 100\% = \dfrac{19.65 - 18.02}{18.02} \times 100\% = +9.05\%$$
Freezing enforces open tetrahedral H-bonded hexagonal rings, expanding water by $9.05\%$ (bursting unprotected water pipes and weathering rocks via frost wedging).

**(b) Boiling-Point Sequence:**
- From $\ce{HCl}$ to $\ce{HBr}$ to $\ce{HI}$, none forms strong hydrogen bonds ($\ce{Cl, Br, I}$ are too large and diffuse). Rising electron count and polarizability strengthen London dispersion rapidly, overcoming the declining dipole moment.
- $\ce{HF}$ jumps above $\ce{HI}$ because strong directional $\ce{F-H\cdots F}$ hydrogen bonding dominates over dispersion.
- $\ce{H2O}$ jumps $80.5\;\mathrm{K}$ above $\ce{HF}$ because its $2:2$ donor-to-acceptor stoichiometry builds a 3D network of $2$ full H-bonds per molecule, whereas $\ce{HF}$ ($1:3$ ratio) is restricted to $1$ full H-bond per molecule in 1D chains.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-1-pp1',
          number: '12.1.1',
          title: String.raw`Ranking Boiling Points of Isoelectronic and Isomeric Organic Molecules`,
          difficulty: 'Foundational',
          promptTex: String.raw`Rank each set in order of increasing normal boiling point and identify the decisive intermolecular force: (a) propane ($\ce{CH3CH2CH3}$, $M = 44.1$), dimethyl ether ($\ce{CH3OCH3}$, $M = 46.1$), and ethanol ($\ce{CH3CH2OH}$, $M = 46.1$); (b) neopentane ($\ce{C(CH3)4}$), isopentane ($\ce{(CH3)2CHCH2CH3}$), and $n$-pentane ($\ce{CH3(CH2)3CH3}$).`,
          hintTex: String.raw`In (a), molar masses are nearly identical so compare dispersion vs. dipole-dipole vs. H-bonding. In (b), all three are nonpolar isomers of $\ce{C5H12}$, so compare molecular surface contact area.`,
          solutionTex: String.raw`**(a):**
$$\ce{CH3CH2CH3}\;(-42^\circ\mathrm{C},\;\text{dispersion}) < \ce{CH3OCH3}\;(-24^\circ\mathrm{C},\;\text{dipole-dipole}) < \ce{CH3CH2OH}\;(+78.4^\circ\mathrm{C},\;\text{O-H H-bonding})$$
**(b):**
$$\text{neopentane}\;(+9.5^\circ\mathrm{C},\;\text{spherical}) < \text{isopentane}\;(+27.8^\circ\mathrm{C},\;\text{singly branched}) < n\text{-pentane}\;(+36.1^\circ\mathrm{C},\;\text{extended linear chain})$$`,
        },
        {
          id: 'chem-12-1-pp2',
          number: '12.1.2',
          title: String.raw`Intramolecular vs. Intermolecular Hydrogen Bonding in Nitrophenol Isomers`,
          difficulty: 'Standard',
          promptTex: String.raw`Explain why *ortho*-nitrophenol melts at $45^\circ\mathrm{C}$, boils at $216^\circ\mathrm{C}$, and is sparingly soluble in water ($0.2\;\mathrm{g / 100\;mL}$), whereas its constitutional isomer *para*-nitrophenol melts at $114^\circ\mathrm{C}$, boils at $279^\circ\mathrm{C}$, and is $8$ times more soluble in water ($1.6\;\mathrm{g / 100\;mL}$).`,
          hintTex: String.raw`Check the spatial proximity of the $\ce{-OH}$ and $\ce{-NO2}$ substituents on the $1,2$- (*ortho*) vs. $1,4$- (*para*) benzene ring.`,
          solutionTex: String.raw`In **ortho-nitrophenol**, the adjacent $\ce{-OH}$ and $\ce{-NO2}$ groups close a strain-free $6$-membered **intramolecular hydrogen bond** ring. Because the $\ce{-OH}$ proton is internally chelated, fewer sites remain available for intermolecular attraction with other nitrophenol molecules (lowering $T_m$ and $T_b$) or with water (lowering aqueous solubility). In **para-nitrophenol**, the groups sit across the ring ($180^\circ$ apart) and cannot chelate internally, forcing strong **intermolecular H-bond chains** in the pure phase (raising $T_m$ and $T_b$) and strong H-bonding with water (raising solubility).`,
        },
        {
          id: 'chem-12-1-pp3',
          number: '12.1.3',
          title: String.raw`Deriving the Equilibrium Separation and Inflection Point of the Lennard-Jones 12-6 Potential`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from $V_{\mathrm{LJ}}(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right]$: (a) differentiate with respect to $r$ and set $\dfrac{dV_{\mathrm{LJ}}}{dr} = 0$ to prove that $r_m = 2^{1/6}\sigma$ and $V_{\mathrm{LJ}}(r_m) = -\varepsilon$; and (b) set $\dfrac{d^2 V_{\mathrm{LJ}}}{dr^2} = 0$ to find the separation $r_{\mathrm{max}}$ where the attractive restoring force $F(r) = -\dfrac{dV_{\mathrm{LJ}}}{dr}$ reaches its maximum magnitude.`,
          hintTex: String.raw`Write $V_{\mathrm{LJ}}(r) = 4\varepsilon(\sigma^{12} r^{-12} - \sigma^6 r^{-6})$ before differentiating term by term.`,
          solutionTex: String.raw`**(a) Equilibrium Distance $r_m$:**
$$\dfrac{dV_{\mathrm{LJ}}}{dr} = 4\varepsilon\left(-12\sigma^{12} r^{-13} + 6\sigma^6 r^{-7}\right) = \dfrac{24\varepsilon}{r}\left[\left(\dfrac{\sigma}{r}\right)^6 - 2\left(\dfrac{\sigma}{r}\right)^{12}\right] = 0$$
Factoring out $\left(\dfrac{\sigma}{r}\right)^6 > 0$:
$$1 - 2\left(\dfrac{\sigma}{r_m}\right)^6 = 0 \implies \left(\dfrac{r_m}{\sigma}\right)^6 = 2 \implies r_m = 2^{1/6}\sigma \approx 1.1225\,\sigma$$
Substituting $\left(\dfrac{\sigma}{r_m}\right)^6 = \dfrac{1}{2}$ back into $V_{\mathrm{LJ}}$:
$$V_{\mathrm{LJ}}(r_m) = 4\varepsilon\left[\left(\dfrac{1}{2}\right)^2 - \dfrac{1}{2}\right] = 4\varepsilon\left(-\dfrac{1}{4}\right) = -\varepsilon$$

**(b) Inflection Point (Maximum Attractive Force):**
$$\dfrac{d^2 V_{\mathrm{LJ}}}{dr^2} = 4\varepsilon\left(156\sigma^{12} r^{-14} - 42\sigma^6 r^{-8}\right) = 0 \implies 156\left(\dfrac{\sigma}{r_{\mathrm{max}}}\right)^6 = 42$$
$$\left(\dfrac{r_{\mathrm{max}}}{\sigma}\right)^6 = \dfrac{156}{42} = \dfrac{26}{7} \implies r_{\mathrm{max}} = \left(\dfrac{26}{7}\right)^{1/6}\sigma \approx 1.2445\,\sigma$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'London Dispersion Potential',
          formulaTex: String.raw`V_{\mathrm{disp}}(r) = -\dfrac{3}{4}\dfrac{I_1 \alpha^2}{(4\pi\varepsilon_0)^2 r^6} = -\dfrac{3}{4}\dfrac{I_1 (\alpha')^2}{r^6}`,
          conditionNote: String.raw`Identical nonpolar atoms/molecules; grows rapidly as $(\alpha')^2$.`,
        },
        {
          name: 'Lennard-Jones 12-6 Potential',
          formulaTex: String.raw`V_{\mathrm{LJ}}(r) = 4\varepsilon\left[\left(\dfrac{\sigma}{r}\right)^{12} - \left(\dfrac{\sigma}{r}\right)^6\right], \qquad r_m = 2^{1/6}\sigma \approx 1.1225\,\sigma`,
          conditionNote: String.raw`Zero at $r = \sigma$, minimum $-\varepsilon$ at $r = r_m$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming permanent dipole-dipole interactions always outweigh London dispersion; in heavy molecules ($\ce{HI}$, $\ce{CHCl3}$, $\ce{I2}$), dispersion contributes $> 80\%$ of total cohesive energy.`,
        String.raw`Assuming any molecule containing $\ce{H}$ and $\ce{O}$/$\ce{N}$/$\ce{F}$ can hydrogen-bond with itself; dimethyl ether ($\ce{CH3OCH3}$) and acetone ($\ce{(CH3)2C=O}$) have no $\ce{O-H}$ bond, so they are H-bond *acceptors* only (not self-H-bonding).`,
      ],
    },
    {
      id: 'chem-12-2',
      chapterNumber: 12,
      sectionCode: '12.2',
      title: 'Properties of Liquids: Surface Tension, Wetting, Young-Laplace Pressure, Capillarity, and Viscosity',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-12-1'],
      learningObjectives: [
        String.raw`Define liquid **surface tension** $\gamma = \left(\dfrac{\partial G}{\partial A}\right)_{T,P}$ microscopically from unbalanced surface cohesive forces and apply **Young's wetting equation** $\gamma_{\mathrm{SV}} = \gamma_{\mathrm{SL}} + \gamma_{\mathrm{LV}}\cos\theta$.`,
        String.raw`Derive and apply the **Young-Laplace equation** ($\Delta P = \dfrac{2\gamma}{R}$ for droplets; $\Delta P = \dfrac{4\gamma}{R}$ for soap bubbles) and **Jurin's capillary-rise equation** $h = \dfrac{2\gamma\cos\theta}{\rho g r}$.`,
        String.raw`Explain liquid **viscosity** $\eta$ from intermolecular attraction and chain entanglement, apply **Hagen-Poiseuille** capillary flow $Q = \dfrac{\pi r^4 \Delta P}{8\eta L}$, and model exponential thermal thinning via $\eta(T) = A\exp\!\left(\dfrac{E_{\mathrm{visc}}}{RT}\right)$.`,
      ],
      overviewTex: String.raw`Liquids combine the high density and strong intermolecular cohesion of solids with the translational mobility of fluids. Molecules at a liquid-vapor interface experience a net inward pull that minimizes surface area (**surface tension** $\gamma$), generates excess internal pressure inside curved droplets (**Young-Laplace pressure**), and drives fluid up narrow wettable tubes (**capillary action**). Simultaneously, the activation barrier required for liquid layers to slide past one another creates **viscosity** $\eta$, which decreases exponentially as temperature rises.`,
      lectureBlocks: [
        {
          id: 'chem-12-2-b1',
          heading: '1. Surface Tension, Cohesive vs. Adhesive Forces, and Young’s Wetting Equation',
          bodyTex: String.raw`A molecule deep inside a bulk liquid is pulled symmetrically in all directions by its neighbors (zero net force). A molecule at the free surface lacks neighbors above it, experiencing a net inward cohesive pull; moving a molecule from bulk to surface therefore costs positive reversible work. **Surface tension** $\gamma$ is equivalently the reversible Gibbs free energy required to create unit new surface area or the tangential force per unit length along a surface edge:
$$\gamma = \left(\dfrac{\partial G}{\partial A}\right)_{T,P} = \dfrac{dw_{\mathrm{surf}}}{dA} \qquad \left(\text{SI units: }\mathrm{J\cdot m^{-2}} = \mathrm{N\cdot m^{-1}}\right)$$
Strong intermolecular forces yield large surface tensions at $20^\circ\mathrm{C}$: $n$-hexane ($18.4\;\mathrm{mN\cdot m^{-1}}$, dispersion only) $<$ ethanol ($22.3\;\mathrm{mN\cdot m^{-1}}$) $<$ water ($72.8\;\mathrm{mN\cdot m^{-1}}$, 3D H-bond network) $\ll$ liquid mercury ($486\;\mathrm{mN\cdot m^{-1}}$, metallic bonding). Raising temperature weakens cohesion, causing $\gamma(T)$ to decrease smoothly and vanish identically at the **critical temperature $T_c$** where liquid and vapor become indistinguishable. Adding trace **surfactants** (amphiphilic molecules with hydrophilic heads and hydrophobic tails) crowds the air-water surface, slashing $\gamma$ from $72.8$ down to $\approx 30\;\mathrm{mN\cdot m^{-1}}$.

When a liquid droplet rests on a flat solid surface, equilibrium of horizontal interfacial tensions at the three-phase contact line yields **Young's wetting equation**:
$$\gamma_{\mathrm{SV}} = \gamma_{\mathrm{SL}} + \gamma_{\mathrm{LV}}\cos\theta \implies \cos\theta = \dfrac{\gamma_{\mathrm{SV}} - \gamma_{\mathrm{SL}}}{\gamma_{\mathrm{LV}}}$$
- **Hydrophilic / Wetting ($\theta < 90^\circ$, $\cos\theta > 0$):** Adhesive liquid-solid attractions exceed liquid cohesion (e.g., water on clean glass, $\theta \approx 0^\circ$ to $10^\circ$, forming a **concave** meniscus).
- **Hydrophobic / Non-wetting ($\theta > 90^\circ$, $\cos\theta < 0$):** Liquid cohesion dominates over solid adhesion (e.g., water on Teflon $\theta \approx 110^\circ$, or mercury on glass $\theta \approx 140^\circ$, forming a **convex** beaded meniscus).`,
        },
        {
          id: 'chem-12-2-b2',
          heading: '2. Curved Interfaces: Young-Laplace Pressure and Jurin’s Capillary Law',
          bodyTex: String.raw`Because a curved liquid surface contracts to minimize interfacial area, the pressure on the concave side of any curved interface *must* exceed the pressure on the convex side. Expanding a spherical droplet of radius $R$ by $dR$ increases volume by $dV = 4\pi R^2\,dR$ and surface area by $dA = 8\pi R\,dR$. Equating mechanical pressure-volume work $\Delta P\,dV$ to surface creation work $\gamma\,dA$ yields the **Young-Laplace equation**:
$$\Delta P\,(4\pi R^2\,dR) = \gamma\,(8\pi R\,dR) \implies \Delta P = P_{\mathrm{in}} - P_{\mathrm{out}} = \dfrac{2\gamma}{R}$$
*(For a thin-walled **soap bubble** in air, there are two air-liquid surfaces, inner and outer, so $dA = 16\pi R\,dR$ and $\Delta P_{\mathrm{bubble}} = \dfrac{4\gamma}{R}$.)*

Inside a narrow cylindrical capillary of radius $r$, a spherical meniscus meeting the wall at contact angle $\theta$ has radius of curvature $R = \dfrac{r}{\cos\theta}$. The upward surface-tension force around the perimeter ($2\pi r\,\gamma\cos\theta$) balances the weight of the lifted liquid column ($\pi r^2 h\,\rho g$), yielding **Jurin's capillary-rise equation**:
$$2\pi r\,\gamma\cos\theta = \pi r^2 h\,\rho g \implies h = \dfrac{2\gamma\cos\theta}{\rho g r}$$
Note that $h \propto \dfrac{1}{r}$: halving the capillary radius doubles the rise height, and for non-wetting liquids ($\theta > 90^\circ \implies \cos\theta < 0$), $h < 0$ predicts exact **capillary depression** (essential for correcting mercury barometers).`,
        },
        {
          id: 'chem-12-2-b3',
          heading: '3. Liquid Viscosity, Hagen-Poiseuille Flow, and Exponential Thermal Thinning',
          bodyTex: String.raw`**Dynamic viscosity** $\eta$ measures a fluid's internal resistance to shear flow. By Newton's law of viscosity, maintaining velocity gradient $\dfrac{dv}{dy}$ across parallel laminar fluid layers requires shear stress $\tau = \dfrac{F}{A}$:
$$\tau = \eta\,\dfrac{dv}{dy} \qquad \left(\text{SI units: }\mathrm{Pa\cdot s} = \mathrm{kg\cdot m^{-1}\cdot s^{-1}};\quad 1\;\mathrm{cP} = 1\;\mathrm{mPa\cdot s}\right)$$
For laminar flow through a cylindrical tube of radius $r$ and length $L$ driven by pressure drop $\Delta P$, integrating Newton's shear law yields the **Hagen-Poiseuille law** for volumetric flow rate $Q = \dfrac{dV}{dt}$:
$$Q = \dfrac{\pi r^4 \Delta P}{8\eta L}$$
The strong **$r^4$ sensitivity** explains why even a $20\%$ narrowing of an artery ($r \to 0.80\,r$) cuts blood flow by $1 - (0.80)^4 = 59\%$ at constant pressure.

Microscopically, liquid flow requires a molecule to surmount an activation barrier $E_{\mathrm{visc}}$ to break local intermolecular contacts and jump into an adjacent vacant cage. Thus liquid viscosity follows the **Arrhenius-Andrade equation**:
$$\eta(T) = A\exp\!\left(\dfrac{E_{\mathrm{visc}}}{RT}\right) \implies \ln\!\left(\dfrac{\eta_2}{\eta_1}\right) = \dfrac{E_{\mathrm{visc}}}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
Notice the opposite thermal behavior of liquids vs. gases:
- **Liquids:** Heating supplies thermal energy to overcome cohesive barriers, so **$\eta_{\mathrm{liq}}$ decreases exponentially with $T$** (e.g., water drops from $1.79\;\mathrm{mPa\cdot s}$ at $0^\circ\mathrm{C}$ to $1.00\;\mathrm{mPa\cdot s}$ at $20^\circ\mathrm{C}$ to $0.28\;\mathrm{mPa\cdot s}$ at $100^\circ\mathrm{C}$). Multiple H-bonding sites (glycerol, $\ce{HOCH2CH(OH)CH2OH}$, $\eta = 1410\;\mathrm{mPa\cdot s}$) or long entangled chains (motor oil, honey) create a high $E_{\mathrm{visc}}$.
- **Gases:** Viscosity arises from molecular momentum transfer between colliding layers, so **$\eta_{\mathrm{gas}} \propto \sqrt{T}$ increases with $T$**.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-2-ex1',
          number: '12.2.1',
          title: String.raw`Capillary Rise of Water vs. Capillary Depression of Mercury`,
          promptTex: String.raw`A clean glass capillary of inner radius $r = 0.250\;\mathrm{mm}$ is dipped vertically into: (a) pure water at $20^\circ\mathrm{C}$ ($\gamma = 7.28 \times 10^{-2}\;\mathrm{N\cdot m^{-1}}$, $\rho = 998\;\mathrm{kg\cdot m^{-3}}$, $\theta = 0^\circ$); and (b) liquid mercury at $20^\circ\mathrm{C}$ ($\gamma = 0.486\;\mathrm{N\cdot m^{-1}}$, $\rho = 13\,546\;\mathrm{kg\cdot m^{-3}}$, $\theta = 140^\circ$). Using $g = 9.81\;\mathrm{m\cdot s^{-2}}$, calculate the equilibrium column height $h$ in $\mathrm{cm}$ for both liquids.`,
          stepsNote: String.raw`Convert $r = 0.250\;\mathrm{mm} = 2.50 \times 10^{-4}\;\mathrm{m}$ and keep all quantities strictly in SI base units ($\mathrm{N\cdot m^{-1}}$, $\mathrm{kg\cdot m^{-3}}$, $\mathrm{m\cdot s^{-2}}$, $\mathrm{m}$).`,
          solutionTex: String.raw`**(a) Water ($\cos 0^\circ = +1$):**
$$h_{\ce{H2O}} = \dfrac{2\gamma\cos\theta}{\rho g r} = \dfrac{2(7.28 \times 10^{-2}\;\mathrm{N\cdot m^{-1}})(1)}{(998\;\mathrm{kg\cdot m^{-3}})(9.81\;\mathrm{m\cdot s^{-2}})(2.50 \times 10^{-4}\;\mathrm{m})} = \dfrac{0.1456}{2.448} = +0.0595\;\mathrm{m} = +5.95\;\mathrm{cm}$$
Water climbs $5.95\;\mathrm{cm}$ up the glass tube with a concave meniscus.

**(b) Mercury ($\cos 140^\circ = -0.7660$):**
$$h_{\ce{Hg}} = \dfrac{2(0.486\;\mathrm{N\cdot m^{-1}})(-0.7660)}{(13\,546\;\mathrm{kg\cdot m^{-3}})(9.81\;\mathrm{m\cdot s^{-2}})(2.50 \times 10^{-4}\;\mathrm{m})} = \dfrac{-0.7446}{33.22} = -0.0224\;\mathrm{m} = -2.24\;\mathrm{cm}$$
Mercury is depressed $2.24\;\mathrm{cm}$ *below* the reservoir level with a convex meniscus because cohesive metallic bonding outweighs mercury-glass adhesion.`,
        },
        {
          id: 'chem-12-2-ex2',
          number: '12.2.2',
          title: String.raw`Young-Laplace Overpressure in Cloud Droplets vs. Raindrops`,
          promptTex: String.raw`Calculate the Young-Laplace internal excess pressure $\Delta P$ (in $\mathrm{Pa}$ and $\mathrm{atm}$) inside: (a) a microscopic cloud/fog water droplet of radius $R = 1.00\;\mu\mathrm{m}$; and (b) a millimeter raindrop of radius $R = 1.00\;\mathrm{mm}$, at $20^\circ\mathrm{C}$ ($\gamma = 7.28 \times 10^{-2}\;\mathrm{N\cdot m^{-1}}$, $1\;\mathrm{atm} = 101\,325\;\mathrm{Pa}$). Briefly explain why two connected soap bubbles of different radii cause the *smaller* bubble to empty into the *larger* bubble.`,
          stepsNote: String.raw`Apply $\Delta P = \dfrac{2\gamma}{R}$ for droplets and note $\Delta P \propto \dfrac{1}{R}$.`,
          solutionTex: String.raw`**(a) Cloud Droplet ($R = 1.00 \times 10^{-6}\;\mathrm{m}$):**
$$\Delta P = \dfrac{2\gamma}{R} = \dfrac{2(7.28 \times 10^{-2}\;\mathrm{N\cdot m^{-1}})}{1.00 \times 10^{-6}\;\mathrm{m}} = 1.456 \times 10^5\;\mathrm{Pa} = \dfrac{1.456 \times 10^5}{101\,325} = 1.44\;\mathrm{atm}$$
The total pressure inside a $1\;\mu\mathrm{m}$ droplet at sea level is nearly $2.44\;\mathrm{atm}$. (This high internal pressure elevates the vapor pressure of microscopic droplets via the Kelvin equation, causing small droplets to evaporate and condense onto larger drops, a process called **Ostwald ripening**.)

**(b) Raindrop ($R = 1.00 \times 10^{-3}\;\mathrm{m}$):**
$$\Delta P = \dfrac{2(7.28 \times 10^{-2})}{1.00 \times 10^{-3}} = 145.6\;\mathrm{Pa} = 1.44 \times 10^{-3}\;\mathrm{atm}$$

**Two Connected Soap Bubbles:** Since $\Delta P_{\mathrm{bubble}} = \dfrac{4\gamma}{R}$, the **smaller** bubble has strictly higher internal air pressure ($R_{\mathrm{small}} < R_{\mathrm{large}} \implies P_{\mathrm{small}} > P_{\mathrm{large}}$). Opening a valve between them drives air from high pressure to low pressure, shrinking the small bubble while inflating the large one.`,
        },
        {
          id: 'chem-12-2-ex3',
          number: '12.2.3',
          title: String.raw`Activation Energy of Viscous Flow in Liquid Water`,
          promptTex: String.raw`The dynamic viscosity of pure water drops from $\eta_1 = 1.002\;\mathrm{mPa\cdot s}$ at $20.0^\circ\mathrm{C}$ ($293.15\;\mathrm{K}$) to $\eta_2 = 0.4665\;\mathrm{mPa\cdot s}$ at $60.0^\circ\mathrm{C}$ ($333.15\;\mathrm{K}$). Using the Arrhenius-Andrade equation, compute the activation energy for viscous flow $E_{\mathrm{visc}}$ in $\mathrm{kJ\cdot mol^{-1}}$ and interpret its magnitude chemically.`,
          stepsNote: String.raw`Use $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ and ensure both temperatures are in Kelvin.`,
          solutionTex: String.raw`Rearranging $\ln\!\left(\dfrac{\eta_2}{\eta_1}\right) = \dfrac{E_{\mathrm{visc}}}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$:
$$\ln\!\left(\dfrac{0.4665}{1.002}\right) = \ln(0.4656) = -0.7645$$
$$\dfrac{1}{T_2} - \dfrac{1}{T_1} = \dfrac{1}{333.15} - \dfrac{1}{293.15} = 0.00300165 - 0.00341122 = -4.0957 \times 10^{-4}\;\mathrm{K^{-1}}$$
Solving for $E_{\mathrm{visc}}$:
$$E_{\mathrm{visc}} = R\,\dfrac{\ln(\eta_2/\eta_1)}{\dfrac{1}{T_2} - \dfrac{1}{T_1}} = (8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})\,\dfrac{-0.7645}{-4.0957 \times 10^{-4}\;\mathrm{K^{-1}}} = 15\,520\;\mathrm{J\cdot mol^{-1}} = 15.5\;\mathrm{kJ\cdot mol^{-1}}$$
**Chemical Interpretation:** $E_{\mathrm{visc}} = 15.5\;\mathrm{kJ\cdot mol^{-1}}$ is roughly $75\%$ of a single $\ce{O-H\cdots O}$ hydrogen bond ($\approx 21\;\mathrm{kJ\cdot mol^{-1}}$), showing that fluid shear in water proceeds by sequentially bending and breaking about one H-bond per molecular jump.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-2-pp1',
          number: '12.2.1',
          title: String.raw`Ranking Surface Tension and Viscosity Across Polyols and Hydrocarbons`,
          difficulty: 'Foundational',
          promptTex: String.raw`Rank $n$-hexane ($\ce{C6H14}$), $1$-propanol ($\ce{CH3CH2CH2OH}$), ethylene glycol ($\ce{HOCH2CH2OH}$), and glycerol ($\ce{HOCH2CH(OH)CH2OH}$) in order of increasing viscosity at $25^\circ\mathrm{C}$, and state how heating from $25^\circ\mathrm{C}$ to $75^\circ\mathrm{C}$ affects both viscosity $\eta$ and surface tension $\gamma$.`,
          hintTex: String.raw`Count the number of $\ce{-OH}$ hydrogen-bonding functional groups per molecule ($0, 1, 2, 3$).`,
          solutionTex: String.raw`Increasing viscosity follows the growing density of intermolecular H-bond cross-links:
$$n\text{-hexane}\;(0.30\;\mathrm{cP}) < 1\text{-propanol}\;(1.95\;\mathrm{cP}) < \text{ethylene glycol}\;(16.1\;\mathrm{cP}) < \text{glycerol}\;(934\;\mathrm{cP})$$
Heating from $25^\circ\mathrm{C}$ to $75^\circ\mathrm{C}$ increases molecular kinetic energy relative to cohesive forces, so **both $\eta$ and $\gamma$ decrease** (with $\eta$ falling exponentially).`,
        },
        {
          id: 'chem-12-2-pp2',
          number: '12.2.2',
          title: String.raw`Ostwald Viscometry and Hagen-Poiseuille Radius Scaling`,
          difficulty: 'Standard',
          promptTex: String.raw`In an Ostwald capillary viscometer, equal volumes of water ($\eta_1 = 1.002\;\mathrm{cP}$, $\rho_1 = 0.998\;\mathrm{g\cdot cm^{-3}}$) and an unknown liquid ($\rho_2 = 0.789\;\mathrm{g\cdot cm^{-3}}$) take efflux times $t_1 = 42.0\;\mathrm{s}$ and $t_2 = 63.5\;\mathrm{s}$ under their own hydrostatic head ($\Delta P \propto \rho$). (a) Calculate $\eta_2$ in $\mathrm{cP}$ using $\dfrac{\eta_2}{\eta_1} = \dfrac{\rho_2 t_2}{\rho_1 t_1}$. (b) If a second capillary has half the inner radius ($r_2 = \dfrac{r_1}{2}$) and identical length and pressure drop, by what factor does the efflux time increase?`,
          hintTex: String.raw`From Hagen-Poiseuille, $Q = \dfrac{V}{t} \propto \dfrac{r^4 \rho}{\eta}$, so $t \propto \dfrac{\eta}{\rho r^4}$.`,
          solutionTex: String.raw`**(a) Unknown Viscosity:**
$$\eta_2 = \eta_1\left(\dfrac{\rho_2 t_2}{\rho_1 t_1}\right) = (1.002\;\mathrm{cP})\left(\dfrac{0.789 \times 63.5}{0.998 \times 42.0}\right) = (1.002)(1.195) = 1.20\;\mathrm{cP}$$
*(Close to pure ethanol at $20^\circ\mathrm{C}$, $\eta = 1.20\;\mathrm{cP}$, $\rho = 0.789\;\mathrm{g\cdot cm^{-3}}$.)*

**(b) Radius Scaling:**
Because $t \propto r^{-4}$, halving the capillary radius multiplies the efflux time by $2^4 = 16$-fold.`,
        },
        {
          id: 'chem-12-2-pp3',
          number: '12.2.3',
          title: String.raw`Thermodynamic Derivation of Capillary Rise from Young-Laplace Pressure`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a liquid of density $\rho$ and surface tension $\gamma$ inside a cylindrical capillary of radius $r$ with contact angle $\theta < 90^\circ$. (a) Use geometry of a spherical cap intersecting a vertical cylinder to prove that the meniscus radius of curvature is $R = \dfrac{r}{\cos\theta}$. (b) Apply the Young-Laplace pressure jump across the curved meniscus and equate it to hydrostatic column pressure $\rho g h$ to derive Jurin's law $h = \dfrac{2\gamma\cos\theta}{\rho g r}$.`,
          hintTex: String.raw`Draw the right triangle connecting the center of the meniscus sphere, the tube axis, and the glass wall contact point; the angle between the horizontal radius $r$ and the sphere radius $R$ is $\theta$.`,
          solutionTex: String.raw`**(a) Meniscus Radius of Curvature:**
The meniscus is tangent to a line inclined at contact angle $\theta$ from the vertical wall. Because the sphere radius $R$ is perpendicular to the tangent surface, the angle between $R$ and the horizontal tube radius $r$ equals $\theta$. From the right triangle:
$$\cos\theta = \dfrac{r}{R} \implies R = \dfrac{r}{\cos\theta}$$

**(b) Hydrostatic Equilibrium:**
By the Young-Laplace equation, the pressure in the liquid immediately beneath the concave meniscus is lower than atmospheric pressure $P_0$ by:
$$P_0 - P_{\mathrm{under}} = \dfrac{2\gamma}{R} = \dfrac{2\gamma\cos\theta}{r}$$
At the height of the flat outer reservoir ($h$ below the meniscus), hydrostatic pressure must equal $P_0$:
$$P_{\mathrm{under}} + \rho g h = P_0 \implies \rho g h = P_0 - P_{\mathrm{under}} = \dfrac{2\gamma\cos\theta}{r} \implies h = \dfrac{2\gamma\cos\theta}{\rho g r}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Young Wetting & Young-Laplace Pressure',
          formulaTex: String.raw`\cos\theta = \dfrac{\gamma_{\mathrm{SV}} - \gamma_{\mathrm{SL}}}{\gamma_{\mathrm{LV}}}, \qquad \Delta P_{\mathrm{drop}} = \dfrac{2\gamma}{R}, \qquad \Delta P_{\mathrm{bubble}} = \dfrac{4\gamma}{R}`,
          conditionNote: String.raw`Wetting for $\theta < 90^\circ$; soap bubbles have two liquid-air interfaces.`,
        },
        {
          name: 'Jurin Capillary Rise',
          formulaTex: String.raw`h = \dfrac{2\gamma\cos\theta}{\rho g r}`,
          conditionNote: String.raw`SI units ($\mathrm{N\cdot m^{-1}}$, $\mathrm{kg\cdot m^{-3}}$, $\mathrm{m}$); yields depression ($h < 0$) when $\theta > 90^\circ$.`,
        },
        {
          name: 'Hagen-Poiseuille & Andrade Viscosity',
          formulaTex: String.raw`Q = \dfrac{\pi r^4 \Delta P}{8\eta L}, \qquad \eta(T) = A\exp\!\left(\dfrac{E_{\mathrm{visc}}}{RT}\right)`,
          conditionNote: String.raw`Laminar pipe flow scales as $r^4$; liquid viscosity decreases exponentially with $T$.`,
        },
      ],
      commonMistakes: [
        String.raw`Forgetting the factor of $2$ difference between a liquid droplet ($\Delta P = \dfrac{2\gamma}{R}$, one surface) and a hollow soap bubble ($\Delta P = \dfrac{4\gamma}{R}$, two surfaces).`,
        String.raw`Confusing liquid and gas viscosity temperature trends: liquid viscosity *decreases* sharply with $T$, whereas ideal gas viscosity *increases* as $\sqrt{T}$.`,
      ],
    },
    {
      id: 'chem-12-3',
      chapterNumber: 12,
      sectionCode: '12.3',
      title: 'Phase Transitions, Vapor Pressure, the Clapeyron and Clausius-Clapeyron Equations, and Phase Diagrams',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-7-1', 'chem-7-3', 'chem-12-1'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional & Vacuum Distillation',
          context: String.raw`Relate Clausius-Clapeyron pure-component vapor pressures to distillation boiling-point reductions under vacuum.`,
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'First-Order Separable, Exact, and Linear Integrating-Factor ODEs',
          context: 'Integrate the separable Clapeyron ODE dP/dT = Δ_vap H° · P / (R T²) to derive the Clausius-Clapeyron equation.',
        },
      ],
      learningObjectives: [
        String.raw`Explain dynamic vapor-liquid equilibrium, compute total heat across multi-stage **heating curves**, and apply **Trouton's rule** ($\Delta_{\mathrm{vap}} S^\circ \approx 88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) to diagnose liquid-phase ordering or vapor association.`,
        String.raw`Derive and apply the exact **Clapeyron equation** $\dfrac{dP}{dT} = \dfrac{\Delta H_m}{T\,\Delta V_m}$ to quantify pressure shifts of melting points (including water's anomalous negative slope).`,
        String.raw`Integrate the **Clausius-Clapeyron equation** $\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ to calculate vapor pressures, vacuum boiling points, and enthalpies of vaporization or sublimation.`,
        String.raw`Interpret one-component $P$-$T$ **phase diagrams** using the **Gibbs phase rule** ($F = C - P + 2$), locating triple points, critical points ($T_c, P_c$), and supercritical fluid regimes for $\ce{H2O}$ and $\ce{CO2}$.`,
      ],
      overviewTex: String.raw`Phase transitions occur when thermal agitation overcomes intermolecular cohesion. In a closed vessel, dynamic balance between evaporation and condensation establishes a temperature-dependent **equilibrium vapor pressure** $P_{\mathrm{vap}}(T)$ governed by the **Clausius-Clapeyron equation**. Mapping solid, liquid, and gas coexistence lines on a $P$-$T$ **phase diagram** unifies boiling, melting, sublimation, triple points, and supercritical fluids under a single exact thermodynamic law: the **Clapeyron equation**.`,
      lectureBlocks: [
        {
          id: 'chem-12-3-b1',
          heading: '1. Dynamic Vapor Equilibrium, Heating Curves, and Trouton’s Rule',
          bodyTex: String.raw`In a closed container at fixed temperature $T$, surface molecules with kinetic energy exceeding the cohesive barrier escape into the gas phase at a constant rate per unit area, while vapor molecules collide with the liquid and recondense at a rate proportional to vapor pressure $P$. When evaporation rate equals condensation rate, the system reaches **dynamic equilibrium** at the **equilibrium vapor pressure $P_{\mathrm{vap}}(T)$**. Crucially, $P_{\mathrm{vap}}(T)$ depends **only on temperature and intermolecular strength**, *not* on container volume or liquid mass (as long as both liquid and vapor remain present).

A liquid **boils** when $P_{\mathrm{vap}}(T)$ equals the external applied pressure $P_{\mathrm{ext}}$ (the **normal boiling point $T_b$** occurs at $P_{\mathrm{ext}} = 1\;\mathrm{atm} = 101.325\;\mathrm{kPa}$; the standard boiling point is at $1\;\mathrm{bar}$). Along a constant-pressure **heating curve**, supplying heat raises temperature within single-phase segments ($q = n C_{p,m}\Delta T$) and drives isothermal latent phase changes across horizontal plateaus:
$$q_{\mathrm{fus}} = n\,\Delta_{\mathrm{fus}} H^\circ, \qquad q_{\mathrm{vap}} = n\,\Delta_{\mathrm{vap}} H^\circ, \qquad \Delta_{\mathrm{sub}} H^\circ = \Delta_{\mathrm{fus}} H^\circ + \Delta_{\mathrm{vap}} H^\circ$$
Notice that $\Delta_{\mathrm{vap}} H^\circ$ is always much larger than $\Delta_{\mathrm{fus}} H^\circ$ (for water: $40.66$ vs. $6.01\;\mathrm{kJ\cdot mol^{-1}}$) because melting only loosens rigid crystalline order while preserving liquid contact, whereas vaporization severs intermolecular attractions completely.

For non-associated normal liquids, converting one mole of dense liquid into an ideal gas at $1\;\mathrm{atm}$ causes nearly the same molar volume expansion ($\approx 10^3$-fold) and disorder gain, giving **Trouton's empirical rule**:
$$\Delta_{\mathrm{vap}} S^\circ = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T_b} \approx 88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Deviations from $88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ are diagnostic of molecular structure:
- **Positive deviation ($\Delta_{\mathrm{vap}} S^\circ > 95\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$):** Strong liquid-phase H-bond structuring makes the liquid unusually ordered, so vaporizing it produces extra entropy gain (water: $109.0\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$; ethanol: $110\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$).
- **Negative deviation ($\Delta_{\mathrm{vap}} S^\circ < 80\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$):** Persistent dimerization in the gas phase reduces vapor disorder (acetic acid forms H-bonded cyclic dimers in its vapor, giving $\Delta_{\mathrm{vap}} S^\circ = 60.6\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$).`,
        },
        {
          id: 'chem-12-3-b2',
          heading: '2. The Clapeyron Equation and Clausius-Clapeyron Integration',
          bodyTex: String.raw`Along any coexistence curve separating two phases $\alpha$ and $\beta$ at equilibrium, their molar Gibbs energies remain identical ($G_{m,\alpha} = G_{m,\beta}$), so moving by $(dT, dP)$ along the boundary satisfies $dG_{m,\alpha} = dG_{m,\beta}$. Substituting the fundamental relation $dG_m = -S_m\,dT + V_m\,dP$ gives the exact **Clapeyron equation**:
$$-S_{m,\alpha}\,dT + V_{m,\alpha}\,dP = -S_{m,\beta}\,dT + V_{m,\beta}\,dP \implies \dfrac{dP}{dT} = \dfrac{\Delta S_m}{\Delta V_m} = \dfrac{\Delta H_m}{T\,\Delta V_m}$$
For **solid-liquid melting (fusion)**, $\Delta H_{\mathrm{fus}} > 0$ always, and $\Delta V_{\mathrm{fus}} = V_{m,\mathrm{liq}} - V_{m,\mathrm{sol}}$ is small, making fusion boundaries nearly vertical:
- **Normal substances ($\ce{CO2}$, $\ce{Ar}$, benzene):** Solid is denser than liquid ($\Delta V_{\mathrm{fus}} > 0 \implies \dfrac{dP}{dT} > 0$), so increasing pressure **raises** the melting point.
- **Water (and $\ce{Bi}$, $\ce{Ga}$, $\ce{Si}$):** Ice is less dense than liquid water ($\Delta V_{\mathrm{fus}} = -1.63\;\mathrm{cm^3\cdot mol^{-1}} < 0 \implies \dfrac{dP}{dT} < 0$), so increasing pressure **lowers** the melting point.

For **liquid-vapor** (or **solid-vapor**) equilibria well below the critical point, $V_{m,\mathrm{gas}} \gg V_{m,\mathrm{cond}}$ so $\Delta V_m \approx V_{m,\mathrm{gas}} = \dfrac{RT}{P}$. Substituting into Clapeyron gives the differential **Clausius-Clapeyron equation**:
$$\dfrac{dP}{dT} = \dfrac{\Delta_{\mathrm{vap}} H^\circ\,P}{R T^2} \implies \dfrac{d(\ln P)}{dT} = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{R T^2}$$
Assuming $\Delta_{\mathrm{vap}} H^\circ$ is approximately constant over $[T_1, T_2]$ and integrating yields the linear and two-point forms:
$$\ln P = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left(\dfrac{1}{T}\right) + C, \qquad \ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
Plotting $\ln P$ vs. $\dfrac{1}{T}$ yields a straight line of slope $-\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}$.`,
        },
        {
          id: 'chem-12-3-b3',
          heading: '3. Phase Diagrams, Gibbs Phase Rule, and Supercritical Fluids',
          bodyTex: String.raw`A one-component ($C = 1$) $P$-$T$ **phase diagram** maps the thermodynamically stable phase across pressure and temperature. **Gibbs' phase rule** specifies the number of independent intensive variables (**degrees of freedom $F$**) that can be varied without changing the number of coexisting phases $P_{\mathrm{ph}}$:
$$F = C - P_{\mathrm{ph}} + 2$$
For a pure substance ($C = 1$):
- **Single-phase region ($P_{\mathrm{ph}} = 1 \implies F = 2$):** Both $T$ and $P$ can vary independently.
- **Two-phase boundary line ($P_{\mathrm{ph}} = 2 \implies F = 1$):** Specifying $T$ fixes $P$ uniquely (e.g., vapor-pressure curve or fusion curve).
- **Triple point ($P_{\mathrm{ph}} = 3 \implies F = 0$):** Solid, liquid, and gas coexist at *one* unique, invariant $(T_{\mathrm{tp}}, P_{\mathrm{tp}})$. (Water's triple point at $T_{\mathrm{tp}} = 273.16\;\mathrm{K}$, $P_{\mathrm{tp}} = 611.65\;\mathrm{Pa} = 0.00604\;\mathrm{atm}$ historically anchored the Kelvin scale.)

The liquid-vapor coexistence line does *not* extend indefinitely: it terminates abruptly at the **critical point $(T_c, P_c)$**, where liquid density drops to equal vapor density, the meniscus vanishes, $\gamma \to 0$, and $\Delta_{\mathrm{vap}} H^\circ \to 0$. Above both $T_c$ and $P_c$, the substance forms a **supercritical fluid** combining liquid-like solvent density with gas-like low viscosity and rapid diffusivity.
- **Carbon dioxide ($\ce{CO2}$):** Triple point at $(216.6\;\mathrm{K},\;5.11\;\mathrm{atm})$; critical point at $(304.2\;\mathrm{K},\;72.8\;\mathrm{atm})$. Because $P_{\mathrm{tp}} = 5.11\;\mathrm{atm} > 1\;\mathrm{atm}$, liquid $\ce{CO2}$ cannot exist at atmospheric pressure; dry ice sublimes directly at $194.7\;\mathrm{K}$ ($-78.5^\circ\mathrm{C}$). Mild supercritical $\ce{CO2}$ ($T_c = 31.1^\circ\mathrm{C}$) is widely used for green coffee decaffeination and dry cleaning.
- **Water ($\ce{H2O}$):** Triple point at $(273.16\;\mathrm{K},\;0.00604\;\mathrm{atm})$; critical point at $(647.1\;\mathrm{K},\;217.7\;\mathrm{atm})$; negative ice $I_h$ fusion slope (and at gigapascal pressures, over $18$ denser high-pressure ice polymorphs with positive fusion slopes).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-3-ex1',
          number: '12.3.1',
          title: String.raw`Vacuum Distillation Boiling Point via Clausius-Clapeyron`,
          promptTex: String.raw`Diethyl ether has a normal boiling point of $34.6^\circ\mathrm{C}$ at $1.00\;\mathrm{atm}$ ($760\;\mathrm{mmHg}$) and $\Delta_{\mathrm{vap}} H^\circ = 26.5\;\mathrm{kJ\cdot mol^{-1}}$. (a) At what temperature (in $^\circ\mathrm{C}$) does diethyl ether boil inside a rotary evaporator evacuated to $P_2 = 150\;\mathrm{mmHg}$? (b) Verify whether diethyl ether obeys Trouton's rule.`,
          stepsNote: String.raw`Convert $\Delta_{\mathrm{vap}} H^\circ$ to $\mathrm{J\cdot mol^{-1}}$ ($26\,500$) and $T_1 = 34.6 + 273.15 = 307.75\;\mathrm{K}$.`,
          solutionTex: String.raw`**(a) Vacuum Boiling Point:**
Using $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ in the two-point Clausius-Clapeyron equation:
$$\ln\!\left(\dfrac{150}{760}\right) = -1.6227 = -\dfrac{26\,500}{8.3145}\left(\dfrac{1}{T_2} - \dfrac{1}{307.75}\right)$$
Solving for $\dfrac{1}{T_2}$:
$$\dfrac{1}{T_2} = \dfrac{1}{307.75} + \dfrac{(1.6227)(8.3145)}{26\,500} = 0.0032494 + 0.0005091 = 0.0037585\;\mathrm{K^{-1}}$$
$$T_2 = 266.06\;\mathrm{K} = 266.06 - 273.15 = -7.1^\circ\mathrm{C}$$
Evacuating the apparatus to $150\;\mathrm{mmHg}$ slashes the boiling point by $41.7\;\mathrm{K}$, allowing thermally sensitive solutes to be concentrated gently.

**(b) Trouton's Rule Check:**
$$\Delta_{\mathrm{vap}} S^\circ = \dfrac{26\,500\;\mathrm{J\cdot mol^{-1}}}{307.75\;\mathrm{K}} = 86.1\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Right next to the canonical $88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ benchmark, confirming diethyl ether has no self-hydrogen-bonding in the liquid phase.`,
        },
        {
          id: 'chem-12-3-ex2',
          number: '12.3.2',
          title: String.raw`Clapeyron Fusion Slope of Water and the Ice-Skating Pressure Myth`,
          promptTex: String.raw`For ice melting at $T = 273.15\;\mathrm{K}$, $\Delta_{\mathrm{fus}} H^\circ = 6008\;\mathrm{J\cdot mol^{-1}}$ and $\Delta V_{\mathrm{fus}} = V_{m,\mathrm{liq}} - V_{m,\mathrm{ice}} = 18.02 - 19.65 = -1.63\;\mathrm{cm^3\cdot mol^{-1}}$. (a) Compute the exact fusion slope $\dfrac{dP}{dT}$ in $\mathrm{bar\cdot K^{-1}}$. (b) Calculate how much the melting point of ice drops beneath a $70.0\;\mathrm{kg}$ ice skater resting on a single skate blade of contact area $A = 5.0 \times 10^{-4}\;\mathrm{m^2}$ ($g = 9.81\;\mathrm{m\cdot s^{-2}}$), and explain whether pressure melting alone explains skating on $-10^\circ\mathrm{C}$ rink ice.`,
          stepsNote: String.raw`Convert $\Delta V_{\mathrm{fus}}$ strictly to $\mathrm{m^3\cdot mol^{-1}}$ ($1\;\mathrm{cm^3} = 10^{-6}\;\mathrm{m^3}$) so $\dfrac{dP}{dT}$ outputs in $\mathrm{Pa\cdot K^{-1}}$ ($1\;\mathrm{bar} = 10^5\;\mathrm{Pa}$).`,
          solutionTex: String.raw`**(a) Fusion Slope $\dfrac{dP}{dT}$:**
$$\dfrac{dP}{dT} = \dfrac{\Delta_{\mathrm{fus}} H^\circ}{T\,\Delta V_{\mathrm{fus}}} = \dfrac{6008\;\mathrm{J\cdot mol^{-1}}}{(273.15\;\mathrm{K})(-1.63 \times 10^{-6}\;\mathrm{m^3\cdot mol^{-1}})} = -1.349 \times 10^7\;\mathrm{Pa\cdot K^{-1}} = -135\;\mathrm{bar\cdot K^{-1}}$$
Lowering the melting point of ice by $1.00\;\mathrm{K}$ requires an extra $135\;\mathrm{bar}$ ($133\;\mathrm{atm}$) of pressure.

**(b) Skater Blade Pressure & Melting-Point Shift:**
$$\Delta P = \dfrac{m g}{A} = \dfrac{(70.0\;\mathrm{kg})(9.81\;\mathrm{m\cdot s^{-2}})}{5.0 \times 10^{-4}\;\mathrm{m^2}} = 1.37 \times 10^6\;\mathrm{Pa} = 13.7\;\mathrm{bar}$$
$$\Delta T_m \approx \dfrac{\Delta P}{dP/dT} = \dfrac{13.7\;\mathrm{bar}}{-135\;\mathrm{bar\cdot K^{-1}}} = -0.10\;\mathrm{K}$$
A pressure drop of only $0.10\;\mathrm{K}$ cannot melt $-10^\circ\mathrm{C}$ ice. Instead, low skating friction arises from an intrinsic nanometer-thick **quasi-liquid surface premelting layer** on ice combined with frictional heating along the blade.`,
        },
        {
          id: 'chem-12-3-ex3',
          number: '12.3.3',
          title: String.raw`Locating the Triple Point and $\Delta_{\mathrm{fus}} H^\circ$ from Sublimation and Vaporization Curves`,
          promptTex: String.raw`For a pure molecular compound, the equilibrium vapor pressures (in $\mathrm{Pa}$) over the liquid and solid phases obey:
$$\ln P_{\mathrm{liq}} = 23.00 - \dfrac{3600\;\mathrm{K}}{T}, \qquad \ln P_{\mathrm{sol}} = 26.00 - \dfrac{4500\;\mathrm{K}}{T}$$
Determine: (a) the triple-point temperature $T_{\mathrm{tp}}$ and pressure $P_{\mathrm{tp}}$; and (b) $\Delta_{\mathrm{vap}} H^\circ$, $\Delta_{\mathrm{sub}} H^\circ$, and $\Delta_{\mathrm{fus}} H^\circ$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
          stepsNote: String.raw`At the triple point, solid, liquid, and vapor coexist simultaneously, so $P_{\mathrm{liq}}(T_{\mathrm{tp}}) = P_{\mathrm{sol}}(T_{\mathrm{tp}})$.`,
          solutionTex: String.raw`**(a) Triple Point $(T_{\mathrm{tp}}, P_{\mathrm{tp}})$:**
Equating $\ln P_{\mathrm{liq}} = \ln P_{\mathrm{sol}}$ at $T = T_{\mathrm{tp}}$:
$$23.00 - \dfrac{3600}{T_{\mathrm{tp}}} = 26.00 - \dfrac{4500}{T_{\mathrm{tp}}} \implies \dfrac{900}{T_{\mathrm{tp}}} = 3.00 \implies T_{\mathrm{tp}} = 300.0\;\mathrm{K}$$
Substituting $T_{\mathrm{tp}} = 300.0\;\mathrm{K}$ back into either curve:
$$\ln P_{\mathrm{tp}} = 23.00 - \dfrac{3600}{300.0} = 23.00 - 12.00 = 11.00 \implies P_{\mathrm{tp}} = e^{11.00} = 5.99 \times 10^4\;\mathrm{Pa} = 59.9\;\mathrm{kPa}$$

**(b) Phase-Transition Enthalpies:**
Comparing slopes against $-\dfrac{\Delta H^\circ}{R}$ ($R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$):
$$\Delta_{\mathrm{vap}} H^\circ = (3600\;\mathrm{K})(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) = 29.93\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{sub}} H^\circ = (4500\;\mathrm{K})(8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) = 37.42\;\mathrm{kJ\cdot mol^{-1}}$$
By Hess's law at the triple point:
$$\Delta_{\mathrm{fus}} H^\circ = \Delta_{\mathrm{sub}} H^\circ - \Delta_{\mathrm{vap}} H^\circ = 37.42 - 29.93 = 7.48\;\mathrm{kJ\cdot mol^{-1}}$$
(Note why the sublimation curve is *always* steeper than the vaporization curve at the triple point: $\Delta_{\mathrm{sub}} H^\circ = \Delta_{\mathrm{fus}} H^\circ + \Delta_{\mathrm{vap}} H^\circ > \Delta_{\mathrm{vap}} H^\circ$.)`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-3-pp1',
          number: '12.3.1',
          title: String.raw`Phase Paths on the Carbon Dioxide Phase Diagram`,
          difficulty: 'Foundational',
          promptTex: String.raw`Carbon dioxide has a triple point at $(216.6\;\mathrm{K},\;5.11\;\mathrm{atm})$ and a critical point at $(304.2\;\mathrm{K},\;72.8\;\mathrm{atm})$. Describe every phase present and transition encountered along: (a) isobaric heating from $180\;\mathrm{K}$ to $310\;\mathrm{K}$ at $P = 1.0\;\mathrm{atm}$; (b) isothermal compression from $1.0\;\mathrm{atm}$ to $80\;\mathrm{atm}$ at $T = 250\;\mathrm{K}$; and (c) isothermal compression from $1.0\;\mathrm{atm}$ to $80\;\mathrm{atm}$ at $T = 310\;\mathrm{K}$.`,
          hintTex: String.raw`Compare each fixed $P$ or $T$ against $P_{\mathrm{tp}} = 5.11\;\mathrm{atm}$, $T_{\mathrm{tp}} = 216.6\;\mathrm{K}$, $T_c = 304.2\;\mathrm{K}$, and $P_c = 72.8\;\mathrm{atm}$.`,
          solutionTex: String.raw`- **(a) $P = 1.0\;\mathrm{atm} < P_{\mathrm{tp}}$:** Solid dry ice **sublimes directly to gas** at $194.7\;\mathrm{K}$ with no liquid phase ever appearing.
- **(b) $T = 250\;\mathrm{K}$ ($T_{\mathrm{tp}} < T < T_c$):** Gas **condenses sharply into liquid $\ce{CO2}$** upon crossing the vapor-pressure line ($\approx 17.6\;\mathrm{atm}$) and remains liquid up to $80\;\mathrm{atm}$.
- **(c) $T = 310\;\mathrm{K} > T_c$:** Gas transitions **smoothly with no phase boundary** into a **supercritical fluid** once $P > 72.8\;\mathrm{atm}$.`,
        },
        {
          id: 'chem-12-3-pp2',
          number: '12.3.2',
          title: String.raw`High-Altitude Boiling Point of Water on Mount Everest`,
          difficulty: 'Standard',
          promptTex: String.raw`At the summit of Mount Everest ($8849\;\mathrm{m}$), atmospheric pressure is $P_2 = 0.333\;\mathrm{atm}$. Given water's normal boiling point $T_1 = 373.15\;\mathrm{K}$ at $P_1 = 1.000\;\mathrm{atm}$ and $\Delta_{\mathrm{vap}} H^\circ = 40.66\;\mathrm{kJ\cdot mol^{-1}}$, calculate the boiling point of water (in $^\circ\mathrm{C}$) at the summit.`,
          hintTex: String.raw`Substitute $P_2/P_1 = 0.333$ and $\Delta_{\mathrm{vap}} H^\circ = 40\,660\;\mathrm{J\cdot mol^{-1}}$ into Clausius-Clapeyron.`,
          solutionTex: String.raw`$$\ln(0.333) = -1.0996 = -\dfrac{40\,660}{8.3145}\left(\dfrac{1}{T_2} - \dfrac{1}{373.15}\right)$$
$$\dfrac{1}{T_2} = 0.0026799 + \dfrac{(1.0996)(8.3145)}{40\,660} = 0.0026799 + 0.0002249 = 0.0029048\;\mathrm{K^{-1}}$$
$$T_2 = 344.3\;\mathrm{K} = 71.1^\circ\mathrm{C}$$
Water boils at just $71^\circ\mathrm{C}$ on Everest, too cool to hard-boil an egg or brew tea properly without a pressure cooker.`,
        },
        {
          id: 'chem-12-3-pp3',
          number: '12.3.3',
          title: String.raw`Separable ODE Derivation of Clausius-Clapeyron from Clapeyron`,
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the exact Clapeyron equation $\dfrac{dP}{dT} = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T(V_{m,\mathrm{gas}} - V_{m,\mathrm{liq}})}$, state clearly the three approximations required to obtain the integrated two-point Clausius-Clapeyron equation, separate variables, and perform the definite integration from $(T_1, P_1)$ to $(T_2, P_2)$.`,
          hintTex: String.raw`Drop $V_{m,\mathrm{liq}} \ll V_{m,\mathrm{gas}}$, apply the ideal gas law $V_{m,\mathrm{gas}} = \dfrac{RT}{P}$, and treat $\Delta_{\mathrm{vap}} H^\circ$ as temperature-independent.`,
          solutionTex: String.raw`The three approximations are: (1) $V_{m,\mathrm{liq}} \ll V_{m,\mathrm{gas}}$ so $\Delta V_m \approx V_{m,\mathrm{gas}}$; (2) the vapor behaves ideally, $V_{m,\mathrm{gas}} = \dfrac{RT}{P}$; and (3) $\Delta_{\mathrm{vap}} H^\circ$ is constant over $[T_1, T_2]$. Substituting (1) and (2):
$$\dfrac{dP}{dT} = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T\left(\dfrac{RT}{P}\right)} = \dfrac{\Delta_{\mathrm{vap}} H^\circ\,P}{R T^2}$$
Separating variables and integrating from $(T_1, P_1)$ to $(T_2, P_2)$ using (3):
$$\int_{P_1}^{P_2} \dfrac{dP}{P} = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\int_{T_1}^{T_2} \dfrac{dT}{T^2} \implies \ln\!\left(\dfrac{P_2}{P_1}\right) = \dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left[-\dfrac{1}{T}\right]_{T_1}^{T_2} = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Clapeyron Equation & Gibbs Phase Rule',
          formulaTex: String.raw`\dfrac{dP}{dT} = \dfrac{\Delta H_m}{T\,\Delta V_m}, \qquad F = C - P_{\mathrm{ph}} + 2`,
          conditionNote: String.raw`Exact along every two-phase boundary; $\Delta V_{\mathrm{fus}} < 0$ for $\ce{H2O}$.`,
        },
        {
          name: 'Clausius-Clapeyron & Trouton Rule',
          formulaTex: String.raw`\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right), \qquad \dfrac{\Delta_{\mathrm{vap}} H^\circ}{T_b} \approx 88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}`,
          conditionNote: String.raw`Use Kelvin $T$ and matching units ($\mathrm{J\cdot mol^{-1}}$ with $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Substituting $\Delta_{\mathrm{vap}} H^\circ$ in $\mathrm{kJ\cdot mol^{-1}}$ while using $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, creating a $1000\times$ arithmetic error.`,
        String.raw`Plugging Celsius temperatures into $\dfrac{1}{T_2} - \dfrac{1}{T_1}$ or thinking vapor pressure changes when the liquid container is expanded at constant $T$ (with liquid still remaining).`,
      ],
    },
    {
      id: 'chem-12-4',
      chapterNumber: 12,
      sectionCode: '12.4',
      title: 'Crystalline Architecture: Bravais Lattices, Cubic Unit Cells, Close Packing, and Metallic Density',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-12-1'],
      learningObjectives: [
        String.raw`Distinguish crystalline long-range order from amorphous solids and count exact unit-cell atom occupancy $Z = N_{\mathrm{int}} + \dfrac{1}{2}N_{\mathrm{face}} + \dfrac{1}{4}N_{\mathrm{edge}} + \dfrac{1}{8}N_{\mathrm{corner}}$.`,
        String.raw`Derive edge-radius contact relations and packing efficiencies for **SC** ($Z = 1$, $a = 2r$, $52.36\%$), **BCC** ($Z = 2$, $a = \dfrac{4r}{\sqrt{3}}$, $68.02\%$), and **FCC/ccp** ($Z = 4$, $a = 2\sqrt{2}\,r$, $74.05\%$).`,
        String.raw`Contrast **hcp ($ABAB\dots$)** and **ccp/FCC ($ABCABC\dots$)** close packing and derive the exact count ($N$ octahedral, $2N$ tetrahedral) and radius limits ($0.414\,R$ and $0.225\,R$) of interstitial voids.`,
        String.raw`Apply $\rho = \dfrac{Z M}{N_A a^3}$ to compute atomic radii, crystal densities, Avogadro's constant, and allotropic phase-transition volume changes (such as $\alpha$-Fe $\to$ $\gamma$-Fe).`,
      ],
      overviewTex: String.raw`Unlike amorphous glasses (which possess only short-range liquid-like disorder and soften over a broad temperature range), **crystalline solids** repeat an identical microscopic building block (**unit cell**) periodically in three dimensions, giving sharp melting points and flat cleavage faces. Simple hard-sphere packing geometry connects atomic radius $r$ and unit-cell edge $a$ directly to macroscopic density $\rho$, coordination number $\mathrm{CN}$, interstitial alloy solubility, and solid-state phase transitions.`,
      lectureBlocks: [
        {
          id: 'chem-12-4-b1',
          heading: '1. Bravais Lattices, Unit-Cell Occupancy, and Cubic Packing Geometry',
          bodyTex: String.raw`Translational symmetry in 3D space classifies all crystals into **$7$ crystal systems** (cubic, tetragonal, orthorhombic, hexagonal, trigonal/rhombohedral, monoclinic, triclinic) and exactly **$14$ Bravais lattices**. Within any cubic unit cell of edge length $a$ and volume $V_{\mathrm{cell}} = a^3$, atoms lying on shared boundaries contribute fractions to the cell:
- Interior atom: $1$; face-centered atom (shared by $2$ cells): $\dfrac{1}{2}$; edge-centered atom (shared by $4$ cells): $\dfrac{1}{4}$; corner atom (shared by $8$ cells): $\dfrac{1}{8}$.
$$Z = N_{\mathrm{int}} + \dfrac{1}{2}N_{\mathrm{face}} + \dfrac{1}{4}N_{\mathrm{edge}} + \dfrac{1}{8}N_{\mathrm{corner}}, \qquad \rho = \dfrac{Z M}{N_A a^3}$$

Equating touching hard-sphere diameters along the nearest-neighbor contact line (cube edge for SC, body diagonal $\sqrt{3}\,a$ for BCC, face diagonal $\sqrt{2}\,a$ for FCC) yields the geometry and structural summary for the three cubic lattices:

\chemdiagram{cubic-unit-cells-diagram}

$$\begin{array}{lccccc}
\hline
\textbf{Cubic Lattice} & Z & \mathrm{CN} & \textbf{Contact Line} & \textbf{Edge-Radius Relation} & \textbf{Packing Efficiency } \eta \\
\hline
\text{Simple Cubic (SC)} & 1 & 6 & \text{Edge} & a = 2r & \dfrac{\pi}{6} = 52.36\% \\
\text{Body-Centered (BCC)} & 2 & 8 & \text{Body diagonal} & a = \dfrac{4r}{\sqrt{3}} & \dfrac{\sqrt{3}\,\pi}{8} = 68.02\% \\
\text{Face-Centered (FCC / ccp)} & 4 & 12 & \text{Face diagonal} & a = 2\sqrt{2}\,r & \dfrac{\pi}{3\sqrt{2}} = 74.05\% \\
\hline
\end{array}$$

Notice why almost no elemental metal adopts the simple cubic lattice (only $\alpha$-polonium): SC wastes nearly half of space ($47.6\%$ void) with only $6$ nearest neighbors, whereas BCC ($\ce{Fe, Na, K, Cr, W}$) and FCC ($\ce{Cu, Ag, Au, Al, Ni, Pb}$) achieve far stronger metallic cohesion via higher coordination numbers ($\mathrm{CN} = 8$ and $12$).`,
        },
        {
          id: 'chem-12-4-b2',
          heading: '2. Close-Packed Layers (hcp vs. ccp) and Interstitial Voids',
          bodyTex: String.raw`Packing identical spheres of radius $R$ as tightly as geometrically possible in a 2D plane produces a hexagonal layer ($A$, each sphere touching $6$ neighbors in-plane). Placing a second identical layer ($B$) into half of the triangular hollows of layer $A$ leaves two distinct choices for the third layer:
- **Hexagonal Close Packing (hcp, $ABAB\dots$):** Layer $3$ sits directly over layer $A$ (examples: $\ce{Mg, Zn, Ti, Cd, Be}$). The ideal hexagonal axial ratio is $\dfrac{c}{a} = \sqrt{\dfrac{8}{3}} = 1.633$.
- **Cubic Close Packing (ccp, $ABCABC\dots$):** Layer $3$ ($C$) sits over the remaining hollows of layer $A$, generating a lattice **geometrically identical to FCC** (with close-packed layers perpendicular to the cube's $[111]$ body diagonals).

Both hcp and ccp achieve the exact **Kepler maximum packing density** ($\eta = \dfrac{\pi}{3\sqrt{2}} = 74.05\%$) and $\mathrm{CN} = 12$ ($6$ neighbors in-plane + $3$ above + $3$ below). Even at maximum packing, $25.95\%$ of space remains as two types of **interstitial holes** (per $N$ close-packed host spheres):
1. **$N$ Octahedral ($O_h$) holes ($\mathrm{CN} = 6$):** Bounded by $3$ spheres in layer $A$ and $3$ oppositely oriented spheres in layer $B$. In an FCC cell ($Z = 4$), the $4$ octahedral holes sit at the **$1$ body center** ($1$) and **$12$ edge midpoints** ($12 \times \dfrac{1}{4} = 3$). Because an edge spans $a = 2(R + r_O) = 2\sqrt{2}\,R$, the maximum undistorted guest radius is:
$$\dfrac{r_O}{R} = \sqrt{2} - 1 = 0.4142$$
2. **$2N$ Tetrahedral ($T_d$) holes ($\mathrm{CN} = 4$):** Bounded by $3$ spheres in one layer capped by $1$ sphere in the adjacent layer. In an FCC cell ($Z = 4$), all **$8$ octant centers** hold tetrahedral holes ($8 \times 1 = 8 = 2Z$). Along an octant's body diagonal of length $\dfrac{\sqrt{3}}{2}a = 2(R + r_T)$, substituting $a = 2\sqrt{2}\,R$ gives:
$$\dfrac{r_T}{R} = \sqrt{\dfrac{3}{2}} - 1 = 0.2247$$

This void geometry directly explains **interstitial alloys** such as steel: small carbon atoms ($r_{\ce{C}} \approx 77\;\mathrm{pm}$) dissolve readily into the spacious octahedral holes of FCC austenite ($\gamma$-$\ce{Fe}$, $r_O = 53\;\mathrm{pm}$, up to $2.1\;\mathrm{wt}\%$ $\ce{C}$), whereas they fit far more poorly into the cramped distorted voids of BCC ferrite ($\alpha$-$\ce{Fe}$, max $0.02\;\mathrm{wt}\%$ $\ce{C}$).`,
        },
        {
          id: 'chem-12-4-b3',
          heading: '3. Crystal Density, Allotropic Volume Transitions, and Hume-Rothery Alloys',
          bodyTex: String.raw`The crystal density relation $\rho = \dfrac{Z M}{N_A a^3}$ serves three primary experimental roles:
1. **Determining atomic radius $r$** from macroscopic density $\rho$ and lattice type ($Z$).
2. **Identifying an unknown crystal lattice ($Z$)** when both $\rho$ and X-ray cell edge $a$ are measured independently ($Z = \dfrac{\rho N_A a^3}{M}$ must round to $1$, $2$, or $4$).
3. **Precision determination of Avogadro's constant $N_A$** (the modern silicon-28 sphere project measured $a$ of ultra-pure single-crystal $\ce{^{28}Si}$ by X-ray interferometry and $\rho$ by optical diameter to pin down $N_A$ to $9$ significant figures).

When a metal undergoes a solid-state **allotropic transition** (e.g., $\alpha$-Fe BCC $\to$ $\gamma$-Fe FCC at $912^\circ\mathrm{C}$), the atomic packing efficiency jumps from $68.02\%$ to $74.05\%$, causing a sudden **volume contraction** that metallurgists exploit during heat-treating and quenching of steel. Meanwhile, forming **substitutional solid-solution alloys** (such as brass $\ce{Cu/Zn}$ or sterling silver $\ce{Ag/Cu}$) obeys the **Hume-Rothery rules**: atomic radii within $15\%$, identical crystal structure, similar electronegativity, and similar valence.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-4-ex1',
          number: '12.4.1',
          title: String.raw`Copper FCC Unit-Cell Edge, Metallic Radius, and Packing Verification`,
          promptTex: String.raw`Copper ($M = 63.546\;\mathrm{g\cdot mol^{-1}}$) crystallizes in a face-centered cubic (FCC) lattice with experimental density $\rho = 8.96\;\mathrm{g\cdot cm^{-3}}$ at $20^\circ\mathrm{C}$. Calculate: (a) the unit-cell edge length $a$ in $\mathrm{pm}$; (b) the metallic radius $r_{\ce{Cu}}$ in $\mathrm{pm}$; and (c) the maximum undistorted radius $r_O$ of an interstitial impurity fitting into copper's octahedral holes.`,
          stepsNote: String.raw`For FCC, $Z = 4$ and $a = 2\sqrt{2}\,r$. Remember $1\;\mathrm{cm} = 10^{10}\;\mathrm{pm}$ ($1\;\mathrm{cm^3} = 10^{30}\;\mathrm{pm^3}$).`,
          solutionTex: String.raw`**(a) Unit-Cell Edge Length $a$:**
$$a^3 = \dfrac{Z M}{N_A \rho} = \dfrac{4(63.546\;\mathrm{g\cdot mol^{-1}})}{(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(8.96\;\mathrm{g\cdot cm^{-3}})} = 4.711 \times 10^{-23}\;\mathrm{cm^3}$$
Taking the cube root:
$$a = (4.711 \times 10^{-23}\;\mathrm{cm^3})^{1/3} = 3.612 \times 10^{-8}\;\mathrm{cm} = 361.2\;\mathrm{pm}$$

**(b) Metallic Radius $r_{\ce{Cu}}$:**
$$r_{\ce{Cu}} = \dfrac{a}{2\sqrt{2}} = \dfrac{361.2\;\mathrm{pm}}{2.8284} = 127.7\;\mathrm{pm}$$

**(c) Octahedral Interstitial Void Radius:**
$$r_O = (\sqrt{2} - 1)\,r_{\ce{Cu}} = (0.4142)(127.7\;\mathrm{pm}) = 52.9\;\mathrm{pm}$$
Small hydrogen atoms ($r_{\ce{H}} \approx 37\;\mathrm{pm}$) fit easily inside copper's octahedral voids without distorting the lattice.`,
        },
        {
          id: 'chem-12-4-ex2',
          number: '12.4.2',
          title: String.raw`Identifying an Unknown Cubic Lattice from X-Ray Cell Edge and Density`,
          promptTex: String.raw`Metallic vanadium ($M = 50.942\;\mathrm{g\cdot mol^{-1}}$) has density $\rho = 6.11\;\mathrm{g\cdot cm^{-3}}$ and a cubic unit-cell edge $a = 302.4\;\mathrm{pm}$ measured by X-ray diffraction. (a) Determine the number of atoms per unit cell $Z$ and identify whether vanadium is SC, BCC, or FCC. (b) Compute the metallic radius $r_{\ce{V}}$ in $\mathrm{pm}$.`,
          stepsNote: String.raw`Invert $\rho = \dfrac{Z M}{N_A a^3}$ directly for $Z$, converting $a = 3.024 \times 10^{-8}\;\mathrm{cm}$.`,
          solutionTex: String.raw`**(a) Unit-Cell Occupancy $Z$:**
$$a^3 = (3.024 \times 10^{-8}\;\mathrm{cm})^3 = 2.765 \times 10^{-23}\;\mathrm{cm^3}$$
$$Z = \dfrac{\rho N_A a^3}{M} = \dfrac{(6.11\;\mathrm{g\cdot cm^{-3}})(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(2.765 \times 10^{-23}\;\mathrm{cm^3})}{50.942\;\mathrm{g\cdot mol^{-1}}} = \dfrac{101.74}{50.942} = 1.997 \approx 2$$
Since $Z = 2$, vanadium crystallizes in the **Body-Centered Cubic (BCC)** lattice.

**(b) Metallic Radius $r_{\ce{V}}$ (BCC body-diagonal contact $4r = \sqrt{3}\,a$):**
$$r_{\ce{V}} = \dfrac{\sqrt{3}\,a}{4} = \dfrac{(1.7321)(302.4\;\mathrm{pm})}{4} = 130.9\;\mathrm{pm}$$`,
        },
        {
          id: 'chem-12-4-ex3',
          number: '12.4.3',
          title: String.raw`Allotropic Volume Contraction in the $\alpha$-Fe (BCC) to $\gamma$-Fe (FCC) Transition`,
          promptTex: String.raw`At $912^\circ\mathrm{C}$, iron transforms reversibly from BCC ($\alpha$-Fe) to FCC ($\gamma$-Fe). (a) Assuming constant hard-sphere radius $r$, calculate the exact percentage change in molar volume $\dfrac{\Delta V}{V_{\mathrm{BCC}}}$ upon converting from BCC to FCC. (b) In reality, raising coordination number from $8$ to $12$ expands iron's metallic radius by $+2.4\%$ (from $126.0\;\mathrm{pm}$ to $129.0\;\mathrm{pm}$). Recompute the true observed percentage volume change.`,
          stepsNote: String.raw`Express volume per atom as $v = \dfrac{V_{\mathrm{sphere}}}{\eta}$ so that $\dfrac{v_{\mathrm{FCC}}}{v_{\mathrm{BCC}}} = \dfrac{\eta_{\mathrm{BCC}}}{\eta_{\mathrm{FCC}}}\left(\dfrac{r_{\mathrm{FCC}}}{r_{\mathrm{BCC}}}\right)^3$.`,
          solutionTex: String.raw`**(a) Hard-Sphere Prediction (Constant $r$):**
Since packing efficiency is $\eta = \dfrac{V_{\mathrm{atom}}}{v_{\mathrm{atom}}}$, the volume per atom scales inversely with $\eta$:
$$\dfrac{v_{\mathrm{FCC}}}{v_{\mathrm{BCC}}} = \dfrac{\eta_{\mathrm{BCC}}}{\eta_{\mathrm{FCC}}} = \dfrac{0.68017}{0.74048} = 0.91855$$
$$\dfrac{\Delta V}{V_{\mathrm{BCC}}} = (0.91855 - 1) \times 100\% = -8.15\%$$

**(b) Accounting for $+2.4\%$ Metallic Radius Expansion ($r_{\mathrm{FCC}} / r_{\mathrm{BCC}} = 1.0238$):**
$$\dfrac{v_{\mathrm{FCC}}}{v_{\mathrm{BCC}}} = \dfrac{\eta_{\mathrm{BCC}}}{\eta_{\mathrm{FCC}}}\left(\dfrac{r_{\mathrm{FCC}}}{r_{\mathrm{BCC}}}\right)^3 = (0.91855)(1.0238)^3 = (0.91855)(1.0731) = 0.9857$$
$$\dfrac{\Delta V}{V_{\mathrm{BCC}}} = (0.9857 - 1) \times 100\% = -1.4\%$$
This matches the measured $\approx -1.0\%$ contraction of iron at $912^\circ\mathrm{C}$ closely, illustrating why steel shrinks slightly as it heats into the austenitic phase.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-4-pp1',
          number: '12.4.1',
          title: String.raw`Density of Gold (FCC) from Metallic Radius`,
          difficulty: 'Foundational',
          promptTex: String.raw`Gold ($M = 196.97\;\mathrm{g\cdot mol^{-1}}$) crystallizes in an FCC lattice with metallic radius $r_{\ce{Au}} = 144.2\;\mathrm{pm}$. Calculate its unit-cell edge $a$ and theoretical density $\rho$ in $\mathrm{g\cdot cm^{-3}}$.`,
          hintTex: String.raw`Use $a = 2\sqrt{2}\,r$ and $Z = 4$ in $\rho = \dfrac{Z M}{N_A a^3}$.`,
          solutionTex: String.raw`$$a = 2\sqrt{2}(144.2\;\mathrm{pm}) = 407.9\;\mathrm{pm} = 4.079 \times 10^{-8}\;\mathrm{cm}$$
$$a^3 = (4.079 \times 10^{-8}\;\mathrm{cm})^3 = 6.787 \times 10^{-23}\;\mathrm{cm^3}$$
$$\rho = \dfrac{4(196.97\;\mathrm{g\cdot mol^{-1}})}{(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(6.787 \times 10^{-23}\;\mathrm{cm^3})} = \dfrac{787.88}{40.87} = 19.28\;\mathrm{g\cdot cm^{-3}}$$
(Matches experimental density of pure gold, $19.30\;\mathrm{g\cdot cm^{-3}}$, within $0.1\%$.)`,
        },
        {
          id: 'chem-12-4-pp2',
          number: '12.4.2',
          title: String.raw`Tetrahedral vs. Octahedral Interstitial Void Sizes in $\gamma$-Iron`,
          difficulty: 'Standard',
          promptTex: String.raw`In FCC austenite ($\gamma$-Fe, $r_{\ce{Fe}} = 129.0\;\mathrm{pm}$), calculate the exact radius (in $\mathrm{pm}$) of: (a) an octahedral hole; and (b) a tetrahedral hole. Compare both to the covalent radius of carbon ($r_{\ce{C}} \approx 77\;\mathrm{pm}$) and explain which site carbon occupies in steel.`,
          hintTex: String.raw`Use $r_O = (\sqrt{2} - 1)R$ and $r_T = \left(\sqrt{\dfrac{3}{2}} - 1\right)R$.`,
          solutionTex: String.raw`**(a) Octahedral hole:** $r_O = (0.4142)(129.0\;\mathrm{pm}) = 53.4\;\mathrm{pm}$.
**(b) Tetrahedral hole:** $r_T = (0.2247)(129.0\;\mathrm{pm}) = 29.0\;\mathrm{pm}$.
Even though carbon ($77\;\mathrm{pm}$) slightly pushes the surrounding iron atoms apart, the octahedral site ($53.4\;\mathrm{pm}$) is nearly twice as wide as the tetrahedral site ($29.0\;\mathrm{pm}$), so dissolved carbon resides almost exclusively in **octahedral interstitial sites** of $\gamma$-Fe.`,
        },
        {
          id: 'chem-12-4-pp3',
          number: '12.4.3',
          title: String.raw`Exact Geometric Derivation of BCC and FCC Packing Efficiencies and Hole Ratios`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Using Pythagorean geometry on a cube of side $a$, prove that the packing efficiency of BCC is $\eta_{\mathrm{BCC}} = \dfrac{\sqrt{3}\,\pi}{8}$ and that of FCC is $\eta_{\mathrm{FCC}} = \dfrac{\pi}{3\sqrt{2}}$. (b) Inside an FCC unit cell of host spheres of radius $R$, place a tetrahedral guest sphere of radius $r_T$ at the center of one octant sub-cube of side $\dfrac{a}{2}$ and prove that $\dfrac{r_T}{R} = \sqrt{\dfrac{3}{2}} - 1$.`,
          hintTex: String.raw`For (b), the body diagonal of an octant sub-cube of side $\dfrac{a}{2}$ connects a host corner sphere through the tetrahedral center to an opposite face-centered sphere, so half the octant body diagonal equals $R + r_T$.`,
          solutionTex: String.raw`**(a) Packing Efficiencies:**
- **BCC ($Z = 2$):** Body diagonal is $\sqrt{3}\,a = 4r \implies a = \dfrac{4r}{\sqrt{3}}$ and $a^3 = \dfrac{64 r^3}{3\sqrt{3}}$.
$$\eta_{\mathrm{BCC}} = \dfrac{2 \cdot \dfrac{4}{3}\pi r^3}{\dfrac{64 r^3}{3\sqrt{3}}} = \dfrac{8\pi}{3} \cdot \dfrac{3\sqrt{3}}{64} = \dfrac{\sqrt{3}\,\pi}{8} \approx 0.6802\;(68.02\%)$$
- **FCC ($Z = 4$):** Face diagonal is $\sqrt{2}\,a = 4r \implies a = 2\sqrt{2}\,r$ and $a^3 = 16\sqrt{2}\,r^3$.
$$\eta_{\mathrm{FCC}} = \dfrac{4 \cdot \dfrac{4}{3}\pi r^3}{16\sqrt{2}\,r^3} = \dfrac{16\pi}{3} \cdot \dfrac{1}{16\sqrt{2}} = \dfrac{\pi}{3\sqrt{2}} \approx 0.7405\;(74.05\%)$$

**(b) Tetrahedral Hole Ratio:**
An octant sub-cube of side $\dfrac{a}{2}$ has body diagonal $D_{\mathrm{oct}} = \sqrt{3}\left(\dfrac{a}{2}\right)$. The tetrahedral center sits at the midpoint of $D_{\mathrm{oct}}$, at distance $\dfrac{D_{\mathrm{oct}}}{2} = \dfrac{\sqrt{3}\,a}{4}$ from each of its $4$ surrounding host spheres:
$$R + r_T = \dfrac{\sqrt{3}\,a}{4} = \dfrac{\sqrt{3}(2\sqrt{2}\,R)}{4} = \dfrac{\sqrt{6}}{2}\,R = \sqrt{\dfrac{3}{2}}\,R \implies \dfrac{r_T}{R} = \sqrt{\dfrac{3}{2}} - 1 \approx 0.2247$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Unit-Cell Occupancy & Crystal Density',
          formulaTex: String.raw`Z = N_{\mathrm{int}} + \dfrac{1}{2}N_{\mathrm{face}} + \dfrac{1}{4}N_{\mathrm{edge}} + \dfrac{1}{8}N_{\mathrm{corner}}, \qquad \rho = \dfrac{Z M}{N_A a^3}`,
          conditionNote: String.raw`SC: $Z=1$, $a=2r$; BCC: $Z=2$, $a=\dfrac{4r}{\sqrt{3}}$; FCC: $Z=4$, $a=2\sqrt{2}\,r$.`,
        },
        {
          name: 'Close-Packed Interstitial Hole Limits',
          formulaTex: String.raw`\dfrac{r_O}{R} = \sqrt{2} - 1 = 0.4142\;\;(N\text{ holes}), \qquad \dfrac{r_T}{R} = \sqrt{\dfrac{3}{2}} - 1 = 0.2247\;\;(2N\text{ holes})`,
          conditionNote: String.raw`Applies to both hcp ($ABAB$) and ccp/FCC ($ABCABC$) close-packed lattices.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the face-diagonal relation ($a = 2\sqrt{2}\,r$) to a BCC crystal instead of the body-diagonal relation ($a = \dfrac{4r}{\sqrt{3}}$).`,
        String.raw`Forgetting unit conversion cubed: $1\;\mathrm{cm} = 10^{10}\;\mathrm{pm}$ means $1\;\mathrm{cm^3} = 10^{30}\;\mathrm{pm^3}$ (not $10^{10}$).`,
      ],
    },
    {
      id: 'chem-12-5',
      chapterNumber: 12,
      sectionCode: '12.5',
      title: 'Ionic Crystal Structures, Radius-Ratio Rules, Classes of Solids, and Point Defects',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-1', 'chem-12-4'],
      learningObjectives: [
        String.raw`Contrast the bonding forces, structural motifs, thermal/electrical conductivities, and melting points across the four classes of crystalline solids: **molecular**, **metallic**, **ionic**, and **covalent network**.`,
        String.raw`Construct archetypal ionic crystal structures ($\ce{NaCl}$, $\ce{CsCl}$, zinc blende $\ce{ZnS}$, fluorite $\ce{CaF2}$, antifluorite $\ce{Na2O}$, and perovskite $\ce{CaTiO3}$) by filling octahedral or tetrahedral holes in close-packed anion lattices and compute unit-cell stoichiometry and density.`,
        String.raw`Apply **Pauling's radius-ratio rules** ($\dfrac{r_+}{r_-}$ thresholds at $0.225$, $0.414$, and $0.732$) to predict cation coordination numbers while recognizing limitations from covalent character and polarization.`,
        String.raw`Quantify equilibrium **Schottky** and **Frenkel** intrinsic point-defect concentrations using Boltzmann statistics and connect vacancies and $F$-centers to ionic conductivity and crystal coloration.`,
      ],
      overviewTex: String.raw`Macroscopic solid properties span more than $20$ orders of magnitude in electrical conductivity and over $3500\;\mathrm{K}$ in melting point because crystals are held together by fundamentally different chemical interactions. Here we classify the four great families of crystalline solids, build the canonical ionic crystal lattices directly from the octahedral and tetrahedral interstitial holes of Section $12.4$, derive Pauling's geometric radius-ratio stability limits, and explain why real crystals above $0\;\mathrm{K}$ always contain thermodynamically required point defects.`,
      lectureBlocks: [
        {
          id: 'chem-12-5-b1',
          heading: '1. The Four Classes of Crystalline Solids',
          bodyTex: String.raw`Every crystalline solid belongs to one of four bonding archetypes whose lattice cohesion dictates mechanical hardness, melting point, solubility, and charge transport:

$$\begin{array}{lllll}
\hline
\textbf{Solid Class} & \textbf{Lattice Units} & \textbf{Cohesive Force} & \textbf{Typical } T_m & \textbf{Key Physical Properties \& Examples} \\
\hline
\text{Molecular} & \text{Neutral molecules} & \text{IMFs } (1\text{ to }40\;\mathrm{kJ\cdot mol^{-1}}) & \text{Low } (< 600\;\mathrm{K}) & \text{Soft, electrical insulators; } \ce{I2}, \text{ dry ice } \ce{CO2}, \text{ ice } \ce{H2O}, \text{ sucrose} \\
\text{Metallic} & \text{Cations + } e^- \text{ sea} & \text{Metallic bonds } (70\text{ to }850) & \text{Wide } (234\text{ to }3695\;\mathrm{K}) & \text{Malleable, ductile, lustrous, high } \sigma_e, \kappa; \;\ce{Cu, Fe, W, Hg} \\
\text{Ionic} & \text{Cations \& anions} & \text{Coulomb lattice } (600\text{ to }4000) & \text{High } (800\text{ to }3100\;\mathrm{K}) & \text{Hard, brittle, insulator (s), conductor (l/aq); } \ce{NaCl, MgO, CaF2} \\
\text{Covalent network} & \text{Atoms} & \text{3D/2D covalent } (150\text{ to }700) & \text{Very high } (> 1800\;\mathrm{K}) & \text{Extreme hardness, insoluble; diamond, } \ce{SiO2}, \ce{SiC}, \text{ graphite} \\
\hline
\end{array}$$

Notice the mechanical contrast between **metallic** and **ionic** solids: sliding one atomic plane in a metal leaves cations immersed in the same delocalized electron sea (yielding malleability and ductility), whereas sliding an ionic plane by half a lattice repeat aligns like charges ($+\text{ against }+$ and $-\text{ against }-$), triggering immediate electrostatic repulsion and brittle cleavage along smooth crystal facets. Meanwhile, **amorphous solids** (such as soda-lime glass and glassy polymers) lack long-range translational periodicity and therefore soften gradually over a **glass transition temperature $T_g$** rather than melting sharply at a fixed $T_m$.`,
        },
        {
          id: 'chem-12-5-b2',
          heading: '2. Archetypal Ionic Lattices from Close-Packed Hole Filling',
          bodyTex: String.raw`Because anions are generally larger than cations, many ionic crystals can be constructed systematically as a close-packed (ccp/FCC or hcp) framework of anions with smaller cations inserted into a specific fraction of the **$O_h$** or **$T_d$** interstitial holes (recall: per $N$ close-packed spheres there are $N$ octahedral holes and $2N$ tetrahedral holes):

$$\begin{array}{llllll}
\hline
\textbf{Structure Type} & \textbf{Anion Host} & \textbf{Cation Sites Filled} & \textbf{CN } (+:-) & \textbf{Cell } Z & \textbf{Examples} \\
\hline
\text{Rock-salt } (\ce{NaCl}) & \text{ccp (FCC)} & 100\%\text{ of } O_h & 6:6 & 4 & \ce{NaCl, KBr, MgO, AgCl} \\
\text{Cesium chloride } (\ce{CsCl}) & \text{Simple cubic} & 100\%\text{ of cubic centers} & 8:8 & 1 & \ce{CsCl, CsBr, CsI, TlCl} \\
\text{Zinc blende } (\ce{ZnS}) & \text{ccp (FCC)} & 50\%\text{ of } T_d\text{ (alternating)} & 4:4 & 4 & \ce{ZnS, CuCl, GaAs, SiC} \\
\text{Fluorite } (\ce{CaF2}) & \text{ccp } (\ce{Ca^{2+}}) & 100\%\text{ of } T_d\text{ by } \ce{F^-} & 8:4 & 4 & \ce{CaF2, BaCl2, UO2, CeO2} \\
\text{Antifluorite } (\ce{Na2O}) & \text{ccp } (\ce{O^{2-}}) & 100\%\text{ of } T_d\text{ by } \ce{Na^+} & 4:8 & 4 & \ce{Li2O, Na2O, K2S} \\
\hline
\end{array}$$

Two structural subtleties merit special care:
1. **$\ce{CsCl}$ is *not* Body-Centered Cubic (BCC):** Although its unit cell has one ion at the corners and one ion at the body center, the corner ion ($\ce{Cl-}$) and center ion ($\ce{Cs+}$) are chemically *different*. Translation by $\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}\right)$ does not map an ion onto an identical ion; hence $\ce{CsCl}$ is a **primitive (simple) cubic lattice** with a two-ion basis ($\ce{Cl-}$ at $(0,0,0)$ and $\ce{Cs+}$ at $\left(\dfrac{1}{2},\dfrac{1}{2},\dfrac{1}{2}\right)$) and $Z = 1$ formula unit per cell.
2. **Ternary Perovskites ($\ce{ABO3}$, e.g. $\ce{CaTiO3}$, $\ce{BaTiO3}$):** Large $A$ cations occupy the $8$ cube corners ($8 \times \dfrac{1}{8} = 1$, $\mathrm{CN} = 12$), small high-charge $B$ cations occupy the body center ($1$, $\mathrm{CN} = 6$), and $\ce{O^{2-}}$ anions occupy the $6$ face centers ($6 \times \dfrac{1}{2} = 3$). Perovskite oxides and halide perovskites ($\ce{CH3NH3PbI3}$) underpin modern ferroelectrics, high-$T_c$ cuprate superconductors, and next-generation solar cells.`,
        },
        {
          id: 'chem-12-5-b3',
          heading: '3. Pauling Radius-Ratio Rules and Intrinsic Point Defects',
          bodyTex: String.raw`In the hard-sphere ionic model, a crystal maximizes electrostatic stabilization (Madelung energy) by achieving the **highest possible coordination number** around each cation without allowing neighboring anions to collide and push the cation out of contact. Setting the limiting anion-anion contact geometry yields **Pauling's radius-ratio rules**:

$$\begin{array}{llll}
\hline
\textbf{Radius Ratio } \dfrac{r_+}{r_-} & \textbf{Cation Geometry} & \textbf{Max CN} & \textbf{Predicted Archetype} \\
\hline
< 0.155 & \text{Linear} & 2 & \text{Isolated molecular / linear} \\
0.155 \le \dfrac{r_+}{r_-} < 0.225 & \text{Trigonal planar} & 3 & \text{Planar } \ce{BO3}\text{ layers} \\
0.225 \le \dfrac{r_+}{r_-} < 0.414 & \text{Tetrahedral } (T_d) & 4 & \text{Zinc blende / wurtzite } (\ce{ZnS}) \\
0.414 \le \dfrac{r_+}{r_-} < 0.732 & \text{Octahedral } (O_h) & 6 & \text{Rock-salt } (\ce{NaCl}) \\
\dfrac{r_+}{r_-} \ge 0.732 & \text{Cubic} & 8 & \text{Cesium chloride } (\ce{CsCl}) \\
\hline
\end{array}$$

The exact threshold values come straight from Euclidean geometry: $\sqrt{\dfrac{3}{2}} - 1 = 0.2247$ (tetrahedral hole), $\sqrt{2} - 1 = 0.4142$ (octahedral hole), and $\sqrt{3} - 1 = 0.7321$ (cubic center). Because real ions are polarizable rather than rigid billiard balls and bonding often carries partial covalent character, radius-ratio rules succeed in roughly $65\%$ of $MX$ salts (for instance, $\ce{LiI}$ has $\dfrac{r_+}{r_-} = 0.345$ yet adopts $6$-coordinate rock-salt rather than $4$-coordinate zinc blende).

**Thermodynamic Point Defects in Real Crystals:**
A defect-free crystal exists only at $T = 0\;\mathrm{K}$. At any finite temperature $T > 0$, introducing a small concentration of defects raises enthalpy ($\Delta H > 0$) but produces a large increase in **configurational entropy** ($\Delta S_{\mathrm{config}} = k_B \ln W > 0$), lowering the total Gibbs energy $\Delta G = \Delta H - T\Delta S_{\mathrm{config}}$. In stoichiometric ionic crystals, electrical neutrality requires defects to form in charge-balanced pairs:
- **Schottky Defect (Vacancy Pair):** One cation vacancy paired with one anion vacancy (common in high-coordination halides of comparable ion size such as $\ce{NaCl}$ and $\ce{KCl}$). Removing ions to the surface **decreases crystal density**. Minimizing $\Delta G$ over $N$ cation and $N$ anion sites yields:
$$\dfrac{n_S}{N} \approx \exp\!\left(-\dfrac{\Delta H_S}{2 k_B T}\right)$$
- **Frenkel Defect (Vacancy-Interstitial Pair):** A smaller cation migrates from its lattice site into a nearby interstitial hole (common in $\ce{AgCl}$, $\ce{AgBr}$, and $\ce{ZnS}$, where $r_+ \ll r_-$ and $\mathrm{CN}$ is lower). Crystal density remains **unchanged**, and mobile interstitial $\ce{Ag^+}$ ions drive both solid-state ionic conduction and photographic silver-halide chemistry.
- **Non-Stoichiometric $F$-Centers (Color Centers):** Heating $\ce{NaCl}$ in sodium vapor traps an unpaired electron inside an anion ($\ce{Cl-}$) vacancy; quantum particle-in-a-box transitions of this trapped electron absorb visible light, turning colorless $\ce{NaCl}$ golden-yellow and $\ce{KCl}$ violet.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-5-ex1',
          number: '12.5.1',
          title: String.raw`Rock-Salt ($\ce{NaCl}$) Theoretical Density and Perovskite ($\ce{CaTiO3}$) Stoichiometry`,
          promptTex: String.raw`(a) Sodium chloride ($M = 58.443\;\mathrm{g\cdot mol^{-1}}$) crystallizes in the rock-salt lattice with unit-cell edge $a = 564.0\;\mathrm{pm}$. Verify that $Z = 4$ formula units occupy each cell and calculate its theoretical density $\rho$ in $\mathrm{g\cdot cm^{-3}}$. (b) In cubic perovskite, $\ce{Ca^{2+}}$ ions sit at all $8$ corners, $\ce{Ti^{4+}}$ sits at the body center, and $\ce{O^{2-}}$ ions sit at all $6$ face centers. Determine the empirical formula, verify electrical neutrality, and state the coordination numbers of $\ce{Ti^{4+}}$ and $\ce{Ca^{2+}}$.`,
          stepsNote: String.raw`Apply corner ($\dfrac{1}{8}$), edge ($\dfrac{1}{4}$), face ($\dfrac{1}{2}$), and interior ($1$) sharing fractions independently to each ion species.`,
          solutionTex: String.raw`**(a) Rock-Salt $\ce{NaCl}$ Occupancy and Density:**
- $\ce{Cl-}$ forms an FCC lattice ($8$ corners + $6$ faces):
$$N(\ce{Cl-}) = 8\left(\dfrac{1}{8}\right) + 6\left(\dfrac{1}{2}\right) = 1 + 3 = 4$$
- $\ce{Na+}$ occupies all octahedral holes ($12$ edge midpoints + $1$ body center):
$$N(\ce{Na+}) = 12\left(\dfrac{1}{4}\right) + 1(1) = 3 + 1 = 4$$
Thus $Z = 4$ formula units of $\ce{NaCl}$ per unit cell. With $a = 564.0\;\mathrm{pm} = 5.640 \times 10^{-8}\;\mathrm{cm}$:
$$a^3 = (5.640 \times 10^{-8}\;\mathrm{cm})^3 = 1.7941 \times 10^{-22}\;\mathrm{cm^3}$$
$$\rho = \dfrac{Z M}{N_A a^3} = \dfrac{4(58.443\;\mathrm{g\cdot mol^{-1}})}{(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(1.7941 \times 10^{-22}\;\mathrm{cm^3})} = \dfrac{233.77}{108.04} = 2.164\;\mathrm{g\cdot cm^{-3}}$$
(Matches the measured density of halite, $2.165\;\mathrm{g\cdot cm^{-3}}$, to within $0.05\%$.)

**(b) Perovskite Stoichiometry and Coordination:**
$$N(\ce{Ca^{2+}}) = 8\left(\dfrac{1}{8}\right) = 1, \qquad N(\ce{Ti^{4+}}) = 1(1) = 1, \qquad N(\ce{O^{2-}}) = 6\left(\dfrac{1}{2}\right) = 3$$
- **Empirical formula:** $\ce{CaTiO3}$.
- **Charge balance:** $(+2) + (+4) + 3(-2) = 0$ (electrically neutral).
- **Coordination numbers:** The body-centered $\ce{Ti^{4+}}$ is bonded octahedrally to the $6$ face-centered $\ce{O^{2-}}$ ions at distance $\dfrac{a}{2}$ ($\mathrm{CN}(\ce{Ti^{4+}}) = 6$). Each corner $\ce{Ca^{2+}}$ is equidistant from $12$ surrounding face-centered $\ce{O^{2-}}$ ions at distance $\dfrac{a}{\sqrt{2}}$ ($\mathrm{CN}(\ce{Ca^{2+}}) = 12$).`,
        },
        {
          id: 'chem-12-5-ex2',
          number: '12.5.2',
          title: String.raw`Predicting Ionic Structures via Pauling Radius Ratios and Testing Their Limits`,
          promptTex: String.raw`Using Shannon $6$-coordinate ionic radii ($r(\ce{Cs+}) = 167\;\mathrm{pm}$, $r(\ce{Na+}) = 102\;\mathrm{pm}$, $r(\ce{Zn^{2+}}) = 74\;\mathrm{pm}$, $r(\ce{Li+}) = 76\;\mathrm{pm}$, $r(\ce{Cl-}) = 181\;\mathrm{pm}$, $r(\ce{S^{2-}}) = 184\;\mathrm{pm}$, and $r(\ce{I-}) = 220\;\mathrm{pm}$), compute $\dfrac{r_+}{r_-}$ and predict the crystal structure of: (a) $\ce{CsCl}$; (b) $\ce{NaCl}$; (c) $\ce{ZnS}$; and (d) $\ce{LiI}$. Identify which salt violates the hard-sphere prediction and explain why.`,
          stepsNote: String.raw`Compare each ratio against the exact boundaries $0.225$, $0.414$, and $0.732$.`,
          solutionTex: String.raw`**(a) $\ce{CsCl}$:**
$$\dfrac{r(\ce{Cs+})}{r(\ce{Cl-})} = \dfrac{167\;\mathrm{pm}}{181\;\mathrm{pm}} = 0.923 \ge 0.732 \implies \mathrm{CN} = 8\text{ (cubic }\ce{CsCl}\text{ structure; matches experiment)}$$

**(b) $\ce{NaCl}$:**
$$\dfrac{r(\ce{Na+})}{r(\ce{Cl-})} = \dfrac{102\;\mathrm{pm}}{181\;\mathrm{pm}} = 0.564 \in [0.414, 0.732) \implies \mathrm{CN} = 6\text{ (octahedral rock-salt; matches experiment)}$$

**(c) $\ce{ZnS}$:**
$$\dfrac{r(\ce{Zn^{2+}})}{r(\ce{S^{2-}})} = \dfrac{74\;\mathrm{pm}}{184\;\mathrm{pm}} = 0.402 \in [0.225, 0.414) \implies \mathrm{CN} = 4\text{ (tetrahedral zinc blende/wurtzite; matches experiment)}$$

**(d) $\ce{LiI}$:**
$$\dfrac{r(\ce{Li+})}{r(\ce{I-})} = \dfrac{76\;\mathrm{pm}}{220\;\mathrm{pm}} = 0.345 \in [0.225, 0.414) \implies \text{Rule predicts }\mathrm{CN} = 4\text{ (zinc blende)}$$
**Experimental discrepancy:** $\ce{LiI}$ actually adopts the **$6$-coordinate rock-salt ($\ce{NaCl}$) structure**. Because $\ce{I-}$ has a large, soft, highly polarizable electron cloud, $\ce{I-}$ ions deform easily rather than acting as rigid hard spheres, allowing the crystal to gain the larger Madelung constant of rock-salt ($A = 1.748$) over zinc blende ($A = 1.638$).`,
        },
        {
          id: 'chem-12-5-ex3',
          number: '12.5.3',
          title: String.raw`Temperature Dependence of Schottky Vacancy Concentration in $\ce{NaCl}$`,
          promptTex: String.raw`The enthalpy of formation for a Schottky vacancy pair in crystalline $\ce{NaCl}$ is $\Delta H_S = 2.30\;\mathrm{eV}$ ($221.9\;\mathrm{kJ\cdot mol^{-1}}$). Using Boltzmann's constant $k_B = 8.6173 \times 10^{-5}\;\mathrm{eV\cdot K^{-1}}$, calculate the equilibrium fraction of vacant ion pairs $\dfrac{n_S}{N}$ at: (a) room temperature $T = 300\;\mathrm{K}$; and (b) $T = 1000\;\mathrm{K}$ (just below the melting point $1074\;\mathrm{K}$).`,
          stepsNote: String.raw`Because every Schottky defect creates two vacancies (one $\ce{Na+}$ and one $\ce{Cl-}$), the statistical factor of $2$ appears in the exponent: $\dfrac{n_S}{N} = \exp\!\left(-\dfrac{\Delta H_S}{2 k_B T}\right)$.`,
          solutionTex: String.raw`**(a) At $T = 300\;\mathrm{K}$:**
$$\dfrac{\Delta H_S}{2 k_B T} = \dfrac{2.30\;\mathrm{eV}}{2(8.6173 \times 10^{-5}\;\mathrm{eV\cdot K^{-1}})(300\;\mathrm{K})} = \dfrac{2.30}{0.051704} = 44.48$$
$$\dfrac{n_S}{N} = e^{-44.48} = 4.8 \times 10^{-20}$$
In $1\;\mathrm{mol}$ ($6.02 \times 10^{23}$ ion pairs) of pure $\ce{NaCl}$ at room temperature, only about $2.9 \times 10^4$ intrinsic Schottky pairs exist.

**(b) At $T = 1000\;\mathrm{K}$:**
$$\dfrac{\Delta H_S}{2 k_B T} = \dfrac{2.30\;\mathrm{eV}}{2(8.6173 \times 10^{-5}\;\mathrm{eV\cdot K^{-1}})(1000\;\mathrm{K})} = \dfrac{2.30}{0.17235} = 13.345$$
$$\dfrac{n_S}{N} = e^{-13.345} = 1.60 \times 10^{-6}$$
Raising the temperature from $300\;\mathrm{K}$ to $1000\;\mathrm{K}$ amplifies the vacancy concentration by a factor of **more than $3 \times 10^{13}$**, causing solid-state ionic conductivity (ion hopping into adjacent vacancies) to increase steeply near the melting point.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-5-pp1',
          number: '12.5.1',
          title: String.raw`Classifying Unknown Crystalline Solids from Experimental Diagnostics`,
          difficulty: 'Foundational',
          promptTex: String.raw`Four unknown crystalline solids $A$, $B$, $C$, and $D$ display the following properties:
- **Solid $A$:** $T_m = 2852^\circ\mathrm{C}$, hard and brittle, electrical insulator as a solid, good conductor when molten.
- **Solid $B$:** $T_m = 114^\circ\mathrm{C}$, soft, sublimes readily, insulator in both solid and liquid states, soluble in $\ce{CCl4}$.
- **Solid $C$:** $T_m = 2730^\circ\mathrm{C}$, ultra-hard abrasive, insoluble in all common solvents, poor electrical conductor as solid or melt.
- **Solid $D$:** $T_m = 1085^\circ\mathrm{C}$, malleable, lustrous, high electrical and thermal conductivity in both solid and molten states.

Classify $A$, $B$, $C$, and $D$ as molecular, metallic, ionic, or covalent network, and suggest a specific chemical identity for each.`,
          hintTex: String.raw`Compare solid-state vs. molten electrical conductivity and melting point magnitude against the four bonding archetypes.`,
          solutionTex: String.raw`- **Solid $A$:** **Ionic solid** (e.g., $\ce{MgO}$, $T_m = 2852^\circ\mathrm{C}$). Ions are locked in place in the solid (insulator) but become mobile charge carriers upon melting.
- **Solid $B$:** **Molecular solid** (e.g., $\ce{I2}$, $T_m = 113.7^\circ\mathrm{C}$). Weak dispersion forces yield low $T_m$, softness, volatility, and solubility in nonpolar solvents.
- **Solid $C$:** **Covalent network solid** (e.g., $\ce{SiC}$, carborundum, $T_m \approx 2730^\circ\mathrm{C}$). Continuous 3D covalent bonds produce extreme hardness, insolubility, and lack of mobile ions or delocalized electrons.
- **Solid $D$:** **Metallic solid** (e.g., $\ce{Cu}$, $T_m = 1085^\circ\mathrm{C}$). Delocalized valence electrons confer luster, malleability, and high conductivity in both solid and liquid phases.`,
        },
        {
          id: 'chem-12-5-pp2',
          number: '12.5.2',
          title: String.raw`Fluorite ($\ce{CaF2}$) Unit-Cell Occupancy and Theoretical Density`,
          difficulty: 'Standard',
          promptTex: String.raw`Calcium fluoride ($\ce{CaF2}$, $M = 78.074\;\mathrm{g\cdot mol^{-1}}$) crystallizes in the fluorite structure: $\ce{Ca^{2+}}$ ions form an FCC lattice and $\ce{F-}$ ions occupy $100\%$ of the tetrahedral holes. (a) Confirm the number of $\ce{Ca^{2+}}$ and $\ce{F-}$ ions per unit cell and determine $Z$. (b) Given the cubic cell edge $a = 546.3\;\mathrm{pm}$, calculate the theoretical density $\rho$ of fluorite in $\mathrm{g\cdot cm^{-3}}$.`,
          hintTex: String.raw`An FCC array has $4$ host ions and $8$ tetrahedral holes inside the unit cell.`,
          solutionTex: String.raw`**(a) Occupancy:**
- $\ce{Ca^{2+}}$ (FCC: $8$ corners + $6$ faces): $8\left(\dfrac{1}{8}\right) + 6\left(\dfrac{1}{2}\right) = 4$.
- $\ce{F-}$ ($100\%$ of $8$ interior tetrahedral sites): $8(1) = 8$.
The ratio is $\ce{Ca4F8}$, giving **$Z = 4$ formula units of $\ce{CaF2}$** per cell.

**(b) Theoretical Density:**
$$a = 546.3\;\mathrm{pm} = 5.463 \times 10^{-8}\;\mathrm{cm} \implies a^3 = 1.6304 \times 10^{-22}\;\mathrm{cm^3}$$
$$\rho = \dfrac{4(78.074\;\mathrm{g\cdot mol^{-1}})}{(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(1.6304 \times 10^{-22}\;\mathrm{cm^3})} = \dfrac{312.30}{98.19} = 3.181\;\mathrm{g\cdot cm^{-3}}$$
(Matches the experimental density of mineral fluorite, $3.18\;\mathrm{g\cdot cm^{-3}}$.)`,
        },
        {
          id: 'chem-12-5-pp3',
          number: '12.5.3',
          title: String.raw`Exact Geometric Derivation of the $\mathrm{CN} = 8$ ($\ce{CsCl}$) Radius-Ratio Threshold`,
          difficulty: 'Derivation',
          promptTex: String.raw`Consider a cubic unit cell of the $\ce{CsCl}$ type in which $8$ spherical anions of radius $r_-$ sit at the corners of a cube of edge $a$ and a spherical cation of radius $r_+$ sits at the body center. At the lower stability limit of $8$-fold coordination, the corner anions just touch one another along each cube edge while simultaneously contacting the central cation along the body diagonal. Prove geometrically that $\dfrac{r_+}{r_-} = \sqrt{3} - 1 \approx 0.7321$.`,
          hintTex: String.raw`Express the cube edge $a$ in terms of $r_-$, then write the body diagonal $\sqrt{3}\,a$ in terms of $r_+$ and $r_-$.`,
          solutionTex: String.raw`1. **Anion-anion contact along the cube edge:**
$$a = 2 r_-$$
2. **Cation-anion contact along the cube body diagonal:** The body diagonal of length $\sqrt{3}\,a$ traverses one corner anion radius ($r_-$), the full diameter of the body-centered cation ($2 r_+$), and one opposite corner anion radius ($r_-$):
$$\sqrt{3}\,a = r_- + 2 r_+ + r_- = 2(r_+ + r_-)$$
3. **Eliminate $a$:** Substituting $a = 2 r_-$ gives:
$$2\sqrt{3}\,r_- = 2(r_+ + r_-) \implies \sqrt{3}\,r_- = r_+ + r_-$$
Dividing both sides by $r_-$ yields the exact minimum radius ratio for cubic $8$-coordination:
$$\dfrac{r_+}{r_-} = \sqrt{3} - 1 \approx 0.7321$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Pauling Radius-Ratio Boundaries',
          formulaTex: String.raw`\dfrac{r_+}{r_-}:\;\; 0.225\;(T_d,\;\mathrm{CN}=4), \qquad 0.414\;(O_h,\;\mathrm{CN}=6), \qquad 0.732\;(\text{cubic},\;\mathrm{CN}=8)`,
          conditionNote: String.raw`Hard-sphere electrostatic approximation; deviations occur when anions are highly polarizable or bonding is partially covalent.`,
        },
        {
          name: 'Equilibrium Schottky Defect Fraction',
          formulaTex: String.raw`\dfrac{n_S}{N} \approx \exp\!\left(-\dfrac{\Delta H_S}{2 k_B T}\right)`,
          conditionNote: String.raw`Factor of $2$ arises from the configurational entropy of creating equal numbers of cation and anion vacancies in $MX$ salts.`,
        },
      ],
      commonMistakes: [
        String.raw`Misclassifying $\ce{CsCl}$ as a body-centered cubic (BCC) lattice with $Z = 2$; because corner and center ions are chemically distinct, $\ce{CsCl}$ is a simple cubic lattice with a two-ion basis and $Z = 1$ formula unit per cell.`,
        String.raw`Omitting the factor of $2$ in the Schottky defect exponent $\exp\!\left(-\dfrac{\Delta H_S}{2 k_B T}\right)$, which overestimates the exponent by $2\times$ and underestimates the vacancy fraction by orders of magnitude.`,
      ],
    },
    {
      id: 'chem-12-6',
      chapterNumber: 12,
      sectionCode: '12.6',
      title: 'X-Ray Crystallography: Miller Indices, Bragg’s Law, and Systematic Absences in Powder Diffraction',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-1', 'chem-12-4'],
      mathConnections: [
        {
          sectionId: '3-3',
          sectionCode: '3.3',
          label: 'Determinants, Vector Spaces, and Inner Products',
          context: 'Relate crystal lattice vectors, Miller plane normals, and interplanar spacing d_hkl through 3D Euclidean inner products.',
        },
      ],
      learningObjectives: [
        String.raw`Assign **Miller indices $(hkl)$** to any crystallographic plane from its fractional unit-cell intercepts and compute cubic and orthorhombic interplanar spacings $d_{hkl}$.`,
        String.raw`Derive and apply **Bragg's law** ($n\lambda = 2 d_{hkl} \sin\theta$) to link X-ray diffraction angles $2\theta$ to unit-cell dimensions $a$ and atomic radii.`,
        String.raw`Evaluate the **geometric structure factor** $F_{hkl} = \sum_j f_j e^{2\pi i(h x_j + k y_j + l z_j)}$ to derive exact **systematic absence (selection) rules** for SC, BCC, and FCC lattices.`,
        String.raw`Index an experimental cubic **powder X-ray diffraction (PXRD)** pattern from $\sin^2\theta$ ratios to identify the Bravais lattice, calculate $a$, and determine theoretical crystal density.`,
      ],
      overviewTex: String.raw`How do chemists measure interatomic distances of $100\text{ to }400\;\mathrm{pm}$ and map three-dimensional crystal structures down to sub-picometer precision? Because X-rays possess wavelengths ($\lambda \approx 50\text{ to }200\;\mathrm{pm}$, e.g. $\mathrm{Cu}\;K_\alpha = 154.18\;\mathrm{pm}$) comparable to atomic spacings, a periodic crystal acts as a natural 3D diffraction grating. In this capstone section we formalize **Miller indices $(hkl)$**, derive **Bragg's diffraction condition**, and prove how destructive interference inside centered unit cells generates **systematic absences** that allow us to fingerprint SC, BCC, and FCC lattices directly from powder diffraction angles.`,
      lectureBlocks: [
        {
          id: 'chem-12-6-b1',
          heading: '1. Crystallographic Planes, Miller Indices (hkl), and Interplanar Spacing',
          bodyTex: String.raw`A crystalline lattice can be sliced into infinitely many families of parallel, equally spaced atomic planes. To label any family uniquely, we assign three integer **Miller indices $(hkl)$** via a three-step algorithm:
1. **Locate intercepts** of the plane closest to (but not passing through) the origin along the crystallographic axes $\mathbf{a}, \mathbf{b}, \mathbf{c}$ in fractional units $(u, v, w)$. A plane parallel to an axis has intercept $\infty$.
2. **Take reciprocals:** $\left(\dfrac{1}{u}, \dfrac{1}{v}, \dfrac{1}{w}\right)$, where $\dfrac{1}{\infty} = 0$.
3. **Clear fractions** by multiplying by the smallest positive integer common denominator to obtain the integer triplet $(hkl)$. Negative indices are written with an overbar, e.g. $\bar{2} \equiv -2$.

Geometrically, $h$, $k$, and $l$ count how many times the family of parallel planes slices the unit cell along the $a$, $b$, and $c$ edges respectively. In an **orthorhombic** unit cell ($\alpha = \beta = \gamma = 90^\circ$), the perpendicular distance $d_{hkl}$ between adjacent parallel $(hkl)$ planes is:
$$\dfrac{1}{d_{hkl}^2} = \dfrac{h^2}{a^2} + \dfrac{k^2}{b^2} + \dfrac{l^2}{c^2}$$
For a **cubic** crystal ($a = b = c$), this simplifies to the fundamental metric formula:
$$d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}$$
Higher-index planes slice the unit cell more finely and therefore have smaller interplanar spacings $d_{hkl}$: for example, $d_{100} = a > d_{110} = \dfrac{a}{\sqrt{2}} > d_{111} = \dfrac{a}{\sqrt{3}} > d_{200} = \dfrac{a}{2}$.

\chemdiagram{miller-planes-diagram}`,
        },
        {
          id: 'chem-12-6-b2',
          heading: '2. Bragg’s Law and the Cubic Powder Diffraction Equation',
          bodyTex: String.raw`When a monochromatic X-ray beam of wavelength $\lambda$ strikes a family of parallel $(hkl)$ atomic planes at glancing angle $\theta$ (measured from the plane surface, so the total scattering deflection angle recorded by a diffractometer is $2\theta$), rays scattered from adjacent planes separated by $d_{hkl}$ travel paths differing by $\Delta s = 2 d_{hkl} \sin\theta$. Constructive interference occurs if and only if this path difference is an integer multiple $n$ of the wavelength, yielding **Bragg's Law** (W. H. and W. L. Bragg, $1913$):
$$n\lambda = 2 d_{hkl} \sin\theta \qquad (n = 1, 2, 3, \dots)$$

In modern crystallography, higher diffraction orders ($n > 1$) from plane $(hkl)$ are absorbed into the plane indices themselves as first-order ($n = 1$) reflections from the parallel finer-spaced plane $(nh, nk, nl)$ (since $d_{nh,nk,nl} = \dfrac{d_{hkl}}{n}$). Thus we work uniformly with $\lambda = 2 d_{hkl} \sin\theta$. Notice also the **diffraction cutoff**: since $\sin\theta \le 1$, diffraction is observable only when $\lambda \le 2 d_{hkl}$ (which is why visible light, $\lambda \approx 500\;\mathrm{nm} \gg 2d$, cannot diffract from atomic crystals).

Squaring Bragg's law and substituting the cubic spacing $d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}$ yields the master **cubic powder X-ray diffraction (PXRD) equation**:
$$\sin^2\theta_{hkl} = \left(\dfrac{\lambda^2}{4 a^2}\right)(h^2 + k^2 + l^2) = C \cdot N_{hkl}, \qquad C \equiv \dfrac{\lambda^2}{4 a^2}, \quad N_{hkl} \equiv h^2 + k^2 + l^2$$
Because $C = \dfrac{\lambda^2}{4a^2}$ is constant across every peak in a given diffraction pattern, the ratio of $\sin^2\theta$ values for any two peaks equals the exact ratio of their integer sums $N_{hkl} = h^2 + k^2 + l^2$.`,
        },
        {
          id: 'chem-12-6-b3',
          heading: '3. Geometric Structure Factor and Systematic Absences',
          bodyTex: String.raw`Not every integer $N = h^2 + k^2 + l^2$ produces an observed diffraction peak. In a centered unit cell (BCC or FCC), X-rays scattered from body-centered or face-centered atoms can be **exactly $180^\circ$ ($\pi\;\mathrm{rad}$) out of phase** with rays scattered from corner atoms, causing complete **destructive interference** (called a **systematic absence**). The total scattered wave amplitude from a unit cell with atoms at fractional coordinates $(x_j, y_j, z_j)$ and atomic scattering factors $f_j$ is the **geometric structure factor**:
$$F_{hkl} = \sum_{j=1}^{Z} f_j \exp\!\big[2\pi i(h x_j + k y_j + l z_j)\big]$$
Since $e^{i\pi m} = (-1)^m$ for any integer $m$, evaluating $F_{hkl}$ for identical atoms ($f_j = f$) in the three cubic Bravais lattices yields exact selection rules:

$$\begin{array}{lllll}
\hline
\textbf{Cubic Lattice} & \textbf{Selection Rule (Allowed)} & \textbf{Allowed } N = h^2+k^2+l^2 & \textbf{First 4 Peaks } (hkl) & \textbf{Diagnostic } \dfrac{\sin^2\theta_2}{\sin^2\theta_1} \\
\hline
\text{SC } (P) & \text{All } (hkl) & 1, 2, 3, 4, 5, 6, 8, 9, \dots & (100),(110),(111),(200) & \dfrac{2}{1} = 2.000 \\
\text{BCC } (I) & h + k + l = \text{even} & 2, 4, 6, 8, 10, 12, 14, \dots & (110),(200),(211),(220) & \dfrac{4}{2} = 2.000 \\
\text{FCC } (F) & h, k, l\text{ all even or all odd} & 3, 4, 8, 11, 12, 16, 19, \dots & (111),(200),(220),(311) & \dfrac{4}{3} = 1.333 \\
\hline
\end{array}$$

Notice two powerful analytical fingerprints:
1. **FCC is recognized immediately** from its first two lines because $\dfrac{\sin^2\theta_2}{\sin^2\theta_1} = \dfrac{4}{3} = 1.333$ (followed by $8/3$ and $11/3$).
2. **SC vs. BCC** share the ratio sequence $1:2:3:4:5:6$ for the first six peaks, but **diverge at the seventh peak**. Because no sum of three integer squares can equal $7$ ($N = 7$ is mathematically impossible), SC jumps from $6$ to $8$ (a gap at $7$), whereas BCC has an **allowed seventh peak at $N = 14 = 3^2 + 2^2 + 1^2$** ($(321)$), giving ratio $14/2 = 7$. Alternatively, comparing the inferred $a$ against the macroscopic density $\rho = \dfrac{Z M}{N_A a^3}$ immediately distinguishes $Z = 1$ (SC) from $Z = 2$ (BCC).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-12-6-ex1',
          number: '12.6.1',
          title: String.raw`Predicting Copper FCC Powder Diffraction Angles for (111) and (200)`,
          promptTex: String.raw`Copper crystallizes in an FCC lattice with cell edge $a = 361.5\;\mathrm{pm}$. Using $\mathrm{Cu}\;K_\alpha$ radiation ($\lambda = 154.18\;\mathrm{pm}$), calculate the first-order ($n = 1$) diffraction angles $2\theta$ for the two lowest-angle allowed reflections, $(111)$ and $(200)$, and verify their diagnostic $\sin^2\theta$ ratio.`,
          stepsNote: String.raw`Compute $d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}$, apply $\sin\theta = \dfrac{\lambda}{2 d_{hkl}}$, and double $\theta$ to report the diffractometer angle $2\theta$.`,
          solutionTex: String.raw`**1. $(111)$ Reflection ($N = 1^2 + 1^2 + 1^2 = 3$, all odd $\implies$ allowed in FCC):**
$$d_{111} = \dfrac{361.5\;\mathrm{pm}}{\sqrt{3}} = 208.71\;\mathrm{pm}$$
$$\sin\theta_{111} = \dfrac{\lambda}{2 d_{111}} = \dfrac{154.18\;\mathrm{pm}}{2(208.71\;\mathrm{pm})} = 0.36936 \implies \theta_{111} = 21.68^\circ \implies 2\theta_{111} = 43.35^\circ$$
$$\sin^2\theta_{111} = (0.36936)^2 = 0.13643$$

**2. $(200)$ Reflection ($N = 2^2 + 0^2 + 0^2 = 4$, all even $\implies$ allowed in FCC):**
$$d_{200} = \dfrac{361.5\;\mathrm{pm}}{\sqrt{4}} = 180.75\;\mathrm{pm}$$
$$\sin\theta_{200} = \dfrac{154.18\;\mathrm{pm}}{2(180.75\;\mathrm{pm})} = 0.42650 \implies \theta_{200} = 25.25^\circ \implies 2\theta_{200} = 50.49^\circ$$
$$\sin^2\theta_{200} = (0.42650)^2 = 0.18190$$

**3. Diagnostic FCC Ratio:**
$$\dfrac{\sin^2\theta_{200}}{\sin^2\theta_{111}} = \dfrac{0.18190}{0.13643} = 1.333 = \dfrac{4}{3}$$
(Note that $(100)$ and $(110)$ have mixed parity and are completely absent from copper's diffraction pattern.)`,
        },
        {
          id: 'chem-12-6-ex2',
          number: '12.6.2',
          title: String.raw`Indexing a Complete Cubic Powder XRD Pattern to Identify an Unknown Metal`,
          promptTex: String.raw`A powder X-ray diffraction scan of pure metallic aluminum ($M = 26.982\;\mathrm{g\cdot mol^{-1}}$) using $\mathrm{Cu}\;K_\alpha$ X-rays ($\lambda = 154.18\;\mathrm{pm}$) records its first four peaks at $2\theta = 38.50^\circ,\; 44.75^\circ,\; 65.15^\circ,\text{ and } 78.29^\circ$. (a) Index each peak with its $(hkl)$ indices and identify the cubic Bravais lattice. (b) Determine the unit-cell edge $a$ in $\mathrm{pm}$ and the theoretical density $\rho$ of aluminum.`,
          stepsNote: String.raw`Divide $2\theta$ by $2$ to get $\theta$, compute $\sin^2\theta$ for every peak, normalize by $\sin^2\theta_1$, and scale to an allowed integer sequence.`,
          solutionTex: String.raw`**(a) Computing $\sin^2\theta$ and Indexing:**

$$\begin{array}{cccccc}
\hline
2\theta & \theta & \sin^2\theta & \dfrac{\sin^2\theta}{\sin^2\theta_1} & \times 3\;(N) & (hkl) \\
\hline
38.50^\circ & 19.25^\circ & 0.10869 & 1.000 & 3 & (111) \\
44.75^\circ & 22.38^\circ & 0.14493 & 1.333 & 4 & (200) \\
65.15^\circ & 32.58^\circ & 0.28985 & 2.667 & 8 & (220) \\
78.29^\circ & 39.15^\circ & 0.39855 & 3.667 & 11 & (311) \\
\hline
\end{array}$$

Because $\dfrac{\sin^2\theta_2}{\sin^2\theta_1} = 1.333 = \dfrac{4}{3}$ and multiplying by $3$ gives the exact unmixed-parity sequence $N = 3, 4, 8, 11$, aluminum crystallizes in the **Face-Centered Cubic (FCC)** lattice ($Z = 4$).

**(b) Cell Edge $a$ and Theoretical Density $\rho$:**
From $C = \dfrac{\sin^2\theta_{hkl}}{N_{hkl}} = \dfrac{0.10869}{3} = 0.036231$:
$$a = \dfrac{\lambda}{2\sqrt{C}} = \dfrac{154.18\;\mathrm{pm}}{2\sqrt{0.036231}} = \dfrac{154.18\;\mathrm{pm}}{0.38069} = 405.0\;\mathrm{pm} = 4.050 \times 10^{-8}\;\mathrm{cm}$$
$$a^3 = (4.050 \times 10^{-8}\;\mathrm{cm})^3 = 6.643 \times 10^{-23}\;\mathrm{cm^3}$$
$$\rho = \dfrac{4(26.982\;\mathrm{g\cdot mol^{-1}})}{(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})(6.643 \times 10^{-23}\;\mathrm{cm^3})} = 2.698\;\mathrm{g\cdot cm^{-3}}$$
(Matches the textbook density of pure aluminum, $2.70\;\mathrm{g\cdot cm^{-3}}$, to $0.07\%$.)`,
        },
        {
          id: 'chem-12-6-ex3',
          number: '12.6.3',
          title: String.raw`Assigning Miller Indices from Fractional Intercepts and Comparing $d_{hkl}$`,
          promptTex: String.raw`In a cubic crystal with cell edge $a = 420.0\;\mathrm{pm}$, find the Miller indices $(hkl)$ and exact interplanar spacing $d_{hkl}$ for two crystallographic planes: (a) Plane $A$, which intersects the $a$-axis at $\dfrac{1}{2}$, the $b$-axis at $1$, and runs parallel to the $c$-axis; and (b) Plane $B$, which intersects the axes at $\left(1, -\dfrac{1}{2}, \dfrac{1}{3}\right)$.`,
          stepsNote: String.raw`Take reciprocals of the fractional intercepts, clear denominators, denote negatives with an overbar, and evaluate $d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}$.`,
          solutionTex: String.raw`**(a) Plane $A$:**
- Fractional intercepts: $\left(\dfrac{1}{2}, 1, \infty\right)$.
- Reciprocals: $\left(2, 1, 0\right)$ (already integers).
- **Miller indices:** $(210)$.
- **Interplanar spacing:**
$$d_{210} = \dfrac{420.0\;\mathrm{pm}}{\sqrt{2^2 + 1^2 + 0^2}} = \dfrac{420.0\;\mathrm{pm}}{\sqrt{5}} = 187.8\;\mathrm{pm}$$

**(b) Plane $B$:**
- Fractional intercepts: $\left(1, -\dfrac{1}{2}, \dfrac{1}{3}\right)$.
- Reciprocals: $(1, -2, 3)$.
- **Miller indices:** $(1\bar{2}3)$.
- **Interplanar spacing:**
$$d_{1\bar{2}3} = \dfrac{420.0\;\mathrm{pm}}{\sqrt{1^2 + (-2)^2 + 3^2}} = \dfrac{420.0\;\mathrm{pm}}{\sqrt{14}} = 112.2\;\mathrm{pm}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-12-6-pp1',
          number: '12.6.1',
          title: String.raw`Miller Indices and Minimum-Wavelength Bragg Cutoff`,
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Determine the Miller indices $(hkl)$ of a plane whose fractional unit-cell intercepts are $\left(\dfrac{2}{3}, \dfrac{1}{2}, \infty\right)$. (b) A rock-salt $\ce{NaCl}$ crystal ($a = 564.0\;\mathrm{pm}$) is illuminated by X-rays from a $\mathrm{Mo}\;K_\alpha$ source ($\lambda = 71.07\;\mathrm{pm}$). Calculate the first-order Bragg angle $\theta$ for the $(200)$ plane and find the maximum diffraction order $n_{\max}$ theoretically observable from $(200)$ planes with this radiation.`,
          hintTex: String.raw`Clear fractional reciprocals by multiplying by the least common multiple. For $n_{\max}$, enforce $\sin\theta = \dfrac{n\lambda}{2 d_{200}} \le 1$.`,
          solutionTex: String.raw`**(a) Miller Indices:**
- Intercepts: $\left(\dfrac{2}{3}, \dfrac{1}{2}, \infty\right) \xrightarrow{\text{reciprocals}} \left(\dfrac{3}{2}, 2, 0\right) \xrightarrow{\times 2} (340)$.

**(b) Bragg Angle and Maximum Order for $\ce{NaCl}$ $(200)$:**
$$d_{200} = \dfrac{564.0\;\mathrm{pm}}{\sqrt{2^2 + 0^2 + 0^2}} = 282.0\;\mathrm{pm}$$
$$\sin\theta = \dfrac{71.07\;\mathrm{pm}}{2(282.0\;\mathrm{pm})} = 0.12601 \implies \theta = 7.24^\circ \quad (2\theta = 14.48^\circ)$$
Maximum order requires $n \le \dfrac{2 d_{200}}{\lambda} = \dfrac{564.0}{71.07} = 7.94 \implies n_{\max} = 7$.`,
        },
        {
          id: 'chem-12-6-pp2',
          number: '12.6.2',
          title: String.raw`Distinguishing SC vs. BCC in Tungsten Powder Diffraction`,
          difficulty: 'Standard',
          promptTex: String.raw`Metallic tungsten ($M = 183.84\;\mathrm{g\cdot mol^{-1}}$, experimental density $\rho = 19.25\;\mathrm{g\cdot cm^{-3}}$) is analyzed with $\mathrm{Cu}\;K_\alpha$ X-rays ($\lambda = 154.18\;\mathrm{pm}$), yielding its first four diffraction peaks at $2\theta = 40.30^\circ,\; 58.31^\circ,\; 73.26^\circ,\text{ and } 87.09^\circ$. (a) Compute $\sin^2\theta$ and show why the ratios $1:2:3:4$ are consistent with *either* SC or BCC. (b) Use the experimental density to prove unambiguously whether tungsten is SC ($Z = 1$) or BCC ($Z = 2$), and report its exact cell edge $a$ and Miller indices.`,
          hintTex: String.raw`Compute the candidate $a$ and theoretical density $\rho$ for both $N = 1,2,3,4$ (SC, $Z=1$) and $N = 2,4,6,8$ (BCC, $Z=2$).`,
          solutionTex: String.raw`**(a) $\sin^2\theta$ Ratios:**
- $2\theta_1 = 40.30^\circ \implies \theta_1 = 20.15^\circ \implies \sin^2\theta_1 = 0.11865$
- $2\theta_2 = 58.31^\circ \implies \theta_2 = 29.155^\circ \implies \sin^2\theta_2 = 0.23731$ (ratio $2.000$)
- $2\theta_3 = 73.26^\circ \implies \theta_3 = 36.63^\circ \implies \sin^2\theta_3 = 0.35596$ (ratio $3.000$)
- $2\theta_4 = 87.09^\circ \implies \theta_4 = 43.545^\circ \implies \sin^2\theta_4 = 0.47461$ (ratio $4.000$)

The ratio sequence $1:2:3:4$ matches both SC ($N = 1, 2, 3, 4$) and BCC ($N = 2, 4, 6, 8$).

**(b) Resolving SC vs. BCC via Density:**
- **Test BCC ($N = 2, 4, 6, 8$, $Z = 2$):**
$$C_{\mathrm{BCC}} = \dfrac{0.11865}{2} = 0.059326 \implies a = \dfrac{154.18}{2\sqrt{0.059326}} = 316.5\;\mathrm{pm}$$
$$\rho_{\mathrm{BCC}} = \dfrac{2(183.84)}{(6.02214 \times 10^{23})(3.165 \times 10^{-8})^3} = 19.26\;\mathrm{g\cdot cm^{-3}}\quad (\text{experimental value: } 19.25\;\mathrm{g\cdot cm^{-3}})$$
- **Test SC ($N = 1, 2, 3, 4$, $Z = 1$):** $a_{\mathrm{SC}} = 223.8\;\mathrm{pm}$ yields $\rho_{\mathrm{SC}} = 27.23\;\mathrm{g\cdot cm^{-3}}$ (ruled out).

Therefore tungsten is **BCC** with $a = 316.5\;\mathrm{pm}$, and the four peaks index as **$(110)$, $(200)$, $(211)$, and $(220)$**.`,
        },
        {
          id: 'chem-12-6-pp3',
          number: '12.6.3',
          title: String.raw`Structure-Factor Derivation of BCC and FCC Systematic Absences`,
          difficulty: 'Derivation',
          promptTex: String.raw`Using the geometric structure factor $F_{hkl} = \sum_j f \exp\!\big[2\pi i(h x_j + k y_j + l z_j)\big]$ for a monatomic cubic crystal: (a) Evaluate $F_{hkl}$ for a **BCC** unit cell with basis $(0,0,0)$ and $\left(\dfrac{1}{2}, \dfrac{1}{2}, \dfrac{1}{2}\right)$ and prove that reflections occur if and only if $h + k + l$ is even. (b) Evaluate $F_{hkl}$ for an **FCC** unit cell with basis $(0,0,0)$, $\left(\dfrac{1}{2}, \dfrac{1}{2}, 0\right)$, $\left(\dfrac{1}{2}, 0, \dfrac{1}{2}\right)$, and $\left(0, \dfrac{1}{2}, \dfrac{1}{2}\right)$ and prove that reflections occur if and only if $h, k, l$ are unmixed (all even or all odd).`,
          hintTex: String.raw`Use Euler's identity $e^{i\pi m} = (-1)^m$ for any integer $m$, and test all four parity combinations of $(h, k, l)$ in FCC.`,
          solutionTex: String.raw`**(a) BCC Structure Factor:**
$$F_{hkl}^{\mathrm{BCC}} = f\left[e^{0} + e^{2\pi i\left(\dfrac{h}{2} + \dfrac{k}{2} + \dfrac{l}{2}\right)}\right] = f\left[1 + e^{i\pi(h + k + l)}\right] = f\left[1 + (-1)^{h + k + l}\right]$$
- If $h + k + l$ is **even**: $F_{hkl}^{\mathrm{BCC}} = 2f \ne 0$ (**allowed**).
- If $h + k + l$ is **odd**: $F_{hkl}^{\mathrm{BCC}} = f(1 - 1) = 0$ (**systematically absent**).

**(b) FCC Structure Factor:**
$$F_{hkl}^{\mathrm{FCC}} = f\left[1 + e^{i\pi(h + k)} + e^{i\pi(h + l)} + e^{i\pi(k + l)}\right] = f\left[1 + (-1)^{h+k} + (-1)^{h+l} + (-1)^{k+l}\right]$$
- **All even or all odd:** Every pairwise sum $h+k$, $h+l$, and $k+l$ is even, so each term is $+1$ and $F_{hkl}^{\mathrm{FCC}} = 4f \ne 0$ (**allowed**).
- **Mixed parity (two even + one odd, OR two odd + one even):** Exactly one pairwise sum is even ($+1$) and the other two pairwise sums are odd ($-1$ each), giving:
$$F_{hkl}^{\mathrm{FCC}} = f(1 + 1 - 1 - 1) = 0 \qquad (\textbf{systematically absent})$$
Thus FCC allows reflections if and only if $h, k, l$ share the same parity.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Cubic Interplanar Spacing & Bragg’s Law',
          formulaTex: String.raw`d_{hkl} = \dfrac{a}{\sqrt{h^2 + k^2 + l^2}}, \qquad n\lambda = 2 d_{hkl} \sin\theta`,
          conditionNote: String.raw`Observable diffraction requires $\lambda \le 2 d_{hkl}$; diffractometers plot intensity vs. $2\theta$.`,
        },
        {
          name: 'Cubic PXRD Master Equation & Structure Factor',
          formulaTex: String.raw`\sin^2\theta_{hkl} = \left(\dfrac{\lambda^2}{4 a^2}\right)(h^2 + k^2 + l^2), \qquad F_{hkl} = \sum_j f_j e^{2\pi i(h x_j + k y_j + l z_j)}`,
          conditionNote: String.raw`SC: all $N$; BCC: $h+k+l$ even ($2,4,6,8,\dots$); FCC: $h,k,l$ unmixed ($3,4,8,11,\dots$).`,
        },
      ],
      commonMistakes: [
        String.raw`Plugging the experimental $2\theta$ diffractometer angle directly into $\sin\theta$ in Bragg's law instead of dividing by $2$ first.`,
        String.raw`Assuming a $1:2:3:4$ sequence of $\sin^2\theta$ ratios proves a simple cubic (SC) lattice; BCC produces the exact same first six ratios ($2,4,6,8,10,12$) and must be distinguished via the seventh peak ($N=14$ vs. forbidden $N=7$) or crystal density.`,
      ],
    },
  ],
};

export default chapter;
