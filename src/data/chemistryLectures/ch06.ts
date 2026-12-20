import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 6,
  title: 'Gases',
  subtitle: String.raw`Hydrostatic pressure, barometry and manometry, empirical gas laws, the ideal gas equation, molar volume and vapor density, gas-phase stoichiometry, Dalton's law and wet-gas collection, kinetic molecular theory, Maxwell-Boltzmann speed distributions, Graham effusion, collision dynamics, and real-gas equations of state.`,
  sections: [
    {
      id: 'chem-6-1',
      chapterNumber: 6,
      sectionCode: '6.1',
      title: 'Properties of Gases, Pressure Measurement, and Simple Gas Laws',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-1-5', 'chem-4-2'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Gas Laws & Piston Compression Lab',
          context: String.raw`Vary piston volume, temperature, and moles to compare isothermal $P$-$V$ hyperbolas and isobaric $V$-$T$ lines.`
        }
      ],
      learningObjectives: [
        String.raw`Define gas pressure as normal force per unit area $P = \dfrac{F}{A}$ and convert accurately among $\mathrm{Pa}$, $\mathrm{kPa}$, $\mathrm{bar}$, $\mathrm{atm}$, $\mathrm{Torr}$, and $\mathrm{mmHg}$.`,
        String.raw`Derive hydrostatic fluid pressure $P = \rho g h$ and analyze mercury barometers, alternative-liquid columns ($\rho_1 h_1 = \rho_2 h_2$), and closed- or open-end manometers.`,
        String.raw`Apply Boyle's law ($PV = k_1$), Charles's law ($\dfrac{V}{T} = k_2$), Amontons's law ($\dfrac{P}{T} = k_3$), and Avogadro's law ($\dfrac{V}{n} = k_4$) using strictly absolute Kelvin temperatures.`,
        String.raw`Combine the empirical gas laws into $\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$ to solve multi-variable state changes and capillary hydrostatic equilibrium problems.`
      ],
      overviewTex: String.raw`Among the three classical states of matter, gases exhibit the simplest macroscopic equation of state because the average distance between molecules at ordinary pressures is roughly ten times larger than a molecular diameter. As a result, gases expand spontaneously to fill any container uniformly, compress readily under moderate loads, and mix in all proportions to form homogeneous solutions. This section establishes how gas pressure is measured hydrostatically with barometers and manometers, and develops the four foundational empirical gas laws that govern how pressure $P$, volume $V$, absolute temperature $T$, and chemical amount $n$ respond to one another.`,
      lectureBlocks: [
        {
          id: 'chem-6-1-b1',
          heading: '1. Macroscopic Properties of Gases and Pressure Units',
          bodyTex: String.raw`A gas exerts an isotropic pressure $P$ on every surface it contacts, defined mechanically as the magnitude of the normal force $F$ acting per unit surface area $A$:
$$P = \dfrac{F}{A} = \dfrac{m a}{A}$$
In the International System of Units (SI), force is measured in newtons ($1\;\mathrm{N} = 1\;\mathrm{kg\cdot m\cdot s^{-2}}$) and area in $\mathrm{m^2}$, yielding the derived pressure unit called the **pascal** ($\mathrm{Pa}$):
$$1\;\mathrm{Pa} = 1\;\mathrm{N\cdot m^{-2}} = 1\;\mathrm{kg\cdot m^{-1}\cdot s^{-2}}$$
Because $1\;\mathrm{Pa}$ is extremely small (roughly the weight of a thin sheet of paper spread over $1\;\mathrm{m^2}$), laboratory and physical chemistry routinely employ kilopascals ($\mathrm{kPa}$), bars ($\mathrm{bar}$), standard atmospheres ($\mathrm{atm}$), and torr ($\mathrm{Torr}$). By exact international definition:
$$1\;\mathrm{bar} \equiv 10^{5}\;\mathrm{Pa} = 100\;\mathrm{kPa}, \qquad 1\;\mathrm{atm} \equiv 101{,}325\;\mathrm{Pa} = 101.325\;\mathrm{kPa} = 1.01325\;\mathrm{bar}$$
$$1\;\mathrm{Torr} \equiv \dfrac{1}{760}\;\mathrm{atm} = \dfrac{101{,}325}{760}\;\mathrm{Pa} \approx 133.3224\;\mathrm{Pa}$$
At $0\;^\circ\mathrm{C}$ under standard gravitational acceleration $g = 9.80665\;\mathrm{m\cdot s^{-2}}$, a mercury column of height $1\;\mathrm{mm}$ with density $\rho_{\ce{Hg}} = 13.5951\;\mathrm{g\cdot cm^{-3}}$ exerts $133.3224\;\mathrm{Pa}$, so $1\;\mathrm{mmHg} = 1\;\mathrm{Torr}$ to six significant figures.

$$\begin{array}{lccc}
\hline
\textbf{Unit} & \textbf{Symbol} & \textbf{Equivalent in } \mathrm{Pa} & \textbf{Equivalent to } 1\;\mathrm{atm} \\
\hline
\text{Pascal} & \mathrm{Pa} & 1\;\mathrm{Pa} & 101{,}325\;\mathrm{Pa}\;(\text{exact}) \\
\text{Kilopascal} & \mathrm{kPa} & 10^{3}\;\mathrm{Pa} & 101.325\;\mathrm{kPa}\;(\text{exact}) \\
\text{Bar} & \mathrm{bar} & 10^{5}\;\mathrm{Pa} & 1.01325\;\mathrm{bar}\;(\text{exact}) \\
\text{Standard atmosphere} & \mathrm{atm} & 101{,}325\;\mathrm{Pa} & 1\;\mathrm{atm} \\
\text{Torr} & \mathrm{Torr} & 133.3224\;\mathrm{Pa} & 760\;\mathrm{Torr}\;(\text{exact}) \\
\text{Millimeter of mercury} & \mathrm{mmHg} & 133.3224\;\mathrm{Pa} & 760.0\;\mathrm{mmHg} \\
\text{Pounds per square inch} & \mathrm{psi} & 6894.76\;\mathrm{Pa} & 14.6959\;\mathrm{psi} \\
\hline
\end{array}$$`
        },
        {
          id: 'chem-6-1-b2',
          heading: '2. Hydrostatic Pressure, Barometers, and Manometers',
          bodyTex: String.raw`Consider a vertical column of an incompressible liquid of uniform density $\rho$, height $h$, and constant cross-sectional area $A$ in a uniform gravitational field $g = 9.80665\;\mathrm{m\cdot s^{-2}}$. The fluid volume is $V = A h$, its mass is $m = \rho V = \rho A h$, and its downward weight is $F = m g = \rho A h g$. Dividing by the base area $A$ eliminates the tube geometry completely:
$$P_{\mathrm{col}} = \dfrac{F}{A} = \dfrac{\rho A h g}{A} = \rho g h$$
Notice that hydrostatic pressure depends only on the fluid density $\rho$, gravitational acceleration $g$, and **vertical** height $h$ (independent of tube diameter or tilt angle $\theta$, provided $h = L\sin\theta$ is the vertical projection).

In a **Torricelli barometer**, a closed glass tube completely filled with mercury is inverted into an open mercury dish. The column descends until the hydrostatic pressure at the dish surface balances atmospheric pressure $P_{\mathrm{atm}}$, leaving a near-vacuum (containing only negligible mercury vapor, $P_{\ce{Hg}} \approx 1.8 \times 10^{-3}\;\mathrm{Torr}$ at $25\;^\circ\mathrm{C}$) above the meniscus:
$$P_{\mathrm{atm}} = \rho_{\ce{Hg}} g h_{\ce{Hg}}$$
If two different liquids (1 and 2) support the exact same pressure $P$, then $\rho_1 g h_1 = \rho_2 g h_2$, which immediately gives the **multi-fluid height conversion relation**:
$$\rho_1 h_1 = \rho_2 h_2 \quad \Longrightarrow \quad h_2 = h_1 \left(\dfrac{\rho_1}{\rho_2}\right)$$
Because mercury ($\rho_{\ce{Hg}} = 13.5951\;\mathrm{g\cdot cm^{-3}}$) is $13.6$ times denser than water ($\rho_{\ce{H2O}} \approx 0.997\;\mathrm{g\cdot cm^{-3}}$ at $25\;^\circ\mathrm{C}$), a standard $760.0\;\mathrm{mm}$ mercury barometer corresponds to a water column over $10.3\;\mathrm{m}$ tall.

To measure the pressure $P_{\mathrm{gas}}$ inside a laboratory vessel, one attaches a U-tube **manometer**:
- **Closed-end manometer** (evacuated reference arm, $P_{\mathrm{ref}} = 0$): the gas pressure is simply the hydrostatic head of the vertical height difference $\Delta h$:
$$P_{\mathrm{gas}} = \rho g \Delta h$$
- **Open-end manometer** (reference arm open to ambient barometric pressure $P_{\mathrm{atm}}$): mechanical equilibrium at the lower liquid meniscus yields three cases depending on which arm stands higher:
$$P_{\mathrm{gas}} = \begin{cases} P_{\mathrm{atm}} + \rho g \Delta h & \text{(open arm higher by }\Delta h\text{: } P_{\mathrm{gas}} > P_{\mathrm{atm}}\text{)} \\ P_{\mathrm{atm}} & \text{(both arms level: } \Delta h = 0\text{)} \\ P_{\mathrm{atm}} - \rho g \Delta h & \text{(gas arm higher by }\Delta h\text{: } P_{\mathrm{gas}} < P_{\mathrm{atm}}\text{)} \end{cases}$$
When a manometer uses a low-density fluid (such as water, silicone oil, or dibutyl phthalate) to magnify small pressure differentials, convert its measured height $\Delta h_{\mathrm{liq}}$ to $\mathrm{mmHg}$ via $\Delta h_{\ce{Hg}} = \Delta h_{\mathrm{liq}}\left(\dfrac{\rho_{\mathrm{liq}}}{\rho_{\ce{Hg}}}\right)$ before adding or subtracting from $P_{\mathrm{atm}}$ in $\mathrm{Torr}$, or compute $\rho_{\mathrm{liq}} g \Delta h_{\mathrm{liq}}$ directly in $\mathrm{Pa}$.`
        },
        {
          id: 'chem-6-1-b3',
          heading: '3. Empirical Simple Gas Laws: Boyle, Charles, Amontons, and Avogadro',
          bodyTex: String.raw`Systematic experiments in the seventeenth through nineteenth centuries established four pairwise proportionality laws holding two state variables constant while varying the remaining two:

1. **Boyle's Law (constant $n, T$; isothermal process):** The pressure of a fixed amount of gas varies inversely with its volume:
$$P \propto \dfrac{1}{V} \quad \Longrightarrow \quad P V = k_1 \quad \Longrightarrow \quad P_1 V_1 = P_2 V_2$$
A plot of $P$ against $V$ at fixed $T$ is a rectangular hyperbola (an **isotherm**); higher temperatures shift the hyperbola outward from the origin. Plotting $P$ against $\dfrac{1}{V}$ produces a straight line passing through the origin with slope $k_1$.

2. **Charles's Law (constant $n, P$; isobaric process):** The volume of a fixed amount of gas at constant pressure increases linearly with Celsius temperature $t$ ($^\circ\mathrm{C}$):
$$V(t) = V_0\left(1 + \alpha_0 t\right), \qquad \alpha_0 = \dfrac{1}{273.15\;^\circ\mathrm{C}} \approx 3.661 \times 10^{-3}\;^\circ\mathrm{C}^{-1}$$
Extrapolating every dilute gas isobar linearly to zero volume ($V \to 0$) yields a universal intercept at $t = -273.15\;^\circ\mathrm{C}$, defining **absolute zero** ($0\;\mathrm{K}$) on the thermodynamic **Kelvin temperature scale**:
$$T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273.15$$
In Kelvin coordinates, Charles's law becomes a strict direct proportionality:
$$V \propto T \quad \Longrightarrow \quad \dfrac{V}{T} = k_2 \quad \Longrightarrow \quad \dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$$

3. **Amontons's (Gay-Lussac's) Law (constant $n, V$; isochoric process):** In a rigid container of fixed volume, gas pressure is directly proportional to absolute Kelvin temperature:
$$P \propto T \quad \Longrightarrow \quad \dfrac{P}{T} = k_3 \quad \Longrightarrow \quad \dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$$

4. **Avogadro's Law (constant $T, P$):** Equal volumes of different gases at identical temperature and pressure contain equal numbers of molecules (and therefore equal numbers of moles $n$), irrespective of molecular mass or chemical identity:
$$V \propto n \quad \Longrightarrow \quad \dfrac{V}{n} = k_4 \quad \Longrightarrow \quad \dfrac{V_1}{n_1} = \dfrac{V_2}{n_2}$$

$$\begin{array}{lccc}
\hline
\textbf{Empirical Law} & \textbf{Held Constant} & \textbf{Functional Form} & \textbf{Two-State Ratio} \\
\hline
\text{Boyle's law} & n,\;T & PV = k_1 & P_1 V_1 = P_2 V_2 \\
\text{Charles's law} & n,\;P & \dfrac{V}{T} = k_2 & \dfrac{V_1}{T_1} = \dfrac{V_2}{T_2} \\
\text{Amontons's law} & n,\;V & \dfrac{P}{T} = k_3 & \dfrac{P_1}{T_1} = \dfrac{P_2}{T_2} \\
\text{Avogadro's law} & T,\;P & \dfrac{V}{n} = k_4 & \dfrac{V_1}{n_1} = \dfrac{V_2}{n_2} \\
\hline
\end{array}$$`
        },
        {
          id: 'chem-6-1-b4',
          heading: '4. The Combined Gas Law and Response Coefficients',
          bodyTex: String.raw`For any closed system ($n = \text{constant}$) undergoing a transition from initial state $(P_1, V_1, T_1)$ to final state $(P_2, V_2, T_2)$ where all three macroscopic variables change simultaneously, imagine a two-step reversible path: first an isothermal Boyle change $(P_1, V_1, T_1) \to (P_2, V', T_1)$ with $V' = V_1 \dfrac{P_1}{P_2}$, followed by an isobaric Charles change $(P_2, V', T_1) \to (P_2, V_2, T_2)$ with $V_2 = V' \dfrac{T_2}{T_1}$. Eliminating the intermediate volume $V'$ yields the **combined gas law**:
$$\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2} \qquad (n = \text{constant})$$
If gas is simultaneously added or vented ($n_1 \neq n_2$), incorporating Avogadro's scaling $V \propto n$ generalizes the two-state identity to:
$$\dfrac{P_1 V_1}{n_1 T_1} = \dfrac{P_2 V_2}{n_2 T_2}$$
From these empirical relations we also obtain the two fundamental mechanical response coefficients of an ideal gas: the **isobaric thermal expansivity** $\alpha_P$ and the **isothermal compressibility** $\kappa_T$:
$$\alpha_P \equiv \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_{P,n} = \dfrac{1}{T}, \qquad \kappa_T \equiv -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_{T,n} = \dfrac{1}{P}$$
Both coefficients depend solely on the state variables $T$ and $P$, explaining why all dilute gases share identical fractional expansion and compression behavior regardless of chemical composition.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-1-ex1',
          number: '6.1.1',
          title: 'Multi-Fluid Barometer Column and Open-End Manometer Reading',
          promptTex: String.raw`On a day when a mercury barometer reads $h_{\ce{Hg}} = 754.2\;\mathrm{mm}$ ($\rho_{\ce{Hg}} = 13.5951\;\mathrm{g\cdot cm^{-3}}$): (a) Calculate the height (in $\mathrm{m}$) of a barometer filled instead with liquid glycerin ($\rho_{\mathrm{glyc}} = 1.261\;\mathrm{g\cdot cm^{-3}}$). (b) A reaction bulb connected to an open-end mercury manometer pushes the mercury level in the open arm $118.4\;\mathrm{mm}$ higher than the level in the bulb arm. Express the absolute gas pressure $P_{\mathrm{gas}}$ in $\mathrm{Torr}$, $\mathrm{kPa}$, $\mathrm{bar}$, and $\mathrm{atm}$.`,
          stepsNote: String.raw`Apply $\rho_1 h_1 = \rho_2 h_2$ for equal hydrostatic pressures, then add the manometer height difference because the open arm stands higher ($P_{\mathrm{gas}} > P_{\mathrm{atm}}$).`,
          solutionTex: String.raw`**(a) Glycerin barometer height:**
Equating the hydrostatic pressures $\rho_{\mathrm{glyc}} g h_{\mathrm{glyc}} = \rho_{\ce{Hg}} g h_{\ce{Hg}}$ and converting $h_{\ce{Hg}} = 754.2\;\mathrm{mm} = 0.7542\;\mathrm{m}$:
$$h_{\mathrm{glyc}} = h_{\ce{Hg}}\left(\dfrac{\rho_{\ce{Hg}}}{\rho_{\mathrm{glyc}}}\right) = (0.7542\;\mathrm{m})\left(\dfrac{13.5951\;\mathrm{g\cdot cm^{-3}}}{1.261\;\mathrm{g\cdot cm^{-3}}}\right) = 8.131\;\mathrm{m}$$

**(b) Open-end manometer gas pressure:**
Since the mercury stands higher in the arm open to the atmosphere, the confined gas pushes harder than the atmosphere:
$$P_{\mathrm{gas}} = P_{\mathrm{atm}} + \Delta h_{\ce{Hg}} = 754.2\;\mathrm{Torr} + 118.4\;\mathrm{Torr} = 872.6\;\mathrm{Torr}$$
Converting to $\mathrm{atm}$, $\mathrm{kPa}$, and $\mathrm{bar}$ using exact definitions ($760\;\mathrm{Torr} = 1\;\mathrm{atm} = 101.325\;\mathrm{kPa} = 1.01325\;\mathrm{bar}$):
$$P_{\mathrm{gas}} = 872.6\;\mathrm{Torr} \times \dfrac{1\;\mathrm{atm}}{760\;\mathrm{Torr}} = 1.148\;\mathrm{atm}$$
$$P_{\mathrm{gas}} = 872.6\;\mathrm{Torr} \times \dfrac{101.325\;\mathrm{kPa}}{760\;\mathrm{Torr}} = 116.3\;\mathrm{kPa} = 1.163\;\mathrm{bar}$$`
        },
        {
          id: 'chem-6-1-ex2',
          number: '6.1.2',
          title: 'Boyle’s Law with a Mercury-Trapped Capillary Column',
          promptTex: String.raw`A uniform-bore glass capillary tube closed at one end traps a column of dry air behind a $15.0\;\mathrm{cm}$ thread of liquid mercury. When the tube lies horizontally at ambient pressure $P_{\mathrm{atm}} = 755.0\;\mathrm{mmHg}$ and constant temperature $T$, the trapped air column has length $L_0 = 24.0\;\mathrm{cm}$. Calculate the equilibrium air-column length when the tube is held vertically with (a) the open end pointing upward and (b) the open end pointing downward.`,
          stepsNote: String.raw`For a uniform cross-sectional area $A$, gas volume is strictly proportional to column length ($V = A L$), so Boyle's law reduces to $P_1 L_1 = P_2 L_2$.`,
          solutionTex: String.raw`Convert ambient barometric pressure to $\mathrm{cmHg}$ for unit consistency: $P_{\mathrm{atm}} = 75.50\;\mathrm{cmHg}$. When horizontal, the mercury thread exerts zero axial hydrostatic pressure, so $P_0 = P_{\mathrm{atm}} = 75.50\;\mathrm{cmHg}$.

**(a) Vertical, open end upward:**
Gravity pulls the mercury thread downward onto the trapped air, so the air supports both atmospheric pressure and the mercury column:
$$P_{\mathrm{up}} = P_{\mathrm{atm}} + h_{\ce{Hg}} = 75.50\;\mathrm{cmHg} + 15.0\;\mathrm{cmHg} = 90.50\;\mathrm{cmHg}$$
By Boyle's law ($P_0 L_0 = P_{\mathrm{up}} L_{\mathrm{up}}$):
$$L_{\mathrm{up}} = L_0\left(\dfrac{P_0}{P_{\mathrm{up}}}\right) = (24.0\;\mathrm{cm})\left(\dfrac{75.50\;\mathrm{cmHg}}{90.50\;\mathrm{cmHg}}\right) = 20.0\;\mathrm{cm}$$

**(b) Vertical, open end downward:**
Now atmospheric pressure pushes upward from below and supports both the trapped air pressure and the weight of the suspended mercury thread ($P_{\mathrm{atm}} = P_{\mathrm{down}} + h_{\ce{Hg}}$):
$$P_{\mathrm{down}} = P_{\mathrm{atm}} - h_{\ce{Hg}} = 75.50\;\mathrm{cmHg} - 15.0\;\mathrm{cmHg} = 60.50\;\mathrm{cmHg}$$
Applying Boyle's law again:
$$L_{\mathrm{down}} = L_0\left(\dfrac{P_0}{P_{\mathrm{down}}}\right) = (24.0\;\mathrm{cm})\left(\dfrac{75.50\;\mathrm{cmHg}}{60.50\;\mathrm{cmHg}}\right) = 30.0\;\mathrm{cm}$$
As expected physically, compressing the trapped gas shortens the column ($20.0\;\mathrm{cm} < 24.0\;\mathrm{cm}$), whereas reducing its pressure expands the column ($30.0\;\mathrm{cm} > 24.0\;\mathrm{cm}$).`
        },
        {
          id: 'chem-6-1-ex3',
          number: '6.1.3',
          title: 'Combined Gas Law Expansion of a Stratospheric Weather Balloon',
          promptTex: String.raw`A latex weather balloon is inflated at sea level with helium to an initial volume $V_1 = 85.0\;\mathrm{L}$ at $P_1 = 1.000\;\mathrm{atm}$ ($101.325\;\mathrm{kPa}$) and $t_1 = 22.0\;^\circ\mathrm{C}$. It ascends to an altitude of $30\;\mathrm{km}$ where ambient pressure drops to $P_2 = 1.18\;\mathrm{kPa}$ and temperature falls to $t_2 = -46.5\;^\circ\mathrm{C}$. Assuming negligible skin tension and no gas leakage, compute (a) the final volume $V_2$ in liters and (b) the factor by which the balloon's spherical radius increases.`,
          stepsNote: String.raw`Convert both temperatures to Kelvin first and match pressure units in $\mathrm{kPa}$ before applying $\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$.`,
          solutionTex: String.raw`**Step 1: Convert temperatures to Kelvin.**
$$T_1 = 22.0 + 273.15 = 295.15\;\mathrm{K}, \qquad T_2 = -46.5 + 273.15 = 226.65\;\mathrm{K}$$

**(a) Final balloon volume $V_2$:**
Solving the combined gas law $\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$ for $V_2$:
$$V_2 = V_1 \left(\dfrac{P_1}{P_2}\right)\left(\dfrac{T_2}{T_1}\right) = (85.0\;\mathrm{L})\left(\dfrac{101.325\;\mathrm{kPa}}{1.18\;\mathrm{kPa}}\right)\left(\dfrac{226.65\;\mathrm{K}}{295.15\;\mathrm{K}}\right)$$
$$V_2 = (85.0\;\mathrm{L})(85.869)(0.76791) = 5.60 \times 10^{3}\;\mathrm{L}$$
Even though stratospheric cooling reduces the volume by $23.2\%$, the $86$-fold drop in external pressure drives a large net expansion of factor $\dfrac{V_2}{V_1} = 65.94$.

**(b) Spherical radius increase factor:**
For a sphere $V = \dfrac{4}{3}\pi r^3$, so the radius ratio scales as the cube root of the volume ratio:
$$\dfrac{r_2}{r_1} = \left(\dfrac{V_2}{V_1}\right)^{1/3} = (65.94)^{1/3} = 4.04$$
The balloon's diameter quadruples before reaching its burst altitude.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-1-p1',
          number: '6.1.1',
          title: 'Water Barometer Height and Pressure Unit Conversions',
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Calculate the height (in $\mathrm{m}$) of a water barometer ($\rho_{\ce{H2O}} = 997.05\;\mathrm{kg\cdot m^{-3}}$ at $25\;^\circ\mathrm{C}$) supporting exactly $1\;\mathrm{atm}$ ($101{,}325\;\mathrm{Pa}$) under $g = 9.80665\;\mathrm{m\cdot s^{-2}}$. (b) A weather station records $P = 742.5\;\mathrm{Torr}$. Express this pressure in $\mathrm{kPa}$, $\mathrm{bar}$, and $\mathrm{atm}$.`,
          hintTex: String.raw`Rearrange $P = \rho g h$ to $h = \dfrac{P}{\rho g}$ with strictly SI units ($\mathrm{Pa}$, $\mathrm{kg\cdot m^{-3}}$, $\mathrm{m\cdot s^{-2}}$).`,
          solutionTex: String.raw`**(a) Water barometer height:**
$$h_{\ce{H2O}} = \dfrac{P}{\rho_{\ce{H2O}} g} = \dfrac{101{,}325\;\mathrm{kg\cdot m^{-1}\cdot s^{-2}}}{(997.05\;\mathrm{kg\cdot m^{-3}})(9.80665\;\mathrm{m\cdot s^{-2}})} = 10.36\;\mathrm{m}$$

**(b) Unit conversions for $742.5\;\mathrm{Torr}$:**
$$P = 742.5\;\mathrm{Torr} \times \dfrac{1\;\mathrm{atm}}{760\;\mathrm{Torr}} = 0.9770\;\mathrm{atm}$$
$$P = 742.5\;\mathrm{Torr} \times \dfrac{101.325\;\mathrm{kPa}}{760\;\mathrm{Torr}} = 98.99\;\mathrm{kPa} = 0.9899\;\mathrm{bar}$$`
        },
        {
          id: 'chem-6-1-p2',
          number: '6.1.2',
          title: 'Open-End Silicone Oil Manometer',
          difficulty: 'Standard',
          promptTex: String.raw`A flask of argon gas is attached to an open-end manometer filled with silicone oil ($\rho_{\mathrm{oil}} = 0.965\;\mathrm{g\cdot cm^{-3}}$). When ambient atmospheric pressure is $P_{\mathrm{atm}} = 758.0\;\mathrm{mmHg}$ ($\rho_{\ce{Hg}} = 13.5951\;\mathrm{g\cdot cm^{-3}}$), the oil meniscus in the arm connected to the gas stands $34.2\;\mathrm{cm}$ higher than in the open arm. Determine the absolute pressure of the argon in $\mathrm{Torr}$ and $\mathrm{kPa}$.`,
          hintTex: String.raw`Because the oil stands higher on the gas side, $P_{\mathrm{gas}} < P_{\mathrm{atm}}$. Convert $\Delta h_{\mathrm{oil}} = 342\;\mathrm{mm}$ into equivalent $\mathrm{mmHg}$ before subtracting.`,
          solutionTex: String.raw`**Step 1: Convert oil height to equivalent $\mathrm{mmHg}$.**
$$\Delta h_{\ce{Hg}} = \Delta h_{\mathrm{oil}}\left(\dfrac{\rho_{\mathrm{oil}}}{\rho_{\ce{Hg}}}\right) = (342\;\mathrm{mm})\left(\dfrac{0.965\;\mathrm{g\cdot cm^{-3}}}{13.5951\;\mathrm{g\cdot cm^{-3}}}\right) = 24.28\;\mathrm{mmHg} = 24.28\;\mathrm{Torr}$$

**Step 2: Subtract from ambient pressure (gas arm is higher, so $P_{\mathrm{gas}} < P_{\mathrm{atm}}$).**
$$P_{\mathrm{gas}} = P_{\mathrm{atm}} - \Delta h_{\ce{Hg}} = 758.0\;\mathrm{Torr} - 24.28\;\mathrm{Torr} = 733.7\;\mathrm{Torr}$$

**Step 3: Convert to $\mathrm{kPa}$.**
$$P_{\mathrm{gas}} = 733.72\;\mathrm{Torr} \times \dfrac{101.325\;\mathrm{kPa}}{760\;\mathrm{Torr}} = 97.82\;\mathrm{kPa}$$`
        },
        {
          id: 'chem-6-1-p3',
          number: '6.1.3',
          title: 'Inclined Capillary Hydrostatic Equilibrium',
          difficulty: 'Derivation',
          promptTex: String.raw`A uniform capillary closed at one end traps dry gas of horizontal length $L_0$ behind a mercury plug of length $h_{\ce{Hg}}$ at external pressure $P_0$ and constant temperature $T$. (a) Derive an analytical expression for the trapped gas length $L(\theta)$ when the tube is tilted at an angle $\theta$ above the horizontal (open end upward, $0 \le \theta \le 90^\circ$). (b) Evaluate $L(30^\circ)$ for $P_0 = 760\;\mathrm{mmHg}$, $h_{\ce{Hg}} = 160\;\mathrm{mm}$, and $L_0 = 20.0\;\mathrm{cm}$.`,
          hintTex: String.raw`Resolve the weight of the mercury plug along the tube axis (or project the plug height onto the vertical axis: $h_{\mathrm{vert}} = h_{\ce{Hg}}\sin\theta$).`,
          solutionTex: String.raw`**(a) Analytical derivation:**
Along a tube inclined at angle $\theta$ above the horizontal, the vertical elevation difference between the two menisci of the mercury plug is $h_{\mathrm{vert}} = h_{\ce{Hg}}\sin\theta$. Equivalently, the axial component of the mercury plug's weight is $m g \sin\theta = (\rho_{\ce{Hg}} A h_{\ce{Hg}}) g \sin\theta$, giving an axial hydrostatic pressure contribution $\Delta P = \rho_{\ce{Hg}} g h_{\ce{Hg}} \sin\theta$ (or simply $h_{\ce{Hg}}\sin\theta$ when pressures are measured in length of mercury). Force balance on the plug yields:
$$P(\theta) = P_0 + h_{\ce{Hg}}\sin\theta$$
Applying Boyle's law at constant $n, T$ with uniform area $A$ ($P_0 L_0 = P(\theta) L(\theta)$):
$$L(\theta) = \dfrac{P_0 L_0}{P_0 + h_{\ce{Hg}}\sin\theta}$$
Check limiting cases: at $\theta = 0^\circ$ ($\sin 0^\circ = 0$), $L(0^\circ) = L_0$; at $\theta = 90^\circ$ ($\sin 90^\circ = 1$), $L(90^\circ) = \dfrac{P_0 L_0}{P_0 + h_{\ce{Hg}}}$.

**(b) Numerical evaluation at $\theta = 30^\circ$ ($\sin 30^\circ = \dfrac{1}{2}$):**
$$P(30^\circ) = 760\;\mathrm{mmHg} + (160\;\mathrm{mmHg})\left(\dfrac{1}{2}\right) = 840\;\mathrm{mmHg}$$
$$L(30^\circ) = \dfrac{(760\;\mathrm{mmHg})(20.0\;\mathrm{cm})}{840\;\mathrm{mmHg}} = 18.1\;\mathrm{cm}$$`
        }
      ],
      formulaSheet: [
        {
          name: 'Hydrostatic Fluid Pressure',
          formulaTex: String.raw`P = \rho g h, \qquad \rho_1 h_1 = \rho_2 h_2`,
          conditionNote: String.raw`Incompressible liquid of density $\rho$ and vertical column height $h$; $g = 9.80665\;\mathrm{m\cdot s^{-2}}$.`
        },
        {
          name: 'Open-End Manometer Relation',
          formulaTex: String.raw`P_{\mathrm{gas}} = P_{\mathrm{atm}} \pm \rho g \Delta h`,
          conditionNote: String.raw`Use $+$ when the open-to-atmosphere arm stands higher; use $-$ when the gas-connected arm stands higher.`
        },
        {
          name: 'Boyle’s & Charles’s Laws',
          formulaTex: String.raw`P_1 V_1 = P_2 V_2 \quad (n, T \text{ const.}), \qquad \dfrac{V_1}{T_1} = \dfrac{V_2}{T_2} \quad (n, P \text{ const.})`,
          conditionNote: String.raw`Temperatures $T$ must strictly be in Kelvin: $T(\mathrm{K}) = t(^\circ\mathrm{C}) + 273.15$.`
        },
        {
          name: 'Amontons’s & Avogadro’s Laws',
          formulaTex: String.raw`\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2} \quad (n, V \text{ const.}), \qquad \dfrac{V_1}{n_1} = \dfrac{V_2}{n_2} \quad (T, P \text{ const.})`,
          conditionNote: String.raw`Valid for all dilute gases in the ideal limit.`
        },
        {
          name: 'Combined Gas Law',
          formulaTex: String.raw`\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2} \quad (n \text{ const.}), \qquad \dfrac{P_1 V_1}{n_1 T_1} = \dfrac{P_2 V_2}{n_2 T_2}`,
          conditionNote: String.raw`Any consistent units for $P$ and $V$ cancel in ratios, but $T$ must be in Kelvin.`
        }
      ],
      commonMistakes: [
        String.raw`Substituting Celsius temperatures directly into $\dfrac{V_1}{T_1} = \dfrac{V_2}{T_2}$ or $\dfrac{P_1}{T_1} = \dfrac{P_2}{T_2}$: doubling $20\;^\circ\mathrm{C}$ to $40\;^\circ\mathrm{C}$ raises absolute temperature only from $293.15\;\mathrm{K}$ to $313.15\;\mathrm{K}$ (a $6.8\%$ change, not $100\%$).`,
        String.raw`Reversing the sign in an open-end manometer: always verify physically which side is pushed lower; the side with the lower liquid surface has the higher gas pressure.`,
        String.raw`Adding $\mathrm{mm}$ of water or oil directly to $P_{\mathrm{atm}}$ in $\mathrm{mmHg}$ without first scaling by the density ratio $\dfrac{\rho_{\mathrm{liq}}}{\rho_{\ce{Hg}}}$.`,
        String.raw`Confusing **gauge pressure** ($P_{\mathrm{gauge}} = P_{\mathrm{abs}} - P_{\mathrm{atm}}$) with **absolute pressure** ($P_{\mathrm{abs}}$): all gas laws require strictly absolute pressure.`
      ]
    },
    {
      id: 'chem-6-2',
      chapterNumber: 6,
      sectionCode: '6.2',
      title: 'The Ideal Gas Equation, Molar Volume, Gas Density, and Vapor Molar Mass',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-6-1'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Ideal Gas State-Space Explorer',
          context: String.raw`Inspect how $PV = nRT$ links pressure, molar volume, and density across STP and SATP conditions.`
        }
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Equation-of-State Differentials',
          context: String.raw`Partial derivatives of $P(V, T, n)$ along isothermal, isobaric, and isochoric paths.`
        }
      ],
      learningObjectives: [
        String.raw`Synthesize Boyle's, Charles's, and Avogadro's laws into the ideal gas equation $PV = nRT$ and select the exact unit-matched value of the universal gas constant $R$.`,
        String.raw`Distinguish IUPAC STP ($273.15\;\mathrm{K}$, $1\;\mathrm{bar}$, $V_m^\circ = 22.711\;\mathrm{L\cdot mol^{-1}}$), traditional STP ($1\;\mathrm{atm}$, $V_m = 22.414\;\mathrm{L\cdot mol^{-1}}$), and SATP ($298.15\;\mathrm{K}$, $1\;\mathrm{bar}$, $V_m = 24.790\;\mathrm{L\cdot mol^{-1}}$).`,
        String.raw`Compute gas density $\rho = \dfrac{PM}{RT}$, determine unknown vapor molar masses $M = \dfrac{\rho RT}{P}$ via Dumas experiments, and evaluate Archimedes gas buoyancy.`,
        String.raw`Relate apparent vapor molar mass $M_{\mathrm{app}}$ to the degree of thermal dissociation $\alpha$ for gas-phase equilibria such as $\ce{N2O4(g) <=> 2 NO2(g)}$ and $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$.`
      ],
      overviewTex: String.raw`Unifying the three empirical laws of Boyle, Charles, and Avogadro produces a single equation of state, $PV = nRT$, valid in the low-pressure limit for every gas regardless of molecular identity. Rearranging this compact law unlocks immediate access to standard molar volumes, gas densities, buoyant lift, Dumas vapor molar mass determinations, and quantitative measurements of thermal dissociation in the gas phase.`,
      lectureBlocks: [
        {
          id: 'chem-6-2-b1',
          heading: '1. Synthesis of the Ideal Gas Equation and the Universal Gas Constant',
          bodyTex: String.raw`Combining the three independent proportionalities established in Section 6.1:
$$V \propto \dfrac{1}{P} \;(n, T \text{ const.}), \qquad V \propto T \;(n, P \text{ const.}), \qquad V \propto n \;(T, P \text{ const.})$$
gives the joint proportionality $V \propto \dfrac{nT}{P}$. Introducing the single substance-independent proportionality constant $R$ (the **molar gas constant**) yields the **ideal gas equation of state**:
$$P V = n R T$$
Dividing both sides by $n$ expresses the equation in terms of the **molar volume** $V_m \equiv \dfrac{V}{n}$:
$$P V_m = R T \quad \Longrightarrow \quad V_m = \dfrac{RT}{P}$$
Under the 2019 SI redefinition, both Avogadro's constant ($N_A = 6.02214076 \times 10^{23}\;\mathrm{mol^{-1}}$) and the Boltzmann constant ($k_B = 1.380649 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$) are exact, making $R = N_A k_B$ an exact defined constant:
$$R = N_A k_B = 8.314462618\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$$
Because $1\;\mathrm{J} = 1\;\mathrm{Pa\cdot m^3} = 10^{3}\;\mathrm{Pa\cdot L} = 1\;\mathrm{kPa\cdot L} = 10^{-2}\;\mathrm{bar\cdot L}$, choosing the matching form of $R$ avoids unit-conversion pitfalls:

$$\begin{array}{lc}
\hline
\textbf{Unit System for } (P, V, T) & \textbf{Value of } R \\
\hline
\text{SI energy / mechanical } (\mathrm{Pa}, \mathrm{m^3}, \mathrm{K}) & 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} = 8.31446\;\mathrm{Pa\cdot m^3\cdot mol^{-1}\cdot K^{-1}} \\
\text{Bar and liters } (\mathrm{bar}, \mathrm{L}, \mathrm{K}) & 0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}} \\
\text{Kilopascals and liters } (\mathrm{kPa}, \mathrm{L}, \mathrm{K}) & 8.31446\;\mathrm{L\cdot kPa\cdot mol^{-1}\cdot K^{-1}} \\
\text{Atmospheres and liters } (\mathrm{atm}, \mathrm{L}, \mathrm{K}) & 0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}} \\
\text{Torr and liters } (\mathrm{Torr}, \mathrm{L}, \mathrm{K}) & 62.3636\;\mathrm{L\cdot Torr\cdot mol^{-1}\cdot K^{-1}} \\
\text{Thermochemical calories} & 1.98720\;\mathrm{cal\cdot mol^{-1}\cdot K^{-1}} \\
\hline
\end{array}$$`
        },
        {
          id: 'chem-6-2-b2',
          heading: '2. Standard Reference States: IUPAC STP, Traditional STP, and SATP',
          bodyTex: String.raw`Because gas volumes vary strongly with pressure and temperature, chemists report reference molar volumes at standardized $(T, P)$ pairs. Since 1982, IUPAC defines **standard temperature and pressure (STP)** at $T = 273.15\;\mathrm{K}$ ($0\;^\circ\mathrm{C}$) and $P^\circ = 1\;\mathrm{bar}$ ($100\;\mathrm{kPa}$), replacing the older $1\;\mathrm{atm}$ convention. For room-temperature thermochemistry, **standard ambient temperature and pressure (SATP)** is defined at $T = 298.15\;\mathrm{K}$ ($25\;^\circ\mathrm{C}$) and $P^\circ = 1\;\mathrm{bar}$:

$$\begin{array}{lccc}
\hline
\textbf{Reference Convention} & \textbf{Temperature } T & \textbf{Pressure } P & \textbf{Ideal Molar Volume } V_m = \dfrac{RT}{P} \\
\hline
\text{IUPAC STP (current)} & 273.15\;\mathrm{K}\;(0\;^\circ\mathrm{C}) & 1\;\mathrm{bar}\;(100\;\mathrm{kPa}) & 22.711\;\mathrm{L\cdot mol^{-1}} \\
\text{Traditional STP (pre-1982)} & 273.15\;\mathrm{K}\;(0\;^\circ\mathrm{C}) & 1\;\mathrm{atm}\;(101.325\;\mathrm{kPa}) & 22.414\;\mathrm{L\cdot mol^{-1}} \\
\text{SATP (ambient standard)} & 298.15\;\mathrm{K}\;(25\;^\circ\mathrm{C}) & 1\;\mathrm{bar}\;(100\;\mathrm{kPa}) & 24.790\;\mathrm{L\cdot mol^{-1}} \\
\hline
\end{array}$$

Real gases at $1\;\mathrm{bar}$ and $273.15\;\mathrm{K}$ agree with $22.711\;\mathrm{L\cdot mol^{-1}}$ to within $0.1\%$ for $\ce{He}$, $\ce{H2}$, and $\ce{N2}$, and within $0.7\%$ for $\ce{CO2}$ ($22.56\;\mathrm{L\cdot mol^{-1}}$).`
        },
        {
          id: 'chem-6-2-b3',
          heading: '3. Gas Density, Dumas Molar Mass Determination, and Buoyancy',
          bodyTex: String.raw`Expressing chemical amount as mass divided by molar mass, $n = \dfrac{m}{M}$, transforms the ideal gas law into:
$$P V = \dfrac{m}{M} R T$$
Rearranging for mass density $\rho \equiv \dfrac{m}{V}$ yields the **ideal gas density equation**:
$$\rho = \dfrac{m}{V} = \dfrac{P M}{R T}$$
Unlike liquids and solids whose densities change only slightly with pressure and temperature, gas density is directly proportional to pressure $P$ and molar mass $M$, and inversely proportional to absolute temperature $T$. Solving instead for molar mass $M$ produces the fundamental working formula of **Dumas bulb** and **Victor Meyer** vapor-density experiments:
$$M = \dfrac{m R T}{P V} = \dfrac{\rho R T}{P}$$
In a Dumas experiment, an excess of volatile liquid is heated inside a calibrated glass bulb of known volume $V$ in a constant-temperature bath $T$ above the liquid's normal boiling point. Once all liquid vaporizes and flushes out the air, the bulb holds pure vapor at ambient barometric pressure $P$ and bath temperature $T$. Cooling and reweighing gives the condensed vapor mass $m$, from which $M$ is computed immediately. Combining $M$ with elemental mass-percent analysis determines the exact molecular formula without requiring mass spectrometry.

Gas density also governs **Archimedes buoyancy**. A lighter-than-air envelope of volume $V$ filled with gas of density $\rho_{\mathrm{gas}}$ immersed in ambient air of density $\rho_{\mathrm{air}}$ experiences a net upward buoyant lift force $F_{\mathrm{lift}}$ capable of supporting a gross payload mass $m_{\mathrm{lift}}$:
$$F_{\mathrm{lift}} = \left(\rho_{\mathrm{air}} - \rho_{\mathrm{gas}}\right) V g, \qquad m_{\mathrm{lift}} = \left(\rho_{\mathrm{air}} - \rho_{\mathrm{gas}}\right) V = \dfrac{P V}{R}\left(\dfrac{M_{\mathrm{air}}}{T_{\mathrm{air}}} - \dfrac{M_{\mathrm{gas}}}{T_{\mathrm{gas}}}\right)$$
Thus lift can be generated either chemically (choosing $M_{\mathrm{gas}} \ll M_{\mathrm{air}}$, such as $\ce{He}$ or $\ce{H2}$ at $T_{\mathrm{gas}} = T_{\mathrm{air}}$) or thermally (heating air so $T_{\mathrm{gas}} > T_{\mathrm{air}}$ at $M_{\mathrm{gas}} = M_{\mathrm{air}}$).`
        },
        {
          id: 'chem-6-2-b4',
          heading: '4. Apparent Molar Mass of Thermally Dissociating Vapors',
          bodyTex: String.raw`When a vapor undergoes reversible thermal dissociation into smaller gas molecules, such as $\ce{N2O4(g) <=> 2 NO2(g)}$ or $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$, the total number of gas moles increases while total mass $m$ remains strictly conserved. Measuring the gas density $\rho$ and computing $M_{\mathrm{app}} = \dfrac{\rho R T}{P}$ therefore yields an **apparent (average) molar mass** strictly smaller than the undissociated molar mass $M_0$.

Consider a general dissociation stoichiometry in which $1\;\mathrm{mol}$ of parent species $\ce{A(g)}$ dissociates into $\nu\;\mathrm{mol}$ of gaseous products:
$$\ce{A(g) <=> \nu\;\text{product gas moles}}$$
Starting from $n_0$ moles of $\ce{A}$ (total mass $m = n_0 M_0$), let $\alpha \in [0, 1]$ be the **degree of dissociation** (the fraction of initial $\ce{A}$ molecules that dissociate). At equilibrium:
$$n_{\ce{A}} = n_0 (1 - \alpha), \qquad n_{\mathrm{prod}} = \nu n_0 \alpha$$
$$n_{\mathrm{tot}} = n_0 (1 - \alpha) + \nu n_0 \alpha = n_0\left[1 + (\nu - 1)\alpha\right]$$
Because the apparent molar mass equals total mass divided by total equilibrium moles:
$$M_{\mathrm{app}} = \dfrac{m}{n_{\mathrm{tot}}} = \dfrac{n_0 M_0}{n_0\left[1 + (\nu - 1)\alpha\right]} = \dfrac{M_0}{1 + (\nu - 1)\alpha}$$
Solving algebraically for the degree of dissociation $\alpha$ gives:
$$\alpha = \dfrac{M_0 - M_{\mathrm{app}}}{(\nu - 1)\, M_{\mathrm{app}}} = \dfrac{\rho_0 - \rho_{\mathrm{obs}}}{(\nu - 1)\, \rho_{\mathrm{obs}}}$$
where $\rho_0 = \dfrac{P M_0}{RT}$ is the theoretical density expected in the absence of dissociation. For any dimer-monomer dissociation with $\nu = 2$ (such as $\ce{N2O4 <=> 2 NO2}$ or $\ce{PCl5 <=> PCl3 + Cl2}$), this simplifies cleanly to $\alpha = \dfrac{M_0 - M_{\mathrm{app}}}{M_{\mathrm{app}}}$.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-2-ex1',
          number: '6.2.1',
          title: 'Dumas Bulb Vapor Density and Molecular Formula Determination',
          promptTex: String.raw`A volatile chlorinated hydrocarbon contains $24.27\%\;\ce{C}$, $4.07\%\;\ce{H}$, and $71.65\%\;\ce{Cl}$ by mass. In a Dumas experiment using a $256.4\;\mathrm{mL}$ bulb submerged in boiling water at $99.6\;^\circ\mathrm{C}$ under barometric pressure $752.4\;\mathrm{Torr}$, the condensed vapor mass is $0.8215\;\mathrm{g}$. Determine (a) the vapor density, (b) the experimental molar mass, and (c) the exact molecular formula.`,
          stepsNote: String.raw`Compute the empirical formula from mass percentages, then find $M = \dfrac{mRT}{PV}$ using matching units ($P$ in $\mathrm{atm}$, $V$ in $\mathrm{L}$, $T$ in $\mathrm{K}$).`,
          solutionTex: String.raw`**(a) Vapor density:**
With $V = 256.4\;\mathrm{mL} = 0.2564\;\mathrm{L}$:
$$\rho = \dfrac{m}{V} = \dfrac{0.8215\;\mathrm{g}}{0.2564\;\mathrm{L}} = 3.204\;\mathrm{g\cdot L^{-1}}$$

**(b) Experimental molar mass:**
Convert $T$ and $P$ to match $R = 0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$:
$$T = 99.6 + 273.15 = 372.75\;\mathrm{K}, \qquad P = \dfrac{752.4\;\mathrm{Torr}}{760\;\mathrm{Torr\cdot atm^{-1}}} = 0.9900\;\mathrm{atm}$$
$$M = \dfrac{\rho R T}{P} = \dfrac{(3.2040\;\mathrm{g\cdot L^{-1}})(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(372.75\;\mathrm{K})}{0.9900\;\mathrm{atm}} = 98.99\;\mathrm{g\cdot mol^{-1}}$$

**(c) Empirical and molecular formula:**
In $100.00\;\mathrm{g}$ of compound:
$$n_{\ce{C}} = \dfrac{24.27}{12.011} = 2.021\;\mathrm{mol}, \qquad n_{\ce{H}} = \dfrac{4.07}{1.008} = 4.038\;\mathrm{mol}, \qquad n_{\ce{Cl}} = \dfrac{71.65}{35.45} = 2.021\;\mathrm{mol}$$
Dividing by $2.021$ yields the empirical formula $\ce{CH2Cl}$, whose empirical molar mass is $M_{\mathrm{emp}} = 12.011 + 2(1.008) + 35.45 = 49.48\;\mathrm{g\cdot mol^{-1}}$. Taking the ratio:
$$k = \dfrac{M}{M_{\mathrm{emp}}} = \dfrac{98.99}{49.48} = 2.001 \approx 2$$
Therefore, the exact molecular formula is $\ce{C2H4Cl2}$ (exact $M = 98.96\;\mathrm{g\cdot mol^{-1}}$, 1,2-dichloroethane).`
        },
        {
          id: 'chem-6-2-ex2',
          number: '6.2.2',
          title: 'Comparing Buoyant Lift of a Helium Airship and a Hot-Air Balloon',
          promptTex: String.raw`Two envelopes each have an internal volume $V = 2500\;\mathrm{m^3}$ at ambient pressure $P = 1.000\;\mathrm{bar}$ ($1.000 \times 10^{5}\;\mathrm{Pa}$) and ambient air temperature $20.0\;^\circ\mathrm{C}$ ($M_{\mathrm{air}} = 28.97\;\mathrm{g\cdot mol^{-1}}$). Balloon A is filled with helium ($M_{\ce{He}} = 4.0026\;\mathrm{g\cdot mol^{-1}}$) at $20.0\;^\circ\mathrm{C}$; Balloon B is filled with air heated to $100.0\;^\circ\mathrm{C}$. Calculate the gas density and maximum gross lifting mass $m_{\mathrm{lift}}$ (in $\mathrm{kg}$) for each balloon.`,
          stepsNote: String.raw`Use SI units throughout ($P$ in $\mathrm{Pa}$, $M$ in $\mathrm{kg\cdot mol^{-1}}$, $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) so densities emerge directly in $\mathrm{kg\cdot m^{-3}}$.`,
          solutionTex: String.raw`**Step 1: Compute ambient air density at $T_{\mathrm{air}} = 293.15\;\mathrm{K}$.**
$$\rho_{\mathrm{air}} = \dfrac{P M_{\mathrm{air}}}{R T_{\mathrm{air}}} = \dfrac{(1.000 \times 10^{5}\;\mathrm{Pa})(0.02897\;\mathrm{kg\cdot mol^{-1}})}{(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(293.15\;\mathrm{K})} = 1.189\;\mathrm{kg\cdot m^{-3}}$$

**Step 2: Balloon A (Helium at $293.15\;\mathrm{K}$).**
$$\rho_{\ce{He}} = \dfrac{(1.000 \times 10^{5}\;\mathrm{Pa})(0.0040026\;\mathrm{kg\cdot mol^{-1}})}{(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(293.15\;\mathrm{K})} = 0.1642\;\mathrm{kg\cdot m^{-3}}$$
$$m_{\mathrm{lift,A}} = (\rho_{\mathrm{air}} - \rho_{\ce{He}}) V = (1.1886 - 0.1642)\;\mathrm{kg\cdot m^{-3}} \times 2500\;\mathrm{m^3} = 2561\;\mathrm{kg}$$

**Step 3: Balloon B (Hot air at $T_{\mathrm{hot}} = 373.15\;\mathrm{K}$).**
$$\rho_{\mathrm{hot}} = \dfrac{(1.000 \times 10^{5}\;\mathrm{Pa})(0.02897\;\mathrm{kg\cdot mol^{-1}})}{(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(373.15\;\mathrm{K})} = 0.9338\;\mathrm{kg\cdot m^{-3}}$$
$$m_{\mathrm{lift,B}} = (\rho_{\mathrm{air}} - \rho_{\mathrm{hot}}) V = (1.1886 - 0.9338)\;\mathrm{kg\cdot m^{-3}} \times 2500\;\mathrm{m^3} = 637\;\mathrm{kg}$$
At equal volume, helium provides $\dfrac{2561}{637} = 4.02$ times the lifting capacity of $100\;^\circ\mathrm{C}$ hot air because reducing $M$ by a factor of $7.24$ lowers density far more effectively than raising $T$ by a factor of $1.27$.`
        },
        {
          id: 'chem-6-2-ex3',
          number: '6.2.3',
          title: 'Degree of Dissociation of Dinitrogen Tetroxide from Vapor Density',
          promptTex: String.raw`At $45.0\;^\circ\mathrm{C}$ and $1.000\;\mathrm{atm}$, an equilibrium mixture of $\ce{N2O4(g) <=> 2 NO2(g)}$ has an experimentally measured vapor density of $\rho = 2.580\;\mathrm{g\cdot L^{-1}}$. Calculate (a) the apparent molar mass $M_{\mathrm{app}}$ and (b) the degree of dissociation $\alpha$ of $\ce{N2O4}$ under these conditions.`,
          stepsNote: String.raw`Compute $M_{\mathrm{app}} = \dfrac{\rho R T}{P}$ and compare against pure undissociated $M_0(\ce{N2O4}) = 92.011\;\mathrm{g\cdot mol^{-1}}$ using $\nu = 2$.`,
          solutionTex: String.raw`**(a) Apparent molar mass:**
At $T = 45.0 + 273.15 = 318.15\;\mathrm{K}$ and $P = 1.000\;\mathrm{atm}$:
$$M_{\mathrm{app}} = \dfrac{\rho R T}{P} = \dfrac{(2.580\;\mathrm{g\cdot L^{-1}})(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(318.15\;\mathrm{K})}{1.000\;\mathrm{atm}} = 67.35\;\mathrm{g\cdot mol^{-1}}$$
As a physical sanity check, $M_{\mathrm{app}} = 67.35\;\mathrm{g\cdot mol^{-1}}$ lies cleanly between pure $\ce{NO2}$ ($46.0055\;\mathrm{g\cdot mol^{-1}}$) and pure $\ce{N2O4}$ ($92.011\;\mathrm{g\cdot mol^{-1}}$).

**(b) Degree of dissociation $\alpha$:**
For $\ce{N2O4(g) <=> 2 NO2(g)}$, $\nu = 2$, so $M_{\mathrm{app}} = \dfrac{M_0}{1 + \alpha}$:
$$\alpha = \dfrac{M_0 - M_{\mathrm{app}}}{M_{\mathrm{app}}} = \dfrac{92.011 - 67.355}{67.355} = 0.3661$$
Thus $36.61\%$ of the initial $\ce{N2O4}$ molecules have dissociated into $\ce{NO2}$ at $45.0\;^\circ\mathrm{C}$ and $1.000\;\mathrm{atm}$.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-2-p1',
          number: '6.2.1',
          title: 'Gas Density of Carbon Dioxide at IUPAC STP vs. SATP',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the ideal gas density (in $\mathrm{g\cdot L^{-1}}$) of $\ce{CO2(g)}$ ($M = 44.0095\;\mathrm{g\cdot mol^{-1}}$) at (a) IUPAC STP ($273.15\;\mathrm{K}$, $1.000\;\mathrm{bar}$) and (b) SATP ($298.15\;\mathrm{K}$, $1.000\;\mathrm{bar}$).`,
          hintTex: String.raw`Use $\rho = \dfrac{PM}{RT}$ with $R = 0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$, or divide $M$ by the standard molar volume $V_m$.`,
          solutionTex: String.raw`**(a) At IUPAC STP ($273.15\;\mathrm{K}$, $1.000\;\mathrm{bar}$):**
$$\rho_{\mathrm{STP}} = \dfrac{P M}{R T} = \dfrac{(1.000\;\mathrm{bar})(44.0095\;\mathrm{g\cdot mol^{-1}})}{(0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}})(273.15\;\mathrm{K})} = \dfrac{44.0095\;\mathrm{g\cdot mol^{-1}}}{22.7110\;\mathrm{L\cdot mol^{-1}}} = 1.938\;\mathrm{g\cdot L^{-1}}$$

**(b) At SATP ($298.15\;\mathrm{K}$, $1.000\;\mathrm{bar}$):**
$$\rho_{\mathrm{SATP}} = \dfrac{(1.000\;\mathrm{bar})(44.0095\;\mathrm{g\cdot mol^{-1}})}{(0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})} = \dfrac{44.0095\;\mathrm{g\cdot mol^{-1}}}{24.7896\;\mathrm{L\cdot mol^{-1}}} = 1.775\;\mathrm{g\cdot L^{-1}}$$`
        },
        {
          id: 'chem-6-2-p2',
          number: '6.2.2',
          title: 'Mass Depletion and Temperature Shift in a Pressurized Nitrogen Cylinder',
          difficulty: 'Standard',
          promptTex: String.raw`A rigid $40.0\;\mathrm{L}$ steel cylinder contains $\ce{N2(g)}$ ($M = 28.0134\;\mathrm{g\cdot mol^{-1}}$) at $P_1 = 150.0\;\mathrm{bar}$ and $22.0\;^\circ\mathrm{C}$. After $1.850\;\mathrm{kg}$ of $\ce{N2}$ is withdrawn for inert-atmosphere purging, the cylinder is stored in a $5.0\;^\circ\mathrm{C}$ cold room. Treating $\ce{N2}$ as ideal, calculate the final pressure $P_2$ in $\mathrm{bar}$.`,
          hintTex: String.raw`Compute the initial moles $n_1 = \dfrac{P_1 V}{R T_1}$, subtract the withdrawn moles $n_{\mathrm{used}} = \dfrac{m_{\mathrm{used}}}{M}$, and evaluate $P_2 = \dfrac{n_2 R T_2}{V}$.`,
          solutionTex: String.raw`**Step 1: Initial moles of $\ce{N2}$ at $T_1 = 295.15\;\mathrm{K}$.**
$$n_1 = \dfrac{P_1 V}{R T_1} = \dfrac{(150.0\;\mathrm{bar})(40.0\;\mathrm{L})}{(0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}})(295.15\;\mathrm{K})} = 244.50\;\mathrm{mol}$$

**Step 2: Remaining moles after withdrawing $1850\;\mathrm{g}$ of $\ce{N2}$.**
$$n_{\mathrm{used}} = \dfrac{1850\;\mathrm{g}}{28.0134\;\mathrm{g\cdot mol^{-1}}} = 66.04\;\mathrm{mol}$$
$$n_2 = n_1 - n_{\mathrm{used}} = 244.50 - 66.04 = 178.46\;\mathrm{mol}$$

**Step 3: Final pressure at $T_2 = 5.0 + 273.15 = 278.15\;\mathrm{K}$.**
$$P_2 = \dfrac{n_2 R T_2}{V} = \dfrac{(178.46\;\mathrm{mol})(0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}})(278.15\;\mathrm{K})}{40.0\;\mathrm{L}} = 103.2\;\mathrm{bar}$$`
        },
        {
          id: 'chem-6-2-p3',
          number: '6.2.3',
          title: 'Thermal Dissociation of Phosphorus Pentachloride Vapor',
          difficulty: 'Standard',
          promptTex: String.raw`Phosphorus pentachloride vapor ($M_0 = 208.239\;\mathrm{g\cdot mol^{-1}}$) dissociates reversibly according to $\ce{PCl5(g) <=> PCl3(g) + Cl2(g)}$. At $250.0\;^\circ\mathrm{C}$ and $1.000\;\mathrm{atm}$, the equilibrium gas density is $2.695\;\mathrm{g\cdot L^{-1}}$. Calculate the apparent molar mass $M_{\mathrm{app}}$ and the percentage of $\ce{PCl5}$ dissociated.`,
          hintTex: String.raw`Here $1\;\mathrm{mol}$ of $\ce{PCl5}$ yields $\nu = 2\;\mathrm{mol}$ of products, so $\alpha = \dfrac{M_0 - M_{\mathrm{app}}}{M_{\mathrm{app}}}$.`,
          solutionTex: String.raw`**Step 1: Compute $M_{\mathrm{app}}$ at $T = 250.0 + 273.15 = 523.15\;\mathrm{K}$.**
$$M_{\mathrm{app}} = \dfrac{\rho R T}{P} = \dfrac{(2.695\;\mathrm{g\cdot L^{-1}})(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(523.15\;\mathrm{K})}{1.000\;\mathrm{atm}} = 115.69\;\mathrm{g\cdot mol^{-1}}$$

**Step 2: Solve for $\alpha$ ($\nu = 2$).**
$$\alpha = \dfrac{M_0 - M_{\mathrm{app}}}{M_{\mathrm{app}}} = \dfrac{208.239 - 115.692}{115.692} = 0.7999 \approx 0.800$$
Thus $80.0\%$ of the $\ce{PCl5}$ is dissociated at $250.0\;^\circ\mathrm{C}$ and $1.000\;\mathrm{atm}$.`
        },
        {
          id: 'chem-6-2-p4',
          number: '6.2.4',
          title: 'Derivation of the Isothermal Barometric Formula',
          difficulty: 'Derivation',
          promptTex: String.raw`(a) Starting from the differential hydrostatic balance $dP = -\rho g\,dz$ for a thin atmospheric slab of thickness $dz$ and the ideal gas density $\rho = \dfrac{P M_{\mathrm{air}}}{RT}$, derive the **isothermal barometric formula** $P(z) = P_0 \exp\!\left(-\dfrac{M_{\mathrm{air}} g z}{RT}\right)$ assuming constant $T$, $g$, and $M_{\mathrm{air}}$. (b) Taking $P_0 = 101.325\;\mathrm{kPa}$, $M_{\mathrm{air}} = 0.02897\;\mathrm{kg\cdot mol^{-1}}$, and an average column temperature $T = 260.0\;\mathrm{K}$, compute the atmospheric scale height $H = \dfrac{RT}{M_{\mathrm{air}} g}$ and the pressure at altitude $z = 5500\;\mathrm{m}$.`,
          hintTex: String.raw`Substitute $\rho = \dfrac{P M_{\mathrm{air}}}{RT}$ into $dP = -\rho g\,dz$, separate variables to $\dfrac{dP}{P} = -\dfrac{M_{\mathrm{air}} g}{RT}\,dz$, and integrate from $(0, P_0)$ to $(z, P)$.`,
          solutionTex: String.raw`**(a) Derivation:**
For an upward displacement $dz$, pressure decreases by the weight per unit area of the gas slab:
$$dP = -\rho g\,dz$$
Substituting the ideal gas density $\rho = \dfrac{P M_{\mathrm{air}}}{RT}$:
$$dP = -\dfrac{P M_{\mathrm{air}} g}{RT}\,dz \quad \Longrightarrow \quad \dfrac{dP}{P} = -\dfrac{M_{\mathrm{air}} g}{RT}\,dz$$
Integrating from sea level ($z = 0$, $P = P_0$) to altitude $z$ at constant $T, g, M_{\mathrm{air}}$:
$$\int_{P_0}^{P(z)} \dfrac{dP'}{P'} = -\dfrac{M_{\mathrm{air}} g}{RT}\int_{0}^{z} dz' \quad \Longrightarrow \quad \ln\!\left(\dfrac{P(z)}{P_0}\right) = -\dfrac{M_{\mathrm{air}} g z}{RT}$$
Exponentiating both sides yields the barometric formula:
$$P(z) = P_0 \exp\!\left(-\dfrac{M_{\mathrm{air}} g z}{RT}\right) = P_0 \exp\!\left(-\dfrac{z}{H}\right), \qquad H \equiv \dfrac{RT}{M_{\mathrm{air}} g}$$

**(b) Scale height and pressure at $z = 5500\;\mathrm{m}$:**
$$H = \dfrac{(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(260.0\;\mathrm{K})}{(0.02897\;\mathrm{kg\cdot mol^{-1}})(9.80665\;\mathrm{m\cdot s^{-2}})} = 7609\;\mathrm{m} \approx 7.61\;\mathrm{km}$$
$$P(5500\;\mathrm{m}) = (101.325\;\mathrm{kPa})\exp\!\left(-\dfrac{5500\;\mathrm{m}}{7609.2\;\mathrm{m}}\right) = (101.325\;\mathrm{kPa})(0.4854) = 49.18\;\mathrm{kPa}$$
At $5.5\;\mathrm{km}$ elevation, atmospheric pressure has fallen to slightly less than half of its sea-level value.`
        }
      ],
      formulaSheet: [
        {
          name: 'Ideal Gas Equation of State',
          formulaTex: String.raw`P V = n R T, \qquad P V_m = R T`,
          conditionNote: String.raw`Exact in the limit $P \to 0$; match units of $R$ to $(P, V)$.`
        },
        {
          name: 'Universal Gas Constant',
          formulaTex: String.raw`R = N_A k_B = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} = 0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}} = 0.0831446\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}`,
          conditionNote: String.raw`Exact SI value from defined $N_A$ and $k_B$.`
        },
        {
          name: 'Ideal Gas Density',
          formulaTex: String.raw`\rho = \dfrac{m}{V} = \dfrac{P M}{R T}`,
          conditionNote: String.raw`Yields $\mathrm{g\cdot L^{-1}}$ if $M$ is in $\mathrm{g\cdot mol^{-1}}$ and $V$ in $\mathrm{L}$, or $\mathrm{kg\cdot m^{-3}}$ in pure SI.`
        },
        {
          name: 'Dumas Vapor Molar Mass',
          formulaTex: String.raw`M = \dfrac{m R T}{P V} = \dfrac{\rho R T}{P}`,
          conditionNote: String.raw`Requires complete vaporization and negligible non-ideal association.`
        },
        {
          name: 'Net Buoyant Lift Mass',
          formulaTex: String.raw`m_{\mathrm{lift}} = \left(\rho_{\mathrm{air}} - \rho_{\mathrm{gas}}\right) V`,
          conditionNote: String.raw`Gross lift includes envelope fabric, rigging, and payload.`
        },
        {
          name: 'Degree of Thermal Dissociation from Vapor Density',
          formulaTex: String.raw`M_{\mathrm{app}} = \dfrac{M_0}{1 + (\nu - 1)\alpha}, \qquad \alpha = \dfrac{M_0 - M_{\mathrm{app}}}{(\nu - 1)\,M_{\mathrm{app}}}`,
          conditionNote: String.raw`For $\ce{A(g) <=> \nu\;\text{gas product moles}}$; $\nu = 2$ for $\ce{N2O4 <=> 2 NO2}$ and $\ce{PCl5 <=> PCl3 + Cl2}$.`
        }
      ],
      commonMistakes: [
        String.raw`Using $R = 0.08206\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$ when pressure is given in $\mathrm{bar}$ or $\mathrm{kPa}$: always match $R$ to the exact pressure and volume units ($0.083145$ for $\mathrm{L\cdot bar}$, $8.3145$ for $\mathrm{L\cdot kPa}$ or $\mathrm{Pa\cdot m^3}$).`,
        String.raw`Assuming $22.414\;\mathrm{L\cdot mol^{-1}}$ applies at room temperature ($25\;^\circ\mathrm{C}$) or at IUPAC STP ($1\;\mathrm{bar}$): at $298.15\;\mathrm{K}$ and $1\;\mathrm{bar}$, $V_m = 24.790\;\mathrm{L\cdot mol^{-1}}$ (over $10\%$ larger).`,
        String.raw`Forgetting to convert molar mass $M$ from $\mathrm{g\cdot mol^{-1}}$ to $\mathrm{kg\cdot mol^{-1}}$ when computing density in SI units ($\mathrm{kg\cdot m^{-3}}$) with $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ and $P$ in $\mathrm{Pa}$.`,
        String.raw`Treating a dissociating vapor ($\ce{N2O4}$ or $\ce{PCl5}$) as having constant molar mass $M_0$ when temperature changes: as $T$ rises, $\alpha$ increases and $M_{\mathrm{app}}$ falls, causing density to drop faster than $\dfrac{1}{T}$.`
      ]
    },
    {
      id: 'chem-6-3',
      chapterNumber: 6,
      sectionCode: '6.3',
      title: 'Gases in Chemical Reactions and Gas-Phase Stoichiometry',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-6-2', 'chem-4-2'],
      learningObjectives: [
        String.raw`Couple the ideal gas equation $n = \dfrac{PV}{RT}$ directly to balanced chemical equations for gas-evolving and gas-consuming reactions, including percent yield and purity.`,
        String.raw`Apply Gay-Lussac's law of combining volumes ($\dfrac{V_A}{V_B} = \dfrac{\nu_A}{\nu_B}$) to gas reactions conducted at identical temperature and pressure.`,
        String.raw`Determine limiting reagents, final partial pressures, and total pressure changes $\Delta P = \Delta n_{\mathrm{gas}} \dfrac{RT}{V}$ inside rigid constant-volume reactors.`,
        String.raw`Deduce unknown molecular formulas of combustible gases from eudiometric volume contractions and selective chemical absorption (such as $\ce{KOH(aq)}$ absorbing $\ce{CO2}$).`
      ],
      overviewTex: String.raw`In chemical synthesis, propulsion, combustion, and analytical chemistry, gaseous reactants and products are rarely weighed directly on a balance; instead, they are quantified by pressure, volume, and temperature. Because $PV = nRT$ converts $(P, V, T)$ bidirectionally into chemical moles $n$, gas-phase stoichiometry integrates seamlessly with mass and molarity stoichiometry, while unlocking powerful shortcuts at constant $(T, P)$ or constant $(V, T)$.`,
      lectureBlocks: [
        {
          id: 'chem-6-3-b1',
          heading: '1. Coupling Ideal Gas State Variables to Reaction Stoichiometry',
          bodyTex: String.raw`In any chemical reaction involving gaseous species, the **mole** remains the universal stoichiometric bridge. Three distinct quantitative entry/exit pathways meet at the balanced stoichiometric ratio $\dfrac{\nu_B}{\nu_A}$:
- **Solid or pure liquid species:** $n = \dfrac{m}{M}$
- **Dissolved aqueous species:** $n = c V_{\mathrm{soln}}$
- **Gaseous species:** $n = \dfrac{P V}{R T}$ (and inversely $V = \dfrac{n R T}{P}$ or $P = \dfrac{n R T}{V}$)

For a solid reactant $\ce{A(s)}$ generating a gas $\ce{B(g)}$ with actual fractional yield $Y \in (0, 1]$:
$$n_{\ce{B},\mathrm{actual}} = Y \left(\dfrac{\nu_{\ce{B}}}{\nu_{\ce{A}}}\right) \dfrac{m_{\ce{A}}}{M_{\ce{A}}}, \qquad V_{\ce{B}} = \dfrac{n_{\ce{B},\mathrm{actual}} R T}{P}$$
Conversely, when a required target gas volume $V_{\ce{B}}$ must be generated despite an imperfect yield $Y < 1$, the required reactant mass increases by $\dfrac{1}{Y}$:
$$m_{\ce{A},\mathrm{required}} = \dfrac{1}{Y}\left(\dfrac{\nu_{\ce{A}}}{\nu_{\ce{B}}}\right)\left(\dfrac{P V_{\ce{B}}}{R T}\right) M_{\ce{A}}$$
Always remember that condensed-phase solids and liquids occupy negligible volume compared to gases (typically $V_m(\text{solid/liquid}) \sim 0.02\text{-}0.1\;\mathrm{L\cdot mol^{-1}}$ versus $V_m(\text{gas}) \sim 24.8\;\mathrm{L\cdot mol^{-1}}$ at SATP, a $500$-fold contrast), so only gaseous species contribute directly to reactor pressure.`
        },
        {
          id: 'chem-6-3-b2',
          heading: '2. Gay-Lussac’s Law of Combining Volumes',
          bodyTex: String.raw`When gaseous reactants and products are measured at the **same temperature $T$ and same pressure $P$**, the factor $\dfrac{RT}{P}$ is identical for every gas in the reaction. Consequently, molar volumes cancel completely:
$$\dfrac{V_{\ce{B}}}{V_{\ce{A}}} = \dfrac{\dfrac{n_{\ce{B}} R T}{P}}{\dfrac{n_{\ce{A}} R T}{P}} = \dfrac{n_{\ce{B}}}{n_{\ce{A}}} = \dfrac{\nu_{\ce{B}}}{\nu_{\ce{A}}} \qquad (\text{constant } T, P)$$
This is **Gay-Lussac's law of combining volumes**: at fixed $T$ and $P$, gas volumes react and form in the exact small whole-number ratios of their stoichiometric coefficients. For example, in Haber-Bosch ammonia synthesis at constant $(T, P)$:
$$\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$$
$1\;\mathrm{L}$ of $\ce{N2}$ consumes $3\;\mathrm{L}$ of $\ce{H2}$ to form $2\;\mathrm{L}$ of $\ce{NH3}$, producing a net volume contraction of $\Delta V = (2 - 4)\;\mathrm{L} = -2\;\mathrm{L}$ per liter of $\ce{N2}$ reacted. In general, for any constant-$(T, P)$ reaction with net stoichiometric change in gas moles $\Delta \nu_{\mathrm{gas}} = \sum_{\mathrm{prod,g}} \nu_i - \sum_{\mathrm{react,g}} \nu_j$:
$$\Delta V = \Delta n_{\mathrm{gas}} \left(\dfrac{R T}{P}\right)$$
If the two gases are measured at **different** $(T, P)$ conditions, Gay-Lussac's shortcut does not apply directly; one must convert through moles via $n = \dfrac{PV}{RT}$ or scale the constant-$(T, P)$ volume with the combined gas law $\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$.`
        },
        {
          id: 'chem-6-3-b3',
          heading: '3. Rigid Constant-Volume Reactors and Eudiometric Gas Analysis',
          bodyTex: String.raw`Inside a sealed, rigid vessel of fixed volume $V$ held at constant temperature $T$, every gas shares the same factor $\dfrac{RT}{V}$, so the partial pressure of each gas is strictly proportional to its molar amount:
$$P_i = n_i \left(\dfrac{R T}{V}\right) \quad \Longrightarrow \quad \dfrac{\Delta P_{\ce{B}}}{\Delta P_{\ce{A}}} = \dfrac{\Delta n_{\ce{B}}}{\Delta n_{\ce{A}}} = \dfrac{\nu_{\ce{B}}}{\nu_{\ce{A}}} \qquad (\text{constant } V, T)$$
As a result, an **ICF (Initial-Change-Final) reaction table** inside an isothermal rigid vessel can be written directly in units of pressure. The total pressure change tracks the net change in gas moles:
$$\Delta P_{\mathrm{tot}} = P_{\mathrm{final}} - P_{\mathrm{init}} = \Delta n_{\mathrm{gas}}\left(\dfrac{R T}{V}\right)$$
If the temperature also changes from $T_1$ to $T_2$ (as in combustion or exothermic decomposition), convert initial pressures to moles $n_i = \dfrac{P_{i,1} V}{R T_1}$, complete the molar stoichiometry, and evaluate final pressures at $T_2$ via $P_{i,2} = \dfrac{n_{i,f} R T_2}{V}$.

**Eudiometric combustion analysis** exploits Gay-Lussac's law together with selective chemical scrubbers to identify unknown gaseous hydrocarbons $\ce{C_xH_y(g)}$:
$$\ce{C_xH_y(g) + \left(x + \dfrac{y}{4}\right) O2(g) -> x CO2(g) + \dfrac{y}{2} H2O(l)}$$
When a measured volume $V_0$ of $\ce{C_xH_y(g)}$ is sparked with an excess volume $V_{\ce{O2},\mathrm{init}}$ of oxygen and cooled to room temperature (condensing $\ce{H2O}$ to negligible liquid volume), the residual gas consists strictly of $\ce{CO2}$ plus unreacted $\ce{O2}$. Passing this mixture through concentrated $\ce{KOH(aq)}$ selectively absorbs all $\ce{CO2}$ ($\ce{CO2(g) + 2 KOH(aq) -> K2CO3(aq) + H2O(l)}$), leaving only excess $\ce{O2}$ ($V_{\ce{O2},\mathrm{rem}}$). From two measured volume drops at constant $(T, P)$:
$$V_{\ce{CO2}} = V_{\mathrm{cooled}} - V_{\ce{O2},\mathrm{rem}} = x V_0 \quad \Longrightarrow \quad x = \dfrac{V_{\ce{CO2}}}{V_0}$$
$$V_{\ce{O2},\mathrm{used}} = V_{\ce{O2},\mathrm{init}} - V_{\ce{O2},\mathrm{rem}} = \left(x + \dfrac{y}{4}\right) V_0 \quad \Longrightarrow \quad y = 4\left(\dfrac{V_{\ce{O2},\mathrm{used}}}{V_0} - x\right)$$
Notice also that the post-combustion contraction before $\ce{KOH}$ treatment obeys $\Delta V_{\mathrm{contraction}} = \left(1 + \dfrac{y}{4}\right) V_0$, providing an independent cross-check on $y$.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-3-ex1',
          number: '6.3.1',
          title: 'Automotive Airbag Inflation from Sodium Azide',
          promptTex: String.raw`An automotive airbag inflates via the rapid thermal decomposition of solid sodium azide ($M = 65.010\;\mathrm{g\cdot mol^{-1}}$):
$$\ce{2 NaN3(s) -> 2 Na(s) + 3 N2(g)}$$
To inflate a $68.0\;\mathrm{L}$ driver-side bag to $1.15\;\mathrm{atm}$ at $25.0\;^\circ\mathrm{C}$ assuming the gas-generator cartridge operates at $92.0\%$ effective yield, what mass of $\ce{NaN3}$ (in $\mathrm{g}$) must be loaded?`,
          stepsNote: String.raw`Compute required moles of $\ce{N2}$ via $n = \dfrac{PV}{RT}$, map through the $2:3$ molar ratio, and divide by the fractional yield $0.920$.`,
          solutionTex: String.raw`**Step 1: Required moles of $\ce{N2(g)}$ at $T = 298.15\;\mathrm{K}$.**
$$n_{\ce{N2}} = \dfrac{P V}{R T} = \dfrac{(1.15\;\mathrm{atm})(68.0\;\mathrm{L})}{(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})} = 3.196\;\mathrm{mol}$$

**Step 2: Theoretical moles of $\ce{NaN3}$ needed (at $100\%$ yield).**
$$n_{\ce{NaN3},\mathrm{theo}} = 3.1964\;\mathrm{mol}\;\ce{N2} \times \dfrac{2\;\mathrm{mol}\;\ce{NaN3}}{3\;\mathrm{mol}\;\ce{N2}} = 2.131\;\mathrm{mol}$$

**Step 3: Actual mass of $\ce{NaN3}$ accounting for $92.0\%$ yield.**
$$n_{\ce{NaN3},\mathrm{act}} = \dfrac{2.1309\;\mathrm{mol}}{0.920} = 2.316\;\mathrm{mol}$$
$$m_{\ce{NaN3}} = (2.3162\;\mathrm{mol})(65.010\;\mathrm{g\cdot mol^{-1}}) = 151\;\mathrm{g}$$`
        },
        {
          id: 'chem-6-3-ex2',
          number: '6.3.2',
          title: 'Limiting-Reagent Oxidation of Nitric Oxide in a Rigid Vessel',
          promptTex: String.raw`A rigid $5.00\;\mathrm{L}$ flask held at $300.0\;\mathrm{K}$ is charged with $\ce{NO(g)}$ at partial pressure $0.800\;\mathrm{atm}$ and $\ce{O2(g)}$ at partial pressure $0.500\;\mathrm{atm}$. The gases react quantitatively to form nitrogen dioxide:
$$\ce{2 NO(g) + O2(g) -> 2 NO2(g)}$$
Assuming temperature returns to $300.0\;\mathrm{K}$ and ignoring subsequent dimerization of $\ce{NO2}$, calculate the initial moles of each reactant, the final partial pressure of every gas present, and the final total pressure.`,
          stepsNote: String.raw`Because $V$ and $T$ are constant, partial pressures act directly as stoichiometric equivalents in an ICF table.`,
          solutionTex: String.raw`**Step 1: Initial reactant moles (verification).**
$$n_{\ce{NO},0} = \dfrac{(0.800\;\mathrm{atm})(5.00\;\mathrm{L})}{(0.0820574)(300.0)} = 0.1625\;\mathrm{mol}, \qquad n_{\ce{O2},0} = \dfrac{(0.500\;\mathrm{atm})(5.00\;\mathrm{L})}{(0.0820574)(300.0)} = 0.1016\;\mathrm{mol}$$

**Step 2: Identify the limiting reagent using pressure equivalents at constant $(V, T)$.**
Complete consumption of $0.800\;\mathrm{atm}$ of $\ce{NO}$ requires $\dfrac{1}{2}(0.800\;\mathrm{atm}) = 0.400\;\mathrm{atm}$ of $\ce{O2}$. Since $0.500\;\mathrm{atm}$ of $\ce{O2}$ is available, $\ce{NO}$ is the **limiting reagent** and $\ce{O2}$ is in excess.

**Step 3: Pressure ICF table (at $300.0\;\mathrm{K}$, $5.00\;\mathrm{L}$):**
$$\begin{array}{lccc}
\hline
\textbf{State (atm)} & \ce{2 NO(g)} & \ce{O2(g)} & \ce{2 NO2(g)} \\
\hline
\text{Initial} & 0.800 & 0.500 & 0 \\
\text{Change} & -0.800 & -0.400 & +0.800 \\
\text{Final} & 0 & 0.100 & 0.800 \\
\hline
\end{array}$$

**Step 4: Final partial pressures and total pressure.**
$$P_{\ce{NO},f} = 0\;\mathrm{atm}, \qquad P_{\ce{O2},f} = 0.100\;\mathrm{atm}, \qquad P_{\ce{NO2},f} = 0.800\;\mathrm{atm}$$
$$P_{\mathrm{tot},f} = 0.100 + 0.800 = 0.900\;\mathrm{atm}$$
Notice that total pressure drops from $P_{\mathrm{tot},0} = 1.300\;\mathrm{atm}$ to $0.900\;\mathrm{atm}$ ($\Delta P = -0.400\;\mathrm{atm}$), reflecting the net loss of $1\;\mathrm{mol}$ of gas per $2\;\mathrm{mol}$ of $\ce{NO}$ reacted ($\Delta\nu_{\mathrm{gas}} = 2 - 3 = -1$).`
        },
        {
          id: 'chem-6-3-ex3',
          number: '6.3.3',
          title: 'Eudiometric Combustion and Selective Absorption of an Unknown Hydrocarbon',
          promptTex: String.raw`A $20.0\;\mathrm{mL}$ sample of an unknown gaseous hydrocarbon $\ce{C_xH_y(g)}$ is mixed with $150.0\;\mathrm{mL}$ of pure $\ce{O2(g)}$ (excess) in a eudiometer at constant $25\;^\circ\mathrm{C}$ and $1.00\;\mathrm{atm}$. After electric sparking and cooling back to $25\;^\circ\mathrm{C}$ (so all product water condenses to liquid), the gas volume is $110.0\;\mathrm{mL}$. Bubbling this gas through concentrated $\ce{KOH(aq)}$ reduces the final volume to $50.0\;\mathrm{mL}$. Determine the molecular formula $\ce{C_xH_y}$.`,
          stepsNote: String.raw`Use Gay-Lussac's combining volumes directly: $\ce{KOH}$ removes $\ce{CO2}$, leaving unreacted $\ce{O2}$.`,
          solutionTex: String.raw`**Step 1: Determine $V_{\ce{CO2}}$ and carbon subscript $x$.**
Concentrated $\ce{KOH(aq)}$ absorbs all $\ce{CO2(g)}$ while leaving excess $\ce{O2(g)}$ untouched ($V_{\ce{O2},\mathrm{rem}} = 50.0\;\mathrm{mL}$):
$$V_{\ce{CO2}} = V_{\mathrm{cooled}} - V_{\ce{O2},\mathrm{rem}} = 110.0\;\mathrm{mL} - 50.0\;\mathrm{mL} = 60.0\;\mathrm{mL}$$
By Gay-Lussac's law at constant $(T, P)$:
$$x = \dfrac{V_{\ce{CO2}}}{V_{\ce{C_xH_y}}} = \dfrac{60.0\;\mathrm{mL}}{20.0\;\mathrm{mL}} = 3$$

**Step 2: Determine $V_{\ce{O2},\mathrm{used}}$ and hydrogen subscript $y$.**
$$V_{\ce{O2},\mathrm{used}} = V_{\ce{O2},\mathrm{init}} - V_{\ce{O2},\mathrm{rem}} = 150.0\;\mathrm{mL} - 50.0\;\mathrm{mL} = 100.0\;\mathrm{mL}$$
From the balanced combustion equation $\ce{C_xH_y(g) + \left(x + \dfrac{y}{4}\right) O2(g) -> x CO2(g) + \dfrac{y}{2} H2O(l)}$:
$$x + \dfrac{y}{4} = \dfrac{V_{\ce{O2},\mathrm{used}}}{V_{\ce{C_xH_y}}} = \dfrac{100.0\;\mathrm{mL}}{20.0\;\mathrm{mL}} = 5 \quad \Longrightarrow \quad \dfrac{y}{4} = 5 - 3 = 2 \quad \Longrightarrow \quad y = 8$$

**Step 3: Independent volume-contraction sanity check.**
Initial total gas volume was $20.0 + 150.0 = 170.0\;\mathrm{mL}$; cooled volume was $110.0\;\mathrm{mL}$, giving a contraction of $60.0\;\mathrm{mL}$. Theoretical contraction is $\left(1 + \dfrac{y}{4}\right) V_0 = (1 + 2)(20.0\;\mathrm{mL}) = 60.0\;\mathrm{mL}$, confirming an exact match. The hydrocarbon is **propane**, $\ce{C3H8}$.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-3-p1',
          number: '6.3.1',
          title: 'Propane Combustion at Constant and Shifted State Conditions',
          difficulty: 'Foundational',
          promptTex: String.raw`Consider the complete combustion of propane:
$$\ce{C3H8(g) + 5 O2(g) -> 3 CO2(g) + 4 H2O(l)}$$
A burner consumes $12.5\;\mathrm{L}$ of $\ce{C3H8(g)}$ measured at $298.15\;\mathrm{K}$ and $1.00\;\mathrm{bar}$. Calculate the minimum volume of $\ce{O2(g)}$ required if the oxygen is supplied (a) at the same conditions ($298.15\;\mathrm{K}$, $1.00\;\mathrm{bar}$) and (b) from a pressurized manifold at $350.0\;\mathrm{K}$ and $2.50\;\mathrm{bar}$.`,
          hintTex: String.raw`Apply Gay-Lussac's law directly for (a), then scale the result using $\dfrac{P_1 V_1}{T_1} = \dfrac{P_2 V_2}{T_2}$ for (b).`,
          solutionTex: String.raw`**(a) Same $(T, P)$ conditions:**
By Gay-Lussac's law of combining volumes:
$$V_{\ce{O2}}^{(a)} = 12.5\;\mathrm{L}\;\ce{C3H8} \times \dfrac{5\;\mathrm{L}\;\ce{O2}}{1\;\mathrm{L}\;\ce{C3H8}} = 62.5\;\mathrm{L}$$

**(b) Oxygen supplied at $350.0\;\mathrm{K}$ and $2.50\;\mathrm{bar}$:**
Scaling the same molar quantity of $\ce{O2}$ via the combined gas law:
$$V_{\ce{O2}}^{(b)} = V_{\ce{O2}}^{(a)}\left(\dfrac{P_1}{P_2}\right)\left(\dfrac{T_2}{T_1}\right) = (62.5\;\mathrm{L})\left(\dfrac{1.00\;\mathrm{bar}}{2.50\;\mathrm{bar}}\right)\left(\dfrac{350.0\;\mathrm{K}}{298.15\;\mathrm{K}}\right) = 29.3\;\mathrm{L}$$`
        },
        {
          id: 'chem-6-3-p2',
          number: '6.3.2',
          title: 'Purity of Potassium Chlorate by Thermal Gas Evolution',
          difficulty: 'Standard',
          promptTex: String.raw`A $2.500\;\mathrm{g}$ solid mixture of $\ce{KClO3}$ ($M = 122.55\;\mathrm{g\cdot mol^{-1}}$) and thermally inert $\ce{KCl}$ is heated strongly with a trace of $\ce{MnO2}$ catalyst inside a sealed, evacuated $1.250\;\mathrm{L}$ rigid vessel until decomposition is complete:
$$\ce{2 KClO3(s) -> 2 KCl(s) + 3 O2(g)}$$
After cooling to $25.0\;^\circ\mathrm{C}$, the oxygen pressure inside the vessel is $0.4820\;\mathrm{atm}$. Calculate the mass percentage of $\ce{KClO3}$ in the original solid sample.`,
          hintTex: String.raw`Find $n_{\ce{O2}} = \dfrac{PV}{RT}$, convert to $n_{\ce{KClO3}} = \dfrac{2}{3}n_{\ce{O2}}$, compute $m_{\ce{KClO3}}$, and divide by $2.500\;\mathrm{g}$.`,
          solutionTex: String.raw`**Step 1: Moles of $\ce{O2(g)}$ evolved at $T = 298.15\;\mathrm{K}$.**
$$n_{\ce{O2}} = \dfrac{P V}{R T} = \dfrac{(0.4820\;\mathrm{atm})(1.250\;\mathrm{L})}{(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})} = 0.02463\;\mathrm{mol}$$

**Step 2: Moles and mass of $\ce{KClO3}$.**
$$n_{\ce{KClO3}} = (0.024627\;\mathrm{mol}\;\ce{O2})\left(\dfrac{2\;\mathrm{mol}\;\ce{KClO3}}{3\;\mathrm{mol}\;\ce{O2}}\right) = 0.01642\;\mathrm{mol}$$
$$m_{\ce{KClO3}} = (0.016418\;\mathrm{mol})(122.55\;\mathrm{g\cdot mol^{-1}}) = 2.012\;\mathrm{g}$$

**Step 3: Mass percentage of $\ce{KClO3}$.**
$$\%\,\ce{KClO3} = \dfrac{2.012\;\mathrm{g}}{2.500\;\mathrm{g}} \times 100\% = 80.48\%$$`
        },
        {
          id: 'chem-6-3-p3',
          number: '6.3.3',
          title: 'General Pressure-Ratio Law for an Isothermal Rigid Gas Reactor',
          difficulty: 'Derivation',
          promptTex: String.raw`Consider an arbitrary gas-phase reaction starting with stoichiometric proportions of reactants ($n_0$ total initial gas moles at initial pressure $P_0$) in an isothermal rigid vessel of volume $V$:
$$\ce{\nu_A A(g) + \nu_B B(g) -> \nu_C C(g) + \nu_D D(g)}$$
Let $\nu_R = \nu_A + \nu_B$, $\nu_P = \nu_C + \nu_D$, and $\Delta\nu = \nu_P - \nu_R$. (a) Derive an exact expression for the fractional conversion $\alpha \in [0, 1]$ of the reactants purely in terms of the total pressure ratio $\dfrac{P}{P_0}$, $\nu_R$, and $\Delta\nu$. (b) Specialize your formula to ammonia synthesis ($\ce{N2 + 3 H2 -> 2 NH3}$) and determine $\alpha$ when total pressure drops by $20.0\%$.`,
          hintTex: String.raw`Write the total moles at conversion $\alpha$ as $n(\alpha) = n_0\left(1 + \dfrac{\Delta\nu}{\nu_R}\alpha\right)$ and equate $\dfrac{P}{P_0} = \dfrac{n(\alpha)}{n_0}$.`,
          solutionTex: String.raw`**(a) General derivation:**
Since reactants are loaded in exact stoichiometric proportion, the initial molar amounts are $n_{A,0} = \dfrac{\nu_A}{\nu_R} n_0$ and $n_{B,0} = \dfrac{\nu_B}{\nu_R} n_0$. When a fraction $\alpha$ of each reactant has reacted, the molar extent of reaction is $\xi = \dfrac{\alpha n_0}{\nu_R}$, giving:
$$n_A = (1 - \alpha)\dfrac{\nu_A}{\nu_R} n_0, \qquad n_B = (1 - \alpha)\dfrac{\nu_B}{\nu_R} n_0, \qquad n_C = \alpha\dfrac{\nu_C}{\nu_R} n_0, \qquad n_D = \alpha\dfrac{\nu_D}{\nu_R} n_0$$
Summing all gaseous moles:
$$n(\alpha) = (1 - \alpha) n_0 + \alpha \dfrac{\nu_P}{\nu_R} n_0 = n_0\left(1 + \dfrac{\nu_P - \nu_R}{\nu_R}\,\alpha\right) = n_0\left(1 + \dfrac{\Delta\nu}{\nu_R}\,\alpha\right)$$
Because $V$ and $T$ are constant, $\dfrac{P}{P_0} = \dfrac{n(\alpha)}{n_0}$:
$$\dfrac{P}{P_0} = 1 + \dfrac{\Delta\nu}{\nu_R}\,\alpha \quad \Longrightarrow \quad \alpha = \dfrac{\nu_R}{\Delta\nu}\left(\dfrac{P}{P_0} - 1\right)$$
Note that manometric tracking works only when $\Delta\nu \neq 0$.

**(b) Application to $\ce{N2(g) + 3 H2(g) -> 2 NH3(g)}$:**
Here $\nu_R = 1 + 3 = 4$, $\nu_P = 2$, so $\Delta\nu = 2 - 4 = -2$. A $20.0\%$ pressure drop means $\dfrac{P}{P_0} = 0.800$:
$$\alpha = \dfrac{4}{-2}(0.800 - 1) = (-2)(-0.200) = 0.400$$
Thus $40.0\%$ of the stoichiometric $\ce{N2}/\ce{H2}$ charge has converted into $\ce{NH3}$.`
        }
      ],
      formulaSheet: [
        {
          name: 'Gas-to-Mole Stoichiometry Bridge',
          formulaTex: String.raw`n = \dfrac{P V}{R T}, \qquad V = \dfrac{n R T}{P}`,
          conditionNote: String.raw`Connects measured gas state $(P, V, T)$ to stoichiometric ratios $\dfrac{\nu_B}{\nu_A}$.`
        },
        {
          name: 'Gay-Lussac’s Law of Combining Volumes',
          formulaTex: String.raw`\dfrac{V_{\ce{B}}}{V_{\ce{A}}} = \dfrac{\nu_{\ce{B}}}{\nu_{\ce{A}}}`,
          conditionNote: String.raw`Valid strictly when both gases are measured at identical $T$ and $P$.`
        },
        {
          name: 'Constant-Volume Reactor Pressure Change',
          formulaTex: String.raw`\Delta P_{\mathrm{tot}} = \Delta n_{\mathrm{gas}}\left(\dfrac{R T}{V}\right)`,
          conditionNote: String.raw`Valid for an isothermal rigid vessel; $\Delta n_{\mathrm{gas}}$ counts gaseous species only.`
        },
        {
          name: 'Eudiometric Hydrocarbon Relations',
          formulaTex: String.raw`x = \dfrac{V_{\ce{CO2}}}{V_{\ce{C_xH_y}}}, \qquad x + \dfrac{y}{4} = \dfrac{V_{\ce{O2},\mathrm{used}}}{V_{\ce{C_xH_y}}}`,
          conditionNote: String.raw`Measured at constant $(T, P)$ after cooling to condense $\ce{H2O(l)}$ and scrubbing $\ce{CO2}$ with $\ce{KOH(aq)}$.`
        },
        {
          name: 'Manometric Conversion Formula',
          formulaTex: String.raw`\alpha = \dfrac{\nu_R}{\Delta\nu}\left(\dfrac{P}{P_0} - 1\right)`,
          conditionNote: String.raw`Stoichiometric gas charge in an isothermal rigid reactor with $\Delta\nu \neq 0$.`
        }
      ],
      commonMistakes: [
        String.raw`Applying Gay-Lussac's volume ratio $\dfrac{V_B}{V_A} = \dfrac{\nu_B}{\nu_A}$ when gas A and gas B are at different temperatures or pressures.`,
        String.raw`Including solid or liquid stoichiometric coefficients in $\Delta n_{\mathrm{gas}}$ when computing pressure changes inside a rigid reactor.`,
        String.raw`Multiplying by the fractional yield $Y$ instead of dividing by $Y$ when solving backwards for the reactant mass required to produce a specified target volume of gas.`,
        String.raw`Forgetting that water produced in combustion condenses to liquid upon cooling to $25\;^\circ\mathrm{C}$, contributing virtually zero volume in eudiometric gas measurements.`
      ]
    },
    {
      id: 'chem-6-4',
      chapterNumber: 6,
      sectionCode: '6.4',
      title: 'Mixtures of Gases, Dalton’s Law of Partial Pressures, and Wet-Gas Collection',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-6-2', 'chem-6-3'],
      learningObjectives: [
        String.raw`Compute partial pressures $P_i = x_i P_{\mathrm{tot}}$, mole fractions $x_i = \dfrac{n_i}{n_{\mathrm{tot}}}$, average molar mass $\overline{M} = \sum_i x_i M_i$, and mixture density using Dalton's law.`,
        String.raw`Solve connected multi-bulb gas-mixing problems under both isothermal ($P_f = \dfrac{\sum P_i V_i}{\sum V_i}$) and two-temperature ($T_1 \neq T_2$) mechanical equilibrium.`,
        String.raw`Correct gas samples collected over water using tabulated aqueous vapor pressures $P_{\ce{H2O}}(T)$ and hydrostatic water-column offsets $\rho_{\ce{H2O}} g \Delta h$.`,
        String.raw`Analyze relative humidity, dew point, and isothermal compression of moist air beyond the saturation vapor pressure where liquid water condenses.`
      ],
      overviewTex: String.raw`In the ideal gas limit, molecules neither attract nor exclude one another, so each component in a non-reacting mixture acts as if it alone occupied the entire container volume $V$ at temperature $T$. This independence produces Dalton's law of partial pressures, governs multi-vessel mixing across thermal gradients, enables accurate dry-gas stoichiometry when gases are collected by water displacement, and explains moisture condensation during atmospheric or mechanical compression.`,
      lectureBlocks: [
        {
          id: 'chem-6-4-b1',
          heading: '1. Dalton’s Law, Mole Fractions, Average Molar Mass, and Amagat’s Law',
          bodyTex: String.raw`Consider a non-reacting mixture of $k$ ideal gases containing $n_1, n_2, \dots, n_k$ moles inside a container of volume $V$ at absolute temperature $T$. The **partial pressure** $P_i$ of component $i$ is the pressure it would exert if it occupied volume $V$ alone at temperature $T$:
$$P_i = \dfrac{n_i R T}{V}$$
Summing over all components defines **Dalton's law of partial pressures**:
$$P_{\mathrm{tot}} = \sum_{i=1}^{k} P_i = \left(\sum_{i=1}^{k} n_i\right)\dfrac{R T}{V} = \dfrac{n_{\mathrm{tot}} R T}{V}$$
Dividing $P_i$ by $P_{\mathrm{tot}}$ cancels $\dfrac{RT}{V}$ and introduces the dimensionless **mole fraction** $x_i$:
$$x_i \equiv \dfrac{n_i}{n_{\mathrm{tot}}} = \dfrac{P_i}{P_{\mathrm{tot}}}, \qquad P_i = x_i P_{\mathrm{tot}}, \qquad \sum_{i=1}^{k} x_i = 1$$
The total mass of the mixture is $m_{\mathrm{tot}} = \sum_i n_i M_i$, so the **average (apparent) molar mass** $\overline{M}$ and bulk density $\rho_{\mathrm{mix}}$ are mole-fraction weighted averages:
$$\overline{M} = \dfrac{m_{\mathrm{tot}}}{n_{\mathrm{tot}}} = \sum_{i=1}^{k} x_i M_i, \qquad \rho_{\mathrm{mix}} = \dfrac{P_{\mathrm{tot}} \overline{M}}{R T}$$
For example, dry sea-level air ($x_{\ce{N2}} = 0.7808$, $x_{\ce{O2}} = 0.2095$, $x_{\ce{Ar}} = 0.0093$, $x_{\ce{CO2}} = 0.0004$) has $\overline{M}_{\mathrm{air}} = 28.97\;\mathrm{g\cdot mol^{-1}}$.

An equivalent perspective at constant $(T, P_{\mathrm{tot}})$ is **Amagat's law of partial volumes**. Defining the partial volume $V_i = \dfrac{n_i R T}{P_{\mathrm{tot}}}$ as the volume pure component $i$ would occupy at the mixture's $(T, P_{\mathrm{tot}})$:
$$V_{\mathrm{tot}} = \sum_{i=1}^{k} V_i, \qquad \dfrac{V_i}{V_{\mathrm{tot}}} = x_i$$
Hence for ideal gas mixtures, mole percent, partial-pressure percent, and volume percent (at identical $T, P$) are numerically identical, whereas **mass percent** $w_i$ differs whenever molar masses $M_i$ differ.`
        },
        {
          id: 'chem-6-4-b2',
          heading: '2. Connected Multi-Bulb Mixing: Isothermal and Two-Temperature Systems',
          bodyTex: String.raw`Suppose several rigid bulbs of volumes $V_1, V_2, \dots, V_k$ initially hold non-reacting ideal gases at pressures $P_1, P_2, \dots, P_k$ and a **common constant temperature** $T$. When the connecting stopcocks (of negligible dead volume) are opened, each gas expands isothermally into the combined volume $V_{\mathrm{tot}} = \sum_j V_j$. By Boyle's law, each component's final partial pressure is:
$$P_{i,f} = P_i \left(\dfrac{V_i}{V_{\mathrm{tot}}}\right)$$
Summing by Dalton's law gives the final total pressure:
$$P_{\mathrm{tot},f} = \dfrac{\sum_{i=1}^{k} P_i V_i}{\sum_{i=1}^{k} V_i} \qquad (\text{isothermal mixing})$$

Now consider the subtler **non-isothermal two-bulb case**: Bulb 1 (volume $V_1$, held at fixed temperature $T_1$) and Bulb 2 (volume $V_2$, held at fixed temperature $T_2 \neq T_1$) are connected by a narrow open tube. Mechanical equilibrium requires a single uniform final pressure $P_f$ across both bulbs ($P_{1,f} = P_{2,f} = P_f$), whereas thermal baths maintain $T_1 \neq T_2$. Total moles remain strictly conserved:
$$n_{\mathrm{tot}} = n_{1,i} + n_{2,i} = n_{1,f} + n_{2,f} = \dfrac{P_f V_1}{R T_1} + \dfrac{P_f V_2}{R T_2} = \dfrac{P_f}{R}\left(\dfrac{V_1}{T_1} + \dfrac{V_2}{T_2}\right)$$
Solving directly for the equilibrium pressure $P_f$:
$$P_f = \dfrac{n_{\mathrm{tot}} R}{\dfrac{V_1}{T_1} + \dfrac{V_2}{T_2}} = \dfrac{\dfrac{P_{1,i} V_1}{T_1} + \dfrac{P_{2,i} V_2}{T_2}}{\dfrac{V_1}{T_1} + \dfrac{V_2}{T_2}}$$
Notice that gas migrates preferentially into the colder bulb because $\dfrac{n_{1,f}}{n_{2,f}} = \dfrac{V_1 T_2}{V_2 T_1}$: at equal pressure and volume, the colder bulb holds a proportionally higher molar density.`
        },
        {
          id: 'chem-6-4-b3',
          heading: '3. Collection of Gases Over Water and Hydrostatic Level Correction',
          bodyTex: String.raw`Sparingly soluble gases (such as $\ce{H2}$, $\ce{O2}$, $\ce{N2}$, or $\ce{CH4}$) are routinely collected in the laboratory by upward displacement of water inside an inverted graduated tube (eudiometer). Because liquid water evaporates until its vapor reaches phase equilibrium at the bath temperature $T$, the collected headspace is a binary mixture of the dry target gas plus saturated water vapor at vapor pressure $P_{\ce{H2O}}^\circ(T)$:
$$P_{\mathrm{tube}} = P_{\mathrm{dry}} + P_{\ce{H2O}}^\circ(T)$$
The equilibrium vapor pressure of water depends **only on temperature** (not on container volume or the amount of liquid water present, so long as liquid water remains):

$$\begin{array}{cccc}
\hline
\textbf{Temperature } (^\circ\mathrm{C}) & P_{\ce{H2O}}^\circ\;(\mathrm{Torr}) & P_{\ce{H2O}}^\circ\;(\mathrm{kPa}) & \textbf{Density } \rho_{\ce{H2O}}\;(\mathrm{g\cdot cm^{-3}}) \\
\hline
15.0 & 12.79 & 1.705 & 0.99910 \\
20.0 & 17.54 & 2.338 & 0.99821 \\
22.0 & 19.83 & 2.644 & 0.99777 \\
25.0 & 23.76 & 3.168 & 0.99705 \\
30.0 & 31.82 & 4.243 & 0.99565 \\
35.0 & 42.18 & 5.623 & 0.99403 \\
\hline
\end{array}$$

When the eudiometer is raised or lowered so that the internal and external water levels match exactly ($\Delta h = 0$), $P_{\mathrm{tube}} = P_{\mathrm{bar}}$ and the dry-gas partial pressure is:
$$P_{\mathrm{dry}} = P_{\mathrm{bar}} - P_{\ce{H2O}}^\circ(T) \qquad (\text{leveled meniscus})$$
If the internal water meniscus stands a vertical height $\Delta h_{\mathrm{in}}$ **above** the external trough water level, atmospheric pressure supports both the trapped wet gas and the elevated water column ($P_{\mathrm{bar}} = P_{\mathrm{tube}} + P_{\mathrm{col}}$):
$$P_{\mathrm{dry}} = P_{\mathrm{bar}} - P_{\ce{H2O}}^\circ(T) - \Delta h_{\mathrm{in}}\left(\dfrac{\rho_{\ce{H2O}}}{\rho_{\ce{Hg}}}\right) \qquad (\text{in }\mathrm{Torr},\;\Delta h_{\mathrm{in}}\text{ in }\mathrm{mm})$$
Conversely, if the internal water level is forced **below** the trough surface by $\Delta h_{\mathrm{out}}$, the hydrostatic term is added ($+$).`
        },
        {
          id: 'chem-6-4-b4',
          heading: '4. Relative Humidity, Dew Point, and Condensation Under Compression',
          bodyTex: String.raw`Ambient air usually contains unsaturated water vapor ($P_{\ce{H2O}} < P_{\ce{H2O}}^\circ(T)$). Its fractional saturation is quantified by the **relative humidity** ($\mathrm{RH}$):
$$\mathrm{RH} \equiv \dfrac{P_{\ce{H2O}}}{P_{\ce{H2O}}^\circ(T)} \times 100\%$$
The **dew point** $T_{\mathrm{dew}}$ is the temperature to which moist air must be cooled at constant total pressure and composition until $P_{\ce{H2O}}^\circ(T_{\mathrm{dew}}) = P_{\ce{H2O}}$ ($\mathrm{RH} = 100\%$), initiating condensation.

A critical non-ideal-looking constraint occurs during **isothermal compression** of moist air from volume $V_1$ to $V_2 < V_1$. While the dry-air components obey Boyle's law strictly ($P_{\mathrm{dry},2} = P_{\mathrm{dry},1}\dfrac{V_1}{V_2}$), the partial pressure of water vapor **cannot exceed** $P_{\ce{H2O}}^\circ(T)$ at equilibrium. Once compression raises $P_{\ce{H2O},1}\dfrac{V_1}{V_2}$ above $P_{\ce{H2O}}^\circ(T)$, the water vapor pressure locks at $P_{\ce{H2O},2} = P_{\ce{H2O}}^\circ(T)$ and the excess moles condense into liquid water:
$$P_{\mathrm{tot},2} = P_{\mathrm{dry},1}\left(\dfrac{V_1}{V_2}\right) + P_{\ce{H2O}}^\circ(T), \qquad n_{\mathrm{cond}} = \dfrac{P_{\ce{H2O},1} V_1 - P_{\ce{H2O}}^\circ(T) V_2}{R T}$$`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-4-ex1',
          number: '6.4.1',
          title: 'Three-Bulb Isothermal Gas Mixing and Average Molar Mass',
          promptTex: String.raw`Three rigid bulbs connected by closed stopcocks at $25.0\;^\circ\mathrm{C}$ contain: Bulb 1 ($2.00\;\mathrm{L}$ of $\ce{N2}$ at $1.50\;\mathrm{atm}$), Bulb 2 ($3.00\;\mathrm{L}$ of $\ce{O2}$ at $0.800\;\mathrm{atm}$), and Bulb 3 ($5.00\;\mathrm{L}$ of $\ce{He}$ at $2.20\;\mathrm{atm}$). Both stopcocks are opened at constant temperature until full mixing is achieved. Calculate (a) each final partial pressure, (b) the final total pressure, (c) each mole fraction, and (d) the average molar mass $\overline{M}$ of the final mixture.`,
          stepsNote: String.raw`Each gas expands independently into $V_{\mathrm{tot}} = 2.00 + 3.00 + 5.00 = 10.00\;\mathrm{L}$.`,
          solutionTex: String.raw`**(a) Final partial pressures ($V_{\mathrm{tot}} = 10.00\;\mathrm{L}$):**
$$P_{\ce{N2},f} = (1.50\;\mathrm{atm})\left(\dfrac{2.00\;\mathrm{L}}{10.00\;\mathrm{L}}\right) = 0.300\;\mathrm{atm}$$
$$P_{\ce{O2},f} = (0.800\;\mathrm{atm})\left(\dfrac{3.00\;\mathrm{L}}{10.00\;\mathrm{L}}\right) = 0.240\;\mathrm{atm}$$
$$P_{\ce{He},f} = (2.20\;\mathrm{atm})\left(\dfrac{5.00\;\mathrm{L}}{10.00\;\mathrm{L}}\right) = 1.10\;\mathrm{atm}$$

**(b) Final total pressure:**
$$P_{\mathrm{tot}} = 0.300 + 0.240 + 1.10 = 1.64\;\mathrm{atm}$$

**(c) Mole fractions:**
$$x_{\ce{N2}} = \dfrac{0.300}{1.64} = 0.183, \qquad x_{\ce{O2}} = \dfrac{0.240}{1.64} = 0.146, \qquad x_{\ce{He}} = \dfrac{1.10}{1.64} = 0.671$$
Sanity check: $0.183 + 0.146 + 0.671 = 1.000$.

**(d) Average molar mass $\overline{M}$:**
$$\overline{M} = (0.1829)(28.0134) + (0.1463)(31.9988) + (0.6707)(4.0026) = 5.125 + 4.683 + 2.685 = 12.49\;\mathrm{g\cdot mol^{-1}}$$`
        },
        {
          id: 'chem-6-4-ex2',
          number: '6.4.2',
          title: 'Hydrogen Collected Over Water with Non-Leveled Hydrostatic Correction',
          promptTex: String.raw`Metallic zinc reacts completely with excess $\ce{HCl(aq)}$ ($\ce{Zn(s) + 2 HCl(aq) -> ZnCl2(aq) + H2(g)}$), and the evolved $\ce{H2(g)}$ is collected over water at $25.0\;^\circ\mathrm{C}$ ($P_{\ce{H2O}}^\circ = 23.76\;\mathrm{Torr}$, $\rho_{\ce{H2O}} = 0.99705\;\mathrm{g\cdot cm^{-3}}$). The collected wet gas occupies $186.5\;\mathrm{mL}$ when barometric pressure is $754.0\;\mathrm{Torr}$, and the water level inside the collection tube stands $13.6\;\mathrm{cm}$ **above** the water level in the trough. Calculate the mass of zinc reacted ($M_{\ce{Zn}} = 65.38\;\mathrm{g\cdot mol^{-1}}$).`,
          stepsNote: String.raw`Subtract both the aqueous vapor pressure and the hydrostatic equivalent of the $136\;\mathrm{mm}$ elevated water column from $P_{\mathrm{bar}}$.`,
          solutionTex: String.raw`**Step 1: Convert the elevated water column ($\Delta h_{\mathrm{in}} = 136.0\;\mathrm{mm}$) to $\mathrm{Torr}$.**
$$P_{\mathrm{col}} = (136.0\;\mathrm{mm})\left(\dfrac{0.99705\;\mathrm{g\cdot cm^{-3}}}{13.5951\;\mathrm{g\cdot cm^{-3}}}\right) = 9.974\;\mathrm{Torr}$$

**Step 2: Dry $\ce{H2}$ partial pressure.**
Because the internal water column stands higher than the trough, the gas pressure inside the tube is lower than $P_{\mathrm{bar}}$:
$$P_{\ce{H2}} = P_{\mathrm{bar}} - P_{\ce{H2O}}^\circ - P_{\mathrm{col}} = 754.0 - 23.76 - 9.974 = 720.27\;\mathrm{Torr}$$
$$P_{\ce{H2}} = \dfrac{720.27\;\mathrm{Torr}}{760\;\mathrm{Torr\cdot atm^{-1}}} = 0.9477\;\mathrm{atm}$$

**Step 3: Moles of $\ce{H2}$ and mass of $\ce{Zn}$ ($T = 298.15\;\mathrm{K}$, $V = 0.1865\;\mathrm{L}$).**
$$n_{\ce{H2}} = \dfrac{P_{\ce{H2}} V}{R T} = \dfrac{(0.94772\;\mathrm{atm})(0.1865\;\mathrm{L})}{(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K})} = 7.224 \times 10^{-3}\;\mathrm{mol}$$
From the $1:1$ stoichiometry ($n_{\ce{Zn}} = n_{\ce{H2}}$):
$$m_{\ce{Zn}} = (7.2245 \times 10^{-3}\;\mathrm{mol})(65.38\;\mathrm{g\cdot mol^{-1}}) = 0.472\;\mathrm{g}$$`
        },
        {
          id: 'chem-6-4-ex3',
          number: '6.4.3',
          title: 'Isothermal Compression of Moist Air Beyond Water Saturation',
          promptTex: String.raw`A piston cylinder holds $10.00\;\mathrm{L}$ of moist air at $25.0\;^\circ\mathrm{C}$ ($P_{\ce{H2O}}^\circ = 23.76\;\mathrm{Torr}$), total pressure $1.000\;\mathrm{atm}$ ($760.0\;\mathrm{Torr}$), and $60.0\%$ relative humidity. The gas is compressed isothermally to $2.00\;\mathrm{L}$. Determine (a) the final total pressure (in $\mathrm{atm}$) and (b) the mass of liquid water (in $\mathrm{mg}$) that condenses inside the cylinder.`,
          stepsNote: String.raw`Compress dry air via Boyle's law, check whether the compressed water vapor exceeds $23.76\;\mathrm{Torr}$, and cap $P_{\ce{H2O},2}$ at $P_{\ce{H2O}}^\circ$.`,
          solutionTex: String.raw`**Step 1: Initial partial pressures.**
$$P_{\ce{H2O},1} = 0.600 \times 23.76\;\mathrm{Torr} = 14.256\;\mathrm{Torr}$$
$$P_{\mathrm{dry},1} = 760.0\;\mathrm{Torr} - 14.256\;\mathrm{Torr} = 745.744\;\mathrm{Torr}$$

**(a) Final partial pressures and total pressure at $V_2 = 2.00\;\mathrm{L}$ ($5$-fold compression):**
For dry air (non-condensable):
$$P_{\mathrm{dry},2} = P_{\mathrm{dry},1}\left(\dfrac{V_1}{V_2}\right) = (745.744\;\mathrm{Torr})\left(\dfrac{10.00}{2.00}\right) = 3728.72\;\mathrm{Torr}$$
If water remained completely gaseous, its pressure would reach $5 \times 14.256 = 71.28\;\mathrm{Torr} > 23.76\;\mathrm{Torr}$. Because equilibrium vapor pressure cannot exceed $P_{\ce{H2O}}^\circ(25.0\;^\circ\mathrm{C})$, condensation occurs and $P_{\ce{H2O},2} = 23.76\;\mathrm{Torr}$:
$$P_{\mathrm{tot},2} = 3728.72 + 23.76 = 3752.48\;\mathrm{Torr} = \dfrac{3752.48}{760}\;\mathrm{atm} = 4.937\;\mathrm{atm}$$
Note that $P_{\mathrm{tot},2} = 4.937\;\mathrm{atm}$ is slightly less than $5.000\;\mathrm{atm}$ purely because water vapor condensed out of the gas phase.

**(b) Mass of condensed liquid water ($T = 298.15\;\mathrm{K}$, $M_{\ce{H2O}} = 18.0153\;\mathrm{g\cdot mol^{-1}}$):**
$$n_{\ce{H2O},1} = \dfrac{\left(\dfrac{14.256}{760}\;\mathrm{atm}\right)(10.00\;\mathrm{L})}{(0.0820574)(298.15)} = 7.667 \times 10^{-3}\;\mathrm{mol}$$
$$n_{\ce{H2O},2} = \dfrac{\left(\dfrac{23.76}{760}\;\mathrm{atm}\right)(2.00\;\mathrm{L})}{(0.0820574)(298.15)} = 2.556 \times 10^{-3}\;\mathrm{mol}$$
$$m_{\mathrm{cond}} = (n_{\ce{H2O},1} - n_{\ce{H2O},2}) M_{\ce{H2O}} = (5.111 \times 10^{-3}\;\mathrm{mol})(18.0153\;\mathrm{g\cdot mol^{-1}}) = 0.0921\;\mathrm{g} = 92.1\;\mathrm{mg}$$`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-4-p1',
          number: '6.4.1',
          title: 'Deep-Sea Heliox Breathing Mixture',
          difficulty: 'Foundational',
          promptTex: String.raw`Deep-sea saturation divers breathe **heliox** ($98.0\;\mathrm{mol}\%\;\ce{He}$ and $2.00\;\mathrm{mol}\%\;\ce{O2}$) to prevent nitrogen narcosis and oxygen toxicity. At a depth where total breathing pressure is $10.0\;\mathrm{atm}$ and temperature is $25.0\;^\circ\mathrm{C}$, calculate (a) the partial pressures of $\ce{He}$ and $\ce{O2}$, (b) the average molar mass $\overline{M}$, and (c) the density of heliox compared to dry air ($\overline{M}_{\mathrm{air}} = 28.97\;\mathrm{g\cdot mol^{-1}}$) at the same $(T, P)$.`,
          hintTex: String.raw`Compute $P_i = x_i P_{\mathrm{tot}}$, $\overline{M} = x_{\ce{He}} M_{\ce{He}} + x_{\ce{O2}} M_{\ce{O2}}$, and $\rho = \dfrac{P_{\mathrm{tot}}\overline{M}}{RT}$.`,
          solutionTex: String.raw`**(a) Partial pressures:**
$$P_{\ce{He}} = (0.980)(10.0\;\mathrm{atm}) = 9.80\;\mathrm{atm}, \qquad P_{\ce{O2}} = (0.0200)(10.0\;\mathrm{atm}) = 0.200\;\mathrm{atm}$$
Notice that $P_{\ce{O2}} = 0.200\;\mathrm{atm}$ matches the normal sea-level oxygen partial pressure ($0.21\;\mathrm{atm}$), preventing hyperoxic lung damage.

**(b) Average molar mass:**
$$\overline{M} = (0.980)(4.0026) + (0.0200)(31.9988) = 3.9225 + 0.6400 = 4.56\;\mathrm{g\cdot mol^{-1}}$$

**(c) Density comparison at $10.0\;\mathrm{atm}$ and $298.15\;\mathrm{K}$:**
$$\rho_{\mathrm{heliox}} = \dfrac{(10.0\;\mathrm{atm})(4.5625\;\mathrm{g\cdot mol^{-1}})}{(0.0820574)(298.15)} = 1.86\;\mathrm{g\cdot L^{-1}}$$
$$\rho_{\mathrm{air}} = \dfrac{(10.0\;\mathrm{atm})(28.97\;\mathrm{g\cdot mol^{-1}})}{(0.0820574)(298.15)} = 11.8\;\mathrm{g\cdot L^{-1}}$$
Heliox is $\dfrac{11.84}{1.865} = 6.35$ times less dense than compressed air, drastically reducing respiratory work at extreme depth.`
        },
        {
          id: 'chem-6-4-p2',
          number: '6.4.2',
          title: 'Non-Isothermal Two-Bulb Equilibrium',
          difficulty: 'Standard',
          promptTex: String.raw`Bulb A ($V_A = 2.00\;\mathrm{L}$, held at $T_A = 250.0\;\mathrm{K}$) contains argon at $P_{A,i} = 2.00\;\mathrm{atm}$, and Bulb B ($V_B = 4.00\;\mathrm{L}$, held at $T_B = 500.0\;\mathrm{K}$) contains argon at $P_{B,i} = 1.00\;\mathrm{atm}$. A connecting stopcock is opened while both thermal baths remain locked at $250.0\;\mathrm{K}$ and $500.0\;\mathrm{K}$. Calculate (a) the final equilibrium pressure $P_f$ and (b) the number of moles of argon transferred between the bulbs (and the direction of flow).`,
          hintTex: String.raw`Conserve total moles: $\dfrac{P_{A,i} V_A}{R T_A} + \dfrac{P_{B,i} V_B}{R T_B} = \dfrac{P_f}{R}\left(\dfrac{V_A}{T_A} + \dfrac{V_B}{T_B}\right)$.`,
          solutionTex: String.raw`**(a) Equilibrium pressure $P_f$:**
$$P_f = \dfrac{\dfrac{P_{A,i} V_A}{T_A} + \dfrac{P_{B,i} V_B}{T_B}}{\dfrac{V_A}{T_A} + \dfrac{V_B}{T_B}} = \dfrac{\dfrac{(2.00)(2.00)}{250.0} + \dfrac{(1.00)(4.00)}{500.0}}{\dfrac{2.00}{250.0} + \dfrac{4.00}{500.0}} = \dfrac{0.01600 + 0.00800}{0.00800 + 0.00800} = \dfrac{0.02400}{0.01600} = 1.50\;\mathrm{atm}$$

**(b) Moles transferred:**
Initial moles in Bulb A:
$$n_{A,i} = \dfrac{(2.00\;\mathrm{atm})(2.00\;\mathrm{L})}{(0.0820574)(250.0\;\mathrm{K})} = 0.1950\;\mathrm{mol}$$
Final moles in Bulb A at $P_f = 1.50\;\mathrm{atm}$:
$$n_{A,f} = \dfrac{(1.50\;\mathrm{atm})(2.00\;\mathrm{L})}{(0.0820574)(250.0\;\mathrm{K})} = 0.1462\;\mathrm{mol}$$
Therefore $\Delta n = n_{A,i} - n_{A,f} = 0.0487\;\mathrm{mol}$ of argon flows from Bulb A into Bulb B (leaving $0.1462\;\mathrm{mol}$ in each bulb).`
        },
        {
          id: 'chem-6-4-p3',
          number: '6.4.3',
          title: 'Catalytic Decomposition of Hydrogen Peroxide Over Water',
          difficulty: 'Standard',
          promptTex: String.raw`Aqueous hydrogen peroxide ($M = 34.015\;\mathrm{g\cdot mol^{-1}}$) decomposes catalytically according to $\ce{2 H2O2(aq) -> 2 H2O(l) + O2(g)}$. The oxygen gas is collected over water at $22.0\;^\circ\mathrm{C}$ ($P_{\ce{H2O}}^\circ = 19.83\;\mathrm{Torr}$) with the water levels equalized, yielding $245.0\;\mathrm{mL}$ of wet gas at barometric pressure $748.5\;\mathrm{Torr}$. Calculate the mass of $\ce{H2O2}$ decomposed.`,
          hintTex: String.raw`Subtract $P_{\ce{H2O}}^\circ = 19.83\;\mathrm{Torr}$ from $748.5\;\mathrm{Torr}$, compute $n_{\ce{O2}}$, and multiply by $2$ for $n_{\ce{H2O2}}$.`,
          solutionTex: String.raw`**Step 1: Dry oxygen partial pressure.**
$$P_{\ce{O2}} = 748.5\;\mathrm{Torr} - 19.83\;\mathrm{Torr} = 728.67\;\mathrm{Torr} = \dfrac{728.67}{760}\;\mathrm{atm} = 0.9588\;\mathrm{atm}$$

**Step 2: Moles of $\ce{O2}$ at $T = 22.0 + 273.15 = 295.15\;\mathrm{K}$ and $V = 0.2450\;\mathrm{L}$.**
$$n_{\ce{O2}} = \dfrac{(0.95878\;\mathrm{atm})(0.2450\;\mathrm{L})}{(0.0820574)(295.15\;\mathrm{K})} = 9.699 \times 10^{-3}\;\mathrm{mol}$$

**Step 3: Mass of $\ce{H2O2}$ decomposed ($n_{\ce{H2O2}} = 2 n_{\ce{O2}}$).**
$$m_{\ce{H2O2}} = 2(9.6989 \times 10^{-3}\;\mathrm{mol})(34.015\;\mathrm{g\cdot mol^{-1}}) = 0.660\;\mathrm{g}$$`
        },
        {
          id: 'chem-6-4-p4',
          number: '6.4.4',
          title: 'Mass-Fraction to Mole-Fraction Conversion and Harmonic Mean Molar Mass',
          difficulty: 'Derivation',
          promptTex: String.raw`Suppose a gas mixture is specified by component mass fractions $w_i = \dfrac{m_i}{m_{\mathrm{tot}}}$ (with $\sum_i w_i = 1$) and component molar masses $M_i$. (a) Prove that the mole fraction of component $i$ is given by $x_i = \dfrac{\dfrac{w_i}{M_i}}{\sum_j \dfrac{w_j}{M_j}}$. (b) Show that the average molar mass $\overline{M}$ equals the weighted **harmonic mean** of the component molar masses: $\dfrac{1}{\overline{M}} = \sum_i \dfrac{w_i}{M_i}$.`,
          hintTex: String.raw`Take a $1\;\mathrm{g}$ basis so $m_i = w_i$ and $n_i = \dfrac{w_i}{M_i}$, then sum $n_{\mathrm{tot}} = \sum_j \dfrac{w_j}{M_j}$.`,
          solutionTex: String.raw`**(a) Mole fraction from mass fractions:**
For a total mixture mass $m_{\mathrm{tot}}$, the mass of component $i$ is $m_i = w_i m_{\mathrm{tot}}$, so its chemical amount is:
$$n_i = \dfrac{m_i}{M_i} = m_{\mathrm{tot}}\left(\dfrac{w_i}{M_i}\right)$$
Summing over all $k$ components yields total moles:
$$n_{\mathrm{tot}} = \sum_{j=1}^{k} n_j = m_{\mathrm{tot}} \sum_{j=1}^{k} \dfrac{w_j}{M_j}$$
Dividing $n_i$ by $n_{\mathrm{tot}}$ cancels $m_{\mathrm{tot}}$ identically:
$$x_i = \dfrac{n_i}{n_{\mathrm{tot}}} = \dfrac{\dfrac{w_i}{M_i}}{\sum_{j=1}^{k} \dfrac{w_j}{M_j}}$$

**(b) Harmonic-mean identity for $\overline{M}$:**
By definition, $\overline{M} = \dfrac{m_{\mathrm{tot}}}{n_{\mathrm{tot}}}$. Substituting the expression for $n_{\mathrm{tot}}$ above:
$$\dfrac{1}{\overline{M}} = \dfrac{n_{\mathrm{tot}}}{m_{\mathrm{tot}}} = \sum_{i=1}^{k} \dfrac{w_i}{M_i}$$
Notice how light gases (small $M_i$) carry disproportionately large mole fractions even at modest mass fractions.`
        }
      ],
      formulaSheet: [
        {
          name: 'Dalton’s Law of Partial Pressures',
          formulaTex: String.raw`P_{\mathrm{tot}} = \sum_{i=1}^{k} P_i, \qquad P_i = x_i P_{\mathrm{tot}}, \qquad x_i = \dfrac{n_i}{n_{\mathrm{tot}}}`,
          conditionNote: String.raw`Exact for non-reacting mixtures of ideal gases.`
        },
        {
          name: 'Average Molar Mass & Mixture Density',
          formulaTex: String.raw`\overline{M} = \sum_{i=1}^{k} x_i M_i = \left(\sum_{i=1}^{k} \dfrac{w_i}{M_i}\right)^{-1}, \qquad \rho_{\mathrm{mix}} = \dfrac{P_{\mathrm{tot}} \overline{M}}{R T}`,
          conditionNote: String.raw`Weight by mole fractions $x_i$, never directly by mass fractions $w_i$.`
        },
        {
          name: 'Isothermal Multi-Bulb Mixing',
          formulaTex: String.raw`P_{i,f} = P_i\left(\dfrac{V_i}{\sum_j V_j}\right), \qquad P_{\mathrm{tot},f} = \dfrac{\sum_i P_i V_i}{\sum_i V_i}`,
          conditionNote: String.raw`Valid when all bulbs share the same constant temperature $T$ and no reaction occurs.`
        },
        {
          name: 'Non-Isothermal Two-Bulb Equilibrium',
          formulaTex: String.raw`P_f = \dfrac{\dfrac{P_{1,i} V_1}{T_1} + \dfrac{P_{2,i} V_2}{T_2}}{\dfrac{V_1}{T_1} + \dfrac{V_2}{T_2}}`,
          conditionNote: String.raw`Uniform mechanical pressure $P_f$ across two fixed thermal baths $T_1 \neq T_2$.`
        },
        {
          name: 'Wet-Gas Collection Pressure Correction',
          formulaTex: String.raw`P_{\mathrm{dry}} = P_{\mathrm{bar}} - P_{\ce{H2O}}^\circ(T) - \Delta h_{\mathrm{in}}\left(\dfrac{\rho_{\ce{H2O}}}{\rho_{\ce{Hg}}}\right)`,
          conditionNote: String.raw`In $\mathrm{Torr}$ with $\Delta h_{\mathrm{in}}$ ($\mathrm{mm}$) positive when the internal water meniscus is above the trough.`
        },
        {
          name: 'Relative Humidity',
          formulaTex: String.raw`\mathrm{RH} = \dfrac{P_{\ce{H2O}}}{P_{\ce{H2O}}^\circ(T)} \times 100\%`,
          conditionNote: String.raw`Equilibrium water vapor pressure caps at $P_{\ce{H2O}}^\circ(T)$; further compression causes condensation.`
        }
      ],
      commonMistakes: [
        String.raw`Forgetting to subtract aqueous vapor pressure $P_{\ce{H2O}}^\circ(T)$ when computing moles of a gas collected over water, which systematically overestimates the dry-gas yield.`,
        String.raw`Using mass percent $w_i$ as if it were mole fraction $x_i$ in Dalton's law $P_i = x_i P_{\mathrm{tot}}$: a $50\;\mathrm{wt}\%\;\ce{He}/\ce{O2}$ mixture is actually $88.9\;\mathrm{mol}\%\;\ce{He}$ and only $11.1\;\mathrm{mol}\%\;\ce{O2}$.`,
        String.raw`Applying Boyle's law $P_{\ce{H2O},2} = P_{\ce{H2O},1}\dfrac{V_1}{V_2}$ blindly to water vapor during compression without checking whether the result exceeds $P_{\ce{H2O}}^\circ(T)$.`,
        String.raw`Averaging bulb pressures directly ($P_f = \dfrac{P_1 + P_2}{2}$) when bulb volumes $V_1 \neq V_2$ or temperatures $T_1 \neq T_2$: always weight by $\dfrac{V_i}{T_i}$.`
      ]
    },
    {
      id: 'chem-6-5',
      chapterNumber: 6,
      sectionCode: '6.5',
      title: 'Kinetic Molecular Theory, Maxwell-Boltzmann Distributions, Effusion, and Collision Dynamics',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-6-2', 'chem-6-4'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Maxwell-Boltzmann & Kinetic Theory Simulator',
          context: String.raw`Explore how temperature and molar mass reshape $f(u)$, $u_{\mathrm{mp}}$, $\overline{u}$, and $u_{\mathrm{rms}}$.`
        }
      ],
      mathConnections: [
        {
          sectionId: '12-3',
          sectionCode: '12.3',
          label: 'Gaussian Tail Integrals',
          context: String.raw`Integrating the high-speed tail of the Maxwell-Boltzmann distribution above an energy threshold.`
        },
        {
          sectionId: '16-2',
          sectionCode: '16.2',
          label: 'Moments & Speeds',
          context: String.raw`Deriving $u_{\mathrm{mp}}$, $\overline{u}$, and $u_{\mathrm{rms}}$ directly from continuous probability moments.`
        }
      ],
      learningObjectives: [
        String.raw`Derive $PV = \dfrac{1}{3} N m \overline{u^2}$ from the five postulates of Kinetic Molecular Theory and prove that average translational kinetic energy $\overline{E}_{k,\mathrm{mol}} = \dfrac{3}{2} RT$ depends solely on $T$.`,
        String.raw`Analyze the Maxwell-Boltzmann speed distribution $f(u)$ and compute the most probable ($u_{\mathrm{mp}}$), mean ($\overline{u}$), and root-mean-square ($u_{\mathrm{rms}}$) speeds in SI units.`,
        String.raw`Derive Graham's law of effusion $\dfrac{r_A}{r_B} = \sqrt{\dfrac{M_B}{M_A}}$ from wall collision flux $Z_W$ and solve unequal-pressure effusion and multi-stage isotope enrichment ($\ce{^{235}UF6}/\ce{^{238}UF6}$) problems.`,
        String.raw`Calculate molecular collision cross-section $\sigma = \pi d^2$, collision frequency $z$, and mean free path $\lambda = \dfrac{k_B T}{\sqrt{2}\pi d^2 P}$ across atmospheric and ultra-high-vacuum regimes.`
      ],
      overviewTex: String.raw`The empirical gas laws describe **how** dilute gases behave; **Kinetic Molecular Theory (KMT)** explains **why** they behave that way from Newtonian mechanics and statistical physics. By modeling an ideal gas as a swarm of point masses undergoing perfectly elastic collisions, KMT derives $PV = nRT$ from first principles, reveals that Kelvin temperature is a direct measure of average translational kinetic energy, predicts the full Maxwell-Boltzmann speed spectrum, and governs pinhole effusion, isotope separation, and intermolecular collision rates.`,
      lectureBlocks: [
        {
          id: 'chem-6-5-b1',
          heading: '1. Postulates of Kinetic Molecular Theory and Microscopic Pressure Derivation',
          bodyTex: String.raw`The ideal-gas Kinetic Molecular Theory rests on five microscopic postulates:
1. A gas consists of a very large number $N$ of molecules in incessant, random, straight-line motion.
2. Individual molecular volume is negligible compared to the container volume $V$ (point particles).
3. Intermolecular attractive and repulsive forces are negligible except during brief contact collisions.
4. All collisions between molecules and with container walls are **perfectly elastic** (total translational kinetic energy is conserved).
5. The average translational kinetic energy of gas molecules is directly proportional to the absolute Kelvin temperature $T$ and is independent of molecular mass or identity.

**Microscopic Derivation of Pressure:** Consider $N$ identical molecules of mass $m$ inside a cubic box of edge length $L$ (volume $V = L^3$). Focus on molecule $i$ with velocity vector $\mathbf{u}_i = (u_{x,i}, u_{y,i}, u_{z,i})$ and speed squared $u_i^2 = u_{x,i}^2 + u_{y,i}^2 + u_{z,i}^2$. When molecule $i$ strikes the right wall (perpendicular to the $x$-axis, area $A = L^2$) elastically, its $x$-momentum reverses from $+m u_{x,i}$ to $-m u_{x,i}$, imparting momentum $+2 m |u_{x,i}|$ to the wall. The round-trip time before hitting the same wall again is $\Delta t_i = \dfrac{2 L}{|u_{x,i}|}$, so the time-averaged force exerted by molecule $i$ on that wall is:
$$F_{x,i} = \dfrac{\Delta p_{x,i}}{\Delta t_i} = \dfrac{2 m |u_{x,i}|}{\dfrac{2 L}{|u_{x,i}|}} = \dfrac{m u_{x,i}^2}{L}$$
Summing over all $N$ molecules and dividing by the wall area $A = L^2$ yields the macroscopic pressure $P$:
$$P = \dfrac{1}{L^2}\sum_{i=1}^{N} \dfrac{m u_{x,i}^2}{L} = \dfrac{m}{V}\sum_{i=1}^{N} u_{x,i}^2 = \dfrac{N m}{V}\,\overline{u_x^2}$$
Because molecular motion is isotropic (no preferred spatial direction), $\overline{u_x^2} = \overline{u_y^2} = \overline{u_z^2} = \dfrac{1}{3}\overline{u^2}$, yielding the **fundamental kinetic pressure equation**:
$$P V = \dfrac{1}{3} N m \overline{u^2}$$
Writing the average single-molecule translational kinetic energy as $\overline{E}_k = \dfrac{1}{2} m \overline{u^2}$, we have $P V = \dfrac{2}{3} N \overline{E}_k$. Equating this microscopic result with the macroscopic ideal gas law $P V = n R T = N k_B T$ (since $N = n N_A$ and $R = N_A k_B$) proves the **equipartition theorem for translation**:
$$\overline{E}_{k,\mathrm{molecule}} = \dfrac{3}{2} k_B T, \qquad \overline{E}_{k,\mathrm{mol}} = N_A \overline{E}_{k,\mathrm{molecule}} = \dfrac{3}{2} R T$$
At any fixed temperature $T$, every ideal gas ($\ce{H2}$, $\ce{N2}$, or $\ce{UF6}$) possesses the **exact same** average translational kinetic energy ($\overline{E}_{k,\mathrm{mol}} = 3.718\;\mathrm{kJ\cdot mol^{-1}}$ at $298.15\;\mathrm{K}$). Consequently, lighter molecules must move much faster than heavier ones to carry the same average kinetic energy.`
        },
        {
          id: 'chem-6-5-b2',
          heading: '2. The Maxwell-Boltzmann Speed Distribution and Characteristic Speeds',
          bodyTex: String.raw`In real gases, molecular collisions continuously redistribute kinetic energy among molecules, producing a stationary statistical distribution of molecular speeds $u \in [0, \infty)$ derived by James Clerk Maxwell and Ludwig Boltzmann:
$$f(u) = 4\pi \left(\dfrac{m}{2\pi k_B T}\right)^{3/2} u^2 \exp\!\left(-\dfrac{m u^2}{2 k_B T}\right) = 4\pi \left(\dfrac{M}{2\pi R T}\right)^{3/2} u^2 \exp\!\left(-\dfrac{M u^2}{2 R T}\right)$$
Here $f(u)\,du$ represents the fraction of molecules having speeds between $u$ and $u + du$, normalized so that $\int_0^\infty f(u)\,du = 1$. The competition between the rising geometric phase-space factor $u^2$ (more velocity vectors have speed $u$ on a spherical shell of radius $u$) and the decaying Boltzmann energy factor $\exp\!\left(-\dfrac{M u^2}{2RT}\right)$ creates a positively skewed, asymmetric peak characterized by three standard speeds:

1. **Most probable speed $u_{\mathrm{mp}}$** (location of the peak, $\dfrac{df}{du} = 0$):
$$u_{\mathrm{mp}} = \sqrt{\dfrac{2 R T}{M}} = \sqrt{\dfrac{2 k_B T}{m}}$$
2. **Mean (average) speed $\overline{u}$** (first moment $\int_0^\infty u\,f(u)\,du$):
$$\overline{u} = \sqrt{\dfrac{8 R T}{\pi M}} = \sqrt{\dfrac{8 k_B T}{\pi m}}$$
3. **Root-mean-square speed $u_{\mathrm{rms}}$** (square root of second moment $\sqrt{\int_0^\infty u^2\,f(u)\,du}$):
$$u_{\mathrm{rms}} = \sqrt{\overline{u^2}} = \sqrt{\dfrac{3 R T}{M}} = \sqrt{\dfrac{3 k_B T}{m}}$$

Because the distribution has a long high-speed tail, the three speeds strictly satisfy the universal ordering:
$$u_{\mathrm{mp}} : \overline{u} : u_{\mathrm{rms}} = \sqrt{2} : \sqrt{\dfrac{8}{\pi}} : \sqrt{3} \approx 1.000 : 1.128 : 1.225$$
**Critical unit warning:** In all three formulas, $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$ ($\mathrm{kg\cdot m^2\cdot s^{-2}\cdot mol^{-1}\cdot K^{-1}}$), so the molar mass $M$ **must** be entered in $\mathrm{kg\cdot mol^{-1}}$ (divide $\mathrm{g\cdot mol^{-1}}$ by $1000$) to obtain speeds in $\mathrm{m\cdot s^{-1}}$.

$$\begin{array}{lcccc}
\hline
\textbf{Gas (at } 298.15\;\mathrm{K}\textbf{)} & M\;(\mathrm{kg\cdot mol^{-1}}) & u_{\mathrm{mp}}\;(\mathrm{m\cdot s^{-1}}) & \overline{u}\;(\mathrm{m\cdot s^{-1}}) & u_{\mathrm{rms}}\;(\mathrm{m\cdot s^{-1}}) \\
\hline
\ce{H2} & 0.002016 & 1568 & 1770 & 1921 \\
\ce{He} & 0.004003 & 1113 & 1256 & 1363 \\
\ce{N2} & 0.028013 & 420.7 & 474.7 & 515.2 \\
\ce{O2} & 0.031999 & 393.6 & 444.2 & 482.1 \\
\ce{CO2} & 0.044010 & 335.6 & 378.7 & 411.1 \\
\ce{UF6} & 0.352019 & 118.7 & 133.9 & 145.3 \\
\hline
\end{array}$$

Increasing temperature $T$ (or decreasing molar mass $M$) shifts the peak rightwards, lowers its maximum height (since total area stays $1$), and broadens the high-speed tail markedly.`
        },
        {
          id: 'chem-6-5-b3',
          heading: '3. Wall Collision Flux, Graham’s Law of Effusion, and Isotope Enrichment',
          bodyTex: String.raw`The rate at which gas molecules strike a unit surface area of container wall per second is the **Hertz-Knudsen wall collision flux** $Z_W$:
$$Z_W = \dfrac{1}{4}\left(\dfrac{N}{V}\right)\overline{u} = \dfrac{P}{\sqrt{2\pi m k_B T}} = \dfrac{P N_A}{\sqrt{2\pi M R T}}$$
If a microscopic pinhole of area $A_0$ whose diameter is much smaller than the gas mean free path ($d_{\mathrm{hole}} \ll \lambda$) opens into a vacuum, molecules escape without colliding inside the orifice. This collisionless escape is **effusion**, with molar escape rate $r = \dfrac{Z_W A_0}{N_A} = \dfrac{P A_0}{\sqrt{2\pi M R T}}$.

Comparing two gases A and B escaping through the same pinhole yields the **generalized Graham effusion law**:
$$\dfrac{r_A}{r_B} = \dfrac{P_A}{P_B}\sqrt{\dfrac{M_B T_B}{M_A T_A}}$$
When both gases are at identical temperature and pressure ($P_A = P_B$, $T_A = T_B$), the pressures and temperatures cancel to give **Graham's law of effusion**:
$$\dfrac{r_A}{r_B} = \dfrac{t_B}{t_A} = \sqrt{\dfrac{M_B}{M_A}} \qquad (\text{equal } T, P)$$
Here $t_A$ and $t_B$ are the times required for **equal molar amounts** (or equal volumes at the same $T, P$) of A and B to effuse. Because heavier molecules effuse more slowly, $t \propto \sqrt{M}$.

**Multi-Stage Isotope Enrichment:** In gaseous diffusion of uranium hexafluoride ($\ce{^{235}UF6}$, $M_L = 349.034\;\mathrm{g\cdot mol^{-1}}$ versus $\ce{^{238}UF6}$, $M_H = 352.041\;\mathrm{g\cdot mol^{-1}}$), the single-stage **ideal separation factor** $\alpha$ is:
$$\alpha = \sqrt{\dfrac{M_H}{M_L}} = \sqrt{\dfrac{352.041}{349.034}} = 1.004298$$
After $n$ cascaded ideal stages, the molar ratio of light to heavy isotope grows geometrically:
$$\dfrac{x_L^{(n)}}{x_H^{(n)}} = \alpha^n \left(\dfrac{x_L^{(0)}}{x_H^{(0)}}\right) \quad \Longrightarrow \quad n = \dfrac{\ln\!\left(\dfrac{x_L^{(n)} x_H^{(0)}}{x_H^{(n)} x_L^{(0)}}\right)}{\ln\alpha}$$
While **diffusion** (gradual intermixing of two gases through mutual collisions) is much slower than collisionless effusion, the ratio of diffusion distances traveled in equal time under identical $(T, P)$ still scales approximately as $\dfrac{d_A}{d_B} \approx \sqrt{\dfrac{M_B}{M_A}}$.`
        },
        {
          id: 'chem-6-5-b4',
          heading: '4. Intermolecular Collision Frequency and Mean Free Path',
          bodyTex: String.raw`Although ideal KMT neglects excluded volume in the equation of state, real gas molecules have finite collision diameter $d$ (typically $250\text{-}450\;\mathrm{pm}$). Two hard spheres of diameter $d$ collide whenever their centers pass within distance $d$, defining the **collision cross-section** $\sigma = \pi d^2$. Because all molecules move simultaneously, the average relative speed between identical colliding partners is $\overline{u}_{\mathrm{rel}} = \sqrt{2}\,\overline{u}$.

In unit time, a test molecule sweeps out an effective collision cylinder of volume $\sigma \overline{u}_{\mathrm{rel}}$, striking all molecules whose centers lie inside it. Multiplying by the number density $\mathcal{N} = \dfrac{N}{V} = \dfrac{P}{k_B T}$ gives the **single-molecule collision frequency** $z$ (collisions per second experienced by one molecule):
$$z = \sqrt{2}\,\sigma\,\overline{u}\,\dfrac{N}{V} = \dfrac{\sqrt{2}\,\pi d^2\,\overline{u}\,P}{k_B T}$$
The total number of binary A-A collisions per unit volume per unit time is $Z_{AA} = \dfrac{1}{2} z \dfrac{N}{V}$ (the factor $\dfrac{1}{2}$ avoids double-counting each pair).

Dividing the average speed $\overline{u}$ by the collision frequency $z$ yields the **mean free path** $\lambda$, the average distance a molecule travels freely between successive collisions:
$$\lambda = \dfrac{\overline{u}}{z} = \dfrac{1}{\sqrt{2}\,\pi d^2\left(\dfrac{N}{V}\right)} = \dfrac{k_B T}{\sqrt{2}\,\pi d^2 P}$$
Notice that $\lambda$ is **independent of molecular mass** (since $\overline{u}$ cancels out) and varies inversely with pressure $P$. The dimensionless **Knudsen number** $\mathrm{Kn} = \dfrac{\lambda}{L}$ compares $\lambda$ to a characteristic apparatus length $L$: when $\mathrm{Kn} \ll 1$ (high $P$), molecules collide primarily with each other (viscous/hydrodynamic flow); when $\mathrm{Kn} \gg 1$ (high vacuum or small pinhole), molecules collide mainly with walls (molecular effusion regime).`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-5-ex1',
          number: '6.5.1',
          title: 'Characteristic Speeds and Kinetic Energy of Nitrogen vs. Helium',
          promptTex: String.raw`At $25.0\;^\circ\mathrm{C}$ ($298.15\;\mathrm{K}$), calculate (a) the average molar translational kinetic energy $\overline{E}_{k,\mathrm{mol}}$ (in $\mathrm{kJ\cdot mol^{-1}}$) for both $\ce{N2}$ and $\ce{He}$, and (b) $u_{\mathrm{mp}}$, $\overline{u}$, and $u_{\mathrm{rms}}$ for $\ce{N2}$ ($M = 28.0134\;\mathrm{g\cdot mol^{-1}}$) and $\ce{He}$ ($M = 4.0026\;\mathrm{g\cdot mol^{-1}}$). Briefly explain why Earth's atmosphere retains $\ce{N2}$ indefinitely while losing $\ce{He}$ to space (Earth's escape velocity is $11.2\;\mathrm{km\cdot s^{-1}}$).`,
          stepsNote: String.raw`Always convert $M$ to $\mathrm{kg\cdot mol^{-1}}$ before substituting into $\sqrt{\dfrac{c R T}{M}}$ with $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
          solutionTex: String.raw`**(a) Average molar translational kinetic energy:**
Because $\overline{E}_{k,\mathrm{mol}}$ depends solely on $T$, both gases share the exact same value:
$$\overline{E}_{k,\mathrm{mol}} = \dfrac{3}{2} R T = \dfrac{3}{2}(8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}})(298.15\;\mathrm{K}) = 3718.4\;\mathrm{J\cdot mol^{-1}} = 3.718\;\mathrm{kJ\cdot mol^{-1}}$$

**(b) Characteristic speeds of $\ce{N2}$ ($M = 0.0280134\;\mathrm{kg\cdot mol^{-1}}$):**
$$u_{\mathrm{mp}}(\ce{N2}) = \sqrt{\dfrac{2(8.31446)(298.15)}{0.0280134}} = 420.7\;\mathrm{m\cdot s^{-1}}$$
$$\overline{u}(\ce{N2}) = \sqrt{\dfrac{8(8.31446)(298.15)}{\pi(0.0280134)}} = 474.7\;\mathrm{m\cdot s^{-1}}$$
$$u_{\mathrm{rms}}(\ce{N2}) = \sqrt{\dfrac{3(8.31446)(298.15)}{0.0280134}} = 515.2\;\mathrm{m\cdot s^{-1}}$$

**Characteristic speeds of $\ce{He}$ ($M = 0.0040026\;\mathrm{kg\cdot mol^{-1}}$):**
Since $\sqrt{\dfrac{M_{\ce{N2}}}{M_{\ce{He}}}} = \sqrt{\dfrac{28.0134}{4.0026}} = 2.6455$, every helium speed is $2.646$ times faster:
$$u_{\mathrm{mp}}(\ce{He}) = 1113\;\mathrm{m\cdot s^{-1}}, \qquad \overline{u}(\ce{He}) = 1256\;\mathrm{m\cdot s^{-1}}, \qquad u_{\mathrm{rms}}(\ce{He}) = 1363\;\mathrm{m\cdot s^{-1}}$$
In the hot upper thermosphere ($T \sim 1000\text{-}1500\;\mathrm{K}$), $u_{\mathrm{rms}}(\ce{He})$ climbs past $2.5\;\mathrm{km\cdot s^{-1}}$, placing a non-negligible Maxwell-Boltzmann tail above Earth's $11.2\;\mathrm{km\cdot s^{-1}}$ escape velocity; over geological time, helium escapes into space whereas heavy $\ce{N2}$ remains gravitationally bound.`
        },
        {
          id: 'chem-6-5-ex2',
          number: '6.5.2',
          title: String.raw`Unknown Molar Mass by Graham Effusion and Multi-Stage $\ce{UF6}$ Enrichment`,
          promptTex: String.raw`(a) Under identical temperature and pressure, $1.00\;\mathrm{mmol}$ of argon ($M_{\ce{Ar}} = 39.948\;\mathrm{g\cdot mol^{-1}}$) effuses through a pinhole in $48.0\;\mathrm{s}$, whereas $1.00\;\mathrm{mmol}$ of an unknown gas X requires $60.8\;\mathrm{s}$. Determine the molar mass of X and identify a plausible common triatomic oxide. (b) Calculate the minimum number of ideal gaseous diffusion stages required to enrich natural $\ce{UF6}$ from $0.720\;\mathrm{mol}\%\;\ce{^{235}UF6}$ ($M_L = 349.034\;\mathrm{g\cdot mol^{-1}}$) to $3.50\;\mathrm{mol}\%\;\ce{^{235}UF6}$ ($M_H = 352.041\;\mathrm{g\cdot mol^{-1}}$).`,
          stepsNote: String.raw`For equal moles, effusion time scales directly with $\sqrt{M}$; for cascaded stages, solve $\alpha^n = \dfrac{R_n}{R_0}$ using natural logarithms.`,
          solutionTex: String.raw`**(a) Unknown molar mass via Graham's law:**
$$\dfrac{t_X}{t_{\ce{Ar}}} = \sqrt{\dfrac{M_X}{M_{\ce{Ar}}}} \quad \Longrightarrow \quad M_X = M_{\ce{Ar}}\left(\dfrac{t_X}{t_{\ce{Ar}}}\right)^2 = (39.948\;\mathrm{g\cdot mol^{-1}})\left(\dfrac{60.8\;\mathrm{s}}{48.0\;\mathrm{s}}\right)^2 = 64.1\;\mathrm{g\cdot mol^{-1}}$$
This matches sulfur dioxide, $\ce{SO2}$ ($M = 64.06\;\mathrm{g\cdot mol^{-1}}$).

**(b) Cascaded $\ce{UF6}$ isotope enrichment stages:**
Single-stage ideal separation factor:
$$\alpha = \sqrt{\dfrac{M_H}{M_L}} = \sqrt{\dfrac{352.041}{349.034}} = 1.0042984$$
Initial and target isotopic mole ratios $\left(R = \dfrac{x_L}{1 - x_L}\right)$:
$$R_0 = \dfrac{0.00720}{1 - 0.00720} = 7.2522 \times 10^{-3}, \qquad R_n = \dfrac{0.0350}{1 - 0.0350} = 3.6269 \times 10^{-2}$$
Solving $\alpha^n = \dfrac{R_n}{R_0}$:
$$n = \dfrac{\ln\!\left(\dfrac{R_n}{R_0}\right)}{\ln\alpha} = \dfrac{\ln\!\left(\dfrac{3.6269 \times 10^{-2}}{7.2522 \times 10^{-3}}\right)}{\ln(1.0042984)} = \dfrac{1.60967}{0.0042892} = 375.3$$
Thus at least **$376$ ideal stages** (and over $1000$ practical industrial stages due to back-diffusion losses) are needed to reach $3.50\%$ reactor-grade enrichment.`
        },
        {
          id: 'chem-6-5-ex3',
          number: '6.5.3',
          title: 'Mean Free Path and Collision Frequency of Nitrogen Across Pressure Regimes',
          promptTex: String.raw`Modeling $\ce{N2}$ as hard spheres with collision diameter $d = 370\;\mathrm{pm}$ ($3.70 \times 10^{-10}\;\mathrm{m}$) at $25.0\;^\circ\mathrm{C}$ ($\overline{u} = 474.7\;\mathrm{m\cdot s^{-1}}$), compute the mean free path $\lambda$ and single-molecule collision frequency $z$ at (a) standard atmospheric pressure ($1.000\;\mathrm{atm} = 101{,}325\;\mathrm{Pa}$) and (b) ultra-high vacuum ($1.00 \times 10^{-9}\;\mathrm{Torr}$).`,
          stepsNote: String.raw`Compute $\sigma = \pi d^2$ first, then evaluate $\lambda = \dfrac{k_B T}{\sqrt{2}\sigma P}$ and $z = \dfrac{\overline{u}}{\lambda}$ in pure SI units.`,
          solutionTex: String.raw`**Step 1: Collision cross-section of $\ce{N2}$.**
$$\sigma = \pi d^2 = \pi(3.70 \times 10^{-10}\;\mathrm{m})^2 = 4.301 \times 10^{-19}\;\mathrm{m^2}$$

**(a) At $P = 101{,}325\;\mathrm{Pa}$ and $T = 298.15\;\mathrm{K}$:**
$$\lambda = \dfrac{k_B T}{\sqrt{2}\,\sigma P} = \dfrac{(1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}})(298.15\;\mathrm{K})}{\sqrt{2}(4.3008 \times 10^{-19}\;\mathrm{m^2})(101{,}325\;\mathrm{Pa})} = 6.68 \times 10^{-8}\;\mathrm{m} = 66.8\;\mathrm{nm}$$
$$z = \dfrac{\overline{u}}{\lambda} = \dfrac{474.7\;\mathrm{m\cdot s^{-1}}}{6.679 \times 10^{-8}\;\mathrm{m}} = 7.11 \times 10^{9}\;\mathrm{s^{-1}}$$
At atmospheric pressure, every $\ce{N2}$ molecule undergoes over $7$ billion collisions per second while traveling roughly $180$ molecular diameters between impacts.

**(b) In ultra-high vacuum ($P = 1.00 \times 10^{-9}\;\mathrm{Torr}$):**
Convert $P$ to pascals:
$$P_{\mathrm{UHV}} = (1.00 \times 10^{-9}\;\mathrm{Torr})\left(\dfrac{101{,}325\;\mathrm{Pa}}{760\;\mathrm{Torr}}\right) = 1.333 \times 10^{-7}\;\mathrm{Pa}$$
Since $\lambda \propto P^{-1}$ and $z \propto P$:
$$\lambda_{\mathrm{UHV}} = (6.679 \times 10^{-8}\;\mathrm{m})\left(\dfrac{101{,}325}{1.3332 \times 10^{-7}}\right) = 5.08 \times 10^{4}\;\mathrm{m} = 50.8\;\mathrm{km}$$
$$z_{\mathrm{UHV}} = \dfrac{474.7\;\mathrm{m\cdot s^{-1}}}{5.076 \times 10^{4}\;\mathrm{m}} = 9.35 \times 10^{-3}\;\mathrm{s^{-1}}$$
In an ultra-high-vacuum surface-science chamber ($L \sim 0.5\;\mathrm{m}$), $\mathrm{Kn} = \dfrac{\lambda}{L} \sim 10^{5} \gg 1$: a molecule bounces off the chamber walls tens of thousands of times before ever meeting another gas molecule.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-5-p1',
          number: '6.5.1',
          title: 'Matching Root-Mean-Square Speeds Across Gases',
          difficulty: 'Foundational',
          promptTex: String.raw`At what Kelvin temperature does $\ce{O2(g)}$ ($M = 31.9988\;\mathrm{g\cdot mol^{-1}}$) have the exact same root-mean-square speed $u_{\mathrm{rms}}$ as $\ce{H2(g)}$ ($M = 2.01588\;\mathrm{g\cdot mol^{-1}}$) at $25.0\;^\circ\mathrm{C}$?`,
          hintTex: String.raw`Set $\sqrt{\dfrac{3 R T_{\ce{O2}}}{M_{\ce{O2}}}} = \sqrt{\dfrac{3 R T_{\ce{H2}}}{M_{\ce{H2}}}}$ and cancel $3R$.`,
          solutionTex: String.raw`Equating $u_{\mathrm{rms}}(\ce{O2}) = u_{\mathrm{rms}}(\ce{H2})$ and squaring both sides yields:
$$\dfrac{T_{\ce{O2}}}{M_{\ce{O2}}} = \dfrac{T_{\ce{H2}}}{M_{\ce{H2}}} \quad \Longrightarrow \quad T_{\ce{O2}} = T_{\ce{H2}}\left(\dfrac{M_{\ce{O2}}}{M_{\ce{H2}}}\right)$$
Substituting $T_{\ce{H2}} = 298.15\;\mathrm{K}$:
$$T_{\ce{O2}} = (298.15\;\mathrm{K})\left(\dfrac{31.9988\;\mathrm{g\cdot mol^{-1}}}{2.01588\;\mathrm{g\cdot mol^{-1}}}\right) = 4733\;\mathrm{K}$$
Oxygen must be heated to nearly the surface temperature of the Sun to match the room-temperature RMS speed of hydrogen.`
        },
        {
          id: 'chem-6-5-p2',
          number: '6.5.2',
          title: 'Diffusion Ring Position of Ammonium Chloride in a Glass Tube',
          difficulty: 'Standard',
          promptTex: String.raw`Cotton plugs soaked in concentrated $\ce{NH3(aq)}$ ($M_{\ce{NH3}} = 17.0305\;\mathrm{g\cdot mol^{-1}}$) and concentrated $\ce{HCl(aq)}$ ($M_{\ce{HCl}} = 36.4609\;\mathrm{g\cdot mol^{-1}}$) are inserted simultaneously into opposite ends of a $100.0\;\mathrm{cm}$ horizontal glass tube at uniform $T$ and $P$. A white ring of solid $\ce{NH4Cl}$ forms where the two diffusing vapors first meet. Calculate the distance $x$ (in $\mathrm{cm}$) from the $\ce{NH3}$ end where the ring appears.`,
          hintTex: String.raw`Let $x$ be the distance traveled by $\ce{NH3}$ and $100.0 - x$ be the distance traveled by $\ce{HCl}$ in the same time, so $\dfrac{x}{100.0 - x} = \sqrt{\dfrac{M_{\ce{HCl}}}{M_{\ce{NH3}}}}$.`,
          solutionTex: String.raw`**Step 1: Compute the Graham speed ratio.**
$$\dfrac{d_{\ce{NH3}}}{d_{\ce{HCl}}} = \sqrt{\dfrac{M_{\ce{HCl}}}{M_{\ce{NH3}}}} = \sqrt{\dfrac{36.4609}{17.0305}} = 1.4632$$

**Step 2: Solve for meeting position $x$ along the $100.0\;\mathrm{cm}$ tube.**
$$\dfrac{x}{100.0 - x} = 1.4632 \quad \Longrightarrow \quad x = 1.4632(100.0 - x) \quad \Longrightarrow \quad 2.4632\,x = 146.32$$
$$x = \dfrac{146.32}{2.4632} = 59.4\;\mathrm{cm}\;\text{from the }\ce{NH3}\text{ end}\;(40.6\;\mathrm{cm}\;\text{from the }\ce{HCl}\text{ end})$$
As expected physically, lighter $\ce{NH3}$ travels farther, placing the white ring closer to the $\ce{HCl}$ end.`
        },
        {
          id: 'chem-6-5-p3',
          number: '6.5.3',
          title: 'Instantaneous Composition of Effusing Vapor and Unequal-Pressure Effusion',
          difficulty: 'Standard',
          promptTex: String.raw`(a) An equimolar mixture ($x_{\ce{He}} = x_{\ce{CH4}} = 0.500$) of $\ce{He}$ ($4.0026\;\mathrm{g\cdot mol^{-1}}$) and $\ce{CH4}$ ($16.0425\;\mathrm{g\cdot mol^{-1}}$) effuses through a small pinhole into vacuum. Compute the mole fraction of $\ce{He}$ in the first differential increment of escaping gas. (b) If instead a mixture has $P_{\ce{He}} = 0.250\;\mathrm{atm}$ and $P_{\ce{CH4}} = 0.750\;\mathrm{atm}$ at the same $T$, compute the instantaneous effusion rate ratio $\dfrac{r_{\ce{He}}}{r_{\ce{CH4}}}$.`,
          hintTex: String.raw`Use the generalized effusion ratio $\dfrac{r_{\ce{He}}}{r_{\ce{CH4}}} = \dfrac{P_{\ce{He}}}{P_{\ce{CH4}}}\sqrt{\dfrac{M_{\ce{CH4}}}{M_{\ce{He}}}}$, and note $y_{\ce{He}} = \dfrac{r_{\ce{He}}}{r_{\ce{He}} + r_{\ce{CH4}}}$.`,
          solutionTex: String.raw`**(a) Equimolar mixture ($P_{\ce{He}} = P_{\ce{CH4}}$):**
$$\dfrac{r_{\ce{He}}}{r_{\ce{CH4}}} = \sqrt{\dfrac{16.0425}{4.0026}} = 2.0020$$
The mole fraction of $\ce{He}$ in the initial effusate is:
$$y_{\ce{He}} = \dfrac{r_{\ce{He}}}{r_{\ce{He}} + r_{\ce{CH4}}} = \dfrac{2.0020}{2.0020 + 1} = 0.6669 \quad (66.7\%\;\ce{He},\;33.3\%\;\ce{CH4})$$

**(b) Unequal partial pressures ($P_{\ce{He}} = 0.250\;\mathrm{atm}$, $P_{\ce{CH4}} = 0.750\;\mathrm{atm}$):**
$$\dfrac{r_{\ce{He}}}{r_{\ce{CH4}}} = \left(\dfrac{0.250\;\mathrm{atm}}{0.750\;\mathrm{atm}}\right)\sqrt{\dfrac{16.0425}{4.0026}} = \left(\dfrac{1}{3}\right)(2.0020) = 0.667$$
Even though individual $\ce{He}$ atoms move twice as fast as $\ce{CH4}$ molecules, the $3$-fold higher number density of $\ce{CH4}$ causes $\ce{CH4}$ to escape faster overall.`
        },
        {
          id: 'chem-6-5-p4',
          number: '6.5.4',
          title: 'Calculus Derivation of the Most Probable Speed',
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the Maxwell-Boltzmann speed probability density $f(u) = C\,u^2 e^{-\beta u^2}$ with $C = 4\pi \left(\dfrac{M}{2\pi RT}\right)^{3/2}$ and $\beta = \dfrac{M}{2RT}$, differentiate $f(u)$ with respect to $u$ to prove that $f(u)$ attains a unique positive maximum at $u_{\mathrm{mp}} = \sqrt{\dfrac{2RT}{M}}$.`,
          hintTex: String.raw`Apply the product rule to $u^2 e^{-\beta u^2}$, factor out $2 u e^{-\beta u^2}$, and check the sign of $\dfrac{df}{du}$ on either side of the critical point.`,
          solutionTex: String.raw`Differentiating $f(u) = C u^2 e^{-\beta u^2}$ with respect to $u$:
$$\dfrac{df}{du} = C\left(2 u e^{-\beta u^2} + u^2(-2\beta u)e^{-\beta u^2}\right) = 2 C u e^{-\beta u^2}\left(1 - \beta u^2\right)$$
Setting $\dfrac{df}{du} = 0$ on $u \in (0, \infty)$: since $2 C u e^{-\beta u^2} > 0$ for all finite $u > 0$, the unique interior critical point satisfies:
$$1 - \beta u_{\mathrm{mp}}^2 = 0 \quad \Longrightarrow \quad u_{\mathrm{mp}} = \dfrac{1}{\sqrt{\beta}} = \sqrt{\dfrac{2 R T}{M}}$$
Verification of maximum: for $0 < u < u_{\mathrm{mp}}$, $1 - \beta u^2 > 0$ so $\dfrac{df}{du} > 0$ ($f$ increases); for $u > u_{\mathrm{mp}}$, $1 - \beta u^2 < 0$ so $\dfrac{df}{du} < 0$ ($f$ decreases). Hence $u_{\mathrm{mp}} = \sqrt{\dfrac{2RT}{M}}$ is the unique global maximum of the speed distribution.`
        }
      ],
      formulaSheet: [
        {
          name: 'Microscopic Kinetic Pressure & Translational Energy',
          formulaTex: String.raw`P V = \dfrac{1}{3} N m \overline{u^2}, \qquad \overline{E}_{k,\mathrm{molecule}} = \dfrac{3}{2} k_B T, \qquad \overline{E}_{k,\mathrm{mol}} = \dfrac{3}{2} R T`,
          conditionNote: String.raw`Average translational kinetic energy depends solely on absolute temperature $T$.`
        },
        {
          name: 'Maxwell-Boltzmann Speed Distribution',
          formulaTex: String.raw`f(u) = 4\pi \left(\dfrac{M}{2\pi R T}\right)^{3/2} u^2 \exp\!\left(-\dfrac{M u^2}{2 R T}\right)`,
          conditionNote: String.raw`Normalized over $u \in [0, \infty)$; enter $M$ in $\mathrm{kg\cdot mol^{-1}}$ and $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`
        },
        {
          name: 'Characteristic Molecular Speeds',
          formulaTex: String.raw`u_{\mathrm{mp}} = \sqrt{\dfrac{2RT}{M}}, \qquad \overline{u} = \sqrt{\dfrac{8RT}{\pi M}}, \qquad u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}`,
          conditionNote: String.raw`Strict universal ratio $u_{\mathrm{mp}} : \overline{u} : u_{\mathrm{rms}} = 1 : 1.128 : 1.225$; $M$ strictly in $\mathrm{kg\cdot mol^{-1}}$.`
        },
        {
          name: 'Graham’s Law of Effusion (Generalized)',
          formulaTex: String.raw`\dfrac{r_A}{r_B} = \dfrac{P_A}{P_B}\sqrt{\dfrac{M_B T_B}{M_A T_A}}, \qquad \dfrac{r_A}{r_B} = \dfrac{t_B}{t_A} = \sqrt{\dfrac{M_B}{M_A}}\;(\text{equal } T, P)`,
          conditionNote: String.raw`Effusion time $t$ for equal moles scales directly with $\sqrt{M}$.`
        },
        {
          name: 'Multi-Stage Isotope Enrichment',
          formulaTex: String.raw`\alpha = \sqrt{\dfrac{M_H}{M_L}}, \qquad \dfrac{x_L^{(n)}}{x_H^{(n)}} = \alpha^n \left(\dfrac{x_L^{(0)}}{x_H^{(0)}}\right)`,
          conditionNote: String.raw`Ideal cascaded pinhole separation with zero back-diffusion.`
        },
        {
          name: 'Collision Frequency & Mean Free Path',
          formulaTex: String.raw`z = \dfrac{\sqrt{2}\,\pi d^2 \overline{u} P}{k_B T}, \qquad \lambda = \dfrac{\overline{u}}{z} = \dfrac{k_B T}{\sqrt{2}\,\pi d^2 P}`,
          conditionNote: String.raw`Hard-sphere collision diameter $d$ in $\mathrm{m}$, $P$ in $\mathrm{Pa}$, $k_B = 1.38065 \times 10^{-23}\;\mathrm{J\cdot K^{-1}}$.`
        }
      ],
      commonMistakes: [
        String.raw`Entering molar mass $M$ in $\mathrm{g\cdot mol^{-1}}$ instead of $\mathrm{kg\cdot mol^{-1}}$ in $u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}$, which produces molecular speeds too small by a factor of $\sqrt{1000} \approx 31.6$.`,
        String.raw`Inverting the effusion-time ratio: heavier molecules have lower effusion rates $r$, so they take **longer** times $t$ ($\dfrac{t_A}{t_B} = \sqrt{\dfrac{M_A}{M_B}}$, not $\sqrt{\dfrac{M_B}{M_A}}$).`,
        String.raw`Assuming heavier gases carry more translational kinetic energy at the same temperature: $\overline{E}_{k,\mathrm{mol}} = \dfrac{3}{2}RT$ is strictly identical for all ideal gases at equal $T$.`,
        String.raw`Omitting the $\sqrt{2}$ relative-velocity factor in mean free path $\lambda = \dfrac{k_B T}{\sqrt{2}\pi d^2 P}$ (which would assume all target molecules are frozen stationary).`
      ]
    },
    {
      id: 'chem-6-6',
      chapterNumber: 6,
      sectionCode: '6.6',
      title: 'Real Gases, Compressibility Factor, Virial Expansion, and the van der Waals Equation',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-6-2', 'chem-6-5'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Ideal vs. van der Waals Simulator',
          context: String.raw`Compare ideal isotherms against van der Waals compressibility curves $Z(P)$ and critical behavior.`
        }
      ],
      mathConnections: [
        {
          sectionId: '1-4',
          sectionCode: '1.4',
          label: 'Power Series & Virial Expansions',
          context: String.raw`Expanding the van der Waals excluded-volume denominator into a virial power series in $\dfrac{1}{V_m}$.`
        },
        {
          sectionId: '5-2',
          sectionCode: '5.2',
          label: 'Implicit Differentiation & Critical Inflection',
          context: String.raw`Solving $\left(\dfrac{\partial P}{\partial V_m}\right)_{T_c} = 0$ and $\left(\dfrac{\partial^2 P}{\partial V_m^2}\right)_{T_c} = 0$ for critical constants.`
        }
      ],
      learningObjectives: [
        String.raw`Quantify non-ideal gas behavior via the compressibility factor $Z = \dfrac{P V_m}{R T}$ and diagnose attractive ($Z < 1$) versus repulsive/excluded-volume ($Z > 1$) dominance.`,
        String.raw`Relate the virial equation of state $Z = 1 + \dfrac{B(T)}{V_m} + \dfrac{C(T)}{V_m^2} + \cdots$ to pairwise intermolecular forces and define the Boyle temperature $T_B$ where $B(T_B) = 0$.`,
        String.raw`Apply the van der Waals equation $\left(P + \dfrac{n^2 a}{V^2}\right)(V - nb) = nRT$, interpret the microscopic origins of $a$ and $b = 4 N_A V_{\mathrm{mol}}$, and derive $B(T) = b - \dfrac{a}{RT}$ and $T_B = \dfrac{a}{Rb}$.`,
        String.raw`Derive the van der Waals critical constants ($V_c = 3b$, $P_c = \dfrac{a}{27b^2}$, $T_c = \dfrac{8a}{27Rb}$, $Z_c = \dfrac{3}{8}$) and apply the Law of Corresponding States using reduced coordinates $(P_r, V_r, T_r)$.`
      ],
      overviewTex: String.raw`At low pressures and high temperatures, every real gas approaches the ideal gas law $PV = nRT$. As pressure rises or temperature falls toward the condensation point, however, the two core microscopic assumptions of Kinetic Molecular Theory fail: real molecules occupy finite volume and attract one another through intermolecular forces. This final section introduces the compressibility factor $Z$, the exact virial expansion, the van der Waals equation of state, critical phenomena, and the universal Law of Corresponding States.`,
      lectureBlocks: [
        {
          id: 'chem-6-6-b1',
          heading: '1. Deviations from Ideality and the Compressibility Factor',
          bodyTex: String.raw`To measure departures from the ideal gas law quantitatively, we define the dimensionless **compressibility factor** $Z$:
$$Z \equiv \dfrac{P V}{n R T} = \dfrac{P V_m}{R T} = \dfrac{V_{m,\mathrm{real}}}{V_{m,\mathrm{ideal}}}$$
For an ideal gas, $Z = 1$ identically at every pressure and temperature. Every real gas satisfies $\lim_{P \to 0} Z = 1$, because average intermolecular spacing diverges as density approaches zero. At finite pressures, two competing microscopic effects drive $Z$ away from unity:

1. **Attractive forces dominate ($Z < 1$, moderate $P$ and low-to-moderate $T$):** Long-range London dispersion, dipole-dipole, or hydrogen-bonding attractions pull wall-approaching molecules gently back toward the bulk, reducing impact pressure below the ideal value (equivalently, making the real molar volume smaller than $V_{m,\mathrm{ideal}}$). Polar and polarizable gases such as $\ce{NH3}$, $\ce{CO2}$, and $\ce{CH4}$ exhibit deep $Z < 1$ dips at room temperature.
2. **Short-range repulsions / excluded volume dominate ($Z > 1$, high $P$ or high $T$):** When molecules are crowded tightly together, steep Pauli electron-cloud repulsions prevent molecular overlap. The free volume available for translational motion shrinks, driving pressure above the ideal prediction ($V_{m,\mathrm{real}} > V_{m,\mathrm{ideal}}$). At $298\;\mathrm{K}$, weakly interacting gases like $\ce{H2}$ and $\ce{He}$ exhibit $Z > 1$ immediately from $P = 0$ onward because their thermal kinetic energy already overwhelms their shallow attractive potential wells.

At sufficiently high pressures (typically hundreds of $\mathrm{bar}$), excluded-volume repulsion always wins and $Z$ rises above $1$ for **every** gas.`
        },
        {
          id: 'chem-6-6-b2',
          heading: '2. The Virial Equation of State and the Boyle Temperature',
          bodyTex: String.raw`The most rigorous, model-independent representation of a real gas is the **virial equation of state**, formulated as a systematic power series in molar density $\dfrac{1}{V_m}$ (or equivalently in pressure $P$):
$$Z = \dfrac{P V_m}{R T} = 1 + \dfrac{B(T)}{V_m} + \dfrac{C(T)}{V_m^2} + \dfrac{D(T)}{V_m^3} + \cdots$$
$$Z = 1 + B'(T)\,P + C'(T)\,P^2 + \cdots, \qquad B'(T) = \dfrac{B(T)}{R T}$$
Here $B(T)$ is the **second virial coefficient** (capturing pairwise two-body interactions), $C(T)$ is the **third virial coefficient** (three-body interactions), and so on. Statistical mechanics proves that $B(T)$ depends only on temperature $T$ and the intermolecular pair potential $u(r)$:
- At low $T$, attractions dominate, so $B(T) < 0$ and the initial slope $\left(\dfrac{\partial Z}{\partial P}\right)_{T, P\to 0} = \dfrac{B(T)}{RT} < 0$.
- At high $T$, collisions probe the repulsive core, so $B(T) > 0$ and the initial slope is positive.
- At a unique substance-specific temperature called the **Boyle temperature** $T_B$, attractive and repulsive two-body contributions cancel identically:
$$B(T_B) = 0 \quad \Longrightarrow \quad \left(\dfrac{\partial Z}{\partial P}\right)_{T_B,\,P \to 0} = 0$$
Near $T = T_B$, the leading linear deviation vanishes ($Z = 1 + \mathcal{O}(P^2)$), so a real gas obeys Boyle's law ($PV \approx \text{const.}$) over a wide range of pressures.`
        },
        {
          id: 'chem-6-6-b3',
          heading: '3. The van der Waals Equation: Microscopic Origin and Virial Expansion',
          bodyTex: String.raw`In 1873, Johannes Diderik van der Waals modified $PV = nRT$ with two physically grounded parameters, $a$ and $b$:

1. **Excluded volume correction ($V \to V - nb$):** Consider two hard-sphere molecules of radius $r$ (individual molecular volume $V_{\mathrm{mol}} = \dfrac{4}{3}\pi r^3$). Their centers cannot approach closer than $2r$, so each molecule excludes the center of its partner from a sphere of radius $2r$, whose volume is $\dfrac{4}{3}\pi(2r)^3 = 8 V_{\mathrm{mol}}$. Dividing by $2$ to assign half the excluded volume to each molecule of the pair gives the molar excluded-volume parameter $b$:
$$b = 4 N_A V_{\mathrm{mol}} = \dfrac{16}{3}\pi N_A r^3$$
Thus $b$ equals **four times** the actual hard-sphere volume of $1\;\mathrm{mol}$ of molecules.

2. **Attractive internal pressure correction ($P \to P + \dfrac{n^2 a}{V^2}$):** A molecule approaching the container wall experiences a net inward pull proportional to the bulk number density $\dfrac{n}{V}$; meanwhile, the flux of wall-striking molecules per unit time is also proportional to $\dfrac{n}{V}$. Their product lowers the measured wall pressure by an amount proportional to $\left(\dfrac{n}{V}\right)^2$:
$$P_{\mathrm{real}} = P_{\mathrm{repulsive}} - P_{\mathrm{attractive}} = \dfrac{n R T}{V - n b} - a\left(\dfrac{n}{V}\right)^2$$
Rearranging gives the **van der Waals equation of state** in standard and molar forms:
$$\left(P + \dfrac{n^2 a}{V^2}\right)(V - n b) = n R T, \qquad P = \dfrac{R T}{V_m - b} - \dfrac{a}{V_m^2}$$

**Virial Expansion of van der Waals:** Multiplying $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$ by $\dfrac{V_m}{RT}$ yields:
$$Z = \dfrac{1}{1 - \dfrac{b}{V_m}} - \dfrac{a}{R T V_m}$$
For dilute-to-moderate densities ($\dfrac{b}{V_m} < 1$), expanding $\dfrac{1}{1 - x} = 1 + x + x^2 + \cdots$ gives:
$$Z = 1 + \left(b - \dfrac{a}{R T}\right)\dfrac{1}{V_m} + \dfrac{b^2}{V_m^2} + \cdots$$
Matching term by term against the virial series yields the exact van der Waals second virial coefficient and Boyle temperature:
$$B_{\mathrm{vdW}}(T) = b - \dfrac{a}{R T}, \qquad T_B = \dfrac{a}{R b}$$

$$\begin{array}{lccccc}
\hline
\textbf{Gas} & a\;(\mathrm{L^2\cdot atm\cdot mol^{-2}}) & b\;(\mathrm{L\cdot mol^{-1}}) & T_c\;(\mathrm{K},\;\text{exp.}) & P_c\;(\mathrm{atm},\;\text{exp.}) & T_B = \dfrac{a}{Rb}\;(\mathrm{K}) \\
\hline
\ce{He} & 0.03412 & 0.02370 & 5.19 & 2.24 & 17.5 \\
\ce{H2} & 0.2444 & 0.02661 & 33.19 & 12.96 & 111.9 \\
\ce{N2} & 1.370 & 0.03870 & 126.2 & 33.5 & 431.4 \\
\ce{O2} & 1.382 & 0.03186 & 154.6 & 49.8 & 528.6 \\
\ce{CH4} & 2.300 & 0.04301 & 190.6 & 45.4 & 651.7 \\
\ce{CO2} & 3.658 & 0.04286 & 304.1 & 72.8 & 1040 \\
\ce{NH3} & 4.225 & 0.03713 & 405.4 & 111.8 & 1387 \\
\ce{H2O} & 5.537 & 0.03049 & 647.1 & 217.7 & 2213 \\
\hline
\end{array}$$

Notice the clear chemical trend: $a$ climbs sharply with molar polarizability and hydrogen bonding ($\ce{He} \ll \ce{N2} < \ce{CO2} < \ce{NH3} < \ce{H2O}$), while $b$ tracks physical molecular size.`
        },
        {
          id: 'chem-6-6-b4',
          heading: '4. Critical Phenomena and the Law of Corresponding States',
          bodyTex: String.raw`A real gas cannot be liquefied by pressure alone above its **critical temperature** $T_c$: above $T_c$, thermal kinetic energy always exceeds intermolecular attraction and the substance exists as a single homogeneous **supercritical fluid**. On the $P$-$V_m$ diagram, the critical isotherm ($T = T_c$) exhibits a unique horizontal inflection point at $(P_c, V_c)$ where the liquid and vapor phases merge continuously:
$$\left(\dfrac{\partial P}{\partial V_m}\right)_{T_c} = 0, \qquad \left(\dfrac{\partial^2 P}{\partial V_m^2}\right)_{T_c} = 0$$
Differentiating the van der Waals equation $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$ twice with respect to $V_m$ and setting both derivatives to zero at $(V_c, T_c)$ yields:
$$-\dfrac{R T_c}{(V_c - b)^2} + \dfrac{2a}{V_c^3} = 0, \qquad \dfrac{2 R T_c}{(V_c - b)^3} - \dfrac{6a}{V_c^4} = 0$$
Dividing the two equations eliminates $a$ and $R T_c$, giving $\dfrac{2}{V_c - b} = \dfrac{3}{V_c} \implies V_c = 3b$. Back-substituting yields all three **van der Waals critical constants**:
$$V_c = 3b, \qquad T_c = \dfrac{8a}{27 R b}, \qquad P_c = \dfrac{a}{27 b^2}$$
Two universal ratios follow immediately (independent of $a$ and $b$):
$$Z_c = \dfrac{P_c V_c}{R T_c} = \dfrac{3}{8} = 0.375, \qquad \dfrac{T_B}{T_c} = \dfrac{27}{8} = 3.375$$
(Experimentally, most simple nonpolar gases cluster tightly around $Z_c \approx 0.27\text{-}0.30$ and $\dfrac{T_B}{T_c} \approx 2.6\text{-}3.4$, confirming the qualitative physics of the two-parameter model.)

Introducing dimensionless **reduced variables** scaled to each gas's critical point:
$$P_r \equiv \dfrac{P}{P_c}, \qquad V_r \equiv \dfrac{V_m}{V_c}, \qquad T_r \equiv \dfrac{T}{T_c}$$
and substituting $P = P_r P_c$, $V_m = V_r V_c$, and $T = T_r T_c$ into the van der Waals equation eliminates $a$, $b$, and $R$ completely:
$$\left(P_r + \dfrac{3}{V_r^2}\right)(3 V_r - 1) = 8 T_r$$
This expresses the **Law of Corresponding States**: all real gases evaluated at the same reduced temperature $T_r$ and reduced pressure $P_r$ exhibit nearly identical compressibility factors $Z$, enabling chemical engineers to estimate real-gas properties of new compounds from $(T_c, P_c)$ alone.`
        }
      ],
      workedExamples: [
        {
          id: 'chem-6-6-ex1',
          number: '6.6.1',
          title: String.raw`Ideal vs. van der Waals Pressure on a Supercritical $\ce{CO2}$ Isotherm`,
          promptTex: String.raw`Consider $n = 2.00\;\mathrm{mol}$ of supercritical $\ce{CO2}$ ($a = 3.658\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$, $b = 0.04286\;\mathrm{L\cdot mol^{-1}}$, $T_c = 304.1\;\mathrm{K}$) held at $T = 350.0\;\mathrm{K}$. Compute $P_{\mathrm{ideal}}$, $P_{\mathrm{vdW}}$ (decomposed into repulsive and attractive terms), and the compressibility factor $Z = \dfrac{P_{\mathrm{vdW}}}{P_{\mathrm{ideal}}}$ at (a) $V = 1.00\;\mathrm{L}$ and (b) $V = 0.110\;\mathrm{L}$.`,
          stepsNote: String.raw`Evaluate $P_{\mathrm{vdW}} = \dfrac{nRT}{V - nb} - \dfrac{n^2 a}{V^2}$ using $R = 0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$ to match the units of $a$ and $b$.`,
          solutionTex: String.raw`**Common quantities:** $n R T = (2.00)(0.0820574)(350.0) = 57.440\;\mathrm{L\cdot atm}$; $n b = (2.00)(0.04286) = 0.08572\;\mathrm{L}$; $n^2 a = (4.00)(3.658) = 14.632\;\mathrm{L^2\cdot atm}$.

**(a) Moderate compression ($V = 1.00\;\mathrm{L}$, $V_m = 0.500\;\mathrm{L\cdot mol^{-1}}$):**
$$P_{\mathrm{ideal}} = \dfrac{57.440\;\mathrm{L\cdot atm}}{1.00\;\mathrm{L}} = 57.44\;\mathrm{atm}$$
$$P_{\mathrm{rep}} = \dfrac{57.440}{1.00 - 0.08572} = 62.83\;\mathrm{atm}, \qquad P_{\mathrm{att}} = \dfrac{14.632}{(1.00)^2} = 14.63\;\mathrm{atm}$$
$$P_{\mathrm{vdW}} = 62.83 - 14.63 = 48.19\;\mathrm{atm}, \qquad Z = \dfrac{48.19}{57.44} = 0.839$$
At $1.00\;\mathrm{L}$, intermolecular attractions outweigh excluded volume, reducing pressure $16.1\%$ below the ideal gas prediction ($Z < 1$).

**(b) Extreme compression ($V = 0.110\;\mathrm{L}$, $V_m = 0.0550\;\mathrm{L\cdot mol^{-1}}$):**
$$P_{\mathrm{ideal}} = \dfrac{57.440\;\mathrm{L\cdot atm}}{0.110\;\mathrm{L}} = 522.2\;\mathrm{atm}$$
$$P_{\mathrm{rep}} = \dfrac{57.440}{0.110 - 0.08572} = \dfrac{57.440}{0.02428} = 2366\;\mathrm{atm}, \qquad P_{\mathrm{att}} = \dfrac{14.632}{(0.110)^2} = 1209\;\mathrm{atm}$$
$$P_{\mathrm{vdW}} = 2366 - 1209 = 1156\;\mathrm{atm}, \qquad Z = \dfrac{1156}{522.2} = 2.21$$
Because $V$ now approaches the excluded volume $nb = 0.08572\;\mathrm{L}$, the free volume collapses and repulsive pressure explodes past $2300\;\mathrm{atm}$, driving $Z > 1$ decisively.`
        },
        {
          id: 'chem-6-6-ex2',
          number: '6.6.2',
          title: String.raw`Boyle Temperature, Second Virial Coefficient, and Molecular Radius of $\ce{N2}$`,
          promptTex: String.raw`Using the van der Waals constants of nitrogen ($a = 1.370\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$, $b = 0.03870\;\mathrm{L\cdot mol^{-1}}$), calculate (a) the van der Waals Boyle temperature $T_B$, (b) the second virial coefficient $B(T)$ (in $\mathrm{cm^3\cdot mol^{-1}}$) at $298.15\;\mathrm{K}$ and at $500.0\;\mathrm{K}$, and (c) the effective hard-sphere molecular radius $r$ and collision diameter $d = 2r$ (in $\mathrm{pm}$).`,
          stepsNote: String.raw`Apply $T_B = \dfrac{a}{Rb}$, $B(T) = b - \dfrac{a}{RT}$, and $b = 4 N_A \left(\dfrac{4}{3}\pi r^3\right)$ after converting $b$ to $\mathrm{m^3\cdot mol^{-1}}$.`,
          solutionTex: String.raw`**(a) Boyle temperature $T_B$:**
$$T_B = \dfrac{a}{R b} = \dfrac{1.370\;\mathrm{L^2\cdot atm\cdot mol^{-2}}}{(0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}})(0.03870\;\mathrm{L\cdot mol^{-1}})} = 431.4\;\mathrm{K}$$

**(b) Second virial coefficient $B(T) = b - \dfrac{a}{RT}$:**
At $298.15\;\mathrm{K}$ ($T < T_B$, attractions win):
$$B(298.15\;\mathrm{K}) = 0.03870 - \dfrac{1.370}{(0.0820574)(298.15)} = 0.03870 - 0.05600 = -0.01730\;\mathrm{L\cdot mol^{-1}} = -17.3\;\mathrm{cm^3\cdot mol^{-1}}$$
At $500.0\;\mathrm{K}$ ($T > T_B$, repulsions win):
$$B(500.0\;\mathrm{K}) = 0.03870 - \dfrac{1.370}{(0.0820574)(500.0)} = 0.03870 - 0.03339 = +0.00531\;\mathrm{L\cdot mol^{-1}} = +5.31\;\mathrm{cm^3\cdot mol^{-1}}$$
Notice the sign flip across $T_B = 431.4\;\mathrm{K}$.

**(c) Hard-sphere radius $r$ and diameter $d$:**
Converting $b = 0.03870\;\mathrm{L\cdot mol^{-1}} = 3.870 \times 10^{-5}\;\mathrm{m^3\cdot mol^{-1}}$ and solving $b = \dfrac{16}{3}\pi N_A r^3$:
$$r = \left(\dfrac{3 b}{16\pi N_A}\right)^{1/3} = \left(\dfrac{3(3.870 \times 10^{-5}\;\mathrm{m^3\cdot mol^{-1}})}{16\pi(6.02214 \times 10^{23}\;\mathrm{mol^{-1}})}\right)^{1/3} = 1.565 \times 10^{-10}\;\mathrm{m} = 156.5\;\mathrm{pm}$$
Thus $d = 2r = 313\;\mathrm{pm}$ (closely consistent with the kinetic viscosity diameter $370\;\mathrm{pm}$).`
        },
        {
          id: 'chem-6-6-ex3',
          number: '6.6.3',
          title: 'Critical Constants of Methane and Corresponding States Scaling',
          promptTex: String.raw`(a) From the van der Waals parameters of methane ($a = 2.300\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$, $b = 0.04301\;\mathrm{L\cdot mol^{-1}}$), compute the theoretical critical constants $V_c$, $P_c$, and $T_c$, and compare with experimental values ($T_{c,\mathrm{exp}} = 190.6\;\mathrm{K}$, $P_{c,\mathrm{exp}} = 45.4\;\mathrm{atm}$). (b) Using experimental critical constants, find the temperature $T$ and pressure $P$ at which $\ce{N2}$ ($T_c = 126.2\;\mathrm{K}$, $P_c = 33.5\;\mathrm{atm}$) is in the exact corresponding state to $\ce{CH4}$ at $285.9\;\mathrm{K}$ and $90.8\;\mathrm{atm}$.`,
          stepsNote: String.raw`Apply $V_c = 3b$, $P_c = \dfrac{a}{27b^2}$, $T_c = \dfrac{8a}{27Rb}$, then equate reduced coordinates $T_r$ and $P_r$.`,
          solutionTex: String.raw`**(a) van der Waals critical constants of $\ce{CH4}$:**
$$V_c = 3 b = 3(0.04301\;\mathrm{L\cdot mol^{-1}}) = 0.1290\;\mathrm{L\cdot mol^{-1}}$$
$$P_c = \dfrac{a}{27 b^2} = \dfrac{2.300}{27(0.04301)^2} = 46.05\;\mathrm{atm} \qquad (\text{exp.: } 45.4\;\mathrm{atm},\;+1.4\%)$$
$$T_c = \dfrac{8 a}{27 R b} = \dfrac{8(2.300)}{27(0.0820574)(0.04301)} = 193.1\;\mathrm{K} \qquad (\text{exp.: } 190.6\;\mathrm{K},\;+1.3\%)$$

**(b) Corresponding state for $\ce{N2}$:**
First compute the reduced coordinates of $\ce{CH4}$:
$$T_r = \dfrac{285.9\;\mathrm{K}}{190.6\;\mathrm{K}} = 1.500, \qquad P_r = \dfrac{90.8\;\mathrm{atm}}{45.4\;\mathrm{atm}} = 2.000$$
Applying the same $(T_r, P_r)$ to $\ce{N2}$:
$$T_{\ce{N2}} = T_r T_{c,\ce{N2}} = (1.500)(126.2\;\mathrm{K}) = 189.3\;\mathrm{K}$$
$$P_{\ce{N2}} = P_r P_{c,\ce{N2}} = (2.000)(33.5\;\mathrm{atm}) = 67.0\;\mathrm{atm}$$
By the Law of Corresponding States, $\ce{N2}$ at $(189.3\;\mathrm{K}, 67.0\;\mathrm{atm})$ shares virtually the same compressibility factor $Z$ as $\ce{CH4}$ at $(285.9\;\mathrm{K}, 90.8\;\mathrm{atm})$.`
        }
      ],
      practiceProblems: [
        {
          id: 'chem-6-6-p1',
          number: '6.6.1',
          title: 'Ideal vs. van der Waals Pressure of Compressed Ammonia',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the pressure exerted by $1.00\;\mathrm{mol}$ of $\ce{NH3(g)}$ ($a = 4.225\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$, $b = 0.03713\;\mathrm{L\cdot mol^{-1}}$) confined in a $0.500\;\mathrm{L}$ reactor at $400.0\;\mathrm{K}$ using (a) the ideal gas equation and (b) the van der Waals equation. Compute $Z$ and state whether hydrogen-bonding attractions or excluded volume dominate.`,
          hintTex: String.raw`Compute $P_{\mathrm{rep}} = \dfrac{nRT}{V - nb}$ and $P_{\mathrm{att}} = \dfrac{n^2 a}{V^2}$ separately, then take $P_{\mathrm{vdW}} = P_{\mathrm{rep}} - P_{\mathrm{att}}$.`,
          solutionTex: String.raw`**(a) Ideal gas pressure:**
$$P_{\mathrm{ideal}} = \dfrac{(1.00)(0.0820574)(400.0)}{0.500} = 65.65\;\mathrm{atm}$$

**(b) van der Waals pressure:**
$$P_{\mathrm{rep}} = \dfrac{(1.00)(0.0820574)(400.0)}{0.500 - 0.03713} = \dfrac{32.823}{0.46287} = 70.91\;\mathrm{atm}$$
$$P_{\mathrm{att}} = \dfrac{(1.00)^2(4.225)}{(0.500)^2} = 16.90\;\mathrm{atm}$$
$$P_{\mathrm{vdW}} = 70.91 - 16.90 = 54.01\;\mathrm{atm}, \qquad Z = \dfrac{54.01}{65.65} = 0.823$$
Because $Z = 0.823 < 1$ (and $P_{\mathrm{att}} = 16.90\;\mathrm{atm}$ exceeds the $5.26\;\mathrm{atm}$ repulsive boost), strong hydrogen-bonding attractions dominate at $400.0\;\mathrm{K}$ and $0.500\;\mathrm{L}$.`
        },
        {
          id: 'chem-6-6-p2',
          number: '6.6.2',
          title: String.raw`Why Hydrogen Exhibits $Z > 1$ at Room Temperature`,
          difficulty: 'Standard',
          promptTex: String.raw`For $\ce{H2(g)}$ ($a = 0.2444\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$, $b = 0.02661\;\mathrm{L\cdot mol^{-1}}$), calculate (a) its van der Waals Boyle temperature $T_B$, (b) its second virial coefficient $B(298.15\;\mathrm{K})$ in $\mathrm{cm^3\cdot mol^{-1}}$, and (c) its compressibility factor $Z$ at $298.15\;\mathrm{K}$ and $100.0\;\mathrm{atm}$ using the first-order pressure virial expansion $Z \approx 1 + \dfrac{B(T)}{RT}P$.`,
          hintTex: String.raw`Compare $298.15\;\mathrm{K}$ against $T_B = \dfrac{a}{Rb}$ to see immediately why $B > 0$ and $Z > 1$.`,
          solutionTex: String.raw`**(a) Boyle temperature of $\ce{H2}$:**
$$T_B = \dfrac{a}{R b} = \dfrac{0.2444}{(0.0820574)(0.02661)} = 111.9\;\mathrm{K}$$

**(b) Second virial coefficient at $298.15\;\mathrm{K}$:**
Since $298.15\;\mathrm{K} \gg T_B = 111.9\;\mathrm{K}$, thermal energy completely overwhelms $\ce{H2}$'s weak London dispersion forces:
$$B(298.15\;\mathrm{K}) = 0.02661 - \dfrac{0.2444}{(0.0820574)(298.15)} = 0.02661 - 0.00999 = +0.01662\;\mathrm{L\cdot mol^{-1}} = +16.6\;\mathrm{cm^3\cdot mol^{-1}}$$

**(c) Compressibility factor at $100.0\;\mathrm{atm}$:**
$$Z \approx 1 + \dfrac{B(T) P}{R T} = 1 + \dfrac{(0.01662\;\mathrm{L\cdot mol^{-1}})(100.0\;\mathrm{atm})}{(0.0820574)(298.15)} = 1 + 0.0679 = 1.068$$
Because $B > 0$, $\ce{H2}$ is less compressible than an ideal gas ($Z > 1$) at all pressures at room temperature.`
        },
        {
          id: 'chem-6-6-p3',
          number: '6.6.3',
          title: 'Extracting van der Waals Constants from Experimental Critical Data',
          difficulty: 'Standard',
          promptTex: String.raw`Experimental measurements for $\ce{CO2}$ yield $T_c = 304.13\;\mathrm{K}$ and $P_c = 72.81\;\mathrm{atm}$. Invert the van der Waals critical-constant relations to express $a$ and $b$ purely in terms of $T_c$, $P_c$, and $R$, and compute the resulting numerical values of $a$ and $b$ for $\ce{CO2}$.`,
          hintTex: String.raw`Eliminate $a$ between $T_c = \dfrac{8a}{27Rb}$ and $P_c = \dfrac{a}{27b^2}$ to obtain $b = \dfrac{R T_c}{8 P_c}$, then substitute back for $a$.`,
          solutionTex: String.raw`**Step 1: Algebraic inversion.**
Dividing $T_c = \dfrac{8a}{27 R b}$ by $P_c = \dfrac{a}{27 b^2}$ cancels $a$ and $27$:
$$\dfrac{T_c}{P_c} = \dfrac{8 b}{R} \quad \Longrightarrow \quad b = \dfrac{R T_c}{8 P_c}$$
Substituting $b$ into $a = 27 P_c b^2$:
$$a = 27 P_c \left(\dfrac{R T_c}{8 P_c}\right)^2 = \dfrac{27 R^2 T_c^2}{64 P_c}$$

**Step 2: Numerical evaluation for $\ce{CO2}$ ($R = 0.0820574\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$):**
$$b = \dfrac{(0.0820574)(304.13)}{8(72.81)} = 0.04284\;\mathrm{L\cdot mol^{-1}}$$
$$a = \dfrac{27(0.0820574)^2(304.13)^2}{64(72.81)} = 3.609\;\mathrm{L^2\cdot atm\cdot mol^{-2}}$$
These match the tabulated global-fit constants ($a = 3.658$, $b = 0.04286$) to within $1.3\%$.`
        },
        {
          id: 'chem-6-6-p4',
          number: '6.6.4',
          title: 'Derivation of van der Waals Critical Constants and Reduced Equation of State',
          difficulty: 'Derivation',
          promptTex: String.raw`Starting from the molar van der Waals equation $P = \dfrac{RT}{V_m - b} - \dfrac{a}{V_m^2}$: (a) Apply the critical inflection conditions $\left(\dfrac{\partial P}{\partial V_m}\right)_{T_c} = 0$ and $\left(\dfrac{\partial^2 P}{\partial V_m^2}\right)_{T_c} = 0$ to derive $V_c = 3b$, $T_c = \dfrac{8a}{27Rb}$, $P_c = \dfrac{a}{27b^2}$, and $Z_c = \dfrac{3}{8}$. (b) Substitute $P = P_r P_c$, $V_m = V_r V_c$, and $T = T_r T_c$ to derive the parameter-free reduced van der Waals equation $\left(P_r + \dfrac{3}{V_r^2}\right)(3 V_r - 1) = 8 T_r$.`,
          hintTex: String.raw`Take the ratio of the two derivative equations to isolate $V_c$ cleanly before solving for $T_c$ and $P_c$.`,
          solutionTex: String.raw`**(a) Critical constants:**
Computing the first and second isothermal derivatives with respect to $V_m$ at $T = T_c$, $V_m = V_c$:
$$\left(\dfrac{\partial P}{\partial V_m}\right)_{T_c} = -\dfrac{R T_c}{(V_c - b)^2} + \dfrac{2a}{V_c^3} = 0 \quad \Longrightarrow \quad \dfrac{R T_c}{(V_c - b)^2} = \dfrac{2a}{V_c^3} \qquad (1)$$
$$\left(\dfrac{\partial^2 P}{\partial V_m^2}\right)_{T_c} = \dfrac{2 R T_c}{(V_c - b)^3} - \dfrac{6a}{V_c^4} = 0 \quad \Longrightarrow \quad \dfrac{2 R T_c}{(V_c - b)^3} = \dfrac{6a}{V_c^4} \qquad (2)$$
Dividing equation $(2)$ by equation $(1)$:
$$\dfrac{2}{V_c - b} = \dfrac{3}{V_c} \quad \Longrightarrow \quad 2 V_c = 3 V_c - 3 b \quad \Longrightarrow \quad V_c = 3b$$
Substituting $V_c = 3b$ into equation $(1)$:
$$\dfrac{R T_c}{(2b)^2} = \dfrac{2a}{(3b)^3} \quad \Longrightarrow \quad T_c = \dfrac{8 a}{27 R b}$$
Substituting $V_c$ and $T_c$ into the van der Waals equation:
$$P_c = \dfrac{R\left(\dfrac{8a}{27Rb}\right)}{2b} - \dfrac{a}{9b^2} = \dfrac{4a}{27b^2} - \dfrac{3a}{27b^2} = \dfrac{a}{27 b^2}$$
The universal critical compressibility factor is therefore:
$$Z_c = \dfrac{P_c V_c}{R T_c} = \dfrac{\left(\dfrac{a}{27 b^2}\right)(3b)}{R\left(\dfrac{8a}{27Rb}\right)} = \dfrac{3}{8} = 0.375$$

**(b) Reduced equation of state:**
Substituting $P = P_r\dfrac{a}{27b^2}$, $V_m = 3 b V_r$, and $T = T_r\dfrac{8a}{27Rb}$ into $\left(P + \dfrac{a}{V_m^2}\right)(V_m - b) = RT$:
$$\left(P_r\dfrac{a}{27b^2} + \dfrac{a}{9 b^2 V_r^2}\right)(3 b V_r - b) = \dfrac{8 a}{27 b}\,T_r$$
Factoring $\dfrac{a}{27 b^2}$ from the first bracket and $b$ from the second bracket cancels $\dfrac{a}{27 b}$ identically from both sides:
$$\left(P_r + \dfrac{3}{V_r^2}\right)(3 V_r - 1) = 8 T_r$$`
        }
      ],
      formulaSheet: [
        {
          name: 'Compressibility Factor',
          formulaTex: String.raw`Z = \dfrac{P V_m}{R T} = \dfrac{V_{m,\mathrm{real}}}{V_{m,\mathrm{ideal}}}`,
          conditionNote: String.raw`$Z = 1$ ideal; $Z < 1$ attractions dominate; $Z > 1$ excluded-volume repulsion dominates.`
        },
        {
          name: 'Virial Equation of State',
          formulaTex: String.raw`Z = 1 + \dfrac{B(T)}{V_m} + \dfrac{C(T)}{V_m^2} + \cdots \approx 1 + \dfrac{B(T)}{R T}\,P`,
          conditionNote: String.raw`Model-independent density/pressure expansion; $B(T_B) = 0$ defines the Boyle temperature.`
        },
        {
          name: 'van der Waals Equation of State',
          formulaTex: String.raw`\left(P + \dfrac{n^2 a}{V^2}\right)(V - n b) = n R T, \qquad P = \dfrac{R T}{V_m - b} - \dfrac{a}{V_m^2}`,
          conditionNote: String.raw`$a$ accounts for pairwise attraction; $b = 4 N_A \left(\dfrac{4}{3}\pi r^3\right)$ is molar excluded volume.`
        },
        {
          name: 'van der Waals Second Virial Coefficient & Boyle Temperature',
          formulaTex: String.raw`B_{\mathrm{vdW}}(T) = b - \dfrac{a}{R T}, \qquad T_B = \dfrac{a}{R b}`,
          conditionNote: String.raw`Predicts $B < 0$ for $T < T_B$ and $B > 0$ for $T > T_B$.`
        },
        {
          name: 'van der Waals Critical Constants',
          formulaTex: String.raw`V_c = 3b, \qquad P_c = \dfrac{a}{27 b^2}, \qquad T_c = \dfrac{8a}{27 R b}, \qquad Z_c = \dfrac{3}{8}`,
          conditionNote: String.raw`Inverts to $b = \dfrac{R T_c}{8 P_c}$ and $a = \dfrac{27 R^2 T_c^2}{64 P_c}$.`
        },
        {
          name: 'Reduced van der Waals Equation (Corresponding States)',
          formulaTex: String.raw`\left(P_r + \dfrac{3}{V_r^2}\right)(3 V_r - 1) = 8 T_r`,
          conditionNote: String.raw`With $P_r = \dfrac{P}{P_c}$, $V_r = \dfrac{V_m}{V_c}$, and $T_r = \dfrac{T}{T_c}$; independent of gas identity.`
        }
      ],
      commonMistakes: [
        String.raw`Writing the van der Waals equation with the wrong signs, such as $\left(P - \dfrac{n^2 a}{V^2}\right)(V + nb) = nRT$: attractive forces reduce observed wall pressure ($P_{\mathrm{obs}} < P_{\mathrm{ideal}}$), so $\dfrac{n^2 a}{V^2}$ must be **added** to $P_{\mathrm{obs}}$, while excluded volume **subtracts** from $V$.`,
        String.raw`Forgetting to square $n$ and $V$ in the attractive term $\dfrac{n^2 a}{V^2}$, or forgetting to multiply $b$ by $n$ in $(V - nb)$ when $n \neq 1\;\mathrm{mol}$.`,
        String.raw`Assuming $b$ equals the actual volume of $1\;\mathrm{mol}$ of molecules ($N_A V_{\mathrm{mol}}$) instead of **four times** that volume ($b = 4 N_A V_{\mathrm{mol}}$).`,
        String.raw`Mixing $\mathrm{bar}$-based and $\mathrm{atm}$-based van der Waals tables for $a$ with the wrong gas constant $R$: check whether $a$ is tabulated in $\mathrm{L^2\cdot atm\cdot mol^{-2}}$ or $\mathrm{L^2\cdot bar\cdot mol^{-2}}$.`
      ]
    }
  ]
};

export default chapter;
