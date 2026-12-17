import type { ChemChapterGroup } from '../../types/chemistryLectures';

const chapter: ChemChapterGroup = {
  number: 8,
  title: 'Electrons in Atoms',
  subtitle: 'Electromagnetic radiation, Planck–Einstein quantization, Bohr–Rydberg spectra, de Broglie waves, particle in a box, and hydrogenic quantum orbitals ψ_nlm.',
  sections: [
    {
      id: 'chem-8-1',
      chapterNumber: 8,
      sectionCode: '8.1',
      title: 'Electromagnetic Radiation, Photoelectric Effect, and the Bohr–Rydberg Atom',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-2-2', 'chem-2-3'],
      toolConnections: [
        {
          pageId: 'rydberg-spectroscopy',
          label: 'Prism Goniometer & Rydberg Lab',
          context: 'Measure hydrogen and deuterium Balmer emission lines and extract R_∞.',
        },
        {
          pageId: 'flame-test',
          label: 'Flame Test & Emission Spectroscope',
          context: 'Inspect discrete atomic line emissions across metal chloride salts.',
        },
      ],
      mathConnections: [
        {
          sectionId: '8-4',
          sectionCode: '8.4',
          label: 'Spectral Decomposition',
          context: 'Frequency–wavelength duality and discrete line spectra.',
        },
      ],
      learningObjectives: [
        String.raw`Relate light frequency $\nu$, wavelength $\lambda = \dfrac{c}{\nu}$, and photon energy $E = h\nu = \dfrac{hc}{\lambda}$ across the electromagnetic spectrum.`,
        String.raw`Apply Einstein's photoelectric equation $K_{\max} = h\nu - \Phi$ to threshold wavelengths and stopping potentials.`,
        String.raw`Derive Bohr radii $r_n$ and hydrogenic energies $E_n = -\dfrac{Z^2 R_H}{n^2}$ to predict Lyman, Balmer, and Paschen spectral series.`,
      ],
      overviewTex: String.raw`Classical physics predicted continuous radiation from orbiting electrons and immediate atomic collapse. Explaining the photoelectric effect and sharp hydrogen emission lines forced Planck, Einstein, and Bohr to quantize both electromagnetic radiation ($E = h\nu$) and bound electronic angular momentum ($L = n\hbar$), yielding the exact **Bohr–Rydberg** spectral ladder.`,
      lectureBlocks: [
        {
          id: 'chem-8-1-bohr-rydberg',
          heading: '1. Photons & Quantized Hydrogenic Energy Levels',
          bodyTex: String.raw`Single-photon threshold ejection satisfies $K_{\max} = eV_{\mathrm{stop}} = \dfrac{hc}{\lambda} - \Phi$. In Bohr's model for nuclear charge $+Ze$ and reduced mass $\mu = \dfrac{m_e M_{\mathrm{nuc}}}{m_e + M_{\mathrm{nuc}}}$:
\begin{equation}
r_n = \dfrac{n^2 a_0}{Z}\left(\dfrac{m_e}{\mu}\right), \qquad E_n = -\dfrac{Z^2 R_H}{n^2}\left(\dfrac{\mu}{m_e}\right), \qquad \tilde{\nu} = \dfrac{1}{\lambda} = R_M Z^2 \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right),
\end{equation}
with $a_0 \approx 52.918\;\mathrm{pm}$, $R_H \approx 2.1799 \times 10^{-18}\;\mathrm{J}$, and $R_\infty / hc \approx 1.09737 \times 10^7\;\mathrm{m^{-1}}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-8-1-1',
          number: 'Example 8.1.1',
          title: 'Balmer Transition Wavelength and He+ Analog',
          promptTex: String.raw`Calculate the wavelength $\lambda$ (in $\mathrm{nm}$) of the photon emitted when \ce{He^+} ($Z = 2$) relaxes from $n = 4 \to n = 2$, and compare against neutral \ce{H} ($Z = 1$).`,
          stepsNote: String.raw`Use $Z^2 = 4$ in the Rydberg wavenumber formula ($R_\infty/hc = 1.0974\times 10^7\;\mathrm{m^{-1}}$).`,
          solutionTex: String.raw`For \ce{He^+} ($Z = 2$):
$$\dfrac{1}{\lambda} = (1.0974 \times 10^7\;\mathrm{m^{-1}})(4)\left(\dfrac{1}{2^2} - \dfrac{1}{4^2}\right) = (4.3896\times 10^7)\left(\dfrac{3}{16}\right) = 8.2305\times 10^6\;\mathrm{m^{-1}},$$
giving $\lambda = \dfrac{1}{8.2305\times 10^6} = 121.5\;\mathrm{nm}$ (vacuum UV, four times shorter than H's $486.1\;\mathrm{nm}$ visible Balmer-$\beta$ line!).`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-8-1-1',
          number: '8.1',
          title: 'Photoelectric Work Function of Potassium',
          difficulty: 'Foundational',
          promptTex: String.raw`Potassium ejects photoelectrons with $K_{\max} = 1.80\;\mathrm{eV}$ when illuminated at $\lambda = 300\;\mathrm{nm}$. Compute the metal work function $\Phi$ in $\mathrm{eV}$ ($hc = 1239.84\;\mathrm{eV\cdot nm}$).`,
          hintTex: String.raw`Compute photon energy $E_\gamma = \dfrac{hc}{\lambda}$ first, then $\Phi = E_\gamma - K_{\max}$.`,
          solutionTex: String.raw`$$E_\gamma = \dfrac{1239.84}{300} = 4.13\;\mathrm{eV} \implies \Phi = 4.13 - 1.80 = 2.33\;\mathrm{eV}.$$`,
        },
      ],
      formulaSheet: [
        {
          name: 'Photoelectric Equation',
          formulaTex: String.raw`K_{\max} = h\nu - \Phi = \dfrac{hc}{\lambda} - \Phi`,
          conditionNote: 'Light intensity controls current, frequency ν controls K_max.',
        },
        {
          name: 'Hydrogenic Rydberg Formula',
          formulaTex: String.raw`\dfrac{1}{\lambda} = R_M Z^2 \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)`,
          conditionNote: 'Works strictly for 1-electron species (H, He+, Li2+).',
        },
      ],
      commonMistakes: [
        'Applying the single-electron Bohr formula directly to multielectron neutral helium or sodium without nuclear shielding.',
      ],
    },
    {
      id: 'chem-8-2',
      chapterNumber: 8,
      sectionCode: '8.2',
      title: 'de Broglie Matter Waves, Uncertainty Principle, and Particle in a Box',
      status: 'published',
      estimatedMinutes: 30,
      prerequisites: ['chem-8-1'],
      toolConnections: [
        {
          pageId: 'particle-box',
          label: 'Particle in a Box & Polyene FEMO',
          context: 'Inspect quantized eigenstates ψ_n, zero-point energy, tunneling, and conjugated polyene gaps.',
        },
      ],
      mathConnections: [
        {
          sectionId: '9-2',
          sectionCode: '9.2',
          label: 'Second-Order Boundary ODEs',
          context: 'Solving −(ℏ²/2m) ψ″ = Eψ under Dirichlet wall conditions.',
        },
        {
          sectionId: '14-1',
          sectionCode: '14.1',
          label: 'Standing Wave Eigenmodes',
          context: 'Nodal counting and dispersion across 1D/2D/3D boxes.',
        },
      ],
      learningObjectives: [
        String.raw`Calculate de Broglie wavelengths $\lambda = \dfrac{h}{p}$ for electrons and macroscopic particles, explaining why circular standing waves satisfy $2\pi r = n\lambda$.`,
        String.raw`Enforce Heisenberg's uncertainty relation $\Delta x\,\Delta p_x \ge \dfrac{\hbar}{2}$ to explain why localized electrons possess nonzero kinetic energy.`,
        String.raw`Solve the 1D particle-in-a-box eigenvalue problem ($\psi_n, E_n = \dfrac{n^2 h^2}{8mL^2}$) and model conjugated $\pi$-electron absorption gaps.`,
      ],
      overviewTex: String.raw`Louis de Broglie proposed that matter shares wave–particle duality ($\lambda = \dfrac{h}{mv}$), immediately explaining quantized orbits as standing electron waves and establishing Heisenberg's uncertainty limit ($\Delta x\,\Delta p \ge \dfrac{\hbar}{2}$). Confining a quantum wave inside a 1D box of length $L$ forces half-integer standing modes $\psi_n(x)$, generating discrete energies $E_n \propto \dfrac{n^2}{L^2}$ and non-vanishing **zero-point energy**.`,
      lectureBlocks: [
        {
          id: 'chem-8-2-schrodinger-pib',
          heading: '1. Schrödinger Equation & 1D Particle-in-a-Box Eigenstates',
          bodyTex: String.raw`Inside an infinite square well $V(x) = 0$ on $(0, L)$, the time-independent Schrödinger equation $\hat{H}\psi = E\psi$ reads $-\dfrac{\hbar^2}{2m}\dfrac{d^2\psi}{dx^2} = E\psi$. Boundary nodes $\psi(0) = \psi(L) = 0$ quantize $k_n = \dfrac{n\pi}{L}$ ($n = 1, 2, 3, \dots$):
\begin{equation}
\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad E_n = \dfrac{n^2 h^2}{8 m L^2}.
\end{equation}
Notice $E_1 > 0$ (**zero-point energy**), and for a conjugated linear polyene with $2k$ $\pi$-electrons filling $n = 1, \dots, k$, the HOMO $\to$ LUMO excitation energy decreases with chain length as $\Delta E = \dfrac{(2k+1)h^2}{8 m_e L^2}$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-8-2-1',
          number: 'Example 8.2.1',
          title: 'Free-Electron Molecular Orbital (FEMO) Prediction for 1,3,5-Hexatriene',
          promptTex: String.raw`Model the $6$ $\pi$-electrons of linear 1,3,5-hexatriene in a 1D box of length $L = 7 \times 139\;\mathrm{pm} = 9.73 \times 10^{-10}\;\mathrm{m}$. Predict the $\mathrm{HOMO \to LUMO}$ wavelength $\lambda_{\max}$.`,
          stepsNote: String.raw`The $6$ $\pi$-electrons double-occupy $n = 1, 2, 3$, so transition is $n = 3 \to n = 4$.`,
          solutionTex: String.raw`$$\Delta E = E_4 - E_3 = \dfrac{(4^2 - 3^2)h^2}{8 m_e L^2} = \dfrac{7\,(6.626\times 10^{-34})^2}{8(9.109\times 10^{-31})(9.73\times 10^{-10})^2} = 4.45 \times 10^{-19}\;\mathrm{J}.$$
Converting to wavelength:
$$\lambda_{\max} = \dfrac{hc}{\Delta E} = \dfrac{(6.626\times 10^{-34})(2.998\times 10^8)}{4.45\times 10^{-19}} = 446\;\mathrm{nm}.$$`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-8-2-1',
          number: '8.2',
          title: 'Electron de Broglie Wavelength vs. Accelerating Voltage',
          difficulty: 'Foundational',
          promptTex: String.raw`An electron is accelerated from rest across $\Delta V = 150\;\mathrm{V}$ ($K = e\Delta V$). Compute its de Broglie wavelength $\lambda$ and compare to atomic bond distances ($\sim 1\;\text{\AA}$).`,
          hintTex: String.raw`Use $p = \sqrt{2 m_e e \Delta V}$ and $\lambda = \dfrac{h}{p}$.`,
          solutionTex: String.raw`$$p = \sqrt{2(9.109\times 10^{-31})(1.602\times 10^{-19})(150)} = 6.617\times 10^{-24}\;\mathrm{kg\cdot m\cdot s^{-1}} \implies \lambda = \dfrac{6.626\times 10^{-34}}{6.617\times 10^{-24}} = 1.00 \times 10^{-10}\;\mathrm{m} = 1.00\;\text{\AA},$$
explaining why low-energy electrons undergo crystal diffraction!`,
        },
      ],
      formulaSheet: [
        {
          name: 'de Broglie & Heisenberg Relations',
          formulaTex: String.raw`\lambda = \dfrac{h}{mv}, \qquad \Delta x\,\Delta p_x \ge \dfrac{\hbar}{2}`,
          conditionNote: 'Wave–particle duality underpins electron diffraction and zero-point motion.',
        },
        {
          name: '1D Infinite Box Eigenstates',
          formulaTex: String.raw`\psi_n(x) = \sqrt{\dfrac{2}{L}}\sin\!\left(\dfrac{n\pi x}{L}\right), \qquad E_n = \dfrac{n^2 h^2}{8 m L^2}`,
          conditionNote: String.raw`$n = 1, 2, 3, \dots$ ($n=0$ forbidden by triviality).`,
        },
      ],
      commonMistakes: [
        'Setting n = 0 as the ground state of a particle in a box (ψ_0 = 0 everywhere has zero probability density, violating normalization!).',
      ],
    },
    {
      id: 'chem-8-3',
      chapterNumber: 8,
      sectionCode: '8.3',
      title: 'Hydrogenic Orbitals ψ_nlm, Quantum Numbers, Radial Nodes, and Electron Spin',
      status: 'published',
      estimatedMinutes: 35,
      prerequisites: ['chem-8-2'],
      toolConnections: [
        {
          pageId: 'atomic-orbitals',
          label: 'Hydrogenic Atomic Orbitals 3D',
          context: 'Visualize 3D orbital isosurfaces, cross-sections, and radial nodal shells.',
        },
      ],
      mathConnections: [
        {
          sectionId: '13-3',
          sectionCode: '13.3',
          label: 'Spherical Harmonics',
          context: 'Angular nodal planes and Legendre lobes Y_lm(θ, φ).',
        },
        {
          sectionId: '13-4',
          sectionCode: '13.4',
          label: 'Associated Laguerre States',
          context: 'Exact radial wavefunctions R_nl(r) and radial node roots.',
        },
      ],
      learningObjectives: [
        String.raw`Apply quantum number constraints ($n \ge 1$; $0 \le l \le n - 1$; $-l \le m_l \le +l$; $m_s = \pm \dfrac{1}{2}$) and count orbital degeneracies.`,
        String.raw`Count **radial nodes** ($n - l - 1$), **angular nodes** ($l$), and total nodes ($n - 1$) across $s, p, d, f$ orbitals.`,
        String.raw`Distinguish orbital wavefunction $\psi(r,\theta,\phi)$, electron density $|\psi|^2$, and spherical-shell **radial distribution function** $P(r) = 4\pi r^2 |R_{nl}(r)|^2$.`,
      ],
      overviewTex: String.raw`Solving the 3D Coulomb Schrödinger equation in spherical polar coordinates separates every stationary hydrogenic orbital into a radial factor $R_{nl}(r)$ and spherical harmonic $Y_{lm_l}(\theta,\phi)$ indexed by quantum numbers $(n, l, m_l)$ plus intrinsic spin $m_s = \pm\dfrac{1}{2}$. Integrating probability over concentric spherical shells shifts the $1s$ peak away from the nucleus onto $r_{\mathrm{mp}} = a_0$.`,
      lectureBlocks: [
        {
          id: 'chem-8-3-quantum-nodes',
          heading: '1. Quantum Number Rules, Nodal Geometry & Radial Distribution P(r)',
          bodyTex: String.raw`The three spatial quantum numbers control size/energy ($n$), orbital shape ($l = 0,1,2,3 \leftrightarrow s,p,d,f$), and spatial orientation ($m_l$):
\begin{equation}
\text{Radial nodes} = n - l - 1, \qquad \text{Angular nodes} = l, \qquad \text{Total nodes} = n - 1.
\end{equation}
While $|\psi_{1s}|^2$ peaks right at $r = 0$, the surface area of a thin spherical shell of radius $r$ grows as $4\pi r^2$, making the **radial distribution function** $P_{nl}(r) = r^2 |R_{nl}(r)|^2$ vanish at $r = 0$ and peak at $r = a_0$ for $1s$.`,
        },
      ],
      workedExamples: [
        {
          id: 'chem-ex-8-3-1',
          number: 'Example 8.3.1',
          title: 'Locating the Radial Node of 2s and Maximum Shell Probability of 1s',
          promptTex: String.raw`Given $R_{1s}(r) = 2 a_0^{-3/2} e^{-r/a_0}$ and $R_{2s}(r) = \dfrac{1}{2\sqrt{2}} a_0^{-3/2}\left(2 - \dfrac{r}{a_0}\right)e^{-r/(2a_0)}$, find (a) where $P_{1s}(r) = r^2 |R_{1s}(r)|^2$ reaches its maximum, and (b) the exact radial node radius of the $2s$ orbital.`,
          stepsNote: String.raw`Set $\dfrac{d}{dr}\!\left(r^2 e^{-2r/a_0}\right) = 0$ for (a), and solve $R_{2s}(r) = 0$ for (b).`,
          solutionTex: String.raw`(a) Differentiating $r^2 e^{-2r/a_0}$:
$$\dfrac{d}{dr}\left(r^2 e^{-2r/a_0}\right) = \left(2r - \dfrac{2r^2}{a_0}\right)e^{-2r/a_0} = 0 \implies r_{\max} = a_0 \approx 52.9\;\mathrm{pm}.$$
(b) Setting $2 - \dfrac{r}{a_0} = 0$ yields the unique radial node ($n - l - 1 = 2 - 0 - 1 = 1$) at $r = 2 a_0$.`,
        },
      ],
      practiceProblems: [
        {
          id: 'chem-pp-8-3-1',
          number: '8.3',
          title: 'Valid Quantum Number Sets & Orbital Degeneracy',
          difficulty: 'Foundational',
          promptTex: String.raw`Which quantum sets $(n, l, m_l, m_s)$ are invalid and why: (a) $(3, 2, -2, +\dfrac{1}{2})$, (b) $(2, 2, 0, -\dfrac{1}{2})$, (c) $(4, 1, -2, +\dfrac{1}{2})$? How many orbitals occupy the entire $n = 4$ shell?`,
          hintTex: String.raw`Enforce $l < n$ and $|m_l| \le l$; total orbitals per shell $= n^2$.`,
          solutionTex: String.raw`(a) Valid ($3d$ orbital). (b) Invalid ($l = 2$ violates $l \le n - 1$). (c) Invalid ($m_l = -2$ violates $|m_l| \le l$). Total orbitals in $n = 4$: $n^2 = 16$ ($32$ electrons max).`,
        },
      ],
      formulaSheet: [
        {
          name: 'Orbital Nodal Counts',
          formulaTex: String.raw`N_{\mathrm{rad}} = n - l - 1,\qquad N_{\mathrm{ang}} = l,\qquad N_{\mathrm{tot}} = n - 1`,
          conditionNote: 'Valid for every hydrogenic orbital ψ_nlm.',
        },
        {
          name: 'Radial Distribution Function',
          formulaTex: String.raw`P_{nl}(r) = r^2 |R_{nl}(r)|^2`,
          conditionNote: 'P(r) dr gives probability of finding the electron between r and r + dr.',
        },
      ],
      commonMistakes: [
        'Confusing radial probability density P(r) (zero at nucleus r=0) with 3D electron density |ψ(0)|² (nonzero for s orbitals!).',
      ],
    },
  ],
};

export default chapter;
