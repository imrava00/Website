import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 12,
  title: 'Intermolecular Forces: Liquids and Solids',
  subtitle: 'Dispersion, dipole–dipole, and hydrogen-bonding interactions, surface tension and viscosity, Clausius–Clapeyron vapor pressure and phase diagrams, and crystalline unit cells with Bragg diffraction.',
  sections: [
    {
      id: 'chem-12-1',
      chapterNumber: 12,
      sectionCode: '12.1',
      title: 'Intermolecular Forces, Liquid Properties, Surface Tension, and Viscosity',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-10-3'],
      learningObjectives: [
        String.raw`Rank and quantify **ion–dipole**, **hydrogen bonding**, **dipole–dipole** (Keesom), and **London dispersion** forces ($\propto \alpha^2 r^{-6}$) by polarizability and molecular shape.`,
        String.raw`Explain anomalous high boiling points and ice density in $\ce{H2O}$, $\ce{NH3}$, and $\ce{HF}$ from directional $\ce{X-H\cdots :Y}$ hydrogen-bonding networks.`,
        String.raw`Connect cohesive vs. adhesive forces to liquid **surface tension** ($\gamma$), **capillary rise** $h = \dfrac{2\gamma\cos\theta}{\rho g r}$, and temperature-dependent **viscosity** $\eta(T)$.`,
      ],
      overviewTex: String.raw`Unlike covalent or ionic bonds ($150\text{–}1000\;\mathrm{kJ\cdot mol^{-1}}$), **intermolecular forces** ($1\text{–}40\;\mathrm{kJ\cdot mol^{-1}}$) govern whether a substance condenses into a liquid or solid at room temperature. Universal **London dispersion** grows strongly with molar mass and electron cloud **polarizability** ($\alpha$), while directional **hydrogen bonds** impart extraordinary boiling points, heat capacity, and low-density open ice frameworks to water.`,
      lectureBlocks: [
        {
          id: 'chem-12-1-imf-liquids',
          heading: '1. London Scaling, Hydrogen Bonding & Capillary Equilibrium',
          bodyTex: String.raw`In neutral nonpolar molecules, instantaneous quantum fluctuations induce synchronous dipoles whose attractive energy falls off rapidly as $r^{-6}$:
\begin{equation}
V_{\mathrm{disp}}(r) \approx -\dfrac{3}{4}\dfrac{I_1 \alpha^2}{(4\pi\varepsilon_0)^2 r^6}.
\end{equation}
Because cylindrical extended chains maximize contact surface area compared with compact spheres, $n$-pentane ($\mathrm{bp}=36^\circ\mathrm{C}$) boils $26\;\mathrm{K}$ higher than neopentane ($\mathrm{bp}=9.5^\circ\mathrm{C}$).

In a narrow glass capillary of radius $r$ and contact angle $\theta$, the upward surface-tension force balances the fluid column weight:
\begin{equation}
h = \dfrac{2\gamma\cos\theta}{\rho g r}.
\end{equation}
Wettable walls ($\theta < 90^\circ$, water/glass) create concave menisci and capillary rise ($h>0$); non-wetting mercury ($\theta \approx 140^\circ$, $\cos\theta < 0$) shows capillary depression ($h<0$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-12-1-1',
          number: 'Example 12.1.1',
          title: 'Boiling-Point Trends & Capillary Rise of Water',
          promptTex: String.raw`(a) Explain why $\ce{HI}$ ($\mathrm{bp}=-35^\circ\mathrm{C}$) boils higher than $\ce{HBr}$ ($-67^\circ\mathrm{C}$) and $\ce{HCl}$ ($-85^\circ\mathrm{C}$), yet $\ce{HF}$ boils dramatically higher at $+19.5^\circ\mathrm{C}$. (b) Calculate the capillary rise of water ($\gamma = 7.28 \times 10^{-2}\;\mathrm{N\cdot m^{-1}}$, $\rho = 998\;\mathrm{kg\cdot m^{-3}}$, $\theta \approx 0^\circ$) in a tube of radius $r = 0.25\;\mathrm{mm}$ ($g = 9.81\;\mathrm{m\cdot s^{-2}}$).`,
          stepsNote: String.raw`Convert radius to meters ($2.5\times 10^{-4}\;\mathrm{m}$) before substituting SI units.`,
          solutionTex: String.raw`(a) From $\ce{HCl \to HBr \to HI}$, dipole moment actually **decreases**, but molar mass and iodine polarizability surge, making London dispersion forces increase boiling point steadily. $\ce{HF}$ jumps above all three because strong intermolecular **hydrogen bonding** ($\ce{F-H\cdots F}$) dominates over dispersion.

(b) Capillary rise:
$$h = \dfrac{2(7.28\times 10^{-2}\;\mathrm{N\cdot m^{-1}})\cos 0^\circ}{(998\;\mathrm{kg\cdot m^{-3}})(9.81\;\mathrm{m\cdot s^{-2}})(2.5\times 10^{-4}\;\mathrm{m})} = \dfrac{0.1456}{2.448} = 0.0595\;\mathrm{m} = 5.95\;\mathrm{cm}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-12-1-1',
          number: '12.1',
          title: 'Ranking Intermolecular Forces Across Organic Liquids',
          difficulty: 'Foundational',
          promptTex: String.raw`Rank $\ce{CH3CH2CH3}$ ($M=44.1$), $\ce{CH3OCH3}$ ($M=46.1$), and $\ce{CH3CH2OH}$ ($M=46.1$) in order of increasing normal boiling point.`,
          hintTex: String.raw`Compare all three nearly equal molar masses ($44\text{–}46\;\mathrm{g\cdot mol^{-1}}$) by intermolecular force type: dispersion-only vs. polar dipole vs. O–H hydrogen bonding.`,
          solutionTex: String.raw`$$\ce{CH3CH2CH3}\;(-42^\circ\mathrm{C},\text{ dispersion}) < \ce{CH3OCH3}\;(-24^\circ\mathrm{C},\text{ dipole–dipole}) < \ce{CH3CH2OH}\;(+78.4^\circ\mathrm{C},\text{ H-bonding}).$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Capillary Rise Equation',
          formulaTex: String.raw`h = \dfrac{2\gamma\cos\theta}{\rho g r}`,
          conditionNote: 'Use SI units (N/m, kg/m^3, m) so h outputs in meters.',
        },
      ],
      commonMistakes: [
        'Assuming dipole–dipole forces always outweigh dispersion; for large heavy molecules like Br2, I2, or HI, dispersion dominates.',
      ],
    },
    {
      id: 'chem-12-2',
      chapterNumber: 12,
      sectionCode: '12.2',
      title: 'Vaporization, the Clausius–Clapeyron Equation, and Phase Diagrams',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-7-3', 'chem-12-1'],
      toolConnections: [
        {
          pageId: 'distillation-lab',
          label: 'Fractional & Vacuum Distillation',
          context: 'Relate Clausius–Clapeyron pure-component vapor pressures to distillation boiling curves.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'Separable Differential Equations',
          context: 'Integrate dP/dT = ΔH / (T ΔV) using ideal gas vapor approximation to obtain Clausius–Clapeyron.',
        },
      ],
      learningObjectives: [
        String.raw`Integrate the **Clausius–Clapeyron equation** $\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)$ to determine $\Delta_{\mathrm{vap}} H^\circ$ or boiling temperature under reduced pressure.`,
        String.raw`Apply **Trouton's rule** ($\Delta_{\mathrm{vap}} S^\circ \approx 88\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$) and identify positive deviations in hydrogen-bonded liquids.`,
        String.raw`Interpret **phase diagrams** ($P\text{–}T$ coexistence curves, triple point, critical point, supercritical fluid, and negative $\dfrac{dP}{dT}$ fusion slope of $\ce{H2O}$ vs. $\ce{CO2}$).`,
      ],
      overviewTex: String.raw`Equilibrium vapor pressure $P_{\mathrm{vap}}(T)$ rises exponentially with temperature as a greater Boltzmann fraction of molecules surmounts $\Delta_{\mathrm{vap}} H^\circ$. Plotting $\ln P$ vs. $\dfrac{1}{T}$ yields a straight line of slope $-\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}$, while mapping solid, liquid, and vapor coexistence boundaries on a $P\text{–}T$ **phase diagram** reveals triple points, critical points ($T_c, P_c$), and whether pressure melts or freezes a solid.`,
      lectureBlocks: [
        {
          id: 'chem-12-2-clausius',
          heading: '1. Clapeyron Slope & Clausius–Clapeyron Vapor Equation',
          bodyTex: String.raw`Along any phase boundary between $\alpha$ and $\beta$, equal molar Gibbs energies give the exact **Clapeyron equation**:
\begin{equation}
\dfrac{dP}{dT} = \dfrac{\Delta S_{\mathrm{m}}}{\Delta V_{\mathrm{m}}} = \dfrac{\Delta H_{\mathrm{m}}}{T\,\Delta V_{\mathrm{m}}}.
\end{equation}
For fusion of water ($\ce{ice -> liquid}$), $\Delta H_{\mathrm{fus}} > 0$ while $\Delta V_{\mathrm{fus}} = V_{\mathrm{liq}} - V_{\mathrm{ice}} < 0$ (ice floats!), making $\dfrac{dP}{dT} < 0$: increasing pressure **lowers** the melting point of ice!

For vaporization well below $T_c$ ($\Delta V \approx V_{\mathrm{gas}} = \dfrac{RT}{P}$), separating variables produces the **Clausius–Clapeyron equation**:
\begin{equation}
\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-12-2-1',
          number: 'Example 12.2.1',
          title: 'Vacuum Distillation Boiling Point via Clausius–Clapeyron',
          promptTex: String.raw`Diethyl ether boils at $34.6^\circ\mathrm{C}$ at $1\;\mathrm{atm}$ ($760\;\mathrm{mmHg}$) and has $\Delta_{\mathrm{vap}} H^\circ = 26.5\;\mathrm{kJ\cdot mol^{-1}}$. At what temperature ($^\circ\mathrm{C}$) does it boil in a rotary evaporator evacuated to $P_2 = 150\;\mathrm{mmHg}$?`,
          stepsNote: String.raw`Convert $\Delta_{\mathrm{vap}} H^\circ$ to $\mathrm{J\cdot mol^{-1}}$ ($26500$) and temperatures strictly to Kelvin ($T_1 = 307.75\;\mathrm{K}$).`,
          solutionTex: String.raw`Substituting into Clausius–Clapeyron with $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$:
$$\ln\!\left(\dfrac{150}{760}\right) = -1.6227 = -\dfrac{26500}{8.3145}\!\left(\dfrac{1}{T_2} - \dfrac{1}{307.75}\right)$$
$$\dfrac{1}{T_2} = \dfrac{1}{307.75} + \dfrac{1.6227 \times 8.3145}{26500} = 0.0032494 + 0.0005091 = 0.0037585\;\mathrm{K^{-1}}$$
$$T_2 = 266.1\;\mathrm{K} = -7.1^\circ\mathrm{C}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-12-2-1',
          number: '12.2',
          title: 'Supercritical Carbon Dioxide & Sublimation at 1 atm',
          difficulty: 'Foundational',
          promptTex: String.raw`Carbon dioxide has a triple point at $(216.6\;\mathrm{K},\;5.11\;\mathrm{atm})$ and a critical point at $(304.2\;\mathrm{K},\;72.8\;\mathrm{atm})$. What phase transitions occur when $\ce{CO2}$ is heated from $180\;\mathrm{K}$ to $310\;\mathrm{K}$ at constant $P = 1.0\;\mathrm{atm}$, and what phase exists at $(310\;\mathrm{K},\;80\;\mathrm{atm})$?`,
          hintTex: String.raw`Check whether $P = 1.0\;\mathrm{atm}$ lies below the triple-point pressure ($5.11\;\mathrm{atm}$).`,
          solutionTex: String.raw`Since $1.0\;\mathrm{atm} < 5.11\;\mathrm{atm}$, solid dry ice **sublimes directly to gas** (at $194.7\;\mathrm{K}$) with no liquid phase. At $T = 310\;\mathrm{K} > T_c$ and $P = 80\;\mathrm{atm} > P_c$, $\ce{CO2}$ forms a **supercritical fluid**.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Clausius–Clapeyron Equation',
          formulaTex: String.raw`\ln\!\left(\dfrac{P_2}{P_1}\right) = -\dfrac{\Delta_{\mathrm{vap}} H^\circ}{R}\!\left(\dfrac{1}{T_2} - \dfrac{1}{T_1}\right)`,
          conditionNote: 'Kelvin T and matching units for ΔH and R (8.3145 J/mol·K).',
        },
        {
          name: 'Clapeyron Coexistence Slope',
          formulaTex: String.raw`\dfrac{dP}{dT} = \dfrac{\Delta H_{\mathrm{m}}}{T\,\Delta V_{\mathrm{m}}}`,
          conditionNote: 'Negative fusion slope for H2O because ice is less dense than liquid water.',
        },
      ],
      commonMistakes: [
        'Leaving Δ_vap H° in kJ/mol while R is in J/(mol·K), causing a factor-of-1000 error!',
        'Plugging Celsius temperatures into 1/T2 − 1/T1.',
      ],
    },
    {
      id: 'chem-12-3',
      chapterNumber: 12,
      sectionCode: '12.3',
      title: 'Crystal Structure, Unit Cells, Packing Efficiency, and X-Ray Diffraction',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-12-1'],
      learningObjectives: [
        String.raw`Count atoms per unit cell ($Z = 1\;\text{SC},\;2\;\text{BCC},\;4\;\text{FCC}$) using corner ($\dfrac{1}{8}$), face ($\dfrac{1}{2}$), and edge ($\dfrac{1}{4}$) sharing rules.`,
        String.raw`Relate edge length $a$ to atomic radius $r$ ($a_{\mathrm{SC}}=2r$, $a_{\mathrm{BCC}}=\dfrac{4r}{\sqrt{3}}$, $a_{\mathrm{FCC}}=2\sqrt{2}\,r$) to compute theoretical crystal density $\rho = \dfrac{Z M}{N_A a^3}$.`,
        String.raw`Apply **Bragg's law** $n\lambda = 2d\sin\theta$ and classify ionic lattices ($\ce{NaCl}$, $\ce{CsCl}$, $\ce{ZnS}$), network covalent, molecular, and metallic solids.`,
      ],
      overviewTex: String.raw`Crystalline solids repeat a microscopic **unit cell** infinitely in three dimensions. Simply counting shared atoms per cell and equating the face or body diagonal to touching atomic diameters links X-ray diffraction spacing $d_{hkl}$ via **Bragg's law** directly to macroscopic density $\rho$, atomic radius $r$, and Avogadro's constant $N_A$.`,
      lectureBlocks: [
        {
          id: 'chem-12-3-unit-cells',
          heading: '1. Cubic Unit Cells, Packing Efficiency & Bragg Diffraction',
          bodyTex: String.raw`Sharing fractions across cubic boundaries give exact cell occupancies $Z$:
\begin{equation}
Z = N_{\mathrm{interior}} + \dfrac{1}{2}N_{\mathrm{faces}} + \dfrac{1}{4}N_{\mathrm{edges}} + \dfrac{1}{8}N_{\mathrm{corners}}, \qquad \rho = \dfrac{Z M}{N_A a^3}.
\end{equation}
$$\begin{array}{lcclc}
\textbf{Lattice} & Z & \mathbf{CN} & \textbf{Edge–Radius Relation} & \textbf{Packing Efficiency} \\
\hline
\text{Simple Cubic (SC)} & 1 & 6 & a = 2r & 52.4\% \\
\text{Body-Centered (BCC)} & 2 & 8 & a = \dfrac{4r}{\sqrt{3}} & 68.0\% \\
\text{Face-Centered (FCC / ccp)} & 4 & 12 & a = 2\sqrt{2}\,r & 74.0\%
\end{array}$$

Constructive X-ray interference off parallel crystal planes spaced by $d$ obeys **Bragg's law**:
\begin{equation}
n\lambda = 2d\sin\theta \quad (n = 1,2,3,\dots).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-12-3-1',
          number: 'Example 12.3.1',
          title: 'Copper FCC Atomic Radius from Density & X-Ray Bragg Angle',
          promptTex: String.raw`Copper ($M = 63.546\;\mathrm{g\cdot mol^{-1}}$) crystallizes in a face-centered cubic (FCC) lattice with density $\rho = 8.96\;\mathrm{g\cdot cm^{-3}}$. (a) Find the unit-cell edge $a$ and metallic radius $r_{\ce{Cu}}$ in $\mathrm{pm}$. (b) At what first-order Bragg angle $\theta$ will $\mathrm{Cu}\;K_\alpha$ X-rays ($\lambda = 154.2\;\mathrm{pm}$) diffract off $(111)$ planes ($d_{111} = \dfrac{a}{\sqrt{3}}$)?`,
          stepsNote: String.raw`Use $Z = 4$ for FCC and convert $1\;\mathrm{cm} = 10^{10}\;\mathrm{pm}$.`,
          solutionTex: String.raw`(a) Unit-cell volume:
$$a^3 = \dfrac{Z M}{N_A \rho} = \dfrac{4(63.546\;\mathrm{g\cdot mol^{-1}})}{(6.0221\times 10^{23}\;\mathrm{mol^{-1}})(8.96\;\mathrm{g\cdot cm^{-3}})} = 4.711\times 10^{-23}\;\mathrm{cm^3}$$
$$a = 3.612\times 10^{-8}\;\mathrm{cm} = 361.2\;\mathrm{pm}, \qquad r_{\ce{Cu}} = \dfrac{a}{2\sqrt{2}} = 127.7\;\mathrm{pm}.$$
(b) Interplanar spacing $d_{111} = \dfrac{361.2}{\sqrt{3}} = 208.5\;\mathrm{pm}$. By Bragg's law ($n=1$):
$$\sin\theta = \dfrac{\lambda}{2d_{111}} = \dfrac{154.2}{2(208.5)} = 0.3698 \implies \theta = 21.7^\circ\quad (2\theta = 43.4^\circ).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-12-3-1',
          number: '12.3',
          title: 'Determining Formula from Perovskite-Style Cubic Unit Cell',
          difficulty: 'Standard',
          promptTex: String.raw`In the perovskite crystal ($\ce{CaTiO3}$), $\ce{Ti^{4+}}$ sits at the cell center, $\ce{Ca^{2+}}$ occupies all $8$ corners, and $\ce{O^{2-}}$ sits on all $6$ face centers. Verify the stoichiometric empirical formula from the unit-cell occupancies.`,
          hintTex: String.raw`Wait: check center ($1$), corners ($8\times \dfrac{1}{8}$), and faces ($6\times \dfrac{1}{2}$)!`,
          solutionTex: String.raw`$\ce{Ti}$: $1$; $\ce{Ca}$: $8 \times \dfrac{1}{8} = 1$; $\ce{O}$: $6 \times \dfrac{1}{2} = 3 \implies$ exact stoichiometry $\ce{CaTiO3}$ (overall charge $+2+4-6=0$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Unit-Cell Crystal Density',
          formulaTex: String.raw`\rho = \dfrac{Z M}{N_A a^3}`,
          conditionNote: 'Z = 1 (SC), 2 (BCC), 4 (FCC).',
        },
        {
          name: 'Bragg Diffraction Law',
          formulaTex: String.raw`n\lambda = 2d\sin\theta`,
          conditionNote: 'θ is the grazing angle measured from the crystal plane (detector sits at 2θ).',
        },
      ],
      commonMistakes: [
        'Using the face-diagonal rule (4r = √2 a) for a BCC crystal instead of the body-diagonal rule (4r = √3 a).',
        'Forgetting to divide corner atoms by 8, edge atoms by 4, and face atoms by 2.',
      ],
    },
  ],
};

export default chapter;
