import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 6,
  title: 'Gases',
  subtitle: 'Barometric pressure, simple gas laws, the ideal gas equation, Dalton partial pressures, kinetic molecular theory, Graham effusion, and the van der Waals equation.',
  sections: [
    {
      id: 'chem-6-1',
      chapterNumber: 6,
      sectionCode: '6.1',
      title: 'Gas Pressure, Simple Gas Laws, and the Ideal Gas Equation',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-1-5', 'chem-4-2'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Gas Laws & Piston Compression Lab',
          context: 'Vary piston volume, temperature, and moles to compare P–V isotherms.',
        },
      ],
      mathConnections: [
        {
          sectionId: '5-1',
          sectionCode: '5.1',
          label: 'Equation-of-State Differentials',
          context: 'Partial derivatives of P(V, T, n) along isothermal, isobaric, and isochoric paths.',
        },
      ],
      learningObjectives: [
        String.raw`Convert gas pressures across $\mathrm{Pa}$, $\mathrm{bar}$, $\mathrm{atm}$, and $\mathrm{mmHg}$ ($\mathrm{Torr}$) and compute hydrostatic column heights $P = \rho g h$.`,
        String.raw`Combine Boyle's, Charles's, and Avogadro's laws into $PV = nRT$ and solve state-change problems $\dfrac{P_1 V_1}{n_1 T_1} = \dfrac{P_2 V_2}{n_2 T_2}$.`,
        String.raw`Extract gas molar mass $M = \dfrac{\rho_{\mathrm{gas}} R T}{P}$ directly from Dumas vapor density measurements.`,
      ],
      overviewTex: String.raw`Because gas molecules occupy a tiny fraction of container volume under ambient conditions, all dilute gases obey a single universal equation of state: $PV = nRT$. Expressing $n = \dfrac{m}{M}$ immediately connects macroscopic pressure, absolute temperature, and gas density $\rho_{\mathrm{gas}}$ directly to molecular molar mass $M$.`,
      lectureBlocks: [
        {
          id: 'chem-6-1-ideal',
          heading: '1. Hydrostatic Pressure & Ideal Gas Equation of State',
          bodyTex: String.raw`Barometric pressure supports a liquid column of height $h$ and density $\rho$:
\begin{equation}
P = \rho g h, \qquad 1\;\mathrm{atm} \equiv 101325\;\mathrm{Pa} \equiv 1.01325\;\mathrm{bar} \equiv 760\;\mathrm{mmHg}.
\end{equation}
With $R = 8.31446\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}} = 0.083145\;\mathrm{L\cdot bar\cdot mol^{-1}\cdot K^{-1}}$:
\begin{equation}
PV = nRT, \qquad \rho_{\mathrm{gas}} = \dfrac{m}{V} = \dfrac{PM}{RT}.
\end{equation}
At IUPAC STP ($273.15\;\mathrm{K}$, $1\;\mathrm{bar}$), $V_m = 22.71\;\mathrm{L\cdot mol^{-1}}$ (at $1\;\mathrm{atm}$, $V_m = 22.41\;\mathrm{L\cdot mol^{-1}}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-6-1-1',
          number: 'Example 6.1.1',
          title: 'Determining Vapor Molar Mass via Dumas Bulb Density',
          promptTex: String.raw`An evacuated $250.0\;\mathrm{mL}$ glass flask filled with volatile liquid vapor at $100.0^\circ\mathrm{C}$ and $752\;\mathrm{Torr}$ holds $0.794\;\mathrm{g}$ of condensed vapor. Calculate the molar mass $M$.`,
          stepsNote: String.raw`Convert pressure to $\mathrm{atm}$ and temperature to $\mathrm{K}$ carefully.`,
          solutionTex: String.raw`Using $P = \dfrac{752}{760} = 0.9895\;\mathrm{atm}$, $T = 373.15\;\mathrm{K}$, and $\rho = \dfrac{0.794\;\mathrm{g}}{0.2500\;\mathrm{L}} = 3.176\;\mathrm{g\cdot L^{-1}}$:
$$M = \dfrac{\rho RT}{P} = \dfrac{(3.176)(0.082057)(373.15)}{0.9895} = 98.3\;\mathrm{g\cdot mol^{-1}}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-6-1-1',
          number: '6.1',
          title: 'Combined Gas Law Compression',
          difficulty: 'Foundational',
          promptTex: String.raw`A $4.50\;\mathrm{L}$ sample of helium at $22.0^\circ\mathrm{C}$ and $1.10\;\mathrm{atm}$ is compressed to $1.80\;\mathrm{L}$ and heated to $140.0^\circ\mathrm{C}$. What is the final pressure?`,
          hintTex: String.raw`Use $P_2 = P_1 \left(\dfrac{V_1}{V_2}\right)\left(\dfrac{T_2}{T_1}\right)$ in Kelvin.`,
          solutionTex: String.raw`$$P_2 = (1.10\;\mathrm{atm})\left(\dfrac{4.50}{1.80}\right)\left(\dfrac{413.15}{295.15}\right) = 3.85\;\mathrm{atm}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Ideal Gas Law',
          formulaTex: String.raw`PV = nRT`,
          conditionNote: String.raw`$R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}} = 0.082057\;\mathrm{L\cdot atm\cdot mol^{-1}\cdot K^{-1}}$.`,
        },
        {
          name: 'Gas Density & Molar Mass',
          formulaTex: String.raw`M = \dfrac{\rho_{\mathrm{gas}} R T}{P}`,
          conditionNote: 'Assumes ideal vapor behavior.',
        },
      ],
      commonMistakes: [
        String.raw`Substituting Celsius temperature directly into $PV = nRT$ instead of absolute Kelvin ($T_{\mathrm{K}} = t_{^\circ\mathrm{C}} + 273.15$).`,
      ],
    },
    {
      id: 'chem-6-2',
      chapterNumber: 6,
      sectionCode: '6.2',
      title: 'Gas Mixtures, Dalton’s Law of Partial Pressures, and Gas Stoichiometry',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-6-1'],
      learningObjectives: [
        String.raw`Compute partial pressures $P_i = x_i P_{\text{tot}}$ via **Dalton's law** and mole fractions $x_i = \dfrac{n_i}{n_{\text{tot}}}$.`,
        String.raw`Correct gas volumes collected over water using tabulated aqueous vapor pressure $P_{\ce{H2O}}(T)$.`,
        String.raw`Couple $PV = nRT$ directly to reaction stoichiometry for gas-evolving and gas-consuming processes.`,
      ],
      overviewTex: String.raw`In an ideal gas mixture, every component exerts the exact pressure it would exert alone in the container. Dalton's law ($P_{\text{tot}} = \sum_i P_i$) allows partial pressures, mole fractions, and water-displacement measurements to translate seamlessly into reaction stoichiometry.`,
      lectureBlocks: [
        {
          id: 'chem-6-2-dalton',
          heading: '1. Partial Pressures, Mole Fractions & Wet-Gas Collection',
          bodyTex: String.raw`Each component $i$ contributes $P_i = \dfrac{n_i RT}{V} = x_i P_{\text{tot}}$, where $x_i = \dfrac{n_i}{\sum_j n_j}$ and $\sum_i x_i = 1$. When collecting gas over water at total leveled pressure $P_{\text{atm}}$:
\begin{equation}
P_{\text{dry gas}} = P_{\text{atm}} - P_{\ce{H2O}}(T).
\end{equation}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-6-2-1',
          number: 'Example 6.2.1',
          title: 'Hydrogen Collected Over Water from Zinc–Acid Reaction',
          promptTex: String.raw`Excess \ce{HCl(aq)} reacts with \ce{Zn(s)} to liberate \ce{H2(g)} collected over water at $25.0^\circ\mathrm{C}$ ($P_{\ce{H2O}} = 23.8\;\mathrm{Torr}$). If $312\;\mathrm{mL}$ of wet gas is collected at $P_{\text{atm}} = 754.0\;\mathrm{Torr}$, how many grams of \ce{Zn} ($65.38\;\mathrm{g\cdot mol^{-1}}$) dissolved?`,
          stepsNote: String.raw`Subtract water vapor pressure first before applying the ideal gas law.`,
          solutionTex: String.raw`Dry hydrogen partial pressure:
$$P_{\ce{H2}} = 754.0 - 23.8 = 730.2\;\mathrm{Torr} = \dfrac{730.2}{760} = 0.9608\;\mathrm{atm}.$$
Moles of \ce{H2} and matching 1:1 \ce{Zn}:
$$n_{\ce{H2}} = \dfrac{PV}{RT} = \dfrac{(0.9608)(0.312)}{(0.082057)(298.15)} = 0.01225\;\mathrm{mol} \implies m_{\ce{Zn}} = (0.01225)(65.38) = 0.801\;\mathrm{g}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-6-2-1',
          number: '6.2',
          title: 'Two-Flask Stopcock Gas Mixing',
          difficulty: 'Standard',
          promptTex: String.raw`A $2.00\;\mathrm{L}$ bulb of \ce{N2} at $1.50\;\mathrm{atm}$ connects via a stopcock to a $3.00\;\mathrm{L}$ bulb of \ce{Ar} at $2.50\;\mathrm{atm}$ at constant $T$. Find the final partial pressures $P_{\ce{N2}}, P_{\ce{Ar}}$ and total pressure $P_{\text{tot}}$ after opening the valve.`,
          hintTex: String.raw`Expand each gas isothermally to $V_{\text{tot}} = 5.00\;\mathrm{L}$.`,
          solutionTex: String.raw`$$P_{\ce{N2}} = 1.50\left(\dfrac{2.00}{5.00}\right) = 0.600\;\mathrm{atm}, \qquad P_{\ce{Ar}} = 2.50\left(\dfrac{3.00}{5.00}\right) = 1.50\;\mathrm{atm}, \qquad P_{\text{tot}} = 2.10\;\mathrm{atm}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Dalton’s Partial Pressure Law',
          formulaTex: String.raw`P_{\text{tot}} = \sum_i P_i, \qquad P_i = x_i P_{\text{tot}}`,
          conditionNote: 'Valid for ideal gas mixtures at common T and V.',
        },
      ],
      commonMistakes: [
        'Forgetting to subtract aqueous vapor pressure P_H2O(T) when measuring gas collected over water.',
      ],
    },
    {
      id: 'chem-6-3',
      chapterNumber: 6,
      sectionCode: '6.3',
      title: 'Kinetic Molecular Theory, Effusion, and the van der Waals Equation',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-6-1', 'chem-6-2'],
      toolConnections: [
        {
          pageId: 'gas-laws',
          label: 'Ideal vs. van der Waals Simulator',
          context: 'Compare ideal isotherms against real gas compressibility deviations.',
        },
      ],
      mathConnections: [
        {
          sectionId: '12-3',
          sectionCode: '12.3',
          label: 'Gaussian Tail Integrals',
          context: 'Integrating the Maxwell–Boltzmann speed distribution over activation thresholds.',
        },
        {
          sectionId: '16-2',
          sectionCode: '16.2',
          label: 'Moments & Speeds',
          context: 'Deriving v_mp, v_avg, and v_rms from probability density moments.',
        },
      ],
      learningObjectives: [
        String.raw`Derive $PV = \dfrac{1}{3}N m \overline{u^2}$ and prove average molar translational energy $\overline{E}_k = \dfrac{3}{2}RT$ depends solely on $T$.`,
        String.raw`Calculate root-mean-square speed $u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}$ and Graham effusion rate ratio $\dfrac{r_A}{r_B} = \sqrt{\dfrac{M_B}{M_A}}$.`,
        String.raw`Interpret compressibility $Z = \dfrac{PV_m}{RT}$ and **van der Waals** constants $a$ (intermolecular attraction) and $b$ (excluded molecular volume).`,
      ],
      overviewTex: String.raw`Kinetic molecular theory derives the ideal gas law microscopically from elastic wall collisions of point particles, showing that temperature is directly proportional to mean molecular translational kinetic energy. At high pressures or near condensation, finite molecular size ($b$) and attractive dispersion/polar forces ($a$) produce real-gas deviations captured by the **van der Waals equation**.`,
      lectureBlocks: [
        {
          id: 'chem-6-3-kmt',
          heading: '1. Maxwell–Boltzmann Speeds & Graham’s Law of Effusion',
          bodyTex: String.raw`Equating kinetic wall pressure $P = \dfrac{N m \overline{u^2}}{3V}$ with $PV = nRT$ reveals that average molar translational kinetic energy $\overline{E}_{k,m} = \dfrac{3}{2}RT$ is universal for all ideal gases at temperature $T$. Consequently, lighter molecules move faster:
\begin{equation}
u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}, \qquad u_{\mathrm{mp}} = \sqrt{\dfrac{2RT}{M}}, \qquad \dfrac{\text{Rate}_A}{\text{Rate}_B} = \dfrac{t_B}{t_A} = \sqrt{\dfrac{M_B}{M_A}}.
\end{equation}`,
        },
        {
          id: 'chem-6-3-vdw',
          heading: '2. Real Gases, Compressibility Z, and van der Waals Corrections',
          bodyTex: String.raw`For a real gas, the compressibility factor $Z = \dfrac{PV_m}{RT}$ dips below $1$ at moderate pressures when intermolecular attractions dominate, and rises above $1$ at extreme pressures when excluded volume dominates. Replacing ideal $P$ and $V$ gives the **van der Waals equation**:
\begin{equation}
\left(P + \dfrac{n^2 a}{V^2}\right)(V - nb) = nRT,
\end{equation}
where $a$ scales with attractive force strength and $b$ reflects finite molecular covolume.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-6-3-1',
          number: 'Example 6.3.1',
          title: 'Root-Mean-Square Speed & Unknown Molar Mass via Graham Effusion',
          promptTex: String.raw`(a) Compute $u_{\mathrm{rms}}$ for \ce{N2} ($M = 28.014\times 10^{-3}\;\mathrm{kg\cdot mol^{-1}}$) at $298.15\;\mathrm{K}$. (b) An unknown gas effuses through a pinhole $0.790$ times as fast as \ce{Ar} ($39.95\;\mathrm{g\cdot mol^{-1}}$). Find $M_{\text{unknown}}$.`,
          stepsNote: String.raw`Always convert $M$ to $\mathrm{kg\cdot mol^{-1}}$ inside $u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}$ so SI units yield $\mathrm{m\cdot s^{-1}}$!`,
          solutionTex: String.raw`(a) Using SI units:
$$u_{\mathrm{rms}} = \sqrt{\dfrac{3(8.3145)(298.15)}{0.028014}} = 515\;\mathrm{m\cdot s^{-1}}.$$
(b) By Graham's law:
$$\dfrac{r_x}{r_{\ce{Ar}}} = 0.790 = \sqrt{\dfrac{39.95}{M_x}} \implies M_x = \dfrac{39.95}{0.790^2} = 64.0\;\mathrm{g\cdot mol^{-1}}\quad (\text{e.g., }\ce{SO2}).$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-6-3-1',
          number: '6.3',
          title: 'Comparing Compressibility Deviations Across Noble & Polar Gases',
          difficulty: 'Foundational',
          promptTex: String.raw`At $300\;\mathrm{K}$ and $50\;\mathrm{bar}$, rank \ce{He}, \ce{CH4}, and \ce{NH3} in order of strongest negative deviation ($Z < 1$) and explain via van der Waals parameter $a$.`,
          hintTex: String.raw`Stronger intermolecular attractions produce larger $a$ and pull $Z$ further below $1$.`,
          solutionTex: String.raw`\ce{NH3} (hydrogen-bonding, largest $a \approx 4.22$) $<$ \ce{CH4} (dispersion, $a \approx 2.28$) $<$ \ce{He} (tiny $a \approx 0.035$, actually $Z > 1$ due to $b$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'RMS Molecular Speed',
          formulaTex: String.raw`u_{\mathrm{rms}} = \sqrt{\dfrac{3RT}{M}}`,
          conditionNote: String.raw`Requires $M$ in $\mathrm{kg\cdot mol^{-1}}$ and $R = 8.3145\;\mathrm{J\cdot mol^{-1}\cdot K^{-1}}$.`,
        },
        {
          name: 'Graham’s Law of Effusion',
          formulaTex: String.raw`\dfrac{r_A}{r_B} = \dfrac{t_B}{t_A} = \sqrt{\dfrac{M_B}{M_A}}`,
          conditionNote: 'At identical temperature and pressure.',
        },
        {
          name: 'van der Waals Equation',
          formulaTex: String.raw`\left(P + \dfrac{n^2 a}{V^2}\right)(V - nb) = nRT`,
          conditionNote: 'a accounts for attractions; b accounts for excluded volume.',
        },
      ],
      commonMistakes: [
        'Forgetting to convert molar mass from g/mol to kg/mol inside u_rms = √(3RT/M), producing speeds off by √1000 ≈ 31.6×!',
      ],
    },
  ],
};

export default chapter;
