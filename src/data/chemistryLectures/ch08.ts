import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 8,
  title: 'Electrons in Atoms',
  subtitle: String.raw`Electromagnetic radiation, blackbody quantization, the photoelectric effect, Compton scattering, atomic line spectra, the Bohr-Rydberg hydrogenic model and isotope shifts, de Broglie matter waves, the Heisenberg uncertainty principle, the Schrodinger wave equation, particle-in-a-box and tunneling models, hydrogenic orbitals and radial distribution functions, electron spin, shielding and penetration, and ground-state multielectron configurations.`,
  sections: [
    {
      id: 'chem-8-1',
      chapterNumber: 8,
      sectionCode: '8.1',
      title: 'Electromagnetic Radiation, Blackbody Quantization, and the Photoelectric Effect',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-2-2', 'chem-2-3'],
      toolConnections: [
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: 'Inspect discrete visible atomic line emissions across wavelengths and frequencies.',
        },
      ],
      mathConnections: [
        {
          sectionId: '8-4',
          sectionCode: '8.4',
          label: 'Spectral Decomposition',
          context: 'Frequency-wavelength duality and harmonic wave superposition.',
        },
      ],
      learningObjectives: [
        String.raw`Relate wavelength $\lambda$, frequency $\nu$, wavenumber $\tilde{\nu} = \dfrac{1}{\lambda}$, and speed of light $c = \lambda\nu$ across all regions of the electromagnetic spectrum.`,
        String.raw`Apply Wien's displacement law ($\lambda_{\max} T = b$), the Stefan-Boltzmann law ($I = \sigma T^4$), and Planck's energy quantization ($E = n h\nu$) to explain why classical physics failed on blackbody radiation.`,
        String.raw`Use Einstein's photoelectric equation $K_{\max} = e V_{\mathrm{stop}} = h\nu - \Phi$ to compute stopping potentials, maximum photoelectron speeds, threshold frequencies $\nu_0$, and threshold wavelengths $\lambda_0$.`,
        String.raw`Calculate single-photon energies, molar photon energies ($E_m = N_A h\nu$) for photochemical bond cleavage, laser photon fluxes, and Compton wavelength shifts $\Delta\lambda = \lambda_C (1 - \cos\theta)$.`,
      ],
      overviewTex: String.raw`Everything we know about the internal electronic architecture of atoms arrives through the interaction of **electromagnetic radiation** with matter. At the turn of the twentieth century, two experimental anomalies shattered classical wave physics: the thermal glow of hot objects (**blackbody radiation**) and the ejection of electrons from illuminated metals (**the photoelectric effect**). Resolving both puzzles forced Max Planck and Albert Einstein to quantize radiant energy into discrete packets called **photons**, launching quantum chemistry.`,
      lectureBlocks: [
        {
          id: 'chem-8-1-b1',
          heading: '1. Wave Properties of Electromagnetic Radiation and the Spectrum',
          bodyTex: String.raw`Electromagnetic radiation consists of mutually perpendicular oscillating electric ($\mathbf{E}$) and magnetic ($\mathbf{B}$) fields propagating through vacuum at a universal speed $c \equiv 2.99792458 \times 10^8\;\mathrm{m\cdot s^{-1}}$ (exact by SI definition). A monochromatic plane wave is characterized by four coupled parameters:
- **Wavelength** ($\lambda$, units $\mathrm{m}$, $\mathrm{nm}$, or $\mathrm{pm}$): distance between consecutive wave crests.
- **Frequency** ($\nu$, units $\mathrm{s^{-1}} = \mathrm{Hz}$): number of full wave cycles passing a fixed point per second.
- **Wavenumber** ($\tilde{\nu}$, commonly in $\mathrm{cm^{-1}}$ or $\mathrm{m^{-1}}$): number of wavelengths per unit length, directly proportional to frequency and energy.
- **Amplitude** ($A$): maximum field displacement from zero; classical radiant intensity scales with $A^2$.

In vacuum, wavelength, frequency, and wavenumber obey:
$$c = \lambda \nu, \qquad \tilde{\nu} = \dfrac{1}{\lambda} = \dfrac{\nu}{c}$$
When light enters a medium of refractive index $n_{\mathrm{ref}} > 1$, its frequency $\nu$ remains strictly unchanged while its phase speed drops to $v = \dfrac{c}{n_{\mathrm{ref}}}$ and its wavelength contracts to $\lambda_{\mathrm{med}} = \dfrac{\lambda_{\mathrm{vac}}}{n_{\mathrm{ref}}}$.

Waves superpose linearly: when two coherent waves meet in phase, their amplitudes add (**constructive interference**); when they meet half a wavelength out of phase, their amplitudes cancel (**destructive interference**), producing bright and dark **diffraction** fringes whenever light passes slits comparable to $\lambda$.

$$\begin{array}{lccc}
\hline
\textbf{Spectral Region} & \textbf{Wavelength } \lambda & \textbf{Frequency } \nu\;(\mathrm{Hz}) & \textbf{Molecular or Atomic Probe} \\
\hline
\text{Gamma rays} & < 10\;\mathrm{pm} & > 3 \times 10^{19} & \text{Nuclear transitions} \\
\text{X-rays} & 10\;\mathrm{pm}\text{ to } 10\;\mathrm{nm} & 3 \times 10^{16}\text{ to } 3 \times 10^{19} & \text{Core-electron ionization, diffraction} \\
\text{Ultraviolet (UV)} & 10\text{ to } 380\;\mathrm{nm} & 8 \times 10^{14}\text{ to } 3 \times 10^{16} & \text{Valence electronic excitations} \\
\text{Visible} & 380\text{ to } 750\;\mathrm{nm} & 4.0 \times 10^{14}\text{ to } 7.9 \times 10^{14} & \text{Valence \& } d\text{-}d \text{ transitions} \\
\text{Infrared (IR)} & 0.75\text{ to } 1000\;\mu\mathrm{m} & 3 \times 10^{11}\text{ to } 4 \times 10^{14} & \text{Molecular bond vibrations} \\
\text{Microwave} & 1\text{ to } 100\;\mathrm{mm} & 3 \times 10^{9}\text{ to } 3 \times 10^{11} & \text{Molecular rotations, EPR} \\
\text{Radio waves} & > 0.1\;\mathrm{m} & < 3 \times 10^{9} & \text{Nuclear spin flips (NMR)} \\
\hline
\end{array}$$`,
        },
        {
          id: 'chem-8-1-b2',
          heading: '2. Blackbody Radiation and Planck’s Quantum Hypothesis',
          bodyTex: String.raw`An idealized **blackbody** absorbs all incident electromagnetic radiation and emits a continuous thermal spectrum determined solely by its absolute temperature $T$. Two empirical laws summarize blackbody emission:
1. **Wien’s displacement law:** the peak emission wavelength shifts inversely with temperature ($b = 2.8978 \times 10^{-3}\;\mathrm{m\cdot K}$):
$$\lambda_{\max} T = b \implies \lambda_{\max} = \dfrac{2.8978 \times 10^{-3}\;\mathrm{m\cdot K}}{T}$$
2. **Stefan-Boltzmann law:** the total radiant power emitted per unit surface area rises as the fourth power of temperature ($\sigma = 5.6704 \times 10^{-8}\;\mathrm{W\cdot m^{-2}\cdot K^{-4}}$):
$$I = \dfrac{P}{A} = \sigma T^4$$

Classical electromagnetism (the Rayleigh-Jeans law) treated every cavity electromagnetic mode of frequency $\nu$ as having average thermal energy $k_B T$, predicting a spectral energy density proportional to $\nu^2 k_B T$. That prediction diverged to infinity at short wavelengths (the **ultraviolet catastrophe**), blatantly contradicting observation.

In $1900$, Max Planck resolved the divergence with a radical postulate: oscillating charges inside the cavity walls can exchange energy with radiation only in discrete integer multiples of an elementary **quantum** $h\nu$:
$$E_n = n h \nu \qquad (n = 0, 1, 2, 3, \dots)$$
where the **Planck constant** is exact in the modern SI system:
$$h \equiv 6.62607015 \times 10^{-34}\;\mathrm{J\cdot s}, \qquad \hbar \equiv \dfrac{h}{2\pi} = 1.0545718 \times 10^{-34}\;\mathrm{J\cdot s}$$
At high frequencies where $h\nu \gg k_B T$, thermal energy cannot excite even a single quantum $h\nu$, exponentially suppressing high-frequency modes in Planck's exact spectral radiance formula:
$$\rho(\nu, T) = \dfrac{8\pi h \nu^3}{c^3}\,\dfrac{1}{\exp\!\left(\dfrac{h\nu}{k_B T}\right) - 1}$$
For $h\nu \ll k_B T$, expanding $\exp\!\left(\dfrac{h\nu}{k_B T}\right) \approx 1 + \dfrac{h\nu}{k_B T}$ smoothly recovers the classical Rayleigh-Jeans limit; for $h\nu \gg k_B T$, the exponential drives $\rho(\nu, T) \to 0$.`,
        },
        {
          id: 'chem-8-1-b3',
          heading: '3. Einstein’s Photons, the Photoelectric Effect, and Photochemical Energies',
          bodyTex: String.raw`In $1905$, Albert Einstein went further than Planck: light itself propagates as localized packets of energy (**photons**), each carrying energy:
$$E_{\gamma} = h \nu = \dfrac{h c}{\lambda} = h c \tilde{\nu}$$
Useful conversion constants for rapid spectroscopy calculations are:
$$h c = 1.986446 \times 10^{-25}\;\mathrm{J\cdot m} = 1239.84\;\mathrm{eV\cdot nm}, \qquad 1\;\mathrm{eV} \equiv 1.602176634 \times 10^{-19}\;\mathrm{J}$$
In the **photoelectric effect**, monochromatic light strikes a clean metal surface in vacuum and ejects electrons. Classical wave theory predicted that intense low-frequency light should eventually eject electrons after a time delay, and that brighter light should eject faster electrons. Experiment showed the exact opposite:
1. **Sharp frequency threshold:** no electrons are ejected below a metal-specific **threshold frequency** $\nu_0$ (equivalently above a **threshold wavelength** $\lambda_0 = \dfrac{c}{\nu_0}$), regardless of light intensity.
2. **Instantaneous emission:** above $\nu_0$, electrons emerge immediately (within $< 10^{-9}\;\mathrm{s}$) even under feeble illumination.
3. **Intensity controls current; frequency controls energy:** doubling light intensity doubles the photon arrival rate (and thus the photoelectron current) while leaving the maximum kinetic energy $K_{\max}$ strictly unchanged.

Energy conservation for a single photon striking a surface electron bound by the metal's **work function** $\Phi = h\nu_0 = \dfrac{hc}{\lambda_0}$ yields Einstein's **photoelectric equation**:
$$K_{\max} = \dfrac{1}{2} m_e v_{\max}^2 = e V_{\mathrm{stop}} = h\nu - \Phi = \dfrac{hc}{\lambda} - \Phi$$
where $V_{\mathrm{stop}}$ is the reverse **stopping potential** required to halt the fastest photoelectrons. Plotting $K_{\max}$ versus $\nu$ yields a straight line whose universal slope is $h$ and whose $y$-intercept is $-\Phi$.

For chemical kinetics and photochemistry, we often compare **molar photon energy** against bond dissociation enthalpies ($\mathrm{kJ\cdot mol^{-1}}$), and compute the **photon flux** $\dot{N}_\gamma$ delivered by a monochromatic beam of optical power $P$ (in $\mathrm{W} = \mathrm{J\cdot s^{-1}}$):
$$E_m = N_A E_\gamma = \dfrac{N_A h c}{\lambda}, \qquad \dot{N}_\gamma = \dfrac{P}{E_\gamma} = \dfrac{P \lambda}{h c}$$
Notice that $N_A h c = 1.19627 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}$, so a photon of wavelength $\lambda$ (in $\mathrm{nm}$) delivers $E_m = \dfrac{1.19627 \times 10^5}{\lambda}\;\mathrm{kJ\cdot mol^{-1}}$.`,
        },
        {
          id: 'chem-8-1-b4',
          heading: '4. Photon Momentum and Compton Scattering',
          bodyTex: String.raw`Special relativity links energy $E$, rest mass $m_0$, and momentum $p$ through $E^2 = (pc)^2 + (m_0 c^2)^2$. Because a photon has zero rest mass ($m_0 = 0$), it carries nonzero linear momentum:
$$p_\gamma = \dfrac{E_\gamma}{c} = \dfrac{h\nu}{c} = \dfrac{h}{\lambda}$$
In $1923$, Arthur Compton demonstrated direct billiard-ball momentum transfer between X-ray photons and loosely bound electrons in graphite. Scattered X-rays emerging at angle $\theta$ relative to the incident beam exhibit a longer wavelength $\lambda'$ given by the **Compton shift formula**:
$$\Delta\lambda = \lambda' - \lambda = \dfrac{h}{m_e c}(1 - \cos\theta) = \lambda_C (1 - \cos\theta)$$
where $\lambda_C = \dfrac{h}{m_e c} = 2.4263\;\mathrm{pm}$ is the **Compton wavelength of the electron**. Notice that $\Delta\lambda$ depends solely on the scattering angle $\theta$ (peaking at $2\lambda_C = 4.853\;\mathrm{pm}$ for direct backscattering at $\theta = 180^\circ$) and is completely independent of the incident wavelength $\lambda$. Consequently, Compton shifts are easily observed for short-wavelength X-rays ($\lambda \sim 70\;\mathrm{pm}$) but negligible for visible light ($\lambda \sim 500{,}000\;\mathrm{pm}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-1-ex1',
          number: '8.1.1',
          title: 'Blackbody Peak Emission and Laser Photon Flux',
          promptTex: String.raw`(a) Compute the peak emission wavelength $\lambda_{\max}$ and emitted surface intensity $I$ of a tungsten filament at $T = 2900\;\mathrm{K}$, and compare $\lambda_{\max}$ to the solar photosphere at $5778\;\mathrm{K}$. (b) A helium-neon laser emits $50.0\;\mathrm{mW}$ of red light at $\lambda = 632.8\;\mathrm{nm}$. Calculate the single-photon energy (in $\mathrm{J}$), the molar photon energy (in $\mathrm{kJ\cdot mol^{-1}}$), and the total number of photons emitted in $10.0\;\mathrm{s}$.`,
          stepsNote: String.raw`Apply Wien's law and Stefan-Boltzmann's law in SI units for part (a), then divide total laser energy $E_{\mathrm{tot}} = P t$ by $E_\gamma = \dfrac{hc}{\lambda}$ for part (b).`,
          solutionTex: String.raw`**(a) Blackbody radiation:**
By Wien's displacement law:
$$\lambda_{\max,\mathrm{W}} = \dfrac{2.8978 \times 10^{-3}\;\mathrm{m\cdot K}}{2900\;\mathrm{K}} = 9.992 \times 10^{-7}\;\mathrm{m} = 999\;\mathrm{nm}\;(\text{near-infrared})$$
$$\lambda_{\max,\mathrm{Sun}} = \dfrac{2.8978 \times 10^{-3}\;\mathrm{m\cdot K}}{5778\;\mathrm{K}} = 5.015 \times 10^{-7}\;\mathrm{m} = 501.5\;\mathrm{nm}\;(\text{blue-green visible})$$
This explains why an incandescent filament wastes most of its electrical power as infrared heat while sunlight peaks squarely in the visible window. The tungsten surface intensity is:
$$I = \sigma T^4 = (5.6704 \times 10^{-8}\;\mathrm{W\cdot m^{-2}\cdot K^{-4}})(2900\;\mathrm{K})^4 = 4.01 \times 10^6\;\mathrm{W\cdot m^{-2}}$$

**(b) Laser photon energy and count:**
$$E_\gamma = \dfrac{h c}{\lambda} = \dfrac{(6.6261 \times 10^{-34}\;\mathrm{J\cdot s})(2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}})}{632.8 \times 10^{-9}\;\mathrm{m}} = 3.139 \times 10^{-19}\;\mathrm{J}$$
Converting to molar energy:
$$E_m = N_A E_\gamma = (6.0221 \times 10^{23}\;\mathrm{mol^{-1}})(3.1391 \times 10^{-19}\;\mathrm{J}) = 189.0\;\mathrm{kJ\cdot mol^{-1}}$$
At power $P = 0.0500\;\mathrm{J\cdot s^{-1}}$, the photon flux is:
$$\dot{N}_\gamma = \dfrac{P}{E_\gamma} = \dfrac{0.0500\;\mathrm{J\cdot s^{-1}}}{3.1391 \times 10^{-19}\;\mathrm{J}} = 1.593 \times 10^{17}\;\mathrm{s^{-1}}$$
Over $t = 10.0\;\mathrm{s}$, the laser emits $N_\gamma = \dot{N}_\gamma t = 1.59 \times 10^{18}\;\text{photons}$.`,
        },
        {
          id: 'chem-8-1-ex2',
          number: '8.1.2',
          title: 'Photoelectric Effect on Cesium: Stopping Potential, Speed, and Threshold',
          promptTex: String.raw`Cesium metal has a work function $\Phi = 2.14\;\mathrm{eV}$ and is irradiated with monochromatic violet light of wavelength $\lambda = 400.0\;\mathrm{nm}$. Calculate (a) the threshold wavelength $\lambda_0$ and threshold frequency $\nu_0$, (b) the maximum kinetic energy $K_{\max}$ (in $\mathrm{eV}$ and $\mathrm{J}$) and stopping potential $V_{\mathrm{stop}}$, and (c) the maximum photoelectron speed $v_{\max}$.`,
          stepsNote: String.raw`Use $hc = 1239.84\;\mathrm{eV\cdot nm}$ for direct electron-volt calculations, then convert $K_{\max}$ to joules before solving $v_{\max} = \sqrt{\dfrac{2 K_{\max}}{m_e}}$.`,
          solutionTex: String.raw`**(a) Threshold wavelength and frequency:**
$$\lambda_0 = \dfrac{h c}{\Phi} = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{2.14\;\mathrm{eV}} = 579\;\mathrm{nm}$$
$$\nu_0 = \dfrac{c}{\lambda_0} = \dfrac{2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}}}{579.37 \times 10^{-9}\;\mathrm{m}} = 5.17 \times 10^{14}\;\mathrm{Hz}$$
Because $\lambda = 400.0\;\mathrm{nm} < 579\;\mathrm{nm}$, photoemission occurs.

**(b) Maximum kinetic energy and stopping potential:**
$$E_\gamma = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{400.0\;\mathrm{nm}} = 3.100\;\mathrm{eV}$$
$$K_{\max} = E_\gamma - \Phi = 3.100 - 2.14 = 0.960\;\mathrm{eV} \implies V_{\mathrm{stop}} = 0.960\;\mathrm{V}$$
In SI joules:
$$K_{\max} = (0.9596\;\mathrm{eV})(1.6022 \times 10^{-19}\;\mathrm{J\cdot eV^{-1}}) = 1.537 \times 10^{-19}\;\mathrm{J}$$

**(c) Maximum photoelectron speed:**
$$v_{\max} = \sqrt{\dfrac{2 K_{\max}}{m_e}} = \sqrt{\dfrac{2(1.5375 \times 10^{-19}\;\mathrm{J})}{9.1094 \times 10^{-31}\;\mathrm{kg}}} = 5.81 \times 10^5\;\mathrm{m\cdot s^{-1}}$$
Since $v_{\max} \approx 0.0019\,c \ll c$, the non-relativistic kinetic energy formula is completely valid.`,
        },
        {
          id: 'chem-8-1-ex3',
          number: '8.1.3',
          title: 'Photochemical Bond Cleavage of $\\ce{Cl2}$ and Compton Backscattering',
          promptTex: String.raw`(a) The $\ce{Cl-Cl}$ bond dissociation enthalpy in $\ce{Cl2(g)}$ is $242.6\;\mathrm{kJ\cdot mol^{-1}}$. Determine the longest wavelength of light capable of initiating radical photodissociation $\ce{Cl2(g) ->[h\nu] 2 Cl(g)}$. (b) A molybdenum $K_\alpha$ X-ray photon ($\lambda = 71.07\;\mathrm{pm}$) undergoes Compton backscattering ($\theta = 180^\circ$) from a free electron initially at rest. Compute the scattered wavelength $\lambda'$ and the kinetic energy $K_e$ (in $\mathrm{keV}$) imparted to the recoiling electron.`,
          stepsNote: String.raw`Divide the molar bond enthalpy by $N_A$ to obtain the per-molecule energy threshold. For Compton scattering, subtract scattered photon energy from incident photon energy.`,
          solutionTex: String.raw`**(a) Maximum photodissociation wavelength of $\ce{Cl2}$:**
The minimum energy per single $\ce{Cl2}$ molecule is:
$$E_{\min} = \dfrac{242.6 \times 10^3\;\mathrm{J\cdot mol^{-1}}}{6.0221 \times 10^{23}\;\mathrm{mol^{-1}}} = 4.0285 \times 10^{-19}\;\mathrm{J}$$
Therefore, the longest active wavelength is:
$$\lambda_{\max} = \dfrac{h c}{E_{\min}} = \dfrac{1.98645 \times 10^{-25}\;\mathrm{J\cdot m}}{4.0285 \times 10^{-19}\;\mathrm{J}} = 4.931 \times 10^{-7}\;\mathrm{m} = 493.1\;\mathrm{nm}$$
Blue-green visible light ($\lambda \le 493.1\;\mathrm{nm}$) cleanly cleaves $\ce{Cl2}$, initiating radical halogenation of alkanes, whereas red light ($\lambda > 600\;\mathrm{nm}$) is completely ineffective.

**(b) Compton backscattering ($\theta = 180^\circ$, $\cos 180^\circ = -1$):**
$$\Delta\lambda = \lambda_C (1 - \cos 180^\circ) = 2(2.4263\;\mathrm{pm}) = 4.853\;\mathrm{pm}$$
$$\lambda' = 71.07\;\mathrm{pm} + 4.853\;\mathrm{pm} = 75.92\;\mathrm{pm}$$
Converting wavelengths ($\mathrm{nm} = 10^3\;\mathrm{pm}$) to photon energies in $\mathrm{keV}$:
$$E_\gamma = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{0.07107\;\mathrm{nm}} = 17.445\;\mathrm{keV}, \qquad E_\gamma' = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{0.075923\;\mathrm{nm}} = 16.330\;\mathrm{keV}$$
By energy conservation, the recoil electron acquires:
$$K_e = E_\gamma - E_\gamma' = 17.445 - 16.330 = 1.115\;\mathrm{keV}$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-1-pp1',
          number: '8.1.1',
          title: 'Photoelectric Work Function and Stopping Potential of Potassium',
          difficulty: 'Foundational',
          promptTex: String.raw`Potassium ejects photoelectrons with $K_{\max} = 1.80\;\mathrm{eV}$ when illuminated at $\lambda = 300.0\;\mathrm{nm}$. Compute (a) the metal work function $\Phi$ in $\mathrm{eV}$, (b) the threshold wavelength $\lambda_0$ in $\mathrm{nm}$, and (c) the stopping potential $V_{\mathrm{stop}}$ when the wavelength is shortened to $250.0\;\mathrm{nm}$.`,
          hintTex: String.raw`Compute $E_\gamma = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{\lambda}$ for each wavelength and apply $K_{\max} = E_\gamma - \Phi$.`,
          solutionTex: String.raw`**(a)** At $300.0\;\mathrm{nm}$, $E_\gamma = \dfrac{1239.84}{300.0} = 4.133\;\mathrm{eV}$, so:
$$\Phi = E_\gamma - K_{\max} = 4.133 - 1.80 = 2.33\;\mathrm{eV}$$
**(b)** Threshold wavelength:
$$\lambda_0 = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{2.333\;\mathrm{eV}} = 531\;\mathrm{nm}$$
**(c)** At $250.0\;\mathrm{nm}$, $E_\gamma = \dfrac{1239.84}{250.0} = 4.959\;\mathrm{eV}$, giving:
$$K_{\max} = 4.959 - 2.333 = 2.63\;\mathrm{eV} \implies V_{\mathrm{stop}} = 2.63\;\mathrm{V}$$`,
        },
        {
          id: 'chem-8-1-pp2',
          number: '8.1.2',
          title: 'Atmospheric Photodissociation of $\\ce{N2}$ vs. Ozone ($\\ce{O3}$)',
          difficulty: 'Standard',
          promptTex: String.raw`The bond dissociation energy of $\ce{N2}$ is $945.4\;\mathrm{kJ\cdot mol^{-1}}$, whereas breaking one $\ce{O-O}$ bond in ozone ($\ce{O3 -> O2 + O}$) requires only $105\;\mathrm{kJ\cdot mol^{-1}}$. Compute the maximum wavelength $\lambda_{\max}$ (in $\mathrm{nm}$) capable of cleaving each molecule and identify their spectral regions.`,
          hintTex: String.raw`Use $\lambda_{\max} = \dfrac{N_A h c}{E_m}$ with $N_A h c = 1.1963 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}$.`,
          solutionTex: String.raw`For $\ce{N2}$:
$$\lambda_{\max}(\ce{N2}) = \dfrac{1.19627 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}}{945.4\;\mathrm{kJ\cdot mol^{-1}}} = 126.5\;\mathrm{nm}\;(\text{vacuum ultraviolet})$$
For $\ce{O3}$:
$$\lambda_{\max}(\ce{O3}) = \dfrac{1.19627 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}}{105\;\mathrm{kJ\cdot mol^{-1}}} = 1139\;\mathrm{nm}\;(\text{near-infrared})$$
This large gap explains why stratospheric $\ce{N2}$ is photochemically inert except in the upper thermosphere, while $\ce{O3}$ absorbs solar UV and visible radiation effortlessly.`,
        },
        {
          id: 'chem-8-1-pp3',
          number: '8.1.3',
          title: 'Fractional Energy Loss in $120^\\circ$ Compton Scattering',
          difficulty: 'Derivation',
          promptTex: String.raw`An X-ray photon of initial wavelength $\lambda = 100.0\;\mathrm{pm}$ scatters off a free stationary electron at $\theta = 120^\circ$. Calculate (a) the Compton wavelength shift $\Delta\lambda$, (b) the scattered wavelength $\lambda'$, and (c) the exact fraction of the photon's initial energy transferred to the electron, $\dfrac{K_e}{E_\gamma}$.`,
          hintTex: String.raw`Use $\cos 120^\circ = -\dfrac{1}{2}$ and note that $\dfrac{E_\gamma - E_\gamma'}{E_\gamma} = 1 - \dfrac{\lambda}{\lambda'} = \dfrac{\Delta\lambda}{\lambda'}$.`,
          solutionTex: String.raw`**(a) Compton shift:**
$$\Delta\lambda = \lambda_C \left(1 - \cos 120^\circ\right) = (2.4263\;\mathrm{pm})\left(1 - \left(-\dfrac{1}{2}\right)\right) = 3.639\;\mathrm{pm}$$
**(b) Scattered wavelength:**
$$\lambda' = 100.0 + 3.639 = 103.64\;\mathrm{pm}$$
**(c) Fractional energy transfer:**
$$\dfrac{K_e}{E_\gamma} = \dfrac{E_\gamma - E_\gamma'}{E_\gamma} = \dfrac{\dfrac{hc}{\lambda} - \dfrac{hc}{\lambda'}}{\dfrac{hc}{\lambda}} = \dfrac{\lambda' - \lambda}{\lambda'} = \dfrac{\Delta\lambda}{\lambda'} = \dfrac{3.639\;\mathrm{pm}}{103.64\;\mathrm{pm}} = 0.0351 = 3.51\%$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Wave Speed and Wavenumber',
          formulaTex: String.raw`c = \lambda\nu, \qquad \tilde{\nu} = \dfrac{1}{\lambda} = \dfrac{\nu}{c}`,
          conditionNote: String.raw`Exact vacuum speed $c = 2.99792458 \times 10^8\;\mathrm{m\cdot s^{-1}}$.`,
        },
        {
          name: 'Wien Displacement and Stefan-Boltzmann Laws',
          formulaTex: String.raw`\lambda_{\max} T = 2.8978 \times 10^{-3}\;\mathrm{m\cdot K}, \qquad I = \sigma T^4`,
          conditionNote: String.raw`Applies to ideal thermal blackbody radiators; $\sigma = 5.6704 \times 10^{-8}\;\mathrm{W\cdot m^{-2}\cdot K^{-4}}$.`,
        },
        {
          name: 'Photon and Molar Photon Energy',
          formulaTex: String.raw`E_\gamma = h\nu = \dfrac{hc}{\lambda}, \qquad E_m = N_A E_\gamma = \dfrac{N_A hc}{\lambda}`,
          conditionNote: String.raw`$hc = 1239.84\;\mathrm{eV\cdot nm}$; $N_A hc = 1.1963 \times 10^5\;\mathrm{kJ\cdot nm\cdot mol^{-1}}$.`,
        },
        {
          name: 'Einstein Photoelectric Equation',
          formulaTex: String.raw`K_{\max} = \dfrac{1}{2} m_e v_{\max}^2 = e V_{\mathrm{stop}} = h\nu - \Phi = \dfrac{hc}{\lambda} - \Phi`,
          conditionNote: String.raw`Emission occurs only when $\nu \ge \nu_0 = \dfrac{\Phi}{h}$ ($\lambda \le \lambda_0$).`,
        },
        {
          name: 'Photon Momentum and Compton Shift',
          formulaTex: String.raw`p_\gamma = \dfrac{h}{\lambda}, \qquad \Delta\lambda = \lambda' - \lambda = \dfrac{h}{m_e c}(1 - \cos\theta)`,
          conditionNote: String.raw`Electron Compton wavelength $\lambda_C = \dfrac{h}{m_e c} = 2.4263\;\mathrm{pm}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Assuming brighter light increases photoelectron speed $v_{\max}$; higher intensity increases only the photon flux and photocurrent, while $K_{\max}$ depends strictly on frequency $\nu$.`,
        String.raw`Forgetting to convert wavelength from $\mathrm{nm}$ to $\mathrm{m}$ when using $h$ in $\mathrm{J\cdot s}$ and $c$ in $\mathrm{m\cdot s^{-1}}$, producing errors by a factor of $10^9$.`,
        String.raw`Confusing single-photon energy $E_\gamma$ (order $10^{-19}\;\mathrm{J}$) with molar photon energy $E_m = N_A E_\gamma$ (order $10^2\;\mathrm{kJ\cdot mol^{-1}}$) in bond-cleavage problems.`,
        String.raw`Using $K_{\max}$ in $\mathrm{eV}$ directly inside $v_{\max} = \sqrt{\dfrac{2 K_{\max}}{m_e}}$ without first converting $\mathrm{eV}$ to joules ($1\;\mathrm{eV} = 1.6022 \times 10^{-19}\;\mathrm{J}$).`,
      ],
    },
    {
      id: 'chem-8-2',
      chapterNumber: 8,
      sectionCode: '8.2',
      title: 'Atomic Line Spectra and the Bohr-Rydberg Model of Hydrogenic Atoms',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-1'],
      toolConnections: [
        {
          pageId: 'rydberg-spectroscopy',
          label: 'Prism Goniometer & Rydberg Lab',
          context: 'Measure hydrogen and deuterium Balmer emission lines and extract the Rydberg constant.',
        },
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: 'Compare discrete atomic emission lines across excited elements.',
        },
      ],
      mathConnections: [
        {
          sectionId: '8-4',
          sectionCode: '8.4',
          label: 'Spectral Decomposition',
          context: 'Discrete spectral series, Ritz combination sums, and convergence limits.',
        },
      ],
      learningObjectives: [
        String.raw`Distinguish continuous spectra from discrete atomic emission and absorption line spectra, and identify the Lyman, Balmer, Paschen, Brackett, and Pfund series of hydrogen.`,
        String.raw`Derive Bohr's quantized radii $r_n = \dfrac{n^2 a_0}{Z}$, orbital speeds $v_n = \dfrac{Z\alpha c}{n}$, and energies $E_n = -\dfrac{Z^2 R_H}{n^2}$ for one-electron (hydrogenic) species using Coulomb mechanics, quantized angular momentum, and the virial theorem.`,
        String.raw`Apply the reduced-mass correction $\mu = \dfrac{m_e M_{\mathrm{nuc}}}{m_e + M_{\mathrm{nuc}}}$ to calculate spectroscopic isotope shifts between hydrogen ($\ce{^1H}$) and deuterium ($\ce{^2D}$) as well as exotic atoms like positronium.`,
        String.raw`Predict series convergence limits, ionization energies from ground or excited states, and total emission line counts $\binom{n}{2} = \dfrac{n(n-1)}{2}$, while identifying the exact physical failures of Bohr's model.`,
      ],
      overviewTex: String.raw`Passing electrical discharge light from low-pressure hydrogen gas through a prism produces not a continuous rainbow, but razor-sharp colored **line spectra** unique to the element. In $1913$, Niels Bohr merged Rutherford's nuclear atom with Planck-Einstein quantization to derive the exact **Rydberg spectral ladder** from first principles, turning atomic spectroscopy into a quantitative ruler for electronic energy levels.`,
      lectureBlocks: [
        {
          id: 'chem-8-2-b1',
          heading: '1. Atomic Line Spectra and the Empirical Balmer-Rydberg Equation',
          bodyTex: String.raw`Unlike a glowing solid blackbody, an excited monatomic gas emits light only at discrete wavelengths (**emission line spectrum**); conversely, cool gas of the same element absorbs light at the exact same wavelengths (**absorption line spectrum**). In $1885$, Johann Balmer found that the four visible emission lines of hydrogen ($656.3$, $486.1$, $434.0$, and $410.2\;\mathrm{nm}$) obey a simple integer-reciprocal pattern, soon generalized by Johannes Rydberg into the **Rydberg equation** for all hydrogen transitions between lower level $n_1$ and upper level $n_2$ ($n_2 > n_1$):
$$\tilde{\nu} = \dfrac{1}{\lambda} = R_{\ce{H}} \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)$$
where the experimental Rydberg constant for protium ($\ce{^1H}$) is $R_{\ce{H}} = 1.096776 \times 10^7\;\mathrm{m^{-1}}$ (and $R_\infty = 1.097373 \times 10^7\;\mathrm{m^{-1}}$ for an infinitely massive nucleus). Each fixed lower level $n_1$ defines an entire **spectral series** that crowds together toward a shortest-wavelength **series limit** as $n_2 \to \infty$:

$$\begin{array}{lcccl}
\hline
\textbf{Series Name} & n_1 & n_2 & \textbf{Series Limit } \lambda_\infty\;(\mathrm{nm}) & \textbf{Spectral Region} \\
\hline
\text{Lyman} & 1 & 2, 3, 4, \dots & 91.18 & \text{Ultraviolet (UV)} \\
\text{Balmer} & 2 & 3, 4, 5, \dots & 364.7 & \text{Visible \& Near-UV} \\
\text{Paschen} & 3 & 4, 5, 6, \dots & 820.6 & \text{Near-Infrared} \\
\text{Brackett} & 4 & 5, 6, 7, \dots & 1459 & \text{Infrared} \\
\text{Pfund} & 5 & 6, 7, 8, \dots & 2279 & \text{Far-Infrared} \\
\hline
\end{array}$$
Notice also the **Ritz combination principle**: because transition frequencies are differences of energy terms, $\nu_{3 \to 1} = \nu_{3 \to 2} + \nu_{2 \to 1}$ (frequencies and wavenumbers add directly; wavelengths do not).`,
        },
        {
          id: 'chem-8-2-b2',
          heading: '2. Derivation of Bohr’s Quantized Orbits and Hydrogenic Energy Levels',
          bodyTex: String.raw`In classical electrodynamics, an orbiting electron accelerates continuously and should radiate away its energy, spiraling into the nucleus in $\sim 10^{-11}\;\mathrm{s}$. Bohr bypassed this catastrophe for a one-electron **hydrogenic** system (nuclear charge $+Ze$: $\ce{H}$, $\ce{He^+}$, $\ce{Li^{2+}}$, $\ce{Be^{3+}}$) with three postulates:
1. **Stationary states:** The electron moves in circular orbits of radius $r$ under Coulomb attraction without radiating:
$$\dfrac{m_e v^2}{r} = \dfrac{Z e^2}{4\pi \varepsilon_0 r^2} \implies m_e v^2 = \dfrac{Z e^2}{4\pi \varepsilon_0 r}$$
2. **Angular momentum quantization:** Only orbits whose orbital angular momentum is an integer multiple of $\hbar = \dfrac{h}{2\pi}$ are allowed:
$$L = m_e v r = n \hbar \qquad (n = 1, 2, 3, \dots)$$
3. **Radiative transitions (Bohr frequency condition):** Light is emitted or absorbed only during jumps between stationary states $n_i$ and $n_f$:
$$h\nu = |\Delta E| = |E_f - E_i|$$

Substituting $v = \dfrac{n\hbar}{m_e r}$ into the centripetal force equation solves directly for the quantized **Bohr radii** and **orbital speeds**:
$$r_n = \dfrac{n^2}{Z}\left(\dfrac{4\pi\varepsilon_0 \hbar^2}{m_e e^2}\right) = \dfrac{n^2 a_0}{Z}, \qquad v_n = \dfrac{Z e^2}{4\pi\varepsilon_0 n \hbar} = \dfrac{Z \alpha c}{n}$$
where the **Bohr radius** is $a_0 = 52.918\;\mathrm{pm}$ ($0.52918\;\text{\AA}$) and the dimensionless **fine-structure constant** is $\alpha = \dfrac{e^2}{4\pi\varepsilon_0 \hbar c} \approx \dfrac{1}{137.036}$. Thus in the $n=1$ state of hydrogen, the electron moves at $v_1 \approx \dfrac{c}{137} \approx 2.19 \times 10^6\;\mathrm{m\cdot s^{-1}}$ (non-relativistic for small $Z$, though relativistic corrections grow as $(Z\alpha)^2$ for heavy nuclei).

Evaluating the kinetic energy $K_n = \dfrac{1}{2} m_e v_n^2$ and Coulomb potential energy $V_n = -\dfrac{Z e^2}{4\pi\varepsilon_0 r_n}$ demonstrates the **Coulomb virial theorem**:
$$K_n = -\dfrac{1}{2} V_n, \qquad E_n = K_n + V_n = \dfrac{1}{2} V_n = -K_n$$
Substituting $r_n = \dfrac{n^2 a_0}{Z}$ yields the exact **hydrogenic energy ladder**:
$$E_n = -\dfrac{Z^2}{n^2}\left(\dfrac{m_e e^4}{8 \varepsilon_0^2 h^2}\right) = -\dfrac{Z^2 R_H}{n^2}$$
where the infinite-mass Rydberg energy unit is:
$$R_H = h c R_\infty = 2.17987 \times 10^{-18}\;\mathrm{J} = 13.6057\;\mathrm{eV} = 1312.75\;\mathrm{kJ\cdot mol^{-1}}$$
Notice the physical meaning of the negative sign: the zero of energy ($E_\infty = 0$) corresponds to a stationary free electron infinitely far from the nucleus. Every bound state has $E_n < 0$, with the **ground state** ($n = 1$) lowest in energy and **excited states** ($n = 2, 3, \dots$) converging densely toward $0$.`,
        },
        {
          id: 'chem-8-2-b3',
          heading: '3. Reduced Mass, Deuterium Isotope Shifts, and Ionization',
          bodyTex: String.raw`In reality, both the electron ($m_e$) and nucleus ($M_{\mathrm{nuc}}$) orbit their mutual center of mass. Replacing $m_e$ throughout Bohr's derivation with the two-body **reduced mass** $\mu$ yields exact nuclear-mass scaling:
$$\mu = \dfrac{m_e M_{\mathrm{nuc}}}{m_e + M_{\mathrm{nuc}}}, \qquad r_n = \dfrac{n^2 a_0}{Z}\left(\dfrac{m_e}{\mu}\right), \qquad E_n = -\dfrac{Z^2 R_H}{n^2}\left(\dfrac{\mu}{m_e}\right)$$
Consequently, the species-specific wavenumber Rydberg constant is $R_M = R_\infty \left(\dfrac{\mu}{m_e}\right)$. Because a deuteron ($\ce{^2H^+}$) has nearly twice the mass of a proton ($\ce{^1H^+}$), $\mu_{\ce{D}} > \mu_{\ce{H}}$ by $0.0272\%$, shifting every deuterium line to slightly shorter wavelengths than protium. Harold Urey exploited this minute $0.179\;\mathrm{nm}$ Balmer-$\alpha$ shift in $1931$ to discover deuterium (earning the $1934$ Nobel Prize in Chemistry).

For a hydrogenic ion in level $n$, the **ionization energy** required to strip the electron completely ($n \to \infty$) is simply:
$$\mathrm{IE}_n = E_\infty - E_n = +\dfrac{Z^2 R_H}{n^2}\left(\dfrac{\mu}{m_e}\right)$$
If an ensemble of hydrogen atoms is excited to principal level $n_{\max}$, electrons can cascade downward through any pair of levels $(n_2, n_1)$ with $1 \le n_1 < n_2 \le n_{\max}$, generating at most:
$$N_{\mathrm{lines}} = \binom{n_{\max}}{2} = \dfrac{n_{\max}(n_{\max} - 1)}{2}$$
distinct emission wavelengths.`,
        },
        {
          id: 'chem-8-2-b4',
          heading: '4. Successes and Fundamental Failures of the Bohr Model',
          bodyTex: String.raw`Bohr's theory achieved close quantitative agreement for one-electron species ($\ce{H}$, $\ce{He^+}$, $\ce{Li^{2+}}$), deriving $R_\infty$ to four significant digits from fundamental constants alone. Yet it failed decisively on five fronts:
1. **Multielectron atoms:** Even two-electron neutral helium ($\ce{He}$) could not be solved accurately because electron-electron repulsion breaks planar circular orbits.
2. **Line intensities and selection rules:** Bohr's model predicted wavelengths but could not explain why certain transitions are bright while others are forbidden.
3. **Fine structure and Zeeman splitting:** High-resolution spectrographs revealed closely spaced doublets and magnetic-field splittings that required intrinsic electron spin and quantized angular momentum projections.
4. **Chemical bonding:** Flat circular orbits could not explain directional tetrahedral bonds in $\ce{CH4}$ or covalent pairing in $\ce{H2}$.
5. **Heisenberg incompatibility:** Specifying a sharp circular radius $r_n$ and exact tangential momentum simultaneously violates the quantum uncertainty principle.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-2-ex1',
          number: '8.2.1',
          title: 'Hydrogen vs. Deuterium Balmer-$\\alpha$ Isotope Shift and Series Limits',
          promptTex: String.raw`Using $R_\infty = 1.097373 \times 10^7\;\mathrm{m^{-1}}$, $m_e = 9.10938 \times 10^{-31}\;\mathrm{kg}$, $m_p = 1.67262 \times 10^{-27}\;\mathrm{kg}$, and $m_d = 3.34358 \times 10^{-27}\;\mathrm{kg}$, compute (a) the finite-mass Rydberg constants $R_{\ce{H}}$ and $R_{\ce{D}}$, (b) the vacuum Balmer-$\alpha$ ($n = 3 \to 2$) wavelengths of $\ce{^1H}$ and $\ce{^2D}$ along with their isotope shift $\Delta\lambda$ in $\mathrm{pm}$, and (c) the Balmer and Lyman series limits for $\ce{^1H}$.`,
          stepsNote: String.raw`Keep six significant figures throughout the reduced-mass ratios because the isotope shift lies in the fourth significant digit.`,
          solutionTex: String.raw`**(a) Finite-mass Rydberg constants:**
$$\dfrac{\mu_{\ce{H}}}{m_e} = \dfrac{m_p}{m_p + m_e} = \dfrac{1.67262 \times 10^{-27}}{1.67262 \times 10^{-27} + 9.10938 \times 10^{-31}} = 0.9994557$$
$$\dfrac{\mu_{\ce{D}}}{m_e} = \dfrac{m_d}{m_d + m_e} = \dfrac{3.34358 \times 10^{-27}}{3.34358 \times 10^{-27} + 9.10938 \times 10^{-31}} = 0.9997276$$
Multiplying by $R_\infty = 1.097373 \times 10^7\;\mathrm{m^{-1}}$:
$$R_{\ce{H}} = 1.096776 \times 10^7\;\mathrm{m^{-1}}, \qquad R_{\ce{D}} = 1.097074 \times 10^7\;\mathrm{m^{-1}}$$

**(b) Balmer-$\alpha$ ($3 \to 2$) wavelengths and isotope shift:**
Since $\dfrac{1}{2^2} - \dfrac{1}{3^2} = \dfrac{1}{4} - \dfrac{1}{9} = \dfrac{5}{36}$:
$$\lambda_{\ce{H}}(3 \to 2) = \dfrac{36}{5 R_{\ce{H}}} = \dfrac{7.2}{1.096776 \times 10^7\;\mathrm{m^{-1}}} = 656.470\;\mathrm{nm}$$
$$\lambda_{\ce{D}}(3 \to 2) = \dfrac{36}{5 R_{\ce{D}}} = \dfrac{7.2}{1.097074 \times 10^7\;\mathrm{m^{-1}}} = 656.291\;\mathrm{nm}$$
$$\Delta\lambda = \lambda_{\ce{H}} - \lambda_{\ce{D}} = 0.179\;\mathrm{nm} = 179\;\mathrm{pm}$$

**(c) Series limits ($n_2 \to \infty$) for $\ce{^1H}$:**
$$\lambda_{\mathrm{Balmer},\infty} = \dfrac{4}{R_{\ce{H}}} = 364.7\;\mathrm{nm}\;(\text{near-UV}), \qquad \lambda_{\mathrm{Lyman},\infty} = \dfrac{1}{R_{\ce{H}}} = 91.18\;\mathrm{nm}\;(\text{vacuum UV})$$`,
        },
        {
          id: 'chem-8-2-ex2',
          number: '8.2.2',
          title: 'Bohr Mechanics and Ultraviolet Emission of Hydrogenic $\\ce{Li^{2+}}$',
          promptTex: String.raw`Consider the one-electron ion $\ce{Li^{2+}}$ ($Z = 3$, neglecting the small reduced-mass correction). In the $n = 2$ state, compute (a) the orbital radius $r_2$ (in $\mathrm{pm}$), (b) the orbital speed $v_2$ (as a fraction of $c$), and (c) the kinetic energy $K_2$, potential energy $V_2$, and total energy $E_2$ (in $\mathrm{eV}$). (d) Find the wavelength $\lambda$ emitted during the transition $n = 4 \to n = 2$.`,
          stepsNote: String.raw`Use $Z = 3$ in $r_n = \dfrac{n^2 a_0}{Z}$, $v_n = \dfrac{Z\alpha c}{n}$, and $E_n = -\dfrac{Z^2 R_H}{n^2}$ together with the virial relations $K_n = -E_n$ and $V_n = 2 E_n$.`,
          solutionTex: String.raw`**(a) Orbital radius:**
$$r_2 = \dfrac{2^2 a_0}{3} = \dfrac{4(52.918\;\mathrm{pm})}{3} = 70.56\;\mathrm{pm}$$

**(b) Orbital speed:**
$$\dfrac{v_2}{c} = \dfrac{Z \alpha}{n} = \dfrac{3}{2(137.036)} = 0.01095 \implies v_2 = 3.28 \times 10^6\;\mathrm{m\cdot s^{-1}}$$

**(c) Energies in $n = 2$:**
$$E_2 = -\dfrac{Z^2 R_H}{n^2} = -\dfrac{3^2 (13.606\;\mathrm{eV})}{2^2} = -30.61\;\mathrm{eV}$$
By the virial theorem:
$$K_2 = -E_2 = +30.61\;\mathrm{eV}, \qquad V_2 = 2 E_2 = -61.23\;\mathrm{eV}$$

**(d) Emission wavelength for $n = 4 \to 2$:**
$$\dfrac{1}{\lambda} = R_\infty Z^2 \left(\dfrac{1}{2^2} - \dfrac{1}{4^2}\right) = (1.09737 \times 10^7\;\mathrm{m^{-1}})(9)\left(\dfrac{3}{16}\right) = 1.8518 \times 10^7\;\mathrm{m^{-1}}$$
$$\lambda = \dfrac{1}{1.8518 \times 10^7\;\mathrm{m^{-1}}} = 54.00\;\mathrm{nm}\;(\text{extreme UV})$$`,
        },
        {
          id: 'chem-8-2-ex3',
          number: '8.2.3',
          title: 'Photoionization from Excited Hydrogen and Cascade Line Counting',
          promptTex: String.raw`(a) A hydrogen atom already in its $n = 2$ state absorbs a $200.0\;\mathrm{nm}$ ultraviolet photon. Show that the atom is ionized and calculate the kinetic energy (in $\mathrm{eV}$) and speed (in $\mathrm{m\cdot s^{-1}}$) of the ejected electron. (b) If a gas of hydrogen atoms is excited to $n = 5$, how many distinct emission lines can appear across all spectral series, and how many lie in the visible Balmer series?`,
          stepsNote: String.raw`Ionization from $n = 2$ requires $\mathrm{IE}_2 = |E_2| = \dfrac{R_H}{4}$; any excess photon energy becomes electron kinetic energy.`,
          solutionTex: String.raw`**(a) Photoionization from $n = 2$:**
The incident photon energy is:
$$E_\gamma = \dfrac{h c}{\lambda} = \dfrac{1.98645 \times 10^{-25}\;\mathrm{J\cdot m}}{200.0 \times 10^{-9}\;\mathrm{m}} = 9.932 \times 10^{-19}\;\mathrm{J}\;(6.199\;\mathrm{eV})$$
The ionization threshold from $n = 2$ is:
$$\mathrm{IE}_2 = \dfrac{R_H}{2^2} = \dfrac{2.1799 \times 10^{-18}\;\mathrm{J}}{4} = 5.450 \times 10^{-19}\;\mathrm{J}\;(3.401\;\mathrm{eV})$$
Because $E_\gamma > \mathrm{IE}_2$, the electron escapes with kinetic energy:
$$K_e = E_\gamma - \mathrm{IE}_2 = (9.932 - 5.450) \times 10^{-19}\;\mathrm{J} = 4.483 \times 10^{-19}\;\mathrm{J} = 2.80\;\mathrm{eV}$$
Its speed is:
$$v_e = \sqrt{\dfrac{2 K_e}{m_e}} = \sqrt{\dfrac{2(4.4825 \times 10^{-19}\;\mathrm{J})}{9.1094 \times 10^{-31}\;\mathrm{kg}}} = 9.92 \times 10^5\;\mathrm{m\cdot s^{-1}}$$

**(b) Cascade line counting from $n_{\max} = 5$:**
Total distinct downward transitions:
$$N_{\mathrm{lines}} = \dfrac{5(5 - 1)}{2} = 10\;\text{lines}$$
Specifically: $4$ Lyman ($5\to 1, 4\to 1, 3\to 1, 2\to 1$), $3$ visible Balmer ($5\to 2, 4\to 2, 3\to 2$), $2$ Paschen ($5\to 3, 4\to 3$), and $1$ Brackett ($5\to 4$).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-2-pp1',
          number: '8.2.1',
          title: 'Comparing $n = 4 \\to 2$ Emission in $\\ce{He^+}$ and Neutral $\\ce{H}$',
          difficulty: 'Foundational',
          promptTex: String.raw`Calculate the wavelength $\lambda$ (in $\mathrm{nm}$) emitted when $\ce{He^+}$ ($Z = 2$) relaxes from $n = 4 \to n = 2$, and compare against neutral $\ce{H}$ ($Z = 1$) using $R_\infty = 1.09737 \times 10^7\;\mathrm{m^{-1}}$.`,
          hintTex: String.raw`Remember that $\lambda$ scales as $\dfrac{1}{Z^2}$ for identical quantum-number jumps.`,
          solutionTex: String.raw`For $\ce{He^+}$ ($Z = 2$):
$$\dfrac{1}{\lambda} = (1.09737 \times 10^7\;\mathrm{m^{-1}})(2^2)\left(\dfrac{1}{2^2} - \dfrac{1}{4^2}\right) = (4.3895 \times 10^7)\left(\dfrac{3}{16}\right) = 8.2303 \times 10^6\;\mathrm{m^{-1}}$$
$$\lambda(\ce{He^+}) = 121.5\;\mathrm{nm}\;(\text{vacuum UV})$$
For $\ce{H}$ ($Z = 1$), the wavelength is $2^2 = 4$ times longer: $\lambda(\ce{H}) = 486.0\;\mathrm{nm}$ (blue-green Balmer-$\beta$ line). Note the astrophysical coincidence: $\ce{He^+}$ ($4 \to 2$) nearly overlaps $\ce{H}$ Lyman-$\alpha$ ($2 \to 1$, also $121.5\;\mathrm{nm}$).`,
        },
        {
          id: 'chem-8-2-pp2',
          number: '8.2.2',
          title: 'Identifying an Unknown Hydrogenic Ion from Its Spectrum',
          difficulty: 'Standard',
          promptTex: String.raw`A one-electron ion $\ce{X^{(Z-1)+}}$ emits a $41.01\;\mathrm{nm}$ photon during its $n = 3 \to n = 2$ transition. Identify the element $\ce{X}$ and compute its ground-state molar ionization energy in $\mathrm{kJ\cdot mol^{-1}}$.`,
          hintTex: String.raw`Solve $\dfrac{1}{\lambda} = R_\infty Z^2 \left(\dfrac{1}{2^2} - \dfrac{1}{3^2}\right)$ for $Z^2$, then scale hydrogen's $1312.75\;\mathrm{kJ\cdot mol^{-1}}$ by $Z^2$.`,
          solutionTex: String.raw`Solving for $Z^2$:
$$Z^2 = \dfrac{1}{\lambda R_\infty \left(\dfrac{1}{4} - \dfrac{1}{9}\right)} = \dfrac{36}{5(41.01 \times 10^{-9}\;\mathrm{m})(1.09737 \times 10^7\;\mathrm{m^{-1}})} = 16.00 \implies Z = 4$$
Thus the species is $\ce{Be^{3+}}$ (beryllium). Its ground-state molar ionization energy is:
$$\mathrm{IE}_1 = Z^2 N_A R_H = 16(1312.75\;\mathrm{kJ\cdot mol^{-1}}) = 2.100 \times 10^4\;\mathrm{kJ\cdot mol^{-1}}$$`,
        },
        {
          id: 'chem-8-2-pp3',
          number: '8.2.3',
          title: 'Exotic Positronium Atom ($e^- e^+$) via Reduced Mass',
          difficulty: 'Derivation',
          promptTex: String.raw`**Positronium** ($\mathrm{Ps}$) is a short-lived hydrogenic bound state consisting of one electron ($m_e$) and one positron ($e^+$, identical mass $m_e$, charge $+e$). Using the reduced-mass Bohr equations, compute (a) the reduced mass $\mu$ in units of $m_e$, (b) the ground-state Bohr radius $a_{\mathrm{Ps}}$ (in $\mathrm{pm}$), (c) the ground-state energy $E_1$ (in $\mathrm{eV}$), and (d) the Lyman-$\alpha$ ($2 \to 1$) emission wavelength $\lambda$ (in $\mathrm{nm}$).`,
          hintTex: String.raw`Compute $\mu = \dfrac{m_e \cdot m_e}{m_e + m_e} = \dfrac{m_e}{2}$ and substitute into $r_n \propto \dfrac{m_e}{\mu}$ and $E_n \propto \dfrac{\mu}{m_e}$.`,
          solutionTex: String.raw`**(a)** $\mu = \dfrac{m_e^2}{2 m_e} = \dfrac{1}{2} m_e$.
**(b)** Because $r_n$ scales inversely with $\mu$:
$$a_{\mathrm{Ps}} = 2 a_0 = 2(52.918\;\mathrm{pm}) = 105.8\;\mathrm{pm}$$
**(c)** Because $E_n$ scales directly with $\mu$:
$$E_1(\mathrm{Ps}) = -\dfrac{1}{2} R_H = -\dfrac{13.606\;\mathrm{eV}}{2} = -6.803\;\mathrm{eV}$$
**(d)** With $R_{\mathrm{Ps}} = \dfrac{1}{2} R_\infty$:
$$\dfrac{1}{\lambda} = \dfrac{1}{2} R_\infty \left(1 - \dfrac{1}{4}\right) = \dfrac{3}{8}(1.09737 \times 10^7\;\mathrm{m^{-1}}) = 4.1151 \times 10^6\;\mathrm{m^{-1}} \implies \lambda = 243.0\;\mathrm{nm}$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Hydrogenic Bohr Radii and Speeds',
          formulaTex: String.raw`r_n = \dfrac{n^2 a_0}{Z}\left(\dfrac{m_e}{\mu}\right), \qquad v_n = \dfrac{Z\alpha c}{n}`,
          conditionNote: String.raw`$a_0 = 52.918\;\mathrm{pm}$, $\alpha \approx \dfrac{1}{137.036}$; strictly 1-electron species.`,
        },
        {
          name: 'Hydrogenic Energy Levels and Virial Theorem',
          formulaTex: String.raw`E_n = -\dfrac{Z^2 R_H}{n^2}\left(\dfrac{\mu}{m_e}\right), \qquad K_n = -E_n = -\dfrac{1}{2} V_n`,
          conditionNote: String.raw`$R_H = 2.1799 \times 10^{-18}\;\mathrm{J} = 13.606\;\mathrm{eV} = 1312.75\;\mathrm{kJ\cdot mol^{-1}}$.`,
        },
        {
          name: 'Generalized Rydberg Wavenumber Equation',
          formulaTex: String.raw`\dfrac{1}{\lambda} = R_M Z^2 \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right), \qquad R_M = R_\infty \left(\dfrac{\mu}{m_e}\right)`,
          conditionNote: String.raw`Use $n_2 > n_1$; $R_\infty = 1.09737 \times 10^7\;\mathrm{m^{-1}}$, $R_{\ce{H}} = 1.09678 \times 10^7\;\mathrm{m^{-1}}$.`,
        },
        {
          name: 'Two-Body Reduced Mass',
          formulaTex: String.raw`\mu = \dfrac{m_e M_{\mathrm{nuc}}}{m_e + M_{\mathrm{nuc}}}`,
          conditionNote: String.raw`Accounts for nuclear motion and spectroscopic isotope shifts.`,
        },
        {
          name: 'Cascade Emission Line Count',
          formulaTex: String.raw`N_{\mathrm{lines}} = \dfrac{n_{\max}(n_{\max} - 1)}{2}`,
          conditionNote: String.raw`Maximum distinct lines from an ensemble excited to level $n_{\max}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying the single-electron Bohr formula $E_n = -\dfrac{Z^2 R_H}{n^2}$ to multielectron neutral atoms (like $\ce{He}$ or $\ce{Li}$) where electron-electron repulsion invalidates the formula.`,
        String.raw`Evaluating $\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}$ as $\dfrac{1}{(n_1 - n_2)^2}$, or forgetting to take the reciprocal of $\dfrac{1}{\lambda}$ at the final step.`,
        String.raw`Adding wavelengths instead of frequencies or wavenumbers when combining cascaded transitions ($\lambda_{3\to 1} \ne \lambda_{3\to 2} + \lambda_{2\to 1}$; use $\dfrac{1}{\lambda_{3\to 1}} = \dfrac{1}{\lambda_{3\to 2}} + \dfrac{1}{\lambda_{2\to 1}}$).`,
        String.raw`Confusing the sign of $\Delta E$: emission has $\Delta E = E_f - E_i < 0$ (photon released, $E_\gamma = |\Delta E| > 0$), while absorption has $\Delta E > 0$.`,
      ],
    },
    {
      id: 'chem-8-3',
      chapterNumber: 8,
      sectionCode: '8.3',
      title: 'Wave-Particle Duality, de Broglie Matter Waves, and the Heisenberg Uncertainty Principle',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-8-2'],
      mathConnections: [
        {
          sectionId: '8-4',
          sectionCode: '8.4',
          label: 'Spectral Decomposition',
          context: 'Fourier transform reciprocity between spatial localization and wavevector bandwidth.',
        },
      ],
      learningObjectives: [
        String.raw`Compute **de Broglie wavelengths** $\lambda = \dfrac{h}{p}$ for electrons accelerated across voltages ($p = \sqrt{2 m_e e \Delta V}$), thermal neutrons, and macroscopic objects, and explain Bragg crystal diffraction ($n\lambda = 2 d \sin\theta$).`,
        String.raw`Derive Bohr's angular momentum quantization ($L = n\hbar$) directly from de Broglie's circular standing-wave closure condition $2\pi r = n\lambda$.`,
        String.raw`Apply Heisenberg's **position-momentum uncertainty principle** ($\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2}$) to prove that confined particles possess nonzero kinetic energy and that electrons cannot reside permanently inside atomic nuclei.`,
        String.raw`Apply the **energy-time uncertainty relation** ($\Delta E\,\Delta t \ge \dfrac{\hbar}{2}$) to estimate natural spectral linewidths ($\Delta\nu \ge \dfrac{1}{4\pi\tau}$) of excited atomic states and ultrashort laser pulses.`,
      ],
      overviewTex: String.raw`If electromagnetic waves can behave as particles with momentum $p = \dfrac{h}{\lambda}$, Louis de Broglie asked in $1924$ whether nature is symmetric: do electrons and atoms exhibit wave properties? That insight transformed Bohr's ad hoc quantization rule into a standing-wave interference condition, sparked electron diffraction crystallography, and revealed Werner Heisenberg's **uncertainty principle**, abolishing deterministic classical trajectories at the atomic scale.`,
      lectureBlocks: [
        {
          id: 'chem-8-3-b1',
          heading: '1. de Broglie Matter Waves and Electron Diffraction',
          bodyTex: String.raw`Extending the photon momentum relation $p = \dfrac{h}{\lambda}$ to any material particle of mass $m$ and non-relativistic speed $v \ll c$, de Broglie proposed the **matter-wave relation**:
$$\lambda = \dfrac{h}{p} = \dfrac{h}{m v}$$
Three experimental regimes appear constantly in physical chemistry:
- **Electrons accelerated from rest across voltage $\Delta V$:** equating kinetic energy $\dfrac{p^2}{2 m_e} = e \Delta V$ gives:
$$\lambda = \dfrac{h}{\sqrt{2 m_e e \Delta V}} \approx \dfrac{1.2264\;\mathrm{nm}}{\sqrt{\Delta V\;(\text{in V})}}$$
- **Thermal gas particles or neutrons at temperature $T$:** using $p_{\mathrm{rms}} = \sqrt{3 m k_B T}$ gives $\lambda_{\mathrm{rms}} = \dfrac{h}{\sqrt{3 m k_B T}}$, while statistical mechanics defines the **thermal de Broglie wavelength**:
$$\lambda_{\mathrm{th}} = \dfrac{h}{\sqrt{2\pi m k_B T}}$$
Quantum degeneracy sets in whenever $\lambda_{\mathrm{th}}$ approaches or exceeds the mean interparticle spacing.
- **Macroscopic objects:** because $h \sim 10^{-34}\;\mathrm{J\cdot s}$, a pitched baseball has $\lambda \sim 10^{-34}\;\mathrm{m}$, twenty orders of magnitude smaller than a proton, rendering wave diffraction completely unobservable.

In $1927$, Clinton Davisson and Lester Germer (and independently George Paget Thomson) confirmed de Broglie's hypothesis by diffracting low-energy electron beams off crystalline nickel, observing sharp constructive interference peaks obeying **Bragg's diffraction law**:
$$n \lambda = 2 d \sin\theta \qquad (n = 1, 2, 3, \dots)$$
where $d$ is the interplanar lattice spacing and $\theta$ is the glancing angle. Today, low-energy electron diffraction (LEED), transmission electron microscopy (TEM), and neutron diffraction exploit matter waves directly to image crystal surfaces and hydrogen positions.`,
        },
        {
          id: 'chem-8-3-b2',
          heading: '2. Circular Standing Waves and Quantization of Angular Momentum',
          bodyTex: String.raw`de Broglie immediately provided a physical reason for Bohr's mysterious postulate $L = n\hbar$. If an electron bound in an orbit of radius $r$ behaves as a circular wave, the wave must meet itself smoothly in phase after every full circumference $2\pi r$; otherwise, successive windings interfere destructively and extinguish the state. Constructive self-closure requires an exact integer number $n$ of wavelengths around the circumference:
$$2\pi r = n \lambda \qquad (n = 1, 2, 3, \dots)$$
Substituting $\lambda = \dfrac{h}{p} = \dfrac{h}{m_e v}$ rearranges instantly into Bohr's quantization rule:
$$2\pi r = n \left(\dfrac{h}{m_e v}\right) \implies L = m_e v r = n \dfrac{h}{2\pi} = n\hbar$$
Quantization is therefore not an arbitrary mechanical decree: it is the direct consequence of **boundary conditions imposed on a confined wave**, exactly like the harmonic overtones of a guitar string pinned at both ends.`,
        },
        {
          id: 'chem-8-3-b3',
          heading: '3. The Heisenberg Uncertainty Principle and Confinement Energy',
          bodyTex: String.raw`A pure monochromatic wave ($\Delta\lambda = 0$, exact momentum $p = \dfrac{h}{\lambda}$) extends uniformly from $-\infty$ to $+\infty$, so its position is completely undefined ($\Delta x = \infty$). To localize a particle into a compact wave packet of width $\Delta x$, one must superpose a continuous spread of wavelengths (Fourier synthesis), inevitably introducing a momentum spread $\Delta p_x$. In $1927$, Werner Heisenberg (and Kennard for exact root-mean-square standard deviations $\sigma_x, \sigma_p$) proved the fundamental **position-momentum uncertainty principle**:
$$\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2} = \dfrac{h}{4\pi}$$
Crucially, this inequality is **not** a technological limitation of imperfect microscopes; it is an intrinsic property of wave-particle matter. Three key chemical consequences follow immediately:
1. **No classical orbits:** Localizing an electron to within $10\%$ of a Bohr radius ($\Delta x \approx 5\;\mathrm{pm}$) forces a speed uncertainty $\Delta v \ge 1.2 \times 10^7\;\mathrm{m\cdot s^{-1}}$, over five times larger than Bohr's orbital speed $v_1$.
2. **Stability of atoms (zero-point confinement kinetic energy):** Squeezing an electron into a region of size $\Delta x$ forces minimum momentum $p_{\min} \sim \Delta p \ge \dfrac{\hbar}{2\Delta x}$, driving up its kinetic energy as $K_{\min} \sim \dfrac{\hbar^2}{8 m_e (\Delta x)^2}$. Atoms settle at $r \sim a_0$ precisely where rising quantum confinement energy balances falling Coulomb attraction $-\dfrac{e^2}{4\pi\varepsilon_0 r}$.
3. **Absence of nuclear electrons:** Confining an electron inside a nuclear diameter ($\sim 5\;\mathrm{fm}$) demands kinetic energy near $20\;\mathrm{MeV}$, far exceeding typical nuclear binding energies per nucleon ($\sim 8\;\mathrm{MeV}$).`,
        },
        {
          id: 'chem-8-3-b4',
          heading: '4. Energy-Time Uncertainty and Natural Spectral Line Broadening',
          bodyTex: String.raw`Wave packets evolving in time obey an analogous Fourier reciprocity between the lifetime $\tau$ (or duration $\Delta t$) of an unstable quantum state and the intrinsic uncertainty $\Delta E$ in its energy:
$$\Delta E\,\Delta t \ge \dfrac{\hbar}{2}$$
An excited atomic state with a finite radiative lifetime $\tau$ before spontaneous emission cannot have an infinitely sharp energy. Its emitted spectral line therefore possesses an irreducible **natural linewidth** in frequency:
$$\Delta\nu = \dfrac{\Delta E}{h} \ge \dfrac{1}{4\pi \tau}$$
Shorter lifetimes produce broader spectral lines. Similarly, an ultrashort femtosecond laser pulse ($\Delta t \sim 10^{-14}\;\mathrm{s}$) cannot be monochromatic; it necessarily spans a broad band of frequencies (and wavelengths $\Delta\lambda \approx \dfrac{\lambda^2}{c}\Delta\nu$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-3-ex1',
          number: '8.3.1',
          title: 'de Broglie Wavelengths Across Scales and Bragg Electron Diffraction',
          promptTex: String.raw`Calculate the de Broglie wavelength $\lambda$ of (a) an electron accelerated from rest across $\Delta V = 150.0\;\mathrm{V}$, (b) a thermal neutron ($m_n = 1.6749 \times 10^{-27}\;\mathrm{kg}$) at $298.15\;\mathrm{K}$ using both $v_{\mathrm{rms}}$ and $\lambda_{\mathrm{th}}$, and (c) a $0.145\;\mathrm{kg}$ baseball thrown at $40.0\;\mathrm{m\cdot s^{-1}}$. (d) Determine the first-order ($n = 1$) Bragg diffraction angle $\theta$ when the $150.0\;\mathrm{V}$ electron beam strikes nickel planes separated by $d = 215\;\mathrm{pm}$.`,
          stepsNote: String.raw`Use $p = \sqrt{2 m_e e \Delta V}$ for accelerated electrons and $p_{\mathrm{rms}} = \sqrt{3 m_n k_B T}$ for thermal neutrons.`,
          solutionTex: String.raw`**(a) $150.0\;\mathrm{V}$ electron:**
$$p = \sqrt{2 m_e e \Delta V} = \sqrt{2(9.1094 \times 10^{-31}\;\mathrm{kg})(1.6022 \times 10^{-19}\;\mathrm{C})(150.0\;\mathrm{V})} = 6.617 \times 10^{-24}\;\mathrm{kg\cdot m\cdot s^{-1}}$$
$$\lambda_e = \dfrac{h}{p} = \dfrac{6.6261 \times 10^{-34}\;\mathrm{J\cdot s}}{6.6170 \times 10^{-24}\;\mathrm{kg\cdot m\cdot s^{-1}}} = 1.001 \times 10^{-10}\;\mathrm{m} = 100.1\;\mathrm{pm} = 1.001\;\text{\AA}$$

**(b) Thermal neutron at $298.15\;\mathrm{K}$:**
Using $p_{\mathrm{rms}} = \sqrt{3 m_n k_B T}$:
$$\lambda_{\mathrm{rms}} = \dfrac{6.6261 \times 10^{-34}}{\sqrt{3(1.6749 \times 10^{-27})(1.3806 \times 10^{-23})(298.15)}} = 145.7\;\mathrm{pm}$$
Using the thermal de Broglie definition $\lambda_{\mathrm{th}} = \dfrac{h}{\sqrt{2\pi m_n k_B T}}$ gives $\lambda_{\mathrm{th}} = 100.7\;\mathrm{pm}$. Both match interatomic crystal spacings, making thermal neutrons ideal for crystallography.

**(c) Macroscopic baseball:**
$$\lambda_{\mathrm{ball}} = \dfrac{6.6261 \times 10^{-34}\;\mathrm{J\cdot s}}{(0.145\;\mathrm{kg})(40.0\;\mathrm{m\cdot s^{-1}})} = 1.14 \times 10^{-34}\;\mathrm{m}$$

**(d) First-order Bragg angle on nickel ($d = 215\;\mathrm{pm}$):**
$$\sin\theta = \dfrac{n \lambda_e}{2 d} = \dfrac{1(100.14\;\mathrm{pm})}{2(215\;\mathrm{pm})} = 0.2329 \implies \theta = \arcsin(0.2329) = 13.5^\circ$$`,
        },
        {
          id: 'chem-8-3-ex2',
          number: '8.3.2',
          title: 'Heisenberg Confinement Energy: Atom vs. Atomic Nucleus',
          promptTex: String.raw`Estimate the minimum momentum uncertainty $\Delta p_x$ and corresponding minimum kinetic energy of an electron confined within (a) an atomic diameter $\Delta x = 100\;\mathrm{pm}$ and (b) an atomic nucleus of diameter $\Delta x = 5.0\;\mathrm{fm}$ ($5.0 \times 10^{-15}\;\mathrm{m}$). Explain why electrons cannot exist as permanent constituents of the nucleus.`,
          stepsNote: String.raw`Set $\Delta p_{\min} = \dfrac{\hbar}{2\Delta x}$. Check whether $\Delta p_{\min}$ is non-relativistic ($K \approx \dfrac{p^2}{2 m_e}$) or ultra-relativistic ($E \approx p c$, where $m_e c^2 = 0.511\;\mathrm{MeV}$).`,
          solutionTex: String.raw`**(a) Atomic confinement ($\Delta x = 1.00 \times 10^{-10}\;\mathrm{m}$):**
$$\Delta p_{\min} = \dfrac{\hbar}{2\Delta x} = \dfrac{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}}{2(1.00 \times 10^{-10}\;\mathrm{m})} = 5.273 \times 10^{-25}\;\mathrm{kg\cdot m\cdot s^{-1}}$$
$$\Delta v_{\min} = \dfrac{\Delta p_{\min}}{m_e} = 5.79 \times 10^5\;\mathrm{m\cdot s^{-1}} \ll c$$
Taking $p_{\min} \approx \Delta p_{\min}$ gives a non-relativistic kinetic energy estimate:
$$K_{\min} \approx \dfrac{(\Delta p_{\min})^2}{2 m_e} = \dfrac{(5.273 \times 10^{-25})^2}{2(9.1094 \times 10^{-31})} = 1.526 \times 10^{-19}\;\mathrm{J} = 0.952\;\mathrm{eV}$$
This $\sim 1\;\mathrm{eV}$ scale matches actual valence electronic binding energies.

**(b) Nuclear confinement ($\Delta x = 5.0 \times 10^{-15}\;\mathrm{m}$):**
$$\Delta p_{\min} = \dfrac{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}}{2(5.0 \times 10^{-15}\;\mathrm{m})} = 1.055 \times 10^{-20}\;\mathrm{kg\cdot m\cdot s^{-1}}$$
Because $\Delta p_{\min} \gg m_e c = 2.73 \times 10^{-22}\;\mathrm{kg\cdot m\cdot s^{-1}}$, the electron is ultra-relativistic ($E \approx p c$):
$$E_{\min} \approx \Delta p_{\min}\,c = (1.0546 \times 10^{-20}\;\mathrm{kg\cdot m\cdot s^{-1}})(2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}}) = 3.162 \times 10^{-12}\;\mathrm{J} = 19.7\;\mathrm{MeV}$$
Such an electron would vastly overpower electrostatic binding ($\sim 1\;\mathrm{MeV}$) and escape immediately; electrons emitted in $\beta^-$ decay are created at the instant of neutron decay rather than stored pre-existing inside the nucleus.`,
        },
        {
          id: 'chem-8-3-ex3',
          number: '8.3.3',
          title: 'Natural Linewidth of Sodium $3p$ Emission vs. a Femtosecond Laser Pulse',
          promptTex: String.raw`(a) The excited $3p$ state of sodium responsible for the yellow $589\;\mathrm{nm}$ D-lines has a radiative lifetime $\tau = 16.4\;\mathrm{ns}$. Estimate its minimum energy uncertainty $\Delta E$ (in $\mathrm{eV}$) and natural frequency linewidth $\Delta\nu$ (in $\mathrm{MHz}$). (b) A Ti:sapphire laser centered at $\lambda = 800\;\mathrm{nm}$ generates ultrashort pulses of duration $\Delta t = 10.0\;\mathrm{fs}$. Estimate the minimum spectral bandwidth $\Delta\nu$ (in $\mathrm{THz}$) and wavelength spread $\Delta\lambda$ (in $\mathrm{nm}$).`,
          stepsNote: String.raw`Use $\Delta E \ge \dfrac{\hbar}{2\tau}$, $\Delta\nu = \dfrac{\Delta E}{h} \ge \dfrac{1}{4\pi\tau}$, and differentiate $\nu = \dfrac{c}{\lambda}$ to get $|\Delta\lambda| \approx \dfrac{\lambda^2}{c}\Delta\nu$.`,
          solutionTex: String.raw`**(a) Sodium $3p$ natural linewidth ($\tau = 16.4 \times 10^{-9}\;\mathrm{s}$):**
$$\Delta E \ge \dfrac{\hbar}{2\tau} = \dfrac{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}}{2(16.4 \times 10^{-9}\;\mathrm{s})} = 3.215 \times 10^{-27}\;\mathrm{J} = 2.01 \times 10^{-8}\;\mathrm{eV}$$
$$\Delta\nu \ge \dfrac{1}{4\pi\tau} = \dfrac{1}{4\pi(16.4 \times 10^{-9}\;\mathrm{s})} = 4.85 \times 10^6\;\mathrm{Hz} = 4.85\;\mathrm{MHz}$$
Because $\nu \approx 5.09 \times 10^{14}\;\mathrm{Hz}$, the natural fractional broadening $\dfrac{\Delta\nu}{\nu} \approx 10^{-8}$ is extraordinarily sharp.

**(b) Femtosecond laser pulse ($\Delta t = 10.0 \times 10^{-15}\;\mathrm{s}$):**
$$\Delta\nu \ge \dfrac{1}{4\pi(10.0 \times 10^{-15}\;\mathrm{s})} = 7.96 \times 10^{12}\;\mathrm{Hz} = 7.96\;\mathrm{THz}$$
Converting frequency spread to wavelength spread around $\lambda = 800\;\mathrm{nm}$:
$$\Delta\lambda \approx \dfrac{\lambda^2}{c}\,\Delta\nu = \dfrac{(800 \times 10^{-9}\;\mathrm{m})^2}{2.9979 \times 10^8\;\mathrm{m\cdot s^{-1}}}(7.958 \times 10^{12}\;\mathrm{s^{-1}}) = 1.70 \times 10^{-8}\;\mathrm{m} = 17.0\;\mathrm{nm}$$
Achieving femtosecond time resolution in femtochemistry inevitably sacrifices wavelength purity.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-3-pp1',
          number: '8.3.1',
          title: 'Accelerating Voltage of an Electron Microscope',
          difficulty: 'Foundational',
          promptTex: String.raw`What non-relativistic accelerating voltage $\Delta V$ (in $\mathrm{kV}$) is required to give electrons a de Broglie wavelength of $\lambda = 5.00\;\mathrm{pm}$?`,
          hintTex: String.raw`Solve $\lambda = \dfrac{h}{\sqrt{2 m_e e \Delta V}}$ for $\Delta V = \dfrac{h^2}{2 m_e e \lambda^2}$.`,
          solutionTex: String.raw`$$\Delta V = \dfrac{h^2}{2 m_e e \lambda^2} = \dfrac{(6.6261 \times 10^{-34}\;\mathrm{J\cdot s})^2}{2(9.1094 \times 10^{-31}\;\mathrm{kg})(1.6022 \times 10^{-19}\;\mathrm{C})(5.00 \times 10^{-12}\;\mathrm{m})^2} = 6.02 \times 10^4\;\mathrm{V} = 60.2\;\mathrm{kV}$$
(Real $60\;\mathrm{kV}$ TEM columns also include a small $\sim 6\%$ relativistic correction.)`,
        },
        {
          id: 'chem-8-3-pp2',
          number: '8.3.2',
          title: 'Uncertainty Limits: Dust Grain vs. Hydrogen Atom',
          difficulty: 'Foundational',
          promptTex: String.raw`Compute the minimum velocity uncertainty $\Delta v_x$ for (a) a $1.00\;\mathrm{mg}$ dust grain localized to $\Delta x = 1.00\;\mu\mathrm{m}$ and (b) a single hydrogen atom ($m_{\ce{H}} = 1.6726 \times 10^{-27}\;\mathrm{kg}$) localized to $\Delta x = 50.0\;\mathrm{pm}$.`,
          hintTex: String.raw`Use $\Delta v_x \ge \dfrac{\hbar}{2 m \Delta x}$ and convert $1.00\;\mathrm{mg} = 1.00 \times 10^{-6}\;\mathrm{kg}$.`,
          solutionTex: String.raw`**(a) Dust grain:**
$$\Delta v_x \ge \dfrac{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}}{2(1.00 \times 10^{-6}\;\mathrm{kg})(1.00 \times 10^{-6}\;\mathrm{m})} = 5.27 \times 10^{-23}\;\mathrm{m\cdot s^{-1}}\;(\text{imperceptible})$$
**(b) Hydrogen atom:**
$$\Delta v_x \ge \dfrac{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}}{2(1.6726 \times 10^{-27}\;\mathrm{kg})(50.0 \times 10^{-12}\;\mathrm{m})} = 630\;\mathrm{m\cdot s^{-1}}$$`,
        },
        {
          id: 'chem-8-3-pp3',
          number: '8.3.3',
          title: 'Davisson-Germer Electron Diffraction Peak',
          difficulty: 'Standard',
          promptTex: String.raw`In the classic Davisson-Germer experiment, electrons are accelerated through $\Delta V = 54.0\;\mathrm{V}$ and diffract off nickel crystal planes with spacing $d = 215\;\mathrm{pm}$. Calculate (a) the electron de Broglie wavelength $\lambda$ (in $\mathrm{pm}$) and (b) the first-order ($n = 1$) Bragg glancing angle $\theta$.`,
          hintTex: String.raw`Compute $\lambda = \dfrac{h}{\sqrt{2 m_e e \Delta V}}$ and then solve $\sin\theta = \dfrac{\lambda}{2 d}$.`,
          solutionTex: String.raw`**(a) de Broglie wavelength:**
$$\lambda = \dfrac{6.6261 \times 10^{-34}}{\sqrt{2(9.1094 \times 10^{-31})(1.6022 \times 10^{-19})(54.0)}} = 1.669 \times 10^{-10}\;\mathrm{m} = 166.9\;\mathrm{pm}$$
**(b) First-order Bragg angle:**
$$\sin\theta = \dfrac{166.9\;\mathrm{pm}}{2(215\;\mathrm{pm})} = 0.3881 \implies \theta = 22.8^\circ$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'de Broglie Matter-Wave Relation',
          formulaTex: String.raw`\lambda = \dfrac{h}{p} = \dfrac{h}{mv} = \dfrac{h}{\sqrt{2 m q \Delta V}}`,
          conditionNote: String.raw`Non-relativistic limit ($v \ll c$); $q \Delta V$ is kinetic energy gained across voltage $\Delta V$.`,
        },
        {
          name: 'Thermal de Broglie Wavelength',
          formulaTex: String.raw`\lambda_{\mathrm{th}} = \dfrac{h}{\sqrt{2\pi m k_B T}}`,
          conditionNote: String.raw`Quantum statistics dominate when $\lambda_{\mathrm{th}}$ approaches interparticle spacing.`,
        },
        {
          name: 'Bragg Diffraction and Circular Standing-Wave Closure',
          formulaTex: String.raw`n\lambda = 2 d \sin\theta, \qquad 2\pi r = n\lambda \iff L = n\hbar`,
          conditionNote: String.raw`$n = 1, 2, 3, \dots$ indexes constructive interference order.`,
        },
        {
          name: 'Heisenberg Uncertainty Relations',
          formulaTex: String.raw`\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2}, \qquad \Delta E\,\Delta t \ge \dfrac{\hbar}{2}`,
          conditionNote: String.raw`Fundamental limit for standard deviations; implies natural linewidth $\Delta\nu \ge \dfrac{1}{4\pi\tau}$.`,
        },
      ],
      commonMistakes: [
        String.raw`Applying $E = \dfrac{hc}{\lambda}$ to a massive particle such as an electron or neutron; $E = \dfrac{hc}{\lambda}$ holds *only* for massless photons, whereas non-relativistic massive particles obey $K = \dfrac{p^2}{2m} = \dfrac{h^2}{2 m \lambda^2}$.`,
        String.raw`Using $h$ instead of $\hbar = \dfrac{h}{2\pi}$ in Heisenberg's inequality $\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2} = \dfrac{h}{4\pi}$.`,
        String.raw`Substituting mass in grams instead of kilograms inside $\lambda = \dfrac{h}{mv}$ or $\Delta v \ge \dfrac{\hbar}{2 m \Delta x}$.`,
        String.raw`Treating the uncertainty principle as mere experimental clumsiness rather than an inescapable consequence of wave-packet Fourier duality.`,
      ],
    },
    {
      id: 'chem-8-4',
      chapterNumber: 8,
      sectionCode: '8.4',
      title: 'Wave Mechanics, the Schrödinger Equation, and Particle-in-a-Box Models',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-3'],
      toolConnections: [
        {
          pageId: 'particle-box',
          label: 'Particle in a Box & Polyene FEMO',
          context: 'Inspect quantized eigenstates, probability densities, zero-point energy, tunneling, and conjugated dye gaps.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-2',
          sectionCode: '9.2',
          label: 'Second-Order Boundary ODEs',
          context: 'Solving the 1D time-independent Schrodinger boundary-value problem.',
        },
        {
          sectionId: '14-1',
          sectionCode: '14.1',
          label: 'Standing Wave Eigenmodes',
          context: 'Nodal counting, orthogonality, and degeneracies in 1D, 2D, and 3D boxes.',
        },
      ],
      learningObjectives: [
        String.raw`State the **Born probability interpretation** of $\psi(x)$ ($|\psi(x)|^2 dx$), enforce normalization ($\int |\psi|^2 dx = 1$) and orthogonality, and evaluate expectation values $\langle A \rangle = \int \psi^* \hat{A} \psi\,dx$.`,
        String.raw`Solve the 1D **time-independent Schrödinger equation** for an infinite square well of length $L$, deriving $\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right)$, $E_n = \dfrac{n^2 h^2}{8 m L^2}$, zero-point energy, subinterval probabilities, and nodal counts.`,
        String.raw`Apply the **Free-Electron Molecular Orbital (FEMO)** particle-in-a-box model to predict $\mathrm{HOMO \to LUMO}$ electronic absorption wavelengths in conjugated polyenes and symmetric cyanine dyes.`,
        String.raw`Extend confinement to 2D/3D boxes (distinguishing symmetry vs. accidental **degeneracy**) and quantify exponential **quantum tunneling** ($T \approx e^{-2\kappa a}$) in scanning tunneling microscopy and proton transfer.`,
      ],
      overviewTex: String.raw`In $1926$, Erwin Schrödinger replaced classical trajectories with a partial differential wave equation whose solutions are spatial **wavefunctions** $\psi(\mathbf{r})$. The simplest solvable quantum system, a **particle in a 1D box**, reveals virtually every hallmark of quantum chemistry in transparent algebra: discrete energy levels, nonzero **zero-point energy**, standing-wave nodes, optical absorption in conjugated dyes, multidimensional degeneracy, and barrier **tunneling**.`,
      lectureBlocks: [
        {
          id: 'chem-8-4-b1',
          heading: '1. The Schrödinger Equation, Operators, and Born’s Probability Rule',
          bodyTex: String.raw`For a particle of mass $m$ moving in a time-independent potential energy field $V(x)$, the **1D time-independent Schrödinger equation** is an eigenvalue equation $\hat{H}\psi(x) = E\psi(x)$:
$$-\dfrac{\hbar^2}{2 m}\dfrac{d^2\psi(x)}{dx^2} + V(x)\psi(x) = E\psi(x)$$
Here the **Hamiltonian operator** $\hat{H} = \hat{T} + \hat{V} = -\dfrac{\hbar^2}{2m}\dfrac{d^2}{dx^2} + V(x)$ represents total energy. Every physically acceptable wavefunction $\psi(x)$ must be single-valued, continuous, finite everywhere, have a continuous first derivative $\dfrac{d\psi}{dx}$ wherever $V(x)$ is finite, and be **square-integrable**.

Max Born gave $\psi(x)$ its physical meaning: while $\psi(x)$ itself is a probability amplitude (and may be negative or complex), the squared modulus $|\psi(x)|^2 = \psi^*(x)\psi(x)$ is the **probability density**, meaning $|\psi(x)|^2 dx$ is the probability of locating the particle inside the infinitesimal interval $[x, x + dx]$. Total probability across all space must equal unity (**normalization**), distinct eigenstates are mutually **orthogonal**, and the average outcome of any observable $\hat{A}$ is its **expectation value**:
$$\int_{-\infty}^{\infty} |\psi(x)|^2\,dx = 1, \qquad \int_{-\infty}^{\infty} \psi_m^*(x)\psi_n(x)\,dx = \delta_{mn}, \qquad \langle A \rangle = \int_{-\infty}^{\infty} \psi^*(x)\hat{A}\psi(x)\,dx$$`,
        },
        {
          id: 'chem-8-4-b2',
          heading: '2. Exact Solution of the 1D Infinite Square Well (Particle in a Box)',
          bodyTex: String.raw`Consider a particle confined to $0 < x < L$ where $V(x) = 0$, bounded by impenetrable walls where $V(x) = \infty$ for $x \le 0$ and $x \ge L$. Outside the box, $\psi(x) = 0$ identically; inside, $\dfrac{d^2\psi}{dx^2} = -k^2 \psi$ with $k = \dfrac{\sqrt{2mE}}{\hbar}$, yielding the general solution $\psi(x) = A\sin(kx) + B\cos(kx)$.
- Continuity at $x = 0$ requires $\psi(0) = B = 0$.
- Continuity at $x = L$ requires $\psi(L) = A\sin(kL) = 0$. Setting $A = 0$ gives the unnormalizable trivial solution $\psi \equiv 0$, so $kL$ must be a positive integer multiple of $\pi$: $k_n = \dfrac{n\pi}{L}$ ($n = 1, 2, 3, \dots$; note $n = 0$ is strictly forbidden because $\sin 0 \equiv 0$).
- Normalizing $A^2 \int_0^L \sin^2\!\left(\dfrac{n\pi x}{L}\right)dx = A^2 \left(\dfrac{L}{2}\right) = 1$ gives $A = \sqrt{\dfrac{2}{L}}$.

Thus the exact **1D particle-in-a-box eigenstates and energies** are:
$$\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad E_n = \dfrac{n^2 h^2}{8 m L^2} \qquad (n = 1, 2, 3, \dots)$$
Five critical features govern every box state:
1. **Zero-point energy:** The lowest possible energy $E_1 = \dfrac{h^2}{8 m L^2} > 0$ is strictly positive, directly reflecting Heisenberg confinement ($\Delta x \le L$).
2. **Nodal structure:** State $\psi_n$ has exactly $n - 1$ interior **nodes** (points inside $(0, L)$ where $\psi_n = 0$). More nodes mean steeper curvature $\left|\dfrac{d^2\psi}{dx^2}\right|$ and higher kinetic energy.
3. **Subinterval probabilities:** Integrating $|\psi_n(x)|^2 = \dfrac{2}{L}\sin^2\!\left(\dfrac{n\pi x}{L}\right) = \dfrac{1}{L}\left[1 - \cos\!\left(\dfrac{2n\pi x}{L}\right)\right]$ over $[a, b]$ yields:
$$P(a \le x \le b) = \dfrac{b - a}{L} - \dfrac{1}{2 n \pi}\left[\sin\!\left(\dfrac{2 n \pi b}{L}\right) - \sin\!\left(\dfrac{2 n \pi a}{L}\right)\right]$$
4. **Expectation values and correspondence principle:** For every $n$, symmetry forces $\langle x \rangle = \dfrac{L}{2}$ and $\langle p_x \rangle = 0$, while $\langle x^2 \rangle = L^2\left(\dfrac{1}{3} - \dfrac{1}{2 n^2 \pi^2}\right)$ and $\langle p_x^2 \rangle = \dfrac{n^2 h^2}{4 L^2}$. As $n \to \infty$, the oscillatory term in $P(a \le x \le b)$ vanishes and $P \to \dfrac{b - a}{L}$, smoothly recovering the uniform classical probability distribution (**Bohr correspondence principle**).
5. **Transition spacing:** Adjacent energy gaps grow linearly with $n$: $\Delta E_{n \to n+1} = \dfrac{(2n + 1)h^2}{8 m L^2}$.`,
        },
        {
          id: 'chem-8-4-b3',
          heading: '3. Free-Electron Molecular Orbital (FEMO) Model for Conjugated Dyes',
          bodyTex: String.raw`In conjugated linear hydrocarbons (polyenes) and symmetric polymethine cyanine dyes, delocalized $\pi$-electrons move relatively freely along a planar carbon-nitrogen backbone of effective length $L$ (typically the sum of skeletal bond lengths plus one half-bond extension at each terminal atom). Placing $N_\pi$ (even) $\pi$-electrons into 1D box levels with at most $2$ opposite-spin electrons per level fills $n = 1, 2, \dots, n_{\mathrm{HOMO}}$ where $n_{\mathrm{HOMO}} = \dfrac{N_\pi}{2}$ and $n_{\mathrm{LUMO}} = n_{\mathrm{HOMO}} + 1$.

The lowest-energy optical absorption promotes one electron from $\mathrm{HOMO} \to \mathrm{LUMO}$:
$$\Delta E = E_{n_{\mathrm{HOMO}} + 1} - E_{n_{\mathrm{HOMO}}} = \dfrac{(2 n_{\mathrm{HOMO}} + 1) h^2}{8 m_e L^2} = \dfrac{(N_\pi + 1) h^2}{8 m_e L^2}, \qquad \lambda_{\max} = \dfrac{h c}{\Delta E} = \dfrac{8 m_e c L^2}{(N_\pi + 1) h}$$
Because $L$ grows roughly linearly with $N_\pi$ ($L \propto N_\pi$), the ratio $\dfrac{L^2}{N_\pi + 1}$ increases linearly with chain length. Extending conjugation therefore shifts $\lambda_{\max}$ systematically toward longer wavelengths (**bathochromic red shift**), turning colorless short chains (butadiene, UV) into vividly colored dyes (cyanines and carotenoids, visible). Symmetric cyanine dyes obey the flat-bottom FEMO box much more accurately than neutral polyenes because resonance equalizes all cyanine backbone bond lengths, whereas long neutral polyenes retain single/double bond alternation (Peierls dimerization).`,
        },
        {
          id: 'chem-8-4-b4',
          heading: '4. Multidimensional Boxes, Degeneracy, and Quantum Tunneling',
          bodyTex: String.raw`When a particle is confined to a 3D rectangular box of dimensions $L_x \times L_y \times L_z$, the Hamiltonian separates into three independent 1D terms ($\hat{H} = \hat{H}_x + \hat{H}_y + \hat{H}_z$). The wavefunction factors into a product and the energy sums over three independent quantum numbers $(n_x, n_y, n_z \ge 1)$:
$$\psi_{n_x, n_y, n_z}(x, y, z) = \sqrt{\dfrac{8}{L_x L_y L_z}}\sin\!\left(\dfrac{n_x \pi x}{L_x}\right)\sin\!\left(\dfrac{n_y \pi y}{L_y}\right)\sin\!\left(\dfrac{n_z \pi z}{L_z}\right)$$
$$E_{n_x, n_y, n_z} = \dfrac{h^2}{8 m}\left(\dfrac{n_x^2}{L_x^2} + \dfrac{n_y^2}{L_y^2} + \dfrac{n_z^2}{L_z^2}\right)$$
In a **cubic box** ($L_x = L_y = L_z = L$), distinct quantum states can share the exact same energy (**degeneracy**). For example, the first excited level ($n_x^2 + n_y^2 + n_z^2 = 6$) is **triply degenerate**: $(2,1,1)$, $(1,2,1)$, and $(1,1,2)$ share identical energy due to cubic symmetry. Even **accidental degeneracy** occurs when unrelated integer triples sum identically, such as $(3,3,3)$ and $(5,1,1)$ both yielding $27$.

If the potential wall has a **finite height** $V_0 > E$ instead of $\infty$, the wavefunction does not drop abruptly to zero at the wall. Inside the classically forbidden barrier ($E < V_0$), $\dfrac{d^2\psi}{dx^2} = +\kappa^2\psi$ produces real **exponential decay** $\psi(x) \propto e^{-\kappa x}$ with decay constant:
$$\kappa = \dfrac{\sqrt{2 m (V_0 - E)}}{\hbar}$$
If the barrier has finite thickness $a$, a nonzero wave amplitude emerges on the far side (**quantum tunneling**). For a wide/tall barrier ($\kappa a \gg 1$), the transmission probability scales exponentially with both barrier width $a$ and $\sqrt{m}$:
$$T \approx e^{-2\kappa a} = \exp\!\left(-\dfrac{2 a \sqrt{2 m (V_0 - E)}}{\hbar}\right)$$
This extreme sensitivity powers the **scanning tunneling microscope (STM)** (resolving single surface atoms because changing tip height by just $0.1\;\mathrm{nm}$ changes tunneling current by roughly an order of magnitude) and produces large hydrogen/deuterium kinetic isotope effects in enzymatic proton transfer.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-4-ex1',
          number: '8.4.1',
          title: 'Subinterval Probabilities in the 1D Box for $n = 1$ and $n = 2$',
          promptTex: String.raw`For a particle in a 1D infinite box on $[0, L]$, compute the exact probability of finding the particle in (a) the leftmost quarter $\left[0, \dfrac{L}{4}\right]$ and (b) the central half $\left[\dfrac{L}{4}, \dfrac{3L}{4}\right]$ for both the ground state ($n = 1$) and the first excited state ($n = 2$). Compare with the classical prediction.`,
          stepsNote: String.raw`Substitute $a$ and $b$ into $P(a \le x \le b) = \dfrac{b-a}{L} - \dfrac{1}{2n\pi}\left[\sin\!\left(\dfrac{2n\pi b}{L}\right) - \sin\!\left(\dfrac{2n\pi a}{L}\right)\right]$.`,
          solutionTex: String.raw`Classically, a particle bouncing back and forth at constant speed spends $25.0\%$ of its time in $\left[0, \dfrac{L}{4}\right]$ and $50.0\%$ in $\left[\dfrac{L}{4}, \dfrac{3L}{4}\right]$.

**Ground state ($n = 1$):**
- On $\left[0, \dfrac{L}{4}\right]$:
$$P_1\!\left(0, \dfrac{L}{4}\right) = \dfrac{1}{4} - \dfrac{1}{2\pi}\left[\sin\!\left(\dfrac{\pi}{2}\right) - \sin(0)\right] = \dfrac{1}{4} - \dfrac{1}{2\pi} = 0.2500 - 0.1592 = 0.0908\;(9.08\%)$$
- On $\left[\dfrac{L}{4}, \dfrac{3L}{4}\right]$:
$$P_1\!\left(\dfrac{L}{4}, \dfrac{3L}{4}\right) = \dfrac{1}{2} - \dfrac{1}{2\pi}\left[\sin\!\left(\dfrac{3\pi}{2}\right) - \sin\!\left(\dfrac{\pi}{2}\right)\right] = \dfrac{1}{2} - \dfrac{-1 - 1}{2\pi} = \dfrac{1}{2} + \dfrac{1}{\pi} = 0.8183\;(81.83\%)$$
Over $81\%$ of the $n=1$ probability clusters in the middle half because $\psi_1$ peaks at $x = \dfrac{L}{2}$.

**First excited state ($n = 2$):**
- On $\left[0, \dfrac{L}{4}\right]$:
$$P_2\!\left(0, \dfrac{L}{4}\right) = \dfrac{1}{4} - \dfrac{1}{4\pi}\left[\sin(\pi) - \sin(0)\right] = 0.2500\;(25.00\%)$$
- On $\left[\dfrac{L}{4}, \dfrac{3L}{4}\right]$:
$$P_2\!\left(\dfrac{L}{4}, \dfrac{3L}{4}\right) = \dfrac{1}{2} - \dfrac{1}{4\pi}\left[\sin(3\pi) - \sin(\pi)\right] = 0.5000\;(50.00\%)$$
Because $\psi_2$ has a node right at $x = \dfrac{L}{2}$ and completes an exact half-cycle on every quarter-box, these integrals happen to match the classical fractions exactly.`,
        },
        {
          id: 'chem-8-4-ex2',
          number: '8.4.2',
          title: 'FEMO Optical Gap Across a Homologous Series of Symmetric Cyanine Dyes',
          promptTex: String.raw`Consider two symmetric polymethine cyanine dyes of formula $\ce{[Me2N-(CH=CH)_k-CH=NMe2]^+}$ with average skeletal bond length $l_0 = 139\;\mathrm{pm}$: (a) Dye A ($k = 2$: $8$ $\pi$-electrons, box length $L = 8 l_0 = 1112\;\mathrm{pm}$) and (b) Dye B ($k = 3$: $10$ $\pi$-electrons, box length $L = 10 l_0 = 1390\;\mathrm{pm}$). Predict $\Delta E$ (in $\mathrm{eV}$) and the absorption peak $\lambda_{\max}$ (in $\mathrm{nm}$) for each dye.`,
          stepsNote: String.raw`Determine $n_{\mathrm{HOMO}} = \dfrac{N_\pi}{2}$ and $n_{\mathrm{LUMO}} = n_{\mathrm{HOMO}} + 1$, then evaluate $\Delta E = \dfrac{(N_\pi + 1) h^2}{8 m_e L^2}$.`,
          solutionTex: String.raw`**(a) Dye A ($N_\pi = 8$, $n_{\mathrm{HOMO}} = 4 \to n_{\mathrm{LUMO}} = 5$, $L = 1.112 \times 10^{-9}\;\mathrm{m}$):**
$$\Delta E_A = \dfrac{(5^2 - 4^2) h^2}{8 m_e L^2} = \dfrac{9(6.6261 \times 10^{-34}\;\mathrm{J\cdot s})^2}{8(9.1094 \times 10^{-31}\;\mathrm{kg})(1.112 \times 10^{-9}\;\mathrm{m})^2} = 4.385 \times 10^{-19}\;\mathrm{J} = 2.74\;\mathrm{eV}$$
$$\lambda_{\max,A} = \dfrac{h c}{\Delta E_A} = \dfrac{1.98645 \times 10^{-25}\;\mathrm{J\cdot m}}{4.3850 \times 10^{-19}\;\mathrm{J}} = 453\;\mathrm{nm}\;(\text{absorbs blue, appears yellow-orange})$$

**(b) Dye B ($N_\pi = 10$, $n_{\mathrm{HOMO}} = 5 \to n_{\mathrm{LUMO}} = 6$, $L = 1.390 \times 10^{-9}\;\mathrm{m}$):**
$$\Delta E_B = \dfrac{(6^2 - 5^2) h^2}{8 m_e L^2} = \dfrac{11(6.6261 \times 10^{-34}\;\mathrm{J\cdot s})^2}{8(9.1094 \times 10^{-31}\;\mathrm{kg})(1.390 \times 10^{-9}\;\mathrm{m})^2} = 3.430 \times 10^{-19}\;\mathrm{J} = 2.14\;\mathrm{eV}$$
$$\lambda_{\max,B} = \dfrac{1.98645 \times 10^{-25}\;\mathrm{J\cdot m}}{3.4300 \times 10^{-19}\;\mathrm{J}} = 579\;\mathrm{nm}\;(\text{absorbs yellow-orange, appears violet-blue})$$
Adding a single vinylene unit ($\ce{-CH=CH-}$) red-shifts the absorption peak by $+126\;\mathrm{nm}$ (closely matching the classic $+100\;\mathrm{nm}$ experimental vinylene shift of cyanine dyes).`,
        },
        {
          id: 'chem-8-4-ex3',
          number: '8.4.3',
          title: 'Exponential Height Sensitivity of a Scanning Tunneling Microscope (STM)',
          promptTex: String.raw`In an STM junction, electrons tunnel across a vacuum gap with effective barrier height $V_0 - E = 4.50\;\mathrm{eV}$ (typical metal work function). Calculate (a) the decay constant $\kappa$ (in $\mathrm{nm^{-1}}$), (b) the approximate tunneling probability $T \approx e^{-2\kappa a}$ at gap width $a_1 = 0.50\;\mathrm{nm}$ and $a_2 = 0.60\;\mathrm{nm}$, and (c) the factor by which the tunneling current drops when the tip retracts by just $0.10\;\mathrm{nm}$ ($1\;\text{\AA}$).`,
          stepsNote: String.raw`Convert $4.50\;\mathrm{eV}$ to joules before evaluating $\kappa = \dfrac{\sqrt{2 m_e (V_0 - E)}}{\hbar}$.`,
          solutionTex: String.raw`**(a) Tunneling decay constant:**
$$V_0 - E = (4.50\;\mathrm{eV})(1.6022 \times 10^{-19}\;\mathrm{J\cdot eV^{-1}}) = 7.210 \times 10^{-19}\;\mathrm{J}$$
$$\kappa = \dfrac{\sqrt{2(9.1094 \times 10^{-31}\;\mathrm{kg})(7.2098 \times 10^{-19}\;\mathrm{J})}}{1.0546 \times 10^{-34}\;\mathrm{J\cdot s}} = 1.087 \times 10^{10}\;\mathrm{m^{-1}} = 10.87\;\mathrm{nm^{-1}}$$

**(b) Tunneling probabilities:**
- At $a_1 = 0.50\;\mathrm{nm}$: $T_1 \approx e^{-2(10.868)(0.50)} = e^{-10.868} = 1.91 \times 10^{-5}$.
- At $a_2 = 0.60\;\mathrm{nm}$: $T_2 \approx e^{-2(10.868)(0.60)} = e^{-13.041} = 2.17 \times 10^{-6}$.

**(c) Current sensitivity ratio:**
$$\dfrac{I_1}{I_2} = \dfrac{T_1}{T_2} = e^{+2\kappa(a_2 - a_1)} = e^{2(10.868\;\mathrm{nm^{-1}})(0.10\;\mathrm{nm})} = e^{2.174} = 8.79$$
Retracting the tip by a mere single atomic step ($0.10\;\mathrm{nm}$) slashes the tunneling current nearly ninefold, explaining how STMs map individual surface atoms with picometer vertical resolution.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-4-pp1',
          number: '8.4.1',
          title: 'FEMO Prediction for 1,3,5-Hexatriene',
          difficulty: 'Foundational',
          promptTex: String.raw`Model the $6$ $\pi$-electrons of linear 1,3,5-hexatriene in a 1D box of length $L = 7 \times 139\;\mathrm{pm} = 973\;\mathrm{pm}$. Compute the $\mathrm{HOMO \to LUMO}$ excitation energy $\Delta E$ (in $\mathrm{J}$ and $\mathrm{eV}$) and wavelength $\lambda_{\max}$ (in $\mathrm{nm}$).`,
          hintTex: String.raw`The $6$ $\pi$-electrons double-occupy $n = 1, 2, 3$, so the transition is $n = 3 \to n = 4$.`,
          solutionTex: String.raw`$$\Delta E = \dfrac{(4^2 - 3^2) h^2}{8 m_e L^2} = \dfrac{7(6.6261 \times 10^{-34})^2}{8(9.1094 \times 10^{-31})(9.73 \times 10^{-10})^2} = 4.455 \times 10^{-19}\;\mathrm{J} = 2.78\;\mathrm{eV}$$
$$\lambda_{\max} = \dfrac{h c}{\Delta E} = \dfrac{1.98645 \times 10^{-25}}{4.4546 \times 10^{-19}} = 446\;\mathrm{nm}$$
(Experimental 1,3,5-hexatriene absorbs near $268\;\mathrm{nm}$ in the UV because alternating single and double bonds introduce a periodic potential that widens the gap beyond the flat-box FEMO estimate.)`,
        },
        {
          id: 'chem-8-4-pp2',
          number: '8.4.2',
          title: '2D Square Quantum Dot: Energies, Degeneracy, and Optical Absorption',
          difficulty: 'Standard',
          promptTex: String.raw`An electron is trapped in a 2D square box of side $L_x = L_y = 0.500\;\mathrm{nm}$. (a) List the quantum numbers $(n_x, n_y)$, degeneracies, and energies (in $\mathrm{eV}$) of the lowest three distinct energy levels. (b) Compute the photon wavelength $\lambda$ (in $\mathrm{nm}$) absorbed during excitation from the ground level to the first excited level.`,
          hintTex: String.raw`Use $E_{n_x, n_y} = E_0 (n_x^2 + n_y^2)$ where $E_0 = \dfrac{h^2}{8 m_e L^2}$.`,
          solutionTex: String.raw`First compute the energy scale $E_0$:
$$E_0 = \dfrac{h^2}{8 m_e L^2} = \dfrac{(6.6261 \times 10^{-34})^2}{8(9.1094 \times 10^{-31})(0.500 \times 10^{-9})^2} = 2.4099 \times 10^{-19}\;\mathrm{J} = 1.504\;\mathrm{eV}$$
**(a) Lowest three levels:**
- Level $1$: $(1, 1)$, non-degenerate ($g = 1$), $E = 2 E_0 = 3.008\;\mathrm{eV}$.
- Level $2$: $(2, 1)$ and $(1, 2)$, doubly degenerate ($g = 2$), $E = 5 E_0 = 7.521\;\mathrm{eV}$.
- Level $3$: $(2, 2)$, non-degenerate ($g = 1$), $E = 8 E_0 = 12.03\;\mathrm{eV}$.

**(b) Ground-to-first-excited transition:**
$$\Delta E = (5 - 2) E_0 = 3(1.5041\;\mathrm{eV}) = 4.512\;\mathrm{eV} \implies \lambda = \dfrac{1239.84\;\mathrm{eV\cdot nm}}{4.5124\;\mathrm{eV}} = 274.8\;\mathrm{nm}\;(\text{UV})$$`,
        },
        {
          id: 'chem-8-4-pp3',
          number: '8.4.3',
          title: 'Proton vs. Deuteron Quantum Tunneling Kinetic Isotope Effect',
          difficulty: 'Derivation',
          promptTex: String.raw`In an enzyme active site, a hydrogen nucleus tunnels across a rectangular potential barrier of net height $V_0 - E = 0.50\;\mathrm{eV}$ and width $a = 0.10\;\mathrm{nm}$ ($1.0\;\text{\AA}$). Compare the tunneling transmission probabilities $T \approx e^{-2\kappa a}$ for a proton ($\ce{H^+}$, $m_p = 1.6726 \times 10^{-27}\;\mathrm{kg}$) and a deuteron ($\ce{D^+}$, $m_d = 3.3436 \times 10^{-27}\;\mathrm{kg}$), and evaluate the tunneling ratio $\dfrac{T_{\ce{H}}}{T_{\ce{D}}}$.`,
          hintTex: String.raw`Because $m_d \approx 2 m_p$, $\kappa_{\ce{D}} \approx \sqrt{2}\,\kappa_{\ce{H}}$, which sits inside an exponential.`,
          solutionTex: String.raw`With $V_0 - E = (0.50)(1.6022 \times 10^{-19}) = 8.011 \times 10^{-20}\;\mathrm{J}$:
$$\kappa_{\ce{H}} = \dfrac{\sqrt{2(1.6726 \times 10^{-27})(8.0109 \times 10^{-20})}}{1.0546 \times 10^{-34}} = 155.2\;\mathrm{nm^{-1}}$$
$$\kappa_{\ce{D}} = \dfrac{\sqrt{2(3.3436 \times 10^{-27})(8.0109 \times 10^{-20})}}{1.0546 \times 10^{-34}} = 219.5\;\mathrm{nm^{-1}}$$
Evaluating $T \approx e^{-2\kappa a}$ for $a = 0.10\;\mathrm{nm}$:
$$T_{\ce{H}} \approx e^{-31.05} = 3.29 \times 10^{-14}, \qquad T_{\ce{D}} \approx e^{-43.90} = 8.64 \times 10^{-20}$$
$$\dfrac{T_{\ce{H}}}{T_{\ce{D}}} = 3.80 \times 10^5$$
Even though a deuteron is only twice as heavy, mass enters the **exponent**, suppressing tunneling by over five orders of magnitude and producing pronounced non-classical kinetic isotope effects in low-temperature chemistry and enzymology.`,
        },
      ],
      formulaSheet: [
        {
          name: '1D Time-Independent Schrödinger Equation',
          formulaTex: String.raw`-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2} + V(x)\psi = E\psi`,
          conditionNote: String.raw`Eigenvalue problem $\hat{H}\psi = E\psi$; $|\psi(x)|^2 dx$ is probability in $[x, x+dx]$.`,
        },
        {
          name: '1D Infinite Box Wavefunctions and Energies',
          formulaTex: String.raw`\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad E_n = \dfrac{n^2 h^2}{8 m L^2}`,
          conditionNote: String.raw`$n = 1, 2, 3, \dots$ ($n = 0$ forbidden); interior nodes $= n - 1$; zero-point energy $E_1 > 0$.`,
        },
        {
          name: '1D Box Subinterval Probability',
          formulaTex: String.raw`P(a \le x \le b) = \dfrac{b - a}{L} - \dfrac{1}{2n\pi}\left[\sin\!\left(\dfrac{2n\pi b}{L}\right) - \sin\!\left(\dfrac{2n\pi a}{L}\right)\right]`,
          conditionNote: String.raw`Approaches classical uniform fraction $\dfrac{b-a}{L}$ as $n \to \infty$.`,
        },
        {
          name: 'Conjugated Polyene / Cyanine FEMO Optical Gap',
          formulaTex: String.raw`\Delta E_{\mathrm{HOMO}\to\mathrm{LUMO}} = \dfrac{(N_\pi + 1) h^2}{8 m_e L^2}`,
          conditionNote: String.raw`For even $N_\pi$ $\pi$-electrons filling $n = 1, \dots, \dfrac{N_\pi}{2}$.`,
        },
        {
          name: '3D Rectangular Box Energies',
          formulaTex: String.raw`E_{n_x, n_y, n_z} = \dfrac{h^2}{8 m}\left(\dfrac{n_x^2}{L_x^2} + \dfrac{n_y^2}{L_y^2} + \dfrac{n_z^2}{L_z^2}\right)`,
          conditionNote: String.raw`Each quantum number satisfies $n_i \ge 1$; equal side lengths create degeneracies.`,
        },
        {
          name: 'Wide-Barrier Quantum Tunneling Probability',
          formulaTex: String.raw`T \approx e^{-2\kappa a}, \qquad \kappa = \dfrac{\sqrt{2 m (V_0 - E)}}{\hbar}`,
          conditionNote: String.raw`Valid when $\kappa a \gg 1$ and $E < V_0$.`,
        },
      ],
      commonMistakes: [
        String.raw`Setting $n = 0$ as the particle-in-a-box ground state; $\psi_0(x) = 0$ everywhere violates normalization $\int |\psi|^2 dx = 1$ and violates Heisenberg's uncertainty principle.`,
        String.raw`Counting the two boundary walls ($x = 0$ and $x = L$) as interior nodes; $\psi_n$ has exactly $n - 1$ interior nodes.`,
        String.raw`Evaluating $(n+1)^2 - n^2$ as $1^2 = 1$ instead of $2n + 1$ when computing transition energies $\Delta E_{n\to n+1}$.`,
        String.raw`Putting only $1$ electron per box level instead of $2$ opposite-spin electrons when determining $n_{\mathrm{HOMO}} = \dfrac{N_\pi}{2}$ in FEMO dye calculations.`,
      ],
    },
    {
      id: 'chem-8-5',
      chapterNumber: 8,
      sectionCode: '8.5',
      title: 'Quantum Numbers, Hydrogenic Orbitals, Radial Distribution Functions, and Nodal Geometry',
      status: 'published',
      estimatedMinutes: 40,
      prerequisites: ['chem-8-4'],
      toolConnections: [
        {
          pageId: 'atomic-orbitals',
          label: 'Hydrogenic Atomic Orbitals 3D',
          context: 'Visualize 3D orbital isosurfaces, phase signs, angular planes, and radial nodal shells.',
        },
      ],
      mathConnections: [
        {
          sectionId: '13-3',
          sectionCode: '13.3',
          label: 'Spherical Harmonics',
          context: 'Angular eigenfunctions, Legendre lobes, and angular nodal surfaces.',
        },
        {
          sectionId: '13-4',
          sectionCode: '13.4',
          label: 'Associated Laguerre States',
          context: 'Exact radial wavefunctions and polynomial roots locating radial nodes.',
        },
      ],
      learningObjectives: [
        String.raw`Explain how separating the 3D hydrogenic Schrödinger equation in spherical coordinates $(r, \theta, \phi)$ yields quantized spatial numbers $(n, l, m_l)$, angular momentum magnitudes $|\mathbf{L}| = \sqrt{l(l+1)}\,\hbar$, and $z$-projections $L_z = m_l \hbar$.`,
        String.raw`Apply exact quantum number rules ($n \ge 1$, $0 \le l \le n - 1$, $-l \le m_l \le +l$) to classify $s, p, d, f$ subshells and count spatial orbitals per subshell ($2l + 1$) and per shell ($n^2$).`,
        String.raw`Distinguish 3D electron density $|\psi(r,\theta,\phi)|^2$ from the spherical-shell **radial distribution function** $P_{nl}(r) = r^2 |R_{nl}(r)|^2$, and locate exact radial nodes ($n - l - 1$), angular nodes ($l$), most probable radii $r_{\mathrm{mp}}$, and expectation radii $\langle r \rangle_{nl}$.`,
        String.raw`Sketch and recognize the shapes, algebraic symmetries, phase signs, and nodal planes or cones of $s$, $p_x$, $p_y$, $p_z$, and the five real $d$ orbitals ($d_{xy}, d_{xz}, d_{yz}, d_{x^2-y^2}, d_{z^2}$).`,
      ],
      overviewTex: String.raw`Solving Schrödinger's equation for an electron bound to a central $+Ze$ Coulomb nucleus in 3D spherical coordinates replaces Bohr's flat circles with three-dimensional standing waves called **atomic orbitals** $\psi_{n,l,m_l}(r,\theta,\phi)$. Three spatial quantum numbers emerge naturally from boundary conditions on $r$, $\theta$, and $\phi$, controlling orbital size, angular momentum, directional geometry, and nodal topology.`,
      lectureBlocks: [
        {
          id: 'chem-8-5-b1',
          heading: '1. Separation of Variables and the Three Spatial Quantum Numbers',
          bodyTex: String.raw`Because the Coulomb potential $V(r) = -\dfrac{Z e^2}{4\pi\varepsilon_0 r}$ depends solely on distance $r$ from the nucleus, the 3D time-independent Schrödinger equation separates cleanly in spherical polar coordinates $(r, \theta, \phi)$ into a radial function and a **spherical harmonic**:
$$\psi_{n, l, m_l}(r, \theta, \phi) = R_{n,l}(r)\,Y_{l, m_l}(\theta, \phi)$$
Normalizing each factor independently ($\int_0^\infty r^2 |R_{nl}(r)|^2\,dr = 1$ and $\int_0^\pi \int_0^{2\pi} |Y_{lm_l}|^2 \sin\theta\,d\theta\,d\phi = 1$) automatically guarantees 3D normalization $\iiint |\psi|^2 r^2 \sin\theta\,dr\,d\theta\,d\phi = 1$.

Imposing finiteness as $r \to \infty$, regularity at the poles $\theta = 0, \pi$, and single-valuedness around $\phi \to \phi + 2\pi$ quantizes three spatial quantum numbers:
1. **Principal quantum number ($n = 1, 2, 3, \dots$):** fixes the hydrogenic energy $E_n = -\dfrac{Z^2 R_H}{n^2}$ (identical to Bohr's energy) and overall radial scale (the **shell**).
2. **Angular momentum (azimuthal) quantum number ($l = 0, 1, 2, \dots, n - 1$):** defines the **subshell** ($l = 0, 1, 2, 3, 4 \leftrightarrow s, p, d, f, g$), orbital shape, and exact magnitude of orbital angular momentum:
$$|\mathbf{L}| = \sqrt{l(l + 1)}\,\hbar$$
In the radial Schrödinger equation, orbital angular momentum creates a repulsive **centrifugal potential barrier** $V_{\mathrm{cent}}(r) = +\dfrac{l(l+1)\hbar^2}{2\mu r^2}$ that pushes all $l \ge 1$ ($p, d, f$) wavefunctions to zero at the nucleus ($R_{nl}(0) = 0$ for $l \ge 1$), whereas $s$ orbitals ($l = 0$) face no centrifugal barrier and have finite density right at $r = 0$.
3. **Magnetic quantum number ($m_l = -l, -l+1, \dots, 0, \dots, +l$):** specifies the spatial orientation of the orbital and the exact quantized projection of $\mathbf{L}$ onto the laboratory $z$-axis (**space quantization**):
$$L_z = m_l \hbar$$

Counting allowed values yields the exact **orbital degeneracy** of any subshell and shell:
$$\text{Orbitals in subshell } (n, l) = 2l + 1, \qquad \text{Spatial orbitals in shell } n = \sum_{l=0}^{n-1} (2l + 1) = n^2$$
In a pure one-electron hydrogenic atom (neglecting fine structure), all $n^2$ spatial orbitals in shell $n$ (for example, $3s$, the three $3p$, and the five $3d$ orbitals) are strictly **degenerate**.`,
        },
        {
          id: 'chem-8-5-b2',
          heading: '2. Explicit Hydrogenic Radial Wavefunctions and Radial Distribution $P_{nl}(r)$',
          bodyTex: String.raw`Writing the dimensionless scaled radius $\rho \equiv \dfrac{Z r}{a_0}$, the normalized radial wavefunctions $R_{n,l}(r)$ for the first three shells are products of a power $\rho^l$, an associated Laguerre polynomial of degree $n - l - 1$, and an exponential envelope $\exp\!\left(-\dfrac{\rho}{n}\right)$:

$$\begin{array}{lccl}
\hline
\textbf{Orbital} & (n, l) & \textbf{Normalized } R_{n,l}(r) & \textbf{Radial Nodes } (n-l-1) \\
\hline
1s & (1, 0) & 2\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} e^{-\rho} & 0 \\
2s & (2, 0) & \dfrac{1}{2\sqrt{2}}\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} (2 - \rho)\,\exp\!\left(-\dfrac{\rho}{2}\right) & 1\;\left(r = \dfrac{2 a_0}{Z}\right) \\
2p & (2, 1) & \dfrac{1}{2\sqrt{6}}\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} \rho\,\exp\!\left(-\dfrac{\rho}{2}\right) & 0 \\
3s & (3, 0) & \dfrac{2}{81\sqrt{3}}\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} (27 - 18\rho + 2\rho^2)\,\exp\!\left(-\dfrac{\rho}{3}\right) & 2 \\
3p & (3, 1) & \dfrac{4}{81\sqrt{6}}\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} (6 - \rho)\rho\,\exp\!\left(-\dfrac{\rho}{3}\right) & 1\;\left(r = \dfrac{6 a_0}{Z}\right) \\
3d & (3, 2) & \dfrac{4}{81\sqrt{30}}\left(\dfrac{Z}{a_0}\right)^{\!\dfrac{3}{2}} \rho^2\,\exp\!\left(-\dfrac{\rho}{3}\right) & 0 \\
\hline
\end{array}$$

A crucial distinction separates **3D probability density** $|\psi|^2$ from the **radial distribution function** $P_{nl}(r)$:
- $|\psi(r,\theta,\phi)|^2$ is probability **per unit volume** at a single point. For any $s$ orbital, $|\psi_{ns}(r)|^2$ reaches its absolute maximum right at the nucleus ($r = 0$).
- $P_{nl}(r)\,dr$ is the total probability of finding the electron anywhere inside a thin spherical shell of radius $r$ and thickness $dr$ (volume $dV = 4\pi r^2\,dr$), integrated over all angles $(\theta, \phi)$:
$$P_{nl}(r) = r^2 |R_{nl}(r)|^2 \qquad \left(\text{and for spherically symmetric } s \text{ orbitals, } P_{n0}(r) = 4\pi r^2 |\psi_{n00}(r)|^2\right)$$
Because the shell surface area $4\pi r^2$ vanishes at $r = 0$ while $|R_{nl}(r)|^2$ decays exponentially at large $r$, $P_{nl}(r)$ always starts at $0$ at the nucleus, rises to one or more peaks, and fades to $0$ as $r \to \infty$.

Two radial size metrics quantify every orbital:
1. **Most probable radius ($r_{\mathrm{mp}}$):** global maximum of $P_{nl}(r)$. For every nodeless circular-type orbital ($l = n - 1$: $1s, 2p, 3d, 4f$), $r_{\mathrm{mp}} = \dfrac{n^2 a_0}{Z}$, matching Bohr's orbit radius identically.
2. **Expectation (mean) radius ($\langle r \rangle_{nl}$):** exact average distance from the nucleus:
$$\langle r \rangle_{n,l} = \int_0^\infty r\,P_{nl}(r)\,dr = \dfrac{a_0}{2 Z}\left[3 n^2 - l(l + 1)\right]$$
Notice the counterintuitive result for fixed $n$: $\langle r \rangle_{3s} = 13.5\,a_0 > \langle r \rangle_{3p} = 12.5\,a_0 > \langle r \rangle_{3d} = 10.5\,a_0$. Even though $3s$ has the **largest average radius**, its inner radial lobes penetrate all the way inside $r < a_0$ (**core penetration**), whereas $3d$ has zero inner lobes and sits farther from the nucleus at short $r$.`,
        },
        {
          id: 'chem-8-5-b3',
          heading: '3. Nodal Counting and Real Angular Shapes ($s, p, d, f$ Orbitals)',
          bodyTex: String.raw`Every hydrogenic orbital has an exact **nodal topology** dictated solely by $(n, l)$:
$$\text{Radial nodes (concentric spheres)} = n - l - 1, \qquad \text{Angular nodes (planes or cones)} = l, \qquad \text{Total nodes} = n - 1$$
Notice that the **total number of nodes** depends only on $n$ (explaining why hydrogenic energy depends only on $n$).

For $m_l \ne 0$, the complex spherical harmonics $Y_{l, m_l} \propto e^{i m_l \phi}$ are eigenstates of $L_z$ but are complex-valued. In chemistry, we form real orthonormal linear combinations ($Y_{l,+|m_l|} \pm Y_{l,-|m_l|}$) that point directly along Cartesian axes and remain exact eigenstates of $\hat{H}$ and $\hat{L}^2$:
- **$s$ orbital ($l = 0$, $1$ orbital):** $Y_{0,0} = \dfrac{1}{\sqrt{4\pi}}$ is completely spherically symmetric with $0$ angular nodes.
- **$p$ orbitals ($l = 1$, $3$ orbitals):** $p_z \propto \cos\theta = \dfrac{z}{r}$, $p_x \propto \sin\theta\cos\phi = \dfrac{x}{r}$, $p_y \propto \sin\theta\sin\phi = \dfrac{y}{r}$. Each has two opposite-sign lobes separated by $1$ **nodal plane** passing through the nucleus ($xy$-plane for $p_z$, $yz$-plane for $p_x$, $xz$-plane for $p_y$).
- **$d$ orbitals ($l = 2$, $5$ orbitals):** Each possesses $2$ angular nodes:
  - $d_{xy} \propto \dfrac{xy}{r^2}$, $d_{xz} \propto \dfrac{xz}{r^2}$, $d_{yz} \propto \dfrac{yz}{r^2}$: four-lobed cloverleaves lying *between* the axes, each cut by $2$ orthogonal Cartesian nodal planes.
  - $d_{x^2-y^2} \propto \dfrac{x^2 - y^2}{r^2}$: four-lobed cloverleaf pointing directly *along* the $\pm x$ and $\pm y$ axes, cut by the two vertical diagonal planes $y = \pm x$.
  - $d_{z^2} \propto \dfrac{3z^2 - r^2}{r^2} = 3\cos^2\theta - 1$: two axial lobes along $\pm z$ encircled by a negative-phase equatorial torus in the $xy$-plane, separated by $2$ **nodal cones** where $3\cos^2\theta - 1 = 0$, i.e., $\theta = \arccos\!\left(\pm\dfrac{1}{\sqrt{3}}\right) = 54.74^\circ$ and $125.26^\circ$.
- **$f$ orbitals ($l = 3$, $7$ orbitals):** Each possesses $3$ angular nodal surfaces (planes and/or cones).

Always remember that the $+$ and $-$ signs drawn on orbital lobes represent **wavefunction phase signs**, *not* electric charges. The electron is negatively charged everywhere; phase signs govern constructive (bonding) vs. destructive (antibonding) interference when orbitals overlap.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-5-ex1',
          number: '8.5.1',
          title: 'Radial Nodes of $2s$ and $3s$ and Dual Peaks of $P_{2s}(r)$',
          promptTex: String.raw`For neutral hydrogen ($Z = 1$, $\rho = \dfrac{r}{a_0}$): (a) locate the exact radial node of $2s$ and the two exact radial nodes of $3s$, and (b) prove that the $2s$ radial distribution function $P_{2s}(r) \propto \rho^2 (2 - \rho)^2 e^{-\rho}$ has two distinct maxima (an inner penetration peak and a main outer peak) and compute their radii in units of $a_0$.`,
          stepsNote: String.raw`Set the polynomial factor of $R_{nl}(r)$ equal to zero for radial nodes. For extrema of $P_{2s}(r)$, differentiate $\rho (2 - \rho) \exp\!\left(-\dfrac{\rho}{2}\right)$ with respect to $\rho$ (since $P_{2s}$ is its square).`,
          solutionTex: String.raw`**(a) Radial nodes:**
- For $2s$ ($n - l - 1 = 2 - 0 - 1 = 1$ node): setting $2 - \rho = 0$ gives $\rho = 2$, so $r = 2 a_0 = 105.8\;\mathrm{pm}$.
- For $3s$ ($n - l - 1 = 3 - 0 - 1 = 2$ nodes): setting $27 - 18\rho + 2\rho^2 = 0$ and applying the quadratic formula:
$$\rho = \dfrac{18 \pm \sqrt{18^2 - 4(2)(27)}}{4} = \dfrac{18 \pm \sqrt{108}}{4} = \dfrac{9 \pm 3\sqrt{3}}{2}$$
Evaluating numerically:
$$r_1 = 1.902\,a_0 \;(100.6\;\mathrm{pm}), \qquad r_2 = 7.098\,a_0 \;(375.6\;\mathrm{pm})$$

**(b) Maxima of $P_{2s}(r)$:**
Writing $f(\rho) = (2\rho - \rho^2)\exp\!\left(-\dfrac{\rho}{2}\right)$ so that $P_{2s} \propto [f(\rho)]^2$, extrema away from nodes occur where $f'(\rho) = 0$:
$$f'(\rho) = \left[(2 - 2\rho) - \dfrac{1}{2}(2\rho - \rho^2)\right]\exp\!\left(-\dfrac{\rho}{2}\right) = \dfrac{1}{2}\left(\rho^2 - 6\rho + 4\right)\exp\!\left(-\dfrac{\rho}{2}\right) = 0$$
Solving $\rho^2 - 6\rho + 4 = 0$:
$$\rho = \dfrac{6 \pm \sqrt{36 - 16}}{2} = 3 \pm \sqrt{5}$$
Thus $P_{2s}(r)$ exhibits a small **inner penetration peak** at $r_{\mathrm{inner}} = 0.764\,a_0$ (actually closer to the nucleus than $1s$'s peak at $a_0$.) and a dominant **outer peak** at $r_{\mathrm{outer}} = 5.236\,a_0$.`,
        },
        {
          id: 'chem-8-5-ex2',
          number: '8.5.2',
          title: 'Exact Cumulative Probability Within Spheres for a Hydrogen $1s$ Electron',
          promptTex: String.raw`Using $P_{1s}(r) = \dfrac{4}{a_0^3} r^2 \exp\!\left(-\dfrac{2r}{a_0}\right)$ for ground-state hydrogen ($Z = 1$), derive the cumulative probability $P(r \le R) = \int_0^R P_{1s}(r)\,dr$ of finding the electron inside a sphere of radius $R$, and evaluate it at $R = a_0$, $R = 2 a_0$, and $R = 3 a_0$. What percentage of the time does the $1s$ electron spend *beyond* the Bohr radius $a_0$?`,
          stepsNote: String.raw`Change variable to $u = \dfrac{2r}{a_0}$ and integrate $\int_0^U u^2 e^{-u}\,du$ twice by parts.`,
          solutionTex: String.raw`Letting $x = \dfrac{R}{a_0}$ and $u = \dfrac{2r}{a_0}$ (so $r = \dfrac{a_0 u}{2}$ and $dr = \dfrac{a_0}{2}du$):
$$P(r \le R) = \int_0^{2x} \dfrac{4}{a_0^3}\left(\dfrac{a_0^2 u^2}{4}\right)e^{-u}\left(\dfrac{a_0}{2}du\right) = \dfrac{1}{2}\int_0^{2x} u^2 e^{-u}\,du$$
Integrating by parts twice gives $\int u^2 e^{-u}\,du = -(u^2 + 2u + 2)e^{-u}$, hence:
$$P(r \le R) = \dfrac{1}{2}\left[2 - \left(4x^2 + 4x + 2\right)e^{-2x}\right] = 1 - e^{-2x}\left(1 + 2x + 2x^2\right)$$
Evaluating at $x = 1, 2, 3$:
- At $R = a_0$ ($x = 1$): $P(r \le a_0) = 1 - 5 e^{-2} = 1 - 0.6767 = 0.3233\;(32.3\%)$.
- At $R = 2 a_0$ ($x = 2$): $P(r \le 2 a_0) = 1 - 13 e^{-4} = 1 - 0.2381 = 0.7619\;(76.2\%)$.
- At $R = 3 a_0$ ($x = 3$): $P(r \le 3 a_0) = 1 - 25 e^{-6} = 1 - 0.0620 = 0.9380\;(93.8\%)$.

Notably, the $1s$ electron spends **$67.7\%$** of its time *outside* the Bohr radius $a_0$, confirming that $a_0$ is the mode (peak) of a right-skewed radial distribution whose mean lies farther out at $\langle r \rangle_{1s} = 1.50\,a_0$.`,
        },
        {
          id: 'chem-8-5-ex3',
          number: '8.5.3',
          title: 'Comparing Size, Nodes, and Angular Momentum Across $3s$, $3p$, and $3d$',
          promptTex: String.raw`For the $n = 3$ shell of hydrogen ($Z = 1$), compute for each subshell ($3s$, $3p$, $3d$): (a) orbital degeneracy $2l+1$, (b) radial and angular node counts, (c) exact orbital angular momentum magnitude $|\mathbf{L}|$ (in units of $\hbar$) and allowed $L_z$ values, and (d) expectation radius $\langle r \rangle_{nl}$ in units of $a_0$ and $\mathrm{pm}$.`,
          stepsNote: String.raw`Apply $|\mathbf{L}| = \sqrt{l(l+1)}\,\hbar$ and $\langle r \rangle_{nl} = \dfrac{a_0}{2Z}[3n^2 - l(l+1)]$.`,
          solutionTex: String.raw`With $n = 3$, $3n^2 = 27$ and $a_0 = 52.918\;\mathrm{pm}$:

- **$3s$ ($l = 0$):**
  - Degeneracy: $2(0) + 1 = 1$ orbital; $2$ radial nodes, $0$ angular nodes ($2$ total).
  - Angular momentum: $|\mathbf{L}| = 0$, $L_z = 0$.
  - Mean radius: $\langle r \rangle_{3s} = \dfrac{a_0}{2}(27 - 0) = 13.5\,a_0 = 714.4\;\mathrm{pm}$.

- **$3p$ ($l = 1$):**
  - Degeneracy: $2(1) + 1 = 3$ orbitals; $1$ radial node, $1$ angular nodal plane ($2$ total).
  - Angular momentum: $|\mathbf{L}| = \sqrt{2}\,\hbar = 1.414\,\hbar$; $L_z \in \{-\hbar, 0, +\hbar\}$.
  - Mean radius: $\langle r \rangle_{3p} = \dfrac{a_0}{2}(27 - 2) = 12.5\,a_0 = 661.5\;\mathrm{pm}$.

- **$3d$ ($l = 2$):**
  - Degeneracy: $2(2) + 1 = 5$ orbitals; $0$ radial nodes, $2$ angular nodal surfaces ($2$ total).
  - Angular momentum: $|\mathbf{L}| = \sqrt{6}\,\hbar = 2.449\,\hbar$; $L_z \in \{-2\hbar, -\hbar, 0, +\hbar, +2\hbar\}$.
  - Mean radius: $\langle r \rangle_{3d} = \dfrac{a_0}{2}(27 - 6) = 10.5\,a_0 = 555.6\;\mathrm{pm}$.

Total spatial orbitals in $n = 3$: $1 + 3 + 5 = 9 = 3^2$. Notice that $\langle r \rangle$ actually *decreases* from $3s$ to $3d$, yet $3s$ penetrates deeper near $r = 0$ because $3s$ has no centrifugal barrier.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-5-pp1',
          number: '8.5.1',
          title: 'Validating Quantum Number Sets and Shell Degeneracy',
          difficulty: 'Foundational',
          promptTex: String.raw`Classify each quantum set $(n, l, m_l)$ as valid (naming its subshell) or invalid (stating the violated rule): (a) $(3, 2, -2)$, (b) $(2, 2, 0)$, (c) $(4, 1, -2)$, (d) $(5, 3, +3)$, (e) $(1, 0, +1)$. How many spatial orbitals and maximum electrons occupy the entire $n = 4$ shell?`,
          hintTex: String.raw`Enforce $n \ge 1$, $0 \le l \le n - 1$, and $-l \le m_l \le +l$.`,
          solutionTex: String.raw`(a) **Valid** ($3d$). (b) **Invalid** ($l = 2$ violates $l \le n - 1 = 1$). (c) **Invalid** ($m_l = -2$ violates $|m_l| \le l = 1$). (d) **Valid** ($5f$). (e) **Invalid** ($m_l = +1$ violates $|m_l| \le l = 0$).
For $n = 4$: total spatial orbitals $= n^2 = 16$ ($4s$: $1$, $4p$: $3$, $4d$: $5$, $4f$: $7$), accommodating up to $2 n^2 = 32$ electrons.`,
        },
        {
          id: 'chem-8-5-pp2',
          number: '8.5.2',
          title: 'Most Probable Radius of a $2p$ Orbital and General Circular-Orbit Law',
          difficulty: 'Standard',
          promptTex: String.raw`Using $R_{2p}(r) \propto r\,\exp\!\left(-\dfrac{Zr}{2a_0}\right)$, find the exact most probable radius $r_{\mathrm{mp}}$ of the $2p$ radial distribution function $P_{2p}(r) = r^2 |R_{2p}(r)|^2$. Then show in general that any nodeless orbital ($l = n - 1$, where $R_{n,n-1}(r) \propto r^{n-1} \exp\!\left(-\dfrac{Zr}{n a_0}\right)$) peaks at Bohr's exact radius $r_{\mathrm{mp}} = \dfrac{n^2 a_0}{Z}$.`,
          hintTex: String.raw`Maximize $r^{2n} \exp\!\left(-\dfrac{2Zr}{n a_0}\right)$ by setting its first derivative with respect to $r$ equal to zero.`,
          solutionTex: String.raw`For $2p$: $P_{2p}(r) \propto r^2 \left[r^2 \exp\!\left(-\dfrac{Zr}{a_0}\right)\right] = r^4 \exp\!\left(-\dfrac{Zr}{a_0}\right)$. Differentiating:
$$\dfrac{d}{dr}\!\left[r^4 \exp\!\left(-\dfrac{Zr}{a_0}\right)\right] = \left(4 r^3 - \dfrac{Z}{a_0} r^4\right)\exp\!\left(-\dfrac{Zr}{a_0}\right) = 0 \implies r_{\mathrm{mp}}(2p) = \dfrac{4 a_0}{Z}$$
In general for $l = n - 1$: $P_{n,n-1}(r) \propto r^2 \left[r^{n-1} \exp\!\left(-\dfrac{Zr}{n a_0}\right)\right]^2 = r^{2n} \exp\!\left(-\dfrac{2Zr}{n a_0}\right)$. Differentiating:
$$\dfrac{d}{dr}\!\left[r^{2n} \exp\!\left(-\dfrac{2Zr}{n a_0}\right)\right] = \left(2 n r^{2n-1} - \dfrac{2 Z}{n a_0} r^{2n}\right)\exp\!\left(-\dfrac{2Zr}{n a_0}\right) = 0 \implies r_{\mathrm{mp}} = \dfrac{n^2 a_0}{Z}$$`,
        },
        {
          id: 'chem-8-5-pp3',
          number: '8.5.3',
          title: 'Radial Nodes of $\\ce{He^+}$ ($3p$) and $\\ce{Li^{2+}}$ ($2s$) and Nodal Geometry of $4f$',
          difficulty: 'Standard',
          promptTex: String.raw`Compute the exact radial node radius (in $\mathrm{pm}$) of (a) the $3p$ orbital of $\ce{He^+}$ ($Z = 2$) and (b) the $2s$ orbital of $\ce{Li^{2+}}$ ($Z = 3$). (c) State the radial, angular, and total node counts of a $4f$ orbital and a $5d$ orbital.`,
          hintTex: String.raw`Use the scaled-radius roots $\rho = \dfrac{Zr}{a_0} = 6$ for $3p$ and $\rho = 2$ for $2s$.`,
          solutionTex: String.raw`**(a) $\ce{He^+}$ $3p$ ($Z = 2$):** $\rho = \dfrac{2 r}{a_0} = 6 \implies r = 3 a_0 = 3(52.918\;\mathrm{pm}) = 158.8\;\mathrm{pm}$.
**(b) $\ce{Li^{2+}}$ $2s$ ($Z = 3$):** $\rho = \dfrac{3 r}{a_0} = 2 \implies r = \dfrac{2}{3} a_0 = 35.28\;\mathrm{pm}$.
**(c) Nodal counts:**
- $4f$ ($n = 4, l = 3$): $0$ radial nodes, $3$ angular nodes, $3$ total nodes.
- $5d$ ($n = 5, l = 2$): $2$ radial nodes, $2$ angular nodes, $4$ total nodes.`,
        },
        {
          id: 'chem-8-5-pp4',
          number: '8.5.4',
          title: 'Minimum Cone Angle Between $\\mathbf{L}$ and the $z$-Axis',
          difficulty: 'Derivation',
          promptTex: String.raw`Because $|\mathbf{L}| = \sqrt{l(l+1)}\,\hbar$ always strictly exceeds the maximum possible $z$-projection $L_{z,\max} = l\hbar$ for every $l \ge 1$, the angular momentum vector $\mathbf{L}$ can never align completely along the $z$-axis (a manifestation of angular uncertainty). Compute the minimum angle $\theta_{\min} = \arccos\!\left(\dfrac{l}{\sqrt{l(l+1)}}\right)$ for a $p$ orbital ($l = 1$) and a $d$ orbital ($l = 2$).`,
          hintTex: String.raw`Evaluate $\cos\theta_{\min} = \sqrt{\dfrac{l}{l+1}}$.`,
          solutionTex: String.raw`- For a $p$ orbital ($l = 1$): $\cos\theta_{\min} = \dfrac{1}{\sqrt{2}} \implies \theta_{\min} = 45.0^\circ$.
- For a $d$ orbital ($l = 2$): $\cos\theta_{\min} = \dfrac{2}{\sqrt{6}} = \sqrt{\dfrac{2}{3}} = 0.8165 \implies \theta_{\min} = 35.3^\circ$.
Only in the macroscopic classical limit $l \to \infty$ does $\theta_{\min} \to 0^\circ$.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Spatial Quantum Number Constraints',
          formulaTex: String.raw`n \ge 1, \qquad 0 \le l \le n - 1, \qquad -l \le m_l \le +l`,
          conditionNote: String.raw`Subshell capacity $= 2l + 1$ orbitals; shell capacity $= n^2$ spatial orbitals ($2n^2$ electrons).`,
        },
        {
          name: 'Orbital Angular Momentum Quantization',
          formulaTex: String.raw`|\mathbf{L}| = \sqrt{l(l + 1)}\,\hbar, \qquad L_z = m_l \hbar`,
          conditionNote: String.raw`Produces centrifugal barrier $+\dfrac{l(l+1)\hbar^2}{2\mu r^2}$ that forces $\psi(0) = 0$ for $l \ge 1$.`,
        },
        {
          name: 'Orbital Nodal Topology',
          formulaTex: String.raw`N_{\mathrm{rad}} = n - l - 1, \qquad N_{\mathrm{ang}} = l, \qquad N_{\mathrm{tot}} = n - 1`,
          conditionNote: String.raw`Valid for every hydrogenic orbital $\psi_{n,l,m_l}$.`,
        },
        {
          name: 'Radial Distribution Function',
          formulaTex: String.raw`P_{nl}(r) = r^2 |R_{nl}(r)|^2 \qquad \left(\text{for } s\text{: } 4\pi r^2 |\psi_{n00}(r)|^2\right)`,
          conditionNote: String.raw`$P_{nl}(r)\,dr$ is the probability of finding the electron in spherical shell $[r, r + dr]$.`,
        },
        {
          name: 'Hydrogenic Expectation Radius',
          formulaTex: String.raw`\langle r \rangle_{n,l} = \dfrac{a_0}{2 Z}\left[3 n^2 - l(l + 1)\right]`,
          conditionNote: String.raw`For $1s$ hydrogen: $r_{\mathrm{mp}} = a_0$ while $\langle r \rangle_{1s} = 1.50\,a_0$.`,
        },
      ],
      commonMistakes: [
        String.raw`Confusing the 3D electron density $|\psi_{1s}(0)|^2$ (maximum at the nucleus) with the radial distribution function $P_{1s}(0) = 0$ (zero at the nucleus because the spherical shell area $4\pi r^2 \to 0$).`,
        String.raw`Interpreting the $+$ and $-$ signs on $p$ or $d$ orbital lobes as positive and negative electric charges rather than mathematical phase signs of $\psi$.`,
        String.raw`Assuming $r_{\mathrm{mp}} = \langle r \rangle$; for $1s$ hydrogen, $r_{\mathrm{mp}} = a_0$ while $\langle r \rangle = 1.50\,a_0$ because $P_{1s}(r)$ is skewed toward large $r$.`,
        String.raw`Forgetting that $d_{z^2}$ has two conical angular nodes ($\theta = 54.74^\circ$ and $125.26^\circ$) rather than two flat planes, still satisfying $N_{\mathrm{ang}} = l = 2$.`,
      ],
    },
    {
      id: 'chem-8-6',
      chapterNumber: 8,
      sectionCode: '8.6',
      title: 'Electron Spin, Multielectron Shielding and Penetration, and Ground-State Electron Configurations',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-5'],
      toolConnections: [
        {
          pageId: 'periodic-table',
          label: 'Periodic Table of the Elements',
          context: 'Inspect ground-state electron configurations, orbital blocks, and unpaired spins across 118 elements.',
        },
        {
          pageId: 'atomic-orbitals',
          label: 'Hydrogenic Atomic Orbitals 3D',
          context: 'Compare inner radial penetration lobes of s, p, and d orbitals.',
        },
      ],
      mathConnections: [
        {
          sectionId: '13-4',
          sectionCode: '13.4',
          label: 'Associated Laguerre States',
          context: 'How inner radial lobes lift hydrogenic l-degeneracy via core penetration.',
        },
      ],
      learningObjectives: [
        String.raw`Explain the **Stern-Gerlach experiment**, intrinsic electron spin ($s = \dfrac{1}{2}$, $|\mathbf{S}| = \dfrac{\sqrt{3}}{2}\hbar$, $m_s = \pm\dfrac{1}{2}$), and compute spin-only magnetic moments $\mu_{\mathrm{so}} = \sqrt{n(n+2)}\,\mu_B$ to classify diamagnetic vs. paramagnetic species.`,
        String.raw`Apply the **Pauli exclusion principle** and explain how inner-core **shielding** ($Z_{\mathrm{eff}} = Z - \sigma$) and **orbital penetration** ($ns > np > nd > nf$) lift hydrogenic $l$-degeneracy in multielectron atoms ($E_{ns} < E_{np} < E_{nd} < E_{nf}$).`,
        String.raw`Construct complete and condensed noble-gas **ground-state electron configurations** and orbital box diagrams using the Aufbau/Madelung $(n + l)$ rule and **Hund's rule of maximum multiplicity**, including classic $d$-block anomalies ($\ce{Cr}, \ce{Cu}, \ce{Mo}, \ce{Ag}, \ce{Pd}$) and cation ionization ($ns$ removed before $(n-1)d$).`,
        String.raw`Apply electric-dipole **selection rules** ($\Delta l = \pm 1$, $\Delta m_l = 0, \pm 1$, $\Delta s = 0$) to identify optically allowed vs. forbidden atomic transitions.`,
      ],
      overviewTex: String.raw`Spatial orbitals alone cannot build the periodic table: without a fourth quantum number, every electron in an atom would collapse into the $1s$ orbital. The discovery of intrinsic **electron spin**, combined with Wolfgang Pauli's **exclusion principle**, **core shielding and penetration**, and **Hund's rule**, unlocks the full electronic structure of all $118$ elements and sets the stage directly for periodic trends in Chapter 9.`,
      lectureBlocks: [
        {
          id: 'chem-8-6-b1',
          heading: '1. The Stern-Gerlach Experiment, Intrinsic Electron Spin, and Magnetism',
          bodyTex: String.raw`In $1922$, Otto Stern and Walther Gerlach fired a collimated beam of neutral silver atoms ($\ce{Ag}$, whose single valence $5s$ electron has $l = 0$, hence zero orbital magnetic moment.) through an **inhomogeneous magnetic field** with gradient $\dfrac{\partial B_z}{\partial z} \ne 0$. Classical magnets oriented randomly should have smeared into a continuous vertical band; instead, the silver beam split cleanly into **two** discrete spots.

To explain this two-state splitting (and fine-structure doublets like the sodium $589.0\;\mathrm{nm}$ and $589.6\;\mathrm{nm}$ D-lines), Samuel Goudsmit and George Uhlenbeck ($1925$) proposed that every electron carries an intrinsic, purely quantum-mechanical angular momentum called **spin** ($s = \dfrac{1}{2}$), later derived rigorously from relativistic quantum mechanics by Paul Dirac ($1928$):
$$|\mathbf{S}| = \sqrt{s(s + 1)}\,\hbar = \dfrac{\sqrt{3}}{2}\hbar, \qquad S_z = m_s \hbar \qquad \left(m_s = +\dfrac{1}{2}\;(\alpha, \uparrow) \text{ or } -\dfrac{1}{2}\;(\beta, \downarrow)\right)$$
The electron's intrinsic spin magnetic moment along $z$ is $\mu_{s,z} = -g_e \mu_B m_s \approx \mp \mu_B$ (with electron $g$-factor $g_e \approx 2.00232$ and **Bohr magneton** $\mu_B = \dfrac{e\hbar}{2 m_e} = 9.2740 \times 10^{-24}\;\mathrm{J\cdot T^{-1}}$), experiencing a Stern-Gerlach deflecting force:
$$F_z = \mu_{s,z} \dfrac{\partial B_z}{\partial z} \approx \mp \mu_B \dfrac{\partial B_z}{\partial z}$$
For any atom or ion with $n_{\mathrm{unp}}$ unpaired electrons (neglecting orbital contributions), the **spin-only magnetic moment** is:
$$\mu_{\mathrm{so}} = \sqrt{n_{\mathrm{unp}}\left(n_{\mathrm{unp}} + 2\right)}\,\mu_B$$
- **Diamagnetic** ($n_{\mathrm{unp}} = 0$, $\mu_{\mathrm{so}} = 0$): all electron spins paired; weakly repelled by magnetic fields.
- **Paramagnetic** ($n_{\mathrm{unp}} \ge 1$, $\mu_{\mathrm{so}} > 0$): one or more unpaired spins; attracted into magnetic fields.`,
        },
        {
          id: 'chem-8-6-b2',
          heading: '2. Pauli Exclusion, Core Shielding, and Orbital Penetration',
          bodyTex: String.raw`In $1925$, Wolfgang Pauli formulated the **Pauli exclusion principle**: *no two electrons in the same atom can possess an identical set of all four quantum numbers $(n, l, m_l, m_s)$.* Fundamentally, this arises because electrons are **fermions** whose total multielectron wavefunction must be **antisymmetric** (change sign) upon exchanging any two electrons. An immediate consequence is that every spatial orbital $(n, l, m_l)$ holds at most **two electrons**, and only if they have opposite spins ($\uparrow\downarrow$).

In a multielectron atom ($Z \ge 2$), each electron simultaneously experiences attraction to the nucleus ($+Ze$) and electrostatic repulsion from all other $(N - 1)$ electrons. Approximating the average electron-electron repulsion as a **shielding (screening) constant** $\sigma$ yields an **effective nuclear charge**:
$$Z_{\mathrm{eff}} = Z - \sigma$$
Crucially, shielding **breaks hydrogen's $l$-degeneracy**. Consider the $n = 3$ subshells ($3s, 3p, 3d$) in sodium or argon:
- Because $3s$ ($l = 0$) has no centrifugal barrier, its two inner radial lobes **penetrate** deeply inside the $1s^2 2s^2 2p^6$ core, exposing a $3s$ electron to a significantly larger $Z_{\mathrm{eff}}$.
- $3p$ ($l = 1$) has only one modest inner lobe and penetrates less effectively.
- $3d$ ($l = 2$) has zero radial nodes and a strong centrifugal barrier, sitting largely outside the core where inner electrons shield it almost completely.

This universal penetration order ($ns > np > nd > nf$) produces the multielectron subshell energy hierarchy within every shell $n$:
$$E_{ns} < E_{np} < E_{nd} < E_{nf}$$
For large $n$, the $l$-splitting becomes so pronounced that $(n+1)s$ drops slightly below $nd$ in neutral atoms (for instance, $E_{4s} < E_{3d}$ in potassium and calcium).`,
        },
        {
          id: 'chem-8-6-b3',
          heading: '3. Aufbau Principle, Hund’s Rule, Exceptions, and Ion Configurations',
          bodyTex: String.raw`Ground-state electron configurations of neutral atoms are constructed systematically via three rules:
1. **Aufbau (Building-Up) & Madelung $(n + l)$ rule:** Fill subshells in order of increasing $(n + l)$; whenever two subshells tie in $(n + l)$, fill the one with **smaller $n$** first:
$$1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d < 6p < 7s < 5f < 6d < 7p$$
2. **Pauli exclusion principle:** Place at most $2$ spin-paired electrons per orbital ($s^2, p^6, d^{10}, f^{14}$).
3. **Hund’s rule of maximum multiplicity:** Within a degenerate subshell ($p, d, f$), electrons occupy separate orbitals singly with **parallel spins** before any orbital is doubly occupied. Parallel spins lower total energy both by keeping electrons farther apart spatially (**Fermi hole** / reduced Coulomb repulsion) and by maximizing quantum-mechanical **exchange stabilization** (which scales with the number of distinct parallel-spin pairs, $\dfrac{n_\uparrow(n_\uparrow - 1)}{2} + \dfrac{n_\downarrow(n_\downarrow - 1)}{2}$).

**Two Essential Refinements for Transition Metals:**
- **Ground-state anomalies:** Because $3d$ and $4s$ (or $4d$ and $5s$) lie very close in energy, maximizing exchange pairs and avoiding $ns^2$ pairing repulsion yields notable neutral-atom exceptions:
  - $\ce{Cr}\;(Z=24): [\ce{Ar}]\,3d^5 4s^1$ ($6$ unpaired electrons, not $3d^4 4s^2$)
  - $\ce{Cu}\;(Z=29): [\ce{Ar}]\,3d^{10} 4s^1$ ($1$ unpaired electron, not $3d^9 4s^2$)
  - $\ce{Mo}\;(Z=42): [\ce{Kr}]\,4d^5 5s^1$, $\quad \ce{Ag}\;(Z=47): [\ce{Kr}]\,4d^{10} 5s^1$, $\quad \ce{Pd}\;(Z=46): [\ce{Kr}]\,4d^{10}$ ($0$ electrons in $5s$).
- **Transition-metal cation ionization:** Once the $3d$ subshell begins filling across $\ce{Sc}$ through $\ce{Zn}$, higher nuclear charge pulls the more compact $3d$ orbitals **lower in energy** than the diffuse outer $4s$ orbital. Consequently, when forming any $d$-block cation, **always remove outermost $ns$ electrons *before* $(n-1)d$ electrons** (for example, $\ce{Fe}: [\ce{Ar}]\,3d^6 4s^2 \to \ce{Fe^{2+}}: [\ce{Ar}]\,3d^6 \to \ce{Fe^{3+}}: [\ce{Ar}]\,3d^5$).`,
        },
        {
          id: 'chem-8-6-b4',
          heading: '4. Electric-Dipole Selection Rules in Atomic Spectroscopy',
          bodyTex: String.raw`In quantum mechanics, not every pair of orbital states can interconvert by absorbing or emitting a single photon. Because a photon itself carries intrinsic spin angular momentum $1\hbar$ and odd spatial parity, conservation of angular momentum and parity imposes strict **one-electron electric-dipole selection rules**:
$$\Delta l = \pm 1, \qquad \Delta m_l = 0, \pm 1, \qquad \Delta s = 0\;(\Delta m_s = 0)$$
There is no restriction on $\Delta n$ ($\Delta n$ can be any integer). Thus $2p \to 1s$ ($\Delta l = -1$) and $3d \to 2p$ ($\Delta l = -1$) are strongly **allowed** electric-dipole transitions, whereas $2s \to 1s$ ($\Delta l = 0$) and $3d \to 1s$ ($\Delta l = -2$) are **dipole-forbidden**. That is why a hydrogen atom excited to $2s$ is extraordinarily **metastable** (lifetime $\tau \approx 0.12\;\mathrm{s}$, roughly $10^8$ times longer than the $2p$ lifetime of $1.6\;\mathrm{ns}$).`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-8-6-ex1',
          number: '8.6.1',
          title: 'Configurations, Unpaired Spins, and Spin-Only Magnetic Moments',
          promptTex: String.raw`Write the condensed noble-gas ground-state electron configuration, count the unpaired electrons $n_{\mathrm{unp}}$, classify as diamagnetic or paramagnetic, and compute the spin-only magnetic moment $\mu_{\mathrm{so}}$ (in $\mu_B$) for (a) $\ce{V^{3+}}$ ($Z = 23$), (b) $\ce{Cr}$ ($Z = 24$), (c) $\ce{Fe^{3+}}$ ($Z = 26$), and (d) $\ce{Zn^{2+}}$ ($Z = 30$).`,
          stepsNote: String.raw`For cations, write the neutral atom configuration first and remove $4s$ electrons *before* $3d$ electrons; then evaluate $\mu_{\mathrm{so}} = \sqrt{n_{\mathrm{unp}}(n_{\mathrm{unp}} + 2)}\,\mu_B$.`,
          solutionTex: String.raw`- **(a) $\ce{V^{3+}}$ ($20$ electrons):** Neutral $\ce{V}$ is $[\ce{Ar}]\,3d^3 4s^2$. Removing two $4s$ and one $3d$ electron gives $[\ce{Ar}]\,3d^2$. By Hund's rule, $n_{\mathrm{unp}} = 2$ (paramagnetic):
$$\mu_{\mathrm{so}} = \sqrt{2(2 + 2)}\,\mu_B = \sqrt{8}\,\mu_B = 2.83\,\mu_B$$

- **(b) $\ce{Cr}$ ($24$ electrons):** Exchange-stabilized half-filled exception $[\ce{Ar}]\,3d^5 4s^1$. All six valence electrons are unpaired ($n_{\mathrm{unp}} = 6$, strongly paramagnetic):
$$\mu_{\mathrm{so}} = \sqrt{6(6 + 2)}\,\mu_B = \sqrt{48}\,\mu_B = 6.93\,\mu_B$$

- **(c) $\ce{Fe^{3+}}$ ($23$ electrons):** Neutral $\ce{Fe}$ is $[\ce{Ar}]\,3d^6 4s^2$. Removing two $4s$ and one $3d$ electron gives $[\ce{Ar}]\,3d^5$ ($n_{\mathrm{unp}} = 5$, paramagnetic):
$$\mu_{\mathrm{so}} = \sqrt{5(5 + 2)}\,\mu_B = \sqrt{35}\,\mu_B = 5.92\,\mu_B$$

- **(d) $\ce{Zn^{2+}}$ ($28$ electrons):** Neutral $\ce{Zn}$ is $[\ce{Ar}]\,3d^{10} 4s^2$. Removing two $4s$ electrons gives $[\ce{Ar}]\,3d^{10}$ ($n_{\mathrm{unp}} = 0$, **diamagnetic**, $\mu_{\mathrm{so}} = 0$).`,
        },
        {
          id: 'chem-8-6-ex2',
          number: '8.6.2',
          title: 'Extracting Effective Nuclear Charge $Z_{\\mathrm{eff}}$ from Alkali Ionization Energies',
          promptTex: String.raw`The experimental first ionization energies of the alkali metals $\ce{Li}$ ($Z = 3$, valence $2s^1$), $\ce{Na}$ ($Z = 11$, valence $3s^1$), and $\ce{K}$ ($Z = 19$, valence $4s^1$) are $5.392\;\mathrm{eV}$, $5.139\;\mathrm{eV}$, and $4.341\;\mathrm{eV}$, respectively. Modeling each valence electron with the effective hydrogenic formula $\mathrm{IE}_1 = \dfrac{Z_{\mathrm{eff}}^2 R_H}{n^2}$ ($R_H = 13.606\;\mathrm{eV}$), calculate $Z_{\mathrm{eff}}$ and the core shielding $\sigma = Z - Z_{\mathrm{eff}}$ for each element, and explain why $Z_{\mathrm{eff}} > 1$ in every case.`,
          stepsNote: String.raw`Invert the hydrogenic formula to obtain $Z_{\mathrm{eff}} = n\sqrt{\dfrac{\mathrm{IE}_1}{R_H}}$.`,
          solutionTex: String.raw`Solving $Z_{\mathrm{eff}} = n\sqrt{\dfrac{\mathrm{IE}_1}{13.606\;\mathrm{eV}}}$:
- **$\ce{Li}$ ($Z = 3, n = 2$):**
$$Z_{\mathrm{eff}}(\ce{Li}) = 2\sqrt{\dfrac{5.392}{13.606}} = 1.259 \implies \sigma_{\ce{Li}} = 3 - 1.259 = 1.741$$
- **$\ce{Na}$ ($Z = 11, n = 3$):**
$$Z_{\mathrm{eff}}(\ce{Na}) = 3\sqrt{\dfrac{5.139}{13.606}} = 1.844 \implies \sigma_{\ce{Na}} = 11 - 1.844 = 9.156$$
- **$\ce{K}$ ($Z = 19, n = 4$):**
$$Z_{\mathrm{eff}}(\ce{K}) = 4\sqrt{\dfrac{4.341}{13.606}} = 2.259 \implies \sigma_{\ce{K}} = 19 - 2.259 = 16.741$$

If the $(Z - 1)$ core electrons shielded perfectly ($\sigma = Z - 1$), every alkali metal would have $Z_{\mathrm{eff}} = 1.00$. Instead, $Z_{\mathrm{eff}}$ is substantially larger than $1$ (and increases down the group) because the inner radial lobes of $2s, 3s, 4s$ orbitals **penetrate** into the noble-gas core, experiencing unshielded nuclear attraction.`,
        },
        {
          id: 'chem-8-6-ex3',
          number: '8.6.3',
          title: 'Exchange Stabilization in $d^5$ vs. $d^4$ and Electric-Dipole Selection Rules',
          promptTex: String.raw`(a) Count the number of distinct parallel-spin exchange pairs $N_{\mathrm{ex}} = \dfrac{n_\uparrow(n_\uparrow - 1)}{2} + \dfrac{n_\downarrow(n_\downarrow - 1)}{2}$ in the $3d$ subshell for $\ce{Cr}$ modeled as $3d^4 4s^2$ vs. its true ground state $3d^5 4s^1$. (b) Classify each hydrogenic transition as electric-dipole **allowed** or **forbidden**: (i) $3p \to 1s$, (ii) $3d \to 1s$, (iii) $4f \to 3d$, (iv) $2s \to 1s$.`,
          stepsNote: String.raw`Evaluate $\binom{n_\uparrow}{2}$ for parallel-spin electrons inside the same subshell, and enforce $\Delta l = \pm 1$ for electric-dipole transitions.`,
          solutionTex: String.raw`**(a) Exchange-pair count in $3d$:**
- Hypothetical $3d^4 4s^2$ (four parallel $3d$ spins, $n_\uparrow = 4, n_\downarrow = 0$):
$$N_{\mathrm{ex}}(3d^4) = \dfrac{4(4 - 1)}{2} = 6\;\text{exchange pairs}$$
- Actual ground state $3d^5 4s^1$ (five parallel $3d$ spins, $n_\uparrow = 5, n_\downarrow = 0$):
$$N_{\mathrm{ex}}(3d^5) = \dfrac{5(5 - 1)}{2} = 10\;\text{exchange pairs}$$
Promoting one $4s$ electron into $3d$ both eliminates the $4s^2$ intra-orbital Coulomb pairing repulsion and adds $+4$ stabilizing $3d$ exchange pairs (plus $3d$-$4s$ parallel exchange).

**(b) Electric-dipole selection rule ($\Delta l = \pm 1$):**
- (i) $3p \to 1s$: $\Delta l = 0 - 1 = -1 \implies$ **Allowed**.
- (ii) $3d \to 1s$: $\Delta l = 0 - 2 = -2 \implies$ **Forbidden**.
- (iii) $4f \to 3d$: $\Delta l = 2 - 3 = -1 \implies$ **Allowed**.
- (iv) $2s \to 1s$: $\Delta l = 0 - 0 = 0 \implies$ **Forbidden** (making $2s$ metastable).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-8-6-pp1',
          number: '8.6.1',
          title: 'Four-Quantum-Number Assignment and Excited vs. Ground Configurations',
          difficulty: 'Foundational',
          promptTex: String.raw`(a) Write the ground-state electron configuration and list one valid set of four quantum numbers $(n, l, m_l, m_s)$ for the highest-energy (last-added) electron in neutral $\ce{P}$ ($Z = 15$) and $\ce{Br}$ ($Z = 35$). (b) Classify each configuration as **ground state**, **excited state**, or **impossible (violates Pauli)**: (i) $1s^2 2s^2 2p^5 3s^1$, (ii) $1s^2 2s^2 2p^6 3s^3$, (iii) $[\ce{Kr}]\,4d^{10}$.`,
          hintTex: String.raw`Each $s$ subshell holds at most $2$ electrons; excited states are valid Pauli states with an electron promoted to a higher-energy subshell.`,
          solutionTex: String.raw`**(a)**
- $\ce{P}$: $[\ce{Ne}]\,3s^2 3p^3$; one valid set for a $3p$ electron is $\left(3, 1, +1, +\dfrac{1}{2}\right)$ (any $m_l \in \{-1, 0, +1\}$ and $m_s = \pm\dfrac{1}{2}$ is valid).
- $\ce{Br}$: $[\ce{Ar}]\,3d^{10} 4s^2 4p^5$; one valid set for the last-added $4p$ electron is $\left(4, 1, 0, -\dfrac{1}{2}\right)$.

**(b)**
- (i) $1s^2 2s^2 2p^5 3s^1$ ($10$ electrons, neon): **Excited state** (one $2p$ electron promoted to $3s$).
- (ii) $1s^2 2s^2 2p^6 3s^3$: **Impossible** (violates Pauli exclusion; $3s$ holds at most $2$ electrons).
- (iii) $[\ce{Kr}]\,4d^{10}$ ($46$ electrons): **Ground state** of neutral palladium ($\ce{Pd}$).`,
        },
        {
          id: 'chem-8-6-pp2',
          number: '8.6.2',
          title: 'Effective Nuclear Charge in Neutral Helium',
          difficulty: 'Standard',
          promptTex: String.raw`Neutral helium ($\ce{He}$, $Z = 2$, $1s^2$) has an experimental first ionization energy of $\mathrm{IE}_1 = 24.587\;\mathrm{eV}$, whereas the second ionization energy ($\ce{He^+ -> He^{2+} + e^-}$) is $54.418\;\mathrm{eV}$. (a) Why is $\mathrm{IE}_1$ much smaller than $\mathrm{IE}_2$? (b) Estimate $Z_{\mathrm{eff}}$ and the mutual shielding constant $\sigma$ exerted by one $1s$ electron on the other using $\mathrm{IE}_1 = Z_{\mathrm{eff}}^2 R_H$.`,
          hintTex: String.raw`Use $n = 1$ and $R_H = 13.606\;\mathrm{eV}$ to find $Z_{\mathrm{eff}} = \sqrt{\dfrac{\mathrm{IE}_1}{R_H}}$.`,
          solutionTex: String.raw`**(a)** Removing the first electron from neutral $\ce{He}$ is eased by electrostatic repulsion from the second $1s$ electron, whereas $\ce{He^+}$ is a pure one-electron ion with zero electron-electron shielding ($\mathrm{IE}_2 = 2^2 R_H = 54.42\;\mathrm{eV}$).
**(b)**
$$Z_{\mathrm{eff}} = \sqrt{\dfrac{24.587\;\mathrm{eV}}{13.606\;\mathrm{eV}}} = 1.344 \implies \sigma = 2 - 1.344 = 0.656$$
Because both electrons share the same $1s$ shell, one electron shields the other only partially ($\sigma < 1$; quantum variational perturbation theory gives the exact result $Z_{\mathrm{eff}} = 2 - \dfrac{5}{16} = 1.6875$ for total energy minimization).`,
        },
        {
          id: 'chem-8-6-pp3',
          number: '8.6.3',
          title: 'Quantitative Beam Deflection in a Stern-Gerlach Magnet',
          difficulty: 'Derivation',
          promptTex: String.raw`A beam of silver atoms ($m_{\ce{Ag}} = 107.87\;\mathrm{u} = 1.7912 \times 10^{-25}\;\mathrm{kg}$) travels horizontally at $v_x = 500.0\;\mathrm{m\cdot s^{-1}}$ through a $5.00\;\mathrm{cm}$ inhomogeneous magnet with vertical field gradient $\dfrac{\partial B_z}{\partial z} = 500\;\mathrm{T\cdot m^{-1}}$. Taking $\mu_{s,z} = \pm \mu_B = \pm 9.2740 \times 10^{-24}\;\mathrm{J\cdot T^{-1}}$, compute (a) the vertical magnetic force $F_z$, (b) the vertical acceleration $a_z$, and (c) the total vertical separation $2|\Delta z|$ between the spin-up and spin-down beams at the magnet exit.`,
          hintTex: String.raw`Find flight time $t = \dfrac{L}{v_x}$ and apply constant-acceleration kinematics $\Delta z = \dfrac{1}{2} a_z t^2$.`,
          solutionTex: String.raw`**(a) Magnetic force:**
$$|F_z| = \mu_B \left|\dfrac{\partial B_z}{\partial z}\right| = (9.2740 \times 10^{-24}\;\mathrm{J\cdot T^{-1}})(500\;\mathrm{T\cdot m^{-1}}) = 4.637 \times 10^{-21}\;\mathrm{N}$$
**(b) Vertical acceleration:**
$$a_z = \dfrac{|F_z|}{m_{\ce{Ag}}} = \dfrac{4.6370 \times 10^{-21}\;\mathrm{N}}{1.7912 \times 10^{-25}\;\mathrm{kg}} = 2.589 \times 10^4\;\mathrm{m\cdot s^{-2}}\;(\approx 2640\,g)$$
**(c) Exit separation:**
With flight time $t = \dfrac{0.0500\;\mathrm{m}}{500.0\;\mathrm{m\cdot s^{-1}}} = 1.000 \times 10^{-4}\;\mathrm{s}$:
$$|\Delta z| = \dfrac{1}{2} a_z t^2 = \dfrac{1}{2}(2.5888 \times 10^4\;\mathrm{m\cdot s^{-2}})(1.000 \times 10^{-4}\;\mathrm{s})^2 = 1.294 \times 10^{-4}\;\mathrm{m} = 0.129\;\mathrm{mm}$$
Total separation between the two spin beams is $2|\Delta z| = 0.259\;\mathrm{mm}$, readily visible on a glass collector plate.`,
        },
      ],
      formulaSheet: [
        {
          name: 'Intrinsic Electron Spin Quantization',
          formulaTex: String.raw`|\mathbf{S}| = \dfrac{\sqrt{3}}{2}\hbar, \qquad S_z = m_s \hbar \quad \left(m_s = \pm\dfrac{1}{2}\right)`,
          conditionNote: String.raw`Two spin projections explain Stern-Gerlach doublet splitting and Pauli pairing.`,
        },
        {
          name: 'Spin-Only Magnetic Moment',
          formulaTex: String.raw`\mu_{\mathrm{so}} = \sqrt{n_{\mathrm{unp}}(n_{\mathrm{unp}} + 2)}\,\mu_B, \qquad \mu_B = \dfrac{e\hbar}{2 m_e} = 9.2740 \times 10^{-24}\;\mathrm{J\cdot T^{-1}}`,
          conditionNote: String.raw`$n_{\mathrm{unp}} = 0$ is diamagnetic; $n_{\mathrm{unp}} \ge 1$ is paramagnetic.`,
        },
        {
          name: 'Effective Nuclear Charge and Multielectron Penetration',
          formulaTex: String.raw`Z_{\mathrm{eff}} = Z - \sigma, \qquad E_{ns} < E_{np} < E_{nd} < E_{nf}`,
          conditionNote: String.raw`Penetration decreases with $l$ ($s > p > d > f$), lifting hydrogen's $l$-degeneracy.`,
        },
        {
          name: 'Madelung Subshell Filling Rule',
          formulaTex: String.raw`\text{Fill by increasing } (n + l);\;\text{lower } n \text{ breaks ties}`,
          conditionNote: String.raw`Remember to remove outermost $ns$ electrons *before* $(n-1)d$ when ionizing $d$-block metals.`,
        },
        {
          name: 'Electric-Dipole Selection Rules',
          formulaTex: String.raw`\Delta l = \pm 1, \qquad \Delta m_l = 0, \pm 1, \qquad \Delta s = 0`,
          conditionNote: String.raw`Any $\Delta n$ is permitted; $\Delta l = 0$ transitions (e.g., $2s \to 1s$) are dipole-forbidden.`,
        },
      ],
      commonMistakes: [
        String.raw`Removing $3d$ electrons instead of $4s$ electrons when writing transition-metal cation configurations (e.g., $\ce{Fe^{2+}}$ is $[\ce{Ar}]\,3d^6$, *not* $[\ce{Ar}]\,3d^4 4s^2$).`,
        String.raw`Pairing electrons in one $p$ or $d$ orbital before every degenerate orbital in that subshell holds a single parallel-spin electron (violating Hund's rule).`,
        String.raw`Assuming a neutral atom with an even number of electrons must be diamagnetic; carbon ($2p^2$), oxygen ($2p^4$), iron ($3d^6 4s^2$), and chromium ($3d^5 4s^1$) all have even electron counts yet are paramagnetic.`,
        String.raw`Using the Madelung $(n+l)$ rule blindly for $\ce{Cr}$, $\ce{Cu}$, $\ce{Mo}$, $\ce{Ag}$, and $\ce{Pd}$, where $d^5$ or $d^{10}$ exchange stabilization modifies the neutral ground state.`,
      ],
    },
  ],
};

export default chapter;
