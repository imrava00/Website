import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 7,
  title: 'Thermochemistry',
  subtitle: String.raw`Energy and heat transfer, specific and molar heat capacities, phase-transition heating curves, mechanical P-V work, the First Law of Thermodynamics, adiabatic processes, enthalpy, coffee-cup and bomb calorimetry, Hess's law, standard enthalpies of formation, Kirchhoff's law, bond enthalpies, fuel energetics, and adiabatic flame temperature.`,
  sections: [
    {
      id: 'chem-7-1',
      chapterNumber: 7,
      sectionCode: '7.1',
      title: 'Energy, Heat, Specific Heat Capacity, and Thermal Equilibrium',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-6-2'],
      learningObjectives: [
        String.raw`Classify thermodynamic systems (open, closed, isolated) and apply the IUPAC sign convention ($q > 0$ and $w > 0$ into the system) along with exact energy unit conversions ($1\;\mathrm{cal} = 4.184\;\mathrm{J}$).`,
        String.raw`Distinguish heat capacity $C$, specific heat capacity $c_s = \dfrac{C}{m}$, and molar heat capacity $C_m = \dfrac{C}{n}$, and relate solid metallic heat capacities to the Dulong-Petit law ($C_m \approx 3R$).`,
        String.raw`Construct complete multi-segment heating curves combining sensible heat ($q = m c_s \Delta T$) and latent heats of fusion ($\Delta_{\mathrm{fus}} H$) and vaporization ($\Delta_{\mathrm{vap}} H$), and solve adiabatic thermal-equilibrium problems including partial vs. complete phase melting.`,
        String.raw`Integrate temperature-dependent molar heat capacities $C_{p,m}(T) = a + bT + \dfrac{c}{T^2}$ across wide temperature intervals to evaluate exact constant-pressure heat transfers.`
      ],
      overviewTex: String.raw`Every chemical and physical transformation involves a redistribution of energy between the **system** under investigation and its **surroundings**. Before tracking reaction enthalpies or mechanical expansion work, thermochemistry begins with the quantitative measurement of **heat** ($q$): how thermal energy flows spontaneously down a temperature gradient, how heat capacities govern temperature change, and how latent phase transitions absorb or release large quantities of energy at constant temperature.`,
      lectureBlocks: [
        {
          id: 'chem-7-1-b1',
          heading: '1. Thermodynamic Systems, Internal Energy, and Sign Conventions',
          bodyTex: String.raw`Thermodynamics partitions the universe into two complementary regions: the **system** (the specific chemical sample or reactor of interest) and the **surroundings** (everything outside the system boundary capable of exchanging energy or matter with it):
- **Open system:** exchanges both matter and energy across its boundary (an uncapped beaker or a living organism).
- **Closed system:** exchanges energy (as heat or work) but zero matter across its boundary (a sealed piston-cylinder or stoppered flask).
- **Isolated system:** exchanges neither matter nor energy with its surroundings (an idealized perfectly insulated rigid Dewar flask).

The **internal energy** $U$ of a system is the sum of all microscopic kinetic energies (molecular translation, rotation, and vibration) and microscopic potential energies (chemical bonds, intermolecular attractions, and electronic/nuclear interactions) of its constituent particles. The SI unit of energy is the **joule** ($\mathrm{J}$), with the thermochemical **calorie** ($\mathrm{cal}$) and nutritional **Calorie** ($\mathrm{Cal}$) defined exactly as:
$$1\;\mathrm{J} = 1\;\mathrm{kg\cdot m^2\cdot s^{-2}} = 1\;\mathrm{N\cdot m}, \qquad 1\;\mathrm{cal} \equiv 4.184\;\mathrm{J}\;(\text{exact}), \qquad 1\;\mathrm{Cal} = 1\;\mathrm{kcal} = 4.184\;\mathrm{kJ}$$
Throughout modern chemistry, we follow the strict **IUPAC (system-centric) sign convention**:
- $q > 0$: heat flows **into** the system (**endothermic** heat transfer).
- $q < 0$: heat flows **out of** the system into the surroundings (**exothermic** heat transfer).
- $w > 0$: work is done **on** the system by the surroundings (e.g., compression).
- $w < 0$: work is done **by** the system on the surroundings (e.g., expansion).`
        },
        {
          id: 'chem-7-1-b2',
          heading: '2. Heat Capacity, Specific Heat, and the Dulong-Petit Relation',
          bodyTex: String.raw`**Heat** ($q$) is energy transferred solely because of a temperature difference between two bodies. For a substance that undergoes no phase change or chemical reaction over a temperature interval $\Delta T = T_f - T_i$, the heat absorbed is proportional to $\Delta T$:
$$q = C\,\Delta T = m\,c_s\,\Delta T = n\,C_m\,\Delta T$$
Here three distinct measures of thermal inertia appear:
- **Heat capacity** $C \equiv \dfrac{\delta q}{dT}$ (extensive, units $\mathrm{J\cdot K^{-1}}$): heat required to raise the entire object's temperature by $1\;\mathrm{K}$ (or equivalently $1\;^\circ\mathrm{C}$, since $\Delta T(\mathrm{K}) = \Delta t(^\circ\mathrm{C})$).
- **Specific heat capacity** $c_s \equiv \dfrac{C}{m}$ (intensive, units $\mathrm{J\cdot g^{-1}\cdot K^{-1}}$): heat required per unit mass.
- **Molar heat capacity** $C_m \equiv \dfrac{C}{n} = M c_s$ (intensive, units $\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$): heat required per mole.

Notice an empirical regularity discovered by Pierre Dulong and Alexis Petit: for virtually all crystalline elemental metals near room temperature, each atom oscillates in three spatial dimensions with both kinetic and harmonic potential energy, giving $6 \times \dfrac{1}{2} R = 3R$ per mole:
$$C_m \approx 3 R \approx 24.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} \quad \Longrightarrow \quad c_s \approx \dfrac{3 R}{M} \approx \dfrac{24.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}}{M}$$
Consequently, light metals like aluminum have high specific heat capacities ($0.897\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$), whereas heavy metals like gold and lead have very small specific heat capacities ($0.129\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$). Meanwhile, liquid water's extensive hydrogen-bonding network gives it an exceptionally large specific heat capacity ($4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$), buffering Earth's climate and living cells against rapid temperature swings.

$$\begin{array}{lccc}
\hline
\textbf{Substance (at } 25\;^\circ\mathrm{C}\textbf{)} & M\;(\mathrm{g\cdot mol^{-1}}) & c_s\;(\mathrm{J\cdot g^{-1}\cdot K^{-1}}) & C_m\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) \\
\hline
\ce{H2O(l)} & 18.015 & 4.184 & 75.38 \\
\ce{H2O(s)}\;(0\;^\circ\mathrm{C}) & 18.015 & 2.09 & 37.7 \\
\ce{H2O(g)}\;(100\;^\circ\mathrm{C}) & 18.015 & 2.01 & 36.2 \\
\ce{C2H5OH(l)} & 46.069 & 2.44 & 112.4 \\
\ce{Al(s)} & 26.982 & 0.897 & 24.2 \\
\ce{Fe(s)} & 55.845 & 0.449 & 25.1 \\
\ce{Cu(s)} & 63.546 & 0.385 & 24.5 \\
\ce{Ag(s)} & 107.87 & 0.235 & 25.4 \\
\ce{Au(s)} & 196.97 & 0.129 & 25.4 \\
\hline
\end{array}$$`
        },
        {
          id: 'chem-7-1-b3',
          heading: '3. Adiabatic Thermal Equilibrium and Phase-Transition Heating Curves',
          bodyTex: String.raw`When two or more bodies initially at different temperatures are brought into thermal contact inside an adiabatic (perfectly insulated) enclosure, heat flows from warmer components to cooler components until all reach a common final temperature $T_f$. By conservation of energy, the algebraic sum of all heat flows equals zero:
$$\sum_{i} q_i = 0$$
For two pure phases without phase changes (say a hot metal block of mass $m_1$, specific heat $c_1$, initial temperature $T_1$ quenched in water of mass $m_2$, specific heat $c_2$, initial temperature $T_2$, inside a vessel of heat capacity $C_{\mathrm{cal}}$):
$$m_1 c_1 (T_f - T_1) + \left(m_2 c_2 + C_{\mathrm{cal}}\right)(T_f - T_2) = 0 \quad \Longrightarrow \quad T_f = \dfrac{m_1 c_1 T_1 + \left(m_2 c_2 + C_{\mathrm{cal}}\right)T_2}{m_1 c_1 + m_2 c_2 + C_{\mathrm{cal}}}$$
Thus $T_f$ is simply the **heat-capacity-weighted average** of the initial temperatures.

When heat crosses a **first-order phase boundary** (melting at $T_{\mathrm{fus}}$ or boiling at $T_{\mathrm{vap}}$ at constant pressure), added heat breaks intermolecular attractions rather than increasing translational kinetic energy, so temperature remains locked on a horizontal plateau until the entire sample converts:
$$q_{\mathrm{fus}} = +n\,\Delta_{\mathrm{fus}} H, \qquad q_{\mathrm{vap}} = +n\,\Delta_{\mathrm{vap}} H$$
For water at $1\;\mathrm{atm}$: $\Delta_{\mathrm{fus}} H(0\;^\circ\mathrm{C}) = 6.008\;\mathrm{kJ\cdot mol^{-1}}$ ($333.5\;\mathrm{J\cdot g^{-1}}$) and $\Delta_{\mathrm{vap}} H(100\;^\circ\mathrm{C}) = 40.657\;\mathrm{kJ\cdot mol^{-1}}$ ($2256.8\;\mathrm{J\cdot g^{-1}}$). Notice that $\Delta_{\mathrm{vap}} H$ is nearly seven times larger than $\Delta_{\mathrm{fus}} H$ because vaporization separates molecules completely against all hydrogen bonds, whereas melting merely disrupts long-range crystalline order.

**Critical Diagnostic for Ice-Water Mixing:** Before solving for $T_f$ when ice at $0\;^\circ\mathrm{C}$ is added to warm water, always compare the maximum heat the warm water can release in cooling to $0\;^\circ\mathrm{C}$ ($q_{\mathrm{avail}} = m_w c_w T_w$) against the total heat needed to melt all the ice ($q_{\mathrm{melt,max}} = n_{\mathrm{ice}} \Delta_{\mathrm{fus}} H$):
- If $q_{\mathrm{avail}} > q_{\mathrm{melt,max}}$, **all ice melts** and $T_f > 0\;^\circ\mathrm{C}$.
- If $q_{\mathrm{avail}} \le q_{\mathrm{melt,max}}$, **ice melts only partially**, the equilibrium mixture locks at $T_f = 0.0\;^\circ\mathrm{C}$, and the melted mass is $m_{\mathrm{melted}} = \dfrac{q_{\mathrm{avail}}}{\Delta_{\mathrm{fus}} H}\,M_{\ce{H2O}}$.`
        },
        {
          id: 'chem-7-1-b4',
          heading: '4. Temperature-Dependent Heat Capacity and Integral Heat Transfer',
          bodyTex: String.raw`Over narrow laboratory temperature spans ($\Delta T \lesssim 30\;\mathrm{K}$), treating $C_{p,m}$ as constant is accurate to within $1\%$. Across combustion or industrial furnace temperatures spanning hundreds of kelvins, however, molecular vibrational modes become thermally excited, causing $C_{p,m}(T)$ to rise significantly. Thermodynamic databases fit experimental heat capacities to empirical polynomials of the form:
$$C_{p,m}(T) = a + b T + \dfrac{c}{T^2}$$
Evaluating the exact constant-pressure heat absorbed between $T_1$ and $T_2$ requires direct integration:
$$q_P = n \int_{T_1}^{T_2} C_{p,m}(T)\,dT = n\left[a(T_2 - T_1) + \dfrac{b}{2}\left(T_2^2 - T_1^2\right) - c\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)\right]$$
Note the sign of the third term: $\int T^{-2}\,dT = -T^{-1}$, which is a frequent source of algebraic error if integrated hastily.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-1-ex1',
          number: '7.1.1',
          title: 'Specific Heat Capacity and Dulong-Petit Identification of a Metal',
          promptTex: String.raw`A $125.0\;\mathrm{g}$ sample of an unknown pure metal heated to $98.50\;^\circ\mathrm{C}$ is dropped into an insulated calorimeter ($C_{\mathrm{cal}} = 42.0\;\mathrm{J\cdot K^{-1}}$) containing $150.0\;\mathrm{g}$ of water ($c_s = 4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) initially at $22.00\;^\circ\mathrm{C}$. Thermal equilibrium is reached at $27.13\;^\circ\mathrm{C}$. Calculate (a) the specific heat capacity $c_{\mathrm{metal}}$ and (b) the approximate molar mass via the Dulong-Petit law to identify the metal.`,
          stepsNote: String.raw`Set $q_{\mathrm{metal}} + q_{\mathrm{water}} + q_{\mathrm{cal}} = 0$ and remember that $\Delta T$ in $^\circ\mathrm{C}$ equals $\Delta T$ in $\mathrm{K}$.`,
          solutionTex: String.raw`**(a) Specific heat capacity of the metal:**
Compute the heat absorbed by the water and calorimeter ($\Delta T_w = 27.13 - 22.00 = +5.13\;\mathrm{K}$):
$$q_{\mathrm{abs}} = \left(m_w c_w + C_{\mathrm{cal}}\right)\Delta T_w = \left[(150.0\;\mathrm{g})(4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}) + 42.0\;\mathrm{J\cdot K^{-1}}\right](5.13\;\mathrm{K})$$
$$q_{\mathrm{abs}} = (669.6\;\mathrm{J\cdot K^{-1}})(5.13\;\mathrm{K}) = +3435\;\mathrm{J}$$
By conservation of energy, $q_{\mathrm{metal}} = -q_{\mathrm{abs}} = -3435\;\mathrm{J}$ across $\Delta T_{\mathrm{metal}} = 27.13 - 98.50 = -71.37\;\mathrm{K}$:
$$c_{\mathrm{metal}} = \dfrac{q_{\mathrm{metal}}}{m_{\mathrm{metal}}\,\Delta T_{\mathrm{metal}}} = \dfrac{-3435\;\mathrm{J}}{(125.0\;\mathrm{g})(-71.37\;\mathrm{K})} = 0.385\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$$

**(b) Dulong-Petit molar mass estimate:**
$$M \approx \dfrac{3 R}{c_{\mathrm{metal}}} = \dfrac{3(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})}{0.3850\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}} = 64.8\;\mathrm{g\cdot mol^{-1}}$$
Both $c_s = 0.385\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$ and $M \approx 64.8\;\mathrm{g\cdot mol^{-1}}$ identify the metal cleanly as **copper** ($\ce{Cu}$, exact $M = 63.55\;\mathrm{g\cdot mol^{-1}}$).`
        },
        {
          id: 'chem-7-1-ex2',
          number: '7.1.2',
          title: 'Five-Stage Heating Curve from Subzero Ice to Superheated Steam',
          promptTex: String.raw`Calculate the total heat $q_P$ (in $\mathrm{kJ}$) required to convert $36.03\;\mathrm{g}$ ($2.000\;\mathrm{mol}$) of solid ice at $-15.0\;^\circ\mathrm{C}$ into superheated steam at $120.0\;^\circ\mathrm{C}$ at constant pressure $1\;\mathrm{atm}$. Use $c_{\mathrm{ice}} = 2.09\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, $c_{\mathrm{liq}} = 4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, $c_{\mathrm{steam}} = 2.01\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, $\Delta_{\mathrm{fus}} H = 6.008\;\mathrm{kJ\cdot mol^{-1}}$, and $\Delta_{\mathrm{vap}} H = 40.657\;\mathrm{kJ\cdot mol^{-1}}$.`,
          stepsNote: String.raw`Break the path into five distinct segments (three sensible-heat ramps and two isothermal phase plateaus) and convert every segment to $\mathrm{kJ}$ before summing.`,
          solutionTex: String.raw`1. **Warm ice from $-15.0\;^\circ\mathrm{C}$ to $0.0\;^\circ\mathrm{C}$ ($\Delta T = 15.0\;\mathrm{K}$):**
$$q_1 = (36.03\;\mathrm{g})(2.09\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(15.0\;\mathrm{K}) = 1129.5\;\mathrm{J} = 1.130\;\mathrm{kJ}$$
2. **Melt ice isothermally at $0.0\;^\circ\mathrm{C}$:**
$$q_2 = n\,\Delta_{\mathrm{fus}} H = (2.000\;\mathrm{mol})(6.008\;\mathrm{kJ\cdot mol^{-1}}) = 12.016\;\mathrm{kJ}$$
3. **Warm liquid water from $0.0\;^\circ\mathrm{C}$ to $100.0\;^\circ\mathrm{C}$ ($\Delta T = 100.0\;\mathrm{K}$):**
$$q_3 = (36.03\;\mathrm{g})(4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(100.0\;\mathrm{K}) = 15{,}075\;\mathrm{J} = 15.075\;\mathrm{kJ}$$
4. **Vaporize liquid water isothermally at $100.0\;^\circ\mathrm{C}$:**
$$q_4 = n\,\Delta_{\mathrm{vap}} H = (2.000\;\mathrm{mol})(40.657\;\mathrm{kJ\cdot mol^{-1}}) = 81.314\;\mathrm{kJ}$$
5. **Superheat steam from $100.0\;^\circ\mathrm{C}$ to $120.0\;^\circ\mathrm{C}$ ($\Delta T = 20.0\;\mathrm{K}$):**
$$q_5 = (36.03\;\mathrm{g})(2.01\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(20.0\;\mathrm{K}) = 1448.4\;\mathrm{J} = 1.448\;\mathrm{kJ}$$

**Total constant-pressure heat absorbed:**
$$q_{\mathrm{tot}} = 1.130 + 12.016 + 15.075 + 81.314 + 1.448 = 110.98\;\mathrm{kJ} \approx 111.0\;\mathrm{kJ}$$
Notice that boiling alone ($q_4 = 81.31\;\mathrm{kJ}$) accounts for $73.3\%$ of the entire energy budget.`
        },
        {
          id: 'chem-7-1-ex3',
          number: '7.1.3',
          title: 'Complete vs. Partial Melting in Ice-Water Thermal Equilibrium',
          promptTex: String.raw`In an insulated vessel, $200.0\;\mathrm{g}$ of liquid water at $35.0\;^\circ\mathrm{C}$ is mixed with ice initially at $0.0\;^\circ\mathrm{C}$ ($\Delta_{\mathrm{fus}} H = 6.008\;\mathrm{kJ\cdot mol^{-1}}$, $M_{\ce{H2O}} = 18.0153\;\mathrm{g\cdot mol^{-1}}$). Determine the final equilibrium temperature and final phase composition if the added ice mass is (a) $45.0\;\mathrm{g}$ and (b) $120.0\;\mathrm{g}$.`,
          stepsNote: String.raw`First compare the maximum heat available from cooling the warm water to $0.0\;^\circ\mathrm{C}$ against the latent heat needed to melt all added ice.`,
          solutionTex: String.raw`**Thermal budget check:** Maximum heat released by $200.0\;\mathrm{g}$ of warm water cooling from $35.0\;^\circ\mathrm{C}$ to $0.0\;^\circ\mathrm{C}$:
$$q_{\mathrm{avail}} = (200.0\;\mathrm{g})(4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(35.0\;\mathrm{K}) = 29{,}288\;\mathrm{J} = 29.29\;\mathrm{kJ}$$

**(a) Adding $45.0\;\mathrm{g}$ of ice ($n_{\mathrm{ice}} = \dfrac{45.0}{18.0153} = 2.4979\;\mathrm{mol}$):**
Heat required to melt all $45.0\;\mathrm{g}$ of ice:
$$q_{\mathrm{melt,max}} = (2.4979\;\mathrm{mol})(6008\;\mathrm{J\cdot mol^{-1}}) = 15{,}007\;\mathrm{J}$$
Since $q_{\mathrm{avail}} = 29{,}288\;\mathrm{J} > 15{,}007\;\mathrm{J}$, **all ice melts** and the combined $245.0\;\mathrm{g}$ of liquid water warms to $T_f > 0\;^\circ\mathrm{C}$:
$$15{,}007 + (45.0)(4.184)(T_f - 0.0) + (200.0)(4.184)(T_f - 35.0) = 0$$
$$(245.0)(4.184)\,T_f = 29{,}288 - 15{,}007 = 14{,}281 \quad \Longrightarrow \quad T_f = \dfrac{14{,}281}{1025.08} = 13.9\;^\circ\mathrm{C}$$
Final state: $245.0\;\mathrm{g}$ of liquid water at $13.9\;^\circ\mathrm{C}$ ($0\;\mathrm{g}$ ice).

**(b) Adding $120.0\;\mathrm{g}$ of ice ($n_{\mathrm{ice}} = 6.6610\;\mathrm{mol}$):**
Heat needed to melt all $120.0\;\mathrm{g}$ of ice is $q_{\mathrm{melt,max}} = (6.6610)(6008) = 40{,}019\;\mathrm{J} > 29{,}288\;\mathrm{J}$. Therefore **only partial melting occurs** and the mixture locks at **$T_f = 0.0\;^\circ\mathrm{C}$**. Mass of ice melted:
$$m_{\mathrm{melted}} = \left(\dfrac{29{,}288\;\mathrm{J}}{6008\;\mathrm{J\cdot mol^{-1}}}\right)(18.0153\;\mathrm{g\cdot mol^{-1}}) = 87.8\;\mathrm{g}$$
Final state: $32.2\;\mathrm{g}$ of solid ice coexisting with $287.8\;\mathrm{g}$ of liquid water at $0.0\;^\circ\mathrm{C}$.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-1-p1',
          number: '7.1.1',
          title: 'Equilibrium Temperature of Quenched Copper in Water',
          difficulty: 'Foundational',
          promptTex: String.raw`A $50.0\;\mathrm{g}$ block of copper ($c_{\ce{Cu}} = 0.385\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) heated to $95.0\;^\circ\mathrm{C}$ is dropped into $100.0\;\mathrm{g}$ of water ($c_{\ce{H2O}} = 4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$) initially at $20.0\;^\circ\mathrm{C}$ inside a perfectly insulated cup of negligible heat capacity. Compute the final equilibrium temperature $T_f$.`,
          hintTex: String.raw`Apply $m_{\ce{Cu}} c_{\ce{Cu}}(T_f - 95.0) + m_{\ce{H2O}} c_{\ce{H2O}}(T_f - 20.0) = 0$.`,
          solutionTex: String.raw`Computing the two heat capacities: $C_{\ce{Cu}} = (50.0)(0.385) = 19.25\;\mathrm{J\cdot K^{-1}}$ and $C_{\ce{H2O}} = (100.0)(4.184) = 418.4\;\mathrm{J\cdot K^{-1}}$. Setting $q_{\ce{Cu}} + q_{\ce{H2O}} = 0$:
$$19.25(T_f - 95.0) + 418.4(T_f - 20.0) = 0$$
$$437.65\,T_f = 1828.75 + 8368.0 = 10{,}196.75 \quad \Longrightarrow \quad T_f = 23.3\;^\circ\mathrm{C}$$`
        },
        {
          id: 'chem-7-1-p2',
          number: '7.1.2',
          title: 'Condensing Steam to Melt Ice and Warm Water',
          difficulty: 'Standard',
          promptTex: String.raw`What mass of saturated steam at $100.0\;^\circ\mathrm{C}$ must be bubbled into an insulated beaker containing $100.0\;\mathrm{g}$ of ice at $0.0\;^\circ\mathrm{C}$ so that all the ice melts and the resulting liquid water reaches a final temperature of $40.0\;^\circ\mathrm{C}$? ($\Delta_{\mathrm{fus}} H = 6.008\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta_{\mathrm{vap}} H = 40.657\;\mathrm{kJ\cdot mol^{-1}}$, $c_{\mathrm{liq}} = 4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, $M_{\ce{H2O}} = 18.0153\;\mathrm{g\cdot mol^{-1}}$.)`,
          hintTex: String.raw`Each gram of steam releases both its latent heat of condensation at $100.0\;^\circ\mathrm{C}$ and sensible cooling heat from $100.0\;^\circ\mathrm{C}$ down to $40.0\;^\circ\mathrm{C}$.`,
          solutionTex: String.raw`**Step 1: Total heat required by the $100.0\;\mathrm{g}$ of ice.**
$$q_{\mathrm{gain}} = \left(\dfrac{100.0\;\mathrm{g}}{18.0153\;\mathrm{g\cdot mol^{-1}}}\right)(6008\;\mathrm{J\cdot mol^{-1}}) + (100.0\;\mathrm{g})(4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(40.0\;\mathrm{K})$$
$$q_{\mathrm{gain}} = 33{,}349\;\mathrm{J} + 16{,}736\;\mathrm{J} = 50{,}085\;\mathrm{J}$$

**Step 2: Heat released per gram of steam condensing and cooling to $40.0\;^\circ\mathrm{C}$.**
$$q_{\mathrm{rel,per\;g}} = \dfrac{40{,}657\;\mathrm{J\cdot mol^{-1}}}{18.0153\;\mathrm{g\cdot mol^{-1}}} + (4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}})(100.0 - 40.0\;\mathrm{K}) = 2256.8 + 251.0 = 2507.8\;\mathrm{J\cdot g^{-1}}$$

**Step 3: Required mass of steam.**
$$m_{\mathrm{steam}} = \dfrac{50{,}085\;\mathrm{J}}{2507.8\;\mathrm{J\cdot g^{-1}}} = 20.0\;\mathrm{g}$$
Only $20.0\;\mathrm{g}$ of steam carries enough latent and sensible enthalpy to melt five times its own mass of ice and warm the water to $40.0\;^\circ\mathrm{C}$.`
        },
        {
          id: 'chem-7-1-p3',
          number: '7.1.3',
          title: 'Exact Integral Heat Transfer with Temperature-Dependent Heat Capacity',
          difficulty: 'Derivation',
          promptTex: String.raw`Between $300\;\mathrm{K}$ and $1000\;\mathrm{K}$, the constant-pressure molar heat capacity of $\ce{CO2(g)}$ obeys $C_{p,m}(T) = a + bT + \dfrac{c}{T^2}$ with $a = 44.22\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, $b = 8.79 \times 10^{-3}\;\mathrm{J\cdot mol^{-1}\cdot K^{-2}}$, and $c = -8.62 \times 10^{5}\;\mathrm{J\cdot K\cdot mol^{-1}}$. (a) Integrate $q_P = \int_{300.0}^{1000.0} C_{p,m}(T)\,dT$ for $1.000\;\mathrm{mol}$ of $\ce{CO2(g)}$. (b) Compare this exact value against the naive constant-$C_{p,m}(300\;\mathrm{K})$ estimate and determine the percentage error.`,
          hintTex: String.raw`Use $\int_{T_1}^{T_2} \dfrac{c}{T^2}\,dT = -c\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ carefully with $c < 0$.`,
          solutionTex: String.raw`**(a) Exact integral from $T_1 = 300.0\;\mathrm{K}$ to $T_2 = 1000.0\;\mathrm{K}$:**
$$q_P = a(T_2 - T_1) + \dfrac{b}{2}\left(T_2^2 - T_1^2\right) - c\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$$
Evaluating each term for $1.000\;\mathrm{mol}$:
$$a(T_2 - T_1) = (44.22)(700.0) = 30{,}954\;\mathrm{J} = 30.954\;\mathrm{kJ}$$
$$\dfrac{b}{2}\left(T_2^2 - T_1^2\right) = \dfrac{8.79 \times 10^{-3}}{2}\left(10^{6} - 9.00 \times 10^{4}\right) = 3999.5\;\mathrm{J} = 3.999\;\mathrm{kJ}$$
$$-c\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right) = -(-8.62 \times 10^{5})\left(\dfrac{1}{1000.0} - \dfrac{1}{300.0}\right) = (8.62 \times 10^{5})(-2.3333 \times 10^{-3}) = -2011.3\;\mathrm{J} = -2.011\;\mathrm{kJ}$$
Summing all three terms:
$$q_P = 30.954 + 3.999 - 2.011 = 32.94\;\mathrm{kJ}$$

**(b) Comparison with constant $C_{p,m}(300.0\;\mathrm{K})$:**
$$C_{p,m}(300.0\;\mathrm{K}) = 44.22 + (8.79 \times 10^{-3})(300.0) - \dfrac{8.62 \times 10^{5}}{(300.0)^2} = 44.22 + 2.637 - 9.578 = 37.28\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
$$q_{P,\mathrm{const}} = (37.279\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(700.0\;\mathrm{K}) = 26.10\;\mathrm{kJ}$$
$$\text{Relative error} = \dfrac{26.10 - 32.94}{32.94} \times 100\% = -20.8\%$$
Treating $C_{p,m}$ as constant underestimates the heat input by over $20\%$ because bending and stretching vibrations of $\ce{CO2}$ activate strongly between $300\;\mathrm{K}$ and $1000\;\mathrm{K}$.`
        }
      ],
      formulaSheet: [
        {
          name: 'Sensible Heat Transfer',
          formulaTex: String.raw`q = C\,\Delta T = m\,c_s\,\Delta T = n\,C_m\,\Delta T`,
          conditionNote: String.raw`Valid when no phase change or reaction occurs and $c_s$ is approximately constant over $\Delta T$.`
        },
        {
          name: 'Dulong-Petit Law for Solid Metals',
          formulaTex: String.raw`C_m \approx 3 R \approx 24.9\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}, \qquad M \approx \dfrac{3 R}{c_s}`,
          conditionNote: String.raw`Applies near and above room temperature for monatomic crystalline metals.`
        },
        {
          name: 'Adiabatic Thermal Equilibrium',
          formulaTex: String.raw`\sum_{i} q_i = 0`,
          conditionNote: String.raw`Conservation of energy in an isolated enclosure; include calorimeter vessel $C_{\mathrm{cal}}\Delta T$.`
        },
        {
          name: 'Latent Heat of Phase Change',
          formulaTex: String.raw`q_{\mathrm{fus}} = n\,\Delta_{\mathrm{fus}} H, \qquad q_{\mathrm{vap}} = n\,\Delta_{\mathrm{vap}} H`,
          conditionNote: String.raw`Occurs isothermally at $T_{\mathrm{fus}}$ or $T_{\mathrm{vap}}$; reverse sign for freezing or condensation.`
        },
        {
          name: 'Temperature-Dependent Heat Integral',
          formulaTex: String.raw`q_P = n\int_{T_1}^{T_2} \left(a + bT + \dfrac{c}{T^2}\right)dT = n\left[a(T_2 - T_1) + \dfrac{b}{2}\left(T_2^2 - T_1^2\right) - c\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)\right]`,
          conditionNote: String.raw`Essential across wide temperature intervals ($\Delta T \gtrsim 100\;\mathrm{K}$) where $C_{p,m}$ varies significantly.`
        }
      ],
      commonMistakes: [
        String.raw`Forgetting to convert joules ($\mathrm{J}$) and kilojoules ($\mathrm{kJ}$) to a single consistent unit before summing sensible-heat ramps ($m c_s \Delta T$ in $\mathrm{J}$) with latent heats ($n\Delta_{\mathrm{vap}} H$ in $\mathrm{kJ}$).`,
        String.raw`Assuming all ice melts automatically when mixed with warm water without first verifying whether $q_{\mathrm{avail}} > n_{\mathrm{ice}}\Delta_{\mathrm{fus}} H$, which produces a physically impossible $T_f < 0\;^\circ\mathrm{C}$.`,
        String.raw`Writing $\Delta T = T_i - T_f$ instead of $\Delta T = T_f - T_i$, which flips the sign of heat flow and breaks $\sum_i q_i = 0$.`,
        String.raw`Adding $273.15$ to a temperature **difference** $\Delta T$: a $10.0\;^\circ\mathrm{C}$ rise is strictly $10.0\;\mathrm{K}$, never $283.15\;\mathrm{K}$.`
      ]
    },
    {
      id: 'chem-7-2',
      chapterNumber: 7,
      sectionCode: '7.2',
      title: 'Mechanical P-V Work, State Functions, and the First Law of Thermodynamics',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-1'],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Exact Differentials',
          context: String.raw`Contrasting the exact state differential $dU$ against path-dependent inexact differentials $\delta q$ and $\delta w$.`
        },
        {
          sectionId: '4-2',
          sectionCode: '4.2',
          label: 'Definite Integrals & Work Areas',
          context: String.raw`Computing mechanical work $w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV$ as the signed area beneath a $P$-$V$ trajectory.`
        }
      ],
      learningObjectives: [
        String.raw`Derive mechanical pressure-volume work $w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV$ and evaluate free expansion, constant-pressure irreversible steps, multi-step expansions, and reversible isothermal ideal-gas work $w_{\mathrm{rev}} = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right)$.`,
        String.raw`State the First Law of Thermodynamics ($\Delta U = q + w$) and distinguish path-independent **state functions** ($U, H, P, V, T$) from path-dependent **process quantities** ($q, w$).`,
        String.raw`Apply $\Delta U = n C_{V,m}\Delta T$ and equipartition heat capacities ($C_{V,m} = \dfrac{3}{2}R$ monatomic, $\dfrac{5}{2}R$ rigid diatomic) to closed thermodynamic cycles.`,
        String.raw`Derive and apply the reversible adiabatic ideal-gas relations ($T V^{\gamma - 1} = \text{const.}$, $P V^\gamma = \text{const.}$, $w_{\mathrm{ad}} = n C_{V,m}\Delta T$) and compare adiabatic versus isothermal expansions.`
      ],
      overviewTex: String.raw`Heat is only half of the energy ledger. Whenever a gas expands against a piston or the atmosphere, it performs mechanical **pressure-volume ($P$-$V$) work** on its surroundings. The **First Law of Thermodynamics** unites heat and work into an exact conservation principle: $\Delta U = q + w$. Even though $q$ and $w$ depend strongly on whether a transformation proceeds irreversibly in one jump or reversibly along a quasi-static path, their sum $\Delta U$ depends strictly on the initial and final thermodynamic states.`,
      lectureBlocks: [
        {
          id: 'chem-7-2-b1',
          heading: '1. Mechanical Pressure-Volume Work and Unit Conversions',
          bodyTex: String.raw`Consider a gas trapped inside a frictionless cylinder of cross-sectional area $A$ beneath a movable piston facing an opposing external pressure $P_{\mathrm{ext}}$. The downward external force is $F_{\mathrm{ext}} = P_{\mathrm{ext}} A$. If the gas expands by an infinitesimal displacement $dx > 0$ (volume change $dV = A\,dx > 0$), the gas pushes **against** the external force, so the system loses energy ($w < 0$):
$$\delta w = -F_{\mathrm{ext}}\,dx = -P_{\mathrm{ext}} A\,dx = -P_{\mathrm{ext}}\,dV$$
Integrating from initial volume $V_1$ to final volume $V_2$ gives the general definition of **mechanical $P$-$V$ work**:
$$w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV$$
Three immediate special cases arise:
1. **Free expansion into vacuum ($P_{\mathrm{ext}} = 0$):** $w = 0$.
2. **Isochoric (constant-volume) process ($dV = 0$):** $w = 0$.
3. **Constant external pressure ($P_{\mathrm{ext}} = \text{const.}$):**
$$w = -P_{\mathrm{ext}}(V_2 - V_1) = -P_{\mathrm{ext}}\,\Delta V$$
For a chemical reaction generating or consuming ideal gases at constant ambient pressure $P_{\mathrm{ext}} = P$ and constant temperature $T$ (with negligible condensed-phase volume change), $\Delta V \approx \Delta n_{\mathrm{gas}}\dfrac{RT}{P}$, yielding the compact **chemical expansion work formula**:
$$w = -P\,\Delta V \approx -\Delta n_{\mathrm{gas}}\,R T$$

**Exact Energy Unit Conversions for $P$-$V$ Products:**
$$1\;\mathrm{Pa\cdot m^3} = 1\;\mathrm{J}, \qquad 1\;\mathrm{L\cdot bar} = 100\;\mathrm{J}\;(\text{exact}), \qquad 1\;\mathrm{L\cdot atm} = 101.325\;\mathrm{J}\;(\text{exact})$$`
        },
        {
          id: 'chem-7-2-b2',
          heading: '2. Reversible Isothermal Expansion and Maximum Work',
          bodyTex: String.raw`A **reversible (quasi-static) process** proceeds through an unbroken sequence of equilibrium states in which external pressure differs from internal gas pressure by only an infinitesimal amount ($P_{\mathrm{ext}} = P_{\mathrm{gas}} \pm dP$) at every instant. Substituting the ideal gas equation $P_{\mathrm{ext}} = P_{\mathrm{gas}} = \dfrac{nRT}{V}$ at constant temperature $T$ into $w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV$:
$$w_{\mathrm{rev,iso}} = -\int_{V_1}^{V_2} \dfrac{n R T}{V}\,dV = -n R T \ln\!\left(\dfrac{V_2}{V_1}\right) = -n R T \ln\!\left(\dfrac{P_1}{P_2}\right)$$
Geometrically, $-w$ equals the positive area beneath the $P_{\mathrm{ext}}(V)$ curve on a $P$-$V$ diagram:
- During an **expansion** ($V_2 > V_1$), $P_{\mathrm{ext}}$ cannot exceed $P_{\mathrm{gas}}$ at any point, so the reversible isotherm $P = \dfrac{nRT}{V}$ encloses the **strictly largest** possible area. Thus a reversible expansion extracts the **maximum possible work** ($|w_{\mathrm{rev}}| > |w_{\mathrm{irrev}}|$).
- Executing an expansion in $N$ discrete constant-pressure steps approaches $w_{\mathrm{rev}}$ monotonically as $N \to \infty$ (a Riemann sum converging to the smooth integral).
- Conversely, during a **compression** ($V_2 < V_1$), $P_{\mathrm{ext}} \ge P_{\mathrm{gas}}$, so reversible compression requires the **minimum possible work input** ($0 < w_{\mathrm{rev}} < w_{\mathrm{irrev}}$).`
        },
        {
          id: 'chem-7-2-b3',
          heading: '3. The First Law of Thermodynamics: State vs. Path Functions',
          bodyTex: String.raw`The **First Law of Thermodynamics** asserts that total energy of an isolated universe is conserved, and for any closed system the change in internal energy $\Delta U = U_2 - U_1$ equals the sum of heat absorbed and work done on the system:
$$\Delta U = q + w, \qquad dU = \delta q + \delta w$$
The notation $dU$ versus $\delta q, \delta w$ encodes a deep mathematical distinction:
- $U$ is a **state function** (exact differential): $\int_1^2 dU = U_2 - U_1$ depends **only** on the endpoints, and around any closed cycle returning to its starting state:
$$\oint dU = 0 \quad \Longrightarrow \quad \Delta U_{\mathrm{cycle}} = 0 \quad \Longrightarrow \quad q_{\mathrm{cycle}} = -w_{\mathrm{cycle}}$$
- $q$ and $w$ are **path functions** (inexact differentials): changing the pathway between the exact same two endpoints changes $q$ and $w$ individually by equal and opposite amounts so that $q + w$ stays invariant.

In 1843, James Prescott Joule demonstrated that expanding a dilute gas freely into an evacuated chamber ($w = 0$) in a water bath produced zero measurable heat flow ($q = 0 \implies \Delta U = 0$) despite a large volume change. Thus for any **ideal gas**, internal energy is a function of temperature **only**, $U = U(T)$ (independent of $V$ and $P$). Consequently, for **any isothermal process** of an ideal gas (reversible or irreversible):
$$\Delta U_{\mathrm{iso,ideal}} = 0 \quad \Longrightarrow \quad q = -w$$`
        },
        {
          id: 'chem-7-2-b4',
          heading: '4. Constant-Volume Heat Capacity and Reversible Adiabatic Processes',
          bodyTex: String.raw`At constant volume ($dV = 0 \implies w = 0$), the First Law reduces to $dU = \delta q_V$, defining the **constant-volume heat capacity** $C_V$:
$$C_V \equiv \left(\dfrac{\partial U}{\partial T}\right)_V = n C_{V,m}$$
Because $U = U(T)$ depends only on $T$ for an ideal gas, the relation $\Delta U = n C_{V,m}\,\Delta T$ holds for **every** process of an ideal gas (isochoric, isobaric, isothermal, or adiabatic), not only at constant volume. From kinetic theory and classical equipartition of energy ($\dfrac{1}{2}RT$ per quadratic degree of freedom), ideal gases possess clean theoretical heat capacities and adiabatic index $\gamma \equiv \dfrac{C_{p,m}}{C_{V,m}}$ (using Mayer's relation $C_{p,m} = C_{V,m} + R$, proved in Section 7.3):

$$\begin{array}{lccc}
\hline
\textbf{Ideal Gas Class} & C_{V,m} & C_{p,m} = C_{V,m} + R & \gamma = \dfrac{C_{p,m}}{C_{V,m}} \\
\hline
\text{Monatomic (}\ce{He},\;\ce{Ne},\;\ce{Ar}\text{)} & \dfrac{3}{2} R & \dfrac{5}{2} R & \dfrac{5}{3} \approx 1.667 \\
\text{Rigid linear / diatomic (}\ce{N2},\;\ce{O2},\;\ce{CO}\text{)} & \dfrac{5}{2} R & \dfrac{7}{2} R & \dfrac{7}{5} = 1.400 \\
\text{Rigid nonlinear polyatomic (}\ce{CH4},\;\ce{H2O}\text{)} & 3 R & 4 R & \dfrac{4}{3} \approx 1.333 \\
\hline
\end{array}$$

In an **adiabatic process**, the system is thermally insulated so **$q = 0$** identically. The First Law becomes $\Delta U = w$: work done by an expanding gas comes strictly from its own internal kinetic energy, cooling the gas sharply ($T_2 < T_1$); conversely, adiabatic compression heats a gas substantially ($T_2 > T_1$, the principle of diesel ignition). For a **reversible adiabatic** process of an ideal gas with constant $C_{V,m}$, setting $n C_{V,m}\,dT = -P\,dV = -\dfrac{nRT}{V}\,dV$ and integrating yields the **Poisson adiabatic laws**:
$$T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}, \qquad P_1 V_1^{\gamma} = P_2 V_2^{\gamma}, \qquad T_1^{\gamma} P_1^{1 - \gamma} = T_2^{\gamma} P_2^{1 - \gamma}$$
$$w_{\mathrm{ad}} = \Delta U = n C_{V,m}(T_2 - T_1) = \dfrac{P_2 V_2 - P_1 V_1}{\gamma - 1}$$
Because $\gamma > 1$, an adiabatic curve $P \propto V^{-\gamma}$ plunges more steeply on a $P$-$V$ diagram than an isotherm $P \propto V^{-1}$.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-2-ex1',
          number: '7.2.1',
          title: 'One-Step, Two-Step, and Reversible Isothermal Expansion Work',
          promptTex: String.raw`A sample of $2.00\;\mathrm{mol}$ of an ideal gas at constant temperature $T = 300.0\;\mathrm{K}$ expands from $V_1 = 10.0\;\mathrm{L}$ ($P_1 = 4.989\;\mathrm{bar}$) to $V_2 = 30.0\;\mathrm{L}$ ($P_2 = 1.663\;\mathrm{bar}$). Compute $w$, $q$, and $\Delta U$ (in $\mathrm{kJ}$) for three distinct paths: (a) single-step irreversible expansion against constant $P_{\mathrm{ext}} = P_2 = 1.663\;\mathrm{bar}$, (b) two-step expansion first to $20.0\;\mathrm{L}$ against $P_{\mathrm{mid}} = 2.494\;\mathrm{bar}$ and then to $30.0\;\mathrm{L}$ against $P_2 = 1.663\;\mathrm{bar}$, and (c) reversible isothermal expansion.`,
          stepsNote: String.raw`Use $1\;\mathrm{L\cdot bar} = 100\;\mathrm{J} = 0.100\;\mathrm{kJ}$ and recall $\Delta U = 0$ on every isothermal ideal-gas path.`,
          solutionTex: String.raw`For all three isothermal paths of an ideal gas, **$\Delta U = 0$**, so **$q = -w$**.

**(a) Single-step irreversible expansion:**
$$w_a = -P_2 (V_2 - V_1) = -(1.6629\;\mathrm{bar})(30.0 - 10.0\;\mathrm{L})\left(\dfrac{0.100\;\mathrm{kJ}}{1\;\mathrm{L\cdot bar}}\right) = -3.33\;\mathrm{kJ}, \qquad q_a = +3.33\;\mathrm{kJ}$$

**(b) Two-step irreversible expansion:**
$$w_b = -\left[P_{\mathrm{mid}}(20.0 - 10.0) + P_2(30.0 - 20.0)\right](0.100\;\mathrm{kJ\cdot L^{-1}\cdot bar^{-1}})$$
$$w_b = -\left[(2.4943)(10.0) + (1.6629)(10.0)\right](0.100) = -4.16\;\mathrm{kJ}, \qquad q_b = +4.16\;\mathrm{kJ}$$

**(c) Reversible isothermal expansion:**
$$w_c = -n R T \ln\!\left(\dfrac{V_2}{V_1}\right) = -(2.00\;\mathrm{mol})(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(300.0\;\mathrm{K})\ln\!\left(\dfrac{30.0}{10.0}\right) = -5481\;\mathrm{J} = -5.48\;\mathrm{kJ}$$
$$q_c = +5.48\;\mathrm{kJ}$$
Observe the strict monotonic progression of extracted work: $|-3.33\;\mathrm{kJ}| < |-4.16\;\mathrm{kJ}| < |-5.48\;\mathrm{kJ}|$, while $\Delta U = 0$ remains strictly path-independent.`
        },
        {
          id: 'chem-7-2-ex2',
          number: '7.2.2',
          title: 'First Law Ledger for a Three-Step Closed Thermodynamic Cycle',
          promptTex: String.raw`One mole ($n = 1.00\;\mathrm{mol}$) of a monatomic ideal gas ($C_{V,m} = \dfrac{3}{2}R$, $C_{p,m} = \dfrac{5}{2}R$) starts at State A ($T_A = 300.0\;\mathrm{K}$, $V_A = 10.0\;\mathrm{L}$, $P_A = 2.494\;\mathrm{bar}$) and traverses a closed three-step cycle:
1. **$\mathrm{A \to B}$:** Reversible isothermal expansion to $V_B = 20.0\;\mathrm{L}$ ($P_B = 1.247\;\mathrm{bar}$).
2. **$\mathrm{B \to C}$:** Reversible isobaric compression at $P_B = 1.247\;\mathrm{bar}$ back to $V_C = 10.0\;\mathrm{L}$ ($T_C = 150.0\;\mathrm{K}$).
3. **$\mathrm{C \to A}$:** Isochoric heating at $V = 10.0\;\mathrm{L}$ back to $T_A = 300.0\;\mathrm{K}$.
Compute $q$, $w$, and $\Delta U$ (in $\mathrm{J}$) for each step and verify $\Delta U_{\mathrm{cycle}} = 0$.`,
          stepsNote: String.raw`Use $C_{V,m} = \dfrac{3}{2}R = 12.472\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ and $C_{p,m} = \dfrac{5}{2}R = 20.786\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`**Step 1 ($\mathrm{A \to B}$, reversible isothermal expansion at $300.0\;\mathrm{K}$):**
$$\Delta U_{AB} = 0, \qquad w_{AB} = -n R T_A \ln\!\left(\dfrac{20.0}{10.0}\right) = -(1.00)(8.31446)(300.0)\ln 2 = -1729\;\mathrm{J}$$
$$q_{AB} = -w_{AB} = +1729\;\mathrm{J}$$

**Step 2 ($\mathrm{B \to C}$, isobaric compression from $300.0\;\mathrm{K}$ to $150.0\;\mathrm{K}$):**
$$\Delta U_{BC} = n C_{V,m}(T_C - T_B) = (1.00)\left(\dfrac{3}{2}\right)(8.31446)(150.0 - 300.0) = -1871\;\mathrm{J}$$
$$w_{BC} = -P_B(V_C - V_B) = -n R(T_C - T_B) = -(1.00)(8.31446)(-150.0) = +1247\;\mathrm{J}$$
$$q_{BC} = \Delta U_{BC} - w_{BC} = -1871 - 1247 = -3118\;\mathrm{J} \qquad \left(\text{check: } n C_{p,m}\Delta T = -3118\;\mathrm{J}\right)$$

**Step 3 ($\mathrm{C \to A}$, isochoric heating from $150.0\;\mathrm{K}$ to $300.0\;\mathrm{K}$):**
$$w_{CA} = 0, \qquad \Delta U_{CA} = q_{CA} = n C_{V,m}(T_A - T_C) = (1.00)\left(\dfrac{3}{2}\right)(8.31446)(+150.0) = +1871\;\mathrm{J}$$

**Complete Cycle Ledger:**
$$\begin{array}{lccc}
\hline
\textbf{Step} & q\;(\mathrm{J}) & w\;(\mathrm{J}) & \Delta U\;(\mathrm{J}) \\
\hline
\mathrm{A \to B}\;(\text{isothermal}) & +1729 & -1729 & 0 \\
\mathrm{B \to C}\;(\text{isobaric}) & -3118 & +1247 & -1871 \\
\mathrm{C \to A}\;(\text{isochoric}) & +1871 & 0 & +1871 \\
\hline
\textbf{Full Cycle Total} & \mathbf{+482} & \mathbf{-482} & \mathbf{0} \\
\hline
\end{array}$$
Exactly $\Delta U_{\mathrm{cycle}} = 0$ while $q_{\mathrm{cycle}} = -w_{\mathrm{cycle}} = +482\;\mathrm{J}$: this clockwise loop acts as a heat engine converting $482\;\mathrm{J}$ of net heat into net mechanical work.`
        },
        {
          id: 'chem-7-2-ex3',
          number: '7.2.3',
          title: 'Reversible Adiabatic vs. Isothermal Expansion of Argon',
          promptTex: String.raw`One mole ($1.00\;\mathrm{mol}$) of monatomic argon ($C_{V,m} = \dfrac{3}{2}R$, $\gamma = \dfrac{5}{3}$) initially at $T_1 = 300.0\;\mathrm{K}$ and $V_1 = 5.00\;\mathrm{L}$ ($P_1 = 4.989\;\mathrm{bar}$) expands reversibly and adiabatically ($q = 0$) to $V_2 = 15.0\;\mathrm{L}$. Calculate (a) the final temperature $T_2$, (b) the final pressure $P_2$, and (c) $\Delta U$ and $w$, comparing $w_{\mathrm{ad}}$ against a reversible isothermal expansion between the same two volumes.`,
          stepsNote: String.raw`Apply $T_2 = T_1\left(\dfrac{V_1}{V_2}\right)^{\gamma - 1}$ with $\gamma - 1 = \dfrac{2}{3}$, then evaluate $w_{\mathrm{ad}} = \Delta U = n C_{V,m}(T_2 - T_1)$.`,
          solutionTex: String.raw`**(a) Final temperature $T_2$:**
$$T_2 = T_1\left(\dfrac{V_1}{V_2}\right)^{\gamma - 1} = (300.0\;\mathrm{K})\left(\dfrac{5.00}{15.0}\right)^{2/3} = (300.0\;\mathrm{K})(0.48075) = 144.2\;\mathrm{K}$$
Adiabatic expansion cools the argon by more than $155\;\mathrm{K}$.

**(b) Final pressure $P_2$:**
$$P_2 = P_1\left(\dfrac{V_1}{V_2}\right)^{\gamma} = (4.989\;\mathrm{bar})\left(\dfrac{1}{3}\right)^{5/3} = (4.989\;\mathrm{bar})(0.16025) = 0.799\;\mathrm{bar}$$
(Cross-check via ideal gas law: $P_2 = \dfrac{(1.00)(0.083145)(144.22)}{15.0} = 0.799\;\mathrm{bar}$.)

**(c) Adiabatic work $w_{\mathrm{ad}}$ vs. isothermal work $w_{\mathrm{iso}}$:**
Since $q = 0$:
$$w_{\mathrm{ad}} = \Delta U = n C_{V,m}(T_2 - T_1) = (1.00)\left(\dfrac{3}{2}\right)(8.31446)(144.22 - 300.0) = -1943\;\mathrm{J} = -1.94\;\mathrm{kJ}$$
By contrast, a reversible isothermal expansion from $5.00\;\mathrm{L}$ to $15.0\;\mathrm{L}$ at $300.0\;\mathrm{K}$ performs:
$$w_{\mathrm{iso}} = -(1.00)(8.31446)(300.0)\ln 3 = -2740\;\mathrm{J} = -2.74\;\mathrm{kJ}$$
Because pressure drops much more steeply along the adiabatic path ($0.799\;\mathrm{bar}$ vs. $1.663\;\mathrm{bar}$ at $15.0\;\mathrm{L}$), the adiabatic expansion does $29\%$ less work than the isothermal expansion.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-2-p1',
          number: '7.2.1',
          title: 'First Law Balance for Isobaric Compression with Heat Loss',
          difficulty: 'Foundational',
          promptTex: String.raw`A gas releases $420\;\mathrm{J}$ of heat to its surroundings while being compressed from $5.00\;\mathrm{L}$ to $2.00\;\mathrm{L}$ under a constant external pressure of $2.50\;\mathrm{atm}$. Calculate $w$ and $\Delta U$ in joules.`,
          hintTex: String.raw`Heat released means $q = -420\;\mathrm{J}$; compression ($\Delta V < 0$) yields $w > 0$, and $1\;\mathrm{L\cdot atm} = 101.325\;\mathrm{J}$.`,
          solutionTex: String.raw`**Step 1: Compression work $w$.**
$$w = -P_{\mathrm{ext}}\,\Delta V = -(2.50\;\mathrm{atm})(2.00 - 5.00\;\mathrm{L})\left(\dfrac{101.325\;\mathrm{J}}{1\;\mathrm{L\cdot atm}}\right) = +760\;\mathrm{J}$$

**Step 2: Change in internal energy $\Delta U$.**
$$\Delta U = q + w = -420\;\mathrm{J} + 760\;\mathrm{J} = +340\;\mathrm{J}$$`
        },
        {
          id: 'chem-7-2-p2',
          number: '7.2.2',
          title: 'Chemical Expansion Work of Hydrogen Evolution',
          difficulty: 'Standard',
          promptTex: String.raw`A $6.538\;\mathrm{g}$ strip of zinc ($M = 65.38\;\mathrm{g\cdot mol^{-1}}$) dissolves completely in excess $\ce{HCl(aq)}$ at $25.0\;^\circ\mathrm{C}$ according to $\ce{Zn(s) + 2 HCl(aq) -> ZnCl2(aq) + H2(g)}$. Calculate the mechanical $P$-$V$ work $w$ (in $\mathrm{J}$) if the reaction is conducted (a) in an open beaker against $1.00\;\mathrm{atm}$ atmospheric pressure and (b) inside a sealed rigid steel bomb.`,
          hintTex: String.raw`In an open vessel, $w \approx -\Delta n_{\mathrm{gas}} R T$; in a rigid vessel, $\Delta V = 0$.`,
          solutionTex: String.raw`**(a) Open beaker at $T = 298.15\;\mathrm{K}$:**
Moles of $\ce{Zn}$ reacted $= \dfrac{6.538\;\mathrm{g}}{65.38\;\mathrm{g\cdot mol^{-1}}} = 0.1000\;\mathrm{mol}$, producing $\Delta n_{\mathrm{gas}} = +0.1000\;\mathrm{mol}\;\ce{H2(g)}$.
$$w = -\Delta n_{\mathrm{gas}}\,R T = -(0.1000\;\mathrm{mol})(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K}) = -247.9\;\mathrm{J}$$
Notice that this work depends only on $\Delta n_{\mathrm{gas}}$ and $T$, independent of ambient pressure $P$.

**(b) Sealed rigid bomb:**
Since the container walls cannot move, $\Delta V = 0$ and **$w = 0\;\mathrm{J}$**.`
        },
        {
          id: 'chem-7-2-p3',
          number: '7.2.3',
          title: 'Reversible Adiabatic Compression of Nitrogen',
          difficulty: 'Standard',
          promptTex: String.raw`One mole ($1.00\;\mathrm{mol}$) of $\ce{N2(g)}$ (modeled as a rigid diatomic ideal gas with $C_{V,m} = \dfrac{5}{2}R$ and $\gamma = 1.400$) at $300.0\;\mathrm{K}$ and $1.00\;\mathrm{bar}$ is compressed reversibly and adiabatically by a volume compression ratio $\dfrac{V_1}{V_2} = 12.0$. Calculate (a) the final temperature $T_2$, (b) the final pressure $P_2$, and (c) the work input $w$ (in $\mathrm{kJ}$).`,
          hintTex: String.raw`Apply $T_2 = T_1\left(\dfrac{V_1}{V_2}\right)^{\gamma - 1}$ and $P_2 = P_1\left(\dfrac{V_1}{V_2}\right)^{\gamma}$ with $\gamma = 1.400$.`,
          solutionTex: String.raw`**(a) Final temperature $T_2$:**
$$T_2 = (300.0\;\mathrm{K})(12.0)^{0.400} = (300.0\;\mathrm{K})(2.7019) = 811\;\mathrm{K}\;(537\;^\circ\mathrm{C})$$

**(b) Final pressure $P_2$:**
$$P_2 = (1.00\;\mathrm{bar})(12.0)^{1.400} = 32.4\;\mathrm{bar}$$

**(c) Work done on the gas ($q = 0$):**
$$w = \Delta U = n C_{V,m}(T_2 - T_1) = (1.00)\left(\dfrac{5}{2}\right)(8.31446)(810.58 - 300.0) = +10{,}613\;\mathrm{J} = +10.6\;\mathrm{kJ}$$`
        },
        {
          id: 'chem-7-2-p4',
          number: '7.2.4',
          title: 'Derivation of the Poisson Reversible Adiabatic Laws',
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the differential First Law $dU = \delta q + \delta w$ for a reversible adiabatic process ($\delta q = 0$, $P_{\mathrm{ext}} = P$) of an ideal gas with constant molar heat capacity $C_{V,m}$, derive both $T V^{\gamma - 1} = \text{const.}$ and $P V^{\gamma} = \text{const.}$, where $\gamma = \dfrac{C_{p,m}}{C_{V,m}}$ and $C_{p,m} - C_{V,m} = R$.`,
          hintTex: String.raw`Substitute $dU = n C_{V,m}\,dT$ and $\delta w = -\dfrac{nRT}{V}\,dV$, divide both sides by $n C_{V,m} T$, and integrate.`,
          solutionTex: String.raw`For a reversible adiabatic step ($\delta q = 0$, $\delta w = -P\,dV$):
$$dU = -P\,dV$$
Substituting $dU = n C_{V,m}\,dT$ and the ideal gas equation $P = \dfrac{nRT}{V}$:
$$n C_{V,m}\,dT = -\dfrac{n R T}{V}\,dV$$
Dividing both sides by $n C_{V,m} T$ separates the variables cleanly:
$$\dfrac{dT}{T} = -\dfrac{R}{C_{V,m}}\,\dfrac{dV}{V}$$
Using Mayer's relation $R = C_{p,m} - C_{V,m}$, the coefficient simplifies to:
$$\dfrac{R}{C_{V,m}} = \dfrac{C_{p,m} - C_{V,m}}{C_{V,m}} = \gamma - 1$$
Integrating from $(T_1, V_1)$ to $(T_2, V_2)$ for constant $\gamma$:
$$\ln\!\left(\dfrac{T_2}{T_1}\right) = -(\gamma - 1)\ln\!\left(\dfrac{V_2}{V_1}\right) = \ln\!\left[\left(\dfrac{V_1}{V_2}\right)^{\gamma - 1}\right] \quad \Longrightarrow \quad T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}$$
Finally, substituting $T = \dfrac{PV}{nR}$ into $T V^{\gamma - 1} = \text{const.}$ eliminates $T$:
$$\left(\dfrac{P V}{n R}\right) V^{\gamma - 1} = \text{const.} \quad \Longrightarrow \quad P V^{\gamma} = \text{const.}$$`
        }
      ],
      formulaSheet: [
        {
          name: 'First Law of Thermodynamics',
          formulaTex: String.raw`\Delta U = q + w, \qquad \oint dU = 0`,
          conditionNote: String.raw`IUPAC convention: $q > 0$ heat enters system; $w > 0$ work done on system.`
        },
        {
          name: 'Mechanical P-V Work (General & Isobaric)',
          formulaTex: String.raw`w = -\int_{V_1}^{V_2} P_{\mathrm{ext}}\,dV, \qquad w_{\mathrm{const}\;P} = -P_{\mathrm{ext}}\,\Delta V \approx -\Delta n_{\mathrm{gas}}\,R T`,
          conditionNote: String.raw`Convert units via $1\;\mathrm{L\cdot atm} = 101.325\;\mathrm{J}$ and $1\;\mathrm{L\cdot bar} = 100\;\mathrm{J}$.`
        },
        {
          name: 'Reversible Isothermal Ideal-Gas Work',
          formulaTex: String.raw`w_{\mathrm{rev,iso}} = -n R T \ln\!\left(\dfrac{V_2}{V_1}\right) = -n R T \ln\!\left(\dfrac{P_1}{P_2}\right)`,
          conditionNote: String.raw`Extracts maximum work for expansion; $\Delta U = 0$ so $q_{\mathrm{rev}} = -w_{\mathrm{rev}}$.`
        },
        {
          name: 'Internal Energy Change of an Ideal Gas',
          formulaTex: String.raw`\Delta U = n C_{V,m}\,\Delta T`,
          conditionNote: String.raw`Valid for any path (not just constant $V$) of an ideal gas with constant $C_{V,m}$.`
        },
        {
          name: 'Poisson Reversible Adiabatic Laws',
          formulaTex: String.raw`T_1 V_1^{\gamma - 1} = T_2 V_2^{\gamma - 1}, \qquad P_1 V_1^{\gamma} = P_2 V_2^{\gamma}`,
          conditionNote: String.raw`Valid strictly for reversible adiabatic ($q = 0$) ideal-gas processes with constant $\gamma = \dfrac{C_{p,m}}{C_{V,m}}$.`
        },
        {
          name: 'Adiabatic Work',
          formulaTex: String.raw`w_{\mathrm{ad}} = \Delta U = n C_{V,m}(T_2 - T_1)`,
          conditionNote: String.raw`Holds for both reversible and irreversible adiabatic processes ($q = 0$).`
        }
      ],
      commonMistakes: [
        String.raw`Adding work in $\mathrm{L\cdot atm}$ directly to heat in $\mathrm{J}$ without multiplying by $101.325\;\mathrm{J\cdot L^{-1}\cdot atm^{-1}}$ (or $100\;\mathrm{J\cdot L^{-1}\cdot bar^{-1}}$ for $\mathrm{L\cdot bar}$).`,
        String.raw`Applying $w = -nRT\ln\!\left(\dfrac{V_2}{V_1}\right)$ to a single-step irreversible expansion against a constant external pressure $P_{\mathrm{ext}}$ instead of $w = -P_{\mathrm{ext}}\Delta V$.`,
        String.raw`Assuming $\Delta U = 0$ for an adiabatic process: in an adiabatic process $q = 0$ (not $\Delta T = 0$), so $\Delta U = w \neq 0$ and the gas temperature changes markedly.`,
        String.raw`Reversing the sign of expansion work: expanding ($\Delta V > 0$) pushes back the surroundings and expends system energy, so $w$ is strictly **negative**.`
      ]
    },
    {
      id: 'chem-7-3',
      chapterNumber: 7,
      sectionCode: '7.3',
      title: 'Enthalpy, Heat Capacities at Constant Pressure, and Calorimetry',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-2'],
      toolConnections: [
        {
          pageId: 'calorimetry',
          label: 'Calorimetry & Enthalpy Workbench',
          context: String.raw`Measure temperature rises in insulated coffee-cup and bomb calorimeters to extract molar $\Delta_{\mathrm{r}} H$ and $\Delta_c U$.`
        }
      ],
      mathConnections: [
        {
          sectionId: '5-3',
          sectionCode: '5.3',
          label: 'Thermodynamic Derivatives',
          context: String.raw`Connecting constant-volume $C_V$ and constant-pressure $C_p$ heat capacities via Legendre transformation $H = U + PV$.`
        }
      ],
      learningObjectives: [
        String.raw`Define enthalpy $H \equiv U + PV$ and prove rigorously that constant-pressure heat transfer equals the enthalpy change ($q_P = \Delta H$) when only $P$-$V$ work occurs.`,
        String.raw`Convert between internal energy change $\Delta U$ and enthalpy change $\Delta H$ via $\Delta H = \Delta U + \Delta n_{\mathrm{gas}} R T$, and derive Mayer's relation $C_{p,m} - C_{V,m} = R$ for an ideal gas.`,
        String.raw`Analyze constant-pressure **coffee-cup calorimetry** for aqueous neutralizations, precipitations, and salt dissolutions, accounting for limiting reagents and vessel heat capacity.`,
        String.raw`Calibrate a constant-volume **bomb calorimeter** using benzoic acid and convert experimental $\Delta_c U$ values accurately to constant-pressure $\Delta_c H$.`
      ],
      overviewTex: String.raw`Because most chemical syntheses, biological reactions, and industrial processes occur open to constant atmospheric pressure rather than inside rigid steel cylinders, chemists define a composite state function called **enthalpy**, $H \equiv U + PV$, that absorbs expansion work automatically so that $q_P = \Delta H$. This section establishes the exact mathematical bridge between $\Delta H$ and $\Delta U$ and develops the full quantitative methods of both coffee-cup (constant-$P$) and bomb (constant-$V$) calorimetry.`,
      lectureBlocks: [
        {
          id: 'chem-7-3-b1',
          heading: '1. Definition of Enthalpy and Constant-Pressure Heat Flow',
          bodyTex: String.raw`We define the **enthalpy** $H$ of a system as the exact state function:
$$H \equiv U + P V$$
Because $U$, $P$, and $V$ are all state functions, $H$ is strictly a state function ($\Delta H = H_2 - H_1$ is independent of path). Taking the differential of $H = U + PV$ yields:
$$dH = dU + P\,dV + V\,dP$$
Substituting the First Law with $P$-$V$ work only ($dU = \delta q - P_{\mathrm{ext}}\,dV$):
$$dH = \delta q - P_{\mathrm{ext}}\,dV + P\,dV + V\,dP$$
When a process occurs at **constant pressure** in mechanical equilibrium with the surroundings ($P = P_{\mathrm{ext}} = \text{const.}$, so $dP = 0$), the two work terms $-P\,dV + P\,dV$ cancel identically:
$$dH = \delta q_P \quad \Longrightarrow \quad \Delta H = q_P \qquad (\text{constant } P,\;P\text{-}V\text{ work only})$$
- **Exothermic reaction ($\Delta H < 0$):** heat exits the chemical system into the surroundings ($H_{\mathrm{prod}} < H_{\mathrm{react}}$).
- **Endothermic reaction ($\Delta H > 0$):** heat enters the chemical system from the surroundings ($H_{\mathrm{prod}} > H_{\mathrm{react}}$).

Because enthalpy is an **extensive** property, a **thermochemical equation** must always specify the physical state of every reactant and product; multiplying the balanced equation by a factor $k$ multiplies $\Delta H$ by $k$, and reversing the equation negates $\Delta H$.`
        },
        {
          id: 'chem-7-3-b2',
          heading: String.raw`2. Exact Relation Between $\Delta H$ and $\Delta U$, and Mayer’s Relation`,
          bodyTex: String.raw`For any finite transformation at constant temperature $T$ and pressure $P$, $\Delta H = \Delta U + \Delta(PV)$. Because the molar volumes of solids and liquids are roughly $500$ to $1000$ times smaller than those of gases, $\Delta(PV)$ is dominated completely by the change in gaseous moles $\Delta n_{\mathrm{gas}} \equiv \sum_{\mathrm{prod,g}} \nu_i - \sum_{\mathrm{react,g}} \nu_j$:
$$\Delta H = \Delta U + \Delta(PV) \approx \Delta U + \Delta n_{\mathrm{gas}}\,R T$$
Notice three regimes:
- When $\Delta n_{\mathrm{gas}} = 0$ (or for all-condensed-phase aqueous/solid reactions), $\Delta H \approx \Delta U$ to within negligible fractions of a joule.
- When $\Delta n_{\mathrm{gas}} > 0$ (net gas production), the system expands against the atmosphere ($w < 0$), so $\Delta H > \Delta U$ (less heat is released at constant $P$ than at constant $V$, or more heat must be supplied).
- When $\Delta n_{\mathrm{gas}} < 0$ (net gas consumption), the atmosphere compresses the system ($w > 0$), so $\Delta H < \Delta U$.

At constant pressure, $dH = \delta q_P$ defines the **constant-pressure heat capacity**:
$$C_p \equiv \left(\dfrac{\partial H}{\partial T}\right)_P = n C_{p,m}$$
For $1\;\mathrm{mol}$ of an ideal gas, $H_m = U_m + P V_m = U_m + R T$. Differentiating with respect to $T$ proves **Mayer's relation**:
$$C_{p,m} = \dfrac{dH_m}{dT} = \dfrac{dU_m}{dT} + R = C_{V,m} + R \quad \Longrightarrow \quad C_{p,m} - C_{V,m} = R$$
Physically, $C_{p,m}$ exceeds $C_{V,m}$ by exactly $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ because heating $1\;\mathrm{mol}$ of an ideal gas by $1\;\mathrm{K}$ at constant pressure requires extra energy $P\Delta V_m = R(1\;\mathrm{K})$ to push back the surroundings.`
        },
        {
          id: 'chem-7-3-b3',
          heading: '3. Constant-Pressure (Coffee-Cup) Solution Calorimetry',
          bodyTex: String.raw`A **coffee-cup calorimeter** consists of nested expanded-polystyrene cups fitted with a lid, stirrer, and precision thermometer, remaining open to constant room pressure ($P = P_{\mathrm{atm}}$). When an aqueous reaction (neutralization, displacement, precipitation, or salt dissolution) runs inside the cup, the insulated enclosure enforces $q_{\mathrm{rxn}} + q_{\mathrm{soln}} + q_{\mathrm{cal}} = 0$:
$$q_P = \Delta H_{\mathrm{rxn}} = -\left(m_{\mathrm{soln}}\,c_s + C_{\mathrm{cal}}\right)\Delta T$$
Dividing by the stoichiometric reaction extent $\xi = \dfrac{n_{\mathrm{lim}}}{\nu_{\mathrm{lim}}}$ (determined by the **limiting reagent**, never the excess reagent) yields the molar reaction enthalpy $\Delta_{\mathrm{r}} H$:
$$\Delta_{\mathrm{r}} H = \dfrac{q_P}{\xi} = -\dfrac{\nu_{\mathrm{lim}}\left(m_{\mathrm{soln}}\,c_s + C_{\mathrm{cal}}\right)\Delta T}{n_{\mathrm{lim}}}$$
Look closely at the sign: if the thermometer temperature **rises** ($\Delta T > 0$), the solution absorbed heat released by the reaction, so $\Delta_{\mathrm{r}} H < 0$ (exothermic); if the thermometer **drops** ($\Delta T < 0$, as in an $\ce{NH4NO3}$ cold pack), the reaction drew heat out of the solution, so $\Delta_{\mathrm{r}} H > 0$ (endothermic).`
        },
        {
          id: 'chem-7-3-b4',
          heading: '4. Constant-Volume (Bomb) Calorimetry and Calibration',
          bodyTex: String.raw`Combustion enthalpies of fuels, foods, and organic solids are measured in a thick-walled stainless-steel **bomb calorimeter** pressurized with excess pure $\ce{O2(g)}$ (typically $25\text{-}30\;\mathrm{atm}$) and submerged in a stirred water jacket. Because the rigid steel bomb prevents any volume change ($\Delta V = 0 \implies w = 0$), the combustion heat transferred into the entire calorimeter assembly (bomb + water bath + stirrer + thermometer) measures strictly $\Delta U$:
$$q_V = \Delta U_{\mathrm{rxn}} = -C_{\mathrm{cal}}\,\Delta T$$
Here $C_{\mathrm{cal}}$ (typically $8\text{-}12\;\mathrm{kJ\cdot K^{-1}}$) is the total heat capacity of the calorimeter assembly, determined beforehand in a **calibration run** by burning a precisely weighed pellet of NIST-standard **benzoic acid** ($\ce{C6H5COOH(s)}$, $\Delta_c U^\circ = -26.434\;\mathrm{kJ\cdot g^{-1}}$) or supplying measured electrical energy $q_{\mathrm{elec}} = I V t$:
$$C_{\mathrm{cal}} = \dfrac{|q_{\mathrm{calib}}|}{\Delta T_{\mathrm{calib}}}$$
Once $\Delta_c U = \dfrac{q_V}{n_{\mathrm{sample}}}$ is obtained from the sample run, the standard constant-pressure enthalpy of combustion follows directly from:
$$\Delta_c H = \Delta_c U + \Delta n_{\mathrm{gas}}\,R T$$
At $298.15\;\mathrm{K}$, always remember that product water in standard combustion equations is **liquid** $\ce{H2O(l)}$ and therefore contributes **zero** to $\Delta n_{\mathrm{gas}}$.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-3-ex1',
          number: '7.3.1',
          title: 'Benzoic Acid Calibration and Bomb Calorimetry of Naphthalene',
          promptTex: String.raw`(a) Burning $1.150\;\mathrm{g}$ of calibration-grade benzoic acid ($\Delta_c U^\circ = -26.434\;\mathrm{kJ\cdot g^{-1}}$) in a bomb calorimeter raises its temperature by $+2.989\;\mathrm{K}$. Determine the calorimeter constant $C_{\mathrm{cal}}$. (b) Next, $0.6410\;\mathrm{g}$ of solid naphthalene ($\ce{C10H8}$, $M = 128.17\;\mathrm{g\cdot mol^{-1}}$) is burned in the same calorimeter at $298.15\;\mathrm{K}$, raising the temperature by $+2.530\;\mathrm{K}$. Compute both $\Delta_c U$ and $\Delta_c H$ (in $\mathrm{kJ\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Write the balanced combustion equation with liquid water $\ce{H2O(l)}$ to obtain the exact $\Delta n_{\mathrm{gas}}$.`,
          solutionTex: String.raw`**(a) Calorimeter calibration constant $C_{\mathrm{cal}}$:**
$$q_{\mathrm{calib}} = (1.150\;\mathrm{g})(26.434\;\mathrm{kJ\cdot g^{-1}}) = 30.399\;\mathrm{kJ}$$
$$C_{\mathrm{cal}} = \dfrac{30.399\;\mathrm{kJ}}{2.989\;\mathrm{K}} = 10.17\;\mathrm{kJ\cdot K^{-1}}$$

**(b) Molar $\Delta_c U$ and $\Delta_c H$ of naphthalene:**
Moles of naphthalene burned:
$$n = \dfrac{0.6410\;\mathrm{g}}{128.17\;\mathrm{g\cdot mol^{-1}}} = 5.0012 \times 10^{-3}\;\mathrm{mol}$$
Heat released at constant volume:
$$q_V = -C_{\mathrm{cal}}\,\Delta T = -(10.170\;\mathrm{kJ\cdot K^{-1}})(2.530\;\mathrm{K}) = -25.731\;\mathrm{kJ}$$
$$\Delta_c U = \dfrac{q_V}{n} = \dfrac{-25.731\;\mathrm{kJ}}{5.0012 \times 10^{-3}\;\mathrm{mol}} = -5145\;\mathrm{kJ\cdot mol^{-1}}$$
Balanced combustion equation at $298.15\;\mathrm{K}$:
$$\ce{C10H8(s) + 12 O2(g) -> 10 CO2(g) + 4 H2O(l)}$$
Counting gases only gives $\Delta n_{\mathrm{gas}} = 10 - 12 = -2\;\mathrm{mol}$:
$$\Delta_c H = \Delta_c U + \Delta n_{\mathrm{gas}}\,R T = -5145.0 + \dfrac{(-2)(8.31446)(298.15)}{1000} = -5145.0 - 4.96 = -5150\;\mathrm{kJ\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-7-3-ex2',
          number: '7.3.2',
          title: 'Coffee-Cup Calorimetry of Acid-Base Neutralization with Limiting Reagent',
          promptTex: String.raw`In a coffee-cup calorimeter ($C_{\mathrm{cal}} = 28.0\;\mathrm{J\cdot K^{-1}}$), $75.0\;\mathrm{mL}$ of $1.20\;\mathrm{M}\;\ce{HCl(aq)}$ is mixed with $100.0\;\mathrm{mL}$ of $0.800\;\mathrm{M}\;\ce{NaOH(aq)}$, both initially at $21.50\;^\circ\mathrm{C}$. After mixing, the temperature rises to $27.38\;^\circ\mathrm{C}$. Assuming the combined solution has density $1.00\;\mathrm{g\cdot mL^{-1}}$ and specific heat $4.184\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, calculate the molar enthalpy of neutralization $\Delta_{\mathrm{neut}} H$ (in $\mathrm{kJ\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Identify the limiting reagent between $\ce{HCl}$ and $\ce{NaOH}$ before dividing $q_P$ by moles of water formed.`,
          solutionTex: String.raw`**Step 1: Determine moles of $\ce{H2O}$ formed (limiting reagent).**
$$n_{\ce{HCl}} = (0.0750\;\mathrm{L})(1.20\;\mathrm{mol\cdot L^{-1}}) = 0.0900\;\mathrm{mol}$$
$$n_{\ce{NaOH}} = (0.1000\;\mathrm{L})(0.800\;\mathrm{mol\cdot L^{-1}}) = 0.0800\;\mathrm{mol}$$
From $\ce{H+(aq) + OH-(aq) -> H2O(l)}$, $\ce{NaOH}$ is limiting, so $n_{\ce{H2O}} = 0.0800\;\mathrm{mol}$.

**Step 2: Constant-pressure heat of reaction $q_P$.**
Total solution mass $m_{\mathrm{soln}} = (75.0 + 100.0\;\mathrm{mL})(1.00\;\mathrm{g\cdot mL^{-1}}) = 175.0\;\mathrm{g}$, and $\Delta T = 27.38 - 21.50 = +5.88\;\mathrm{K}$:
$$C_{\mathrm{total}} = m_{\mathrm{soln}} c_s + C_{\mathrm{cal}} = (175.0)(4.184) + 28.0 = 732.2 + 28.0 = 760.2\;\mathrm{J\cdot K^{-1}}$$
$$q_P = -C_{\mathrm{total}}\,\Delta T = -(760.2\;\mathrm{J\cdot K^{-1}})(5.88\;\mathrm{K}) = -4470\;\mathrm{J} = -4.470\;\mathrm{kJ}$$

**Step 3: Molar enthalpy of neutralization.**
$$\Delta_{\mathrm{neut}} H = \dfrac{-4.470\;\mathrm{kJ}}{0.0800\;\mathrm{mol}} = -55.9\;\mathrm{kJ\cdot mol^{-1}}$$
This matches the universal strong-acid/strong-base neutralization value ($-55.84\;\mathrm{kJ\cdot mol^{-1}}$).`
        },
        {
          id: 'chem-7-3-ex3',
          number: '7.3.3',
          title: 'Endothermic Dissolution Enthalpy of an Ammonium Nitrate Cold Pack',
          promptTex: String.raw`Dissolving $8.004\;\mathrm{g}$ of solid $\ce{NH4NO3}$ ($M = 80.043\;\mathrm{g\cdot mol^{-1}}$) in $100.0\;\mathrm{g}$ of water inside a coffee-cup calorimeter ($C_{\mathrm{cal}} = 15.0\;\mathrm{J\cdot K^{-1}}$) causes the temperature to drop from $24.00\;^\circ\mathrm{C}$ to $18.28\;^\circ\mathrm{C}$. Given that the resulting $108.0\;\mathrm{g}$ solution has specific heat $c_s = 4.02\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}$, calculate the molar enthalpy of solution $\Delta_{\mathrm{soln}} H$ of $\ce{NH4NO3(s)}$.`,
          stepsNote: String.raw`Include the mass of the dissolved salt in the final solution mass ($100.0 + 8.004 = 108.0\;\mathrm{g}$) and watch the double negative giving $\Delta_{\mathrm{soln}} H > 0$.`,
          solutionTex: String.raw`**Step 1: Moles of $\ce{NH4NO3}$ dissolved.**
$$n = \dfrac{8.004\;\mathrm{g}}{80.043\;\mathrm{g\cdot mol^{-1}}} = 0.1000\;\mathrm{mol}$$

**Step 2: Heat absorbed by the dissolution process ($\Delta T = 18.28 - 24.00 = -5.72\;\mathrm{K}$).**
$$C_{\mathrm{total}} = (108.0\;\mathrm{g})(4.02\;\mathrm{J\cdot g^{-1}\cdot K^{-1}}) + 15.0\;\mathrm{J\cdot K^{-1}} = 434.16 + 15.0 = 449.16\;\mathrm{J\cdot K^{-1}}$$
$$q_P = -C_{\mathrm{total}}\,\Delta T = -(449.16\;\mathrm{J\cdot K^{-1}})(-5.72\;\mathrm{K}) = +2569\;\mathrm{J} = +2.569\;\mathrm{kJ}$$

**Step 3: Molar enthalpy of solution.**
$$\Delta_{\mathrm{soln}} H = \dfrac{+2.569\;\mathrm{kJ}}{0.1000\;\mathrm{mol}} = +25.7\;\mathrm{kJ\cdot mol^{-1}}$$
Because lattice separation of $\ce{NH4+}$ and $\ce{NO3-}$ costs more energy than ion hydration returns, dissolution is strongly endothermic ($\Delta_{\mathrm{soln}} H > 0$).`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-3-p1',
          number: '7.3.1',
          title: String.raw`Converting $\Delta H$ to $\Delta U$ for Ammonia Synthesis`,
          difficulty: 'Foundational',
          promptTex: String.raw`For the Haber-Bosch synthesis $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, the standard reaction enthalpy at $298.15\;\mathrm{K}$ is $\Delta_{\mathrm{r}} H^\circ = -91.8\;\mathrm{kJ\cdot mol^{-1}}$. Calculate $\Delta_{\mathrm{r}} U^\circ$ (in $\mathrm{kJ\cdot mol^{-1}}$) at $298.15\;\mathrm{K}$.`,
          hintTex: String.raw`Rearrange $\Delta H = \Delta U + \Delta n_{\mathrm{gas}} R T$ to $\Delta U = \Delta H - \Delta n_{\mathrm{gas}} R T$ with $\Delta n_{\mathrm{gas}} = 2 - 4 = -2$.`,
          solutionTex: String.raw`Here $\Delta n_{\mathrm{gas}} = 2 - (1 + 3) = -2\;\mathrm{mol}$ per mole of reaction:
$$\Delta_{\mathrm{r}} U^\circ = \Delta_{\mathrm{r}} H^\circ - \Delta n_{\mathrm{gas}}\,R T = -91.8\;\mathrm{kJ\cdot mol^{-1}} - \dfrac{(-2)(8.31446)(298.15)}{1000}\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} U^\circ = -91.8 + 4.96 = -86.8\;\mathrm{kJ\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-7-3-p2',
          number: '7.3.2',
          title: 'Bomb Calorimetry of Sucrose',
          difficulty: 'Standard',
          promptTex: String.raw`Burning $1.369\;\mathrm{g}$ of sucrose ($\ce{C12H22O11(s)}$, $M = 342.30\;\mathrm{g\cdot mol^{-1}}$) in a calibrated bomb calorimeter ($C_{\mathrm{cal}} = 8.450\;\mathrm{kJ\cdot K^{-1}}$) at $298.15\;\mathrm{K}$ increases the temperature by $+2.671\;\mathrm{K}$. Write the balanced combustion equation and calculate both $\Delta_c U$ and $\Delta_c H$ (in $\mathrm{kJ\cdot mol^{-1}}$).`,
          hintTex: String.raw`Check $\Delta n_{\mathrm{gas}}$ carefully for $\ce{C12H22O11(s) + 12 O2(g) -> 12 CO2(g) + 11 H2O(l)}$.`,
          solutionTex: String.raw`**Step 1: Moles of sucrose burned.**
$$n = \dfrac{1.369\;\mathrm{g}}{342.30\;\mathrm{g\cdot mol^{-1}}} = 3.9994 \times 10^{-3}\;\mathrm{mol}$$

**Step 2: Constant-volume combustion energy $\Delta_c U$.**
$$q_V = -C_{\mathrm{cal}}\,\Delta T = -(8.450\;\mathrm{kJ\cdot K^{-1}})(2.671\;\mathrm{K}) = -22.570\;\mathrm{kJ}$$
$$\Delta_c U = \dfrac{-22.570\;\mathrm{kJ}}{3.9994 \times 10^{-3}\;\mathrm{mol}} = -5643\;\mathrm{kJ\cdot mol^{-1}}$$

**Step 3: Constant-pressure combustion enthalpy $\Delta_c H$.**
Balanced equation: $\ce{C12H22O11(s) + 12 O2(g) -> 12 CO2(g) + 11 H2O(l)}$.
Since $\Delta n_{\mathrm{gas}} = 12 - 12 = 0$:
$$\Delta_c H = \Delta_c U + (0)RT = -5643\;\mathrm{kJ\cdot mol^{-1}}$$
For carbohydrates ($\ce{C_x(H2O)_y}$), $1\;\mathrm{mol}\;\ce{CO2}$ replaces $1\;\mathrm{mol}\;\ce{O2}$ exactly, so $\Delta_c H = \Delta_c U$.`
        },
        {
          id: 'chem-7-3-p3',
          number: '7.3.3',
          title: String.raw`Deriving $q_P = \Delta H$ and Mayer’s Heat Capacity Relation`,
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Starting from $H \equiv U + PV$ and the First Law $dU = \delta q + \delta w$, prove that $dH = \delta q_P$ for any closed-system process at constant pressure involving $P$-$V$ work only, and determine what extra term appears if non-$P$-$V$ work $\delta w_{\mathrm{non}\text{-}PV}$ (such as electrical work in a battery) is also present. (b) Use $H_m = U_m + PV_m$ to prove $C_{p,m} - C_{V,m} = R$ for an ideal gas.`,
          hintTex: String.raw`Write $\delta w = -P\,dV + \delta w_{\mathrm{non}\text{-}PV}$ inside $dH = dU + P\,dV + V\,dP$.`,
          solutionTex: String.raw`**(a) Constant-pressure heat flow:**
Differentiating $H = U + PV$ gives $dH = dU + P\,dV + V\,dP$. Substituting $dU = \delta q - P_{\mathrm{ext}}\,dV + \delta w_{\mathrm{non}\text{-}PV}$:
$$dH = \delta q + (P - P_{\mathrm{ext}})\,dV + V\,dP + \delta w_{\mathrm{non}\text{-}PV}$$
At constant pressure in mechanical equilibrium ($P = P_{\mathrm{ext}} = \text{const.}$, $dP = 0$):
$$dH = \delta q_P + \delta w_{\mathrm{non}\text{-}PV}$$
When only $P$-$V$ work occurs ($\delta w_{\mathrm{non}\text{-}PV} = 0$), this reduces identically to $dH = \delta q_P$, or $\Delta H = q_P$. (If a galvanic cell delivers electrical work $\delta w_{\mathrm{elec}} \neq 0$ at constant $P$, then $q_P = \Delta H - w_{\mathrm{elec}} \neq \Delta H$.)

**(b) Mayer's relation for an ideal gas:**
For $1\;\mathrm{mol}$ of an ideal gas, $P V_m = R T$, so $H_m(T) = U_m(T) + R T$. Because both $H_m$ and $U_m$ depend solely on temperature $T$ for an ideal gas:
$$C_{p,m} = \left(\dfrac{\partial H_m}{\partial T}\right)_P = \dfrac{dU_m}{dT} + \dfrac{d(RT)}{dT} = C_{V,m} + R \quad \Longrightarrow \quad C_{p,m} - C_{V,m} = R$$`
        }
      ],
      formulaSheet: [
        {
          name: 'Definition of Enthalpy & Constant-P Heat',
          formulaTex: String.raw`H \equiv U + P V, \qquad \Delta H = q_P\;(\text{constant } P,\;P\text{-}V\text{ work only})`,
          conditionNote: String.raw`Enthalpy is an extensive state function; $\Delta H < 0$ exothermic, $\Delta H > 0$ endothermic.`
        },
        {
          name: 'Enthalpy-Internal Energy Conversion',
          formulaTex: String.raw`\Delta H = \Delta U + \Delta n_{\mathrm{gas}}\,R T`,
          conditionNote: String.raw`Count gaseous moles only in $\Delta n_{\mathrm{gas}} = n_{\mathrm{gas,prod}} - n_{\mathrm{gas,react}}$; divide $RT$ by $1000$ when working in $\mathrm{kJ}$.`
        },
        {
          name: 'Mayer’s Relation',
          formulaTex: String.raw`C_{p,m} - C_{V,m} = R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}`,
          conditionNote: String.raw`Exact for any ideal gas.`
        },
        {
          name: 'Coffee-Cup Calorimetry (Constant P)',
          formulaTex: String.raw`\Delta H_{\mathrm{rxn}} = q_P = -\left(m_{\mathrm{soln}} c_s + C_{\mathrm{cal}}\right)\Delta T, \qquad \Delta_{\mathrm{r}} H = \dfrac{q_P}{\xi}`,
          conditionNote: String.raw`Divide by stoichiometric extent $\xi = \dfrac{n_{\mathrm{lim}}}{\nu_{\mathrm{lim}}}$ of the limiting reagent.`
        },
        {
          name: 'Bomb Calorimetry (Constant V)',
          formulaTex: String.raw`\Delta U_{\mathrm{rxn}} = q_V = -C_{\mathrm{cal}}\,\Delta T, \qquad C_{\mathrm{cal}} = \dfrac{|q_{\mathrm{calib}}|}{\Delta T_{\mathrm{calib}}}`,
          conditionNote: String.raw`Rigid steel bomb enforces $w = 0$; convert $\Delta_c U$ to $\Delta_c H$ using $\Delta n_{\mathrm{gas}} R T$.`
        },
        {
          name: 'Benzoic Acid Bomb Standard',
          formulaTex: String.raw`\Delta_c U^\circ(\ce{C6H5COOH(s)}) = -26.434\;\mathrm{kJ\cdot g^{-1}}`,
          conditionNote: String.raw`Primary thermochemical calibration standard at $298.15\;\mathrm{K}$.`
        }
      ],
      commonMistakes: [
        String.raw`Counting liquid water $\ce{H2O(l)}$ inside $\Delta n_{\mathrm{gas}}$ when converting bomb-calorimeter $\Delta_c U$ to $\Delta_c H$ at $298.15\;\mathrm{K}$: only gaseous reactants and products belong in $\Delta n_{\mathrm{gas}}$.`,
        String.raw`Forgetting to divide $\Delta n_{\mathrm{gas}} R T$ (which is in $\mathrm{J\cdot mol^{-1}}$ when $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) by $1000$ before adding it to $\Delta U$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
        String.raw`Dividing coffee-cup heat $q_P$ by the moles of the **excess** reagent instead of the **limiting** reagent, or omitting the solute mass when weighing a concentrated salt dissolution.`,
        String.raw`Confusing the sign of $\Delta T$ with the sign of $\Delta H$: when a solution warms ($\Delta T > 0$), the reaction **released** heat, so $\Delta H < 0$.`
      ]
    },
    {
      id: 'chem-7-4',
      chapterNumber: 7,
      sectionCode: '7.4',
      title: 'Hess’s Law and Algebraic Manipulation of Thermochemical Equations',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-7-3'],
      learningObjectives: [
        String.raw`State **Hess's law of constant heat summation** as a direct consequence of enthalpy being a state function and apply its three algebraic operations (scaling, reversal, summation).`,
        String.raw`Construct systematic multi-step linear combinations of thermochemical equations to solve for inaccessible reaction enthalpies, verifying cancellation of every intermediate species and physical state.`,
        String.raw`Determine enthalpies of reactions impossible to measure directly in a calorimeter, including incomplete combustion ($\ce{CO}$), allotropic transitions ($\ce{C(gr) -> C(diamond)}$), and salt hydration ($\ce{CuSO4 -> CuSO4\cdot 5 H2O}$).`,
        String.raw`Derive and apply the combustion-based Hess's law formula $\Delta_{\mathrm{r}} H^\circ = \sum \nu_R \Delta_c H^\circ(\text{react}) - \sum \nu_P \Delta_c H^\circ(\text{prod})$ and contrast its sign convention with enthalpies of formation.`
      ],
      overviewTex: String.raw`Many reactions of major chemical interest cannot be measured cleanly inside a calorimeter: burning graphite to pure carbon monoxide inevitably produces a mixture of $\ce{CO}$ and $\ce{CO2}$, turning graphite into diamond requires extreme geological pressures, and hydrating anhydrous salts is too slow to measure directly. Because enthalpy $H$ is a strict state function, **Hess's law** allows us to replace any difficult direct pathway with any convenient chain of measurable intermediate reactions and add their $\Delta H$ values algebraically.`,
      lectureBlocks: [
        {
          id: 'chem-7-4-b1',
          heading: '1. Path Independence and the Three Algebraic Rules of Hess’s Law',
          bodyTex: String.raw`**Hess's Law of Constant Heat Summation** states that if a chemical reaction can be expressed as the algebraic sum of two or more elementary or measurable steps, then the overall enthalpy change equals the exact algebraic sum of the enthalpy changes of those individual steps:
$$\Delta H_{\mathrm{overall}} = \sum_{k} c_k\,\Delta H_k$$
This property holds strictly because enthalpy is a **state function**: $\Delta H = H(\text{final}) - H(\text{initial})$ depends only on the initial reactants and final products (including their exact physical states, temperatures, and pressures), never on the sequence of intermediate species traversed.

Three algebraic rules govern manipulating thermochemical equations:
1. **Stoichiometric scaling:** Multiplying every coefficient in an equation by a positive scalar $k$ multiplies $\Delta H$ by $k$.
2. **Direction reversal:** Reversing reactants and products negates the sign of $\Delta H$ ($\Delta H_{\mathrm{rev}} = -\Delta H_{\mathrm{fwd}}$).
3. **Equation summation:** Adding two or more balanced equations cancels identical species (in **identical physical states.**) appearing on opposite sides, and the overall $\Delta H$ is the exact sum of the component $\Delta H$ values.

Note a crucial phase-state pitfall: $\ce{H2O(l)}$ and $\ce{H2O(g)}$ **do not cancel**. If one equation yields $\ce{H2O(l)}$ and another consumes $\ce{H2O(g)}$, you must explicitly insert the vaporization step $\ce{H2O(l) -> H2O(g)}$ ($\Delta_{\mathrm{vap}} H^\circ = +44.01\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$).`
        },
        {
          id: 'chem-7-4-b2',
          heading: '2. The Anchor-Species Strategy for Multi-Step Cycles',
          bodyTex: String.raw`When combining three, four, or five given thermochemical equations to construct a target reaction, random trial and error wastes time. Instead, follow the systematic **anchor-species algorithm**:
1. **Identify anchor species:** Find species in the **target** equation that appear in **only one** of the given equations.
2. **Lock orientation and multiplier:** Reverse and/or scale each anchor equation immediately so that its anchor species appears on the exact target side with the exact target stoichiometric coefficient.
3. **Eliminate intermediates:** Adjust any remaining non-anchor equations (such as $\ce{O2}$, $\ce{CO2}$, or phase transitions like $\ce{H2O(l) <=> H2O(g)}$) purely to cancel every intermediate species absent from the target equation.
4. **Verify exact algebraic cancellation:** Sum left-hand sides and right-hand sides term by term. If even one $\dfrac{1}{2}\ce{O2}$ or phase label fails to cancel, recheck your multipliers before summing the $\Delta H$ values.`
        },
        {
          id: 'chem-7-4-b3',
          heading: '3. Indirect Calorimetry: Allotropes, Combustion Cycles, and Salt Hydration',
          bodyTex: String.raw`Hess's law powers three classic classes of indirect thermochemical measurements:

1. **Combustion Cycles:** Almost any organic compound or elemental allotrope burns cleanly and completely to $\ce{CO2(g)}$ and $\ce{H2O(l)}$ in a bomb calorimeter. Because combustion converts both reactants and products into the **same** set of fully oxidized products, a Hess's law cycle running forward from reactants to combustion products and backwards from combustion products to target products gives:
$$\Delta_{\mathrm{r}} H^\circ = \sum_{\mathrm{react}} \nu_R\,\Delta_c H^\circ(\text{reactants}) - \sum_{\mathrm{prod}} \nu_P\,\Delta_c H^\circ(\text{products})$$
Notice that the subtraction order for **combustion** enthalpies is **Reactants minus Products** (the exact opposite of formation enthalpies). For example, the graphite-to-diamond transition enthalpy is simply $\Delta_{\mathrm{trs}} H^\circ = \Delta_c H^\circ(\ce{C(gr)}) - \Delta_c H^\circ(\ce{C(diamond)})$.

2. **Hydration Enthalpies of Crystalline Salts:** Adding $5\;\mathrm{mol}$ of liquid water to $1\;\mathrm{mol}$ of anhydrous $\ce{CuSO4(s)}$ to form solid $\ce{CuSO4\cdot 5 H2O(s)}$ cannot be timed cleanly in a calorimeter because partial hydration and clumping occur. Instead, we dissolve anhydrous $\ce{CuSO4(s)}$ ($\Delta_{\mathrm{soln}} H_1$) and hydrated $\ce{CuSO4\cdot 5 H2O(s)}$ ($\Delta_{\mathrm{soln}} H_2$) separately into a large excess of water to reach the **identical dilute aqueous state** ($\ce{Cu^{2+}(aq) + SO4^{2-}(aq)}$). Subtracting the two dissolution steps immediately yields $\Delta_{\mathrm{hyd}} H^\circ = \Delta_{\mathrm{soln}} H_1 - \Delta_{\mathrm{soln}} H_2$.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-4-ex1',
          number: '7.4.1',
          title: 'Indirect Determination of the Formation Enthalpy of Methane',
          promptTex: String.raw`Using standard combustion enthalpies at $298.15\;\mathrm{K}$:
1. $\ce{C(graphite) + O2(g) -> CO2(g)}$, $\quad \Delta H_1^\circ = -393.51\;\mathrm{kJ}$
2. $\ce{H2(g) + \dfrac{1}{2} O2(g) -> H2O(l)}$, $\quad \Delta H_2^\circ = -285.83\;\mathrm{kJ}$
3. $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)}$, $\quad \Delta H_3^\circ = -890.36\;\mathrm{kJ}$

Calculate the standard enthalpy of formation of methane for $\ce{C(graphite) + 2 H2(g) -> CH4(g)}$.`,
          stepsNote: String.raw`Every target species ($\ce{C(graphite)}$, $\ce{H2(g)}$, $\ce{CH4(g)}$) is a unique anchor in one of the three given equations.`,
          solutionTex: String.raw`Lock each anchor species to match the target $\ce{C(graphite) + 2 H2(g) -> CH4(g)}$:
- Keep Equation (1) as written (gives $1\;\ce{C(graphite)}$ on left): $\Delta H = -393.51\;\mathrm{kJ}$.
- Multiply Equation (2) by $2$ (gives $2\;\ce{H2(g)}$ on left):
$$\ce{2 H2(g) + O2(g) -> 2 H2O(l)}, \qquad 2\Delta H_2^\circ = 2(-285.83) = -571.66\;\mathrm{kJ}$$
- Reverse Equation (3) (places $1\;\ce{CH4(g)}$ on right):
$$\ce{CO2(g) + 2 H2O(l) -> CH4(g) + 2 O2(g)}, \qquad -\Delta H_3^\circ = +890.36\;\mathrm{kJ}$$

**Sum and verify cancellation:**
Left side: $\ce{C(gr) + O2 + 2 H2 + O2 + CO2 + 2 H2O(l)}$.
Right side: $\ce{CO2 + 2 H2O(l) + CH4 + 2 O2}$.
Canceling $\ce{CO2(g)}$, $2\;\ce{H2O(l)}$, and $2\;\ce{O2(g)}$ leaves exactly $\ce{C(graphite) + 2 H2(g) -> CH4(g)}$:
$$\Delta_f H^\circ(\ce{CH4(g)}) = -393.51 - 571.66 + 890.36 = -74.81\;\mathrm{kJ\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-7-4-ex2',
          number: '7.4.2',
          title: 'Four-Step Hess’s Law Synthesis of Diborane',
          promptTex: String.raw`Diborane ($\ce{B2H6(g)}$) cannot be synthesized cleanly from its elements inside a calorimeter. Determine $\Delta_f H^\circ$ for $\ce{2 B(s) + 3 H2(g) -> B2H6(g)}$ at $298.15\;\mathrm{K}$ from the following four measured reactions:
1. $\ce{2 B(s) + \dfrac{3}{2} O2(g) -> B2O3(s)}$, $\quad \Delta H_1^\circ = -1273.5\;\mathrm{kJ}$
2. $\ce{B2H6(g) + 3 O2(g) -> B2O3(s) + 3 H2O(g)}$, $\quad \Delta H_2^\circ = -2035.0\;\mathrm{kJ}$
3. $\ce{H2(g) + \dfrac{1}{2} O2(g) -> H2O(l)}$, $\quad \Delta H_3^\circ = -285.83\;\mathrm{kJ}$
4. $\ce{H2O(l) -> H2O(g)}$, $\quad \Delta H_4^\circ = +44.01\;\mathrm{kJ}$`,
          stepsNote: String.raw`Watch the physical state of water: Equation (2) contains $\ce{H2O(g)}$ whereas Equation (3) produces $\ce{H2O(l)}$, so Equation (4) bridges the phase gap.`,
          solutionTex: String.raw`Apply the anchor-species strategy:
- Keep Equation (1) ($\times 1$) for $2\;\ce{B(s)}$ on left: $\Delta H = -1273.5\;\mathrm{kJ}$.
- Reverse Equation (2) ($\times -1$) for $\ce{B2H6(g)}$ on right:
$$\ce{B2O3(s) + 3 H2O(g) -> B2H6(g) + 3 O2(g)}, \qquad -\Delta H_2^\circ = +2035.0\;\mathrm{kJ}$$
- Multiply Equation (3) by $3$ for $3\;\ce{H2(g)}$ on left:
$$\ce{3 H2(g) + \dfrac{3}{2} O2(g) -> 3 H2O(l)}, \qquad 3\Delta H_3^\circ = 3(-285.83) = -857.49\;\mathrm{kJ}$$
- Multiply Equation (4) by $3$ to convert $3\;\ce{H2O(l)}$ into $3\;\ce{H2O(g)}$ so all water cancels:
$$\ce{3 H2O(l) -> 3 H2O(g)}, \qquad 3\Delta H_4^\circ = 3(+44.01) = +132.03\;\mathrm{kJ}$$

**Cancellation check:**
- $\ce{B2O3(s)}$: $1$ right in (1), $1$ left in $(-2)$ $\to$ cancels.
- $\ce{O2(g)}$: $\dfrac{3}{2} + \dfrac{3}{2} = 3$ left, $3$ right $\to$ cancels.
- $\ce{H2O(l)}$: $3$ right in $3(3)$, $3$ left in $3(4)$ $\to$ cancels.
- $\ce{H2O(g)}$: $3$ left in $(-2)$, $3$ right in $3(4)$ $\to$ cancels.

Summing the four enthalpy contributions:
$$\Delta_f H^\circ(\ce{B2H6(g)}) = -1273.5 + 2035.0 - 857.49 + 132.03 = +36.0\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\Delta_f H^\circ > 0$, diborane is thermodynamically endothermic with respect to its elements.`
        },
        {
          id: 'chem-7-4-ex3',
          number: '7.4.3',
          title: 'Enthalpy of Hydration of Anhydrous Copper(II) Sulfate',
          promptTex: String.raw`In two separate coffee-cup experiments at $298.15\;\mathrm{K}$, dissolving $1\;\mathrm{mol}$ of anhydrous $\ce{CuSO4(s)}$ into excess water releases $66.5\;\mathrm{kJ}$ ($\Delta_{\mathrm{soln}} H_1^\circ = -66.5\;\mathrm{kJ\cdot mol^{-1}}$), whereas dissolving $1\;\mathrm{mol}$ of blue pentahydrate $\ce{CuSO4\cdot 5 H2O(s)}$ into excess water absorbs $11.7\;\mathrm{kJ}$ ($\Delta_{\mathrm{soln}} H_2^\circ = +11.7\;\mathrm{kJ\cdot mol^{-1}}$). Determine the enthalpy of hydration:
$$\ce{CuSO4(s) + 5 H2O(l) -> CuSO4\cdot 5 H2O(s)}$$`,
          stepsNote: String.raw`Both dissolution processes terminate at the exact same dilute aqueous solution ($\ce{Cu^{2+}(aq) + SO4^{2-}(aq)}$).`,
          solutionTex: String.raw`Write the two measured dissolution equations explicitly:
1. $\ce{CuSO4(s) + \text{excess } H2O(l) -> Cu^{2+}(aq) + SO4^{2-}(aq)}$, $\quad \Delta H_1^\circ = -66.5\;\mathrm{kJ}$
2. $\ce{CuSO4\cdot 5 H2O(s) + \text{excess } H2O(l) -> Cu^{2+}(aq) + SO4^{2-}(aq) + 5 H2O(l)}$, $\quad \Delta H_2^\circ = +11.7\;\mathrm{kJ}$

Keep Equation (1) and reverse Equation (2), then sum:
$$\ce{CuSO4(s) + 5 H2O(l) -> CuSO4\cdot 5 H2O(s)}$$
$$\Delta_{\mathrm{hyd}} H^\circ = \Delta H_1^\circ - \Delta H_2^\circ = -66.5 - (+11.7) = -78.2\;\mathrm{kJ\cdot mol^{-1}}$$
Hydration of white anhydrous $\ce{CuSO4}$ to blue pentahydrate is strongly exothermic because water ligands coordinate directly to $\ce{Cu^{2+}}$ ions in the crystal lattice.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-4-p1',
          number: '7.4.1',
          title: 'Enthalpy of the Graphite-to-Diamond Transition',
          difficulty: 'Foundational',
          promptTex: String.raw`At $298.15\;\mathrm{K}$, the standard combustion enthalpies of graphite and diamond to $\ce{CO2(g)}$ are $\Delta_c H^\circ(\ce{C(graphite)}) = -393.51\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_c H^\circ(\ce{C(diamond)}) = -395.40\;\mathrm{kJ\cdot mol^{-1}}$. Calculate $\Delta_{\mathrm{trs}} H^\circ$ for $\ce{C(graphite) -> C(diamond)}$. Which allotrope lies lower in enthalpy?`,
          hintTex: String.raw`Keep the graphite combustion equation and reverse the diamond combustion equation.`,
          solutionTex: String.raw`Combining $\ce{C(gr) + O2(g) -> CO2(g)}$ ($-393.51\;\mathrm{kJ}$) with reversed $\ce{CO2(g) -> C(diamond) + O2(g)}$ ($+395.40\;\mathrm{kJ}$):
$$\Delta_{\mathrm{trs}} H^\circ = -393.51 + 395.40 = +1.89\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\Delta_{\mathrm{trs}} H^\circ > 0$, **graphite** lies $1.89\;\mathrm{kJ\cdot mol^{-1}}$ lower in enthalpy than diamond at $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$.`
        },
        {
          id: 'chem-7-4-p2',
          number: '7.4.2',
          title: 'Four-Step Hess’s Law Cycle for Steam Methane Reforming',
          difficulty: 'Standard',
          promptTex: String.raw`Steam methane reforming ($\ce{CH4(g) + H2O(g) -> CO(g) + 3 H2(g)}$) is the primary industrial route to hydrogen gas. Calculate $\Delta_{\mathrm{r}} H^\circ$ at $298.15\;\mathrm{K}$ from:
1. $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)}$, $\quad \Delta H_1^\circ = -890.36\;\mathrm{kJ}$
2. $\ce{CO(g) + \dfrac{1}{2} O2(g) -> CO2(g)}$, $\quad \Delta H_2^\circ = -282.98\;\mathrm{kJ}$
3. $\ce{H2(g) + \dfrac{1}{2} O2(g) -> H2O(l)}$, $\quad \Delta H_3^\circ = -285.83\;\mathrm{kJ}$
4. $\ce{H2O(l) -> H2O(g)}$, $\quad \Delta H_4^\circ = +44.01\;\mathrm{kJ}$`,
          hintTex: String.raw`Use $\ce{CH4}$ (eq. 1), $\ce{CO}$ (reverse eq. 2), $3\;\ce{H2}$ (reverse $3\times$ eq. 3), and $\ce{H2O(g)}$ (reverse eq. 4).`,
          solutionTex: String.raw`Form the linear combination $(1) - (2) - 3(3) - (4)$:
- $(1)$: $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(l)}$, $\quad -890.36\;\mathrm{kJ}$
- $-(2)$: $\ce{CO2(g) -> CO(g) + \dfrac{1}{2} O2(g)}$, $\quad +282.98\;\mathrm{kJ}$
- $-3(3)$: $\ce{3 H2O(l) -> 3 H2(g) + \dfrac{3}{2} O2(g)}$, $\quad +3(285.83) = +857.49\;\mathrm{kJ}$
- $-(4)$: $\ce{H2O(g) -> H2O(l)}$, $\quad -44.01\;\mathrm{kJ}$

Verify cancellation: $\ce{CO2(g)}$ ($1$ right, $1$ left), $\ce{O2(g)}$ ($2$ left, $\dfrac{1}{2} + \dfrac{3}{2} = 2$ right), $\ce{H2O(l)}$ ($3$ left, $2 + 1 = 3$ right). Only $\ce{CH4(g) + H2O(g) -> CO(g) + 3 H2(g)}$ survives:
$$\Delta_{\mathrm{r}} H^\circ = -890.36 + 282.98 + 857.49 - 44.01 = +206.10\;\mathrm{kJ\cdot mol^{-1}}$$
Steam reforming is strongly endothermic, requiring high furnace temperatures ($700\text{-}1000\;^\circ\mathrm{C}$).`
        },
        {
          id: 'chem-7-4-p3',
          number: '7.4.3',
          title: 'Proof of the General Combustion-Enthalpy Formula',
          difficulty: 'Derivation',
          promptTex: String.raw`Consider any balanced reaction among organic compounds containing only $\ce{C}$, $\ce{H}$, and $\ce{O}$: $\sum_i \nu_{R,i} R_i \to \sum_j \nu_{P,j} P_j$. Using Hess's law with complete combustion to $\ce{CO2(g)}$ and $\ce{H2O(l)}$ as the common intermediate state, prove rigorously that $\Delta_{\mathrm{r}} H^\circ = \sum_i \nu_{R,i}\,\Delta_c H^\circ(R_i) - \sum_j \nu_{P,j}\,\Delta_c H^\circ(P_j)$.`,
          hintTex: String.raw`Show that because total $\ce{C}$, $\ce{H}$, and $\ce{O}$ atoms are strictly conserved between reactants and products, both sides burn to the exact same molar amounts of $\ce{CO2(g)}$ and $\ce{H2O(l)}$ while consuming the exact same net $\ce{O2(g)}$.`,
          solutionTex: String.raw`Let the total numbers of carbon, hydrogen, and oxygen atoms across all reactants be $N_{\ce{C}}$, $N_{\ce{H}}$, and $N_{\ce{O}}$. By elemental mass conservation in a balanced equation, the products contain the exact same atom counts $N_{\ce{C}}$, $N_{\ce{H}}$, and $N_{\ce{O}}$.

Therefore, burning the entire stoichiometric reactant ensemble produces an identical combustion state $\mathcal{C} = N_{\ce{C}}\,\ce{CO2(g)} + \dfrac{N_{\ce{H}}}{2}\,\ce{H2O(l)}$ while consuming $n_{\ce{O2}} = N_{\ce{C}} + \dfrac{N_{\ce{H}}}{4} - \dfrac{N_{\ce{O}}}{2}$ moles of $\ce{O2(g)}$:
$$\text{Step 1: }\;\sum_i \nu_{R,i} R_i + n_{\ce{O2}}\,\ce{O2(g)} \longrightarrow \mathcal{C}, \qquad \Delta H_1^\circ = \sum_i \nu_{R,i}\,\Delta_c H^\circ(R_i)$$
Burning the entire product ensemble reaches the **exact same** state $\mathcal{C}$ with the **exact same** $n_{\ce{O2}}$:
$$\text{Step 2: }\;\sum_j \nu_{P,j} P_j + n_{\ce{O2}}\,\ce{O2(g)} \longrightarrow \mathcal{C}, \qquad \Delta H_2^\circ = \sum_j \nu_{P,j}\,\Delta_c H^\circ(P_j)$$
Adding Step 1 and the reverse of Step 2 cancels both $\mathcal{C}$ and $n_{\ce{O2}}\,\ce{O2(g)}$ identically, yielding:
$$\Delta_{\mathrm{r}} H^\circ = \Delta H_1^\circ - \Delta H_2^\circ = \sum_i \nu_{R,i}\,\Delta_c H^\circ(R_i) - \sum_j \nu_{P,j}\,\Delta_c H^\circ(P_j)$$
Unlike $\Delta_f H^\circ$ (Products minus Reactants), $\Delta_c H^\circ$ always uses **Reactants minus Products**.`
        }
      ],
      formulaSheet: [
        {
          name: 'Hess’s Law of Constant Heat Summation',
          formulaTex: String.raw`\Delta H_{\mathrm{overall}} = \sum_{k} c_k\,\Delta H_k`,
          conditionNote: String.raw`Scaling multiplies $\Delta H$ by $c_k$; reversing flips the sign ($c_k < 0$).`
        },
        {
          name: 'Combustion-Cycle Reaction Enthalpy',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ = \sum_{\mathrm{react}} \nu_R\,\Delta_c H^\circ(\text{react}) - \sum_{\mathrm{prod}} \nu_P\,\Delta_c H^\circ(\text{prod})`,
          conditionNote: String.raw`Reactants MINUS Products; all species must burn to identical oxidized states (e.g., $\ce{CO2(g)}$ and $\ce{H2O(l)}$).`
        },
        {
          name: 'Allotropic Transition Enthalpy',
          formulaTex: String.raw`\Delta_{\mathrm{trs}} H^\circ(\mathrm{A \to B}) = \Delta_c H^\circ(\mathrm{A}) - \Delta_c H^\circ(\mathrm{B})`,
          conditionNote: String.raw`Determines subtle phase stability differences such as $\ce{C(graphite) -> C(diamond)}$.`
        },
        {
          name: 'Salt Hydration via Solution Calorimetry',
          formulaTex: String.raw`\Delta_{\mathrm{hyd}} H^\circ = \Delta_{\mathrm{soln}} H^\circ(\text{anhydrous}) - \Delta_{\mathrm{soln}} H^\circ(\text{hydrate})`,
          conditionNote: String.raw`Valid when both dissolutions terminate at the same dilute aqueous concentration.`
        }
      ],
      commonMistakes: [
        String.raw`Canceling $\ce{H2O(l)}$ against $\ce{H2O(g)}$ without including $\Delta_{\mathrm{vap}} H^\circ = +44.01\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$, which introduces a $44\;\mathrm{kJ}$ error per mole of water.`,
        String.raw`Reversing an equation to place a species on the right side without flipping the sign of its $\Delta H$, or scaling the stoichiometric coefficients without scaling $\Delta H$ by the same multiplier.`,
        String.raw`Using Products minus Reactants with standard **combustion** enthalpies $\Delta_c H^\circ$: combustion cycles always obey **Reactants minus Products**.`,
        String.raw`Neglecting to verify that all oxygen molecules and intermediate oxides cancel completely before adding the scaled $\Delta H$ terms.`
      ]
    },
    {
      id: 'chem-7-5',
      chapterNumber: 7,
      sectionCode: '7.5',
      title: 'Standard Enthalpies of Formation, Ionic Solutions, and Kirchhoff’s Law',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-4'],
      mathConnections: [
        {
          sectionId: '4-2',
          sectionCode: '4.2',
          label: 'Definite Integrals & Kirchhoff Integration',
          context: String.raw`Integrating $\Delta_{\mathrm{r}} C_p^\circ(T)$ between $T_1$ and $T_2$ to shift standard reaction enthalpies across temperature.`
        }
      ],
      learningObjectives: [
        String.raw`Define IUPAC standard states ($P^\circ = 1\;\mathrm{bar}$, $c^\circ = 1\;\mathrm{mol\cdot L^{-1}}$) and write exact formation reactions for $1\;\mathrm{mol}$ of any compound from elements in their reference states ($\Delta_f H^\circ \equiv 0$).`,
        String.raw`Compute standard reaction enthalpies $\Delta_{\mathrm{r}} H^\circ = \sum \nu_P \Delta_f H^\circ(\text{prod}) - \sum \nu_R \Delta_f H^\circ(\text{react})$ and invert the relation to extract unknown $\Delta_f H^\circ$ values from calorimetry.`,
        String.raw`Apply the aqueous ion reference convention ($\Delta_f H^\circ(\ce{H+(aq)}) \equiv 0$) to evaluate ionic formation enthalpies and net ionic reaction enthalpies.`,
        String.raw`Derive and apply **Kirchhoff's law** $\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_{\mathrm{r}} C_p^\circ\,dT$, including latent heat corrections across phase transitions.`
      ],
      overviewTex: String.raw`Rather than tabulating millions of individual reaction enthalpies, Hess's law allows chemists to store just one single number per substance: its **standard enthalpy of formation** ($\Delta_f H^\circ$). From a compact table of $\Delta_f H^\circ$ values at $298.15\;\mathrm{K}$ (extended to aqueous ions via the $\ce{H+(aq)}$ convention) and molar heat capacities $C_{p,m}^\circ$ via **Kirchhoff's law**, one can compute the enthalpy change of virtually any chemical reaction at any temperature.`,
      lectureBlocks: [
        {
          id: 'chem-7-5-b1',
          heading: '1. Standard States and Standard Enthalpies of Formation',
          bodyTex: String.raw`Because enthalpy has no absolute zero (only enthalpy *differences* $\Delta H$ are measurable), thermochemistry establishes a universal reference elevation called the **standard state** (denoted by the Plimsoll superscript $^\circ$):
- **Pure gas:** ideal gas at pressure $P^\circ = 1\;\mathrm{bar}$ ($100\;\mathrm{kPa}$).
- **Pure liquid or solid:** pure condensed phase at $P^\circ = 1\;\mathrm{bar}$.
- **Dissolved solute:** ideal solution at standard concentration $c^\circ = 1\;\mathrm{mol\cdot L^{-1}}$ (or molality $b^\circ = 1\;\mathrm{mol\cdot kg^{-1}}$) and $1\;\mathrm{bar}$.
- **Reference temperature:** standard state does not fix $T$, though tables are conventionally compiled at $298.15\;\mathrm{K}$ ($25.00\;^\circ\mathrm{C}$).

The **standard enthalpy of formation** $\Delta_f H^\circ$ of a substance is the enthalpy change when **exactly $1\;\mathrm{mol}$** of the substance in its specified physical state is formed from its constituent elements in their **most stable reference allotropes** at $1\;\mathrm{bar}$ and temperature $T$. Consequently, every element in its reference state has $\Delta_f H^\circ \equiv 0$ identically:
- Zero reference states at $298.15\;\mathrm{K}$: $\ce{C(graphite)}$, $\ce{H2(g)}$, $\ce{N2(g)}$, $\ce{O2(g)}$, $\ce{F2(g)}$, $\ce{Cl2(g)}$, $\ce{Br2(l)}$, $\ce{I2(s)}$, $\ce{S8(rhombic)}$, $\ce{P4(white)}$, $\ce{Hg(l)}$, $\ce{Fe(s)}$, $\ce{Al(s)}$.
- Nonzero non-reference states: $\ce{C(diamond)}$ ($+1.89$), $\ce{O3(g)}$ ($+142.7$), $\ce{Br2(g)}$ ($+30.91$), $\ce{I2(g)}$ ($+62.44\;\mathrm{kJ\cdot mol^{-1}}$).

Because the formation reaction defines exactly **$1\;\mathrm{mol}$** of product, fractional coefficients on elemental reactants are normal and required, e.g., for liquid ethanol:
$$\ce{2 C(graphite) + 3 H2(g) + \dfrac{1}{2} O2(g) -> C2H5OH(l)}, \qquad \Delta_f H^\circ = -277.69\;\mathrm{kJ\cdot mol^{-1}}$$

$$\begin{array}{lcc|lcc}
\hline
\textbf{Substance (298.15 K)} & \Delta_f H^\circ\;(\mathrm{kJ\cdot mol^{-1}}) & C_{p,m}^\circ\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) & \textbf{Substance (298.15 K)} & \Delta_f H^\circ\;(\mathrm{kJ\cdot mol^{-1}}) & C_{p,m}^\circ\;(\mathrm{J\cdot mol^{-1}\cdot K^{-1}}) \\
\hline
\ce{H2(g)} & 0 & 28.82 & \ce{CH4(g)} & -74.81 & 35.31 \\
\ce{N2(g)} & 0 & 29.12 & \ce{C2H2(g)} & +226.73 & 43.93 \\
\ce{O2(g)} & 0 & 29.36 & \ce{C2H6(g)} & -84.68 & 52.63 \\
\ce{H2O(l)} & -285.83 & 75.32 & \ce{C6H6(l)} & +49.05 & 136.1 \\
\ce{H2O(g)} & -241.82 & 33.58 & \ce{NH3(g)} & -45.90 & 35.06 \\
\ce{CO(g)} & -110.53 & 29.14 & \ce{Fe2O3(s)} & -824.2 & 103.9 \\
\ce{CO2(g)} & -393.51 & 37.11 & \ce{Al2O3(s)} & -1675.7 & 79.04 \\
\hline
\end{array}$$`
        },
        {
          id: 'chem-7-5-b2',
          heading: '2. Computing Standard Reaction Enthalpies via Hess’s Law',
          bodyTex: String.raw`Any chemical reaction can be split conceptually into two Hess's law stages passing through the standard reference elements:
1. Decompose all reactants into their standard reference elements (reversing each reactant's formation equation): $\Delta H_1^\circ = -\sum_{\mathrm{react}} \nu_R\,\Delta_f H^\circ(\text{react})$.
2. Assemble all products from those exact same reference elements (using each product's forward formation equation): $\Delta H_2^\circ = +\sum_{\mathrm{prod}} \nu_P\,\Delta_f H^\circ(\text{prod})$.

Summing the two steps yields the master formula of tabulated thermochemistry:
$$\Delta_{\mathrm{r}} H^\circ = \sum_{\mathrm{prod}} \nu_P\,\Delta_f H^\circ(\text{products}) - \sum_{\mathrm{react}} \nu_R\,\Delta_f H^\circ(\text{reactants})$$
Note that the unit of $\Delta_{\mathrm{r}} H^\circ$ is $\mathrm{kJ\cdot mol^{-1}}$, meaning kilojoules **per mole of reaction as written** (i.e., per unit extent $\Delta\xi = 1\;\mathrm{mol}$ matching the stoichiometric coefficients $\nu_i$).`
        },
        {
          id: 'chem-7-5-b3',
          heading: '3. Standard Enthalpies of Formation of Aqueous Ions',
          bodyTex: String.raw`Because macroscopic electroneutrality forbids preparing a solution containing only cations or only anions, no experiment can measure the absolute formation enthalpy of a single aqueous ion in isolation. Every ionic reaction preserves net charge, so adding any arbitrary constant $+c$ to every cation and $-c$ to every anion leaves all observable reaction enthalpies unchanged. IUPAC breaks this degeneracy by defining a single arbitrary zero for the aqueous proton at all temperatures:
$$\Delta_f H^\circ\big(\ce{H+(aq)}\big) \equiv 0\;\mathrm{kJ\cdot mol^{-1}}$$
From this anchor, dissolving gaseous $\ce{HCl(g)}$ into water ($\ce{\dfrac{1}{2} H2(g) + \dfrac{1}{2} Cl2(g) -> H+(aq) + Cl-(aq)}$, $\Delta H^\circ = -167.16\;\mathrm{kJ\cdot mol^{-1}}$) fixes $\Delta_f H^\circ(\ce{Cl-(aq)}) = -167.16\;\mathrm{kJ\cdot mol^{-1}}$. Measuring $\Delta_f H^\circ(\ce{NaCl(aq)})$ then fixes $\Delta_f H^\circ(\ce{Na+(aq)}) = -240.12\;\mathrm{kJ\cdot mol^{-1}}$, and measuring strong-acid/strong-base neutralization ($\ce{H+(aq) + OH-(aq) -> H2O(l)}$, $\Delta_{\mathrm{neut}} H^\circ = -55.84\;\mathrm{kJ\cdot mol^{-1}}$) fixes $\Delta_f H^\circ(\ce{OH-(aq)}) = -229.99\;\mathrm{kJ\cdot mol^{-1}}$. In this way, the entire table of single-ion $\Delta_f H^\circ$ values becomes self-consistent for all precipitation, complexation, and acid-base reactions.`
        },
        {
          id: 'chem-7-5-b4',
          heading: '4. Kirchhoff’s Law: Temperature Dependence of Reaction Enthalpy',
          bodyTex: String.raw`How does $\Delta_{\mathrm{r}} H^\circ$ change when a reaction runs at $T_2 \neq 298.15\;\mathrm{K}$? Differentiating $\Delta_{\mathrm{r}} H^\circ = \sum \nu_P H_{m}^\circ(\text{prod}) - \sum \nu_R H_{m}^\circ(\text{react})$ with respect to $T$ at constant pressure $P^\circ$ and recalling $\left(\dfrac{\partial H_m^\circ}{\partial T}\right)_P = C_{p,m}^\circ$ yields **Kirchhoff's differential law**:
$$\left(\dfrac{\partial \Delta_{\mathrm{r}} H^\circ}{\partial T}\right)_P = \Delta_{\mathrm{r}} C_p^\circ(T), \qquad \Delta_{\mathrm{r}} C_p^\circ(T) \equiv \sum_{\mathrm{prod}} \nu_P\,C_{p,m}^\circ(\text{prod}) - \sum_{\mathrm{react}} \nu_R\,C_{p,m}^\circ(\text{react})$$
Integrating from $T_1$ to $T_2$ (assuming no phase transitions occur between $T_1$ and $T_2$) yields **Kirchhoff's integral equation**:
$$\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_{\mathrm{r}} C_p^\circ(T)\,dT$$
When $\Delta_{\mathrm{r}} C_p^\circ$ is approximately constant over $[T_1, T_2]$:
$$\Delta_{\mathrm{r}} H^\circ(T_2) \approx \Delta_{\mathrm{r}} H^\circ(T_1) + \Delta_{\mathrm{r}} C_p^\circ\,(T_2 - T_1)$$
**Phase-Transition Rule:** If any product melts or vaporizes at $T_{\mathrm{tr}} \in (T_1, T_2)$, add $+\nu_P \Delta_{\mathrm{tr}} H^\circ(T_{\mathrm{tr}})$ and switch to the high-temperature phase's $C_{p,m}^\circ$ above $T_{\mathrm{tr}}$ (and conversely subtract $-\nu_R \Delta_{\mathrm{tr}} H^\circ$ if a reactant changes phase). Always verify units: $\Delta_{\mathrm{r}} H^\circ$ is in $\mathrm{kJ\cdot mol^{-1}}$, whereas $\Delta_{\mathrm{r}} C_p^\circ$ is tabulated in $\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ (divide by $1000$).`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-5-ex1',
          number: '7.5.1',
          title: 'Extracting Standard Enthalpy of Formation of Ethanol from Combustion Data',
          promptTex: String.raw`The standard enthalpy of combustion of liquid ethanol at $298.15\;\mathrm{K}$ is $\Delta_c H^\circ = -1366.8\;\mathrm{kJ\cdot mol^{-1}}$ for:
$$\ce{C2H5OH(l) + 3 O2(g) -> 2 CO2(g) + 3 H2O(l)}$$
Using $\Delta_f H^\circ(\ce{CO2(g)}) = -393.51\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f H^\circ(\ce{H2O(l)}) = -285.83\;\mathrm{kJ\cdot mol^{-1}}$, calculate $\Delta_f H^\circ(\ce{C2H5OH(l)})$.`,
          stepsNote: String.raw`Substitute $\Delta_f H^\circ(\ce{O2(g)}) = 0$ into $\Delta_c H^\circ = \sum \nu_P \Delta_f H^\circ - \sum \nu_R \Delta_f H^\circ$ and solve algebraically for $\Delta_f H^\circ(\ce{C2H5OH(l)})$.`,
          solutionTex: String.raw`Applying the formation-enthalpy equation to ethanol combustion:
$$\Delta_c H^\circ = \left[2\,\Delta_f H^\circ(\ce{CO2(g)}) + 3\,\Delta_f H^\circ(\ce{H2O(l)})\right] - \left[\Delta_f H^\circ(\ce{C2H5OH(l)}) + 3(0)\right]$$
Solving for $\Delta_f H^\circ(\ce{C2H5OH(l)})$:
$$\Delta_f H^\circ(\ce{C2H5OH(l)}) = 2(-393.51) + 3(-285.83) - (-1366.8)$$
$$\Delta_f H^\circ(\ce{C2H5OH(l)}) = -787.02 - 857.49 + 1366.8 = -277.7\;\mathrm{kJ\cdot mol^{-1}}$$
This agrees closely with the accepted literature value ($-277.69\;\mathrm{kJ\cdot mol^{-1}}$).`
        },
        {
          id: 'chem-7-5-ex2',
          number: '7.5.2',
          title: 'Aqueous Ion Formation Enthalpies and Silver Chloride Precipitation',
          promptTex: String.raw`(a) Given $\Delta_{\mathrm{neut}} H^\circ = -55.84\;\mathrm{kJ\cdot mol^{-1}}$ for $\ce{H+(aq) + OH-(aq) -> H2O(l)}$ and $\Delta_f H^\circ(\ce{H2O(l)}) = -285.83\;\mathrm{kJ\cdot mol^{-1}}$, determine $\Delta_f H^\circ(\ce{OH-(aq)})$. (b) Using $\Delta_f H^\circ(\ce{Ag+(aq)}) = +105.58\;\mathrm{kJ\cdot mol^{-1}}$, $\Delta_f H^\circ(\ce{Cl-(aq)}) = -167.16\;\mathrm{kJ\cdot mol^{-1}}$, and $\Delta_f H^\circ(\ce{AgCl(s)}) = -127.07\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_{\mathrm{ppt}} H^\circ$ for $\ce{Ag+(aq) + Cl-(aq) -> AgCl(s)}$.`,
          stepsNote: String.raw`Set $\Delta_f H^\circ(\ce{H+(aq)}) \equiv 0$ by IUPAC convention.`,
          solutionTex: String.raw`**(a) Standard enthalpy of formation of $\ce{OH-(aq)}$:**
$$\Delta_{\mathrm{neut}} H^\circ = \Delta_f H^\circ(\ce{H2O(l)}) - \left[\Delta_f H^\circ(\ce{H+(aq)}) + \Delta_f H^\circ(\ce{OH-(aq)})\right]$$
$$-55.84 = -285.83 - \left[0 + \Delta_f H^\circ(\ce{OH-(aq)})\right]$$
$$\Delta_f H^\circ(\ce{OH-(aq)}) = -285.83 - (-55.84) = -229.99\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Standard precipitation enthalpy of $\ce{AgCl(s)}$:**
$$\Delta_{\mathrm{ppt}} H^\circ = \Delta_f H^\circ(\ce{AgCl(s)}) - \left[\Delta_f H^\circ(\ce{Ag+(aq)}) + \Delta_f H^\circ(\ce{Cl-(aq)})\right]$$
$$\Delta_{\mathrm{ppt}} H^\circ = -127.07 - \left[+105.58 + (-167.16)\right] = -127.07 - (-61.58) = -65.49\;\mathrm{kJ\cdot mol^{-1}}$$
Precipitation of insoluble $\ce{AgCl(s)}$ is strongly exothermic.`
        },
        {
          id: 'chem-7-5-ex3',
          number: '7.5.3',
          title: 'Kirchhoff’s Law for Haber-Bosch Ammonia Synthesis at 700 K',
          promptTex: String.raw`For $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$, the standard reaction enthalpy at $298.15\;\mathrm{K}$ is $\Delta_{\mathrm{r}} H^\circ(298.15\;\mathrm{K}) = 2(-45.90) = -91.80\;\mathrm{kJ\cdot mol^{-1}}$. Taking constant molar heat capacities $C_{p,m}^\circ(\ce{N2}) = 29.12$, $C_{p,m}^\circ(\ce{H2}) = 28.82$, and $C_{p,m}^\circ(\ce{NH3}) = 35.06\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, estimate $\Delta_{\mathrm{r}} H^\circ$ at an industrial reactor temperature of $700.0\;\mathrm{K}$.`,
          stepsNote: String.raw`Compute $\Delta_{\mathrm{r}} C_p^\circ$ in $\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, then divide by $1000$ before adding to $\Delta_{\mathrm{r}} H^\circ$ in $\mathrm{kJ\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**Step 1: Reaction heat capacity change $\Delta_{\mathrm{r}} C_p^\circ$.**
$$\Delta_{\mathrm{r}} C_p^\circ = 2\,C_{p,m}^\circ(\ce{NH3}) - \left[C_{p,m}^\circ(\ce{N2}) + 3\,C_{p,m}^\circ(\ce{H2})\right]$$
$$\Delta_{\mathrm{r}} C_p^\circ = 2(35.06) - \left[29.12 + 3(28.82)\right] = 70.12 - 115.58 = -45.46\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$

**Step 2: Apply Kirchhoff's law over $\Delta T = 700.0 - 298.15 = 401.85\;\mathrm{K}$.**
$$\Delta_{\mathrm{r}} H^\circ(700.0\;\mathrm{K}) = -91.80\;\mathrm{kJ\cdot mol^{-1}} + \dfrac{(-45.46\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(401.85\;\mathrm{K})}{1000\;\mathrm{J\cdot kJ^{-1}}}$$
$$\Delta_{\mathrm{r}} H^\circ(700.0\;\mathrm{K}) = -91.80 - 18.27 = -110.1\;\mathrm{kJ\cdot mol^{-1}}$$
Because $\Delta_{\mathrm{r}} C_p^\circ < 0$, ammonia synthesis becomes roughly $20\%$ *more* exothermic at $700\;\mathrm{K}$ than at room temperature.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-5-p1',
          number: '7.5.1',
          title: 'Thermite Reaction Enthalpy and Specific Heat Output',
          difficulty: 'Foundational',
          promptTex: String.raw`Using $\Delta_f H^\circ(\ce{Fe2O3(s)}) = -824.2\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f H^\circ(\ce{Al2O3(s)}) = -1675.7\;\mathrm{kJ\cdot mol^{-1}}$, calculate (a) $\Delta_{\mathrm{r}} H^\circ$ for the thermite welding reaction $\ce{Fe2O3(s) + 2 Al(s) -> 2 Fe(s) + Al2O3(s)}$ and (b) the heat released per gram of stoichiometric reactant mixture ($M_{\ce{Fe2O3}} = 159.69\;\mathrm{g\cdot mol^{-1}}$, $M_{\ce{Al}} = 26.982\;\mathrm{g\cdot mol^{-1}}$).`,
          hintTex: String.raw`Both $\ce{Al(s)}$ and $\ce{Fe(s)}$ are elements in their standard reference states ($\Delta_f H^\circ = 0$).`,
          solutionTex: String.raw`**(a) Standard reaction enthalpy:**
$$\Delta_{\mathrm{r}} H^\circ = \left[-1675.7 + 2(0)\right] - \left[-824.2 + 2(0)\right] = -851.5\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Heat released per gram of stoichiometric thermite mixture:**
Total mass of $1\;\mathrm{mol}\;\ce{Fe2O3} + 2\;\mathrm{mol}\;\ce{Al}$:
$$m_{\mathrm{mix}} = 159.69 + 2(26.982) = 213.65\;\mathrm{g}$$
$$\text{Specific heat release} = \dfrac{851.5\;\mathrm{kJ}}{213.65\;\mathrm{g}} = 3.985\;\mathrm{kJ\cdot g^{-1}}$$`
        },
        {
          id: 'chem-7-5-p2',
          number: '7.5.2',
          title: 'Standard Enthalpy of Formation of Liquid Benzene',
          difficulty: 'Standard',
          promptTex: String.raw`Complete combustion of liquid benzene ($\ce{C6H6(l) + \dfrac{15}{2} O2(g) -> 6 CO2(g) + 3 H2O(l)}$) releases $\Delta_c H^\circ = -3267.6\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$. Using $\Delta_f H^\circ(\ce{CO2(g)}) = -393.51\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f H^\circ(\ce{H2O(l)}) = -285.83\;\mathrm{kJ\cdot mol^{-1}}$, determine $\Delta_f H^\circ(\ce{C6H6(l)})$.`,
          hintTex: String.raw`Solve $\Delta_c H^\circ = 6\,\Delta_f H^\circ(\ce{CO2}) + 3\,\Delta_f H^\circ(\ce{H2O(l)}) - \Delta_f H^\circ(\ce{C6H6(l)})$.`,
          solutionTex: String.raw`$$\Delta_f H^\circ(\ce{C6H6(l)}) = 6(-393.51) + 3(-285.83) - (-3267.6)$$
$$\Delta_f H^\circ(\ce{C6H6(l)}) = -2361.06 - 857.49 + 3267.6 = +49.1\;\mathrm{kJ\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-7-5-p3',
          number: '7.5.3',
          title: 'Kirchhoff’s Law Across the Boiling Point of Water',
          difficulty: 'Standard',
          promptTex: String.raw`Starting strictly from $\Delta_f H^\circ(\ce{H2O(l)}, 298.15\;\mathrm{K}) = -285.83\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_{\mathrm{vap}} H^\circ(373.15\;\mathrm{K}) = +40.657\;\mathrm{kJ\cdot mol^{-1}}$, compute $\Delta_f H^\circ(\ce{H2O(g)})$ at $400.0\;\mathrm{K}$ for $\ce{H2(g) + \dfrac{1}{2} O2(g) -> H2O(g)}$ by constructing a full thermal cycle crossing the $373.15\;\mathrm{K}$ boiling point. Use constant $C_{p,m}^\circ$ values: $\ce{H2(g)} = 28.82$, $\ce{O2(g)} = 29.36$, $\ce{H2O(l)} = 75.32$, and $\ce{H2O(g)} = 33.58\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
          hintTex: String.raw`Cool reactants from $400.0\;\mathrm{K}$ to $298.15\;\mathrm{K}$, react to $\ce{H2O(l)}$, heat $\ce{H2O(l)}$ to $373.15\;\mathrm{K}$, vaporize at $373.15\;\mathrm{K}$, and heat $\ce{H2O(g)}$ to $400.0\;\mathrm{K}$.`,
          solutionTex: String.raw`Construct the five-step constant-pressure Hess/Kirchhoff pathway from $\ce{H2(g) + \dfrac{1}{2} O2(g)}$ at $400.0\;\mathrm{K}$ to $\ce{H2O(g)}$ at $400.0\;\mathrm{K}$:
1. **Cool reactants from $400.0\;\mathrm{K}$ to $298.15\;\mathrm{K}$ ($\Delta T = -101.85\;\mathrm{K}$):**
$$\Delta H_1 = \left[28.82 + \dfrac{1}{2}(29.36)\right]\left(\dfrac{-101.85}{1000}\right) = (43.50)(-0.10185) = -4.430\;\mathrm{kJ\cdot mol^{-1}}$$
2. **React at $298.15\;\mathrm{K}$ to form $\ce{H2O(l)}$:** $\Delta H_2 = -285.83\;\mathrm{kJ\cdot mol^{-1}}$.
3. **Heat $\ce{H2O(l)}$ from $298.15\;\mathrm{K}$ to $373.15\;\mathrm{K}$ ($\Delta T = +75.00\;\mathrm{K}$):**
$$\Delta H_3 = (75.32)\left(\dfrac{75.00}{1000}\right) = +5.649\;\mathrm{kJ\cdot mol^{-1}}$$
4. **Vaporize $\ce{H2O(l)}$ isothermally at $373.15\;\mathrm{K}$:** $\Delta H_4 = +40.657\;\mathrm{kJ\cdot mol^{-1}}$.
5. **Heat $\ce{H2O(g)}$ from $373.15\;\mathrm{K}$ to $400.0\;\mathrm{K}$ ($\Delta T = +26.85\;\mathrm{K}$):**
$$\Delta H_5 = (33.58)\left(\dfrac{26.85}{1000}\right) = +0.902\;\mathrm{kJ\cdot mol^{-1}}$$

**Summing all five steps:**
$$\Delta_f H^\circ(\ce{H2O(g)}, 400.0\;\mathrm{K}) = -4.430 - 285.83 + 5.649 + 40.657 + 0.902 = -243.05\;\mathrm{kJ\cdot mol^{-1}}$$
(Cross-check directly from $\Delta_f H^\circ(\ce{H2O(g)}, 298.15\;\mathrm{K}) = -241.82\;\mathrm{kJ\cdot mol^{-1}}$: $-241.82 + (33.58 - 43.50)(0.10185) = -242.83\;\mathrm{kJ\cdot mol^{-1}}$; the small $0.22\;\mathrm{kJ}$ difference arises solely from assuming constant $C_{p,m}^\circ(\ce{H2O(l)})$ over $298\text{ to }373\;\mathrm{K}$.)`
        },
        {
          id: 'chem-7-5-p4',
          number: '7.5.4',
          title: 'Polynomial Kirchhoff Equation and Extremum Condition',
          difficulty: 'Derivation',
          promptTex: String.raw`Suppose every species in a gas-phase reaction has a molar heat capacity $C_{p,m,i}^\circ(T) = a_i + b_i T + \dfrac{c_i}{T^2}$. Defining $\Delta a = \sum \nu_P a_P - \sum \nu_R a_R$ (and analogously $\Delta b$, $\Delta c$), (a) derive the closed-form expression for $\Delta_{\mathrm{r}} H^\circ(T)$ in terms of $\Delta_{\mathrm{r}} H^\circ(T_0)$, and (b) determine the exact condition under which $\Delta_{\mathrm{r}} H^\circ(T)$ attains a local maximum or minimum.`,
          hintTex: String.raw`Integrate $\Delta_{\mathrm{r}} C_p^\circ(T) = \Delta a + \Delta b\,T + \dfrac{\Delta c}{T^2}$ from $T_0$ to $T$, and set the first derivative $\left(\dfrac{\partial \Delta_{\mathrm{r}} H^\circ}{\partial T}\right)_P = 0$.`,
          solutionTex: String.raw`**(a) Closed-form polynomial Kirchhoff equation:**
Since $\Delta_{\mathrm{r}} C_p^\circ(T) = \Delta a + \Delta b\,T + \dfrac{\Delta c}{T^2}$, integrating Kirchhoff's law from $T_0$ to $T$ yields:
$$\Delta_{\mathrm{r}} H^\circ(T) = \Delta_{\mathrm{r}} H^\circ(T_0) + \Delta a\,(T - T_0) + \dfrac{\Delta b}{2}\left(T^2 - T_0^2\right) - \Delta c\left(\dfrac{1}{T} - \dfrac{1}{T_0}\right)$$
Collecting all $T_0$-dependent constants into a single integration constant $\Delta H_0$:
$$\Delta_{\mathrm{r}} H^\circ(T) = \Delta H_0 + \Delta a\,T + \dfrac{\Delta b}{2}\,T^2 - \dfrac{\Delta c}{T}$$

**(b) Extremum condition:**
By Kirchhoff's differential identity, $\left(\dfrac{\partial \Delta_{\mathrm{r}} H^\circ}{\partial T}\right)_P = \Delta_{\mathrm{r}} C_p^\circ(T)$. Hence $\Delta_{\mathrm{r}} H^\circ(T)$ attains a stationary point (local minimum or maximum) precisely at any temperature $T^*$ where products and reactants share identical total heat capacity:
$$\Delta_{\mathrm{r}} C_p^\circ(T^*) = \Delta a + \Delta b\,T^* + \dfrac{\Delta c}{(T^*)^2} = 0$$
The extremum is a local minimum if $\left(\dfrac{d\Delta_{\mathrm{r}} C_p^\circ}{dT}\right)_{T^*} > 0$ and a local maximum if $< 0$.`
        }
      ],
      formulaSheet: [
        {
          name: 'Standard Reaction Enthalpy from Formation Values',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ = \sum_{\mathrm{prod}} \nu_P\,\Delta_f H^\circ(\text{prod}) - \sum_{\mathrm{react}} \nu_R\,\Delta_f H^\circ(\text{react})`,
          conditionNote: String.raw`Products MINUS Reactants; $\Delta_f H^\circ \equiv 0$ strictly for reference-state elements at $1\;\mathrm{bar}$.`
        },
        {
          name: 'Aqueous Proton Reference Convention',
          formulaTex: String.raw`\Delta_f H^\circ\big(\ce{H+(aq)}\big) \equiv 0\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Anchors all tabulated single-ion aqueous formation enthalpies at every temperature.`
        },
        {
          name: String.raw`Kirchhoff’s Law (Integral & Constant-$C_p$ Forms)`,
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ(T_2) = \Delta_{\mathrm{r}} H^\circ(T_1) + \int_{T_1}^{T_2} \Delta_{\mathrm{r}} C_p^\circ(T)\,dT \approx \Delta_{\mathrm{r}} H^\circ(T_1) + \Delta_{\mathrm{r}} C_p^\circ\,(T_2 - T_1)`,
          conditionNote: String.raw`Valid when no phase change occurs in $[T_1, T_2]$; convert $\Delta_{\mathrm{r}} C_p^\circ$ from $\mathrm{J}$ to $\mathrm{kJ}$.`
        },
        {
          name: 'Reaction Heat Capacity Change',
          formulaTex: String.raw`\Delta_{\mathrm{r}} C_p^\circ = \sum_{\mathrm{prod}} \nu_P\,C_{p,m}^\circ(\text{prod}) - \sum_{\mathrm{react}} \nu_R\,C_{p,m}^\circ(\text{react})`,
          conditionNote: String.raw`Sign of $\Delta_{\mathrm{r}} C_p^\circ$ determines whether $\Delta_{\mathrm{r}} H^\circ$ rises or falls with $T$.`
        },
        {
          name: 'Strong Acid-Strong Base Neutralization Benchmark',
          formulaTex: String.raw`\ce{H+(aq) + OH-(aq) -> H2O(l)}, \qquad \Delta_{\mathrm{neut}} H^\circ = -55.84\;\mathrm{kJ\cdot mol^{-1}}`,
          conditionNote: String.raw`Universal standard enthalpy at $298.15\;\mathrm{K}$ in dilute aqueous solution.`
        }
      ],
      commonMistakes: [
        String.raw`Assuming $\Delta_f H^\circ = 0$ for non-reference elemental forms such as $\ce{C(diamond)}$, $\ce{Br2(g)}$, $\ce{I2(g)}$, $\ce{O3(g)}$, or monatomic $\ce{O(g)}$ and $\ce{H(g)}$.`,
        String.raw`Using the wrong physical state from a $\Delta_f H^\circ$ table, especially confusing $\ce{H2O(l)}$ ($-285.83\;\mathrm{kJ\cdot mol^{-1}}$) with $\ce{H2O(g)}$ ($-241.82\;\mathrm{kJ\cdot mol^{-1}}$).`,
        String.raw`Forgetting to divide $\Delta_{\mathrm{r}} C_p^\circ(T_2 - T_1)$ by $1000$ in Kirchhoff's law, which adds joules directly to kilojoules and creates a large error.`,
        String.raw`Applying Kirchhoff's continuous formula across a melting or boiling point without adding or subtracting the latent phase-transition enthalpy $\Delta_{\mathrm{tr}} H^\circ$.`
      ]
    },
    {
      id: 'chem-7-6',
      chapterNumber: 7,
      sectionCode: '7.6',
      title: 'Bond Enthalpies, Fuel Energy Density, and Adiabatic Flame Temperature',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-5'],
      learningObjectives: [
        String.raw`Distinguish exact homolytic bond dissociation enthalpies from average bond enthalpies and estimate gas-phase reaction enthalpies via $\Delta_{\mathrm{r}} H^\circ \approx \sum D(\text{bonds broken}) - \sum D(\text{bonds formed})$.`,
        String.raw`Diagnose why bond-enthalpy estimates deviate from exact $\Delta_f H^\circ$ calculations for resonance-stabilized molecules (such as benzene) or condensed-phase reactions.`,
        String.raw`Evaluate and compare fuels by gravimetric specific energy ($\mathrm{kJ\cdot g^{-1}}$), volumetric energy density ($\mathrm{MJ\cdot L^{-1}}$), and carbon intensity ($\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$).`,
        String.raw`Calculate the **adiabatic flame temperature** $T_{\mathrm{ad}}$ for constant-pressure combustion in pure $\ce{O2}$ versus stoichiometric air, explaining the thermal ballast effect of atmospheric $\ce{N2}$.`
      ],
      overviewTex: String.raw`Tabulated formation enthalpies deliver exact thermodynamic answers, but they obscure *why* a reaction releases or absorbs heat at the molecular level. **Bond enthalpies** connect macroscopic thermochemistry directly to covalent bond breaking and bond making, revealing why hydrocarbons and hydrogen serve as energy-dense fuels and enabling quantitative predictions of extreme combustion phenomena such as **adiabatic flame temperature**.`,
      lectureBlocks: [
        {
          id: 'chem-7-6-b1',
          heading: '1. Bond Dissociation Enthalpies and Gas-Phase Reaction Estimates',
          bodyTex: String.raw`The **bond dissociation enthalpy** $D(\ce{A-B})$ is the standard enthalpy change required to cleave $1\;\mathrm{mol}$ of a specific covalent bond **homolytically** in the gas phase into neutral fragments:
$$\ce{A-B(g) -> A(g) + B(g)}, \qquad \Delta H^\circ = D(\ce{A-B}) > 0$$
Breaking a chemical bond is **always endothermic** ($D > 0$), whereas forming a bond is **always exothermic** ($-D < 0$). For polyatomic molecules like $\ce{CH4}$, the four successive $\ce{C-H}$ bond dissociations differ slightly ($439$, $460$, $423$, and $339\;\mathrm{kJ\cdot mol^{-1}}$), so chemists tabulate **mean (average) bond enthalpies** averaged across many representative molecules:

$$\begin{array}{lc|lc|lc}
\hline
\textbf{Bond} & D\;(\mathrm{kJ\cdot mol^{-1}}) & \textbf{Bond} & D\;(\mathrm{kJ\cdot mol^{-1}}) & \textbf{Bond} & D\;(\mathrm{kJ\cdot mol^{-1}}) \\
\hline
\ce{H-H} & 436 & \ce{C-H} & 413 & \ce{O=O} & 498 \\
\ce{Cl-Cl} & 243 & \ce{C-C} & 348 & \ce{C=O}\;(\ce{CO2}) & 799 \\
\ce{H-Cl} & 431 & \ce{C=C} & 614 & \ce{N#N} & 945 \\
\ce{O-H} & 463 & \ce{C#C} & 839 & \ce{C-Cl} & 328 \\
\hline
\end{array}$$

By Hess's law, imagine atomizing all gaseous reactants into isolated gaseous atoms ($+\sum D(\text{broken})$) and then reassembling those atoms into gaseous products ($-\sum D(\text{formed})$):
$$\Delta_{\mathrm{r}} H^\circ \approx \sum D(\text{bonds broken in reactants}) - \sum D(\text{bonds formed in products})$$
Notice the chemical insight: a reaction is **exothermic** ($\Delta_{\mathrm{r}} H^\circ < 0$) whenever the newly formed product bonds are collectively **stronger** than the reactant bonds broken (for instance, combustion replaces weaker $\ce{C-C}$, $\ce{C-H}$, and $\ce{O=O}$ bonds with exceptionally strong $\ce{C=O}$ and $\ce{O-H}$ bonds).

**Limitations of Mean Bond Enthalpies:** Estimates are typically accurate only to $\pm 10\text{-}40\;\mathrm{kJ\cdot mol^{-1}}$ because (1) mean bond energies ignore local substituent effects and ring strain, (2) **aromatic resonance stabilization** (as in $\ce{C6H6}$) makes the real molecule far lower in enthalpy than a localized single/double-bond Lewis structure predicts, and (3) bond energies apply strictly to **gases** (any liquid or solid species requires adding $\Delta_{\mathrm{vap}} H^\circ$ or $\Delta_{\mathrm{sub}} H^\circ$).`
        },
        {
          id: 'chem-7-6-b2',
          heading: '2. Fuel Energy Density, Carbon Intensity, and Food Calorimetry',
          bodyTex: String.raw`Evaluating practical fuels for transportation, rockets, and power grids requires normalizing combustion enthalpies by mass, volume, and carbon dioxide output:
- **Gravimetric specific energy (heating value):** $\dfrac{|\Delta_c H^\circ|}{M}$ (units $\mathrm{kJ\cdot g^{-1}}$ or $\mathrm{MJ\cdot kg^{-1}}$), critical for aerospace and aviation where fuel weight dominates.
- **Volumetric energy density:** $\rho \dfrac{|\Delta_c H^\circ|}{M}$ (units $\mathrm{MJ\cdot L^{-1}}$), critical for compact vehicle fuel tanks.
- **Carbon intensity:** $\dfrac{1000\,\nu_{\ce{CO2}}\,M_{\ce{CO2}}}{|\Delta_c H^\circ|}$ (units $\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$ when $\Delta_c H^\circ$ is in $\mathrm{kJ\cdot mol^{-1}}$), measuring greenhouse gas emissions per megajoule of thermal energy generated.

Hydrogen ($\ce{H2}$) leads all chemical fuels in gravimetric energy ($141.8\;\mathrm{kJ\cdot g^{-1}}$, zero $\ce{CO2}$), yet its very low liquid density ($0.071\;\mathrm{g\cdot cm^{-3}}$) yields a low volumetric density ($10.1\;\mathrm{MJ\cdot L^{-1}}$) compared to liquid isooctane ($33.1\;\mathrm{MJ\cdot L^{-1}}$). Among fossil hydrocarbons, increasing the $\ce{H}:\ce{C}$ atomic ratio lowers $\ce{CO2}$ intensity because oxidizing hydrogen yields heat without emitting carbon ($\ce{CH4}$ emits $23\%$ less $\ce{CO2}$ per $\mathrm{MJ}$ than gasoline and nearly $50\%$ less than coal).

In nutritional thermochemistry, bomb-calorimeter combustion values adjusted for incomplete biological oxidation of nitrogen (excreted as urea) produce the classic **Atwater fuel values**: $17\;\mathrm{kJ\cdot g^{-1}}$ ($4\;\mathrm{Cal\cdot g^{-1}}$) for carbohydrates and proteins, and $38\;\mathrm{kJ\cdot g^{-1}}$ ($9\;\mathrm{Cal\cdot g^{-1}}$) for lipids (fats), which are far more reduced (higher $\ce{C-H}$ content, lower $\ce{O}$ content) than sugars.`
        },
        {
          id: 'chem-7-6-b3',
          heading: '3. Adiabatic Flame Temperature',
          bodyTex: String.raw`What is the maximum theoretical temperature attained by a flame burning in a perfectly insulated, constant-pressure combustor? Because the combustor is **adiabatic** ($q_P = 0$) and operates at constant pressure, the overall enthalpy change from reactants at inlet temperature $T_0$ ($298.15\;\mathrm{K}$) to hot combustion products at the **adiabatic flame temperature** $T_{\mathrm{ad}}$ must vanish identically:
$$\Delta H_{\mathrm{total}} = \Delta_{\mathrm{r}} H^\circ(T_0) + \int_{T_0}^{T_{\mathrm{ad}}} \left(\sum_{i} n_i\,C_{p,m,i}^\circ(T)\right) dT = 0$$
Rearranging separates the chemical heat release on the left from the sensible heating of **all** gases exiting the flame on the right:
$$-\Delta_{\mathrm{r}} H^\circ(T_0) = \int_{T_0}^{T_{\mathrm{ad}}} C_{p,\mathrm{exit}}(T)\,dT \approx C_{p,\mathrm{exit}}\,(T_{\mathrm{ad}} - T_0) \quad \Longrightarrow \quad T_{\mathrm{ad}} \approx T_0 + \dfrac{-\Delta_{\mathrm{r}} H^\circ(T_0)}{C_{p,\mathrm{exit}}}$$
Two vital physical details govern every flame calculation:
1. **Use the Lower Heating Value (LHV):** At flame temperatures ($> 1000\;\mathrm{K}$), product water remains strictly **gaseous** $\ce{H2O(g)}$ ($\Delta_f H^\circ = -241.82\;\mathrm{kJ\cdot mol^{-1}}$), never liquid water.
2. **Include inert diluent gases in $C_{p,\mathrm{exit}}$:** Dry air is approximately $21.0\;\mathrm{mol}\%\;\ce{O2}$ and $79.0\;\mathrm{mol}\%\;\ce{N2}$, meaning every $1.00\;\mathrm{mol}$ of $\ce{O2}$ brings along $\dfrac{79.0}{21.0} = 3.76\;\mathrm{mol}$ of chemically inert $\ce{N2}$. Although $\ce{N2}$ does not burn, it absorbs a large fraction of the combustion enthalpy, lowering an air-fuel flame temperature by more than $3000\;\mathrm{K}$ relative to an idealized oxy-fuel flame. (In real oxy-fuel flames above $\sim 2500\;\mathrm{K}$, endothermic thermal dissociation of $\ce{CO2 -> CO + \dfrac{1}{2} O2}$ and $\ce{H2O -> OH + H}$ caps the actual temperature near $\sim 3050\;\mathrm{K}$.)`
        }
      ],
      workedExamples: [
        {
          id: 'chem-7-6-ex1',
          number: '7.6.1',
          title: 'Bond-Enthalpy Estimate vs. Exact Formation Enthalpy for Ethyne Hydrogenation',
          promptTex: String.raw`Consider the complete gas-phase hydrogenation of acetylene (ethyne) to ethane:
$$\ce{H-C#C-H(g) + 2 H-H(g) -> H3C-CH3(g)}$$
(a) Estimate $\Delta_{\mathrm{r}} H^\circ$ using mean bond enthalpies ($D(\ce{C#C}) = 839$, $D(\ce{H-H}) = 436$, $D(\ce{C-C}) = 348$, $D(\ce{C-H}) = 413\;\mathrm{kJ\cdot mol^{-1}}$). (b) Compare with the exact value from $\Delta_f H^\circ(\ce{C2H2(g)}) = +226.73$ and $\Delta_f H^\circ(\ce{C2H6(g)}) = -84.68\;\mathrm{kJ\cdot mol^{-1}}$.`,
          stepsNote: String.raw`You may either count every bond in reactants and products, or cancel the two unchanged $\ce{C-H}$ bonds immediately.`,
          solutionTex: String.raw`**(a) Mean bond-enthalpy estimate:**
Net bonds broken in reactants: $1\;\ce{C#C}$ and $2\;\ce{H-H}$:
$$\sum D(\text{broken}) = 839 + 2(436) = 1711\;\mathrm{kJ\cdot mol^{-1}}$$
Net new bonds formed in $\ce{C2H6}$: $1\;\ce{C-C}$ and $4$ new $\ce{C-H}$ bonds (beyond the $2$ original $\ce{C-H}$ bonds):
$$\sum D(\text{formed}) = 348 + 4(413) = 2000\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} H^\circ_{\mathrm{est}} = 1711 - 2000 = -289\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Exact standard reaction enthalpy:**
$$\Delta_{\mathrm{r}} H^\circ_{\mathrm{exact}} = \Delta_f H^\circ(\ce{C2H6(g)}) - \left[\Delta_f H^\circ(\ce{C2H2(g)}) + 2(0)\right] = -84.68 - 226.73 = -311.41\;\mathrm{kJ\cdot mol^{-1}}$$
The bond-enthalpy estimate captures the strong exothermicity within $22\;\mathrm{kJ\cdot mol^{-1}}$ ($7\%$), demonstrating both the utility and approximate nature of average bond energies.`
        },
        {
          id: 'chem-7-6-ex2',
          number: '7.6.2',
          title: 'Specific Energy and Carbon Intensity of Hydrogen, Methane, and Isooctane',
          promptTex: String.raw`Compare three fuels using their standard higher heating values at $298.15\;\mathrm{K}$:
- $\ce{H2(g)}$ ($M = 2.0159\;\mathrm{g\cdot mol^{-1}}$, $\Delta_c H^\circ = -285.83\;\mathrm{kJ\cdot mol^{-1}}$)
- $\ce{CH4(g)}$ ($M = 16.043\;\mathrm{g\cdot mol^{-1}}$, $\Delta_c H^\circ = -890.36\;\mathrm{kJ\cdot mol^{-1}}$)
- $\ce{C8H18(l)}$ ($M = 114.23\;\mathrm{g\cdot mol^{-1}}$, $\Delta_c H^\circ = -5470.5\;\mathrm{kJ\cdot mol^{-1}}$)
Calculate (a) the gravimetric specific energy (in $\mathrm{kJ\cdot g^{-1}}$) and (b) the $\ce{CO2}$ emission intensity (in $\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$) for each fuel.`,
          stepsNote: String.raw`Use $M_{\ce{CO2}} = 44.010\;\mathrm{g\cdot mol^{-1}}$ and $1\;\mathrm{MJ} = 1000\;\mathrm{kJ}$.`,
          solutionTex: String.raw`**(a) Gravimetric specific energy $\left(\dfrac{|\Delta_c H^\circ|}{M}\right)$:**
- $\ce{H2(g)}$: $\dfrac{285.83\;\mathrm{kJ\cdot mol^{-1}}}{2.0159\;\mathrm{g\cdot mol^{-1}}} = 141.8\;\mathrm{kJ\cdot g^{-1}}$
- $\ce{CH4(g)}$: $\dfrac{890.36\;\mathrm{kJ\cdot mol^{-1}}}{16.043\;\mathrm{g\cdot mol^{-1}}} = 55.50\;\mathrm{kJ\cdot g^{-1}}$
- $\ce{C8H18(l)}$: $\dfrac{5470.5\;\mathrm{kJ\cdot mol^{-1}}}{114.23\;\mathrm{g\cdot mol^{-1}}} = 47.89\;\mathrm{kJ\cdot g^{-1}}$

**(b) $\ce{CO2}$ emission intensity per $\mathrm{MJ}$ of heat released:**
- $\ce{H2(g)}$: $0\;\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$ (combustion forms only $\ce{H2O}$).
- $\ce{CH4(g)}$ ($1\;\mathrm{mol}\;\ce{CO2}$ per $0.89036\;\mathrm{MJ}$):
$$\dfrac{1 \times 44.010\;\mathrm{g}\;\ce{CO2}}{0.89036\;\mathrm{MJ}} = 49.4\;\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$$
- $\ce{C8H18(l)}$ ($8\;\mathrm{mol}\;\ce{CO2}$ per $5.4705\;\mathrm{MJ}$):
$$\dfrac{8 \times 44.010\;\mathrm{g}\;\ce{CO2}}{5.4705\;\mathrm{MJ}} = 64.4\;\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$$
Per unit of thermal energy generated, natural gas ($\ce{CH4}$, $\ce{H}:\ce{C} = 4:1$) emits $23.2\%$ less $\ce{CO2}$ than liquid octane ($\ce{H}:\ce{C} = 2.25:1$).`
        },
        {
          id: 'chem-7-6-ex3',
          number: '7.6.3',
          title: 'Adiabatic Flame Temperature of Methane in Pure Oxygen vs. Stoichiometric Air',
          promptTex: String.raw`Methane burns completely at constant pressure from an inlet temperature $T_0 = 298.15\;\mathrm{K}$ according to $\ce{CH4(g) + 2 O2(g) -> CO2(g) + 2 H2O(g)}$. Using high-temperature average heat capacities $C_{p,m}^\circ(\ce{CO2}) = 54.3$, $C_{p,m}^\circ(\ce{H2O(g)}) = 41.2$, and $C_{p,m}^\circ(\ce{N2}) = 32.7\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$, estimate the adiabatic flame temperature $T_{\mathrm{ad}}$ when $1.00\;\mathrm{mol}$ of $\ce{CH4}$ burns in (a) stoichiometric air ($2.00\;\mathrm{mol}\;\ce{O2} + 7.52\;\mathrm{mol}\;\ce{N2}$) and (b) pure $\ce{O2}$ (neglecting high-temperature product dissociation).`,
          stepsNote: String.raw`Compute the lower heating value $\Delta_{\mathrm{r}} H^\circ(298.15\;\mathrm{K})$ with gaseous $\ce{H2O(g)}$ first.`,
          solutionTex: String.raw`**Step 1: Lower heating value ($\ce{H2O(g)}$ product) at $298.15\;\mathrm{K}$.**
$$\Delta_{\mathrm{r}} H^\circ = \left[-393.51 + 2(-241.82)\right] - \left[-74.81 + 0\right] = -802.34\;\mathrm{kJ\cdot mol^{-1}}$$
So $802{,}340\;\mathrm{J}$ of heat is available to heat the exit gas stream.

**(a) Combustion in stoichiometric air ($1\;\mathrm{mol}\;\ce{CO2} + 2\;\mathrm{mol}\;\ce{H2O(g)} + 7.52\;\mathrm{mol}\;\ce{N2}$):**
$$C_{p,\mathrm{exit,air}} = 1(54.3) + 2(41.2) + 7.52(32.7) = 54.3 + 82.4 + 245.9 = 382.6\;\mathrm{J\cdot K^{-1}}$$
$$T_{\mathrm{ad,air}} = 298.15\;\mathrm{K} + \dfrac{802{,}340\;\mathrm{J}}{382.6\;\mathrm{J\cdot K^{-1}}} = 298.15 + 2097 = 2395\;\mathrm{K}\;(2122\;^\circ\mathrm{C})$$
(Experimental stoichiometric methane-air flame temperature is $\approx 2223\;\mathrm{K}$, slightly lower due to trace dissociation.)

**(b) Combustion in pure $\ce{O2}$ ($1\;\mathrm{mol}\;\ce{CO2} + 2\;\mathrm{mol}\;\ce{H2O(g)}$ only):**
$$C_{p,\mathrm{exit,\ce{O2}}} = 1(54.3) + 2(41.2) = 136.7\;\mathrm{J\cdot K^{-1}}$$
$$T_{\mathrm{ad,\ce{O2}}} = 298.15\;\mathrm{K} + \dfrac{802{,}340\;\mathrm{J}}{136.7\;\mathrm{J\cdot K^{-1}}} = 298.15 + 5869 = 6167\;\mathrm{K}$$
Removing the $7.52\;\mathrm{mol}$ of $\ce{N2}$ ballast cuts $C_{p,\mathrm{exit}}$ by $64\%$; in practice, above $\sim 2500\;\mathrm{K}$, endothermic dissociation of $\ce{CO2}$ and $\ce{H2O}$ absorbs heat and caps a real oxy-methane torch near $3050\;\mathrm{K}$.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-7-6-p1',
          number: '7.6.1',
          title: 'Bond-Enthalpy Estimate for Methane Chlorination',
          difficulty: 'Foundational',
          promptTex: String.raw`Use mean bond enthalpies ($D(\ce{C-H}) = 413$, $D(\ce{Cl-Cl}) = 243$, $D(\ce{C-Cl}) = 328$, $D(\ce{H-Cl}) = 431\;\mathrm{kJ\cdot mol^{-1}}$) to estimate $\Delta_{\mathrm{r}} H^\circ$ for gas-phase chlorination of methane: $\ce{CH4(g) + Cl2(g) -> CH3Cl(g) + HCl(g)}$.`,
          hintTex: String.raw`Three $\ce{C-H}$ bonds stay intact; net change breaks $1\;\ce{C-H}$ and $1\;\ce{Cl-Cl}$ and forms $1\;\ce{C-Cl}$ and $1\;\ce{H-Cl}$.`,
          solutionTex: String.raw`$$\sum D(\text{broken}) = D(\ce{C-H}) + D(\ce{Cl-Cl}) = 413 + 243 = 656\;\mathrm{kJ\cdot mol^{-1}}$$
$$\sum D(\text{formed}) = D(\ce{C-Cl}) + D(\ce{H-Cl}) = 328 + 431 = 759\;\mathrm{kJ\cdot mol^{-1}}$$
$$\Delta_{\mathrm{r}} H^\circ \approx 656 - 759 = -103\;\mathrm{kJ\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-7-6-p2',
          number: '7.6.2',
          title: 'Thermochemical Resonance Stabilization Energy of Benzene',
          difficulty: 'Standard',
          promptTex: String.raw`Hydrogenating one isolated $\ce{C=C}$ double bond in cyclohexene ($\ce{C6H10(g) + H2(g) -> C6H12(g)}$) releases $\Delta_{\mathrm{hyd}} H^\circ = -119.7\;\mathrm{kJ\cdot mol^{-1}}$. Using $\Delta_f H^\circ(\ce{C6H6(g)}) = +82.9\;\mathrm{kJ\cdot mol^{-1}}$ and $\Delta_f H^\circ(\ce{C6H12(g)}) = -123.3\;\mathrm{kJ\cdot mol^{-1}}$, calculate (a) the predicted hydrogenation enthalpy of a hypothetical localized Kekule cyclohexatriene ($\ce{3 C=C}$ bonds), (b) the actual experimental hydrogenation enthalpy of benzene $\ce{C6H6(g) + 3 H2(g) -> C6H12(g)}$, and (c) the aromatic resonance stabilization energy of benzene.`,
          hintTex: String.raw`Compare $3 \times (-119.7\;\mathrm{kJ\cdot mol^{-1}})$ against the experimental $\Delta_{\mathrm{r}} H^\circ = \Delta_f H^\circ(\ce{C6H12(g)}) - \Delta_f H^\circ(\ce{C6H6(g)})$.`,
          solutionTex: String.raw`**(a) Hypothetical Kekule cyclohexatriene ($3$ non-interacting $\ce{C=C}$ bonds):**
$$\Delta H_{\mathrm{Kekule}}^\circ = 3(-119.7\;\mathrm{kJ\cdot mol^{-1}}) = -359.1\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Experimental hydrogenation enthalpy of real $\ce{C6H6(g)}$:**
$$\Delta H_{\mathrm{exp}}^\circ = \Delta_f H^\circ(\ce{C6H12(g)}) - \Delta_f H^\circ(\ce{C6H6(g)}) = -123.3 - (+82.9) = -206.2\;\mathrm{kJ\cdot mol^{-1}}$$

**(c) Aromatic resonance stabilization energy:**
$$\text{Resonance Energy} = |\Delta H_{\mathrm{Kekule}}^\circ| - |\Delta H_{\mathrm{exp}}^\circ| = 359.1 - 206.2 = 152.9\;\mathrm{kJ\cdot mol^{-1}}$$
Because both reactions reach the exact same cyclohexane product, real benzene lies $152.9\;\mathrm{kJ\cdot mol^{-1}}$ lower in enthalpy (more stable) than localized cyclohexatriene due to cyclic $\pi$-electron delocalization.`
        },
        {
          id: 'chem-7-6-p3',
          number: '7.6.3',
          title: 'Quadratic Adiabatic Flame Temperature with Linearly Varying Heat Capacity',
          difficulty: 'Derivation',
          promptTex: String.raw`Suppose the total heat capacity of the hot exit gas stream in an adiabatic combustor increases linearly with temperature: $C_{p,\mathrm{exit}}(T) = A + B T$ ($A > 0$, $B > 0$). (a) Starting from $Q = -\Delta_{\mathrm{r}} H^\circ(T_0) = \int_{T_0}^{T_{\mathrm{ad}}} (A + B T)\,dT$, derive an exact closed-form quadratic formula for $T_{\mathrm{ad}}$. (b) Evaluate $T_{\mathrm{ad}}$ for $Q = 802.34\;\mathrm{kJ}$, $T_0 = 300.0\;\mathrm{K}$, $A = 280.0\;\mathrm{J\cdot K^{-1}}$, and $B = 0.0800\;\mathrm{J\cdot K^{-2}}$.`,
          hintTex: String.raw`Integrate to obtain $\dfrac{B}{2} T_{\mathrm{ad}}^2 + A T_{\mathrm{ad}} - \left(A T_0 + \dfrac{B}{2} T_0^2 + Q\right) = 0$ and take the physical positive root.`,
          solutionTex: String.raw`**(a) Exact closed-form derivation:**
Integrating the adiabatic enthalpy balance $Q = \int_{T_0}^{T_{\mathrm{ad}}} (A + B T)\,dT$:
$$Q = A(T_{\mathrm{ad}} - T_0) + \dfrac{B}{2}\left(T_{\mathrm{ad}}^2 - T_0^2\right)$$
Rearranging into standard quadratic form in $T_{\mathrm{ad}}$:
$$\dfrac{B}{2}\,T_{\mathrm{ad}}^2 + A\,T_{\mathrm{ad}} - \left(A T_0 + \dfrac{B}{2} T_0^2 + Q\right) = 0$$
Selecting the unique positive physical root via the quadratic formula:
$$T_{\mathrm{ad}} = \dfrac{-A + \sqrt{A^2 + 2 B\left(A T_0 + \dfrac{B}{2} T_0^2 + Q\right)}}{B} = \dfrac{-A + \sqrt{(A + B T_0)^2 + 2 B Q}}{B}$$

**(b) Numerical evaluation ($Q = 802{,}340\;\mathrm{J}$, $A = 280.0$, $B = 0.0800$, $T_0 = 300.0\;\mathrm{K}$):**
$$A + B T_0 = 280.0 + (0.0800)(300.0) = 304.0\;\mathrm{J\cdot K^{-1}}$$
$$T_{\mathrm{ad}} = \dfrac{-280.0 + \sqrt{(304.0)^2 + 2(0.0800)(802{,}340)}}{0.0800} = \dfrac{-280.0 + \sqrt{92{,}416 + 128{,}374}}{0.0800} = \dfrac{-280.0 + 469.88}{0.0800} = 2374\;\mathrm{K}$$`
        }
      ],
      formulaSheet: [
        {
          name: 'Bond-Enthalpy Reaction Estimate',
          formulaTex: String.raw`\Delta_{\mathrm{r}} H^\circ \approx \sum D(\text{bonds broken}) - \sum D(\text{bonds formed})`,
          conditionNote: String.raw`Reactants MINUS Products; valid strictly for gas-phase species without large resonance or strain effects.`
        },
        {
          name: 'Gravimetric & Volumetric Fuel Density',
          formulaTex: String.raw`\text{Specific Energy} = \dfrac{|\Delta_c H^\circ|}{M}, \qquad \text{Volumetric Density} = \rho\,\dfrac{|\Delta_c H^\circ|}{M}`,
          conditionNote: String.raw`Compare fuels by mass ($\mathrm{kJ\cdot g^{-1}}$) and tank volume ($\mathrm{MJ\cdot L^{-1}}$).`
        },
        {
          name: 'Carbon Emission Intensity',
          formulaTex: String.raw`\text{CO}_2\text{ Intensity} = \dfrac{1000\,\nu_{\ce{CO2}}\,M_{\ce{CO2}}}{|\Delta_c H^\circ|}`,
          conditionNote: String.raw`Yields $\mathrm{g}\;\ce{CO2}\cdot\mathrm{MJ}^{-1}$ when $\Delta_c H^\circ$ is entered in $\mathrm{kJ\cdot mol^{-1}}$.`
        },
        {
          name: 'Adiabatic Flame Temperature (Constant-P)',
          formulaTex: String.raw`-\Delta_{\mathrm{r}} H^\circ(T_0) = \int_{T_0}^{T_{\mathrm{ad}}} \left(\sum_{\mathrm{exit}} n_i C_{p,m,i}^\circ(T)\right) dT \approx C_{p,\mathrm{exit}}\,(T_{\mathrm{ad}} - T_0)`,
          conditionNote: String.raw`Use gaseous $\ce{H2O(g)}$ (LHV) and include inert $\ce{N2}$ ($3.76\;\mathrm{mol}\;\ce{N2}$ per $\mathrm{mol}\;\ce{O2}$ in air).`
        },
        {
          name: String.raw`Linear-$C_p$ Quadratic Flame Temperature`,
          formulaTex: String.raw`T_{\mathrm{ad}} = \dfrac{-A + \sqrt{(A + B T_0)^2 + 2 B Q}}{B}`,
          conditionNote: String.raw`Exact solution when $C_{p,\mathrm{exit}}(T) = A + B T$ and $Q = -\Delta_{\mathrm{r}} H^\circ(T_0)$.`
        }
      ],
      commonMistakes: [
        String.raw`Using Products minus Reactants with bond dissociation energies: bond enthalpies **always** follow **Bonds Broken (Reactants) minus Bonds Formed (Products)** because $D > 0$ is the energy required to *break* bonds.`,
        String.raw`Applying mean gas-phase bond enthalpies directly to liquid fuels or liquid water without accounting for $\Delta_{\mathrm{vap}} H^\circ$, which misses $44.0\;\mathrm{kJ}$ per mole of liquid water.`,
        String.raw`Using the higher heating value (liquid $\ce{H2O(l)}$) instead of gaseous $\ce{H2O(g)}$ when computing adiabatic flame temperature, which artificially inflates $T_{\mathrm{ad}}$.`,
        String.raw`Omitting the $3.76\;\mathrm{mol}$ of inert $\ce{N2}$ accompanying every $1\;\mathrm{mol}$ of $\ce{O2}$ in stoichiometric air combustion, which overestimates air-flame temperatures by thousands of kelvins.`
      ]
    }
  ]
};

export default chapter;
