import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 10,
  title: 'Chemical Bonding I: Basic Concepts',
  subtitle:
    'Lewis valence theory, ionic bonding, Born-Lande and Kapustinskii lattice energies, Born-Haber cycles and Fajans polarization rules, covalent bond polarity, Pauling electronegativity and dipole moments, systematic Lewis structures, formal charge and resonance delocalization, octet exceptions and 3c-4e hypercoordination, VSEPR 3D geometry and Bent’s rule, and Morse potential curves with bond-enthalpy thermochemistry.',
  sections: [
    {
      id: 'chem-10-1',
      chapterNumber: 10,
      sectionCode: '10.1',
      title: 'Lewis Theory, Ionic Bonding, Lattice Energy, and the Born-Haber Cycle',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-4', 'chem-7-5', 'chem-9-4', 'chem-9-5'],
      learningObjectives: [
        String.raw`Represent main-group valence electrons with Lewis symbols and explain why isolated gas-phase electron transfer ($\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)}$) is endothermic, whereas 3D crystal **lattice energy** $U_L$ makes ionic solids strongly exothermic.`,
        String.raw`Compute theoretical ionic lattice energies with the **Born-Landé** equation $U_L = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right)$ and the **Kapustinskii** equation, relating $|U_L|$ directly to melting points and hardness.`,
        String.raw`Construct complete **Born-Haber thermochemical cycles** via Hess's law for $\ce{MX}$, $\ce{MX2}$, and $\ce{M2O}$ solids to extract experimental lattice energies or endothermic second electron affinities.`,
        String.raw`Apply **Fajans' polarization rules** to explain why experimental Born-Haber lattice energies exceed purely ionic predictions in covalent-leaning salts such as $\ce{AgI}$ and $\ce{LiI}$.`,
      ],
      overviewTex: String.raw`In $1916$, **Gilbert Newton Lewis** proposed that atoms combine chemically by transferring or sharing outermost (**valence**) electrons to reach stable closed-shell electron configurations. For **ionic bonding** between a low-ionization-energy metal and a high-electron-affinity nonmetal, forming isolated gaseous ions actually *costs* energy; the true thermodynamic engine of ionic compounds is the large electrostatic **lattice energy** released when Avogadro's number of gaseous cations and anions condense into an ordered 3D ionic crystal.`,
      lectureBlocks: [
        {
          id: 'chem-10-1-b1',
          heading: '1. Lewis Symbols, Octet Transfer, and Ion-Pair vs. Crystal Thermodynamics',
          bodyTex: String.raw`A **Lewis symbol** places the chemical symbol at the center to represent the nucleus and closed core electrons, surrounded by one dot per valence electron (placed singly around four sides before pairing, reflecting Hund's rule). Main-group metals in Groups $1$, $2$, and $13$ lose their $ns$ and $np$ valence electrons to expose a closed noble-gas core, while nonmetals in Groups $15$ to $17$ gain electrons to complete an $ns^2 np^6$ **octet** (or $1s^2$ **duet** for $\ce{H}$ and $\ce{Li}$).

A classic misconception is that sodium "wants" to hand its electron to chlorine in the gas phase. Adding the experimental first ionization energy of $\ce{Na}$ and electron-gain enthalpy of $\ce{Cl}$ proves the opposite:
$$\ce{Na(g) -> Na^+(g) + e^-} \qquad I_1(\ce{Na}) = +496\;\mathrm{kJ\cdot mol^{-1}}$$
$$\ce{Cl(g) + e^- -> Cl^-(g)} \qquad \Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) = -349\;\mathrm{kJ\cdot mol^{-1}}$$
$$\ce{Na(g) + Cl(g) -> Na^+(g) + Cl^-(g)} \qquad \Delta H^\circ = +147\;\mathrm{kJ\cdot mol^{-1}}\;(\text{endothermic})$$
Even at zero separation cost, bringing a single isolated $\ce{Na^+}$ and $\ce{Cl^-}$ pair together to the gas-phase bond length $r_0 = 236\;\mathrm{pm}$ releases substantial Coulomb potential energy:
$$E_{\mathrm{pair}} = -\dfrac{N_A |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0} = -\dfrac{1.3894 \times 10^5\;\mathrm{kJ\cdot pm\cdot mol^{-1}}}{236\;\mathrm{pm}} = -589\;\mathrm{kJ\cdot mol^{-1}}$$
Condensing the ions into a 3D rock-salt crystal lattice (each $\ce{Na^+}$ surrounded by $6$ nearest $\ce{Cl^-}$ neighbors, $12$ next-nearest $\ce{Na^+}$ ions, $8$ third-nearest $\ce{Cl^-}$ ions, and so on) multiplies this electrostatic attraction by the geometric **Madelung constant** $M = 1.74756$, releasing $U_L = -787\;\mathrm{kJ\cdot mol^{-1}}$ and overwhelmingly driving crystal formation.`,
        },
        {
          id: 'chem-10-1-b2',
          heading: '2. Born-Landé and Kapustinskii Electrostatic Lattice Energy Models',
          bodyTex: String.raw`Modeling a 3D ionic crystal as rigid spheres of charges $z_+ e$ and $z_- e$ with nearest-neighbor separation $r_0 = r_+ + r_-$ balances long-range Madelung Coulomb attraction against short-range Pauli closed-shell overlap repulsion ($\dfrac{B}{r^n}$):
$$U(r) = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r} + \dfrac{B}{r^n}$$
Setting $\left.\dfrac{dU}{dr}\right|_{r = r_0} = 0$ eliminates the empirical constant $B$ and yields the **Born-Landé equation**:
$$U_L = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right), \qquad \dfrac{N_A e^2}{4\pi\varepsilon_0} = 1.3894 \times 10^5\;\mathrm{kJ\cdot pm\cdot mol^{-1}}$$
Here $M$ depends solely on crystal geometry ($M = 1.74756$ for rock-salt $\ce{NaCl}$, $1.76267$ for $\ce{CsCl}$, $1.63805$ for zinc blende $\ce{ZnS}$, $2.51939$ for fluorite $\ce{CaF2}$), and the **Born exponent** $n$ is the average of values for the cation and anion closed-shell configurations ($\ce{He}: 5$, $\ce{Ne}: 7$, $\ce{Ar}$ or $\ce{Cu^+}: 9$, $\ce{Kr}$ or $\ce{Ag^+}: 10$, $\ce{Xe}$ or $\ce{Au^+}: 12$).

When the exact crystal structure (and thus $M$) is unknown, **Anatoli Kapustinskii** ($1956$) noticed that $\dfrac{M}{\nu}$ (where $\nu$ is the total number of ions per formula unit) is nearly constant across structure types, giving the **Kapustinskii equation** (with $r_+, r_-$ as $6$-coordinate thermochemical radii in $\mathrm{pm}$):
$$U_L \approx -\dfrac{1.202 \times 10^5\,\nu\,|z_+ z_-|}{r_+ + r_-}\left(1 - \dfrac{34.5}{r_+ + r_-}\right)\;\mathrm{kJ\cdot mol^{-1}}$$
Both formulas show why **charge product $|z_+ z_-|$ dominates over ionic radius**: doubling both charges from $+1$ and $-1$ ($\ce{NaCl}$, $r_0 = 283\;\mathrm{pm}$, $U_L = -787\;\mathrm{kJ\cdot mol^{-1}}$, $T_m = 801\;^\circ\mathrm{C}$) to $+2$ and $-2$ ($\ce{MgO}$, $r_0 = 212\;\mathrm{pm}$, $U_L = -3791\;\mathrm{kJ\cdot mol^{-1}}$, $T_m = 2852\;^\circ\mathrm{C}$) quintuples the lattice energy.`,
        },
        {
          id: 'chem-10-1-b3',
          heading: '3. The Born-Haber Cycle and Fajans’ Polarization Rules',
          bodyTex: String.raw`Because $U_L$ cannot be measured directly in a calorimeter, we extract it experimentally by closing a **Born-Haber thermochemical cycle** with Hess's law. For a $1:1$ salt $\ce{M(s)} + \dfrac{1}{2}\ce{X2(g)} \to \ce{MX(s)}$:
$$\Delta_f H^\circ(\ce{MX}) = \Delta_{\mathrm{sub}} H^\circ(\ce{M}) + \dfrac{1}{2}D(\ce{X-X}) + I_1(\ce{M}) + \Delta_{\mathrm{ea}} H^\circ(\ce{X}) + U_L$$
For general stoichiometry $\ce{M}_a\ce{X}_b(\mathrm{s})$, scale every step strictly by the stoichiometric moles of atoms ionized or formed:
- Sublimation/atomization: $a\,\Delta_{\mathrm{sub}} H^\circ(\ce{M})$ and $\dfrac{b}{2}\,D(\ce{X-X})$ (for diatomic $\ce{X2}$).
- Ionization: $a\left(I_1 + I_2 + \dots + I_{z_+}\right)$ for each cation.
- Electron gain: $b\left(\Delta_{\mathrm{ea}1} H^\circ + \dots + \Delta_{\mathrm{ea}|z_-|} H^\circ\right)$ for each anion.
- Note sign conventions carefully: **lattice formation energy** $U_L < 0$ describes $\ce{M^{z+}(g) + X^{z-}(g) -> MX(s)}$, whereas **lattice dissociation enthalpy** $\Delta H_{\mathrm{latt}} = -U_L > 0$ describes breaking the solid apart. Always write the chemical equation alongside the sign.

Comparing experimental Born-Haber $U_L$ against purely electrostatic Born-Landé or Kapustinskii values reveals partial covalency. While alkali halides match within $1$ to $5\%$, salts such as $\ce{AgI}$ show a Born-Haber $U_L = -889\;\mathrm{kJ\cdot mol^{-1}}$ versus a Kapustinskii prediction of $-644\;\mathrm{kJ\cdot mol^{-1}}$, an extra $245\;\mathrm{kJ\cdot mol^{-1}}$ of **covalent stabilization**. **Kazimierz Fajans' rules** predict strong anion-cloud distortion (high covalent character) whenever:
1. The **cation is small and highly charged** (large polarizing power $\phi = \dfrac{z_+}{r_+}$, e.g., $\ce{Li^+}, \ce{Be^{2+}}, \ce{Al^{3+}}$).
2. The **anion is large and highly charged** (high polarizability $\alpha \propto r_-^3$, e.g., $\ce{I^-}, \ce{S^{2-}}, \ce{N^{3-}}$).
3. The cation has a **pseudo-noble-gas $d^{10}$ core** ($\ce{Cu^+}, \ce{Ag^+}, \ce{Zn^{2+}}$), whose poorly shielding $d$ electrons exert a much higher $Z_{\mathrm{eff}}$ than an equal-sized noble-gas cation ($\ce{Na^+}, \ce{K^+}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-1-ex1',
          number: '10.1.1',
          title: 'Born-Haber Cycles for $\\ce{NaCl(s)}$ and $\\ce{MgCl2(s)}$',
          promptTex: String.raw`Compute the experimental lattice formation energy $U_L$ of (a) $\ce{NaCl(s)}$ and (b) $\ce{MgCl2(s)}$ from the following standard enthalpies (in $\mathrm{kJ\cdot mol^{-1}}$): $\Delta_f H^\circ(\ce{NaCl}) = -411$, $\Delta_{\mathrm{sub}} H^\circ(\ce{Na}) = +107$, $I_1(\ce{Na}) = +496$, $\Delta_f H^\circ(\ce{MgCl2}) = -641$, $\Delta_{\mathrm{sub}} H^\circ(\ce{Mg}) = +147$, $I_1(\ce{Mg}) = +738$, $I_2(\ce{Mg}) = +1451$, $D(\ce{Cl-Cl}) = +244$, and $\Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) = -349$.`,
          stepsNote: String.raw`Match stoichiometry carefully: $\ce{NaCl}$ uses $\dfrac{1}{2}\;\mathrm{mol}\;\ce{Cl2}$ and $1\;\mathrm{mol}\;\ce{Cl^-}$, whereas $\ce{MgCl2}$ uses $1\;\mathrm{mol}\;\ce{Cl2}$, *both* $I_1 + I_2$ for $\ce{Mg^{2+}}$, and $2\,\Delta_{\mathrm{ea}} H^\circ(\ce{Cl})$.`,
          solutionTex: String.raw`**(a) $\ce{NaCl(s)}$:**
$$\Delta_f H^\circ(\ce{NaCl}) = \Delta_{\mathrm{sub}} H^\circ(\ce{Na}) + \dfrac{1}{2}D(\ce{Cl2}) + I_1(\ce{Na}) + \Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) + U_L(\ce{NaCl})$$
$$-411 = 107 + \dfrac{1}{2}(244) + 496 + (-349) + U_L(\ce{NaCl}) = +376 + U_L(\ce{NaCl})$$
$$U_L(\ce{NaCl}) = -411 - 376 = -787\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) $\ce{MgCl2(s)}$:**
$$\Delta_f H^\circ(\ce{MgCl2}) = \Delta_{\mathrm{sub}} H^\circ(\ce{Mg}) + D(\ce{Cl2}) + I_1(\ce{Mg}) + I_2(\ce{Mg}) + 2\,\Delta_{\mathrm{ea}} H^\circ(\ce{Cl}) + U_L(\ce{MgCl2})$$
$$-641 = 147 + 244 + 738 + 1451 + 2(-349) + U_L(\ce{MgCl2}) = +1882 + U_L(\ce{MgCl2})$$
$$U_L(\ce{MgCl2}) = -641 - 1882 = -2523\;\mathrm{kJ\cdot mol^{-1}}$$
Notice why $\ce{MgCl2}$ exists instead of $\ce{MgCl}$: even though removing the second electron from $\ce{Mg^+}$ costs $+1451\;\mathrm{kJ\cdot mol^{-1}}$, doubling the cation charge from $+1$ to $+2$ triples the lattice energy magnitude (from roughly $-750$ to $-2523\;\mathrm{kJ\cdot mol^{-1}}$), more than paying back $I_2$.`,
        },
        {
          id: 'chem-10-1-ex2',
          number: '10.1.2',
          title: 'Born-Landé Calculation for Rock-Salt $\\ce{NaCl}$ vs. $\\ce{MgO}$',
          promptTex: String.raw`Both $\ce{NaCl}$ and $\ce{MgO}$ crystallize in the rock-salt lattice ($M = 1.74756$). Using ionic radii $r(\ce{Na^+}) = 102\;\mathrm{pm}$, $r(\ce{Cl^-}) = 181\;\mathrm{pm}$, $r(\ce{Mg^{2+}}) = 72\;\mathrm{pm}$, and $r(\ce{O^{2-}}) = 140\;\mathrm{pm}$, compute the Born-Landé lattice energy $U_L$ of each solid and account for the ratio $\dfrac{U_L(\ce{MgO})}{U_L(\ce{NaCl})}$.`,
          stepsNote: String.raw`Determine the closed-shell Born exponent $n$ for each ion ($\ce{Na^+}, \ce{Mg^{2+}}, \ce{O^{2-}}$ are $[\ce{Ne}] \implies n = 7$; $\ce{Cl^-}$ is $[\ce{Ar}] \implies n = 9$) and average them.`,
          solutionTex: String.raw`**1. $\ce{NaCl}$:** $r_0 = 102 + 181 = 283\;\mathrm{pm}$, $|z_+ z_-| = 1$, and $n = \dfrac{7 + 9}{2} = 8$:
$$U_L(\ce{NaCl}) = -\dfrac{(1.3894 \times 10^5)(1.74756)(1)}{283}\left(1 - \dfrac{1}{8}\right) = -858.0(0.875) = -750.7\;\mathrm{kJ\cdot mol^{-1}}$$
(Within $4.6\%$ of the experimental Born-Haber value $-787\;\mathrm{kJ\cdot mol^{-1}}$.)

**2. $\ce{MgO}$:** $r_0 = 72 + 140 = 212\;\mathrm{pm}$, $|z_+ z_-| = (2)(2) = 4$, and $n = \dfrac{7 + 7}{2} = 7$:
$$U_L(\ce{MgO}) = -\dfrac{(1.3894 \times 10^5)(1.74756)(4)}{212}\left(1 - \dfrac{1}{7}\right) = -4581\left(\dfrac{6}{7}\right) = -3927\;\mathrm{kJ\cdot mol^{-1}}$$
(Very close to the experimental value $-3791\;\mathrm{kJ\cdot mol^{-1}}$.)

**Ratio:**
$$\dfrac{U_L(\ce{MgO})}{U_L(\ce{NaCl})} = \dfrac{-3927}{-750.7} = 5.23$$
A factor of $4$ comes from $|z_+ z_-|$, and an additional factor of $\dfrac{283}{212} \approx 1.33$ comes from the smaller interionic distance $r_0$, explaining why $\ce{MgO}$ is a refractory ceramic ($T_m = 2852\;^\circ\mathrm{C}$).`,
        },
        {
          id: 'chem-10-1-ex3',
          number: '10.1.3',
          title: 'Diagnosing Covalent Stabilization in $\\ce{AgI}$ via Kapustinskii and Fajans’ Rules',
          promptTex: String.raw`Use the Kapustinskii equation with $6$-coordinate ionic radii $r(\ce{Ag^+}) = 115\;\mathrm{pm}$ and $r(\ce{I^-}) = 220\;\mathrm{pm}$ to predict the purely ionic lattice energy of $\ce{AgI(s)}$. Compare your result with the experimental Born-Haber value $U_L(\ce{AgI}) = -889\;\mathrm{kJ\cdot mol^{-1}}$ and explain the discrepancy.`,
          stepsNote: String.raw`For $\ce{AgI}$, $\nu = 2$, $|z_+ z_-| = 1$, and $r_+ + r_- = 335\;\mathrm{pm}$.`,
          solutionTex: String.raw`Applying the Kapustinskii equation:
$$U_L(\ce{AgI, ionic}) = -\dfrac{(1.202 \times 10^5)(2)(1)}{335}\left(1 - \dfrac{34.5}{335}\right) = -717.6(0.8970) = -643.7\;\mathrm{kJ\cdot mol^{-1}}$$
Comparing against the experimental Born-Haber lattice energy:
$$\Delta U_{\mathrm{cov}} = U_L(\text{exp}) - U_L(\text{ionic}) = -889 - (-644) = -245\;\mathrm{kJ\cdot mol^{-1}}$$
The purely ionic model underestimates $\ce{AgI}$ stability by $245\;\mathrm{kJ\cdot mol^{-1}}$ ($28\%$). By **Fajans' rules**, $\ce{Ag^+}$ possesses a poorly shielding $4d^{10}$ pseudo-noble-gas core (high polarizing power), while $\ce{I^-}$ is large and soft (high polarizability). Mutual polarization shifts electron density into the internuclear region, giving $\ce{AgI}$ substantial covalent character, a $4$-coordinate zinc-blende/wurtzite structure rather than $6$-coordinate rock-salt, pale yellow color, and extreme insolubility in water.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-1-pp1',
          number: '10.1.1',
          title: 'Lattice Energy Ranking and Kapustinskii Estimate for $\\ce{CaO}$',
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Rank $\ce{KCl}$, $\ce{KF}$, $\ce{CaO}$, and $\ce{MgO}$ in order of increasing lattice energy magnitude $|U_L|$. (b) Using $r(\ce{Ca^{2+}}) = 100\;\mathrm{pm}$ and $r(\ce{O^{2-}}) = 140\;\mathrm{pm}$, estimate $U_L(\ce{CaO})$ via the Kapustinskii equation.`,
          hintTex: String.raw`Group by $|z_+ z_-|$ ($1$ vs. $4$) first, then order by decreasing $r_+ + r_-$. In (b), $\nu = 2$, $|z_+ z_-| = 4$, and $r_+ + r_- = 240\;\mathrm{pm}$.`,
          solutionTex: String.raw`**(a) Ranking:**
$$\ce{KCl}\;(|z_+ z_-| = 1,\;\text{largest ions}) < \ce{KF}\;(|z_+ z_-| = 1) < \ce{CaO}\;(|z_+ z_-| = 4,\;\text{larger }r_+) < \ce{MgO}\;(|z_+ z_-| = 4,\;\text{smallest ions})$$
**(b) Kapustinskii estimate for $\ce{CaO}$:**
$$U_L(\ce{CaO}) \approx -\dfrac{(1.202 \times 10^5)(2)(4)}{240}\left(1 - \dfrac{34.5}{240}\right) = -4007(0.8563) = -3431\;\mathrm{kJ\cdot mol^{-1}}$$
(Close to the experimental Born-Haber value of $-3414\;\mathrm{kJ\cdot mol^{-1}}$, within $0.5\%$.)`,
        },
        {
          id: 'chem-10-1-pp2',
          number: '10.1.2',
          title: 'Extracting the Second Electron-Gain Enthalpy of Oxygen from $\\ce{MgO}$',
          difficulty: 'Standard',
          promptTex: String.raw`Use a Born-Haber cycle for $\ce{MgO(s)}$ to determine the endothermic second electron-gain enthalpy $\Delta_{\mathrm{ea}2} H^\circ$ for $\ce{O^-(g) + e^- -> O^{2-}(g)}$. Given (in $\mathrm{kJ\cdot mol^{-1}}$): $\Delta_f H^\circ(\ce{MgO}) = -602$, $\Delta_{\mathrm{sub}} H^\circ(\ce{Mg}) = +147$, $D(\ce{O=O}) = +498$, $I_1(\ce{Mg}) = +738$, $I_2(\ce{Mg}) = +1451$, $\Delta_{\mathrm{ea}1} H^\circ(\ce{O}) = -141$, and $U_L(\ce{MgO}) = -3791$.`,
          hintTex: String.raw`Remember to take $\dfrac{1}{2}D(\ce{O=O}) = +249\;\mathrm{kJ\cdot mol^{-1}}$ per mole of $\ce{O}$ atoms in $\ce{MgO}$.`,
          solutionTex: String.raw`Write the complete Born-Haber conservation equation for $\ce{Mg(s)} + \dfrac{1}{2}\ce{O2(g)} \to \ce{MgO(s)}$:
$$\Delta_f H^\circ(\ce{MgO}) = \Delta_{\mathrm{sub}} H^\circ(\ce{Mg}) + \dfrac{1}{2}D(\ce{O2}) + I_1(\ce{Mg}) + I_2(\ce{Mg}) + \Delta_{\mathrm{ea}1} H^\circ(\ce{O}) + \Delta_{\mathrm{ea}2} H^\circ(\ce{O^-}) + U_L(\ce{MgO})$$
Substitute every known term:
$$-602 = 147 + 249 + 738 + 1451 - 141 + \Delta_{\mathrm{ea}2} H^\circ(\ce{O^-}) - 3791$$
$$-602 = -1347 + \Delta_{\mathrm{ea}2} H^\circ(\ce{O^-}) \implies \Delta_{\mathrm{ea}2} H^\circ(\ce{O^-}) = +745\;\mathrm{kJ\cdot mol^{-1}}$$
Even though forming $\ce{O^{2-}(g)}$ is strongly endothermic, the large $-3791\;\mathrm{kJ\cdot mol^{-1}}$ lattice energy of $\ce{MgO}$ stabilizes $\ce{O^{2-}}$ effortlessly inside the solid.`,
        },
        {
          id: 'chem-10-1-pp3',
          number: '10.1.3',
          title: 'Deriving the Born-Landé Equation from the Interionic Potential',
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the molar crystal potential energy $U(r) = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r} + \dfrac{B}{r^n}$, apply the equilibrium condition $\left.\dfrac{dU}{dr}\right|_{r = r_0} = 0$ to solve for $B$ in terms of $r_0$, and substitute back to prove the Born-Landé equation. Show what fraction of the attractive electrostatic energy is offset by Pauli repulsion when $n = 8$.`,
          hintTex: String.raw`Differentiate both terms with respect to $r$ using $\dfrac{d}{dr}(r^{-k}) = -k\,r^{-(k+1)}$, set the derivative to zero at $r = r_0$, and factor out the Coulomb term.`,
          solutionTex: String.raw`Let $C = \dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0}$ so that $U(r) = -\dfrac{C}{r} + \dfrac{B}{r^n}$. Differentiating with respect to $r$:
$$\dfrac{dU}{dr} = \dfrac{C}{r^2} - \dfrac{nB}{r^{n+1}} = 0 \quad\text{at }r = r_0$$
Solving for the repulsive constant $B$:
$$\dfrac{nB}{r_0^{n+1}} = \dfrac{C}{r_0^2} \implies B = \dfrac{C\,r_0^{n-1}}{n}$$
Substituting $B$ back into $U(r_0)$:
$$U_L = U(r_0) = -\dfrac{C}{r_0} + \dfrac{C\,r_0^{n-1}}{n\,r_0^n} = -\dfrac{C}{r_0}\left(1 - \dfrac{1}{n}\right) = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right)$$
When $n = 8$, the repulsive term cancels exactly $\dfrac{1}{8} = 12.5\%$ of the attractive Madelung Coulomb energy, leaving $87.5\%$ net stabilization.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Born-Haber Energy Conservation',
          formulaTex: String.raw`\Delta_f H^\circ = a\,\Delta_{\mathrm{sub}} H^\circ(\ce{M}) + \dfrac{b}{2}D(\ce{X-X}) + a\sum I_k + b\sum \Delta_{\mathrm{ea}} H^\circ + U_L`,
          conditionNote: String.raw`For $\ce{M}_a\ce{X}_b(\mathrm{s})$ from solid metal and diatomic nonmetal; $U_L < 0$ is lattice formation.`,
        },
        {
          name: 'Born-Landé Lattice Energy Equation',
          formulaTex: String.raw`U_L = -\dfrac{N_A M |z_+ z_-| e^2}{4\pi\varepsilon_0 r_0}\left(1 - \dfrac{1}{n}\right)`,
          conditionNote: String.raw`Use $\dfrac{N_A e^2}{4\pi\varepsilon_0} = 1.3894 \times 10^5\;\mathrm{kJ\cdot pm\cdot mol^{-1}}$ with $r_0 = r_+ + r_-$ in $\mathrm{pm}$.`,
        },
        {
          name: 'Kapustinskii Lattice Energy Equation',
          formulaTex: String.raw`U_L \approx -\dfrac{1.202 \times 10^5\,\nu\,|z_+ z_-|}{r_+ + r_-}\left(1 - \dfrac{34.5}{r_+ + r_-}\right)\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Structure-independent approximation ($\nu$ ions per formula unit, $6$-coordinate radii in $\mathrm{pm}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Using the full bond dissociation energy $D(\ce{Cl2})$ instead of $\dfrac{1}{2}D(\ce{Cl2})$ when forming $1\;\mathrm{mol}$ of a $1:1$ halide $\ce{NaCl}$.`,
        String.raw`Forgetting to multiply $\Delta_{\mathrm{ea}} H^\circ(\ce{X})$ by $2$ in a Born-Haber cycle for $\ce{MX2}$ salts such as $\ce{MgCl2}$ or $\ce{CaF2}$.`,
        String.raw`Confusing lattice formation energy ($U_L < 0$, exothermic condensation of gaseous ions) with lattice dissociation enthalpy ($\Delta H_{\mathrm{latt}} > 0$, endothermic crystal breakup).`,
        String.raw`Assuming ionic radius outweighs ionic charge product $|z_+ z_-|$; going from $+1$ and $-1$ to $+2$ and $-2$ quadruples $|z_+ z_-|$ and dominates every periodic comparison.`,
      ],
    },
    {
      id: 'chem-10-2',
      chapterNumber: 10,
      sectionCode: '10.2',
      title: 'Covalent Bonding, Electronegativity, Bond Polarity, and Partial Ionic Character',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-1'],
      learningObjectives: [
        String.raw`Describe covalent bonding as shared electron pairs (single, double, triple, and **coordinate covalent** bonds) and relate **bond order** qualitatively to bond length and strength.`,
        String.raw`Calculate **Pauling electronegativity** differences $|\chi_A - \chi_B| = 0.102\sqrt{\Delta}$ directly from thermochemical bond dissociation energies.`,
        String.raw`Quantify diatomic **bond polarity** from experimental electric dipole moments $\mu = q d$, partial charges $\delta = \dfrac{\mu}{e d}$, and **percent ionic character** $\%\,\mathrm{IC} = 100 \times \dfrac{\mu_{\mathrm{obs}}}{\mu_{\mathrm{ionic}}}$.`,
        String.raw`Classify bonding across the continuous covalent-polar-ionic-metallic spectrum using Pauling's $\%\,\mathrm{IC}$ curve and the **van Arkel-Ketelaar bond triangle**.`,
      ],
      overviewTex: String.raw`When two nonmetal atoms with high ionization energies meet, full electron transfer is energetically prohibitive. Instead, they share one or more valence electron pairs to form a **covalent bond**. Because different elements pull on shared electrons with unequal **electronegativity** $\chi$, real chemical bonds span a smooth continuum from perfectly nonpolar covalent ($\ce{H2, Cl2}$) through polar covalent ($\ce{HCl, H2O}$) to predominantly ionic ($\ce{NaCl, CsF}$), measurable directly through electric dipole moments $\mu$.`,
      lectureBlocks: [
        {
          id: 'chem-10-2-b1',
          heading: '1. Shared-Pair Covalent Bonds, Bond Order, and Coordinate Covalent Bonds',
          bodyTex: String.raw`In Lewis's covalent model, each shared electron pair between two nuclei lowers the electronic energy by concentrating negative charge density in the internuclear region where it attracts both nuclei simultaneously:
- **Single bond (bond order $= 1$):** $1$ shared pair ($2\;\mathrm{e^-}$), e.g., $\ce{H-H}$, $\ce{Cl-Cl}$, $\ce{H3C-CH3}$.
- **Double bond (bond order $= 2$):** $2$ shared pairs ($4\;\mathrm{e^-}$), e.g., $\ce{O=O}$, $\ce{H2C=CH2}$, $\ce{O=C=O}$.
- **Triple bond (bond order $= 3$):** $3$ shared pairs ($6\;\mathrm{e^-}$), e.g., $\ce{N#N}$, $\ce{HC#CH}$, $\ce{C#O}$.
Nonbonding valence pairs localized on a single atom are **lone pairs**.

When **both** electrons of a shared pair originate from a single donor atom (**Lewis base**) and enter an empty valence orbital on an acceptor atom (**Lewis acid**), the linkage is called a **coordinate (dative) covalent bond**, such as ammonia donating its lone pair to boron trifluoride or to a proton:
$$\ce{H3N: + BF3 -> H3N^{+}-BF3^{-}}, \qquad \ce{H3N: + H^+ -> NH4^+}$$
Crucially, once formed, a coordinate covalent bond is quantum-mechanically **indistinguishable** from an ordinary covalent bond: all four $\ce{N-H}$ bonds in $\ce{NH4^+}$ have identical length ($102\;\mathrm{pm}$) and strength.`,
        },
        {
          id: 'chem-10-2-b2',
          heading: '2. Pauling Electronegativity and the Bond-Polarity Continuum',
          bodyTex: String.raw`**Linus Pauling** ($1932$) noticed that heteronuclear bonds $\ce{A-B}$ are systematically *stronger* than the average of the parent homonuclear bonds $\ce{A-A}$ and $\ce{B-B}$. He defined the **excess ionic resonance energy** $\Delta$ using the geometric mean (which works even when $D(\ce{A-A})$ and $D(\ce{B-B})$ differ substantially):
$$\Delta = D(\ce{A-B}) - \sqrt{D(\ce{A-A})\,D(\ce{B-B})}$$
Pauling found that $\sqrt{\Delta}$ is approximately additive across triplets of elements, defining his dimensionless **electronegativity** difference directly from $\Delta$ (in $\mathrm{kJ\cdot mol^{-1}}$, converting from $\mathrm{eV}$ via $\dfrac{1}{\sqrt{96.485}} = 0.1018 \approx 0.102$):
$$|\chi_A - \chi_B| = 0.102\sqrt{\Delta}\qquad (\Delta\text{ in }\mathrm{kJ\cdot mol^{-1}})$$
Anchoring $\chi(\ce{H}) = 2.20$ (modern Allred-revised Pauling scale) spans $\chi(\ce{Cs}) = 0.79$ to $\chi(\ce{F}) = 3.98$:
$$\ce{F}\;(3.98) > \ce{O}\;(3.44) > \ce{Cl}\;(3.16) > \ce{N}\;(3.04) > \ce{Br}\;(2.96) > \ce{I}\;(2.66) > \ce{S}\;(2.58) \approx \ce{C}\;(2.55) > \ce{H}\;(2.20)$$
In a polar covalent bond $\ce{A^{\delta+}-B^{\delta-}}$ ($\chi_B > \chi_A$), electron density shifts toward $\ce{B}$, leaving partial positive charge $+\delta$ on $\ce{A}$ and $-\delta$ on $\ce{B}$. Electrostatic potential maps visualize this shift directly (electron-rich red around $\ce{B}$, electron-poor blue around $\ce{A}$).`,
        },
        {
          id: 'chem-10-2-b3',
          heading: '3. Electric Dipole Moments, Percent Ionic Character, and Bond Triangles',
          bodyTex: String.raw`For a heteronuclear diatomic molecule with opposite partial charges $\pm q = \pm \delta e$ separated by equilibrium bond length $d$, the **electric dipole moment** has magnitude:
$$\mu = q d = (\delta e)\,d$$
By SI convention, $\mu$ has units of $\mathrm{C\cdot m}$, while chemistry expresses dipoles in **debyes ($\mathrm{D}$)**:
$$1\;\mathrm{D} = 3.33564 \times 10^{-30}\;\mathrm{C\cdot m}$$
(Chemical bond-dipole arrows point from the positive pole $+\delta$ toward the negative pole $-\delta$, written $\overset{+\;\;}{\longrightarrow}$, whereas physics defines $\vec{\mu}$ from $-$ to $+$; always track the direction of electron shift.)

If electron transfer were $100\%$ complete ($\delta = 1$), the hypothetical purely ionic dipole moment would be $\mu_{\mathrm{ionic}} = e d$. Taking the ratio of the measured dipole $\mu_{\mathrm{obs}}$ to $\mu_{\mathrm{ionic}}$ yields both the exact **fractional partial charge** $\delta$ and the **experimental percent ionic character**:
$$\delta = \dfrac{\mu_{\mathrm{obs}}}{e d}, \qquad \%\,\mathrm{IC} = 100 \times \dfrac{\mu_{\mathrm{obs}}}{\mu_{\mathrm{ionic}}} = 100\,\delta$$
Pauling fitted experimental diatomic dipoles against $\Delta\chi = |\chi_A - \chi_B|$ with the empirical curve:
$$\%\,\mathrm{IC}_{\mathrm{Pauling}} \approx 100\left(1 - \exp\!\left[-\dfrac{(\Delta\chi)^2}{4}\right]\right)$$
Setting $\%\,\mathrm{IC} = 50\%$ gives $\Delta\chi = 2\sqrt{\ln 2} \approx 1.67$, the approximate crossover between predominantly polar covalent ($\Delta\chi < 1.7$) and predominantly ionic ($\Delta\chi > 1.7$) bonds. Importantly, *no* real binary gas-phase molecule is $100\%$ ionic (even $\ce{KCl(g)}$ sits near $80\%$, and solid $\ce{CsF}$ near $92\%$), and **metallic** vs. **covalent** vs. **ionic** solids require *both* $\Delta\chi$ and the **average electronegativity** $\bar{\chi} = \dfrac{\chi_A + \chi_B}{2}$ (the **van Arkel-Ketelaar triangle**: low $\bar{\chi}$ and low $\Delta\chi$ is metallic, high $\bar{\chi}$ and low $\Delta\chi$ is covalent, high $\Delta\chi$ is ionic).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-2-ex1',
          number: '10.2.1',
          title: 'Calculating Pauling Electronegativity of Chlorine from Bond Energies',
          promptTex: String.raw`Using $D(\ce{H-H}) = 436\;\mathrm{kJ\cdot mol^{-1}}$, $D(\ce{Cl-Cl}) = 244\;\mathrm{kJ\cdot mol^{-1}}$, $D(\ce{H-Cl}) = 431\;\mathrm{kJ\cdot mol^{-1}}$, and the anchor $\chi(\ce{H}) = 2.20$, calculate the Pauling electronegativity of chlorine via the geometric-mean formula.`,
          stepsNote: String.raw`Compute the geometric mean $\sqrt{D(\ce{H-H})\,D(\ce{Cl-Cl})}$ first, subtract it from $D(\ce{H-Cl})$ to get $\Delta$, then take $0.102\sqrt{\Delta}$.`,
          solutionTex: String.raw`**Step 1 (Geometric-mean covalent baseline):**
$$D_{\mathrm{cov}} = \sqrt{(436)(244)} = \sqrt{106384} = 326.2\;\mathrm{kJ\cdot mol^{-1}}$$
**Step 2 (Ionic resonance excess $\Delta$):**
$$\Delta = D(\ce{H-Cl}) - D_{\mathrm{cov}} = 431 - 326.2 = 104.8\;\mathrm{kJ\cdot mol^{-1}}$$
**Step 3 (Pauling electronegativity difference):**
$$|\chi(\ce{Cl}) - \chi(\ce{H})| = 0.102\sqrt{104.8} = 0.102(10.24) = 1.04$$
Because chlorine is more electronegative than hydrogen:
$$\chi(\ce{Cl}) = 2.20 + 1.04 = 3.24$$
(Very close to the globally fitted tabulated value $\chi(\ce{Cl}) = 3.16$ averaged over many chloride bonds.)`,
        },
        {
          id: 'chem-10-2-ex2',
          number: '10.2.2',
          title: 'Partial Charges and Percent Ionic Character Across the Hydrogen Halides',
          promptTex: String.raw`The experimental dipole moments and bond lengths of $\ce{HF}$ and $\ce{HCl}$ are: $\ce{HF}$ ($\mu = 1.826\;\mathrm{D}$, $d = 91.7\;\mathrm{pm}$) and $\ce{HCl}$ ($\mu = 1.109\;\mathrm{D}$, $d = 127.5\;\mathrm{pm}$). Calculate $\mu_{\mathrm{ionic}}$, the fractional partial charge $\delta$, and the experimental percent ionic character for both molecules, and compare with Pauling's $\Delta\chi$ formula ($\chi_{\ce{F}} = 3.98$, $\chi_{\ce{Cl}} = 3.16$, $\chi_{\ce{H}} = 2.20$).`,
          stepsNote: String.raw`Use $e = 1.60218 \times 10^{-19}\;\mathrm{C}$ and $1\;\mathrm{D} = 3.33564 \times 10^{-30}\;\mathrm{C\cdot m}$ (so $\dfrac{e}{1\;\mathrm{D}} = 0.048032\;\mathrm{D\cdot pm^{-1}}$).`,
          solutionTex: String.raw`Notice the handy conversion constant for $\mu_{\mathrm{ionic}}$ in debyes when $d$ is in $\mathrm{pm}$:
$$\mu_{\mathrm{ionic}} = \dfrac{e d}{3.33564 \times 10^{-30}\;\mathrm{C\cdot m\cdot D^{-1}}} = \left(0.048032\;\mathrm{D\cdot pm^{-1}}\right)\,d$$

**(a) $\ce{HF}$ ($d = 91.7\;\mathrm{pm}$, $\Delta\chi = 1.78$):**
$$\mu_{\mathrm{ionic}} = (0.048032)(91.7) = 4.40\;\mathrm{D}$$
$$\delta = \dfrac{1.826}{4.40} = 0.415 \implies \%\,\mathrm{IC}_{\mathrm{obs}} = 41.5\%$$
Pauling's curve predicts:
$$\%\,\mathrm{IC}_{\mathrm{Pauling}} = 100\left(1 - \exp\!\left[-\dfrac{(1.78)^2}{4}\right]\right) = 100(1 - e^{-0.792}) = 54.7\%$$

**(b) $\ce{HCl}$ ($d = 127.5\;\mathrm{pm}$, $\Delta\chi = 0.96$):**
$$\mu_{\mathrm{ionic}} = (0.048032)(127.5) = 6.12\;\mathrm{D}$$
$$\delta = \dfrac{1.109}{6.12} = 0.181 \implies \%\,\mathrm{IC}_{\mathrm{obs}} = 18.1\%$$
Pauling's curve predicts $100(1 - e^{-0.230}) = 20.6\%$. Across the series $\ce{HF}\;(41.5\%) > \ce{HCl}\;(18.1\%) > \ce{HBr}\;(12.2\%) > \ce{HI}\;(5.8\%)$, ionic character drops monotonically with $\Delta\chi$.`,
        },
        {
          id: 'chem-10-2-ex3',
          number: '10.2.3',
          title: 'Why Even Gas-Phase $\\ce{KCl(g)}$ Is Not $100\\%$ Ionic',
          promptTex: String.raw`Gaseous $\ce{KCl(g)}$ has bond length $d = 266.7\;\mathrm{pm}$ and experimental dipole moment $\mu_{\mathrm{obs}} = 10.27\;\mathrm{D}$. Compute its experimental percent ionic character and compare with Pauling's empirical estimate ($\chi_{\ce{K}} = 0.82$, $\chi_{\ce{Cl}} = 3.16$). Explain physically why $\%\,\mathrm{IC}$ falls short of $100\%$.`,
          stepsNote: String.raw`Evaluate $\mu_{\mathrm{ionic}} = (0.048032\;\mathrm{D\cdot pm^{-1}})(266.7\;\mathrm{pm})$ and compare $\dfrac{\mu_{\mathrm{obs}}}{\mu_{\mathrm{ionic}}}$.`,
          solutionTex: String.raw`1. **Purely ionic dipole moment:**
$$\mu_{\mathrm{ionic}} = (0.048032\;\mathrm{D\cdot pm^{-1}})(266.7\;\mathrm{pm}) = 12.81\;\mathrm{D}$$
2. **Experimental percent ionic character:**
$$\%\,\mathrm{IC}_{\mathrm{obs}} = 100 \times \dfrac{10.27}{12.81} = 80.2\%$$
3. **Pauling empirical estimate ($\Delta\chi = 3.16 - 0.82 = 2.34$):**
$$\%\,\mathrm{IC}_{\mathrm{Pauling}} = 100\left(1 - \exp\!\left[-\dfrac{(2.34)^2}{4}\right]\right) = 100(1 - e^{-1.369}) = 74.6\%$$
4. **Physical reason:** Even in an isolated $\ce{K^+Cl^-}$ ion pair, the electric field of $\ce{K^+}$ polarizes the large, soft $\ce{Cl^-}$ electron cloud back toward $\ce{K^+}$, creating an induced opposing dipole that reduces the effective point-charge separation below $100\%$ ($\delta = 0.802$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-2-pp1',
          number: '10.2.1',
          title: 'Classifying Bond Polarity and Dipole Direction',
          difficulty: 'Foundational',
          promptTex: String.raw`Using Pauling electronegativities ($\ce{H}: 2.20$, $\ce{C}: 2.55$, $\ce{Si}: 1.90$, $\ce{O}: 3.44$, $\ce{Na}: 0.93$, $\ce{F}: 3.98$, $\ce{Cl}: 3.16$), compute $\Delta\chi$ for $\ce{C-H}$, $\ce{Cl-F}$, $\ce{Si-O}$, and $\ce{Na-F}$, rank them in order of increasing bond polarity, and indicate the $\delta^+$ and $\delta^-$ ends of each bond.`,
          hintTex: String.raw`Remember that higher $\Delta\chi$ means greater bond polarity, and the negative partial charge $\delta^-$ always sits on the atom with larger $\chi$.`,
          solutionTex: String.raw`- $\ce{C^{\delta-}-H^{\delta+}}$: $\Delta\chi = 2.55 - 2.20 = 0.35$ (nearly nonpolar covalent)
- $\ce{Cl^{\delta+}-F^{\delta-}}$: $\Delta\chi = 3.98 - 3.16 = 0.82$ (moderately polar covalent)
- $\ce{Si^{\delta+}-O^{\delta-}}$: $\Delta\chi = 3.44 - 1.90 = 1.54$ (strongly polar covalent, borderline ionic)
- $\ce{Na^{+}-F^{-}}$: $\Delta\chi = 3.98 - 0.93 = 3.05$ (predominantly ionic)
**Order of increasing polarity:** $\ce{C-H} < \ce{Cl-F} < \ce{Si-O} < \ce{Na-F}$.`,
        },
        {
          id: 'chem-10-2-pp2',
          number: '10.2.2',
          title: 'Dipole Moment and Partial Charge of Lithium Hydride ($\\ce{LiH}$)',
          difficulty: 'Standard',
          promptTex: String.raw`Gaseous $\ce{LiH}$ has bond length $d = 159.6\;\mathrm{pm}$ and experimental dipole moment $\mu = 5.88\;\mathrm{D}$. Calculate (a) the partial charge $\delta$ on each atom, (b) the experimental percent ionic character, and (c) which atom carries the negative charge ($\chi_{\ce{Li}} = 0.98$, $\chi_{\ce{H}} = 2.20$).`,
          hintTex: String.raw`Compute $\mu_{\mathrm{ionic}} = (0.048032\;\mathrm{D\cdot pm^{-1}})\,d$ first, then divide $\mu_{\mathrm{obs}}$ by $\mu_{\mathrm{ionic}}$.`,
          solutionTex: String.raw`**(a) Purely ionic dipole and partial charge:**
$$\mu_{\mathrm{ionic}} = (0.048032\;\mathrm{D\cdot pm^{-1}})(159.6\;\mathrm{pm}) = 7.67\;\mathrm{D}$$
$$\delta = \dfrac{5.88}{7.67} = 0.767$$
**(b) Experimental percent ionic character:** $\%\,\mathrm{IC} = 76.7\%$.
**(c) Polarity direction:** Because $\chi(\ce{H}) = 2.20 > \chi(\ce{Li}) = 0.98$, hydrogen pulls electron density from lithium to become a **hydride** ($\ce{Li^{+0.77}-H^{-0.77}}$).`,
        },
        {
          id: 'chem-10-2-pp3',
          number: '10.2.3',
          title: 'Deriving Pauling’s $0.102$ Factor and Comparing Geometric vs. Arithmetic Means for $\\ce{HF}$',
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Pauling originally defined $|\chi_A - \chi_B| = \sqrt{\Delta_{\mathrm{eV}}}$ where $\Delta_{\mathrm{eV}}$ is the excess bond energy in electronvolts per bond. Using $1\;\mathrm{eV} = 96.485\;\mathrm{kJ\cdot mol^{-1}}$, derive the prefactor $0.102$ for $\Delta$ expressed in $\mathrm{kJ\cdot mol^{-1}}$. (b) Given $D(\ce{H-H}) = 436$, $D(\ce{F-F}) = 159$, and $D(\ce{H-F}) = 565\;\mathrm{kJ\cdot mol^{-1}}$, compare $|\chi_{\ce{F}} - \chi_{\ce{H}}|$ using the geometric mean $\sqrt{D_A D_B}$ vs. the arithmetic mean $\dfrac{D_A + D_B}{2}$ against the tabulated value $3.98 - 2.20 = 1.78$.`,
          hintTex: String.raw`Convert $\Delta_{\mathrm{eV}} = \dfrac{\Delta_{\mathrm{kJ\cdot mol^{-1}}}}{96.485}$ before taking the square root.`,
          solutionTex: String.raw`**(a) Unit conversion factor:**
$$|\chi_A - \chi_B| = \sqrt{\Delta_{\mathrm{eV}}} = \sqrt{\dfrac{\Delta_{\mathrm{kJ\cdot mol^{-1}}}}{96.485}} = \dfrac{1}{\sqrt{96.485}}\sqrt{\Delta_{\mathrm{kJ\cdot mol^{-1}}}} = 0.1018\sqrt{\Delta_{\mathrm{kJ\cdot mol^{-1}}}} \approx 0.102\sqrt{\Delta}$$

**(b) $\ce{H-F}$ comparison:**
- **Geometric mean:** $\sqrt{(436)(159)} = 263.3\;\mathrm{kJ\cdot mol^{-1}} \implies \Delta_g = 565 - 263.3 = 301.7\;\mathrm{kJ\cdot mol^{-1}}$:
$$|\chi_{\ce{F}} - \chi_{\ce{H}}|_g = 0.102\sqrt{301.7} = 1.77$$
- **Arithmetic mean:** $\dfrac{436 + 159}{2} = 297.5\;\mathrm{kJ\cdot mol^{-1}} \implies \Delta_a = 565 - 297.5 = 267.5\;\mathrm{kJ\cdot mol^{-1}}$:
$$|\chi_{\ce{F}} - \chi_{\ce{H}}|_a = 0.102\sqrt{267.5} = 1.67$$
The geometric mean reproduces the modern Pauling difference $1.78$ to within $0.01$ because it prevents the anomalously weak $\ce{F-F}$ bond from skewing the covalent baseline downward unevenly.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Pauling Electronegativity Difference',
          formulaTex: String.raw`|\chi_A - \chi_B| = 0.102\sqrt{D(\ce{A-B}) - \sqrt{D(\ce{A-A})\,D(\ce{B-B})}}`,
          conditionNote: String.raw`Bond dissociation energies $D$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
        },
        {
          name: 'Electric Dipole Moment and Partial Charge',
          formulaTex: String.raw`\mu = q d = (\delta e)\,d, \qquad \delta = \dfrac{\mu_{\mathrm{obs}}}{e d}`,
          conditionNote: String.raw`$1\;\mathrm{D} = 3.33564 \times 10^{-30}\;\mathrm{C\cdot m}$; $\mu_{\mathrm{ionic}}(\mathrm{D}) = 0.048032\,d(\mathrm{pm})$.`,
        },
        {
          name: 'Experimental and Pauling Percent Ionic Character',
          formulaTex: String.raw`\%\,\mathrm{IC}_{\mathrm{obs}} = 100 \times \dfrac{\mu_{\mathrm{obs}}}{\mu_{\mathrm{ionic}}}, \qquad \%\,\mathrm{IC}_{\mathrm{Pauling}} \approx 100\left(1 - \exp\!\left[-\dfrac{(\Delta\chi)^2}{4}\right]\right)`,
          conditionNote: String.raw`$50\%$ ionic character corresponds to $\Delta\chi = 2\sqrt{\ln 2} \approx 1.67$.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating $\Delta\chi = 1.7$ as a rigid wall rather than a smooth midpoint ($50\%$ ionic character); for example, $\ce{HF}$ has $\Delta\chi = 1.78$ yet is a molecular polar covalent gas ($41.5\%$ ionic character).`,
        String.raw`Forgetting to convert bond lengths from $\mathrm{pm}$ to $\mathrm{m}$ (or $\mathrm{D}$ to $\mathrm{C\cdot m}$) when calculating partial charge $\delta = \dfrac{\mu}{e d}$.`,
        String.raw`Assuming a coordinate covalent bond (such as one $\ce{N-H}$ bond in $\ce{NH4^+}$) remains longer or weaker than the other bonds after formation; all four bonds become completely equivalent.`,
        String.raw`Claiming $\ce{H}$ is always $\delta^+$; in metal hydrides such as $\ce{LiH}$ and $\ce{NaH}$ ($\chi_{\ce{H}} = 2.20 > \chi_{\mathrm{metal}}$), hydrogen carries the negative charge.`,
      ],
    },
    {
      id: 'chem-10-3',
      chapterNumber: 10,
      sectionCode: '10.3',
      title: 'Systematic Lewis Structures, Formal Charge Optimization, and Resonance Delocalization',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-2'],
      learningObjectives: [
        String.raw`Apply a fail-safe electron-accounting algorithm to construct valid Lewis structures for neutral molecules, polyatomic ions, oxoacids, and organic skeletons.`,
        String.raw`Calculate **formal charge** $\mathrm{FC} = V - N_{\mathrm{lp}} - \dfrac{1}{2}N_{\mathrm{b}}$ on every atom, contrast formal charge against **oxidation state**, and select preferred skeletal connectivity and Lewis structures.`,
        String.raw`Identify **resonance** situations, weight non-equivalent resonance contributors systematically, and explain why the true electronic state is a single lower-energy **resonance hybrid** rather than rapidly interconverting structures.`,
        String.raw`Compute fractional **average bond orders** and fractional **formal charges** for equivalent resonance hybrids ($\ce{CO3^{2-}}$, $\ce{NO3^-}$, $\ce{O3}$, $\ce{C6H6}$) and quantify **resonance stabilization energy**.`,
      ],
      overviewTex: String.raw`A single Lewis structure maps where valence electron pairs reside around a molecular skeleton. Yet real molecules frequently offer multiple valid pairings or delocalized $\pi$ electrons that no single static drawing can capture. Combining **formal charge optimization** with **resonance hybrid** theory allows chemists to predict exact skeletal connectivity, fractional bond orders, uniform bond lengths, and delocalization stability across inorganic ions and organic aromatics.`,
      lectureBlocks: [
        {
          id: 'chem-10-3-b1',
          heading: '1. Systematic Algorithm for Constructing Valid Lewis Structures',
          bodyTex: String.raw`To eliminate guesswork when drawing any Lewis structure, execute these five steps in strict order:
1. **Count total valence electrons $N_{\mathrm{val}}$:** Sum the group valence electrons of every atom, **add** $|q|$ for an anion of charge $q < 0$, and **subtract** $q$ for a cation of charge $q > 0$.
2. **Assemble the skeletal framework:** Place the **least electronegative** non-hydrogen atom at the center; hydrogen and fluorine are *always* terminal ($1$ bond only). In **oxoacids** ($\ce{HNO3}$, $\ce{H2SO4}$, $\ce{H3PO4}$), acidic hydrogens bond directly to oxygen ($\ce{E-O-H}$), *not* to the central nonmetal (exceptions: $\ce{H3PO3}$ has one $\ce{P-H}$ bond, $\ce{H3PO2}$ has two $\ce{P-H}$ bonds).
3. **Connect adjacent atoms with single bonds:** Subtract $2\;\mathrm{e^-}$ per single bond from $N_{\mathrm{val}}$.
4. **Complete terminal octets (or duets for $\ce{H}$):** Distribute remaining electrons as lone pairs on outer atoms first, then place any leftover electrons on the central atom.
5. **Promote lone pairs to multiple bonds if the central atom lacks an octet:** Convert terminal lone pairs into double or triple bonds until the central atom reaches $8$ electrons (never exceed $8$ on Period 2 elements $\ce{C, N, O, F}$).`,
        },
        {
          id: 'chem-10-3-b2',
          heading: '2. Formal Charge vs. Oxidation State and Skeletal Isomer Selection',
          bodyTex: String.raw`When multiple valid octet structures exist (either different connectivities such as $\ce{HCN}$ vs. $\ce{HNC}$ or different bonding arrangements), **formal charge ($\mathrm{FC}$)** evaluates electron distribution by splitting every shared bond equally ($50\%$ to each atom, purely covalent limit):
$$\mathrm{FC} = V - N_{\mathrm{lp}} - \dfrac{1}{2}N_{\mathrm{b}} = V - N_{\mathrm{lp}} - B, \qquad \sum_i \mathrm{FC}_i = q_{\mathrm{total}}$$
where $V$ is the free-atom valence electron count, $N_{\mathrm{lp}}$ is the number of nonbonding electrons, and $B = \dfrac{1}{2}N_{\mathrm{b}}$ is the number of bonds attached to that atom.

Contrast **formal charge** with **oxidation state ($\mathrm{OS}$)**, which represents the opposite purely ionic extreme (assigning *all* electrons of a heteronuclear bond to the more electronegative partner, while still splitting homonuclear bonds equally):
$$\mathrm{OS} = V - N_{\mathrm{lp}} - N_{\mathrm{b,assigned}}, \qquad \sum_i \mathrm{OS}_i = q_{\mathrm{total}}$$
True atomic partial charges $\delta$ almost always lie *between* $\mathrm{FC}$ and $\mathrm{OS}$. For selecting the most plausible Lewis structure or skeletal isomer:
1. **Minimize magnitudes $|\mathrm{FC}|$** (all zeros is ideal).
2. **Place negative formal charges on the more electronegative atoms** and positive formal charges on less electronegative atoms.
3. **Avoid adjacent like-sign formal charges** ($++$ or $--$ on bonded neighbors).`,
        },
        {
          id: 'chem-10-3-b3',
          heading: '3. Resonance Hybrids, Fractional Bond Orders, and Delocalization Energy',
          bodyTex: String.raw`Whenever two or more valid Lewis structures have **identical atomic positions** and differ *only* in the placement of $\pi$ bonding pairs and lone pairs, those drawings are **resonance contributors** (connected by a double-headed arrow $\longleftrightarrow$). Crucially, the molecule does **not** flip back and forth between contributors; rather, its true quantum ground state is a single stationary superposition called the **resonance hybrid**, whose energy is strictly lower than any individual contributor by the **resonance stabilization energy (RSE)**.

For $k$ **equivalent** resonance contributors (such as $\ce{O3}$ with $k = 2$, $\ce{CO3^{2-}}$ and $\ce{NO3^-}$ with $k = 3$, or benzene $\ce{C6H6}$ with $k = 2$ Kekulé structures), every symmetry-equivalent bond has the exact same experimental length and fractional **average bond order**:
$$\mathrm{BO}_{\mathrm{avg}} = \dfrac{\text{total shared electron pairs across equivalent bonds}}{\text{number of equivalent bond positions}}$$
For example, ozone ($\ce{O3}$) has two equal $\ce{O-O}$ bonds of length $127.8\;\mathrm{pm}$ (intermediate between single $\ce{O-O}$ $148\;\mathrm{pm}$ and double $\ce{O=O}$ $121\;\mathrm{pm}$) with $\mathrm{BO}_{\mathrm{avg}} = \dfrac{3}{2} = 1.50$. For **non-equivalent** contributors (such as $\ce{SCN^-}$ or $\ce{N2O}$), the hybrid is a weighted average dominated by the contributors with the best formal-charge distribution.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-3-ex1',
          number: '10.3.1',
          title: 'Dominant Resonance Contributors of Thiocyanate ($\\ce{SCN^-}$) and Nitrous Oxide ($\\ce{N2O}$)',
          promptTex: String.raw`(a) Write the three linear octet resonance structures of $\ce{SCN^-}$ ($16\;\mathrm{e^-}$), compute every formal charge, and rank their relative weights ($\chi_{\ce{N}} = 3.04 > \chi_{\ce{S}} = 2.58$). (b) Explain why nitrous oxide adopts the asymmetric connectivity $\ce{N-N-O}$ rather than symmetric $\ce{N-O-N}$.`,
          stepsNote: String.raw`Assign $V_{\ce{S}} = 6$, $V_{\ce{C}} = 4$, $V_{\ce{N}} = 5$, $V_{\ce{O}} = 6$, and verify that $\sum \mathrm{FC}_i = q$ for every drawing.`,
          solutionTex: String.raw`**(a) Thiocyanate ($\ce{SCN^-}$, $q = -1$):**
- **Contributor I ($\ce{S=C=N}$):** $2$ lone pairs on $\ce{S}$, $2$ on $\ce{N}$.
  $$\mathrm{FC}(\ce{S}) = 6 - 4 - 2 = 0, \quad \mathrm{FC}(\ce{C}) = 4 - 0 - 4 = 0, \quad \mathrm{FC}(\ce{N}) = 5 - 4 - 2 = -1$$
- **Contributor II ($\ce{S-C#N}$):** $3$ lone pairs on $\ce{S}$, $1$ on $\ce{N}$.
  $$\mathrm{FC}(\ce{S}) = 6 - 6 - 1 = -1, \quad \mathrm{FC}(\ce{C}) = 0, \quad \mathrm{FC}(\ce{N}) = 5 - 2 - 3 = 0$$
- **Contributor III ($\ce{S#C-N}$):** $1$ lone pair on $\ce{S}$, $3$ on $\ce{N}$.
  $$\mathrm{FC}(\ce{S}) = 6 - 2 - 3 = +1, \quad \mathrm{FC}(\ce{C}) = 0, \quad \mathrm{FC}(\ce{N}) = 5 - 6 - 1 = -2$$
**Ranking:** **I** (best: minimal $|\mathrm{FC}|$ with $-1$ on more electronegative $\ce{N}$) $>$ **II** (close second: minimal $|\mathrm{FC}|$, explaining why $\ce{SCN^-}$ acts as an ambident ligand binding hard metals via $\ce{N}$ and soft metals via $\ce{S}$) $\gg$ **III** (minor: large charge separation $+1$ and $-2$).

**(b) Connectivity of $\ce{N2O}$ ($16\;\mathrm{e^-}$):**
- Asymmetric $\ce{N-N-O}$ allows two low-charge contributors: $\ce{N#N^{+}-O^{-}}$ ($\mathrm{FC}: 0, +1, -1$, negative charge on $\ce{O}$.) and $\ce{N^{-}=N^{+}=O}$ ($\mathrm{FC}: -1, +1, 0$).
- Symmetric $\ce{N=O^{2+}=N}$ forces $\mathrm{FC}(\ce{O}) = 6 - 0 - 4 = +2$ on the *most* electronegative atom and $-1$ on each $\ce{N}$, making $\ce{N-O-N}$ severely unstable.`,
        },
        {
          id: 'chem-10-3-ex2',
          number: '10.3.2',
          title: 'Equivalent Resonance Hybrid of Nitrate ($\\ce{NO3^-}$)',
          promptTex: String.raw`Draw the three equivalent resonance structures of the nitrate ion $\ce{NO3^-}$, verify the formal charges on every atom, and compute the average $\ce{N-O}$ bond order and average formal charge per oxygen atom.`,
          stepsNote: String.raw`Count $N_{\mathrm{val}} = 5 + 3(6) + 1 = 24\;\mathrm{e^-}$; nitrogen is a Period 2 atom and *must* obey the strict $8$-electron octet.`,
          solutionTex: String.raw`With $24$ valence electrons around central $\ce{N}$ ($3$ single bonds use $6\;\mathrm{e^-}$, leaving $18\;\mathrm{e^-}$ to fill the three oxygen octets), $\ce{N}$ has only $6\;\mathrm{e^-}$, so one oxygen lone pair is promoted to form one $\ce{N=O}$ double bond and two $\ce{N-O}$ single bonds. Three equivalent resonance structures place the double bond on each of the three oxygens in turn.

In each contributor:
$$\mathrm{FC}(\ce{N}) = 5 - 0 - 4 = +1, \qquad \mathrm{FC}(\ce{O}_{\text{double}}) = 6 - 4 - 2 = 0, \qquad \mathrm{FC}(\ce{O}_{\text{single}}) = 6 - 6 - 1 = -1$$
Check sum: $+1 + 0 + (-1) + (-1) = -1$.

In the true **resonance hybrid**:
$$\mathrm{BO}_{\mathrm{avg}}(\ce{N-O}) = \dfrac{2 + 1 + 1}{3} = \dfrac{4}{3} \approx 1.33, \qquad \mathrm{FC}_{\mathrm{avg}}(\ce{O}) = \dfrac{0 + (-1) + (-1)}{3} = -\dfrac{2}{3}$$
Experimentally, all three $\ce{N-O}$ bonds in $\ce{NO3^-}$ are identically $124\;\mathrm{pm}$ long (shorter than single $\ce{N-O}$ at $140\;\mathrm{pm}$, longer than double $\ce{N=O}$ at $120\;\mathrm{pm}$).`,
        },
        {
          id: 'chem-10-3-ex3',
          number: '10.3.3',
          title: 'Contrasting Formal Charge vs. Oxidation State in $\\ce{CO2}$, $\\ce{NH4^+}$, and $\\ce{ClO4^-}$',
          promptTex: String.raw`Compute both the **formal charge** and the **oxidation state** of the central atom in (a) $\ce{CO2}$ ($\ce{O=C=O}$), (b) $\ce{NH4^+}$, and (c) the octet-compliant structure of $\ce{ClO4^-}$ (four $\ce{Cl-O}$ single bonds) vs. its minimized-formal-charge structure (three $\ce{Cl=O}$ double bonds and one $\ce{Cl-O}$ single bond).`,
          stepsNote: String.raw`Formal charge splits every bond equally ($50\%$ each); oxidation state awards all shared electrons of a heteronuclear bond to the more electronegative atom ($\chi_{\ce{O}} > \chi_{\ce{Cl}} > \chi_{\ce{N}} > \chi_{\ce{C}} > \chi_{\ce{H}}$).`,
          solutionTex: String.raw`1. **$\ce{CO2}$ ($\ce{O=C=O}$):**
   - $\mathrm{FC}(\ce{C}) = 4 - 0 - 4 = 0$; $\mathrm{FC}(\ce{O}) = 6 - 4 - 2 = 0$.
   - $\mathrm{OS}(\ce{C}) = 4 - 0 - 0 = +4$ (all $8$ bonding electrons assigned to more electronegative $\ce{O}$); $\mathrm{OS}(\ce{O}) = -2$.
2. **$\ce{NH4^+}$ (four $\ce{N-H}$ single bonds):**
   - $\mathrm{FC}(\ce{N}) = 5 - 0 - 4 = +1$; $\mathrm{FC}(\ce{H}) = 1 - 0 - 1 = 0$.
   - $\mathrm{OS}(\ce{N}) = 5 - 0 - 8 = -3$ (all $8$ bonding electrons assigned to more electronegative $\ce{N}$); $\mathrm{OS}(\ce{H}) = +1$.
   (Notice that the true positive charge of $\ce{NH4^+}$ resides mostly on the four hydrogens, *not* solely on nitrogen.)
3. **$\ce{ClO4^-}$:**
   - Octet single-bonded structure: $\mathrm{FC}(\ce{Cl}) = 7 - 0 - 4 = +3$, each $\mathrm{FC}(\ce{O}) = -1$.
   - Three-double-bond structure: $\mathrm{FC}(\ce{Cl}) = 7 - 0 - 7 = 0$, three $\mathrm{FC}(\ce{O}) = 0$, one $\mathrm{FC}(\ce{O}) = -1$.
   - In **both** structures, $\mathrm{OS}(\ce{Cl}) = +7$ and $\mathrm{OS}(\ce{O}) = -2$, proving that oxidation state depends solely on elemental electronegativity and stoichiometry, never on which resonance contributor you draw.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-3-pp1',
          number: '10.3.1',
          title: 'Resonance Bond Order and Formal Charge in Carbonate ($\\ce{CO3^{2-}}$)',
          difficulty: 'Foundational',
          promptTex: String.raw`Draw the three equivalent resonance contributors of the carbonate ion $\ce{CO3^{2-}}$ and compute (a) the average $\ce{C-O}$ bond order and (b) the average formal charge on each oxygen atom.`,
          hintTex: String.raw`Count $N_{\mathrm{val}} = 4 + 3(6) + 2 = 24\;\mathrm{e^-}$ and average $1$ double bond + $2$ single bonds across $3$ equivalent $\ce{C-O}$ positions.`,
          solutionTex: String.raw`Each contributor has central $\ce{C}$ ($\mathrm{FC} = 0$) bonded to one $\ce{=O}$ ($\mathrm{FC} = 0$) and two $\ce{-O^-}$ ($\mathrm{FC} = -1$). Averaging over the $3$ equivalent resonance structures:
$$\mathrm{BO}_{\mathrm{avg}}(\ce{C-O}) = \dfrac{2 + 1 + 1}{3} = \dfrac{4}{3}, \qquad \mathrm{FC}_{\mathrm{avg}}(\ce{O}) = \dfrac{0 + (-1) + (-1)}{3} = -\dfrac{2}{3}$$`,
        },
        {
          id: 'chem-10-3-pp2',
          number: '10.3.2',
          title: 'Cyanate ($\\ce{OCN^-}$) vs. Fulminate ($\\ce{CNO^-}$): Why Fulminates Explode',
          difficulty: 'Standard',
          promptTex: String.raw`Cyanate ($\ce{O-C-N^-}$) and fulminate ($\ce{C-N-O^-}$) are structural isomers with $16$ valence electrons. Draw the best octet resonance structure for each isomer, compute all formal charges, and explain why heavy-metal fulminates (such as $\ce{Hg(CNO)2}$) are shock-sensitive explosives whereas cyanates are stable.`,
          hintTex: String.raw`Check $\mathrm{FC}$ on the three-bond-plus-single-bond and two-double-bond arrangements for both $\ce{O-C-N}$ and $\ce{C-N-O}$.`,
          solutionTex: String.raw`- **Cyanate ($\ce{O-C-N^-}$):** Dominant contributors are $\ce{O^{-}-C#N}$ ($\mathrm{FC}: -1, 0, 0$, negative charge on most electronegative $\ce{O}$.) and $\ce{O=C=N^{-}}$ ($\mathrm{FC}: 0, 0, -1$). Both have minimal charges and zero positive formal charges.
- **Fulminate ($\ce{C-N-O^-}$):** The best possible octet structure is $\ce{C^{-}=N^{+}=O^{-}}$ ($\mathrm{FC}: -1, +1, -1$) or $\ce{C#N^{+}-O^{-}}$? Wait: check $\ce{[:C#N-O:]^-}$: $\mathrm{FC}(\ce{C}) = 4 - 2 - 3 = -1$, $\mathrm{FC}(\ce{N}) = 5 - 0 - 4 = +1$, $\mathrm{FC}(\ce{O}) = 6 - 6 - 1 = -1$ (same triple-charge separation: $-1, +1, -1$), and $\ce{C^{2-}-N^{+}=O}$ puts $-2$ on carbon. Every fulminate contributor carries three nonzero formal charges including a $-1$ or $-2$ on low-electronegativity carbon, resulting in high thermodynamic instability that detonates exothermically into $\ce{CO}$ and $\ce{N2}$.`,
        },
        {
          id: 'chem-10-3-pp3',
          number: '10.3.3',
          title: 'Quantifying Benzene’s Experimental Resonance Stabilization Energy',
          difficulty: 'Derivation',
          promptTex: String.raw`The catalytic hydrogenation of cyclohexene ($\ce{C6H10 + H2 -> C6H12}$, one localized $\ce{C=C}$ bond) has $\Delta_{\mathrm{r}} H^\circ = -120\;\mathrm{kJ\cdot mol^{-1}}$, whereas complete hydrogenation of benzene ($\ce{C6H6 + 3 H2 -> C6H12}$) has $\Delta_{\mathrm{r}} H^\circ = -208\;\mathrm{kJ\cdot mol^{-1}}$. Using a Hess's-law energy diagram, compute the experimental **resonance stabilization energy (RSE)** of benzene relative to a hypothetical localized cyclohexatriene Kekulé ring.`,
          hintTex: String.raw`Multiply the single-double-bond hydrogenation enthalpy by $3$ to estimate localized cyclohexatriene, then take the difference from experimental benzene.`,
          solutionTex: String.raw`If benzene were a localized $1,3,5$-cyclohexatriene with three independent $\ce{C=C}$ double bonds, hydrogenating it to cyclohexane would release:
$$\Delta H^\circ_{\mathrm{hyp}}(\text{cyclohexatriene}) = 3 \times (-120\;\mathrm{kJ\cdot mol^{-1}}) = -360\;\mathrm{kJ\cdot mol^{-1}}$$
Because both hypothetical cyclohexatriene and real benzene hydrogenate to the exact same product ($\ce{C6H12}$), the energy difference between them is:
$$\mathrm{RSE}(\ce{C6H6}) = \Delta H^\circ_{\mathrm{exp}} - \Delta H^\circ_{\mathrm{hyp}} = -208 - (-360) = +152\;\mathrm{kJ\cdot mol^{-1}}$$
Thus delocalizing the six $\pi$ electrons symmetrically across all six ring carbons ($\mathrm{BO}_{\mathrm{avg}} = \dfrac{3}{2} = 1.50$, uniform $\ce{C-C}$ length $139\;\mathrm{pm}$) stabilizes benzene by **$152\;\mathrm{kJ\cdot mol^{-1}}$**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Formal Charge and Sum Rule',
          formulaTex: String.raw`\mathrm{FC} = V - N_{\mathrm{lp}} - \dfrac{1}{2}N_{\mathrm{b}}, \qquad \sum_i \mathrm{FC}_i = q`,
          conditionNote: String.raw`Splits shared bonds equally; minimize $|\mathrm{FC}|$ and put negative $\mathrm{FC}$ on high-$\chi$ atoms.`,
        },
        {
          name: 'Average Resonance Bond Order',
          formulaTex: String.raw`\mathrm{BO}_{\mathrm{avg}} = \dfrac{\sum_{\text{equiv. bonds}} \mathrm{BO}_j}{N_{\text{equiv. bonds}}}`,
          conditionNote: String.raw`Applies to symmetry-equivalent resonance hybrids ($\ce{O3}: \dfrac{3}{2}$, $\ce{NO3^-}, \ce{CO3^{2-}}: \dfrac{4}{3}$).`,
        },
        {
          name: 'Resonance Stabilization Energy',
          formulaTex: String.raw`\mathrm{RSE} = E(\text{best localized contributor}) - E(\text{true hybrid}) > 0`,
          conditionNote: String.raw`Measured experimentally via hydrogenation or combustion calorimetry (e.g., $152\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{C6H6}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Imagining that a molecule oscillates rapidly back and forth between resonance structures; a resonance hybrid is a single static quantum state with uniform intermediate bonds.`,
        String.raw`Moving atomic nuclei when drawing resonance contributors; moving atoms produces **structural isomers** or **tautomers**, *never* resonance structures.`,
        String.raw`Giving Period 2 atoms ($\ce{C, N, O, F}$) $10$ valence electrons to eliminate formal charges (such as drawing five bonds to nitrogen in $\ce{NO3^-}$ or $\ce{HNO3}$); Period 2 elements have only four valence orbitals ($2s, 2p_x, 2p_y, 2p_z$) and *never* exceed $8$ electrons.`,
        String.raw`Attaching acidic hydrogens directly to the central nonmetal in oxoacids like $\ce{HNO3}$ or $\ce{H2SO4}$ instead of bonding them to oxygen ($\ce{O-H}$).`,
      ],
    },
    {
      id: 'chem-10-4',
      chapterNumber: 10,
      sectionCode: '10.4',
      title: 'Exceptions to the Octet Rule: Electron-Deficient, Odd-Electron, and Hypercoordinate Species',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-10-3'],
      learningObjectives: [
        String.raw`Recognize **electron-deficient** molecules ($\ce{BeCl2}$, $\ce{BF3}$, $\ce{AlCl3}$) and explain how they relieve electron deficiency via Lewis acid-base adduct formation, dimerization, or partial $\pi$ back-donation.`,
        String.raw`Construct Lewis structures for **odd-electron free radicals** ($\ce{NO}$, $\ce{NO2}$, $\ce{ClO2}$, $\ce{OH}$), identify where the unpaired electron resides via formal charge, and explain radical paramagnetism and dimerization ($2\ce{NO2 <=> N2O4}$).`,
        String.raw`Draw and interpret **hypercoordinate (expanded-valence)** Period 3+ molecules and oxoanions ($\ce{PCl5}$, $\ce{SF6}$, $\ce{XeF4}$, $\ce{I3^-}$, $\ce{SO4^{2-}}$, $\ce{PO4^{3-}}$).`,
        String.raw`Explain the modern quantum resolution of hypercoordination: why $3d$ orbital participation is minimal and how **three-center four-electron ($3\mathrm{c}\text{-}4\mathrm{e}$)** ionic resonance satisfies the octet rule while explaining why $\ce{SF6}$ exists whereas $\ce{SH6}$ and $\ce{NF5}$ do not.`,
      ],
      overviewTex: String.raw`Although the octet rule governs most main-group chemistry, three important families of stable molecules deviate from $8$ electrons around the central atom: **electron-deficient** compounds of Groups $2$ and $13$, **odd-electron free radicals**, and **hypercoordinate** Period $3$ and heavier compounds with $5$, $6$, or $7$ ligands. Understanding *why* each exception occurs connects classical Lewis structures directly to modern molecular-orbital and steric bonding principles.`,
      lectureBlocks: [
        {
          id: 'chem-10-4-b1',
          heading: '1. Electron-Deficient Molecules, Adducts, and Partial $\\pi$ Back-Donation',
          bodyTex: String.raw`Compounds of beryllium ($\ce{BeH2}$, $\ce{BeCl2}$: $4\;\mathrm{e^-}$ around $\ce{Be}$) and Group $13$ ($\ce{BH3}$, $\ce{BF3}$, $\ce{AlCl3}$: $6\;\mathrm{e^-}$ around $\ce{B}$ or $\ce{Al}$) carry an empty valence $p$ orbital and fewer than $8$ electrons on the central atom.

In $\ce{BF3}$, promoting a fluorine lone pair to form $\ce{F^{+}=B^{-}(F)2}$ would complete boron's octet, yet it places a $+1$ formal charge on the single most electronegative element in the periodic table ($\chi_{\ce{F}} = 3.98$) and $-1$ on boron ($\chi_{\ce{B}} = 2.04$). Consequently, the sextet structure with zero formal charges is the primary contributor, while minor $\pi$ back-donation contributors shorten the experimental $\ce{B-F}$ bond from the single-bond sum ($141\;\mathrm{pm}$) to $131\;\mathrm{pm}$.

Because of their empty valence orbital, electron-deficient molecules are potent **Lewis acids** that aggressively complete their octets in three ways:
1. **Donor-acceptor adducts:** $\ce{BF3 + :NH3 -> F3B^{-}-N^{+}H3}$ and $\ce{BF3 + F^- -> BF4^-}$.
2. **Halide-bridged dimerization:** $2\ce{AlCl3 -> Al2Cl6}$ (using chlorine lone pairs as bridges).
3. **Electron-deficient $3\mathrm{c}\text{-}2\mathrm{e}$ dimerization:** $2\ce{BH3 -> B2H6}$ (diborane, with two $\ce{B-H-B}$ bridges).`,
        },
        {
          id: 'chem-10-4-b2',
          heading: '2. Odd-Electron Free Radicals, Paramagnetism, and Dimerization',
          bodyTex: String.raw`Any species with an **odd** total number of valence electrons cannot pair every electron into octets and must retain at least one **unpaired electron**, making it a paramagnetic **free radical**:
- **Nitric oxide ($\ce{NO}$, $11\;\mathrm{e^-}$):** Placing the $7$-electron incomplete octet on less electronegative nitrogen ($\ce{:\!\dot{N}=O:}$ with two lone pairs on $\ce{O}$) gives $\mathrm{FC}(\ce{N}) = 0$ and $\mathrm{FC}(\ce{O}) = 0$, whereas putting $7\;\mathrm{e^-}$ on $\ce{O}$ produces unfavorable charges.
- **Nitrogen dioxide ($\ce{NO2}$, $17\;\mathrm{e^-}$):** Two resonance structures place the unpaired electron on central $\ce{N}$ ($\mathrm{FC}(\ce{N}) = +1$, one $\ce{=O}$ with $0$, one $\ce{-O^-}$ with $-1$). Because the radical electron sits on $\ce{N}$, two brown paramagnetic $\ce{NO2}$ molecules readily couple their unpaired spins to form colorless diamagnetic dinitrogen tetroxide with a weak $\ce{N-N}$ bond ($D \approx 57\;\mathrm{kJ\cdot mol^{-1}}$):
$$2\ce{NO2(g) <=> N2O4(g)} \qquad \Delta H^\circ = -57.2\;\mathrm{kJ\cdot mol^{-1}}$$
- **Chlorine dioxide ($\ce{ClO2}$, $19\;\mathrm{e^-}$) and hydroxyl radical ($\ce{\cdot OH}$, $7\;\mathrm{e^-}$):** Key atmospheric and industrial oxidants whose high reactivity stems from the thermodynamic drive to pair the lone radical electron.`,
        },
        {
          id: 'chem-10-4-b3',
          heading: '3. Hypercoordinate Species: Expanded Octets vs. $3\\mathrm{c}\\text{-}4\\mathrm{e}$ Ionic Resonance',
          bodyTex: String.raw`Elements from **Period 3 and below** ($\ce{P, S, Cl, Br, I, Xe}$) routinely bond to $5$, $6$, or $7$ electronegative ligands ($\ce{PCl5}$, $\ce{SF6}$, $\ce{ClF3}$, $\ce{XeF4}$, $\ce{I3^-}$, $\ce{IF7}$) and form oxoanions ($\ce{PO4^{3-}}$, $\ce{SO4^{2-}}$, $\ce{ClO4^-}$) often drawn with $10$, $12$, or $14$ formal electrons around the central atom.

Why can phosphorus form $\ce{PF5}$ and sulfur form $\ce{SF6}$, whereas nitrogen cannot form $\ce{NF5}$ and oxygen cannot form $\ce{OF6}$? Older textbooks blamed "available empty $3d$ orbitals" on Period $3$ atoms, but modern *ab initio* quantum calculations prove that **$3d$ orbitals sit far too high in energy** to hybridize significantly ($d$-orbital occupancy in $\ce{SF6}$ is less than $0.15\;\mathrm{e^-}$). Instead, two real physical factors explain hypercoordination:
1. **Atomic size (steric clearance):** Larger Period $3$+ atoms ($r_{\mathrm{cov}}(\ce{P}) = 107\;\mathrm{pm}$ vs. $r_{\mathrm{cov}}(\ce{N}) = 71\;\mathrm{pm}$) physically accommodate $5$ or $6$ ligands without catastrophic ligand-ligand repulsion.
2. **Three-center four-electron ($3\mathrm{c}\text{-}4\mathrm{e}$) bonding and ionic resonance:** A linear $\ce{F-Xe-F}$ or $\ce{I-I-I^-}$ unit uses *only* a single central $p$ orbital ($2\;\mathrm{e^-}$) and two ligand orbitals ($2\;\mathrm{e^-}$), described in Lewis language as an octet-compliant resonance hybrid of two ionic structures:
$$[\ce{F-Xe^+}\;\;\ce{F^-}] \longleftrightarrow [\ce{F^-}\;\;\ce{Xe^+-F}]$$
Each $\ce{Xe-F}$ bond has **bond order $\dfrac{1}{2}$**, which immediately explains two crucial facts: (i) hypercoordinate bonds are **longer and weaker** than normal single bonds, and (ii) hypercoordinate molecules require **strongly electronegative peripheral ligands** ($\ce{F, O, Cl}$) that stabilize the negative charge ($\ce{SF6}$ is thermodynamically highly stable, whereas $\ce{SH6}$ does not exist). For drawing VSEPR geometries, the standard expanded-octet Lewis structure remains a fast, reliable bookkeeping tool, while $3\mathrm{c}\text{-}4\mathrm{e}$ resonance captures the true quantum electron distribution.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-4-ex1',
          number: '10.4.1',
          title: 'Incomplete Octet vs. $\\pi$ Back-Donation in $\\ce{BF3}$ and Adduct Formation',
          promptTex: String.raw`Draw both the sextet Lewis structure of $\ce{BF3}$ and one double-bonded octet resonance contributor $\ce{F2B=F}$. Compute all formal charges, predict which contributor dominates, and explain what happens to the $\ce{B-F}$ bond length when $\ce{BF3}$ reacts with $\ce{F^-}$ to form tetrahedral $\ce{BF4^-}$.`,
          stepsNote: String.raw`Compare $\chi_{\ce{F}} = 3.98$ against $\chi_{\ce{B}} = 2.04$ and check whether $\pi$ back-donation can still occur once boron's empty $2p$ orbital is filled in $\ce{BF4^-}$.`,
          solutionTex: String.raw`1. **Sextet structure ($\ce{BF3}$ with three single bonds):**
$$\mathrm{FC}(\ce{B}) = 3 - 0 - 3 = 0, \qquad \mathrm{FC}(\ce{F}) = 7 - 6 - 1 = 0$$
2. **Double-bonded octet contributor ($\ce{F2B^{-}=F^{+}}$):**
$$\mathrm{FC}(\ce{B}) = 3 - 0 - 4 = -1, \qquad \mathrm{FC}(\ce{F}_{\text{double}}) = 7 - 4 - 2 = +1, \qquad \mathrm{FC}(\ce{F}_{\text{single}}) = 0$$
3. **Dominance and bond-length shift:** Putting $+1$ on fluorine ($\chi = 3.98$) makes the double-bonded contributors minor ($\sim 10$ to $15\%$ weight each), yet enough to impart partial double-bond character and contract $\ce{B-F}$ in planar $\ce{BF3}$ to **$131\;\mathrm{pm}$**. When $\ce{F^-}$ donates a lone pair into boron's empty $2p$ orbital to form $\ce{BF4^-}$, $\pi$ back-donation shuts off completely and the $\ce{B-F}$ bonds **lengthen** from $131\;\mathrm{pm}$ to **$139\;\mathrm{pm}$**.`,
        },
        {
          id: 'chem-10-4-ex2',
          number: '10.4.2',
          title: 'Lewis Structure, Formal Charges, and Dimerization of $\\ce{NO2}$',
          promptTex: String.raw`Draw the two equivalent resonance structures of the radical $\ce{NO2}$ ($17\;\mathrm{e^-}$), verify all formal charges, and show how two $\ce{NO2}$ molecules pair up to form $\ce{N2O4}$. Why does $\ce{NO2}$ form an $\ce{N-N}$ bond rather than an $\ce{O-O}$ peroxide bridge?`,
          stepsNote: String.raw`Distribute $17$ electrons so both oxygens have full octets and central nitrogen carries the single odd electron ($7\;\mathrm{e^-}$).`,
          solutionTex: String.raw`1. **Valence electrons:** $N_{\mathrm{val}} = 5 + 2(6) = 17\;\mathrm{e^-}$.
2. **Resonance contributors:** Central $\ce{N}$ forms one double bond ($\ce{=O}$ with $2$ lone pairs), one single bond ($\ce{-O}$ with $3$ lone pairs), and retains $1$ unpaired electron:
$$\mathrm{FC}(\ce{N}) = 5 - 1 - 3 = +1, \qquad \mathrm{FC}(\ce{O}_{\text{double}}) = 0, \qquad \mathrm{FC}(\ce{O}_{\text{single}}) = -1$$
(Sum $= +1 + 0 - 1 = 0$.)
3. **Dimerization to $\ce{N2O4}$:** Because the unpaired spin density sits primarily on the nitrogen atom of each $\ce{NO2}$ monomer (verified by EPR spectroscopy), head-to-head overlap of two $\ce{N}$ radical electrons forms a planar $\ce{O2N-NO2}$ dimer in which every $\ce{N}$ and $\ce{O}$ atom achieves a complete octet, eliminating paramagnetism.`,
        },
        {
          id: 'chem-10-4-ex3',
          number: '10.4.3',
          title: 'Octet-Compliant Ionic Resonance vs. Minimized-FC Structures of $\\ce{SO4^{2-}}$ and $\\ce{SF6}$',
          promptTex: String.raw`Compare the octet-compliant structure and the expanded-octet (minimized formal charge) structure for (a) sulfate $\ce{SO4^{2-}}$ and (b) sulfur hexafluoride $\ce{SF6}$. How do experimental bond lengths and modern $3\mathrm{c}\text{-}4\mathrm{e}$ calculations reconcile both pictures?`,
          stepsNote: String.raw`Compute $\mathrm{FC}(\ce{S})$ and $\mathrm{FC}(\ce{O})$ in each $\ce{SO4^{2-}}$ drawing, and write the $\mathrm{S^{2+}(F^-)_2 F_4}$ ionic resonance representation of $\ce{SF6}$.`,
          solutionTex: String.raw`**(a) Sulfate ($\ce{SO4^{2-}}$, $32\;\mathrm{e^-}$):**
- **Octet-compliant single-bonded structure:** $\mathrm{FC}(\ce{S}) = 6 - 0 - 4 = +2$, all four $\mathrm{FC}(\ce{O}) = -1$.
- **Expanded-octet double-bonded resonance ($6$ contributors with two $\ce{S=O}$ and two $\ce{S-O}$):** $\mathrm{FC}(\ce{S}) = 6 - 0 - 6 = 0$, two $\mathrm{FC}(\ce{O}) = 0$, two $\mathrm{FC}(\ce{O}) = -1$; average bond order $= \dfrac{6}{4} = 1.50$.
- **Modern reconciliation:** Experimentally, $\ce{S-O}$ in $\ce{SO4^{2-}}$ is $149\;\mathrm{pm}$ (much shorter than a single $\ce{S-O}$ bond of $165\;\mathrm{pm}$). Quantum calculations show minimal $3d$ involvement; instead, the shortening comes from strong **electrostatic attraction** between $\ce{S^{\delta+}}$ ($\delta \approx +1.8$) and $\ce{O^{\delta-}}$ ($\delta \approx -0.95$) plus negative hyperconjugation ($p_\pi \to \sigma^*$). Both Lewis pictures capture complementary truths: the octet structure captures the high positive charge on $\ce{S}$, while the minimized-FC drawing captures the strengthened, shortened $\ce{S-O}$ bonds.

**(b) Sulfur hexafluoride ($\ce{SF6}$, $48\;\mathrm{e^-}$):**
In standard Lewis bookkeeping, $\ce{S}$ has $6$ bonds ($12\;\mathrm{e^-}$, $\mathrm{FC} = 0$). In the octet-compliant $3\mathrm{c}\text{-}4\mathrm{e}$ view, $\ce{SF6}$ is a resonance hybrid of $\binom{6}{2} = 15$ ionic structures $\ce{SF4^{2+}(F^-)_2}$ with $\mathrm{FC}(\ce{S}) = +2$ and average covalent bond order $\dfrac{4}{6} = \dfrac{2}{3}$ per $\ce{S-F}$ bond, supplemented by strong ionic attraction.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-4-pp1',
          number: '10.4.1',
          title: 'Classifying Molecules by Octet Category',
          difficulty: 'Foundational',
          promptTex: String.raw`Count the total valence electrons and classify each species as **octet-compliant**, **electron-deficient**, **odd-electron radical**, or **hypercoordinate**: (a) $\ce{BeH2}$, (b) $\ce{NO}$, (c) $\ce{BH4^-}$, (d) $\ce{ICl4^-}$, (e) $\ce{ClO2}$, and (f) $\ce{PF6^-}$.`,
          hintTex: String.raw`Count $N_{\mathrm{val}}$ first; any odd total is automatically a radical, while $\ge 5$ electron domains on a Period 3+ center is hypercoordinate.`,
          solutionTex: String.raw`- (a) $\ce{BeH2}$ ($4\;\mathrm{e^-}$): **electron-deficient** ($4\;\mathrm{e^-}$ on $\ce{Be}$).
- (b) $\ce{NO}$ ($11\;\mathrm{e^-}$): **odd-electron radical**.
- (c) $\ce{BH4^-}$ ($8\;\mathrm{e^-}$): **octet-compliant** (tetrahedral adduct of $\ce{BH3 + H^-}$).
- (d) $\ce{ICl4^-}$ ($36\;\mathrm{e^-}$): **hypercoordinate** ($4$ bonds + $2$ lone pairs $= 12\;\mathrm{e^-}$ around $\ce{I}$).
- (e) $\ce{ClO2}$ ($19\;\mathrm{e^-}$): **odd-electron radical**.
- (f) $\ce{PF6^-}$ ($48\;\mathrm{e^-}$): **hypercoordinate** ($6$ bonds $= 12\;\mathrm{e^-}$ around $\ce{P}$).`,
        },
        {
          id: 'chem-10-4-pp2',
          number: '10.4.2',
          title: 'Lewis Structures and $3\\mathrm{c}\\text{-}4\\mathrm{e}$ Bond Order of $\\ce{XeF2}$, $\\ce{XeO3}$, and $\\ce{I3^-}$',
          difficulty: 'Standard',
          promptTex: String.raw`Draw the Lewis structures (minimized formal charge) of (a) $\ce{XeF2}$, (b) $\ce{XeO3}$, and (c) the triiodide ion $\ce{I3^-}$. Then draw the two octet-compliant $3\mathrm{c}\text{-}4\mathrm{e}$ resonance contributors of $\ce{I3^-}$ and compute its average $\ce{I-I}$ bond order.`,
          hintTex: String.raw`$\ce{Xe}$ has $8$ valence electrons; $\ce{I3^-}$ has $3(7) + 1 = 22\;\mathrm{e^-}$ ($3$ lone pairs on the central $\ce{I}$).`,
          solutionTex: String.raw`- **(a) $\ce{XeF2}$ ($22\;\mathrm{e^-}$):** Central $\ce{Xe}$ has $2$ $\ce{Xe-F}$ single bonds and $3$ lone pairs ($10\;\mathrm{e^-}$ formal, all $\mathrm{FC} = 0$).
- **(b) $\ce{XeO3}$ ($26\;\mathrm{e^-}$):** Central $\ce{Xe}$ has $3$ $\ce{Xe=O}$ double bonds and $1$ lone pair ($14\;\mathrm{e^-}$ formal, all $\mathrm{FC} = 0$; octet-compliant view has $3$ $\ce{Xe-O}$ single bonds with $\mathrm{FC}(\ce{Xe}) = +3$).
- **(c) $\ce{I3^-}$ ($22\;\mathrm{e^-}$):** Central $\ce{I}$ has $2$ single bonds and $3$ lone pairs ($\mathrm{FC}(\ce{I}_{\mathrm{center}}) = 7 - 6 - 2 = -1$, terminal $\mathrm{FC} = 0$). In the octet-compliant $3\mathrm{c}\text{-}4\mathrm{e}$ resonance hybrid $[\ce{I-I}\;\;\ce{I^-}] \longleftrightarrow [\ce{I^-}\;\;\ce{I-I}]$, one bonding pair is shared across two $\ce{I-I}$ links, giving $\mathrm{BO}_{\mathrm{avg}} = \dfrac{1}{2} = 0.50$ (explaining why $\ce{I-I}$ in $\ce{I3^-}$ is $292\;\mathrm{pm}$ vs. $267\;\mathrm{pm}$ in $\ce{I2}$).`,
        },
        {
          id: 'chem-10-4-pp3',
          number: '10.4.3',
          title: 'Why $\\ce{PF5}$ and $\\ce{SF6}$ Exist Whereas $\\ce{NF5}$ and $\\ce{SH6}$ Do Not',
          difficulty: 'Derivation',
          promptTex: String.raw`Using steric radius arguments and the $3\mathrm{c}\text{-}4\mathrm{e}$ ionic resonance model, give a rigorous physical explanation for why (a) $\ce{PF5}$ is stable while $\ce{NF5}$ has never been isolated, and (b) $\ce{SF6}$ is extraordinarily inert while $\ce{SH6}$ is thermodynamically unstable toward $\ce{H2S + 2 H2}$.`,
          hintTex: String.raw`Compare $r_{\mathrm{cov}}(\ce{N}) = 71\;\mathrm{pm}$ vs. $r_{\mathrm{cov}}(\ce{P}) = 107\;\mathrm{pm}$ for (a), and compare $\chi_{\ce{F}} = 3.98$ vs. $\chi_{\ce{S}} = 2.58$ vs. $\chi_{\ce{H}} = 2.20$ for (b).`,
          solutionTex: String.raw`**(a) $\ce{PF5}$ vs. $\ce{NF5}$:**
Nitrogen ($r_{\mathrm{cov}} = 71\;\mathrm{pm}$) is too compact to surround with five fluorine atoms ($r_{\mathrm{cov}} = 60\;\mathrm{pm}$) without severe $\ce{F\cdots F}$ Pauli repulsion. Moreover, $\chi_{\ce{N}} = 3.04$ is so high that forming the $\ce{N^{+}}$ core required by $3\mathrm{c}\text{-}4\mathrm{e}$ ionic resonance $[\ce{NF4^+ F^-}]$ is energetically unfavorable compared to decomposing into $\ce{NF3 + F2}$. Larger, less electronegative phosphorus ($r_{\mathrm{cov}} = 107\;\mathrm{pm}$, $\chi_{\ce{P}} = 2.19$) easily stabilizes the $\ce{P^{\delta+}}$ core and clears steric crowding.

**(b) $\ce{SF6}$ vs. $\ce{SH6}$:**
In the $3\mathrm{c}\text{-}4\mathrm{e}$ model, peripheral ligands *must* withdraw electron density to stabilize the terminal negative charges in $\ce{SX4^{2+}(X^-)_2}$. Fluorine ($\chi = 3.98 \gg \chi_{\ce{S}} = 2.58$) strongly stabilizes $\ce{F^-}$ and contracts sulfur's valence orbitals, making $\ce{SF6}$ strongly exothermic ($\Delta_f H^\circ = -1220\;\mathrm{kJ\cdot mol^{-1}}$). Hydrogen ($\chi = 2.20 < \chi_{\ce{S}} = 2.58$) is *less* electronegative than sulfur and cannot stabilize $\ce{H^-}$ against $\ce{S^{2+}}$, so $\ce{SH6}$ has no stable bound minimum.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Three-Center Four-Electron ($3\\mathrm{c}\\text{-}4\\mathrm{e}$) Bond Order',
          formulaTex: String.raw`\mathrm{BO}_{3\mathrm{c}\text{-}4\mathrm{e}} = \dfrac{1}{2}`,
          conditionNote: String.raw`Linear $\ce{X-A-X}$ resonance $[\ce{X-A}\;\;\ce{X^-}] \leftrightarrow [\ce{X^-}\;\;\ce{A-X}]$ uses only $s$ and $p$ orbitals (no $d$ orbitals required).`,
        },
        {
          name: 'Period 2 Strict Octet Ceiling',
          formulaTex: String.raw`N_{\text{valence}}(\text{Period 2 atom}) \le 8`,
          conditionNote: String.raw`Applies unconditionally to $\ce{C, N, O, F}$ (only four valence orbitals: $2s, 2p_x, 2p_y, 2p_z$).`,
        },
        {
          name: 'Electron-Deficient Adduct Stabilization',
          formulaTex: String.raw`\ce{BX3}\;(6\;\mathrm{e^-}) + \ce{:L} \longrightarrow \ce{X3B^{-}-L^{+}}\;(8\;\mathrm{e^-})`,
          conditionNote: String.raw`Fills boron's vacant $2p$ orbital, changing geometry from trigonal planar to tetrahedral.`,
        },
      ],
      commonMistakes: [
        String.raw`Explaining $\ce{SF6}$ or $\ce{PCl5}$ solely by "$sp^3d^2$ hybridization using sulfur's $3d$ orbitals"; quantum calculations show $3d$ involvement is negligible, and $3\mathrm{c}\text{-}4\mathrm{e}$ ionic resonance plus atomic size are the real physical drivers.`,
        String.raw`Forcing $\ce{BF3}$ into a double-bonded structure as the main contributor; the $+1$ formal charge on fluorine makes the sextet structure dominant with only partial $\pi$ back-donation.`,
        String.raw`Placing the unpaired electron of $\ce{NO}$ or $\ce{NO2}$ on the more electronegative oxygen atom instead of nitrogen; formal charge minimization puts the odd electron on $\ce{N}$.`,
        String.raw`Assuming every Period 3+ central atom *must* expand its octet; species like $\ce{H2S}$, $\ce{PH3}$, and $\ce{PCl3}$ obey the standard octet completely.`,
      ],
    },
    {
      id: 'chem-10-5',
      chapterNumber: 10,
      sectionCode: '10.5',
      title: 'VSEPR Theory, Three-Dimensional Molecular Geometry, Bent’s Rule, and Dipole Moments',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-4'],
      toolConnections: [
        {
          pageId: 'molecular-geometry',
          label: 'Molecular Geometry & Dipole Explorer',
          context: 'Manipulate 3D AX_mE_n VSEPR shapes, dipole vectors, and point-group symmetry.',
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
        String.raw`Determine the **steric number** ($\mathrm{SN} = m + n$), **electron-domain geometry**, and **molecular geometry** across all $\mathrm{AX}_m\mathrm{E}_n$ families from $\mathrm{SN} = 2$ through $\mathrm{SN} = 6$, including multi-center organic molecules.`,
        String.raw`Predict quantitative bond-angle distortions using the domain repulsion hierarchy ($\mathrm{LP\text{-}LP} > \mathrm{LP\text{-}BP} > \mathrm{BP\text{-}BP}$ and multiple bond $>$ single bond) and **Bent's rule** in trigonal bipyramidal frameworks.`,
        String.raw`Perform 3D **vector addition of bond and lone-pair dipoles** ($\vec{\mu}_{\mathrm{net}} = \sum_i \vec{\mu}_i$) to distinguish polar vs. nonpolar molecules, *cis*/*trans* isomers, and the classic $\ce{NH3}$ vs. $\ce{NF3}$ dipole inversion.`,
      ],
      overviewTex: String.raw`A Lewis structure shows *which* atoms are connected, but chemical reactivity, boiling points, enzyme binding, and polarity depend on **three-dimensional molecular geometry**. **Valence-Shell Electron-Pair Repulsion (VSEPR)** theory (Sidgwick, Powell, Gillespie, and Nyholm) predicts 3D shapes with high accuracy from a single physical principle: valence electron domains (both bonding groups and lone pairs) arrange around each central atom to minimize mutual Pauli and electrostatic repulsion.`,
      lectureBlocks: [
        {
          id: 'chem-10-5-b1',
          heading: '1. Steric Numbers $\\mathrm{SN} = 2$ to $6$: Electron-Domain vs. Molecular Geometries',
          bodyTex: String.raw`For any central atom $\mathrm{A}$, the **steric number** $\mathrm{SN}$ counts the total number of localized valence electron domains:
$$\mathrm{SN} = (\text{number of attached atoms } m) + (\text{number of lone pairs } n)$$
A single, double, or triple bond to the same neighbor counts as **one** steric domain (because all $\sigma$ and $\pi$ electron density between two atoms occupies the same angular direction). The **electron-domain geometry** is fixed solely by $\mathrm{SN}$, while the **molecular geometry** describes only the spatial arrangement of atomic nuclei ($\mathrm{AX}_m\mathrm{E}_n$):

$$\begin{array}{cllll}
\hline
\mathrm{SN} & \textbf{Electron-Domain} & \textbf{Formula} & \textbf{Molecular Geometry (Ideal Angles)} & \textbf{Examples} \\
\hline
2 & \text{Linear} & \mathrm{AX_2} & \text{Linear } (180^\circ) & \ce{BeCl2}, \ce{CO2}, \ce{HCN} \\
3 & \text{Trigonal planar} & \mathrm{AX_3} & \text{Trigonal planar } (120^\circ) & \ce{BF3}, \ce{CO3^{2-}}, \ce{H2CO} \\
3 & \text{Trigonal planar} & \mathrm{AX_2E} & \text{Bent (angular) } (< 120^\circ) & \ce{SO2}, \ce{O3}, \ce{SnCl2} \\
4 & \text{Tetrahedral} & \mathrm{AX_4} & \text{Tetrahedral } (109.5^\circ) & \ce{CH4}, \ce{NH4^+}, \ce{SO4^{2-}} \\
4 & \text{Tetrahedral} & \mathrm{AX_3E} & \text{Trigonal pyramidal } (< 109.5^\circ) & \ce{NH3}, \ce{PF3}, \ce{H3O^+} \\
4 & \text{Tetrahedral} & \mathrm{AX_2E_2} & \text{Bent (angular) } (< 109.5^\circ) & \ce{H2O}, \ce{OF2}, \ce{SCl2} \\
5 & \text{Trigonal bipyramidal} & \mathrm{AX_5} & \text{Trigonal bipyramidal } (90^\circ, 120^\circ) & \ce{PCl5}, \ce{PF5} \\
5 & \text{Trigonal bipyramidal} & \mathrm{AX_4E} & \text{Seesaw } (< 90^\circ, < 120^\circ) & \ce{SF4}, \ce{TeCl4} \\
5 & \text{Trigonal bipyramidal} & \mathrm{AX_3E_2} & \text{T-shaped } (< 90^\circ) & \ce{ClF3}, \ce{BrF3} \\
5 & \text{Trigonal bipyramidal} & \mathrm{AX_2E_3} & \text{Linear } (180^\circ) & \ce{XeF2}, \ce{I3^-}, \ce{ICl2^-} \\
6 & \text{Octahedral} & \mathrm{AX_6} & \text{Octahedral } (90^\circ) & \ce{SF6}, \ce{PF6^-} \\
6 & \text{Octahedral} & \mathrm{AX_5E} & \text{Square pyramidal } (< 90^\circ) & \ce{BrF5}, \ce{IF5}, \ce{XeOF4} \\
6 & \text{Octahedral} & \mathrm{AX_4E_2} & \text{Square planar } (90^\circ) & \ce{XeF4}, \ce{ICl4^-} \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-10-5-b2',
          heading: '2. Repulsion Hierarchy, Angle Compression, and Bent’s Rule',
          bodyTex: String.raw`Because a **lone pair** is attracted by only one nucleus (rather than stretched between two nuclei), it spreads out over a larger solid angle near the central atom than a bonding pair. Similarly, a **multiple bond** packs $4$ or $6$ electrons into one angular wedge, exerting stronger lateral repulsion than a single bond. This generates the universal angular-volume hierarchy:
$$\mathrm{LP\text{-}LP} > \mathrm{LP\text{-}BP} > \mathrm{BP\text{-}BP}, \qquad \text{Triple} > \text{Double} > \text{Single}$$
Two immediate experimental signatures confirm this rule:
1. **Tetrahedral series compression:** Replacing bonding pairs with lone pairs squeezes the remaining bond angles progressively: $\ce{CH4}$ ($109.5^\circ$) $\to$ $\ce{NH3}$ ($107.0^\circ$) $\to$ $\ce{H2O}$ ($104.5^\circ$). In formaldehyde ($\ce{H2C=O}$), the bulky $\ce{C=O}$ double bond widens $\angle\ce{H-C=O} = 121.8^\circ$ and compresses $\angle\ce{H-C-H} = 116.5^\circ$.
2. **Trigonal bipyramidal ($\mathrm{SN} = 5$) site preference and Bent's rule:** A trigonal bipyramid has two inequivalent sites: **axial** sites have **three** cramped $90^\circ$ neighbors, whereas **equatorial** sites have only **two** $90^\circ$ neighbors (and two roomy $120^\circ$ neighbors). Because $90^\circ$ repulsions overwhelm $120^\circ$ repulsions:
   - **Lone pairs *always* occupy equatorial sites** ($\mathrm{AX_4E}$ seesaw, $\mathrm{AX_3E_2}$ T-shaped, $\mathrm{AX_2E_3}$ linear).
   - **Double bonds ($\ce{=O}$) prefer equatorial sites** (e.g., $\ce{SOF4}$).
   - **Bent's rule (Henry Bent, $1961$):** *Atomic $s$ character concentrates in orbitals directed toward electropositive substituents (and lone pairs), while $p$ character concentrates toward electronegative substituents.* Therefore, strongly electronegative ligands ($\ce{F, Cl}$) preferentially occupy **axial** positions (longer, $p$-rich $3\mathrm{c}\text{-}4\mathrm{e}$ bonds), while less electronegative groups ($\ce{CH3, H, Cl}$ relative to $\ce{F}$) take equatorial sites (e.g., $\ce{PCl3F2}$ has both $\ce{F}$ atoms axial and all three $\ce{Cl}$ atoms equatorial, making it completely nonpolar).
   - In octahedral $\mathrm{AX_4E_2}$ ($\ce{XeF4}$), the two lone pairs sit $180^\circ$ apart (*trans*) to eliminate $\mathrm{LP\text{-}LP}$ $90^\circ$ clashes, yielding a **square-planar** shape.`,
        },
        {
          id: 'chem-10-5-b3',
          heading: '3. Vector Addition of Bond and Lone-Pair Dipoles in 3D',
          bodyTex: String.raw`A polyatomic molecule is **polar** if and only if the 3D vector sum of all individual bond dipoles and lone-pair dipoles is nonzero:
$$\vec{\mu}_{\mathrm{net}} = \sum_{i} \vec{\mu}_i \neq \vec{0}$$
High-symmetry shapes with identical peripheral ligands ($\mathrm{AX_2}$ linear, $\mathrm{AX_3}$ trigonal planar, $\mathrm{AX_4}$ tetrahedral, $\mathrm{AX_5}$ trigonal bipyramidal, $\mathrm{AX_2E_3}$ linear, $\mathrm{AX_6}$ octahedral, and $\mathrm{AX_4E_2}$ square planar) cancel every bond dipole identically by symmetry ($\vec{\mu}_{\mathrm{net}} = \vec{0}$, nonpolar), even when individual bonds are strongly polar (e.g., $\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$, $\ce{SF6}$, $\ce{XeF4}$).

For a symmetric bent $\mathrm{AB_2}$ molecule (or any pair of identical bond dipoles $\mu_b$ meeting at bond angle $\theta$), projecting both vectors onto the symmetry bisector gives the exact vector resultant:
$$\mu_{\mathrm{net}} = 2\mu_b \cos\!\left(\dfrac{\theta}{2}\right)$$
For geometric isomers around a rigid double bond, dipole addition sharply separates isomers: *cis*-$1,2$-dichloroethene has both $\ce{C-Cl}$ dipoles reinforcing on one side ($\mu = 1.90\;\mathrm{D}$, polar, higher boiling point $60\;^\circ\mathrm{C}$), whereas *trans*-$1,2$-dichloroethene cancels them head-to-head ($\mu = 0\;\mathrm{D}$, nonpolar, lower boiling point $48\;^\circ\mathrm{C}$). Finally, *never* neglect the **lone-pair orbital dipole**: in $\ce{NH3}$, three $\ce{H \to N}$ bond dipoles reinforce the upward nitrogen lone-pair dipole ($\mu = 1.47\;\mathrm{D}$), whereas in $\ce{NF3}$ the three $\ce{N \to F}$ bond dipoles point downward *against* the upward lone-pair dipole, nearly canceling to $\mu = 0.24\;\mathrm{D}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-5-ex1',
          number: '10.5.1',
          title: 'VSEPR Geometry, Bent’s Rule, and Polarity of $\\ce{SF4}$, $\\ce{ClF3}$, $\\ce{XeF4}$, and $\\ce{PCl3F2}$',
          promptTex: String.raw`Predict the steric number, electron-domain geometry, molecular shape, and overall polarity of (a) $\ce{SF4}$, (b) $\ce{ClF3}$, (c) $\ce{XeF4}$, and (d) $\ce{PCl3F2}$.`,
          stepsNote: String.raw`For every $\mathrm{SN} = 5$ species, place lone pairs equatorially first and the most electronegative ligands axially (Bent's rule).`,
          solutionTex: String.raw`- **(a) $\ce{SF4}$ ($34\;\mathrm{e^-}$, $\mathrm{AX_4E}$, $\mathrm{SN} = 5$):** Trigonal bipyramidal electron domains with $1$ equatorial lone pair $\implies$ **seesaw** molecular geometry ($\angle\ce{F_{ax}-S-F_{ax}} = 173^\circ < 180^\circ$, $\angle\ce{F_{eq}-S-F_{eq}} = 102^\circ < 120^\circ$). Unbalanced equatorial dipoles $\implies$ **polar** ($\mu = 0.63\;\mathrm{D}$).
- **(b) $\ce{ClF3}$ ($28\;\mathrm{e^-}$, $\mathrm{AX_3E_2}$, $\mathrm{SN} = 5$):** Two equatorial lone pairs $\implies$ **T-shaped** ($\angle\ce{F_{ax}-Cl-F_{eq}} = 87.5^\circ < 90^\circ$). Net dipole along the unique equatorial $\ce{Cl-F}$ bond $\implies$ **polar** ($\mu = 0.60\;\mathrm{D}$).
- **(c) $\ce{XeF4}$ ($36\;\mathrm{e^-}$, $\mathrm{AX_4E_2}$, $\mathrm{SN} = 6$):** Octahedral electron domains with $2$ *trans* lone pairs ($180^\circ$ apart) $\implies$ **square planar** ($90^\circ$). All four $\ce{Xe-F}$ dipoles cancel pairwise $\implies$ **nonpolar** ($\mu = 0\;\mathrm{D}$).
- **(d) $\ce{PCl3F2}$ ($40\;\mathrm{e^-}$, $\mathrm{AX_5}$, $\mathrm{SN} = 5$):** By **Bent's rule**, the two more electronegative $\ce{F}$ atoms occupy the two axial sites ($180^\circ$ apart, canceling each other) while the three $\ce{Cl}$ atoms occupy the three equatorial sites ($120^\circ$ apart, canceling in the equatorial plane) $\implies$ trigonal bipyramidal, **nonpolar** ($\mu = 0\;\mathrm{D}$).`,
        },
        {
          id: 'chem-10-5-ex2',
          number: '10.5.2',
          title: 'Why $\\ce{NH3}$ ($1.47\\;\\mathrm{D}$) Is Six Times More Polar Than $\\ce{NF3}$ ($0.24\\;\\mathrm{D}$)',
          promptTex: String.raw`Both $\ce{NH3}$ and $\ce{NF3}$ are trigonal pyramidal ($\mathrm{AX_3E}$). Even though $\Delta\chi(\ce{N-F}) = 0.94$ exceeds $\Delta\chi(\ce{N-H}) = 0.84$, the experimental dipole moment of $\ce{NH3}$ ($1.47\;\mathrm{D}$, $\angle = 107.0^\circ$) is more than six times larger than that of $\ce{NF3}$ ($0.24\;\mathrm{D}$, $\angle = 102.2^\circ$). Explain both the dipole inversion and the $4.8^\circ$ angle narrowing in $\ce{NF3}$.`,
          stepsNote: String.raw`Resolve both the lone-pair orbital dipole and the vertical resultant of the three polar bonds along the $C_3$ symmetry axis.`,
          solutionTex: String.raw`1. **Dipole vector cancellation:**
   - In **$\ce{NH3}$**, $\chi_{\ce{N}} = 3.04 > \chi_{\ce{H}} = 2.20$, so all three $\ce{H \to N}$ bond dipoles point **upward** toward nitrogen's apex, **adding constructively** to the upward dipole of nitrogen's lone pair ($\mu_{\mathrm{net}} = \mu_{\mathrm{LP}} + \mu_{\text{bonds}} = 1.47\;\mathrm{D}$).
   - In **$\ce{NF3}$**, $\chi_{\ce{F}} = 3.98 > \chi_{\ce{N}} = 3.04$, so all three $\ce{N \to F}$ bond dipoles point **downward** away from nitrogen, **opposing** the upward lone-pair dipole ($\mu_{\mathrm{net}} = |\mu_{\mathrm{LP}} - \mu_{\text{bonds}}| = 0.24\;\mathrm{D}$).
2. **Angle narrowing ($107.0^\circ \to 102.2^\circ$):**
   Because highly electronegative $\ce{F}$ pulls bonding electron density away from the central $\ce{N}$ nucleus, $\mathrm{BP\text{-}BP}$ repulsion near $\ce{N}$ weakens relative to $\mathrm{LP\text{-}BP}$ repulsion (equivalently, by **Bent's rule**, $\ce{N-F}$ bonds use higher $p$ character), allowing the lone pair to compress $\angle\ce{F-N-F}$ down to $102.2^\circ$.`,
        },
        {
          id: 'chem-10-5-ex3',
          number: '10.5.3',
          title: 'Multi-Center Local VSEPR Geometries in Acetic Acid ($\\ce{CH3COOH}$)',
          promptTex: String.raw`Assign the steric number, local molecular geometry, and approximate bond angles around all four interior atoms of acetic acid ($\ce{H3C^{(1)}-C^{(2)}(=O)-O^{(3)}-H}$).`,
          stepsNote: String.raw`Treat each interior atom independently as its own local VSEPR center, counting attached atoms plus lone pairs.`,
          solutionTex: String.raw`1. **Methyl carbon $\ce{C^{(1)}}$:** $4$ single bonds ($3\;\ce{H}$ and $1\;\ce{C}$), $0$ lone pairs $\implies \mathrm{SN} = 4$ ($\mathrm{AX_4}$), **tetrahedral**, $\angle\ce{H-C-H} \approx \angle\ce{H-C-C} \approx 109.5^\circ$.
2. **Carbonyl carbon $\ce{C^{(2)}}$:** $3$ attached atoms ($1\;\ce{C}$, $1\;\ce{=O}$, $1\;\ce{-O}$), $0$ lone pairs $\implies \mathrm{SN} = 3$ ($\mathrm{AX_3}$), **trigonal planar**. The bulky $\ce{C=O}$ double bond widens $\angle\ce{C-C=O} \approx 126^\circ$ and $\angle\ce{O=C-O} \approx 122^\circ$ while compressing $\angle\ce{C-C-O} \approx 111^\circ$.
3. **Hydroxyl oxygen $\ce{O^{(3)}}$:** $2$ single bonds ($\ce{C}$ and $\ce{H}$) + $2$ lone pairs $\implies \mathrm{SN} = 4$ ($\mathrm{AX_2E_2}$), **bent**, $\angle\ce{C-O-H} \approx 106^\circ$ (compressed slightly below $109.5^\circ$ by the two lone pairs).
4. **Carbonyl oxygen ($\ce{=O}$):** Terminal atom ($1$ double bond + $2$ lone pairs), no interior bond angle.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-5-pp1',
          number: '10.5.1',
          title: 'Predicting VSEPR Shapes and Polarity Across Hypercoordinate Ions and Molecules',
          difficulty: 'Foundational',
          promptTex: String.raw`Determine the steric number, electron-domain geometry, molecular geometry, and polarity (polar vs. nonpolar) for (a) $\ce{ICl2^-}$, (b) $\ce{BrF5}$, (c) $\ce{SO3^{2-}}$, and (d) $\ce{SeF4}$.`,
          hintTex: String.raw`Draw the Lewis structure first to count lone pairs on the central atom accurately; never guess lone pairs from the formula alone.`,
          solutionTex: String.raw`- **(a) $\ce{ICl2^-}$ ($22\;\mathrm{e^-}$, $\mathrm{AX_2E_3}$, $\mathrm{SN} = 5$):** Trigonal bipyramidal domains, $3$ equatorial lone pairs $\implies$ **linear** ($180^\circ$), **nonpolar** (symmetric ion).
- **(b) $\ce{BrF5}$ ($42\;\mathrm{e^-}$, $\mathrm{AX_5E}$, $\mathrm{SN} = 6$):** Octahedral domains, $1$ lone pair $\implies$ **square pyramidal** ($\angle\ce{F_{ax}-Br-F_{eq}} \approx 84.8^\circ < 90^\circ$), **polar**.
- **(c) $\ce{SO3^{2-}}$ ($26\;\mathrm{e^-}$, $\mathrm{AX_3E}$, $\mathrm{SN} = 4$):** Tetrahedral domains, $1$ lone pair $\implies$ **trigonal pyramidal** ($\angle \approx 106^\circ$), **polar** charge distribution.
- **(d) $\ce{SeF4}$ ($34\;\mathrm{e^-}$, $\mathrm{AX_4E}$, $\mathrm{SN} = 5$):** Trigonal bipyramidal domains, $1$ equatorial lone pair $\implies$ **seesaw**, **polar**.`,
        },
        {
          id: 'chem-10-5-pp2',
          number: '10.5.2',
          title: 'Vector Dipole Moments of *ortho*-, *meta*-, and *para*-Dichlorobenzene',
          difficulty: 'Standard',
          promptTex: String.raw`Chlorobenzene ($\ce{C6H5Cl}$) has an experimental dipole moment of $\mu_b = 1.59\;\mathrm{D}$ directed along the $\ce{C-Cl}$ bond. Treating the regular hexagonal ring bond axes as separated by $60^\circ$ (*ortho*), $120^\circ$ (*meta*), and $180^\circ$ (*para*), compute the predicted net dipole moment $\mu_{\mathrm{net}} = 2\mu_b\cos\!\left(\dfrac{\theta}{2}\right)$ for each isomer of dichlorobenzene ($\ce{C6H4Cl2}$).`,
          hintTex: String.raw`Evaluate $\cos(30^\circ) = \dfrac{\sqrt{3}}{2}$, $\cos(60^\circ) = \dfrac{1}{2}$, and $\cos(90^\circ) = 0$.`,
          solutionTex: String.raw`- **\textit{ortho}-Dichlorobenzene ($\theta = 60^\circ$):**
$$\mu_{\mathrm{ortho}} = 2(1.59)\cos(30^\circ) = 3.18\left(\dfrac{\sqrt{3}}{2}\right) = 2.75\;\mathrm{D}$$
(Experimental: $2.50\;\mathrm{D}$, slightly lowered by mutual steric/inductive repulsion between adjacent $\ce{Cl}$ atoms.)
- **\textit{meta}-Dichlorobenzene ($\theta = 120^\circ$):**
$$\mu_{\mathrm{meta}} = 2(1.59)\cos(60^\circ) = 3.18\left(\dfrac{1}{2}\right) = 1.59\;\mathrm{D}$$
(Experimental: $1.72\;\mathrm{D}$.)
- **\textit{para}-Dichlorobenzene ($\theta = 180^\circ$):**
$$\mu_{\mathrm{para}} = 2(1.59)\cos(90^\circ) = 0.00\;\mathrm{D}\;(\text{exact symmetry cancellation})$$`,
        },
        {
          id: 'chem-10-5-pp3',
          number: '10.5.3',
          title: 'Deriving the Bent-Molecule Dipole Resultant and Effective $\\ce{O-H}$ Bond Dipole',
          difficulty: 'Derivation',
          promptTex: String.raw`Place two equal bond dipole vectors $\vec{\mu}_1$ and $\vec{\mu}_2$ of magnitude $\mu_b$ in the $xy$-plane at angles $+\dfrac{\theta}{2}$ and $-\dfrac{\theta}{2}$ from the $+y$ bisector axis. (a) Derive $\mu_{\mathrm{net}} = 2\mu_b\cos\!\left(\dfrac{\theta}{2}\right)$ by component summation. (b) Given water's experimental dipole moment $\mu_{\mathrm{net}} = 1.85\;\mathrm{D}$ and bond angle $\theta = 104.5^\circ$, compute the effective $\ce{O-H}$ bond dipole $\mu_b$ (incorporating the lone-pair contribution).`,
          hintTex: String.raw`Write $\vec{\mu}_1 = \mu_b\left(\sin\dfrac{\theta}{2}\,\hat{\imath} + \cos\dfrac{\theta}{2}\,\hat{\jmath}\right)$ and $\vec{\mu}_2 = \mu_b\left(-\sin\dfrac{\theta}{2}\,\hat{\imath} + \cos\dfrac{\theta}{2}\,\hat{\jmath}\right)$.`,
          solutionTex: String.raw`**(a) Component summation:**
$$\vec{\mu}_1 = \mu_b\sin\!\left(\dfrac{\theta}{2}\right)\hat{\imath} + \mu_b\cos\!\left(\dfrac{\theta}{2}\right)\hat{\jmath}, \qquad \vec{\mu}_2 = -\mu_b\sin\!\left(\dfrac{\theta}{2}\right)\hat{\imath} + \mu_b\cos\!\left(\dfrac{\theta}{2}\right)\hat{\jmath}$$
Adding the two vectors cancels the $x$-components identically:
$$\vec{\mu}_{\mathrm{net}} = \vec{\mu}_1 + \vec{\mu}_2 = 2\mu_b\cos\!\left(\dfrac{\theta}{2}\right)\hat{\jmath} \implies \mu_{\mathrm{net}} = 2\mu_b\cos\!\left(\dfrac{\theta}{2}\right)$$

**(b) Water ($\mu_{\mathrm{net}} = 1.85\;\mathrm{D}$, $\dfrac{\theta}{2} = 52.25^\circ$):**
$$\mu_b = \dfrac{\mu_{\mathrm{net}}}{2\cos(52.25^\circ)} = \dfrac{1.85}{2(0.6122)} = 1.51\;\mathrm{D}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'VSEPR Steric Number',
          formulaTex: String.raw`\mathrm{SN} = N_{\text{bonded atoms}} + N_{\text{lone pairs}}`,
          conditionNote: String.raw`Single, double, and triple bonds to the same neighbor each count as $1$ steric domain.`,
        },
        {
          name: 'VSEPR Repulsion Hierarchy',
          formulaTex: String.raw`\mathrm{LP\text{-}LP} > \mathrm{LP\text{-}BP} > \mathrm{BP\text{-}BP}`,
          conditionNote: String.raw`In $\mathrm{SN} = 5$, lone pairs always take equatorial sites; electronegative groups take axial sites (Bent's rule).`,
        },
        {
          name: 'Polyatomic Vector Dipole and Bent Resultant',
          formulaTex: String.raw`\vec{\mu}_{\mathrm{net}} = \sum_i \vec{\mu}_i, \qquad \mu_{\mathrm{bent}} = 2\mu_b\cos\!\left(\dfrac{\theta}{2}\right)`,
          conditionNote: String.raw`Include lone-pair orbital dipoles alongside bond dipoles (explains $\ce{NH3} \gg \ce{NF3}$).`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing **electron-domain geometry** with **molecular geometry** (e.g., calling $\ce{H2O}$ "tetrahedral" instead of bent, or calling $\ce{NH3}$ "tetrahedral" instead of trigonal pyramidal).`,
        String.raw`Counting a double bond as $2$ steric domains instead of $1$; $\ce{CO2}$ ($\ce{O=C=O}$) has $\mathrm{SN} = 2$ (linear), *not* $\mathrm{SN} = 4$.`,
        String.raw`Placing lone pairs in axial positions of a trigonal bipyramid ($\mathrm{AX_4E}$ or $\mathrm{AX_3E_2}$); lone pairs *always* occupy equatorial sites to avoid three $90^\circ$ repulsions.`,
        String.raw`Assuming every molecule with polar bonds must be polar; symmetric shapes ($\ce{CO2}$, $\ce{BF3}$, $\ce{CCl4}$, $\ce{SF6}$, $\ce{XeF4}$, *trans*-$\ce{C2H2Cl2}$) have $\vec{\mu}_{\mathrm{net}} = \vec{0}$.`,
      ],
    },
    {
      id: 'chem-10-6',
      chapterNumber: 10,
      sectionCode: '10.6',
      title: 'Bond Lengths, Bond Dissociation Enthalpies, Morse Potential Curves, and Reaction Thermochemistry',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-10-5'],
      toolConnections: [
        {
          pageId: 'morse-oscillator',
          label: 'Morse Potential & Bond Energy',
          context: 'Connect covalent potential-well depth D_e to bond enthalpy and anharmonic vibration.',
        },
      ],
      learningObjectives: [
        String.raw`Interpret covalent potential-energy curves via the **Morse potential** $V(r) = D_e\left(1 - e^{-a(r - r_e)}\right)^2$, distinguishing equilibrium well depth $D_e$ from $0\;\mathrm{K}$ dissociation energy $D_0 = D_e - \dfrac{1}{2}h\nu_0$ and explaining zero-point isotope effects ($\ce{D2}$ vs. $\ce{H2}$).`,
        String.raw`Relate **bond order** and atomic radii to systematic trends in **bond length** and **bond dissociation enthalpy**, explaining why $\ce{N#N}$ is exceptionally strong while $\ce{F-F}$ and $\ce{O-O}$ are anomalously weak.`,
        String.raw`Distinguish **stepwise bond dissociation enthalpies** from **mean bond enthalpies** and extract mean bond enthalpies from gas-phase atomization cycles.`,
        String.raw`Estimate gas-phase reaction enthalpies using $\Delta_{\mathrm{r}} H^\circ \approx \sum D(\text{broken}) - \sum D(\text{formed})$ and diagnose sources of error (phase changes, resonance, and ring strain).`,
      ],
      overviewTex: String.raw`Every covalent bond sits inside an asymmetric quantum potential-energy well defined by two experimental numbers: its **equilibrium bond length** $r_e$ (the distance of minimum energy) and its **bond dissociation enthalpy** $D$ (the energy required to cleave the bond homolytically into gaseous radicals). Connecting these microscopic Morse wells to macroscopic Hess's-law thermochemistry lets chemists estimate reaction enthalpies directly from Lewis structures.`,
      lectureBlocks: [
        {
          id: 'chem-10-6-b1',
          heading: '1. Covalent Potential Energy Wells and the Morse Oscillator',
          bodyTex: String.raw`As two neutral atoms approach from infinite separation ($r \to \infty$, $V = 0$), electron sharing lowers the total energy to a minimum at the **equilibrium bond length** $r_e$, below which internuclear Coulomb repulsion and core-electron Pauli exclusion cause $V(r)$ to shoot sharply upward. **Philip Morse** ($1929$) captured this asymmetric anharmonic well analytically:
$$V(r) = D_e\left(1 - e^{-a(r - r_e)}\right)^2, \qquad a = \sqrt{\dfrac{k}{2 D_e}}$$
where $D_e$ is the spectroscopic **equilibrium well depth** (measured from the bottom of the curve to the dissociation asymptote $r \to \infty$) and $k = \left.\dfrac{d^2 V}{dr^2}\right|_{r = r_e} = 2 a^2 D_e$ is the harmonic bond force constant.

Because quantum mechanics forbids a bound oscillator from resting motionless at the bottom of the well, even at $T = 0\;\mathrm{K}$ the molecule retains **zero-point vibrational energy** $\mathrm{ZPE} \approx \dfrac{1}{2}h\nu_0 = \dfrac{1}{2}hc\tilde{\nu}_0$. Consequently, the true experimental $0\;\mathrm{K}$ bond dissociation energy $D_0$ is strictly *smaller* than $D_e$:
$$D_0 = D_e - \dfrac{1}{2}h\nu_0$$
Because $\nu_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{\mu_{\mathrm{red}}}}$ scales inversely with the square root of reduced mass $\mu_{\mathrm{red}}$, heavier isotopologues sit deeper in the **exact same electronic potential well** ($D_e$ is mass-independent under the Born-Oppenheimer approximation): $\ce{D-D}$ ($\tilde{\nu}_0 = 3112\;\mathrm{cm^{-1}}$) has a lower ZPE and therefore a **$7.7\;\mathrm{kJ\cdot mol^{-1}}$ stronger bond** than $\ce{H-H}$ ($\tilde{\nu}_0 = 4401\;\mathrm{cm^{-1}}$), creating primary kinetic isotope effects.`,
        },
        {
          id: 'chem-10-6-b2',
          heading: '2. Bond Order, Bond Length, Anomalies, and Mean vs. Stepwise Bond Enthalpies',
          bodyTex: String.raw`For any given pair of bonded elements, increasing the **bond order** packs more electron density between the nuclei, pulling them closer and strengthening the bond nonlinearly:

$$\begin{array}{lccc}
\hline
\textbf{Bond} & \textbf{Bond Order} & \textbf{Mean Length (pm)} & \textbf{Mean } D\;(\mathrm{kJ\cdot mol^{-1}}) \\
\hline
\ce{C-C} & 1 & 154 & 347 \\
\ce{C=C} & 2 & 134 & 611 \\
\ce{C#C} & 3 & 120 & 837 \\
\ce{N-N} & 1 & 145 & 163 \\
\ce{N=N} & 2 & 125 & 418 \\
\ce{N#N} & 3 & 110 & 945 \\
\ce{O-O} & 1 & 148 & 142 \\
\ce{O=O} & 2 & 121 & 498 \\
\ce{F-F} & 1 & 142 & 159 \\
\ce{Cl-Cl} & 1 & 199 & 244 \\
\hline
\end{array}$$

Notice three deep chemical patterns in this table:
1. **$\sigma$ vs. $\pi$ strength in carbon:** Breaking the $\pi$ bond of $\ce{C=C}$ costs $611 - 347 = 264\;\mathrm{kJ\cdot mol^{-1}}$, distinctly less than the $\sigma$ bond ($347\;\mathrm{kJ\cdot mol^{-1}}$), because side-by-side $2p\pi$ overlap is weaker than head-on $\sigma$ overlap.
2. **Period 2 single-bond lone-pair repulsion anomaly:** Compact single bonds between lone-pair-rich Period $2$ atoms ($\ce{N-N}$ $163$, $\ce{O-O}$ $142$, $\ce{F-F}$ $159\;\mathrm{kJ\cdot mol^{-1}}$) are anomalously weak due to severe inter-atom lone-pair repulsion (explaining why peroxides, hydrazines, and $\ce{F2}$ are highly reactive, and why $D(\ce{F-F}) < D(\ce{Cl-Cl})$).
3. **Why $\ce{N2}$ is nearly triple-strength:** Unlike carbon, $\ce{N#N}$ ($945\;\mathrm{kJ\cdot mol^{-1}}$) is nearly **six times** stronger than $\ce{N-N}$ ($163$) because forming two short $2p\pi$ bonds removes the gauche lone-pair repulsions that destabilize single-bonded hydrazine, making $\ce{N2}$ the thermodynamic sink of nitrogen explosives.

For polyatomic molecules, successive **stepwise** cleavages differ because the fragment reorganizes after each bond breaks (in $\ce{CH4}$, removing the four hydrogens costs $439$, $462$, $424$, and $338\;\mathrm{kJ\cdot mol^{-1}}$ in turn). Tabulated **mean bond enthalpies** average over all bonds in a molecule and across many related compounds:
$$D_{\mathrm{mean}}(\ce{C-H}) = \dfrac{439 + 462 + 424 + 338}{4} = 415.8\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-10-6-b3',
          heading: '3. Estimating Gas-Phase Reaction Enthalpies from Mean Bond Enthalpies',
          bodyTex: String.raw`Because breaking bonds *always* requires energy input ($+$) and forming new bonds *always* releases energy ($-$), Hess's law over an intermediate atomized gas state yields the **bond-enthalpy reaction estimator**:
$$\Delta_{\mathrm{r}} H^\circ \approx \sum_{\text{reactants}} D(\text{bonds broken}) - \sum_{\text{products}} D(\text{bonds formed})$$
(You may either count *every* bond in reactants and products, or cancel unchanged spectator bonds and count only the bonds actually cleaved and newly created.)

Keep three accuracy limits firmly in mind:
1. **Gas phase only:** Every tabulated $D$ applies strictly to isolated gaseous molecules. If a reactant or product is a liquid or solid (e.g., $\ce{H2O(l)}$), one *must* incorporate $\Delta_{\mathrm{vap}} H^\circ$ or $\Delta_{\mathrm{sub}} H^\circ$.
2. **Exact for diatomic gases, approximate for polyatomics:** Because mean bond energies ignore local inductive effects, estimates for polyatomic reactions typically land within $10$ to $30\;\mathrm{kJ\cdot mol^{-1}}$ of exact $\Delta_f H^\circ$ values.
3. **Special electronic or steric effects:** Mean tables miss aromatic **resonance stabilization** ($152\;\mathrm{kJ\cdot mol^{-1}}$ in benzene) and **ring strain** ($115\;\mathrm{kJ\cdot mol^{-1}}$ in cyclopropane), and require using the specific $\ce{C=O}$ value for $\ce{CO2}$ ($799\;\mathrm{kJ\cdot mol^{-1}}$) rather than generic ketones/aldehydes ($745\;\mathrm{kJ\cdot mol^{-1}}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-10-6-ex1',
          number: '10.6.1',
          title: 'Morse Zero-Point Energy and Why $\\ce{D2}$ Has a Stronger Bond Than $\\ce{H2}$',
          promptTex: String.raw`Molecular hydrogen ($\ce{H2}$) and deuterium ($\ce{D2}$) share the exact same electronic Morse potential well depth $D_e = 458.1\;\mathrm{kJ\cdot mol^{-1}}$. Given the fundamental vibrational wavenumber $\tilde{\nu}_0(\ce{H2}) = 4401\;\mathrm{cm^{-1}}$ and the reduced-mass ratio $\dfrac{\mu(\ce{D2})}{\mu(\ce{H2})} = 2$, compute the zero-point energy $\mathrm{ZPE} = \dfrac{1}{2} N_A h c \tilde{\nu}_0$ and the $0\;\mathrm{K}$ bond dissociation energy $D_0$ for both $\ce{H2}$ and $\ce{D2}$.`,
          stepsNote: String.raw`Use $N_A h c = 1.19627 \times 10^{-2}\;\mathrm{kJ\cdot cm\cdot mol^{-1}}$ and scale $\tilde{\nu}_0(\ce{D2}) = \dfrac{\tilde{\nu}_0(\ce{H2})}{\sqrt{2}}$.`,
          solutionTex: String.raw`1. **$\ce{H2}$ zero-point energy and $D_0$:**
$$\mathrm{ZPE}(\ce{H2}) = \dfrac{1}{2}(1.19627 \times 10^{-2}\;\mathrm{kJ\cdot cm\cdot mol^{-1}})(4401\;\mathrm{cm^{-1}}) = 26.3\;\mathrm{kJ\cdot mol^{-1}}$$
$$D_0(\ce{H2}) = D_e - \mathrm{ZPE}(\ce{H2}) = 458.1 - 26.3 = 431.8\;\mathrm{kJ\cdot mol^{-1}}$$

2. **$\ce{D2}$ vibrational wavenumber, zero-point energy, and $D_0$:**
$$\tilde{\nu}_0(\ce{D2}) = \dfrac{4401}{\sqrt{2}} = 3112\;\mathrm{cm^{-1}}$$
$$\mathrm{ZPE}(\ce{D2}) = \dfrac{1}{2}(1.19627 \times 10^{-2})(3112) = 18.6\;\mathrm{kJ\cdot mol^{-1}}$$
$$D_0(\ce{D2}) = 458.1 - 18.6 = 439.5\;\mathrm{kJ\cdot mol^{-1}}$$
Thus $\ce{D2}$ requires $439.5 - 431.8 = 7.7\;\mathrm{kJ\cdot mol^{-1}}$ more energy to dissociate than $\ce{H2}$, directly explaining why $\ce{C-D}$ and $\ce{D-D}$ bonds cleave much more slowly than $\ce{C-H}$ and $\ce{H-H}$ bonds in chemical kinetics.`,
        },
        {
          id: 'chem-10-6-ex2',
          number: '10.6.2',
          title: 'Bond-Enthalpy Estimates vs. Exact $\\Delta_f H^\\circ$: Ethylene Hydrogenation and Methane Combustion',
          promptTex: String.raw`Using mean bond enthalpies (in $\mathrm{kJ\cdot mol^{-1}}$): $D(\ce{C=C}) = 611$, $D(\ce{C-C}) = 347$, $D(\ce{H-H}) = 436$, $D(\ce{C-H}) = 414$, $D(\ce{O=O}) = 498$, $D(\ce{C=O}\text{ in }\ce{CO2}) = 799$, and $D(\ce{O-H}) = 464$, estimate $\Delta_{\mathrm{r}} H^\circ$ for: (a) $\ce{C2H4(g) + H2(g) -> C2H6(g)}$ and (b) $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(g)}$. Compare both against exact $\Delta_f H^\circ$ values.`,
          stepsNote: String.raw`Draw every Lewis structure first so you count the exact number of single and double bonds broken and formed (remember $\ce{CO2}$ has *two* $\ce{C=O}$ bonds).`,
          solutionTex: String.raw`**(a) Hydrogenation of ethylene ($\ce{H2C=CH2 + H-H -> H3C-CH3}$):**
Canceling the four unchanged $\ce{C-H}$ bonds:
- **Broken:** $1\,\ce{C=C}\;(611) + 1\,\ce{H-H}\;(436) = 1047\;\mathrm{kJ\cdot mol^{-1}}$.
- **Formed:** $1\,\ce{C-C}\;(347) + 2\,\ce{C-H}\;(2 \times 414) = 1175\;\mathrm{kJ\cdot mol^{-1}}$.
$$\Delta_{\mathrm{r}} H^\circ \approx 1047 - 1175 = -128\;\mathrm{kJ\cdot mol^{-1}}$$
(Exact value from $\Delta_f H^\circ$: $-84.0 - (+52.4) = -136.4\;\mathrm{kJ\cdot mol^{-1}}$, within $6\%$.)

**(b) Combustion of methane ($\ce{CH4 + 2 O2 -> CO2 + 2 H2O(g)}$):**
- **Broken:** $4\,\ce{C-H}\;(4 \times 414 = 1656) + 2\,\ce{O=O}\;(2 \times 498 = 996) = 2652\;\mathrm{kJ\cdot mol^{-1}}$.
- **Formed:** $2\,\ce{C=O}\;(2 \times 799 = 1598) + 4\,\ce{O-H}\;(4 \times 464 = 1856) = 3454\;\mathrm{kJ\cdot mol^{-1}}$.
$$\Delta_{\mathrm{r}} H^\circ \approx 2652 - 3454 = -802\;\mathrm{kJ\cdot mol^{-1}}$$
(Exact value from $\Delta_f H^\circ$: $-393.5 + 2(-241.8) - (-74.6) = -802.5\;\mathrm{kJ\cdot mol^{-1}}$. Notice why hydrocarbon combustion is so exothermic: replacing weaker $\ce{C-H}$ and $\ce{O=O}$ bonds with ultra-strong $\ce{C=O}$ and $\ce{O-H}$ bonds releases over $800\;\mathrm{kJ\cdot mol^{-1}}$.)`,
        },
        {
          id: 'chem-10-6-ex3',
          number: '10.6.3',
          title: 'Extracting Mean $\\ce{O-H}$ and $\\ce{C-H}$ Bond Enthalpies from Atomization Cycles',
          promptTex: String.raw`From standard enthalpies of formation (in $\mathrm{kJ\cdot mol^{-1}}$): $\Delta_f H^\circ(\ce{H(g)}) = +218.0$, $\Delta_f H^\circ(\ce{O(g)}) = +249.2$, $\Delta_f H^\circ(\ce{C(g)}) = +716.7$, $\Delta_f H^\circ(\ce{H2O(g)}) = -241.8$, and $\Delta_f H^\circ(\ce{CH4(g)}) = -74.6$, calculate the exact mean bond enthalpies (a) $D_{\mathrm{mean}}(\ce{O-H})$ in water and (b) $D_{\mathrm{mean}}(\ce{C-H})$ in methane.`,
          stepsNote: String.raw`Write the complete gas-phase atomization reaction $\ce{AB}_n(\mathrm{g}) \to \ce{A(g)} + n\,\ce{B(g)}$, compute $\Delta_{\mathrm{at}} H^\circ$ via products minus reactants, and divide by $n$.`,
          solutionTex: String.raw`**(a) Water atomization ($\ce{H2O(g) -> 2 H(g) + O(g)}$):**
$$\Delta_{\mathrm{at}} H^\circ(\ce{H2O}) = \big[2(218.0) + 249.2\big] - (-241.8) = 927.0\;\mathrm{kJ\cdot mol^{-1}}$$
Dividing across the $2$ equivalent $\ce{O-H}$ bonds:
$$D_{\mathrm{mean}}(\ce{O-H}) = \dfrac{927.0}{2} = 463.5\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Methane atomization ($\ce{CH4(g) -> C(g) + 4 H(g)}$):**
$$\Delta_{\mathrm{at}} H^\circ(\ce{CH4}) = \big[716.7 + 4(218.0)\big] - (-74.6) = 1663.3\;\mathrm{kJ\cdot mol^{-1}}$$
Dividing across the $4$ equivalent $\ce{C-H}$ bonds:
$$D_{\mathrm{mean}}(\ce{C-H}) = \dfrac{1663.3}{4} = 415.8\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-10-6-pp1',
          number: '10.6.1',
          title: 'Bond-Enthalpy Estimate for $\\ce{HCl}$ Synthesis',
          difficulty: 'Foundational',
          promptTex: String.raw`Given $D(\ce{H-H}) = 436\;\mathrm{kJ\cdot mol^{-1}}$, $D(\ce{Cl-Cl}) = 244\;\mathrm{kJ\cdot mol^{-1}}$, and $D(\ce{H-Cl}) = 431\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_{\mathrm{r}} H^\circ$ for $\ce{H2(g) + Cl2(g) -> 2 HCl(g)}$ and explain why the bond-enthalpy result matches the exact $\Delta_f H^\circ$ calculation ($-184.6\;\mathrm{kJ\cdot mol^{-1}}$) almost identically.`,
          hintTex: String.raw`Sum bonds broken minus bonds formed, and notice that every reactant and product is a pure diatomic gas.`,
          solutionTex: String.raw`$$\Delta_{\mathrm{r}} H^\circ = \big[D(\ce{H-H}) + D(\ce{Cl-Cl})\big] - 2\,D(\ce{H-Cl}) = (436 + 244) - 2(431) = 680 - 862 = -182\;\mathrm{kJ\cdot mol^{-1}}$$
Because every species is a gas-phase diatomic molecule, its bond dissociation enthalpy is an **exact** single-bond property rather than a polyatomic average (the small $2.6\;\mathrm{kJ\cdot mol^{-1}}$ offset arises solely from rounding $D$ to whole integers).`,
        },
        {
          id: 'chem-10-6-pp2',
          number: '10.6.2',
          title: 'Haber-Bosch Ammonia Synthesis and Gaseous Ethanol Combustion',
          difficulty: 'Standard',
          promptTex: String.raw`Using $D(\ce{N#N}) = 945$, $D(\ce{H-H}) = 436$, $D(\ce{N-H}) = 389$, $D(\ce{C-C}) = 347$, $D(\ce{C-H}) = 414$, $D(\ce{C-O}) = 358$, $D(\ce{O-H}) = 464$, $D(\ce{O=O}) = 498$, and $D(\ce{C=O}\text{ in }\ce{CO2}) = 799\;\mathrm{kJ\cdot mol^{-1}}$, estimate $\Delta_{\mathrm{r}} H^\circ$ for (a) $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$ and (b) $\ce{CH3CH2OH(g) + 3 O2(g) -> 2 CO2(g) + 3 H2O(g)}$.`,
          hintTex: String.raw`In ethanol ($\ce{CH3-CH2-O-H}$), count $1\;\ce{C-C}$, $5\;\ce{C-H}$, $1\;\ce{C-O}$, and $1\;\ce{O-H}$ bond.`,
          solutionTex: String.raw`**(a) Haber-Bosch ($\ce{N2 + 3 H2 -> 2 NH3}$):**
- Broken: $945 + 3(436) = 2253\;\mathrm{kJ\cdot mol^{-1}}$.
- Formed: $6(389) = 2334\;\mathrm{kJ\cdot mol^{-1}}$.
$$\Delta_{\mathrm{r}} H^\circ \approx 2253 - 2334 = -81\;\mathrm{kJ\cdot mol^{-1}}\quad(\text{exact: }-91.8\;\mathrm{kJ\cdot mol^{-1}})$$

**(b) Ethanol combustion ($\ce{C2H5OH(g) + 3 O2(g) -> 2 CO2(g) + 3 H2O(g)}$):**
- Broken: $1(347) + 5(414) + 1(358) + 1(464) + 3(498) = 347 + 2070 + 358 + 464 + 1494 = 4733\;\mathrm{kJ\cdot mol^{-1}}$.
- Formed: $4(799) + 6(464) = 3196 + 2784 = 5980\;\mathrm{kJ\cdot mol^{-1}}$.
$$\Delta_{\mathrm{r}} H^\circ \approx 4733 - 5980 = -1247\;\mathrm{kJ\cdot mol^{-1}}\quad(\text{exact: }-1277.6\;\mathrm{kJ\cdot mol^{-1}})$$`,
        },
        {
          id: 'chem-10-6-pp3',
          number: '10.6.3',
          title: 'Deriving the Harmonic Force Constant from the Morse Potential',
          difficulty: 'Derivation',
          promptTex: String.raw`Differentiate the Morse potential $V(r) = D_e\left(1 - e^{-a(r - r_e)}\right)^2$ twice with respect to $r$. Show that $r = r_e$ is a stationary minimum ($V'(r_e) = 0$) and prove that the harmonic force constant near equilibrium is $k = V''(r_e) = 2 a^2 D_e$. Explain physically why a wider well (smaller $a$) produces a lower vibrational frequency.`,
          hintTex: String.raw`Let $u = 1 - e^{-a(r - r_e)}$ so $V = D_e u^2$, use the chain rule $V' = 2 D_e u u'$, and apply the product rule for $V'' = 2 D_e\big((u')^2 + u u''\big)$.`,
          solutionTex: String.raw`Let $u(r) = 1 - e^{-a(r - r_e)}$. Then $u'(r) = a\,e^{-a(r - r_e)}$ and $u''(r) = -a^2\,e^{-a(r - r_e)}$. At $r = r_e$, we have $u(r_e) = 0$ and $u'(r_e) = a$.

1. **First derivative:**
$$V'(r) = 2 D_e\,u(r)\,u'(r) = 2 a D_e\left(1 - e^{-a(r - r_e)}\right)e^{-a(r - r_e)}$$
Evaluating at $r = r_e$ gives $V'(r_e) = 2 a D_e(0)(1) = 0$, confirming a stationary point.

2. **Second derivative (harmonic curvature $k$):**
$$V''(r) = 2 D_e\Big[\big(u'(r)\big)^2 + u(r)\,u''(r)\Big]$$
At $r = r_e$, $u(r_e) = 0$ kills the second term cleanly, leaving:
$$k = V''(r_e) = 2 D_e\big(u'(r_e)\big)^2 = 2 a^2 D_e > 0$$
Because $k > 0$, $r = r_e$ is a strict local minimum. A smaller width parameter $a$ flattens the curvature $k = 2 a^2 D_e$ at the bottom of the well, lowering the restoring force and thus reducing the vibrational frequency $\nu_0 = \dfrac{1}{2\pi}\sqrt{\dfrac{k}{\mu_{\mathrm{red}}}}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Morse Potential and Harmonic Curvature',
          formulaTex: String.raw`V(r) = D_e\left(1 - e^{-a(r - r_e)}\right)^2, \qquad k = 2 a^2 D_e`,
          conditionNote: String.raw`$D_e$ is electronic well depth; $r_e$ is equilibrium bond length; $a$ sets anharmonic well width.`,
        },
        {
          name: 'Zero-Point Energy Correction ($D_0$ vs. $D_e$)',
          formulaTex: String.raw`D_0 = D_e - \dfrac{1}{2}h\nu_0 = D_e - \dfrac{1}{2}hc\tilde{\nu}_0`,
          conditionNote: String.raw`Heavier isotopes have smaller $\nu_0$ and therefore larger $D_0$ in the same electronic well.`,
        },
        {
          name: 'Bond-Enthalpy Reaction Estimator',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ \approx \sum_{\text{reactants}} D(\text{broken}) - \sum_{\text{products}} D(\text{formed})`,
          conditionNote: String.raw`Strictly for gas-phase molecules; note Reactants minus Products (opposite of $\Delta_f H^\circ$).`,
        },
      ],
      commonMistakes: [
        String.raw`Subtracting Products minus Reactants when using bond energies (confusing it with $\Delta_f H^\circ$); breaking bonds costs $+D$ and forming bonds releases $-D$, so it is *always* **Broken (Reactants) minus Formed (Products)**.`,
        String.raw`Applying gas-phase bond-enthalpy tables directly to reactions with liquid $\ce{H2O(l)}$ or solid carbon without adding phase-change enthalpies ($\Delta_{\mathrm{vap}} H^\circ$ or $\Delta_{\mathrm{sub}} H^\circ$).`,
        String.raw`Forgetting to draw Lewis structures before summing bonds (e.g., counting $\ce{O2}$ as a single bond instead of $\ce{O=O}$, or counting only one $\ce{C=O}$ bond in $\ce{CO2}$ instead of two).`,
        String.raw`Equating $D_0$ with the electronic well depth $D_e$; ignoring zero-point vibrational energy $\dfrac{1}{2}h\nu_0$ misses over $26\;\mathrm{kJ\cdot mol^{-1}}$ in $\ce{H2}$ and fails to explain isotope effects.`,
      ],
    },
  ],
};

export default chapter;
