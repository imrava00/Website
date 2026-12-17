import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 2,
  title: 'Atoms and the Atomic Theory',
  subtitle:
    'Conservation of mass, definite and multiple proportions, electrons and Millikan charge quantization, Rutherford nuclear scattering, atomic number and isotopes, average atomic masses, the periodic table, and the mole.',
  sections: [
    {
      id: 'chem-2-1',
      chapterNumber: 2,
      sectionCode: '2.1',
      title: 'Early Chemical Discoveries and the Atomic Theory',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-1-3', 'chem-1-4'],
      learningObjectives: [
        String.raw`Apply Lavoisier's **Law of Conservation of Mass** and Proust's **Law of Constant Composition** to predict product masses and excess unreacted reagent.`,
        String.raw`Verify Dalton's **Law of Multiple Proportions** by comparing small-integer ratios of element $B$ per unit mass of element $A$ across distinct binary compounds.`,
        String.raw`State Dalton's original atomic postulates and explain which postulates required revision after the discovery of isotopes and subatomic particles.`,
      ],
      overviewTex: String.raw`Modern atomic theory emerged directly from precise gravimetric measurements made between $1774$ and $1808$, decades before individual atoms or subatomic particles could be detected. Three quantitative macroscopic laws (mass conservation in closed reactions, invariant elemental percentages in pure compounds, and small-integer combining ratios across multiple compounds) demanded that matter consist of discrete, chemically conserved atomic units.`,
      lectureBlocks: [
        {
          id: 'chem-2-1-mass-laws',
          heading: '1. Conservation of Mass and Constant Composition',
          bodyTex: String.raw`Antoine Lavoisier ($1774$) demonstrated with sealed combustion retorts that chemical transformation neither creates nor destroys total matter:
\begin{equation}
\sum_{i} m_{\mathrm{reactants},i} = \sum_{j} m_{\mathrm{products},j} \qquad (\text{closed system}).
\end{equation}
Joseph Proust ($1799$) subsequently established the **Law of Constant Composition (Definite Proportions)**: all pure samples of a given compound, regardless of natural origin or laboratory preparation route, contain the exact same elements in identical mass fractions:
\begin{equation}
w_A = \dfrac{m_A}{m_{\mathrm{compound}}} = \text{constant}.
\end{equation}
If reactants are mixed in a non-stoichiometric mass ratio, the excess portion simply remains unreacted alongside the compound formed.`,
        },
        {
          id: 'chem-2-1-multiple-dalton',
          heading: '2. Multiple Proportions and Dalton’s Atomic Postulates',
          bodyTex: String.raw`John Dalton ($1803\text{–}1808$) generalized combining behavior when two elements $A$ and $B$ form more than one distinct compound ($A_a B_b$ and $A_c B_d$):

\begin{definition}[Law of Multiple Proportions]
If two elements $A$ and $B$ combine to form two or more compounds, the masses of $B$ that react with a **fixed mass** of $A$ ($m_A = 1.000\;\mathrm{g}$) stand in ratios of small whole numbers:
\begin{equation}
\dfrac{(m_B / m_A)_{\text{compound 1}}}{(m_B / m_A)_{\text{compound 2}}} = \dfrac{b / a}{d / c} = \dfrac{b\,c}{a\,d} \in \mathbb{Q}_{>0}.
\end{equation}
\end{definition}

To explain all three empirical mass laws simultaneously, Dalton proposed four postulates:
\begin{enumerate}
\item Each chemical element is composed of exceedingly small, indivisible particles called **atoms**.
\item All atoms of a given element are identical in mass and properties, whereas atoms of different elements differ in mass.
\item Atoms are neither created nor destroyed during chemical reactions; reactions merely rearrange existing atomic partnerships.
\item Compounds form when atoms of different elements combine in fixed small whole-number ratios.
\end{enumerate}

\begin{remark}[Modern Revisions to Dalton’s Postulates]
Postulates (1) and (2) were refined in the twentieth century: atoms are divisible into **subatomic particles** ($p^+, n^0, e^-$) and can transmutate in nuclear reactions, while atoms of the same element can possess different masses (**isotopes**). Nevertheless, Dalton's central chemical insight (that atoms retain their elemental identity and integer combining ratios throughout chemical reactions) remains exact.
\end{remark}`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-1-1',
          number: 'Example 2.1.1',
          title: 'Mass Conservation and Constant Composition in Iron Sulfide Synthesis',
          promptTex: String.raw`Heating $7.00\;\mathrm{g}$ of powdered iron ($\ce{Fe}$) with $4.02\;\mathrm{g}$ of sulfur ($\ce{S}$) produces $11.02\;\mathrm{g}$ of iron(II) sulfide ($\ce{FeS}$) with neither reactant left over. In a second experiment, $10.00\;\mathrm{g}$ of $\ce{Fe}$ is heated with $8.00\;\mathrm{g}$ of $\ce{S}$. Determine (a) the mass fraction of $\ce{Fe}$ in $\ce{FeS}$, (b) which reactant remains in excess and by how many grams, and (c) the total mass of $\ce{FeS}$ formed.`,
          stepsNote: String.raw`Use the exact combining mass ratio $\dfrac{m_{\ce{S}}}{m_{\ce{Fe}}}$ from Trial $1$ to find how much $\ce{S}$ reacts with $10.00\;\mathrm{g}$ of $\ce{Fe}$.`,
          solutionTex: String.raw`\textbf{Step 1: Constant composition ratio from Trial 1.}
Total product mass $7.00 + 4.02 = 11.02\;\mathrm{g}$ obeys Lavoisier mass conservation. Thus:
$$w_{\ce{Fe}} = \dfrac{7.00\;\mathrm{g}}{11.02\;\mathrm{g}} = 0.6352\;(63.52\%\;\ce{Fe}), \qquad \dfrac{m_{\ce{S}}}{m_{\ce{Fe}}} = \dfrac{4.02}{7.00} = 0.5743\;\dfrac{\mathrm{g\;\ce{S}}}{\mathrm{g\;\ce{Fe}}}.$$

\textbf{Step 2: Identify the excess reagent in Trial 2.}
To consume all $10.00\;\mathrm{g}$ of $\ce{Fe}$ requires:
$$m_{\ce{S,req}} = (10.00\;\mathrm{g\;\ce{Fe}})\left(\dfrac{4.02\;\mathrm{g\;\ce{S}}}{7.00\;\mathrm{g\;\ce{Fe}}}\right) = 5.74\;\mathrm{g\;\ce{S}}.$$
Since $8.00\;\mathrm{g\;\ce{S}} > 5.74\;\mathrm{g\;\ce{S}}$, **sulfur is in excess**, leaving $m_{\ce{S,excess}} = 8.00 - 5.74 = 2.26\;\mathrm{g}$ unreacted.

\textbf{Step 3: Mass of $\ce{FeS}$ formed.}
By mass conservation across reacting species:
$$m_{\ce{FeS}} = 10.00\;\mathrm{g} + 5.74\;\mathrm{g} = 15.74\;\mathrm{g}.$$`,
        },
        {
          id: 'chem-ex-2-1-2',
          number: 'Example 2.1.2',
          title: 'Verifying Multiple Proportions Across Nitrogen Oxides',
          promptTex: String.raw`Nitrogen forms three distinct binary oxides: Oxide I contains $63.65\%\;\ce{N}$, Oxide II contains $46.68\%\;\ce{N}$, and Oxide III contains $30.45\%\;\ce{N}$ by mass. Show quantitatively that these compositions obey Dalton's law of multiple proportions.`,
          stepsNote: String.raw`Assume a $100.00\;\mathrm{g}$ sample of each oxide, then normalize $\ce{O}$ mass to $1.000\;\mathrm{g}$ of $\ce{N}$.`,
          solutionTex: String.raw`\textbf{Step 1: Compute $\dfrac{m_{\ce{O}}}{m_{\ce{N}}}$ in each oxide.}
$$\text{Oxide I: }\dfrac{36.35\;\mathrm{g\;\ce{O}}}{63.65\;\mathrm{g\;\ce{N}}} = 0.5711\;\dfrac{\mathrm{g\;\ce{O}}}{\mathrm{g\;\ce{N}}},$$
$$\text{Oxide II: }\dfrac{53.32\;\mathrm{g\;\ce{O}}}{46.68\;\mathrm{g\;\ce{N}}} = 1.1422\;\dfrac{\mathrm{g\;\ce{O}}}{\mathrm{g\;\ce{N}}},$$
$$\text{Oxide III: }\dfrac{69.55\;\mathrm{g\;\ce{O}}}{30.45\;\mathrm{g\;\ce{N}}} = 2.2841\;\dfrac{\mathrm{g\;\ce{O}}}{\mathrm{g\;\ce{N}}}.$$

\textbf{Step 2: Divide through by the smallest ratio ($0.5711$).}
$$\dfrac{0.5711}{0.5711} = 1.000, \qquad \dfrac{1.1422}{0.5711} = 2.000, \qquad \dfrac{2.2841}{0.5711} = 3.999 \approx 4.$$
The oxygen masses per fixed gram of nitrogen stand in the clean integer ratio **$1 : 2 : 4$**, matching $\ce{N2O}$, $\ce{NO}$, and $\ce{NO2}$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-1-1',
          number: '2.1',
          title: 'Constant Composition & Mass Conservation Yield',
          difficulty: 'Foundational',
          promptTex: String.raw`Thermal decomposition of $10.00\;\mathrm{g}$ of pure $\ce{CaCO3(s)}$ inside a sealed vessel yields $5.60\;\mathrm{g}$ of solid $\ce{CaO(s)}$ plus gaseous $\ce{CO2(g)}$. What mass of $\ce{CO2}$ forms, and how many grams of $\ce{CO2}$ form when $25.0\;\mathrm{g}$ of $\ce{CaCO3}$ decomposes completely?`,
          hintTex: String.raw`Find $m_{\ce{CO2}}$ by subtraction first, then scale proportionally by $\dfrac{25.0}{10.00}$.`,
          solutionTex: String.raw`By mass conservation, $m_{\ce{CO2}} = 10.00 - 5.60 = 4.40\;\mathrm{g}$ ($44.0\%\;\ce{CO2}$ by mass). Thus $25.0\;\mathrm{g}$ of $\ce{CaCO3}$ yields $m_{\ce{CO2}} = 0.440 \times 25.0 = 11.0\;\mathrm{g}$.`,
        },
        {
          id: 'chem-pp-2-1-2',
          number: '2.2',
          title: 'Copper Oxides Multiple-Proportions Deduction',
          difficulty: 'Standard',
          promptTex: String.raw`Copper forms two crystalline oxides: Oxide A contains $88.82\%\;\ce{Cu}$ and $11.18\%\;\ce{O}$ by mass, whereas Oxide B contains $79.89\%\;\ce{Cu}$ and $20.11\%\;\ce{O}$. Demonstrate multiple proportions and show that if Oxide B has formula $\ce{CuO}$, Oxide A must be $\ce{Cu2O}$.`,
          hintTex: String.raw`Compute grams of $\ce{O}$ per $1.000\;\mathrm{g}\;\ce{Cu}$ for both oxides and take their ratio.`,
          solutionTex: String.raw`For Oxide A, $\dfrac{m_{\ce{O}}}{m_{\ce{Cu}}} = \dfrac{11.18}{88.82} = 0.1259\;\dfrac{\mathrm{g\;\ce{O}}}{\mathrm{g\;\ce{Cu}}}$. For Oxide B, $\dfrac{m_{\ce{O}}}{m_{\ce{Cu}}} = \dfrac{20.11}{79.89} = 0.2517\;\dfrac{\mathrm{g\;\ce{O}}}{\mathrm{g\;\ce{Cu}}}$. Since $\dfrac{0.2517}{0.1259} = 2.000$, Oxide B holds twice as many $\ce{O}$ atoms per $\ce{Cu}$ atom as Oxide A, giving $\ce{Cu2O}$ for A when B is $\ce{CuO}$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Mass Fraction (Constant Composition)',
          formulaTex: String.raw`w_A = \dfrac{m_A}{m_{\mathrm{compound}}} = \text{constant}`,
          conditionNote: String.raw`Invariant for any pure sample of a given compound.`,
        },
        {
          name: 'Multiple Proportions Ratio',
          formulaTex: String.raw`\dfrac{(m_B/m_A)_1}{(m_B/m_A)_2} = \dfrac{n_1}{n_2} \qquad (n_1, n_2 \in \mathbb{Z}^+)`,
          conditionNote: String.raw`Compares element $B$ mass per identical reference mass of element $A$.`,
        },
      ],
      commonMistakes: [
        String.raw`Comparing raw percentages of element $B$ without normalizing to a fixed reference mass of element $A$ ($1.000\;\mathrm{g}\;A$).`,
        String.raw`Confusing **constant composition** (fixed ratio inside ONE compound) with **multiple proportions** (small-integer ratio comparing TWO DIFFERENT compounds of the same elements).`,
      ],
    },
    {
      id: 'chem-2-2',
      chapterNumber: 2,
      sectionCode: '2.2',
      title: 'Electrons and Other Discoveries in Atomic Physics',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-1'],
      toolConnections: [
        {
          pageId: 'cathode-ray',
          label: 'Cathode Ray Experiment',
          context: 'Deflect electron beams with crossed E and B fields to extract e/m_e.',
        },
        {
          pageId: 'oil-drop',
          label: 'Millikan Oil Drop Experiment',
          context: 'Balance charged droplets against gravity to extract elementary charge e.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-1',
          sectionCode: '9.1',
          label: 'Stokes Drag & Lorentz ODEs',
          context: 'Balancing electric, magnetic, and viscous forces in classic subatomic experiments.',
        },
      ],
      learningObjectives: [
        String.raw`Derive J. J. Thomson's electron charge-to-mass ratio $\dfrac{e}{m_e} = \dfrac{E}{B^2 r}$ from crossed electric and magnetic deflection measurements.`,
        String.raw`Explain how Robert Millikan combined Stokes gravitational settling with electrostatic suspension to prove charge quantization ($q = n e$) and determine $e$ and $m_e$.`,
        String.raw`Distinguish cathode rays ($\beta^-$, electrons), X-rays (high-energy photons), $\alpha$ particles ($\ce{^{4}_{2}He^{2+}}$), and $\gamma$ rays by charge, mass, and field deflection.`,
      ],
      overviewTex: String.raw`Faraday's electrolysis laws hinted that electricity comes in discrete chemical packets, and late-nineteenth-century gas-discharge and radioactivity studies proved atoms possess internal charged constituents. Between $1897$ and $1909$, J. J. Thomson isolated the universal **electron** and measured $\dfrac{e}{m_e}$, while Robert Millikan measured its quantized elementary charge $e$, establishing an electron mass nearly $1836$ times lighter than the lightest atom.`,
      lectureBlocks: [
        {
          id: 'chem-2-2-thomson',
          heading: '1. Cathode Rays and Thomson’s Velocity-Selector Measurement',
          bodyTex: String.raw`In an evacuated glass tube carrying a high voltage across metal electrodes, rays emitted from the negative **cathode** travel toward the positive **anode**, bending toward positively charged plates and spinning tiny paddlewheels. Changing cathode metal or residual fill gas never altered ray deflection, proving the emitted particles (**electrons**) are universal constituents of all matter.

Applying mutually perpendicular uniform electric ($E$) and magnetic ($B$) fields exerts opposing forces $F_E = eE$ and $F_B = evB$ on electrons moving at speed $v$. Adjusting field strengths until the beam hits the screen **undeflected** yields the beam velocity directly:
\begin{equation}
eE = evB \implies v = \dfrac{E}{B}.
\end{equation}
Switching off the electric field ($E = 0$) leaves pure perpendicular magnetic Lorentz force acting as centripetal force along circular arc radius $r$:
\begin{equation}
\dfrac{m_e v^2}{r} = evB \implies \dfrac{e}{m_e} = \dfrac{v}{Br} = \dfrac{E}{B^2 r} = 1.758820 \times 10^{11}\;\mathrm{C\cdot kg^{-1}}.
\end{equation}`,
        },
        {
          id: 'chem-2-2-millikan-radiation',
          heading: '2. Millikan Oil-Drop Quantization and Natural Radioactivity',
          bodyTex: String.raw`In Robert Millikan's ($1909$) oil-drop apparatus, fine oil droplets sprayed between horizontal parallel capacitor plates separated by $d$ acquire integer excess charges $q = ne$ from ionized air. With voltage off, droplet radius $a$ and mass $m_{\mathrm{drop}} = \dfrac{4}{3}\pi a^3 \rho_{\mathrm{oil}}$ are obtained from terminal Stokes fall velocity $v_t = \dfrac{2 a^2 g (\rho_{\mathrm{oil}} - \rho_{\mathrm{air}})}{9 \eta}$. Applying voltage $V$ to suspend a droplet motionless ($F_{\mathrm{elec}} = F_{\mathrm{grav}}$) yields:
\begin{equation}
q \dfrac{V}{d} = m_{\mathrm{drop}} g \implies q = \dfrac{m_{\mathrm{drop}} g d}{V} = n e \qquad (n \in \mathbb{Z}^+).
\end{equation}
Every measured droplet charge proved an exact integer multiple of the fundamental charge $e = 1.602176634 \times 10^{-19}\;\mathrm{C}$, immediately fixing the electron mass:
\begin{equation}
m_e = \dfrac{e}{e/m_e} = 9.10938 \times 10^{-31}\;\mathrm{kg} = 5.4858 \times 10^{-4}\;\mathrm{u}.
\end{equation}

Alongside cathode rays and Wilhelm Röntgen's ($1895$) penetrating uncharged **X-rays**, Henri Becquerel ($1896$) and Marie & Pierre Curie discovered spontaneous **radioactivity**, which Ernest Rutherford resolved in a magnetic field into three radiations:
$$\begin{array}{llll}
\textbf{Radiation} & \textbf{Physical Identity} & \textbf{Charge} & \textbf{Magnetic Deflection} \\
\hline
\alpha & \ce{^{4}_{2}He^{2+}}\;\text{nuclei} & +2e & \text{Small deflection toward } (-) \\
\beta\text{ ($\beta^-$)} & \text{High-speed electrons } (e^-) & -1e & \text{Large deflection toward } (+) \\
\gamma & \text{High-energy photons} & 0 & \text{Zero deflection}
\end{array}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-2-1',
          number: 'Example 2.2.1',
          title: 'Crossed-Field Electron Velocity, Cyclotron Radius, and Energy',
          promptTex: String.raw`In a Thomson cathode-ray tube, an electron beam passes undeflected through crossed fields $E = 3.60 \times 10^4\;\mathrm{V\cdot m^{-1}}$ and $B = 6.00 \times 10^{-3}\;\mathrm{T}$. When $E$ is turned off while $B$ remains fixed, compute (a) the electron speed $v$, (b) the circular trajectory radius $r$, and (c) the kinetic energy $K$ in joules ($\mathrm{J}$) and electronvolts ($\mathrm{eV}$, where $1\;\mathrm{eV} = 1.6022 \times 10^{-19}\;\mathrm{J}$).`,
          stepsNote: String.raw`Use $\dfrac{e}{m_e} = 1.75882 \times 10^{11}\;\mathrm{C\cdot kg^{-1}}$ and $m_e = 9.1094 \times 10^{-31}\;\mathrm{kg}$.`,
          solutionTex: String.raw`\textbf{Step 1: Undeflected beam speed $v$.}
$$v = \dfrac{E}{B} = \dfrac{3.60 \times 10^4\;\mathrm{V\cdot m^{-1}}}{6.00 \times 10^{-3}\;\mathrm{T}} = 6.00 \times 10^6\;\mathrm{m\cdot s^{-1}}.$$

\textbf{Step 2: Magnetic cyclotron arc radius $r$.}
$$r = \dfrac{v}{(e/m_e)B} = \dfrac{6.00 \times 10^6\;\mathrm{m\cdot s^{-1}}}{(1.75882 \times 10^{11}\;\mathrm{C\cdot kg^{-1}})(6.00 \times 10^{-3}\;\mathrm{T})} = 5.69 \times 10^{-3}\;\mathrm{m} = 5.69\;\mathrm{mm}.$$

\textbf{Step 3: Electron kinetic energy $K$.}
$$K = \dfrac{1}{2}m_e v^2 = \dfrac{1}{2}(9.1094 \times 10^{-31}\;\mathrm{kg})(6.00 \times 10^6\;\mathrm{m\cdot s^{-1}})^2 = 1.64 \times 10^{-17}\;\mathrm{J},$$
$$K = \dfrac{1.64 \times 10^{-17}\;\mathrm{J}}{1.6022 \times 10^{-19}\;\mathrm{J\cdot eV^{-1}}} = 102\;\mathrm{eV}.$$`,
        },
        {
          id: 'chem-ex-2-2-2',
          number: 'Example 2.2.2',
          title: 'Millikan Droplet Balance & Greatest-Common-Divisor Extraction of e',
          promptTex: String.raw`(a) A spherical oil droplet ($\rho_{\mathrm{oil}} = 920\;\mathrm{kg\cdot m^{-3}}$) of radius $a = 1.20 \times 10^{-6}\;\mathrm{m}$ hangs stationary between plates spaced $d = 1.50\;\mathrm{cm}$ apart at $V = 2.04 \times 10^3\;\mathrm{V}$ ($g = 9.807\;\mathrm{m\cdot s^{-2}}$; neglect air buoyancy). Compute droplet charge $q$ and number of excess electrons $n$. (b) Across four separate droplets, charges are measured as $3.204 \times 10^{-19}$, $4.806 \times 10^{-19}$, $8.010 \times 10^{-19}$, and $1.1214 \times 10^{-18}\;\mathrm{C}$. Find $e$ and each integer $n_i$.`,
          stepsNote: String.raw`In (a), compute $m_{\mathrm{drop}} = \dfrac{4}{3}\pi a^3 \rho_{\mathrm{oil}}$ first; in (b), examine consecutive charge differences.`,
          solutionTex: String.raw`\textbf{Step 1: Droplet mass and suspended charge in (a).}
$$m_{\mathrm{drop}} = \dfrac{4}{3}\pi (1.20 \times 10^{-6}\;\mathrm{m})^3 (920\;\mathrm{kg\cdot m^{-3}}) = 6.659 \times 10^{-15}\;\mathrm{kg},$$
$$q = \dfrac{m_{\mathrm{drop}} g d}{V} = \dfrac{(6.659 \times 10^{-15}\;\mathrm{kg})(9.807\;\mathrm{m\cdot s^{-2}})(0.0150\;\mathrm{m})}{2040\;\mathrm{V}} = 4.802 \times 10^{-19}\;\mathrm{C}.$$
Dividing by $e = 1.602 \times 10^{-19}\;\mathrm{C}$ gives **$n = 3$** excess electrons!

\textbf{Step 2: Greatest common divisor across the four readings in (b).}
$$q_2 - q_1 = 4.806 \times 10^{-19} - 3.204 \times 10^{-19} = 1.602 \times 10^{-19}\;\mathrm{C},$$
$$q_3 - q_2 = 3.204 \times 10^{-19} = 2(1.602 \times 10^{-19}\;\mathrm{C}).$$
Thus $e = 1.602 \times 10^{-19}\;\mathrm{C}$ and the droplets carry $n_1 = 2$, $n_2 = 3$, $n_3 = 5$, and $n_4 = 7$ excess electrons.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-2-1',
          number: '2.3',
          title: 'Cathode-Ray Velocity and Magnetic Radius',
          difficulty: 'Standard',
          promptTex: String.raw`A cathode-ray tube balances an electron beam using $E = 2.40 \times 10^4\;\mathrm{V\cdot m^{-1}}$ and $B = 8.00 \times 10^{-3}\;\mathrm{T}$. Compute the beam speed $v$ and the circular radius $r$ when $E$ is switched off.`,
          hintTex: String.raw`Evaluate $v = \dfrac{E}{B}$, then $r = \dfrac{v}{(e/m_e)B}$.`,
          solutionTex: String.raw`$$v = \dfrac{2.40 \times 10^4}{8.00 \times 10^{-3}} = 3.00 \times 10^6\;\mathrm{m\cdot s^{-1}}, \qquad r = \dfrac{3.00 \times 10^6}{(1.75882 \times 10^{11})(8.00 \times 10^{-3})} = 2.13 \times 10^{-3}\;\mathrm{m} = 2.13\;\mathrm{mm}.$$`,
        },
        {
          id: 'chem-pp-2-2-2',
          number: '2.4',
          title: 'Inferring Elementary Charge from Fractional Droplet Trials',
          difficulty: 'Foundational',
          promptTex: String.raw`Four oil droplets yield charges $3.20 \times 10^{-19}\;\mathrm{C}$, $6.41 \times 10^{-19}\;\mathrm{C}$, $9.61 \times 10^{-19}\;\mathrm{C}$, and $1.28 \times 10^{-18}\;\mathrm{C}$. Could you prove from these four values alone that $e = 1.60 \times 10^{-19}\;\mathrm{C}$ rather than $3.20 \times 10^{-19}\;\mathrm{C}$? Explain carefully.`,
          hintTex: String.raw`Check the greatest common divisor of $\{2, 4, 6, 8\}$ vs. odd multiples.`,
          solutionTex: String.raw`No! Those four readings are all even multiples ($1, 2, 3, 4$) of $3.20 \times 10^{-19}\;\mathrm{C}$. Proving $e = 1.60 \times 10^{-19}\;\mathrm{C}$ requires measuring an odd-multiple droplet (such as $n = 3$ or $n = 5$, i.e. $4.81 \times 10^{-19}\;\mathrm{C}$ or $8.01 \times 10^{-19}\;\mathrm{C}$) or acquiring a large statistical dataset spanning many consecutive integers.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Thomson Specific Charge',
          formulaTex: String.raw`\dfrac{e}{m_e} = \dfrac{E}{B^2 r} = 1.758820 \times 10^{11}\;\mathrm{C\cdot kg^{-1}}`,
          conditionNote: String.raw`Crossed $E, B$ velocity selector ($v = E/B$) followed by pure $B$ circular deflection.`,
        },
        {
          name: 'Millikan Quantized Droplet Balance',
          formulaTex: String.raw`q = \dfrac{m_{\mathrm{drop}} g d}{V} = n e \qquad \left(e = 1.602176634 \times 10^{-19}\;\mathrm{C}\right)`,
          conditionNote: String.raw`Requires balancing electrostatic force upward against gravity downward.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming the smallest single measured droplet charge in a small table equals $e$ without checking whether it is already $2e$ or $3e$; always extract the greatest common divisor across many droplets.`,
        String.raw`Confusing Thomson's measurement of $\dfrac{e}{m_e}$ with independent knowledge of $m_e$ (neither $e$ nor $m_e$ was known separately until Millikan measured $e$).`,
      ],
    },
    {
      id: 'chem-2-3',
      chapterNumber: 2,
      sectionCode: '2.3',
      title: 'The Nuclear Atom',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-2'],
      toolConnections: [
        {
          pageId: 'gold-foil',
          label: 'Gold Foil Experiment',
          context: 'Compare Thomson plum-pudding vs. Rutherford nuclear Coulomb α-backscattering.',
        },
      ],
      mathConnections: [
        {
          sectionId: '6-3',
          sectionCode: '6.3',
          label: 'Spherical Cross-Sections',
          context: 'Solid-angle Rutherford scattering differential distribution.',
        },
      ],
      learningObjectives: [
        String.raw`Contrast J. J. Thomson's diffuse "plum-pudding" model against Ernest Rutherford's nuclear model using the Geiger–Marsden $\alpha$-scattering experiment.`,
        String.raw`Use Rutherford's scattering law ($N(\theta) \propto \sin^{-4}(\theta/2)$) and head-on Coulomb energy conservation to bound nuclear radius ($r_{\mathrm{nuc}} \sim 10^{-15}\;\mathrm{m}$ vs. $r_{\mathrm{atom}} \sim 10^{-10}\;\mathrm{m}$).`,
        String.raw`Explain how Rutherford identified the **proton** and how James Chadwick ($1932$) discovered the **neutron** using elastic recoil kinematics.`,
      ],
      overviewTex: String.raw`Once electrons were shown to be light, negatively charged particles, physicists needed a structural picture explaining how neutral atoms balance positive charge and mass. In $1909\text{–}1911$, Geiger, Marsden, and Rutherford fired energetic $\alpha$ particles through ultra-thin gold foil and observed occasional dramatic $>90^\circ$ rebounds, proving that $>99.95\%$ of atomic mass and all positive charge sit compressed inside a femtometer-scale **nucleus**.`,
      lectureBlocks: [
        {
          id: 'chem-2-3-rutherford-scattering',
          heading: '1. Rutherford–Geiger–Marsden Alpha Scattering and Nuclear Scale',
          bodyTex: String.raw`Under Thomson's diffuse "plum-pudding" model, positive charge spread across an atomic radius $R_{\mathrm{atom}} \sim 10^{-10}\;\mathrm{m}$ could exert only weak electric fields, deflecting massive $5.5\;\mathrm{MeV}$ $\alpha$ particles ($\ce{^{4}_{2}He^{2+}}$) by tiny fractions of a degree. Instead, Hans Geiger and Ernest Marsden observed that while $\sim 99.99\%$ of $\alpha$ particles passed nearly straight through gold foil, roughly $1$ in $20000$ bounced backward past $90^\circ$!

Modeling the nucleus as a point-like positive charge $+Z e$ interacting via Coulomb repulsion $F(r) = \dfrac{z_\alpha Z e^2}{4\pi \varepsilon_0 r^2}$ ($z_\alpha = 2$) predicts the exact relationship between impact parameter $b$ and scattering angle $\theta$, as well as the celebrated **Rutherford differential scattering law**:
\begin{equation}
b = \dfrac{z_\alpha Z e^2}{8\pi \varepsilon_0 K_\alpha}\,\cot\!\left(\dfrac{\theta}{2}\right), \qquad N(\theta) \propto \dfrac{Z^2}{K_\alpha^2\,\sin^{4}\!\left(\dfrac{\theta}{2}\right)}.
\end{equation}
For a direct head-on collision ($\theta = 180^\circ$, $b = 0$), equating initial kinetic energy $K_\alpha$ to electrostatic potential energy bounds the **distance of closest approach** $r_{\min}$:
\begin{equation}
K_\alpha = \dfrac{z_\alpha Z e^2}{4\pi \varepsilon_0 r_{\min}} \implies r_{\min} = \dfrac{z_\alpha Z e^2}{4\pi \varepsilon_0 K_\alpha}.
\end{equation}
Nuclear radii scale across mass number $A$ approximately as $R_{\mathrm{nuc}} \approx R_0 A^{1/3}$ ($R_0 \approx 1.25\;\mathrm{fm} = 1.25 \times 10^{-15}\;\mathrm{m}$), roughly $10^{4}\text{–}10^{5}$ times smaller in diameter than the surrounding electron cloud ($r_{\mathrm{atom}} \sim 10^{-10}\;\mathrm{m}$), giving nuclear matter an extraordinary density near $2 \times 10^{14}\;\mathrm{g\cdot cm^{-3}}$.`,
        },
        {
          id: 'chem-2-3-protons-neutrons',
          heading: '2. Discovery of Protons and Neutrons',
          bodyTex: String.raw`In $1919$, Rutherford observed that $\alpha$ bombardment of nitrogen ejected positively charged hydrogen nuclei (**protons**, $p^+$). However, heavy nuclei weighed roughly twice as much as their positive charge $Z$ alone could explain ($\ce{^{4}_{2}He}$ had charge $+2e$ but mass $\approx 4m_p$).

In $1932$, James Chadwick bombarded beryllium with $\alpha$ particles ($\ce{^{9}_{4}Be + ^{4}_{2}He -> ^{12}_{6}C + ^{1}_{0}n}$), producing uncharged penetrating radiation that knocked protons out of paraffin wax cleanly at high speed while imparting far less velocity to heavier nitrogen nuclei. By one-dimensional elastic collision kinematics against a stationary target of mass $m_T$, the target's recoil speed and fractional kinetic energy transfer are:
\begin{equation}
v_T = \dfrac{2 m_n}{m_n + m_T}\,v_n, \qquad \dfrac{K_T}{K_n} = \dfrac{4 m_n m_T}{(m_n + m_T)^2}.
\end{equation}
Matching both $\mathrm{H}$ ($m_T = m_p$) and $\mathrm{N}$ ($m_T \approx 14 m_p$) recoil energies simultaneously required an uncharged particle of mass $m_n \approx m_p$: the **neutron**!

$$\begin{array}{lllll}
\textbf{Particle} & \textbf{Symbol} & \textbf{Charge ($e$)} & \textbf{Mass ($\mathrm{kg}$)} & \textbf{Mass ($\mathrm{u}$)} \\
\hline
\text{Proton} & p^+\;(\ce{^{1}_{1}H^+}) & +1 & 1.67262 \times 10^{-27} & 1.007276 \\
\text{Neutron} & n^0\;(\ce{^{1}_{0}n}) & 0 & 1.67493 \times 10^{-27} & 1.008665 \\
\text{Electron} & e^- & -1 & 9.10938 \times 10^{-31} & 0.0005486
\end{array}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-3-1',
          number: 'Example 2.3.1',
          title: 'Nuclear Volume Fraction and Nuclear Density of Gold-197',
          promptTex: String.raw`A neutral gold atom ($\ce{^{197}_{79}Au}$, atomic mass $196.97\;\mathrm{u}$) has metallic atomic radius $r_{\mathrm{atom}} = 144\;\mathrm{pm}$ and nuclear radius $r_{\mathrm{nuc}} \approx R_0 A^{1/3}$ with $R_0 = 1.25\;\mathrm{fm}$. Calculate (a) the fraction of atomic volume occupied by the nucleus and (b) the density of the gold nucleus in $\mathrm{g\cdot cm^{-3}}$ ($1\;\mathrm{u} = 1.66054 \times 10^{-24}\;\mathrm{g}$).`,
          stepsNote: String.raw`Compute $r_{\mathrm{nuc}}$ in $\mathrm{fm}$ first, then take $\left(\dfrac{r_{\mathrm{nuc}}}{r_{\mathrm{atom}}}\right)^3$ cleanly via matched SI meters.`,
          solutionTex: String.raw`\textbf{Step 1: Nuclear radius and atomic volume fraction.}
$$r_{\mathrm{nuc}} = (1.25\;\mathrm{fm})(197)^{1/3} = (1.25)(5.8186) = 7.27\;\mathrm{fm} = 7.27 \times 10^{-15}\;\mathrm{m}.$$
Comparing against $r_{\mathrm{atom}} = 144\;\mathrm{pm} = 144 \times 10^{-12}\;\mathrm{m}$:
$$\dfrac{V_{\mathrm{nuc}}}{V_{\mathrm{atom}}} = \left(\dfrac{7.27 \times 10^{-15}\;\mathrm{m}}{144 \times 10^{-12}\;\mathrm{m}}\right)^3 = \left(5.05 \times 10^{-5}\right)^3 = 1.29 \times 10^{-13}.$$

\textbf{Step 2: Nuclear density.}
Nuclear mass $m_{\mathrm{nuc}} \approx 196.97\;\mathrm{u} \times 1.66054 \times 10^{-24}\;\mathrm{g\cdot u^{-1}} = 3.271 \times 10^{-22}\;\mathrm{g}$, and nuclear volume $V_{\mathrm{nuc}} = \dfrac{4}{3}\pi (7.27 \times 10^{-13}\;\mathrm{cm})^3 = 1.61 \times 10^{-36}\;\mathrm{cm^3}$:
$$\rho_{\mathrm{nuc}} = \dfrac{3.271 \times 10^{-22}\;\mathrm{g}}{1.61 \times 10^{-36}\;\mathrm{cm^3}} = 2.03 \times 10^{14}\;\mathrm{g\cdot cm^{-3}}.$$`,
        },
        {
          id: 'chem-ex-2-3-2',
          number: 'Example 2.3.2',
          title: 'Head-On Alpha Distance of Closest Approach to a Gold Nucleus',
          promptTex: String.raw`An $\alpha$ particle ($z_\alpha = 2$) with kinetic energy $K_\alpha = 5.50\;\mathrm{MeV}$ ($8.812 \times 10^{-13}\;\mathrm{J}$) approaches a stationary gold nucleus ($Z = 79$) head-on ($b = 0$). Compute the distance of closest approach $r_{\min}$ and verify whether it stays outside the gold nuclear surface ($r_{\mathrm{nuc}} = 7.27\;\mathrm{fm}$).`,
          stepsNote: String.raw`Use $\dfrac{1}{4\pi\varepsilon_0} = 8.98755 \times 10^9\;\mathrm{N\cdot m^2\cdot C^{-2}}$ and $e = 1.60218 \times 10^{-19}\;\mathrm{C}$.`,
          solutionTex: String.raw`\textbf{Step 1: Equate initial kinetic energy to Coulomb repulsion at turning point $r_{\min}$.}
$$r_{\min} = \dfrac{z_\alpha Z e^2}{4\pi\varepsilon_0 K_\alpha} = \dfrac{(2)(79)(1.60218 \times 10^{-19}\;\mathrm{C})^2(8.98755 \times 10^9\;\mathrm{N\cdot m^2\cdot C^{-2}})}{8.812 \times 10^{-13}\;\mathrm{J}}$$
$$r_{\min} = 4.14 \times 10^{-14}\;\mathrm{m} = 41.4\;\mathrm{fm}.$$
Because $41.4\;\mathrm{fm} > 7.27\;\mathrm{fm}$, $5.50\;\mathrm{MeV}$ $\alpha$ particles turn around strictly outside the nuclear strong-force boundary, ensuring pure Rutherford Coulomb scattering!`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-3-1',
          number: '2.5',
          title: 'Rutherford Scattering Intensity Ratio Across Angles',
          difficulty: 'Standard',
          promptTex: String.raw`Using Rutherford's $\sin^{-4}(\theta/2)$ scaling at fixed foil thickness and beam energy, calculate the ratio of scattered $\alpha$ counts detected at $\theta_2 = 90^\circ$ relative to $\theta_1 = 30^\circ$.`,
          hintTex: String.raw`Evaluate $\dfrac{N(90^\circ)}{N(30^\circ)} = \left[\dfrac{\sin(15^\circ)}{\sin(45^\circ)}\right]^4$.`,
          solutionTex: String.raw`$$\dfrac{N(90^\circ)}{N(30^\circ)} = \dfrac{\sin^4(15^\circ)}{\sin^4(45^\circ)} = \left(\dfrac{0.25882}{0.70711}\right)^4 = (0.36603)^4 = 0.01795 = 1.80 \times 10^{-2}.$$
Roughly $56$ times fewer $\alpha$ particles scatter to $90^\circ$ than to $30^\circ$.`,
        },
        {
          id: 'chem-pp-2-3-2',
          number: '2.6',
          title: 'Chadwick Neutron Elastic Recoil Efficiency',
          difficulty: 'Derivation',
          promptTex: String.raw`In a head-on elastic collision of a neutron (mass $m_n$) with a stationary target nucleus of mass $m_T$, show that the fraction of kinetic energy transferred is $\dfrac{K_T}{K_n} = \dfrac{4 m_n m_T}{(m_n + m_T)^2}$, and evaluate it for a proton target ($m_T \approx m_n$) vs. a nitrogen-14 nucleus ($m_T \approx 14 m_n$).`,
          hintTex: String.raw`Substitute $v_T = \dfrac{2 m_n}{m_n + m_T}v_n$ into $\dfrac{\dfrac{1}{2} m_T v_T^2}{\dfrac{1}{2} m_n v_n^2}$.`,
          solutionTex: String.raw`$$\dfrac{K_T}{K_n} = \dfrac{m_T}{m_n}\left(\dfrac{2 m_n}{m_n + m_T}\right)^2 = \dfrac{4 m_n m_T}{(m_n + m_T)^2}.$$
For hydrogen ($m_T = m_n$), $\dfrac{K_p}{K_n} = \dfrac{4}{4} = 1.00$ ($100\%$ energy transfer!). For nitrogen ($m_T = 14 m_n$), $\dfrac{K_{\ce{N}}}{K_n} = \dfrac{4(14)}{15^2} = \dfrac{56}{225} = 0.249$ ($24.9\%$).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Rutherford Differential Scattering Scaling',
          formulaTex: String.raw`N(\theta) \propto \dfrac{Z^2}{K_\alpha^2\,\sin^4(\theta/2)}, \qquad r_{\min} = \dfrac{z_\alpha Z e^2}{4\pi \varepsilon_0 K_\alpha}`,
          conditionNote: String.raw`Valid when $r_{\min} > R_{\mathrm{nuc}}$ (pure point-charge Coulomb scattering).`,
        },
        {
          name: 'Empirical Nuclear Radius Scaling',
          formulaTex: String.raw`R_{\mathrm{nuc}} \approx R_0 A^{1/3} \qquad (R_0 \approx 1.25\;\mathrm{fm})`,
          conditionNote: String.raw`Implies nearly constant nuclear matter density $\rho_{\mathrm{nuc}} \sim 2 \times 10^{14}\;\mathrm{g\cdot cm^{-3}}$ across elements.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing **atomic radius** ($\sim 10^{-10}\;\mathrm{m} = 100\;\mathrm{pm}$) with **nuclear radius** ($\sim 10^{-15}\;\mathrm{m} = 1\;\mathrm{fm}$): the nucleus is $10^{5}$ times smaller linearly and $10^{15}$ times smaller in volume!`,
        String.raw`Forgetting the half-angle factor $\dfrac{\theta}{2}$ inside Rutherford's $\sin^{-4}\!\left(\dfrac{\theta}{2}\right)$ distribution.`,
      ],
    },
    {
      id: 'chem-2-4',
      chapterNumber: 2,
      sectionCode: '2.4',
      title: 'Chemical Elements, Atomic Number, Mass Number, and Isotopes',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-2-3'],
      learningObjectives: [
        String.raw`Interpret standard nuclide notation $\ce{^{A}_{Z}X^{q}}$ to extract proton count ($Z$), neutron count ($N = A - Z$), and electron count ($Z - q$).`,
        String.raw`Distinguish **isotopes** (same $Z$, different $N$), **isobars** (same $A$, different $Z$), **isotones** (same $N$), and **isoelectronic** species (identical $n_{e^-}$).`,
        String.raw`Apply magnetic-sector mass spectrometry optics ($r = \dfrac{1}{B}\sqrt{\dfrac{2 m V}{q}}$) to explain how isotopes are separated by mass-to-charge ratio.`,
      ],
      overviewTex: String.raw`Henry Moseley ($1913$) proved that every element's chemical identity corresponds to a unique positive nuclear charge $Z$ (**atomic number**), rather than atomic weight. Atoms sharing identical $Z$ but differing in neutron count $N = A - Z$ are **isotopes** that behave nearly identically in chemical reactions yet separate cleanly inside magnetic mass spectrometers.`,
      lectureBlocks: [
        {
          id: 'chem-2-4-nuclide-notation',
          heading: '1. Nuclide Notation, Ions, and Nuclear Families',
          bodyTex: String.raw`Every nuclear and ionic species is specified unambiguously by $\ce{^{A}_{Z}X^{q}}$, where $Z$ is the **atomic number** (proton count), $A = Z + N$ is the **mass number** (total nucleons), and $q$ is the net ionic charge in elementary units $e$:
\begin{equation}
n_{p^+} = Z, \qquad n_{n^0} = A - Z, \qquad n_{e^-} = Z - q.
\end{equation}
Cations ($q > 0$) form by *removing* electrons ($n_{e^-} < Z$); anions ($q < 0$) form by *adding* electrons ($n_{e^-} > Z$). Chemical identity never changes when adding or removing electrons or neutrons. Comparing pairs of nuclides or ions defines four standard classifications:
\begin{itemize}
\item **Isotopes:** Identical atomic number $Z$, different $A$ and $N$ (e.g., $\ce{^{12}_{6}C}, \ce{^{13}_{6}C}, \ce{^{14}_{6}C}$).
\item **Isobars:** Identical mass number $A$, different $Z$ (e.g., $\ce{^{40}_{18}Ar}$ and $\ce{^{40}_{20}Ca}$).
\item **Isotones:** Identical neutron count $N = A - Z$ (e.g., $\ce{^{14}_{6}C}$ and $\ce{^{16}_{8}O}$, both with $N = 8$).
\item **Isoelectronic series:** Identical total electron count $n_{e^-}$ (e.g., $\ce{S^{2-}}, \ce{Cl^-}, \ce{Ar}, \ce{K^+}, \ce{Ca^{2+}}$, all holding $18\;e^-$).
\end{itemize}`,
        },
        {
          id: 'chem-2-4-mass-spec',
          heading: '2. Mass Spectrometry and Isotope Separation Optics',
          bodyTex: String.raw`Francis Aston's ($1919$) **mass spectrometer** ionizes a vaporized sample (typically to charge $q = +e$), accelerates ions through an electric potential difference $V$ to kinetic energy $\dfrac{1}{2}mv^2 = qV$, and bends them through a perpendicular magnetic field $B$:
\begin{equation}
\dfrac{m v^2}{r} = q v B \implies r = \dfrac{m v}{q B} = \dfrac{1}{B}\sqrt{\dfrac{2 m V}{q}}.
\end{equation}
At fixed accelerating voltage $V$, magnetic field $B$, and charge $q$, circular deflection radius scales strictly as the square root of isotopic mass:
\begin{equation}
\dfrac{r_2}{r_1} = \sqrt{\dfrac{m_2}{m_1}},
\end{equation}
allowing heavy isotopes to strike the detector farther from the slit than lighter isotopes ($r_2 > r_1$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-4-1',
          number: 'Example 2.4.1',
          title: 'Subatomic Census and Classification Across Nuclides and Ions',
          promptTex: String.raw`Determine the counts of protons, neutrons, and electrons in (a) $\ce{^{56}_{26}Fe^{3+}}$, (b) $\ce{^{80}_{35}Br^-}$, (c) $\ce{^{40}_{20}Ca^{2+}}$, (d) $\ce{^{40}_{18}Ar}$, and (e) $\ce{^{31}_{15}P^{3-}}$. Identify any isobaric pairs and isoelectronic members.`,
          stepsNote: String.raw`Watch the sign of $q$ in $n_{e^-} = Z - q$: subtracting a negative charge *adds* electrons.`,
          solutionTex: String.raw`\textbf{Step 1: Subatomic particle counts.}
$$\begin{array}{lccc}
\textbf{Species} & \mathbf{p^+\;(Z)} & \mathbf{n^0\;(A-Z)} & \mathbf{e^-\;(Z-q)} \\
\hline
\ce{^{56}_{26}Fe^{3+}} & 26 & 30 & 26 - (+3) = 23 \\
\ce{^{80}_{35}Br^-} & 35 & 45 & 35 - (-1) = 36 \\
\ce{^{40}_{20}Ca^{2+}} & 20 & 20 & 20 - (+2) = 18 \\
\ce{^{40}_{18}Ar} & 18 & 22 & 18 - 0 = 18 \\
\ce{^{31}_{15}P^{3-}} & 15 & 16 & 15 - (-3) = 18
\end{array}$$

\textbf{Step 2: Structural classifications.}
$\ce{^{40}_{20}Ca^{2+}}$ and $\ce{^{40}_{18}Ar}$ share mass number $A = 40$ (**isobars**), while $\ce{^{40}_{20}Ca^{2+}}$, $\ce{^{40}_{18}Ar}$, and $\ce{^{31}_{15}P^{3-}}$ all contain $18$ electrons (**isoelectronic**).`,
        },
        {
          id: 'chem-ex-2-4-2',
          number: 'Example 2.4.2',
          title: 'Mass-Spectrometric Resolution of Neon-20 and Neon-22 Ions',
          promptTex: String.raw`Singly charged neon ions ($\ce{^{20}Ne^+}$, $m_{20} = 19.9924\;\mathrm{u}$ and $\ce{^{22}Ne^+}$, $m_{22} = 21.9914\;\mathrm{u}$) are accelerated through $V = 2.00\;\mathrm{kV}$ and deflected through $180^\circ$ inside a uniform magnetic field $B = 0.250\;\mathrm{T}$. Compute the path radii $r_{20}$ and $r_{22}$ and the spatial peak separation $\Delta d = 2(r_{22} - r_{20})$ at the collector plate ($1\;\mathrm{u} = 1.66054 \times 10^{-27}\;\mathrm{kg}$).`,
          stepsNote: String.raw`Compute $r_{20}$ in meters via SI constants, then use $r_{22} = r_{20}\sqrt{\dfrac{m_{22}}{m_{20}}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Radius of $\ce{^{20}Ne^+}$.}
Converting $m_{20} = (19.9924)(1.66054 \times 10^{-27}) = 3.3198 \times 10^{-26}\;\mathrm{kg}$ and $q = e = 1.60218 \times 10^{-19}\;\mathrm{C}$:
$$r_{20} = \dfrac{1}{0.250}\sqrt{\dfrac{2(3.3198 \times 10^{-26})(2000)}{1.60218 \times 10^{-19}}} = 4.00\sqrt{8.288 \times 10^{-4}} = 0.1152\;\mathrm{m} = 11.52\;\mathrm{cm}.$$

\textbf{Step 2: Radius of $\ce{^{22}Ne^+}$ and $180^\circ$ detector spacing.}
$$r_{22} = 11.52\;\mathrm{cm} \times \sqrt{\dfrac{21.9914}{19.9924}} = 12.08\;\mathrm{cm}, \qquad \Delta d = 2(12.08 - 11.52) = 1.12\;\mathrm{cm}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-4-1',
          number: '2.7',
          title: 'Nuclide Symbol Reconstruction',
          difficulty: 'Foundational',
          promptTex: String.raw`Write the complete nuclide symbol $\ce{^{A}_{Z}X^{q}}$ for a species containing $34$ protons, $45$ neutrons, and $36$ electrons.`,
          hintTex: String.raw`$Z = 34$ identifies selenium ($\ce{Se}$); net charge equals $p^+ - e^-$.`,
          solutionTex: String.raw`Atomic number $Z = 34$ gives selenium ($\ce{Se}$), mass number $A = 34 + 45 = 79$, and net charge $q = 34 - 36 = -2$, yielding **$\ce{^{79}_{34}Se^{2-}}$**.`,
        },
        {
          id: 'chem-pp-2-4-2',
          number: '2.8',
          title: 'Mass-Spectrometer Separation of Uranium Hexafluoride Isotopologues',
          difficulty: 'Standard',
          promptTex: String.raw`Compare the magnetic deflection radii of $\ce{^{235}UF6^+}$ ($m_1 = 349.034\;\mathrm{u}$) and $\ce{^{238}UF6^+}$ ($m_2 = 352.041\;\mathrm{u}$) accelerated through identical $V$ and $B$. By what percentage does $r_2$ exceed $r_1$?`,
          hintTex: String.raw`Evaluate $\left(\sqrt{\dfrac{m_2}{m_1}} - 1\right) \times 100\%$.`,
          solutionTex: String.raw`$$\dfrac{r_2}{r_1} = \sqrt{\dfrac{352.041}{349.034}} = 1.00430 \implies \text{radius separation} = +0.430\%.$$
This tiny $0.43\%$ radius shift demonstrates why electromagnetic calutrons required immense collector resolution.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Nuclide Subatomic Accounting',
          formulaTex: String.raw`n_{p^+} = Z, \qquad n_{n^0} = A - Z, \qquad n_{e^-} = Z - q`,
          conditionNote: String.raw`Applies to any neutral atom ($q = 0$), cation ($q > 0$), or anion ($q < 0$).`,
        },
        {
          name: 'Magnetic-Sector Mass Spectrometer Radius',
          formulaTex: String.raw`r = \dfrac{1}{B}\sqrt{\dfrac{2 m V}{q}} \implies \dfrac{r_2}{r_1} = \sqrt{\dfrac{m_2}{m_1}} \quad (\text{fixed } V, B, q)`,
          conditionNote: String.raw`Heavier isotopes sweep larger circular arcs in a uniform magnetic field.`,
        },
      ],
      commonMistakes: [
        String.raw`Adding charge $q$ to $Z$ instead of subtracting $q$ when counting electrons on a cation (e.g., $\ce{Fe^{3+}}$ has $26 - 3 = 23$ electrons, not $29$).`,
        String.raw`Thinking isotopes of the same element occupy different positions on the periodic table or undergo completely different chemical stoichiometry.`,
      ],
    },
    {
      id: 'chem-2-5',
      chapterNumber: 2,
      sectionCode: '2.5',
      title: 'Atomic Masses and Isotopic Abundance Analysis',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-4'],
      mathConnections: [
        {
          sectionId: '16-2',
          sectionCode: '16.2',
          label: 'Weighted Expectation Values',
          context: 'Average atomic weight as an abundance-weighted discrete probability mean.',
        },
      ],
      learningObjectives: [
        String.raw`Define the **unified atomic mass unit** ($\mathrm{u}$ or $\mathrm{Da}$) using $\ce{^{12}C} \equiv 12\;\mathrm{u}$ exactly and explain why nuclidic masses differ slightly from mass numbers $A$.`,
        String.raw`Compute standard atomic weight $A_r = \sum_i f_i m_i$ from multi-isotope data and invert $A_r$ for two-isotope fractional abundances.`,
        String.raw`Predict relative **molecular mass-spectrum** isotopologue intensities (such as $\ce{Cl2}$ or $\ce{CH2Br2}$) via binomial expansion.`,
      ],
      overviewTex: String.raw`Because individual atoms are far too light for analytical balances, chemists measure masses on a relative scale anchored to carbon-$12$ ($\ce{^{12}C} \equiv 12\;\mathrm{u}$ exactly). Every macroscopic sample of an element blends its stable isotopes according to terrestrial natural abundances, so periodic-table atomic weights represent **abundance-weighted means** across isotopes rather than single integer mass numbers.`,
      lectureBlocks: [
        {
          id: 'chem-2-5-atomic-mass-scale',
          heading: '1. The Carbon-12 Scale and Abundance-Weighted Atomic Weights',
          bodyTex: String.raw`By international convention, one **unified atomic mass unit** ($1\;\mathrm{u} \equiv 1\;\mathrm{Da}$) equals exactly one-twelfth the mass of a single unbound neutral $\ce{^{12}C}$ atom at rest:
\begin{equation}
m(\ce{^{12}C}) \equiv 12\;\mathrm{u} \text{ (exact)}, \qquad 1\;\mathrm{u} = 1.66053907 \times 10^{-27}\;\mathrm{kg}.
\end{equation}
Other isotopes do *not* have exact integer masses in $\mathrm{u}$ (for example, $m(\ce{^{35}Cl}) = 34.96885\;\mathrm{u}$) because nuclear binding energy slightly alters mass via Einstein's $\Delta E = \Delta m c^2$ (**mass defect**). Given isotopes of masses $m_1, m_2, \dots, m_k$ and fractional natural abundances $f_i = \dfrac{\%\;\text{abundance}_i}{100\%}$ ($\sum_i f_i = 1$), the average atomic mass is the weighted expectation value:
\begin{equation}
A_r(X) = \sum_{i=1}^{k} f_i m_i.
\end{equation}`,
        },
        {
          id: 'chem-2-5-isotopologues',
          heading: '2. Molecular Isotopologue Envelope Statistics',
          bodyTex: String.raw`When a polyatomic molecule contains atoms drawn independently from natural isotopic pools, mass spectrometry resolves distinct **isotopologues** whose relative peak intensities obey the binomial (or multinomial) theorem. For example, natural chlorine consists of $p = f(\ce{^{35}Cl}) = 0.7576$ and $q = f(\ce{^{37}Cl}) = 0.2424$, so gaseous $\ce{Cl2}$ exhibits three molecular peaks at $m/z \approx 70, 72, 74$ given by expanding $(p + q)^2$:
\begin{equation}
(p + q)^2 = \underbrace{p^2}_{\ce{^{35}Cl2}\;(m/z\;70)} + \underbrace{2pq}_{\ce{^{35}Cl^{37}Cl}\;(m/z\;72)} + \underbrace{q^2}_{\ce{^{37}Cl2}\;(m/z\;74)}.
\end{equation}
Notice the combinatorial factor of **$2$** on the mixed peak ($\ce{^{35}Cl-^{37}Cl}$ plus $\ce{^{37}Cl-^{35}Cl}$), creating the famous $9:6:1$ chlorine fingerprint!`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-5-1',
          number: 'Example 2.5.1',
          title: 'Extracting Natural Isotope Abundances of Boron and Bromine',
          promptTex: String.raw`(a) Naturally occurring boron has standard atomic weight $A_r(\ce{B}) = 10.811\;\mathrm{u}$ from $\ce{^{10}B}$ ($m_{10} = 10.0129\;\mathrm{u}$) and $\ce{^{11}B}$ ($m_{11} = 11.0093\;\mathrm{u}$). Find both percent abundances. (b) Repeat for bromine ($A_r(\ce{Br}) = 79.904\;\mathrm{u}$) using $\ce{^{79}Br}$ ($m_{79} = 78.9183\;\mathrm{u}$) and $\ce{^{81}Br}$ ($m_{81} = 80.9163\;\mathrm{u}$).`,
          stepsNote: String.raw`For any two-isotope mixture, let $f_1 = x$ and $f_2 = 1 - x$, giving $x = \dfrac{m_2 - A_r}{m_2 - m_1}$.`,
          solutionTex: String.raw`\textbf{Step 1: Boron isotope fractions.}
$$10.0129\,x + 11.0093(1 - x) = 10.811 \implies x = \dfrac{11.0093 - 10.811}{11.0093 - 10.0129} = \dfrac{0.1983}{0.9964} = 0.1990.$$
Thus boron is **$19.9\%\;\ce{^{10}B}$** and **$80.1\%\;\ce{^{11}B}$**.

\textbf{Step 2: Bromine isotope fractions.}
$$x = \dfrac{80.9163 - 79.904}{80.9163 - 78.9183} = \dfrac{1.0123}{1.9980} = 0.5067.$$
Thus natural bromine is **$50.67\%\;\ce{^{79}Br}$** and **$49.33\%\;\ce{^{81}Br}$** (nearly $50:50$!).`,
        },
        {
          id: 'chem-ex-2-5-2',
          number: 'Example 2.5.2',
          title: 'Three-Isotope Magnesium Average Mass & Cl2 Peak Intensities',
          promptTex: String.raw`(a) Magnesium has three stable isotopes: $\ce{^{24}Mg}$ ($23.9850\;\mathrm{u}$, $78.99\%$), $\ce{^{25}Mg}$ ($24.9858\;\mathrm{u}$, $10.00\%$), and $\ce{^{26}Mg}$ ($25.9826\;\mathrm{u}$, $11.01\%$). Compute $A_r(\ce{Mg})$. (b) Compute the exact fractional probabilities and base-peak normalized intensities ($100$ for tallest peak) of the $m/z = 70, 72, 74$ peaks of $\ce{Cl2}$ using $f(\ce{^{35}Cl}) = 0.7576$ and $f(\ce{^{37}Cl}) = 0.2424$.`,
          stepsNote: String.raw`In (a), convert each percentage to fractional decimal $f_i$ before multiplying; in (b), apply $(p+q)^2$.`,
          solutionTex: String.raw`\textbf{Step 1: Weighted atomic mass of $\ce{Mg}$.}
$$A_r(\ce{Mg}) = (0.7899)(23.9850) + (0.1000)(24.9858) + (0.1101)(25.9826)$$
$$= 18.9458 + 2.4986 + 2.8607 = 24.305\;\mathrm{u}.$$

\textbf{Step 2: $\ce{Cl2}$ isotopologue spectrum.}
$$P(70) = (0.7576)^2 = 0.5740, \qquad P(72) = 2(0.7576)(0.2424) = 0.3673, \qquad P(74) = (0.2424)^2 = 0.0588.$$
Normalizing to $P(70) \to 100.0$ gives relative peak heights **$100.0 : 64.0 : 10.2$**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-5-1',
          number: '2.9',
          title: 'Two-Isotope Gallium Abundance Calculation',
          difficulty: 'Foundational',
          promptTex: String.raw`Natural gallium ($A_r(\ce{Ga}) = 69.723\;\mathrm{u}$) consists solely of $\ce{^{69}Ga}$ ($68.9256\;\mathrm{u}$) and $\ce{^{71}Ga}$ ($70.9247\;\mathrm{u}$). Calculate the natural percentage abundance of each isotope.`,
          hintTex: String.raw`Set $f_{69} = x$ and $f_{71} = 1 - x$ in $A_r = x m_{69} + (1 - x) m_{71}$.`,
          solutionTex: String.raw`$$x = \dfrac{70.9247 - 69.723}{70.9247 - 68.9256} = \dfrac{1.2017}{1.9991} = 0.6011.$$
Hence natural gallium contains **$60.11\%\;\ce{^{69}Ga}$** and **$39.89\%\;\ce{^{71}Ga}$**.`,
        },
        {
          id: 'chem-pp-2-5-2',
          number: '2.10',
          title: 'Isotopologue Fingerprint of Dibromomethane',
          difficulty: 'Standard',
          promptTex: String.raw`Assuming $\ce{^{12}C}$ ($100\%$) and $\ce{^{1}H}$ ($100\%$) with $f(\ce{^{79}Br}) = 0.5069$ and $f(\ce{^{81}Br}) = 0.4931$, compute the relative molecular ion peak intensities at $m/z = 172$, $174$, and $176$ for $\ce{CH2Br2}$.`,
          hintTex: String.raw`Expand $(p + q)^2$ for the two bromine positions in $\ce{CH2Br2}$.`,
          solutionTex: String.raw`$$P(172) = (0.5069)^2 = 0.2569, \qquad P(174) = 2(0.5069)(0.4931) = 0.4999, \qquad P(176) = (0.4931)^2 = 0.2431.$$
Notice the clean symmetric **$1 : 2 : 1$** triplet pattern characteristic of any dibromo compound!`,
        },
      ],
      formulaSheet: [
        {
          name: 'Average Atomic Weight',
          formulaTex: String.raw`A_r = \sum_{i} f_i m_i \qquad \left(\sum_{i} f_i = 1\right)`,
          conditionNote: String.raw`Sum over all naturally occurring isotopes with fractional abundances $f_i$.`,
        },
        {
          name: 'Two-Isotope Inversion Formula',
          formulaTex: String.raw`f_1 = \dfrac{m_2 - A_r}{m_2 - m_1}, \qquad f_2 = 1 - f_1`,
          conditionNote: String.raw`Exact algebraic solution when only two stable isotopes exist.`,
        },
      ],
      commonMistakes: [
        String.raw`Averaging isotopic masses arithmetically ($\dfrac{m_1 + m_2}{2}$) instead of weighting by natural fractional abundances $f_i$.`,
        String.raw`Forgetting the binomial multiplicity factor $2$ on mixed diatomic/disubstituted isotopologues such as $\ce{^{35}Cl^{37}Cl}$ or $\ce{CH2^{79}Br^{81}Br}$.`,
      ],
    },
    {
      id: 'chem-2-6',
      chapterNumber: 2,
      sectionCode: '2.6',
      title: 'Introduction to the Periodic Table',
      status: 'published',
      estimatedMinutes: 25,
      prerequisites: ['chem-2-4'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Inspect group families, periods, electron shells, and physical states across 118 elements.',
        },
      ],
      learningObjectives: [
        String.raw`Explain how Dmitri Mendeleev ($1869$) arranged elements by chemical periodicity and how Henry Moseley ($1913$) proved **atomic number $Z$** ($\sqrt{\nu} \propto Z - \sigma$) is the true periodic ordering parameter.`,
        String.raw`Locate **periods** ($1\text{–}7$), **groups** ($1\text{–}18$), **main-group** vs. **transition** vs. **inner-transition (lanthanide/actinide)** blocks, and **metals, metalloids, and nonmetals**.`,
        String.raw`Predict common monatomic ionic charges of main-group metals and nonmetals from proximity to Group $18$ noble gases.`,
      ],
      overviewTex: String.raw`Arranged by increasing atomic number $Z$, chemical and physical properties repeat periodically across rows (**periods**) and align vertically into **groups** sharing closely similar reactivity. Together with dividing elements into **metals**, **nonmetals**, and **metalloids**, periodic family placement lets chemists forecast formulas and typical ionic charges on sight.`,
      lectureBlocks: [
        {
          id: 'chem-2-6-mendeleev-moseley',
          heading: '1. From Mendeleev’s Periodic Law to Moseley’s Atomic-Number Proof',
          bodyTex: String.raw`Dmitri Mendeleev ($1869$) and Lothar Meyer independently tabulated known elements by increasing atomic mass while preserving vertical chemical families, famously leaving gaps for undiscovered elements (*eka-silicon* $\to$ $\ce{Ge}$, *eka-aluminum* $\to$ $\ce{Ga}$) and boldly swapping a few pairs (such as $\ce{Te}$ before $\ce{I}$) where mass order clashed with chemical properties.

In $1913$, Henry Moseley measured characteristic inner-shell $K_\alpha$ X-ray frequencies $\nu$ across metal targets and discovered a crisp linear law:
\begin{equation}
\sqrt{\nu} = a\,(Z - \sigma),
\end{equation}
where $Z$ is the integer **atomic number** and $\sigma \approx 1$ is a screening constant. Moseley's plot proved immediately why $\ce{Ar}$ ($Z=18, A_r=39.95$) precedes $\ce{K}$ ($Z=19, A_r=39.10$) and $\ce{Te}$ ($Z=52, A_r=127.6$) precedes $\ce{I}$ ($Z=53, A_r=126.9$): periodicity tracks nuclear charge $Z$, not atomic weight.`,
        },
        {
          id: 'chem-2-6-layout-ions',
          heading: '2. Blocks, Metals vs. Nonmetals, and Main-Group Ion Charges',
          bodyTex: String.raw`The modern IUPAC table spans $7$ horizontal **periods** and $18$ vertical **groups**:
\begin{itemize}
\item **Metals** (left and center, $\sim 80\%$ of elements): lustrous, malleable, ductile, high thermal/electrical conductivity, tend to *lose* electrons to form **cations**.
\item **Nonmetals** (upper right plus $\ce{H}$): brittle solids, liquids ($\ce{Br2}$), or gases ($\ce{N2, O2, F2, Cl2}$, noble gases); poor conductors; tend to *gain* electrons (forming **anions**) or share electrons covalently.
\item **Metalloids** ($\ce{B, Si, Ge, As, Sb, Te}$): lie along the diagonal staircase boundary with intermediate semiconducting behavior.
\end{itemize}

$$\begin{array}{lllll}
\textbf{IUPAC Group} & \textbf{Family Name} & \textbf{Block Type} & \textbf{Typical Ion} & \textbf{Examples} \\
\hline
\text{Group } 1 & \text{Alkali metals (excl. H)} & \text{Main group} & +1 & \ce{Li^+, Na^+, K^+} \\
\text{Group } 2 & \text{Alkaline earth metals} & \text{Main group} & +2 & \ce{Mg^{2+}, Ca^{2+}, Ba^{2+}} \\
\text{Groups } 3\text{–}12 & \text{Transition elements} & d\text{-block (}+f\text{-block)} & \text{Variable } (+2,+3,\dots) & \ce{Fe^{2+}/Fe^{3+}, Cu^+/Cu^{2+}} \\
\text{Group } 16 & \text{Chalcogens} & \text{Main group} & -2\;\text{(nonmetals)} & \ce{O^{2-}, S^{2-}, Se^{2-}} \\
\text{Group } 17 & \text{Halogens} & \text{Main group} & -1 & \ce{F^-, Cl^-, Br^-, I^-} \\
\text{Group } 18 & \text{Noble gases} & \text{Main group} & 0\;\text{(inert shells)} & \ce{He, Ne, Ar, Kr, Xe}
\end{array}$$`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-6-1',
          number: 'Example 2.6.1',
          title: 'Moseley X-Ray Spectroscopy Identification of an Unknown Element',
          promptTex: String.raw`In a Moseley $K_\alpha$ X-ray spectrometer calibrated by $\sqrt{\nu} = (4.968 \times 10^7\;\mathrm{Hz^{1/2}})(Z - 1)$, a pure metal target emits $K_\alpha$ X-rays at wavelength $\lambda = 154.2\;\mathrm{pm}$ ($c = 2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}}$). Identify atomic number $Z$, chemical symbol, period, and group classification.`,
          stepsNote: String.raw`Convert $\lambda$ to meters, compute $\nu = \dfrac{c}{\lambda}$, take $\sqrt{\nu}$, and solve for $Z$.`,
          solutionTex: String.raw`\textbf{Step 1: X-ray frequency $\nu$ and $\sqrt{\nu}$.}
$$\nu = \dfrac{2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}}}{154.2 \times 10^{-12}\;\mathrm{m}} = 1.9442 \times 10^{18}\;\mathrm{Hz}, \qquad \sqrt{\nu} = 1.3943 \times 10^9\;\mathrm{Hz^{1/2}}.$$

\textbf{Step 2: Solve Moseley's relation for $Z$.}
$$Z - 1 = \dfrac{1.3943 \times 10^9}{4.968 \times 10^7} = 28.07 \implies Z = 29.$$
Element $Z = 29$ is **copper ($\ce{Cu}$)**, a Period $4$, Group $11$ transition metal.`,
        },
        {
          id: 'chem-ex-2-6-2',
          number: 'Example 2.6.2',
          title: 'Predicting Monatomic Ions and Binary Ionic Formulas from Group Placement',
          promptTex: String.raw`Using periodic group positions alone, predict the stable monatomic ions and neutral binary compound formulas formed between (a) barium ($\ce{Ba}$, Group $2$) and nitrogen ($\ce{N}$, Group $15$), and (b) aluminum ($\ce{Al}$, Group $13$) and sulfur ($\ce{S}$, Group $16$).`,
          stepsNote: String.raw`Match total positive charge to total negative charge using lowest-common-multiple subscripts.`,
          solutionTex: String.raw`\textbf{Step 1: Barium + Nitrogen.}
$\ce{Ba}$ sits in Group $2$ ($\ce{Ba^{2+}}$); $\ce{N}$ sits $3$ steps left of Group $18$ ($\ce{N^{3-}}$). Charge neutrality ($3(+2) + 2(-3) = 0$) yields **$\ce{Ba3N2}$**.

\textbf{Step 2: Aluminum + Sulfur.}
$\ce{Al}$ sits in Group $13$ ($\ce{Al^{3+}}$); $\ce{S}$ sits $2$ steps left of Group $18$ ($\ce{S^{2-}}$). Charge neutrality ($2(+3) + 3(-2) = 0$) yields **$\ce{Al2S3}$**.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-6-1',
          number: '2.11',
          title: 'Periodic Family Classification & Ion Charges',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each element as metal, metalloid, or nonmetal and name its group family (if applicable): $\ce{Rb}$, $\ce{Si}$, $\ce{Se}$, $\ce{Kr}$, $\ce{Gd}$. Also predict the monatomic ion charge of $\ce{Sr}$, $\ce{Ga}$, $\ce{P}$, and $\ce{Br}$.`,
          hintTex: String.raw`Check distance from Group $18$ ($+1,+2,+3$ vs. $-3,-2,-1$) and the $\ce{B-Si-Ge-As-Sb-Te}$ boundary.`,
          solutionTex: String.raw`$\ce{Rb}$: alkali metal (Group $1$); $\ce{Si}$: metalloid (Group $14$); $\ce{Se}$: nonmetal chalcogen (Group $16$); $\ce{Kr}$: noble gas nonmetal (Group $18$); $\ce{Gd}$: lanthanide inner-transition metal. Stable ions: $\ce{Sr^{2+}}$, $\ce{Ga^{3+}}$, $\ce{P^{3-}}$, and $\ce{Br^-}$.`,
        },
        {
          id: 'chem-pp-2-6-2',
          number: '2.12',
          title: 'Moseley Frequency Ratio Across Adjacent Elements',
          difficulty: 'Standard',
          promptTex: String.raw`Using Moseley's relation $\sqrt{\nu} \propto (Z - 1)$ for $K_\alpha$ lines, compute the predicted frequency ratio $\dfrac{\nu(\ce{Co})}{\nu(\ce{Fe})}$ between cobalt ($Z = 27$) and iron ($Z = 26$).`,
          hintTex: String.raw`Square the ratio $\dfrac{Z_{\ce{Co}} - 1}{Z_{\ce{Fe}} - 1}$.`,
          solutionTex: String.raw`$$\dfrac{\nu(\ce{Co})}{\nu(\ce{Fe})} = \left(\dfrac{27 - 1}{26 - 1}\right)^2 = \left(\dfrac{26}{25}\right)^2 = 1.0816.$$
Cobalt's $K_\alpha$ X-ray frequency is $8.16\%$ higher than iron's despite cobalt and nickel having an inverted atomic-mass pair!`,
        },
      ],
      formulaSheet: [
        {
          name: 'Moseley X-Ray Periodic Law',
          formulaTex: String.raw`\sqrt{\nu_{K_\alpha}} = a\,(Z - \sigma) \qquad (\sigma \approx 1)`,
          conditionNote: String.raw`Establishes atomic number $Z$ as the fundamental ordering integer of the periodic table.`,
        },
      ],
      commonMistakes: [
        String.raw`Treating hydrogen ($\ce{H}$) as an alkali metal solely because it sits atop Group $1$; hydrogen is a nonmetal forming covalent molecules ($\ce{H2}$), $\ce{H^+}$, and hydride $\ce{H^-}$.`,
        String.raw`Assuming transition metals have a single fixed ionic charge like Group $1$ or $2$ metals; most $d$-block metals exhibit multiple oxidation states (e.g., $\ce{Fe^{2+}}$ and $\ce{Fe^{3+}}$).`,
      ],
    },
    {
      id: 'chem-2-7',
      chapterNumber: 2,
      sectionCode: '2.7',
      title: 'The Concept of the Mole and the Avogadro Constant',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-1-5', 'chem-2-5'],
      learningObjectives: [
        String.raw`State the exact $2019$ SI definition of the **mole** ($N_A = 6.02214076 \times 10^{23}\;\mathrm{mol^{-1}}$) and convert fluently across mass ($m$), moles ($n$), and particle counts ($N$).`,
        String.raw`Connect elemental molar mass $M$ and macroscopic density $\rho$ to compute **molar volume** $V_m = \dfrac{M}{\rho}$ and effective single-atom spacing.`,
        String.raw`Execute trace impurity ($\mathrm{ppm}/\mathrm{ppb}$) atomic census calculations in condensed phases.`,
      ],
      overviewTex: String.raw`Individual atoms weigh roughly $10^{-23}\;\mathrm{g}$, far below any laboratory balance. The **mole** ($\mathrm{mol}$) serves as chemistry's counting bridge, bundling exactly $N_A = 6.02214076 \times 10^{23}$ elementary entities so that the microscopic mass of one atom in $\mathrm{u}$ matches the macroscopic mass of one mole in $\mathrm{g\cdot mol^{-1}}$ numerically.`,
      lectureBlocks: [
        {
          id: 'chem-2-7-mole-bridge',
          heading: '1. Exact Avogadro Constant and Mass–Mole–Entity Chains',
          bodyTex: String.raw`Since the $2019$ SI redefinition, the **Avogadro constant** is an exact fixed integer-based constant of nature:
\begin{equation}
N_A \equiv 6.02214076 \times 10^{23}\;\mathrm{mol^{-1}}.
\end{equation}
For any pure element of relative atomic mass $A_r$, its **molar mass** $M$ (mass per mole) satisfies $M = A_r \times M_u$ where the molar mass constant $M_u = 1.000000 \times 10^{-3}\;\mathrm{kg\cdot mol^{-1}} = 1.000000\;\mathrm{g\cdot mol^{-1}}$ to parts per billion. Therefore, every conversion between sample mass $m$, amount $n$, and discrete entity count $N$ passes through the central bridge:
\begin{equation}
n = \dfrac{m}{M} = \dfrac{N}{N_A} \implies m_{\text{single entity}} = \dfrac{M}{N_A}.
\end{equation}`,
        },
        {
          id: 'chem-2-7-molar-volume',
          heading: '2. Molar Volume, Density, and Atomic-Scale Estimates',
          bodyTex: String.raw`Combining molar mass $M$ with macroscopic density $\rho$ yields **molar volume** $V_m$ (the volume occupied by $1\;\mathrm{mol}$ of atoms or molecules) and the effective volume per single atom $V_{\mathrm{atom}}$:
\begin{equation}
V_m = \dfrac{M}{\rho}, \qquad V_{\mathrm{atom}} = \dfrac{V_m}{N_A} = \dfrac{M}{\rho N_A}.
\end{equation}
For dense solids and liquids, $V_{\mathrm{atom}}^{1/3}$ immediately estimates nearest-neighbor interatomic spacing ($\sim 2\text{–}3\;\text{\AA}$), connecting macroscopic benchtop densities directly to atomic dimensions.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-2-7-1',
          number: 'Example 2.7.1',
          title: 'Copper Coin Census: Moles, Atoms, Molar Volume, and Total Electrons',
          promptTex: String.raw`A pure copper disk has mass $m = 3.11\;\mathrm{g}$, molar mass $M_{\ce{Cu}} = 63.546\;\mathrm{g\cdot mol^{-1}}$, and density $\rho_{\ce{Cu}} = 8.96\;\mathrm{g\cdot cm^{-3}}$ ($Z = 29$). Compute (a) moles and count of $\ce{Cu}$ atoms, (b) total protons and electrons in the disk, and (c) molar volume $V_m$ and effective cubic spacing $d_{\mathrm{eff}} = V_{\mathrm{atom}}^{1/3}$ in angstroms ($\text{\AA}$).`,
          stepsNote: String.raw`Convert mass $\to$ moles $\to$ atoms, then multiply $N_{\ce{Cu}}$ by $Z = 29$ for subatomic electrons.`,
          solutionTex: String.raw`\textbf{Step 1: Moles and atom count.}
$$n_{\ce{Cu}} = \dfrac{3.11\;\mathrm{g}}{63.546\;\mathrm{g\cdot mol^{-1}}} = 0.04894\;\mathrm{mol},$$
$$N_{\ce{Cu}} = (0.04894\;\mathrm{mol})(6.02214 \times 10^{23}\;\mathrm{mol^{-1}}) = 2.95 \times 10^{22}\;\text{atoms}.$$

\textbf{Step 2: Total protons and electrons.}
Each neutral $\ce{Cu}$ atom ($Z=29$) carries $29$ protons and $29$ electrons:
$$N_{e^-} = N_{p^+} = 29 \times (2.947 \times 10^{22}) = 8.55 \times 10^{23}.$$

\textbf{Step 3: Molar volume and effective atomic spacing.}
$$V_m = \dfrac{63.546\;\mathrm{g\cdot mol^{-1}}}{8.96\;\mathrm{g\cdot cm^{-3}}} = 7.09\;\mathrm{cm^3\cdot mol^{-1}}, \qquad V_{\mathrm{atom}} = \dfrac{7.092\;\mathrm{cm^3\cdot mol^{-1}}}{6.02214 \times 10^{23}\;\mathrm{mol^{-1}}} = 1.178 \times 10^{-23}\;\mathrm{cm^3},$$
$$d_{\mathrm{eff}} = \left(1.178 \times 10^{-23}\;\mathrm{cm^3}\right)^{1/3} = 2.28 \times 10^{-8}\;\mathrm{cm} = 2.28\;\text{\AA}.$$`,
        },
        {
          id: 'chem-ex-2-7-2',
          number: 'Example 2.7.2',
          title: 'Trace Dopant Atom Concentration in Electronic-Grade Silicon',
          promptTex: String.raw`Ultrapure crystalline silicon ($\rho_{\ce{Si}} = 2.329\;\mathrm{g\cdot cm^{-3}}$, $M_{\ce{Si}} = 28.085\;\mathrm{g\cdot mol^{-1}}$) is doped with $5.00\;\mathrm{ppb}$ ($5.00\;\mathrm{g}$ per $10^9\;\mathrm{g}$ crystal) of phosphorus ($M_{\ce{P}} = 30.974\;\mathrm{g\cdot mol^{-1}}$). Calculate the number density of phosphorus atoms ($\mathrm{atoms\cdot cm^{-3}}$) and the ratio of $\ce{Si}$ atoms per $\ce{P}$ dopant atom.`,
          stepsNote: String.raw`Use $1.00\;\mathrm{cm^3}$ of crystal ($2.329\;\mathrm{g}$) as a clean basis to find both $N_{\ce{P}}$ and $N_{\ce{Si}}$.`,
          solutionTex: String.raw`\textbf{Step 1: Mass and atoms of $\ce{P}$ in $1.00\;\mathrm{cm^3}$ of silicon.}
$$m_{\ce{P}} = (2.329\;\mathrm{g\;crystal})\left(\dfrac{5.00\;\mathrm{g\;\ce{P}}}{10^9\;\mathrm{g\;crystal}}\right) = 1.1645 \times 10^{-8}\;\mathrm{g\;\ce{P}},$$
$$N_{\ce{P}} = \dfrac{1.1645 \times 10^{-8}\;\mathrm{g}}{30.974\;\mathrm{g\cdot mol^{-1}}} \times 6.02214 \times 10^{23}\;\mathrm{mol^{-1}} = 2.26 \times 10^{14}\;\mathrm{atoms\cdot cm^{-3}}.$$

\textbf{Step 2: Silicon atom density and $\ce{Si}:\ce{P}$ ratio.}
$$N_{\ce{Si}} = \dfrac{2.329\;\mathrm{g}}{28.085\;\mathrm{g\cdot mol^{-1}}} \times 6.02214 \times 10^{23}\;\mathrm{mol^{-1}} = 4.994 \times 10^{22}\;\mathrm{atoms\cdot cm^{-3}},$$
$$\dfrac{N_{\ce{Si}}}{N_{\ce{P}}} = \dfrac{4.994 \times 10^{22}}{2.264 \times 10^{14}} = 2.21 \times 10^8\;\text{Si atoms per P atom}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-2-7-1',
          number: '2.13',
          title: 'Mass of a Single Gold Atom & Molar Cube Edge',
          difficulty: 'Foundational',
          promptTex: String.raw`Using $M_{\ce{Au}} = 196.967\;\mathrm{g\cdot mol^{-1}}$ and $\rho_{\ce{Au}} = 19.32\;\mathrm{g\cdot cm^{-3}}$, compute (a) the mass in grams of a single gold atom and (b) the edge length in centimeters of a solid cube containing exactly $1.00\;\mathrm{mol}$ of gold.`,
          hintTex: String.raw`Compute $m_{\text{atom}} = \dfrac{M}{N_A}$ for (a) and $L = \left(\dfrac{M}{\rho}\right)^{1/3}$ for (b).`,
          solutionTex: String.raw`(a) $m_{\text{atom}} = \dfrac{196.967\;\mathrm{g\cdot mol^{-1}}}{6.02214 \times 10^{23}\;\mathrm{mol^{-1}}} = 3.271 \times 10^{-22}\;\mathrm{g}$.
(b) $V_m = \dfrac{196.967}{19.32} = 10.195\;\mathrm{cm^3} \implies L = (10.195\;\mathrm{cm^3})^{1/3} = 2.17\;\mathrm{cm}$.`,
        },
        {
          id: 'chem-pp-2-7-2',
          number: '2.14',
          title: 'Spherical Mercury Droplet Atom Census',
          difficulty: 'Standard',
          promptTex: String.raw`A spherical droplet of liquid mercury ($\rho_{\ce{Hg}} = 13.534\;\mathrm{g\cdot cm^{-3}}$, $M_{\ce{Hg}} = 200.59\;\mathrm{g\cdot mol^{-1}}$) has radius $r = 1.50\;\mathrm{mm}$. How many mercury atoms reside inside the droplet?`,
          hintTex: String.raw`Convert $r$ to $0.150\;\mathrm{cm}$ before finding $V = \dfrac{4}{3}\pi r^3$, $m = \rho V$, and $N = \dfrac{m}{M}N_A$.`,
          solutionTex: String.raw`$$V = \dfrac{4}{3}\pi (0.150\;\mathrm{cm})^3 = 0.014137\;\mathrm{cm^3} \implies m = (13.534)(0.014137) = 0.19133\;\mathrm{g},$$
$$N_{\ce{Hg}} = \dfrac{0.19133\;\mathrm{g}}{200.59\;\mathrm{g\cdot mol^{-1}}} \times 6.02214 \times 10^{23}\;\mathrm{mol^{-1}} = 5.74 \times 10^{20}\;\text{atoms}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Mole–Mass–Entity Bridge',
          formulaTex: String.raw`n = \dfrac{m}{M} = \dfrac{N}{N_A}, \qquad N_A \equiv 6.02214076 \times 10^{23}\;\mathrm{mol^{-1}}`,
          conditionNote: String.raw`Exact SI definition of the mole since $2019$.`,
        },
        {
          name: 'Molar Volume & Atomic Volume',
          formulaTex: String.raw`V_m = \dfrac{M}{\rho}, \qquad V_{\mathrm{atom}} = \dfrac{M}{\rho N_A}`,
          conditionNote: String.raw`Gives $V_{\mathrm{atom}}^{1/3} \sim 2\text{–}3\;\text{\AA}$ for condensed-phase elements.`,
        },
      ],
      commonMistakes: [
        String.raw`Multiplying by $N_A$ when converting *grams* to *moles* instead of dividing by molar mass $M$ first ($n = \dfrac{m}{M}$).`,
        String.raw`Forgetting to convert millimeter dimensions to centimeters ($\mathrm{cm}$) when multiplying by densities expressed in $\mathrm{g\cdot cm^{-3}}$.`,
      ],
    },
  ],
};

export default chapter;
